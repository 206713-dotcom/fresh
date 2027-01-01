// Machine Learning, topic 1: Learning from examples. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the data ink, the model gold, what is right or best lime, errors and new data rose, the other model blue, weights violet.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => step == null ? it : Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .7)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const clip = (g, x, y, w, h, f) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); f(); g.restore(); };
  const ring = (g, x, y, r, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); };
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647, bell = r => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());
  const axes = (g, q, x, y, w, h, lx, ly) => { q.K.arrow(g, x, y + h, x + w + 14, y + h, q.C.axis, 2, 1, 10); q.K.arrow(g, x, y + h, x, y - 12, q.C.axis, 2, 1, 10); if (lx) q.say(lx, x + w / 2, y + h + 20, q.C.dim, 18); if (ly) q.say(ly, x + 12, y - 2, q.C.dim, 18, 'left'); };
  const minus = s => String(s).replace('-', '−');

  /* ---------- the best line, two ways ---------- */
  const least = P => { const n = P.length, mx = P.reduce((a, p) => a + p[0], 0) / n, my = P.reduce((a, p) => a + p[1], 0) / n, w = P.reduce((a, p) => a + (p[0] - mx) * (p[1] - my), 0) / P.reduce((a, p) => a + (p[0] - mx) ** 2, 0); return { w, b: my - w * mx, mx, my }; };
  const plain = P => { let best = { s: 1e9 }; P.forEach((p, i) => P.forEach((q, j) => { if (j <= i || p[0] === q[0]) return; const w = (q[1] - p[1]) / (q[0] - p[0]), b = p[1] - w * p[0], s = P.reduce((a, z) => a + Math.abs(z[1] - w * z[0] - b), 0); if (s < best.s) best = { s, w, b }; })); return best; };

  const r1 = rng(31), FLATS = Array.from({ length: 40 }, (_, i) => { const x = 28 + 84 * (i + r1()) / 40; return [x, 45 + 3.2 * x + 34 * cl(bell(r1), -2, 2)]; }), FL = least(FLATS), NEW = 70;
  const FX = x => 70 + 4 * x, FY = y => 500 - .82 * y;
  const SIXP = [[95, 400], [170, 425], [245, 310], [330, 330], [410, 205], [490, 215]], SB = least(SIXP);
  const FOUR = [[1, 2], [2, 3], [3, 5], [4, 6]];

  /* ---------- curves of any freedom, fitted with or without a fine ---------- */
  const truth = x => .62 * Math.sin(2.5 * x) + .1, cheb = (x, d) => { const c = [1, x]; for (let i = 2; i <= d; i++) c.push(2 * x * c[i - 1] - c[i - 2]); return c.slice(0, d + 1); };
  const fit = (P, d, lam) => { const n = d + 1, M = Array.from({ length: n }, () => new Array(n + 1).fill(0)); P.forEach(([x, y]) => { const c = cheb(x, d); for (let i = 0; i < n; i++) { for (let j = 0; j < n; j++) M[i][j] += c[i] * c[j]; M[i][n] += c[i] * y; } }); for (let i = 1; i < n; i++) M[i][i] += lam || 0; for (let i = 0; i < n; i++) { let p = i; for (let j = i; j < n; j++) if (Math.abs(M[j][i]) > Math.abs(M[p][i])) p = j; [M[i], M[p]] = [M[p], M[i]]; for (let j = 0; j < n; j++) if (j !== i) { const f = M[j][i] / M[i][i]; for (let k = i; k <= n; k++) M[j][k] -= f * M[i][k]; } } return M.map((r, i) => r[n] / r[i]); };
  const val = (c, x) => cheb(x, c.length - 1).reduce((a, v, i) => a + v * c[i], 0), rms = (c, P) => Math.sqrt(P.reduce((a, [x, y]) => a + (y - val(c, x)) ** 2, 0) / P.length);
  const draw = (r, n, s) => Array.from({ length: n }, (_, i) => { const x = -.96 + 1.92 * (i + .25 + .5 * r()) / n; return [x, truth(x) + s * bell(r)]; });
  const TEN = draw(rng(12), 10, .17), TEN2 = draw(rng(77), 10, .17), FIT = [1, 3, 5, 7, 9].map(d => fit(TEN, d));
  const PX = x => 315 + 255 * x, PY = y => 325 - 165 * y, path = c => Array.from({ length: 161 }, (_, i) => { const x = -1 + i / 80; return [PX(x), PY(val(c, x))]; });
  const med = L => L.slice().sort((a, b) => a - b)[L.length >> 1];
  let UU = null; const U = () => UU || (UU = (() => { const r = rng(5), A = [], big = draw(rng(3), 200, .17); for (let d = 0; d <= 9; d++) { const a = [], b = []; for (let s = 0; s < 120; s++) { const P = draw(r, 12, .17), c = fit(P, d); a.push(rms(c, P)); b.push(rms(c, big)); } A.push([med(a), med(b)]); } return A; })());
  let SP = null; const SPA = () => SP || (SP = (() => { const r = rng(8); return Array.from({ length: 16 }, () => { const P = draw(r, 12, .17); return { P, a: fit(P, 1), b: fit(P, 7) }; }); })()), mean = (L, k) => L[0][k].map((_, i) => L.reduce((a, s) => a + s[k][i], 0) / L.length);

  /* ---------- a wild price: every position worked out ---------- */
  const WILD = [[70, 420], [135, 392], [200, 352], [265, 330], [330, 290], [395, 262], [460, 225], [525, 200]], wild = k => WILD.map((p, i) => i === 6 ? [p[0], mix(225, 480, k)] : p);

  /* ---------- a little space: the sheet of all predictions ---------- */
  const space = a => (x, y, z) => [318 + 138 * (x * Math.cos(a) - y * Math.sin(a)), 385 + 60 * (x * Math.sin(a) + y * Math.cos(a)) - 150 * z];

  const cx = (x, y, w, s, col, step) => S({ t: 'boxes', list: [{ x, y, w, h: 48, s, col, px: 19 }] }, step), q4x = x => 600 + 68 * x, q4y = y => 450 - 46 * y;

  BVL.add('ml-t1', {
    title: 'Learning from examples',
    intro: 'In 1801 a planet was lost, and Gauss found it again with the best curve through some shaky measurements. The same idea still teaches machines. The hard part comes after it: finding out whether they have learned anything.',
    chapters: [
      { t: 'A planet goes missing', sub: 'New Year, 1801', s: [
        fx('Forty one days of a path',
          "New Year's Day, eighteen hundred and one. An astronomer in Sicily finds a new planet. He follows it for forty one days, a fortieth of its way round. Then it slips into the sun's glare, and it's lost. Where will it come out? Every measurement is a little off, and many paths almost fit. Gauss is twenty four. He works out the path that fits them all best. On the last night of the year, a telescope points where he says. There it is.",
          [T(632, 150, 'seen: $41$ days', 2, 'gold', 24), T(632, 195, 'once round: $4.6$ years', 2.4, 'dim', 21), T(632, 290, 'which path?', 4, 'rose', 25), T(632, 350, 'best for **all** the dots', 7, 'lime', 24), T(632, 430, 'found: 31 Dec 1801', 8, 'lime', 22), T(632, 468, 'the dwarf planet Ceres', 9, 'dim', 20)],
          (g, q) => {
            const { K, C, at, on } = q, ox = 320, oy = 318, R = 200, t0 = -.35, P = (r, a) => [ox + r * Math.cos(a), oy - r * Math.sin(a)], day = at(3) < 0 ? 41 * cl(at(2) / 2.6) : 41 + 324 * ease(at(3) / Math.max(1, at(3) - at(8.4))), sp = 2 * Math.PI / 1682, ae = t0 + 1.53 + day * 2 * Math.PI / 365;
            const orb = (e, w, c, wd, k, dash) => { const p = R * (1 + e * Math.cos(t0 + .07 - w)); K.poly(g, Array.from({ length: 121 }, (_, i) => { const a = t0 + .07 + i / 120 * 2 * Math.PI; return P(p / (1 + e * Math.cos(a - w)), a); }), k, c, wd, dash); };
            fade(g, on(0), () => { const gl = g.createRadialGradient(ox, oy, 8, ox, oy, 74); gl.addColorStop(0, 'rgba(255,226,140,.75)'); gl.addColorStop(1, 'rgba(255,226,140,0)'); g.fillStyle = gl; g.beginPath(); g.arc(ox, oy, 74, 0, 7); g.fill(); K.dot(g, ox, oy, 19, '#ffe08a'); ring(g, ox, oy, 74, 'rgba(120,180,230,.5)', 1.5); const e = P(74, ae); K.dot(g, e[0], e[1], 8, C.blue); q.say('Earth', e[0], e[1] + 22, C.blue, 18); });
            if (at(3) > 0) fade(g, on(3) * (1 - on(6)), () => { const e = P(74, ae), d = Math.atan2(oy - e[1], ox - e[0]); clip(g, 24, 100, 596, 436, () => { g.fillStyle = 'rgba(255,226,140,.2)'; g.beginPath(); g.moveTo(...e); g.arc(e[0], e[1], 335, d - .3, d + .3); g.closePath(); g.fill(); }); });
            if (at(5) > 0) fade(g, .8 * (1 - .6 * on(7)), () => clip(g, 24, 100, 596, 436, () => [[.28, 1.2], [.2, 2.4], [.24, -1.6], [.16, 3.6], [.3, .5]].forEach(([e, w], i) => orb(e, w, C.rose, 2, cl((at(5) - .35 * i) / 1.6), [7, 7]))));
            if (at(7) > 0) orb(.02, 1, C.lime, 4.5, at(7) / 2);
            const r = rng(4); for (let i = 0; i <= 10; i++) { const a = t0 + i * 4.1 * sp, z = P(R + 7 * (r() - .5), a); if (at(2) > 2.6 * i / 10 && at(1) > 0 || i === 0 && at(1) > 0) K.dot(g, z[0], z[1], 5.5, C.gold); }
            if (at(3) > 0 && at(5) < 0) { const z = P(R, t0 + day * sp); fade(g, 1 - ease((day - 70) / 50), () => K.dot(g, z[0], z[1], 7, C.gold)); } if (at(4) > 0 && at(5) < 0) { const z = P(R, t0 + 1.36); fade(g, on(4), () => q.say('?', z[0], z[1], C.rose, 60)); } if (at(8) > 0) { const z = P(R, t0 + 365 * sp); K.dot(g, z[0], z[1], 12 * on(9, .4), C.lime); ring(g, z[0], z[1], mix(60, 22, on(8.5, 1)), C.lime, 4); }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the best line through any points, by hand', 'Say how good it is, and what that does not prove', 'See when a model has only learned by heart', 'Test it honestly', 'Judge a test for something rare'],
          n: "The same idea works for flats, illnesses and spam. Then comes the hard part: finding out if it's any good." },
      ] },

      { t: 'Which line?', sub: 'Model, loss, minimum', s: [
        fx('Forty flats, and one more',
          "Here are forty flats, by size and price. What should a flat of seventy square metres cost? Put a line through the cloud, and look it up. Price is w times size, plus b. That's the model, and those two numbers are all it can learn. But which line? This one? Or this one?",
          [T(600, 190, '$\\hat y = w\\,x + b$', 3, 'gold', 36), T(600, 250, '$w$: how steep', 4, 'violet', 23), T(600, 292, '$b$: where it starts', 4.4, 'violet', 23), T(600, 400, 'which $w$? Which $b$?', 5, 'rose', 25)],
          (g, q) => {
            const { K, C, at, on } = q; axes(g, q, 150, 116, 380, 384, 'size, square metres', 'price, thousands'); FLATS.forEach((p, i) => { const k = ease((at(0) - .03 * i) / .3); if (k > 0) K.dot(g, FX(p[0]), FY(p[1]), 6 * k, C.ink); });
            const sw = at(5) > 0 ? .9 * Math.sin(1.5 * at(5)) * cl(at(5) / .8) : 0, w = FL.w * (1 + .55 * sw), L = x => FL.my + 26 * Math.sin(1.1 * Math.max(0, at(5))) * cl(at(5)) + w * (x - FL.mx); if (at(2) > 0) clip(g, 152, 104, 400, 396, () => K.line(g, FX(22), FY(L(22)), mix(FX(22), FX(116), on(2)), mix(FY(L(22)), FY(L(116)), on(2)), C.gold, 5));
            if (at(1) > 0 && at(5) < .3) { const y = L(NEW); [20, 40, 60, 80, 100].forEach(() => 0); q.say('70', FX(70), 484, C.lime, 22); K.line(g, FX(70), 470, FX(70), mix(470, at(2.5) > 0 ? FY(y) : 470, on(2.5)), C.lime, 3, [7, 6]); if (at(2.8) > 0) { K.line(g, FX(70), FY(y), mix(FX(70), 152, on(2.8)), FY(y), C.lime, 3, [7, 6]); K.dot(g, FX(70), FY(y), 9, C.lime); fade(g, on(3), () => q.say(String(Math.round(y)), 128, FY(y), C.lime, 22)); } }
          }),
        fx('A square on every gap',
          "Take six of them. At each one, measure the gap, straight up or down. That's the residual: the real price, minus what the line says. Draw a square on every gap. Add up the areas, and you have one number for how wrong the line is. That's the loss. Now turn the line. Too flat: big squares. Too steep: big again. And here they're as small as they get. Why squares? Plus and minus can't cancel, and one big miss costs more than several small ones.",
          [T(625, 150, 'gap: $\\;r = y-\\hat y$', 2, 'rose', 25), T(625, 205, 'loss: $\\;L = \\sum r^2$', 4, 'gold', 27), T(625, 470, 'least squares', 9, 'lime', 27)],
          (g, q) => {
            const { K, C, at, on } = q, a = at(6), b0 = -.28, W = SB.w, k1 = ease(at(7) / 1), k2 = ease(at(8) / 1.2), k3 = ease(at(9) / 1.2), w = mix(mix(mix(W * .72, -.05, k1), W * 2, k2), W, k3), L = x => SB.my + w * (x - SB.mx), sum = SIXP.reduce((s, p) => s + (p[1] - L(p[0])) ** 2, 0) / 2500, best = at(9) > 1.1;
            axes(g, q, 60, 116, 500, 392); clip(g, 30, 100, 600, 436, () => { if (at(3) > 0) SIXP.forEach((p, i) => { const r = p[1] - L(p[0]), s = Math.abs(r), y = Math.min(p[1], L(p[0])), k = ease((at(3) - .1 * i) / .5), lft = r * w > 0 ? 1 : 0; g.fillStyle = best ? 'rgba(200,226,120,.3)' : 'rgba(232,130,120,.28)'; g.strokeStyle = best ? C.lime : C.rose; g.lineWidth = 2; const X = lft ? p[0] - s * k : p[0]; g.fillRect(X, y, s * k, s); g.strokeRect(X, y, s * k, s); });
              K.line(g, 64, L(64), 560, L(560), C.gold, 5); if (at(1) > 0) SIXP.forEach((p, i) => K.line(g, p[0], p[1], p[0], mix(p[1], L(p[0]), ease((at(1) - .15 * i) / .4)), best ? C.lime : C.rose, 4)); SIXP.forEach((p, i) => K.dot(g, p[0], p[1], 9 * ease((at(0) - .06 * i) / .3), C.ink)); });
            if (at(4) > 0) fade(g, on(4), () => { const h = cl(sum / 42) * 170, c = best ? C.lime : C.rose; K.line(g, 640, 420, 800, 420, C.axis, 2); g.fillStyle = c; g.fillRect(660, 420 - h, 110, h); q.say(sum.toFixed(1), 830, 400, c, 34, 'left'); });
          }),
        fx('The loss is a valley',
          "Now four points, few enough to do by hand. The best line always goes through the middle point: the mean of x and the mean of y. So only the slope is left to choose. Try one slope after another, and plot the loss of each. You get a parabola, open at the top. So there's exactly one lowest point.",
          [T(318, 302, '$(\\bar x,\\bar y)$', 1, 'violet', 23), T(945, 470, 'slope $w$', 3, 'dim', 19, 'r'), T(636, 122, 'loss', 3, 'dim', 19)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 60 + 96 * x, Y = y => 500 - 57 * y, d = Math.max(1.5, at(3) - at(5)), k = cl(at(3) / d), w = at(3) < 0 ? .5 : at(5) < 0 ? mix(.15, 2.65, k) : mix(2.65, 1.4, ease(at(5) / 1)), l = v => 10 - 14 * v + 5 * v * v, LX = v => 630 + 105 * v, LY = v => 495 - 34 * v, L = x => 4 + w * (x - 2.5);
            axes(g, q, 60, 116, 440, 384, 'x', 'y'); clip(g, 40, 104, 480, 396, () => K.line(g, X(0), Y(L(0)), X(4.6), Y(L(4.6)), C.gold, 5)); FOUR.forEach(([x, y]) => { if (at(1) > 0) K.line(g, X(x), Y(y), X(x), Y(L(x)), C.rose, 3); K.dot(g, X(x), Y(y), 9, C.ink); }); if (at(1) > 0) { K.dot(g, X(2.5), Y(4), 11 * on(1), C.violet); }
            if (at(3) > 0) { K.arrow(g, 630, 495, 940, 495, C.axis, 2, 1, 10); K.arrow(g, 630, 495, 630, 138, C.axis, 2, 1, 10); [1, 2].forEach(v => { K.line(g, LX(v), 491, LX(v), 499, C.axis, 2); q.say(String(v), LX(v), 514, C.dim, 19); }); K.poly(g, Array.from({ length: 101 }, (_, i) => { const v = mix(.15, 2.65, i / 100); return [LX(v), LY(l(v))]; }), at(5) > 0 ? 1 : k, C.gold, 4); K.dot(g, LX(w), LY(l(w)), 11, at(5) > .9 ? C.lime : C.rose); if (at(5) > .9) q.say('w = 1.4', LX(1.4), LY(5.6), C.lime, 23); }
          }),
        { k: 'eq', h: 'Where is the lowest point?',
          lines: ['L(w) = S_{yy} - 2w\\,S_{xy} + w^2 S_{xx}', 'L\'(w) = -2S_{xy} + 2w\\,S_{xx} = 0', 'w = \\frac{S_{xy}}{S_{xx}}, \\qquad b = \\bar y - w\\,\\bar x'], box: 2,
          note: '$S_{xy} = \\sum(x-\\bar x)(y-\\bar y)$, $\\;S_{xx} = \\sum(x-\\bar x)^2$, $\\;S_{yy} = \\sum(y-\\bar y)^2$',
          n: "Measure from the middle point, and multiply out the squares. At the bottom, the derivative is nought. So w is S x y over S x x: how much x and y move together, over how much x moves." },
        { k: 'calc', h: 'Four points by hand', q: 'Find the least squares line for $(1,2), (2,3), (3,5), (4,6)$.', qn: 'Find the least squares line for one, two. Two, three. Three, five. And four, six.',
          fig: [{ t: 'graph', x: 600, y: 150, w: 320, h: 300, xr: [0, 4.7], yr: [0, 6.6], fns: [] }, S({ t: 'line', x1: 600 + 2.5 * 68, y1: 450, x2: 600 + 2.5 * 68, y2: 450 - 4 * 45.45, col: 'violet', w: 1.6, dash: [5, 6] }, 0), S({ t: 'line', x1: 600, y1: 450 - 4 * 45.45, x2: 600 + 2.5 * 68, y2: 450 - 4 * 45.45, col: 'violet', w: 1.6, dash: [5, 6] }, 0), S({ t: 'line', x1: 600, y1: 450 - .5 * 45.45, x2: 600 + 4.5 * 68, y2: 450 - 6.8 * 45.45, col: 'gold', w: 4 }, 3), ...FOUR.map(([x, y]) => ({ t: 'circle', x: 600 + 68.1 * x, y: 450 - 45.45 * y, r: 8, col: 'ink', fill: 'ink' })), S({ t: 'circle', x: 600 + 2.5 * 68, y: 450 - 4 * 45.45, r: 8, col: 'violet', fill: 'violet' }, 0), ...[1, 2, 3, 4].map(x => T(600 + 68.1 * x, 472, String(x), null, 'dim', 18, 'c')), ...[2, 4, 6].map(y => T(588, 450 - 45.45 * y, String(y), null, 'dim', 18, 'r'))],
          steps: [
            { s: '$\\bar x = 2.5$, $\\;\\bar y = 4$', why: 'always the means first', n: 'The means first: two and a half, and four.' },
            { s: '$S_{xy} = 3+0.5+0.5+3 = 7$', why: '$(-1.5)(-2)$, $(-0.5)(-1)$, $(0.5)(1)$, $(1.5)(2)$', n: 'From the middle, step across times step up. Three, a half, a half, and three. Seven.' },
            { s: '$S_{xx} = 2.25+0.25+0.25+2.25 = 5$', why: 'the steps across, squared', n: 'The steps across, squared, add up to five.' },
            { s: '$w = \\frac75 = 1.4$, $\\;b = 4-1.4\\times2.5 = 0.5$', why: 'through the middle point', n: 'So w is one point four, and b is four minus three and a half. Nought point five.' },
            { s: 'Check: $\\;0.1,\\; -0.3,\\; 0.3,\\; -0.1$. Sum $0$', why: '$L = 0.01+0.09+0.09+0.01 = 0.2$', n: "Check the residuals. They must add up to nought, and they do." } ] },
        { k: 'q', q: 'Every flat you know about has exactly $50$ square metres. What does least squares say about the slope?', qn: 'Every flat you know about has exactly fifty square metres. What does least squares say about the slope?',
          fig: [{ t: 'arrow', x1: 610, y1: 450, x2: 930, y2: 450, col: 'dim', w: 2 }, { t: 'arrow', x1: 610, y1: 450, x2: 610, y2: 140, col: 'dim', w: 2 }, ...[395, 352, 325, 300, 262, 205].map(y => ({ t: 'circle', x: 760, y, r: 8, col: 'ink', fill: 'ink' })), T(760, 474, '$50$', null, 'dim', 20, 'c'), T(930, 474, 'size', null, 'dim', 19, 'r'), T(622, 142, 'price', null, 'dim', 19)],
          o: ['It is $0$', 'It is very large', 'Nothing: any slope fits equally well', 'It is the mean price'], c: 2, a: 'Nothing at all: $S_{xx} = 0$',
          w: ['$w = \\dfrac{S_{xy}}{S_{xx}} = \\dfrac00$: not determined', 'Every line through the middle point makes the same gaps here', '$0$ would claim that size does not matter, and you have not seen that'],
          an: "Nothing. Turn the line about the middle point, and no gap changes. You can't learn what size does, if size never changes. Nought would say that size doesn't matter, and nobody has looked." },
      ] },

      { t: 'How good is it?', sub: 'And what it does not prove', s: [
        fx('Better than knowing nothing',
          "Is our line any good? Compare it with knowing nothing. Without x, your best guess is always the mean. Then the squares add up to ten. With the line, they add up to nought point two. So the line has removed ninety eight percent. That's called R squared. One would be perfect.",
          [T(245, 506, 'always say $\\bar y = 4$: $\\;S_{yy} = 10$', 3, 'rose', 23, 'c'), T(700, 506, 'the line: $\\;L = 0.2$', 4, 'lime', 23, 'c'), T(440, 126, '$R^2 = 1-0.2/10 = 0.98$', 5, 'gold', 27, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, s = 52, pane = (ox, f, k, c, cf) => fade(g, k, () => { const X = x => ox + 62 * (x - 2.5), Y = y => 480 - s * y; K.line(g, X(-.1), 480, X(5.1), 480, C.axis, 2); FOUR.forEach(([x, y], i) => { const r = Math.abs(y - f(x)) * s * ease((k - .2) * 1.4), L = i < 2; g.fillStyle = cf; g.strokeStyle = c; g.lineWidth = 2; const X0 = L ? X(x) - r : X(x), Y0 = Math.min(Y(y), Y(f(x))); g.fillRect(X0, Y0, r, r); g.strokeRect(X0, Y0, r, r); }); K.line(g, X(0), Y(f(0)), X(4.6), Y(f(4.6)), C.gold, 4.5); FOUR.forEach(([x, y]) => K.dot(g, X(x), Y(y), 8, C.ink)); });
            pane(235, () => 4, on(2, 1.4), C.rose, 'rgba(232,130,120,.3)'); pane(700, x => .5 + 1.4 * x, on(4, 1.2), C.lime, 'rgba(200,226,120,.4)');
          }),
        { k: 'tip', warn: true, h: 'It fits, so it causes?', wrong: '$R^2 = 0.9$: each euro of adverts brings $3$ euros. Spend ten times as much!',
          p: 'Ice cream and drownings rise together too. **Hot days** raise both. And at ten times the budget, nobody has ever checked the line.',
          n: "Each euro of adverts brings three, says the boss, so let's spend ten times as much. Two mistakes. Ice cream and drownings go up together too, but hot days raise both. And the line has only been checked where there was data.", strikeAt: 1 },
        fx('One wrong price',
          "Squares have a weakness. Here are eight flats in a nice row. Now somebody types one price wrong, and it drops. The gold line runs after it, because a gap of ten counts as a hundred. The blue line adds up plain gaps, and hardly moves. Squares behave like a mean, plain gaps like a median. Which is right? If errors follow a bell curve, squares give the likeliest line. If wild mistakes are common, take the blue one.",
          [T(640, 170, 'squares: $\\;\\sum r^2$', 3, 'gold', 27), T(640, 212, 'like a mean', 5, 'dim', 21), T(640, 290, 'plain gaps: $\\;\\sum |r|$', 4, 'blue', 27), T(640, 332, 'like a median', 5.4, 'dim', 21), T(640, 430, 'bell curve: gold', 7, 'gold', 23), T(640, 470, 'wild mistakes: blue', 8, 'blue', 23)],
          (g, q) => {
            const { K, C, at, on } = q, k = at(6) > 0 ? .78 + .22 * Math.cos(1.3 * at(6)) : ease(at(2.3) / Math.max(1, at(2.3) - at(4))), P = wild(k), a = least(P), b = plain(P); axes(g, q, 50, 116, 520, 392, null, 'price'); clip(g, 50, 104, 540, 404, () => { if (at(4) > 0) K.line(g, 54, b.w * 54 + b.b, mix(54, 575, on(4)), mix(b.w * 54 + b.b, b.w * 575 + b.b, on(4)), C.blue, 5); K.line(g, 54, a.w * 54 + a.b, 575, a.w * 575 + a.b, C.gold, 5); });
            if (k > .02) { K.line(g, P[6][0], P[6][1], P[6][0], a.w * P[6][0] + a.b, C.rose, 3, [7, 6]); ring(g, 460, 225, 9, C.dim, 2, [4, 4]); } P.forEach((p, i) => K.dot(g, p[0], p[1], i === 6 && k > .02 ? 12 : 9, i === 6 && k > .02 ? C.rose : C.ink));
          }),
        { k: 'q', q: 'Your numbers are $2, 3, 10$. Which single number $c$ makes the sum of the **squared** gaps smallest?', qn: 'Your numbers are two, three and ten. Which single number makes the sum of the squared gaps smallest?',
          fig: [{ t: 'line', x1: 590, y1: 340, x2: 935, y2: 340, col: 'dim', w: 3 }, ...[0, 2, 3, 5, 6, 10].map(v => T(600 + 32 * v, 366, String(v), null, [2, 3, 10].includes(v) ? 'gold' : 'dim', 20, 'c')), ...[2, 3, 10].map(v => ({ t: 'circle', x: 600 + 32 * v, y: 340, r: 11, col: 'gold', fill: 'gold' })), { t: 'arrow', x1: '760+150*sin(0.9*t)', y1: 250, x2: '760+150*sin(0.9*t)', y2: 322, col: 'blue' }, T(760, 220, 'where is $c$?', null, 'blue', 24, 'c')],
          o: ['$3$', '$5$', '$6$', '$10$'], c: 1, a: '$c = 5$, the mean',
          w: ['$9+4+25 = 38$. For $3$: $1+0+49 = 50$. For $6$: $16+9+16 = 41$', '$3$, the median, is best for the **plain** gaps: $1+0+7 = 8$', '$6$ is halfway between the ends, and ignores the $3$'],
          an: "Five, the mean. The squares add up to thirty eight, and nothing beats that. Three is the median. It wins if you add up plain gaps. Choose a loss, and you've chosen your answer." },
      ] },

      { t: 'Many inputs at once', sub: 'The shortest way to a floor', s: [
        fx('Every prediction lies on a sheet',
          "What if the price depends on size and floor? Give each input a column, and call the table X. A prediction is a mixture of the columns. All the mixtures form a flat sheet. The real prices are a point off the sheet, as no mixture is perfect. So which prediction is nearest? Move about, and watch the distance. It's shortest right underneath, where the gap meets the sheet at a right angle.",
          [T(620, 160, '$\\hat{\\mathbf y} = X\\mathbf w$', 2, 'gold', 31), T(620, 225, 'sheet: all mixtures', 3, 'blue', 23), T(620, 275, '$\\mathbf y$: the real prices', 4, 'ink', 23), T(620, 350, 'distance now', 6, 'dim', 20)],
          (g, q) => {
            const { K, C, at, on } = q, A = .55 + .32 * Math.sin(.28 * q.t), P = space(A), z = 1.45, k = ease(at(7) / 1), m = at(6) > 0 ? at(6) : 0, px = (1 - k) * (.95 * Math.cos(1.5 * m + .4)), py = (1 - k) * (.9 * Math.sin(1.1 * m + .8)), Y = P(.05, .05, z), F = P(.05 + px, .05 + py, 0), O = P(-1.2, -1.15, 0), dd = Math.hypot(px, py, z);
            fade(g, on(3), () => { const c = [[-1.5, -1.4], [1.5, -1.4], [1.5, 1.4], [-1.5, 1.4]].map(p => P(p[0], p[1], 0)); g.beginPath(); c.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = 'rgba(110,170,225,.2)'; g.fill(); g.strokeStyle = C.blue; g.lineWidth = 2.5; g.stroke(); for (let i = -1; i <= 1; i += .5) { K.line(g, ...P(-1.5, i * 1.4, 0), ...P(1.5, i * 1.4, 0), 'rgba(110,170,225,.3)', 1.2); K.line(g, ...P(i * 1.5, -1.4, 0), ...P(i * 1.5, 1.4, 0), 'rgba(110,170,225,.3)', 1.2); } });
            const a = P(-.1, -1.15, 0), b = P(-1.2, -.05, 0); if (at(1) > 0) { K.arrow(g, ...O, ...a, C.violet, 4, on(1), 14); K.arrow(g, ...O, ...b, C.violet, 4, on(1.4), 14); fade(g, on(1.5), () => { q.say('size', a[0] + 30, a[1] + 8, C.violet, 20); q.say('floor', b[0] - 10, b[1] + 24, C.violet, 20); }); } if (at(2) > 0 && at(4) < 0) K.arrow(g, ...O, ...P(-1.2 + 1.5 + .6 * Math.sin(1.4 * at(2)), -1.15 + 1.2 + .7 * Math.cos(1.9 * at(2)), 0), C.gold, 4, on(2), 15);
            if (at(4) > 0) { K.dot(g, ...Y, 11 * on(4), C.ink); fade(g, on(4), () => q.say('y', Y[0] + 22, Y[1] - 8, C.ink, 28)); } if (at(6) > 0) { const good = k > .97, c = good ? C.lime : C.rose; K.line(g, ...Y, ...F, c, 4); K.arrow(g, ...O, ...F, C.gold, 4, on(6), 15); K.dot(g, ...F, 10, C.gold); q.say(dd.toFixed(2), 620, 400, c, 44, 'left'); if (good) { const e = P(.25, .05, 0), f = P(.25, .05, .2), h = P(.05, .05, .2); K.poly(g, [e, f, h], 1, C.lime, 3); } }
          }),
        { k: 'eq', h: 'The normal equations',
          lines: ['X^T(\\mathbf y - X\\mathbf w) = \\mathbf 0', 'X^TX\\,\\mathbf w = X^T\\mathbf y', '\\begin{pmatrix}4&10\\\\10&30\\end{pmatrix}\\begin{pmatrix}b\\\\w\\end{pmatrix} = \\begin{pmatrix}16\\\\47\\end{pmatrix} \\;\\Rightarrow\\; b = 0.5,\\; w = 1.4'], box: 1, at: [0, 1, 2],
          note: 'Columns $x^2$, $x$ and $1$ fit a parabola with the same equations.',
          n: "At right angles to every column: that's the first line. Multiply out, and you have the normal equations. Our four points give the same answer again. Want a curve? Add a column for x squared." },
      ] },

      { t: 'Learned by heart', sub: 'Overfitting', s: [
        fx('Ten points, ten free numbers',
          "A student learns last year's exam by heart, and gets full marks on it. Would you bet on this year's? Here are ten noisy points. A straight line misses most of them. So give the curve more freedom, and then more. With ten free numbers, it goes through every point. Error: nought. Now bring ten new points from the same source. Look at the gaps. It has learned the accidents, not the rule. That's overfitting.",
          [T(640, 150, 'free numbers', 3, 'dim', 20), T(640, 262, 'error on the old points', 3, 'dim', 20), T(640, 374, 'error on new points', 7, 'dim', 20), T(640, 480, 'overfitting', 10, 'rose', 29)],
          (g, q) => {
            const { K, C, at, on } = q, st = Math.max(.8, (at(4) - at(5)) / 3), i = at(3) < 0 ? -1 : at(4) < 0 ? 0 : at(5) > 0 ? 4 : Math.min(3, 1 + Math.floor(at(4) / st)), age = i < 1 ? at(3) : i === 4 ? at(5) : at(4) - (i - 1) * st, k = ease(age / .6);
            K.line(g, 40, 508, 596, 508, C.axis, 2); K.line(g, 40, 108, 40, 508, C.axis, 2); if (i >= 0) clip(g, 42, 104, 556, 402, () => { const P = path(FIT[i]), Q = i ? path(FIT[i - 1]) : P; K.poly(g, P.map((p, j) => [p[0], mix(Q[j][1], p[1], k)]), i ? 1 : k, C.gold, 5); if (at(7) > 0) TEN2.forEach(([x, y], j) => { const f = ease((at(8) - .05 * j) / .4); if (f > 0) K.line(g, PX(x), PY(y), PX(x), mix(PY(y), PY(val(FIT[i], x)), f), C.rose, 3); }); });
            TEN.forEach(([x, y], j) => K.dot(g, PX(x), PY(y), 9 * ease((at(2) - .05 * j) / .3), C.ink)); if (at(7) > 0) TEN2.forEach(([x, y], j) => K.dot(g, PX(x), PY(y), 9 * ease((at(7) - .08 * j) / .3), C.rose));
            if (i >= 0) { q.say(String([2, 4, 6, 8, 10][i]), 640, 200, C.gold, 44, 'left'); const e = rms(FIT[i], TEN); q.say(i === 4 ? '0' : e.toFixed(2), 640, 312, C.ink, 44, 'left'); } if (at(7) > 0) fade(g, on(7.4), () => q.say(rms(FIT[i], TEN2).toFixed(2), 640, 424, C.rose, 44, 'left'));
          }),
        fx('Two errors, and they part',
          "So plot both errors, against how free the curve is. On the old points, more freedom always helps. On new points it helps at first, and then it hurts. On the left both are high: the model is too stiff. That's underfitting. On the right they part. That's overfitting. You want the bottom of the rose curve. And only data that the model has never met can show you that.",
          [T(500, 520, 'free numbers in the curve', 0, 'dim', 20, 'c'), T(112, 118, 'typical error', 0, 'dim', 20), T(590, 384, 'old points', 1, 'ink', 22), T(800, 190, 'new points', 2, 'rose', 23, 'r'), T(262, 150, 'too stiff', 3, 'blue', 25, 'c'), T(560, 240, 'too loose', 5, 'blue', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, A = U(), X = d => 130 + 76 * d, Y = e => 470 - 560 * e, top = e => Math.max(104, Y(e)), bi = A.reduce((b, v, i) => v[1] < A[b][1] ? i : b, 0); K.arrow(g, 100, 470, 860, 470, C.axis, 2, 1, 10); K.arrow(g, 100, 470, 100, 112, C.axis, 2, 1, 10); A.forEach((_, d) => q.say(String(d + 1), X(d), 492, C.dim, 19));
            if (at(3) > 0) fade(g, on(3) * (at(5) > 0 ? .5 : 1), () => { g.fillStyle = 'rgba(110,170,225,.13)'; g.fillRect(102, 106, X(bi) - 140, 363); }); if (at(5) > 0) fade(g, on(5), () => { g.fillStyle = 'rgba(110,170,225,.13)'; g.fillRect(X(bi) + 50, 106, 800 - X(bi), 363); });
            const cv = (j, k, c) => clip(g, 100, 100, 780, 372, () => { K.poly(g, A.map((v, d) => [X(d), Y(v[j])]), k, c, 5); A.forEach((v, d) => { if (k > d / 9.01) K.dot(g, X(d), Y(v[j]), 6, c); }); }); cv(0, on(1, 1.8), C.ink); cv(1, on(2, 2.2), C.rose); if (at(7) > 0) { const y = Y(A[bi][1]); K.dot(g, X(bi), y, 13 * on(7), C.lime); fade(g, on(7), () => { K.line(g, X(bi), y + 14, X(bi), 470, C.lime, 2.5, [6, 6]); q.say('best', X(bi), y - 30, C.lime, 26); }); }
          }),
        { k: 'q', q: 'A model is wrong on $24\\%$ of the examples it was trained on, and on $25\\%$ of new ones. People are wrong on $2\\%$. What do you try first?', qn: 'A model is wrong on twenty four percent of its own training examples, and on twenty five percent of new ones. People are wrong on two percent. What do you try first?',
          fig: [{ t: 'chart', x: 590, y: 170, w: 330, h: 260, vals: [24, 25, 2], labels: ['training', 'new', 'people'], cols: ['ink', 'rose', 'lime'], max: 28, unit: '%', px: 19 }],
          o: ['More data', 'A more flexible model', 'A smaller test set', 'Stop training earlier'], c: 1, a: 'A more flexible model',
          w: ['Both errors are high and close together: it is too stiff', 'More data cures a model that is too **loose**. It will not bend a stiff one', 'A smaller test set changes what you see, and nothing else'],
          an: "A more flexible model. It can't even do the examples it has seen, so it's too stiff. More points won't bend a straight line." },
        fx('The same question, sixteen times',
          "Why does freedom hurt? Take a new sample, and fit again. And again. The stiff line hardly changes, but it's always wrong in the same way. That's bias. The loose curve is about right on average, but each time it's somewhere else. That's variance. And the points themselves jump about. That's noise, and nobody can remove it. More data calms the loose curve. It does nothing for the stiff one.",
          [T(245, 132, 'stiff: a line', 3, 'blue', 23, 'c'), T(715, 132, 'loose: $8$ free numbers', 5, 'gold', 23, 'c'), T(480, 512, 'error $\\;=\\;$ bias$^2$ $+$ variance $+$ noise', 8, 'lime', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, L = SPA(), n = at(1) < 0 ? 0 : Math.min(L.length - 1, Math.floor(at(1) / .85)), pane = (ox, key, c, k, w) => { const X = x => ox + 200 * x, Y = y => 305 - 130 * y, pts = co => Array.from({ length: 81 }, (_, i) => { const x = -1 + i / 40; return [X(x), Y(val(co, x))]; }); g.save(); g.strokeStyle = C.axis; g.lineWidth = 1.5; g.strokeRect(ox - 208, 152, 416, 306); g.restore(); clip(g, ox - 207, 153, 414, 304, () => { for (let i = 0; i < n; i++) fade(g, .34, () => K.poly(g, pts(L[i][key]), 1, c, 2)); K.poly(g, pts(L[n][key]), at(1) < 0 ? 0 : 1, c, 4.5); L[n].P.forEach(p => K.dot(g, X(p[0]), Y(p[1]), 5, 'rgba(240,244,232,.85)')); K.poly(g, Array.from({ length: 81 }, (_, i) => { const x = -1 + i / 40; return [X(x), Y(truth(x))]; }), 1, C.lime, 3.4, [9, 7]); if (at(k) > 0) fade(g, on(k), () => K.poly(g, pts(mean(L, key)), 1, C.ink, 5)); }); };
            pane(245, 'a', C.blue, 3.4); pane(715, 'b', C.gold, 5.3); fade(g, on(4), () => q.say('bias', 130, 420, C.rose, 27)); fade(g, on(6), () => q.say('variance', 830, 420, C.rose, 27)); fade(g, on(.3) * (1 - on(3)), () => q.say('dashed: the truth', 245, 478, C.lime, 19)); fade(g, on(3.4), () => q.say('white: the average of them all', 480, 476, C.ink, 18));
          }),
        { k: 'q', q: 'At some point the truth is $10$. Over many samples your model says $9$ on average, with standard deviation $2$. The noise has standard deviation $1$. What squared error do you expect on a new example?', qn: 'At some point the truth is ten. Over many samples, your model says nine on average, with a standard deviation of two. The noise has standard deviation one. What squared error do you expect on a new example?',
          fig: [{ t: 'line', x1: 590, y1: 340, x2: 935, y2: 340, col: 'dim', w: 3 }, ...[6, 7, 8, 9, 10, 11, 12].map(v => T(764 + 50 * (v - 9), 366, String(v), null, 'dim', 20, 'c')), { t: 'path', pts: Array.from({ length: 69 }, (_, i) => { const v = -3.4 + i * .1; return [764 + 50 * v, 336 - 110 * Math.exp(-v * v / 8)]; }), col: 'gold', w: 4 }, { t: 'line', x1: 764, y1: 226, x2: 764, y2: 340, col: 'gold', w: 2, dash: [6, 6] }, T(700, 190, 'your model', null, 'gold', 22, 'c'), { t: 'line', x1: 814, y1: 160, x2: 814, y2: 340, col: 'lime', w: 4 }, T(826, 166, 'truth', null, 'lime', 22), { t: 'brace', x1: 764, y1: 400, x2: 864, y2: 400 }, T(814, 424, '$2$', null, 'ink', 20, 'c')],
          o: ['$1$', '$4$', '$5$', '$6$'], c: 3, a: '$1^2 + 2^2 + 1^2 = 6$',
          w: ['Bias$^2 = (10-9)^2 = 1$, variance $= 2^2 = 4$, noise $= 1$', '$4 = 1+2+1$ forgets to square the standard deviation', '$5$ forgets the noise: a new example jumps about too', 'Most of it is variance: more data, or a stiffer model, would help'],
          an: "Six. One for the bias, four for the variance, one for the noise. Four forgets to square the standard deviation. Five forgets that the new example is noisy too." },
        fx('Freedom, with a fine',
          "There's another way to calm it. Keep the freedom, but make it pay. Add a fine to the loss: lambda times the squares of the weights. At nought, it's the wild curve. Now turn it up. The swings go first, because they need big weights. Too much, and it goes flat. This is called ridge regression. For our four points, a lambda of two takes the slope from seven fifths to seven sevenths.",
          [T(612, 155, '$L = \\sum r^2 + \\lambda\\sum w^2$', 2, 'gold', 24), T(640, 228, '$\\lambda$', 3, 'dim', 24), T(640, 335, '$w = \\dfrac{S_{xy}}{S_{xx}+\\lambda}$', 8, 'violet', 27), T(640, 440, '$\\dfrac{7}{5+2} = 1$', 8.5, 'lime', 29)],
          (g, q) => {
            const { K, C, at, on } = q, k = at(4) < 0 ? 0 : at(6) < 0 ? ease(at(4) / Math.max(1, at(4) - at(6))) * .55 : at(7) < 0 ? mix(.55, 1, ease(at(6) / 1.5)) : mix(1, .62, ease(at(7) / 1.4)), lam = k < .004 ? 0 : 10 ** mix(-5, 2, k), c = fit(TEN, 9, lam); K.line(g, 40, 508, 596, 508, C.axis, 2); K.line(g, 40, 108, 40, 508, C.axis, 2);
            clip(g, 42, 104, 556, 402, () => { K.poly(g, Array.from({ length: 81 }, (_, i) => { const x = -1 + i / 40; return [PX(x), PY(truth(x))]; }), 1, 'rgba(200,226,120,.6)', 3, [9, 8]); K.poly(g, path(c), 1, C.gold, 5); }); TEN.forEach(([x, y]) => K.dot(g, PX(x), PY(y), 9, C.ink)); fade(g, on(3), () => { K.line(g, 690, 228, 900, 228, C.axis, 4); K.dot(g, 690 + 210 * k, 228, 13, C.gold); q.say(lam < .001 ? '0' : lam < 1 ? lam.toPrecision(1) : String(Math.round(lam)), 690 + 210 * k, 266, C.gold, 24); });
          }),
      ] },

      { t: 'An honest score', sub: 'Who marks the exam?', s: [
        fx('Three piles, and taking turns',
          "So how do you choose lambda? Not on the training data, which always wants more freedom. Make three piles. Training: fit the weights. Validation: choose between models. Test: lock it away, and look once, at the very end. Not much data? Cut all but the test pile into five. Keep one back, fit on the other four, and measure on the one you kept. Take turns, and average. That's five fold cross validation.",
          [T(290, 205, 'training', 3, 'gold', 23, 'c'), T(630, 205, 'validation', 4, 'blue', 23, 'c'), T(830, 205, 'test', 5, 'rose', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 62 + 20.9 * i, k3 = on(2); for (let i = 0; i < 40; i++) { const z = i < 24 ? 0 : i < 32 ? 1 : 2, c = k3 < .3 ? C.ink : [C.gold, C.blue, C.rose][z]; fade(g, on(.02 * i, .3), () => { g.fillStyle = c; g.fillRect(X(i) + 9 * z * k3, 125, 17, 52); }); }
            if (at(5) > 0) fade(g, on(5), () => { g.strokeStyle = C.rose; g.lineWidth = 3; g.strokeRect(X(32) + 12, 118, 176, 66); });
            if (at(7) > 0) { const d = 1.15, a = at(8), r = a < 0 ? -1 : Math.min(4, Math.floor(a / d)); for (let y = 0; y < 5; y++) { const show = y === 0 || r >= y; if (!show) continue; for (let p = 0; p < 5; p++) fade(g, ease((at(7) - .1 * p) / .3), () => { const held = a > 0 && p === y; g.fillStyle = held ? C.blue : C.gold; g.globalAlpha *= held ? 1 : .55; g.fillRect(70 + 128 * p, 250 + 46 * y, 120, 34); if (held) q.say('measure', 130 + 128 * p, 268 + 46 * y, '#0a1914', 19); else if (a > 0) q.say('fit', 130 + 128 * p, 268 + 46 * y, '#0a1914', 19); }); if (a > y * d + .4) q.say('error ' + (y + 1), 772, 268 + 46 * y, C.blue, 21); } if (a > 5 * d) { K.brace; K.line(g, 830, 254, 830, 466, C.lime, 3); q.say('average', 842, 360, C.lime, 20, 'left'); } }
          }),
        { k: 'calc', h: 'Which model would you take?', q: 'Five folds give model $A$ the errors $4, 6, 5, 4, 6$, and model $B$ the errors $1, 2, 1, 2, 14$. Which one do you take, and what error do you promise?', qn: 'Five folds give model A the errors four, six, five, four, six. Model B gets one, two, one, two, fourteen. Which one do you take, and what error do you promise?',
          fig: [{ t: 'chart', x: 590, y: 140, w: 330, h: 120, vals: [4, 6, 5, 4, 6], cols: ['blue', 'blue', 'blue', 'blue', 'blue'], max: 15, px: 18 }, T(590, 130, '$A$', null, 'blue', 24), { t: 'chart', x: 590, y: 320, w: 330, h: 150, vals: [1, 2, 1, 2, 14], cols: ['gold', 'gold', 'gold', 'gold', 'rose'], max: 15, px: 18 }, T(590, 320, '$B$', null, 'gold', 24)],
          steps: [
            { s: 'Means: $A = \\frac{25}5 = 5$, $\\;B = \\frac{20}5 = 4$', why: 'the usual rule: the smaller mean wins', n: 'The means are five and four. So B wins, and most people stop here.' },
            { s: 'Without the last fold, $B = 1.5$', why: 'so good four times, so bad once', n: "But look at B. Four times it's excellent, and once it's a disaster. The mean hides that." },
            { s: 'Open fold $5$: what is in it?', why: 'perhaps a kind of example that the others never had', n: "So open the fifth fold. Perhaps it holds something that the others never had." },
            { s: 'If one disaster costs a lot: take $A$', why: 'the score does not know what an error costs', n: "If you can't repair it, and one disaster costs a lot, take A. The score doesn't know what an error costs." },
            { s: 'Promise neither $5$ nor $4$: measure on the test set', why: 'the winner was partly lucky', n: "And the promise? Neither. You picked the winner with these numbers, so they're a little too kind. Open the test pile, once." } ] },
        { k: 'q', q: 'A hundred models answer a test of $10$ yes-or-no questions by tossing a coin. What does the **best** of them probably score?', qn: 'A hundred models answer a test of ten yes or no questions, by tossing a coin. What does the best of them probably score?',
          fig: [{ t: 'people', x: 596, y: 140, n: 100, per: 12, gap: 29, size: 21 }],
          o: ['$50\\%$', 'about $60\\%$', '$80\\%$ or more', '$100\\%$'], c: 2, a: '$80\\%$ or more',
          w: ['One coin gets $8$ or more with chance $\\frac{45+10+1}{1024} \\approx \\frac1{18}$', 'Among $100$ coins, about five do. That none does: $0.4\\%$', '$50\\%$ is right for **one** model, chosen beforehand', 'All ten right: $\\frac1{1024}$ each, so under $10\\%$ for the best of a hundred'],
          an: "Eighty percent or more. One coin in eighteen gets at least eight right, so among a hundred, about five do. So if you try them all on the test set and report the best, you've reported your luck." },
      ] },

      { t: 'Right 99% of the time, and useless', sub: 'When yes is rare', s: [
        fx('Ten thousand people',
          "Now the answer is yes or no. Here are ten thousand people. A hundred of them are ill. A test finds ninety. It also flags four hundred and ninety five who are healthy. So it's right for ninety five percent. Good? Say healthy to everybody, and you're right for ninety nine. And you find nobody. So ask two other questions. Of the ill, how many did it find? Ninety percent: recall. Of the flagged, how many are ill? Ninety of five hundred and eighty five. Fifteen percent: that's precision.",
          [T(540, 140, 'right: $\\;\\dfrac{90+9405}{10\\,000} = 95\\%$', 5, 'ink', 24), T(540, 215, '"healthy" to all: $99\\%$', 7, 'rose', 24), T(540, 320, 'recall $= \\dfrac{90}{100} = 90\\%$', 11, 'lime', 26), T(540, 420, 'precision $\\mkern0mu{= \\dfrac{90}{585} \\approx 15\\%}$', 12.5, 'gold', 26)],
          (g, q) => {
            const { K, C, at, on } = q, s = 4.05, ill = i => i % 100 < 10 && i >= 9000 ? 1 : 0, lit = (x, y, w, h, c) => { g.fillStyle = c; for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) g.fillRect(x + j * s, y + i * s, 2.9, 2.9); }, k = on(0, 1.4); void ill;
            clip(g, 60, 108, 410, 410 * k, () => lit(62, 110, 100, 100, 'rgba(159,179,164,.5)')); const bx = 62 + 90 * s, by = 110 + 90 * s; if (at(2) > 0) fade(g, on(2), () => { g.fillStyle = '#102a22'; g.fillRect(bx, by, 41, 41); lit(bx, by, 10, 10, C.rose); g.strokeStyle = C.rose; g.lineWidth = 2; g.strokeRect(bx - 3, by - 3, 45, 45); });
            if (at(3) > 0) fade(g, on(3), () => { g.fillStyle = '#102a22'; g.fillRect(bx, by, 41, 36.5); lit(bx, by, 10, 9, C.lime); }); if (at(4) > 0) fade(g, on(4, 1), () => { g.fillStyle = '#102a22'; g.fillRect(bx - 33 * s, by - 5 * s, 33 * s - 4, 15 * s); lit(bx - 33 * s, by - 5 * s, 33, 15, C.gold); });
            if (at(7) > 0 && at(9) < 0) fade(g, .8 * on(7), () => { g.fillStyle = 'rgba(10,25,20,.6)'; g.fillRect(60, 250, 408, 90); q.say('healthy, healthy, healthy …', 265, 296, C.ink, 25); });
            if (at(9.8) > 0) fade(g, on(9.8, .4), () => { g.fillStyle = '#11291f'; g.fillRect(56, 104, 418, 422); const u = 8.2; const big = (x, y, w, h, c) => { g.fillStyle = c; for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) g.fillRect(x + j * u, y + i * u, 6, 6); }; if (at(10) > 0) fade(g, on(10), () => { q.say('ill: 100', 66, 124, C.ink, 19, 'left'); big(66, 142, 30, 3, C.lime); big(66, 142 + 3 * u, 10, 1, C.rose); q.say('90 found', 326, 148, C.lime, 20, 'left'); q.say('10 missed', 158, 184, C.rose, 20, 'left'); }); if (at(12) > 0) fade(g, on(12), () => { q.say('flagged: 585', 66, 222, C.ink, 19, 'left'); big(66, 240, 45, 2, C.lime); big(66, 240 + 2 * u, 45, 11, C.gold); q.say('90 ill, 495 healthy', 66, 370, C.gold, 20, 'left'); }); });
          }),
        { k: 'calc', h: 'The spam folder', q: '$2\\%$ of your mail is spam. A filter catches $90\\%$ of the spam, and flags $1\\%$ of the good mail. What share of the spam folder is really spam?', qn: 'Two percent of your mail is spam. A filter catches ninety percent of the spam, and it flags one percent of the good mail. What share of the spam folder is really spam?',
          fig: [cx(750, 145, 190, 'your mail', 'ink'), S(T(750, 200, '$1000$', null, 'ink', 22, 'c'), 0), S({ t: 'line', x1: 720, y1: 170, x2: 665, y2: 226, col: 'dim' }, 0), S({ t: 'line', x1: 780, y1: 170, x2: 840, y2: 226, col: 'dim' }, 0), cx(655, 250, 150, '20 spam', 'rose', 0), cx(845, 250, 150, '980 good', 'lime', 0), S({ t: 'arrow', x1: 655, y1: 275, x2: 655, y2: 330, col: 'rose' }, 1), cx(655, 356, 150, '18 flagged', 'rose', 1), S({ t: 'arrow', x1: 845, y1: 275, x2: 845, y2: 330, col: 'lime' }, 2), cx(845, 356, 150, '9.8 flagged', 'lime', 2), S({ t: 'rect', x: 570, y: 322, w: 362, h: 68, col: 'gold' }, 3), S(T(750, 416, 'the spam folder: $27.8$', null, 'gold', 22, 'c'), 3)],
          steps: [
            { s: 'Take $1000$ mails: $20$ spam, $980$ good', why: 'a number of mails is easier than percentages', n: "Don't juggle percentages. Take a thousand mails. Twenty are spam, and nine hundred and eighty are good." },
            { s: 'Caught: $0.9\\times20 = 18$', why: 'the recall', n: 'Ninety percent of twenty: eighteen go into the folder.' },
            { s: 'Good ones flagged: $0.01\\times980 = 9.8$', why: 'a small share of a big pile', n: 'And one percent of the good ones. That is a big pile, so nearly ten.' },
            { s: 'Precision $= \\dfrac{18}{18+9.8} \\approx 0.65$', why: 'not $0.9$, and not $0.99$', n: "So sixty five percent of the folder is spam. Every third mail in there was meant for you. Look in it now and then." } ] },
        { k: 'tip', more: true, h: 'Too good to be true',
          p: 'In 2021 a group in Cambridge studied $62$ papers that found Covid on chest X-rays. Fit for a hospital: **none**. In some data, all the healthy lungs were children\'s. That is a **leak**.',
          n: "In twenty twenty one, researchers in Cambridge checked sixty two papers that promised to spot Covid on chest X-rays. Not one was fit for a hospital. In some of the data, the healthy pictures were all of children, and the ill ones of adults. So the model had learned to tell a child from an adult. When a score looks too good, look for the leak." },
      ] },

      { t: 'Put it together', sub: 'One bike shop', s: [
        { k: 'xq', ctx: 'A shop hires out bikes. For past days it knows the hours of sun, $x$, and the hires in tens, $y$: $\\bar x = 4$, $\\bar y = 10$, $S_{xy} = 18$, $S_{xx} = 12$.',
          ctxn: 'A shop hires out bikes. For past days it knows the hours of sun, x, and the hires in tens, y. The means are four and ten. S x y is eighteen, and S x x is twelve.',
          parts: [
            { q: 'Find the least squares line, and predict the hires for $6$ hours of sun.', qn: 'Find the least squares line, and predict the hires for six hours of sun.', m: 3, a: ['M1 $w = \\frac{18}{12} = 1.5$', 'A1 $b = 10-1.5\\times4 = 4$', 'A1 $\\hat y = 1.5\\times6+4 = 13$: about $130$ bikes'], an: 'The slope is eighteen over twelve, one and a half. b is ten minus six, four. Six hours give thirteen. And y counts tens, so a hundred and thirty bikes.' },
            { q: 'A friend\'s curve fits every past day exactly, and is far off on new days. Name the problem, and give two cures.', qn: 'A friend has a curve that fits every past day exactly, and is far off on new days. Name the problem, and give two cures.', m: 3, a: ['B1 Overfitting (large variance)', 'B1 More data', 'B1 Less freedom: a simpler curve, or ridge'], an: 'Overfitting. Collect more days, or give the curve less freedom: a simpler one, or a fine on the weights.' },
            { q: 'A model warns when a bike is about to break: $40$ times rightly, $10$ times wrongly. It misses $20$ bikes. Find precision and recall. Which one matters for safety?', qn: 'A model warns when a bike is about to break. It is right forty times, and wrong ten times. It misses twenty bikes. Find precision and recall. Which one matters for safety?', m: 3, a: ['B1 Precision $= \\frac{40}{50} = 0.8$', 'B1 Recall $= \\frac{40}{60} \\approx 0.67$', 'B1 Recall: a missed bike can hurt somebody'], an: 'Precision is forty of the fifty warnings, nought point eight. Recall is forty of the sixty bad bikes, two thirds. For safety, recall. A false alarm costs a look. A missed bike costs an arm.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Model, loss, minimum', '$w = S_{xy}/S_{xx}$, through the middle point', 'A good fit is not a cause', 'Old error low, new error high: overfitting', 'Fit, choose, test: three piles, the last one once', 'Rare yes? Ask for precision and recall'],
          at: [0, .6, 1, 2, 3, 4],
          n: "Choose a model, say how wrong it is, and make that small. A good fit doesn't tell you why. A perfect fit on old data proves nothing. So keep a pile that the model never sees, and open it once. And when yes is rare, ask what it finds, and how often its alarms are true. For Gauss, that pile was the sky." },
      ] },
    ] });
})();
