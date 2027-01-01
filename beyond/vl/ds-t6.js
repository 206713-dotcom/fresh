// Algorithms and data structures, topic 6 — Points in a plane, and questions asked a million times. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what is kept or right lime, the one in question gold, what is thrown away rose, everything else blue or dim.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => step == null ? it : Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .7)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', BOX = 'rgba(10,25,20,.7)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const box = (g, q, x, y, w, h, s, c, full, px) => { g.save(); g.fillStyle = full ? q.K.col(c) : BOX; g.fillRect(x, y, w, h); g.strokeStyle = q.K.col(c); g.lineWidth = 2.4; g.strokeRect(x, y, w, h); g.restore(); if (s != null) q.say(s, x + w / 2, y + h / 2 + 1, full ? INK : q.C.ink, px || h * .46); };
  const poly = (g, pts, fill, stroke, w) => { g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 2.6; g.lineJoin = 'round'; g.stroke(); } g.restore(); };
  const clip = (g, x, y, w, h, f) => { g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip(); f(); g.restore(); };
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const D3 = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  const hull = P => { const s = P.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]), half = L => { const h = []; L.forEach(p => { while (h.length > 1 && D3(h[h.length - 2], h[h.length - 1], p) <= 0) h.pop(); h.push(p); }); h.pop(); return h; }; return s.length < 3 ? s : half(s).concat(half(s.slice().reverse())); };
  const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);

  /* ---------- nine hundred dots, and the band round them ---------- */
  const r1 = rng(2024), CLOUD = Array.from({ length: 900 }, () => [64 + 402 * r1(), 112 + 402 * r1()]), CH = hull(CLOUD), HC = [265, 313];
  const ray = (H, c, a) => { const dx = Math.cos(a), dy = Math.sin(a); let best = 0; H.forEach((p, i) => { const q = H[(i + 1) % H.length], ex = q[0] - p[0], ey = q[1] - p[1], den = dx * ey - dy * ex; if (Math.abs(den) < 1e-9) return; const s = ((p[0] - c[0]) * ey - (p[1] - c[1]) * ex) / den, u = ((p[0] - c[0]) * dy - (p[1] - c[1]) * dx) / den; if (s > 0 && u >= -1e-9 && u <= 1 + 1e-9) best = Math.max(best, s); }); return best; };
  const BAND = Array.from({ length: 361 }, (_, i) => { const a = i / 360 * 2 * Math.PI; return [a, ray(CH, HC, a)]; });
  const far = H => { let b = [0]; H.forEach((p, i) => H.forEach((q, j) => { if (j > i && dist(p, q) > b[0]) b = [dist(p, q), p, q]; })); return b; }, FAR = far(CH);
  const NS = [12, 30, 60, 100, 170, 280, 440, 650, 900], GROW = NS.map(n => hull(CLOUD.slice(0, n)));

  /* ---------- a longer cloud for the turning walls ---------- */
  const r2 = rng(415), LONG = []; while (LONG.length < 130) { const x = 2 * r2() - 1, y = 2 * r2() - 1; if (x * x + y * y < 1) { const a = -.5, X = 205 * x, Y = 118 * y; LONG.push([290 + X * Math.cos(a) - Y * Math.sin(a), 318 + X * Math.sin(a) + Y * Math.cos(a)]); } }
  const LH = hull(LONG), CAL = []; for (let i = 0, b = [0]; i <= 240; i++) { const a = .9 + i / 240 * Math.PI, n = [Math.cos(a), Math.sin(a)], f = p => p[0] * n[0] + p[1] * n[1]; let p = LH[0], q = LH[0]; LH.forEach(z => { if (f(z) > f(p)) p = z; if (f(z) < f(q)) q = z; }); if (dist(p, q) > b[0]) b = [dist(p, q), p, q]; CAL.push({ a, p, q, b }); }

  /* ---------- six dots, A to F ---------- */
  const SIX = { A: [0, 0], B: [1, 3], C: [2, 1], D: [3, 4], E: [4, 0], F: [5, 2] }, GX = x => 90 + 78 * x, GY = y => 480 - 84 * y;

  /* ---------- dots that keep their distance: the nearest two stand on both sides of the cut ---------- */
  const r3 = rng(97), PAIR = [[312, 268], [335, 281]]; while (PAIR.length < 62) { const p = [56 + 530 * r3(), 116 + 396 * r3()]; if (PAIR.every((q, i) => dist(p, q) > 36)) PAIR.push(p); }
  const CUT = 324, near = L => { let b = [1e9]; L.forEach((p, i) => L.forEach((q, j) => { if (j > i && dist(p, q) < b[0]) b = [dist(p, q), p, q]; })); return b; }, NL = near(PAIR.filter(p => p[0] < CUT)), NR = near(PAIR.filter(p => p[0] >= CUT)), DD = Math.min(NL[0], NR[0]), NA = near(PAIR);

  /* ---------- seven lines and a sweep: a crossing is found when two become neighbours ---------- */
  const SEG = [[99, 388, 536, 426, 'gold'], [62, 231, 526, 272, 'blue'], [103, 439, 536, 125, 'rose'], [78, 205, 305, 274, 'violet'], [205, 495, 456, 269, 'lime'], [287, 125, 580, 319, 'green'], [373, 449, 597, 366, 'ink']];
  const sy = (s, x) => s[1] + (s[3] - s[1]) * (x - s[0]) / (s[2] - s[0]), cut = x => SEG.map((s, i) => i).filter(i => SEG[i][0] <= x && SEG[i][2] >= x).sort((a, b) => sy(SEG[b], x) - sy(SEG[a], x));
  const MEET = []; SEG.forEach((a, i) => SEG.forEach((b, j) => { if (j <= i) return; const m = s => (s[3] - s[1]) / (s[2] - s[0]), x = (b[1] - a[1] + m(a) * a[0] - m(b) * b[0]) / (m(a) - m(b)); if (x > Math.max(a[0], b[0]) && x < Math.min(a[2], b[2])) { let f = x; for (let z = 60; z < x; z++) { const o = cut(z), u = o.indexOf(i), v = o.indexOf(j); if (u >= 0 && v >= 0 && Math.abs(u - v) === 1) { f = z; break; } } MEET.push({ i, j, x, y: sy(a, x), f }); } }));

  /* ---------- numbers in a row ---------- */
  const A8 = [3, 1, 4, 1, 5, 9, 2, 6], P8 = A8.reduce((p, v) => p.concat(p[p.length - 1] + v), [0]);
  const low = i => i & -i, FX = i => 42 + 54.5 * (i - 1), FY = i => 282 - 42 * Math.log2(low(i));
  const M8 = [5, 3, 8, 6, 2, 7, 4, 9];

  /* ---------- a k-d tree, and a search in it ---------- */
  const r4 = rng(5), CAFE = []; while (CAFE.length < 64) { const p = [50 + 540 * r4(), 112 + 404 * r4()]; if (CAFE.every(q => dist(p, q) > 30)) CAFE.push(p); }
  const YOU = [351, 293], CUTS = [], LEAF = [];
  (function split(L, R, d) { if (L.length <= 4) { LEAF.push({ L, R }); return; } const a = d % 2, s = L.slice().sort((p, q) => p[a] - q[a]), m = s.length / 2, v = (s[m - 1][a] + s[m][a]) / 2; CUTS.push(a ? { d, x1: R[0], x2: R[2], y1: v, y2: v } : { d, x1: v, x2: v, y1: R[1], y2: R[3] }); const R1 = R.slice(), R2 = R.slice(); R1[a + 2] = v; R2[a] = v; split(s.slice(0, m), R1, d + 1); split(s.slice(m), R2, d + 1); })(CAFE, [44, 106, 596, 522], 0);
  const gapTo = R => Math.hypot(Math.max(R[0] - YOU[0], 0, YOU[0] - R[2]), Math.max(R[1] - YOU[1], 0, YOU[1] - R[3])), HOME = LEAF.find(l => gapTo(l.R) === 0), B0 = HOME.L.slice().sort((a, b) => dist(a, YOU) - dist(b, YOU))[0], RB = dist(B0, YOU), OPEN = LEAF.filter(l => gapTo(l.R) < RB), BN = CAFE.slice().sort((a, b) => dist(a, YOU) - dist(b, YOU))[0];

  const px4 = x => 600 + 42 * x, py4 = y => 400 - 42 * y, grid = (X, Y, a, b, c, d) => [...Array.from({ length: b - a + 1 }, (_, i) => ({ t: 'line', x1: X(a + i), y1: Y(c), x2: X(a + i), y2: Y(d), col: 'rgba(228,238,178,.16)', w: 1 })), ...Array.from({ length: d - c + 1 }, (_, i) => ({ t: 'line', x1: X(a), y1: Y(c + i), x2: X(b), y2: Y(c + i), col: 'rgba(228,238,178,.16)', w: 1 }))];
  const hx = x => 620 + 54 * x, hy = y => 400 - 54 * y;

  BVL.add('ds-t6', {
    title: 'Points in a plane, and questions asked a million times',
    intro: 'A million dots, and a question that would take six days. One sum with three points in it cuts the work to almost nothing, and a few numbers written down once answer a million questions after that.',
    chapters: [
      { t: 'Six days, or a blink', sub: 'Which two are furthest apart?', s: [
        fx('A million dots',
          "Here are a million dots. All right, I've drawn nine hundred. Which two are furthest apart? You could try every pair. That's five hundred thousand million of them. At a million a second, it takes nearly six days. Or put a rubber band round the lot, and let go. In a square, it touches about thirty seven dots out of the million. The two you want are both on it. Six hundred and sixty six pairs. Done.",
          [T(530, 150, 'pairs to try', 4, 'dim', 20), T(530, 192, '$\\approx 5\\times10^{11}$', 4, 'rose', 34), T(530, 240, 'at $10^6$ a second: $5.8$ days', 5, 'ink', 21), T(530, 340, 'dots on the band: about $37$', 7, 'gold', 24), T(530, 410, '$\\dfrac{37\\times36}{2} = 666$ pairs', 9, 'lime', 30)],
          (g, q) => {
            const { K, C, at, on } = q; CLOUD.forEach((p, i) => { if (i < 900 * cl(at(0) / 1.6)) K.dot(g, p[0], p[1], 2.1, 'rgba(228,238,178,.62)'); });
            if (at(3) > 0 && at(6) < .6) { const n = Math.floor(at(3) * 7); for (let i = Math.max(0, n - 5); i <= n; i++) K.line(g, ...CLOUD[i * 37 % 900], ...CLOUD[(i * 211 + 90) % 900], i === n ? C.gold : 'rgba(232,189,98,.35)', i === n ? 3 : 1.6); }
            if (at(6) > 0) { const k = ease((at(6) - .8) / 1.1), P = BAND.map(([a, r]) => { const R = mix(236, r, k); return [HC[0] + R * Math.cos(a), HC[1] + R * Math.sin(a)]; }); clip(g, 20, 96, 490, 444, () => K.poly(g, P, cl(at(6) / .7), C.gold, 4)); }
            if (at(7) > 0) CH.forEach((p, i) => K.dot(g, p[0], p[1], 7 * ease((at(7) - i * .06) / .3), C.gold));
            if (at(8) > 0) { K.line(g, ...FAR[1], mix(FAR[1][0], FAR[2][0], on(8, 1)), mix(FAR[1][1], FAR[2][1], on(8, 1)), C.lime, 4); K.dot(g, ...FAR[1], 9, C.lime); fade(g, on(8, 1), () => K.dot(g, ...FAR[2], 9, C.lime)); }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Tell left from right with one sum, and no angles', 'Find the band round a cloud of dots', 'Find the furthest two, the nearest two, and every crossing', 'Answer "how much between these dates?" at once', 'Choose the right box for a million questions'],
          n: "First dots in a plane, then questions asked a million times. One trick runs through both: find out what you can ignore." },
      ] },

      { t: 'Left or right?', sub: 'The only question a program can ask', s: [
        fx('One sum with three points in it',
          "You walk from a to b. Is c on your left? A program can't look, so it calculates. To b, it's three across and two up. To c, one across and four up. Cross multiply. Three times four, minus two times one. Ten. Plus means left. Now slide c over. It shrinks. Nought: all three are in a line. Minus: c is on your right.",
          [T(600, 150, '$b-a = (3,\\,2)$', 3, 'blue', 25), T(600, 195, '$c-a = (1,\\,4)$', 4, 'gold', 25), T(600, 250, '$D = 3\\times4 - 2\\times1$', 6, 'ink', 27), T(600, 470, '$+$ left, $\\;0$ line, $\\;-$ right', 8, 'dim', 21)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 50 + 82 * x, Y = y => 510 - 72 * y; for (let i = 0; i <= 6; i++) K.line(g, X(i), Y(0), X(i), Y(5.5), 'rgba(228,238,178,.13)', 1); for (let i = 0; i <= 5; i++) K.line(g, X(0), Y(i), X(6), Y(i), 'rgba(228,238,178,.13)', 1);
            const a = [1, 1], b = [4, 3], t1 = at(9), d1 = Math.max(.5, at(9) - at(11)), k = .625 * ease(t1 / d1) + .375 * ease(at(12) / 1.2), c = [mix(2, 4, k), mix(5, 1, k)], D = D3(a, b, c), col = Math.abs(D) < .05 ? C.ink : D > 0 ? C.lime : C.rose;
            if (at(7) > 0) poly(g, [a, b, c].map(p => [X(p[0]), Y(p[1])]), D > 0 ? 'rgba(200,226,120,.16)' : 'rgba(232,130,120,.18)');
            K.line(g, X(a[0] - .9), Y(a[1] - .6), X(6), Y(a[1] + 5 * 2 / 3), C.dim, 1.6, [7, 7]); K.arrow(g, X(1), Y(1), X(4), Y(3), C.blue, 5, on(0, 1), 18);
            fade(g, on(3) * (1 - on(9)), () => { K.line(g, X(1), Y(1), X(4), Y(1), C.blue, 2, [5, 6]); K.line(g, X(4), Y(1), X(4), Y(3), C.blue, 2, [5, 6]); q.say('3', X(2.5), Y(1) + 19, C.blue, 22); q.say('2', X(4) + 17, Y(2), C.blue, 22); });
            fade(g, on(4) * (1 - on(9)), () => { K.line(g, X(1), Y(1), X(1), Y(5), C.gold, 2, [5, 6]); K.line(g, X(1), Y(5), X(2), Y(5), C.gold, 2, [5, 6]); q.say('4', X(1) - 17, Y(3), C.gold, 22); q.say('1', X(1.5), Y(5) - 17, C.gold, 22); K.arrow(g, X(1), Y(1), X(2), Y(5), C.gold, 3, 1, 15); });
            K.dot(g, X(1), Y(1), 8, C.blue); q.say('a', X(1) - 18, Y(1) + 16, C.blue, 25); K.dot(g, X(4), Y(3), 8, C.blue); q.say('b', X(4) + 8, Y(3) - 22, C.blue, 25); fade(g, on(1), () => { K.dot(g, X(c[0]), Y(c[1]), 11, at(8) > 0 ? col : C.gold); q.say('c', X(c[0]) + 22, Y(c[1]) - 10, at(8) > 0 ? col : C.gold, 26); });
            fade(g, on(7), () => { q.say('D = ' + (Math.abs(D) < .05 ? '0' : D % 1 && at(9) > 0 && at(12) < 1.2 ? D.toFixed(1) : D.toFixed(0)).replace('-', '−'), 600, 340, at(8) > 0 ? col : C.ink, 54, 'left'); if (at(8) > 0) q.say(Math.abs(D) < .05 ? 'in a line' : D > 0 ? 'left' : 'right', 600, 400, col, 30, 'left'); });
          }),
        fx('The same number is a size',
          "Ten isn't only a sign. Put both steps in a box, four by six. Twenty four. Cut off two blue triangles, three each. Two violet ones, two each. And two rectangles, two each. Ten is left. Half of it is the triangle a, b, c. One sum, side and size.",
          [T(470, 150, 'box: $4\\times6 = 24$', 2, 'ink', 25), T(470, 205, 'blue: $2\\times3 = 6$', 3, 'blue', 25), T(470, 250, 'violet: $2\\times2 = 4$', 4, 'violet', 25), T(470, 295, 'corners: $2\\times2 = 4$', 5, 'rose', 25), T(470, 362, '$24-6-4-4 = 10 = D$', 6, 'lime', 29), T(470, 430, 'triangle $abc$: $\\;\\frac12|D| = 5$', 7, 'gold', 27)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 130 + 64 * x, Y = y => 504 - 64 * y, pg = (P, c, k, dx, dy) => fade(g, k > 0 ? 1 - .62 * k : 1, () => poly(g, P.map(([x, y]) => [X(x) + dx * 26 * k, Y(y) + dy * 26 * k]), c, 'rgba(10,25,20,.8)', 1.5));
            fade(g, on(1), () => { const k = i => ease(at(i) / .7); pg([[0, 0], [3, 0], [3, 2]], C.blue, k(3), 0, 1 * .3); pg([[1, 4], [1, 6], [4, 6]], C.blue, k(3), 0, -.3); pg([[0, 0], [0, 4], [1, 4]], C.violet, k(4), -1, 0); pg([[3, 2], [4, 2], [4, 6]], C.violet, k(4), 1, 0); pg([[3, 0], [4, 0], [4, 2], [3, 2]], C.rose, k(5), 1, .3); pg([[0, 4], [1, 4], [1, 6], [0, 6]], C.rose, k(5), -1, -.3);
              poly(g, [[0, 0], [3, 2], [4, 6], [1, 4]].map(([x, y]) => [X(x), Y(y)]), at(6) > 0 ? C.lime : 'rgba(228,238,178,.28)', C.ink, 2.5); if (at(7) > 0) fade(g, on(7), () => poly(g, [[0, 0], [3, 2], [1, 4]].map(([x, y]) => [X(x), Y(y)]), C.gold, C.ink, 2.5)); });
            K.arrow(g, X(0), Y(0), X(3), Y(2), C.ink, 4, on(0), 16); K.arrow(g, X(0), Y(0), X(1), Y(4), C.ink, 4, on(.4), 16); fade(g, on(.5), () => { const c = at(7) > 0 ? INK : at(1) > 0 ? C.ink : C.ink; q.say('a', X(0) - 46, Y(0) - 2, C.ink, 25); q.say('b', X(3) - 14, Y(2) - 20, at(6) > 0 ? INK : c, 25); q.say('c', X(1) + 24, Y(4) + 2, at(6) > 0 ? INK : c, 25); });
          }),
        { k: 'calc', h: 'Did you walk into the wall?', q: 'In a game, a wall goes from $P(0,0)$ to $Q(4,2)$. You walk from $A(5,4)$ to $B(6,1)$. Do you hit it?', qn: 'In a game, a wall goes from nought, nought to four, two. You walk from five, four to six, one. Do you hit the wall?',
          fig: [...grid(px4, py4, 0, 7, 0, 5), S({ t: 'line', x1: px4(0), y1: py4(0), x2: px4(7), y2: py4(3.5), col: 'rose', w: 2, dash: [7, 7] }, 1), { t: 'line', x1: px4(0), y1: py4(0), x2: px4(4), y2: py4(2), col: 'gold', w: 8 }, { t: 'arrow', x1: px4(5), y1: py4(4), x2: px4(6), y2: py4(1), col: 'blue', w: 4 }, T(px4(0) - 6, py4(0) + 24, '$P$', null, 'gold', 22), T(px4(4) - 10, py4(2) + 26, '$Q$', null, 'gold', 22), T(px4(5) - 6, py4(4) - 20, '$A$', null, 'blue', 22), T(px4(6) - 2, py4(1) + 22, '$B$', null, 'blue', 22), S({ t: 'line', x1: px4(4.67), y1: py4(5), x2: px4(6.33), y2: py4(0), col: 'lime', w: 2, dash: [7, 7] }, 3)],
          steps: [
            { s: '$P, Q, A$: $\\;4\\times4 - 2\\times5 = 6$', why: '$A$ is on the left of the wall', n: 'Go along the wall, and test A. Four fours, minus two fives. Six, so A is on the left.' },
            { s: '$P, Q, B$: $\\;4\\times1 - 2\\times6 = -8$', why: '$B$ is on the right', n: "Now B. Minus eight, on the right. So you've changed sides. A hit? Not yet. The dashed line goes on for ever. The wall doesn't." },
            { s: '$A, B, P$: $\\;1\\times(-4) - (-3)(-5) = -19$', why: 'now walk along your own path', n: 'Now go along your own path, and test the ends of the wall. P gives minus nineteen.' },
            { s: '$A, B, Q$: $\\;1\\times(-2) - (-3)(-1) = -5$', why: 'both ends of the wall on the same side', n: 'Q gives minus five. Both on the right.' },
            { s: 'No hit. Two lines cross only if **both** pairs split', why: 'four sums, and nothing was divided', n: "So the whole wall is on one side, and you walk past its end. Four sums. Stop after two, and your game has walls that nobody can see." } ] },
        { k: 'q', q: 'You go round a triangle anticlockwise and test one point against each side. You get $18$, $-6$ and $24$. The point is', qn: 'You go round a triangle anticlockwise, and test one point against each side. You get eighteen, minus six, and twenty four. Where is the point?',
          fig: [{ t: 'path', pts: [[650, 420], [920, 420], [720, 170]], close: true, col: 'gold', fill: 'rgba(232,189,98,.1)' }, { t: 'arrow', x1: 720, y1: 438, x2: 840, y2: 438, col: 'dim' }, { t: 'arrow', x1: 878, y1: 335, x2: 798, y2: 235, col: 'dim' }, { t: 'arrow', x1: 674, y1: 250, x2: 642, y2: 365, col: 'dim' }, T(780, 462, '$+18$', null, 'lime', 24, 'c'), T(856, 272, '$-6$', null, 'rose', 24), T(644, 290, '$+24$', null, 'lime', 24, 'r')],
          o: ['inside', 'outside', 'on a side', 'impossible to say'], c: 1, a: 'Outside',
          w: ['Anticlockwise, the inside is always on your left: it needs three plus signs', 'The $-6$ says: to the right of the second side, so out', 'On a side, one of the sums would be $0$', 'You need no coordinates: the three signs are enough'],
          an: "Outside. Going round anticlockwise, the inside is always on your left. So you need three pluses, and one minus throws the point out. On a side, one would be nought." },
        fx('When ten becomes nought',
          "Small numbers are safe. But map coordinates can reach a thousand million, and the products four times ten to the eighteen. A decimal in a computer keeps fifty three binary digits. So out here it can only stand on these ticks, five hundred and twelve apart. Take two products. They differ by five hundred. Now store them. Both jump to the same tick. Subtract: nought. A real left turn is reported as a straight line.",
          [T(480, 148, 'near $4\\times10^{18}$', 1, 'dim', 22, 'c'), T(480, 372, 'really: $\\;D = 500$', 5, 'lime', 29, 'c'), T(480, 440, 'stored: $\\;D = 0$', 8, 'rose', 34, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 480 + 330 * i, y = 270, k = ease((at(7) - .2) / .6), u = mix(-250 / 512, 0, k), v = mix(250 / 512, 0, k); K.line(g, 40, y, 920, y, C.axis, 3); [-1, 0, 1].forEach(i => fade(g, on(3), () => K.line(g, X(i), y - 26, X(i), y + 26, C.ink, 4)));
            fade(g, on(3.5), () => { K.arrow(g, X(0) + 130, y + 52, X(0) + 12, y + 52, C.dim, 2); K.arrow(g, X(0) + 200, y + 52, X(1) - 12, y + 52, C.dim, 2); q.say('512', X(.5), y + 52, C.ink, 23); }); const hop = Math.sin(Math.PI * k) * 46;
            fade(g, on(4), () => { K.dot(g, X(u) - 9 * k, y - hop, 12, C.gold); K.dot(g, X(v) + 9 * k, y - hop, 12, C.blue); });
            fade(g, on(5) * (1 - on(7, .3)), () => { K.line(g, X(u), y - 62, X(v), y - 62, C.lime, 3); K.line(g, X(u), y - 72, X(u), y - 20, C.lime, 2); K.line(g, X(v), y - 72, X(v), y - 20, C.lime, 2); q.say('500', X(0), y - 84, C.lime, 24); });
          }),
        { k: 'tip', warn: true, h: 'Nearly nought is not nought', wrong: 'Work out $D$ in decimals, and check whether it is $0$.',
          p: 'Whole numbers in? Keep them whole: $D$ stays under $8\\times10^{18}$, and $64$ bits hold $9.2\\times10^{18}$. If not, work out the **sign** exactly.',
          n: "So don't use decimals, and then ask whether you got nought. If the coordinates are whole, keep them whole. In two thousand and four, researchers showed that the standard methods can crash for exactly this reason. The ideas were right. The arithmetic wasn't.", strikeAt: 0.6 },
      ] },

      { t: 'The rubber band', sub: 'Convex hulls, and what they are good for', s: [
        fx('Left, keep. Right, drop.',
          "Now build that band. Six dots, sorted from left to right. First the bottom edge. Along it, you only ever turn left. A, B, C turns right. So B isn't on it. Drop B. Add D: a left turn, so keep it. Add E. C, D, E turns right. Drop D. Look back once more: A, C, E turns right too. Drop C. Add F. Left. That's the bottom. Come back along the top in the same way.",
          [T(570, 175, '$A\\,B\\,C$: $\\;-5$, right: drop $B$', 4, 'rose', 21), T(570, 222, '$A\\,C\\,D$: $\\;+5$, left: keep', 7, 'lime', 21), T(570, 269, '$C\\,D\\,E$: $\\;-7$, right: drop $D$', 9, 'rose', 21), T(570, 316, '$A\\,C\\,E$: $\\;-4$, right: drop $C$', 11, 'rose', 21), T(570, 363, '$A\\,E\\,F$: $\\;+8$, left: keep', 13.5, 'lime', 21), T(570, 440, 'hull: $A\\,E\\,F\\,D\\,B$', 16, 'gold', 28)],
          (g, q) => {
            const { K, C, at, on } = q, P = k => [GX(SIX[k][0]), GY(SIX[k][1])], ST = [[2.2, 'AB'], [4, 'ABC'], [5.4, 'AC'], [7, 'ACD'], [8, 'ACDE'], [10, 'ACE'], [12, 'AE'], [13, 'AEF']]; for (let i = 0; i <= 5; i++) K.line(g, GX(i), GY(0), GX(i), GY(4.3), 'rgba(228,238,178,.13)', 1); for (let i = 0; i <= 4; i++) K.line(g, GX(0), GY(i), GX(5), GY(i), 'rgba(228,238,178,.13)', 1);
            let n = -1; ST.forEach(([t], i) => { if (at(t) > 0) n = i; }); const bad = at(4) > 0 && at(5.4) < 0 ? 'ABC' : at(9) > 0 && at(10) < 0 ? 'CDE' : at(11) > 0 && at(12) < 0 ? 'ACE' : '';
            if (n >= 0) { const w = ST[n][1], last = ease(at(ST[n][0]) / .5); for (let i = 1; i < w.length; i++) { const a = P(w[i - 1]), b = P(w[i]), k = i === w.length - 1 ? last : 1, r = bad.includes(w[i - 1] + w[i]) || bad && bad.includes(w[i - 1]) && bad.includes(w[i]); K.line(g, a[0], a[1], mix(a[0], b[0], k), mix(a[1], b[1], k), r ? C.rose : C.lime, 5); } }
            if (at(16) > 0) { K.poly(g, 'FDBA'.split('').map(P), at(16) / 1.6, C.gold, 5); if (at(16) > 1.6) poly(g, 'AEFDB'.split('').map(P), 'rgba(232,189,98,.13)'); }
            Object.keys(SIX).forEach((k, i) => { const [x, y] = P(k), gone = k === 'C' && at(12) > 0 || k === 'B' && at(5.4) > 0 && at(16) < .8 || k === 'D' && at(10) > 0 && at(16) < .4; fade(g, on(1 + .1 * i, .3), () => { K.dot(g, x, y, 9, gone ? C.dim : C.ink); q.say(k, x + (k === 'F' ? 24 : k === 'A' ? -22 : k === 'C' ? 24 : 0), y + (k === 'F' || k === 'A' ? 2 : k === 'C' ? 8 : 'BD'.includes(k) ? -25 : k === 'E' ? 26 : -24), gone ? C.dim : C.gold, 26); }); });
          }),
        fx('How many corners?',
          "Was that much work? Each dot goes on once, and comes off at most once. So apart from the sorting, it's nothing. And how many are corners? Throw in more and watch. Ten times the dots, and only six more corners. In a square it grows like the logarithm. A million gives about thirty seven, and a thousand million fifty five. A round cloud has more: there it grows like the cube root.",
          [{ t: 'graph', x: 590, y: 150, w: 310, h: 290, xr: [1, 9], yr: [0, 60], fns: [{ f: '8/3*ln(10)*x', col: 'gold' }], xt: [[3, ''], [6, ''], [9, '']], yt: [[20, ''], [40, ''], [60, '']], grid: true, at: 5 }, ...[[3, '$10^3$'], [6, '$10^6$'], [9, '$10^9$']].map(([v, w]) => T(590 + 310 * (v - 1) / 8, 462, w, 5, 'dim', 18, 'c')), ...[20, 40, 60].map(v => T(580, 440 - 290 * v / 60, String(v), 5, 'dim', 18, 'r')), T(745, 492, 'dots in the square', 5, 'dim', 19, 'c'), T(600, 124, 'corners', 5, 'dim', 19, 'c'), T(640, 170, '$\\frac83\\ln n$', 6, 'gold', 26)],
          (g, q) => {
            const { K, C, at, on } = q, d = Math.max(1, at(4) - at(7)), k = cl(at(4) / d) * (NS.length - .01), i = Math.min(NS.length - 1, Math.floor(k)), n = at(4) < 0 ? 12 : NS[i], H = GROW[at(4) < 0 ? 0 : i];
            fade(g, on(0), () => { K.line(g, 62, 110, 468, 110, C.axis, 1.4); K.line(g, 62, 516, 468, 516, C.axis, 1.4); K.line(g, 62, 110, 62, 516, C.axis, 1.4); K.line(g, 468, 110, 468, 516, C.axis, 1.4); CLOUD.slice(0, n).forEach(p => K.dot(g, p[0], p[1], 2.4, 'rgba(228,238,178,.66)')); poly(g, H, null, C.gold, 3.6); H.forEach(p => K.dot(g, p[0], p[1], 6.5, C.gold)); });
            fade(g, on(4), () => { g.fillStyle = 'rgba(10,25,20,.88)'; g.fillRect(150, 285, 230, 58); q.say(n + ' dots, ' + H.length + ' corners', 265, 315, C.ink, 24); });
            if (at(7) > 0) { const X = v => 590 + 310 * (v - 1) / 8, Y = v => 440 - 290 * v / 60; fade(g, on(7), () => { K.dot(g, X(6), Y(36.84), 9, C.lime); q.say('37', X(6) + 8, Y(36.84) + 26, C.lime, 25, 'left'); }); fade(g, on(7.6), () => { K.dot(g, X(9), Y(55.26), 9, C.lime); q.say('55', X(9) - 8, Y(55.26) + 30, C.lime, 25, 'right'); }); }
          }),
        fx('Two walls, turning',
          "Why must the furthest two be corners? Stand anywhere else in the band. You can step further away, until you're in a corner. So squeeze the band between two walls, and turn them. Each wall leans on one corner. Turn a little, and it tips onto the next. After half a turn, every pair that could win has had its go. Keep the longest. A million dots, and a few dozen looks.",
          [T(625, 160, 'between the walls now', 3, 'dim', 20), T(625, 300, 'longest so far', 7, 'dim', 20), T(625, 450, 'rotating callipers', 7, 'gold', 24)],
          (g, q) => {
            const { K, C, at, on } = q, d = Math.max(2, at(3.4) - at(7.6)), i = Math.round(240 * cl(at(3.4) / d)), c = CAL[i], n = [Math.cos(c.a), Math.sin(c.a)], u = [-n[1], n[0]];
            fade(g, on(0), () => { poly(g, LH, 'rgba(232,189,98,.09)', C.gold, 3.4); LONG.forEach(p => K.dot(g, p[0], p[1], 2.8, 'rgba(228,238,178,.6)')); LH.forEach(p => K.dot(g, p[0], p[1], 5.5, C.gold)); });
            if (at(1) > 0 && at(3) < 0) { const k = ease((at(2) - .2) / 1.4), o = LH[2], a = [300, 300], L = dist(a, o), e = [(a[0] - o[0]) / L, (a[1] - o[1]) / L], r = ray(LH, a, Math.atan2(e[1], e[0])), p = [a[0] + e[0] * r * k, a[1] + e[1] * r * k]; K.line(g, ...o, ...p, C.lime, 3); K.dot(g, ...o, 9, C.lime); K.dot(g, ...p, 9, C.lime); }
            fade(g, on(3), () => clip(g, 30, 100, 560, 432, () => { [c.p, c.q].forEach(p => K.line(g, p[0] - u[0] * 400, p[1] - u[1] * 400, p[0] + u[0] * 400, p[1] + u[1] * 400, C.blue, 5)); K.line(g, ...c.p, ...c.q, C.ink, 2.4, [6, 6]); if (at(7) > 0) K.line(g, ...c.b[1], ...c.b[2], C.lime, 5); [c.p, c.q].forEach(p => K.dot(g, p[0], p[1], 10, C.blue)); }));
            fade(g, on(3), () => q.say((dist(c.p, c.q) / 40).toFixed(1), 625, 208, C.blue, 46, 'left')); fade(g, on(7), () => q.say((c.b[0] / 40).toFixed(1), 625, 348, C.lime, 46, 'left'));
          }),
        { k: 'calc', h: 'A field and its longest line', q: 'A field has the corners $(0,0), (4,0), (5,2), (3,4), (1,3)$, in hundreds of metres, going round anticlockwise. Find its area, and the length of the longest straight line in it.', qn: 'Here is a field with five corners, in hundreds of metres. Find its area, and the longest straight line in it.',
          fig: [...grid(hx, hy, 0, 5, 0, 4), { t: 'path', pts: [[0, 0], [4, 0], [5, 2], [3, 4], [1, 3]].map(([x, y]) => [hx(x), hy(y)]), close: true, col: 'gold', fill: 'rgba(232,189,98,.12)', w: 4 }, ...[[0, 0, -4, 24], [4, 0, 0, 24], [5, 2, 16, -20], [3, 4, 0, -22], [1, 3, -18, -20]].map(([x, y, a, b]) => T(hx(x) + a, hy(y) + b, `$(${x},${y})$`, null, 'ink', 18, 'c')), S({ t: 'line', x1: hx(0), y1: hy(0), x2: hx(3), y2: hy(4), col: 'rose', w: 2.6, dash: [7, 6] }, 2), S({ t: 'line', x1: hx(0), y1: hy(0), x2: hx(5), y2: hy(2), col: 'lime', w: 4 }, 3)],
          steps: [
            { s: '$x_1y_2 - x_2y_1$ for each side: $\\;0,\\; 8,\\; 14,\\; 5,\\; 0$', why: 'for $(5,2), (3,4)$: $5\\times4 - 3\\times2 = 14$', n: 'For each side, cross multiply its two ends. Five fours, minus three twos, is fourteen. Sides that touch nought, nought give nothing.' },
            { s: '$2A = 27$, so $A = 13.5$', why: '$13.5\\times100^2 = 135\\,000$ m$^2$', n: 'Add them up: twenty seven. Halve it: thirteen and a half squares.' },
            { s: 'To $(3,4)$: $\\;3^2+4^2 = 25$', why: 'compare squares, and take no roots yet', n: "The longest line goes between two corners. Three, four, five: everybody's favourite. Squared, twenty five." },
            { s: 'To $(5,2)$: $\\;5^2+2^2 = 29$. All others are smaller', why: 'the next best are $18$ and $17$', n: 'But to five, two, it is twenty nine.' },
            { s: 'Longest: $\\sqrt{29}\\times100 \\approx 539$ m', why: 'one root, at the very end', n: 'So root twenty nine, times a hundred: five hundred and thirty nine metres. The pretty answer was forty metres short.' } ] },
      ] },

      { t: 'The nearest two', sub: 'Cut, then look only near the cut', s: [
        fx('Cut the cloud in half',
          "Now, which two are nearest? The band is no help. They could be anywhere. So cut the cloud in half. Find the nearest two on the left. And on the right. Each half does it by cutting itself again. Call the better one d. Is that the answer? Only if no pair reaches across. Such a pair must stand within d of the cut. So look in this strip. And there it is.",
          [T(640, 160, 'every pair: $\\;n^2/2$', 1, 'rose', 23), T(640, 215, 'cut in half: $\\;n\\log_2 n$', 3, 'lime', 23), T(640, 310, '$d$: the best so far', 7, 'gold', 25), T(640, 365, 'strip: $2d$ wide', 11, 'blue', 25), T(640, 450, 'nearer than $d$', 12, 'lime', 25)],
          (g, q) => {
            const { K, C, at, on } = q; fade(g, on(11), () => { g.fillStyle = 'rgba(120,180,230,.24)'; g.fillRect(CUT - DD, 106, 2 * DD, 420); }); if (at(3) > 0) K.line(g, CUT, 106, CUT, mix(106, 526, on(3)), C.ink, 3, [9, 8]);
            if (at(6) > 0 && at(7) < .6) { const k = on(6), h = (CUT - 50) / 2; [[50 + h, 0], [CUT + 134, 0]].forEach(([x]) => K.line(g, x, 106, x, mix(106, 526, k), C.dim, 1.8, [5, 8])); K.line(g, 50, 316, mix(50, 592, k), 316, C.dim, 1.8, [5, 8]); }
            PAIR.forEach((p, i) => fade(g, on(.012 * i, .3), () => K.dot(g, p[0], p[1], 5.5, at(11) > 0 && Math.abs(p[0] - CUT) > DD ? 'rgba(159,179,164,.5)' : C.ink)));
            const pr = (N, k, c) => fade(g, k, () => { K.line(g, ...N[1], ...N[2], c, 5); K.dot(g, ...N[1], 8, c); K.dot(g, ...N[2], 8, c); }); pr(NL, on(4), NL[0] === DD || at(7) < 0 ? C.gold : C.dim); pr(NR, on(5), NR[0] === DD || at(7) < 0 ? C.gold : C.dim); if (at(12) > 0) { pr(NA, on(12), C.lime); K.lens; g.save(); g.strokeStyle = C.lime; g.lineWidth = 3; g.globalAlpha *= on(12); g.beginPath(); g.arc((NA[1][0] + NA[2][0]) / 2, (NA[1][1] + NA[2][1]) / 2, 32, 0, 7); g.stroke(); g.restore(); }
          }),
        fx('At most eight',
          "But what if every dot is in the strip? Then go up it, from the bottom. Take one dot. Anything above it that's nearer than d is in this box, two d by d. Cut it into eight squares. Two dots in one square would be closer than d. But on one side, nothing is that close. So each square holds one at most. Eight to check, even in a crowd of a million.",
          [T(560, 150, 'one square: side $\\;d/2$', 4, 'blue', 24), T(560, 410, 'diagonal: $\\;\\dfrac{d}{\\sqrt2} \\approx 0.71\\,d$', 5, 'rose', 26), T(560, 470, 'at most $8$ dots', 8, 'lime', 27)],
          (g, q) => {
            const { K, C, at, on } = q, d = 170, x0 = 80, cx = x0 + d, L = [[130, 498], [310, 470], [205, 400], [392, 380], [105, 345], [285, 312], [190, 262], [375, 252], [120, 190], [290, 168], [205, 128]], i = at(1) < 0 ? -1 : at(2) < 0 ? Math.min(4, Math.floor(at(1) / .45)) : 1, p = i < 0 ? null : L[i];
            g.fillStyle = 'rgba(120,180,230,.13)'; g.fillRect(x0, 104, 2 * d, 430); K.line(g, cx, 104, cx, 534, C.ink, 3, [9, 8]);
            if (p && at(2) < 0) fade(g, .8, () => { g.save(); g.strokeStyle = C.gold; g.lineWidth = 2; g.setLineDash([6, 6]); g.strokeRect(x0, p[1] - d, 2 * d, d); g.restore(); });
            if (at(3) > 0) { const y = L[1][1], s = d / 2; fade(g, on(3), () => { g.fillStyle = 'rgba(232,189,98,.13)'; g.fillRect(x0, y - d, 2 * d, d); g.strokeStyle = C.gold; g.lineWidth = 4; g.strokeRect(x0, y - d, 2 * d, d); K.arrow(g, x0 + 2 * d + 22, y - 60, x0 + 2 * d + 22, y, C.gold, 2); K.arrow(g, x0 + 2 * d + 22, y - 110, x0 + 2 * d + 22, y - d, C.gold, 2); q.say('d', x0 + 2 * d + 22, y - d / 2, C.gold, 26); }); fade(g, on(4), () => { for (let j = 1; j < 4; j++) if (j !== 2) K.line(g, x0 + j * s, y - d, x0 + j * s, y, C.gold, 2.4); K.line(g, x0, y - s, x0 + 2 * d, y - s, C.gold, 2.4); }); if (at(7) > 0) [[205, 400], [392, 380], [105, 345], [285, 312]].forEach(([x, z], j) => fade(g, on(7 + .2 * j, .3), () => { const X = x0 + Math.floor((x - x0) / s) * s, Y = y - d + Math.floor((z - y + d) / s) * s; g.fillStyle = 'rgba(200,226,120,.3)'; g.fillRect(X + 2, Y + 2, s - 4, s - 4); })); }
            L.forEach(([x, y], j) => K.dot(g, x, y, j === i ? 11 : 7, j === i ? C.gold : C.ink));
            fade(g, on(4.3), () => { box(g, q, 580, 190, 150, 150, null, 'blue'); q.say('d/2', 655, 360, C.blue, 21); q.say('d/2', 758, 265, C.blue, 21); }); if (at(5) > 0) { const k = on(5, .9); K.line(g, 584, 336, mix(584, 726, k), mix(336, 194, k), C.rose, 4); K.dot(g, 584, 336, 9, C.rose); fade(g, k, () => K.dot(g, 726, 194, 9, C.rose)); }
          }),
        { k: 'q', q: 'You have $2000$ dots. Trying every pair takes $2$ million distances. Roughly how many steps does the halving method need?', qn: 'You have two thousand dots. Trying every pair takes two million distances. Roughly how many steps does the halving method need?',
          o: ['$2000$', '$22\\,000$', '$200\\,000$', '$1\\,000\\,000$'], c: 1, a: 'About $22\\,000$',
          w: ['$n\\log_2 n = 2000\\times11$: eleven rounds of halving, and every round looks at each dot', '$2000$ would be a single round', '$1\\,000\\,000$ cuts once and then tries every pair in both halves', 'Ninety times fewer, and the gap grows with $n$'],
          an: "About twenty two thousand. You can halve two thousand eleven times, and each round looks at every dot. If you said a million, you cut once, and then tried every pair. The halves must be cut too, all the way down." },
        fx('Sweep, and keep a short list',
          "Now, which of these lines cross? A thousand of them make half a million pairs. So let a line sweep across. It remembers only what it's cutting now, in order. Before two can cross, they must be neighbours in that list. So test two only when that happens. Each gold ring is a crossing found in advance. The picture has become a short list that changes.",
          [T(660, 128, 'the list now', 2.3, 'dim', 20), T(480, 522, '$n = 1000$ lines, $k = 3000$ crossings: $\\;(n+k)\\log_2 n \\approx 40\\,000$ steps', 7, 'lime', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, d = Math.max(3, at(2.3) - at(7)), x = mix(56, 552, cl(at(2.3) / d)), run = at(2.3) > 0, L = run ? cut(x) : []; SEG.forEach((s, i) => { const o = on(.06 * i), e = [mix(s[0], s[2], o), mix(s[1], s[3], o)]; K.line(g, s[0], s[1] - 10, e[0], e[1] - 10, K.col(s[4]), run && !L.includes(i) ? 2.2 : 5); });
            if (run) K.line(g, x, 104, x, 498, C.ink, 3); if (run) { L.forEach((i, j) => { K.dot(g, x, sy(SEG[i], x) - 10, 7, K.col(SEG[i][4])); g.fillStyle = K.col(SEG[i][4]); g.fillRect(660, 440 - 44 * j, 150, 28); }); }
            if (at(6) > 0 || run) MEET.forEach(m => { if (x < m.f) return; const k = ease((x - m.f) / 12); g.save(); g.globalAlpha *= k; g.strokeStyle = C.gold; g.lineWidth = 3.4; g.beginPath(); g.arc(m.x, m.y - 10, 14, 0, 7); g.stroke(); g.restore(); if (x > m.x) K.dot(g, m.x, m.y - 10, 7, C.gold); });
          }),
      ] },

      { t: 'A million questions', sub: 'Work once, answer for ever', s: [
        fx('Running totals',
          "Now the questions. A shop has four hundred million sales, and the boss wants the total between two dates. Then between two others. Don't add them up each time. Go through once, and write down the running total. Three, four, eight, and so on. Now, days three to six. Take the total up to six: twenty three. Take off the total up to two: four. Nineteen. One subtraction, for four days or four years.",
          [T(480, 490, '$a_3+\\dots+a_6 = P_6-P_2 = 23-4 = 19$', 9, 'gold', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 142 + 88 * (i - 1), n = at(4) > 0 ? at(4) / .62 : -1; fade(g, on(1), () => { q.say('day', 92, 132, C.dim, 20); q.say('sales', 92, 180, C.ink, 20); A8.forEach((v, i) => { q.say(String(i + 1), X(i + 1) + 38, 132, C.dim, 20); const r = at(6) > 0 && i > 1 && i < 6; box(g, q, X(i + 1), 152, 76, 56, String(v), r ? 'gold' : 'blue', r, 29); }); });
            fade(g, on(4), () => q.say('total', 92, 420, C.lime, 20)); for (let i = 1; i <= 8; i++) { const k = ease((n - i + 1) / .8); if (k <= 0) continue; const hot = i === 6 && at(7) > 0, cut = i === 2 && at(8) > 0, h = P8[i] * 4.6; fade(g, k, () => { g.fillStyle = hot ? C.gold : cut ? C.rose : 'rgba(200,226,120,.42)'; g.fillRect(X(i), 395 - h * k, 76, h * k); if (i === 6 && at(8) > 0) { g.fillStyle = C.rose; g.globalAlpha *= .9 * on(8); g.fillRect(X(6), 395 - 4.6 * 4, 76, 4.6 * 4); } }); fade(g, k, () => q.say(String(P8[i]), X(i) + 38, 422, hot ? C.gold : cut ? C.rose : C.lime, 29)); }
          }),
        fx('The same trick on a picture',
          "It works on a picture, too. For each square, store the total of everything above it and to its left. You want this gold block. Take the big total that ends at its corner. Take off what's above. Take off what's on the left. But now this corner has gone twice. So put it back. Four look ups, for any size. That's how a picture can be blurred as fast with a big brush as with a small one.",
          [T(600, 165, 'all, to the corner', 3, 'lime', 23), T(600, 215, '$-$ above', 4, 'rose', 25), T(600, 265, '$-$ on the left', 5, 'rose', 25), T(600, 315, '$+$ the corner', 7, 'blue', 25), T(600, 420, '$4$ look-ups', 8, 'gold', 29)],
          (g, q) => {
            const { K, C, at, on } = q, s = 42, x0 = 50, y0 = 112, r0 = 3, c0 = 4, r1 = 7, c1 = 10, v = (i, j) => 30 + 42 * Math.abs(Math.sin(i * .55 + .4) * Math.cos(j * .42 - .5)) + 7 * ((i * 7 + j * 13) % 5) / 5; for (let i = 0; i < 10; i++) for (let j = 0; j < 12; j++) { g.fillStyle = `hsl(165,22%,${v(i, j)}%)`; g.globalAlpha = on(.05); g.fillRect(x0 + j * s, y0 + i * s, s - 1.5, s - 1.5); } g.globalAlpha = 1;
            const R = (a, b, c, d, f, k, sl) => fade(g, k, () => { const X = x0 + b * s, Y = y0 + a * s, W = (d - b) * s, H = (c - a) * s; g.fillStyle = f; g.fillRect(X, Y, W, H); if (sl) clip(g, X, Y, W, H, () => { for (let z = -H; z < W; z += 16) K.line(g, X + z + (sl < 0 ? H : 0), Y, X + z + (sl < 0 ? 0 : H), Y + H, C.rose, 2.6); }); });
            if (at(1) > 0 && at(2) < .3) { const f = (at(1) / 3) % 1, i = 2 + Math.floor(7 * f), j = 3 + Math.floor(8 * f); R(0, 0, i, j, 'rgba(200,226,120,.38)', 1); box(g, q, x0 + (j - 1) * s, y0 + (i - 1) * s, s - 1.5, s - 1.5, null, 'lime'); }
            R(0, 0, r1, c1, 'rgba(200,226,120,.42)', on(3)); R(0, 0, r0, c1, 'rgba(10,25,20,.45)', on(4), 1); R(0, 0, r1, c0, 'rgba(10,25,20,.45)', on(5), -1); if (at(7) > 0) { R(0, 0, r0, c0, 'rgba(110,170,225,.95)', on(7)); } fade(g, on(6) * (1 - on(7)), () => box(g, q, x0, y0, c0 * s, r0 * s, 'twice', 'rose', false, 26));
            fade(g, on(2), () => { g.strokeStyle = C.gold; g.lineWidth = 5; g.strokeRect(x0 + c0 * s, y0 + r0 * s, (c1 - c0) * s, (r1 - r0) * s); });
          }),
        { k: 'q', q: 'The table shows totals, each for everything above and to the left, its own square included. What is the sum of the numbers in rows $2$ and $3$, columns $2$ to $4$?', qn: 'The table shows such totals. What is the sum of the numbers in rows two and three, columns two to four?',
          fig: [...[1, 2, 3, 4].flatMap(i => [T(643 + 66 * (i - 1) + 3, 142, String(i), null, 'dim', 19, 'c'), T(596, 193 + 66 * (i - 1), String(i), null, 'dim', 19, 'c')]), { t: 'cells', x: 613, y: 160, cell: 66, rows: [[2, 3, 6, 6], [3, 8, 13, 18], [6, 13, 24, 30], [6, 18, 30, 38]], px: 27 }, { t: 'hl', x: 679, y: 226, w: 198, h: 132 }],
          o: ['$7$', '$16$', '$18$', '$20$'], c: 3, a: '$30-6-6+2 = 20$',
          w: ['Take $30$. Above: row $1$, $6$. Left: column $1$, $6$. The corner, $2$, goes back', '$18$ forgets to put the corner back, and $16$ takes it off a third time', '$7 = 30-18-13+8$ takes off row $2$ and column $2$, and you wanted to keep those'],
          an: "Twenty. Thirty, take off six above, take off six on the left, and put back two. Eighteen forgets to put it back. And seven takes off row two and column two, which you wanted to keep." },
        fx('Boxes that hold a part',
          "But now change one sale. Every total after it is wrong. So let each box hold only part of the sum. Which part? Write its number in binary, and take the lowest one. Twelve is one, one, nought, nought. Its lowest one is worth four, so box twelve holds four days. Now the total up to thirteen. Take box thirteen, then box twelve, then box eight. Each step rubs out a one. And a change at five climbs the other way, through six, eight and sixteen.",
          [T(480, 408, '$12 = 1100_2$: lowest one $= 4$', 4, 'gold', 25, 'c'), T(480, 454, '$1101_2 \\to 1100_2 \\to 1000_2 \\to 0$', 7, 'lime', 27, 'c'), T(480, 498, 'change $5$: $\\;5 \\to 6 \\to 8 \\to 16$', 10, 'rose', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, seq = [[13, 8], [12, 8.35], [8, 8.7]], up = [[5, 10], [6, 10.35], [8, 10.6], [16, 10.8]]; for (let i = 1; i <= 16; i++) { fade(g, on(0), () => { const bad = at(1) > 0 && at(2) < 0 && i >= 5; box(g, q, FX(i), 320, 48, 36, String(i), bad ? 'rose' : 'dim', bad && at(1) > .08 * (i - 5), 20); }); const k = ease((at(2) - .06 * i) / .5); if (k <= 0) continue; const l = low(i), x = FX(i - l + 1), w = 54.5 * l - 6.5, qh = seq.find(e => e[0] === i && at(e[1]) > 0) && at(10) < 0, uh = up.find(e => e[0] === i && at(e[1]) > 0), g12 = i === 12 && at(5) > 0 && at(7) < 0; fade(g, k, () => box(g, q, x + (1 - k) * (w - 48), FY(i) - 8, mix(48, w, k), 33, String(i), qh ? 'lime' : uh ? 'rose' : g12 ? 'gold' : 'blue', !!(qh || uh || g12), 19)); }
            if (at(10) < 0 && at(7) > 0) { const e = FX(13) + 52; K.line(g, FX(1), 370, e, 370, C.lime, 4); K.line(g, e, 362, e, 378, C.lime, 4); K.line(g, FX(1), 362, FX(1), 378, C.lime, 4); }
          }),
        { k: 'q', q: 'In the same tree, how many boxes do you need for the total up to $11$?', qn: 'In the same tree, how many boxes do you need for the total up to eleven?',
          fig: Array.from({ length: 12 }, (_, i) => i + 1).flatMap(i => { const l = low(i), x = 580 + 29 * (i - l), y = 330 - 46 * Math.log2(l), w = 29 * l - 4; return [{ t: 'rect', x, y, w, h: 34, col: 'blue' }, T(x + w / 2, y + 17, String(i), null, 'ink', 17, 'c')]; }),
          o: ['$1$', '$3$', '$4$', '$11$'], c: 1, a: '$3$: boxes $11$, $10$ and $8$',
          w: ['$11 = 8+2+1 = 1011_2$: three ones, so three boxes', '$1011_2 \\to 1010_2 \\to 1000_2 \\to 0$', '$4$ counts all the digits, and the nought costs nothing', 'For a million numbers it is never more than $20$'],
          an: "Three. Eleven is eight plus two plus one. So box eleven, then ten, then eight. Count the ones, not the digits. For a million numbers, it's never more than twenty. It's called a Fenwick tree." },
        fx('When you cannot undo it',
          "Now ask for the smallest, not the sum. Taking away doesn't work. Once you've mixed in a one, you can't get it out again. So don't undo. Build up. Take them in pairs, and keep the smaller. Pair those up, and again, to the top. Days two to seven? One box, two bigger ones, one box. Two. For a million numbers, at most forty boxes. It's called a segment tree.",
          [T(480, 512, 'days $2$ to $7$: $\\;\\min(3,\\,6,\\,2,\\,4) = 2$', 9, 'lime', 27, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 115 + 98 * i, lev = [[4.2, 404], [5, 318], [6, 232], [6.5, 146]], hit = { '0:1': 1, '1:1': 1, '1:2': 1, '0:6': 1 }; let row = M8; const N = [M8]; for (let l = 1; l < 4; l++) { row = Array.from({ length: row.length / 2 }, (_, i) => Math.min(row[2 * i], row[2 * i + 1])); N.push(row); }
            for (let l = 3; l > 0; l--) N[l].forEach((v, i) => { const w = 2 ** l, x = 98 * (i * w + (w - 1) / 2) + 115, k = on(lev[l][0]); [0, 1].forEach(z => { const w2 = w / 2, x2 = 98 * ((2 * i + z) * w2 + (w2 - 1) / 2) + 115; fade(g, k, () => K.line(g, x, lev[l][1] + 22, x2, lev[l - 1][1] - 24, C.dim, 2.4)); }); });
            N.forEach((R, l) => R.forEach((v, i) => { const w = 2 ** l, x = 98 * (i * w + (w - 1) / 2) + 115, h = hit[l + ':' + i] && at(8) > 0, bw = 58 + 26 * l; fade(g, l ? on(lev[l][0]) : on(.05 * i), () => box(g, q, x - bw / 2, lev[l][1] - 23, bw, 46, String(v), h ? 'lime' : l ? 'gold' : 'blue', !!h, 27)); })); M8.forEach((_, i) => fade(g, on(0), () => q.say(String(i + 1), X(i), 446, at(7) > 0 && i > 0 && i < 7 ? C.lime : C.dim, 20))); if (at(7) > 0) K.line(g, X(1) - 36, 468, mix(X(1) - 36, X(6) + 36, on(7)), 468, C.lime, 4);
          }),
        { k: 'tbl', h: 'Which box for which job?', rows: [['', 'one question', 'one change', 'good for'], ['Running totals', '$1$ subtraction', 'up to $n$', 'sums that never change'], ['Fenwick tree', '$\\log_2 n$', '$\\log_2 n$', 'sums that change'], ['Segment tree', '$2\\log_2 n$', '$\\log_2 n$', 'smallest, largest, and sums'], ['Sparse table', '$2$ look-ups', 'rebuild', 'smallest, never changing, much memory'], ['Blocks of $\\sqrt n$', 'about $\\sqrt n$', '', 'all questions known beforehand']],
          n: "So which one? Ask four things. How many questions? How many changes? Can you undo it? And may you see all the questions first, and put them in a handy order?" },
      ] },

      { t: 'Where is the nearest?', sub: 'Questions about places', s: [
        fx('Cut the map, and forget most of it',
          "Last question. Where's the nearest cafe? Cut the map in two, half the cafes on each side. Cut each half the other way. And so on, down to a few in each box. You're here. Find the nearest in your own box. Draw a circle through it. Anything nearer must be inside. So any box that the circle doesn't touch is out. Check the few that are left, and you have it.",
          [T(640, 170, 'boxes: $' + LEAF.length + '$', 4, 'dim', 24), T(640, 300, 'boxes to open: $' + OPEN.length + '$', 9, 'lime', 28), T(640, 360, 'a million cafes:', 10, 'dim', 22), T(640, 396, 'a few dozen steps', 10, 'ink', 24)],
          (g, q) => {
            const { K, C, at, on } = q, W = [2, 3, 4, 4.5]; if (at(9) > 0) LEAF.forEach(l => { const o = OPEN.includes(l), R = l.R; fade(g, on(9), () => { g.fillStyle = o ? 'rgba(200,226,120,.17)' : 'rgba(5,14,11,.62)'; g.fillRect(R[0], R[1], R[2] - R[0], R[3] - R[1]); }); });
            g.strokeStyle = C.axis; g.lineWidth = 2; g.strokeRect(44, 106, 552, 416); CUTS.forEach(c => { const k = on(W[c.d]); if (k > 0) K.line(g, c.x1, c.y1, mix(c.x1, c.x2, k), mix(c.y1, c.y2, k), [C.gold, C.blue, C.violet, C.dim][c.d], [5, 4, 3, 2.4][c.d]); });
            CAFE.forEach((p, i) => fade(g, on(.01 * i, .3) * (at(9) > 0 && !OPEN.some(l => l.L.includes(p)) ? .35 : 1), () => K.dot(g, p[0], p[1], 5, C.ink)));
            if (at(6) > 0) { const k = on(6.3), b = at(10) > .5 ? BN : B0; if (at(7) > 0) { g.save(); g.strokeStyle = C.lime; g.lineWidth = 3.4; g.fillStyle = 'rgba(200,226,120,.14)'; g.beginPath(); g.arc(YOU[0], YOU[1], mix(RB, dist(BN, YOU), on(10)) * on(7, .9), 0, 7); g.fill(); g.stroke(); g.restore(); } K.line(g, ...YOU, mix(YOU[0], b[0], k), mix(YOU[1], b[1], k), C.lime, 4); K.dot(g, b[0], b[1], 8 * k, C.lime); }
            if (at(5) > 0) { K.dot(g, ...YOU, 11 * on(5), C.rose); fade(g, on(5), () => q.say('you', YOU[0] + 18, YOU[1] + 20, C.rose, 22, 'left')); }
          }),
        { k: 'tip', more: true, h: 'Why it dies in twenty dimensions',
          p: 'Describe a song by $20$ numbers. In a cube with $20$ directions, the part within $0.05$ of a wall is $1-0.9^{20} = 88\\%$. So the circle pokes through almost every cut, and nothing can be skipped.',
          n: "Looking for the most similar song? Then a dot has twenty numbers, not two. And in twenty dimensions, nearly nine tenths of a cube is right beside a wall. So your circle pokes through almost every cut. People settle for a song that's probably the nearest. Richard Bellman called it the curse of dimensionality." },
        { k: 'q', q: 'A million daily temperatures from a model never change. Ten million times you are asked for the **coldest** day between two dates. Which is fastest?', qn: 'A million temperatures never change. Ten million times, you are asked for the coldest between two dates. Which is fastest?',
          o: ['Running totals', 'A Fenwick tree', 'A segment tree', 'A sparse table'], c: 3, a: 'A sparse table: $2$ look-ups each',
          w: ['Nothing changes, so store the smallest of every block of $1, 2, 4, 8, \\dots$ numbers', 'Two blocks cover the range. They may overlap: counting a number twice does not change a minimum', 'It takes $20$ rows of a million, about $80$ MB', 'A segment tree works too, with up to $40$ boxes each. The first two cannot undo a minimum'],
          an: "A sparse table. Store the smallest of every block of one, two, four, eight, and so on. Then two blocks cover any range. They overlap, and a smallest doesn't mind. A segment tree works too, only slower. The first two are for sums." },
      ] },

      { t: 'Put it together', sub: 'One park, both halves', s: [
        { k: 'xq', ctx: 'Rangers log animals in a park. Each sighting has a place, in whole metres, and the minute it was seen, from $1$ to $1\\,000\\,000$.',
          ctxn: 'Rangers log animals in a park. Each sighting has a place, in whole metres, and a minute, from one to a million.',
          parts: [
            { q: 'They want the shortest fence round every sighting. Going anticlockwise, the last three posts are $(0,0)$, $(5,3)$ and $(9,4)$. Does the middle one stay?', qn: 'They want the shortest fence round every sighting. Going anticlockwise, the last three posts are at nought, nought, at five, three, and at nine, four. Does the middle one stay?', m: 3, a: ['M1 $D = 5\\times4 - 3\\times9$', 'A1 $D = -7$', 'B1 A right turn: drop $(5,3)$'], an: 'Five fours, minus three nines. Twenty minus twenty seven is minus seven. That is a right turn, so the middle post goes.' },
            { q: 'They keep running totals $P$ of the sightings in each minute. How many were there from minute $200$ to minute $300$, both included?', qn: 'They keep running totals of the sightings in each minute. How many were there from minute two hundred to minute three hundred, both included?', m: 2, a: ['M1 A difference of two totals', 'A1 $P_{300} - P_{199}$'], w: '$P_{300}-P_{200}$ loses minute $200$.', an: 'The total up to three hundred, minus the total up to a hundred and ninety nine. Not two hundred. You want to keep minute two hundred.' },
            { q: 'Now the log changes all the time: half a million changes and half a million questions. Compare running totals with a Fenwick tree.', qn: 'Now the log changes all the time: half a million changes, and half a million questions. Compare running totals with a Fenwick tree.', m: 3, a: ['M1 Totals: up to $10^6$ repairs for each change, $5\\times10^{11}$', 'M1 Fenwick: about $\\log_2 10^6 \\approx 20$ each, $2\\times10^7$', 'A1 The Fenwick tree, by a factor of about $25\\,000$'], an: 'With running totals, one change can spoil a million of them. Half a million times, that is five hundred thousand million repairs. The Fenwick tree takes about twenty steps each time, so twenty million in all.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Left or right: one sum, in whole numbers', 'The band: left, keep. Right, drop', 'Furthest two: corners only. Nearest two: cut, then the strip', 'Sweep: a picture becomes a short list', 'Never changes: running totals. Changes: a tree', 'Cannot undo it? Build up, do not take away'],
          at: [0, 1, 2, 4, 5, 6],
          n: "One sum tells left from right, and it stays in whole numbers. Turn left and keep, turn right and drop, and you have the band. The furthest two are on it. The nearest two are near a cut. A sweep turns a picture into a list. Running totals answer at once, and trees can bear a change. If you can't undo it, build it up. And before you work through a million of anything, ask which ones can't possibly matter." },
      ] },
    ] });
})();
