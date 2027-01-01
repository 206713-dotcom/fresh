// OFM Physics, topic 28 — Advanced mechanics, the whole topic in one lesson. Format: beyond/FORMAT.md section 7.
// Colours: velocity gold, real forces rose, forces that come only from the frame violet, bodies blue, energy and the friend lime.
(function () {
  const PI = Math.PI, F1 = 'rgba(140,200,255,.14)', F2 = 'rgba(140,200,255,.42)', GR = 'rgba(150,210,120,.5)';
  const min = (a, b) => `((${a})+(${b})-abs((${a})-(${b})))/2`, loop = T => `(t-${T}*floor(t/${T}))`;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const rod = (x1, y1, x2, y2, col, o) => A(x1, y1, x2, y2, col, Object.assign({ hs: 0.01, w: 2.6 }, o));   // a line whose ends may move
  const ringD = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, dotD = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`;
  const samp = (n, a, b, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));

  // ---- the throw across the carousel: spin w anticlockwise, thrown at V radii a second towards the friend, as the riders see it
  const ride = (w, V, per) => { const te = 2 * V / (V * V + w * w), u = '(' + min(loop(per), te.toFixed(4)) + ')', c = `cos(${w}*${u})`, s = `sin(${w}*${u})`;
    return { te, u, w, V,
      gx: (cx, R) => `${cx}+${R * w}*${u}`, gy: (cy, R) => `${cy + R}-${R * V}*${u}`,
      rx: (cx, R) => `(${cx}+${R}*(${w}*${u}*${c}+(${V}*${u}-1)*${s}))`, ry: (cy, R) => `(${cy}-${R}*((${V}*${u}-1)*${c}-${w}*${u}*${s}))`,
      vx: `(${w * V}*${u}*${c}+(${V}-${w * w}*${u})*${s})`, vy: `((${V}-${w * w}*${u})*${c}-${w * V}*${u}*${s})`,
      P: (t, cx, cy, R) => [cx + R * (w * t * Math.cos(w * t) + (V * t - 1) * Math.sin(w * t)), cy - R * ((V * t - 1) * Math.cos(w * t) - w * t * Math.sin(w * t))] }; };
  const R1 = ride(0.2, 0.5, 6), DEG = (0.2 * 180 / PI).toFixed(4);
  const deck = R => [{ d: ringD(R), fill: F1, col: 'blue', w: 3 }, { d: `M${-R} 0L${R} 0M0 ${-R}L0 ${R}M${-R * .707} ${-R * .707}L${R * .707} ${R * .707}M${-R * .707} ${R * .707}L${R * .707} ${-R * .707}`, col: 'rgba(140,200,255,.28)', w: 1.6 }, { d: dotD(0, 0, 6), fill: 'blue' }, { d: dotD(0, R - 4, 15), fill: 'gold2' }, { d: dotD(0, -R + 4, 15), fill: 'lime' }];
  const trees = R => [0.3, 1.1, 1.9, 2.8, 3.6, 4.3, 5.1, 5.9].map(a => ({ d: dotD(R * Math.cos(a), R * Math.sin(a), 8), fill: GR }));
  const spin = s => `${s}${DEG}*${R1.u}`;

  // ---- the same throw on a faster ride, with its arrows
  const R2 = ride(0.3, 0.5, 6.5), bx = R2.rx(300, 185), by = R2.ry(318, 185);

  // ---- the hoop and its bead (R = 0.25 m, 9.0 rad/s: 61.0 degrees)
  const TH = Math.acos(9.81 / (81 * .25)), BE = 81 * .25 / 9.81, HX = 300, HY = 315, HR = 165;
  const th1 = '(0.38*cos(2*t))', th2 = `(${TH.toFixed(4)}*(1-exp(-0.7*t)*cos(1.9*t)))`;
  const ue = b => `-cos(x)-${(b / 2).toFixed(4)}*sin(x)^2`;

  // ---- two balls: 1 kg at 6 m/s hits 2 kg at rest (22 px for a metre a second each second)
  const S = 22, TC = 2.6, U = loop(5.2), cm = `(470+${2 * S}*(${U}-${TC}))`, gap = `abs(${U}-${TC})`;

  // ---- a spring between two moving ends
  const spring = (x1, y1, x2, y2, o) => samp(12, 0, 12, i => i).slice(0, 12).map(i => { const p = k => { const f = k === 0 ? 0 : k === 12 ? 1 : k / 12, z = k < 2 || k > 10 ? 0 : k % 2 ? 9 : -9; return [`${x1}+${f.toFixed(4)}*((${x2})-(${x1}))`, `${y1}+${f.toFixed(4)}*((${y2})-(${y1}))+${z}`]; }, a = p(i), b = p(i + 1); return rod(a[0], a[1], b[0], b[1], 'violet', Object.assign({ w: 2.2 }, o)); });
  const pend = (px, py, len, th, o) => { const x = `(${px}+${len}*sin(${th}))`, y = `(${py}+${len}*cos(${th}))`; return { x, y, items: [rod(px, py, x, y, 'ink', Object.assign({ w: 2.2 }, o)), Object.assign({ t: 'mover', x, y, r: 15, col: 'blue' }, o)] }; };
  const m1a = '(0.24*cos(1.9*t))', m2a = '(0.24*cos(2.5*t))', m2b = '(-0.24*cos(2.5*t))';
  const pa = pend(130, 130, 220, m1a, { at: 1 }), pb = pend(330, 130, 220, m1a, { at: 1 }), pc = pend(600, 130, 220, m2a, { at: 3 }), pd = pend(800, 130, 220, m2b, { at: 3 });
  const b1 = '(0.3*cos(0.2*t)*cos(3*t))', b2 = '(0.3*sin(0.2*t)*sin(3*t))', pe = pend(120, 130, 230, b1, { at: 0 }), pf = pend(320, 130, 230, b2, { at: 0 });
  const BT = 31.4, GX = t => 520 + t / BT * 380;

  // ---- air spiralling into a low, anticlockwise
  const arms = [0, 1, 2, 3, 4, 5].map(i => ({ t: 'path', pts: samp(60, 0, 8.6, u => { const r = 165 * Math.exp(-.2 * u), a = i * PI / 3 + .13 * u ** 1.35; return [730 + r * Math.cos(a), 310 - r * Math.sin(a)]; }), col: 'rgba(245,220,162,.38)', w: 2, at: 3, dur: 2.5 }));
  const swirl = samp(11, 0, 11, i => i).map(i => { const a0 = i * 2 * PI / 12, u = `(${'t+' + (i * 7 % 12) * 0.75}-9*floor((${'t+' + (i * 7 % 12) * 0.75})/9))`, r = `(165*exp(-0.2*${u}))`, a = `(${a0.toFixed(3)}+0.13*${u}^1.35)`; return { t: 'mover', x: `730+${r}*cos(${a})`, y: `310-${r}*sin(${a})`, r: 5, col: 'gold2', at: 3 }; });

  BVL.add('ofm-t28', {
    title: 'Advanced mechanics: change where you stand',
    intro: 'A ball thrown straight across a carousel curves. A bead climbs a spinning hoop. The far side of the Earth has a tide. Each one comes apart once you pick the right place to watch from.',
    chapters: [
      { t: 'The throw that swerves', sub: 'One ball, two stories', s: [
        { k: 'draw', h: 'A ball thrown across a carousel',
          n: "You and a friend sit on opposite sides of a carousel turning anticlockwise. You throw a ball straight at them. It swerves to the right, and misses by a quarter of the ride. Nothing touched it, so what pushed it? Now watch the same throw from the ground. The ball goes dead straight. It's the two of you who moved.",
          items: [
            { t: 'art', x: 480, y: 320, paths: deck(170), at: 0, until: 4 }, { t: 'art', x: 480, y: 320, rot: '8*t', paths: trees(205), at: 0, until: 4 },
            T(505, 508, 'you', { col: 'gold2', px: 19, at: 0, until: 4 }), T(505, 142, 'your friend', { col: 'lime', px: 19, at: 0, until: 4 }),
            { t: 'mover', x: R1.rx(480, 170), y: R1.ry(320, 170), r: 9, col: 'ink', at: 1, until: 4 },
            { t: 'path', pts: samp(60, 0, R1.te, t => R1.P(t, 480, 320, 170)), col: 'rose', dash: [7, 7], at: 2, until: 4 },
            T(740, 300, 'swerves right', { col: 'rose', px: 22, at: 2, until: 4 }), T(740, 335, 'who pushed it?', { col: 'rose', px: 22, at: 3, until: 4 }),
            { t: 'art', x: 250, y: 325, paths: deck(145), at: 4 }, { t: 'art', x: 250, y: 325, rot: spin(''), paths: trees(175), at: 4 },
            { t: 'path', pts: samp(60, 0, R1.te, t => R1.P(t, 250, 325, 145)), col: 'rose', dash: [7, 7], at: 4 }, { t: 'mover', x: R1.rx(250, 145), y: R1.ry(325, 145), r: 9, col: 'ink', at: 4 },
            { t: 'art', x: 710, y: 325, rot: spin('-'), paths: deck(145), at: 4 }, { t: 'art', x: 710, y: 325, paths: trees(175), at: 4 },
            L(710, 470, 710 + 145 * .2 * R1.te, 470 - 145 * .5 * R1.te, { col: 'green', dash: [7, 7], at: 5 }), { t: 'mover', x: R1.gx(710, 145), y: R1.gy(325, 145), r: 9, col: 'ink', at: 4 },
            T(250, 122, 'seen from the carousel', { al: 'c', col: 'rose', px: 20, at: 4 }), T(710, 122, 'seen from the ground', { al: 'c', col: 'green', px: 20, at: 4 }),
            T(480, 325, 'same ball', { al: 'c', col: 'dim', px: 18, at: 6 })] },
        { k: 'pts', h: 'Pick the view that makes it easy',
          p: ['A car speeding up, a carousel, a spinning hoop', 'The turning Earth, and why there are two tides', 'Rockets: draw the boundary first', 'Collisions seen from the middle', 'Two pendulums that swap their swing'],
          n: "So was there a force? That depends on where you stand, and you're allowed to choose. Choosing well is half the subject." },
      ] },

      { t: 'In a car that speeds up', sub: 'Gravity, tilted', s: [
        { k: 'draw', h: 'A new, tilted gravity',
          n: "A car speeds up at A, and the bob hanging from its roof swings back and stays there. From the pavement, the string drags the bob along. From the seat, the bob's at rest. So to make Newton work in here, we add a backward push, minus m A. Put it with gravity, and you get a new gravity, bigger and tilted. The string just hangs along it.",
          items: [
            { t: 'art', x: 320, y: 300, paths: [{ d: 'M-250 130L-250 20L-190 10L-130 -130L150 -130L215 10L255 25L255 130Z', col: 'blue', w: 3, fill: F1, len: 1700 }, { d: dotD(-150, 135, 36), fill: '#16241e', col: 'blue', w: 3 }, { d: dotD(160, 135, 36), fill: '#16241e', col: 'blue', w: 3 }], at: 0 },
            L(40, 472, 620, 472, { col: 'dim', at: 0 }), { t: 'flow', pts: [[620, 492], [40, 492]], speed: 130, n: 7, col: 'dim', at: 0 },
            A(480, 140, 590, 140, 'gold', { at: 0 }), T(535, 120, '$A$', { col: 'gold', al: 'c', at: 0 }),
            ...pend(345, 172, 150, '(-0.387+0.387*exp(-0.55*t)*cos(2.6*t))', { at: 0 }).items,
            A(288, 325, 288, 418, 'rose', { at: 2 }), T(300, 405, '$mg$', { col: 'rose', at: 2 }),
            A(274, 311, 236, 311, 'violet', { at: 3 }), T(228, 311, '$-mA$', { col: 'violet', al: 'r', px: 18, at: 3 }),
            A(800, 170, 800, 360, 'rose', { at: 4 }), T(814, 262, '$g$', { col: 'rose', px: 24, at: 4 }),
            A(800, 360, 722.5, 360, 'violet', { at: 4 }), T(762, 384, '$A$', { col: 'violet', px: 24, al: 'c', at: 4 }),
            A(800, 170, 722.5, 360, 'gold2', { at: 4.4, w: 4 }), T(746, 250, '$g_{\\text{eff}}$', { col: 'gold2', px: 24, al: 'r', at: 4.4 }),
            T(775, 440, '$\\vec g_{\\text{eff}} = \\vec g - \\vec A$', { al: 'c', px: 24, at: 5 }), T(775, 482, 'the string hangs along it', { al: 'c', col: 'dim', px: 18, at: 5 })] },
        { k: 'calc', h: 'A braking bus', q: 'A bus brakes at $5.0\\,\\text{m s}^{-2}$. A strap-handle $0.60\\,\\text{m}$ long hangs from the roof like a simple pendulum. At what angle does it settle, and with what period does it swing about that line? ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A bus brakes at five metres per second squared. A handle, zero point six metres long, hangs from the roof like a simple pendulum. At what angle does it settle, and with what period does it swing?',
          fig: [L(600, 150, 900, 150, { col: 'blue', w: 4 }), L(730, 150, 730, 400, { col: 'dim', dash: [6, 6], w: 1.8 }), ...pend(730, 150, 220, '(0.4711+0.12*cos(2.2*t))', {}).items,
            A(890, 190, 810, 190, 'gold', {}), T(850, 212, '$A$ (braking)', { al: 'c', col: 'gold', px: 18 }), T(745, 420, '$\\theta$', { col: 'violet', px: 22, step: 2 }), { t: 'angle', x: 730, y: 150, r: 240, a0: -PI / 2, a1: -PI / 2 + .4711, col: 'violet', step: 2 }, A(610, 300, 690, 300, 'violet', { step: 0 }), T(650, 276, '$-mA$', { al: 'c', col: 'violet', px: 20, step: 0 })],
          steps: [
            { s: 'In the bus: weight $mg$ down, $-mA$ forwards', why: 'the bus accelerates backwards', n: 'The bus accelerates backwards, so the extra push is forwards.' },
            { s: '$g_{\\text{eff}} = \\sqrt{9.81^2 + 5.0^2} = 11.0\\,\\text{m s}^{-2}$', why: 'two accelerations at right angles', n: 'The two are at right angles, so Pythagoras: eleven point zero.' },
            { s: '$\\tan\\theta = \\dfrac{A}{g} = \\dfrac{5.0}{9.81}$, so $\\theta = 27^\\circ$ forwards', why: 'the handle lies along $\\vec g_{\\text{eff}}$', n: 'Tan theta is A over g, which gives twenty seven degrees, leaning forwards.' },
            { s: '$T = 2\\pi\\sqrt{\\dfrac{0.60}{11.0}} = 1.47\\,\\text{s}$', why: 'an ordinary pendulum, in the new gravity', n: 'The period is the usual formula in the new gravity: one point four seven seconds.' }] },
        { k: 'q', q: 'A block sits on a smooth wedge of angle $25^\\circ$. The wedge is pushed so that the block does not slide on it. The wedge\'s acceleration is',
          qn: 'A block sits on a smooth wedge of angle twenty five degrees. You push the wedge so the block does not slide on it. How big is the acceleration?',
          o: ['$4.1\\,\\text{m s}^{-2}$', '$4.6\\,\\text{m s}^{-2}$', '$8.9\\,\\text{m s}^{-2}$', '$21\\,\\text{m s}^{-2}$'], c: 1, a: '$A = g\\tan25^\\circ = 4.6\\,\\text{m s}^{-2}$',
          fig: [{ t: 'path', pts: [[590, 430], [900, 430], [900, 285.4]], close: true, col: 'blue', fill: F1, w: 3 }, { t: 'path', pts: [[723, 368], [777.4, 342.6], [756.3, 297.3], [701.9, 322.7]], close: true, col: 'gold2', w: 3 }, A(905, 400, 850, 400, 'gold', {}), T(915, 400, '$A$', { col: 'gold' }), T(650, 418, '$25^\\circ$', { col: 'violet', px: 18 })],
          w: ['In the wedge\'s frame $\\vec g_{\\text{eff}}$ must be at right angles to the slope, so $\\tan25^\\circ = A/g$', '$4.1$ is $g\\sin25^\\circ$: the slide down a wedge at rest', '$8.9$ uses $\\cos$; $21$ turns the fraction upside down'],
          an: "Four point six. Ride on the wedge: the new gravity must press straight into the slope, so A over g is tan twenty five. Four point one is the slide down a wedge that's standing still." },
      ] },

      { t: 'On the carousel', sub: 'Two forces that come with the spin', s: [
        { k: 'draw', h: 'What the riders must add',
          n: "Back on the carousel. To the riders, everything is flung outwards: the centrifugal force, m omega squared r, on every body, moving or not. And anything that moves gets a second push: the Coriolis force, two m omega v. Watch it follow the ball. Here, always to the right of the motion, and always square to it. So it can turn the ball, but it does no work.",
          items: [
            { t: 'art', x: 300, y: 318, paths: deck(185), at: 0 },
            { t: 'path', pts: samp(60, 0, R2.te, t => R2.P(t, 300, 318, 185)), col: 'dim', dash: [7, 7], at: 2 },
            A(300 - 92, 318, 300 - 158, 318, 'violet', { at: 1, until: 2 }), { t: 'circle', x: 208, y: 318, r: 9, fill: 'ink', at: 1, until: 2 }, T(175, 345, 'outwards', { al: 'c', col: 'violet', px: 18, at: 1, until: 2 }),
            { t: 'mover', x: bx, y: by, r: 10, col: 'ink', at: 2.2 },
            A(bx, by, `${bx}+130*${R2.vx}`, `${by}-130*${R2.vy}`, 'gold', { at: 2.2 }),
            A(bx, by, `${bx}+${(1.3 * .6 * 185).toFixed(2)}*${R2.vy}`, `${by}+${(1.3 * .6 * 185).toFixed(2)}*${R2.vx}`, 'violet', { at: 2.2, w: 4 }),
            T(560, 160, 'centrifugal: $m\\omega^2 r$', { col: 'violet', px: 24, at: 1 }), T(560, 194, 'outwards, on every body', { col: 'dim', px: 18, at: 1.3 }),
            T(560, 262, 'Coriolis: $2m\\omega v$', { col: 'violet', px: 24, at: 2 }), T(560, 296, 'only on what moves', { col: 'dim', px: 18, at: 2.4 }),
            T(560, 364, '$\\vec v$', { col: 'gold', px: 24, at: 3 }), T(595, 364, 'and the Coriolis push', { col: 'violet', px: 20, at: 3 }), T(560, 400, 'square to each other', { col: 'dim', px: 18, at: 4 }),
            T(560, 460, 'no work done by it', { col: 'gold2', px: 22, at: 5 })] },
        { k: 'eq', h: 'Where the 2 comes from',
          lines: ['\\left(\\frac{d\\vec Q}{dt}\\right)_{\\text{ground}} = \\left(\\frac{d\\vec Q}{dt}\\right)_{\\text{ride}} + \\vec\\omega\\times\\vec Q', '\\vec v_{\\text{ground}} = \\vec v + \\vec\\omega\\times\\vec r', '\\vec a_{\\text{ground}} = \\vec a + 2\\vec\\omega\\times\\vec v + \\vec\\omega\\times(\\vec\\omega\\times\\vec r)', 'm\\vec a = \\vec F - 2m\\vec\\omega\\times\\vec v - m\\vec\\omega\\times(\\vec\\omega\\times\\vec r)'], box: 3, at: [0, 1, 2, 3],
          note: 'If the spin itself changes, add the Euler force $-m\\dot{\\vec\\omega}\\times\\vec r$.',
          n: "Seen from the ground, anything fixed to the ride gets carried round, which adds omega cross it. Do that to the position and you get the velocity. Do it again and omega cross v turns up twice, once from each step. Move the extras across, and there are your two forces." },
        { k: 'tip', warn: true, h: 'Mixing the two views', wrong: 'The carousel pulls the rider in with $m\\omega^2r$ and the centrifugal force pushes out, so for someone on the ground the forces balance.',
          p: 'Ground: one inward force, and the rider accelerates. Ride: inward force and centrifugal force cancel, and the rider is at rest. One view per equation.',
          n: "The trap is mixing the two. On the ground there's no centrifugal force at all: one inward push, and the rider accelerates. On the ride there are two, and the rider's at rest. Never put both stories in one equation.", strikeAt: 1 },
        { k: 'q', q: 'You walk at a steady speed straight out from the centre of a carousel turning anticlockwise (seen from above). The friction on your shoes must point',
          qn: 'You walk straight out from the centre of a carousel turning anticlockwise, at a steady speed. Which way must the friction on your shoes point?',
          o: ['inwards only', 'inwards and to your right', 'inwards and to your left', 'outwards and to your left'], c: 2, a: 'Inwards and to your left',
          w: ['On the ride you do not accelerate, so friction cancels both extra forces', 'Centrifugal is outwards, so friction has an inward part; Coriolis is to your right, so friction has a part to your left', '"Inwards only" forgets Coriolis, which acts because you are moving'],
          an: "Inwards and to your left. Friction has to cancel both extras: one throws you out, and the other pushes you right." },
      ] },

      { t: 'The bead that climbs', sub: 'One energy curve decides everything', s: [
        { k: 'draw', h: 'A bead on a spinning hoop',
          n: "Thread a bead on a smooth hoop, and spin the hoop about its upright diameter. Spin slowly, and the bead just rocks about the bottom. Spin faster, and it leaves the bottom, climbs the side, and settles there. Ride with the hoop and you see the contest: gravity pulls down, and the centrifugal force pulls away from the axis.",
          items: [
            { t: 'circle', x: HX, y: HY, r: HR, col: 'blue', w: 4, at: 0 }, L(HX, 118, HX, 512, { col: 'dim', dash: [8, 7], w: 1.8, at: 0.5 }),
            { t: 'art', x: HX, y: 500, paths: [{ d: 'M-34 -6C-34 12 20 12 28 2', col: 'gold', w: 3 }], at: 0.5 }, A(322, 506, 336, 490, 'gold', { at: 0.5, hs: 15 }), T(HX + 52, 503, '$\\omega$', { col: 'gold', px: 24, at: 0.5 }),
            { t: 'mover', x: `${HX}+${HR}*sin(${th1})`, y: `${HY}+${HR}*cos(${th1})`, r: 12, col: 'gold2', at: 1, until: 2 },
            { t: 'mover', x: `${HX}+${HR}*sin(${th2})`, y: `${HY}+${HR}*cos(${th2})`, r: 12, col: 'gold2', at: 2 },
            T(600, 170, 'slow: rocks at the bottom', { px: 20, at: 1 }), T(600, 215, 'fast: climbs, then stays', { col: 'gold2', px: 20, at: 2 }),
            L(HX, HY, HX + HR * Math.sin(TH), HY + HR * Math.cos(TH), { col: 'violet', w: 2, dash: [5, 5], at: 2.9 }), { t: 'angle', x: HX, y: HY, r: 46, a0: -PI / 2, a1: -PI / 2 + TH, col: 'violet', at: 2.9 }, T(HX + 36, HY + 62, '$\\theta$', { col: 'violet', px: 22, at: 2.9 }),
            A(HX + HR * Math.sin(TH), HY + HR * Math.cos(TH) + 14, HX + HR * Math.sin(TH), HY + HR * Math.cos(TH) + 92, 'rose', { at: 3.3 }), T(HX + HR * Math.sin(TH) + 14, HY + HR * Math.cos(TH) + 84, '$mg$', { col: 'rose', at: 3.3 }),
            A(HX + HR * Math.sin(TH) + 14, HY + HR * Math.cos(TH), HX + HR * Math.sin(TH) + 128, HY + HR * Math.cos(TH), 'violet', { at: 3.6 }), T(HX + HR * Math.sin(TH) + 138, HY + HR * Math.cos(TH), '$m\\omega^2R\\sin\\theta$', { col: 'violet', at: 3.6 }),
            T(600, 290, 'they pull against each other', { col: 'dim', px: 18, at: 3 })] },
        { k: 'draw', h: 'The valley that splits in two',
          n: "The centrifugal force has an energy too: minus a half m omega squared, times the distance from the axis squared. Add it to gravity's. Here's the total for a slow spin: one valley, at the bottom. Now a fast spin. The bottom is a hill, with a valley on each side. Near the floor of any valley, the motion is simple harmonic: omega squared is the curvature, over the inertia.",
          items: [
            { t: 'graph', x: 70, y: 165, w: 470, h: 320, xr: [-2.4, 2.4], yr: [-1.6, 0.7], fns: [{ f: ue(.55), col: 'blue' }], trace: { x: '0.55*cos(1.8*t)' }, xt: [[-1.065, '−61°'], [1.065, '61°']], at: 2 },
            { t: 'graph', x: 70, y: 165, w: 470, h: 320, xr: [-2.4, 2.4], yr: [-1.6, 0.7], fns: [{ f: ue(BE), col: 'gold' }], trace: { x: `${TH.toFixed(4)}+0.42*cos(1.9*t)` }, at: 3 },
            T(318, 138, '$U_{\\text{eff}}$', { col: 'dim', at: 2 }), T(562, 262, '$\\theta$', { col: 'dim', px: 22, at: 2 }),
            T(122, 196, 'slow', { col: 'blue', px: 20, at: 2.2 }), T(100, 345, 'fast', { al: 'r', col: 'gold', px: 20, at: 3.3 }),
            T(600, 150, '$U_{\\text{eff}} = U - \\tfrac12m\\omega^2r^2$', { col: 'lime', px: 22, at: 0 }), T(600, 194, '$= -mgR\\cos\\theta - \\tfrac12m\\omega^2R^2\\sin^2\\theta$', { col: 'lime', px: 17, at: 1 }),
            T(600, 270, 'bottom of a valley: stable', { px: 18, at: 2.5 }), T(600, 305, 'top of a hill: not', { px: 18, at: 4 }),
            T(740, 400, '$\\Omega^2 = \\dfrac{U_{\\text{eff}}\'\'}{m_{\\text{eff}}}$', { al: 'c', col: 'gold2', px: 26, at: 5 }), T(740, 468, 'small swings about any valley', { al: 'c', col: 'dim', px: 17, at: 5.3 })] },
        { k: 'calc', h: 'Where does it sit, and how fast does it rock?', q: 'A bead slides on a smooth hoop of radius $0.25\\,\\text{m}$, spun about its upright diameter at $9.0\\,\\text{rad s}^{-1}$. Find its resting angle and the period of small swings about it. ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A bead slides on a smooth hoop of radius zero point two five metres, spun at nine radians per second. Find its resting angle, and the period of small swings about it.',
          fig: [{ t: 'circle', x: 750, y: 300, r: 130, col: 'blue', w: 3.5 }, L(750, 140, 750, 460, { col: 'dim', dash: [8, 7], w: 1.8 }), { t: 'mover', x: `750+130*sin(${TH.toFixed(4)}+0.14*cos(2.2*t))`, y: `300+130*cos(${TH.toFixed(4)}+0.14*cos(2.2*t))`, r: 11, col: 'gold2', step: 2 }, L(750, 300, 750 + 130 * Math.sin(TH), 300 + 130 * Math.cos(TH), { col: 'violet', dash: [5, 5], w: 2, step: 2 }), T(770, 345, '$61^\\circ$', { col: 'violet', step: 2 })],
          steps: [
            { s: '$U_{\\text{eff}}\' = mR\\sin\\theta\\,(g - \\omega^2R\\cos\\theta) = 0$', why: 'rest: the curve is flat', n: 'At rest the curve is flat, so either sine theta is zero, or the bracket is.' },
            { s: 'Bottom stays stable only if $\\omega < \\sqrt{g/R} = 6.3\\,\\text{rad s}^{-1}$', why: '$U_{\\text{eff}}\'\'(0) = mR(g - \\omega^2R)$', n: 'The bottom is a valley only below root g over R, six point three. At nine, it has gone.' },
            { s: '$\\cos\\theta_0 = \\dfrac{g}{\\omega^2R} = \\dfrac{9.81}{20.25} = 0.484$, so $\\theta_0 = 61^\\circ$', why: 'the bracket is zero', n: 'So use the bracket: cos theta is zero point four eight four, and theta is sixty one degrees.' },
            { s: '$U_{\\text{eff}}\'\'(\\theta_0) = m\\omega^2R^2\\sin^2\\theta_0$, $m_{\\text{eff}} = mR^2$', why: 'kinetic energy is $\\tfrac12mR^2\\dot\\theta^2$', n: 'Differentiate again there, and divide by the inertia, m R squared.' },
            { s: '$\\Omega = \\omega\\sin\\theta_0 = 7.9\\,\\text{rad s}^{-1}$, $T = 0.80\\,\\text{s}$', why: 'not the $\\omega$ of the hoop', n: 'That leaves omega sine theta, seven point nine. The period is zero point eight zero seconds.' }] },
      ] },

      { t: 'You live on a carousel', sub: 'Storms, falling stones and tides', s: [
        { k: 'draw', h: 'How much spin do you get?',
          n: "The Earth turns once a day. Standing at latitude lambda, you only feel part of that spin turning the floor under you: omega sine lambda. It's everything at the pole, and nothing at the equator. Now let air rush into a low. In the north each stream bends to its right, so the whole storm winds up anticlockwise. Near the equator there's too little spin for that, so typhoons rarely start there.",
          items: [
            { t: 'circle', x: 240, y: 330, r: 140, col: 'blue', fill: F1, w: 3, at: 0 }, L(240, 130, 240, 515, { col: 'dim', dash: [8, 7], w: 1.8, at: 0 }), L(100, 330, 380, 330, { col: 'dim', w: 1.6, dash: [4, 6], at: 0 }),
            A(240, 190, 240, 112, 'gold', { at: 0.3 }), T(224, 125, '$\\vec\\Omega$', { col: 'gold', al: 'r', px: 22, at: 0.3 }),
            L(240, 330, 330, 223, { col: 'dim', w: 1.8, at: 1 }), { t: 'angle', x: 240, y: 330, r: 44, a0: 0, a1: .871, col: 'violet', at: 1 }, T(294, 308, '$\\lambda$', { col: 'violet', px: 20, at: 1 }),
            { t: 'circle', x: 330, y: 223, r: 7, fill: 'ink', at: 1 }, A(330, 223, 380.3, 163.2, 'gold2', { at: 1.4, w: 4 }), T(388, 150, '$\\Omega\\sin\\lambda$', { col: 'gold2', px: 20, at: 1.4 }),
            T(218, 168, 'all of it', { al: 'r', col: 'gold2', px: 17, at: 2 }), T(392, 332, 'none', { col: 'gold2', px: 17, at: 2.5 }),
            { t: 'circle', x: 730, y: 310, r: 24, fill: 'rgba(246,165,138,.35)', col: 'rose', at: 3 }, T(730, 311, 'LOW', { al: 'c', px: 17, at: 3 }), ...arms, ...swirl,
            T(730, 502, 'north: anticlockwise', { al: 'c', col: 'gold2', px: 20, at: 4 }),
            T(560, 138, '$a = 2\\Omega v\\sin\\lambda$, to the right', { col: 'violet', px: 20, at: 4 })] },
        { k: 'draw', h: 'A stone, and a swing that turns',
          n: "Drop a stone from a hundred metre tower in Kuala Lumpur. It's moving down, and the push on it is to the east, in both hemispheres. It lands two point two centimetres off. And a long pendulum keeps being nudged to its right, so its line of swing slowly turns. A full turn takes a day at the pole, thirty two hours in Paris, and eighteen days in Kuala Lumpur.",
          items: [
            { t: 'rect', x: 120, y: 150, w: 54, h: 340, col: 'blue', fill: F1, at: 0 }, L(80, 490, 400, 490, { col: 'dim', at: 0 }), L(196, 150, 196, 490, { col: 'dim', dash: [5, 7], w: 1.6, at: 0 }),
            { t: 'mover', x: `196+70*(${min(loop(4), '2.6')}/2.6)^3`, y: `150+334*(${min(loop(4), '2.6')}/2.6)^2`, r: 8, col: 'gold2', at: 0 },
            { t: 'path', pts: samp(40, 0, 1, u => [196 + 70 * u ** 3, 150 + 334 * u * u]), col: 'gold2', w: 1.8, dash: [6, 6], at: 1 }, A(286, 300, 350, 300, 'violet', { at: 1 }), T(360, 300, 'east', { col: 'violet', at: 1 }),
            T(284, 466, '$2.2\\,\\text{cm}$', { col: 'gold2', at: 2 }), T(230, 515, 'not to scale', { al: 'c', col: 'dim', px: 17, at: 2 }), T(215, 130, '$x = \\tfrac13g\\Omega\\cos\\lambda\\,t^3$', { col: 'dim', px: 18, at: 2 }),
            { t: 'circle', x: 590, y: 320, r: 150, col: 'dim', w: 1.6, at: 3 }, { t: 'path', pts: samp(700, 0, 20, t => [590 + 140 * Math.cos(2.2 * t) * Math.cos(.16 * t), 320 + 140 * Math.cos(2.2 * t) * Math.sin(.16 * t)]), col: 'rgba(214,232,150,.4)', w: 1.6, dur: 20, at: 3 }, { t: 'mover', x: '590+140*cos(2.2*t)*cos(0.16*t)', y: '320+140*cos(2.2*t)*sin(0.16*t)', r: 11, col: 'lime', at: 3 },
            T(590, 128, 'a pendulum from above', { al: 'c', px: 18, col: 'dim', at: 3 }), T(590, 505, 'turns at $\\Omega\\sin\\lambda$', { al: 'c', col: 'lime', px: 20, at: 3.5 }),
            T(758, 250, 'pole: 23.9 h', { px: 18, at: 4 }), T(758, 290, 'Paris: 31.8 h', { px: 18, at: 4.4 }), T(758, 330, 'KL: 18.4 days', { px: 18, at: 4.8 })] },
        { k: 'draw', h: 'Why there is a tide on the far side',
          n: "One more frame: the centre of the Earth, which is falling towards the Moon. The Moon pulls the near side a little harder than the centre, and the far side a little less. Fall along with the centre, and you subtract its share. What's left points towards the Moon on the near side, and away from it on the far side. Two bulges. The Earth turns under both, so most coasts get two high tides a day.",
          items: [
            { t: 'art', x: 400, y: 305, paths: [{ d: 'M-172 0C-172 -62 -92 -108 0 -108C92 -108 172 -62 172 0C172 62 92 108 0 108C-92 108 -172 62 -172 0Z', fill: 'rgba(90,160,230,.35)', col: 'blue', w: 2 }], at: 4 },
            { t: 'circle', x: 400, y: 305, r: 100, col: 'green', fill: '#1c3b2c', w: 3, at: 0 }, { t: 'circle', x: 860, y: 305, r: 27, col: 'ink', fill: '#8b918c', at: 0 }, T(860, 352, 'Moon', { al: 'c', col: 'dim', px: 18, at: 0 }),
            A(500, 305, 620, 305, 'rose', { at: 1, until: 2.6 }), A(400, 305, 485, 305, 'rose', { at: 1, until: 2.6 }), A(300, 305, 355, 305, 'rose', { at: 1, until: 2.6 }),
            T(560, 280, 'harder', { col: 'rose', al: 'c', px: 18, at: 1, until: 2.6 }), T(334, 280, 'less', { col: 'rose', al: 'c', px: 18, at: 1.5, until: 2.6 }),
            A(508, 305, 560, 305, 'violet', { at: 3, w: 4 }), A(292, 305, 240, 305, 'violet', { at: 3.4, w: 4 }), A(400, 203, 400, 229, 'violet', { at: 4, w: 3.4 }), A(400, 407, 400, 381, 'violet', { at: 4, w: 3.4 }),
            T(480, 150, 'pull here $-$ pull at the centre', { al: 'c', col: 'violet', px: 20, at: 2 }),
            { t: 'mover', x: '400+100*cos(0.9*t)', y: '305-100*sin(0.9*t)', r: 8, col: 'gold2', at: 5 }, T(170, 440, 'a coast, carried round', { col: 'gold2', px: 18, at: 5 }),
            T(700, 430, '$a_{\\text{tide}} \\approx \\dfrac{2GMR}{d^3}$', { al: 'c', px: 24, at: 4.3 }), T(700, 503, 'distances not to scale', { al: 'c', col: 'dim', px: 17, at: 0 })] },
        { k: 'q', q: 'The Sun pulls the Earth about 180 times as hard as the Moon does, yet its tides are less than half the size. Why?',
          qn: "The Sun pulls the Earth about a hundred and eighty times as hard as the Moon does. Yet its tides are less than half the size. Why?",
          o: ['The Sun\'s pull is cancelled by the Moon\'s', 'The Sun is gas, so it pulls water weakly', 'A tide is a difference in pull across the Earth, and falls off as $1/d^3$', 'The Earth does not fall towards the Sun'], c: 2, a: 'Tides go as $M/d^3$, not $M/d^2$',
          w: ['From so far away the near and far sides feel almost the same pull', 'The ratio: Sun to Moon $\\approx 0.45$', 'The Earth does fall towards the Sun: that is its orbit'],
          an: "A tide is the difference in pull across the Earth, and that falls as one over d cubed. The Sun is so far off that both sides feel nearly the same. And the Earth does fall towards it: that's its orbit." },
      ] },

      { t: 'Rockets', sub: 'Draw the boundary first', s: [
        { k: 'draw', h: 'One moment, before and after',
          n: "F equals m a is for a fixed set of particles, and a rocket keeps losing some. So draw a boundary round the rocket and the gas it's about to throw out. Before: mass m at speed v. After: the rocket is a little lighter and a little faster, and a puff of gas is doing v minus v e, where v e is the exhaust speed seen from the rocket. Nothing outside pushed, so the totals are equal.",
          items: [
            { t: 'rect', x: 80, y: 130, w: 800, h: 160, col: 'dim', dash: [8, 7], at: 1 }, { t: 'rect', x: 80, y: 330, w: 800, h: 170, col: 'dim', dash: [8, 7], at: 1 },
            T(100, 152, 'before', { col: 'dim', px: 18, at: 2 }), T(100, 352, 'after', { col: 'dim', px: 18, at: 3 }),
            { t: 'art', x: 480, y: 205, paths: [{ d: 'M-90 -26L50 -26Q95 -18 112 0Q95 18 50 26L-90 26Z', fill: F2, col: 'blue', w: 3 }, { d: 'M-90 -26L-118 -46L-62 -26M-90 26L-118 46L-62 26', col: 'blue', w: 3 }], at: 0 },
            T(480, 206, '$m$', { al: 'c', px: 24, at: 2 }), A(605, 205, 715, 205, 'gold', { at: 2 }), T(728, 205, '$v$', { col: 'gold', px: 24, at: 2 }),
            { t: 'art', x: '590+4*sin(3*t)', y: 410, paths: [{ d: 'M-90 -26L50 -26Q95 -18 112 0Q95 18 50 26L-90 26Z', fill: F2, col: 'blue', w: 3 }, { d: 'M-90 -26L-118 -46L-62 -26M-90 26L-118 46L-62 26', col: 'blue', w: 3 }], at: 3 },
            T(590, 411, '$m - |dm|$', { al: 'c', px: 20, at: 3 }), A(715, 410, 815, 410, 'gold', { at: 3 }), T(765, 385, '$v + dv$', { col: 'gold', al: 'c', at: 3 }),
            { t: 'flow', pts: [[470, 400], [300, 385]], speed: 90, n: 6, col: 'gold2', r: 5, at: 3.3 }, { t: 'flow', pts: [[470, 410], [290, 410]], speed: 110, n: 6, col: 'gold2', r: 5, at: 3.3 }, { t: 'flow', pts: [[470, 420], [300, 435]], speed: 90, n: 6, col: 'gold2', r: 5, at: 3.3 },
            T(262, 390, 'gas $|dm|$', { al: 'r', col: 'gold2', px: 20, at: 3.3 }), T(262, 424, 'at $v - v_e$', { al: 'r', col: 'gold2', px: 20, at: 3.5 }),
            T(480, 310, 'same total momentum', { al: 'c', col: 'lime', px: 20, at: 4 })] },
        { k: 'eq', h: 'The rocket equation',
          lines: ['m\\,dv = -v_e\\,dm', '\\Delta v = v_e\\ln\\frac{m_0}{m_1}', 'v = v_e\\ln\\frac{m_0}{m} - gt \\quad\\text{(straight up, no air)}', 'm\\frac{d\\vec v}{dt} = \\vec F_{\\text{ext}} + (\\vec u - \\vec v)\\frac{dm}{dt}'], box: 1, at: [0, 1, 3, 4],
          note: 'Thrust $= v_e\\,|dm/dt|$. It must beat the weight $m_0g$ to lift off. $\\vec u$: velocity of the mass joining or leaving.',
          n: "Cancel, and m d v is minus v e d m. Add it all up, and out comes a logarithm. That's harsh: double the mass ratio, and you gain only zero point seven of v e. Going straight up, gravity takes back g t. The last line is the same idea for anything that gains or loses mass." },
        { k: 'tip', warn: true, h: 'The leaking cart', wrong: 'Sand leaks out of a rolling cart. No force, so $mv$ is constant, $m$ falls and the cart speeds up.',
          p: 'The sand leaves with the cart\'s own velocity: $\\vec u = \\vec v$. So $dv/dt = 0$. $F = d(mv)/dt$ works only if the mass that joins or leaves is at rest.',
          n: "Sand leaks from a rolling cart, m falls, so it speeds up? No. The sand leaves at the cart's own speed, and takes its momentum along.", strikeAt: 1 },
        { k: 'calc', h: 'Straight up', q: 'A rocket of mass $9.0\\times10^4\\,\\text{kg}$ carries $7.2\\times10^4\\,\\text{kg}$ of fuel, burnt evenly in $120\\,\\text{s}$ with exhaust speed $2.8\\,\\text{km s}^{-1}$. Does it lift off, and how fast is it going at burnout? (no air, $g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A rocket of ninety tonnes carries seventy two tonnes of fuel, burnt evenly in a hundred and twenty seconds. Its exhaust speed is two point eight kilometres per second. Does it lift off, and how fast is it going at burnout?',
          fig: [{ t: 'graph', x: 640, y: 160, w: 260, h: 240, xr: [0, 130], yr: [0, 5], fns: [{ f: '2.8*ln(90/(90-0.6*x))', a: 0, b: 120, col: 'dim', dash: [7, 6] }, { f: '2.8*ln(90/(90-0.6*x))-0.00981*x', a: 0, b: 120, col: 'gold' }], trace: { f: 1, x: '120*(t/6-floor(t/6))' }, xt: [[60, '60'], [120, '120']], yt: [[2, '2'], [4, '4']] }, T(640, 125, '$v$ / km s$^{-1}$', { col: 'dim', px: 17, al: 'c' }), T(770, 436, '$t$ / s', { col: 'dim', px: 17, al: 'c' }), T(742, 225, 'no gravity', { col: 'dim', px: 17, al: 'c' })],
          steps: [
            { s: 'Thrust $= 2800\\times600 = 1.68\\times10^6\\,\\text{N}$; weight $8.8\\times10^5\\,\\text{N}$', why: 'rate: $7.2\\times10^4/120 = 600\\,\\text{kg s}^{-1}$', n: 'It burns six hundred kilograms a second, so the thrust is one point six eight meganewtons, nearly twice the weight. Up it goes.' },
            { s: '$\\dfrac{m_0}{m_1} = \\dfrac{9.0}{1.8} = 5$', why: 'what is left, not what is burnt', n: 'The ratio uses what is left, eighteen tonnes, so it is five.' },
            { s: '$v_e\\ln5 = 4.51\\times10^3\\,\\text{m s}^{-1}$', why: 'the speed it would gain in deep space', n: 'In deep space that gives four point five one kilometres per second.' },
            { s: '$v = 4506 - (9.81)(120) = 3.3\\times10^3\\,\\text{m s}^{-1}$', why: 'the gravity loss $gt$', n: 'Two minutes of gravity costs one point one eight. That leaves three point three.' }] },
      ] },

      { t: 'The view from the middle', sub: 'Centre-of-mass frame', s: [
        { k: 'draw', h: 'The same crash, twice',
          n: "A one kilogram ball at six metres per second hits a two kilogram ball at rest, and bounces. What happens? In the lab it's fiddly. But follow the centre of mass, which glides along at two. From there they come in at four and two, with equal and opposite momentum, so each just turns round: minus four, and two. Add the two back on. The answers are minus two, and four.",
          items: [
            L(60, 232, 900, 232, { col: 'dim', w: 1.8, at: 0 }), L(60, 432, 900, 432, { col: 'dim', w: 1.8, at: 3 }),
            T(70, 130, 'lab', { col: 'dim', px: 20, at: 0 }), T(70, 320, 'riding with the centre of mass', { col: 'gold2', px: 20, at: 3 }),
            { t: 'mover', x: `470-28-${6 * S}*${TC - .0}+${6 * S}*${min(U, TC)}`, y: 212, r: 18, col: 'blue', at: 0, until: 2 }, { t: 'mover', x: 484, y: 206, r: 24, col: 'violet', at: 0, until: 2 },
            { t: 'mover', x: `${cm}-28-${4 * S}*${gap}`, y: 212, r: 18, col: 'blue', at: 3 }, { t: 'mover', x: `${cm}+14+${2 * S}*${gap}`, y: 206, r: 24, col: 'violet', at: 3 }, { t: 'mover', x: cm, y: 250, r: 6, col: 'gold2', at: 3 },
            { t: 'mover', x: `470-28-${4 * S}*${gap}`, y: 412, r: 18, col: 'blue', at: 3 }, { t: 'mover', x: `470+14+${2 * S}*${gap}`, y: 406, r: 24, col: 'violet', at: 3 }, { t: 'mover', x: 470, y: 450, r: 6, col: 'gold2', at: 3 },
            T(180, 170, '1 kg at 6 m s$^{-1}$', { col: 'blue', al: 'c', px: 18, at: 0 }), T(484, 160, '2 kg', { col: 'violet', al: 'c', px: 18, at: 0, until: 3 }),
            T(640, 142, '$V = \\dfrac{(1)(6)}{1+2} = 2\\,\\text{m s}^{-1}$', { col: 'gold2', px: 20, at: 3 }),
            T(200, 486, 'before: $4$ and $-2$', { px: 20, al: 'c', at: 4 }), T(470, 486, 'after: $-4$ and $2$', { px: 20, al: 'c', at: 4.5 }), T(750, 486, 'lab: $-2$ and $4$', { px: 20, col: 'lime', al: 'c', at: 6 })] },
        { k: 'eq', h: 'What a collision can destroy',
          lines: ['K = \\tfrac12(m_1+m_2)V^2 + \\tfrac12\\mu v_{\\text{rel}}^2, \\qquad \\mu = \\frac{m_1m_2}{m_1+m_2}', '\\text{lost} = \\tfrac12\\mu v_{\\text{rel}}^2\\,(1 - e^2)'], box: 1, at: [1, 3],
          note: 'Elastic, $m_2$ at rest, $m_1 > m_2$: the heavy one turns by at most $\\sin\\theta_{\\max} = m_2/m_1$.',
          n: "This view also splits the energy. One part belongs to the centre of mass, and no collision can touch it, because nothing outside pushed. Only the energy of approach is up for grabs. All of it goes if they stick; otherwise a fraction one minus e squared." },
        { k: 'q', q: 'A $3.0\\,\\text{kg}$ lump hits a $1.0\\,\\text{kg}$ lump at rest and they stick. What fraction of the kinetic energy is lost?',
          qn: 'A three kilogram lump hits a one kilogram lump at rest, and they stick together. What fraction of the kinetic energy is lost?',
          o: ['$\\tfrac14$', '$\\tfrac13$', '$\\tfrac12$', '$\\tfrac34$'], c: 0, a: '$\\dfrac{m_2}{m_1+m_2} = \\dfrac14$',
          w: ['$\\tfrac12\\mu v^2$ out of $\\tfrac12m_1v^2$: the fraction is $\\mu/m_1 = m_2/(m_1+m_2)$', '$\\tfrac34$ is what is kept, by the centre of mass', '$\\tfrac12$ is the answer for equal masses; $\\tfrac13$ is just the ratio of the masses'],
          an: "A quarter. It's the reduced mass over the moving mass, which is the target's share of the total. Three quarters is what survives. A half is for equal masses." },
      ] },

      { t: 'Two pendulums, one spring', sub: 'Normal modes and beats', s: [
        { k: 'draw', h: 'Two ways to swing in step',
          n: "Two equal pendulums, joined by a weak spring. Swing them together, and the spring never stretches, so they keep their own frequency. Now swing them in opposite directions. The spring fights back, twice over, because both its ends move, and the swing is quicker. These are the normal modes: each has a single frequency, and every small motion is a mix of the two.",
          items: [
            L(70, 130, 400, 130, { col: 'dim', w: 4, at: 0 }), L(530, 130, 880, 130, { col: 'dim', w: 4, at: 2.8 }),
            ...pa.items, ...pb.items, ...spring(pa.x, pa.y, pb.x, pb.y, { at: 1 }), ...pc.items, ...pd.items, ...spring(pc.x, pc.y, pd.x, pd.y, { at: 3 }),
            T(230, 400, 'together', { al: 'c', px: 22, at: 1 }), T(230, 462, '$\\omega_1^2 = \\dfrac gL$', { al: 'c', col: 'gold2', px: 24, at: 1.5 }),
            T(700, 400, 'opposite', { al: 'c', px: 22, at: 2.8 }), T(700, 462, '$\\omega_2^2 = \\dfrac gL + \\dfrac{2\\kappa}{m}$', { al: 'c', col: 'gold2', px: 24, at: 3.3 })] },
        { k: 'draw', h: 'Start just one of them',
          n: "So pull one back, leave the other, and let go. That's half of each mode. They start in step, then the quicker one gains, and the first pendulum's swing dies away while the second one's grows. Then the first has stopped, and the second has everything. And back it all comes. The handover takes pi over the difference between the two frequencies.",
          items: [
            L(60, 130, 400, 130, { col: 'dim', w: 4, at: 0 }), ...pe.items, ...pf.items, ...spring(pe.x, pe.y, pf.x, pf.y, { at: 0 }),
            T(120, 425, '1', { al: 'c', col: 'gold', px: 24, at: 0 }), T(320, 425, '2', { al: 'c', col: 'lime', px: 24, at: 0 }),
            A(520, 210, 925, 210, 'axis', { w: 1.8, hs: 9, at: 0 }), A(520, 380, 925, 380, 'axis', { w: 1.8, hs: 9, at: 0 }), T(505, 210, '$x_1$', { col: 'gold', al: 'r', at: 0 }), T(505, 380, '$x_2$', { col: 'lime', al: 'r', at: 0 }), T(915, 405, '$t$', { col: 'dim', at: 0 }),
            { t: 'path', pts: samp(620, 0, BT, t => [GX(t), 210 - 62 * Math.cos(.2 * t) * Math.cos(3 * t)]), col: 'gold', w: 1.8, at: 0, dur: 3 }, { t: 'path', pts: samp(620, 0, BT, t => [GX(t), 380 - 62 * Math.sin(.2 * t) * Math.sin(3 * t)]), col: 'lime', w: 1.8, at: 0, dur: 3 },
            { t: 'mover', x: `520+${(380 / BT).toFixed(4)}*${min('t', BT)}`, y: `210-62*cos(0.2*${min('t', BT)})*cos(3*${min('t', BT)})`, r: 7, col: 'ink', at: 0 }, { t: 'mover', x: `520+${(380 / BT).toFixed(4)}*${min('t', BT)}`, y: `380-62*sin(0.2*${min('t', BT)})*sin(3*${min('t', BT)})`, r: 7, col: 'ink', at: 0 },
            L(GX(7.854), 130, GX(7.854), 460, { col: 'violet', dash: [6, 6], w: 1.8, at: 3 }), T(GX(7.854) + 10, 130, 'all in 2', { col: 'violet', px: 18, at: 3 }),
            { t: 'brace', x1: 520, y1: 470, x2: GX(7.854), y2: 470, at: 5 }, T(640, 480, '$t = \\dfrac{\\pi}{\\omega_2 - \\omega_1}$', { col: 'gold2', px: 24, at: 5 })] },
        { k: 'q', q: 'Two pendulums, $L = 0.50\\,\\text{m}$ and $m = 0.15\\,\\text{kg}$, are joined at the bobs by a spring of $\\kappa = 0.090\\,\\text{N m}^{-1}$. One is started alone. When does the other first have all the energy?',
          qn: 'Two pendulums, half a metre long with bobs of zero point one five kilograms, are joined by a spring of zero point zero nine zero newtons per metre. One is started alone. When does the other first have all the energy?',
          o: ['$1.4\\,\\text{s}$', '$24\\,\\text{s}$', '$47\\,\\text{s}$', '$0.35\\,\\text{s}$'], c: 1, a: '$t = \\dfrac{\\pi}{4.563 - 4.429} = 24\\,\\text{s}$',
          w: ['$\\omega_1^2 = 9.81/0.50 = 19.62$; $\\omega_2^2 = 19.62 + 2(0.090)/0.15 = 20.82$', '$47\\,\\text{s}$ is $2\\pi/(\\omega_2-\\omega_1)$: there and back', '$1.4\\,\\text{s}$ is one ordinary swing; $0.35\\,\\text{s}$ uses the sum of the frequencies'],
          an: "Twenty four seconds. Pi over the gap between the two mode frequencies. Forty seven is there and back. One point four is a single swing." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'A raindrop, and a city in a wheel', s: [
        { k: 'tip', oly: true, h: 'The raindrop that falls at $g/7$',
          p: 'A drop sweeps up mist at rest, so here $d(mv)/dt = mg$ is right. Radius $\\propto$ distance fallen, so $m \\propto x^3$: $\\;v\\,\\dfrac{d}{dx}(x^3v) = gx^3$. Try $v^2 = \\alpha x$: $\\;3\\alpha + \\tfrac12\\alpha = g$, so $\\alpha = \\tfrac27g$, and $v^2 = 2\\left(\\tfrac g7\\right)x$.',
          n: "A tiny drop falls through still mist, sweeping it up as it goes. This time the added mass is at rest, so force is the rate of change of m v. The radius grows with the distance fallen, so the mass grows as x cubed. Try v squared proportional to x, and the acceleration comes out constant: g over seven, in any cloud." },
        { k: 'xq', ctx: 'A space station is a ring of radius $100\\,\\text{m}$ that spins so that people on the inside of the rim feel their normal weight. ($g = 9.81\\,\\text{m s}^{-2}$)',
          ctxn: 'A space station is a ring of radius one hundred metres. It spins, so that people on the inside of the rim feel their normal weight.',
          fig: [{ t: 'art', x: 740, y: 440, s: 0.5, rot: '-14*t', paths: [{ d: ringD(150), col: 'blue', w: 5 }, { d: ringD(28), col: 'blue', w: 3 }, { d: 'M28 0L150 0M-28 0L-150 0M0 28L0 150M0 -28L0 -150', col: 'rgba(140,200,255,.5)', w: 2.4 }, { d: dotD(106, 106, 1) + 'M102 102L82 82', col: 'gold2', w: 6 }, { d: dotD(74, 74, 9), fill: 'gold2' }] }],
          parts: [
            { q: 'Work in the station\'s frame. Name the force that acts as weight and find the spin rate $\\omega$.', qn: "Working in the station's frame, name the force that acts as weight, and find the spin rate.", m: 3,
              a: ['B1 The centrifugal force $m\\omega^2R$, outwards', 'M1 $\\omega^2R = g$', 'A1 $\\omega = \\sqrt{9.81/100} = 0.313\\,\\text{rad s}^{-1}$'],
              w: 'Name the frame before you name the force.',
              an: 'The centrifugal force, outwards. Set omega squared R equal to g: zero point three one three radians per second.' },
            { q: 'Someone jogs at $3.0\\,\\text{m s}^{-1}$ round the rim, the way it spins. By what percentage does their apparent weight rise?', qn: 'Someone jogs round the rim at three metres per second, the way it spins. By what percentage does their apparent weight rise?', m: 3,
              a: ['M1 Ground speed $\\omega R + v = 31.3 + 3.0 = 34.3\\,\\text{m s}^{-1}$ (or add $2\\omega v$ and $v^2/R$)', 'A1 $\\dfrac{(34.3)^2}{100} = 11.8\\,\\text{N kg}^{-1}$', 'A1 a rise of $20\\%$'],
              an: 'From outside, they move at thirty four point three, so each kilogram needs eleven point eight newtons: twenty percent more. On board, you would call most of that Coriolis.' },
            { q: 'They let go of a ball. Explain, from outside the station, why it does not land at their feet.', qn: 'They let go of a ball. Explain, from outside the station, why it does not land at their feet.', m: 2,
              a: ['B1 After release no force acts: it moves in a straight line at the speed of the hand, which is less than the speed of the rim', 'B1 By the time it meets the rim, the floor below their feet has turned further, so it lands behind, against the spin'],
              an: 'Once released, nothing pushes it, so it goes straight, at the speed of the hand. The rim moves a little faster, so the feet get ahead and the ball lands behind them.' }] },
        { k: 'sum', p: ['Speeding frame: $\\vec g_{\\text{eff}} = \\vec g - \\vec A$', 'Turning frame: add $m\\omega^2r$ outwards and $2m\\omega v$ sideways', '$U_{\\text{eff}}$: valleys are stable, $\\Omega^2 = U_{\\text{eff}}\'\'/m_{\\text{eff}}$', 'Changing mass: closed system, then $\\Delta v = v_e\\ln(m_0/m_1)$', 'Collisions: only $\\tfrac12\\mu v_{\\text{rel}}^2$ can be lost', 'Two modes beat: handover in $\\pi/(\\omega_2-\\omega_1)$'],
          n: "So, was there a force on that ball? On the ride, yes: Coriolis. On the ground, no. Both are right, as long as you pick one and stay in it. The lectures go further: liquid mirrors, moons pulled apart by tides, cylinders rolling in bowls, and the molecule of carbon dioxide." },
      ] },
    ],
  });
})();
