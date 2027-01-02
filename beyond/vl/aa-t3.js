// Abstract algebra, topic 3 — Rings and fields. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what goes in gold, what comes out or is repaired lime, damage and dead ends rose, the second partner blue.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const INK = '#0a1914', DISC = '#17392f';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const circ = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const disc = (g, q, x, y, r, s, c, px) => { q.K.dot(g, x, y, r, c ? q.K.col(c) : DISC); if (!c) circ(g, x, y, r, 'rgba(228,238,178,.3)', 1.4); q.say(s, x, y + 1, c ? INK : q.C.ink, px || r); };
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x - w / 2, y - h / 2, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x - w / 2, y - h / 2, w, h); } };

  // a real QR code (version 2, level H), made from the words "Fields fix it!": 16 bytes of message, 28 bytes of repair
  const QR = ['1111111011000010001111111', '1000001010110101001000001', '1011101000011011101011101', '1011101011001000001011101', '1011101011011111101011101', '1000001010101111001000001', '1111111010101010101111111', '0000000001111101100000000', '0001001001111011100111011', '0111010101101010101000011', '0010101110011000000011011', '1000000101110010000100010', '1101001000100111101000000', '0101000011011001111100011', '1000111101111000011010101', '0111010000100111010000011', '1111011110110000111110111', '0000000011001101100010000', '1111111001111011101010111', '1000001000100101100010111', '1011101001100000111111000', '1011101011001011000111010', '1011101000011011000011101', '1000001001010110101111000', '1111111000101101111010011'];
  const F8 = ['001', '010', '100', '011', '110', '111', '101'], R7 = ring(7, 750, 290, 128), R7b = ring(7, 766, 290, 124);
  const PRIME = { 2: 'gold', 4: 'gold', 8: 'gold', 16: 'gold', 3: 'blue', 9: 'blue', 27: 'blue', 5: 'rose', 25: 'rose', 7: 'green', 11: 'green', 13: 'green', 17: 'green', 19: 'green', 23: 'green', 29: 'green' };

  // a clock with n hours, and arrows from i to 3i
  function clock(g, q, n, X, Y, R, when, hot) {
    const { K, C } = q, p = ring(n, X, Y, R), r = n > 9 ? 20 : 24; circ(g, X, Y, R, C.axis, 1.6);
    for (let i = 1; i < n; i++) { const j = 3 * i % n, e = ease(when(i) / .9); if (e <= 0) continue; const c = hot(i); if (i === j) { fade(g, e, () => circ(g, ...p(i), r + 6, c, 3)); continue; } const a = p(i), b = p(j), L = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (r + 2) / L; K.arrow(g, mix(a[0], b[0], u), mix(a[1], b[1], u), mix(a[0], b[0], 1 - u), mix(a[1], b[1], 1 - u), c, c === C.lime ? 4.4 : 2.8, e, 12); }
    return p;
  }

  BVL.add('aa-t3', {
    title: 'Rings and fields: worlds where you can divide',
    intro: 'A stained QR code that still works, a world with eight numbers where one plus one is nought, and the reason why equations of degree five have no formula. All three come from one question: where can you divide?',
    chapters: [
      { t: 'A stain that does not matter', sub: 'Algebra under the coffee', s: [
        fx('Coffee on a QR code',
          "Here's a QR code. And here's a cup of coffee. Part of the code is gone. Pause, and point your phone at it. It still works. Nobody told your phone what was under the stain. It worked that out, in a world with two hundred and fifty six numbers, where one plus one is nought. Today you'll build worlds like that.",
          [T(590, 175, 'what does it say?', 3, 'dim', 22), T(590, 230, '"Fields fix it!"', 4, 'lime', 34), T(590, 325, '$256$ numbers', 6, 'gold', 27), T(590, 375, '$1+1 = 0$', 6.6, 'gold', 31), T(590, 440, 'and you can divide', 6.9, 'gold', 24)],
          (g, q) => {
            const { at } = q, s = 12, x0 = 130 + 4 * s - 12, y0 = 110 + 4 * s; g.fillStyle = '#f4f6ee'; g.fillRect(x0 - 4 * s, y0 - 4 * s, 33 * s, 33 * s); g.fillStyle = '#0b1512'; QR.forEach((r, i) => r.split('').forEach((v, j) => { if (v === '1') g.fillRect(x0 + j * s, y0 + i * s, s + .4, s + .4); }));
            const k = ease(at(1) / 1.8); if (k <= 0) return; const cx = x0 + 15.2 * s, cy = y0 + 12.3 * s, R = 47 * k, P = []; for (let i = 0; i <= 72; i++) { const a = TAU * i / 72, r = R * (1 + .1 * Math.sin(3 * a + 1) + .05 * Math.sin(7 * a)); P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
            g.fillStyle = '#6b4423'; g.beginPath(); P.forEach((z, i) => i ? g.lineTo(...z) : g.moveTo(...z)); g.closePath(); g.fill(); g.strokeStyle = '#3e2510'; g.lineWidth = 4; g.stroke(); q.K.dot(g, cx + 62 * k, cy + 50 * k, 7 * k, '#6b4423');
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say when you can divide, and when not', 'Decide whether a polynomial splits', 'Build a field with $4$, $8$ or $9$ numbers', 'Repair a damaged message', 'Say why degree five has no formula'],
          n: "You'll build a field of your own, repair a damaged message, and see why degree five has no formula." },
      ] },

      { t: 'Where can you divide?', sub: 'Rings, fields and clocks', s: [
        fx('Times three, on two clocks',
          "Take a clock with twelve hours, and multiply everything by three. One goes to three. Two goes to six. And four goes to nought! Nothing at all. Only four hours are ever hit. Now a clock with seven hours. One goes to three, two to six, three to two. Every hour is hit once. So something lands on one. It's five. Three times five is one, so here you can divide by three: just multiply by five.",
          [T(250, 464, '$3\\times4 \\equiv 0$', 3, 'rose', 28, 'c'), T(710, 464, '$3\\times5 \\equiv 1$', 10, 'lime', 28, 'c'), T(250, 501, 'no dividing by $3$', 5, 'rose', 20, 'c'), T(710, 501, '$\\div\\,3$ is $\\times\\,5$', 11, 'lime', 22, 'c')],
          (g, q) => {
            const { C, at, on } = q, w12 = i => i === 1 ? at(1) : i === 2 ? at(2) : i === 4 ? at(3) : at(5) - (i - 3) * .22, h12 = i => 3 * i % 12 === 0 ? C.rose : C.gold, p = clock(g, q, 12, 250, 270, 138, w12, h12);
            for (let i = 0; i < 12; i++) { const hit = i % 3 === 0 && ((i === 3 && at(1) > .7) || (i === 6 && at(2) > .7) || (i === 0 && at(3) > .7) || at(5) > 1.6); disc(g, q, ...p(i), 20, String(i), hit ? i ? 'gold' : 'rose' : null, 20); }
            fade(g, on(6), () => { const w7 = i => i < 4 ? at(7) - (i - 1) * 1.1 : at(8) - (i - 4) * .5, pp = clock(g, q, 7, 710, 270, 138, w7, i => i === 5 && at(10) > 0 ? C.lime : C.blue); for (let i = 0; i < 7; i++) { const s = [0, 5, 3, 1, 6, 4, 2][i], hit = i ? w7(s) > .7 : at(6) > 1; disc(g, q, ...pp(i), 24, String(i), at(10) > 0 && (i === 1 || i === 5) ? 'lime' : hit ? 'blue' : null, 23); } });
          }),
        { k: 'def', term: 'Ring, and field',
          text: 'In a **ring** you can add, subtract and multiply, and brackets multiply out as usual. In a **field**, the order of multiplying does not matter and every $a \\ne 0$ has an inverse: you can divide. Fields: $\\mathbb Q$, $\\mathbb R$, $\\mathbb C$. Only rings: $\\mathbb Z$, $\\mathbb R[x]$, matrices.',
          n: "A ring is a world where you can add, subtract and multiply, and brackets work as usual. Whole numbers, polynomials and matrices all do that. In a field, you can also divide by everything but nought, and the order of multiplying doesn't matter." },
        { k: 'eq', h: '$\\mathbb Z_n$ is a field exactly when $n$ is prime',
          lines: ['n = ab \\;\\Rightarrow\\; a\\cdot b \\equiv 0', 'ab \\equiv 0,\\; b \\not\\equiv 0 \\;\\Rightarrow\\; a \\text{ has no inverse}', 'p \\text{ prime} \\;\\Rightarrow\\; ax+py = 1', 'ax \\equiv 1 \\pmod p'], box: 3, at: [1, 2, 5, 6],
          note: '$a, b$ between $1$ and $n$; in line three, $a$ is not a multiple of $p$.',
          n: "Say n is a times b. Then a times b is nought. If a had an inverse, multiply by it, and b would be nought. So it has none. Now let n be a prime, p. Then a and p share no factor, and Euclid finds x and y with a x plus p y equal to one. Modulo p, a x is one. There's your inverse." },
        { k: 'calc', h: 'A quadratic with too many answers', q: 'Solve $x^2-5x+6 \\equiv 0$ on the clock $\\mathbb Z_{12}$.', qn: 'Solve x squared, minus five x, plus six, equals nought, on the clock with twelve hours.',
          fig: [{ t: 'circle', x: 755, y: 290, r: 130, col: 'dim' }, ...Array.from({ length: 12 }, (_, i) => { const [x, y] = ring(12, 755, 290, 130)(i); return [{ t: 'circle', x, y, r: 21, fill: DISC, col: 'dim' }, T(x, y, String(i), null, 'ink', 20, 'c')]; }).flat(), ...[[2, 1, 'gold'], [3, 1, 'gold'], [6, 2, 'rose'], [11, 2, 'rose']].map(([i, s, c]) => { const [x, y] = ring(12, 755, 290, 130)(i); return S({ t: 'circle', x, y, r: 27, col: c, w: 4 }, s); })],
          steps: [
            { s: '$(x-2)(x-3) \\equiv 0$', why: 'factorise as usual', n: 'Factorise, as you always do.' },
            { s: 'A factor is $0$: $\\;x = 2, 3$', why: 'the answers you expect', n: 'If a factor is nought, x is two or three.' },
            { s: 'The product is $12$ or $72$: $\\;x = 6, 11$', why: '$4\\cdot3 = 12$, $\\;9\\cdot8 = 72$', n: "But here a product can be nought without a nought in it. Six gives four times three. Twelve! And eleven gives nine times eight, seventy two." },
            { s: 'Four solutions: $2, 3, 6, 11$', why: 'in a field: never more than the degree', n: 'Four solutions, for a quadratic. In a field that never happens.' } ] },
        { k: 'tip', warn: true, h: 'Careful when you cancel', wrong: '$2\\cdot3 \\equiv 2\\cdot9 \\pmod{12}$, so $3 \\equiv 9$.',
          p: 'Cancelling is dividing. On the clock with $12$, you may cancel only $1, 5, 7, 11$: what shares no factor with $12$.',
          n: "Six and eighteen are the same on this clock. So cancel the two, and three equals nine? No. Cancelling is dividing, and two has no inverse here.", strikeAt: 2 },
        { k: 'q', q: 'Which of these clocks is a field?', qn: 'Which of these clocks is a field?',
          o: ['$\\mathbb Z_{51}$', '$\\mathbb Z_{57}$', '$\\mathbb Z_{61}$', '$\\mathbb Z_{91}$'], c: 2, a: '$\\mathbb Z_{61}$',
          w: ['$61$ is prime: $2, 3, 5, 7$ do not divide it, and $11^2 > 61$', '$51 = 3\\cdot17$', '$57 = 3\\cdot19$', '$91 = 7\\cdot13$'],
          an: "Sixty one. It's the only prime. Fifty one and fifty seven are multiples of three. And ninety one is seven times thirteen." },
      ] },

      { t: 'Polynomials behave like numbers', sub: 'Remainders, and when something splits', s: [
        { k: 'eq', h: 'Euclid, with polynomials',
          lines: ['x^3-1 = x\\,(x^2-1)+(x-1)', 'x^2-1 = (x+1)(x-1)+0', '\\gcd(x^3-1,\\;x^2-1) = x-1'], box: 2, at: [2, 3, 3.6],
          note: 'The remainder always has a smaller degree. A polynomial that does not split is **irreducible**.',
          n: "Polynomials form a ring too, and they're a lot like whole numbers. Euclid works. x cubed minus one, divided by x squared minus one, leaves x minus one. That goes in exactly, so it's the biggest common factor. And there are primes: polynomials that don't split are called irreducible." },
        fx('No zero, and still it splits',
          "Here's x to the four, plus four. It never touches the axis, so it has no real zero. Surely it can't be split? Look at these two parabolas. At every x, multiply their heights. At one: five times one is five. And one plus four is five. It works everywhere, so it does split. No zero only means no factor of degree one. In degree two or three that settles it, because a split needs one. From degree four on, it doesn't.",
          [T(640, 150, '$x^4+4$', 0, 'gold', 28), T(640, 200, '$x^2+2x+2$', 3, 'blue', 26), T(640, 248, '$x^2-2x+2$', 3.3, 'rose', 26), T(725, 402, '$= (x^2+2x+2)(x^2-2x+2)$', 7, 'lime', 22, 'c'), T(735, 445, 'no zero: no factor of degree $1$', 8, 'ink', 21, 'c'), T(735, 482, 'enough in degree $2$ or $3$', 9, 'ink', 21, 'c'), T(545, 506, '$x$', 0, 'dim', 21)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 305 + 138 * x, Y = y => 484 - 30.5 * y, cu = (f, c, k) => { const P = []; for (let i = 0; i <= 120; i++) { const x = -1.66 + 3.32 * i / 120; P.push([X(x), Y(f(x))]); } return K.poly(g, P, k, c, 3.4); }, f = x => x ** 4 + 4, a = x => x * x + 2 * x + 2, b = x => x * x - 2 * x + 2;
            K.arrow(g, 60, Y(0), 545, Y(0), C.axis, 2, 1, 10); K.line(g, X(0), Y(0), X(0), 112, C.axis, 2); [-1, 1].forEach(v => { K.line(g, X(v), Y(0) - 5, X(v), Y(0) + 5, C.axis, 2); q.say(v < 0 ? '−1' : '1', X(v), Y(0) + 21, C.dim, 18); }); [5, 10].forEach(v => { K.line(g, X(0) - 5, Y(v), X(0) + 5, Y(v), C.axis, 2); q.say(String(v), X(0) - 20, Y(v), C.dim, 17); });
            cu(f, C.gold, on(0, 1.8)); cu(a, C.blue, on(3, 1.2)); cu(b, C.rose, ease((at(3) - .5) / 1.2)); const t = at(4); if (t < 0) return; const t7 = at(7), x = t7 > 0 ? Math.cos(.9 * t7) * 1.3 * ease(t7 / 2) + (1 - ease(t7 / 2)) : mix(-1.5, 1, ease(t / (t - at(5)) )); K.line(g, X(x), Y(0), X(x), Y(f(x)), C.ink, 2); [[f, C.gold], [a, C.blue], [b, C.rose]].forEach(([h, c]) => { K.dot(g, X(x), Y(h(x)), 9, INK); K.dot(g, X(x), Y(h(x)), 7, c); });
            const z = v => v.toFixed(2); box(g, 725, 325, 330, 66, 'rgba(10,25,20,.8)', C.axis); const xs = Math.round(x * 10) / 10; q.say(z(a(xs)), 615, 326, C.blue, 27); q.say('×', 672, 325, C.ink, 25); q.say(z(b(xs)), 728, 326, C.rose, 27); q.say('=', 782, 325, C.ink, 25); q.say(z(f(xs)), 840, 326, C.gold, 27);
          }),
        { k: 'tip', h: 'Does it split? Try in this order',
          p: '**1.** Look for a zero. In degree $2$ or $3$ that decides it. **2.** Eisenstein, over the fractions: a prime divides every coefficient but the first, and its square does not divide the last. Then it cannot split. **3.** Try two quadratics with unknown coefficients.',
          n: "Work in this order. Look for a zero. Then try Eisenstein: a prime that divides every coefficient except the first, while its square doesn't divide the last. Then it can't split over the fractions. If both fail, try two quadratics." },
        { k: 'q', q: 'For which polynomial does Eisenstein with the prime $3$ work?', qn: "For which of these does Eisenstein's test with the prime three work?",
          o: ['$3x^3+6x+3$', '$x^5+6x^2-12$', '$x^3+9x+9$', '$x^2+3x+2$'], c: 1, a: '$x^5+6x^2-12$',
          w: ['$3$ divides $0, 6, 12$, but not $1$, and $9$ does not divide $12$', '$3x^3+\\cdots$: $3$ divides the first one too', '$x^3+9x+9$: $9$ divides the last', '$x^2+3x+2$: $3$ does not divide $2$, and it splits'],
          an: "The second. Three divides six and twelve, and nine doesn't divide twelve. The first fails at the front. In the third, nine divides the last one. And the fourth splits: x plus one, times x plus two." },
      ] },

      { t: 'Build your own field', sub: 'Calculate as if f were nought', s: [
        fx('Make a square root of minus one',
          "No real number squares to minus one. So build one that does. Take all polynomials, and calculate as if x squared plus one were nought. Then x squared is minus one. x cubed is minus x, and x to the four is one. So multiplying by x is a quarter turn. And every polynomial shrinks to a plus b x. Take x to the five, plus three x squared, plus two. Two, minus three, plus x. You've just built the complex numbers, and nobody had to imagine anything.",
          [T(590, 150, '$x^2+1 = 0$', 2, 'gold', 30), T(590, 205, '$x^2 = -1$', 3, 'ink', 26), T(590, 250, '$x^3 = -x, \\quad x^4 = 1$', 4, 'ink', 26), T(590, 325, '$x^5+3x^2+2$', 7, 'ink', 26), T(590, 370, '$= -1+x$', 8, 'lime', 26), T(590, 450, '$\\mathbb R[x]/(x^2+1) = \\mathbb C$', 9, 'gold', 31)],
          (g, q) => {
            const { K, C, at, on } = q, O = [300, 320], U = 78, P = (a, b) => [O[0] + U * a, O[1] - U * b]; for (let i = -3; i <= 3; i++) for (let j = -2; j <= 2; j++) K.dot(g, ...P(i, j), 2.4, C.axis); K.line(g, ...P(-3.3, 0), ...P(2.9, 0), C.axis, 2); K.line(g, ...P(0, -2.45), ...P(0, 2.6), C.axis, 2);
            const lb = [['1', 1, 0, 20, 24, 0], ['x', 0, 1, 22, -14, 2], ['x² = −1', -1, 0, -34, 26, 3], ['x³ = −x', 0, -1, 58, 14, 4]]; lb.forEach(([s, a, b, dx, dy, k]) => fade(g, on(k), () => { const z = P(a, b); K.dot(g, ...z, 8, C.gold); q.say(s, z[0] + dx, z[1] + dy, C.gold, 23); }));
            const turn = at(3) < 0 ? ease((at(2) - 1.2) / 1) : at(4) < 0 ? 1 + ease(at(3) / 1) : at(5) < 0 ? 2 + ease(at(4) / 1) + ease((at(4) - 1.8) / 1) : 4 + Math.floor(at(5) / 1.3) + ease((at(5) % 1.3) / .8), a = TAU / 4 * turn, h = 1 - on(7, .6);
            fade(g, h, () => { circ(g, ...O, U, 'rgba(232,189,98,.35)', 2); K.arrow(g, ...O, ...P(Math.cos(a), Math.sin(a)), C.lime, 5, 1, 15); }); if (at(7) < 0) return;
            const t = at(8), y = .14, r = [[[0, -y], [2, -y], C.blue, t], [[2, y], [-1, y], C.rose, t - .9], [[-1, 0], [-1, 1], C.lime, t - 2]]; r.forEach(([u, v, c, s]) => { const k = ease(s / .8); if (k > 0) K.arrow(g, ...P(...u), ...P(...v), c, 5, k, 15); }); if (t > 2.8) { K.dot(g, ...P(-1, 1), 10, C.lime); q.say('−1 + x', P(-1, 1)[0] - 10, P(-1, 1)[1] - 26, C.lime, 25); }
          }),
        { k: 'def', term: 'A factory for fields',
          text: 'The multiples of $f$ form an **ideal** $(f)$: multiply one by anything, and you stay inside. In $F[x]/(f)$ you calculate as if they were all $0$. If $f$ is irreducible over the field $F$, this is a field: $uf+vg = 1$ gives $vg = 1$.',
          n: "The multiples of f form an ideal: multiply one by anything, and you're still inside. Count them all as nought. If f doesn't split, what's left is a field. Why? Take g, not a multiple of f. They share no factor, so Euclid gives u f plus v g equals one. But f is nought, so v is the inverse of g." },
        fx('A world with eight numbers',
          "Now use only nought and one, where one plus one is nought. Take x cubed, plus x, plus one. It has no zero, so it doesn't split. A number here is three bits, for x squared, x and one. To multiply by x, move everything one place to the left. If a bit falls off the end, that's x cubed, and it comes back as x plus one. Keep going. Seven steps, and you've met every number except nought, and you're home. Eight numbers, and you can divide by all but one.",
          [T(262, 150, '$x^3+x+1 = 0$', 1, 'gold', 28, 'c'), T(262, 395, '$x^3 = x+1$', 5, 'rose', 27, 'c'), T(262, 462, 'a field with $8$ elements', 8, 'lime', 24, 'c'), T(262, 502, '$1, x, x^2, \\dots, x^6$: all but $0$', 8.4, 'lime', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, bx = i => 400 - 92 * i, y = 275, k6 = at(6), st = [at(4) - .2, at(4) - 1.9, at(5) - .6, k6, k6 - 1.35, k6 - 2.9, k6 - 4.45], du = [1, 1, 2.6, 1.1, 1.4, 1.4, 1.4]; fade(g, on(3), () => {
              for (let i = 0; i < 3; i++) { box(g, bx(i), y, 82, 82, 'rgba(10,25,20,.7)', C.axis, 2.4); q.say(['1', 'x', 'x²'][i], bx(i), y - 62, C.dim, 23); } fade(g, on(5), () => { g.save(); g.setLineDash([6, 6]); box(g, bx(3), y, 82, 82, null, C.rose, 2.4); g.restore(); q.say('x³', bx(3), y - 62, C.rose, 23); });
              let n = 0; while (n < 7 && st[n] > du[n]) n++; const act = n < 7 && st[n] > 0, e = act ? st[n] / du[n] : 0, B = F8[n % 7].split('').reverse().map(Number), ov = act && B[2], sh = act ? ease(e / (ov ? .45 : 1)) : 0, back = ov ? ease((e - .5) / .5) : 0;
              const bit = (x, yy, c, a) => fade(g, a == null ? 1 : a, () => { K.dot(g, x, yy, 27, c || C.gold); q.say('1', x, yy + 1, INK, 29); });
              for (let i = 0; i < 3; i++) if (!B[i] && !(act && sh > .5)) q.say('0', bx(i), y + 1, C.dim, 28); B.forEach((b, i) => { if (!b) return; if (i === 2 && ov) bit(bx(2) - 92 * sh, y, sh > .9 ? C.rose : null, 1 - back); else { const clash = ov && i === 0 && back > .75; bit(bx(i) - 92 * sh, y, null, clash ? 1 - (back - .75) * 4 : 1); } });
              if (back > 0) [0, 1].forEach(i => { const clash = i === 1 && B[0]; bit(mix(bx(3), bx(i), back), y + 86 * Math.sin(Math.PI * back), C.rose, clash && back > .75 ? 1 - (back - .75) * 4 : 1); });
              circ(g, 750, 290, 128, C.axis, 2); for (let i = 0; i < 7; i++) { const [X, Y] = R7(i), seen = i <= n || n >= 7, cur = i === n % 7; if (!seen) { K.dot(g, X, Y, 6, C.dim); continue; } box(g, X, Y, 74, 40, cur ? C.gold : DISC, cur ? C.gold : C.axis, 2); q.say(F8[i], X, Y + 1, cur ? INK : C.ink, 24); const z = ring(7, 750, 290, 128 + 54)(i); q.say(i ? i > 1 ? 'x' + '²³⁴⁵⁶'[i - 2] : 'x' : '1', z[0], z[1] + (i === 0 ? 12 : 0), C.dim, 21); } q.say('× x', 750, 291, C.gold, 31);
            });
          }),
        { k: 'calc', h: 'Multiply and divide with eight numbers', q: 'In this field of $8$, where $x^3 = x+1$, find $(x^2+x)(x^2+1)$ and the inverse of $x^2+x$.', qn: 'In this field of eight, find x squared plus x, times x squared plus one. And what is the inverse of x squared plus x?',
          fig: [{ t: 'circle', x: 766, y: 290, r: 124, col: 'dim' }, T(766, 290, '$\\times\\,x$', null, 'dim', 24, 'c'), ...['$1$', '$x$', '$x^2$', '$x+1$', '$x^2+x$', '$x^2+x+1$', '$x^2+1$'].flatMap((s, i) => { const [x, y] = R7b(i), w = i === 5 ? 126 : i > 3 ? 88 : 66; return [{ t: 'rect', x: x - w / 2, y: y - 20, w, h: 40, col: 'dim', fill: DISC }, T(x, y, s, null, 'ink', 20, 'c')]; }), ...[[4, 0, 'gold'], [6, 0, 'gold'], [3, 2, 'lime']].map(([i, s, c]) => { const [x, y] = R7b(i), w = i === 3 ? 74 : 96; return S({ t: 'rect', x: x - w / 2, y: y - 24, w, h: 48, col: c }, s); })],
          steps: [
            { s: '$x^2+x = x^4$, $\\quad x^2+1 = x^6$', why: 'look them up on the wheel', n: "Find both on the wheel. From one, x squared plus x is four steps round, and x squared plus one is six." },
            { s: '$x^4\\cdot x^6 = x^{10}$', why: 'add the exponents', n: 'So just add. Ten steps.' },
            { s: '$x^{10} = x^3 = x+1$', why: '$x^7 = 1$', n: "But seven steps bring you home, so ten is the same as three. The product is x plus one." },
            { s: '$(x^2+x)^{-1} = x^{-4} = x^3 = x+1$', why: '$4+3 = 7$', n: "And to undo four steps, take three more. So the inverse is x plus one too." } ] },
        fx('Which sizes are possible?',
          "How big can a finite field be? Keep adding one until you're back at nought. That takes a prime number of steps, p. And everything else is a list of n digits, from nought to p minus one. So the size is p to the n. Two, four, eight, sixteen. Three, nine, twenty seven. Five and twenty five, and every other prime. Never six. Never ten. And there's exactly one field of each size. The one with four isn't a clock: there, two times two would be nought.",
          [T(480, 420, '$|F| = p^n$: one field of each size', 10, 'lime', 29, 'c'), T(480, 480, '$\\mathbb F_4 \\ne \\mathbb Z_4$, since $2\\times2 \\equiv 0$ in $\\mathbb Z_4$', 11, 'rose', 25, 'c')],
          (g, q) => { const { K, C, at, on } = q; for (let n = 2; n <= 31; n++) { const i = n - 2, x = 120 + 80 * (i % 10), y = 160 + 78 * Math.floor(i / 10), c = PRIME[n] || (n === 31 ? 'green' : null), k = c === 'gold' ? at(5) - Math.log2(n) * .55 : c === 'blue' ? at(6) - Math.log(n) / Math.log(3) * .6 : c === 'rose' ? at(7) - (n > 5 ? .8 : 0) : at(7) - 1.8 - n * .03, no = n === 6 ? at(8) : n === 10 ? at(9) : -1; box(g, x, y, 68, 64, 'rgba(10,25,20,.7)', 'rgba(228,238,178,.28)', 1.6); if (c && k > 0) fade(g, ease(k / .5), () => box(g, x, y, 68, 64, K.col(c))); q.say(String(n), x, y + 1, c && k > .25 ? INK : C.ink, 28); if (no > 0) { const e = ease(no / .5); K.line(g, x - 26, y - 24, x - 26 + 52 * e, y - 24 + 48 * e, C.rose, 5); } } }),
        { k: 'q', q: 'There is no field with', qn: 'There is no field with how many elements?',
          o: ['$49$', '$64$', '$100$', '$101$'], c: 2, a: '$100$',
          w: ['$100 = 2^2\\cdot5^2$ needs two primes', '$49 = 7^2$ and $64 = 2^6$ are powers of one prime', '$101$ is prime'],
          an: "A hundred. It needs twos and fives, and a field has only one prime. Forty nine is seven squared, sixty four is two to the six, and a hundred and one is a prime." },
      ] },

      { t: 'Repairing a message', sub: 'From three bits to QR codes', s: [
        fx('Leave room for mistakes',
          "How do you repair a message? Leave room between the words that are allowed. Here are all the words of three bits. One step along an edge changes one bit. Allow only two of them: three noughts, and three ones. They're three steps apart. Now one bit goes wrong. You're one step from the right word, and two from the other, so go back to the nearest. In general, a smallest distance d finds d minus one mistakes. And it repairs half of that, rounded down.",
          [T(560, 200, 'smallest distance $d = 3$', 5, 'ink', 25), T(560, 290, 'finds $\\;d-1$ mistakes', 8, 'gold', 26), T(560, 355, 'repairs $\\;\\left\\lfloor\\dfrac{d-1}2\\right\\rfloor$', 9, 'lime', 27)],
          (g, q) => {
            const { K, C, t, at, on } = q, a = .5 + .22 * Math.sin(.35 * t), R = 128, P = b => { const v = [0, 1, 2].map(i => (b[i] === '1' ? 1 : -1)), x = v[0] * Math.cos(a) + v[2] * Math.sin(a), z = -v[0] * Math.sin(a) + v[2] * Math.cos(a); return [280 + R * x, 318 - R * (v[1] * .94 + z * .36) * .92]; }, W = ['000', '001', '010', '011', '100', '101', '110', '111'], k = on(1, 1.4);
            W.forEach(u => [0, 1, 2].forEach(i => { if (u[i] === '1') return; const v = u.slice(0, i) + '1' + u.slice(i + 1), A = P(u), B = P(v), one = u === '000', two = v === '111', f = on(6) > 0; K.line(g, A[0], A[1], mix(A[0], B[0], k), mix(A[1], B[1], k), f && one ? C.gold : f && two ? C.blue : C.axis, f && (one || two) ? 4 : 2); }));
            fade(g, k, () => W.forEach(u => { const z = P(u), e = at(4) > 0 ? u === '000' ? 'gold' : u === '111' ? 'blue' : null : null; disc(g, q, z[0], z[1], e ? 32 : 25, u, e, e ? 24 : 19); }));
            const s = at(6), h = at(7); if (s > 0) { const A = P('000'), B = P('010'), e = h > 1.6 ? 1 - ease((h - 1.6) / 1.2) : ease(s / 1); circ(g, mix(A[0], B[0], e), mix(A[1], B[1], e), 38, h > 2.8 ? C.lime : C.rose, 5); }
          }),
        { k: 'calc', h: "Hamming's seven bits", q: 'In an allowed word the groups $1, 3, 5, 7$ and $2, 3, 6, 7$ and $4, 5, 6, 7$ of places each have an even sum. You receive $0\\,1\\,1\\,0\\,1\\,1\\,1$, with at most one mistake. Repair it.', qn: 'Here the places one, three, five, seven have an even sum. So do two, three, six, seven, and four, five, six, seven. You receive nought, one, one, nought, one, one, one. Repair it.',
          fig: [...[0, 1, 1, 0, 1, 1, 1].flatMap((b, i) => [T(661 + 42 * i, 135, String(i + 1), null, 'dim', 18, 'c'), { t: 'rect', x: 642 + 42 * i, y: 152, w: 38, h: 46, col: 'dim', fill: DISC }, T(661 + 42 * i, 175, String(b), null, 'ink', 25, 'c')]), ...[[1, 0, 'rose'], [2, 1, 'lime'], [4, 2, 'rose']].flatMap(([c, s, col], r) => [T(628, 245 + 52 * r, `check $${c}$`, null, 'dim', 18, 'r'), ...[1, 2, 3, 4, 5, 6, 7].filter(i => i & c).map(i => S({ t: 'circle', x: 619 + 42 * i, y: 245 + 52 * r, r: 14, fill: col, col }, s))]), S({ t: 'rect', x: 803, y: 145, w: 54, h: 60, col: 'gold', w2: 4 }, 3), S({ t: 'line', x1: 829, y1: 210, x2: 829, y2: 372, col: 'gold', dash: [6, 6] }, 3)],
          steps: [
            { s: 'Places $1, 3, 5, 7$: $\\;0+1+1+1$, odd', why: 'check $1$ fails', n: 'First check: nought, one, one, one. Three. Odd, so it fails.' },
            { s: 'Places $2, 3, 6, 7$: $\\;1+1+1+1$, even', why: 'check $2$ holds', n: 'Second: four ones. Even. Fine.' },
            { s: 'Places $4, 5, 6, 7$: $\\;0+1+1+1$, odd', why: 'check $4$ fails', n: 'Third: odd again. It fails.' },
            { s: '$1+4 = 5$: place $5$ is wrong', why: 'only $5$ is in the first and third, not in the second', n: "Checks one and four failed. Add them: five! That's the mistake, because only five is in both of those groups and not in the other." },
            { s: 'Sent: $0\\,1\\,1\\,0\\,0\\,1\\,1$', why: 'flip it', n: 'Flip it, and the message is whole again.' } ] },
        fx('Hide the message in a line',
          "Reed and Solomon hid the message in a line. Say it's two, one. Then take two plus x, on the clock with seven, and send five of its values. Two, three, four, five, six. On the way, the four gets smudged into a six. So try lines. This one hits two. So does this. And this one hits four. Any other line meets it just once, so with the smudge it gets two at most. You've found the message, and the four. QR codes do this with bytes.",
          [T(600, 150, 'message $(2, 1)$', 1, 'ink', 25), T(600, 195, '$2+x$ modulo $7$', 2, 'gold', 26), T(480, 506, '$x$', 2, 'dim', 21), T(600, 395, '$2+2x$: $\\;2$ hits', 6, 'violet', 24), T(600, 435, '$3x$: $\\;2$ hits', 7, 'blue', 24), T(600, 475, '$2+x$: $\\;4$ hits', 8, 'lime', 27)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 120 + 82 * x, Y = y => 474 - 52 * y, tr = [2, 3, 4, 5, 6], rc = [2, 3, 6, 5, 6], sm = on(4, 1.1); for (let y = 0; y < 7; y++) { K.line(g, 100, Y(y), 466, Y(y), 'rgba(228,238,178,.16)', 1.4); q.say(String(y), 76, Y(y), C.dim, 19); } for (let x = 0; x < 5; x++) { K.line(g, X(x), Y(0) + 8, X(x), Y(6) - 14, 'rgba(228,238,178,.16)', 1.4); q.say(String(x), X(x), 504, C.dim, 19); }
            const ln = (a, b, c, s, e) => { if (s <= 0) return; const k = ease(s / 1.3), f = e > 0 ? 1 - .82 * ease(e / .5) : 1; fade(g, f, () => { let P = []; const fl = () => { if (P.length > 1) K.poly(g, P, 1, c, 4); P = []; }; for (let x = -.2; x <= 4.3 * k; x += .01) { const v = a + b * x, y = v - 7 * Math.floor((v + .5) / 7); if (P.length && Math.abs(Y(y) - P[P.length - 1][1]) > 100) fl(); P.push([X(x), Y(y)]); } fl(); if (!(e > 0)) for (let x = 0; x < 5; x++) if ((a + b * x) % 7 === rc[x] && k > x / 4.3) circ(g, X(x), Y(rc[x]), 22, c, 4); }); };
            ln(2, 2, C.violet, at(6), at(7)); ln(0, 3, C.blue, at(7), at(8)); ln(2, 1, C.lime, at(8), -1);
            tr.forEach((y, x) => { const a = ease((at(3) - x * .5) / .5); fade(g, a, () => { if (x === 2) { circ(g, X(2), Y(4), 13, at(10) > 0 ? C.lime : C.dim, at(10) > 0 ? 5 : 2.4); K.dot(g, X(2), Y(mix(4, 6, sm)), 13, sm > .1 ? C.rose : C.gold); } else K.dot(g, X(x), Y(y), 13, C.gold); const bx = 622 + 58 * x, bad = x === 2 && sm > .5, fix = bad && at(10) > .3; box(g, bx, 262, 50, 56, fix ? C.lime : bad ? C.rose : DISC, C.axis, 2); q.say(fix ? '4' : String(bad ? 6 : y), bx, 263, bad ? INK : C.ink, 28); }); }); fade(g, on(4), () => q.say(at(10) > .3 ? 'repaired' : 'smudged', 738, 312, at(10) > .3 ? C.lime : C.rose, 20));
          }),
        { k: 'q', q: 'In a code, any two allowed words differ in at least $7$ places. How many mistakes in a word can it always repair?', qn: 'In a code, any two allowed words differ in at least seven places. How many mistakes in a word can it always repair?',
          o: ['$7$', '$6$', '$4$', '$3$'], c: 3, a: '$3$',
          w: ['$\\lfloor(7-1)/2\\rfloor = 3$: still $4$ away from every other word', '$6$ are found, but not repaired', 'With $4$, you can be nearer to a wrong word', '$7$ can turn one allowed word into another'],
          an: "Three. After three mistakes you're still at least four steps from every other word. After four, a wrong one can be nearer. Six are noticed, but noticing isn't repairing." },
      ] },

      { t: 'No formula for degree five', sub: 'Galois and the symmetry of solutions', s: [
        fx('Swap the solutions',
          "The equation x squared equals two has two solutions: root two, and minus root two. With only fractions, can you tell which is which? Swap them. One plus root two turns into one minus root two. Its square, three plus two root two, turns into three minus two root two. Fractions stay put, and every true equation stays true. The maps that do this form a group, called the Galois group. It shuffles the solutions, and never sends one to a number that isn't a solution.",
          [T(480, 145, '$\\sqrt2 \\;\\leftrightarrow\\; -\\sqrt2$', 2, 'gold', 31, 'c'), T(480, 468, '$(1+\\sqrt2)^2 = 3+2\\sqrt2 \\qquad (1-\\sqrt2)^2 = 3-2\\sqrt2$', 5, 'lime', 25, 'c'), T(480, 512, 'the Galois group of $x^2-2$ has $2$ elements', 6, 'ink', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = v => 215 + 104 * v, Y = 318, r2 = Math.SQRT2; K.arrow(g, 45, Y, 905, Y, C.axis, 2.4, 1, 11); for (let i = -1; i <= 6; i++) { K.line(g, X(i), Y - 7, X(i), Y + 7, C.axis, 2); if (i !== 1 && i !== 3 && i !== 0) continue; K.dot(g, X(i), Y, 7, C.ink); } q.say('0', X(0), Y + 27, C.ink, 20); q.say('1', X(1), Y + 27, C.ink, 20); q.say('3', X(3), Y + 27, C.ink, 20);
            const back = at(5) - .8, again = at(6) - .5, sw = s => ease(s / 1.3), L = [[0, 1, C.gold, at(2), ['√2', '−√2'], 0, 56], [1, 1, C.blue, at(3), ['1+√2', '1−√2'], 3, -52], [3, 2, C.rose, at(4) - .8, ['3+2√2', '3−2√2'], 4, 92]];
            L.forEach(([a, b, c, s, nm, from, ly]) => fade(g, on(from), () => { const k = sw(s) - sw(back) + sw(again), f = Math.PI * k, d = b * r2, p = (o) => [X(a + d * Math.cos(f + o)), Y - 104 * d * .42 * Math.sin(f + o)]; if (k > .01 && k < .99) { g.save(); g.setLineDash([5, 6]); g.strokeStyle = c; g.lineWidth = 1.8; g.beginPath(); g.ellipse(X(a), Y, 104 * d, 104 * d * .42, 0, 0, TAU); g.stroke(); g.restore(); } [0, Math.PI].forEach((o, i) => { const z = p(o); const h = X(a + d * Math.cos(o)); K.line(g, h, Y + Math.sign(ly) * 14, h, Y + ly - Math.sign(ly) * 14, c, 1.2); circ(g, h, Y, 15, c, 2); K.dot(g, ...z, 11, c); q.say(nm[i], h, Y + ly, c, 23); }); }));
          }),
        fx('Take the symmetry apart',
          "So what must a formula with roots do? Single out each solution, so it has to break the whole symmetry. Each new root breaks it by one step: a normal subgroup, with heaps that form an abelian group. Degree three: six shuffles, three, one. Degree four: twenty four, twelve, four, one. Both have a formula. Degree five starts with a hundred and twenty, and gets down to sixty. And there you're stuck. Those sixty form a simple group, and it isn't abelian. No next step, so no general formula.",
          [T(150, 490, 'degree $3$', 3, 'gold', 23, 'c'), T(440, 490, 'degree $4$', 4, 'blue', 23, 'c'), T(730, 490, 'degree $5$', 6, 'rose', 23, 'c'), T(150, 130, 'formula', 5, 'lime', 24, 'c'), T(400, 130, 'formula', 5, 'lime', 24, 'c'), T(846, 300, 'simple:', 8, 'rose', 22), T(846, 332, 'stuck', 8, 'rose', 22)],
          (g, q) => {
            const { K, C, at, on } = q, B = 460, H = n => 26 + 42 * Math.log2(n), sc = [[60, 60, [6, 3, 1], at(3), C.gold, 1.1], [320, 60, [24, 12, 4, 1], at(4), C.blue, .95], [640, 90, [120, 60], at(6), C.rose, 2.2]];
            sc.forEach(([x0, w, N, s, c, du], m) => { if (s < 0) return; N.forEach((n, i) => { const k = ease((s + .4 - i * .1) / .5); fade(g, k, () => { g.fillStyle = c; g.globalAlpha *= .3; g.fillRect(x0 + i * w, B - H(n) * k, w, H(n) * k); }); fade(g, k, () => { g.strokeStyle = c; g.lineWidth = 2.6; g.strokeRect(x0 + i * w, B - H(n) * k, w, H(n) * k); q.say(String(n), x0 + (i + .5) * w, B - 15, C.ink, 23); if (i && n * k > 0) q.say('÷' + N[i - 1] / n, x0 + i * w + w / 2, B - H(n) - 64, C.dim, 18); }); });
              const top = i => B - H(N[i]) - 17, last = N.length - 1; let u = cl(s / du - .3, 0, last), i = Math.min(Math.floor(u), last - (u >= last ? 0 : 1)), f = u - i, x, y; i = Math.max(0, i); if (u >= last) { x = x0 + (last + .5) * w; y = top(last); } else { const e = ease(f / .7); x = x0 + (i + .5 + e) * w; y = e < .5 ? top(i) - 20 * Math.sin(Math.PI * e) : mix(top(i) - 20, top(i + 1), ((e - .5) * 2) ** 2); }
              if (m === 2) { const st = at(7); if (st > -.5) { const X = x0 + 2 * w + 6; fade(g, ease((st + .5) / .4), () => { K.line(g, X, B, X, B - H(60) - 62, C.ink, 7); }); if (st > 0) x += 27 * Math.abs(Math.sin(2.6 * st)) * Math.exp(-.12 * st); } }
              K.dot(g, x, y, 15, INK); K.dot(g, x, y, 13, C.lime); });
          }),
        fx('One equation without a formula',
          "Here's one: x to the five, minus four x, plus two. The curve crosses three times, so three solutions are real, and two aren't. Now turn the complex plane over. Three stay, and two change places: a single swap. By Eisenstein it can't be split, and that puts a cycle of five into the group. A swap and a cycle of five make every shuffle there is. So no formula gets through. The solutions are there. You just can't write them with roots.",
          [T(270, 502, '$x^5-4x+2 = 0$', 0, 'gold', 27, 'c'), T(745, 505, 'group: all $120$ shuffles', 6, 'rose', 25, 'c'), T(745, 122, 'the five solutions', 1, 'dim', 19, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 235 + 100 * x, Y = y => 335 - 27 * y, f = x => x ** 5 - 4 * x + 2, P = []; for (let i = 0; i <= 200; i++) { const x = -1.72 + 3.37 * i / 200, y = f(x); if (y > -5 && y < 8) P.push([X(x), Y(y)]); } K.line(g, 45, Y(0), 425, Y(0), C.axis, 2); K.line(g, X(0), 118, X(0), 470, C.axis, 2); q.say('x', 436, Y(0) + 3, C.dim, 20); [-1, 1].forEach(v => { K.line(g, X(v), Y(0) - 5, X(v), Y(0) + 5, C.axis, 2); q.say(v < 0 ? '−1' : '1', X(v), Y(0) + (v > 0 ? -18 : 21), C.dim, 17); }); K.poly(g, P, on(0, 2.4), C.gold, 3.6);
            const RE = [-1.5185, .5085, 1.2436], Z = [[-1.5185, 0], [.5085, 0], [1.2436, 0], [-.1168, 1.4384], [-.1168, -1.4384]], O = [745, 312], U = 102; RE.forEach((r, i) => fade(g, ease((at(1) - .3 * i) / .5), () => K.dot(g, X(r), Y(0), 9, C.lime))); fade(g, on(1), () => {
              const k = ease(at(2) / 1.6), c = Math.cos(Math.PI * k), Q = z => [O[0] + U * z[0], O[1] - U * z[1]], W = 205, Hh = 166; g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); const s = .12 * Math.sin(Math.PI * k); [[-1, 1], [1, 1], [1, -1], [-1, -1]].forEach(([a, b], i) => { const x = O[0] + W * a * (1 + s * b), y = O[1] - Hh * b * c; i ? g.lineTo(x, y) : g.moveTo(x, y); }); g.closePath(); g.fillStyle = 'rgba(140,200,255,.07)'; g.fill(); g.stroke(); K.line(g, O[0] - W, O[1], O[0] + W, O[1], C.axis, 2); K.line(g, O[0], O[1] - Hh * c, O[0], O[1] + Hh * c, C.axis, 2);
              Z.forEach(z => circ(g, ...Q(z), 21, C.axis, 2)); let pos = Z.map(Q); if (at(4) < 0) pos = Z.map(z => [O[0] + U * z[0], O[1] - U * z[1] * c]); else { const ord = [0, 3, 2, 1, 4], step = (A, cyc, e) => A.map(i => i), t = at(4) - 2.2, base = [0, 1, 2, 4, 3]; let perm = base.slice(), m = t < 0 ? 0 : Math.floor(t / 1.05), e = t < 0 ? 0 : ease((t / 1.05 - m) / .8); const mv = (j, n) => (n >= 5 && (n * 7) % 3 === 0) ? (j === 1 ? 3 : j === 3 ? 1 : j) : ord[(ord.indexOf(j) + 1) % 5]; for (let n = 0; n < m; n++) perm = perm.map(j => mv(j, n)); pos = perm.map(j => { const a = Q(Z[j]), b = Q(Z[mv(j, m)]); return [mix(a[0], b[0], e), mix(a[1], b[1], e)]; }); }
              pos.forEach((p, i) => { const c2 = [C.gold, C.green, C.violet, C.rose, C.blue][i]; K.dot(g, ...p, 17, c2); q.say(String(i + 1), p[0], p[1] + 1, INK, 20); }); });
          }),
        { k: 'q', q: 'The Galois group of $(x^2-2)(x^2-3)$ shuffles $\\sqrt2, -\\sqrt2, \\sqrt3, -\\sqrt3$. How many of the $24$ shuffles are allowed?', qn: 'The four solutions here are plus and minus root two, and plus and minus root three. How many of their twenty four shuffles does the Galois group allow?',
          o: ['$24$', '$8$', '$4$', '$2$'], c: 2, a: '$4$',
          w: ['Choose the sign of $\\sqrt2$ and the sign of $\\sqrt3$: $2\\times2$', '$24$ would send $\\sqrt2$ to $\\sqrt3$, but their squares are $2$ and $3$', '$8$ still swaps the two pairs', '$2$ forgets that the signs are free of each other'],
          an: "Four. Pick a sign for root two, and a sign for root three. Root two can never turn into root three: its square is two, and two stays two. Eight would let the pairs trade places." },
      ] },

      { t: 'Put it to the test', sub: 'A classic, and a field with nine', s: [
        { k: 'tip', oly: true, h: 'Pair them off: $(p-1)! \\equiv -1$',
          p: 'Let $p$ be an odd prime. $\\mathbb Z_p$ is a field, so in $1\\cdot2\\cdots(p-1)$ each number meets its inverse, and they cancel. Alone are those with $a^2 \\equiv 1$: $(a-1)(a+1) \\equiv 0$, so $a = \\pm1$. What is left is $1\\cdot(-1)$. Check: $6! = 720 = 7\\cdot103-1$.',
          n: "Multiply all the numbers from one to p minus one, for an odd prime p. What's the remainder? Pair each number with its inverse, and they cancel. Only one and minus one have no partner, because they're their own inverse. So the remainder is minus one. Try seven: six factorial is seven hundred and twenty, one short of a multiple of seven." },
        { k: 'xq', ctx: 'Let $F = \\mathbb Z_3[x]/(x^2+1)$: the numbers $a+bx$ with $a, b$ in $\\mathbb Z_3$ and $x^2 = -1$.', ctxn: 'Take the numbers a plus b x, where a and b are nought, one or two, modulo three, and x squared is minus one.',
          fig: [{ t: 'cells', x: 600, y: 304, cell: 70, px: 22, rows: [['0', '1', '2'], ['x', '1+x', '2+x'], ['2x', '1+2x', '2+2x']], cols: [[], [null, 'gold']] }],
          parts: [
            { q: 'Show that $F$ is a field. How many elements has it?', qn: 'Show that this is a field. How many elements has it?', m: 3,
              a: ['M1 At $0, 1, 2$ the value of $x^2+1$ is $1, 2, 5 \\equiv 2$: no zero', 'A1 Degree $2$, so irreducible, so $F$ is a field', 'B1 $3\\cdot3 = 9$ elements'], w: 'Say "degree 2". Without it, no zero proves nothing.',
              an: "Nought, one and two give one, two and two: never nought. The degree is two, so it can't split, and that makes a field. Three choices for a and three for b: nine." },
            { q: 'Find the inverse of $1+x$.', qn: 'Find the inverse of one plus x.', m: 2,
              a: ['M1 $(1+x)(1-x) = 1-x^2 = 2$', 'A1 $2\\cdot2 \\equiv 1$, so the inverse is $2(1-x) = 2+x$'],
              an: "Multiply by one minus x. You get one minus x squared: two. Double that, and it's one. So the inverse is two minus two x, which is two plus x." },
            { q: 'Show that the powers of $1+x$ give every element except $0$.', qn: 'Show that the powers of one plus x give every element except nought.', m: 3,
              a: ['M1 $(1+x)^2 = 2x$', 'A1 $(1+x)^4 = 4x^2 = -1$, so $(1+x)^8 = 1$', 'A1 The order divides $8$ but not $4$: it is $8$'],
              an: "Squared, it's two x. To the four, minus one. To the eight, one. So the order divides eight, but not four. It's eight, and only eight elements aren't nought." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$\\mathbb Z_n$ is a field exactly when $n$ is prime', 'No zero means no split only up to degree $3$', '$F[x]/(f)$: a field if $f$ is irreducible', 'Finite fields have $p^n$ elements', 'Distance $d$ repairs $\\lfloor(d-1)/2\\rfloor$ mistakes', 'A formula with roots needs a group you can take apart'],
          at: [0, 1, 2, 3, 4, 5],
          n: "A clock is a field when its size is prime. No zero settles it only up to degree three. Count f as nought, and if f doesn't split, you've built a field. Its size is a power of a prime. Words far apart can be repaired. And a formula needs a group you can take apart. Galois put it in a letter at twenty, the night before the duel that killed him. Your phone uses his fields whenever there's coffee on a menu." },
      ] },
    ] });
})();
