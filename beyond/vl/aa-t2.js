// Abstract algebra, topic 2 — Maps between groups. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what goes in gold, its partner blue, the kernel gold, rose and green the other heaps, answers lime, what fails rose.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const COL = ['gold', 'blue', 'rose', 'green'], INK = '#0a1914', DISC = '#17392f';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const circ = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const disc = (g, q, x, y, r, s, c, px) => { q.K.dot(g, x, y, r, c ? q.K.col(c) : DISC); q.say(s, x, y + 1, c ? INK : q.C.ink, px || r); };
  const steps = (at, L) => L.reduce((u, [k, d]) => u + ease(at(k) / d), 0);

  /* ---------- a walk (+1, +1) on a board of h rows and w columns that wraps round ---------- */
  function walk(g, q, x0, y0, s, h, w, u, c) {
    const { K, C } = q, L = h * w / (h % w === 0 || w % h === 0 ? Math.min(h, w) : 1), n = Math.min(Math.floor(u + 1e-6), L), f = ease(u - n), cc = K.col(c);
    for (let i = 0; i < h; i++) for (let j = 0; j < w; j++) { let k = -1; for (let m = 0; m < L; m++) if (m % h === i && m % w === j) k = m; const hit = k >= 0 && k <= n; g.fillStyle = hit ? cc : 'rgba(10,25,20,.7)'; g.fillRect(x0 + j * s + 2, y0 + i * s + 2, s - 4, s - 4); g.strokeStyle = 'rgba(228,238,178,.3)'; g.lineWidth = 1.4; g.strokeRect(x0 + j * s + 2, y0 + i * s + 2, s - 4, s - 4); if (hit) q.say(String(k), x0 + (j + .5) * s, y0 + (i + .5) * s + 1, INK, 24); }
    g.save(); g.beginPath(); g.rect(x0, y0, s * w, s * h); g.clip(); const i = n % h + (u < L ? f : 0), j = n % w + (u < L ? f : 0); [[0, 0], [h, 0], [0, w], [h, w]].forEach(([a, b]) => { g.strokeStyle = C.ink; g.lineWidth = 5; g.strokeRect(x0 + (j - b) * s + 5, y0 + (i - a) * s + 5, s - 10, s - 10); }); g.restore();
  }

  /* ---------- a parallelogram with a letter F on it, from the matrix [a b; c d] ---------- */
  const EFF = [[.28, .18], [.28, .82], [.76, .82], [.76, .67], [.45, .67], [.45, .57], [.64, .57], [.64, .43], [.45, .43], [.45, .18]];
  function para(g, K, x, y, s, M, c) {
    const P = z => { const a = z[0] - .5, b = z[1] - .5; return [x + s * (M[0] * a + M[1] * b), y - s * (M[2] * a + M[3] * b)]; }, sh = Q => { g.beginPath(); Q.forEach((z, i) => i ? g.lineTo(...P(z)) : g.moveTo(...P(z))); g.closePath(); }; g.save(); g.fillStyle = K.col(c); g.strokeStyle = K.col(c); g.lineWidth = 3.4; g.lineJoin = 'round'; sh([[0, 0], [1, 0], [1, 1], [0, 1]]); g.stroke(); g.save(); g.globalAlpha *= .2; g.fill(); g.restore(); sh(EFF); g.fill(); g.restore();
  }

  const MON = ['808 017 424 794 512 875', '886 459 904 961 710 757', '005 754 368 000 000 000'];
  const R8 = ring(8, 755, 285, 118), cu = ['120', '240'];

  BVL.add('aa-t2', {
    title: 'Maps between groups: what gets lost',
    intro: 'Two sticks that multiply by sliding, a number line rolled up into a clock, and a theorem that says exactly what a map forgets. At the end, the atoms of symmetry, and the largest loner of them all.',
    chapters: [
      { t: 'Two sticks that multiply', sub: 'The logarithm is a bridge', s: [
        fx('The slide rule',
          "Two sticks, and they can multiply. On each one, the number x is marked at a distance of log x from the end. Say you want two times three. Slide the top stick until its one stands over the two. Now find three on top, and look below it. Six. You added two lengths, and that multiplied the numbers. Three times three? Slide on. Nine. Engineers worked like this for over three hundred years. It works because the logarithm is a bridge between two groups.",
          [T(480, 502, '$\\log(xy) = \\log x+\\log y$', 11, 'lime', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X0 = 72, L = 560, lg = Math.log10, a = 1 * 10 ** (lg(2) * on(3, 1.6) + (lg(3) - lg(2)) * on(8, 1)), off = L * lg(a), stick = (x, y, h, fill, edge, up) => { g.fillStyle = fill; g.fillRect(x - 24, y, L + 48, h); g.strokeStyle = edge; g.lineWidth = 2.4; g.strokeRect(x - 24, y, L + 48, h); for (let i = 10; i <= 100; i++) { const v = i / 10, X = x + L * lg(v), big = i % 10 === 0, l = big ? 26 : i % 5 === 0 ? 17 : 10; if (!big && v > 5 && i % 2) continue; K.line(g, X, up ? y + h : y, X, up ? y + h - l : y + l, C.ink, big ? 2.6 : 1.2); if (big) q.say(String(v), X, up ? y + 25 : y + h - 23, C.ink, 25); } };
            stick(X0, 240, 78, '#3b3118', C.gold, false); stick(X0 + off, 162, 78, '#1b3a52', C.blue, true);
            const k = on(4, .8), xr = X0 + off + L * lg(3); fade(g, k, () => { K.line(g, xr, 206, xr, 276, C.lime, 5); g.strokeStyle = C.lime; g.lineWidth = 3; [[xr, 187], [xr, 295]].forEach(z => circ(g, ...z, 19, C.lime, 3)); });
            fade(g, on(3.4), () => { K.arrow(g, X0, 372, X0 + off, 372, C.gold, 4, 1, 12); q.say(`log ${at(8.5) > 0 ? 3 : 2}`, X0 + off / 2, 398, C.gold, 22); }); fade(g, k, () => { K.arrow(g, X0 + off, 372, xr, 372, C.blue, 4, 1, 12); q.say('log 3', (X0 + off + xr) / 2, 398, C.blue, 22); });
            if (at(5) > 0) q.say(at(9) > 0 ? '3 × 3 = 9' : at(7) > 0 ? '3 × 3 = ?' : '2 × 3 = 6', 480, 448, C.ink, 34);
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say when two groups are really the same', 'Find what a map crushes: its kernel', 'Calculate with heaps, and say when that is allowed', 'Use the first isomorphism theorem'],
          n: "Today you'll learn when two groups are secretly the same, what a bridge loses when they're not, and how to do sums with whole heaps of things." },
      ] },

      { t: 'One group, two names', sub: 'Homomorphism and isomorphism', s: [
        { k: 'def', term: 'Homomorphism',
          text: 'A map $\\varphi: G \\to H$ with $\\varphi(ab) = \\varphi(a)\\,\\varphi(b)$ for all $a, b$ in $G$. If it also hits every element of $H$ exactly once, it is an **isomorphism**, and we write $G \\cong H$.',
          n: "A homomorphism is a map phi from one group to another that keeps the multiplication. Combine first and then cross, or cross first and then combine: it's the same. If it also hits everything exactly once, it's called an isomorphism." },
        fx('A clock and four numbers',
          "Here's a clock with four hours. And here are four numbers with multiplication: one, i, minus one, and minus i. Add one on the left, and multiply by i on the right. One goes with i. Two, with minus one. Three, with minus i. Now test the bridge. Two plus three is five, and on this clock that's one. Minus one times minus i is i. And one does go with i. It's one group, with two names.",
          [T(250, 480, '$2+3 \\equiv 1$', 7, 'lime', 28, 'c'), T(710, 480, '$(-1)(-i) = i$', 8, 'lime', 28, 'c'), T(480, 480, '$\\leftrightarrow$', 9, 'lime', 34, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = steps(at, [[2.2, .9], [4, .8], [5, .8]]), A = ring(4, 250, 290, 112), ci = i => [710 + 112 * Math.cos(TAU * i / 4), 290 - 112 * Math.sin(TAU * i / 4)], t = at(7) > 0 ? 1 : 0, names = ['1', 'i', '−1', '−i'];
            circ(g, 250, 290, 112, C.axis); fade(g, on(1), () => { K.line(g, 556, 290, 864, 290, C.axis, 1.8); K.line(g, 710, 140, 710, 440, C.axis, 1.8); circ(g, 710, 290, 112, C.axis); });
            const done = u + .02, hot = (i, r) => t ? r === 0 ? i === 1 : i === 2 || i === 3 : i <= done; for (let i = 0; i < 4; i++) { const on1 = hot(i, 0) || (t && (i === 2 || i === 3)); disc(g, q, ...A(i), 27, String(i), t ? i === 1 ? 'lime' : i ? 'gold' : null : on1 ? 'gold' : null, 26); fade(g, on(1), () => disc(g, q, ...ci(i), 27, names[i], t ? i === 1 && at(8) > 0 ? 'lime' : i > 1 ? 'blue' : null : i <= done ? 'blue' : null, 26)); }
            if (at(2) > 0 && !t) { q.say('+1', 250, 291, C.gold, 34); q.say('× i', 760, 250, C.blue, 30); }
            if (!t) { const a = A(u), b = ci(u); circ(g, ...a, 33, C.ink, 4); fade(g, on(1), () => circ(g, ...b, 33, C.ink, 4)); }
          }),
        fx('Two clocks at once',
          "Take pairs: one clock with three hours, and one with four. Step both at once, and wrap round at the edges. Off you go. After twelve steps you've been everywhere, and only then are you home. So it's a clock with twelve hours in disguise. Now two hours, and four. One, two, three, four steps, and you're home already. Half the squares are never touched, so this isn't a clock with eight. Two clocks make one big clock exactly when their sizes share no factor.",
          [T(230, 430, '$\\mathbb Z_3\\times\\mathbb Z_4 \\cong \\mathbb Z_{12}$', 4, 'lime', 28, 'c'), T(710, 430, '$\\mathbb Z_2\\times\\mathbb Z_4 \\not\\cong \\mathbb Z_8$', 7, 'rose', 28, 'c'), T(480, 500, '$\\mathbb Z_m\\times\\mathbb Z_n \\cong \\mathbb Z_{mn}$ exactly when $\\gcd(m, n) = 1$', 8, 'gold', 24, 'c')],
          (g, q) => { const { at, on } = q, u = at(2) < 0 ? 0 : 12 * cl(at(2) / (at(2) - at(3) + 2 || 1)); walk(g, q, 70, 135, 80, 3, 4, u, 'gold'); fade(g, on(5), () => walk(g, q, 550, 175, 80, 2, 4, at(6) < 0 ? 0 : 4 * cl(at(6) / 2.6), 'blue')); }),
        { k: 'calc', h: 'Three groups with eight elements', q: '$\\mathbb Z_8$, $\\;\\mathbb Z_2\\times\\mathbb Z_4$ and $D_4$, the moves of a square, all have $8$ elements. Show that no two are isomorphic.',
          qn: 'The clock with eight hours, the pairs from a two clock and a four clock, and the moves of a square all have eight elements. Show that no two are isomorphic.',
          fig: [S(T(740, 112, 'elements of order $2$', null, 'dim', 19, 'c'), 0), { t: 'line', x1: 600, y1: 400, x2: 910, y2: 400, col: 'dim' }, ...[[650, 1, 'gold', '$\\mathbb Z_8$'], [755, 3, 'blue', '$\\mathbb Z_2\\times\\mathbb Z_4$'], [860, 5, 'rose', '$D_4$']].flatMap(([x, n, c, l], i) => [...Array.from({ length: n }, (_, j) => S({ t: 'rect', x: x - 35, y: 356 - 44 * j, w: 70, h: 38, col: c, fill: c }, i + 1)), T(x, 430, l, null, c, 21, 'c'), S(T(x, 334 - 44 * (n - 1), String(n), null, 'ink', 24, 'c'), i + 1)])],
          steps: [
            { s: 'An isomorphism keeps orders: count the elements of order $2$', why: '$a^2 = e$ gives $\\varphi(a)^2 = e$', n: 'To show that two groups differ, find something that one has and the other has not. An isomorphism keeps orders. So count the elements of order two.' },
            { s: '$\\mathbb Z_8$: only $4$, so $1$', why: '$4+4 = 8 \\equiv 0$', n: 'On the clock with eight hours, only four works. One.' },
            { s: '$\\mathbb Z_2\\times\\mathbb Z_4$: $(1,0), (0,2), (1,2)$, so $3$', why: 'double each to get $(0,0)$', n: 'Among the pairs there are three.' },
            { s: '$D_4$: $r^2$ and four flips, so $5$', why: 'every flip undoes itself', n: 'In the square, the half turn and all four flips. Five. One, three, five: three different groups.' } ] },
        { k: 'q', q: 'Which pair is isomorphic?', qn: 'Which of these pairs is isomorphic?',
          o: ['$\\mathbb Z_4$ and $\\mathbb Z_2\\times\\mathbb Z_2$', '$S_3$ and $\\mathbb Z_6$', '$\\mathbb Z_{15}$ and $\\mathbb Z_3\\times\\mathbb Z_5$', '$\\mathbb Z_{12}$ and $\\mathbb Z_2\\times\\mathbb Z_6$'], c: 2, a: '$\\mathbb Z_{15} \\cong \\mathbb Z_3\\times\\mathbb Z_5$',
          w: ['$3$ and $5$ share no factor, so $(1, 1)$ has order $15$', '$\\mathbb Z_2\\times\\mathbb Z_2$ has nothing of order $4$', '$S_3$, the shuffles of three things, is not abelian', '$2$ and $6$ share a factor: no element has order $12$'],
          an: "Fifteen, with three and five, because they share no factor. Two and two never give order four. S three is all the shuffles of three things, and there the order of moves matters. And two and six share a factor. The same size is never enough." },
      ] },

      { t: 'What gets crushed', sub: 'The kernel', s: [
        fx('Twelve hours, four places',
          "Most bridges lose something. Send each hour of the twelve hour clock to its remainder on dividing by four. Nought, four and eight all land on nought. That pile is the kernel: everything that gets crushed to the identity. One, five and nine land on one. And so on. Now look at the piles. Each is the kernel, shifted along, so they're all the same size. They're the slices from Lagrange. The kernel tells you exactly how much the map forgets.",
          [T(480, 160, '$\\varphi(n) = n$ modulo $4$', 6, 'lime', 29, 'c'), T(150, 502, '$\\ker\\varphi$', 3, 'gold', 27, 'c'), T(370, 502, '$1+\\ker\\varphi$', 7, 'blue', 23, 'c'), T(590, 502, '$2+\\ker\\varphi$', 7.3, 'rose', 23, 'c'), T(810, 502, '$3+\\ker\\varphi$', 7.6, 'green', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = [150, 370, 590, 810], go = [2, 4, 5, 5.5]; X.forEach((x, j) => fade(g, on(1), () => { g.strokeStyle = C.axis; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x - 62, 240); g.lineTo(x - 62, 428); g.lineTo(x + 62, 428); g.lineTo(x + 62, 240); g.stroke(); q.say(String(j), x, 458, C.ink, 28); }));
            for (let n = 0; n < 12; n++) { const j = n % 4, r = Math.floor(n / 4), e = ease((at(go[j]) - r * .35) / .9), x0 = 95 + 70 * n, x = mix(x0, X[j], e), y = mix(140, 402 - 55 * r, e) - 40 * Math.sin(Math.PI * e) * (e < 1 ? 1 : 0); disc(g, q, x, y, 24, String(n), e > .5 ? COL[j] : null, 24); }
          }),
        { k: 'eq', h: 'When nothing is lost',
          lines: ['\\varphi(a) = \\varphi(b)', '\\Longleftrightarrow\\;\\; \\varphi(ab^{-1}) = e', '\\Longleftrightarrow\\;\\; ab^{-1} \\in \\ker\\varphi', '\\varphi \\text{ is one to one} \\;\\Longleftrightarrow\\; \\ker\\varphi = \\{e\\}'], box: 3, at: [0, 1, 1.6, 2],
          n: "Suppose a and b land on the same point. Then a b inverse lands on e, so it's in the kernel, and that works backwards too. So if only e is crushed, no two elements ever meet. You check one point, and you know about all of them." },
        { k: 'calc', h: 'Count the bridges', q: 'How many homomorphisms are there from $\\mathbb Z_{12}$ to $\\mathbb Z_8$?', qn: 'How many homomorphisms are there from the clock with twelve hours to the clock with eight?',
          fig: [{ t: 'circle', x: 755, y: 285, r: 118, col: 'dim' }, ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => { const [x, y] = R8(i); return [{ t: 'circle', x, y, r: 24, fill: DISC, col: 'dim' }, T(x, y, String(i), null, 'ink', 22, 'c')]; }), T(755, 285, '$a = \\varphi(1)$', null, 'dim', 22, 'c'), ...[0, 2, 4, 6].map(i => S({ t: 'circle', x: R8(i)[0], y: R8(i)[1], r: 30, col: 'lime', w: 4 }, 2))],
          steps: [
            { s: '$\\varphi(1) = a$ fixes everything: $\\varphi(n) = na$', why: '$n = 1+1+\\cdots+1$', n: 'The clock is made from one. So as soon as you know where one goes, say to a, you know where everything goes.' },
            { s: '$12a \\equiv 0 \\pmod 8$', why: 'twelve ones make $0$ in $\\mathbb Z_{12}$', n: "But you can't choose freely. Twelve ones are nought on the left, so twelve a must be nought on the right." },
            { s: '$4a \\equiv 0$: $\\;a = 0, 2, 4, 6$', why: '$12 = 8+4$', n: 'Modulo eight, twelve is four. Four a is a multiple of eight exactly when a is even. Nought, two, four, six.' },
            { s: 'Four, and $4 = \\gcd(12, 8)$', why: 'from $\\mathbb Z_m$ to $\\mathbb Z_n$: $\\gcd(m, n)$', n: 'Four bridges. In general, it is the biggest factor the two clocks share.' } ] },
        { k: 'q', q: 'A homomorphism from $\\mathbb Z_7$ to $\\mathbb Z_{10}$', qn: 'What can you say about a homomorphism from the clock with seven hours to the clock with ten?',
          o: ['is one to one', 'sends everything to $0$', 'hits everything', 'does not exist'], c: 1, a: 'It sends everything to $0$',
          w: ['$\\gcd(7, 10) = 1$: there is only one homomorphism', 'The image is a subgroup, so its size divides $10$. It is also the number of slices, so it divides $7$', 'One to one would need $7$ elements inside $\\mathbb Z_{10}$: not a divisor', 'Crushing everything does keep the multiplication'],
          an: "Everything goes to nought. The size of the image divides ten, because it's a subgroup. It also divides seven, because it counts slices. Only one does both. Seven into ten looks as if it fits, but seven isn't a size that ten allows." },
      ] },

      { t: 'Heaps as numbers', sub: 'Normal subgroups and quotients', s: [
        fx('Roll up the number line',
          "Three o'clock stands for three, fifteen, twenty seven and minus nine, all at once. Watch the number line roll up. Every twelve, it meets itself. So each hour is a heap of numbers, and you do sums with heaps every day. Three o'clock plus eleven hours is two. Take other members, fifteen and minus one. That's fourteen, and still two o'clock. Whichever you pick, you end in the same heap. Does that always work?",
          [T(580, 190, '$3+12\\mathbb Z$', 3, 'gold', 30), T(580, 235, '$= \\{\\dots, -9, 3, 15, 27, \\dots\\}$', 3.2, 'gold', 22), T(580, 320, '$3+11 = 14 \\to 2$', 4, 'ink', 25), T(580, 365, '$15+(-1) = 14 \\to 2$', 5, 'ink', 25), T(580, 440, 'same heap every time', 7, 'lime', 24)],
          (g, q) => {
            const { K, C, at, on } = q, k = at(1) < 0 ? 0 : ease(at(1) / 4), R = 98, un = mix(17.5, TAU * R / 12, k), kp = TAU * k / 12 / un, X0 = 290, Y0 = mix(320, 318 - R, k), pos = n => { const s = n * un, f = s * kp, o = k * k * n / 12 * 30; return (k < .002 ? [X0 + s, Y0] : [X0 + Math.sin(f) / kp + o * Math.sin(f), Y0 + (1 - Math.cos(f)) / kp - o * Math.cos(f)]); };
            const P = []; for (let n = -12; n <= 35; n += .125) P.push(pos(n)); K.poly(g, P, 1, 'rgba(228,238,178,.42)', 2.4);
            if (at(3) > 0) fade(g, on(3), () => { const a = pos(-10), b = pos(35); K.line(g, X0 + 50, 318, X0 + 215, 318, 'rgba(232,189,98,.28)', 40); });
            for (let n = -12; n <= 35; n++) { const [x, y] = pos(n), h = ((n % 12) + 12) % 12 === 3; if (h) { K.dot(g, x, y, 15, C.gold); q.say(String(n).replace('-', '−'), x, y + 1, INK, 16); } else if (k > .85) { fade(g, (k - .85) / .15, () => { if (n >= 0 && n < 12) { K.dot(g, x, y, 14, DISC); q.say(String(n), x, y + .5, C.ink, 17); } else K.dot(g, x, y, 4, C.dim); }); } else { K.dot(g, x, y, 3.6, C.dim); if (n % 12 === 0) q.say(String(n).replace('-', '−'), x, y + 26, C.dim, 18); } }
          }),
        { k: 'draw', h: 'The same table, sorted twice',
          n: "Try the six moves of a triangle. On the left, the table is sorted by the slices of the three turns. Gold, and blue. Gold times blue is always blue. Blue times blue is always gold. So the two heaps make a tiny group of their own. On the right, the same table, sorted by the slices of e and one flip. What's gold times blue? Blue, or rose. It depends which members you pick. These heaps can't be multiplied.",
          items: [T(250, 118, 'slices of $\\{e, r, r^2\\}$', 1, 'ink', 20, 'c'), { t: 'table', g: 'D3', sub: [0, 1, 2], cx: 236, cy: 312, w: 356, dur: 1.5, at: 1 }, { t: 'hl', x: 262, y: 186, w: 152, h: 150, col: 'blue', at: 3 }, { t: 'hl', x: 262, y: 338, w: 152, h: 150, col: 'gold', at: 4 },
            T(724, 118, 'slices of $\\{e, s\\}$', 6, 'ink', 20, 'c'), { t: 'table', g: 'D3', sub: [0, 3], cx: 710, cy: 312, w: 356, dur: 1.5, at: 6 }, { t: 'hl', x: 686, y: 187, w: 99, h: 99, col: 'ink', at: 7 }, T(250, 517, 'a group with $2$ elements', 5, 'lime', 21, 'c'), T(724, 517, 'no group', 10, 'rose', 21, 'c')] },
        { k: 'eq', h: 'Normal subgroups',
          lines: ['(an)(bm) = ab\\,(b^{-1}nb)\\,m', 'b^{-1}nb \\in N \\quad\\text{for all } b \\in G,\\; n \\in N', '(aN)(bN) = abN'], box: 1, at: [1, 3, 4],
          note: '$N$ is then **normal**: $gN = Ng$. Two slices only: always normal.',
          n: "What does it take? Pick other members, a n and b m, and multiply. You want to land in the heap of a b, so the n has to slip past the b. That works if b inverse n b stays inside N, for every b. Then N is called normal, and the heaps form a group: the quotient, G over N. If N has only two slices, it always works, because then left and right agree." },
        { k: 'tip', warn: true, h: 'Heaps, not single elements', wrong: '$gN = Ng$ means $gn = ng$ for every $n$ in $N$.',
          p: 'Only the heaps are equal. In the triangle, $sr = r^2s$, not $rs$. But $s\\{e, r, r^2\\} = \\{e, r, r^2\\}s$.',
          n: "Don't read too much into that. It does not say that g swaps with each n. Flip and turn don't swap in the triangle: you come out at r squared, instead of r. But that's in the heap too. Only the heaps are equal.", strikeAt: 1 },
        { k: 'q', q: 'In $\\mathbb Z_{24}/\\langle6\\rangle$, where $\\langle6\\rangle = \\{0, 6, 12, 18\\}$, what is the order of the heap of $4$?', qn: 'Take the clock with twenty four hours, and divide by the subgroup of nought, six, twelve and eighteen. What is the order of the heap of four?',
          o: ['$6$', '$4$', '$3$', '$2$'], c: 2, a: '$3$: $\\;4+4+4 = 12$ is in $\\langle6\\rangle$',
          w: ['$4$ and $8$ are not in $\\langle6\\rangle$, but $12$ is', '$6$ is the order of $4$ in $\\mathbb Z_{24}$: now you are home sooner', '$4$ is the size of each heap', '$2$: $8$ is not a multiple of $6$'],
          an: "Three. Four, eight, twelve, and twelve is in the subgroup, which now counts as nought. In the full clock it would take six steps. In the quotient you're home as soon as you reach any of the four. Four is just the size of a heap." },
      ] },

      { t: 'The bridge theorem', sub: 'G over the kernel is the image', s: [
        fx('Each slice goes to one point',
          "Now put it together. A homomorphism cuts G into slices of the kernel. All of one slice lands on one point. And different slices land on different points. So count each slice as one thing, and the map loses nothing any more. That's the first isomorphism theorem: G over the kernel is the same group as the image.",
          [T(215, 475, '$G$', 0, 'ink', 27, 'c'), T(700, 430, 'image of $\\varphi$', 2, 'ink', 24, 'c'), T(480, 508, '$G/\\ker\\varphi \\;\\cong\\; \\operatorname{im}\\varphi$', 5, 'lime', 31, 'c'), T(85, 408, '$\\ker\\varphi$', 1, 'gold', 21, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, P = i => [700 + 120 * Math.cos(Math.PI / 2 + TAU * i / 4 * -1), 252 + 120 * Math.sin(Math.PI / 2 - TAU * i / 4)], go = [2, 3, 3.35, 3.7]; circ(g, 700, 252, 120, C.axis, 2.4);
            for (let j = 0; j < 4; j++) { const y = 408 - 83 * j, c = K.col(COL[j]), a = on(1 + j * .2); g.save(); g.globalAlpha *= mix(.25, 1, a); g.fillStyle = '#122f27'; g.fillRect(100, y - 38, 230, 76); g.strokeStyle = a > .3 ? c : C.dim; g.lineWidth = 2.6; g.strokeRect(100, y - 38, 230, 76); g.restore(); const p = P(j), k = on(go[j], .6); if (k > .5) K.dot(g, ...p, 20, c); else circ(g, ...p, 20, C.dim, 2);
              for (let i = 0; i < 12; i++) { const x0 = 127 + 35 * (i % 6) , y0 = y - 16 + 32 * Math.floor(i / 6), e = ease((at(go[j]) - i * .07) / 1.1), back = at(go[j]) > 0 ? 1 : 0; K.dot(g, x0, y0, 7, a > .4 ? c : C.dim); if (back && e < 1) K.dot(g, mix(x0, p[0], e), mix(y0, p[1], e), 7, c); }
              const b = on(4 + j * .12, .8); fade(g, b, () => K.arrow(g, 340, y, p[0] - 27, p[1], c, 3.4, b, 13)); }
          }),
        fx('What the determinant forgets',
          "Take every two by two matrix that you can invert, and send it to its determinant: how much it scales area. Determinants multiply, so that's a homomorphism. Its kernel is determinant one. Shear it, squeeze it, turn it: the area never changes. Here's the heap of determinant two. And minus one, where the letter comes out mirrored. Every heap is endless. But the heaps themselves multiply like plain numbers.",
          [T(170, 455, '$\\det = 1$: kernel', 2, 'gold', 23, 'c'), T(480, 455, '$\\det = 2$', 4, 'blue', 23, 'c'), T(790, 455, '$\\det = -1$', 5, 'rose', 23, 'c'), T(480, 508, '$GL_2/SL_2 \\;\\cong\\; \\mathbb R^{\\times}$, the numbers other than $0$', 7, 'lime', 25, 'c')],
          (g, q) => { const { K, t, on, at } = q, w = Math.max(0, at(3)), a = .42 * Math.sin(1.1 * w), h = .75 * Math.sin(.8 * w), th = .5 * Math.sin(.6 * w), e = Math.exp(a), c = Math.cos(th), s = Math.sin(th), B = [e, h / e, 0, 1 / e], M = [c * B[0] - s * B[2], c * B[1] - s * B[3], s * B[0] + c * B[2], s * B[1] + c * B[3]], r = Math.SQRT2; fade(g, on(0), () => para(g, K, 170, 275, 104, M, 'gold')); fade(g, on(4), () => para(g, K, 480, 275, 104, M.map(v => v * r), 'blue')); fade(g, on(5), () => para(g, K, 790, 275, 104, [-M[0], M[1], -M[2], M[3]], 'rose')); }),
        { k: 'calc', h: 'A circle divided by three', q: 'On the unit circle of complex numbers take $\\varphi(z) = z^3$. Find the kernel and the image. What does the theorem say?', qn: 'On the unit circle of complex numbers, phi sends z to z cubed. Find the kernel and the image. What does the theorem say?',
          fig: [{ t: 'circle', x: 660, y: 285, r: 82, col: 'gold' }, { t: 'circle', x: 860, y: 285, r: 82, col: 'blue' }, T(660, 405, '$z$', null, 'gold', 24, 'c'), T(860, 405, '$z^3$', null, 'blue', 24, 'c'), ...[0, 2.0944, 4.1888].map((p, i) => S({ t: 'circle', x: `660+82*cos(0.689083*t+${p})`, y: `285-82*sin(0.689083*t+${p})`, r: 10, fill: 'gold', col: 'gold' }, i ? 1 : 0)), S({ t: 'circle', x: '860+82*cos(2.067249*t)', y: '285-82*sin(2.067249*t)', r: 12, fill: 'blue', col: 'blue' }, 0)],
          steps: [
            { s: '$(zw)^3 = z^3w^3$: a homomorphism', why: 'complex numbers can be reordered', n: 'z w cubed is z cubed times w cubed, so it keeps the multiplication. The angle of z gets three times as big.' },
            { s: 'Kernel: $z^3 = 1$, angles $0^\\circ, 120^\\circ, 240^\\circ$', why: 'the three cube roots of $1$', n: 'The kernel is everything that cubes to one. Three points, a third of a turn apart. And any three points like that land together.' },
            { s: 'Image: the whole circle', why: 'the angle $\\theta$ comes from $\\theta/3$', n: 'Is every point hit? Yes. To reach an angle, start from a third of it.' },
            { s: 'circle $/\\,\\{1, \\omega, \\omega^2\\} \\cong$ circle', why: '$G/\\ker\\varphi \\cong \\operatorname{im}\\varphi$', n: 'So divide the circle by three of its points, and you get the circle back. With finite groups that could never happen.' } ] },
        { k: 'q', q: '$\\varphi: G \\to H$ hits all of $H$. $|G| = 48$ and $|H| = 8$. How big is the kernel?', qn: 'A homomorphism from G hits all of H. G has forty eight elements, and H has eight. How big is the kernel?',
          o: ['$6$', '$8$', '$40$', '$1$'], c: 0, a: '$48\\div8 = 6$',
          w: ['$|G|/|\\ker\\varphi| = |\\operatorname{im}\\varphi|$, so $|\\ker\\varphi| = 48\\div8$', '$8$ is the number of slices, not their size', '$40$ subtracts: slices divide', '$1$ would mean that nothing is lost, but $48$ elements cannot fit into $8$'],
          an: "Six. There's one slice for each of the eight points, so each slice holds six. Forty comes from taking away, but slices divide. And a kernel of one would squeeze forty eight elements into eight, with no two meeting." },
      ] },

      { t: 'The atoms of symmetry', sub: 'Simple groups, and a Monster', s: [
        { k: 'draw', h: 'Taking a group apart',
          n: "You can break up a number. Twenty four is two times two times two times three. Now break up the twenty four shuffles of four things. The even ones are normal, and leave two heaps. Inside those twelve sits a normal four, and leaves three heaps. And those four split into two and two. But some groups have no normal subgroup at all between e and the whole. They're called simple, and they're the atoms.",
          items: [{ t: 'boxes', list: [{ x: 120, y: 230, w: 150, h: 92, s: 'S4\n24', px: 21, col: 'gold', at: 2 }, { x: 350, y: 230, w: 150, h: 92, s: 'A4, even\n12', px: 21, col: 'gold', at: 3 }, { x: 580, y: 230, w: 130, h: 92, s: 'V4\n4', px: 21, col: 'gold', at: 4 }, { x: 740, y: 230, w: 90, h: 92, s: 'Z2\n2', px: 21, col: 'gold', at: 5 }, { x: 880, y: 230, w: 80, h: 92, s: 'e\n1', px: 21, col: 'gold', at: 5.4 }], links: [{ a: 0, b: 1, at: 3.2 }, { a: 1, b: 2, at: 4.2 }, { a: 2, b: 3, at: 5.2 }, { a: 3, b: 4, at: 5.5 }] },
            ...[[235, '$2$', 3.4], [470, '$3$', 4.4], [668, '$2$', 5.3], [814, '$2$', 5.6]].flatMap(([x, s, at]) => [{ t: 'circle', x, y: 352, r: 31, col: 'lime', at }, T(x, 352, s, at, 'lime', 29, 'c')]), T(480, 135, '$24 = 2\\times2\\times2\\times3$', 1, 'ink', 27, 'c'), T(45, 352, 'heaps left:', 3.4, 'dim', 20), T(480, 430, 'built from $2, 3, 2, 2$', 5.7, 'lime', 27, 'c'), T(480, 497, 'simple: cannot be broken up', 7, 'rose', 24, 'c')] },
        fx('The list, and the loner at the end',
          "Listing every atom took about a hundred authors, and tens of thousands of pages. Clocks of prime size. Even shuffles of five things or more. Sixteen families of matrix groups. And twenty six loners. The largest is called the Monster. Here's how many elements it has: more than there are atoms in the Earth. The smallest space it can act on with matrices has this many dimensions. Add one, and you get a number that John McKay spotted in quite another part of mathematics. Richard Borcherds proved it's no accident.",
          [T(70, 138, '$\\mathbb Z_p$, $p$ prime', 1, 'gold', 23), T(70, 184, '$A_n$, $\\;n \\ge 5$', 2, 'blue', 23), T(70, 230, '$16$ matrix families', 3, 'green', 23), T(70, 276, '$26$ loners', 4, 'rose', 23), T(650, 128, 'the Monster', 5, 'rose', 28, 'c'), T(650, 332, '$\\approx 8\\times10^{53}$', 6.5, 'ink', 24, 'c'), T(480, 436, '$196\\,883+1 = 196\\,884$', 8, 'lime', 33, 'c'), T(480, 492, '"moonshine": seen $1978$, proved by Borcherds', 9, 'dim', 20, 'c')],
          (g, q) => { const { C, at, on } = q; if (at(6) < 0) return; const n = Math.floor(at(6) / 2.4 * 71); let c = 0; MON.forEach((l, i) => { q.say(l.slice(0, Math.max(0, n - c)), 408, 185 + 44 * i, C.gold, 30, 'left'); c += l.length; }); }),
        { k: 'q', q: 'A homomorphism starts from a simple group $G$. It is', qn: 'A homomorphism starts from a simple group. What must it be?',
          o: ['always an isomorphism', 'one to one, or it crushes everything', 'always one to one', 'impossible'], c: 1, a: 'One to one, or it crushes everything',
          w: ['$\\varphi(gkg^{-1}) = \\varphi(g)\\,e\\,\\varphi(g)^{-1} = e$: a kernel is always normal', 'So in a simple group it is $\\{e\\}$ or all of $G$', 'One to one need not hit all of $H$, so it need not be an isomorphism', 'Sending everything to $e$ is always allowed'],
          an: "All or nothing. A kernel is always normal: take k in it, and g k g inverse lands on e as well. So here the kernel is only e, or everything. And one to one doesn't make it an isomorphism. It may miss part of H." },
        { k: 'tip', oly: true, h: 'Use a map to prove that something is missing',
          p: 'Show that $A_4$ ($12$ elements) has no subgroup $H$ of $6$. It would have $2$ slices, so it would be normal, with a quotient of $2$. Then every square lies in $H$. But each cycle of three is a square: $(1\\,2\\,3) = (1\\,3\\,2)^2$. There are $8$ of them, and $8 > 6$.',
          n: "Here's a proof to remember. Could the even shuffles of four things have a subgroup of six? It would have two slices, so it would be normal. In a quotient of two, every square is e. So every square lies in the six. But each cycle of three is a square, and there are eight of those. Eight won't fit into six." },
        { k: 'xq', ctx: 'On the clock $\\mathbb Z_{12}$ let $\\varphi(x) = 8x$ modulo $12$.', ctxn: 'On the clock with twelve hours, phi of x is eight x, modulo twelve.',
          fig: [...Array.from({ length: 12 }, (_, i) => { const [x, y] = ring(12, 760, 396, 100)(i); return [{ t: 'circle', x, y, r: 17, fill: DISC, col: 'dim' }, T(x, y, String(i), null, 'ink', 18, 'c')]; }).flat(), T(760, 396, '$x \\to 8x$', null, 'gold', 24, 'c')],
          parts: [
            { q: 'Show that $\\varphi$ is a homomorphism.', qn: 'Show that it is a homomorphism.', m: 2,
              a: ['M1 $\\varphi(x+y) = 8(x+y) = 8x+8y$', 'A1 $= \\varphi(x)+\\varphi(y)$ modulo $12$'],
              an: 'Eight times x plus y is eight x plus eight y. So adding first, or crossing first, gives the same.' },
            { q: 'Find the kernel and the image.', qn: 'Find the kernel and the image.', m: 3,
              a: ['M1 $8x$ is a multiple of $12$ when $x$ is a multiple of $3$', 'A1 $\\ker\\varphi = \\{0, 3, 6, 9\\}$', 'A1 $\\operatorname{im}\\varphi = \\{0, 4, 8\\}$'],
              an: 'Eight x is a multiple of twelve when x is a multiple of three. So the kernel is nought, three, six, nine. And the image is nought, four, eight.' },
            { q: 'What does the theorem say here? Could a homomorphism from $\\mathbb Z_{12}$ have an image with $5$ elements?', qn: 'What does the theorem say here? And could a homomorphism from this clock have an image with five elements?', m: 3,
              a: ['B1 $\\mathbb Z_{12}/\\{0, 3, 6, 9\\} \\cong \\{0, 4, 8\\}$', 'B1 $12\\div4 = 3$ elements each', 'B1 No: the size of the image divides $12$'], w: 'Name the quotient. "It is isomorphic" alone earns nothing.',
              an: 'The clock over the kernel is the image: twelve over four is three. Five is impossible, because the image has as many elements as there are slices, and that divides twelve.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Homomorphism: $\\varphi(ab) = \\varphi(a)\\varphi(b)$', 'Not isomorphic? Find one thing that differs', 'The kernel is what is crushed; its slices are the piles', 'Heaps multiply when $N$ is normal: $b^{-1}nb \\in N$', '$G/\\ker\\varphi \\cong \\operatorname{im}\\varphi$', 'Simple groups are the atoms'],
          at: [0, 1, 2, 3, 4, 5],
          n: "A homomorphism keeps the multiplication. To tell two groups apart, find one thing that differs. The kernel is what gets crushed. Heaps multiply if the subgroup is normal. G over the kernel is the image. And simple groups can't be taken apart. If you ever find an old slide rule in a drawer, you know what it is: an isomorphism, made of wood." },
      ] },
    ] });
})();
