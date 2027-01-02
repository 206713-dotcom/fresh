// Linear algebra, topic 3 — Vector spaces. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the first basis vector and the row space green, the second rose, the null space blue, what comes out gold.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, arrow: K.arrow, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const M = (rows, x, y, at, s, o) => Object.assign({ t: 'mat', M: rows, x, y, s: s || 38, at }, o);
  const Ms = (rows, x, y, step, s, o) => Object.assign({ t: 'mat', M: rows, x, y, s: s || 34, step }, o);
  /* ---------- the photo: 40 by 40 dots, and the same photo in waves, eight dots by eight (the basis that JPEG uses) ---------- */
  const COS = Array.from({ length: 8 }, (_, u) => Array.from({ length: 8 }, (_, x) => (u ? .5 : Math.SQRT1_2 / 2) * Math.cos((2 * x + 1) * u * PI / 16)));
  let PH = null;
  function photo() {   // worked out once, when it is first drawn
    if (PH) return PH; const A0 = LA.picture(), A = A0.map((r, i) => r.map((v, j) => i < 20 && v === .9 ? A0[i][j ? j - 1 : 1] : v)), rows = [], back = (c, n) => { const keep = c.slice().sort((a, b) => Math.abs(b.a) - Math.abs(a.a)).slice(0, n), o = Array.from({ length: 8 }, () => new Array(8).fill(0)); keep.forEach(({ u, v, a }) => { for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) o[i][j] += a * COS[u][i] * COS[v][j]; }); return o; };
    const coef = (r, c) => { const o = []; for (let u = 0; u < 8; u++) for (let v = 0; v < 8; v++) { let a = 0; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) a += A[r + i][c + j] * COS[u][i] * COS[v][j]; o.push({ u, v, a }); } return o; };
    for (let i = 0; i < 40; i++) rows.push(new Array(40).fill(0)); for (let r = 0; r < 40; r += 8) for (let c = 0; c < 40; c += 8) back(coef(r, c), 12).forEach((R, i) => R.forEach((v, j) => { rows[r + i][c + j] = v; }));
    const rank = []; let z = 7; for (let i = 0; i < 1600; i++) { z = (z * 48271) % 2147483647; rank.push([z, i]); } rank.sort((a, b) => a[0] - b[0]); const ord = []; rank.forEach(([, i], k) => { ord[i] = k; });
    const B = coef(8, 16); return (PH = { A, W: rows, ord, block: A.slice(8, 16).map(r => r.slice(16, 24)), part: n => back(B, n) });
  }
  const CV = {};
  // a picture in squares; each one is painted once on a small canvas of its own and only drawn again when it changes
  function pic(g, name, key, D, x, y, w, a, smooth) {
    if (a <= 0) return; const h = D.length, n = D[0].length, H = w * h / n; if (typeof document === 'undefined') { LA.drawPix(g, D, x, y, w / n, a); return; }
    let c = CV[name]; if (!c) { c = CV[name] = document.createElement('canvas'); c.width = n; c.height = h; } if (c._k !== key) { c._k = key; const q = c.getContext('2d'); D.forEach((r, i) => r.forEach((v, j) => { q.fillStyle = LA.tone(v); q.fillRect(j, i, 1, 1); })); }
    g.save(); g.globalAlpha *= a; g.imageSmoothingEnabled = !!smooth; g.drawImage(c, x, y, w, H); g.strokeStyle = 'rgba(228,238,178,.5)'; g.lineWidth = 1.5; g.strokeRect(x, y, w, H); g.restore();
  }
  const P2 = [2, -1, 1, 1];

  BVL.add('linalg-t3', {
    title: 'Vector spaces',
    intro: 'Throw away four fifths of a photo and it is ruined. Do it in another language and you can hardly tell. What counts as a vector, how many numbers you really need, what a matrix loses, and how to choose the language that makes it all easy.',
    chapters: [
      { t: 'Throw away four fifths', sub: 'One photo, two languages', s: [
        fx('Four numbers in every five, gone',
          "Here's a tiny photo: sixteen hundred dots, so sixteen hundred numbers. Your phone's full, so let's throw away four in every five. On the left, I've done just that. What a mess. On the right, I've thrown away four in every five as well. Same photo, just as much thrown away. So why does that one look fine? Because I said it in another language first.",
          [T(240, 490, 'dots: $320$ of $1600$ kept', 2.4, 'ink', 20, 'c'), T(720, 490, 'another language: $300$ kept', 4.4, 'ink', 20, 'c')],
          (g, q) => { const { at, on, t } = q, P = photo(), s = on(1.6, 1.2), L = 340 - 240 * s, R = 340 + 240 * s, k = Math.floor(cl(at(2) / 2.6) * 32), m = Math.floor(cl(at(4) / 2.2) * 20), D = P.A.map((r, i) => r.map((v, j) => P.ord[i * 40 + j] >= 1600 - 40 * k ? 0 : v)), E = P.A.map((r, i) => r.map((v, j) => v + (P.W[i][j] - v) * m / 20)), a = on(0);
            pic(g, 'right', 'r' + m, E, R, 130, 280, a * (s > 0 ? 1 : 0)); pic(g, 'left', 'l' + k, D, L, 130, 280, a); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Spot a vector space, even one made of sounds', 'Say when a vector is wasted', 'Find a basis, and count dimensions', 'Say what a matrix loses, and what gets through', 'Change to a language that makes the problem easy'],
          n: "So this topic asks three things. What counts as a vector? How many numbers do you really need? And which language should you say them in?" },
      ] },

      { t: 'Anything you can add', sub: 'Sounds are vectors too', s: [
        fx('What is a vector, really?',
          "A vector used to be a list of numbers. But what did you ever do with one? You added it to another, or you stretched it. So look at sounds. Here's one note. Here's a second. Play them together, and the air simply adds them. Turn up the volume, and you've stretched the result. So a sound is a vector. So is a photo, or a polynomial, or a matrix. Whatever you can add and stretch, by the usual rules of algebra, lives in a vector space.",
          [T(640, 165, '$f$', 4, 'green', 25), T(640, 275, '$g$', 5, 'rose', 25), T(640, 425, '$f+g$', 6, 'gold', 25), T(740, 425, 'then louder', 7, 'dim', 20), T(700, 165, 'one note', 4, 'dim', 20), T(700, 275, 'a second', 5, 'dim', 20)],
          (g, q) => { const { on, t, C } = q, w = 1 + .7 * on(7, 1.4), f = x => 30 * Math.sin(.042 * x - 1.6 * t), h = x => 22 * Math.sin(.105 * x - 4 * t), row = (y, F, c, k, lw) => { if (k <= 0) return; g.save(); g.globalAlpha *= .4; q.line(g, 60, y, 600, y, C.dim, 1.2); g.restore(); g.strokeStyle = c; g.lineWidth = lw; g.lineJoin = 'round'; g.beginPath(); for (let x = 0; x <= 540 * k; x += 3) x ? g.lineTo(60 + x, y - F(x)) : g.moveTo(60, y - F(0)); g.stroke(); };
            row(165, f, C.green, on(4, 1.4), 3); row(275, h, C.rose, on(5, 1.4), 3); row(425, x => w * (f(x) + h(x)), C.gold, on(6, 1.4), 4); }),
        { k: 'draw', h: 'A place you cannot leave',
          n: "Some vector spaces sit inside bigger ones. The test is this: add or stretch, and you must never fall out. A line through zero passes. Go along it as far as you like, and you're still on it. A line that misses zero fails. Multiply by nought, and you've left. What about this corner, where nothing's negative? Adding is fine. But multiply by minus one, and you're out. Whatever passes is called a subspace. It has zero, it keeps sums, and it keeps multiples.",
          items: [
            ...[175, 480, 785].flatMap((x, i) => [{ t: 'line', x1: x - 130, y1: 280, x2: x + 130, y2: 280, col: 'dim', w: 1.5, at: [2, 4, 6][i] }, { t: 'line', x1: x, y1: 410, x2: x, y2: 135, col: 'dim', w: 1.5, at: [2, 4, 6][i] }]),
            { t: 'line', x1: 50, y1: 342.5, x2: 300, y2: 217.5, col: 'lime', w: 4, at: 2 }, { t: 'arrow', x1: 175, y1: 280, x2: '175+108*sin(0.9*t)', y2: '280-54*sin(0.9*t)', col: 'gold', w: 5, at: 2.5 },
            { t: 'line', x1: 355, y1: 272.5, x2: 605, y2: 147.5, col: 'lime', w: 4, at: 4 }, { t: 'arrow', x1: 480, y1: 280, x2: '480+76*(0.5+0.5*cos(1.2*t))', y2: '280-108*(0.5+0.5*cos(1.2*t))', col: 'gold', w: 5, at: 5 }, { t: 'circle', x: 480, y: 280, r: 7, fill: 'red', col: 'red', at: 5 },
            { t: 'rect', x: 785, y: 135, w: 130, h: 145, col: 'lime', fill: 'rgba(228,238,178,.14)', at: 6 }, { t: 'arrow', x1: 785, y1: 280, x2: '785+80*cos(1.1*t)', y2: '280-60*cos(1.1*t)', col: 'gold', w: 5, at: 8 },
            T(175, 445, 'stays in: yes', 3, 'lime', 22, 'c'), T(480, 445, 'loses zero: no', 5, 'red', 22, 'c'), T(785, 445, 'times $-1$: no', 8, 'red', 22, 'c'), T(480, 503, 'zero in,  sums stay,  multiples stay', 9.5, 'gold', 22, 'c') ] },
        { k: 'q', q: 'Which of these sets of polynomials, of degree at most $3$, is a subspace?', qn: 'Which of these sets of polynomials is a subspace?',
          o: ['those with $p(0) = 1$', 'those with $p(2) = 0$', 'those of degree exactly $3$', 'those with $p(0)\\ge0$'], c: 1, a: 'Those with $p(2) = 0$',
          w: ['If $p(2) = 0$ and $q(2) = 0$, then $(p+q)(2) = 0$ and $(cp)(2) = 0$', 'A and C do not contain the zero polynomial', 'D contains it, but multiply by $-1$ and you may fall out'],
          an: "B. If two polynomials are nought at two, so is their sum, and so is any multiple. A and C fail at once, because the zero polynomial isn't in them. D is sneaky. Zero's in, sums are fine, but minus one throws you out." },
      ] },

      { t: 'How many do you need?', sub: 'Waste, bases and dimension', s: [
        fx('The arrow that adds nothing',
          "Two arrows, in different directions. They reach the whole plane. Now add a third. What new places does it reach? None. You could get there already: one green, one red. So there's a walk you can take. Out along green, on along red, and home along gold, backwards. A round trip like that is the sign of waste. If the only way to end at home is never to leave, the arrows are independent.",
          [{ t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 92, ox: 280, oy: 450, grid: false, vecs: [{ v: [2, 1], col: 'green', lab: 'v₁', at: 0, w: 5 }, { v: [-1, 2], col: 'rose', lab: 'v₂', at: .4, w: 5, side: -1 }, { v: [1, 3], col: 'gold', lab: 'v₃', at: 2, w: 5, side: -1 }, { v: [-1, 2], from: [2, 1], col: 'rose', dash: true, at: 5 }], at: 0 },
            T(620, 190, '$\\mathbf v_3 = \\mathbf v_1+\\mathbf v_2$', 5, 'gold', 24), T(620, 250, '$\\mathbf v_1+\\mathbf v_2-\\mathbf v_3 = \\mathbf 0$', 7, 'ink', 23), T(620, 340, 'a round trip:', 8, 'rose', 22), T(620, 376, 'dependent', 8.2, 'rose', 24)],
          (g, q) => { const k = q.at(7); if (k <= 0) return; const s = (k / 1.5) % 3, i = Math.floor(s), f = ease(s - i), V = [[0, 0], [2, 1], [1, 3], [0, 0]], x = V[i][0] + (V[i + 1][0] - V[i][0]) * f, y = V[i][1] + (V[i + 1][1] - V[i][1]) * f; g.fillStyle = q.C.ink; g.beginPath(); g.arc(280 + 92 * x, 450 - 92 * y, 11, 0, 7); g.fill(); }),
        fx('Three arrows, one sheet',
          "In space, waste is harder to see. Here are three arrows, and no two of them line up. So they look fine. But walk round them. There! They all lie in one flat sheet, and we were looking at its edge. So one of them is wasted. You can't walk round everything, though, so use numbers. Put the arrows in as columns, and row reduce. They're independent if every column gets a pivot.",
          [T(640, 200, '$\\mathbf v_1 = (1, 1, 2)$', 1, 'green', 22), T(640, 245, '$\\mathbf v_2 = (2, 3, 1)$', 1.3, 'rose', 22), T(640, 290, '$\\mathbf v_3 = (1, 0, 5)$', 1.6, 'gold', 22), T(640, 385, 'independent means', 8, 'lime', 20), T(640, 420, 'three pivots', 8.3, 'lime', 23)],
          (g, q) => { const k = q.on(3, 2.6), w = q.at(5), yaw = -.85 + 1.338 * k + (w > 0 ? .55 * ease(w / 3) + .12 * Math.sin(Math.max(0, w - 3) * .7) : 0), a = q.at(5) > 0 ? q.on(5) : 0; LA.space3(g, { x: 320, y: 325, u: 78, R: 2, pit: .3, yaw, spin: 0, planes: a > 0 ? [{ n: [-5, 3, 1], d: 0, col: 'blue', op: .2 * a }] : [], vecs: [{ v: [.4, .4, .8], col: 'green', w: 5 }, { v: [.8, 1.2, .4], col: 'rose', w: 5 }, { v: [.4, 0, 2], col: 'gold', w: 5 }] }, q.on(0, 1.2) * 1, 9); }),
        { k: 'calc', h: 'Which one is wasted?', q: 'Are $\\mathbf v_1 = (1, 1, 2)$, $\\mathbf v_2 = (2, 3, 1)$ and $\\mathbf v_3 = (1, 0, 5)$ independent? If not, write one in terms of the others, and give a basis of their span.',
          qn: 'Are those three arrows independent? If not, write one of them using the others, and give a basis of their span.',
          fig: [Ms([[1, 2, 1], [1, 3, 0], [2, 1, 5]], 660, 130, 0, 34, { cols: ['green', 'rose', 'gold'] }), Ms([[1, 2, 1], [0, 1, -1], [0, -3, 3]], 660, 258, 1, 34, { hl: [[0, 0]] }), Ms([[1, 2, 1], [0, 1, -1], [0, 0, 0]], 660, 386, 2, 34, { hl: [[0, 0], [1, 1]] })],
          steps: [
            { s: 'Write them as columns', why: 'then $A\\mathbf x = \\mathbf 0$ asks for a round trip', n: 'Write them as columns. Now, any x that A sends to zero is a round trip.' },
            { s: '$R_2-R_1$ and $R_3-2R_1$', why: 'clear below the first pivot', n: 'Clear the first column, below the pivot.' },
            { s: '$R_3+3R_2$: column $3$ has no pivot', why: 'a free unknown, so they are dependent', n: "Clear the second. There's no pivot in column three, so they're dependent." },
            { s: '$x_3 = 1$, $\\;x_2 = 1$, $\\;x_1 = -3$', why: 'choose the free one, then read upwards', n: 'Choose x three to be one. Then x two is one, and x one is minus three.' },
            { s: '$\\mathbf v_3 = 3\\mathbf v_1-\\mathbf v_2$. Basis: $\\mathbf v_1, \\mathbf v_2$', why: 'check: $(3-2,\\;3-3,\\;6-1) = (1, 0, 5)$', n: 'So v three is three v one, minus v two. Check it. Yes. Throw it out, and the other two are a basis.' } ] },
        { k: 'def', term: 'Basis, and dimension',
          text: 'A basis is a list of independent vectors that reaches the whole space. So every vector has exactly one address in it. Every basis of a space has the same number of vectors: the dimension.',
          n: "Enough to reach everything, and nothing wasted: that's a basis. It gives every vector exactly one address. And every basis of a space has the same size, which we call its dimension. Why can't somebody find a bigger one? Because then the round trip has more unknowns than equations. Something's free, so something's wasted." },
        { k: 'q', q: 'Functions are vectors too. Which of these lists is dependent?', qn: 'Functions are vectors too. Which of these lists is dependent?',
          o: ['$1,\\; x,\\; x^2$', '$\\sin x,\\; \\cos x$', '$e^x,\\; e^{2x}$', '$1,\\; \\sin^2x,\\; \\cos^2x$'], c: 3, a: '$\\sin^2x+\\cos^2x-1 = 0$ for every $x$',
          w: ['That is a round trip: amounts $1$, $1$ and $-1$', 'In C, $e^{2x}$ is $e^x$ squared, which is not a number times $e^x$', 'Only adding, and multiplying by numbers, counts'],
          an: "D. Sine squared plus cos squared, take away one, is nought for every x. There's your round trip. C looks suspicious, because one is the other squared. But squaring isn't allowed. Only adding, and multiplying by a number." },
        fx('Every note of one pitch is an arrow',
          "Now try something that doesn't look like an arrow. Take all the waves of one pitch, however loud, wherever they start. There are endlessly many. But each one is some amount of cosine, plus some amount of sine. Two numbers, so it's an arrow. Turn it, and the wave slides along. Stretch it, and it gets louder. So that whole crowd has dimension two. They all solve y double dash equals minus y, and that's why two starting facts pin one down.",
          [T(360, 318, '$\\cos$', 4, 'green', 20), T(210, 137, '$\\sin$', 4, 'rose', 20, 'c'), T(700, 470, '$a\\cos x+b\\sin x$', 4, 'gold', 24, 'c'), T(210, 482, 'dimension $2$', 7, 'lime', 22, 'c')],
          (g, q) => { const { C } = q, O = [210, 300], U = 105, X = 440, W = 480, Y = 280, a5 = Math.max(0, q.at(5)), a6 = q.at(6), ph = .7 + .75 * (a5 - Math.max(0, a6)), r = 1 + (a6 > 0 ? .28 * Math.sin(1.6 * a6) : 0), a = r * Math.cos(ph), b = r * Math.sin(ph), k4 = q.on(4), wave = (F, c, w, k) => { if (k <= 0) return; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); for (let i = 0; i <= 120 * k; i++) { const x = i / 120 * 4 * PI, y = Y - 85 * F(x); i ? g.lineTo(X + i * W / 120, y) : g.moveTo(X, y); } g.stroke(); };
            q.line(g, X, Y, X + W, Y, C.axis || C.dim, 1.4);
            if (k4 <= 0) { const n = Math.floor(Math.max(0, q.at(2)) * 2.2) + 1; g.save(); for (let i = 0; i < Math.min(n, 9) && q.at(2) > 0; i++) { g.globalAlpha = .75 - .05 * i; const p = i * 2.4, s = .35 + .11 * ((i * 5) % 7); wave(x => s * Math.cos(x - p), [C.gold, C.lime, C.blue, C.violet][i % 4], 2.2, 1); } g.restore(); return; }
            g.save(); g.globalAlpha *= k4; q.line(g, O[0] - 145, O[1], O[0] + 145, O[1], C.dim, 1.6); q.line(g, O[0], O[1] + 145, O[0], O[1] - 145, C.dim, 1.6); q.line(g, O[0], O[1], O[0] + a * U, O[1], C.green, 5); q.line(g, O[0] + a * U, O[1], O[0] + a * U, O[1] - b * U, C.rose, 5); q.arrow(g, O[0], O[1], O[0] + a * U, O[1] - b * U, C.gold, 5); wave(x => a * Math.cos(x), C.green, 1.8, k4); wave(x => b * Math.sin(x), C.rose, 1.8, k4); wave(x => a * Math.cos(x) + b * Math.sin(x), C.gold, 4.4, k4); g.restore(); }),
        { k: 'q', q: 'What is the dimension of the space of polynomials of degree at most $3$ with $p(1) = 0$?', qn: 'Take the polynomials of degree at most three that are nought at one. What is the dimension of that space?',
          o: ['$1$', '$2$', '$3$', '$4$'], c: 2, a: '$4-1 = 3$',
          w: ['Without the condition the basis is $1, x, x^2, x^3$: dimension $4$, not $3$', 'One equation takes one dimension away. A basis: $\\;x-1,\\;(x-1)^2,\\;(x-1)^3$', '$2$ comes from starting at degree $3$ and forgetting the constants'],
          an: "Three. Without the condition you have one, x, x squared and x cubed. That's four. The condition is one equation, and it costs you one dimension. If you said two, you started from three, and forgot that constants count as well." },
      ] },

      { t: 'What does a matrix lose?', sub: 'Rank, and the four subspaces', s: [
        { k: 'draw', h: 'What arrives, and what is crushed',
          n: "Now give a matrix a whole plane, with one line drawn in blue. Everything lands on the gold line. That's all it can ever reach, and it's called the column space. And the blue line? It's gone, all of it, down to zero. What gets crushed to zero is called the null space. So two dimensions went in. One arrived, and one was lost. And it always adds up like that. The rank, which is what arrives, plus what's crushed, equals the number of columns.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 74, ox: 315, oy: 315, basis: 'bare', shape: [{ p: 'circle', col: 'gold' }], seq: [{ m: [.4, .8, .2, .4], at: 1, dur: 3.4 }], lines: [{ d: [-2, 1], col: 'blue', stay: false, w: 5, t: .2 }, { d: [2, 1], col: 'gold', w: 4, at: 2 }], at: 0 }, { t: 'circle', x: 315, y: 315, r: 9, fill: 'blue', col: 'blue', at: 4 },
            T(620, 150, 'gold: column space', 2, 'gold', 21), T(620, 190, 'blue: null space', 5, 'blue', 21), T(620, 285, 'in: $2$', 6, 'ink', 22), T(620, 322, 'arrived: $1$', 7, 'gold', 22), T(620, 359, 'crushed: $1$', 7.5, 'blue', 22), T(620, 440, '$1 + 1 = 2$ columns', 9, 'lime', 22), { t: 'hl', x: 600, y: 412, w: 334, h: 58, at: 9.5 } ] },
        fx('Which part gets through?',
          "Here's the same matrix, what goes in on the left, what comes out on the right. Slide x in the blue direction. The answer doesn't move at all. Slide it in the green direction, and now it does. That green line is the row space, the span of the rows. And it meets the blue one at a right angle. It has to. If A x is nought, then every row, dotted with x, gives nought. So every x splits in two: a green part that gets through, and a blue part that's lost.",
          [T(240, 128, 'in', 0, 'dim', 21, 'c'), T(720, 128, 'out', 0, 'dim', 21, 'c'), T(66, 490, 'null space', 1, 'blue', 20), T(300, 490, 'row space', 4, 'green', 20), T(720, 490, 'column space', 2, 'gold', 20, 'c')],
          (g, q) => { const { C } = q, u = 62, s = 1 / Math.sqrt(5), N = [-2 * s, s], R = [s, 2 * s], m1 = q.at(1), m3 = q.at(3), m8 = q.at(8); let n = .9, r = 1.3; if (m3 <= 0) n = .9 + (m1 > 0 ? 1.1 * Math.sin(1.15 * m1) * Math.min(1, m1) : 0); else { const d = m1 - m3; n = .9 + 1.1 * Math.sin(1.15 * d) * (1 - ease(m3 / 1)); r = 1.3 + (m8 > 0 ? 0 : .9 * Math.sin(1.3 * m3) * (q.at(6) > 0 ? 1 - ease(q.at(6)) : 1)); }
            const O = [240, 315], Q = [720, 315], ln = (o, d, c, w, L) => q.line(g, o[0] - d[0] * L, o[1] + d[1] * L, o[0] + d[0] * L, o[1] - d[1] * L, c, w); [O, Q].forEach(o => { q.line(g, o[0] - 180, o[1], o[0] + 180, o[1], 'rgba(159,179,164,.45)', 1.3); q.line(g, o[0], o[1] - 165, o[0], o[1] + 165, 'rgba(159,179,164,.45)', 1.3); });
            ln(O, N, C.blue, 3, 185); if (q.on(4) > 0) ln(O, R, C.green, 3, 165 * q.on(4)); ln(Q, [2 * s, s], C.gold, 3, 180 * q.on(.4)); const x = [n * N[0] + r * R[0], n * N[1] + r * R[1]], e = [O[0] + u * x[0], O[1] - u * x[1]];
            if (q.on(5) > 0) { const k = -20, a = [O[0] + R[0] * k, O[1] - R[1] * k], b = [a[0] + N[0] * k, a[1] - N[1] * k], c = [O[0] + N[0] * k, O[1] - N[1] * k]; g.save(); g.globalAlpha *= q.on(5); g.strokeStyle = C.ink; g.lineWidth = 2.4; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.lineTo(c[0], c[1]); g.stroke(); g.restore(); }
            if (q.on(8) > 0) { g.save(); g.globalAlpha *= q.on(8); const p = [O[0] + u * r * R[0], O[1] - u * r * R[1]]; q.arrow(g, O[0], O[1], p[0], p[1], C.green, 6); q.arrow(g, p[0], p[1], e[0], e[1], C.blue, 5); g.restore(); }
            q.arrow(g, O[0], O[1], e[0], e[1], C.ink, 4.5); q.say('x', e[0] - 16, e[1] - 14, C.ink, 23); const o = r * u; q.arrow(g, Q[0], Q[1], Q[0] + o * 2 * s, Q[1] - o * s, C.gold, 6); q.say('Ax', Q[0] + o * 2 * s + 8, Q[1] - o * s - 20, C.gold, 23); }),
        { k: 'calc', h: 'All four, from one reduction', q: 'Find bases of the four subspaces of $A = \\begin{pmatrix}1&3&0&2\\\\2&6&1&5\\\\3&9&1&7\\end{pmatrix}$.',
          qn: 'Find bases of the four subspaces of the matrix on the board.',
          fig: [Ms([[1, 3, 0, 2], [2, 6, 1, 5], [3, 9, 1, 7]], 640, 140, 1, 40, { hl: [[null, 0], [null, 2]] }), { t: 'text', x: 764, y: 285, s: '$R_2-2R_1,\\;R_3-R_1-R_2$', col: 'dim', px: 19, al: 'c', step: 0 }, Ms([[1, 3, 0, 2], [0, 0, 1, 1], [0, 0, 0, 0]], 640, 315, 0, 40, { hl: [[0, 0], [1, 2]] }), { t: 'text', x: 764, y: 118, s: '$A$', col: 'ink', px: 20, al: 'c', step: 1 }],
          steps: [
            { s: 'Reduce: pivots in columns $1$ and $3$, rank $2$', why: 'row $3$ is row $1$ plus row $2$, so it vanishes', n: 'Reduce it once. Row three is just row one plus row two, so it vanishes. Two pivots, so the rank is two.' },
            { s: 'Columns: $(1, 2, 3)$, $(0, 1, 1)$', why: 'the pivot columns of $A$ itself', n: 'For the column space, take columns one and three. Take them from A itself, not from the reduced one.' },
            { s: 'Rows: $(1, 3, 0, 2)$, $(0, 0, 1, 1)$', why: 'row moves only mix the rows, so the span is kept', n: 'For the row space, take the rows that are left. Two again. The rows always have the same rank as the columns.' },
            { s: 'Null: $(-3, 1, 0, 0)$, $(-2, 0, -1, 1)$', why: 'one for each free unknown: $4-2 = 2$', n: 'Two columns have no pivot, so there are two free unknowns. Set each one to one in turn. That gives the null space.' },
            { s: 'Left null: $(1, 1, -1)$', why: 'row $1$ $+$ row $2$ $-$ row $3$ $= \\mathbf 0$', n: 'And the fourth? That is the combination of rows that cancels. Row one, plus row two, minus row three.' } ] },
        { k: 'tip', warn: true, h: 'The wrong columns', wrong: 'Column space: $(1, 0, 0)$ and $(0, 1, 0)$, from the reduced matrix',
          p: 'Every column of $A$ has third entry $=$ first $+$ second. $(1, 0, 0)$ does not. The reduced matrix tells you which columns. The columns come from $A$.',
          n: "Lots of people copy the columns out of the reduced matrix. But one, nought, nought can't even be reached by A. Row moves change the columns. So the reduced matrix tells you which ones, and then you go back to A.", strikeAt: 1 },
        { k: 'q', q: '$A$ is $5\\times7$, and the solutions of $A\\mathbf x = \\mathbf 0$ have dimension $3$. Does $A\\mathbf x = \\mathbf b$ have a solution for every $\\mathbf b$?', qn: 'A is five by seven, and the solutions of A x equals zero have dimension three. Does A x equals b have a solution for every b?',
          o: ['Yes: there are more unknowns than equations', 'No: the rank is $4$', 'No: the rank is $2$', 'You cannot tell'], c: 1, a: 'No: rank $= 7-3 = 4$, and $\\mathbf b$ lives in $5$ dimensions',
          w: ['Seven dimensions go in, three are crushed, four arrive', 'Four dimensions cannot fill five', 'C takes $3$ from the rows. The budget counts columns: what goes in'],
          an: "No. Seven dimensions go in, three are crushed, so four arrive. And b lives in five. A is tempting, but extra unknowns don't help if they get crushed. C took three away from the rows. The budget is the number of columns, because that's what goes in." },
      ] },

      { t: 'Choose your language', sub: 'Change of basis', s: [
        { k: 'draw', h: 'One point, two names',
          n: "You and a friend look at the same gold point. You call it nought, three. She calls it one, two. Who's right? Both of you. She's just using other arrows. One of her green, and two of her red, and there you are. Put her arrows into a matrix, P, as columns. Then P times her numbers gives you yours. And to turn your numbers into hers, you need P inverse.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 92, ox: 315, oy: 440, basis: 'bare', seq: [{ m: P2, at: 5, dur: 2.2 }], vecs: [{ v: [1, 0], col: 'green', w: 7, at: 6 }, { v: [0, 2], from: [1, 0], col: 'rose', w: 7, at: 6.4 }, { v: [0, 3], stay: true, dot: 10, col: 'gold', at: 0 }], at: 0 },
            T(620, 145, 'you: $(0, 3)$', 1, 'ink', 22), T(620, 185, 'she: $(1, 2)$', 2, 'gold', 22), T(620, 276, '$P =$', 7, 'ink', 24), M([[2, -1], [1, 1]], 700, 236, 7, 40, { cols: ['green', 'rose'] }), T(620, 380, 'yours $= P\\,\\times$ hers', 8, 'lime', 23), T(620, 430, 'hers $= P^{-1}\\times$ yours', 9, 'lime', 23) ] },
        { k: 'q', q: 'Her arrows are $(2, 1)$ and $(-1, 1)$. What does she call your point $(4, 5)$?', qn: 'Her arrows are two, one, and minus one, one. What does she call your point four, five?',
          o: ['$(3, 9)$', '$(3, 2)$', '$(9, 6)$', '$(4, 5)$'], c: 1, a: '$P^{-1}\\begin{pmatrix}4\\\\5\\end{pmatrix} = \\tfrac13\\begin{pmatrix}1&1\\\\-1&2\\end{pmatrix}\\begin{pmatrix}4\\\\5\\end{pmatrix} = \\begin{pmatrix}3\\\\2\\end{pmatrix}$',
          w: ['Check: $3\\,(2, 1)+2\\,(-1, 1) = (4, 5)$', 'A is $P(4, 5)$: the translation the wrong way round', 'C forgot to divide by $ad-bc = 3$'],
          an: "Three, two. You're going from your language to hers, so it's P inverse. Check: three of the first, and two of the second, is four, five. A used P itself. It's built from her arrows, so everybody thinks it gives her numbers. It gives yours. And C forgot to divide by three." },
        { k: 'draw', h: 'The same movement, said better',
          n: "It works for movements as well. Here's a matrix: two, one, one, two. Watch what it does to this circle. It looks complicated. But look along these two directions. The gold one gets three times as long. The violet one doesn't change. So in those arrows, it's nothing but three and one, down the diagonal. To write that, read from the right: P turns her words into yours, A does the move, and P inverse turns it back.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 58, ox: 315, oy: 318, shape: { p: 'circle', col: 'lime' }, seq: [{ m: [2, 1, 1, 2], at: 2, dur: 2.6 }, { m: [1, 0, 0, 1], at: 4, dur: .9 }, { m: [2, 1, 1, 2], at: 5, dur: 2.6 }], vecs: [{ v: [1, 1], col: 'gold', w: 5.5, at: 4 }, { v: [1, -1], col: 'violet', w: 5.5, at: 4.3 }], at: 0 },
            T(620, 166, '$A =$', 1, 'ink', 24), M([[2, 1], [1, 2]], 700, 126, 1, 40), T(620, 296, '$B =$', 7, 'gold', 24), M([[3, 0], [0, 1]], 700, 256, 7, 40, { cols: ['gold', 'violet'] }), T(620, 410, '$B = P^{-1}A\\,P$', 8, 'lime', 27), { t: 'hl', x: 600, y: 380, w: 290, h: 60, at: 8.5 } ] },
        { k: 'calc', h: 'Ten times over', q: '$A = \\begin{pmatrix}2&1\\\\1&2\\end{pmatrix}$ triples $(1, 1)$ and leaves $(1, -1)$ alone. Find $A^{10}$.',
          qn: 'This A triples one, one, and leaves one, minus one, alone. Find A to the power ten, without doing ten multiplications.',
          fig: [{ t: 'plane', x: 580, y: 120, w: 350, h: 370, u: 56, ox: 730, oy: 330, shape: { p: 'circle', col: 'lime' }, vecs: [{ v: [1, 1], col: 'gold', w: 5 }, { v: [1, -1], col: 'violet', w: 5 }], seq: [{ m: [2, 1, 1, 2], t: 1.4, dur: 2.2 }] }],
          steps: [
            { s: '$P = \\begin{pmatrix}1&1\\\\1&-1\\end{pmatrix}$, $\\;B = \\begin{pmatrix}3&0\\\\0&1\\end{pmatrix}$', why: 'in these arrows the matrix is diagonal', n: 'Use those two arrows as your language. In it, A is just three and one.' },
            { s: '$A^{10} = P\\,B^{10}P^{-1}$', why: '$PBP^{-1}\\,PBP^{-1}\\cdots$: every $P^{-1}P$ in the middle is $I$', n: 'A is P B P inverse. Write that ten times in a row. Every P inverse meets a P, and they vanish. So you translate once, do it ten times, and translate back.' },
            { s: '$B^{10} = \\begin{pmatrix}59049&0\\\\0&1\\end{pmatrix}$', why: '$3^{10} = 59049$', n: 'Three to the ten is fifty nine thousand and forty nine. And one stays one.' },
            { s: '$A^{10} = \\begin{pmatrix}29525&29524\\\\29524&29525\\end{pmatrix}$', why: 'check: $(1, 1)$ must give $3^{10}$, and $29525+29524 = 59049$', n: 'Multiply out. Twenty nine thousand, five hundred and twenty five, and twenty four. Each row has to add up to three to the ten. It does.' } ] },
        { k: 'draw', h: 'Even the derivative is a matrix',
          n: "And polynomials? Take one, x and x squared as the basis. Differentiate one, and you get nought. The x gives one. The x squared gives two x. Write those down as columns, and there's calculus, in nine numbers. Try x squared minus two x. Its numbers are nought, minus two, one. Out comes minus two, two, nought. Two x minus two: the slope, all the way along.",
          items: [
            { t: 'graph', x: 80, y: 130, w: 430, h: 350, xr: [-1.5, 3.5], yr: [-4, 5], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[2, '2'], [4, '4'], [-2, '−2']], fns: [{ f: 'x^2-2*x', col: 'gold' }], trace: { f: 0, x: '1+1.5*sin(0.8*t)' }, at: 6 }, { t: 'graph', x: 80, y: 130, w: 430, h: 350, xr: [-1.5, 3.5], yr: [-4, 5], xt: [], yt: [], fns: [{ f: '2*x-2', col: 'rose', a: -1, b: 3.5 }], at: 9 },
            T(516, 346, '$x$', 6, 'dim', 19), T(176, 128, '$y$', 6, 'dim', 19), T(160, 200, '$p$', 6.5, 'gold', 23), T(455, 255, "$p'$", 9.3, 'rose', 23),
            T(690, 130, '$1$', 1, 'dim', 20, 'c'), T(752, 130, '$x$', 1, 'dim', 20, 'c'), T(814, 130, '$x^2$', 1, 'dim', 20, 'c'), M([[0, null, null], [0, null, null], [0, null, null]], 653, 152, 2, 40), M([[null, 1, null], [null, 0, null], [null, 0, null]], 653, 152, 3, 40), M([[null, null, 0], [null, null, 2], [null, null, 0]], 653, 152, 4, 40),
            T(620, 345, '$p = x^2-2x$', 6, 'gold', 22), T(620, 390, '$(0, -2, 1)\\to(-2, 2, 0)$', 8, 'ink', 21), T(620, 435, "$p' = 2x-2$", 9, 'rose', 22) ] },
      ] },

      { t: 'Back to the photo', sub: 'And an exam question', s: [
        fx('Sixty four patterns',
          "So here's what happened to that photo. Cut it into squares, eight dots by eight. Each square is a vector with sixty four numbers. In the language of dots, every one of them matters. So change the basis, to these sixty four patterns: waves, from slow to fast. Now build a square out of them, the biggest amounts first. After a dozen, you're nearly there. The rest are close to nought, so leave them out. That's the idea inside a JPEG.",
          [T(240, 470, 'the basis: $64$ patterns', 4, 'ink', 21, 'c'), T(600, 360, 'the real one', 5, 'dim', 19, 'c'), T(820, 360, 'rebuilt', 5, 'dim', 19, 'c')],
          (g, q) => { const P = photo(), k4 = q.on(4, 1.4), a = q.at(5), n = a > 0 ? [1, 2, 3, 4, 5, 6, 8, 10, 12][Math.min(8, Math.floor(a / .9))] : 0;
            if (q.at(4) < 1) { const z = q.on(1, 1.2), f = 1 - k4, S = 320, x0 = 80, y0 = 130; pic(g, 'whole', 'w', P.A, x0, y0, S, f, false); if (z > 0 && f > 0) { g.save(); g.globalAlpha *= z * f; for (let i = 1; i < 5; i++) { q.line(g, x0 + i * 64, y0, x0 + i * 64, y0 + S, 'rgba(228,238,178,.75)', 2); q.line(g, x0, y0 + i * 64, x0 + S, y0 + i * 64, 'rgba(228,238,178,.75)', 2); } const b = q.on(2); if (b > 0) { g.globalAlpha *= b; g.strokeStyle = q.C.gold; g.lineWidth = 4; g.strokeRect(x0 + 128, y0 + 64, 64, 64); } g.restore(); } }
            if (k4 > 0) { const D = []; for (let i = 0; i < 78; i++) { D.push(new Array(78).fill(.1)); } for (let u = 0; u < 8; u++) for (let v = 0; v < 8; v++) for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) D[u * 10 + i][v * 10 + j] = .5 + 2 * COS[u][i] * COS[v][j] * (u ? 1 : 1.3) * (v ? 1 : 1.3); pic(g, 'waves', 'v', D, 80, 130, 320, k4, false); }
            pic(g, 'block', 'b', P.block, 510, 150, 180, q.on(2)); if (n) { pic(g, 'part', 'p' + n, P.part(n), 730, 150, 180, 1); q.say(n === 1 ? '1 pattern' : n + ' patterns', 820, 410, q.C.gold, 27); } }),
        { k: 'tip', more: true, h: 'Logarithms that never mix',
          p: 'Allow only fractions as amounts. Are $\\log2$ and $\\log3$ independent? If $a\\log2+b\\log3 = 0$ with whole $a, b$, then $2^a3^b = 1$. Prime factors are unique, so $a = b = 0$. The same works for the logs of all the primes, so this space has no end of dimensions.',
          n: "Let only fractions count as amounts. Then are log two and log three independent? Suppose some of one, plus some of the other, is nought. Clear the fractions, undo the logs, and a power of two times a power of three is one. Prime factors are unique, so both powers are nought. So they're independent. And so are the logs of all the other primes." },
        { k: 'xq', ctx: '$\\mathbf v_1 = (1, 0, 1)$, $\\quad\\mathbf v_2 = (0, 1, 1)$, $\\quad\\mathbf v_3 = (1, 2, k)$.', ctxn: 'Three vectors are on the board. The last entry of the third one is k.',
          parts: [
            { q: 'Find the $k$ for which they are dependent.', qn: 'Find the k for which they are dependent.', m: 2, a: ['M1 $\\mathbf v_3 = 1\\,\\mathbf v_1+2\\,\\mathbf v_2$, from the first two entries', 'A1 $k = 1+2 = 3$'],
              an: 'The first two entries tell you the amounts: one of the first, two of the second. So the last entry has to be three.' },
            { q: 'For that $k$, give a basis of their span, and its dimension.', qn: 'For that k, give a basis of their span, and its dimension.', m: 2, a: ['B1 $\\mathbf v_1, \\mathbf v_2$ (or any two of the three)', 'B1 dimension $2$'],
              an: 'Throw out the wasted one. v one and v two are left, and neither is a multiple of the other. Dimension two: a plane.' },
            { q: '$A$ has these three columns, with $k = 3$. Find a basis of its null space.', qn: 'A has these three as its columns, with k equal to three. Find a basis of its null space.', m: 2, a: ['M1 $3-2 = 1$ dimension is crushed', 'A1 $(1, 2, -1)$, or any multiple but zero'],
              an: 'Three columns, rank two, so one dimension is crushed. You already know the round trip: one, two, minus one. That is the answer.' },
            { q: 'What are the coordinates of $(3, -1, 2)$ in the basis $\\mathbf v_1, \\mathbf v_2$?', qn: 'What are the coordinates of three, minus one, two, in that basis?', m: 1, a: ['B1 $(3, -1)$'], w: 'Two numbers, not three: the plane has dimension $2$.',
              an: 'Three, minus one. Two numbers, because it is a plane.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Anything you can add and stretch is a vector', 'A subspace: you cannot fall out', 'Dependent: there is a round trip home', 'Basis: everything reached, nothing wasted', 'What arrives $+$ what is crushed $=$ columns', 'Pick the language that suits: $B = P^{-1}AP$'],
          at: [0, 1, 2, 3, 4, 5],
          n: "If you can add it and stretch it, it's a vector. A subspace is a place you can't fall out of. If there's a round trip, something's wasted. A basis reaches everything, and its size is the dimension. What goes into a matrix either arrives, or it's crushed. And when a problem looks horrible, try saying it in other arrows first. That photo was never complicated. We were just describing it dot by dot." },
      ] },
    ] });
})();
