/* Blueprint: the entrance film, about three and a half seconds.
   A desk lamp is sketched freehand in pencil, the wobbly lines pull tight into a crisp isometric drawing with its
   dimensions, then the drawing swings into perspective and fills in as a shaded 3D model while the blueprint sheet
   comes up behind it. Drawn on one 2D canvas. Click, tap or press a key to skip. It does not play for people who ask for
   reduced motion (the class "intro" is only set when motion is allowed). */
window.addEventListener('fresh-science-ready', () => {
  'use strict';
  const root = document.documentElement, el = document.getElementById('intro');
  let ended = false;
  function finish(fast) {
    if (ended) return; ended = true;
    el.style.transition = `opacity ${fast ? 0.18 : 0.5}s ease`; el.style.opacity = '0'; el.style.pointerEvents = 'none';
    setTimeout(() => { root.classList.remove('intro'); el.remove(); window.dispatchEvent(new Event('dt-intro-done')); }, fast ? 200 : 520);
  }
  if (!root.classList.contains('intro') || !el) { if (el) el.remove(); root.classList.remove('intro'); return; }
  try { sessionStorage.setItem('dt.intro', '1'); } catch (e) { }
  const c = document.getElementById('introCanvas'), g = c.getContext('2d'), cap = document.getElementById('introCap');
  if (!g) { finish(true); return; }

  /* ---- the lamp as convex solids: vertices, faces, and which edges are hard (drawn) ---- */
  const SOLIDS = [];
  const v3 = (x, y, z) => [x, y, z], sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], mul = (a, k) => [a[0] * k, a[1] * k, a[2] * k];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  function box(x0, y0, z0, x1, y1, z1, col) {
    const V = [v3(x0, y0, z0), v3(x1, y0, z0), v3(x1, y1, z0), v3(x0, y1, z0), v3(x0, y0, z1), v3(x1, y0, z1), v3(x1, y1, z1), v3(x0, y1, z1)];
    SOLIDS.push({ V, F: [[0, 3, 2, 1], [4, 5, 6, 7], [0, 1, 5, 4], [3, 7, 6, 2], [0, 4, 7, 3], [1, 2, 6, 5]].map(f => ({ f })), col });
  }
  // a prism or frustum from a to b with n sides (radius ra at a, rb at b); its sides are smooth (no hard edges between)
  function tube(a, b, ra, rb, n, col) {
    const ax = norm(sub(b, a)), ref = Math.abs(ax[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0], u = norm(cross(ax, ref)), w = cross(ax, u), V = [];
    for (let k = 0; k < n; k++) { const t = k / n * Math.PI * 2, d = add(mul(u, Math.cos(t)), mul(w, Math.sin(t))); V.push(add(a, mul(d, ra))); }
    for (let k = 0; k < n; k++) { const t = k / n * Math.PI * 2, d = add(mul(u, Math.cos(t)), mul(w, Math.sin(t))); V.push(add(b, mul(d, rb))); }
    const F = [{ f: [...Array(n).keys()].reverse() }, { f: [...Array(n).keys()].map(k => k + n) }];
    for (let k = 0; k < n; k++) F.push({ f: [k, (k + 1) % n, n + (k + 1) % n, n + k], smooth: true });
    SOLIDS.push({ V, F, col });
  }
  const P0 = v3(-4.8, 3.6, 0), P1 = v3(-1.8, 16.5, 0), P2 = v3(8.2, 21, 0), D = norm(v3(0.42, -1, 0));
  box(-8.5, 0, -5.5, 8.5, 2.4, 5.5, '#c8955a');
  box(4, 2.4, 1.5, 6.4, 3.3, 3.3, '#15365c');
  tube(P0, P1, 0.55, 0.55, 8, '#c3cfdb');
  tube(add(P0, v3(0, 0, -0.9)), add(P0, v3(0, 0, 0.9)), 1.25, 1.25, 12, '#d2a64a');
  tube(add(P1, v3(0, 0, -0.8)), add(P1, v3(0, 0, 0.8)), 0.95, 0.95, 12, '#d2a64a');
  tube(P1, P2, 0.5, 0.5, 8, '#c3cfdb');
  tube(add(P2, mul(D, 0.05)), add(P2, mul(D, 5.7)), 1.4, 4.4, 16, '#f08a24');
  const BULB = add(P2, mul(D, 4.6));
  // edges: each pair of neighbouring faces; hard unless both faces are smooth sides
  for (const s of SOLIDS) {
    const E = new Map();
    s.F.forEach((F, fi) => F.f.forEach((a, k) => { const b = F.f[(k + 1) % F.f.length], key = a < b ? a + ',' + b : b + ',' + a; const e = E.get(key) || { a, b, faces: [] }; e.faces.push(fi); E.set(key, e); }));
    s.E = [...E.values()].map(e => ({ ...e, hard: !e.faces.every(fi => s.F[fi].smooth) }));
  }
  const allEdges = SOLIDS.flatMap((s, si) => s.E.map(e => ({ ...e, si })));
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  /* ---- camera: isometric (orthographic) blending into a turning perspective view ---- */
  let W = 0, H = 0, S = 1, CX = 0, CY = 0;
  function size() { const d = Math.min(window.devicePixelRatio || 1, 2); W = c.clientWidth; H = c.clientHeight; c.width = Math.round(W * d); c.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); S = Math.min(W * 0.92, H * 0.9) / 36; CX = W / 2; CY = H * 0.41; }
  const TILT = Math.atan(1 / Math.SQRT2);
  function view(p, yaw) {
    const x0 = p[0] + 0.5, y0 = p[1] - 10.5, z0 = p[2];
    const cy = Math.cos(yaw), sy = Math.sin(yaw), x1 = cy * x0 + sy * z0, z1 = -sy * x0 + cy * z0;
    const ct = Math.cos(TILT), st = Math.sin(TILT), y2 = ct * y0 - st * z1, z2 = st * y0 + ct * z1;
    return [x1, y2, z2];
  }
  function proj(q, persp) { const k = 1 + persp * (90 / (90 - q[2]) - 1); return [CX + q[0] * S * k, CY - q[1] * S * k, q[2]]; }

  /* ---- timeline ---- */
  const T = { sketch: [0.15, 1.25], tight: [1.25, 2.05], model: [2.05, 3.05], end: 3.35 };
  const cl = x => Math.max(0, Math.min(1, x)), ez = x => { x = cl(x); return x * x * (3 - 2 * x); }, span = (t, [a, b]) => cl((t - a) / (b - a));
  let stage = -1;
  const CAPS = [['Sketch', 'freehand ideas'], ['Draw', 'isometric, to scale'], ['Model', 'ready to make']];
  function caption(i) { if (i === stage) return; stage = i; cap.classList.remove('on'); setTimeout(() => { cap.firstChild.textContent = CAPS[i][0]; cap.lastChild.textContent = CAPS[i][1]; cap.classList.add('on'); }, 60); }
  function line(a, b, wob, seed) {
    if (wob < 0.02) { g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); return; }
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L, over = 0.08 * wob;
    const s0 = [a[0] - dx * over * rnd(seed), a[1] - dy * over * rnd(seed)], s1 = [b[0] + dx * over * rnd(seed + 3), b[1] + dy * over * rnd(seed + 3)];
    const bend = (rnd(seed + 7) - 0.5) * Math.min(14, L * 0.12) * wob;
    g.moveTo(s0[0] + nx * (rnd(seed + 1) - 0.5) * 3 * wob, s0[1] + ny * (rnd(seed + 1) - 0.5) * 3 * wob);
    g.quadraticCurveTo((s0[0] + s1[0]) / 2 + nx * bend, (s0[1] + s1[1]) / 2 + ny * bend, s1[0], s1[1]);
  }
  function dimension(a, b, off, label, al) {
    if (al <= 0) return; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L * off, ny = dx / L * off, A = [a[0] + nx, a[1] + ny], B = [b[0] + nx, b[1] + ny];
    g.save(); g.globalAlpha = al; g.strokeStyle = '#1f6fd1'; g.fillStyle = '#1f6fd1'; g.lineWidth = 1;
    g.beginPath(); g.moveTo(a[0] + nx * 0.2, a[1] + ny * 0.2); g.lineTo(A[0] + nx * 0.15, A[1] + ny * 0.15); g.moveTo(b[0] + nx * 0.2, b[1] + ny * 0.2); g.lineTo(B[0] + nx * 0.15, B[1] + ny * 0.15); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); g.stroke();
    const ang = Math.atan2(dy, dx); [[A, ang + Math.PI], [B, ang]].forEach(([p, an]) => { g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(p[0] - 8 * Math.cos(an - 0.35), p[1] - 8 * Math.sin(an - 0.35)); g.lineTo(p[0] - 8 * Math.cos(an + 0.35), p[1] - 8 * Math.sin(an + 0.35)); g.fill(); });
    g.translate((A[0] + B[0]) / 2, (A[1] + B[1]) / 2); let r = ang; if (r > Math.PI / 2) r -= Math.PI; if (r < -Math.PI / 2) r += Math.PI; g.rotate(r);
    g.font = '600 12px GeistMono, ui-monospace, monospace'; g.textAlign = 'center'; g.textBaseline = 'bottom'; g.fillStyle = '#0d2a4a'; g.fillText(label, 0, -4); g.restore();
  }
  const LIGHT = norm([0.5, 0.8, 0.6]);
  const shade = (hex, k) => { const n = parseInt(hex.slice(1), 16), f = v => Math.round(Math.min(255, v * k)); return `rgb(${f((n >> 16) & 255)},${f((n >> 8) & 255)},${f(n & 255)})`; };
  let t0 = 0, raf = 0;
  function draw(now) {
    if (ended) return; if (!t0) t0 = now; const t = (now - t0) / 1000;
    caption(t < T.tight[0] ? 0 : t < T.model[0] ? 1 : 2);
    const sk = span(t, T.sketch), ti = ez(span(t, T.tight)), mo = ez(span(t, T.model));
    const yaw = Math.PI / 4 - mo * 0.55, persp = mo;
    g.clearRect(0, 0, W, H);
    // the sheet: paper white turning into blueprint sky, with its grid
    g.fillStyle = '#fbfdff'; g.fillRect(0, 0, W, H);
    if (mo > 0) { g.globalAlpha = mo; const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, '#dcecfb'); gr.addColorStop(1, '#eef6fe'); g.fillStyle = gr; g.fillRect(0, 0, W, H); g.globalAlpha = 1; }
    const gs = 24; g.strokeStyle = `rgba(31,111,209,${0.06 + 0.05 * ti})`; g.lineWidth = 1; g.beginPath(); for (let x = (CX % gs) + 0.5; x < W; x += gs) { g.moveTo(x, 0); g.lineTo(x, H); } for (let y = (CY % gs) + 0.5; y < H; y += gs) { g.moveTo(0, y); g.lineTo(W, y); } g.stroke();
    // isometric guide lines while drawing
    if (ti > 0 && mo < 1) { g.save(); g.globalAlpha = 0.16 * ti * (1 - mo); g.strokeStyle = '#1f6fd1'; g.beginPath(); const dx = H / Math.tan(Math.PI / 6), step = gs * 2 / Math.sin(Math.PI / 6); for (let x = -dx; x < W + dx; x += step) { g.moveTo(x, 0); g.lineTo(x + dx, H); g.moveTo(x, 0); g.lineTo(x - dx, H); } g.stroke(); g.restore(); }
    const VQ = SOLIDS.map(s => s.V.map(p => view(p, yaw))), VP = VQ.map(L => L.map(q => proj(q, persp)));
    const CEN = VQ.map(L => mul(L.reduce((a, p) => add(a, p), [0, 0, 0]), 1 / L.length));
    const nrm = (si, f) => { const q = VQ[si], a = q[f[0]], b = q[f[1]], cc = q[f[2]]; let n = norm(cross(sub(b, a), sub(cc, a))); const m = mul(f.reduce((acc, i) => add(acc, q[i]), [0, 0, 0]), 1 / f.length); if ((m[0] - CEN[si][0]) * n[0] + (m[1] - CEN[si][1]) * n[1] + (m[2] - CEN[si][2]) * n[2] < 0) n = mul(n, -1); return n; };
    // the model: faces filled back to front once the drawing turns into a model
    if (mo > 0) {
      const faces = [];
      SOLIDS.forEach((s, si) => s.F.forEach(F => { const q = F.f.map(i => VQ[si][i]); const n = nrm(si, F.f); if (n[2] <= 0) return; faces.push({ si, F, z: q.reduce((a, p) => a + p[2], 0) / q.length, k: 0.62 + 0.45 * Math.max(0, n[0] * LIGHT[0] + n[1] * LIGHT[1] + n[2] * LIGHT[2]) }); }));
      faces.sort((a, b) => a.z - b.z);
      g.save(); g.globalAlpha = mo;
      for (const f of faces) { const P = f.F.f.map(i => VP[f.si][i]); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = shade(SOLIDS[f.si].col, f.k); g.fill(); g.strokeStyle = g.fillStyle; g.lineWidth = 0.6; g.stroke(); }
      const bq = proj(view(BULB, yaw), persp), br = 1.45 * S * (1 + persp * (90 / (90 - view(BULB, yaw)[2]) - 1)); const rg = g.createRadialGradient(bq[0], bq[1], 0, bq[0], bq[1], br * 3); rg.addColorStop(0, 'rgba(255,240,200,.95)'); rg.addColorStop(0.35, 'rgba(255,220,150,.35)'); rg.addColorStop(1, 'rgba(255,220,150,0)'); g.fillStyle = rg; g.beginPath(); g.arc(bq[0], bq[1], br * 3, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    // the lines: pencil sketch → crisp ink → the model's outline
    const wob = 1 - ti, nE = allEdges.length;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    g.strokeStyle = ti < 1 ? `rgba(${Math.round(90 - 77 * ti)},${Math.round(98 - 56 * ti)},${Math.round(112 - 38 * ti)},${0.75 + 0.25 * ti})` : '#0d2a4a';
    g.lineWidth = 1.3 + 0.5 * ti - 0.6 * mo; g.globalAlpha = 1 - mo * 0.45;
    g.beginPath();
    allEdges.forEach((e, i) => {
      const show = cl(sk * 1.35 - (i / nE) * 0.35); if (show <= 0) return;
      const fv = SOLIDS[e.si].F, q = VQ[e.si], P = VP[e.si];
      const front = e.faces.map(fi => nrm(e.si, fv[fi].f)[2] > 0);
      const sil = front.length === 2 && front[0] !== front[1], vis = front.some(Boolean);
      if (!(e.hard ? vis : sil)) return;
      const a = P[e.a], b = P[e.b], k = cl(show * 1.4), m = [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
      line(a, m, wob, i * 3.1);
    });
    // the bulb: a circle
    const bq = proj(view(BULB, yaw), persp); g.moveTo(bq[0] + 1.45 * S, bq[1]); if (sk > 0.6) g.arc(bq[0], bq[1], 1.45 * S, 0, Math.PI * 2 * cl((sk - 0.6) / 0.4));
    g.stroke(); g.restore();
    // dimensions on the isometric drawing
    const dimA = ti * (1 - mo);
    if (dimA > 0) { const pa = proj(view(v3(-8.5, 0, 5.5), yaw), persp), pb = proj(view(v3(8.5, 0, 5.5), yaw), persp), ph0 = proj(view(v3(-8.5, 0, -5.5), yaw), persp), ph1 = proj(view(v3(-8.5, 24, -5.5), yaw), persp); dimension(pa, pb, -22, '170', dimA); dimension(ph0, ph1, -26, '240', dimA); }
    if (t >= T.end) { finish(false); return; }
    raf = requestAnimationFrame(draw);
  }
  size(); addEventListener('resize', size);
  const skip = () => { cancelAnimationFrame(raf); finish(true); };
  el.addEventListener('click', skip); addEventListener('keydown', function k(e) { if (ended) { removeEventListener('keydown', k); return; } if (e.key === 'Tab') return; skip(); }); el.addEventListener('touchstart', skip, { passive: true });
  raf = requestAnimationFrame(draw);
  setTimeout(() => finish(true), 6000);   // never hold the page if frames stall
}, { once: true });
