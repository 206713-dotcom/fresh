// OFM Physics topic 3 — Dynamics, one long lesson for the whole topic. Format: beyond/FORMAT.md §7.
// Colours: weight blue, normal reaction lime, friction rose, tension and pushes gold, velocity gold2, acceleration violet.
(function () {
  const PI = Math.PI;
  // the part of u that lies in [a, b], from 0 to b − a (the kit's expressions have no min or max)
  const S = (u, a, b) => `((abs((${u})-(${a}))-abs((${u})-(${b}))+${b - a})/2)`;
  const loop = p => `(t-${p}*floor(t/${p}))`;                 // seconds since this run began, runs of p seconds
  const after = (u, c) => `((sign((${u})-(${c}))+1)/2)`;      // 0 before c, 1 after it
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const rope = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col: 'ink', w: 2.4, hs: .01 }, o || {});   // a line whose ends may move
  const txt = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 18 }, o || {});
  const cart = (w, h, fill, col) => [{ d: `M${-w / 2} ${-h - 9}H${w / 2}V-9H${-w / 2}Z`, fill, col }, { d: circ(-w / 2 + 16, -8, 8) + circ(w / 2 - 16, -8, 8), fill: '#16241e', col: 'ink', w: 2 }];
  const box = (w, h, fill, col) => [{ d: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`, fill: fill || '#8a5f35', col: col || 'gold2' }];
  const BROWN = '#8a5f35', STEEL = '#3f6a86', RED = '#8f4a3c';
  const bask = (R) => [{ d: circ(0, 0, R), fill: '#b8652f', col: '#f0c090', w: 2 }, { d: `M${-R} 0H${R}M0 ${-R}V${R}M${-R * .72} ${-R * .69}Q${-R * .2} 0 ${-R * .72} ${R * .69}M${R * .72} ${-R * .69}Q${R * .2} 0 ${R * .72} ${R * .69}`, col: '#4a2712', w: 2.4 }];
  const tenn = (r) => [{ d: circ(0, 0, r), fill: '#c9d84a', col: '#f4f8c0', w: 1.6 }, { d: `M${-r * .8} ${-r * .6}Q0 ${-r * .05} ${-r * .55} ${r * .8}`, col: '#ffffff', w: 2 }];

  // the hook: the pair falls for 0.9 s, the basketball bounces back to where it began, the tennis ball leaves three times as fast
  const u0 = loop(3.6), w0 = `(((t+0.9)-1.8*floor((t+0.9)/1.8)-0.9)/0.9)`, yB = `(448-170*(1-${w0}^2))`, A0 = after(u0, .9);
  const yT = `(${yB}-69)*(1-${A0})+${A0}*(379-1133*(${u0}-0.9)+210*(${u0}-0.9)^2)`;

  // the tilting plank: hinge (150, 490), slips at tan θ = 0.40
  const TH = Math.atan(.4), HX = 150, HY = 490;
  const plank = (A, d, fr, at, until) => {
    const bx = `(${HX}+(${d})*cos(${A}))`, by = `(${HY}-(${d})*sin(${A}))`, cx = `(${bx}-30*sin(${A}))`, cy = `(${by}-30*cos(${A}))`, o = { at, until, dur: .5 };
    return [
      { t: 'art', x: HX, y: HY, rot: `-57.2958*${A}`, paths: [{ d: 'M0 0H640V12H0Z', fill: BROWN, col: 'gold2' }], ...o },
      { t: 'art', x: bx, y: by, rot: `-57.2958*${A}`, paths: box(76, 60, STEEL, 'ink'), ...o },
      { t: 'arrow', x1: cx, y1: cy, x2: cx, y2: `${cy}+112`, col: 'blue', w: 3.2, ...o },
      { t: 'arrow', x1: cx, y1: cy, x2: `${cx}-112*cos(${A})*sin(${A})`, y2: `${cy}+112*sin(${A})*sin(${A})`, col: 'blue', w: 2.6, ...o, hs: 9 },
      { t: 'arrow', x1: `${bx}+38*cos(${A})`, y1: `${by}-38*sin(${A})`, x2: `${bx}+38*cos(${A})+(${fr})*cos(${A})`, y2: `${by}-38*sin(${A})-(${fr})*sin(${A})`, col: 'rose', w: 4, ...o },
      { t: 'arrow', x1: `${bx}-60*sin(${A})`, y1: `${by}-60*cos(${A})`, x2: `${bx}-60*sin(${A})-70*sin(${A})`, y2: `${by}-60*cos(${A})-70*cos(${A})`, col: 'lime', w: 3, ...o },
    ];
  };
  const tilt = `(${TH.toFixed(5)}*${S('t/7', 0, 1)})`, slid = `(470-${S('27*t^2', 0, 250)})`;

  // block on a table joined to a hanging block; D is how far they have moved
  const table = (D, o) => [
    { t: 'art', x: `(200+${D})`, y: 250, paths: box(110, 70, STEEL, 'ink'), ...o },
    rope(`(255+${D})`, 216, 600, 216, o), rope(624, 240, 624, `(330+${D})`, o),
    { t: 'art', x: 624, y: `(400+${D})`, paths: box(76, 70, BROWN, 'gold2'), ...o },
    { t: 'arrow', x1: `(255+${D})`, y1: 216, x2: `(335+${D})`, y2: 216, col: 'gold', w: 4, ...o },
    { t: 'arrow', x1: `(145+${D})`, y1: 244, x2: `(105+${D})`, y2: 244, col: 'rose', w: 4, ...o },
    { t: 'arrow', x1: 624, y1: `(330+${D})`, x2: 624, y2: `(262+${D})`, col: 'gold', w: 4, ...o },
    { t: 'arrow', x1: 624, y1: `(365+${D})`, x2: 624, y2: `(468+${D})`, col: 'blue', w: 4, ...o },
  ];

  // two carts meeting on a buffer: A (2 kg) moving, B (1 kg) at rest, the force a smooth pulse 0.8 s long
  const u5 = loop(5), tau = S(u5, 2.2, 3), G5 = `(${tau}/2-0.1273*sin(3.927*${tau})+${S(u5, 3, 9)})`;
  const cA = `(120+110*${u5}-73.33*${G5})`, cB = `(522+146.67*${G5})`, gap = `(${cB}-${cA}-102)`, push = `(85*sin(3.927*${tau}))`;
  const pulse = s => `${s}*sin(3.927*${S('x', 2.2, 3)})`;

  // three collisions, one above the other; contact 2 s into a 5 s run
  const before = S(u5, 0, 2), aft = S(u5, 2, 5);
  const lane = (y, at, wA, wB, xB, vA, vB) => [
    { t: 'line', x1: 60, y1: y, x2: 900, y2: y, col: 'dim', w: 1.6, at },
    { t: 'art', x: `(120+100*${before}+${vA}*${aft})`, y, paths: cart(wA, 34, STEEL, 'ink'), at }, { t: 'art', x: `(${xB}+${vB}*${aft})`, y, paths: cart(wB, 34, RED, 'ink'), at }];

  // the ballistic pendulum: strings 210 long, swinging out to 0.85 rad
  const phi = '(0.85*sin(1.5*t))', px = `(560+210*sin(${phi}))`, py = `(380-210*(1-cos(${phi})))`;

  // a glancing hit between equal pucks: 30° up at 0.866u, 60° down at 0.5u
  const ug = loop(5.2), tb = S(ug, 0, 2.4), ta = S(ug, 2.4, 9);

  // two views of one bounce
  const us = loop(3.4), pre = S(us, 0, 1.6), post = S(us, 1.6, 9);

  BVL.add('ofm-t3', {
    title: 'Dynamics: forces, momentum and collisions',
    intro: 'One question runs through the whole topic: which body are you drawing? Put the boundary round one body and you get F = ma, friction, slopes and strings. Put it round two and the forces between them vanish from the sum, which is momentum.',
    chapters: [
      { t: 'The ball that comes back higher', sub: 'Drop it from one metre', s: [
        { k: 'draw', h: 'Two balls, one drop',
          n: "Rest a tennis ball on top of a basketball, and hold the pair one metre up. Now drop them together. The basketball behaves itself. The tennis ball hits the ceiling. In the ideal case it would climb nine metres, from a one metre drop. So who paid?",
          items: [
            { t: 'line', x1: 90, y1: 501, x2: 480, y2: 501, col: 'ink', w: 3, at: 0 },
            { t: 'art', x: 280, y: 278, paths: bask(52), at: 0, until: 1 }, { t: 'art', x: 280, y: 209, paths: tenn(17), at: 0, until: 1 },
            { t: 'brace', x1: 400, y1: 330, x2: 400, y2: 500, at: .5 }, txt(415, 415, '$1\\,\\text{m}$', { at: .5, px: 20 }),
            { t: 'art', x: 280, y: yB, paths: bask(52), at: 1, dur: .1 }, { t: 'art', x: 280, y: yT, paths: tenn(17), at: 1, dur: .1 },
            { t: 'chart', x: 600, y: 150, w: 280, h: 320, vals: [1, 9], labels: ['dropped', 'climbs'], cols: ['dim', 'gold2'], unit: ' m', max: 9.4, px: 18, at: 4 },
            txt(740, 120, 'ideal bounce', { col: 'dim', al: 'c', at: 4 }) ] },
        { k: 'pts', h: 'By the end you can', p: ['Draw the forces on one body and get its acceleration', 'Say what friction really is, and what it isn\'t', 'Handle strings, slopes and lifts', 'Solve a collision with momentum and one more fact', 'Explain the nine metres'],
          n: "You'll work that height out yourself. The trick behind the whole topic is small: decide which body you're talking about, and count only what acts on it." },
      ] },

      { t: 'Pick one body', sub: "Newton's laws as a method", s: [
        { k: 'draw', h: 'What a force actually does',
          n: "Three pucks on perfect ice. Nothing pushes the first along, and it keeps its speed for ever. A steady force on the second, and it gains the same speed every second. Turn that force round, and the third slows down, still moving forwards. Force goes with the change, not with the motion.",
          items: [
            ...[190, 325, 460].map((y, i) => ({ t: 'line', x1: 80, y1: y, x2: 900, y2: y, col: 'dim', w: 1.6, at: i })),
            ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 'circle', x: 110 + 110 * i, y: 190, r: 4, col: 'dim', fill: 'dim', at: 1 })),
            { t: 'art', x: `(110+110*${loop(6.4)})`, y: 190, paths: box(56, 24, STEEL, 'ink'), at: 0 }, txt(90, 138, 'no resultant force: constant velocity', { at: 1, col: 'gold2' }),
            ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 'circle', x: 110 + 18.3 * i * i, y: 325, r: 4, col: 'dim', fill: 'dim', at: 2 })),
            { t: 'art', x: `(110+18.3*${loop(6.4)}^2)`, y: 325, paths: box(56, 24, STEEL, 'ink'), at: 2 }, { t: 'arrow', x1: `(138+18.3*${loop(6.4)}^2)`, y1: 313, x2: `(210+18.3*${loop(6.4)}^2)`, y2: 313, col: 'gold', w: 4, at: 2 }, txt(90, 273, 'steady force forwards: speeds up evenly', { at: 2, col: 'gold2' }),
            ...[0, 1, 2, 3, 4, 5, 6].map(i => ({ t: 'circle', x: 150 + 220 * i - 18.3 * i * i, y: 460, r: 4, col: 'dim', fill: 'dim', at: 3 })),
            { t: 'art', x: `(150+220*${loop(6.4)}-18.3*${loop(6.4)}^2)`, y: 460, paths: box(56, 24, STEEL, 'ink'), at: 3 }, { t: 'arrow', x1: `(122+220*${loop(6.4)}-18.3*${loop(6.4)}^2)`, y1: 448, x2: `(50+220*${loop(6.4)}-18.3*${loop(6.4)}^2)`, y2: 448, col: 'rose', w: 4, at: 3 }, txt(90, 408, 'steady force backwards: slows down evenly', { at: 3, col: 'gold2' }) ] },
        { k: 'draw', h: 'Everything that touches it, and gravity',
          n: "Here's the method, on a sled pulled by a rope. Ask only what acts on the sled. Gravity, straight down. The snow, straight up: the normal reaction. The rope, along itself. Friction, backwards. Notice the rope also lifts a little, so the snow has less to hold up. The normal reaction is not m g.",
          items: [
            { t: 'line', x1: 80, y1: 432, x2: 880, y2: 432, col: 'dim', w: 2, at: 0 },
            { t: 'art', x: 400, y: 420, paths: [{ d: 'M-90-70H90V-16H-90Z', fill: RED, col: 'ink' }, { d: 'M-112 10H84Q122 10 122-26M-70-16V10M70-16V10', col: 'ink', w: 4 }], at: 0 },
            { t: 'arrow', x1: 400, y1: 377, x2: 400, y2: 527, col: 'blue', w: 4, at: 2 }, txt(414, 510, '$mg$', { col: 'blue', px: 22, at: 2 }),
            { t: 'arrow', x1: 400, y1: 350, x2: 400, y2: 238, col: 'lime', w: 4, at: 3 }, txt(386, 250, '$N$', { col: 'lime', al: 'r', px: 22, at: 3 }),
            { t: 'arrow', x1: 490, y1: 370, x2: 670, y2: 244, col: 'gold', w: 4, at: 4 }, txt(684, 236, '$T$', { col: 'gold', px: 22, at: 4 }),
            { t: 'arrow', x1: 288, y1: 430, x2: 190, y2: 430, col: 'rose', w: 4, at: 5 }, txt(186, 406, '$f$', { col: 'rose', px: 22, at: 5 }),
            { t: 'line', x1: 490, y1: 370, x2: 670, y2: 370, col: 'gold', dash: [6, 6], w: 2, at: 6 }, { t: 'arrow', x1: 670, y1: 370, x2: 670, y2: 250, col: 'gold', w: 2.4, at: 6 },
            txt(684, 312, '$T\\sin\\theta$ lifts', { col: 'gold', at: 6 }), txt(600, 396, '$T\\cos\\theta$ pulls', { col: 'gold', al: 'l', at: 6 }),
            { t: 'angle', x: 490, y: 370, r: 54, a0: 0, a1: .61, col: 'gold', at: 6 }, txt(552, 350, '$\\theta$', { col: 'gold', at: 6 }),
            txt(90, 140, '$N = mg - T\\sin\\theta$', { col: 'lime', px: 24, at: 7 }) ] },
        { k: 'calc', h: 'The sled, with numbers', q: 'An $18\\,\\text{kg}$ sled is pulled over level snow by a rope at $35^\\circ$ above the horizontal with tension $70\\,\\text{N}$. The coefficient of kinetic friction is $0.15$. Find its acceleration. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'An eighteen kilogram sled is pulled by a seventy newton rope, thirty five degrees above level snow. The coefficient of kinetic friction is zero point one five. Find the acceleration.',
          fig: [
            { t: 'line', x1: 590, y1: 372, x2: 930, y2: 372, col: 'dim', w: 2 }, { t: 'art', x: 730, y: 364, s: .8, paths: [{ d: 'M-90-70H90V-16H-90Z', fill: RED, col: 'ink' }, { d: 'M-112 10H84Q122 10 122-26', col: 'ink', w: 4 }] },
            { t: 'arrow', x1: 802, y1: 326, x2: 912, y2: 249, col: 'gold', w: 3.4 }, txt(880, 232, '$70\\,\\text{N}$', { col: 'gold', al: 'c' }),
            { t: 'line', x1: 802, y1: 326, x2: 912, y2: 326, col: 'gold', dash: [5, 5], w: 1.8 }, txt(856, 312, '$35^\\circ$', { col: 'gold', px: 17 }),
            { t: 'arrow', x1: 730, y1: 330, x2: 730, y2: 462, col: 'blue', w: 3.4 }, txt(742, 448, '$176.6\\,\\text{N}$', { col: 'blue' }),
            { t: 'arrow', x1: 730, y1: 308, x2: 730, y2: 206, col: 'lime', w: 3.4, step: 0 }, txt(718, 205, '$136.4\\,\\text{N}$', { col: 'lime', al: 'r', step: 0 }),
            { t: 'arrow', x1: 640, y1: 370, x2: 590, y2: 370, col: 'rose', w: 3.4, step: 1 }, txt(600, 398, '$20.5\\,\\text{N}$', { col: 'rose', al: 'c', step: 1 }) ],
          steps: [
            { s: '$N = mg - T\\sin35^\\circ = 176.6 - 40.2 = 136.4\\,\\text{N}$', why: 'no acceleration vertically', n: 'Vertically nothing accelerates. So the normal reaction is the weight minus the lift from the rope: one hundred and thirty six newtons.' },
            { s: '$f = \\mu_k N = 0.15\\times136.4 = 20.5\\,\\text{N}$', why: 'it is sliding, so friction is kinetic', n: 'It is sliding, so friction is mu N: twenty point five newtons.' },
            { s: '$a = \\dfrac{70\\cos35^\\circ - 20.5}{18} = \\dfrac{57.3 - 20.5}{18} = 2.05\\,\\text{m s}^{-2}$', why: 'resultant force over mass', n: 'Forwards, fifty seven point three minus twenty point five, over eighteen. Two point zero five metres per second squared. With N as m g you would have said one point seven one.' } ] },
        { k: 'q', q: 'A book lies at rest on a table. By Newton\'s third law, the partner of the book\'s weight is',
          qn: "A book lies at rest on a table. What is the third law partner of the book's weight?",
          o: ['the normal reaction of the table on the book', 'the pull of the book on the Earth', 'the push of the book on the table', 'there is none: the forces balance'], c: 1, a: 'The pull of the book on the Earth',
          w: ['Weight is "Earth pulls book". Swap the names: "book pulls Earth"', 'The normal reaction acts on the same body and is a different kind of force', 'They are equal here only because $a = 0$; in a lift starting upwards they are not', '"Book pushes table" is the partner of the normal reaction'],
          an: "The book pulling the Earth. Weight means Earth pulls book, so swap the names. The normal reaction is tempting: equal and opposite, here. But it acts on the same body, and in a lift that's speeding up it isn't even equal." },
      ] },

      { t: 'Friction does only what it must', sub: 'And no more than mu N', s: [
        { k: 'draw', h: 'Friction matches your push',
          n: "A twenty five kilogram box on a rough floor. Start pushing, gently, and push harder and harder. Nothing happens, because friction matches you, newton for newton. But it has a limit, mu s times N: here, ninety eight newtons. Go past it, and friction drops to seventy four, and off it goes.",
          items: [
            { t: 'line', x1: 50, y1: 401, x2: 500, y2: 401, col: 'dim', w: 2, at: 0 },
            { t: 'art', x: 180, y: 400, paths: box(90, 84, BROWN, 'gold2'), at: 0, until: 4 },
            { t: 'arrow', x1: 225, y1: 350, x2: `(226+10.9*${S('t', 0, 9)})`, y2: 350, col: 'gold', w: 5, at: 1, until: 4, dur: .1 }, { t: 'arrow', x1: 135, y1: 392, x2: `(134-10.9*${S('t', 0, 9)})`, y2: 392, col: 'rose', w: 5, at: 1, until: 4, dur: .1 },
            { t: 'art', x: `(180+${S('11*t^2', 0, 150)})`, y: 400, paths: box(90, 84, BROWN, 'gold2'), at: 4, dur: .1 },
            { t: 'arrow', x1: `(225+${S('11*t^2', 0, 150)})`, y1: 350, x2: `(335+${S('11*t^2', 0, 150)})`, y2: 350, col: 'gold', w: 5, at: 4, dur: .1 }, { t: 'arrow', x1: `(135+${S('11*t^2', 0, 150)})`, y1: 392, x2: `(61+${S('11*t^2', 0, 150)})`, y2: 392, col: 'rose', w: 5, at: 4, dur: .1 },
            txt(262, 300, 'push', { col: 'gold', al: 'c', at: 1 }), txt(92, 440, 'friction', { col: 'rose', al: 'c', at: 2 }),
            txt(60, 150, '$m = 25\\,\\text{kg}$', { at: 0 }), txt(60, 182, '$\\mu_s = 0.40,\\quad \\mu_k = 0.30$', { at: .4 }), txt(60, 214, '$N = mg = 245\\,\\text{N}$', { col: 'lime', at: 3 }),
            { t: 'graph', x: 600, y: 160, w: 300, h: 290, xr: [0, 150], yr: [0, 120], xt: [[50, '50'], [100, '100']], yt: [[50, '50'], [100, '100']], fns: [{ f: `x*(1-${after('x', 98.1)})+73.6*${after('x', 98.1)}`, col: 'rose' }], at: 1, dur: .6, trace: { x: `(10.9*${S('t', 0, 9)})` }, until: 4 },
            { t: 'graph', x: 600, y: 160, w: 300, h: 290, xr: [0, 150], yr: [0, 120], xt: [[50, '50'], [100, '100']], yt: [[50, '50'], [100, '100']], fns: [{ f: `x*(1-${after('x', 98.1)})+73.6*${after('x', 98.1)}`, col: 'rose' }], at: 4, dur: .1, trace: { x: `(99+${S('6*t', 0, 11)})` } },
            txt(606, 130, 'friction / N', { col: 'rose', at: 1 }), txt(900, 490, 'push / N', { col: 'gold', al: 'r', at: 1 }),
            txt(60, 246, '$\\mu_sN = 98\\,\\text{N}$', { col: 'gold2', at: 3.4 }), txt(806, 196, '$98\\,\\text{N}$', { col: 'gold2', at: 3.4 }), txt(846, 300, '$74\\,\\text{N}$', { col: 'gold2', at: 4.6 }) ] },
        { k: 'q', q: 'A $12\\,\\text{kg}$ box rests on a floor with $\\mu_s = 0.50$. A horizontal push of $40\\,\\text{N}$ does not move it. Take $g = 9.81\\,\\text{m s}^{-2}$. The friction force on the box is',
          qn: 'A twelve kilogram box rests on a floor. Mu s is zero point five zero. You push with forty newtons, and it does not move. How big is the friction?',
          o: ['$0$', '$18.9\\,\\text{N}$', '$40\\,\\text{N}$', '$58.9\\,\\text{N}$'], c: 2, a: '$40\\,\\text{N}$',
          w: ['It stays at rest, so the forces balance: $f = 40\\,\\text{N}$', '$\\mu_sN = 58.9\\,\\text{N}$ is the most friction could be, not what it is', '$18.9\\,\\text{N}$ is how much is still in reserve', '$0$ would leave the push unopposed, and the box would move'],
          an: "Forty newtons. It isn't accelerating, so friction equals the push, and that's the whole calculation. Fifty eight point nine is mu s N, the limit it hasn't reached." },
        { k: 'draw', h: 'Tilt the plank until it slips',
          n: "Now a block on a plank, and tilt the plank slowly. The weight stays the same, but the part of it along the slope grows. Friction grows to match. At one particular angle friction runs out, and the block goes. Measure that angle and you've measured mu s, with no newton meter at all.",
          items: [
            { t: 'line', x1: 80, y1: 504, x2: 880, y2: 504, col: 'dim', w: 2, at: 0 },
            ...plank('(0*t)', '470', '0', 0, 1), ...plank(tilt, '470', `(112*sin${tilt})`, 1, 3), ...plank(`(${TH.toFixed(5)}+0*t)`, slid, '31', 3),
            txt(90, 130, 'weight, and its part along the slope', { col: 'blue', at: 1 }), txt(90, 160, 'friction, up the slope', { col: 'rose', at: 2 }), txt(90, 190, 'normal reaction', { col: 'lime', at: 1 }),
            { t: 'angle', x: HX, y: HY, r: 120, a0: 0, a1: TH, col: 'violet', at: 3 }, txt(284, 468, '$\\theta$', { col: 'violet', px: 22, at: 3 }),
            txt(90, 240, '$\\tan\\theta_{\\max} = \\mu_s$', { px: 26, col: 'gold2', at: 4 }) ] },
        { k: 'eq', h: 'Why the mass drops out', lines: ['N = mg\\cos\\theta', 'mg\\sin\\theta = \\mu_s\\,mg\\cos\\theta', '\\tan\\theta_{\\max} = \\mu_s', 'a = g(\\sin\\theta - \\mu_k\\cos\\theta)'], box: 2, at: [0, 1, 1.6, 3], note: 'The last line is for sliding down. Sliding up, friction points down the slope too, so the two terms add.',
          n: 'Into the slope, nothing moves, so N is m g cosine theta. At the limit, m g sine theta equals mu s times that. The m g cancels, so a fridge and a matchbox slip at the same angle. Once it slides, what is left over accelerates it.' },
      ] },

      { t: 'One string, two bodies', sub: 'A diagram each, then add', s: [
        { k: 'draw', h: 'What does the string pull with?',
          n: "A block on a table, tied to one hanging over the edge. Draw each body alone. The block has the tension forwards and friction back. The hanging one has its weight down, and the same tension up. Let go, and the hanging one speeds up downwards. So the tension is less than its weight.",
          items: [
            { t: 'line', x1: 60, y1: 251, x2: 590, y2: 251, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 575, y1: 251, x2: 575, y2: 520, col: 'dim', w: 2, at: 0 }, { t: 'circle', x: 600, y: 240, r: 24, col: 'ink', w: 3, at: 0 },
            ...table('(0*t)', { at: 0, until: 4 }), ...table(`(14*${S(loop(3.6), 0, 2)}^2)`, { at: 4, dur: .1 }),
            txt(200, 216, '$m_1$', { al: 'c', px: 22, at: 0, until: 4 }), txt(330, 186, '$T$', { col: 'gold', px: 22, at: 2, until: 4 }), txt(100, 216, '$\\mu_km_1g$', { col: 'rose', al: 'c', at: 2, until: 4 }),
            txt(676, 366, '$m_2$', { px: 22, at: 0, until: 4 }), txt(642, 290, '$T$', { col: 'gold', px: 22, at: 3, until: 4 }), txt(642, 464, '$m_2g$', { col: 'blue', px: 22, at: 3, until: 4 }),
            txt(690, 150, '$T - \\mu_km_1g = m_1a$', { at: 2.2, px: 19 }), txt(690, 190, '$m_2g - T = m_2a$', { at: 3.3, px: 19 }), txt(690, 240, '$T < m_2g$', { at: 5, px: 24, col: 'gold2' }) ] },
        { k: 'calc', h: 'Acceleration first, tension second', q: 'The block on the table is $5.0\\,\\text{kg}$ with $\\mu_k = 0.20$. The hanging block is $3.0\\,\\text{kg}$. The string is light and the pulley smooth. Find the acceleration and the tension. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'Put five kilograms on the table, with mu k zero point two zero, and hang three. Find the acceleration and the tension.',
          fig: [
            { t: 'line', x1: 570, y1: 241, x2: 800, y2: 241, col: 'ink', w: 3 }, { t: 'circle', x: 812, y: 230, r: 18, col: 'ink' }, { t: 'art', x: 650, y: 240, paths: box(84, 56, STEEL, 'ink') }, { t: 'art', x: 830, y: 410, paths: box(64, 60, BROWN, 'gold2') },
            { t: 'line', x1: 692, y1: 212, x2: 812, y2: 212, w: 2.2 }, { t: 'line', x1: 830, y1: 230, x2: 830, y2: 350, w: 2.2 }, txt(650, 213, '$5.0\\,\\text{kg}$', { al: 'c' }), txt(830, 381, '$3.0\\,\\text{kg}$', { al: 'c' }),
            { t: 'arrow', x1: 608, y1: 234, x2: 576, y2: 234, col: 'rose', w: 3.4 }, txt(590, 262, '$9.81\\,\\text{N}$', { col: 'rose', al: 'c', px: 17, step: 0 }), { t: 'arrow', x1: 830, y1: 410, x2: 830, y2: 480, col: 'blue', w: 3.4 }, txt(842, 470, '$29.4\\,\\text{N}$', { col: 'blue', px: 17, step: 0 }),
            { t: 'arrow', x1: 870, y1: 300, x2: 870, y2: 350, col: 'violet', w: 3, step: 1 }, txt(880, 326, '$2.45$', { col: 'violet', px: 17, step: 1 }), { t: 'arrow', x1: 830, y1: 350, x2: 830, y2: 296, col: 'gold', w: 4, step: 2 }, txt(818, 310, '$22.1\\,\\text{N}$', { col: 'gold', al: 'r', px: 17, step: 2 }) ],
          steps: [
            { s: 'Add: $m_2g - \\mu_km_1g = (m_1 + m_2)a$', why: '$T$ pulls one forwards and the other back, so it cancels', n: 'Add the two equations. The tension cancels, leaving twenty nine point four newtons forwards, and nine point eight back.' },
            { s: '$a = \\dfrac{(3.0 - 0.20\\times5.0)(9.81)}{8.0} = 2.45\\,\\text{m s}^{-2}$', why: 'both masses are being accelerated', n: 'Divide by all eight kilograms, because both are being moved. Two point four five.' },
            { s: '$T = m_2(g - a) = 3.0(9.81 - 2.45) = 22.1\\,\\text{N}$', why: 'go back to one body', n: 'For the tension, go back to one body, the hanging one. Twenty two point one newtons, safely under its weight.' } ] },
        { k: 'q', q: 'A $50\\,\\text{kg}$ student stands on scales in a lift that is moving upwards and slowing down at $1.5\\,\\text{m s}^{-2}$. Take $g = 9.81\\,\\text{m s}^{-2}$. The scales read',
          qn: 'A fifty kilogram student stands on scales in a lift. The lift is going up, and slowing down, at one point five metres per second squared. What do the scales show?',
          o: ['$75\\,\\text{N}$', '$416\\,\\text{N}$', '$491\\,\\text{N}$', '$566\\,\\text{N}$'], c: 1, a: '$N = m(g + a) = 50(9.81 - 1.5) = 416\\,\\text{N}$',
          fig: [ { t: 'rect', x: 660, y: 110, w: 190, h: 400, col: 'dim' }, { t: 'art', x: 755, y: `(480-90*${S('t', 0, 3.3)}+13.5*${S('t', 0, 3.3)}^2)`, paths: [{ d: 'M-78 0V-190H78V0Z', col: 'ink', w: 3 }, { d: 'M-36-4V-16H36V-4Z', fill: STEEL, col: 'ink' }, { d: circ(0, -142, 17), fill: 'gold2' }, { d: 'M-20-16V-90Q-20-120 0-120Q20-120 20-90V-16Z', fill: RED }] },
            { t: 'arrow', x1: 890, y1: 420, x2: 890, y2: 340, col: 'gold2' }, txt(902, 360, '$v$', { col: 'gold2', px: 22 }), { t: 'arrow', x1: 890, y1: 180, x2: 890, y2: 250, col: 'violet' }, txt(902, 235, '$a$', { col: 'violet', px: 22 }) ],
          w: ['Going up but slowing: the acceleration points down, $a = -1.5$', '$N - mg = ma$, so $N$ is less than $mg$', '$566\\,\\text{N}$ takes the direction of motion for the direction of $a$', '$491\\,\\text{N}$ is the weight, and $75\\,\\text{N}$ is only $ma$'],
          an: 'Four hundred and sixteen newtons. It moves up, but slowing means the acceleration points down, so the scales push with less than the weight. Five hundred and sixty six comes from looking at which way it moves. Scales do not care.' },
        { k: 'draw', h: 'When the string has to go round twice',
          n: "Here's how an Olympiad spoils that. Hang block B from a moving pulley. When B drops a metre, both strands get a metre longer, so A has to give up two. Twice as far means twice the acceleration. And two strands hold B, so it feels two T.",
          items: [
            { t: 'line', x1: 60, y1: 231, x2: 428, y2: 231, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 410, y1: 231, x2: 410, y2: 520, col: 'dim', w: 2, at: 0 }, { t: 'circle', x: 440, y: 216, r: 24, col: 'ink', w: 3, at: 0 }, { t: 'line', x1: 500, y1: 128, x2: 570, y2: 128, col: 'ink', w: 5, at: 0 },
            ...[['0*t', 0, 2], [`(9*${S(loop(4), 0, 3)}^2)`, 2, null]].flatMap(([D, at, until]) => { const o = { at, until: until || undefined, dur: at ? .1 : .8 }; return [
              { t: 'art', x: `(130+2*${D})`, y: 230, paths: box(84, 62, STEEL, 'ink'), ...o }, rope(`(172+2*${D})`, 192, 440, 192, o), rope(464, 216, 464, `(300+${D})`, o), rope(536, 128, 536, `(300+${D})`, o),
              { t: 'circle', x: 500, y: `(300+${D})`, r: 36, col: 'ink', w: 3, ...o }, rope(500, `(300+${D})`, 500, `(362+${D})`, o), { t: 'art', x: 500, y: `(424+${D})`, paths: box(84, 62, BROWN, 'gold2'), ...o },
              { t: 'arrow', x1: 464, y1: `(290+${D})`, x2: 464, y2: `(238+${D})`, col: 'gold', w: 5, ...o }, { t: 'arrow', x1: 536, y1: `(290+${D})`, x2: 536, y2: `(238+${D})`, col: 'gold', w: 5, ...o } ]; }),
            txt(70, 140, '$A$', { px: 22, at: 0 }), txt(556, 420, '$B$', { px: 22, at: 0 }),
            txt(620, 170, '$x + 2y$ stays fixed', { at: 2, px: 20 }), txt(620, 220, '$a_A = 2a_B$', { at: 3, px: 24, col: 'violet' }), txt(620, 285, '$T = m_A(2a_B)$', { at: 4, px: 20, col: 'gold' }), txt(620, 325, '$m_Bg - 2T = m_Ba_B$', { at: 4.3, px: 20 }), txt(620, 395, '$a_B = \\dfrac{m_B\\,g}{m_B + 4m_A}$', { at: 4.7, px: 22, col: 'gold2' }) ] },
      ] },

      { t: 'Now draw round both', sub: 'Where momentum comes from', s: [
        { k: 'draw', h: 'The two forces in a collision',
          n: "So far, one body at a time. Now watch two collide. A pushes B, and B pushes A. By the third law those pushes match at every instant, however lopsided the masses. So the areas under the graphs match too. And that area is exactly what changes momentum.",
          items: [
            { t: 'line', x1: 60, y1: 241, x2: 930, y2: 241, col: 'dim', w: 2, at: 0 },
            { t: 'art', x: cA, y: 240, paths: cart(110, 62, STEEL, 'ink'), at: 1 }, { t: 'art', x: cB, y: 240, paths: cart(92, 42, RED, 'ink'), at: 1 },
            rope(`(${cB}-46-(50+${gap}-abs(50-${gap}))/2)`, 212, `(${cB}-46)`, 212, { at: 1, w: 7, col: 'dim' }),
            { t: 'arrow', x1: `(${cA}-10)`, y1: 150, x2: `(${cA}-10-${push})`, y2: 150, col: 'rose', w: 5, at: 1, dur: .1 }, { t: 'arrow', x1: `(${cB}+10)`, y1: 150, x2: `(${cB}+10+${push})`, y2: 150, col: 'gold', w: 5, at: 1, dur: .1 },
            txt(70, 128, '$A$: $2\\,\\text{kg}$', { at: 1, col: 'blue' }), txt(890, 128, '$B$: $1\\,\\text{kg}$', { at: 1, col: 'rose', al: 'r' }),
            { t: 'graph', x: 180, y: 300, w: 600, h: 200, xr: [0, 5], yr: [-1.2, 1.2], fns: [{ f: pulse('1'), col: 'gold', fill: 'rgba(232,189,98,.22)' }], trace: { x: u5 }, at: 1, dur: .4 },
            { t: 'graph', x: 180, y: 300, w: 600, h: 200, xr: [0, 5], yr: [-1.2, 1.2], fns: [{ f: pulse('-1'), col: 'rose', fill: 'rgba(229,140,122,.22)' }], trace: { x: u5 }, at: 1, dur: .4 },
            txt(166, 300, 'force', { al: 'r', col: 'dim', at: 1 }), txt(802, 400, 'time', { col: 'dim', at: 1 }), txt(560, 325, 'on $B$', { col: 'gold', at: 3 }), txt(560, 480, 'on $A$', { col: 'rose', at: 3 }),
            txt(620, 350, 'area $= +J$', { col: 'gold', at: 4 }), txt(620, 455, 'area $= -J$', { col: 'rose', at: 4 }) ] },
        { k: 'eq', h: 'Impulse, and what cannot change', lines: ['\\vec p = m\\vec v, \\qquad \\vec F = \\dfrac{d\\vec p}{dt}', '\\vec J = \\int\\vec F\\,dt = \\Delta\\vec p', '\\Delta\\vec p_A = -\\Delta\\vec p_B', '\\vec p_A + \\vec p_B = \\text{constant} \\quad\\text{if } \\vec F_{\\text{ext}} = 0'], box: 3, at: [0, 1, 2, 3], note: 'A short, hard knock counts too: friction and gravity have no time to add much impulse.',
          n: "Momentum is mass times velocity, and the resultant force is how fast it changes. Add that up over time and you get the impulse. Whatever A loses, B gains. Draw the boundary round both, and the total can't change unless something outside pushes." },
        { k: 'draw', h: 'Same area, different damage',
          n: "Your head is about five kilograms. In a crash at fourteen metres per second it has to lose seventy newton seconds. That is not negotiable. Against the steering wheel it takes ten milliseconds, and the peak is fourteen thousand newtons. An air bag takes seventy. The area is the same, so the peak drops to two thousand.",
          items: [
            { t: 'graph', x: 130, y: 140, w: 620, h: 330, xr: [0, 90], yr: [0, 15], xt: [[20, '20'], [40, '40'], [60, '60'], [80, '80']], yt: [[2, '2'], [14, '14']], fns: [], at: 0, dur: .8 },
            txt(140, 112, 'force / kN', { col: 'dim', at: 0 }), txt(770, 470, 'time / ms', { col: 'dim', at: 0 }),
            txt(540, 150, '$\\Delta p = 5.0\\times14 = 70\\,\\text{N s}$', { at: 1, px: 21, col: 'gold2' }),
            { t: 'graph', x: 130, y: 140, w: 620, h: 330, xr: [0, 90], yr: [0, 15], fns: [{ f: '14*(1-abs(x-15)/5)', a: 10, b: 20, col: 'rose', fill: 'rgba(229,140,122,.3)' }], at: 3, dur: 1.4, trace: { x: '(10+10*(t/3-floor(t/3)))' } },
            txt(286, 215, 'steering wheel', { col: 'rose', at: 3, px: 20 }), txt(286, 245, '$14\\,000\\,\\text{N}$', { col: 'rose', at: 3.5, px: 20 }),
            { t: 'graph', x: 130, y: 140, w: 620, h: 330, xr: [0, 90], yr: [0, 15], fns: [{ f: '2*(1-abs(x-45)/35)', a: 10, b: 80, col: 'lime', fill: 'rgba(200,226,120,.28)' }], at: 4, dur: 2, trace: { x: '(10+70*(t/5-floor(t/5)))' } },
            txt(440, 380, 'air bag: $2000\\,\\text{N}$', { col: 'lime', at: 5, px: 20, al: 'c' }), txt(540, 190, 'both areas: $70\\,\\text{N s}$', { at: 5, px: 20 }) ] },
        { k: 'q', q: 'A $0.25\\,\\text{kg}$ ball hits a wall at $14\\,\\text{m s}^{-1}$ and comes straight back at $10\\,\\text{m s}^{-1}$. The size of its change in momentum is',
          qn: 'A quarter kilogram ball hits a wall at fourteen metres per second, and comes straight back at ten. How big is its change in momentum?',
          o: ['$1.0\\,\\text{N s}$', '$2.5\\,\\text{N s}$', '$3.5\\,\\text{N s}$', '$6.0\\,\\text{N s}$'], c: 3, a: '$0.25\\,(14 + 10) = 6.0\\,\\text{N s}$',
          w: ['Take "away from the wall" as positive: $-14$ becomes $+10$, a change of $24\\,\\text{m s}^{-1}$', '$1.0\\,\\text{N s}$ subtracts the speeds and forgets that the direction turned round', '$3.5\\,\\text{N s}$ only stops it, $2.5\\,\\text{N s}$ only sends it back: the wall does both'],
          an: 'Six newton seconds. Velocity goes from minus fourteen to plus ten, and that is a change of twenty four. One newton second forgets the turn. The wall has to stop it, and then throw it back.' },
      ] },

      { t: 'Momentum, plus one more fact', sub: 'Every collision question there is', s: [
        { k: 'draw', h: 'Three collisions, one law',
          n: "Momentum gives one equation, and a collision has two unknowns. So you always need one more fact. Equal carts, perfectly springy: they swap velocities. The same carts with glue: both go on at half speed, and half the kinetic energy is gone. Heavy into light, springy: the light one leaves faster than anything came in.",
          items: [
            ...lane(215, 2, 80, 80, 400, 0, 100), ...lane(345, 3, 80, 80, 400, 50, 50), ...lane(480, 4, 110, 70, 410, 33.33, 133.33),
            txt(70, 145, 'equal, elastic: velocities swap', { col: 'gold2', at: 2 }), txt(890, 145, 'kinetic energy kept: $100\\%$', { al: 'r', at: 2.3 }),
            txt(70, 275, 'equal, stick: half the speed', { col: 'gold2', at: 3 }), txt(890, 275, 'kept: $50\\%$', { al: 'r', col: 'rose', at: 3.5 }),
            txt(70, 408, '$2m$ into $m$, elastic: $\\frac13u$ and $\\frac43u$', { col: 'gold2', at: 4 }), txt(890, 408, 'kept: $100\\%$', { al: 'r', at: 4.4 }) ] },
        { k: 'eq', h: 'The one line worth remembering', lines: ['m_1(u_1 - v_1) = m_2(v_2 - u_2)', 'm_1(u_1^2 - v_1^2) = m_2(v_2^2 - u_2^2)', 'u_1 + v_1 = u_2 + v_2', 'v_2 - v_1 = e\\,(u_1 - u_2)'], box: 3, at: [0, .6, 1.2, 2.5], note: '$e = 1$ elastic, $e = 0$ they stick. A bouncing ball: $e = \\sqrt{h\'/h}$.',
          n: "Write momentum, write kinetic energy, and divide one by the other. The squares vanish. What's left says they separate as fast as they approached. Real things manage a fraction e of that, from steel balls down to wet clay." },
        { k: 'draw', h: 'How fast was the bullet?',
          n: "How do you time a bullet with a ruler? Fire it into a hanging block. In the hit, momentum is kept, while nearly all the kinetic energy turns into heat and splinters. Then the block swings. Now gravity and the strings pull, so momentum is no use, but energy is kept. Two stages, two different laws.",
          items: [
            { t: 'line', x1: 440, y1: 128, x2: 680, y2: 128, col: 'ink', w: 5, at: 0 },
            ...[-46, 46].map(d => rope(560 + d, 130, 560 + d, 340, { at: 0, until: 3 })), { t: 'art', x: 560, y: 420, paths: box(130, 80, BROWN, 'gold2'), at: 0, until: 3 },
            { t: 'art', x: `(110+${S(`700*${loop(2.6)}`, 0, 440)})`, y: 380, paths: [{ d: 'M-16-7H4Q18-7 20 0Q18 7 4 7H-16Z', fill: 'gold2', col: 'ink', w: 1.6 }], at: 1, until: 3 },
            ...[-46, 46].map(d => rope(560 + d, 130, `(${px}+${d})`, `(${py}-40)`, { at: 3, dur: .1 })), { t: 'art', x: px, y: `(${py}+40)`, paths: box(130, 80, BROWN, 'gold2'), at: 3, dur: .1 },
            { t: 'art', x: `(${px}-10)`, y: py, paths: [{ d: 'M-16-7H4Q18-7 20 0Q18 7 4 7H-16Z', fill: 'gold2', col: 'ink', w: 1.6 }], at: 3, dur: .1 },
            { t: 'path', pts: [[653, 269], [783, 269], [783, 349], [653, 349]], close: true, col: 'dim', dash: [6, 6], w: 1.8, at: 3.5 },
            { t: 'line', x1: 625, y1: 420, x2: 850, y2: 420, col: 'dim', dash: [4, 6], w: 1.4, at: 3.5 }, { t: 'line', x1: 783, y1: 349, x2: 850, y2: 349, col: 'dim', dash: [4, 6], w: 1.4, at: 3.5 }, { t: 'brace', x1: 836, y1: 349, x2: 836, y2: 420, at: 3.5 }, txt(850, 385, '$h$', { px: 22, at: 3.5 }),
            txt(70, 180, '1  the hit: momentum', { col: 'gold2', at: 2 }), txt(70, 220, '$mv = (m + M)V$', { px: 22, at: 2 }), txt(70, 430, '2  the swing: energy', { col: 'lime', at: 4 }), txt(70, 470, '$\\tfrac12(m + M)V^2 = (m + M)gh$', { px: 22, at: 4 }) ] },
        { k: 'tip', warn: true, h: 'The one-line ballistic pendulum', wrong: '$\\tfrac12mv^2 = (m + M)gh$', strikeAt: 2,
          p: 'Only $\\dfrac{m}{m + M}$ of the kinetic energy survives the hit. A $12\\,\\text{g}$ bullet in a $1.8\\,\\text{kg}$ block keeps $0.66\\%$.',
          n: "The tempting shortcut goes straight from the bullet's kinetic energy to the height. So tidy. And wrong. For a twelve gram bullet in a one point eight kilogram block, less than one percent of the energy survives the hit." },
        { k: 'draw', h: 'A right angle, every time',
          n: "One beautiful special case. A puck hits an identical puck, off centre, and elastically. Momentum says the two final velocities add up, as arrows, to the first one. Energy says their squares add up as well. That's Pythagoras. So the triangle has a right angle, and the pucks always leave at ninety degrees.",
          items: [
            { t: 'line', x1: 70, y1: 330, x2: 430, y2: 330, col: 'dim', dash: [6, 7], w: 1.6, at: 1 },
            { t: 'line', x1: 431, y1: 330, x2: 700, y2: 174.7, col: 'dim', dash: [6, 7], w: 1.6, at: 4 }, { t: 'line', x1: 453, y1: 368, x2: 540, y2: 518.7, col: 'dim', dash: [6, 7], w: 1.6, at: 4 },
            { t: 'circle', x: `(119+130*${tb}+112.6*0.866*${ta})`, y: `(330-112.6*0.5*${ta})`, r: 22, col: 'ink', fill: STEEL, at: 1 }, { t: 'circle', x: `(453+65*0.5*${ta})`, y: `(368+65*0.866*${ta})`, r: 22, col: 'ink', fill: RED, at: 1 },
            { t: 'arrow', x1: 690, y1: 420, x2: 890, y2: 420, col: 'gold2', w: 4, at: 2 }, txt(790, 446, '$\\vec u$', { col: 'gold2', al: 'c', px: 24, at: 2 }), { t: 'arrow', x1: 690, y1: 420, x2: 840, y2: 333.4, col: 'blue', w: 4, at: 2.3 }, txt(744, 354, '$\\vec v_1$', { col: 'blue', al: 'c', px: 24, at: 2.3 }), { t: 'arrow', x1: 840, y1: 333.4, x2: 890, y2: 420, col: 'rose', w: 4, at: 2.6 }, txt(890, 368, '$\\vec v_2$', { col: 'rose', px: 24, at: 2.6 }),
            txt(690, 490, '$u^2 = v_1^2 + v_2^2$', { px: 22, at: 3 }), { t: 'path', pts: [[826.1, 341.4], [834.1, 355.3], [848, 347.3]], col: 'lime', w: 2.6, at: 5 }, txt(840, 300, '$90^\\circ$', { col: 'lime', al: 'c', px: 24, at: 5 }) ] },
        { k: 'q', q: 'A puck moving at $4.0\\,\\text{m s}^{-1}$ hits an identical puck at rest, elastically and off centre. It leaves at $30^\\circ$ to its first direction. The struck puck leaves at',
          qn: 'A puck at four metres per second hits an identical one at rest, elastically. It leaves at thirty degrees to its old path. How fast does the other one go?',
          o: ['$0.54\\,\\text{m s}^{-1}$', '$2.0\\,\\text{m s}^{-1}$', '$3.5\\,\\text{m s}^{-1}$', '$4.0\\,\\text{m s}^{-1}$'], c: 1, a: '$v_2 = 4.0\\sin30^\\circ = 2.0\\,\\text{m s}^{-1}$, at $60^\\circ$ on the other side',
          w: ['$\\vec v_1 \\perp \\vec v_2$, with $\\vec u$ as the hypotenuse', '$v_1 = 4.0\\cos30^\\circ = 3.5\\,\\text{m s}^{-1}$ is the first puck', '$0.54\\,\\text{m s}^{-1}$ subtracts speeds ($4.0 - 3.46$): momentum adds as arrows, not as numbers', '$4.0\\,\\text{m s}^{-1}$ would leave no energy for the first puck'],
          an: 'Two metres per second, at sixty degrees on the other side. Four is the hypotenuse, so the sides are four cosine thirty, and four sine thirty. Three point five is the first puck. And speeds do not simply subtract.' },
      ] },

      { t: 'Change your seat', sub: 'The nine metres, explained', s: [
        { k: 'draw', h: 'Sit on the basketball',
          n: "Back to the two balls. The basketball bounces first, so it's going up at speed u. It meets the tennis ball, still coming down at u. Now sit on the basketball. The tennis ball arrives at two u, and bounces off at two u. Step back onto the floor and add your own u. Three u. And height goes as speed squared.",
          items: [
            { t: 'line', x1: 490, y1: 110, x2: 490, y2: 450, col: 'dim', dash: [6, 8], w: 1.6, at: 3 },
            txt(310, 118, 'from the floor', { col: 'gold2', al: 'c', at: 0 }), txt(810, 118, 'riding the basketball', { col: 'gold2', al: 'c', at: 3 }),
            { t: 'art', x: 140, y: `(472-45*${us})`, paths: bask(50), at: 1 }, { t: 'art', x: 140, y: `(260+45*${pre}-135*${post})`, paths: tenn(17), at: 1 },
            { t: 'arrow', x1: 212, y1: `(472-45*${us})`, x2: 212, y2: `(442-45*${us})`, col: 'gold', w: 4, at: 1 }, { t: 'arrow', x1: 176, y1: `(260+45*${pre}-135*${post})`, x2: 176, y2: `(260+45*${pre}-135*${post}+30-120*${after(us, 1.6)})`, col: 'lime', w: 4, at: 1 },
            txt(238, 400, 'basketball: $u$ up', { col: 'gold', at: 2 }), txt(238, 260, 'tennis ball: $u$ down', { col: 'lime', at: 2 }),
            { t: 'art', x: 680, y: 400, paths: bask(50), at: 3 }, { t: 'art', x: 680, y: `(189+90*${pre}-90*${post}*1.3)`, paths: tenn(17), at: 4 },
            { t: 'arrow', x1: 715, y1: `(189+90*${pre}-117*${post})`, x2: 715, y2: `(189+90*${pre}-117*${post}+60-120*${after(us, 1.6)})`, col: 'lime', w: 4, at: 4 },
            txt(765, 230, '$2u$ in', { col: 'lime', px: 22, at: 4 }), txt(765, 270, '$2u$ out', { col: 'lime', px: 22, at: 4.5 }), txt(765, 400, 'at rest', { col: 'gold', at: 3.5 }),
            txt(238, 180, 'then $2u + u = 3u$', { col: 'lime', px: 22, at: 6 }), txt(570, 492, '$h = \\dfrac{v^2}{2g}$: three times the speed, nine times the height', { al: 'c', px: 21, col: 'gold2', at: 7 }) ] },
        { k: 'calc', h: 'With real balls', q: 'A $0.058\\,\\text{kg}$ tennis ball rests on a $0.60\\,\\text{kg}$ basketball. The pair is dropped $1.0\\,\\text{m}$. Treat every bounce as elastic, one after the other, and ignore the size of the balls. How high does the tennis ball go? Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'Nine metres needs an infinitely heavy basketball. Take real ones: fifty eight grams on six hundred, dropped one metre, every bounce elastic. How high?',
          fig: [ { t: 'art', x: 760, y: 400, paths: bask(56) }, { t: 'art', x: 760, y: 250, paths: tenn(20) }, { t: 'arrow', x1: 840, y1: 410, x2: 840, y2: 345, col: 'gold', w: 4 }, { t: 'arrow', x1: 840, y1: 225, x2: 840, y2: 290, col: 'lime', w: 4 }, txt(856, 375, '$u$', { px: 22, col: 'gold' }), txt(856, 260, '$u$', { px: 22, col: 'lime' }), txt(690, 400, '$M$', { px: 22, al: 'r' }), txt(725, 250, '$m$', { px: 22, al: 'r' }),
            { t: 'arrow', x1: 760, y1: 225, x2: 760, y2: 120, col: 'lime', w: 4, step: 2 }, txt(776, 140, '$v = 2.65u$', { col: 'lime', px: 20, step: 2 }) ],
          steps: [
            { s: '$u = \\sqrt{2gh} = 4.43\\,\\text{m s}^{-1}$', why: 'both fall the same metre; up is positive', n: 'Both fall a metre, so u is four point four three metres per second. Take up as positive.' },
            { s: '$Mu - mu = MV + mv$', why: 'momentum, as the balls meet', n: 'Momentum as they meet: big M u minus little m u before, big M V plus little m v after.' },
            { s: '$v - V = 2u \\;\\Rightarrow\\; v = \\dfrac{3M - m}{M + m}\\,u = 2.65u$', why: 'elastic: separate as fast as they approached', n: 'And the one more fact: they separate at the speed they approached, two u. Swap out big V, and v is three M minus m, over M plus m, times u. Two point six five u.' },
            { s: '$H = 2.65^2\\times1.0 = 7.0\\,\\text{m}$', why: '$H \\propto v^2$', n: 'Square it. Seven metres. Real bounces lose energy, so expect less. And who paid? The basketball, which comes back much lower than usual.' } ] },
        { k: 'tip', oly: true, h: 'The best seat: the centre of mass',
          p: '$K = \\tfrac12(m_1 + m_2)V^2 + \\tfrac12\\mu u_{\\text{rel}}^2$ with $\\mu = \\dfrac{m_1m_2}{m_1 + m_2}$. The first part is fixed by momentum. A collision can only take from the second: it loses $\\tfrac12\\mu(1 - e^2)u_{\\text{rel}}^2$.',
          n: "For Olympiad problems, ride with the centre of mass. Kinetic energy splits in two: the motion of the centre, and the motion relative to it. Momentum protects the first. A collision can only spend the second, and spends all of it when they stick." },
        { k: 'draw', h: 'A seat that accelerates',
          n: "One warning. If your seat accelerates, Newton's laws need a patch. A weight hangs from a car's roof. Accelerate, and it swings back and stays there. From inside, it's as if gravity had grown a backwards part. Add it in, and the string simply lines up with the total.",
          items: [
            { t: 'line', x1: 60, y1: 481, x2: 560, y2: 481, col: 'dim', w: 2, at: 2 }, { t: 'flow', pts: [[550, 500], [70, 500]], speed: 210, n: 9, col: 'dim', r: 3, at: 3 },
            { t: 'art', x: 310, y: 440, paths: [{ d: 'M-210 0V-130Q-205-150-180-152L-140-290Q-136-300-120-300H110Q130-300 138-288L185-160Q215-150 215-120V0Z', fill: 'rgba(63,106,134,.28)', col: 'ink', w: 3 }, { d: circ(-130, 8, 32) + circ(130, 8, 32), fill: '#16241e', col: 'ink', w: 3 }], at: 2 },
            rope(310, 142, 310, 322, { at: 2, until: 3 }), { t: 'circle', x: 310, y: 336, r: 15, col: 'ink', fill: RED, at: 2, until: 3 },
            { t: 'art', x: 310, y: 142, rot: '(20*(1-exp(-0.9*t)*cos(4*t)))', paths: [{ d: 'M0 0V180', col: 'ink', w: 2.4 }, { d: circ(0, 195, 15), fill: RED, col: 'ink' }], at: 3, dur: .1 },
            { t: 'arrow', x1: 420, y1: 380, x2: 520, y2: 380, col: 'violet', w: 4, at: 3 }, txt(440, 405, '$\\vec a_0$', { col: 'violet', px: 22, at: 3 }), { t: 'line', x1: 310, y1: 142, x2: 310, y2: 345, col: 'dim', dash: [5, 6], w: 1.5, at: 3.5 },
            { t: 'circle', x: 790, y: 270, r: 11, col: 'ink', fill: RED, at: 4 }, { t: 'arrow', x1: 790, y1: 270, x2: 790, y2: 420, col: 'blue', w: 4, at: 4 }, txt(804, 400, '$mg$', { col: 'blue', px: 22, at: 4 }), { t: 'arrow', x1: 790, y1: 420, x2: 735.4, y2: 420, col: 'violet', w: 4, at: 4.5 }, txt(762, 446, '$ma_0$', { col: 'violet', px: 22, al: 'c', at: 4.5 }),
            { t: 'line', x1: 790, y1: 270, x2: 735.4, y2: 420, col: 'gold2', dash: [6, 6], w: 2.4, at: 5 }, { t: 'arrow', x1: 790, y1: 270, x2: 844.6, y2: 120, col: 'gold', w: 4, at: 5 }, txt(858, 135, '$T$', { col: 'gold', px: 22, at: 5 }), txt(690, 500, '$\\tan\\phi = \\dfrac{a_0}{g}$', { px: 24, col: 'gold2', at: 5 }), { t: 'angle', x: 790, y: 270, r: 60, a0: -PI / 2 - .349, a1: -PI / 2, col: 'gold2', at: 5 }, txt(775, 348, '$\\phi$', { al: 'c', col: 'gold2', at: 5 }) ] },
      ] },

      { t: 'All of it in one question', sub: 'A ramp, a crash and a stopwatch', s: [
        { k: 'tip', h: 'What the mark scheme wants', p: 'One labelled diagram per body. Say which way is positive. Then: "total momentum is constant if no resultant external force acts". Without the condition, the mark is gone.',
          n: 'Two habits that earn marks. Write down which way is positive. And when you state conservation of momentum, include the condition: if no resultant external force acts.' },
        { k: 'xq', ctx: 'A $4.0\\,\\text{kg}$ crate slides from rest $3.0\\,\\text{m}$ down a ramp at $30^\\circ$, $\\mu_k = 0.20$. At the bottom it moves on to a smooth level floor without losing speed, hits a $2.0\\,\\text{kg}$ crate at rest, and the two lock together. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'A four kilogram crate slides from rest, three metres down a thirty degree ramp, with mu k zero point two zero. It runs on to a smooth floor, hits a two kilogram crate at rest, and they lock together.',
          parts: [
            { q: 'Find the acceleration down the ramp, and the speed at the bottom.', qn: 'Find the acceleration down the ramp, and the speed at the bottom.', m: 4,
              a: ['M1 $N = mg\\cos30^\\circ$', 'M1 $mg\\sin30^\\circ - \\mu_kmg\\cos30^\\circ = ma$', 'A1 $a = 9.81(0.500 - 0.173) = 3.21\\,\\text{m s}^{-2}$', 'A1 $v = \\sqrt{2as} = 4.39\\,\\text{m s}^{-1}$'],
              an: 'Marks for N equals m g cosine thirty, and for the equation along the ramp. Then three point two one, and four point three nine metres per second.' },
            { q: 'State the principle you need, and find the common speed after the hit.', qn: 'State the principle you need, and find their common speed.', m: 3,
              a: ['B1 Total momentum is constant if no resultant external force acts', 'M1 $4.0\\times4.39 = 6.0V$', 'A1 $V = 2.92\\,\\text{m s}^{-1}$'],
              an: 'One mark for the principle, with its condition. Then four times four point three nine equals six V, so V is two point nine two.' },
            { q: 'The hit lasts $20\\,\\text{ms}$. Find the average force on the $2.0\\,\\text{kg}$ crate.', qn: 'The hit lasts twenty milliseconds. Find the average force on the two kilogram crate.', m: 2,
              a: ['M1 $J = \\Delta p = 2.0\\times2.92 = 5.85\\,\\text{N s}$', 'A1 $F = \\dfrac{5.85}{0.020} = 292\\,\\text{N}$'], w: 'The force on the other crate is the same size, by the third law.',
              an: 'Its momentum goes from nothing to five point eight five newton seconds. Over twenty milliseconds, that is two hundred and ninety two newtons.' } ] },
        { k: 'sum', p: ['One body, every force on it: $\\sum\\vec F = m\\vec a$', '$f \\le \\mu_sN$ at rest, $f = \\mu_kN$ sliding, and $N$ is not always $mg$', 'Strings: one equation each, add to lose $T$, then go back for it', 'Round both bodies: $\\vec F_{\\text{ext}} = 0$ keeps $\\sum\\vec p$; area under $F$–$t$ is $\\Delta p$', 'Collision: momentum and one more fact, $v_2 - v_1 = e(u_1 - u_2)$'],
          n: "So, pick your body. Round one, count every force on it, and get m a. Friction gives what it must, up to mu N. Strings mean one equation each. Round two, the forces between them drop out, and momentum stays. Then ask for one more fact." },
      ] },
    ],
  });
})();
