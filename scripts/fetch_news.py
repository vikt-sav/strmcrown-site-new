#!/usr/bin/env python3
"""Collect news posted to a Telegram channel into Hugo content.

The bot is an admin of the channel; posts written there arrive as
channel_post updates. Each post is parsed by convention:

    first line            -> title
    following lines       -> summary (article body)
    first URL             -> source (front matter sourceUrl)
    #hashtags             -> tags
    a post starting /skip -> ignored

Files are written to content/news/<date>-<slug>.md with tg_id stored in
front matter, so a later edit of the same Telegram post (edited_channel_
post) rewrites the same file. Processed updates are tracked by
update_id in the state file, like the DeepL cache.

Usage:
    TELEGRAM_BOT_TOKEN=123:abc python scripts/fetch_news.py
"""

import json
import os
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

STATE_NAME = ".news-state.json"
NEWS_DIR = "content/news"
TRANSLIT = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "e",
    "ж": "zh", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m",
    "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u",
    "ф": "f", "х": "h", "ц": "ts", "ч": "ch", "ш": "sh", "щ": "sch",
    "ъ": "", "ы": "y", "ь": "", "э": "e", "ю": "yu", "я": "ya",
}


def api(token: str, method: str, **params) -> list:
    query = urllib.parse.urlencode(params, doseq=True)
    url = f"https://api.telegram.org/bot{token}/{method}?{query}"
    # Connection resets during TLS handshake happen sporadically on
    # CI runners; retry network-level failures, propagate API errors.
    last_error: Exception | None = None
    for attempt in range(3):
        try:
            with urllib.request.urlopen(url, timeout=30) as response:
                data = json.load(response)
            if not data.get("ok"):
                raise RuntimeError(f"Telegram API error: {data}")
            return data["result"]
        except (urllib.error.URLError, ConnectionError) as exc:
            last_error = exc
            time.sleep(3 * (attempt + 1))
    raise last_error


def entity_text(text: str, entity: dict) -> str | None:
    """Telegram entity offsets are in UTF-16 code units, so slice via
    utf-16-le bytes to stay correct for Cyrillic text."""
    if entity["type"] == "text_link":
        return entity.get("url")
    if entity["type"] != "url":
        return None
    units = text.encode("utf-16-le")
    start = entity["offset"] * 2
    end = start + entity["length"] * 2
    return units[start:end].decode("utf-16-le")


def extract_url(text: str, entities: list) -> tuple[str | None, str]:
    """Return (url, text_without_that_url_line). Prefers Telegram
    entities, falls back to a regex over the raw text."""
    url = None
    for entity in entities or []:
        url = entity_text(text, entity)
        if url:
            break
    if not url:
        match = re.search(r'https?://[^\s<>"]+', text)
        url = match.group(0) if match else None
    if not url:
        return None, text

    lines = text.splitlines()
    kept = [line for line in lines if url not in line]
    url = url.rstrip(".,)")
    return url, "\n".join(kept).strip()


def parse_post(text: str, entities: list, date: int, message_id: int) -> dict | None:
    if text.startswith("/"):
        return None  # bot command
    if re.match(r"#\s*skip\b", text.strip()):
        return None

    url, text = extract_url(text, entities)
    lines = [line.strip() for line in text.splitlines() if line.strip()]
    if not lines:
        return None

    title = lines[0].lstrip("#* ").strip()
    summary_lines = [
        line for line in lines[1:] if not re.fullmatch(r"(#\S+\s*)+", line)
    ]
    tags = sorted({
        tag.lower() for line in lines[1:]
        for tag in re.findall(r"#([\w-]+)", line)
    })

    if not summary_lines:
        summary_lines = [title]

    return {
        "title": title,
        "summary": "\n".join(summary_lines),
        "source_url": url,
        "tags": tags,
        "date": datetime.fromtimestamp(date, tz=timezone.utc),
        "tg_id": message_id,
    }


def slugify(title: str) -> str:
    lowered = title.lower()
    translit = "".join(TRANSLIT.get(ch, ch) for ch in lowered)
    slug = re.sub(r"[^a-z0-9]+", "-", translit).strip("-")
    slug = re.sub(r"-{2,}", "-", slug)[:80].strip("-")
    return slug or "post"


def render_post(post: dict) -> str:
    fm = [
        f'title: "{post["title"].replace(chr(92), "").replace(chr(34), "")}"',
        f"date: {post['date'].strftime('%Y-%m-%dT%H:%M:%SZ')}",
    ]
    if post["source_url"]:
        fm.append(f'sourceUrl: "{post["source_url"]}"')
    fm.append(f"tg_id: {post['tg_id']}")
    if post["tags"]:
        fm.append("tags: [" + ", ".join(f'"{t}"' for t in post["tags"]) + "]")
    return "---\n" + "\n".join(fm) + f"\n---\n\n{post['summary']}\n"


def find_by_tg_id(root: Path, tg_id: int) -> Path | None:
    for path in root.glob("*.md"):
        match = re.search(r"^tg_id:\s*(\d+)\s*$", path.read_text(encoding="utf-8"),
                          re.MULTILINE)
        if match and int(match.group(1)) == tg_id:
            return path
    return None


def main() -> int:
    token = os.environ.get("TELEGRAM_BOT_TOKEN", "")
    if not token:
        print("skipping: TELEGRAM_BOT_TOKEN is not set")
        return 0

    state_path = Path(STATE_NAME)
    state = {}
    if state_path.exists():
        state = json.loads(state_path.read_text(encoding="utf-8"))
    offset = state.get("offset", 0)

    updates = api(
        token, "getUpdates",
        offset=offset,
        timeout=0,
        allowed_updates=json.dumps(
            ["channel_post", "message", "edited_channel_post"]
        ),
    )

    news_root = Path(NEWS_DIR)
    news_root.mkdir(parents=True, exist_ok=True)

    created, updated = 0, 0
    for update in updates:
        offset = max(offset, update["update_id"] + 1)
        message = update.get("channel_post") or update.get("message")
        edited = update.get("edited_channel_post") or update.get("edited_message")

        for raw, is_edit in ((message, False), (edited, True)):
            if not raw:
                continue
            post = parse_post(
                raw.get("text") or raw.get("caption") or "",
                raw.get("entities") or raw.get("caption_entities") or [],
                raw["date"], raw["message_id"],
            )
            if post is None:
                continue
            if is_edit:
                path = find_by_tg_id(news_root, post["tg_id"])
                if not path:
                    continue
            else:
                path = news_root / (
                    f"{post['date'].strftime('%Y%m%d')}-{slugify(post['title'])}.md"
                )
            path.write_text(render_post(post), encoding="utf-8")
            if is_edit:
                updated += 1
                print(f"updated {path.name} (edited post)")
            else:
                created += 1
                print(f"saved {path.name}")

    # Always persist the state (even for an empty poll) so downstream
    # automation can rely on the file existing.
    state_path.write_text(json.dumps({"offset": offset}) + "\n",
                          encoding="utf-8")
    print(f"done: {created} created, {updated} updated, {len(updates)} updates")
    return 0


if __name__ == "__main__":
    sys.exit(main())
