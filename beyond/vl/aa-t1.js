// Abstract algebra, topic 1 — Groups. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the element in question gold, its partner blue, rose and green the other slices, answers lime, what fails rose.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step }), O = (o, more) => Object.assign(o, more);
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const COL = ['gold', 'blue', 'rose', 'green'], INK = '#0a1914', DISC = '#17392f';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const disc = (g, q, x, y, r, s, c, px) => { q.K.dot(g, x, y, r, c ? q.K.col(c) : DISC); q.say(s, x, y + 1, c ? INK : q.C.ink, px || r); };

  /* ---------- the square: matrices [a b; c d] with y up; r a quarter turn to the left, s the flip left and right ---------- */
  const mul = (A, B) => [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]], rot = a => [Math.cos(a), -Math.sin(a), Math.sin(a), Math.cos(a)], flip = k => [1 - 2 * k, 0, 0, 1];
  const EFF = [[-.42, -.62], [-.42, .62], [.46, .62], [.46, .34], [-.12, .34], [-.12, .1], [.28, .1], [.28, -.17], [-.12, -.17], [-.12, -.62]], ABCD = [[-1, 1], [1, 1], [1, -1], [-1, -1]];
  function tile(g, K, x, y, h, M, col, letters) {
    const P = z => [x + h * (M[0] * z[0] + M[1] * z[1]), y - h * (M[2] * z[0] + M[3] * z[1])], back = M[0] * M[3] - M[1] * M[2] < 0, c = col ? K.col(col) : back ? K.C.blue : K.C.gold, sh = (Q, f, w) => { g.beginPath(); Q.forEach((z, i) => i ? g.lineTo(...P(z)) : g.moveTo(...P(z))); g.closePath(); g.fillStyle = f; g.fill(); if (w) { g.strokeStyle = c; g.lineWidth = w; g.lineJoin = 'round'; g.stroke(); } };
    g.save(); sh(ABCD, '#122f27', 3.6); g.globalAlpha *= .9; sh(EFF, c); g.restore();
    if (letters) ABCD.forEach((z, i) => { const p = P([z[0] * 1, z[1] * 1]); K.dot(g, p[0], p[1], 18, i ? '#2b5245' : K.C.ink); K.label(g, 'ABCD'[i], p[0], p[1] + 1, i ? K.C.ink : INK, 20, 'center', '600'); });
  }
  const Q4 = TAU / 4, MOVE = [0, 1, 2, 3].map(i => rot(Q4 * i)).concat([0, 1, 2, 3].map(i => mul(rot(Q4 * i), flip(1)))), NAME = ['e', 'r', 'r²', 'r³', 's', 'rs', 'r²s', 'r³s'];

  /* ---------- a foot, a sock and a shoe ---------- */
  const FOOT = 'M-38,-150 L22,-150 L22,-22 C42,0 104,8 130,30 C148,46 138,60 116,60 L-34,60 C-56,58 -54,28 -44,8 Z', SOCK = 'M-43,-92 L27,-92 L27,-24 C46,-5 106,3 134,26 C154,44 144,65 117,65 L-36,65 C-62,63 -59,27 -48,7 Z', SHOE = 'M-60,-8 L30,-20 C50,8 112,2 144,28 C162,46 156,72 136,72 L-50,72 C-70,66 -70,22 -60,-8 Z';

  const L7 = ring(4, 755, 290, 105), ODD = [1, 7, 9, 3];
  BVL.add('aa-t1', {
    title: 'Groups: how to get back to the start',
    intro: 'Eight perfect shuffles put a deck of cards back in order, exactly. Behind that trick stands a short list of rules, and one theorem about equal slices. They also settle clocks, last digits, a puzzle with a prize and the number of necklaces.',
    chapters: [
      { t: 'Eight perfect shuffles', sub: 'A card trick with no trick in it', s: [
        fx('Fifty-two cards, in order',
          "Here's a deck of fifty two cards, in order. Each bar is a card, and a taller bar sits deeper in the deck. Cut it in the middle, and let the halves fall together one by one. Left, right, left, right. That's one perfect shuffle. And again. Three. Four. It's a mess. Five, six, seven. Now watch the last one. Eight, and the deck is back in order. Not nearly. Exactly.",
          [T(64, 502, 'top of the deck', 1, 'dim', 18), T(896, 502, 'bottom', 1, 'dim', 18, 'r'), T(896, 130, 'back in order', 12, 'lime', 26, 'r')],
          (g, q) => {
            const { K, C, at } = q, st = [[3, 1.5], [5, .9], [6, .8], [7, .8], [9, .7], [9.4, .7], [9.75, .7], [11, 1.5]]; let u = 0; st.forEach(([k, d]) => { u += cl(at(k) / d); }); const n = Math.floor(u + 1e-6), f = ease(u - n), pw = k => 2 ** k % 51, pl = (i, k) => i === 51 ? 51 : i * pw(k) % 51, X = p => 64 + p * 16;
            for (let i = 0; i < 52; i++) { const a = pl(i, n), b = n < 8 ? pl(i, n + 1) : a, h = 26 + i * 5.6, x = mix(X(a), X(b), f), up = a >= 26 ? 26 * Math.sin(Math.PI * f) : 0; g.fillStyle = `hsl(${40 + i * 4.4},68%,68%)`; g.fillRect(x, 478 - h - up, 13, h); }
            const cut = at(2) > 0 ? q.on(2, .6) * (1 - q.on(3.5, .5)) : 0; fade(g, cut, () => K.line(g, 478.5, 150, 478.5, 490, C.ink, 2.5, [8, 7])); K.line(g, 56, 480, 904, 480, C.axis, 2);
            if (at(3) > 0) q.say(`shuffles: ${Math.min(8, Math.floor(u + .5))}`, 64, 130, C.gold, 30, 'left');
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Tell a group from a fake, with four rules', 'Find the order of an element, and every subgroup of a clock', 'Use Lagrange\'s theorem, and find last digits with it', 'Say when any shuffle comes home', 'Count necklaces that look different'],
          n: "By the end, you'll work out that eight on paper, for any deck. And the same few lines count molecules." },
      ] },

      { t: 'Four rules', sub: 'What makes a group', s: [
        fx('Two moves, two orders',
          "Take a square with its corners marked. Turn it a quarter to the left. Call that r. Then flip it over, left to right. Call that s. Corner A has ended up bottom right. Now start again, but flip first. Then turn. This time, A is back where it began. Same two moves, other order, other result. So mind how you write it: the move on the right goes first. Turn, then flip, is s r.",
          [T(250, 474, 'turn, then flip', 3, 'dim', 20, 'c'), T(710, 474, 'flip, then turn', 6, 'dim', 20, 'c'), T(250, 512, '$s\\,r$', 11, 'gold', 28, 'c'), T(710, 512, '$r\\,s$', 11, 'gold', 28, 'c'), T(480, 292, '$\\ne$', 9, 'rose', 40, 'c')],
          (g, q) => {
            const { K, C, on } = q; [[250, mul(flip(on(3, 1.2)), rot(Q4 * on(1, 1.2))), 0], [710, mul(rot(Q4 * on(7, 1.2)), flip(on(6, 1.2))), 5.9]].forEach(([x, M, k]) => fade(g, k ? on(k) : 1, () => { g.strokeStyle = 'rgba(228,238,178,.3)'; g.lineWidth = 2; g.setLineDash([6, 6]); g.strokeRect(x - 112, 180, 224, 224); g.setLineDash([]); tile(g, K, x, 292, 112, M, null, 1); }));
            [[250, 3], [710, 6]].forEach(([x, k]) => { const a = on(k, .3) * (1 - on(k + .95, .4)); fade(g, a, () => K.line(g, x, 138, x, 440, C.blue, 3, [9, 7])); });
          }),
        { k: 'def', term: 'Group',
          text: 'A set $G$ with a way to combine two elements. **1** $ab$ is in $G$ (closed). **2** $(ab)c = a(bc)$. **3** There is an $e$ with $ea = ae = a$. **4** Each $a$ has an inverse: $aa^{-1} = a^{-1}a = e$. If also $ab = ba$ always, it is **abelian**.',
          n: "Here are the rules. One: combine two, and you're still on the list. Two: brackets don't matter. Three: one element does nothing. Call it e. Four: everything can be undone. That's a group. Nobody promised that a b equals b a. If it always does, the group is called abelian." },
        { k: 'draw', h: 'Two small times tables',
          n: "Now test some numbers. One to four, multiply, and keep the remainder on dividing by five. Two times three is six, which leaves one. So two and three undo each other. Every row has each number once. It's a group. Now one to three, and divide by four. Two times two is four, and that leaves nought. Nought isn't on the list! You've fallen out, so it's no group. That first rule is where most fakes get caught.",
          items: [
            T(252, 122, '$1$ to $4$, $\\times$ modulo $5$', 1, 'gold', 21, 'c'), { t: 'cells', x: 140, y: 190, cell: 62, rows: [['1', '2', '3', '4'], ['2', '4', '1', '3'], ['3', '1', '4', '2'], ['4', '3', '2', '1']], at: 1, marks: [{ r: 1, c: 2, col: 'lime', at: 2 }, { r: 2, c: 1, col: 'lime', at: 3 }] },
            ...[1, 2, 3, 4].flatMap((v, i) => [T(171 + 62 * i, 168, String(v), 1, 'gold', 20, 'c'), T(118, 221 + 62 * i, String(v), 1, 'gold', 20, 'c')]), T(264, 480, 'a group', 5, 'lime', 25, 'c'),
            T(705, 122, '$1$ to $3$, $\\times$ modulo $4$', 6, 'gold', 21, 'c'), { t: 'cells', x: 620, y: 190, cell: 62, rows: [['1', '2', '3'], ['2', '0', '2'], ['3', '2', '1']], cols: [[], [null, 'rose', null], []], at: 6, marks: [{ r: 1, c: 1, col: 'rose', at: 7 }] },
            ...[1, 2, 3].flatMap((v, i) => [T(651 + 62 * i, 168, String(v), 6, 'gold', 20, 'c'), T(598, 221 + 62 * i, String(v), 6, 'gold', 20, 'c')]), T(713, 480, 'not closed: no group', 9, 'rose', 25, 'c') ] },
        { k: 'q', q: 'Which of these is a group?', qn: 'Which of these is a group?',
          o: ['$0, 1, 2, 3, \\dots$ with $+$', 'all real numbers with $\\times$', '$1, 3, 5, 7$ with $\\times$ modulo $8$', '$1$ to $8$ with $\\times$ modulo $9$'], c: 2, a: '$1, 3, 5, 7$ with $\\times$ modulo $8$',
          w: ['$3\\cdot5 = 15 \\to 7$, and $3^2, 5^2, 7^2$ all leave $1$: closed, each its own inverse', 'With $+$, nothing in the list undoes $1$: $-1$ is missing', 'Real numbers: $0$ has no inverse. Leave it out and it works', 'Modulo $9$: $3\\cdot3 = 9 \\to 0$, and you fall out'],
          an: "One, three, five, seven. Each one squared leaves one, so each undoes itself. Counting numbers with plus have no minus one. Among the real numbers, nought can't be undone. And modulo nine, three times three is nought." },
        fx('Undo in the opposite order',
          "How do you undo two things? You put on your sock, then your shoe. To get back, you don't start with the sock. Shoe off first. Then the sock. So the inverse of a b is b inverse, a inverse: turned round. Put them side by side. In the middle, b meets b inverse, and they're gone. Then a meets a inverse, and only e is left.",
          [T(545, 165, '$b$: sock on', 1, 'blue', 22), T(545, 203, '$a$: then shoe on', 1.5, 'gold', 22), T(545, 275, '$(ab)^{-1} = b^{-1}a^{-1}$', 5, 'lime', 30), T(545, 360, '$a\\,b\\;b^{-1}a^{-1}$', 6, 'ink', 27), T(545, 415, '$= a\\,a^{-1}$', 7, 'ink', 27), T(545, 470, '$= e$', 8, 'lime', 27)],
          (g, q) => {
            const { K, C, on, at } = q, art = (d, x, y, fill, col, w) => { g.save(); g.translate(x, y); g.scale(1.45, 1.45); const p = new Path2D(d); g.fillStyle = fill; g.fill(p); g.strokeStyle = col; g.lineWidth = w || 2.4; g.lineJoin = 'round'; g.stroke(p); g.restore(); };
            art(FOOT, 215, 385, '#e6bd98', '#b98d66'); const a = on(1, 1), a2 = on(4, 1), b = on(1.55, 1), b2 = on(3, 1);
            fade(g, a * (1 - a2), () => { art(SOCK, 215, 385 + 70 * (1 - a) + 70 * a2, '#5d93c4', C.blue); K.line(g, 156, 385 + 70 * (1 - a) + 70 * a2 - 118, 251, 385 + 70 * (1 - a) + 70 * a2 - 118, C.ink, 4); });
            fade(g, b * (1 - b2), () => { const x = 215 + 110 * (1 - b) + 110 * b2; art(SHOE, x, 385, '#a67a2c', C.gold, 3); K.line(g, x - 74, 489, x + 200, 489, C.ink, 6); });
            if (at(1) > 0) q.say(at(3) < 0 ? at(1.5) < 0 ? 'b' : 'then a' : at(4) < 0 ? 'undo a' : 'then undo b', 250, 135, at(1.5) < 0 || at(4) > 0 ? C.blue : C.gold, 26);
          }),
        { k: 'calc', h: 'A proof with no numbers', q: 'In a group $G$, $x^2 = e$ for every $x$. Prove that $G$ is abelian.',
          qn: 'In some group, every element squared gives e. Prove that the group is abelian.',
          fig: [T(755, 125, 'one such group: $\\times$ modulo $8$', null, 'dim', 19, 'c'), { t: 'cells', x: 631, y: 165, cell: 62, rows: [['1', '3', '5', '7'], ['3', '1', '7', '5'], ['5', '7', '1', '3'], ['7', '5', '3', '1']], cols: [0, 1, 2, 3].map(i => [0, 1, 2, 3].map(j => i === j ? 'gold' : null)) }, S(T(755, 442, 'the same on both sides', null, 'lime', 18, 'c'), 3)],
          steps: [
            { s: '$x\\,x = e\\;$ means $\\;x = x^{-1}$', why: 'for every $x$ in $G$', n: 'If x times x is e, then x undoes itself. So every element is its own inverse.' },
            { s: '$ab = (ab)^{-1}$', why: '$ab$ is in $G$ too', n: 'And a b is an element like any other. So a b is its own inverse as well.' },
            { s: '$(ab)^{-1} = b^{-1}a^{-1}$', why: 'sock and shoe', n: 'Now undo it in the opposite order: b inverse, a inverse.' },
            { s: '$b^{-1}a^{-1} = ba$, so $ab = ba$', why: 'each is its own inverse', n: "But b inverse is just b, and a inverse is a. So a b equals b a. That covers every such group at once." } ] },
      ] },

      { t: 'How long until you are home?', sub: 'Order, loops and subgroups', s: [
        fx('Three walks round the clock',
          "The order of an element is how often you repeat it until you're home. On a clock, combining means adding hours. Go in steps of eight. Eight, four, nought. Home after three. Steps of nine. Home after four. Steps of five. That one visits every hour before it gets back. Why the difference? Eight and twelve share a factor of four, so you only land on every fourth hour. Divide twelve by the biggest factor they share, and there's the order.",
          [T(170, 440, 'order $3$', 4, 'gold', 24, 'c'), T(480, 440, 'order $4$', 6, 'blue', 24, 'c'), T(790, 440, 'order $12$', 8, 'rose', 24, 'c'), T(480, 500, '$n$ hours, steps of $k$: $\\;$order $n\\div\\gcd(n, k)$', 11, 'lime', 25, 'c')],
          (g, q) => {
            const { K, C, at } = q; [[170, 8, 3, 2, 4, 'gold'], [480, 9, 4, 5, 6, 'blue'], [790, 5, 12, 7, 9, 'rose']].forEach(([X, st, n, a, b, c]) => {
              const p = ring(12, X, 285, 108), u = at(a) < 0 ? 0 : n * cl(at(a) / (at(a) - at(b) || 1)), i = Math.min(n - 1, Math.floor(u)), f = ease(u - i), cc = K.col(c), P = Array.from({ length: n + 1 }, (_, j) => p(j * st)); g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, 285, 108, 0, TAU); g.stroke();
              if (u > 0) { if (u >= n && n < 12) { g.save(); g.globalAlpha *= .15; g.fillStyle = cc; g.beginPath(); P.forEach((z, j) => j ? g.lineTo(...z) : g.moveTo(...z)); g.fill(); g.restore(); } for (let j = 0; j < i; j++) K.line(g, ...P[j], ...P[j + 1], cc, 3.4); K.line(g, ...P[i], mix(P[i][0], P[i + 1][0], f), mix(P[i][1], P[i + 1][1], f), cc, 3.4); }
              const seen = new Set([0]); for (let j = 1; j <= n && j <= u + .02; j++) seen.add(j * st % 12); for (let h = 0; h < 12; h++) disc(g, q, ...p(h), 15, String(h), seen.has(h) && (h || u > 0) ? c : null, 16); 
            }); if (at(7) > 0) q.say('+5', 790, 135, C.rose, 26); if (at(5) > 0) q.say('+9', 480, 135, C.blue, 26); if (at(2) > 0) q.say('+8', 170, 135, C.gold, 26);
          }),
        fx('Every group inside the clock',
          "Each of those loops is a group living inside the clock: a subgroup. To test one, take any two members, a and b, and see whether a times b inverse is still inside. That covers all the rules. How many are there? The whole clock. Every second hour. Every third. Every fourth, and every sixth. And nought by itself. Six of them, one for each number that divides twelve. They're all made by one element, and a group like that is called cyclic.",
          [T(545, 160, 'Subgroup $H$ of $G$', 0, 'gold', 24), T(545, 205, 'a group inside the group', 0.5, 'dim', 20), T(545, 265, '$a, b \\in H \\;\\Rightarrow\\; ab^{-1} \\in H$', 1, 'ink', 24), T(545, 350, 'sizes $12, 6, 4, 3, 2, 1$', 9, 'lime', 24), T(545, 392, 'the divisors of $12$', 9.4, 'dim', 20), T(545, 465, 'cyclic: from one element', 10, 'gold', 22)],
          (g, q) => {
            const { K, C, on } = q, N = [[270, 145, 1, 4, 'ink'], [130, 255, 2, 5, 'gold'], [410, 255, 3, 6, 'blue'], [130, 365, 4, 7, 'rose'], [410, 365, 6, 7.5, 'green'], [270, 475, 12, 8, 'dim']], E = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [3, 5], [4, 5]];
            E.forEach(([a, b]) => { const A = N[a], B = N[b], d = Math.hypot(B[0] - A[0], B[1] - A[1]), k = 58 / d; fade(g, on(Math.max(A[3], B[3]), .7) * .7, () => K.line(g, mix(A[0], B[0], k), mix(A[1], B[1], k), mix(B[0], A[0], k), mix(B[1], A[1], k), C.dim, 2.4)); });
            N.forEach(([x, y, st, k, c]) => fade(g, on(k, .7), () => { const p = ring(12, x, y, 40), m = 12 / st, cc = K.col(c); g.strokeStyle = 'rgba(228,238,178,.25)'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, y, 40, 0, TAU); g.stroke(); if (m > 1) { g.beginPath(); for (let i = 0; i < m; i++) { const z = p(i * st); i ? g.lineTo(...z) : g.moveTo(...z); } g.closePath(); g.strokeStyle = cc; g.lineWidth = 2.6; g.stroke(); } for (let i = 0; i < 12; i++) { const on = i % st === 0; K.dot(g, ...p(i), on ? 6 : 3, on ? cc : 'rgba(159,179,164,.55)'); } q.say(String(m), x, y + 1, cc, 25); }));
          }),
        { k: 'q', q: 'On a clock with $24$ hours you go in steps of $10$. How many steps until you are first back at $0$?', qn: 'On a clock with twenty four hours, you go in steps of ten. How many steps until you are first back at nought?',
          o: ['$10$', '$12$', '$24$', '$2$'], c: 1, a: '$24\\div2 = 12$',
          w: ['$\\gcd(24, 10) = 2$, so the order is $24\\div2 = 12$', 'Check: $12\\cdot10 = 120 = 5\\cdot24$', '$24$ steps bring you home too, but for the second time', '$2$ is the shared factor, not the order'],
          an: "Twelve. Ten and twenty four share a factor of two, and twenty four over two is twelve. Twenty four steps do bring you home, but that's the second time." },
      ] },

      { t: 'Equal slices', sub: 'Lagrange\'s theorem', s: [
        fx('Cut a group into slices',
          "Here are all eight moves of the square, each drawn as what it does to a letter F. Pick a small subgroup: do nothing, and flip. Gold. Now take a move that's not in it, r, and put r in front of both. You get r, and r s: a slice, called a coset. Do the same with r squared, and with r cubed. Two more each time, and none turns up twice. Four slices of two. Could three of these be a subgroup? The slices would run three, six, nine. Eight doesn't fit.",
          [T(150, 448, '$H$', 1, 'gold', 25, 'c'), T(370, 448, '$rH$', 4.3, 'blue', 25, 'c'), T(590, 448, '$r^2H$', 5.3, 'rose', 25, 'c'), T(810, 448, '$r^3H$', 5.8, 'green', 25, 'c'), T(480, 505, '$8 = 4\\times2$', 7, 'lime', 28, 'c')],
          (g, q) => {
            const { K, C, on } = q, X = [150, 370, 590, 810], k = [1, 3.6, 5, 5.55];   // eight moves in a row, then each slice comes down
            MOVE.forEach((M, i) => { const c = i % 4, e = on(k[c], 1.2), xa = 95 + 110 * i, x = mix(xa, X[c] - 14, e), y = mix(146, i < 4 ? 275 : 380, e), h = mix(34, 44, e), cc = e > .5 ? K.col(COL[c]) : C.dim; fade(g, e * .5, () => { g.strokeStyle = C.dim; g.lineWidth = 1.6; g.setLineDash([5, 6]); g.strokeRect(xa - 34, 112, 68, 68); }); tile(g, K, x, y, h, M, e > .5 ? COL[c] : 'dim'); q.say(NAME[i], mix(xa, X[c] + 62, e), mix(200, y, e), cc, 23); });
          }),
        { k: 'q', q: 'In the square\'s group you do two different flips, one after the other. The result is', qn: 'You flip the square, and then flip it again over a different line. What do you get?',
          o: ['another flip', 'a turn', 'nothing: back at the start', 'it depends on the two flips'], c: 1, a: 'A turn',
          w: ['Turned over twice, the gold side is up again: so it is a turn', 'For example $s\\cdot rs = r^{-1}ss = r^3$', 'Nothing would need the same flip twice, as $ss = e$'],
          an: "A turn. Turn a square over twice, and its front is facing you again." },
        { k: 'eq', h: 'Why it always works',
          lines: ['ah = ah\' \\;\\Rightarrow\\; h = h\' \\qquad\\text{so } |aH| = |H|', 'ah = bh\' \\;\\Rightarrow\\; a = bh\'h^{-1} \\in bH \\qquad\\text{so } aH = bH', '|G| = (\\text{number of slices})\\cdot|H|', 'a^{|G|} = e \\quad\\text{for every } a \\text{ in } G'], box: 2, at: [0, 1, 2, 5],
          note: 'Lagrange: the size of a subgroup divides the size of the group.',
          n: "Every slice is as big as H, because you can undo the a. And if two slices share one element, they're the same slice. So the size of H divides the size of G. That's Lagrange's theorem. The powers of one element are a subgroup too. So its order divides the size of G, and any element to that power is e. And if the size is prime? Then the whole group is a single loop." },
        { k: 'q', q: 'A group $G$ has $12$ elements. Which of these must be true?', qn: 'A group has twelve elements. Which of these must be true?',
          o: ['it has a subgroup with $6$ elements', '$a^{12} = e$ for every $a$', 'some element has order $12$', 'an element may have order $8$'], c: 1, a: '$a^{12} = e$ for every $a$',
          w: ['The order of $a$ divides $12$, so $12$ steps are whole laps', 'A: Lagrange only forbids. The even shuffles of four things, $A_4$, have $12$ elements and no subgroup of $6$', 'C: only if $G$ is cyclic', 'D: $8$ does not divide $12$'],
          an: "A to the twelve is e, always, because twelve steps are whole laps. The first is the classic mistake. Lagrange tells you which sizes are forbidden, and never promises that the others exist. The third would make the group cyclic, and eight doesn't divide twelve." },
        { k: 'calc', h: 'A last digit', q: 'Find the last digit of $7^{2027}$.', qn: 'Find the last digit of seven to the power two thousand and twenty seven.',
          fig: [{ t: 'circle', x: 755, y: 290, r: 105, col: 'dim' }, ...ODD.flatMap((v, i) => { const [x, y] = L7(i); return [{ t: 'circle', x, y, r: 27, fill: DISC, col: 'dim' }, T(x, y, String(v), null, i ? 'ink' : 'gold', 25, 'c')]; }), T(755, 290, '$\\times 7$', null, 'dim', 24, 'c'), S({ t: 'circle', x: '755+148*sin(2.4*t)', y: '290-148*cos(2.4*t)', r: 8, fill: 'gold', col: 'gold' }, 1), S({ t: 'circle', x: L7(3)[0], y: L7(3)[1], r: 33, col: 'lime' }, 2)],
          steps: [
            { s: '$\\{1, 3, 7, 9\\}$ with $\\times$ modulo $10$: $4$ elements', why: 'the digits that share no factor with $10$', n: 'A last digit is a remainder on dividing by ten. One, three, seven and nine form a group, with four elements.' },
            { s: '$7^4 \\equiv 1$, and $2027 = 4\\cdot506+3$', why: 'Lagrange: $a^{|G|} = e$', n: 'So seven to the four leaves one. Take out five hundred and six laps of four, and three steps are left.' },
            { s: '$7^{2027} \\equiv 7^3 = 343$: last digit $3$', why: 'laps change nothing', n: 'Seven cubed is three hundred and forty three. The last digit is three. The full number has over seventeen hundred digits.' } ] },
      ] },

      { t: 'Shuffles are a group', sub: 'Cycles, and when they come home', s: [
        fx('First one shuffle, then another',
          "The ways to rearrange n things form a group too. This one, g, swaps the things in places two and four. This one, f, sends one to two, two to three, and three to one. Do g, then f, and follow each number down. One ends in place two. Two ends in four. Four ends in three. And three ends in one. So one, two, four, three, and round again: a single cycle. Do f first, and you'd get a different cycle.",
          [T(560, 205, '$g = (2\\;4)$ goes first', 1, 'blue', 23), T(560, 355, '$f = (1\\;2\\;3)$ goes second', 2, 'rose', 23), T(560, 430, '$fg = (1\\;2\\;4\\;3)$', 8, 'lime', 30), T(560, 485, '$gf = (1\\;4\\;2\\;3)$', 9, 'dim', 24)],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 90 + 120 * (i - 1), Y = [140, 300, 460], G = { 1: 1, 2: 4, 3: 3, 4: 2 }, F = { 1: 2, 2: 3, 3: 1, 4: 4 }, go = { 1: 4, 2: 5, 4: 6, 3: 7 }, c = { 1: 'gold', 2: 'blue', 3: 'rose', 4: 'green' };
            [[G, 1, 0, C.blue], [F, 2, 1, C.rose]].forEach(([m, k, r, cc]) => fade(g, on(k) * .5, () => [1, 2, 3, 4].forEach(i => K.arrow(g, mix(X(i), X(m[i]), .15), Y[r] + 24, mix(X(i), X(m[i]), .87), Y[r + 1] - 23, cc, 2.6, on(k), 11))));
            Y.forEach((y, r) => fade(g, r ? on(r) : 1, () => [1, 2, 3, 4].forEach(i => { g.strokeStyle = 'rgba(228,238,178,.4)'; g.lineWidth = 2; g.beginPath(); g.arc(X(i), y, 23, 0, TAU); g.stroke(); q.say(String(i), X(i), y + 1, C.dim, 18); })));
            [1, 2, 3, 4].forEach(i => { const u = at(go[i]) < 0 ? 0 : cl(at(go[i]) / 1.5), a = ease(u * 2), b = ease(u * 2 - 1), x = mix(mix(X(i), X(G[i]), a), X(F[G[i]]), b), y = Y[0] + 160 * a + 160 * b; disc(g, q, x, y, 21, String(i), c[i], 23); });
          }),
        fx('Two wheels, one clock',
          "How often until a shuffle undoes itself? Split it into cycles with no number in common. Here three things go round, and so do another four. One repeat is one step each. Three: the small wheel is home, and the big one isn't. Four: now it's the other way round. You need a number that three and four both divide. Twelve. So the order is the least common multiple of the cycle lengths.",
          [T(480, 490, '$(1\\;2\\;3)(4\\;5\\;6\\;7)$: order $\\mathrm{lcm}(3, 4) = 12$', 8, 'lime', 27, 'c')],
          (g, q) => {
            const { K, C, at } = q, st = [[3, .7], [3.5, .7], [4, .7], [5, .7]]; for (let i = 0; i < 8; i++) st.push([6 + i * .12, .4]); let u = 0; st.forEach(([k, d]) => { u += ease(at(k) / d); });
            [[240, 3, 90, 'gold', 1], [700, 4, 105, 'blue', 4]].forEach(([X, n, R, c, a]) => { if (at(a === 1 ? 2 : 2.5) < 0) return; const p = ring(n, X, 285, R), home = Math.abs(u / n - Math.round(u / n)) < .02 && u > .5; g.strokeStyle = home ? C.lime : C.axis; g.lineWidth = home ? 5 : 2.4; g.beginPath(); g.arc(X, 285, R, 0, TAU); g.stroke(); for (let i = 0; i < n; i++) { const [x, y] = p(i); g.strokeStyle = C.dim; g.lineWidth = 2; g.beginPath(); g.arc(x, y, 29, 0, TAU); g.stroke(); } for (let i = 0; i < n; i++) disc(g, q, ...p(i + u), 24, String(a + i), i ? null : c, 24); q.say(home ? 'home' : `${Math.round(u) % n || n} of ${n}`, X, 286, home ? C.lime : C.dim, 23); });
            if (at(3) > 0) { q.say(String(Math.round(u)), 470, 285, C.gold, 62); q.say(Math.round(u) === 1 ? 'repeat' : 'repeats', 470, 335, C.dim, 20); }
          }),
        { k: 'tip', warn: true, h: 'Cycles that share a number', wrong: '$(1\\;2\\;3)(2\\;4)$ has order $\\mathrm{lcm}(3, 2) = 6$',
          p: 'They share the $2$. Multiply out first: $(1\\;2\\;3)(2\\;4) = (1\\;2\\;4\\;3)$, one cycle of $4$. Its order is $4$.',
          n: "Careful here. One two three, times two four, looks like lengths three and two, so six. But they share the two! You just multiplied it out: it's one cycle of four, and its order is four. Separate the cycles first.", strikeAt: 2 },
        { k: 'q', q: 'Eight cards. Some shuffles of them have a large order. What is the largest?', qn: 'You may shuffle eight cards in any way you like. What is the largest order a shuffle can have?',
          o: ['$8$', '$12$', '$15$', '$24$'], c: 2, a: 'Cycles of $3$ and $5$: $\\mathrm{lcm}(3, 5) = 15$',
          w: ['$3+5 = 8$ cards, and $\\mathrm{lcm}(3, 5) = 15$', '$8$: one big cycle, and that is shorter', '$12$: cycles of $3$ and $4$, with a card left over', '$24$ needs $3+8 = 11$ cards'],
          an: "Fifteen. Use a cycle of three and a cycle of five. Fifteen is the first number both divide. One big loop gives only eight. Three and four give twelve. And twenty four would need a three and an eight: eleven cards." },
      ] },

      { t: 'The trick explained', sub: 'Fifty-two cards, fourteen cards, fifteen tiles', s: [
        fx('The whole deck, sorted into loops',
          "Back to the cards. Number them nought to fifty one. A perfect shuffle sends card i to place two i, and you take off fifty one if that's too big. So follow card one. Two, four, eight, sixteen, thirty two, thirteen, twenty six, and back to one. A cycle of eight. And the rest? Five more cycles of eight, one pair that swaps, and two cards that never move. The least common multiple is eight. That's the whole trick.",
          [T(700, 128, 'card $i$ goes to', 2, 'dim', 19), T(700, 162, '$2i$ modulo $51$', 2.3, 'gold', 25), T(690, 400, '$2^8 = 5\\cdot51+1$', 7, 'ink', 22), T(690, 450, '$\\mathrm{lcm}(8, 2, 1) = 8$', 7.3, 'lime', 26)],
          (g, q) => {
            const { K, C, at, on } = q, seen = new Set([0, 17, 34]), R = []; for (let i = 1; i < 51; i++) if (!seen.has(i)) { const c = []; let v = i; while (!seen.has(v)) { seen.add(v); c.push(v); v = v * 2 % 51; } R.push(c); }
            const spin = at(7) < 0 ? 0 : 8 * ease(at(7) / 5), COLS = ['gold', 'blue', 'rose', 'green', 'violet', 'lime'];
            R.forEach((c, j) => { const X = 125 + 210 * (j % 3), Y = j < 3 ? 210 : 412, p = ring(8, X, Y, 74), a = j ? on(6 + j * .08, .6) : on(3, .5); fade(g, a, () => { g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 74, 0, TAU); g.stroke(); c.forEach((v, i) => { if (j || i === 0 || at(4) > i * .55 - .3) disc(g, q, ...p(i + spin), 17, String(v), COLS[j], 17); }); }); });
            fade(g, on(6.5), () => { const a = Math.PI * spin; disc(g, q, 745 - 38 * Math.cos(a), 245 - 20 * Math.sin(a), 17, '17', 'ink', 17); disc(g, q, 745 + 38 * Math.cos(a), 245 + 20 * Math.sin(a), 17, '34', 'ink', 17); q.say('a pair', 850, 246, C.dim, 18); });
            fade(g, on(6.8), () => { disc(g, q, 707, 318, 17, '0', 'dim', 17); disc(g, q, 783, 318, 17, '51', 'dim', 17); q.say('stay', 850, 319, C.dim, 18); });
          }),
        { k: 'calc', h: 'A smaller deck', q: 'Now only $14$ cards. After how many perfect shuffles are they first back in order?', qn: 'Now take only fourteen cards. After how many perfect shuffles are they first back in order?',
          fig: [T(755, 120, 'top half, bottom half', null, 'dim', 18, 'c'), { t: 'cells', x: 590, y: 142, cell: 47, rows: [['0', '1', '2', '3', '4', '5', '6'], ['7', '8', '9', '10', '11', '12', '13']], cols: [Array(7).fill('gold'), Array(7).fill('blue')] }, S({ t: 'chart', x: 590, y: 285, w: 330, h: 125, vals: [3, 12, 4, 5, 8], labels: ['8', '14', '16', '32', '52'], cols: ['dim', 'gold', 'dim', 'dim', 'dim'], show: 1 }, 3), S(T(755, 455, 'cards in the deck', null, 'dim', 17, 'c'), 3)],
          steps: [
            { s: 'Find the first $k$ with $2^k \\equiv 1 \\pmod{13}$', why: 'card $1$ stands at $2^k$', n: 'After k shuffles, card one is at two to the k, minus thirteens. So you want the first power of two that leaves one.' },
            { s: '$k$ divides $12$: try $1, 2, 3, 4, 6, 12$', why: '$1$ to $12$ form a group of $12$', n: 'One to twelve, modulo thirteen, is a group with twelve elements. So the order divides twelve.' },
            { s: '$2^k$ leaves $2,\\;4,\\;8,\\;3,\\;12$', why: 'for $k = 1, 2, 3, 4, 6$', n: 'Two, four, eight, then three, and for six, twelve. None of them is one.' },
            { s: '$k = 12$', why: 'nothing else is left', n: "So it's twelve. Fourteen cards take longer than fifty two! What counts is the order of two." } ] },
        { k: 'draw', h: 'Odd, even, and a safe prize',
          n: "Every shuffle is made of swaps: a cycle of m things takes m minus one. And however you do it, the number of swaps stays odd, or stays even. Around eighteen eighty, people were offered money to put the fourteen and the fifteen right, just by sliding. Each slide swaps the gap with a tile. To bring the gap home takes an even number of slides. But fourteen and fifteen are one swap apart, and one is odd. The money was safe.",
          items: [{ t: 'fifteen', cx: 270, cy: 315, w: 350, b: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0], moves: [12, 11, 7, 8, 11, 7, 10, 15, 14, 10, 7, 12], dur: 11, go: 3, hot: [14, 15], at: 0 },
            T(520, 165, 'cycle of $m$: $\\;m-1$ swaps', 1, 'ink', 23), T(520, 215, 'always odd, or always even', 2, 'gold', 23), T(520, 300, 'each slide is one swap', 4, 'ink', 22), T(520, 345, 'gap home: an even number', 5, 'lime', 23), T(520, 390, '$14 \\leftrightarrow 15$: one swap, odd', 6, 'rose', 23), T(520, 465, 'impossible', 6.4, 'rose', 31)] },
        { k: 'tip', oly: true, h: 'Can $n$ divide $2^n-1$?',
          p: 'Never, for $n > 1$. Let $p$ be the smallest prime factor of $n$, and $k$ the order of $2$ modulo $p$. From $2^n \\equiv 1$: $k$ divides $n$. From Lagrange: $k$ divides $p-1$. But $n$ has no factor between $1$ and $p$. So $k = 1$ and $2 \\equiv 1 \\pmod p$: impossible.',
          n: "Can n divide two to the n, minus one? Suppose it does, and take p, the smallest prime in n. Now look at the order of two, modulo p. It divides n. By Lagrange, it also divides p minus one. But n has no factors that small, except one. So the order is one, and two equals one, modulo p. Nonsense. So it never happens." },
      ] },

      { t: 'Counting what looks the same', sub: 'Necklaces, wallpaper and molecules', s: [
        { k: 'draw', h: 'Six beads, two colours',
          n: "String six beads, each gold or blue. You can lay them down in sixty four ways. But turn a necklace, and it's still the same necklace. So is it sixty four over six? That isn't even whole! Some necklaces look the same after a turn, so they have fewer copies. Here are the real ones, with their copies counted. Fourteen.",
          items: [{ t: 'beads', cx: 620, cy: 330, n: 6, c: 2, w: 610, hh: 370, dur: 3, at: 5 }, T(70, 190, '$2^6 = 64$ ways', 1, 'ink', 25), T(70, 250, '$64\\div6$ ?', 3, 'rose', 29), { t: 'strike', x1: 62, y1: 268, x2: 200, y2: 232, at: 4 }, T(70, 360, '$14$', 6, 'lime', 54), T(70, 428, 'necklaces', 6, 'lime', 23)] },
        fx('Burnside: take the average',
          "Burnside's lemma counts them. For each turn, ask how many patterns it leaves alone. No turn: all sixty four. One step: every bead must match the next, so just two. Two steps: two separate triangles, and two choices each. Four. Three steps: three pairs. Eight. Then four, and two again. Add up, and you get eighty four. Now take the average over six turns. Fourteen.",
          [T(160, 292, '$2^6 = 64$', 2, 'ink', 23, 'c'), T(430, 292, '$2^1 = 2$', 3, 'ink', 23, 'c'), T(700, 292, '$2^2 = 4$', 5, 'ink', 23, 'c'), T(160, 472, '$2^3 = 8$', 7, 'ink', 23, 'c'), T(430, 472, '$2^2 = 4$', 8, 'ink', 23, 'c'), T(700, 472, '$2^1 = 2$', 8.5, 'ink', 23, 'c'), T(480, 514, '$(64+2+4+8+4+2)\\div6 = 14$', 10, 'lime', 26, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, pat = ['gbbgbg', 'gggggg', 'gbgbgb', 'ggbggb', 'bgbgbg', 'bbbbbb'], k0 = [2, 3, 4, 6, 8, 8.5], gcd = (a, b) => b ? gcd(b, a % b) : a;
            pat.forEach((w, j) => { const X = 160 + 270 * (j % 3), Y = j < 3 ? 200 : 385, a = on(k0[j], .6), p = ring(6, X, Y, 50), m = j ? gcd(j, 6) : 6; fade(g, a, () => {
              g.strokeStyle = 'rgba(228,238,178,.28)'; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 50, 0, TAU); g.stroke(); const s = at(k0[j]) - 1, n = Math.max(0, Math.floor(s / 2)), f = s < 0 ? 0 : ease((s % 2) / 1.1), u = j * (n + f);
              if (j) for (let c = 0; c < m; c++) { g.beginPath(); for (let i = 0; i < 6 / m; i++) { const z = p(c + i * m + u); i ? g.lineTo(...z) : g.moveTo(...z); } g.closePath(); g.strokeStyle = w[c % 6] === 'g' ? C.gold : C.blue; g.lineWidth = 2; g.stroke(); }
              w.split('').forEach((c, i) => K.dot(g, ...p(i + u), 13, c === 'g' ? C.gold : C.blue)); q.say(j ? `turn by ${j}` : 'no turn', X + 72, Y - 42, C.dim, 18, 'left'); }); });
          }),
        fx('Seventeen wallpapers, and a surprise',
          "Groups turn up wherever things repeat. Any wallpaper or honeycomb has one of exactly seventeen. Crystals have two hundred and thirty, and none has a five fold turn. So in nineteen eighty two, when Dan Shechtman saw ten bright spots in a ring, he wrote ten fold, with three question marks. His crystal never repeats. It won him a Nobel Prize.",
          [{ t: 'wall', cx: 265, cy: 300, w: 410, hh: 340, s: 104, lab: 0, seq: [{ g: 'p4m', at: 0 }, { g: 'p6m', at: .95 }, { g: 'pgg', at: 1.35 }, { g: 'p3', at: 1.7 }, { g: 'p4g', at: 2 }], at: 0 }, T(265, 497, '$17$ wallpaper groups', 2, 'gold', 21, 'c'), T(720, 497, 'ten spots in a ring', 3, 'rose', 19, 'c')],
          (g, q) => { const { K, C, at, on } = q, X = 720, Y = 300; fade(g, on(3), () => { K.dot(g, X, Y, 165, '#050b09'); g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 165, 0, TAU); g.stroke(); const ph = 1.618; K.dot(g, X, Y, 11, C.ink); [[36, 2.6, .5], [36 * ph, 4, 0], [36 * ph * ph, 7.5, .5], [36 * ph ** 3, 4, 0]].forEach(([r, s, o], j) => { const p = ring(10, X, Y, r); for (let i = 0; i < 10; i++) if (at(3) > .3 + j * .25) K.dot(g, ...p(i + o), s, j === 2 ? C.gold : C.ink); }); }); }),
        { k: 'xq', ctx: 'In benzene, six carbon atoms form a regular hexagon, each with a hydrogen or a chlorine atom. Two molecules are the same if a symmetry of the hexagon takes one to the other.', ctxn: 'In benzene, six carbon atoms form a regular hexagon, each with a hydrogen or a chlorine atom. Two molecules are the same if a symmetry of the hexagon takes one to the other.',
          fig: [{ t: 'path', pts: [0, 1, 2, 3, 4, 5].map(ring(6, 760, 436, 68)), close: true, col: 'dim' }, ...[0, 1, 2, 3, 4, 5].map(i => { const [x, y] = ring(6, 760, 436, 68)(i), c = i % 3 ? 'gold' : 'blue'; return { t: 'circle', x, y, r: 15, fill: c, col: c }; }), T(872, 415, 'H', null, 'gold', 22, 'c'), T(872, 465, 'Cl', null, 'blue', 22, 'c')],
          parts: [
            { q: 'How many symmetries has the hexagon? Could five of them form a subgroup?', qn: 'How many symmetries has the hexagon, and could five of them form a subgroup?', m: 2,
              a: ['B1 $6$ turns and $6$ flips: $12$', 'B1 No: $5$ does not divide $12$ (Lagrange)'],
              an: 'Six turns and six flips, so twelve. Five does not divide twelve, so no.' },
            { q: 'How many patterns do the six flips leave unchanged, all together?', qn: 'How many patterns do the six flips leave unchanged, all together?', m: 3,
              a: ['M1 Mirror through two atoms: $2+2 = 4$ free choices, $2^4 = 16$', 'M1 Mirror between atoms: $3$ pairs, $2^3 = 8$', 'A1 $3\\cdot16+3\\cdot8 = 72$'], w: 'There are two kinds of mirror. Treating all six alike costs the A1.',
              an: 'There are two kinds of mirror. Three go through two atoms, which stay, and swap two pairs: four free choices, sixteen patterns. Three go between atoms: three pairs, eight patterns. That makes forty eight plus twenty four, seventy two.' },
            { q: 'How many different molecules are there?', qn: 'How many different molecules are there?', m: 2,
              a: ['M1 The six turns leave $84$: average $\\dfrac{84+72}{12}$', 'A1 $13$'],
              an: 'The turns gave eighty four. Add seventy two, and divide by twelve. Thirteen molecules, counting benzene itself.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Group: closed, brackets free, $e$, and undo', '$(ab)^{-1} = b^{-1}a^{-1}$, and the right-hand move goes first', 'Order of $k$ on a clock: $\\dfrac{n}{\\gcd(n, k)}$', 'Lagrange: equal slices, so $|H|$ divides $|G|$ and $a^{|G|} = e$', 'Order of a shuffle: lcm of its separate cycles', 'Patterns: the average number left unchanged'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Four rules make a group. Undo in the opposite order. On a clock, divide by the shared factor. Slices are equal, so sizes divide. A shuffle comes home at the least common multiple of its cycles. And to count patterns, take an average. So next time somebody does eight perfect shuffles in front of you, look bored at seven." },
      ] },
    ] });
})();
