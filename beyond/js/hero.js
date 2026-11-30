/* Fresh Beyond: the live drawing on the hub. A curve in lime, a point gliding along it with its tangent in gold, and the
   area under the curve filling up behind the point: the derivative and the integral on one picture.
   At most 30 frames a second, only while it is on screen and the tab is visible; one still frame for reduced motion. */
(function () {
  'use strict';
  const f = x => 0.95 * Math.sin(x) + 0.35 * Math.sin(2.2 * x + 0.4) + 0.15 * Math.sin(0.5 * x);
  const df = x => (f(x + 1e-4) - f(x - 1e-4)) / 2e-4;
  function mount(c, cap) {
    if (!c) return () => { };
    const g = c.getContext('2d'), still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0, last = 0, t0 = performance.now(), seen = true, dead = false, shown = '';
    function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2); w = c.clientWidth; h = c.clientHeight; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
    function frame(time) {
      const sec = (time - t0) / 1000;
      g.clearRect(0, 0, w, h);
      const wide = w > 820, cp = c.parentElement && c.parentElement.querySelector('.hero-copy'), cr = cp ? cp.getBoundingClientRect().right - c.getBoundingClientRect().left : 0, x0 = wide ? Math.max(w * 0.42, cr + 36) : 0, cy = wide ? h * 0.54 : h - 105, sy = wide ? Math.min(h * 0.16, 92) : 52, sx = (w - x0) / 13;
      const X = x => x0 + (x + 1) * sx, Y = y => cy - y * sy, a0 = -0.5;
      g.save(); g.beginPath(); g.rect(x0 - (wide ? 40 : 0), wide ? 0 : cy - 120, w, h); g.clip();
      // a faint grid that fades in from the left
      const grad = g.createLinearGradient(x0, 0, w, 0); grad.addColorStop(0, 'rgba(228,238,178,0)'); grad.addColorStop(.25, 'rgba(228,238,178,.07)'); grad.addColorStop(1, 'rgba(228,238,178,.05)');
      g.strokeStyle = grad; g.lineWidth = 1; g.beginPath(); for (let x = -1; x <= 13; x++) { g.moveTo(X(x), 0); g.lineTo(X(x), h); } for (let y = -6; y <= 6; y++) { g.moveTo(x0, Y(y * .5)); g.lineTo(w, Y(y * .5)); } g.stroke();
      g.strokeStyle = 'rgba(228,238,178,.22)'; g.beginPath(); g.moveTo(x0, Y(0)); g.lineTo(w, Y(0)); g.stroke();
      // the point glides to and fro along the curve
      const a = 0.6 + 4.4 * (1 - Math.cos(sec * 0.32)), ya = f(a), m = df(a);
      // the area from a0 to a
      g.beginPath(); g.moveTo(X(a0), Y(0)); for (let x = a0; x <= a; x += 0.05) g.lineTo(X(x), Y(f(x))); g.lineTo(X(a), Y(ya)); g.lineTo(X(a), Y(0)); g.closePath();
      const fill = g.createLinearGradient(0, Y(1.4), 0, Y(-1.4)); fill.addColorStop(0, 'rgba(232,189,98,.30)'); fill.addColorStop(.5, 'rgba(232,189,98,.08)'); fill.addColorStop(1, 'rgba(232,189,98,.30)'); g.fillStyle = fill; g.fill();
      // the curve, with a soft glow made of two strokes
      g.beginPath(); for (let px = x0 - 40; px <= w + 4; px += 3) { const x = (px - x0) / sx - 1, y = Y(f(x)); if (px === x0 - 40) g.moveTo(px, y); else g.lineTo(px, y); }
      g.lineJoin = 'round'; g.strokeStyle = 'rgba(228,238,178,.12)'; g.lineWidth = 12; g.stroke(); g.strokeStyle = '#e4eeb2'; g.lineWidth = 2.6; g.stroke();
      // the tangent at the point
      const L = 1.7 / Math.hypot(1, m * sy / sx); g.strokeStyle = 'rgba(232,189,98,.9)'; g.lineWidth = 2; g.beginPath(); g.moveTo(X(a - L), Y(ya - m * L)); g.lineTo(X(a + L), Y(ya + m * L)); g.stroke();   // the same length on screen at any slope
      g.fillStyle = 'rgba(245,220,162,.25)'; g.beginPath(); g.arc(X(a), Y(ya), 12, 0, 7); g.fill(); g.fillStyle = '#f5dca2'; g.beginPath(); g.arc(X(a), Y(ya), 5, 0, 7); g.fill();
      g.font = '500 13px "JetBrains Mono", monospace'; g.fillStyle = 'rgba(245,220,162,.9)'; g.textAlign = 'left'; g.fillText(`slope ${m >= 0 ? ' ' : '−'}${Math.abs(m).toFixed(2)}`, X(a) + 16, Y(ya) - 16);
      g.restore();
      const txt = 'A curve, its tangent at a point, and the area up to that point'; if (cap && shown !== txt) { shown = txt; cap.textContent = txt; }
    }
    function loop(time) { if (dead) return; raf = requestAnimationFrame(loop); if (!seen || document.hidden || time - last < 33) return; last = time; frame(time); }
    size(); frame(t0 + 4200);
    const ro = window.ResizeObserver ? new ResizeObserver(() => { size(); frame(still ? t0 + 4200 : performance.now()); }) : null; if (ro) ro.observe(c);
    const io = window.IntersectionObserver ? new IntersectionObserver(es => { seen = es[0].isIntersecting; }) : null; if (io) io.observe(c);
    if (!still) raf = requestAnimationFrame(loop);
    return () => { dead = true; cancelAnimationFrame(raf); if (ro) ro.disconnect(); if (io) io.disconnect(); };
  }
  window.Hero = { mount };
})();
