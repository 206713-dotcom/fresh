// Olympiad problem solving, topic 1 — Algebra. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: x and what we are after gold, y and the partner blue, what is taken away rose, results lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const rect = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2.4; g.strokeRect(x, y, w, h); } };
  const GOLD = 'rgba(232,189,98,.8)', BLUE = 'rgba(140,200,255,.75)', ROSE = 'rgba(246,165,138,.75)', DARK = '#10241d', EDGE = 'rgba(228,238,178,.6)';
  // a fraction written on the picture
  const frac = (q, a, b, x, y, c, px) => { q.say(a, x, y - px * .58, c, px); q.say(b, x, y + px * .62, c, px); q.line(q.g, x - px * (.3 + .25 * String(b).length), y, x + px * (.3 + .25 * String(b).length), y, c, 2); };
  // the square of side x + y, cut into x², y² and two rectangles xy; f is x as a share of the side
  const square = (g, q, X, Y, L, f, k) => { const a = L * f, b = L - a, P = [[X, Y, a, a, GOLD, 'x²'], [X + a, Y, b, a, BLUE, 'xy'], [X, Y + a, a, b, BLUE, 'xy'], [X + a, Y + a, b, b, ROSE, 'y²']]; P.forEach(([x, y, w, h, c, s], i) => fade(g, k * 3 - i * .5, () => { rect(g, x, y, w, h, c, DARK, 3); q.say(s, x + w / 2, y + h / 2 + 2, DARK, Math.min(32, 15 + Math.min(w, h) * .14)); })); fade(g, k * 2, () => { q.say('x', X + a / 2, Y + L + 22, q.C.gold, 25); q.say('y', X + a + b / 2, Y + L + 22, q.C.rose, 25); q.say('x', X - 20, Y + a / 2, q.C.gold, 25); q.say('y', X - 20, Y + a + b / 2, q.C.rose, 25); }); };
  // 1/x + 1/y = 1/10: the nine whole-number points on the curve, in the picture beside the example
  const GX = x => 600 + x / 120 * 310, GY = y => 450 - y / 120 * 310, NINE = [1, 2, 4, 5, 10, 20, 25, 50, 100].map(d => [10 + d, 10 + 100 / d]);

  BVL.add('oly-ps-t1', {
    title: 'Algebra: write it another way',
    intro: 'Multiply four whole numbers in a row and add one. You always get a square. Factorising, naming, sum and product, squares, telescopes: five ways to rewrite a problem until most of it is gone.',
    chapters: [
      { t: 'Four numbers in a row', sub: 'And then add one', s: [
        fx('Coincidence?',
          "Take one, two, three, four. Multiply them, and add one. Twenty five: five squared. Now start from two. A hundred and twenty one: eleven squared. Start from three. Three hundred and sixty one: nineteen squared. So what about a hundred, a hundred and one, a hundred and two, a hundred and three? That's a nine digit number, and it's a perfect square too. In five minutes you'll know whose square, without a calculator.",
          [T(60, 150, '$1\\cdot2\\cdot3\\cdot4+1 = 25$', 1, 'ink', 25), T(60, 225, '$2\\cdot3\\cdot4\\cdot5+1 = 121$', 4, 'ink', 25), T(60, 300, '$3\\cdot4\\cdot5\\cdot6+1 = 361$', 6, 'ink', 25), T(480, 480, '$100\\cdot101\\cdot102\\cdot103+1 \\;=\\; ?^{\\,2}$', 7, 'gold', 34, 'c')],
          (g, q) => { [[5, 500, 2, 'gold'], [11, 580, 4.4, 'blue'], [19, 726, 6.4, 'rose']].forEach(([n, x0, a, c]) => { const k = cl(q.at(a) / 1.3); if (k <= 0) return; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if ((i + j) / (2 * n) < k) q.dot(g, x0 + (i + .5) * 11, 385 - (j + .5) * 11, 4, q.C[c]); fade(g, k, () => q.say(String(n), x0 + n * 5.5, 408, q.C[c], 23)); }); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn an equation into a product', 'Give the ugly part a name', 'Work with the sum and the product, not the roots', 'Prove inequalities from one fact about squares', 'Make long sums cancel, and pin down unknown functions'],
          n: "Competition algebra is that, over and over. You don't calculate harder. You write the thing another way, until most of it is gone." },
      ] },

      { t: 'Make it a product', sub: 'A sum tells you little, a product a lot', s: [
        fx('A square with a bite out of it',
          "Take a square, x by x. Cut a small one, y by y, out of the corner. What's left is x squared minus y squared, and it's an awkward shape. So cut it here. Turn the loose piece, and slide it round. Now it's a rectangle: x minus y high, and x plus y long. So two thousand and twenty seven squared, minus two thousand and twenty six squared? One, times four thousand and fifty three.",
          [T(600, 180, '$x^2-y^2$', 2, 'ink', 30), T(600, 250, '$= (x-y)(x+y)$', 5, 'lime', 30), T(600, 375, '$2027^2-2026^2$', 6, 'ink', 25), T(600, 425, '$= 1\\cdot 4053$', 7, 'gold', 27)],
          (g, q) => { const { on, at, C, say, line } = q, X = 80, Y = 120, A = 320, B = 130, H = A - B, cut = on(1), m = ease(at(4) / 2.6); fade(g, on(0), () => { rect(g, X, Y + B, A, H, GOLD); if (m <= 0) rect(g, X, Y, A - B, B, GOLD); if (cut < 1) fade(g, 1 - cut, () => rect(g, X + A - B, Y, B, B, GOLD)); });
            if (cut > 0) { g.setLineDash([7, 7]); rect(g, X + A - B, Y, B, B, null, C.rose, 2.4); g.setLineDash([]); say('y', X + A - B / 2, Y + B / 2, C.rose, 28); }
            if (m > 0) { const cx = mix(X + H / 2, X + A + B / 2, m), cy = mix(Y + B / 2, Y + B + H / 2, m) - 40 * Math.sin(PI * m); g.save(); g.translate(cx, cy); g.rotate(m * PI / 2); rect(g, -H / 2, -B / 2, H, B, BLUE); g.restore(); }
            if (at(3) > 0 && m < .05) line(g, X - 12, Y + B, X + H + 12, Y + B, C.ink, 3, [10, 8]);
            fade(g, on(0) * (1 - on(4)), () => say('x', X - 24, Y + A / 2, C.gold, 28)); fade(g, on(0), () => { if (at(5) < 0) say('x', X + A / 2, Y + A + 26, C.gold, 28); });
            fade(g, on(5), () => { line(g, X, Y + A + 14, X + A + B, Y + A + 14, C.lime, 2.4); say('x + y', X + (A + B) / 2, Y + A + 38, C.lime, 27); line(g, X - 12, Y + B, X - 12, Y + A, C.lime, 2.4); say('x − y', X - 42, Y + B + H / 2, C.lime, 23); }); }),
        fx('Add the missing corner',
          "Now this, in whole numbers: x times y equals three x plus five y. One equation, two unknowns. Draw x y as a rectangle. Take off three x: a strip along the bottom. Take off five y: a strip down the side. But look, both strips want the same corner. You've taken it twice, so put fifteen back. What's left is x minus five, times y minus three, and it has to be fifteen. So it's one times fifteen or three times five, either way round. Four answers.",
          [T(600, 150, '$xy = 3x+5y$', 0.3, 'ink', 27), T(600, 225, '$xy-3x-5y = 0$', 3, 'ink', 25), T(600, 300, '$(x-5)(y-3) = 15$', 7, 'lime', 24), T(600, 385, '$(6,18)\\;\\;(8,8)$', 8.4, 'gold', 25), T(600, 430, '$(10,6)\\;\\;(20,4)$', 8.8, 'gold', 25)],
          (g, q) => { const { on, C, say } = q, X = 90, Y = 120, W = 340, H = 300, a = 110, b = 76, k = on(2), d = on(3, 1.6), e = on(4, 1.6), z = on(5), put = on(6, 1.2); if (k <= 0) return;
            fade(g, k, () => { rect(g, X, Y, W - a * (e > 0 ? 1 : 0), H - b * (d > 0 ? 1 : 0), BLUE); if (!e) say('xy', X + W / 2 - 40, Y + H / 2 - 20, DARK, 34); });
            fade(g, k, () => { say('y', X - 24, Y + H / 2, C.blue, 27); if (d < .1) say('x', X + W / 2, Y + H + 26, C.blue, 27); });
            if (d > 0) { const y = Y + H - b + 22 * d; rect(g, X, y, W, b, ROSE); say('3x', X + (W - a) / 2, y + b / 2 + 1, DARK, 30); if (z > 0) fade(g, z, () => rect(g, X + W - a, y, a, b, null, C.lime, 5)); }
            if (e > 0) { const x = X + W - a + (a + 20) * e; rect(g, x, Y, a, H, GOLD); say('5y', x + a / 2, Y + (H - b) / 2, DARK, 30); if (z > 0) fade(g, z, () => rect(g, x, Y + H - b, a, b, null, C.lime, 5)); }
            if (put > 0) { const y = Y + H - b + 22; fade(g, put, () => { say('15', X + W - a / 2, y + b / 2 + 1, DARK, 28); say('15', X + W + 20 + a / 2, Y + H - b / 2 + 1, DARK, 28); }); }
            if (e > .9) fade(g, on(7), () => say('(x − 5)(y − 3)', X + (W - a) / 2, Y + (H - b) / 2, DARK, 27)); }),
        { k: 'calc', h: 'How many pairs?', q: 'How many pairs of positive whole numbers $(x, y)$ satisfy $\\dfrac1x+\\dfrac1y = \\dfrac1{10}$?',
          qn: 'How many pairs of positive whole numbers satisfy one over x, plus one over y, equals a tenth?',
          fig: [{ t: 'graph', x: 600, y: 140, w: 310, h: 310, xr: [0, 120], yr: [0, 120], xt: [10, 50, 100], yt: [10, 50, 100], fns: [{ f: '10*x/(x-10)', a: 10.95, b: 120, col: 'blue' }], guides: [{ x: 10 }, { y: 10 }] }, { t: 'text', x: 925, y: 468, s: '$x$', col: 'dim', px: 20 }, { t: 'text', x: 616, y: 124, s: '$y$', col: 'dim', px: 20 },
            ...NINE.map(([x, y]) => S({ t: 'circle', x: GX(x), y: GY(y), r: 5, fill: 'gold', col: 'gold' }, 3)), S(T(640, 168, '$(11, 110)$', null, 'gold', 19), 3), S(T(905, 400, '$(110, 11)$', null, 'gold', 19, 'r'), 3)],
          steps: [
            { s: '$10y+10x = xy$', why: 'multiply by $10xy$', n: 'Get rid of the fractions. Multiply everything by ten x y.' },
            { s: '$(x-10)(y-10) = 100$', why: 'the missing corner is $10\\cdot10$', n: 'It wants to be a product. The missing corner is ten times ten, so a hundred goes on both sides.' },
            { s: '$x, y > 10$, so both factors are positive', why: '$\\tfrac1x < \\tfrac1{10}$', n: 'Could both factors be negative? No. One over x is less than a tenth, so x is more than ten, and so is y.' },
            { s: '$100$ has $9$ divisors: $9$ pairs', why: '$x-10 = 1, 2, 4, 5, 10, 20, 25, 50, 100$', n: 'So x minus ten can be any divisor of a hundred, and there are nine. Nine dots on the curve, from eleven, one hundred and ten, to one hundred and ten, eleven.' } ] },
        { k: 'tip', warn: true, h: 'Who did you divide by?', wrong: '$x^2 = 5x$, so $x = 5$',
          p: '$x^2-5x = x(x-5) = 0$, so $x = 0$ or $x = 5$. Bring everything to one side and factorise. Dividing by $x$ throws away the case $x = 0$.',
          n: "Here's a quiet way to lose a mark. Say x squared equals five x. Divide by x, and x is five. But zero works as well, and you've just divided by it. Bring everything to one side and factorise, and nothing gets lost.", strikeAt: 3 },
      ] },

      { t: 'Give it a name', sub: 'The opening puzzle, solved', s: [
        fx('Outer pair, inner pair',
          "Back to our four numbers. Call them n, n plus one, n plus two, n plus three. Don't multiply from left to right. Take the outer pair: n squared plus three n. Now the inner pair: n squared plus three n, plus two. Nearly the same! So name the number in the middle. Call it u. We have u minus one, times u plus one, and that's u squared minus one. Add the one. It's u squared, always. For a hundred, u is ten thousand three hundred and one.",
          [T(330, 490, '$(u-1)(u+1)+1 = u^2$', 8.5, 'lime', 29, 'c'), T(660, 490, '$u = 10\\,301$', 11, 'gold', 29)],
          (g, q) => { const { on, at, C, say, line } = q, X = [165, 375, 585, 795], Y = 205, N = ['n', 'n + 1', 'n + 2', 'n + 3']; X.forEach((x, i) => fade(g, on(1 + i * .15), () => { rect(g, x - 72, Y - 31, 144, 62, i % 3 ? BLUE : GOLD); say(N[i], x, Y + 1, DARK, 28); }));
            const arc = (a, b, y0, h, c, k) => { if (k <= 0) return; g.strokeStyle = c; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40 * k, x = mix(a, b, u), y = y0 + h * (1 - Math.pow(2 * u - 1, 4)); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); };
            arc(X[0], X[3], Y - 34, -38, C.gold, on(3, 1.2)); arc(X[1], X[2], Y + 34, 30, C.blue, on(4, 1.2));
            const L = 398, P = [250, 480, 710], k = on(3.6), w = on(4.6); fade(g, k, () => { line(g, 130, L, 830, L, EDGE, 2.4); });
            const drop = (y0, x1, s, c, a, sub) => { const z = ease(at(a) / 1.5); if (z <= 0) return; const y = mix(y0, L, z), x = mix(480, x1, z); q.dot(g, x, y, 9, c); fade(g, z, () => { say(s, x, y - 30, c, 25); }); fade(g, on(7), () => say(sub, x1, L + 32, c, 27)); };
            drop(135, P[0], 'n² + 3n', C.gold, 3.4, 'u − 1'); drop(270, P[2], 'n² + 3n + 2', C.blue, 4.4, 'u + 1'); fade(g, on(6), () => { q.dot(g, P[1], L, 11 + 2 * Math.sin(q.t * 4), C.lime); say('n² + 3n + 1', P[1], L - 30, C.lime, 25); say('u', P[1], L + 32, C.lime, 31); }); }),
        { k: 'q', q: 'For how many real numbers $x$ is $(x^2-5x+5)^2 = 1$?', qn: 'For how many real numbers x is this true: x squared minus five x plus five, all squared, equals one?',
          o: ['$1$', '$2$', '$3$', '$4$'], c: 3, a: 'Four: $x = 1, 2, 3, 4$',
          w: ['Name the bracket: $u^2 = 1$, so $u = 1$ or $u = -1$', '$x^2-5x+4 = 0$: $x = 1, 4$', '$x^2-5x+6 = 0$: $x = 2, 3$', '$2$ forgets $u = -1$'],
          an: "Four. Name the bracket u, and u squared is one. So u is one, which gives one and four. Or u is minus one, which gives two and three. Two forgets the minus. And if you multiplied it out, I'm sorry for your afternoon." },
      ] },

      { t: 'Sum and product', sub: 'Never find the roots', s: [
        fx('What a swap cannot change',
          "A square with side x plus y. Inside: x squared, y squared, and two rectangles, each x times y. Let the cut slide. The two numbers change all the time, but their sum, s, doesn't. So x squared plus y squared is the whole square, minus two rectangles. That's s squared minus two p, where p is the product. Cubes work too: s cubed minus three s p. Whenever swapping x and y changes nothing, s and p are all you need.",
          [T(570, 150, '$s = x+y,\\quad p = xy$', 3, 'ink', 26), T(570, 335, '$x^2+y^2 = s^2-2p$', 5, 'lime', 28), T(570, 405, '$x^3+y^3 = s^3-3sp$', 6, 'lime', 28)],
          (g, q) => { const a = q.at(2), f = .5 + .24 * Math.cos(.841 + Math.max(0, a) * .8); square(g, q, 110, 120, 350, f, q.on(0, 1.6)); fade(g, q.on(3), () => { const x = 10 * f, y = 10 - x; q.say('x = ' + x.toFixed(1) + '   y = ' + y.toFixed(1), 570, 215, q.C.gold, 25, 'left'); q.say('s = 10   p = ' + (x * y).toFixed(1), 570, 262, q.C.blue, 25, 'left'); }); }),
        { k: 'q', q: '$x+\\dfrac1x = 3$. What is $x^3+\\dfrac1{x^3}$?', qn: 'If x plus one over x is three, what is x cubed plus one over x cubed?',
          o: ['$27$', '$24$', '$18$', '$9$'], c: 2, a: '$27-9 = 18$',
          w: ['The partner of $x$ is $\\tfrac1x$: $s = 3$, and $p = 1$', '$s^3-3sp = 27-9 = 18$', '$27$ cubes each part separately', '$24$ takes away $3p$ and forgets the $s$'],
          an: "Eighteen. Treat one over x as y. The sum is three, and the product is one, for free. So twenty seven minus nine. Twenty seven alone cubes the pieces separately, and twenty four takes off three, not three times three. And you never found x. It has a root five in it, and nobody asked." },
      ] },

      { t: 'A square is never negative', sub: 'Where inequalities come from', s: [
        fx('Average against root',
          "Now for bigger and smaller. It nearly all comes from one fact: a square is never negative. Here's what that looks like. Put two lengths, a and b, end to end, and draw a half circle over them. The radius is their average. This height is the square root of a times b. Let the point slide. The height never beats the radius. They're equal only in the middle, when a equals b. That's the inequality of the means, A M G M.",
          [T(590, 165, '$(\\sqrt a-\\sqrt b)^2 \\ge 0$', 1, 'ink', 26), T(590, 245, '$\\dfrac{a+b}2 \\ge \\sqrt{ab}$', 9, 'lime', 30), T(590, 325, 'equal only if $a = b$', 8, 'gold', 23)],
          (g, q) => { const { on, at, C, say, line, dot } = q, X = 310, Y = 450, R = 235, m = at(6), th = m > 0 ? PI / 2 - .78 * Math.cos(m * .75) : PI / 2 - .78, px = X + R * Math.cos(th), py = Y - R * Math.sin(th), k = on(3, 1.5); if (k <= 0) return;
            line(g, X - R, Y, mix(X - R, px, cl(k * 2)), Y, C.gold, 5); if (k > .5) line(g, px, Y, mix(px, X + R, k * 2 - 1), Y, C.blue, 5); g.strokeStyle = C.lime; g.lineWidth = 2.6; g.beginPath(); g.arc(X, Y, R, PI, PI + PI * on(3.5, 1.5)); g.stroke(); fade(g, k, () => { say('a', (X - R + px) / 2, Y + 25, C.gold, 28); say('b', (px + X + R) / 2, Y + 25, C.blue, 28); });
            fade(g, on(4), () => { line(g, X, Y, X, Y - R, C.ink, 4); say('average', X - 10, Y - R - 20, C.ink, 23); }); fade(g, on(5), () => { line(g, px, Y, px, py, C.rose, 5); dot(g, px, py, 8, C.rose); if (Math.abs(px - X) > 55) say('√ab', px + (px > X ? -34 : 34), Y - R * Math.sin(th) / 2, C.rose, 25); });
            fade(g, on(5), () => { const a = 5 + 5 * Math.cos(th), b = 10 - a; say('average = 5', 590, 405, C.ink, 24, 'left'); say('√ab = ' + Math.sqrt(a * b).toFixed(2), 590, 445, C.rose, 24, 'left'); }); }),
        { k: 'calc', h: 'The biggest box, without calculus', q: 'Cut a square of side $x$ from each corner of a sheet $18\\,\\text{cm}$ by $18\\,\\text{cm}$ and fold up an open box. What is the largest possible volume?',
          qn: 'Cut a square of side x from each corner of a sheet, eighteen centimetres by eighteen, and fold up an open box. What is the largest possible volume?',
          fig: [{ t: 'rect', x: 600, y: 125, w: 300, h: 300, col: 'gold', fill: 'rgba(232,189,98,.16)' }, ...[['a', '652+22*sin(t)'], ['b', '848-22*sin(t)']].map(([, e]) => ({ t: 'line', x1: e, y1: 125, x2: e, y2: 425, col: 'rose', dash: [8, 7] })), ...['177+22*sin(t)', '373-22*sin(t)'].map(e => ({ t: 'line', x1: 600, y1: e, x2: 900, y2: e, col: 'rose', dash: [8, 7] })),
            T(750, 275, 'base', 0, 'ink', 24, 'c'), T(750, 150, 'side', 0, 'dim', 20, 'c'), T(750, 400, 'side', 0, 'dim', 20, 'c'), T(620, 150, '$x$', 0, 'rose', 22, 'c'), T(750, 448, '$18$', 0, 'gold', 23, 'c')].map(o => { delete o.at; return o; }),
          steps: [
            { s: '$V = x(18-2x)^2$', why: 'height $x$, base $18-2x$ each way', n: 'The height is x, and the base loses x at both ends. So x, times eighteen minus two x, squared.' },
            { s: 'Use $4x,\\;18-2x,\\;18-2x$: sum $36$', why: 'the sum must not depend on $x$', n: 'For A M G M, the three factors need a fixed sum. Four x does it: the x terms cancel, and the sum is thirty six.' },
            { s: '$4V \\le \\left(\\dfrac{36}3\\right)^3 = 1728$', why: 'a product is at most the average, cubed', n: 'Three numbers with average twelve have a product of at most twelve cubed. But that product is four V.' },
            { s: '$V \\le 432\\,\\text{cm}^3$, reached when $4x = 18-2x$: $x = 3$', why: '$3\\cdot12^2 = 432$', n: 'So V is at most four hundred and thirty two. Is it reached? The factors must be equal, so x is three. Three times twelve squared. Yes.' } ] },
        { k: 'draw', h: 'Two true steps, one wrong answer',
          n: "Here's the trap that catches strong students. Take x and y positive, adding to one. How small can one over x, plus nine over y, be? A M G M says at least six over root x y. And root x y is at most a half. So at least twelve. Both steps are true. But look at the curve: it never gets down to twelve. The first step needs y to be nine x. The second needs them equal. They can't both happen. The real minimum is sixteen.",
          items: [
            { t: 'graph', x: 90, y: 135, w: 420, h: 345, xr: [0, 1], yr: [0, 40], xt: [[0.25, '¼'], [0.5, '½'], [0.75, '¾']], yt: [10, 20, 30, 40], fns: [{ f: '1/x+9/(1-x)', a: 0.027, b: 0.77, col: 'gold' }], trace: { f: 0, x: '0.36-0.3*cos(0.7*t)' }, at: 2 },
            T(524, 496, '$x$', 2, 'dim', 20), T(132, 120, '$\\frac1x+\\frac9y$', 2, 'gold', 22),
            { t: 'line', x1: 90, y1: 376.5, x2: 510, y2: 376.5, col: 'red', dash: [9, 7], at: 5 }, T(520, 376, '$12$', 5, 'red', 23),
            { t: 'line', x1: 90, y1: 342, x2: 510, y2: 342, col: 'lime', dash: [4, 6], at: 11 }, T(520, 340, '$16$', 11, 'lime', 23),
            T(590, 150, '$\\dfrac1x+\\dfrac9y \\ge \\dfrac6{\\sqrt{xy}}$', 3, 'ink', 25), T(590, 290, '$\\sqrt{xy} \\le \\tfrac12$', 4, 'ink', 25), T(610, 212, 'equal if $y = 9x$', 8, 'rose', 22), T(610, 337, 'equal if $x = y$', 9, 'rose', 22), T(590, 425, 'never both', 10, 'rose', 26) ] },
        fx('Grow a circle until it touches',
          "So where does sixteen come from? From Cauchy and Schwarz, and they have a picture. Three x plus four y is fifty. How small can x squared plus y squared be? That's the distance to the origin, squared. So blow up a circle until it touches the line. It touches at six, eight, in the direction of three, four. The answer's a hundred. In algebra: fifty squared is at most twenty five, times what we want. The same inequality gives one plus three, squared: sixteen.",
          [T(600, 150, '$3x+4y = 50$', 2, 'gold', 26), T(935, 225, '$(3x+4y)^2 \\le (3^2+4^2)(x^2+y^2)$', 8, 'ink', 22, 'r'), T(600, 295, '$x^2+y^2 \\ge 100$', 7, 'lime', 27), T(935, 380, '$(1+3)^2 \\le (x+y)\\left(\\dfrac1x+\\dfrac9y\\right)$', 9, 'ink', 20, 'r'), T(650, 468, '$\\dfrac1x+\\dfrac9y \\ge 16$', 9.2, 'lime', 24)],
          (g, q) => { const { on, at, C, line, arrow, dot, say } = q, O = [90, 485], U = 28, P = (x, y) => [O[0] + x * U, O[1] - y * U], k = on(2, 1.4); if (on(1.5) <= 0) return; fade(g, on(1.5), () => { arrow(g, O[0], O[1], 575, O[1], EDGE, 2, 1, 10); arrow(g, O[0], O[1], O[0], 112, EDGE, 2, 1, 10); say('x', 582, O[1] + 20, C.dim, 21); say('y', O[0] - 20, 122, C.dim, 21); }); const a = P(0, 12.5), b = P(16.667, 0); line(g, a[0], a[1], mix(a[0], b[0], k), mix(a[1], b[1], k), C.gold, 4);
            const r = 10 * ease(at(5) / 3.4); if (r > 0) { g.strokeStyle = C.blue; g.lineWidth = 3; g.beginPath(); g.arc(O[0], O[1], r * U, -PI / 2, 0); g.stroke(); g.fillStyle = 'rgba(140,200,255,.13)'; g.beginPath(); g.moveTo(O[0], O[1]); g.arc(O[0], O[1], r * U, -PI / 2, 0); g.fill(); } if (at(4) > 0 && at(6) < 0) { const s = P(3 + 9 * (.5 - .5 * Math.cos(at(4) * 1.1)), 0), x = (s[0] - O[0]) / U, e = P(x, (50 - 3 * x) / 4); line(g, O[0], O[1], e[0], e[1], C.rose, 3); dot(g, e[0], e[1], 7, C.rose); } fade(g, on(6), () => { const p = P(6, 8); arrow(g, O[0], O[1], p[0], p[1], C.lime, 4, on(6), 15); dot(g, p[0], p[1], 8, C.lime); say('(6, 8)', p[0] + 50, p[1] - 14, C.lime, 25); }); }),
        { k: 'q', q: '$x > 0$. What is the smallest value of $x^2+\\dfrac{54}x$?', qn: 'Take x positive. What is the smallest value of x squared, plus fifty four over x?',
          o: ['about $28.6$', '$31$', '$27$', 'there is none'], c: 2, a: '$27$, at $x = 3$',
          w: ['Split: $x^2+\\tfrac{27}x+\\tfrac{27}x$. Now the product is $729$, a constant', '$\\ge 3\\sqrt[3]{729} = 27$, equal when $x^2 = \\tfrac{27}x$', '$28.6$ sets $x^2 = \\tfrac{54}x$: their product is $54x$, not constant', '$31$ is just $x = 2$'],
          an: "Twenty seven. Split the fraction into two halves. Then the three terms multiply to seven hundred and twenty nine, whatever x is, and three times its cube root is twenty seven. Setting the two original terms equal gives twenty eight point six, but their product isn't constant, so that proves nothing." },
      ] },

      { t: 'Let it cancel', sub: 'Telescopes', s: [
        fx('Ninety nine fractions',
          "Add a half, a sixth, a twelfth, and so on, up to one over ninety nine times a hundred. Ninety nine fractions. But each one is a gap. A half is the gap from one down to a half. A sixth is the gap from a half to a third. A twelfth, from a third to a quarter. So write every term as a difference, and look: minus a half, plus a half. Minus a third, plus a third. It all folds up like a telescope. One minus a hundredth is left.",
          [T(480, 490, '$\\dfrac1{k(k+1)} = \\dfrac1k-\\dfrac1{k+1}$', 6, 'ink', 23, 'c'), T(605, 180, '$= \\dfrac{99}{100}$', 9, 'lime', 28)],
          (g, q0) => { const q = Object.assign(q0, { g }), { on, at, C, say, line } = q, X = 90, W = 780, Y = 322, H = 66, k0 = on(0, .8), c = [GOLD, BLUE, ROSE, 'rgba(159,224,182,.75)']; rect(g, X, Y, W, H, 'rgba(240,244,232,.07)', EDGE, 2);
            for (let k = 1; k < 100; k++) { const s = k < 4 ? 2 + k : 5.4, a = k < 4 ? on(s, .9) : cl((at(s) - (k - 4) * .035) / .4); if (a <= 0) break; const x1 = X + W / k, x0 = X + W / (k + 1); fade(g, a, () => rect(g, x0 + .6, Y, Math.max(1, x1 - x0 - 1.2), H, c[(k - 1) % 4])); if (k < 4) fade(g, a, () => frac(q, '1', String(k * (k + 1)), (x0 + x1) / 2, Y + H / 2, DARK, 21)); }
            fade(g, k0, () => { say('0', X, Y + H + 20, C.dim, 21); say('1', X + W, Y + H + 20, C.dim, 21); }); [2, 3, 4].forEach((k, i) => fade(g, on(3 + i), () => frac(q, '1', String(k), X + W / k, Y + H + 27, C.dim, 17)));
            const A = [['1', '½'], ['½', '⅓'], ['⅓', '¼'], ['¼', '⅕'], ['', '']], sh = ease(at(8) / 2.2), F = [[1, 2], [2, 3], [3, 4], [99, 100]], XX = [150, 360, 570, 790], tg = [472, 480, 480, 491];
            F.forEach(([a, b], i) => { const x = mix(XX[i], tg[i], sh), v = on(6 + i * .18); if (v <= 0) return; const inner = 1 - sh * 1.3; const L = i === 0 ? 1 : inner, R = i === 3 ? 1 : inner; fade(g, v, () => { fade(g, L, () => a === 1 ? say('1', x - 42, 180, C.gold, 34) : frac(q, '1', String(a), x - 42, 180, C.gold, 25)); fade(g, i === 0 || i === 3 ? 1 - Math.sin(PI * sh) * .6 : inner, () => { if (i === 0 && sh > .5) return; say('−', i === 3 && sh > .5 ? mix(x, 480, sh) : x, 180, C.ink, 30); }); fade(g, R, () => frac(q, '1', String(b), x + 44, 180, C.blue, 25)); if (i === 1 || i === 2) fade(g, inner, () => say('+', (XX[i - 1] + XX[i]) / 2, 180, C.ink, 27)); if (i === 3) fade(g, inner, () => say('+ … +', (XX[2] + XX[3]) / 2, 180, C.ink, 27)); }); });
            const st = (x, a) => { const z = on(a, .5) * (1 - sh * 1.4); if (z > 0) fade(g, z, () => line(g, x - 22, 207, x - 22 + 44 * on(a, .5), 153, C.red, 4)); }; if (sh < .7) { st(XX[0] + 44, 6.6); st(XX[1] - 42, 6.8); st(XX[1] + 44, 7); st(XX[2] - 42, 7.3); } }),
        { k: 'q', q: '$\\dfrac1{1\\cdot3}+\\dfrac1{2\\cdot4}+\\dfrac1{3\\cdot5}+\\dots+\\dfrac1{9\\cdot11}$ is', qn: 'One over one times three, plus one over two times four, and so on, up to one over nine times eleven. What is it?',
          o: ['$\\tfrac5{11}$', '$\\tfrac{36}{55}$', '$\\tfrac{72}{55}$', '$\\tfrac{10}{11}$'], c: 1, a: '$\\tfrac12\\left(1+\\tfrac12-\\tfrac1{10}-\\tfrac1{11}\\right) = \\tfrac{36}{55}$',
          w: ['$\\tfrac1{k(k+2)} = \\tfrac12\\left(\\tfrac1k-\\tfrac1{k+2}\\right)$', 'The gap is two, so two terms survive at each end', '$\\tfrac5{11}$ keeps only the first and the last', '$\\tfrac{72}{55}$ forgets the $\\tfrac12$'],
          an: "Thirty six over fifty five. Each term is half of a difference, and the partner is two places away, not one. So two terms survive at each end: one and a half at the front, a tenth and an eleventh at the back. Five elevenths means you cancelled too much. Write out the first two and the last two, always." },
      ] },

      { t: 'Only a rule', sub: 'Sequences, and functions nobody gives you', s: [
        fx('Round and round',
          "Start with two. The rule: take one minus your number, and turn it upside down. Two gives minus one. Minus one gives a half. A half gives two. So we're back, and it goes round for ever. What's term two thousand and twenty six? Divide by three, and the remainder is one. So it's the same as term one: two. When a rule looks nasty, work out four terms before you think.",
          [T(560, 150, '$a_{n+1} = \\dfrac1{1-a_n}$', 1, 'ink', 27), T(560, 395, '$2026 = 3\\cdot675+1$', 7, 'ink', 25), T(560, 455, '$a_{2026} = a_1 = 2$', 8, 'lime', 29)],
          (g, q) => { const { on, at, C, say, dot } = q, O = [290, 312], R = 140, V = ['2', '−1', '½'], A = i => -PI / 2 + i * 2 * PI / 3, P = a => [O[0] + R * Math.cos(a), O[1] + R * Math.sin(a)], c = [C.gold, C.blue, C.rose];
            [0, 1, 2].forEach(i => { const k = on(2 + i, 1); if (k <= 0) return; g.strokeStyle = C.dim; g.lineWidth = 3; g.beginPath(); g.arc(O[0], O[1], R, A(i) + .3, A(i) + .3 + (2 * PI / 3 - .6) * k); g.stroke(); if (k > .95) { const e = P(A(i + 1) - .3), f = P(A(i + 1) - .36); q.K.head(g, f[0], f[1], e[0], e[1], C.dim, 15); } });
            V.forEach((v, i) => fade(g, i ? on(1.6 + i) : on(0), () => { const p = P(A(i)); g.fillStyle = '#14382f'; g.beginPath(); g.arc(p[0], p[1], 36, 0, 7); g.fill(); g.strokeStyle = c[i]; g.lineWidth = 3; g.stroke(); say(v, p[0], p[1] + 2, c[i], 33); }));
            const t = at(5); if (t > 0) { const n = Math.floor(t / .7), f = ease((t / .7 - n) * 1.25), p = P(A(n) + f * 2 * PI / 3), m = (n + Math.round(f)) % 3; dot(g, O[0] + (p[0] - O[0]) * 1.38, O[1] + (p[1] - O[1]) * 1.38, 9, C.gold2); say('term ' + (n + Math.round(f) + 1), O[0], O[1] + 2, c[m], 25); } [['1, 4, 7, …', 0], ['2, 5, 8, …', 1], ['3, 6, 9, …', 2]].forEach(([s, i]) => fade(g, on(5 + i * .2), () => { say('terms ' + s, 560, 230 + i * 40, c[i], 22, 'left'); say(V[i], 800, 230 + i * 40, c[i], 24, 'left'); })); }),
        { k: 'q', q: '$a_1 = 3$ and $a_{n+1} = \\dfrac1{1-a_n}$. What is $a_{2027}$?', qn: 'Same rule, but start with three. What is term two thousand and twenty seven?',
          o: ['$3$', '$-\\tfrac12$', '$\\tfrac23$', '$2027$ steps are needed'], c: 1, a: '$a_{2027} = a_2 = -\\tfrac12$',
          w: ['$3 \\to -\\tfrac12 \\to \\tfrac23 \\to 3$: period $3$ again', '$2027 = 3\\cdot675+2$: the second term', '$\\tfrac23$ counts one step too many'],
          an: "Minus a half. Three goes to minus a half, then two thirds, then three. And two thousand and twenty seven leaves remainder two, so it's the second term. Two thirds is off by one: term one is the start, not the first step." },
        fx('A function in disguise',
          "Last kind. You get no function, only a rule. This one says f of x plus y is f of x, plus f of y, plus two x y. So put in things that vanish. Both zero: f of nought is twice f of nought, so it's nought. And look at the pieces: you've seen this square before. Squaring obeys the rule. Is it the only one? No. Add seven x, and it still works. So the question has to tell you more, such as f of one is one.",
          [T(560, 130, '$f(x+y)$', 2, 'ink', 25), T(560, 172, '$= f(x)+f(y)+2xy$', 2.4, 'ink', 25), T(560, 232, '$x = y = 0$: $\\;f(0) = 2f(0)$', 4, 'blue', 23), T(560, 274, 'so $f(0) = 0$', 4.6, 'blue', 23), T(560, 345, '$f(x) = x^2$', 6, 'lime', 27), T(560, 395, '$f(x) = x^2+7x$', 9, 'rose', 27), T(560, 460, '$f(1) = 1$ decides', 10, 'gold', 24)],
          (g, q) => { const a = q.at(5); if (a < 0) return; square(g, q, 110, 120, 350, .5 + .2 * Math.cos(a * .8), q.on(5, 1.4)); }),
        { k: 'calc', h: 'Two equations in one', q: '$f(x)+2f(6-x) = 3x$ for all real $x$. Find $f(x)$.', qn: 'Here is the rule: f of x, plus twice f of six minus x, equals three x, for every real x. Find f.',
          fig: [{ t: 'line', x1: 600, y1: 290, x2: 900, y2: 290, col: 'lime' }, { t: 'line', x1: 750, y1: 150, x2: 750, y2: 410, col: 'dim', dash: [6, 7] }, { t: 'mover', x: '750+125*sin(0.8*t)', y: 290, r: 11, col: 'gold' }, { t: 'mover', x: '750-125*sin(0.8*t)', y: 290, r: 11, col: 'blue' }, { t: 'text', x: 600, y: 320, s: '$0$', al: 'c', col: 'dim' }, { t: 'text', x: 900, y: 320, s: '$6$', al: 'c', col: 'dim' }, { t: 'text', x: 764, y: 320, s: '$3$', col: 'dim' }, { t: 'text', x: 600, y: 170, s: 'gold: $x$', col: 'gold', px: 24 }, { t: 'text', x: 775, y: 170, s: 'blue: $6-x$', col: 'blue', px: 24 }],
          steps: [
            { s: 'Put $6-x$ for $x$: $\\;f(6-x)+2f(x) = 18-3x$', why: '$6-(6-x) = x$: the two swap places', n: 'The rule holds for every number, so use it for six minus x. Then x and six minus x just swap places.' },
            { s: 'Twice this: $\\;2f(6-x)+4f(x) = 36-6x$', why: 'now both have $2f(6-x)$', n: 'Now you have two equations for two unknowns, like any pair at school. Double the new one.' },
            { s: 'Subtract the first: $\\;3f(x) = 36-9x$', why: '$36-6x-3x$', n: 'Take away the original. The mirror term goes, and three f of x is thirty six minus nine x.' },
            { s: '$f(x) = 12-3x$', why: 'check: $(12-3x)+2(3x-6) = 3x$', n: "So f of x is twelve minus three x. Put it back into the rule and it works. That check isn't politeness: so far you've only shown what f must be." } ] },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'All of it together', s: [
        { k: 'tip', oly: true, h: 'Is $50\\,629$ a prime?',
          p: '$50\\,629 = 15^4+4$. Sophie Germain: $n^4+4 = (n^2+2)^2-(2n)^2$, so $n^4+4 = \\big((n-1)^2+1\\big)\\big((n+1)^2+1\\big)$. Here $197\\cdot257$.',
          n: "Is fifty thousand six hundred and twenty nine a prime? Nothing small divides it. But it's fifteen to the four, plus four. Add four n squared and take it away again, and you've got a difference of squares. That's Sophie Germain's trick, from about eighteen hundred. It gives one ninety seven times two fifty seven, in your head." },
        { k: 'tip', h: 'Say when they are equal',
          p: 'For a smallest or largest value, write three things: which inequality, why it applies (numbers $\\ge 0$, constant product or sum), and the $x$ where equality happens.',
          n: 'Exam tip. A bound alone is only half an answer. Name the inequality, say why you may use it, and show the value where the two sides are equal.' },
        { k: 'xq', ctx: '$x$ and $y$ are positive real numbers with $x+y = 8$. Let $p = xy$.', ctxn: 'Two positive real numbers, x and y, add to eight, and p is their product.',
          parts: [
            { q: 'Write $x^3+y^3$ in terms of $p$.', qn: 'Write x cubed plus y cubed in terms of p.', m: 2, a: ['M1 $s^3-3sp$ with $s = 8$', 'A1 $512-24p$'], an: 'Use s cubed minus three s p, with s equal to eight. Five hundred and twelve, minus twenty four p.' },
            { q: 'Find the largest possible $p$, and hence the smallest value of $x^3+y^3$.', qn: 'Find the largest possible p, and so the smallest value of x cubed plus y cubed.', m: 3, a: ['M1 $\\sqrt{xy} \\le \\tfrac{x+y}2 = 4$, as $x, y > 0$', 'A1 $p \\le 16$, equal when $x = y = 4$', 'A1 $x^3+y^3 \\ge 512-384 = 128$'], w: 'Without "equal when $x = y = 4$" the middle mark goes.', an: 'The root of p is at most the average, four. So p is at most sixteen, when both are four. The sum of cubes is smallest when p is largest: a hundred and twenty eight.' },
            { q: 'Find $x$ and $y$ if $x^3+y^3 = 224$.', qn: 'Find x and y if the sum of the cubes is two hundred and twenty four.', m: 3, a: ['M1 $512-24p = 224$, so $p = 12$', 'M1 roots of $t^2-8t+12 = 0$', 'A1 $2$ and $6$, in either order'], an: 'This time p is twelve. Two numbers with sum eight and product twelve are the roots of t squared minus eight t plus twelve. Two and six. Eight plus two hundred and sixteen checks.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['See $xy$, $x$ and $y$? Add the missing corner', 'The same ugly thing twice? Give it a name', 'Swapping changes nothing? Use $s$ and $p$', 'Smallest value? Find a square, and check equality', 'Long sum? Write each term as a difference', 'Only a rule? Put in what vanishes, then check'],
          at: [0, 1, 2, 3, 4, 5],
          n: "An x y with an x and a y wants its missing corner. The same ugly thing twice wants a name. If a swap changes nothing, use the sum and the product. For a smallest value, find a square, and check it can be reached. In a long sum, turn terms into differences. With only a rule, put in what vanishes, and check at the end. And if your working fills half a page, stop and look again. There's probably a better way to write it." },
      ] },
    ] });
})();
