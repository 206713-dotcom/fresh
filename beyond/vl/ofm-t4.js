// OFM Physics topic 4 — Work, energy and power, one long lesson for the whole topic. Format: beyond/FORMAT.md §7.
// Colours: kinetic energy gold, potential energy blue, total energy violet, friction rose, pushes and work lime.
(function () {
  // the part of u that lies in [a, b], from 0 to b − a (the kit's expressions have no min or max)
  const S = (u, a, b) => `((abs((${u})-(${a}))-abs((${u})-(${b}))+${+(b - a).toFixed(5)})/2)`;
  const loop = p => `(t-${p}*floor(t/${p}))`;                 // seconds since this run began, runs of p seconds
  const after = (u, c) => `((sign((${u})-(${c}))+1)/2)`;      // 0 before c, 1 after it
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const rope = (x1, y1, x2, y2, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col: 'ink', w: 2.4, hs: .01 }, o || {});   // a line whose ends may move
  const txt = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 18 }, o || {});
  const BROWN = '#8a5f35', STEEL = '#3f6a86', RED = '#8f4a3c';
  const box = (w, h, fill, col) => [{ d: `M${-w / 2} ${-h}H${w / 2}V0H${-w / 2}Z`, fill: fill || BROWN, col: col || 'gold2' }];
  const car = (fill) => [{ d: 'M-52-8V-22Q-50-28-38-29L-24-44H12L30-29Q52-27 52-18V-8Z', fill, col: 'ink', w: 2.2 }, { d: circ(-28, -8, 9) + circ(30, -8, 9), fill: '#16241e', col: 'ink', w: 2.2 }];

  // two frictionless tracks from one little ramp 28 px high (g = 300 px/s²): one stays level, one dips 90 px and comes back up
  const u7 = loop(7.2), V0 = 129.61, V1 = 266.08, C = Math.SQRT1_2;
  const seg = (a, d, v, acc) => `(${v}*${S(u7, a, a + d)}+${acc}*${S(u7, a, a + d)}^2)`;
  const ramp = seg(0, .611, 0, 75), aX = `(80+${ramp}+${seg(.611, 5.802, V0, 0)})`, aY = `(161+${ramp})`;
  const t1 = .611 + .5555, t2 = t1 + .6433, t3 = t2 + 1.1275, t4 = t3 + .6433;
  const dn = seg(t1, .6433, (V0 * C).toFixed(2), 75), up = seg(t3, .6433, (V1 * C).toFixed(2), -75);
  const bX = `(80+${ramp}+${seg(.611, .5555, V0, 0)}+${dn}+${seg(t2, 1.1275, V1, 0)}+${up}+${seg(t4, 1.543, V0, 0)})`, bY = `(321+${ramp}+${dn}-${up})`;

  // a spring of ten straight pieces from a wall at x0 to x0 + 110 + X
  const coil = (x0, y, X, o) => Array.from({ length: 10 }, (_, i) => rope(`(${x0}+${i / 10}*(110+${X}))`, y + (i === 0 ? 0 : i % 2 ? -15 : 15), `(${x0}+${(i + 1) / 10}*(110+${X}))`, y + (i === 9 ? 0 : i % 2 ? 15 : -15), { col: 'gold2', w: 3, ...o }));

  // a pendulum 250 long whose string catches on a peg 140 below the pivot, released at 40°: it climbs back to the same height
  const up4 = loop(3.992), thL = `(-0.69813*(cos(1.309*${S(up4, 0, 1.2)})+sin(1.309*${S(up4, 2.792, 3.992)})))`, thR = `(1.0837*sin(1.97338*${S(up4, 1.2, 2.792)}))`;
  const KX = `(330+140*sin(${thL}))`, KY = `(130+140*cos(${thL}))`, BX = `(${KX}+110*sin(${thL}+${thR}))`, BY = `(${KY}+110*cos(${thL}+${thR}))`;

  // a body of energy 0 in U = x³ − 3x, from the equation of motion (its period stretched to 4.5 s)
  const W4 = 1.39626, wx = `(0.79152-0.86121*cos(${W4}*t)+0.07425*cos(${2 * W4}*t)-0.00481*cos(${3 * W4}*t))`;
  const PX = x => `(100+(${x}+2.3)*${(500 / 4.6).toFixed(4)})`, PY = U => `(490-(${U}+3)*${(360 / 6.2).toFixed(4)})`;
  const wU = `(${wx}^3-3*${wx})`;

  // a chain 340 long with 85 over the edge: x = d cosh(√(g/L) t) until the last link goes
  const ch = `(85*cosh(0.9*${S(loop(4.2), .5, 2.793)}))`;

  // a car of 900 kg at 45 kW against 1500 N
  const vc = '(30-21*exp(-0.3*t))', CX = v => `(120+(${v})*12.5)`, CY = F => `(460-(${F})*52)`;

  BVL.add('ofm-t4', {
    title: 'Work, energy and power',
    intro: 'Forces make you follow every bend in the road. Energy lets you look only at the two ends. This lesson builds that shortcut from one idea, work, and then uses it on springs, slides, cars, falling chains and the graph that Olympiad problems love.',
    chapters: [
      { t: 'Two tracks, one answer', sub: 'A race you can judge before it starts', s: [
        { k: 'draw', h: 'Which bead gets there first?',
          n: "Two beads, two smooth wires, same start, same finish. One wire runs level. The other dips down and climbs back out. Which bead wins? The one that dips. It spends the middle of the race going faster. Now a better question. Which one crosses the line at the higher speed? Neither. They're exactly equal.",
          items: [
            { t: 'path', pts: [[72, 172], [80, 172], [108, 200], [860, 200]], col: 'ink', w: 3, at: 1 }, { t: 'path', pts: [[72, 332], [80, 332], [108, 360], [180, 360], [270, 450], [570, 450], [660, 360], [860, 360]], col: 'ink', w: 3, at: 2 },
            { t: 'line', x1: 860, y1: 130, x2: 860, y2: 400, col: 'dim', dash: [6, 6], w: 2, at: 0 }, txt(860, 424, 'finish', { al: 'c', col: 'dim', at: 0 }),
            { t: 'circle', x: aX, y: aY, r: 11, col: 'ink', fill: 'gold', at: 3, dur: .1 }, { t: 'circle', x: bX, y: bY, r: 11, col: 'ink', fill: 'lime', at: 3, dur: .1 },
            txt(420, 490, 'faster down here, so it wins', { al: 'c', col: 'lime', at: 5 }), txt(480, 280, 'at the line: the same speed', { al: 'c', px: 24, col: 'gold2', at: 8 }) ] },
        { k: 'pts', h: 'By the end you can', p: ['Work out the work done by any force', 'Turn work into speed, and height into speed', 'Keep honest accounts when there is friction', 'Find a car\'s top speed from its power', 'Read a whole motion off one graph'],
          n: "Newton's laws would make you follow every bend of that wire. Energy only asks about the two ends. Here's how to get that power, and when you're not allowed to use it." },
      ] },

      { t: 'Work', sub: 'Only the part along the move counts', s: [
        { k: 'draw', h: 'When does a force do work?',
          n: "Work is how a force hands over energy. Push a crate the way it's going, and you feed energy in. Carry a suitcase along a platform, and your force is up while it moves sideways. Work done on the suitcase: zero, however much your arm disagrees. Friction points backwards, so its work is negative. It takes energy out.",
          items: [
            ...[40, 350, 660].map((x, i) => ({ t: 'line', x1: x, y1: 361, x2: x + 260, y2: 361, col: 'dim', w: 2, at: i + 1 })),
            { t: 'person', x: `(75+18*${loop(3.6)})`, y: 298, s: 1, col: 'blue', at: 1 }, { t: 'art', x: `(150+18*${loop(3.6)})`, y: 360, paths: box(64, 64), at: 1 }, { t: 'arrow', x1: `(182+18*${loop(3.6)})`, y1: 328, x2: `(240+18*${loop(3.6)})`, y2: 328, col: 'lime', w: 5, at: 1, hs: 13 },
            { t: 'person', x: `(400+36*${loop(3.6)})`, y: 298, s: 1, col: 'blue', at: 2 }, { t: 'art', x: `(450+36*${loop(3.6)})`, y: 344, paths: box(52, 38, RED, 'ink'), at: 2 }, { t: 'arrow', x1: `(450+36*${loop(3.6)})`, y1: 306, x2: `(450+36*${loop(3.6)})`, y2: 232, col: 'lime', w: 5, at: 2 },
            { t: 'art', x: `(720+88*${loop(3.6)}-12.2*${loop(3.6)}^2)`, y: 360, paths: box(64, 64, STEEL, 'ink'), at: 4 }, { t: 'arrow', x1: `(688+88*${loop(3.6)}-12.2*${loop(3.6)}^2)`, y1: 352, x2: `(640+88*${loop(3.6)}-12.2*${loop(3.6)}^2)`, y2: 352, col: 'rose', w: 5, at: 4 },
            txt(170, 150, '$\\theta = 0$', { al: 'c', at: 1, px: 20 }), txt(170, 184, '$W = +Fs$', { al: 'c', col: 'lime', px: 22, at: 1 }), txt(480, 150, '$\\theta = 90^\\circ$', { al: 'c', at: 2, px: 20 }), txt(480, 184, '$W = 0$', { al: 'c', px: 22, at: 3 }), txt(790, 150, '$\\theta = 180^\\circ$', { al: 'c', at: 4, px: 20 }), txt(790, 184, '$W = -fs$', { al: 'c', col: 'rose', px: 22, at: 4 }),
            { t: 'arrow', x1: 60, y1: 390, x2: 280, y2: 390, col: 'dim', w: 2, at: 1 }, { t: 'arrow', x1: 370, y1: 390, x2: 590, y2: 390, col: 'dim', w: 2, at: 2 }, { t: 'arrow', x1: 680, y1: 390, x2: 900, y2: 390, col: 'dim', w: 2, at: 4 }, txt(170, 412, 'moves this way', { al: 'c', col: 'dim', at: 1 }),
            txt(480, 470, '$W = \\vec F\\cdot\\vec s = Fs\\cos\\theta$', { al: 'c', px: 28, col: 'gold2', at: 5 }) ] },
        { k: 'tip', warn: true, h: 'Which angle?', wrong: 'Sliding $s$ down a slope of angle $\\alpha$, the weight does $mgs\\cos\\alpha$', strikeAt: 2,
          p: '$\\theta$ is between the force and the move, not the angle of the hill. Here that is $90^\\circ - \\alpha$, so $W = mgs\\sin\\alpha = mgh$: just the weight times the drop.',
          n: "Careful with that angle. On a slope, people see alpha and write cosine alpha. Wrong one. Theta is between the force and the move, and the weight points straight down. So it's sine alpha, and s sine alpha is simply the height dropped." },
        { k: 'q', q: 'A rope pulls a box $5.0\\,\\text{m}$ along a level floor. The tension is $80\\,\\text{N}$, at $60^\\circ$ above the floor. The work done by the rope is',
          qn: 'A rope pulls a box five metres along a level floor. The tension is eighty newtons, at sixty degrees above the floor. How much work does the rope do?',
          o: ['$16\\,\\text{J}$', '$200\\,\\text{J}$', '$346\\,\\text{J}$', '$400\\,\\text{J}$'], c: 1, a: '$80\\times5.0\\times\\cos60^\\circ = 200\\,\\text{J}$',
          w: ['Only the part of the pull along the floor works: $40\\,\\text{N}$', '$400\\,\\text{J}$ forgets the angle', '$346\\,\\text{J}$ uses $\\sin60^\\circ$, the part that lifts and does nothing', '$16\\,\\text{J}$ divides by the distance'],
          an: 'Two hundred joules. Half of the pull is along the floor, forty newtons, for five metres. Three hundred and forty six uses the sine, which is the part that lifts, and the box never goes up. Four hundred forgets the angle.' },
      ] },

      { t: 'When the force keeps changing', sub: 'Work is an area', s: [
        { k: 'draw', h: 'The second ten centimetres cost more',
          n: "A spring pulls back harder the more you stretch it. Stretch this one ten centimetres, and the force climbs from nothing to forty newtons. So what do you multiply by? You don't. You take the area under the graph: a triangle, two joules. Now stretch it ten more. That strip sits on top of forty newtons already. Six joules.",
          items: [
            { t: 'rect', x: 52, y: 250, w: 16, h: 120, col: 'ink', fill: 'rgba(240,244,232,.2)', at: 0 }, { t: 'line', x1: 68, y1: 341, x2: 440, y2: 341, col: 'dim', w: 1.6, at: 0 },
            ...[['(0*t)', 0, 1], [S('20*t', 0, 75), 1, 5], [`(75+${S('20*t', 0, 75)})`, 5, undefined]].flatMap(([X, at, until]) => { const o = { at, until, dur: at ? .1 : 1 }; return [...coil(68, 310, X, o), { t: 'art', x: `(210+${X})`, y: 340, paths: box(64, 60, STEEL, 'ink'), ...o }, ...(at ? [{ t: 'arrow', x1: `(242+${X})`, y1: 310, x2: `(242+1.5*${X})`, y2: 310, col: 'lime', w: 5, ...o }] : [])]; }),
            { t: 'line', x1: 210, y1: 352, x2: 210, y2: 392, col: 'dim', dash: [4, 5], w: 1.6, at: 1 }, { t: 'line', x1: 285, y1: 352, x2: 285, y2: 392, col: 'dim', dash: [4, 5], w: 1.6, at: 1 }, { t: 'brace', x1: 210, y1: 376, x2: 285, y2: 376, at: 1 }, txt(247, 404, '$10\\,\\text{cm}$', { al: 'c', at: 1 }),
            { t: 'line', x1: 360, y1: 352, x2: 360, y2: 392, col: 'dim', dash: [4, 5], w: 1.6, at: 5 }, { t: 'brace', x1: 285, y1: 376, x2: 360, y2: 376, at: 5 }, txt(322, 404, '$10\\,\\text{cm}$', { al: 'c', at: 5 }), txt(60, 180, '$k = 400\\,\\text{N m}^{-1}$', { at: 0, px: 20 }),
            { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [0, .22], yr: [0, 90], xt: [[.1, '0.10'], [.2, '0.20']], yt: [[40, '40'], [80, '80']], fns: [{ f: '400*x', col: 'lime' }], at: 1, dur: 1.2, trace: { x: `(${S('20*t', 0, 75)}/750)` }, until: 5 },
            { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [0, .22], yr: [0, 90], xt: [[.1, '0.10'], [.2, '0.20']], yt: [[40, '40'], [80, '80']], fns: [{ f: '400*x', col: 'lime' }], at: 5, dur: .1, trace: { x: `(0.1+${S('20*t', 0, 75)}/750)` } },
            { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [0, .22], yr: [0, 90], fns: [{ f: '400*x', a: 0, b: .1, col: 'lime', fill: 'rgba(110,170,220,.45)' }], at: 4 }, { t: 'graph', x: 560, y: 150, w: 330, h: 300, xr: [0, .22], yr: [0, 90], fns: [{ f: '400*x', a: .1, b: .2, col: 'lime', fill: 'rgba(232,189,98,.38)' }], at: 6 },
            txt(566, 122, 'force / N', { col: 'lime', at: 1 }), txt(905, 492, 'stretch / m', { al: 'r', col: 'dim', at: 1 }), txt(682, 424, '$2\\,\\text{J}$', { al: 'c', px: 20, at: 4 }), txt(790, 390, '$6\\,\\text{J}$', { al: 'c', px: 24, at: 7 }) ] },
        { k: 'eq', h: 'Energy stored in a spring', lines: ['W = \\int F\\,dx', 'W = \\int_0^x kx\\,dx = \\tfrac12kx^2', 'U_{\\text{el}} = \\tfrac12kx^2', 'W_{1\\to2} = \\tfrac12k\\,(x_2^2 - x_1^2)'], box: 2, at: [0, 1, 2, 3], note: 'The same for a squeeze as for a stretch.',
          n: "In general, chop the move into tiny steps and add: the integral of F d x. For a spring that's a half k x squared. The spring gives it all back, so call it elastic potential energy. And from one stretch to another, square first, then subtract." },
        { k: 'q', q: 'A spring with $k = 600\\,\\text{N m}^{-1}$ is already stretched by $0.05\\,\\text{m}$. The work needed to stretch it to $0.15\\,\\text{m}$ is',
          qn: 'A spring of six hundred newtons per metre is already stretched by five centimetres. How much work takes it to fifteen?',
          o: ['$3.0\\,\\text{J}$', '$6.0\\,\\text{J}$', '$6.75\\,\\text{J}$', '$12\\,\\text{J}$'], c: 1, a: '$\\tfrac12(600)(0.15^2 - 0.05^2) = 6.0\\,\\text{J}$',
          w: ['$0.15^2 - 0.05^2 = 0.0200$; half of $600$ times that is $6.0\\,\\text{J}$', '$3.0\\,\\text{J}$ squares the extra $0.10\\,\\text{m}$, as if the spring started slack', '$6.75\\,\\text{J}$ is the total stored, including what was already there', '$12\\,\\text{J}$ loses the half'],
          an: 'Six joules. Three joules comes from squaring the extra ten centimetres, as if the spring started slack. Six point seven five is everything stored, including what was there already.' },
      ] },

      { t: 'Work becomes speed', sub: 'The work-energy theorem', s: [
        { k: 'eq', h: 'Where a half m v squared comes from', lines: ['W = \\int F\\,dx = \\int m\\,\\frac{dv}{dt}\\,dx', '\\frac{dv}{dt} = \\frac{dv}{dx}\\,\\frac{dx}{dt} = v\\,\\frac{dv}{dx}', 'W = \\int_u^v mv\\,dv', 'W_{\\text{total}} = \\tfrac12mv^2 - \\tfrac12mu^2'], box: 3, at: [0, 1, 2, 3], note: 'Total work: every force counted, with its sign.',
          n: "What does all that work buy? Put Newton's second law inside the integral. The chain rule swaps the rate in time for a rate in distance, v times d v by d x. Then the distance cancels out, and we're adding up m v d v. So total work equals the change in a half m v squared. That's kinetic energy." },
        { k: 'draw', h: 'Twice the speed, four times the road',
          n: "Here's why that square matters. Two identical cars, one at ten metres per second, one at twenty. Both brake just as hard. The slow one stops in about six metres. The fast one needs twenty five. Brakes remove energy at so many joules for every metre, and double the speed is four times the energy.",
          items: [
            ...[230, 400].map((y, i) => ({ t: 'line', x1: 60, y1: y, x2: 920, y2: y, col: 'dim', w: 2, at: 1 })), { t: 'line', x1: 172, y1: 150, x2: 172, y2: 440, col: 'rose', dash: [6, 6], w: 2, at: 2 }, txt(172, 130, 'brakes on', { al: 'c', col: 'rose', at: 2 }),
            { t: 'art', x: 120, y: 229, paths: car(STEEL), at: 1, until: 2 }, { t: 'art', x: 120, y: 399, paths: car(RED), at: 1, until: 2 },
            { t: 'art', x: `(120+280*${S(`0.5*${loop(7)}`, 0, 1.25)}-112*${S(`0.5*${loop(7)}`, 0, 1.25)}^2)`, y: 229, paths: car(STEEL), at: 2, dur: .1 }, { t: 'art', x: `(120+560*${S(`0.5*${loop(7)}`, 0, 2.5)}-112*${S(`0.5*${loop(7)}`, 0, 2.5)}^2)`, y: 399, paths: car(RED), at: 2, dur: .1 },
            txt(60, 168, '$10\\,\\text{m s}^{-1}$', { col: 'gold2', at: 1 }), txt(60, 338, '$20\\,\\text{m s}^{-1}$', { col: 'gold2', at: 1 }),
            { t: 'brace', x1: 172, y1: 254, x2: 347, y2: 254, at: 3 }, txt(260, 276, '$6.25\\,\\text{m}$', { al: 'c', px: 20, at: 3 }), { t: 'brace', x1: 172, y1: 424, x2: 872, y2: 424, at: 4 }, txt(522, 446, '$25\\,\\text{m}$', { al: 'c', px: 20, at: 4 }),
            txt(480, 498, '$F\\,d = \\tfrac12mv^2 \\;\\Rightarrow\\; d \\propto v^2$', { al: 'c', px: 24, col: 'gold2', at: 5 }) ] },
      ] },

      { t: 'Energy you can get back', sub: 'Potential energy, and its one condition', s: [
        { k: 'draw', h: 'The lift and the stairs',
          n: "Get a box to the top floor. One goes straight up. One takes the stairs. Gravity only notices the upward bits, and those add up to the same height either way. So both trips cost exactly m g h, and coming down, you get exactly m g h back. Friction is nothing like that. A longer road always costs more, and none of it comes back.",
          items: [
            { t: 'line', x1: 60, y1: 481, x2: 900, y2: 481, col: 'dim', w: 2, at: 0 }, { t: 'line', x1: 130, y1: 150, x2: 130, y2: 480, col: 'dim', dash: [6, 6], w: 1.8, at: 1 },
            { t: 'art', x: 130, y: `(480-66*${S(loop(8), .5, 5.5)})`, paths: box(54, 46), at: 1 },
            { t: 'path', pts: [[250, 480], [320, 480], [320, 414], [420, 414], [420, 348], [520, 348], [520, 282], [620, 282], [620, 216], [720, 216], [720, 150], [800, 150]], col: 'ink', w: 3, at: 2 },
            ...[0, 1, 2, 3, 4].map(i => ({ t: 'line', x1: 320 + 100 * i, y1: 480 - 66 * i, x2: 320 + 100 * i, y2: 414 - 66 * i, col: 'blue', w: 6, at: 3 })),
            { t: 'art', x: `(290+${[0, 1, 2, 3, 4].map(i => `100*${S(loop(8), .9 + i * 1.2, 1.5 + i * 1.2)}/0.6`).join('+')})`, y: `(480-${[0, 1, 2, 3, 4].map(i => `66*${S(loop(8), .3 + i * 1.2, .9 + i * 1.2)}/0.6`).join('-')})`, paths: box(46, 40, RED, 'ink'), at: 2 },
            { t: 'line', x1: 130, y1: 150, x2: 720, y2: 150, col: 'dim', dash: [4, 7], w: 1.4, at: 3 }, { t: 'brace', x1: 860, y1: 150, x2: 860, y2: 480, at: 4 }, txt(846, 320, '$h$', { al: 'r', px: 24, at: 4 }),
            txt(480, 455, 'both: $W_{\\text{gravity}} = -mgh$', { px: 22, col: 'blue', at: 4 }), txt(180, 180, 'friction: $-f\\times$ (length of the road)', { col: 'rose', at: 5 }) ] },
        { k: 'def', term: 'Conservative force', text: 'A force whose work depends only on the two ends, not on the path: gravity, springs, electrostatic forces. Only such a force has a potential energy, with $\\Delta U = -W$. Near the ground $U = mgh$; in a spring $U = \\tfrac12kx^2$. Zero goes wherever you like.',
          n: "A force like that is called conservative: its work depends only on the two ends. Only then can you store the work as potential energy, which changes by minus the work done. If nothing but conservative forces do work, kinetic plus potential stays constant." },
        { k: 'draw', h: 'Galileo puts a nail in the way',
          n: "Galileo liked this one. Let a pendulum go from a certain height. Now hammer in a nail, so the string catches halfway. The bob swings up a completely different, tighter curve. How high? The same height. It always runs out of kinetic energy at the same level. And anywhere along the way, the drop below that level tells you its speed.",
          items: [
            { t: 'line', x1: 240, y1: 128, x2: 420, y2: 128, col: 'ink', w: 5, at: 1 },
            { t: 'line', x1: 110, y1: 321.5, x2: 560, y2: 321.5, col: 'violet', dash: [7, 6], w: 2, at: 1 }, txt(104, 300, 'start level', { col: 'violet', at: 1 }),
            { t: 'circle', x: 338, y: 268, r: 6, col: 'gold2', fill: 'gold2', at: 2 }, txt(352, 258, 'nail', { col: 'gold2', at: 2 }),
            rope(330, 130, '(330-250*sin(0.69813*cos(1.309*t)))', '(130+250*cos(0.69813*cos(1.309*t)))', { at: 1, until: 2, dur: .1 }), { t: 'circle', x: '(330-250*sin(0.69813*cos(1.309*t)))', y: '(130+250*cos(0.69813*cos(1.309*t)))', r: 15, col: 'ink', fill: RED, at: 1, until: 2, dur: .1 },
            rope(330, 130, KX, KY, { at: 2, dur: .1 }), rope(KX, KY, BX, BY, { at: 2, dur: .1 }), { t: 'arrow', x1: BX, y1: BY, x2: BX, y2: 321.5, col: 'gold', w: 5, at: 2, dur: .1, hs: 9 }, { t: 'circle', x: BX, y: BY, r: 15, col: 'ink', fill: RED, at: 2, dur: .1 },
            { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const a = -.698 + .698 * i / 40; return [330 + 250 * Math.sin(a), 130 + 250 * Math.cos(a)]; }), col: 'dim', dash: [4, 6], w: 1.6, at: 1 }, { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const a = 1.084 * i / 40; return [330 + 110 * Math.sin(a), 270 + 110 * Math.cos(a)]; }), col: 'dim', dash: [4, 6], w: 1.6, at: 3 },
            txt(600, 180, '$K + U = \\text{constant}$', { px: 24, col: 'violet', at: 5 }), txt(600, 250, '$mgh = \\tfrac12mv^2$', { px: 24, at: 6 }), txt(600, 320, '$v = \\sqrt{2gh}$', { px: 26, col: 'gold2', at: 6 }), txt(600, 370, '$h$: drop below the start', { col: 'gold', at: 6 }), txt(600, 400, 'tension $\\perp$ motion: no work', { col: 'dim', at: 6.5 }) ] },
        { k: 'q', q: 'A roller coaster car starts from rest $20\\,\\text{m}$ above the ground and runs, without friction, over a hill $12\\,\\text{m}$ high. Take $g = 9.81\\,\\text{m s}^{-2}$. Its speed at the top of the hill is',
          qn: 'A roller coaster car starts from rest, twenty metres up, and runs without friction over a hill twelve metres high. How fast is it at the top of the hill?',
          o: ['$12.5\\,\\text{m s}^{-1}$', '$15.3\\,\\text{m s}^{-1}$', '$19.8\\,\\text{m s}^{-1}$', 'impossible without the mass'], c: 0, a: '$v = \\sqrt{2(9.81)(20 - 12)} = 12.5\\,\\text{m s}^{-1}$',
          fig: [ { t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const x = i / 60, h = x < .5 ? 11 + 9 * Math.cos(2 * Math.PI * x) : 7 + 5 * Math.cos(4 * Math.PI * (x - .75)); return [580 + 340 * x, 440 - 12 * h]; }), col: 'ink', w: 4 }, { t: 'line', x1: 570, y1: 441, x2: 940, y2: 441, col: 'dim', w: 2 }, { t: 'line', x1: 580, y1: 200, x2: 940, y2: 200, col: 'violet', dash: [6, 6], w: 1.8 }, { t: 'circle', x: 584, y: 190, r: 10, col: 'ink', fill: RED }, { t: 'arrow', x1: 835, y1: 286, x2: 835, y2: 204, col: 'gold', w: 4 }, txt(848, 244, '$8\\,\\text{m}$', { col: 'gold', px: 20 }), txt(594, 330, '$20\\,\\text{m}$', { px: 18 }), txt(835, 380, '$12\\,\\text{m}$', { al: 'c', px: 18 }) ],
          w: ['What counts is the drop from the start: $8.0\\,\\text{m}$', '$19.8$ is the speed at ground level, $15.3$ uses the height of the hill', 'The mass cancels: $mgh = \\tfrac12mv^2$'],
          an: 'Twelve point five. Measure down from the start level: eight metres. Fifteen point three uses the height of the hill, and nineteen point eight is the speed at the ground. The mass cancels, so nobody has to weigh the passengers.' },
      ] },

      { t: 'Friction sends a bill', sub: 'Keep the accounts honest', s: [
        { k: 'eq', h: 'Energy, with friction', lines: ['K_1 + U_1 = K_2 + U_2 + f\\,d', '\\text{what you had} = \\text{what you have} + \\text{what got warm}'], box: 0, at: [0, 1], note: '$d$ is the whole distance slid, every bend included.',
          n: "With friction, add one more line to the accounts. What you had at the start equals what you have at the end, plus the force of friction times the whole distance slid. Nothing vanishes. It's just warm now, and no use to you." },
        { k: 'calc', h: 'The playground slide', q: 'A $25\\,\\text{kg}$ child goes down a slide from rest. The top is $2.4\\,\\text{m}$ above the bottom, the slide is $4.0\\,\\text{m}$ long, and she arrives at $5.5\\,\\text{m s}^{-1}$. Find the average friction force. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'A twenty five kilogram child goes down a slide from rest. It drops two point four metres, along a four metre slide, and she arrives at five point five metres per second. Find the average friction.',
          fig: [ { t: 'path', pts: Array.from({ length: 41 }, (_, i) => { const q = i / 40, e = q * q * (3 - 2 * q); return [600 + 300 * q, 220 + 210 * (0.35 * q + 0.65 * e)]; }), col: 'ink', w: 4 }, { t: 'line', x1: 600, y1: 220, x2: 600, y2: 430, col: 'dim', w: 2 }, { t: 'line', x1: 580, y1: 431, x2: 940, y2: 431, col: 'dim', w: 2 }, { t: 'person', x: 622, y: 178, s: .62, col: 'gold' }, { t: 'brace', x1: 575, y1: 220, x2: 575, y2: 430 }, txt(612, 350, '$2.4\\,\\text{m}$', {}), txt(780, 290, '$4.0\\,\\text{m}$ long', {}),
            { t: 'arrow', x1: 860, y1: 380, x2: 930, y2: 402, col: 'gold2', w: 4 }, txt(912, 368, '$5.5$', { col: 'gold2', al: 'c' }) ],
          steps: [
            { s: '$mgh = 25\\times9.81\\times2.4 = 589\\,\\text{J}$', why: 'what gravity hands over', n: 'Gravity hands over m g h: five hundred and eighty nine joules.' },
            { s: '$\\tfrac12mv^2 = \\tfrac12\\times25\\times5.5^2 = 378\\,\\text{J}$', why: 'what she still has at the bottom', n: 'At the bottom she has three hundred and seventy eight of them.' },
            { s: '$f\\,d = 589 - 378 = 211\\,\\text{J}$', why: 'the rest went into friction', n: 'The missing two hundred and eleven have gone into warm trousers.' },
            { s: '$f = \\dfrac{211}{4.0} = 53\\,\\text{N}$', why: 'along the slide, not the drop', n: 'Spread that over four metres of slide, not two point four of drop: fifty three newtons. And notice, we never asked what shape the slide was.' } ] },
      ] },

      { t: 'Power', sub: 'How fast the energy moves', s: [
        { k: 'draw', h: 'Why every car has a top speed',
          n: "Power is work per second, so for a steady push it's force times velocity. Now give an engine a fixed power. Go faster, and its push has to get weaker: P over v. Meanwhile the drag is there all the time. The gap between them is what accelerates you. It shrinks, and shrinks, and where the curves cross, that's your top speed.",
          items: [
            { t: 'graph', x: 120, y: 148, w: 500, h: 312, xr: [0, 40], yr: [0, 6], xt: [[10, '10'], [20, '20'], [30, '30']], yt: [[1.5, '1.5'], [3, '3'], [4.5, '4.5']], fns: [{ f: '45/x', a: 7.5, b: 40, col: 'lime' }], at: 1, dur: 1.6 },
            { t: 'graph', x: 120, y: 148, w: 500, h: 312, xr: [0, 40], yr: [0, 6], fns: [{ f: '1.5', col: 'rose' }], at: 3, dur: 1 },
            txt(126, 122, 'force / kN', { col: 'dim', at: 1 }), txt(630, 492, 'speed / m s$^{-1}$', { al: 'r', col: 'dim', at: 1 }), txt(262, 236, 'push $= P/v$', { col: 'lime', px: 20, at: 2 }), txt(140, 406, 'drag $R$', { col: 'rose', px: 20, at: 3 }),
            { t: 'arrow', x1: CX(vc), y1: CY('1.5'), x2: CX(vc), y2: CY(`45/${vc}`), col: 'violet', w: 5, at: 4, dur: .1 }, { t: 'line', x1: 495, y1: 382, x2: 495, y2: 460, col: 'gold2', dash: [5, 5], w: 2, at: 5 }, { t: 'circle', x: 495, y: 382, r: 8, col: 'gold2', w: 3, at: 5 },
            { t: 'line', x1: 660, y1: 351, x2: 930, y2: 351, col: 'dim', w: 2, at: 4 }, { t: 'flow', pts: [[930, 366], [665, 366]], speed: 190, n: 7, col: 'dim', r: 3, at: 4 }, { t: 'art', x: 790, y: 350, paths: car(STEEL), at: 4 },
            { t: 'arrow', x1: 844, y1: 332, x2: `(844+450/${vc}*1.7)`, y2: 332, col: 'lime', w: 5, at: 4, dur: .1 }, { t: 'arrow', x1: 736, y1: 332, x2: 710.5, y2: 332, col: 'rose', w: 5, at: 4 },
            txt(790, 250, '$ma = \\dfrac Pv - R$', { al: 'c', col: 'violet', px: 22, at: 4 }), txt(790, 430, '$v_{\\max} = \\dfrac PR$', { al: 'c', col: 'gold2', px: 26, at: 5 }), txt(790, 150, '$P = \\dfrac{dW}{dt} = Fv$', { al: 'c', px: 24, at: 0 }) ] },
        { k: 'calc', h: 'The same car, on a hill', q: 'A $900\\,\\text{kg}$ car has a maximum power of $45\\,\\text{kW}$ and meets a constant resistance of $1500\\,\\text{N}$. Find its top speed on the level, its acceleration at $15\\,\\text{m s}^{-1}$, and its top speed up a hill with $\\sin\\theta = 0.080$. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'That car: nine hundred kilograms, forty five kilowatts, fifteen hundred newtons of drag. Find its top speed, its acceleration at fifteen metres per second, and its top speed up the hill.',
          fig: [ { t: 'path', pts: [[570, 420], [930, 420], [930, 340]], close: true, col: 'ink', fill: 'rgba(138,95,53,.4)' }, { t: 'art', x: 760, y: 377, rot: -12.5, s: .95, paths: car(STEEL) }, { t: 'arrow', x1: 811, y1: 343, x2: 905, y2: 322, col: 'lime', w: 4 }, txt(890, 296, '$P/v$', { col: 'lime', al: 'c' }), { t: 'arrow', x1: 712, y1: 372, x2: 650, y2: 386, col: 'rose', w: 4 }, txt(640, 360, '$R$', { col: 'rose', al: 'c' }), { t: 'arrow', x1: 760, y1: 365, x2: 760, y2: 485, col: 'blue', w: 4 }, txt(774, 470, '$mg$', { col: 'blue' }) ],
          steps: [
            { s: '$v_{\\max} = \\dfrac PR = \\dfrac{45\\,000}{1500} = 30\\,\\text{m s}^{-1}$', why: 'top speed: push equals drag', n: 'On the level, push equals drag at top speed. Forty five thousand over fifteen hundred: thirty metres per second.' },
            { s: '$a = \\dfrac{45\\,000/15 - 1500}{900} = 1.67\\,\\text{m s}^{-2}$', why: 'push minus drag, over mass', n: 'At fifteen, the push is three thousand newtons. Take off the drag, divide by the mass: one point six seven.' },
            { s: '$P = (R + mg\\sin\\theta)\\,v \\;\\Rightarrow\\; v = \\dfrac{45\\,000}{1500 + 706} = 20.4\\,\\text{m s}^{-1}$', why: 'the hill pulls back too', n: 'On the hill, part of the weight pulls back as well, seven hundred and six newtons. So the top speed drops to twenty point four.' } ] },
        { k: 'q', q: 'Sand falls straight down on to a conveyor belt at $20\\,\\text{kg s}^{-1}$. The belt moves at a steady $1.5\\,\\text{m s}^{-1}$. The extra power its motor must supply is',
          qn: 'Here is a nasty one. Sand falls straight down on to a belt, twenty kilograms every second. The belt moves at a steady one point five metres per second. What extra power must the motor give?',
          o: ['$22.5\\,\\text{W}$', '$30\\,\\text{W}$', '$45\\,\\text{W}$', '$294\\,\\text{W}$'], c: 2, a: '$F = 20\\times1.5 = 30\\,\\text{N}$, so $P = Fv = 45\\,\\text{W}$',
          fig: [ { t: 'line', x1: 600, y1: 381, x2: 900, y2: 381, col: 'ink', w: 4 }, { t: 'line', x1: 600, y1: 431, x2: 900, y2: 431, col: 'ink', w: 4 }, { t: 'circle', x: 600, y: 406, r: 25, col: 'ink' }, { t: 'circle', x: 900, y: 406, r: 25, col: 'ink' }, ...[0, 1, 2].map(i => ({ t: 'flow', pts: [[650 + 9 * i, 180], [650 + 9 * i, 372]], speed: 170 + 15 * i, n: 9, col: 'gold2', r: 3 })), ...[0, 1].map(i => ({ t: 'flow', pts: [[650 + 9 * i, 374 - 7 * i], [905, 374 - 7 * i]], speed: 60, n: 18, col: 'gold2', r: 3 })), { t: 'arrow', x1: 740, y1: 406, x2: 820, y2: 406, col: 'lime', w: 4 }, { t: 'text', x: 700, y: 220, s: '$20\\,\\text{kg s}^{-1}$', col: 'gold2', px: 18 }, { t: 'text', x: 780, y: 462, s: '$1.5\\,\\text{m s}^{-1}$', col: 'lime', px: 18, al: 'c' } ],
          w: ['Each second $20\\,\\text{kg}$ gains $1.5\\,\\text{m s}^{-1}$: momentum rises at $30\\,\\text{N}$, and $P = Fv$', '$22.5\\,\\text{W}$ is only the kinetic energy; the sand skids first, and as much again becomes heat', '$30$ is the force in newtons', '$294$ is $20\\times9.81\\times1.5$: nothing is being lifted'],
          an: 'Forty five watts. The sand gains momentum at thirty newtons, and force times speed is forty five. Most people say twenty two point five, the kinetic energy. But the sand skids before it catches up, and that heat takes exactly the other half. An efficiency of fifty percent, at best.' },
      ] },

      { t: 'One graph, the whole motion', sub: 'Where the Olympiad lives', s: [
        { k: 'draw', h: 'A hill and a valley',
          n: "Here's a graph of potential energy against position. Give a body total energy zero: a level line. Kinetic energy is the gap between the line and the curve. Where the gap closes, the body stops and turns back. So it's trapped, here. The force is minus the slope, always pushing downhill. At the bottom it's zero, and stable. On top of the hump it's also zero, but breathe on it and it's gone.",
          items: [
            { t: 'graph', x: 100, y: 130, w: 500, h: 360, xr: [-2.3, 2.3], yr: [-3, 3.2], xt: [[-2, '−2'], [1, '1'], [2, '2']], yt: [[2, '2'], [-2, '−2']], fns: [{ f: 'x^3-3*x', col: 'blue' }], at: 0, dur: 2 },
            txt(364, 122, '$U$ / J', { col: 'blue', at: 0 }), txt(622, 316, '$x$ / m', { col: 'dim', at: 0 }),
            { t: 'line', x1: 100, y1: 315.8, x2: 600, y2: 315.8, col: 'violet', w: 3, at: 1 }, txt(190, 338, '$E = 0$', { col: 'violet', px: 20, at: 1 }),
            { t: 'arrow', x1: PX(wx), y1: PY(wU), x2: PX(wx), y2: 315.8, col: 'gold', w: 5, at: 2, dur: .1, hs: 9 }, { t: 'circle', x: PX(wx), y: PY(wU), r: 10, col: 'ink', fill: RED, at: 2, dur: .1 },
            { t: 'circle', x: 350, y: 315.8, r: 7, col: 'gold2', w: 3, at: 3 }, { t: 'circle', x: 538.3, y: 315.8, r: 7, col: 'gold2', w: 3, at: 3 },
            txt(660, 150, '$K = E - U$', { col: 'gold', px: 24, at: 2 }), txt(660, 200, 'turns back where $U = E$', { col: 'gold2', at: 3 }), txt(660, 260, '$F = -\\dfrac{dU}{dx}$', { px: 24, at: 5 }),
            txt(458.7, 462, 'stable', { col: 'lime', al: 'c', at: 6 }), { t: 'circle', x: 241.3, y: 199.7, r: 9, col: 'rose', w: 3, at: 7 }, txt(241, 172, 'unstable', { col: 'rose', al: 'c', at: 7 }), txt(660, 385, '$U^{\\prime\\prime} > 0$: valley, stable', { col: 'lime', at: 6 }), txt(660, 418, '$U^{\\prime\\prime} < 0$: hilltop, unstable', { col: 'rose', at: 7 }) ] },
        { k: 'q', q: 'A body moves with potential energy $U = x^4 - 8x^2$ ($U$ in J, $x$ in m). It is in stable equilibrium at',
          qn: 'A body has potential energy x to the fourth, minus eight x squared. Where is it in stable equilibrium?',
          o: ['$x = 0$ only', '$x = \\pm1.15$', '$x = \\pm2$', '$x = \\pm2.83$'], c: 2, a: '$x = \\pm2\\,\\text{m}$',
          w: ['$U^\\prime = 4x^3 - 16x = 0$ gives $x = 0$ and $x = \\pm2$', '$U^{\\prime\\prime} = 12x^2 - 16$: $+32$ at $\\pm2$ (stable), $-16$ at $0$ (unstable)', '$\\pm2.83$ is where $U = 0$, which means nothing special', '$\\pm1.15$ is where $U^{\\prime\\prime} = 0$, where the force between them is strongest'],
          an: 'At plus and minus two. The slope is zero at nought and at plus or minus two. The second derivative is positive only at two, so those are valleys, and nought is a hilltop. Two point eight three is just where U is zero, and that means nothing.' },
        { k: 'tip', oly: true, h: 'Every valley is a spring',
          p: 'Close to a minimum, $U \\approx U(x_0) + \\tfrac12U^{\\prime\\prime}(x_0)(x - x_0)^2$. That is a spring with $k = U^{\\prime\\prime}(x_0)$, so $\\omega = \\sqrt{\\dfrac{U^{\\prime\\prime}(x_0)}{m}}$.',
          n: "Zoom in on the bottom of any smooth valley, and it looks like a parabola. But a parabola is a spring. So small oscillations have k equal to the second derivative of U, and omega is the root of k over m. That's how you get the vibration of a molecule out of its energy curve." },
        { k: 'draw', h: 'The chain that pulls itself off',
          n: "A chain lies on a smooth table, with a bit hanging over. Let go. The more that hangs, the harder it pulls, so the force never stops changing. With Newton that's a differential equation. With energy, one line. The hanging part has its centre halfway down, so potential energy falls as x squared, and every link shares one speed.",
          items: [
            { t: 'line', x1: 90, y1: 181, x2: 430, y2: 181, col: 'ink', w: 4, at: 0 }, { t: 'line', x1: 428, y1: 181, x2: 428, y2: 520, col: 'dim', w: 2, at: 0 },
            rope(185, 172, 438, 172, { at: 0, until: 1, w: 8, col: 'gold2' }), rope(438, 172, 438, 257, { at: 0, until: 1, w: 8, col: 'gold2' }),
            rope(`(438-(340-${ch}))`, 172, 438, 172, { at: 1, dur: .1, w: 8, col: 'gold2' }), rope(438, 172, 438, `(172+${ch})`, { at: 1, dur: .1, w: 8, col: 'gold2' }), { t: 'arrow', x1: 454, y1: `(172+${ch}/2)`, x2: 454, y2: `(172+${ch}/2+0.45*${ch})`, col: 'blue', w: 4, at: 1, dur: .1 },
            { t: 'line', x1: 468, y1: 172, x2: 500, y2: 172, col: 'dim', dash: [4, 5], w: 1.4, at: 0 }, { t: 'line', x1: 468, y1: 257, x2: 500, y2: 257, col: 'dim', dash: [4, 5], w: 1.4, at: 0 }, { t: 'brace', x1: 488, y1: 172, x2: 488, y2: 257, at: 0 }, txt(500, 215, '$d$', { px: 22, at: 0 }), txt(250, 145, 'length $L$, mass $M$', { al: 'c', at: 0 }),
            txt(560, 215, '$U = -\\dfrac{Mx}{L}\\,g\\,\\dfrac x2$', { col: 'blue', px: 24, at: 5 }), txt(560, 310, '$\\tfrac12Mv^2 = \\dfrac{Mg}{2L}(x^2 - d^2)$', { px: 22, at: 5.3 }), txt(560, 412, '$v = \\sqrt{\\dfrac{g(L^2 - d^2)}{L}}$', { px: 26, col: 'gold2', at: 5.7 }), txt(560, 492, 'as the last link leaves', { col: 'dim', at: 5.7 }) ] },
      ] },

      { t: 'Put it to work', sub: 'A crash into a spring, then an exam', s: [
        { k: 'calc', h: 'Into the spring, and out again', q: 'A $0.40\\,\\text{kg}$ block at $4.0\\,\\text{m s}^{-1}$ on a rough floor ($\\mu_k = 0.25$) reaches a light spring, $k = 160\\,\\text{N m}^{-1}$. How far does it squeeze the spring, and how fast is it thrown back out? Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'A zero point four kilogram block, at four metres per second, runs into a spring of one hundred and sixty newtons per metre, on a floor with mu k zero point two five. How far does it squeeze it, and how fast does it leave?',
          fig: [ { t: 'line', x1: 570, y1: 361, x2: 930, y2: 361, col: 'dim', w: 2 }, { t: 'rect', x: 914, y: 280, w: 14, h: 80, col: 'ink', fill: 'rgba(240,244,232,.2)' }, { t: 'path', pts: [[914, 330], [903, 315], [881, 345], [859, 315], [837, 345], [815, 315], [793, 345], [782, 330]], col: 'gold2', w: 3 }, { t: 'art', x: 650, y: 360, paths: box(60, 54, STEEL, 'ink') }, { t: 'arrow', x1: 684, y1: 333, x2: 754, y2: 333, col: 'gold', w: 4 }, txt(722, 290, '$4.0\\,\\text{m s}^{-1}$', { al: 'c', col: 'gold' }), { t: 'arrow', x1: 620, y1: 354, x2: 580, y2: 354, col: 'rose', w: 4 }, txt(600, 384, '$0.981\\,\\text{N}$', { al: 'c', col: 'rose', step: 0 }), { t: 'brace', x1: 782, y1: 392, x2: 830, y2: 392, step: 2 }, txt(806, 416, '$0.194\\,\\text{m}$', { al: 'c', step: 2 }) ],
          steps: [
            { s: '$\\tfrac12mv_0^2 = 3.2\\,\\text{J}$, $\\quad f = \\mu_kmg = 0.981\\,\\text{N}$', why: 'what it has, and what each metre costs', n: 'It arrives with three point two joules, and friction charges zero point nine eight one joules a metre.' },
            { s: '$3.2 = \\tfrac12(160)x^2 + 0.981x$', why: 'at the deepest point it is at rest', n: 'At the deepest point it has stopped. So three point two is the spring energy, eighty x squared, plus the friction bill, which also has an x in it.' },
            { s: '$80x^2 + 0.981x - 3.2 = 0 \\;\\Rightarrow\\; x = 0.194\\,\\text{m}$', why: 'the positive root', n: 'That is a quadratic, and the positive root is zero point one nine four metres. Without friction it would be zero point two.' },
            { s: '$\\tfrac12mv^2 = 3.2 - 2(0.981)(0.194) = 2.82\\,\\text{J} \\;\\Rightarrow\\; v = 3.75\\,\\text{m s}^{-1}$', why: 'the spring gives all back; friction charges both ways', n: 'Coming out, the spring returns everything it took, but friction charges for the way back too. Two point eight two joules left: three point seven five metres per second.' } ] },
        { k: 'tip', h: 'Write it in words first', p: '"Loss of potential energy = gain of kinetic energy + work done against friction." Then the symbols. The sentence shows which forces you counted, and it earns the method mark even if the arithmetic slips.',
          n: "An exam habit. Write the energy equation in words before the symbols: loss of potential equals gain of kinetic, plus work against friction. It can keep you the method mark when the arithmetic goes wrong." },
        { k: 'xq', ctx: 'A $0.20\\,\\text{kg}$ block is pushed against a light spring, $k = 500\\,\\text{N m}^{-1}$, squeezing it by $0.080\\,\\text{m}$ on a smooth floor. It is released, and then slides up a ramp at $30^\\circ$ where friction is a constant $0.30\\,\\text{N}$. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'A zero point two kilogram block squeezes a spring of five hundred newtons per metre by eight centimetres, on a smooth floor. It is let go, and then slides up a thirty degree ramp, where friction is a steady zero point three newtons.',
          parts: [
            { q: 'Use a force–extension graph to show that the spring stores $\\tfrac12kx^2$.', qn: 'Use a force and extension graph to show that the spring stores a half k x squared.', m: 2,
              a: ['M1 Work done is the area under the straight line $F = kx$', 'A1 Area $= \\tfrac12\\times x\\times kx = \\tfrac12kx^2$'],
              an: 'A mark for saying the work is the area under the line, and one for the triangle: half times x times k x.' },
            { q: 'Find the speed of the block as it leaves the spring.', qn: 'Find its speed as it leaves the spring.', m: 2,
              a: ['M1 $\\tfrac12(500)(0.080)^2 = 1.6\\,\\text{J} = \\tfrac12(0.20)v^2$', 'A1 $v = 4.0\\,\\text{m s}^{-1}$'],
              an: 'One point six joules, all of it kinetic, so four metres per second.' },
            { q: 'How far along the ramp does it go?', qn: 'How far along the ramp does it go?', m: 3,
              a: ['M1 $1.6 = mgs\\sin30^\\circ + 0.30s$', 'M1 $1.6 = (0.981 + 0.30)s$', 'A1 $s = 1.25\\,\\text{m}$'],
              an: 'Gravity and friction share the bill: zero point nine eight one plus zero point three, for every metre. That gives one point two five metres.' },
            { q: 'It slides back down. Find its speed at the bottom.', qn: 'It slides back. How fast is it at the bottom?', m: 2,
              a: ['M1 $K = 1.6 - 2(0.30)(1.25) = 0.85\\,\\text{J}$', 'A1 $v = 2.9\\,\\text{m s}^{-1}$'], w: 'Forgetting that friction acts on both trips gives $3.5\\,\\text{m s}^{-1}$.',
              an: 'Friction is paid twice, up and down. Zero point eight five joules are left, which is two point nine metres per second.' } ] },
        { k: 'sum', p: ['$W = Fs\\cos\\theta$, or the area under $F$–$x$; spring: $\\tfrac12kx^2$', 'Total work $= \\Delta\\left(\\tfrac12mv^2\\right)$', '$K_1 + U_1 = K_2 + U_2 + fd$: only the ends matter, except to friction', '$P = Fv$, and at top speed the push equals everything pulling back', '$F = -dU/dx$; turning points at $U = E$; valleys are stable'],
          n: "So. Work is force along the move, or an area. All of it together becomes a half m v squared. Conservative forces look only at the ends, and friction counts every metre. Power is force times speed. And one graph of U tells you where a body can go, and where it will stay. Which is why those two beads had to tie." },
      ] },
    ],
  });
})();
