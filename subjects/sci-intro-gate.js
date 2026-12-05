/* Decides, before the page paints, whether the entrance film plays (sci-intro.js): once per visit, never with reduced motion; ?intro forces it. */
(function () {
  try {
    var s = document.currentScript, key = 'fresh.intro.' + (s && s.dataset.subject || 'x');
    var force = /[?&]intro\b/.test(location.search), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (force || (!still && !sessionStorage.getItem(key))) document.documentElement.classList.add('sci-intro');
  } catch (e) { /* storage blocked: no film */ }
})();
