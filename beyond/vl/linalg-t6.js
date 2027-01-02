// Linear algebra, topic 6 — Eigenvalues. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the eigenvector that grows gold, the one that fades violet, any other arrow green, answers lime.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al, o) => Object.assign({ t: 'text', x, y, s, at, col, px: px || 21, al }, o);
  const S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });

  /* ---------- the bikes: sixty dots, ten bikes each, and every night some of each side cross over ---------- */
  const NIGHTS = 14, exact = (a, k) => 400 + (a - 400) * Math.pow(.7, k);
  function town(start, seed) {   // where every dot stands after each night: [side, place]
    let r = seed; const rnd = () => (r = (r * 16807) % 2147483647) / 2147483647, free = [new Set([...Array(60).keys()]), new Set([...Array(60).keys()])];
    const take = s => { const k = [...free[s]].sort((a, b) => a - b)[0]; free[s].delete(k); return k; }, side = start / 10;
    let now = Array.from({ length: 60 }, (_, i) => { const s = i < side ? 0 : 1; return [s, take(s)]; }); const all = [now];
    for (let k = 1; k <= NIGHTS; k++) {
      const N = now.filter(d => d[0] === 0).length, want = Math.round(exact(start, k) / 10), out = Math.round(.1 * N), inn = out + want - N, pick = (s, n) => now.map((d, i) => [d[0] === s ? rnd() : 9, i]).sort((a, b) => a[0] - b[0]).slice(0, n).map(x => x[1]);
      const go = pick(0, out), come = pick(1, inn), next = now.slice(); go.forEach(i => free[0].add(now[i][1])); come.forEach(i => free[1].add(now[i][1])); go.forEach(i => { next[i] = [1, take(1)]; }); come.forEach(i => { next[i] = [0, take(0)]; }); now = next; all.push(now);
    } return all;
  }
  const RUN = [town(0, 7), town(600, 11)], BX = [[70, 130], [70, 348]], spot = d => [BX[d[0]][0] + 24 + (d[1] % 15) * 25, BX[d[0]][1] + 26 + Math.floor(d[1] / 15) * 32];
  const GX = k => 590 + k * 23.5, GY = n => 440 - n * .48;
  function bikes(g, q) {
    const { C, K, say, at, on } = q, two = at(5) > 0, run = RUN[two ? 1 : 0], k = cl((two ? at(5) - .9 : at(3) - 1) / .62, 0, NIGHTS), a = Math.floor(k), f = ease((k - a) * 1.25), b = Math.min(NIGHTS, a + 1);
    BX.forEach(([x, y], i) => { g.fillStyle = 'rgba(228,238,178,.06)'; g.fillRect(x, y, 398, 148); g.strokeStyle = 'rgba(228,238,178,.4)'; g.lineWidth = 1.6; g.strokeRect(x, y, 398, 148); });
    run[a].forEach((d, i) => { const p = spot(d), z = spot(run[b][i]), moving = d[0] !== run[b][i][0], x = mix(p[0], z[0], f) + (moving ? 26 * Math.sin(Math.PI * f) * (d[0] ? 1 : -1) : 0), y = mix(p[1], z[1], f); K.dot(g, x, y, 7, moving && f > 0 && f < 1 ? C.ink : d[0] ? C.blue : C.gold); });
    [[0, C.rose, at(3) - 1], [600, C.green, at(5) - .9]].forEach(([s, c, tt]) => { const z = cl(tt / .62, 0, NIGHTS); if (tt <= 0) return; const pts = []; for (let i = 0; i <= Math.floor(z); i++) pts.push([GX(i), GY(exact(s, i))]); const e = Math.floor(z), fr = z - e; if (fr > 0) pts.push([GX(z), GY(mix(exact(s, e), exact(s, e + 1), fr))]); if (pts.length > 1) K.poly(g, pts, 1, c, 3); pts.forEach((p, i) => { if (i <= e) K.dot(g, p[0], p[1], 4.5, c); }); });
  }

  /* ---------- the plane with arrows built from the two eigenvectors of (1.5 1; 0.5 1): (2, 1) doubles, (1, −1) halves ---------- */
  const A = [1.5, 1, .5, 1], back = [1, 0, 0, 1];
  const axes = (g, q, X0, Y0, a) => { const { K, C } = q; K.line(g, 50, Y0, 590, Y0, C.axis, 1.2); K.line(g, X0, 108, X0, 525, C.axis, 1.2); g.save(); g.globalAlpha *= a; K.line(g, X0 - 700, Y0 + 350, X0 + 900, Y0 - 450, C.gold, 2, [9, 7]); K.line(g, X0 - 500, Y0 - 500, X0 + 500, Y0 + 500, C.violet, 2, [9, 7]); g.restore(); };
  const clip = g => { g.beginPath(); g.rect(50, 105, 540, 422); g.clip(); };
  // lambda sliding down the diagonal: how far it has come (0 to 2.5), by sentence
  const LAM = (at) => at(4) < 0 ? 0 : at(6) < 0 ? .5 * ease(at(4) / 3) : at(8) < .2 ? .5 : .5 + 1.5 * ease((at(8) - .2) / 4.2);

  const PHI = (1 + Math.sqrt(5)) / 2, L2 = [2 / Math.sqrt(5), 1 / Math.sqrt(5)];
  const fib = [[1, 0], [1, 1], [2, 1], [3, 2], [5, 3], [8, 5]], FC = ['dim', 'blue', 'green', 'rose', 'gold2', 'lime'];
  const WEB = [{ x: 320, y: 430, lab: 'C', col: 'lime' }, { x: 110, y: 430, lab: 'A', col: 'gold' }, { x: 500, y: 300, lab: 'B', col: 'rose' }, { x: 190, y: 205, lab: 'D', col: 'dim' }, { x: 350, y: 145, lab: 'E', col: 'dim' }, { x: 570, y: 145, lab: 'F', col: 'dim' }];
  const LINK = [[1, 2, 3, 4], [0], [3, 4, 5], [], [], []], outs = [1, 1, 1, 2, 2, 1], GOO = WEB.map((_, i) => WEB.map((_, j) => .85 * (LINK[i].includes(j) ? 1 / outs[j] : 0) + .15 / 6));

  BVL.add('linalg-t6', {
    title: 'Eigenvalues',
    intro: 'A town where the bikes always end up in the same places, however they start. The reason is a pair of arrows that a matrix only stretches, and the same arrows give a formula for the Fibonacci numbers, rank the web and sort every flow.',
    chapters: [
      { t: 'The town that forgets', sub: 'Six hundred bikes, one ending', s: [
        fx('Where do the bikes end up?',
          "A town has six hundred bikes to hire. Every night, one in ten of those in the north gets left in the south. And one in five of those in the south comes north. Start with all of them in the south, and let the nights go by. Four hundred in the north, and there it stays. Now start with all of them in the north. Four hundred again. Bikes still cross every night, but the town's forgotten how it began. So where's that four hundred hiding in one tenth and one fifth?",
          [T(82, 114, 'north', 0, 'gold', 20), T(82, 331, 'south', 0, 'blue', 20), T(480, 190, '$\\tfrac1{10}$ go', 1, 'dim', 19), T(480, 436, '$\\tfrac15$ go', 2, 'dim', 19),
            { t: 'line', x1: 590, y1: 440, x2: 930, y2: 440, col: 'dim', w: 1.6, at: 3 }, { t: 'line', x1: 590, y1: 440, x2: 590, y2: 138, col: 'dim', w: 1.6, at: 3 }, T(590, 116, 'bikes in the north', 3, 'dim', 18), T(930, 464, 'nights', 3, 'dim', 18, 'r'), T(580, 152, '$600$', 3, 'dim', 17, 'r'), T(580, 440, '$0$', 3, 'dim', 17, 'r'),
            { t: 'line', x1: 590, y1: 248, x2: 930, y2: 248, col: 'lime', w: 1.6, dash: [7, 7], at: 4 }, T(930, 226, '$400$', 4, 'lime', 24, 'r')], bikes),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the directions a matrix only stretches', 'Use them to take a matrix to any power', 'Get the thirtieth Fibonacci number in one line', 'Say where a chain of chances settles, and how fast', 'Tell a flow that spirals from one that escapes'],
          n: "The answer's a pair of special arrows. You'll find them for any matrix, then use them on bikes, Fibonacci, web pages and things that flow." },
      ] },

      { t: 'Arrows that stay on their line', sub: 'What an eigenvector is', s: [
        { k: 'draw', h: 'Almost everything turns',
          n: "Here's a matrix, about to move the plane. Watch the green arrow. It swings off its own line. Nearly every arrow does that. Now go back, and watch the other two. The gold one gets twice as long. The violet one shrinks to half. And neither of them turns. So this matrix has two directions of its own, and along those, all it does is multiply.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 422, u: 82, ox: 290, oy: 330, seq: [{ m: A, at: 1, dur: 1.8 }, { m: back, at: 4, dur: 1 }, { m: A, at: 5, dur: 1.8 }], eig: A, eigAt: 7, vecs: [{ v: [.3, 1.5], col: 'green', at: 0 }, { v: [1.4, .7], col: 'gold', at: 4, w: 5 }, { v: [-1.3, 1.3], col: 'violet', at: 4, w: 5 }], at: 0 },
            T(630, 160, '$A = \\begin{pmatrix}1.5&1\\\\0.5&1\\end{pmatrix}$', 0, 'ink', 24), T(630, 260, '$A\\,\\mathbf v_1 = 2\\,\\mathbf v_1$', 5, 'gold', 25), T(630, 315, '$A\\,\\mathbf v_2 = \\tfrac12\\,\\mathbf v_2$', 6, 'violet', 25), T(630, 405, 'green: turned', 2, 'green', 21) ] },
        { k: 'def', term: 'Eigenvector, eigenvalue',
          text: 'A vector $\\mathbf v$, not zero, is an eigenvector of $A$ if $A\\mathbf v = \\lambda\\mathbf v$ for some number $\\lambda$. That number is its eigenvalue. Any multiple of $\\mathbf v$ works as well: it is the line that counts.',
          n: "That's an eigenvector: an arrow, not zero, with A v equal to a number times v. That number, lambda, is the eigenvalue. Eigen is German for own. And the length doesn't matter: twice v works as well. So think of a whole line." },
        { k: 'draw', h: 'Three you can see without sums',
          n: "Some you can spot with no sums at all. Take a mirror. An arrow along the mirror stays put, so lambda is one. Straight across, it flips, so lambda is minus one. Next, a shadow on a line. Arrows along the line don't change, and arrows straight across get crushed to nothing. Lambda's zero, and that's allowed. And now a quarter turn. Every arrow swings, so there's no eigenvector here. Not a real one, anyway.",
          items: [
            { t: 'plane', x: 40, y: 110, w: 280, h: 320, u: 66, grid: false, lines: [{ d: [2, 1], col: 'lime', w: 3 }], seq: [{ m: [.6, .8, .8, -.6], at: 2, dur: 2.2 }], vecs: [{ v: [1.6, .8], col: 'gold', w: 5, at: 1.6 }, { v: [-.75, 1.5], col: 'violet', w: 5, at: 1.6 }], at: 1 }, T(180, 462, 'mirror: $1$ and $-1$', 3.5, 'ink', 21, 'c'),
            { t: 'plane', x: 340, y: 110, w: 280, h: 320, u: 66, grid: false, lines: [{ d: [2, 1], col: 'lime', w: 3 }], seq: [{ m: [.8, .4, .4, .2], at: 5, dur: 2.4 }], vecs: [{ v: [1.6, .8], col: 'gold', w: 5 }, { v: [-.75, 1.5], col: 'violet', w: 5 }], at: 4 }, T(480, 462, 'shadow: $1$ and $0$', 6, 'ink', 21, 'c'),
            { t: 'plane', x: 640, y: 110, w: 280, h: 320, u: 66, grid: false, seq: [{ m: [0, -1, 1, 0], at: 8, dur: 2.2 }], vecs: [[1.6, .8], [-.8, 1.6], [-1.6, -.8], [.8, -1.6], [.5, 1.7], [-1.7, .5], [-.5, -1.7], [1.7, -.5]].map(v => ({ v, col: 'green', w: 3 })), at: 7 }, T(780, 462, 'quarter turn: none', 8.5, 'ink', 21, 'c') ] },
        { k: 'q', q: 'Which of these is an eigenvector of $\\begin{pmatrix}1&4\\\\1&1\\end{pmatrix}$?', qn: 'Which of these is an eigenvector of this matrix?',
          o: ['$(1, 2)$', '$(0, 0)$', '$(2, 1)$', '$(1, 1)$'], c: 2, a: '$(2, 1)$, with $\\lambda = 3$',
          w: ['$A(2, 1) = (6, 3) = 3\\,(2, 1)$', '$A(1, 2) = (9, 3)$ and $A(1, 1) = (5, 2)$: both turned', '$(0, 0)$ goes to itself under every matrix, so it tells you nothing'],
          an: "Two, one. Multiply, and you get six, three: three times what you put in. One, two and one, one both turn. Zero is ruled out, because every matrix sends zero to zero." },
      ] },

      { t: 'How to find them', sub: 'Slide a number until something collapses', s: [
        fx('The square that goes flat',
          "How do you find them without guessing? If A v is lambda v, then A minus lambda I sends v to zero. So it has to crush something. Here's what A does to the unit square, and its area is the determinant. Now slide lambda up, taking it off the diagonal. The square gets thinner. At a half, it's completely flat. Something's been crushed, so a half is an eigenvalue. Keep sliding, and it turns over, opens up, and goes flat again at two.",
          [T(640, 142, '$\\begin{pmatrix}1.5-\\lambda&1\\\\0.5&1-\\lambda\\end{pmatrix}$', 2, 'ink', 20),
            { t: 'graph', x: 640, y: 215, w: 260, h: 250, xr: [0, 2.6], yr: [-.75, 1.1], fns: [{ f: 'x^2-2.5*x+1', col: 'lime' }], at: 3 }, T(655, 204, 'determinant', 3, 'lime', 18), T(918, 352, '$\\lambda$', 3, 'dim', 20), T(684, 386, '$0.5$', 6, 'gold', 19, 'r'), T(848, 386, '$2$', 8.8, 'gold', 20)],
          (g, q) => {
            const { K, C, at, on } = q, l = LAM(at), M = [[1.5 - l, 1], [.5, 1 - l]], u = 118, X = x => 235 + x * u, Y = y => 385 - y * u, k = on(3), d = M[0][0] * M[1][1] - .5;
            g.save(); g.beginPath(); g.rect(50, 105, 560, 422); g.clip(); K.line(g, 50, Y(0), 610, Y(0), C.axis, 1.2); K.line(g, X(0), 108, X(0), 525, C.axis, 1.2);
            const sq = m => { g.beginPath(); [[0, 0], [1, 0], [1, 1], [0, 1]].forEach(([a, b], i) => { const x = X(m[0][0] * a + m[0][1] * b), y = Y(m[1][0] * a + m[1][1] * b); i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); };
            g.globalAlpha *= on(1.5); g.strokeStyle = 'rgba(240,244,232,.4)'; g.setLineDash([6, 6]); g.lineWidth = 1.6; sq([[1, 0], [0, 1]]); g.stroke(); g.setLineDash([]);
            g.globalAlpha *= k; sq(M); g.fillStyle = d < -1e-3 ? 'rgba(201,180,255,.26)' : 'rgba(232,189,98,.26)'; g.fill(); g.strokeStyle = d < -1e-3 ? C.violet : C.gold; g.lineWidth = 3; g.stroke();
            K.arrow(g, X(0), Y(0), X(M[0][0]), Y(M[1][0]), C.green, 4); K.arrow(g, X(0), Y(0), X(M[0][1]), Y(M[1][1]), C.rose, 4); g.restore();
            if (at(4) > 0) { const x = 640 + l * 100, y = 215 + (1.1 - d) * 250 / 1.85; K.dot(g, x, y, 8, C.gold); q.say('λ = ' + l.toFixed(2), 490, 145, C.gold, 24); }
          }),
        { k: 'eq', h: 'One equation finds them all',
          lines: ['(A-\\lambda I)\\,\\mathbf v = \\mathbf 0,\\quad \\mathbf v \\ne \\mathbf 0', '\\det(A-\\lambda I) = 0', '\\lambda^2-(a+d)\\,\\lambda+(ad-bc) = 0', '\\lambda_1+\\lambda_2 = a+d,\\qquad \\lambda_1\\lambda_2 = \\det A'], box: 2, at: [0, 0.6, 1, 3],
          note: 'The sum of the diagonal, $a+d$, is called the trace.',
          noteAt: 2, n: "So set that determinant to zero. For a two by two, it's always this: lambda squared, minus the trace times lambda, plus the determinant. The trace is just the diagonal added up. And it hands you two checks: the eigenvalues add up to the trace, and multiply to the determinant. That works at any size." },
        { k: 'calc', h: 'Finding both', q: 'Find the eigenvalues and eigenvectors of $A = \\begin{pmatrix}4&1\\\\2&3\\end{pmatrix}$.',
          qn: 'Find the eigenvalues and eigenvectors of the matrix on the board.',
          fig: [S({ t: 'plane', x: 590, y: 120, w: 330, h: 340, u: 31, ox: 690, oy: 320, grid: false, lines: [{ d: [1, 1], col: 'gold', dash: [8, 7] }], vecs: [{ v: [5, 5], col: 'gold2', w: 2.4 }, { v: [1, 1], col: 'gold', w: 6 }] }, 1), S(T(846, 196, '$\\times5$', null, 'gold', 21), 1), S({ t: 'plane', x: 590, y: 120, w: 330, h: 340, u: 31, ox: 690, oy: 320, grid: false, lines: [{ d: [1, -2], col: 'violet', dash: [8, 7] }], vecs: [{ v: [2, -4], col: 'violet', w: 2.4 }, { v: [1, -2], col: 'violet', w: 6 }] }, 2), S(T(768, 436, '$\\times2$', null, 'violet', 21), 2)],
          steps: [
            { s: '$\\lambda^2-7\\lambda+10 = 0$: $\\;\\lambda = 5$ or $2$', why: 'trace $7$, determinant $12-2 = 10$', n: 'The trace is seven. The determinant is twelve minus two: ten. So lambda is five, or two.' },
            { s: '$\\lambda = 5$: $\\;-x+y = 0$, so $(1, 1)$', why: '$A-5I$ has rows $(-1, 1)$ and $(2, -2)$', n: 'Take five off the diagonal. Both rows say the same thing: y equals x. So one, one.' },
            { s: '$\\lambda = 2$: $\\;2x+y = 0$, so $(1, -2)$', why: '$A-2I$ has rows $(2, 1)$ and $(2, 1)$', n: 'Take two off instead. Now two x plus y is zero. So one, minus two. If the two rows disagree, your eigenvalue is wrong.' },
            { s: 'Check: $A(1, -2) = (2, -4)$', why: 'multiply once, and you know', n: 'And check one, by multiplying. Two, minus four. Twice what you put in.' } ] },
        { k: 'tip', warn: true, h: 'Do not tidy the matrix first', wrong: 'Row reduce $A$, then take the eigenvalues off the staircase',
          p: 'Row moves keep the solutions of $A\\mathbf x = \\mathbf b$. They change the eigenvalues. Only a matrix that is triangular already has them on its diagonal.',
          n: "Here's a habit from topic one that breaks everything: row reducing first. Row moves keep solutions, but they change eigenvalues. Only if the matrix came to you triangular are they sitting on the diagonal.", strikeAt: 1 },
        { k: 'q', q: 'A $3\\times3$ matrix has determinant $0$ and trace $5$, and $A\\mathbf v = 2\\mathbf v$ for some $\\mathbf v \\ne \\mathbf 0$. Its eigenvalues are', qn: 'A three by three matrix has determinant zero and trace five, and it doubles some arrow. What are its eigenvalues?',
          o: ['$2, 5, 0$', '$2, 3, 0$', '$2, 2, 1$', 'Not enough to tell'], c: 1, a: '$2$, $3$ and $0$',
          w: ['Determinant $0$: the product is $0$, so one eigenvalue is $0$', 'One is $2$, and the sum is $5$: the last is $3$', '$2, 2, 1$ has the right sum, but the product is $4$'],
          an: "Two, three and zero. Their product is the determinant, so one of them is zero. Another is two. And they add up to five, so the last is three." },
      ] },

      { t: 'Turn them into axes', sub: 'Why powers become easy', s: [
        fx('Split it, and no part turns',
          "Now the payoff. Take any arrow you like. It isn't an eigenvector, so the matrix will turn it. But build it out of two that don't turn: some gold, and some violet. Apply the matrix. The gold part doubles, and the violet part halves. Again. And again. The green arrow swings round, but underneath, it's only two numbers, each multiplying on its own.",
          [T(630, 160, '$\\mathbf x = \\mathbf v_1+\\mathbf v_2$', 3, 'ink', 25), T(630, 235, '$A\\,\\mathbf x = 2\\,\\mathbf v_1+\\tfrac12\\mathbf v_2$', 5, 'ink', 25), T(630, 318, 'after $k$ steps:', 8, 'dim', 20), T(630, 372, '$2^k\\,\\mathbf v_1+\\left(\\tfrac12\\right)^k\\mathbf v_2$', 8, 'lime', 25), { t: 'hl', x: 615, y: 342, w: 262, h: 62, at: 8.4 }],
          (g, q) => {
            const { K, C, at, on } = q, u = 42, X0 = 200, Y0 = 375, k = [4, 6, 7].reduce((s, a) => s + ease(at(a) / 1.5), 0), a = .55 * Math.pow(2, k), b = -1.9 * Math.pow(.5, k), p = [2 * a * u, -a * u], z = [b * u, b * u], e = on(1), s = on(3);
            g.save(); clip(g); axes(g, q, X0, Y0, s);
            if (s > 0) { g.globalAlpha *= s; K.arrow(g, X0, Y0, X0 + p[0], Y0 + p[1], C.gold, 5); K.arrow(g, X0, Y0, X0 + z[0], Y0 + z[1], C.violet, 5); K.line(g, X0 + p[0], Y0 + p[1], X0 + p[0] + z[0], Y0 + p[1] + z[1], C.violet, 2, [6, 6]); K.line(g, X0 + z[0], Y0 + z[1], X0 + p[0] + z[0], Y0 + p[1] + z[1], C.gold, 2, [6, 6]); g.globalAlpha /= s; }
            K.arrow(g, X0, Y0, X0 + (p[0] + z[0]), Y0 + (p[1] + z[1]), C.green, 4.5, e); g.restore();
          }),
        fx('The biggest one wins',
          "So what happens in the long run? Here are arrows pointing every way there is, all drawn the same length. Apply the matrix, and they lean. Apply it again. And again. They all end up along the gold line, one way or the other. Doubling beats halving. In the end, the eigenvalue with the largest size wins.",
          [T(630, 180, 'directions of $A^k\\mathbf x$', 1, 'green', 23), T(630, 320, '$\\lambda = 2$ beats $\\lambda = \\tfrac12$', 6, 'gold', 24), T(630, 380, 'largest $|\\lambda|$ wins', 7, 'lime', 24)],
          (g, q) => {
            const { K, C, at, on } = q, X0 = 310, Y0 = 318, k = [2, 3, 4].reduce((s, a, i) => s + (i > 1 ? 2 : 1) * ease(at(a) / (i > 1 ? 2.4 : 1.4)), 0), e = on(1); g.save(); clip(g); axes(g, q, X0, Y0, 1);
            for (let i = 0; i < 28; i++) { const w = (i + .35) / 28 * TAU, x = Math.cos(w), y = Math.sin(w), a = (x + y) / 3 * Math.pow(2, k), b = (x - 2 * y) / 3 * Math.pow(.5, k), vx = 2 * a + b, vy = a - b, L = Math.hypot(vx, vy); K.arrow(g, X0, Y0, X0 + vx / L * 190, Y0 - vy / L * 190, C.green, 2.6, e, 12); } g.restore();
            if (at(2) > 0) q.say(at(4) > 0 ? 'k = 4' : at(3) > 0 ? 'k = 2' : 'k = 1', 680, 242, C.ink, 24);
          }),
        { k: 'calc', h: 'The bikes, solved', q: 'Each night $10\\%$ of the north\'s bikes go south and $20\\%$ of the south\'s go north. All $600$ start in the south. How many are in the north after $k$ nights? When is that within one bike of $400$?',
          qn: 'Back to the bikes, all six hundred starting in the south. How many are in the north after k nights, and when is that within one bike of four hundred?',
          fig: [
            { t: 'graph', x: 640, y: 150, w: 260, h: 260, xr: [0, 660], yr: [0, 660], fns: [{ f: '600-x', col: 'dim', a: 0, b: 600, w: 2 }] }, T(900, 462, 'north', null, 'gold', 18, 'r'), T(628, 128, 'south', null, 'blue', 18), T(630, 173.6, '$600$', null, 'dim', 17, 'r'), T(876, 434, '$600$', null, 'dim', 17, 'c'), { t: 'circle', x: 640, y: 173.6, r: 8, fill: 'green', col: 'green' },
            S({ t: 'line', x1: 640, y1: 410, x2: 890, y2: 285, col: 'gold', dash: [8, 7], w: 2.4 }, 1), S(T(874, 268, '$(2, 1)$', null, 'gold', 20, 'c'), 1), S({ t: 'circle', x: 797.6, y: 331.2, r: 8, fill: 'lime', col: 'lime' }, 2), S(T(838, 350, '$(400, 200)$', null, 'lime', 19), 2), ...[1, 2, 3, 4, 5].map(k => { const n = exact(0, k); return S({ t: 'circle', x: 640 + n * 260 / 660, y: 410 - (600 - n) * 260 / 660, r: 5, fill: 'green', col: 'green' }, 3); })],
          steps: [
            { s: '$M = \\begin{pmatrix}0.9&0.2\\\\0.1&0.8\\end{pmatrix}$: $\\;\\lambda = 1$ and $0.7$', why: 'columns add to $1$, so $1$ is an eigenvalue; the trace is $1.7$', n: "One night is this matrix. Each column adds up to one, because no bike gets lost, and that always gives the eigenvalue one. The trace is one point seven, so the other is nought point seven." },
            { s: '$(2, 1)$ for $1$, and $(1, -1)$ for $0.7$', why: '$-0.1x+0.2y = 0$, and $0.2x+0.2y = 0$', n: 'The eigenvectors are two, one, and one, minus one. Two to one: there is your four hundred and two hundred already.' },
            { s: '$(0, 600) = 200\\,(2, 1)-400\\,(1, -1)$', why: 'the start, split into the two', n: 'Now split the start. Two hundred of the first, minus four hundred of the second.' },
            { s: 'North after $k$ nights: $400-400\\,(0.7)^k$', why: 'the first part stays; the second shrinks', n: 'The first part never changes. The second shrinks to seventy percent, every night. So that is the forgetting.' },
            { s: '$k > \\dfrac{\\ln 400}{-\\ln 0.7} = 16.8$: $\\;17$ nights', why: 'the second eigenvalue sets the speed', n: 'Within one bike means four hundred times nought point seven to the k is under one. Take logs: seventeen nights.' } ] },
        { k: 'draw', h: 'Graph paper that never tilts',
          n: "Here's all that in one picture. Draw graph paper along the two eigenvectors. Apply the matrix, and nothing tilts. So put the eigenvectors in the columns of P, and the eigenvalues down the diagonal of D. Then A is P, D, P inverse: change to this paper, stretch, change back. Multiply it by itself, and the P's in the middle cancel. Only D gets the power.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 422, u: 58, ox: 300, oy: 325, m0: [2, 1, 1, -1], seq: [{ m: [4, .5, 2, -.5], at: 2, dur: 2.6 }], gcol: 'lime', vecs: [{ v: [1, 0], col: 'gold', w: 6 }, { v: [0, 1], col: 'violet', w: 6 }], at: 1 },
            T(630, 150, '$P = \\begin{pmatrix}2&1\\\\1&-1\\end{pmatrix}$', 3, 'ink', 22), T(630, 242, '$D = \\begin{pmatrix}2&0\\\\0&\\tfrac12\\end{pmatrix}$', 3.5, 'ink', 22), T(630, 345, '$A = P\\,D\\,P^{-1}$', 4, 'lime', 27), T(630, 412, '$A^k = P\\,D^k\\,P^{-1}$', 6, 'gold', 27) ] },
        { k: 'draw', h: 'When there are not enough',
          n: "But are there always enough? Here's a shear. The floor stays, and everything above it slides. Along the floor, nothing changes. Every other arrow leans over. So lambda is one, twice over, with only one direction to go with it. And you can't make graph paper out of one direction. So when an eigenvalue repeats, count its directions first.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 422, u: 78, ox: 250, oy: 380, seq: [{ m: [1, 1, 0, 1], at: 2, dur: 3 }], vecs: [{ v: [2, 0], col: 'gold', w: 5 }, ...[[1.6, .7], [1, 1.5], [0, 1.8], [-1, 1.5], [-1.7, .8]].map(v => ({ v, col: 'green', w: 3 }))], at: 1 },
            T(630, 165, '$\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix}$', 1, 'ink', 25), T(630, 255, '$(1-\\lambda)^2 = 0$: $\\;\\lambda = 1, 1$', 5, 'ink', 22), T(630, 310, 'one direction: $(1, 0)$', 5.6, 'gold', 22), T(630, 385, 'no $P$, no $D$', 6, 'red', 24) ] },
        { k: 'q', q: '$A$ has the eigenvalues $2$ and $-3$. For most starts $\\mathbf x$, the vectors $A^k\\mathbf x$', qn: 'A matrix has the eigenvalues two and minus three. What happens to most arrows, as you apply it again and again?',
          o: ['line up with the eigenvector of $2$', 'line up with the eigenvector of $-3$, flipping each time', 'shrink to zero', 'settle halfway between'], c: 1, a: 'The line of $-3$, flipping each time',
          w: ['Size decides, not sign: $|-3| > |2|$', '$(-3)^k$ changes sign at every step, so the arrow jumps to the opposite side', 'They shrink to zero only if both sizes are below $1$'],
          an: "They line up with the eigenvector of minus three. It's the size that matters, and three beats two. The minus sign makes the arrow jump to the opposite side each time." },
      ] },

      { t: 'Fibonacci in one line', sub: 'A sequence is a matrix in disguise', s: [
        { k: 'draw', h: 'Hopping across a line',
          n: "One, one, two, three, five, eight. Each number is the sum of the two before. Put two neighbours in an arrow, and one small matrix gives you the next pair. Watch the pairs. They hop across this line, closer every time. It's an eigenvector, and its eigenvalue is the golden ratio: one point six one eight. The hopping comes from the other one, minus nought point six one eight. The minus swaps the side, and because it's smaller than one, it dies away.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 422, u: 59, ox: 90, oy: 475, grid: false, lines: [{ d: [PHI, 1], col: 'gold', dash: [9, 7], at: 4 }], vecs: fib.map((v, i) => ({ v, col: FC[i], lab: `(${v[0]}, ${v[1]})`, side: i % 2 ? -1 : 1, at: 2 + i * .42, lx: i % 2 ? -12 : i ? 14 : 0, ly: i ? 0 : 6 })), at: 1 },
            T(630, 160, '$\\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}\\begin{pmatrix}5\\\\3\\end{pmatrix} = \\begin{pmatrix}8\\\\5\\end{pmatrix}$', 2, 'ink', 24), T(630, 265, '$\\varphi = 1.618\\ldots$', 5, 'gold', 24), T(630, 335, '$\\psi = -0.618\\ldots$', 6, 'violet', 24) ] },
        { k: 'calc', h: 'The thirtieth, without the other twenty nine', q: 'Let $F_0 = 0$, $F_1 = 1$, and $F_{k+1} = F_k+F_{k-1}$. Find $F_{30}$.',
          qn: 'F nought is nought, F one is one, and each Fibonacci number is the sum of the two before. Find the thirtieth.',
          steps: [
            { s: '$A = \\begin{pmatrix}1&1\\\\1&0\\end{pmatrix}$: $\\;\\lambda^2-\\lambda-1 = 0$', why: 'trace $1$, determinant $-1$; the roots are $\\varphi$ and $\\psi$', n: 'The trace is one, the determinant minus one, so lambda squared minus lambda minus one is zero. The roots are phi and psi.' },
            { s: 'Eigenvectors $(\\varphi, 1)$ and $(\\psi, 1)$', why: 'the second row says $x = \\lambda y$', n: 'The second row says x is lambda y. So they are phi, one, and psi, one.' },
            { s: '$\\begin{pmatrix}1\\\\0\\end{pmatrix} = \\dfrac1{\\sqrt5}\\left[\\begin{pmatrix}\\varphi\\\\1\\end{pmatrix}-\\begin{pmatrix}\\psi\\\\1\\end{pmatrix}\\right]$', why: '$\\varphi-\\psi = \\sqrt5$', n: 'Split the start, one, nought. Take one away from the other, and divide by root five.' },
            { s: '$F_k = \\dfrac{\\varphi^k-\\psi^k}{\\sqrt5}$', why: 'each part grows by its own number; take the second entry', n: 'Apply the matrix k times, and look at the second entry. Phi to the k, minus psi to the k, over root five.' },
            { s: '$F_{30} = \\varphi^{30}/\\sqrt5$, rounded: $\\;832\\,040$', why: '$\\psi^{30}$ is about half a millionth', n: 'Psi to the thirty is about half a millionth, so drop it and round. Eight hundred and thirty two thousand and forty. All those root fives, and out comes a whole number.' } ] },
      ] },

      { t: 'Ranking the web', sub: 'The bikes again, with pages', s: [
        { k: 'draw', h: 'A crowd that clicks at random',
          n: "In nineteen ninety eight, two students wanted to put web pages in order. Imagine a crowd of bored people, clicking links at random for ever. Where do they pile up? It's the bikes again: columns that add to one, an eigenvalue of one, a balance. Now look at A and B. B has three links coming in, and A has only one. But A's comes from the busiest page, and B's come from pages nobody visits. So A wins, easily. The two students called it PageRank, and started Google with it.",
          items: [
            { t: 'net', nodes: WEB, P: GOO, per: 1.5, wait: 2, hide: .1, r: 30, read: true, at: 1 },
            T(660, 180, '$M\\,\\mathbf q = \\mathbf q$', 3, 'lime', 30), T(660, 232, 'entries add up to $1$', 3.6, 'dim', 20), T(660, 320, 'B: three links', 5, 'rose', 22), T(660, 365, 'A: one link, from C', 5.5, 'gold', 22), T(660, 435, '$0.41$ against $0.07$', 7, 'ink', 23) ] },
        { k: 'draw', h: 'Why it always settles',
          n: "Two things could spoil it. A page with no links would trap everyone. And two pages that only link to each other would bounce people to and fro for ever. So fifteen percent of the time, you get bored and jump to any page at all. Now there's exactly one balance, and every other eigenvalue has size at most nought point eight five. After fifty clicks, the error's three ten-thousandths of what it was. So nobody solves anything. You just keep multiplying.",
          items: [
            { t: 'circle', x: 120, y: 190, r: 27, col: 'rose', at: 1 }, { t: 'arrow', x1: 60, y1: 120, x2: 97, y2: 164, col: 'dim', at: 1 }, { t: 'arrow', x1: 60, y1: 260, x2: 97, y2: 216, col: 'dim', at: 1 }, T(166, 190, 'no way out', 1.3, 'rose', 21),
            { t: 'circle', x: 120, y: 370, r: 27, col: 'rose', at: 2 }, { t: 'circle', x: 290, y: 370, r: 27, col: 'rose', at: 2 }, { t: 'arrow', x1: 152, y1: 358, x2: 258, y2: 358, col: 'dim', at: 2 }, { t: 'arrow', x1: 258, y1: 382, x2: 152, y2: 382, col: 'dim', at: 2 }, { t: 'mover', x: '205+75*cos(2*t)', y: '370-12*sin(2*t)', r: 7, col: 'gold2', trail: 0, at: 2.3 }, T(205, 430, 'round for ever', 2.4, 'rose', 21, 'c'),
            T(60, 490, '$85\\%$ click a link, $15\\%$ jump anywhere', 3, 'lime', 21),
            { t: 'graph', x: 560, y: 170, w: 340, h: 280, xr: [0, 50], yr: [0, 1], fns: [{ f: '0.85^x', col: 'gold' }], trace: { x: '25*(1-cos(0.55*t))' }, at: 4.4, dur: 3 }, T(576, 138, 'error left', 4.4, 'gold', 20), T(912, 502, 'clicks', 4.4, 'dim', 19, 'r'), T(900, 474, '$50$', 4.4, 'dim', 18, 'c'), T(730, 474, '$25$', 4.4, 'dim', 18, 'c'), T(548, 172, '$1$', 4.4, 'dim', 18, 'r'), T(690, 250, '$0.85^{50} = 0.0003$', 5, 'ink', 22) ] },
        { k: 'q', q: 'A links to B and C. B links to C. C links to A. With no random jumps, which page comes last?', qn: 'A links to B and C, B links to C, and C links to A. With no random jumps, which page comes last?',
          fig: [{ t: 'net', nodes: [{ x: 750, y: 150, lab: 'A', col: 'gold' }, { x: 620, y: 360, lab: 'B', col: 'rose' }, { x: 880, y: 360, lab: 'C', col: 'lime' }], P: [[0, 0, 1], [.5, 0, 0], [.5, 1, 0]], run: false, size: false, r: 32 }],
          o: ['A', 'B', 'C', 'A and B tie for last'], c: 1, a: 'B, with $\\tfrac15$. A and C have $\\tfrac25$ each',
          w: ['$a = c$, $\\;b = \\tfrac12a$, $\\;c = \\tfrac12a+b$', 'So $(a, b, c) = (2, 1, 2)/5$', 'A and B have one link in each, but B gets only half of A\'s visitors'],
          an: "B comes last. A gets everyone who was on C. B gets only half of the people on A. So A and C have two fifths each, and B has one fifth. Counting links would have called A and B a tie." },
      ] },

      { t: 'When time flows', sub: 'From steps to systems of equations', s: [
        { k: 'eq', h: 'The same trick, without steps',
          lines: ['\\mathbf x\' = A\\,\\mathbf x', '\\text{try}\\quad \\mathbf x = e^{\\lambda t}\\,\\mathbf v:\\qquad \\lambda\\,e^{\\lambda t}\\mathbf v = e^{\\lambda t}A\\mathbf v', '\\mathbf x(t) = c_1e^{\\lambda_1t}\\,\\mathbf v_1+c_2e^{\\lambda_2t}\\,\\mathbf v_2'], box: 2, at: [1, 2, 4],
          note: 'In one piece: $\\;\\mathbf x(t) = e^{At}\\,\\mathbf x(0)$, with $\\;e^{At} = I+At+\\tfrac1{2!}A^2t^2+\\cdots$',
          n: "So far we've moved in steps: nights, clicks. What if two things change each other all the time, like rabbits and foxes? Try something that grows along one fixed direction. It works exactly when v is an eigenvector. Split the start as before, and each part grows or dies by its own exponential. You can even write the whole thing as e to the A t." },
        { k: 'draw', h: 'Three pictures from two numbers',
          n: "So two numbers draw the whole picture. Both negative: everything flows in. That's a node. One of each sign: in along one line, out along the other. Only points exactly on the blue line end up in the middle. That's a saddle. And if they're complex? Then there's no line to follow, so the flow turns, and the real part says in or out. Here it's negative, so it spirals in, like a swing with friction.",
          items: [
            { t: 'flow2', m: [-1, .4, .4, -1], x: 40, y: 115, w: 280, h: 330, u: 52, n: 8, at: 1 }, T(180, 480, 'both negative: node', 2, 'ink', 20, 'c'),
            { t: 'flow2', m: [.3, 1.1, 1.1, .3], x: 340, y: 115, w: 280, h: 330, u: 52, n: 8, at: 3 }, T(480, 480, 'one of each: saddle', 6, 'ink', 20, 'c'),
            { t: 'flow2', m: [-.35, -1.5, 1.5, -.35], x: 640, y: 115, w: 280, h: 330, u: 52, n: 8, at: 7 }, T(780, 480, 'complex: spiral', 8, 'ink', 20, 'c') ] },
        { k: 'q', q: 'What do the solutions of $\\mathbf x\' = \\begin{pmatrix}-1&-4\\\\1&-1\\end{pmatrix}\\mathbf x$ do?', qn: 'What do the solutions of this system do?',
          o: ['Flow straight in, without turning', 'Spiral in to zero', 'Spiral outwards', 'Go round closed loops for ever'], c: 1, a: 'They spiral in: $\\lambda = -1\\pm2i$',
          w: ['$\\lambda^2+2\\lambda+5 = 0$', 'The $2i$ makes it turn. The $-1$ makes it shrink, like $e^{-t}$', 'Closed loops need a real part of exactly $0$: trace $0$'],
          an: "They spiral in. The trace is minus two and the determinant is five, so lambda is minus one, plus or minus two i. The imaginary part turns it, and the minus one shrinks it." },
      ] },

      { t: 'Put it together', sub: 'A football, and an exam question', s: [
        { k: 'tip', oly: true, h: 'The football that remembers',
          p: 'A turn in space has $Q^{\\mathsf T}Q = I$ and $\\det Q = 1$. Then $Q-I = Q\\,(I-Q)^{\\mathsf T}$, so $\\det(Q-I) = \\det(I-Q) = (-1)^3\\det(Q-I)$. So it is $0$, and $\\lambda = 1$ is an eigenvalue: an axis.',
          n: "Put a football on the centre spot. Play a half, and put it back there. However it rolled, two opposite points on it are exactly where they started. Why? Every turn in space has the eigenvalue one. Take one off its diagonal, and the determinant turns out to equal minus itself, so it's zero. The eigenvector is an axis, and its two ends never moved." },
        { k: 'xq', ctx: '$A = \\begin{pmatrix}1&2\\\\3&2\\end{pmatrix}$ and $\\mathbf x_0 = \\begin{pmatrix}4\\\\1\\end{pmatrix}$.', ctxn: 'The matrix A and the starting vector, four, one, are on the board.',
          fig: [{ t: 'flow2', m: [.5, 1, 1.5, 1], x: 590, y: 275, w: 330, h: 235, u: 34, n: 9, speed: .5, eig: false }],
          parts: [
            { q: 'Find the eigenvalues of $A$, and an eigenvector for each.', qn: 'Find the eigenvalues of A, and an eigenvector for each.', m: 4,
              a: ['M1 $\\lambda^2-3\\lambda-4 = 0$', 'A1 $\\lambda = 4$ and $\\lambda = -1$', 'B1 $\\lambda = 4$: $\\;(2, 3)$', 'B1 $\\lambda = -1$: $\\;(1, -1)$'],
              an: 'Trace three, determinant minus four. So lambda is four, or minus one. The eigenvectors are two, three, and one, minus one. Any multiple earns the mark.' },
            { q: 'Find $A^5\\mathbf x_0$.', qn: 'Find A to the five, times that start.', m: 3,
              a: ['M1 $(4, 1) = (2, 3)+2\\,(1, -1)$', 'M1 $4^5 = 1024$ and $(-1)^5 = -1$', 'A1 $1024\\,(2, 3)-2\\,(1, -1) = (2046, 3074)$'],
              an: 'Split the start first. Then four to the five is one thousand and twenty four, and minus one to the five is minus one.' },
            { q: 'Solve $\\mathbf x\' = A\\mathbf x$ with $\\mathbf x(0) = \\mathbf x_0$. Which starts would go to zero instead?', qn: 'Solve the system x dash equals A x from the same start. Which starts would go to zero instead?', m: 3,
              a: ['M1 $c_1e^{4t}(2, 3)+c_2e^{-t}(1, -1)$', 'A1 $x = 2e^{4t}+2e^{-t}$, $\\;y = 3e^{4t}-2e^{-t}$', 'B1 only multiples of $(1, -1)$'], w: 'Check at $t = 0$: $x = 4$, $y = 1$, and $x\' = 8-2 = 6 = 4+2(1)$.',
              an: 'Same split, now with exponentials. It is a saddle, so only starts on the line of one, minus one go to zero.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$A\\mathbf v = \\lambda\\mathbf v$: a direction that is only stretched', '$\\det(A-\\lambda I) = 0$. Check the sum and the product', 'Split the start, and each part grows by its own $\\lambda$', '$A^k = P\\,D^k\\,P^{-1}$, if there are enough directions', 'Columns add to $1$: $\\lambda = 1$ is the balance', 'Flows: the sign says in or out; complex says it turns'],
          at: [0, 1, 2, 3, 4, 5],
          n: "An eigenvector only gets stretched. Find the numbers that make A minus lambda I go flat, then check the sum and the product. Split your start along those directions, and each part looks after itself. That gives you powers, if there are enough directions. When columns add to one, the balance belongs to the eigenvalue one, and the next one says how fast the past is forgotten. For a flow, the signs say in or out. So that's where the four hundred was hiding: in the arrow two, one." },
      ] },
    ] });
})();
