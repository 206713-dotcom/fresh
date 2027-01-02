// OFM topic 12, heat transfer: one lesson for the whole topic (FORMAT.md section 7).
// Colours: hot and heat flow rose, cold blue, temperature graphs gold, areas and resistances violet, unlagged lime.
(function () {
  const ROSE = 'rgba(232,140,130,.28)', GOLD = 'rgba(232,189,98,.28)', BLUE = 'rgba(120,180,240,.3)', VIO = 'rgba(178,150,230,.25)';
  const ramp = (t0, d) => `((abs(t-${t0})-abs(t-${t0 + d})+${d})/${2 * d})`;
  const T = (x, y, s, col, at, more) => Object.assign({ t: 'text', x, y, s, col, at }, more);
  const flame = (x, y, s, at, more) => Object.assign({ t: 'art', x, y, s: `${s}*(1+0.07*sin(8*t))`, paths: [
    { d: 'M0 0C-26 -4 -30 -30 -14 -46C-12 -36 -6 -34 -4 -40C-4 -58 2 -68 8 -76C8 -58 28 -44 26 -22C25 -8 14 0 0 0Z', fill: '#e07a4a', col: '#e07a4a' },
    { d: 'M0 -3C-13 -5 -14 -20 -4 -30C0 -24 4 -28 5 -38C14 -28 16 -6 0 -3Z', fill: '#f6d27a', col: '#f6d27a' }], dur: .3, at }, more);
  const curve = (f, a, b, X, Y, n = 60) => Array.from({ length: n + 1 }, (_, i) => { const v = a + (b - a) * i / n; return [X(v), Y(f(v))]; });
  // axes of a graph, with numbered ticks: [[value, 'label'], …]
  const axes = (x, y, w, h, xr, yr, at, xt = [], yt = []) => [{ t: 'arrow', x1: x, y1: y + h, x2: x + w + 14, y2: y + h, col: 'axis', w: 2, at, dur: .6 }, { t: 'arrow', x1: x, y1: y + h, x2: x, y2: y - 14, col: 'axis', w: 2, at, dur: .6 },
    ...xt.flatMap(([v, l]) => { const X = x + v / xr * w; return [{ t: 'line', x1: X, y1: y + h - 4, x2: X, y2: y + h + 4, col: 'axis', w: 1.6, at }, { t: 'text', x: X, y: y + h + 18, s: l, col: 'dim', px: 17, al: 'c', at }]; }),
    ...yt.flatMap(([v, l]) => { const Y = y + h - v / yr * h; return [{ t: 'line', x1: x - 4, y1: Y, x2: x + 4, y2: Y, col: 'axis', w: 1.6, at }, { t: 'text', x: x - 10, y: Y, s: l, col: 'dim', px: 17, al: 'r', at }]; })];

  // ice on two boards
  const ice = (x, s, at, until) => ({ t: 'art', x, y: 338, s, dur: .2, at, until, paths: [{ d: 'M-62 0V-112L-40 -134H84V-22L62 0Z', fill: 'rgba(160,210,250,.35)', col: 'blue' }, { d: 'M-62 -112H62V0M62 -112L84 -134', col: 'blue', w: 2 }] });
  const pool = (x, s, at) => ({ t: 'art', x, y: 340, s, dur: .2, at, paths: [{ d: 'M-130 0C-120 -14 120 -14 130 0Z', fill: 'rgba(140,200,255,.55)', col: 'blue' }] });
  // a bar of atoms, hot at the left: how far each shakes grows as the heat arrives
  const atoms = []; for (let c = 0; c < 15; c++) for (let r = 0; r < 3; r++) {
    const X = 150 + c * 47, Y = 190 + r * 46, A = (12 * (1 - c / 15) + 1.5).toFixed(1), ph = (c * 1.9 + r * 2.7).toFixed(1), g = `(1+${A}*${ramp(c * .34, 1.2)})`, col = c < 4 ? 'rose' : c < 9 ? 'gold' : 'blue';
    atoms.push({ t: 'mover', x: `${X}+1.2*sin(11*t+${ph})`, y: `${Y}+1.2*cos(9*t+${ph})`, r: 8, col: 'blue', at: 0, until: 1 }, { t: 'mover', x: `${X}+${g}*sin(11*t+${ph})`, y: `${Y}+${g}*cos(9*t+${ph})`, r: 8, col, at: 1 });
  }
  // the bar's temperature, wrapped and bare (80 degrees of excess, 2.5 decay lengths)
  const bX = x => 130 + 640 * x, bY = q => 460 - 2.1 * q, bare = x => 20 + 80 * Math.sinh(2.5 * (1 - x)) / Math.sinh(2.5);
  // the cooling tea: excess 80, halving every 10 minutes
  const tX = m => 120 + 13 * m, tY = q => 460 - 3.1 * q, tea = m => 20 + 80 * Math.pow(.5, m / 10);
  // black-body spectra against wavelength in micrometres, as a fraction of the 6000 K peak
  const planck = (l, K) => 1 / (Math.pow(l, 5) * (Math.exp(14388 / (l * K)) - 1)), top = planck(.4829, 6000), pX = l => 110 + 205 * l, pY = v => 470 - 300 * v, spec = K => curve(l => planck(l, K) / top, .12, 2.6, pX, pY, 120);
  const TK = '(5-cos(0.9*t))';
  // the pond
  const iceY = '(200+40*sqrt(t))';

  BVL.add('ofm-t12', {
    title: 'Heat transfer',
    intro: 'Why steel feels colder than wood at the same temperature: conduction and thermal resistance, convection and cooling, radiation and the fourth power, the temperature of a planet, and how fast a pond freezes.',
    chapters: [
      { t: 'The cold board melts the ice', sub: 'Your hand is not a thermometer', s: [
        { k: 'draw', h: 'Wood and steel, same temperature',
          n: 'Here are two boards, one wood, one steel. They\'ve sat in the same room all night, so both are at twenty degrees. Touch them, and the steel feels colder. Now put an ice cube on each. Which melts first? The one on the steel, the board that felt cold. Your hand doesn\'t feel temperature. It feels how fast heat is leaving it, and that rate is what this lesson is about.',
          items: [
            { t: 'rect', x: 90, y: 340, w: 320, h: 64, col: 'gold', fill: '#6d4f2a', at: 0 }, { t: 'rect', x: 550, y: 340, w: 320, h: 64, col: 'ink', fill: '#66757c', at: 0.5 },
            T(108, 372, 'wood', 'ink', 0, { px: 22 }), T(568, 372, 'steel', 'ink', 0.5, { px: 22 }),
            T(250, 430, '$20\\,{}^\\circ\\text{C}$', 'gold', 1, { al: 'c' }), T(710, 430, '$20\\,{}^\\circ\\text{C}$', 'gold', 1, { al: 'c' }),
            T(710, 300, 'feels colder', 'blue', 2, { al: 'c', until: 3, px: 22 }), T(480, 220, 'which first?', 'gold', 4, { al: 'c', px: 24, until: 5 }),
            ice(250, '1', 3, 5), ice(710, '1', 3, 5),
            pool(250, `0.1+0.35*${ramp(.5, 9)}`, 5), pool(710, `0.1+1*${ramp(.5, 7)}`, 5), ice(250, `1-0.1*${ramp(.5, 9)}`, 5), ice(710, `1-0.72*${ramp(.5, 9)}`, 5),
            { t: 'arrow', x1: 250, y1: 400, x2: 250, y2: 322, col: 'rose', w: 2, at: 5 }, ...[650, 680, 710, 740, 770].map(x => ({ t: 'arrow', x1: x, y1: 400, x2: x, y2: 318, col: 'rose', w: 4, at: 5 })),
            T(480, 488, 'you feel the rate of heat flow, not the temperature', 'rose', 7, { al: 'c', px: 22 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Work out the heat through a bar or a wall', 'Treat layers like resistors', 'Predict how something cools', 'Use $T^4$, and find the temperature of a planet', 'Work out how long a pond takes to freeze'],
          n: 'Heat has three ways to travel. By the end you can put a number on each one, and use them on a wall, a mug of tea, a planet and a freezing pond.' },
      ] },

      { t: 'Conduction', sub: 'Passed along, hand to hand', s: [
        { k: 'draw', h: 'Inside a metal bar',
          n: 'Heat one end of a metal bar. The atoms there shake harder and jostle their neighbours, and so the shaking is passed along. No atom actually travels. A metal also has free electrons, racing about and carrying energy much further between collisions. That\'s why metals conduct heat so well, and electricity too. Still air is about the worst: copper is some fifteen thousand times better. So jumpers, foam and double glazing are all ways of trapping air.',
          items: [
            { t: 'rect', x: 118, y: 158, w: 722, h: 156, col: 'ink', lw: 3, at: 0 }, ...atoms, flame(75, 290, 1.15, 0.3),
            { t: 'arrow', x1: 300, y1: 345, x2: 650, y2: 345, col: 'rose', w: 5, at: 1.5 }, T(475, 372, 'energy moves along, atoms stay', 'rose', 2, { al: 'c' }),
            { t: 'flow', pts: [[125, 213], [833, 213]], n: 9, r: 4, speed: 210, col: 'ink', at: 3 }, { t: 'flow', pts: [[833, 259], [125, 259]], n: 9, r: 4, speed: 210, col: 'ink', at: 3 },
            T(835, 336, 'free electrons', 'ink', 3, { al: 'r', px: 18 }),
            T(480, 425, '$k$ in $\\text{W m}^{-1}\\text{K}^{-1}$', 'dim', 4, { al: 'c', px: 18 }),
            ...[['copper', '390'], ['steel', '50'], ['glass', '0.8'], ['wood', '0.15'], ['still air', '0.025']].flatMap(([a, b], i) => [T(160 + 160 * i, 460, a, i ? 'dim' : 'gold', i === 4 ? 5 : 4 + i * .1, { al: 'c', px: 18 }), T(160 + 160 * i, 492, '$' + b + '$', 'gold', i === 4 ? 5 : 4 + i * .1, { al: 'c', px: 22 })]) ] },
        { k: 'draw', h: 'How fast does heat cross a slab?',
          n: 'Three things set the rate. A bigger area lets more through. A thicker slab slows it down. And a bigger temperature difference drives it harder. Multiply by k, which belongs to the material, and you have the heat current P: k A delta T over L, in watts. Delta T over L is the temperature gradient. Write it for a thin slice and you get Fourier\'s law, where the minus sign just says that heat runs downhill.',
          items: [
            { t: 'path', pts: [[120, 200], [200, 140], [200, 360], [120, 420]], close: true, fill: ROSE, col: 'rose', at: 0 }, { t: 'path', pts: [[340, 200], [420, 140], [420, 360], [340, 420]], close: true, fill: BLUE, col: 'blue', at: 0 },
            ...[[120, 200], [200, 140], [200, 360], [120, 420]].map(([x, y]) => ({ t: 'line', x1: x, y1: y, x2: x + 220, y2: y, col: 'ink', w: 2, at: 0 })),
            ...[230, 280, 330].map(y => ({ t: 'flow', pts: [[165, y], [385, y]], n: 4, r: 5, speed: 70, col: 'rose', at: 0.3 })),
            T(108, 300, '$A$', 'rose', 1, { al: 'r', px: 26 }), { t: 'brace', x1: 120, y1: 445, x2: 340, y2: 445, at: 2 }, T(230, 470, '$L$', 'ink', 2, { al: 'c', px: 26 }),
            T(160, 118, 'hot', 'rose', 3, { al: 'c' }), T(385, 118, 'cold', 'blue', 3, { al: 'c' }), T(272, 118, '$\\Delta T$', 'gold', 3, { al: 'c', px: 24 }),
            T(540, 200, '$P = \\dfrac{kA\\,\\Delta T}{L}$', 'gold', 4, { px: 32 }), T(540, 275, 'heat current, in watts', 'dim', 4.5, { px: 18 }),
            T(540, 335, '$\\dfrac{\\Delta T}{L}$: temperature gradient', 'ink', 5), T(540, 430, '$\\dfrac{dQ}{dt} = -kA\\,\\dfrac{dT}{dx}$', 'rose', 6, { px: 28 }) ] },
        { k: 'q', q: 'A bar carries heat current $P$ between two fixed temperatures. It is replaced by a bar of the same metal, twice as long and with twice the diameter. The heat current becomes', qn: 'A bar carries a heat current P between two fixed temperatures. Swap it for a bar of the same metal with twice the length and twice the diameter. What\'s the heat current now?',
          o: ['$\\tfrac12P$', '$P$', '$2P$', '$4P$'], c: 2, a: '$P \\propto \\dfrac{A}{L}$: $\\dfrac{4}{2} = 2$ times',
          w: ['Double the diameter: four times the area', 'Double the length: half the rate', '$P$ doubles the area only once; $4P$ forgets the length'],
          an: 'Two P. Twice the diameter is four times the area, and twice the length halves it. If you said no change, you doubled the area instead of squaring. Four P forgets the length.' },
        { k: 'draw', h: 'Wrapped bar, bare bar',
          n: 'Hold one end of a bar at a hundred degrees and the other at twenty, and wrap it so nothing leaks. Once it has settled, the same heat crosses every section, so the gradient is the same everywhere: a straight line. Now strip off the wrapping. Heat leaks from the sides, so less and less is carried along. Less heat means a gentler slope. So the curve is steepest at the hot end, and sags below the line.',
          items: [
            { t: 'rect', x: 130, y: 128, w: 640, h: 34, col: 'ink', fill: '#8a5a3a', lw: 2, at: 0 }, { t: 'rect', x: 130, y: 104, w: 640, h: 24, col: 'dim', fill: 'rgba(200,200,180,.25)', lw: 1.6, at: 0.5, until: 2 }, { t: 'rect', x: 130, y: 162, w: 640, h: 24, col: 'dim', fill: 'rgba(200,200,180,.25)', lw: 1.6, at: 0.5, until: 2 },
            T(118, 145, '$100\\,{}^\\circ\\text{C}$', 'rose', 0, { al: 'r', px: 18 }), T(784, 145, '$20\\,{}^\\circ\\text{C}$', 'blue', 0, { px: 18 }),
            { t: 'flow', pts: [[136, 145], [764, 145]], n: 14, r: 4.5, speed: 60, col: 'rose', at: 1, until: 2 },
            ...axes(130, 225, 640, 235, 1, 111.9, 0.6, [], [[20, '20'], [100, '100']]), T(146, 214, '$T\\,/\\,{}^\\circ\\text{C}$', 'dim', 0.6, { px: 17 }), T(770, 486, 'distance along the bar', 'dim', 0.6, { px: 17, al: 'r' }),
            { t: 'path', pts: [[bX(0), bY(100)], [bX(1), bY(20)]], col: 'gold', w: 3.4, at: 1, dur: 2 }, T(480, 300, 'wrapped: straight', 'gold', 1.6),
            ...[[205, 34], [290, 27], [390, 21], [490, 16], [590, 12], [690, 9]].flatMap(([x, l]) => [{ t: 'arrow', x1: x, y1: 164, x2: x, y2: 166 + l, col: 'rose', w: 2.4, hs: 8, at: 3 }]),
            { t: 'flow', pts: [[136, 145], [330, 145]], n: 5, r: 4.5, speed: 60, col: 'rose', at: 3 }, { t: 'flow', pts: [[330, 145], [550, 145]], n: 3, r: 4.5, speed: 60, col: 'rose', at: 3 }, { t: 'flow', pts: [[550, 145], [764, 145]], n: 1, r: 4.5, speed: 60, col: 'rose', at: 3 },
            { t: 'path', pts: curve(bare, 0, 1, bX, bY), col: 'lime', w: 3.4, at: 4, dur: 2.5 }, T(250, 420, 'bare: steepest at the hot end', 'lime', 5) ] },
        { k: 'tip', h: 'The sentence that earns the marks', p: 'Lagged: “In the steady state no heat is lost from the sides, so the rate of flow is the same at every section, so the gradient is constant.” Unlagged: say where the heat goes, then that the rate falls along the bar.',
          n: 'For the exam, don\'t just draw the line. Say why: steady state, no heat lost from the sides, so the same rate of flow at every section, so a constant gradient. Each link in that chain is worth something.' },
      ] },

      { t: 'Walls are resistors', sub: 'Ohm’s law for heat', s: [
        { k: 'draw', h: 'Two layers, one heat current',
          n: 'A real wall has layers. This one has foam on the inside and brick outside. Once it\'s steady, the same heat goes through both, or it would pile up at the join. That\'s just like one current through two resistors in a row. So give each layer a thermal resistance, L over k A. Then delta T equals P times R, which is Ohm\'s law with temperature for voltage. And the layer with the big resistance takes the big drop: nearly all of it is in the foam.',
          items: [
            { t: 'rect', x: 250, y: 125, w: 150, h: 270, col: 'gold', fill: 'rgba(235,225,180,.18)', at: 1 }, { t: 'rect', x: 400, y: 125, w: 300, h: 270, col: 'rose', fill: 'rgba(170,80,60,.28)', at: 1.3 },
            T(325, 375, 'foam', 'gold', 1, { al: 'c' }), T(550, 145, 'brick', 'rose', 1.3, { al: 'c' }), T(160, 145, 'warm room', 'rose', 1, { al: 'c' }), T(800, 360, 'cold street', 'blue', 1.3, { al: 'c' }),
            { t: 'flow', pts: [[100, 255], [860, 255]], n: 16, r: 5, speed: 60, col: 'rose', at: 2 }, T(870, 228, '$P$', 'rose', 2, { px: 24, al: 'c' }),
            { t: 'circuit', parts: [{ t: 'wire', a: [170, 455], b: [285, 455] }, { t: 'res', a: [285, 455], b: [365, 455] }, { t: 'wire', a: [365, 455], b: [510, 455] }, { t: 'res', a: [510, 455], b: [590, 455] }, { t: 'wire', a: [590, 455], b: [740, 455] }], col: 'violet', at: 3 },
            T(325, 490, '$R_1$ big', 'violet', 4, { al: 'c' }), T(550, 490, '$R_2$ small', 'violet', 4, { al: 'c' }),
            T(790, 444, '$R = \\dfrac{L}{kA}$', 'violet', 4, { px: 24 }), T(790, 512, '$\\Delta T = PR$', 'gold', 5, { px: 22 }),
            { t: 'path', pts: [[100, 175], [250, 175], [400, 325], [700, 345], [860, 345]], col: 'gold2', w: 4, at: 6, dur: 2 }, T(415, 300, 'temperature', 'gold2', 6, { px: 18 }) ] },
        { k: 'calc', h: 'Where does the wall freeze?', q: 'A $15\\,\\text{m}^2$ wall is $6.0\\,\\text{cm}$ of foam ($k = 0.030$) inside $12\\,\\text{cm}$ of brick ($k = 0.60$, both in $\\text{W m}^{-1}\\text{K}^{-1}$). The inner face is at $20\\,{}^\\circ\\text{C}$, the outer at $-2\\,{}^\\circ\\text{C}$. Find the heat current and the temperature where they join.', qn: 'A wall of fifteen square metres is six centimetres of foam inside twelve of brick. The conductivities are on the board. The inner face is at twenty degrees, the outer at minus two. Find the heat current, and the temperature where they join.',
          fig: [
            { t: 'rect', x: 640, y: 150, w: 80, h: 240, col: 'gold', fill: 'rgba(235,225,180,.18)' }, { t: 'rect', x: 720, y: 150, w: 160, h: 240, col: 'rose', fill: 'rgba(170,80,60,.28)' },
            { t: 'text', x: 680, y: 410, s: 'foam', col: 'gold', al: 'c' }, { t: 'text', x: 800, y: 410, s: 'brick', col: 'rose', al: 'c' }, { t: 'text', x: 628, y: 170, s: '$20\\,{}^\\circ\\text{C}$', al: 'r', px: 18 }, { t: 'text', x: 872, y: 374, s: '$-2\\,{}^\\circ\\text{C}$', px: 18, al: 'r' },
            { t: 'flow', pts: [[600, 270], [930, 270]], n: 8, r: 4.5, speed: 50, col: 'rose', step: 1 }, { t: 'path', pts: [[640, 170], [720, 332], [880, 348]], col: 'gold2', w: 3.6, step: 2 }, { t: 'text', x: 732, y: 312, s: '$0\\,{}^\\circ\\text{C}$', col: 'gold2', px: 18, step: 2 } ],
          steps: [
            { s: '$R_{\\text{foam}} = \\dfrac{0.060}{(0.030)(15)} = 0.133$, $R_{\\text{brick}} = \\dfrac{0.12}{(0.60)(15)} = 0.0133\\,\\text{K W}^{-1}$', why: '$R = L/(kA)$, lengths in metres', n: 'First the resistances, L over k A. The foam comes to ten times the brick, though it is half as thick.' },
            { s: '$P = \\dfrac{\\Delta T}{R_1 + R_2} = \\dfrac{22}{0.1467} = 150\\,\\text{W}$', why: 'in series, resistances add', n: 'In series they add. Twenty two degrees across the total gives a hundred and fifty watts.' },
            { s: '$T_{\\text{join}} = 20 - (150)(0.133) = 0\\,{}^\\circ\\text{C}$', why: 'the foam takes $20$ of the $22$ degrees', n: 'The foam alone drops a hundred and fifty times nought point one three three: twenty degrees. So the join sits at zero, and all the brick is below freezing. With foam on the outside, the brick would stay warm.' } ] },
        { k: 'q', q: 'Two identical slabs carry heat between two reservoirs, one behind the other. They are then put side by side between the same reservoirs. The rate of heat flow is multiplied by', qn: 'Two identical slabs carry heat between two reservoirs, one behind the other. Now put them side by side instead. What happens to the rate of heat flow?',
          o: ['$\\tfrac14$', '$1$', '$2$', '$4$'], c: 3, a: 'Series $2R$, parallel $\\tfrac12R$: the rate is $4$ times as big',
          w: ['$P = \\Delta T/R$, and $2R \\div \\tfrac12R = 4$', '$2$ counts the double area, or the half thickness, but not both'],
          an: 'Four times. In series the resistance is two R, in parallel it is half of R. Twice as much area, and each path is half as long. Two counts only one of those.' },
      ] },

      { t: 'Moving air and cooling tea', sub: 'Convection and Newton’s law', s: [
        { k: 'draw', h: 'Convection carries the heat itself',
          n: 'Still air hardly conducts, but let it move and it carries heat very well. Next to this heater the air warms, expands, and becomes lighter than the air around it, so it is pushed up. Cooler air slides in underneath, and you get a loop. That\'s convection, driven by buoyancy. A fan or a breeze does it faster, because it keeps sweeping the warmed layer away from the surface.',
          items: [
            { t: 'rect', x: 120, y: 120, w: 720, h: 370, col: 'ink', lw: 3, at: 0 },
            ...[0, 1, 2, 3].map(i => ({ t: 'rect', x: 150 + i * 20, y: 370, w: 14, h: 108, col: 'rose', fill: ROSE, lw: 2, at: 1 })),
            { t: 'flow', pts: [[186, 352], [192, 220], [215, 172], [270, 155], [480, 150], [690, 155], [745, 170]], n: 13, r: 6, speed: 85, col: 'rose', at: 1.5 }, T(214, 290, 'warm air: less dense, rises', 'rose', 1.5),
            { t: 'flow', pts: [[745, 170], [782, 210], [790, 320], [780, 415], [740, 452], [500, 460], [252, 455]], n: 13, r: 6, speed: 85, col: 'blue', at: 2 }, T(764, 330, 'cool air sinks', 'blue', 2, { al: 'r' }),
            T(480, 236, '$P = hA\\,\\Delta T$', 'gold', 3, { al: 'c', px: 28 }), T(480, 388, '$h$: bigger with a fan or a breeze', 'gold', 4, { al: 'c' }) ] },
        { k: 'draw', h: 'Newton’s law of cooling',
          n: 'Now a mug of tea in a room at twenty degrees. Newton\'s law of cooling says it loses heat in proportion to its excess, how far it is above the room. So hot tea falls fast, and warm tea slowly. Say the excess halves in ten minutes, from eighty to forty. The next ten take it to twenty, and the next to ten. Equal times, equal factors: that\'s an exponential. It never quite gets to room temperature, which matches my experience of tea.',
          items: [
            ...axes(120, 110, 520, 350, 40, 112.9, 0, [[10, '10'], [20, '20'], [30, '30']], [[20, '20'], [100, '100']]), T(136, 104, '$T\\,/\\,{}^\\circ\\text{C}$', 'dim', 0, { px: 17 }), T(640, 492, 'time / min', 'dim', 0, { px: 17, al: 'r' }),
            { t: 'line', x1: 120, y1: tY(20), x2: 640, y2: tY(20), col: 'blue', w: 2, dash: [7, 6], at: 0.5 }, T(560, tY(20) + 20, 'room', 'blue', 0.5, { px: 18, al: 'c' }),
            { t: 'arrow', x1: 140, y1: tY(20), x2: 140, y2: tY(95), col: 'rose', w: 2.2, at: 1 }, { t: 'path', pts: curve(tea, 0, 40, tX, tY), col: 'gold', w: 3.6, at: 2, dur: 4 },
            { t: 'mover', x: `120+13*(40*${ramp(.2, 12)})`, y: `460-3.1*(20+80*0.5^(4*${ramp(.2, 12)}))`, r: 9, at: 2 },
            ...[[10, 40, 3], [20, 20, 4], [30, 10, 4.5]].flatMap(([m, e, k]) => [{ t: 'line', x1: tX(m), y1: tY(20), x2: tX(m), y2: tY(20 + e), col: 'rose', w: 3, at: k }, T(tX(m) + 10, tY(20 + e) - 14, `$${e}$`, 'rose', k)]), T(154, tY(58), '$80$', 'rose', 1),
            T(680, 190, 'excess $\\theta = T - T_s$', 'rose', 1), T(680, 245, '$\\dfrac{d\\theta}{dt} = -K\\theta$', 'ink', 2, { px: 24 }), T(680, 325, '$\\theta = \\theta_0\\,e^{-Kt}$', 'gold', 5, { px: 28 }), T(680, 385, 'same factor in', 'dim', 5, { px: 18 }), T(680, 412, 'every equal time', 'dim', 5, { px: 18 }) ] },
        { k: 'calc', h: 'The next twenty degrees', q: 'In a room at $20\\,{}^\\circ\\text{C}$, a drink cools from $100\\,{}^\\circ\\text{C}$ to $80\\,{}^\\circ\\text{C}$ in $6.0$ minutes. How long does it take to go from $80\\,{}^\\circ\\text{C}$ to $60\\,{}^\\circ\\text{C}$?', qn: 'In a room at twenty degrees, a drink cools from a hundred to eighty degrees in six minutes. How long does it take to go from eighty to sixty?',
          steps: [
            { s: 'Excess: $80 \\to 60$, then $60 \\to 40$', why: 'subtract the room first', n: 'Work with the excess, so take off the room. Eighty falls to sixty, and then sixty to forty.' },
            { s: '$e^{-6K} = \\dfrac{60}{80} \\;\\Rightarrow\\; K = \\dfrac{\\ln(4/3)}{6.0} = 0.0479\\,\\text{min}^{-1}$', why: 'the first stage gives $K$', n: 'The first stage is a factor of three quarters in six minutes, which gives K.' },
            { s: '$t = \\dfrac{\\ln(60/40)}{K} = \\dfrac{0.405}{0.0479} = 8.5\\,\\text{min}$', why: 'a smaller excess, so the same $20$ degrees takes longer', n: 'The second stage is a factor of two thirds, so it takes eight and a half minutes. The same twenty degrees, but longer, because the tea has less far to fall.' } ] },
        { k: 'q', q: 'You want your coffee as hot as possible in ten minutes, and you take cold milk. When should you add it?', qn: 'You want your coffee as hot as possible in ten minutes, and you take cold milk. When should you put it in?',
          o: ['Now', 'Just before drinking', 'It makes no difference'], c: 0, a: 'Now',
          w: ['Milk lowers the excess, so heat leaves more slowly for the whole ten minutes', 'Both cups end with the same coffee and milk: the one that lost less heat is hotter', 'Waiting keeps it hot now, and that is exactly when it loses most'],
          an: 'Now. The milk brings the excess down, so heat leaves more slowly for the whole ten minutes. Both cups end up with the same things in them, so the one that lost less heat is hotter. Waiting keeps it hot, and hot things lose heat fastest.' },
      ] },

      { t: 'Radiation', sub: 'Nothing in between, and a fourth power', s: [
        { k: 'draw', h: 'What a hot body glows with',
          n: 'The third way needs nothing in between. Everything glows, and this is how a black body at four thousand kelvin spreads its light over the wavelengths. Heat it to five thousand, then six. Two things happen. The peak slides to shorter wavelengths: lambda max times T is always the same number. And the area shoots up, because the power goes as T to the fourth. Double the temperature, and you get sixteen times the power.',
          items: [
            { t: 'rect', x: pX(.4), y: 130, w: 205 * .3, h: 340, col: 'rgba(0,0,0,0)', fill: 'rgba(240,230,150,.12)', at: 1 }, T(pX(.55), 118, 'visible', 'dim', 1, { al: 'c', px: 17 }),
            ...axes(110, 150, 533, 320, 2.6, 1.0667, 0.6, [[1, '1'], [2, '2']]), T(96, 142, 'power', 'dim', 0.6, { px: 17, al: 'r' }), T(645, 505, 'wavelength / $\\mu\\text{m}$', 'dim', 0.6, { px: 17, al: 'r' }),
            { t: 'path', pts: spec(4000), col: 'rose', w: 3.4, at: 1, dur: 1.6 }, T(440, 264, '$4000\\,\\text{K}$', 'rose', 1.5, { px: 18 }),
            { t: 'path', pts: spec(5000), col: 'gold', w: 3.4, at: 2, dur: 1.2 }, T(440, 232, '$5000\\,\\text{K}$', 'gold', 2, { px: 18 }),
            { t: 'path', pts: spec(6000), col: 'blue', w: 3.4, at: 2.5, dur: 1.2 }, T(440, 200, '$6000\\,\\text{K}$', 'blue', 2.5, { px: 18 }),
            { t: 'mover', x: `110+205*2.898/${TK}`, y: `470-300*(${TK}/6)^5`, r: 9, col: 'ink', at: 4 },
            T(600, 190, '$\\lambda_{\\max}T = 2.90\\times10^{-3}\\,\\text{m K}$', 'ink', 4), T(600, 222, 'Wien', 'dim', 4, { px: 18 }), T(600, 290, '$P = e\\sigma AT^4$', 'gold', 5, { px: 28 }), T(600, 328, 'Stefan–Boltzmann', 'dim', 5, { px: 18 }), T(600, 385, '$2^4 = 16$', 'rose', 6, { px: 24 }) ] },
        { k: 'draw', h: 'You glow, and so do the walls',
          n: 'You glow too, in the infrared. With your skin at thirty four degrees, you give out nearly nine hundred watts. Luckily the walls glow back, and hand you seven hundred and fifty. The difference, about a hundred and thirty watts, is what you really lose. So the net power is e sigma A, times T to the fourth minus T nought to the fourth. And every temperature is in kelvin.',
          items: [
            { t: 'rect', x: 90, y: 115, w: 460, h: 390, col: 'blue', lw: 5, at: 0 }, { t: 'person', x: 320, y: 270, s: 1.9, col: 'gold', at: 0 }, T(320, 418, 'skin $307\\,\\text{K}$', 'gold', 1, { al: 'c', px: 18 }), T(320, 482, 'walls $295\\,\\text{K}$', 'blue', 2, { al: 'c', px: 18 }),
            ...[[390, 210, 535, 140], [395, 300, 535, 300], [250, 210, 105, 140], [245, 300, 105, 300]].map(([a, b, c, d]) => ({ t: 'flow', pts: [[a, b], [c, d]], n: 7, r: 5, speed: 75, col: 'rose', at: 1 })),
            ...[[535, 190, 395, 250], [535, 360, 395, 345], [105, 190, 245, 250], [105, 360, 245, 345]].map(([a, b, c, d]) => ({ t: 'flow', pts: [[a, b], [c, d]], n: 6, r: 5, speed: 75, col: 'blue', at: 2 })),
            T(620, 160, 'out: $880\\,\\text{W}$', 'rose', 1, { px: 24 }), T(620, 210, 'in: $750\\,\\text{W}$', 'blue', 2, { px: 24 }), { t: 'line', x1: 620, y1: 238, x2: 790, y2: 238, col: 'dim', w: 2, at: 3 }, T(620, 266, 'net: $130\\,\\text{W}$', 'gold', 3, { px: 24 }),
            T(590, 360, '$P_{\\text{net}} = e\\sigma A\\,(T^4 - T_0^4)$', 'gold', 4, { px: 25 }), T(590, 415, 'kelvin, always', 'rose', 5, { px: 22 }), T(590, 465, '$\\sigma = 5.67\\times10^{-8}\\,\\text{W m}^{-2}\\text{K}^{-4}$', 'dim', 4.4, { px: 17 }) ] },
        { k: 'tip', warn: true, h: 'The power goes on first', wrong: 'Subtract, then take the fourth power: $(T - T_0)^4$', p: 'Each temperature is raised to the fourth power, then you subtract. For the person, $307^4 - 295^4 = 1.3\\times10^9$, while $(307 - 295)^4$ is only $2.1\\times10^4$.', strikeAt: 1,
          n: 'The usual slip: subtracting first. T minus T nought, all to the fourth, isn\'t the same thing at all. For our person it comes out sixty thousand times too small. Fourth powers first, then subtract.' },
        { k: 'q', q: 'A black ball is at $600\\,\\text{K}$. In a room at $300\\,\\text{K}$ its net loss is what fraction of its loss in deep space?', qn: 'A black ball is at six hundred kelvin. In a room at three hundred kelvin, its net loss is what fraction of its loss in deep space?',
          o: ['$\\tfrac1{16}$', '$\\tfrac12$', '$\\tfrac{15}{16}$', '$1$'], c: 2, a: '$\\dfrac{600^4 - 300^4}{600^4} = 1 - \\dfrac1{16} = \\dfrac{15}{16}$',
          w: ['The room at half the temperature sends back $(\\tfrac12)^4 = \\tfrac1{16}$', '$\\tfrac12$ is Newton’s law, good only for a small excess', '$\\tfrac1{16}$ is what comes in, or $(T - T_0)^4$'],
          an: 'Fifteen sixteenths. A room at half the temperature sends back only a sixteenth. A half is Newton\'s law, and that works for radiation only when the excess is small. One sixteenth is the part coming in.' },
      ] },

      { t: 'The temperature of a planet', sub: 'A disc in, a sphere out', s: [
        { k: 'draw', h: 'Sunlight in, infrared out',
          n: 'How warm should a planet be? Sunlight arrives in parallel, and the planet blocks only a disc of it: pi R squared. Some of that, a fraction a, bounces off. The rest warms the planet until it gives out as much as it takes in. But it gives out from its whole surface, four pi R squared, all the way round. Disc in, sphere out. That\'s where the famous factor of four comes from.',
          items: [
            ...[200, 245, 290, 335, 380, 425].map(y => ({ t: 'flow', pts: [[60, y], [430 - Math.sqrt(Math.max(0, 130 * 130 - (y - 312) * (y - 312))) + 90, y]], n: 7, r: 4.5, speed: 110, col: 'gold', at: 1, until: 4, dim: true })), T(60, 165, 'sunlight, $S$', 'gold', 1),
            { t: 'circle', x: 520, y: 312, r: 130, col: 'blue', fill: '#1f4a6e', at: 0 }, { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const a = -Math.PI / 2 + Math.PI * i / 40; return [520 + 130 * Math.cos(a), 312 + 130 * Math.sin(a)]; }), close: true, fill: 'rgba(0,0,0,.4)', col: 'rgba(0,0,0,0)', at: 1 },
            { t: 'line', x1: 372, y1: 182, x2: 372, y2: 442, col: 'gold', w: 5, at: 1.3 }, T(290, 472, 'blocks a disc, $\\pi R^2$', 'gold', 1.4, { al: 'c' }),
            { t: 'flow', pts: [[424, 222], [318, 122]], n: 3, r: 4.5, speed: 90, col: 'ink', at: 2 }, T(306, 122, 'reflected: $a$', 'ink', 2, { al: 'r', px: 18 }),
            ...Array.from({ length: 12 }, (_, i) => { const a = Math.PI * 2 * (i + .5) / 12, c = Math.cos(a), s = Math.sin(a); return { t: 'flow', pts: [[520 + 136 * c, 312 + 136 * s], [520 + 200 * c, 312 + 200 * s]], n: 2, r: 5, speed: 45, col: 'rose', at: 4 }; }),
            T(750, 270, 'glows from', 'rose', 4), T(750, 302, 'all of $4\\pi R^2$', 'rose', 4, { px: 22 }), T(750, 380, '$\\dfrac{4\\pi R^2}{\\pi R^2} = 4$', 'gold2', 6, { px: 26 }) ] },
        { k: 'eq', h: 'In equals out', lines: ['(1 - a)\\,S\\,\\pi R^2 = 4\\pi R^2\\,\\sigma T^4', 'T = \\left(\\frac{(1 - a)S}{4\\sigma}\\right)^{1/4}', 'T_{\\text{Earth}} = \\left(\\frac{0.70\\times1360}{4\\times5.67\\times10^{-8}}\\right)^{1/4} = 255\\,\\text{K}'], box: 1, at: [0, 1, 2],
          note: 'Measured average: about $288\\,\\text{K}$. The extra $33\\,\\text{K}$ is the greenhouse effect.',
          n: 'Set the two equal, and R cancels, so the size of the planet doesn\'t matter. Solve for T. For the Earth that gives two hundred and fifty five kelvin, eighteen below freezing. The real average is about two hundred and eighty eight. The missing part is the atmosphere, which absorbs the outgoing infrared and sends some of it back down: the greenhouse effect.' },
        { k: 'q', q: 'A planet is moved to $4$ times its distance from the Sun. With the same albedo, its equilibrium temperature is multiplied by', qn: 'Move a planet to four times its distance from the Sun. With the same albedo, what happens to its temperature in kelvin?',
          o: ['$\\tfrac1{16}$', '$\\tfrac14$', '$\\tfrac12$', '$\\tfrac1{\\sqrt2}$'], c: 2, a: '$S \\to \\tfrac1{16}S$, and $T \\propto S^{1/4}$: one half',
          w: ['Sunlight spreads over a sphere: $S \\propto 1/d^2$', '$(\\tfrac1{16})^{1/4} = \\tfrac12$', '$\\tfrac1{16}$ and $\\tfrac14$ stop before the fourth root; $\\tfrac1{\\sqrt2}$ forgets to square the distance'],
          an: 'It halves. Four times the distance means a sixteenth of the sunlight, and the fourth root of a sixteenth is a half. One sixteenth stops at the sunlight. One over root two forgets to square the distance.' },
      ] },

      { t: 'A pond freezes over', sub: 'Olympiad corner and exam practice', s: [
        { k: 'draw', h: 'Ice that slows itself down',
          n: 'Here is a good olympiad one. The air over this pond is at minus ten, and the water just under the ice is at zero. For more ice to form, that water has to give up its latent heat, and the heat can only leave by climbing through the ice already there. So the thicker the ice, the slower it grows. Twice the thickness takes four times as long.',
          items: [
            { t: 'rect', x: 160, y: 200, w: 350, h: 340, col: 'rgba(0,0,0,0)', fill: 'rgba(190,225,250,.32)', at: 1 }, { t: 'art', x: 160, y: iceY, dur: .1, at: 2, paths: [{ d: 'M0 0H350V400H0Z', fill: '#16395a', col: '#8cc8ff' }] }, { t: 'art', x: 160, y: 206, dur: .1, at: 1, until: 2, paths: [{ d: 'M0 0H350V400H0Z', fill: '#16395a', col: '#8cc8ff' }] },
            { t: 'line', x1: 160, y1: 200, x2: 510, y2: 200, col: 'ink', w: 3, at: 1 }, T(335, 120, 'air, $-10\\,{}^\\circ\\text{C}$', 'blue', 1, { al: 'c' }), T(335, 495, 'water, $0\\,{}^\\circ\\text{C}$', 'ink', 1, { al: 'c' }), T(174, 226, 'ice', 'ink', 2.5),
            ...[215, 275, 335, 395, 455].map(x => ({ t: 'arrow', x1: x, y1: iceY, x2: x, y2: 156, col: 'rose', w: 3, at: 2.2 })), T(335, 450, 'latent heat comes out here', 'rose', 2, { al: 'c', px: 18 }),
            ...axes(610, 150, 290, 260, 4.4, 2.3, 3, [[1, '1'], [4, '4']], [[1, '1'], [2, '2']]), T(600, 128, 'thickness $x$', 'dim', 3, { px: 17 }), T(905, 456, 'time', 'dim', 3, { px: 17, al: 'r' }),
            { t: 'path', pts: curve(Math.sqrt, 0, 4.3, v => 610 + 65.91 * v, v => 410 - 113.04 * v), col: 'gold', w: 3.6, at: 3, dur: 2 }, { t: 'mover', x: `610+65.91*4.3*${ramp(.2, 6)}`, y: `410-113.04*sqrt(4.3*${ramp(.2, 6)})`, r: 8, at: 3 },
            { t: 'path', pts: [[675.9, 410], [675.9, 297], [610, 297]], col: 'rose', w: 1.8, dash: [6, 5], at: 4 }, { t: 'path', pts: [[873.6, 410], [873.6, 184], [610, 184]], col: 'rose', w: 1.8, dash: [6, 5], at: 4 }, T(750, 500, '$x \\propto \\sqrt{t}$', 'gold', 4, { px: 26, al: 'c' }) ] },
        { k: 'calc', h: 'From four centimetres to eight', q: 'The ice on a pond is $4.0\\,\\text{cm}$ thick and the air is at $-15\\,{}^\\circ\\text{C}$. How long until it is $8.0\\,\\text{cm}$? ($k = 2.2\\,\\text{W m}^{-1}\\text{K}^{-1}$, $\\rho = 920\\,\\text{kg m}^{-3}$, $L_f = 3.34\\times10^5\\,\\text{J kg}^{-1}$)', qn: 'The ice on a pond is four centimetres thick, and the air is at minus fifteen. How long until it is eight centimetres thick? The constants for ice are on the board.',
          steps: [
            { s: 'In time $dt$: $\\dfrac{kA\\,\\Delta T}{x}\\,dt = \\rho A L_f\\,dx$', why: 'heat conducted up through thickness $x$ = latent heat of the new layer $dx$', n: 'In a short time, the heat that climbs through thickness x is the latent heat of a new layer, d x. The area cancels.' },
            { s: '$x\\,dx = \\dfrac{k\\,\\Delta T}{\\rho L_f}\\,dt$', why: 'put all the $x$ on one side', n: 'Put the x on one side with d x. You can\'t use the rate at four centimetres all the way, because it keeps falling. That would give about four hours, and it\'s wrong.' },
            { s: '$\\tfrac12(x_2^2 - x_1^2) = \\dfrac{k\\,\\Delta T}{\\rho L_f}\\,t$', why: 'integrate from $x_1$ to $x_2$', n: 'So integrate, from four centimetres to eight.' },
            { s: '$t = \\dfrac{(920)(3.34\\times10^5)(0.080^2 - 0.040^2)}{2(2.2)(15)} = 2.2\\times10^4\\,\\text{s}$', why: 'about $6.2$ hours; starting from no ice, the first $4\\,\\text{cm}$ took about $2.1$', n: 'Twenty two thousand seconds, a bit over six hours. The first four centimetres took only about two. Four times as long for twice as thick, so three times as long for the second half.' } ] },
        { k: 'tip', oly: true, h: 'Heat leaving a pipe', p: 'The area grows with $r$, so slice it into thin shells: $P = -k\\,(2\\pi r\\ell)\\dfrac{dT}{dr}$. Integrate: $R = \\dfrac{\\ln(b/a)}{2\\pi k\\ell}$. For a sphere, $R = \\dfrac{1}{4\\pi k}\\left(\\dfrac1a - \\dfrac1b\\right)$.',
          n: 'One more for the olympiad. Round a pipe, the area grows as you go out, so k A delta T over L will not do. Use Fourier\'s law on a thin shell and integrate. You get a logarithm, so each extra layer of lagging helps less than the last.' },
        { k: 'xq', ctx: 'A double-glazed window of area $1.5\\,\\text{m}^2$ has two panes of glass, each $4.0\\,\\text{mm}$ thick, with $10\\,\\text{mm}$ of still air between them. Its two outer faces differ by $15\\,\\text{K}$. ($k_{\\text{glass}} = 0.80$, $k_{\\text{air}} = 0.025\\,\\text{W m}^{-1}\\text{K}^{-1}$)', ctxn: 'A double glazed window of one and a half square metres has two panes, each four millimetres thick, with ten millimetres of still air between. Its outer faces differ by fifteen kelvin.',
          parts: [
            { q: 'Explain why the rate of heat flow is the same through each layer.', qn: 'Explain why the rate of heat flow is the same through each layer.', m: 2, a: ['B1 In the steady state the temperature at each point is constant', 'B1 So no layer stores heat: the rate in equals the rate out'], an: 'One mark for saying steady state, with temperatures constant. One for no layer storing heat, so what goes in must come out.' },
            { q: 'Find the heat current.', qn: 'Find the heat current.', m: 4, a: ['M1 $R = L/(kA)$ for a layer', 'A1 Glass $3.33\\times10^{-3}$ each, air $0.267\\,\\text{K W}^{-1}$', 'M1 Total $= 0.273\\,\\text{K W}^{-1}$, two panes and the air in series', 'A1 $P = 15/0.273 = 55\\,\\text{W}$'], w: 'One pane alone would pass $4500\\,\\text{W}$.', an: 'Two marks for the resistances, glass and air. One for adding all three, and it\'s two panes, not one. The answer is fifty five watts. Nearly all of that resistance is the air.' },
            { q: 'Suggest why the gap is not made much wider.', qn: 'Suggest why the gap is not made much wider.', m: 2, a: ['B1 In a wide gap the air can circulate: convection', 'B1 This carries heat across, so the gain is lost'], an: 'In a wide gap the air can circulate, one mark. Convection then carries heat across, one more.' } ] },
        { k: 'sum', p: ['Conduction: $P = kA\\,\\Delta T/L$; a wrapped bar gives a straight line', 'Layers: $R = L/(kA)$, adding like resistors', 'Cooling: the excess falls by equal factors in equal times', 'Radiation: $e\\sigma A(T^4 - T_0^4)$ and $\\lambda_{\\max}T$ constant, in kelvin', 'Planet: disc in, sphere out'],
          n: 'So, back to the two boards. Steel has more than three hundred times the conductivity of wood, so heat pours out of it into the ice, and out of your hand into it. In any problem, ask which way the heat is going, write the rate, and decide whether it\'s steady. If it\'sn\'t, take a small time and integrate. And feel a few table legs on your way out.' },
      ] },
    ],
  });
})();
