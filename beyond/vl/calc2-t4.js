// Calculus 2, topic 4: Differential equations. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the unknown y gold, its slope and the rule violet, levels it settles at green, losses and what goes wrong rose, time and the other side blue.
(function () {
  const BLUE = 'rgba(140,200,255,.30)', ROSE = 'rgba(246,165,138,.34)', GOLD = 'rgba(232,189,98,.30)', WATER = 'rgb(44,86,118)';
  const r1 = v => Math.round(v * 10) / 10, r4 = v => Math.round(v * 1e4) / 1e4;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x: r1(x), y: r1(y), s, px: 19 }, o);
  const list = (n, f) => Array.from({ length: n }, (_, i) => f(i));
  const box = (x, y, w, h, xr, yr) => {
    const X = v => x + (v - xr[0]) / (xr[1] - xr[0]) * w, Y = v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h;
    return { X, Y, sx: w / (xr[1] - xr[0]), sy: h / (yr[1] - yr[0]),
      g: (fns, o) => Object.assign({ t: 'graph', x, y, w, h, xr, yr, fns }, o),
      ex: e => `${r1(X(0))}+${r4(w / (xr[1] - xr[0]))}*(${e})`, ey: e => `${r1(Y(0))}-${r4(h / (yr[1] - yr[0]))}*(${e})`,
      xt: (L, o) => L.map(([v, s]) => T(X(v), Y(Math.max(0, yr[0])) + 22, s, Object.assign({ al: 'c', px: 18, col: 'dim' }, o))),
      yt: (L, o) => L.map(([v, s]) => T(X(Math.max(0, xr[0])) - 10, Y(v), s, Object.assign({ al: 'r', px: 18, col: 'dim' }, o))),
      bar: (a, b, v, o) => ({ t: 'rect', x: r1(X(a)), y: r1(Y(v)), w: r1(X(b) - X(a)), h: r1(Y(0) - Y(v)), lw: 1.4, ...o }) };
  };
  const go = d => `((abs(t/${d})-abs(t/${d}-1)+1)/2)`;            // 0 to 1 over d seconds, then stays at 1

  // 1. two lakes: a fish is 500 fish
  const FISH = 'M-17 0Q-3 -12 13 0Q-3 12 -17 0ZM-14 0L-26 -9L-26 9Z';
  const spot = [[-96, -34], [-30, -58], [52, -44], [112, -12], [-128, 8], [-58, -6], [14, -10], [70, 20], [-92, 42], [-24, 34], [36, 56], [100, 48], [-50, 66], [-4, 84], [-146, -22], [146, 18]];
  const fish = (cx, i, at, until, col) => ({ t: 'art', x: `${cx + spot[i][0]}+9*sin(${r4(.7 + .07 * i)}*t+${i})`, y: 285 + spot[i][1], flip: i % 2, at, until, dur: .5, paths: [{ d: FISH, fill: col, col }] });
  const pond = (cx, at) => ({ t: 'art', x: cx, y: 290, at, paths: [{ d: 'M-200 -6C-200 -96 -96 -128 8 -122C120 -118 206 -80 200 6C196 92 92 130 -14 124C-116 122 -200 84 -200 -6Z', fill: 'rgba(60,120,170,.34)', col: 'blue', w: 2.6 }] });

  // 2. the field of y' = t - y, and the point that follows it: y = 3e^-t + t - 1
  const A = box(110, 130, 740, 340, [0, 5], [-1, 4]);
  const dashes = (B, F, nx, ny, x0, x1, y0, y1, len) => { let d = ''; for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const u = x0 + (i + .5) * (x1 - x0) / nx, v = y0 + (j + .5) * (y1 - y0) / ny, m = F(u, v) * B.sy / B.sx, q = len / Math.hypot(1, m); d += `M${r1(B.X(u) - q)} ${r1(B.Y(v) + q * m)}L${r1(B.X(u) + q)} ${r1(B.Y(v) - q * m)}`; } return d; };
  const tau = `(4.8*${go(9)})`, yA = `(3*exp(-${tau})+${tau}-1)`, mA = `(1-3*exp(-${tau}))`, dxA = `(0.42/sqrt(1+0.35*${mA}^2))`;
  // 3. Euler's steps for y' = y
  const E = box(150, 130, 560, 362, [0, 2.08], [0, 7.7]);
  const euler = (h, o, at, gap) => { const n = Math.round(2 / h), P = []; let y = 1; for (let i = 0; i < n; i++) { const z = y * (1 + h); P.push({ t: 'line', x1: r1(E.X(i * h)), y1: r1(E.Y(y)), x2: r1(E.X((i + 1) * h)), y2: r1(E.Y(z)), w: 3.6, dur: .4, at: typeof at === 'function' ? at(i) : at + gap * i, ...o }); y = z; } return P; };
  // 4. y' = x y²: equal areas, strip for strip
  const S1 = box(70, 172, 240, 278, [0, 1.5], [0, 1.5]), S2 = box(420, 172, 480, 278, [0, 10], [0, 1.1]), N4 = 18, xs = i => Math.sqrt(.1 * i), ys = i => 1 / (1 - .05 * i);
  // 5. cooling towards a room at 20: gaps halve every 6 minutes
  const K = box(120, 134, 720, 358, [0, 24.5], [0, 100]), tc = `(24*${go(10)})`, cool = T0 => `20+${T0 - 20}*exp(-0.1155245*x)`, coolE = T0 => `20+${T0 - 20}*exp(-0.1155245*${tc})`;
  // 6. the hill of growth and the S (thousands of fish, years): k = 0.5, K = 10, from 0.5
  const H1 = box(80, 168, 370, 282, [0, 10.6], [0, 1.45]), H2 = box(560, 168, 330, 282, [0, 12.4], [0, 11]), ty = `(12*${go(11)})`, PL = `(10/(1+19*exp(-0.5*${ty})))`;
  const hill = '0.5*x*(1-x/10)';
  const F = box(110, 138, 740, 337, [0, 10.6], [0, 1.5]), sq = `(5*sqrt(1-${'(0.8+0.45*' + go(5) + ')'}/1.25))`, eA = `exp(-6*${go(5)})`, eB = `exp(-1.1787*${go(4)})`;
  // 7. hares and lynxes: x' = x(1-y), y' = 0.8 y(x-1), from (2.3, 1); one lap as a sum of waves, so the dots can follow it
  const LV = (() => {
    const f = ([x, y]) => [x * (1 - y), .8 * y * (x - 1)], h = .002, P = [[2.3, 1]]; let s = P[0], T0 = 0;
    for (let i = 1; i < 2e4; i++) { const a = f(s), b = f([s[0] + h / 2 * a[0], s[1] + h / 2 * a[1]]), c = f([s[0] + h / 2 * b[0], s[1] + h / 2 * b[1]]), d = f([s[0] + h * c[0], s[1] + h * c[1]]), o = s; s = s.map((v, j) => v + h / 6 * (a[j] + 2 * b[j] + 2 * c[j] + d[j])); P.push(s); if (i > 500 && o[1] < 1 && s[1] >= 1 && s[0] > 1) { T0 = i * h; break; } }
    const n = P.length - 1, wave = j => { const M = 9, c = []; for (let m = 0; m <= M; m++) { let u = 0, v = 0; for (let i = 0; i < n; i++) { const q = 2 * Math.PI * m * i / n; u += P[i][j] * Math.cos(q); v += P[i][j] * Math.sin(q); } c.push([u * (m ? 2 : 1) / n, v * 2 / n]); } return w => c.map(([u, v], m) => m ? `${r4(u)}*cos(${m}*${w})+${r4(v)}*sin(${m}*${w})` : r4(u)).join('+').replace(/\+-/g, '-'); };
    return { P, T0, x: wave(0), y: wave(1), loop: P.filter((_, i) => i % 40 === 0) };
  })();
  const O = box(90, 172, 350, 298, [0, 2.9], [0, 2.9]), W = box(540, 172, 350, 298, [0, 2], [0, 2.9]), lap = '(0.7*t)', two = '(t/8.9759791-2*floor(t/17.9519582))';
  const ser = (j, col, at) => ({ t: 'path', pts: list(161, i => { const u = i / 80, P = LV.P, k = Math.round((u % 1) * (P.length - 1)); return [r1(W.X(u)), r1(W.Y(P[k][j]))]; }), col, w: 3, at, dur: 3 });
  // 8. three springs with the same stiffness: too little drag, too much, just right (m = 1, k = 6.25; drag 1, 13, 5), pulled down 1 and let go
  const u8 = '(t-9*floor(t/9))', Q = box(540, 180, 350, 290, [0, 8.4], [-1, 1.15]), mu = 2.44949;
  const X8 = [v => `exp(-0.5*${v})*(cos(${mu}*${v})+0.2041241*sin(${mu}*${v}))`, v => `(12.5*exp(-0.5*${v})-0.5*exp(-12.5*${v}))/12`, v => `(1+2.5*${v})*exp(-2.5*${v})`];
  const spring = (x, i, col, at) => { const y = `(315+70*(${X8[i](u8)}))`, n = 9; return [...list(n, j => ({ t: 'line', x1: x + (j === 0 ? 0 : j % 2 ? 16 : -16), y1: `162+(${y}-184)*${r4(j / n)}`, x2: x + (j === n - 1 ? 0 : j % 2 ? -16 : 16), y2: `162+(${y}-184)*${r4((j + 1) / n)}`, col: 'lime', w: 2.6, at, dur: .3 })), { t: 'art', x, y, at, dur: .3, paths: [{ d: 'M-30 -22H30V22H-30Z', fill: col, col }] }]; };
  // figures beside the examples
  const C1 = box(620, 150, 280, 280, [0, 24], [0, 90]), C3 = box(620, 150, 280, 300, [0, 2.6], [-2.2, 6.6]);
  const tank = (x, y, w, h, full) => [{ t: 'path', pts: [[x, y], [x, y + h], [x + w, y + h], [x + w, y]], col: 'ink', w: 4 }];

  BVL.add('calc2-t4', {
    title: 'Differential equations',
    intro: 'Two lakes, one quota, and only one of them survives. How a rule for the slope, and a place to start, fix a whole future: slope fields, Euler’s steps, separating, the exponential in all its costumes, the logistic curve, integrating factors, hares and lynxes, and springs.',
    chapters: [
      { t: 'Two lakes, one quota', sub: 'A rule for the rate decides the future', s: [
        { k: 'draw', h: 'Same water, same quota',
          n: "Two lakes, and each one could hold ten thousand fish. One has two thousand five hundred in it today. The other has fifteen hundred. Every year, eight hundred are caught from each. Now wait. The first lake fills to eight thousand, and stays there. The second is empty in under four years. Nobody saw that coming, except one short equation.",
          items: [pond(245, 0), pond(715, 0), ...list(5, i => fish(245, i, 1, null, 'gold')), ...list(3, i => fish(715, i, 2, i === 0 ? 6.75 : i === 1 ? 6.45 : 6.1, 'gold')), ...list(11, i => fish(245, i + 5, 5 + .07 * i, null, 'gold')),
            T(245, 445, '$2500$ fish', { al: 'c', px: 23, at: 1, until: 5 }), T(715, 445, '$1500$ fish', { al: 'c', px: 23, at: 2, until: 6 }), T(480, 140, 'quota: $800$ a year from each', { al: 'c', col: 'rose', px: 21, at: 3 }),
            T(245, 445, '$8000$ fish, and steady', { al: 'c', px: 23, col: 'green', at: 5.5 }), T(715, 445, 'empty', { al: 'c', px: 23, col: 'rose', at: 6.8 }), T(480, 505, "$P' = 0.5P\\,(1-P/10\\,000)-800$", { al: 'c', px: 23, col: 'gold2', at: 7 })] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['See solutions before you have a formula, and step along them', 'Solve by separating, and by an integrating factor', 'Say where a solution settles, and why a lake can collapse', 'Handle two linked populations, and a spring with drag'],
          n: "By the end you'll explain those lakes in two sentences, and solve most of the equations a first course throws at you." },
      ] },

      { t: 'A slope at every point', sub: 'Fields, and Euler’s method', s: [
        { k: 'draw', h: "The field of $y' = t-y$",
          n: "Here's the whole idea. Nobody tells you y. They tell you its slope, at every point. Say the slope is t minus y. At nought, two, that's minus two: steeply down. Do that all over the board, and you get a field of dashes. Now drop a point in, and let it follow them. The curve it draws is a solution. Start somewhere else, and you get another. With a rule as smooth as this, two of them never cross.",
          items: [A.g([], { at: 0 }), T(A.X(5) + 24, A.Y(0), '$t$', { col: 'dim', at: 0 }), T(A.X(0) - 12, 134, '$y$', { col: 'dim', al: 'r', at: 0 }), ...A.yt([[2, '$2$']], { at: 4 }),
            { t: 'line', x1: A.X(0), y1: A.Y(2), x2: A.X(0) + 24, y2: A.Y(2) + 48 * A.sy / A.sx, col: 'violet', w: 5, at: 4 }, T(A.X(.32), A.Y(2.15), 'slope $0-2 = -2$', { col: 'violet', at: 4, until: 5 }),
            { t: 'art', x: 0, y: 0, at: 5, dur: 1.5, paths: [{ d: dashes(A, (t, y) => t - y, 20, 12, 0, 5, -1, 4, 11), col: 'rgba(190,170,240,.75)', w: 2.2 }] },
            A.g([{ f: '3*exp(-x)+x-1', col: 'gold', w: 4 }], { at: 7, acol: 'rgba(0,0,0,0)' }), { t: 'line', x1: A.ex(`${tau}-${dxA}`), x2: A.ex(`${tau}+${dxA}`), y1: A.ey(`${yA}-${mA}*${dxA}`), y2: A.ey(`${yA}+${mA}*${dxA}`), col: 'violet', w: 5, at: 6, dur: .2 }, { t: 'mover', x: A.ex(tau), y: A.ey(yA), r: 9, at: 6 },
            A.g([{ f: '4.7*exp(-x)+x-1', col: 'blue' }], { at: 8, acol: 'rgba(0,0,0,0)' }), A.g([{ f: 'x-1', col: 'blue' }], { at: 8.4, acol: 'rgba(0,0,0,0)' }), T(480, 506, 'through $(0,2)$: $\\ y = 3e^{-t}+t-1$', { col: 'gold', al: 'c', px: 21, at: 7.5 })] },
        { k: 'def', term: 'Differential equation, and a start',
          text: "$y' = F(t,y)$ is the law: a slope at every point. $y(t_0) = y_0$ is the start. If $F$ and $\\dfrac{\\partial F}{\\partial y}$ are continuous near the start, exactly one solution passes through it. To check one, differentiate and substitute.",
          n: "So a differential equation is a law about slopes, and a starting value picks out one curve. If the law is smooth enough there, exactly one. And finding a solution may be hard, but checking one never is. Differentiate it, put it in, and see if the two sides agree." },
        { k: 'draw', h: "No formula? Walk: $y' = y$",
          n: "What if you can't find a formula? Walk. Take y dashed equals y, starting at one. The slope there is one, so go half a unit along that line. Now you're at one and a half, so the slope is one and a half. Step again, with the new slope. And again. That's Euler's method. But the true curve bends up, so you land low. Halve the steps, and you land nearer. Halve them again. Each time, the miss roughly halves.",
          items: [E.g([], { at: 0 }), T(E.X(2.08) + 24, E.Y(0), '$t$', { col: 'dim', at: 0 }), T(E.X(0) - 12, 134, '$y$', { col: 'dim', al: 'r', at: 0 }), ...E.xt([[.5, '$0.5$'], [1, '$1$'], [1.5, '$1.5$'], [2, '$2$']], { at: 2 }), ...E.yt([[1, '$1$']], { at: 2 }),
            ...euler(.5, { col: 'rose' }, i => [3, 5, 6, 6.5][i]), ...[[.5, 1.5], [1, 2.25], [1.5, 3.375], [2, 5.0625]].map(([a, b], i) => ({ t: 'circle', x: r1(E.X(a)), y: r1(E.Y(b)), r: 5, fill: 'rose', col: 'rose', dur: .3, at: [3.6, 5.6, 6.4, 6.9][i] })),
            E.g([{ f: 'exp(x)', b: 2, col: 'gold', w: 4 }], { at: 8, acol: 'rgba(0,0,0,0)' }), ...euler(.25, { col: 'blue', w: 3, dur: .2 }, 9, .09), ...euler(.125, { col: 'green', w: 3, dur: .15 }, 10, .05),
            T(728, E.Y(7.39), 'true: $7.39$', { col: 'gold', at: 8.5 }), T(728, E.Y(5.06), '4 steps: $5.06$', { col: 'rose', at: 7 }), T(728, E.Y(5.06) - 39, '8 steps: $5.96$', { col: 'blue', at: 9.7 }), T(728, E.Y(6.58) - 3, '16 steps: $6.58$', { col: 'green', at: 10.7 }), T(440, 150, "$y_{n+1} = y_n+h\\,F(t_n,y_n)$", { px: 22, al: 'c', col: 'violet', at: 7 })] },
        { k: 'q', q: "$y' = t-y$ and $y(0) = 2$. Take two Euler steps of $h = 0.2$. What do you get for $y(0.4)$?", qn: "The slope is t minus y, and y starts at two. Take two Euler steps of nought point two. Where do you land?",
          o: ['$1.20$', '$1.28$', '$1.32$', '$1.41$'], c: 2, a: '$1.32$',
          w: ['Step 1: slope $0-2 = -2$, so $y_1 = 2-0.4 = 1.6$', 'Step 2: slope $0.2-1.6 = -1.4$, so $y_2 = 1.6-0.28 = 1.32$', 'A keeps the first slope; B moves $y$ but leaves $t$ at $0$; D is the exact value, not Euler’s'],
          an: "One point three two. The first slope is minus two, which takes you to one point six. Now t has moved too, so the slope is minus one point four. One point two never updates the slope. One point two eight forgets that t moved. And one point four one is the true value." },
      ] },

      { t: 'Separate the letters', sub: 'When the rule is a product', s: [
        { k: 'draw', h: "$y' = xy^2$, as a race between two areas",
          n: "Take y dashed equals x y squared, with y starting at one. Put every y on one side. That's one over y squared, d y, equals x, d x. Picture each side as an area. On the left, x creeps along under its line. On the right, y keeps up, strip for strip. But that curve is thinning out, so y has to run. And out to infinity, it only holds an area of one. The left uses that up when x reaches root two. So y blows up there.",
          items: [S1.g([{ f: 'x', col: 'blue' }], { at: 4 }), S2.g([{ f: '1/(x^2)', a: .96, b: 10, col: 'gold' }], { at: 5 }), T(190, 138, '$\\int_0^x s\\,ds$', { al: 'c', col: 'blue', px: 21, at: 3 }), T(365, 138, '$=$', { al: 'c', px: 24, at: 3 }), T(640, 138, '$\\int_1^y\\frac{du}{u^2}$', { al: 'c', col: 'gold', px: 21, at: 3 }),
            ...S1.xt([[1, '$1$'], [Math.SQRT2, '$\\sqrt2$']], { at: 4 }), ...S2.xt([[1, '$1$'], [5, '$5$'], [10, '$10$']], { at: 5 }), T(S1.X(1.5) + 24, S1.Y(0) + 4, '$x$', { col: 'blue', at: 4 }), T(S2.X(10) + 24, S2.Y(0) + 4, '$y$', { col: 'gold', at: 5 }),
            ...list(N4, i => S1.bar(xs(i), xs(i + 1), (xs(i) + xs(i + 1)) / 2, { col: 'blue', fill: BLUE, dur: .3, at: 4.4 + i * .13 })), ...list(N4, i => S2.bar(ys(i), ys(i + 1), 1 / (ys(i) * ys(i + 1)), { col: 'gold', fill: GOLD, dur: .3, at: 5 + i * .13 })),
            T(S2.X(6), S2.Y(.42), 'area from $1$ to $\\infty$: only $1$', { al: 'c', col: 'rose', at: 7 }), T(480, 508, '$1-1/y = x^2/2$, and the left side never reaches $1$', { al: 'c', px: 21, col: 'gold2', at: 8 })] },
        { k: 'eq', h: 'Separating the variables',
          lines: ['\\frac{dy}{dx} = g(x)\\,h(y)', '\\int\\frac{dy}{h(y)} = \\int g(x)\\,dx+C', '-\\frac1y = \\frac{x^2}2+C,\\qquad y(0) = 1\\ \\Rightarrow\\ C = -1', 'y = \\frac2{2-x^2}\\qquad(-\\sqrt2<x<\\sqrt2)'], box: 3,
          note: 'It is the chain rule backwards: $\\dfrac{d}{dx}H(y(x)) = \\dfrac{y\'}{h(y)}$, where $H\' = \\dfrac1h$.',
          n: "So, the recipe. If the slope is something in x, times something in y, divide, and integrate each side. It's the chain rule, run backwards. One constant is enough, and the start fixes it. Then solve for y, and say where the answer holds." },
        { k: 'tip', warn: true, h: 'The solution you divided away', wrong: "Every solution of $y' = xy^2$ is $y = \\dfrac{-1}{\\frac12x^2+C}$", p: "$y = 0$ works as well: $0 = x\\cdot0^2$. No $C$ gives it. Before you divide by $h(y)$, write down where $h(y) = 0$: those flat lines are solutions.",
          n: "Is that every solution? No. Y equals nought works too, and no value of C gives it. Dividing by y squared threw it away. So list the zeros first. In a model, they often matter most.", strikeAt: 1 },
        { k: 'q', q: "$\\dfrac{dy}{dx} = \\dfrac{2x}y$ and $y(0) = -3$. What is $y$?", qn: 'The slope is two x over y, and y starts at minus three. What is y?',
          o: ['$\\sqrt{2x^2+9}$', '$-\\sqrt{2x^2+9}$', '$-\\sqrt2\\,x-3$', '$\\sqrt2\\,x-3$'], c: 1, a: '$y = -\\sqrt{2x^2+9}$',
          w: ['$\\int y\\,dy = \\int2x\\,dx$: $\\ \\frac12y^2 = x^2+C$, so $y^2 = 2x^2+9$', 'At $x = 0$, $y = -3$: take the negative root', 'A gives $y(0) = +3$; C and D split a root across a plus'],
          an: "Minus the root of two x squared plus nine. Separating gives y squared, which has two roots. The start is negative, so take the negative one. And please don't split a square root across a plus." },
      ] },

      { t: 'One curve, many costumes', sub: 'The gap that shrinks by itself', s: [
        { k: 'draw', h: 'Every gap halves together',
          n: "This one turns up everywhere. A cup cools at a rate proportional to its gap above the room. So follow the gap. Its slope is minus k times itself, and only an exponential does that. Watch four cups slide towards twenty degrees. One started too cold, so it warms up. The big gap closes fast, the small one slowly. But every six minutes, every gap halves.",
          items: [K.g([{ f: cool(95), col: 'rose' }, { f: cool(65), col: 'gold' }, { f: cool(40), col: 'lime' }, { f: cool(4), col: 'blue' }], { at: 1 }), { t: 'line', x1: K.X(0), y1: K.Y(20), x2: K.X(24.5), y2: K.Y(20), col: 'green', w: 2.4, dash: [8, 7], at: 1 }, T(K.X(24.5) + 10, K.Y(20), 'room', { col: 'green', at: 1 }), ...K.yt([[20, '$20^\\circ$'], [95, '$95^\\circ$']], { at: 1 }), ...K.xt([[6, '$6$'], [12, '$12$'], [18, '$18$']], { at: 1 }), T(K.X(24) + 10, K.Y(0) + 22, 'minutes', { al: 'c', px: 18, col: 'dim', at: 1 }),
            { t: 'brace', x1: K.X(0) + 14, y1: K.Y(95), x2: K.X(0) + 14, y2: K.Y(20), at: 2, until: 4 }, T(K.X(0) + 30, K.Y(44), 'gap $g$', { at: 2, until: 4 }), T(580, 160, "$g' = -kg\\ \\Rightarrow\\ g = g_0e^{-kt}$", { px: 23, col: 'gold2', al: 'c', at: 3 }),
            ...[[95, 'rose'], [65, 'gold'], [40, 'lime'], [4, 'blue']].map(([v, col]) => ({ t: 'mover', x: K.ex(tc), y: K.ey(coolE(v)), col, r: 9, at: 4 })),
            ...[0, 6, 12, 18].map((v, i) => ({ t: 'arrow', x1: K.X(v), x2: K.X(v), y1: K.Y(20) - 2, y2: K.Y(20 + 75 / 2 ** i), col: 'rose', w: 3, at: 7 + .18 * i })), ...[['75', .5, 98], ['37.5', 6.2, 65], ['18.8', 12.2, 46], ['9.4', 18.2, 37]].map(([s, u, v], i) => T(K.X(u), K.Y(v), `$${s}$`, { col: 'rose', px: 20, at: 7.1 + .18 * i }))] },
        { k: 'tbl', h: "All of these are $y' = -k(y-L)$", rows: [['story', 'rule', 'settles at $L$'], ['tea in a room', "$T' = -k(T-T_s)$", 'room temperature $T_s$'], ['drug on a drip', "$A' = R-kA$", '$R/k$'], ['skydiver, drag $cv$', "$mv' = mg-cv$", '$mg/c$'], ['radioactive sample', "$N' = -\\lambda N$", '$0$']],
          n: "Same curve, other costumes. A drug on a drip, a skydiver, a radioactive lump. Each has a level where the rate is nought, and the gap from it dies away exponentially. So the answer is the level, plus the starting gap times e to the minus k t. The gap's half-life is log two over k." },
        { k: 'calc', h: 'When can you eat the soup?', q: 'Soup at $85^\\circ$C stands in a room at $25^\\circ$C. After $4$ minutes it is at $70^\\circ$C. You can eat it at $40^\\circ$C. How long is that from the start?',
          qn: 'Soup at eighty five degrees stands in a room at twenty five. After four minutes it is at seventy. When will it reach forty?',
          fig: [C1.g([{ f: '25+60*exp(-0.0719205*x)', col: 'gold' }]), { t: 'line', x1: C1.X(0), y1: C1.Y(25), x2: C1.X(24), y2: C1.Y(25), col: 'green', w: 2, dash: [7, 6] }, ...C1.yt([[25, '$25$'], [40, '$40$'], [85, '$85$']]), T(C1.X(12), C1.Y(0) + 22, 'minutes', { al: 'c', px: 17, col: 'dim' }), { t: 'circle', x: C1.X(4), y: C1.Y(70), r: 6, fill: 'gold2', col: 'gold2' }, T(C1.X(4) + 14, C1.Y(70) - 8, '$(4,\\,70)$', { px: 18 }),
            { t: 'line', x1: C1.X(0), y1: C1.Y(40), x2: C1.X(19.3), y2: C1.Y(40), col: 'rose', w: 2, dash: [5, 6], step: 2 }, { t: 'line', x1: C1.X(19.3), y1: C1.Y(40), x2: C1.X(19.3), y2: C1.Y(0), col: 'rose', w: 2, dash: [5, 6], step: 3 }, T(C1.X(19.3), C1.Y(0) + 22, '$19.3$', { al: 'c', px: 18, col: 'rose', step: 3 })],
          steps: [
            { s: 'Gap above the room: $60$ at the start, $45$ after $4$ min', why: '$85-25$ and $70-25$', n: "Don't touch the temperatures. Use gaps. Sixty at the start, and forty five after four minutes." },
            { s: 'So every $4$ minutes the gap is multiplied by $\\frac34$', why: '$e^{-4k} = \\frac{45}{60}$', n: 'So every four minutes, the gap gets multiplied by three quarters.' },
            { s: 'Want gap $15$: $\\ \\left(\\frac34\\right)^{t/4} = \\frac{15}{60} = \\frac14$', why: '$40-25 = 15$', n: 'At forty degrees the gap is fifteen, a quarter of what it was.' },
            { s: '$t = \\dfrac{4\\ln4}{\\ln\\frac43} = 19.3$ minutes', why: 'not $4\\times3 = 12$: the cooling slows down', n: "Take logs: nineteen point three minutes. Not twelve, because the cooling slows as the gap shrinks." } ] },
      ] },

      { t: 'When the lake fills up', sub: 'The logistic curve, and the two lakes', s: [
        { k: 'draw', h: 'A hill of growth, and an S in time',
          n: "No population grows for ever. So let the growth rate shrink as it fills: k, times one minus P over K. Big K is the most the lake can hold. Plot growth against fish, and it's a hill, with nought at both ends. Now follow one population. It climbs the hill, and it's fastest at the top, when the lake is half full. On the right is the same story against time: slow, quick, slow. That's the logistic curve.",
          items: [H1.g([{ f: hill, a: 0, b: 10, col: 'violet' }], { at: 3 }), ...H1.xt([[5, '$5$'], [10, '$K = 10$']], { at: 3 }), T(H1.X(5.2), H1.Y(0) + 52, 'fish, $P$ (thousands)', { al: 'c', px: 18, col: 'dim', at: 3 }), T(H1.X(0) + 12, 146, "growth $P'$", { px: 18, col: 'dim', at: 3 }), T(400, 142, "$P' = kP\\,(1-P/K)$", { al: 'c', px: 22, col: 'gold2', at: 1.5 }),
            H2.g([{ f: '10/(1+19*exp(-0.5*x))', b: 12, col: 'gold' }], { at: 6 }), { t: 'line', x1: H2.X(0), y1: H2.Y(10), x2: H2.X(12.4), y2: H2.Y(10), col: 'green', w: 2, dash: [7, 6], at: 6 }, ...H2.yt([[10, '$K$'], [5, '$\\frac12K$']], { at: 6 }), T(H2.X(6), H2.Y(0) + 24, 'years', { al: 'c', px: 18, col: 'dim', at: 6 }), T(H2.X(0) + 12, 146, '$P$', { col: 'dim', at: 6 }),
            { t: 'mover', x: H1.ex(PL), y: H1.ey(`0.5*${PL}*(1-${PL}/10)`), r: 9, at: 4 }, { t: 'mover', x: H2.ex(ty), y: H2.ey(PL), r: 9, at: 4 }, { t: 'line', x1: H1.X(5), y1: H1.Y(0), x2: H1.X(5), y2: H1.Y(1.25), col: 'dim', w: 1.8, dash: [5, 6], at: 5.5 }, { t: 'line', x1: H2.X(0), y1: H2.Y(5), x2: H2.X(5.89), y2: H2.Y(5), col: 'dim', w: 1.8, dash: [5, 6], at: 6.5 }, T(H1.X(5), H1.Y(1.25) - 20, 'fastest', { al: 'c', px: 18, col: 'violet', at: 5.5 })] },
        { k: 'eq', h: 'Its formula, by separating',
          lines: ['\\frac{K}{P(K-P)}\\,dP = k\\,dt,\\qquad\\frac{K}{P(K-P)} = \\frac1P+\\frac1{K-P}', '\\ln\\frac{K-P}P = -kt+c\\qquad(0<P<K)', 'P = \\frac{K}{1+Ae^{-kt}},\\qquad A = \\frac{K-P_0}{P_0}'], box: 2,
          note: 'The flat solutions $P = 0$ and $P = K$ come first, before dividing.',
          n: "You have the tools. Separate, then split the fraction in two. Integrate: the log of the empty part over the full part falls in a straight line. Turn it round, and there's P. As t grows, P goes to K." },
        { k: 'draw', h: 'Now catch some',
          n: "Now the fishing. Lift a line to the height of the quota. Where the hill is above it, the lake gains. Where it's below, the lake loses. The line cuts the hill at two thousand, and at eight thousand. Start at two and a half: you're pushed right, to eight. Start at one and a half: you're pushed left, to nothing. Those are our lakes. Now raise the quota. The crossings slide together. At twelve hundred and fifty, they meet. Any higher, and no lake is safe.",
          items: [F.g([{ f: hill, a: 0, b: 10, col: 'violet', w: 4 }], { at: 0 }), ...F.xt([[2, '$2$'], [5, '$5$'], [8, '$8$']], { at: 0 }), T(F.X(10.2), F.Y(0) + 24, 'thousand fish', { al: 'c', px: 18, col: 'dim', at: 0 }), T(F.X(0) + 12, 132, 'thousands a year', { px: 18, col: 'dim', at: 0 }),
            { t: 'line', x1: F.X(0), x2: F.X(10.4), y1: F.ey(`0.8*${go(1.6)}`), y2: F.ey(`0.8*${go(1.6)}`), col: 'rose', w: 3.4, at: 1, until: 8, dur: .3 }, T(F.X(10), F.Y(.8) - 20, 'quota $0.8$', { al: 'c', col: 'rose', at: 1.8, until: 8 }),
            T(F.X(5), F.Y(.98), 'gains', { al: 'c', col: 'green', px: 21, at: 2, until: 8 }), T(F.X(.5), F.Y(.55), 'loses', { al: 'c', col: 'rose', px: 21, at: 3, until: 8 }), T(F.X(9.9), F.Y(.45), 'loses', { al: 'c', col: 'rose', px: 21, at: 3, until: 8 }),
            ...[[2, 'rose'], [8, 'green']].map(([v, c]) => ({ t: 'circle', x: F.X(v), y: F.Y(.8), r: 9, col: c, fill: c, at: 4, until: 8 })), ...[2, 8].map(v => ({ t: 'line', x1: F.X(v), y1: F.Y(.8), x2: F.X(v), y2: F.Y(0), col: 'dim', w: 1.8, dash: [5, 6], at: 4, until: 8 })),
            { t: 'mover', x: F.ex(`(8+22*${eA})/(1+11*${eA})`), y: F.Y(0), r: 11, at: 5, until: 8 }, { t: 'mover', x: F.ex(`(8-26*${eB})/(1-13*${eB})`), y: F.Y(0), r: 11, col: 'rose', at: 6, until: 8 },
            { t: 'line', x1: F.X(0), x2: F.X(10.4), y1: F.ey(`0.8+0.45*${go(5)}`), y2: F.ey(`0.8+0.45*${go(5)}`), col: 'rose', w: 3.4, at: 8, until: 11, dur: .1 }, { t: 'mover', x: F.ex(`5-${sq}`), y: F.ey(`0.8+0.45*${go(5)}`), col: 'rose', r: 9, at: 8, until: 11 }, { t: 'mover', x: F.ex(`5+${sq}`), y: F.ey(`0.8+0.45*${go(5)}`), col: 'green', r: 9, at: 8, until: 11 },
            { t: 'line', x1: F.X(0), x2: F.X(10.4), y1: F.ey(`1.25+0.12*${go(1)}`), y2: F.ey(`1.25+0.12*${go(1)}`), col: 'rose', w: 3.4, at: 11, dur: .1 }, T(F.X(8.9), F.Y(1.37) - 20, 'every lake empties', { al: 'c', col: 'rose', at: 11.3 }), T(F.X(5), F.Y(.6), 'most it can spare: $\\dfrac{kK}4 = 1250$', { al: 'c', px: 21, col: 'gold2', at: 10 })] },
        { k: 'q', q: 'The quota is set at exactly $1250$, the most the lake can spare. The stock is $4900$. What happens?', qn: 'The quota is set at exactly twelve hundred and fifty, the most the lake can spare. The stock is four thousand nine hundred. What happens?',
          o: ['It settles at $5000$', 'It stays at $4900$', 'It falls to $0$', 'It climbs to $10\\,000$'], c: 2, a: 'It falls to $0$',
          w: ["The line touches the hill only at $5000$: everywhere else $P'<0$", 'So below $5000$ it falls, and falls faster and faster', 'A is right only if you start at or above $5000$; B needs $P\' = 0$, but at $4900$ it is $-0.5$ a year'],
          an: "It falls to nothing. The line only touches the top of the hill, so everywhere else the lake loses. At first, half a fish a year. It hardly shows. Then it speeds up. That's why nobody sensible fishes at the maximum." },
      ] },

      { t: 'A plus in the way', sub: 'The integrating factor', s: [
        { k: 'draw', h: 'A tank that fills as it drains',
          n: "A tank holds twenty litres of pure water. Brine comes in at four litres a minute, with three grams of salt in each. The mixture leaves, but only at two. So the water rises. Let S be the salt. Twelve grams come in every minute. What goes out is two litres, each with S over the volume. Now separate S from t. You can't. There's a minus in the way, not a product.",
          items: [{ t: 'rect', x: 120, y: 405, w: 320, h: 95, fill: WATER, col: 'rgba(0,0,0,0)', at: 0 }, ...list(38, i => ({ t: 'rect', x: 120, y: r1(405 - 5 * (i + 1)), w: 320, h: 5.4, fill: WATER, lw: .1, col: 'rgba(0,0,0,0)', dur: .2, at: 3 + i * .15 })), ...tank(120, 180, 320, 320).map(q => ({ ...q, at: 0 })),
            { t: 'line', x1: 122, x2: 438, y1: `405-190*${go(20)}`, y2: `405-190*${go(20)}`, col: 'blue', w: .1, at: 3 }, T(280, 455, '$20+2t$ litres', { al: 'c', px: 21, at: 3.3 }), T(280, 455, '$20$ litres', { al: 'c', px: 21, at: 0, until: 3 }),
            { t: 'path', pts: [[60, 140], [190, 140], [190, 172]], col: 'dim', w: 9, at: 1 }, { t: 'flow', pts: [[60, 140], [190, 140], [190, 300]], speed: 90, n: 9, col: 'gold', at: 1 }, T(210, 130, '$4$ L/min, $3$ g in each', { col: 'gold', at: 1 }),
            { t: 'path', pts: [[442, 485], [540, 485]], col: 'dim', w: 9, at: 2 }, { t: 'flow', pts: [[400, 485], [545, 485]], speed: 50, n: 4, col: 'rose', at: 2 }, T(460, 512, '$2$ L/min of mixture', { col: 'rose', at: 2 }),
            T(505, 190, '$\\dfrac{dS}{dt} =$', { px: 25, at: 4 }), T(622, 190, '$12$', { px: 25, col: 'gold', at: 5 }), T(678, 190, '$-\\ \\dfrac{2S}{20+2t}$', { px: 25, col: 'rose', at: 6 }), { t: 'hl', x: 668, y: 175, w: 34, h: 30, at: 9 }, T(505, 300, 'a sum, not a product', { px: 21, col: 'dim', at: 8.5 })] },
        { k: 'eq', h: 'Make the left side a product rule',
          lines: ["y'+P(x)\\,y = Q(x)", "(I\\,y)' = I\\,y'+I'\\,y\\quad\\text{so we want}\\quad I' = P\\,I", 'I = e^{\\int P\\,dx}', "(I\\,y)' = I\\,Q\\ \\Rightarrow\\ y = \\frac1I\\Bigl(\\int I\\,Q\\,dx+C\\Bigr)"], box: 3,
          note: "The number in front of $y'$ must be $1$ before you pick out $P$.",
          n: "Here's the trick. Collect the y's on the left, and multiply everything by some function, I. We want the left side to be the derivative of I times y. By the product rule, that needs I dashed equal to P times I. And that one does separate: I is e to the integral of P. Now just integrate." },
        { k: 'calc', h: 'Salt in the full tank', q: '$S\' = 12-\\dfrac{2S}{20+2t}$ with $S(0) = 0$. The tank overflows at $60$ litres. How much salt is in it then?',
          qn: 'The tank overflows at sixty litres. How much salt is in it at that moment?',
          steps: [
            { s: "$S'+\\dfrac{1}{10+t}\\,S = 12$", why: 'standard form; cancel the $2$', n: 'Standard form first. Move S to the left, and cancel the two.' },
            { s: '$I = e^{\\int\\frac{dt}{10+t}} = e^{\\ln(10+t)} = 10+t$', why: 'e and ln undo each other', n: 'The integral of one over ten plus t is a log, and e undoes it. So I is just ten plus t.' },
            { s: "$\\bigl((10+t)S\\bigr)' = 12(10+t)\\ \\Rightarrow\\ (10+t)S = 6(10+t)^2+C$", why: 'add $C$ now, not later', n: 'The left is now one derivative. Integrate both sides, and put the constant in here.' },
            { s: '$S(0) = 0$: $\\ 0 = 600+C$, so $S = 6(10+t)-\\dfrac{600}{10+t}$', why: 'then divide by $10+t$', n: 'No salt at the start makes C minus six hundred. Then divide.' },
            { s: 'Full at $t = 20$: $\\ S = 180-20 = 160\\,\\text{g}$', why: '$160/60 = 2.67$ g a litre, still under $3$', n: "It's full after twenty minutes. A hundred and eighty, minus twenty: a hundred and sixty grams." } ] },
        { k: 'q', q: "$x\\,y'+2y = 6x\\ $ for $x>0$. What is the general solution?", qn: 'X times y dashed, plus two y, equals six x. What is the general solution?',
          o: ['$y = 2x+C$', '$y = 2x+\\dfrac C{x^2}$', '$y = 2x+Ce^{-2x}$', '$y = 3+Ce^{-2x}$'], c: 1, a: '$y = 2x+\\dfrac C{x^2}$',
          w: ["Divide by $x$ first: $y'+\\frac2x\\,y = 6$, so $I = e^{2\\ln x} = x^2$", '$(x^2y)\' = 6x^2\\ \\Rightarrow\\ x^2y = 2x^3+C$', 'A adds $C$ after dividing by $I$; C and D use $I = e^{2x}$, from skipping the division'],
          an: "Two x, plus C over x squared. Divide by x first, and the factor is x squared. A tacks the constant on at the end, but it gets divided too. The ones with an exponential forgot to divide by x." },
      ] },

      { t: 'Two at once', sub: 'Hares, lynxes and springs', s: [
        { k: 'draw', h: 'Each one writes the other’s slope',
          n: "Now two unknowns. Hares breed on their own, and get eaten when they meet a lynx. Lynxes die off on their own, and grow by eating hares. Plot hares across, and lynxes up. Plenty of hares, so the lynxes grow. Too many lynxes, so the hares crash. The lynxes starve. The hares recover, and round it goes, on one closed loop. Against time, the lynx peak trails the hare peak. And on average, each sits exactly at the equilibrium inside the loop.",
          items: [O.g([], { at: 3 }), T(O.X(1.45), O.Y(0) + 26, 'hares $x$', { al: 'c', col: 'gold', at: 3 }), T(O.X(0) + 12, 176, 'lynxes $y$', { col: 'rose', at: 3 }), T(480, 138, "$x' = ax-bxy$", { al: 'r', col: 'gold', px: 21, at: 1 }), T(520, 138, "$y' = -cy+dxy$", { col: 'rose', px: 21, at: 2 }),
            { t: 'path', pts: LV.loop.map(([x, y]) => [r1(O.X(x)), r1(O.Y(y))]), close: true, col: 'lime', w: 3, at: 4, dur: 5 }, { t: 'mover', x: O.ex(LV.x(lap)), y: O.ey(LV.y(lap)), r: 10, at: 4 },
            { t: 'circle', x: O.X(1), y: O.Y(1), r: 6, col: 'green', fill: 'green', at: 9 }, T(O.X(1) + 12, O.Y(1) + 2, '$\\left(\\frac cd,\\frac ab\\right)$', { col: 'green', at: 9 }),
            W.g([], { at: 8 }), T(W.X(1), W.Y(0) + 26, 'time', { al: 'c', col: 'dim', at: 8 }), ser(0, 'gold', 8), ser(1, 'rose', 8), { t: 'line', x1: W.X(0), y1: W.Y(1), x2: W.X(2), y2: W.Y(1), col: 'green', w: 2, dash: [7, 6], at: 9 }, T(W.X(.6), W.Y(1) - 18, 'average', { al: 'c', px: 18, col: 'green', at: 9 })] },
        { k: 'q', q: 'In that model, fishing takes the same small fraction of prey and of predators each year. What happens to the averages $\\bar x = \\dfrac cd$ (prey) and $\\bar y = \\dfrac ab$ (predators)?', qn: 'Suppose fishing takes the same small fraction of both. What happens to their averages?',
          o: ['Both fall', 'Prey up, predators down', 'Prey down, predators up', 'Neither changes'], c: 1, a: 'Prey up, predators down',
          w: ["Taking a fraction $e$: $a$ becomes $a-e$, and $c$ becomes $c+e$", 'So $\\bar x = \\dfrac{c+e}d$ rises and $\\bar y = \\dfrac{a-e}b$ falls', 'A is common sense, and wrong: the prey average depends only on the predator’s numbers'],
          an: "More prey, fewer predators. Fishing makes a smaller and c bigger, and the prey average is c over d. It really happened, in reverse. In the First World War fishing in the Adriatic fell, and the share of sharks in the catch went up. Volterra used this model to explain it." },
        { k: 'draw', h: 'Three springs, one quadratic',
          n: "Last family: a spring. Mass times acceleration, plus drag, plus stiffness, makes nought. Try e to the r t. Each derivative brings down an r, and the calculus collapses to a quadratic. Now pull three of them down, and let go. Light drag: complex roots, and it bounces as it fades. Heavy drag: two real roots, no bounce, but it crawls home. In between, a double root. That's the quickest way home without a bounce. Car suspension is built close to it.",
          items: [T(250, 136, "$mx''+\\gamma x'+kx = 0$", { al: 'c', px: 21, col: 'gold2', at: 1 }), T(720, 136, '$x = e^{rt}\\ \\Rightarrow\\ mr^2+\\gamma r+k = 0$', { al: 'c', px: 21, col: 'violet', at: 3 }), { t: 'line', x1: 50, y1: 160, x2: 450, y2: 160, col: 'lime', w: 5, at: 4 },
            ...spring(110, 0, 'gold', 4), ...spring(250, 1, 'rose', 4), ...spring(390, 2, 'green', 4), { t: 'line', x1: 50, y1: 315, x2: 450, y2: 315, col: 'dim', w: 1.6, dash: [6, 7], at: 4 }, T(110, 440, 'light', { al: 'c', col: 'gold', at: 5 }), T(250, 440, 'heavy', { al: 'c', col: 'rose', at: 6 }), T(390, 440, 'critical', { al: 'c', col: 'green', at: 7 }), T(110, 472, '$\\gamma^2<4mk$', { al: 'c', px: 17, col: 'dim', at: 5 }), T(250, 472, '$\\gamma^2>4mk$', { al: 'c', px: 17, col: 'dim', at: 6 }), T(390, 472, '$\\gamma^2=4mk$', { al: 'c', px: 17, col: 'dim', at: 7 }),
            Q.g([{ f: X8[0]('x'), col: 'gold' }], { at: 5 }), Q.g([{ f: X8[1]('x'), col: 'rose' }], { at: 6, acol: 'rgba(0,0,0,0)' }), Q.g([{ f: X8[2]('x'), col: 'green' }], { at: 7, acol: 'rgba(0,0,0,0)' }), T(Q.X(8.4) + 8, Q.Y(0) + 22, 'time', { al: 'r', px: 18, col: 'dim', at: 5 }), T(Q.X(0) - 10, Q.Y(0), '$0$', { al: 'r', px: 18, col: 'dim', at: 5 }), T(Q.X(0) + 14, Q.Y(1.12), 'pulled down', { px: 18, col: 'dim', at: 5 })] },
        { k: 'calc', h: 'Name the motion', q: "$x''+4x'+13x = 0$, pulled to $x(0) = 6$ cm and let go from rest. Find $x(t)$.", qn: 'Here the drag is four, and the stiffness thirteen. It is pulled to six centimetres, and let go from rest. Find x.',
          fig: [C3.g([{ f: 'exp(-2*x)*(6*cos(3*x)+4*sin(3*x))', col: 'gold' }]), ...C3.yt([[6, '$6$']]), T(C3.X(2.6) + 20, C3.Y(0) + 20, '$t$', { al: 'c', col: 'dim' }), { ...C3.g([{ f: '7.2111*exp(-2*x)', col: 'blue', dash: [7, 7], w: 2 }, { f: '-7.2111*exp(-2*x)', col: 'blue', dash: [7, 7], w: 2 }], { acol: 'rgba(0,0,0,0)' }), step: 1 }, T(C3.X(.75), C3.Y(3.4), 'shrinks like $e^{-2t}$', { px: 18, col: 'blue', step: 1 })],
          steps: [
            { s: '$r^2+4r+13 = 0\\ \\Rightarrow\\ r = -2\\pm3i$', why: '$\\frac{-4\\pm\\sqrt{16-52}}2$', n: 'The quadratic gives r equal to minus two, plus or minus three i.' },
            { s: '$x = e^{-2t}(A\\cos3t+B\\sin3t)$', why: 'real part: the fading; imaginary part: the wobble', n: 'The real part makes it fade. The imaginary part makes it swing. Never swap them.' },
            { s: "$x(0) = A = 6$, and $x'(0) = -2A+3B = 0$, so $B = 4$", why: 'product rule: the $e^{-2t}$ moves too', n: 'At the start, A is six. And from rest means the slope is nought: minus two A, plus three B. So B is four, not nought.' },
            { s: '$x = e^{-2t}(6\\cos3t+4\\sin3t)$', why: 'two constants need two facts: place and speed', n: 'Two constants, so you needed two facts: where it starts, and how fast.' } ] },
        { k: 'draw', h: 'Push it at its own pace',
          n: "Now take away the drag, and push in time with its own swing. Each push adds a bit more. The swings grow along a straight line, with no limit. That's resonance. Real springs have some drag, so their swings grow tall, not endless.",
          items: [{ t: 'spring', cx: 480, cy: 325, w: 780, hh: 320, m: 1, k: 9, F: 6, w0: 3, x0: 0, T: 9, max: 12, dur: 12, at: 0 }, { t: 'line', x1: 236, y1: 325, x2: 870, y2: 205, col: 'blue', w: 2, dash: [8, 7], at: 2 }, { t: 'line', x1: 236, y1: 325, x2: 870, y2: 445, col: 'blue', w: 2, dash: [8, 7], at: 2 }, T(400, 130, "$x''+9x = 6\\cos3t$", { px: 22, al: 'c', col: 'rose', at: 0 }), T(690, 130, '$x = t\\sin3t$', { px: 22, al: 'c', col: 'gold', at: 2 })] },
        { k: 'tip', more: true, h: 'When your guess is already taken', p: "For $x''+9x = 6\\cos3t$ you would try $A\\cos3t+B\\sin3t$. But that solves $x''+9x = 0$, so the left side gives $0$, never $6\\cos3t$. Multiply the guess by $t$, and it works: that $t$ is the straight line the swings grow along.",
          n: "Going further. Where does that t come from? You'd guess a cosine and a sine of three t. But those already make the left side nought. So multiply your guess by t. That one letter is the growing swing." },
      ] },

      { t: 'Exam practice', sub: 'A drip, from words to answer', s: [
        { k: 'tip', h: 'Say these out loud', p: 'Write, in words: “rate of change $=$ rate in $-$ rate out”. List the flat solutions before you divide. Put $+C$ in when you integrate. Then check the long run: does it settle where the rate is $0$?',
          n: "Exam tip. Start with a sentence: rate of change is rate in, minus rate out. At the end, ask where your answer settles. If the rate isn't nought there, something has slipped." },
        { k: 'xq', ctx: 'A drug drips into a patient at $12$ mg an hour. The body removes it at a rate of $0.2$ per hour times the amount $A$ present. At $t = 0$, $A = 0$.',
          ctxn: 'A drug drips in at twelve milligrams an hour. The body removes it at nought point two per hour, times the amount present. There is none at the start.',
          parts: [
            { q: 'Write a differential equation for $A$, and find the level it settles at.', qn: 'Write the differential equation, and find the level it settles at.', m: 2,
              a: ['B1 $\\dfrac{dA}{dt} = 12-0.2A$', "B1 $A' = 0$ at $A = 60$ mg"],
              an: 'One mark for twelve minus nought point two A. One for sixty milligrams, where the rate is nought.' },
            { q: 'Solve it, and find when $A$ reaches $45$ mg.', qn: 'Solve it, and find when it reaches forty five milligrams.', m: 5,
              a: ['M1 Separates, or uses $I = e^{0.2t}$', 'A1 $A = 60+Ce^{-0.2t}$', 'A1 $C = -60$, so $A = 60\\bigl(1-e^{-0.2t}\\bigr)$', 'M1 $e^{-0.2t} = \\frac14$', 'A1 $t = 5\\ln4 = 6.93$ hours'],
              an: 'Either method gives sixty, times one minus e to the minus nought point two t. At forty five, a quarter of the gap is left, so t is five log four: six point nine three hours.' },
            { q: 'A nurse doubles the drip from the start. Does $A$ reach $90\\%$ of its final level any sooner? Explain.', qn: 'Now double the drip. Does it get to ninety per cent of its final level any sooner?', m: 2,
              a: ['M1 $A = L\\bigl(1-e^{-0.2t}\\bigr)$ with $L = 120$: $\\ 0.9$ means $e^{-0.2t} = 0.1$', 'A1 No: $t = 5\\ln10 = 11.5$ hours for any drip rate'],
              w: 'It does reach $45$ mg sooner. Read which question is asked.',
              an: 'No. The level doubles, but the time depends only on nought point two. Eleven and a half hours, either way.' } ] },
        { k: 'sum', p: ["$y' = F(t,y)$ gives a slope everywhere; a start picks one curve", 'Product of an $x$ part and a $y$ part: separate. Plus in the way: $I = e^{\\int P\\,dx}$', "$y' = -k(y-L)$: the gap from $L$ shrinks like $e^{-kt}$", 'Flat solutions: some pull, some push. That decides the lakes', "$ay''+by'+cy = 0$: solve $ar^2+br+c = 0$"],
          n: "So, the lakes, in two sentences. At eight hundred a year, growth balances the catch at eight thousand, which pulls you in, and at two thousand, which pushes you away. One lake started above two thousand, and the other below. Find where the rate is nought, and you know most of the story before you solve anything." },
      ] },
    ],
  });
})();
