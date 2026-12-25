// The Krillion picture in "More on Fresh" on the homepage: its title half under a moving sea, with the krill. The two
// scripts that draw it load only when it is about to come on screen; until then (or without them) the title is plain text.
(function () {
  const box = document.getElementById('krillion'); if (!box) return;
  const load = (f) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'krillion/' + f; s.onload = ok; s.onerror = no; document.head.append(s); });
  async function go() {
    try { await load('creatures.js?v=2'); await load('surface.js?v=1'); } catch { return; }
    const css = getComputedStyle(box);
    window.KrillSurface.mount(box.querySelector('.krill-surf'), ['Krillion'], { sky: '#f1f5df', ink: css.getPropertyValue('--brand').trim() || undefined, face: getComputedStyle(box.querySelector('.krill-name')).fontFamily });
    box.classList.add('is-on');
  }
  if (!window.IntersectionObserver) return go();
  const eye = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { eye.disconnect(); go(); } }, { rootMargin: '900px 0px' }); eye.observe(box);
})();
