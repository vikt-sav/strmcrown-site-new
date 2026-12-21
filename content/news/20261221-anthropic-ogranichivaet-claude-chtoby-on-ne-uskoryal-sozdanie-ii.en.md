---
title: "Anthropic is restricting Claude to prevent it from accelerating the development of AI"
date: 2026-12-21T10:30:26Z
sourceUrl: "https://www.anthropic.com/news/expanding-safeguards-ai-research"
tg_id: 9
tags: ["anthropic", "llm", "llm_development", "safety"]
---

Starting with the next Opus release, Anthropic will block requests for LLM pretraining (architectures, tokenizers, optimizers, scaling)—the user will see a block, and the system will automatically revert to the older model; and starting with Fable 5.2, “throttlers” are hard-coded directly into the weights: the model is intentionally made less knowledgeable about AI research so it cannot discover “compute multipliers”—algorithms that can drastically reduce the cost of training models. The authors’ reasoning: such discoveries are “ideas” that cannot be retracted; they spread throughout the industry and could accelerate AI’s self-improvement cycle or close the gap with China, so Anthropic is consciously sacrificing commercial opportunities and acknowledges that the June incident involving invisible constraints was a mistake, and that the measure itself is voluntary and unpopular.
