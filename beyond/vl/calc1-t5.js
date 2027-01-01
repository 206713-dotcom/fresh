// Calculus 1, topic 5: The definite integral. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the curve gold, strips that fit blue, strips that cover rose, the area function lime, slopes and points violet.
(function () {
  const PI = Math.PI, BLUE = 'rgba(140,200,255,.30)', ROSE = 'rgba(246,165,138,.34)', GOLD = 'rgba(232,189,98,.28)', LIME = 'rgba(228,238,178,.26)';
  const r1 = v => Math.round(v * 10) / 10, r4 = v => Math.round(v * 1e4) / 1e4;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 19 }, o);
  // a plot box: where (x, y) lands on the board, with the graph, the ticks and the strips drawn from it
  const box = (x, y, w, h, xr, yr) => {
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    return { X, Y, sx: w / (xr[1] - xr[0]), sy: h / (yr[1] - yr[0]),
      g: (fns, o) => Object.assign({ t: 'graph', x, y, w, h, xr, yr, fns }, o),
      xt: (L, o) => L.map(([v, s]) => T(X(v), Y(Math.max(0, yr[0])) + 22, s, Object.assign({ al: 'c', px: 18, col: 'dim' }, o))),
      yt: (L, o) => L.map(([v, s]) => T(X(Math.max(0, xr[0])) - 10, Y(v), s, Object.assign({ al: 'r', px: 18, col: 'dim' }, o))),
      bar: (a, b, v, o) => { const y0 = Y((o && o.base) || 0), y1 = Y(v); return Object.assign({ t: 'rect', x: r1(X(a)), y: r1(Math.min(y0, y1)), w: r1(X(b) - X(a)), h: r1(Math.max(1, Math.abs(y1 - y0))), lw: 1.8 }, o); } };
  };
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const sq = (w, h) => `M0 0H${r1(w)}V${r1(h)}H0Z`;
  // 0 to 1 over d seconds, then stays at 1
  const go = d => `((abs(t/${d})-abs(t/${d}-1)+1)/2)`;

  // 1. one arch of sine, with 4, 8 and 16 strips measured at the middle
  const A = box(150, 130, 680, 320, [0, PI], [0, 1.12]);
  const arch = (n, at, until) => list(n, i => A.bar(i * PI / n, (i + 1) * PI / n, Math.sin((i + .5) * PI / n), { col: 'gold', fill: GOLD, dur: .5, at: at + .5 * i / n, until }));
  // 2. x squared on 0 to 1: strips that fit, strips that cover
  const B = box(300, 120, 400, 350, [0, 1], [0, 1.05]), sqr = x => x * x;
  const low = n => list(n, i => B.bar(i / n, (i + 1) / n, sqr(i / n), { col: 'blue', fill: BLUE }));
  const gap = (n, o) => list(n, i => B.bar(i / n, (i + 1) / n, sqr((i + 1) / n), Object.assign({ base: sqr(i / n), col: 'rose', fill: ROSE }, o)));
  const G4 = box(170, 138, 400, 332, [0, 1], [0, 1.05]);
  // 3. uneven pieces, with sample points that wander inside them
  const D = box(120, 120, 740, 350, [0, 10], [0, 5.4]), fd = x => 3 + 1.5 * Math.sin(.75 * x), cut = [0, 1.6, 2.6, 4.4, 5.4, 7.6, 8.6, 10];
  const inP = (a, b, m) => { let v = m ? -9 : 9; for (let i = 0; i <= 60; i++) v = Math[m ? 'max' : 'min'](v, fd(a + (b - a) * i / 60)); return v; };
  const tag = i => { const a = cut[i], b = cut[i + 1]; return `(${r4((a + b) / 2)}+${r4((b - a) * .42)}*sin(1.1*t+${i}))`; };
  const tagX = i => `${r1(D.X(0))}+${r4(D.sx)}*${tag(i)}`, tagY = i => `${r1(D.Y(3))}-${r4(1.5 * D.sy)}*sin(0.75*${tag(i)})`;
  // 4. a whole wave of sine, and a car that goes out and comes back (12 seconds a lap)
  const W = box(150, 115, 660, 250, [0, 2 * PI], [-1.15, 1.15]), LAP = '(t-10*floor(t/10))/10';
  // 5. f above, its area function below, built from the same thin strips
  const F1 = box(150, 105, 660, 180, [0, 6], [-2.3, 2.3]), F2 = box(150, 325, 660, 180, [0, 6], [-2.8, 2.8]);
  const f5 = x => 2 * Math.cos(.8 * x), g5 = x => 2.5 * Math.sin(.8 * x), N5 = 36;
  const grow = (a, b, at0, at1) => list(b - a, j => { const i = a + j, x0 = i * 6 / N5, x1 = (i + 1) * 6 / N5, at = at0 + (at1 - at0) * j / (b - a), v = f5((x0 + x1) / 2), c = v > 0;
    return [F1.bar(x0, x1, v, { col: c ? LIME : ROSE, fill: c ? LIME : ROSE, lw: .1, dur: .2, at }), { t: 'line', x1: F2.X(x0), y1: F2.Y(g5(x0)), x2: F2.X(x1), y2: F2.Y(g5(x1)), col: 'lime', w: 3.4, dur: .2, at }]; }).flat();
  // 6. the thin strip whose width shrinks
  const S = box(150, 115, 680, 350, [0, 5], [0, 4.4]), f6 = x => 1 + .09 * x * x + .12 * x, fs = '1+0.09*x^2+0.12*x', x6 = 2.2, h6 = 1.6, hh = `(0.16+${r4(h6 - .16)}*exp(-0.45*t))`, sE = `(2.2+${hh})`;
  const maxY = `${r1(S.Y(0))}-${r4(S.sy)}*(1+0.09*${sE}^2+0.12*${sE})`, edge = `${r1(S.X(0))}+${r4(S.sx)}*${sE}`;
  // 7. the climb of F cut into rises that slide into one column
  const C = box(130, 136, 560, 334, [0, 5], [0, 5.2]), F7 = x => .4 + .16 * x * x + .02 * x * x * x, n7 = 5, a7 = .5, b7 = 4.5;
  const x7 = i => a7 + (b7 - a7) * i / n7;
  // 8. the family x³/3 − x + C
  const K = box(250, 105, 510, 400, [-2.3, 2.3], [-3.4, 3.4]), k0 = x => x * x * x / 3 - x;
  const kp = 'M' + list(61, i => { const x = -2.1 + 4.2 * i / 60; return `${r1(x * K.sx)} ${r1(-k0(x) * K.sy)}`; }).join('L');
  const ks = [-2, -1.3, 0, 1.3, 2].map(x => { const m = x * x - 1, L = 23 / Math.hypot(K.sx, m * K.sy), a = L * K.sx, b = L * m * K.sy, X = x * K.sx, Y = -k0(x) * K.sy; return `M${r1(X - a)} ${r1(Y + b)}L${r1(X + a)} ${r1(Y - b)}`; }).join('');
  // figures beside the examples
  const V = box(620, 140, 280, 290, [0, 3.4], [0, 13.4]), R = box(620, 130, 290, 320, [0, 3.2], [-1.4, 3.4]), Q4 = box(600, 170, 310, 240, [0, 6.3], [-2.3, 2.3]);

  BVL.add('calc1-t5', {
    title: 'The definite integral',
    intro: 'Why one arch of a sine curve holds an area of exactly two: strips that trap an area, the definition of the integral, area with a sign, the area function, and the theorem that swaps a million strips for two numbers.',
    chapters: [
      { t: 'A curve with a suspicious area', sub: 'One arch of sine', s: [
        { k: 'draw', h: 'How much area is under here?',
          n: "Draw one arch of the sine curve. It runs from zero to pi. How much area is underneath? Fill it with four strips, and they add to two point oh five. Eight strips give two point oh one. Sixteen give two point oh oh three. It's closing in on two. Not roughly two: two. The base is pi long, and the pi has vanished.",
          items: [A.g([{ f: 'sin(x)', col: 'gold' }], { at: 0 }), ...A.xt([[0, '$0$'], [PI, '$\\pi$']], { at: 1 }), ...A.yt([[1, '$1$']], { at: 1 }), T(710, 190, '$y = \\sin x$', { col: 'gold', at: 0 }),
            ...arch(4, 3, 4), ...arch(8, 4, 5), ...arch(16, 5),
            T(480, 505, '4 strips: $2.052$', { al: 'c', at: 3.5, until: 4 }), T(480, 505, '8 strips: $2.013$', { al: 'c', at: 4.4, until: 5 }), T(480, 505, '16 strips: $2.003$', { al: 'c', at: 5.3, until: 6 }),
            T(480, 505, 'heading for exactly $2$', { al: 'c', col: 'gold2', px: 22, at: 6.2 })] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Trap an area between two staircases of strips', 'Say what $\\int_a^b f(x)\\,dx$ means, sign included', 'Differentiate an integral whose end moves', 'Get an exact area from two numbers, and spot when that is not allowed'],
          n: "By the end you'll get that two in one line. First, what does area under a curve even mean?" },
      ] },

      { t: 'Trap it', sub: 'Strips that fit, strips that cover', s: [
        { k: 'draw', h: 'Two staircases round one curve',
          n: "Take an easier curve: y equals x squared, from zero to one. Cut the base into four equal pieces. On each, stand the tallest strip that fits under the curve. The first has no height at all. Together they're too small. Now add enough to cover the curve. Too big. So the area is trapped, between nought point two two and nought point four seven.",
          items: [B.g([{ f: 'x^2', col: 'gold' }], { at: 0 }), ...B.xt([[0, '$0$'], [.25, '$\\frac14$'], [.5, '$\\frac12$'], [.75, '$\\frac34$'], [1, '$1$']], { at: 1 }), ...B.yt([[1, '$1$']], { at: 0 }), T(B.X(.72), B.Y(.72), '$y = x^2$', { col: 'gold', al: 'r', at: 0 }),
            ...low(4).slice(1).map((q, i) => ({ ...q, at: 2 + .3 * i })), ...gap(4).map((q, i) => ({ ...q, at: 5 + .2 * i })),
            T(40, 250, 'they fit: $0.219$', { col: 'blue', at: 4 }), T(40, 290, 'they cover: $0.469$', { col: 'rose', at: 6 }), T(730, 258, 'the true area', { at: 7 }), T(730, 284, 'is in between', { at: 7.2 })] },
        { k: 'draw', h: 'The gap slides into one column',
          n: "How big is the gap between the staircases? It's these four tiles. Now slide them all to the right. They stack into a single column, one piece wide and one unit tall. So the gap is a quarter. With a hundred pieces, a hundredth. With n pieces, one over n: as small as you like.",
          items: [G4.g([{ f: 'x^2', col: 'gold' }], { at: 0 }), ...G4.xt([[0, '$0$'], [1, '$1$']], { at: 0 }), ...G4.yt([[1, '$1$']], { at: 0 }),
            ...list(4, i => G4.bar(i / 4, (i + 1) / 4, sqr((i + 1) / 4), { base: sqr(i / 4), col: 'rose', fill: ROSE, at: .2 * i, until: 2 })),
            ...list(4, i => ({ t: 'art', x: `${r1(G4.X(i / 4))}+${r1(620 - G4.X(i / 4))}*${go(2.4)}`, y: r1(G4.Y(sqr((i + 1) / 4))), at: 2, dur: .3, paths: [{ d: sq(100, (sqr((i + 1) / 4) - sqr(i / 4)) * G4.sy), col: 'rose', fill: ROSE }] })),
            { t: 'brace', x1: 620, y1: G4.Y(0) + 20, x2: 720, y2: G4.Y(0) + 20, at: 3.4 }, T(670, G4.Y(0) + 46, '$\\frac1n$', { al: 'c', at: 3.4 }), { t: 'brace', x1: 742, y1: G4.Y(1), x2: 742, y2: G4.Y(0), at: 3.7 }, T(758, 300, '$f(1)-f(0) = 1$', { px: 18, at: 3.7 }),
            T(620, 114, 'gap $= \\frac1n\\bigl(f(1)-f(0)\\bigr)$', { col: 'rose', at: 6 })] },
        { k: 'eq', h: 'The area under $x^2$, exactly',
          lines: ['\\text{cover} = \\sum_{i=1}^{n}\\Bigl(\\frac in\\Bigr)^2\\frac1n = \\frac1{n^3}\\sum_{i=1}^{n}i^2', '= \\frac1{n^3}\\cdot\\frac{n(n+1)(2n+1)}6 = \\frac13+\\frac1{2n}+\\frac1{6n^2}', '\\text{area} = \\frac13'], box: 2, at: [0, 2, 3],
          note: '$\\sum i^2 = 1, 5, 14, \\dots$ checks the formula at $n = 1, 2, 3$.',
          n: "Can we add them exactly? The covering strips have heights i over n, squared, and width one over n. The formula for a sum of squares leaves a third, plus two bits that die as n grows. The other staircase closes in from below, so the area is exactly a third." },
        { k: 'calc', h: 'A boat with the engine off', q: 'A boat cuts its engine. Its speed is $v = \\dfrac{12}{t}\\,\\text{m s}^{-1}$ for $1\\le t\\le3$ seconds. Use four equal strips to trap the distance it travels.',
          qn: 'A boat cuts its engine, and its speed is twelve over t metres per second, from one second to three seconds. Use four equal strips to trap the distance.',
          fig: [V.g([{ f: '12/x', a: .95, b: 3.25, col: 'gold' }]), ...V.xt([[1, '$1$'], [2, '$2$'], [3, '$3$']]), ...V.yt([[12, '$12$'], [4, '$4$']]), T(912, V.Y(0) - 16, '$t$', { col: 'dim' }), T(V.X(0) + 12, 122, '$v$', { col: 'dim' }),
            ...list(4, i => V.bar(1 + i / 2, 1.5 + i / 2, 12 / (1.5 + i / 2), { col: 'blue', fill: BLUE, step: 2 })), ...list(4, i => V.bar(1 + i / 2, 1.5 + i / 2, 12 / (1 + i / 2), { base: 12 / (1.5 + i / 2), col: 'rose', fill: ROSE, step: 1 }))],
          steps: [
            { s: 'Strips $0.5\\,\\text{s}$ wide; $v = 12,\\ 8,\\ 6,\\ 4.8,\\ 4$', why: 'the speeds at $t = 1, 1.5, 2, 2.5, 3$', n: 'Each strip is half a second wide. The speeds at the edges are twelve, eight, six, four point eight and four.' },
            { s: 'Cover: $0.5(12+8+6+4.8) = 15.4\\,\\text{m}$', why: 'falling speed: the left edge is the highest', n: "The speed is falling, so the left edge of each strip is the high one. That covers: fifteen point four metres." },
            { s: 'Fit: $0.5(8+6+4.8+4) = 11.4\\,\\text{m}$', why: 'the right edge is the lowest', n: 'The right edges fit: eleven point four.' },
            { s: '$11.4\\,\\text{m} < \\text{distance} < 15.4\\,\\text{m}$', why: 'gap $= 0.5(12-4) = 4$, as the sliding tiles promised', n: "So it drifts between eleven point four and fifteen point four metres. The gap is one strip wide, times the whole drop in speed. Remember this boat. We'll come back for the exact distance." } ] },
      ] },

      { t: 'What the symbol means', sub: 'Any pieces, any points, one number', s: [
        { k: 'draw', h: 'A Riemann sum',
          n: "Nobody said the pieces had to be equal. Cut the base wherever you like. In each piece pick any point, and use the height there. Height times width, added up, is called a Riemann sum. Let the points wander, and the tops go up and down. But they can't go lower than the strips that fit, or higher than the ones that cover.",
          items: [D.g([{ f: '3+1.5*sin(0.75*x)', col: 'gold' }], { at: 0 }), ...cut.slice(1).map((c, i) => ({ t: 'line', x1: D.X(c), y1: D.Y(0), x2: D.X(c), y2: D.Y(inP(cut[i], c, 1)), col: 'dim', w: 1.6, at: 1 + .1 * i })),
            ...cut.slice(1).map((c, i) => D.bar(cut[i], c, inP(cut[i], c), { col: 'blue', fill: BLUE, at: 5 })), ...cut.slice(1).map((c, i) => ({ t: 'line', x1: D.X(cut[i]), y1: D.Y(inP(cut[i], c, 1)), x2: D.X(c), y2: D.Y(inP(cut[i], c, 1)), col: 'rose', w: 2.4, dash: [7, 6], at: 5.6 })),
            ...cut.slice(1).map((c, i) => ({ t: 'arrow', x1: D.X(cut[i]) + 3, x2: D.X(c) - 3, y1: tagY(i), y2: tagY(i), col: 'ink', w: 3, hs: .1, at: 2 })), ...cut.slice(1).map((c, i) => ({ t: 'mover', x: tagX(i), y: tagY(i), col: 'violet', r: 6.5, at: 2 })),
            T(D.X(5.2), 505, '$\\sum f(\\text{point})\\times\\text{width}$', { al: 'c', col: 'gold2', at: 3 })] },
        { k: 'def', term: 'The definite integral $\\displaystyle\\int_a^b f(x)\\,dx$',
          text: 'The one number that every Riemann sum approaches as the widest piece shrinks to $0$, wherever the points are picked. If $f$ is continuous on $[a,b]$, it always exists.',
          n: "If all those sums close in on one number, that number is the definite integral. The stretched S stands for sum, f of x is the height, and d x remembers the width. The widest piece must shrink: a million pieces don't help if one stays fat. And if f is continuous from a to b, it always works." },
        { k: 'draw', h: 'A function with no integral',
          n: "Can it fail? Try a function that's one at every fraction, and zero at every other number. Now look at any piece, as thin as you like. It holds fractions, and others too. So the strip that covers has height one, and the strip that fits has height zero. The gap is stuck at one, so there's no integral.",
          items: [{ t: 'arrow', x1: 120, y1: 440, x2: 860, y2: 440, col: 'axis', w: 1.8, hs: 9, at: 0 }, T(140, 466, '$0$', { al: 'c', px: 18, col: 'dim', at: 0 }), T(840, 466, '$1$', { al: 'c', px: 18, col: 'dim', at: 0 }),
            { t: 'line', x1: 140, y1: 180, x2: 840, y2: 180, col: 'gold', w: 5, dash: [1, 9], at: 1 }, { t: 'line', x1: 144, y1: 436, x2: 840, y2: 436, col: 'blue', w: 5, dash: [1, 9], at: 1.5 },
            T(140, 148, 'fractions: height $1$', { col: 'gold', at: 1 }), T(490, 466, 'all the others: height $0$', { al: 'c', col: 'blue', at: 1.5 }),
            { t: 'art', x: '440+230*sin(0.5*t)', y: 180, at: 2, dur: .5, paths: [{ d: sq(34, 258), col: 'rose', fill: ROSE }] },
            T(480, 505, 'cover $= 1$, fit $= 0$, for every set of pieces', { al: 'c', col: 'rose', at: 4.5 })] },
        { k: 'q', q: '$\\displaystyle\\lim_{n\\to\\infty}\\sum_{i=1}^{n}\\frac3n\\Bigl(1+\\frac{3i}n\\Bigr)^2$ is the same number as',
          qn: 'A limit of sums. The width is three over n, and the height is one plus three i over n, all squared. Which integral is it?',
          o: ['$\\int_0^1x^2\\,dx$', '$\\int_0^3x^2\\,dx$', '$\\int_1^4x^2\\,dx$', '$\\int_1^3x^2\\,dx$'], c: 2, a: '$\\displaystyle\\int_1^4x^2\\,dx$',
          w: ['Width $\\frac3n$: an interval of length $3$', 'The points $1+\\frac{3i}n$ run from just after $1$ up to $4$', 'B starts at $0$ and forgets the $1$; D reads the $3$ as the end, not the length; A has length $1$'],
          an: "From one to four. Width three over n means the base is three long. The points start just after one, and finish at one plus three. Ending at three mistakes the length for the end." },
      ] },

      { t: 'Area with a sign', sub: 'Below the axis counts as minus', s: [
        { k: 'draw', h: 'Out and back again',
          n: "Below the axis the heights are negative, so those strips count as minus. Over a whole wave of sine, the hill gives plus two and the valley gives minus two. The integral is zero. That isn't a fault. Make the curve a velocity, and watch the car. It drives out two, then backs up two. If you want the ground it covered, flip the valley up and get four.",
          items: [W.g([{ f: 'sin(x)', col: 'gold' }], { at: 0 }), ...W.xt([[PI, '$\\pi$']], { at: 0 }), T(W.X(2 * PI), W.Y(0) - 18, '$2\\pi$', { al: 'c', px: 18, col: 'dim', at: 0 }), T(W.X(0) - 12, 118, '$v$', { al: 'r', col: 'dim', at: 4 }),
            ...list(16, i => W.bar(i * PI / 16, (i + 1) * PI / 16, Math.sin((i + .5) * PI / 16), { col: LIME, fill: LIME, lw: .5, dur: .3, at: 1 + .3 * i / 16 })), ...list(16, i => W.bar(PI + i * PI / 16, PI + (i + 1) * PI / 16, -Math.sin((i + .5) * PI / 16), { col: ROSE, fill: ROSE, lw: .5, dur: .3, at: 1.5 + .3 * i / 16 })),
            T(W.X(PI / 2), W.Y(.42), '$+2$', { al: 'c', px: 24, col: 'lime', at: 1.3 }), T(W.X(1.5 * PI), W.Y(-.42), '$-2$', { al: 'c', px: 24, col: 'rose', at: 1.8 }),
            { t: 'mover', x: `${W.X(0)}+660*${LAP}`, y: `${r1(W.Y(0))}-${r1(W.sy)}*sin(6.28319*${LAP})`, r: 8, at: 4 },
            { t: 'line', x1: 290, y1: 455, x2: 690, y2: 455, col: 'dim', w: 3, at: 4 }, T(310, 486, '$0$', { al: 'c', px: 18, col: 'dim', at: 4 }), T(650, 486, '$2$', { al: 'c', px: 18, col: 'dim', at: 4 }),
            { t: 'art', x: `310+170*(1-cos(6.28319*${LAP}))`, y: 447, at: 4, dur: .5, paths: [{ d: 'M-30 -6Q-30 -16 -18 -17L-10 -28H10L18 -17Q32 -16 32 -6Z', fill: 'blue', col: 'blue' }, { d: 'M-23 -4a7 7 0 1 0 14 0a7 7 0 1 0 -14 0M10 -4a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', fill: '#0a1914', col: 'ink' }] },
            T(480, 518, '$\\int_0^{2\\pi}\\sin x\\,dx = 0$, but the ground covered is $4$', { al: 'c', col: 'gold2', at: 6 })] },
        { k: 'eq', h: 'Rules that come free from the sums',
          lines: ['\\int_a^b(3f-2g) = 3\\int_a^b f-2\\int_a^b g', '\\int_a^c f+\\int_c^b f = \\int_a^b f', '\\int_b^a f = -\\int_a^b f', 'f\\le g\\ \\Rightarrow\\ \\int_a^b f\\le\\int_a^b g\\qquad(a<b)'],
          note: 'No product rule: $\\int_0^1x\\cdot x\\,dx = \\frac13$, but $\\frac12\\cdot\\frac12 = \\frac14$.',
          n: "Sums hand us rules for nothing. Constants come out, and plus and minus split. You can cut the interval anywhere and add. Walk backwards, and the sign flips. And a bigger function has a bigger integral. But there's no product rule." },
        { k: 'draw', h: 'An integral nobody can write down',
          n: "That last rule is stronger than it looks. Take e to the minus x squared, the bell curve from statistics. No antiderivative can be written with the functions you know. But from zero to one it stays under one. And it stays above one minus x squared. So its integral is between two thirds and one. It's really nought point seven four seven.",
          items: (() => { const E = box(170, 120, 420, 350, [0, 1], [0, 1.12]); return [E.g([{ f: 'exp(-x^2)', col: 'gold' }], { at: 1 }), ...E.xt([[0, '$0$'], [1, '$1$']], { at: 1 }), ...E.yt([[1, '$1$']], { at: 1 }), T(612, E.Y(.368), '$e^{-x^2}$', { col: 'gold', at: 1 }),
            E.g([{ f: '1', col: 'rose' }], { at: 3, acol: 'rgba(0,0,0,0)' }), T(612, E.Y(1), 'ceiling: area $1$', { col: 'rose', at: 3 }), E.g([{ f: '1-x^2', col: 'blue', fill: BLUE }], { at: 4, acol: 'rgba(0,0,0,0)' }), T(612, E.Y(.06), '$1-x^2$: area $1-\\frac13 = \\frac23$', { col: 'blue', at: 4 }),
            T(660, 265, '$\\dfrac23 < \\displaystyle\\int_0^1e^{-x^2}dx < 1$', { px: 21, at: 5 }), T(660, 336, 'true value $0.747$', { col: 'dim', at: 6 })]; })() },
        { k: 'q', q: 'For some continuous $f$, $\\displaystyle\\int_0^4f(x)\\,dx = 3$ and $\\displaystyle\\int_0^4|f(x)|\\,dx = 11$. How much area lies below the axis?',
          qn: 'From zero to four, the integral of f is three, and the integral of the size of f is eleven. How much area lies below the axis?',
          o: ['$4$', '$7$', '$8$', '$14$'], c: 0, a: '$4$',
          w: ['Above minus below is $3$; above plus below is $11$', 'Subtract: twice the area below is $8$, so it is $4$ (and $7$ above)', 'C forgets to halve; B is the area above; D adds the two numbers'],
          an: 'Four. Above minus below is three. Above plus below is eleven. Take one from the other and you get twice the area below. That is eight, so halve it.' },
      ] },

      { t: 'Let the end move', sub: 'The fundamental theorem, part one', s: [
        { k: 'draw', h: 'The area so far',
          n: "Now the big idea. Fix the left end, and let the right end slide. The area so far is then a function of where you stop. Call it g, and plot it underneath. While f is high, g climbs fast. Where f hits zero, g stops climbing. And while f is below the axis, g comes down. So the height of f is behaving like the slope of g.",
          items: [F1.g([{ f: '2*cos(0.8*x)', col: 'gold' }], { at: 0 }), F2.g([], { at: 3 }), T(F1.X(0) - 14, 116, '$f$', { al: 'r', col: 'gold', px: 22, at: 0 }), T(F2.X(0) - 14, 340, '$g$', { al: 'r', col: 'lime', px: 22, at: 3 }), T(F1.X(6) + 26, F1.Y(0), '$x$', { col: 'dim', at: 0 }), T(F2.X(6) + 26, F2.Y(0), '$x$', { col: 'dim', at: 3 }),
            ...grow(0, 11, 4, 5), ...grow(11, 12, 5, 5.3), ...grow(12, 36, 6, 7),
            { t: 'line', x1: F1.X(1.9635), y1: F1.Y(0), x2: F1.X(1.9635), y2: F2.Y(2.5), col: 'violet', w: 1.8, dash: [6, 6], at: 5.3 }, T(F2.X(1.9635), F2.Y(2.5) - 17, '', { at: 5.3 }), T(F2.X(2.5), F2.Y(2.5) - 2, '$f = 0$: top of $g$', { col: 'violet', px: 18, at: 5.3 }),
            { t: 'mover', x: `${r1(F1.X(0))}+660*${LAP}`, y: `${r1(F1.Y(0))}-${r4(2 * F1.sy)}*cos(4.8*${LAP})`, col: 'ink', r: 7, at: 7 }, { t: 'mover', x: `${r1(F2.X(0))}+660*${LAP}`, y: `${r1(F2.Y(0))}-${r4(2.5 * F2.sy)}*sin(4.8*${LAP})`, col: 'ink', r: 7, at: 7 }] },
        { k: 'draw', h: 'Why the slope of $g$ is $f$',
          n: "Here's why. Move the end along by a little h. The area grows by this one strip. Its width is h. Its height is between the lowest and the highest that f gets across it. So the growth, divided by h, is between those two as well. Now let h shrink. The highest comes down to meet the lowest, at f of x. So the slope of g at x is exactly f of x.",
          items: [S.g([{ f: fs, col: 'gold' }], { at: 0 }), T(S.X(4.5), S.Y(f6(4.5)) - 30, '$f$', { col: 'gold', px: 22, al: 'r', at: 0 }),
            { t: 'path', pts: [[S.X(0), S.Y(0)], ...list(25, i => [S.X(x6 * i / 24), S.Y(f6(x6 * i / 24))]), [S.X(x6), S.Y(0)]], close: true, fill: LIME, col: 'lime', w: 1.6, at: 0 }, T(S.X(1.05), S.Y(.55), '$g(x)$', { al: 'c', col: 'lime', px: 22, at: 0 }), T(S.X(x6), S.Y(0) + 22, '$x$', { al: 'c', at: 1 }),
            { t: 'path', pts: [[S.X(x6), S.Y(0)], ...list(13, i => [S.X(x6 + h6 * i / 12), S.Y(f6(x6 + h6 * i / 12))]), [S.X(x6 + h6), S.Y(0)]], close: true, fill: GOLD, col: 'gold', w: 1.6, at: 2, until: 6 }, { t: 'brace', x1: S.X(x6), y1: S.Y(0) + 42, x2: S.X(x6 + h6), y2: S.Y(0) + 42, at: 3, until: 6 }, T(S.X(x6 + h6 / 2), S.Y(0) + 24, '$h$', { al: 'c', at: 3, until: 6 }),
            { t: 'line', x1: S.X(x6), y1: S.Y(f6(x6)), x2: S.X(x6 + h6), y2: S.Y(f6(x6)), col: 'blue', w: 3, at: 4, until: 6 }, T(S.X(x6 + h6) + 12, S.Y(f6(x6)), 'lowest', { col: 'blue', at: 4, until: 6 }), { t: 'line', x1: S.X(x6), y1: S.Y(f6(x6 + h6)), x2: S.X(x6 + h6), y2: S.Y(f6(x6 + h6)), col: 'rose', w: 3, at: 4.5, until: 6 }, T(S.X(x6) - 10, S.Y(f6(x6 + h6)), 'highest', { col: 'rose', al: 'r', at: 4.5, until: 6 }),
            { t: 'arrow', x1: edge, x2: edge, y1: S.Y(0), y2: maxY, col: 'gold', w: 2.4, hs: .1, at: 6 }, { t: 'arrow', x1: S.X(x6), x2: S.X(x6), y1: S.Y(0), y2: maxY, col: 'gold', w: 2.4, hs: .1, at: 6 }, { t: 'arrow', x1: S.X(x6), x2: edge, y1: maxY, y2: maxY, col: 'rose', w: 3, hs: .1, at: 6 }, { t: 'arrow', x1: S.X(x6), x2: edge, y1: S.Y(f6(x6)), y2: S.Y(f6(x6)), col: 'blue', w: 3, hs: .1, at: 6 },
            T(S.X(0) + 24, 156, '$\\text{lowest}\\le\\dfrac{g(x+h)-g(x)}h\\le\\text{highest}$', { at: 5 }), T(S.X(3.3), S.Y(.9), "$g'(x) = f(x)$", { col: 'gold2', px: 24, at: 8 })] },
        { k: 'eq', h: 'The fundamental theorem, part 1',
          lines: ['g(x) = \\int_a^x f(t)\\,dt', "g'(x) = f(x)", '\\frac{d}{dx}\\int_a^{u(x)}f(t)\\,dt = f\\bigl(u(x)\\bigr)\\,u\'(x)'], box: 1,
          note: '$f$ must be continuous. Where $f$ jumps, $g$ only has a corner.',
          n: "That's the fundamental theorem, part one. For continuous f, add up, then differentiate, and you get f back. The letter inside is t, because x is the end. And if the end is u of x, moving at its own speed, the chain rule multiplies by u dashed." },
        { k: 'tip', warn: true, h: 'The end has a speed', wrong: '$\\dfrac{d}{dx}\\displaystyle\\int_0^{x^2}\\cos t\\,dt = \\cos(x^2)$', p: 'The end is at $x^2$, which moves at $2x$. So the answer is $2x\\cos(x^2)$.',
          n: "The end is x squared, so people put x squared into the cosine, and stop. Wrong. The end is moving at two x, so multiply by two x.", strikeAt: 1 },
        { k: 'calc', h: 'Both ends move', q: 'Let $F(x) = \\displaystyle\\int_x^{x^2}\\sqrt{1+t^3}\\,dt$. Find $F\'(2)$.',
          qn: 'F of x is the integral of the square root of one plus t cubed, from x up to x squared. Find the slope of F at two.',
          steps: [
            { s: '$F(x) = \\displaystyle\\int_0^{x^2}\\!\\sqrt{1+t^3}\\,dt-\\int_0^{x}\\!\\sqrt{1+t^3}\\,dt$', why: 'cut at $0$, so each integral has one moving end', n: "Don't hunt for an antiderivative. There isn't one you can write. Cut the interval at zero, and take one area from the other." },
            { s: "$F'(x) = 2x\\sqrt{1+x^6}-\\sqrt{1+x^3}$", why: '$t = x^2$ gives $t^3 = x^6$; the end $x^2$ moves at $2x$', n: 'Top end: put in x squared, so t cubed is x to the six, and multiply by two x. Bottom end: put in x, with a minus.' },
            { s: "$F'(2) = 4\\sqrt{65}-\\sqrt9 = 32.25-3 = 29.2$", why: '$2^6 = 64$ and $2^3 = 8$', n: 'At two, that is four root sixty five, minus three. Twenty nine point two.' } ] },
        { k: 'q', q: 'The graph shows $f$, and $g(x) = \\displaystyle\\int_0^xf(t)\\,dt$. On $0\\le x\\le6$, where is $g$ largest?', qn: 'Here is the graph of f. The function g is the area so far, starting from zero. Where is g largest?',
          o: ['$x = 1$', '$x = 3$', '$x = 5$', '$x = 6$'], c: 1, a: '$x = 3$',
          fig: [Q4.g([{ f: '2*sin(0.7853982*(x+1))', a: 0, b: 6, col: 'gold' }]), ...[1, 3, 5, 6].map(v => T(Q4.X(v) - (v === 3 ? 12 : 0), Q4.Y(0) + (v > 3 ? -18 : 22), `$${v}$`, { al: 'c', px: 18, col: 'dim' })), T(Q4.X(0) + 14, 172, '$f$', { col: 'gold', px: 22 })],
          w: ["$g' = f$, so $g$ climbs for as long as $f>0$", 'At $x = 3$, $f$ goes from $+$ to $-$: $g$ turns from climbing to falling', 'At $x = 1$, $f$ is highest, so $g$ is steepest, not largest; at $5$ it is falling fastest'],
          an: "At three. The slope of g is f, so g climbs as long as f is positive, and turns round where f goes negative. At one, f is highest. That's where g is steepest, not largest." },
      ] },

      { t: 'Two numbers instead of a million strips', sub: 'The fundamental theorem, part two', s: [
        { k: 'draw', h: 'Add the little rises',
          n: "Now run it backwards. Suppose you know a function, capital F, whose slope is f. Cut its climb from a to b into small rises. Each rise is its slope times its width. But the slope is f. So that's f times a width: one of our strips. Add up the strips, and you're adding up the rises. Slide them across, and they stack. The total is just where F ends, minus where it started.",
          items: [C.g([{ f: '0.4+0.16*x^2+0.02*x^3', col: 'lime' }], { at: 1 }), T(C.X(3.4), C.Y(F7(3.4)) - 36, '$F$', { col: 'lime', px: 22, al: 'r', at: 1 }), T(C.X(a7), C.Y(0) + 22, '$a$', { al: 'c', at: 2 }), T(C.X(b7), C.Y(0) + 22, '$b$', { al: 'c', at: 2 }),
            ...list(n7, i => ({ t: 'line', x1: C.X(x7(i)), y1: C.Y(F7(x7(i))), x2: C.X(x7(i + 1)), y2: C.Y(F7(x7(i))), col: 'dim', w: 1.6, dash: [5, 5], at: 2 + .15 * i })), ...list(n7, i => ({ t: 'line', x1: C.X(x7(i + 1)), y1: C.Y(F7(x7(i))), x2: C.X(x7(i + 1)), y2: C.Y(F7(x7(i + 1))), col: ['gold', 'rose'][i % 2], w: 6, at: 2.1 + .15 * i })),
            T(C.X(x7(4)) - 46, C.Y(F7(x7(3))) + 20, 'width', { px: 18, col: 'dim', al: 'c', at: 3 }), T(C.X(0) + 24, 160, 'rise $\\approx$ slope $\\times$ width', { at: 3 }), T(C.X(0) + 60, 196, '$\\approx f\\times$ width', { at: 5, col: 'gold2' }),
            ...list(n7, i => ({ t: 'art', x: `${r1(C.X(x7(i + 1)))}+${r1(745 - C.X(x7(i + 1)))}*${go(2)}`, y: r1(C.Y(F7(x7(i + 1)))), at: 7, dur: .3, paths: [{ d: `M0 0V${r1((F7(x7(i + 1)) - F7(x7(i))) * C.sy)}`, col: ['gold', 'rose'][i % 2], w: 7 }] })),
            { t: 'line', x1: C.X(a7), y1: C.Y(F7(a7)), x2: 760, y2: C.Y(F7(a7)), col: 'dim', w: 1.4, dash: [4, 6], at: 7.4 }, { t: 'line', x1: C.X(b7), y1: C.Y(F7(b7)), x2: 760, y2: C.Y(F7(b7)), col: 'dim', w: 1.4, dash: [4, 6], at: 7.4 },
            T(768, C.Y(F7(b7)), '$F(b)$', { at: 8 }), T(768, C.Y(F7(a7)), '$F(a)$', { at: 8.3 }), T(768, (C.Y(F7(a7)) + C.Y(F7(b7))) / 2, '$F(b)-F(a)$', { col: 'gold2', px: 22, at: 8.6 })] },
        { k: 'eq', h: 'The fundamental theorem, part 2',
          lines: ["F' = f\\ \\Rightarrow\\ \\int_a^b f(x)\\,dx = F(b)-F(a)", '\\int_0^{\\pi}\\sin x\\,dx = \\Bigl[-\\cos x\\Bigr]_0^{\\pi} = 1-(-1) = 2', '\\int_1^3\\frac{12}t\\,dt = \\Bigl[12\\ln t\\Bigr]_1^3 = 12\\ln3 = 13.2\\,\\text{m}'], box: 0,
          note: '$f$ integrable on $[a,b]$, and $F$ continuous there. Any $F$ will do: a constant cancels.',
          n: "Part two. Find any F whose slope is f, and the integral is F at the end, minus F at the start. So, the sine arch. Minus cosine has slope sine. At pi it's one, and at zero it's minus one. One, minus minus one, is two. Puzzle solved. And the boat went twelve times the log of three: thirteen point two metres." },
        { k: 'calc', h: 'The answer that cannot be zero', q: 'Find the total area between the curve $y = x^2-2x$ and the $x$-axis from $x = 0$ to $x = 3$.',
          qn: 'Find the total area between the curve y equals x squared minus two x, and the x axis, from zero to three.',
          fig: [R.g([{ f: 'x^2-2*x', a: 0, b: 3, col: 'gold' }]), T(R.X(0) - 10, R.Y(0) + 4, '$0$', { al: 'r', px: 18, col: 'dim' }), T(R.X(2), R.Y(0) - 18, '$2$', { al: 'c', px: 18, col: 'dim' }), T(R.X(3), R.Y(0) + 22, '$3$', { al: 'c', px: 18, col: 'dim' }),
            { t: 'path', pts: [...list(25, i => { const x = 2 * i / 24; return [R.X(x), R.Y(x * x - 2 * x)]; })], close: true, fill: ROSE, col: 'rose', w: 1.5, step: 1 }, { t: 'path', pts: [[R.X(2), R.Y(0)], ...list(13, i => { const x = 2 + i / 12; return [R.X(x), R.Y(x * x - 2 * x)]; }), [R.X(3), R.Y(0)]], close: true, fill: LIME, col: 'lime', w: 1.5, step: 1 },
            T(R.X(1), R.Y(-.45), '$\\frac43$', { al: 'c', col: 'rose', px: 22, step: 2 }), T(R.X(2.72), R.Y(.55), '$\\frac43$', { al: 'c', col: 'lime', px: 22, step: 3 })],
          steps: [
            { s: '$\\Bigl[\\frac{x^3}3-x^2\\Bigr]_0^3 = 9-9 = 0$', why: 'right integral, wrong question', n: "Go straight from zero to three, and you get nine minus nine. Zero. That's the integral, but it's clearly not the area." },
            { s: '$x(x-2) = 0$ at $x = 0,\\ 2$: below, then above', why: 'find where the sign changes first', n: 'So find where the curve crosses: at zero and two. Below the axis up to two, above it after.' },
            { s: '$0$ to $2$: $\\ \\frac83-4 = -\\frac43$, so the area is $\\frac43$', why: 'an area is never negative: drop the sign', n: 'From zero to two: eight thirds minus four, which is minus four thirds. As an area, four thirds.' },
            { s: '$2$ to $3$: $\\ 0-\\bigl(-\\frac43\\bigr) = \\frac43$', why: 'keep the bracket round the lower value', n: 'From two to three: zero, minus minus four thirds. Four thirds again.' },
            { s: 'Total area $= \\frac43+\\frac43 = \\frac83$', why: 'taking $|0|$ at the end would still say $0$', n: "Eight thirds altogether. Taking the size at the very end is no use. The size of zero is zero." } ] },
        { k: 'q', q: '$\\dfrac1{x^2}$ is always positive, yet $\\Bigl[-\\dfrac1x\\Bigr]_{-1}^{1} = -1-1 = -2$. What is $\\displaystyle\\int_{-1}^1\\frac{dx}{x^2}$?', qn: 'One over x squared is always positive. Yet minus one over x, from minus one to one, comes out as minus two. So what is the integral?',
          o: ['$-2$', '$2$', '$0$', 'It has no value'], c: 3, a: 'It has no value: the theorem does not apply',
          w: ['$\\frac1{x^2}$ shoots up without limit at $x = 0$, so it is not integrable on $[-1,1]$', 'And $-\\frac1x$ breaks at $0$: it is not continuous there', 'A positive function can never give $-2$ or $0$; $2$ only patches the sign'],
          an: "It has no value. One over x squared shoots off to infinity in the middle, and minus one over x is broken there too. The theorem needs both to behave all the way from a to b." },
      ] },

      { t: 'Every answer at once', sub: 'The indefinite integral, and exam practice', s: [
        { k: 'draw', h: 'The plus C',
          n: "Since any F will do, we write them all at once. The integral sign with no ends means the whole family: F of x, plus C. Slide the curve up or down. At each x the slope doesn't change, so every copy is an antiderivative. Know one point on the curve, and C is settled. And to check any answer, differentiate it.",
          items: [K.g([], { at: 0 }), ...[-1.6, 1.6].map(c => ({ t: 'art', x: K.X(0), y: r1(K.Y(c)), at: 1, paths: [{ d: kp, col: 'dim', w: 1.8 }, { d: ks, col: 'violet', w: 4, at: 3 }] })), { t: 'art', x: K.X(0), y: `${r1(K.Y(0))}-${r1(1.6 * K.sy)}*sin(0.9*t)`, at: 2, paths: [{ d: kp, col: 'lime', w: 3.6 }, { d: ks, col: 'violet', w: 5, at: 3 }] },
            T(36, 130, '$\\int(x^2-1)\\,dx$', { px: 21, at: 1 }), T(36, 174, '$= \\frac{x^3}3-x+C$', { px: 21, col: 'lime', at: 1.4 }), T(770, 190, 'same $x$,', { col: 'violet', at: 3 }), T(770, 216, 'same slope', { col: 'violet', at: 3 }), T(K.X(2.3) + 22, K.Y(0), '$x$', { col: 'dim', at: 0 })] },
        { k: 'q', q: "$F'(x) = \\dfrac1x$ for every $x\\ne0$, with $F(1) = 0$ and $F(-1) = 3$. What is $F(-e^2)$?", qn: 'The slope of F is one over x, for every x except zero. F of one is zero, and F of minus one is three. Find F of minus e squared.',
          o: ['$-2$', '$2$', '$5$', 'undefined'], c: 2, a: '$F(-e^2) = 5$',
          w: ['For $x<0$ an antiderivative of $\\frac1x$ is $\\ln(-x)$, so $F(x) = \\ln|x|+C$', 'There is a gap at $0$, so the left side has its own $C$: $F(-1) = 3$ gives $C = 3$', '$\\ln e^2+3 = 5$. B uses the $C$ from the right side; D forgets the size bars'],
          an: "Five. It's the log of the size of x, plus a constant. But there's a gap at zero, so the left side has its own constant. F of minus one says it is three. The log of e squared is two, so that makes five." },
        { k: 'tip', h: 'Say "continuous"', p: 'Before you use either part, write: "$f$ is continuous on $[a,b]$". In a "show that" question it is often a mark by itself. Then write $F$, the square bracket, and brackets round $F(a)$.',
          n: 'Exam tip: before using either part, write down that f is continuous on the interval. It is often a mark. Then put brackets round the lower value. Most lost marks here are just a sign.' },
        { k: 'tip', more: true, h: 'Strips that are exactly right', p: 'On each piece the Mean Value Theorem finds a point $c_i$ with $F(x_i)-F(x_{i-1}) = f(c_i)\\,\\Delta x_i$. Use those points, and the Riemann sum is exactly $F(b)-F(a)$: with a thousand pieces, or with one.',
          n: "Going further. I said each rise is about slope times width. The mean value theorem says that somewhere in the piece, the slope makes it exact. Use those points, and even one fat strip gives the true area." },
        { k: 'xq', ctx: 'A tank holds $10\\,\\text{m}^3$ of water at $t = 0$. Water flows in at a rate $r(t) = t^2-6t+5$ cubic metres per hour for $0\\le t\\le6$. A negative rate means water is flowing out. The volume in the tank is $V(t)$.',
          ctxn: 'A tank holds ten cubic metres at the start. Water flows in at a rate of t squared, minus six t, plus five, cubic metres per hour, for six hours. Where the rate is negative, water is flowing out.',
          parts: [
            { q: 'Write $V(t)$ as an integral, and find the times when $V$ is neither rising nor falling.', qn: 'Write the volume as an integral, and find when it is neither rising nor falling.', m: 3,
              a: ['B1 $V(t) = 10+\\displaystyle\\int_0^tr(s)\\,ds$', "M1 $r$ is continuous, so $V'(t) = r(t)$; set $(t-1)(t-5) = 0$", 'A1 $t = 1$ and $t = 5$ hours'],
              an: 'One mark for ten plus the integral of r from zero to t. The method mark for saying the slope of V is r, and setting it to zero. The answer: one hour and five hours.' },
            { q: 'Find the greatest and the least volume during the six hours.', qn: 'Find the greatest and least volumes.', m: 4,
              a: ['M1 $V(t) = 10+\\frac{t^3}3-3t^2+5t$', 'A1 $V(1) = \\frac{37}3$ and $V(5) = \\frac53$', 'M1 Checks the ends too: $V(0) = 10$, $V(6) = 4$', 'A1 Greatest $12.3\\,\\text{m}^3$, least $1.67\\,\\text{m}^3$'],
              w: 'The second M1 is only for checking both ends.',
              an: 'Integrate, and keep the ten. At one hour the volume is twelve point three, and at five hours it is one point six seven. Then check both ends: ten, and four. Skip the ends, and you lose a mark.' },
            { q: 'How much water passes through the pipe altogether, in either direction?', qn: 'How much water goes through the pipe altogether, in either direction?', m: 3,
              a: ['M1 Splits $\\int_0^6|r(t)|\\,dt$ at $t = 1$ and $t = 5$', 'A1 $\\frac73$ in, $\\frac{32}3$ out, $\\frac73$ in', 'A1 $\\frac{46}3 = 15.3\\,\\text{m}^3$'],
              w: '$\\int_0^6r\\,dt = -6$ is the change in volume, not the flow.',
              an: 'Split at one and five. Seven thirds in, thirty two thirds out, seven thirds in. That is fifteen point three cubic metres. Without the split you get minus six, which is only the change in the tank.' } ] },
        { k: 'sum', p: ['Strips trap the area; the gap closes, and the limit is $\\int_a^bf(x)\\,dx$', 'Below the axis counts as minus: split where the sign changes', "$\\dfrac{d}{dx}\\displaystyle\\int_a^xf(t)\\,dt = f(x)$, times $u'$ if the end is $u(x)$", "$\\displaystyle\\int_a^bf = F(b)-F(a)$, if $F' = f$ and nothing breaks between $a$ and $b$", '$\\int f\\,dx = F(x)+C$: check it by differentiating'],
          n: "So, strips trap an area, and the integral is the number they close in on. Below the axis counts as minus. Let the end slide, and the area grows at a rate of f. So to find an area, find a function with slope f, and take its start from its end. For the sine arch, that's two." },
      ] },
    ],
  });
})();
