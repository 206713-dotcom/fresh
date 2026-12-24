/* Decides, before the page paints, whether the entrance film plays (sci-intro.js): once per visit, never with reduced motion or on a topic link from the Fresh Planner (?from=planner); ?intro forces it. */
(function () {
  try {
    var s = document.currentScript, key = 'fresh.intro.' + (s && s.dataset.subject || 'x');
    var force = /[?&]intro\b/.test(location.search), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var planner = /[?&]from=planner\b/.test(location.search);
    if (force || (!still && !planner && !sessionStorage.getItem(key))) document.documentElement.classList.add('sci-intro');
  } catch (e) { /* storage blocked: no film */ }
})();
