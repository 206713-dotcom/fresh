// Fourier Series and Waves, topic 1: Sums of waves. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the shape we start from blue, sums and answers gold, single waves lime, the second sound and what goes wrong rose, arrows violet.
(function () {
  const PI = Math.PI, TAU = 2 * PI, f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4), FILL = 'rgba(140,200,255,.28)', GFILL = 'rgba(232,189,98,.3)';
  const upTo = T => `((t+${T}-abs(t-${T}))/2)`;                    // time that stops at T
  const pathOf = (N, P, more) => Object.assign({ t: 'path', pts: Array.from({ length: N + 1 }, (_, i) => P(i / N).map(f1)), w: 3.4 }, more);
  // a curve that moves: short lines whose ends are expressions in t
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 3.6, dur: .1 }, more)); };
  const T = (x, y, s, col, px, at, more) => Object.assign({ t: 'text', x, y, s, col, px, at }, more);
  // the two sounds: the same odd waves, 1/n each, as sines or as cosines
  const odd = (N, h) => { let s = 0; for (let n = 1; n <= N; n += 2) s += h(n) / n; return s * 4 / PI; };
  const sq = (x, N) => odd(N, n => Math.sin(n * x)), sp = (x, N) => odd(N, n => Math.cos(n * x));
  // the heart: eight arrows, a i e^(i n t)
  const HEART = [[12.5, -1], [-3, -3], [-2.5, -2], [-2.5, 2], [1, 3], [.5, 1], [-.5, 4], [-.5, -4]], HS = 12, HX = 290, HY = 292, HW = .5;
  const hx = (k, th) => `${HX}-(${HEART.slice(0, k).map(([a, n]) => `(${f4(a * HS)})*sin(${n}*${th})`).join('+') || '0'})`, hy = (k, th) => `${HY}-(${HEART.slice(0, k).map(([a, n]) => `(${f4(a * HS)})*cos(${n}*${th})`).join('+') || '0'})`;
  const PX = th => `${HX}+${16 * HS}*sin(${th})^3`, PY = th => `${HY}-${HS}*(13*cos(${th})-5*cos(2*${th})-2*cos(3*${th})-cos(4*${th}))`;
  const heart = Array.from({ length: 100 }, (_, i) => { const a = f4(i / 100 * TAU), b = f4((i + 1) / 100 * TAU), th = c => `((${HW}*t+${c}-abs(${HW}*t-${c}))/2)`; return { t: 'line', x1: PX(th(a)), y1: PY(th(a)), x2: PX(th(b)), y2: PY(th(b)), col: 'gold', w: 4, dur: .1 }; });
  // pulses: one length, then shrinking from 0.4 ms to 0.1 ms, with their lines at 0, 1, 2 ... 20 kHz
  const DD = `(0.4-0.15*(1-cos(pi*${upTo(7)}/7)))`, line0 = n => f1(90 + 39 * n), sinc = v => v ? Math.abs(Math.sin(PI * v) / (PI * v)) : 1;
  const pulse = (d, more) => [0, 1, 2].flatMap(i => { const c = 200 + 280 * i, l = `${c}-140*${d}`, r = `${c}+140*${d}`; return [[l, 215, l, 145], [l, 145, r, 145], [r, 145, r, 215], [i ? `${c - 280}+140*${d}` : '60', 215, l, 215]].concat(i === 2 ? [[r, 215, '900', 215]] : []).map(q => Object.assign({ t: 'line', x1: q[0], y1: q[1], x2: q[2], y2: q[3], col: 'blue', w: 3.4, dur: .3 }, more)); });
  const lines = (h, more) => Array.from({ length: 21 }, (_, n) => Object.assign({ t: 'line', x1: line0(n), y1: 470, x2: line0(n), y2: h(n), col: 'gold', w: 6, dur: .3 }, more));
  // the second sound out of the first: every arrow turned through the same angle
  const PHI = `(pi/4*(1-cos(pi*${upTo(8)}/8)))`, XS = v => f1(80 + 800 * v);
  const morph = moving(200, v => [XS(v), `245-(${f4(38 * sq(v * 2 * TAU, 29))})*cos(${PHI})-(${f4(38 * sp(v * 2 * TAU, 29))})*sin(${PHI})`], {});
  const AR = [[1, 170], [3, 390], [5, 590], [7, 780]];

  BVL.add('fo-t1', {
    title: 'Sums of waves',
    intro: 'Two sounds that look nothing alike and sound the same. Behind both is one list of numbers: how much of each wave is inside. Here is how to find that list, what it is good for, and why a wave is best drawn as an arrow that turns.',
    chapters: [
      { t: 'Two sounds, one list', sub: 'What your ear keeps', s: [
        { k: 'draw', h: 'Which one is which?',
          n: "Here are two sounds on a screen. The first is square: up, flat, down, flat. The second is all spikes. They look like strangers. Now play both at the same pitch, and you'd struggle to tell them apart. Both are built from the same waves, in the same amounts, and the amounts are nearly all an ear cares about. By the end, you'll turn one into the other.",
          items: [
            { t: 'line', x1: 80, y1: 180, x2: 880, y2: 180, col: 'axis', w: 1.6, at: 0 }, { t: 'line', x1: 80, y1: 390, x2: 880, y2: 390, col: 'axis', w: 1.6, at: 0 },
            pathOf(500, v => [XS(v), 180 - 42 * sq(v * 2 * TAU, 39)], { col: 'blue', at: 1, dur: 2.4 }), pathOf(700, v => [XS(v), 390 - 36 * sp(v * 2 * TAU, 39)], { col: 'rose', at: 2, dur: 2.4 }),
            ...[[180, 'blue', 4], [390, 'rose', 4]].map(([y, col, at]) => ({ t: 'line', x1: '80+800*(t/5-floor(t/5))', y1: y - 60, x2: '80+800*(t/5-floor(t/5))', y2: y + 60, col, w: 2, dash: [5, 5], at, dur: .2 })),
            T(895, 180, 'time', 'dim', 17, 0), T(895, 390, 'time', 'dim', 17, 0),
            T(480, 518, 'the same waves, in the same amounts', 'gold', 22, 6, { al: 'c' }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find how much of each wave is in a shape', 'Say what the sum does at a jump', 'Share out the energy between the waves', 'Draw waves as turning arrows', 'Work out what a circuit does to a signal'],
          n: "First find the list for any shape, then use it: on energy, on short pulses, and on a real circuit." },
      ] },

      { t: 'Catch one wave', sub: 'How to find the list', s: [
        { k: 'draw', h: 'Multiply, and add up the area',
          n: "In eighteen hundred and seven, Joseph Fourier claimed that any repeating shape is a sum of sines and cosines. So take a shape, and ask how much of wave three is in it. Multiply it by a wave, and add up the area over one period. With wave two, the total goes up, comes down, and lands on exactly zero. So there's no wave two in here. With wave three it keeps climbing, and ends at half of pi. Pure wave three would give pi. So this shape holds one half of wave three.",
          items: [
            { t: 'graph', x: 330, y: 112, w: 300, h: 78, xr: [0, TAU], yr: [-1.1, 1.1], fns: [{ f: 'sin(x)+sin(3*x)/2', col: 'blue' }], at: 1 }, T(318, 150, 'the shape', 'blue', 19, 1, { al: 'r' }),
            { t: 'graph', x: 90, y: 250, w: 350, h: 90, xr: [0, TAU], yr: [-1.1, 1.1], fns: [{ f: '(sin(x)+sin(3*x)/2)*sin(2*x)', col: 'blue', fill: FILL }], at: 2 }, T(265, 225, '$\\times\\,\\sin 2x$', 'lime', 21, 2, { al: 'c' }),
            { t: 'graph', x: 90, y: 395, w: 350, h: 110, xr: [0, TAU], yr: [-1, 1.7], fns: [{ f: '(sin(x)-sin(3*x)/3)/2+(sin(x)-sin(5*x)/5)/4', col: 'gold' }], trace: { f: 0, x: `6.2832*${upTo(6)}/6` }, at: 3, dur: 1 }, T(104, 378, 'area so far', 'dim', 18, 3), T(448, 430, '$0$', 'gold', 22, 3.7),
            { t: 'graph', x: 540, y: 250, w: 350, h: 90, xr: [0, TAU], yr: [-1.1, 1.1], fns: [{ f: '(sin(x)+sin(3*x)/2)*sin(3*x)', col: 'blue', fill: FILL }], at: 5 }, T(715, 225, '$\\times\\,\\sin 3x$', 'lime', 21, 5, { al: 'c' }),
            { t: 'graph', x: 540, y: 395, w: 350, h: 110, xr: [0, TAU], yr: [-1, 1.7], fns: [{ f: '(sin(2*x)/2-sin(4*x)/4)/2+(x-sin(6*x)/6)/4', col: 'gold' }], trace: { f: 0, x: `6.2832*${upTo(6)}/6` }, at: 5, dur: 1 }, T(554, 378, 'area so far', 'dim', 18, 5), T(905, 400, '$\\tfrac{\\pi}{2}$', 'gold', 24, 5.7) ] },
        { k: 'eq', h: 'The Fourier series',
          lines: ['f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left(a_n\\cos nx + b_n\\sin nx\\right)', 'a_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\cos nx\\,dx', 'b_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\sin nx\\,dx'], at: [0, 1, 1.5],
          note: '$\\frac{a_0}{2}$ is the mean of $f$, so $a_0$ is twice the mean.',
          n: "There's the recipe. Multiply, integrate over one period, divide by pi. It works because two different waves, multiplied, have no area at all. They're like axes at right angles, and b n is just a coordinate. And the constant, a nought over two, is the mean." },
        { k: 'tip', h: 'Look before you integrate',
          p: 'Odd $f$: only sines. Even $f$: only cosines. Then $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}$ becomes $\\dfrac2\\pi\\displaystyle\\int_0^{\\pi}$. And always: $\\sin n\\pi = 0$, $\\;\\cos n\\pi = (-1)^n$.',
          n: "Exam tip: look first. An odd shape has only sines, an even one only cosines, and you can take the right half twice. And learn two facts. Sine n pi is always zero. Cosine n pi is one for even n, and minus one for odd." },
        { k: 'q', q: '$f(x) = 2\\sin x + 5\\sin 3x - \\cos 4x$. What is $\\displaystyle\\int_{-\\pi}^{\\pi} f(x)\\sin 3x\\,dx$?',
          qn: 'The function f is two sine x, plus five sine three x, minus cosine four x. What is the integral of f times sine three x, over one period?',
          o: ['$5$', '$5\\pi$', '$6\\pi$', '$0$'], c: 1, a: '$5\\pi$',
          w: ['Only $\\sin 3x$ survives: $5\\displaystyle\\int\\sin^2 3x\\,dx = 5\\pi$', '$5$ is $b_3$: that comes after dividing by $\\pi$', '$6\\pi$ adds all three numbers: $2 + 5 - 1$', '$0$ would mean there is no wave 3 in $f$'],
          an: 'Five pi. Only wave three survives, and its square has area pi. Five is b three itself, after you divide by pi. Six pi adds up everything, but the others give no area.' },
      ] },

      { t: 'Corners out of curves', sub: 'The square wave and the triangle', s: [
        { k: 'draw', h: 'Count the humps',
          n: "Now the square wave: one on the right half, minus one on the left. It's odd, so we need the area under sine n x, from zero to pi. Wave one has a single hump, of area two. Wave two has a hump and a dip, and they cancel. Wave three has three humps, each a third as wide. Two of them cancel, and two thirds is left. So even waves drop out, and odd ones leave two over n. Times two over pi, that's b n: four over pi n.",
          items: [
            T(480, 138, '$b_n = \\frac2\\pi\\int_0^{\\pi} \\sin nx\\,dx$', 'blue', 23, 1, { al: 'c' }),
            ...[[80, 1, 2, 'sin(x)', 0, PI], [365, 2, 3, 'sin(2*x)', 0, 0], [650, 3, 4, 'sin(3*x)', 2 * PI / 3, PI]].flatMap(([x, n, at, f, a, b]) => [
              { t: 'graph', x, y: 225, w: 220, h: 170, xr: [0, PI], yr: [-1.1, 1.1], fns: [{ f, col: 'lime', fill: 'rgba(159,179,164,.22)' }], at, dur: 1.4 }, T(x + 110, 205, `$\\sin ${n > 1 ? n : ''}x$`, 'lime', 21, at, { al: 'c' }), T(x + 232, 331, '$\\pi$', 'dim', 18, at, { al: 'c' }),
              ...(b ? [{ t: 'graph', x, y: 225, w: 220, h: 170, xr: [0, PI], yr: [-1.1, 1.1], acol: 'rgba(0,0,0,0)', fns: [{ f, a, b, col: 'gold', fill: GFILL, w: 4 }], at: n === 1 ? 2.5 : 5, dur: 1 }] : []) ]),
            T(190, 422, 'area $2$', 'gold', 22, 2.5, { al: 'c' }), T(475, 422, 'area $0$', 'dim', 22, 3.6, { al: 'c' }), T(760, 422, 'area $\\tfrac23$', 'gold', 22, 5.4, { al: 'c' }),
            T(480, 488, '$b_n = \\dfrac{4}{\\pi n}$ for odd $n$, and $0$ for even $n$', 'gold', 25, 7, { al: 'c' }) ] },
        { k: 'draw', h: 'Build the wall, then look closely',
          n: "Add them up, and watch. Wave one, then the third, then the fifth, then everything up to forty nine. Smooth curves are building a wall. In the middle of the jump, every sum is exactly zero: halfway. Now zoom in on the top corner. Each sum shoots over, by about nine per cent of the jump. More waves push that bump up against the wall. They don't make it any lower.",
          items: [
            { t: 'fourier', wave: 'square', cx: 270, cy: 320, w: 420, hh: 330, parts: 0, seq: [{ n: 1 }, { n: 3, at: 1.25 }, { n: 5, at: 1.5 }, { n: 49, at: 1.75 }], at: 0 }, { t: 'circle', x: 270, y: 320, r: 7, fill: 'green', col: 'green', at: 3 }, T(288, 340, 'halfway', 'green', 19, 3),
            { t: 'rect', x: 262, y: 152, w: 62, h: 66, col: 'rose', at: 4 }, { t: 'rect', x: 540, y: 150, w: 360, h: 330, col: 'dim', lw: 1.6, at: 4 },
            { t: 'line', x1: 540, y1: 330, x2: 900, y2: 330, col: 'blue', w: 2, dash: [8, 7], at: 4 }, T(914, 330, '$1$', 'blue', 20, 4),
            ...[[9, 'lime', 5], [29, 'gold', 5.5], [99, 'rose', 6]].map(([N, col, at]) => pathOf(300, v => [548 + 350 * v, 330 - 700 * (Math.max(sq(v * .62, N), .79) - 1)], { col, at, dur: 1.6, w: 3 })),
            { t: 'line', x1: 540, y1: f1(330 - 700 * .179), x2: 900, y2: f1(330 - 700 * .179), col: 'ink', w: 1.6, dash: [4, 6], at: 5 }, T(888, 184, 'over by $9\\%$ of the jump', 'ink', 18, 5, { al: 'r' }),
            ...[[9, 'lime', 695, 5], [29, 'gold', 750, 5.5], [99, 'rose', 815, 6]].map(([N, col, x, at]) => T(x, 505, `${N}`, col, 21, at, { al: 'c' })), T(540, 505, 'up to wave', 'dim', 18, 5) ] },
        { k: 'tip', warn: true, h: 'The bump that stays', wrong: 'With enough waves the overshoot goes away.',
          p: 'The bump gets thinner, not lower. But at each fixed $x$ the sum does settle: at $f(x)$ where $f$ is continuous, and at the middle of a jump.',
          n: "So add enough waves, and the bump goes away? No. It gets thinner, never lower. So is the series wrong? No. Pick a point near the jump and wait. The bump slides past it, and the sum settles where it should. At the jump itself, it settles in the middle.", strikeAt: 1 },
        { k: 'calc', h: 'The triangle wave', q: '$f(x) = |x|$ on $[-\\pi, \\pi]$, repeated. Find its Fourier series. What do you get at $x = 0$?',
          qn: 'This wave is the absolute value of x between minus pi and pi, repeated. Find its Fourier series. What do you get at x equals zero?',
          fig: [
            { t: 'graph', x: 590, y: 170, w: 320, h: 240, xr: [-PI, PI], yr: [0, 3.5], fns: [{ f: 'abs(x)', col: 'blue', dash: [8, 7] }] }, T(595, 430, '$-\\pi$', 'dim', 18), T(900, 430, '$\\pi$', 'dim', 18), T(762, 158, '$|x|$', 'blue', 20),
            { t: 'graph', x: 590, y: 170, w: 320, h: 240, xr: [-PI, PI], yr: [0, 3.5], acol: 'rgba(0,0,0,0)', fns: [{ f: 'pi/2', col: 'lime', w: 2.4 }], step: 0 }, T(762, 276, 'mean $\\tfrac\\pi2$', 'lime', 18, undefined, { step: 0 }),
            { t: 'graph', x: 590, y: 170, w: 320, h: 240, xr: [-PI, PI], yr: [0, 3.5], acol: 'rgba(0,0,0,0)', fns: [{ f: 'pi/2-4/pi*(cos(x)+cos(3*x)/9)', col: 'gold' }], step: 2 }, T(750, 462, 'the mean, wave 1 and wave 3', 'gold', 18, undefined, { al: 'c', step: 2 }) ],
          steps: [
            { s: 'Even: $b_n = 0$, $\\;\\dfrac{a_0}{2} = \\dfrac\\pi2$', why: 'the mean height of the triangle', n: "It's even, so only cosines. And the constant is the mean height: half of pi." },
            { s: '$a_n = \\dfrac2\\pi\\displaystyle\\int_0^\\pi x\\cos nx\\,dx = \\dfrac2\\pi\\cdot\\dfrac{\\cos n\\pi - 1}{n^2}$', why: 'by parts; $\\sin n\\pi = 0$', n: 'Take the right half twice, and integrate by parts. The sine term is zero at both ends, and cosine n pi minus one, over n squared, is left.' },
            { s: '$|x| = \\dfrac\\pi2 - \\dfrac4\\pi\\left(\\cos x + \\dfrac{\\cos 3x}{9} + \\dfrac{\\cos 5x}{25} + \\cdots\\right)$', why: 'odd $n$ only: $\\cos n\\pi - 1 = -2$', n: 'For even n that vanishes, for odd n it gives minus two. And look how quickly the waves shrink: a ninth, a twenty fifth. Corners need fewer waves than jumps.' },
            { s: '$x = 0$: $\\;1 + \\dfrac19 + \\dfrac1{25} + \\cdots = \\dfrac{\\pi^2}{8}$', why: '$0 = \\tfrac\\pi2 - \\tfrac4\\pi(\\ldots)$', n: 'At zero the triangle is zero and every cosine is one. So one over the odd squares, added up for ever, is pi squared over eight. You get that one free.' } ] },
        { k: 'q', q: '$f(x) = 3$ for $0 < x < \\pi$ and $f(x) = 1$ for $-\\pi < x < 0$. At $x = 0$ its Fourier series gives',
          qn: 'This wave is three on the right half and one on the left. What does its Fourier series give at x equals zero?',
          o: ['$3$', '$1$', '$2$', '$3.18$'], c: 2, a: '$2$',
          w: ['At a jump: the middle, $\\tfrac{3+1}{2} = 2$', '$3$ and $1$ are the two sides, but the sum has to treat them alike', '$3.18$ is the top of the Gibbs bump, which is beside the jump, not on it'],
          an: "Two, the middle of the jump. Both sides have the same claim. Three point one eight is how high the bump gets, but that's beside the jump." },
      ] },

      { t: 'Pythagoras with waves', sub: 'Who holds the energy?', s: [
        { k: 'draw', h: 'Waves at right angles',
          n: "I said waves are like axes at right angles. Take that seriously. Three of wave one is a step of three along one axis. Four of wave two is a step along another, at right angles to it. So how long is the whole? Five, by Pythagoras. Add twelve of wave five, at right angles to both, and it's thirteen. The square of the length, a hundred and sixty nine, is what an engineer calls the energy. And it's simply the squares of the parts, added.",
          items: [
            { t: 'arrow', x1: 100, y1: 260, x2: 100, y2: 170, col: 'lime', w: 5, at: 2 }, T(88, 212, '$3\\sin x$', 'lime', 20, 2, { al: 'r' }),
            { t: 'arrow', x1: 100, y1: 170, x2: 220, y2: 170, col: 'blue', w: 5, at: 3 }, T(160, 145, '$4\\sin 2x$', 'blue', 20, 3, { al: 'c' }),
            { t: 'arrow', x1: 100, y1: 260, x2: 220, y2: 170, col: 'gold', w: 5, at: 5 }, T(178, 230, '$5$', 'gold', 24, 5, { al: 'c' }),
            { t: 'arrow', x1: 220, y1: 170, x2: 436, y2: 458, col: 'rose', w: 5, at: 6 }, T(302, 305, '$12\\sin 5x$', 'rose', 20, 6, { al: 'r' }),
            { t: 'arrow', x1: 100, y1: 260, x2: 436, y2: 458, col: 'gold2', w: 5, at: 6.6 }, T(248, 380, '$13$', 'gold2', 24, 6.6, { al: 'c' }),
            T(725, 200, '$f = 3\\sin x + 4\\sin 2x + 12\\sin 5x$', 'ink', 20, 6, { al: 'c' }), T(725, 285, '$\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f^2\\,dx = 3^2 + 4^2 + 12^2 = 169$', 'gold', 20, 7, { al: 'c' }),
            T(725, 385, 'Parseval:', 'dim', 20, 8, { al: 'c' }), T(725, 440, '$\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f^2\\,dx = \\dfrac{a_0^2}{2} + \\sum\\left(a_n^2 + b_n^2\\right)$', 'gold2', 20, 8, { al: 'c' }) ] },
        { k: 'calc', h: 'How many waves are enough?', q: 'The square wave has $b_n = \\dfrac{4}{\\pi n}$ for odd $n$. What share of its energy is in the first wave? How many waves do you need for $95\\%$?',
          qn: 'The square wave has b n equal to four over pi n, for odd n. What share of its energy is in the first wave? And how many waves do you need for ninety five per cent?',
          fig: [
            { t: 'chart', x: 590, y: 170, w: 320, h: 260, vals: [81.1, 9, 3.2, 1.7, 1], labels: ['1', '3', '5', '7', '9'], cols: ['gold', 'lime', 'lime', 'lime', 'rose'], max: 90, unit: '%', step: 2 }, T(750, 478, 'wave $n$', 'dim', 18, undefined, { al: 'c', step: 2 }), T(900, 140, 'share of the energy', 'dim', 18, undefined, { al: 'r', step: 2 }) ],
          steps: [
            { s: 'Whole: $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} 1\\,dx = 2$', why: '$f^2 = 1$ everywhere', n: 'The square of the wave is one everywhere, so the whole energy is two.' },
            { s: 'Wave $n$: $\\dfrac{b_n^2}{2} = \\dfrac{8}{\\pi^2n^2}$', why: '$b_n^2 = \\tfrac{16}{\\pi^2n^2}$', n: 'Wave n has b n squared. Its share of the two is eight, over pi squared n squared.' },
            { s: '$n = 1$: $\\;\\dfrac{8}{\\pi^2} = 81.1\\%$', why: 'wave 3 has a ninth of that', n: 'For wave one that is eighty one per cent. Wave three gets a ninth of it, nine per cent.' },
            { s: 'Up to wave 7: $81.06 + 9.01 + 3.24 + 1.65 = 94.96\\%$', why: 'not quite enough', n: 'Add wave five and wave seven, and you have ninety four point nine six per cent. So close.' },
            { s: 'With wave 9: $95.96\\%$. So five waves.', why: 'waves 1, 3, 5, 7, 9', n: 'You need wave nine as well. So five waves, and the other infinitely many share the last four per cent.' } ] },
      ] },

      { t: 'Arrows that turn', sub: 'The complex form', s: [
        { k: 'draw', h: 'A cosine is two arrows',
          n: "Two integrals each time? There's a neater way. Take an arrow of length one, turning. On its tip, put a second one, turning at the same speed the other way. Whatever one does up and down, the other undoes. So the end only slides left and right. Let that run down the board, and it writes a cosine. Two turning arrows, half each, and you have your wave.",
          items: [
            { t: 'line', x1: 170, y1: 225, x2: 670, y2: 225, col: 'axis', w: 1.6, at: 2 }, { t: 'circle', x: 420, y: 225, r: 108, col: 'dim', w: 1.4, dash: [5, 6], at: 2 },
            { t: 'arrow', x1: 420, y1: 225, x2: '420+108*cos(1.1*t)', y2: '225-108*sin(1.1*t)', col: 'violet', w: 5, at: 2, until: 3 }, T(90, 165, '$e^{i\\theta}$', 'violet', 26, 2), T(90, 212, '$e^{-i\\theta}$', 'lime', 26, 3),
            // the picture starts its clock again when the curve begins, so that arrows, point and curve stay together
            ...[{ at: 3, until: 6 }, { at: 6 }].flatMap(m => [{ t: 'arrow', x1: 420, y1: 225, x2: '420+108*cos(1.1*t)', y2: '225-108*sin(1.1*t)', col: 'violet', w: 5, dur: .1, ...m }, { t: 'arrow', x1: '420+108*cos(1.1*t)', y1: '225-108*sin(1.1*t)', x2: '420+216*cos(1.1*t)', y2: 225, col: 'lime', w: 5, dur: .1, ...m }, { t: 'mover', x: '420+216*cos(1.1*t)', y: 225, r: 9, col: 'gold', ...m }]),
            ...moving(70, v => { const c = f4(6.5 * v), a = `((t+${c}-abs(t-${c}))/2)`; return [`420+216*cos(1.1*(t-${a}))`, `362+155*${a}/6.5`]; }, { at: 6 }), { t: 'line', x1: '420+216*cos(1.1*t)', y1: 236, x2: '420+216*cos(1.1*t)', y2: 358, col: 'gold2', w: 1.6, dash: [5, 6], at: 6, dur: .1 },
            T(672, 400, '$\\cos\\theta = \\dfrac{e^{i\\theta} + e^{-i\\theta}}{2}$', 'gold', 23, 7) ] },
        { k: 'eq', h: 'One integral instead of two',
          lines: ['f(x) = \\sum_{n=-\\infty}^{\\infty} c_n\\,e^{inx}', 'c_n = \\frac{1}{2\\pi}\\int_{-\\pi}^{\\pi} f(x)\\,e^{-inx}\\,dx', 'c_n = \\frac{a_n - i\\,b_n}{2}, \\qquad c_{-n} = \\overline{c_n}'], at: [0, 2, 3],
          note: 'Length of $c_n$: how strong the wave is. Direction of $c_n$: where it starts.',
          n: "So write everything with arrows. Wave n is an arrow that turns n times in each period, and n may be negative: the other way round. To catch it, multiply by an arrow that turns backwards, and take the mean. Each c n is a complex number, so it holds two things at once. Its length says how strong the wave is. Its direction says where the wave starts. That's its phase." },
        { k: 'draw', h: 'Eight arrows draw a heart',
          n: "Now put eight in a chain. Each one rides on the tip of the one before. The big one goes round once, backwards. The others are smaller and faster. Follow the last tip. With eight arrows you get a heart, and with enough arrows, any closed curve at all.",
          items: [
            ...HEART.map(([a, n], k) => ({ t: 'arrow', x1: hx(k, `(${HW}*t)`), y1: hy(k, `(${HW}*t)`), x2: hx(k + 1, `(${HW}*t)`), y2: hy(k + 1, `(${HW}*t)`), col: k ? ['lime', 'blue', 'rose'][k % 3] : 'violet', w: k ? 3.6 : 4.4, hs: k > 3 ? 7 : 11, at: 0, dur: .5 })),
            ...heart.map(q => Object.assign(q, { at: 0 })), { t: 'mover', x: PX(`(${HW}*t)`), y: PY(`(${HW}*t)`), r: 8, col: 'gold2', at: 0 },
            T(610, 140, 'turns, and length', 'dim', 19, 2), ...HEART.map(([a, n], k) => [k, a, n]).flatMap(([k, a, n]) => { const y = 178 + 41 * k, c = k ? ['lime', 'blue', 'rose'][k % 3] : 'violet', at = k ? 3 : 2; return [{ t: 'line', x1: 690, y1: y, x2: f1(690 + Math.abs(a) * 15), y2: y, col: c, w: 7, at }, T(660, y, n > 0 ? '$+' + n + '$' : '$' + n + '$', c, 20, at, { al: 'r' })]; }) ] },
        { k: 'q', q: '$f(x) = 5 + 4\\cos x$. In the complex form, what is $\\displaystyle\\sum_n |c_n|^2$?',
          qn: 'The function f is five plus four cosine x. In the complex form, what do you get if you add up the squared lengths of all the c n?',
          o: ['$41$', '$29$', '$33$', '$81$'], c: 2, a: '$33$',
          w: ['$c_0 = 5$, and $4\\cos x$ is two arrows: $c_1 = c_{-1} = 2$', '$25 + 4 + 4 = 33$', '$41$ uses $4$ as one arrow; $29$ forgets $c_{-1}$; $81$ adds before squaring'],
          an: 'Thirty three. Four cosine x is two arrows of length two, so twenty five plus four plus four. Twenty nine forgets the arrow that turns backwards.' },
      ] },

      { t: 'Short means wide', sub: 'What is inside a pulse', s: [
        { k: 'draw', h: 'Squeeze the pulse',
          n: "Here's a signal: on for nought point four of a millisecond, then off, a thousand times a second. So its waves sit at one kilohertz, two, three, and so on. Here are their strengths. They fade, and the first gap comes at two and a half kilohertz. Now make the pulse shorter, and watch the waves. They spread out. At a tenth of a millisecond, the first gap is at ten kilohertz. One over the length, every time. Short in time means wide in frequency.",
          items: [
            ...pulse('0.4', { at: 0, until: 4, dur: .8 }), ...pulse(DD, { at: 4, dur: .1 }), T(900, 240, 'time', 'dim', 18, 0, { al: 'r' }), { t: 'brace', x1: 200, y1: 240, x2: 480, y2: 240, at: .6 }, T(340, 262, '$T = 1$ ms', 'dim', 18, .6, { al: 'c' }),
            { t: 'arrow', x1: 70, y1: 470, x2: 905, y2: 470, col: 'axis', w: 2, at: 1 }, T(905, 445, 'kHz', 'dim', 18, 1, { al: 'r' }), ...[0, 5, 10, 15, 20].map(n => T(line0(n), 492, String(n), 'dim', 18, 1, { al: 'c' })),
            ...lines(n => f1(470 - 160 * sinc(.4 * n)), { at: 2, until: 4, dur: .9 }), ...lines(n => n ? `470-160*abs(sin(pi*${n}*${DD})/(pi*${n}*${DD}))` : 310, { at: 4, dur: .1 }),
            { t: 'line', x1: 187.5, y1: 400, x2: 187.5, y2: 460, col: 'rose', w: 2, dash: [5, 5], at: 3, until: 4 }, T(200, 372, 'first gap at $\\dfrac1\\tau = 2.5$ kHz', 'rose', 20, 3, { until: 4 }), T(line0(10), 362, 'first gap at $\\dfrac1\\tau = 10$ kHz', 'rose', 20, 6, { al: 'c' }), { t: 'line', x1: line0(10), y1: 392, x2: line0(10), y2: 458, col: 'rose', w: 1.6, dash: [5, 5], at: 6 }, { t: 'circle', x: line0(10), y: 470, r: 9, col: 'rose', at: 6 },
            T(905, 300, 'strength, with the mean as $1$', 'gold', 18, 2, { al: 'r' }),
            T(200, 122, '$\\tau = 0.4$ ms', 'blue', 20, 0, { al: 'c', until: 4 }), T(200, 122, '$\\tau = 0.1$ ms', 'blue', 20, 6, { al: 'c' }) ] },
        { k: 'q', q: 'A radar sends pulses $2\\,\\mu\\text{s}$ long, $1000$ times a second. Where is the first gap in its spectrum?',
          qn: 'A radar sends pulses of two microseconds, a thousand times a second. Where is the first gap in its spectrum?',
          o: ['$1$ kHz', '$500$ kHz', '$2$ MHz', '$500$ Hz'], c: 1, a: '$500$ kHz',
          w: ['$\\dfrac1\\tau = \\dfrac{1}{2\\times10^{-6}} = 5\\times10^5\\,\\text{Hz}$', '$1$ kHz is how far apart the lines are: that is $\\tfrac1T$, not $\\tfrac1\\tau$', '$2$ MHz and $500$ Hz are slips with the powers of ten'],
          an: "Five hundred kilohertz: one over two microseconds. One kilohertz is how far apart the lines are. That comes from how often you send a pulse." },
      ] },

      { t: 'One wave at a time', sub: 'Delays, slopes and a circuit', s: [
        { k: 'eq', h: 'Two rules that save integrals',
          lines: ["f(x-a) \\;\\to\\; e^{-ina}\\,c_n", "f'(x) \\;\\to\\; in\\,c_n"], at: [0, 2],
          note: 'The second rule needs a continuous $f$: no jumps.',
          n: "What happens to the arrows when you change the signal? Delay it by a, and arrow n turns back by n times a. Its length stays. Differentiate, and arrow n is multiplied by i n. So calculus has become multiplication, and we can use that straight away." },
        { k: 'draw', h: 'A square wave meets a capacitor',
          n: "Send our square wave through a resistor into a capacitor. The capacitor takes time to fill, so its voltage can't jump. Out come these soft humps. You could solve that piece by piece. Or ask each wave on its own. This circuit is linear, so a sine goes in, and the same sine comes out, only smaller and a little late. Wave one gets through well. Wave three hardly does. Fast waves are over before the capacitor has filled.",
          items: [
            { t: 'circuit', parts: [{ t: 'res', a: [90, 160], b: [270, 160] }, { t: 'cap', a: [270, 160], b: [270, 300] }, { t: 'wire', a: [270, 300], b: [90, 300] }, { t: 'wire', a: [270, 160], b: [340, 160] }, { t: 'wire', a: [270, 300], b: [340, 300] }], at: 0 }, T(180, 130, '$R$', 'ink', 20, 0, { al: 'c' }), T(240, 230, '$C$', 'ink', 20, 0, { al: 'r' }), T(90, 230, 'in', 'blue', 21, 0, { al: 'c' }), T(345, 230, 'out', 'gold', 21, 2, { al: 'c' }),
            { t: 'graph', x: 440, y: 130, w: 450, h: 180, xr: [0, 2 * TAU], yr: [-1.15, 1.15], fns: [{ f: 'sign(sin(x))', col: 'blue', w: 2.6 }], at: 0 }, { t: 'graph', x: 440, y: 130, w: 450, h: 180, xr: [0, 2 * TAU], yr: [-1.15, 1.15], acol: 'rgba(0,0,0,0)', fns: [{ f: '(1-1.9172*exp(-(x-pi*floor((x+0.0001)/pi))))*sign(sin(x+0.0001))', col: 'gold', w: 4 }], trace: { f: 0, x: 't*1.2-12.566*floor(t*1.2/12.566)' }, at: 2, dur: 2 }, T(890, 328, 'time', 'dim', 17, 0, { al: 'r' }),
            ...[[90, 1, 'sin(x)', 'sin(x-pi/4)/sqrt(2)', 6], [510, 3, 'sin(3*x)', 'sin(3*x-1.2490)/sqrt(10)', 7]].flatMap(([x, n, f, g, at]) => [{ t: 'graph', x, y: 385, w: 360, h: 110, xr: [0, 2 * TAU], yr: [-1.1, 1.1], fns: [{ f, col: 'blue', w: 2.4, dash: [7, 6] }], at }, { t: 'graph', x, y: 385, w: 360, h: 110, xr: [0, 2 * TAU], yr: [-1.1, 1.1], acol: 'rgba(0,0,0,0)', fns: [{ f: g, col: 'gold', w: 3.6 }], trace: { f: 0, x: 't*1.2-12.566*floor(t*1.2/12.566)' }, at: at + .4 }, T(x + 180, 358, `wave ${n}, in and out`, 'lime', 19, at, { al: 'c' })]) ] },
        { k: 'calc', h: 'What comes out?', q: 'A $1$ V square wave at $1$ kHz goes into this circuit, with $\\omega_0RC = 1$. Input $x$ and output $y$ obey $RC\\,y\' + y = x$. Find the first three waves at the output.',
          qn: 'A one volt square wave at one kilohertz goes into this circuit, and omega nought R C is one. Input x and output y obey R C y dash plus y equals x. Find the first three waves at the output.',
          fig: [
            { t: 'chart', x: 600, y: 150, w: 310, h: 110, vals: [1.273, .424, .255], labels: ['1', '3', '5'], cols: ['blue', 'blue', 'blue'], max: 1.3, dp: 3, step: 2 }, T(905, 150, 'in, volts', 'blue', 20, undefined, { al: 'r', step: 2 }),
            { t: 'chart', x: 600, y: 325, w: 310, h: 110, vals: [.9, .134, .05], labels: ['1', '3', '5'], cols: ['gold', 'gold', 'gold'], max: 1.3, dp: 3, step: 3 }, T(905, 340, 'out, volts', 'gold', 20, undefined, { al: 'r', step: 3 }), T(755, 480, 'wave $n$', 'dim', 18, undefined, { al: 'c', step: 2 }) ],
          steps: [
            { s: '$(1 + in)\\,Y_n = X_n$', why: '$y\' \\to in\\omega_0\\,y$, and $\\omega_0RC = 1$', n: 'Look at one wave. The derivative becomes i n omega nought, and R C cancels omega nought. So one plus i n, times the output, is the input.' },
            { s: '$\\dfrac{|Y_n|}{|X_n|} = \\dfrac{1}{\\sqrt{1+n^2}}$', why: 'length of $1 + in$: Pythagoras', n: 'Wave n shrinks by the length of one plus i n. That is the root of one plus n squared.' },
            { s: 'In: $\\;\\dfrac{4}{\\pi n} = 1.273,\\; 0.424,\\; 0.255$ V', why: '$n = 1, 3, 5$', n: 'Going in, we have four over pi n: one point two seven three, then a third and a fifth of it.' },
            { s: 'Out: $\\;\\dfrac{1.273}{\\sqrt2} = 0.900,\\; \\dfrac{0.424}{\\sqrt{10}} = 0.134,\\; \\dfrac{0.255}{\\sqrt{26}} = 0.050$ V', why: 'each divided by $\\sqrt{1+n^2}$', n: 'Divide by root two, root ten and root twenty six. Nought point nine, nought point one three four, nought point nought five. Wave three was a third of wave one. Now it is fifteen per cent, so the corners are gone.' } ] },
        { k: 'q', q: 'Two pure tones, $440$ Hz and $550$ Hz, go together through a circuit of resistors and capacitors. What comes out?',
          qn: 'Two pure tones, four hundred and forty hertz and five hundred and fifty hertz, go through a circuit of resistors and capacitors. What comes out?',
          o: ['Those two, plus $110$ and $990$ Hz', 'Only $440$ and $550$ Hz', 'Only $440$ Hz', 'One tone at $495$ Hz'], c: 1, a: 'Only $440$ and $550$ Hz',
          w: ['Linear: each wave keeps its frequency. Only its strength and phase change', '$110$ and $990$ Hz need something that bends the wave, such as squaring', '$495$ Hz is the average: that only describes how the two sound together'],
          an: "Only those two, each a bit smaller and a bit late. A linear circuit can't invent a frequency. For the other two you have to bend the wave. A guitarist's distortion pedal does exactly that." },
      ] },

      { t: 'The two sounds again', sub: 'And exam practice', s: [
        { k: 'draw', h: 'Turn every arrow a quarter',
          n: "Back to the square sound. Here are its arrows for waves one, three, five and seven, all pointing straight down. Now turn every one of them by a quarter turn, and don't touch a single length. The flat tops bend. Corners grow into spikes. And there's the second sound. Same lengths, so the same amounts, so to your ear nearly the same thing. The eye sees the directions. The ear mostly throws them away.",
          items: [
            { t: 'line', x1: 80, y1: 245, x2: 880, y2: 245, col: 'axis', w: 1.6, at: 0 }, pathOf(500, v => [XS(v), 245 - 38 * sq(v * 2 * TAU, 29)], { col: 'blue', at: 0, until: 2, dur: 1.4 }), pathOf(500, v => [XS(v), 245 - 38 * sq(v * 2 * TAU, 29)], { col: 'blue', at: 2, dur: .1, w: 1.8, dash: [6, 6] }),
            ...morph.map(q => Object.assign(q, { at: 2 })),
            ...AR.flatMap(([n, x]) => { const L = f1(66 / n); return [{ t: 'circle', x, y: 440, r: L, col: 'dim', w: 1.4, dash: [4, 5], at: 1 }, { t: 'arrow', x1: x, y1: 440, x2: x, y2: 440 + L, col: 'violet', w: n > 1 ? 4 : 5, hs: n > 3 ? 8 : 12, at: 1, until: 2 }, { t: 'arrow', x1: x, y1: 440, x2: `${x}+${L}*sin(${PHI})`, y2: `440+${L}*cos(${PHI})`, col: 'violet', w: n > 1 ? 4 : 5, hs: n > 3 ? 8 : 12, at: 2, dur: .1 }, T(x + L + 16, 440, `$c_${n}$`, 'violet', 21, 1)]; }) ] },
        { k: 'tip', more: true, h: 'Ptolemy\'s wheels',
          p: 'Ptolemy drew the paths of the planets with circles riding on circles. With enough of them, arrows on arrows fit any closed path. So a good fit explained nothing. Kepler needed one ellipse, and Newton one law.',
          n: "Ptolemy explained the planets with circles riding on circles, and it fitted well. You know why. Arrows on arrows fit any closed path, so they'd have fitted a heart-shaped orbit too. A theory that can fit everything explains nothing. Kepler needed one ellipse." },
        { k: 'xq', ctx: 'A sawtooth wave has $f(x) = x$ for $-\\pi < x < \\pi$, and period $2\\pi$.',
          ctxn: 'A sawtooth wave is f of x equals x, for x between minus pi and pi, and it repeats.',
          fig: [{ t: 'graph', x: 590, y: 250, w: 320, h: 200, xr: [-PI, 3 * PI], yr: [-3.5, 3.5], fns: [{ f: 'x-2*pi*floor((x+pi)/(2*pi))', col: 'blue' }] }, T(800, 232, '$f$', 'blue', 20)],
          parts: [
            { q: 'Explain why $a_n = 0$, and show that $b_n = \\dfrac{2(-1)^{n+1}}{n}$.', qn: 'Explain why every a n is zero. Then show that b n is two over n, with the signs plus, minus, plus, minus.', m: 4,
              a: ['B1 $f$ is odd, so there are only sines', 'M1 $b_n = \\dfrac2\\pi\\displaystyle\\int_0^\\pi x\\sin nx\\,dx$', 'M1 by parts: $\\dfrac2\\pi\\left[-\\dfrac{x\\cos nx}{n}\\right]_0^\\pi + 0$', 'A1 $= -\\dfrac{2\\cos n\\pi}{n} = \\dfrac{2(-1)^{n+1}}{n}$'], w: 'The lost mark is nearly always the minus in $\\int\\sin nx\\,dx$.',
              an: 'It is odd, so there are only sines: one mark. Take the right half twice, and integrate by parts. The integral of cosine is zero, so minus two cosine n pi over n is left. That is plus for odd n, and minus for even.' },
            { q: 'What do you find if you put in $x = \\tfrac\\pi2$?', qn: 'Put in x equal to pi over two. What do you find?', m: 2, a: ['M1 $\\dfrac\\pi2 = 2\\left(1 - \\dfrac13 + \\dfrac15 - \\cdots\\right)$', 'A1 $1 - \\dfrac13 + \\dfrac15 - \\cdots = \\dfrac\\pi4$'],
              an: 'At pi over two the even waves are all zero, and the odd ones go plus, minus, plus. So one, minus a third, plus a fifth, and so on, is pi over four.' },
            { q: 'What share of the energy is in the first wave?', m: 3, a: ['M1 whole: $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi}x^2\\,dx = \\dfrac{2\\pi^2}{3}$', 'M1 first wave: $b_1^2 = 4$', 'A1 $\\dfrac{6}{\\pi^2} = 61\\%$'], w: 'Less than the square wave\'s $81\\%$: here the even waves take a share too.',
              an: 'The whole is two pi squared over three. The first wave has b one squared: four. Divide, and you get six over pi squared, sixty one per cent.' } ] },
        { k: 'sum', h: 'What to take with you',
          p: ['Multiply by a wave, integrate, divide by $\\pi$: only that wave is left', 'Jumps: sizes fall like $\\tfrac1n$. Corners only: like $\\tfrac1{n^2}$', 'Energy: $\\;\\dfrac1\\pi\\displaystyle\\int f^2\\,dx = \\dfrac{a_0^2}{2} + \\sum(a_n^2+b_n^2)$', '$c_n$ is an arrow: length for strength, direction for phase', 'Linear circuit: each wave alone, then add up again'],
          n: "So a shape is a list of waves. Multiply and integrate to get each one. Their squares add up to the energy. Written as arrows, the length is how much, and the direction is where it starts. And when something happens to a signal, ask what it does to each wave. And a violin and a flute on the same note? Two lists." },
      ] },
    ],
  });
})();
