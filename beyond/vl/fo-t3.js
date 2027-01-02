// Fourier Analysis, topic 3: Waves and heat. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the thing itself (rod, string, slit, head) gold, its waves or its transform blue, what matters now rose, helpers dim, what is settled green.
(function () {
  const PI = Math.PI, TAU = 2 * PI, NO = 'rgba(0,0,0,0)', f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4);
  const T = (x, y, s, at, col, px, al, more) => Object.assign({ t: 'text', x, y, s, col: col || 'ink', px: px || 20, al: al || 'l' }, at == null ? {} : { at }, more);
  const upTo = (N, a) => `((${a || 't'}+${N}-abs(${a || 't'}-${N}))/2)`;            // time that stops at N
  const pos = e => `((${e}+abs(${e}))/2)`;                                          // e where it is positive, else 0
  // a curve that moves: short lines whose ends are expressions in t. P(v) gives [x, y] for v from 0 to 1
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 4, dur: .1 }, more)); };
  const curve = (N, P, more) => Object.assign({ t: 'path', pts: Array.from({ length: N + 1 }, (_, i) => P(i / N).map(f1)), col: 'gold', w: 4 }, more);

  // the slit (half width h, px) and its pattern on the wall: first dark place at 1350 / h
  const slit = (h, more) => [
    { t: 'line', x1: 330, y1: 120, x2: 330, y2: `300-(${h})`, col: 'dim', w: 9, dur: .1, ...more }, { t: 'line', x1: 330, y1: `300+(${h})`, x2: 330, y2: 480, col: 'dim', w: 9, dur: .1, ...more },
    ...[-1, 1].map(s => ({ t: 'line', x1: 334, y1: 300, x2: 850, y2: `300+(${s * 1350})/(${h})`, col: 'rgba(232,189,98,.45)', w: 2, dash: [7, 6], dur: .1, ...more })),
    { t: 'line', x1: 860, y1: `300-1350/(${h})`, x2: 860, y2: `300+1350/(${h})`, col: 'gold', w: 14, dur: .1, ...more },
    ...moving(90, v => { const y = 120.01 + 360 * v, c = (PI * (y - 300) / 1350).toFixed(8); return [`838-150*(sin(${c}*(${h}))/(${c}*(${h})))^2`, f1(y)]; }, { w: 3, col: 'blue', ...more }) ];

  // the hot rod: waves 1, 3 … 13, each dying n² times as fast
  const ODD = [1, 3, 5, 7, 9, 11, 13], TA = `(0.004+0.9*(${upTo(13)}/13)^2)`;
  const rod = tau => moving(64, v => [f1(80 + 440 * v), '400-170*(' + ODD.map(n => { const a = f4(4 / PI / n * Math.sin(n * PI * v)); return `(${a})*exp(-${n * n}*(${tau}))`; }).join('+') + ')'], {});
  const desk = (tau, more) => ODD.slice(0, 5).map((n, i) => ({ t: 'line', x1: 620 + 66 * i, y1: 400, x2: 620 + 66 * i, y2: `400-${f1(216 / n)}*exp(-${n * n}*(${tau}))`, col: 'blue', w: 24, dur: .6, ...more }));

  // the cooling Earth: depth 0 … 300 km, erf(z) written as sqrt(1 - exp(-4 z² / pi)) (right to 1%)
  const AGE = `(0.5+92.5*${upTo(9)}/9)`, earth = age => moving(70, v => [f1(140 + 720 * v), `440-269.3*sqrt(1-exp(-${f4(4 / PI * (300 * v / 12.32) ** 2)}/(${age})))`], { col: 'rose' });

  // one wave to the right, one to the left, and their sum
  const run = (y, e, A, col, more) => moving(66, v => [f1(90 + 650 * v), `${y}-${A}*(${e(f4(4 * PI * v))})`], { col, ...more });

  // the chain of arrows: sixteen steps of 21 px, each turned by p more than the last
  const chain = (p, more) => { const X = j => j ? `110+21*sin(${j}*${p}/2)/sin(${p}/2)*cos(${j - 1}*${p}/2)` : 110, Y = j => j ? `380-21*sin(${j}*${p}/2)/sin(${p}/2)*sin(${j - 1}*${p}/2)` : 380;
    return [...Array.from({ length: 16 }, (_, j) => ({ t: 'arrow', x1: X(j), y1: Y(j), x2: X(j + 1), y2: Y(j + 1), col: 'blue', w: 2.6, hs: 9, dur: .1, ...more })), { t: 'arrow', x1: 110, y1: 400, x2: X(16).replace('110+', '110.01+'), y2: Y(16).replace('380-', '400-'), col: 'gold', w: 5, hs: 15, dur: .1, ...more }]; };
  const P1 = `(0.0001+0.2356*${upTo(4)}/4)`, P2 = `(0.2357+0.1570*${upTo(3)}/3)`;

  // DNA from the side: two strands, 3/8 of a turn apart, ten rungs to a turn (190 px)
  const st = (y, s) => `230+64*cos(${f4(TAU * (y - 115) / 190 - s * .75 * PI)}+0.7*t)`;
  const dna = (more) => [...Array.from({ length: 21 }, (_, i) => { const y = 115 + 19 * i; return { t: 'line', x1: st(y, 0), y1: y, x2: st(y, 1), y2: y, col: 'dim', w: 3, dur: .1, ...more }; }), ...[0, 1].flatMap(s => moving(52, v => [st(115 + 380 * v, s), f1(115 + 380 * v)], { col: 'gold', w: 5, ...more }))];
  const spots = (rows, more) => rows.flatMap(l => [[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => { const x = 690 + a * (4 + 13 * l), y = 305 + b * 18 * l; return { t: 'line', x1: x - 7, y1: y, x2: x + 7, y2: y, col: 'blue', w: 9, dur: .3, ...more }; }));

  // stripes in a round window and the arrow that names them: al the direction, d the distance
  const stripes = (al, d, more) => [...Array.from({ length: 15 }, (_, k) => { const i = k - 7, c = `cos(${al})`, s = `sin(${al})`, L = `sqrt(${pos(`28900-(${i * i})*(${d})^2`)})`; return { t: 'line', x1: `250+(${i})*(${d})*${c}-${L}*${s}`, y1: `310+(${i})*(${d})*${s}+${L}*${c}`, x2: `250+(${i})*(${d})*${c}+${L}*${s}`, y2: `310+(${i})*(${d})*${s}-${L}*${c}`, col: 'gold', w: 8, dur: .1, ...more }; }),
    { t: 'arrow', x1: 700, y1: 310, x2: `700+3600/(${d})*cos(${al})`, y2: `310+3600/(${d})*sin(${al})`, col: 'blue', w: 5, hs: 16, dur: .1, ...more }];
  const AL = `(-0.25-1.0*${upTo(2)}/2)`, DD = `(56-30*${upTo(2.5)}/2.5)`;

  // the scanner: a head (radius 95) with two spots in it, X-rays across it, its shadow beyond, and the slice at the same angle
  const HEAD = [[0, 0, 95, .2], [-34, -22, 27, .75], [36, 26, 18, .75]];
  const scan = (b, more) => { const c = `cos(${b})`, s = `sin(${b})`, at = (u, w) => [`250+(${u})*${c}-(${w})*${s}`, `305+(${u})*${s}+(${w})*${c}`];
    return [...[-66, -22, 22, 66].map(u => { const p = at(u, -172), q = at(u, -104); return { t: 'arrow', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: 'dim', w: 3, hs: 11, dur: .1, ...more }; }),
      ...moving(56, v => { const u = f1(-105 + 210 * v), h = HEAD.map(([x, y, r, k]) => `${2 * k}*sqrt(${pos(`${r * r}-(${u}-(${x})*${c}-(${y})*${s})^2`)})`).join('+'); return at(u, `112+0.72*(${h})`); }, { col: 'rose', w: 3.4, ...more }),
      { t: 'line', x1: `700-160*${c}`, y1: `305-160*${s}`, x2: `700+160*${c}`, y2: `305+160*${s}`, col: 'rose', w: 5, dur: .1, ...more }]; };
  const BT = `(${f4(PI * 11.5 / 12)}*${upTo(9)}/9)`;

  // the choir: seven places, each ringing at its own rate
  const LOUD = [.35, 1, .5, .15, .8, .45, .2], RATE = i => f4(1.5 + .5 * i);
  const choir = at => LOUD.flatMap((a, i) => { const x = 110 + 74 * i; return [{ t: 'circle', x, y: 265, r: 26, col: 'dim', w: 1.6, at }, { t: 'arrow', x1: x, y1: 265, x2: `${x}+24*cos(${RATE(i)}*t)`, y2: `265-24*sin(${RATE(i)}*t)`, col: 'gold', w: 1.5 + 4 * a, hs: 10, at, dur: .1 }]; });

  // the telescopes that looked at M87, seen from there (12 degrees above the equator)
  const TEL = [[19.8, -155.5], [32.7, -109.9], [19, -97.3], [-23, -67.8], [37.1, -3.4]], DEC = 12.4 * PI / 180, H0 = 80;
  const eye = ([la, lo], turn) => { const p = la * PI / 180, h = (lo + H0 + turn) * PI / 180; return [Math.cos(p) * Math.sin(h), Math.sin(p) * Math.cos(DEC) - Math.cos(p) * Math.cos(h) * Math.sin(DEC)]; };
  // from 14 degrees before to 60 after: a telescope drops out when the black hole sets for it
  const TURN = `((-14+74*${upTo(10)}/10)*0.0174533)`, tel = ([la, lo], turn) => { const p = la * PI / 180, h = f4((lo + H0) * PI / 180); return [`240+${f1(150 * Math.cos(p))}*sin(${h}+${turn})`, `315-${f1(150 * Math.sin(p) * Math.cos(DEC))}+${f1(150 * Math.cos(p) * Math.sin(DEC))}*cos(${h}+${turn})`]; };
  const sets = ([la, lo]) => { const p = la * PI / 180; for (let a = -14; a <= 60; a += .5) if (Math.sin(p) * Math.sin(DEC) + Math.cos(p) * Math.cos(DEC) * Math.cos((lo + H0 + a) * PI / 180) < .06) return a; return 60.1; };
  const there = a => `(1+sign(${f4(a * PI / 180)}-${TURN}))/2`;
  const PAIRS = TEL.flatMap((a, i) => TEL.slice(i + 1).map(b => [a, b]));

  BVL.add('fo-t3', {
    title: 'Waves and heat',
    intro: 'Turn a hard problem into waves, and each wave is easy. The same move cools a rod, tunes a guitar string, explains the light behind a slit, reads the photo of DNA and looks into a living head.',
    chapters: [
      { t: 'The slit that widens the light', sub: 'Nobody asked it to do mathematics', s: [
        { k: 'draw', h: 'Close the slit, slowly',
          n: "Shine a laser through a narrow slit, onto a wall. You get a bright stripe, a bit wider than the slit. Now close the slit, slowly. You'd expect a thinner stripe. Look at the wall. It gets wider. Half the slit, twice the stripe. The light isn't being awkward. It's doing a Fourier transform, and nobody asked it to.",
          items: [
            { t: 'rect', x: 50, y: 270, w: 110, h: 60, col: 'dim', fill: 'rgba(159,179,164,.25)', at: 0 }, T(105, 300, 'laser', 0, 'ink', 18, 'c'),
            { t: 'line', x1: 160, y1: 300, x2: 322, y2: 300, col: 'gold', w: 12, at: 0 },
            ...slit('32', { at: 0, until: 2 }), ...slit(`32-21*${upTo(8)}/8`, { at: 2 }),
            { t: 'line', x1: 875, y1: 115, x2: 875, y2: 485, col: 'ink', w: 4, at: 0 }, T(875, 508, 'the wall', 0, 'dim', 18, 'c'), T(330, 508, 'the slit', 0, 'dim', 18, 'c'),
            T(700, 135, 'how bright', 1, 'blue', 18, 'c'), T(590, 480, 'narrow there, wide here', 6, 'gold2', 22, 'c') ] },
        { k: 'pts', h: 'One move, four times', p: ['Hot iron: each wave dies by itself', 'A string: each wave swings by itself', 'Light: the pattern is the transform', 'Crystals, heads and black holes: measure the transform, then turn it back'], at: [1, 1.4, 1.8, 2],
          n: "Here's the one move for today. Cut the problem into waves, because a wave is easy, and add it all up again at the end. We'll do it to hot iron, a guitar string and light. Then we'll run it backwards, and look inside a head." } ] },

      { t: 'Hot iron', sub: 'Every wave dies by itself', s: [
        { k: 'draw', h: 'A mixing desk for heat',
          n: "This iron rod is equally hot all the way along. Now both ends go into ice. Cut that start into sine waves: plenty of wave one, a third as much of wave three, a fifth of wave five. Let it cool, and keep an eye on the desk. Every fader comes down alone. Wave three drops nine times as fast as wave one, wave five twenty five times. So the corners go at once. Soon only wave one is playing. Heat forgets details.",
          items: [
            { t: 'line', x1: 80, y1: 400, x2: 530, y2: 400, col: 'axis', w: 2, at: 0 }, { t: 'line', x1: 80, y1: 400, x2: 80, y2: 150, col: 'axis', w: 2, at: 0 }, T(80, 132, 'temperature', 0, 'dim', 18), T(300, 428, 'place in the rod', 0, 'dim', 18, 'c'),
            { t: 'path', pts: [[80, 400], [80, 230], [520, 230], [520, 400]], col: 'gold', w: 4, at: 0, until: 3 }, { t: 'rect', x: 80, y: 450, w: 440, h: 34, col: 'dim', fill: 'rgba(246,165,138,.35)', at: 0 },
            ...[40, 524].map(x => ({ t: 'rect', x, y: 444, w: 36, h: 46, col: 'blue', fill: 'rgba(140,200,255,.35)', at: 1 })), T(58, 508, 'ice', 1, 'blue', 18, 'c'), T(542, 508, 'ice', 1, 'blue', 18, 'c'),
            { t: 'line', x1: 590, y1: 400, x2: 914, y2: 400, col: 'axis', w: 2, at: 2 }, T(752, 148, 'how much of each wave', 2, 'blue', 19, 'c'), ...[1, 3, 5, 7, 9].map((n, i) => T(620 + 66 * i, 424, `$${n}$`, 2, 'blue', 20, 'c')),
            ...desk('0', { at: 2, until: 3 }), ...desk(TA, { at: 3, dur: .1 }), ...rod(TA).map(q => ({ ...q, at: 3 })),
            T(752, 466, 'wave $n$: $n^2$ times as fast', 5, 'gold2', 21, 'c') ] },
        { k: 'eq', h: 'Why $n$ squared', lines: ['\\frac{\\partial u}{\\partial t} = D\\,\\frac{\\partial^2u}{\\partial x^2}', 'u = T(t)\\,\\sin kx, \\qquad k = \\frac{n\\pi}{L}', "T' = -Dk^2\\,T", 'u(x,t) = \\sum_n b_n\\,e^{-D(n\\pi/L)^2t}\\,\\sin\\frac{n\\pi x}{L}'], box: 3, at: [0, 1, 3, 4],
          n: "Temperature changes where the curve is bent. Try one sine, with a height that depends on time. It has to be zero at both ends, so a whole number of half waves must fit. Bend a sine twice, and it comes back times minus k squared. So each height just decays, and the sum is the answer." },
        { k: 'calc', h: 'From a hundred degrees to ten', q: 'An iron rod, $L = 0.20$ m and $D = 2.3\\times10^{-5}\\,\\text{m}^2/\\text{s}$, is at $100^\\circ$ when its ends go into ice. When has the middle cooled to $10^\\circ$?',
          qn: 'An iron rod, twenty centimetres long, is at a hundred degrees when its ends go into ice. D is two point three times ten to the minus five. When is the middle down to ten degrees?',
          fig: [ { t: 'graph', x: 630, y: 160, w: 260, h: 260, xr: [0, 600], yr: [0, 135], fns: [], xt: [[448, '448']], yt: [[100, '100']], dur: .6 }, T(640, 138, 'the middle, in degrees', null, 'dim', 18), T(890, 462, 'seconds', null, 'dim', 18, 'r'),
            { t: 'graph', x: 630, y: 160, w: 260, h: 260, xr: [0, 600], yr: [0, 135], acol: NO, fns: [{ f: '127.324*exp(-0.0056749*x)', col: 'blue' }], dur: 2, step: 1 }, T(735, 255, 'wave $1$ alone', null, 'blue', 20, 'l', { step: 1 }), { t: 'circle', x: f1(630 + 260 * 448 / 600), y: f1(420 - 260 * 10 / 135), r: 8, col: 'gold', fill: 'gold', step: 2 }, T(f1(630 + 260 * 448 / 600), 368, '$10^\\circ$', null, 'gold', 20, 'c', { step: 2 }) ],
          steps: [
            { s: '$100 = \\dfrac{400}{\\pi}\\left(\\sin\\dfrac{\\pi x}{L} + \\dfrac13\\sin\\dfrac{3\\pi x}{L} + \\cdots\\right)$', why: 'the start, cut into waves', n: 'Cut the start into waves. Wave one has a height of a hundred and twenty seven.' },
            { s: 'Late: $u \\approx 127.3\\,e^{-rt}$, $\\ r = \\dfrac{D\\pi^2}{L^2} = 0.00567\\,/\\text{s}$', why: 'the other waves are long gone', n: 'Ten degrees is late, so keep only wave one. In the middle its sine is one. Its rate is D pi squared over L squared.' },
            { s: '$t = \\dfrac{\\ln 12.73}{0.00567} \\approx 450\\,\\text{s}$', why: 'set $u = 10$', n: 'Set it to ten and take logs. Seven and a half minutes.' },
            { s: 'Check: wave $3$ has $e^{-9 \\times 2.54} \\approx 10^{-10}$', why: 'so dropping it was fair', n: 'And check the shortcut. Wave three has shrunk by a factor of ten billion. Fine.' } ] },
        { k: 'tip', warn: true, h: 'Too early for one wave', wrong: 'Wave $1$ is enough from the very start.', strikeAt: 1, p: 'At $t = 0$ wave $1$ alone puts the middle at $127^\\circ$. Keep only $n = 1$ late, and say why: the others die at least nine times as fast.',
          n: "Keep only wave one, always? No. At the start, wave one alone would put the middle at a hundred and twenty seven degrees, in a rod that never got past a hundred. Use it late, and say why." },
        { k: 'q', q: 'In a rod the first wave falls to one half in $90$ s. In what time does the third wave fall to one half?', qn: 'In a rod, the first wave falls to a half in ninety seconds. How long does the third wave take?',
          o: ['$90$ s', '$30$ s', '$10$ s', '$270$ s'], c: 2, a: '$10$ s',
          w: ['The rate goes with $n^2 = 9$, so $90/9 = 10$ s', '$30$ s forgets the square', '$270$ s multiplies: high waves die faster, not slower'], an: 'Ten seconds. Three squared is nine, so it dies nine times as fast. Thirty forgets the square, and two hundred and seventy goes the wrong way.' },
        { k: 'draw', h: 'How old is the Earth?',
          n: "In eighteen sixty two William Thomson, later Lord Kelvin, tried this on the whole planet. Start with molten rock at three thousand nine hundred degrees. The cold eats its way in, and the curve gets flatter. In a mine you can measure it today: one degree for every twenty seven metres. So when was it that flat? After about a hundred million years. The sum is right, and the Earth is forty five times older. John Perry saw why, in eighteen ninety five: deep rock flows, and brings up fresh heat. Hardly anybody listened.",
          items: [
            { t: 'graph', x: 140, y: 150, w: 720, h: 290, xr: [0, 300], yr: [0, 4200], xt: [[100, '100 km'], [200, '200 km']], yt: [[3900, '3900°']], fns: [], at: 0 }, T(155, 130, 'temperature', 0, 'dim', 18), T(860, 462, 'depth', 0, 'dim', 18, 'r'),
            { t: 'line', x1: 140, y1: f1(440 - 290 * 3900 / 4200), x2: 860, y2: f1(440 - 290 * 3900 / 4200), col: 'rose', w: 4, at: 1, until: 2 }, ...earth(AGE).map(q => ({ ...q, at: 2 })),
            { t: 'line', x1: 140, y1: 440, x2: f1(140 + 720 * 105.3 / 300), y2: f1(440 - 290 * 3900 / 4200), col: 'green', w: 2.6, dash: [8, 6], at: 3 }, T(470, 262, '$1^\\circ$ for each $27$ m', 3, 'green', 21),
            { t: 'line', x1: 300, y1: 500, x2: 780, y2: 500, col: 'axis', w: 2.4, at: 2 }, ...[0, 50, 100].map(m => T(300 + 4.8 * m, 522, String(m), 2, 'dim', 17, 'c')), T(286, 500, 'million years', 2, 'dim', 18, 'r'), { t: 'mover', x: `300+4.8*${AGE}`, y: 500, r: 9, col: 'gold', at: 2 },
            T(470, 304, 'after about $100$ million years', 5, 'gold2', 21), T(470, 356, 'real age: $4500$ million', 6, 'rose', 21), T(470, 390, 'the rock down there flows', 7, 'rose', 21) ] } ] },

      { t: 'A string', sub: 'The same waves, alive', s: [
        { k: 'draw', h: 'Two waves running through each other',
          n: "Swap the iron for a string. The waves that fit are the same sines, but now they swing instead of dying. And look what such a swing is made of. One wave runs to the right. An equal one runs to the left. Add them up, point by point. The sum doesn't run anywhere. It swings on the spot, and some points never move at all.",
          items: [
            ...[[3, 5], [5]].flatMap(([at, until]) => run(165, a => `sin(${a}-1.7*t)`, 34, 'blue', { at, ...(until ? { until } : {}) })), T(770, 165, 'to the right', 3, 'blue', 20),
            ...[[4, 5], [5]].flatMap(([at, until]) => run(270, a => `sin(${a}+1.7*t)`, 34, 'green', { at, ...(until ? { until } : {}) })), T(770, 270, 'to the left', 4, 'green', 20),
            ...run(420, a => `2*sin(${a})*cos(1.7*t)`, 34, 'gold', { at: 5, w: 5 }), T(770, 420, 'the sum', 5, 'gold', 22),
            { t: 'line', x1: 90, y1: 420, x2: 740, y2: 420, col: 'dim', w: 1.4, dash: [5, 7], at: 5 }, ...[0, 1, 2, 3, 4].map(i => ({ t: 'circle', x: 90 + 162.5 * i, y: 420, r: 8, fill: 'rose', col: 'rose', at: 7 })), T(415, 510, 'these points never move', 7, 'rose', 20, 'c') ] },
        { k: 'eq', h: 'Which notes a string can sing', lines: ['\\frac{\\partial^2y}{\\partial t^2} = c^2\\,\\frac{\\partial^2y}{\\partial x^2}, \\qquad c = \\sqrt{\\frac{F}{\\mu}}', '\\sin kx\\,\\cos kct = \\tfrac12\\sin k(x-ct) + \\tfrac12\\sin k(x+ct)', '\\nu_n = \\frac{n\\,c}{2L}'], box: 2, at: [0, 1, 2], note: '$F$: tension. $\\mu$: mass per metre.',
          n: "A tighter string is faster, a heavier one slower: c is the root of tension over mass per metre. That line in the middle is the picture you just saw. And since n half waves must fit into the length, the notes are n c over two L." },
        { k: 'calc', h: 'How hard does a guitar pull?', q: 'The top string of a guitar is $0.65$ m long, has $0.40$ g per metre, and sounds at $330$ Hz. Find its tension. What happens with a finger on the twelfth fret, which halves the length?',
          qn: 'The top string of a guitar is zero point six five metres long, weighs zero point four grams per metre, and sounds at three hundred and thirty hertz. Find the tension. Then halve the length. What do you hear?',
          fig: [ { t: 'string', modes: [[1, 1]], cx: 750, cy: 215, w: 310, amp: 44, speed: 2.2 }, { t: 'brace', x1: 595, y1: 290, x2: 905, y2: 290 }, T(750, 312, '$0.65$ m', null, 'dim', 20, 'c'),
            { t: 'string', modes: [[1, 1]], cx: 827.5, cy: 395, w: 155, amp: 30, speed: 4.4, step: 2 }, { t: 'line', x1: 595, y1: 395, x2: 750, y2: 395, col: 'dim', w: 3, step: 2 }, { t: 'circle', x: 750, y: 395, r: 11, col: 'rose', fill: 'rose', step: 2 }, T(700, 440, 'finger here', null, 'rose', 19, 'c', { step: 2 }) ],
          steps: [
            { s: '$c = 2L\\nu_1 = 2(0.65)(330) = 429\\,\\text{m/s}$', why: 'the lowest note has $n = 1$', n: 'The lowest note is c over two L. So c is four hundred and twenty nine metres per second, faster than sound in air.' },
            { s: '$F = \\mu c^2 = (4.0\\times10^{-4})(429)^2 = 73.6\\,\\text{N}$', why: '$0.40$ g is $4.0\\times10^{-4}$ kg', n: "The tension is mu c squared, with the mass in kilograms. Seventy four newtons: hang seven and a half kilograms on it, and it's in tune." },
            { s: 'Half of $L$: $\\ \\nu_1 = 660\\,\\text{Hz}$, an octave up', why: '$c$ has not changed', n: 'Halve the length, and nothing else changes. The note doubles, to six hundred and sixty. Your ear calls that an octave.' } ] },
        { k: 'q', q: 'A violinist touches a string very lightly in its middle and bows it. What do you hear?', o: ['Nothing', 'The same note, softer', 'The octave above', 'The octave below'], c: 2, a: 'The octave above',
          fig: [ { t: 'string', modes: [[1, 1]], cx: 750, cy: 220, w: 310, amp: 48, speed: 1.8 }, { t: 'string', modes: [[2, 1]], nodes: 1, cx: 750, cy: 395, w: 310, amp: 40, speed: 3.6 }, { t: 'arrow', x1: 750, y1: 312, x2: 750, y2: 380, col: 'rose', w: 4 } ],
          w: ['A wave survives only if it has a still point under the finger: $n = 2, 4, 6, \\dots$', 'The lowest one left is $n = 2$, at twice the frequency', 'Wave $1$ swings most in the middle, so it is the first to go'], an: 'The octave above. Only waves with a still point under the finger survive, so two, four, six. The lowest rings at twice the frequency.' } ] },

      { t: 'Light does it by itself', sub: 'From a slit to the shape of DNA', s: [
        { k: 'draw', h: 'Every point sends a wave',
          n: "Back to the slit. Every point in the opening sends out its own little wave. Look in one direction, theta. A point a distance x up the slit has further to go than the middle: by x sine theta. So its wave arrives late, by an angle k x. Add up all the points, each with its own delay. And that's the Fourier integral, letter by letter. Far away, the pattern is the transform of the opening.",
          items: [
            { t: 'line', x1: 130, y1: 110, x2: 130, y2: 170, col: 'dim', w: 9, at: 0 }, { t: 'line', x1: 130, y1: 430, x2: 130, y2: 510, col: 'dim', w: 9, at: 0 },
            ...[190, 230, 270, 310, 350, 390, 410].filter(y => y !== 190 && y !== 310).map(y => ({ t: 'circle', x: 130, y, r: 4, fill: 'dim', col: 'dim', at: 1 })), ...[190, 310].map(y => ({ t: 'circle', x: 130, y, r: 7, fill: 'gold', col: 'gold', at: 1 })),
            ...[190, 310].map(y => ({ t: 'line', x1: 130, y1: y, x2: f1(130 + 350 * Math.cos(.42)), y2: f1(y + 350 * Math.sin(.42)), col: 'gold', w: 2.4, at: 2 })), ...[190, 310].map(y => ({ t: 'mover', x: `130+${f4(Math.cos(.42))}*55*(t-6.36*floor(t/6.36))`, y: `${y}+${f4(Math.sin(.42))}*55*(t-6.36*floor(t/6.36))`, r: 7, col: 'gold2', at: 2 })),
            { t: 'line', x1: 130, y1: 310, x2: 300, y2: 310, col: 'dim', w: 1.6, dash: [6, 6], at: 2 }, { t: 'angle', x: 130, y: 310, r: 92, a0: 0, a1: -.42, col: 'green', at: 2 }, T(236, 334, '$\\theta$', 2, 'green', 23, 'c'),
            { t: 'brace', x1: 92, y1: 190, x2: 92, y2: 310, at: 3 }, T(78, 250, '$x$', 3, 'ink', 24, 'r'), { t: 'line', x1: 130, y1: 190, x2: f1(130 + 120 * Math.sin(.42) * Math.cos(.42)), y2: f1(190 + 120 * Math.sin(.42) ** 2), col: 'rose', w: 7, at: 3 }, { t: 'line', x1: 130, y1: 310, x2: f1(130 + 120 * Math.sin(.42) * Math.cos(.42)), y2: f1(190 + 120 * Math.sin(.42) ** 2), col: 'rose', w: 1.8, dash: [5, 5], at: 3 }, T(165, 178, '$x\\sin\\theta$', 3, 'rose', 22),
            T(560, 140, 'late by $kx$', 4, 'rose', 23), T(560, 200, '$k = \\dfrac{2\\pi}{\\lambda}\\sin\\theta$', 4, 'rose', 23), T(560, 292, '$\\displaystyle\\int f(x)\\,e^{-ikx}\\,dx$', 5, 'blue', 30), T(560, 370, '$f$: the opening', 7, 'gold', 21), T(560, 410, 'integral: the light far off', 7, 'blue', 21) ] },
        { k: 'draw', h: 'Why there is a dark place',
          n: "You can watch that integral at work. Turn each little wave into an arrow. Straight ahead there's no delay, so they all point the same way, and the sum is long: bright. Look a bit to the side, and each arrow is turned slightly more than the last. The chain curls up, and the sum gets shorter. Further still, and it closes into a ring. Sum zero: the first dark place. It happens when the two edges of the slit are one whole wavelength apart.",
          items: [
            ...chain('0.0001', { at: 1, until: 3 }), ...chain(P1, { at: 3, until: 5 }), ...chain(P2, { at: 5 }), T(110, 150, 'one arrow for each point', 1, 'blue', 20), T(110, 182, 'and their sum', 2, 'gold', 20),
            { t: 'graph', x: 590, y: 150, w: 310, h: 250, xr: [0, 2.2], yr: [0, 1.1], guides: [{ x: 1 }], fns: [{ f: '(sin(3.14159*(x+0.0001))/(3.14159*(x+0.0001)))^2', col: 'blue' }], at: 2 }, T(604, 136, 'how bright', 2, 'dim', 18), T(900, 428, '$\\sin\\theta$', 2, 'dim', 20, 'r'), T(731, 426, '$\\lambda/b$', 2, 'dim', 20, 'c'), T(190, 330, 'a ring: sum zero', 6, 'gold', 20),
            ...[['0.0001', 2, 3], [`${P1}/0.3927`, 3, 5], [`${P2}/0.3927`, 5]].map(([u, at, until]) => ({ t: 'mover', x: `590+140.91*(${u})`, y: `400-227.27*(sin(3.14159*(${u}))/(3.14159*(${u})))^2`, r: 9, col: 'gold', at, ...(until ? { until } : {}) })),
            T(745, 490, 'dark at $\\ \\sin\\theta = \\dfrac{\\lambda}{b}$', 7, 'gold2', 24, 'c') ] },
        { k: 'calc', h: 'How wide is the stripe?', q: 'Light of $600$ nm falls on a slit $0.10$ mm wide. The wall is $2.0$ m away. How wide is the bright stripe? And for a slit half as wide?',
          qn: 'Light of six hundred nanometres falls on a slit, a tenth of a millimetre wide. The wall is two metres away. How wide is the bright stripe? And with half the slit?',
          fig: [ { t: 'line', x1: 610, y1: 150, x2: 610, y2: 284, col: 'dim', w: 8 }, { t: 'line', x1: 610, y1: 306, x2: 610, y2: 440, col: 'dim', w: 8 }, { t: 'line', x1: 870, y1: 140, x2: 870, y2: 450, col: 'ink', w: 4 }, { t: 'brace', x1: 614, y1: 470, x2: 866, y2: 470 }, T(740, 494, '$2.0$ m', null, 'dim', 20, 'c'), { t: 'line', x1: 614, y1: 295, x2: 866, y2: 295, col: 'dim', w: 1.6, dash: [5, 6] },
            ...[-1, 1].map(s => ({ t: 'line', x1: 614, y1: 295, x2: 866, y2: 295 + 60 * s, col: 'gold', w: 2.6, step: 0 })), T(722, 312, '$\\theta$', null, 'green', 21, 'c', { step: 0 }), { t: 'brace', x1: 890, y1: 295, x2: 890, y2: 235, step: 1 }, T(914, 212, '$12$ mm', null, 'gold', 20, 'c', { step: 1 }), { t: 'line', x1: 870, y1: 235, x2: 870, y2: 355, col: 'gold', w: 12, step: 2 }, ...[-1, 1].map(s => ({ t: 'line', x1: 614, y1: 295, x2: 866, y2: 295 + 120 * s, col: 'blue', w: 2.2, dash: [8, 6], step: 3 })), T(914, 170, '$24$ mm', null, 'blue', 20, 'c', { step: 3 }) ],
          steps: [
            { s: '$\\sin\\theta = \\dfrac{\\lambda}{b} = \\dfrac{600\\times10^{-9}}{1.0\\times10^{-4}} = 0.0060$', why: 'the first dark place', n: 'The stripe ends at the first dark place. Lambda over b is zero point zero zero six.' },
            { s: '$y = (2.0)(0.0060) = 12\\,\\text{mm}$', why: 'tiny angle: $\\tan\\theta \\approx \\sin\\theta$', n: 'For such a small angle, multiply by the distance: twelve millimetres from the middle.' },
            { s: 'Width: $2 \\times 12 = 24\\,\\text{mm}$', why: 'one dark place on each side', n: 'Both sides: twenty four millimetres. The slit was a tenth of one.' },
            { s: 'Half the slit: $48\\,\\text{mm}$', why: '$b$ is below the line', n: 'Halve b, and everything doubles: forty eight. Squeeze a function, and its transform spreads. There it is, on your wall.' } ] },
        { k: 'q', q: 'You replace a telescope by one with twice the diameter. The image of a distant star becomes', qn: 'You swap your telescope for one with twice the diameter. What happens to the image of a distant star?', o: ['twice as wide', 'half as wide', 'just as wide, only brighter', 'four times as wide'], c: 1, a: 'half as wide',
          w: ['The telescope is an opening too: the spot has the angle $\\lambda/D$', 'Twice $D$: half the spot, so finer detail', 'It is brighter as well, but that is not all you pay for'], an: "Half as wide. A telescope is an opening, and a wide opening makes a narrow pattern. Brighter too, but sharpness is why astronomers keep asking for bigger ones." },
        { k: 'draw', h: 'Photo fifty one',
          n: "In nineteen fifty two Rosalind Franklin and Raymond Gosling sent X rays through D N A. This is what hit the film. Something that repeats has a line spectrum, so you get rows of spots, not a smear. The cross comes from a zigzag: a spiral, seen from the side. The rows say one turn every three point four nanometres. The strong marks say something flat is stacked every zero point three four. So ten steps to a turn. A staircase! And one row is missing. We'll be back.",
          items: [
            { t: 'circle', x: 690, y: 305, r: 205, col: 'dim', w: 2, at: 1 }, ...spots([1, 2, 3, 5], { at: 1 }), ...[-1, 1].map(s => ({ t: 'line', x1: 652, y1: 305 + 180 * s, x2: 728, y2: 305 + 180 * s, col: 'blue', w: 14, at: 1 })),
            ...[1, 2, 3].map(l => ({ t: 'line', x1: 760, y1: 305 - 18 * l, x2: 850, y2: 305 - 18 * l, col: 'dim', w: 1.4, dash: [4, 5], at: 2 })), T(820, 305, 'rows', 2, 'dim', 18, 'c'),
            ...[-1, 1].map(s => ({ t: 'line', x1: 690 - 92 * s, y1: 305 - 120, x2: 690 + 92 * s, y2: 305 + 120, col: 'rgba(246,165,138,.55)', w: 3, at: 3 })), ...dna({ at: 3 }),
            { t: 'brace', x1: 135, y1: 210, x2: 135, y2: 400, at: 4 }, T(124, 305, '$3.4$ nm', 4, 'gold', 21, 'r'), T(336, 196, '$0.34$ nm', 5, 'rose', 21), { t: 'line', x1: 312, y1: 191, x2: 330, y2: 191, col: 'rose', w: 2.6, at: 5 }, { t: 'line', x1: 312, y1: 210, x2: 330, y2: 210, col: 'rose', w: 2.6, at: 5 }, { t: 'hl', x: 642, y: 110, w: 96, h: 30, at: 5 }, T(336, 420, '$10$ a turn', 6, 'green', 20),
            { t: 'arrow', x1: 582, y1: 233, x2: 620, y2: 233, col: 'rose', w: 3.4, at: 8 }, T(576, 233, 'row $4$?', 8, 'rose', 20, 'r') ] } ] },

      { t: 'Pictures from shadows', sub: 'Measure the transform, then turn it back', s: [
        { k: 'draw', h: 'A picture is made of stripes',
          n: "A photo has two directions, so its waves are stripes. One arrow says everything about a set of stripes. It points across them. Turn the arrow, and the stripes turn. Make it longer, and they crowd together. Broad stripes carry the big shapes, fine ones carry the edges. Every picture is a sum of these, and in most photos a few do nearly all the work. A J P E G keeps those.",
          items: [
            { t: 'circle', x: 250, y: 310, r: 176, col: 'dim', w: 2, at: 0 }, { t: 'line', x1: 520, y1: 310, x2: 890, y2: 310, col: 'axis', w: 1.8, at: 1 }, { t: 'line', x1: 700, y1: 490, x2: 700, y2: 130, col: 'axis', w: 1.8, at: 1 }, T(888, 334, '$k_x$', 1, 'dim', 20, 'r'), T(714, 140, '$k_y$', 1, 'dim', 20),
            ...stripes('(-0.25)', '56', { at: 0, until: 3 }).slice(0, 15), ...stripes('(-0.25)', '56', { at: 1, until: 3 }).slice(15), ...stripes(AL, '56', { at: 3, until: 4 }), ...stripes('(-1.25)', DD, { at: 4 }),
            T(250, 514, 'the pattern', 0, 'gold', 20, 'c'), T(700, 514, 'its arrow', 1, 'blue', 20, 'c'), T(765, 172, 'longer: finer', 4, 'blue', 20) ] },
        { k: 'q', q: 'You take the 2D transform of a photo, wipe out its middle (the long waves) and transform back. You see', qn: 'You transform a photo, wipe out the middle of the transform, and turn it back. What do you see?', o: ['a blurred photo', 'only the edges', 'nothing at all', 'the photo, but smaller'], c: 1, a: 'only the edges',
          w: ['The middle holds the long waves: the large, smooth areas', 'What is left are the fine stripes, and they make the edges', 'A blur is the opposite: keep the middle, lose the rest'], an: 'Only the edges. The middle holds the broad stripes, so the smooth areas go. Keep only the middle instead, and you get the blur.' },
        { k: 'draw', h: 'One shadow, one line',
          n: "Now a slice through a head, and X rays across it. What comes out on the far side is a shadow: everything along each ray, added up. On its own it's hopeless. But transform that shadow, and you get one exact line through the middle of the head's own transform. Turn the machine, and you get the next line. Half a turn, and the plane is full. Now transform back, and you're looking at a slice through a living head.",
          items: [
            ...HEAD.map(([x, y, r], i) => ({ t: 'circle', x: 250 + x, y: 305 + y, r, col: 'gold', w: i ? 2.4 : 3.4, fill: i ? 'rgba(232,189,98,.6)' : 'rgba(232,189,98,.14)', at: 0 })),
            ...scan('0', { at: 0, until: 4 }).slice(0, 4), ...scan('0', { at: 1, until: 4 }).slice(4, -1), ...scan('0', { at: 3, until: 4 }).slice(-1), ...scan(BT, { at: 4 }), T(372, 462, 'shadow', 1, 'rose', 20, 'l', { until: 4 }), T(345, 150, 'X-rays', 0, 'dim', 20, 'l', { until: 4 }),
            { t: 'circle', x: 700, y: 305, r: 166, col: 'dim', w: 1.8, at: 3 }, T(700, 500, "the head's transform", 3, 'blue', 20, 'c'),
            ...Array.from({ length: 12 }, (_, m) => { const a = PI * m / 12, L = `160*(1+sign(t-${f1(9 * m / 11.5 + .05)}))/2`; return { t: 'line', x1: `700-${f4(Math.cos(a))}*${L}`, y1: `305-${f4(Math.sin(a))}*${L}`, x2: `700+${f4(Math.cos(a))}*${L}`, y2: `305+${f4(Math.sin(a))}*${L}`, col: 'blue', w: 2.4, dur: .1, at: 4 }; }) ] },
        { k: 'eq', h: 'The slice theorem, in three lines', lines: ['P(x) = \\int f(x,y)\\,dy', '\\hat P(k) = \\iint f(x,y)\\,dy\\;e^{-ikx}\\,dx', '\\hat P(k) = \\hat f(k,\\,0)'], box: 2, at: [0, 1, 2],
          n: "Here's the proof, and it's short. The shadow is f, added up along y. Transform it in x. But that's just the two dimensional transform with k y set to zero: the line through the middle. That's it." },
        { k: 'draw', h: 'A scanner that listens',
          n: "M R I does it without shadows. In a strong magnet, protons ring like tiny bells, at forty two point six megahertz for each tesla. Now make the field a little stronger towards the right. Every place gets its own note. The scanner hears the whole choir at once, one wobbly signal. Transform it, and you know how loud each note was. And since each note is a place, that's the picture.",
          items: [
            ...choir(1), ...LOUD.map((a, i) => ({ t: 'arrow', x1: 110 + 74 * i, y1: 215, x2: 110 + 74 * i, y2: 185 - 10 * i, col: 'green', w: 3, hs: 10, at: 2 })), T(332, 118, 'field: stronger to the right', 2, 'green', 19, 'c'), T(332, 316, 'slow here, fast there', 3, 'gold', 19, 'c'),
            ...moving(110, v => [f1(90 + 490 * v), '410-22*(' + LOUD.map((a, i) => `${a}*sin(${RATE(i)}*(1.4*t-${f4(14 * v)}))`).join('+') + ')'], { col: 'rose', w: 3, at: 4 }), T(332, 496, 'what the scanner hears', 4, 'rose', 20, 'c'),
            { t: 'line', x1: 640, y1: 420, x2: 920, y2: 420, col: 'axis', w: 2, at: 5 }, ...LOUD.map((a, i) => ({ t: 'line', x1: 660 + 38 * i, y1: 419, x2: 660 + 38 * i, y2: 419 - 230 * a, col: 'blue', w: 20, at: 5 })), T(780, 150, 'how loud each note is', 5, 'blue', 19, 'c'), T(780, 446, 'note, and so place', 6, 'blue', 20, 'c') ] },
        { k: 'q', q: 'An MRI field grows by $10$ mT per metre. Protons ring at $42.58$ MHz per tesla. About how long must the scanner listen to tell apart two places $1$ mm apart?', qn: 'In a scanner the field grows by ten millitesla per metre. About how long must it listen, to tell apart two places one millimetre apart?',
          o: ['$2.3$ ms', '$2.3\\ \\mu$s', '$426$ s', 'Any time will do: longer is only louder'], c: 0, a: 'about $2.3$ ms', w: ['Field: $10^{-2} \\times 10^{-3} = 10^{-5}$ T. Notes: $42.58\\times10^6 \\times 10^{-5} = 426$ Hz apart', 'To split two notes $\\Delta\\nu$ apart, listen for about $1/\\Delta\\nu = 2.3$ ms', '$2.3\\ \\mu$s forgets one of the two "milli"'],
          an: 'About two point three milliseconds. The two fields differ by ten to the minus five tesla, so the notes are four hundred and twenty six hertz apart. One over that is the time. Microseconds means you lost a milli on the way.' } ] },

      { t: 'The picture nobody took', sub: 'And the row that is missing', s: [
        { k: 'draw', h: 'A telescope as wide as the Earth',
          n: "In twenty nineteen we saw a black hole for the first time. No telescope took that picture. Lambda over D says you'd need one as wide as the Earth. So they used telescopes from Hawaii to Spain, all at once. Each pair measures one single value of the sky's transform. But the Earth turns, so every pair draws a curve. Most of the plane stays empty. So four teams filled the gaps, without talking to each other. Four rings, all the same size.",
          items: [
            { t: 'circle', x: 240, y: 315, r: 150, col: 'green', w: 3, fill: 'rgba(159,224,182,.08)', at: 2 }, T(240, 496, 'the Earth, seen from there', 2, 'dim', 18, 'c'),
            ...PAIRS.flatMap(([a, b]) => { const o = '(-0.244346)', p = tel(a, o), q = tel(b, o), P = tel(a, TURN), Q = tel(b, TURN), V = there(Math.min(sets(a), sets(b))), L = { t: 'line', col: 'rgba(140,200,255,.55)', w: 1.8, dur: .1 }; return [{ ...L, x1: p[0], y1: p[1], x2: q[0], y2: q[1], at: 4, until: 5 }, { ...L, x1: P[0], y1: P[1], x2: `${P[0]}+(${Q[0]}-(${P[0]}))*${V}`, y2: `${P[1]}+(${Q[1]}-(${P[1]}))*${V}`, at: 5 }]; }),
            ...TEL.flatMap(a => { const p = tel(a, '(-0.244346)'), P = tel(a, TURN); return [{ t: 'mover', x: p[0], y: p[1], r: 8, col: 'gold', at: 3, until: 5 }, { t: 'circle', x: P[0], y: P[1], r: `8*${there(sets(a))}`, col: 'gold', fill: 'gold', w: .5, dur: .1, at: 5 }]; }),
            { t: 'line', x1: 510, y1: 315, x2: 890, y2: 315, col: 'axis', w: 1.6, at: 4 }, { t: 'line', x1: 700, y1: 130, x2: 700, y2: 480, col: 'axis', w: 1.6, at: 4 }, T(700, 508, "the sky's transform", 4, 'blue', 18, 'c'),
            ...PAIRS.flatMap(([a, b]) => [1, -1].flatMap(s => { const end = Math.min(60, sets(a), sets(b)), P = u => { const p = eye(a, -14 + (end + 14) * u), q = eye(b, -14 + (end + 14) * u); return [700 + s * 100 * (q[0] - p[0]), 315 - s * 100 * (q[1] - p[1])]; }, o = P(0); return [{ t: 'circle', x: f1(o[0]), y: f1(o[1]), r: 4, fill: 'blue', col: 'blue', at: 4 }, curve(30, P, { col: 'blue', w: 4, at: 5, dur: f1(10 * (end + 14) / 74) + .1 })]; })) ] },
        { k: 'tip', more: true, h: 'Half of it is missing', p: 'A film records only brightness, $|\\hat f|^2$. The phase of each wave is lost, and the phases say where things are. Crystallographers must find them another way: heavy atoms, known molecules, or a computer that predicts the shape.',
          n: "There's a catch with X rays. Film records how bright each spot is, not its phase. And the phase matters more: swap the phases of two photos, and you'll recognise the one the phases came from. So crystallographers have to find them some other way." },
        { k: 'tip', h: 'Say what is turned into what', p: '"The pattern far away is the Fourier transform of the opening, so a narrower slit gives a wider pattern." In Bragg\'s law $2d\\sin\\theta = n\\lambda$ the angle is measured from the plane, not from the normal.',
          n: "Exam tip: say what is transformed into what. The far pattern is the transform of the opening. And in the law of Bragg, two d sine theta equals n lambda, theta is measured from the plane, not from the normal." },
        { k: 'xq', ctx: 'X-rays of $0.154$ nm fall on DNA. Its flat steps are stacked every $0.34$ nm, and one turn of the helix is $3.4$ nm. Row $n$ of the spots belongs to stripes $3.4/n$ nm apart.', ctxn: 'X rays of zero point one five four nanometres fall on D N A. The steps are stacked every zero point three four nanometres, and one turn is three point four. Row n of the spots belongs to stripes a distance of three point four over n apart.',
          parts: [
            { q: 'Find the first Bragg angle for the stacked steps. In which row does this spot lie?', qn: 'Find the first Bragg angle for the stacked steps. Which row is it in?', m: 3, a: ['M1 $2d\\sin\\theta = \\lambda$ with $d = 0.34$ nm', 'A1 $\\sin\\theta = \\dfrac{0.154}{0.68} = 0.226$, $\\theta = 13.1^\\circ$', 'B1 $3.4/n = 0.34$: row $10$'], an: 'Bragg, with d zero point three four. The sine is zero point two two six, so theta is thirteen point one degrees. And three point four over ten is zero point three four: row ten.' },
            { q: 'The two strands are shifted along the axis by $\\tfrac38$ of a turn. Show that row $4$ is dark.', qn: 'The two strands are shifted along the axis by three eighths of a turn. Show that row four is dark.', m: 3, a: ['M1 a shift of $\\tfrac38$ turn is a phase of $n\\cdot\\tfrac38\\cdot2\\pi$ in row $n$', 'A1 $n = 4$: phase $3\\pi$', 'A1 $e^{i3\\pi} = -1$: the strands are equal and opposite, so they cancel'], w: 'Say that the strands are equally strong. Otherwise nothing cancels exactly.', an: 'A shift is a phase. In row n it is n times three eighths of a full turn. For row four, that is one and a half turns, three pi. So the two strands are opposite, equally strong, and they cancel.' },
            { q: 'Which rows would be missing if the shift were exactly half a turn?', m: 2, a: ['M1 phase $n\\pi$', 'A1 all odd rows cancel'], an: 'The phase is n pi, so every odd row goes. But Franklin had rows one, three and five. So one missing row tells you how the strands sit.' } ] },
        { k: 'sum', p: ['Heat: wave $n$ dies as $e^{-D(n\\pi/L)^2t}$, $n^2$ times as fast', 'String: $\\nu_n = \\dfrac{n}{2L}\\sqrt{\\dfrac F\\mu}$. A standing wave is two that run', 'Light: the far pattern is $\\hat f(k)$, first dark at $\\sin\\theta = \\lambda/b$', 'Shadows: $\\hat P(k) = \\hat f(k,0)$, one slice for each direction'], at: [0, 1, 2, 3],
          n: "So, in a rod the waves die, each at its own rate. On a string they swing, and that's your note. Light hands you the transform for nothing. And a scanner collects it line by line, and turns it back. If you want to see it tonight, point a laser pointer at a wall, never at anybody's eyes, and hold a hair in the beam. You'll get stripes, far wider than the hair." },
      ] },
    ],
  });
})();
