/* Fresh SAT, the living picture: answer bubbles.
   Fifteen hundred A B C D bubbles hang in the sky and gather into one shape for each domain of the test
   (a book, a word, two links, a semicolon, crossing lines, a parabola, a dot plot, a cone), and into signs for the other pages.
   Gold bubbles are the filled-in answers. The first page's shape can be turned by dragging; it also sways by itself for a while
   and then rests. Everywhere else it is drawn once and left still. One canvas (#sky), no libraries. window.SATSky. */
(() => {
  'use strict';
  const TAU = Math.PI * 2, N = 1500, STRAY = 70;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // the same numbers every time, so a shape never looks different on the next visit
  const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

  /* ---------- shapes: n points [x, y, z, gold] in about -1..1, y down ---------- */
  const fill = (n, f) => { const r = seeded(7), out = []; for (let i = 0; i < n; i++) out.push(f(r, i)); return out; };
  // points inside a drawing (100 x 100 box); gold where it was painted red
  function glyph(paint, depth = .16) {
    return n => {
      const c = document.createElement('canvas'), W = 140; c.width = c.height = W;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.scale(W / 100, W / 100); g.fillStyle = g.strokeStyle = '#00f'; g.lineCap = g.lineJoin = 'round'; paint(g);
      const d = g.getImageData(0, 0, W, W).data, r = seeded(11), on = [];
      for (let i = 0; i < W * W; i++) if (d[i * 4 + 3] > 120) on.push(i);
      // spread evenly: keep the best of a few tries
      const out = [], cell = new Map(), key = (x, y) => (x / 5 | 0) + ',' + (y / 5 | 0);
      for (let k = 0; k < n; k++) {
        let best = null, low = 1e9;
        for (let t = 0; t < 5; t++) { const i = on[r() * on.length | 0], q = cell.get(key(i % W, i / W | 0)) || 0; if (q < low) { low = q; best = i; } }
        const x = best % W, y = best / W | 0; cell.set(key(x, y), low + 1);
        out.push([(x + r()) / W * 2.2 - 1.1, (y + r()) / W * 2.2 - 1.1, (r() - .5) * 2 * depth, d[best * 4] > 120 ? 1 : 0]);
      }
      return out;
    };
  }
  const text = (s, size, x = 50, y = 52) => g => { g.font = `600 ${size}px "Source Serif 4", Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const line = (g, w, pts, red) => { g.lineWidth = w; g.strokeStyle = red ? '#f00' : '#00f'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };

  const SHAPES = {
    // an open book, two lines of it marked
    info: n => fill(n, (r, i) => {
      const side = i % 2 ? 1 : -1, u = r(), v = r(), row = Math.floor(v * 9), text = i % 5;
      const lift = u => .34 * Math.sin(Math.min(1, u * 1.15) * Math.PI) * .8 - .1 * u;
      if (!text) { // the edge of the page
        const e = r(), k = r() * 3 | 0, uu = k ? e : 1, vv = k === 1 ? 0 : k === 2 ? 1 : e;
        return [side * uu * 1.12, (vv - .5) * 1.5 + .04, -lift(uu) + .12, 0];
      }
      const uu = .1 + u * .8, vv = (row + .5) / 9;
      return [side * uu * 1.12, (vv - .5) * 1.38 + .04 + (r() - .5) * .03, -lift(uu) + .12, side < 0 && (row === 3 || row === 4) ? 1 : 0];
    }),
    craft: glyph(g => { g.fillStyle = '#00f'; text('A', 74, 34, 50)(g); g.fillStyle = '#f00'; text('a', 74, 77, 50)(g); }),
    // two links of a chain
    expr: n => fill(n, (r, i) => {
      const gold = i % 2, a = r() * TAU, b = r() * TAU, t = .115;
      const x = Math.cos(a) * (.56 + t * Math.cos(b)), y = Math.sin(a) * (.56 + t * Math.cos(b)) * .82, z = t * Math.sin(b);
      return gold ? [x + .4, y, z, 1] : [x - .4, z, y, 0];
    }),
    sec: glyph(g => { g.fillStyle = '#f00'; g.beginPath(); g.arc(50, 25, 14, 0, TAU); g.fill(); g.fillStyle = '#00f'; g.beginPath(); g.arc(50, 63, 14, 0, TAU); g.fill(); g.beginPath(); g.moveTo(63, 58); g.bezierCurveTo(68, 78, 56, 91, 37, 97); g.lineTo(34, 90); g.bezierCurveTo(47, 85, 53, 78, 51, 68); g.fill(); }, .2),
    // two lines that meet, on their axes
    alg: n => fill(n, (r, i) => {
      const k = i % 10, t = r() * 2 - 1, a = r() * TAU, w = .055 * Math.sqrt(r()), p = w * Math.cos(a), q = w * Math.sin(a);
      if (k < 1) return [t * 1.1, .42, q * .4, 0]; if (k < 2) return [-.5, t, q * .4, 0];
      if (i % 40 > 37) { const s = r() * TAU; return [.2 + .1 * Math.cos(s), -.105 + .1 * Math.sin(s), .1 * (r() - .5), 1]; }
      return k < 6 ? [t * 1.05, -t * .78 + .05 + p, q, 0] : [t * 1.05, t * .52 - .21 + p, q, 1];
    }),
    // a paraboloid with one parabola of it marked
    adv: n => fill(n, (r, i) => {
      if (i % 4 === 0) { const x = r() * 2 - 1; return [x, .85 - 1.7 * x * x, 0, 1]; }
      const ring = i % 3 === 0, q = ring ? (1 + (r() * 5 | 0)) / 5 : Math.sqrt(r()), a = r() * TAU;
      return [q * Math.cos(a), .85 - 1.7 * q * q, q * Math.sin(a), 0];
    }),
    // a dot plot: one bubble for each result, heaped into a bell
    psda: n => {
      const cols = 15, out = [], r = seeded(5), h = Array.from({ length: cols }, (_, i) => Math.exp(-Math.pow((i - 7) / 3.1, 2) / 2)), sum = h.reduce((a, b) => a + b, 0), layers = 4;
      const per = n / layers / sum;
      for (let i = 0; i < cols; i++) { const m = Math.max(1, Math.round(h[i] * per)); for (let k = 0; k < m; k++) for (let z = 0; z < layers; z++) out.push([(i - 7) * .15, .86 - k * (1.72 / per) * 1, (z - 1.5) * .15, i === 7 ? 1 : 0]); }
      while (out.length < n) { const p = out[r() * out.length | 0]; out.push(p.slice()); }
      return out.slice(0, n);
    },
    // a cone, its height and radius marked
    geo: n => fill(n, (r, i) => {
      const k = i % 10, u = r();
      if (k === 0) return [0, .8 - 1.6 * u, 0, 1]; if (k === 1) return [u * .85, .8, 0, 1]; if (k === 2) return [.85 * u, -.8 + 1.6 * u, 0, 1];
      const a = r() * TAU, q = k < 5 ? 1 : Math.sqrt(r());
      return k < 4 ? [.85 * Math.cos(a), .8, .85 * Math.sin(a), 0] : [.85 * q * Math.cos(a), -.8 + 1.6 * q, .85 * q * Math.sin(a), 0];
    }),
    top: glyph(g => { g.fillStyle = '#00f'; text('16', 58, 27, 50)(g); g.fillStyle = '#f00'; text('00', 58, 74, 50)(g); }, .1),
    tick: glyph(g => line(g, 17, [[16, 54], [40, 78], [86, 24]], true), .14),
    clock: glyph(g => { g.lineWidth = 9; g.beginPath(); g.arc(50, 50, 40, 0, TAU); g.stroke(); line(g, 8, [[50, 52], [50, 26]], true); line(g, 8, [[50, 52], [68, 60]], true); }, .1),
    play: glyph(g => { g.lineWidth = 7; g.beginPath(); g.arc(50, 50, 42, 0, TAU); g.stroke(); g.fillStyle = '#f00'; g.beginPath(); g.moveTo(40, 30); g.lineTo(72, 50); g.lineTo(40, 70); g.fill(); }, .1),
    steps: glyph(g => { [[8, 26], [30, 44], [52, 62]].forEach(([x, h]) => g.fillRect(x, 92 - h, 17, h)); g.fillStyle = '#f00'; g.fillRect(74, 10, 17, 82); }, .12),
    flag: glyph(g => { line(g, 6, [[26, 94], [26, 8]]); g.fillStyle = '#f00'; g.beginPath(); g.moveTo(31, 11); g.lineTo(88, 31); g.lineTo(31, 52); g.fill(); }, .12),
    glass: glyph(g => { line(g, 7, [[22, 9], [78, 9]]); line(g, 7, [[22, 91], [78, 91]]); g.lineWidth = 5; [[28, 72], [72, 28]].forEach(([a, b]) => { g.beginPath(); g.moveTo(a, 13); g.bezierCurveTo(a, 40, b, 60, b, 87); g.stroke(); }); g.fillStyle = '#f00'; g.beginPath(); g.moveTo(33, 85); g.quadraticCurveTo(50, 56, 67, 85); g.fill(); g.fillRect(48.5, 46, 3, 24); g.beginPath(); g.moveTo(37, 30); g.lineTo(63, 30); g.lineTo(50, 46); g.fill(); }, .12)
  };
  const made = {}, shape = k => made[k] || (made[k] = (SHAPES[k] || SHAPES.top)(N));

  // how each shape is turned to be seen best: [round, tilt]
  const POSE = { info: [-.34, -.5], alg: [-.3, .1], psda: [-.5, .22], geo: [-.42, -.2], adv: [-.42, .3] }, pose = k => POSE[k] || [-.3, .12];

  /* ---------- the canvas ---------- */
  const cv = document.getElementById('sky'), g = cv.getContext('2d');
  const strays = (() => { const r = seeded(23); return Array.from({ length: STRAY }, () => [r(), Math.pow(r(), 1.5), 3 + 9 * r() * r(), r() < .16 ? 1 : 0, r() * 4 | 0]); })();
  let W = 0, H = 0, dpr = 1, box = null, from = null, to = null, cur = null, mix = 1, t0 = 0, ry = -.3, rx = .12, spin = 0, sway = 0, raf = 0, last = 0, live = false, until = 0, visible = true, name = '';

  // each kind of bubble is drawn once, large, and copied from then on
  const DOT = 72, sprites = [];
  function paintSprites() {
    for (let k = 0; k < 2; k++) for (let l = 0; l < 5; l++) {
      const c = document.createElement('canvas'); c.width = c.height = DOT;
      const x = c.getContext('2d'), m = DOT / 2;
      x.beginPath(); x.arc(m, m, m - 5, 0, TAU);
      if (k) { x.fillStyle = '#ffc93c'; x.fill(); } else { x.fillStyle = l < 4 ? '#e9effc' : '#dbe5fb'; x.fill(); x.lineWidth = 5; x.strokeStyle = '#7f9ddb'; x.stroke(); }
      if (l < 4) { x.fillStyle = k ? '#12285a' : '#27499b'; x.font = '600 40px Jost, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ABCD'[l], m, m + 3); }
      sprites[k * 5 + l] = c;
    }
  }
  function size() {
    const r = cv.getBoundingClientRect();
    dpr = Math.min(1.75, devicePixelRatio || 1); W = r.width; H = r.height;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
  }
  function place(el) {
    if (!el) { box = null; return; }
    const a = el.getBoundingClientRect(), b = cv.getBoundingClientRect();
    box = a.width ? { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, s: Math.min(a.width / 2.5, a.height / 2.25) } : null;
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const unit = Math.max(1, Math.min(1.5, W / 1500));
    // the loose ones keep out of the words: beside the picture, or down the edges
    const wide = W > 900, x0 = !box ? 0 : wide ? (live ? .5 : .64) : 0;
    for (const [x, y, s, k, l] of strays) { const r = s * unit; if (box && (!wide ? Math.abs(y * H * .86 - box.y) > box.s * 1.3 || (!live && x < .62) : live && y * H * .86 > box.y + box.s * 1.2)) continue; g.globalAlpha = .14 + .02 * s; g.drawImage(sprites[k * 5 + (r > 6 ? l : 4)], (x0 + x * (1 - x0)) * W - r, y * H * .86 - r, r * 2, r * 2); }
    if (box && to) {
      const e = ease(mix), cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), base = Math.max(2.4, box.s * .031), pts = [];
      for (let i = 0; i < N; i++) {
        const a = from[i], b = to[i], x0 = a[0] + (b[0] - a[0]) * e, y0 = a[1] + (b[1] - a[1]) * e, z0 = a[2] + (b[2] - a[2]) * e;
        cur[i] = [x0, y0, z0, b[3]];
        const x = x0 * cy + z0 * sy, z1 = z0 * cy - x0 * sy, y = y0 * cx - z1 * sx, z = y0 * sx + z1 * cx, p = 3.4 / (3.4 - z);
        pts.push([box.x + x * p * box.s, box.y + y * p * box.s, base * p * p * (b[3] ? 1.12 : i % 9 ? .86 : 1.5), z, b[3] * 5 + (i % 4)]);
      }
      pts.sort((a, b) => a[3] - b[3]);
      for (const [x, y, r, z, k] of pts) { g.globalAlpha = Math.max(.3, Math.min(1, .74 + z * .42)); g.drawImage(sprites[r > 5.2 ? k : k > 4 ? 9 : 4], x - r, y - r, r * 2, r * 2); }
    }
    g.globalAlpha = 1;
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(50, now - last || 16); last = now;
    if (mix < 1) mix = Math.min(1, (now - t0) / 1100);
    if (live && !drag) { if (now < until) { sway += dt * .0007; ry += Math.cos(sway) * .00026 * dt; } ry += spin * dt; spin *= Math.pow(.994, dt); if (Math.abs(spin) < .00002) spin = 0; }
    draw();
    if (visible && !document.hidden && (mix < 1 || drag || spin || (live && now < until))) wake();
  }
  const wake = () => { if (!raf) raf = requestAnimationFrame(frame); };
  const rest = ms => { until = calm() ? 0 : performance.now() + ms; };

  /* ---------- dragging (only on the first page's picture) ---------- */
  let drag = null;
  const stage = document.getElementById('orb');
  if (stage) {
    stage.addEventListener('pointerdown', e => { drag = { x: e.clientX, y: e.clientY, t: performance.now() }; spin = 0; try { stage.setPointerCapture(e.pointerId); } catch (x) {} wake(); });
    stage.addEventListener('pointermove', e => {
      if (!drag) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y, now = performance.now();
      ry += dx * .008; rx = Math.max(-.9, Math.min(.9, rx + dy * .005)); spin = calm() ? 0 : dx * .008 / Math.max(8, now - drag.t); drag = { x: e.clientX, y: e.clientY, t: now }; wake();
    });
    const drop = () => { if (drag) { drag = null; rest(9000); wake(); } };
    stage.addEventListener('pointerup', drop); stage.addEventListener('pointercancel', drop); stage.addEventListener('lostpointercapture', drop);
    stage.addEventListener('keydown', e => { const k = { ArrowLeft: -.2, ArrowRight: .2 }[e.key]; if (k) { e.preventDefault(); ry += k; wake(); draw(); } });
  }
  // kind: a key of SHAPES or '' for loose bubbles only; el: the empty box it should fill; turn: it may be dragged and turns by itself
  function set(kind, el, turn = false) {
    size(); place(el);
    const same = kind === name; name = kind; live = turn;
    if (!turn || !same) { [ry, rx] = pose(kind); spin = 0; sway = 0; } if (turn) rest(18000); else until = 0;
    if (kind && box) {
      const next = shape(kind);
      if (calm()) { from = to = next; cur = next.slice(); mix = 1; }
      else if (!same || !to) { const r = seeded(3); from = cur ? cur.slice() : next.map(() => [(r() - .5) * 3.4, (r() - .5) * 2.6, (r() - .5) * 2, 0]); to = next; cur = cur || next.slice(); mix = 0; t0 = performance.now(); }
    }
    draw(); wake();
  }
  let el0 = null;
  const api = { set(k, el, turn) { el0 = el; set(k, el, turn); }, keys: Object.keys(SHAPES) };
  paintSprites();
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load('600 40px Jost'), document.fonts.load('600 40px "Source Serif 4"')]).then(() => { paintSprites(); ['craft', 'top'].forEach(k => delete made[k]); if (name && (name === 'craft' || name === 'top') && to) to = shape(name); draw(); wake(); }, () => {});
  let rt = 0; new ResizeObserver(() => { cancelAnimationFrame(rt); rt = requestAnimationFrame(() => { size(); place(el0); draw(); }); }).observe(cv);
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) wake(); }).observe(cv);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
  window.SATSky = api;
})();
