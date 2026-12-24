/* Fresh course kit: the opening picture's canvas. CKStage.run(canvas, { fps, setup(S), draw(ctx, S), drag(S, dx, dy), tap(S), move(S) }) keeps the canvas sharp
   (at most 2.2 million pixels), stops it off the screen or in a hidden tab, and draws one still picture for reduced motion (again on a drag or tap).
   S: { w, h, t, dt, px, py (the pointer, 0 to 1), down, still, tall (an upright screen), k (the picture's scale: 1 at 900 px high) }. */
(function (root) {
  'use strict';
  const RM = matchMedia('(prefers-reduced-motion: reduce)');
  function run(cv, o) {
    const ctx = cv.getContext('2d', { alpha: false }), S = { w: 0, h: 0, t: 0, dt: 0, px: .7, py: .5, down: false, still: RM.matches, tall: false, k: 1 }; let raf = 0, last = 0, seen = true, dead = false, slow = 0, cut = 1, lx = 0, ly = 0, moved = 0;
    function size() {
      const r = cv.getBoundingClientRect(), w = Math.max(1, Math.round(cv.clientWidth || r.width)), h = Math.max(1, Math.round(cv.clientHeight || r.height)); let d = Math.min(root.devicePixelRatio || 1, 2) * cut; if (w * h * d * d > 2.2e6) d = Math.sqrt(2.2e6 / (w * h));
      cv.width = Math.round(w * d); cv.height = Math.round(h * d); S.w = w; S.h = h; S.d = d; S.tall = h > w * 1.05; S.k = h / 900; if (o.setup) o.setup(S); once();
    }
    const paint = () => { ctx.setTransform(S.d, 0, 0, S.d, 0, 0); ctx.globalAlpha = 1; o.draw(ctx, S); };
    function frame(now) {
      raf = 0; if (dead) return; const dt = last ? (now - last) / 1000 : .016; last = now; S.dt = Math.min(.05, dt); S.t += S.dt; paint();
      if (dt > .045 && dt < .4) { if (++slow > 40 && cut > .55) { cut *= .8; slow = 0; size(); } } else if (slow) slow--;
      if (seen && !document.hidden && !S.still) raf = requestAnimationFrame(frame); else last = 0;
    }
    const wake = () => { if (!raf && !dead && !S.still && seen && !document.hidden) { last = 0; raf = requestAnimationFrame(frame); } };
    const once = () => { if (S.still || !raf) paint(); };
    const at = e => { const r = cv.getBoundingClientRect(); S.px = (e.clientX - r.left) / r.width; S.py = (e.clientY - r.top) / r.height; };
    const host = cv.closest('.wow') || cv, skip = e => e.target.closest('a,button');
    const dn = e => { if (skip(e)) return; at(e); S.down = true; moved = 0; lx = e.clientX; ly = e.clientY; };
    const mv = e => { if (e.pointerType === 'mouse' || S.down) at(e); if (o.move && !S.down) o.move(S); if (!S.down) return; const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY; moved += Math.abs(dx) + Math.abs(dy); if (o.drag) o.drag(S, dx, dy); once(); };
    const up = e => { if (!S.down) return; S.down = false; if (e.type === 'pointerup' && moved < 8 && o.tap) { o.tap(S); once(); } if (o.up) o.up(S); };
    host.addEventListener('pointerdown', dn); host.addEventListener('pointermove', mv); host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up); host.addEventListener('pointerleave', up);
    const io = new IntersectionObserver(es => { seen = es[es.length - 1].isIntersecting; wake(); }); io.observe(cv); const ro = new ResizeObserver(size); ro.observe(cv);
    const vis = () => wake(), rm = () => { S.still = RM.matches; wake(); once(); }; document.addEventListener('visibilitychange', vis); RM.addEventListener('change', rm);
    size(); wake();
    return () => { dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis); RM.removeEventListener('change', rm); for (const [n, f] of [['pointerdown', dn], ['pointermove', mv], ['pointerup', up], ['pointercancel', up], ['pointerleave', up]]) host.removeEventListener(n, f); };
  }
  // small drawing help shared by the worlds
  const rnd = seed => { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = Math.imul(a ^ (a >>> 15), a | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mix = (a, b, t) => { const x = hex(a), y = hex(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * t)).join()})`; };
  const grad = (c, x0, y0, x1, y1, st) => { const g = c.createLinearGradient(x0, y0, x1, y1); st.forEach((s, i) => Array.isArray(s) ? g.addColorStop(s[0], s[1]) : g.addColorStop(i / (st.length - 1), s)); return g; };
  const rr = (c, x, y, w, h, r) => { c.beginPath(); c.roundRect(x, y, w, h, r); };
  const layer = (w, h, d, fn) => { const e = document.createElement('canvas'); e.width = Math.max(1, Math.round(w * d)); e.height = Math.max(1, Math.round(h * d)); const c = e.getContext('2d'); c.scale(d, d); fn(c); return e; };
  root.CKStage = { run, rnd, mix, grad, rr, layer, clamp: (v, a, b) => Math.max(a, Math.min(b, v)), lerp: (a, b, t) => a + (b - a) * t, ease: t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t) };
})(window);
