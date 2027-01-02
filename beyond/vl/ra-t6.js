// Real Analysis, topic 6: The space a function lives in, and the waves it is made of. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the function or set in question blue, sums of waves and what we measure gold, a second function or a bound lime, trouble rose.
(function () {
  const PI = Math.PI, f1 = v => +v.toFixed(1), f4 = v => +v.toFixed(4);
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`, go = T => `(${upTo(T)}/${T})`;             // time that stops at T; 0 to 1 in T seconds
  const moving = (N, P, more) => { const Q = Array.from({ length: N + 1 }, (_, i) => P(i / N)); return Q.slice(1).map((q, i) => Object.assign({ t: 'line', x1: Q[i][0], y1: Q[i][1], x2: q[0], y2: q[1], col: 'gold', w: 4, dur: .1 }, more)); };
  const curve = (f, a, b, X, Y, n = 120) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [f1(X(x)), f1(Y(f(x)))]; });
  const T = (x, y, s, more) => Object.assign({ t: 'text', x, y, s, px: 20 }, more);
  const axes = (x0, y0, x1, y1, at) => [{ t: 'arrow', x1: x0, y1: y0, x2: x1, y2: y0, col: 'axis', w: 2, at }, { t: 'arrow', x1: x0, y1: y0, x2: x0, y2: y1, col: 'axis', w: 2, at }];
  const dot = (x, y, r, col, more) => ({ t: 'circle', x, y, r, col, fill: col, w: 1, ...more });
  const wave = (k, w, h) => 'M' + Array.from({ length: 41 }, (_, i) => `${f1(w * i / 40)} ${f1(-h * Math.sin(2 * PI * k * i / 40))}`).join('L');

  // the middle point of a detour
  const MX = '(330+110*sin(0.7*t))', MY = '(250+75*sin(1.1*t))';
  // x and x squared between 0 and 1
  const GX = v => 110 + 440 * v, GY = v => 450 - 310 * v, SC = '(0.5-0.5*cos(0.42*t))';
  // an endless sequence between 0 and 1, and the halves that hold endlessly many of its terms
  const SEQ = Array.from({ length: 64 }, (_, i) => { const r = (i * .61803 + .17) % 1; return i % 3 === 0 ? .382 + (r - .5) * 2 / (i / 3 + 2) * .6 : r; }).map(v => Math.min(.99, Math.max(.01, v))), BX = v => f1(90 + 780 * v);
  const NEST = (() => { let a = 0, b = 1; const L = [[a, b]]; for (let i = 0; i < 6; i++) { const m = (a + b) / 2; if (.382 < m) b = m; else a = m; L.push([a, b]); } return L; })();
  // a continuous function with one top
  const hf = x => 120 * Math.sin(1.15 * x - .35) + 62 * Math.sin(2.6 * x) + 150, hx = v => 100 + 100 * v, TOP = (() => { let b = 0; for (let v = 0; v <= 3.6; v += .001) if (hf(v) > hf(b)) b = v; return b; })();
  // a box that slides along a curve
  const RX = `(3.55*(1-${go(11)}))`, VX = `(0.1+0.8*(1-${go(7)}))`;
  const box = (x0, y0, x1, y1, col, more) => [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]].map(([a, b, c, d]) => ({ t: 'line', x1: a, y1: b, x2: c, y2: d, col, w: 3, dur: .2, ...more }));
  // tents on [1/(n+1), 1/n]
  const TENT = n => { const a = 1 / (n + 1), b = 1 / n, X = v => f1(90 + 780 * v); return [[X(a), 440], [X((a + b) / 2), 200], [X(b), 440]]; };
  // products of waves, swept from -pi to pi
  const PX = (x0, v) => x0 + 58 * (v + PI), SW = `(6.2832*${go(7)})`;
  const product = (x0, f, area, at) => [
    { t: 'line', x1: x0, y1: 260, x2: x0 + 365, y2: 260, col: 'axis', w: 2, at: at - 1 }, { t: 'path', pts: curve(f, -PI, PI, v => PX(x0, v), y => 260 - 78 * y, 200), col: 'blue', w: 3, at: at - .6 },
    ...Array.from({ length: 90 }, (_, i) => { const u = (i + .5) / 90 * 2 * PI - PI, y = f(u); return { t: 'line', x1: f1(PX(x0, u)), y1: 260, x2: f1(PX(x0, u)), y2: `260-${f1(78 * y)}*(1+sign(${SW}-${f4(u + PI)}))/2`, col: y > 0 ? 'rgba(232,189,98,.55)' : 'rgba(246,140,120,.55)', w: 3.4, dur: .1, at }; }),
    { t: 'line', x1: x0, y1: 440, x2: x0 + 365, y2: 440, col: 'dim', w: 1.6, at }, ...moving(70, v => { const u = `((${f4(2 * PI * v)}+${SW}-abs(${f4(2 * PI * v)}-${SW}))/2)`; return [`${x0}+58*${u}`, `440-26*${area(u)}`]; }, { at, col: 'gold2', w: 3.4 }), { t: 'circle', x: `${x0}+58*${SW}`, y: `440-26*${area(SW)}`, r: 7, col: 'gold2', fill: 'gold2', dur: .1, at }];
  // three perpendicular axes, and an arrow with its shadows
  const O = [110, 420], E = [[250, 22], [200, -75], [0, -255]], FC = ['(0.86+0.12*sin(0.6*t))', '(0.68+0.22*sin(0.83*t))', '(0.74+0.16*sin(0.5*t))'], along = (k, c) => [`${O[0]}+${E[k][0]}*${c}`, `${O[1]}+${E[k][1]}*${c}`], TIP = [0, 1].map(j => `(${O[j]}+${E.map((e, k) => `${e[j]}*${FC[k]}`).join('+')})`);
  // y = x and c sin x
  const CC = `(2-2*(1-${go(17)})*cos(0.75*t))`, WX = v => f1(290 + 62 * v), WY = v => 290 - 48 * v, EX = c => 590 + 75 * c, EY = e => 450 - 42 * e;
  // partial sums of the square wave: N odd waves
  const S = (N, x) => { let s = 0; for (let j = 1; j <= N; j++) s += Math.sin((2 * j - 1) * x) / (2 * j - 1); return 4 / PI * s; }, ZX = v => 110 + 640 * v, ZY = v => 440 - 240 * v, ERR = N => { let s = 2; for (let j = 1; j <= N; j++) s -= 16 / (PI * PI * (2 * j - 1) ** 2); return s; };
  const ROUGH = x => .72 * Math.sin(PI * x) + .3 * Math.sin(3 * PI * x) + .2 * Math.sin(8 * PI * x) + .14 * Math.sin(13 * PI * x);

  BVL.add('ra-t6', {
    title: 'The space a function lives in, and the waves it is made of',
    intro: 'Treat a whole function as one point, and ask how far it is from another. That gives you compact sets, perpendicular waves, a Pythagoras with endlessly many directions, and the answer to a puzzle: why a sum of waves can be perfect and nine per cent wrong at once.',
    chapters: [
      { t: 'A corner made of curves', sub: 'Perfect, and nine per cent wrong', s: [
        { k: 'draw', h: 'A million waves won\'t cure it',
          n: "This is a square wave, all corners. Let's build it from smooth waves. One, then two, then three, then five, then twenty five. Look beside each jump. There's always a spike, about nine per cent of the jump too high, and a million waves won't cure it. And yet it's a theorem that the sum gets as close as you like to the square wave. How can both be true? It depends on what you mean by close.",
          items: [
            { t: 'fourier', wave: 'square', cx: 480, cy: 310, w: 800, hh: 350, parts: 0, lab: 0, seq: [{ n: 1 }, { n: 3, at: 2.2 }, { n: 5, at: 2.45 }, { n: 9, at: 2.65 }, { n: 49, at: 2.85 }, { n: 199, at: 4.5 }], at: 1 },
            { t: 'path', pts: [[80, 440], [480, 440], [480, 180], [880, 180]], col: 'blue', w: 3, dash: [8, 7], at: 0, until: 1.2 },
            ...[['1 wave', 1.2, 2.2], ['2 waves', 2.2, 2.45], ['3 waves', 2.45, 2.65], ['5 waves', 2.65, 2.85], ['25 waves', 2.85, 4.5], ['100 waves', 4.5]].map(([s, at, until]) => T(200, 130, s, { al: 'c', col: 'gold', px: 24, at, until })),
            { t: 'line', x1: 470, y1: 157, x2: 900, y2: 157, col: 'rose', w: 2, dash: [5, 5], at: 4 }, { t: 'circle', x: 489, y: 160, r: 20, col: 'rose', w: 3, at: 3 }, { t: 'circle', x: 871, y: 160, r: 20, col: 'rose', w: 3, at: 3 }, T(680, 130, 'always $9\\%$ of the jump too high', { al: 'c', col: 'rose', px: 21, at: 4 }),
            T(480, 505, 'as close as you like $\\;\\dots\\;$ in which distance?', { al: 'c', col: 'gold2', px: 23, at: 6 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Measure the distance between two functions', 'Say what compact buys you, and where it fails', 'Split a function into waves, one at a time', 'Get $\\frac{\\pi^2}6$ out of Pythagoras', 'Explain the spike beside the jump'],
          n: "First we need a distance between functions. Then we look at the space they live in, and find its axes: waves." },
      ] },

      { t: 'A function is a point', sub: 'Distance, and nothing else', s: [
        { k: 'draw', h: 'Three rules for a distance',
          n: "What must a distance do? It's zero only when two things are the same. It's equal in both directions. And a detour is never shorter. That's the whole list. Anything that obeys it is called a metric space. The things don't have to be places. They can be whole functions, each one a single point.",
          items: [
            { t: 'line', x1: 120, y1: 420, x2: 540, y2: 360, col: 'gold', w: 4, at: 0 }, dot(120, 420, 10, 'blue', { at: 0 }), dot(540, 360, 10, 'blue', { at: 0 }), T(104, 448, '$x$', { al: 'c', px: 24, at: 0 }), T(556, 390, '$z$', { al: 'c', px: 24, at: 0 }), 
            { t: 'line', x1: 120, y1: 420, x2: MX, y2: MY, col: 'lime', w: 3, dash: [8, 6], dur: .6, at: 3 }, { t: 'line', x1: 540, y1: 360, x2: MX, y2: MY, col: 'lime', w: 3, dash: [8, 6], dur: .6, at: 3 }, { t: 'circle', x: MX, y: MY, r: 10, col: 'lime', fill: 'lime', dur: .2, at: 3 }, T(330, 130, 'a detour through $y$', { al: 'c', col: 'lime', at: 3 }),
            T(595, 170, '$d(x,y)=0$ only if $x=y$', { px: 20, at: 1 }), T(595, 235, '$d(x,y)=d(y,x)$', { px: 20, at: 2 }), T(595, 300, '$d(x,z)\\le d(x,y)+d(y,z)$', { px: 20, col: 'gold', at: 3 }),
            { t: 'rect', x: 630, y: 372, w: 120, h: 84, col: 'dim', at: 7 }, { t: 'art', x: 640, y: 414, paths: [{ d: wave(1, 100, 26), col: 'blue', w: 3.4 }], at: 7 }, { t: 'rect', x: 790, y: 372, w: 120, h: 84, col: 'dim', at: 7.3 }, { t: 'art', x: 800, y: 414, paths: [{ d: 'M0 24L50 -26L100 24', col: 'blue', w: 3.4 }], at: 7.3 }, T(770, 486, 'two functions, two points', { al: 'c', col: 'blue', px: 19, at: 7.3 }) ] },
        { k: 'draw', h: 'The widest gap',
          n: "Here are two functions. How far apart are they? Slide along, and measure the gap at every place. The widest gap is the distance. For x and x squared it's a quarter, and you find it half way along. So when two functions are closer than a hundredth, their graphs stay within a hundredth of each other, everywhere at once. This one is called the sup distance.",
          items: [
            ...axes(110, 450, 590, 112, 0), T(584, 474, '$x$', { al: 'c', col: 'dim', at: 0 }), T(550, 474, '$1$', { al: 'c', col: 'dim', at: 0 }), T(330, 474, '$\\frac12$', { al: 'c', col: 'dim', px: 22, at: 4 }),
            { t: 'path', pts: curve(x => x, 0, 1, GX, GY), col: 'blue', w: 4, at: 0 }, { t: 'path', pts: curve(x => x * x, 0, 1, GX, GY), col: 'lime', w: 4, at: .4 }, T(238, 318, '$x$', { al: 'c', px: 25, col: 'blue', at: 0 }), T(420, 372, '$x^2$', { al: 'c', px: 25, col: 'lime', at: .4 }),
            { t: 'line', x1: `110+440*${SC}`, y1: `450-310*${SC}`, x2: `110+440*${SC}`, y2: `450-310*${SC}^2`, col: 'gold', w: 7, dur: .3, at: 2 },
            { t: 'line', x1: 640, y1: 440, x2: 780, y2: 440, col: 'axis', w: 2, at: 2 }, { t: 'line', x1: 710, y1: 432, x2: 710, y2: `432-900*(${SC}-${SC}^2)`, col: 'gold', w: 26, dur: .3, at: 2 }, T(710, 466, 'the gap here', { al: 'c', col: 'gold', at: 2 }),
            { t: 'line', x1: 640, y1: 194, x2: 780, y2: 194, col: 'rose', w: 3, dash: [7, 6], at: 3 }, { t: 'line', x1: 330, y1: 295, x2: 330, y2: 372.5, col: 'rose', w: 4, dash: [7, 6], at: 4 }, T(800, 194, 'widest: $\\frac14$', { col: 'rose', px: 23, at: 4 }),
            T(762, 130, '$d(f,g)=\\displaystyle\\sup_x|f(x)-g(x)|$', { al: 'c', px: 20, col: 'gold2', at: 6 }) ] },
        { k: 'q', q: 'What is the sup distance between $x$ and $x^3$ on $[0,1]$?',
          qn: 'What is the sup distance between x and x cubed, from nought to one?',
          o: ['$0.25$', '$0.375$', '$0.385$', '$0.577$'], c: 2, a: '$\\dfrac2{3\\sqrt3}=0.385$',
          fig: [...axes(600, 440, 930, 140, undefined), T(924, 464, '$x$', { al: 'c', col: 'dim' }), T(890, 464, '$1$', { al: 'c', col: 'dim' }), { t: 'path', pts: curve(x => x, 0, 1, v => 600 + 290 * v, v => 440 - 280 * v), col: 'blue', w: 4 }, { t: 'path', pts: curve(x => x ** 3, 0, 1, v => 600 + 290 * v, v => 440 - 280 * v), col: 'lime', w: 4 }, T(700, 296, '$x$', { al: 'c', px: 24, col: 'blue' }), T(820, 384, '$x^3$', { al: 'c', px: 24, col: 'lime' })],
          w: ['Gap $x-x^3$; slope $1-3x^2=0$ at $x=\\frac1{\\sqrt3}=0.577$', 'There the gap is $0.577-0.192=0.385$', '$0.25$ is the area between the curves', '$0.375$ is the gap half way along, and $0.577$ is the place, not the gap'],
          an: 'Zero point three eight five. The gap is x minus x cubed, and it is widest where three x squared is one, at zero point five seven seven. That number is only the place. Zero point two five is the area between the curves.' },
      ] },

      { t: 'Compact: nowhere to run', sub: 'And what goes wrong with functions', s: [
        { k: 'draw', h: 'Part of it always settles',
          n: "Take any endless sequence between nought and one, both ends included. It may jump about as it likes. Cut the interval in half. One half holds endlessly many terms, so keep that one. And again, and again. You close in on a point, and part of the sequence settles there. That's compact: every sequence has a part that settles inside the set. Take away the end point nought, and one over n walks out through the hole.",
          items: [
            { t: 'line', x1: 90, y1: 190, x2: 870, y2: 190, col: 'blue', w: 4, at: 0 }, dot(90, 190, 8, 'blue', { at: 0 }), dot(870, 190, 8, 'blue', { at: 0 }), T(72, 190, '$0$', { al: 'r', col: 'dim', at: 0 }), T(888, 190, '$1$', { col: 'dim', at: 0 }),
            ...SEQ.map((v, i) => dot(BX(v), 140 + 9 * (i % 5), 4.5, 'gold', { dur: .2, at: .3 + i * .025 })),
            ...NEST.slice(1).map(([a, b], i) => { const [c, d] = NEST[i], K = '*(1-exp(-2.4*t))'; return { t: 'line', x1: `${BX(c)}+${f1(BX(a) - BX(c))}${K}`, y1: 236 + 26 * i, x2: `${BX(d)}+${f1(BX(b) - BX(d))}${K}`, y2: 236 + 26 * i, col: i % 2 ? 'gold2' : 'gold', w: 12, dur: .1, at: [2, 4, 4.3, 4.6, 4.8, 5][i] }; }),
            { t: 'line', x1: BX(.382), y1: 196, x2: BX(.382), y2: 392, col: 'rose', w: 2, dash: [5, 5], at: 5 }, T(BX(.382) + 18, 380, 'part of it settles here', { col: 'rose', px: 21, at: 5 }),
            { t: 'line', x1: 98, y1: 462, x2: 870, y2: 462, col: 'blue', w: 4, at: 7 }, { t: 'circle', x: 90, y: 462, r: 8, col: 'rose', w: 3, at: 7 }, dot(870, 462, 8, 'blue', { at: 7 }), T(90, 494, 'gone', { al: 'c', col: 'rose', px: 18, at: 7 }), { t: 'mover', x: '90+780/(1+1.3*t)', y: 462, r: 9, col: 'gold', at: 7 }, T(560, 496, '$1,\\;\\frac12,\\;\\frac13,\\;\\frac14,\\dots$ never settles inside', { al: 'c', col: 'gold', px: 22, at: 7.3 }) ] },
        { k: 'draw', h: 'What compact buys you',
          n: "Why does that deserve a name? Let f be continuous on a compact set. Pick points where f climbs towards its highest level. They may hop about, but part of them settles at a point of the set, and there f reaches the top. With nought missing, one over x climbs for ever instead. An interval is also in one piece, which is called connected, so f takes every value in between.",
          items: [
            ...axes(90, 430, 490, 120, 1), T(484, 454, '$x$', { al: 'c', col: 'dim', at: 1 }), { t: 'path', pts: curve(hf, 0, 3.6, hx, v => 430 - v), col: 'blue', w: 4.4, at: 1 },
            { t: 'line', x1: 90, y1: f1(430 - hf(TOP)), x2: 480, y2: f1(430 - hf(TOP)), col: 'lime', w: 2.4, dash: [8, 7], at: 2 }, T(330, f1(430 - hf(TOP)) - 20, 'the highest level', { col: 'lime', at: 2 }),
            ...Array.from({ length: 10 }, (_, i) => { const v = TOP + (i % 2 ? .95 : -.55) / (i * .8 + 1); return dot(f1(hx(v)), f1(430 - hf(v)), 6, 'gold', { dur: .3, at: 2.2 + i * .12 }); }), dot(f1(hx(TOP)), f1(430 - hf(TOP)), 9, 'gold2', { at: 3.6 }), { t: 'line', x1: f1(hx(TOP)), y1: f1(430 - hf(TOP)), x2: f1(hx(TOP)), y2: 430, col: 'gold2', w: 2, dash: [5, 5], at: 3.6 },
            ...axes(560, 430, 900, 120, 4), T(894, 454, '$x$', { al: 'c', col: 'dim', at: 4 }), T(560, 454, '$0$', { al: 'c', col: 'dim', at: 4 }), { t: 'path', pts: curve(v => 1 / v, .155, 1, v => 560 + 300 * v, v => 430 - 48 * v), col: 'blue', w: 4.4, at: 4 }, { t: 'mover', x: '560+300/(1+0.9*(t+5.8-abs(t-5.8))/2)', y: '430-48*(1+0.9*(t+5.8-abs(t-5.8))/2)', r: 8, col: 'rose', at: 4.2 }, T(775, 220, '$\\frac1x$ on $(0,1]$: no top', { al: 'c', col: 'rose', px: 21, at: 4.2 }),
            T(290, 470, 'compact: reaches its top', { al: 'c', col: 'gold', at: 3.6 }), T(290, 499, 'connected: takes every value between', { al: 'c', col: 'lime', at: 5 }), T(730, 484, 'the end point is missing', { al: 'c', col: 'rose', at: 4.4 }),
            { t: 'line', x1: 96, y1: `350-85*(1-cos(0.9*t))`, x2: 480, y2: `350-85*(1-cos(0.9*t))`, col: 'lime', w: 3, dur: .4, at: 5 } ] },
        { k: 'draw', h: 'One delta for everybody',
          n: "And it buys you this. Slide a box along the root of x. Its height is epsilon, its width delta, and the curve must leave through the side, never through the top. The worst place is nought, where the graph is steepest. With epsilon a half, delta has to be a quarter. That one delta then serves every point: uniform continuity, free on a compact set. Try it with one over x. However thin the box, near the missing nought the curve drops out of the bottom.",
          items: [
            ...axes(90, 430, 500, 120, 1), T(494, 454, '$x$', { al: 'c', col: 'dim', at: 1 }), { t: 'path', pts: [[90, 430], ...curve(Math.sqrt, .001, 4, v => 90 + 98 * v, v => 430 - 130 * v, 200)], col: 'blue', w: 4.4, at: 1 }, T(400, 150, '$\\sqrt x$', { al: 'c', px: 25, col: 'blue', at: 1 }),
            ...box(`90+98*${RX}`, `430-130*sqrt(${RX})`, `114.5+98*${RX}`, `365-130*sqrt(${RX})`, 'gold', { at: 1 }), T(290, 300, 'height $\\varepsilon=\\frac12$', { col: 'gold', px: 22, at: 2 }), T(290, 345, 'width $\\delta=\\varepsilon^2=\\frac14$', { col: 'gold', px: 22, at: 4 }),
            ...axes(570, 430, 900, 120, 6), T(894, 454, '$x$', { al: 'c', col: 'dim', at: 6 }), { t: 'path', pts: curve(v => 1 / v, .1, 1, v => 570 + 300 * v, v => 430 - 30 * v), col: 'blue', w: 4.4, at: 6 }, T(700, 220, '$\\frac1x$ on $(0,1]$', { px: 24, col: 'blue', at: 6 }),
            ...box(`570+300*${VX}`, `430-30/${VX}`, `594+300*${VX}`, `466-30/${VX}`, 'rose', { at: 6 }),
            T(290, 490, 'one $\\delta$ for all', { al: 'c', col: 'gold', px: 22, at: 5 }), T(730, 490, 'no $\\delta$ is enough', { al: 'c', col: 'rose', px: 22, at: 7 }) ] },
        { k: 'draw', h: 'Tents that never settle',
          n: "So which sets are compact? On the line, and in ordinary space, exactly the closed and bounded ones. That's Heine and Borel. But now take the functions that stay between minus one and one. Here's a tent of height one. Here's another beside it, and another, for ever. Any two of them are at distance one. So no part of this sequence ever settles. The set is closed and bounded, and it still isn't compact: there's always a new direction to run in.",
          items: [
            { t: 'line', x1: 90, y1: 440, x2: 880, y2: 440, col: 'axis', w: 2, at: 2 }, { t: 'line', x1: 90, y1: 200, x2: 880, y2: 200, col: 'dim', w: 1.6, dash: [6, 6], at: 2 }, T(76, 200, '$1$', { al: 'r', col: 'dim', at: 2 }), T(76, 440, '$0$', { al: 'r', col: 'dim', at: 2 }), T(870, 464, '$1$', { al: 'c', col: 'dim', at: 2 }), T(480, 464, '$\\frac12$', { al: 'c', col: 'dim', px: 22, at: 2 }), T(350, 464, '$\\frac13$', { al: 'c', col: 'dim', px: 22, at: 2 }),
            ...Array.from({ length: 14 }, (_, i) => ({ t: 'path', pts: TENT(i + 1), col: ['gold', 'blue', 'lime', 'rose'][i % 4], w: i < 5 ? 4 : 2.4, dur: .8, at: i === 0 ? 3 : i === 1 ? 4 : 4.3 + (i - 2) * .07 })),
            { t: 'brace', x1: 675, y1: 200, x2: 675, y2: 440, col: 'ink', at: 5 }, T(664, 392, 'distance $1$', { al: 'r', px: 19, at: 5 }),
            T(480, 146, 'closed and bounded, but not compact', { al: 'c', px: 24, col: 'rose', at: 7 }) ] },
        { k: 'q', q: 'Which of these is compact?', qn: 'Which of these is compact?',
          o: ['$(0,1]$', '$\\{1,\\frac12,\\frac13,\\frac14,\\dots\\}$', '$\\{1,\\frac12,\\frac13,\\dots\\}$ together with $0$', 'All fractions in $[0,1]$'], c: 2, a: 'The one that includes its limit $0$',
          w: ['It is bounded, and the only limit it could run to, $0$, belongs to it', 'The first two miss $0$: the sequence $\\frac1n$ walks out', 'Fractions can aim at $\\frac1{\\sqrt2}$, which is no fraction'],
          an: 'The one with nought added. It is bounded, and the only limit its points can run to is nought, which belongs to it. The first two sets miss nought, so one over n walks out. And fractions can aim at one over root two, which is not a fraction.' },
      ] },

      { t: 'Waves are perpendicular', sub: 'One coefficient at a time', s: [
        { k: 'draw', h: 'When are two functions perpendicular?',
          n: "A space with endlessly many directions needs axes. They should be perpendicular. For functions that means: multiply the two, and add up all the area. Try sine two x times sine three x. The area goes up and down, and ends at exactly nothing, so these two are perpendicular. Now sine two x times itself. It's never below zero, and the area climbs to pi. Any two different waves give nothing. So the waves are our axes.",
          items: [
            T(262, 140, '$\\sin2x\\cdot\\sin3x$', { al: 'c', px: 25, col: 'blue', at: 3 }), ...product(80, u => Math.sin(2 * u) * Math.sin(3 * u), u => `(0.5*(-sin(${u})+sin(5*${u})/5))`, 4), T(262, 372, 'area so far', { al: 'c', col: 'gold2', px: 18, at: 4 }), T(262, 490, 'ends at $0$: perpendicular', { al: 'c', col: 'gold', px: 22, at: 4.7 }),
            T(702, 140, '$\\sin2x\\cdot\\sin2x$', { al: 'c', px: 25, col: 'blue', at: 5 }), ...product(520, u => Math.sin(2 * u) ** 2, u => `(0.5*(${u}-sin(4*${u})/4))`, 6), T(702, 490, 'ends at $\\pi$', { al: 'c', col: 'gold', px: 22, at: 6.7 }) ] },
        { k: 'draw', h: 'Each coefficient on its own',
          n: "So picture f as an arrow, and every wave as an axis. How much of this wave is in f? Drop a perpendicular onto its axis. For functions, that means multiply f by the wave, take the area, and divide by pi. That's a Fourier coefficient. And you get each one on its own, without solving any equations together, because the axes don't disturb each other.",
          items: [
            ...E.map((e, k) => ({ t: 'arrow', x1: O[0], y1: O[1], x2: O[0] + e[0] * 1.15, y2: O[1] + e[1] * 1.15, col: 'dim', w: 2.4, at: .5 })),
            { t: 'art', x: 406, y: 446, paths: [{ d: wave(1, 62, 13), col: 'blue', w: 3 }], at: .5 }, { t: 'art', x: 348, y: 332, paths: [{ d: wave(2, 62, 13), col: 'blue', w: 3 }], at: .6 }, { t: 'art', x: 124, y: 130, paths: [{ d: wave(3, 62, 13), col: 'blue', w: 3 }], at: .7 },
            { t: 'arrow', x1: O[0], y1: O[1], x2: TIP[0], y2: TIP[1], col: 'gold', w: 5, dur: .5, at: 0 }, T(400, 130, '$f$', { al: 'c', col: 'gold', px: 28, at: 0 }),
            ...E.flatMap((e, k) => [{ t: 'line', x1: TIP[0], y1: TIP[1], x2: along(k, FC[k])[0], y2: along(k, FC[k])[1], col: 'rose', w: 2, dash: [6, 6], dur: .5, at: 0.01 + 0 }, { t: 'line', x1: O[0], y1: O[1], x2: along(k, FC[k])[0], y2: along(k, FC[k])[1], col: 'rose', w: 7, dur: .5, at: 0.01 }]).map(q => ({ ...q, at: 0 })),
            T(735, 170, 'multiply, take the area, divide by $\\pi$', { al: 'c', px: 19, at: 3 }), T(735, 232, '$b_k=\\displaystyle\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\sin kx\\,dx$', { al: 'c', px: 25, col: 'gold', at: 4 }), T(735, 342, '$a_k=\\displaystyle\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)\\cos kx\\,dx$', { al: 'c', px: 25, col: 'gold', at: 4.4 }),
            T(735, 430, '$f=\\frac{a_0}2+\\sum(a_k\\cos kx+b_k\\sin kx)$', { al: 'c', px: 19, at: 5 }) ] },
        { k: 'calc', h: 'The square wave', q: 'Find the Fourier series of the function that is $-1$ on $(-\\pi,0)$ and $1$ on $(0,\\pi)$.',
          qn: 'Find the Fourier series of the square wave: minus one on the left of nought, and one on the right.',
          fig: [{ t: 'line', x1: 580, y1: 300, x2: 920, y2: 300, col: 'axis', w: 2 }, { t: 'path', pts: [[580, 390], [750, 390], [750, 210], [920, 210]], col: 'blue', w: 4 }, T(588, 420, '$-\\pi$', { al: 'c', col: 'dim' }), T(912, 420, '$\\pi$', { al: 'c', col: 'dim' }), { t: 'path', pts: curve(x => S(1, x), -PI, PI, v => 750 + 170 * v / PI, v => 300 - 90 * v), col: 'gold2', w: 2.4, step: 2 }, { t: 'path', pts: curve(x => S(4, x), -PI, PI, v => 750 + 170 * v / PI, v => 300 - 90 * v, 300), col: 'gold', w: 3.4, step: 3 }, T(750, 460, 'waves $1$, $3$, $5$ and $7$', { al: 'c', col: 'gold', px: 18, step: 3 })],
          steps: [
            { s: 'Odd function: every $a_k=0$', why: 'odd times even has area zero', n: 'Look for symmetry first. This function is odd, and odd times cosine cancels. So there are only sines.' },
            { s: '$b_k=\\dfrac2\\pi\\displaystyle\\int_0^\\pi\\sin kx\\,dx=\\dfrac2{k\\pi}\\left(1-\\cos k\\pi\\right)$', why: 'odd times odd is even: twice the right half', n: 'The two halves give the same area, so take the right one twice. Integrate, and you get two over k pi, times one minus the cosine of k pi.' },
            { s: '$k$ even: $0$. $\\;k$ odd: $\\dfrac4{k\\pi}$', why: '$\\cos k\\pi=1$ or $-1$', n: 'For even k the bracket is zero. For odd k it is two. So that leaves four over k pi.' },
            { s: '$\\dfrac4\\pi\\left(\\sin x+\\dfrac{\\sin3x}3+\\dfrac{\\sin5x}5+\\dots\\right)$', why: 'odd waves only, each $\\frac1k$ as big', n: 'Only the odd waves appear, and the size goes down like one over k. That is slow, and it is the price of a jump.' } ] },
        { k: 'q', q: 'For $f(x)=x$ on $(-\\pi,\\pi)$, what is the coefficient of $\\sin3x$?',
          qn: 'For f of x equals x, from minus pi to pi, what is the coefficient of sine three x?',
          o: ['$0$', '$\\frac13$', '$\\frac23$', '$-\\frac23$'], c: 2, a: '$b_3=\\frac23$',
          fig: [...[[580, 300, 920, 300], [750, 440, 750, 150]].map(([a, b, c, d]) => ({ t: 'arrow', x1: a, y1: b, x2: c, y2: d, col: 'axis', w: 2 })), { t: 'line', x1: 600, y1: 420, x2: 900, y2: 180, col: 'blue', w: 4 }, T(600, 324, '$-\\pi$', { al: 'c', col: 'dim' }), T(900, 324, '$\\pi$', { al: 'c', col: 'dim' }), { t: 'path', pts: curve(x => 2 / 3 * Math.sin(3 * x), -PI, PI, v => 750 + 150 * v / PI, v => 300 - 120 * v / PI), col: 'gold', w: 3 }],
          w: ['$\\displaystyle\\int_0^\\pi x\\sin kx\\,dx=-\\frac{\\pi\\cos k\\pi}k$, so $b_k=\\frac{2(-1)^{k+1}}k$', '$-\\frac23$ forgets that $\\cos3\\pi=-1$', '$\\frac13$ counts only half of the interval', '$0$: for an odd function the cosines vanish, not the sines'],
          an: 'Two thirds. By parts, the coefficient is two over k, plus for odd k and minus for even k. The negative answer forgets that the cosine of three pi is minus one. A third counts only half of the interval. And nought would be right for a cosine.' },
      ] },

      { t: 'Pythagoras, endlessly many times', sub: 'Best fit and Parseval', s: [
        { k: 'draw', h: 'The best single wave',
          n: "How well can one wave do alone? Here's the line y equals x, and c times sine x. Turn c up and down, and watch the error, which is the area of the gap squared, over pi. It draws a parabola, and the bottom is at c equals two. That's exactly the Fourier coefficient. And it's still the best choice when more waves join in, because perpendicular waves don't get in each other's way.",
          items: [
            { t: 'arrow', x1: 80, y1: 290, x2: 510, y2: 290, col: 'axis', w: 2, at: 1 }, { t: 'line', x1: 290, y1: 470, x2: 290, y2: 110, col: 'axis', w: 2, at: 1 }, { t: 'line', x1: WX(-PI), y1: WY(-PI), x2: WX(PI), y2: WY(PI), col: 'blue', w: 4, at: 1 }, T(430, 150, '$y=x$', { al: 'r', col: 'blue', px: 23, at: 1 }), T(96, 268, '$-\\pi$', { al: 'c', col: 'dim', at: 1 }), T(486, 316, '$\\pi$', { al: 'c', col: 'dim', at: 1 }),
            ...Array.from({ length: 40 }, (_, i) => { const v = -PI + (i + .5) / 40 * 2 * PI; return { t: 'line', x1: WX(v), y1: f1(WY(v)), x2: WX(v), y2: `290-48*${CC}*${f4(Math.sin(v))}`, col: 'rgba(246,140,120,.4)', w: 5, dur: .1, at: 2 }; }),
            ...moving(50, v => { const u = -PI + 2 * PI * v; return [WX(u), `290-48*${CC}*${f4(Math.sin(u))}`]; }, { at: 2 }), T(150, 150, '$c\\sin x$', { al: 'c', col: 'gold', px: 24, at: 1.5 }),
            ...axes(590, 450, 920, 130, 2), T(914, 474, '$c$', { al: 'c', col: 'dim', px: 22, at: 2 }), T(606, 134, 'error', { col: 'rose', at: 2 }), ...[1, 2, 3].map(c => T(EX(c), 474, String(c), { al: 'c', col: 'dim', at: 2 })),
            { t: 'path', pts: curve(c => 2.5797 + (c - 2) ** 2, 0, 4, EX, EY), col: 'rgba(246,165,138,.6)', w: 3, dur: 4, at: 2 }, { t: 'circle', x: `590+75*${CC}`, y: `450-42*(2.5797+(${CC}-2)^2)`, r: 9, col: 'rose', fill: 'rose', dur: .2, at: 2 },
            { t: 'line', x1: EX(2), y1: f1(EY(2.5797)), x2: EX(2), y2: 450, col: 'gold2', w: 2.4, dash: [6, 5], at: 3 }, T(EX(2), 200, 'least at $c=2=b_1$', { al: 'c', col: 'gold2', px: 20, at: 4 }) ] },
        { k: 'eq', h: 'Parseval: Pythagoras for functions',
          lines: ['|v|^2=v_1^2+v_2^2+v_3^2', '\\frac1\\pi\\int_{-\\pi}^{\\pi}f(x)^2\\,dx=\\frac{a_0^2}2+\\sum_{k=1}^\\infty\\left(a_k^2+b_k^2\\right)'], box: 1,
          note: 'What is left after $n$ waves is the sum of the squares you have not used yet.',
          n: 'In space, the square of an arrow is the sum of the squares of its three shadows. Functions obey the same law, with endlessly many shadows. The energy of f is the energy of all its waves together. That is Parseval\'s theorem.' },
        { k: 'q', q: 'Let $f(x)=3\\sin x+4\\sin2x$. What is $\\displaystyle\\frac1\\pi\\int_{-\\pi}^\\pi f(x)^2\\,dx$?', qn: 'Let f be three sine x plus four sine two x. What is its energy?',
          o: ['$5$', '$7$', '$25$', '$49$'],
          fig: [...axes(620, 440, 920, 150, undefined), T(905, 466, '$\\sin x$', { al: 'c', col: 'dim' }), T(636, 150, '$\\sin2x$', { col: 'dim' }), { t: 'arrow', x1: 620, y1: 440, x2: 800, y2: 200, col: 'gold', w: 5 }, { t: 'line', x1: 800, y1: 200, x2: 800, y2: 440, col: 'rose', w: 2, dash: [6, 6] }, { t: 'line', x1: 800, y1: 200, x2: 620, y2: 200, col: 'rose', w: 2, dash: [6, 6] }, T(800, 466, '$3$', { al: 'c', col: 'rose', px: 22 }), T(604, 200, '$4$', { al: 'r', col: 'rose', px: 22 }), T(724, 346, '$f$', { col: 'gold', px: 25 })], c: 2, a: '$3^2+4^2=25$',
          w: ['Perpendicular waves: the cross term $24\\sin x\\sin2x$ has area $0$', '$5$ is the length of the arrow, not its square', '$49$ squares the sum $3+4$, as if both waves pointed the same way'],
          an: 'Twenty five, three squared plus four squared. The cross term has no area. Five is the length, not its square. And forty nine pretends both waves point the same way.' },
        { k: 'calc', h: 'A famous sum from one integral', q: 'For $f(x)=x$ on $(-\\pi,\\pi)$ the coefficients are $b_k=\\pm\\frac2k$. Find $1+\\frac14+\\frac19+\\frac1{16}+\\dots$',
          qn: 'For f of x equals x, the coefficients have the size two over k. Use that to find one plus a quarter, plus a ninth, plus a sixteenth, and so on.',
          fig: [{ t: 'line', x1: 640, y1: 450, x2: 880, y2: 450, col: 'axis', w: 2 }, { t: 'rect', x: 790, y: f1(450 - 46 * 6.5797), w: 60, h: f1(46 * 6.5797), col: 'blue', fill: 'rgba(140,200,255,.3)' }, T(820, 118, '$\\frac{2\\pi^2}3$', { al: 'c', px: 24, col: 'blue', step: 0 }),
            ...(() => { let h = 0; return Array.from({ length: 24 }, (_, i) => { const e = 4 / (i + 1) ** 2, y = 450 - 46 * (h + e); h += e; return { t: 'rect', x: 670, y: f1(y), w: 60, h: f1(46 * e), col: '#0a1914', lw: i < 6 ? 1.5 : .4, fill: i % 2 ? 'gold2' : 'gold', step: 1 }; }); })(), T(656, 358, '$4$', { al: 'r', px: 21, col: 'gold', step: 1 }), T(656, 243, '$\\frac44$', { al: 'r', px: 22, col: 'gold', step: 1 }), T(656, 208, '$\\frac49$', { al: 'r', px: 22, col: 'gold', step: 1 }), T(820, 476, '$f$', { al: 'c', col: 'blue', px: 23 }), T(700, 476, 'its waves', { al: 'c', col: 'gold', step: 1 }), T(760, 506, 'the same energy', { al: 'c', col: 'dim', px: 18, step: 2 })],
          steps: [
            { s: 'Energy of $f$: $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^\\pi x^2\\,dx=\\dfrac{2\\pi^2}3$', why: '$\\frac1\\pi\\cdot\\frac{2\\pi^3}3$', n: 'First the energy of f. The integral of x squared is two thirds of pi cubed. Divide by pi.' },
            { s: 'Energy of the waves: $\\displaystyle\\sum\\left(\\frac2k\\right)^2=4\\sum\\frac1{k^2}$', why: 'the sign disappears in the square', n: 'Then the energy of the waves. Square two over k, and add: four times the sum we want.' },
            { s: '$4\\displaystyle\\sum\\frac1{k^2}=\\frac{2\\pi^2}3$, so $\\displaystyle\\sum\\frac1{k^2}=\\frac{\\pi^2}6=1.645$', why: 'Parseval: the two are equal', n: 'They are equal, so the sum is pi squared over six. Euler found it in seventeen thirty five, by a daring argument. You needed one integral.' } ] },
      ] },

      { t: 'The spike, explained', sub: 'Two people, two distances', s: [
        { k: 'draw', h: 'Zoom in on the jump',
          n: "Back to the corner. Zoom in, just to the right of the jump. Here are three waves, then six, then twelve, then twenty four. The spike gets thinner, and slides in towards the jump. But its height doesn't drop: about one point one eight, where the square wave is one. And at the jump itself? Every sum is zero there, the middle of the step. That's Dirichlet's theorem: at a jump, the series gives the average of the two sides.",
          items: [
            ...axes(110, 440, 790, 112, 0), T(784, 464, '$x$', { al: 'c', col: 'dim', at: 0 }), T(110, 466, 'the jump', { al: 'c', col: 'dim', at: 0 }), { t: 'path', pts: [[110, 200], [770, 200]], col: 'blue', w: 3, dash: [9, 7], at: 1 }, T(94, 200, '$1$', { al: 'r', col: 'blue', at: 1 }),
            ...[[3, 2, 2.35], [6, 2.35, 2.6], [12, 2.6, 2.85], [24, 2.85]].flatMap(([N, at, until], i) => [{ t: 'path', pts: curve(x => S(N, x), 0, 1.03, ZX, ZY, 420), col: 'gold', w: i === 3 ? 3.4 : 3.4, dur: .7, at, until, dim: true }, dot(f1(ZX(PI / 2 / N)), f1(ZY(S(N, PI / 2 / N))), 7, 'rose', { dur: .2, at: at + .12 })]),
            { t: 'line', x1: 110, y1: f1(ZY(1.179)), x2: 790, y2: f1(ZY(1.179)), col: 'rose', w: 2, dash: [5, 5], at: 4 }, T(806, f1(ZY(1.179)), '$1.18$', { col: 'rose', px: 24, at: 4 }), T(806, 200, 'square: $1$', { col: 'blue', at: 4 }), T(560, 320, 'peak at $x=\\dfrac{\\pi}{2N}$ for $N$ waves', { al: 'c', col: 'rose', px: 22, at: 3 }),
            dot(110, 440, 10, 'lime', { at: 6 }), T(132, 408, 'always $0$: the middle of the step', { col: 'lime', px: 21, at: 6 }) ] },
        { k: 'draw', h: 'Both of them were right',
          n: "Now the puzzle from the start. Measure by the widest gap, and it never gets better. Right beside the jump, the sum is near nought while the square wave is one. Now measure by the area of the gap squared. That sinks towards nothing, because the bad stretch gets so thin. So both people were right. They were using different distances, and waves are made for the second one.",
          items: [
            T(260, 140, 'widest gap', { al: 'c', px: 24, col: 'rose', at: 1 }), { t: 'chart', x: 90, y: 200, w: 340, h: 230, vals: [1, 1, 1, 1, 1], labels: ['1', '3', '6', '12', '24'], col: 'rose', max: 1.08, show: false, px: 18, at: 1 }, T(260, 490, 'waves: stuck at $1$', { al: 'c', col: 'rose', at: 2 }),
            T(700, 140, 'area of the gap squared, over $\\pi$', { al: 'c', px: 24, col: 'gold', at: 3 }), { t: 'chart', x: 530, y: 200, w: 340, h: 230, vals: [1, 3, 6, 12, 24].map(ERR), labels: ['1', '3', '6', '12', '24'], col: 'gold', max: .41, show: false, px: 18, at: 3 }, ...[1, 3, 6, 12, 24].map((N, i) => T(530 + 68 * (i + .5), f1(430 - ERR(N) / .41 * 230 - 16), ERR(N).toFixed(3), { al: 'c', col: 'gold', px: 18, at: 3.6 })), T(700, 490, 'waves: goes to $0$', { al: 'c', col: 'gold', at: 4 }) ] },
        { k: 'tip', warn: true, h: 'What happens at a jump', wrong: 'At a jump, the series gives the value of $f$ there.',
          p: 'It gives $\\dfrac{f(x^+)+f(x^-)}2$, the middle. Change $f$ at a single point: no integral notices, so no coefficient changes, and the series stays as it was.',
          n: "Don't say that the series gives the value of f at a jump. It gives the middle of the step, whatever f is there. Change f at a single point, and no integral notices.", strikeAt: 1 },
        { k: 'q', q: 'A function jumps from $2$ up to $8$. Just after the jump, how high do its partial sums peak when there are very many waves?',
          qn: 'A function jumps from two up to eight. Just after the jump, how high do its partial sums peak, when there are very many waves?',
          o: ['About $8$', 'About $8.18$', 'About $8.54$', 'About $8.72$'], c: 2, a: '$8+0.0895\\times6=8.54$',
          fig: [...axes(590, 440, 930, 140, undefined), { t: 'path', pts: [[590, 380], [700, 380], [700, 200], [920, 200]], col: 'blue', w: 3, dash: [8, 7] }, { t: 'path', pts: curve(x => S(12, x), -.6, 1.2, v => 700 + 183 * v, v => 290 - 90 * v, 400), col: 'gold', w: 3.4 }, T(576, 380, '$2$', { al: 'r', col: 'blue' }), T(576, 200, '$8$', { al: 'r', col: 'blue' })],
          w: ['The overshoot is $8.95\\%$ of the jump, and the jump is $6$', '$8.18$ copies the square wave, whose jump is $2$', '$8.72$ takes nine per cent of $8$, the value', '$8$ hopes that more waves cure it'],
          an: 'About eight point five four. The spike is nine per cent of the jump, and the jump is six. Eight point one eight copies the square wave, whose jump is only two. And eight point seven two takes nine per cent of the value instead of the jump.' },
      ] },

      { t: 'What it was for', sub: 'Heat, and exam practice', s: [
        { k: 'draw', h: 'Fourier\'s hot bar',
          n: "Fourier wanted all this for heat. A metal bar, with both ends in ice, starts with a rough pattern of hot and cold. Split the pattern into waves. Each wave keeps its shape and only fades, k squared times as fast as the first. So wave three dies nine times as fast, and wave ten a hundred times. Watch: the ripples vanish almost at once, and one long arch is left to cool slowly.",
          items: [
            { t: 'heat', from: ROUGH, cx: 480, cy: 265, w: 760, hh: 260, T: .16, dur: 15, at: 1, go: 3 }, T(480, 462, 'ice at both ends', { al: 'c', col: 'blue', at: 1 }),
            T(480, 502, 'wave $k$ fades like $e^{-k^2t}$', { al: 'c', px: 24, col: 'gold', at: 3 }) ] },
        { k: 'calc', h: 'When is it smooth?', q: 'A bar from $0$ to $\\pi$ starts at temperature $1$ everywhere, and its ends are put in ice: $u=\\sum b_k\\,e^{-k^2t}\\sin kx$. When is the third wave down to $1\\%$ of the first?',
          qn: 'A bar starts at temperature one everywhere, and its ends are put in ice. Wave k has the size b k times e to the minus k squared t. When is the third wave down to one per cent of the first?',
          fig: [{ t: 'heat', from: () => 1, cx: 750, cy: 290, w: 330, hh: 220, T: .05, dur: 12, at: 0 }, T(750, 478, 'the bar, cooling', { al: 'c', col: 'dim', px: 18 })],
          steps: [
            { s: '$b_1=\\dfrac4\\pi,\\quad b_3=\\dfrac4{3\\pi}$', why: 'on $(0,\\pi)$ this is the square wave', n: 'On this stretch, temperature one is just the square wave, so we have the sizes already. The third wave starts at a third of the first.' },
            { s: '$\\dfrac{\\text{third}}{\\text{first}}=\\dfrac{b_3e^{-9t}}{b_1e^{-t}}=\\dfrac13e^{-8t}$', why: 'nine minus one', n: 'One fades like e to the minus nine t, the other like e to the minus t. So their ratio is a third, times e to the minus eight t.' },
            { s: '$\\dfrac13e^{-8t}=0.01\\;\\Rightarrow\\;e^{8t}=\\dfrac{100}3$', why: 'one per cent', n: 'Set that to one hundredth, and turn it over.' },
            { s: '$t=\\dfrac18\\ln\\dfrac{100}3=0.438$', why: 'by then the first wave has lost only $35\\%$', n: 'So t is zero point four three eight. In that time the first wave has lost only about a third of its height. The shape is already a single arch.' } ] },
        { k: 'tip', more: true, h: 'Does the series always come back?',
          p: 'Du Bois-Reymond (1873): a continuous $f$ whose series diverges at a point. Carleson (1966): if $\\int f^2$ is finite, the series converges at almost every point. And $\\sum\\frac1{k^3}$? Nobody has found a closed form.',
          n: "Does the series always come back to f? No. In eighteen seventy three, du Bois-Reymond built a continuous function whose series diverges at a point. But in nineteen sixty six Carleson proved that the bad points have measure zero. And the sum of one over k cubed? Still nobody knows a formula." },
        { k: 'xq', ctx: 'On $(-\\pi,\\pi)$, $\\;x^2=\\dfrac{\\pi^2}3+4\\displaystyle\\sum_{k=1}^\\infty\\frac{(-1)^k}{k^2}\\cos kx$, and the series also holds at $x=\\pi$.',
          ctxn: 'Between minus pi and pi, x squared is pi squared over three, plus four times the sum of minus one to the k, over k squared, times cosine k x. It also holds at x equals pi.',
          parts: [
            { q: 'Why are there no sines?', m: 1, a: ['B1 $x^2$ is even, and even times $\\sin kx$ is odd: its integral is $0$'], an: 'X squared is even. Times a sine it is odd, so the integral is zero.' },
            { q: 'Put $x=\\pi$ and find $\\displaystyle\\sum\\frac1{k^2}$.', qn: 'Put x equals pi, and find the sum of one over k squared.', m: 2, a: ['M1 $\\cos k\\pi=(-1)^k$: $\\;\\pi^2=\\dfrac{\\pi^2}3+4\\sum\\dfrac1{k^2}$', 'A1 $\\sum\\dfrac1{k^2}=\\dfrac{\\pi^2}6$'], an: 'The cosine of k pi is minus one to the k, so the signs cancel. That leaves pi squared over six once more, by another road.' },
            { q: 'Use Parseval to find $\\displaystyle\\sum\\frac1{k^4}$.', qn: 'Use Parseval to find the sum of one over k to the fourth.', m: 4,
              a: ['B1 $\\dfrac1\\pi\\displaystyle\\int_{-\\pi}^\\pi x^4dx=\\dfrac{2\\pi^4}5$', 'B1 $a_0=\\dfrac{2\\pi^2}3$, so $\\dfrac{a_0^2}2=\\dfrac{2\\pi^4}9$', 'M1 $\\dfrac{2\\pi^4}5=\\dfrac{2\\pi^4}9+16\\sum\\dfrac1{k^4}$', 'A1 $\\sum\\dfrac1{k^4}=\\dfrac{\\pi^4}{90}$'],
              w: 'The constant in the series is $\\frac{a_0}2$, not $a_0$.',
              an: 'The energy of x squared is two fifths of pi to the fourth. Careful with the constant: it is half of a nought, so a nought squared over two is two ninths of pi to the fourth. The difference is sixteen times the sum. That makes pi to the fourth over ninety.' } ] },
        { k: 'sum', p: ['A function is a point; the widest gap is one distance, the gap squared another', 'Compact: every sequence has a part that settles inside', 'Closed and bounded is enough in $\\mathbb R^n$, not for functions', '$b_k=\\frac1\\pi\\int f\\sin kx$: waves are perpendicular', 'Parseval is Pythagoras; at a jump the series takes the middle'],
          n: "So, here's what to keep. A function is a point, and you choose the distance. Compact means every sequence has a part that settles inside. Waves are perpendicular, so you read off one coefficient at a time. Pythagoras adds up their energies. And the spike never shrinks, but it gets so thin that it stops counting." },
      ] },
    ],
  });
})();
