/* Счётчик скачиваний PDF: GitHub сам считает загрузки релизного
   ассета, здесь только читаем публичный API и показываем число
   рядом с кнопкой. Число кэшируется на время сессии браузера,
   при ошибке API просто ничего не показываем. */
(function () {
  var span = document.querySelector("[data-download-count]");
  if (!span) return;

  var CACHE_KEY = "dl-essay-vol1";

  function render(n) {
    if (typeof n === "number" && n >= 0) span.textContent = " · " + n;
  }

  try {
    var cached = sessionStorage.getItem(CACHE_KEY);
    if (cached !== null) { render(+cached); return; }
  } catch (e) {}

  fetch("https://api.github.com/repos/vikt-sav/strmcrown-site-new/releases/tags/essay-vol1")
    .then(function (r) { return r.json(); })
    .then(function (release) {
      var assets = release.assets || [];
      for (var i = 0; i < assets.length; i++) {
        if (assets[i].name === "essay-vol1-history.pdf") {
          render(assets[i].download_count);
          try { sessionStorage.setItem(CACHE_KEY, String(assets[i].download_count)); } catch (e) {}
          break;
        }
      }
    })
    .catch(function () {});
})();
