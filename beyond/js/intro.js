/* Fresh Beyond: the opening, about four seconds (Quilio's intro.js played an orbital film; Beyond's is calculus).
   On deep green, a glowing curve draws itself; its tangent sweeps along it; the area underneath fills with Riemann
   rectangles that double until they merge into one smooth integral; then the curve gathers itself into the line under the
   "Fresh Beyond" wordmark and the hub fades in. Canvas 2D only.
   It plays once per browser session (sessionStorage "bx.intro"), only when Beyond is opened at its front door (no
   address, #start or #enter), never for a deep link to a lecture or practice page, and never for reduced motion (the
   class "intro" is set by the inline script in index.html). Skip, any click, tap or key ends it; a timeout always does. */
(function () {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  const I = (window.GCIntro = { playing: root.classList.contains('intro'), done: false });
  let ended = false, raf = 0;
  function finish(fast) {
    if (ended) return; ended = true; cancelAnimationFrame(raf);
    el.style.transition = `opacity ${fast ? 0.2 : 0.55}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); I.playing = false; I.done = true; window.dispatchEvent(new Event('gc-intro-done')); }, fast ? 220 : 580);
  }
  if (!I.playing || !el) { if (el) el.remove(); root.classList.remove('intro'); I.playing = false; I.done = true; return; }
  try { sessionStorage.setItem('bx.intro', '1'); } catch (e) { }
  const c = el.querySelector('canvas'), g = c.getContext('2d'), mark = el.querySelector('.intro-mark'), skip = el.querySelector('.intro-skip');
  if (!g) { finish(true); return; }
  let w = 0, h = 0;
  function size() { const dpr = Math.min(window.devicePixelRatio || 1, 2); w = innerWidth; h = innerHeight; c.width = Math.round(w * dpr); c.height = Math.round(h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); }
  size(); window.addEventListener('resize', size);
  const cl = v => Math.max(0, Math.min(1, v)), seg = (t, a, b) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
  // the curve, on [0, 1] across the screen
  const f = u => 0.5 * Math.sin(u * 5.2 - 0.9) + 0.22 * Math.sin(u * 11 + 0.6) + 0.18;
  const df = u => (f(u + 1e-4) - f(u - 1e-4)) / 2e-4;
  const N = 220, D = 4.1;
  function frame(now) {
    if (ended) return;
    const t = (now - t0) / 1000, mx = w * 0.08, span = w * 0.84, cy = h * 0.56, amp = Math.min(h * 0.2, 170);
    const X = u => mx + u * span, Y = v => cy - v * amp, base = Y(-0.42);
    g.clearRect(0, 0, w, h);
    // where the wordmark's underline will be
    const r = mark.getBoundingClientRect(), ux0 = r.left + r.width * 0.06, ux1 = r.right - r.width * 0.06, uy = r.bottom + Math.min(18, h * 0.02);
    const morph = seg(t, 2.95, 3.65), draw = seg(t, 0, 1.15);
    const pts = []; for (let i = 0; i <= N; i++) { const u = i / N, x = X(u), y = Y(f(u)), tx = ux0 + (ux1 - ux0) * u, ty = uy + Math.sin(u * Math.PI) * 6; pts.push([x + (tx - x) * morph, y + (ty - y) * morph]); }
    // the area: Riemann rectangles that double, then merge into one smooth fill
    const a = 0.22, b = 0.78, rects = seg(t, 1.55, 1.8) * (1 - seg(t, 2.55, 2.9)), smooth = seg(t, 2.45, 2.85) * (1 - morph);
    if (rects > 0) {
      const level = Math.min(5, Math.floor((t - 1.55) / 0.2)), n = 4 << Math.max(0, level), wdt = (b - a) / n;
      g.save(); g.globalAlpha = rects;
      for (let i = 0; i < n; i++) { const u0 = a + i * wdt, v = f(u0 + wdt / 2), x0 = X(u0), x1 = X(u0 + wdt), y = Y(v); g.fillStyle = 'rgba(232,189,98,.20)'; g.fillRect(x0, Math.min(y, base), x1 - x0, Math.abs(base - y)); if (n <= 32) { g.strokeStyle = 'rgba(245,220,162,.55)'; g.lineWidth = 1; g.strokeRect(x0, Math.min(y, base), x1 - x0, Math.abs(base - y)); } }
      g.restore();
    }
    if (smooth > 0) {
      g.save(); g.globalAlpha = smooth; const gr = g.createLinearGradient(0, Y(0.9), 0, base); gr.addColorStop(0, 'rgba(232,189,98,.42)'); gr.addColorStop(1, 'rgba(232,189,98,.06)'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(X(a), base); for (let u = a; u <= b + 1e-9; u += 0.004) g.lineTo(X(u), Y(f(u))); g.lineTo(X(b), base); g.closePath(); g.fill();
      g.font = `400 ${Math.round(Math.min(w, h) * 0.05)}px "Source Serif 4", Georgia, serif`; g.fillStyle = 'rgba(245,220,162,.9)'; g.textAlign = 'center'; g.fillText('∫', X((a + b) / 2), base - 14); g.restore();
    }
    // the curve itself, drawn left to right, glowing
    const m = Math.max(1, Math.floor(N * draw));
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= m; i++) { const p = pts[i]; if (i) g.lineTo(p[0], p[1]); else g.moveTo(p[0], p[1]); }
    g.strokeStyle = 'rgba(228,238,178,.13)'; g.lineWidth = 16; g.stroke(); g.strokeStyle = 'rgba(228,238,178,.3)'; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#eef6c8'; g.lineWidth = 2.6; g.stroke(); g.restore();
    if (draw < 1) { const p = pts[m]; g.fillStyle = '#f5dca2'; g.beginPath(); g.arc(p[0], p[1], 5, 0, 7); g.fill(); }
    // the tangent sweeping along
    const sweep = seg(t, 0.65, 2.25), tan = seg(t, 0.65, 0.85) * (1 - seg(t, 2.25, 2.55));
    if (tan > 0) {
      const u = 0.06 + 0.88 * sweep, x = X(u), y = Y(f(u)), slope = -df(u) * amp / span, L = Math.min(w, h) * 0.16, k = L / Math.hypot(1, slope);
      g.save(); g.globalAlpha = tan; g.strokeStyle = '#e8bd62'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x - k, y - slope * k); g.lineTo(x + k, y + slope * k); g.stroke();
      g.fillStyle = 'rgba(245,220,162,.3)'; g.beginPath(); g.arc(x, y, 13, 0, 7); g.fill(); g.fillStyle = '#f5dca2'; g.beginPath(); g.arc(x, y, 5.5, 0, 7); g.fill(); g.restore();
    }
    el.style.setProperty('--k', seg(t, 3.1, 3.7).toFixed(3)); el.style.setProperty('--k2', seg(t, 3.45, 3.95).toFixed(3));
    if (t >= D) { finish(false); return; }
    raf = requestAnimationFrame(frame);
  }
  let t0 = performance.now(); raf = requestAnimationFrame(frame);
  I.at = sec => { t0 = performance.now() - sec * 1000; frame(performance.now()); };   // for checking one moment by hand
  const quit = () => finish(true);
  if (skip) skip.addEventListener('click', quit);
  window.addEventListener('pointerdown', quit, { once: true, passive: true }); window.addEventListener('keydown', quit, { once: true });
  setTimeout(() => finish(false), 7000);   // whatever happens, the opening never stays
})();
