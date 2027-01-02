// Calculus 2, topic 2: Improper integrals. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: 1/x gold (the one that fails), what stays finite lime, the moving end t violet, trouble rose, boxes blue.
(function () {
  const PI = Math.PI, BLUE = 'rgba(140,200,255,.30)', ROSE = 'rgba(246,165,138,.34)', GOLD = 'rgba(232,189,98,.28)', LIME = 'rgba(228,238,178,.28)';
  const r1 = v => Math.round(v * 10) / 10, r4 = v => Math.round(v * 1e4) / 1e4, list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const T = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 19 }, o);
  const ln = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1: typeof x1 === 'number' ? r1(x1) : x1, y1: typeof y1 === 'number' ? r1(y1) : y1, x2: typeof x2 === 'number' ? r1(x2) : x2, y2: typeof y2 === 'number' ? r1(y2) : y2 }, o);
  const box = (x, y, w, h, xr, yr) => {
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    return { X, Y, sx: w / (xr[1] - xr[0]), sy: h / (yr[1] - yr[0]),
      g: (fns, o) => Object.assign({ t: 'graph', x, y, w, h, xr, yr, fns }, o),
      xt: (L, o) => L.map(([v, s]) => T(X(v), Y(Math.max(0, yr[0])) + 22, s, Object.assign({ al: 'c', px: 18, col: 'dim' }, o))),
      yt: (L, o) => L.map(([v, s]) => T(X(Math.max(0, xr[0])) - 10, Y(v), s, Object.assign({ al: 'r', px: 18, col: 'dim' }, o))) };
  };
  const go = d => `((abs(t/${d})-abs(t/${d}-1)+1)/2)`, goAt = (a, d) => `((abs((t-${r4(a)})/${d})-abs((t-${r4(a)})/${d}-1)+1)/2)`;
  const mv = (a, b, d) => `${r1(a)}+${r4(b - a)}*${go(d)}`;
  const poly = (B, f, a, b, o) => Object.assign({ t: 'path', pts: [[B.X(a), B.Y(0)], ...list(41, i => { const x = a + (b - a) * i / 40; return [B.X(x), B.Y(f(x))]; }), [B.X(b), B.Y(0)]].map(p => p.map(r1)), close: true, w: 1.6 }, o);
  // columns under f (or from g up to f) that fill as an edge moves from a to b in d seconds
  const sweep = (B, f, a, b, n, d, col, o) => list(n, i => { const w = (b - a) / n, x = a + w * i, g = (o && o.g) || (() => 0), P = [[x, g(x)], [x, f(x)], [x + w / 2, f(x + w / 2)], [x + w, f(x + w)], [x + w, g(x + w)]].map(([u, v]) => `${r1(B.X(u))} ${r1(B.Y(v))}`); return { t: 'art', x: 0, y: `3000-3000*${goAt((i + .5) / n * d, .02)}`, dur: .1, at: o.at, paths: [{ d: 'M' + P.join('L') + 'Z', fill: col }] }; });
  const rect = (w, h) => `M0 0H${r1(w)}V${r1(-h)}H0Z`;

  // 1. a strip 1/x metres wide, walked to the edge of the observable universe, on a ruler of powers of ten
  const S = box(90, 118, 500, 130, [0, 8], [0, 1.15]), RX = p => 90 + p / 27 * 790, place = [[0, ''], [8.584, 'the Moon', '$20\\,$m$^2$'], [11.175, 'the Sun', '$26\\,$m$^2$'], [16.6, 'nearest star', '$38\\,$m$^2$'], [26.64, 'the edge we see', '$61\\,$m$^2$']];
  // 2. the two curves, and the area so far
  const A = box(80, 130, 420, 330, [0, 7], [0, 1.15]), F = box(570, 130, 320, 330, [0, 7], [0, 2.15]), ts = `(1+5.7*${go(12)})`;
  // 3. an odd curve with a fat tail
  const O = box(70, 118, 820, 250, [-9.5, 9.5], [-.62, .62]), od = x => x / (1 + x * x);
  // 4. doubling blocks, and the unit box on the same axes
  const D = box(70, 115, 800, 375, [0, 8.6], [0, 1.12]), E = box(70, 115, 800, 375, [0, 8.6], [0, 2.5]), d2 = x => 1 / (x * x), inv = x => 1 / x;
  const fly = (B, from, y0, h, o) => ({ t: 'art', x: mv(B.X(from), B.X(0), 1.8), y: mv(B.Y(0), B.Y(y0), 1.8), dur: .35, paths: [{ d: rect(B.sx, h * B.sy), col: o.col, fill: o.fill }], at: o.at });
  // 5. leaving the Earth: one Earth radius is 62 px
  const ER = 62, EX = 130, leg = (a, b, d, o) => { const r = `(${a}+${b - a}*${go(d)})`; return [{ t: 'mover', x: `${EX}+${ER}*${r}`, y: 250, r: 9, col: 'gold', ...o }, { t: 'arrow', x1: `${EX - 14}+${ER}*${r}`, x2: `${EX - 14}+${ER}*${r}-110/${r}^2-8`, y1: 250, y2: 250, col: 'rose', w: 4, ...o, dur: .2 }, { t: 'arrow', x1: 141, x2: `119+620*(1-1/${r})`, y1: 440, y2: 440, col: 'lime', w: 22, hs: .1, ...o, dur: .1 }]; };
  // 6. 1/x² from 1 on, turned over the line y = x
  const M = box(90, 112, 468, 390, [0, 6], [0, 5]), U = M.sx, xs6 = [1, 1.08, 1.17, 1.28, 1.4, 1.55, 1.75, 2, 2.3, 2.7, 3.2, 3.8, 4.4, 5];
  const fp = (x, y) => [`${r1(M.X(x))}+${r4((y - x) * U)}*${go(3)}`, `${r1(M.Y(y))}-${r4((x - y) * U)}*${go(3)}`], outline = [[1, 0], ...xs6.map(x => [x, d2(x)]), [5, 0], [1, 0]];
  const flip = outline.slice(1).map((p, i) => { const a = fp(...outline[i]), b = fp(...p); return { t: 'arrow', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: 'lime', w: 3, hs: .1, dur: .1, at: 4 }; });
  // 7. a bell curve's tail under e^(-x)
  const G = box(80, 130, 430, 330, [0, 3.7], [0, 1.08]), H = box(590, 130, 300, 330, [1, 3.7], [0, .43]), tail = []; { let s = 0; for (let i = 0; i <= 270; i++) { if (i) { const x = 1 + (i - .5) / 100; s += Math.exp(-x * x) / 100; } if (i % 9 === 0) tail.push([r1(H.X(1 + i / 100)), r1(H.Y(s))]); } }
  // 8. sin x / x and its running total
  const W = box(80, 120, 800, 200, [0, 26], [-.27, 1.08]), V = box(80, 365, 800, 130, [0, 26], [0, 2.1]), sc = x => x < 1e-9 ? 1 : Math.sin(x) / x, Si = [[0, 0]]; { let s = 0; for (let i = 1; i <= 2600; i++) { s += sc((i - .5) / 100) / 100; if (i % 20 === 0) Si.push([i / 100, s]); } }
  // 9. the horn
  const hx = x => 120 + 62 * (x - 1), hy = 290, HR = 150, horn = s => list(61, i => { const x = 1 + 12 * (i / 60) ** 2; return [r1(hx(x)), r1(hy - s * HR / x)]; }), ell = (r, a, b) => 'M' + list(33, i => { const q = a + (b - a) * i / 32; return `${r1(.24 * r * Math.cos(q))} ${r1(r * Math.sin(q))}`; }).join('L'), hs = `(1+7*((1-cos(0.45*t))/2)^2)`;

  // figures beside the examples
  const P1 = box(610, 190, 290, 210, [0, 7], [0, .46]), P2 = box(610, 180, 290, 260, [0, 5], [0, 2.2]), f1 = x => x * Math.exp(-x), f2 = x => 1 / (Math.sqrt(x) * (1 + x)), NL = a => 620 + (a + 2) * 46, P3 = box(600, 190, 300, 180, [0, 13], [-1.3, 1.3]);

  BVL.add('calc2-t2', {
    title: 'Improper integrals',
    intro: 'When does something that goes on for ever add up to a number? Stop early and let go, cut the tail into doubling blocks, turn a tail over to get a spike, and settle the rest by comparing, without integrating at all.',
    chapters: [
      { t: 'A walk across the universe', sub: 'Thin, endless, and how much?', s: [
        { k: 'draw', h: 'How much area have you walked over?',
          n: "Here's a strip of ground. One metre out it's a metre wide, and it thins as one over x. Start there, walk, and count the area. At the Moon you've covered twenty square metres. At the Sun, twenty six. The nearest star, thirty eight. At the edge of the universe we can see, sixty one. A small flat. And yet the whole strip has infinite area. Thin it as one over x squared instead, and your total never gets to one.",
          items: [S.g([{ f: '1/x', a: 1, b: 8, col: 'gold' }], { at: 1 }), poly(S, inv, 1, 8, { col: 'gold', fill: GOLD, at: 1.4 }), T(S.X(8) + 24, S.Y(0), '$x$', { col: 'dim', at: 1 }), ...S.xt([[1, '$1\\,$m']], { at: 1 }), T(640, 160, 'width $\\dfrac1x$ metres', { col: 'gold', px: 22, at: 1 }),
            ln(90, 370, 890, 370, { col: 'dim', w: 2, at: 2 }), ...list(10, i => ln(RX(3 * i), 364, RX(3 * i), 376, { col: 'dim', w: 1.6, at: 2 })), T(90, 346, '$1\\,$m', { al: 'c', px: 17, at: 2 }), T(890, 310, 'each mark: $1000$ times further', { al: 'r', px: 17, col: 'dim', at: 2 }), T(90, 448, 'area so far', { col: 'lime', px: 18, at: 2 }),
            ...place.slice(1).flatMap(([p, s, m], i) => [{ t: 'arrow', x1: r1(RX(place[i][0]) + (i ? -12 : 12)), x2: mv(Math.max(102, RX(place[i][0]) - 12), RX(p) - 12, 1.8), y1: 408, y2: 408, col: 'lime', w: 24, hs: .1, dur: .1, at: 3 + i }, { t: 'mover', x: mv(RX(place[i][0]), RX(p), 1.8), y: 370, r: 8, col: 'gold', at: 3 + i, until: i < 3 ? 4 + i : undefined },
              T(i === 3 ? 890 : RX(p) + (i === 0 ? -14 : i === 1 ? 14 : 0), 346, s, { al: i === 3 ? 'r' : 'c', px: 17, at: 3 + i }), T(RX(p) + (i === 0 ? -6 : i === 1 ? 6 : 0), 448, m, { al: 'c', col: 'lime', px: 19, at: 3 + i })]),
            T(480, 500, 'the whole strip: $\\infty$', { al: 'c', col: 'rose', px: 22, at: 8 })] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Say what an integral to infinity means, and work one out', 'Tell a finite tail or spike from an infinite one by its power', 'Spot the infinity hidden inside an ordinary integral', 'Decide whether an integral is finite without integrating'],
          n: "Both strips thin away to nothing. So thinning isn't enough. The question is how fast, and by the end you'll be able to tell at a glance." },
      ] },

      { t: 'Stop early, then let go', sub: 'What the infinity sign means', s: [
        { k: 'draw', h: 'Area so far',
          n: "You can't plug in infinity. It isn't a number. So stop at t, where everything is ordinary. Then push t to the right, and watch the area so far. Under one over x squared, it's one minus one over t. It climbs, but one is a ceiling. Under one over x, it's log t. Slower and slower, and nothing stops it.",
          items: [A.g([{ f: '1/x', a: .88, b: 7, col: 'gold' }, { f: '1/x^2', a: .94, b: 7, col: 'lime' }], { at: 0 }), ...A.xt([[1, '$1$']], { at: 0 }), T(A.X(7) + 22, A.Y(0), '$x$', { col: 'dim', at: 0 }), T(A.X(2.2), A.Y(.62), '$y = \\frac1x$', { col: 'gold', px: 21, at: 0 }), T(A.X(1.14), A.Y(1.02), '$y = \\frac1{x^2}$', { col: 'lime', px: 21, at: 0 }),
            ...sweep(A, d2, 1, 6.7, 38, 12, 'rgba(228,238,178,.5)', { at: 3 }), ...sweep(A, inv, 1, 6.7, 38, 12, 'rgba(232,189,98,.35)', { at: 3, g: d2 }), ln(`${r1(A.X(0))}+${A.sx}*${ts}`, A.Y(0), `${r1(A.X(0))}+${A.sx}*${ts}`, 170, { col: 'violet', w: 3, at: 3, dur: .2 }), T(470, 190, 'stop at $t$', { al: 'r', col: 'violet', px: 21, at: 2 }),
            F.g([{ f: 'ln(x)', a: 1, b: 7, col: 'gold' }, { f: '1-1/x', a: 1, b: 7, col: 'lime' }], { at: 3 }), T(F.X(7) + 22, F.Y(0), '$t$', { col: 'dim', at: 3 }), ...F.xt([[1, '$1$']], { at: 3 }), ...F.yt([[1, '$1$'], [2, '$2$']], { at: 3 }), T(600, 112, 'area so far', { px: 19, at: 3 }), ln(F.X(0), F.Y(1), F.X(7), F.Y(1), { col: 'dim', dash: [6, 6], w: 1.6, at: 5 }),
            { t: 'mover', x: `${r1(F.X(0))}+${r4(F.sx)}*${ts}`, y: `${r1(F.Y(0))}-${r4(F.sy)}*ln(${ts})`, col: 'gold', r: 7, at: 3 }, { t: 'mover', x: `${r1(F.X(0))}+${r4(F.sx)}*${ts}`, y: `${r1(F.Y(0))}-${r4(F.sy)}*(1-1/${ts})`, col: 'lime', r: 7, at: 3 },
            T(F.X(4.4), F.Y(.55), '$1-\\frac1t$', { col: 'lime', px: 21, at: 4 }), T(F.X(3.3), F.Y(1.55), '$\\ln t$', { col: 'gold', px: 21, at: 6 })] },
        { k: 'eq', h: 'An integral to infinity is a limit',
          lines: ['\\int_a^\\infty f(x)\\,dx = \\lim_{t\\to\\infty}\\int_a^tf(x)\\,dx', '\\int_1^\\infty\\frac{dx}{x^2} = \\lim_{t\\to\\infty}\\Bigl(1-\\frac1t\\Bigr) = 1', '\\int_1^\\infty\\frac{dx}x = \\lim_{t\\to\\infty}\\ln t = \\infty'], box: 0,
          note: 'A finite limit: the integral **converges**. Anything else: it diverges.'.replace(/\*\*/g, ''),
          n: "That's the whole definition. Integrate up to t, then take the limit. If it settles on a number, the integral converges, and that number is its value. If not, it diverges." },
        { k: 'calc', h: 'Write the limit down', q: 'Evaluate $\\displaystyle\\int_0^\\infty xe^{-x}\\,dx$.', qn: 'Integrate x times e to the minus x, from zero to infinity.',
          steps: [
            { s: '$\\displaystyle\\int_0^txe^{-x}\\,dx = \\bigl[-xe^{-x}\\bigr]_0^t+\\int_0^te^{-x}\\,dx$', why: 'stop at $t$; by parts with $u = x$', n: 'Stop at t. Then it is an ordinary integral, and parts does it: differentiate the x.' },
            { s: '$= -te^{-t}+1-e^{-t}$', why: 'put in the ends', n: 'Put in the ends. You get one, minus e to the minus t, minus t times e to the minus t.' },
            { s: '$te^{-t} = \\dfrac t{e^t}\\to0$', why: 'an exponential beats any power', n: "That last one is a fight: t grows, the exponential shrinks. The exponential wins. It always beats a power. People skip this line, and it's worth a mark." },
            { s: '$\\displaystyle\\int_0^\\infty xe^{-x}\\,dx = 0+1-0 = 1$', why: 'so it converges', n: 'So the integral converges, to exactly one.' } ],
          fig: [P1.g([{ f: 'x*exp(-x)', col: 'gold' }]), T(P1.X(7) + 22, P1.Y(0), '$x$', { col: 'dim' }), T(P1.X(2), P1.Y(.38), '$y = xe^{-x}$', { col: 'gold', px: 21 }), poly(P1, f1, 0, 5, { col: 'violet', fill: 'rgba(180,160,255,.25)', step: 0 }), ...P1.xt([[5, '$t$']], { col: 'violet', step: 0 }), T(P1.X(1.5), P1.Y(.1), '$1$', { al: 'c', px: 26, col: 'gold2', step: 3 })] },
        { k: 'draw', h: 'Two ends, two limits',
          n: "What if both ends are infinite? Take x over one plus x squared. Go the same distance left and right, and the two sides cancel. Total zero. Tempting. But let the right end run twice as fast. Now the extra piece survives, and the total heads for log two. That can't be an answer, if it depends on how you walk. So each end has to settle by itself. Here neither does. It diverges.",
          items: [O.g([{ f: 'x/(1+x^2)', col: 'gold' }], { at: 1 }), T(O.X(9.5) + 20, O.Y(0), '$x$', { col: 'dim', at: 1 }), T(O.X(1.2), O.Y(.56), '$y = \\dfrac x{1+x^2}$', { col: 'gold', px: 20, at: 1 }),
            ...sweep(O, od, 0, 4.5, 24, 3.5, 'rgba(228,238,178,.5)', { at: 2 }), ...sweep(O, od, 0, -4.5, 24, 3.5, 'rgba(246,165,138,.5)', { at: 2 }), ...O.xt([[4.5, '$t$']], { at: 2, col: 'violet' }), T(O.X(-4.5), O.Y(0) - 20, '$-t$', { al: 'c', px: 18, col: 'violet', at: 2 }),
            T(110, 420, '$\\displaystyle\\int_{-t}^{t} = 0$', { px: 22, at: 3 }), ...sweep(O, od, 4.5, 9, 24, 3.5, 'rgba(140,200,255,.6)', { at: 5 }), ...O.xt([[9, '$2t$']], { at: 5, col: 'violet' }), T(360, 420, '$\\displaystyle\\int_{-t}^{2t} = \\frac12\\ln\\frac{1+4t^2}{1+t^2}\\to\\ln2$', { px: 22, at: 6 }), T(480, 500, 'both halves must converge, each by itself', { al: 'c', col: 'lime', px: 20, at: 8 })] },
        { k: 'q', q: 'What is $\\displaystyle\\int_0^\\infty\\cos x\\,dx$?', qn: 'What is the integral of cosine x, from zero to infinity?',
          o: ['$0$: the humps cancel', '$\\infty$', '$1$', 'It has no value'], c: 3, a: 'It has no value: it diverges', fig: [P3.g([{ f: 'cos(x)', col: 'gold' }]), T(P3.X(13) + 20, P3.Y(0), '$x$', { col: 'dim' }), T(P3.X(1), P3.Y(1.25), '$y = \\cos x$', { col: 'gold' })],
          w: ['$\\displaystyle\\int_0^t\\cos x\\,dx = \\sin t$, which swings between $-1$ and $1$ for ever', 'A limit has to settle. This one never does', 'Diverging does not have to mean blowing up'],
          an: "No value. The area so far is sine t, and that swings for ever. It doesn't blow up, but it doesn't settle either, and that counts as diverging. Zero is only its average." },
      ] },

      { t: 'Doubling blocks', sub: 'Why the power decides', s: [
        { k: 'draw', h: 'One over x squared fits in a box',
          n: "Here's how to see the speed. Cut the tail where x doubles: one to two, two to four, four to eight. Each block is twice as wide as the last, and a quarter as high. So it has half the area. Here's a box of area one. The first block fills half of it. The next, a quarter. Then an eighth. Each one fills half of what's left. So the whole tail fits, exactly. Total: one.",
          items: [D.g([{ f: '1/x^2', a: .95, b: 8.6, col: 'lime' }], { at: 0 }), T(D.X(8.6) + 22, D.Y(0), '$x$', { col: 'dim', at: 0 }), ...D.xt([[1, '$1$'], [2, '$2$'], [4, '$4$'], [8, '$8$']], { at: 1 }), T(D.X(1.35), D.Y(.78), '$y = \\dfrac1{x^2}$', { col: 'lime', px: 22, at: 0 }),
            poly(D, d2, 1, 2, { col: 'lime', fill: LIME, at: 1 }), poly(D, d2, 2, 4, { col: 'blue', fill: BLUE, at: 1.4 }), poly(D, d2, 4, 8, { col: 'rose', fill: ROSE, at: 1.8 }),
            { t: 'rect', x: r1(D.X(0)), y: r1(D.Y(1)), w: r1(D.sx), h: r1(D.sy), col: 'ink', lw: 2.4, at: 4 },
            fly(D, 1, 0, .5, { col: 'lime', fill: LIME, at: 5 }), fly(D, 2, .5, .25, { col: 'blue', fill: BLUE, at: 6 }), fly(D, 4, .75, .125, { col: 'rose', fill: ROSE, at: 7 }), fly(D, 7, .875, .0625, { col: 'violet', fill: 'rgba(180,160,255,.3)', at: 8 }),
            T(D.X(.5), D.Y(.25), '$\\frac12$', { al: 'c', px: 22, at: 5.6 }), T(D.X(.5), D.Y(.625), '$\\frac14$', { al: 'c', px: 20, at: 6.6 }), T(D.X(.5), D.Y(.8125), '$\\frac18$', { al: 'c', px: 17, at: 7.6 }),
            T(860, 190, '$\\frac12+\\frac14+\\frac18+\\cdots = 1$', { al: 'r', px: 26, col: 'gold2', at: 9 })] },
        { k: 'draw', h: 'One over x does not',
          n: "Same cuts under one over x. Now each block is twice as wide, and only half as high. So they all have the same area: log two, about zero point six nine. Pour in the first. The second already goes over the top. And there's always another one coming, just as big. That's the walk across the universe: every doubling of the distance pays the same.",
          items: [E.g([{ f: '1/x', a: 1, b: 8.6, col: 'gold' }], { at: 0 }), T(E.X(8.6) + 22, E.Y(0), '$x$', { col: 'dim', at: 0 }), ...E.xt([[1, '$1$'], [2, '$2$'], [4, '$4$'], [8, '$8$']], { at: 0 }), T(E.X(1.5), E.Y(1), '$y = \\dfrac1x$', { col: 'gold', px: 22, at: 0 }),
            poly(E, inv, 1, 2, { col: 'lime', fill: LIME, at: 0 }), poly(E, inv, 2, 4, { col: 'blue', fill: BLUE, at: .4 }), poly(E, inv, 4, 8, { col: 'rose', fill: ROSE, at: .7 }), { t: 'rect', x: r1(E.X(0)), y: r1(E.Y(1)), w: r1(E.sx), h: r1(E.sy), col: 'ink', lw: 2.4, at: 1 },
            fly(E, 1, 0, .6931, { col: 'lime', fill: LIME, at: 3 }), fly(E, 2, .6931, .6931, { col: 'blue', fill: BLUE, at: 4 }), fly(E, 5, 1.3863, .6931, { col: 'rose', fill: ROSE, at: 5 }), ...[0, 1, 2].map(i => T(E.X(.5), E.Y([.35, .82, 1.73][i]), '$\\ln2$', { al: 'c', px: 20, at: 3.6 + i })),
            { t: 'arrow', x1: r1(E.X(.5)), y1: r1(E.Y(2.1)), x2: r1(E.X(.5)), y2: '118-6*sin(3*t)', col: 'gold', w: 3, at: 5.6 }, T(860, 190, '$\\ln2+\\ln2+\\ln2+\\cdots = \\infty$', { al: 'r', px: 26, col: 'rose', at: 6 })] },
        { k: 'eq', h: 'The p-test',
          lines: ['\\int_2^4\\frac{dx}{x^p} = 2^{1-p}\\int_1^2\\frac{dx}{x^p}', '\\int_1^\\infty\\frac{dx}{x^p} = \\lim_{t\\to\\infty}\\frac{1-t^{1-p}}{p-1} = \\frac1{p-1}\\qquad(p>1)', '\\int_1^\\infty\\frac{dx}{x^p} = \\infty\\qquad(p\\le1)'], box: 1,
          note: 'Starting at $5$ or at $500$ changes the value, never the verdict.',
          n: "For any power p, each block is two to the one minus p times the one before. Above one, the blocks shrink, and you get one over p minus one. At one or below, they don't, and it diverges. Where you start doesn't matter. Only the far end decides." },
        { k: 'draw', h: 'Leaving for good',
          n: "Here's a place it matters. Gravity never switches off. However far you go, Earth still pulls you back. So does leaving cost infinite energy? The pull fades as distance squared. Power two, so the bill is finite. One Earth radius up, you've paid half. Ten radii from the centre, ninety percent. Eleven point two kilometres a second pays all of it. If gravity only faded as one over distance, nothing could ever get away.",
          items: [{ t: 'circle', x: EX, y: 250, r: ER, col: 'blue', fill: BLUE, at: 1 }, T(EX, 334, 'Earth', { al: 'c', at: 1 }), ...leg(1.06, 1.35, 2, { at: 2, until: 6 }), T(EX + ER * 1.7, 150, 'pull $= \\dfrac{GMm}{r^2}$', { col: 'rose', px: 22, at: 4 }),
            { t: 'rect', x: 130, y: 428, w: 620, h: 24, col: 'dim', lw: 2, at: 3 }, T(130, 402, 'energy paid', { col: 'lime', at: 3 }), ...leg(1.35, 2, 1.8, { at: 6, until: 7 }), ...leg(2, 10, 3, { at: 7 }),
            ln(440, 420, 440, 460, { col: 'ink', w: 2, at: 6 }), T(440, 484, 'half at $r = 2R$', { al: 'c', px: 18, at: 6 }), ln(688, 420, 688, 460, { col: 'ink', w: 2, at: 7 }), T(688, 484, '$90\\%$ at $10R$', { al: 'c', px: 18, at: 7 }),
            T(890, 180, '$\\displaystyle\\int_R^\\infty\\frac{GMm}{r^2}\\,dr = \\frac{GMm}R$', { al: 'r', px: 24, col: 'gold2', at: 8 }), T(890, 340, '$v = \\sqrt{\\dfrac{2GM}R} = 11.2\\,$km/s', { al: 'r', px: 21, at: 8.5 })] },
        { k: 'q', q: 'Which of these converges?', qn: 'Which of these four integrals, from one to infinity, converges?',
          o: ['$\\displaystyle\\int_1^\\infty\\frac{dx}{\\sqrt x}$', '$\\displaystyle\\int_1^\\infty\\frac{dx}x$', '$\\displaystyle\\int_1^\\infty\\frac{dx}{x^{1.01}}$', '$\\displaystyle\\int_1^\\infty\\frac x{x+1}\\,dx$'], c: 2, a: '$\\displaystyle\\int_1^\\infty\\frac{dx}{x^{1.01}} = \\frac1{0.01} = 100$',
          w: ['$p = 1.01$ is more than $1$: the blocks shrink, slowly', 'A has $p = \\frac12$ and B has $p = 1$: both tend to $0$, too slowly', 'D tends to $1$, not $0$: the area grows for ever'],
          an: 'The third. Its power is one point zero one, just over the line, and the area is one over zero point zero one: a hundred. The first two do go to zero, but too slowly. The last one goes to one, so it has no chance.' },
      ] },

      { t: 'Turn it over', sub: 'Spikes, and the infinity inside', s: [
        { k: 'draw', h: 'A spike is a tail standing up',
          n: "Now the other infinity: a curve that shoots up. One over root x, from zero to one. Infinitely tall. Start with one we know: the tail of one over x squared, area one. Flip it over the diagonal, so x and y swap. It stands up, and it's the top of our spike. Still area one. Add the box underneath, another one. An infinitely tall region, with area two.",
          items: [M.g([], { at: 0 }), T(M.X(6) + 22, M.Y(0), '$x$', { col: 'dim', at: 0 }), ...M.xt([[1, '$1$']], { at: 1 }), ...M.yt([[1, '$1$']], { at: 1 }), M.g([{ f: '1/sqrt(x)', a: .04, b: 6, col: 'gold' }], { at: 1, acol: 'rgba(0,0,0,0)' }), T(M.X(1.75), M.Y(1.05), '$y = \\dfrac1{\\sqrt x}$', { col: 'gold', px: 21, at: 1 }),
            { t: 'path', pts: outline.map(([x, y]) => [r1(M.X(x)), r1(M.Y(y))]), close: true, col: 'lime', fill: LIME, at: 3, until: 4 }, T(620, 455, 'the tail of $\\dfrac1{x^2}$: area $1$', { col: 'lime', px: 21, at: 3, until: 4 }), ln(M.X(0), M.Y(0), M.X(4.8), M.Y(4.8), { col: 'dim', dash: [7, 7], w: 1.8, at: 4 }), ...flip,
            { t: 'path', pts: outline.map(([x, y]) => [r1(M.X(y)), r1(M.Y(x))]), close: true, col: 'lime', fill: LIME, at: 5 }, { t: 'rect', x: r1(M.X(0)), y: r1(M.Y(1)), w: r1(U), h: r1(U), col: 'blue', fill: BLUE, at: 7 },
            T(620, 190, 'the tail, turned over: $1$', { col: 'lime', px: 21, at: 6 }), T(620, 240, 'the box: $1$', { col: 'blue', px: 21, at: 7 }), T(620, 340, '$\\displaystyle\\int_0^1\\frac{dx}{\\sqrt x} = 2$', { px: 27, col: 'gold2', at: 8 }), T(620, 430, '$=\\displaystyle\\lim_{t\\to0^+}\\bigl(2-2\\sqrt t\\,\\bigr)$', { px: 21, at: 8.4 })] },
        { k: 'tbl', h: 'The two tests face opposite ways', rows: [['power', 'spike: $\\displaystyle\\int_0^1\\frac{dx}{x^p}$', 'tail: $\\displaystyle\\int_1^\\infty\\frac{dx}{x^p}$'], ['$0<p<1$', 'converges to $\\dfrac1{1-p}$', 'diverges'], ['$p = 1$', 'diverges', 'diverges'], ['$p>1$', 'diverges', 'converges to $\\dfrac1{p-1}$']],
          n: "Flipping turns the power p into one over p. So the tests face opposite ways. A tail needs a power above one. A spike needs a power below one. And one over x flips onto itself, so it fails on both sides. Which means no power at all works from zero to infinity." },
        { k: 'tip', warn: true, h: 'Straight across a spike', wrong: '$\\displaystyle\\int_{-1}^1\\frac{dx}{x^2} = \\Bigl[-\\frac1x\\Bigr]_{-1}^1 = -2$', strikeAt: 2,
          p: 'The curve blows up at $0$, inside the interval. Split there: $\\displaystyle\\int_0^1\\frac{dx}{x^2}$ has $p = 2$, so it diverges, and so does the whole integral.',
          n: "Look at this one. A curve that's always positive, and the area comes out as minus two. Nonsense. There's a spike at zero, in the middle, and we drove straight over it. Split there. Each side has power two, so it diverges. Before you integrate, always look for a zero underneath." },
        { k: 'calc', h: 'Trouble at both ends', q: 'Evaluate $\\displaystyle\\int_0^\\infty\\frac{dx}{\\sqrt x\\,(1+x)}$.', qn: 'Integrate one over root x times one plus x, from zero to infinity.',
          steps: [
            { s: 'Split at $1$: a spike at $0$, a tail at $\\infty$', why: 'one problem in each piece', n: "There's a spike at zero, and a tail. One limit can't watch both ends, so split it. At one, say. Anywhere will do." },
            { s: '$u = \\sqrt x$: $\\displaystyle\\int\\frac{2u\\,du}{u(1+u^2)} = 2\\arctan\\sqrt x$', why: '$x = u^2$, $dx = 2u\\,du$', n: 'Let u be root x. The u on top cancels the u below, and what is left is arctan.' },
            { s: '$\\displaystyle\\int_t^1 = \\frac\\pi2-2\\arctan\\sqrt t\\to\\frac\\pi2$ as $t\\to0^+$', why: '$2\\arctan1 = \\frac\\pi2$', n: 'The spike: two arctan of one is half of pi, and the other end dies away. So, half of pi.' },
            { s: '$\\displaystyle\\int_1^R = 2\\arctan\\sqrt R-\\frac\\pi2\\to\\frac\\pi2$ as $R\\to\\infty$', why: '$\\arctan\\to\\frac\\pi2$', n: 'The tail: arctan climbs to half of pi, twice that is pi, take off a half. Half of pi again.' },
            { s: 'Both converge, so the integral is $\\pi$', why: 'say it only after both limits', n: 'Both settle. So the answer is pi, from a formula with no circle in sight.' } ],
          fig: [P2.g([{ f: '1/(sqrt(x)*(1+x))', a: .02, b: 5, col: 'gold' }]), T(P2.X(5) + 22, P2.Y(0), '$x$', { col: 'dim' }), ...P2.xt([[1, '$1$']]), poly(P2, x => Math.min(2.4, f2(Math.max(x, 1e-6))), 0.0001, 1, { col: 'blue', fill: BLUE, step: 0 }), poly(P2, f2, 1, 5, { col: 'lime', fill: LIME, step: 0 }), T(P2.X(.5), P2.Y(.35), '$\\frac\\pi2$', { al: 'c', px: 24, col: 'blue', step: 2 }), T(P2.X(2.2), P2.Y(.6), '$\\frac\\pi2$', { al: 'c', px: 24, col: 'lime', step: 3 })] },
        { k: 'q', q: 'Which of these diverges?', qn: 'Each of these is finite, except one. Which one diverges?',
          o: ['$\\displaystyle\\int_0^1\\ln x\\,dx$', '$\\displaystyle\\int_0^1\\frac{dx}{\\sqrt{1-x^2}}$', '$\\displaystyle\\int_0^{\\pi/2}\\tan x\\,dx$', '$\\displaystyle\\int_0^1\\frac{dx}{x^{0.99}}$'], c: 2, a: '$\\displaystyle\\int_0^{\\pi/2}\\tan x\\,dx = \\infty$',
          w: ['Near $\\frac\\pi2$, $\\tan x\\approx\\dfrac1{\\pi/2-x}$: power $1$, so it fails', 'A is $-1$: $\\ln x$ is a thinner spike than any power', 'B behaves like a power $\\frac12$ at $x = 1$, and equals $\\frac\\pi2$', 'D has $p = 0.99<1$, and equals $100$'],
          an: 'Tan. Near a right angle it behaves like one over the distance that remains, and that is power one. Log x dives so slowly that its area is just minus one. The second is a quarter of the way round a unit circle. And zero point nine nine is under the line, just.' },
      ] },

      { t: 'Decide without integrating', sub: 'Comparison', s: [
        { k: 'draw', h: 'A ceiling you can trust',
          n: "Here's the bell curve, e to the minus x squared. It has no ordinary antiderivative. Is its tail finite? From one onwards, x squared is bigger than x. So the bell sits under e to the minus x. And that tail we can do: one over e. Now add up the bell's area as you go. It only climbs, because the curve is positive. But it can't pass that ceiling. So it has to settle.",
          items: [G.g([{ f: 'exp(-x^2)', col: 'gold' }], { at: 0 }), T(G.X(3.7) + 22, G.Y(0), '$x$', { col: 'dim', at: 0 }), ...G.xt([[1, '$1$']], { at: 0 }), T(G.X(.62), G.Y(.95), '$e^{-x^2}$', { col: 'gold', px: 22, at: 0 }), ln(G.X(1), G.Y(0), G.X(1), G.Y(.75), { col: 'dim', dash: [6, 6], w: 1.8, at: 3 }),
            G.g([{ f: 'exp(-x)', col: 'blue' }], { at: 4, acol: 'rgba(0,0,0,0)' }), poly(G, x => Math.exp(-x), 1, 3.7, { col: 'blue', fill: BLUE, at: 4.4 }), T(G.X(1.75), G.Y(.3), '$e^{-x}$', { col: 'blue', px: 22, at: 4 }), ...sweep(G, x => Math.exp(-x * x), 1, 3.7, 30, 5, 'rgba(232,189,98,.75)', { at: 6 }),
            H.g([], { at: 5 }), ln(H.X(1), H.Y(.3679), H.X(3.7), H.Y(.3679), { col: 'blue', w: 3, dash: [8, 6], at: 5 }), T(H.X(1.15), H.Y(.3679) - 18, 'ceiling: $\\dfrac1e = 0.37$', { col: 'blue', at: 5, y: 142 }), T(H.X(3.7) + 22, H.Y(0), '$t$', { col: 'dim', at: 5 }), ...H.xt([[1, '$1$']], { at: 5 }),
            { t: 'path', pts: tail, col: 'gold', w: 3.4, at: 6, dur: 5 }, T(H.X(1.9), H.Y(.1394) - 24, 'area so far: $\\to0.14$', { col: 'gold', at: 9 })] },
        { k: 'tbl', h: 'Comparing, for positive functions', rows: [['you know that', 'so'], ['$f\\le g$ and $g$ has a finite integral', '$f$ has one too'], ['$f\\ge g$ and $g$ diverges', '$f$ diverges too'], ['$f\\le g$ and $g$ diverges', 'nothing'], ['$f\\ge g$ and $g$ converges', 'nothing']],
          n: "So: smaller than finite is finite. Bigger than infinite is infinite. The other two tell you nothing. Being shorter than a giant doesn't make you short. And all this is for positive functions." },
        { k: 'eq', h: 'Only the biggest terms matter',
          at: [1, 4, 6], lines: ['\\frac{3x+1}{\\sqrt{x^5+2}}\\ \\text{ behaves like }\\ \\frac{3x}{x^{5/2}} = \\frac3{x^{3/2}}', '\\frac{f(x)}{g(x)} = \\frac{3+1/x}{\\sqrt{1+2/x^5}}\\to3\\qquad\\Bigl(g = \\frac1{x^{3/2}}\\Bigr)', '\\frac fg\\to L,\\ 0<L<\\infty:\\quad\\text{both converge, or both diverge}'], box: 2,
          note: 'Here $p = \\frac32>1$, so it converges. Near $0$, keep the lowest powers instead.',
          n: "You rarely need a neat inequality. Look at this mess. Far out, the plus one and the plus two are dust. What's left is three over x to the three halves. Check the ratio. It settles on three, a positive number. So the two share the same fate: three halves is more than one, and it converges. Near zero, it's the lowest powers that win." },
        { k: 'calc', h: 'One answer for every power', q: 'For which real $a$ does $\\displaystyle\\int_0^\\infty\\frac{x^a}{1+x^4}\\,dx$ converge?', qn: 'For which powers a does x to the a, over one plus x to the four, have a finite integral from zero to infinity?',
          steps: [
            { s: 'Split at $1$. The integrand is positive.', why: 'two ends, and comparison needs positive', n: 'Two ends, so split. Everything is positive, so you may compare.' },
            { s: 'Near $0$: like $x^a = \\dfrac1{x^{-a}}$. Spike: $-a<1$', why: '$1+x^4\\to1$', n: 'Near zero, the bottom is just one. So it behaves like x to the a, which is power minus a. A spike needs that below one.' },
            { s: 'Near $\\infty$: like $\\dfrac{x^a}{x^4} = \\dfrac1{x^{4-a}}$. Tail: $4-a>1$', why: 'the $1$ is dust', n: 'Far out, the one is dust. So it behaves like one over x to the four minus a. A tail needs that above one.' },
            { s: '$a>-1$ and $a<3$: converges exactly when $-1<a<3$', why: 'both ends must work', n: 'So a is more than minus one, and less than three. We have settled infinitely many integrals, and we have not done a single one.' } ],
          fig: [{ t: 'arrow', x1: 600, y1: 300, x2: 920, y2: 300, col: 'dim', w: 2 }, ...[-1, 0, 1, 2, 3].flatMap(v => [ln(NL(v), 293, NL(v), 307, { col: 'dim', w: 2 }), T(NL(v), 330, `$${v}$`, { al: 'c', px: 18, col: 'dim' })]), T(914, 330, '$a$', { al: 'c' }), { t: 'arrow', x1: NL(-1), y1: 262, x2: 905, y2: 262, col: 'blue', w: 5, step: 1 }, T(NL(-1), 232, 'the spike is fine', { col: 'blue', px: 18, step: 1 }), { t: 'arrow', x1: NL(3), y1: 208, x2: 606, y2: 208, col: 'rose', w: 5, step: 2 }, T(NL(3), 178, 'the tail is fine', { al: 'r', col: 'rose', px: 18, step: 2 }), ln(NL(-1), 300, NL(3), 300, { col: 'lime', w: 9, step: 3 }), ...[-1, 3].map(v => ({ t: 'circle', x: NL(v), y: 300, r: 8, col: 'lime', fill: '#12251f', step: 3 })), T(NL(1), 380, '$-1<a<3$', { al: 'c', px: 24, col: 'lime', step: 3 })] },
        { k: 'q', q: 'You know that $0\\le f(x)\\le\\dfrac1{\\sqrt x}$ for all $x\\ge1$. What can you say about $\\displaystyle\\int_1^\\infty f(x)\\,dx$?', qn: 'You know f is positive, and below one over root x, from one onwards. What can you say about its integral to infinity?',
          o: ['It diverges', 'It converges', 'Nothing yet', 'It is at most $2$'], c: 2, a: 'Nothing yet',
          w: ['$\\displaystyle\\int_1^\\infty\\frac{dx}{\\sqrt x}$ diverges, and being smaller than that proves nothing', '$f = \\frac1{x^2}$ and $f = \\frac1x$ both fit: one converges, one does not', 'D uses $\\int_0^1$, the spike, instead of the tail'],
          an: "Nothing. One over x squared fits under there, and so does one over x. One is finite, one isn't. The bound you've been given is infinite, so it's no ceiling at all." },
      ] },

      { t: 'When pluses meet minuses', sub: 'Cancelling counts too', s: [
        { k: 'draw', h: 'Settling by cancelling',
          n: "What if the function changes sign? Try its size first. Cosine x over x squared stays under one over x squared, even with every dip turned up. So it's fine. Now sine x over x. Its humps shrink like one over x, so their sizes add up to infinity. But they alternate, each a little smaller. Follow the running total. It swings, less and less, and settles on half of pi.",
          items: [W.g([{ f: 'sin(x)/x', a: .001, b: 26, col: 'gold' }], { at: 4 }), T(W.X(26) + 20, W.Y(0), '$x$', { col: 'dim', at: 4 }), T(W.X(3.6), W.Y(.72), '$y = \\dfrac{\\sin x}x$', { col: 'gold', px: 22, at: 4 }), T(880, 128, '$\\Bigl|\\dfrac{\\cos x}{x^2}\\Bigr|\\le\\dfrac1{x^2}$: fine', { al: 'r', px: 21, col: 'dim', at: 2 }),
            ...list(8, i => poly(W, sc, i * PI, Math.min(26, (i + 1) * PI), { col: i % 2 ? 'rose' : 'lime', fill: i % 2 ? ROSE : LIME, at: 5 + i * .1, dur: .5 })),
            V.g([], { at: 7 }), T(V.X(26) + 20, V.Y(0), '$t$', { col: 'dim', at: 7 }), T(V.X(26), V.Y(0) - 26, 'running total', { al: 'r', px: 18, at: 7 }), { t: 'path', pts: Si.map(([x, y]) => [r1(V.X(x)), r1(V.Y(y))]), col: 'lime', w: 3.2, at: 7, dur: 6 }, ln(V.X(0), V.Y(PI / 2), V.X(26), V.Y(PI / 2), { col: 'dim', w: 1.6, dash: [6, 6], at: 8 }), T(V.X(0) - 10, V.Y(PI / 2), '$\\frac\\pi2$', { al: 'r', px: 20, at: 8.4 })] },
        { k: 'q', q: 'What do we call $\\displaystyle\\int_1^\\infty\\frac{\\sin x}x\\,dx$, which converges although $\\displaystyle\\int_1^\\infty\\frac{|\\sin x|}x\\,dx$ does not?', qn: 'This integral converges, but with every dip turned up it does not. What is that called?',
          o: ['Absolutely convergent', 'Conditionally convergent', 'Divergent'], c: 1, a: 'Conditionally convergent',
          w: ['It converges only on condition that the signs cancel', 'Absolutely convergent means the version with $|f|$ converges too', 'If $|f|$ converges, so does $f$. The other way round can fail'],
          an: 'Conditionally convergent: it depends on the cancelling. Absolutely convergent is the stronger one, where even the sizes add up to something finite.' },
        { k: 'tip', more: true, h: 'Factorials from an area', p: '$\\Gamma(s) = \\displaystyle\\int_0^\\infty x^{s-1}e^{-x}\\,dx$ converges for every $s>0$. By parts, $\\Gamma(s+1) = s\\,\\Gamma(s)$, so $\\Gamma(n+1) = n!$, and $\\Gamma(\\tfrac12) = \\sqrt\\pi$.',
          n: "Going further. Put a power in front of e to the minus x. Near zero you need s above zero, and far out the exponential always wins. By parts, each area is s times the one before. So they're the factorials: one, one, two, six, twenty four. But s needn't be whole. That's how the factorial of minus a half comes out as root pi." },
      ] },

      { t: 'The horn', sub: 'Fill it, but never paint it', s: [
        { k: 'draw', h: "Gabriel's horn",
          n: "Last one. Spin one over x about the axis. You get an endless trumpet: Gabriel's horn. Slice it into discs. Each has radius one over x, so its face is pi over x squared. Power two. The volume is finite: exactly pi. Now the skin. A thin band has area at least two pi over x, times its width. Power one. Infinite. So you can fill it with paint, but never paint it? You could, if the coat got thinner for ever. Real paint has molecules.",
          items: [ln(90, hy, 900, hy, { col: 'dim', w: 1.6, dash: [8, 6], at: 1 }), { t: 'path', pts: horn(1), col: 'gold', w: 3.2, at: 1 }, { t: 'path', pts: horn(-1), col: 'gold', w: 3.2, at: 1.6 }, { t: 'art', x: hx(1), y: hy, at: 2, paths: [{ d: ell(HR, 0, 2 * PI), col: 'gold', w: 3 }] }, ...[1.5, 2.2, 3.3, 5, 8].map((x, i) => ({ t: 'art', x: r1(hx(x)), y: hy, at: 2 + i * .15, paths: [{ d: ell(HR / x, -PI / 2, PI / 2), col: 'dim', w: 1.6 }] })), T(hx(2.1), 150, '$y = \\dfrac1x$, spun', { col: 'gold', px: 21, at: 1 }),
            { t: 'art', x: `${hx(0)}+62*${hs}`, y: hy, s: `1/${hs}`, at: 3, until: 7, paths: [{ d: ell(HR, 0, 2 * PI), col: 'lime', fill: 'rgba(228,238,178,.4)' }] }, T(505, 180, 'a disc: $\\dfrac\\pi{x^2}\\,dx$', { col: 'lime', px: 21, at: 4 }), T(120, 490, 'volume $=\\displaystyle\\int_1^\\infty\\frac\\pi{x^2}\\,dx = \\pi$', { col: 'lime', px: 22, at: 6 }),
            { t: 'art', x: `${hx(0)}+62*${hs}`, y: hy, s: `1/${hs}`, at: 7, paths: [{ d: ell(HR, 0, 2 * PI), col: 'rose', w: 8 }] }, T(706, 180, 'a band: $\\ge\\dfrac{2\\pi}x\\,dx$', { col: 'rose', px: 21, at: 8 }), T(520, 490, 'skin $\\ge\\displaystyle\\int_1^\\infty\\frac{2\\pi}x\\,dx = \\infty$', { col: 'rose', px: 22, at: 10 })] },
        { k: 'tip', h: 'What the marker looks for', p: 'Name every bad point and split there. Write each limit, with its arrow. Say which power you compare with, and why it works. End on the word converges or diverges.',
          n: 'For the exam: name every bad point, and split there. Write each limit, with its arrow. Say which power you compare with. And end on the word: converges, or diverges. That word has a mark of its own.' },
        { k: 'xq', ctx: 'Three separate integrals. Each answer needs its reasons.', ctxn: 'Here is an exam question with three separate integrals. Each answer needs its reasons.',
          parts: [
            { q: 'Show that $\\displaystyle\\int_2^\\infty\\frac{dx}{x(\\ln x)^2}$ converges, and find its value.', qn: 'Part a. Show that one over x times log x squared has a finite integral from two to infinity, and find it.', m: 3, a: ['M1 $u = \\ln x$: $\\displaystyle\\int_2^t = \\int_{\\ln2}^{\\ln t}\\frac{du}{u^2}$', 'A1 $= \\dfrac1{\\ln2}-\\dfrac1{\\ln t}$', 'A1 $\\to\\dfrac1{\\ln2} = 1.44$ as $t\\to\\infty$: converges'], w: 'Without the square it is $\\ln(\\ln t)$, which diverges.',
              an: 'Let u be log x. It becomes one over u squared, and the limit is one over log two, about one point four four. Without the square you get the log of a log, which diverges, unbelievably slowly.' },
            { q: 'Show by comparison that $\\displaystyle\\int_2^\\infty\\frac{dx}{\\ln x}$ diverges.', qn: 'Part b. Show by comparison that one over log x diverges, from two to infinity.', m: 2, a: ['M1 $0<\\ln x<x$, so $\\dfrac1{\\ln x}>\\dfrac1x$', 'A1 $\\displaystyle\\int_2^\\infty\\frac{dx}x$ diverges, so this does too'], an: 'Log x is smaller than x, so one over log x is bigger than one over x. Bigger than infinite is infinite.' },
            { q: 'A student writes $\\displaystyle\\int_0^3\\frac{dx}{(x-1)^2} = \\Bigl[-\\frac1{x-1}\\Bigr]_0^3 = -\\frac32$. Explain the mistake, and decide whether the integral converges.', qn: 'Part c. A student gets minus three halves for one over x minus one squared, from zero to three. Explain the mistake, and decide if the integral converges.', m: 3, a: ['B1 the integrand is unbounded at $x = 1$, inside $[0,3]$', 'M1 split: $\\displaystyle\\int_0^t\\frac{dx}{(x-1)^2} = \\frac1{1-t}-1$', 'A1 $\\to\\infty$ as $t\\to1^-$: diverges'], an: 'It blows up at one, inside the interval, so you have to split there. The left piece alone is one over one minus t, minus one, and that runs off to infinity. So it diverges. And a negative answer for a positive curve was the clue.' } ] },
        { k: 'sum', p: ['To infinity: stop at $t$, integrate, take the limit', 'Tail $\\displaystyle\\int_1^\\infty\\frac{dx}{x^p}$: $p>1$. Spike $\\displaystyle\\int_0^1\\frac{dx}{x^p}$: $p<1$', 'Split at every bad point; each piece must settle by itself', 'Smaller than finite is finite, bigger than infinite is infinite', 'Ratio $\\to L$ with $0<L<\\infty$: same fate. Changing sign: try $|f|$ first'],
          n: "So, back to that walk. One over x is the line between finite and infinite. A tail has to fall faster than that. A spike has to rise slower. Find every bad point, split there, and compare with a power. Nine times out of ten you'll know the answer before you've integrated anything." },
      ] },
    ],
  });
})();
