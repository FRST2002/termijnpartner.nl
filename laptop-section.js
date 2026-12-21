/* Laptop-sectie: speelt één keer af zodra hij in beeld komt (geen scroll-koppeling) */
(function () {
  var s = document.getElementById('lp');
  if (!s) return;
  var kO = document.getElementById('kOmzet'), kA = document.getElementById('kAkkoord'), kN = document.getElementById('kAantal');
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function nl(n) { return n.toLocaleString('nl-NL'); }
  function set(p) { kO.textContent = '\u20ac ' + nl(Math.round(p * 450000)); kA.textContent = Math.round(p * 68) + '%'; kN.textContent = Math.round(p * 6); }
  var started = false;
  function run() {
    if (started) return; started = true;
    s.classList.add('on');
    if (reduce) { set(1); return; }
    var t0 = null, delay = 1500, dur = 1700;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, Math.max(0, (ts - t0 - delay) / dur));
      set(1 - Math.pow(1 - p, 3));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en, ob) { if (en[0].isIntersecting) { run(); ob.disconnect(); } }, { threshold: 0.35 }).observe(s);
  } else { run(); }
})();
