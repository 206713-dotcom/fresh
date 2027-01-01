// Topology, topic 3: Knots and holes in data. One lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: rope gold, the three pens gold, blue and rose, a filled triangle green, a hole rose, balls round data points blue, torus lime.
(function () {
  'use strict';
  const TAU = Math.PI * 2, r1 = v => +v.toFixed(1), r2 = v => +v.toFixed(2), rng = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const text = (x, y, s, col, px, al, at, o) => Object.assign({ t: 'text', x, y, s, col, px: px || 20, al: al || 'c', at }, o);
  const ln = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o);
  const arr = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const art = (d, col, at, o) => Object.assign({ t: 'art', x: 0, y: 0, at, paths: [{ d, col, w: (o && o.w) || 5, fill: o && o.fill, len: o && o.len }] }, o);
  const ring = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, at }, o), disc = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at, dur: .4 }, o);
  // 0 until a, then up to 1 at b, and 1 from then on
  const ramp = (a, b) => `((abs(t-${a})-abs(t-${b})+${r2(b - a)})/${r2(2 * (b - a))})`, ez = (a, b) => `(${ramp(a, b)}^2*(3-2*${ramp(a, b)}))`;
  const off = c => `1000*(1-sign(${c}))`;                                        // 0 while c > 0, far off the board otherwise
  const bg = y => { const f = Math.max(0, Math.min(1, y / 540)), m = (a, b) => Math.round(a + (b - a) * f); return `rgb(${m(17, 10)},${m(48, 25)},${m(42, 20)})`; };   // the colour of the board at height y

  /* knots: points [x, y, z]; where two strands cross on the board, the lower one gets a gap */
  const trefoil = (n, a) => rng(n, i => { const s = (i + .3) / n * TAU; return [Math.sin(s) + 2 * Math.sin(2 * s), Math.cos(s) - 2 * Math.cos(2 * s), -(a || .8) * Math.sin(3 * s)]; });
  const eight = n => rng(n, i => { const s = (i + .3) / n * TAU; return [(2 + Math.cos(2 * s)) * Math.cos(3 * s), (2 + Math.cos(2 * s)) * Math.sin(3 * s), Math.sin(4 * s)]; });
  function crossings(P) {
    const N = P.length, X = [];
    for (let i = 0; i < N; i++) for (let j = i + 2; j < N; j++) {
      if (!i && j === N - 1) continue; const a = P[i], b = P[(i + 1) % N], c = P[j], d = P[(j + 1) % N], ux = b[0] - a[0], uy = b[1] - a[1], vx = d[0] - c[0], vy = d[1] - c[1], k = ux * vy - uy * vx; if (Math.abs(k) < 1e-12) continue;
      const s = ((c[0] - a[0]) * vy - (c[1] - a[1]) * vx) / k, u = ((c[0] - a[0]) * uy - (c[1] - a[1]) * ux) / k; if (s < 0 || s >= 1 || u < 0 || u >= 1) continue;
      X.push({ i: i + s, j: j + u, zi: a[2] + s * (b[2] - a[2]), zj: c[2] + u * (d[2] - c[2]), x: a[0] + s * ux, y: a[1] + s * uy });
    }
    return X.sort((p, q) => Math.min(p.zi < p.zj ? p.i : p.j, 1e9) - (q.zi < q.zj ? q.i : q.j));
  }
  const dense = (P, m) => { const N = P.length, O = []; for (let i = 0; i < N; i++) { const [a, b, c, d] = [-1, 0, 1, 2].map(k => P[(i + k + N) % N]); for (let q = 0; q < m; q++) { const u = q / m; O.push([0, 1, 2].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u ** 3))); } } return O; };
  // the arcs of a knot as SVG paths, each from one gap to the next; M puts a point on the board
  function arcs(P, M, gap) {
    const N = P.length, X = crossings(P), U = X.map(c => c.zi < c.zj ? c.i : c.j), pt = s => { const i = Math.floor(s) % N, f = s - Math.floor(s), a = P[i], b = P[(i + 1) % N]; return M([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]); };
    if (!U.length) return ['M' + P.map(p => M(p).map(r1).join(' ')).join('L') + 'Z'];
    return U.map((u, i) => {
      const e = i + 1 < U.length ? U[i + 1] : U[0] + N, A = pt(u), B = pt(e % N), L = [];
      for (let s = Math.ceil(u * 2) / 2; s <= e; s += .5) { const p = pt(s % N); if ((s - u < N / 9 && Math.hypot(p[0] - A[0], p[1] - A[1]) < gap) || (e - s < N / 9 && Math.hypot(p[0] - B[0], p[1] - B[1]) < gap)) continue; L.push(p.map(r1).join(' ')); }
      return 'M' + L.join('L');
    });
  }
  const at = (cx, cy, s, m) => p => [cx + s * (m ? -1 : 1) * p[0], cy - s * p[1]];
  const rope = (P, M, col, when, o) => art(arcs(P, M, (o && o.gap) || 13).join(''), col, when, Object.assign({ w: 6, len: 1200 }, o));
  // the same rope with one crossing the other way round (crossing q of the list)
  function swap(P, q) { const N = P.length, c = crossings(P)[q], b = (i, j) => { const d = Math.abs(i - j); return Math.min(d, N - d); }; return P.map((p, i) => { const a = Math.exp(-((b(i, c.i) / (N * .035)) ** 2)), e = Math.exp(-((b(i, c.j) / (N * .035)) ** 2)); return [p[0], p[1], p[2] + (a - e) * (c.zj - c.zi)]; }); }
  // let a rope of fixed length push itself apart: where it ends depends on the knot (it never passes through itself)
  function relax(P0, steps, save) {
    const P = P0.map(p => p.slice()), N = P.length, out = [P0.map(p => p.slice())]; let L = 0; P.forEach((a, i) => { const b = P[(i + 1) % N]; L += Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]); }); const l0 = L / N;
    for (let s = 1; s <= steps; s++) {
      const F = P.map(() => [0, 0, 0]);
      for (let i = 0; i < N; i++) {
        const a = P[i]; for (let j = i + 3; j < N; j++) { if (N - j + i < 3) continue; const b = P[j], x = a[0] - b[0], y = a[1] - b[1], z = a[2] - b[2], d = x * x + y * y + z * z, f = .02 / (d * d) + .05 / d; F[i][0] += f * x; F[i][1] += f * y; F[i][2] += f * z; F[j][0] -= f * x; F[j][1] -= f * y; F[j][2] -= f * z; }
        const b = P[(i + 1) % N], c = P[(i + N - 1) % N], x = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], d = Math.hypot(...x), f = 12 * (d - l0) / d; for (let k = 0; k < 3; k++) { F[i][k] += f * x[k] + 4 * (c[k] + b[k] - 2 * a[k]); F[(i + 1) % N][k] -= f * x[k]; }
      }
      P.forEach((p, i) => { F[i][2] -= .03 * p[2]; const h = Math.min(.06, .05 / (Math.hypot(...F[i]) || 1)); for (let k = 0; k < 3; k++) p[k] += h * F[i][k]; }); if (s % save === 0) out.push(P.map(p => p.slice()));
    }
    return out;
  }
  // pick n moments with the same amount of movement between them
  const even = (F, n) => { const S = [0]; for (let i = 1; i < F.length; i++) S.push(S[i - 1] + F[i].reduce((m, p, k) => m + Math.hypot(p[0] - F[i - 1][k][0], p[1] - F[i - 1][k][1]), 0)); return rng(n, k => { const g = S[S.length - 1] * k / (n - 1); let i = 1; while (i < F.length - 1 && S[i] < g) i++; const f = (g - S[i - 1]) / ((S[i] - S[i - 1]) || 1); return F[i - 1].map((p, q) => p.map((v, d) => v + (F[i][q][d] - v) * f)); }); };
  // a strip of film: one drawing after another, from second T0 of the sentence on, the last one stays
  const film = (F, cx, cy, s0, s1, col, when, T0, fps, o) => F.map((P, i) => { const s = s0 + (s1 - s0) * i / (F.length - 1), a = r2(T0 + i / fps + .003), b = r2(T0 + (i + 1) / fps + .003); return art(arcs(dense(P, 4), at(cx, cy, s), 12).join(''), col, when, Object.assign({ w: 6, len: 1, dur: .05, y: !i ? `1000*(1+sign(t-${b}))` : i === F.length - 1 ? `1000*(1-sign(t-${a}))` : `1000*(2-sign(t-${a})+sign(t-${b}))` }, o)); });
  const START = trefoil(48), LOOSE = swap(START, 0), OPEN = even(relax(LOOSE, 1700, 10), 84), STUCK = even(relax(START, 500, 10), 40);
  const T3 = trefoil(240), E8 = eight(240), TX = crossings(T3), PENS = ['gold', 'blue', 'rose'];

  // the three moves, drawn with live lines; the strand above wipes the one below
  const live = (P, col, when, o) => P.slice(1).map((p, i) => ln(P[i][0], P[i][1], p[0], p[1], col, when, Object.assign({ w: 5, dur: .05 }, o)));
  const halo = (P, y, when, o) => live(P, bg(y), when, Object.assign({ w: 17 }, o));
  const moveI = (cx, cy, when) => { const A = '(0.45+0.85*cos(0.9*t))', sm = v => v <= 1 ? 0 : v >= 1.5 ? 1 : ((v - 1) / .5) ** 2 * (3 - (v - 1) / .25), p = u => [`${r1(cx + 42 * (u ** 3 * (1 - .35 * sm(Math.abs(u)))))}-${r2(42 * u * (1 - sm(Math.abs(u))))}*${A}`, r1(cy + 90 - 90 * u * u)], U = (a, b, n) => rng(n + 1, i => p(a + (b - a) * i / n)); return [...live(U(-1.55, 0, 16), 'gold', when), ...halo(U(.4, 1.3, 9), cy, when), ...live(U(0, 1.55, 16), 'gold', when)]; };
  const moveII = (cx, cy, when) => { const P = rng(25, i => { const y = -125 + 250 * i / 24; return [`${cx + 42}-${r1(105 * Math.exp(-((y / 52) ** 2)))}*(0.5-0.5*cos(0.9*t))`, r1(cy + y)]; }); return [ln(cx - 18, cy - 125, cx - 18, cy + 125, 'gold', when, { w: 5, dur: .3 }), ...halo(P.slice(2, 23), cy, when), ...live(P, 'blue', when)]; };
  const moveIII = (cx, cy, when) => { const y = `${cy}+62*cos(0.9*t)`, L = [[cx - 105, cy - 120], [cx + 105, cy + 120]], R = [[cx - 105, cy + 120], [cx + 105, cy - 120]], cut = P => [0, 1].map(k => [P[k][0] + (P[1 - k][0] - P[k][0]) * .06, P[k][1] + (P[1 - k][1] - P[k][1]) * .06]); return [ln(cx - 125, y, cx + 125, y, 'rose', when, { w: 5, dur: .3 }), ...[[L, 'gold'], [R, 'blue']].flatMap(([P, c]) => [...halo(cut(P), cy, when), ...live(P, c, when)])]; };

  // a crossing at close range: over from top left to bottom right, the lower strand in two pieces
  const X = (cx, cy, r, c, when, o) => [art(`M${cx - r} ${cy + r}L${cx - 13} ${cy + 13}`, c[1], when, Object.assign({ w: 8 }, o)), art(`M${cx + 13} ${cy - 13}L${cx + r} ${cy - r}`, c[2], when, Object.assign({ w: 8 }, o)), art(`M${cx - r} ${cy - r}L${cx + r} ${cy + r}`, c[0], when, Object.assign({ w: 8 }, o))];

  // pushing a blue strand over a gold one, and back
  const D = (a, b, c, d) => `210*(${ez(a, b)}-${ez(c, d)})`;
  const push = (cx, cy, d, when) => { const e = y => Math.exp(-((y / 95) ** 2)), P = rng(41, i => { const y = -185 + 370 * i / 40; return [`${cx + 95}-${e(y).toFixed(4)}*${d}`, r1(cy + y)]; }); return [ln(cx, cy - 185, cx, cy + 185, 'gold', when, { w: 7, dur: .4 }), ...rng(40, i => { const y = -185 + 370 * (i + .5) / 40, s = off(`${e(y).toFixed(4)}*${d}-95`); return e(y) * 210 > 96 ? ln(`${cx}+${s}`, r1(cy + y - 4.9), `${cx}+${s}`, r1(cy + y + 4.9), 'rose', when, { w: 8, dur: .05 }) : null; }).filter(Boolean), ...halo(P.slice(3, 38), cy, when, { w: 20 }), ...live(P, 'blue', when, { w: 7 })]; };

  // a torus seen from above and in front
  const torus = (cx, cy, s, when, o) => [art(`M${cx - 120 * s} ${cy}C${cx - 120 * s} ${cy - 92 * s} ${cx + 120 * s} ${cy - 92 * s} ${cx + 120 * s} ${cy}C${cx + 120 * s} ${cy + 92 * s} ${cx - 120 * s} ${cy + 92 * s} ${cx - 120 * s} ${cy}Z`, 'lime', when, Object.assign({ w: 3.4, fill: 'rgba(228,238,178,.10)' }, o)), art(`M${cx - 58 * s} ${cy - 8 * s}Q${cx} ${cy + 34 * s} ${cx + 58 * s} ${cy - 8 * s}M${cx - 46 * s} ${cy + 1 * s}Q${cx} ${cy - 27 * s} ${cx + 46 * s} ${cy + 1 * s}`, 'lime', when, Object.assign({ w: 3.4 }, o))];

  // the little complex: four points, five edges, one filled triangle
  const Q = { 1: [110, 440], 2: [310, 440], 3: [210, 250], 4: [410, 250] }, seg = (a, b) => `M${Q[a].join(' ')}L${Q[b].join(' ')}`;
  const lap = (P, T, when, col, o) => { const n = P.length, f = k => P.slice(0, n).reduce((s, p, i) => { const q = P[(i + 1) % n]; return s + `+${q[k] - p[k]}*${`((abs(t-${T}*floor(t/${T})-${r2(T * i / n)})-abs(t-${T}*floor(t/${T})-${r2(T * (i + 1) / n)})+${r2(T / n)})/${r2(2 * T / n)})`}`; }, String(P[0][k])).replace(/\+-/g, '-'); return Object.assign({ t: 'mover', x: f(0), y: f(1), r: 10, col, at: when }, o); };

  // nineteen noisy points round a ring; births and deaths worked out by reducing the boundary matrix
  const CLOUD = [[168, -21], [127, 31], [99, 83], [64, 150], [31, 157], [-38, 164], [-96, 137], [-124, 89], [-159, 23], [-147, -53], [-124, -66], [-89, -92], [-49, -125], [-2, -144], [61, -121], [96, -101], [151, -49], [185, 80], [228, 40]].map(p => [270 + p[0], 318 + p[1]]);
  const DEAD = [26.4, 32.8, 33.7, 40.3, 43.6, 50.7, 51.9, 55.6, 58.7, 59.1, 64, 66.2, 67.1, 69.4, 74.7, 75.6, 75.7, 75.9], BIG = [76.9, 248.6], SMALL = [85.6, 101.4];
  const T_BORN = 11, T_DIE = 25, RR = `(77*${ramp(0, T_BORN)}+${180}*${ramp(T_BORN + 1.5, T_DIE + .6)})`, when = r => r <= 77 ? T_BORN * r / 77 : T_BORN + 1.5 + (r - 77) / 180 * (T_DIE - .9 - T_BORN);
  const dist = (i, j) => Math.hypot(CLOUD[i][0] - CLOUD[j][0], CLOUD[i][1] - CLOUD[j][1]), xr = r => 575 + 1.3 * r;
  const cloud = a => {
    const E = [], G = {}; CLOUD.forEach((p, i) => CLOUD.forEach((q, j) => { if (j <= i) return; const d = dist(i, j); if (d < 257) E.push(ln(p[0], `${p[1]}+${off(`t-${r2(when(d))}`)}`, q[0], `${q[1]}+${off(`t-${r2(when(d))}`)}`, 'blue', a, { w: d < 90 ? 3 : 1.1, dur: .05 })); CLOUD.forEach((s, k) => { if (k <= j) return; const m = Math.max(d, dist(i, k), dist(j, k)); if (m < 257) { const c = Math.ceil(when(m) * 5) / 5; G[c] = (G[c] || '') + `M${p.join(' ')}L${q.join(' ')}L${s.join(' ')}Z`; } }); }));
    return [...CLOUD.map(p => ring(p[0], p[1], `${RR}/2`, 'rgba(140,200,255,.35)', a, { fill: 'rgba(140,200,255,.07)', w: 1.4, dur: .3, until: 8 })), ...Object.entries(G).map(([c, d]) => art(d, 'rgba(0,0,0,0)', a, { fill: 'rgba(112,178,138,.20)', y: off(`t-${c}`), dur: .05, w: 1 })), ...E, art('M' + [0, 17, 18, 16, 15, 14, 13, 12, 11, 10, 9, 8, 7, 6, 5, 4, 3, 2, 1].map(i => CLOUD[i].join(' ')).join('L') + 'Z', 'green', a, { fill: 'rgba(112,178,138,.42)', w: 3, y: off(`${RR}-248.6`), dur: .05 })];
  };
  const bar = (b, d, y, col, a, w) => ln(xr(b), `${y}+${b ? off(`${RR}-${b}`) : 0}`, `575+1.3*((${RR}+${d}-abs(${RR}-${d}))/2)`, `${y}+${b ? off(`${RR}-${b}`) : 0}`, col, a, { w, dur: .05 });

  // the clock: twelve points, radius R
  const CK = (i, R) => [745 + (R || 135) * Math.sin(i * TAU / 12), 305 - (R || 135) * Math.cos(i * TAU / 12)].map(r1);
  // the rat on the floor: lattice 84 by 73, and the same walk on the torus
  const RX = '(150*asin(sin(0.31*t))/1.5708)', RY = '(95*asin(sin(0.47*t+0.6))/1.5708)', RB = `(${RY}/73)`, RA = `((${RX}-42*${RB})/84)`, hexes = (() => { const L = []; for (let b = -2; b <= 2; b++) for (let a = -4; a <= 4; a++) { const x = 84 * a + 42 * b, y = 73 * b; if (Math.abs(x) < 185 && Math.abs(y) < 130) L.push([250 + x, 290 + y]); } return L; })();

  BVL.add('to-t3', {
    title: 'Knots and holes in data',
    intro: 'Two tangles look alike: one falls open, the other never will. To prove "never" you need something that cannot change. Three coloured pens will do for knots, and counting holes does it for data that nobody can see.',
    chapters: [
      { t: 'One of these falls open', sub: 'How do you prove never?', s: [
        { k: 'draw', h: 'Two loops of rope',
          n: "Here are two loops of rope, with the same shadow. Only one crossing is different: in the circle, top and bottom have swapped. Now let both of them relax. The right one falls open. It was never knotted at all. The left one pulls itself into shape, and stays. You could work at it for a year. But what would a year of failing prove?",
          items: [
            rope(START.length ? dense(START, 4) : [], at(255, 300, 52), 'gold', 0, { until: 2, dur: 1.6 }), rope(dense(LOOSE, 4), at(705, 300, 52), 'blue', 0, { until: 2, dur: 1.6 }),
            ...[[255, 'ink'], [705, 'rose']].map(([x, c]) => ring(r1(x + 52 * crossings(START)[0].x), r1(300 - 52 * crossings(START)[0].y), 30, c, 1, { until: 2, w: 3, dash: [6, 6] })),
            ...film(STUCK, 255, 300, 52, 50, 'gold', 2, 1, 8), ...film(OPEN, 705, 300, 52, 39, 'blue', 2, 1, 14),
            text(705, 512, 'a plain ring', 'blue', 23, 'c', 4), text(255, 512, 'still knotted', 'gold', 23, 'c', 5) ] },
        { k: 'pts', h: 'By the end you can', p: ['Prove with three pens that a knot can never be undone', 'Say what an invariant shows, and what it cannot', 'Count the holes in a shape with nothing but ranks', 'Turn a cloud of data into bars, and say which bars matter'],
          n: "Nothing. To prove never, you need something that can't change, however you pull. Today you meet two of those: a colouring, and a count of holes. The second one even works where nobody can look, in data with fifty dimensions." } ] },

      { t: 'Three moves are enough', sub: 'From rope to drawing', s: [
        { k: 'def', term: 'Knot and invariant', text: 'A **knot** is a closed curve in space that never meets itself. Two knots are equal if one can be moved into the other without cutting. The plain circle is the **unknot**. An **invariant** is anything that stays the same in every drawing of the same knot.'.replace(/\*\*/g, ''),
          n: 'A knot is a closed curve in space that never meets itself. Two knots are equal if one can be moved into the other without cutting. The plain ring is the unknot. And an invariant is anything that stays the same in every drawing of a knot.' },
        { k: 'draw', h: "Reidemeister's three moves",
          n: "You can draw one knot in endless ways. In nineteen twenty seven, Kurt Reidemeister showed that three small moves are enough. One: make a twist, or undo it. Two: push a strand over another. Three: slide a strand past a crossing. These three turn any drawing of a knot into any other.",
          items: [...moveI(170, 290, 2), ...moveII(480, 290, 3), ...moveIII(790, 290, 4), text(170, 470, 'I: a twist', 'ink', 23, 'c', 2), text(480, 470, 'II: over, and back', 'ink', 23, 'c', 3), text(790, 470, 'III: past a crossing', 'ink', 23, 'c', 4), text(480, 515, 'enough for every knot', 'lime', 22, 'c', 5)] } ] },

      { t: 'Three pens', sub: 'The first proof that a knot is a knot', s: [
        { k: 'draw', h: 'The rule at a crossing',
          n: "So here's the plan: find something that these three moves can't spoil. Take three pens. Each arc, from one gap to the next, gets one colour. At every crossing three arcs meet. They must be all the same, or all different. Two the same and one different is forbidden. And use at least two colours, or it doesn't count.",
          items: [...X(190, 290, 95, ['gold', 'gold', 'gold'], 4), ...X(480, 290, 95, ['gold', 'blue', 'rose'], 4.6), ...X(770, 290, 95, ['gold', 'gold', 'rose'], 5), text(190, 430, 'all the same', 'green', 23, 'c', 4), text(480, 430, 'all different', 'green', 23, 'c', 4.6), text(770, 430, 'two and one: no', 'red', 23, 'c', 5), text(480, 500, 'and at least two colours in the whole drawing', 'ink', 22, 'c', 6), text(480, 130, 'one arc runs over, two end below it', 'dim', 20, 'c', 3)] },
        { k: 'draw', h: 'The trefoil passes',
          n: "The trefoil has three arcs. One gold, one blue, one rose. Check the crossings: at each of them, all three colours meet. So it works. And the plain ring? That's one single arc, so it only ever gets one colour. It fails.",
          items: [...arcs(T3, at(290, 300, 62), 16).map((d, i) => art(d, PENS[i], 1 + i * .25, { w: 8, len: 700 })), ...TX.map((c, i) => ring(r1(290 + 62 * c.x), r1(300 - 62 * c.y), '30+4*sin(3*t)', 'ink', 2 + i * .25, { w: 2.4, dash: [5, 6] })), text(540, 200, 'works', 'green', 25, 'c', 3), ring(755, 300, 115, 'gold', 4, { w: 8 }), text(755, 300, 'one arc', 'gold', 23, 'c', 5), text(755, 460, 'never two colours', 'red', 23, 'c', 5.6)] },
        { k: 'draw', h: 'Why a move cannot spoil it',
          n: "But is that a fact about the knot, or about my drawing? Check the moves. Push a blue strand over a gold one. Two new crossings appear, and between them a short new piece of the gold strand. It lies under blue, next to gold, so it has to be rose. Both ends stay gold. Pull the strand back, and the piece is gone. Outside, nothing has changed. The other two moves go the same way.",
          items: [...push(300, 310, D(.3, 4.5, 20, 23.5), 2), text(270, 150, 'gold', 'gold', 22, 'r', 2), text(425, 150, 'blue', 'blue', 22, 'l', 2), text(480, 310, 'has to be rose', 'rose', 24, 'l', 4, { until: 6 }),
            text(770, 210, 'I: one colour, stays one', 'ink', 21, 'c', 8), text(770, 265, 'II: as on the left', 'ink', 21, 'c', 8), text(770, 320, 'III: the ends keep theirs', 'ink', 21, 'c', 8), text(750, 400, 'colouring = invariant', 'lime', 24, 'c', 8.2)] },
        { k: 'tip', h: 'The proof, in four lines', p: 'Every redrawing is made of three moves. Each move keeps a good colouring. The trefoil has one. The plain ring has none. So the trefoil is not the unknot.',
          n: "And that's a proof. Every redrawing is made of these moves, and each keeps a good colouring. The trefoil has one, the ring has none. Nobody will ever untie it." },
        { k: 'eq', h: 'Colours as numbers', lines: ['x+y+z\\equiv0\\pmod3', '-x\\equiv2x\\pmod3', '2x\\equiv y+z\\pmod3', '2x\\equiv y+z\\pmod n'], box: 3, note: '$x$ is the arc on top, $y$ and $z$ are the two below.', at: [2, 3, 4, 5],
          n: "Why stop at three pens? Call the colours nought, one and two. Three of them are all equal or all different exactly when their sum divides by three. Minus x is the same as two x there. So twice the top one equals the sum of the two below. And that works with any number of colours." },
        { k: 'calc', h: 'The figure-eight knot', q: 'The figure-eight knot has arcs $a,b,c,d$. Its crossings say $2a=b+c$, $2b=c+d$, $2c=d+a$, $2d=a+b$. Can it be coloured mod $3$? Mod $5$?',
          qn: 'The figure-eight knot has four arcs, and four crossings give these four equations. Can it be coloured with three colours? And with five?',
          fig: [...arcs(E8, at(750, 300, 50), 14).map((d, i) => art(d, ['gold', 'blue', 'rose', 'green'][i], null, { w: 7, len: 700 })), ...[[889, 384, 'a', 'gold'], [0, 0, 'b', 'blue'], [0, 0, 'c', 'rose'], [0, 0, 'd', 'green']].map(([x, y, s, c], i) => { const P = E8, U = crossings(P).map(q => q.zi < q.zj ? q.i : q.j), m = Math.round((U[i] + (i < 3 ? U[i + 1] : U[0] + 240)) / 2) % 240, p = at(750, 300, 50)(P[m]), d = Math.hypot(p[0] - 750, p[1] - 300) || 1; return text(r1(p[0] + (p[0] - 750) / d * 24), r1(p[1] + (p[1] - 300) / d * 24), `$${s}$`, c, 24); }), ...['0', '1', '4', '3'].map((v, i) => text(636 + 78 * i, 508, `$${'abcd'[i]}=${v}$`, ['gold', 'blue', 'rose', 'green'][i], 20, 'c', null, { step: 4 }))],
          steps: [
            { s: 'Put $a=0$: then $b+c=0$, so $c=-b$', why: 'adding a number to all colours changes nothing', n: 'You may add the same number to all colours, so let a be nought. The first equation gives c equals minus b.' },
            { s: '$2b=c+d$, so $d=3b$', why: 'second crossing', n: 'The second gives d equals two b minus c. That is three b.' },
            { s: '$2c=d+a$: $-2b=3b$, so $5b=0$', why: 'third crossing', n: 'The third says minus two b equals three b. So five b is nought.' },
            { s: 'Mod $3$: $b=0$, then all are $0$. No', why: '$5$ has an inverse mod $3$', n: 'With three colours, b has to be nought, and then everything is. One colour. It fails.' },
            { s: 'Mod $5$: $b=1$ gives $0,1,4,3$. Yes', why: 'check the fourth: $2\\cdot3=6\\equiv0+1$', n: "But with five colours, b can be one! You get nought, one, four, three, and the fourth crossing agrees. So the figure eight is knotted too, and it isn't the trefoil." } ] },
        { k: 'tip', warn: true, h: 'What a failed test shows', wrong: 'It cannot be 3-coloured, so it is the unknot.', strikeAt: 1, p: 'Different values prove different knots. Equal values prove nothing. The figure-eight fails with three pens and is knotted all the same.',
          n: "Here's the trap. Three pens fail, so it must be the unknot. No! The figure eight fails with three pens, and it's knotted. Different values prove something. Equal values don't." },
        { k: 'q', q: 'Two drawings can both be 3-coloured. What do you know?', qn: 'Two drawings can both be coloured with three pens. What do you know for certain?', o: ['They show the same knot', 'Both are knotted', 'Both are trefoils', 'They show different knots'], c: 1, a: 'Both are knotted, and nothing more',
          fig: [...arcs(T3, at(662, 300, 27), 10).map((d, i) => art(d, PENS[i], null, { w: 5, len: 400 })), ...arcs(T3, at(848, 300, 27, 1), 10).map((d, i) => art(d, PENS[i], null, { w: 5, len: 400 })), text(755, 300, '?', 'ink', 34)],
          w: ['The unknot has no good colouring, so neither of them is the unknot', 'Many different knots can be 3-coloured: A and C take an equal value for a proof', 'D is not proved either: they might well be the same'],
          an: "Both are knotted, and that's all. The plain ring has no good colouring. But many different knots pass this test, so A and C read too much into it. D isn't proved either." } ] },

      { t: 'Left, right and scissors', sub: 'A finer invariant, and your own cells', s: [
        { k: 'draw', h: 'Open every crossing',
          n: "Pens have a blind spot. A trefoil and its mirror image both pass. Are they the same knot? You need something finer. Take a crossing, and open it. There are two ways: the first counts A, the second one over A. Do that everywhere, and only plain rings are left. Add up what they're worth, correct for the twists, and you have the Jones polynomial.",
          items: [...X(150, 250, 75, ['gold', 'gold', 'gold'], 4), text(270, 250, '$=$', 'ink', 30, 'c', 5), text(330, 250, '$A$', 'blue', 34, 'c', 5.2), art('M385 175Q460 250 535 175M385 325Q460 250 535 325', 'blue', 5, { w: 8 }), text(595, 250, '$+$', 'ink', 30, 'c', 5.6), text(665, 250, '$A^{-1}$', 'rose', 34, 'c', 5.6), art('M725 175Q800 250 725 325M875 175Q800 250 875 325', 'rose', 5.6, { w: 8 }),
            ...rng(3, i => ring(230 + 70 * i, 440, '24+2*sin(2*t+' + i + ')', 'lime', 6 + i * .2, { w: 5 })), text(450, 440, 'each extra ring: $-A^2-A^{-2}$', 'lime', 23, 'l', 7)] },
        { k: 'draw', h: 'Like a pair of shoes',
          n: "Vaughan Jones found it in nineteen eighty four, while working on something else. For this trefoil it is t, plus t cubed, minus t to the four. In a mirror, every t turns into one over t. That's another polynomial. So no pulling turns one trefoil into the other. They come in left and right, like shoes. The figure eight is the same both ways.",
          items: [rope(T3, at(240, 275, 50), 'gold', 1, { gap: 14, w: 7 }), text(240, 470, '$t+t^3-t^4$', 'gold', 30, 'c', 1), ln(480, 115, 480, 520, 'dim', 2, { dash: [8, 8], w: 2 }), rope(T3, at(720, 275, 50, 1), 'blue', 2, { gap: 14, w: 7 }), text(720, 470, '$t^{-1}+t^{-3}-t^{-4}$', 'blue', 30, 'c', 2), text(480, 300, '$\\ne$', 'rose', 46, 'c', 3, { px: 46 })] },
        { k: 'draw', h: 'Scissors in the cell',
          n: "Your own cells have this problem. Each holds two metres of DNA, in a nucleus a few thousandths of a millimetre across. To copy it, the cell must part two strands, wound round each other hundreds of millions of times. So it does what we forbid. An enzyme cuts one strand, passes the other through, and seals the cut. Look what one cut does to a trefoil. Block that enzyme, and the cell dies. Several cancer drugs do just that.",
          items: [rope(dense(START, 4), at(300, 305, 54), 'gold', 0, { until: 4.6, dur: 1.6 }), ring(r1(300 + 54 * crossings(START)[0].x), r1(305 - 54 * crossings(START)[0].y), '32+5*sin(5*t)', 'rose', 4, { until: 5, w: 3.4 }), rope(dense(LOOSE, 4), at(300, 305, 54), 'gold', 4.6, { until: 5, dur: .1, len: 1 }), ...film(OPEN, 300, 305, 54, 40, 'gold', 5, .3, 20),
            text(740, 190, 'thread: $2\\,\\mathrm{m}$', 'gold', 26, 'c', 1), text(740, 235, 'nucleus: under $0.01\\,\\mathrm{mm}$', 'ink', 24, 'c', 1.5), text(740, 300, 'topoisomerase:', 'dim', 20, 'c', 4), text(740, 340, 'cut', 'rose', 26, 'c', 4), text(740, 380, 'pass through', 'rose', 26, 'c', 4.5), text(740, 420, 'seal', 'rose', 26, 'c', 4.8)] },
        { k: 'q', q: 'The determinant of a knot is $|V(-1)|$. The figure eight has $V=t^2-t+1-t^{-1}+t^{-2}$. Its determinant is', qn: 'The determinant of a knot is the size of its Jones polynomial at minus one. Find it for the figure eight.', o: ['$1$', '$3$', '$5$', '$-1$'], c: 2, a: '$1+1+1+1+1=5$',
          fig: [rope(E8, at(750, 290, 48), 'green', null, { gap: 14, w: 7 })], w: ['At $t=-1$: $t^2=1$, $-t=1$, $1$, $-t^{-1}=1$, $t^{-2}=1$', 'A knot can be coloured mod a prime exactly when the prime divides its determinant', '$1$ is $V(1)$; $3$ is the trefoil; $-1$ keeps the signs as if $t$ were $1$ and adds wrongly'],
          an: "Five. At minus one, every term becomes plus one. And that's the knot that needed five colours. No accident. One is the value at plus one, and three belongs to the trefoil." } ] },

      { t: 'Counting holes', sub: 'The second thing that cannot change', s: [
        { k: 'draw', h: 'Pieces, loops, hollows',
          n: "Now the second invariant: how many holes. Beta nought counts pieces. Beta one counts loops that can't be shrunk away. Beta two counts hollows, closed on every side. A ring is one piece with one loop. A football is one piece with one hollow. Every loop on it slides off, so it has none. A tyre has a loop the long way, a loop the short way, and one hollow.",
          items: [ring(165, 250, 85, 'gold', 4, { w: 7 }), text(165, 420, 'ring', 'ink', 22, 'c', 4), text(165, 465, '$1,\\;1$', 'gold', 30, 'c', 4), ring(450, 250, 95, 'blue', 5, { fill: 'rgba(140,200,255,.10)', w: 4 }), { t: 'art', x: 450, y: 250, at: 5, paths: [{ d: 'M-95 0C-95 34 95 34 95 0', col: 'blue', w: 2 }] }, ring(450, '250-90*abs(sin(0.7*t))', '4+30*abs(cos(0.7*t))', 'rose', 6, { w: 4 }), text(450, 420, 'football', 'ink', 22, 'c', 5), text(450, 465, '$1,\\;0,\\;1$', 'blue', 30, 'c', 6.5),
            ...torus(770, 250, 1.15, 7), { t: 'mover', x: '770+105*cos(1.3*t)', y: '252+55*sin(1.3*t)', r: 8, col: 'gold', trail: 4.9, at: 7.3 }, { t: 'mover', x: '770+13*cos(2*t)', y: '297+32*sin(2*t)', r: 7, col: 'rose', trail: 3.2, at: 7.5 }, text(770, 420, 'tyre', 'ink', 22, 'c', 7), text(770, 465, '$1,\\;2,\\;1$', 'lime', 30, 'c', 7.7), text(480, 515, '$\\beta_0$ pieces, $\\beta_1$ loops, $\\beta_2$ hollows', 'dim', 21, 'c', 1)] },
        { k: 'q', q: 'A T-shirt, as a surface, has four openings: neck, two sleeves, bottom. Its $\\beta_1$ is', qn: 'A T-shirt, seen as a surface, has four openings: neck, two sleeves and the bottom. How many independent loops has it?', o: ['$1$', '$2$', '$3$', '$4$'], c: 2, a: '$\\beta_1=3$',
          fig: [{ t: 'art', x: 750, y: 290, paths: [{ d: 'M-40 -120L-130 -75L-105 -15L-70 -32V130H70V-32L105 -15L130 -75L40 -120Q0 -85 -40 -120Z', col: 'blue', w: 4, fill: 'rgba(140,200,255,.14)' }] }, { t: 'art', x: 750, y: 290, paths: [{ d: 'M-40 -120Q0 -85 40 -120M-130 -75L-105 -15M130 -75L105 -15M-70 130H70', col: 'rose', w: 7 }] }],
          w: ['There is a loop round each opening: four in all', 'But the one round the bottom can be slid up until it is the other three together', '$4$ counts a loop that is not independent; $1$ sees only the tunnel for your body'],
          an: "Three. There's a loop round each opening, four of them. But slide the bottom one upwards, and it becomes the other three joined together. Four forgets that, and one sees only the tunnel for your body." },
        { k: 'draw', h: 'What is a hole, exactly?',
          n: "How can a computer count holes? Build the shape from points, edges and filled triangles. The boundary of an edge is its end, minus its start. Walk round a loop and add those up. Everything cancels: nought. Such a loop is a cycle. This one is the rim of a filled triangle, so it is no hole. This one goes round nothing. That is a hole: a cycle which is not the boundary of anything.",
          items: [art('M110 440L310 440L210 250Z', 'rgba(0,0,0,0)', 1, { fill: 'rgba(112,178,138,.5)' }), ...[[1, 2], [2, 3], [1, 3], [2, 4], [3, 4]].map(([a, b], i) => art(seg(a, b), 'ink', 1 + i * .12, { w: 4 })), ...[1, 2, 3, 4].map(i => disc(Q[i][0], Q[i][1], 9, 'gold2', 1)), text(90, 462, '$1$', 'gold2', 23, 'c', 1), text(325, 466, '$2$', 'gold2', 23, 'c', 1), text(192, 226, '$3$', 'gold2', 23, 'c', 1), text(432, 228, '$4$', 'gold2', 23, 'c', 1),
            text(478, 190, '$\\partial[1,2]=2-1$', 'blue', 24, 'l', 2), text(478, 250, '$(2-1)+(3-2)+(1-3)=0$', 'blue', 22, 'l', 3.5), lap([Q[1], Q[2], Q[3]], 3, 3, 'blue', { until: 7 }), text(478, 345, 'a cycle, but filled: no hole', 'green', 23, 'l', 6), lap([Q[2], Q[4], Q[3]], 3, 7, 'rose'), art(seg(2, 4) + `L${Q[3].join(' ')}L${Q[2].join(' ')}`, 'rose', 7, { w: 6 }), text(478, 405, 'a cycle round nothing: a hole', 'rose', 23, 'l', 8)] },
        { k: 'eq', h: 'Holes are ranks', lines: ['\\partial\\partial=0', '\\beta_k=\\dim\\ker\\partial_k-\\operatorname{rank}\\partial_{k+1}', '\\beta_0=V-\\operatorname{rank}\\partial_1', '\\beta_1=(E-\\operatorname{rank}\\partial_1)-\\operatorname{rank}\\partial_2'], box: 1, at: [1, 2, 4, 5], note: 'For points and edges, $\\operatorname{rank}\\partial_1=V-(\\text{number of pieces})$.',
          n: "Now put that into matrices of noughts, ones and minus ones. A boundary has no boundary itself. So the holes are the cycles, minus the filled ones. Two ranks, and you're done. Pieces: points minus the rank of the first map. Loops: edges minus that rank, minus the rank of the second. The dimension never matters." },
        { k: 'calc', h: 'Two pieces and a strip', q: 'Points $1$ to $8$. Edges $12,13,23,24,34,35,45,46,56$ and $78$. Triangles $123$ and $345$ are filled. Find $\\beta_0$ and $\\beta_1$.',
          qn: 'Eight points, and ten edges. Two of the triangles are filled. Find the number of pieces, and the number of holes.',
          fig: (() => { const p = [[590, 330], [650, 210], [710, 330], [770, 210], [830, 330], [890, 210], [670, 430], [830, 430]], s = L => L.map(([a, b]) => `M${p[a - 1].join(' ')}L${p[b - 1].join(' ')}`).join(''), tri = (a, b, c) => `M${p[a - 1].join(' ')}L${p[b - 1].join(' ')}L${p[c - 1].join(' ')}Z`; return [art(tri(1, 2, 3) + tri(3, 4, 5), 'rgba(0,0,0,0)', null, { fill: 'rgba(112,178,138,.5)' }), art(s([[1, 2], [1, 3], [2, 3], [2, 4], [3, 4], [3, 5], [4, 5], [4, 6], [5, 6], [7, 8]]), 'ink', null, { w: 4, len: 260 }), ...p.map((q, i) => disc(q[0], q[1], 8, 'gold2')), ...p.map((q, i) => text(q[0], q[1] + ([1, 3, 5].includes(i) ? -24 : 26), `$${i + 1}$`, 'gold2', 20)), text(710, 250, 'hole', 'rose', 19, 'c', null, { step: 3 }), text(830, 250, 'hole', 'rose', 19, 'c', null, { step: 3 })]; })(),
          steps: [
            { s: '$\\operatorname{rank}\\partial_1=V-(\\text{pieces})=8-2=6$', why: 'the edge $78$ is a piece of its own', n: 'Count the pieces first: the strip, and the lonely edge. So the rank is eight minus two, six. Write seven here, and the rest is wrong.' },
            { s: '$\\beta_0=8-6=2$', why: 'pieces', n: 'Beta nought is eight minus six. Two pieces, of course.' },
            { s: 'Cycles: $E-6=10-6=4$', why: 'independent loops, filled or not', n: 'Cycles: ten edges minus six. Four independent loops.' },
            { s: '$\\operatorname{rank}\\partial_2=2$, so $\\beta_1=4-2=2$', why: 'two different triangles are filled', n: 'Two of them are filled, so two holes are left: two three four, and four five six.' },
            { s: 'Check: $\\chi=8-10+2=0=\\beta_0-\\beta_1$', why: "Euler's number", n: "Check it with Euler. Eight minus ten plus two is nought, and so is two minus two. That line catches most mistakes." } ] },
        { k: 'tip', more: true, h: "Why Euler's number never changes", p: 'With $c_k$ blocks and $r_k=\\operatorname{rank}\\partial_k$: $\\;\\beta_k=(c_k-r_k)-r_{k+1}$. In $\\beta_0-\\beta_1+\\beta_2-\\dots$ every rank comes twice, with opposite signs. What is left is $V-E+F$.',
          n: "Why does that work? In the alternating sum of the betas, every rank turns up twice, once with plus and once with minus. What's left is points minus edges plus faces. So Euler's number doesn't care how you cut the shape up, because the holes don't." },
        { k: 'q', q: 'A connected network has $12$ points and $18$ edges, nothing filled. Its $\\beta_1$ is', qn: 'A connected network has twelve points and eighteen edges, and nothing is filled. How many independent loops has it?', o: ['$6$', '$7$', '$8$', '$18$'], c: 1, a: '$18-(12-1)=7$',
          fig: (() => { const p = rng(6, i => [750 + 130 * Math.cos(i * TAU / 6), 290 + 130 * Math.sin(i * TAU / 6)].map(r1)).concat(rng(6, i => [750 + 66 * Math.cos(i * TAU / 6), 290 + 66 * Math.sin(i * TAU / 6)].map(r1))), s = (a, b) => `M${p[a].join(' ')}L${p[b].join(' ')}`; return [art(rng(6, i => s(i, (i + 1) % 6) + s(i + 6, (i + 1) % 6 + 6) + s(i, i + 6)).join(''), 'blue', null, { w: 3.4, len: 140 }), ...p.map(q => disc(q[0], q[1], 7, 'gold2'))]; })(),
          w: ['A connected network has rank $V-1=11$, so $18-11=7$ loops', 'In the picture: six rooms round the edge and one in the middle', '$6$ is $18-12$: it forgets that the rank is one less than the number of points'],
          an: "Seven. The rank is one less than the number of points, eleven. Count the rooms in the picture: six round the edge, one in the middle. Six is eighteen minus twelve, which forgets that one." } ] },

      { t: 'The shape of a cloud', sub: 'Holes that last', s: [
        { k: 'draw', h: 'Growing balls',
          n: "Now data. A cloud of points, and points alone have no holes. So let a ball grow round each of them. Where two balls touch, join the points. Where three are all joined, fill the triangle. The islands merge, one by one. And there: the ring closes, and a loop is born. Another shows up beside it, and is gone again at once. I'll stop drawing the balls now, they're too fat. The big loop is still there. Only now is the middle filled, and it dies.",
          items: [...cloud(2), ...CLOUD.map((p, i) => disc(p[0], p[1], 5.5, 'gold2', 0 + i * .03)), arr(575, 470, 925, 470, 'dim', 2, { w: 2 }), text(750, 497, 'diameter of the balls, $r$', 'dim', 19, 'c', 2), text(575, 128, 'pieces', 'gold', 20, 'l', 2), ...DEAD.concat(262).map((d, i) => bar(0, d, 150 + 11 * i, 'gold', 2, 4)), bar(BIG[0], BIG[1], 410, 'rose', 2, 9), bar(SMALL[0], SMALL[1], 436, 'rose', 2, 9), text(575, 410, 'loops', 'rose', 20, 'l', 6)] },
        { k: 'tip', h: 'How to read the bars', p: 'A bar starts where a hole is born and ends where it dies. Long bars: shape, there at many scales. Short bars: probably noise. Two long bars for pieces mean two islands.',
          n: "Each bar runs from birth to death. A long bar is there at many scales, so it's probably real. Short ones are probably noise. But no bar says what caused it." },
        { k: 'calc', h: 'The clock', q: 'Twelve points sit evenly on a circle of radius $1$, like the hours on a clock. Points are joined when they are at most $r$ apart. At which $r$ is the loop born, and at which $r$ does it die?',
          qn: 'Twelve points sit evenly on a circle of radius one, like the hours on a clock. At which distance is the loop born, and at which does it die?',
          fig: [...rng(12, i => disc(...CK(i), 7, 'gold2')), ...rng(12, i => text(...CK(i, 163), String(i || 12), 'dim', 19)), art(rng(12, i => `M${CK(i).join(' ')}L${CK(i + 1).join(' ')}`).join(''), 'rose', null, { w: 4, len: 90, step: 0 }), art(`M${CK(0).join(' ')}L${CK(3).join(' ')}L${CK(6).join(' ')}Z`, 'dim', null, { w: 2.4, step: 1, fill: 'rgba(159,179,164,.15)' }), art(`M${CK(0).join(' ')}L${CK(4).join(' ')}L${CK(8).join(' ')}Z`, 'green', null, { w: 5, step: 2, fill: 'rgba(112,178,138,.4)' })],
          steps: [
            { s: 'Born: $r=2\\sin15^\\circ=0.518$', why: 'neighbours are $30^\\circ$ apart; all twelve sides come at once', n: 'Neighbours are thirty degrees apart, so their distance is two sine of fifteen degrees. Zero point five one eight. All twelve sides appear at once.' },
            { s: 'To fill the middle, a triangle must hold the centre', why: 'smaller triangles only thicken the rim', n: "When does it die? Small triangles only thicken the rim. You need one that holds the centre. This one just reaches it, and its longest side is two." },
            { s: 'Smallest such: hours $12,4,8$', why: 'no gap may be more than $120^\\circ$', n: 'The best one spreads its corners evenly: twelve, four and eight. Each side spans a hundred and twenty degrees.' },
            { s: 'Dies: $r=2\\sin60^\\circ=\\sqrt3=1.73$', why: 'not $2$, the diameter', n: "So it dies at two sine of sixty degrees, root three. Not at two, where most people put it." } ] },
        { k: 'draw', h: 'A tyre in the head of a rat',
          n: "Now the best one. Rats have grid cells. Each fires at certain spots, which form a honeycomb over the floor. In twenty twenty two a group in Norway recorded about a hundred and fifty of them at once. Every moment is one point, in a hundred and fifty dimensions. Out came these bars: two long ones for loops, and one for a hollow. You know that shape. The rat walks over the floor, and its brain walks round a tyre.",
          items: [{ t: 'rect', x: 60, y: 160, w: 380, h: 260, col: 'dim', at: 1 }, ...hexes.map((p, i) => disc(p[0], p[1], 19, 'rgba(232,189,98,.42)', 2)), text(250, 448, 'where one cell fires', 'gold', 20, 'c', 2), { t: 'mover', x: `250+${RX}`, y: `290+${RY}`, r: 9, col: 'rose', trail: 5, at: 2 },
            ...torus(715, 235, 1.35, 6), { t: 'mover', x: `715+(105+38*cos(6.2832*${RB}))*cos(6.2832*${RA})`, y: `235+(62+14*cos(6.2832*${RB}))*sin(6.2832*${RA})-26*sin(6.2832*${RB})`, r: 9, col: 'rose', trail: 1.6, at: 7 },
            ...[[390, 'loops', 'gold', 560, 880], [412, '', 'gold', 575, 850], [455, 'hollow', 'blue', 690, 890]].flatMap(([y, s, c, a, b]) => [ln(a + 20, y, b + 20, y, c, 5, { w: 9 }), ...(s ? [text(545, y + (s === 'loops' ? 11 : 0), s, c, 20, 'r', 5)] : [])]), text(725, 500, '$\\beta=(1,2,1)$', 'lime', 27, 'c', 6)] },
        { k: 'q', q: 'A cloud gives two long bars for pieces and one long bar for loops. All other bars are short. The likely shape is', qn: 'A cloud gives two long bars for pieces, and one long bar for loops. All the others are short. What does it most likely look like?', o: ['one figure of eight', 'a ring, and a clump apart from it', 'two separate rings', 'a sphere'], c: 1, a: 'A ring and a separate clump',
          fig: [text(590, 180, 'pieces', 'gold', 20, 'l'), ln(600, 210, 900, 210, 'gold', null, { w: 9 }), ln(600, 232, 860, 232, 'gold', null, { w: 9 }), ...rng(5, i => ln(600, 252 + 14 * i, 632 + [14, 4, 20, 0, 9][i], 252 + 14 * i, 'gold', null, { w: 5 })), text(590, 350, 'loops', 'rose', 20, 'l'), ln(650, 380, 830, 380, 'rose', null, { w: 9 }), ln(672, 402, 690, 402, 'rose', null, { w: 5 }), arr(600, 430, 915, 430, 'dim', null, { w: 2 })],
          w: ['Two long bars in dimension $0$: two islands', 'One long bar in dimension $1$: one real loop, so one island is a ring', 'Two rings would need two long loop bars; a figure of eight is one piece with two loops; a sphere has a hollow and no loop'],
          an: "A ring, and a clump beside it. Two long bars for pieces are two islands. One long loop bar is one ring, so the other island is just a clump. A figure of eight has two loops in a single piece." } ] },

      { t: 'Exam practice', sub: 'One question, and the whole story', s: [
        { k: 'xq', ctx: 'A shape is built from points $1$ to $5$, edges $12,13,23,34,35,45$ and the filled triangle $345$.', ctxn: 'A shape is built from five points, six edges, and one filled triangle, as you see in the picture.',
          fig: (() => { const p = [[640, 480], [640, 345], [750, 412], [860, 345], [860, 480]], e = [[1, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 5]]; return [art('M750 412L860 345L860 480Z', 'rgba(0,0,0,0)', null, { fill: 'rgba(112,178,138,.5)' }), art(e.map(([a, b]) => `M${p[a - 1].join(' ')}L${p[b - 1].join(' ')}`).join(''), 'ink', null, { w: 4, len: 200 }), ...p.map(q => disc(q[0], q[1], 9, 'gold2')), ...p.map((q, i) => text(q[0] + [-22, -22, 0, 22, 22][i], q[1] + (i === 2 ? -28 : 0), `$${i + 1}$`, 'gold2', 22))]; })(),
          parts: [
            { q: 'Find $\\operatorname{rank}\\partial_1$ and the number of independent cycles.', qn: 'Find the rank of the first boundary map, and the number of independent cycles.', m: 2, a: ['M1 one piece, so $\\operatorname{rank}\\partial_1=5-1=4$', 'A1 $6-4=2$ cycles'], an: 'It is all one piece, so the rank is five minus one, four. Six edges minus four gives two cycles.' },
            { q: 'Find $\\beta_0$ and $\\beta_1$, and check with $\\chi$.', qn: 'Find beta nought and beta one, and check them with Euler.', m: 3, a: ['B1 $\\beta_0=1$', 'A1 $\\beta_1=2-1=1$ (the triangle $123$)', 'B1 $\\chi=5-6+1=0=1-1$'], an: 'Beta nought is one. One of the two cycles is filled, so beta one is one. The check: five minus six plus one is nought, and so is one minus one.' },
            { q: 'The edge $14$ is added. How does $\\beta_1$ change?', qn: 'The edge from one to four is added. What happens to beta one?', m: 2, a: ['M1 the rank stays $4$, so $7-4=3$ cycles', 'A1 $\\beta_1=3-1=2$: one more'], an: 'The points were connected already, so the rank stays four. Seven minus four is three cycles, one is filled, so beta one is two.' },
            { q: 'A ring has the same $\\beta_0,\\beta_1$. Is this a ring?', qn: 'A plain ring also has one piece and one loop. So is the first shape a ring?', m: 1, a: ['B1 not proved: equal invariants show nothing'], w: 'The same sentence as for colourings: only different values prove something.', an: 'Not proved. Equal invariants show nothing, just as with the pens. This one has a solid flap hanging on it.' } ] },
        { k: 'sum', h: 'Knots and holes', p: ['"Never" needs an invariant: something no move can change', 'Three moves make every redrawing of a knot; a good colouring survives them all', 'Different values prove different. Equal values prove nothing', '$\\beta_k=\\dim\\ker\\partial_k-\\operatorname{rank}\\partial_{k+1}$: cycles minus the filled ones', 'Grow balls round data: long bars are shape, short bars are noise'],
          n: "So: to prove never, find something that can't change. Three pens survive all three moves. Holes are cycles, minus the filled ones: two ranks. And for data, let the balls grow, and trust the long bars. The lectures add the sums behind the Jones polynomial. Now join the ends of a shoelace, and try to cheat." } ] } ] });
})();
