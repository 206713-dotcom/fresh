// Calculus 1, topic 6: Integration basics and applications. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the curve gold, the first area blue, its turned or moved copy rose, the answer lime, slopes and points violet.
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
  const LAP = '(t-10*floor(t/10))/10';
  const poly = (B, f, a, b, o) => Object.assign({ t: 'path', pts: [[B.X(a), B.Y(0)], ...list(33, i => { const x = a + (b - a) * i / 32; return [B.X(x), B.Y(f(x))]; }), [B.X(b), B.Y(0)]].map(p => p.map(r1)), close: true, w: 1.6 }, o);
  // a strip standing on y0 that changes from [x, width, height] to another over d seconds
  const mv = (a, b, d) => Math.abs(a - b) < .05 ? r1(a) : `${r1(a)}+${r4(b - a)}*${go(d)}`;
  const morph = (y0, p, q, d, o) => { const L = { t: 'arrow', w: 2.2, hs: .1, dur: .2 }, xa = mv(p[0], q[0], d), xb = mv(p[0] + p[1], q[0] + q[1], d), y = mv(y0 - p[2], y0 - q[2], d);
    return [Object.assign({ x1: xa, x2: xa, y1: y0, y2: y }, L, o), Object.assign({ x1: xb, x2: xb, y1: y0, y2: y }, L, o), Object.assign({ x1: xa, x2: xb, y1: y, y2: y }, L, o)]; };

  // 1. root x over (root x plus root (4 - x)): the area below fits the gap above after half a turn
  const H = box(90, 222, 400, 190, [0, 4], [0, 1]), fh = x => Math.sqrt(x) / (Math.sqrt(x) + Math.sqrt(4 - x)), hs = 'sqrt(x)/(sqrt(x)+sqrt(4-x))';
  const hp = 'M' + [[0, 0], ...list(61, i => { const x = 2 - 2 * Math.cos(PI * i / 60); return [x, fh(x)]; }), [4, 0]].map(([x, y]) => `${r1((x - 2) * H.sx)} ${r1((.5 - y) * H.sy)}`).join('L') + 'Z';
  // 2. 2x e^(-x²/2) on [0, 2] stretched into e^(-u/2) on [0, 4]: the same pixels to a unit on both, so areas are the same on the board
  const P = box(80, 150, 210, 310, [0, 2], [0, 1.3]), U = box(440, 150, 420, 310, [0, 4], [0, 1.3]), h2 = u => Math.exp(-u / 2);
  const st = i => { const a = i / 4, b = (i + 1) / 4, du = b * b - a * a, v = h2((a * a + b * b) / 2); return { p: [P.X(a), P.sx / 4, v * du * 4 * P.sy], q: [U.X(a * a), du * U.sx, v * U.sy], v, a, b }; };
  const S2 = list(8, st), fillS = (s, k, o) => ({ t: 'rect', x: r1(s[k][0]), y: r1(P.Y(0) - s[k][2]), w: r1(s[k][1]), h: r1(s[k][2]), lw: 1.6, ...o });
  // 3. an even curve, an odd curve
  const Ev = box(60, 162, 380, 245, [-2.7, 2.7], [-1.25, 1.25]), Od = box(520, 162, 380, 245, [-2.7, 2.7], [-1.25, 1.25]), od = x => Math.sin(1.2083 * x), ev = x => Math.exp(-x * x / 2);
  const odp = 'M0 0L' + list(41, i => { const x = -2.6 * i / 40; return `${r1(x * Od.sx)} ${r1(-od(x) * Od.sy)}`; }).join('L') + 'Z';
  // 4. a wave that repeats every 3
  const W = box(90, 130, 780, 300, [0, 7.8], [0, 2.7]), w4 = x => 1.25 + .8 * Math.sin(2 * PI * x / 3) + .35 * Math.cos(4 * PI * x / 3), ws = '1.25+0.8*sin(2.0943951*x)+0.35*cos(4.1887902*x)';
  const wp = 'M0 0L' + list(25, i => { const x = i / 24; return `${r1(x * W.sx)} ${r1(-w4(x) * W.sy)}`; }).join('L') + `L${r1(W.sx)} 0Z`;
  // 5. one over t, from 1 to 2, then 2 to 4, then 4 to 8
  const L = box(90, 125, 780, 340, [0, 8.6], [0, 1.12]), inv = x => 1 / x;
  const lg = (k, i) => { const a = 1 + i / 5, b = 1 + (i + 1) / 5, v = 2 / (a + b); return [L.X(a * k), (b - a) * k * L.sx, v / k * L.sy]; };
  // 6. a torch one unit from a wall
  const O = [150, 490], R = 330, wx = x => O[0] + R * x, WY = O[1] - R, bx = `${O[0]}+${R}*(1.05-1.05*cos(0.5*t))`;
  const arc = (a, b, r) => list(13, i => { const q = a + (b - a) * i / 12; return [r1(O[0] + r * Math.sin(q)), r1(O[1] - r * Math.cos(q))]; });
  // 7. two curves, the region half under the axis
  const C = box(110, 120, 470, 375, [-.4, 3.6], [-3.7, 1.6]), ct = x => 4 * x - x * x - 3, cb = x => x - 3, xs = '(1.5-1.5*cos(0.5*t))', cX = `${r1(C.X(0))}+${r4(C.sx)}*${xs}`, cT = `${r1(C.Y(0))}-${r4(C.sy)}*(4*${xs}-${xs}^2-3)`, cB = `${r1(C.Y(0))}-${r4(C.sy)}*(${xs}-3)`;
  // 8. a parabola on its side and a line
  const D = box(80, 120, 560, 370, [-.6, 9.8], [-1.7, 3.5]), ys = '(1-2*cos(0.5*t))', dY = `${r1(D.Y(0))}-${r4(D.sy)}*${ys}`, dL = `${r1(D.X(0))}+${r4(D.sx)}*${ys}^2`, dR = `${r1(D.X(0))}+${r4(D.sx)}*(2*${ys}+3)`;
  const dreg = [...list(33, i => { const y = -1 + 4 * i / 32; return [D.X(y * y), D.Y(y)]; })];
  // 9. a hill of water levelling off
  const A = box(120, 120, 560, 340, [0, 4], [0, 4.5]), N9 = 20, f9 = x => x * (4 - x), cw = 560 / N9, rad = (cw - 3) / 2, m9 = list(N9, i => f9((i + .5) * 4 / N9)).reduce((a, b) => a + b) / N9;
  const col9 = (v, y2, o) => (_, i) => ({ t: 'arrow', x1: r1(A.X(0) + cw * (i + .5)), x2: r1(A.X(0) + cw * (i + .5)), y1: r1(A.Y(0) - rad - 1), y2: y2(i), col: 'rgba(140,200,255,.55)', w: cw - 3, hs: .1, ...o });
  // 10. a drone: climb rate 6 - 2t, height 2 + 6t - t²
  const V = box(100, 125, 440, 350, [0, 5.3], [-4.8, 6.8]), dh = h => 480 - 30 * h, TT = `(5*${LAP})`;
  // figures beside the examples
  const G = box(630, 160, 270, 250, [0, 12.6], [0, 29]);

  BVL.add('calc1-t6', {
    title: 'Integration basics and applications',
    intro: 'How to do an integral you cannot look up, and what to do with it: stretch the strips (substitution), turn the area over (symmetry), spot the logs and the angles, then slice a region, level off a curve and add up a rate.',
    chapters: [
      { t: 'Half a turn', sub: 'An integral you can do by looking', s: [
        { k: 'draw', h: 'An ugly integral',
          n: "Here's an ugly one. Root x, over root x plus root four minus x, from zero to four. You could hunt for an antiderivative. Bring sandwiches. Or look at the picture. Take a copy of the area, and give it half a turn. It drops into the gap above the curve, exactly. Two equal pieces fill a box four long and one high. So the area is two.",
          items: [H.g([{ f: hs, a: 0, b: 4, col: 'gold' }], { at: 1 }), T(H.X(4) + 22, H.Y(0), '$x$', { col: 'dim', at: 1 }), ...H.xt([[0, '$0$'], [4, '$4$']], { at: 1 }), ...H.yt([[1, '$1$']], { at: 1 }),
            T(580, 200, '$\\displaystyle\\int_0^4\\frac{\\sqrt x}{\\sqrt x+\\sqrt{4-x}}\\,dx$', { px: 25, at: 1 }),
            { t: 'art', x: H.X(2), y: H.Y(.5), at: 4, paths: [{ d: hp, fill: BLUE, col: 'blue' }] }, { t: 'art', x: H.X(2), y: H.Y(.5), rot: `180*${go(4)}`, at: 5, dur: .4, paths: [{ d: hp, fill: ROSE, col: 'rose' }] },
            { t: 'line', x1: H.X(0), y1: H.Y(1), x2: H.X(4), y2: H.Y(1), col: 'dim', w: 1.6, dash: [6, 6], at: 1.5 }, T(580, 320, 'the box: $4\\times1 = 4$', { at: 7 }), T(580, 366, 'each piece: $2$', { col: 'lime', px: 24, at: 8 })] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Stretch an awkward integral into an easy one', 'Turn or slide an area instead of working it out', 'Tell a hidden log from a hidden angle', 'Find areas, averages, and how far something went'],
          n: "Why does half a turn work, and when? That's one idea, and it runs through the whole topic: change the variable, keep the area." },
      ] },

      { t: 'Stretch the strips', sub: 'Substitution', s: [
        { k: 'draw', h: 'Same strips, new shape',
          n: "Left: two x, times e to the minus half x squared. Cut it into strips. Now let u be x squared, and watch this strip. When x moves a little, u moves two x times as far. So on a u axis the strip is two x times wider. Make it two x times shorter, and its area hasn't changed. Do that to all of them. They close up under a far simpler curve: e to the minus half u.",
          items: [P.g([{ f: '2*x*exp(-x^2/2)', col: 'gold' }], { at: 0 }), T(P.X(2) + 24, P.Y(0), '$x$', { col: 'dim', at: 0 }), ...P.xt([[1, '$1$'], [2, '$2$']], { at: 0 }), T(110, 124, '$y = 2x\\,e^{-x^2/2}$', { col: 'gold', at: 0 }),
            ...S2.map((s, i) => fillS(s, 'p', { col: i === 3 ? 'rose' : 'blue', fill: i === 3 ? ROSE : BLUE, dur: .4, at: 1 + i * .08 })),
            U.g([], { at: 2 }), T(U.X(4) + 24, U.Y(0), '$u$', { col: 'dim', at: 2 }), ...U.xt([[1, '$1$'], [2, '$2$'], [3, '$3$'], [4, '$4$']], { at: 2 }), T(U.X(4), 180, '$u = x^2$', { al: 'r', px: 22, at: 2 }),
            T(U.X(4), 222, 'width $\\times\\,2x$, height $\\div\\,2x$', { al: 'r', col: 'rose', at: 4 }),
            ...morph(P.Y(0), S2[3].p, S2[3].q, 3, { col: 'rose', at: 4 }), ...S2.filter((_, i) => i !== 3).flatMap(s => morph(P.Y(0), s.p, s.q, 2.6, { col: 'blue', at: 6 })),
            ...S2.map((s, i) => fillS(s, 'q', { col: i === 3 ? 'rose' : 'blue', fill: i === 3 ? ROSE : BLUE, dur: .6, at: 7 })), U.g([{ f: 'exp(-x/2)', col: 'gold' }], { at: 7.2, acol: 'rgba(0,0,0,0)' }), T(U.X(1.9), U.Y(.56), '$y = e^{-u/2}$', { col: 'gold', at: 7.2 })] },
        { k: 'eq', h: 'The substitution rule',
          lines: ["\\int_a^b f\\bigl(g(x)\\bigr)\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)}f(u)\\,du", 'u = x^2,\\quad du = 2x\\,dx,\\quad x = 0\\to u = 0,\\quad x = 2\\to u = 4', '\\int_0^2 2x\\,e^{-x^2/2}\\,dx = \\int_0^4e^{-u/2}\\,du = 2\\bigl(1-e^{-2}\\bigr) = 1.73'], box: 0,
          note: "$g'$ continuous on $[a,b]$; $f$ continuous wherever $g$ goes.",
          n: "In symbols: u is g of x, and d u is g dashed times d x. It's the chain rule, run backwards. The ends change too. When x is two, u is four. Then finish in u, and never go back to x. One point seven three." },
        { k: 'tip', warn: true, h: 'Old ends on a new letter', wrong: '$\\displaystyle\\int_0^22x\\,e^{-x^2/2}\\,dx = \\int_0^2e^{-u/2}\\,du$', p: 'The $0$ and $2$ were values of $x$. In $u$ the ends are $0$ and $4$: change them in the same line as $du$.', strikeAt: 1,
          n: 'The classic slip is to change the letter and keep the old ends. Zero to two was for x. On the u axis it stops you halfway along.' },
        { k: 'calc', h: 'An x left over', q: 'Evaluate $\\displaystyle\\int_0^4x\\sqrt{2x+1}\\,dx$.', qn: 'Integrate x times the square root of two x plus one, from zero to four.',
          steps: [
            { s: '$u = 2x+1,\\quad dx = \\frac12du$', why: 'the inside of the root', n: "Call the inside u. Then d x is half of d u. But there's an x left over, and it isn't the slope of anything here." },
            { s: '$x = \\frac12(u-1)$; $\\ x = 0\\to u = 1$, $\\ x = 4\\to u = 9$', why: 'turn the leftover $x$ into $u$ too', n: 'So swap it as well: x is half of u minus one. The ends become one and nine.' },
            { s: '$\\frac14\\displaystyle\\int_1^9(u-1)u^{1/2}\\,du = \\frac14\\int_1^9\\bigl(u^{3/2}-u^{1/2}\\bigr)du$', why: 'now it multiplies out', n: 'The two halves make a quarter. And now the root sits on a single letter, so you can multiply out.' },
            { s: '$\\frac14\\Bigl[\\frac25u^{5/2}-\\frac23u^{3/2}\\Bigr]_1^9 = \\frac14\\Bigl(\\frac{484}5-\\frac{52}3\\Bigr) = \\frac{298}{15}$', why: '$9^{5/2} = 243$, $9^{3/2} = 27$', n: 'Nine to the five halves is two hundred and forty three. It comes to two hundred and ninety eight fifteenths, just under twenty.' } ] },
        { k: 'q', q: 'Put $u = 3-x^2$ into $\\displaystyle\\int_0^1x(3-x^2)^4\\,dx$. What do you get?', qn: 'Put u equal to three minus x squared into this integral, from zero to one. What do you get?',
          o: ['$-\\frac12\\displaystyle\\int_2^3u^4\\,du$', '$\\frac12\\displaystyle\\int_2^3u^4\\,du$', '$\\frac12\\displaystyle\\int_0^1u^4\\,du$', '$\\displaystyle\\int_2^3u^4\\,du$'], c: 1, a: '$\\frac12\\displaystyle\\int_2^3u^4\\,du$',
          w: ['$x\\,dx = -\\frac12du$, and the ends go from $3$ down to $2$', 'Swapping the ends uses up the minus: $-\\frac12\\int_3^2 = +\\frac12\\int_2^3$', 'A gives a negative area for a positive curve; C keeps the old ends; D loses the $\\frac12$'],
          an: "The second. Here x d x is minus a half d u, and the ends run from three down to two. Put the ends in order, and the minus is used up. The first answer swaps the ends but keeps the minus, so a positive curve gets a negative area." },
      ] },

      { t: "Areas you needn't work out", sub: 'Turn it, fold it, slide it', s: [
        { k: 'draw', h: 'Even and odd',
          n: "Now pick a really simple u: minus x. That's a flip. An even curve is its own mirror image, so from minus a to a you work out half, and double it. An odd curve is different. Give its left side half a turn, and it lands right on its right side. Same area, opposite sign. So the integral is zero, however horrible the formula.",
          items: [Ev.g([{ f: 'exp(-x^2/2)', a: -2.6, b: 2.6, col: 'gold' }], { at: 2 }), T(250, 118, 'even: $f(-x) = f(x)$', { al: 'c', at: 2 }), poly(Ev, ev, 0, 2.6, { col: 'lime', fill: LIME, at: 2.5 }), poly(Ev, ev, -2.6, 0, { col: 'lime', fill: LIME, at: 2.8 }), ...Ev.xt([[-2.6, '$-a$'], [2.6, '$a$']], { at: 2 }), T(250, 440, '$\\displaystyle\\int_{-a}^af = 2\\int_0^af$', { al: 'c', px: 21, at: 2.9 }),
            Od.g([{ f: 'sin(1.2083*x)', a: -2.6, b: 2.6, col: 'gold' }], { at: 3 }), T(710, 118, 'odd: $f(-x) = -f(x)$', { al: 'c', at: 3 }), poly(Od, od, 0, 2.6, { col: 'lime', fill: LIME, at: 3 }), ...Od.xt([[2.6, '$a$']], { at: 3 }), T(Od.X(-2.6), Od.Y(0) - 20, '$-a$', { al: 'c', px: 18, col: 'dim', at: 3 }), poly(Od, od, -2.6, 0, { col: 'rose', fill: ROSE, at: 3, until: 4 }),
            { t: 'art', x: Od.X(0), y: Od.Y(0), rot: `180*${go(3)}`, at: 4, dur: .3, paths: [{ d: odp, col: 'rose', fill: ROSE }] }, T(710, 440, '$\\displaystyle\\int_{-a}^af = 0$', { al: 'c', px: 21, at: 6 }), T(480, 505, 'only if $f$ is continuous all the way from $-a$ to $a$', { al: 'c', px: 18, col: 'dim', at: 6.4 })] },
        { k: 'eq', h: 'The ugly integral, done properly',
          lines: ['I = \\int_0^4\\frac{\\sqrt x}{\\sqrt x+\\sqrt{4-x}}\\,dx', 'u = 4-x:\\quad I = \\int_0^4\\frac{\\sqrt{4-x}}{\\sqrt{4-x}+\\sqrt x}\\,dx', '2I = \\int_0^41\\,dx = 4,\\qquad I = 2'], box: 2, at: [0, 1, 3],
          note: 'In general $\\int_a^bf(x)\\,dx = \\int_a^bf(a+b-x)\\,dx$.',
          n: "And here's our half turn. Let u be four minus x, which swaps the two ends. The roots swap places, and nothing else changes. Add the two versions. The top is now the same as the bottom, so you're integrating one. Two I is four, so I is two. No antiderivative was needed." },
        { k: 'draw', h: 'Slide the window',
          n: "One more free move. This curve repeats every three units. Measure its area over one full repeat. Now start the window later, by one. You lose the piece on the left. But the piece you gain on the right is the same piece, three along. So every full window holds the same area, wherever it starts. Need zero to thirty? That's ten windows.",
          items: [W.g([{ f: ws, col: 'gold' }], { at: 0 }), T(W.X(7.8) + 22, W.Y(0), '$x$', { col: 'dim', at: 0 }), ...W.xt([[0, '$0$'], [1, '$1$'], [3, '$3$'], [4, '$4$'], [6, '$6$']], { at: 1 }), poly(W, w4, 1, 3, { col: 'blue', fill: BLUE, at: 2 }), poly(W, w4, 0, 1, { col: 'blue', fill: BLUE, at: 2, until: 4 }),
            { t: 'arrow', x1: `${W.X(0)}+${r1(W.sx)}*${go(2)}`, x2: `${W.X(3)}+${r1(W.sx)}*${go(2)}`, y1: 484, y2: 484, col: 'violet', w: 7, hs: .1, at: 3 }, T(W.X(4) + 24, 484, 'a window $3$ wide', { col: 'violet', at: 3.6 }),
            poly(W, w4, 0, 1, { col: 'rose', dash: [6, 5], at: 4 }), { t: 'art', x: `${W.X(0)}+${r1(3 * W.sx)}*${go(3)}`, y: W.Y(0), at: 5, dur: .3, paths: [{ d: wp, col: 'rose', fill: ROSE }] }] },
        { k: 'q', q: 'What is $\\displaystyle\\int_{-2}^2\\bigl(x^3\\sqrt{1+\\cos x}+3x^2-1\\bigr)dx$?', qn: 'From minus two to two: x cubed times the root of one plus cosine x, then plus three x squared, minus one. What is the integral?',
          o: ['$0$', '$6$', '$12$', "It can't be done by hand"], c: 2, a: '$12$',
          w: ['$x^3$ is odd and $\\sqrt{1+\\cos x}$ is even: the product is odd, so it gives $0$', '$3x^2-1$ is even: $2\\bigl[x^3-x\\bigr]_0^2 = 2(8-2) = 12$', 'A throws away the even part too; B forgets to double'],
          an: "Twelve. The scary term is odd times even, which is odd, so it vanishes. What's left is even: work out zero to two, which is six, and double it. Stopping at six is the usual mistake." },
      ] },

      { t: 'The power that fails', sub: 'One over x, and every log', s: [
        { k: 'draw', h: 'Doubling adds the same area',
          n: "The power rule says add one to the power, and divide by it. For one over x that means dividing by zero. So what is the area? Take the piece from one to two. Stretch it to twice as wide, and half as high. It fits under the curve again, from two to four. Same area. Again: four to eight. Every doubling adds the same amount. Something that turns multiplying into adding is a logarithm.",
          items: [L.g([{ f: '1/x', a: .9, b: 8.5, col: 'gold' }], { at: 1 }), ...L.xt([[1, '$1$'], [2, '$2$'], [4, '$4$'], [8, '$8$']], { at: 1 }), ...L.yt([[1, '$1$']], { at: 1 }), T(L.X(8.6) + 22, L.Y(0), '$x$', { col: 'dim', at: 1 }), T(L.X(1.35), L.Y(.95), '$y = \\dfrac1x$', { col: 'gold', px: 21, at: 1 }),
            poly(L, inv, 1, 2, { col: 'blue', fill: BLUE, at: 3 }), T(L.X(1.5), L.Y(.3), '$\\ln2$', { al: 'c', at: 9 }),
            ...list(5, i => morph(L.Y(0), lg(1, i), lg(2, i), 2.6, { col: 'rose', at: 4, until: 6 })).flat(), poly(L, inv, 2, 4, { col: 'rose', fill: ROSE, at: 5.5 }), T(L.X(3), L.Y(.15), '$\\ln2$', { al: 'c', at: 9 }),
            ...list(5, i => morph(L.Y(0), lg(2, i), lg(4, i), 2, { col: 'lime', at: 7, until: 8.3 })).flat(), poly(L, inv, 4, 8, { col: 'lime', fill: LIME, at: 8 }), T(L.X(6), L.Y(.08), '$\\ln2$', { al: 'c', at: 9 }),
            T(870, 190, '$\\displaystyle\\int_1^x\\frac{dt}t = \\ln x$', { al: 'r', px: 24, col: 'gold2', at: 9 })] },
        { k: 'eq', h: 'Top is the slope of the bottom',
          lines: ["\\int\\frac{g'(x)}{g(x)}\\,dx = \\ln|g(x)|+C", '\\int\\tan x\\,dx = \\int\\frac{\\sin x}{\\cos x}\\,dx = -\\ln|\\cos x|+C', '\\int\\sec x\\,dx = \\ln|\\sec x+\\tan x|+C', '\\int a^x\\,dx = \\frac{a^x}{\\ln a}+C'], box: 0,
          note: 'For $\\sec x$: multiply top and bottom by $\\sec x+\\tan x$.',
          n: "Put that with substitution. Whenever the top is the slope of the bottom, the answer is the log of the bottom. Tan is sine over cosine, so it's minus the log of cosine. Sec needs a trick: multiply top and bottom by sec plus tan. And a to the x isn't a power of x. Divide by log a." },
        { k: 'q', q: 'What is $\\displaystyle\\int_{-6}^{-2}\\frac{dx}x$?', qn: 'Integrate one over x, from minus six to minus two.',
          o: ['$\\ln3$', '$-\\ln3$', '$\\ln4$', 'Undefined: no log of a negative'], c: 1, a: '$-\\ln3$',
          w: ['$\\bigl[\\ln|x|\\bigr]_{-6}^{-2} = \\ln2-\\ln6 = -\\ln3$', 'The curve is below the axis here, so a minus is right', 'D forgets the size bars; C takes the log of the length. Crossing $0$ is what is not allowed'],
          an: "Minus log three. The log of the size of x gives log two minus log six. And one over x is negative here, so a negative answer makes sense. The size bars deal with the negative numbers. What you can't do is cross zero." },
      ] },

      { t: 'Algebra that hides an angle', sub: 'Arctan and arcsin', s: [
        { k: 'draw', h: 'A torch and a wall',
          n: "Now one over one plus x squared. No log, no power. So stand one metre from a long wall, with a torch. Turn it, and the spot runs along the wall. Take a short bit of wall right in front of you. It fills a wide angle. Take the same bit further along. It's further away, and it's slanted. Each of those divides the angle by root one plus x squared. So the angle is d x over one plus x squared. Add them up, and you get the angle you turned.",
          items: [{ t: 'line', x1: 90, y1: WY, x2: 900, y2: WY, col: 'ink', w: 4, at: 2 }, { t: 'line', x1: O[0], y1: O[1], x2: O[0], y2: WY, col: 'dim', w: 1.8, dash: [6, 6], at: 2 }, T(O[0] - 14, 330, '$1$', { al: 'r', at: 2 }), { t: 'circle', x: O[0], y: O[1], r: 9, fill: 'gold', col: 'gold', at: 2 },
            { t: 'arrow', x1: O[0], y1: O[1], x2: bx, y2: WY, col: 'gold', w: 3, hs: .1, at: 3 }, { t: 'mover', x: bx, y: WY, col: 'gold', r: 8, at: 3 },
            { t: 'path', pts: [O, [wx(0), WY], [wx(.25), WY]], close: true, col: 'lime', fill: LIME, at: 4 }, { t: 'line', x1: wx(0), y1: WY, x2: wx(.25), y2: WY, col: 'lime', w: 8, at: 4 }, T(wx(.125), WY - 24, '$dx$', { al: 'c', col: 'lime', at: 4 }),
            { t: 'path', pts: [O, [wx(1.5), WY], [wx(1.75), WY]], close: true, col: 'rose', fill: ROSE, at: 6 }, { t: 'line', x1: wx(1.5), y1: WY, x2: wx(1.75), y2: WY, col: 'rose', w: 8, at: 6 }, T(wx(1.625), WY - 24, '$dx$', { al: 'c', col: 'rose', at: 6 }),
            { t: 'brace', x1: wx(0), y1: WY - 50, x2: wx(1.625), y2: WY - 50, at: 6 }, T(wx(.8), WY - 26, '$x$', { al: 'c', at: 6 }), T(wx(1.5) - 168, WY + 92, '$\\sqrt{1+x^2}$', { al: 'r', col: 'rose', at: 8 }),
            T(900, 370, '$d\\theta = \\dfrac{dx}{1+x^2}$', { al: 'r', px: 23, at: 9 }), T(900, 452, '$\\displaystyle\\int_0^x\\frac{dt}{1+t^2} = \\arctan x$', { al: 'r', px: 23, col: 'gold2', at: 10 })] },
        { k: 'tbl', h: 'One small change, another family', rows: [['integrand', 'what you notice', 'answer $(+\\,C)$'], ['$\\dfrac x{1+x^2}$', 'top is half the slope of the bottom', '$\\frac12\\ln(1+x^2)$'], ['$\\dfrac1{a^2+x^2}$', 'a number on top, a sum below', '$\\frac1a\\arctan\\frac xa$'], ['$\\dfrac1{\\sqrt{a^2-x^2}}$', 'a root of a difference', '$\\arcsin\\frac xa$'], ['$\\dfrac x{\\sqrt{1-x^2}}$', 'top is the slope inside, times a number', '$-\\sqrt{1-x^2}$']],
          n: "Look how touchy this is. Put an x on top, and the angle turns into a log. Take a root of a difference, and it's arcsine. Put an x on top of that, and it's just a root. So before you write anything, compare the top with the slope of the bottom. With a number a, arctan gets one over a in front. Arcsine doesn't." },
        { k: 'calc', h: 'A log and an angle in one', q: 'Evaluate $\\displaystyle\\int_3^7\\frac{2x-1}{x^2-6x+25}\\,dx$.', qn: 'Two x minus one, over x squared minus six x plus twenty five. Integrate it from three to seven.',
          steps: [
            { s: 'Slope of the bottom: $2x-6$. So $2x-1 = (2x-6)+5$', why: 'build the slope, then see what is left', n: 'The slope of the bottom is two x minus six. The top is two x minus one. Close, but not it. So write the top as the slope, plus five.' },
            { s: '$\\displaystyle\\int_3^7\\frac{2x-6}{x^2-6x+25}\\,dx = \\ln32-\\ln16 = \\ln2$', why: 'the bottom is $16$ at $x = 3$ and $32$ at $x = 7$', n: 'The first part is a log. The bottom is sixteen at three, and thirty two at seven. So log two.' },
            { s: '$x^2-6x+25 = (x-3)^2+4^2$', why: 'complete the square: a sum of squares hides an angle', n: 'For the five, complete the square. X minus three, squared, plus four squared. There is the angle.' },
            { s: '$5\\cdot\\frac14\\Bigl[\\arctan\\frac{x-3}4\\Bigr]_3^7 = \\frac54\\cdot\\frac\\pi4 = \\frac{5\\pi}{16}$', why: '$\\arctan1 = \\frac\\pi4$, $\\arctan0 = 0$', n: 'Here a is four, so a quarter goes in front. Arctan of one is a quarter of pi. That part is five pi over sixteen.' },
            { s: '$\\ln2+\\frac{5\\pi}{16} = 1.67$', why: 'check: $4\\times$ a height between $0.31$ and $0.46$', n: 'Altogether, one point six seven. A log and an angle, out of one fraction.' } ] },
        { k: 'q', q: '$\\displaystyle\\int\\frac{dx}{25+4x^2}$ is', qn: 'Integrate one over twenty five plus four x squared.',
          o: ['$\\frac15\\arctan\\frac{2x}5+C$', '$\\frac1{10}\\arctan\\frac{2x}5+C$', '$\\frac18\\ln(25+4x^2)+C$', '$\\arctan\\frac{2x}5+C$'], c: 1, a: '$\\frac1{10}\\arctan\\frac{2x}5+C$',
          w: ['$u = 2x$, $dx = \\frac12du$: $\\frac12\\displaystyle\\int\\frac{du}{25+u^2} = \\frac12\\cdot\\frac15\\arctan\\frac u5$', 'A forgets the $\\frac12$ from $dx$; D forgets both factors', 'C needs an $x$ on top'],
          an: "One tenth of arctan two x over five. Let u be two x. That gives a half, and the five gives a fifth. Most people lose the half. And it can't be a log, because there's no x on top." },
      ] },

      { t: 'Between two curves', sub: 'Slice, then add', s: [
        { k: 'draw', h: 'Only the gap matters',
          n: "Now let's use all this. How much area is between this parabola and this line? They meet at x equals zero and three. Slide a thin strip across. Its height is top minus bottom: three x minus x squared. Some of it is under the axis. Doesn't matter. Push the whole picture down, and the gap is the same. So the area is the integral of the gap. Four and a half.",
          items: [C.g([{ f: '4*x-x^2-3', col: 'gold' }, { f: 'x-3', col: 'blue' }], { at: 1 }), T(C.X(3.6) + 22, C.Y(0), '$x$', { col: 'dim', at: 1 }), ...C.xt([[3, '$3$']], { at: 2 }), T(C.X(0) - 10, C.Y(0) - 16, '$0$', { al: 'r', px: 18, col: 'dim', at: 2 }),
            { t: 'path', pts: [...list(33, i => [C.X(3 * i / 32), C.Y(ct(3 * i / 32))])], close: true, fill: LIME, col: 'rgba(0,0,0,0)', at: 1.6 },
            { t: 'arrow', x1: cX, x2: cX, y1: cB, y2: cT, col: 'rose', w: 9, hs: .1, at: 3 },
            T(630, 170, '$y = 4x-x^2-3$', { col: 'gold', px: 21, at: 1 }), T(630, 212, '$y = x-3$', { col: 'blue', px: 21, at: 1.3 }), T(630, 280, 'gap $= 3x-x^2$', { col: 'rose', px: 21, at: 4 }), T(630, 370, '$\\displaystyle\\int_0^3(3x-x^2)\\,dx = \\frac92$', { px: 21, col: 'gold2', at: 8 })] },
        { k: 'q', q: 'The curves $y = x^3$ and $y = 4x$ meet at $x = -2, 0, 2$. What is the total area between them?', qn: 'The curves x cubed and four x meet at minus two, zero and two. What is the total area between them?',
          o: ['$0$', '$4$', '$8$', '$16$'], c: 2, a: '$8$',
          w: ['They cross at $0$, so top and bottom swap: split there', '$2\\displaystyle\\int_0^2(4x-x^3)\\,dx = 2(8-4) = 8$', 'A never splits, and the two loops cancel; B counts one loop; D leaves out the $x^3$'],
          an: "Eight. They cross at zero, so the top and the bottom swap. Work out one loop, which is four, and double it. Go straight through without splitting, and you get zero. An area of zero between two different curves should worry you." },
        { k: 'draw', h: 'Turn the knife',
          n: "Here's an awkward one. The parabola is on its side: x equals y squared. Cut upright, and the bottom edge changes halfway: first the parabola, then the line. That's two integrals. So cut flat instead. Every flat strip starts on the parabola and stops on the line. Right minus left, and add up in y, from minus one to three. One integral. Thirty two thirds.",
          items: [D.g([], { at: 1 }), { t: 'path', pts: [...list(41, i => { const y = -1.65 + 4.78 * i / 40; return [D.X(y * y), D.Y(y)]; })].map(p => p.map(r1)), col: 'gold', w: 3.4, at: 1 }, { t: 'line', x1: D.X(-.4), y1: D.Y(-1.7), x2: D.X(9.8), y2: D.Y(3.4), col: 'blue', w: 3.4, at: 1.5 }, { t: 'path', pts: dreg.map(p => p.map(r1)), close: true, fill: LIME, col: 'rgba(0,0,0,0)', at: 1.8 },
            { t: 'line', x1: D.X(.5), y1: D.Y(-.707), x2: D.X(.5), y2: D.Y(.707), col: 'violet', w: 8, at: 2, until: 4 }, { t: 'line', x1: D.X(4), y1: D.Y(.5), x2: D.X(4), y2: D.Y(2), col: 'violet', w: 8, at: 2.6, until: 4 },
            { t: 'arrow', x1: dL, x2: dR, y1: dY, y2: dY, col: 'rose', w: 9, hs: .1, at: 4 }, T(D.X(1.9), D.Y(-1), '$y = -1$', { px: 18, col: 'dim', at: 6 }), T(D.X(9) - 10, D.Y(3) - 20, '$y = 3$', { al: 'r', px: 18, col: 'dim', at: 6 }), T(D.X(9.8) + 22, D.Y(0), '$x$', { col: 'dim', at: 1 }), T(D.X(0) - 16, 118, '$y$', { al: 'r', col: 'dim', at: 1 }),
            T(690, 168, '$x = y^2$', { col: 'gold', px: 21, at: 1 }), T(690, 210, '$x = 2y+3$', { col: 'blue', px: 21, at: 1.5 }), T(672, 308, '$\\displaystyle\\int_{-1}^3(2y+3-y^2)\\,dy$', { px: 21, at: 6 }), T(690, 424, '$= \\frac{32}3$', { px: 25, col: 'gold2', at: 8 })] },
        { k: 'tip', more: true, h: 'A cube and a sixth', p: 'A parabola with $\\pm x^2$ and a chord of width $w$ enclose $\\dfrac{w^3}6$. Here $\\dfrac{3^3}6 = \\dfrac92$ and $\\dfrac{4^3}6 = \\dfrac{32}3$.',
          n: "Going further. Both answers hide the same rule. Cut a plain parabola with a line, and the area is the width cubed, over six. Three cubed over six, four cubed over six. The slope of the line makes no difference. Archimedes knew a version of this, nearly two thousand years before calculus." },
      ] },

      { t: 'Level it, add it up', sub: 'Averages and rates', s: [
        { k: 'draw', h: 'The average height of a curve',
          n: "How do you average something with infinitely many values? Pretend the area is water. This hill is x times four minus x. Now let go, and it settles. The water hasn't changed, so the level, times the width, is still the integral. Divide by the width, and there's your average: eight thirds. And a curve with no jumps must cross that level somewhere. Here it does it twice.",
          items: [A.g([], { at: 2 }), T(A.X(4) + 22, A.Y(0), '$x$', { col: 'dim', at: 2 }), ...A.xt([[0, '$0$'], [4, '$4$']], { at: 2 }), ...A.yt([[4, '$4$']], { at: 2 }), ...list(N9, i => col9(0, j => r1(A.Y(f9((j + .5) * 4 / N9)) + rad), { at: 2, until: 3 })(0, i)), ...list(N9, i => col9(0, j => mv(A.Y(f9((j + .5) * 4 / N9)) + rad, A.Y(m9) + rad, 2.4), { at: 3, dur: .1 })(0, i)), A.g([{ f: 'x*(4-x)', col: 'gold' }], { at: 2, acol: 'rgba(0,0,0,0)' }),
            T(710, 190, '$f(x) = x(4-x)$', { col: 'gold', px: 21, at: 2 }), { t: 'line', x1: A.X(0), y1: A.Y(8 / 3), x2: A.X(4) + 16, y2: A.Y(8 / 3), col: 'lime', w: 2.6, dash: [8, 6], at: 4 }, T(A.X(4) + 26, A.Y(8 / 3), '$\\bar f = \\frac83$', { col: 'lime', px: 23, at: 5 }), T(710, 370, '$\\bar f = \\dfrac1{b-a}\\displaystyle\\int_a^bf$', { px: 22, col: 'gold2', at: 5 }),
            ...[2 - 2 / Math.sqrt(3), 2 + 2 / Math.sqrt(3)].map(x => ({ t: 'circle', x: r1(A.X(x)), y: r1(A.Y(8 / 3)), r: 8, fill: 'violet', col: 'violet', at: 7 }))] },
        { k: 'calc', h: 'A greenhouse', q: 'From $6$ a.m. to $6$ p.m. a greenhouse is at $T = 18+9\\sin\\dfrac{\\pi t}{12}$ °C, $t$ hours after $6$ a.m. Find its average temperature, and when it is at that temperature.',
          qn: 'A greenhouse has temperature eighteen plus nine sine of pi t over twelve, from six in the morning to six in the evening. Find the average temperature, and the times when it is exactly that warm.',
          fig: [G.g([{ f: '18+9*sin(0.26179939*x)', a: 0, b: 12, col: 'gold' }]), ...G.xt([[0, '$0$'], [6, '$6$'], [12, '$12$']]), ...G.yt([[18, '$18$'], [27, '$27$']]), T(G.X(12.6) + 20, G.Y(0), '$t$', { col: 'dim' }), T(G.X(0) + 14, 152, '$T$', { col: 'dim' }), { t: 'line', x1: G.X(0), y1: r1(G.Y(23.73)), x2: G.X(12), y2: r1(G.Y(23.73)), col: 'lime', w: 2.6, dash: [7, 6], step: 1 }, ...[2.636, 9.364].map(x => ({ t: 'circle', x: r1(G.X(x)), y: r1(G.Y(23.73)), r: 7, fill: 'violet', col: 'violet', step: 2 }))],
          steps: [
            { s: '$\\bar T = \\frac1{12}\\displaystyle\\int_0^{12}\\!\\Bigl(18+9\\sin\\frac{\\pi t}{12}\\Bigr)dt$', why: 'write the $\\frac1{12}$ first, or you will forget it', n: 'Write the one twelfth first. Forgetting it is the most popular way to lose a mark.' },
            { s: '$= 18+\\frac9{12}\\cdot\\frac{12}\\pi\\cdot2 = 18+\\frac{18}\\pi = 23.7$ °C', why: 'one arch: $\\int_0^\\pi\\sin u\\,du = 2$, stretched by $\\frac{12}\\pi$', n: 'The sine is one arch, of area two, stretched by twelve over pi. That gives twenty three point seven degrees. Averaging the two ends would have said eighteen.' },
            { s: '$\\sin\\frac{\\pi t}{12} = \\frac2\\pi$: $\\ t = 2.64$ or $9.36$ hours', why: 'about $8{:}38$ a.m. and $3{:}22$ p.m.', n: 'It is at that temperature when the sine is two over pi. That is about twenty to nine in the morning, and again at twenty past three.' } ] },
        { k: 'draw', h: 'Add up a rate, get a change',
          n: "Last use, and the biggest. A drone starts two metres up. Its climbing speed is six minus two t. Each thin strip is speed times time: a little bit of height. So the area up to now is how far it has climbed. It gains nine, and then it drops four. The change is five. But it flew thirteen metres. And the integral gives only the change, so add the two metres it started with.",
          items: [V.g([{ f: '6-2*x', a: 0, b: 5, col: 'gold' }], { at: 2 }), ...V.xt([[5, '$5$']], { at: 2, }).map(q => ({ ...q, y: r1(V.Y(0) - 18) })), T(V.X(3) + 6, V.Y(0) - 18, '$3$', { px: 18, col: 'dim', at: 2 }), ...V.yt([[6, '$6$'], [-4, '$-4$']], { at: 2 }), T(V.X(5.3) + 20, V.Y(0), '$t$', { col: 'dim', at: 2 }), T(V.X(0) + 16, 122, 'climbing speed', { px: 18, col: 'dim', at: 2 }),
            poly(V, x => 6 - 2 * x, 0, 3, { fill: LIME, col: 'lime', at: 5 }), poly(V, x => 6 - 2 * x, 3, 5, { fill: ROSE, col: 'rose', at: 5.6 }), T(V.X(.95), V.Y(1.7), '$+9$', { al: 'c', px: 24, col: 'lime', at: 5 }), T(V.X(4.45), V.Y(-1), '$-4$', { al: 'c', px: 22, col: 'rose', at: 5.6 }),
            { t: 'mover', x: `${r1(V.X(0))}+${r1(V.sx)}*${TT}`, y: `${r1(V.Y(0))}-${r4(V.sy)}*(6-2*${TT})`, r: 8, col: 'ink', at: 3 },
            { t: 'line', x1: 690, y1: dh(0), x2: 690, y2: dh(11.6), col: 'axis', w: 2, at: 1 }, { t: 'line', x1: 660, y1: dh(0), x2: 890, y2: dh(0), col: 'dim', w: 3, at: 1 }, ...[2, 7, 11].map(h => ({ t: 'line', x1: 690, y1: dh(h), x2: 870, y2: dh(h), col: 'dim', w: 1.2, dash: [4, 7], at: h === 2 ? 1 : 5 })), ...[2, 7, 11].map(h => T(678, dh(h), `$${h}$`, { al: 'r', px: 18, col: 'dim', at: h === 2 ? 1 : 5 })), T(682, 118, 'height, m', { al: 'r', px: 18, col: 'dim', at: 1 }),
            { t: 'art', x: 790, y: dh(2), at: 1, dur: .5, until: 2.95, paths: [{ d: 'M-17 -4H17V8H-17Z', fill: 'blue', col: 'blue' }, { d: 'M-17 -2L-34 -9M17 -2L34 -9M-50 -11H-18M18 -11H50M-10 8L-15 15M10 8L15 15', col: 'ink', w: 3 }] }, { t: 'art', x: 790, y: `${dh(2)}-30*(6*${TT}-${TT}^2)`, at: 3, dur: .1, paths: [{ d: 'M-17 -4H17V8H-17Z', fill: 'blue', col: 'blue' }, { d: 'M-17 -2L-34 -9M17 -2L34 -9M-50 -11H-18M18 -11H50M-10 8L-15 15M10 8L15 15', col: 'ink', w: 3 }] },
            T(480, 512, 'change $= 9-4 = 5$ m, distance flown $= 9+4 = 13$ m', { al: 'c', col: 'gold2', at: 6.5 })] },
        { k: 'tip', h: 'Which one did they ask for?', p: '"Displacement" or "change": integrate the rate. "Distance" or "total": find where the rate is $0$, and split there. "Position" or "amount": add the starting value.',
          n: 'Exam tip: underline the noun. Displacement is the plain integral. Distance means split where the velocity is zero. Position needs the starting value. And check the units: metres a second, times seconds, is metres.' },
        { k: 'xq', ctx: 'A robot moves along a straight track. At $t = 0$ it is $3\\,\\text{m}$ from its charger, and its velocity away from the charger is $v = 12t-3t^2\\ \\text{m s}^{-1}$ for $0\\le t\\le5$ seconds.',
          ctxn: 'A robot moves along a straight track. It starts three metres from its charger. Its velocity away from the charger is twelve t minus three t squared, for five seconds.',
          parts: [
            { q: 'Find its greatest distance from the charger.', qn: 'Find its greatest distance from the charger.', m: 3,
              a: ['M1 $v = 3t(4-t) = 0$ at $t = 4$, and $v$ goes from $+$ to $-$', 'M1 $s = 3+6t^2-t^3$', 'A1 $s(4) = 3+96-64 = 35\\,\\text{m}$'],
              an: 'It turns round when v is zero and changes sign, at four seconds. Integrate v, and keep the three: three, plus six t squared, minus t cubed. At four, that is thirty five metres.' },
            { q: 'Find the total distance it travels in the five seconds.', qn: 'Find the total distance it travels.', m: 3,
              a: ['M1 Splits at $t = 4$', 'A1 $32\\,\\text{m}$ out, $7\\,\\text{m}$ back', 'A1 $39\\,\\text{m}$'],
              w: '$\\int_0^5v\\,dt = 25\\,\\text{m}$ is the displacement: no marks for it alone.',
              an: 'Split at four. Thirty two metres out. At five seconds it is at twenty eight, so seven back. Thirty nine altogether. Twenty five is the displacement, not the distance.' },
            { q: 'Find its average velocity, and explain why it must have this velocity at some moment.', qn: 'Find its average velocity, and explain why it must have exactly this velocity at some moment.', m: 3,
              a: ['M1 $\\bar v = \\frac15\\displaystyle\\int_0^5v\\,dt$', 'A1 $5\\,\\text{m s}^{-1}$', 'B1 $v$ is continuous, so it takes its average value (mean value theorem for integrals)'],
              an: 'Twenty five over five: five metres a second. And v is continuous, so by the mean value theorem for integrals it takes its average value somewhere. The word continuous earns that mark.' } ] },
        { k: 'sum', p: ["$\\displaystyle\\int_a^bf(g(x))\\,g'(x)\\,dx = \\int_{g(a)}^{g(b)}f(u)\\,du$: change the ends too", 'Odd gives $0$, even doubles, and $x\\to a+b-x$ turns an area round', "$\\frac{g'}g$ gives a log; a number over a sum of squares gives an angle", 'Area: top minus bottom, or right minus left; split where they cross', 'Average $= \\frac1{b-a}\\displaystyle\\int_a^bf$; rate added up $=$ change'],
          n: "So: change the variable, and the strips stretch but keep their area. Flip it, and odd things vanish. Top is the slope of the bottom: a log. A number over a sum of squares: an angle. Then slice anything, multiply, and add. The lectures have the proofs, and two good extras: how unequal a country is, and why mains electricity is called two hundred and thirty volts." },
      ] },
    ],
  });
})();
