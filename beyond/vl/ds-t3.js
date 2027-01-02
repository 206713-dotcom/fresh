// Algorithms and data structures, topic 3 — Harder problems, better ideas. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what is settled or right lime, the one in question gold, what is given up rose, places not reached yet blue.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => step == null ? it : Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .7)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', BOX = 'rgba(10,25,20,.7)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const disc = (g, q, x, y, s, c, r, full, px) => { r = r || 26; q.K.dot(g, x, y, r, full ? q.K.col(c) : DISC); g.save(); g.strokeStyle = q.K.col(c); g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); q.say(s, x, y + 1, full ? INK : q.C.ink, px || r * .86); };
  const box = (g, q, x, y, w, h, s, c, full, px) => { g.save(); g.fillStyle = full ? q.K.col(c) : BOX; g.fillRect(x, y, w, h); g.strokeStyle = q.K.col(c); g.lineWidth = 2.4; g.strokeRect(x, y, w, h); g.restore(); if (s != null) q.say(s, x + w / 2, y + h / 2 + 1, full ? INK : q.C.ink, px || h * .46); };
  const link = (g, q, a, b, c, k, r, w) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; r = r == null ? 26 : r; if (k <= 0) return; const x1 = a[0] + ux * r, y1 = a[1] + uy * r, x2 = b[0] - ux * r, y2 = b[1] - uy * r; q.K.line(g, x1, y1, mix(x1, x2, k), mix(y1, y2, k), q.K.col(c || 'dim'), w || 2.4); };

  /* ---------- the town: 20 by 20 blocks, each with its own time; the best way is worked out, not drawn ---------- */
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;
  const M = 20, r0 = rng(77), HZ = [], VT = [], BEST = [], FROM = [];
  for (let i = 0; i <= M; i++) { HZ.push(Array.from({ length: M }, () => 1 + Math.floor(r0() * 9))); VT.push(Array.from({ length: M + 1 }, () => 1 + Math.floor(r0() * 9))); }   // HZ[row][col]: to the right; VT[row][col]: down
  for (let i = 0; i <= M; i++) { BEST.push([]); FROM.push([]); for (let j = 0; j <= M; j++) { const a = j ? BEST[i][j - 1] + HZ[i][j - 1] : Infinity, b = i ? BEST[i - 1][j] + VT[i - 1][j] : Infinity; BEST[i][j] = i || j ? Math.min(a, b) : 0; FROM[i][j] = a <= b ? 'l' : 'u'; } }
  const WAY = (() => { const p = [[M, M]]; let i = M, j = M; while (i || j) { FROM[i][j] === 'l' ? j-- : i--; p.unshift([i, j]); } return p; })();
  const anyWay = k => { const r = rng(91 + k * 373), p = [[0, 0]]; let i = 0, j = 0; r(); r(); while (i < M || j < M) { if (j === M || i < M && r() < (M - i) / (2 * M - i - j)) i++; else j++; p.push([i, j]); } return p; };
  const B = 19.4, TX = j => 60 + B * j, TY = i => 112 + B * i;
  const town = (g, q, a) => { for (let i = 0; i <= M; i++) for (let j = 0; j <= M; j++) { if (j < M) q.K.line(g, TX(j), TY(i), TX(j + 1), TY(i), `rgba(159,179,164,${a * (.75 - .07 * HZ[i][j])})`, 2.4); if (i < M) q.K.line(g, TX(j), TY(i), TX(j), TY(i + 1), `rgba(159,179,164,${a * (.75 - .07 * VT[i][j])})`, 2.4); } };
  const trail = (g, q, p, k, c, w) => q.K.poly(g, p.map(([i, j]) => [TX(j), TY(i)]), k, q.K.col(c), w || 5);

  /* ---------- six dots that can be anything ---------- */
  const SIX = [[82, 290], [195, 290], [297, 180], [297, 400], [399, 290], [512, 290]], SE = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [4, 5]];
  const NAMES = [['Ash', 'Bray', 'Cole', 'Dunn', 'Esk', 'Firth'], ['Ali', 'Bea', 'Cai', 'Dev', 'Eva', 'Finn'], ['COLD', 'CORD', 'CARD', 'WORD', 'WARD', 'WARM']];

  /* ---------- a maze, flooded ring by ring ---------- */
  const MAZE = ['......#.......#.......', '.####.#.#####.#.#####.', '.#....#.#...#...#...#.', '.#.####.#.#.#####.#.#.', '.#......#.#.......#...', '.########.#########.#.', '...#......#.......#.#.', '.#.#.######.#####.#.#.', '.#...#..........#...#.'], R = MAZE.length, W = MAZE[0].length;
  const START = [4, 9], GOAL = [0, 21], DI = MAZE.map(r => [...r].map(() => -1)), BACK = [];
  (() => { const Q = [START]; DI[START[0]][START[1]] = 0; while (Q.length) { const [i, j] = Q.shift(); for (const [a, b] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) { const y = i + a, x = j + b; if (y < 0 || x < 0 || y >= R || x >= W || MAZE[y][x] === '#' || DI[y][x] >= 0) continue; DI[y][x] = DI[i][j] + 1; Q.push([y, x]); } } let [i, j] = GOAL; BACK.push([i, j]); while (DI[i][j]) { const n = [[0, 1], [1, 0], [0, -1], [-1, 0]].map(([a, b]) => [i + a, j + b]).find(([y, x]) => DI[y] && DI[y][x] === DI[i][j] - 1); [i, j] = n; BACK.push(n); } })();

  /* ---------- the map of the lecture ---------- */
  const MP = { S: [110, 300], A: [310, 165], B: [310, 435], C: [590, 165], D: [590, 435], T: [810, 300] }, ME = [['S', 'A', 4, -16, -18], ['S', 'B', 1, -16, 20], ['A', 'B', 2, 24, 0], ['A', 'C', 5, 0, -20], ['B', 'D', 7, 0, 22], ['C', 'D', 1, 24, 0], ['C', 'T', 6, 18, -18], ['D', 'T', 3, 18, 20]];
  const map = (g, q, lit, k) => ME.forEach(([a, b, w, dx, dy]) => { const s = lit(a + b), P = MP[a], Z = MP[b]; link(g, q, P, Z, s || 'dim', k == null ? 1 : k, 30, s ? 6 : 2.6); q.say(String(w), (P[0] + Z[0]) / 2 + dx, (P[1] + Z[1]) / 2 + dy, s ? q.K.col(s) : q.C.ink, 25); });

  /* ---------- kitten to sitting ---------- */
  const A1 = 'KITTEN', B1 = 'SITTING', ED = [];
  for (let i = 0; i <= 6; i++) { ED.push([]); for (let j = 0; j <= 7; j++) ED[i][j] = !i ? j : !j ? i : Math.min(ED[i - 1][j] + 1, ED[i][j - 1] + 1, ED[i - 1][j - 1] + (A1[i - 1] !== B1[j - 1])); }
  const EP = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4], [5, 5], [6, 6], [6, 7]];

  /* ---------- small maps beside a question ---------- */
  const QM = { S: [600, 300], A: [690, 175], B: [690, 425], C: [815, 175], D: [815, 425], T: [905, 300] }, QE = [['S', 'A', 2, -14, -14], ['S', 'B', 6, -14, 16], ['A', 'B', 3, -18, 0], ['A', 'C', 8, 0, -18], ['B', 'C', 2, -12, -14], ['B', 'D', 7, 0, 20], ['C', 'D', 3, 18, 0], ['C', 'T', 6, 16, -14], ['D', 'T', 2, 16, 16]];
  const node = (x, y, s, step, c) => [S({ t: 'circle', x, y, r: 22, fill: c ? c : DISC, col: c || 'gold' }, step), S(T(x, y, s, null, c ? INK : 'ink', 20, 'c'), step)];
  const qline = (a, b, c, w, step) => S({ t: 'line', x1: QM[a][0], y1: QM[a][1], x2: QM[b][0], y2: QM[b][1], col: c, w }, step);
  const qmap = [...QE.flatMap(([a, b, w, dx, dy]) => [qline(a, b, 'dim', 2.4), T((QM[a][0] + QM[b][0]) / 2 + dx, (QM[a][1] + QM[b][1]) / 2 + dy, String(w), null, 'ink', 20, 'c')]), ...[['S', 'A', 4], ['A', 'B', 4], ['B', 'C', 4], ['C', 'D', 4], ['D', 'T', 4]].map(([a, b, k]) => qline(a, b, 'lime', 6, k)), ...Object.entries(QM).flatMap(([k, [x, y]]) => node(x, y, k)),
    S(T(690, 133, '$2$', null, 'lime', 22, 'c'), 1), S(T(690, 467, '$5$', null, 'lime', 22, 'c'), 2), S(T(815, 133, '$7$', null, 'lime', 22, 'c'), 3), S(T(815, 467, '$10$', null, 'lime', 22, 'c'), 4), S(T(905, 342, '$12$', null, 'lime', 22, 'c'), 4)];
  const row = (y, v, step, hot) => S({ t: 'cells', x: 612, y, cell: 44, rows: [v], cols: [v.map((_, i) => hot && hot.includes(i) ? 'lime' : null)] }, step);

  BVL.add('ds-t3', {
    title: 'Harder problems, better ideas: graphs and tables',
    intro: 'A town has 137 billion ways to walk to school. Three ideas find the best one almost at once: go ring by ring, always settle the nearest, and never work out the same thing twice.',
    chapters: [
      { t: 'A hundred and thirty seven billion ways', sub: 'And school starts at eight', s: [
        fx('The way to school',
          "Here's a town, twenty blocks by twenty. You start in this corner, and school is in that one. You only ever walk right or down. Some blocks are quick, and some are slow. So which way is the fastest? You could try them all. There are a hundred and thirty seven billion. At a million a second, that's thirty eight hours, and the bell goes at eight. By the end of this lesson you'll do it with eight hundred and forty small sums.",
          [T(540, 150, 'you', 1, 'gold', 24), T(540, 184, 'bright: quick, faint: slow', 3, 'dim', 18), T(540, 232, 'ways to school', 5, 'dim', 20), T(540, 275, '$137\\,846\\,528\\,820$', 6, 'rose', 34), T(540, 338, '$38$ hours, at $10^6$ a second', 7, 'ink', 22), T(540, 430, '$840$ small sums', 8, 'lime', 34)],
          (g, q) => {
            const { C, K, at, on } = q; fade(g, on(0, 1), () => town(g, q, 1)); if (at(5) > 0) { const n = Math.floor(at(5) * 2.4), f = at(5) * 2.4 - n; for (let i = Math.max(0, n - 4); i < n; i++) fade(g, .3, () => trail(g, q, anyWay(i), 1, 'gold', 2.4)); trail(g, q, anyWay(n), cl(f * 1.5), 'gold', 5); }
            fade(g, on(1), () => { K.dot(g, TX(0), TY(0), 12, C.gold); K.line(g, 530, 150, TX(0) + 20, TY(0) + 2, 'rgba(232,189,98,.0)', 1); K.dot(g, 522, 150, 8, C.gold); K.dot(g, TX(M), TY(M), 13, C.lime); K.dot(g, 522, 490, 8, C.lime); q.say('school', 540, 491, C.lime, 24, 'left'); });
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn a map, a club or a word game into the same picture', 'Find the fewest steps, and the shortest road', 'Put jobs in an order that works', 'Spot where being greedy goes wrong', 'Fill in a table instead of trying everything'],
          n: "Two big ideas, then. Graphs, which turn all sorts of puzzles into dots and lines. And tables, which remember what you've already worked out." },
      ] },

      { t: 'Dots and lines', sub: 'Graphs, and going ring by ring', s: [
        fx('One picture, three stories',
          "A graph is dots joined by lines. That's all it is. The dots can be towns, and the lines roads. Or they're people, and the lines say who knows whom. Or they're words, joined when you change one letter. Cold, cord, card, ward, warm. Same picture, so the same methods work. In a computer, each dot keeps a list of its neighbours. Count up the lists, and you get twice the number of lines. Every line has two ends.",
          [T(580, 130, 'neighbours', 7, 'dim', 19), T(925, 480, '$1+3+2+2+3+1 = 2\\times6$', 8, 'lime', 20, 'r'), T(297, 490, '$V = 6$ dots, $\\;E = 6$ lines', 8, 'dim', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, m = at(4) > 0 ? 2 : at(3) > 0 ? 1 : 0, k = on(m + 2, .5), shown = at(2) > 0, path = [0, 1, 2, 4, 5], p = at(5) > 0 && at(6) < 0 ? at(5) / .5 : at(6) > 0 ? 9 : -1;
            SE.forEach(([a, b], i) => { const ia = path.indexOf(a), ib = path.indexOf(b), lit = ia >= 0 && ib === ia + 1 && p > ia + .5; link(g, q, SIX[a], SIX[b], lit ? 'gold' : 'dim', on(.2 + .08 * i), 39, lit ? 5 : 3); });
            SIX.forEach(([x, y], i) => fade(g, on(.05 * i), () => { K.dot(g, x, y, 37, DISC); g.save(); g.strokeStyle = path.includes(i) && p > path.indexOf(i) ? C.gold : C.blue; g.lineWidth = 3; g.beginPath(); g.arc(x, y, 37, 0, 7); g.stroke(); g.restore(); if (shown) fade(g, k, () => q.say(NAMES[m][i], x, y + 1, C.ink, 18)); }));
            SIX.forEach((_, i) => fade(g, ease((at(7) - i * .3) / .4), () => { const L = SE.filter(e => e.includes(i)).map(e => NAMES[2][e[0] === i ? e[1] : e[0]]); q.say(NAMES[2][i], 580, 172 + 47 * i, C.gold, 19, 'left'); K.arrow(g, 668, 172 + 47 * i, 690, 172 + 47 * i, C.dim, 2, 1, 8); q.say(L.join(' '), 698, 172 + 47 * i, C.ink, 17, 'left'); }));
          }),
        fx('Fewest steps: flood it',
          "Now, how few steps is it to the star? Go breadth first. Mark everything one step away. Then everything two steps away. Then three. A queue remembers whose turn it is, and each square writes its number down once. With a stack instead, you'd go deep first, down one path to its end. And when the flood gets to the star, its number is the answer. It can't be any less, because every nearer square was done before it. To get the way itself, walk back downhill.",
          [T(480, 500, 'fewest steps: $' + DI[GOAL[0]][GOAL[1]] + '$', 7, 'lime', 28, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, s = 38, X = j => 62 + s * j, Y = i => 118 + s * i, mx = DI[GOAL[0]][GOAL[1]], a4 = at(5), d4 = at(7) - at(5), d = at(5) > 0 ? 3 + (mx - 3) * cl(a4 / Math.max(.1, a4 - at(7))) : at(4) > 0 ? 3 : at(3) > 0 ? 2 : at(2) > 0 ? 1 : 0, b = at(9) > 0 ? at(9) / 1.8 * BACK.length : -1;
            for (let i = 0; i < R; i++) for (let j = 0; j < W; j++) { const wall = MAZE[i][j] === '#', v = DI[i][j]; if (wall) { g.fillStyle = '#2b5245'; g.fillRect(X(j), Y(i), s - 1, s - 1); continue; } const in_ = v <= d; g.fillStyle = in_ ? `hsl(${46 + 150 * v / 40},62%,${v > d - 1 && v ? 80 : 66}%)` : 'rgba(10,25,20,.6)'; g.fillRect(X(j), Y(i), s - 2, s - 2); const w = BACK.findIndex(c => c[0] === i && c[1] === j); if (w >= 0 && w <= b) { g.strokeStyle = INK; g.fillStyle = C.ink; g.fillRect(X(j), Y(i), s - 2, s - 2); } if (in_) q.say(String(v), X(j) + s / 2 - 1, Y(i) + s / 2, INK, 17); }
            const [gi, gj] = GOAL; if (d < mx) { const cx = X(gj) + 18, cy = Y(gi) + 18; g.fillStyle = C.gold; g.beginPath(); for (let i = 0; i < 10; i++) { const r = i % 2 ? 6 : 14, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(cx + r * Math.cos(a), cy + r * Math.sin(a)); } g.closePath(); g.fill(); }
            g.strokeStyle = C.gold; g.lineWidth = 4; g.strokeRect(X(START[1]) - 1, Y(START[0]) - 1, s, s);
          }),
        { k: 'q', q: 'A knight stands in the corner of a chessboard. How many squares can it reach in at most $2$ moves, counting its own?', qn: 'A knight stands in the corner of a chessboard. How many squares can it reach in at most two moves, counting its own?',
          fig: [{ t: 'cells', x: 610, y: 140, cell: 52, rows: [0, 1, 2, 3, 4, 5].map(() => ['', '', '', '', '', '']), cols: [0, 1, 2, 3, 4, 5].map(i => [0, 1, 2, 3, 4, 5].map(j => (i + j) % 2 ? '#3b6554' : '#8fb39f')) }, { t: 'circle', x: 636, y: 426, r: 19, fill: 'gold', col: 'gold' }, { t: 'arrow', x1: 636, y1: 426, x2: 682, y2: 332, col: 'ink' }, { t: 'arrow', x1: 636, y1: 426, x2: 730, y2: 378, col: 'ink' }],
          o: ['$9$', '$11$', '$12$', '$16$'], c: 2, a: '$1 + 2 + 9 = 12$',
          w: ['Ring $0$: its own square. Ring $1$: two squares. Ring $2$: nine new ones', 'From each of the two there are six moves, $12$ in all: two go back to the corner, and one square is reached twice', '$9$ is only the last ring, and $11$ forgets its own square', '$16 = 2\\times8$ pretends that it stands in the middle of the board'],
          an: "Twelve. It's ring by ring. Its own square, then two, then nine new ones. Each of the two has six moves, but two of those twelve go back to the corner, and one square comes up twice. That's why you write a number down once, and only once." },
      ] },

      { t: 'What has to come first?', sub: 'One way arrows', s: [
        fx('Getting dressed, in an order that works',
          "Some lines only go one way. Socks before shoes. Trousers before shoes, and before the belt. Shirt before tie, tie before jacket, belt before jacket. Find an order. Take anything that no arrow points to, put it on, and rub it out. Now something else is free. Keep going, and you're dressed. If you ever get stuck, there's a loop somewhere, and no order works. This is how a spreadsheet knows which cell to work out first.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, N = { socks: [150, 160], shoes: [470, 160], trousers: [150, 265], belt: [470, 265], shirt: [150, 370], tie: [470, 370], jacket: [800, 318] }, E = [['socks', 'shoes', 1], ['trousers', 'shoes', 2], ['trousers', 'belt', 2.5], ['shirt', 'tie', 3], ['tie', 'jacket', 3.3], ['belt', 'jacket', 3.7]], ORD = ['socks', 'trousers', 'shoes', 'belt', 'shirt', 'tie', 'jacket'];
            const when = [5.1, 6.1, 6.6, 7.05, 7.3, 7.55, 7.8], gone = k => at(when[ORD.indexOf(k)]), bw = 132, bh = 56;
            E.forEach(([a, b, t]) => { const P = N[a], Z = N[b], f = 1 - .8 * ease(gone(a) / .5); fade(g, f, () => K.arrow(g, P[0] + bw / 2, P[1], Z[0] - bw / 2 - 4, Z[1] + (b === 'jacket' ? (a === 'tie' ? 14 : -14) : b === 'shoes' && a === 'trousers' ? 14 : 0), C.dim, 3, on(t))); });
            Object.entries(N).forEach(([k, [x, y]], i) => { const o = ORD.indexOf(k), f = ease(gone(k) / .8), free = at(5) > 0 && E.every(e => e[1] !== k || gone(e[0]) > .4); fade(g, .28 * f, () => box(g, q, x - bw / 2, y - bh / 2, bw, bh, k, 'dim', false, 22)); fade(g, on(.1 * i), () => box(g, q, mix(x - bw / 2, 44 + 126 * o, f), mix(y - bh / 2, 440, f), mix(bw, 116, f), bh, k, f > .5 ? 'lime' : free ? 'gold' : 'blue', false, mix(22, 19, f))); });
            fade(g, on(8), () => { const L = [[800, 130], [735, 220], [865, 220]]; [[0, 2], [2, 1], [1, 0]].forEach(([a, b]) => { const P = L[a], Z = L[b], n = Math.hypot(Z[0] - P[0], Z[1] - P[1]), u = (Z[0] - P[0]) / n * 20, v = (Z[1] - P[1]) / n * 20; K.arrow(g, P[0] + u, P[1] + v, Z[0] - u, Z[1] - v, C.rose, 3); }); L.forEach(([x, y]) => disc(g, q, x, y, '', 'rose', 16)); q.say('a loop: stuck', 800, 260, C.rose, 20); });
          }),
        { k: 'q', q: '$a$ comes before $b$ and before $c$. Both come before $d$. How many orders work?', qn: 'a comes before b, and before c. Both of them come before d. How many orders work?',
          fig: [...[[[620, 290], [745, 185]], [[620, 290], [745, 395]], [[745, 185], [870, 290]], [[745, 395], [870, 290]]].map(([[a, b], [c, d]]) => { const L = Math.hypot(c - a, d - b), u = (c - a) / L * 32, v = (d - b) / L * 32; return { t: 'arrow', x1: a + u, y1: b + v, x2: c - u, y2: d - v, col: 'dim' }; }), ...[[620, 290, 'a'], [745, 185, 'b'], [745, 395, 'c'], [870, 290, 'd']].flatMap(([x, y, s]) => [{ t: 'circle', x, y, r: 28, fill: DISC, col: 'gold' }, T(x, y, `$${s}$`, null, 'ink', 25, 'c')])],
          o: ['$1$', '$2$', '$4$', '$24$'], c: 1, a: '$2$: $\\;a\\,b\\,c\\,d$ and $a\\,c\\,b\\,d$',
          w: ['$a$ must be first and $d$ last', 'Nothing links $b$ and $c$, so either may go first', '$24$ is every order of four things, rules or no rules'],
          an: "Two. a has to be first, and d has to be last. Nothing links b and c, so you choose. If you said one, you've added a rule that isn't there." },
      ] },

      { t: 'Always settle the nearest', sub: "Dijkstra's method", s: [
        fx('Roads with lengths',
          "Now the roads have lengths, so counting steps isn't enough. From S, A is four away and B is one. Settle the nearest, B. Through B, A costs one plus two. That's three, so rub out the four. D costs eight. The nearest is now A, and it puts C at eight. C is next, and T costs fourteen. Then D. Through D, T costs only eleven. So the shortest way is S, B, D, T. Eleven.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, set = { S: .3, B: 2, A: 6, C: 7, D: 8, T: 10 }, val = { S: [['0', .3]], A: [['4', 1], ['3', 4]], B: [['1', 1.5]], C: [['8', 6.6]], D: [['8', 5]], T: [['14', 7.6], ['11', 9]] }, pos = { S: [-4, -56], A: [0, -54], B: [0, 56], C: [0, -54], D: [0, 56], T: [10, -56] }, way = at(10) > 0 ? ['SB', 'BD', 'DT'] : [];
            const look = [['SA', 1, 2], ['SB', 1.5, 2], ['AB', 3, 5], ['BD', 5, 6], ['AC', 6.3, 7], ['CT', 7.3, 8], ['DT', 9, 10]];
            map(g, q, e => way.includes(e) ? 'lime' : look.some(([k, a, b]) => k === e && at(a) > 0 && at(b) < 0) ? 'gold' : null, on(0, 1));
            Object.entries(MP).forEach(([k, [x, y]], i) => { const done = at(set[k]) > 0; fade(g, on(.05 * i), () => disc(g, q, x, y, k, done ? 'lime' : 'blue', 30, done)); const V = val[k], p = pos[k]; V.forEach(([v, a], j) => { const old = V[j + 1] && at(V[j + 1][1]) > 0, px = x + p[0] + (V.length > 1 && (old || j) ? (j ? 26 : -26) : 0), py = y + p[1]; fade(g, on(a, .4) * (old ? .7 : 1), () => { q.say(v, px, py, old ? C.rose : done ? C.lime : C.gold, 30); if (old) K.line(g, px - 20, py + 10, px + 20, py - 10, C.rose, 3.4); }); }); });
            fade(g, on(10), () => q.say('1 + 7 + 3 = 11', 462, 300, C.lime, 26));
          }),
        fx('Why it never changes its mind',
          "Why is A settled at three, for good? Look at the moment before. S and B are done. Outside, A is the nearest, at three. Could there be a shorter way round? It would have to leave through some other place, like D, and that's already eight away. And the rest of the road can't be less than nothing. So three stands. Your phone also adds a hint, the straight line to where you're going, so that it doesn't search behind you. That's called A star.",
          [T(172, 494, 'settled', 2, 'lime', 23, 'c'), T(640, 190, '$3$: the nearest', 3, 'gold', 26), T(640, 420, 'already $8$', 5, 'rose', 26), T(696, 302, '$+$ something $\\ge 0$', 6, 'rose', 20)],
          (g, q) => {
            const { K, C, at, on } = q, s = [140, 230], b = [200, 390], a = [560, 190], d = [560, 420];
            fade(g, on(2), () => { g.save(); g.fillStyle = 'rgba(228,238,178,.12)'; g.strokeStyle = C.lime; g.lineWidth = 2.6; g.setLineDash([8, 8]); g.beginPath(); g.ellipse(172, 305, 125, 165, 0, 0, 7); g.fill(); g.stroke(); g.restore(); });
            link(g, q, s, b, 'lime', on(1), 32, 5); link(g, q, b, a, at(3) > 0 ? 'gold' : 'dim', on(1), 32, 4); link(g, q, b, d, at(5) > 0 ? 'rose' : 'dim', on(1), 32, 4); link(g, q, s, a, 'dim', on(1), 32, 2.4);
            q.at(5.5) > 0 && K.poly(g, [[560, 386], [590, 340], [672, 325], [682, 270], [600, 240], [572, 226]], cl(q.at(5.5) / 2), C.rose, 4, [9, 8]);
            [[s, 'S', 'lime', 1], [b, 'B', 'lime', 1], [a, 'A', 'gold', at(7) > 0], [d, 'D', 'blue', 0]].forEach(([p, n, c, f]) => disc(g, q, p[0], p[1], n, at(7) > 0 && n === 'A' ? 'lime' : c, 32, !!f));
            [['1', 142, 318], ['2', 394, 316], ['7', 372, 424], ['4', 340, 192]].forEach(([w, x, y]) => fade(g, on(1), () => q.say(w, x, y, C.ink, 24)));
          }),
        { k: 'tip', warn: true, h: 'Less than nothing', wrong: 'Dijkstra works for any weights.',
          p: 'Only for weights $\\ge 0$. Take $S \\to A$: $2$, $S \\to B$: $3$, $B \\to A$: $-2$. It settles $A$ at $2$, but the way through $B$ costs $1$. Use Bellman–Ford.',
          n: "The mistake is to use this with any weights. If a road can give you something back, that argument falls over. Say A is two away, and B is three, with minus two from B to A. Then A gets settled at two, and the true answer is one. For that you need another method, Bellman Ford.", strikeAt: 1 },
        { k: 'calc', h: 'A longer map', q: 'Find the shortest way from $S$ to $T$.', qn: 'Here is a new map. Find the shortest way from S to T.',
          fig: qmap,
          steps: [
            { s: '$S$ done: $A = 2$, $\\;B = 6$', why: 'the two roads out of $S$', n: 'S is done. A is two away, and B is six.' },
            { s: '$A$ done: $B = 2+3 = 5$, $\\;C = 2+8 = 10$', why: '$5$ beats $6$', n: 'A is nearest. Through A, B costs five, which beats six. And C costs ten.' },
            { s: '$B$ done: $C = 5+2 = 7$, $\\;D = 5+7 = 12$', why: '$7$ beats $10$', n: 'Then B, at five. Now C costs seven instead of ten, and D costs twelve.' },
            { s: '$C$ done: $D = 7+3 = 10$, $\\;T = 7+6 = 13$', why: 'do not stop: $T$ is reached, not settled', n: "Then C. D comes down to ten, and T costs thirteen. We've got to T! But don't stop yet. Reached isn't the same as settled." },
            { s: '$D$ done: $T = 10+2 = 12$. Way: $S\\,A\\,B\\,C\\,D\\,T$', why: '$T$ is now the nearest: settled', n: 'D is nearer, at ten, and through it T costs twelve. So the shortest way goes through every town on the map. It looks like the long way round. It is one shorter.' } ] },
        fx('The cheapest network',
          "One more job on the first map. Join all six places with wire, as cheaply as you can. Take the shortest piece, one. And the other one. Then two. Then three. Next is four, but S and A are already joined, so it would only close a loop. Skip it. Five joins the last one. Six places, five wires, and a total of twelve. Here, being greedy works. Somebody proved it.",
          [T(930, 502, '$1+1+2+3+5 = 12$', 8, 'lime', 27, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, W = { SB: 2, CD: 3, AB: 4, DT: 5, AC: 8 }, skip = at(6) > 0 && at(7.6) < 0; map(g, q, e => W[e] && at(W[e]) > 0 ? 'lime' : e === 'SA' && skip ? 'rose' : null);
            if (skip) fade(g, on(6.5), () => { K.line(g, 192, 214, 228, 252, C.rose, 6); K.line(g, 228, 214, 192, 252, C.rose, 6); });
            const inn = { S: 2, B: 2, C: 3, D: 3, A: 4, T: 5 }; Object.entries(MP).forEach(([k, [x, y]]) => disc(g, q, x, y, k, at(inn[k]) > 0 ? 'lime' : 'blue', 30, at(inn[k]) > 0));
          }),
        { k: 'q', q: 'You add $10$ to the length of every road on a map. The shortest way between two places', qn: 'You add ten to the length of every road on a map. What happens to the shortest way between two places?',
          o: ['stays the same way', 'may become another way', 'has the same length', 'gets $10$ longer'], c: 1, a: 'It may become another way',
          w: ['A way with five roads gets $50$ longer, a way with two only $20$', 'On our new map: $12 \\to 62$ with five roads, but $S\\,B\\,C\\,T$ goes $14 \\to 44$', 'Multiplying every length by $10$ would change nothing'],
          an: "It may become another way. Every road on it pays ten, so a way with five roads gets fifty longer, and a way with two only twenty. Multiply everything by ten, and the order stays the same. Adding isn't scaling." },
      ] },

      { t: 'Never work it out twice', sub: 'Dynamic programming', s: [
        fx('Coins: where greedy fails',
          "A country has coins of one, six and ten. Pay twelve with as few as you can. Greedy takes the biggest that fits. Ten, one, one. Three coins. But six and six is only two. So do it from the small end, and write down the best for every amount. Ask what the last coin was. One, six or ten. So look back one, six and ten places, take the smallest, and add one. For twelve, that's two, one and two. The one wins, and the answer is two.",
          [T(64, 318, 'amount', 1, 'dim', 18), T(480, 490, '$c(v) = 1+\\min\\{c(v-1),\\,c(v-6),\\,c(v-10)\\}$', 9, 'gold', 27, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, c = [0]; for (let v = 1; v <= 12; v++) c[v] = 1 + Math.min(c[v - 1], v > 5 ? c[v - 6] : 99, v > 9 ? c[v - 10] : 99); const X = v => 64 + 64.5 * v, coin = (x, y, s, a, col) => fade(g, a, () => disc(g, q, x, y, s, col, 29, true, 24));
            fade(g, on(2), () => q.say('greedy', 50, 138, C.rose, 23, 'left')); ['10', '1', '1'].forEach((s, i) => coin(212 + 70 * i, 138, s, ease((at(3) - .35 * i) / .3), 'rose')); fade(g, on(4), () => q.say('3 coins', 412, 138, C.rose, 23, 'left'));
            fade(g, on(5), () => q.say('best', 582, 138, C.lime, 23, 'left')); ['6', '6'].forEach((s, i) => coin(690 + 70 * i, 138, s, ease((at(5) - .3 - .35 * i) / .3), 'lime')); fade(g, on(5.5), () => q.say('2', 815, 138, C.lime, 26, 'left'));
            const n = at(6) > 0 ? cl(1 + (at(6.2)) / .42, 1, 12) : -1; c.forEach((v, i) => fade(g, on(1 + .03 * i), () => { q.say(String(i), X(i) + 29, 342, C.dim, 19); const last = i === 12, show = i < n && !last || last && at(11) > 0; box(g, q, X(i), 360, 58, 58, show ? String(v) : null, last ? 'gold' : 'blue', last && at(11) > 0, 29); }));
            if (at(9) > 0) [[11, 2], [6, 1], [2, 2]].forEach(([p], i) => { const k = ease((at(9) - .55 * i) / .6), x1 = X(12) + 29, x2 = X(p) + 29, win = p === 6 && at(11) > 0, P = Array.from({ length: 31 }, (_, j) => { const u = j / 30; return [mix(x1, x2, u), 326 - Math.sin(Math.PI * u) * (36 + .14 * (x1 - x2))]; }); K.poly(g, P, k, win ? C.lime : C.gold, win ? 5 : 2.8); if (k >= 1) { K.head(g, x2 + 5, 316, x2, 331, win ? C.lime : C.gold, 12); if (win) { g.strokeStyle = C.lime; g.lineWidth = 5; g.strokeRect(X(6) - 2, 358, 62, 62); } } });
          }),
        { k: 'tip', h: 'Four sentences, four marks',
          p: '**1** What one entry means. **2** The rule: ask what the **last** choice was. **3** The base cases. **4** The order: everything you need is already there.',
          n: "Exam tip. This method is called dynamic programming, and it always takes four sentences. What one entry of the table means. The rule, and for that, ask about the last choice. The smallest cases. And the order you fill it in. Write the first one before anything else. It's the hardest." },
        { k: 'calc', h: 'Packing a bag', q: 'A bag holds $6$ kg. Tent: $4$ kg, worth $7$. Stove: $3$ kg, worth $5$. Lamp: $3$ kg, worth $4$. What is the most it can be worth?', qn: 'A bag holds six kilograms. A tent weighs four, and is worth seven. A stove weighs three, and is worth five. A lamp weighs three, and is worth four. What is the most the bag can be worth?',
          fig: [T(766, 148, 'room in the bag, kg', null, 'dim', 18, 'c'), ...[0, 1, 2, 3, 4, 5, 6].map(i => T(634 + 44 * i, 178, String(i), null, 'dim', 18, 'c')), T(603, 221, 'T', null, 'gold', 20, 'r'), { t: 'cells', x: 612, y: 199, cell: 44, rows: [['', '', '', '', '', '', '']] }, { t: 'cells', x: 612, y: 249, cell: 44, rows: [['', '', '', '', '', '', '']] }, { t: 'cells', x: 612, y: 299, cell: 44, rows: [['', '', '', '', '', '', '']] }, row(199, [0, 0, 0, 0, 7, 7, 7], 1), T(603, 271, 'S', null, 'blue', 20, 'r'), row(249, [0, 0, 0, 5, 7, 7, 7], 2), T(603, 321, 'L', null, 'violet', 20, 'r'), row(299, [0, 0, 0, 5, 7, 7, 9], 3, [6]), S({ t: 'hl', x: 744, y: 249, w: 44, h: 44, col: 'lime' }, 3), S({ t: 'arrow', x1: 790, y1: 285, x2: 874, y2: 312, col: 'lime' }, 3), S(T(766, 367, 'lamp $4$, and stove $5$', null, 'lime', 22, 'c'), 4), ...[[612, 400, 4, 'tent: $7$', 'gold'], [612, 450, 3, 'stove: $5$', 'blue'], [748, 450, 3, 'lamp: $4$', 'violet']].flatMap(([x, y, w, t, c]) => [{ t: 'rect', x, y, w: 44 * w, h: 42, col: c }, T(x + 22 * w, y + 21, t, null, c, 20, 'c')])],
          steps: [
            { s: '$K(i, w)$: the best worth of the first $i$ things in $w$ kg', why: 'the meaning comes first', n: 'First, the meaning. One entry is the best worth, using only the first few things, with a certain amount of room.' },
            { s: 'Tent only: $7$ from $4$ kg on', why: 'below $4$ kg it does not fit', n: 'With the tent alone: nothing, until there is room for four kilograms. Then seven.' },
            { s: 'And the stove: $K(2, 3) = 5$, but $K(2, 6) = 7$', why: 'out: $7$. In: $5 + K(1, 3) = 5$', n: 'Now the stove may come. With three kilograms, five. With six, the stove leaves room for three, where the tent is no use. So seven stays.' },
            { s: 'And the lamp: $\\max\\{7,\\; 4 + K(2, 3)\\} = \\max\\{7, 9\\} = 9$', why: 'out, or in with $3$ kg to spare', n: 'And the lamp. Leave it out, and you have seven. Take it, and you get four, plus the best with three kilograms, which we already know. Five. So nine.' },
            { s: 'Walk back: the $9$ took the lamp and the $5$. No tent', why: 'greedy packs the tent first and stops at $7$', n: 'Walk back, and the nine came from the lamp and the stove. The tent is worth most, even for each kilogram. And the best bag leaves it at home.' } ] },
        fx('How far apart are two words?',
          "Same idea, two words. How many single letter changes turn kitten into sitting? Each square compares the start of one word with the start of the other. It needs only three neighbours. From the left, you add a letter. From above, you drop one. Along the diagonal, you swap one, and that's free if they match. Fill it in, row by row. The corner says three. Walk back, and you see which. Swap the k, swap the e, add a g. That's how a spelling checker guesses what you meant.",
          [T(560, 170, 'add a letter: $+1$', 4, 'blue', 23), T(560, 212, 'drop a letter: $+1$', 5, 'blue', 23), T(560, 254, 'swap: $+1$, or $0$ if equal', 6, 'blue', 23), T(560, 340, 'K $\\to$ S', 10, 'gold', 26), T(560, 384, 'E $\\to$ I', 10.4, 'gold', 26), T(560, 428, '$+$ G', 10.8, 'gold', 26)],
          (g, q) => {
            const { K, C, at, on } = q, s = 46, X = j => 128 + s * j, Y = i => 158 + s * i, n = at(7) > 0 ? at(7) / 2.6 * 42 : 0, p = at(9) > 0 ? at(9) / 1.6 * 8 : -1;
            fade(g, on(1), () => { [...B1].forEach((c, j) => q.say(c, X(j + 1) + 23, 136, C.gold, 23)); [...A1].forEach((c, i) => q.say(c, 104, Y(i + 1) + 23, C.gold, 23)); });
            for (let i = 0; i <= 6; i++) for (let j = 0; j <= 7; j++) { const edge = !i || !j, k = (i - 1) * 7 + j - 1, vis = edge ? at(2) > .03 * (i + j) : k < n, pi = EP.findIndex(e => e[0] === i && e[1] === j), lit = pi >= 0 && 7 - pi <= p, same = i && j && pi > 0 && ED[i][j] === ED[EP[pi - 1][0]][EP[pi - 1][1]]; fade(g, on(1), () => box(g, q, X(j) + 2, Y(i) + 2, s - 4, s - 4, vis ? String(ED[i][j]) : null, lit ? (pi === 0 || same ? 'lime' : 'gold') : 'dim', lit, 22)); }
            if (at(4) > 0 && at(7) < 0) { const cx = X(3) + 23, cy = Y(3) + 23, go = (x, y, k, c) => K.arrow(g, x, y, mix(x, cx, .9), mix(y, cy, .9), C[c], 4, on(k, .5), 17); go(X(2) + 23, cy, 4, 'blue'); go(cx, Y(2) + 23, 5, 'blue'); go(X(2) + 23, Y(2) + 23, 6, 'blue'); g.strokeStyle = C.gold; g.lineWidth = 4; g.strokeRect(X(3), Y(3), s, s); }
          }),
        fx('Back to the town',
          "Now, the way to school. The last block came from the left, or from above. So each corner takes the smaller of two sums, and writes it down. There are eight hundred and forty blocks, and each one is used once. Done. And here's the way, walking back. Not thirty eight hours. Less than a thousandth of a second, on the same slow computer. The town didn't change. You just stopped working out the same thing again and again.",
          [T(540, 150, 'from the left, or from above:', 1, 'dim', 20), T(540, 192, '$\\min$ of two sums', 2, 'gold', 30), T(540, 275, '$2\\times20\\times21 = 840$ blocks', 3, 'ink', 22), T(540, 350, 'smallest total: $' + BEST[M][M] + '$', 5, 'lime', 30), T(540, 430, '$840\\div10^6 < 0.001$ s', 7, 'lime', 26)],
          (g, q) => {
            const { K, C, at, on } = q; town(g, q, 1); const a = at(1), b = at(4), f = a > 0 ? cl(a / Math.max(.1, a - b)) * 41 : 0;
            for (let i = 0; i <= M; i++) for (let j = 0; j <= M; j++) { const k = cl(f - i - j); if (k <= 0) continue; fade(g, k, () => { K.dot(g, TX(j), TY(i), 7, `hsl(${46 + 150 * BEST[i][j] / BEST[M][M]},62%,66%)`); }); }
            if (at(5) > 0) trail(g, q, WAY.slice().reverse(), at(5) / 2, 'ink', 7); K.dot(g, TX(0), TY(0), 11, C.gold); K.dot(g, TX(M), TY(M), 12, C.lime);
          }),
        { k: 'q', q: 'The same table can count. On $4$ by $4$ squares you go from corner to corner, only right or down. In how many ways?', qn: 'The same kind of table can count. On four by four squares you go from corner to corner, only right or down. In how many ways?',
          fig: [{ t: 'cells', x: 630, y: 160, cell: 66, rows: [0, 1, 2, 3].map(() => ['', '', '', '']) }, { t: 'circle', x: 663, y: 193, r: 14, fill: 'gold', col: 'gold' }, { t: 'circle', x: 861, y: 391, r: 14, fill: 'lime', col: 'lime' }, { t: 'arrow', x1: 686, y1: 193, x2: 722, y2: 193, col: 'gold' }, { t: 'arrow', x1: 663, y1: 216, x2: 663, y2: 252, col: 'gold' }],
          o: ['$6$', '$16$', '$20$', '$70$'], c: 2, a: '$20$',
          w: ['Each square is the one on its left **plus** the one above', 'Rows: $1,1,1,1$, then $1,2,3,4$, then $1,3,6,10$, then $1,4,10,20$', '$16$ counts the squares, and $6$ is for $3$ by $3$', '$70$ is for four steps each way. Here it is three'],
          an: "Twenty. The last step came from the left or from above, so add those two. The edges are all ones, and the last row goes one, four, ten, twenty. Seventy is for four steps each way, but four squares have only three steps between them." },
        { k: 'tip', more: true, h: 'A million dollars for the bag',
          p: 'The table for the bag has a column for each kilogram. With weights of $100$ digits, that is hopeless, and nobody knows a fast way. It is **NP-complete**, like thousands of others: one fast method would solve them all. That is $P = NP$?',
          n: "That table for the bag has one column for each kilogram. Give it weights with a hundred digits, and it's hopeless. Nobody knows a fast way. Thousands of other problems are tied to this one, so one fast method would crack them all. Most people think there isn't one. A proof, either way, is worth a million dollars." },
      ] },

      { t: 'Put it together', sub: 'One question, both ideas', s: [
        { k: 'q', q: 'A row of boxes holds $8, 1, 2, 9, 3$. You may not take two neighbours. What is the most you can get?', qn: 'A row of boxes holds eight, one, two, nine and three. You may not take two neighbours. What is the most you can get?',
          o: ['$13$', '$17$', '$12$', '$23$'], c: 1, a: '$8 + 9 = 17$',
          w: ['$B(i) = \\max\\{B(i-1),\\; v_i + B(i-2)\\}$: leave the last box, or take it', 'Row by row: $8, 8, 10, 17, 17$', '$13 = 8+2+3$: every other box is not always best', '$12 = 9+3$ takes two neighbours, and $23$ takes them all'],
          an: "Seventeen, the eight and the nine. Every other box gives thirteen, and looks so tidy. The table doesn't care about tidy. For each box it asks: leave it, or take it and add the best from two back." },
        { k: 'xq', ctx: 'A frog crosses a river on six stones of heights $2, 9, 4, 5, 12, 6$. It jumps one or two stones ahead. A jump costs the difference in height. It wants to get from the first stone to the last as cheaply as it can.',
          ctxn: 'A frog crosses a river on six stones. Their heights are two, nine, four, five, twelve and six. It jumps one or two stones ahead, and a jump costs the difference in height. It wants to get from the first stone to the last as cheaply as it can.',
          parts: [
            { q: 'Say what an entry of your table means, and give the rule and the base cases.', qn: 'Say what an entry of your table means, and give the rule and the base cases.', m: 3, a: ['B1 $c(i)$: the least cost to get to stone $i$', 'M1 $c(i) = \\min\\{c(i-1)+|h_i-h_{i-1}|,\\; c(i-2)+|h_i-h_{i-2}|\\}$', 'B1 $c(1) = 0$, and $c(2) = |h_2-h_1|$'], an: 'An entry is the least cost to get to that stone. The last jump came from one back or from two back, so add each jump to its entry, and take the smaller. The first stone costs nothing, and the second is one jump.' },
            { q: 'Fill in the table.', qn: 'Fill in the table.', m: 3, a: ['M1 $c(2) = 7$, $\\;c(3) = \\min\\{7+5,\\, 0+2\\} = 2$', 'M1 $c(4) = \\min\\{2+1,\\, 7+4\\} = 3$, $\\;c(5) = \\min\\{3+7,\\, 2+8\\} = 10$', 'A1 $c(6) = \\min\\{10+6,\\, 3+1\\} = 4$'], an: 'Nought, and then seven. For the third, twelve or two: take two. Then three. For the fifth, both ways give ten. And for the last, sixteen or four. The answer is four.' },
            { q: 'Which stones does it use? How long does the method take for $n$ stones?', qn: 'Which stones does it use, and how long does the method take for n stones?', m: 2, a: ['A1 Walking back: $1, 3, 4, 6$', 'B1 $\\Theta(n)$: two sums for each stone'], w: 'Jumps are also roads on a map, so Dijkstra gives $4$ too.', an: 'Walk back from the last stone. Six came from four, four from three, and three from one. Two small sums for each stone, so the time grows in step with n. And if you drew it as a map, and used Dijkstra, you would get four as well. It is the same problem in another coat.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Many puzzles are dots and lines: say what the dots are', 'Fewest steps: ring by ring, with a queue', 'Order of jobs: take what no arrow points to', 'Lengths $\\ge 0$: always settle the nearest', 'Greedy needs a proof. If not, fill a table', 'Table: meaning, last choice, base cases, order'],
          at: [0, 1, 2, 3, 4, 5],
          n: "When a puzzle looks hopeless, ask what the dots are, and what the lines are. If every step counts the same, flood it, ring by ring. If some things must come first, take what's free, and rub it out. If roads have lengths, settle the nearest, and never look back. Being greedy is fine when somebody has proved it. When nobody has, ask about the last choice, and write everything down once. That's how a hundred and thirty seven billion ways became eight hundred and forty sums." },
      ] },
    ] });
})();
