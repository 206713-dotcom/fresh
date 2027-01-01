// Differential Equations and Chaos, topic 5: Working in the transform. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the answer in time gold, the map of s and its crosses blue, what grows or goes wrong rose, what is put in lime.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4), FADE = 'rgba(232,189,98,.26)';
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 4, dur: .1 }, more)); };
  const cross = (x, y, more) => { const r = 10; return [[-r, -r, r, r], [-r, r, r, -r]].map(([a, b, c, d]) => Object.assign({ t: 'line', x1: typeof x === 'number' ? x + a : `${x}+${a}`, y1: typeof y === 'number' ? y + b : `${y}+${b}`, x2: typeof x === 'number' ? x + c : `${x}+${c}`, y2: typeof y === 'number' ? y + d : `${y}+${d}`, col: 'blue', w: 4.5, dur: .4 }, more)); };
  const curve = (f, a, b, X, Y, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [f1(X(x)), f1(Y(f(x)))]; });
  // the shower: one second of film is three seconds of water, so one swing of 40 s lasts 13.33 s
  const W = .471239, SHX = `(520+5*${upTo(80, '(3*t)')})`, drop = (i, r, col, more) => ({ t: 'circle', x: 300 + 15 * (i % 4), y: `212+150*(0.9*t+${f1(i * .37) % 1}-floor(0.9*t+${f1(i * .37) % 1}))`, r, col, fill: col, w: .6, dur: .1, ...more });
  // y'' + c y' + 9y = 0 from y = 1 at rest, for a friction c that may change with the time. a = -c/2, D = c*c/4 - 9
  const both = (a, D) => { const r = `sqrt((abs(${D})+${D})/2+0.0001)`, w = `sqrt((abs(${D})-(${D}))/2+0.0001)`; return { r, w, y: (x, k) => `exp((${a})*${x})*(cos(${w}*${x})*cosh(${r}*${x})+(${k})*sin(${w}*${x})*sinh(${r}*${x})/(${w}*${r}*${f4(Math.max(x, 1e-4))}))` }; };
  const SPR = (c, more) => { const a = `(-(${c})/2)`, D = `((${c})^2/4-9)`, B = both(a, D), X = s => `480+40*(${a}${s}sqrt((abs(${D})+${D})/2))`, Y = s => `320${s}40*sqrt((abs(${D})-(${D}))/2)`;
    return [...moving(54, v => { const x = Math.max(6 * v, .0001); return [f1(570 + 320 * v), `300-130*(${B.y(f4(x), `(${c})/2`)})`]; }, more), ...cross(X('-'), Y('-'), more), ...cross(X('+'), Y('+'), more)]; };
  // the loop s(s+1)(s+2) + K = 0: one cross at -r, the other two follow
  const LOOP = (r, more) => { const a = `(-(3-(${r}))/2)`, D = `((3-(${r}))^2/4-(2-3*(${r})+(${r})^2))`, B = both(a, D), X = s => `380+110*(${a}${s}sqrt((abs(${D})+${D})/2))`, Y = s => `280${s}110*sqrt((abs(${D})-(${D}))/2)`;
    return [...moving(60, v => { const x = Math.max(14 * v, .0001); return [f1(560 + 330 * v), `280-75*(${B.y(f4(x), '0')})`]; }, more), ...cross(X('-'), Y('-'), more), ...cross(X('+'), Y('+'), more), ...cross(`380-110*(${r})`, 280, more), { t: 'mover', x: `130+62*(${r})*((${r})-1)*((${r})-2)`, y: 492, r: 9, col: 'lime', ...more, dur: .3 }]; };
  // a pump for two hours: V' + V = 5
  const TX = x => 80 + 62 * x, TY = v => 312 - 33 * v, fill = x => 5 * (1 - Math.exp(-x)), SH = `(2*${upTo(3)}/3)`;
  // cutting a push into 16 kicks: y' + y = f, f = sin^2(pi t/4) for four seconds
  const CX = x => 110 + 95 * x, push = x => Math.sin(PI * x / 4) ** 2, KY = v => 478 - 215 * v;
  const sol = (() => { const P = [[CX(0), KY(0)]]; let y = 0; for (let i = 0; i < 7000; i++) { const x = i / 1000, f = u => u < 4 ? push(u) : 0; y += .001 * ((f(x) + f(x + .001)) / 2 - y); if (i % 50 === 49) P.push([f1(CX(x + .001)), f1(KY(y))]); } return P; })();
  // walking up the axis: y'' + 0.8 y' + 9y, crosses at -0.4 +- 2.973i
  const OM = `(4.7*${upTo(13)}/13)`, GY = w => `450-780/sqrt((9-${w}^2)^2+0.64*${w}^2)`, PI2 = f4(Math.sqrt(9 - .16));

  BVL.add('de-t5', {
    title: 'Working in the transform',
    intro: 'Turn a differential equation into a fraction, and the places where its bottom is zero tell you everything: what dies, what swings, what breaks. By the end you can say exactly why a shower with a long pipe never settles.',
    chapters: [
      { t: 'The shower that never settles', sub: 'Too cold, too hot, too cold', s: [
        { k: 'draw', h: 'Ten seconds of pipe',
          n: "You know this shower. The pipe is long, so the water needs ten seconds from the tap to your head. It's too cold, so you turn the tap. Nothing happens, so you keep turning. Then the heat arrives, far too much of it, and back you go. Look at the two curves. The water does what your hand did ten seconds ago. And so it can swing for ever, once every forty seconds. Why forty? By the end, you'll work that out.",
          items: [
            { t: 'path', pts: [[110, 440], [110, 150], [322, 150], [322, 178]], col: 'dim', w: 12, at: 0 }, { t: 'path', pts: [[284, 200], [360, 200], [342, 178], [302, 178]], close: 1, fill: 'dim', col: 'dim', w: 2, at: 0 },
            { t: 'flow', pts: [[110, 440], [110, 150], [322, 150], [322, 178]], speed: 158, n: 12, r: 3.4, col: 'ink', at: 1 }, { t: 'text', x: 216, y: 120, s: '10 seconds', al: 'c', col: 'ink', px: 20, at: 1 },
            { t: 'art', x: 110, y: 440, paths: [{ d: 'M-26 0A26 26 0 1 0 26 0A26 26 0 1 0 -26 0Z', fill: '#11302a', col: 'gold', w: 3 }], at: 0 }, { t: 'art', x: 110, y: 440, paths: [{ d: 'M0 0L0 -44', col: 'gold', w: 9 }], rot: 0, at: 0, until: 2 }, { t: 'art', x: 110, y: 440, paths: [{ d: 'M0 0L0 -44', col: 'gold', w: 9 }], rot: `62*sin(${W}*t)`, at: 2 },
            { t: 'text', x: 150, y: 482, s: 'the tap', al: 'c', col: 'gold', px: 20, at: 0 },
            { t: 'person', x: 322, y: 420, s: 1.05, col: 'violet', face: 'flat', at: 0 },
            ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [drop(i, 5.5, 'blue', { at: 0, until: 2 }), drop(i, `5.5*sqrt((1+cos(${W}*t))/2)+0.01`, 'blue', { at: 2 }), drop(i, `5.5*sqrt((1-cos(${W}*t))/2)+0.01`, 'rose', { at: 2 })]),
            { t: 'line', x1: 520, y1: 300, x2: 925, y2: 300, col: 'axis', w: 2, dash: [7, 6], at: .5 }, { t: 'line', x1: 520, y1: 140, x2: 520, y2: 460, col: 'axis', w: 2, at: .5 }, { t: 'text', x: 510, y: 300, s: 'just right', al: 'r', col: 'green', px: 18, at: .5 }, { t: 'text', x: 510, y: 180, s: 'hot', al: 'r', col: 'rose', px: 18, at: .5 }, { t: 'text', x: 510, y: 420, s: 'cold', al: 'r', col: 'blue', px: 18, at: .5 }, { t: 'text', x: 920, y: 480, s: 'time', al: 'r', col: 'dim', px: 18, at: .5 },
            { t: 'mover', x: SHX, y: `300-110*sin(${W}*${upTo(26.667)})`, r: 8, col: 'gold', trail: 27, at: 2 }, { t: 'mover', x: SHX, y: `300+110*cos(${W}*${upTo(26.667)})`, r: 8, col: 'blue', trail: 27, at: 2 },
            { t: 'text', x: 560, y: 128, s: 'your hand', col: 'gold', px: 20, at: 3 }, { t: 'text', x: 730, y: 128, s: 'the water', col: 'blue', px: 20, at: 4 },
            { t: 'brace', x1: 570, y1: 172, x2: 620, y2: 172, at: 6 }, { t: 'text', x: 595, y: 156, s: '10 s', al: 'c', px: 18, at: 6 }, { t: 'brace', x1: 520, y1: 432, x2: 720, y2: 432, at: 7 }, { t: 'text', x: 620, y: 454, s: '40 s', al: 'c', col: 'gold2', px: 21, at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn an equation with derivatives into a fraction', 'Read the answer off a map of crosses', 'Deal with switches, kicks and delays', 'Say when a loop holds steady, and when it shakes'],
          n: "The tool is the Laplace transform. It turns calculus into school algebra. And then a few crosses on a map tell you the future." },
      ] },

      { t: 'Calculus becomes algebra', sub: 'Weigh it, and add it up', s: [
        { k: 'draw', h: 'Weigh it, and add it up',
          n: "Take a signal that's simply one, for ever. Multiply it by e to the minus s t, a weight that dies away. Now take the whole area. For s equal to a half, that's two. Make s bigger, and the weight dies faster, so the area shrinks. It's always one over s. So a function of time has become a function of s. That's the Laplace transform, and nothing gets lost on the way.",
          items: [
            { t: 'graph', x: 90, y: 170, w: 370, h: 250, xr: [0, 6], yr: [0, 1.25], fns: [{ f: '1', col: 'lime' }], at: 0 }, { t: 'text', x: 200, y: 448, s: 'time $t$', al: 'c', col: 'dim', px: 19, at: 0 }, { t: 'text', x: 440, y: 198, s: '$f = 1$', al: 'r', col: 'lime', px: 22, at: 0 },
            ...moving(40, v => [f1(90 + 370 * v), f1(420 - 200 * Math.exp(-3 * v))], { at: 1, until: 4 }), { t: 'text', x: 300, y: 300, s: '$e^{-st}$', col: 'gold', px: 25, at: 1 },
            { t: 'path', close: 1, fill: FADE, col: 'rgba(0,0,0,0)', pts: [[90, 420], ...Array.from({ length: 41 }, (_, i) => [f1(90 + 370 * i / 40), f1(420 - 200 * Math.exp(-3 * i / 40))]), [460, 420]], at: 2, until: 4 },
            ...Array.from({ length: 62 }, (_, i) => ({ t: 'line', x1: 93 + 6 * i, y1: 420, x2: 93 + 6 * i, y2: `420-200*exp(-(0.5+1.5*${upTo(7)}/7)*${f4((3 + 6 * i) / 370 * 6)})`, col: FADE, w: 5, dur: .1, at: 4 })),
            ...moving(40, v => [f1(90 + 370 * v), `420-200*exp(-(0.5+1.5*${upTo(7)}/7)*${f4(6 * v)})`], { at: 4 }),
            { t: 'graph', x: 570, y: 170, w: 320, h: 250, xr: [0, 2.4], yr: [0, 2.5], xt: [], fns: [{ f: '1/x', a: .42, col: 'gold' }], at: 5, dur: 3 }, { t: 'line', x1: 570, y1: 420, x2: 904, y2: 420, col: 'axis', w: 2, at: 3 }, { t: 'line', x1: 570, y1: 420, x2: 570, y2: 156, col: 'axis', w: 2, at: 3 }, { t: 'text', x: 890, y: 448, s: '$s$', al: 'r', col: 'dim', px: 22, at: 3 }, { t: 'text', x: 586, y: 146, s: 'area $F(s)$', col: 'dim', px: 19, at: 3 },
            { t: 'mover', x: 636.67, y: 220, r: 9, col: 'gold2', at: 3, until: 4 }, { t: 'text', x: 655, y: 212, s: '$s = \\tfrac12$, area $2$', col: 'gold2', px: 20, at: 3, until: 4 }, { t: 'mover', x: `570+133.333*(0.5+1.5*${upTo(7)}/7)`, y: `420-100/(0.5+1.5*${upTo(7)}/7)`, r: 9, col: 'gold2', at: 4 },
            { t: 'text', x: 760, y: 290, s: '$F = \\dfrac1s$', col: 'gold', px: 25, at: 5 }, { t: 'text', x: 500, y: 490, s: '$F(s) = \\displaystyle\\int_0^\\infty e^{-st}f(t)\\,dt$', al: 'c', col: 'gold2', px: 24, at: 6 } ] },
        { k: 'eq', h: 'The three lines you need',
          lines: ['\\mathcal L\\{1\\} = \\frac1s, \\qquad \\mathcal L\\{e^{at}\\} = \\frac{1}{s-a}', "\\mathcal L\\{f'\\} = \\Big[e^{-st}f\\Big]_0^\\infty + s\\int_0^\\infty e^{-st}f\\,dt = sF(s) - f(0)", "\\mathcal L\\{f''\\} = s^2F(s) - s\\,f(0) - f'(0)"], box: 1, at: [0, 3, 5],
          n: "One gives one over s. An exponential gives one over s minus a. And here's the whole trick. Integrate a derivative by parts: out comes s times F, minus the value at the start. So every derivative costs a factor of s. Twice, and it's s squared. In the eighteen eighties a former telegraph clerk, Oliver Heaviside, just treated d by d t as a number. Mathematicians complained. He asked whether he should refuse his dinner because he didn't understand digestion." },
        { k: 'calc', h: 'A tank', q: "A tank follows $y' + 2y = 6$ and starts at $y(0) = 7$. Find $y(t)$.",
          qn: "A tank follows y prime, plus two y, equals six, and starts at seven. Find y at any later time.",
          fig: [
            { t: 'graph', x: 620, y: 160, w: 270, h: 270, xr: [0, 2.6], yr: [0, 8], fns: [], dur: .6 }, { t: 'text', x: 606, y: 194, s: '$7$', al: 'r', col: 'gold', px: 21 }, { t: 'text', x: 606, y: 329, s: '$3$', al: 'r', col: 'blue', px: 21, step: 2 }, { t: 'circle', x: 620, y: f1(430 - 270 * 7 / 8), r: 7, fill: 'gold', col: 'gold' }, { t: 'text', x: 890, y: 455, s: 'time', al: 'r', col: 'dim', px: 18 }, { t: 'text', x: 640, y: 150, s: '$y$', col: 'dim', px: 21 },
            { t: 'line', x1: 620, y1: f1(430 - 270 * 3 / 8), x2: 890, y2: f1(430 - 270 * 3 / 8), col: 'blue', w: 2, dash: [7, 6], step: 2 }, { t: 'text', x: 885, y: 352, s: '$\\tfrac3s$: stays', al: 'r', col: 'blue', px: 21, step: 2 },
            { t: 'graph', x: 620, y: 160, w: 270, h: 270, xr: [0, 2.6], yr: [0, 8], acol: 'rgba(0,0,0,0)', fns: [{ f: '3+4*exp(-2*x)', col: 'gold', w: 4 }], dur: 2, step: 3 }, { t: 'text', x: 690, y: 240, s: '$\\tfrac{4}{s+2}$: dies', col: 'gold', px: 21, step: 3 } ],
          steps: [
            { s: '$sY - 7 + 2Y = \\dfrac6s$', why: "$y'$ becomes $sY - y(0)$", n: 'Transform every term. The seven walks in by itself.' },
            { s: '$Y = \\dfrac{7s+6}{s(s+2)}$', why: '$Y$ is an ordinary unknown now', n: 'No derivatives left. Collect Y and divide, as you did at school.' },
            { s: '$Y = \\dfrac3s + \\dfrac{4}{s+2}$', why: 'cover $s$: $\\tfrac62 = 3$. Cover $s+2$: $\\tfrac{-14+6}{-2} = 4$', n: 'Split it. Cover up s and put in zero: six over two, three. Cover up s plus two and put in minus two: minus eight over minus two, four.' },
            { s: '$y = 3 + 4e^{-2t}$', why: 'read each piece back', n: 'And read it back. Three stays, four dies away. At the start that makes seven, as it should.' } ] },
        { k: 'q', q: "$y'' + 9y = 0$ with $y(0) = 2$ and $y'(0) = 0$. What is $Y(s)$?",
          qn: 'Y double prime plus nine y equals zero. It starts at two, at rest. What is the transform, capital Y?',
          o: ['$\\dfrac{2s}{s^2+9}$', '$\\dfrac{2}{s^2+9}$', '$0$', '$\\dfrac{-2s}{s^2+9}$'], c: 0, a: '$Y = \\dfrac{2s}{s^2+9}$',
          w: ['$s^2Y - 2s - 0 + 9Y = 0$', '$2$ on top is a start speed of $2$, not a start at $2$', '$0$ forgets the start values altogether', '$-2s$ forgets that it changes sides'],
          an: 'Two s over s squared plus nine. The rule gives s squared Y, minus two s, minus nothing. A plain two on top would be a start speed. And zero is what you get when you forget the start.' },
      ] },

      { t: 'A map of crosses', sub: 'What dies, what swings, what grows', s: [
        { k: 'draw', h: 'Where the bottom is zero',
          n: "Look at the bottoms of those fractions. Where the bottom is zero, the fraction blows up, and we call that a pole. Mark it with a cross on a map of s. A cross at zero is a constant. At minus one, something dies like e to the minus t. At minus three it dies faster. And on the right? That grows without end. So the map tells you who survives, before you've worked out a single number.",
          items: [
            { t: 'rect', x: 70, y: 130, w: 330, h: 360, fill: 'rgba(159,224,182,.07)', col: 'rgba(0,0,0,0)', at: 7 }, { t: 'rect', x: 400, y: 130, w: 150, h: 360, fill: 'rgba(246,165,138,.12)', col: 'rgba(0,0,0,0)', at: 7 }, { t: 'text', x: 235, y: 160, s: 'these die out', al: 'c', col: 'green', px: 20, at: 7 }, { t: 'text', x: 475, y: 160, s: 'these grow', al: 'c', col: 'rose', px: 20, at: 7 },
            { t: 'arrow', x1: 70, y1: 310, x2: 555, y2: 310, col: 'axis', w: 2.4, at: 1 }, { t: 'arrow', x1: 400, y1: 490, x2: 400, y2: 122, col: 'axis', w: 2.4, at: 1 }, { t: 'text', x: 550, y: 336, s: 'real', al: 'r', col: 'dim', px: 18, at: 1 }, { t: 'text', x: 412, y: 474, s: 'imaginary', col: 'dim', px: 18, at: 1 },
            ...[[0, 'lime', 3, '$\\tfrac1s$', '$1$', '1'], [-1, 'gold', 4, '$\\tfrac{1}{s+1}$', '$e^{-t}$', 'exp(-x)'], [-3, 'blue', 5, '$\\tfrac{1}{s+3}$', '$e^{-3t}$', 'exp(-3*x)'], [1, 'rose', 6, '$\\tfrac{1}{s-1}$', '$e^{t}$', '0.12*exp(x)']].flatMap(([p, col, at, F, f, g], i) => { const y = 125 + 96 * i; return [...cross(400 + 95 * p, 310, { col, at }), { t: 'text', x: 400 + 95 * p + (p ? 0 : 24), y: 268, s: F, al: 'c', col, px: 23, at }, { t: 'graph', x: 640, y, w: 180, h: 66, xr: [0, 2.2], yr: [0, 1.15], fns: [{ f: g, col }], trace: { f: 0, x: '2.2*(0.18*t-floor(0.18*t))' }, at }, { t: 'text', x: 850, y: y + 34, s: f, col, px: 24, at }]; }),
            { t: 'text', x: 820, y: 505, s: 'time', al: 'r', col: 'dim', px: 18, at: 3 } ] },
        { k: 'draw', h: 'Turn down the friction',
          n: "Now a mass on a spring, with friction you can turn down. With plenty of it there are two crosses on the real axis, and the mass creeps home. Turn it down, and the crosses walk towards each other. Here they meet. That's the fastest way home without overshooting, and a good door closer is set near it. Less still, and they leave the axis, as a pair. Now it swings. How far left they sit says how fast it dies. How high up says how fast it swings.",
          items: [
            { t: 'arrow', x1: 70, y1: 320, x2: 535, y2: 320, col: 'axis', w: 2.4, at: 0 }, { t: 'arrow', x1: 480, y1: 480, x2: 480, y2: 150, col: 'axis', w: 2.4, at: 0 }, { t: 'text', x: 535, y: 345, s: 'real', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 468, y: 152, s: 'imaginary', al: 'r', col: 'dim', px: 18, at: 0 },
            { t: 'text', x: 80, y: 122, s: "$y'' + c\\,y' + 9y = 0$", col: 'ink', px: 24, at: 0 },
            { t: 'line', x1: 570, y1: 300, x2: 900, y2: 300, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 570, y1: 150, x2: 570, y2: 440, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 900, y: 325, s: 'time', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 582, y: 142, s: '$y$', col: 'dim', px: 20, at: 0 },
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [f1(480 - 120 * Math.sin(PI * i / 40)), f1(320 - 120 * Math.cos(PI * i / 40))]), col: 'dim', w: 1.8, dash: [6, 6], at: 5 },
            ...SPR('10', { at: 1, until: 2 }), ...SPR(`(10-4*${upTo(5)}/5)`, { at: 2, until: 5 }), ...SPR(`(6-4.8*${upTo(8)}/8)`, { at: 5 }),
            ...[['$c = 10$', 1, 2], ['$c = 6$', 3, 5], ['$c \\to 1.2$', 5, null]].map(([s, at, until]) => ({ t: 'text', x: 740, y: 142, s, al: 'c', col: 'gold2', px: 24, at, ...(until ? { until } : {}) })), { t: 'text', x: 740, y: 470, s: 'creeps', al: 'c', col: 'gold', px: 21, at: 1, until: 3 }, { t: 'text', x: 740, y: 470, s: 'as fast as it can without overshooting', al: 'c', col: 'gold', px: 19, at: 4, until: 5 }, { t: 'text', x: 740, y: 470, s: 'swings', al: 'c', col: 'gold', px: 21, at: 6 },
            { t: 'arrow', x1: 480, y1: 500, x2: 400, y2: 500, col: 'green', w: 3, at: 7 }, { t: 'text', x: 388, y: 500, s: 'left: how fast it dies', al: 'r', col: 'green', px: 19, at: 7 }, { t: 'arrow', x1: 505, y1: 312, x2: 505, y2: 208, col: 'violet', w: 3, at: 8 }, { t: 'text', x: 300, y: 178, s: 'up: how fast it swings', al: 'c', col: 'violet', px: 19, at: 8 } ] },
        { k: 'calc', h: 'A pair of crosses', q: "$y'' + 2y' + 10y = 0$ with $y(0) = 1$ and $y'(0) = 2$. Find $y(t)$.",
          qn: 'Y double prime, plus two y prime, plus ten y, equals zero. It starts at one, with speed two. Find y.',
          fig: [
            { t: 'graph', x: 620, y: 150, w: 270, h: 290, xr: [0, 4], yr: [-1, 1.5], fns: [], dur: .6 }, { t: 'text', x: 890, y: 350, s: 'time', al: 'r', col: 'dim', px: 18 }, { t: 'text', x: 640, y: 142, s: '$y$', col: 'dim', px: 21 }, { t: 'circle', x: 620, y: 208, r: 7, fill: 'gold', col: 'gold' }, { t: 'arrow', x1: 620, y1: 208, x2: 648, y2: 160, col: 'lime', w: 3.4 }, { t: 'text', x: 660, y: 170, s: 'speed $2$', col: 'lime', px: 19 },
            { t: 'graph', x: 620, y: 150, w: 270, h: 290, xr: [0, 4], yr: [-1, 1.5], acol: 'rgba(0,0,0,0)', fns: [{ f: '1.41421*exp(-x)', col: 'green', dash: [7, 6], w: 2 }, { f: '-1.41421*exp(-x)', a: .35, col: 'green', dash: [7, 6], w: 2 }], step: 4 }, { t: 'graph', x: 620, y: 150, w: 270, h: 290, xr: [0, 4], yr: [-1, 1.5], acol: 'rgba(0,0,0,0)', fns: [{ f: 'exp(-x)*(cos(3*x)+sin(3*x))', col: 'gold', w: 4 }], dur: 2.4, step: 4 } ],
          steps: [
            { s: '$s^2Y - s - 2 + 2(sY - 1) + 10Y = 0$', why: 'both start values come in', n: 'Transform. Mind the second derivative: it takes away s times one, and two.' },
            { s: '$Y = \\dfrac{s+4}{s^2+2s+10}$', why: 'collect $Y$', n: 'Solve for Y. The top is s plus four.' },
            { s: '$s^2 + 2s + 10 = (s+1)^2 + 3^2$', why: 'never hunt for complex factors', n: "Don't factorise the bottom. Complete the square. The crosses are at minus one, plus and minus three i." },
            { s: '$Y = \\dfrac{(s+1)+3}{(s+1)^2+3^2}$', why: '$\\tfrac{s}{s^2+9} \\to \\cos 3t$, $\\ \\tfrac{3}{s^2+9} \\to \\sin 3t$', n: 'Now write the top to match: s plus one, and three. That is the cosine shape, plus the sine shape, both moved by one.' },
            { s: '$y = e^{-t}(\\cos 3t + \\sin 3t)$', why: '$s$ moved by $1$: a factor $e^{-t}$', n: 'Moving s by one means a factor e to the minus t. So it swings at three, and dies at one. The crosses said so two steps ago.' } ] },
        { k: 'tip', warn: true, h: 'The end of the story', wrong: '$F = \\dfrac{1}{s^2+1}$ and $sF(s) \\to 0$, so $f$ settles at $0$.',
          p: 'Final value: $\\displaystyle\\lim_{t\\to\\infty} f = \\lim_{s\\to0} sF(s)$, but only if every cross of $sF$ lies on the left. Here they sit at $\\pm i$: this is $\\sin t$, and it never settles.',
          n: "There's a lovely shortcut: the final value is s times F, at s equals zero. Here it says zero. Wrong! This is a sine, and it swings for ever. The rule only works when every cross of s F is on the left. Look at the map first." },
        { k: 'q', q: 'The crosses of $Y$ sit at $0$ and at $-1 \\pm 4i$. What does $y$ do?',
          qn: 'The crosses of capital Y sit at zero, and at minus one plus and minus four i. What does y do?',
          o: ['It swings for ever', 'It rings, and settles at a constant', 'It grows', 'It creeps to $0$ without swinging'], c: 1, a: 'It rings, and settles at a constant',
          w: ['$0$ gives a constant that stays', '$-1 \\pm 4i$ gives $e^{-t}\\cos 4t$ and $e^{-t}\\sin 4t$: ringing that dies', 'Swinging for ever needs crosses on the vertical axis'],
          an: 'It rings, then settles. The cross at zero is a constant that stays. The pair swings four radians a second, but it sits left of the axis, so it dies.' },
      ] },

      { t: 'Switches and kicks', sub: 'What the transform likes best', s: [
        { k: 'draw', h: 'On for two hours',
          n: "A leaky tank fills along this curve when you switch the pump on. Now run the pump for two hours only. How do you write that down? As two pumps. One starts now and never stops. The other starts two hours later, and takes away just as much. Its answer is the same curve, turned over and slid along by two. Add them, and there's the whole story: filling, then emptying. In the transform, sliding by a is one factor, e to the minus a s.",
          items: [
            { t: 'line', x1: 80, y1: 312, x2: 590, y2: 312, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 80, y1: 125, x2: 80, y2: 495, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 590, y: 336, s: 'hours', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 94, y: 126, s: 'level', col: 'dim', px: 18, at: 0 },
            { t: 'path', pts: curve(fill, 0, 8, TX, TY), col: 'blue', w: 3.4, at: 0, dur: 2.4 }, { t: 'text', x: 400, y: 128, s: 'pump on', col: 'blue', px: 20, at: 0 }, { t: 'line', x1: TX(2), y1: 125, x2: TX(2), y2: 495, col: 'dim', w: 1.8, dash: [6, 6], at: 1 }, { t: 'text', x: TX(2) - 10, y: 336, s: '$2$', al: 'r', col: 'dim', px: 20, at: 1 },
            ...moving(40, v => [`${f1(80 + 62 * 6 * v)}+62*${SH}`, f1(TY(-fill(6 * v)))], { col: 'rose', w: 3.4, at: 6 }), { t: 'text', x: 300, y: 405, s: 'minus, and later', col: 'rose', px: 20, at: 6 },
            { t: 'path', pts: curve(x => x < 2 ? fill(x) : fill(x) - fill(x - 2), 0, 8, TX, TY, 160), col: 'gold', w: 5, at: 7, dur: 3 }, { t: 'text', x: 300, y: 238, s: 'the sum', col: 'gold', px: 21, at: 7 },
            { t: 'text', x: 612, y: 152, s: "$V' + V = 5$", col: 'blue', px: 23, at: 0 }, { t: 'text', x: 612, y: 218, s: '$\\dfrac{5}{s(s+1)}$', col: 'blue', px: 24, at: 4 }, { t: 'text', x: 612, y: 296, s: '$-\\;e^{-2s}\\,\\dfrac{5}{s(s+1)}$', col: 'rose', px: 24, at: 8 },
            { t: 'text', x: 612, y: 384, s: 'slide by $a$:', col: 'gold2', px: 21, at: 8 }, { t: 'text', x: 612, y: 428, s: '$f(t-a)\\;\\to\\; e^{-as}F(s)$', col: 'gold2', px: 23, at: 8 } ] },
        { k: 'draw', h: 'Hit it once',
          n: "Now hit something. Squeeze a push into less and less time, but keep its area at one. In the end it's a kick with no width at all: the impulse. Its transform is simply one. So hit a tuning fork, and its answer is its own fraction, times one. One blow, and you've heard its whole character.",
          items: [
            { t: 'line', x1: 80, y1: 450, x2: 430, y2: 450, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 110, y1: 470, x2: 110, y2: 130, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 430, y: 475, s: 'time', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 124, y: 130, s: 'push', col: 'dim', px: 18, at: 0 },
            ...(() => { const w = `(2*exp(-0.42*${upTo(6)}))`, R = `110+140*${w}`, Y = `450-46/${w}`; return [...Array.from({ length: 24 }, (_, i) => ({ t: 'line', x1: `110+140*${w}*${f4((i + .5) / 24)}`, y1: 450, x2: `110+140*${w}*${f4((i + .5) / 24)}`, y2: Y, col: 'rgba(228,238,178,.2)', w: 10, dur: .1, at: 1 })), { t: 'line', x1: 110, y1: Y, x2: R, y2: Y, col: 'lime', w: 4, dur: .1, at: 1 }, { t: 'line', x1: R, y1: 450, x2: R, y2: Y, col: 'lime', w: 4, dur: .1, at: 1 }, { t: 'line', x1: 110, y1: 450, x2: 110, y2: Y, col: 'lime', w: 4, dur: .1, at: 1 }]; })(),
            { t: 'text', x: 270, y: 250, s: 'area always $1$', col: 'lime', px: 21, at: 1.4 }, { t: 'text', x: 270, y: 300, s: '$\\mathcal L\\{\\delta\\} = 1$', col: 'gold2', px: 27, at: 3 },
            ...[[-1, 560], [1, 620]].flatMap(([d, x]) => [{ t: 'line', x1: x, y1: 330, x2: x, y2: 170, col: 'ink', w: 11, at: 3.6, until: 4.5 }, { t: 'line', x1: x, y1: 330, x2: `${x}+${d * 7}*exp(-0.25*t)*sin(15*t)`, y2: 170, col: 'ink', w: 11, dur: .1, at: 4.5 }]), { t: 'path', pts: Array.from({ length: 21 }, (_, i) => [f1(590 - 30 * Math.cos(PI * i / 20)), f1(330 + 30 * Math.sin(PI * i / 20))]), col: 'ink', w: 11, at: 3.6 }, { t: 'line', x1: 590, y1: 362, x2: 590, y2: 450, col: 'ink', w: 12, at: 3.6 },
            { t: 'art', x: `520-30*exp(-1.5*t)*(1-cos(3*t))`, y: 190, paths: [{ d: 'M-16 -14L26 -14L26 14L-16 14Z', fill: 'rose', col: 'rose', w: 2 }, { d: 'M0 14L0 84', col: 'rose', w: 7 }], at: 4.2 },
            { t: 'graph', x: 680, y: 180, w: 220, h: 170, xr: [0, 10], yr: [-1.05, 1.05], fns: [{ f: 'exp(-0.25*x)*sin(5*x)', col: 'gold' }], at: 4.5, dur: 5 }, { t: 'text', x: 900, y: 372, s: 'time', al: 'r', col: 'dim', px: 18, at: 4.5 }, { t: 'text', x: 790, y: 425, s: '$Y = G(s)\\cdot 1$', al: 'c', col: 'gold', px: 26, at: 4.5 } ] },
        { k: 'q', q: 'A mass of $4$ kg rests on a spring with $k = 100\\,\\text{N m}^{-1}$. A hammer gives it a blow of $6\\,\\text{N s}$. How far does it swing?',
          qn: 'A four kilogram mass rests on a spring of a hundred newtons per metre. A hammer gives it a blow of six newton seconds. How far does it swing?',
          o: ['$0.06\\,\\text{m}$', '$0.3\\,\\text{m}$', '$1.2\\,\\text{m}$', '$1.5\\,\\text{m}$'], c: 1, a: '$0.3\\,\\text{m}$',
          w: ['$(4s^2+100)X = 6$, so $X = \\dfrac{6}{4(s^2+25)} = 0.3\\cdot\\dfrac{5}{s^2+25}$: $\\ x = 0.3\\sin 5t$', '$1.5$ is the speed after the blow, $6 \\div 4$', '$1.2$ forgets the mass, $0.06$ treats the blow as a steady push'],
          an: "Zero point three metres. Four s squared plus a hundred, times X, equals six. That's zero point three, times sine of five t. One point five is the speed just after the blow: a kick is a jump in speed. And six over a hundred treats the blow as a steady push." },
        { k: 'draw', h: 'Any push is many kicks',
          n: "Why does one kick tell you everything? Because you can cut any push into kicks. Each one sets off its own dying tail. Add up all the tails, and you have the answer. That sum is called a convolution. It's an ugly integral in time. In the transform it's one multiplication: what the machine does, times what you put in.",
          items: [
            { t: 'line', x1: 110, y1: 250, x2: 790, y2: 250, col: 'axis', w: 2, at: 0 }, { t: 'path', pts: curve(push, 0, 4, CX, v => 250 - 110 * v), col: 'lime', w: 3.4, at: 0 }, { t: 'text', x: 520, y: 150, s: 'what you put in, $f$', col: 'lime', px: 20, at: 0 },
            ...Array.from({ length: 16 }, (_, i) => { const x = (i + .5) / 4, v = push(x); return [{ t: 'rect', x: f1(CX(i / 4)) + 2, y: f1(250 - 110 * v), w: 20, h: f1(110 * v), fill: 'rgba(228,238,178,.3)', col: 'lime', lw: 1.4, at: 1 + i * .05, dur: .5 }, { t: 'path', pts: [[f1(CX(x)), KY(0)], ...curve(u => v * .25 * Math.exp(-(u - x)), x, 7, CX, KY, 50)], col: 'blue', w: 2, at: 2 + i * .055, dur: 1 }]; }).flat(),
            { t: 'line', x1: 110, y1: 478, x2: 790, y2: 478, col: 'axis', w: 2, at: 2 }, { t: 'text', x: 790, y: 503, s: 'time', al: 'r', col: 'dim', px: 18, at: 2 }, { t: 'text', x: 130, y: 405, s: 'tails', col: 'blue', px: 20, at: 2 },
            { t: 'path', pts: sol, col: 'gold', w: 5, at: 3, dur: 3.4 }, { t: 'text', x: 560, y: 330, s: 'all of them together', col: 'gold', px: 20, at: 3 }, { t: 'text', x: 740, y: 205, s: '$y = \\displaystyle\\int_0^t h(t-\\tau)f(\\tau)\\,d\\tau$', al: 'c', col: 'dim', px: 20, at: 4 }, { t: 'text', x: 795, y: 400, s: '$Y = G(s)\\,F(s)$', al: 'c', col: 'gold2', px: 27, at: 6 } ] },
      ] },

      { t: 'One fraction, every rhythm', sub: 'Resonance on the map', s: [
        { k: 'eq', h: 'The transfer function',
          lines: ["m\\,y'' + c\\,y' + k\\,y = f \\;\\Rightarrow\\; (ms^2 + cs + k)\\,Y = F", 'G(s) = \\frac YF = \\frac{1}{ms^2+cs+k}', 's = i\\omega:\\qquad \\text{gain} = |G(i\\omega)|'], box: 1, at: [0, 1, 3],
          n: "Start at rest, and the whole machine is one fraction: what comes out over what goes in. It's called the transfer function, G. Now push it with a steady rhythm, omega. Put in s equals i omega, and the size of G tells you how strongly it answers." },
        { k: 'draw', h: 'Walk up the axis',
          n: "And you can see that on the map. Here's a mass on a spring with little friction, so the crosses sit close to the axis. Your rhythm is a point on the axis. Measure its distance to each cross, multiply, and turn it over: that's the gain. Now walk up, from slow to fast. Near the cross one distance almost vanishes, and the gain shoots up. That's resonance. Past it, hardly anything happens. The closer the cross, the sharper the peak.",
          items: [
            { t: 'arrow', x1: 110, y1: 330, x2: 400, y2: 330, col: 'axis', w: 2.4, at: 0 }, { t: 'arrow', x1: 300, y1: 490, x2: 300, y2: 108, col: 'axis', w: 2.4, at: 0 }, { t: 'text', x: 400, y: 355, s: 'real', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 328, y: 118, s: 'imaginary', col: 'dim', px: 18, at: 0 },
            ...cross(300 - 18, f1(330 - 45 * PI2), { at: 1 }), ...cross(300 - 18, f1(330 + 45 * PI2), { at: 1 }), { t: 'text', x: 110, y: 196, s: '$-0.4 + 3i$', col: 'blue', px: 21, at: 1 }, { t: 'text', x: 110, y: 464, s: '$-0.4 - 3i$', col: 'blue', px: 21, at: 1 },
            { t: 'mover', x: 300, y: 330, r: 9, col: 'lime', at: 2, until: 4 }, { t: 'text', x: 322, y: 310, s: '$i\\omega$', col: 'lime', px: 23, at: 2, until: 4 }, ...[-1, 1].flatMap(d => [{ t: 'line', x1: 300, y1: 330, x2: 282, y2: f1(330 + d * 45 * PI2), col: 'lime', w: 3, at: 3, until: 4 }, { t: 'line', x1: 300, y1: `330-45*${OM}`, x2: 282, y2: f1(330 + d * 45 * PI2), col: 'lime', w: 3, at: 4, dur: .1 }]), { t: 'mover', x: 300, y: `330-45*${OM}`, r: 9, col: 'lime', at: 4 },
            { t: 'line', x1: 500, y1: 450, x2: 900, y2: 450, col: 'axis', w: 2, at: 3 }, { t: 'line', x1: 500, y1: 450, x2: 500, y2: 125, col: 'axis', w: 2, at: 3 }, { t: 'text', x: 900, y: 500, s: 'rhythm $\\omega$', al: 'r', col: 'dim', px: 19, at: 3 }, { t: 'text', x: 514, y: 130, s: 'gain', col: 'dim', px: 19, at: 3 },
            { t: 'mover', x: `500+80*${OM}`, y: GY(OM), r: 9, col: 'gold', trail: 14, at: 4 }, { t: 'path', pts: curve(w => 1 / Math.sqrt((9 - w * w) ** 2 + .64 * w * w), 0, 4.7, w => 500 + 80 * w, v => 450 - 780 * v, 140), col: 'gold', w: 3.6, at: 7, dur: 2 }, { t: 'line', x1: 740, y1: 445, x2: 740, y2: 456, col: 'dim', w: 2, at: 4 }, { t: 'text', x: 740, y: 474, s: '$3$', al: 'c', col: 'dim', px: 20, at: 4 }, { t: 'text', x: 765, y: 150, s: 'resonance', col: 'rose', px: 21, at: 6 },
            { t: 'text', x: 545, y: 205, s: '$\\dfrac{1}{d_1\\,d_2}$', col: 'gold2', px: 25, at: 3 } ] },
        { k: 'q', q: "$m = 2$, $c = 0.5$, $k = 200$. You push at the natural rhythm. How many times further does it move than under a steady push of the same size?",
          qn: 'A mass of two, friction zero point five, a spring of two hundred. You push at the natural rhythm. How many times further does it move than under a steady push of the same size?',
          o: ['$0.2$ times', '$20$ times', '$40$ times', '$400$ times'], c: 2, a: '$40$ times',
          w: ['$\\omega_0 = \\sqrt{200/2} = 10$', 'There $ms^2$ and $k$ cancel: gain $\\tfrac{1}{c\\,\\omega_0} = 0.2$. Steady: $\\tfrac1k = 0.005$', '$0.2$ is the gain itself; $20$ is $\\omega_0/c$ and forgets the mass'],
          an: 'Forty times. The natural rhythm is ten. There the mass and the spring cancel, and only friction is left: the gain is one over five, zero point two. A steady push gives one over two hundred. Divide, and you get forty.' },
      ] },

      { t: 'Loops that shake', sub: 'Back to the shower', s: [
        { k: 'draw', h: 'Measure, compare, correct',
          n: "Here's what a thermostat, an autopilot and you in the shower have in common. Compare what you want with what you've got. Push back, K times the error. K is called the gain. The push goes through the machine, G. And the result comes round again. Solve for y, and the bottom of the fraction is one plus K G. Where that's zero, you find the new crosses. So K moves them.",
          items: [
            { t: 'flow', close: 1, pts: [[330, 330], [330, 210], [900, 210], [900, 330]], speed: 110, n: 14, r: 4, col: 'gold2', at: 5.6 },
            { t: 'boxes', px: 21, list: [{ x: 330, y: 210, w: 150, h: 76, s: 'compare', col: 'lime', at: 1 }, { x: 550, y: 210, w: 150, h: 76, s: 'push K times', col: 'rose', at: 2 }, { x: 770, y: 210, w: 150, h: 76, s: 'machine G', col: 'blue', at: 4 }], at: 1 },
            { t: 'arrow', x1: 110, y1: 210, x2: 248, y2: 210, col: 'lime', at: 1 }, { t: 'text', x: 110, y: 182, s: 'want $r$', col: 'lime', px: 21, at: 1 }, { t: 'arrow', x1: 408, y1: 210, x2: 470, y2: 210, col: 'dim', at: 2 }, { t: 'text', x: 440, y: 152, s: 'error $r - y$', al: 'c', col: 'ink', px: 20, at: 2 }, { t: 'arrow', x1: 628, y1: 210, x2: 690, y2: 210, col: 'dim', at: 4 }, { t: 'path', pts: [[848, 210], [900, 210], [900, 330], [330, 330], [330, 262]], col: 'gold', w: 3, at: 5 }, { t: 'arrow', x1: 330, y1: 290, x2: 330, y2: 252, col: 'gold', at: 5.5 }, { t: 'text', x: 615, y: 310, s: 'got $y$', al: 'c', col: 'gold', px: 21, at: 5 },
            { t: 'text', x: 480, y: 400, s: '$Y = KG\\,(R - Y)\\quad\\Rightarrow\\quad Y = \\dfrac{KG}{1+KG}\\,R$', al: 'c', col: 'gold2', px: 25, at: 6 }, { t: 'text', x: 480, y: 482, s: 'new crosses: $\\;1 + K\\,G(s) = 0$', al: 'c', col: 'blue', px: 25, at: 7 } ] },
        { k: 'draw', h: 'Turn up the gain',
          n: "Take a machine with three crosses: at zero, minus one and minus two. Now turn up K. Two of them meet, leave the axis and head to the right. It answers faster, but it starts to ring. At K equal to six they sit exactly on the vertical axis, and it shakes for ever. A little more, and the shaking grows until something breaks. So that's the test: every cross on the left, or you're in trouble.",
          items: [
            { t: 'rect', x: 380, y: 118, w: 90, h: 330, fill: 'rgba(246,165,138,.13)', col: 'rgba(0,0,0,0)', at: 4 }, { t: 'arrow', x1: 20, y1: 280, x2: 475, y2: 280, col: 'axis', w: 2.4, at: 0 }, { t: 'arrow', x1: 380, y1: 448, x2: 380, y2: 112, col: 'axis', w: 2.4, at: 0 }, { t: 'text', x: 475, y: 305, s: 'real', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 366, y: 432, s: 'imaginary', al: 'r', col: 'dim', px: 18, at: 0 },
            ...[[-1, '$-1$'], [-2, '$-2$']].map(([x, s]) => ({ t: 'text', x: 380 + 110 * x, y: 308, s, al: 'c', col: 'dim', px: 19, at: 0 })), { t: 'text', x: 40, y: 130, s: '$\\dfrac{K}{s(s+1)(s+2)}$', col: 'ink', px: 23, at: 0 },
            { t: 'line', x1: 560, y1: 280, x2: 900, y2: 280, col: 'axis', w: 2, at: .5 }, { t: 'line', x1: 560, y1: 130, x2: 560, y2: 430, col: 'axis', w: 2, at: .5 }, { t: 'text', x: 900, y: 455, s: 'time', al: 'r', col: 'dim', px: 18, at: .5 }, { t: 'text', x: 574, y: 130, s: 'error', col: 'dim', px: 18, at: .5 },
            { t: 'line', x1: 130, y1: 492, x2: 750, y2: 492, col: 'dim', w: 4, at: 1 }, { t: 'text', x: 112, y: 492, s: '$K$', al: 'r', col: 'lime', px: 24, at: 1 }, { t: 'line', x1: 502, y1: 480, x2: 502, y2: 504, col: 'rose', w: 4, at: 4 }, { t: 'text', x: 502, y: 522, s: '$6$', al: 'c', col: 'rose', px: 20, at: 4 },
            ...cross(380, 280, { at: 0, until: 1 }), ...cross(270, 280, { at: 0, until: 1 }), ...cross(160, 280, { at: 0, until: 1 }), ...LOOP(`(2+${upTo(12)}/12)`, { at: 1, until: 5 }), ...LOOP(`(3+0.1*${upTo(4)}/4)`, { at: 5 }),
            { t: 'text', x: 740, y: 120, s: 'shakes for ever', al: 'c', col: 'rose', px: 21, at: 4, until: 5 }, { t: 'text', x: 740, y: 120, s: 'grows', al: 'c', col: 'rose', px: 21, at: 5 } ] },
        { k: 'calc', h: 'The shower, solved', q: "You turn the tap at a rate of $K$ times the error, and the water arrives $10$ s later: $y'(t) = -K\\,y(t-10)$, where $y$ says how much too hot it is. For which $K$ does it swing for ever, and how long is one swing?",
          qn: 'Let y say how much too hot the water is. You turn the tap at K times the error, and it arrives ten seconds later. So y prime is minus K times the y of ten seconds ago. For which K does it swing for ever, and how long is one swing?',
          fig: [
            { t: 'circle', x: 740, y: 290, r: 120, col: 'dim', w: 2 }, { t: 'line', x1: 590, y1: 290, x2: 895, y2: 290, col: 'axis', w: 2 }, { t: 'line', x1: 740, y1: 140, x2: 740, y2: 440, col: 'axis', w: 2 }, { t: 'text', x: 872, y: 312, s: '$1$', col: 'dim', px: 20 }, { t: 'text', x: 752, y: 430, s: '$-i$', col: 'dim', px: 20 }, { t: 'text', x: 752, y: 152, s: '$i$', col: 'dim', px: 20 },
            { t: 'arrow', x1: 740, y1: 290, x2: `740+120*cos(1.5708*${upTo(4)}/4)`, y2: `290+120*sin(1.5708*${upTo(4)}/4)`, col: 'gold', w: 5, dur: .3, step: 3 }, { t: 'angle', x: 740, y: 290, r: 44, a0: 0, a1: -PI / 2, col: 'violet', step: 3 }, { t: 'text', x: 782, y: 338, s: '$10\\,\\omega$', col: 'violet', px: 21, step: 3 }, { t: 'text', x: 735, y: 470, s: '$e^{-10i\\omega}$ turns clockwise', al: 'c', col: 'gold', px: 20, step: 3 } ],
          steps: [
            { s: '$s + Ke^{-10s} = 0$', why: 'a delay of $10$ is a factor $e^{-10s}$; the start only changes the top', n: 'Transform. The delay becomes e to the minus ten s, and the bottom is s plus K times that. Its zeros are the crosses.' },
            { s: '$i\\omega = -Ke^{-10i\\omega}$', why: 'on the axis: neither dying nor growing', n: 'Swinging for ever means a cross on the vertical axis. So put in i omega.' },
            { s: '$\\omega = K$', why: 'sizes: $|e^{-10i\\omega}| = 1$', n: 'Compare the sizes. An exponential with an imaginary power has size one. So omega equals K.' },
            { s: '$e^{-10i\\omega} = -i \\;\\Rightarrow\\; 10\\,\\omega = \\dfrac\\pi2$', why: 'directions', n: 'Then compare directions. This arrow has to point to minus i. That is a quarter turn, so ten omega is pi over two.' },
            { s: '$K = \\omega = \\dfrac{\\pi}{20} = 0.157, \\qquad \\dfrac{2\\pi}{\\omega} = 40\\,\\text{s}$', why: 'one swing is four delays', n: 'So omega, and K, are pi over twenty: zero point one five seven per second. One swing takes two pi over omega: forty seconds. At the edge it is always four times the delay.' } ] },
        { k: 'q', q: "You can't shorten the pipe. What stops the swinging?",
          o: ['Turning the tap faster', 'Turning the tap more slowly', 'A more exact thermometer', 'Nothing can'], c: 1, a: 'Turning the tap more slowly',
          w: ['A smaller $K$ moves the crosses back to the left: here $K < 0.157$', 'Faster means a larger $K$: the swings grow', 'An exact thermometer still tells you old news'],
          an: "Turn it more slowly. A smaller K puts the crosses back on the left, and the swings die. Turning faster is what everybody does, and it makes them grow. And the best thermometer in the world still brings you old news." },
      ] },

      { t: 'Exam practice', sub: 'Four steps, and one loop', s: [
        { k: 'tip', h: 'Name your four steps',
          p: '1. Transform, start values included. 2. Solve for $Y$. 3. Split into known shapes: cover up, or complete the square. 4. Read back. Then check $y(0)$.',
          n: "Exam tip: write down the four steps. Transform, solve for Y, split, read back. Most marks get lost in step three, or with a forgotten start value. So check y of zero at the end. It takes five seconds." },
        { k: 'tip', more: true, h: 'Throw the gain away',
          p: 'An amplifier has gain $A = 10\\,000$. Feed $\\tfrac1{100}$ of the output back: $\\dfrac{A}{1 + A/100} = 99.0$. Let $A$ fall to $5\\,000$: still $98.0$. The loop now depends on the resistors, not on the amplifier.',
          n: "In nineteen twenty seven Harold Black, on a ferry to work, had an idea that looks mad: throw most of an amplifier's gain away. Feed a hundredth of the output back. Ten thousand becomes ninety nine. But now let the amplifier lose half its strength. You still get ninety eight. That's why feedback is everywhere, and why it pays to know when it shakes." },
        { k: 'xq', ctx: 'A machine with $G(s) = \\dfrac{1}{s(s+1)(s+5)}$ is put in a feedback loop with gain $K > 0$, so that $Y = \\dfrac{KG}{1+KG}\\,R$.',
          ctxn: 'A machine has G equal to one over s, times s plus one, times s plus five. It is put in a feedback loop with a positive gain K.',
          parts: [
            { q: 'Show that the poles of the loop satisfy $s^3 + 6s^2 + 5s + K = 0$.', qn: 'Show that the poles of the loop satisfy s cubed, plus six s squared, plus five s, plus K, equals zero.', m: 2, a: ['M1 $1 + KG = 0$, so $s(s+1)(s+5) + K = 0$', 'A1 multiplied out: $s^3+6s^2+5s+K = 0$'],
              an: 'One plus K G is zero. Multiply by the bottom of G, and expand.' },
            { q: 'Find the $K$ at which the loop shakes for ever, and the period.', qn: 'Find the gain at which the loop shakes for ever, and the period of the shaking.', m: 4, a: ['M1 put $s = i\\omega$: $-i\\omega^3 - 6\\omega^2 + 5i\\omega + K = 0$', 'A1 imaginary part: $\\omega^2 = 5$', 'A1 real part: $K = 6\\omega^2 = 30$', 'A1 period $\\dfrac{2\\pi}{\\sqrt5} = 2.81$ s'], w: 'Say why: poles on the axis neither die nor grow.',
              an: 'Put in i omega, and split. The imaginary part gives omega squared equals five. The real part gives K equals six times five, thirty. The period is two pi over root five: two point eight one seconds.' },
            { q: 'The input is a step, $R = \\tfrac1s$. Find the final value of $y$ for $K = 10$. Why must you not use the same rule for $K = 40$?', qn: 'The input is a step of one. Find the final value for K equal to ten. And why must you not use the same rule for K equal to forty?', m: 3,
              a: ['M1 $sY = \\dfrac{K}{s^3+6s^2+5s+K}$', 'A1 at $s = 0$: $\\ y \\to 1$', 'B1 $K = 40 > 30$: two poles on the right, so nothing settles'], w: 'The formula would still print $1$. That is the danger.',
              an: 'S times Y is K over that cubic, and at s equals zero it is one. So the loop gets exactly what it wants. But forty is above thirty. Two crosses are on the right, and nothing settles. The formula still says one. It has no idea.' } ] },
        { k: 'sum', h: 'What to take with you',
          p: ["$\\mathcal L\\{f'\\} = sF - f(0)$: a derivative is a factor $s$", 'A cross at $p$ gives $e^{pt}$: left dies, right grows, up swings', 'A delay is $e^{-as}$, a kick is $1$', '$Y = G\\,F$: one fraction is the whole machine', 'A loop holds when every zero of $1 + KG$ is on the left'],
          n: "So: transform, and the calculus is gone. Find the crosses, and you know what will happen. Left dies, right grows, up swings. A kick is one, a delay is an exponential, and a machine is a fraction. And next time the shower plays up, turn the tap a little, and count to ten." },
      ] },
    ],
  });
})();
