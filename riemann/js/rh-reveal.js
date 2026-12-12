// Sections rise and fade in once as they come into view: headings, boxes, figures, tables and quiz questions.
// Nothing moves with reduced motion; anything already on screen at load is shown at once.
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  const els = document.querySelectorAll('.ch h2, .ch .box, .ch .fig, .ch .tw, .ch > table.t, .quiz > li, .books li, .film-sec .film');
  const io = new IntersectionObserver((es) => {
    for (const e of es) if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  const vh = innerHeight;
  els.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh && r.bottom > 0) return;
    el.classList.add('rv'); io.observe(el);
  });
  // jumping to a chapter shows everything above where you land
  addEventListener('hashchange', () => { document.querySelectorAll('.rv:not(.in)').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) { el.classList.add('in'); io.unobserve(el); } }); });
})();
