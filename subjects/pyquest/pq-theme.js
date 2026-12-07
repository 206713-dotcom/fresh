// PyQuest: dark (the default) or white screen, like Elements. Loaded in the page head so the page is drawn in the
// chosen colours from the start; the sun / moon button in the bar (data-pq-theme) switches and saves the choice.
(function () {
  var root = document.documentElement;
  function apply(light) {
    if (light) root.dataset.theme = 'light'; else delete root.dataset.theme;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = light ? '#ffffff' : '#000000';
    var buttons = document.querySelectorAll('[data-pq-theme]');
    for (var i = 0; i < buttons.length; i++) buttons[i].setAttribute('aria-pressed', String(light));
  }
  try { if (localStorage.getItem('pq-theme') === 'light') apply(true); } catch (e) {}
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('[data-pq-theme]')) return;
    var light = root.dataset.theme !== 'light';
    apply(light);
    try { localStorage.setItem('pq-theme', light ? 'light' : 'dark'); } catch (err) {}
  });
})();
