// BPhO Round 2, 1.2: The toolkit. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: the thing we follow gold, forces rose, what is fixed or aimed at lime, slices and water blue, angles violet.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(2), f4 = x => +x.toFixed(4);
  // a straight-line table as one expression in u
  const table = (ts, xs, u) => {
    const s = ts.slice(1).map((t, i) => (xs[i + 1] - xs[i]) / (t - ts[i])), n = s.length, c = s.slice(1).map((v, i) => (v - s[i]) / 2), b = (s[0] + s[n - 1]) / 2;
    const a = xs[0] - b * ts[0] - c.reduce((q, v, i) => q + v * Math.abs(ts[0] - ts[i + 1]), 0);
    return `(${f4(a)}+(${f4(b)})*${u}` + c.map((v, i) => `+(${f4(v)})*abs(${u}-${f4(ts[i + 1])})`).join('') + ')';
  };
  const P = (x, y, r, a) => [f1(x + r * Math.cos(a)), f1(y - r * Math.sin(a))];
  const poly = (x, y, r, a, n) => Array.from({ length: n }, (_, i) => P(x, y, r, a + 2 * PI * i / n));

  // n beetles chasing: r falls steadily, and the angle grows as ln(r0/r)
  const chase = (cx, cy, R, n, T, it = {}) => {
    const u = `(t-${f4(T * .985)}*floor(t/${f4(T * .985)}))`, r = `${R}*(1-${u}/${T})`, k = f4(1 / Math.tan(PI / n)), X = i => `${cx}+${r}*cos(${f4(PI / 4 * (n === 4) + PI / 2 * (n === 3) + 2 * PI * i / n)}-${k}*ln(1-${u}/${T}))`, Y = i => `${cy}-${r}*sin(${f4(PI / 4 * (n === 4) + PI / 2 * (n === 3) + 2 * PI * i / n)}-${k}*ln(1-${u}/${T}))`;
    return [...Array.from({ length: n }, (_, i) => ({ t: 'line', x1: X(i), y1: Y(i), x2: X((i + 1) % n), y2: Y((i + 1) % n), col: 'lime', w: 2, ...it })), ...Array.from({ length: n }, (_, i) => ({ t: 'mover', x: X(i), y: Y(i), r: 9, trail: 1.6, ...it }))];
  };
  const spiral = (cx, cy, R, a0) => Array.from({ length: 90 }, (_, i) => { const s = i / 90; return P(cx, cy, R * (1 - s), a0 - Math.log(1 - s)); });

  // the boat that always points home, river as fast as the boat: y runs from w to nearly 0 (w = 1, v = 1)
  const BW = 350, BX = 130, BY = 472, BT = 9, bt = y => (Math.log(1 / y) + (1 - y * y) / 2) / 2, B0 = bt(.02), YS = [1, .95, .9, .85, .8, .74, .68, .62, .56, .5, .44, .38, .32, .26, .2, .15, .11, .08, .055, .035, .02];
  const BS = YS.map(y => [bt(y) / B0 * BT, (1 - y * y) / 2, y]).concat([[BT + 1.5, (1 - .0004) / 2, .02]]), BU = `(t-${BT + 1.3}*floor(t/${BT + 1.3}))`;
  const bx = table(BS.map(p => p[0]), BS.map(p => BX + BW * p[1]), BU), by = table(BS.map(p => p[0]), BS.map(p => BY - BW * p[2]), BU), br = table(BS.map(p => p[0]), BS.map(p => 560 + BW * (1 - p[1])), BU);
  const path = Array.from({ length: 41 }, (_, i) => { const y = 1 - i / 40; return [f1(BX + BW * (1 - y * y) / 2), f1(BY - BW * y)]; });

  // the jack: four arms, angle as an expression
  const jack = (cx, yb, A, th, it = {}) => { const c = `${A}*cos(${th})`, s = `${A}*sin(${th})`, L = `${cx}-${c}`, R = `${cx}+${c}`, M = `${yb}-${s}`, T = `${yb}-2*${s}`; return { L, R, M, T, items: [[cx, yb, L, M], [cx, yb, R, M], [L, M, cx, T], [R, M, cx, T]].map(([x1, y1, x2, y2]) => ({ t: 'line', x1, y1, x2, y2, col: 'ink', w: 7, ...it })) }; };
  const JK = jack(330, 480, 165, '(0.62+0.3*sin(0.7*t))', { at: 0 }), JF = jack(740, 440, 130, '0.349', {});

  // a roller with spokes that turn
  const roller = (x, y, r, w, it = {}) => [{ t: 'circle', x, y, r, col: 'ink', w: 4, ...it }, ...[0, 1, 2].map(i => ({ t: 'line', x1: `${x}-${r - 5}*cos(${w}*t+${f4(i * PI / 3)})`, y1: `${y}-${r - 5}*sin(${w}*t+${f4(i * PI / 3)})`, x2: `${x}+${r - 5}*cos(${w}*t+${f4(i * PI / 3)})`, y2: `${y}+${r - 5}*sin(${w}*t+${f4(i * PI / 3)})`, col: 'dim', w: 2, ...it }))];

  // water in a tank: a stack of thin layers that sinks together
  const water = (x0, x1, yb, L, it = {}, n = 24) => Array.from({ length: n }, (_, i) => ({ t: 'line', x1: x0, y1: `${yb}-${f4((i + .4) / n)}*${L}`, x2: x1, y2: `${yb}-${f4((i + .4) / n)}*${L}`, col: 'blue', w: 11, ...it }));

  // a square net
  const net = it => [1, 2, 3, 4].map(i => ({ t: 'line', x1: 110, y1: 60 + 90 * i, x2: 590, y2: 60 + 90 * i, col: 'dim', w: 2, ...it })).concat([0, 1, 2, 3, 4].map(i => ({ t: 'line', x1: 170 + 90 * i, y1: 110, x2: 170 + 90 * i, y2: 460, col: 'dim', w: 2, ...it })));
  const RES = [[305, 240, 395, 240], [215, 240, 305, 240]];
  const arms = (x, y, L, out) => [[L, 0], [-L, 0], [0, L], [0, -L]].map(([a, b]) => out ? [x + .2 * a, y + .2 * b, x + .8 * a, y + .8 * b] : [x + .8 * a, y + .8 * b, x + .2 * a, y + .2 * b]);

  BVL.add('b2-1-2', {
    title: 'The toolkit: small changes, symmetry and simple differential equations',
    intro: 'Four lovesick beetles, a pyramid, a stuffy classroom, a plank that swings by itself, a car jack and a boat that always points home. Each falls to one short move, and those moves open most Round 2 questions.',
    chapters: [
      { t: 'Four beetles in love', sub: 'Endless turning, a finite walk', s: [
        { k: 'draw', h: 'Always straight at the next one',
          n: "Four beetles sit at the corners of a square. Each one fancies the next one round, and sets off straight towards it. But that one's walking too. So they all keep turning, tighter and tighter, round and round the middle. On paper they go round an infinite number of times. And yet they arrive, on time, after a perfectly ordinary walk. How far is it? You'll have that in one sentence, with no calculus in it.",
          items: [
            { t: 'path', pts: [[310, 140], [650, 140], [650, 480], [310, 480]], close: true, col: 'dim', w: 2, at: 0 },
            ...[[650, 140], [310, 140], [310, 480], [650, 480]].map(([x, y]) => ({ t: 'circle', x, y, r: 10, fill: 'gold', col: 'gold', at: 0, until: 1 })),
            ...chase(480, 310, 240.4, 4, 9, { at: 1, dur: .2 }),
            { t: 'brace', x1: 284, y1: 140, x2: 284, y2: 480, at: 5 }, { t: 'text', x: 268, y: 310, s: '$L$', al: 'r', at: 5 },
            { t: 'text', x: 805, y: 300, s: 'each walks', al: 'c', px: 20, col: 'gold', at: 5 }, { t: 'text', x: 805, y: 336, s: 'how far?', al: 'c', px: 26, col: 'gold', at: 5 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .6, 1.2, 1.8, 2.3],
          p: ['Use symmetry to skip the hard part', 'Cut anything into useful slices', 'Spot the two equations worth knowing', 'Get forces from a tiny nudge', 'Find the quantity that never changes'],
          n: "Round two questions are long. The maths inside them isn't: no heavy calculus, no complex numbers, no strange equations. Just a handful of moves." } ] },

      { t: 'Say what cannot differ', sub: 'Symmetry', s: [
        { k: 'draw', h: 'Once a square, always a square',
          n: "What makes one beetle special? Nothing. Turn the whole picture through ninety degrees, and it's the same picture. So they're always at the corners of some square. Now watch just two. A walks straight at B. And B? B walks at right angles to that line. It doesn't run away, and it doesn't come closer. So the gap closes at v, simply because A is walking. Gap L, speed v. Each beetle walks exactly one side.",
          items: [
            { t: 'path', pts: poly(300, 310, 226, PI / 4, 4), close: true, col: 'dim', w: 2, at: 0 }, ...[0, 1, 2, 3].map(i => ({ t: 'path', pts: spiral(300, 310, 226, PI / 4 + i * PI / 2), col: 'gold2', w: 1.6, dash: [4, 6], at: 3 })),
            { t: 'path', pts: poly(300, 310, 145, PI / 4 + .444, 4), close: true, col: 'lime', w: 3, at: 3 },
            ...poly(300, 310, 145, PI / 4 + .444, 4).map(([x, y]) => ({ t: 'circle', x, y, r: 9, fill: 'gold', col: 'gold', at: 3 })),
            { t: 'line', x1: 840, y1: 240, x2: 610, y2: 240, col: 'lime', w: 3, at: 4 }, { t: 'circle', x: 840, y: 240, r: 12, fill: 'gold', col: 'gold', at: 4 }, { t: 'circle', x: 610, y: 240, r: 12, fill: 'gold', col: 'gold', at: 4 },
            { t: 'text', x: 870, y: 240, s: 'A', px: 24, at: 4 }, { t: 'text', x: 582, y: 240, s: 'B', px: 24, al: 'r', at: 4 },
            { t: 'arrow', x1: 824, y1: 240, x2: 740, y2: 240, col: 'gold', w: 5, at: 5 }, { t: 'text', x: 782, y: 214, s: '$v$', col: 'gold', al: 'c', at: 5 },
            { t: 'arrow', x1: 610, y1: 256, x2: 610, y2: 340, col: 'gold', w: 5, at: 7 }, { t: 'text', x: 594, y: 330, s: '$v$', col: 'gold', al: 'r', at: 7 }, { t: 'path', pts: [[626, 240], [626, 256], [610, 256]], col: 'violet', w: 2, at: 7 },
            { t: 'text', x: 725, y: 410, s: 'time $= \\dfrac Lv$', al: 'c', px: 26, at: 10 }, { t: 'text', x: 725, y: 475, s: 'each walks $L$', al: 'c', px: 26, col: 'gold', at: 11 } ] },
        { k: 'q', q: 'Three beetles start at the corners of a triangle with sides $L$. Each walks at speed $v$ straight at the next. They meet after',
          qn: 'Now three beetles, at the corners of an equal sided triangle. Each walks at speed v, straight at the next. When do they meet?',
          o: ['$L/v$', '$L/2v$', '$3L/2v$', '$2L/3v$'], c: 3, a: '$\\dfrac{2L}{3v}$',
          fig: chase(740, 330, 165, 3, 7, { at: 0, dur: .1 }),
          w: ['B now walks partly towards A: $v\\cos60^\\circ = \\tfrac12v$', 'The gap closes at $v + \\tfrac12v = \\tfrac32v$', '$L/v$ is the square\'s answer; $3L/2v$ turns the fraction over'],
          an: "Two L over three v. It stays a triangle, but the beetle in front is now coming partly towards you, at half of v. So the gap closes at one and a half v." } ] },

      { t: 'Cut it into slices', sub: 'Make everything constant on each piece', s: [
        { k: 'draw', h: 'How much work is a pyramid?',
          n: "Next move. The Great Pyramid was a hundred and forty seven metres high, and two hundred and thirty along each side. How much work did it take, just to raise the stone? The trouble is, every stone went to a different height. So cut it, so that the trouble goes away. Flat slabs, not upright ones. All the stone in one slab went up by the same z. Work out one, then add.",
          items: [
            { t: 'path', pts: [[190, 480], [610, 480], [400, 212]], close: true, col: 'ink', w: 3, at: 1 },
            { t: 'brace', x1: 156, y1: 212, x2: 156, y2: 480, at: 1 }, { t: 'text', x: 140, y: 346, s: '$h$', al: 'r', at: 1 }, { t: 'brace', x1: 190, y1: 504, x2: 610, y2: 504, at: 1 }, { t: 'text', x: 400, y: 525, s: '$b$', al: 'c', at: 1 },
            ...[260, 330, 400, 470, 540].map(x => ({ t: 'line', x1: x, y1: f1(x < 400 ? 480 - (x - 190) * 268 / 210 : 480 - (610 - x) * 268 / 210), x2: x, y2: 478, col: 'rose', w: 2, dash: [6, 6], at: 3, until: 4.5 })),
            { t: 'path', pts: [[284.0, 360], [516.0, 360], [500.3, 340], [299.7, 340]], close: true, fill: 'blue', col: 'blue', w: 2, at: 4.5 },
            ...[0, 1, 2].map(i => ({ t: 'line', x1: 290, y1: `474-2*${i * 9}-${114 - 2 * 0}*(1-exp(-0.9*t))`, x2: 510, y2: `474-2*${i * 9}-${114}*(1-exp(-0.9*t))`, col: 'blue', w: 3, at: 5, until: 5.95 })),
            { t: 'brace', x1: 650, y1: 350, x2: 650, y2: 480, col: 'lime', at: 5 }, { t: 'text', x: 664, y: 415, s: '$z$', col: 'lime', px: 24, at: 5 }, { t: 'line', x1: 520, y1: 350, x2: 644, y2: 350, col: 'lime', w: 1.6, dash: [5, 6], at: 5 },
            { t: 'text', x: 780, y: 164, s: 'side of this slab:', al: 'c', px: 20, at: 5 }, { t: 'text', x: 780, y: 226, s: '$b\\left(1-\\dfrac zh\\right)$', al: 'c', px: 24, col: 'blue', at: 5 }, { t: 'text', x: 800, y: 306, s: 'work $= (\\text{weight})\\times z$', al: 'c', px: 20, at: 6 } ] },
        { k: 'eq', h: 'Add the slabs', lines: ['\\delta W = \\rho g\\,b^2\\left(1-\\frac zh\\right)^2\\!\\delta z\\;\\times z', 'W = \\rho gb^2\\int_0^h z\\left(1-\\frac zh\\right)^2dz = \\frac{\\rho gb^2h^2}{12}', 'M = \\tfrac13\\rho b^2h', 'W = \\tfrac14Mgh'], box: 3, note: 'Less than $\\tfrac12Mgh$, the answer for a straight-sided tower. Of course: most of a pyramid is near the ground.',
          n: "One slab weighs rho g, times its area, times its thickness. Lift that by z, and add: it's only a polynomial. Put in the mass, and it tidies up to a quarter M g h. A straight tower would be a half, and a pyramid keeps most of its stone near the ground. Good." },
        { k: 'calc', h: 'How many people?', q: 'Take $h = 147\\,\\text{m}$, $b = 230\\,\\text{m}$, $\\rho = 2400\\,\\text{kg m}^{-3}$. A person can do about $1\\,\\text{MJ}$ of useful work in a day. How many people, for 20 years, just to lift the stone?',
          qn: 'Take a density of two thousand four hundred kilograms per cubic metre. Say one person can do a million joules of useful work in a day. How many people would it take, working for twenty years, just to lift the stone?',
          fig: [ { t: 'path', pts: [[590, 400], [890, 400], [740, 208]], close: true, col: 'ink', w: 3 }, { t: 'circle', x: 740, y: 352, r: 6, fill: 'lime', col: 'lime' }, { t: 'text', x: 740, y: 328, s: 'centre of mass', al: 'c', px: 17, col: 'lime' }, { t: 'line', x1: 670, y1: 352, x2: 898, y2: 352, col: 'lime', w: 1.6, dash: [5, 6] }, { t: 'brace', x1: 908, y1: 352, x2: 908, y2: 400, col: 'lime' }, { t: 'text', x: 916, y: 376, s: '$\\tfrac h4$', col: 'lime', px: 20 } ],
          steps: [
            { s: '$M = \\tfrac13\\rho b^2h = 6.2\\times10^9\\,\\text{kg}$', why: 'about six million tonnes', n: 'The mass is a third rho b squared h: about six million tonnes.' },
            { s: '$W = \\tfrac14Mgh = 2.2\\times10^{12}\\,\\text{J}$', why: 'the slabs, already added', n: 'The work, a quarter M g h, is two point two times ten to the twelve joules.' },
            { s: '$\\div\\,10^6 \\approx 2.2\\times10^6$ days of work', why: 'one megajoule each, each day', n: 'At a million joules a day, that is two point two million days of work.' },
            { s: '$\\div\\,(20\\times365) \\approx 300$ people', why: 'the lifting alone', n: "Over twenty years, that's about three hundred people. For the lifting alone. Cutting and dragging took far more." } ] },
        { k: 'q', q: 'A conical tank stands on its point, open end up, height $h$. Water of total mass $M$ is pumped in from ground level until it is full. The work needed is',
          qn: 'A cone shaped tank stands on its point. You fill it with a mass M of water, pumped from the ground. How much work is that?',
          o: ['$\\tfrac14Mgh$', '$\\tfrac12Mgh$', '$\\tfrac34Mgh$', '$Mgh$'], c: 2, a: '$\\tfrac34Mgh$',
          fig: [ { t: 'path', pts: [[740, 440], [610, 200], [870, 200]], close: true, col: 'ink', w: 3 }, { t: 'line', x1: 600, y1: 442, x2: 880, y2: 442, col: 'dim', w: 3 }, ...Array.from({ length: 22 }, (_, i) => ({ t: 'line', x1: f1(740 - 130 * (i + 1) / 24), y1: f1(440 - 240 * (i + 1) / 24), x2: f1(740 + 130 * (i + 1) / 24), y2: f1(440 - 240 * (i + 1) / 24), col: 'blue', w: 5 })), { t: 'brace', x1: 900, y1: 200, x2: 900, y2: 440 }, { t: 'text', x: 912, y: 320, s: '$h$' } ],
          w: ['Same slabs, upside down: most of the water ends near the top', 'The centre of mass is $\\tfrac14h$ from the flat end, so $\\tfrac34h$ from the ground', '$\\tfrac12Mgh$ is a tank with straight sides'],
          an: "Three quarters M g h. It's the pyramid upside down, so most of the water ends up high." } ] },

      { t: 'A target and a time', sub: 'The first equation worth knowing', s: [
        { k: 'draw', h: 'Why is everyone yawning?',
          n: "Thirty people in a classroom, all breathing out. Together they add nine litres of carbon dioxide a minute. Fresh air drifts in, and the same amount of stale air goes out. At first the air is clean, so the level shoots up. But the staler it gets, the more goes out with every cubic metre. In the end, what leaves matches what they breathe out.",
          items: [
            { t: 'rect', x: 190, y: 150, w: 480, h: 300, col: 'ink', at: 0 }, { t: 'people', x: 262, y: 262, n: 30, per: 10, gap: 38, size: 30, at: 0 },
            ...[300, 400, 500, 590].map((x, i) => ({ t: 'circle', x: `${x}+8*sin(2*t+${i})`, y: `236-20*(t-${3 - .3 * i}*floor(t/${3 - .3 * i}))`, r: 4, fill: 'gold2', col: 'gold2', at: 1 })),
            { t: 'text', x: 430, y: 426, s: '$V = 200\\,\\text{m}^3$', al: 'c', px: 19, at: 0 },
            { t: 'flow', pts: [[50, 410], [250, 410]], speed: 60, n: 8, col: 'blue', at: 2 }, { t: 'text', x: 110, y: 376, s: 'fresh air', col: 'blue', al: 'c', px: 18, at: 2 },
            { t: 'flow', pts: [[610, 410], [775, 410]], speed: 60, n: 7, col: 'rose', at: 2 }, { t: 'text', x: 724, y: 376, s: 'stale air', col: 'rose', al: 'c', px: 18, at: 2 }, { t: 'text', x: 110, y: 444, s: '$6\\,\\text{m}^3$/min', al: 'c', px: 18, at: 2 },
            { t: 'rect', x: 840, y: 150, w: 44, h: 300, col: 'dim', at: 3 }, { t: 'line', x1: 862, y1: 430, x2: 862, y2: '400-205*(1-exp(-0.16*t))', col: 'gold', w: 34, at: 3 }, { t: 'text', x: 862, y: 480, s: 'CO$_2$ level', al: 'c', px: 18, col: 'gold', at: 3 },
            { t: 'line', x1: 826, y1: 177, x2: 898, y2: 177, col: 'lime', w: 3, dash: [6, 5], at: 5 }, { t: 'text', x: 862, y: 130, s: 'target', al: 'c', px: 18, col: 'lime', at: 5 } ] },
        { k: 'eq', h: 'Rate = gap ÷ time constant', lines: ['V\\frac{dc}{dt} = G - Q(c-c_0)', '\\frac{dc}{dt} = \\frac{c_\\infty - c}{\\tau},\\qquad c_\\infty = c_0+\\frac GQ,\\quad \\tau = \\frac VQ', '(c_\\infty - c) = (c_\\infty - c_0)\\,e^{-t/\\tau}'], box: 1, note: 'Target: put the rate equal to zero. Time constant: one over whatever multiplies $c$.',
          n: "What goes in is G. What goes out is Q times the extra level. So the rate falls steadily as c rises. Whenever you see that, stop solving and start reading. Where's it going? Put the rate equal to nought: that's the target. How fast? One over whatever multiplies c: that's tau. And the gap to the target shrinks exponentially." },
        { k: 'calc', h: 'When does the room get stuffy?', q: '$V = 200\\,\\text{m}^3$, $Q = 6.0\\,\\text{m}^3$ a minute, $G = 9.0\\times10^{-3}\\,\\text{m}^3$ a minute, and fresh air has $420$ parts per million (ppm). When does the level pass $1000\\,\\text{ppm}$?',
          qn: 'The room holds two hundred cubic metres. Fresh air, with four hundred and twenty parts per million, comes in at six cubic metres a minute. When does the level pass a thousand parts per million?',
          fig: [ { t: 'graph', x: 610, y: 150, w: 310, h: 270, xr: [0, 110], yr: [0, 2100], fns: [{ f: '1920-1500*exp(-x/33.333)', col: 'gold' }, { f: '1920', col: 'lime', dash: [6, 6] }], yt: [[420, '420'], [1000, '1000']], xt: [[33.3, 'τ'], [66.7, '2τ'], [100, '3τ']] }, { t: 'text', x: 620, y: 132, s: 'CO$_2$ / ppm', px: 17 }, { t: 'text', x: 920, y: 462, s: 'time', al: 'r', px: 17 }, { t: 'circle', x: 656, y: 291.4, r: 7, fill: 'rose', col: 'rose', step: 3 }, { t: 'text', x: 674, y: 306, s: '16 min', col: 'rose', px: 18, step: 3 } ],
          steps: [
            { s: '$\\dfrac GQ = 1500\\,\\text{ppm}$: target $1920\\,\\text{ppm}$', why: 'put the rate equal to zero', n: 'Target first. G over Q is fifteen hundred parts per million, on top of the air outside. So the room is heading for nineteen hundred and twenty.' },
            { s: '$\\tau = \\dfrac VQ = \\dfrac{200}{6.0} = 33\\,\\text{min}$', why: 'the time to replace one roomful', n: 'Tau is V over Q, thirty three minutes: the time to blow one whole roomful through.' },
            { s: 'Gap: from $1500$ down to $920$', why: '$1920 - 1000 = 920$', n: 'Now think only about the gap to the target. It starts at fifteen hundred. At a thousand, nine hundred and twenty of it is left.' },
            { s: '$t = 33.3\\ln\\dfrac{1500}{920} = 16\\,\\text{min}$', why: 'the gap shrinks exponentially', n: "So t is tau times the log of that ratio. Sixteen minutes! And notice, we never did an integral." } ] },
        { k: 'tip', warn: true, h: 'Not everything that slows down is exponential', wrong: 'The tank drains more and more slowly, so $h = h_0e^{-t/\\tau}$.',
          p: 'Water leaves a hole at $\\sqrt{2gh}$, so the rate goes as $\\sqrt h$, not $h$. Then $\\sqrt h$ falls steadily, and the tank is empty in a finite time.', strikeAt: 1,
          n: "A tank drains more and more slowly, so it must be exponential? No. Water leaves the hole at the square root of two g h. The rate goes with root h, not h. So it's root h that falls steadily, and the tank really does run dry. Always ask: proportional to what?" },
        { k: 'q', q: 'A tank with straight sides drains through a small hole in exactly $20$ minutes. What fraction of the depth is left after $10$ minutes?',
          qn: 'A tank with straight sides drains through a small hole in exactly twenty minutes. What fraction of its depth is left after ten?',
          o: ['$\\tfrac14$', '$\\tfrac12$', '$e^{-1/2} = 0.61$', '$\\tfrac18$'], c: 0, a: '$\\tfrac14$',
          fig: [ { t: 'path', pts: [[630, 160], [630, 440], [860, 440], [860, 160]], col: 'ink', w: 4 }, ...water(641, 849, 438, '250*(1-(t-11*floor(t/11))/12)^2', { at: 0, dur: .1 }), { t: 'flow', pts: [[864, 432], [895, 440], [910, 480]], speed: 90, n: 4, col: 'blue' } ],
          w: ['$\\sqrt h$ falls at a steady rate and is zero at 20 minutes', 'At 10 minutes $\\sqrt h$ has halved, so $h$ is a quarter', '$\\tfrac12$ would need a steady flow; an exponential never reaches zero'],
          an: "A quarter. Root h falls steadily, so at half time root h has halved, and h is down to a quarter." } ] },

      { t: 'One minus sign', sub: 'The second equation worth knowing', s: [
        { k: 'draw', h: 'A plank that swings by itself',
          n: "Two rollers, spinning fast. The tops both move inwards. Lay a plank across them, a bit off centre, and let go. It slides one way. Then back. Then out again, as if it were on a spring. There's no spring. When the plank sits to the right, the right roller carries more of it. More weight, more friction. And that roller drags the plank left.",
          items: [
            ...roller(300, 380, 62, 7, { at: 0, dur: .3 }), ...roller(660, 380, 62, -7, { at: 0, dur: .3 }),
            { t: 'arrow', x1: 262, y1: 470, x2: 338, y2: 470, col: 'dim', w: 2.4, at: 1 }, { t: 'text', x: 300, y: 496, s: 'top moves right', al: 'c', px: 17, col: 'dim', at: 1 }, { t: 'arrow', x1: 698, y1: 470, x2: 622, y2: 470, col: 'dim', w: 2.4, at: 1 }, { t: 'text', x: 660, y: 496, s: 'top moves left', al: 'c', px: 17, col: 'dim', at: 1 },
            { t: 'line', x1: '480+100*cos(1.3*t)-320', y1: 306, x2: '480+100*cos(1.3*t)+320', y2: 306, col: 'gold2', w: 16, at: 2, dur: .2, until: 5.9 }, { t: 'line', x1: '480+100*cos(1.3*t)', y1: 292, x2: '480+100*cos(1.3*t)', y2: 320, col: '#0e221b', w: 4, at: 2, until: 5.9 },
            { t: 'line', x1: 260, y1: 306, x2: 900, y2: 306, col: 'gold2', w: 16, at: 6, dur: .2 },
            { t: 'line', x1: 480, y1: 200, x2: 480, y2: 430, col: 'dim', dash: [6, 7], w: 1.8, at: 2 }, { t: 'line', x1: 580, y1: 270, x2: 580, y2: 314, col: 'gold2', w: 3, at: 6 }, { t: 'brace', x1: 480, y1: 268, x2: 580, y2: 268, at: 6 }, { t: 'text', x: 530, y: 248, s: '$x$', al: 'c', at: 6 },
            { t: 'arrow', x1: 300, y1: 296, x2: 300, y2: 240, col: 'rose', at: 6 }, { t: 'text', x: 286, y: 250, s: '$N_1$', col: 'rose', al: 'r', at: 6 }, { t: 'arrow', x1: 660, y1: 296, x2: 660, y2: 160, col: 'rose', at: 6 }, { t: 'text', x: 674, y: 172, s: '$N_2$', col: 'rose', at: 6 },
            { t: 'arrow', x1: 300, y1: 336, x2: 358, y2: 336, col: 'lime', w: 4, at: 7 }, { t: 'text', x: 366, y: 340, s: '$\\mu N_1$', col: 'lime', px: 19, at: 7 }, { t: 'arrow', x1: 660, y1: 336, x2: 530, y2: 336, col: 'lime', w: 4, at: 8 }, { t: 'text', x: 596, y: 362, s: '$\\mu N_2$', col: 'lime', al: 'r', px: 19, at: 8 } ] },
        { k: 'eq', h: 'Push it, and see what pushes back', lines: ['N_2 - N_1 = W\\,\\frac xa', 'm\\ddot x = -\\mu W\\,\\frac xa', '\\ddot x = -\\frac{\\mu g}{a}\\,x', 'T = 2\\pi\\sqrt{\\frac{a}{\\mu g}}'], box: 2, note: 'Rollers $2a$ apart, plank $x$ off centre. With $\\mu = 0.30$ and $a = 0.30\\,\\text{m}$: $T = 2.0\\,\\text{s}$.',
          n: "Take moments, and the two forces differ by W x over a. Friction is mu times that, pointing back. So the acceleration is minus a constant, times x. Stop right there. That's the second equation, and it always means simple harmonic motion. The constant is omega squared, and the period follows. Time the swing, and you've measured the friction." },
        { k: 'q', q: 'Both rollers are now made to turn the other way. The plank starts slightly off centre. It',
          qn: 'Now turn both rollers the other way, so the tops move outwards. The plank starts a hair off centre. What does it do?',
          o: ['swings with the same period', 'swings more slowly', 'moves off, faster and faster', 'stays put'], c: 2, a: 'It moves off, faster and faster',
          fig: [ ...roller(660, 360, 40, -6, { at: 0 }), ...roller(840, 360, 40, 6, { at: 0 }), { t: 'line', at: 0, dur: .1, x1: '590+2*exp(0.9*(t-4.2*floor(t/4.2)))', y1: 312, x2: '890+2*exp(0.9*(t-4.2*floor(t/4.2)))', y2: 312, col: 'gold2', w: 12 } ],
          w: ['Only the sign changes: $\\ddot x = +\\dfrac{\\mu g}{a}x$', 'The further it goes, the harder it is pushed: $x$ grows like $e^{\\omega t}$', 'It stays only if it starts exactly in the middle, like a pencil on its point'],
          an: "It runs away. The same sum gives a plus, so the further out it gets, the harder it's pushed. One sign is the difference between a clock and a catapult." } ] },

      { t: 'Give it a nudge', sub: 'Forces without looking inside', s: [
        { k: 'draw', h: 'How hard does the screw pull?',
          n: "A car jack is four arms in a diamond, with a screw pulling the side corners together. How hard is the screw pulling? You could hunt for the force in every arm. Or you could turn the handle a tiny bit, and watch. The corners come in. The car goes up. Nothing speeds up, and if there's no friction, nothing heats up. So the work the screw does is exactly the work the car gets.",
          items: [
            ...JK.items, { t: 'line', x1: 180, y1: 486, x2: 480, y2: 486, col: 'dim', w: 4, at: 0 },
            { t: 'line', x1: JK.L, y1: JK.M, x2: JK.R, y2: JK.M, col: 'gold', w: 4, at: 0 }, 
            { t: 'arrow', x1: 330, y1: JK.T + '-75', x2: 330, y2: JK.T + '-8', col: 'rose', w: 5, at: 0 }, { t: 'text', x: 352, y: 190, s: 'load $W$', col: 'rose', at: 0 },
            { t: 'arrow', x1: JK.L + '-75', y1: JK.M, x2: JK.L + '-8', y2: JK.M, col: 'gold', w: 5, at: 0 }, { t: 'arrow', x1: JK.R + '+75', y1: JK.M, x2: JK.R + '+8', y2: JK.M, col: 'gold', w: 5, at: 0 }, { t: 'text', x: 62, y: 392, s: '$F$', col: 'gold', al: 'c', px: 24, at: 1 }, { t: 'text', x: 598, y: 392, s: '$F$', col: 'gold', al: 'c', px: 24, at: 1 },
            { t: 'text', x: 790, y: 215, s: 'width $= 2L\\cos\\theta$', col: 'gold', al: 'c', px: 23, at: 4 }, { t: 'text', x: 790, y: 265, s: 'height $= 2L\\sin\\theta$', col: 'rose', al: 'c', px: 23, at: 5 },
            { t: 'text', x: 790, y: 345, s: 'work in = work out', al: 'c', px: 25, col: 'lime', at: 7 } ] },
        { k: 'eq', h: 'A tiny change in the angle', lines: ['\\text{height up by } 2L\\cos\\theta\\,\\delta\\theta,\\qquad \\text{width in by } 2L\\sin\\theta\\,\\delta\\theta', 'F\\cdot2L\\sin\\theta\\,\\delta\\theta = W\\cdot2L\\cos\\theta\\,\\delta\\theta', 'F = \\frac{W}{\\tan\\theta}'], box: 2, note: 'The arm length has gone. Flat jack, small $\\theta$: a huge pull. At $45^\\circ$ the pull equals the load.',
          n: "Let the angle grow by a tiny delta theta. Differentiate: the height grows by two L cos theta of it, and the width shrinks by two L sine theta. Force times distance on each side, equal. Almost everything cancels. F is W over tan theta. So a nearly flat jack needs a monstrous pull: the first few turns are the hard ones." },
        { k: 'calc', h: 'And your hand?', q: 'The jack carries $3.5\\,\\text{kN}$ with its arms at $20^\\circ$. One turn of the handle, which is $0.20\\,\\text{m}$ long, brings the corners $2.0\\,\\text{mm}$ closer. Ignore friction. What force must your hand give?',
          qn: 'The jack carries three and a half thousand newtons, its arms at twenty degrees. One turn of a twenty centimetre handle brings the corners two millimetres closer. With no friction, what force does your hand give?',
          fig: [ ...JF.items.map(x => Object.assign({}, x, { w: 5 })), { t: 'line', x1: JF.L, y1: JF.M, x2: JF.R, y2: JF.M, col: 'gold', w: 3 }, { t: 'line', x1: 640, y1: 446, x2: 840, y2: 446, col: 'dim', w: 3 }, { t: 'arrow', x1: 740, y1: 270, x2: 740, y2: 344, col: 'rose' }, { t: 'text', x: 754, y: 290, s: '$3.5\\,\\text{kN}$', col: 'rose', px: 20 }, { t: 'line', x1: 862, y1: 395.5, x2: 900, y2: 395.5, col: 'gold', w: 3 }, { t: 'line', x1: 900, y1: 395.5, x2: 900, y2: '395.5+62*cos(1.5*t)', col: 'gold2', w: 6 }, { t: 'text', x: 888, y: 480, s: 'handle', al: 'c', px: 17, col: 'gold2' } ],
          steps: [
            { s: '$F = \\dfrac{W}{\\tan\\theta} = \\dfrac{3500}{\\tan20^\\circ} = 9620\\,\\text{N}$', why: 'the nudge we have just done', n: 'The screw pulls with W over tan twenty degrees: nearly ten thousand newtons, almost three times the load.' },
            { s: '$E\\times2\\pi R = F\\times p$', why: 'one whole turn: work in = work out', n: "Now nudge again, by one whole turn. Your hand goes round a circle, two pi R. The screw moves two millimetres. Work in equals work out." },
            { s: '$E = \\dfrac{9620\\times0.0020}{2\\pi\\times0.20} = 15\\,\\text{N}$', why: 'the weight of a bag of shopping', n: 'So your hand gives just fifteen newtons. One bag of shopping, holding up the corner of a car.' } ] } ] },

      { t: 'Find what never changes', sub: 'A constant nobody told you about', s: [
        { k: 'draw', h: 'The boat that always points home',
          n: "A boat crosses a river, exactly as fast as the water. The helmsman always points it straight at the pier. So the river sweeps him down, he turns, and it sweeps him down some more. Where does he land? The path looks horrible, so don't chase it. Watch two lengths: r, his distance from the pier, and x, how far he's been carried. One shrinks. The other grows. Put them end to end, and look.",
          items: [
            { t: 'line', x1: 60, y1: BY, x2: 510, y2: BY, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 60, y1: BY - BW, x2: 510, y2: BY - BW, col: 'ink', w: 4, at: 0 }, ...[200, 300, 400].map(y => ({ t: 'flow', pts: [[60, y], [510, y]], speed: 40, n: 7, col: 'blue', at: 0 })),
            { t: 'circle', x: BX, y: BY, r: 9, fill: 'lime', col: 'lime', at: 1 }, { t: 'text', x: BX, y: BY + 26, s: 'pier', col: 'lime', al: 'c', px: 19, at: 1 },
            { t: 'line', x1: BX, y1: BY, x2: bx, y2: by, col: 'gold', w: 3, at: 2, dur: .2 }, { t: 'path', pts: path, col: 'gold2', w: 2, dash: [5, 6], at: 2 }, { t: 'mover', x: bx, y: by, r: 11, at: 2 },
            { t: 'text', x: 735, y: 200, s: '$r$: from the pier', col: 'gold', al: 'c', px: 21, at: 5 }, { t: 'text', x: 735, y: 236, s: '$x$: carried downstream', col: 'rose', al: 'c', px: 21, at: 5 },
            { t: 'line', x1: 560, y1: 320, x2: br, y2: 320, col: 'gold', w: 26, at: 2, dur: .2 }, { t: 'line', x1: br, y1: 320, x2: 910, y2: 320, col: 'rose', w: 26, at: 2, dur: .2 },
            { t: 'brace', x1: 560, y1: 366, x2: 910, y2: 366, at: 8 }, { t: 'text', x: 735, y: 394, s: 'always the same', col: 'lime', al: 'c', px: 22, at: 8 } ] },
        { k: 'eq', h: 'Two rates that cancel', lines: ['\\frac{dr}{dt} = -v + v\\cos\\phi', '\\frac{dx}{dt} = +v - v\\cos\\phi', 'r + x = \\text{constant} = w', '\\text{at the bank } r = x \\;\\Rightarrow\\; x = \\tfrac12w'], box: 3, note: '$\\phi$: the angle between the line to the pier and the bank. $w$: the width of the river.',
          n: "The engine shortens r at v, and the river stretches it at v cos phi. The river increases x at v, and the engine pulls it back at v cos phi. Equal and opposite! So r plus x never changes. It starts as the width, w. At the pier's bank, r and x are the same length, so each is half of w. Half a river's width, and we never found the path." },
        { k: 'q', q: 'The river is $80\\,\\text{m}$ wide. Now both the river and the boat go twice as fast. How far below the pier does the boat land?',
          qn: 'A river eighty metres wide. Now it and the boat both go twice as fast. How far below the pier does he land?',
          fig: [ { t: 'line', x1: 590, y1: 440, x2: 930, y2: 440, col: 'ink', w: 4 }, { t: 'line', x1: 590, y1: 160, x2: 930, y2: 160, col: 'ink', w: 4 }, ...[230, 300, 370].map(y => ({ t: 'flow', pts: [[590, y], [930, y]], speed: 70, n: 6, col: 'blue' })), { t: 'path', pts: path.map(([x, y]) => [f1(660 + (x - BX) * 280 / BW), f1(440 + (y - BY) * 280 / BW)]), col: 'gold2', w: 3, dash: [5, 6] }, { t: 'circle', x: 660, y: 440, r: 8, fill: 'lime', col: 'lime' }, { t: 'text', x: 660, y: 466, s: 'pier', al: 'c', px: 18, col: 'lime' }, { t: 'text', x: 800, y: 466, s: '?', al: 'c', px: 24, col: 'gold' }, { t: 'text', x: 618, y: 262, s: '$80\\,\\text{m}$', al: 'c', px: 19 } ],
          o: ['$20\\,\\text{m}$', '$40\\,\\text{m}$', '$80\\,\\text{m}$', '$160\\,\\text{m}$'], c: 1, a: '$40\\,\\text{m}$',
          w: ['$r + x = w$ has no speed in it, as long as the two speeds are equal', 'Half of $80\\,\\text{m}$ is $40\\,\\text{m}$. Only the time changes', 'If the answer depended on $v$, what else with units of time could cancel it? Nothing'],
          an: "Forty metres, half the width, as before. Going twice as fast only plays the film at double speed." } ] },

      { t: 'When the algebra sticks', sub: 'Repeat, test and write it up', s: [
        { k: 'draw', h: 'Guess, feed it back, repeat',
          n: "Sometimes the unknown sits on both sides and won't come out. A black plate in the sun loses heat to the air, and by radiation, with a T to the fourth. So write T as something that hardly changes when T does. Guess three hundred. Out comes three hundred and fifty six. Feed it back in: three fifty. And again. It sits still, and you're done.",
          items: [
            { t: 'text', x: 480, y: 140, s: '$T = 300 + \\dfrac{900}{10 + H(T)}$ where $H(T) = \\sigma(T+300)(T^2+300^2)$', al: 'c', px: 21, at: 1 },
            { t: 'graph', x: 150, y: 190, w: 440, h: 280, xr: [0, 5.5], yr: [290, 370], fns: [{ f: '350.4', col: 'lime', dash: [6, 6] }], xt: [[1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5']], yt: [[300, '300'], [350, '350']], at: 2 },
            { t: 'text', x: 600, y: 498, s: 'go', px: 18, al: 'r', at: 2 }, { t: 'text', x: 168, y: 190, s: '$T$ / K', px: 18, at: 2 },
            ...[[0, 300], [1, 355.8], [2, 349.8], [3, 350.5], [4, 350.4]].flatMap(([i, T], k, L) => { const X = i => f1(150 + 440 * (i + 1) / 5.5), Y = T => f1(470 - 280 * (T - 290) / 80), at = [3, 4, 5, 6, 6.5][k]; return [{ t: 'circle', x: X(i), y: Y(T), r: 8, fill: 'gold', col: 'gold', at }, ...(k ? [{ t: 'line', x1: X(i - 1), y1: Y(L[k - 1][1]), x2: X(i), y2: Y(T), col: 'gold', w: 2.4, at }] : []), { t: 'text', x: 760, y: 224 + 50 * k, s: k ? '$\\rightarrow\\;' + T.toFixed(1) + '$' : 'guess $300$', al: 'c', px: 23, col: k === 4 ? 'lime' : 'ink', at }]; }) ] },
        { k: 'tip', h: 'Round 2: name the move in words', p: '"By symmetry the four stay at the corners of a square." "This has the form $\\ddot x = -\\omega^2x$." "For a small turn, work in = work out." One sentence, then the algebra. Then test it: units, and one extreme case.',
          n: "In Round two, name the move in words, before the algebra. Then whoever marks it can follow you, even if a sign slips later. And test your answer. Do the units match? Push one letter to nought. Does it still make sense?" },
        { k: 'draw', h: 'A net with no edges',
          n: "One for the brave. Equal resistors, in a square net that goes on for ever. What's the resistance between neighbours? Use symmetry, twice. Push a current I in at A, and let it out at infinity. Four identical ways to go, so a quarter of I in each. Separately, pull I out at B. Again, a quarter in each. Now do both at once. Infinity cancels, and the resistor between them carries a half.",
          items: [
            ...net({ at: 1, dur: .5 }), { t: 'circle', x: 350, y: 240, r: 11, fill: 'gold', col: 'gold', at: 2 }, { t: 'text', x: 334, y: 219, s: 'A', al: 'r', px: 22, col: 'gold', at: 2 }, { t: 'circle', x: 440, y: 240, r: 11, fill: 'blue', col: 'blue', at: 2 }, { t: 'text', x: 456, y: 219, s: 'B', px: 22, col: 'blue', at: 2 },
            ...arms(350, 240, 90, true).map(([x1, y1, x2, y2]) => ({ t: 'arrow', x1, y1: y1 - (y1 === y2 ? 5 : 0), x2, y2: y2 - (y1 === y2 ? 5 : 0), col: 'gold', w: 4, at: 5 })), ...arms(440, 240, 90, false).map(([x1, y1, x2, y2]) => ({ t: 'arrow', x1, y1: y1 + (y1 === y2 ? 6 : 0), x2, y2: y2 + (y1 === y2 ? 6 : 0), col: 'blue', w: 4, at: 7 })),
            { t: 'text', x: 780, y: 180, s: 'in at A: $\\tfrac14I$ each', al: 'c', px: 22, col: 'gold', at: 5 }, { t: 'text', x: 780, y: 230, s: 'out at B: $\\tfrac14I$ each', al: 'c', px: 22, col: 'blue', at: 7 }, { t: 'text', x: 780, y: 300, s: 'in AB: $\\tfrac14I + \\tfrac14I = \\tfrac12I$', al: 'c', px: 22, at: 9 }, { t: 'text', x: 780, y: 380, s: '$R_{AB} = \\tfrac12R$', al: 'c', px: 32, col: 'lime', at: 9.5 } ] },
        { k: 'tip', oly: true, h: 'Any endless net', p: 'If $n$ equal resistors meet at every junction, and all are placed alike, each carries $\\dfrac In$ in each half of the argument. So $R_{AB} = \\dfrac{2R}{n}$: triangles ($n = 6$) give $\\tfrac13R$, honeycomb ($n = 3$) gives $\\tfrac23R$.',
          n: "So the answer is half of R. The same words do any endless net. If n resistors meet at every junction, it's two R over n." },
        { k: 'xq', ctx: 'A tank with straight sides has cross-section $A = 0.50\\,\\text{m}^2$ and is filled to $H = 1.2\\,\\text{m}$. A hole in its base lets out a jet of area $a = 1.0\\times10^{-4}\\,\\text{m}^2$ at speed $\\sqrt{2gh}$, when the depth is $h$. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: "In the style of Round two. A straight sided tank is filled to one point two metres. A small hole in its base lets out a thin jet, at the square root of two g h.",
          fig: [ { t: 'path', pts: [[640, 408], [640, 522], [860, 522], [860, 408]], col: 'ink', w: 4, at: 0 }, ...water(647, 853, 517, '98*(1-(t-13*floor(t/13))/14)^2', { at: 0, w: 7, dur: .1 }, 18), { t: 'flow', pts: [[864, 516], [885, 519], [897, 536]], speed: 70, n: 3, col: 'blue', at: 0 } ],
          parts: [
            { q: 'Show that $\\sqrt h$ falls at a steady rate.', qn: 'First, show that root h falls at a steady rate.', m: 4,
              a: ['M1 Volume leaving per second $=$ volume lost: $A\\,\\dfrac{dh}{dt} = -a\\sqrt{2gh}$', 'M1 $\\dfrac{d\\sqrt h}{dt} = \\dfrac{1}{2\\sqrt h}\\dfrac{dh}{dt}$', 'A1 $= -\\dfrac aA\\sqrt{\\dfrac g2}$', 'B1 No $h$ is left in it, so the rate is constant'],
              an: "What leaves through the hole is what the tank loses. That gives d h by d t. The rate of change of root h is that, over two root h. The root h cancels, and what's left is constant. Say so: that's the last mark." },
            { q: 'Find the time to empty the tank.', qn: 'Next, find the time to empty it.', m: 3, a: ['M1 $t = \\sqrt H\\div\\dfrac aA\\sqrt{\\dfrac g2}$', 'A1 $= \\dfrac Aa\\sqrt{\\dfrac{2H}{g}}$', 'A1 $= 2470\\,\\text{s}$, about $41$ minutes'],
              an: 'Root H, divided by that steady rate. It comes to two thousand four hundred and seventy seconds, about forty one minutes.' },
            { q: 'A tap now pours in $3.0\\times10^{-4}\\,\\text{m}^3\\,\\text{s}^{-1}$. At what depth does the water settle?', qn: 'Last, a tap pours in three tenths of a litre every second. At what depth does the water settle?', m: 3,
              a: ['M1 At the target the rate is zero: $q = a\\sqrt{2gh}$', 'M1 $h = \\dfrac{q^2}{2ga^2}$', 'A1 $h = 0.46\\,\\text{m}$'], w: 'Starting from a full tank or an empty one, it ends at the same depth.',
              an: "It settles when the rate is nought, so inflow equals outflow. That gives nought point four six metres, whether the tank began full or empty." } ] },
        { k: 'sum', p: ['Symmetry: what can be swapped? Then what must be equal?', 'Slices: everything the same on each piece, then add', 'Gap shrinking: read the target and $\\tau$', '$\\ddot x = -\\omega^2x$: mind the sign, quote the period', 'Nudge it: work in = work out', 'Two rates that cancel give a constant. Stuck? Repeat'],
          n: "One sentence for the beetles. They're always a square, so the one in front never runs away, and each walks one side. When a question looks impossible, run down this list before you touch the algebra." } ] },
    ],
  });
})();
