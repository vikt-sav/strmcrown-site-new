/* Вертикальная ротация ленты новостей на главной.
   Останавливается при наведении/фокусе и при prefers-reduced-motion. */
(function () {
  var ticker = document.getElementById("news-ticker");
  if (!ticker) return;

  var track = ticker.querySelector(".ticker-track");
  var items = track ? track.querySelectorAll(".news-item") : [];
  if (items.length < 4) return; // короткая лента и так видна целиком

  var reduceMotion = window.matchMedia
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) return;

  var itemHeight = items[0].offsetHeight;
  if (!itemHeight) return;

  var offset = 0;
  var timer = null;

  function step() {
    offset += itemHeight;
    if (offset >= itemHeight * (items.length - 2)) {
      offset = 0;
      track.style.transition = "none";
      track.style.transform = "translateY(0)";
      void track.offsetHeight; // reflow, чтобы сброс применился без анимации
      track.style.transition = "";
      return;
    }
    track.style.transform = "translateY(-" + offset + "px)";
  }

  function start() {
    if (!timer) timer = setInterval(step, 5000);
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
  }

  ticker.addEventListener("mouseenter", stop);
  ticker.addEventListener("mouseleave", start);
  ticker.addEventListener("focusin", stop);
  ticker.addEventListener("focusout", start);
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  start();
})();
