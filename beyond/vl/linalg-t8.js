// Linear algebra, topic 8 — When a matrix will not diagonalise. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the eigenvector (bottom of a chain) gold, the next one up blue, the one above that rose, results lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const M = (rows, x, y, at, s, hl, cols) => ({ t: 'mat', M: rows, x, y, s: s || 38, at, hl, cols });
  const S = (o, step) => Object.assign(o, { step });
  const box = (g, x, y, w, h, c, a) => { g.save(); g.globalAlpha *= a == null ? 1 : a; g.fillStyle = 'rgba(10,25,20,.75)'; g.fillRect(x - w / 2, y - h / 2, w, h); g.strokeStyle = c; g.lineWidth = 2.6; g.strokeRect(x - w / 2, y - h / 2, w, h); g.restore(); };
  const ch2 = k => k * (k - 1) / 2, f3 = k => ch2(k) * Math.pow(.9, k - 2);
  const fmt = v => v === 0 ? '0' : v < .095 ? v.toFixed(3) : v < 10 ? v.toFixed(2) : v.toFixed(1);
  const PAIRS = [[0, 1], [0, 3], [1, 4], [2, 3], [0, 2], [3, 4], [1, 2], [0, 4], [1, 3], [2, 4]];   // the ten ways to choose two ticks out of five
  const pend = (g, K, x, y, L, a, c) => { const bx = x + L * Math.sin(a), by = y + L * Math.cos(a); g.save(); K.line(g, x, y, bx, by, K.C.dim, 2.6); g.translate(bx, by); g.rotate(-a); g.fillStyle = c; g.fillRect(-24, 0, 48, 7); g.beginPath(); g.arc(0, -35, 10, 0, 7); g.fill(); g.beginPath(); g.moveTo(-9, 0); g.lineTo(-8, -24); g.lineTo(8, -24); g.lineTo(9, 0); g.fill(); g.restore(); };

  BVL.add('linalg-t8', {
    title: 'When a matrix will not diagonalise',
    intro: 'Three boxes that each lose a tenth at every step, and one of them still climbs to 28. The reason is a missing eigenvector. Chains, Jordan blocks, and why a swing pushed in time grows in a straight line.',
    chapters: [
      { t: 'Shrinking, and growing', sub: 'Three boxes that leak', s: [
        fx('Every box loses a tenth, every step',
          "Here are three boxes. At every step, each one loses a tenth. But first, it passes a full copy along to the next. Put one in the first box, and let it run. The rule is this matrix, and its only eigenvalue is nought point nine. So everything should shrink. Look at the third box. Five. Ten. Twenty. Twenty eight, before it finally turns round. So what did the eigenvalue leave out?",
          [T(640, 200, 'the rule:', 4, 'dim', 20), M([['0.9', 1, 0], [0, '0.9', 1], [0, 0, '0.9']], 640, 225, 4, 46, [[0, 0], [1, 1], [2, 2]]), T(640, 420, '$\\lambda = 0.9$, three times', 4.5, 'gold', 23)],
          (g, q) => { const { at, on, C, say, arrow } = q, a = at(3.4), kk = [[3.4, 0], [7, 4], [8, 6], [9, 10.5], [10, 19], [11, 24], [12.9, 50]], sg = kk.findIndex((p, i) => i < kk.length - 1 && at(kk[i + 1][0]) < 0), s0 = sg < 0 ? kk.length - 2 : sg, p0 = at(kk[s0][0]), p1 = at(kk[s0 + 1][0]), k = a < 0 ? 0 : Math.floor(mix(kk[s0][1], kk[s0 + 1][1], cl(p0 / Math.max(.01, p0 - p1))) + 1e-6), v = [Math.pow(.9, k), k * Math.pow(.9, k - 1), f3(k)], X = [120, 300, 480], c = [C.rose, C.blue, C.gold], Y = 415;
            X.forEach((x, i) => { const val = at(3) > 0 ? v[i] : 0, h = val / 28.6 * 270, e = on(0, .7); g.save(); g.globalAlpha *= e; g.fillStyle = c[i]; g.globalAlpha *= .85; g.fillRect(x - 42, Y - h, 84, h); g.restore(); box(g, x, Y + 30, 100, 54, c[i], e); g.save(); g.globalAlpha *= e; say(fmt(val), x, Y + 32, C.ink, 25); if (on(1) > 0) say('−10%', x, Y + 78, C.dim, 18); g.restore(); if (i < 2 && on(2) > 0) arrow(g, x + 56, Y + 30, X[i + 1] - 56, Y + 30, C.ink, 3, on(2), 13); });
            if (at(2) > 0) say('copy', 210, Y + 8, C.dim, 18), say('copy', 390, Y + 8, C.dim, 18); if (a > 0) say('step ' + k, 100, 140, C.lime, 30, 'left'); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say exactly when a matrix will not diagonalise', 'Build the chain that replaces a missing eigenvector', 'Find every block from ranks alone', 'Take powers and exponentials of a block', 'Explain resonance with one eigenvalue'],
          n: "The ones above the diagonal did it. You'll see where they come from, and how to predict that twenty eight." },
      ] },

      { t: 'One direction short', sub: 'A repeated eigenvalue is not enough to tell', s: [
        fx('Same eigenvalues, different matrices',
          "Both of these matrices have trace four and determinant four. So both have the eigenvalue two, twice. Now send a gold arrow round, and watch where each matrix puts it. On the left, the green one always lies along the gold. Every direction is an eigenvector. On the right, it swings off. It only lines up here, along one single line. To diagonalise, you need two independent eigenvectors. This matrix has one, and no cleverness will find another.",
          [M([[2, 0], [0, 2]], 60, 110, 0, 32), M([[3, 1], [-1, 1]], 520, 110, 0, 32), T(262, 496, 'every direction works', 4, 'lime', 21, 'c'), T(720, 496, 'one line, and that is all', 6, 'gold', 21, 'c')],
          (g, q) => { const { at, on, C, arrow, line } = q, a = at(2), th = .2 + Math.max(0, a) * .62, r = 52; if (on(0) <= 0) return;
            [[250, 315, [2, 0, 0, 2]], [720, 315, [3, 1, -1, 1]]].forEach(([cx, cy, m], i) => { const P = z => { const x = Math.cos(z), y = Math.sin(z); return [m[0] * x + m[1] * y, m[2] * x + m[3] * y]; };
              line(g, cx - 185, cy, cx + 185, cy, 'rgba(228,238,178,.25)', 1.4); line(g, cx, cy - 165, cx, cy + 165, 'rgba(228,238,178,.25)', 1.4);
              if (i && on(6) > 0) { g.save(); g.globalAlpha *= on(6); line(g, cx - 125, cy - 125, cx + 125, cy + 125, C.gold, 3, [9, 8]); g.restore(); }
              if (a < 0) return; g.strokeStyle = 'rgba(159,224,182,.45)'; g.lineWidth = 2; g.beginPath(); for (let j = 0; j <= 100; j++) { const p = P(.2 + Math.min(th - .2, 2 * PI) * j / 100); j ? g.lineTo(cx + r * p[0], cy - r * p[1]) : g.moveTo(cx + r * p[0], cy - r * p[1]); } g.stroke();
              const p = P(th); arrow(g, cx, cy, cx + r * p[0], cy - r * p[1], C.green, 5, 1, 15); arrow(g, cx, cy, cx + r * 1.02 * Math.cos(th), cy - r * 1.02 * Math.sin(th), C.gold, 5, 1, 14); }); }),
        fx('Where did the other one go?',
          "So where did the second one go? Start with a healthy matrix. Its eigenvalues are three and one, with two clear directions. Now turn this corner number down towards zero. The eigenvalues slide together. But watch the directions. They close up too, like a pair of scissors. At zero, both have met: one number, and one line. That's what a defective matrix is. Two eigenvectors that ran into each other.",
          [T(640, 420, 'directions: $(1, \\pm\\sqrt{\\varepsilon}\\,)$', 5, 'ink', 22), T(640, 465, 'eigenvalues: $2\\pm\\sqrt{\\varepsilon}$', 5.4, 'ink', 22)],
          (g, q) => { const { at, on, C, line, arrow, dot, say } = q, e = Math.pow(1 - ease(at(3) / 9), 2), s = Math.sqrt(e), cx = 300, cy = 310, R = 190; if (on(1) <= 0) return; g.save(); g.globalAlpha *= on(1);
            line(g, cx - 220, cy, cx + 220, cy, 'rgba(228,238,178,.25)', 1.4); line(g, cx, cy - 190, cx, cy + 190, 'rgba(228,238,178,.25)', 1.4);
            [[1, C.gold], [-1, C.violet]].forEach(([sg, c]) => { const n = Math.hypot(1, s), dx = R / n, dy = sg * s * R / n; line(g, cx - dx, cy + dy, cx + dx, cy - dy, c, 2, [8, 8]); arrow(g, cx, cy, cx + dx * .8, cy - dy * .8, c, sg > 0 ? 9 : 4, 1, sg > 0 ? 22 : 13); });
            LA.matrix(g, [[2, 1], [e < .0005 ? 0 : e.toFixed(2), 2]], 680, 130, 50, null, (i, j) => i === 1 && j === 0 ? 'rose' : 0);
            const X = v => 640 + (v - .6) * 105; line(g, X(.6), 325, X(3.4), 325, C.axis, 2); [1, 2, 3].forEach(v => { line(g, X(v), 319, X(v), 331, C.axis, 2); say(String(v), X(v), 352, C.dim, 18); }); dot(g, X(2 - s), 325, 9, C.violet); dot(g, X(2 + s), 325, 9, C.gold); say('eigenvalues', X(2), 285, C.dim, 18); g.restore(); }),
        { k: 'q', q: 'A $5\\times5$ matrix $A$ has one eigenvalue, $7$, and $A-7I$ has rank $2$. How many independent eigenvectors does it have?', qn: 'A five by five matrix has one eigenvalue, seven, and A minus seven I has rank two. How many independent eigenvectors does it have?',
          o: ['One', 'Two', 'Three', 'Five'], c: 2, a: 'Three: $5-2 = 3$',
          w: ['Eigenvectors for $7$ are what $A-7I$ sends to zero', 'That space has dimension $n-\\text{rank} = 5-2 = 3$', 'Two is the rank itself. Five is the algebraic multiplicity, what you would need to diagonalise'],
          an: "Three. Eigenvectors are what A minus seven I sends to zero, and that space has dimension five minus the rank. Two is the rank itself. Five is how many you'd need, so this one falls two short." },
        { k: 'tip', warn: true, h: 'Repeated is not the same as defective', wrong: 'The eigenvalue is repeated, so $A$ cannot be diagonalised',
          p: '$2I$ repeats its eigenvalue, and it is already diagonal. Always count: $n-\\operatorname{rank}(A-\\lambda I)$ against the multiplicity.',
          n: "A common mistake. People see a repeated eigenvalue, and write: not diagonalisable. But two I repeats its eigenvalue, and it's diagonal already. You have to count the eigenvectors.", strikeAt: 2 },
      ] },

      { t: 'The next best thing', sub: 'Chains', s: [
        { k: 'draw', h: 'What dies in two goes',
          n: "Take the two off the diagonal, and call what's left N. Eigenvectors are exactly what N sends to zero. Now apply N to the whole plane. It folds flat, on to one line. And which line? The eigenvector's own. So this blue arrow didn't die. It landed on the eigenvector. Apply N again, and now that goes too. Blue isn't an eigenvector. It just takes one step longer to die.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 420, u: 92, ox: 300, oy: 300, seq: [{ m: [1, 1, -1, -1], at: 2, dur: 2.6 }, { m: [0, 0, 0, 0], at: 7, dur: 1.8 }], vecs: [{ v: [1, -1], lab: 'v₁', stay: true, col: 'gold', at: 1, w: 6, side: -1 }, { v: [1, 0], col: 'blue', at: .2, w: 4 }], at: 0 },
            T(408, 282, '$\\mathbf v_2$', 0.3, 'blue', 23),
            T(620, 150, '$N = A-2I$', 0, 'ink', 24), M([[1, 1], [-1, -1]], 630, 180, 0.4, 40), T(620, 310, '$N\\mathbf v_1 = \\mathbf 0$', 1, 'gold', 25), T(620, 365, '$N\\mathbf v_2 = \\mathbf v_1$', 6, 'blue', 25), T(620, 420, '$N^2\\mathbf v_2 = \\mathbf 0$', 7.5, 'lime', 25) ].map(x => x.s === '$\\mathbf v_2$' ? Object.assign(x, { until: 2 }) : x) },
        { k: 'def', term: 'A Jordan chain',
          text: '$\\mathbf v_m \\to \\cdots \\to \\mathbf v_2 \\to \\mathbf v_1 \\to \\mathbf 0$, where each arrow is $N = A-\\lambda I$. Only $\\mathbf v_1$ is an eigenvector. The others are generalised eigenvectors. The vectors of a chain are always independent.',
          n: "That's called a Jordan chain. Each arrow is one multiplication by N, and the last one before zero is the true eigenvector. The ones above it are generalised eigenvectors. They're always independent, so they can stand in for the missing eigenvectors." },
        { k: 'draw', h: 'The one above the diagonal',
          n: "Now use the chain as your axes, and ask what A does. The eigenvector just doubles. So its column is two, nought. What about blue? N sends it to gold. So A sends it to two blues, plus one gold. Its column is one, two. And there it is: a Jordan block. The eigenvalue goes down the diagonal, and that one is the link in the chain. That's as close to diagonal as this matrix gets.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 420, u: 105, ox: 130, oy: 245, grid: false, vecs: [{ v: [1, -1], col: 'gold', at: 0, w: 6 }, { v: [1, 0], lab: 'v₂', col: 'blue', at: 0, w: 6, side: -1, lx: -22 }, { v: [2, -2], col: 'gold', at: 1, w: 3 }, { v: [2, 0], col: 'blue', at: 5, w: 3 }, { v: [1, -1], from: [2, 0], col: 'gold', dash: true, at: 5.4 }, { v: [3, -1], lab: 'Av₂', col: 'lime', at: 5.8, w: 5, side: 1, lx: -6, ly: 14 }], at: 0 },
            T(200, 358, '$\\mathbf v_1$', 0, 'gold', 23, 'r'), T(306, 465, '$A\\mathbf v_1$', 1.2, 'gold', 23, 'r'),
            T(620, 150, '$A\\mathbf v_1 = 2\\mathbf v_1$', 1, 'gold', 24), T(620, 205, '$A\\mathbf v_2 = 2\\mathbf v_2+1\\,\\mathbf v_1$', 5, 'lime', 24), T(605, 335, '$J =$', 2, 'ink', 27), M([[2, null], [0, null]], 690, 287, 2, 48, null, ['gold', 'blue']), M([[null, 1], [null, 2]], 690, 287, 6, 48, null, ['gold', 'lime']), T(620, 440, '$A = PJP^{-1}$', 7, 'ink', 24), T(620, 482, 'columns of $P$: the chain', 7.4, 'dim', 19) ] },
        { k: 'calc', h: 'Build a chain', q: 'Find $P$ and $J$ for $A = \\begin{pmatrix}5&-4\\\\1&1\\end{pmatrix}$.',
          qn: 'Find the Jordan form of this matrix, and the matrix P that gets you there.',
          fig: [S(M([[2, -4], [1, -2]], 690, 130, null, 42), 1), S(T(650, 172, '$N =$', null, 'ink', 24, 'c'), 1), S({ t: 'boxes', list: [{ x: 640, y: 320, w: 110, h: 60, s: '(1, 0)', col: 'blue' }], px: 22 }, 2), S({ t: 'boxes', list: [{ x: 810, y: 320, w: 110, h: 60, s: '(2, 1)', col: 'gold' }], px: 22 }, 3), S({ t: 'arrow', x1: 700, y1: 320, x2: 750, y2: 320, col: 'ink' }, 3), S({ t: 'arrow', x1: 870, y1: 320, x2: 915, y2: 320, col: 'ink' }, 3), S(T(925, 320, '$\\mathbf 0$', null, 'ink', 23), 3), S(T(725, 296, '$N$', null, 'dim', 19, 'c'), 3), S(T(640, 375, 'top', null, 'blue', 19, 'c'), 2), S(T(810, 375, 'eigenvector', null, 'gold', 19, 'c'), 3)],
          steps: [
            { s: '$\\lambda^2-6\\lambda+9 = (\\lambda-3)^2$', why: 'trace $6$, determinant $5+4 = 9$', n: 'The trace is six, and the determinant is five plus four, nine. So lambda is three, twice.' },
            { s: '$N = A-3I$ has rank $1$, and $N^2 = O$', why: '$2-1 = 1$ eigenvector: one block of size $2$', n: 'Take three off the diagonal. What is left has rank one, so there is one eigenvector, and one block. Multiply N by itself, and everything cancels.' },
            { s: 'Top: $\\mathbf v_2 = \\begin{pmatrix}1\\\\0\\end{pmatrix}$', why: 'anything that $N$ does not kill', n: "Start at the top of the chain. One, nought will do, as N doesn't kill it." },
            { s: '$\\mathbf v_1 = N\\mathbf v_2 = \\begin{pmatrix}2\\\\1\\end{pmatrix}$', why: 'the first column of $N$', n: 'Multiply by N, and you get its first column: two, one. That has to be the eigenvector.' },
            { s: '$P = \\begin{pmatrix}2&1\\\\1&0\\end{pmatrix}$, $\\;J = \\begin{pmatrix}3&1\\\\0&3\\end{pmatrix}$', why: 'eigenvector first, or the $1$ lands below the diagonal', n: 'Put them in as columns, eigenvector first. Swap the order, and the one ends up below the diagonal.' } ] },
        { k: 'tip', h: 'Start from the top',
          p: 'Choose the top vector, then multiply down. Starting from an eigenvector $\\mathbf v$ and solving $N\\mathbf w = \\mathbf v$ often has no solution, as soon as there are two blocks.',
          n: "Always go from the top down. With several blocks, if you start from any old eigenvector, the equation for the next one up usually has no solution." },
      ] },

      { t: 'Count, before you calculate', sub: 'Blocks from ranks', s: [
        fx('Let N do the counting',
          "Now take seven by seven, one eigenvalue, and three chains: four long, two long, and one. Every dot is a vector, and the gold row are the eigenvectors. N moves each dot down one. So the bottom row drops out: three of them, one for each chain. Do it again, and two more go. Then one. And then the last. So the null space of N has dimension three. For N squared, it's five. Then six, and seven. And the steps between those numbers are the rows.",
          [T(600, 128, '$d_k = \\dim\\operatorname{Nul}N^k$', 7, 'dim', 21), T(600, 178, '$d_1 = 3$', 7, 'gold', 24), T(600, 222, '$d_2 = 5$', 8, 'gold', 24), T(600, 266, '$d_3 = 6$', 9, 'gold', 24), T(600, 310, '$d_4 = 7$', 9.5, 'gold', 24), T(735, 178, 'row: $3$', 10, 'lime', 22), T(735, 222, 'row: $2$', 10.1, 'lime', 22), T(735, 266, 'row: $1$', 10.2, 'lime', 22), T(735, 310, 'row: $1$', 10.3, 'lime', 22), T(600, 395, 'blocks of size $k$ or more', 10, 'ink', 22), T(600, 438, '$= d_k-d_{k-1}$', 10.3, 'lime', 28)],
          (g, q) => { const { at, on, C, dot, line, say } = q, drop = ease(at(2) / 1.1) + ease(at(4) / 1.1) + ease(at(5) / 1) + ease(at(6) / 1), back = at(10) > 0, H = [4, 2, 1], X = [140, 280, 420], Y = r => 410 - r * 76; if (on(0) <= 0) return;
            line(g, 70, 458, 490, 458, C.axis, 2.4); say('zero', 70, 484, C.dim, 19, 'left');
            H.forEach((h, i) => { for (let r = 0; r < h; r++) { const a = on(.5 + i * .12 + r * .05, .6); if (a <= 0) continue; if (r > 0) { g.save(); g.globalAlpha *= a * .35; line(g, X[i], Y(r) + 20, X[i], Y(r - 1) - 20, C.ink, 2); g.restore(); } const y = back ? r : r - drop, gone = y < -.02 ? cl(1 + y * 1.4) : 1; g.save(); g.globalAlpha *= a * .3; g.strokeStyle = C.dim; g.lineWidth = 2; g.beginPath(); g.arc(X[i], Y(r), 17, 0, 7); g.stroke(); g.restore(); if (gone <= 0) continue; g.save(); g.globalAlpha *= a * gone; dot(g, X[i], Y(y), 16, [C.gold, C.blue, C.rose, C.violet][r]); g.restore(); } });
            if (back) [3, 2, 1, 1].forEach((n, r) => { g.save(); g.globalAlpha *= on(10 + r * .1); g.strokeStyle = C.lime; g.lineWidth = 2.4; g.strokeRect(X[0] - 30, Y(r) - 29, (n - 1) * 140 + 60, 58); g.restore(); }); }),
        { k: 'calc', h: 'Eight by eight, and not one vector', q: 'An $8\\times8$ matrix has one eigenvalue, $5$. With $N = A-5I$: $\\operatorname{rank}N = 5$, $\\operatorname{rank}N^2 = 2$, $N^3 = O$. Find the block sizes.',
          qn: 'An eight by eight matrix has one eigenvalue, five. N has rank five, N squared has rank two, and N cubed is zero. Find the block sizes.',
          fig: [0, 1, 2].flatMap(r => [0, 1, 2].filter(c => r < 2 || c < 2).map(c => S({ t: 'circle', x: 640 + c * 110, y: 400 - r * 90, r: 19, fill: ['gold', 'blue', 'rose'][r], col: ['gold', 'blue', 'rose'][r] }, 1))).concat([0, 1, 2].map(c => S({ t: 'rect', x: 606 + c * 110, y: c < 2 ? 185 : 275, w: 68, h: c < 2 ? 250 : 160, col: 'lime' }, 2)), [3, 3, 2].map((n, c) => S(T(640 + c * 110, 462, 'size $' + n + '$', null, 'lime', 21, 'c'), 2))),
          steps: [
            { s: '$d_1 = 8-5 = 3$, $\\;d_2 = 8-2 = 6$, $\\;d_3 = 8$', why: '$d_k = 8-\\operatorname{rank}N^k$', n: 'Turn ranks into null spaces. Eight take away five is three. Eight take away two is six. And then all eight.' },
            { s: 'Rows: $3$, $\\;6-3 = 3$, $\\;8-6 = 2$', why: 'what each extra $N$ kills', n: 'The steps are three, three, two. So draw three dots, then three above, then two above that.' },
            { s: 'Columns: $3$, $3$, $2$', why: 'each column is a chain, so a block', n: 'Now look down the columns. Three, three and two. Those are the blocks.' },
            { s: '$J = J_3(5)\\oplus J_3(5)\\oplus J_2(5)$', why: '$3+3+2 = 8$', n: "They add up to eight, so that's the whole matrix. And you never found a single vector." } ] },
        { k: 'q', q: 'A $4\\times4$ matrix has one eigenvalue. $N$ has rank $2$, and $N^2 \\ne O$. The block sizes are', qn: 'A four by four matrix has one eigenvalue. N has rank two, and N squared is not zero. What are the block sizes?',
          o: ['$2$ and $2$', '$3$ and $1$', '$4$', '$2$, $1$ and $1$'], c: 1, a: '$3$ and $1$',
          w: ['$4-2 = 2$ eigenvectors, so two blocks: $2+2$ or $3+1$', 'With $2+2$, $N^2$ would be zero. So $3+1$', '$J_4$ has rank $3$. $2, 1, 1$ has rank $1$'],
          an: "Three and one. The nullity is two, so there are two blocks. That leaves two and two, or three and one. Two and two would be dead after N squared, and this isn't. So eigenvalues and rank aren't enough. You need the powers." },
        { k: 'tip', h: 'The fastest test there is',
          p: 'If $A$ satisfies a polynomial with no repeated root, every block has size $1$: $A$ is diagonalisable. $P^2 = P$: yes. $A^3 = A$: yes, as $\\lambda^3-\\lambda = \\lambda(\\lambda-1)(\\lambda+1)$.',
          n: "Exam tip. If a matrix satisfies a polynomial with no repeated root, it's diagonalisable. So if P squared equals P, you're done. Same for A cubed equals A. One line, and no eigenvectors." },
      ] },

      { t: 'Where the twenty eight came from', sub: 'Powers of a block', s: [
        fx('Counting the ways through',
          "Back to the boxes. How does anything get from the first to the third in five steps? On two steps it moves along. On the other three it stays, and shrinks. But which two? Any two, so that's five choose two: ten ways through, and they add up. Each one carries nought point nine cubed. Now take k steps. That's k choose two, times nought point nine to the k minus two. Each route shrinks. But the number of routes keeps growing.",
          [T(600, 190, '$\\binom52 = 10$ routes', 5.3, 'gold', 25), T(600, 250, 'each worth $0.9^3$', 6, 'ink', 23), T(600, 345, 'after $k$ steps:', 7, 'dim', 20), T(600, 400, '$\\binom k2\\,(0.9)^{k-2}$', 8, 'lime', 32)],
          (g, q) => { const { at, on, C, say, dot, arrow } = q, X = [110, 290, 470], Y = 210, c = [C.rose, C.blue, C.gold]; X.forEach((x, i) => { box(g, x, Y, 96, 72, c[i], on(0)); if (i < 2 && on(0) > 0) arrow(g, x + 54, Y, X[i + 1] - 54, Y, C.dim, 2.6, on(0), 12); });
            const a = at(1); if (a < 0) return; const fast = at(5) > 0, per = fast ? 2 : 4.2, n = fast ? Math.floor(at(5) / per) : Math.floor(a / per), u = (fast ? at(5) : a) % per / per, p = PAIRS[(n + (fast ? 1 : 0)) % 10], z = u * 5.6, k = Math.min(4, Math.floor(z)), fr = z > 5 ? 1 : z - k; let pos = p.filter(j => j < k).length; const mv = p.includes(k); if (mv) pos += ease(fr); let v = Math.pow(.9, [0, 1, 2, 3, 4].filter(j => !p.includes(j) && (j < k || (j === k && fr > .5))).length);
            const x = mix(X[Math.floor(pos)], X[Math.min(2, Math.ceil(pos))], pos % 1); dot(g, x, Y - (mv ? 34 * Math.sin(PI * (pos % 1)) : 0), 22 * v, C.gold2);
            for (let j = 0; j < 5; j++) { const bx = 110 + j * 90, m = p.includes(j), lit = j <= k; box(g, bx, 380, 78, 66, m ? C.gold : C.dim, lit ? 1 : .35); g.save(); if (!lit) g.globalAlpha *= .35; say(m ? 'move' : '× 0.9', bx, 381, m ? C.gold : C.ink, 20); say(String(j + 1), bx, 438, C.dim, 18); g.restore(); } say('step', 290, 472, C.dim, 19); }),
        { k: 'eq', h: 'The same thing in symbols',
          lines: ['J = \\lambda I+N', 'J^k = \\lambda^kI+k\\lambda^{k-1}N+\\tbinom k2\\lambda^{k-2}N^2+\\cdots', 'N^m = O \\;\\Rightarrow\\; \\text{only } m \\text{ terms}', '\\text{size } m: \\quad k^{m-1}\\,|\\lambda|^k'], box: 3,
          note: 'The binomial theorem is allowed because $\\lambda I$ and $N$ commute.',
          n: "In symbols, split the block into lambda I plus N, and use the binomial theorem. That's allowed, because lambda I commutes with everything. N to the m is zero, so it stops after m terms. And so a block of size m grows like k to the m minus one, times lambda to the k." },
        { k: 'draw', h: 'First the count, then the eigenvalue',
          n: "Here's the third box, as a graph. At first, k squared wins, and it climbs. In the end the exponential wins, as it always does. The peak comes at steps nineteen and twenty, and it's twenty eight and a half. It isn't back below one until step seventy eight. Engineers call this transient growth. An eigenvalue below one is a promise about the far future, not about next week.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 760, h: 330, xr: [0, 90], yr: [0, 32], xt: [20, 40, 60, 80], yt: [10, 20, 30], grid: true, fns: [{ f: 'x*(x-1)/2*0.9^(x-2)', a: 1, b: 90, col: 'gold' }], trace: { f: 0, x: '1+88*(1-exp(-t/9))' }, at: 0, dur: 4 },
            T(865, 500, 'step $k$', 0, 'dim', 19, 'r'), T(130, 118, 'third box', 0, 'dim', 19),
            { t: 'line', x1: 110, y1: 449.7, x2: 870, y2: 449.7, col: 'rose', dash: [6, 7], w: 2, at: 0.5 }, T(330, 428, 'where it started: $1$', 0.5, 'rose', 18),
            { t: 'line', x1: 274.7, y1: 166, x2: 274.7, y2: 460, col: 'lime', dash: [6, 7], w: 2, at: 3 }, T(300, 150, 'peak $28.5$ at $k = 19, 20$', 3, 'lime', 22),
            { t: 'circle', x: 768.7, y: 449.7, r: 7, fill: 'lime', col: 'lime', at: 4 }, T(768, 395, 'step $78$', 4, 'lime', 20, 'c'), T(480, 235, '$\\binom k2\\,(0.9)^{k-2}$', 1, 'gold', 26) ] },
        { k: 'q', q: 'A sequence obeys $a_{k+1} = 6a_k-9a_{k-1}$, with $a_0 = 2$ and $a_1 = 9$. What is $a_k$?', qn: 'In this sequence, each term is six times the last, minus nine times the one before. It starts two, nine. What is the formula?',
          o: ['$2\\cdot3^k$', '$3^k+3^k$', '$(2+k)\\,3^k$', '$2\\cdot3^k+3k$'], c: 2, a: '$a_k = (2+k)\\,3^k$',
          w: ['$\\lambda^2-6\\lambda+9 = (\\lambda-3)^2$: one block of size $2$, so $(c_1+c_2k)\\,3^k$', '$c_1 = 2$, then $(2+c_2)\\,3 = 9$ gives $c_2 = 1$', 'Check: $a_2 = 4\\cdot9 = 36$, and $6(9)-9(2) = 36$', '$2\\cdot3^k$ has only one constant: it gives $a_1 = 6$'],
          an: "Two plus k, times three to the k. Lambda is three, twice, with one eigenvector. So you need a k in front of the second part. Three to the k alone gives you one constant for two starting values. And in the last one, the k has lost its three to the k." },
      ] },

      { t: 'The same thing with a clock', sub: 'Doors, swings and a lonely t', s: [
        { k: 'eq', h: 'The exponential stops early too',
          lines: ["\\mathbf x' = A\\mathbf x \\;\\Rightarrow\\; \\mathbf x(t) = e^{At}\\,\\mathbf x(0)", 'e^{Jt} = e^{\\lambda t}\\left(I+tN+\\tfrac{t^2}{2}N^2+\\cdots\\right)', 'e^{At}\\,\\mathbf v_2 = e^{\\lambda t}\\,(\\mathbf v_2+t\\,\\mathbf v_1)'], box: 2,
          n: "Now let time run smoothly. The solution is e to the A t, times where you started. Split the block, and again the series stops. So along a chain of two, you get e to the lambda t, times v two plus t v one. The steps k have turned into a t." },
        { k: 'calc', h: 'Solve a system with a chain', q: "Solve $\\mathbf x' = \\begin{pmatrix}5&-4\\\\1&1\\end{pmatrix}\\mathbf x$ with $\\mathbf x(0) = \\begin{pmatrix}1\\\\0\\end{pmatrix}$.",
          qn: 'Solve this system. It is the matrix from before, and it starts at one, nought.',
          steps: [
            { s: '$\\lambda = 3$, $\\;\\mathbf v_2 = \\begin{pmatrix}1\\\\0\\end{pmatrix}$, $\\;\\mathbf v_1 = \\begin{pmatrix}2\\\\1\\end{pmatrix}$', why: 'the chain from worked example 1', n: 'We have the chain already. And the start is exactly v two, the top of it.' },
            { s: '$\\mathbf x(t) = e^{3t}(\\mathbf v_2+t\\,\\mathbf v_1)$', why: 'the series stops after the $t$ term', n: 'So it is e to the three t, times v two plus t v one.' },
            { s: '$\\mathbf x(t) = e^{3t}\\begin{pmatrix}1+2t\\\\t\\end{pmatrix}$', why: 'add the columns', n: 'That makes one plus two t on top, and t below.' },
            { s: "Check: $x_1' = e^{3t}(5+6t)$, and $5x_1-4x_2 = e^{3t}(5+6t)$", why: 'differentiate the top line', n: 'Check the top line. Differentiate, and you get five plus six t. Five of the first, minus four of the second, gives the same.' } ] },
        { k: 'q', q: 'A system has one eigenvalue, $-1$, with one block of size $3$. The highest power of $t$ in its solutions is', qn: 'A system has one eigenvalue, minus one, with one block of size three. What is the highest power of t in its solutions?',
          o: ['none: only $e^{-t}$', '$t\\,e^{-t}$', '$t^2e^{-t}$', '$t^3e^{-t}$'], c: 2, a: '$t^2e^{-t}$',
          w: ['$N^3 = O$, so the series stops at $\\tfrac{t^2}{2}N^2$', 'Always one less than the size of the block', '$t^3$ counts the block, not the links in it'],
          an: "t squared. N cubed is zero, so the series stops at N squared. It's always one less than the size of the block, because you're counting the links in the chain, not the vectors." },
        { k: 'draw', h: 'Three doors',
          n: "Shove a closed door, and let its damper bring it back. Too weak, and the door swings straight through. Too stiff, and it takes for ever. Exactly in between, it comes home fastest without swinging through. And that's where the two eigenvalues collide. Its formula is t times e to the minus four t. Nothing in the equation had a t in front. That lonely t is the fingerprint of a missing eigenvector.",
          items: [
            { t: 'graph', x: 100, y: 130, w: 760, h: 340, xr: [0, 3], yr: [-0.12, 0.2], xt: [1, 2, 3], yt: [[0.1, '0.1'], [0.2, '0.2']], grid: true, fns: [], at: 0 },
            { t: 'graph', x: 100, y: 130, w: 760, h: 340, xr: [0, 3], yr: [-0.12, 0.2], acol: 'rgba(0,0,0,0)', fns: [{ f: 'exp(-1.2*x)*sin(3.8158*x)/3.8158', col: 'rose' }], at: 1, dur: 2 },
            { t: 'graph', x: 100, y: 130, w: 760, h: 340, xr: [0, 3], yr: [-0.12, 0.2], acol: 'rgba(0,0,0,0)', fns: [{ f: '(exp(-1.0718*x)-exp(-14.9282*x))/13.8564', col: 'blue' }], at: 2, dur: 2 },
            { t: 'graph', x: 100, y: 130, w: 760, h: 340, xr: [0, 3], yr: [-0.12, 0.2], acol: 'rgba(0,0,0,0)', fns: [{ f: 'x*exp(-4*x)', col: 'gold', w: 5 }], trace: { f: 0, x: '3*(t/5-floor(t/5))' }, at: 3, dur: 2 },
            T(125, 118, 'how far open (m)', 0, 'dim', 19), T(856, 375, 'time (s)', 0, 'dim', 19, 'r'), T(300, 165, 'too weak', 1, 'rose', 21), T(610, 305, 'too stiff', 2, 'blue', 21), T(520, 200, 'just right: $x = t\\,e^{-4t}$', 5, 'gold', 25), T(520, 245, '$\\lambda = -4$, twice', 4, 'gold', 21) ] },
        fx('Push a swing in time',
          "And here's the famous one. Push this swing at exactly its own rhythm. Every push adds the same bit more, so it grows in a straight line. Now push the other one a little too fast. It builds, then it fades, and it never gets far. Why? Your push is a little system too, with eigenvalues of its own. When the rhythms match, they land on the swing's, with no new eigenvector. That's a block of size two, so you get a factor of t. That's what resonance is.",
          [T(250, 118, 'in time', 1, 'gold', 21, 'c'), T(715, 118, 'a bit too fast', 3, 'blue', 21, 'c'), T(262, 490, 'grows like $t$', 8, 'gold', 22, 'c'), T(715, 490, 'never gets far', 4.5, 'blue', 21, 'c')],
          (g, q) => { const { at, on, C, K, line } = q, w = 2.6, W = w * 1.15, F = .055 * 2 * w, A = t => .055 * t * Math.sin(w * t), B = t => F / (W * W - w * w) * (Math.cos(w * t) - Math.cos(W * t));
            [[250, 1, A, C.gold, .055], [715, 3, B, C.blue, 0]].forEach(([x, k, f, c, sl]) => { const e = on(k === 1 ? 0 : 2.6); if (e <= 0) return; g.save(); g.globalAlpha *= e; const t = Math.max(0, Math.min(at(k), 20)); line(g, x - 90, 140, x + 90, 140, C.ink, 5); pend(g, K, x, 140, 165, f(t), c); const Y = 390, S = 56; line(g, x - 190, Y, x + 190, Y, 'rgba(228,238,178,.3)', 1.6); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); for (let j = 0; j <= 300; j++) { const z = t * j / 300; g[j ? 'lineTo' : 'moveTo'](x - 190 + z * 19, Y - S * f(z)); } g.stroke(); if (sl && at(2) > 0) { g.globalAlpha *= on(2); line(g, x - 190, Y, x + 190, Y - S * sl * 20, C.lime, 2, [7, 7]); line(g, x - 190, Y, x + 190, Y + S * sl * 20, C.lime, 2, [7, 7]); } g.restore(); }); }),
      ] },

      { t: 'On the edge', sub: 'Stability, and what a computer sees', s: [
        { k: 'tbl', h: "Will $\\mathbf x' = A\\mathbf x$ settle down?", rows: [['Eigenvalue', 'Its blocks', 'In the end'], ['real part $< 0$', 'any size', 'dies away, maybe after a climb'], ['real part $= 0$', 'all of size $1$', 'stays bounded'], ['real part $= 0$', 'one of size $2$ or more', 'grows, like a power of $t$'], ['real part $> 0$', 'any size', 'blows up']],
          n: "So when is a system safe? If every real part is negative, it dies away in the end, whatever the blocks. On the edge, with real part zero, the blocks decide. All of size one, and it stays bounded. Just one of size two, and it grows. For powers, compare the size of lambda with one instead." },
        { k: 'q', q: "$\\mathbf x' = A\\mathbf x$, and $A$ has eigenvalues $i$ and $-i$, each with one block of size $2$. Most solutions", qn: 'A system has eigenvalues i and minus i, each with one block of size two. What do most solutions do?',
          o: ['circle for ever at the same size', 'die away', 'grow in proportion to $t$', 'grow like $e^t$'], c: 2, a: 'Grow in proportion to $t$: terms like $t\\cos t$',
          w: ['Real part $0$: no exponential growth and no decay', 'A block of size $2$ brings one factor of $t$: resonance', 'The first is right for blocks of size $1$'],
          an: "They grow in proportion to t. The real part is zero, so there's no exponential either way. But a block of size two brings one factor of t, and you get t cosine t. Circling for ever needs blocks of size one." },
        fx('One wrong digit',
          "One last surprise. Here's a ten by ten block, with the eigenvalue two, ten times over. Now change one corner entry, by one in the sixteenth decimal place. That's the size of a computer's rounding error. And the eigenvalue bursts into ten, in a ring. Its radius is the tenth root of the change: nought point nought two five. That's two hundred and fifty trillion times bigger than the mistake. So software doesn't look for a Jordan form. It uses a triangular one, called the Schur form.",
          [T(620, 165, 'change: $\\varepsilon = 10^{-16}$', 2, 'rose', 24), T(620, 235, '$(\\lambda-2)^{10} = \\varepsilon$', 4, 'ink', 24), T(620, 305, 'radius $= \\varepsilon^{1/10}$', 5, 'ink', 24), T(620, 355, '$= 0.025$', 5.5, 'lime', 28)],
          (g, q) => { const { at, on, C, line, dot, say } = q, cx = 300, cy = 315, k = ease(at(4) / 2.4), R = 165 * k; if (on(1) <= 0) return; g.save(); g.globalAlpha *= on(1); line(g, 70, cy, 545, cy, C.axis, 1.8); line(g, cx, 125, cx, 505, C.axis, 1.8); g.restore();
            if (k > 0) { g.strokeStyle = 'rgba(228,238,178,.35)'; g.lineWidth = 2; g.beginPath(); g.arc(cx, cy, R, 0, 7); g.stroke(); } for (let j = 0; j < 10; j++) { const a = j * PI / 5 + (1 - k) * .8; dot(g, cx + R * Math.cos(a), cy - R * Math.sin(a), 9, k > 0 ? C.gold : C.gold); } if (k <= 0) { dot(g, cx, cy, 13, C.gold); } say(k > .5 ? '2' : '2, ten times', cx + 16, cy + 27, C.ink, 20, 'left'); if (at(5) > 0) { g.save(); g.globalAlpha *= on(5); line(g, cx, cy, cx + R * Math.cos(.94), cy - R * Math.sin(.94), C.lime, 2.6, [6, 6]); say('0.025', cx + 30, cy - 92, C.lime, 21, 'right'); say('2.025', cx + R + 14, cy + 27, C.dim, 18, 'left'); g.restore(); } }),
        { k: 'tip', oly: true, h: 'How many shapes?',
          p: 'One eigenvalue, size $4$: the blocks are the ways to write $4$ as a sum. $4$, $3+1$, $2+2$, $2+1+1$, $1+1+1+1$: five forms. Size $7$: $15$. Size $100$: $190\\,569\\,292$.',
          n: "How many Jordan forms can a four by four matrix have, with one eigenvalue? Just the ways of writing four as a sum: five. For seven, fifteen. And for a hundred, over a hundred and ninety million." },
        { k: 'xq', ctx: '$A = \\begin{pmatrix}3&1&0\\\\-1&1&1\\\\0&0&2\\end{pmatrix}$ has the single eigenvalue $2$.', ctxn: 'The matrix on the board has the single eigenvalue two.',
          parts: [
            { q: 'Find the ranks of $N = A-2I$ and $N^2$, and write down the Jordan form.', qn: 'Find the ranks of N and N squared, and write down the Jordan form.', m: 3,
              a: ['M1 $N = \\begin{pmatrix}1&1&0\\\\-1&-1&1\\\\0&0&0\\end{pmatrix}$, rank $2$', 'M1 $N^2 = \\begin{pmatrix}0&0&1\\\\0&0&-1\\\\0&0&0\\end{pmatrix}$, rank $1$', 'A1 one block: $J = J_3(2)$'],
              an: 'N has rank two, so there is one eigenvector, and one block of size three. N squared has rank one, which agrees.' },
            { q: 'Find a chain $\\mathbf v_3 \\to \\mathbf v_2 \\to \\mathbf v_1$.', qn: 'Find a chain of length three.', m: 2,
              a: ['M1 top: $\\mathbf v_3 = (0, 0, 1)$, as $N^2\\mathbf v_3 \\ne \\mathbf 0$', 'A1 $\\mathbf v_2 = N\\mathbf v_3 = (0, 1, 0)$, $\\;\\mathbf v_1 = N\\mathbf v_2 = (1, -1, 0)$'], w: 'Check: $N\\mathbf v_1 = \\mathbf 0$.',
              an: "The top must survive N squared, so nought, nought, one will do. Then multiply down, twice." },
            { q: 'Find the top right entry of $A^{10}$.', qn: 'Find the top right entry of A to the ten.', m: 3,
              a: ['M1 $A^{10}\\mathbf v_3 = 2^{10}\\mathbf v_3+10\\cdot2^9\\,\\mathbf v_2+\\binom{10}2 2^8\\,\\mathbf v_1$', 'M1 only $\\mathbf v_1$ has a first entry: $\\binom{10}2\\cdot2^8$', 'A1 $45\\times256 = 11\\,520$'],
              an: 'A to the ten, times v three, is the last column. Only v one has anything in its first place, so the entry is ten choose two, times two to the eight. Eleven thousand, five hundred and twenty.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Count eigenvectors: $n-\\operatorname{rank}(A-\\lambda I)$', 'Missing ones are replaced by a chain: $N\\mathbf v_2 = \\mathbf v_1$', 'Blocks of size $k$ or more: $d_k-d_{k-1}$', 'Powers: $\\binom kj\\lambda^{k-j}$. Exponentials: $t^j/j!$', 'A lonely $k$ or $t$ means a block', 'Resonance: eigenvalues meet, eigenvectors do too'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Count the eigenvectors, never just the eigenvalues. Where one's missing, a chain takes its place. The ranks of the powers of N give you every block. Powers and exponentials stop early, because N does. So a k or a t out in front means there's a block behind it. And in resonance, the eigenvectors meet as well. That's how three leaking boxes got to twenty eight." },
      ] },
    ] });
})();
