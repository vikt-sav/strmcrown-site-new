/* Лента новостей на главной: нативная прокрутка колесом/тачем плюс
   медленная бесконечная автопрокрутка. Зацикливание — через
   дублирование набора записей и мгновенный откат scrollTop.
   Автопрокрутка останавливается при наведении/фокусе, после ручной
   прокрутки (4 с) и при prefers-reduced-motion. */
(function () {
  var ticker = document.getElementById("news-ticker");
  if (!ticker) return;

  var track = ticker.querySelector(".ticker-track");
  var items = track ? Array.prototype.slice.call(track.children) : [];
  if (items.length < 4) return;

  var cloneFragment = document.createDocumentFragment();
  items.forEach(function (item) {
    var clone = item.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.setAttribute("tabindex", "-1");
    cloneFragment.appendChild(clone);
  });
  track.appendChild(cloneFragment);

  var loopHeight = 0;
  items.forEach(function (item) { loopHeight += item.offsetHeight; });
  if (loopHeight <= ticker.clientHeight) return;

  var reduceMotion = window.matchMedia
    && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var SPEED = 0.35;          // px за кадр (примерно 20 px/с)
  var HOLD_MS = 4000;
  var holding = false, holdTimer = null, lastTime = null, raf = null;

  function wrap() {
    if (ticker.scrollTop >= loopHeight) ticker.scrollTop -= loopHeight;
  }

  function hold() {
    holding = true;
    if (holdTimer) clearTimeout(holdTimer);
    holdTimer = setTimeout(function () { holding = false; }, HOLD_MS);
  }

  function frame(ts) {
    raf = requestAnimationFrame(frame);
    if (lastTime === null) { lastTime = ts; return; }
    var dt = Math.min(ts - lastTime, 100);
    lastTime = ts;
    if (holding) return;
    ticker.scrollTop += (SPEED * dt) / 16.67;
    wrap();
  }

  function start() {
    if (!raf && !reduceMotion) { lastTime = null; raf = requestAnimationFrame(frame); }
  }
  function stop() {
    if (raf) { cancelAnimationFrame(raf); raf = null; }
  }

  ticker.addEventListener("mouseenter", stop);
  ticker.addEventListener("mouseleave", start);
  ticker.addEventListener("focusin", stop);
  ticker.addEventListener("focusout", start);
  ticker.addEventListener("wheel", hold, { passive: true });
  ticker.addEventListener("touchstart", hold, { passive: true });
  ticker.addEventListener("scroll", wrap, { passive: true });
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) stop(); else start();
  });

  start();
})();
