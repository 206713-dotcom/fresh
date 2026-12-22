/* Fresh SAT, the living picture: answer bubbles.
   A B C D bubbles hang in the sky and gather into one shape for each domain of the test
   (a book, a word, two links, a semicolon, crossing lines, a parabola, a dot plot, a cone), and into signs for the other pages.
   Gold bubbles are the filled-in answers. The first page's shape can be turned by dragging; it also sways by itself for a while
   and then rests. Everywhere else it is drawn once and left still. One canvas (#sky), no libraries. window.SATSky. */
(() => {
  'use strict';
  const TAU = Math.PI * 2, N = 760, STRAY = 70;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  // the same numbers every time, so a shape never looks different on the next visit
  const seeded = s => () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };

  /* ---------- shapes: bubbles [x, y, z, gold, size, back, letter] in about -1..1, y down. They are set out evenly, like an answer
     sheet, and never on top of each other, so the shape reads at once at any size. ---------- */
  // a drawing in a 100 x 100 box (x from x0 to x1), gold where it is painted red: bubbles follow its outline, then fill it in rings
  function glyph(paint, { gap = 3.3, thick = .13, x0 = 0, x1 = 100 } = {}) {
    return () => {
      const c = document.createElement('canvas'), k = 1.8, W = Math.round((x1 - x0) * k), H = 100 * k; c.width = W; c.height = H;
      const g = c.getContext('2d', { willReadFrequently: true });
      g.scale(k, k); g.translate(-x0, 0); g.fillStyle = g.strokeStyle = '#00f'; g.lineCap = g.lineJoin = 'round'; paint(g);
      const d = g.getImageData(0, 0, W, H).data, on = new Uint8Array(W * H), step = gap * k, out = [];
      for (let i = 0; i < W * H; i++) if (d[i * 4 + 3] > 127) on[i] = d[i * 4] > 120 ? 2 : 1;
      for (const ink of [1, 2]) {
        const edge = [], inside = [], is = (x, y) => x >= 0 && y >= 0 && x < W && y < H && on[y * W + x] === ink;
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (is(x, y)) { inside.push([x, y, 0]); if (!is(x - 1, y) || !is(x + 1, y) || !is(x, y - 1) || !is(x, y + 1)) edge.push([x, y]); }
        for (const p of inside) { let m = 1e9; for (const e of edge) { const a = p[0] - e[0], b = p[1] - e[1], q = a * a + b * b; if (q < m) m = q; } p[2] = Math.sqrt(m); }
        // ring by ring from the outline in: walk along each ring, a bubble at every step
        for (let deep = step * .42, ring = 0; ring < 12; ring++, deep += step * .88) {
          let band = inside.filter(p => p[2] >= deep - .75 && (p[2] < deep + .75 || ring > 0 && p[2] < deep + step * .25)), last = null;
          const clear = q => band = band.filter(p => (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 >= (step * .93) ** 2);
          for (const q of out) if (q[3] === ink - 1) clear(q);
          while (band.length) {
            let best = band[0], m = 1e9;
            if (last) for (const p of band) { const q = (p[0] - last[0]) ** 2 + (p[1] - last[1]) ** 2 + Math.abs(p[2] - deep); if (q < m) { m = q; best = p; } }
            out.push([best[0], best[1], 0, ink - 1]); clear(best); last = best;
          }
        }
      }
      const at = (p, z, back) => [(p[0] / k + x0 - 50) * .022, (p[1] / k - 50) * .022, z, p[3], gap * .0104, back];
      return [...out.map(p => at(p, -thick, 1)), ...out.map(p => at(p, thick, 0))];
    };
  }
  const text = (s, size, x = 50, y = 52) => g => { g.font = `600 ${size}px "Source Serif 4", Georgia, serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, x, y); };
  const line = (g, w, pts, red) => { g.lineWidth = w; g.strokeStyle = red ? '#f00' : '#00f'; g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.stroke(); };
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i, n > 1 ? i / (n - 1) : 0));
  // n bubbles round a ring
  const ring = (n, f, off = 0) => range(n, i => { const a = (i + off) / n * TAU; return f(Math.cos(a), Math.sin(a), i); });

  // the page of the open book: how high it stands at u, from the fold (0) to the edge (1)
  const page = u => .3 * Math.sin(Math.PI * Math.pow(u, .5)) - .06, leaf = (side, u, v, up = 0) => [side * (.03 + u * 1.12), (v - .5) * 1.62, page(u) + up];

  const SHAPES = {
    // an open answer book, two lines of it marked
    info: () => [-1, 1].flatMap(side => range(8, row => range(8, col => {
      const u = .1 + col * .103 + (col > 3 ? .07 : 0), [x, y, z] = leaf(side, u, (row + .95) / 8.9, .02);
      return [x, y, z, side < 0 && (row === 2 || row === 3) ? 1 : 0, .049, 0, side < 0 ? 3 - col % 4 : col % 4];
    })).flat()),
    craft: glyph(g => { line(g, 8.5, [[-1, 88], [26, 14], [53, 88]]); line(g, 8.5, [[11, 64], [41, 64]]); g.strokeStyle = '#f00'; g.lineWidth = 8.5; g.beginPath(); g.ellipse(82, 66, 19, 22, 0, 0, TAU); g.stroke(); line(g, 8.5, [[101, 43], [101, 88]], true); }, { x0: -10, x1: 110, gap: 4 }),
    // two links of a chain
    expr: () => [0, 1].flatMap(gold => range(28, i => ring(7, (c, s) => {
      const a = i / 28 * TAU, t = .115, x = Math.cos(a) * (.6 + t * c), y = Math.sin(a) * (.6 + t * c), z = t * s, k = gold ? .35 : 1.25;
      return [x + (gold ? .42 : -.42), y * Math.cos(k) - z * Math.sin(k), (y * Math.sin(k) + z * Math.cos(k)), gold, .055];
    }, i % 2 / 2)).flat()),
    sec: glyph(g => { g.fillStyle = '#f00'; g.beginPath(); g.arc(50, 24, 15, 0, TAU); g.fill(); g.fillStyle = '#00f'; g.beginPath(); g.arc(50, 63, 15, 0, TAU); g.fill(); g.beginPath(); g.moveTo(64, 58); g.bezierCurveTo(70, 80, 57, 93, 37, 99); g.lineTo(33, 91); g.bezierCurveTo(47, 86, 53, 79, 51, 68); g.fill(); }, { gap: 3.8, thick: .16 }),
    // two lines that meet, on their axes
    alg: () => {
      const cross = .26 / 1.3, up = x => .05 - x * .78, down = x => -.21 + x * .52;
      return [...range(27, (i, t) => [t * 2.3 - 1.15, .42, 0, 0, .026]), ...range(26, (i, t) => [-.5, t * 2.1 - 1.05, 0, 0, .026]),
        ...range(23, (i, t) => { const x = t * 2.2 - 1.1; return Math.abs(x - cross) < .09 ? null : [x, up(x), .05, 0, .056]; }), ...range(21, (i, t) => { const x = t * 2.2 - 1.1; return Math.abs(x - cross) < .1 ? null : [x, down(x), .05, 1, .056]; }),
        [cross, up(cross), .1, 1, .1]].filter(Boolean);
    },
    // a paraboloid with one parabola of it marked
    adv: () => [...range(9, r => { const q = (r + 1) / 9, n = Math.max(6, Math.round(q * 40)); return ring(n, (c, s) => Math.abs(s) < .1 ? null : [q * c * .92, .8 - 1.45 * q * q, q * s * .92, 0, .045], .5); }).flat().filter(Boolean),
      ...range(37, (i, t) => { const x = Math.sign(t - .5) * Math.pow(Math.abs(t * 2 - 1), .72); return [x * .95, .8 - 1.5 * x * x, 0, 1, .056]; })],
    // a dot plot: one bubble for each result, heaped into a bell
    psda: () => [1, 2, 4, 6, 9, 11, 12, 11, 9, 6, 4, 2, 1].flatMap((h, i) => range(h, k => [(i - 6) * .17, .8 - k * .143, .08, i === 6 ? 1 : 0, .062])).concat(range(41, (i, t) => [t * 2.3 - 1.15, .92, .08, 0, .02])),
    // a cone, its height and radius marked
    geo: () => [...ring(44, (c, s) => [.86 * c, .8, .86 * s, 0, .042]), ...ring(14, (c, s) => range(13, (i, t) => { const q = .17 + t * .75; return [.86 * q * c, -.8 + 1.6 * q, .86 * q * s, 0, .036]; })).flat(),
      ...range(17, (i, t) => [0, .8 - 1.52 * t, 0, 1, .05]), ...range(8, (i, t) => [.1 + t * .68, .8, 0, 1, .05]), [0, -.84, 0, 1, .07]],
    top: glyph(g => { g.fillStyle = '#00f'; text('16', 74, 12, 52)(g); g.fillStyle = '#f00'; text('00', 74, 90, 52)(g); }, { x0: -32, x1: 134, gap: 3.4 }),
    tick: glyph(g => line(g, 18, [[14, 54], [40, 80], [88, 22]], true), { gap: 4.2, thick: .16 }),
    clock: glyph(g => { g.lineWidth = 11; g.beginPath(); g.arc(50, 50, 42, 0, TAU); g.stroke(); line(g, 8.4, [[50, 52], [50, 24]], true); line(g, 8.4, [[50, 52], [68, 61]], true); }, { gap: 3.7 }),
    play: glyph(g => { g.lineWidth = 8; g.beginPath(); g.arc(50, 50, 43, 0, TAU); g.stroke(); g.fillStyle = '#f00'; g.beginPath(); g.moveTo(39, 27); g.lineTo(76, 50); g.lineTo(39, 73); g.fill(); }, { gap: 3.7 }),
    steps: glyph(g => { [[4, 24], [28, 44], [52, 64]].forEach(([x, h]) => g.fillRect(x, 94 - h, 20, h)); g.fillStyle = '#f00'; g.fillRect(76, 10, 20, 84); }, { gap: 4.3, thick: .16 }),
    flag: glyph(g => { line(g, 7.5, [[24, 95], [24, 7]]); g.fillStyle = '#f00'; g.beginPath(); g.moveTo(30, 9); g.lineTo(92, 32); g.lineTo(30, 56); g.fill(); }, { gap: 3.8 }),
    glass: glyph(g => { line(g, 8, [[20, 7], [80, 7]]); line(g, 8, [[20, 93], [80, 93]]); g.lineWidth = 4; [[27, 73], [73, 27]].forEach(([a, b]) => { g.beginPath(); g.moveTo(a, 13); g.bezierCurveTo(a, 42, b, 58, b, 87); g.stroke(); }); g.fillStyle = '#f00'; g.beginPath(); g.moveTo(33, 86); g.quadraticCurveTo(50, 58, 67, 86); g.fill(); g.fillRect(48, 46, 4, 24); g.beginPath(); g.moveTo(36, 27); g.lineTo(64, 27); g.lineTo(50, 48); g.fill(); }, { gap: 3.6 })
  };
  // every shape has N places; those it does not need have no size and wait where another bubble is
  const made = {}, shape = k => {
    if (made[k]) return made[k];
    const p = (SHAPES[k] || SHAPES.top)(), r = seeded(3), out = p.slice(0, N); while (out.length < N) { const q = p[r() * p.length | 0]; out.push([q[0], q[1], q[2], q[3], 0, 0]); }
    return made[k] = out;
  };

  // drawn under the bubbles: the pages of the book, so it reads as one
  const curve = (side, v, up = 0) => range(15, (i, t) => leaf(side, t, v, up));
  const SHEETS = { info: [[-.05, '#2a4b9d', 1], [0, '#c9d8f8', .3]].flatMap(([up, col, a]) => [-1, 1].map(side => ({ col, a, pts: [...curve(side, 0, up), ...curve(side, 1, up).reverse()] }))) };

  // how each shape is turned to be seen best: [round, tilt]
  const POSE = { info: [-.2, .5], alg: [-.24, .1], psda: [-.24, .08], geo: [-.42, -.34], adv: [-.42, -.38], expr: [-.1, -.1], top: [-.2, .08] }, pose = k => POSE[k] || [-.34, .1];
  // the marked line shows through these
  const FRONT = { adv: .5, geo: .5 };
  // how wide a box a shape needs, in its own units
  const WIDE = { top: 3.7, craft: 2.8, info: 2.65 }, TALL = { info: 1.95, craft: 2, expr: 1.9, top: 1.6 };

  /* ---------- the canvas ---------- */
  const cv = document.getElementById('sky'), g = cv.getContext('2d');
  const strays = (() => { const r = seeded(23); return Array.from({ length: STRAY }, () => [r(), Math.pow(r(), 1.5), 3 + 9 * r() * r(), r() < .16 ? 1 : 0, r() * 4 | 0]); })();
  let W = 0, H = 0, dpr = 1, box = null, from = null, to = null, cur = null, mix = 1, t0 = 0, ry = -.3, rx = .12, spin = 0, sway = 0, raf = 0, last = 0, live = false, until = 0, visible = true, name = '';

  // each kind of bubble is drawn once, large, and copied from then on: pale or gold, six depths of light, a letter or none
  const DOT = 64, SHADES = 6, sprites = [], blend = (a, b, t) => 'rgb(' + a.map((v, i) => Math.round(v + (b[i] - v) * t)) + ')';
  function paintSprites() {
    for (let k = 0; k < 2; k++) for (let d = 0; d < SHADES; d++) for (let l = 0; l < 5; l++) {
      const c = document.createElement('canvas'); c.width = c.height = DOT;
      const x = c.getContext('2d'), m = DOT / 2, t = d / (SHADES - 1);
      x.beginPath(); x.arc(m, m, m - 4, 0, TAU);
      x.fillStyle = k ? blend([255, 201, 60], [138, 98, 22], t) : blend([240, 245, 255], [52, 84, 164], t); x.fill();
      x.lineWidth = l < 4 ? 4 : 6; x.strokeStyle = k ? blend([196, 142, 10], [96, 68, 14], t) : blend([104, 138, 214], [30, 56, 124], t); x.stroke();
      if (l < 4) { x.fillStyle = k ? blend([18, 40, 90], [60, 42, 8], t) : blend([39, 73, 155], [20, 42, 100], t); x.font = '600 36px Jost, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('ABCD'[l], m, m + 3); }
      sprites[(k * SHADES + d) * 5 + l] = c;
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
    box = a.width ? { x: a.left - b.left + a.width / 2, y: a.top - b.top + a.height / 2, s: Math.min(a.width / (WIDE[name] || 2.5), a.height / (TALL[name] || 2.25)) } : null;
  }
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  function draw() {
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    const unit = Math.max(1, Math.min(1.5, W / 1500));
    // the loose ones keep out of the words: beside the picture, or down the edges
    const wide = W > 900, x0 = !box ? 0 : wide ? (live ? .5 : .64) : 0;
    for (const [x, y, s, k, l] of strays) { const r = s * unit; if (box && (!wide ? Math.abs(y * H * .86 - box.y) > box.s * 1.3 || (!live && x < .62) : live && y * H * .86 > box.y + box.s * 1.2)) continue; g.globalAlpha = .14 + .02 * s; g.drawImage(sprites[k * SHADES * 5 + (r > 6 ? l : 4)], (x0 + x * (1 - x0)) * W - r, y * H * .86 - r, r * 2, r * 2); }
    if (box && to) {
      const e = ease(mix), cy = Math.cos(ry), sy = Math.sin(ry), cx = Math.cos(rx), sx = Math.sin(rx), pts = [];
      const see = (x0, y0, z0) => { const x = x0 * cy + z0 * sy, z1 = z0 * cy - x0 * sy, y = y0 * cx - z1 * sx, z = y0 * sx + z1 * cx, p = 3.4 / (3.4 - z); return [box.x + x * p * box.s, box.y + y * p * box.s, z, p]; };
      if (SHEETS[name] && mix > .6) for (const f of SHEETS[name]) {
        g.globalAlpha = f.a * (mix - .6) / .4; g.fillStyle = f.col; g.beginPath();
        f.pts.forEach((q, i) => { const [x, y] = see(...q); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.fill();
      }
      for (let i = 0; i < N; i++) {
        const a = from[i], b = to[i], r = a[4] + (b[4] - a[4]) * e, at = [0, 1, 2].map(j => a[j] + (b[j] - a[j]) * e);
        cur[i] = [at[0], at[1], at[2], b[3], r, b[5], b[6]]; if (r < .004) continue;
        const [x, y, z, p] = see(...at), dim = b[5] ? SHADES - 1 : Math.max(0, Math.min(SHADES - 1, Math.round((.12 - z) * 4.2)));
        pts.push([x, y, r * p * box.s, z + (b[3] && FRONT[name] || 0), (b[3] * SHADES + dim) * 5, b[6] ?? i % 4]);
      }
      pts.sort((a, b) => a[3] - b[3]); g.globalAlpha = 1;
      const big = to.reduce((m, q) => m + q[4], 0) / to.filter(q => q[4]).length; // letters on all of them or on none
      for (const [x, y, r, z, k, l] of pts) g.drawImage(sprites[k + (box.s * big > 5.2 ? l : 4)], x - r, y - r, r * 2, r * 2);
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
    const same = kind === name; name = kind; live = turn; size(); place(el);
    if (!turn || !same) { [ry, rx] = pose(kind); spin = 0; sway = 0; } if (turn) rest(18000); else until = 0;
    if (kind && box) {
      const next = shape(kind);
      if (calm()) { from = to = next; cur = next.slice(); mix = 1; }
      else if (!same || !to) { const r = seeded(3); from = cur ? cur.slice() : next.map(() => [(r() - .5) * 3.4, (r() - .5) * 2.6, (r() - .5) * 2, 0, .02]); to = next; cur = cur || next.slice(); mix = 0; t0 = performance.now(); }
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
