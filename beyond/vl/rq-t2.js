// Relativity and Quantum Physics, topic 2 — Gravity and black holes. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: time and the clock in question gold, a high or far-away clock lime, the horizon and what is caught rose, Newton and light-speed things blue.
(function () {
  const TR = 'rgba(0,0,0,0)', n = (v, d) => (+v.toFixed(d == null ? 3 : d)).toString();
  // 0 to 1 while t runs from a to b (no min or max in the kit's expressions)
  const go = (a, b, t) => `((abs(${t || 't'}-${a})-abs(${t || 't'}-${b})+${n(b - a)})/${n(2 * (b - a))})`;
  // straight pieces through the knots [[t, v], …], resting before the first and after the last
  const pl = K => `(${n((K[0][1] + K[K.length - 1][1]) / 2)}` + K.slice(1).map((q, i) => { const p = K[i], m = (q[1] - p[1]) / (q[0] - p[0]) / 2; return `${m < 0 ? '-' : '+'}${n(Math.abs(m), 4)}*(abs(t-${n(p[0])})-abs(t-${n(q[0])}))`; }).join('') + ')';
  const run = (f, y, h, N, every, stop) => { const K = [[0, y]]; for (let i = 1; i <= N; i++) { const a = f(y), b = f(y + h / 2 * a), c = f(y + h / 2 * b), d = f(y + h * c); y += h / 6 * (a + 2 * b + 2 * c + d); if (!isFinite(y) || stop && stop(y)) break; if (i % every === 0) K.push([i * h, y]); } return K; };
  const clock = (x, y, r, w, col, at) => [
    { t: 'circle', x, y, r, col, w: 3, at, dur: 0.6 }, ...[0, 1, 2, 3].map(i => ({ t: 'line', x1: x + (r - 8) * Math.sin(i * Math.PI / 2), y1: y - (r - 8) * Math.cos(i * Math.PI / 2), x2: x + (r - 3) * Math.sin(i * Math.PI / 2), y2: y - (r - 3) * Math.cos(i * Math.PI / 2), col, w: 2.4, at, dur: 0.3 })),
    { t: 'line', x1: x, y1: y, x2: `${x}+${n(r * .74)}*sin(${w}*t)`, y2: `${y}-${n(r * .74)}*cos(${w}*t)`, col, w: 3.4, at, dur: 0.2 }];

  // flashes sent up an accelerating rocket: both ends are exact (hyperbolas), one unit of back-clock time between flashes, factor 1.35
  const RB = 1 / 0.35, RF = RB + 1, LX = t => 400 + 108 * t, LY = x => 500 - 108 * (x - RB), hyp = (R, e1) => Array.from({ length: 61 }, (_, i) => { const e = e1 * i / 60; return [LX(R * Math.sinh(e)), LY(R * Math.cosh(e))]; });
  const fl = [0, 1, 2].map(i => { const e = i * 0.35, f = e + Math.log(1.35), A = [LX(RB * Math.sinh(e)), LY(RB * Math.cosh(e))], B = [LX(RF * Math.sinh(f)), LY(RF * Math.cosh(f))]; return { A, B }; });

  // a ball thrown up and caught after 2 s: height a t(2 - t), with a swept to and fro; 33 px a metre
  const AA = '(4.905*(1-cos(0.75*t)))', arcs = Array.from({ length: 28 }, (_, i) => { const u = i / 14, v = (i + 1) / 14; return { t: 'line', x1: 90 + 170 * u, y1: `480-${n(33 * u * (2 - u))}*${AA}`, x2: 90 + 170 * v, y2: `480-${n(33 * v * (2 - v))}*${AA}`, col: 'blue', w: 3.4, at: 2, until: 7, dur: 0.1 }; });
  const bestArc = Array.from({ length: 61 }, (_, i) => { const u = i / 30; return [90 + 170 * u, 480 - 33 * 4.905 * u * (2 - u)]; });

  // clocks at rest: r in units of M, 58 px each, the hole's edge at r = 2
  const RX = r => 90 + 58 * r, rate = r => Math.sqrt(1 - 2 / r);

  // the river: 95 px for M, one M takes 0.6 s; foam falls with sqrt(2/r), light swims with 1
  const VX = r => 70 + 95 * r, TS = 0.6, swim = (r0, N) => pl(run(r => 1 - Math.sqrt(2 / r), r0, 0.02, N, 30, r => r < 0.12 || r > 8.65).map(([t, r]) => [t * TS, VX(r)]));
  const foam = Array.from({ length: 50 }, (_, i) => ({ t: 'mover', x: `70+95*(27.01-(3.53*t+${n(((i % 10) + [0, .55, .2, .8, .4][Math.floor(i / 10)]) * 2.7)}-27*floor((3.53*t+${n(((i % 10) + [0, .55, .2, .8, .4][Math.floor(i / 10)]) * 2.7)})/27)))^0.6667`, y: 180 + 60 * Math.floor(i / 10), r: 4, col: 'blue', at: 1 }));
  const FISH = 'M-20 0C-8 -13 12 -13 22 0C12 13 -8 13 -20 0ZM-17 0L-33 -12L-33 12Z', fish = (x, y, at, col) => ({ t: 'art', x, y, paths: [{ d: FISH, fill: col, col, w: 1 }], at, dur: 0.3 });

  // falling from rest far away, from r = 8: own time and the time far away
  const own = Array.from({ length: 101 }, (_, i) => { const r = 8 * (1 - i / 100); return [(8 ** 1.5 - r ** 1.5) * Math.SQRT2 / 3, r]; }), far = run(r => -(1 - 2 / r) * Math.sqrt(2 / r), 8, 0.05, 590, 10), GX = t => 100 + 20.5 * t, GY = r => 490 - 45 * r;
  const farM = far.filter((_, i) => i % 3 === 0 || i < 30).map(([t, r]) => [t * 0.3, GY(r)]);

  // the hill of a planet, V² = (1 - 2/r)(1 + L²/r²)
  const HX = r => 90 + (r - 2) / 28 * 560, HY = v => 480 - (v - 0.85) / 0.27 * 330, ball = (r, at, off, col) => ({ t: 'mover', x: `90+20*(${r}-2)`, y: `468-1222.2*((1-2/(${r}))*(1+17.64/(${r})^2)-0.85)`, r: 12, col, at, until: off });
  // the same hill while L² falls: each little piece is a straight function of L²
  const MX = r => 90 + (r - 2) / 20 * 560, MY = v => 490 - (v - 0.84) / 0.24 * 340, rs = Array.from({ length: 56 }, (_, i) => 2.35 + 19.6 * (i / 55) ** 1.7);
  const melt = (LL, at, off) => rs.slice(1).map((r, i) => { const e = q => { const a = 1 - 2 / q, b = a / (q * q); return `${n(MY(a), 2)}-${n(340 / 0.24 * b, 4)}*${LL}`; }; const a = e(rs[i]), off2 = `+200*(1+sign(${a}-489))`; return { t: 'line', x1: MX(rs[i]), y1: a + off2, x2: MX(r), y2: e(r) + off2, col: 'gold', w: 3.6, at, until: off, dur: 0.05 }; });
  const L1 = `(17.64-5.64*${go(0, 7)})`, L2 = `(12-2.5*${go(0, 3)})`, root = `sqrt((1-12/${L1}+abs(1-12/${L1}))/2+0.0000001)`, rP = s => `(${L1}/2*(1${s}${root}))`, hillDot = (s, col) => { const r = rP(s); return { t: 'mover', x: `90+28*(${r}-2)`, y: `${n(490 + 0.84 * 340 / 0.24, 2)}-${n(340 / 0.24, 2)}*(1-2/${r})*(1+${L1}/${r}^2)`, r: 11, col, at: 1, until: 4 }; };

  // Newton's closed ellipse for the same start: 24 away, L = 4.2
  const eN = 1 - 17.64 / 24, aN = 17.64 / (1 - eN * eN), NE = { x: 230, y: 310, k: 7.3 };
  const ellipse = Array.from({ length: 91 }, (_, i) => { const a = i / 90 * 2 * Math.PI; return [NE.x + NE.k * (aN * eN + aN * Math.cos(a)), NE.y - NE.k * aN * Math.sqrt(1 - eN * eN) * Math.sin(a)]; });

  BVL.add('rq-t2', {
    title: 'Gravity and black holes',
    challenge: true,
    intro: 'Your head is older than your feet, and that is why you fall. One idea, clocks that run at different speeds, gives falling apples, corrected satellites, a border you can cross only once, a last possible orbit, and the famous picture of a black hole.',
    chapters: [
      { t: 'Your head is older than your feet', sub: 'And it matters', s: [
        { k: 'draw', h: 'Two clocks, one person',
          n: "Your head is older than your feet. Not by much. After eighty years it's nearly half a millionth of a second. But it's real: higher up, time runs a little faster. A funny side effect of gravity? It's the other way round. This tiny difference is why things fall. Where it gets extreme, you find a black hole.",
          items: [
            { t: 'line', x1: 60, y1: 492, x2: 560, y2: 492, col: 'green', w: 5, at: 0 },
            { t: 'circle', x: 190, y: 168, r: 36, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 190, y1: 204, x2: 190, y2: 360, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 190, y1: 358, x2: 150, y2: 488, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 190, y1: 358, x2: 230, y2: 488, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 190, y1: 242, x2: 138, y2: 322, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 190, y1: 242, x2: 242, y2: 322, col: 'ink', w: 5, at: 0 },
            ...clock(350, 168, 46, 1.9, 'lime', 0), ...clock(350, 428, 46, 1.35, 'gold', 0),
            { t: 'text', x: 410, y: 168, s: 'faster', col: 'lime', px: 21, at: 3 }, { t: 'text', x: 410, y: 428, s: 'slower', col: 'gold', px: 21, at: 3 },
            { t: 'text', x: 300, y: 298, s: '80 years: $0.44\\,\\mu\\text{s}$', px: 22, at: 2 }, { t: 'text', x: 250, y: 520, s: 'clocks greatly exaggerated', px: 17, col: 'dim', at: 3 },
            { t: 'art', x: 560, y: '150+325*((t-2.4*floor(t/2.4))+1.5-abs((t-2.4*floor(t/2.4))-1.5))^2/9', paths: [{ d: 'M0 -14C12 -24 26 -12 20 6C16 20 6 22 0 17C-6 22 -16 20 -20 6C-26 -12 -12 -24 0 -14Z', fill: 'rose', col: 'rose', w: 1 }, { d: 'M0 -14C0 -22 4 -28 9 -31', col: 'lime', w: 3 }], at: 6, dur: 0.3 },
            { t: 'hole', cx: 765, cy: 300, w: 340, hh: 230, tilt: 80, lab: 0, at: 7 }] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why a higher clock runs faster, and by how much', 'Get a falling ball from clocks alone', 'Explain what the edge of a black hole is', 'Find the last circle a planet can stay on', 'Read the famous picture'],
          n: 'By the end, you can read the famous picture of a black hole.' },
      ] },

      { t: 'A rocket is as good as a planet', sub: 'Where the slow clock comes from', s: [
        { k: 'draw', h: 'Einstein’s happiest thought',
          n: "Fall off a roof, and you feel no weight at all. Einstein called that the happiest thought of his life. It works backwards too. In a rocket that speeds up just right, you stand as if at home. No test inside a small room can tell the two apart. So send light across. From outside it runs straight, and the rocket rises past it. From inside, it curves down. So light must fall on Earth too.",
          items: [
            { t: 'lift', cx: 375, cy: 300, w: 640, hh: 360, home: 1, l: 'outside view', r: 'in a room on Earth', at: 2, go: 5 },
            { t: 'text', x: 725, y: 190, s: 'speeding up', px: 22, col: 'lime', at: 2.5 }, { t: 'text', x: 725, y: 228, s: '$=$', px: 24, at: 3.5 }, { t: 'text', x: 725, y: 266, s: 'gravity', px: 22, col: 'blue', at: 3.5 }, { t: 'text', x: 725, y: 310, s: 'in a small room', px: 17, col: 'dim', at: 4 },
            { t: 'text', x: 725, y: 390, s: 'light falls too', px: 22, col: 'gold2', at: 8 }] },
        { k: 'draw', h: 'Flashes from the back to the front',
          n: 'Now a lamp at the back sends one flash a second to the front. Time runs to the right, height goes up. Both ends speed up, so their lines bend. Watch the flashes. While each is on its way, the front gains speed and runs from it. So they arrive further apart than they left. The front says: the clock at the back is slow.',
          items: [
            { t: 'art', x: 160, y: 330, paths: [{ d: 'M-52 130L-52 -90C-52 -150 -20 -185 0 -200C20 -185 52 -150 52 -90L52 130Z', col: 'lime', w: 3.4 }, { d: 'M-34 136L-16 136L-25 168ZM16 136L34 136L25 168Z', fill: 'gold', col: 'gold', w: 1 }], at: 0 },
            { t: 'circle', x: 160, y: 435, r: 9, fill: 'gold', col: 'gold', at: 0 }, { t: 'text', x: 226, y: 435, s: 'lamp', px: 19, col: 'gold', at: 0 }, { t: 'text', x: 226, y: 220, s: 'you', px: 19, col: 'lime', at: 0.5 },
            { t: 'mover', x: 160, y: '425-205*(t/1.4-floor(t/1.4))', r: 6, col: 'gold2', at: 0.5 }, { t: 'circle', x: 160, y: 212, r: 8, fill: 'lime', col: 'lime', at: 0.5 },
            { t: 'arrow', x1: 380, y1: 512, x2: 915, y2: 512, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 912, y: 490, s: 'time', al: 'r', px: 18, col: 'dim', at: 1 }, { t: 'arrow', x1: 380, y1: 512, x2: 380, y2: 130, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 392, y: 128, s: 'height', px: 18, col: 'dim', at: 1 },
            { t: 'path', pts: hyp(RB, 1.12), col: 'gold', w: 4, at: 2, dur: 2 }, { t: 'path', pts: hyp(RF, 1.02), col: 'lime', w: 4, at: 2, dur: 2 }, { t: 'text', x: 745, y: 425, s: 'the back', px: 19, col: 'gold', at: 2.5 }, { t: 'text', x: 520, y: 325, s: 'the front', px: 19, col: 'lime', al: 'r', at: 2.5 },
            ...fl.map((f, i) => ({ t: 'line', x1: f.A[0], y1: f.A[1], x2: f.B[0], y2: f.B[1], col: 'gold2', w: 2, dash: [6, 7], at: 3 + i * 0.35 })), ...fl.map((f, i) => ({ t: 'mover', x: `${n(f.A[0])}+${n(f.B[0] - f.A[0])}*${go(i * 1.5, i * 1.5 + 1.8)}`, y: `${n(f.A[1])}-${n(f.A[1] - f.B[1])}*${go(i * 1.5, i * 1.5 + 1.8)}`, r: 7, col: 'gold2', at: 4 })),
            ...fl.flatMap((f, i) => [{ t: 'circle', x: f.A[0], y: f.A[1], r: 6, fill: 'gold', col: 'gold', at: 3 + i * 0.35 }, { t: 'circle', x: f.B[0], y: f.B[1], r: 6, fill: 'lime', col: 'lime', at: 5 + i * 0.3 }]),
            { t: 'text', x: 560, y: 470, s: 'sent every $1.00\\,$s', px: 19, col: 'gold', at: 5 }, { t: 'text', x: 430, y: 200, s: 'arrive every $1.35\\,$s', px: 19, col: 'lime', at: 5.5 }] },
        { k: 'eq', h: 'How much slower?',
          lines: ['\\text{time on the way: } \\frac hc', 'v = g\\cdot\\frac hc', '\\frac{\\Delta t}{t} = \\frac vc = \\frac{gh}{c^2}'], box: 2, at: [0, 1, 2],
          note: 'Harvard tower, $h = 22.5\\,$m: $\\;2.5\\times10^{-15}$, predicted and measured.',
          n: "Light needs h over c to climb the rocket. In that time the front gains the speed g h over c. Divide by c, and there's the fraction: g h over c squared. A rocket is as good as a planet, so it holds in any tower. At Harvard, Pound and Rebka measured it, over twenty two metres." },
        { k: 'calc', h: 'Your phone needs Einstein', q: 'GPS satellites move at $3.87\\,$km/s, at $r = 26\\,560\\,$km from the centre of the Earth. How far ahead of yours do their clocks get in a day, and how wrong would the map be? Use $\\dfrac{GM}{c^2}\\Big(\\dfrac1R-\\dfrac1r\\Big)$ for the height, $\\dfrac{v^2}{2c^2}$ for the speed.',
          qn: 'The satellites that guide your phone are fast, and they are high. Do their clocks run ahead of yours or behind, and how wrong would the map be after a day?',
          fig: [
            { t: 'circle', x: 750, y: 295, r: 38, fill: 'rgba(140,200,255,.35)', col: 'blue', w: 3 }, { t: 'circle', x: 750, y: 295, r: 158, col: 'dim', w: 1.8, dash: [5, 8] }, { t: 'text', x: 750, y: 352, s: 'you', al: 'c', px: 18, col: 'blue' },
            { t: 'mover', x: '750+158*cos(0.6*t)', y: '295-158*sin(0.6*t)', r: 9, col: 'gold2', trail: 1.2 },
            { t: 'text', x: 750, y: 486, s: 'speed: $-7\\,\\mu$s', al: 'c', px: 20, col: 'rose', step: 0 }, { t: 'text', x: 750, y: 515, s: 'height: $+46\\,\\mu$s', al: 'c', px: 20, col: 'lime', step: 1 }],
          steps: [
            { s: 'Speed: $\\dfrac{v^2}{2c^2}\\times86\\,400\\,\\text{s} = 7.2\\,\\mu\\text{s}$ behind', why: 'a moving clock runs slowly', n: 'Moving clocks run slowly. That costs seven point two microseconds a day.' },
            { s: 'Height: $\\dfrac{GM}{c^2}\\Big(\\dfrac1R-\\dfrac1r\\Big)\\times86\\,400\\,\\text{s} = 45.7\\,\\mu\\text{s}$ ahead', why: '$gh/c^2$ is no good here: $g$ shrinks on the way up', n: "So far up, g is much weaker, so we can't use g h. The full formula gives forty five point seven ahead." },
            { s: 'Together: $45.7-7.2 = 38.5\\,\\mu\\text{s}$ ahead', why: 'high makes fast, moving makes slow', n: 'Height wins, by thirty eight point five microseconds a day.' },
            { s: '$38.5\\,\\mu\\text{s}\\times3\\times10^5\\,\\text{km/s} = 11.5\\,\\text{km}$ every day', why: 'the phone turns time into distance with $c$', n: "Your phone turns time into distance at the speed of light. That makes eleven and a half kilometres of error, every day. So the clocks are set slow before launch." }] },
        { k: 'q', q: 'The space station flies only $400\\,$km up, at $7.7\\,$km/s. Compared with you, the astronauts age',
          qn: 'The space station flies only four hundred kilometres up, but at seven point seven kilometres a second. Compared with you, how do the astronauts age?',
          o: ['faster: they are higher', 'more slowly: they are fast', 'the same: there is no gravity up there', 'the same: the two effects cancel'], c: 1, a: 'More slowly, by about $25\\,\\mu\\text{s}$ a day',
          w: ['Speed costs $\\dfrac{v^2}{2c^2}$: about $28\\,\\mu$s a day. Height gives only about $3.5\\,\\mu$s', 'They cancel at $r = \\tfrac32R$, some $3200\\,$km up. GPS is above that, the station below', 'Gravity at $400\\,$km is still nearly $90\\%$ as strong. They float because they are falling'],
          an: "More slowly. Speed costs twenty eight microseconds a day, and that little height gives back only three and a half. And there is gravity up there, nearly ninety percent of ours. They float because they're falling." },
      ] },

      { t: 'Why things fall', sub: 'A ball that wants to be old', s: [
        { k: 'draw', h: 'Which way should the ball take?',
          n: "So why does a slow clock make an apple fall? One rule from special relativity: left alone, a thing takes the way on which its own clock shows the most. Throw a ball, and catch it two seconds later. Which curve should it take? High up, clocks run faster, so going up is good. But to get high it must hurry, and moving clocks run slowly. Too flat: nothing gained. Too high: speed eats it all. The best lies between: a parabola.",
          items: [
            { t: 'arrow', x1: 90, y1: 480, x2: 460, y2: 480, col: 'axis', w: 2, at: 2 }, { t: 'arrow', x1: 90, y1: 480, x2: 90, y2: 128, col: 'axis', w: 2, at: 2 }, { t: 'text', x: 102, y: 128, s: 'height', px: 18, col: 'dim', at: 2 }, { t: 'text', x: 430, y: 504, s: '$2\\,$s', al: 'c', px: 18, col: 'dim', at: 2 }, { t: 'text', x: 260, y: 504, s: 'time', al: 'c', px: 18, col: 'dim', at: 2 },
            ...arcs, { t: 'mover', x: '90+340*(t/2.4-floor(t/2.4))', y: `480-132*(t/2.4-floor(t/2.4))*(1-(t/2.4-floor(t/2.4)))*${AA}`, r: 10, col: 'blue', at: 2, until: 7 },
            { t: 'graph', x: 560, y: 180, w: 330, h: 300, xr: [0, 10.3], yr: [0, 27], fns: [{ f: 'x*(9.81-x)', col: 'gold', b: 9.81 }], at: 4, dur: 1.6 }, { t: 'text', x: 572, y: 158, s: 'what its clock gains', px: 18, col: 'dim', at: 4 }, { t: 'text', x: 890, y: 504, s: 'how high it goes', al: 'r', px: 18, col: 'dim', at: 4 },
            { t: 'text', x: 592, y: 440, s: 'too flat', px: 19, col: 'blue', at: 6 }, { t: 'text', x: 846, y: 440, s: 'too fast', px: 19, al: 'r', col: 'rose', at: 7 },
            { t: 'path', pts: bestArc, col: 'gold', w: 5, at: 8 }, { t: 'mover', x: '90+340*(t/2-floor(t/2))', y: '480-647.5*(t/2-floor(t/2))*(1-(t/2-floor(t/2)))', r: 11, col: 'gold2', at: 8 },
            { t: 'circle', x: 717.2, y: 212.7, r: 9, fill: 'gold2', col: 'gold2', at: 8 }, { t: 'text', x: 260, y: 290, s: 'the oldest ball', al: 'c', px: 21, col: 'gold', at: 8 }] },
        { k: 'eq', h: 'Galileo’s law, from clocks',
          lines: ['y = a\\,t\\,(T-t)', '\\text{gain} = \\int_0^T\\!\\Big(\\frac{gy}{c^2}-\\frac{y\'^2}{2c^2}\\Big)dt = \\frac{T^3}{6c^2}\\,(ga-a^2)', 'g-2a = 0 \\;\\Rightarrow\\; a = \\frac g2', 'y\'\' = -2a = -g'], box: 3, at: [0, 1, 3, 4],
          n: "Try the height a t times T minus t, with a still free. Add what height gives, take away what speed costs, and integrate. You get g a minus a squared, times a constant. That's largest when a is half of g. Then the second derivative is minus g. So things fall, and nobody has mentioned a force." },
        { k: 'q', q: 'Two equal clocks. One lies on the table. You throw the other up and catch it again. Which one shows more time?',
          qn: 'Two equal clocks. One lies on the table. You throw the other one up, and catch it again. Which shows more time?',
          o: ['The one on the table: it did not move', 'The thrown one', 'Both the same: they start and end together', 'It depends on how the clocks are built'], c: 1, a: 'The thrown clock shows more',
          w: ['In free flight, a clock takes the way with the most time of its own. Lying still is the curve $a = 0$: it gains nothing', 'The table pushes on its clock all the time, so it is not left alone', 'Moving clocks lose, yes. But the height gives twice what the speed costs'],
          an: "The thrown one. Free flight is the way with the most time, and lying on the table is the flat curve. Moving clocks do run slowly, but here height gives back twice what speed costs." },
      ] },

      { t: 'Close to something heavy', sub: 'One factor for everything', s: [
        { k: 'draw', h: 'Clocks at rest near a mass',
          n: "How slow can a clock get? At distance r from a round mass, a clock at rest runs at the square root of one minus r s over r. That r s is the Schwarzschild radius, two G M over c squared. For the Sun it's three kilometres, deep inside, where the formula doesn't hold. But press all the mass inside it, and look: far out, clocks run as usual. Further in, slower. At the edge, seen from far away, they stop.",
          items: [
            { t: 'circle', x: 90, y: 225, r: 116, fill: '#04090a', col: 'rose', w: 3, at: 3 },
            ...clock(RX(13), 200, 40, n(1.9 * rate(13)), 'lime', 4), ...clock(RX(8), 200, 40, n(1.9 * rate(8)), 'lime', 4.2), ...clock(RX(4.5), 200, 40, n(1.9 * rate(4.5)), 'gold', 5), ...clock(RX(2.6) + 8, 200, 32, n(1.9 * rate(2.6)), 'rose', 5.3),
            { t: 'arrow', x1: 90, y1: 490, x2: 915, y2: 490, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 912, y: 514, s: 'distance $r$', al: 'r', px: 18, col: 'dim', at: 1 }, { t: 'arrow', x1: 90, y1: 490, x2: 90, y2: 352, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 218, y: 356, s: 'speed of the clock', px: 18, col: 'dim', at: 1 },
            { t: 'line', x1: 90, y1: 375, x2: 905, y2: 375, col: 'dim', w: 1.4, dash: [4, 8], at: 1 }, { t: 'text', x: 78, y: 376, s: '$1$', al: 'r', px: 17, col: 'dim', at: 1 },
            { t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const r = 2 + 12 * (i / 120) ** 2; return [RX(r), 490 - 115 * rate(r)]; }), col: 'gold', w: 4, at: 1, dur: 2 },
            { t: 'line', x1: 206, y1: 375, x2: 206, y2: 490, col: 'rose', w: 2, dash: [5, 6], at: 2 }, { t: 'text', x: 206, y: 512, s: '$r_s$', al: 'c', px: 19, col: 'rose', at: 2 },
            { t: 'text', x: 520, y: 440, s: '$\\sqrt{1-\\dfrac{r_s}r}$', px: 23, col: 'gold', at: 1 }, { t: 'text', x: 715, y: 440, s: '$r_s = \\dfrac{2GM}{c^2}$', px: 23, col: 'rose', at: 2 },
            { t: 'text', x: 560, y: 295, s: '$r_s$ of the Sun: $3\\,$km, of the Earth: $9\\,$mm', al: 'c', px: 20, at: 3 }] },
        { k: 'eq', h: 'The price list of spacetime',
          lines: ['d\\tau^2 = \\Big(1-\\frac{2M}r\\Big)dt^2-\\frac{dr^2}{1-\\frac{2M}r}-r^2d\\varphi^2', '\\text{at rest: } d\\tau = \\sqrt{1-\\tfrac{2M}r}\\;dt', '\\text{outwards: } \\text{length} = \\frac{dr}{\\sqrt{1-2M/r}}'], box: 0, at: [1, 3, 4],
          note: '$G = c = 1$: a mass is a length. The Sun: $M = 1.48\\,\\text{km} = 4.9\\,\\mu\\text{s}$.',
          n: "From now on G and c are one, so r s is simply two M. Then everything fits in one line, the Schwarzschild metric. It's a price list for a small step. A step in time, at rest: the slow clock. A step outwards: longer than it looks." },
        { k: 'draw', h: 'More room than you think',
          n: "So there's extra room near a mass, and here it is. The slope gives each step its true length. From the circle at ten M to the edge at two M, you would say eight. A tape measure says eleven point eight.",
          items: [
            { t: 'funnel', cx: 330, cy: 310, w: 560, R: 12, drop: 90, spin: 0.22, lab: 0, at: 0 }, { t: 'text', x: 330, y: 432, s: 'the edge, $r = 2M$', al: 'c', px: 19, col: 'rose', at: 1 },
            { t: 'text', x: 660, y: 190, s: 'from $10M$ to $2M$', px: 22, at: 2 }, { t: 'text', x: 660, y: 240, s: 'by the circles: $8M$', px: 22, col: 'dim', at: 2.5 }, { t: 'text', x: 660, y: 290, s: 'by tape: $11.8M$', px: 22, col: 'gold', at: 3 }, { t: 'text', x: 660, y: 370, s: '$\\displaystyle\\int_2^{10}\\!\\frac{dr}{\\sqrt{1-2/r}}$', px: 22, col: 'gold', at: 3.4 }] },
        { k: 'q', q: 'A clock rests near a black hole and runs at exactly half the speed of one far away. Where is it?',
          qn: 'A clock rests near a black hole, and runs at half the speed of one far away. Where is it?',
          o: ['$r = \\tfrac43r_s$', '$r = \\tfrac32r_s$', '$r = 2r_s$', '$r = 4r_s$'], c: 0, a: '$r = \\tfrac43r_s$',
          w: ['$\\sqrt{1-\\dfrac{r_s}r} = \\dfrac12$, so $1-\\dfrac{r_s}r = \\dfrac14$ and $\\dfrac{r_s}r = \\dfrac34$', '$2r_s$ forgets the root: there the clock runs at $0.71$', '$4r_s$ takes $\\dfrac{r_s}r = \\dfrac14$ and forgets the $1-$'],
          an: 'At four thirds of r s. Square the half: one minus r s over r is a quarter, so r s over r is three quarters. Two r s forgets the root. Four r s forgets the one minus.' },
      ] },

      { t: 'A border you cross only once', sub: 'Space as a river', s: [
        { k: 'draw', h: 'Space flows in',
          n: "What's special about the edge? Think of space itself as a river that flows into the hole, faster and faster. Light swims through it, always at speed one. At eight M the river runs at half that. So a flash swimming outwards gets away. At two M the river is as fast as light. There, the flash swims for ever and stays put. Inside, it still swims outwards, and is carried in.",
          items: [
            { t: 'rect', x: 70, y: 155, w: 850, h: 290, col: TR, fill: 'rgba(140,200,255,.09)', at: 1, dur: 0.5 }, { t: 'rect', x: 70, y: 155, w: 190, h: 290, col: TR, fill: 'rgba(4,9,10,.7)', at: 1, dur: 0.5 }, { t: 'circle', x: 70, y: 300, r: 7, fill: 'rose', col: 'rose', at: 1 },
            ...foam, { t: 'line', x1: 260, y1: 145, x2: 260, y2: 465, col: 'rose', w: 3.4, at: 1.5 }, { t: 'text', x: 260, y: 128, s: 'the edge', al: 'c', px: 20, col: 'rose', at: 1.5 },
            { t: 'arrow', x1: 70, y1: 480, x2: 925, y2: 480, col: 'axis', w: 2, at: 2 }, { t: 'text', x: 60, y: 480, s: '$r$', al: 'r', px: 19, col: 'dim', at: 2 }, ...[[2, '$2M$'], [5, '$5M$'], [8, '$8M$']].map(([r, s]) => ({ t: 'text', x: VX(r), y: 504, s, al: 'c', px: 18, col: 'dim', at: 2 })),
            { t: 'text', x: 916, y: 128, s: 'river speed $\\sqrt{2M/r}$', al: 'r', px: 21, col: 'blue', at: 3 }, { t: 'text', x: 830, y: 462, s: 'half of $c$', al: 'c', px: 17, col: 'blue', at: 3 },
            fish(swim(5, 1500), 210, 4, 'gold'), fish(VX(2), 300, 5.5, 'gold'), fish(swim(1.7, 1500), 390, 7, 'gold'),
            { t: 'text', x: 512, y: 210, s: 'gets away', al: 'r', px: 19, col: 'gold', at: 4.5 }, { t: 'text', x: 275, y: 330, s: 'stays for ever', px: 19, col: 'gold', at: 6 }, { t: 'text', x: 275, y: 390, s: 'carried in', px: 19, col: 'rose', at: 7.3 }] },
        { k: 'draw', h: 'Two clocks, two stories',
          n: "Drop a clock in. By its own time, it falls through the edge without a bump, and soon reaches the centre. But for somebody far away, light leaves ever more slowly from near the edge. So they see the clock slow down, turn redder, and never quite cross. Both are right. Once inside, the centre isn't a place ahead of you. It's the future. You can no more avoid it than tomorrow.",
          items: [
            { t: 'arrow', x1: 100, y1: 490, x2: 735, y2: 490, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 100, y1: 490, x2: 100, y2: 120, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 733, y: 514, s: 'time', al: 'r', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 112, y: 116, s: 'distance $r$', px: 18, col: 'dim', at: 0 },
            { t: 'line', x1: 100, y1: 400, x2: 725, y2: 400, col: 'rose', w: 2.4, dash: [7, 7], at: 0.5 }, { t: 'text', x: 90, y: 400, s: '$2M$', al: 'r', px: 18, col: 'rose', at: 0.5 }, { t: 'text', x: 90, y: 130, s: '$8M$', al: 'r', px: 18, col: 'dim', at: 0.5 },
            { t: 'path', pts: own.map(([t, r]) => [GX(t), GY(r)]), col: 'gold', w: 4, at: 1, dur: 3.2 }, { t: 'mover', x: `100+20.5*10.667*${go(0, 3.2)}`, y: `490-45*(22.64-22.627*${go(0, 3.2)})^0.6667`, r: 10, col: 'gold2', at: 1 }, { t: 'text', x: 330, y: 455, s: 'its own clock', px: 20, col: 'gold', at: 1.5 },
            { t: 'path', pts: far.map(([t, r]) => [GX(t), GY(r)]), col: 'lime', w: 4, at: 2, dur: 6 }, { t: 'mover', x: `100+20.5*29.5*${go(0, 8.85)}`, y: pl(farM), r: 10, col: 'lime', at: 2 }, { t: 'text', x: 430, y: 365, s: 'time far away', px: 20, col: 'lime', at: 2.5 },
            { t: 'text', x: 735, y: 190, s: '$\\dfrac{dr}{dt} = 1-\\dfrac{2M}r$', px: 21, col: 'lime', at: 2 }, { t: 'text', x: 735, y: 240, s: 'light, straight out', px: 18, col: 'dim', at: 2 },
            { t: 'text', x: 735, y: 400, s: 'never crosses?', px: 20, col: 'lime', at: 3 }, { t: 'text', x: 735, y: 455, s: 'centre: soon', px: 20, col: 'gold', at: 4 }] },
        { k: 'calc', h: 'How long have you got?', q: 'You fall from rest, far away, into the black hole in the middle of our galaxy: $4.3$ million Suns. How much time is left on your clock after the edge? And does crossing it hurt? (One Sun: $M = 4.915\\,\\mu\\text{s} = 1480\\,$m.)',
          qn: 'You fall into the black hole in the middle of our galaxy, four point three million Suns. How much time is left on your clock after the edge? And does crossing it hurt?',
          fig: [
            { t: 'circle', x: 750, y: 760, r: 300, fill: '#04090a', col: 'rose', w: 3 }, { t: 'text', x: 750, y: 500, s: 'the edge', al: 'c', px: 18, col: 'rose' },
            { t: 'art', x: 750, y: '250+6*sin(0.9*t)', paths: [{ d: 'M0 -104A22 22 0 1 1 -0.1 -104ZM0 -60L0 36M0 36L-20 104M0 36L20 104M0 -40L-36 8M0 -40L36 8', col: 'ink', w: 4.5 }] },
            { t: 'arrow', x1: 840, y1: 160, x2: 840, y2: 215, col: 'rose', step: 3 }, { t: 'arrow', x1: 840, y1: 345, x2: 840, y2: 440, col: 'rose', step: 3 }, { t: 'text', x: 856, y: 185, s: 'less', px: 18, col: 'rose', step: 3 }, { t: 'text', x: 856, y: 390, s: 'more', px: 18, col: 'rose', step: 3 }],
          steps: [
            { s: '$\\dfrac{dr}{d\\tau} = -\\sqrt{\\dfrac{2M}r}$', why: 'you float with the river', n: 'You float with the river: the root of two M over r, on your own clock.' },
            { s: '$\\tau = \\displaystyle\\int_0^{2M}\\!\\sqrt{\\frac r{2M}}\\,dr = \\tfrac43M$', why: 'time = distance over speed, added up', n: 'Turn it over and integrate, from the centre to the edge. Four thirds of M. No infinity anywhere.' },
            { s: '$\\tfrac43\\times4.3\\times10^6\\times4.915\\,\\mu\\text{s} = 28\\,\\text{s}$', why: 'for ten Suns: only $66\\,\\mu$s', n: "Here, that's twenty eight seconds. For ten Suns, sixty six millionths of a second." },
            { s: 'Head to feet: $\\dfrac{2GMh}{r^3}$, and at $r = \\dfrac{2GM}{c^2}$: $\\;\\dfrac{c^6h}{4G^2M^2}$', why: 'gravity pulls your feet more than your head', n: 'What hurts is that your feet are pulled more than your head. Put in the edge, and M ends up squared, underneath.' },
            { s: '$h = 2\\,$m: $\\;10$ Suns $2\\times10^8\\,\\text{m/s}^2$; here $10^{-3}\\,\\text{m/s}^2$', why: 'a bigger hole is gentler at its edge', n: "So ten Suns would pull you into a thread. But here you wouldn't notice. The big ones are the gentle ones." }] },
        { k: 'tip', warn: true, h: 'It does not suck', wrong: 'A black hole sucks in everything around it.',
          p: 'Outside, only $M$ counts. Turn the Sun into a black hole of the same mass, and the Earth keeps its orbit. It just gets dark.',
          n: "A black hole sucks in everything around it. No. Outside, only the mass counts. If the Sun became one tonight, the Earth would keep its orbit. It would just get dark. And cold.", strikeAt: 1 },
      ] },

      { t: 'The last circle', sub: 'Orbits as a ball on a hill', s: [
        { k: 'draw', h: 'One hill decides',
          n: "So you can circle a black hole. But not anywhere. When something goes round, its distance r behaves like a ball on a hill. Here's Newton's hill, in blue. Gravity makes a valley, and turning makes a wall that keeps you out. A planet rolls to and fro in the valley. Einstein adds one term, minus two L squared over r cubed. Now the wall has a top. With too much energy, you roll over it, and in.",
          items: [
            { t: 'arrow', x1: 90, y1: 480, x2: 675, y2: 480, col: 'axis', w: 2, at: 2 }, { t: 'arrow', x1: 90, y1: 480, x2: 90, y2: 128, col: 'axis', w: 2, at: 2 }, { t: 'text', x: 672, y: 504, s: 'distance $r$', al: 'r', px: 18, col: 'dim', at: 2 }, { t: 'text', x: 76, y: 132, s: '$V^2$', al: 'r', px: 19, col: 'dim', at: 2 }, ...[[6, '6M'], [14, '14M'], [22, '22M']].map(([r, s]) => ({ t: 'text', x: HX(r), y: 502, s: `$${s}$`, al: 'c', px: 17, col: 'dim', at: 2 })),
            { t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const r = 6.4 + 23.6 * (i / 120) ** 1.6; return [HX(r), HY(1 - 2 / r + 17.64 / r / r)]; }), col: 'blue', w: 3, dash: [9, 8], at: 3, dur: 2 }, { t: 'text', x: 200, y: 138, s: 'Newton', px: 20, col: 'blue', at: 3 },
            { t: 'path', pts: Array.from({ length: 141 }, (_, i) => { const r = 2.63 + 27.37 * (i / 140) ** 1.6; return [HX(r), HY((1 - 2 / r) * (1 + 17.64 / r / r))]; }), col: 'gold', w: 4.4, at: 6, dur: 2 }, { t: 'text', x: 300, y: 410, s: 'Einstein', px: 20, col: 'gold', at: 6.5 },
            { t: 'mover', x: '90+20*(16.9+4.8*sin(0.9*t))', y: '468-1222.2*(1-2/(18.9+4.8*sin(0.9*t))+17.64/(18.9+4.8*sin(0.9*t))^2-0.85)', r: 12, col: 'lime', at: 5, until: 6 }, ball('15.25+5*sin(0.9*t)', 7, null, 'lime'), ball(`(29-26.4*${go(0, 4.5)})`, 8, null, 'rose'),
            { t: 'text', x: 700, y: 180, s: '$V^2 = 1-\\dfrac2r+\\dfrac{L^2}{r^2}$', px: 21, col: 'blue', at: 3 }, { t: 'text', x: 790, y: 262, s: '$-\\,\\dfrac{2L^2}{r^3}$', px: 23, col: 'gold', at: 6 }, { t: 'text', x: 700, y: 350, s: '$L$: the turning', px: 18, col: 'dim', at: 4 }, { t: 'text', x: 700, y: 385, s: '$M = 1$', px: 18, col: 'dim', at: 4 }] },
        { k: 'draw', h: 'Where the valley ends',
          n: "On a circle, you sit still at the bottom of the valley. Now take away some turning, and watch the dots. The valley moves in. The top comes out to meet it. At L squared equals twelve they meet, at six M. That is the last stable circle, three times as far out as the edge. Take away a bit more, and there's nothing to sit on.",
          items: [
            { t: 'arrow', x1: 90, y1: 490, x2: 675, y2: 490, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 90, y1: 490, x2: 90, y2: 128, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 672, y: 514, s: 'distance $r$', al: 'r', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 76, y: 132, s: '$V^2$', al: 'r', px: 19, col: 'dim', at: 0 },
            ...melt('17.64', 0, 1), ...melt(L1, 1, 6), ...melt(L2, 6),
            { t: 'circle', x: n(MX(13.807)) * 1, y: +n(MY(0.93428)), r: 11, fill: 'lime', col: 'lime', at: 0, until: 1 }, { t: 'circle', x: +n(MX(3.833)), y: +n(MY(1.05239)), r: 11, fill: 'rose', col: 'rose', at: 0.5, until: 1 }, hillDot('+', 'lime'), hillDot('-', 'rose'),
            { t: 'text', x: 430, y: 420, s: 'valley: stable', al: 'c', px: 19, col: 'lime', at: 0, until: 2 }, { t: 'text', x: 165, y: 150, s: 'top: a knife’s edge', px: 19, col: 'rose', at: 0.5, until: 2 },
            { t: 'line', x1: MX(6), y1: 300, x2: MX(6), y2: 490, col: 'gold2', w: 2, dash: [6, 6], at: 4 }, { t: 'text', x: MX(6), y: 514, s: '$6M$', al: 'c', px: 20, col: 'gold2', at: 4 },
            { t: 'text', x: 700, y: 190, s: 'circles:', px: 20, col: 'dim', at: 1 }, { t: 'text', x: 700, y: 226, s: '$r^2-L^2r+3L^2 = 0$', px: 18, at: 1 }, { t: 'text', x: 700, y: 290, s: '$L^2 = 12$: one root', px: 21, col: 'gold', at: 4 }, { t: 'text', x: 700, y: 328, s: '$r = 6M$', px: 26, col: 'gold', at: 4.3 }, { t: 'text', x: 700, y: 400, s: '$L^2 < 12$: none', px: 21, col: 'rose', at: 6 }] },
        { k: 'calc', h: 'The brightest engines there are', q: 'Gas spirals in from far away ($E = 1$) to the last stable circle, and shines. What share of its rest energy has it given out? (On a circle $E^2 = V^2$, with $L^2 = 12$, $r = 6$.) Fusion in the Sun gives $0.7\\%$.',
          qn: 'Gas spirals in from far away to the last stable circle, and shines all the way. What share of its rest energy does it give out? For comparison, fusion in the Sun gives zero point seven percent.',
          fig: [{ t: 'hole', cx: 750, cy: 195, w: 320, hh: 190, tilt: 80, lab: 0 }, { t: 'chart', x: 625, y: 335, w: 250, h: 125, vals: [0.7, 5.7], labels: ['fusion', 'gas disc'], cols: ['blue', 'gold'], max: 6.4, unit: '%', px: 18, step: 2 }],
          steps: [
            { s: '$E^2 = \\Big(1-\\dfrac26\\Big)\\Big(1+\\dfrac{12}{36}\\Big) = \\dfrac23\\cdot\\dfrac43 = \\dfrac89$', why: 'sitting at the bottom: $E^2 = V^2$', n: 'At the bottom of the valley E squared equals V squared. Two thirds times four thirds is eight ninths.' },
            { s: '$E = \\sqrt{8/9} = 0.943$', why: 'it started with $1$', n: 'So E is zero point nine four three, and it started with one.' },
            { s: 'Given out: $1-0.943 = 5.7\\%$, eight times as good as fusion', why: 'after that it just falls in', n: "The rest was given out: five point seven percent. Eight times what fusion gets. So the brightest things in the sky aren't stars. They're gas on its way into black holes." }] },
        { k: 'draw', h: 'An ellipse that turns',
          n: "The same term leaves a gentler sign. For Newton, going in and out takes as long as going once round, so the ellipse closes. With Einstein's extra pull, it doesn't. The ellipse turns, and becomes a flower. Mercury does it too, by forty three seconds of arc in a century. People had blamed a hidden planet, already named Vulcan. There was no Vulcan.",
          items: [
            { t: 'text', x: 285, y: 120, s: 'Newton: it closes', al: 'c', px: 21, col: 'blue', at: 1 }, { t: 'path', pts: ellipse, col: 'blue', w: 3, at: 1, dur: 2 }, { t: 'circle', x: NE.x, y: NE.y, r: 11, fill: 'gold', col: 'gold', at: 1 }, { t: 'mover', x: `${n(NE.x + NE.k * aN * eN)}+${n(NE.k * aN)}*cos(1.1*t)`, y: `${NE.y}-${n(NE.k * aN * Math.sqrt(1 - eN * eN))}*sin(1.1*t)`, r: 9, col: 'blue', at: 1 },
            { t: 'text', x: 690, y: 120, s: 'Einstein: it turns', al: 'c', px: 21, col: 'gold', at: 2 }, { t: 'geod', cx: 690, cy: 310, w: 370, hh: 360, R: 25, orbit: { L: 4.2, r: 24, T: 2700, col: 'gold' }, at: 2 },
            { t: 'text', x: 285, y: 500, s: 'Mercury: $43\'\'$ in a century', al: 'c', px: 21, col: 'gold2', at: 4 }] },
        { k: 'q', q: 'A ship with its engine off is on a circle at $r = 5M$. A grain of dust hits it. What happens next?',
          qn: 'A ship with its engine off is on a circle at five M. A grain of dust hits it. What happens next?',
          o: ['It wobbles a little and stays', 'It falls in, or flies outwards', 'Nothing can be on a circle at $5M$', 'It is already inside the edge'], c: 1, a: 'It spirals in, or flies outwards',
          w: ['There is a circle: $L^2 = \\dfrac{r^2}{r-3} = 12.5$. But $5M < 6M$, so it is a hilltop', 'Wobble and stay is what a valley does: only outside $6M$', 'The edge is at $2M$. Here you could still leave with an engine'],
          an: "It spirals in, or flies outwards. There is a circle at five M, but it's closer than six, so it's a hilltop, and any touch sends you down one side. Wobble and stay is for valleys." },
      ] },

      { t: 'The famous picture', sub: 'What light does', s: [
        { k: 'draw', h: 'Light from far away',
          n: "Last, light. Send in parallel rays. The far ones bend a little. Closer in, they turn more. And everything in red is caught. Between the two, light runs in a ring, at three M. But only on a knife's edge. The limit is how far off centre you aim: about five point two M.",
          items: [
            { t: 'geod', cx: 360, cy: 310, w: 620, hh: 390, R: 14, sphere: 1, rays: [-13, -11, -9, -7.5, -6.2, -5.5, -5.22, -4.8, -3.5, -2, -0.7, 0.7, 2, 3.5, 4.8, 5.22, 5.5, 6.2, 7.5, 9, 11, 13], at: 1 },
            { t: 'text', x: 700, y: 170, s: 'passes: bent', px: 21, col: 'gold', at: 2 }, { t: 'text', x: 700, y: 250, s: 'caught', px: 21, col: 'rose', at: 4 }, { t: 'text', x: 700, y: 330, s: 'light ring: $r = 3M$', px: 21, col: 'gold2', at: 5 }, { t: 'text', x: 700, y: 410, s: 'caught if aimed', px: 20, at: 7 }, { t: 'text', x: 700, y: 444, s: 'within $3\\sqrt3\\,M$', px: 21, col: 'gold', at: 7 }, { t: 'text', x: 700, y: 480, s: '$\\approx5.2M$', px: 21, col: 'gold', at: 7.3 }] },
        { k: 'draw', h: 'What you would see',
          n: "Put a flat disc of hot gas round the hole, and look from above. A ring, with a dark middle. Now look almost along the disc. The back half should be hidden. But its light is bent over the hole, down to you. So the back of the disc stands up as an arch. One side is brighter, because there the gas races towards you. In twenty nineteen, telescopes across the Earth photographed such a ring. Its size was as calculated.",
          items: [
            { t: 'hole', cx: 370, cy: 300, w: 640, hh: 380, R: 22, seq: [{ tilt: 12 }, { tilt: 82, at: 2, dur: 6 }], at: 0 },
            { t: 'text', x: 708, y: 190, s: 'the back half,', px: 20, col: 'gold2', at: 5 }, { t: 'text', x: 708, y: 222, s: 'bent over the top', px: 20, col: 'gold2', at: 5 }, { t: 'text', x: 708, y: 310, s: 'left: gas racing', px: 20, at: 6 }, { t: 'text', x: 708, y: 342, s: 'at you, brighter', px: 20, at: 6 }] },
        { k: 'q', q: 'How big is the dark disc you see, compared with the edge of the hole at $2M$?',
          qn: 'How big is the dark disc that you see, compared with the edge of the hole at two M?',
          o: ['Radius $2M$: you see the edge', 'Radius $3M$: you see the light ring', 'Radius $5.2M$', 'Radius $6M$: where the gas ends'], c: 2, a: 'Radius $3\\sqrt3\\,M\\approx5.2M$',
          w: ['Every ray aimed closer than $5.2M$ ends in the hole, so from there you get no light', 'The bending makes the hole look $2.6$ times as large as its edge', '$3M$ is where light circles, not where it was aimed from far away'],
          an: 'Five point two M. Look along any line that is aimed closer than that, and it ends in the hole. So no light comes from there. Three M is where light circles, not where you aim it.' },
        { k: 'tip', more: true, h: 'Why light bends twice as much',
          p: 'Far away the bending is $\\dfrac{4M}b$. Slow clocks alone give $\\dfrac{2M}b$, Newton’s value. The other half comes from the extra room. In 1919 an eclipse decided: $1.75\'\'$ at the Sun, not $0.87\'\'$.',
          n: "Going further. Slow clocks alone bend light by two M over b, just what Newton would say. The extra room adds the same again. An apple never notices, because it covers so little space. Light does. In nineteen nineteen, stars beside the eclipsed Sun stood off by twice Newton's value." },
      ] },

      { t: 'Challenge', sub: 'A blob of gas in the middle of the galaxy', s: [
        { k: 'xq', ctx: 'The black hole in the middle of our galaxy has $M = 21.1\\,$s, counted in time. Seen from far away, one lap on a circle takes $2\\pi\\sqrt{r^3/M}$. Take a hole that does not spin.',
          ctxn: 'For the black hole in the middle of our galaxy, M is twenty one point one seconds. One lap on a circle of radius r takes two pi times the root of r cubed over M. Take a hole that does not spin.',
          parts: [
            { q: 'How long is a lap on the last stable circle?', qn: 'How long is a lap on the last stable circle?', m: 3,
              a: ['B1 $r = 6M$', 'M1 $2\\pi\\sqrt{6^3}\\,M = 92.3\\,M$', 'A1 $1950\\,\\text{s}\\approx32\\,$min'],
              w: 'With $r = 6M$ the root becomes $\\sqrt{216}\\,M = 14.7M$.',
              an: "The last circle is at six M. So the lap is ninety two point three M. That's thirty two minutes. For four million Suns." },
            { q: 'A bright blob goes round once in $20\\,$min. Find its $r$, and say why it cannot go on like that.', qn: 'A bright blob goes round once in twenty minutes. Find its r, and say why it cannot go on like that.', m: 3,
              a: ['M1 $\\Big(\\dfrac rM\\Big)^{3/2} = \\dfrac{1200}{2\\pi\\times21.1} = 9.05$', 'A1 $r = 4.3M$', 'B1 $3M < r < 6M$: a hilltop, so it must soon fall in or fly out'],
              w: 'If it did go on, the hole would have to spin: round a spinning hole, stable circles can be closer in.',
              an: "Turn the formula round, and r is about four point three M. That's inside six, so it's on the hilltop, and the smallest push ends it. If you saw it go on for hours, you'd have learned something: the hole must spin, because then stable circles can lie closer in." }] },
        { k: 'sum', p: ['Higher clocks run faster: $\\dfrac{gh}{c^2}$. Falling is the way with the most time', 'Near a mass: $\\sqrt{1-\\dfrac{2M}r}$, and more room', '$r = 2M$: finite on your clock, never from far away. Then the centre is the future', '$r = 6M$: the last stable circle. $5.7\\%$ of the rest energy comes out', '$r = 3M$: light circles. The shadow is $5.2M$'],
          n: 'So, all together. Higher clocks run faster, and falling is the way with the most time. At two M is the border you cross once. At six, the last circle where you can stay. At three, light runs in a ring, and the shadow you see is five point two. And your head is still a little older than your feet.' },
      ] },
    ],
  });
})();
