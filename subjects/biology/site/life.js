/* Fresh Biology: the live scene on the start screen. One big idea at a time: a living cell, diffusion,
   photosynthesis, the double circulation, DNA and a food chain. */
(function () {
  'use strict';
  const TAU = Math.PI * 2, cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x)), lerp = (a, b, u) => a + (b - a) * u;
  const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const K = { lime: '#e4eeb2', gold: '#f3d77a', peach: '#f6bb83', cream: '#f6efd8', lav: '#b79cff', mint: '#a8e6c1', dim: '#7f9c8c', red: '#ff8a7a', sky: '#9fd3f2', leaf: '#7fd48a' };
  const IDEAS = {
    cell: { label: 'A living cell', say: 'The nucleus holds the genetic material and controls the cell. Mitochondria release energy in aerobic respiration, ribosomes make proteins, and the cell membrane controls what enters and leaves.', key: [['Nucleus', K.lav], ['Mitochondria', K.peach], ['Ribosomes', K.gold], ['Membrane', K.lime]] },
    diffusion: { label: 'Diffusion', say: 'Particles move randomly, so there is a net movement from a region of higher concentration to a region of lower concentration, down the concentration gradient, until they are evenly spread. No energy from respiration is needed.', key: [['Particles', K.gold], ['Membrane', K.lime]] },
    photosynthesis: { label: 'Photosynthesis', say: 'Chlorophyll in the leaf absorbs light energy. Carbon dioxide and water are used to make glucose, and oxygen is released: carbon dioxide + water → glucose + oxygen.', key: [['Light', K.gold], ['Carbon dioxide', K.dim], ['Water', K.sky], ['Oxygen', K.mint]] },
    circulation: { label: 'Double circulation', say: 'Blood passes through the heart twice on each circuit: the right side pumps it to the lungs to collect oxygen, and the left side pumps oxygenated blood to the rest of the body.', key: [['Oxygenated', K.red], ['Deoxygenated', K.sky]] },
    dna: { label: 'DNA and inheritance', say: 'DNA is two strands coiled into a double helix, held together by complementary base pairs: A with T and C with G. The sequence of bases is the code for making proteins, and genes are passed on to offspring.', key: [['A–T', K.peach], ['C–G', K.mint], ['Backbone', K.cream]] },
    ecosystem: { label: 'Food chain', say: 'Energy from the Sun enters the food chain through producers. At each trophic level much of the energy is lost, mostly as heat from respiration, so less is passed on to the next level.', key: [['Energy passed on', K.gold], ['Energy lost as heat', K.red]] },
  };
  const ORDER = ['cell', 'diffusion', 'photosynthesis', 'circulation', 'dna', 'ecosystem'];

  // on a light start screen (like Chemistry's) the scene is drawn in deeper colours
  const LIGHT = { lime: '#0f8f7a', gold: '#c98a12', peach: '#e0664f', cream: '#0f3a37', lav: '#6a4fc4', mint: '#127a6b', dim: '#6b8a87', red: '#d64545', sky: '#2b8aa8', leaf: '#2f8a4a' };
  function View(canvas, opts) {
    if (opts && opts.light) Object.assign(K, LIGHT);
    const g = canvas.getContext('2d'), reduce = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
    let W = 0, H = 0, box = {}, F = 1, idea = 'cell', on = false, raf = 0, last = 0, t0 = 0;
    const A = {}; ORDER.forEach(k => A[k] = 0);
    function size() { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth || innerWidth; H = canvas.clientHeight || innerHeight; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0); F = cl(W / 520, 0.72, 1.7); box = { x: W * 0.09, y: H * 0.1, w: W * 0.82, h: H * 0.76 }; }
    const X = u => box.x + u * box.w, Y = v => box.y + (1 - v) * box.h;
    // words: sized with the picture, a pale edge so they read over it, and split into two lines when they would not fit
    function text(s, x, y, col, px = 14, al = 'left', a = 1, w = 500, room = W * 0.97) {
      g.save(); g.globalAlpha = a; px = Math.max(12.5, px * F * 1.06); g.font = `${w} ${px}px Jost, system-ui, sans-serif`; g.textAlign = al; g.textBaseline = 'middle'; g.lineJoin = 'round';
      let L = [s]; if (g.measureText(s).width > room && s.includes(' ')) { const W2 = s.split(' '); let k = 1, best = 1e9; for (let i = 1; i < W2.length; i++) { const d = Math.abs(W2.slice(0, i).join(' ').length - W2.slice(i).join(' ').length); if (d < best) { best = d; k = i; } } L = [W2.slice(0, k).join(' '), W2.slice(k).join(' ')]; }
      L.forEach((q, i) => { const m = g.measureText(q).width, lo = al === 'center' ? m / 2 : al === 'right' ? m : 0, xx = cl(x, 4 + lo, W - 4 - m + lo), yy = Math.min(H - px * 0.6, Math.max(px * 0.6, y)) + (i - (L.length > 1 && y > H * 0.8 ? 1 : 0)) * px * 1.12; g.strokeStyle = 'rgba(255,255,255,.86)'; g.lineWidth = px * 0.26; g.strokeText(q, xx, yy); g.fillStyle = col; g.fillText(q, xx, yy); }); g.restore();
    }
    function glow(x, y, r, col, a = 1) { const gr = g.createRadialGradient(x, y, 1, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.save(); g.globalAlpha = a; g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    function dot(x, y, r, col, a) { g.save(); g.globalAlpha = a; g.fillStyle = col; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.restore(); }
    function line(x1, y1, x2, y2, col, w, a = 1, dash) { g.save(); g.globalAlpha = a; g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; if (dash) g.setLineDash(dash); g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); g.restore(); }
    function blob(cx, cy, rx, ry, t, wob, stroke, fill, a, w = 2.5) { g.save(); g.globalAlpha = a; g.beginPath(); for (let i = 0; i <= 64; i++) { const ang = i / 64 * TAU, r = 1 + wob * Math.sin(ang * 3 + t) + wob * 0.6 * Math.sin(ang * 5 - t * 1.3); const x = cx + Math.cos(ang) * rx * r, y = cy + Math.sin(ang) * ry * r; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w; g.stroke(); } g.restore(); }

    // an animal cell: a solid body with a double membrane, a shaded nucleus, and every part named beside it
    function drawCell(t, a) {
      if (a < 0.02) return; const cx = W * 0.5, cy = H * 0.5, rx = W * 0.4, ry = H * 0.35, u = rx / 200, still = reduce ? 0 : 1, dark = '#14403c';
      const shade = (x, y, r, c0, c1) => { const k = g.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); k.addColorStop(0, c0); k.addColorStop(1, c1); return k; };
      const name = (s, x, y, x2, y2, al) => { line(x, y, x2, y2, dark, 1.6, a * 0.8); dot(x2, y2, 2.6, dark, a); text(s, x + (al === 'left' ? 6 : al === 'right' ? -6 : 0), y + (al === 'center' ? (y < cy ? -11 : 13) * F : 0), dark, 16, al, a, 500); };
      blob(cx, cy, rx, ry, t * 0.35, 0.022, '#0f8f7a', shade(cx, cy, rx * 1.05, '#f2fbf4', '#a9dfce'), a, 5 * u + 1.5);
      blob(cx, cy, rx - 8 * u, ry - 8 * u, t * 0.35, 0.022, 'rgba(15,143,122,.5)', null, a, 1.6);
      for (let i = 0; i < 54; i++) { const an = rnd(i) * TAU + still * t * 0.012 * (i % 2 ? 1 : -1), r = 0.42 + rnd(i + 5) * 0.45; dot(cx + Math.cos(an) * rx * r, cy + Math.sin(an) * ry * r, 3.1 * u, '#b9760a', a); }
      [[-0.24, 0.68], [-0.19, 0.74], [-0.29, 0.75], [-0.2, 0.63]].forEach(([p, q]) => dot(cx + p * rx, cy + q * ry, 3.1 * u, '#b9760a', a));   // a few in one place, for the label
      const nx = cx - rx * 0.16, ny = cy + ry * 0.03, nr = Math.min(rx, ry) * 0.4;
      blob(nx, ny, nr * 1.06, nr, t * 0.4, 0.018, '#5a40b0', shade(nx, ny, nr * 1.1, '#e7defb', '#a48fe0'), a, 3.2 * u); dot(nx + nr * 0.2, ny + nr * 0.12, nr * 0.27, '#5a40b0', a);
      [[0.58, -0.36, -0.5], [0.62, 0.3, 0.55], [-0.6, 0.52, -0.35], [-0.52, -0.5, -0.45], [0.16, 0.7, 0.12]].forEach(([p, q, turn], i) => {
        const x = cx + p * rx, y = cy + q * ry + still * Math.sin(t * 0.5 + i * 1.7) * 2.5, m = 33 * u, n = 16 * u;
        g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(turn + still * Math.sin(t * 0.3 + i) * 0.06); g.fillStyle = shade(0, 0, m, '#ffd9c6', '#f09a79'); g.strokeStyle = '#b8452c'; g.lineWidth = 2.6 * u; g.beginPath(); g.ellipse(0, 0, m, n, 0, 0, TAU); g.fill(); g.stroke();
        g.lineWidth = 2 * u; g.lineJoin = 'round'; g.beginPath(); for (let k = 0; k <= 8; k++) { const xx = (-0.72 + k * 0.18) * m; g.lineTo(xx, (k % 2 ? 1 : -1) * n * 0.58 * Math.sqrt(1 - Math.pow(xx / m, 2))); } g.stroke(); g.restore(); });
      name('Nucleus', cx - rx * 0.02, H * 0.075, nx + nr * 0.15, ny - nr * 0.55, 'center');
      name('Mitochondrion', cx + rx * 0.66, H * 0.075, cx + rx * 0.6, cy - ry * 0.4, 'center');
      name('Ribosomes', cx - rx * 0.6, H * 0.935, cx - rx * 0.24, cy + ry * 0.68, 'center');
      name('Cell membrane', cx + rx * 0.02, H * 0.935, cx + rx * 0.1, cy + ry * 0.985, 'center');
      name('Cytoplasm', cx + rx * 0.72, H * 0.935, cx + rx * 0.44, cy + ry * 0.5, 'center');
    }
    function drawDiffusion(t, a) {
      if (a < 0.02) return; const mx = X(0.5);
      for (let k = 0; k < 9; k++) { const y = Y(0.05 + k * 0.11); line(mx, y, mx, y + box.h * 0.05, K.lime, 4, a * 0.8); }
      text('High concentration', X(0.25), Y(1.02), K.gold, 14, 'center', a); text('Low concentration', X(0.75), Y(1.02), K.dim, 14, 'center', a);
      const spread = cl((Math.sin(t * 0.25 - Math.PI / 2) + 1) / 2 * 1.1);
      for (let i = 0; i < 70; i++) { const crossed = rnd(i + 3) < spread * 0.5; const hx = rnd(i) * 0.46, vy = rnd(i + 9); let u = crossed ? 0.54 + hx : hx; const jx = Math.sin(t * 2 + i) * 0.012, jy = Math.cos(t * 1.7 + i * 1.3) * 0.015; dot(X(u + jx), Y(0.04 + vy * 0.92 + jy), 4, K.gold, a * 0.9); }
      for (let k = 0; k < 3; k++) { const y = Y(0.2 + k * 0.3), p = (t * 0.6 + k / 3) % 1; line(X(0.4), y, X(0.6), y, K.gold, 2, a * 0.5); g.save(); g.globalAlpha = a; g.fillStyle = K.gold; g.beginPath(); g.moveTo(X(0.62), y); g.lineTo(X(0.6), y - 5); g.lineTo(X(0.6), y + 5); g.fill(); g.restore(); dot(X(0.4 + p * 0.2), y, 3, K.cream, a * Math.sin(p * Math.PI)); }
      text('Net movement down the gradient', X(0.5), Y(-0.07), K.cream, 14, 'center', a, 500);
    }
    function drawPhoto(t, a) {
      if (a < 0.02) return; const cx = X(0.5), cy = Y(0.45);
      g.save(); g.globalAlpha = a; g.translate(cx, cy); g.rotate(-0.25); g.fillStyle = 'rgba(127,212,138,.25)'; g.strokeStyle = K.leaf; g.lineWidth = 3; g.beginPath(); g.moveTo(-box.w * 0.34, 0); g.quadraticCurveTo(0, -box.h * 0.34, box.w * 0.34, 0); g.quadraticCurveTo(0, box.h * 0.34, -box.w * 0.34, 0); g.fill(); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.moveTo(-box.w * 0.36, 0); g.lineTo(box.w * 0.3, 0); for (let k = -2; k <= 2; k++) { g.moveTo(k * box.w * 0.1, 0); g.lineTo(k * box.w * 0.1 + box.w * 0.08, -box.h * 0.12 * Math.sign(k + 0.5)); } g.stroke(); g.restore();
      const sx = X(0.06), sy = Y(1.02); glow(sx, sy, 60, 'rgba(243,215,122,.6)', a); dot(sx, sy, 16, K.gold, a);
      for (let k = 0; k < 5; k++) { const p = (t * 0.35 + k / 5) % 1; line(lerp(sx, cx - 20 + k * 20, p - 0.08), lerp(sy, cy - 20, p - 0.08), lerp(sx, cx - 20 + k * 20, p), lerp(sy, cy - 20, p), K.gold, 3, a * 0.9); }
      text('Light', sx + 24, sy + 26, K.gold, 14, 'left', a);
      const flows = [['CO₂ in', K.dim, [X(1.02), Y(0.9)], [cx + 30, cy - 10], 1], ['H₂O in', K.sky, [X(0.4), Y(-0.06)], [cx - 10, cy + 10], 1], ['O₂ out', K.mint, [cx + 10, cy + 10], [X(1.02), Y(0.05)], 1]];
      flows.forEach(([n, col, P, Q], i) => { text(n, (i === 2 ? Q : P)[0], (i === 2 ? Q : P)[1] + (i === 1 ? 16 : -16), col, 14, 'center', a); for (let k = 0; k < 6; k++) { const p = (t * 0.25 + k / 6 + i * 0.2) % 1; dot(lerp(P[0], Q[0], p), lerp(P[1], Q[1], p) + Math.sin(p * 9 + k) * 6, 4, col, a * Math.sin(p * Math.PI)); } });
      const gp = (t * 0.4) % 1; text('glucose', cx - box.w * 0.1, cy - 10 - gp * 30, K.gold, 13, 'center', a * Math.sin(gp * Math.PI), 700);
      text('carbon dioxide + water → glucose + oxygen', X(0.5), Y(-0.16), K.cream, 14, 'center', a, 500);
    }
    function drawCirc(t, a) {
      if (a < 0.02) return; const cx = X(0.5), lungs = [cx, Y(0.95)], body = [cx, Y(0.02)], hr = [X(0.38), Y(0.5)], hl = [X(0.62), Y(0.5)];
      g.save(); g.globalAlpha = a; g.fillStyle = 'rgba(255,138,122,.12)'; g.strokeStyle = K.red; g.lineWidth = 3; g.beginPath(); const hx = cx, hy = Y(0.5), s = box.h * 0.16; g.moveTo(hx, hy + s); g.bezierCurveTo(hx - s * 2.2, hy - s * 0.2, hx - s * 0.9, hy - s * 1.6, hx, hy - s * 0.6); g.bezierCurveTo(hx + s * 0.9, hy - s * 1.6, hx + s * 2.2, hy - s * 0.2, hx, hy + s); g.fill(); g.stroke(); g.restore();
      line(cx, Y(0.5) - box.h * 0.1, cx, Y(0.5) + box.h * 0.15, K.cream, 1.5, a * 0.5, [3, 4]);
      text('Right side', hr[0] - 30, hr[1], K.sky, 13, 'right', a); text('Left side', hl[0] + 30, hl[1], K.red, 13, 'left', a);
      text('Lungs', lungs[0], lungs[1] - 6, K.mint, 15, 'center', a); text('Body', body[0], body[1] + 8, K.peach, 15, 'center', a);
      const loop = (P, Q, side, col1, col2, k0) => { for (let k = 0; k < 10; k++) { const u = (t * 0.12 + k / 10 + k0) % 1; const ang = u * TAU, rx = box.w * 0.36, ry = Math.abs(Q[1] - P[1]) / 2; const cy = (P[1] + Q[1]) / 2; const x = X(0.5) + side * Math.abs(Math.sin(ang)) * rx * (Math.cos(ang) > 0 ? 1 : 0.55), y = cy - Math.cos(ang) * ry; dot(x, y, 5, Math.cos(ang) > 0 ? col1 : col2, a * 0.9); } };
      loop(lungs, [cx, Y(0.5)], -1, K.sky, K.red, 0); loop([cx, Y(0.5)], body, 1, K.red, K.sky, 0.5);
      text('Through the heart twice on each circuit', X(0.5), Y(-0.1), K.cream, 14, 'center', a, 500);
    }
    function drawDna(t, a) {
      if (a < 0.02) return; const n = 22;
      for (let i = 0; i < n; i++) { const u = i / (n - 1), y = Y(0.02 + u * 0.96), ph = u * TAU * 1.6 + t * 0.9, x1 = X(0.5) + Math.sin(ph) * box.w * 0.2, x2 = X(0.5) - Math.sin(ph) * box.w * 0.2, front = Math.cos(ph) > 0;
        const pair = i % 4 < 2 ? [K.peach, 'A', 'T'] : [K.mint, 'C', 'G']; line(x1, y, x2, y, pair[0], 3, a * (front ? 0.95 : 0.4));
        dot(x1, y, 5, K.cream, a * (front ? 1 : 0.5)); dot(x2, y, 5, K.cream, a * (front ? 0.5 : 1));
        if (Math.abs(Math.sin(ph)) > 0.85 && front) { text(i % 2 ? pair[1] : pair[2], x1 + (x1 > x2 ? 14 : -14), y, pair[0], 12, 'center', a, 700); }
      }
      text('A pairs with T, C pairs with G', X(0.5), Y(-0.1), K.cream, 14, 'center', a, 500);
    }
    function drawEco(t, a) {
      if (a < 0.02) return; const lv = [['Sun', K.gold, 1], ['Producer', K.leaf, 0.85], ['Primary consumer', K.lime, 0.5], ['Secondary consumer', K.peach, 0.28], ['Tertiary consumer', K.red, 0.14]];
      lv.forEach(([n, col, e], i) => { const x = X(0.08 + i * 0.21), y = Y(0.55); const r = 10 + e * 26; glow(x, y, r * 2.2, col + '66', a); dot(x, y, r, col, a * 0.9); text(n, x, y + r + 18, K.cream, 12.5, 'center', a, 500, box.w * 0.2);
        if (i < lv.length - 1) { const nx = X(0.08 + (i + 1) * 0.21); for (let k = 0; k < 4; k++) { const p = (t * 0.3 + k / 4) % 1; dot(lerp(x + r, nx - 14, p), y + Math.sin(p * 6 + k) * 3, 3.5, K.gold, a * Math.sin(p * Math.PI) * (0.4 + e * 0.6)); } if (i) { const p = (t * 0.4 + i * 0.3) % 1; text('heat', x + 6, y - r - 10 - p * 34, K.red, 12, 'center', a * Math.sin(p * Math.PI), 700); } } });
      text('Energy is lost at every step, mostly as heat from respiration', X(0.5), Y(0.05), K.cream, 14, 'center', a, 500);
    }
    const DRAW = { cell: drawCell, diffusion: drawDiffusion, photosynthesis: drawPhoto, circulation: drawCirc, dna: drawDna, ecosystem: drawEco };
    function step(dt, t) {
      const k = reduce ? 1 : 1 - Math.pow(0.0005, dt), others = Math.max(0, ...ORDER.filter(n => n !== idea).map(n => A[n]));
      ORDER.forEach(n => { if (n !== idea) A[n] = Math.max(0, A[n] - (reduce ? 1 : dt * 2.4)); else if (others < 0.08) A[n] += (1 - A[n]) * k; });
      g.clearRect(0, 0, W, H); const tt = reduce ? 6 : t - t0;
      ORDER.forEach(n => DRAW[n](tt, A[n]));
    }
    function frame(now) { if (!on) return; raf = requestAnimationFrame(frame); if (document.hidden) { last = now; return; } const dt = Math.min(0.05, (now - last) / 1000 || 0.016); last = now; step(dt, now / 1000); }
    addEventListener('resize', () => { size(); if (reduce || !on) step(0.016, performance.now() / 1000); });
    size();
    this.reduce = reduce;
    this.set = (name, now) => { if (!IDEAS[name]) return; idea = name; if (!t0) t0 = performance.now() / 1000; if (now || reduce) ORDER.forEach(n => A[n] = n === name ? 1 : 0); if (opts.onChange) opts.onChange(name, IDEAS[name]); if (reduce || !on) step(0.016, performance.now() / 1000); };
    this.next = () => this.set(ORDER[(ORDER.indexOf(idea) + 1) % ORDER.length]);
    this.start = () => { if (on) return; on = true; size(); last = performance.now(); if (reduce) step(0.016, last / 1000); else raf = requestAnimationFrame(frame); };
    this.stop = () => { on = false; cancelAnimationFrame(raf); };
  }
  window.Life = { View, IDEAS, ORDER };
})();
