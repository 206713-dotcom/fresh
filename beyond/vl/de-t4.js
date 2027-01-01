// Differential Equations and Chaos, topic 4: Waves and heat. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the temperature or the string gold, the start blue, what is warm or goes wrong rose, what settles green, the parts lime.
(function () {
  const PI = Math.PI, TAU = 2 * PI, NO = 'rgba(0,0,0,0)', f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4);
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`;            // time that stops at T
  // a curve that moves: short lines whose ends are expressions in t. P(v) gives [x, y] for v from 0 to 1.
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 4, dur: .1 }, more)); };
  // the ground: a year lasts 9 seconds, soil with k = 5.0e-7 m2/s, so a = 0.446 per metre
  const AG = .4462, YR = `(${TAU.toFixed(5)}*t/9)`;
  const ground = (cx, y0, pm, amp, deep, more) => moving(36, v => { const d = deep * v; return [`${cx}+${f4(amp * Math.exp(-AG * d))}*cos(${YR}-${f4(AG * d)})`, f1(y0 + pm * d)]; }, more);
  const swing = (cx, y0, pm, amp, deep, s) => ({ t: 'path', pts: Array.from({ length: 41 }, (_, i) => [f1(cx + s * amp * Math.exp(-AG * deep * i / 40)), f1(y0 + pm * deep * i / 40)]), col: 'dim', w: 1.6, dash: [6, 6] });
  const DAY = '(560+330*(t/9-floor(t/9)))';
  // the hill and the valley
  const HV = x => 295 - 105 * Math.sin((x - 80) / 820 * TAU);
  const nb = (x, col, at, more) => { const a = x - 75, b = x + 75, m = (HV(a) + HV(b)) / 2; return [
    { t: 'line', x1: a, y1: f1(HV(a)), x2: b, y2: f1(HV(b)), col: 'dim', w: 2, dash: [6, 5], at }, ...[a, b].map(u => ({ t: 'circle', x: u, y: f1(HV(u)), r: 6, fill: 'blue', col: 'blue', at })), { t: 'circle', x, y: f1(HV(x)), r: 8, fill: col, col, at }].concat(more ? [{ t: 'arrow', x1: x, y1: f1(HV(x) + 12 * Math.sign(m - HV(x))), x2: x, y2: f1(HV(x) + 72 * Math.sign(m - HV(x))), col, w: 5, at: at + .6 }] : []); };
  // running backwards: the hill, and a tiny error in wave ten
  const S = `(0.0652*${upTo(9)}/9)`, back = moving(120, v => [f1(110 + 740 * v), `400-${f4(160 * Math.sin(PI * v))}*exp(${S})-(${f4(.16 * Math.sin(10 * PI * v))})*exp(100*${S})`], { w: 3.4 }), calm = Array.from({ length: 61 }, (_, i) => [f1(110 + 740 * i / 60), f1(400 - 160 * Math.sin(PI * i / 60))]);
  // a hill on a long string, let go
  const RUN = `(29*${upTo(11.5)})`, split = moving(90, v => { const x = f1(80 + 800 * v); return [x, `360-85*exp(-((${x}-480-${RUN})/52)^2)-85*exp(-((${x}-480+${RUN})/52)^2)`]; }, {});
  const sq = [[600, 380], [750, 380], [750, 220], [900, 220]];

  BVL.add('de-t4', {
    title: 'Waves and heat',
    intro: 'A cellar that is warmest in January, a hill of heat that sinks, a string with a note and a drum without one. All of it is sine waves, once you know how to cut a shape into them and what time does to each.',
    chapters: [
      { t: 'The cellar that is late', sub: 'Warmest in January', s: [
        { k: 'draw', h: 'Seven metres down',
          n: "Dig a cellar seven metres deep, and something odd happens. Up at the surface, July is hot and January is cold. Follow the temperature down as the year goes by. The swing gets smaller, and it gets late. At seven metres it's half a year late: warmest in January, coldest in July. Nobody heats it. One equation does that. And with one small change, it tells you why a guitar has a note, and a drum hasn't.",
          items: [
            { t: 'line', x1: 80, y1: 150, x2: 470, y2: 150, col: 'lime', w: 4, at: 0 }, { t: 'text', x: 80, y: 128, s: 'surface', col: 'lime', px: 19, at: 0 }, { t: 'arrow', x1: 80, y1: 150, x2: 80, y2: 500, col: 'dim', w: 2, at: 0 }, { t: 'text', x: 92, y: 488, s: 'depth', col: 'dim', px: 18, at: 0 },
            { t: 'line', x1: 80, y1: 395, x2: 470, y2: 395, col: 'dim', w: 1.6, dash: [6, 6], at: .4 }, { t: 'text', x: 92, y: 414, s: '7 m: the cellar', col: 'blue', px: 19, at: .4 },
            { t: 'line', x1: 300, y1: 150, x2: 300, y2: 500, col: 'axis', w: 1.4, at: 2 }, { t: 'text', x: 168, y: 176, s: 'cold', al: 'r', col: 'blue', px: 18, at: 2 }, { t: 'text', x: 440, y: 176, s: 'warm', col: 'rose', px: 18, at: 2 },
            ...ground(300, 150, 35, 130, 10, { at: 2 }), { t: 'mover', x: `300+${f4(130 * Math.exp(-AG * 7.04))}*cos(${YR}-3.1416)`, y: 395, r: 8, col: 'blue', at: 2 }, { t: 'mover', x: `300+130*cos(${YR})`, y: 150, r: 8, col: 'rose', at: 2 },
            { ...swing(300, 150, 35, 130, 10, 1), at: 3 }, { ...swing(300, 150, 35, 130, 10, -1), at: 3 },
            { t: 'graph', x: 560, y: 150, w: 330, h: 120, xr: [0, 1], yr: [-1.1, 1.1], fns: [{ f: 'cos(2*pi*x)', col: 'rose' }], at: 1 }, { t: 'text', x: 580, y: 124, s: 'at the surface', col: 'rose', px: 19, at: 1 },
            { t: 'graph', x: 560, y: 340, w: 330, h: 120, xr: [0, 1], yr: [-1.1, 1.1], fns: [{ f: '-cos(2*pi*x)', col: 'blue' }], at: 4 }, { t: 'text', x: 580, y: 314, s: 'in the cellar (23 times larger)', col: 'blue', px: 18, at: 4 },
            ...[[145, 282], [334, 462]].map(([y1, y2]) => ({ t: 'line', x1: DAY, y1, x2: DAY, y2, col: 'gold2', w: 2, dash: [5, 5], at: 2, dur: .2 })),
            ...[['July', 560], ['January', 725], ['July', 890]].map(([s, x]) => ({ t: 'text', x, y: 488, s, al: 'c', col: 'dim', px: 18, at: 1 })) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what the heat equation does to a shape', 'Cut a shape into sine waves', 'Follow each wave, in a rod and on a string', 'Work out how deep that cellar must be'],
          n: "The whole trick is to cut a shape into sine waves, and see what time does to each. At the end you'll work out those seven metres yourself." },
      ] },

      { t: 'Hills sink, valleys fill', sub: 'The heat equation', s: [
        { k: 'draw', h: 'Ask your neighbours',
          n: "Here's the temperature along a thin rod. Take a point on top of a hill. Both neighbours are colder, so it loses heat to both, and falls. In a valley both are warmer, so it rises. And on a straight slope? One neighbour is warmer, the other colder by the same amount. What comes in goes out. So it isn't the height that counts, or the slope. It's the bending: the second derivative.",
          items: [
            { t: 'line', x1: 80, y1: 420, x2: 900, y2: 420, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 900, y: 443, s: 'place $x$', al: 'r', col: 'dim', px: 18, at: 0 }, { t: 'text', x: 80, y: 130, s: 'temperature $u$', col: 'dim', px: 18, at: 0 },
            { t: 'path', pts: Array.from({ length: 83 }, (_, i) => [80 + 10 * i, f1(HV(80 + 10 * i))]), col: 'gold', w: 4, at: 0, dur: 1.6 },
            ...nb(285, 'rose', 1, 1), { t: 'text', x: 303, y: 240, s: 'falls', col: 'rose', px: 21, at: 2 }, ...nb(695, 'green', 3, 1), { t: 'text', x: 712, y: 325, s: 'rises', col: 'green', px: 21, at: 3.5 },
            ...nb(490, 'ink', 4), { t: 'text', x: 520, y: 275, s: 'stays', px: 21, at: 6 },
            { t: 'text', x: 480, y: 485, s: '$\\dfrac{\\partial u}{\\partial t} = k\\,\\dfrac{\\partial^2 u}{\\partial x^2}$', al: 'c', col: 'gold2', px: 28, at: 8 } ] },
        { k: 'draw', h: 'Two warm patches, both ends in ice',
          n: "Let it run. Two warm patches, and both ends kept in ice. The sharp edges go first. Then the gap fills up, the two hills become one, and from then on it only sinks. But why do edges die so fast, and wide hills so slowly? For that, you need the one kind of curve that heat can't bend out of shape.",
          items: [{ t: 'heat', from: 'two', cx: 480, cy: 285, w: 780, hh: 300, T: .065, dur: 12, at: 0, go: 1 }, { t: 'text', x: 480, y: 496, s: 'the rod itself', al: 'c', col: 'dim', px: 18, at: .5 }] },
        { k: 'draw', h: 'A sine wave only gets lower',
          n: "Take sine of n x. Differentiate twice, and the same sine comes back, times minus n squared. So heat makes it lower, and that's all. Now start three of them together. Wave one takes its time. Wave two dies four times as fast, and wave three nine times. Wave ten? A hundred times. That's why edges vanish first. They're made of fast waves.",
          items: [
            ...[1, 2, 3].flatMap((n, i) => { const y = [178, 290, 400][i]; return [{ t: 'heat', from: x => Math.sin(n * PI * x), bar: 0, ly: 0, cx: 330, cy: y + 20 - 31, w: 480, hh: 62, T: .075, dur: 11, at: 3, go: 3.2 }, { t: 'text', x: 600, y: y - 12, s: ['$\\sin x$', '$\\sin 2x$', '$\\sin 3x$'][i], col: 'blue', px: 23, at: 3 }, { t: 'text', x: 710, y: y - 12, s: ['$\\times\\; e^{-kt}$', '$\\times\\; e^{-4kt}$', '$\\times\\; e^{-9kt}$'][i], col: 'gold', px: 23, at: 4 + i * .6 }]; }),
            { t: 'text', x: 120, y: 500, s: "$(\\sin nx)'' = -n^2 \\sin nx$", col: 'lime', px: 22, at: 1 }, { t: 'text', x: 510, y: 500, s: '$u = \\sin nx\\; e^{-kn^2t}$', col: 'gold2', px: 24, at: 2 } ] },
        { k: 'calc', h: 'Two waves in a rod', q: 'A rod from $0$ to $\\pi$ has both ends at $0$, and $k = 1$. It starts as $u = 4\\sin x + 3\\sin 5x$. Find $u(x,t)$. How high is each wave at $t = 0.1$?',
          qn: 'A rod of length pi has both ends at zero, and k is one. It starts as four sine x plus three sine five x. Find u at any later time. How high is each wave at zero point one?',
          fig: [
            { t: 'graph', x: 610, y: 150, w: 290, h: 290, xr: [0, PI], yr: [0, 7.5], fns: [{ f: '4*sin(x)+3*sin(5*x)', col: 'blue', dash: [7, 6] }] }, { t: 'text', x: 625, y: 128, s: '$u$', col: 'dim', px: 20 }, { t: 'text', x: 900, y: 462, s: '$\\pi$', al: 'c', col: 'dim', px: 20 }, { t: 'text', x: 810, y: 165, s: '$t = 0$', col: 'blue', px: 19 },
            { t: 'graph', x: 610, y: 150, w: 290, h: 290, xr: [0, PI], yr: [0, 7.5], acol: NO, fns: [{ f: `${f4(4 * Math.exp(-.1))}*sin(x)+${f4(3 * Math.exp(-2.5))}*sin(5*x)`, col: 'gold', w: 4 }], step: 2 }, { t: 'text', x: 810, y: 258, s: '$t = 0.1$', col: 'gold', px: 19, step: 2 } ],
          steps: [
            { s: '$b_1 = 4, \\quad b_5 = 3$', why: 'the start is already cut into waves', n: 'No integrals here. The start is already two waves, one and five.' },
            { s: '$u = 4e^{-t}\\sin x + 3e^{-25t}\\sin 5x$', why: 'wave $n$ gets $e^{-n^2t}$', n: 'Each wave gets its own exponential. One squared is one, five squared is twenty five.' },
            { s: '$4e^{-0.1} = 3.62, \\qquad 3e^{-2.5} = 0.25$', why: '$90\\%$ left, and $8\\%$ left', n: 'At zero point one, the slow wave still has ninety per cent of its height. The fast one has eight. The wiggles are gone, and the hill has hardly noticed.' } ] },
        { k: 'q', q: 'In a rod with both ends at $0$, the first wave has halved after $18$ minutes. When has the third wave halved?',
          qn: 'In a rod with both ends at zero, the first wave has halved after eighteen minutes. When has the third wave halved?',
          o: ['After $6$ minutes', 'After $2$ minutes', 'After $54$ minutes', 'After $18$ minutes too'], c: 1, a: 'After $2$ minutes',
          w: ['The rate has $n^2$: $3^2 = 9$ times as fast, $18 \\div 9 = 2$', '$6$ forgets the square', '$54$ makes the finer wave slower: it is faster'],
          an: 'After two minutes. The rate goes with n squared, so the third wave is nine times as fast. Six minutes forgets the square, and fifty four goes the wrong way.' },
        { k: 'tip', warn: true, h: 'Twice the size', wrong: 'A rod twice as long needs twice the time.',
          p: 'In a rod of length $L$ wave $n$ dies like $e^{-k(n\\pi/L)^2t}$. Double $L$ and it takes $2^2 = 4$ times as long. A potato twice as big in every direction: four times as long.',
          n: "Twice as long, so twice the time? No. The length is squared as well, so it takes four times as long. A potato that needs twenty minutes, made twice as big in every direction, needs eighty." },
      ] },

      { t: 'Any shape from sines', sub: 'Fourier\'s wild claim', s: [
        { k: 'draw', h: 'How much of wave three is in there?',
          n: "Few rods start as a neat pair of waves. So how much of wave three is hiding in a shape? Multiply by wave three, and take the area. If what's there is another wave, say wave two, the product goes up and down, and its area is exactly zero. But wave three times itself is never negative, and its area is pi. So it works like a filter. Only your wave comes through.",
          items: [
            { t: 'graph', x: 80, y: 150, w: 370, h: 190, xr: [-PI, PI], yr: [-1.1, 1.1], fns: [{ f: 'sin(2*x)*sin(3*x)', col: 'blue', fill: 'rgba(140,200,255,.28)' }], trace: { f: 0, x: `-3.14+6.28*${upTo(6)}/6` }, at: 3, dur: 2 }, { t: 'text', x: 265, y: 122, s: '$\\sin 2x \\cdot \\sin 3x$', al: 'c', col: 'blue', px: 23, at: 3 }, { t: 'text', x: 265, y: 375, s: 'area $= 0$', al: 'c', col: 'blue', px: 23, at: 3.7 },
            { t: 'graph', x: 520, y: 150, w: 370, h: 190, xr: [-PI, PI], yr: [-1.1, 1.1], fns: [{ f: 'sin(3*x)^2', col: 'gold', fill: 'rgba(232,189,98,.3)' }], at: 4, dur: 2 }, { t: 'text', x: 705, y: 122, s: '$\\sin 3x \\cdot \\sin 3x$', al: 'c', col: 'gold', px: 23, at: 4 }, { t: 'text', x: 705, y: 375, s: 'area $= \\pi$', al: 'c', col: 'gold', px: 23, at: 4.6 },
            { t: 'text', x: 480, y: 455, s: '$b_n = \\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f(x)\\,\\sin nx\\;dx$', al: 'c', col: 'gold2', px: 27, at: 5 } ] },
        { k: 'eq', h: 'The Fourier series',
          lines: ['f(x) = \\frac{a_0}{2} + \\sum_{n=1}^{\\infty}\\left(a_n\\cos nx + b_n\\sin nx\\right)', 'a_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\cos nx\\,dx, \\qquad b_n = \\frac1\\pi\\int_{-\\pi}^{\\pi} f(x)\\sin nx\\,dx'], box: 1,
          note: 'Odd $f$: only sines. Even $f$: only cosines and the constant.',
          n: "Cosines work in the same way. And the constant, a nought over two, is simply the average of f. Before you integrate anything, look at the symmetry. An odd function has only sines, an even one only cosines, and half your work is gone." },
        { k: 'calc', h: 'The square wave', q: '$f(x) = 1$ for $0 < x < \\pi$ and $-1$ for $-\\pi < x < 0$. Find its Fourier series. What does it say at $x = \\tfrac\\pi2$?',
          qn: 'This square wave is one for x between zero and pi, and minus one for x between minus pi and zero. Find its Fourier series. What does it say at x equal to pi over two?',
          fig: [
            { t: 'line', x1: 595, y1: 300, x2: 910, y2: 300, col: 'axis', w: 1.8 }, { t: 'line', x1: 750, y1: 190, x2: 750, y2: 410, col: 'axis', w: 1.8 }, { t: 'path', pts: sq, col: 'blue', w: 3 }, { t: 'text', x: 738, y: 220, s: '$1$', al: 'r', col: 'dim', px: 18 }, { t: 'text', x: 764, y: 380, s: '$-1$', col: 'dim', px: 18 }, { t: 'text', x: 880, y: 322, s: '$\\pi$', al: 'c', col: 'dim', px: 19 }, { t: 'text', x: 630, y: 322, s: '$-\\pi$', al: 'c', col: 'dim', px: 19 },
            { t: 'fourier', wave: 'square', n: 7, lab: 0, cx: 750, cy: 300, w: 300, hh: 216, step: 2 }, { t: 'text', x: 750, y: 440, s: 'waves 1, 3, 5 and 7', al: 'c', col: 'gold', px: 18, step: 2 }, { t: 'circle', x: 825, y: 220, r: 8, fill: 'rose', col: 'rose', step: 3 } ],
          steps: [
            { s: 'Odd: $b_n = \\dfrac2\\pi\\displaystyle\\int_0^\\pi \\sin nx\\,dx$', why: 'odd times odd is even: twice the right half', n: 'It\'s odd, so only sines. Take the right half twice, where f is just one.' },
            { s: '$b_n = \\dfrac{2}{\\pi n}(1-\\cos n\\pi)$: $\\dfrac{4}{\\pi n}$ for odd $n$, else $0$', why: '$\\cos n\\pi = (-1)^n$', n: 'Integrate. Cosine n pi is one for even n and minus one for odd n. So the even waves drop out, and the odd ones get four over n pi.' },
            { s: '$f = \\dfrac4\\pi\\left(\\sin x + \\dfrac{\\sin 3x}{3} + \\dfrac{\\sin 5x}{5} + \\cdots\\right)$', why: 'only odd waves', n: 'Wave one, a third of wave three, a fifth of wave five, and so on.' },
            { s: '$1 - \\dfrac13 + \\dfrac15 - \\dfrac17 + \\cdots = \\dfrac\\pi4$', why: '$x = \\tfrac\\pi2$: $f = 1$', n: 'Now put in pi over two. There f is one, and the sines go one, minus one, one. Out comes a quarter of pi, from nothing but odd numbers.' } ] },
        { k: 'draw', h: 'Watch it grow',
          n: "Let's watch. One wave is a poor start. Add the third, then the fifth. By nine you can see the walls. And up to forty nine. In eighteen hundred and seven Fourier claimed this works for any curve, and Paris didn't believe him. Well, look at the jump. There's a spike, about nine per cent of the jump, and more waves don't lower it. They only make it thinner.",
          items: [{ t: 'fourier', wave: 'square', cx: 480, cy: 310, w: 800, hh: 350, parts: 0, seq: [{ n: 1 }, { n: 3, at: 2 }, { n: 5, at: 2.6 }, { n: 9, at: 3 }, { n: 49, at: 4 }], at: 0 }, { t: 'circle', x: 496, y: 158, r: 26, col: 'rose', w: 3, at: 7 }, { t: 'text', x: 520, y: 215, s: 'the spike stays', col: 'rose', px: 18, at: 7 }] },
        { k: 'draw', h: 'Wheels on wheels',
          n: "The same sum, seen another way. The big wheel turns once. The next sits on its rim, a third of the size, and turns three times as fast. Then a fifth, five times as fast. The height of the last point draws the wave.",
          items: [{ t: 'fourier', wave: 'square', circles: 1, n: 7, cx: 480, cy: 310, w: 840, hh: 400, turns: 1.5, speed: 1.1, at: 0 }, { t: 'text', x: 278, y: 505, s: 'sizes $1, \\tfrac13, \\tfrac15, \\tfrac17$', al: 'c', col: 'lime', px: 20, at: 2 }, { t: 'text', x: 700, y: 505, s: 'height of the last point', al: 'c', col: 'gold', px: 20, at: 4 }] },
        { k: 'q', q: '$f(x) = 3 + 2\\cos x - 5\\sin 4x$. What is $a_0$ in its Fourier series?',
          qn: 'The function f is three, plus two cosine x, minus five sine four x. What is a nought in its Fourier series?',
          o: ['$3$', '$6$', '$1.5$', '$0$'], c: 1, a: '$a_0 = 6$',
          w: ['The series begins with $\\tfrac{a_0}2$, and that is $3$', '$3$ forgets the half', '$1.5$ halves the wrong way'],
          an: 'Six. The constant in the series is a nought over two, and that has to be three. Three is the classic slip.' },
      ] },

      { t: 'Back to the rod', sub: 'And why time has a direction', s: [
        { k: 'draw', h: 'A warm rod, and suddenly ice',
          n: "Now put the two together. A rod is equally warm all the way along, and then both ends go into ice. Inside the rod, that start is our square wave. Wave one, a third of wave three, a fifth of wave five. Let each one die at its own speed. The high waves go at once. A moment later it's nearly wave one alone, one smooth hill, sinking.",
          items: [{ t: 'heat', from: () => 1, cx: 480, cy: 305, w: 780, hh: 250, T: .16, dur: 13, ly: 'temperature', at: 0, go: 4 }, { t: 'text', x: 520, y: 133, s: '$\\dfrac4\\pi\\left(\\sin\\dfrac{\\pi x}{L}\\,e^{-t/\\tau} + \\dfrac13\\sin\\dfrac{3\\pi x}{L}\\,e^{-9t/\\tau} + \\cdots\\right)$', al: 'c', col: 'gold2', px: 18, at: 3 }, { t: 'text', x: 480, y: 503, s: '$\\tau = \\dfrac{L^2}{\\pi^2k}$', al: 'c', col: 'dim', px: 18, at: 4 }] },
        { k: 'draw', h: 'Now run it backwards',
          n: "Can you run the film backwards, and find the past? Here's a smooth hill. My thermometer is good, but there's a tiny error in wave ten. Forwards, it would die a hundred times as fast as the hill. So backwards it grows a hundred times as fast. Watch. It eats everything. That's why nobody can look at lukewarm tea and say where the ice cube was. This equation knows which way time runs.",
          items: [
            { t: 'line', x1: 110, y1: 400, x2: 850, y2: 400, col: 'axis', w: 2, at: 0 }, { t: 'path', pts: calm, col: 'gold', w: 3.4, at: 1, until: 5 }, { t: 'path', pts: calm, col: 'blue', w: 2, dash: [7, 6], at: 5 }, ...back.map(q => Object.assign(q, { at: 5 })),
            { t: 'text', x: 170, y: 522, s: 'error in wave 10 at the start: $0.1\\%$ of the height', col: 'rose', px: 20, at: 2 }, { t: 'text', x: 110, y: 130, s: 'forwards: $\\times\\,e^{-100t}$', col: 'green', px: 22, at: 3 }, { t: 'text', x: 605, y: 130, s: 'backwards: $\\times\\,e^{+100t}$', col: 'rose', px: 22, at: 4 } ] },
        { k: 'tip', h: 'The ends are not at zero?',
          p: 'Take the steady state away first. Ends at $20$ and $80$, length $3$: $s(x) = 20 + 20x$. Put $u = s + v$. Then $v$ has both ends at $0$, and the sine series works for $v$.',
          n: "Exam tip. This sine series only fits ends at zero. If they're at twenty and eighty, take away the steady state first, the straight line between them. What's left has both ends at zero, and dies out wave by wave." },
        { k: 'q', q: 'A rod is wrapped so that no heat can leave, not even at the ends. One half starts at $100^\\circ$, the other at $0^\\circ$. After a long time the temperature is',
          qn: 'A rod is wrapped so that no heat can leave, not even at the ends. Half starts at a hundred degrees, half at zero. What is the temperature after a long time?',
          o: ['$0^\\circ$ everywhere', '$50^\\circ$ everywhere', 'a straight line from $100^\\circ$ to $0^\\circ$', 'still a step, only lower'], c: 1, a: '$50^\\circ$ everywhere',
          w: ['No heat leaves, so the average stays $50^\\circ$', 'A line from $100^\\circ$ to $0^\\circ$ still has heat flowing: something must hold its ends', '$0^\\circ$ needs ice at the ends', 'A step is the first thing to go'],
          an: "Fifty everywhere. No heat leaves, so the average can't change. In a straight line heat still flows, and that only lasts if something holds the ends." },
      ] },

      { t: 'One dot more', sub: 'Strings remember', s: [
        { k: 'draw', h: 'Pull up a hill, and let go',
          n: "Now bend a string instead of warming a rod. Where it bends, it pulls itself straight, just like heat. But a force gives an acceleration, not a speed. So you differentiate by time once more: u t t equals c squared u x x. Pull up a hill, and let go. It doesn't sink. It splits in two, each half as high, and they run apart with speed c. Nothing is smoothed, and nothing is forgotten.",
          items: [
            { t: 'text', x: 200, y: 200, s: '$\\dfrac{\\partial^2 u}{\\partial t^2} = c^2\\,\\dfrac{\\partial^2 u}{\\partial x^2}$', al: 'c', col: 'gold2', px: 28, at: 3 },
            { t: 'path', pts: Array.from({ length: 101 }, (_, i) => { const x = 80 + 8 * i; return [x, f1(360 - 170 * Math.exp(-(((x - 480) / 52) ** 2)))]; }), col: 'gold', w: 4, at: 0, until: 5 }, { t: 'path', pts: Array.from({ length: 101 }, (_, i) => { const x = 80 + 8 * i; return [x, f1(360 - 170 * Math.exp(-(((x - 480) / 52) ** 2)))]; }), col: 'blue', w: 2, dash: [7, 6], at: 5 },
            ...[[480, 205, 1]].map(([x, y]) => ({ t: 'arrow', x1: x, y1: y, x2: x, y2: y + 62, col: 'rose', w: 5, at: 1, until: 5 })), { t: 'text', x: 560, y: 225, s: 'pulls back', col: 'rose', px: 20, at: 1, until: 5 },
            ...split.map(q => Object.assign(q, { at: 5 })), { t: 'arrow', x1: 620, y1: 410, x2: 760, y2: 410, col: 'dim', w: 3, at: 6 }, { t: 'arrow', x1: 340, y1: 410, x2: 200, y2: 410, col: 'dim', w: 3, at: 6 }, { t: 'text', x: 690, y: 436, s: 'speed $c$', al: 'c', px: 20, at: 6 }, { t: 'text', x: 270, y: 436, s: 'speed $c$', al: 'c', px: 20, at: 6 },
            { t: 'text', x: 480, y: 492, s: '$c = \\sqrt{\\dfrac{\\text{tension}}{\\text{mass per metre}}}$', al: 'c', col: 'lime', px: 21, at: 6.6 } ] },
        { k: 'draw', h: 'Tie down both ends',
          n: "Tie down both ends, and only certain waves fit. They're the same sines as in the rod. But they don't die now, they swing. Wave two swings twice as fast as wave one, and wave three, three times as fast. Whole numbers, so your ear melts them into one note. And the points that never move are called nodes.",
          items: [
            ...[1, 2, 3].flatMap((n, i) => { const y = [165, 290, 415][i]; return [{ t: 'string', modes: [[n, 1]], nodes: n > 1 ? 1 : 0, cx: 350, cy: y, w: 540, amp: 42, speed: 2, at: 1 }, { t: 'text', x: 660, y, s: [`$f_1 = \\dfrac{c}{2L}$`, '$f_2 = 2f_1$', '$f_3 = 3f_1$'][i], col: ['gold2', 'gold', 'gold'][i], px: 24, at: i ? 3 : 2 }]; }),
            { t: 'text', x: 350, y: 496, s: '$\\sin\\dfrac{n\\pi x}{L}\\,\\cos\\dfrac{n\\pi ct}{L}$', al: 'c', col: 'lime', px: 22, at: 2 }, { t: 'text', x: 815, y: 415, s: '2 nodes', col: 'rose', px: 20, at: 5 }, { t: 'text', x: 815, y: 290, s: '1 node', col: 'rose', px: 20, at: 5 } ] },
        { k: 'q', q: 'You want a string to sound an octave higher, at twice the frequency, by tightening it. Its tension must become',
          qn: 'You want a string to sound an octave higher, at twice the frequency, just by tightening it. What must happen to its tension?',
          o: ['$\\sqrt2$ times as large', 'twice as large', '$4$ times as large', '$8$ times as large'], c: 2, a: '$4$ times as large',
          w: ['$f_1 = \\dfrac{c}{2L}$, so $c$ must double', '$c = \\sqrt{\\text{tension}/\\ldots}$: double $c$, four times the tension', 'Twice the tension gives only $\\sqrt2$ times the frequency'],
          an: 'Four times. The frequency goes with c, and c goes with the square root of the tension. Doubling the tension gives only root two. A real string would probably snap first.' },
        { k: 'draw', h: 'It matters where you pluck',
          n: "So what changes when you pluck somewhere else? The start is a triangle, and you cut it into waves. Pull it in the middle, and every even wave is missing. They have a node just where you pulled. That sounds soft and hollow. Now pull it at one tenth. Wave two is nearly half as strong as wave one, and three, four and five are all there. Bright and sharp. Same string, same note, another mixture.",
          items: [
            { t: 'string', pluck: .5, cx: 480, cy: 190, w: 760, amp: 66, speed: 1.3, at: 0, until: 5 }, { t: 'string', pluck: .1, cx: 480, cy: 190, w: 760, amp: 66, speed: 1.3, at: 5.2 }, { t: 'arrow', x1: 480, y1: 268, x2: 480, y2: 206, col: 'rose', w: 4, at: 2, until: 5 }, { t: 'text', x: 494, y: 262, s: 'pulled here', col: 'rose', px: 19, at: 2, until: 5 }, { t: 'arrow', x1: 176, y1: 268, x2: 176, y2: 206, col: 'rose', w: 4, at: 5.2 }, { t: 'text', x: 190, y: 262, s: 'pulled here', col: 'rose', px: 19, at: 5.2 },
            { t: 'chart', x: 100, y: 325, w: 760, h: 150, vals: [100, 0, 11, 0, 4, 0, 2, 0, 1], to: [100, 48, 29, 19, 13, 9, 5, 3, 1], toAt: 5.5, labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9'], cols: ['gold', 'blue', 'gold', 'blue', 'gold', 'blue', 'gold', 'blue', 'gold'], max: 100, at: 1 },
            { t: 'text', x: 860, y: 290, s: 'size of each wave (wave 1 is 100)', al: 'r', col: 'dim', px: 18, at: 1 }, { t: 'text', x: 860, y: 515, s: 'wave', al: 'r', col: 'dim', px: 18, at: 1 } ] },
        { k: 'q', q: 'A string is swinging with all its waves. You touch it lightly at the exact middle. Which waves go on?',
          qn: 'A string is swinging with all its waves. You touch it lightly at the exact middle. Which waves go on?',
          o: ['None', 'Only the first', 'Only those with odd $n$', 'Only those with even $n$'], c: 3, a: 'Only those with even $n$',
          w: ['Even waves have a node in the middle, so your finger does not disturb them', 'Odd waves are at their highest there, and are damped', 'You hear wave 2: an octave higher'],
          an: 'Only the even ones. They have a node in the middle, so they never notice your finger. The odd ones swing most right there, and you stop them. What you hear is wave two, an octave up.' },
        { k: 'draw', h: 'Why a drum has no note',
          n: "A drum swings in two directions. It can move as a whole. Or one half goes up while the other goes down. Solve it in a circle and you get a new function, named after Bessel. The frequencies come out as one, one point five nine, two point one four, two point three. Not whole numbers, so your ear can't make one note of them. Can you at least hear a drum's shape? Mark Kac asked that in nineteen sixty six. The answer came in nineteen ninety two: not always.",
          items: [
            { t: 'drum', m: 0, n: 1, cx: 260, cy: 236, s: 168, lift: .4, at: 0 }, { t: 'drum', m: 1, n: 1, cx: 700, cy: 236, s: 168, lift: .4, at: 2 },
            ...[[420, 'string', [1, 2, 3], 'gold', 4], [490, 'drum', [1, 1.593, 2.136, 2.2954], 'rose', 4]].flatMap(([y, s, V, col, at]) => [{ t: 'text', x: 150, y, s, al: 'r', col, px: 20, at }, { t: 'line', x1: 180, y1: y, x2: 900, y2: y, col: 'dim', w: 1.6, at }, ...V.map(v => ({ t: 'circle', x: f1(240 + 310 * (v - 1)), y, r: 7, fill: col, col, at })), ...V.map(v => ({ t: 'text', x: f1(240 + 310 * (v - 1)) + (v === 2.136 ? -8 : v === 2.2954 ? 12 : 0), y: y + 26, s: v % 1 ? v.toFixed(2) : String(v), al: 'c', col, px: 18, at }))]) ] },
      ] },

      { t: 'Back to the cellar', sub: 'And exam practice', s: [
        { k: 'calc', h: 'How deep is half a year?', q: 'The surface swings like $\\cos\\omega t$ through the year. Try $u = e^{-ax}\\cos(\\omega t - ax)$ at depth $x$. Find $a$. In soil with $k = 5.0\\times10^{-7}\\,\\text{m}^2\\,\\text{s}^{-1}$, how deep is it half a year late?',
          qn: 'The surface swings like cosine omega t through the year. At depth x, try e to the minus a x, times cosine of omega t minus a x. Find a. Then take soil with k equal to five times ten to the minus seven. How deep is it half a year late?',
          fig: [
            { t: 'line', x1: 590, y1: 140, x2: 910, y2: 140, col: 'lime', w: 4 }, { t: 'line', x1: 750, y1: 140, x2: 750, y2: 460, col: 'axis', w: 1.4 }, ...ground(750, 140, 32, 125, 10, { at: 0 }), { ...swing(750, 140, 32, 125, 10, 1) }, { ...swing(750, 140, 32, 125, 10, -1) },
            { t: 'line', x1: 590, y1: f1(140 + 32 * 7.04), x2: 910, y2: f1(140 + 32 * 7.04), col: 'blue', w: 2, dash: [6, 6], step: 4 }, { t: 'text', x: 800, y: f1(140 + 32 * 7.04 - 20), s: '$7.0$ m', col: 'blue', px: 20, step: 4 } ],
          steps: [
            { s: '$u_t = -\\omega\\,e^{-ax}\\sin\\varphi, \\quad \\varphi = \\omega t - ax$', why: 'only the cosine depends on $t$', n: 'Call the angle phi. By time it\'s easy: minus omega, times the sine.' },
            { s: '$u_{xx} = -2a^2\\,e^{-ax}\\sin\\varphi$', why: 'product rule twice: the cosines cancel', n: 'By place, use the product rule twice. The cosine terms cancel, and minus two a squared is left in front of the sine.' },
            { s: '$\\omega = 2ka^2 \\Rightarrow a = \\sqrt{\\dfrac{\\omega}{2k}}$', why: 'compare $u_t = k\\,u_{xx}$', n: 'So it solves the heat equation if omega is two k a squared. Then a is the root of omega over two k.' },
            { s: '$\\omega = \\dfrac{2\\pi}{\\text{1 year}} = 1.99\\times10^{-7},\\ \\ a = 0.446\\,\\text{m}^{-1}$', why: 'one year is $3.16\\times10^7$ s', n: 'A year has about thirty two million seconds. That gives a equal to zero point four four six per metre.' },
            { s: '$ax = \\pi \\Rightarrow x = \\dfrac{\\pi}{0.446} \\approx 7.0\\,\\text{m}$', why: 'half a year late: half a turn', n: 'Half a year late means half a turn, so a x is pi. Seven metres. And the swing there is e to the minus pi: four per cent of ours.' } ] },
        { k: 'tip', oly: true, h: 'Euler\'s sum, by Pythagoras',
          p: 'Parseval: $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^{\\pi} f^2\\,dx = \\tfrac{a_0^2}{2} + \\sum(a_n^2+b_n^2)$. For $f = x$, $b_n = \\tfrac{2(-1)^{n+1}}{n}$: $\\ \\dfrac{2\\pi^2}{3} = \\displaystyle\\sum\\frac{4}{n^2}$, so $1 + \\tfrac14 + \\tfrac19 + \\cdots = \\dfrac{\\pi^2}{6}$.',
          n: "The waves are at right angles, so Pythagoras holds: the square of the whole is the sum of the squares of its parts. Try it on f of x equals x. Two pi squared over three is four over n squared, added up. Divide by four, and there's Euler's famous sum: pi squared over six." },
        { k: 'xq', ctx: 'A string $0.40\\,\\text{m}$ long has a mass of $0.0025\\,\\text{kg}$ per metre and a tension of $100\\,\\text{N}$. Its ends are fixed. It is pulled up at one quarter of its length and let go from rest.',
          ctxn: 'A string, zero point four metres long, has a mass of zero point zero zero two five kilograms per metre, and a tension of a hundred newtons. Its ends are fixed. It is pulled up at one quarter of its length, and let go from rest.',
          parts: [
            { q: 'Find the wave speed and the first frequency.', m: 3, a: ['M1 $c = \\sqrt{100/0.0025}$', 'A1 $c = 200\\,\\text{m s}^{-1}$', 'A1 $f_1 = \\dfrac{c}{2L} = 250\\,\\text{Hz}$'],
              an: 'The speed is the root of tension over mass per metre: the root of forty thousand, two hundred metres per second. Over two L, that is two hundred and fifty hertz.' },
            { q: 'Which of the first eight waves are missing?', m: 2, a: ['M1 wave $n$ has the factor $\\sin\\tfrac{n\\pi}{4}$', 'A1 $n = 4$ and $n = 8$'], w: 'In words: a wave with a node where you pull cannot be started there.',
              an: 'Wave n carries a factor sine of n pi over four, and that is zero for n equal to four and eight. They have a node where you pulled.' },
            { q: 'Show that the string is back in its first shape after $\\tfrac{2L}{c}$, and find this time.', qn: 'Show that the string is back in its first shape after the time two L over c, and find this time.', m: 3,
              a: ['M1 $u = \\sum b_n\\sin\\tfrac{n\\pi x}{L}\\cos\\tfrac{n\\pi ct}{L}$', 'M1 at $t = \\tfrac{2L}{c}$ every cosine is $\\cos 2\\pi n = 1$', 'A1 $t = 4.0\\,\\text{ms}$'], w: 'Write "for every $n$".',
              an: 'Write u as a sum of sines, each with its own cosine in time. At two L over c, the angle is two pi n, so every cosine is one, for every n. The whole shape is back, after four milliseconds.' } ] },
        { k: 'sum', h: 'What to take with you',
          p: ['Cut the start into sines: $b_n = \\dfrac1\\pi\\displaystyle\\int f\\sin nx\\,dx$', 'Heat: each wave dies, $e^{-kn^2t}$', 'Strings: each wave swings, $\\cos nct$', 'Size counts squared for heat: twice as big, four times as long', 'Ends not at zero: take the steady state away first'],
          n: "So, one recipe for both. Cut the start into sine waves. In a rod each one dies, the fast ones first, and the past is lost. On a string each one swings for ever, and the past comes back, again and again. And if you ever dig a cellar, dig it seven metres deep, and go down there in July." },
      ] },
    ],
  });
})();
