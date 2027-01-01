// Number theory, topic 3 — Equations and approximations. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the top of a fraction (p, x) gold, the bottom (q, y) blue, the miss and what fails rose, results lime.
(function () {
  const PI = Math.PI, TAU = 2 * PI, R2 = Math.SQRT2;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al }), S = (o, step) => Object.assign(o, { step }), off = (o, until) => Object.assign(o, { until });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, dot: K.dot, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x, y, w, h); } };
  const shape = (g, p, fill, edge, lw) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.stroke(); } };
  const PAL = ['#e8bd62', '#8cc8ff', '#f6a58a', '#9fe0b6'];

  // 17 rows of 17 dots: the middle one stays, the other 288 go to two squares of 12 by 12
  const DOTS = []; for (let i = 0; i < 289; i++) { const c = i % 17, r = (i - c) / 17, a = [320 + c * 20, 140 + r * 20]; if (i === 144) { DOTS.push([a, a, 0]); continue; } const j = i < 144 ? i : i - 145, cc = j % 12, rr = (j - cc) / 12; DOTS.push([a, [(i < 144 ? 90 : 628) + cc * 22, 178 + rr * 22], ((i * 97) % 289) / 289]); }

  // 36 balls: a triangle of 8 rows, and a square of 6 by 6
  const BALLS = []; for (let r = 0; r < 8; r++) for (let c = 0; c <= r; c++) { const i = BALLS.length; BALLS.push([[270 + (c - r / 2) * 46, 142 + r * 46], [620 + (i % 6) * 48, 190 + Math.floor(i / 6) * 48]]); }

  // the rectangle 67 by 29 cut into squares: [x, y, side, group]
  const cuts = (w, h, max) => { const L = []; let x = 0, y = 0, k = 0, n = 0; while (w > 1e-9 && h > 1e-9 && L.length < max) { if (w >= h) { L.push([x, y, h, k]); x += h; w -= h; if (w < h - 1e-9) k++; } else { L.push([x, y, w, k]); y += w; h -= w; if (h < w - 1e-9) k++; } } return L; };
  const C67 = cuts(67, 29, 40), CR2 = [], LIM = [0, 0];
  // the same for root two, taking squares from the left, the top, the right and the bottom in turn, so the rest winds inwards
  { let x = 0, y = 0, w = R2, h = 1; for (let k = 0; k < 14; k++) { const m = k ? 2 : 1, a = Math.min(w, h); for (let j = 0; j < m; j++) { if (k % 4 === 0) { CR2.push([x, y, a, k]); x += a; w -= a; } else if (k % 4 === 1) { CR2.push([x, y, a, k]); y += a; h -= a; } else if (k % 4 === 2) { CR2.push([x + w - a, y, a, k]); w -= a; } else { CR2.push([x, y + h - a, a, k]); h -= a; } } } LIM[0] = x + w / 2; LIM[1] = y + h / 2; }

  // a line through (-1, 0) turned about that point: slope, hit point, sides
  const SL = [[1 / 2, '1/2', '3/5', '4/5', '3, 4, 5'], [1 / 3, '1/3', '4/5', '3/5', '4, 3, 5'], [2 / 3, '2/3', '5/13', '12/13', '5, 12, 13'], [1 / 5, '1/5', '12/13', '5/13', '12, 5, 13'], [3 / 4, '3/4', '7/25', '24/25', '7, 24, 25'], [2 / 5, '2/5', '21/29', '20/29', '21, 20, 29']];
  const FIFTH = Math.log2(1.5), TRI = [[8, 17], [20, 25], [36, 39], [112, 113]];

  BVL.add('nt-t3', {
    title: 'Equations and approximations',
    intro: 'A sheet of A4 hides a fraction that misses the root of two by almost nothing. Follow that miss and you meet right triangles, Pell\'s equation, proofs that say "never", and one small machine that explains leap years, pianos and sunflowers.',
    chapters: [
      { t: 'Off by one', sub: 'The fraction in your printer', s: [
        fx('A sheet of A4',
          N('Take a sheet of A4 and fold it in half.', 'Turn the half upright, and it has the same shape as the whole.', 'Only one shape does that: long over short has to be root two.', 'But root two is not a fraction, so no whole numbers hit it.', 'Now measure: two hundred and ninety seven by two hundred and ten millimetres.', "Divide both by three, and that's ninety nine over seventy.", 'Square them.', 'Nine thousand eight hundred and one, against nine thousand eight hundred.', 'It misses by one.'),
          [T(500, 150, 'long $:$ short $= \\sqrt2$', 2, 'ink', 27), T(500, 206, '$\\sqrt2 = p/q\\,$? Never.', 3, 'rose', 25), T(203, 513, '$210$ mm', 4, 'blue', 20, 'c'), T(346, 250, '$297$ mm', 4, 'gold', 20), T(500, 292, '$\\dfrac{297}{210} = \\dfrac{99}{70}$', 5, 'ink', 27), T(500, 372, '$99^2 = 9801$', 6.3, 'gold', 27), T(500, 420, '$2\\cdot70^2 = 9800$', 7.5, 'blue', 27), T(500, 482, 'one apart', 8, 'lime', 32)],
          (g, q) => {
            const { on, C, line } = q, w = 262, h = 371, x = 72, y = 122, f = on(0.4, 1.6), r = on(1, 1.6), cr = y + h / 2;
            box(g, x, y, w, h, r > 0 ? 'rgba(240,244,232,.05)' : null, C.dim, 2); box(g, x, cr, w, h / 2, `rgba(240,244,232,${mix(.16, .05, r)})`, C.ink, mix(2.6, 1.2, r));
            if (f < 1) { const k = Math.cos(f * PI); g.save(); g.fillStyle = k > 0 ? 'rgba(240,244,232,.16)' : 'rgba(232,189,98,.5)'; g.strokeStyle = C.ink; g.lineWidth = 2.6; const top = cr - k * h / 2, sk = 26 * Math.sin(f * PI); shape(g, [[x, cr], [x + w, cr], [x + w + sk, top], [x - sk, top]], g.fillStyle, C.ink, 2.6); g.restore(); }
            else { const W = w, H = h / 2, cx = mix(x + w / 2, x + H / 2, r), cy = mix(cr + H / 2, y + h - W / 2, r); g.save(); g.translate(cx, cy); g.rotate(r * PI / 2); box(g, -W / 2, -H / 2, W, H, 'rgba(232,189,98,.42)', C.gold, 3); g.restore(); }
            line(g, x, cr, x + w, cr, C.dim, 1.6, [6, 6]); const d = on(1.55, 1.2); if (d > 0) line(g, x, y + h, x + w * d, y + h - h * d, C.lime, 3);
          }),
        fx('The dot that is left over',
          N('You can watch a miss like that with smaller numbers.', 'Seventeen rows of seventeen dots.', 'Now build two equal squares, twelve by twelve.', 'Two hundred and eighty eight dots find a seat, and one is left standing.', 'So seventeen over twelve is nearly root two as well.', 'Which whole numbers miss by only one, and how do you find them without trying millions?'),
          [off(T(480, 496, '$17\\times17 = 289$', 1, 'gold', 26, 'c'), 2), T(211, 456, '$12\\times12$', 2.6, 'blue', 24, 'c'), T(749, 456, '$12\\times12$', 2.6, 'blue', 24, 'c'), T(480, 345, 'one left', 3.6, 'rose', 23, 'c'), T(480, 508, '$17^2 - 2\\cdot12^2 = 1,\\quad 17/12 = 1.4166\\dots$', 4, 'lime', 25, 'c')],
          (g, q) => {
            const { at, on, C, dot } = q; DOTS.forEach(([a, b, d], i) => { const e = cl(at(.6) * 1.2 - (i % 17 + i / 17) / 34), m = ease((at(2) - d * 2.2) / 1.5), x = mix(a[0], b[0], m), y = mix(a[1], b[1], m) - Math.sin(m * PI) * 30; if (e <= 0) return; const one = i === 144, z = one ? on(3.4) : 0; dot(g, x, y, (7 + 6 * z) * e, one && z > 0 ? C.rose : m > .5 && !one ? C.blue : C.gold); });
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['List every right triangle with whole sides', 'Get endless solutions of $x^2-dy^2=1$ from one', 'Prove that an equation has no whole solution', 'Find the best fraction for any number', 'Say why pianos have $12$ notes'],
          n: "The answer is one little machine, and it also explains your calendar and your piano." },
      ] },

      { t: 'Every right triangle at once', sub: 'Pythagoras in whole numbers', s: [
        fx('A line that sweeps a circle',
          N('Start with the oldest whole number equation: three squared plus four squared is five squared.', 'Divide by twenty five, and three fifths, four fifths is a point on a circle of radius one.', 'So hunting triangles means hunting fractions on a circle.', "Here's the trap: pin a line at the left end, and turn it.", 'Slope one half hits exactly our point.', 'Slope one third gives the same triangle on its side.', 'Slope two thirds: five, twelve, thirteen.', 'Every fraction you choose as a slope works, and no triangle escapes.'),
          [T(640, 132, '$x^2+y^2=1$', 1, 'ink', 26), T(570, 215, 'slope $t$', 3, 'dim', 20), T(700, 215, 'sides', 3, 'dim', 20), ...[['1/2', '3,\\;4,\\;5', 4], ['1/3', '4,\\;3,\\;5', 5], ['2/3', '5,\\;12,\\;13', 6], ['1/5', '12,\\;5,\\;13', 7.2], ['3/4', '7,\\;24,\\;25', 7.45], ['2/5', '21,\\;20,\\;29', 7.7]].flatMap(([a, b, k], i) => [T(580, 258 + i * 46, `$${a}$`, k, 'lime', 25), T(700, 258 + i * 46, `$${b}$`, k, 'gold', 25)])],
          (g, q) => {
            const { on, at, C, line, dot, say } = q, X = 290, Y = 320, R = 185; line(g, X - R - 35, Y, X + R + 35, Y, C.axis, 1.8); line(g, X, Y + R + 20, X, Y - R - 20, C.axis, 1.8); g.strokeStyle = C.ink; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, R, 0, TAU * on(0, 1.6)); g.stroke();
            const P = t => [X + R * (1 - t * t) / (1 + t * t), Y - R * 2 * t / (1 + t * t)], tri = (p, a, c) => fade(g, a, () => { shape(g, [[X, Y], [p[0], Y], p], 'rgba(232,189,98,.25)', c || C.gold, 2.6); });
            const K = [3, 4, 5, 6, 7.2, 7.45, 7.7], V = [.05, ...SL.map(s => s[0])]; let t = .05; K.forEach((k, i) => { if (i) t = mix(t, V[i], ease(at(k - .25) / (i > 3 ? .8 : 1.1))); });
            fade(g, on(1) * (1 - on(3, .5)), () => { const p = P(.5); tri(p, 1); dot(g, p[0], p[1], 9, C.gold); });
            if (at(3) > 0) { const p = P(t), e = on(3, .7), i = K.reduce((m, k, j) => at(k) > .1 ? j : m, 0); tri(p, e); fade(g, e, () => { line(g, X - R, Y, X - R + (p[0] - X + R) * 1.12, Y + (p[1] - Y) * 1.12, C.lime, 3.4); dot(g, p[0], p[1], 9, C.gold); dot(g, X - R, Y, 8, C.ink); }); if (i) say(`(${SL[i - 1][2]}, ${SL[i - 1][3]})`, p[0] + (p[0] > X + 130 ? 10 : 20), p[1] - 24, C.gold, 20, 'left'); }
            SL.forEach((s, i) => { if (at(K[i + 1]) > .6) { const p = P(s[0]); dot(g, p[0], p[1], 6, C.gold); } });
            fade(g, on(3, .5), () => say('(−1, 0)', X - R - 10, Y + 24, C.dim, 18, 'right'));
          }),
        { k: 'eq', h: 'Why it always lands on a fraction',
          lines: ['y = t(x+1) \\quad\\text{into}\\quad x^2-1+y^2=0', '(x+1)\\left[(x-1)+t^2(x+1)\\right]=0', 'x=\\frac{1-t^2}{1+t^2},\\qquad y=\\frac{2t}{1+t^2}', 't=\\tfrac nm:\\quad (m^2-n^2)^2+(2mn)^2=(m^2+n^2)^2'], box: 3, at: [0, 1, 2, 3],
          n: N('Put the line into the circle.', 'One factor is x plus one: that is the pin, which we knew.', 'The other gives x from t by plain arithmetic, so fractions in, fractions out.', 'Write t as n over m, and you have a recipe for triangles.') },
        { k: 'q', q: 'The line through $(-1,0)$ with slope $t=\\frac14$ meets the circle again. Which triangle does it give?', qn: 'The line through minus one, nought, with slope one quarter, meets the circle again. Which triangle does it give?',
          o: ['$3,\\,4,\\,5$', '$8,\\,15,\\,17$', '$1,\\,4,\\,\\sqrt{17}$', '$5,\\,12,\\,13$'], c: 1, a: '$8,\\,15,\\,17$',
          w: ['$m=4,\\;n=1$: $\\;m^2-n^2=15,\\;\\;2mn=8,\\;\\;m^2+n^2=17$', '$1,4,\\sqrt{17}$ uses $n$ and $m$ as the sides themselves', '$3,4,5$ needs $t=\\frac12$ or $\\frac13$; $5,12,13$ needs $\\frac23$ or $\\frac15$'],
          fig: [{ t: 'circle', x: 750, y: 290, r: 140, col: 'ink' }, { t: 'line', x1: 610, y1: 290, x2: 905, y2: 216, col: 'lime', w: 3 }, { t: 'line', x1: 590, y1: 290, x2: 910, y2: 290, col: 'dim', w: 1.6 }, { t: 'circle', x: 610, y: 290, r: 6, col: 'ink', fill: 'ink' }, { t: 'circle', x: 873.5, y: 224.1, r: 7, col: 'gold', fill: 'gold' }, T(720, 236, '$t=\\frac14$', null, 'lime', 22, 'c')],
          an: 'Eight, fifteen, seventeen. Take m four and n one: sixteen minus one, two times four, sixteen plus one. One, four, root seventeen takes m and n for the sides themselves.' },
        { k: 'calc', h: 'How many triangles?', q: 'One of the two short sides of a right triangle is $15$, and all sides are whole. How many such triangles are there?',
          qn: 'One of the two short sides of a right triangle is fifteen, and all sides are whole. How many such triangles are there?',
          fig: TRI.flatMap(([b, c], i) => [S({ t: 'path', pts: [[592, 200 + i * 92], [592, 200 + i * 92 - 46], [592 + b * 2.7, 200 + i * 92]], close: true, col: i === 1 || i === 2 ? 'rose' : 'gold', fill: i === 1 || i === 2 ? 'rgba(246,165,138,.2)' : 'rgba(232,189,98,.22)', w: 2.6 }, 2), S(T(582, 178 + i * 92, '$15$', null, 'ink', 18, 'r'), 2), S(T(Math.max(640, 592 + b * 1.35), 218 + i * 92, `$${b}$`, null, 'ink', 18, 'c'), 2), S(T(i === 3 ? 770 : 606 + b * 2.7, (i === 3 ? 154 : 172) + i * 92, `long side $${c}$`, null, i === 1 || i === 2 ? 'rose' : 'gold', 19), 2)]),
          steps: [
            { s: '$c^2-b^2=15^2=225$', why: 'call the other sides $b$ and $c$', n: 'Call the long side c and the other one b. Then c squared minus b squared is two hundred and twenty five.' },
            { s: '$(c-b)(c+b)=225$', why: 'a difference of squares always factors', n: 'That factors, so we need two whole numbers that multiply to it.' },
            { s: '$1\\cdot225,\\;\\;3\\cdot75,\\;\\;5\\cdot45,\\;\\;9\\cdot25$', why: '$15\\cdot15$ would make $b=0$', n: 'One, three, five or nine as the smaller factor. Fifteen times fifteen would leave b at nought, and that is no triangle.' },
            { s: '$c=113,\\;39,\\;25,\\;17$: four triangles', why: '$c$ is half the sum of the two factors', n: 'Half the sum gives c. Four triangles. The two pink ones are blown up copies of smaller ones, and the recipe alone would miss them.' } ] },
      ] },

      { t: 'Miss by exactly one', sub: 'Pell\'s equation', s: [
        fx('One step, again and again',
          N('Back to our near misses.', 'x squared minus two y squared equals one is called Pell\'s equation.', 'Its curve snuggles up to a line, and on that line x over y is exactly root two.', 'Whole solutions are grid points on the curve: one, nought, then three, two, then seventeen, twelve.', 'The gaps look wild.', 'But send a runner along the curve who speeds up steadily, like money with interest.', 'Every hop takes the same time.', 'So one single move, repeated, makes them all.'),
          [T(690, 150, '$x^2-2y^2=1$', 1, 'ink', 27), T(690, 205, '$y = x/\\sqrt2$', 2, 'dim', 23), T(690, 285, '$(1,0)$', 3, 'gold', 26), T(690, 330, '$(3,2)$', 3.4, 'gold', 26), T(690, 375, '$(17,12)$', 3.8, 'gold', 26), T(690, 450, 'equal times', 6, 'lime', 24), T(662, 517, '$x$', 0, 'dim', 20), T(68, 108, '$y$', 0, 'dim', 20)],
          (g, q) => {
            const { on, at, C, line, dot, sec } = q, X = x => 88 + x * 30, Y = y => 498 - y * 30; for (let i = 0; i <= 18; i++) for (let j = 0; j <= 12; j++) fade(g, .5 * on(0), () => dot(g, X(i), Y(j), 2.2, C.dim)); line(g, X(0), Y(0), X(19), Y(0), C.axis, 2); line(g, X(0), Y(0), X(0), Y(13), C.axis, 2);
            const L = on(2); if (L > 0) line(g, X(0), Y(0), X(18.2 * L), Y(18.2 * L / R2), C.dim, 2, [8, 7]); const pt = s => [X(Math.cosh(s)), Y(Math.sinh(s) / R2)], k = on(1, 2) * 3.56; if (k > 0) { g.strokeStyle = C.blue; g.lineWidth = 3.4; g.beginPath(); for (let i = 0; i <= 90; i++) { const p = pt(k * i / 90); i ? g.lineTo(...p) : g.moveTo(...p); } g.stroke(); }
            [[1, 0, 3], [3, 2, 3.4], [17, 12, 3.8]].forEach(([x, y, a]) => { const e = on(a, .5); if (e > 0) dot(g, X(x), Y(y), 10 * e, C.gold); });
            if (at(5) > 0) { const hop = 1.5, c = at(5) % (2 * hop + 1), s = Math.acosh(3) * Math.min(2, c / hop), p = pt(s), near = Math.abs(c % hop) < .22 && c > .1 ? 1 : 0; dot(g, p[0], p[1], 12, C.lime); [1, 2].forEach(i => { if (c > hop * i && c < hop * i + .5) { const z = (c - hop * i) / .5, P = pt(Math.acosh(3) * i); fade(g, 1 - z, () => { g.strokeStyle = C.lime; g.lineWidth = 4; g.beginPath(); g.arc(P[0], P[1], 12 + 26 * z, 0, TAU); g.stroke(); }); } }); }
          }),
        { k: 'eq', h: 'The move is a multiplication',
          lines: ['x^2-2y^2=(x+y\\sqrt2)(x-y\\sqrt2)', '\\text{miss of a product}=\\text{product of the misses}', '(3+2\\sqrt2)^2=17+12\\sqrt2', '(17+12\\sqrt2)(3+2\\sqrt2)=99+70\\sqrt2'], box: 3, at: [0, 1, 3, 4],
          n: N('Pack a pair into one number, x plus y root two, and the miss splits into brackets.', 'So multiply two such numbers, and their misses multiply too.', 'And one times one is one.', 'Square three plus two root two, and out comes seventeen, twelve.', 'Multiply once more: ninety nine, seventy, your sheet of paper.', 'The powers of the smallest solution give every solution there is.') },
        fx('Square and triangle',
          N('This turns up in odd places.', 'Here are thirty six balls in a triangle, eight rows deep.', 'The same balls make a perfect square, six by six.', 'One ball does both, then nothing until thirty six.', 'So what comes next?'),
          [T(270, 510, '$1+2+\\dots+8 = 36$', 1, 'gold', 23, 'c'), T(740, 474, '$6^2 = 36$', 2.3, 'blue', 25, 'c'), T(740, 515, 'next: ?', 4, 'rose', 26, 'c')],
          (g, q) => { const { on, at, C, dot } = q; BALLS.forEach(([a, b], i) => { const e = on(1 + i * .012, .5); if (e > 0) { fade(g, .28, () => dot(g, a[0], a[1], 19, C.gold)); const m = ease((at(2) - i * .045) / 1); dot(g, mix(a[0], b[0], m), mix(a[1], b[1], m) - 50 * Math.sin(m * PI), 19 * e, m > .5 ? C.blue : C.gold); } }); }),
        { k: 'calc', h: 'The next square triangle', q: 'After $1$ and $36$, which is the next number of balls that makes both a triangle and a square?', qn: 'After one and thirty six, which is the next number of balls that makes both a triangle and a square?',
          fig: [S(T(590, 150, '$x$', null, 'gold', 24, 'c'), 1), S(T(690, 150, '$y$', null, 'blue', 24, 'c'), 1), S(T(820, 150, 'balls', null, 'dim', 21, 'c'), 1), ...[[3, 2, 1], [17, 12, 36], [99, 70, 1225]].flatMap(([x, y, b], i) => [S(T(590, 220 + i * 80, `$${x}$`, null, 'gold', 28, 'c'), 2), S(T(690, 220 + i * 80, `$${y}$`, null, 'blue', 28, 'c'), 2), S(T(820, 220 + i * 80, `$${b}$`, null, i === 2 ? 'lime' : 'ink', 28, 'c'), i === 2 ? 3 : 2)])],
          steps: [
            { s: '$\\dfrac{n(n+1)}2=m^2$', why: '$n$ rows in the triangle, side $m$ in the square', n: 'With n rows, a triangle holds n times n plus one, over two. That should be m squared.' },
            { s: '$(2n+1)^2-8m^2=1$', why: 'times $8$, plus $1$: now the left is a square', n: 'Multiply by eight and add one, and the left side becomes two n plus one, squared. Call that bracket x, and two m y. That is x squared minus two y squared equals one.' },
            { s: 'Solutions: $(3,2),\\;(17,12),\\;(99,70)$', why: '$x=2n+1$, $\\;y=2m$', n: 'We have those already. Three, two is the single ball. Seventeen, twelve is thirty six.' },
            { s: '$m=35$: $\\;35^2=1225=\\dfrac{49\\cdot50}2$', why: 'always check in the original question', n: 'And ninety nine, seventy gives m thirty five: one thousand two hundred and twenty five balls, in forty nine rows. Your paper again.' } ] },
        { k: 'q', q: '$x^2-3y^2=1$ has the smallest solution $(2,1)$. Which is the next one?', qn: 'x squared minus three y squared equals one has the smallest solution two, one. Which is the next one?',
          o: ['$(4,2)$', '$(4,1)$', '$(5,3)$', '$(7,4)$'], c: 3, a: '$(2+\\sqrt3)^2=7+4\\sqrt3$, so $(7,4)$',
          w: ['$(2+\\sqrt3)^2=4+4\\sqrt3+3$, and $49-48=1$', '$(4,2)$ doubles the pair: the miss becomes $4$', '$(4,1)$ squares each part and forgets the middle term', '$(5,3)$: $\\;25-27=-2$'],
          an: 'Seven, four. Square two plus root three: four, plus three, plus four root three. Doubling the pair multiplies the miss by four. And four, one forgets the middle term of the square.' },
        { k: 'tip', more: true, h: 'The cattle of the Sun', p: 'Archimedes sent his colleagues a riddle about a herd. Its hidden heart is an equation $x^2-dy^2=1$. The smallest herd that fits has a number with $206\\,545$ digits.',
          n: "Don't be fooled by small numbers. Archimedes once sent a riddle about the cattle of the Sun, with a Pell equation inside. The smallest herd that fits is a number with more than two hundred thousand digits." },
      ] },

      { t: 'Three ways to say never', sub: 'Remainders, size, descent', s: [
        fx('Trap one: remainders',
          N('Some equations have no whole solution, and a million failed tries prove nothing.', 'Take x squared minus three y squared equals two.', 'Sort numbers into three rooms by what is left when you divide by three.', 'Now send in the squares: nought, one, four, nine, sixteen, and so on.', 'Nobody ever walks into room two.', 'But three y squared leaves nothing over, so x squared would have to.', 'No solution, and it took one line.'),
          [T(480, 128, '$x^2-3y^2=2$', 1, 'gold', 29, 'c'), ...[0, 1, 2].map(i => T(190 + i * 290, 470, `remainder $${i}$`, 2, i === 2 ? 'rose' : 'dim', 22, 'c')), T(770, 310, 'empty', 4, 'rose', 26, 'c'), T(480, 518, 'modulo $3$: $\\;x^2\\equiv2$, impossible', 6, 'lime', 24, 'c')],
          (g, q) => {
            const { on, at, sec, C, dot, say } = q; [0, 1, 2].forEach(i => fade(g, on(2 + i * .1), () => box(g, 75 + i * 290, 190, 230, 250, 'rgba(240,244,232,.05)', i === 2 && at(4) > 0 ? C.rose : C.dim, i === 2 && at(4) > 0 ? 4 : 2.4)));
            const d = (sec(5) - sec(3)) / 12, cnt = [0, 0, 0]; for (let n = 0; n < 12; n++) { const r = n * n % 3, j = cnt[r]++, e = ease((at(3) - n * d) / .7); if (e <= 0) continue; const X = 75 + r * 290 + 45 + (j % 3) * 70, Y = 230 + Math.floor(j / 3) * 72, x = mix(480, X, e), y = mix(150, Y, e); dot(g, x, y, 28, r ? C.blue : C.gold); say(String(n * n), x, y + 1, '#0a1914', 22); }
          }),
        fx('Trap two: no room',
          N('Second trap: size.', 'Can x squared plus x plus one be a square, for positive x?', 'Lay out x squared as tiles.', 'The next square needs two sides and the corner: two x plus one tiles.', 'You only have x plus one.', 'Too many for this square, too few for the next, and between neighbours there are no squares.'),
          [T(560, 150, '$y^2=x^2+x+1$', 1, 'gold', 28), T(560, 230, '$x^2$', 2, 'blue', 27), T(560, 290, 'needed: $2x+1$', 3, 'dim', 25), T(560, 345, 'in hand: $x+1$', 4, 'rose', 25), T(560, 440, '$x^2<y^2<(x+1)^2$', 5, 'lime', 29), T(560, 490, 'never', 5.5, 'lime', 27)],
          (g, q) => {
            const { on, at, C } = q, s = 46, x0 = 95, y0 = 130, n = 7; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) fade(g, on(2 + (r + c) * .03, .5) * .8, () => box(g, x0 + c * s + 2, y0 + (r + 1) * s + 2, s - 4, s - 4, C.blue));
            const ed = []; for (let r = 0; r <= n; r++) ed.push([n, r + 0]); for (let c = n - 1; c >= 0; c--) ed.push([c, 0]); ed.reverse(); const E = []; for (let r = n; r >= 1; r--) E.push([n, r]); E.push([n, 0]); for (let c = n - 1; c >= 0; c--) E.push([c, 0]);
            E.forEach(([c, r], i) => { fade(g, on(3 + i * .03, .4), () => { g.setLineDash([5, 5]); box(g, x0 + c * s + 3, y0 + r * s + 3, s - 6, s - 6, null, C.dim, 2); g.setLineDash([]); }); if (i < n + 1) { const e = ease((at(4) - i * .13) / .7); fade(g, e, () => box(g, x0 + c * s + 2 + (1 - e) * 120, y0 + r * s + 2, s - 4, s - 4, C.rose)); } });
          }),
        fx('Trap three: descent',
          N("Third trap, Fermat's favourite: descent.", 'Suppose x to the fourth plus y to the fourth were a square, z squared.', 'Then a right triangle hides inside, and in that one sits another.', 'Out comes a new solution, with a smaller z.', 'Do it again, and it shrinks again, and again.', 'But whole numbers cannot fall for ever.', 'So there was never a first solution.', 'Fermat claimed the same for every power above two, and that took until the nineteen nineties, and Andrew Wiles.'),
          [T(560, 130, '$x^4+y^4=z^2$', 1, 'gold', 29), T(66, 130, 'size of $z$', 1, 'dim', 20), T(560, 205, '$u^4+w^4=v^2,\\;\\; v<z$', 3, 'ink', 26), T(560, 275, 'again, and again …', 4, 'dim', 23), T(480, 518, 'whole numbers stop at $1$: no solution', 6, 'lime', 25, 'c'), T(600, 342, '$n>2$: Wiles', 7, 'gold', 23)],
          (g, q) => {
            const { on, at, sec, C, line, dot } = q, H = [330, 262, 206, 158, 118, 84, 56, 32], X = i => 70 + i * 62, base = 484, k0 = [1, 3, 4, 4.2, 4.4, 4.6, 4.8, 5]; line(g, 50, base, 910, base, C.axis, 3);
            H.forEach((h, i) => fade(g, on(k0[i], .5) * .8, () => box(g, X(i), base - h, 52, h, i ? C.blue : C.gold))); const tm = k0.map(sec); let p = null; for (let i = 0; i < 8; i++) if (q.t >= tm[i]) { const a = [X(i) + 26, base - H[i] - 12], L = i < 7 ? tm[i + 1] : sec(5) + 1.2, d = Math.min(.9, L - tm[i]), e = cl((q.t - (L - d)) / d), b = i < 7 ? [X(i + 1) + 26, base - H[i + 1] - 12] : [X(8) + 70, base - 12]; p = [mix(a[0], b[0], e), mix(a[1], b[1], e * e) - 40 * Math.sin(e * PI)]; }
            if (p) { dot(g, p[0], p[1], 13, C.rose); } const z = on(6); if (z > 0) { g.strokeStyle = C.rose; g.lineWidth = 6; g.beginPath(); const cx = X(8) + 70, cy = base - 48, r = 18 * z; g.moveTo(cx - r, cy - 40 - r); g.lineTo(cx + r, cy - 40 + r); g.moveTo(cx + r, cy - 40 - r); g.lineTo(cx - r, cy - 40 + r); g.stroke(); }
          }),
        { k: 'tip', warn: true, h: 'Remainders can only say no', wrong: 'It works modulo every number, so it has a whole solution.', strikeAt: 1,
          p: '$x^2-34y^2=-1$ can be solved modulo every $n$, and has no solution in whole numbers. One remainder that fails is a proof. Remainders that fit prove nothing.',
          n: N('It works modulo every number, so there must be a solution?', 'No.', 'This equation with thirty four passes every remainder test there is, and still has no whole solution.', 'Remainders can only say no.') },
        { k: 'q', q: 'Which remainders prove that $x^3+y^3+z^3=4$ has no whole solution?', qn: 'Which remainders prove that x cubed plus y cubed plus z cubed equals four has no whole solution?',
          o: ['modulo $2$', 'modulo $7$', 'modulo $9$', 'none: it has a solution'], c: 2, a: 'Modulo $9$',
          w: ['Cubes modulo $9$ are only $0,\\,1,\\,-1$: three of them add up to $-3$ to $3$', '$4\\equiv-5$ is out of reach', 'Modulo $7$ cubes are $0,\\pm1$ too, but $-1-1-1=-3\\equiv4$ fits', 'Modulo $2$: $\\;0+0+0$ fits'],
          an: 'Modulo nine. Cubes leave only nought, one or minus one, so three of them never reach four. Modulo seven fails, because there minus three and four are the same.' },
      ] },

      { t: 'The fraction machine', sub: 'Continued fractions', s: [
        fx('Cut off squares',
          N('Now, how do you find the good fractions?', 'Take a rectangle, sixty seven by twenty nine, and keep cutting off the biggest square you can.', 'Two fit.', 'The strip that is left takes three smaller ones.', 'Then four.', 'Then two tiny ones, and nothing is left.', 'Two, three, four, two: that is its continued fraction.', 'In numbers: take off the whole part, turn the rest upside down, repeat.'),
          [T(500, 370, '$67$', 1, 'gold', 24, 'c'), T(46, 234, '$29$', 1, 'blue', 24, 'r'), ...[['2', 2, 'gold'], ['3', 3, 'blue'], ['4', 4, 'rose'], ['2', 5, 'green']].map(([s, k, c], i) => T(690 + i * 58, 150, `$${s}$`, k, c, 42, 'c')), T(777, 206, 'squares of each size', 5.5, 'dim', 20, 'c'), T(777, 350, 'the last strip, enlarged', 4, 'dim', 19, 'c'), T(60, 448, '$\\dfrac{67}{29}=2+\\cfrac1{3+\\cfrac1{4+\\cfrac12}}$', 6, 'ink', 20), T(580, 440, 'take off the whole part', 7, 'lime', 23), T(580, 480, 'turn the rest over', 7.5, 'lime', 23)],
          (g, q) => {
            const { on, C, K } = q, s = 8, x0 = 60, y0 = 118; fade(g, on(1), () => box(g, x0, y0, 67 * s, 29 * s, 'rgba(240,244,232,.05)', C.ink, 2.6)); const c = [0, 0, 0, 0]; C67.forEach(([x, y, a, k]) => { const j = c[k]++, e = on(2 + k + j * .14, .55); fade(g, e * .82, () => { const z = a * s * (1 - e) * .15; box(g, x0 + x * s + 1 + z, y0 + y * s + 1 + z, a * s - 2 - 2 * z, a * s - 2 - 2 * z, PAL[k]); }); });
            const S2 = 29, ax = 646, ay = 262; fade(g, on(4, .5), () => { g.strokeStyle = C.dim; g.lineWidth = 1.6; g.setLineDash([5, 5]); g.beginPath(); g.moveTo(x0 + 67 * s + 3, y0 + 28 * s); g.lineTo(ax - 6, ay + 29); g.stroke(); g.setLineDash([]); box(g, ax, ay, 9 * S2, 2 * S2, 'rgba(240,244,232,.05)', C.ink, 2.2); }); const d = [0, 0, 0, 0]; C67.filter(z => z[3] > 1).forEach(([x, y, a, k]) => { const j = d[k]++; fade(g, on(2 + k + .15 + j * .14, .5) * .85, () => box(g, ax + (x - 58) * S2 + 1, ay + (y - 27) * S2 + 1, a * S2 - 2, a * S2 - 2, PAL[k])); });
          }),
        fx('Feed it a sheet of paper',
          N('Feed it our sheet of paper, long over short.', 'One square comes off.', 'Then two.', 'And now the strip that is left has the same shape as the strip before.', 'So two again, and two, and two.', "It never ends, so root two can't be a fraction."),
          [T(740, 150, '$\\sqrt2=[1;2,2,2,\\dots]$', 4, 'gold', 29, 'c'), T(740, 235, 'same shape,', 3, 'lime', 24, 'c'), T(740, 268, 'smaller each time', 3.2, 'lime', 24, 'c'), T(740, 420, 'a fraction would stop', 5, 'rose', 24, 'c')],
          (g, q) => {
            const { on, at, sec, C } = q, z = Math.exp(Math.log(1 + R2) * 4.6 * ease(at(3.3) / (q.sec(5.7) - sec(3.3)))), B = 340, bx = 60, by = 145, w = B * R2, lx = bx + LIM[0] * B, ly = by + LIM[1] * B, m = cl(Math.log(z) / 1.6), fxx = mix(lx, bx + w * .55, m), fy = mix(ly, by + B * .5, m), X = v => fxx + (v - LIM[0]) * B * z, Y = v => fy + (v - LIM[1]) * B * z;
            g.save(); g.beginPath(); g.rect(bx - 3, by - 3, w + 6, B + 6); g.clip(); box(g, X(0), Y(0), w * z, B * z, 'rgba(240,244,232,.06)', C.ink, 2.6);
            CR2.forEach(([x, y, a, k], i) => { const e = i === 0 ? on(1, .7) : i < 3 ? on(2 + (i - 1) * .4, .6) : cl((a * B * z - 26) / 30); fade(g, e * .84, () => box(g, X(x) + 1, Y(y) + 1, a * B * z - 2, a * B * z - 2, PAL[k % 4])); }); g.restore(); box(g, bx - 3, by - 3, w + 6, B + 6, null, 'rgba(228,238,178,.3)', 2);
          }),
        fx('Stop early, get a fraction',
          N('Stop the machine early, and you get a fraction, called a convergent.', 'There is a quick rule: the new number, times the last entry, plus the one before.', 'Two threes plus one is seven, two twos plus one is five.', 'Seventeen over twelve.', 'Forty one over twenty nine.', 'Ninety nine over seventy: there is your paper.', 'And look at the misses.', 'Minus one, one, minus one, one: the machine solves the equation as it goes.'),
          [T(150, 170, '$a_k$', 0, 'lime', 25, 'r'), T(150, 255, '$p_k$', 0, 'gold', 25, 'r'), T(150, 325, '$q_k$', 0, 'blue', 25, 'r'), T(172, 440, '$p^2-2q^2$', 6, 'rose', 22, 'r'), ...[[1, 1, 1, 0], [2, 3, 2, .5], [2, 7, 5, 2], [2, 17, 12, 3], [2, 41, 29, 4], [2, 99, 70, 5]].flatMap(([a, p, r, k], i) => [T(240 + i * 128, 170, `$${a}$`, k, 'lime', 29, 'c'), T(240 + i * 128, 255, `$${p}$`, k + .3, 'gold', 33, 'c'), T(240 + i * 128, 325, `$${r}$`, k + (k > 1 && k < 3 ? .7 : .4), 'blue', 33, 'c'), T(240 + i * 128, 440, i % 2 ? '$1$' : '$-1$', 6.3 + i * .2, i % 2 ? 'lime' : 'rose', 29, 'c')]), T(480, 508, '$p_k=a_kp_{k-1}+p_{k-2},\\quad q_k=a_kq_{k-1}+q_{k-2}$', 1, 'ink', 23, 'c')],
          (g, q) => {
            const { on, at, C, line } = q, X = i => 240 + i * 128; line(g, 180, 210, 930, 210, C.axis, 1.8); line(g, 180, 375, 930, 375, 'rgba(228,238,178,.25)', 1.6); for (let i = 0; i < 6; i++) fade(g, on(i < 2 ? i * .4 : i, .4), () => line(g, X(i) - 24, 290, X(i) + 24, 290, C.dim, 2.4));
            [[2, 2], [3, 3], [4, 4], [5, 5]].forEach(([i, k]) => { const a = on(k, .4) * (1 - on(k + .96, .3)); if (k < 5 || at(6) < 0) fade(g, a, () => { [[i - 1, 255, C.gold], [i - 2, 255, C.gold], [i - 1, 325, C.blue], [i - 2, 325, C.blue]].forEach(([c, y, col]) => { g.strokeStyle = col; g.lineWidth = 2.6; if (c < i - 1) g.setLineDash([6, 5]); else g.setLineDash([]); g.beginPath(); g.arc(X(c), y, 31, 0, TAU); g.stroke(); }); g.setLineDash([]); g.strokeStyle = C.lime; g.beginPath(); g.arc(X(i), 170, 26, 0, TAU); g.stroke(); }); });
          }),
        { k: 'q', q: '$\\sqrt3=[1;1,2,1,2,\\dots]$. Its first convergents are $\\frac11,\\;\\frac21,\\;\\frac53$. What comes next?', qn: 'Root three is one, one, two, one, two, and so on. The first convergents are one, two, and five thirds. What comes next?',
          o: ['$\\dfrac74$', '$\\dfrac{12}7$', '$\\dfrac83$', '$\\dfrac75$'], c: 0, a: '$\\dfrac{1\\cdot5+2}{1\\cdot3+1}=\\dfrac74$',
          w: ['The next number in the list is $1$: top $5+2$, bottom $3+1$', '$12/7$ uses the $2$ after it', '$7/5$ is a convergent of $\\sqrt2$', 'Check: $7^2-3\\cdot4^2=1$'],
          an: 'Seven quarters. The next number is one, so five plus two, over three plus one.' },
        { k: 'calc', h: 'Leap years', q: 'A year has $365.24219$ days. Which share of the years should be leap years? Find simple rules.',
          qn: 'A year has three hundred and sixty five point two four two one nine days. Which share of the years should be leap years? Find simple rules.',
          fig: [S(T(745, 130, 'days wrong after $1000$ years', null, 'dim', 20, 'c'), 2), S({ t: 'chart', x: 590, y: 175, w: 320, h: 255, vals: [7.81, 0.31, 0.23, 0], labels: ['1/4', '97/400', '8/33', '31/128'], cols: ['rose', 'gold', 'blue', 'green'], dp: 2, max: 8.4, px: 18 }, 2)],
          steps: [
            { s: '$0.24219=[0;4,7,1,3,\\dots]$', why: '$\\frac1{0.24219}=4.129$, $\\;\\frac1{0.129}=7.75$, …', n: 'Feed in the part after the point. Turned over, it is four point one two nine, so four. Then seven, one, three.' },
            { s: '$\\dfrac14,\\;\\dfrac7{29},\\;\\dfrac8{33},\\;\\dfrac{31}{128}$', why: 'the table: times the new number, plus the one before', n: 'The table gives a quarter, seven twenty ninths, eight thirty thirds, thirty one over a hundred and twenty eight.' },
            { s: '$\\frac14-0.24219=0.00781$', why: 'a day wrong every $128$ years', n: "One quarter is Julius Caesar's rule: a day wrong every hundred and twenty eight years. It was mended in fifteen eighty two." },
            { s: 'Ours: $\\dfrac{97}{400}$. Better: $\\dfrac{31}{128}$', why: 'a day in about $3200$ years; a day in $400\\,000$', n: 'Ours has ninety seven leap years in four hundred, and slips a day in about three thousand two hundred years. Thirty one in a hundred and twenty eight would hold for four hundred thousand. Nobody has dared.' } ] },
      ] },

      { t: 'How good is good?', sub: 'Pi, pianos and sunflowers', s: [
        fx('Zoom in on pi',
          N('Give the machine pi, and it says three, seven, fifteen, one, two hundred and ninety two.', 'Each tick is a fraction with a bottom up to a hundred and twenty.', 'Zoom in on pi.', 'Three is gone, and now twenty two sevenths leaves.', 'Closer, and the crowd thins out.', 'One stays: three hundred and fifty five over a hundred and thirteen.', 'It misses by less than three ten millionths.', 'The reason is that huge next number.'),
          [T(480, 132, '$\\pi=[3;7,15,1,292,\\dots]$', 0, 'gold', 29, 'c'), T(480, 500, '$355/113-\\pi=0.00000027$', 6, 'lime', 26, 'c')],
          (g, q) => {
            const { on, at, sec, C, line, say } = q, k = ease(at(2) / (sec(5.6) - sec(2))), w = .18 * Math.exp(-Math.log(.18 / 6e-7) * k), X = v => 480 + (v - PI) / w * 420, y = 330; line(g, 50, y, 910, y, C.axis, 2.4);
            fade(g, on(1), () => { const near = []; for (let b = 1; b <= 120; b++) { const lo = Math.ceil((PI - w) * b), hi = Math.floor((PI + w) * b); for (let a = lo; a <= hi; a++) { let m = a, n = b; while (n) { const r = m % n; m = n; n = r; } if (m === 1) { const h = 12 + 74 / Math.sqrt(b); line(g, X(a / b), y - h, X(a / b), y + h, 'rgba(228,238,178,.5)', b < 12 ? 3 : 1.5); } } } });
            line(g, 480, 205, 480, 455, C.rose, 4); say('π', 480, 188, C.rose, 30);
            [[3, 1, '3'], [22, 7, '22/7'], [333, 106, '333/106'], [355, 113, '355/113']].forEach(([a, b, s], i) => { const x = X(a / b), e = cl((cl(Math.abs(x - 480) / 46) - .4) * 3) * cl((440 - Math.abs(x - 480)) / 40) * on(1.4 + i * .1); if (e > 0 && Math.abs(x - 480) < 440) fade(g, e, () => { line(g, x, y - 72, x, y + 72, i === 3 ? C.lime : C.gold, 4); say(s, x, y + 94, i === 3 ? C.lime : C.gold, 25); }); });
            fade(g, on(2), () => say('zoom ×' + Math.round(.18 / w).toLocaleString('en').replace(/,/g, ' '), 905, 205, C.dim, 22, 'right'));
          }),
        { k: 'eq', h: 'How far off can it be?',
          lines: ['\\left|\\alpha-\\frac{p_k}{q_k}\\right|<\\frac1{a_{k+1}\\,q_k^{\\,2}}', '\\left|\\pi-\\frac{355}{113}\\right|<\\frac1{292\\cdot113^2}=2.7\\times10^{-7}'], box: 0, at: [0, 2],
          note: 'And no fraction with the same or a smaller bottom comes nearer than a convergent.',
          n: N('The error is below one over the next number, times the bottom squared.', 'So if a large number comes next, stop just before it.', 'For pi, that is the two hundred and ninety two at work.', 'And no fraction with a smaller bottom beats a convergent.') },
        { k: 'q', q: '$\\alpha=[0;2,3,40,1,\\dots]$. You want a very good fraction with a small bottom. Which do you take?', qn: 'Alpha has the list nought, two, three, forty, one. You want a very good fraction with a small bottom. Which do you take?',
          o: ['$\\dfrac12$', '$\\dfrac37$', '$\\dfrac{121}{282}$', '$\\dfrac25$'], c: 1, a: '$[0;2,3]=\\dfrac37$, off by less than $\\dfrac1{40\\cdot49}$',
          w: ['$\\dfrac1{2+\\frac13}=\\dfrac37$: cut just before the $40$', '$121/282$ cuts after the $40$: a bottom $40$ times as large for a little gain', '$1/2$ stops too early: the next number is only $3$', '$2/5$ is not a convergent at all'],
          an: 'Three sevenths. Stop just before the forty. Going one further makes the bottom forty times as large for very little. One half stops too early.' },
        fx('Why a piano has twelve notes',
          N('An octave doubles the pitch, and a fifth multiplies it by three halves.', 'Let an octave be one full turn, and a fifth is zero point five eight five of a turn.', 'Stack fifths, and hope to land where you began.', 'Five come close: the five notes of much folk music.', 'Twelve take seven turns, and miss by a hair.', 'Three fifths, seven twelfths: both are convergents.', 'The next good ones need forty one or fifty three notes, and very long arms.'),
          [T(545, 150, 'fifth: $\\log_2 1.5=0.585$', 1, 'gold', 23), T(545, 205, '$=[0;1,1,2,2,3,\\dots]$', 1.5, 'ink', 23), T(560, 300, '$3/5$', 3, 'blue', 27), T(660, 300, 'five notes', 3.2, 'blue', 23), T(560, 375, '$7/12$', 4, 'lime', 27), T(660, 375, 'the piano', 4.4, 'lime', 23), T(560, 450, '$24/41,\\;\\;31/53$', 6, 'dim', 25)],
          (g, q) => {
            const { at, sec, on, C, line, dot, say } = q, X = 290, Y = 312, R = 172, P = (a, r) => [X + (r || R) * Math.sin(TAU * a), Y - (r || R) * Math.cos(TAU * a)]; g.strokeStyle = C.dim; g.lineWidth = 2.4; g.beginPath(); g.arc(X, Y, R, -PI / 2, -PI / 2 + TAU * on(0, 1.5)); g.stroke();
            let n = 0; const d1 = (sec(3.4) - sec(2)) / 5, d2 = (sec(4.5) - sec(3.5)) / 7; n = at(2) < 0 ? 0 : at(3.5) < 0 ? Math.min(5, at(2) / d1) : Math.min(12, 5 + at(3.5) / d2); if (at(1) > 0 && at(2) < 0) n = Math.min(1, at(1) / 1.4) ; if (at(2) > 0 && at(3.5) < 0) n = Math.max(1, n);
            const m = Math.floor(n), f = ease(n - m); for (let i = 0; i < Math.min(m, 12); i++) { const a = P(i * FIFTH), b = P((i + 1) * FIFTH); line(g, a[0], a[1], b[0], b[1], i > m - 2 ? C.gold : 'rgba(232,189,98,.38)', i > m - 2 ? 3 : 2); } if (f > 0) { const a = P(m * FIFTH), b = P((m + 1) * FIFTH); line(g, a[0], a[1], mix(a[0], b[0], f), mix(a[1], b[1], f), C.gold, 3); }
            for (let i = 0; i <= m; i++) { const p = P(i * FIFTH); dot(g, p[0], p[1], i ? 8 : 12, i ? (i === 5 ? C.blue : i === 12 ? C.lime : C.gold) : C.ink); if (i && i < 12) { const z = P(i * FIFTH, R + 23); say(String(i), z[0], z[1], i === 5 ? C.blue : C.gold, 19); } } say('start', X - 12, Y - R - 26, C.ink, 20, 'right'); if (m >= 12) say('12', X + 34, Y - R - 24, C.lime, 23);
          }),
        fx('The number that is hardest to catch',
          N('Which number is hardest to catch?', 'The one whose list is all ones: the golden ratio, with its Fibonacci fractions.', 'A sunflower needs exactly that.', 'Turn two fifths of a circle for each new seed, and you get five spokes and gaps.', 'Change the turn a little, and the spokes bend.', 'At a hundred and thirty seven and a half degrees no small fraction is near, and the head fills up.', 'Count the spirals on a real one: often thirty four and fifty five.'),
          [T(545, 145, '$\\varphi=[1;1,1,1,\\dots]$', 1, 'gold', 28), T(545, 205, '$2/1,\\;3/2,\\;5/3,\\;8/5,\\;13/8$', 1.5, 'ink', 24), T(545, 445, 'golden: $1-1/\\varphi=0.3820$', 5, 'lime', 24), T(545, 500, '$34$ and $55$ spirals', 6, 'lime', 24)],
          (g, q) => {
            const { at, on, sec, C, say } = q, k = ease(at(4) / (sec(5.3) - sec(4))), a = mix(.4, 1 - 2 / (1 + Math.sqrt(5)), k), n = Math.floor(cl(at(2.3) / (sec(3.6) - sec(2.3))) * 420), X = 285, Y = 318; for (let i = 0; i < n; i++) { const r = 9.6 * Math.sqrt(i + .5), z = TAU * a * i; g.fillStyle = i % 3 ? C.gold : C.gold2; g.beginPath(); g.arc(X + r * Math.sin(z), Y - r * Math.cos(z), 3.4 + 2.6 * i / 420, 0, TAU); g.fill(); }
            fade(g, on(3), () => { say(`turn per seed: ${a.toFixed(4)}`, 545, 312, C.ink, 25, 'left'); say(`= ${(a * 360).toFixed(1)}°`, 545, 352, C.dim, 24, 'left'); });
          }),
      ] },

      { t: 'On paper', sub: 'How to write it down', s: [
        { k: 'tip', h: 'Two habits that earn marks', p: '"Show there is no solution": try modulo $3, 4, 5, 7, 8, 9$ first, and write down every possible remainder. Continued fractions: three rows, $a_k$, $p_k$, $q_k$, and exact roots, never a rounded decimal.',
          n: N('Two habits.', 'To show there is no solution, try small remainders, and list every one that can occur.', 'And keep roots exact: with rounded decimals the list soon turns to rubbish.') },
        { k: 'xq', ctx: 'This question is about $\\sqrt3$ and the equation $x^2-3y^2=1$.', ctxn: 'This question is about root three, and the equation x squared minus three y squared equals one.',
          parts: [
            { q: 'Show that $\\sqrt3=[1;1,2,1,2,\\dots]$ and that it repeats.', qn: 'Show that root three has the list one, one, two, one, two, and that it repeats.', m: 4,
              a: ['M1 $\\sqrt3=1+(\\sqrt3-1)$', 'A1 $\\dfrac1{\\sqrt3-1}=\\dfrac{\\sqrt3+1}2=1+\\dfrac{\\sqrt3-1}2$', 'A1 $\\dfrac2{\\sqrt3-1}=\\sqrt3+1=2+(\\sqrt3-1)$', 'B1 The rest $\\sqrt3-1$ is back, so $1,2$ repeats for ever'],
              an: 'Take off one. Turn the rest over: one, and a rest. Turn that over: two, and root three minus one is back. Saying so earns the last mark.' },
            { q: 'Prove that the equation has infinitely many solutions.', qn: 'Prove that the equation has infinitely many solutions.', m: 3,
              a: ['M1 $(2+\\sqrt3)^k=x_k+y_k\\sqrt3$ and $(2-\\sqrt3)^k=x_k-y_k\\sqrt3$', 'A1 Multiply: $x_k^2-3y_k^2=(4-3)^k=1$', 'B1 $2+\\sqrt3>1$, so the powers grow: all are different'],
              w: 'Without the last line you may have found one solution again and again.',
              an: 'Take powers of two plus root three and two minus root three. Their product is one, so each power is a solution. And the powers grow, so no two are the same.' } ] },
        { k: 'sum', p: ['Triples: $m^2-n^2,\\;2mn,\\;m^2+n^2$, and their multiples', 'Pell: powers of the smallest solution give all of them', 'No solution: remainders, size or descent', 'Continued fraction: whole part off, rest over, repeat', 'Stop just before a large number'], at: [1, 2, 3, 4, 5],
          n: N('So, back to your sheet of paper.', 'A turning line finds every right triangle.', 'One near miss, multiplied by itself, makes endless ones.', 'Three traps prove never.', 'Cutting off squares finds the best fractions.', 'And if you stop just before a big number, nobody notices the miss.', 'Your printer never did.') },
      ] },
    ],
  });
})();
