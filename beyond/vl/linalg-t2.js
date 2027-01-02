// Linear algebra, topic 2 — Matrices as movements. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: i-hat and the first column green, j-hat and the second column rose, the cat gold (violet when it is turned over), the moved grid lime.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;            // time that stops at T
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al });
  const Ts = (x, y, s, step, col, px, al) => ({ t: 'text', x, y, s, step, col, px: px || 21, al });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  /* ---------- the cat: an outline in the plane, sitting on the origin, its right ear exactly at (0.5, 2) ---------- */
  const smooth = (P, n = 6) => { const o = []; for (let i = 0; i < P.length; i++) { const a = P[(i + P.length - 1) % P.length], b = P[i], c = P[(i + 1) % P.length], d = P[(i + 2) % P.length], s1 = b[2] ? 0 : 1, s2 = c[2] ? 0 : 1; for (let k = 0; k < n; k++) { const t = k / n, h = t * t * (3 - 2 * t), m1 = t * t * t - 2 * t * t + t, m2 = t * t * t - t * t; o.push([0, 1].map(j => b[j] + (c[j] - b[j]) * h + m1 * .5 * (s1 ? c[j] - a[j] : c[j] - b[j]) + m2 * .5 * (s2 ? d[j] - b[j] : c[j] - b[j]))); } } return o; };
  const BODY = smooth([[-.6, 0], [-.1, -.03], [.45, 0], [.85, .02], [1.22, .2], [1.27, .58], [1.08, .84, 1], [1.04, .5], [.9, .26], [.62, .24, 1], [.56, .6], [.36, .98], [.3, 1.1, 1], [.5, 1.28], [.56, 1.52], [.53, 1.7, 1], [.5, 2, 1], [.2, 1.83, 1], [-.08, 1.86], [-.34, 1.83, 1], [-.62, 2, 1], [-.66, 1.7, 1], [-.69, 1.5], [-.6, 1.26], [-.4, 1.1, 1], [-.5, .85], [-.68, .42]]);
  const ring = (x, y, a, b) => Array.from({ length: 12 }, (_, i) => [x + a * Math.cos(i / 6 * Math.PI), y + b * Math.sin(i / 6 * Math.PI)]);
  const FACE = [ring(-.28, 1.52, .05, .09), ring(.15, 1.52, .05, .09), [[-.12, 1.37], [0, 1.37], [-.06, 1.3]], [[.16, 1.33], [.72, 1.4]], [[.16, 1.28], [.7, 1.22]], [[-.28, 1.33], [-.84, 1.4]], [[-.28, 1.28], [-.82, 1.22]]];
  const cat = col => [BODY, ...FACE].map(p => ({ p, col: col || 'gold' }));
  const R = [0, -1, 1, 0], S = [1, 1, 0, 1], SR = [1, -1, 1, 0], RS = [0, -1, 1, 1], B = [1, -1, 1, -1];
  const M = (rows, x, y, at, s, o) => Object.assign({ t: 'mat', M: rows, x, y, s: s || 38, at, cols: ['green', 'rose'] }, o);
  // a matrix with the identity (or anything else) beside it; the bar stands after column n
  const pair = (rows, n, x, y, s, o) => { const cw = s * 1.55; return [Object.assign({ t: 'mat', M: rows, x, y, s }, o), Object.assign({ t: 'line', x1: x + 6 + n * cw, y1: y - 3, x2: x + 6 + n * cw, y2: y + s * rows.length + 3, col: 'dim', w: 1.8 }, o, { hl: null })]; };
  const on = (ox, oy, u) => ({ a: (x, y, col, step, w) => ({ t: 'arrow', x1: ox, y1: oy, x2: ox + x * u, y2: oy - y * u, col, step, w: w || 4 }), t: (x, y, s, col, step, al) => Ts(ox + x * u, oy - y * u, s, step, col, 19, al) });
  const F1 = on(770, 350, 76), BX = (x, y, s, at, col, w) => ({ x, y, w: w || 230, h: 84, s, at, col });

  BVL.add('linalg-t2', {
    title: 'Matrices as movements',
    intro: 'Two cats are moved by four numbers each. One can be put back perfectly, the other is gone for good, and the numbers tell you which. What a matrix does, why the order matters, how to undo it, and how computers keep the receipts.',
    chapters: [
      { t: 'Two cats, four numbers each', sub: 'One of them can be saved', s: [
        { k: 'draw', h: 'Two recipes, one number apart',
          n: "Two cats, sitting on graph paper. Each is about to be moved by a little block of four numbers. The two blocks differ in just one place. Ready? The first cat falls over, and leans. The second one is a line. The first cat can be rescued, perfectly, with four other numbers. The second can't, ever. And you can tell, just from the blocks.",
          items: [
            { t: 'plane', x: 40, y: 105, w: 430, h: 420, u: 78, ox: 310, oy: 300, grid: false, shape: cat(), seq: [{ m: SR, at: 4, dur: 2.4 }], at: 0 }, { t: 'plane', x: 490, y: 105, w: 430, h: 420, u: 78, ox: 770, oy: 300, grid: false, shape: cat(), seq: [{ m: B, at: 5, dur: 2 }], at: 0 },
            M([[1, -1], [1, 0]], 325, 420, 1, 40, { cols: null, hl: [[1, 1]] }), M([[1, -1], [1, -1]], 785, 420, 1, 40, { cols: null, hl: [[1, 1]] }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Look at a matrix and see what it does', 'Build the matrix for any turn or mirror', 'Do two movements in one', 'Say whether a movement can be undone, and undo it', 'Use row moves and triangles when it gets big'],
          n: "See a matrix as a movement, and its strange rules stop being strange." },
      ] },

      { t: 'Four numbers move everything', sub: 'Follow two arrows', s: [
        { k: 'draw', h: 'Where do the two arrows land?',
          n: "How can four numbers move a whole cat? They don't. They only say where two arrows go. The green one is i hat, one step across. The red one is j hat, one step up. The first column says where green lands. The second says where red lands. And the grid goes with them. Take the gold point: two i hats, and one j hat. It still is, afterwards. Two of the new green, one of the new red. So it lands on one, four.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 70, ox: 290, oy: 440, basis: true, seq: [{ m: [1, -1, 1, 2], at: 7, dur: 3 }], vecs: [{ v: [2, 1], dot: 8, col: 'gold', at: 8 }, { v: [2, 0], col: 'green', dash: true, at: 10 }, { v: [0, 1], from: [2, 0], col: 'rose', dash: true, at: 10.5 }], at: 0 },
            M([[1, null], [1, null]], 650, 140, 5, 50), M([[null, -1], [null, 2]], 650, 140, 6, 50),
            T(690, 272, '$\\hat\\imath$', 5, 'green', 26, 'c'), T(770, 272, '$\\hat\\jmath$', 6, 'rose', 26, 'c'),
            T(620, 345, '$2\\,(1, 1)+1\\,(-1, 2)$', 10, 'gold', 24), T(620, 390, '$= (1, 4)$', 11, 'gold', 24) ] },
        { k: 'def', term: 'Matrix times vector: $A\\mathbf x$',
          text: 'Use the entries of $\\mathbf x$ as amounts of the columns of $A$: $\\;x_1\\mathbf a_1+x_2\\mathbf a_2+\\dots$ So $\\mathbf x$ needs one entry for each column. The vector $\\mathbf x$ goes in, and $A\\mathbf x$ is where it lands.',
          n: "That's all A times x means. The entries of x are amounts, and the columns are the arrows. So last topic's equations, A x equals b, just ask: which x lands on b?" },
        fx('Which movements count?',
          "Not every movement comes from a matrix. Bend the paper, and two arrows can't keep track of the curves. So no. Slide it along, and zero moves. But nothing times any column is still nothing, so zero has to stay put. No again. What's left is called a linear map: straight lines stay straight, even gaps stay even, and zero doesn't move. So y equals three x plus two isn't one. At zero, it gives two.",
          [T(175, 462, 'bends: no', 2, 'red', 23, 'c'), T(480, 462, 'moves zero: no', 5, 'red', 23, 'c'), T(785, 462, 'linear: yes', 6.5, 'lime', 23, 'c')],
          (g, q) => { const { at, on, C } = q, w = k => .5 - .5 * Math.cos(1.3 * Math.max(0, at(k)));
            [[175, 1, k => (x, y) => [x + .28 * k * Math.sin(1.5 * y), y + .45 * k * Math.sin(1.3 * x)]], [480, 3, k => (x, y) => [x + .7 * k, y + .5 * k]], [785, 6, k => (x, y) => [x + .5 * k * y, y + .2 * k * x]]].forEach(([cx, k0, F]) => {
              const a = on(k0 - .6), f = F(w(k0)), P = (x, y) => { const p = f(x, y); return [cx + p[0] * 54, 280 - p[1] * 54]; }; if (a <= 0) return; g.save(); g.globalAlpha *= a; g.beginPath(); g.rect(cx - 149, 112, 298, 330); g.clip();
              for (let p = 0; p < 2; p++) for (let i = -2; i <= 2; i++) { g.strokeStyle = i ? 'rgba(228,238,178,.5)' : C.lime; g.lineWidth = i ? 1.6 : 2.6; g.beginPath(); for (let j = -24; j <= 24; j++) { const v = P(p ? i : j / 12, p ? j / 12 : i); j > -24 ? g.lineTo(v[0], v[1]) : g.moveTo(v[0], v[1]); } g.stroke(); }
              const o = P(0, 0); g.strokeStyle = C.ink; g.lineWidth = 2; g.beginPath(); g.arc(cx, 280, 11, 0, 7); g.stroke(); g.fillStyle = C.gold; g.beginPath(); g.arc(o[0], o[1], 7, 0, 7); g.fill(); g.restore(); }); }),
        { k: 'draw', h: 'Ask where the arrows land',
          n: "So never memorise a list of matrices. Ask where the two arrows land, and write that down. A quarter turn: green goes up, red goes left. A mirror: green flips over, red stays. Twice as wide and half as tall: a very comfortable cat. And drop everything straight onto the floor. Red becomes nothing at all, and the cat's a line again.",
          items: [
            ...[[R, 2, 'quarter turn'], [[-1, 0, 0, 1], 3, 'mirror'], [[2, 0, 0, .5], 4, 'wide and low'], [[1, 0, 0, 0], 5, 'onto the floor']].flatMap(([m, at, s], i) => { const x = 28 + i * 228; return [{ t: 'plane', x, y: 108, w: 220, h: 236, u: 40, ox: x + (i ? 105 : 125), oy: 262, grid: false, basis: 'bare', shape: cat(), seq: [{ m, at: at + .15, dur: 1.8 }], at: 0 }, M([[m[0], m[1]], [m[2], m[3]]], x + 50, 372, at + .5, 36), T(x + 110, 486, s, at + .2, 'ink', 20, 'c')]; }) ] },
        { k: 'q', q: 'Which matrix gives a quarter turn clockwise?', qn: 'Which of these four matrices gives a quarter turn clockwise?',
          o: ['$\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}$', '$\\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}$', '$\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$', '$\\begin{pmatrix}-1&0\\\\0&-1\\end{pmatrix}$'], c: 1, a: '$\\hat\\imath\\to(0, -1)$ and $\\hat\\jmath\\to(1, 0)$, as columns',
          w: ['Clockwise: green swings down, red swings right', 'A is anticlockwise: you also get it by writing the landing places as rows', 'C swaps the two arrows, which is a mirror. D is a half turn'],
          an: "B. Clockwise, green swings down, and red swings right. Write those as columns. Write them as rows, and you get A, which turns the other way. C swaps the arrows, so it's a mirror, and D is a half turn." },
        { k: 'calc', h: 'A slanted mirror', q: 'Find the matrix that reflects the plane in the line $y = 2x$.',
          qn: 'Find the matrix that reflects the plane in the line y equals two x.',
          fig: [{ t: 'plane', x: 570, y: 110, w: 370, h: 390, u: 76, ox: 770, oy: 350, grid: false, lines: [{ d: [1, 2], col: 'blue' }] }, { t: 'text', x: 862, y: 128, s: '$y = 2x$', col: 'blue', px: 19, al: 'r' },
            F1.a(1, 2, 'blue', 0), F1.t(1.14, 1.9, '$\\mathbf d$', 'blue', 0), F1.a(-2, 1, 'violet', 0), F1.t(-2, 1.25, '$\\mathbf n$', 'violet', 0), { t: 'arrow', x1: 770, y1: 350, x2: `770+152*cos(3.14159*${upTo(2)}/2)*(-1)`, y2: `350-76*cos(3.14159*${upTo(2)}/2)`, col: 'violet', w: 2.6, step: 0 },
            F1.a(1, 0, 'green', 1, 5), F1.t(1.08, -.02, '$\\hat\\imath$', 'green', 1), F1.a(-.6, .8, 'green', 2, 5), { t: 'line', x1: 846, y1: 350, x2: 724.4, y2: 289.2, col: 'green', dash: [6, 6], w: 2, step: 2 }, F1.a(0, 1, 'rose', 3, 5), F1.a(.8, .6, 'rose', 3, 5), { t: 'line', x1: 770, y1: 274, x2: 830.8, y2: 304.4, col: 'rose', dash: [6, 6], w: 2, step: 3 }],
          steps: [
            { s: '$\\mathbf d = (1, 2)$ stays, $\\;\\mathbf n = (-2, 1)$ flips', why: 'pick arrows that the mirror treats simply', n: "Two arrows are easy here. One along the mirror, d, which stays. And one straight across it, n, which flips." },
            { s: '$\\hat\\imath = \\tfrac15\\mathbf d-\\tfrac25\\mathbf n$', why: '$\\tfrac15(1, 2)-\\tfrac25(-2, 1) = (1, 0)$', n: 'So write i hat using those. A fifth of d, minus two fifths of n, is one, nought.' },
            { s: '$\\hat\\imath\\to\\tfrac15\\mathbf d+\\tfrac25\\mathbf n = (-\\tfrac35, \\tfrac45)$', why: '$\\mathbf d$ stays, $\\mathbf n$ changes sign', n: 'Now reflect. d stays, n changes sign. i hat lands on minus three fifths, four fifths.' },
            { s: '$\\hat\\jmath = \\tfrac25\\mathbf d+\\tfrac15\\mathbf n\\;\\to\\;(\\tfrac45, \\tfrac35)$', why: 'the same again', n: 'Do the same for j hat. It lands on four fifths, three fifths.' },
            { s: '$A = \\tfrac15\\begin{pmatrix}-3&4\\\\4&3\\end{pmatrix}$', why: 'check: $A(1, 2) = \\tfrac15(5, 10) = (1, 2)$', n: "Write them as columns, and that's the mirror. Check it on one, two, which should stay. It does." } ] },
      ] },

      { t: 'One move after another', sub: 'What multiplying is for', s: [
        { k: 'draw', h: 'Turn then lean, or lean then turn?',
          n: "Back to the first cat. Two things happened to it: a quarter turn, and a lean to the right. But which came first? On the left, turn it, then lean it. On the right, lean it, then turn it. Same two moves, two different cats. Ours is the one on the left. So order matters. And you knew that already: socks, then shoes.",
          items: [
            { t: 'plane', x: 40, y: 105, w: 430, h: 370, u: 68, ox: 275, oy: 330, shape: cat(), basis: 'bare', seq: [{ m: R, at: 3, dur: 1.5 }, { m: SR, at: 3.65, dur: 1.5 }], at: 0 }, { t: 'plane', x: 490, y: 105, w: 430, h: 370, u: 68, ox: 705, oy: 330, shape: cat(), basis: 'bare', seq: [{ m: S, at: 4, dur: 1.5 }, { m: RS, at: 4.65, dur: 1.5 }], at: 0 },
            T(295, 502, 'turn, then lean', 3, 'ink', 22, 'c'), T(705, 502, 'lean, then turn', 4, 'ink', 22, 'c'), { t: 'hl', x: 175, y: 480, w: 240, h: 46, at: 6 } ] },
        { k: 'draw', h: 'Two moves, one matrix',
          n: "Two moves in a row still keep the grid straight. So one matrix must do both. To find it, follow green. The turn sends it to nought, one. Then the lean takes that to one, one. First column. Now red. The turn sends it to minus one, nought, and the lean leaves it there. Second column. We write it S R, with the first move on the right, because it touches the cat first.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 120, ox: 330, oy: 360, basis: true, seq: [{ m: R, at: 3, dur: 1.6 }, { m: SR, at: 4, dur: 1.6 }], at: 0 },
            T(620, 135, '$R$: turn', 1, 'ink', 20), T(780, 135, '$S$: lean', 1, 'ink', 20), M([[0, -1], [1, 0]], 620, 160, 1, 36), M([[1, 1], [0, 1]], 780, 160, 1, 36),
            T(620, 285, '$\\hat\\imath:\\;(1,0)\\to(0,1)\\to(1,1)$', 3, 'green', 19), T(620, 325, '$\\hat\\jmath:\\;(0,1)\\to(-1,0)$, stays', 7, 'rose', 19),
            T(620, 424, '$SR =$', 5, 'ink', 26), M([[1, null], [1, null]], 734, 382, 5, 42), M([[null, -1], [null, 0]], 734, 382, 8, 42) ] },
        { k: 'draw', h: 'The shortcut: row times column',
          n: "You won't want to chase arrows every time. Take a row from the left matrix, and a column from the right one. Multiply in pairs, and add. One times nought, plus one times one: one. Next column: one times minus one, plus one times nought. Carry on down, and there's the cat's matrix again. The row has to be as long as the column. So two by three times three by four works, and gives two by four.",
          items: [{ t: 'matmul', A: [[1, 1], [0, 1]], B: [[0, -1], [1, 0]], y: 160, s: 62, wait: 10.6, per: 4.4, at: 0 }, T(480, 420, '$(2\\times\\mathbf 3)(\\mathbf 3\\times4)\\;\\to\\;2\\times4$', 7, 'lime', 25, 'c'), T(480, 470, 'the inside numbers must match', 6, 'dim', 20, 'c')] },
        { k: 'tip', warn: true, h: 'Which one goes on the left?', wrong: 'First turn, then lean, so the matrix is $RS$',
          p: 'In $SR\\,\\mathbf x$ the vector meets $R$ first. So "first $P$, then $Q$" is $QP$. Read products from right to left.',
          n: "First turn, then lean. So people write R S, in the order they say it. No. The vector stands on the right, so it meets the nearest matrix first. First P, then Q, is Q P.", strikeAt: 2 },
        { k: 'q', q: 'Reflect in the $x$-axis, then turn a quarter turn anticlockwise. Which single matrix does both?', qn: 'Reflect in the x axis, and then do a quarter turn anticlockwise. Which single matrix does both?',
          o: ['$\\begin{pmatrix}0&-1\\\\-1&0\\end{pmatrix}$', '$\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$', '$\\begin{pmatrix}0&0\\\\0&0\\end{pmatrix}$', '$\\begin{pmatrix}1&-1\\\\1&-1\\end{pmatrix}$'], c: 1, a: '$\\begin{pmatrix}0&-1\\\\1&0\\end{pmatrix}\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix} = \\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$',
          w: ['$\\hat\\imath$ stays, then turns up to $(0,1)$. $\\hat\\jmath$ flips down, then turns to $(1,0)$', 'A did the turn first. C multiplied entry by entry. D added the two matrices', 'It is the mirror in the line $y = x$'],
          an: "B. Green stays put, then turns up. Red flips down, then turns to the right. Together that's a mirror in y equals x. A is the wrong order. C multiplied matching entries, and D added them." },
        { k: 'draw', h: 'A formula you get for nothing',
          n: "Here's a present. Turn by an angle a, and green lands on cos a, sine a. Red lands on minus sine a, cos a. Now turn again, by b. Altogether, that's one turn, by a plus b. So multiply the two, and compare. Look at the top left. Cos of a plus b is cos a cos b, minus sine a sine b. If you once had to learn that by heart, I'm sorry.",
          items: [
            { t: 'circle', x: 250, y: 330, r: 180, col: 'dim', at: 0 }, { t: 'line', x1: 45, y1: 330, x2: 455, y2: 330, col: 'dim', w: 1.6, at: 0 }, { t: 'line', x1: 250, y1: 125, x2: 250, y2: 530, col: 'dim', w: 1.6, at: 0 },
            { t: 'arrow', x1: 250, y1: 330, x2: `250+180*cos(.6*${upTo(1.6)}/1.6)`, y2: `330-180*sin(.6*${upTo(1.6)}/1.6)`, col: 'green', w: 5, at: 1 }, { t: 'arrow', x1: 250, y1: 330, x2: `250-180*sin(.6*${upTo(1.6)}/1.6)`, y2: `330-180*cos(.6*${upTo(1.6)}/1.6)`, col: 'rose', w: 5, at: 2, until: 3 },
            { t: 'angle', x: 250, y: 330, r: 62, a0: 0, a1: .6, col: 'green', at: 1.4 }, T(328, 308, '$a$', 1.5, 'green', 21, 'c'),
            { t: 'arrow', x1: 250, y1: 330, x2: `250+180*cos(.6+.75*${upTo(2)}/2)`, y2: `330-180*sin(.6+.75*${upTo(2)}/2)`, col: 'gold', w: 5, at: 3 }, { t: 'angle', x: 250, y: 330, r: 84, a0: .6, a1: 1.35, col: 'gold', at: 3.6 }, T(308, 246, '$b$', 3.6, 'gold', 21, 'c'),
            T(500, 165, '$R_a = \\begin{pmatrix}\\cos a&-\\sin a\\\\\\sin a&\\cos a\\end{pmatrix}$', 1.5, 'green', 23), T(500, 260, '$R_b\\,R_a = R_{a+b}$', 4, 'gold', 25), T(500, 355, '$\\cos(a+b) =$', 7, 'lime', 24), T(500, 400, '$\\cos a\\cos b-\\sin a\\sin b$', 7.4, 'lime', 24), { t: 'hl', x: 484, y: 326, w: 400, h: 104, at: 7.8 } ] },
      ] },

      { t: 'Can you undo it?', sub: 'The rescue', s: [
        { k: 'draw', h: 'Run it backwards',
          n: "Time for a rescue. The cat was turned, and then leaned. So undo the last thing first. Lean it back. Then turn it back. Shoes off, then socks. So the order flips when you undo. The matrix that undoes A is called its inverse. Do A, then the inverse, and nothing has happened. And the matrix for nothing is I, ones down the diagonal.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 92, ox: 350, oy: 345, m0: SR, shape: cat(), basis: 'bare', seq: [{ m: R, at: 3, dur: 1.8 }, { m: [1, 0, 0, 1], at: 4, dur: 1.8 }], at: 0 },
            T(620, 180, '$(SR)^{-1} = R^{-1}S^{-1}$', 6, 'gold', 26), T(620, 260, '$A^{-1}A = I$', 8, 'lime', 26), T(620, 380, '$I =$', 9, 'ink', 26), M([[1, 0], [0, 1]], 700, 340, 9, 40) ] },
        { k: 'draw', h: 'Why the other cat is gone',
          n: "Now the second cat. Watch three points on it: blue, green and white. All three land on the same spot. So suppose I hand you that spot, and ask you to put it back. Put it back where? Blue? Green? The information just isn't there any more.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 80, ox: 360, oy: 300, shape: cat(), seq: [{ m: B, at: 2, dur: 3 }], vecs: [{ v: [-.5, .5], dot: 9, col: 'blue', at: 1 }, { v: [0, 1], dot: 9, col: 'green', at: 1.3 }, { v: [.5, 1.5], dot: 9, col: 'ink', at: 1.6 }], at: 0 },
            M([[1, -1], [1, -1]], 620, 130, 0, 40, { cols: null }), T(620, 256, '$(x, y)\\to(x-y,\\;x-y)$', 2.4, 'ink', 22), T(620, 316, 'only $x-y$ survives', 7, 'gold', 22), T(620, 366, 'singular: no inverse', 7.5, 'red', 23) ] },
        { k: 'draw', h: 'Watch one square of paper',
          n: "So how do the numbers tell you? Watch one square of paper instead of a cat. Its area starts at one. With the first matrix, it turns and leans, but the area's still one. With the second, the area runs down to nothing. And that area is easy to find: a d minus b c. If it's nought, the paper's been flattened, and flat means gone. If it's negative, don't worry: the paper's only been turned over.",
          items: [
            { t: 'plane', x: 40, y: 105, w: 430, h: 290, u: 112, ox: 255, oy: 262, basis: 'bare', shape: { p: 'square', area: true }, seq: [{ m: SR, at: 3, dur: 2.2 }], at: 1 }, { t: 'plane', x: 490, y: 105, w: 430, h: 290, u: 112, ox: 705, oy: 262, basis: 'bare', shape: { p: 'square', area: true }, seq: [{ m: B, at: 4, dur: 2.2 }], at: 1 },
            T(255, 422, '$1\\cdot0-(-1)\\cdot1 = 1$', 5.3, 'lime', 22, 'c'), T(705, 422, '$1\\cdot(-1)-(-1)\\cdot1 = 0$', 5.6, 'red', 22, 'c'), T(480, 490, 'area $= ad-bc\\quad$ for $\\;\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}$', 5, 'gold', 24, 'c') ] },
        { k: 'eq', h: 'The inverse of a 2 by 2',
          lines: ['\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix} = \\begin{pmatrix}ad-bc&0\\\\0&ad-bc\\end{pmatrix}', '\\begin{pmatrix}a&b\\\\c&d\\end{pmatrix}^{-1} = \\frac1{ad-bc}\\begin{pmatrix}d&-b\\\\-c&a\\end{pmatrix}'], box: 1, at: [0, 4],
          note: 'If $ad-bc = 0$, the first line is all zeros, and there is no inverse.',
          n: "For two by two, there's a trick. Swap a and d. Change the signs of b and c. Multiply that by the matrix you started with, and the same number comes out twice. Divide by it, and you have the inverse. Unless it's nought, and then you can't." },
        { k: 'calc', h: 'The rescue', q: 'The first cat was moved by $M = \\begin{pmatrix}1&-1\\\\1&0\\end{pmatrix}$. Find $M^{-1}$. The tip of its ear is now at $(-1.5,\\ 0.5)$. Where was it?',
          qn: 'Find the matrix that undoes the first cat. The tip of its ear is now at minus one point five, nought point five. Where was it before?',
          fig: [{ t: 'plane', x: 570, y: 110, w: 370, h: 400, u: 62, ox: 800, oy: 340, grid: false, m0: SR, shape: cat(), vecs: [{ v: [.5, 2], dot: 8, col: 'rose' }] }, Ts(660, 290, '$(-1.5, 0.5)$', 0, 'rose', 18, 'c'), { t: 'plane', x: 570, y: 110, w: 370, h: 400, u: 62, ox: 800, oy: 340, grid: false, m0: SR, seq: [{ m: [1, 0, 0, 1], t: .8, dur: 2.4 }], shape: cat('lime'), vecs: [{ v: [.5, 2], dot: 8, col: 'rose' }], step: 3 }, Ts(846, 205, '$(0.5, 2)$', 3, 'rose', 18)],
          steps: [
            { s: '$ad-bc = 1\\cdot0-(-1)\\cdot1 = 1$', why: 'not zero, so there is an inverse', n: "First, a d minus b c. Nought, minus minus one. That's one, so it can be undone. And nothing to divide by." },
            { s: '$M^{-1} = \\begin{pmatrix}0&1\\\\-1&1\\end{pmatrix}$', why: 'swap $a$ and $d$, change the signs of $b$ and $c$', n: 'Swap the one and the nought. Change the sign of the other two.' },
            { s: '$M^{-1}M = \\begin{pmatrix}0+1&0+0\\\\-1+1&1+0\\end{pmatrix} = I$', why: 'ten seconds, and you know it is right', n: 'Multiply back, and you get the identity. It takes ten seconds, so always do it.' },
            { s: '$M^{-1}\\begin{pmatrix}-1.5\\\\0.5\\end{pmatrix} = \\begin{pmatrix}0.5\\\\1.5+0.5\\end{pmatrix} = \\begin{pmatrix}0.5\\\\2\\end{pmatrix}$', why: 'the same four numbers move every point', n: 'Now the ear. It goes back to nought point five, two. And the same four numbers bring back the whole cat.' } ] },
        { k: 'draw', h: 'One fact, said six ways',
          n: "For a square matrix, these all say the same thing. Nothing's flattened, so only zero lands on zero. So no unknown is free, and every column has a pivot. It's square, so every row has one too. That means every target can be reached, in just one way. And row moves can tidy A into the identity. Break one, and you've broken them all.",
          items: [
            { t: 'boxes', px: 20, list: [BX(480, 312, 'A can be undone', 0, 'gold', 220), BX(190, 180, 'only zero lands on zero', 1, 'green'), BX(480, 155, 'a pivot in every column', 2, 'green'), BX(770, 180, 'a pivot in every row', 3, 'green'), BX(770, 440, 'columns reach everywhere', 4, 'green'), BX(480, 468, 'every target: exactly one way', 4.5, 'green'), BX(190, 440, 'row moves turn A into I', 5, 'green')], links: [[1, 2, 2], [2, 3, 3], [3, 4, 4], [4, 5, 4.6], [5, 6, 5], [6, 1, 6], [6, 0, 6]].map(([a, b, at]) => ({ a, b, at, col: 'lime' })), at: 0 } ] },
        { k: 'q', q: 'A $3\\times3$ matrix $A$ sends $(1, -2, 1)$ to $(0, 0, 0)$. What must be true?', qn: 'A three by three matrix A sends one, minus two, one, to zero. What must be true?',
          o: ['$A$ is the zero matrix', '$A$ has an inverse, with a zero in it', 'For some $\\mathbf b$, $A\\mathbf x = \\mathbf b$ has no solution', '$A$ has three pivots'], c: 2, a: 'Some targets cannot be reached',
          w: ['Zero lands on zero as well, so two points land on the same spot: $A$ is flattened', 'One failure breaks the whole list, so the columns do not reach everywhere', '$A$ need not be zero: $\\begin{pmatrix}1&1&1\\\\0&0&0\\\\0&0&0\\end{pmatrix}$ does it'],
          an: "Some b has no solution. Zero lands on zero, and now another point does too. So space has been flattened, and the whole list breaks. But A needn't be all zeros." },
      ] },

      { t: 'When it gets bigger', sub: 'Row moves, and receipts', s: [
        { k: 'draw', h: 'Let the row moves do the work',
          n: "For bigger matrices, that trick's no help. But you already have a method: row moves. Write A, and next to it, the identity. Take row one from row two, all the way across. Then take row two from row one. Now the left is the identity, and the right is the inverse. Why? Look at the grid. Each row move is a movement of its own, and together they undid A. The right side kept a copy.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 440, h: 420, u: 108, ox: 200, oy: 400, m0: [1, 1, 1, 2], basis: true, shape: { p: 'square' }, seq: [{ m: [1, 1, 0, 1], at: 3.2, dur: 1.8 }, { m: [1, 0, 0, 1], at: 4.2, dur: 1.8 }], at: 0 },
            ...pair([[1, 1, 1, 0], [1, 2, 0, 1]], 2, 540, 130, 40, { at: 2 }), ...pair([[1, 1, 1, 0], [0, 1, -1, 1]], 2, 540, 258, 40, { at: 3.5 }), ...pair([[1, 0, 2, -1], [0, 1, -1, 1]], 2, 540, 386, 40, { at: 4.5 }),
            T(820, 236, '$R_2-R_1$', 3.2, 'gold', 20), T(820, 364, '$R_1-R_2$', 4.2, 'gold', 20), T(605, 498, '$I$', 5, 'lime', 24, 'c'), T(735, 498, '$A^{-1}$', 5.4, 'lime', 24, 'c') ] },
        { k: 'calc', h: 'Three by three', q: 'Find the inverse of $A = \\begin{pmatrix}1&2&0\\\\1&3&1\\\\0&1&2\\end{pmatrix}$.',
          qn: 'Find the inverse of the three by three matrix on the board.',
          fig: [[[1, 2, 0, 1, 0, 0], [1, 3, 1, 0, 1, 0], [0, 1, 2, 0, 0, 1]], [[1, 2, 0, 1, 0, 0], [0, 1, 1, -1, 1, 0], [0, 1, 2, 0, 0, 1]], [[1, 2, 0, 1, 0, 0], [0, 1, 1, -1, 1, 0], [0, 0, 1, 1, -1, 1]], [[1, 0, 0, 5, -4, 2], [0, 1, 0, -2, 2, -1], [0, 0, 1, 1, -1, 1]]].flatMap((m, i) => pair(m, 3, 620, 112 + i * 102, 27, { step: i })),
          steps: [
            { s: 'Write $(A \\mid I)$', why: 'three systems solved at once', n: 'A on the left, the identity on the right.' },
            { s: '$R_2-R_1$', why: 'clear below the first pivot', n: 'Take row one from row two, and do all six numbers.' },
            { s: '$R_3-R_2$', why: 'clear below the second pivot', n: 'Take row two from row three. Three pivots, so you know it can be done.' },
            { s: '$R_2-R_3$, then $R_1-2R_2$', why: 'now clear above, from the bottom up', n: 'Now clear above the pivots, from the bottom. Row three out of row two, then two lots of row two out of row one.' },
            { s: '$A^{-1} = \\begin{pmatrix}5&-4&2\\\\-2&2&-1\\\\1&-1&1\\end{pmatrix}$', why: 'check: $(1, 2, 0)$ on its columns gives $1, 0, 0$', n: "And there's the inverse, on the right. Check one row against the columns: one, nought, nought. Good." } ] },
        { k: 'draw', h: 'Keep the receipts',
          n: "Elimination does all that work, and then throws it away. So keep the receipts. Clearing the four took two lots of row one, so write two in the gap. The eight took four lots. And the last one took three lots of the new row two. Now split the square along its diagonal. The receipts, with ones added, are called L. The staircase is U. Multiply L by U, and you get A back, exactly. So for a new right-hand side, you just solve two triangles.",
          items: [
            Object.assign(T(190, 128, '$A$', 0, 'ink', 24, 'c'), { until: 2 }), T(190, 128, 'receipts in the gaps', 2, 'gold', 20, 'c'), { t: 'mat', M: [[2, 1, 1], [4, 3, 3], [8, 7, 9]], x: 82, y: 160, s: 46, at: 0, until: 2 }, { t: 'mat', M: [[2, 1, 1], [2, 1, 1], [8, 7, 9]], x: 82, y: 160, s: 46, at: 2, until: 3, hl: [[1, 0]] }, { t: 'mat', M: [[2, 1, 1], [2, 1, 1], [4, 3, 5]], x: 82, y: 160, s: 46, at: 3, until: 4, hl: [[1, 0], [2, 0]] }, { t: 'mat', M: [[2, 1, 1], [2, 1, 1], [4, 3, 2]], x: 82, y: 160, s: 46, at: 4, hl: [[1, 0], [2, 0], [2, 1]] },
            T(198, 345, '$R_2-2R_1$', 2, 'gold', 21, 'c'), T(198, 385, '$R_3-4R_1$', 3, 'gold', 21, 'c'), T(198, 425, '$R_3-3R_2$', 4, 'gold', 21, 'c'),
            T(510, 128, '$L$', 6, 'gold', 24, 'c'), { t: 'mat', M: [[1, 0, 0], [2, 1, 0], [4, 3, 1]], x: 396, y: 160, s: 46, at: 6, hl: [[1, 0], [2, 0], [2, 1]] }, T(780, 128, '$U$', 7, 'lime', 24, 'c'), { t: 'mat', M: [[2, 1, 1], [0, 1, 1], [0, 0, 2]], x: 666, y: 160, s: 46, at: 7 },
            T(645, 356, '$LU = A$', 8, 'ink', 27, 'c'), T(645, 420, '$L\\mathbf y = \\mathbf b$: top down', 9.2, 'gold', 22, 'c'), T(645, 462, '$U\\mathbf x = \\mathbf y$: bottom up', 9.6, 'lime', 22, 'c') ] },
        { k: 'q', q: 'Finding $L$ and $U$ for $3000$ unknowns takes $18\\,$s. Solving the two triangles takes $0.018\\,$s. How long do $500$ right-hand sides take?', qn: 'Finding L and U takes eighteen seconds. Solving the two triangles takes eighteen thousandths of a second. How long do five hundred right-hand sides take?',
          o: ['$9000\\,$s', '$27\\,$s', '$9\\,$s', '$18.018\\,$s'], c: 1, a: '$18+500\\times0.018 = 27\\,$s',
          w: ['$L$ and $U$ once, then $500$ quick solves', '$9000\\,$s is two and a half hours: a new elimination each time', '$9\\,$s forgets the first step, and $18.018\\,$s does only one right-hand side'],
          an: "Twenty seven seconds. L and U once, and then every answer is nearly free. Start again each time, and it's two and a half hours." },
        { k: 'q', q: 'In an elimination you did $R_3\\to R_3+4R_1$. What goes into row $3$, column $1$ of $L$?', qn: 'In an elimination, you added four lots of row one to row three. What goes into row three, column one, of L?',
          o: ['$4$', '$-4$', '$\\tfrac14$', '$0$'], c: 1, a: '$-4$',
          w: ['$L$ holds how many lots you took away, and adding $4$ is taking away $-4$', 'Row $3$ of $A$ is $-4R_1+\\dots$: $L$ has to put back what you changed', '$0$ is what elimination left in $U$, not in $L$'],
          an: "Minus four. L records how many lots you took away, and adding four is taking away minus four. L times U has to rebuild the old row, so it puts back what you changed." },
      ] },

      { t: 'Put it to work', sub: 'A cheat, a proof and an exam question', s: [
        fx('How do games slide things, then?',
          "Games slide things about all day, and we said no matrix can. So how? They cheat, with one more dimension. Put the picture on a sheet, one step above the floor. Now lean the whole of space. That's allowed: zero stays put, and so does the floor. But the sheet slides. Look straight down, and all you see is a cat going for a walk. Three D games do just this, with four by four matrices.",
          [T(780, 118, 'seen from above', 7, 'dim', 20, 'c'), { t: 'mat', M: [[1, 0, 'p'], [0, 1, 'q'], [0, 0, 1]], x: 696, y: 376, s: 32, at: 4, hl: [[0, 2], [1, 2]] }, T(780, 502, '$(x,\\,y)\\to(x+p,\\;y+q)$', 6, 'gold', 20, 'c')],
          (g, q) => { const { at, on, C, line } = q, P = LA.cam({ x: 250, y: 400, u: 100, yaw: -.42, pit: .5, spin: 0 }, 0), w = .5 - .5 * Math.cos(.9 * Math.max(0, at(4))), p = .95 * w, r = .35 * w, Z = 1.35, H = (x, y, z) => P([x + p * z, y + r * z, z * Z]), L = 1.15;
            const quad = (z, c, f) => { g.beginPath(); [[-L, -L], [L, -L], [L, L], [-L, L]].forEach((v, i) => { const a = H(v[0], v[1], z); i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1]); }); g.closePath(); g.fillStyle = f; g.fill(); g.strokeStyle = c; g.lineWidth = 2; g.stroke(); };
            quad(0, 'rgba(228,238,178,.4)', 'rgba(228,238,178,.06)'); g.strokeStyle = 'rgba(228,238,178,.2)'; g.lineWidth = 1.2; for (let i = -1; i <= 1; i++) { let a = H(i * .575, -L, 0), b = H(i * .575, L, 0); line(g, a[0], a[1], b[0], b[1], 'rgba(228,238,178,.2)', 1.2); a = H(-L, i * .575, 0); b = H(L, i * .575, 0); line(g, a[0], a[1], b[0], b[1], 'rgba(228,238,178,.2)', 1.2); }
            const a3 = on(3); if (a3 > 0) { g.save(); g.globalAlpha *= a3; [[-L, -L], [L, -L], [L, L], [-L, L]].forEach(v => { const a = H(v[0], v[1], 0), b = H(v[0], v[1], 1); line(g, a[0], a[1], b[0], b[1], 'rgba(140,200,255,.55)', 1.6, [6, 6]); }); const o = H(0, 0, 0), e = H(0, 0, 1); quad(1, C.blue, 'rgba(140,200,255,.13)'); line(g, o[0], o[1], e[0], e[1], C.blue, 3);
              const draw = (Q, c) => [BODY, ...FACE].forEach((s, i) => { g.beginPath(); s.forEach((v, j) => { const z = Q(v[0] * .48, v[1] * .48); j ? g.lineTo(z[0], z[1]) : g.moveTo(z[0], z[1]); }); g.closePath(); if (!i) { g.fillStyle = 'rgba(232,189,98,.3)'; g.fill(); } g.strokeStyle = c; g.lineWidth = i ? 1.6 : 2.2; g.stroke(); }); draw((x, y) => H(x, y - .45, 1), C.gold); g.fillStyle = C.ink; g.beginPath(); g.arc(o[0], o[1], 6, 0, 7); g.fill();
              const a7 = on(7); if (a7 > 0) { g.globalAlpha *= a7; g.strokeStyle = 'rgba(140,200,255,.5)'; g.lineWidth = 1.5; g.strokeRect(620, 140, 320, 205); g.fillStyle = C.ink; g.beginPath(); g.arc(700, 270, 5, 0, 7); g.fill(); draw((x, y) => [700 + (x + p) * 100, 270 - (y - .45 + r) * 100], C.gold); } g.restore(); } }),
        { k: 'tip', oly: true, h: 'A series that stops',
          p: 'If $N^3 = 0$, then $(I-N)(I+N+N^2) = I-N^3 = I$. So $(I-N)^{-1} = I+N+N^2$. Compare $\\dfrac1{1-x} = 1+x+x^2+\\cdots$',
          n: "Suppose N cubed is the zero matrix. Show that I minus N can be undone. Well, one over one minus x is one, plus x, plus x squared, and so on. So try I, plus N, plus N squared. Multiply it by I minus N, and you're left with I minus N cubed. That's I. The endless series just stops." },
        { k: 'xq', ctx: 'A linear map $T$ sends $(1, 0)$ to $(2, 1)$ and $(1, 1)$ to $(1, 3)$.', ctxn: 'A linear map T sends one, nought, to two, one. And it sends one, one, to one, three.',
          parts: [
            { q: 'Find the matrix of $T$.', qn: 'Find the matrix of T.', m: 2, a: ['M1 $T(0,1) = T(1,1)-T(1,0) = (-1, 2)$', 'A1 $\\begin{pmatrix}2&-1\\\\1&2\\end{pmatrix}$'], w: 'Writing $(1, 3)$ as the second column is the usual slip: that is where $(1, 1)$ goes.',
              an: 'The first column is given. For the second, j hat is one, one, take away one, nought. So take away where they land: minus one, two. One, three, is not the second column.' },
            { q: '$T$ is followed by a reflection in the $x$-axis. Find the single matrix.', qn: 'T is followed by a reflection in the x axis. Find the single matrix.', m: 2, a: ['M1 $\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}\\begin{pmatrix}2&-1\\\\1&2\\end{pmatrix}$ in this order', 'A1 $\\begin{pmatrix}2&-1\\\\-1&-2\\end{pmatrix}$'],
              an: 'The reflection comes second, so it goes on the left. It changes the sign of the bottom row.' },
            { q: 'Which point does $T$ send to $(0, 5)$?', qn: 'Which point does T send to nought, five?', m: 2, a: ['M1 $T^{-1} = \\tfrac15\\begin{pmatrix}2&1\\\\-1&2\\end{pmatrix}$', 'A1 $(1, 2)$'],
              an: 'Go backwards, with the inverse. The area number is five. And nought, five, came from one, two. Put it back in, to check.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['The columns say where $\\hat\\imath$ and $\\hat\\jmath$ land', 'First $P$, then $Q$ is $QP$', 'The inverse runs it backwards: $(AB)^{-1} = B^{-1}A^{-1}$', '$ad-bc = 0$: flattened, and no way back', 'Bigger: $(A \\mid I)\\to(I \\mid A^{-1})$', 'Many right-hand sides: keep $A = LU$'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Look at the columns, and you can see what a matrix does. Read a product from the right. To undo it, go backwards, last move first. If a d minus b c is nought, there's no way back. For anything bigger, use row moves. And if you'll need it again, keep L and U. The first cat is fine, by the way. It'd like some dinner." },
      ] },
    ] });
})();
