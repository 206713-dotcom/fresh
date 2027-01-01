// OFM Physics, topic 8 — Statics, the whole topic in one lesson. Format: beyond/FORMAT.md section 7.
// Colours: weights white, pushes and pulls rose, friction violet, centre of gravity gold, geometry blue.
(function () {
  const PI = Math.PI, RAD = PI / 180, F1 = 'rgba(140,200,255,.16)', F2 = 'rgba(140,200,255,.42)';
  const min = (a, b) => `((${a})+(${b})-abs((${a})-(${b})))/2`, pos = a => `(abs(${a})+(${a}))/2`, loop = T => `(t-${T}*floor(t/${T}))`;
  const dotD = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`, ringD = r => dotD(0, 0, r);
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  // an arrow as a path, for shapes that move: along +x, n long, turned by a (degrees) about (x, y)
  const arr = (x, y, n, a) => { const c = Math.cos(a * RAD), s = Math.sin(a * RAD), P = (u, v) => `${(x + u * c - v * s).toFixed(1)} ${(y + u * s + v * c).toFixed(1)}`; return `M${P(0, 0)}L${P(n, 0)}M${P(n - 14, -8)}L${P(n, 0)}L${P(n - 14, 8)}`; };
  // a plot box made of plain lines: axes, curves, ticks
  const plot = (x, y, w, h, x0, x1, y1, fns, at, o = {}) => { const X = v => x + (v - x0) / (x1 - x0) * w, Y = v => y + h - v / y1 * h; return { X, Y, items: [
    A(x, y + h, x + w + 16, y + h, 'axis', { w: 2, at, hs: 10 }), A(x, y + h, x, y - 16, 'axis', { w: 2, at, hs: 10 }),
    ...(o.xt || []).flatMap(([v, t]) => [L(X(v), y + h - 5, X(v), y + h + 5, { col: 'axis', w: 1.6, at }), T(X(v), y + h + 20, t, { col: 'dim', px: 17, al: 'c', at })]),
    ...(o.yt || []).flatMap(([v, t]) => [L(x - 5, Y(v), x + 5, Y(v), { col: 'axis', w: 1.6, at }), T(x - 12, Y(v), t, { col: 'dim', px: 17, al: 'r', at })]),
    ...fns.map(F => ({ t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const v = F.a + (F.b - F.a) * i / 120; return [X(v), Y(F.f(v))]; }), col: F.col, w: 3.2, dash: F.dash, at: F.at == null ? at : F.at, dur: 1.4 }))] }; };
  const MAN = [{ d: dotD(0, -58, 11), fill: 'gold2' }, { d: 'M0 -46L0 -20M0 -40L16 -30M0 -40L-14 -28M0 -20L9 0M0 -20L-9 0', col: 'gold2', w: 4 }];

  // the ladder that slips: 370 px long, foot sliding left; a climber reaches four fifths of the way, then it goes
  const u9 = loop(15), climb = `(0.08+0.72*${min(pos(u9 + '-1.8') + '/6.6', 1)})`, slip = min(pos(u9 + '-8.8') + '/1.1', 1), ang = `((65-48*(${slip})^2)*${RAD.toFixed(7)})`, foot = `(700-370*cos(${ang}))`;
  // a person walking on a plank: 0.3 m to 3.7 m and back, 190 px to a metre from x = 100
  const walk = '(2-1.7*cos(0.5*t))';
  // an odd flat plate, its centre of gravity worked out, hung from two of its corners
  const PL = [[-95, -70], [20, -105], [105, -30], [60, 95], [-60, 70]].map(p => p.map(v => v * 1.45)), cg = (() => { let a = 0, x = 0, y = 0; PL.forEach((p, i) => { const q = PL[(i + 1) % PL.length], c = p[0] * q[1] - q[0] * p[1]; a += c; x += (p[0] + q[0]) * c; y += (p[1] + q[1]) * c; }); return [x / (3 * a), y / (3 * a)]; })();
  const hung = (P, extra) => { const turnTo = 90 - Math.atan2(cg[1] - P[1], cg[0] - P[0]) / RAD, sh = p => `${(p[0] - P[0]).toFixed(1)} ${(p[1] - P[1]).toFixed(1)}`; return { rot: turnTo, paths: [{ d: 'M' + PL.map(sh).join('L') + 'Z', fill: F2, col: 'blue', w: 3 }, ...(extra || []).map(Q => { const g = [cg[0] - Q[0], cg[1] - Q[1]], n = Math.hypot(g[0], g[1]), e = [Q[0] + g[0] / n * 250, Q[1] + g[1] / n * 250]; return { d: `M${sh(Q)}L${sh(e)}`, col: 'gold2', w: 2 }; }), { d: dotD(0, 0, 5), fill: 'ink' }] }; };
  const Ha = [-118, -92], Hb = [128, -42], h1 = hung(Ha), h2 = hung(Hb, [Ha]);
  // friction a ladder needs, as a share of its weight
  const need = v => 1 / (2 * Math.tan(v * RAD)), LG = plot(590, 160, 300, 260, 30, 85, 0.9, [{ f: need, a: 31, b: 84, col: 'violet', at: 4 }, { f: () => .35, a: 30, b: 85, col: 'green', dash: [7, 6], at: 5 }], 4, { xt: [[40, '$40^\\circ$'], [60, '$60^\\circ$'], [80, '$80^\\circ$']], yt: [[.35, '$\\mu$']] });
  const th = `((60+12*cos(0.6*t))*${RAD.toFixed(7)})`;
  // a tall block on a tilting slope
  const BW = 90, BH = 230, TIP = Math.atan(BW / BH) / RAD, u8 = loop(8), tilt = `(${TIP.toFixed(4)}*${min(u8 + '/4', 1)})`, fall = `(90*(${min(pos(u8 + '-4.2') + '/1.2', 1)})^2)`, tr = `(${tilt}*${RAD.toFixed(7)})`, all = `((${tilt}+${fall})*${RAD.toFixed(7)})`;
  const cx = `(130+330*cos(${tr}))`, cy = `(470-330*sin(${tr}))`;

  BVL.add('ofm-t8', {
    title: 'Statics: choose the right point and the answer falls out',
    intro: 'A ladder holds a climber for four fifths of the way, then slips. Working out why takes two conditions, one well chosen pivot and a rule about three forces; then crates that tip, toys that cannot, and four books that reach past the edge of a table.',
    chapters: [
      { t: 'The ladder that waits', sub: 'Safe at the bottom, deadly near the top', s: [
        { k: 'draw', h: 'Why now, and not before?',
          n: "A ladder leans on a smooth wall. Somebody starts to climb. One metre up, fine. Two metres, fine. Then, four fifths of the way up, the foot shoots out. Same ladder, same floor, same person, standing still. Nobody pushed anything. So what ran out?",
          items: [
            L(700, 110, 700, 500, { col: 'dim', w: 6, at: 0 }), L(120, 502, 760, 502, { col: 'dim', w: 6, at: 0 }), T(722, 200, 'smooth', { col: 'dim', px: 18, at: 0 }), T(150, 478, 'rough floor', { col: 'dim', px: 18, at: 0 }),
            { t: 'art', x: foot, y: 500, rot: `-${ang}*57.29578`, paths: [{ d: 'M0 -7L370 -7M0 7L370 7' + Array.from({ length: 11 }, (_, i) => `M${24 + i * 32} -7L${24 + i * 32} 7`).join(''), col: 'blue', w: 3 }], at: 0, dur: .6 },
            { t: 'art', x: `${foot}+370*${climb}*cos(${ang})`, y: `492-370*${climb}*sin(${ang})`, paths: MAN, at: 0, dur: .6 },
            T(120, 150, '65° to the floor, $\\mu = 0.35$'.replace('65°', '$65^\\circ$'), { px: 20, at: 1 }), T(120, 190, 'ladder $150\\,\\text{N}$, climber $750\\,\\text{N}$', { px: 20, at: 1 }),
            T(120, 245, 'slips at $\\tfrac45$ of the way up', { col: 'rose', px: 22, at: 4 })] },
        { k: 'pts', h: 'What you will be able to do', p: ['Use the two conditions for equilibrium', 'Find where the weight acts', 'Pick a pivot that deletes what you do not know', 'Say when a ladder slips, and when a crate tips', 'Stack books past the edge of a table'],
          n: "In a few minutes you'll find that four fifths yourself, with one equation. Statics is mostly one skill: choosing where to stand when you take moments." },
      ] },

      { t: 'Two things must vanish', sub: 'Forces, and torques about any point', s: [
        { k: 'draw', h: 'Zero force is not enough',
          n: "Put two hands on a steering wheel. One pushes up, one pushes down, equally hard. The forces add to zero, so the wheel goes nowhere. But it turns. Two equal, opposite forces that aren't in line are called a couple. Each has moment F times half of d about the middle, and they add: F d. So balancing the forces isn't enough. The torques must cancel as well.",
          items: [
            { t: 'art', x: 270, y: 315, rot: '-9*t', paths: [{ d: ringD(125), col: 'blue', w: 14 }, { d: 'M-118 0L118 0M0 0L0 118', col: 'blue', w: 7 }, { d: dotD(0, 0, 16), fill: 'blue' }, { d: arr(132, 0, 120, -90), col: 'rose', w: 5 }, { d: arr(-132, 0, 120, 90), col: 'rose', w: 5 }], at: 0 },
            T(520, 170, '$\\sum\\vec F = 0$: it stays put', { px: 24, at: 2 }), T(520, 240, '$\\tau = F\\cdot\\tfrac d2 + F\\cdot\\tfrac d2 = Fd$', { px: 24, col: 'rose', at: 5 }), T(520, 290, '$d$: the gap between the two lines', { px: 18, col: 'dim', at: 5 }),
            T(520, 380, 'equilibrium needs both:', { px: 19, col: 'dim', at: 6 }), T(520, 428, '$\\sum\\vec F = 0$ and $\\sum\\tau = 0$', { px: 25, col: 'gold', at: 7 })] },
        { k: 'eq', h: 'Zero about one point, zero about all',
          lines: ['\\vec\\tau_P = \\sum \\vec r_i\\times\\vec F_i', '\\vec\\tau_Q = \\sum(\\vec r_i + \\vec a)\\times\\vec F_i = \\vec\\tau_P + \\vec a\\times\\sum\\vec F_i', '\\sum\\vec F_i = 0 \\;\\Rightarrow\\; \\vec\\tau_Q = \\vec\\tau_P'], box: 2, at: [0.5, 1, 2],
          note: '$\\vec a$ runs from $Q$ to $P$. In a plane: two force equations and one of moments, so at most three unknowns.',
          n: "About which point? Here's the gift in this topic. Move from P to Q, and the torque changes by a cross the total force. But the total force is zero. So if the torque is zero about one point, it's zero about every point. You may choose whichever one makes life easiest." },
        { k: 'draw', h: 'Watch the supports share',
          n: "Try it on a plank, resting on supports at its ends. Take moments about A, and A's own push has no arm, so it disappears. One equation gives B. Then the forces balance, and that gives A. Now let the person walk. As they near B, B pushes harder and A eases off. But the two pushes always add up to the same total.",
          items: [
            { t: 'rect', x: 100, y: 330, w: 760, h: 16, col: 'blue', fill: F2, at: 0 }, { t: 'path', pts: [[104, 348], [84, 384], [124, 384]], close: true, col: 'dim', w: 2.6, at: 0 }, { t: 'path', pts: [[856, 348], [836, 384], [876, 384]], close: true, col: 'dim', w: 2.6, at: 0 },
            T(70, 365, 'A', { px: 20, al: 'r', at: 0 }), T(890, 365, 'B', { px: 20, at: 0 }),
            { t: 'art', x: `100+190*${walk}`, y: 328, paths: MAN, at: 0.5, dur: .6 },
            A(480, 348, 480, 400, 'ink', { w: 4, at: 1 }), T(492, 395, '$120\\,\\text{N}$', { px: 18, at: 1 }),
            { t: 'art', x: `100+190*${walk}`, y: 340, paths: [{ d: arr(0, 8, 150, 90), col: 'ink', w: 4 }], at: 0.5, dur: .6 }, T(480, 515, 'person: $600\\,\\text{N}$, a distance $x$ from A', { px: 18, al: 'c', at: 1 }),
            A(104, 322, 104, `322-0.24*(660-150*${walk})`, 'rose', { w: 5, at: 1 }), A(856, 322, 856, `322-0.24*(60+150*${walk})`, 'rose', { w: 5, at: 1 }),
            T(124, 200, '$R_A$', { col: 'rose', px: 22, at: 1 }), T(836, 200, '$R_B$', { col: 'rose', px: 22, al: 'r', at: 1 }),
            T(480, 135, 'about A: $\\;4R_B = 120(2) + 600x$', { px: 22, al: 'c', at: 2 }), T(480, 185, '$R_A + R_B = 720\\,\\text{N}$', { px: 22, al: 'c', col: 'gold', at: 3 })] },
        { k: 'q', q: 'A uniform plank $4.0\\,\\text{m}$ long, of weight $200\\,\\text{N}$, rests on supports at its left end and $3.0\\,\\text{m}$ from that end. How far past the second support can a $500\\,\\text{N}$ person walk before the plank tips?',
          qn: 'A uniform plank, four metres long and two hundred newtons in weight, rests on supports at its left end, and three metres along. How far past the second support can a five hundred newton person walk before it tips?',
          o: ['$0.40\\,\\text{m}$', '$0.80\\,\\text{m}$', '$1.0\\,\\text{m}$, the very end', '$0.60\\,\\text{m}$'], c: 0, a: '$500d = 200(1.0)$, so $d = 0.40\\,\\text{m}$',
          w: ['On the point of tipping, the left support pushes with nothing', 'About the second support: the plank\'s weight acts $1.0\\,\\text{m}$ to its left', '$0.80$ takes the plank\'s arm from the wrong support; at $1.0\\,\\text{m}$ it has tipped long ago'],
          an: "Zero point four metres. As it's about to tip, the left support pushes with nothing. Take moments about the other one: five hundred d equals two hundred times one. Zero point eight measures the plank's arm from the wrong support." },
      ] },

      { t: 'Where does the weight act?', sub: 'Centre of gravity', s: [
        { k: 'draw', h: 'Find it with a pin and a string',
          n: "Every scrap of this plate is being pulled down, yet you may draw one arrow, at the centre of gravity. To find it, hang the plate from a pin. It swings, then settles with that point straight below the pin. Anything else would leave a torque. Draw the line. Hang it from a second hole, and draw again. Where the lines cross, that's the spot.",
          items: [
            L(235, 130, 235, 160, { col: 'dim', w: 4, at: 0 }), { t: 'art', x: 235, y: 160, rot: `${h1.rot.toFixed(3)}+34*exp(-0.45*t)*cos(2.6*t)`, paths: h1.paths, at: 0 }, L(235, 160, 235, 490, { col: 'gold2', w: 2, dash: [7, 6], at: 3.3 }),
            L(735, 130, 735, 160, { col: 'dim', w: 4, at: 4 }), { t: 'art', x: 735, y: 160, rot: `${h2.rot.toFixed(3)}+34*exp(-0.9*t)*cos(3*t)`, paths: h2.paths, at: 4 }, L(735, 160, 735, 490, { col: 'gold2', w: 2, dash: [7, 6], at: 4.7 }),
            { t: 'circle', x: 735, y: 160 + Math.hypot(cg[0] - Hb[0], cg[1] - Hb[1]), r: 9, fill: 'gold', col: 'gold', at: 5 }, T(767, 148 + Math.hypot(cg[0] - Hb[0], cg[1] - Hb[1]), '$G$', { col: 'gold', px: 26, at: 5 }),
            T(478, 300, '$x = \\dfrac{\\sum mx}{\\sum m}$', { col: 'gold', px: 22, al: 'c', at: 5 })] },
        { k: 'q', q: 'A uniform disc of radius $R$ has a round hole of radius $\\tfrac R2$ cut out, its centre $\\tfrac R2$ from the centre of the disc. How far does the centre of mass shift?',
          qn: 'A uniform disc of radius R has a round hole cut out, of radius half R, centred half R from the middle. How far does the centre of mass shift?',
          o: ['$\\tfrac R2$', '$\\tfrac R8$', '$\\tfrac R6$', '$\\tfrac R4$'], c: 2, a: '$\\tfrac34x = \\tfrac14\\cdot\\tfrac R2 \\;\\Rightarrow\\; x = \\tfrac R6$',
          fig: [{ t: 'art', x: 745, y: 290, paths: [{ d: ringD(140), fill: F2, col: 'blue', w: 3 }, { d: dotD(70, 0, 70), fill: '#10291f', col: 'blue', w: 3 }, { d: dotD(0, 0, 5), fill: 'ink' }] }, L(745, 290, 815, 290, { col: 'dim', w: 1.8, dash: [5, 5] }), T(782, 270, '$\\tfrac R2$', { px: 19, al: 'c' })],
          w: ['Mass goes as area: the hole is $\\tfrac14$ of the disc, leaving $\\tfrac34$', 'What is left must balance the missing piece about the centre', '$\\tfrac R8$ forgets that only $\\tfrac34$ remains; $\\tfrac R2$ takes mass as radius, not area'],
          an: "R over six, away from the hole. Mass goes as area, so the hole is a quarter of the disc, and three quarters is left. Three quarters of x balances a quarter of half R. R over eight forgets to divide by what's left." },
      ] },

      { t: 'Stand on the unknowns', sub: 'Hinges, and the three-force rule', s: [
        { k: 'draw', h: 'Put your pivot on the trouble',
          n: "A rod is hinged to a wall and held level by a string. The string pulls with T. The weight acts at the middle. And the hinge? It can push in any direction, so that's two unknowns in one place. So stand right there. Take moments about the hinge, and both of them vanish. T sine theta, times L, equals W times half of L. T drops straight out.",
          items: [
            L(130, 110, 130, 500, { col: 'dim', w: 7, at: 0 }), { t: 'rect', x: 134, y: 342, w: 440, h: 16, col: 'blue', fill: F2, at: 0 }, L(574, 346, 134, 148, { col: 'gold2', w: 3, at: 0.5 }),
            { t: 'angle', x: 574, y: 350, r: 90, a0: PI - 24.2 * RAD, a1: PI, col: 'dim', at: 0.5 }, T(458, 322, '$\\theta$', { col: 'dim', at: 0.5 }),
            A(574, 346, 464, 296.5, 'rose', { w: 5, at: 1 }), T(510, 288, '$T$', { col: 'rose', px: 24, at: 1 }), A(354, 352, 354, 452, 'ink', { w: 5, at: 2 }), T(368, 445, '$W$', { px: 24, at: 2 }),
            A(142, 350, 228, 350, 'rose', { w: 5, at: 4 }), A(142, 350, 142, 262, 'rose', { w: 5, at: 4 }), T(158, 275, 'two unknowns', { col: 'rose', px: 18, at: 4 }),
            { t: 'circle', x: 134, y: 350, r: 20, col: 'gold', w: 4, at: 5 }, T(162, 395, 'pivot here', { col: 'gold', px: 20, at: 5 }),
            T(625, 210, '$T\\sin\\theta\\cdot L = W\\cdot\\tfrac L2$', { px: 24, at: 7 }), T(625, 285, '$T = \\dfrac{W}{2\\sin\\theta}$', { px: 26, col: 'gold', at: 8 })] },
        { k: 'draw', h: 'Three forces meet at a point',
          n: "Now, which way does the hinge push? No algebra needed. Run the string's line on, and the weight's line up. They cross, here. About that point, neither has a moment. So the third force can't have one either: its line must go through the same point. Tilt the string, and the hinge's push swings round to follow. Three forces that aren't parallel always meet.",
          items: [
            L(130, 110, 130, 500, { col: 'dim', w: 7, at: 0 }), { t: 'rect', x: 134, y: 372, w: 440, h: 16, col: 'blue', fill: F2, at: 0 },
            { t: 'art', x: 574, y: 380, rot: '21+5*sin(0.8*t)', s: '440/cos((21+5*sin(0.8*t))*0.0174533)', paths: [{ d: 'M0 0L-1 0', col: 'gold2', w: 3 }], at: 0 },
            { t: 'art', x: 574, y: 380, rot: '21+5*sin(0.8*t)', paths: [{ d: arr(0, 0, 110, 180), col: 'rose', w: 5 }], at: 0 }, A(354, 382, 354, 480, 'ink', { w: 5, at: 0 }), T(368, 470, '$W$', { px: 24, at: 0 }), T(590, 365, '$T$', { col: 'rose', px: 24, at: 0 }),
            L(354, 372, 354, 130, { col: 'dim', w: 2, dash: [7, 6], at: 2 }), { t: 'circle', x: 354, y: '380-220*tan((21+5*sin(0.8*t))*0.0174533)', r: 9, col: 'gold', fill: 'gold', at: 0, dur: .4 },
            { t: 'art', x: 134, y: 380, rot: '-21-5*sin(0.8*t)', paths: [{ d: 'M0 0L330 0', col: 'rgba(246,165,138,.55)', w: 2, at: 5 }, { d: arr(0, 0, 130, 0), col: 'rose', w: 5, at: 5 }], at: 0 },
            T(625, 180, 'about that point:', { px: 19, col: 'dim', at: 4 }), T(625, 225, '$T$: no moment', { px: 21, at: 4 }), T(625, 265, '$W$: no moment', { px: 21, at: 4 }), T(625, 305, 'so hinge: no moment', { px: 21, col: 'rose', at: 5 }),
            T(150, 440, 'hinge', { px: 18, col: 'dim', at: 0 })] },
        { k: 'q', q: 'A level rod is hinged to a wall and held by a string from its far end, as before. A friend says the hinge pushes straight along the rod. That would be right only if',
          qn: 'A friend says the hinge in that picture pushes straight along the rod. When would that be right?',
          o: ['the string were vertical', 'the rod weighed nothing', 'the string were longer', 'always: hinges push along rods'], c: 1, a: 'the rod weighed nothing',
          w: ['With no weight there are only two forces, $T$ and the hinge, so they share one line through both ends of the rod', 'With a vertical string nothing is horizontal: the hinge pushes straight up, with $\\tfrac W2$', 'A rod with a weight in the middle needs the hinge to help lift it'],
          an: "Only if the rod weighed nothing. Then the only forces are at its two ends, so they'd have to act along it. But a real rod has weight, and the hinge must carry its share. With a vertical string, the hinge pushes straight up." },
        { k: 'tip', h: 'STPM: name your pivot',
          p: 'Write "Taking moments about the hinge" before the equation, and use perpendicular distances. Then finish with $\\sum F_x = 0$ and $\\sum F_y = 0$. Check with moments about a second point.',
          n: 'Exam tip. Write the words: taking moments about the hinge. Then the equation. The marker can follow you, and give you the method mark even if the arithmetic slips.' },
      ] },

      { t: 'The ladder, solved', sub: 'How much friction does it need?', s: [
        { k: 'draw', h: 'Every force on a ladder',
          n: "Back to the ladder, with nobody on it yet. Its weight acts at the middle. The floor pushes up with R. The wall is smooth, so it can only push straight out, with S. That leaves friction at the foot, pointing at the wall. Let the ladder lean further out, and watch the friction it needs. The floor can only give mu times the weight. Past the crossing, it goes.",
          items: [
            L(450, 120, 450, 482, { col: 'dim', w: 6, at: 0 }), L(70, 484, 510, 484, { col: 'dim', w: 6, at: 0 }),
            { t: 'art', x: `450-330*cos(${th})`, y: 480, rot: `-57.29578*${th}`, paths: [{ d: 'M0 0L330 0', col: 'blue', w: 7 }, { d: dotD(165, 0, 6), fill: 'gold' }], at: 0, dur: .5 },
            { t: 'art', x: `450-165*cos(${th})`, y: `480-165*sin(${th})`, paths: [{ d: arr(0, 0, 100, 90), col: 'ink', w: 5, at: 1 }], at: 0 },
            { t: 'art', x: `450-330*cos(${th})`, y: 478, paths: [{ d: arr(0, 0, 100, -90), col: 'rose', w: 5, at: 2 }], at: 0 },
            { t: 'art', x: 450, y: `480-330*sin(${th})`, s: `78/tan(${th})`, paths: [{ d: 'M0 0L-1 0M-0.75 -0.2L-1 0L-0.75 0.2', col: 'rose', w: 5, at: 3 }], at: 0 },
            { t: 'art', x: `450-330*cos(${th})`, y: 484, s: `78/tan(${th})`, paths: [{ d: 'M0 0L1 0M0.75 -0.2L1 0L0.75 0.2', col: 'violet', w: 6, at: 4 }], at: 0 },
            T(80, 140, '$W$ at the middle', { px: 20, at: 1 }), T(80, 175, '$R$ up from the floor', { px: 20, col: 'rose', at: 2 }), T(80, 210, '$S$ out from the wall', { px: 20, col: 'rose', at: 3 }), T(80, 245, '$f$ towards the wall', { px: 20, col: 'violet', at: 4 }),
            ...LG.items, T(590, 128, 'friction needed $\\div\\ W$', { col: 'violet', px: 18, at: 4 }), T(740, 468, 'angle to the floor', { col: 'dim', px: 18, al: 'c', at: 4 }), T(890, 295, 'the limit', { col: 'green', px: 18, al: 'r', at: 6 }), T(690, 205, 'slips', { col: 'rose', px: 22, at: 7 }),
            { t: 'art', x: `590+${(300 / 55).toFixed(4)}*(30+12*cos(0.6*t))`, y: `420-${(260 / .9).toFixed(3)}/(2*tan(${th}))`, paths: [{ d: ringD(8), fill: 'gold2', at: 4.7 }], at: 0 }] },
        { k: 'eq', h: 'The least safe angle',
          lines: ['R = W,\\qquad f = S', 'S\\,L\\sin\\theta = W\\,\\tfrac L2\\cos\\theta \\;\\Rightarrow\\; f = \\frac{W}{2\\tan\\theta}', 'f \\le \\mu R \\;\\Rightarrow\\; \\tan\\theta \\ge \\frac{1}{2\\mu}'], box: 2, at: [0.2, 1, 3],
          note: 'Moments about the foot, where $R$ and $f$ both act.',
          n: "Stand on the foot, because R and f both act there. The wall's push has arm L sine theta. The weight has arm half L cosine theta. So f is W over two tan theta. It mustn't beat mu W. So tan theta must be at least one over two mu." },
        { k: 'tip', warn: true, h: 'The wrong arm', wrong: 'The moment of the weight about the foot is $W\\times\\tfrac L2$.',
          p: 'The arm is the perpendicular distance from the pivot to the line of the force: $\\tfrac L2\\cos\\theta$ for the weight, $L\\sin\\theta$ for the wall. Measure it on the diagram, at right angles to the arrow.', strikeAt: 1,
          n: "The usual slip is taking W times half of L. That's the distance along the ladder, not the perpendicular distance to the weight's line. Draw the arm in, every time." },
        { k: 'q', q: 'A uniform ladder leans on a smooth wall. The floor has $\\mu = 0.25$. The least angle it can make with the floor is',
          qn: 'A uniform ladder leans on a smooth wall. The floor has a coefficient of friction of zero point two five. What is the least angle it can make with the floor?',
          o: ['$14.0^\\circ$', '$26.6^\\circ$', '$63.4^\\circ$', '$76.0^\\circ$'], c: 2, a: '$\\tan\\theta = \\dfrac{1}{2(0.25)} = 2$, so $\\theta = 63.4^\\circ$',
          w: ['$76.0^\\circ$ uses $\\tfrac1\\mu$: it forgets that the weight acts halfway up', '$26.6^\\circ$ has the fraction upside down', '$14.0^\\circ$ is $\\tan\\theta = \\mu$, for a block on a slope'],
          an: "Sixty three point four degrees. Tan theta is one over two mu, which is two. Seventy six forgets the two, as if the weight acted at the top. Fourteen is the rule for a block sliding on a slope." },
        { k: 'calc', h: 'Where does the climber stop being safe?', q: 'A uniform ladder $4.0\\,\\text{m}$ long, of weight $150\\,\\text{N}$, leans on a smooth wall at $65^\\circ$ to a floor with $\\mu = 0.35$. How far along it can a $750\\,\\text{N}$ person climb before it slips?',
          qn: 'Now the one from the start. A four metre ladder, weight a hundred and fifty newtons, at sixty five degrees. Mu is zero point three five. How far along it can a seven hundred and fifty newton person climb before it slips?',
          fig: [
            L(870, 76, 870, 430, { col: 'dim', w: 6 }), L(600, 432, 930, 432, { col: 'dim', w: 6 }), L(870 - 340 * Math.cos(65 * RAD), 428, 870, 428 - 340 * Math.sin(65 * RAD), { col: 'blue', w: 6 }),
            { t: 'art', x: 870 - 340 * .2 * Math.cos(65 * RAD), y: 420 - 340 * .8 * Math.sin(65 * RAD), paths: MAN }, A(798, 276, 798, 338, 'ink'), T(798, 356, '$150$', { px: 18, al: 'c' }), A(841, 184, 841, 276, 'ink', { w: 4 }), T(838, 296, '$750$', { px: 18, al: 'c' }),
            A(726, 426, 726, 340, 'rose', { step: 0 }), T(716, 360, '$900$', { px: 18, al: 'r', col: 'rose', step: 0 }), A(726, 450, 805, 450, 'violet', { w: 4, step: 1 }), T(716, 452, '$f = 315$', { px: 18, al: 'r', col: 'violet', step: 1 }), A(946, 120, 878, 120, 'rose', { w: 4, step: 1 }), T(915, 145, '$315$', { px: 18, al: 'c', col: 'rose', step: 1 })],
          steps: [
            { s: '$R = 150 + 750 = 900\\,\\text{N}$', why: 'vertical forces balance', n: 'Vertically, the floor holds up both: nine hundred newtons.' },
            { s: '$S = f_{max} = 0.35\\times900 = 315\\,\\text{N}$', why: 'on the point of slipping', n: "Just before it slips, friction is at its limit: three hundred and fifteen newtons. The wall's push must match it." },
            { s: '$315(4.0\\sin65^\\circ) = 150(2.0\\cos65^\\circ) + 750\\,d\\cos65^\\circ$', why: 'moments about the foot', n: 'Moments about the foot. On one side, the wall. On the other, the ladder and the climber, each with its own perpendicular arm.' },
            { s: '$1142 = 127 + 317d \\;\\Rightarrow\\; d = 3.2\\,\\text{m}$', why: '$3.2 \\div 4.0 = \\tfrac45$', n: "So d is three point two metres: four fifths of the way. What ran out was friction. At the bottom, the climber's weight has almost no arm. With every rung it gains one, and the floor has to push harder." }] },
      ] },

      { t: 'Tip or slide?', sub: 'Whichever needs less', s: [
        { k: 'draw', h: 'Follow the line of the weight',
          n: "Stand a tall block on a board, and raise one end. Keep your eye on the plumb line from its centre of gravity. While that line lands inside the base, the weight turns the block back. When it passes the bottom corner, the weight turns it over. The corner is half of b across, and the centre half of h up. So it tips when tan theta reaches b over h. But it slides when tan theta reaches mu. Smaller number wins.",
          items: [
            L(60, 472, 560, 472, { col: 'dim', w: 3, at: 0 }),
            { t: 'art', x: 130, y: 470, rot: `-${tilt}`, paths: [{ d: 'M0 0L470 0L470 12L0 12Z', fill: 'rgba(240,244,232,.2)', col: 'ink', w: 2.4 }], at: 0, dur: .5 },
            { t: 'art', x: cx, y: cy, rot: `-(${tilt}+${fall})`, paths: [{ d: `M0 0L${BW} 0L${BW} ${-BH}L0 ${-BH}Z`, fill: F2, col: 'blue', w: 3 }, { d: dotD(0, 0, 6), fill: 'rose' }], at: 0, dur: .5 },
            { t: 'art', x: `${cx}+${BW / 2}*cos(${all})-${BH / 2}*sin(${all})`, y: `${cy}-${BW / 2}*sin(${all})-${BH / 2}*cos(${all})`, paths: [{ d: dotD(0, 0, 7), fill: 'gold' }, { d: 'M0 0L0 150', col: 'gold2', w: 2.6 }], at: 0, dur: .5 },
            T(650, 170, 'tips: $\\;\\tan\\theta = \\dfrac bh$', { px: 26, col: 'gold', at: 5 }), T(650, 270, 'slides: $\\;\\tan\\theta = \\mu$', { px: 26, col: 'violet', at: 6 }), T(650, 350, 'the smaller one wins', { px: 19, col: 'dim', at: 7 }), T(650, 400, '$b$ wide, $h$ tall', { px: 19, col: 'blue', at: 4 })] },
        { k: 'q', q: 'A uniform block $0.30\\,\\text{m}$ wide and $0.90\\,\\text{m}$ tall stands on a board with $\\mu = 0.45$. The board is slowly tilted. What happens first?',
          qn: 'A block zero point three metres wide and zero point nine tall stands on a board. Mu is zero point four five. The board is slowly tilted. What happens first?',
          o: ['it slides at $24.2^\\circ$', 'it tips at $18.4^\\circ$', 'it tips at $71.6^\\circ$', 'it slides at $18.4^\\circ$'], c: 1, a: 'It tips, at $18.4^\\circ$',
          w: ['$\\tan\\theta = \\dfrac bh = \\dfrac13$ gives $18.4^\\circ$', 'Sliding would need $\\tan\\theta = 0.45$, at $24.2^\\circ$: too late', '$71.6^\\circ$ has $b$ and $h$ upside down'],
          an: "It tips, at eighteen point four degrees. B over h is a third, and that's smaller than mu. It would slide at twenty four point two, but it never gets there. Seventy one point six has the fraction upside down." },
        { k: 'calc', h: 'Moving a wardrobe', q: 'A uniform wardrobe of mass $60\\,\\text{kg}$, $0.80\\,\\text{m}$ wide, stands on a floor with $\\mu = 0.30$. You push horizontally $1.5\\,\\text{m}$ up. Does it slide or tip? How low must you push to slide it? ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A sixty kilogram wardrobe, zero point eight metres wide, stands on a floor where mu is zero point three. You push one and a half metres up. Does it slide or tip, and how low must you push to slide it?',
          fig: [
            L(590, 440, 930, 440, { col: 'dim', w: 5 }), { t: 'art', x: 830, y: 438, rot: '4*(1-cos(1.3*t))', paths: [{ d: 'M0 0L0 -270L-120 -270L-120 0Z', fill: F2, col: 'blue', w: 3 }, { d: 'M-60 -262L-60 -8', col: 'blue', w: 1.6 }, { d: dotD(0, 0, 7), fill: 'gold' }, { d: arr(-205, -225, 80, 0), col: 'rose', w: 5 }] },
            T(632, 180, '$P$', { col: 'rose', px: 22 }), T(838, 465, 'pivot', { px: 18, col: 'gold', al: 'c', step: 1 })],
          steps: [
            { s: 'Slide: $P = \\mu W = 0.30(588.6) = 177\\,\\text{N}$', why: 'push beats the greatest friction', n: 'To slide, the push must beat mu W: a hundred and seventy seven newtons.' },
            { s: 'Tip: $P(1.5) = 588.6(0.40) \\;\\Rightarrow\\; P = 157\\,\\text{N}$', why: 'moments about the front bottom edge', n: 'To tip, take moments about the front bottom edge. The weight has an arm of half the width. That needs only a hundred and fifty seven newtons.' },
            { s: '$157 < 177$: it tips first', why: 'the smaller force is reached first', n: 'You reach the smaller one first. So it tips, onto whoever is on the other side.' },
            { s: 'Slides first if $H < \\dfrac{b}{2\\mu} = \\dfrac{0.80}{0.60} = 1.33\\,\\text{m}$', why: 'set $\\mu W H = W\\,\\tfrac b2$', n: 'Set the two equal and W cancels. Push below one point three three metres, and it slides. So push low.' }] },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'Stability, and four books on a table', s: [
        { k: 'draw', h: 'Nudge it and see',
          n: "Some things balance, but you wouldn't trust them. Give each a nudge. The half ball rocks, and always comes back. The pencil doesn't. What's the difference? Tilting the half ball lifts its centre of gravity, so gravity brings it home. Tilting the pencil lowers it, and gravity finishes the job. Stable means the centre of gravity is as low as it can get.",
          items: [
            L(80, 450, 560, 450, { col: 'dim', w: 4, at: 0 }), L(660, 450, 900, 450, { col: 'dim', w: 4, at: 0 }),
            { t: 'art', x: '320+150*0.45*sin(1.7*t)', y: 298, rot: '25.78*sin(1.7*t)', paths: [{ d: 'M-150 0A150 150 0 0 0 150 0Z', fill: F2, col: 'blue', w: 3 }, { d: dotD(0, 56, 9), fill: 'gold' }, { d: dotD(0, 0, 4), fill: 'ink' }], at: 0 },
            { t: 'art', x: 720, y: 448, rot: `1+86*(${min(pos(loop(5) + '-1.2') + '/1.5', 1)})^3`, paths: [{ d: 'M0 0L-13 -30L-13 -210L13 -210L13 -30Z', fill: F2, col: 'blue', w: 3 }, { d: dotD(0, -112, 9), fill: 'gold' }], at: 0 },
            T(320, 150, 'tilt it: $G$ goes up', { px: 21, al: 'c', col: 'green', at: 4 }), T(320, 185, 'stable', { px: 24, al: 'c', col: 'green', at: 4 }), T(800, 150, 'tilt it: $G$ goes down', { px: 21, al: 'c', col: 'rose', at: 5 }), T(800, 185, 'unstable', { px: 24, al: 'c', col: 'rose', at: 5 }),
            T(480, 500, 'half ball: $G$ lies $\\tfrac38r$ below the centre of its curve', { px: 18, al: 'c', col: 'gold', at: 4 })] },
        { k: 'calc', h: 'Past the edge of the table', q: 'Four identical books, each $24\\,\\text{cm}$ long, are stacked at the edge of a table, no glue. How far past the edge can the top one reach? Can it be completely clear of the table?',
          qn: 'Four identical books, each twenty four centimetres long, are stacked at the edge of a table, without glue. How far past the edge can the top one reach? Can it be completely clear of the table?',
          fig: [
            { t: 'rect', x: 600, y: 412, w: 130, h: 60, col: 'dim', fill: 'rgba(240,244,232,.14)' }, L(730, 120, 730, 412, { col: 'dim', w: 1.6, dash: [6, 6] }), T(665, 442, 'table', { px: 17, al: 'c', col: 'dim' }),
            { t: 'rect', x: 737, y: 240, w: 168, h: 34, col: 'gold', fill: 'rgba(232,189,98,.25)' }, { t: 'rect', x: 653, y: 282, w: 168, h: 34, col: 'blue', fill: F1, step: 0 }, { t: 'rect', x: 611, y: 324, w: 168, h: 34, col: 'blue', fill: F1, step: 1 }, { t: 'rect', x: 583, y: 366, w: 168, h: 34, col: 'blue', fill: F1, step: 2 }],
          steps: [
            { s: 'Top book: centre over the edge below, so $12\\,\\text{cm}$', why: 'its weight must land on what holds it', n: 'Work from the top down. The top book balances with its centre right over the edge of the next one. So it can hang out twelve centimetres.' },
            { s: 'Top two: $\\dfrac{1(0) + 1(12)}{2} = 6\\,\\text{cm}$', why: 'combined centre, behind that edge', n: 'Now treat those two as one body. One centre is over the edge, the other twelve behind, so together six behind. That is how far the second book can go.' },
            { s: 'Top three: $\\dfrac{2(0) + 1(12)}{3} = 4\\,\\text{cm}$', why: 'same argument, three books', n: 'Three books: two with their centre at the edge, one twelve behind. Divide by three: four centimetres.' },
            { s: 'All four: $3\\,\\text{cm}$. Total $12 + 6 + 4 + 3 = 25\\,\\text{cm}$', why: '$25 > 24$: completely clear', n: "And four give three. The total is twenty five centimetres, and the book is only twenty four long. It's floating clear of the table. And the sum of a half, a quarter, a sixth and so on never stops growing, so there's no limit." }] },
        { k: 'tip', oly: true, h: 'Virtual work: skip the reactions',
          p: 'A ladder on a smooth floor and wall, its foot held by a string. Nudge $\\theta$ by $\\delta\\theta$: $\\;TL\\sin\\theta\\,\\delta\\theta = W\\tfrac L2\\cos\\theta\\,\\delta\\theta$, so $T = \\dfrac{W}{2\\tan\\theta}$. $R$ and $S$ do no work, so they never appear.',
          n: "One Olympiad tool. Imagine nudging a balanced system a tiny bit. The total work done must be zero. Smooth walls and floors push at right angles to the motion, so they do no work, and never enter. For a ladder held by a string, out comes W over two tan theta. You've met that before." },
        { k: 'xq', ctx: 'A uniform beam $2.4\\,\\text{m}$ long, of mass $12\\,\\text{kg}$, is hinged to a wall and held level by a cable from its far end to the wall, at $35^\\circ$ to the beam. A $20\\,\\text{kg}$ sign hangs $1.8\\,\\text{m}$ from the hinge. ($g = 9.81\\,\\text{m s}^{-2}$)',
          ctxn: 'A uniform beam is hinged to a wall, and held level by a cable from its far end, at thirty five degrees to the beam. A sign hangs from it. The numbers are on the board.',
          parts: [
            { q: 'State the two conditions for the beam to be in equilibrium.', m: 2, a: ['B1 the resultant force is zero', 'B1 the resultant torque about any point is zero'], an: 'Resultant force zero. Resultant torque zero, about any point. One mark each.' },
            { q: 'Find the tension in the cable.', m: 3, a: ['M1 moments about the hinge', 'M1 $T(2.4)\\sin35^\\circ = 12g(1.2) + 20g(1.8)$', 'A1 $T = 359\\,\\text{N}$'], an: 'Moments about the hinge. The cable against the beam and the sign, each with its own arm. T is three hundred and fifty nine newtons.' },
            { q: 'Find the size and direction of the force from the hinge.', m: 4, a: ['M1 $H = T\\cos35^\\circ = 294\\,\\text{N}$', 'M1 $V = 32g - T\\sin35^\\circ = 108\\,\\text{N}$', 'A1 $\\sqrt{294^2 + 108^2} = 313\\,\\text{N}$', 'A1 $20^\\circ$ above the horizontal, away from the wall'], an: 'Sideways, the hinge balances the cable: two hundred and ninety four. Upwards, it carries what the cable does not: a hundred and eight. By Pythagoras, three hundred and thirteen newtons, twenty degrees above the horizontal.' }] },
        { k: 'sum', h: 'Choose where to stand', p: ['$\\sum\\vec F = 0$ and $\\sum\\tau = 0$, about any point you like', 'Moment: force times perpendicular distance; a couple gives $Fd$', 'Put the pivot where the unknowns act', 'Three forces that are not parallel meet at a point', 'Ladder: $\\tan\\theta \\ge \\dfrac1{2\\mu}$; a tilted block tips first if $\\dfrac bh < \\mu$', 'Stable: any tilt lifts the centre of gravity'],
          n: "So that's statics. Two conditions, and the freedom to choose your point. Put it where the unknowns are, and measure every arm at right angles. And next time you're on a ladder, remember that the danger isn't at the bottom. It's waiting near the top." },
      ] },
    ],
  });
})();
