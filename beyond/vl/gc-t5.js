// Graphs and counting, topic 5 — Boxes, blocks and the largest family. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the first of two (rows, votes for Ada, parts) gold, the second blue, what breaks a rule rose, results lime.
(function () {
  const PI = Math.PI, TAU = 2 * PI;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al }), S = (o, step) => Object.assign(o, { step }), off = (o, until) => Object.assign(o, { until });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, dot: K.dot, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x, y, w, h); } };
  const card = (g, x, y, w, h, r, fill, edge, lw) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.stroke(); } };
  const ring = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 3; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const DARK = '#0a1914';

  // a pack of 52 (values 0 to 51): after one riffle, and after a real shuffle; the longest climb in each, and its piles
  const rng = s => () => (s = s * 48271 % 2147483647) / 2147483647;
  const RIF = (() => { const r = rng(9), a = []; let i = 0, j = 26; while (a.length < 52) { const L = 26 - i, R = 52 - j; a.push(r() * (L + R) < L ? i++ : j++); } return a; })();
  const MIX = (() => { const r = rng(3), a = Array.from({ length: 52 }, (_, i) => i); for (let i = 51; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; })();
  // patience: for each card its pile and its place in the pile, and a longest climb read backwards through the piles
  const deal = a => { const P = [], at = [], back = []; a.forEach((v, i) => { let p = P.findIndex(q => a[q[q.length - 1]] > v); if (p < 0) { p = P.length; P.push([]); } back[i] = p ? P[p - 1][P[p - 1].length - 1] : -1; at[i] = [p, P[p].length]; P[p].push(i); }); const run = []; for (let i = P[P.length - 1][P[P.length - 1].length - 1]; i >= 0; i = back[i]) run.unshift(i); return { n: P.length, at, run }; };
  const DR = deal(RIF), DM = deal(MIX);

  // fifteen people, seven days, five groups of three: every one of the 105 pairs exactly once (checked by a script)
  const DAYS = [['ALO', 'BJK', 'CFG', 'DHN', 'EIM'], ['ACH', 'BDG', 'EJO', 'FIL', 'KMN'], ['AFN', 'BCI', 'DEL', 'GJM', 'HKO'], ['ADJ', 'BLN', 'CMO', 'EFK', 'GHI'], ['AEG', 'BFO', 'CDK', 'HLM', 'IJN'], ['AIK', 'BEH', 'CJL', 'DFM', 'GNO'], ['ABM', 'CEN', 'DIO', 'FHJ', 'GKL']];
  const PAL = ['#e8bd62', '#8cc8ff', '#f6a58a', '#9fe0b6', '#c9a6f5', '#e4eeb2', '#ff8a7a', '#6fd0c8', '#d98fc0', '#a9b6c4'];

  // two Latin squares of side 10 laid on each other, Parker's: all hundred pairs once (checked by a script)
  const TEN = '00471876299385346152 86115728703994450263 95802267387149561304 59968133074872602415 73699082441758013526 68740991835527124630 37087519928466235041 14253640516203778899 21324354650610899778 42536405162031987987'.split(' ').map(r => Array.from({ length: 10 }, (_, c) => [+r[2 * c], +r[2 * c + 1]]));
  // side 4: rows + columns, and twice the rows + columns, in the field with four elements
  const M2 = [0, 2, 3, 1], L1 = (r, c) => r ^ c, L2 = (r, c) => M2[r] ^ c;

  const perms = a => a.length < 2 ? [a] : a.flatMap((x, i) => perms(a.filter((_, j) => j !== i)).map(p => [x, ...p])), Q24 = perms([0, 1, 2, 3]).map((p, i) => [i * 7 % 24, p]).sort((a, b) => a[0] - b[0]).map(q => q[1]);
  // the sixteen subsets of four people, in rows by size
  const SUB = []; for (let m = 0; m < 16; m++) SUB.push({ m, k: [0, 1, 2, 3].filter(i => m >> i & 1) }); const SXY = []; [0, 1, 2, 3, 4].forEach(k => { const L = SUB.filter(s => s.k.length === k).sort((a, b) => a.k.join('') < b.k.join('') ? -1 : 1); L.forEach((s, i) => { SXY[s.m] = [300 + (i - (L.length - 1) / 2) * 94, 490 - k * 88]; }); });

  // the staircase of 5 + 3 with its hooks
  const HK = [[6, 5, 4, 2, 1], [3, 2, 1]], HX = c => 596 + c * 62, HY = r => 200 + r * 62;
  // eleven people in groups of 4, 4 and 3
  const P11 = [[628, 180], [668, 150], [628, 250], [590, 212], [872, 150], [912, 180], [912, 250], [946, 212], [724, 420], [770, 440], [816, 420]], G11 = [0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2], E11 = []; P11.forEach((a, i) => P11.forEach((b, j) => { if (i < j && G11[i] !== G11[j]) E11.push({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: 'rgba(228,238,178,.42)', w: 1.5, step: 1 }); }));
  // the ring of thirteen with the plate 0, 1, 3, 9
  const P13 = i => [782 + 112 * Math.sin(i / 13 * TAU), 322 - 112 * Math.cos(i / 13 * TAU)], PL = [0, 1, 3, 9];

  BVL.add('gc-t5', {
    title: 'Boxes, blocks and the largest family',
    intro: 'One number tells you whether a pack of cards was really shuffled. Behind it are staircases of boxes, and behind those one habit: find the right picture, count it twice, and the largest possible answer falls out.',
    chapters: [
      { t: 'Did you shuffle?', sub: 'One number gives you away', s: [
        fx('Two packs of cards',
          N('Here is a new pack of cards in order, one dot for each card: along is its place, up is its value.', 'Cut it in half and riffle it, once.', 'Looks mixed, doesn\'t it?', 'But these cards climb from left to right, every one.', 'After one riffle there is always a climb of twenty six or more.', 'Now a pack that was shuffled properly.', 'The longest climb in it has only eleven cards.', 'So I don\'t have to watch your hands, I just count.'),
          [T(250, 506, 'place in the pack', 0, 'dim', 18, 'c'), T(74, 118, 'value', 0, 'dim', 18), T(710, 506, 'place in the pack', 5, 'dim', 18, 'c'), T(534, 118, 'value', 5, 'dim', 18), T(296, 118, 'one riffle', 1, 'gold', 23, 'c'), T(762, 118, 'really shuffled', 5, 'blue', 23, 'c'), T(430, 454, `climb: $${DR.run.length}$`, 4, 'lime', 24, 'r'), T(890, 454, `climb: $${DM.run.length}$`, 6, 'lime', 24, 'r')],
          (g, q) => {
            const { on, at, C, line, dot } = q, pan = (x0, c, a, D, k0, k1, kr) => { const X = i => x0 + 12 + i * 6.7, Y = v => 480 - v * 6.5; fade(g, on(k0), () => { line(g, x0, 487, x0 + 366, 487, C.axis, 2); line(g, x0, 487, x0, 138, C.axis, 2); }); const m = v => ease((at(k1) - v / 52 * .8) / 1.4), r = on(kr, 2.2), on1 = new Set(D.run); if (r > 0) { g.strokeStyle = C.lime; g.lineWidth = 2.4; g.beginPath(); const n = r * (D.run.length - 1); D.run.forEach((i, j) => { if (j <= n) { const y = Y(a[i]); j ? g.lineTo(X(i), y) : g.moveTo(X(i), y); } }); g.stroke(); } a.forEach((v, i) => { const e = on(k0 + v * .008, .4), x = mix(X(v), X(i), m(v)); if (e > 0) dot(g, x, Y(v), on1.has(i) && r > D.run.indexOf(i) / D.run.length ? 6 : 4.6, on1.has(i) && r > D.run.indexOf(i) / D.run.length ? C.lime : c); }); };
            pan(70, C.gold, RIF, DR, 0, 1.2, 3); pan(530, C.blue, MIX, DM, 5, 5.1, 6);
          }),
        { k: 'pts', h: 'What you will be able to do', p: ['Count sums by drawing staircases of boxes', 'Find the longest climb in a list with a card game', 'Plan groups so that every pair meets exactly once', 'Prove that a family cannot be any larger'],
          n: N('Why eleven?', 'The answer starts with boxes.', 'The same habit, draw it and count it twice, will catch out Leonhard Euler.') },
      ] },

      { t: 'Stairs of boxes', sub: 'Partitions', s: [
        fx('Five as a sum',
          N('In how many ways can you write five as a sum, if order does not count?', 'Draw every part as a row of boxes, the longest on top.', 'Five, then four and one, then three and two.', 'And so on, down to five ones: seven staircases, called partitions.', 'For a hundred there are more than a hundred and ninety million.', 'But boxes show rules that numbers hide.'),
          [...[['5', 2], ['4+1', 2.3], ['3+2', 2.6], ['3+1+1', 3], ['2+2+1', 3.15], ['2+1+1+1', 3.3], ['1+1+1+1+1', 3.45]].map(([s, k], i) => T([104, 252, 378, 490, 597, 712, 852][i], 372, s, k, 'dim', 20, 'c')), T(300, 462, '$p(5)=7$', 3.7, 'gold', 30, 'c'), T(660, 462, '$p(100)=190\\,569\\,292$', 4, 'blue', 30, 'c')],
          (g, q) => { const { on, C } = q, s = 28; [[5], [4, 1], [3, 2], [3, 1, 1], [2, 2, 1], [2, 1, 1, 1], [1, 1, 1, 1, 1]].forEach((p, i) => { const k = [2, 2.3, 2.6, 3, 3.15, 3.3, 3.45][i], x = [104, 252, 378, 490, 597, 712, 852][i] - p[0] * s / 2; p.forEach((w, r) => { for (let c = 0; c < w; c++) fade(g, on(k + (r + c) * .03, .45), () => box(g, x + c * s + 1.5, 190 + r * s + 1.5, s - 3, s - 3, [C.gold, C.blue, C.rose, C.green, C.lime][r])); }); }); }),
        fx('Turn it on its side',
          N('Take eight as five, two and one: three rows.', 'Now flip the whole staircase over its diagonal.', 'Rows turn into columns, and you get three, two, one, one, one.', 'The first column was three boxes tall, and now it is the longest row.', 'Flip again and you are back, so nothing gets lost.', 'So sums with three parts, and sums whose biggest part is three, are equally many, whatever the total.'),
          [off(T(560, 190, '$5+2+1$', 0, 'gold', 32), 1), off(T(560, 236, 'three parts', 0, 'dim', 23), 1), T(560, 190, '$3+2+1+1+1$', 2, 'blue', 32), T(560, 236, 'biggest part three', 3, 'dim', 23), T(560, 340, 'parts $\\leftrightarrow$ biggest part', 4, 'ink', 26), T(560, 420, 'exactly $k$ parts', 5, 'gold', 25), T(560, 460, '$=$ biggest part $k$', 5.3, 'blue', 25)],
          (g, q) => {
            const { on, at, C, line } = q, s = 66, x0 = 130, y0 = 142, k = Math.cos(PI * on(1, 2.2)) * (at(4) > 0 ? Math.cos(PI * on(4, 1.3)) * Math.cos(PI * on(4.5, 1.3)) : 1), P = (x, y) => { const m = (x + y) / 2, d = (x - y) / 2 * k; return [x0 + (m + d) * s, y0 + (m - d) * s]; };
            [5, 2, 1].forEach((w, r) => { for (let c = 0; c < w; c++) fade(g, on(.2 + (r + c) * .06, .45), () => { const e = .035, p = [[c + e, r + e], [c + 1 - e, r + e], [c + 1 - e, r + 1 - e], [c + e, r + 1 - e]].map(v => P(...v)); g.fillStyle = c === 0 ? C.lime : k > 0 ? C.gold : C.blue; g.strokeStyle = DARK; g.beginPath(); p.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fill(); }); });
            fade(g, on(.9), () => line(g, x0 - 18, y0 - 18, x0 + 4.7 * s, y0 + 4.7 * s, C.ink, 2.4, [8, 7]));
          }),
        fx('Melt the twins',
          N('Euler found another pair.', 'Write eight with odd parts only: six ways.', 'Write eight with all parts different: six ways again.', 'And so for every number, because one melts into the other.', 'Take eight ones, and whenever two rows are equal, join them.', 'Twos become fours, and the fours become an eight.', 'Three, three, one, one melts into six and two.', 'To go back, cut even rows in half until every row is odd.'),
          [T(250, 128, 'all odd: $6$ ways', 1, 'gold', 25, 'c'), T(700, 128, 'all different: $6$ ways', 2, 'blue', 25, 'c'), T(72, 176, '$1+1+\\dots+1$', 4, 'dim', 21), T(560, 176, '$3+3+1+1$', 6, 'dim', 21), off(T(360, 176, '$\\to\\; 8$', 5.8, 'lime', 24), 7.25), off(T(770, 176, '$\\to\\; 6+2$', 6.7, 'lime', 24), 7.25), ...[['1+1+…+1', '8'], ['3+3+1+1', '6+2'], ['7+1', '7+1'], ['5+3', '5+3'], ['5+1+1+1', '5+2+1'], ['3+1+1+1+1+1', '4+3+1']].flatMap(([a, b], i) => [T(250, 290 + i * 37, a, 1 + i * .12, i < 2 ? 'gold' : 'dim', 20), T(770, 290 + i * 37, b, 2 + i * .12, i < 2 ? 'blue' : 'dim', 20)])],
          (g, q) => {
            const { on, C } = q, s = 38, y0 = 200, bk = on(7.2, 1), tile = (x0, pos, st, i, k0, c0, c1) => { let p = pos(0, i); for (let j = 1; j <= st.length; j++) { const e = st[j - 1], n = pos(j, i); p = [mix(p[0], n[0], e), mix(p[1], n[1], e)]; } const a = on(k0 + i * .03, .4), h = st[st.length - 1]; fade(g, a, () => box(g, x0 + p[1] * s + 1.5, y0 + p[0] * s + 1.5, s - 3, s - 3, h > .5 ? c1 : c0)); };
            const b = [on(4.35, .9), on(5, .8), on(5.45, .8)], A = [b[0] * (1 - on(7.75, .6)), b[1] * (1 - on(7.5, .6)), b[2] * (1 - bk)]; for (let i = 0; i < 8; i++) tile(72, (j, i) => [i >> j, i & (1 << j) - 1], A, i, 3.9, C.gold, C.blue);
            const P3 = [[0, 0], [0, 1], [0, 2], [1, 0], [1, 1], [1, 2], [2, 0], [3, 0]], P6 = [[0, 0], [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [1, 0], [1, 1]]; for (let i = 0; i < 8; i++) tile(560, (j, i) => (j ? P6 : P3)[i], [on(6.4, 1) * (1 - bk)], i, 6, C.gold, C.blue);
          }),
        { k: 'eq', h: 'What Euler did with it', lines: ['\\prod_{k\\ge1}\\left(1+x^k\\right)=\\prod_{k\\ge1}\\frac{1-x^{2k}}{1-x^k}=\\prod_{k\\;\\text{odd}}\\frac1{1-x^k}', 'p(n)=p(n-1)+p(n-2)-p(n-5)-p(n-7)+p(n-12)+\\dots', 'p(12)=56+42-15-7+1=77'], box: 1, at: [0, 1, 2],
          note: 'Steps back: $1,2,5,7,12,15,\\dots=\\frac{k(3k\\mp1)}2$',
          n: N('Euler wrote this as products: different parts on the left, odd parts on the right, and the even factors cancel.', 'He also found a recursion for all partitions: step back one, two, five, seven, twelve, with signs in pairs.', 'For twelve that takes five terms, and gives seventy seven.') },
        { k: 'q', q: 'There are $64$ ways to write $20$ as a sum of exactly four parts, order not counted. What else has exactly $64$ ways?', qn: 'There are sixty four ways to write twenty as a sum of exactly four parts. What else has exactly sixty four ways?',
          o: ['Sums for $20$ with no part above $4$', 'Sums for $20$ whose biggest part is $4$', 'Sums for $20$ with four different parts', 'Sums for $20$ where every part is even'], c: 1, a: 'Biggest part exactly $4$',
          fig: [...[8, 6, 4, 2].flatMap((w, r) => Array.from({ length: w }, (_, c) => ({ t: 'rect', x: 590 + c * 38, y: 190 + r * 38, w: 34, h: 34, col: c ? 'gold' : 'lime', fill: c ? 'rgba(232,189,98,.45)' : 'rgba(228,238,178,.75)' }))), T(742, 378, '$8+6+4+2$', null, 'dim', 22, 'c')],
          w: ['Flip: the first column of $4$ boxes becomes a first row of $4$', '"No part above $4$" also allows a biggest part of $3$, $2$ or $1$: $108$ ways', 'The flip does not make parts different or even'],
          an: 'Biggest part exactly four. Flip it, and a column four boxes tall becomes the longest row. No part above four is the trap: it also lets in sums of threes.' },
      ] },

      { t: 'Numbers in the boxes', sub: 'The hook rule', s: [
        fx('A race in a staircase',
          N('Ada and Ben both want to be class captain.', 'Ada gets five votes, Ben gets three, counted one at a time.', 'Number the votes, and put each in the row of whoever got it.', 'Ada gets one, two, four, six and eight, and Ben gets three, five and seven.', 'Ben is never ahead exactly when every column gets bigger on the way down.', 'So orders of this race are ways to fill the staircase, rising along rows and down columns.'),
          [T(190, 292, 'Ada', 1, 'gold', 26, 'r'), T(190, 378, 'Ben', 1, 'blue', 26, 'r'), T(480, 474, 'rising along every row and down every column', 5, 'lime', 24, 'c')],
          (g, q) => {
            const { on, at, sec, C, say, arrow } = q, V = 'AABABABA', s = 86, n = [0, 0], x0 = 220, y0 = 249; for (let r = 0; r < 2; r++) for (let c = 0; c < [5, 3][r]; c++) fade(g, on(1.3, .6), () => box(g, x0 + c * s + 3, y0 + r * s + 3, s - 6, s - 6, 'rgba(240,244,232,.05)', r ? C.blue : C.gold, 2.4));
            const t0 = sec(2.5), dt = (sec(4) - t0 - .4) / 8; [...V].forEach((v, i) => { const r = v === 'A' ? 0 : 1, c = n[r]++; fade(g, on(1.2 + i * .07, .4) * .55, () => { card(g, 220 + i * 66, 130, 50, 50, 8, null, r ? C.blue : C.gold, 2); say(v, 245 + i * 66, 157, r ? C.blue : C.gold, 24); }); const e = ease((q.t - t0 - i * dt) / .6), sx = 220 + i * 66, x = mix(sx, x0 + c * s + 18, e), y = mix(130, y0 + r * s + 18, e) - 20 * Math.sin(e * PI); fade(g, on(1.2 + i * .07, .4), () => { card(g, x, y, 50, 50, 8, r ? C.blue : C.gold); if (at(2) > 0) say(String(i + 1), x + 25, y + 27, DARK, 27); }); });
            [0, 1, 2].forEach(c => fade(g, on(4 + c * .2, .5), () => arrow(g, x0 + c * s + 76, y0 + 50, x0 + c * s + 76, y0 + 122, C.lime, 3.4)));
          }),
        { k: 'calc', h: 'The hook rule', q: 'Ada gets $5$ votes and Ben $3$. In how many orders of counting is Ben never ahead?', qn: 'Ada gets five votes and Ben three. In how many orders of counting is Ben never ahead?',
          fig: [...HK.flatMap((R, r) => R.map((h, c) => ({ t: 'rect', x: HX(c) + 2, y: HY(r) + 2, w: 58, h: 58, col: r ? 'blue' : 'gold', fill: 'rgba(240,244,232,.05)' }))), S({ t: 'path', pts: [[HX(0) + 11, HY(1) + 50], [HX(0) + 11, HY(0) + 51], [HX(4) + 50, HY(0) + 51]], col: 'rose', w: 5 }, 0), ...HK.flatMap((R, r) => R.map((h, c) => S(T(HX(c) + 31, HY(r) + 27, `$${h}$`, null, 'ink', 27, 'c'), r + c ? 1 : 0))), S(T(751, 390, '$6\\cdot5\\cdot4\\cdot2\\cdot1\\,\\cdot\\,3\\cdot2\\cdot1$', null, 'dim', 23, 'c'), 2)],
          steps: [
            { s: 'Hook of a box: itself, all to its right, all below it', why: 'the corner box: $1+4+1=6$', n: 'Every box has a hook: itself, the boxes to its right and those below. For the corner that makes six.' },
            { s: 'Top row $6,5,4,2,1$; second row $3,2,1$', why: 'the box itself counts once', n: 'Do that for every box.' },
            { s: 'Product of the hooks: $240\\cdot6=1440$', n: 'Multiply all eight hooks: one thousand four hundred and forty.' },
            { s: '$\\dfrac{8!}{1440}=\\dfrac{40\\,320}{1440}=28$', why: 'Frame, Robinson and Thrall, $1954$', n: 'Now the rule: eight factorial over that product. Twenty eight.' },
            { s: 'Check: all orders $\\binom83=56$, so exactly half', n: 'That is exactly half of all eight choose three, or fifty six, orders.' } ] },
      ] },

      { t: 'Patience', sub: 'How long is the longest climb?', s: [
        fx('A game with piles',
          N('Back to the cards.', 'Here are seven in a row, and we want the longest climb, skipping allowed.', 'Play patience: each card goes on the leftmost pile with a bigger card on top, or else starts a new pile.', 'Four starts, and two goes on four.', 'Seven needs a new pile, and three goes on seven.', 'Six needs a new one too, one goes on two, and five on six.', 'Three piles.', 'And the longest climb has three cards, always the same number.'),
          [T(900, 300, 'piles: $3$', 6, 'gold', 27, 'r'), T(900, 350, 'climb: $3$', 7, 'lime', 27, 'r'), T(84, 158, 'dealt:', 1, 'dim', 21)],
          (g, q) => {
            const { on, at, C, say } = q, A = [4, 2, 7, 3, 6, 1, 5], D = deal(A), K = [3, 3.5, 4, 4.5, 5, 5.35, 5.7], run = new Set(D.run); A.forEach((v, i) => { const x0 = 190 + i * 84, [p, d] = D.at[i], e = on(K[i], .8), x = mix(x0, 200 + p * 150, e), y = mix(122, 228 + d * 66, e), L = at(7) > 0 && run.has(i); fade(g, .5 * on(1, .5), () => { card(g, x0, 122, 58, 76, 8, null, C.dim, 2); say(String(v), x0 + 29, 162, C.ink, 30); }); fade(g, on(1 + i * .08, .4), () => { card(g, x, y, 82 * (.7 + .3 * e), 76 + 26 * e, 9, L ? C.lime : '#f0f4e8', DARK, 2.5); say(String(v), x + 22 + 4 * e, y + 28, DARK, 32); }); });
          }),
        fx('Why piles and climbs agree',
          N('Why should that be?', 'Down a pile the numbers fall, so a climb can use at most one card from each.', 'So three is the limit, if we can reach it.', 'Start in the last pile, with the five.', 'When five was dealt, a three lay on top of the pile to its left, smaller and already there.', 'When that three was dealt, a two lay to its left.', 'Two, three, five: one card from every pile.'),
          [...[0, 1, 2].map(i => T(221 + i * 190, 500, `pile $${i + 1}$`, 0, 'dim', 19, 'c')), T(916, 180, 'at most one', 1, 'rose', 23, 'r'), T(916, 212, 'card per pile', 1, 'rose', 23, 'r'), T(916, 320, '$2<3<5$', 6, 'lime', 30, 'r'), T(916, 366, 'limit reached', 6.4, 'lime', 23, 'r')],
          (g, q) => {
            const { on, at, C, say, arrow } = q, P = [[4, 2, 1], [7, 3], [6, 5]], lit = { '2,1': 3, '1,1': 4, '0,1': 5 }; P.forEach((L, p) => L.forEach((v, d) => { const k = lit[p + ',' + d], h = k && at(k) > 0, x = 180 + p * 190, y = 128 + d * 118; fade(g, on(p * .1 + d * .05, .5), () => { card(g, x, y, 82, 104, 9, h ? C.lime : '#f0f4e8', h ? C.gold : DARK, h ? 5 : 2.5); say(String(v), x + 41, y + 54, DARK, 42); }); if (d) fade(g, on(1 + p * .15, .5), () => arrow(g, x - 20, y - 66, x - 20, y + 48, C.rose, 3.4)); }));
            [[4, 1], [5, 0]].forEach(([k, p]) => { const e = on(k + .3, .8); if (e > 0) { const x = 180 + (p + 1) * 190 - 30; arrow(g, x, 298, mix(x, 180 + p * 190 + 92, e), 298, C.gold, 5, 1, 16); } });
          }),
        { k: 'q', q: 'The cards come as $3,\\,1,\\,4,\\,8,\\,5,\\,9,\\,2,\\,6,\\,7$. How long is the longest climb, skipping allowed?', qn: 'The cards come as three, one, four, eight, five, nine, two, six, seven. How long is the longest climb, skipping allowed?', o: ['$3$', '$4$', '$5$', '$6$'], c: 2, a: 'Five piles, so $5$: for example $3,4,5,6,7$',
          fig: [S({ t: 'line', x1: 590, y1: 430, x2: 920, y2: 430, col: 'dim', w: 2 }), ...[3, 1, 4, 8, 5, 9, 2, 6, 7].flatMap((v, i) => [{ t: 'circle', x: 604 + i * 38, y: 420 - v * 28, r: 9, col: 'gold', fill: 'gold' }, T(604 + i * 38, 452, `$${v}$`, null, 'dim', 21, 'c')]), { t: 'line', x1: 590, y1: 430, x2: 590, y2: 150, col: 'dim', w: 2 }, T(755, 490, 'order dealt', null, 'dim', 18, 'c'), T(590, 128, 'value', null, 'dim', 18)],
          w: ['Piles: $(3,1),\\;(4,2),\\;(8,5),\\;(9,6),\\;(7)$', '$3$ looks only at neighbours: $1,4,8$', '$4$ stops at $3,4,8,9$: greedy, and it gets stuck', '$6$ would need two cards from one pile'],
          an: 'Five. Patience gives five piles, and three, four, five, six, seven is such a climb. Three only looks at neighbours. Greed gives four: three, four, eight, nine, and you are stuck.' },
        fx('The whole pack',
          N('Now deal the whole pack.', 'The shuffled one lands in eleven piles.', 'With n cards expect about two root n, and for fifty two a small correction brings it down to eleven.', 'Now the pack with one riffle.', 'Each half is still in order, so there are at least twenty six piles.', 'That is how I knew.'),
          [T(894, 150, 'shuffled', 1, 'blue', 24, 'r'), T(894, 186, `$${DM.n}$ piles`, 1.4, 'lime', 26, 'r'), T(894, 244, '$2\\sqrt{52}=14.4$', 2, 'ink', 22, 'r'), T(894, 282, '$14.4-1.77\\cdot52^{1/6}=11.0$', 2.5, 'ink', 22, 'r'), T(66, 340, 'one riffle', 3, 'gold', 24), T(894, 340, `$${DR.n}$ piles`, 4.3, 'lime', 26, 'r')],
          (g, q) => {
            const { on, C, sec, t } = q, put = (D, x0, y0, sx, sy, w, h, c, k0, k1) => { const a = sec(k0), b = sec(k1); D.at.forEach(([p, d], i) => { const e = ease((t - a - (b - a) * i / 52) / .5); if (e > 0) fade(g, e, () => card(g, x0 + p * sx, y0 + d * sy - (1 - e) * 60, w, h, 4, c, DARK, 1.8)); }); };
            put(DM, 66, 122, 42, 15, 36, 52, C.blue, .3, 1.9); put(DR, 66, 372, 830 / DR.n, 44, 830 / DR.n - 4, 52, C.gold, 3, 4.9);
          }),
        { k: 'tip', more: true, h: 'The buses of Cuernavaca', p: 'How far the longest climb strays from its mean was worked out in $1999$. The same lopsided curve describes the largest eigenvalue of a random matrix. Gaps between city buses in Cuernavaca, Mexico, follow the statistics of such matrices too. And patience runs inside file comparison tools.',
          n: N('In nineteen ninety nine the exact spread of this climb was found, and physicists already had the curve, from random matrices, their model for heavy nuclei.', 'And in the Mexican town of Cuernavaca, so do the gaps between buses.') },
      ] },

      { t: 'Everyone with everyone, once', sub: 'Designs', s: [
        fx('Seven friends, groups of three',
          N('In eighteen fifty Thomas Kirkman set a puzzle.', 'Fifteen girls walk out in threes, seven days running: can you plan it so that no two walk together twice?', 'Try it with seven friends first.', 'Sit them in a ring and join one, two and four.', 'Its sides span one seat, two seats and three seats, and a ring of seven has no other distances.', 'So turn the triangle, one seat at a time.', 'After seven turns, every pair has been joined exactly once.'),
          [...['1\\,2\\,4', '2\\,3\\,5', '3\\,4\\,6', '4\\,5\\,7', '5\\,6\\,1', '6\\,7\\,2', '7\\,1\\,3'].map((s, i) => T(600 + (i % 2) * 130, 180 + Math.floor(i / 2) * 52, `$${s}$`, i ? 5 + i * .14 : 3, i ? 'ink' : 'lime', 27)), T(600, 418, '$7$ groups, $21$ pairs', 6, 'gold', 26), T(600, 462, 'every pair once', 6.3, 'lime', 24)],
          (g, q) => {
            const { on, at, sec, C, line, dot, say } = q, P = a => [300 + 168 * Math.sin(a / 7 * TAU), 318 - 168 * Math.cos(a / 7 * TAU)], D = [C.gold, C.blue, C.rose], t0 = sec(5), dt = (sec(6.3) - t0) / 6, tt = at(5) < 0 ? 0 : cl((q.t - t0) / dt, 0, 6), f = Math.floor(tt), sh = f + ease((tt - f - .35) / .65);
            for (let i = 0; i <= Math.floor(sh + .02) && at(3) > 0; i++) [[0, 1, 0], [1, 3, 1], [3, 0, 2]].forEach(([a, b, d]) => { const p = P(a + i), r = P(b + i); fade(g, on(3.4) * .9, () => line(g, p[0], p[1], r[0], r[1], D[d], 2.6)); });
            fade(g, on(3, .7), () => { const p = [0, 1, 3].map(a => P(a + sh)); g.fillStyle = 'rgba(228,238,178,.24)'; g.strokeStyle = C.lime; g.lineWidth = 6; g.beginPath(); p.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fill(); g.stroke(); });
            fade(g, on(4) * (1 - on(5, .4)), () => [[0, 1], [1, 3], [3, 0]].forEach(([a, b], i) => { const p = P(a), r = P(b), c = [0, 1, 3].map(P).reduce((u, v) => [u[0] + v[0] / 3, u[1] + v[1] / 3], [0, 0]), mx = (p[0] + r[0]) / 2, my = (p[1] + r[1]) / 2; let nx = r[1] - p[1], ny = p[0] - r[0]; const l = Math.hypot(nx, ny) * ((mx - c[0]) * nx + (my - c[1]) * ny < 0 ? -1 : 1); say(String(i + 1), mx + nx / l * 26, my + ny / l * 26, D[i], 32); }));
            for (let i = 0; i < 7; i++) fade(g, on(2 + i * .08, .4), () => { const p = P(i); dot(g, p[0], p[1], 23, C.ink); say(String(i + 1), p[0], p[1] + 1, DARK, 25); });
          }),
        { k: 'eq', h: 'Count it twice', lines: ['r\\,(k-1)=\\lambda\\,(v-1)', 'b\\,k=v\\,r', 'v=15,\\;k=3,\\;\\lambda=1:\\quad r=\\tfrac{14}2=7,\\quad b=\\tfrac{15\\cdot7}3=35'], box: 2, at: [1, 3, 4],
          note: '$v$ people, groups of $k$, each pair together $\\lambda$ times; each person in $r$ groups, $b$ groups in all',
          n: N('When can such a plan exist?', 'Take one girl: she has v minus one others to meet, and meets k minus one in each of her r groups.', 'If every pair meets lambda times, both sides count the same thing.', 'Then count seats: b groups of k, or v people r times.', 'For the fifteen girls: seven walks each, thirty five groups.') },
        fx('Kirkman\'s week',
          N('The girls have seven days.', 'The sums fit, but that is not a plan yet.', 'So here is one: each row walks together, and the table has a square for every pair.', 'Each day fills fifteen squares.', 'Watch for a square that gets hit twice.', 'There is none, and after seven days all one hundred and five pairs are in.'),
          [T(500, 510, 'one square for each pair', 2, 'dim', 19), T(900, 150, '$7\\cdot15=105$', 5, 'lime', 27, 'r')],
          (g, q) => {
            const { on, sec, C, dot, say } = q, t0 = sec(2.3), dt = (sec(5.2) - t0) / 7, d = cl(Math.floor((q.t - t0) / dt), -1, 6), L = 'ABCDEFGHIJKLMNO', s = 24.5, x0 = 524, y0 = 118; if (q.t < sec(2)) { for (let i = 0; i < 15; i++) fade(g, on(i * .04, .4), () => { const x = 130 + (i % 3) * 110, y = 170 + Math.floor(i / 3) * 74; dot(g, x, y, 27, C.ink); say(L[i], x, y + 1, DARK, 25); }); return; }
            const w = ease((q.t - t0 - Math.max(d, 0) * dt) / (dt * .45)); DAYS[Math.max(d, 0)].forEach((t, r) => [...t].forEach((c, i) => { const x = 130 + i * 110, y = 170 + r * 74, pv = d > 0 ? DAYS[d - 1].flatMap((u, a) => [...u].map((v, b) => [v, b, a])).find(v => v[0] === c) : [c, L.indexOf(c) % 3, Math.floor(L.indexOf(c) / 3)], X = mix(130 + pv[1] * 110, x, w), Y = mix(170 + pv[2] * 74, y, w); dot(g, X, Y, 27, PAL[Math.max(d, 0)]); say(c, X, Y + 1, DARK, 25); }));
            say('day ' + (Math.max(d, 0) + 1), 240, 122, PAL[Math.max(d, 0)], 25); for (let i = 1; i < 15; i++) for (let j = 0; j < i; j++) box(g, x0 + j * s + 1.5, y0 + i * s + 1.5, s - 3, s - 3, 'rgba(240,244,232,.07)');
            for (let i = 0; i < 15; i++) { if (i) say(L[i], x0 - 14, y0 + i * s + s / 2 + 1, C.dim, 15); if (i < 14) say(L[i], x0 + i * s + s / 2, y0 + i * s + 13, C.dim, 15); }
            DAYS.slice(0, d + 1).forEach((D, k) => D.forEach((t, r) => [[0, 1], [0, 2], [1, 2]].forEach(([a, b], m) => { const i = L.indexOf(t[b]), j = L.indexOf(t[a]), e = k < d ? 1 : ease((q.t - t0 - d * dt - dt * .45 - r * dt * .07 - m * .05) / .3); fade(g, e, () => box(g, x0 + j * s + 1.5 - (1 - e) * 5, y0 + i * s + 1.5 - (1 - e) * 5, s - 3 + (1 - e) * 10, s - 3 + (1 - e) * 10, PAL[k])); })));
          }),
        { k: 'q', q: 'You want groups of three in which every pair of people meets exactly once. Which number of people can work?', o: ['$8$', '$11$', '$13$', '$14$'], qn: 'You want groups of three in which every pair of people meets exactly once. Which number of people can work: eight, eleven, thirteen or fourteen?', c: 2, a: '$13$',
          w: ['$r=\\frac{v-1}2$ must be whole: $8$ and $14$ are out', '$b=\\frac{v(v-1)}6$ must be whole: $\\frac{11\\cdot10}6$ is not', '$13$: $\\;r=6$, $\\;b=26$, and Kirkman showed it can be built'],
          an: 'Thirteen. Each group gives you two new people, so the number of others must be even: eight and fourteen are out. Eleven would need eighteen and a third groups. And Kirkman proved that whenever both numbers are whole, it works.' },
        { k: 'calc', h: 'A game of 81 cards', q: 'Each card has four properties with three values each, and there are $81$ cards. Three cards make a set if every property is all the same or all different. How many sets do you expect among $12$ cards?',
          qn: 'Eighty one cards have four properties each, with three values. Three cards make a set if every property is all the same, or all different. How many sets do you expect among twelve?',
          fig: [...[0, 1, 2].map(i => S({ t: 'rect', x: 582 + i * 118, y: 170, w: 102, h: 170, col: 'dim', fill: 'rgba(240,244,232,.1)' }, i === 2 ? 0 : null)), { t: 'circle', x: 633, y: 255, r: 22, col: 'gold', fill: 'gold' }, { t: 'circle', x: 751, y: 222, r: 22, col: 'blue', fill: 'blue' }, { t: 'circle', x: 751, y: 288, r: 22, col: 'blue', fill: 'blue' }, ...[202, 255, 308].map(y => S({ t: 'circle', x: 869, y, r: 22, col: 'rose', fill: 'rose' }, 0)), S(T(751, 382, 'number, colour: all different', null, 'dim', 19, 'c'), 0), S(T(751, 412, 'shape, filling: all the same', null, 'dim', 19, 'c'), 0)],
          steps: [
            { s: 'Any two cards fix the third', why: 'same $\\Rightarrow$ the same again; different $\\Rightarrow$ the missing value', n: 'One yellow disc, two blue ones: then the third card must have three red ones. Every pair lies in exactly one set, so the game is a design.' },
            { s: 'All sets: $\\dfrac{81\\cdot80}6=1080$', why: '$b=\\frac{v(v-1)}6$ again', n: 'The formula for the girls gives one thousand and eighty sets in the box.' },
            { s: 'Chance that three cards are a set: $\\dfrac1{79}$', why: 'one right card among the $79$ left', n: 'Of any three cards, the first two fix the third: one right card among seventy nine.' },
            { s: '$\\binom{12}3\\cdot\\dfrac1{79}=\\dfrac{220}{79}\\approx2.8$', why: 'averages add, even when the threes overlap', n: 'Twelve cards hold two hundred and twenty threes, so expect about two point eight sets.' } ] },
      ] },

      { t: 'The largest family', sub: 'How many before it breaks', s: [
        fx('Committees and queues',
          N('Four people form committees, with one rule: no committee may sit inside another.', 'How many can you have?', 'Here are all sixteen groups, sorted by size.', 'Now let the four people queue up, and let them in one by one.', 'Each queue climbs through the picture, from nobody to everybody.', 'No queue passes two of your committees, or one would sit inside the other.', 'There are twenty four queues: a pair uses up four of them, every other size six or more.', 'So six committees at most, and the six pairs reach it.'),
          [T(600, 176, '$4!=24$ queues', 6, 'ink', 25), T(600, 226, 'a pair: $2!\\,2!=4$', 6.3, 'gold', 24), T(600, 270, 'one or three: $1!\\,3!=6$', 6.6, 'dim', 24), T(600, 340, 'at most $\\dfrac{24}4=6$', 7, 'lime', 29), T(600, 420, '$n$ people: $\\dbinom n{\\lfloor n/2\\rfloor}$', 7.5, 'gold', 24), T(600, 480, 'Sperner, $1928$', 7.5, 'dim', 20)],
          (g, q) => {
            const { on, at, sec, C, line, dot, say } = q; SUB.forEach(s => s.k.forEach(i => { const a = SXY[s.m], b = SXY[s.m ^ 1 << i]; fade(g, on(2.5) * .35, () => line(g, a[0], a[1], b[0], b[1], C.dim, 1.5)); }));
            const nd = (m, e, hot) => { const [x, y] = SXY[m], s = SUB[m], W = s.k.length ? 20 + s.k.length * 14 : 34; fade(g, e, () => { card(g, x - W / 2, y - 18, W, 36, 9, hot === 2 ? C.lime : hot ? C.gold : '#21443a', hot ? C.ink : C.dim, 1.8); if (s.k.length) say(s.k.map(i => 'ABCD'[i]).join(''), x, y + 1, hot ? DARK : C.ink, 19); else say('–', x, y, hot ? DARK : C.dim, 19); }); };
            const run = Math.min(at(4), sec(7) - sec(4)), P = 1.9; let hot = new Set(); if (at(3) > 0) { const c = run < 0 ? 0 : Math.floor(run / P), gone = at(7) > 0, p = Q24[c % 24], k = run < 0 ? 0 : cl(run % P / 1.4 * 4, 0, 4), pts = [0]; p.forEach(i => pts.push(pts[pts.length - 1] | 1 << i)); pts.forEach((m, i) => { if (k >= i) hot.add(m); if (i && k > i - 1 && !gone) { const a = SXY[pts[i - 1]], b = SXY[m], e = cl(k - i + 1); line(g, a[0], a[1], mix(a[0], b[0], e), mix(a[1], b[1], e), C.gold, 6); } }); if (at(7) < 0) fade(g, on(3, .5), () => { p.forEach((i, j) => { dot(g, 716 + j * 54, 128, 21, k >= j + 1 ? C.gold : C.dim); say('ABCD'[i], 716 + j * 54, 129, DARK, 21); }); say('queue:', 676, 128, C.dim, 20, 'right'); }); }
            const end = at(7) > 0; SUB.forEach(s => nd(s.m, on(2 + s.k.length * .12, .5), end ? (s.k.length === 2 ? 2 : 0) : hot.has(s.m) ? 1 : 0));
          }),
        { k: 'q', q: 'Seven people, and no committee inside another. How many committees at most?', o: ['$7$', '$21$', '$35$', '$64$'], c: 2, a: '$\\binom73=\\binom74=35$', w: ['Take one middle size: all threes, or all fours', '$21=\\binom72$ is a size too small', '$64$ is half of all $128$: most of those contain one another'],
          an: 'Thirty five: all the threes, or all the fours. Mixing sizes gets you no further.' },
        { k: 'q', q: 'Nine people form as many committees of three as they can, and any two committees must share a member. How many at most?', o: ['$28$', '$36$', '$56$', '$84$'], c: 0, a: '$\\binom82=28$: everybody sits with Anna',
          w: ['Put Anna in all of them: choose the other two from $8$', '$36=\\binom92$ picks two from all nine', '$84$ is every committee of three; $56$ is those without Anna', 'Erdős, Ko and Rado: with $n\\ge2k$ nothing beats $\\binom{n-1}{k-1}$'],
          an: 'Twenty eight. Put Anna in every committee, and choose the other two from the remaining eight. Eighty four is all committees, and many of those never meet. Erdos, Ko and Rado proved that nothing beats Anna.' },
        fx('Friends, but no triangle',
          N('Now friendships.', 'Among ten people, how many pairs can be friends if no three are all friends with each other?', 'Split them in two camps, with friends only across.', 'Two and eight gives sixteen.', 'Move people over, and it grows: twenty one, twenty four.', 'Five and five gives twenty five.', 'Add one friendship inside a camp, and there is your triangle.', 'Paul Turan proved that nothing beats this, in a labour camp, without paper.'),
          [T(700, 458, 'equal groups, friends across', 7, 'gold', 21, 'c'), T(700, 496, 'Turán, $1941$', 7.3, 'dim', 19, 'c')],
          (g, q) => {
            const { on, at, C, line, dot, say } = q, K = [2, 4, 4.5, 5], n = 2 + on(4, .9) + on(4.5, .9) + on(5, .9), side = i => i < 2 ? 1 : cl(n - i), P = i => { const a = n, yA = 310 + (i - (a - 1) / 2) * Math.min(76, 300 / Math.max(a - 1, 1)), b = 10 - n, yB = 310 + (i - a - (b - 1) / 2) * Math.min(76, 350 / Math.max(b - 1, 1)), s = side(i), z = on(1.9, 1.2), r = i / 10 * TAU; return [mix(310 + 150 * Math.cos(r), mix(470, 150, s), z), mix(310 + 150 * Math.sin(r), mix(yB, yA, s), z)]; };
            const pts = Array.from({ length: 10 }, (_, i) => P(i)), e = on(2.6, 1); for (let i = 0; i < 10; i++) for (let j = i + 1; j < 10; j++) { const a = Math.abs(side(i) - side(j)); if (a > .02) fade(g, a * e * .55, () => line(g, pts[i][0], pts[i][1], pts[j][0], pts[j][1], C.lime, 1.9)); }
            const r = on(6, .7); if (r > 0) { const a = pts[1], b = pts[2], c = pts[7]; fade(g, r, () => { g.fillStyle = 'rgba(246,165,138,.3)'; g.beginPath(); g.moveTo(...a); g.lineTo(...b); g.lineTo(...c); g.closePath(); g.fill(); line(g, a[0], a[1], b[0], b[1], C.rose, 6); line(g, a[0], a[1], c[0], c[1], C.rose, 4); line(g, b[0], b[1], c[0], c[1], C.rose, 4); }); }
            pts.forEach((p, i) => fade(g, on(1 + i * .05, .4), () => dot(g, p[0], p[1], 15, side(i) > .5 && at(2) > 0 ? C.gold : at(2) > 0 ? C.blue : C.ink)));
            [[2, 8, 3], [3, 7, 4.2], [4, 6, 4.7], [5, 5, 5.3]].forEach(([a, b, k], i) => fade(g, on(k, .5), () => say(`${a} × ${b} = ${a * b}`, 700, 190 + i * 62, i === 3 ? C.lime : C.ink, i === 3 ? 38 : 30)));
          }),
        { k: 'calc', h: 'Eleven people, no four', q: 'Eleven people are at a party, and no four of them all know each other. What is the largest number of pairs who know each other?', fig: [...E11, ...P11.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 11, col: ['gold', 'blue', 'rose'][G11[i]], fill: ['gold', 'blue', 'rose'][G11[i]], step: 0 }))],
          steps: [
            { s: 'Three groups, and strangers inside each', why: 'four people, three groups: two share one', n: 'Use three groups, with friends only across. Of any four people, two share a group, and those are strangers.' },
            { s: 'Sizes $4,\\,4,\\,3$', why: 'move one from $5$ to $3$: one pair gained', n: 'Make the groups as equal as you can: four, four, three.' },
            { s: '$4\\cdot4+4\\cdot3+4\\cdot3=40$', why: 'pairs between the groups', n: 'Sixteen, twelve and twelve make forty pairs.' },
            { s: 'Check: $\\binom{11}2-6-6-3=40$', why: 'all pairs, less those inside groups; Turán: no more is possible', n: 'All fifty five pairs, minus fifteen inside the groups: forty again. And by Turan\'s theorem no party does better.' } ] },
      ] },

      { t: 'Squares, and Euler\'s mistake', sub: 'Latin squares', s: [
        fx('A fair field',
          N('One more family, this time in a field.', 'The top is wet, the right side sunny, and you want to compare four fertilisers.', 'Put each of them once in every row and once in every column: a Latin square.', 'Now each gets the same share of wet and of sun.', 'Lay a second square on top, for four kinds of seed.', 'Choose it well, and each fertiliser meets each seed once: sixteen plots, sixteen pairs.'),
          [T(250, 120, 'wet', 1, 'blue', 21, 'c'), T(446, 318, 'sun', 1, 'gold', 21), T(540, 180, 'colour: fertiliser', 2, 'ink', 25), T(540, 222, 'once per row and column', 2.4, 'dim', 21), T(540, 306, 'disc: seed', 4, 'ink', 25), T(540, 348, 'once per row and column', 4.4, 'dim', 21), T(540, 430, 'all $16$ pairs, once each', 5, 'lime', 26)],
          (g, q) => {
            const { on, at, C, say, dot } = q, s = 92, x0 = 66, y0 = 142; fade(g, on(1), () => { const b = g.createLinearGradient(0, y0 - 6, 0, y0 + 60); b.addColorStop(0, 'rgba(140,200,255,.55)'); b.addColorStop(1, 'rgba(140,200,255,0)'); g.fillStyle = b; g.fillRect(x0 - 8, y0 - 8, 4 * s + 16, 70); });
            for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { const a = L1(r, c), b = L2(r, c); fade(g, on(.3 + (r + c) * .05, .5), () => box(g, x0 + c * s + 2, y0 + r * s + 2, s - 4, s - 4, 'rgba(240,244,232,.06)', C.dim, 1.6)); fade(g, on(2 + a * .2, .6), () => box(g, x0 + c * s + 4, y0 + r * s + 4, s - 8, s - 8, PAL[a])); const e = on(4 + b * .2, .7); fade(g, e, () => { const y = y0 + r * s + s / 2 - (1 - e) * 60; dot(g, x0 + c * s + s / 2, y, 26, DARK); dot(g, x0 + c * s + s / 2, y, 21, ['#f0f4e8', '#c9a6f5', '#ff8a7a', '#6fd0c8'][b]); }); }
            const h = at(5); if (h > 0) { const i = Math.floor(h / .32); if (i < 16) { const a = i >> 2, b = i & 3; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) if (L1(r, c) === a && L2(r, c) === b) box(g, x0 + c * s + 2, y0 + r * s + 2, s - 4, s - 4, null, C.ink, 6); } }
          }),
        fx('The officers',
          N('In seventeen eighty two Leonhard Euler asked for the same with six: thirty six officers, six ranks, six regiments.', 'He found none, and guessed that ten, fourteen and eighteen fail as well.', 'In nineteen oh one Gaston Tarry checked every case for six by hand, and Euler was right.', 'Then, in nineteen fifty nine, three people built one for ten.', 'Here it is, and all one hundred pairs of colours appear, once each.', 'Euler\'s guess had stood for a hundred and seventy seven years.'),
          [T(60, 150, '$1782$', 0, 'gold', 24), T(146, 150, 'Euler doubts $6,10,14,\\dots$', 1, 'ink', 20), T(60, 226, '$1901$', 2, 'gold', 24), T(146, 226, 'Tarry: $6$ really fails', 2.3, 'ink', 20), T(60, 302, '$1959$', 3, 'gold', 24), T(146, 302, 'Bose, Shrikhande, Parker:', 3.3, 'ink', 20), T(146, 334, '$10$ works', 3.5, 'lime', 23), T(60, 440, 'only $2$ and $6$ are impossible', 5, 'lime', 25)],
          (g, q) => {
            const { on, at, C, line } = q, s = 37, x0 = 532, y0 = 132; fade(g, on(0), () => line(g, 46, 130, 46, 130 + 220 * on(0, 2), C.dim, 2.4)); const f = 1 - on(2.9, .6); fade(g, f, () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) fade(g, on(.2 + (r + c) * .05, .5), () => { const S6 = 58, a = (r + c) % 6, b = (5 * r + c) % 6; box(g, 540 + c * S6 + 2, 138 + r * S6 + 2, S6 - 4, S6 - 4, PAL[a]); if (at(.5) > 0) box(g, 540 + c * S6 + 18, 138 + r * S6 + 18, S6 - 36, S6 - 36, PAL[b], DARK, 2); }); fade(g, on(2.4, .6), () => { line(g, 540, 138, 888, 486, C.red, 9); line(g, 888, 138, 540, 486, C.red, 9); }); });
            TEN.forEach((R, r) => R.forEach(([a, b], c) => { const x = x0 + c * s, y = y0 + r * s; fade(g, on(3.1 + (r + c) * .025, .5), () => box(g, x + 1, y + 1, s - 2, s - 2, PAL[a])); fade(g, on(3.6 + (r + c) * .025, .5), () => box(g, x + 11, y + 11, s - 22, s - 22, PAL[b], DARK, 2)); }));
            const h = at(4.3); if (h > 0) { const i = Math.floor(h / .12); if (i < 100) TEN.forEach((R, r) => R.forEach(([a, b], c) => { if (a * 10 + b === i) box(g, x0 + c * s - 1, y0 + r * s - 1, s + 2, s + 2, null, C.ink, 5); })); }
          }),
        { k: 'tip', warn: true, h: 'Whole numbers are not a plan', wrong: 'Every count comes out whole, so the plan exists.', strikeAt: 1,
          p: 'For $36$ officers every count fits, and there is no such square. A count that fails proves it impossible. A count that fits only lets you start building.',
          n: N('Every count comes out whole, so the plan exists?', 'No.', 'For the officers every count fits, and still there is no square.', 'A count that fails is a proof, and a count that fits is only permission to start looking.') },
      ] },

      { t: 'Your turn', sub: 'Thirteen cakes', s: [
        { k: 'xq', ctx: 'Thirteen cakes are judged. Every judge gets a plate of four, and every pair of cakes must be compared on exactly one plate.', fig: [{ t: 'circle', x: 782, y: 322, r: 112, col: 'dim', w: 1.6 }, { t: 'path', pts: PL.map(P13), close: true, col: 'lime', fill: 'rgba(228,238,178,.2)', w: 3.4 }, ...Array.from({ length: 13 }, (_, i) => ({ t: 'circle', x: P13(i)[0], y: P13(i)[1], r: 15, col: PL.includes(i) ? 'lime' : 'dim', fill: PL.includes(i) ? 'lime' : 'dim' })), ...Array.from({ length: 13 }, (_, i) => T(782 + 142 * Math.sin(i / 13 * TAU), 322 - 142 * Math.cos(i / 13 * TAU), `$${i}$`, null, 'ink', 20, 'c'))],
          parts: [
            { q: 'On how many plates is each cake?', m: 2, a: ['M1 Others: $r(4-1)=13-1$', 'A1 $r=4$'], an: 'Each cake meets twelve others, three on each plate. So it is on four plates.' },
            { q: 'How many judges are needed?', m: 2, a: ['M1 Count places: $4b=13\\cdot4$', 'A1 $b=13$'], an: 'Fifty two places, four to a plate: thirteen judges.' },
            { q: 'Show that turning $0,1,3,9$ works.', qn: 'Show that the plate nought, one, three, nine, turned round the ring step by step, works.', m: 3, a: ['M1 Look at the distances between cakes on the plate', 'A1 $1,\\,3,\\,4,\\,2,\\,5,\\,6$ steps: each distance in the ring once', 'B1 $13$ turns, so each pair at each distance is hit once'], w: '$0$ to $9$ is $9$ steps one way, and $4$ the other way.', an: 'The six distances on the plate are one to six, once each, and a ring of thirteen has no others. So as it turns, each pair gets exactly one plate. ' },
            { q: 'Would fourteen cakes work as well?', m: 1, a: ['B1 No: $r=\\frac{13}3$ is not whole'], an: 'No. Thirteen others, three at a time, does not go.' } ] },
        { k: 'sum', p: ['Sums without order: draw boxes, then flip, cut or melt', 'Fillings of a staircase: $n!$ over the product of the hooks', 'Longest climb $=$ number of patience piles', 'Every pair once: $r(k-1)=\\lambda(v-1)$, $\\;bk=vr$', 'The largest family: a bound, and an example that reaches it'], at: [1, 2, 3, 4, 5],
          n: N('So what did all of this have in common?', 'A sum became a staircase, and a flip answered the question.', 'A race became a filled staircase, and the hooks counted it.', 'A shuffle became piles, and the piles measured the climb.', 'A week of walks became pairs, counted twice.', 'And each largest family had two halves: why no more, and one that gets there. The lectures have the full proofs.', 'And if somebody riffles once and calls it shuffled, ask for the cards.') },
      ] },
    ],
  });
})();
