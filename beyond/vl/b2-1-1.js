// BPhO Round 2, 1.1: How Round 2 works, and how to write a long solution. Colours: speed and the spinning wheel gold, energy lime, forces and mistakes rose, the bus and the second body blue, limits violet.
(function () {
  const C = { al: 'c' }, f1 = x => +x.toFixed(1), least = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`;
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o);
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  // a bus from the side, its steel wheel a flat slab under the floor; the origin is on the road
  const BUS = [{ d: 'M-130 -24L-130 -104Q-130 -116 -118 -116L112 -116Q128 -116 130 -98L132 -24Z', fill: 'blue', col: 'ink', w: 2.4 }, { d: 'M-118 -102L-72 -102L-72 -66L-118 -66ZM-62 -102L-16 -102L-16 -66L-62 -66ZM-6 -102L40 -102L40 -66L-6 -66ZM52 -102L118 -102L121 -62L52 -62Z', fill: '#16302a' }, { d: 'M-46 -42L46 -42L46 -26L-46 -26Z', fill: 'gold' },
    { d: 'M-102 -16A16 16 0 1 0 -70 -16A16 16 0 1 0 -102 -16Z', fill: '#16302a', col: 'ink', w: 3 }, { d: 'M70 -16A16 16 0 1 0 102 -16A16 16 0 1 0 70 -16Z', fill: '#16302a', col: 'ink', w: 3 }];
  // a disc with spokes, seen along its axle
  const disc = (r, c) => [{ d: `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, fill: 'rgba(232,200,110,.14)', col: c, w: 4 }, { d: `M0 0L${r} 0M0 0L${f1(-r / 2)} ${f1(r * .866)}M0 0L${f1(-r / 2)} ${f1(-r * .866)}`, col: c, w: 3 }, { d: 'M-6 0A6 6 0 1 0 6 0A6 6 0 1 0 -6 0Z', fill: 'ink' }];
  // the wedge (30 degrees, 1.5 times the mass of the block) slides one way, the block the other; it starts again every 5 s
  const TT = least('t-5*floor(t/5)', '4'), SS = `(15*${TT}^2)`;
  const wedge = (x, y, at) => [{ t: 'art', x: `${x}-0.346*${SS}`, y, paths: [{ d: 'M0 -180L0 0L312 0Z', fill: 'rgba(120,170,230,.28)', col: 'blue', w: 3 }], at }, { t: 'art', x: `${x}-0.346*${SS}+26+0.866*${SS}`, y: `${y}-165+0.5*${SS}`, rot: 30, paths: [{ d: 'M-22 0L-22 -36L22 -36L22 0Z', fill: 'gold', col: 'ink', w: 2 }], at }];
  // the clutch: both speeds meet after 1.25 s (5 s on the board)
  const U = least('t', '5'), AN1 = `200*(${U}-0.025*${U}^2+0.75*(t-${U}))`, AN2 = `200*(0.075*${U}^2+0.75*(t-${U}))`;
  const GX = '((x+1.25-abs(x-1.25))/2)';
  // the hill: how far the bus has come, as a share of the way
  const PR = least('0.12*t', '0.922');

  BVL.add('b2-1-1', {
    title: 'How Round 2 works, and how to write a long solution',
    intro: 'A bus with no engine, one long question about it, and two solutions that use the same formulas: one that earns almost nothing and one that earns almost everything. Then the habits that make the difference.',
    chapters: [
      { t: 'A bus with no engine', sub: 'And a question worth forty minutes', s: [
        { k: 'draw', h: 'It runs on a spinning wheel',
          n: "In nineteen fifty three, a strange bus went into service in Switzerland. No engine. No battery. No wires overhead. Under the floor lay a steel wheel, one and a half tonnes of it, turning up to three thousand times a minute. And that was the fuel. The bus drove on the energy of the wheel, for about six kilometres. Then it stopped, and somebody spun it up again.",
          items: [ L(40, 440, 920, 440, 'dim', 0, { w: 3 }), { t: 'art', x: '170+260*(1-exp(-0.06*t))', y: 440, paths: BUS, at: 0 },
            { t: 'art', x: 780, y: 240, rot: '260*t', paths: disc(100, 'gold'), at: 4 }, T(780, 365, 'the wheel, from above', 'gold', 4, { al: 'c', px: 18 }), T(560, 150, '$1500\\,\\text{kg}$', 'gold', 4, { al: 'c', px: 22 }), T(560, 185, '3000 turns a minute', 'gold', 4, { al: 'c', px: 18 }),
            A(300, 486, 560, 486, 'lime', 6, { w: 3 }), T(430, 510, 'about 6 km, then spin it up again', 'lime', 6, { al: 'c', px: 19 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can', p: ['Divide three hours between a few long questions', 'Draw the map of a question before you start', 'Write lines that an examiner can pay for', 'Test a formula at its ends', 'Carry on when a part goes wrong'],
          n: "That bus could fill a whole question in Round Two. So we'll use it to learn how a long solution is written. We solve it twice. Once badly, by somebody clever in a hurry. Then properly, with the same formulas." } ] },

      { t: 'Three hours, a few questions', sub: 'Put up walls', s: [
        { k: 'draw', h: 'What the time looks like',
          n: "Round Two is three hours, with three to five long questions. Students who could be in the UK team are invited. If you're at school somewhere else, you won't sit it, but it's good training for OFM and beyond. Say there are four questions. Keep twelve minutes at the front for reading, and twelve at the end for checking. That leaves thirty nine for each. When you hit a wall, move. The first marks of a new question are cheaper than the last marks of an old one.",
          items: [ L(80, 300, 880, 300, 'dim', 0, { w: 3, until: 4 }), T(80, 395, '0', 'dim', 0, { al: 'c', px: 18 }), T(880, 395, '180 min', 'dim', 0, { al: 'c', px: 18 }), T(480, 140, '3 hours, 3 to 5 long questions', 'ink', 0, { al: 'c', px: 24 }),
            { t: 'rect', x: 80, y: 230, w: 53, h: 140, col: 'gold', fill: 'rgba(232,189,98,.25)', at: 4 }, T(106, 210, 'read', 'gold', 4, { al: 'c', px: 18 }), { t: 'rect', x: 827, y: 230, w: 53, h: 140, col: 'lime', fill: 'rgba(190,230,120,.25)', at: 4.5 }, T(853, 210, 'check', 'lime', 4.5, { al: 'c', px: 18 }),
            ...[0, 1, 2, 3].map(i => ({ t: 'rect', x: 133 + i * 173.5, y: 230, w: 173.5, h: 140, col: 'blue', fill: 'rgba(120,170,230,.16)', at: 5 + i * .15 })), ...[0, 1, 2, 3].map(i => T(220 + i * 173.5, 290, 'question ' + (i + 1), 'blue', 5 + i * .15, { al: 'c', px: 18 })), ...[0, 1, 2, 3].map(i => T(220 + i * 173.5, 322, '39 min', 'ink', 5.2 + i * .15, { al: 'c', px: 20 })),
            L(`133+38*${least('t', '15')}`, 376, `133+38*${least('t', '15')}`, 402, 'rose', 6, { w: 4, dur: .1 }), T(480, 450, 'check bpho.org.uk for this year\'s rules', 'dim', 6, { al: 'c', px: 18 }) ] },
        { k: 'q', q: 'You could not do part (a) of a long question. It asks for an energy, and part (b) needs it. What do you write?',
          qn: 'You could not do part a. It asks for an energy, and part b needs that energy. What do you write?',
          o: ['Nothing: go to the next question', 'A number that looks about right', 'The formulas for (b), with no comment', '"Let the energy in (a) be $E$", and go on'], c: 3, a: 'Give it a letter, and go on',
          w: ['The whole method of (b) can be seen, in symbols', 'A silent number looks like a mistake', 'Formulas on their own show no thinking'],
          an: "Give it a letter. Let the energy in part a be E. Now everything you do in part b is visible, and can be paid for. A number out of the air just looks like a mistake." } ] },

      { t: 'Read it, and draw the map', sub: 'Before you calculate anything', s: [
        { k: 'draw', h: 'How the parts hang together',
          n: "Here's our bus question. Part a: the energy of the wheel. Part b: how much of it reaches the road. Part c: how far on the level. Part d: can it climb to a stop sixty metres higher? Part e: how long to spin it up again, at constant power? And part f: what's the stress in the rim? Look at the arrows. Nearly everything hangs on b. But f stands alone. If b goes wrong, f is still yours.",
          items: [ { t: 'boxes', px: 18, list: [ { x: 120, y: 250, w: 170, h: 74, s: '(a) energy of the wheel', col: 'gold', at: 1 }, { x: 360, y: 250, w: 190, h: 74, s: '(b) energy at the road', col: 'gold', at: 2 }, { x: 620, y: 160, w: 190, h: 70, s: '(c) how far, level?', col: 'lime', at: 3 }, { x: 620, y: 275, w: 190, h: 70, s: '(d) up to the next stop?', col: 'lime', at: 4 }, { x: 360, y: 410, w: 190, h: 74, s: '(e) time to spin up', col: 'blue', at: 5 }, { x: 810, y: 410, w: 190, h: 74, s: '(f) stress in the rim', col: 'rose', at: 6 } ],
              links: [ { a: 0, b: 1, at: 2 }, { a: 1, b: 2, at: 7 }, { a: 1, b: 3, at: 7.3 }, { a: 1, b: 4, at: 7.6 } ] }, { t: 'hl', x: 706, y: 362, w: 208, h: 96, at: 9 }, T(810, 485, 'stands alone', 'gold', 9, { al: 'c', px: 20 }) ] } ] },

      { t: 'The bad page', sub: 'Clever, in a hurry', s: [
        { k: 'draw', h: 'What would you pay for this?',
          n: "Here's the page from somebody in a hurry. The speed went in as three thousand. That's turns a minute, and the formula wants radians per second. Next: half the speed, so half the energy is left. No! A quarter is left. Then a force, out of nowhere. And the answer: three hundred and seventy one kilometres. London to Paris, on a spinning wheel. The number was shouting, and nobody listened.",
          items: [ { t: 'rect', x: 80, y: 105, w: 560, h: 400, col: 'dim', fill: 'rgba(240,236,220,.07)', at: 0 },
            T(110, 150, '(a) $\\;\\tfrac12\\times480\\times3000^2 = 2.16\\times10^9$', 'ink', 0, { px: 22 }), T(110, 232, '(b) half speed, so $1.08\\times10^9$ left', 'ink', 0.2, { px: 22 }), T(110, 314, '(c) $\\;F = 2038$', 'ink', 0.4, { px: 22 }), T(110, 372, '$\\quad\\; d = 371\\,\\text{km}$', 'ink', 0.5, { px: 22 }), T(110, 452, '(d) yes, easily', 'ink', 0.6, { px: 22 }),
            A(662, 150, 604, 150, 'rose', 1), T(670, 150, 'turns a minute!', 'rose', 2, { px: 20 }), { t: 'strike', x1: 150, y1: 233, x2: 480, y2: 233, at: 4 }, T(670, 232, 'a quarter is left', 'rose', 5, { px: 20 }), T(670, 314, 'which force?', 'rose', 6, { px: 20 }), A(658, 372, 340, 372, 'rose', 7), T(670, 372, 'London to Paris?', 'rose', 8, { px: 20 }), T(670, 452, 'why?', 'rose', 9, { px: 20 }) ] },
        { k: 'tip', warn: true, h: 'Half the speed', wrong: 'The wheel is down to half speed, so it has given up half its energy.', strikeAt: 1,
          p: '$E = \\tfrac12I\\omega^2$. At half speed a quarter is left, so three quarters have been given up. Good news for the bus.',
          n: "This one catches almost everybody once. Half speed, half the energy gone? No. Square the half. A quarter is left, and three quarters have been given up. Good news for the bus." },
        { k: 'q', q: 'A flywheel slows down to one third of its speed. What share of its energy has it given up?', qn: 'A flywheel slows down to one third of its speed. What share of its energy has it given up?',
          o: ['$\\tfrac13$', '$\\tfrac89$', '$\\tfrac23$', '$\\tfrac19$'], c: 1, a: '$1-\\left(\\tfrac13\\right)^2 = \\tfrac89$',
          w: ['$E \\propto \\omega^2$, so $\\tfrac19$ is left', '$\\tfrac19$ answers "how much is left?"', '$\\tfrac23$ treats energy as proportional to speed'],
          an: "Eight ninths. A third squared is a ninth, and that's what is left. One ninth answers a different question, which costs just as much." } ] },

      { t: 'The good page', sub: 'The same formulas, in daylight', s: [
        { k: 'calc', h: 'Parts a, b and c', q: 'Disc: $1500\\,\\text{kg}$, radius $0.80\\,\\text{m}$, $3000$ turns a minute, may slow to half speed. $70\\%$ reaches the road. The bus is $16\\,000\\,\\text{kg}$. Rolling resistance is $0.010\\,mg$, and air drag at $12.5\\,\\text{m s}^{-1}$ is $469\\,\\text{N}$. How far can it go?',
          qn: 'A disc of fifteen hundred kilograms and radius zero point eight metres turns three thousand times a minute, and may slow to half speed. Seventy per cent of the energy reaches the road. The bus is sixteen tonnes. Rolling resistance is one hundredth of its weight, and air drag is four hundred and sixty nine newtons. How far can it go?',
          fig: [ { t: 'art', x: 750, y: 230, rot: '200*t', paths: disc(95, 'gold') }, T(750, 350, '$M,\\; R,\\; \\omega_0$', 'gold', undefined, { al: 'c', px: 22, step: 0 }), L(590, 470, 920, 470, 'dim', undefined, { w: 2.4, step: 3 }), { t: 'art', x: 760, y: 470, s: .6, paths: BUS, step: 3 }, A(680, 440, 610, 440, 'rose', undefined, { w: 5, step: 3 }), T(640, 415, '$F$', 'rose', undefined, { al: 'c', step: 3 }) ],
          steps: [
            { s: 'Uniform disc: $I = \\tfrac12MR^2 = 480\\,\\text{kg m}^2$', why: 'name the shape, then the formula', n: 'Say what it is: a uniform disc. Then I is a half M R squared, four hundred and eighty. Now the four eighty has a reason.' },
            { s: '$\\omega_0 = 3000\\times\\dfrac{2\\pi}{60} = 314\\,\\text{rad s}^{-1}$', why: 'units written, slip impossible', n: 'Turn the speed into radians per second: three hundred and fourteen. Write the unit, and the slip cannot happen.' },
            { s: '$E_r = 0.70\\times\\tfrac34\\times\\tfrac12I\\omega_0^2 = 1.24\\times10^7\\,\\text{J}$', why: 'give it a name: later parts need it', n: 'Three quarters is given up, and seventy per cent arrives. Twelve point four megajoules. Give it a name, E r, because three more parts will ask for it.' },
            { s: 'Steady speed: $F = 1570+469 = 2040\\,\\text{N}$', why: 'constant speed, so the forces balance', n: 'Constant speed, so the drive equals the resistances. Two thousand and forty newtons. There is that mystery force, with its papers in order.' },
            { s: '$d = \\dfrac{E_r}{F} = 6.1\\,\\text{km}$', why: 'sensible for a town bus', n: 'Divide, and we get six point one kilometres. The real one managed about six. So you can believe it, and you should say so.' } ] },
        { k: 'draw', h: 'Part d: will it reach the next stop?',
          n: "The next stop is two kilometres away and sixty metres higher. Yes, easily, said the bad page. Let's see. Off it goes. The resistances take about four megajoules on the way. But lifting sixteen tonnes by sixty metres takes more than nine. Add them: thirteen and a half. And the wheel can give twelve point four. It stops, with the bus stop in sight. So the answer is no, and the reason is a comparison of two numbers.",
          items: [ L(70, 480, 830, 350, 'dim', 0, { w: 4 }), L(70, 480, 830, 480, 'dim', 0, { w: 1.6, dash: [6, 7] }), { t: 'brace', x1: 850, y1: 480, x2: 850, y2: 352, at: 0 }, T(862, 418, '60 m', 'dim', 0, { px: 18 }), T(450, 508, '2.0 km', 'dim', 0, { al: 'c', px: 18 }), L(800, 355, 800, 285, 'gold', 0, { w: 4 }), T(800, 268, 'bus stop', 'gold', 0, { al: 'c', px: 17 }),
            { t: 'art', x: 130, y: 470, s: .42, rot: -9.7, paths: BUS, at: 0, until: 3 }, { t: 'art', x: `130+660*${PR}`, y: `470-113*${PR}`, s: .42, rot: -9.7, paths: BUS, at: 3 },
            T(250, 140, 'resistances: $4.1\\,\\text{MJ}$', 'rose', 4, { al: 'c', px: 22 }), T(250, 180, 'lifting: $9.4\\,\\text{MJ}$', 'rose', 5, { al: 'c', px: 22 }), T(250, 225, 'needed: $13.5\\,\\text{MJ}$', 'ink', 6, { al: 'c', px: 24 }), T(600, 180, 'in the wheel: $12.4\\,\\text{MJ}$', 'lime', 7, { al: 'c', px: 24 }), T(600, 230, 'no', 'rose', 9, { al: 'c', px: 32 }) ] },
        { k: 'draw', h: 'Part e: constant power',
          n: "At the stop, a motor pours in a constant hundred and fifty kilowatts. The wheel needs seventeen point eight megajoules, so that's a hundred and eighteen seconds. But what about the torque? Power is torque times angular speed. As the wheel gets faster, the torque has to fall. Nine hundred and fifty five newton metres at the start, and just half of that at the end. One word in the question decides the physics.",
          items: [ { t: 'graph', x: 150, y: 150, w: 480, h: 290, xr: [130, 330], yr: [0, 1100], fns: [{ f: '150000/x', col: 'gold', a: 157, b: 314 }], xt: [[157, '157'], [314, '314']], yt: [[477, '477'], [955, '955']], at: 5, trace: { f: 0, x: '157+157*(1-exp(-0.3*t))' } }, T(390, 490, '$\\omega$ / $\\text{rad s}^{-1}$', 'ink', 5, { al: 'c', px: 20 }), T(166, 130, 'torque / N m', 'gold', 5, { px: 20 }),
            T(790, 150, '$t = \\dfrac{17.8\\,\\text{MJ}}{150\\,\\text{kW}}$', 'lime', 1, { al: 'c', px: 25 }), T(790, 235, '$= 118\\,\\text{s}$', 'lime', 1.4, { al: 'c', px: 25 }), T(790, 315, '$P = \\tau\\omega$', 'gold', 4, { al: 'c', px: 27 }), T(790, 405, '$\\tau = \\dfrac P\\omega$', 'gold', 5, { al: 'c', px: 27 }) ] },
        { k: 'q', q: 'A motor of constant power turns a wheel. When the wheel is three times as fast, its angular acceleration is', qn: 'A motor of constant power turns a wheel. Now the wheel is three times as fast. What about its angular acceleration?',
          o: ['the same', 'three times as big', 'a third as big', 'a ninth as big'], c: 2, a: 'A third as big',
          w: ['$\\tau = P/\\omega$: a third of the torque', '$\\alpha = \\tau/I$, with the same $I$'],
          an: 'A third. Same power, three times the speed, so a third of the torque, and a third of the acceleration. The same would be true only for constant torque.' } ] },

      { t: 'Say what survives', sub: 'One quantity is kept, another is not', s: [
        { k: 'draw', h: 'Two discs, pressed together',
          n: "Long questions love this. One disc spins. Another, on the same axle, stands still. Press them together. One slows, the other speeds up, until they turn as one. What is conserved? Don't write energy just because you always write energy. The faces slide, so there's heat. But nothing outside twists the axle. So angular momentum survives. That sentence, with its reason, is where the mark is.",
          items: [ { t: 'art', x: 190, y: 270, rot: '200*t', paths: disc(100, 'gold'), at: 1, until: 3 }, { t: 'art', x: 440, y: 270, rot: 20, paths: disc(68, 'blue'), at: 2, until: 3 },
            { t: 'art', x: 190, y: 270, rot: AN1, paths: disc(100, 'gold'), at: 3 }, { t: 'art', x: 440, y: 270, rot: `20+${AN2}`, paths: disc(68, 'blue'), at: 3 }, T(190, 400, '$I_1$', 'gold', 1, C), T(440, 400, '$I_2$', 'blue', 2, C), T(315, 440, 'on one axle, drawn side by side', 'dim', 2, { al: 'c', px: 17 }),
            { t: 'graph', x: 610, y: 150, w: 290, h: 210, xr: [0, 2], yr: [0, 58], fns: [{ f: `50-10*${GX}`, col: 'gold' }, { f: `30*${GX}`, col: 'blue' }], xt: [[1.25, '1.25']], yt: [[37.5, '37.5'], [50, '50']], at: 4 }, T(755, 405, 'time / s', 'ink', 4, { al: 'c', px: 18 }), T(622, 128, '$\\omega$ / $\\text{rad s}^{-1}$', 'ink', 4, { px: 18 }),
            T(300, 490, 'energy: lost as heat', 'rose', 7, { al: 'c', px: 21 }), T(710, 490, 'angular momentum: kept', 'lime', 9, { al: 'c', px: 21 }) ] },
        { k: 'calc', h: 'The clutch', q: 'A disc with $I_1 = 0.60\\,\\text{kg m}^2$ spins at $50\\,\\text{rad s}^{-1}$. A second, $I_2 = 0.20\\,\\text{kg m}^2$, at rest, is pressed against it with a friction torque of $6.0\\,\\text{N m}$. Find the final speed, the energy lost and the time taken.',
          qn: 'A disc with a moment of inertia of zero point six spins at fifty radians per second. A second disc, zero point two, at rest, is pressed against it with a friction torque of six newton metres. Find the final speed, the energy lost, and the time taken.',
          fig: [ { t: 'chart', x: 630, y: 170, w: 250, h: 250, vals: [750, 562.5], labels: ['before', 'after'], cols: ['gold', 'lime'], max: 820, show: false, step: 1 }, T(693, 176, '$750\\,\\text{J}$', 'ink', undefined, { al: 'c', px: 19, step: 1 }), T(818, 232, '$562\\,\\text{J}$', 'ink', undefined, { al: 'c', px: 19, step: 1 }) ],
          steps: [
            { s: '$\\omega = \\dfrac{I_1\\omega_0}{I_1+I_2} = \\dfrac{30}{0.80} = 37.5\\,\\text{rad s}^{-1}$', why: 'no outside torque about the axle', n: 'No outside torque, so angular momentum is the same before and after. Thirty, shared by zero point eight, is thirty seven point five.' },
            { s: 'Lost: $750-562 = 188\\,\\text{J}$', why: 'a quarter: the share is $\\dfrac{I_2}{I_1+I_2}$', n: 'Work out the energy twice and subtract. A hundred and eighty eight joules. Exactly a quarter.' },
            { s: '$t = \\dfrac{I_2\\omega}{\\tau} = \\dfrac{7.5}{6.0} = 1.25\\,\\text{s}$', why: 'the torque speeds up disc 2', n: 'Only the time depends on the friction. Torque times time gives the second disc its angular momentum, so one point two five seconds.' } ] },
        { k: 'q', q: 'A spinning disc is pressed against an equal disc at rest on the same axle. What share of the kinetic energy turns into heat?', qn: 'A spinning disc is pressed against an equal disc at rest, on the same axle. What share of the kinetic energy turns into heat?',
          o: ['None', 'A half', 'A quarter', 'It depends on the friction'], c: 1, a: 'A half',
          w: ['Same angular momentum, twice the $I$: half the speed', '$\\tfrac12(2I)\\left(\\tfrac{\\omega}{2}\\right)^2$ is half of $\\tfrac12I\\omega^2$', 'Friction only sets how long it takes'],
          an: "A half. Twice the moment of inertia, half the speed, and half the energy. Friction doesn't decide how much is lost. It only decides how soon." } ] },

      { t: 'Try it at the ends', sub: 'A formula on trial', s: [
        { k: 'draw', h: 'A wedge that will not stand still',
          n: "A block slides down a wedge. But the wedge stands on ice, so as the block goes one way, the wedge goes the other. You need two unknown accelerations and three equations, and out comes this. Did we get it right? The book isn't there to ask. So ask the formula. Make the wedge enormous. M wins, top and bottom, and you get g sine theta: an ordinary slope. Good. Now make the slope upright. Sine is one, and the whole thing becomes g. The block just falls. Good again.",
          items: [ L(40, 480, 620, 480, 'dim', 0, { w: 3 }), ...wedge(190, 478, 0), T(310, 505, 'smooth', 'dim', 1, { al: 'c', px: 17 }),
            T(740, 160, '$a = \\dfrac{(M+m)\\,g\\sin\\theta}{M+m\\sin^2\\theta}$', 'gold', 2, { al: 'c', px: 27 }), T(740, 275, '$M \\to \\infty:\\;\\; a = g\\sin\\theta$', 'violet', 6, { al: 'c', px: 23 }), T(740, 308, 'a fixed slope', 'dim', 7, { al: 'c', px: 18 }), T(740, 375, '$\\theta = 90^\\circ:\\;\\; a = g$', 'violet', 9, { al: 'c', px: 23 }), T(740, 408, 'free fall', 'dim', 10, { al: 'c', px: 18 }) ] },
        { k: 'calc', h: 'Where the formula comes from', q: 'A block of mass $m$ slides down a smooth wedge of mass $M$ and angle $\\theta$, which is free to slide on a smooth table. Find the acceleration $a$ of the block relative to the wedge.',
          qn: 'A block of mass m slides down a smooth wedge of mass capital M and angle theta, which is free to slide on a smooth table. Find the acceleration of the block relative to the wedge.',
          fig: [ { t: 'path', pts: [[610, 220], [610, 420], [920, 420]], close: true, fill: 'rgba(120,170,230,.2)', col: 'blue', w: 3 }, { t: 'art', x: 735, y: 300.6, rot: 32.8, paths: [{ d: 'M-26 0L-26 -42L26 -42L26 0Z', fill: 'gold', col: 'ink', w: 2 }] }, T(868, 401, '$\\theta$', 'violet', undefined, { al: 'c', px: 20 }), A(747, 282, 800, 200, 'lime', undefined, { w: 4, step: 0 }), T(816, 196, '$N$', 'lime', undefined, { step: 0 }), A(700, 455, 620, 455, 'violet', undefined, { w: 4, step: 0 }), T(660, 482, '$A$', 'violet', undefined, { al: 'c', step: 0 }), A(747, 282, 747, 370, 'rose', undefined, { w: 4, step: 1 }), T(760, 368, '$mg$', 'rose', undefined, { step: 1 }) ],
          steps: [
            { s: 'Wedge: $N\\sin\\theta = MA$', why: 'only the block pushes it sideways', n: 'Name what you do not know: A for the wedge, backwards. The only sideways push on it is part of N.' },
            { s: 'Across the slope: $mg\\cos\\theta-N = mA\\sin\\theta$', why: 'the block shares part of $A$', n: 'Now the block, at right angles to the slope. It is carried along with the wedge, so part of A is in there.' },
            { s: 'Along it: $mg\\sin\\theta = m(a-A\\cos\\theta)$', why: 'true acceleration: $a$ and $A$ together', n: 'And along the slope. Its true acceleration is a, less a piece of A. Newton only ever talks about the true one.' },
            { s: '$a = \\dfrac{(M+m)g\\sin\\theta}{M+m\\sin^2\\theta}$', why: 'three equations, three unknowns', n: 'Three equations, three unknowns: N, big A and little a. Get rid of N, then big A, and you have it.' } ] },
        { k: 'q', q: 'Somebody claims that the wedge itself accelerates at $\\dfrac{mg\\sin\\theta}{M+m}$. Which test shows that this is wrong?',
          qn: 'Somebody claims that the wedge itself accelerates at m g sine theta, over M plus m. Which test shows that this is wrong?',
          o: ['$\\theta = 90^\\circ$', '$\\theta = 0$', '$M$ very large', 'the units'], c: 0, a: '$\\theta = 90^\\circ$: the block never pushes the wedge',
          w: ['At $90^\\circ$ the block falls beside the wedge, so $A$ must be $0$', 'The claim gives $mg/(M+m)$', 'It passes the other three tests, so one test is not enough'],
          an: "Ninety degrees. The block falls straight down beside the wedge and never pushes it, so the wedge should stay put. The claim says it moves. It passes the other three, so one test is never enough." } ] },

      { t: 'Going further, and your turn', sub: 'Why the bus disappeared', s: [
        { k: 'draw', h: 'One sum to judge a machine',
          n: "So why don't we ride in them now? Look at a piece of the rim. It wants to go straight on, and the steel on both sides has to pull it round. Work that out, and the stress is density times the speed of the rim, squared. The energy in each kilogram of disc is a quarter of that speed squared. Divide, and the speed disappears. So does the size. Energy per kilogram is the strength of the material, over four times its density.",
          items: [ { t: 'circle', x: 280, y: 310, r: 150, col: 'dim', w: 3, at: 0 }, { t: 'path', pts: Array.from({ length: 21 }, (_, i) => { const a = (62 + i * 2.8) * Math.PI / 180; return [f1(280 + 150 * Math.cos(a)), f1(310 - 150 * Math.sin(a))]; }), col: 'gold', w: 11, at: 1 }, { t: 'mover', x: '280+150*cos(1.3*t)', y: '310+150*sin(1.3*t)', r: 6, col: 'gold2', trail: .5, at: 0 },
            A(210, 177.6, 124, 222, 'rose', 2, { w: 5 }), A(350, 177.6, 436, 222, 'rose', 2, { w: 5 }), T(110, 240, '$T$', 'rose', 2, C), T(452, 240, '$T$', 'rose', 2, C), A(280, 165, 280, 235, 'rose', 2.5, { w: 3 }),
            T(730, 145, '$\\sigma = \\rho v^2$', 'rose', 3, { al: 'c', px: 28 }), T(730, 235, '$\\dfrac EM = \\tfrac14v^2$', 'lime', 4, { al: 'c', px: 28 }), T(730, 365, '$\\dfrac EM = \\dfrac{\\sigma}{4\\rho}$', 'gold', 7, { al: 'c', px: 34 }), T(730, 465, 'only the material counts', 'dim', 7, { al: 'c', px: 18 }) ] },
        { k: 'tip', oly: true, h: 'Strong and light beats heavy',
          p: 'Good steel: $\\dfrac{5\\times10^8}{4\\times7850} = 16\\,\\text{kJ kg}^{-1}$. A lithium battery: more than $500\\,\\text{kJ kg}^{-1}$. Carbon fibre is stronger than steel at a fifth of the density.',
          n: "Put in good steel, and you get sixteen kilojoules a kilogram. A modern battery holds over five hundred. That's why the buses went. It also tells you how to build a better wheel: strong and light, so carbon fibre, and never lead." },
        { k: 'tip', h: 'Round 2: the sentence before the sum',
          p: '"Constant speed, so the forces balance." "No outside torque, so angular momentum is conserved." "Constant power, so $\\tau = P/\\omega$." First the reason, then the equation, then the number, then one line of sense.',
          n: "For Round Two: nobody tells you which law to use, so the choice is the physics. Write it as a sentence. Constant speed, so the forces balance. Then the equation, then the number with its unit, then one line of sense. And if a number looks absurd, say so. That beats silence." },
        { k: 'xq', ctx: 'A $2.0\\,\\text{kg}$ load hangs from a string wound round the axle (radius $4.0\\,\\text{cm}$) of a heavy wheel. From rest it falls $1.2\\,\\text{m}$ to the floor in $3.0\\,\\text{s}$. The string drops off, and the wheel makes 20 more turns before it stops. The friction torque $\\tau$ is constant. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'In the style of Round Two. A two kilogram load hangs from a string wound round the axle of a heavy wheel. The axle has a radius of four centimetres. From rest, the load falls one point two metres to the floor in three seconds. The string drops off, and the wheel makes twenty more turns before it stops. The friction torque is constant.',
          fig: [ { t: 'art', x: 800, y: 375, rot: 12, paths: disc(54, 'gold') }, { t: 'circle', x: 800, y: 375, r: 16, col: 'ink', fill: 'dim' }, L(816, 375, 816, 455, 'ink', undefined, { w: 2.4 }), { t: 'art', x: 816, y: 455, s: .8, paths: [{ d: 'M-18 0L18 0L18 32L-18 32Z', fill: 'blue', col: 'ink', w: 2 }] }, L(690, 510, 920, 510, 'dim', undefined, { w: 3 }) ],
          parts: [
            { q: 'Find the angular speed of the wheel when the load lands.', qn: 'Find the angular speed of the wheel when the load lands.', m: 3,
              a: ['B1 constant forces, so constant acceleration', 'M1 $v = \\dfrac{2(1.2)}{3.0} = 0.80\\,\\text{m s}^{-1}$', 'A1 $\\omega = \\dfrac{v}{r} = 20\\,\\text{rad s}^{-1}$'],
              an: 'Constant forces, so constant acceleration: say that first. Then the final speed is twice the mean, zero point eight metres per second. Divide by the radius: twenty radians per second.' },
            { q: 'Use the 20 turns to write $\\tau$ in terms of $I$.', qn: 'Use the twenty turns to write the friction torque in terms of I.', m: 2,
              a: ['M1 $\\tfrac12I(20)^2 = \\tau(20\\times2\\pi)$', 'A1 $\\tau = 1.59\\,I$ (SI units)'],
              an: 'After the string drops off, friction takes all the energy, over a hundred and twenty six radians. So the torque is one point five nine times I.' },
            { q: 'Find $I$.', qn: 'Now find I.', m: 4,
              a: ['M1 turned during the fall: $\\dfrac{1.2}{0.040} = 30\\,\\text{rad}$', 'M1 $mgh = \\tfrac12mv^2+\\tfrac12I\\omega^2+30\\tau$', 'M1 $23.54 = 0.64+200I+47.7I$', 'A1 $I = 0.092\\,\\text{kg m}^2$'],
              w: 'Forgetting the friction during the fall gives $0.115$.',
              an: 'While the load falls, the wheel turns thirty radians, and friction is already working. So the lost height pays for three things: the load, the wheel, and the heat. That gives I as zero point zero nine two. Leave out the heat, and you would get a quarter too much.' } ] },
        { k: 'sum', p: ['Time: read, equal shares, check. Move at the wall', 'Map the parts first: which one stands alone?', 'Reason, equation, number with unit, name it', 'Say what is conserved, and why', 'Test every formula at two or three ends', 'Stuck? Give it a letter and go on'],
          n: "So here's the whole thing. Put up walls in your three hours. Draw the map. For every part: the reason, the equation, the number with its unit, and a name for the result. Say what survives. Try your formula at its ends. And if you get stuck, give the missing thing a letter and keep walking. Three hundred and seventy one kilometres and six point one came from the same formulas. The difference was all in the writing." } ] },
    ],
  });
})();
