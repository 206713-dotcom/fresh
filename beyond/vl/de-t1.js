// Differential Equations, topic 1 — Lines of flow. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the solution gold, flat places and the other solution blue, danger and slow friction rose, where everything ends lime.
(function () {
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`, past = T => `((t-${T}+abs(t-${T}))/2)`;   // time that stops at T; time that starts at T
  const TR = 'rgba(0,0,0,0)';
  // the two lakes, in tonnes: y' = y(1 - y/100) - 24 and - 26 from 100, solved exactly
  const LAKE1 = '50+10*(1+0.66667*exp(-0.2*x))/(1-0.66667*exp(-0.2*x))', LAKE2 = '50+10*tan(1.37340-0.1*x)';
  const POND = 'M-190 0C-190 -48 -100 -68 0 -68C110 -68 190 -46 190 4C190 52 100 68 0 68C-110 68 -190 48 -190 0Z', FISH = 'M-13 0C-5 -9 9 -9 15 0C9 9 -5 9 -13 0ZM-11 0L-21 -8L-21 8Z';
  const shoal = (cx, cy, col, gone) => Array.from({ length: 10 }, (_, i) => ({ t: 'art', x: `${cx - 118 + 59 * (i % 5) + (i > 4 ? 12 : -8)}+9*sin(0.8*t+${i * 1.7})`, y: `${cy + (i > 4 ? 27 : -27)}+4*sin(1.1*t+${i * 2.3})`, paths: [{ d: FISH, fill: col, col, w: 1 }], at: 1, ...(gone[i] != null ? { until: gone[i] } : {}) }));
  // the field of y' = x - y on a board where both axes have the same scale
  const FX = e => `160+100*(${e})`, FY = e => `360-100*(${e})`, F = { x: 60, y: 130, w: 600, h: 380, xr: [-1, 5], yr: [-1.5, 2.3] };
  const FIELD = { t: 'slopes', cx: 360, cy: 320, w: 600, hh: 380, f: 'line', x: [-1, 5], y: [-1.5, 2.3], nx: 20 };
  const tick = (x, y, m, col, at) => { const c = 42 / Math.hypot(1, m); return [{ t: 'line', x1: 160 + 100 * x - c, y1: 360 - 100 * y + m * c, x2: 160 + 100 * x + c, y2: 360 - 100 * y - m * c, col, w: 5, at, dur: 0.5 }, { t: 'circle', x: 160 + 100 * x, y: 360 - 100 * y, r: 5, fill: col, col, at, dur: 0.3 }]; };
  const drop = (x0, y0, col, at, v) => { const C = (y0 - x0 + 1) * Math.exp(x0), E = (() => { let x = x0 + 0.05; while (x < 4.85 && x - 1 + C * Math.exp(-x) < 2.28) x += 0.01; return x; })(), T = (E - x0) / v, u = `(${x0}+${v}*${upTo(T.toFixed(3))})`; return { t: 'mover', x: FX(u), y: FY(`${u}-1+${C.toFixed(4)}*exp(-${u})`), r: 7, col, trail: 13, at }; };
  // the bent switch c = y^3 - y
  const SX = c => 320 + 330 * c, SY = y => 315 - 120 * y, S = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => { const y = a + (b - a) * i / n; return [SX(y * y * y - y), SY(y)]; }), sx = y => `320+330*((${y})^3-(${y}))`, sy = y => `315-120*(${y})`;
  // a car body on its spring, after a bump: 1 kg, k = 9, and three frictions
  const TAU = '(0.5*(t-9*floor(t/9)))', BUMP = [`exp(-0.5*${TAU})*(cos(2.95804*${TAU})+0.169031*sin(2.95804*${TAU}))`, `(1+3*${TAU})*exp(-3*${TAU})`, `(9*exp(-${TAU})-exp(-9*${TAU}))/8`];
  const CAR = 'M-50 16L-50 -4C-50 -9 -46 -12 -40 -13L-26 -16L-14 -32C-12 -35 -9 -36 -5 -36L16 -36C20 -36 23 -34 26 -31L38 -14C46 -13 50 -9 50 -3L50 16Z';
  const car = (x, e, col, name, at) => [{ t: 'circle', x: x - 39, y: 400, r: 18, col: 'ink', w: 4, at }, { t: 'circle', x: x + 39, y: 400, r: 18, col: 'ink', w: 4, at }, { t: 'art', x, s: 1.35, y: `344-82*(${e})`, paths: [{ d: CAR, fill: 'rgba(17,48,42,.9)', col, w: 3.2 }], at }, { t: 'text', x, y: 458, s: name, al: 'c', col, px: 23, at }];

  BVL.add('de-t1', {
    title: 'Lines of flow',
    intro: 'A differential equation tells you which way to go from wherever you are. Draw that, and you can often see how the story ends without solving anything: lakes that suddenly empty, switches that remember, and springs that answer only to the right rhythm.',
    chapters: [
      { t: 'Two lakes, two tonnes apart', sub: 'A small difference that is not small', s: [
        { k: 'draw', h: 'Two lakes, two tonnes apart',
          n: 'Two lakes, exactly alike. Each one is full, with a hundred tonnes of fish. From the first you catch twenty four tonnes a year. From the second, twenty six. For years you can hardly tell them apart. Then the first settles at sixty tonnes, and feeds you for ever. The second is empty in year twenty eight. Two tonnes did that, and nothing rang a bell.',
          items: [
            { t: 'art', x: 240, y: 188, paths: [{ d: POND, fill: 'rgba(140,200,255,.15)', col: 'blue', w: 2.4 }], at: 0 }, { t: 'art', x: 240, y: 384, paths: [{ d: POND, fill: 'rgba(140,200,255,.15)', col: 'blue', w: 2.4 }], at: 0 },
            ...shoal(240, 188, 'gold', { 2: 4.3, 6: 4.9, 9: 5.3, 0: 5.8 }), ...shoal(240, 384, 'rose', { 7: 4.3, 1: 4.8, 8: 5.2, 5: 5.6, 3: 6, 0: 6.2, 9: 6.4, 4: 6.55, 2: 6.7, 6: 6.85 }),
            { t: 'text', x: 240, y: 278, s: 'catch 24 tonnes a year', al: 'c', col: 'gold', px: 21, at: 2 }, { t: 'text', x: 240, y: 474, s: 'catch 26 tonnes a year', al: 'c', col: 'rose', px: 21, at: 3 },
            { t: 'graph', x: 530, y: 150, w: 370, h: 320, xr: [0, 30], yr: [0, 105], xt: [10, 20, 30], yt: [20, 40, 60, 80, 100], fns: [{ f: LAKE1, col: 'gold' }, { f: LAKE2, col: 'rose', b: 27.46 }], dur: 9.5, at: 4 },
            { t: 'text', x: 546, y: 124, s: 'tonnes of fish', px: 18, col: 'dim', at: 4 }, { t: 'text', x: 900, y: 508, s: 'years', al: 'r', px: 18, col: 'dim', at: 4 },
            { t: 'text', x: 900, y: 262, s: 'settles at 60', al: 'r', px: 20, col: 'gold', at: 5.6 }, { t: 'text', x: 800, y: 425, s: 'empty in year 28', al: 'r', px: 20, col: 'rose', at: 6.4 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Read a slope field, and follow it', 'Say when two solutions can meet, and when one runs out of time', 'Find balance points, and the catch that empties a lake', 'Tell what a spring with friction will do', 'Explain why small pushes at the right moment break things'],
          n: "By the end you'll see that edge coming from one parabola. Mostly, you'll learn to look." },
      ] },

      { t: 'A direction at every point', sub: 'Slope fields', s: [
        { k: 'draw', h: 'It tells you which way to go',
          n: "A differential equation doesn't tell you where you are. It tells you which way to go from there. Take this one: the slope is x minus y. Stand at two, one. Two minus one: the slope is one. At one, one, it's zero: flat. At zero, two, minus two: steeply down. Now do that everywhere. That's a slope field. Drop a dot in, and let it follow the little lines. Its path is a solution.",
          items: [
            { t: 'circle', x: 400, y: 300, r: 11, fill: 'gold', col: 'gold', at: 0, until: 2 }, { t: 'text', x: 400, y: 350, s: 'where? it never says', al: 'c', px: 22, col: 'dim', at: 0.5, until: 2 }, { t: 'arrow', x1: 412, y1: 291, x2: 520, y2: 210, col: 'lime', w: 5, at: 1, until: 2 }, { t: 'text', x: 535, y: 200, s: 'this way', px: 24, col: 'lime', at: 1.3, until: 2 },
            { t: 'graph', ...F, xt: [1, 2, 3, 4], yt: [1, 2], at: 2 }, { t: 'text', x: 682, y: 360, s: '$x$', col: 'dim', at: 2 }, { t: 'text', x: 176, y: 116, s: '$y$', col: 'dim', at: 2 },
            { t: 'text', x: 695, y: 150, s: "$y' = x - y$", px: 32, col: 'gold', at: 2 },
            ...tick(2, 1, 1, 'lime', 3), { t: 'text', x: 695, y: 225, s: 'at $(2,1)$: slope $1$', px: 20, col: 'lime', at: 4 },
            ...tick(1, 1, 0, 'blue', 5), { t: 'text', x: 695, y: 268, s: 'at $(1,1)$: slope $0$', px: 20, col: 'blue', at: 5 },
            ...tick(0, 2, -2, 'rose', 6), { t: 'text', x: 695, y: 311, s: 'at $(0,2)$: slope $-2$', px: 20, col: 'rose', at: 6 },
            { ...FIELD, at: 7 }, { t: 'text', x: 695, y: 400, s: 'a slope field', px: 24, at: 8 },
            drop(0, 2, 'gold', 9, 0.75), { t: 'text', x: 695, y: 440, s: 'a solution', px: 24, col: 'gold', at: 10 } ] },
        { k: 'draw', h: 'What you can see before you solve',
          n: 'Now look at the whole field. Where is it flat? Where x minus y is zero: along the line y equals x. Every solution crosses that line level. And there is one straight solution: y equals x minus one. Its slope is one, and x minus y is one all the way along. Drop in four dots, anywhere. They all end up on that line. The gap fades like e to the minus x, so three steps along, a twentieth is left.',
          items: [
            { ...FIELD, ticks: [1, 2, 3, 4], yticks: [1, 2], at: 0 }, { t: 'text', x: 676, y: 360, s: '$x$', col: 'dim', at: 0 }, { t: 'text', x: 176, y: 116, s: '$y$', col: 'dim', at: 0 },
            { t: 'line', x1: 10 + 50, y1: 460, x2: 390, y2: 130, col: 'blue', w: 3, dash: [9, 7], at: 2 }, { t: 'text', x: 700, y: 150, s: '$y = x$', px: 26, col: 'blue', at: 2 }, { t: 'text', x: 700, y: 186, s: 'every slope is $0$', px: 20, col: 'blue', at: 3 },
            { t: 'line', x1: 110, y1: 510, x2: 490, y2: 130, col: 'lime', w: 4, at: 4 }, { t: 'text', x: 700, y: 250, s: '$y = x-1$', px: 26, col: 'lime', at: 4 }, { t: 'text', x: 700, y: 286, s: 'a solution itself', px: 20, col: 'lime', at: 5 },
            drop(-0.8, 2.1, 'gold', 6, 0.7), drop(-0.9, -1.2, 'rose', 6, 0.7), drop(0.6, -1.4, 'gold2', 6, 0.7), drop(1, 2.2, 'violet', 6, 0.5),
            { t: 'text', x: 700, y: 370, s: 'gap to the line:', px: 20, at: 8 }, { t: 'text', x: 700, y: 412, s: '$C\\,e^{-x}$', px: 28, at: 8 }, { t: 'text', x: 700, y: 458, s: '$e^{-3} \\approx 0.05$', px: 21, col: 'dim', at: 8.6 } ] },
        { k: 'calc', h: 'Check the picture', q: "Solve $y' = x-y$ with $y(0) = 2$, and find $y(1)$.",
          qn: 'Solve y prime equals x minus y, starting at y equals two when x is zero. Then find y at one.',
          fig: [ { t: 'slopes', cx: 750, cy: 310, w: 320, hh: 300, f: 'line', x: [-0.4, 2.8], y: [-0.6, 2.4], nx: 12, ticks: [1, 2], yticks: [1, 2] }, { t: 'text', x: 918, y: 400, s: '$x$', col: 'dim' }, { t: 'text', x: 642, y: 148, s: '$y$', col: 'dim' },
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const x = i * 0.07; return [630 + 100 * x, 400 - 100 * (x - 1 + 3 * Math.exp(-x))]; }), col: 'gold', w: 4, step: 2 }, { t: 'circle', x: 630, y: 200, r: 7, fill: 'gold', col: 'gold' }, { t: 'circle', x: 730, y: 400 - 110.36, r: 7, fill: 'rose', col: 'rose', step: 3 } ],
          steps: [
            { s: "$y'+y = x$. Multiply by $e^x$: $\\;(e^xy)' = x\\,e^x$", why: "$e^x$ makes the left side one derivative", n: 'Put the y terms together, and multiply by e to the x. Then the left side is exactly the derivative of e to the x times y.' },
            { s: '$e^xy = (x-1)e^x + C$', why: 'integrate, by parts on the right', n: 'Integrate both sides. By parts, the right gives x minus one, times e to the x, plus a constant.' },
            { s: '$y = x-1+C\\,e^{-x}$, and $y(0)=2$ gives $C = 3$', why: '$2 = 0-1+C$', n: "Divide by e to the x. There's our straight line, and a part that dies. The start makes C three." },
            { s: '$y(1) = 3e^{-1} \\approx 1.10$', why: 'the line gives $0$ there, so this is all gap', n: 'At one, the line is at zero. What remains is three over e, about one point one zero.' } ] },
        { k: 'draw', h: 'What a computer does: Euler\'s method',
          n: 'Most equations have no neat formula. So a computer does what your finger would do. Start at two. The slope is minus two. Go straight for a step of a half, then look again. That lands at zero point seven five. The truth is one point one. Halve the step, and it looks twice as often: zero point nine five. The error has roughly halved.',
          items: [
            { t: 'graph', x: 100, y: 140, w: 440, h: 350, xr: [0, 1.1], yr: [0, 2.1], xt: [0.25, 0.5, 0.75, 1], yt: [1, 2], fns: [{ f: 'x-1+3*exp(-x)', col: 'gold' }], at: 1 }, { t: 'text', x: 566, y: 490, s: '$x$', col: 'dim', at: 1 }, { t: 'text', x: 116, y: 118, s: '$y$', col: 'dim', at: 1 },
            { t: 'circle', x: 100, y: 490 - 350 * 2 / 2.1, r: 7, fill: 'ink', col: 'ink', at: 2 },
            { t: 'path', pts: [[0, 2], [0.5, 1], [1, 0.75]].map(([x, y]) => [100 + 400 * x, 490 - y * 350 / 2.1]), col: 'rose', w: 4, dur: 5.5, at: 4 },
            ...[[0.5, 1, 4.9], [1, 0.75, 5.3]].map(([x, y, at]) => ({ t: 'circle', x: 100 + 400 * x, y: 490 - y * 350 / 2.1, r: 6, fill: 'rose', col: 'rose', at })),
            { t: 'path', pts: [[0, 2], [0.25, 1.5], [0.5, 1.1875], [0.75, 1.015625], [1, 0.94921875]].map(([x, y]) => [100 + 400 * x, 490 - y * 350 / 2.1]), col: 'blue', w: 4, dur: 3.5, at: 7 },
            ...[[0.25, 1.5], [0.5, 1.1875], [0.75, 1.015625], [1, 0.94921875]].map(([x, y], i) => ({ t: 'circle', x: 100 + 400 * x, y: 490 - y * 350 / 2.1, r: 5, fill: 'blue', col: 'blue', at: 7.2 + i * 0.2 })),
            { t: 'text', x: 590, y: 150, s: '$y_{\\text{new}} = y + h\\,(x-y)$', px: 25, at: 4 },
            { t: 'text', x: 590, y: 240, s: 'step $0.5$:', px: 22, col: 'rose', at: 5 }, { t: 'text', x: 740, y: 240, s: '$y(1) \\approx 0.75$', px: 22, col: 'rose', at: 5 },
            { t: 'text', x: 590, y: 290, s: 'step $0.25$:', px: 22, col: 'blue', at: 7.5 }, { t: 'text', x: 740, y: 290, s: '$y(1) \\approx 0.95$', px: 22, col: 'blue', at: 7.5 },
            { t: 'text', x: 590, y: 340, s: 'truth:', px: 22, col: 'gold', at: 6 }, { t: 'text', x: 740, y: 340, s: '$y(1) = 1.10$', px: 22, col: 'gold', at: 6 },
            { t: 'text', x: 590, y: 415, s: 'half the step, half the error', px: 19, col: 'lime', at: 8 } ] },
        { k: 'q', q: "One solution of $y' = 2x-y$ is a straight line, $y = 2x+b$. What is $b$?",
          qn: 'The equation is y prime equals two x minus y. One solution is a straight line, y equals two x plus b. What is b?',
          o: ['$0$', '$-1$', '$-2$', '$2$'], c: 2, a: '$b = -2$',
          w: ['The slope of the line is $2$, so $2 = 2x-(2x+b) = -b$', '$b = 0$ is the line where every slope is $0$. Nobody can walk along it', '$-1$ belongs to the last equation; $2$ loses the minus sign'],
          an: 'Minus two. The line has slope two, and the equation says the slope is two x minus y, which is minus b. Zero is the line where everything is flat, and a flat slope doesn\'t climb.' },
      ] },

      { t: 'Can two solutions cross?', sub: 'One future, or several, or none', s: [
        { k: 'draw', h: 'One point, one slope',
          n: "Suppose two solutions cross. Look at the crossing. One curve needs this slope, the other needs that one. But the equation gives a single slope at each point. So they can't cross. Could they touch, and then part? Not if the right-hand side is smooth in y. Then exactly one solution goes through each point. That's the uniqueness theorem.",
          items: [
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [90 + i * 10.5, 440 - 250 / (1 + Math.exp(-(i - 20) / 5))]), col: 'gold', w: 4, at: 0 }, { t: 'path', pts: Array.from({ length: 41 }, (_, i) => [90 + i * 10.5, 190 + 250 / (1 + Math.exp(-(i - 20) / 7))]), col: 'blue', w: 4, at: 0 },
            { t: 'circle', x: 300, y: 315, r: 62, col: 'rose', w: 3, dash: [7, 7], at: 1 },
            { t: 'arrow', x1: 300, y1: 315, x2: 388, y2: 210, col: 'gold2', w: 5, at: 2 }, { t: 'arrow', x1: 300, y1: 315, x2: 394, y2: 390, col: 'blue', w: 5, at: 2.5 },
            { t: 'text', x: 300, y: 480, s: 'two slopes at one point', al: 'c', px: 21, col: 'rose', at: 3 },
            { t: 'text', x: 300, y: 135, s: 'impossible', al: 'c', px: 28, col: 'red', at: 4 },
            { t: 'text', x: 550, y: 170, s: "$y' = f(x,y)$", px: 30, col: 'gold', at: 3 },
            { t: 'text', x: 550, y: 245, s: 'If $f$ and $\\dfrac{\\partial f}{\\partial y}$ are continuous,', px: 20, at: 6 }, { t: 'text', x: 550, y: 300, s: 'exactly one solution goes', px: 20, at: 7 }, { t: 'text', x: 550, y: 332, s: 'through each point.', px: 20, at: 7.3 }, { t: 'hl', x: 534, y: 208, w: 404, h: 150, at: 8 } ] },
        { k: 'draw', h: 'When the small print matters',
          n: "Small print first. Here the slope is three times y to the two thirds. Y equals zero is a solution: it sits still. But x cubed is one too, and it also starts at zero. So a dot can wait as long as it likes, and then leave. The theorem isn't broken. At zero, the rule isn't smooth in y, so it promised nothing.",
          items: [
            { t: 'graph', x: 90, y: 140, w: 480, h: 340, xr: [0, 3.2], yr: [-0.4, 3], xt: [1, 2, 3], yt: [1, 2, 3], at: 1 }, { t: 'text', x: 598, y: 440, s: '$x$', col: 'dim', at: 1 }, { t: 'text', x: 106, y: 118, s: '$y$', col: 'dim', at: 1 },
            { t: 'text', x: 605, y: 165, s: "$y' = 3\\,y^{2/3}$", px: 30, col: 'gold', at: 1 },
            { t: 'line', x1: 90, y1: 440, x2: 570, y2: 440, col: 'lime', w: 4, at: 2 }, { t: 'text', x: 605, y: 235, s: '$y = 0$ is a solution', px: 20, col: 'lime', at: 2 }, { t: 'text', x: 605, y: 277, s: '$y = x^3$ is a solution', px: 20, col: 'gold', at: 3 },
            ...[[0, 'gold', 3], [0.8, 'blue', 4], [1.6, 'rose', 4]].map(([a, col, at]) => ({ t: 'mover', x: `90+150*${upTo(((a + 1.43) / 0.5).toFixed(2), 't')}*0.5`, y: `440-100*((0.5*${upTo(((a + 1.43) / 0.5).toFixed(2))}-${a}+abs(0.5*${upTo(((a + 1.43) / 0.5).toFixed(2))}-${a}))/2)^3`, r: 8, col, trail: 6, at })),
            ...[[0, 'gold', 4.1], [0.8, 'blue', 5.1], [1.6, 'rose', 5.6]].map(([a, col, at]) => ({ t: 'path', pts: Array.from({ length: 31 }, (_, i) => { const u = 1.43 * i / 30; return [90 + 150 * (a + u), 440 - 100 * u ** 3]; }), col, w: 3, at, dur: 0.8 })),
            { t: 'text', x: 605, y: 319, s: 'wait until $a$, then $(x-a)^3$', px: 20, col: 'blue', at: 4 },
            { t: 'text', x: 605, y: 380, s: '$\\dfrac{\\partial f}{\\partial y} = 2\\,y^{-1/3} \\to \\infty$', px: 23, col: 'rose', at: 6 } ] },
        { k: 'draw', h: 'A solution that runs out of time',
          n: 'Smooth has a trap too. Let the slope be y squared. It grows faster than any exponential. Separate and integrate, and from one you get one over one minus x. Watch it go. At x equals one, it is infinite. The story just ends there. So smooth means unique. It doesn\'t mean for ever.',
          items: [
            { t: 'graph', x: 100, y: 130, w: 440, h: 360, xr: [0, 1.3], yr: [0, 12], xt: [0.5, 1], yt: [4, 8, 12], fns: [{ f: '1/(1-x)', col: 'gold', b: 0.9167 }, { f: 'exp(x)', col: 'dim', dash: [7, 7] }], guides: [{ x: 1, y1: 12, col: 'rose' }], dur: 2, at: 2 }, { t: 'text', x: 566, y: 490, s: '$x$', col: 'dim', at: 2 }, { t: 'text', x: 116, y: 110, s: '$y$', col: 'dim', at: 2 },
            { t: 'text', x: 530, y: 372, s: '$e^x$', col: 'dim', px: 21, at: 2.6 },
            { t: 'text', x: 620, y: 150, s: "$y' = y^2,\\;\\; y(0) = 1$", px: 26, col: 'gold', at: 1 },
            { t: 'text', x: 620, y: 218, s: '$\\displaystyle\\int\\!\\frac{dy}{y^2} = \\int\\! dx$', px: 23, at: 3 }, { t: 'text', x: 620, y: 306, s: '$-\\dfrac1y = x - 1$', px: 23, at: 3.4 }, { t: 'text', x: 620, y: 398, s: '$y = \\dfrac{1}{1-x}$', px: 26, col: 'gold', at: 3.8 },
            { t: 'mover', x: `100+338.46*(1-exp(-0.55*${upTo(4.45)}))`, y: `490-30*exp(0.55*${upTo(4.45)})`, r: 8, col: 'gold2', at: 4 }, { t: 'text', x: 448, y: 190, s: 'the end', px: 21, col: 'rose', at: 5 } ] },
        { k: 'q', q: "$y' = y^2$ with $y(0) = 0.5$. At which $x$ does the solution become infinite?",
          qn: 'Again the slope is y squared, but now y starts at a half. At which x does the solution become infinite?',
          o: ['$x = 0.5$', '$x = 1$', '$x = 2$', 'never'], c: 2, a: '$y = \\dfrac{1}{2-x}$, so at $x = 2$',
          w: ['$-\\dfrac1y = x+C$, and the start gives $C = -2$', '$1$ is the answer for a start at $1$; $0.5$ is the start itself', '"Never" trusts a smooth equation to last'],
          an: 'At two. Minus one over y is x plus C, and the start makes C minus two. One belongs to a start at one. And never is the trap we just saw.' },
      ] },

      { t: 'How many fish can you take?', sub: 'Balance points and tipping points', s: [
        { k: 'draw', h: 'Speed against fish',
          n: "Back to the lake. Left alone, it grows by y times one minus y over a hundred, tonnes a year. Plot that against y itself. In the middle, it makes twenty five tonnes a year. Above the axis the fish increase, below it they decrease. Zero and a hundred are balance points. But watch the dots. They run away from zero, and come home to a hundred.",
          items: [
            { t: 'flowline', cx: 345, cy: 315, w: 550, hh: 330, f: 'harvest', p: 0, y: [0, 1.15], v: [-0.3, 0.3], ticks: [[0.5, '50'], [1, '100']], lx: ' ', ly: 'change (tonnes a year)', n: 24, from: [0.01, 1.14], go: 6, rate: 0.7, at: 2 },
            { t: 'text', x: 662, y: 150, s: "$y' = y\\left(1-\\dfrac{y}{100}\\right)$", px: 22, col: 'lime', at: 1 },
            { t: 'text', x: 632, y: 315, s: 'fish', px: 19, col: 'dim', at: 2 }, { t: 'text', x: 309, y: 158, s: '$25$', al: 'c', px: 20, col: 'lime', at: 3 },
            { t: 'text', x: 662, y: 245, s: 'above the axis: more', px: 20, col: 'green', at: 4 }, { t: 'text', x: 662, y: 280, s: 'below the axis: fewer', px: 20, col: 'rose', at: 4.5 },
            { t: 'text', x: 662, y: 365, s: 'unstable: $0$', px: 22, col: 'rose', at: 7 }, { t: 'text', x: 662, y: 402, s: 'stable: $100$', px: 22, col: 'green', at: 7.5 } ] },
        { k: 'tip', warn: true, h: 'Time is not on this graph', wrong: 'The fish go up to $25$ and then come down again.',
          p: "The axis along the bottom is $y$, not time. And $y' = f(y)$ can never turn round: to turn, it must pass a point where $f(y) = 0$, and there it stays.",
          n: "Don't see this as a story in time. Fish going up, then down? They never do. The axis along the bottom is fish. To turn round, y would need zero speed, and zero speed means balance.", strikeAt: 2 },
        { k: 'draw', h: 'Now start fishing',
          n: 'Now catch h tonnes every year. The whole curve sinks by h. At sixteen, it cuts the axis twice. Eighty holds: the filled dot. Twenty is a cliff edge: the open one. Start below it, and the lake dies. Catch more, and the two walk towards each other. At twenty five, they touch. One step more, and they are gone. Every lake now runs down to nothing, however full it was.',
          items: [
            { t: 'flowline', cx: 345, cy: 315, w: 550, hh: 330, f: 'harvest', seq: [{ p: 0 }, { p: 0.16, at: 1, dur: 2 }, { p: 0.25, at: 6, dur: 4 }, { p: 0.3, at: 8, dur: 2 }], y: [0, 1.15], v: [-0.35, 0.3], ticks: [[0.5, '50'], [1, '100']], lx: ' ', ly: 'change (tonnes a year)', n: 26, from: [0.04, 1.14], go: 3, rate: 0.6, at: 0 },
            { t: 'text', x: 632, y: 297, s: 'fish', px: 19, col: 'dim', at: 0 }, { t: 'text', x: 652, y: 150, s: "$y' = y\\left(1-\\dfrac{y}{100}\\right)-h$", px: 20, col: 'lime', at: 0 },
            { t: 'text', x: 655, y: 215, s: '$h = 16$: $\\;20$ and $80$', px: 20, at: 2 }, { t: 'text', x: 655, y: 252, s: '$h = 25$: they meet', px: 20, col: 'gold', at: 7 }, { t: 'text', x: 655, y: 345, s: '$h > 25$: nothing left', px: 20, col: 'rose', at: 8 }, { t: 'text', x: 655, y: 415, s: 'a tipping point', px: 26, col: 'rose', at: 9 } ] },
        { k: 'calc', h: 'The two lakes', q: "$y' = y\\left(1-\\dfrac{y}{100}\\right)-h$. Find the balance points for $h = 24$ and say which is stable. What changes at $h = 26$?",
          qn: 'Find the balance points for a catch of twenty four, and say which is stable. What changes at twenty six?',
          fig: [ { t: 'graph', x: 610, y: 150, w: 290, h: 290, xr: [0, 108], yr: [0, 30], xt: [50, 100], yt: [10, 20, 30], fns: [{ f: 'x*(1-x/100)', col: 'lime' }] }, { t: 'text', x: 626, y: 126, s: 'tonnes a year', px: 18, col: 'dim' }, { t: 'text', x: 900, y: 478, s: 'fish', al: 'r', px: 18, col: 'dim' },
            { t: 'line', x1: 610, y1: 208, x2: 895, y2: 208, col: 'gold', w: 3 }, { t: 'text', x: 755, y: 345, s: 'growth', al: 'c', px: 18, col: 'lime' }, { t: 'text', x: 898, y: 232, s: 'take $24$', al: 'r', px: 18, col: 'gold' },
            { t: 'circle', x: 717.4, y: 208, r: 7, col: 'rose', fill: 'bg1', step: 0 }, { t: 'circle', x: 771.1, y: 208, r: 7, col: 'green', fill: 'green', step: 0 }, { t: 'line', x1: 610, y1: 188.7, x2: 895, y2: 188.7, col: 'rose', w: 3, step: 2 }, { t: 'text', x: 898, y: 165, s: 'take $26$', al: 'r', px: 18, col: 'rose', step: 2 } ],
          steps: [
            { s: '$y^2-100y+2400 = (y-40)(y-60) = 0$: $\\;y = 40$ or $60$', why: 'balance means no change; multiply by $-100$', n: 'Balance means no change. Multiply by minus a hundred, and you have a quadratic. It gives forty and sixty.' },
            { s: "$f' = 1-\\dfrac{y}{50}$: at $60$, $-0.2$; at $40$, $+0.2$", why: 'a falling curve pulls its neighbours back', n: 'Now the slope. At sixty the curve falls, so too many fish means a decrease, back to sixty. Stable. At forty it climbs, and neighbours run away. Unstable.' },
            { s: '$h = 26$: $\\;y^2-100y+2600 = 0$, discriminant $-400$', why: '$100^2-4(2600)$: no real roots, so no balance at all', n: 'At twenty six, the discriminant is minus four hundred. No roots, so nowhere to stop. That was the whole mystery.' } ] },
        { k: 'q', q: 'The second lake, at $26$ a year, is down to $35$ tonnes. In panic you cut the catch to $24$. What happens?',
          qn: 'The second lake is down to thirty five tonnes. In panic, you cut the catch to twenty four, the amount that was safe for ever. What happens?',
          o: ['It recovers to $60$', 'It settles at $40$', 'It stays at $35$', 'It still dies'], c: 3, a: 'It still dies',
          w: ['At $24$ the edge is at $y = 40$, and $35$ is below it', "$y' = 35(0.65)-24 = 22.75-24 = -1.25$", '$60$ needs a start above $40$; $40$ is a balance that pushes everything away'],
          an: 'It still dies. At twenty four, the edge is at forty, and you\'re already below it. The lake makes twenty two point seven five, and you take twenty four. To save it, you must cut much deeper.' },
        { k: 'tip', more: true, h: 'Is there really no warning?',
          p: "Near a stable point, a small disturbance fades like $e^{f'(y^*)t}$. Here $f' = -\\sqrt{1-h/25}$: at $h = 16$ that is $-0.6$, at $h = 24$ only $-0.2$, and at $h = 25$ it is $0$. Recovery gets slower and slower: critical slowing down.",
          n: 'Actually, there is one quiet bell. After a bad winter, a lake returns at a rate given by that slope. At sixteen tonnes, zero point six. At twenty four, zero point two. At the edge, zero. So if something takes longer and longer to recover, be careful.' },
        { k: 'draw', h: 'A switch that remembers',
          n: 'Here c is a knob you turn. The curve shows where y can rest. Gold is stable, the dashed part is not. Start low, and turn the knob up. The low state runs out, and y jumps. Now turn the knob back. It stays up, far past the place where it jumped. Only here does it fall. So at one setting there are two answers, and the past decides.',
          items: [
            { t: 'graph', x: 100, y: 130, w: 440, h: 370, xr: [-0.6667, 0.6667], yr: [-1.5417, 1.5417], at: 1 }, { t: 'text', x: 556, y: 340, s: 'knob $c$', px: 18, col: 'dim', at: 1 }, { t: 'text', x: 334, y: 122, s: '$y$', col: 'dim', at: 1 },
            { t: 'path', pts: S(-1.221, -0.57735, 40), col: 'gold', w: 4, at: 1.3 }, { t: 'path', pts: S(0.57735, 1.221, 40), col: 'gold', w: 4, at: 1.5 }, { t: 'path', pts: S(-0.57735, 0.57735, 40), col: 'rose', w: 3, dash: [8, 7], at: 2 },
            { t: 'text', x: 620, y: 150, s: "$y' = c+y-y^3$", px: 28, col: 'gold', at: 1 },
            { t: 'mover', x: sx(`(-0.57735-0.6436*sqrt(abs(1-${upTo(4)}/4)))`), y: sy(`(-0.57735-0.6436*sqrt(abs(1-${upTo(4)}/4)))`), r: 10, col: 'lime', at: 3, until: 4.6 },
            { t: 'mover', x: `447+330*((1.1547+0.0663*(${past(1)}+1.2-abs(${past(1)}-1.2))/2.4)^3-(1.1547+0.0663*(${past(1)}+1.2-abs(${past(1)}-1.2))/2.4)-0.3849)`, y: sy(`(-0.57735+1.73205*(${upTo(0.7)}/0.7)^2+0.0663*(${past(1)}+1.2-abs(${past(1)}-1.2))/2.4)`), r: 10, col: 'lime', at: 4.6, until: 5 },
            { t: 'line', x1: 447, y1: 380, x2: 447, y2: 182, col: 'lime', w: 2, dash: [5, 6], at: 4.6 },
            { t: 'mover', x: sx(`(0.57735+0.6436*sqrt(abs(1-${upTo(6)}/6)))`), y: sy(`(0.57735+0.6436*sqrt(abs(1-${upTo(6)}/6)))`), r: 10, col: 'lime', at: 5, until: 7 },
            { t: 'mover', x: 193, y: sy(`(0.57735-1.73205*(${upTo(0.7)}/0.7)^2)`), r: 10, col: 'lime', at: 7 }, { t: 'line', x1: 193, y1: 250, x2: 193, y2: 448, col: 'lime', w: 2, dash: [5, 6], at: 7 },
            { t: 'text', x: 620, y: 240, s: 'jumps up at $c = 0.385$', px: 20, col: 'lime', at: 4.8 }, { t: 'text', x: 620, y: 280, s: 'falls at $c = -0.385$', px: 20, col: 'lime', at: 7.2 },
            { t: 'text', x: 620, y: 385, s: 'hysteresis:', px: 24, at: 8 }, { t: 'text', x: 620, y: 424, s: 'the past decides', px: 21, at: 8.4 } ] },
      ] },

      { t: 'Things that swing', sub: 'Springs with and without friction', s: [
        { k: 'draw', h: 'Mass, spring, friction, push',
          n: "So far, nothing could swing. Newton's law has an acceleration in it, so now it can. Mass times acceleration, plus friction, plus the spring, equals the push. Leave out friction and push for now. Pull one mass far and the other a little, and let go. Same rhythm. The period is two pi, root m over k, and the size of the swing isn't in it.",
          items: [
            { t: 'spring', cx: 480, cy: 235, w: 800, hh: 120, k: 4, c: 0, x0: 1, T: 15.7, dur: 15, go: 4, at: 3.6 }, { t: 'spring', cx: 480, cy: 433, w: 800, hh: 120, k: 4, c: 0, x0: 0.4, T: 15.7, dur: 15, go: 4, at: 3.6 },
            { t: 'text', x: 480, y: 118, s: "$m\\,x''+c\\,x'+k\\,x = F(t)$", al: 'c', px: 28, col: 'gold', at: 2 },
            { t: 'text', x: 480, y: 335, s: '$\\omega_0 = \\sqrt{\\dfrac km}$, $\\quad$ period $\\dfrac{2\\pi}{\\omega_0} = 2\\pi\\sqrt{\\dfrac mk}$', al: 'c', px: 23, col: 'lime', at: 6 } ] },
        { k: 'eq', h: 'Add friction, and try $x = e^{rt}$',
          lines: ["m\\,x''+c\\,x'+k\\,x = 0", 'm\\,r^2+c\\,r+k = 0', 'r = \\frac{-c\\pm\\sqrt{c^2-4mk}}{2m}'], box: 2, at: [0, 2, 3],
          note: '$c^2 < 4mk$: it swings. $\\;c^2 = 4mk$: critical. $\\;c^2 > 4mk$: it creeps.',
          n: 'Now friction. Try x equals e to the r t, as its derivatives are copies of itself. Only a quadratic is left. So the fate is in a square root. Negative inside: it swings while it fades. Positive: it only creeps. Zero is the border.' },
        { k: 'draw', h: 'Three cars over one bump',
          n: 'Three cars hit the same bump. The mass is one, k is nine, and only the friction differs. With friction one, it bounces for ages. With six, it is back quickly, and no bounce. With ten, it creeps home. So more friction isn\'t always faster. The best shock absorber sits near the border.',
          items: [
            { t: 'line', x1: 40, y1: 420, x2: 490, y2: 420, col: 'dim', w: 3, at: 0 }, ...car(112, BUMP[0], 'rose', '$c = 1$', 0), ...car(264, BUMP[1], 'lime', '$c = 6$', 0), ...car(416, BUMP[2], 'blue', '$c = 10$', 0),
            { t: 'graph', x: 560, y: 140, w: 340, h: 350, xr: [0, 4.5], yr: [-0.75, 1.1], xt: [1, 2, 3, 4], yt: [1], fns: [{ f: 'exp(-0.5*x)*(cos(2.95804*x)+0.169031*sin(2.95804*x))', col: 'rose' }], at: 2 }, { t: 'text', x: 576, y: 118, s: 'height', px: 18, col: 'dim', at: 2 }, { t: 'text', x: 900, y: 392, s: 'time', al: 'r', px: 18, col: 'dim', at: 2 },
            { t: 'graph', x: 560, y: 140, w: 340, h: 350, xr: [0, 4.5], yr: [-0.75, 1.1], acol: TR, fns: [{ f: '(1+3*x)*exp(-3*x)', col: 'lime' }], at: 3 }, { t: 'graph', x: 560, y: 140, w: 340, h: 350, xr: [0, 4.5], yr: [-0.75, 1.1], acol: TR, fns: [{ f: '(9*exp(-x)-exp(-9*x))/8', col: 'blue' }], at: 4 },
            { t: 'text', x: 735, y: 165, s: '$c = 1$: bounces', px: 20, col: 'rose', at: 2 }, { t: 'text', x: 735, y: 200, s: '$c = 6$: critical', px: 20, col: 'lime', at: 3 }, { t: 'text', x: 735, y: 235, s: '$c = 10$: creeps', px: 20, col: 'blue', at: 4 } ] },
        { k: 'calc', h: 'The best shock absorber', q: "$m = 1$, $k = 9$, starting from $x(0) = 1$, $x'(0) = 0$. Which $c$ is critical? How much is left after $1\\,$s? Compare with $c = 10$.",
          qn: 'Take the car: mass one, k nine, starting at one, at rest. Which c is critical? How much is left after one second? And with c equal to ten?',
          steps: [
            { s: '$c^2 = 4mk = 36$, so $c = 6$ and $r = -3$, twice', why: 'zero under the root', n: 'Critical means zero under the root. C squared is thirty six, so c is six, and r is minus three, twice.' },
            { s: "$x = (A+Bt)\\,e^{-3t}$, and the start gives $x = (1+3t)\\,e^{-3t}$", why: "$x(0) = A = 1$, $\\;x'(0) = B-3A = 0$", n: 'A double root gives one exponential. The other solution is t times it. The start makes A one. The speed there is B minus three A, and that is zero, so B is three.' },
            { s: '$x(1) = 4e^{-3} \\approx 0.20$', why: 'a fifth of the bump left', n: 'After one second, four times e to the minus three. About zero point two.' },
            { s: '$c = 10$: $r = -1, -9$, $\\;x = \\tfrac18(9e^{-t}-e^{-9t})$, $\\;x(1) \\approx 0.41$', why: 'the slow root rules', n: 'With ten, the roots are minus one and minus nine. The slow one rules, and zero point four one is left.' } ] },
        { k: 'q', q: "What does $x''+2x'+5x = 0$ do?",
          qn: 'x double prime, plus two x prime, plus five x, is zero. What does it do?',
          o: ['Creeps back like $e^{-t}$', 'Swings, fading like $e^{-2t}$, a peak every $\\pi$', 'Swings, fading like $e^{-t}$, a peak every $\\pi$', 'Swings, fading like $e^{-t}$, a peak every $\\tfrac{2\\pi}{\\sqrt5}$'], c: 2, a: '$r = -1\\pm2i$: fades like $e^{-t}$, a peak every $\\tfrac{2\\pi}{2} = \\pi$',
          w: ['$c^2-4mk = 4-20 = -16$: it swings', 'B forgets to halve: the fading is $e^{-ct/2m}$', 'D uses $\\omega_0 = \\sqrt5$, but friction slows the swing to $2$'],
          an: 'C. Four minus twenty is negative, so it swings. R is minus one plus or minus two i: fading like e to the minus t, with a peak every pi. B forgot to halve. D used the rhythm without friction.' },
      ] },

      { t: 'Pushing in time', sub: 'Resonance', s: [
        { k: 'draw', h: 'Same push, different rhythm',
          n: 'Now push, gently and for ever. Two identical springs, with a natural rhythm of two. Both feel the same small force. The first is pushed at rhythm two, its own. Every push arrives just in time, and adds a little. The second is pushed at rhythm four. Half the pushes help, and half of them fight. Same force, thirty times the swing.',
          items: [
            { t: 'spring', cx: 480, cy: 218, w: 820, hh: 156, k: 4, c: 0.2, F: 0.6, w0: 2, x0: 0, max: 1.7, T: 30, dur: 17, go: 3, at: 1 }, { t: 'spring', cx: 480, cy: 424, w: 820, hh: 156, k: 4, c: 0.2, F: 0.6, w0: 4, x0: 0, max: 1.7, T: 30, dur: 17, go: 3, at: 1 },
            { t: 'text', x: 232, y: 152, s: 'pushed at $\\omega = 2$', px: 21, col: 'gold', at: 3 }, { t: 'text', x: 232, y: 366, s: 'pushed at $\\omega = 4$', px: 21, col: 'rose', at: 5 },
            { t: 'text', x: 880, y: 366, s: 'amplitude $0.05$', al: 'r', px: 21, col: 'rose', at: 7 }, { t: 'text', x: 880, y: 320, s: 'amplitude $1.5$', al: 'r', px: 21, col: 'gold', at: 7 } ] },
        { k: 'draw', h: 'The resonance curve',
          n: 'After a while the mass moves in the rhythm of the push, and this is how far. Look at the first bracket. At the natural rhythm, it is zero, and only friction is left. So sweep the rhythm. Slow pushes: a small swing. Near two, a peak. Fast pushes: hardly anything. More friction cuts the peak down.',
          items: [
            { t: 'graph', x: 90, y: 140, w: 460, h: 350, xr: [0, 5], yr: [0, 1.65], xt: [1, 2, 3, 4, 5], yt: [0.5, 1, 1.5], fns: [{ f: '0.6/sqrt((4-x^2)^2+0.04*x^2)', col: 'gold' }], trace: { f: 0, x: `4.9*${upTo(9)}/9` }, at: 3 }, { t: 'text', x: 106, y: 116, s: 'amplitude', px: 18, col: 'dim', at: 3 }, { t: 'text', x: 556, y: 527, s: 'rhythm of the push $\\omega$', al: 'r', px: 18, col: 'dim', at: 3 },
            { t: 'graph', x: 90, y: 140, w: 460, h: 350, xr: [0, 5], yr: [0, 1.65], acol: TR, fns: [{ f: '0.6/sqrt((4-x^2)^2+0.25*x^2)', col: 'blue' }, { f: '0.6/sqrt((4-x^2)^2+x^2)', col: 'rose' }], seq: 1, at: 7, dur: 2.2 },
            { t: 'text', x: 575, y: 180, s: '$A = \\dfrac{F_0}{\\sqrt{\\textcolor{#e4eeb2}{(k-m\\omega^2)^2}+(c\\,\\omega)^2}}$', px: 20, at: 0.5 },
            { t: 'text', x: 575, y: 275, s: 'at $\\omega_0$ that part is $0$: $A = \\dfrac{F_0}{c\\,\\omega_0}$', px: 19, col: 'lime', at: 2.3 },
            { t: 'text', x: 575, y: 365, s: '$c = 0.2$: peak $1.5$', px: 20, col: 'gold', at: 5 }, { t: 'text', x: 575, y: 402, s: '$c = 0.5$: peak $0.6$', px: 20, col: 'blue', at: 7.2 }, { t: 'text', x: 575, y: 439, s: '$c = 1$: peak $0.3$', px: 20, col: 'rose', at: 7.5 } ] },
        { k: 'q', q: 'You double the friction $c$ of a weakly damped spring. What happens to the steady swing?',
          qn: 'A spring has weak friction, and you double it. What happens to the steady swing?',
          o: ['It halves at every rhythm', 'It halves at $\\omega_0$ and hardly changes far from it', 'It drops to a quarter at $\\omega_0$', 'The peak moves to $2\\omega_0$'], c: 1, a: 'Half at $\\omega_0$, almost the same far away',
          w: ['At $\\omega_0$: $A = \\dfrac{F_0}{c\\,\\omega_0}$, so twice $c$ gives half', 'Far away $(k-m\\omega^2)^2$ is much bigger than $(c\\,\\omega)^2$', 'A quarter forgets the square root; the place of the peak comes from $k$ and $m$'],
          an: 'It halves at the natural rhythm, where friction is all that holds it. Far away, the other bracket rules, and friction hardly counts.' },
        { k: 'calc', h: 'No friction at all', q: "$x''+4x = \\cos2t$, starting from rest at $0$. Find $x(t)$.",
          qn: 'Now take friction away. X double prime plus four x is cosine two t, starting from rest at zero. Find x.',
          fig: [ { t: 'graph', x: 600, y: 140, w: 310, h: 320, xr: [0, 15.7], yr: [-4.2, 4.2], xt: [5, 10, 15], yt: [-4, 4] }, { t: 'text', x: 915, y: 330, s: '$t$', col: 'dim' }, { t: 'text', x: 616, y: 124, s: '$x$', col: 'dim' },
            { t: 'graph', x: 600, y: 140, w: 310, h: 320, xr: [0, 15.7], yr: [-4.2, 4.2], acol: TR, fns: [{ f: 'x/4', col: 'blue', dash: [7, 7], w: 2 }, { f: '-x/4', col: 'blue', dash: [7, 7], w: 2 }], step: 3 }, { t: 'graph', x: 600, y: 140, w: 310, h: 320, xr: [0, 15.7], yr: [-4.2, 4.2], acol: TR, fns: [{ f: 'x*sin(2*x)/4', col: 'gold' }], dur: 4, step: 3 } ],
          steps: [
            { s: "Try $x = A\\cos2t$: $\\;x''+4x = 0$ for every $A$", why: 'the push has the natural rhythm, $\\omega_0 = 2$', n: 'The obvious guess is a cosine. But put it in, and you get zero. That\'s already a free swing. It can\'t answer a push.' },
            { s: 'So multiply by $t$: try $x = Bt\\sin2t$', why: 'the double root trick again', n: 'So use the trick from before. Multiply by t. I use sine, as the swing lags a quarter turn behind the push.' },
            { s: "$x'' = 4B\\cos2t-4Bt\\sin2t$, so $x''+4x = 4B\\cos2t$", why: 'the parts with $t$ cancel', n: 'Differentiate twice. The parts with t cancel against four x, and four B cosine two t is left.' },
            { s: '$B = \\tfrac14$: $\\;x = \\tfrac14\\,t\\sin2t$', why: 'and $x(0) = x\'(0) = 0$ already', n: 'So B is a quarter. The swing grows in a straight line, without end. In a real thing, something breaks first.' } ] },
      ] },

      { t: 'Put it to work', sub: 'One lake, eight marks', s: [
        { k: 'xq', ctx: "A larger lake follows $y' = 2y\\left(1-\\dfrac{y}{200}\\right)-h$, with $y$ in tonnes and $t$ in years. At first $h = 75$.",
          ctxn: 'A larger lake changes by two y, times one minus y over two hundred, minus h, with y in tonnes. At first, h is seventy five.',
          parts: [
            { q: 'Find the balance points and say, with a reason, which is stable.', qn: 'Find the balance points, and say with a reason which is stable.', m: 4,
              a: ['M1 $2y-\\dfrac{y^2}{100}-75 = 0$, so $y^2-200y+7500 = 0$', 'A1 $y = 50$ and $y = 150$', "M1 $f'(y) = 2-\\dfrac{y}{50}$", "A1 $f'(150) = -1 < 0$: stable. $f'(50) = +1 > 0$: unstable"],
              w: 'The reason is worth a mark: the sign of $f\'$, or the signs of $f$ on both sides.',
              an: 'Put the change equal to zero: fifty, and a hundred and fifty. The slope is minus one at the upper one, so stable. It\'s plus one at fifty, so unstable.' },
            { q: 'What is the largest catch that could go on for ever?', qn: 'What is the largest catch that could go on for ever?', m: 2,
              a: ['M1 Largest growth at $y = 100$', 'A1 $h = 2(100)(0.5) = 100$ tonnes a year'],
              an: 'The top of the parabola is half way. It gives a hundred tonnes a year, and no more.' },
            { q: 'Disease leaves only $40$ tonnes. Below what value must $h$ be cut for the lake to recover?', qn: 'Disease leaves only forty tonnes. Below what must h be cut for the lake to recover?', m: 2,
              a: ["M1 Recovery needs $y' > 0$ at $y = 40$", 'A1 $h < 2(40)(0.8) = 64$'],
              w: '$h = 74$ is not enough: going back a little does not bring the old state back.',
              an: 'It must grow at forty. There the lake makes sixty four. So h must go below sixty four.' } ] },
        { k: 'sum', p: ["$y' = f(x,y)$: a slope at every point. Follow it, by eye or by computer", 'Smooth in $y$: one solution through each point, but perhaps not for ever', "$y' = f(y)$: zeros are balance points; $f' < 0$ stable, $f' > 0$ unstable", 'When two balance points meet, they vanish: a tipping point', "$mr^2+cr+k = 0$: swings, critical, or creeps", 'Pushed at $\\omega_0$: amplitude $\\dfrac{F_0}{c\\,\\omega_0}$, held only by friction'],
          n: 'So. The equation gives a direction at every point, and you follow it. Where it\'s smooth, there is one path. Its zeros are the balance points, and when two of them meet, they vanish. A quadratic says how a spring comes to rest. And at its own rhythm, only friction holds it back. So when somebody says it\'s only two tonnes more, ask to see the parabola.' },
      ] },
    ],
  });
})();
