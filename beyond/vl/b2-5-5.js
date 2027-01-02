// BPhO Round 2, 5.5: induction in moving conductors. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: fields blue, currents gold, forces rose, velocities green, flux and distances violet, metal ink.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o), dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at }, o);
  const path = (pts, col, at, o) => Object.assign({ t: 'path', pts, col, at }, o), bf = (x, y, w, h, step, at, o) => Object.assign({ t: 'bfield', x, y, w, h, dir: 'in', step, col: 'blue', at }, o), flow = (pts, speed, at, o) => Object.assign({ t: 'flow', pts, speed, col: 'gold', at }, o), circ = (parts, at, o) => Object.assign({ t: 'circuit', parts, at }, o);
  const O = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, STEEL = 'rgba(240,244,232,.28)';
  // the ring of two resistors round a solenoid, with a meter on each side
  const ring = (at, o) => [dot(480, 300, 56, 'blue', at[0], Object.assign({ fill: 'rgba(140,200,255,.14)' }, o)), bf(440, 260, 80, 80, 26, at[0], o),
    circ([{ t: 'wire', a: [480, 170], b: [330, 170] }, { t: 'res', a: [330, 170], b: [330, 430] }, { t: 'wire', a: [330, 430], b: [480, 430] }, { t: 'wire', a: [480, 170], b: [630, 170] }, { t: 'res', a: [630, 170], b: [630, 430] }, { t: 'wire', a: [630, 430], b: [480, 430] }], at[1], o),
    text(350, 300, '$200\\,\\Omega$', 'ink', at[1], Object.assign({ px: 18 }, o)), text(612, 300, '$600\\,\\Omega$', 'ink', at[1], Object.assign({ px: 18, al: 'r' }, o))];
  const leads = (at, o) => [path([[480, 170], [480, 124], [130, 124], [130, 264]], 'dim', at[0], o), path([[130, 328], [130, 476], [480, 476], [480, 430]], 'dim', at[0], o), path([[480, 124], [830, 124], [830, 264]], 'dim', at[1], o), path([[830, 328], [830, 476], [480, 476]], 'dim', at[1], o), dot(480, 170, 6, 'ink', at[0], o), dot(480, 430, 6, 'ink', at[0], o), text(494, 192, '$A$', 'ink', at[0], o), text(494, 408, '$B$', 'ink', at[0], o)];
  const meters = (at, a, b, o) => [Object.assign({ t: 'meter', x: 130, y: 300, r: 36, f: a, label: 'V', at: at[0] }, o), Object.assign({ t: 'meter', x: 830, y: 300, r: 36, f: b, label: 'V', at: at[1] }, o)];
  // two rods: 3 to 1 in mass, time constant 1 s, 40 pixels for one unit
  const S = mn(L(8), 6.4), G = `(1-exp(0-${S}))`, X1 = `(110+38*(3*${S}+${G}))`, X2 = `(110+38*(5+3*${S}-3*${G}))`;
  // the capacitor gun with m = M: both voltages meet half way
  const U = mn(L(7), 6), W = `(1-exp(0-${U}))`, XR = `(330+40*(${U}-${W}))`;
  // braking sheet: speed dies with a time constant of 2 s
  const BR = mn(L(8), 7), XS = `(250*(1-exp(0-${BR}/2)))`, WH = `7*(1-exp(0-${BR}/2))`;
  // the frame that bounces
  const FY = '(45*(1-cos(1.6*t)))';
  const mag = (x, y, at, o) => [art(x, y, [{ d: 'M-30 -48H30V0H-30Z', fill: 'rgba(214,98,72,.85)', col: 'rose' }, { d: 'M-30 0H30V48H-30Z', fill: 'rgba(60,110,170,.9)', col: 'blue' }, { d: 'M-7 -14V-34L7 -14V-34M7 17C4 11 -7 12 -7 18C-7 25 7 23 7 30C7 37 -5 37 -7 31', col: 'ink', w: 2.6 }], at, Object.assign({ dur: .2 }, o))];
  const coil = (x, y, rot, at, o) => art(x, y, [{ d: 'M-60 -40H60V40H-60Z', col: 'gold', w: 5 }, { d: 'M0 -40V-52M0 40V52', col: 'gold', w: 4 }], at, Object.assign({ rot }, o));

  BVL.add('b2-5-5', {
    title: 'Induction in moving conductors',
    intro: 'Two good voltmeters on the same two points show different numbers. Find out why, then use charge as momentum to solve rods, rail guns, motors and a loop of wire that bounces on a magnetic field.',
    chapters: [
      { t: 'Two honest voltmeters', sub: 'One pair of points, two answers', s: [
        { k: 'draw', h: 'Same two points',
          n: "Here's a long solenoid, seen from the end. Its field points into the board, and it's growing. Round it goes a ring of two resistors, two hundred ohms and six hundred. Join a voltmeter to A and B, on the left. And a second one, to the same A and B, on the right. The left one shows plus twenty millivolts. The right one shows minus sixty. Nothing is broken. Both are right.",
          items: [ ...ring([0, 2]), ...leads([3, 4]), ...meters([3, 4], mn('0.3*t', .3), mx('0-0.5*t', -.8)), text(150, 360, '$+20\\,\\text{mV}$', 'gold', 5), text(812, 360, '$-60\\,\\text{mV}$', 'rose', 6, { al: 'r' }), text(480, 508, 'field into the board, growing', 'blue', 1, { al: 'c', px: 18 }) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what a meter reads near a changing field', 'Turn charge into speed, and charge into distance', 'Find the most a capacitor rail gun can do', 'Explain why a jammed motor burns', 'Make a loop of wire bounce on a field'],
          n: "So what is the voltage between A and B? That's the wrong question, and you'll soon see why. Then one short equation does colliding rods, rail guns, and more." },
      ] },

      { t: 'Cut it or change it', sub: 'Two ways to make an emf', s: [
        { k: 'draw', h: 'Two different causes',
          n: "There are two ways to change a flux. Way one, cut it. Slide a rod over the rails. The electrons ride with it, so the field pushes them along the rod. The emf is B L v, and it lives in that rod. Way two, nothing moves, but the field grows. Now an electric field curls round, and drives the charge. Where does that emf live? It belongs to the whole loop.",
          items: [
            bf(60, 170, 380, 240, 60, 0), line(60, 170, 440, 170, 'ink', 1, { w: 4 }), line(60, 410, 440, 410, 'ink', 1, { w: 4 }), line(60, 170, 60, 410, 'ink', 1, { w: 4 }), line(`150+45*${L(5)}`, 160, `150+45*${L(5)}`, 420, 'gold', 2, { w: 9, dur: .2 }), arrow(`160+45*${L(5)}`, 290, `215+45*${L(5)}`, 290, 'green', 2, { w: 5, dur: .2 }), text(250, 455, '$\\varepsilon = BLv$, in the rod', 'gold', 4, { al: 'c' }), text(250, 132, 'cut it', 'ink', 1, { al: 'c' }),
            dot(710, 290, 60, 'blue', 5, { fill: 'rgba(140,200,255,.14)' }), bf(665, 245, 90, 90, 30, 5), ...[86, 118].map(r => ({ t: 'circle', x: 710, y: 290, r, col: 'rose', dash: [8, 7], w: 2, at: 6 })), ...[0, 2.094, 4.189].map(p => ({ t: 'mover', x: `710+118*cos(0.9*t+${p})`, y: `290-118*sin(0.9*t+${p})`, r: 7, col: 'rose', at: 6 })), text(710, 455, '$\\varepsilon = \\dfrac{d\\Phi}{dt}$, round the loop', 'rose', 7.5, { al: 'c' }), text(710, 132, 'change it', 'ink', 5, { al: 'c' }) ] },
        { k: 'eq', h: 'One rule for both', lines: ['\\sum IR = \\dfrac{d\\Phi}{dt}', '\\Phi = BLx', '\\varepsilon = BLv + Lx\\,\\dfrac{dB}{dt}'], box: 2, at: [0, 3, 4],
          note: 'Two terms, and they can have opposite signs. Take the direction from Lenz.',
          n: "One rule covers both. Go round any closed loop. Add up I R, and you get the rate of change of the flux inside. For a rod on rails, the flux is B L x. If B changes as well as x, you get two terms. They can fight." },
        { k: 'draw', h: 'Back to the meters',
          n: "Now the meters. The emf is eighty millivolts, and the ring has eight hundred ohms, so a tenth of a milliamp flows. Lenz sends it anticlockwise. Go round the left loop: meter, leads, and the two hundred ohms. Is the solenoid inside it? No. So the meter shows I R, twenty millivolts. The right loop has no solenoid in it either. So it shows sixty, and there the current runs up, not down. They differ by eighty. That's the flux change between the two meters.",
          items: [ ...ring([0, 0]), ...leads([0, 0]), ...meters([0, 0], '0.3+0*t', '0-0.8+0*t'), flow([[480, 170], [330, 170], [330, 430], [480, 430], [630, 430], [630, 170], [480, 170]], 70, 2, { n: 16, r: 4.5 }), text(480, 222, '$0.10\\,\\text{mA}$', 'gold', 1, { al: 'c', px: 18 }),
            { t: 'path', pts: [[130, 124], [480, 124], [480, 170], [330, 170], [330, 430], [480, 430], [480, 476], [130, 476]], close: true, col: 'lime', w: 5, at: 3, until: 6, dim: false }, text(230, 300, 'no flux', 'lime', 5, { al: 'c', until: 7 }), text(150, 372, '$+20\\,\\text{mV}$', 'gold', 6),
            { t: 'path', pts: [[830, 124], [480, 124], [480, 170], [630, 170], [630, 430], [480, 430], [480, 476], [830, 476]], close: true, col: 'lime', w: 5, at: 7, until: 9 }, text(725, 300, 'no flux', 'lime', 7, { al: 'c', until: 9 }), text(812, 372, '$-60\\,\\text{mV}$', 'rose', 8, { al: 'r' }), text(480, 508, '$20 - (-60) = 80\\,\\text{mV}$', 'ink', 9, { al: 'c' }) ] },
        { k: 'q', q: 'A rod moves away from the joined end of its rails. Alone, its motion would give $0.40\\,\\text{V}$. The field is also falling, which alone would give $0.16\\,\\text{V}$. The emf is',
          qn: 'A rod moves away from the joined end of its rails. Its motion alone would give zero point four volts. But the field is falling too, and that alone would give zero point one six. What is the emf?',
          o: ['$0.56\\,\\text{V}$', '$0.43\\,\\text{V}$', '$0.24\\,\\text{V}$', '$0.16\\,\\text{V}$'], c: 2, a: '$0.40 - 0.16 = 0.24\\,\\text{V}$',
          fig: [ bf(590, 190, 320, 200, 50), line(590, 190, 910, 190, 'ink', undefined, { w: 4 }), line(590, 390, 910, 390, 'ink', undefined, { w: 4 }), line(590, 190, 590, 390, 'ink', undefined, { w: 4 }), line(`720+25*${L(5)}`, 180, `720+25*${L(5)}`, 400, 'gold', undefined, { w: 9 }), arrow(`730+25*${L(5)}`, 290, `780+25*${L(5)}`, 290, 'green', undefined, { w: 5 }), text(750, 430, '$B$ is falling', 'blue', undefined, { al: 'c' }) ],
          w: ['Moving out makes the flux grow', 'The falling field makes it shrink', 'So the two emfs are opposite, and you subtract'],
          an: "Zero point two four. Moving outwards makes the flux bigger. The falling field makes it smaller. So you subtract." },
      ] },

      { t: 'Charge is momentum', sub: 'The trick behind half of the questions', s: [
        { k: 'eq', h: 'Two lines that skip the motion', lines: ['F = BIL \\;\\Rightarrow\\; m\\,\\Delta v = BL\\,Q', 'Q = \\dfrac{\\Delta\\Phi}{R} \\;\\Rightarrow\\; QR = BL\\,\\Delta x'], at: [1, 4],
          note: 'The first is always true. The second needs a circuit with nothing but resistance in it.',
          n: "Here's the trick. The force is B I L. Multiply by a short time. Force times time is momentum, and current times time is charge. Add it up, and the change of momentum is B L Q, however the current wobbled. And if there's only resistance, Q is also the change of flux over R. So charge gives you the speed, and the distance." },
        { k: 'draw', h: 'A crash with no contact',
          n: "Try it on two rods. The gold one is heavy, and you kick it. The green one is light, and at rest. Watch. The green one runs away before it's ever touched. The same current goes up one rod and down the other, so the forces are equal and opposite. That's just a collision! So momentum is conserved. And at equal speeds, the flux between them is steady, and the current is gone.",
          items: [ bf(80, 190, 830, 220, 60, 0), line(60, 190, 920, 190, 'ink', 0, { w: 4 }), line(60, 410, 920, 410, 'ink', 0, { w: 4 }), line(110, 178, 110, 422, 'gold', 1, { w: 16, until: 3 }), line(300, 178, 300, 422, 'green', 2, { w: 7, until: 3 }), line(X1, 178, X1, 422, 'gold', 3, { w: 16, dur: .1 }), line(X2, 178, X2, 422, 'green', 3, { w: 7, dur: .1 }),
            text(480, 452, '$F_1 = -F_2$: momentum is conserved', 'rose', 5, { al: 'c' }), text(480, 494, 'equal speeds: $\\Phi$ steady, $I = 0$', 'violet', 8, { al: 'c' }), text(80, 145, 'heavy, kicked', 'gold', 1), text(270, 145, 'light, at rest', 'green', 2) ] },
        { k: 'calc', h: 'Two rods with numbers', q: 'Rods of $0.40\\,\\text{kg}$ and $0.60\\,\\text{kg}$ lie on smooth rails $0.50\\,\\text{m}$ apart. $B = 0.60\\,\\text{T}$, $R = 0.090\\,\\Omega$. The first is kicked at $5.0\\,\\text{m s}^{-1}$ towards the second. Find the heat, and how much closer they get.',
          qn: 'Two rods lie on smooth rails. You kick the lighter one at five metres per second. The other numbers are on the board. Find the heat, and how much closer the rods get.',
          fig: [ bf(590, 190, 320, 200, 50), line(580, 190, 920, 190, 'ink', undefined, { w: 4 }), line(580, 390, 920, 390, 'ink', undefined, { w: 4 }), line(640, 180, 640, 400, 'gold', undefined, { w: 11 }), line(820, 180, 820, 400, 'green', undefined, { w: 13 }), arrow(650, 290, 735, 290, 'green', undefined, { w: 5 }), text(640, 155, '$0.40$', 'gold', undefined, { al: 'c' }), text(820, 155, '$0.60$', 'green', undefined, { al: 'c' }), both(640, 425, 820, 425, undefined, { step: 3 }), text(730, 450, 'falls by $1.2\\,\\text{m}$', 'violet', undefined, { al: 'c', step: 3 }) ],
          steps: [
            { s: '$0.40\\times5.0 = 1.00\\,v$, so $v = 2.0\\,\\text{m s}^{-1}$', why: 'equal and opposite forces', n: 'Momentum first. Two at the start, and one kilogram moving at the end. So two metres per second.' },
            { s: 'Heat $= 5.0 - 2.0 = 3.0\\,\\text{J}$', why: 'kinetic energy before and after', n: 'Kinetic energy was five joules, and now it is two. So three joules are heat. We never used the resistance.' },
            { s: '$Q = \\dfrac{0.60\\times2.0}{0.30} = 4.0\\,\\text{C}$', why: '$BLQ = m\\,\\Delta v$ for the second rod', n: 'Charge. The second rod gained one point two of momentum, and B L is zero point three. Four coulombs.' },
            { s: '$\\Delta x = \\dfrac{QR}{BL} = \\dfrac{0.36}{0.30} = 1.2\\,\\text{m}$', why: '$QR$ is the change of flux', n: 'Distance. Q R over B L is one point two metres. Start them closer, and they really do crash.' } ] },
        { k: 'q', q: 'The same kick is given to the same rods, but the resistance is halved. Compared with before,',
          qn: 'You give the same rods the same kick, but now with half the resistance. What changes?',
          o: ['both the heat and $\\Delta x$ halve', 'the heat is the same, $\\Delta x$ halves', 'the heat doubles, $\\Delta x$ halves', 'both stay the same'], c: 1, a: 'Same heat, half the distance',
          fig: [ { t: 'graph', x: 620, y: 170, w: 270, h: 220, xr: [0, 5], yr: [0, 5.6], fns: [{ f: '2+3*exp(-x)', col: 'dim' }, { f: '2-2*exp(-x)', col: 'dim' }, { f: '2+3*exp(-2*x)', col: 'gold' }, { f: '2-2*exp(-2*x)', col: 'green' }], yt: [[2, '2'], [5, '5']] }, text(634, 146, 'speed', 'dim', undefined, { px: 17 }), text(890, 416, 'time', 'dim', undefined, { px: 17, al: 'r' }), text(755, 440, 'bright: half the resistance', 'ink', undefined, { al: 'c', px: 17 }) ],
          w: ['Momentum fixes the end speed, so also the heat', '$Q$ is fixed too', '$\\Delta x = QR/BL$ goes as $R$'],
          an: "Same heat, half the distance. Momentum fixes the final speed, and so the heat and the charge. Only the distance has R in it." },
      ] },

      { t: 'The rail gun that wastes three quarters', sub: 'A capacitor and a rod', s: [
        { k: 'draw', h: 'Two voltages meet',
          n: "Now fire the rod. Put a charged capacitor across the rails. The current pushes the rod, and it picks up speed. But a moving rod makes an emf of its own, against the capacitor. So one voltage falls, and the other climbs. When they meet, the current stops, and some charge never leaves.",
          items: [ bf(320, 190, 590, 200, 56, 0), circ([{ t: 'wire', a: [150, 190], b: [300, 190] }, { t: 'cap', a: [150, 190], b: [150, 390] }, { t: 'wire', a: [150, 390], b: [300, 390] }], 1), line(300, 190, 920, 190, 'ink', 0, { w: 4 }), line(300, 390, 920, 390, 'ink', 0, { w: 4 }), line(330, 180, 330, 400, 'gold', 0, { w: 9, until: 2 }), line(XR, 180, XR, 400, 'gold', 2, { w: 9, dur: .1 }), text(120, 290, '$C$', 'ink', 1, { al: 'r' }),
            line(390, 505, `390+190*(1-0.5*${W})`, 505, 'rose', 2, { w: 14, dur: .1 }), line(390, 465, `390+190*(0.02+0.5*${W})`, 465, 'green', 2, { w: 14, dur: .1 }), text(375, 505, 'capacitor', 'rose', 2, { al: 'r', px: 18 }), text(375, 465, 'rod, $BLv$', 'green', 2, { al: 'r', px: 18 }), text(620, 485, 'equal: $I = 0$', 'ink', 5) ] },
        { k: 'eq', h: 'The end speed', lines: ['Q = C\\,(V_0 - BLv)', 'mv = BLQ', 'v = \\dfrac{BLC\\,V_0}{m + B^2L^2C}'], box: 2, at: [0, 1, 2],
          note: '$M = B^2L^2C$ has the unit of mass. Share of the energy: $\\dfrac{mM}{(m+M)^2}$.',
          n: "The charge that left is C times V nought minus B L v. That charge is momentum: m v is B L Q. Put them together, and there's the speed. See the thing beside m? It must be a mass. Call it big M. The rod's share of the energy is m times M, over their sum squared." },
        { k: 'draw', h: 'Never more than a quarter',
          n: "Draw that share against the mass of the rod. A very light rod leaves most of the energy behind. A very heavy one turns it all into heat. The best is when m equals M. And there the rod gets one quarter. That's the ceiling for this gun! Half is heat, and a quarter never left.",
          items: [ { t: 'graph', x: 120, y: 140, w: 520, h: 310, xr: [0, 6], yr: [0, .3], fns: [{ f: 'x/((1+x)*(1+x))', col: 'gold' }], xt: [[1, '1'], [2, '2'], [4, '4'], [6, '6']], yt: [[.1, '10%'], [.2, '20%'], [.25, '25%']], guides: [{ x: 1, y1: .25 }, { y: .25, x1: 1 }], trace: { f: 0, x: '3.05-2.95*cos(0.4*t)' }, at: 0 }, text(150, 126, 'share of the energy', 'gold', 0, { px: 18 }), text(640, 492, 'mass of the rod, in units of $M$', 'dim', 0, { al: 'r', px: 18 }),
            text(700, 190, 'at $m = M$', 'ink', 3), { t: 'chart', x: 700, y: 250, w: 220, h: 150, vals: [25, 50, 25], labels: ['rod', 'heat', 'left'], cols: ['gold', 'rose', 'blue'], max: 60, unit: '%', show: true, at: 4 } ] },
        { k: 'calc', h: 'Fire it', q: '$C = 0.30\\,\\text{F}$ at $100\\,\\text{V}$. Rails $0.10\\,\\text{m}$ apart, $B = 1.0\\,\\text{T}$. The rod has a mass of $6.0\\,\\text{g}$. Find its final speed and its share of the energy.',
          qn: 'A capacitor of zero point three farads, at a hundred volts, drives a rod of six grams. Find its final speed, and its share of the energy.',
          fig: [ bf(660, 200, 250, 180, 50), circ([{ t: 'wire', a: [600, 200], b: [660, 200] }, { t: 'cap', a: [600, 200], b: [600, 380] }, { t: 'wire', a: [600, 380], b: [660, 380] }]), line(660, 200, 920, 200, 'ink', undefined, { w: 4 }), line(660, 380, 920, 380, 'ink', undefined, { w: 4 }), line(740, 190, 740, 390, 'gold', undefined, { w: 9 }), arrow(752, 290, 860, 290, 'green', undefined, { w: 5, step: 1 }), text(806, 262, '$v$', 'green', undefined, { al: 'c', step: 1 }) ],
          steps: [
            { s: '$M = (0.10)^2\\times0.30 = 3.0\\,\\text{g}$', why: '$B^2L^2C$', n: 'B L is zero point one. Square it, times C, and big M is three grams.' },
            { s: '$v = \\dfrac{0.10\\times0.30\\times100}{9.0\\times10^{-3}} = 330\\,\\text{m s}^{-1}$', why: '$m + M = 9.0\\,\\text{g}$', n: 'B L C V nought is three. Divide by nine grams. Three hundred and thirty metres per second.' },
            { s: 'Share $= \\dfrac{6.0\\times3.0}{9.0^2} = 22\\%$', why: 'a little under the ceiling', n: 'Eighteen over eighty one is twenty two per cent. Just under the ceiling.' } ] },
      ] },

      { t: 'A motor is a rod rolled up', sub: 'Back emf', s: [
        { k: 'draw', h: 'It pushes back',
          n: "Bend the rod into a coil, let it turn, and you have a motor. It still makes an emf against the supply. We call it the back emf, and it goes as the speed. Running free, it's nearly the full voltage, and hardly any current flows. Now give it something to lift. It slows down. The back emf falls, so more current comes in. And if you jam it? No back emf at all. The full voltage sits across a bare coil. That smell is the varnish.",
          items: [ circ([{ t: 'wire', a: [170, 180], b: [520, 180] }, { t: 'battery', a: [170, 180], b: [170, 440] }, { t: 'wire', a: [170, 440], b: [330, 440] }, { t: 'res', a: [330, 440], b: [520, 440] }]), line(520, 180, 520, 236, 'ink', 0), line(520, 384, 520, 440, 'ink', 0), dot(520, 310, 74, 'ink', 0, { fill: 'rgba(240,244,232,.07)' }), text(140, 310, '$V$', 'ink', 0, { al: 'r' }), text(425, 475, '$R$', 'ink', 0, { al: 'c' }),
            coil(520, 310, '260*t', 0, { until: 5, dur: .2, s: .85 }), coil(520, 310, '90*t', 5, { until: 7, dur: .2, s: .85 }), coil(520, 310, '20+0*t', 7, { dur: .2, s: .85 }),
            flow([[170, 180], [520, 180], [520, 440], [170, 440], [170, 180]], 20, 3, { n: 8, until: 6 }), flow([[170, 180], [520, 180], [520, 440], [170, 440], [170, 180]], 70, 6, { n: 18, until: 8 }), flow([[170, 180], [520, 180], [520, 440], [170, 440], [170, 180]], 190, 8, { n: 36 }),
            text(650, 190, '$V = E_b + IR$', 'gold', 2, { px: 26 }), text(650, 270, 'free: $E_b$ large, $I$ small', 'green', 3), text(650, 320, 'loaded: $E_b$ falls, $I$ rises', 'gold', 6), text(650, 370, 'jammed: $E_b = 0$', 'rose', 8) ] },
        { k: 'calc', h: 'One motor, three lives', q: 'A $24\\,\\text{V}$ motor has a coil of $1.5\\,\\Omega$. Free, it takes $2.0\\,\\text{A}$ at $2100$ turns a minute. Find its speed and mechanical power at $6.0\\,\\text{A}$, and the heating when it is jammed.',
          qn: 'A twenty four volt motor has a coil of one point five ohms. Running free, it takes two amps. Find its speed and its mechanical power at six amps. Then find the heating when it is jammed.',
          fig: [ { t: 'graph', x: 620, y: 150, w: 280, h: 250, xr: [0, 17], yr: [0, 110], fns: [{ f: '24*x-1.5*x*x', b: 16, col: 'gold' }], xt: [[6, '6'], [8, '8'], [16, '16']], yt: [[90, '90']], pts: [], guides: [] }, text(634, 124, 'mechanical power / W', 'gold', undefined, { px: 17 }), text(905, 444, 'current / A', 'dim', undefined, { al: 'r', px: 17 }), dot(718.8, 195.5, 7, 'green', undefined, { step: 2 }), dot(883.5, 400, 7, 'rose', undefined, { step: 3 }) ],
          steps: [
            { s: 'Free: $E_b = 24 - 3 = 21\\,\\text{V}$ at $2100$', why: '$E_b = V - IR$', n: 'Free, the coil takes three volts. So the back emf is twenty one, at twenty one hundred turns.' },
            { s: 'At $6\\,\\text{A}$: $E_b = 15\\,\\text{V}$, so $1500$ per minute', why: 'the speed goes as $E_b$', n: 'At six amps it takes nine volts, and fifteen are left. So the speed is fifteen hundred.' },
            { s: '$P = E_bI = 15\\times6.0 = 90\\,\\text{W}$', why: 'the coil gets $I^2R = 54\\,\\text{W}$', n: 'Mechanical power is back emf times current. Ninety watts, with fifty four heating the coil.' },
            { s: 'Jammed: $16\\,\\text{A}$, and $24\\times16 = 384\\,\\text{W}$ of heat', why: '$E_b = 0$', n: 'Jammed, it takes sixteen amps, and makes three hundred and eighty four watts of heat.' } ] },
        { k: 'q', q: 'The greatest mechanical power of a motor on a fixed supply comes when its current is',
          qn: 'A motor runs on a fixed supply, and you can choose the load. When does it give the greatest mechanical power?',
          o: ['as small as possible', 'half of the jammed current', 'equal to the jammed current', 'twice the free current'], c: 1, a: 'At half of the jammed current',
          fig: [ { t: 'graph', x: 620, y: 160, w: 280, h: 230, xr: [0, 17], yr: [0, 110], fns: [{ f: '24*x-1.5*x*x', b: 16, col: 'gold' }], xt: [[16, 'jammed']], trace: { f: 0, x: '8-8*cos(0.7*t)' } }, text(634, 134, 'mechanical power', 'gold', undefined, { px: 17 }), text(790, 434, 'current', 'dim', undefined, { al: 'r', px: 17 }) ],
          w: ['$P = (V-IR)\\,I$ is a parabola', 'It is zero at $I = 0$ and at $I = V/R$', 'The top is half way, where $E_b = \\tfrac12V$'],
          an: "Half of the jammed current. The power is zero with no current, and zero again when jammed, so the top is half way. But there the efficiency is only fifty per cent. So real motors run well to the left of it." },
      ] },

      { t: 'Brakes, and a ring that jumps', sub: 'Currents in a lump of metal', s: [
        { k: 'draw', h: 'A brake that never touches',
          n: "Slide a metal sheet between the poles of a magnet. Only the patch under the poles cuts the field. Its emf drives a current, which swirls back through the rest of the sheet. And the push on it is backwards. Twice the speed, twice the force. So it slows a train beautifully. But it can't hold one on a hill.",
          items: [ art(`340+${XS}`, 310, [{ d: 'M-310 -115H310V115H-310Z', fill: STEEL, col: 'ink' }], 0, { dur: .2 }), { t: 'rect', x: 400, y: 245, w: 130, h: 130, col: 'blue', fill: 'rgba(140,200,255,.18)', at: 0 }, bf(405, 250, 120, 120, 40, 1),
            ...[0, 1, 2, 3, 4, 5, 6, 7].flatMap(i => [-1, 1].map(d => ({ t: 'mover', x: `${465 + d * 70}-${d * 62}*cos(${WH}+${(i * .7854).toFixed(3)})`, y: `310-78*sin(${WH}+${(i * .7854).toFixed(3)})`, r: 5, col: 'gold', at: 2 }))),
            arrow(390, 310, `375-130*exp(0-${BR}/2)`, 310, 'rose', 3, { w: 7 }), arrow(`340+${XS}`, 168, `355+${XS}+130*exp(0-${BR}/2)`, 168, 'green', 0, { w: 6, dur: .3 }), text(480, 470, '$F \\propto B^2v$, and zero at rest', 'rose', 4, { al: 'c', px: 24 }) ] },
        { k: 'q', q: 'The magnet of an eddy brake is swapped for one with twice the field. The metal plate is made half as thick. At the same low speed, the drag is',
          qn: 'You give the brake twice the field, but a plate of half the thickness. What happens to the drag?',
          o: ['$\\times\\tfrac12$', 'the same', '$\\times4$', '$\\times2$'], c: 3, a: '$2^2\\times\\tfrac12 = 2$',
          fig: [ art(750, 290, [{ d: 'M-150 -12H150V12H-150Z', fill: STEEL, col: 'ink' }]), { t: 'rect', x: 690, y: 180, w: 120, h: 80, col: 'blue', fill: 'rgba(140,200,255,.18)' }, { t: 'rect', x: 690, y: 320, w: 120, h: 80, col: 'blue', fill: 'rgba(140,200,255,.18)' }, text(750, 220, 'N', 'blue', undefined, { al: 'c' }), text(750, 360, 'S', 'blue', undefined, { al: 'c' }), arrow(840, 250, 915, 250, 'green', undefined, { w: 5 }) ],
          w: ['$B$ counts twice: for the emf, and for the force', 'Half the metal: half the current'],
          an: 'Twice as big. The field counts twice, once in the emf and once in the force. Half the metal carries half the current.' },
        { k: 'draw', h: 'Why does the ring jump?',
          n: "Put a metal ring over a coil on the mains, and it leaps off. Opposite currents repel, you say. Careful. With resistance only, the ring's current would be a quarter of a cycle behind. Then it's pushed for half of the time, and pulled for the other half. No jump! But the ring has inductance as well. So its current lags more, nearer to exactly opposite. Now the push wins. Freeze the ring, and it hits the ceiling.",
          items: [ art(210, 420, [{ d: 'M-95 -90H95V60H-95Z', fill: 'rgba(232,189,98,.2)', col: 'gold' }, { d: 'M-95 -60H95M-95 -30H95M-95 0H95M-95 30H95', col: 'gold', w: 2 }], 0), { t: 'rect', x: 192, y: 170, w: 36, h: 160, col: 'dim', fill: STEEL, at: 0 }, art(210, `318-165*sin(1.9635*${mn(L(4.5), 1.6)})`, [{ d: 'M-62 0A62 15 0 1 0 62 0A62 15 0 1 0 -62 0Z', col: 'ink', w: 8 }], 0, { dur: .2 }),
            { t: 'graph', x: 400, y: 130, w: 500, h: 150, xr: [0, 12.57], yr: [-1.15, 1.15], fns: [{ f: 'sin(x)', col: 'gold' }], at: 2 }, { t: 'graph', x: 400, y: 130, w: 500, h: 150, xr: [0, 12.57], yr: [-1.15, 1.15], fns: [{ f: '-cos(x)', col: 'dim' }], at: 3, until: 6 }, { t: 'graph', x: 400, y: 130, w: 500, h: 150, xr: [0, 12.57], yr: [-1.15, 1.15], fns: [{ f: '-cos(x-1.05)', col: 'blue' }], at: 7 },
            { t: 'graph', x: 400, y: 340, w: 500, h: 130, xr: [0, 12.57], yr: [-1, 1], fns: [{ f: 'sin(x)*cos(x)', col: 'rose', fill: 'rgba(246,165,138,.22)' }], at: 4, until: 7 }, { t: 'graph', x: 400, y: 340, w: 500, h: 130, xr: [0, 12.57], yr: [-1, 1], fns: [{ f: 'sin(x)*cos(x-1.05)', col: 'rose', fill: 'rgba(246,165,138,.3)' }], at: 8 },
            text(640, 112, 'coil', 'gold', 2, { px: 18 }), text(705, 112, 'ring', 'dim', 3, { px: 18, until: 6 }), text(705, 112, 'ring', 'blue', 7, { px: 18 }), text(412, 318, 'force: up is a push', 'rose', 4, { px: 18 }), text(650, 498, 'push and pull cancel', 'rose', 4, { al: 'c', px: 18, until: 7 }), text(650, 498, 'the push wins', 'rose', 8, { al: 'c', px: 18 }) ] },
        { k: 'tip', warn: true, h: 'Stronger is not always faster', wrong: 'A stronger field always makes a battery-driven rod end up faster.',
          p: 'It starts harder, but it stops gaining when $BLv = V$. So $v = V/BL$: double the field, and the final speed halves.',
          n: "Put a battery across the rails. A stronger field gives a faster rod, surely? No. It pushes harder at the start, but it stops gaining when B L v equals the battery's voltage. Double the field, and that's at half the speed.", strikeAt: 2 },
      ] },

      { t: 'Wire with no resistance', sub: 'Flux that cannot leave', s: [
        { k: 'draw', h: 'The ring that remembers',
          n: "Take a ring, hold it over a magnet, and cool it until it has no resistance. Now add up I R round the ring. R is zero, so the sum is zero, so the flux can't change. Pull the magnet away. The flux stays! The ring makes it up, with a current of its own. Hundreds of amps, and no battery. Come back in a year, and it's still going.",
          items: [ ...mag(300, '430+0*t', 0, { until: 3 }), ...mag(300, '430+90*t', 3, { until: 3.5 }),
            art(300, 290, [{ d: 'M-130 0A130 34 0 1 0 130 0A130 34 0 1 0 -130 0Z', col: 'ink', w: 9 }], 0), ...[-70, 0, 70].map(d => arrow(300 + d * .8, 385, 300 + d * 1.1, 180, 'blue', .5, { w: 3, until: 3.6 })), ...[-70, 0, 70].map(d => arrow(300 + d, 380, 300 + d, 180, 'violet', 4, { w: 3 })),
            ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ t: 'mover', x: `300+130*cos(2*t+${(i * .7854).toFixed(3)})`, y: `290-34*sin(2*t+${(i * .7854).toFixed(3)})`, r: 6, col: 'gold', at: 5 })),
            text(530, 190, '$\\sum IR = 0$', 'ink', 1, { px: 24 }), text(530, 245, 'so $\\Phi$ cannot change', 'violet', 2), text(530, 320, '$\\Phi_{\\text{outside}} + L_sI = \\text{constant}$', 'violet', 5, { px: 24 }), text(530, 385, '$L_s$: own flux per ampere', 'dim', 5.4, { px: 18 }), text(530, 435, 'no battery needed', 'gold', 6) ] },
        { k: 'q', q: 'A ring is cooled far from any magnet. Then a magnet is pushed up to it, and later taken away. At the end, the current in the ring is',
          qn: 'This time, you cool the ring first, far from any magnet. Then a magnet comes, and goes away again. What is the current at the end?',
          o: ['zero', 'the same as in the last case', 'the last case, reversed', 'twice the last case'], c: 0, a: 'Zero',
          fig: [ art(750, 260, [{ d: 'M-110 0A110 30 0 1 0 110 0A110 30 0 1 0 -110 0Z', col: 'ink', w: 9 }]), ...mag(750, '440-45*(1-cos(0.9*t))') ],
          w: ['It was cooled with no flux, so it keeps no flux', 'With the magnet near, a current cancels it', 'Magnet gone: nothing left to cancel'],
          an: "Zero. The ring keeps the flux it had when it went cold, and that was none. Take the magnet away, and there is nothing left to cancel." },
        { k: 'draw', h: 'A loop that bounces on a field',
          n: "Now the best one. A superconducting frame, no current, just above a field. Drop it. As it sinks by x, the field tries to push flux B a x into it. Not allowed. So a current starts, and L I equals B a x. The field pushes that current up, with B a I. So the force goes as x. And that's a spring! It sinks, stops, and comes back up. It bounces on nothing at all.",
          items: [ bf(70, 300, 440, 220, 55, 0), line(60, 292, 520, 292, 'dim', 0, { dash: [8, 7], w: 2 }), line(200, `130+${FY}`, 380, `130+${FY}`, 'ink', 0, { w: 7, dur: .2 }), line(200, `290+${FY}`, 380, `290+${FY}`, 'ink', 0, { w: 7, dur: .2 }), line(200, `130+${FY}`, 200, `290+${FY}`, 'ink', 0, { w: 7, dur: .2 }), line(380, `130+${FY}`, 380, `290+${FY}`, 'ink', 0, { w: 7, dur: .2 }), arrow(290, `286+${FY}`, 290, `276+${FY}-0.9*${FY}`, 'rose', 6, { w: 6, dur: .3 }),
            text(570, 150, '$L_sI = Bax$', 'violet', 5, { px: 26 }), text(570, 210, '$F = BaI$', 'rose', 6, { px: 26 }), text(570, 295, '$F = \\dfrac{B^2a^2}{L_s}\\,x$', 'rose', 7, { px: 28 }), text(570, 415, 'a spring: $k = \\dfrac{B^2a^2}{L_s}$', 'gold', 8, { px: 24 }) ] },
        { k: 'tip', oly: true, h: 'Treacle or spring?',
          p: 'Resistance: $I$ goes as the speed, so the field acts like treacle and makes heat. Inductance: $I$ goes as the distance, so it acts like a spring and gives the energy back. Lowest point of the frame: $mgx = \\tfrac12kx^2$, so $x = 2mg/k$.',
          n: "With resistance, the current follows the speed, and the field feels like treacle. With inductance, it follows the distance, and the field feels like a spring. Treacle makes heat. A spring gives it all back." },
      ] },

      { t: 'Round 2 practice', sub: 'A launcher with friction', s: [
        { k: 'tip', h: 'Round 2: two accounts first',
          p: 'Before any algebra, write two lines. Charge: $BLQ = m\\,\\Delta v$. Energy: source $=$ motion $+$ heat $+$ stored. Then give the direction of the current, with Lenz as the reason.',
          n: "In Round Two you get a strange machine. So open two accounts. Where does the charge go? Where does the energy go? Then say which way the current runs, and why. Those marks need no algebra." },
        { k: 'xq', ctx: 'A $6.0\\,\\text{V}$ battery drives a rod of $0.050\\,\\text{kg}$ along rails $0.20\\,\\text{m}$ apart. $B = 0.50\\,\\text{T}$, total resistance $0.30\\,\\Omega$, and friction is $0.50\\,\\text{N}$.',
          ctxn: 'In the style of Round Two. A six volt battery drives a rod of fifty grams along its rails. The total resistance is zero point three ohms, and friction is half a newton.',
          fig: [ bf(660, 315, 250, 140, 46), circ([{ t: 'wire', a: [600, 315], b: [660, 315] }, { t: 'battery', a: [600, 315], b: [600, 455] }, { t: 'wire', a: [600, 455], b: [660, 455] }]), line(660, 315, 920, 315, 'ink', undefined, { w: 4 }), line(660, 455, 920, 455, 'ink', undefined, { w: 4 }), line(`700+18*${L(6)}`, 305, `700+18*${L(6)}`, 465, 'gold', undefined, { w: 9 }), arrow(`710+18*${L(6)}`, 385, `785+18*${L(6)}`, 385, 'rose', undefined, { w: 5 }), text(760, 490, '$BL = 0.10\\,\\text{T m}$', 'dim', undefined, { al: 'c' }) ],
          parts: [
            { q: 'Find the acceleration at the start.', m: 3,
              a: ['M1 $I = 6.0/0.30 = 20\\,\\text{A}$: no back emf yet', 'M1 $F = BIL = 2.0\\,\\text{N}$', 'A1 $a = \\dfrac{2.0-0.50}{0.050} = 30\\,\\text{m s}^{-2}$'],
              an: 'At the start there is no back emf, so twenty amps. That gives two newtons. Take off friction, divide by the mass, and it is thirty metres per second squared.' },
            { q: 'Find the steady speed it reaches.', m: 3,
              a: ['M1 Steady: $BIL = 0.50\\,\\text{N}$, so $I = 5.0\\,\\text{A}$', 'M1 $BLv = 6.0-5.0\\times0.30 = 4.5\\,\\text{V}$', 'A1 $v = 45\\,\\text{m s}^{-1}$'],
              an: 'At a steady speed the push equals friction. That needs five amps. Those take one and a half volts, so B L v is four and a half. Forty five metres per second.' },
            { q: 'The battery is swapped for a wire, and now friction is negligible. $R$ is the same. How far does it run on?', qn: 'At that speed, the battery is swapped for a plain wire, with the same total resistance, and no more friction. How far does the rod run on?', m: 3,
              a: ['M1 $BLQ = mv$, so $Q = \\dfrac{2.25}{0.10} = 22.5\\,\\text{C}$', 'M1 $QR = BL\\,x$', 'A1 $x = \\dfrac{22.5\\times0.30}{0.10} = 68\\,\\text{m}$'],
              an: 'All of its momentum turns into charge. Twenty two point five coulombs. Then Q R over B L is sixty eight metres.' } ] },
        { k: 'sum', p: ['Round a loop: $\\sum IR = d\\Phi/dt$. Two meters can disagree', 'Rod in a changing field: $\\varepsilon = BLv + Lx\\,dB/dt$', '$BLQ = m\\,\\Delta v$ and $QR = BL\\,\\Delta x$', 'Capacitor gun: at most a quarter', 'Motor: $V = E_b+IR$, power $E_bI$', 'No resistance: $\\Phi$ is fixed, and the field is a spring'],
          n: "Let's put it all together. Ask what flux is inside your loop. Turn charge into momentum, and skip everything on the way. With no resistance, the flux is stuck. And if somebody says two voltmeters can't both be right, draw them a ring, and take a bet." },
      ] },
    ],
  });
})();
