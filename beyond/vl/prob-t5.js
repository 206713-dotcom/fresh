// Probability, topic 5: Chains with no memory. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the walker and the chance it carries gold, the settled share lime, one state blue, the other or a failure rose, a formula violet.
(function () {
  const PI = Math.PI;
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2, dash: [7, 6] }, o);
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  // a smooth 0 to 1 between a and a + d seconds, and a place that hops through a list, one hop every `gap` seconds
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const hops = (L, t0, gap, d) => L.slice(1).reduce((e, v, i) => v === L[i] ? e : `${e}+${(v - L[i]).toFixed(2)}*${go((t0 + i * gap).toFixed(2), d)}`, `${L[0]}`);
  const saw = T => `(t/${T}-floor(t/${T}))`;
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; };

  // the chessboard: where a knight can go from each square, and a random walk of it from a fixed seed
  const J = [[1, 2], [2, 1], [2, -1], [1, -2], [-1, -2], [-2, -1], [-2, 1], [-1, 2]], moves = (r, c) => J.map(([a, b]) => [r + a, c + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < 8 && b < 8);
  const knight = (seed, n) => { const R = rng(seed), q = [[7, 0]]; for (let i = 0; i < n; i++) { const m = moves(...q[i]); q.push(m[Math.floor(R() * m.length)]); } return q; };
  const S = 48, BX = 90, BY = 118, row8 = f => Array.from({ length: 8 }, (_, r) => Array.from({ length: 8 }, (_, c) => f(r, c)));
  const chess = row8((r, c) => (r + c) % 2 ? 'rgba(228,238,178,.20)' : 'rgba(228,238,178,.05)'), none = row8(() => ''), deg = row8((r, c) => moves(r, c).length);
  const heat = { 2: 'rgba(240,110,110,.75)', 3: 'rgba(240,150,110,.7)', 4: 'rgba(245,205,110,.6)', 6: 'rgba(190,220,130,.7)', 8: 'rgba(150,225,170,.9)' };
  const trip = knight(107, 14), KX = trip.map(q => BX + S * (q[1] + 0.5)), KY = trip.map(q => BY + S * (q[0] + 0.5));
  const KN = 'M-12 18 L15 18 C17 4 13 -12 -2 -17 L-4 -22 L-8 -16 C-14 -11 -16 -4 -19 3 C-19 8 -13 9 -10 5 C-6 3 -2 4 -1 0 C0 8 -10 9 -12 18 Z';
  const seen = knight(26, 3360).map((q, i) => [i, q]).filter(([i, q]) => i && q[0] === 7 && q[1] === 0).map(q => q[0]), TX = i => 70 + 820 * i / 3360;

  const day = [{ x: 250, y: 300, lab: 'dry', col: 'blue', loop: PI }, { x: 560, y: 300, lab: 'wet', col: 'rose', loop: 0 }], W = [[0.8, 0.4], [0.2, 0.6]];
  const cv = box(100, 130, 520, 340, [0, 8.4], [0, 1.05]), run = (u, n) => Array.from({ length: n + 1 }, (_, i) => 1 / 3 + (u - 1 / 3) * Math.pow(0.4, i));
  const trail = (u, col, at) => [{ t: 'path', pts: run(u, 8).map((v, i) => [cv.X(i), cv.Y(v)]), col, w: 2.4, at, dur: 5 }, ...run(u, 8).map((v, i) => dot(cv.X(i), cv.Y(v), col, { r: 6.5, at: at + i * 0.18 }))];
  const LINE = 'THERIVERFORGETSWHEREITWAS'.split(''), isV = c => 'AEIOU'.includes(c);
  // Ehrenfest's jar, really played: sixty ticks, a ball chosen at random each time
  const gas = (() => { const R = rng(11), side = Array(20).fill(0), log = side.map(() => []), n = [20]; for (let i = 0; i < 60; i++) { const j = Math.floor(R() * 20); side[j] ^= 1; log[j].push([i, side[j] ? 1 : -1]); n.push(side.filter(v => !v).length); } return { log, n }; })(), GT = 0.26;
  const gb = box(560, 150, 340, 290, [0, 62], [0, 21]);
  const balls = gas.log.map((L, j) => { const x = 95 + 38 * (j % 5), y = 175 + 74 * Math.floor(j / 5); return { t: 'mover', r: 10, col: j % 2 ? 'gold' : 'blue', at: 2, x: L.reduce((e, [i, s]) => `${e}+${205 * s}*${go((3.1 + i * GT).toFixed(2), 0.5)}`, `${x}+6*sin(1.7*t+${j})`), y: `${y}+7*sin(2.1*t+${2.3 * j})` }; });
  // waiting for a pattern: one row of states, with the way back after a failure
  const PX = [130, 350, 570, 800], flow = (y, fin, back, at, a2) => {
    const xb = PX[back], D = 74, A = u => [570 + (xb - 570) * u, y + 30 + 4 * D * u * (1 - u)], node = (x, s, c) => [dot(x, y, 'rgba(20,56,47,1)', { r: 29, at }), { t: 'circle', x, y, r: 29, col: c, at }, say(x, y + 1, s, { al: 'c', px: 19, at })];
    return [...[0, 1, 2].flatMap(i => [arr(PX[i] + 34, y, PX[i + 1] - 36, y, 'dim', { at }), say((PX[i] + PX[i + 1]) / 2, y - 18, fin[i], { al: 'c', col: 'lime', at })]), { t: 'circle', x: PX[0], y: y - 43, r: 14, col: 'dim', w: 2, at }, say(PX[0] + 24, y - 50, 'T', { col: 'dim', px: 18, at }), { t: 'circle', x: PX[1], y: y - 43, r: 14, col: 'dim', w: 2, at }, say(PX[1] + 24, y - 50, 'H', { col: 'dim', px: 18, at }),
      ...node(PX[0], 'start', 'dim'), ...node(PX[1], 'H', 'gold'), ...node(PX[2], 'HT', 'gold'), ...node(PX[3], fin, 'lime'),
      { t: 'path', pts: Array.from({ length: 31 }, (_, i) => A(i / 30)), col: 'rose', w: 3, at: a2 }, { t: 'path', close: true, fill: 'rose', col: 'rose', w: 1, pts: [[xb - 2, y + 29], [xb + 4, y + 45], [xb + 14, y + 36]], at: a2 + 0.4 }, say((570 + xb) / 2, y + 59, fin[2] === 'H' ? 'T: to the start' : 'H: to H', { al: 'c', col: 'rose', px: 19, at: a2 }),
      { t: 'mover', x: `570+${xb - 570}*${saw(2.6)}`, y: `${y + 30}+${4 * D}*${saw(2.6)}*(1-${saw(2.6)})`, r: 8, col: 'gold2', at: a2 + 0.5 }]; };
  const toss = 'THHTHTHTHHTTHHTTHHTTTTHH', bar = (i, y, col, at) => [seg(70 + 34 * i + 4, y, 70 + 34 * (i + 3) - 4, y, col, { w: 7, at })];
  // a cube, and a fly that walks along its edges
  const C3 = i => [625 + 175 * (i & 1) + 85 * (i >> 1 & 1), 420 - 180 * (i >> 2 & 1) - 62 * (i >> 1 & 1)], far = i => 3 - ((i & 1) + (i >> 1 & 1) + (i >> 2 & 1)), fly = [0, 1, 3, 2, 0, 4, 6, 2, 3, 1, 5, 4, 6, 7];
  const edges = [0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [1, 2, 4].filter(b => !(i & b)).map(b => seg(...C3(i), ...C3(i | b), 'dim', { w: 2.4 })));
  const sq = box(560, 110, 360, 360, [0, 1], [0, 1]), SQ = [[640, 410], [860, 410], [860, 190], [640, 190]], tour = [0, 1, 2, 1, 0, 3, 0, 1, 2, 3, 2, 1, 0, 3, 2];
  const sh = box(100, 130, 560, 340, [0, 11.4], [0, 1.08]), mix = [[1, 1], [2, 1], [3, 1], [4, 1], [5, 0.924], [6, 0.614], [7, 0.334], [8, 0.167], [9, 0.085], [10, 0.043], [11, 0.021]];
  const LK = [[0, 0, 1, 0], [0.5, 0, 0, 0], [0.5, 1, 0, 1], [0, 0, 0, 0]].map(r => r.map(v => 0.85 * v + 0.0375));

  BVL.add('prob-t5', {
    title: 'Chains with no memory',
    intro: 'A knight jumps about a chessboard at random. On average it takes exactly 168 moves to get back to its corner, and two lines prove it. The same lines cover the weather, a jar of gas, coin patterns, shuffled cards and the ranking of web pages.',
    chapters: [
      { t: 'The knight comes home', sub: 'A hard question with a two-line answer', s: [
        { k: 'draw', h: 'How long until it is back?',
          n: 'Put a knight in the corner of an empty chessboard. Let it jump at random, every legal move as likely as any other. Off it goes. Sooner or later it lands in that corner again. How long does that take, on average? You could simulate it all night. Or count to three hundred and thirty six, and divide. The answer is a hundred and sixty eight moves. Exactly.',
          items: [
            { t: 'cells', x: BX, y: BY, cell: S, rows: none, cols: chess, at: 0 }, { t: 'rect', x: BX + 2, y: BY + 7 * S + 2, w: S - 4, h: S - 4, col: 'lime', at: 0 }, { t: 'art', x: hops(KX, 9, 1.1, 0.7), y: hops(KY, 9, 1.1, 0.7), s: 1, paths: [{ d: KN, fill: 'gold', col: 'gold2' }], at: 0 },
            ...[...moves(7, 0)].map(([r, c]) => dot(BX + S * (c + 0.5), BY + S * (r + 0.5), 'gold2', { r: 6, at: 1, until: 2 })),
            say(570, 190, 'back in the corner', { px: 23, at: 3 }), say(570, 228, 'after how many moves?', { px: 23, at: 4 }), say(570, 320, '$\\dfrac{336}{2}=168$', { px: 36, col: 'gold', at: 6 }), say(570, 395, 'on average, exactly', { px: 21, col: 'dim', at: 7 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3], p: ['Turn a story into states and a matrix', 'Say where a chain settles, and how fast it forgets', 'Find how long it takes to come back, or to get somewhere', 'Explain shuffles, and how a search engine ranks pages'],
          n: 'First, states and a matrix. Then, where such a thing settles. Then, how long it takes. Cards and web pages come along for the ride.' },
      ] },

      { t: 'One rule', sub: 'Only the present counts', s: [
        { k: 'draw', h: 'Two kinds of day',
          n: 'Here is a small world with two states, dry and wet. After a dry day, it turns wet with chance nought point two. Otherwise it stays dry. After a wet day, it turns dry with chance nought point four. That is the whole model. Tomorrow looks at today, and at nothing else. But no memory does not mean independent. Tomorrow cares a lot about today.',
          items: [
            { t: 'net', nodes: day, P: W, run: false, size: false, r: 46, labels: false, at: 0 }, say(405, 342, '$0.2$', { al: 'c', px: 24, col: 'rose', at: 1 }), say(405, 258, '$0.4$', { al: 'c', px: 24, col: 'blue', at: 3 }), say(125, 300, '$0.8$', { al: 'c', px: 24, col: 'blue', at: 2 }), say(685, 300, '$0.6$', { al: 'c', px: 24, col: 'rose', at: 3.5 }),
            say(480, 150, 'the chances out of each state add up to $1$', { al: 'c', px: 21, col: 'gold', at: 4 }), say(480, 450, '$P(\\text{tomorrow}\\mid\\text{today, and all before})=P(\\text{tomorrow}\\mid\\text{today})$', { al: 'c', px: 23, col: 'violet', at: 5 }) ] },
        { k: 'def', term: 'Markov chain', text: 'States, and a chance $p_{ij}$ to step from $i$ to $j$ that depends only on $i$. Put them in a matrix $P$: row $i$ says where you go from $i$, and every row adds to $1$. If $\\pi$ is the row of chances today, tomorrow’s is $\\pi P$, and after $n$ steps it is $\\pi P^n$.',
          n: 'This is a Markov chain. Write the chances in a matrix. Each row says where you go from one state, so it adds to one. Today’s chances are a row too. Multiply by P, and you have tomorrow’s. Multiply n times, and you have n days from now.' },
        { k: 'draw', h: 'Dry today. Wet in two days?',
          n: 'What does that multiplication do? Say it is dry today. Will it rain in two days? There are two ways. It stays dry, and then turns: nought point eight times nought point two. Or it turns, and stays wet: nought point two times nought point six. Together, nought point two eight. Add up over every place you could be in between: that is all a matrix product does.',
          items: [
            { t: 'tree', cx: 330, cy: 305, w: 520, hh: 330, br: [{ lab: 'dry', p: '0.8', col: 'blue', ch: [{ lab: 'dry', p: '0.8', col: 'blue' }, { lab: 'wet', p: '0.2', col: 'rose' }] }, { lab: 'wet', p: '0.2', col: 'rose', ch: [{ lab: 'dry', p: '0.4', col: 'blue' }, { lab: 'wet', p: '0.6', col: 'rose' }] }], seq: [{ at: 1 }, { at: 2 }], runs: [{ path: [0, 1], col: 'gold', at: 4 }, { path: [1, 1], col: 'gold', at: 5 }], at: 0 },
            say(640, 215, '$0.8\\times0.2=0.16$', { px: 24, at: 4 }), say(640, 275, '$0.2\\times0.6=0.12$', { px: 24, at: 5 }), seg(640, 308, 860, 308, 'dim', { at: 6 }), say(640, 345, '$0.28$', { px: 30, col: 'gold', at: 6 }) ] },
        { k: 'q', q: 'A dry day turns wet with chance $0.3$. A wet day turns dry with chance $0.5$. It is dry today. Chance that it is dry in two days?', qn: 'A dry day turns wet with chance nought point three. A wet day turns dry with chance nought point five. It is dry today. What is the chance that it is dry in two days?',
          o: ['$0.49$', '$0.64$', '$0.85$', '$0.15$'], c: 1, a: '$0.7\\times0.7+0.3\\times0.5=0.64$', w: ['Two ways: stay dry twice, or turn wet and come back', '$0.49$ forgets the way through a wet day', '$0.15$ is only that way', '$0.85$ adds $0.7$ and $0.15$: one factor is missing'],
          an: 'Nought point six four. Stay dry twice, that is nought point four nine. Or get wet, and dry again: nought point one five. Add both.' },
      ] },

      { t: 'Where it settles', sub: 'And how fast it forgets', s: [
        { k: 'draw', h: 'Start dry, or start wet',
          n: 'Now let it run. Start on a dry day, and follow the chance of rain. Nought, point two, point two eight, and it creeps up to a third. Start on a wet day instead. Down it comes, to the same third. After a week, nobody can tell which start you had. The weather still changes. It is the chance that has stopped moving. That is called the stationary distribution.',
          items: [
            cv.ax({ at: 1, xt: [1, 2, 3, 4, 5, 6, 7, 8], yt: [0.5, 1] }), say(cv.X(8.4), cv.Y(0) + 46, 'days', { al: 'r', col: 'dim', px: 18, at: 1 }), say(cv.X(0) + 6, 112, 'chance of rain', { col: 'dim', px: 18, at: 1 }), ...trail(0, 'blue', 1.5), ...trail(1, 'rose', 3),
            dash(cv.X(0), cv.Y(1 / 3), cv.X(8.4), cv.Y(1 / 3), 'lime', { at: 2.5 }), say(cv.X(8.4) + 12, cv.Y(1 / 3), '$\\frac13$', { px: 27, col: 'lime', at: 2.5 }), say(700, 175, 'started wet', { col: 'rose', at: 3 }), say(700, 430, 'started dry', { col: 'blue', at: 1.5 }), say(700, 240, '$\\pi P=\\pi$', { px: 29, col: 'lime', at: 8 }) ] },
        { k: 'eq', h: 'The gap shrinks by the same factor', at: [1, 2, 4, 5],
          lines: ['u_{n+1}=(1-u_n)\\,a+u_n\\,(1-b)', 'u=(1-u)\\,a+u\\,(1-b)\\;\\Rightarrow\\;u=\\frac a{a+b}=\\frac{0.2}{0.6}=\\frac13', 'u_{n+1}-u=(1-a-b)\\,(u_n-u)', 'u_n-u=(1-a-b)^n\\,(u_0-u)=0.4^n\\,(u_0-u)'], box: 1,
          n: 'Let u be the chance of rain. It rains tomorrow if it is dry and turns, or wet and stays. Settled means that u does not change, so solve for it: a over a plus b. Now subtract the two lines. Each day, the gap is multiplied by one minus a minus b, here nought point four. So after n days it is nought point four to the n. Five days, and one percent is left.' },
        { k: 'calc', h: 'Three brands', q: 'Each week, customers move between brands A, B and C: $P=\\begin{pmatrix}0.5&0.3&0.2\\\\0.2&0.6&0.2\\\\0.3&0.3&0.4\\end{pmatrix}$. What share does each get in the end?', qn: 'Each week customers move between brands A, B and C, with the matrix on the board. What share does each brand get in the end?',
          fig: [{ t: 'net', nodes: [{ x: 755, y: 165, lab: 'A', col: 'gold', loop: -PI / 2 }, { x: 640, y: 365, lab: 'B', col: 'blue', loop: PI * 0.8 }, { x: 870, y: 365, lab: 'C', col: 'rose', loop: PI * 0.2 }], P: [[0.5, 0.2, 0.3], [0.3, 0.6, 0.3], [0.2, 0.2, 0.4]], r: 32, size: false, per: 1.6 }, say(810, 150, '$\\frac9{28}$', { px: 26, col: 'gold', step: 3 }), say(640, 440, '$\\frac{12}{28}$', { al: 'c', px: 26, col: 'blue', step: 3 }), say(870, 440, '$\\frac7{28}$', { al: 'c', px: 26, col: 'rose', step: 3 })],
          steps: [
            { s: '$\\pi P=\\pi$, columns A and C:', why: 'the row $\\pi$ meets the columns of $P$', n: 'Settled means pi P equals pi. The row meets the columns, so read down a column: who arrives at A, and who arrives at C.' },
            { s: '$C=0.2A+0.2B+0.4C$ and $A+B=1-C$ give $C=\\frac14$', why: '$0.6C=0.2(1-C)$', n: 'Column C is kind. A and B send it the same share, and together they are one minus C. So C is a quarter.' },
            { s: '$0.5A=0.2B+0.3C$ with $B=\\frac34-A$ gives $A=\\frac9{28}$', why: '$0.7A=0.15+0.075$', n: 'Put that into column A, with B equal to three quarters minus A. A is nine twenty eighths.' },
            { s: '$\\pi=\\left(\\frac9{28},\\frac{12}{28},\\frac7{28}\\right)=(0.32,\\;0.43,\\;0.25)$', why: 'check: it adds to $1$', n: 'B gets what is left, twelve twenty eighths. And it adds to one.' } ] },
        { k: 'draw', h: 'The first chain was a poem',
          n: 'Andrei Markov made these chains to win an argument. Another mathematician had claimed that averages settle only for independent trials, so steady marriage statistics proved free will. Markov took a poem by Pushkin, and sorted twenty thousand letters by hand, into vowels and consonants. A vowel seldom follows a vowel. So letters do depend on each other. And still the share settles, at forty three percent.',
          items: [
            ...[0].map(() => ({ t: 'cells', x: 55, y: 125, cell: 34, rows: [LINE], cols: [LINE.map(c => isV(c) ? 'gold' : 'blue')], px: 19, at: 2 })), say(480, 190, 'vowels gold, consonants blue', { al: 'c', col: 'dim', px: 18, at: 2.5 }),
            { t: 'net', nodes: [{ x: 310, y: 350, lab: 'V', col: 'gold', loop: PI }, { x: 610, y: 350, lab: 'C', col: 'blue', loop: 0 }], P: [[0.128, 0.663], [0.872, 0.337]], r: 42, size: false, per: 1.7, at: 3 }, say(460, 392, '$0.872$', { al: 'c', px: 22, at: 3.3 }), say(460, 308, '$0.663$', { al: 'c', px: 22, at: 3.6 }), say(190, 350, '$0.128$', { al: 'c', px: 22, col: 'rose', at: 3 }), say(735, 350, '$0.337$', { al: 'c', px: 22, at: 3.6 }),
            say(460, 478, 'share of vowels $=\\dfrac{0.663}{0.663+0.872}=0.432$', { al: 'c', px: 23, col: 'lime', at: 5 }) ] },
      ] },

      { t: 'The knight, solved', sub: 'Count the doors, then turn it over', s: [
        { k: 'draw', h: 'Traffic along one edge',
          n: 'Back to the knight. Its board is a graph: squares, joined when a move connects them. Take two points of any graph, one with three edges and one with five. Put weight three on the first, and five on the second. At each step, the weight leaves along all edges equally. So exactly one goes along every edge. One each way. Nothing builds up, so this is settled. Your share goes with your number of edges.',
          items: [
            ...[[90, 190], [90, 410]].map(([x, y]) => seg(300, 300, x, y, 'dim', { w: 3, at: 2 })), seg(300, 300, 640, 300, 'dim', { w: 3, at: 2 }), ...[[850, 150], [890, 250], [890, 350], [850, 450]].map(([x, y]) => seg(640, 300, x, y, 'dim', { w: 3, at: 2 })),
            ...[[90, 190], [90, 410]].flatMap(([x, y]) => [{ t: 'mover', x: `300+${x - 300}*${saw(1.8)}`, y: `300+${y - 300}*${saw(1.8)}`, r: 9, col: 'gold', at: 5 }]), ...[[850, 150], [890, 250], [890, 350], [850, 450]].map(([x, y]) => ({ t: 'mover', x: `640+${x - 640}*${saw(1.8)}`, y: `300+${y - 300}*${saw(1.8)}`, r: 9, col: 'blue', at: 5 })),
            { t: 'mover', x: `300+340*${saw(1.8)}`, y: 289, r: 9, col: 'gold', at: 5 }, { t: 'mover', x: `640-340*${saw(1.8)}`, y: 311, r: 9, col: 'blue', at: 5 },
            dot(300, 300, '#14382f', { r: 34, at: 2 }), { t: 'circle', x: 300, y: 300, r: 34, col: 'gold', at: 2 }, dot(640, 300, '#14382f', { r: 34, at: 2 }), { t: 'circle', x: 640, y: 300, r: 34, col: 'blue', at: 2 }, say(300, 301, '$3$', { al: 'c', px: 29, at: 3 }), say(640, 301, '$5$', { al: 'c', px: 29, at: 3.4 }),
            say(470, 250, '$3\\times\\frac13=1$', { al: 'c', px: 24, col: 'gold', at: 5 }), say(470, 352, '$5\\times\\frac15=1$', { al: 'c', px: 24, col: 'blue', at: 6 }), say(470, 470, '$\\pi_i=\\dfrac{\\text{edges at }i}{\\text{all edges, counted from both ends}}$', { al: 'c', px: 24, col: 'lime', at: 8 }) ] },
        { k: 'draw', h: 'Count the moves',
          n: 'So count the knight’s moves from every square. Two in a corner. Eight in the middle. Add up the whole board, and you get three hundred and thirty six. The corner’s share of the time is two out of that. A square in the middle gets four times as much. Corners just have only two doors.',
          items: [
            { t: 'cells', x: BX, y: BY, cell: S, rows: deg, cols: deg.map(r => r.map(v => heat[v])), px: 20, at: 0, dur: 3 }, { t: 'rect', x: BX + 1, y: BY + 7 * S + 1, w: S - 2, h: S - 2, col: 'ink', lw: 4, at: 1 }, { t: 'rect', x: BX + 3 * S, y: BY + 3 * S, w: 2 * S, h: 2 * S, col: 'ink', lw: 4, at: 2 },
            say(550, 175, 'all moves: $336$', { px: 27, at: 3 }), say(550, 265, '$\\pi_{\\text{corner}}=\\dfrac2{336}=\\dfrac1{168}$', { px: 27, col: 'rose', at: 4 }), say(550, 365, '$\\pi_{\\text{middle}}=\\dfrac8{336}=\\dfrac1{42}$', { px: 27, col: 'lime', at: 5 }) ] },
        { k: 'draw', h: 'From a share to a wait',
          n: 'Last step. Here is a real run of three thousand three hundred and sixty moves, and each line is a visit to the corner. You expect one visit in a hundred and sixty eight moves. That makes twenty. So twenty gaps fill the whole run, and the average gap has to be a hundred and sixty eight. The gaps themselves are wild. But their average is one over the share.',
          items: [
            arr(60, 250, 915, 250, 'dim', { at: 1 }), say(905, 285, '$3360$ moves', { al: 'r', col: 'dim', at: 1 }), ...seen.map((i, k) => seg(TX(i), 180, TX(i), 250, 'gold', { w: 3, at: 1 + k * 0.05 })), say(70, 150, 'visits to the corner: $20$', { col: 'gold', px: 22, at: 3 }), { t: 'mover', x: '70+820*(t/9-floor(t/9))', y: 250, r: 8, col: 'gold2', at: 1 }, say(480, 375, '$\\text{average time to return to }i\\;=\\;\\dfrac1{\\pi_i}$', { al: 'c', px: 30, col: 'lime', at: 5.5 }), say(480, 460, 'corner: $168$ moves, $\\;$middle: $42$ moves', { al: 'c', px: 22, at: 6.4 }) ] },
        { k: 'q', q: 'A walk on a graph whose degrees add up to $48$ stands on a vertex with $3$ edges. How long until it is back, on average?', qn: 'The degrees of a graph add up to forty eight. A random walk stands on a vertex with three edges. How long until it is back, on average?',
          o: ['$3$ steps', '$8$ steps', '$16$ steps', '$48$ steps'], c: 2, a: '$\\pi=\\dfrac3{48}=\\dfrac1{16}$, so $16$ steps', w: ['The $48$ already counts every edge twice', '$8$ halves it a second time', '$3$ is the number of doors, $48$ forgets them'],
          an: 'Sixteen. Its share is three out of forty eight, one sixteenth. Turn it over. If you said eight, you halved for the two ends of each edge, but the degrees already count both.' },
      ] },

      { t: 'Gas, and a walk that swings', sub: 'What settled does not mean', s: [
        { k: 'draw', h: 'Twenty balls, two halves',
          n: 'Here is a jar of gas, with a line down the middle. All twenty molecules start on the left. At each tick, one of them, picked at random, changes sides. The count falls to about ten, and wobbles. In the long run every ball is a fair coin. So all on the left is one chance in two to the twenty: about once in a million ticks. With a hundred molecules, at a tick a nanosecond, you wait forty million million years. It is allowed. It is only hopeless.',
          items: [
            { t: 'rect', x: 65, y: 130, w: 410, h: 320, col: 'ink', at: 0 }, dash(270, 130, 270, 450, 'dim', { at: 0 }), ...balls.map(b => Object.assign(b, { at: 1 })),
            gb.ax({ at: 1, xt: [20, 40, 60], yt: [10, 20] }), say(gb.X(0) + 4, 128, 'number on the left', { col: 'dim', px: 18, at: 1 }), say(gb.X(62), gb.Y(0) + 46, 'ticks', { al: 'r', col: 'dim', px: 18, at: 1 }), dash(gb.X(0), gb.Y(10), gb.X(62), gb.Y(10), 'lime', { at: 3 }), { t: 'path', pts: gas.n.map((v, i) => [gb.X(i), gb.Y(v)]), col: 'gold', w: 3, at: 2, dur: 15.6 },
            say(270, 482, 'all left again: $2^{20}$ ticks', { al: 'c', px: 21, col: 'rose', at: 5, until: 6 }), say(270, 482, '$100$ molecules: $2^{100}$ ticks', { al: 'c', px: 21, col: 'rose', at: 6.2 }) ] },
        { k: 'q', q: 'A token walks at random round a square, one corner at each step. What is the chance that it is at its starting corner after $101$ steps?', qn: 'A token walks at random around a square, one corner at each step. What is the chance that it is at its starting corner after a hundred and one steps?',
          o: ['$\\frac14$', '$\\frac12$', '$0$', 'very nearly $\\frac14$'], c: 2, a: '$0$: after an odd number of steps it is on the other colour', w: ['Every step changes the colour, so $101$ steps end on the other one', '$\\frac14$ is its share of the time, and that is still right', 'Chances settle only with no hidden rhythm. A pause now and then cures it'],
          fig: [...[0, 1, 2, 3].map(i => seg(...SQ[i], ...SQ[(i + 1) % 4], 'dim', { w: 3 })), ...SQ.map(([x, y], i) => dot(x, y, i % 2 ? 'blue' : 'rose', { r: 15 })), say(640, 450, 'start', { al: 'c' }), { t: 'mover', x: hops(tour.map(i => SQ[i][0]), 1, 1, 0.6), y: hops(tour.map(i => SQ[i][1]), 1, 1, 0.6), r: 11, col: 'gold' }],
          an: 'Nought. Colour the corners in turn. Every step changes the colour, so after an odd number of steps it cannot be at the start. A quarter is its share of the time, and that is right. But the chance swings for ever.' },
        { k: 'tip', warn: true, h: 'Settled is not stopped', wrong: '$\\pi P=\\pi$, so the chain has come to rest.', strikeAt: 1, p: 'The chances stand still. The walker never does. And chances settle only if you can get everywhere, with no fixed rhythm.',
          n: 'Two traps. Settled does not mean stopped. The knight jumps for ever, and only the chances stand still. And they settle only if you can get everywhere, with no rhythm like that.' },
      ] },

      { t: 'How long until?', sub: 'One step, then the same problem again', s: [
        { k: 'draw', h: 'Two patterns of coins',
          n: 'Toss a coin until you see heads, tails, heads. Your friend waits for heads, tails, tails. Each has chance one in eight in any three tosses. But you will wait longer. Remember how far you have got. Now look at the last step. Your friend has heads, tails, and gets a heads. Bad luck, but that heads is a new start. You have heads, tails, and get a tails. That is no use. Back to the beginning.',
          items: [...flow(200, 'HTH', 0, 4, 8), ...flow(395, 'HTT', 1, 4.5, 6)] },
        { k: 'eq', h: 'Look one toss ahead', at: [1, 3, 4, 5],
          lines: ['E_{\\text{start}}=1+\\tfrac12E_{\\text{start}}+\\tfrac12E_H\\;\\Rightarrow\\;E_{\\text{start}}=2+E_H', 'E_H=1+\\tfrac12E_H+\\tfrac12E_{HT}\\;\\Rightarrow\\;E_H=2+E_{HT}', '\\text{HTH: }\\;E_{HT}=1+\\tfrac12E_{\\text{start}}=6\\;\\Rightarrow\\;E_{\\text{start}}=10', '\\text{HTT: }\\;E_{HT}=1+\\tfrac12E_H=4\\;\\Rightarrow\\;E_{\\text{start}}=8'], box: 2,
          n: 'Let E be the average wait from where you are. One toss is taken for certain, and that is the one. Then it is the same problem, from wherever you land. So the start costs two more than heads, and heads costs two more than heads, tails. Yours goes back to the start: six, so ten tosses in all. Your friend goes back to heads: four, so eight in all.' },
        { k: 'draw', h: 'Why equal chances, and unequal waits',
          n: 'How can that be, if both turn up equally often? Here are twenty four tosses. Both patterns come three times. But heads, tails, heads can start again inside its own end. So it comes in clumps, and between the clumps you wait. The other one can never overlap itself, so it is spread out.',
          items: [
            { t: 'cells', x: 70, y: 225, cell: 34, rows: [toss.split('')], cols: [toss.split('').map(c => c === 'H' ? 'gold' : 'dim')], px: 19, at: 1 }, ...[2, 4, 6].flatMap((i, k) => bar(i, 205 - 13 * k, 'rose', 2 + k * 0.15)), ...[9, 13, 17].flatMap(i => bar(i, 276, 'lime', 2.5)), say(70, 145, 'HTH: three in a clump', { col: 'rose', px: 22, at: 3 }), say(376, 310, 'HTT: never overlaps', { col: 'lime', px: 22, at: 5 }), say(480, 410, 'same share, $\\frac18$, but a different wait from a fresh start', { al: 'c', px: 23, at: 4 }) ] },
        { k: 'q', q: 'How many tosses, on average, until two heads in a row?', qn: 'How many tosses does it take, on average, until you see two heads in a row?',
          o: ['$4$', '$5$', '$6$', '$8$'], c: 2, a: '$E_{\\text{start}}=2+E_H,\\;\\;E_H=1+\\frac12E_{\\text{start}}\\;\\Rightarrow\\;E_{\\text{start}}=6$', w: ['$E_H=4$: a tail sends you back to the start', '$4$ is the average gap between two sightings, not the first wait', '$8$ is the answer for three letters like HTT'],
          an: 'Six. The start costs two more than heads. From heads, a tail sends you right back. Solve, and you get six. The tempting answer is four, one over a quarter. But that is the gap between two sightings, and they may overlap.' },
        { k: 'calc', h: 'A fly on a cube', q: 'A fly walks along the edges of a cube, picking one of the three edges at random each time. How many steps, on average, to the opposite corner?', qn: 'A fly walks along the edges of a cube, picking one of three edges at random at each corner. How many steps, on average, to the opposite corner?',
          fig: [...edges, ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => dot(...C3(i), i === 7 ? 'lime' : i ? 'dim' : 'rose', { r: 9 })), say(C3(0)[0], C3(0)[1] + 34, 'start', { al: 'c', col: 'rose' }), say(C3(7)[0], C3(7)[1] - 30, 'goal', { al: 'c', col: 'lime' }), { t: 'mover', x: hops(fly.map(i => C3(i)[0]), 1, 1, 0.7), y: hops(fly.map(i => C3(i)[1]), 1, 1, 0.7), r: 9, col: 'gold' }, ...[[1, 12, 24], [2, 12, -20], [3, 14, 20], [4, -26, -14], [5, 12, 22], [6, 12, -20]].map(([i, dx, dy]) => say(C3(i)[0] + dx, C3(i)[1] + dy, `$${far(i)}$`, { px: 22, col: 'gold', step: 0 }))],
          steps: [
            { s: 'State: the distance to the goal, $3,2,1,0$', why: 'all corners at one distance behave alike', n: 'Eight corners make eight unknowns. But only the distance to the goal matters: three, two, one or nought. So four states.' },
            { s: '$k_3=1+k_2,\\quad k_2=1+\\frac13k_3+\\frac23k_1,\\quad k_1=1+\\frac23k_2$', why: 'one step, then start again from there', n: 'From the start, every edge goes to two. From two, one edge goes back, and two go on. From one, two edges go back, and one arrives.' },
            { s: '$k_2=1+\\frac13(1+k_2)+\\frac23\\left(1+\\frac23k_2\\right)=2+\\frac79k_2$', why: 'everything in terms of $k_2$', n: 'Put the outer two into the middle one. You get two plus seven ninths of itself.' },
            { s: '$k_2=9,\\quad k_1=7,\\quad k_3=10$', why: '$\\frac29k_2=2$', n: 'So k two is nine, and the answer is ten. Ten steps, to get three edges away.' } ] },
        { k: 'calc', h: 'Deuce', q: 'At deuce you win each point with chance $0.6$. You must get two points ahead. What is your chance of winning the game, and how many points does it last?', qn: 'In tennis, at deuce, you must get two points ahead. You win each point with chance nought point six. What is your chance of winning the game, and how many points does it last?',
          steps: [
            { s: 'Two points: win both $0.36$, lose both $0.16$, split $0.48$', why: 'a split is deuce again', n: 'Look two points ahead. You win both, you lose both, or you split them, and then it is deuce again.' },
            { s: '$w=0.36+0.48\\,w\\;\\Rightarrow\\;w=\\dfrac{0.36}{0.52}=0.692$', why: 'the same problem again', n: 'So w is the chance to win both, plus nought point four eight times w. That gives sixty nine percent. A small edge on a point is a bigger one on a game.' },
            { s: '$L=2+0.48\\,L\\;\\Rightarrow\\;L=\\dfrac2{0.52}=3.85$ points', why: 'two points are always played', n: 'For the length, two points are always played. That makes three point eight five.' } ] },
      ] },

      { t: 'Cards and web pages', sub: 'Two chains you have met', s: [
        { k: 'draw', h: 'How many shuffles?',
          n: 'A pack of cards is a chain too. Its states are all the orders of the pack, and a riffle shuffle is one step. How many until it is mixed? Dave Bayer and Persi Diaconis worked it out in nineteen ninety two. One shuffle, two, three, four: as far from mixed as you can be. Then it falls off a cliff. After seven you are two thirds of the way down.',
          items: [
            sh.ax({ at: 1, xt: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], yt: [0.5, 1] }), say(sh.X(11.4), sh.Y(0) + 46, 'riffle shuffles', { al: 'r', col: 'dim', px: 18, at: 1 }), say(sh.X(0) + 6, 112, 'distance from mixed', { col: 'dim', px: 18, at: 1 }),
            { t: 'path', pts: mix.slice(0, 4).map(([x, y]) => [sh.X(x), sh.Y(y)]), col: 'gold', w: 3, at: 4, dur: 2 }, { t: 'path', pts: mix.slice(3).map(([x, y]) => [sh.X(x), sh.Y(y)]), col: 'gold', w: 3, at: 5, dur: 2.5 }, ...mix.map(([x, y], i) => dot(sh.X(x), sh.Y(y), i === 6 ? 'lime' : 'gold', { r: i === 6 ? 10 : 6, at: i < 4 ? 4 + i * 0.25 : 5 + (i - 4) * 0.14 })), say(sh.X(7) + 20, sh.Y(0.334) - 14, '$7$ shuffles: $0.33$', { px: 22, col: 'lime', at: 6 }), say(685, 190, 'a cutoff:', { px: 22, at: 5 }), say(685, 222, 'nothing, nothing,', { px: 22, at: 5 }), say(685, 254, 'then everything', { px: 22, at: 5.5 }) ] },
        { k: 'draw', h: 'A surfer with no plan',
          n: 'And this is how Google began. Four pages, joined by links. A surfer clicks a random link, for ever. A page is important if the surfer is often there. So its rank is its share in the stationary distribution. But some pages are dead ends. So with chance fifteen percent the surfer gets bored, and jumps to any page at all. Now it must settle. Page three wins, and page four lives on jumps alone.',
          items: [
            { t: 'net', nodes: [{ x: 170, y: 225, lab: '1', col: 'gold' }, { x: 170, y: 435, lab: '2', col: 'blue' }, { x: 420, y: 320, lab: '3', col: 'lime' }, { x: 580, y: 450, lab: '4', col: 'rose' }], P: LK, hide: 0.05, r: 42, per: 1.7, wait: 3, at: 1 },
            { t: 'chart', x: 670, y: 190, w: 245, h: 230, vals: [0.373, 0.196, 0.394, 0.0375], labels: ['1', '2', '3', '4'], cols: ['gold', 'blue', 'lime', 'rose'], max: 0.45, dp: 2, px: 19, at: 7.6 }, say(792, 150, 'rank', { al: 'c', px: 21, at: 7.6 }), say(350, 130, '$85\\%$ follow a link, $15\\%$ jump anywhere', { al: 'c', px: 21, col: 'gold', at: 6 }) ] },
        { k: 'q', q: 'With the same $85\\%$ rule, there are $20$ pages. Nobody links to page $20$. What is its rank?', qn: 'The same rule, with twenty pages. Nobody links to page twenty. What is its rank?',
          o: ['$0$', '$0.0075$', '$0.05$', '$0.0425$'], c: 1, a: '$\\dfrac{0.15}{20}=0.0075$', w: ['Only jumps reach it: $15\\%$ of all steps, shared by $20$ pages', '$0$ forgets the jumps', '$0.05$ is a fair share, $0.0425$ uses the $85\\%$'],
          an: 'Nought point nought nought seven five. Only jumps reach it, and fifteen percent of the steps are jumps, shared by twenty pages.' },
        { k: 'tip', more: true, h: 'Build a chain to order', p: 'Want to sample states with weights $w_i$? Propose a move $i\\to j$ and accept it with chance $\\min\\!\\left(1,\\dfrac{w_j}{w_i}\\right)$, else stay. Traffic balances on every edge, so the chain settles on $w$.',
          n: 'Going further: choose where to settle, and build the chain. Propose a step. If the new weight is bigger, go. If not, go with chance new over old. That is the Metropolis method, and it never needs the total of the weights.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: 'A machine that works today is broken tomorrow with chance $0.1$. A broken one works tomorrow with chance $0.6$.', ctxn: 'A machine that works today is broken tomorrow with chance nought point one. A broken one works again tomorrow with chance nought point six.',
          parts: [
            { q: 'It works today. Find the chance that it works in two days.', qn: 'It works today. Find the chance that it works in two days.', m: 2, a: ['M1 $0.9\\times0.9+0.1\\times0.6$', 'A1 $0.87$'], an: 'Two ways through tomorrow. Nought point eight one, plus nought point nought six: nought point eight seven.' },
            { q: 'Find the share of days it works in the long run.', qn: 'Find the share of days on which it works, in the long run.', m: 2, a: ['M1 $\\pi_W\\times0.1=\\pi_B\\times0.6$, with $\\pi_W+\\pi_B=1$', 'A1 $\\pi_W=\\frac67$'], an: 'Balance the traffic between the two states. Six sevenths.' },
            { q: 'It is broken today. Find the average time until it is next broken. Check it by looking one step ahead.', qn: 'It is broken today. Find the average time until it is next broken, and check it by looking one step ahead.', m: 4, a: ['M1 $\\dfrac1{\\pi_B}$', 'A1 $7$ days', 'M1 From working: $k=1+0.9k$, so $k=10$', 'A1 $1+0.6\\times10=7$'], w: 'A broken day straight after counts as a return after $1$ day.', an: 'One over a seventh is seven days. Now the check. From a working day, the wait is ten. So it is one step, plus nought point six times ten. Seven again.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 5],
          p: ['The next step sees only the present: $\\pi\\to\\pi P$, and every row adds to $1$', 'Settled: $\\pi P=\\pi$. On a graph, $\\pi_i=\\dfrac{\\text{edges at }i}{\\text{all degrees}}$', 'The gap shrinks by a fixed factor each step, if there is no rhythm', 'Average return time $=\\dfrac1{\\pi_i}$', 'How long until? $k_i=1+\\sum_j p_{ij}k_j$: one step, then the same problem'],
          n: 'The next step looks at the present, and at nothing else. Settled means the chances stand still, while the walker goes on. The start is forgotten, by the same factor every step. How long until you are back? Turn the share over: for the knight, a hundred and sixty eight. How long until anything else? Take one step, and ask again.' },
      ] },
    ],
  });
})();
