// The Krillion section on the Fresh homepage: its moving title and the creatures. The two scripts that draw them load
// only when the section is about to come on screen; until then (or without them) the title is plain text.
(function () {
  const box = document.getElementById('krillion'); if (!box) return;
  const load = (f) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'krillion/' + f; s.onload = ok; s.onerror = no; document.head.append(s); });
  async function go() {
    try { await load('creatures.js?v=2'); await load('surface.js?v=1'); } catch { return; }
    const css = getComputedStyle(box), d = Math.min(devicePixelRatio || 1, 2);
    for (const cv of box.querySelectorAll('canvas[data-krill]')) {
      const px = 150, x = cv.getContext('2d'); cv.width = cv.height = px * d; x.scale(px * d / 150, px * d / 150); x.translate(75, 75); window.KrillCreatures.draw(x, +cv.dataset.krill, .4);
    }
    window.KrillSurface.mount(box.querySelector('.krill-surf'), ['Krillion'], { sky: css.getPropertyValue('--paper').trim() || undefined, ink: css.getPropertyValue('--brand').trim() || undefined, face: getComputedStyle(box.querySelector('h2')).fontFamily });
    box.classList.add('is-on');
    if (window.IntersectionObserver) new IntersectionObserver((es) => box.classList.toggle('is-away', !es[es.length - 1].isIntersecting)).observe(box);   // the creatures rest off screen
  }
  if (!window.IntersectionObserver) return go();
  const eye = new IntersectionObserver((e) => { if (e.some((x) => x.isIntersecting)) { eye.disconnect(); go(); } }, { rootMargin: '900px 0px' }); eye.observe(box);
})();
