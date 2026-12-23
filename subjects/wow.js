/* Fresh: what every homepage's opening picture shares (look: wow.css). [data-depth] layers drift with the scroll and the pointer;
   the picture stops moving when it is off the screen; the entrance plays once a visit. WOW.on(fn) runs fn(true or false) as the
   picture comes and goes, for a site that draws its own canvas. */
(function () {
  'use strict';
  const still = matchMedia('(prefers-reduced-motion: reduce)'), fns = [], seen = new Set(); let W = null, L = [], raf = 0, px = 0, away = null;
  function set() {
    raf = 0; if (!W || still.matches) return; const y = Math.max(0, -W.getBoundingClientRect().top + 0) - 0;
    for (const e of L) { const d = +e.dataset.depth; e.style.transform = `translate3d(${(-px * d * 2.2).toFixed(1)}px, ${(Math.min(y, 900) * d * .035).toFixed(1)}px, 0)`; }
  }
  const later = () => { if (!raf && away === false && L.length) raf = requestAnimationFrame(set); };
  const io = 'IntersectionObserver' in window && new IntersectionObserver(es => es.forEach(e => { if (e.target !== W) return; away = !e.isIntersecting; W.classList.toggle('is-away', away); fns.forEach(f => f(!away)); }), { rootMargin: '40px' });
  function find() {
    const w = [...document.querySelectorAll('.wow')].find(x => x.offsetParent !== null || x.getClientRects().length); if (!w) return;
    if (w !== W) { if (W && io) io.unobserve(W); W = w; away = false; if (io) io.observe(w); if (!seen.has(w)) { seen.add(w); w.classList.add('is-new'); setTimeout(() => w.classList.remove('is-new'), 1800); } }
    L = [...W.querySelectorAll('[data-depth]')];
  }
  addEventListener('scroll', later, { passive: true }); document.addEventListener('scroll', later, { passive: true, capture: true });
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; px = e.clientX / innerWidth * 2 - 1; later(); }, { passive: true });
  addEventListener('hashchange', () => setTimeout(find, 60)); document.addEventListener('DOMContentLoaded', find); addEventListener('load', find); find();
  window.WOW = { on(f) { fns.push(f); if (away !== null) f(!away); }, find, still: () => still.matches };
})();
