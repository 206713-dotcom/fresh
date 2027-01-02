// BPhO Round 1, 2.3: collisions, centre of mass and thrust. Long video lesson (format: beyond/FORMAT.md section 7). Everything here is our own.
// Colours: streams and water blue, velocities and answers gold, forces rose, centre of mass red, second bodies green, angles violet.
(function () {
  const L = n => `(t-${n}*floor(t/${n}))`, mn = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, mx = (a, b) => `(((${a})+(${b})+abs((${a})-(${b})))/2)`;
  const text = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at }, o), line = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, o), arrow = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, o);
  const both = (x1, y1, x2, y2, at, o) => Object.assign({ t: 'brace', x1, y1, x2, y2, col: 'violet', at }, o), art = (x, y, paths, at, o) => Object.assign({ t: 'art', x, y, paths, at }, o);
  const DISC = { blue: 'rgba(140,200,255,.3)', gold: 'rgba(232,189,98,.35)', green: 'rgba(159,224,182,.3)', rose: 'rgba(246,165,138,.3)' };
  const ball = (x, y, r, col, at, o) => art(x, y, [{ d: `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, fill: DISC[col], col }], at, o);
  // the chain: twelve links, each in free fall until it reaches the pan. F is the part that has landed, R the reading in weights of the chain
  const TH = mx(`${L(6)}-0.8`, 0) + '/3', F = mn(`(${TH})^2`, 1), R = `(3*${F}-(sign(${TH}-1)+1))`;
  const chain = (x, f, at, o) => Array.from({ length: 12 }, (_, i) => art(x, mn(`${390 - 11 - i * 21}+252*${f}`, 384 - i * 2.4), [{ d: i % 2 ? 'M-6 -11H6V11H-6Z' : 'M0 -12A7 12 0 0 0 0 12A7 12 0 0 0 0 -12Z', col: 'gold2', w: 3.4 }], at, o));
  const pan = (x, at, o) => art(x, 396, [{ d: 'M-75 -4H75L62 8H-62Z', fill: 'rgba(240,244,232,.3)', col: 'ink' }, { d: 'M-14 8H14V30H55V84H-55V30H-14Z', fill: 'rgba(240,244,232,.1)', col: 'ink' }], at, o);
  const hand = (r, len, col, at, o) => line(660, 330, `660+${len}*cos(3.927-1.571*(${r}))`, `330-${len}*sin(3.927-1.571*(${r}))`, col, at, o), tick = k => { const a = 3.927 - 1.571 * k; return [660 + 150 * Math.cos(a), 330 - 150 * Math.sin(a)]; };
  // two trolleys, masses 2 and 1, e = 0.5: twelve pixels for each metre a second, meeting after three seconds
  const TC = L(6.5), B3 = mn(`${TC}-3`, 0), A3 = mx(`${TC}-3`, 0);
  const disk = (x, y, r, col, n, at) => art(x, y, [{ d: `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, fill: DISC[col], col }, { d: n === 2 ? 'M-6 -5Q-5 -10 0 -10Q6 -10 6 -5Q6 -1 -6 10H7' : 'M-4 -6L1 -10V10', col: 'ink', w: 2.6 }], at);
  // one big step in mass, or two small ones: 90 pixels a second at first
  const TG = L(7), b1 = mn(`${TG}-1.5`, 0), a1 = mx(`${TG}-1.5`, 0), a2 = mx(`${TG}-3.5`, 0), m2 = mn(a1, 2);
  // a glancing hit, half a ball off centre: contact after two seconds
  const TO = mn(L(5.4), 4.4), bO = mn(TO, 2), aO = mx(`${TO}-2`, 0), AX = `(121+120*${bO}+30*${aO})`, AY = `(344+52*${aO})`, BX = `(420+90*${aO})`, BY = `(310-52*${aO})`;
  const PH = '(2.094+1.9*sin(0.5*t))';
  // the asteroid: struck from below after 2.5 seconds
  const TA = L(9), aA = mx(`${TA}-2.5`, 0);
  const rock = (x, y, at, o) => art(x, y, [{ d: 'M-34 -6L-22 -26L2 -32L26 -20L36 4L22 26L-6 30L-28 20Z', fill: '#6f6a60', col: 'ink' }, { d: 'M-12 -8a7 6 0 1 0 14 0a7 6 0 1 0 -14 0M8 10a5 4 0 1 0 10 0a5 4 0 1 0 -10 0', col: 'dim', w: 2 }], at, o);

  BVL.add('b1-2-3', {
    title: 'Collisions, centre of mass and thrust',
    intro: 'A chain falls on a kitchen scale, and the scale reads three times too much. The same idea gives the push of a hose, the cost of a belt, the speed of a rocket, and the nudge that could turn an asteroid away.',
    chapters: [
      { t: 'The scale that lies', sub: 'Three times too much', s: [
        { k: 'draw', h: 'Drop a chain on a kitchen scale',
          n: "Hold a chain so that it just touches a kitchen scale. Let go, and watch the needles. Blue is the weight that is lying on the pan. Red is what the scale says. Three times as much, all the way down! Then the last link lands, and the red needle drops back. So what else is pressing on the scale?",
          items: [
            pan(210, 0), ...chain(210, '(0*t)', 0, { until: 1 }), ...chain(210, F, 1, { dur: .2 }),
            { t: 'circle', x: 660, y: 330, r: 118, col: 'ink', fill: 'rgba(240,244,232,.06)', at: 0 }, ...[0, 1, 2, 3].map(k => text(...tick(k), String(k), 'ink', 0, { al: 'c', px: 24 })), text(660, 500, 'weights of the whole chain', 'dim', 0, { al: 'c', px: 18 }),
            hand('(0*t)', 100, 'red', 0, { w: 6, until: 1 }), hand(R, 104, 'red', 1, { w: 6, dur: .2 }), hand(F, 78, 'blue', 1, { w: 6, dur: .2 }), { t: 'circle', x: 660, y: 330, r: 8, col: 'ink', fill: 'ink', at: 0 },
            text(330, 300, 'lying on it', 'blue', 2), text(330, 340, 'scale reads', 'red', 3) ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the force of any stream: water, sand, gas, chain', 'Get a rocket\'s speed from its fuel', 'Solve collisions with no quadratic, by changing frame', 'Nudge an asteroid, and say if it is enough'],
          n: "The answer is momentum. Each link arrives with some, and the scale has to take it away. Force is momentum per second. That one sentence does hoses, belts, rockets, collisions, and an asteroid." },
      ] },

      { t: 'Momentum per second', sub: 'Streams that push', s: [
        { k: 'draw', h: 'A hose against a wall',
          n: "Water hits a wall and runs down. In one second, how much arrives? A length v of the jet, with area A. So rho A v kilograms. Each kilogram had a velocity v, and loses it all. Multiply: the force is rho A v squared. Now double the speed. Twice as much water arrives, and each bit brings twice as much. Four times the force.",
          items: [
            art(70, 300, [{ d: 'M-60 -26H40L74 -18V18L40 26H-60Z', fill: '#8a5a34', col: 'ink' }], 0), art(520, 300, [{ d: 'M0 -170H34V200H0Z', fill: 'rgba(240,244,232,.25)', col: 'ink' }], 0),
            ...[-11, 0, 11].flatMap((d, i) => [{ t: 'flow', pts: [[148, 300 + d], [504 - i * 7, 300 + d], [504 - i * 7, 496]], speed: 90, n: 18, r: 4.4, col: 'blue', at: 0, until: 6 }, { t: 'flow', pts: [[148, 300 + d], [504 - i * 7, 300 + d], [504 - i * 7, 496]], speed: 180, n: 18, r: 4.4, col: 'blue', at: 6, dur: .2 }]),
            both(220, 262, 400, 262, 2, { until: 6 }), text(310, 238, '$v \\times 1\\,\\text{s}$', 'violet', 2, { al: 'c', until: 6 }), arrow(556, 300, 586, 300, 'rose', 5, { w: 7, until: 6 }), arrow(556, 300, 676, 300, 'rose', 8, { w: 7 }),
            text(620, 160, '$\\rho A v$ each second', 'blue', 3), text(620, 205, 'each loses $v$', 'ink', 4), text(700, 300, '$F = \\rho A v^2$', 'rose', 5, { px: 26 }), text(620, 400, '$v \\times 2$: force $\\times 4$', 'gold', 8) ] },
        { k: 'q', q: 'A jet pushes on a plate with force $F$. Now the plate moves away at $\\tfrac25$ of the speed of the water. The force is',
          qn: 'A jet pushes on a fixed plate with a force F. Now the plate moves away, at two fifths of the speed of the water. What is the force?',
          o: ['$0.60F$', '$0.40F$', '$0.36F$', '$0.16F$'], c: 2, a: '$0.6^2F = 0.36F$',
          fig: [ art(600, 310, [{ d: 'M-30 -22H24L50 -14V14L24 22H-30Z', fill: '#8a5a34', col: 'ink' }]), ...[-8, 8].map(d => ({ t: 'flow', pts: [[655, 310 + d], [798, 310 + d]], speed: 80, n: 9, r: 4, col: 'blue' })), art(804, 310, [{ d: 'M0 -80H14V80H0Z', fill: 'rgba(240,244,232,.3)', col: 'ink' }]), arrow(828, 310, 900, 310, 'gold', undefined, { w: 5 }), text(864, 280, '$0.4v$', 'gold', undefined, { al: 'c' }), text(720, 275, '$v$', 'blue', undefined, { al: 'c' }) ],
          w: ['Ride on the plate: the water comes at $0.6v$', 'Less arrives, and each bit brings less', '$0.60$ counts the speed only once'],
          an: 'Zero point three six. Ride on the plate. The water now comes at zero point six v. Less water catches the plate, and each bit hits more softly. So the speed counts twice. Square it.' },
        { k: 'calc', h: 'The chain, solved', q: 'A chain of mass $\\lambda$ per metre falls from rest with its bottom end just touching the scale. What does the scale read when a length $x$ has landed?',
          qn: 'Back to the chain. Its mass is lambda per metre, and it falls from rest with the bottom end just touching the scale. What force is on the scale, when a length x has landed?',
          fig: [ pan(750), ...Array.from({ length: 12 }, (_, i) => art(750, i < 6 ? 384 - i * 2.4 : 390 - 11 - i * 21 + 126, [{ d: i % 2 ? 'M-6 -11H6V11H-6Z' : 'M0 -12A7 12 0 0 0 0 12A7 12 0 0 0 0 -12Z', col: 'gold2', w: 3.4 }])), arrow(790, 290, 790, 345, 'gold', undefined, { step: 0, w: 4 }), text(804, 315, '$v^2 = 2gx$', 'gold', undefined, { step: 0 }), line(690, 138, 690, 264, 'violet', undefined, { step: 0, w: 2, dash: [5, 5] }), text(676, 200, '$x$ fallen', 'violet', undefined, { al: 'r', step: 0, px: 18 }), text(840, 388, '$\\lambda gx$', 'blue', undefined, { step: 1 }), text(840, 430, '$+\\;\\lambda v^2$', 'rose', undefined, { step: 2 }) ],
          steps: [
            { s: 'Arriving links have fallen $x$: $v^2 = 2gx$', why: 'free fall, no tension', n: 'The whole chain has dropped by x, in free fall. So the links arriving now have v squared equal to two g x.' },
            { s: 'Weight at rest on the pan: $\\lambda xg$', why: 'only the part that has landed', n: 'The part lying there weighs lambda x g. The falling part presses on nothing.' },
            { s: 'Stopping force: $\\lambda v\\times v = 2\\lambda gx$', why: 'mass per second, times the speed it loses', n: 'Each second, lambda v kilograms land, and lose the speed v. That takes lambda v squared. Which is two lambda g x.' },
            { s: '$F = \\lambda gx + 2\\lambda gx = 3\\lambda gx$', why: 'three times the landed weight', n: "One part weight, two parts stopping. Three times what's lying there, at every moment. When the last link lands, the two vanish and the one stays." } ] },
        { k: 'q', q: 'The same chain. When exactly half of it has landed, the scale reads',
          qn: 'The same chain. When exactly half of it has landed, what does the scale read?',
          o: ['half its weight', 'its whole weight', '$1\\tfrac12$ times its weight', '$3$ times its weight'], c: 2, a: '$3\\times\\tfrac12 = 1\\tfrac12$ times its weight',
          w: ['Half lies there: $\\tfrac12$', 'Stopping the arriving links: $2\\times\\tfrac12 = 1$', '$3$ weights come only at the very end'],
          an: 'One and a half. Half a weight is lying there, and the stopping takes twice that. Three is right only for the last link.' },
      ] },

      { t: 'Sand and rockets', sub: 'Mass joins, mass leaves', s: [
        { k: 'draw', h: 'A belt that is always starting',
          n: "Sand falls straight down on a moving belt. Nothing seems to speed up, yet the motor has to push. Every grain arrives with no forward speed, and has to be given v. So the force is the mass per second, times v. The power is that times v again. But the sand gains only half of it. The rest is rubbed away while the grains skid.",
          items: [
            art(200, 130, [{ d: 'M-80 -20H80L22 50V74H-22V50Z', fill: 'rgba(232,189,98,.3)', col: 'gold' }], 0), ...[-12, 0, 12].map(d => ({ t: 'flow', pts: [[200 + d, 206], [200 + d, 392]], speed: 150, n: 7, r: 4, col: 'gold', at: 0 })),
            art(90, 402, [{ d: 'M0 0H450V16H0Z', fill: 'rgba(140,200,255,.25)', col: 'blue' }], 0), { t: 'flow', pts: [[200, 393], [540, 393], [552, 420], [556, 510]], speed: 90, n: 18, r: 4.4, col: 'gold', at: 0 }, { t: 'flow', pts: [[96, 410], [536, 410]], speed: 90, n: 10, col: 'blue', r: 3.4, at: 0 }, { t: 'circle', x: 110, y: 442, r: 23, col: 'dim', at: 0 }, { t: 'circle', x: 520, y: 442, r: 23, col: 'dim', at: 0 },
            arrow(230, 360, 330, 360, 'rose', 3, { w: 5 }), text(590, 180, '$F = \\mu v$', 'rose', 3, { px: 24 }), text(590, 235, '$P = Fv = \\mu v^2$', 'gold', 4, { px: 24 }), text(590, 300, 'sand gains $\\tfrac12\\mu v^2$', 'ink', 5), text(590, 345, 'heat takes $\\tfrac12\\mu v^2$', 'red', 6), text(590, 410, '$\\mu$: kilograms per second', 'dim', 3, { px: 18 }) ] },
        { k: 'q', q: 'An open truck of sand rolls freely. Sand leaks straight out through a hole in the floor. The truck',
          qn: 'An open truck full of sand rolls along without friction. The sand leaks out through a hole in the floor. What does the truck do?',
          o: ['keeps its speed', 'speeds up, as it gets lighter', 'slows down', 'speeds up, like a rocket'], c: 0, a: 'It keeps its speed',
          w: ['Each grain leaves with the velocity of the truck', 'So it takes only its own momentum, and gives no push', 'A rocket throws its gas backwards, relative to itself'],
          an: "It keeps its speed. The grain that leaves was already going as fast as the truck, and it still is. Nobody pushed anybody." },
        { k: 'tip', warn: true, h: 'The trap in that question', wrong: '$mv$ is constant and $m$ falls, so $v$ must rise.',
          p: 'The sand that left took its own momentum with it. Momentum is conserved for a fixed set of particles, so count the same grains before and after.',
          n: "The trap is this. M v stays constant, m gets smaller, so v goes up. But the sand that left took its share of the momentum along. Count the same grains, before and after.", strikeAt: 2 },
        { k: 'draw', h: 'What a rocket leaves behind',
          n: "Now throw the mass backwards. Ride with the rocket. Gas streams out behind, at a speed u, and the tank empties. Each bit of gas takes some momentum back, so the rocket gets the same forward. The push is steady, but the rocket gets lighter, so it gains speed faster and faster. Now the price. To gain the speed of your own gas once, start two point seven times as heavy. Twice, seven times. Three times, twenty.",
          items: [
            ...Array.from({ length: 9 }, (_, i) => { const y = [130, 170, 205, 245, 420, 455, 480, 400, 150][i], x0 = [60, 330, 480, 200, 110, 400, 260, 520, 180][i], X = `(${x0}-3*t^2+100000-520*floor((${x0}-3*t^2+100000)/520))`; return line(`40+${X}`, y, `40+${X}+3+0.5*t`, y, 'dim', 0, { w: 2.6 }); }),
            ...[-9, 0, 9].map((d, i) => ({ t: 'flow', pts: [[218, 320 + d], [30, 320 + d * 3]], speed: 170, n: 8, r: 4.6, col: i === 1 ? 'gold2' : 'rose', at: 2 })),
            art(360, 320, [{ d: 'M-140 -26L-116 -36H70Q130 -30 160 0Q130 30 70 36H-116L-140 26Z', fill: 'rgba(240,244,232,.12)', col: 'ink' }, { d: 'M-116 -36L-146 -70H-100L-70 -36M-116 36L-146 70H-100L-70 36', fill: 'rgba(246,165,138,.3)', col: 'rose' }, { d: 'M84 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0', col: 'blue' }], 0), line(262, 320, `262+${mx('150-4*t', 1)}`, 320, 'gold', 0, { w: 44 }), text(340, 270, 'fuel', 'gold', 2, { al: 'c', px: 18 }),
            { t: 'chart', x: 610, y: 150, w: 300, h: 290, vals: [2.7, 7.4, 20.1], labels: ['gain u', 'gain 2u', 'gain 3u'], cols: ['green', 'gold', 'rose'], max: 21, dp: 1, pre: '× ', at: 5 }, text(760, 490, 'starting mass ÷ final mass', 'dim', 5, { al: 'c', px: 18 }) ] },
        { k: 'eq', h: 'The rocket equation', lines: ['m\\,dv = -u\\,dm', 'dv = -u\\,\\dfrac{dm}{m}', '\\Delta v = u\\ln\\dfrac{m_0}{m}', 'T = u\\,\\dfrac{dm_{\\text{gas}}}{dt}'], box: 2, at: [0, 1, 2, 3],
          note: '$dm$ is negative: the rocket loses mass. Near the ground, take off $g\\,t$ for the time $t$ of the burn.',
          n: "The rocket gains m d v. The gas takes u times the mass lost. Divide by m. Add it all up, and you get a logarithm: u times the log of starting mass over final mass. The thrust is u times the gas per second. Near the ground, gravity takes off g t while you burn. So burn fast." },
        { k: 'calc', h: 'A small launch', q: 'A rocket of mass $800\\,\\text{kg}$, of which $600\\,\\text{kg}$ is fuel, throws out $8.0\\,\\text{kg s}^{-1}$ at $2200\\,\\text{m s}^{-1}$ and climbs straight up. Find its first acceleration and its final speed.',
          qn: 'A rocket has a mass of eight hundred kilograms, and six hundred of that is fuel. It throws out eight kilograms a second, at two thousand two hundred metres per second, and climbs straight up. Find its first acceleration, and its final speed.',
          fig: [ art(750, 290, [{ d: 'M-32 110V-60Q-28 -120 0 -150Q28 -120 32 -60V110Z', fill: 'rgba(240,244,232,.12)', col: 'ink' }, { d: 'M-26 102V-30H26V102Z', fill: 'rgba(232,189,98,.5)' }, { d: 'M-32 60L-62 124H-32M32 60L62 124H32', fill: 'rgba(246,165,138,.3)', col: 'rose' }]), { t: 'flow', pts: [[750, 408], [750, 505]], speed: 130, n: 7, r: 6, col: 'rose' }, arrow(850, 320, 850, 180, 'gold', undefined, { step: 0, w: 5 }), text(864, 240, '$T$', 'gold', undefined, { step: 0 }), arrow(650, 250, 650, 314, 'blue', undefined, { step: 1, w: 5 }), text(636, 285, '$mg$', 'blue', undefined, { al: 'r', step: 1 }) ],
          steps: [
            { s: '$T = 2200\\times8.0 = 17\\,600\\,\\text{N}$', why: 'momentum of the gas each second', n: 'Thrust first. Two thousand two hundred times eight: seventeen thousand six hundred newtons.' },
            { s: '$a = \\dfrac{17\\,600}{800} - 9.81 = 12.2\\,\\text{m s}^{-2}$', why: 'thrust minus weight, over mass', n: 'Divide by eight hundred, and take away g. It starts at twelve point two.' },
            { s: '$u\\ln\\dfrac{m_0}{m} = 2200\\ln4 = 3050\\,\\text{m s}^{-1}$', why: '$800\\,\\text{kg}$ down to $200\\,\\text{kg}$', n: 'The mass falls by a factor of four. So the engine gives two thousand two hundred times log four: about three thousand and fifty.' },
            { s: '$v = 3050 - 9.81\\times75 = 2310\\,\\text{m s}^{-1}$', why: 'the burn lasts $600/8.0 = 75\\,\\text{s}$', n: 'The fuel lasts seventy five seconds, and all that time gravity pulls back. Take off g t, and two thousand three hundred and ten is left.' } ] },
      ] },

      { t: 'Ride with the centre of mass', sub: 'Collisions without quadratics', s: [
        { k: 'draw', h: 'The same crash, seen twice',
          n: "Two pucks, of mass two and one. They come in at six and at three. On top, the view from the table. Messy. The red dot is the centre of mass, and it glides through the crash as if nothing happened. So ride on it. Below is that view. In come three and six. Out go one and a half, and three. Each velocity is turned round, and halved. That half is e, the coefficient of restitution. And that's every head-on collision there is.",
          items: [
            line(60, 290, 900, 290, 'dim', 0, { w: 1.4 }), text(60, 122, 'from the table', 'ink', 2, { px: 18 }), text(60, 322, 'from the centre of mass', 'ink', 6, { px: 18 }),
            disk(`452+72*${B3}+18*${A3}`, 200, 28, 'blue', 2, 0), disk(`500+36*(0-${B3})+72*${A3}`, 200, 20, 'gold', 1, 0), art(`484+36*(${TC}-3)`, 246, [{ d: 'M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', fill: 'red', at: 4 }], 0),
            disk(`452+36*${B3}-18*${A3}`, 400, 28, 'blue', 2, 0), disk(`500-72*${B3}+36*${A3}`, 400, 20, 'gold', 1, 0), art(484, 446, [{ d: 'M-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', fill: 'red', at: 6 }], 0),
            text(760, 180, 'in: $+6$, $-3$', 'ink', 2), text(760, 215, 'out: $+1.5$, $+6$', 'gold', 3), text(760, 380, 'in: $+3$, $-6$', 'ink', 7), text(760, 415, 'out: $-1.5$, $+3$', 'gold', 8), text(480, 500, 'turned round, and multiplied by $e = \\tfrac12$', 'gold', 9, { al: 'c' }) ] },
        { k: 'calc', h: 'Three steps, every time', q: '$3.0\\,\\text{kg}$ at $5.0\\,\\text{m s}^{-1}$ meets $2.0\\,\\text{kg}$ coming at $5.0\\,\\text{m s}^{-1}$. $e = 0.50$. Find both final velocities and the energy lost.',
          qn: 'Three kilograms at five metres per second meets two kilograms, coming the other way at five. E is one half. Find both final velocities, and the energy lost.',
          fig: [ ball(640, 210, 36, 'blue'), ball(860, 210, 30, 'gold'), text(640, 210, '$3.0$', 'ink', undefined, { al: 'c', px: 18 }), text(860, 210, '$2.0$', 'ink', undefined, { al: 'c', px: 18 }), arrow(682, 210, 742, 210, 'gold'), arrow(824, 210, 764, 210, 'gold'), text(712, 184, '$5.0$', 'gold', undefined, { al: 'c', px: 18 }), text(794, 184, '$5.0$', 'gold', undefined, { al: 'c', px: 18 }),
            { t: 'circle', x: 750, y: 290, r: 7, col: 'red', fill: 'red', step: 0 }, arrow(762, 290, 792, 290, 'red', undefined, { step: 0 }), text(750, 322, '$V = 1.0$', 'red', undefined, { al: 'c', step: 0 }), text(750, 380, 'riding: $+4,\\ -6$', 'ink', undefined, { al: 'c', step: 1 }), text(750, 415, 'turned, halved: $-2,\\ +3$', 'ink', undefined, { al: 'c', step: 1 }), text(750, 460, 'table: $-1,\\ +4$', 'gold', undefined, { al: 'c', step: 2 }) ],
          steps: [
            { s: '$V = \\dfrac{15 - 10}{5.0} = 1.0\\,\\text{m s}^{-1}$', why: 'total momentum over total mass', n: 'Step one, the centre of mass. Fifteen minus ten, over five: one metre per second.' },
            { s: 'Riding: $+4$, $-6$. After: $-2$, $+3$', why: 'subtract $V$, then multiply by $-e$', n: 'Step two, ride on it. Take away one: plus four and minus six. Turn them round and halve them: minus two, and plus three.' },
            { s: 'Table: $-1.0$ and $+4.0\\,\\text{m s}^{-1}$', why: 'add $V$ back', n: 'Step three, step off again. Add one: minus one, and plus four.' },
            { s: '$\\tfrac12\\mu_r w^2(1-e^2)$ $= \\tfrac12(1.2)(10)^2(0.75) = 45\\,\\text{J}$', why: '$\\mu_r = \\dfrac{m_1m_2}{m_1+m_2}$, and $w$ is the speed of approach', n: "Only the energy of the relative motion can be lost. That's a half, times the reduced mass, one point two, times ten squared. Keep e squared of it, a quarter. Lose the rest: forty five joules." } ] },
        { k: 'q', q: 'A ball at $30\\,\\text{m s}^{-1}$ meets a heavy racket coming at $20\\,\\text{m s}^{-1}$. The hit is elastic. The ball leaves at',
          qn: 'A tennis ball at thirty metres per second meets a heavy racket, coming at twenty. Call the hit elastic. How fast does the ball leave?',
          o: ['$30\\,\\text{m s}^{-1}$', '$50\\,\\text{m s}^{-1}$', '$60\\,\\text{m s}^{-1}$', '$70\\,\\text{m s}^{-1}$'], c: 3, a: '$30 + 2\\times20 = 70\\,\\text{m s}^{-1}$',
          fig: [ ball(640, 300, 20, 'green'), arrow(668, 300, 738, 300, 'green', undefined, { w: 4 }), text(703, 272, '$30$', 'green', undefined, { al: 'c' }), art(880, 300, [{ d: 'M-10 -60C-34 -60 -34 60 -10 60C14 60 14 -60 -10 -60Z', fill: 'rgba(240,244,232,.15)', col: 'ink' }, { d: 'M-10 60V130', col: 'ink', w: 7 }]), arrow(846, 300, 796, 300, 'gold', undefined, { w: 4 }), text(821, 272, '$20$', 'gold', undefined, { al: 'c' }) ],
          w: ['The racket is the centre of mass', 'In its frame: in at $50$, out at $50$', 'Back on the ground, add $20$ more'],
          an: 'Seventy. The racket is so heavy that it is the centre of mass. Riding on it, fifty comes in and fifty goes out. Then add its twenty again. Fifty forgets to step off the racket.' },
        { k: 'draw', h: 'A go-between helps',
          n: "A light ball hits one nine times as heavy. It bounces off, and hands over only thirty six per cent of its energy. Now put a ball of three in between. The heavy one goes faster! Fifty six per cent. Two small steps in mass reflect less than one big step. The best go-between is the geometric mean.",
          items: [
            line(60, 250, 640, 250, 'dim', 0, { w: 2 }), line(60, 440, 640, 440, 'dim', 0, { w: 2 }),
            ball(`315+90*${b1}-72*${a1}`, 232, 17, 'green', 0), ball(`386+18*${a1}`, 196, 53, 'blue', 0), ball(`206+90*${b1}-45*${a1}`, 422, 17, 'green', 2), ball(`251+45*${m2}-22.5*${a2}`, 410, 29, 'gold', 2), ball(`422+22.5*${a2}`, 386, 53, 'blue', 2),
            text(660, 200, '$m \\rightarrow 9m$', 'ink', 0), text(660, 240, '$36\\,\\%$ handed over', 'rose', 1), text(660, 370, '$m \\rightarrow 3m \\rightarrow 9m$', 'ink', 2), text(660, 410, '$56\\,\\%$ handed over', 'green', 4), text(660, 470, '$\\sqrt{1\\times9} = 3$', 'gold', 6) ] },
      ] },

      { t: 'Glancing blows', sub: 'Why snooker balls make right angles', s: [
        { k: 'draw', h: 'Half a ball off centre',
          n: "Two equal balls, and a hit that's half a ball off centre. At the moment of contact, they can only push along the line that joins their centres. So the struck ball leaves along that line. Here that's thirty degrees. The first ball keeps what it had across the line, and goes off at sixty. Together, ninety degrees. And it's ninety however you aim. On the right are the velocities.",
          items: [
            line(60, 344, 640, 344, 'dim', 0, { dash: [6, 7], w: 1.5 }), ball(AX, AY, 34, 'gold', 0), ball(BX, BY, 34, 'blue', 0), line(300, 379, 560, 229, 'violet', 2, { dash: [7, 6], w: 2 }), text(566, 208, 'line of centres', 'violet', 2, { al: 'c', px: 18 }), { t: 'angle', x: 361, y: 344, r: 130, a0: 0, a1: .5236, col: 'violet', at: 3 }, text(500, 322, '$30^\\circ$', 'violet', 3, { px: 18 }),
            line(361, 344, 440, 481, 'gold', 4, { dash: [6, 6], w: 2 }), text(456, 478, '$60^\\circ$ below', 'gold', 4, { px: 18 }),
            arrow(710, 420, 890, 420, 'ink', 7, { w: 4 }), arrow(710, 420, 845, 342, 'blue', 7, { w: 4 }), arrow(845, 342, 890, 420, 'gold', 7, { w: 4 }), line(831, 350, 839, 364, 'red', 7.5, { w: 2 }), line(839, 364, 853, 356, 'red', 7.5, { w: 2 }), text(800, 446, '$u$', 'ink', 7, { al: 'c' }), text(768, 362, '$v_2$', 'blue', 7, { al: 'r' }), text(884, 372, '$v_1$', 'gold', 7) ] },
        { k: 'eq', h: 'Two laws and Pythagoras', lines: ['\\vec u = \\vec v_1 + \\vec v_2', 'u^2 = v_1^2 + v_2^2', '\\Rightarrow\\; \\vec v_1 \\perp \\vec v_2'], box: 2, at: [0, 1, 2],
          note: 'Equal masses, one at rest, elastic. Lose some energy and the angle is less than $90^\\circ$.',
          n: "Why ninety? The masses are equal, so they cancel, and momentum says the velocities form a triangle. Energy says u squared is v one squared plus v two squared. That's Pythagoras, so the triangle has a right angle. If energy is lost, the angle closes up a little." },
        { k: 'q', q: 'A cue ball hits an equal ball at rest, elastically. The struck ball leaves at $40^\\circ$ to the cue ball\'s first direction. Between the two paths the angle is',
          qn: 'A cue ball hits an equal ball, elastically. The struck ball leaves at forty degrees to the first direction of the cue ball. What is the angle between the two final paths?',
          o: ['$50^\\circ$', '$90^\\circ$', '$80^\\circ$', '$40^\\circ$'], c: 1, a: '$90^\\circ$, so the cue ball leaves at $50^\\circ$',
          fig: [ line(580, 320, 920, 320, 'dim', undefined, { dash: [6, 6], w: 1.5 }), ball(640, 320, 22, 'gold'), arrow(668, 320, 728, 320, 'gold'), arrow(770, 320, 870, 236, 'blue', undefined, { w: 4 }), text(856, 286, '$40^\\circ$', 'violet', undefined, { px: 18 }), { t: 'angle', x: 770, y: 320, r: 76, a0: 0, a1: .698, col: 'violet' }, arrow(770, 320, 826, 387, 'gold', undefined, { w: 4 }), text(836, 396, '?', 'gold') ],
          w: ['Equal masses, elastic, one at rest: always $90^\\circ$', '$50^\\circ$ is the cue ball\'s own angle', '$80^\\circ$ assumes the two sides are mirror images'],
          an: 'Always ninety, for equal masses. Fifty is the cue ball’s own angle. If you said fifty, you did the physics, and then answered a different question.' },
        { k: 'draw', h: 'A heavy ball cannot turn far',
          n: "What if the moving ball is heavier? Say twice as heavy. The blue arrow is the velocity of the centre of mass. Riding on that, the ball keeps its speed, and can go any way at all. So the tip of its velocity runs round this circle. The red arrow is the view from the table. Watch its angle. It can't get past the edge. The limit is the tangent: its sine is the ratio of the masses.",
          items: [
            arrow(110, 340, 410, 340, 'blue', 2, { w: 5 }), text(180, 366, '$V$', 'blue', 2), { t: 'circle', x: 410, y: 340, r: 150, col: 'green', at: 4 }, arrow(410, 340, `410+150*cos(${PH})`, `340-150*sin(${PH})`, 'green', 5, { w: 4 }), arrow(110, 340, `110+300+150*cos(${PH})`, `340-150*sin(${PH})`, 'red', 5, { w: 5 }),
            line(110, 340, 370, 190, 'violet', 7, { dash: [7, 6], w: 2 }), text(215, 240, '$\\theta_{\\max}$', 'violet', 8, { al: 'r' }),
            text(600, 180, 'green: seen riding along', 'green', 4), text(600, 220, 'red: seen from the table', 'red', 5), text(600, 300, '$\\sin\\theta_{\\max} = \\dfrac{m}{M}$', 'gold', 8.4, { px: 26 }), text(600, 380, 'twice as heavy: $30^\\circ$', 'ink', 8.6) ] },
        { k: 'tip', oly: true, h: 'What bounced the alpha particles?',
          p: '$\\sin\\theta_{\\max} = m/M$ when the moving body $M$ is the heavier. So a body can only bounce backwards from something heavier than itself. Alpha particles fired at gold foil sometimes came straight back. What they hit was heavy, and very small.',
          n: "That circle has a famous use. A ball can only bounce back from something heavier than itself. So when alpha particles were fired at gold foil, and a few came straight back, there had to be something heavy in there. That's how the nucleus gave itself away." },
      ] },

      { t: 'Nudge an asteroid', sub: 'And earn the marks', s: [
        { k: 'draw', h: 'A tiny push, and a lot of time',
          n: "Now save the world. An asteroid drifts by, and we hit it with a spacecraft. The push is tiny. But look: the gap between the old path and the new one keeps growing. Years do the work. There's a bonus, too. Rock sprays backwards out of the crater, and that kicks the asteroid some more.",
          items: [
            line(60, 330, 900, 330, 'dim', 1, { dash: [7, 7], w: 1.8 }), line(290, 330, 900, 218, 'gold', 3, { dash: [7, 7], w: 1.8 }), text(900, 358, 'old path', 'dim', 3, { al: 'r', px: 18 }), text(900, 190, 'new path', 'gold', 3, { al: 'r', px: 18 }),
            rock(`120+68*${TA}`, `330-12.5*${aA}`, 1), art(`290+800*${aA}`, `505-57*${mn(TA, 2.5)}`, [{ d: 'M-9 12V-8L0 -22L9 -8V12Z', fill: '#f0f4e8', col: 'blue' }, { d: 'M-10 0H-30V8H-10M10 0H30V8H10', col: 'blue' }], 1),
            ...[-46, -16, 14, 44].map(d => ({ t: 'mover', x: `290+(${d}+30)*${aA}+2000*(1-sign(${aA}))`, y: `352+70*${aA}`, r: 4, col: 'rose', at: 1 })), text(120, 500, 'rock thrown back', 'rose', 5, { px: 18 }), text(560, 130, '$M\\,\\Delta V = \\beta\\,mv,\\quad \\beta > 1$', 'ink', 6, { px: 24 }) ] },
        { k: 'calc', h: 'Is it enough?', q: 'A $500\\,\\text{kg}$ craft at $7.0\\,\\text{km s}^{-1}$ hits an asteroid of $4.0\\times10^9\\,\\text{kg}$. Ignore the spray. How far has it shifted after $20$ years, $6.3\\times10^8\\,\\text{s}$?',
          qn: 'A five hundred kilogram craft, at seven kilometres per second, hits an asteroid of four billion kilograms. Ignore the spray. How far has it shifted after twenty years?',
          fig: [ rock(700, 290, undefined, { s: 2 }), art(850, 290, [{ d: 'M12 -9H-8L-22 0L-8 9H12Z', fill: '#f0f4e8', col: 'blue' }, { d: 'M0 -10V-30M0 10V30', col: 'blue', w: 4 }]), arrow(900, 240, 830, 240, 'blue', undefined, { w: 4 }), text(865, 212, '$7.0\\,\\text{km s}^{-1}$', 'blue', undefined, { al: 'c', px: 18 }), text(700, 390, '$4.0\\times10^9\\,\\text{kg}$', 'ink', undefined, { al: 'c' }), arrow(612, 290, 572, 290, 'gold', undefined, { step: 0, w: 4 }), text(592, 262, '$\\Delta V$', 'gold', undefined, { al: 'c', step: 0 }) ],
          steps: [
            { s: '$\\Delta V = \\dfrac{500\\times7000}{4.0\\times10^9} = 8.8\\times10^{-4}\\,\\text{m s}^{-1}$', why: 'momentum, and the craft stays in', n: "Momentum: five hundred times seven thousand, over four billion. That's less than a millimetre per second. A snail would laugh at it." },
            { s: '$8.75\\times10^{-4}\\times6.3\\times10^8 = 5.5\\times10^5\\,\\text{m}$', why: 'a straight-line estimate', n: 'But twenty years is six hundred and thirty million seconds. Multiply: about five hundred and fifty kilometres.' },
            { s: 'Earth\'s radius: $6400\\,\\text{km}$, so $12$ times too little', why: 'compare before you celebrate', n: "The Earth's radius is six thousand four hundred. It's twelve times too little. So you need a smaller rock, a heavier craft, or more warning. That's why people look for asteroids early." } ] },
        { k: 'tip', h: 'Round 1: name your piece of stream',
          p: 'Begin: "In a time $\\Delta t$, a mass $\\rho Av\\,\\Delta t$ reaches the wall." Then its change of momentum, then divide by $\\Delta t$. Every factor now has a reason the marker can see.',
          n: "For Round One, start every stream question with the same sentence. In a time delta t, this much mass arrives. Then write its change of momentum, and divide by delta t. The marker sees where each factor comes from." },
        { k: 'xq', ctx: 'A drone of mass $m$ hovers by pushing air, at rest at first, downwards at speed $v$ in a column of cross-section $A$. Air has density $\\rho = 1.2\\,\\text{kg m}^{-3}$. $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'In the style of Round One. A drone of mass m hovers by pushing air downwards, at speed v, in a column of area A. The air starts at rest, and its density is rho, one point two.',
          parts: [
            { q: 'Show that $v = \\sqrt{\\dfrac{mg}{\\rho A}}$.', qn: 'Show that v is the square root of m g over rho A.', m: 3,
              a: ['M1 In $\\Delta t$ a mass $\\rho Av\\,\\Delta t$ of air is pushed down', 'M1 It gains momentum $\\rho Av^2\\,\\Delta t$, so the force is $\\rho Av^2$', 'A1 Hovering: $\\rho Av^2 = mg$, which gives $v$'],
              an: 'One mark for the mass of air in a time delta t. One for its momentum, and so the force, rho A v squared. Set that equal to the weight for the third.' },
            { q: 'Find the least power for $m = 1.2\\,\\text{kg}$ and $A = 0.25\\,\\text{m}^2$.', qn: 'Find the least power for one point two kilograms, and an area of a quarter of a square metre.', m: 3,
              a: ['M1 $v = \\sqrt{\\dfrac{11.8}{0.30}} = 6.26\\,\\text{m s}^{-1}$', 'M1 $P = \\tfrac12(\\rho Av)v^2 = \\tfrac12mgv$', 'A1 $P = 37\\,\\text{W}$'],
              w: 'The power is the kinetic energy given to the air each second, not force times $v$.',
              an: 'The air goes at six point two six metres per second. The power is the kinetic energy it gets each second, which comes to half of m g v. Thirty seven watts.' },
            { q: 'The same drone carries a load equal to its own mass. By what factor does the power rise?', qn: 'The same drone now carries a load equal to its own mass. By what factor does the power rise?', m: 2,
              a: ['M1 $P = \\tfrac12mgv \\propto m^{3/2}$', 'A1 $2^{3/2} = 2.8$'],
              an: 'The power goes as m times v, and v goes as root m. So it is two to the power three halves, or two point eight. Not double. Batteries notice.' } ] },
        { k: 'sum', p: ['Stream: $F$ = mass per second $\\times$ change of velocity', 'Jet $\\rho Av^2$; chain $3\\times$ the landed weight; belt: half the work is heat', 'Rocket: $\\Delta v = u\\ln(m_0/m)$, minus $gt$ near the ground', 'Collision: subtract $V$, multiply by $-e$, add $V$', 'Equal masses, elastic: paths at $90^\\circ$', 'A heavy body turns by at most $\\arcsin(m/M)$'],
          n: "Let's put it all together. Force is momentum per second, and that gives you hoses, belts, chains and rockets. Collisions are simple from the centre of mass: turn round, shrink by e, step off. And a kitchen scale isn't lying when it reads too much. It's just telling you about momentum, and you never asked." },
      ] },
    ],
  });
})();
