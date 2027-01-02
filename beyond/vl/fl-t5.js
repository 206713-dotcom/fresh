// Fluids and Flight, topic 5: flow you cannot see, and flow that stalls (one long lesson, FORMAT.md section 7).
// Colours: the free stream blue, the slow skin and low pressure rose, high pressure and weight gold, what helps green, walls ink.
(function () {
  'use strict';
  const PI = Math.PI, WAKE = 'rgba(246,165,138,.17)', SKIN = 'rgba(246,165,138,.22)', none = 'rgba(0,0,0,0)';
  const min = (a, b) => `((${a}+${b}-abs(${a}-${b}))/2)`;
  const mod = (v, T, o) => `((${v}*t+${o})-${T}*floor((${v}*t+${o})/${T}))`;
  const arc = (x, y, r, a0, a1, n) => Array.from({ length: (n || 40) + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / (n || 40); return [x + r * Math.cos(a), y + r * Math.sin(a)]; });
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 18, al: al || 'c', at }, more || {});

  // streamlines round a body: w(x) is the half-width of body and wake, smoothed a little; a line that starts d away runs at √(w² + d²)
  const smooth = w => x => { let s = 0, n = 0; for (let i = -12; i <= 12; i++) { const g = Math.exp(-i * i / 50); s += g * w(x + i * 3.2); n += g; } return s / n; };
  const lines = (cx, cy, w, x0, x1, ds) => { const W = smooth(w), out = []; ds.forEach(d => [-1, 1].forEach(sg => { const p = []; for (let x = x0; x <= x1; x += 8) { const y = Math.max(Math.sqrt(W(x - cx) ** 2 + d * d), w(x - cx) + 5); p.push([x, cy + sg * y]); } out.push(p); })); return out; };
  const stream = (L, at, o) => L.flatMap(pts => [Object.assign({ t: 'path', pts, col: 'blue', w: 1.8, at, dur: 1.8 }, o || {}), { t: 'flow', pts, speed: 90, n: 5, r: 3.2, col: 'blue', at: at + .5 }]);
  const ballW = (r, xs, far) => x => x < -r ? 0 : x < xs ? Math.sqrt(Math.max(0, r * r - x * x)) : far + (Math.sqrt(r * r - xs * xs) - far) * Math.exp(-(x - xs) / (r * .9));
  const wakeOf = (cx, cy, r, xs, far, x1) => { const w = ballW(r, xs, far), up = [], dn = []; for (let x = xs; x <= x1 - cx; x += 6) { up.push([cx + x, cy - w(x)]); dn.unshift([cx + x, cy + w(x)]); } const a = Math.acos(xs / r); return up.concat(dn, arc(cx, cy, r, a, -a, 24)); };
  const whirl = (x, y, r, dir, at) => [{ t: 'path', pts: arc(x, y, r, .5, 5.9, 28), col: 'rgba(246,165,138,.5)', w: 1.6, at }, { t: 'flow', pts: arc(x, y, r, 0, 2 * PI, 28), speed: 70 * dir, n: 4, r: 3.6, col: 'rose', at }];
  // a drop: blunt in front, half-width 60, 380 long
  const dropW = x => x < 0 || x > 340 ? 0 : x < 80 ? 62 * Math.sqrt(Math.max(0, 1 - ((x - 80) / 80) ** 2)) : 62 * Math.pow(Math.cos((x - 80) / 260 * PI / 2), 1.25);
  const dropPts = (cx, cy) => { const a = [], b = []; for (let x = 0; x <= 340; x += x < 12 ? 1.5 : 5) { a.push([cx + x, cy - dropW(x)]); b.unshift([cx + x, cy + dropW(x)]); } return a.concat(b); };
  const dimples = (x, y, r, at) => [[0, 0], [.42, 0], [-.42, 0], [.21, .37], [-.21, .37], [.21, -.37], [-.21, -.37], [.63, .37], [-.63, .37], [.63, -.37], [-.63, -.37], [0, .74], [0, -.74], [.42, .74], [-.42, .74], [.42, -.74], [-.42, -.74], [.84, 0], [-.84, 0]].map(([a, b]) => ({ t: 'circle', x: x + a * r, y: y + b * r, r: r * .11, col: 'dim', w: 1.6, at }));

  // the two flights: 70 m/s at 30°, 46 g, C_D 0.5 and 0.25, drag only; 4.1 px to a metre (fitted to the worked-out paths within 0.4 m)
  const fly = (X, Y, T) => { const u = min('t', T); return { x: `76+4.1*(${X.map((c, i) => `(${c})*${u}^${i + 1}`).join('+')})`, y: `462-4.1*(${Y.map((c, i) => `(${c})*${u}^${i + 1}`).join('+')})` }; };
  const smoothFly = fly([57.959, -13.3088, 2.3096, -.17456], [33.0687, -11.6298, 1.4828, -.1018], 4.847), dimFly = fly([59.6785, -8.1594, 1.0305, -.06345], [34.1736, -9.0721, .74798, -.03975], 5.572);

  const path = (X, Y, T) => Array.from({ length: 61 }, (_, i) => { const u = i / 60 * T, f = C => C.reduce((a, c, k) => a + c * u ** (k + 1), 0); return [76 + 4.1 * f(X), 462 - 4.1 * f(Y)]; });
  const smoothPath = path([57.959, -13.3088, 2.3096, -.17456], [33.0687, -11.6298, 1.4828, -.1018], 4.847), dimPath = path([59.6785, -8.1594, 1.0305, -.06345], [34.1736, -9.0721, .74798, -.03975], 5.572);

  // the pressure valley (ideal flow round a ball): angle from the front, 0 to 180
  const VX = th => `120+4*${th}`, VY = th => `460-122.22*(2.5-2.25*sin(${th}*pi/180)^2)`;
  const OUT = '(90-90*cos(pi*(t-4*floor(t/4))/4))', IN = '(90-82*exp(-0.62*(t-7*floor(t/7)))*cos(1.15*(t-7*floor(t/7))))';
  const round = (th, r) => ({ x: `480-${r}*cos(${th}*pi/180)`, y: `200-${r}*sin(${th}*pi/180)` });

  const rider = (x, y, col, at) => ({ t: 'art', x, y, s: 1.15, at, paths: [
    { d: 'M-58 0A24 24 0 1 0 -10 0A24 24 0 1 0 -58 0M22 0A24 24 0 1 0 70 0A24 24 0 1 0 22 0', col: 'dim', w: 3 },
    { d: 'M-34 0L-20 -40L32 -42L46 0M-20 -40L4 0L32 -42', col: 'dim', w: 2.6 },
    { d: 'M-24 -50Q-18 -84 14 -86L22 -76Q0 -66 -6 -46Z', fill: col, col },
    { d: 'M12 -80L34 -46M-14 -48L10 -26L2 2', col, w: 7 },
    { d: 'M18 -96A12 12 0 1 0 42 -96A12 12 0 1 0 18 -96', fill: col, col }] });
  const cell = (x, y, at) => ({ t: 'art', x, y, at, paths: [{ d: 'M-26 0C-26 -17 -12 -18 0 -11C12 -18 26 -17 26 0C26 17 12 18 0 11C-12 18 -26 17 -26 0Z', fill: '#c9503f', col: 'rose', w: 2 }] });

  BVL.add('fl-t5', {
    title: 'Flow you cannot see, and flow that stalls',
    intro: 'Why a rough golf ball flies further than a smooth one, what a cyclist pays to push the air aside, and why ketchup, paint, blood and cornflour ignore the rule that water obeys.',
    chapters: [
      { t: 'The rough ball wins', sub: 'More friction, less drag?', s: [
        { k: 'draw', h: 'Two balls, one swing',
          n: 'Take two golf balls and hit them equally hard. This one is polished smooth. This one is covered in dimples. Only the air slows them down. The smooth ball lands after about a hundred and thirty five metres. The rough one gets to nearly two hundred. Rougher, and it flies further? That should annoy you.',
          items: [
            { t: 'line', x1: 60, y1: 466, x2: 910, y2: 466, col: 'green', w: 3, at: 0 },
            { t: 'circle', x: 330, y: 175, r: 56, col: 'rose', fill: 'rgba(240,244,232,.1)', at: 1 }, text(252, 175, 'smooth', 'rose', 20, 'r', 1),
            { t: 'circle', x: 590, y: 175, r: 56, col: 'green', fill: 'rgba(240,244,232,.1)', at: 2 }, ...dimples(590, 175, 56, 2.2), text(668, 175, 'dimpled', 'green', 20, 'l', 2),
            { t: 'mover', x: smoothFly.x, y: smoothFly.y, r: 8, col: 'rose', trail: 6, at: 3 }, { t: 'mover', x: dimFly.x, y: dimFly.y, r: 8, col: 'green', trail: 6, at: 3 },
            { t: 'line', x1: 631, y1: 456, x2: 631, y2: 476, col: 'rose', at: 4 }, text(631, 496, '135 m', 'rose', 20, 'c', 4),
            { t: 'line', x1: 882, y1: 456, x2: 882, y2: 476, col: 'green', at: 5 }, text(882, 496, '197 m', 'green', 20, 'c', 5),
            { t: 'path', pts: smoothPath, col: 'rose', w: 2, at: 4.6, dur: .8 }, { t: 'path', pts: dimPath, col: 'green', w: 2, at: 5.6, dur: .8 },
            text(76, 496, '70 m/s, drag only, no spin', 'dim', 17, 'l', 3) ] },
        { k: 'pts', h: 'By the end you can', p: ['Say why a ball feels drag, and why dimples cut it', 'Work out the thickness of the skin of slow air, and the cost of a wake', 'Sort fluids by how they answer a push', 'Say when a stuff is solid and when it is liquid'],
          n: "By the end you'll explain that, with numbers. Then we swap air for ketchup, paint and blood, and the rule for flow itself changes." } ] },

      { t: 'Air sticks', sub: 'The boundary layer', s: [
        { k: 'draw', h: 'At the wall, nothing moves',
          n: "Start at a wall, with air streaming past. Far out, every layer goes at full speed. Closer in, they're slower. And right at the wall the air doesn't move at all. It sticks, however well you polish. The thin region where the speed climbs from nothing to full is called the boundary layer. I'll call it the skin.",
          items: [
            { t: 'rect', x: 90, y: 470, w: 780, h: 26, col: 'ink', fill: 'rgba(240,244,232,.18)', at: 0 },
            ...[140, 185, 230].map(y => ({ t: 'flow', pts: [[440, y], [860, y]], speed: 130, n: 7, r: 5, col: 'blue', at: 1 })), { t: 'arrow', x1: 120, y1: 140, x2: 380, y2: 140, col: 'blue', at: 1 }, { t: 'arrow', x1: 120, y1: 185, x2: 380, y2: 185, col: 'blue', at: 1 }, { t: 'arrow', x1: 120, y1: 230, x2: 380, y2: 230, col: 'blue', at: 1 },
            ...[[280, .95], [325, .83], [370, .64], [415, .38], [445, .17]].flatMap(([y, u]) => [{ t: 'arrow', x1: 120, y1: y, x2: 120 + 260 * u, y2: y, col: 'rose', at: 2 }, { t: 'flow', pts: [[440, y], [860, y]], speed: 130 * u, n: 7, r: 5, col: 'rose', at: 2 }]),
            { t: 'flow', pts: [[440, 465], [860, 465]], speed: 0, n: 7, r: 5, col: 'gold', at: 3 }, { t: 'circle', x: 120, y: 465, r: 5, fill: 'gold', col: 'gold', at: 3 }, text(480, 516, 'stuck to the wall: speed zero', 'gold', 18, 'c', 3),
            { t: 'line', x1: 90, y1: 255, x2: 870, y2: 255, col: 'dim', dash: [7, 6], w: 1.8, at: 5 }, { t: 'brace', x1: 410, y1: 258, x2: 410, y2: 466, col: 'ink', at: 5 }, text(398, 330, '$\\delta$', 'ink', 24, 'r', 5) ] },
        { k: 'draw', h: 'The skin grows along the way',
          n: "Follow the air along a flat plate. At the front edge there's no slow layer yet. As the air travels, the drag of the wall soaks outwards, and the skin thickens. But it soaks the way ink spreads in still water: four times the time, only twice as far. So four times as far down the plate, the skin is twice as thick.",
          items: [
            { t: 'rect', x: 120, y: 440, w: 760, h: 16, col: 'ink', fill: 'rgba(240,244,232,.18)', at: 0 },
            ...[150, 200, 250].map(y => ({ t: 'arrow', x1: 40, y1: y + 60, x2: 105, y2: y + 60, col: 'blue', w: 2.4, at: 0 })), text(44, 180, '$U$', 'blue', 22, 'l', 0),
            { t: 'circle', x: 120, y: 440, r: 6, fill: 'gold', col: 'gold', at: 1 }, text(120, 478, 'front edge', 'gold', 17, 'c', 1),
            { t: 'path', pts: [[120, 440]].concat(Array.from({ length: 61 }, (_, i) => { const d = 740 * (i / 60) ** 2; return [120 + d, 440 - 8.6 * Math.sqrt(d)]; }), [[860, 440]]), fill: SKIN, col: 'rose', at: 2, dur: 3 }, text(560, 350, 'slow air', 'rose', 20, 'c', 2.6), text(330, 190, 'full speed', 'blue', 20, 'c', 2),
            { t: 'line', x1: `120+${mod(130, 740, 0)}`, x2: `120+${mod(130, 740, 0)}`, y1: 440, y2: `440-8.6*sqrt(${mod(130, 740, 0)})`, col: 'gold2', w: 4, at: 3 },
            { t: 'brace', x1: 305, y1: 440, x2: 305, y2: 323, col: 'ink', at: 4 }, text(292, 385, '$\\delta$', 'ink', 22, 'r', 4), { t: 'brace', x1: 860, y1: 440, x2: 860, y2: 206, col: 'ink', at: 4.4 }, text(874, 320, '$2\\delta$', 'ink', 22, 'l', 4.4),
            { t: 'brace', x1: 120, y1: 500, x2: 305, y2: 500, col: 'ink', at: 4 }, text(212, 520, '$x$', 'ink', 20, 'c', 4), { t: 'brace', x1: 330, y1: 500, x2: 860, y2: 500, col: none, at: 4.4 }, text(860, 478, 'here $4x$', 'ink', 20, 'c', 4.4) ] },
        { k: 'eq', h: 'How thick is the skin?', lines: ['t = \\frac{x}{U}', '\\delta \\sim \\sqrt{\\nu t} = \\sqrt{\\frac{\\nu x}{U}}', '\\delta \\approx \\frac{5x}{\\sqrt{\\text{Re}_x}},\\qquad \\text{Re}_x = \\frac{Ux}{\\nu}'], box: 2, at: [0, 1, 3], note: '$\\nu$: viscosity divided by density. Air $1.5\\times10^{-5}$, water $1.0\\times10^{-6}\\ \\text{m}^2/\\text{s}$. For a calm skin.',
          n: 'The air takes a time x over U to reach the place x. In that time, slowness soaks outwards by about the square root of nu times t. Nu is the viscosity divided by the density. Solve it properly and the number in front is five: delta is five x over the root of the Reynolds number.' },
        { k: 'calc', h: 'The furry fan', q: 'A fan has run all summer and its blades are furry with dust. A blade is $0.10\\,\\text{m}$ wide and moves at $12\\,\\text{m/s}$. How thick is the skin at its back edge? How fast is the air around a grain $0.01\\,\\text{mm}$ high? ($\\nu=1.5\\times10^{-5}\\,\\text{m}^2/\\text{s}$)',
          qn: 'A fan has run all summer, and its blades are furry with dust. A blade is ten centimetres wide and moves at twelve metres per second. How thick is the skin at the back edge, and how fast is the air round a tiny grain?',
          fig: [{ t: 'rect', x: 590, y: 400, w: 330, h: 18, col: 'ink', fill: 'rgba(240,244,232,.18)' }, { t: 'path', pts: [[590, 400]].concat(Array.from({ length: 41 }, (_, i) => { const d = 330 * (i / 40) ** 2; return [590 + d, 400 - 10 * Math.sqrt(d)]; }), [[920, 400]]), fill: SKIN, col: 'rose' }, ...[170, 200, 230].map(y => ({ t: 'flow', pts: [[570, y - 30], [930, y - 30]], speed: 90, n: 7, r: 3.6, col: 'blue' })),
            { t: 'circle', x: 860, y: 394, r: 6, fill: 'gold', col: 'gold' }, text(800, 440, 'dust (drawn far too big)', 'gold', 17, 'c'), { t: 'brace', x1: 905, y1: 400, x2: 905, y2: 223, col: 'ink', step: 1 }, text(895, 290, '1.8 mm', 'ink', 18, 'r', null, { step: 1 })],
          steps: [
            { s: '$\\text{Re}=\\dfrac{12\\times0.10}{1.5\\times10^{-5}}=8.0\\times10^{4}$', why: 'low enough for a calm skin', n: 'First the Reynolds number: eighty thousand. Low enough for a calm skin.' },
            { s: '$\\delta=\\dfrac{5\\times0.10}{\\sqrt{8.0\\times10^4}}=1.8\\,\\text{mm}$', why: 'five x over the root of Re', n: 'Five times nought point one, over the root of that: one point eight millimetres.' },
            { s: 'At the wall $\\dfrac{u}{U}\\approx1.66\\,\\dfrac{y}{\\delta}=1.66\\times\\dfrac{0.01}{1.8}=0.009$', why: 'near the wall the speed climbs in a straight line', n: 'Close to the wall the speed climbs in a straight line. The grain is so low that it meets less than one percent of full speed.' },
            { s: '$u\\approx0.11\\,\\text{m/s}$', why: 'a draught, at any fan speed you own', n: "Eleven centimetres a second. For the dust, it's a calm day. So you need a cloth." } ] },
        { k: 'q', q: 'On a flat plate the skin is $3\\,\\text{mm}$ thick, $0.2\\,\\text{m}$ from the front edge. How thick is it at $0.8\\,\\text{m}$, if it stays calm?', qn: 'On a flat plate the skin is three millimetres thick, twenty centimetres from the front. How thick is it at eighty centimetres?',
          o: ['$3\\,\\text{mm}$', '$6\\,\\text{mm}$', '$12\\,\\text{mm}$', '$48\\,\\text{mm}$'], c: 1, a: '$\\delta\\propto\\sqrt{x}$: $3\\times\\sqrt4=6\\,\\text{mm}$', w: ['Four times the distance, $\\sqrt4=2$ times the skin', '$12$: grows in step with $x$, as if slowness moved at a steady speed', '$48$: squares the $4$ instead of taking its root', '$3$: the skin never stops growing'],
          an: 'Six millimetres. Four times the distance gives the root of four, so twice the skin. Twelve treats it as a straight line, and forty eight squares the four.' } ] },

      { t: 'Letting go', sub: 'Where drag really comes from', s: [
        { k: 'draw', h: 'A valley of pressure',
          n: 'Now bend the wall into a ball. At the front the stream hits head on, and the pressure is high. Round the side the air hurries, and the pressure falls. Towards the back it ought to climb again. So the air rolls through a valley. Outside the skin it is fast enough to roll down one slope and up the other. Inside the skin it is slow. It rolls down, starts up the far slope, runs out of swing, and comes back.',
          items: [
            { t: 'circle', x: 480, y: 200, r: 44, col: 'ink', fill: 'rgba(240,244,232,.14)', at: 0 }, { t: 'arrow', x1: 345, y1: 200, x2: 405, y2: 200, col: 'blue', at: 0 },
            { t: 'graph', x: 120, y: 155, w: 720, h: 305, xr: [0, 180], yr: [-1.5, 1], fns: [{ f: '1-2.25*sin(pi*x/180)^2', col: 'gold' }], acol: none, at: 1, dur: 6 },
            { t: 'arrow', x1: 84, y1: 470, x2: 84, y2: 140, col: 'dim', w: 2, at: 1 }, text(96, 122, 'pressure at the wall', 'dim', 17, 'l', 1), { t: 'arrow', x1: 84, y1: 470, x2: 880, y2: 470, col: 'dim', w: 2, at: 1 },
            text(120, 492, 'front', 'gold', 18, 'c', 1), text(480, 492, 'widest place', 'gold', 18, 'c', 2), text(840, 492, 'back', 'gold', 18, 'c', 3),
            { t: 'mover', x: VX(OUT), y: VY(OUT), r: 11, col: 'blue', at: 5 }, { t: 'mover', ...round(OUT, 62), r: 6, col: 'blue', at: 5 }, text(690, 200, 'outside', 'blue', 20, 'r', 5),
            { t: 'mover', x: VX(IN), y: VY(IN), r: 11, col: 'rose', at: 7 }, { t: 'mover', ...round(IN, 50), r: 6, col: 'rose', at: 7 }, text(480, 312, 'inside: turns back', 'rose', 20, 'c', 7) ] },
        { k: 'draw', h: 'The wake',
          n: "Here's what that does to the flow. At the front the stream parts and hugs the ball. Near the widest place the skin stalls and lifts off. Behind it there's no smooth stream any more, only whirls, and in there the pressure stays low. High in front, low behind: that difference is the drag. The friction itself is tiny. It only pulls the trigger.",
          items: [
            { t: 'circle', x: 330, y: 315, r: 92, col: 'ink', fill: 'rgba(240,244,232,.14)', at: 0 }, ...stream(lines(330, 315, ballW(92, -6, 104), 60, 900, [26, 74, 128]), 1),
            { t: 'circle', x: 324, y: 223, r: 7, fill: 'gold', col: 'gold', at: 2 }, { t: 'circle', x: 324, y: 407, r: 7, fill: 'gold', col: 'gold', at: 2 }, text(345, 250, 'lets go', 'gold', 19, 'c', 2),
            { t: 'path', pts: wakeOf(330, 315, 92, -6, 104, 900), fill: WAKE, col: none, at: 3 }, ...whirl(480, 268, 30, 1, 3), ...whirl(480, 364, 30, -1, 3), ...whirl(600, 268, 34, 1, 3.4), ...whirl(610, 366, 34, -1, 3.4), ...whirl(735, 282, 36, 1, 3.8), ...whirl(745, 352, 30, -1, 3.8),
            text(190, 315, 'high', 'gold2', 22, 'c', 4), { t: 'arrow', x1: 112, y1: 340, x2: 228, y2: 340, col: 'gold', w: 5, at: 4 }, text(840, 318, 'low', 'rose', 22, 'c', 4),
            text(480, 522, 'drag of a ball: the pressure missing at the back', 'ink', 20, 'c', 4) ] },
        { k: 'def', term: 'Flow separation', text: 'In the skin, slow air cannot climb against rising pressure. It stops, turns back, and the flow leaves the wall. What follows is a wake at low pressure.',
          n: "This is separation, and it settled an old embarrassment. In seventeen fifty two, d'Alembert left friction out, because it's so small, and proved that a ball feels no drag at all. In nineteen oh four Ludwig Prandtl, aged twenty nine, showed where that went wrong. He had ten minutes." },
        { k: 'draw', h: 'Same width, a tenth of the drag',
          n: 'So build something better. Keep the width, but add a long tail. Now the pressure behind climbs gently, spread over a long slope. The stream has time to pull the skin along, and it holds on nearly to the tip. Hardly any wake. At the same width, the drop has about a tenth of the drag. And look which end is blunt. The front.',
          items: [
            { t: 'circle', x: 190, y: 310, r: 62, col: 'ink', fill: 'rgba(240,244,232,.14)', at: 0 }, ...stream(lines(190, 310, ballW(62, -4, 70), 60, 420, [20, 62]), 0), { t: 'path', pts: wakeOf(190, 310, 62, -4, 70, 420), fill: WAKE, col: none, at: 0.4 }, ...whirl(292, 280, 20, 1, .6), ...whirl(292, 340, 20, -1, .6), ...whirl(366, 284, 22, 1, .6), ...whirl(372, 338, 20, -1, .6),
            { t: 'path', pts: dropPts(545, 310), close: true, fill: 'rgba(159,224,182,.2)', col: 'green', at: 1, dur: 2 }, { t: 'line', x1: 60, y1: 248, x2: 900, y2: 248, col: 'dim', dash: [5, 6], w: 1.4, at: 1 }, { t: 'line', x1: 60, y1: 372, x2: 900, y2: 372, col: 'dim', dash: [5, 6], w: 1.4, at: 1 },
            ...stream(lines(545, 310, dropW, 480, 910, [20, 62]), 2), text(715, 310, 'gentle climb', 'gold', 19, 'c', 2),
            text(190, 470, '$C_D\\approx0.5$', 'rose', 24, 'c', 5), text(715, 470, '$C_D\\approx0.05$', 'green', 24, 'c', 5), { t: 'arrow', x1: 545, y1: 180, x2: 545, y2: 300, col: 'gold', w: 2.6, at: 7 }, text(545, 158, 'blunt end first', 'gold', 19, 'c', 7) ] },
        { k: 'q', q: 'A camera housing for a car roof is shaped like a drop. Which way round has the least drag?', o: ['Point forward, to cut the air', 'Blunt end forward, point at the back', 'Either way: the frontal area is the same'], c: 1, a: 'Blunt end forward', w: ['The back decides: a long tail lets the pressure rise gently, so the skin holds on', 'Point forward puts the blunt end at the back: a sudden pressure rise, separation, a wide wake', 'The same area with a different wake gives a different $C_D$', 'The point first is for going faster than sound'],
          qn: 'A camera housing for a car roof is shaped like a drop. Which way round has the least drag?', an: 'Blunt end forward. The back decides, because that is where the pressure must climb. Point first feels right, but leaves a wide wake.' } ] },

      { t: 'What the dimples do', sub: 'Trouble in the skin, peace behind', s: [
        { k: 'draw', h: 'Calm skin, stirred skin',
          n: 'Back to golf. On the smooth ball the skin is calm, each layer sliding over the next. The slow air at the wall gets no help. It lets go early, and the wake is as wide as the ball. Dimples stir the skin, and it turns turbulent. Now fast air from outside keeps getting mixed down to the wall. With that extra swing, the skin gets further round the back. Narrow wake, half the drag.',
          items: [
            { t: 'circle', x: 170, y: 300, r: 78, col: 'ink', fill: 'rgba(240,244,232,.14)', at: 0 }, text(260, 122, 'smooth', 'rose', 22, 'c', 0), ...stream(lines(170, 300, ballW(78, -12, 90), 40, 450, [24, 64]), 0.4),
            { t: 'path', pts: wakeOf(170, 300, 78, -12, 90, 450), fill: WAKE, col: none, at: 3 }, { t: 'circle', x: 158, y: 223, r: 6, fill: 'gold', col: 'gold', at: 3 }, { t: 'circle', x: 158, y: 377, r: 6, fill: 'gold', col: 'gold', at: 3 }, ...whirl(300, 262, 26, 1, 3), ...whirl(300, 338, 26, -1, 3), ...whirl(395, 266, 28, 1, 3), ...whirl(400, 334, 26, -1, 3), { t: 'brace', x1: 462, y1: 210, x2: 462, y2: 390, col: 'rose', at: 3 },
            { t: 'circle', x: 640, y: 300, r: 78, col: 'ink', fill: 'rgba(240,244,232,.14)', at: 4 }, ...dimples(640, 300, 78, 4), text(730, 122, 'dimpled', 'green', 22, 'c', 4), ...stream(lines(640, 300, ballW(78, 40, 38), 510, 920, [24, 64]), 4.4),
            { t: 'flow', pts: arc(640, 300, 88, PI, 2 * PI + .9, 60).map((p, i) => [p[0] + 3 * Math.cos(i * 1.7), p[1] + 5 * Math.sin(i * 1.7)]), speed: 110, n: 9, r: 3, col: 'green', at: 5 }, { t: 'flow', pts: arc(640, 300, 88, PI, -.9, 60).map((p, i) => [p[0] + 3 * Math.cos(i * 1.7), p[1] + 5 * Math.sin(i * 1.7)]), speed: 110, n: 9, r: 3, col: 'green', at: 5 },
            { t: 'path', pts: wakeOf(640, 300, 78, 40, 38, 910), fill: WAKE, col: none, at: 6 }, { t: 'circle', x: 680, y: 233, r: 6, fill: 'gold', col: 'gold', at: 6 }, { t: 'circle', x: 680, y: 367, r: 6, fill: 'gold', col: 'gold', at: 6 }, ...whirl(790, 282, 15, 1, 6), ...whirl(790, 320, 15, -1, 6), ...whirl(850, 300, 18, 1, 6), { t: 'brace', x1: 922, y1: 260, x2: 922, y2: 340, col: 'green', at: 6 },
            text(260, 480, 'lets go early: wide wake', 'rose', 20, 'c', 3), text(730, 480, 'holds on: narrow wake', 'green', 20, 'c', 7) ] },
        { k: 'draw', h: 'The sudden drop',
          n: 'Here is the switch on a graph. Across goes the Reynolds number, up goes the drag coefficient, which scores a shape for drag. A smooth ball stays near a half, then plunges around four hundred thousand, when its skin turns turbulent by itself. A hard golf shot only reaches two hundred thousand. Dimples bring the plunge forward. For the golf ball, drag falls from about two newtons to one, and it only weighs half a newton.',
          items: [
            { t: 'graph', x: 150, y: 130, w: 700, h: 320, xr: [4, 6], yr: [0, .6], xt: [[4, '10 000'], [5, '100 000'], [6, '1 000 000']], yt: [[.25, '0.25'], [.5, '0.5']], grid: true, fns: [], at: 0 }, text(500, 500, 'Reynolds number (each step: ten times more)', 'dim', 17, 'c', 1), text(160, 112, '$C_D$', 'dim', 20, 'l', 1),
            { t: 'graph', x: 150, y: 130, w: 700, h: 320, xr: [4, 6], yr: [0, .6], acol: none, fns: [{ f: '0.1+0.4/(1+exp(28*(x-5.58)))', col: 'rose' }], trace: { f: 0, x: '5+0.45*(1-cos(0.9*t))' }, at: 2, dur: 2.5 }, text(660, 160, 'smooth', 'rose', 20, 'c', 2),
            { t: 'line', x1: 605, y1: 140, x2: 605, y2: 450, col: 'gold', dash: [7, 6], w: 2.2, at: 3 }, text(616, 430, 'a hard shot', 'gold', 18, 'l', 3),
            { t: 'graph', x: 150, y: 130, w: 700, h: 320, xr: [4, 6], yr: [0, .6], acol: none, fns: [{ f: '0.25+0.25/(1+exp(22*(x-4.75)))', col: 'green' }], at: 4, dur: 2.5 }, text(330, 330, 'dimpled', 'green', 20, 'c', 4), { t: 'circle', x: 605, y: 183, r: 7, fill: 'rose', col: 'rose', at: 4 }, { t: 'circle', x: 605, y: 316, r: 7, fill: 'green', col: 'green', at: 4.3 }, { t: 'arrow', x1: 590, y1: 196, x2: 590, y2: 304, col: 'green', at: 4.6 }, text(578, 250, 'half', 'green', 19, 'r', 4.6) ] },
        { k: 'tip', warn: true, h: 'Is smooth always faster?', wrong: 'Less friction means less drag, so smoother is faster.', strikeAt: 1, p: 'Blunt body: the wake is the bill. A rough, turbulent skin can shrink it. Slender body: no wake to shrink, only friction. Keep the skin calm.', n: 'The mistake: less friction, so less drag. Not for a blunt body. There the wake is the bill, and a stirred skin can shrink it. A slender body has only friction to pay.' },
        { k: 'q', q: 'Inspired by golf, someone covers a long, thin canoe hull with dimples. What happens to its drag?', o: ['It halves, as for the ball', 'It rises', 'Nothing: only the shape counts'], c: 1, a: 'It rises', w: ['A slender hull has almost no wake under water, so there is nothing to save', 'A turbulent skin rubs harder: for a flat plate at $\\text{Re}=10^6$, $C_f$ goes from $0.0013$ to $0.0047$, $3.5$ times', '"It halves" copies the answer without the reason: that came from a narrower wake'],
          qn: 'Inspired by golf, someone covers a long, thin canoe with dimples. What happens to its drag?', an: 'It rises. A thin hull has almost no wake to shrink, and a turbulent skin rubs harder: on a flat plate at a Reynolds number of a million, three and a half times as hard.' } ] },

      { t: 'Paying for the wake', sub: 'Why a pack beats a hero', s: [
        { k: 'draw', h: 'In the pack',
          n: "Cyclists are blunt, so they feed on each other's wakes. The one in front pushes into still air. Tuck in behind, and you sit in air that's already being dragged along. Your own drag falls by more than a third. Deep inside a big pack, only about a tenth is left. That was measured with a hundred and twenty one model riders.",
          items: [
            { t: 'line', x1: 60, y1: 420, x2: 910, y2: 420, col: 'dim', w: 2, at: 0 }, rider(770, 390, 'rose', 1), ...[250, 285, 320, 355].map((y, i) => ({ t: 'flow', pts: [[915, y], [848, y], [800, y - (i < 2 ? 40 - i * 15 : 0)], [60, y - (i < 2 ? 40 - i * 15 : 0)]].slice(0, i < 2 ? 4 : 2), speed: 170, n: i < 2 ? 14 : 2, r: 3.4, col: 'blue', at: 1 })),
            rider(560, 390, 'gold', 2), { t: 'path', pts: [[715, 290], [520, 275], [120, 262], [120, 412], [715, 412]], fill: WAKE, col: none, at: 2 }, ...[325, 350, 375].map(y => ({ t: 'flow', pts: [[700, y], [140, y - 12]], speed: 45, n: 9, r: 3, col: 'rose', at: 2 })),
            rider(350, 390, 'green', 4), rider(180, 390, 'green', 4), text(770, 452, '100%', 'rose', 24, 'c', 1), text(560, 452, '63%', 'gold', 24, 'c', 3), text(265, 452, 'inside a big pack: 10%', 'green', 22, 'c', 4), text(560, 500, 'share of the drag a lone rider feels', 'dim', 18, 'c', 3), { t: 'arrow', x1: 440, y1: 150, x2: 560, y2: 150, col: 'ink', at: 0 }, text(425, 150, 'riding this way', 'ink', 18, 'r', 0) ] },
        { k: 'calc', h: 'The price of attacking', q: 'A rider does $12\\,\\text{m/s}$. Alone $C_DA=0.32\\,\\text{m}^2$, behind another $0.20\\,\\text{m}^2$. Rolling takes $4\\,\\text{N}$. What power does each need? And to break away alone, $10\\%$ faster? (air: $1.2\\,\\text{kg/m}^3$)',
          qn: 'A rider does twelve metres per second, alone or behind someone, with four newtons for rolling. What power does each need? And what does it cost to break away alone, ten percent faster?',
          fig: [{ t: 'chart', x: 590, y: 150, w: 330, h: 280, vals: [255, 380, 494], labels: ['behind', 'alone', 'attacking'], cols: ['green', 'gold', 'rose'], max: 560, unit: ' W', step: 3 }],
          steps: [
            { s: 'Alone: $F=\\tfrac12(1.2)(0.32)(12)^2=27.6\\,\\text{N}$', why: '$\\tfrac12\\rho U^2\\,C_DA$', n: 'Drag is a half rho U squared, times C D A. Alone, that is twenty seven point six newtons.' },
            { s: '$P=(27.6+4)\\times12=380\\,\\text{W}$', why: 'power is force times speed', n: 'Add four for rolling, times the speed: three hundred and eighty watts. Hard work.' },
            { s: 'Behind: $(17.3+4)\\times12=255\\,\\text{W}$', why: 'same speed, a third less', n: 'Behind someone, two hundred and fifty five. A third less, at the same speed.' },
            { s: 'Attack at $13.2$: $(33.5+4)\\times13.2=494\\,\\text{W}$', why: 'the air takes $U^2$ in force, so $U^3$ in power', n: 'Now break away. Force grows with speed squared, and power multiplies by speed again, so it goes with the cube. Four hundred and ninety four watts: nearly double, for ten percent.' } ] } ] },

      { t: 'Fluids that disobey', sub: 'Ketchup has not heard of Newton', s: [
        { k: 'draw', h: 'Four ways to answer a push',
          n: "So far the fluid itself was obedient. Push twice as hard, and the layers slide twice as fast. Plot the push on each square metre, the stress, against how fast the layers shear, and you get a straight line. Its steepness is the viscosity. Paint bends over: shear it faster and it gets thinner. Cornflour in water bends up: faster is thicker. And ketchup doesn't start at zero. Below a certain stress, nothing moves at all.",
          items: [
            { t: 'graph', x: 150, y: 130, w: 660, h: 340, xr: [0, 10.4], yr: [0, 10.4], fns: [], at: 0 }, text(480, 496, 'shear rate $\\dot\\gamma$: how fast the layers slide', 'dim', 18, 'c', 2), text(162, 112, 'stress $\\tau$', 'dim', 18, 'l', 2),
            { t: 'graph', x: 150, y: 130, w: 660, h: 340, xr: [0, 10.4], yr: [0, 10.4], acol: none, fns: [{ f: '0.72*x', col: 'ink' }], trace: { f: 0, x: '4-4*cos(0.9*t)' }, at: 1, dur: 2 }, text(826, 236, 'water', 'ink', 19, 'l', 2), text(826, 260, 'honey', 'ink', 19, 'l', 2), text(470, 425, 'its slope is the viscosity $\\eta$', 'ink', 18, 'l', 3),
            { t: 'graph', x: 150, y: 130, w: 660, h: 340, xr: [0, 10.4], yr: [0, 10.4], acol: none, fns: [{ f: '2.1*x^0.4', col: 'blue' }], at: 4, dur: 2 }, text(826, 290, 'paint', 'blue', 19, 'l', 4),
            { t: 'graph', x: 150, y: 130, w: 660, h: 340, xr: [0, 10.4], yr: [0, 10.4], acol: none, fns: [{ f: '0.115*x^1.95', col: 'rose', b: 9.9 }], at: 5, dur: 2 }, text(796, 124, 'cornflour', 'rose', 19, 'l', 5),
            { t: 'graph', x: 150, y: 130, w: 660, h: 340, xr: [0, 10.4], yr: [0, 10.4], acol: none, fns: [{ f: '4.6+0.42*x', col: 'gold' }], at: 6, dur: 2 }, text(826, 176, 'ketchup', 'gold', 19, 'l', 6), text(138, 320, '$\\tau_0$', 'gold', 22, 'r', 7), { t: 'circle', x: 150, y: 320, r: 6, fill: 'gold', col: 'gold', at: 7 } ] },
        { k: 'eq', h: 'Three laws', lines: ['\\text{Newton:}\\quad \\tau = \\eta\\,\\dot\\gamma', '\\text{power law:}\\quad \\tau = K\\dot\\gamma^{\\,n}\\;\\Rightarrow\\;\\eta = \\frac{\\tau}{\\dot\\gamma} = K\\dot\\gamma^{\\,n-1}', '\\text{yield stress:}\\quad \\tau = \\tau_0 + \\eta\\,\\dot\\gamma'], box: 1, at: [0, 1, 3], note: '$n<1$ thins (paint, blood); $n>1$ thickens (cornflour); $\\tau_0$: ketchup, toothpaste, fresh concrete.',
          n: "Newton's law: stress is viscosity times shear rate. For paint, use a power n. Divide by the shear rate, and the viscosity goes with the power n minus one. For ketchup, add a yield stress that must be beaten first." },
        { k: 'q', q: 'A paint follows $\\tau=K\\dot\\gamma^{\\,0.4}$. Under the brush it is sheared $10\\,000$ times faster than when it hangs on the door. Its viscosity under the brush is', qn: 'A paint has n equal to nought point four. Under the brush it is sheared ten thousand times faster than when it hangs on the door. What happens to its viscosity?',
          o: ['$40$ times larger', '$250$ times smaller', '$10\\,000$ times smaller', 'the same'], c: 1, a: '$10\\,000^{\\,n-1}=10\\,000^{-0.6}=\\tfrac1{250}$', w: ['Viscosity goes as $\\dot\\gamma^{\\,n-1}$, not $\\dot\\gamma^{\\,n}$', '$40=10\\,000^{0.4}$ is how much the stress grows', '$10\\,000$ times smaller would mean the stress stays the same ($n=0$)', '"The same" is a Newtonian fluid'],
          an: 'Two hundred and fifty times smaller. The power is n minus one, minus nought point six. Forty is how much the stress grows. So it spreads like oil, then clings.' } ] },

      { t: 'Ketchup, cornflour, blood', sub: 'The reason is in what floats inside', s: [
        { k: 'draw', h: 'The plug in the neck',
          n: "Ketchup needs about twenty pascals before it moves. Turn the bottle over. The plug in the neck is pulled down by its weight, and held by the walls. While the stress at the wall is below twenty, it just hangs there like a solid. Now knock on the neck. The stress jumps over the limit, the net of tomato fibres tears, and all of it goes on your chips.",
          items: [
            { t: 'path', pts: [[215, 250], [215, 120], [385, 120], [385, 250], [340, 320], [340, 322], [260, 322], [260, 320]], close: true, fill: 'rgba(201,80,63,.55)', col: none, at: 1 }, { t: 'path', pts: [[260, 430], [260, 320], [210, 250], [210, 112], [390, 112], [390, 250], [340, 320], [340, 430]], col: 'ink', w: 3.4, at: 1 },
            { t: 'art', x: 300, y: 322, paths: [{ d: 'M-37 0H37V100H-37Z', fill: '#c9503f', col: 'rose' }], at: 1, until: 4.5 }, { t: 'art', x: '300+2*sin(40*t)*exp(-4*t)', y: `322+${min('70*t*t', '96')}`, paths: [{ d: 'M-37 -96H37V96Q0 112 -37 96Z', fill: '#c9503f', col: 'rose' }], at: 4.5 },
            { t: 'arrow', x1: 300, y1: 350, x2: 300, y2: 412, col: 'gold', w: 4, at: 2, until: 4 }, text(300, 448, 'weight', 'gold', 19, 'c', 2, { until: 4 }), { t: 'arrow', x1: 250, y1: 412, x2: 250, y2: 340, col: 'blue', w: 3.4, at: 2.5, until: 4 }, { t: 'arrow', x1: 350, y1: 412, x2: 350, y2: 340, col: 'blue', w: 3.4, at: 2.5, until: 4 }, text(236, 378, 'walls hold', 'blue', 19, 'r', 2.5, { until: 4 }),
            { t: 'arrow', x1: 470, y1: 385, x2: 352, y2: 385, col: 'green', w: 5, at: 4 }, text(482, 385, 'knock here', 'green', 20, 'l', 4),
            text(540, 122, 'stress at the wall', 'dim', 18, 'l', 3), { t: 'line', x1: 540, y1: 290, x2: 880, y2: 290, col: 'gold', dash: [7, 6], at: 3 }, text(880, 272, '$\\tau_0=20$ Pa', 'gold', 19, 'r', 3), { t: 'line', x1: 545, y1: 325, x2: 680, y2: 325, col: 'rose', w: 4, at: 3 }, { t: 'path', pts: [[680, 325], [694, 185], [712, 210], [735, 232], [775, 240], [870, 244]], col: 'rose', w: 4, at: 5, dur: 1.2 }, text(805, 164, 'over the limit: it flows', 'rose', 18, 'c', 5.3), text(612, 345, 'hangs', 'rose', 18, 'c', 3) ] },
        { k: 'calc', h: 'Will it come out?', q: 'Ketchup: $\\tau_0=20\\,\\text{Pa}$, density $1100\\,\\text{kg/m}^3$. Upside down in a neck of radius $r=1.0\\,\\text{cm}$, does its own weight move it? In how narrow a neck would it hang for ever?',
          qn: 'Ketchup hangs in a neck of radius one centimetre. Does its own weight move it? And how narrow must a neck be for it to hang for ever?',
          fig: [{ t: 'rect', x: 690, y: 170, w: 110, h: 230, col: 'rose', fill: 'rgba(201,80,63,.5)' }, { t: 'line', x1: 686, y1: 130, x2: 686, y2: 440, col: 'ink', w: 4 }, { t: 'line', x1: 804, y1: 130, x2: 804, y2: 440, col: 'ink', w: 4 }, { t: 'arrow', x1: 745, y1: 260, x2: 745, y2: 360, col: 'gold', w: 4, step: 0 }, text(745, 240, '$\\pi r^2h\\,\\rho g$', 'gold', 20, 'c', null, { step: 0 }), { t: 'arrow', x1: 672, y1: 360, x2: 672, y2: 230, col: 'blue', step: 0 }, { t: 'arrow', x1: 818, y1: 360, x2: 818, y2: 230, col: 'blue', step: 0 }, text(830, 300, '$2\\pi rh\\,\\tau$', 'blue', 20, 'l', null, { step: 0 }), { t: 'brace', x1: 745, y1: 425, x2: 802, y2: 425, col: 'ink' }, text(774, 446, '$r$', 'ink', 20, 'c'), { t: 'brace', x1: 650, y1: 170, x2: 650, y2: 400, col: 'ink' }, text(638, 285, '$h$', 'ink', 20, 'r')],
          steps: [
            { s: '$\\pi r^2h\\,\\rho g = 2\\pi rh\\,\\tau$', why: 'weight against the grip of the wall', n: "Weight pulls on the whole plug. The wall grips only its side. Set them equal." },
            { s: '$\\tau=\\dfrac{\\rho gr}{2}$', why: '$h$ cancels: a taller plug weighs more and is held by more wall', n: "The height cancels. A taller plug is heavier, but there's more wall to hold it. Only the radius counts." },
            { s: '$\\tau=\\dfrac{1100\\times9.81\\times0.010}{2}=54\\,\\text{Pa}>20\\,\\text{Pa}$', why: 'it should flow, once air can get in behind it', n: "Fifty four pascals, more than twenty. So it should flow. If it doesn't, air can't get in. Tilt the bottle." },
            { s: '$r=\\dfrac{2\\tau_0}{\\rho g}=\\dfrac{2\\times20}{1100\\times9.81}=3.7\\,\\text{mm}$', why: 'narrower than this, it hangs', n: 'Put in twenty and solve for r: three point seven millimetres. Any narrower, and it hangs.' } ] },
        { k: 'draw', h: 'Run across it, or sink in it',
          n: 'Now cornflour, two parts to one of water. Its grains almost touch. Move slowly, and a film of water stays between them, so they slip past each other. But stamp on it, and the film is squeezed out. Grain rubs on grain, and a solid lump jams together under your foot. Keep running and it carries you. Stop, and the lump lets go. So you sink.',
          items: [
            { t: 'line', x1: 480, y1: 120, x2: 480, y2: 510, col: 'dim', w: 1.4, at: 0 }, text(255, 122, 'slow', 'blue', 22, 'c', 2), text(705, 122, 'fast', 'rose', 22, 'c', 3),
            ...[0, 1, 2, 3, 4].map(r => ({ t: 'flow', pts: [[70 + 12 * (r % 2), 250 + r * 54], [440, 250 + r * 54]], speed: 42 - r * 9, n: 7, r: 20, col: '#e6dcc0', at: 1 })), { t: 'arrow', x1: 160, y1: 205, x2: 330, y2: 205, col: 'blue', at: 2 }, ...[277, 331, 385, 439].map(y => ({ t: 'line', x1: 66, y1: y, x2: 446, y2: y, col: 'blue', w: 2, dash: [3, 7], at: 2 })), text(290, 510, 'water film: grains slip', 'blue', 19, 'c', 2),
            ...[0, 1, 2, 3, 4, 5].flatMap(r => Array.from({ length: r % 2 ? 8 : 9 }, (_, i) => ({ t: 'circle', x: 540 + i * 41 + (r % 2 ? 20.5 : 0), y: 290 + r * 35.5, r: 20, col: 'rgba(10,25,20,.8)', w: 1, fill: '#e6dcc0', at: 3, dur: .3 }))),
            { t: 'art', x: 700, y: '268-34*(1+cos(4*t))*exp(-0.5*t)', s: 1.1, at: 3, paths: [{ d: 'M-46 0V-22Q-44 -34 -18 -34L-16 -74H18V-30Q50 -24 56 0Z', fill: 'gold', col: 'gold2' }] },
            ...[[[700, 290], [680, 325], [700, 361], [680, 396], [700, 432], [680, 467]], [[700, 290], [725, 325], [745, 361], [766, 396], [786, 432], [806, 467]], [[680, 290], [655, 325], [640, 361], [618, 396], [600, 432], [580, 467]]].map(pts => ({ t: 'path', pts, col: 'red', w: 5, at: 4 })), text(705, 508, 'grains jam and carry you', 'rose', 19, 'c', 4) ] },
        { k: 'draw', h: 'Blood thins itself',
          n: "Your own blood disobeys too. Nearly half of it is cells. At a standstill they stack up like coins, and it gets about twenty times thicker. Once it moves, the stacks break up. The cells are soft, so they bend and slip past. In the narrowest vessels they swim down the middle, and a film of plasma oils the walls. In sickle cell disease they go stiff, and that trick fails.",
          items: [
            { t: 'rect', x: 90, y: 180, w: 780, h: 250, col: none, fill: 'rgba(232,189,98,.13)', at: 0 }, { t: 'line', x1: 90, y1: 178, x2: 870, y2: 178, col: 'rose', w: 7, at: 0 }, { t: 'line', x1: 90, y1: 432, x2: 870, y2: 432, col: 'rose', w: 7, at: 0 },
            ...[[230, 300], [470, 260], [690, 350]].map(([x, y]) => ({ t: 'art', x, y, rot: 12, at: 2, until: 3, paths: Array.from({ length: 7 }, (_, i) => ({ d: `M${-63 + i * 19} -36h15v72h-15Z`, fill: '#c9503f', col: 'rose', w: 1.6 })) })), text(480, 480, 'at a standstill: stacked, about $20\\times$ thicker', 'rose', 20, 'c', 2, { until: 3 }),
            ...Array.from({ length: 15 }, (_, i) => cell(`120+${mod(i % 3 === 1 ? 105 : 90, 720, Math.floor(i / 3) * 144 + i % 3 * 55)}`, [258, 305, 352][i % 3], 3)), text(480, 480, 'moving: soft, bending, slipping past', 'green', 20, 'c', 3, { until: 5 }),
            { t: 'flow', pts: [[90, 204], [870, 204]], speed: 30, n: 16, r: 3, col: 'gold', at: 5 }, { t: 'flow', pts: [[90, 408], [870, 408]], speed: 30, n: 16, r: 3, col: 'gold', at: 5 }, text(480, 480, 'plasma at the walls: about half as thick as in an artery', 'gold', 20, 'c', 5), { t: 'brace', x1: 885, y1: 182, x2: 885, y2: 428, col: 'ink', at: 5 }, text(870, 148, 'for example 0.03 mm', 'ink', 18, 'r', 5) ] } ] },

      { t: 'Solid or liquid?', sub: 'Ask how long you are looking', s: [
        { k: 'draw', h: 'One stuff, two answers',
          n: 'Last puzzle. Roll a ball of Silly Putty and drop it. It bounces, like rubber. Put the same ball on a table and come back in an hour. It has become a puddle. So is it solid or liquid? It needs about a tenth of a second to forget a push. The bounce is ten times quicker than that, so it never gets to flow. An hour is for ever. Divide the memory by the time you watch, and you have the Deborah number.',
          items: [
            { t: 'line', x1: 70, y1: 400, x2: 430, y2: 400, col: 'ink', w: 3.4, at: 0 }, { t: 'line', x1: 530, y1: 400, x2: 890, y2: 400, col: 'ink', w: 3.4, at: 3 },
            { t: 'mover', x: 250, y: '366-210*abs(cos(1.9*t))^1.4', r: 32, col: 'violet', at: 1 }, text(250, 430, 'the bounce: $0.01$ s', 'violet', 20, 'c', 2),
            { t: 'circle', x: 710, y: 366, r: 32, fill: 'violet', col: 'violet', at: 3, until: 3.6 }, { t: 'art', x: 710, y: 400, at: 3.6, until: 4, paths: [{ d: 'M-62 0Q-58 -44 0 -46Q58 -44 62 0Z', fill: 'violet', col: 'violet' }] }, { t: 'art', x: 710, y: 400, at: 4, paths: [{ d: 'M-140 0Q-128 -13 0 -15Q128 -13 140 0Z', fill: 'violet', col: 'violet' }] }, { t: 'circle', x: 710, y: 210, r: 42, col: 'dim', at: 3 }, { t: 'line', x1: 710, y1: 210, x2: '710+32*sin(1.3*t)', y2: '210-32*cos(1.3*t)', col: 'gold2', at: 3 }, text(710, 430, 'on the table: $3600$ s', 'violet', 20, 'c', 3),
            text(480, 125, 'memory $\\lambda=0.1$ s', 'gold', 21, 'c', 6), text(250, 476, '$\\dfrac{0.1}{0.01}=10$: solid', 'rose', 21, 'c', 7), text(710, 476, '$\\dfrac{0.1}{3600}\\approx0.00003$: liquid', 'blue', 21, 'c', 8), text(480, 210, '$\\text{De}=\\dfrac{\\lambda}{t}$', 'gold', 27, 'c', 9) ] },
        { k: 'q', q: 'A dough forgets a pull in about $\\lambda=2\\,\\text{s}$. You jerk it apart in $0.1\\,\\text{s}$. What happens?', qn: 'A dough forgets a pull in about two seconds. You jerk it apart in a tenth of a second. What happens?',
          o: ['$\\text{De}=0.05$: it flows out long', '$\\text{De}=20$: it flows out long', '$\\text{De}=20$: it snaps like a solid'], c: 2, a: '$\\text{De}=\\dfrac{2}{0.1}=20$: it snaps', w: ['Memory on top: $\\lambda$ divided by your time', 'De far above $1$: you are faster than it can flow, so it acts solid', '$0.05$ has the fraction upside down', 'To stretch pizza, take your time: $20\\,\\text{s}$ gives $\\text{De}=0.1$'],
          an: 'It snaps. Two divided by nought point one is twenty: you are far quicker than it can flow. For a pizza, pull slowly.' },
        { k: 'tip', more: true, h: 'Is the ground solid?', p: 'Mantle rock: $\\lambda=\\dfrac{\\eta}{G}\\approx\\dfrac{10^{21}\\,\\text{Pa s}}{10^{11}\\,\\text{Pa}}=10^{10}\\,\\text{s}\\approx300$ years. Earthquake waves take seconds: solid. Continents take millions of years: liquid.',
          n: "Try it on the rock beneath you. Its memory is its viscosity over its stiffness: about three hundred years. To an earthquake wave, which takes seconds, the mantle is solid. To a drifting continent it's soup. The number is named after the prophetess Deborah, who sang that the mountains flowed." },
        { k: 'xq', ctx: 'A toothpaste has $\\tau_0=150\\,\\text{Pa}$ and density $1300\\,\\text{kg/m}^3$. Its nozzle is a tube of radius $4.0\\,\\text{mm}$ and length $20\\,\\text{mm}$.', ctxn: 'A toothpaste has a yield stress of one hundred and fifty pascals. Its nozzle is four millimetres in radius and twenty millimetres long.',
          parts: [
            { q: 'The open tube is held upside down. Show that no paste drips out.', qn: 'The open tube is held upside down. Show that no paste drips out.', m: 2, a: ['M1 $\\tau=\\tfrac12\\rho gr=\\tfrac12(1300)(9.81)(0.0040)$', 'A1 $=25.5\\,\\text{Pa}<150\\,\\text{Pa}$, so it stays'], an: 'A half rho g r gives twenty five point five pascals, below one hundred and fifty, so it stays. The comparison earns the mark.' },
            { q: 'What extra pressure must your fingers give to start it moving through the nozzle?', qn: 'What extra pressure must your fingers give to start it moving through the nozzle?', m: 2, a: ['M1 $\\Delta p\\,\\pi r^2=2\\pi rl\\,\\tau_0$', 'A1 $\\Delta p=\\dfrac{2l\\tau_0}{r}=\\dfrac{2(0.020)(150)}{0.0040}=1500\\,\\text{Pa}$'], an: 'Pressure on the end against grip on the side: fifteen hundred pascals. This time the length does not cancel.' },
            { q: 'Besides a yield stress, why should good toothpaste be shear thinning?', qn: 'Besides a yield stress, why should good toothpaste also thin when sheared?', m: 2, a: ['B1 Sheared fast, its viscosity falls: a light squeeze or brush moves it easily', 'B1 At rest on the brush it is stiff again and keeps its shape'], an: 'One mark for flowing easily when sheared fast, and one for being stiff again at rest, so it stays on the brush.' } ] },
        { k: 'sum', p: ['At a wall a fluid stands still; the skin is $\\delta\\approx\\dfrac{5x}{\\sqrt{\\text{Re}_x}}$ thick', 'Rising pressure makes the skin let go: the wake is the drag of a blunt body', 'Dimples: a turbulent skin holds on longer, so the wake is narrower', 'Drag $\\tfrac12\\rho U^2C_DA$; its power grows as $U^3$', 'Paint thins, cornflour thickens, ketchup needs $\\tau_0$', '$\\text{De}=\\lambda/t$: large is solid, small is liquid'],
          n: 'So, the rough ball. Air sticks, the slow skin stalls against rising pressure, and the wake is the bill. Dimples stir the skin, it holds on, and the bill halves. The power for drag goes with the cube of speed. Other fluids answer a push in their own way: thinner, thicker, or not at all until you knock. And whether a thing flows depends on how long you look.' } ] },
    ],
  });
})();
