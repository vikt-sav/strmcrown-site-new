/* Счётчик скачиваний PDF: GitHub сам считает загрузки релизного
   ассета, здесь только читаем публичный API и показываем число
   рядом с кнопкой. Без кэша — счётчик живой, лимит неаутентифицированных
   запросов к API (60/час на IP) для страницы карточки не проблема.
   При ошибке API просто ничего не показываем. */
(function () {
  var span = document.querySelector("[data-download-count]");
  if (!span) return;

  var CACHE_KEY = "dl-essay-vol1";
  var CACHE_TTL = 5 * 60 * 1000; // 5 минут

  function ruPlural(n) {
    var mod10 = n % 10, mod100 = n % 100;
    if (mod10 === 1 && mod100 !== 11) return "раз";
    if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "раза";
    return "раз";
  }

  function label(n) {
    if (typeof n !== "number" || n < 0) return null;
    if (lang === "ru") return " · скачан " + n + " " + ruPlural(n);
    if (lang === "zh") return " · 已下载 " + n + " 次";
    return " · downloaded " + n + " times";
  }

  var lang = (document.documentElement.getAttribute("lang") || "ru").slice(0, 2);

  function render(n) {
    if (typeof n === "number" && n >= 0) span.textContent = label(n);
  }

  try {
    var cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (cached && Date.now() - cached.t < CACHE_TTL) {
      render(cached.n);
      return;
    }
  } catch (e) {}

  var controller = new AbortController();
  var timer = setTimeout(function () { controller.abort(); }, 4000);

  fetch("https://api.github.com/repos/vikt-sav/strmcrown-site-new/releases/tags/essay-vol1",
        { signal: controller.signal })
    .then(function (r) { return r.json(); })
    .then(function (release) {
      clearTimeout(timer);
      var assets = release.assets || [];
      for (var i = 0; i < assets.length; i++) {
        if (assets[i].name === "essay-vol1-history.pdf") {
          render(assets[i].download_count);
          try {
            sessionStorage.setItem(CACHE_KEY,
              JSON.stringify({ n: assets[i].download_count, t: Date.now() }));
          } catch (e) {}
          break;
        }
      }
    })
    .catch(function () { clearTimeout(timer); });
})();
