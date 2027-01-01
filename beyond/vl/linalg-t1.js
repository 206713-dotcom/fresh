// Linear algebra, topic 1 — Vectors and systems of equations. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the first vector or equation green, the second rose, a third blue, the target gold, solutions lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  /* ---------- the scanner: four squares, and beams that add up what they pass through ---------- */
  const X0 = 190, Y0 = 190, S = 116;
  const scan = (g, q, vals, beams, o) => {   // vals: what stands in each square (null: unknown); beams: how far each has come [row 1, row 2, column 1, column 2, diagonal]
    const { C, arrow, say } = q; o = o || {}; const shade = ['159,224,182', '246,165,138', '246,165,138', '159,224,182'];
    [0, 1, 2, 3].forEach(i => { const x = X0 + (i % 2) * S, y = Y0 + (i >> 1) * S; g.fillStyle = o.tint ? `rgba(${shade[i]},${.1 + .22 * o.tint})` : 'rgba(228,238,178,.09)'; g.fillRect(x + 2, y + 2, S - 4, S - 4); g.strokeStyle = 'rgba(228,238,178,.55)'; g.lineWidth = 2; g.strokeRect(x + 2, y + 2, S - 4, S - 4); });
    const B = [[X0 - 70, Y0 + S / 2, X0 + 2 * S + 52, Y0 + S / 2, 5], [X0 - 70, Y0 + S * 1.5, X0 + 2 * S + 52, Y0 + S * 1.5, 9], [X0 + S / 2, Y0 - 66, X0 + S / 2, Y0 + 2 * S + 44, 6], [X0 + S * 1.5, Y0 - 66, X0 + S * 1.5, Y0 + 2 * S + 44, 8], [X0 - 50, Y0 - 50, X0 + 2 * S + 40, Y0 + 2 * S + 40, 11]];
    B.forEach(([a, b, c, d, n], i) => { const k = beams[i] || 0; if (k <= 0) return; g.save(); g.globalAlpha *= .55; arrow(g, a, b, c, d, i === 4 ? C.lime : C.gold, 3, k, 13); g.restore(); if (k > .9) say(String(n), c + (i < 2 || i === 4 ? 26 : 0), d + (i < 2 ? 0 : i === 4 ? 14 : 26), i === 4 ? C.lime : C.gold, 32); });
    vals.forEach((v, i) => { const x = X0 + (i % 2 + .5) * S, y = Y0 + ((i >> 1) + .5) * S, w = v == null ? '?' : String(v).replace('-', '−'), big = w.length < 3; g.fillStyle = '#16362d'; g.beginPath(); g.ellipse(x, y, big ? 31 : 47, big ? 31 : 24, 0, 0, 7); g.fill(); say(w, x, y + 2, v == null ? C.dim : C.ink, big ? 46 : 29); });
  };
  const fill = t => [t - 3, 8 - t, 9 - t, t];
  // elimination in the picture: the second line turns about the crossing point (2, 3), then the first
  const PX = 290, PY = 290, s1 = `(2*${upTo(5)}/5)`, dl = (x, y) => [`${PX}+(${x})*185/sqrt((${x})^2+(${y})^2)`, `${PY}-(${y})*185/sqrt((${x})^2+(${y})^2)`, `${PX}-(${x})*185/sqrt((${x})^2+(${y})^2)`, `${PY}+(${y})*185/sqrt((${x})^2+(${y})^2)`];
  const turn = (x, y, col, at, until) => { const [x1, y1, x2, y2] = dl(x, y); return { t: 'line', x1, y1, x2, y2, col, w: 4, at, until, dur: .05 }; };
  const r1 = `(1-${upTo(2.6)}/2.6)`;
  const M = (rows, x, y, at, s, hl) => ({ t: 'mat', M: rows, x, y, s: s || 38, at, hl });
  const bar = (x, y, h, at) => ({ t: 'line', x1: x, y1: y - 4, x2: x, y2: y + h + 4, col: 'dim', w: 1.8, at });
  const aug = (rows, x, y, at, s, hl, step) => { const n = rows[0].length, cw = (s || 38) * 1.55, a = M(rows, x, y, at, s, hl), b = bar(x + 6 + (n - 1) * cw, y, (s || 38) * rows.length, at); if (step != null) { a.step = b.step = step; } return [a, b]; };
  const P3 = (x, planes, at) => ({ t: 'space3', x, y: 290, u: 66, R: 1.55, pit: .42, yaw: -.5, spin: .16, axes: false, floor: false, planes, at });
  const SP = (o, step) => Object.assign({ t: 'space3', x: 760, y: 330, u: 68, R: 2, pit: .3, yaw: -1.1, spin: 0 }, o, step == null ? {} : { step });   // the same camera for every step
  const COL3 = ['green', 'rose', 'blue'], N3 = [[1, 0, 0], [-.5, .866, 0], [-.5, -.866, 0]];

  BVL.add('linalg-t1', {
    title: 'Vectors and systems of equations',
    intro: 'A scanner only tells you totals. How do you get back what is inside? Arrows, lines that turn, a staircase of pivots, and the reason four equations in four unknowns can still not be enough.',
    chapters: [
      { t: 'Seeing inside without cutting', sub: 'Four unknowns, four clues', s: [
        fx('What is in the four squares?',
          "A hospital scanner can't see inside you. All it can do is fire a beam through, and get back a total. Here's a tiny patient: four squares, each hiding a number. A beam across the top says five. Across the bottom, nine. Down the left, six, and down the right, eight. Four unknowns, and four clues. So you can work it out, can't you? Try it. This fits. And so does this. And this. So what went wrong?",
          [T(600, 190, 'four unknowns', 6, 'ink', 26), T(600, 240, 'four equations', 6.4, 'ink', 26), T(600, 320, 'one answer?', 7, 'gold', 28)],
          (g, q) => { const { on, at } = q, v = at(11) > 0 ? fill(4) : at(10) > 0 ? fill(6) : at(9) > 0 ? fill(7) : [null, null, null, null]; scan(g, q, v, [on(3), on(4), on(5), on(5.5)]); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Combine arrows, and say what they can reach', 'See one system as lines, and as arrows', 'Solve any system by elimination', 'Tell none, one and infinitely many apart', 'Write down every solution, and fix that scanner'],
          n: "Real scanners face millions of these equations. So we want a method that never gets lost, and that tells you when the clues aren't enough." },
      ] },

      { t: 'Two moves make everything', sub: 'Adding and stretching arrows', s: [
        { k: 'draw', h: 'Add, and stretch',
          n: "Start with an arrow: two across and one up. Here's another: one back and one up. What can you do with arrows? You can add them: walk one, then the other. Or go the other way round. You end at the same place. And you can stretch them: twice as long, or half, or backwards. That's all there is. Do both, and you've made a linear combination.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 108, ox: 250, oy: 430, grid: false, vecs: [{ v: [2, 1], lab: 'u', col: 'green', at: 0 }, { v: [-1, 1], lab: 'v', col: 'rose', at: 1, side: -1 }, { v: [-1, 1], from: [2, 1], dash: true, col: 'rose', at: 3 }, { v: [2, 1], from: [-1, 1], dash: true, col: 'green', at: 4 }, { v: [1, 2], lab: 'u + v', col: 'gold', at: 5, lx: 8 }], at: 0 },
            { t: 'arrow', x1: 730, y1: 465, x2: '730+76*(0.6+1.4*cos(0.9*t))', y2: '465-38*(0.6+1.4*cos(0.9*t))', col: 'green', w: 5, at: 6 },
            { t: 'circle', x: 730, y: 465, r: 5, fill: 'ink', at: 6 },
            T(620, 150, '$\\mathbf u = \\begin{pmatrix}2\\\\1\\end{pmatrix}$', 0.5, 'green', 21), T(770, 150, '$\\mathbf v = \\begin{pmatrix}-1\\\\1\\end{pmatrix}$', 1.5, 'rose', 21),
            T(620, 250, '$\\mathbf u+\\mathbf v = \\begin{pmatrix}1\\\\2\\end{pmatrix}$', 5.3, 'gold', 21), T(620, 335, '$a\\,\\mathbf u+b\\,\\mathbf v$', 8, 'lime', 27), { t: 'hl', x: 605, y: 308, w: 186, h: 56, at: 8.3 } ] },
        { k: 'draw', h: 'Graph paper made of two arrows',
          n: "Can you reach the point one, five with those two? Here's a nice way to see it. Take ordinary graph paper, and pull it until its two basic arrows sit on u and v. Now every crossing is so many u's and so many v's. Count along to the target. Two of u, and three of v. And there's a crossing like that under every point of the plane, and only one. So two arrows reach everywhere, each place in exactly one way.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 54, ox: 270, oy: 440, basis: 'bare', seq: [{ m: [2, -1, 1, 1], at: 2, dur: 2.8 }], vecs: [{ v: [1, 5], dot: 8, stay: true, col: 'gold', at: 0 }, { v: [2, 0], col: 'green', w: 6, at: 5 }, { v: [0, 3], from: [2, 0], col: 'rose', w: 6, at: 5.5 }], at: 0 },
            T(346, 146, '$(1, 5)$', 0, 'gold', 21), T(620, 180, 'green: $\\mathbf u$', 3, 'green', 22), T(780, 180, 'red: $\\mathbf v$', 3, 'rose', 22), T(620, 260, '$2\\,\\mathbf u+3\\,\\mathbf v = \\begin{pmatrix}1\\\\5\\end{pmatrix}$', 5, 'gold', 23), T(620, 360, 'every point: one way', 7, 'lime', 22) ] },
        { k: 'draw', h: 'When the paper collapses',
          n: "Unless. Swing v round, until it lines up with u. Watch the paper. It folds up onto a single line. Now you can use as much of each as you like, and you'll never leave it. What you can reach is called the span. Two arrows span the whole plane, or just a line. And the span always has zero in it, because you can always use none of either.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 54, ox: 310, oy: 330, m0: [2, -1, 1, 1], basis: 'bare', seq: [{ m: [2, -1, 1, -.5], at: 1, dur: 3.4 }], vecs: [{ v: [1, 3], dot: 8, stay: true, col: 'gold', at: 4 }], at: 0 },
            T(620, 170, 'same line:', 3, 'dim', 20), T(620, 215, '$\\mathbf v = -\\tfrac12\\mathbf u$', 3, 'rose', 24), T(620, 290, 'gold point: out of reach', 4.5, 'gold', 20), T(620, 355, 'span: all you can reach', 5, 'lime', 21), T(620, 405, 'here, one line', 6, 'lime', 21) ] },
        { k: 'calc', h: 'Is it in the span?', q: 'Is $(5, 4, 7)$ a combination of $\\mathbf u = (1, 2, 1)$ and $\\mathbf v = (1, -1, 2)$? What about $(5, 4, 8)$?',
          qn: 'Is five, four, seven a combination of these two vectors? And what about five, four, eight?',
          fig: [SP({ planes: [{ n: [5, -1, -3], d: 0, col: 'lime' }], vecs: [{ v: [1, 2, 1].map(x => x / 3.6), lab: 'u', lx: 2, ly: 17, col: 'green' }, { v: [1, -1, 2].map(x => x / 3.6), lab: 'v', col: 'rose' }] }), SP({ axes: false, floor: false, vecs: [{ v: [3, 6, 3].map(x => x / 3.6), lab: '3u', col: 'green', w: 2.6 }, { v: [2, -2, 4].map(x => x / 3.6), from: [3, 6, 3].map(x => x / 3.6), dash: true, col: 'rose' }] }, 1), SP({ axes: false, floor: false, dots: [{ p: [5, 4, 7].map(x => x / 3.6), lab: '5, 4, 7', col: 'gold' }] }, 2), SP({ axes: false, floor: false, dots: [{ p: [5, 4, 8.6].map(x => x / 3.6), col: 'red' }] }, 3)],
          steps: [
            { s: '$a+b = 5$, $\\;2a-b = 4$, $\\;a+2b = 7$', why: 'one equation for each entry', n: 'Compare the entries one at a time. That gives three equations, and only two unknowns.' },
            { s: 'Add the first two: $3a = 9$, so $a = 3$, $b = 2$', why: 'two equations fix the two weights', n: 'Add the first two, and b drops out. a is three, so b is two.' },
            { s: 'Third: $3+2(2) = 7$. Yes', why: 'the one you have not used yet', n: "Now test the one you haven't used. Three plus four is seven. So yes." },
            { s: '$(5, 4, 8)$: $\\;3+4 \\ne 8$. No', why: 'it is off the plane', n: 'And for eight, it fails. These two arrows only reach a plane inside space, and that point is just off it. Skip this check, and you would say yes to both.' } ] },
        { k: 'q', q: 'What do $(3, -6)$ and $(-1, 2)$ span?', qn: 'What do three, minus six, and minus one, two, span?',
          o: ['The whole plane', 'The line $y = 2x$', 'The line $y = -2x$', 'Only those two points'], c: 2, a: 'The line $y = -2x$',
          w: ['$(3, -6) = -3\\,(-1, 2)$: the same line, in opposite directions', 'Two different vectors are not always two different directions', '$y = 2x$ loses the sign'],
          an: "The line y equals minus two x. One is minus three times the other, so they lie along the same line. They look different, but different isn't enough. They need different directions." },
      ] },

      { t: 'One system, two pictures', sub: 'Read across, or read down', s: [
        { k: 'draw', h: 'Lines, or arrows',
          n: "Look at what we just solved. Two x minus y is one, and x plus y is five. Read across, and each equation is a line. They cross at two, three. Now read down instead. The x's make one arrow, the y's make another, and you want to land on one, five. Use two of the first, and three of the second. Same numbers, two pictures. The lines show you where it goes wrong. The arrows still work when there are a hundred unknowns.",
          items: [
            T(480, 128, '$2x-y = 1, \\qquad x+y = 5$', 1, 'ink', 24, 'c'),
            { t: 'graph', x: 90, y: 175, w: 320, h: 290, xr: [-1, 6], yr: [-1, 6], xt: [2, 4], yt: [3], fns: [{ f: '2*x-1', col: 'green', a: 0, b: 3.5 }, { f: '5-x', col: 'rose', a: -1, b: 6 }], at: 2 }, T(250, 505, 'across: two lines', 2, 'dim', 20, 'c'),
            { t: 'circle', x: 227.1, y: 299.3, r: 8, fill: 'lime', col: 'lime', at: 3 }, T(246, 297, '$(2, 3)$', 3, 'lime', 20),
            { t: 'plane', x: 530, y: 165, w: 380, h: 315, u: 42, ox: 680, oy: 445, grid: false, vecs: [{ v: [2, 1], col: 'green', at: 5, w: 5 }, { v: [-1, 1], col: 'rose', at: 5.4, w: 5 }, { v: [4, 2], col: 'green', at: 6, w: 3 }, { v: [-3, 3], from: [4, 2], col: 'rose', at: 6.4, w: 3 }, { v: [1, 5], dot: 8, col: 'gold', at: 5.8 }], at: 4 }, T(720, 505, 'down: two arrows', 4, 'dim', 20, 'c'), T(706, 232, '$(1, 5)$', 5.8, 'gold', 20, 'r'), T(842, 464, '$2$ of these', 6.2, 'green', 18, 'c'), T(850, 275, '$3$ of these', 6.6, 'rose', 18, 'c') ] },
        { k: 'draw', h: 'Three unknowns: three planes',
          n: "With three unknowns, each equation is a flat sheet in space. Usually, three sheets meet at a single point, like two walls and the floor. But they can also all share one line, like the pages of a book. Then the whole line solves it. Or they make a tent. Every two of them meet, but no point's on all three. So that's no solution at all, even though nothing's parallel.",
          items: [
            P3(175, [[[1, .25, .2], .1], [[-.2, 1, .1], 0], [[.1, -.15, 1], -.1]].map(([n, d], i) => ({ n, d, col: COL3[i], op: .26 })), 1), P3(480, [[1, 0, 0], [.5, .866, 0], [-.5, .866, 0]].map((n, i) => ({ n, d: 0, col: COL3[i], op: .26 })), 2), P3(785, N3.map((n, i) => ({ n, d: .62, col: COL3[i], op: .26 })), 4),
            T(175, 470, 'one point', 1.5, 'lime', 23, 'c'), T(480, 470, 'a whole line', 3, 'lime', 23, 'c'), T(785, 470, 'nothing', 6, 'lime', 23, 'c') ] },
      ] },

      { t: 'Elimination', sub: 'Three moves that change nothing', s: [
        { k: 'draw', h: 'Turn a line without losing the answer',
          n: "Here's the trick that solves everything. Two lines cross somewhere. Take two lots of the first equation away from the second. That's a new equation, so it's a new line. But watch how it moves. It turns about the crossing point, because that point still satisfies both. Stop when x has gone. The line lies flat, and it just says y is three. Now use that to clear y from the other one. It stands up straight: x is two. So you've tidied up the lines, and never touched the answer.",
          items: [
            { t: 'line', x1: 60, y1: 458, x2: 560, y2: 458, col: 'dim', w: 1.6, at: 0 }, { t: 'line', x1: 178, y1: 510, x2: 178, y2: 110, col: 'dim', w: 1.6, at: 0 }, T(562, 440, '$x$', 0, 'dim', 18), T(160, 120, '$y$', 0, 'dim', 18),
            turn('1', '-1', 'rose', 1, 8.4), turn('1', '2', 'green', 1, 4), turn(`1+${s1}`, `2-${s1}`, 'green', 4), turn(r1, '-1', 'rose', 8.4), { t: 'circle', x: PX, y: PY, r: 9, fill: 'lime', col: 'lime', at: 1.2 },
            T(620, 150, '$x+y = 5$', 1, 'rose', 23), T(620, 195, '$2x-y = 1$', 1, 'green', 23), T(620, 265, '$R_2 \\to R_2-2R_1$', 2, 'gold', 22), T(620, 312, '$-3y = -9$: $\\;y = 3$', 7, 'green', 23), T(620, 382, '$R_1 \\to R_1-y$', 8, 'gold', 22), T(620, 429, '$x = 2$', 9, 'rose', 23) ] },
        { k: 'def', term: 'The three row moves',
          text: 'Swap two rows. Multiply a row by a number that is not zero. Add a multiple of one row to another. Each can be undone by a move of the same kind, so no solution is lost and none is gained.',
          n: "There are only three moves you need. Swap two rows. Multiply a row by something that isn't zero. Or add a multiple of one row to another. Why is it safe? Because each one can be undone, by another move of the same kind. So no solution gets lost, and none sneaks in." },
        { k: 'calc', h: 'Three equations, no cleverness', q: 'Solve $x+y+z = 2$, $\\;2x+3y+z = 2$, $\\;x-y+2z = 5$.',
          qn: 'Solve the three equations on the board.',
          fig: [...aug([[1, 1, 1, 2], [2, 3, 1, 2], [1, -1, 2, 5]], 640, 110, 0, 32, [[0, 0]], 0), ...aug([[1, 1, 1, 2], [0, 1, -1, -2], [0, -2, 1, 3]], 640, 250, 0, 32, [[1, 1]], 1), ...aug([[1, 1, 1, 2], [0, 1, -1, -2], [0, 0, -1, -1]], 640, 390, 0, 32, [[2, 2]], 2)],
          steps: [
            { s: 'Keep only the numbers', why: 'the letters do no work, only their places do', n: "Drop the letters, and keep the numbers in their places. The first one you'll clear with is called the pivot. Here it's the top left one." },
            { s: '$R_2-2R_1$ and $R_3-R_1$', why: 'clear everything below the first pivot', n: 'Clear everything below it. Take two lots of row one from row two, and one lot from row three.' },
            { s: '$R_3+2R_2$', why: 'clear below the second pivot', n: 'Then move one step right and one step down. The next pivot clears below itself. Now look at the zeros: a staircase.' },
            { s: '$z = 1$, $\\;y = -1$, $\\;x = 2$', why: 'read it from the bottom up', n: 'Read it from the bottom. z is one. Then y minus one is minus two, so y is minus one. And x has to be two.' },
            { s: 'Check: $2-(-1)+2(1) = 5$', why: 'in an original equation', n: 'Check it in one of the original equations. Two, plus one, plus two. Five.' } ] },
        { k: 'q', q: 'Elimination takes about $\\tfrac13n^3$ multiplications. With $10$ times as many unknowns, it takes', qn: 'Elimination takes about a third of n cubed multiplications. What happens with ten times as many unknowns?',
          o: ['$10$ times as long', '$30$ times as long', '$100$ times as long', '$1000$ times as long'], c: 3, a: '$10^3 = 1000$ times as long',
          w: ['$n$ columns to clear, and each one changes about $n\\times n$ numbers', '$1000$ unknowns: about $330$ million multiplications. A phone does that in under a second', '$30$ multiplies by $3$ instead of cubing'],
          an: "A thousand times. There are n columns to clear, and each one means changing about n by n numbers. It sounds bad, but a thousand unknowns is only three hundred and thirty million multiplications. That's under a second on a phone." },
      ] },

      { t: 'None, one, or endless', sub: 'And never exactly two', s: [
        { k: 'draw', h: 'What the last row tells you',
          n: "Three things can happen. Two lines cross once, and every unknown gets its pivot. Or they're parallel. Then elimination leaves you with nothing equals one. That's impossible, so there's no solution. Or it was the same line all along. Now you get nothing equals nothing. That's true, and no use at all. One clue was a copy, so a whole line of answers survives.",
          items: [
            ...[[175, 1], [480, 2], [785, 5]].map(([x, at]) => ({ t: 'rect', x: x - 125, y: 120, w: 250, h: 215, col: 'dim', at })),
            { t: 'line', x1: 75, y1: 305, x2: 280, y2: 150, col: 'green', w: 4, at: 1 }, { t: 'line', x1: 75, y1: 165, x2: 280, y2: 285, col: 'rose', w: 4, at: 1 }, { t: 'circle', x: 183.5, y: 223.5, r: 8, fill: 'lime', col: 'lime', at: 1.4 },
            { t: 'line', x1: 385, y1: 270, x2: 575, y2: 145, col: 'green', w: 4, at: 2 }, { t: 'line', x1: 385, y1: 320, x2: 575, y2: 195, col: 'rose', w: 4, at: 2 },
            { t: 'line', x1: 690, y1: 295, x2: 880, y2: 165, col: 'green', w: 9, at: 5 }, { t: 'line', x1: 690, y1: '295-60/(1+2*t^2)', x2: 880, y2: '165-60/(1+2*t^2)', col: 'rose', w: 3.4, at: 5, dur: 0.1 },
            ...aug([[1, 1, 5], [0, 1, 3]], 95, 360, 1.3, 32), ...aug([[1, 1, 2], [0, 0, 1]], 400, 360, 3, 32, [[1, 2]]), ...aug([[1, 1, 2], [0, 0, 0]], 705, 360, 6, 32, [[1, null]]),
            T(175, 470, 'one solution', 1.6, 'lime', 22, 'c'), T(480, 470, '$0 = 1$: none', 4, 'lime', 22, 'c'), T(785, 470, '$0 = 0$: endless', 8, 'lime', 22, 'c') ] },
        { k: 'tip', warn: true, h: 'A row of zeros', wrong: 'The last row is all zeros, so there is no solution',
          p: '$0 = 0$ is harmless: that equation was a copy. Only $0 = c$ with $c \\ne 0$ kills the system.',
          n: "People see a row of zeros, and write no solution. No. Nothing equals nothing is harmless: it means one clue repeated the others. Only nothing equals something kills it.", strikeAt: 1 },
        { k: 'q', q: 'A linear system has the solutions $(1, 2, 3)$ and $(3, 2, 1)$. How many solutions does it have?', qn: 'A linear system has the solutions one, two, three, and three, two, one. How many solutions does it have?',
          o: ['Exactly two', 'At least three, but not endlessly many', 'Infinitely many', 'None: two answers contradict each other'], c: 2, a: 'Infinitely many: the whole line through both',
          w: ['If two points lie on a flat sheet, so does the line through them', 'Halfway: $(2, 2, 2)$ works as well', 'So exactly two can never happen'],
          an: "Infinitely many. Each equation is a flat sheet. If two points are on a flat sheet, so is the whole line through them. Halfway along, two, two, two works as well. So exactly two can never happen." },
        { k: 'q', q: 'For which $k$ does $\\;x-3y = 2$, $\\;2x+ky = 5\\;$ have no solution?', qn: 'For which k does this system have no solution?',
          o: ['$k = -6$', '$k = 6$', '$k = -3$', 'None: it always has one'], c: 0, a: '$k = -6$',
          w: ['$R_2-2R_1$: $\\;(k+6)\\,y = 1$', 'At $k = -6$ that says $0 = 1$. Any other $k$ gives one solution', '$k = 6$ drops the minus sign'],
          an: 'Minus six. Take two of the first row from the second, and you get k plus six, times y, equals one. At minus six, that says nothing equals one. Every other k gives exactly one answer.' },
      ] },

      { t: 'The unknown nobody pinned down', sub: 'Pivots, rank and free unknowns', s: [
        fx('Back to the scanner',
          "So let's put the scanner through it. Here are its four clues as rows, with the totals at the end. Clear below each pivot, and this is where you get to. Three pivots, and a row of nothing. So one of our four clues was a copy. Which one? Think about it. The two rows add up to fourteen, so the two columns had to add up to fourteen as well. The last beam told you nothing new.",
          [...['a', 'b', 'c', 'd'].map((v, j) => T(606 + (j + .5) * 51.15, 126, `$${v}$`, 1, 'dim', 20, 'c')), ...aug([[1, 1, 0, 0, 5], [0, 0, 1, 1, 9], [1, 0, 1, 0, 6], [0, 1, 0, 1, 8]], 600, 150, 1, 33), ...aug([[1, 1, 0, 0, 5], [0, 1, 0, 1, 8], [0, 0, 1, 1, 9], [0, 0, 0, 0, 0]], 600, 345, 2, 33, [[0, 0], [1, 1], [2, 2]]), T(735, 505, 'three pivots: rank $3$', 3, 'gold', 21, 'c')],
          (g, q) => { const { on, at } = q; scan(g, q, ['a', 'b', 'c', 'd'], [1, 1, 1, at(8) > 0 ? .2 + .8 * (.5 + .5 * Math.cos(3 * at(8))) : 1]); }),
        { k: 'def', term: 'Rank, and free unknowns',
          text: 'The rank is the number of pivots. An unknown whose column has no pivot is free: choose it, and the others follow. Free unknowns $=$ unknowns $-$ rank. However you do the moves, the pivots land in the same places.',
          n: "The number of pivots is called the rank. It counts the clues that really say something. Any column without a pivot gives you a free unknown. You choose it, and everything else follows. So: unknowns, minus rank, is how much freedom is left. And it doesn't matter who does the moves. The pivots always land in the same places." },
        { k: 'calc', h: 'Every answer at once', q: 'From $a+b = 5$, $\\;b+d = 8$, $\\;c+d = 9$, write down every solution.',
          qn: 'From the three clues that are left, write down every solution.',
          steps: [
            { s: '$d$ has no pivot, so $d = t$', why: 'free: it can be anything', n: 'Column four has no pivot, so d is free. Call it t.' },
            { s: '$c = 9-t$, $\\;b = 8-t$, $\\;a = 5-b = t-3$', why: 'the pivot unknowns follow, from the bottom up', n: 'Then c is nine minus t, and b is eight minus t. And a is five minus b, which is t minus three.' },
            { s: '$\\begin{pmatrix}a\\\\b\\\\c\\\\d\\end{pmatrix} = \\begin{pmatrix}-3\\\\8\\\\9\\\\0\\end{pmatrix}+t\\begin{pmatrix}1\\\\-1\\\\-1\\\\1\\end{pmatrix}$', why: 'constants in one column, the $t$ parts in another', n: 'Split it up: the constants in one column, and the t parts in another. One fixed vector, plus any multiple of another. Every answer there is, on one line.' } ] },
        fx('The pattern the beams cannot see',
          "Look at that second vector. Plus one, minus one, minus one, plus one. Add it to the squares. Every row total stays the same. So does every column. You could do it again and again, and the scanner would never know. In the equations, it's a solution when all the totals are zero. So here's the shape of every answer: one solution, plus everything the beams can't see.",
          [T(600, 170, '$\\mathbf x = \\mathbf p+t\\,\\mathbf h$', 7, 'lime', 30), { t: 'hl', x: 582, y: 138, w: 262, h: 64, at: 7.4 }, T(600, 250, '$\\mathbf p$: one solution', 7.3, 'ink', 22), T(600, 300, '$\\mathbf h$: all totals zero', 6, 'ink', 22)],
          (g, q) => { const { on, at, say, C } = q, seqn = [7, 8, 7, 6, 5, 4, 5, 6], k = at(2) > 0 ? Math.floor(at(2) / 1.5) % 8 : 0, n = at(2) > 0 ? at(2) % 1.5 : 9, up = at(2) > 0 ? seqn[k] - seqn[(k + 7) % 8] : 0; scan(g, q, fill(at(2) > 0 ? seqn[(k + 1) % 8] : 7), [1, 1, 1, 1], { tint: on(1) }); if (on(1) > 0) ['+1', '−1', '−1', '+1'].forEach((s, i) => say(s, X0 + (i % 2) * S + S - 26, Y0 + (i >> 1) * S + 24, i === 0 || i === 3 ? C.green : C.rose, 21)); }),
        { k: 'draw', h: 'The same thing as a picture',
          n: "You can see it with one equation: x plus two y is four. Make the total zero instead, and you get a line through the origin. That's the span of one arrow. Now pick any one answer, and slide the line out to it. And there's your full set of solutions. It's always like that: a point, a line, or something flat, moved away from zero.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 420, u: 62, ox: 300, oy: 340, grid: false, vecs: [{ v: [-2, 1], lab: 'h', col: 'rose', at: 2 }, { v: [2, 1], lab: 'p', col: 'gold', at: 3, side: -1 }], at: 0 },
            { t: 'line', x1: 52, y1: 216, x2: 548, y2: 464, col: 'rose', w: 3, dash: [8, 7], at: 1 },
            { t: 'line', x1: `52+(40)*${upTo(2.4)}/2.4`, y1: `216-104*${upTo(2.4)}/2.4`, x2: `548+(40)*${upTo(2.4)}/2.4`, y2: `464-104*${upTo(2.4)}/2.4`, col: 'lime', w: 4.4, at: 3.5, dur: .05 },
            T(620, 170, '$x+2y = 0$', 1, 'rose', 23), T(620, 225, '$x+2y = 4$', 4, 'lime', 23), T(620, 310, '$\\begin{pmatrix}x\\\\y\\end{pmatrix} = \\begin{pmatrix}2\\\\1\\end{pmatrix}+t\\begin{pmatrix}-2\\\\1\\end{pmatrix}$', 4.4, 'ink', 22) ] },
        { k: 'q', q: 'A system has $3$ equations and $5$ unknowns, and its rank is $3$. For any right-hand side, it has', qn: 'A system has three equations and five unknowns, and its rank is three. Whatever the right-hand side, how many solutions are there?',
          o: ['None', 'Exactly one', 'Infinitely many', 'None or infinitely many, it depends'], c: 2, a: 'Infinitely many: $5-3 = 2$ free unknowns',
          w: ['A pivot in every row: no row can turn into $0 = c$, so there is always a solution', 'Two columns have no pivot, so there is always freedom', '"It depends" is right when the rank is less than the number of rows'],
          an: "Infinitely many. Every row has a pivot, so no row can ever say nothing equals one. There's always an answer. And five minus three leaves two free unknowns, so there are endlessly many." },
      ] },

      { t: 'Fix the scanner', sub: 'One more beam', s: [
        fx('A beam the pattern cannot hide from',
          "So how do we fix the scanner? Not with another row, or another column. The pattern hides from all of those. We need a beam that notices it. Fire one corner to corner, and the pattern adds two, not zero. Say the beam gives eleven. Then t minus three, plus t, is eleven. So t is seven. And there it is: four, one, two, seven. That's why a real scanner goes all the way round you.",
          [T(600, 190, '$a+d = 11$', 5, 'lime', 26), T(600, 245, '$(t-3)+t = 11$', 6, 'ink', 25), T(600, 300, '$t = 7$', 7, 'gold', 28), T(600, 375, 'rank $4$: nothing free', 8, 'lime', 22)],
          (g, q) => { const { on, at } = q; scan(g, q, at(8) > 0 ? fill(7) : at(6) > 0 ? ['t − 3', '8 − t', '9 − t', 't'] : ['a', 'b', 'c', 'd'], [1, 1, 1, 1, on(4, 1.2)], { tint: on(2) * (1 - on(8)) }); }),
        { k: 'tip', oly: true, h: 'Lights Out',
          p: 'A $5\\times5$ board of lamps. Pressing one flips it and its neighbours. Turn them all off. Pressing twice does nothing, so count with $1+1 = 0$: $25$ equations, $25$ unknowns, rank $23$. Two free unknowns: $2^2 = 4$ answers, or none.',
          n: "There's a puzzle called Lights Out. Press a lamp, and it flips itself and its neighbours. Turn them all off. Pressing twice does nothing, so here one plus one is zero. And elimination still works! Twenty five unknowns, rank twenty three. So two are free, and each is nought or one. Every board you can solve has exactly four answers." },
        { k: 'xq', ctx: '$x+y+z = 1$, $\\quad x+2y+3z = 4$, $\\quad 2x+3y+kz = c$.', ctxn: 'Three equations are on the board, with two letters, k and c, left open.',
          parts: [
            { q: 'Use row moves to show that $(k-4)\\,z = c-5$.', qn: 'Use row moves to show that k minus four, times z, equals c minus five.', m: 3,
              a: ['M1 $R_2-R_1$: $\\;y+2z = 3$', 'M1 $R_3-2R_1$: $\\;y+(k-2)z = c-2$', 'A1 subtract: $(k-4)z = c-5$'],
              an: 'Clear the first column, then the second. Write each move beside its row. Even if the arithmetic slips, the moves earn marks.' },
            { q: 'For which $k$ is there exactly one solution?', qn: 'For which k is there exactly one solution?', m: 1, a: ['B1 every $k \\ne 4$, whatever $c$ is'],
              an: 'Any k except four. Then you can divide, and the third pivot is there.' },
            { q: 'What happens when $k = 4$?', qn: 'What happens when k is four?', m: 2, a: ['B1 $c \\ne 5$: $\\;0 = c-5$, so none', 'B1 $c = 5$: $\\;0 = 0$, infinitely many'],
              an: 'Now it depends on c. If c is not five, the row is impossible. If c is five, the row is a copy, and there are endlessly many.' },
            { q: 'Solve it fully for $k = 4$, $c = 5$.', qn: 'Solve it fully, when k is four and c is five.', m: 2, a: ['M1 $z = t$, so $y = 3-2t$', 'A1 $(x, y, z) = (-2, 3, 0)+t\\,(1, -2, 1)$'], w: 'Put $t = 0$ back in: $-2+3+0 = 1$ and $-2+6+0 = 4$.',
              an: 'Let z be t. Then y is three minus two t, and x comes out as t minus two. To check, put t equal to zero back into the equations.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Two moves, add and stretch. The span is all you can reach', 'Across: lines and planes. Down: arrows', 'Clear below each pivot, then read upwards', '$0 = c$: none. $0 = 0$: one clue was a copy', 'Free unknowns $=$ unknowns $-$ rank', 'Every solution $=$ one solution $+$ all those with totals zero'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Add and stretch: that's all arrows do. Read a system across as lines, or down as arrows. Clear below each pivot, and read it from the bottom. Nothing equals something means stop. Count the pivots, and you know how much is still free. And every answer is one answer, plus what your clues can't see. So don't count your equations. Count your pivots." },
      ] },
    ] });
})();
