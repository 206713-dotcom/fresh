// Graphs and Counting, topic 4 — Order that cannot be avoided. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: friends and what to watch gold, strangers and the second kind blue, trouble rose, what is proved lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const disc = (g, x, y, r, fill, edge, w) => { g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = w || 2.6; g.stroke(); } };
  const shape = (g, p, fill, edge, w) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = w || 2.6; g.stroke(); } };
  const man = (g, x, y, r, c) => { disc(g, x, y, r, '#14382f', c, 3); disc(g, x, y - r * .27, r * .27, c); g.fillStyle = c; g.beginPath(); g.arc(x, y + r * .6, r * .47, PI, 0); g.closePath(); g.fill(); };

  // three houses, three wells: a smooth path through some points, drawn up to a share k of its length
  const smooth = P => { const L = [], n = P.length; for (let i = 0; i < n - 1; i++) { const a = P[Math.max(0, i - 1)], b = P[i], c = P[i + 1], d = P[Math.min(n - 1, i + 2)]; for (let j = 0; j < 24; j++) { const t = j / 24, t2 = t * t, t3 = t2 * t; L.push([0, 1].map(k => .5 * (2 * b[k] + (c[k] - a[k]) * t + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * t2 + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * t3))); } } L.push(P[n - 1]); return L; };
  const trail = (g, L, k, c, w) => { if (k <= 0) return; const m = Math.max(1, Math.floor(k * (L.length - 1))); g.save(); g.strokeStyle = c; g.lineWidth = w; g.lineJoin = g.lineCap = 'round'; g.beginPath(); for (let i = 0; i <= m; i++) i ? g.lineTo(L[i][0], L[i][1]) : g.moveTo(L[i][0], L[i][1]); g.stroke(); g.restore(); };
  const HO = [[150, 215], [320, 215], [490, 215]], WE = [[150, 400], [320, 400], [490, 400]];
  const WAYS = [[0, [HO[0], WE[0]]], [0, [HO[1], WE[0]]], [1, [HO[1], WE[1]]], [1, [HO[2], WE[1]]], [2, [HO[2], WE[2]]], [2, [HO[0], [200, 150], [330, 122], [500, 130], [575, 200], [565, 330], WE[2]]], [1, [HO[0], [230, 172], [330, 160], [385, 210], [360, 320], WE[1]]], [2, [HO[1], [280, 310], [262, 400], [310, 462], [420, 462], WE[2]]], [0, [WE[0], [190, 470], [290, 505], [385, 490], [410, 440], [425, 360], HO[2]]]].map(([w, p]) => [w, smooth(p)]);
  const CROSS = (() => { const X = [], s = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), L = WAYS[8][1]; WAYS.slice(0, 8).forEach(([, M]) => { for (let i = 1; i < L.length - 1; i++) for (let j = 1; j < M.length - 1; j++) if (s(L[i], L[i + 1], M[j]) * s(L[i], L[i + 1], M[j + 1]) < 0 && s(M[j], M[j + 1], L[i]) * s(M[j], M[j + 1], L[i + 1]) < 0) X.push([...L[i], i / (L.length - 1)]); }); return X; })();
  const WC = C => [C.gold, C.blue, C.green];
  const village = (g, q, k) => { HO.forEach((p, i) => fade(g, k(i), () => { const [x, y] = p; g.fillStyle = '#f0c8b4'; g.fillRect(x - 19, y - 12, 38, 26); g.fillStyle = '#d9705c'; g.beginPath(); g.moveTo(x - 27, y - 11); g.lineTo(x, y - 36); g.lineTo(x + 27, y - 11); g.closePath(); g.fill(); g.fillStyle = '#5d3326'; g.fillRect(x - 5, y, 10, 14); })); WE.forEach((p, i) => fade(g, k(i + 3), () => { const [x, y] = p; disc(g, x, y, 21, '#6f7f86', WC(q.C)[i], 4); disc(g, x, y, 12, '#2b6fa3'); })); };

  // a planar drawing that grows line by line: [from, to, is the second end new?]
  const DV = [[110, 320], [300, 150], [500, 320], [300, 480], [290, 320]], DE = [[0, 1, 1], [1, 2, 1], [2, 3, 1], [3, 0, 0], [0, 4, 1], [4, 1, 0], [4, 2, 0]];
  const PENTA = (r, x, y, a) => Array.from({ length: 5 }, (_, i) => [x + r * Math.cos((a || -PI / 2) + i * 2 * PI / 5), y + r * Math.sin((a || -PI / 2) + i * 2 * PI / 5)]);

  // six guests: colourings by coin, each with a triangle of one colour
  const PAIR = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) PAIR.push([i, j]);
  const TRI = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) TRI.push([i, j, k]);
  const colOf = (c, a, b) => c[PAIR.findIndex(p => p[0] === Math.min(a, b) && p[1] === Math.max(a, b))];
  const same = c => TRI.find(([a, b, d]) => colOf(c, a, b) === colOf(c, b, d) && colOf(c, b, d) === colOf(c, a, d));
  const DINNER = (() => { const r = rng(311), L = []; for (let i = 0; i < 9; i++) L.push(PAIR.map(() => r() < .5 ? 1 : 0)); return L; })();
  const BIG = (() => { const r = rng(43), L = []; for (let i = 0; i < 43; i++) for (let j = i + 1; j < 43; j++) L.push([i, j, r() < .5]); for (let i = L.length - 1; i; i--) { const j = Math.floor(r() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; })();

  // ten numbers with the longest rise and the longest fall that end at each
  const TEN = [3, 2, 1, 7, 6, 4, 10, 9, 8, 5], UD = TEN.map(() => [1, 1]); TEN.forEach((v, i) => { for (let j = 0; j < i; j++) { const k = TEN[j] < v ? 0 : 1; UD[i][k] = Math.max(UD[i][k], UD[j][k] + 1); } });

  // tables of numbers on the board
  const table = (g, q, M, x, y, s, o) => { o = o || {}; const { C, say } = q, n = M.length, m = M[0].length, h = n * s, w = m * s; (o.hl || []).forEach(([r, c, rs, cs, col, a]) => fade(g, a == null ? 1 : a, () => { g.fillStyle = col; g.fillRect(x + c * s + 2, y + r * s + 2, cs * s - 4, rs * s - 4); })); [[x - 6, 1], [x + w + 6, -1]].forEach(([X, d]) => { g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath(); g.moveTo(X + 10 * d, y - 4); g.lineTo(X, y - 4); g.lineTo(X, y + h + 4); g.lineTo(X + 10 * d, y + h + 4); g.stroke(); }); M.forEach((r, i) => r.forEach((v, j) => say(String(v).replace('-', '−'), x + (j + .5) * s, y + (i + .5) * s + 1, o.c ? o.c(i, j) : C.ink, s * .5))); };
  const A = [[0, 1, 1, 0], [1, 0, 1, 0], [1, 1, 0, 1], [0, 0, 1, 0]], A2 = A.map((r, i) => A.map((_, j) => r.reduce((t, v, k) => t + v * A[k][j], 0))), LAP = A.map((r, i) => r.map((v, j) => i === j ? r.reduce((a, b) => a + b) : -v));
  const TAIL = [[95, 190], [95, 430], [285, 310], [450, 310]], TE = [[0, 1], [0, 2], [1, 2], [2, 3]];
  const node = (g, q, p, s, c, r) => { disc(g, ...p, r || 24, '#14382f', c || q.C.gold, 3.4); q.say(s, p[0], p[1] + 1, c || q.C.gold, 24); };

  // the surfer: where each click leads, and how often each page has been seen
  const PAGE = [[140, 185], [450, 185], [295, 435]], OUT = [[1, 2], [2], [0]];
  const SURF = (() => { const r = rng(8123), H = [0], n = [[0, 0, 0]], c = [0, 0, 0]; for (let i = 1; i <= 30000; i++) { const p = H[i - 1]; H.push(r() < .85 ? OUT[p][Math.floor(r() * OUT[p].length)] : Math.floor(r() * 3)); c[H[i]]++; n.push(c.slice()); } return { H, n }; })();

  // networks standing still beside a question
  const lines = (P, E) => E.map(([a, b, col, w, step]) => { const o = { t: 'line', x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], col: col || 'lime', w: w || 3.4 }; return step == null ? o : S(o, step); });
  const dots = (P, labs, col) => P.flatMap((p, i) => [{ t: 'circle', x: p[0], y: p[1], r: labs ? 18 : 10, col: col || 'gold', fill: labs ? '#14382f' : col || 'gold' }].concat(labs ? [T(p[0], p[1] + 1, `$${labs[i]}$`, null, 'ink', 20, 'c')] : []));
  const K33 = [[630, 190], [755, 190], [880, 190], [630, 390], [755, 390], [880, 390]], SQ = [[640, 140], [870, 140], [870, 330], [640, 330]], K4 = [[755, 272], [610, 480], [900, 480], [755, 412]], FIVE = PENTA(155, 260, 315);
  const HUB = Array.from({ length: 16 }, (_, i) => [755 + 150 * Math.cos(-PI / 2 + i * PI / 8), 275 + 150 * Math.sin(-PI / 2 + i * PI / 8)]);

  BVL.add('gc-t4', {
    title: 'Order that cannot be avoided',
    intro: 'Three houses, three wells and one path that will not fit. Six guests who can never be boring, a list of numbers that cannot hide its order, and tables that count walks, trees and importance.',
    chapters: [
      { t: 'The ninth path', sub: 'Three houses and three wells', s: [
        fx('Draw it without crossing',
          N('Three houses, and three wells.', 'Draw a path from every house to every well, so that no two paths cross.', 'Six are easy.', 'With a bit of bending you get seven, and eight.', 'And then the ninth hits a fence, whichever way you go.', "People have tried this for more than a hundred years, on paper, in sand and on napkins.", "It can't be done, and two lines of counting prove it."),
          [T(650, 160, 'paths:', 2, 'dim', 24), T(650, 290, 'the ninth crosses', 4, 'rose', 24), T(650, 400, 'impossible', 6, 'lime', 30)],
          (g, q) => {
            const { on, at, sec, C, say } = q, W = WC(C), t0 = i => i < 6 ? 1 + i * .17 : [0, 0, 0, 0, 0, 0, 3, 3.5, 4][i]; let n = 0; WAYS.forEach(([w, L], i) => { const k = ease(at(t0(i)) / (i < 5 ? .6 : 1.3)); if (k > .98) n++; trail(g, L, k, i === 8 ? C.rose : W[w], i === 8 ? 6 : 5); }); village(g, q, i => on(i < 3 ? i * .1 : .5 + i * .05, .6));
            if (at(4) > 1.2) CROSS.forEach(p => fade(g, .65 + .35 * Math.sin(at(4) * 5), () => { q.line(g, p[0] - 15, p[1] - 15, p[0] + 15, p[1] + 15, C.red, 6); q.line(g, p[0] - 15, p[1] + 15, p[0] + 15, p[1] - 15, C.red, 6); disc(g, p[0], p[1], 27, null, C.red, 3.4); }));
            fade(g, on(1.3), () => say(String(Math.min(8, n)), 790, 158, C.gold, 46));
          }),
        { k: 'pts', h: 'By the end you can',
          p: ['Prove that a network cannot be drawn flat', 'Find order in any crowd and in any list', 'Count walks and triangles with a table', 'Count trees with a determinant, and rank pages'],
          n: N('Some things refuse to be tidy.', 'Others refuse to be messy, and that will be the bigger surprise.', 'And then you get a table that does your counting for you.') },
      ] },

      { t: 'Count the faces', sub: 'Euler’s formula', s: [
        fx('Two, for ever',
          N('Draw something flat, one line at a time, always in one piece.', 'Count the dots, v, the lines, e, and the faces, f, where the outside is a face too.', 'At the start that is one, zero and one.', 'A new line either brings a new dot, or it joins two old ones and cuts a face in two.', 'So e goes up by one, and so does v or f.', 'And v minus e plus f is always two.'),
          [T(590, 465, '$v-e+f = 2$', 5, 'lime', 34)],
          (g, q) => {
            const { on, at, sec, C, say } = q, k = cl(at(2.6) / (sec(5) - sec(2.6))) * DE.length, n = Math.floor(k), f = ease((k - n) * 1.5), F = ['rgba(232,189,98,.3)', 'rgba(140,200,255,.34)', 'rgba(159,224,182,.34)']; let v = 1, e = 0, fc = 1; DE.forEach(([a, b, w], i) => { if (i < n) { e++; w ? v++ : fc++; } });
            fade(g, on(1), () => say('outside', 120, 480, C.dim, 20)); if (n > 3) shape(g, n > 5 ? (n > 6 ? [DV[0], DV[4], DV[2], DV[3]] : [DV[0], DV[4], DV[1], DV[2], DV[3]]) : [DV[0], DV[1], DV[2], DV[3]], F[0]); if (n > 5) shape(g, [DV[0], DV[4], DV[1]], F[1]); if (n > 6) shape(g, [DV[1], DV[4], DV[2]], F[2]);
            DE.forEach(([a, b], i) => { const z = i < n ? 1 : i === n ? f : 0; if (z > 0) q.line(g, ...DV[a], mix(DV[a][0], DV[b][0], z), mix(DV[a][1], DV[b][1], z), i === n ? C.ink : C.lime, 5); }); DV.forEach((p, i) => { const j = DE.findIndex(x => x[1] === i && x[2]); if (i === 0 || j < n) fade(g, i ? 1 : on(0), () => disc(g, ...p, 12, C.gold)); });
            [['v', 'dots', v, C.gold], ['e', 'lines', e, C.lime], ['f', 'faces', fc, C.blue]].forEach(([s, w, x, c], i) => fade(g, on(1 + i * .28), () => { say(s, 605, 160 + i * 66, c, 30); say(w, 640, 160 + i * 66, C.dim, 21, 'left'); say(String(x), 790, 160 + i * 66, c, 42); })); fade(g, on(2.4), () => say(`${v} − ${e} + ${fc} = ${v - e + fc}`, 590, 385, C.ink, 30, 'left'));
          }),
        { k: 'eq', h: 'Too many lines',
          lines: ['3f\\le2e\\quad\\text{(each face has 3 sides or more)}', 'f = 2-v+e\\;\\Rightarrow\\;e\\le3v-6', '\\text{no triangles: }4f\\le2e\\;\\Rightarrow\\;e\\le2v-4'], box: 1, at: [1, 2, 3],
          note: 'For a simple flat network with $v\\ge3$.',
          n: N('Now turn that into a limit.', 'Every face has at least three sides, and every line borders at most two faces, so three f is at most two e.', 'Put Euler in, and e is at most three v minus six.', 'If there are no triangles, each face has four sides or more, and the limit drops to two v minus four.') },
        { k: 'calc', h: 'Houses and wells', q: 'Prove that three houses and three wells cannot all be joined without a crossing.',
          qn: 'Prove that three houses and three wells cannot all be joined without a crossing.',
          fig: lines(K33, [0, 1, 2].flatMap(a => [3, 4, 5].map((b, i) => [a, b, ['gold', 'blue', 'green'][i]]))).concat(K33.slice(0, 3).map(p => ({ t: 'rect', x: p[0] - 14, y: p[1] - 14, w: 28, h: 28, col: 'rose', fill: 'rose' })), dots(K33.slice(3), null, 'blue'), [T(755, 145, 'houses', null, 'rose', 20, 'c'), T(755, 435, 'wells', null, 'blue', 20, 'c')]),
          steps: [
            { s: '$v = 6$, $\\;e = 3\\times3 = 9$', why: 'every house to every well', n: 'Six dots, and nine lines.' },
            { s: 'Limit $3v-6 = 12$: says nothing', why: '$9\\le12$', n: 'The first limit is twelve, and nine is less than that. So it sees nothing wrong.' },
            { s: 'No triangles: two houses are never joined', why: 'a triangle would need two of a kind', n: 'But look for triangles. A triangle would need two houses joined, or two wells, and there are none. So you may use the sharper limit.' },
            { s: '$2v-4 = 8<9$. Impossible', why: 'one line too many', n: 'Two times six, minus four: eight. You need nine. One path too many, for ever, on any sheet of paper.' } ] },
        fx('Buy a mug',
          N('On a coffee mug, though, it works.', 'A handle is a bridge.', 'The ninth path climbs onto it here, passes over the fence, and comes down on the other side.', "So the counting wasn't about the paths at all.", 'It was about the surface: with one handle, v minus e plus f can be zero instead of two.'),
          [T(650, 430, '$v-e+f = 0$', 4, 'gold', 30)],
          (g, q) => {
            const { on, at, C, say } = q, W = WC(C), X = CROSS[0], L = WAYS[8][1], a = X[2] - .085, b = X[2] + .1, P = z => L[Math.round(cl(z) * (L.length - 1))], p = P(a), r = P(b), mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2, dx = r[0] - p[0], dy = r[1] - p[1], d = Math.hypot(dx, dy), nx = dy / d, ny = -dx / d, s = nx > 0 ? 1 : -1, top = [mx + nx * s * 12, my + ny * s * 12], B = z => [0, 1].map(i => (1 - z) ** 2 * p[i] + 2 * z * (1 - z) * top[i] + z * z * r[i]), arch = Array.from({ length: 30 }, (_, i) => B(i / 29));
            WAYS.slice(0, 8).forEach(([w, M]) => fade(g, on(0), () => trail(g, M, 1, W[w], 4.4))); const k = at(2) / 2.6; trail(g, L.slice(0, Math.round(a * (L.length - 1)) + 1), cl(k * 3), C.rose, 6);
            fade(g, on(1), () => { trail(g, arch, 1, '#c9d6cf', 38); trail(g, arch, 1, '#3c6457', 30); [p, r].forEach(z => disc(g, z[0], z[1], 19, '#3c6457', '#c9d6cf', 4)); }); trail(g, arch, cl(k * 3 - 1), C.rose, 7); trail(g, L.slice(Math.round(b * (L.length - 1))), cl(k * 3 - 2), C.rose, 6); village(g, q, () => on(0));
            fade(g, on(.3), () => { g.strokeStyle = '#e9efe2'; g.lineWidth = 20; g.beginPath(); g.ellipse(856, 245, 36, 48, 0, -PI * .6, PI * .6); g.stroke(); g.fillStyle = '#e9efe2'; g.beginPath(); g.moveTo(690, 165); g.lineTo(850, 165); g.lineTo(840, 320); g.quadraticCurveTo(836, 342, 812, 342); g.lineTo(728, 342); g.quadraticCurveTo(704, 342, 700, 320); g.closePath(); g.fill(); g.fillStyle = '#5b3a26'; g.beginPath(); g.ellipse(770, 167, 78, 15, 0, 0, 7); g.fill(); g.strokeStyle = '#e9efe2'; g.lineWidth = 6; g.stroke(); });
            fade(g, on(1) * (.5 + .5 * Math.sin(at(1) * 5)) * (1 - on(3)), () => { g.strokeStyle = C.rose; g.lineWidth = 6; g.beginPath(); g.ellipse(856, 245, 54, 66, 0, -PI * .55, PI * .55); g.stroke(); });
          }),
        { k: 'tip', warn: true, h: 'The limit only says no', wrong: '$9\\le3\\cdot6-6$, so it can be drawn flat.',
          p: 'Few lines prove nothing: houses and wells pass that test and still fail. To show that a network is flat, draw it. Kuratowski (1930): it fails exactly when it hides houses and wells, or five dots all joined ($10>3\\cdot5-6$).',
          n: N('A trap: nine is below twelve, so it can be drawn.', 'No.', 'Too many lines is a proof that you cannot.', 'Few lines prove nothing at all.', 'And only two villains exist: houses and wells, and five towns all joined, each perhaps with extra dots on its lines.'), strikeAt: 1 },
        fx('Six colours for any map',
          N('The limit also colours maps.', 'If e is at most three v minus six, then the average dot has fewer than six lines.', 'So some country has at most five neighbours.', 'Take it out, and colour the rest.', 'Put it back: five neighbours use at most five colours, so a sixth is free.', 'With more work four are enough, but that proof, in nineteen seventy six, needed a computer.'),
          [T(590, 180, '$\\dfrac{2e}v\\le6-\\dfrac{12}v<6$', 1, 'ink', 27), T(590, 290, 'at most $5$ neighbours', 2, 'gold', 24), T(590, 440, 'one colour is free', 4, 'lime', 25)],
          (g, q) => {
            const { on, at, C } = q, x = 290, y = 315, COL = ['#8cc8ff', '#f6a58a', '#9fe0b6', '#c9b4ff', '#e8bd62', '#e4eeb2'], ring = (r0, r1, a, b) => { const L = []; for (let i = 0; i <= 14; i++) { const t = mix(a, b, i / 14), w = r1 + 9 * Math.sin(t * 5 + 1); L.push([x + w * Math.cos(t), y + w * Math.sin(t)]); } for (let i = 14; i >= 0; i--) { const t = mix(a, b, i / 14), w = r0 + 7 * Math.sin(t * 4); L.push([x + w * Math.cos(t), y + w * Math.sin(t)]); } return L; };
            for (let i = 0; i < 5; i++) { const a = -PI / 2 + i * 2 * PI / 5, b = a + 2 * PI / 5, k = on(3.3 + i * .1); shape(g, ring(78, 190, a, b), '#21493c', '#0d2019', 5); fade(g, k, () => shape(g, ring(78, 190, a, b), COL[i], '#0d2019', 5)); }
            const off = on(3) * (1 - on(4, 1.1)), c = Array.from({ length: 50 }, (_, i) => { const t = i / 50 * 2 * PI, w = 78 + 7 * Math.sin(t * 4); return [x + w * Math.cos(t), y + w * Math.sin(t) - off * 30]; }); fade(g, 1 - off * .9, () => { shape(g, c, on(4.5) > 0 ? COL[5] : '#21493c', at(2) > 0 ? C.gold : '#0d2019', 5); }); 
            COL.forEach((v, i) => fade(g, on(4 + i * .07), () => { disc(g, 608 + i * 50, 370, 18, v, i === 5 ? C.ink : null, 4); if (i < 5) { q.line(g, 594 + i * 50, 384, 622 + i * 50, 356, '#14241e', 4); } }));
          }),
        { k: 'q', q: 'A connected flat network has $10$ dots, and $3$ lines meet at each. How many faces does it have?', qn: 'A connected flat network has ten dots, and three lines meet at each. How many faces does it have?',
          o: ['$6$', '$7$', '$22$', '$15$'], c: 1, a: '$f = 7$',
          w: ['Each line has two ends: $e = \\frac{10\\times3}2 = 15$', '$f = 2-10+15 = 7$, with the outside', '$22$ takes $e = 30$; $6$ forgets the outside; $15$ is $e$ itself'],
          fig: lines([...PENTA(150, 755, 300), ...PENTA(72, 755, 300)], [0, 1, 2, 3, 4].flatMap(i => [[i, (i + 1) % 5], [i, i + 5], [i + 5, (i + 1) % 5 + 5]])).concat(dots([...PENTA(150, 755, 300), ...PENTA(72, 755, 300)])),
          an: 'Seven. Ten times three is thirty ends, so fifteen lines. Then f is two, minus ten, plus fifteen. Twenty two forgets that each line has two ends, and six forgets the outside.' },
      ] },

      { t: 'Six guests', sub: 'Order in every crowd', s: [
        fx('You cannot be boring',
          N('Now try to make a mess.', 'Six people sit down to dinner, and every two either know each other, gold, or are strangers, blue.', 'However you choose, three of them all know each other, or three are all strangers.', 'Look at Ann: five lines in two colours, so at least three share a colour, say gold, to B, C and D.', 'If any two of those know each other, they close a gold triangle with Ann.', 'If none do, then B, C and D are a blue triangle.', 'So there is no way out.'),
          [T(600, 160, 'know each other', 1, 'gold', 22), T(600, 200, 'strangers', 1.4, 'blue', 22), T(600, 300, '$5 = 3+2$ at worst', 3, 'ink', 24), T(600, 360, 'gold: with Ann', 4, 'gold', 24), T(600, 410, 'blue: $B$, $C$, $D$', 5, 'blue', 24), T(600, 475, 'always a triangle', 6, 'lime', 26)],
          (g, q) => {
            const { on, at, sec, C, say } = q, P = i => [300 + 175 * Math.cos(-PI / 2 + i * PI / 3), 315 + 175 * Math.sin(-PI / 2 + i * PI / 3)], A1 = [1, 2, 3], seg = (a, b, c, w, k) => { const p = P(a), r = P(b); if (k > 0) q.line(g, ...p, mix(p[0], r[0], k), mix(p[1], r[1], k), c, w); };
            if (at(3) < 0) { const per = (sec(3) - sec(1.5)) / DINNER.length, k = Math.max(0, at(1.5) / per), n = Math.min(DINNER.length - 1, Math.floor(k)), c = DINNER[n], h = at(2) > 0 && k - n > .25 ? same(c) : null; if (h) { g.save(); g.globalAlpha *= .22; shape(g, h.map(P), colOf(c, h[0], h[1]) ? C.gold : C.blue); g.restore(); } PAIR.forEach(([a, b], i) => { const on3 = h && h.includes(a) && h.includes(b); seg(a, b, c[i] ? C.gold : C.blue, on3 ? 9 : 3.4, on(1 + i * .03, .6)); }); }
            else { PAIR.forEach(([a, b]) => seg(a, b, 'rgba(228,238,178,.16)', 2, 1)); if (at(5) > 0) { g.save(); g.globalAlpha *= .22 * on(5.3); shape(g, A1.map(P), C.blue); g.restore(); } [1, 2, 3, 4, 5].forEach((b, i) => seg(0, b, i < 3 ? C.gold : C.blue, i < 3 ? 6 : 3.4, on(3 + i * .09, .6))); const tri = [[1, 2], [2, 3], [1, 3]]; if (at(4) > 0 && at(5) < 0) { const j = Math.floor(at(4) / 1.3) % 3, e = tri[j]; g.save(); g.globalAlpha *= .22; shape(g, [0, ...e].map(P), C.gold); g.restore(); seg(...e, C.gold, 8, ease(at(4) % 1.3 / .5)); } if (at(5) > 0) tri.forEach((e, i) => seg(...e, C.blue, 8, on(5 + i * .2, .7))); }
            for (let i = 0; i < 6; i++) fade(g, on(.5 + i * .06, .5), () => { const hot = at(3) > 0 && i < 4; man(g, ...P(i), 23, hot ? C.gold2 : C.ink); if (hot) { const p = P(i), d = [[50, -8], [38, -10], [38, 12], [40, 10]][i]; say(['Ann', 'B', 'C', 'D'][i], p[0] + d[0], p[1] + d[1], C.gold2, 23); } });
          }),
        { k: 'draw', h: 'Five can escape',
          n: N('With five people you can still get away.', 'Sit them in a circle, where neighbours know each other.', 'Everyone else is a stranger, and there is no triangle of one colour.', 'So six is the exact number, and we write R of three, three.', 'Frank Ramsey proved in general that these numbers always exist.'),
          items: [...lines(FIVE, [0, 1, 2, 3, 4].map(i => [i, (i + 1) % 5, 'gold', 5])).map((o, i) => Object.assign(o, { at: 1 + i * .12 })), ...lines(FIVE, [0, 1, 2, 3, 4].map(i => [i, (i + 2) % 5, 'blue', 5])).map((o, i) => Object.assign(o, { at: 2 + i * .1 })), ...FIVE.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 19, col: 'ink', fill: '#14382f', at: i * .1 })), T(530, 210, '$R(3,3) = 6$', 3, 'gold', 34), T(530, 285, '$R(s,t)\\le R(s-1,t)$', 4, 'ink', 24), T(615, 325, '$+\\,R(s,t-1)$', 4, 'ink', 24), T(530, 385, 'Ann again: many gold lines,', 4.3, 'dim', 20), T(530, 418, 'or many blue ones', 4.3, 'dim', 20)] },
        { k: 'calc', h: 'Seventeen letter writers', q: 'Every two of $17$ people write to each other, always about one of three subjects. Show that some three all write to each other about the same subject.',
          qn: 'Every two of seventeen people write to each other, always about one of three subjects. Show that some three of them all write about the same subject.',
          fig: lines([[755, 275], ...HUB], HUB.map((_, i) => [0, i + 1, i < 6 ? 'gold' : 'dim', i < 6 ? 3 : 2])).concat(HUB.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 9, col: i < 6 ? 'gold' : 'dim', fill: i < 6 ? 'gold' : '#14382f' })), [{ t: 'circle', x: 755, y: 275, r: 17, col: 'ink', fill: '#14382f' }], [S({ t: 'line', x1: HUB[1][0], y1: HUB[1][1], x2: HUB[4][0], y2: HUB[4][1], col: 'rose', w: 4, dash: [8, 7] }, 1), S(T(905, 450, 'six people', null, 'gold', 20, 'r'), 0)]),
          steps: [
            { s: 'One person writes $16$ letters in $3$ subjects: at least $6$ share one', why: '$3\\times5 = 15<16$', n: 'Start with one person again. Sixteen partners, three subjects. Five of each would only make fifteen, so at least six share a subject. Say art.' },
            { s: 'If two of these six also write about art: done', why: 'they close a triangle', n: 'If any two of those six write to each other about art, you have your three.' },
            { s: 'If not, these six use only two subjects', why: 'art is gone', n: 'If not, art has vanished among them. Six people, and only two subjects left.' },
            { s: '$R(3,3) = 6$: three of them share one $\\;\\blacksquare$', why: 'the dinner party', n: "And that's the dinner party you have just solved. A big problem that folds down into the small one: remember that move." } ] },
        fx('Then the aliens come',
          N('For four of a kind, you need exactly eighteen people.', 'For five, nobody knows: at least forty three, and at most forty six.', 'Could a computer just try them all?', 'Forty three people make nine hundred and three pairs, and the number of colourings has two hundred and seventy two digits.', 'Erdős said: if aliens demand this number within a year, put every computer on Earth to work.', 'If they ask for six of a kind, attack first.'),
          [T(590, 160, '$R(4,4) = 18$', 0, 'ink', 29), T(590, 225, '$43\\le R(5,5)\\le46$', 1, 'gold', 29), T(590, 330, '$2^{903}$ colourings', 3, 'ink', 26), T(590, 370, 'a number with $272$ digits', 3.5, 'dim', 20), T(590, 460, '$R(6,6)$: run', 5, 'rose', 28)],
          (g, q) => {
            const { on, at, sec, C } = q, P = i => [300 + 190 * Math.cos(-PI / 2 + i * 2 * PI / 43), 318 + 190 * Math.sin(-PI / 2 + i * 2 * PI / 43)], k = cl(at(1) / (sec(3.6) - sec(1))), m = Math.floor(k * k * BIG.length); g.lineCap = 'round'; for (let pass = 0; pass < 2; pass++) { g.strokeStyle = pass ? 'rgba(232,189,98,.5)' : 'rgba(140,200,255,.42)'; g.lineWidth = 1.5; g.beginPath(); for (let i = 0; i < m; i++) { const [a, b, c] = BIG[i]; if (c !== !!pass) continue; g.moveTo(...P(a)); g.lineTo(...P(b)); } g.stroke(); }
            const n18 = at(1) < 0; for (let i = 0; i < 43; i++) if (!n18 || i < 18) fade(g, on(n18 ? i * .03 : 1 + (i - 18) * .01, .4), () => { const p = P(n18 ? i * 43 / 18 : i); disc(g, ...p, n18 ? 10 : 7, C.gold2); }); if (n18) for (let i = 0; i < 18; i++) for (let j = i + 1; j < 18; j++) fade(g, on(.3) * .5, () => q.line(g, ...P(i * 43 / 18), ...P(j * 43 / 18), (i * 7 + j * 5) % 3 ? C.gold : C.blue, 1.6));
          }),
        fx('A list cannot hide either',
          N('Any ten different numbers contain four that rise, or four that fall, though not always side by side.', 'Under each number, write two lengths: the longest rise that ends there, and the longest fall.', 'No two numbers get the same pair, because the later one makes a rise longer or a fall longer.', 'If nothing went past three, there would be nine boxes, and this list uses all nine.', 'So the tenth number has to break out.', 'Ten, nine, eight, five: four that fall.'),
          [T(711, 120, 'longest rise', 1.2, 'gold', 20, 'c'), T(570, 274, 'fall', 1.5, 'blue', 20, 'r'), T(711, 480, '$10$ numbers, $9$ boxes', 4, 'lime', 23, 'c')],
          (g, q) => {
            const { on, at, sec, C, say } = q, X = i => 70 + i * 40, Y = v => 400 - v * 24, t0 = i => i < 9 ? mix(1.1, 3.6, i / 9) : 4; 
            q.line(g, 48, 400, 455, 400, C.axis, 2); TEN.forEach((v, i) => fade(g, on(i * .06, .5), () => { const hot = at(5) > 0 && [6, 7, 8, 9].includes(i); g.fillStyle = hot ? C.rose : 'rgba(228,238,178,.22)'; g.fillRect(X(i) - 14, Y(v), 28, 400 - Y(v)); say(String(v), X(i), Y(v) - 16, hot ? C.rose : C.ink, 23); })); [7, 8, 9].forEach((i, j) => { const k = on(5 + j * .25, .6); if (k > 0) { const a = [X(i - 1), Y(TEN[i - 1])], b = [X(i), Y(TEN[i])]; q.line(g, ...a, mix(a[0], b[0], k), mix(a[1], b[1], k), C.rose, 5); } });
            const s = 74, x0 = 604, y0 = 172; for (let u = 0; u < 3; u++) for (let d = 0; d < 3; d++) fade(g, on(1.2), () => { g.strokeStyle = 'rgba(228,238,178,.5)'; g.lineWidth = 2.4; g.strokeRect(x0 + u * s, y0 + d * s, s - 6, s - 6); }); [1, 2, 3].forEach(i => fade(g, on(1.3), () => { say(String(i), x0 + (i - .55) * s, y0 - 18, C.gold, 20); say(String(i), x0 - 18, y0 + (i - .55) * s, C.blue, 20); }));
            TEN.forEach((v, i) => { const k = on(t0(i), .8); if (k <= 0) return; const [u, d] = UD[i], tx = x0 + (u - 1) * s + s / 2 - 3, ty = y0 + (d - 1) * s + s / 2 - 3; fade(g, k, () => { say(String(u), X(i), 422, C.gold, 20); say(String(d), X(i), 446, C.blue, 20); }); const out = i === 9; disc(g, mix(X(i), tx, k), mix(Y(v) - 16, out ? y0 + 3 * s + 27 : ty, k) - Math.sin(k * PI) * 40, out ? 22 : 24, out ? C.rose : C.gold); say(String(v), mix(X(i), tx, k), mix(Y(v) - 16, out ? y0 + 3 * s + 27 : ty, k) - Math.sin(k * PI) * 40 + 1, '#14241e', 23); });
          }),
        { k: 'q', q: 'How long must a list of different numbers be, so that it surely contains $6$ that rise or $6$ that fall?', qn: 'How long must a list of different numbers be, so that it surely contains six that rise or six that fall?',
          o: ['$12$', '$25$', '$26$', '$36$'], c: 2, a: '$5\\times5+1 = 26$',
          w: ['Both lengths at most $5$: only $5\\times5 = 25$ pairs', '$25$ numbers can fill them all: $5,4,3,2,1,\\;10,9,8,7,6,\\;\\dots$', '$36$ allows lengths up to $6$, which is what you want to force'],
          fig: [{ t: 'cells', x: 655, y: 150, cell: 42, rows: Array.from({ length: 5 }, () => Array(5).fill('')), cols: Array.from({ length: 5 }, () => Array(5).fill('gold')) }, { t: 'circle', x: 905, y: 255, r: 19, col: 'rose', fill: 'rose' }, T(760, 400, '$25$ boxes, and one more', null, 'dim', 20, 'c')],
          an: 'Twenty six. As long as both lengths are at most five, there are twenty five pairs to give away. One more number, and somebody must reach six. Twenty five is not enough: five falling blocks of five, each higher than the last, use every pair. Thirty six allows a length you were trying to forbid.' },
      ] },

      { t: 'A network in a table', sub: 'Powers count walks', s: [
        fx('Multiply, and you walk',
          N('Put a network in a table: one where two dots are joined, zero where they are not.', 'How many walks of two steps go from dot one to dot two?', 'Run along row one and down column two.', 'Where both show a one, you have a halfway stop: here, only dot three.', 'Adding up those products is exactly how you multiply two tables.', 'So A squared counts the walks of two steps, and A to the n counts the walks of n steps.'),
          [T(715, 116, '$A$', 0, 'ink', 25, 'c'), T(715, 322, '$A^2$', 4, 'ink', 25, 'c'), T(270, 486, '$(A^n)_{ij}$: walks of $n$ steps from $i$ to $j$', 5, 'lime', 23, 'c')],
          (g, q) => {
            const { on, at, C, say } = q; TE.forEach(([a, b], i) => { const k = on(i * .1); if (k > 0) q.line(g, ...TAIL[a], mix(TAIL[a][0], TAIL[b][0], k), mix(TAIL[a][1], TAIL[b][1], k), 'rgba(228,238,178,.6)', 4); });
            const w = (at(3) > 0 ? (at(3) / 1.3) % 3 : -1), way = [0, 2, 1]; if (at(3) > 0) { [[0, 2], [2, 1]].forEach(([a, b]) => q.line(g, ...TAIL[a], ...TAIL[b], C.gold, 7)); } TAIL.forEach((p, i) => fade(g, on(i * .08), () => node(g, q, p, String(i + 1), at(1) > 0 && i < 2 ? C.blue : C.gold))); if (w >= 0 && w < 2) { const a = TAIL[way[Math.floor(w)]], b = TAIL[way[Math.floor(w) + 1]], f = ease(w % 1 * 1.15); disc(g, mix(a[0], b[0], f), mix(a[1], b[1], f), 12, C.ink, '#14241e', 3); }
            const s = 40, x = 635, y = 135; fade(g, on(.2), () => table(g, q, A, x, y, s, { hl: [[0, 0, 1, 4, 'rgba(232,189,98,.3)', on(2)], [0, 1, 4, 1, 'rgba(140,200,255,.3)', on(2.4)]] })); [0, 1, 2, 3].forEach(i => fade(g, on(.5), () => say(String(i + 1), x - 26, y + (i + .5) * s, C.dim, 17))); if (at(3) > 0) fade(g, on(3), () => { g.strokeStyle = C.lime; g.lineWidth = 3.4; g.strokeRect(x + 2 * s + 3, y + 3, s - 6, s - 6); g.strokeRect(x + s + 3, y + 2 * s + 3, s - 6, s - 6); });
            fade(g, on(4), () => table(g, q, A2, x, 342, s, { hl: [[0, 1, 1, 1, 'rgba(228,238,178,.4)']] }));
          }),
        { k: 'calc', h: 'Find the triangles', q: 'A square has one diagonal: lines $12$, $23$, $34$, $41$ and $13$. Count its triangles with the table alone.',
          qn: 'A square has one diagonal. Count its triangles, with the table alone.',
          fig: lines(SQ, [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2, 'gold', 4]]).concat(dots(SQ, ['1', '2', '3', '4']), [S({ t: 'mat', M: [[3, 1, 2, 1], [1, 2, 1, 2], [2, 1, 3, 1], [1, 2, 1, 2]], x: 690, y: 375, s: 34 }, 0), S(T(668, 443, '$A^2 =$', null, 'ink', 20, 'r'), 0)]),
          steps: [
            { s: '$A^2$ has the degrees $3,2,3,2$ on its diagonal', why: 'out along a line, and back', n: 'Square the table. Its diagonal shows the degrees: three, two, three, two. Out along a line, and straight back.' },
            { s: '$(A^3)_{11} = 1+2+1 = 4$', why: 'two-step walks from $1$ to its neighbours $2,3,4$, then home', n: 'A walk of three steps home is two steps to a neighbour, and one step back. For dot one, that is one plus two plus one: four.' },
            { s: 'Diagonal of $A^3$: $4,2,4,2$, sum $12$', why: 'the same for the others', n: 'The others give two, four and two. Twelve in all.' },
            { s: '$12\\div6 = 2$ triangles', why: '$3$ starting dots, $2$ directions', n: 'Each triangle was counted six times: three places to start, and two ways round. So, two triangles. You could see that. In a network of a million dots you could not.' } ] },
        { k: 'q', q: 'The entry $(A^4)_{12}$ is $6$. What does that tell you?', qn: 'In A to the fourth, the entry in row one, column two is six. What does that tell you?',
          o: ['Six walks of $4$ steps lead from $1$ to $2$', 'Six paths, no dot used twice', 'The shortest way has $6$ steps', 'Four lines join $1$ and $2$'], c: 0, a: 'Six walks of $4$ steps',
          w: ['A walk may use a line again and again', 'Paths may not, and $A^n$ cannot tell the difference', 'For the shortest way, look for the first power whose entry is not $0$'],
          fig: lines([[640, 210], [640, 390], [780, 300], [900, 300]], TE).concat(dots([[640, 210], [640, 390], [780, 300], [900, 300]], ['1', '2', '3', '4'])),
          an: 'Six walks of four steps. They may go back and forth along the same line, so they are walks, not paths. For the shortest way, look for the first power where that entry is not zero.' },
      ] },

      { t: 'Count the trees', sub: 'Kirchhoff’s determinant', s: [
        fx('Trees without drawing them',
          N('A spanning tree reaches every dot, without a loop.', 'Here there are three: the tail must stay, and one side of the triangle goes.', 'Kirchhoff counts them without drawing any.', 'Put the degrees on the diagonal, and minus one for every line.', 'Strike out one row, and the same column.', 'The determinant of what is left is the number of trees: three.', 'With all lines allowed between n numbered dots, you get n to the power n minus two.'),
          [T(560, 232, '$L=$', 3, 'ink', 25, 'r'), T(720, 375, '$\\det = 10-4-3 = 3$', 5, 'lime', 27, 'c'), T(480, 490, '$n^{n-2}$ trees on $n$ numbered dots', 6, 'gold', 26, 'c')],
          (g, q) => {
            const { on, at, C } = q, P = TAIL.map(p => [p[0] + 15, p[1] - 15]), k = at(1) > 0 ? Math.floor(at(1) / 1.9) % 3 : -1; TE.forEach(([a, b], i) => { const gone = i === k; fade(g, on(i * .1), () => q.line(g, ...P[a], ...P[b], gone ? 'rgba(246,165,138,.5)' : k >= 0 ? C.lime : 'rgba(228,238,178,.6)', gone ? 3 : k >= 0 ? 8 : 4, gone ? [7, 9] : null)); }); P.forEach((p, i) => fade(g, on(i * .08), () => node(g, q, p, String(i + 1))));
            const s = 50, x = 590, y = 130; fade(g, on(3), () => table(g, q, LAP, x, y, s, { c: (i, j) => i === j ? C.gold : C.ink })); const z = on(4), w = on(4.5); if (z > 0) q.line(g, x - 4, y + 3.5 * s, x - 4 + (4 * s + 8) * z, y + 3.5 * s, C.red, 5); if (w > 0) q.line(g, x + 3.5 * s, y - 4, x + 3.5 * s, y - 4 + (4 * s + 8) * w, C.red, 5); fade(g, on(5), () => { g.strokeStyle = C.lime; g.lineWidth = 4; g.strokeRect(x + 1, y + 1, 3 * s - 4, 3 * s - 4); });
          }),
        { k: 'q', q: 'How many spanning trees does a ring of $9$ dots have?', qn: 'How many spanning trees does a ring of nine dots have?',
          o: ['$1$', '$8$', '$9$', '$9^7$'], c: 2, a: '$9$',
          w: ['A tree on $9$ dots has $8$ lines, and the ring has $9$: leave out any one', '$8$ counts the lines in each tree', '$9^7$ is for all possible lines, not only the ring'],
          fig: (P => lines(P, P.map((_, i) => [i, (i + 1) % 9, i === 1 ? 'rose' : 'lime', i === 1 ? 2 : 4.4])).map((o, i) => i === 1 ? Object.assign(o, { dash: [7, 8] }) : o).concat(dots(P)))(Array.from({ length: 9 }, (_, i) => [755 + 140 * Math.cos(-PI / 2 + i * 2 * PI / 9), 300 + 140 * Math.sin(-PI / 2 + i * 2 * PI / 9)])),
          an: 'Nine. The ring has nine lines, and you break it by leaving out any one of them. Eight is how many lines each tree has. And nine to the seven is the count when every line is allowed, not only the ring.' },
      ] },

      { t: 'Who matters?', sub: 'A surfer who never stops', s: [
        fx('The endless surfer',
          N('Last table: three pages, and links between them.', 'A surfer clicks for ever.', 'With chance eighty five percent they follow a random link, and otherwise they jump to any page at all.', 'The share of time spent on a page is its rank.', 'A and B each have just one link coming in, yet A gets nearly twice as much.', "Its link comes from C, the strongest page, which sends it everything."),
          [T(745, 125, 'share of the time', 3, 'dim', 20, 'c')],
          (g, q) => {
            const { on, at, sec, C, arrow, say } = q, a = Math.max(0, at(1)), n0 = a / .55, k = Math.max(0, a - 7), n = Math.min(30000, n0 + (Math.exp(k * .75) - 1) * 3), i = Math.floor(n), c = SURF.n[i], tot = Math.max(1, i), cols = [C.blue, C.rose, C.gold], share = c.map(v => i ? v / tot : 0);
            OUT.forEach((L, p) => L.forEach(r => { const a1 = PAGE[p], b = PAGE[r], L2 = Math.hypot(b[0] - a1[0], b[1] - a1[1]), ux = (b[0] - a1[0]) / L2, uy = (b[1] - a1[1]) / L2, o = (p === 0 && r === 2) || (p === 2 && r === 0) ? 13 : 0; fade(g, on(.4), () => arrow(g, a1[0] + ux * 62 - uy * o, a1[1] + uy * 62 + ux * o, b[0] - ux * 64 - uy * o, b[1] - uy * 64 + ux * o, at(5) > 0 && p === 2 ? C.gold : 'rgba(228,238,178,.6)', at(5) > 0 && p === 2 ? 8 : 4, on(.4), 15)); }));
            PAGE.forEach((p, j) => fade(g, on(j * .12), () => { const r = 34 + (at(3) > 0 ? share[j] * 44 * on(3) : 0); disc(g, ...p, r, '#14382f', cols[j], 4); say('ABC'[j], p[0], p[1] + 1, cols[j], 30); }));
            if (at(1) > 0) { const f = n > 400 ? 1 : ease((n - i) * 1.5), p = PAGE[SURF.H[i]], r = PAGE[SURF.H[i + 1] == null ? SURF.H[i] : SURF.H[i + 1]], same2 = p === r, x = mix(p[0], r[0], f), y = mix(p[1], r[1], f) - (same2 ? 30 * Math.sin(f * PI) : 0); disc(g, x + 20, y - 24, 11, C.ink, '#14241e', 3); say('clicks: ' + String(i).replace(/\B(?=(\d{3})+$)/g, ' '), 745, 500, C.dim, 21); }
            fade(g, on(3), () => { q.line(g, 595, 440, 900, 440, C.axis, 2); share.forEach((v, j) => { const h = v * 620, x = 640 + j * 105; g.fillStyle = cols[j]; g.fillRect(x - 32, 440 - h, 64, h); say(v.toFixed(2), x, 424 - h, cols[j], 24); say('ABC'[j], x, 462, cols[j], 22); }); });
          }),
        { k: 'eq', h: 'PageRank',
          lines: ['a = 0.05+0.85\\,c', 'b = 0.05+0.85\\cdot\\tfrac12a', 'c = 0.05+0.85\\left(\\tfrac12a+b\\right)', 'a = 0.388,\\quad b = 0.215,\\quad c = 0.397'], box: 3,
          note: 'Repeat the rule from equal ranks: each round shrinks the error by at least $0.85$.',
          n: N('No need to wait for ever.', "Each page gets a small basic share, zero point one five over three, plus what its visitors bring.", 'A page splits its rank among its links, so A sends half to B and half to C.', 'Three equations, and you get what the surfer found.') },
        { k: 'q', q: 'Page $X$ has one link to it, from a page with rank $0.4$ and $40$ links. Page $Y$ has one from a page with rank $0.1$ and $2$ links. Which link is worth more?', qn: 'Page X has one link to it, from a page with rank zero point four and forty links. Page Y has one from a page with rank zero point one and two links. Which link is worth more?',
          o: ["$X$'s, from the stronger page", "$Y$'s", 'Both the same'], c: 1, a: "$Y$'s link, five times as much",
          w: ['$X$: $\\frac{0.4}{40} = 0.01$', '$Y$: $\\frac{0.1}2 = 0.05$', 'Strong pages help, but they share what they have'],
          fig: [T(640, 170, '$0.4$', null, 'gold', 30, 'c'), ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 'arrow', x1: 640 + (i - 3) * 6, y1: 200, x2: 640 + (i - 3) * 22, y2: 320, col: i === 3 ? 'gold' : 'dim', w: i === 3 ? 3 : 1.6 })), T(640, 360, '$X$', null, 'gold', 26, 'c'), T(850, 170, '$0.1$', null, 'blue', 24, 'c'), { t: 'arrow', x1: 842, y1: 200, x2: 815, y2: 320, col: 'dim', w: 3 }, { t: 'arrow', x1: 858, y1: 200, x2: 885, y2: 320, col: 'blue', w: 6 }, T(890, 360, '$Y$', null, 'blue', 26, 'c')],
          an: "Y's, five times over. X gets a fortieth of zero point four, which is one hundredth. Y gets half of zero point one, which is five hundredths. And a thousand links from empty pages are worth almost nothing." },
      ] },

      { t: 'Four towns', sub: 'Everything on one small network', s: [
        { k: 'tip', oly: true, h: 'Hear where it breaks',
          p: 'Order the eigenvalues of $L$: $0 = \\lambda_1\\le\\lambda_2\\le\\dots$ The zeros count the separate pieces. A small $\\lambda_2$ means the network is easy to cut, and the signs of its eigenvector show where.',
          n: N('One step further.', 'Think of the network as weights joined by springs, and let it swing.', 'The eigenvalues of L are its tones.', 'A zero for every separate piece, and the second one tells you how hard the network is to cut in two.', 'You can hear where it would break.') },
        { k: 'xq', ctx: 'Four towns are joined by roads, each to each.',
          ctxn: 'Four towns are joined by roads, each to each.',
          fig: lines(K4, [[0, 1], [0, 2], [1, 2], [0, 3], [1, 3], [2, 3]]).concat(dots(K4, ['1', '2', '3', '4'])),
          parts: [
            { q: 'Show that they need no crossing, and that $6$ lines is the limit for $4$ dots.', qn: 'Show that no crossing is needed, and that six lines is the limit for four dots.', m: 2,
              a: ['B1 A drawing with the fourth town inside the triangle', 'B1 $e = 6 = 3\\cdot4-6$, the largest number allowed'],
              an: 'Put the fourth town inside the triangle of the others. That picture is the proof. And three times four minus six is six, so the limit is reached.' },
            { q: 'How many walks of $3$ steps lead from town $1$ back to itself?', qn: 'How many walks of three steps lead from town one back to itself?', m: 2,
              a: ['M1 Three different steps home form a triangle: $3$ choices, then $2$', 'A1 $(A^3)_{11} = 3\\times2 = 6$'],
              an: 'Three choices for the first step, two for the second, and then home. Six.' },
            { q: 'Count the spanning trees with a determinant.', qn: 'Find the number of spanning trees with a determinant.', m: 4,
              a: ['M1 $L$ has $3$ on the diagonal and $-1$ elsewhere', 'M1 Strike out one row and the same column: $\\begin{vmatrix}3&-1&-1\\\\-1&3&-1\\\\-1&-1&3\\end{vmatrix}$', 'M1 $= 3(9-1)+1(-3-1)-1(1+3)$', 'A1 $= 24-4-4 = 16$'],
              w: 'Check with Cayley: $4^{4-2} = 16$. The whole $L$ always has determinant $0$.',
              an: 'Threes on the diagonal, minus ones elsewhere, one row and column gone. The determinant is twenty four, minus four, minus four: sixteen. Check it: four to the power two. And never take the whole table, because its determinant is always zero.' } ] },
        { k: 'sum', p: ['Flat networks: $v-e+f = 2$, so $e\\le3v-6$, or $2v-4$ without triangles', 'Any six people: three friends or three strangers, $R(3,3) = 6$', 'Any $ab+1$ numbers: $a+1$ that rise or $b+1$ that fall', '$(A^n)_{ij}$ counts walks; triangles $=\\frac16$ of the diagonal of $A^3$', 'Trees $=\\det L$ without one row and column'],
          n: N("OK, let's put it together.", 'Flat drawings obey Euler, so they run out of lines.', 'Crowds and lists are big enough to force order on you.', 'And a table knows its walks, its triangles, its trees, and its most important page.') },
      ] },
    ],
  });
})();
