// OFM Physics, topic 7 — Rotation of rigid body, the whole topic in one lesson. Format: beyond/FORMAT.md section 7.
// Colours: velocity and angular velocity gold, force and torque rose, mass and moment of inertia blue, angular momentum lime, angles violet.
(function () {
  const PI = Math.PI, F1 = 'rgba(140,200,255,.16)', F2 = 'rgba(140,200,255,.42)';
  const min = (a, b) => `((${a})+(${b})-abs((${a})-(${b})))/2`, pos = a => `(abs(${a})+(${a}))/2`, loop = T => `(t-${T}*floor(t/${T}))`;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const ringD = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, dotD = (x, y, r) => `M${x - r} ${y}A${r} ${r} 0 1 0 ${x + r} ${y}A${r} ${r} 0 1 0 ${x - r} ${y}Z`;

  // a plot box made of plain lines: axes, curves, ticks; its moving dots are movers on the same scale
  const plot = (x, y, w, h, x1, y1, fns, at, o = {}) => { const X = v => x + v / x1 * w, Y = v => y + h - v / y1 * h; return { X, Y, items: [
    A(x, y + h, x + w + 16, y + h, 'axis', { w: 2, at, hs: 10 }), A(x, y + h, x, y - 16, 'axis', { w: 2, at, hs: 10 }),
    ...(o.xt || []).flatMap(([v, t]) => [L(X(v), y + h - 5, X(v), y + h + 5, { col: 'axis', w: 1.6, at }), T(X(v), y + h + 20, t, { col: 'dim', px: 17, al: 'c', at })]),
    ...(o.yt || []).flatMap(([v, t]) => [L(x - 5, Y(v), x + 5, Y(v), { col: 'axis', w: 1.6, at }), T(x - 12, Y(v), t, { col: 'dim', px: 17, al: 'r', at })]),
    ...fns.map(F => ({ t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const v = F.a + (F.b - F.a) * i / 120; return [X(v), Y(F.f(v))]; }), col: F.col, w: 3.2, at: F.at == null ? at : F.at, dur: 1.4 }))] }; };

  // the three bodies, drawn from the side: a pipe (all its mass at the rim), a solid disc, a solid ball
  const BODY = {
    pipe: r => [{ d: ringD(r - 3), col: 'blue', w: 6 }, { d: dotD(0, -(r - 3), 4), fill: 'gold2' }],
    disc: r => [{ d: ringD(r), fill: F2, col: 'blue', w: 2.4 }, { d: `M0 0L0 ${-r}`, col: 'gold2', w: 3 }],
    ball: r => [{ d: ringD(r), fill: F2, col: 'blue', w: 2.4 }, { d: `M0 ${-r}Q${r * .9} 0 0 ${r}M0 ${-r}Q${-r * .9} 0 0 ${r}`, col: 'gold2', w: 2 }] };
  // the race: three lanes at 11.3 degrees, each 660 px long; time goes as the square root of 1 + beta
  const PHI = 11.3 * PI / 180, LEN = 660, R = 26, lane = [165, 275, 385], who = ['pipe', 'disc', 'ball'], beta = [1, .5, .4], far = b => 3 * Math.sqrt((1 + b) / 1.4);
  const race = at => who.map((w, i) => {
    const s = min(LEN, `${LEN}*(${pos(loop(6) + '-0.5')}/${far(beta[i]).toFixed(4)})^2`);
    return { t: 'art', x: `${(150 + R * Math.sin(PHI)).toFixed(2)}+${Math.cos(PHI).toFixed(5)}*${s}`, y: `${(lane[i] - R * Math.cos(PHI)).toFixed(2)}+${Math.sin(PHI).toFixed(5)}*${s}`, rot: `${(180 / PI / R).toFixed(5)}*${s}`, paths: BODY[w](R), at };
  });
  const still = until => who.map((w, i) => ({ t: 'art', x: 150 + R * Math.sin(PHI), y: lane[i] - R * Math.cos(PHI), paths: BODY[w](R), at: 0, until }));
  const slopes = lane.map(y => L(140, y - 2, 150 + LEN * Math.cos(PHI), y + LEN * Math.sin(PHI), { col: 'ink', w: 2.4, at: 0 }));

  // a skidding ball: 7 m/s, friction 0.20, drawn at 0.4 of real speed, 62 px to a metre
  const AC = 1.962, TS = 14 / (7 * AC), tau = '(0.4*' + loop(6) + ')', m = min(tau, TS.toFixed(5)), rest = `5*(${tau}-${m})`;
  const KX = `(7*${m}-${AC / 2}*(${m})^2+${rest})`, KR = `(${(1.25 * AC).toFixed(4)}*(${m})^2+${rest})`;

  // the bucket: falls for 4 s, waits, starts again
  const DROP = min(loop(5), 4);

  // arms out and in: the spin swings between 0.9 and 2.7 rad/s, and the moment of inertia follows it so that I times omega stays fixed
  const WW = 0.9, om = `(0.9+0.9*(1-cos(${WW}*t)))`, turn = `(0.9*t+0.9*(t-sin(${WW}*t)/${WW}))`, rad = `(160*sqrt((0.9/${om}-0.25)/0.75))`;

  const SP = plot(690, 190, 210, 190, 90, 1.15, [{ f: v => Math.sin(v * PI / 180), a: 0, b: 90, col: 'rose' }], 0.3, { xt: [[30, '$30^\\circ$'], [60, '$60^\\circ$'], [90, '$90^\\circ$']], yt: [[1, '$rF$']] });
  const SK = plot(590, 170, 300, 240, 1.15, 3.2, [{ f: v => 0.9 / v, a: 0.29, b: 1.12, col: 'lime' }], 0);
  const BB = plot(150, 290, 560, 190, 2.4, 8, [{ f: v => 7 - AC * Math.min(v, TS), a: 0, b: 2.4, col: 'gold', at: 2 }, { f: v => 2.5 * AC * Math.min(v, TS), a: 0, b: TS, col: 'rose', at: 3 }], 0, { yt: [[7, '$v_0$'], [5, '$\\tfrac57v_0$']] });

  BVL.add('ofm-t7', {
    title: 'Rotation: it all depends where the mass is',
    intro: 'A pipe, a disc and a ball of the same mass and size race down a slope, and the ball always wins. Finding out why takes you through torque, moment of inertia, heavy pulleys, angular momentum and rolling.',
    chapters: [
      { t: 'The race the scales cannot explain', sub: 'Same mass, same size, different finish', s: [
        { k: 'draw', h: 'Same mass, same radius, same slope',
          n: "Here are a steel pipe, a solid disc and a solid ball. Same mass, same radius. Let them go together. The ball wins, the disc comes a close second, and the pipe is well behind. Now make the pipe ten times heavier. Nothing changes: same order, same gaps. So it isn't about how much mass there is.",
          items: [...slopes, ...still(2), ...race(2),
            T(112, 140, 'pipe', { col: 'blue', al: 'r', px: 18, at: 0 }), T(112, 250, 'disc', { col: 'blue', al: 'r', px: 18, at: 0 }), T(112, 360, 'ball', { col: 'blue', al: 'r', px: 18, at: 0 }),
            T(690, 120, 'mass $M$, radius $R$, all three', { col: 'dim', px: 18, al: 'c', at: 1 }),
            T(836, 292, '3rd', { col: 'rose', px: 22, at: 3.7 }), T(836, 402, '2nd', { col: 'gold2', px: 22, at: 3.4 }), T(836, 510, '1st', { col: 'green', px: 22, at: 3 }),
            T(300, 470, 'pipe $\\times\\,10$ in mass: same result', { col: 'rose', al: 'c', px: 20, at: 4 })] },
        { k: 'pts', h: 'One question, all the way through: where is the mass?',
          p: ['Turning forces: $\\tau = I\\alpha$', 'Shifting the axis', 'Pulleys heavy enough to matter', 'Spin that cannot be lost: $L = I\\omega$', 'Rolling, and the race settled', 'A bowling ball that starts by skidding'],
          n: "It's about where the mass is. That one idea runs through the whole topic, from spanners to skaters to bowling balls. By the end you'll predict that race to three figures." },
      ] },

      { t: 'One angle runs the whole wheel', sub: 'What points share, and what they do not', s: [
        { k: 'draw', h: 'Two riders on one wheel',
          n: "Put two bugs on a wheel, one near the middle, one at the rim. They sweep the same angle in the same time, so they share one omega. But the outer bug has further to go. Its speed is r omega. Even at a steady spin it's accelerating, towards the axis, by r omega squared. And if the wheel is speeding up, add r alpha along the rim.",
          items: [
            { t: 'art', x: 280, y: 320, rot: '-46*t', paths: [{ d: ringD(165), fill: F1, col: 'blue', w: 3 }, { d: 'M0 0L165 0', col: 'dim', w: 2 }, { d: dotD(0, 0, 6), fill: 'ink' }], at: 0 },
            { t: 'mover', x: '280+75*cos(0.80285*t)', y: '320-75*sin(0.80285*t)', r: 8, col: 'gold2', at: 0 }, { t: 'mover', x: '280+165*cos(0.80285*t)', y: '320-165*sin(0.80285*t)', r: 8, col: 'gold2', at: 0 },
            A('280+75*cos(0.80285*t)', '320-75*sin(0.80285*t)', '280+75*cos(0.80285*t)-46*sin(0.80285*t)', '320-75*sin(0.80285*t)-46*cos(0.80285*t)', 'gold', { at: 0 }),
            A('280+165*cos(0.80285*t)', '320-165*sin(0.80285*t)', '280+165*cos(0.80285*t)-101*sin(0.80285*t)', '320-165*sin(0.80285*t)-101*cos(0.80285*t)', 'gold', { at: 0 }),
            T(560, 150, 'the same for both: $\\theta,\\ \\omega,\\ \\alpha$', { col: 'violet', at: 1 }),
            T(560, 235, 'speed: $v = r\\omega$', { col: 'gold', px: 24, at: 3 }),
            T(560, 310, 'towards the axis: $a_c = r\\omega^2$', { col: 'rose', px: 22, at: 4 }),
            T(560, 385, 'along the rim: $a_t = r\\alpha$', { col: 'rose', px: 22, at: 5 }),
            T(560, 455, 'angles in radians', { col: 'dim', px: 18, at: 5.5 })] },
        { k: 'tbl', h: 'The dictionary', rows: [['Straight line', 'Turning'], ['$v = u + at$', '$\\omega = \\omega_0 + \\alpha t$'], ['$s = ut + \\tfrac12at^2$', '$\\theta = \\omega_0t + \\tfrac12\\alpha t^2$'], ['$v^2 = u^2 + 2as$', '$\\omega^2 = \\omega_0^2 + 2\\alpha\\theta$'], ['$F = ma$', '$\\tau = I\\alpha$'], ['$p = mv$', '$L = I\\omega$'], ['$\\tfrac12mv^2$', '$\\tfrac12I\\omega^2$']],
          n: "You already know the equations. Swap distance for angle, speed for omega, acceleration for alpha. The last three rows are new, and they're the rest of this lesson." },
        { k: 'q', q: 'A saw blade turning at $1800\\,\\text{rpm}$ is braked evenly to rest in $10\\,\\text{s}$. How many turns does it make while stopping?',
          qn: 'A saw blade turning at eighteen hundred revolutions per minute is braked evenly to rest in ten seconds. How many turns does it make while stopping?',
          o: ['$150$', '$300$', '$942$', '$9000$'], c: 0, a: '$150$ turns',
          w: ['$1800\\,\\text{rpm} = 30$ turns per second, and the average on the way to rest is $15$: $15\\times10 = 150$', '$300$ uses the starting rate the whole way', '$942$ is the angle in radians; $9000$ treats the $10\\,\\text{s}$ as minutes'],
          an: "A hundred and fifty. It starts at thirty turns a second, so it averages fifteen, for ten seconds. Three hundred forgets it's slowing. Nine hundred and forty two is in radians." },
      ] },

      { t: 'Torque, and what resists it', sub: 'From F = ma to torque = I alpha', s: [
        { k: 'draw', h: 'Torque: what turns a nut',
          n: "Pull on the end of a spanner. At right angles, you get everything your force can give. Now let the pull swing towards the handle. Same force, but its line of action passes closer to the nut. That shortest distance, d, is what counts. Torque is F times d, or r F sine theta.",
          items: [
            { t: 'art', x: 130, y: 270, paths: [{ d: 'M0 -13L380 -13L380 13L0 13Z', fill: 'rgba(240,244,232,.14)', col: 'ink', w: 2.4 }, { d: 'M-34 0L-17 -29L17 -29L34 0L17 29L-17 29Z', fill: '#1b3a31', col: 'ink', w: 3 }], at: 0 },
            T(320, 240, '$r$', { al: 'c', at: 0 }),
            A(510, 270, '510+135*cos(1.5708-0.55*(1-cos(0.7*t)))', '270-135*sin(1.5708-0.55*(1-cos(0.7*t)))', 'rose', { w: 4, at: 0.3 }),
            T(528, 312, '$F$', { col: 'rose', px: 24, at: 0.5 }),
            { t: 'art', x: 510, y: 270, rot: '-90+31.513*(1-cos(0.7*t))', paths: [{ d: 'M-400 0L0 0', col: 'rgba(246,165,138,.55)', w: 1.8 }], at: 0.3 },
            { t: 'art', x: 130, y: 270, s: '380*sin(1.5708-0.55*(1-cos(0.7*t)))', rot: '31.513*(1-cos(0.7*t))', paths: [{ d: 'M0 0L1 0', col: 'violet', w: 4 }], at: 0.3 },
            T(60, 130, '$d$: the shortest distance', { col: 'violet', px: 19, at: 4 }),
            T(60, 165, 'from the axis to the line of $\\vec F$', { col: 'violet', px: 19, at: 4 }),
            ...SP.items, { t: 'mover', x: `${SP.X(90)}-${(210 * 31.513 / 90).toFixed(3)}*(1-cos(0.7*t))`, y: `${SP.Y(0)}-${(190 / 1.15).toFixed(3)}*sin(1.5708-0.55*(1-cos(0.7*t)))`, r: 8, col: 'gold2', at: 0.3 },
            T(700, 150, 'torque $\\tau$', { col: 'rose', px: 18, al: 'c', at: 0.5 }), T(795, 428, 'angle $\\theta$ between $\\vec r$ and $\\vec F$', { col: 'dim', px: 17, al: 'c', at: 0.5 }),
            T(795, 488, '$\\tau = Fd = rF\\sin\\theta$', { col: 'gold', px: 23, al: 'c', at: 5 })] },
        { k: 'eq', h: 'Derivation: $\\tau = I\\alpha$',
          lines: ['F_t = m\\,a_t = m\\,r\\alpha \\quad\\text{(one particle)}', 'rF_t = mr^2\\,\\alpha', '\\tau = \\Big(\\sum mr^2\\Big)\\alpha', '\\tau = I\\alpha,\\qquad I = \\sum mr^2'], box: 3, at: [0, 1, 2, 4],
          note: 'Internal forces come in opposite pairs along one line, so their torques cancel.',
          n: "One particle, at distance r, needs a force m r alpha along its circle. To get torque, multiply by r: that makes m r squared. Now add up every particle. They share one alpha, so it comes outside. What's left in the bracket is the moment of inertia, I." },
        { k: 'draw', h: 'Same mass, same pull, different answer',
          n: "So here's a hoop and a disc, same mass, same radius, pulled by the same force at the rim. The disc spins up twice as fast. In the hoop, every gram sits at the full radius, so I is M R squared. In the disc, much of the mass is close in. Its I is only half as big.",
          items: [
            { t: 'art', x: 250, y: 310, rot: `9*${loop(7)}^2`, paths: [{ d: ringD(122), col: 'blue', w: 14 }, { d: 'M-115 0L115 0M0 -115L0 115', col: 'dim', w: 1.4 }, { d: dotD(0, -122, 9), fill: 'gold2' }], at: 0 },
            { t: 'art', x: 690, y: 310, rot: `18*${loop(7)}^2`, paths: [{ d: ringD(128), fill: F2, col: 'blue', w: 3 }, { d: 'M-128 0L128 0M0 -128L0 128', col: 'dim', w: 1.4 }, { d: dotD(0, -119, 9), fill: 'gold2' }], at: 0 },
            A(250, 180, 400, 180, 'rose', { w: 4, at: 0.4 }), A(690, 180, 840, 180, 'rose', { w: 4, at: 0.4 }), T(412, 180, '$F$', { col: 'rose', at: 0.4 }), T(852, 180, '$F$', { col: 'rose', at: 0.4 }),
            T(250, 466, 'hoop: $I = MR^2$', { col: 'blue', px: 23, al: 'c', at: 2 }), T(690, 466, 'disc: $I = \\tfrac12MR^2$', { col: 'blue', px: 23, al: 'c', at: 4 }),
            T(250, 505, '$\\alpha = FR/I$', { col: 'gold', px: 20, al: 'c', at: 2.5 }), T(690, 505, 'twice the $\\alpha$', { col: 'gold', px: 20, al: 'c', at: 4.5 })] },
      ] },

      { t: 'Move the axis, change the answer', sub: 'Parallel axes, and a rod that beats free fall', s: [
        { k: 'def', term: 'Moment of inertia $I$',
          text: '$I = \\sum mr^2 = \\int r^2\\,dm$, each $r$ measured at right angles from the axis. Unit: $\\text{kg m}^2$. Hoop $MR^2$, disc $\\tfrac12MR^2$, solid ball $\\tfrac25MR^2$, hollow ball $\\tfrac23MR^2$; rod about its centre $\\tfrac1{12}ML^2$.',
          n: 'Moment of inertia is the sum of mass times distance squared, measured at right angles from the axis. For a solid body, slice it and integrate. These five results are worth knowing by heart.' },
        { k: 'draw', h: 'One rod, two axes',
          n: "But about which axis? Spin a rod about its centre, and no bit of it is further out than half its length. Spin it about its end, and the far half sweeps huge circles. I goes up four times. There's a shortcut. Start from the axis through the centre of mass, move it sideways by d, and add M d squared. Here d is half of L.",
          items: [
            { t: 'circle', x: 230, y: 300, r: 85, col: 'dim', dash: [5, 6], w: 1.4, at: 1 }, { t: 'art', x: 230, y: 300, rot: '-50*t', paths: [{ d: 'M-85 -7L85 -7L85 7L-85 7Z', fill: F2, col: 'blue', w: 2.4 }, { d: dotD(0, 0, 6), fill: 'gold2' }], at: 1 },
            T(230, 418, '$I_{cm} = \\tfrac1{12}ML^2$', { col: 'blue', px: 23, al: 'c', at: 1.5 }),
            { t: 'circle', x: 720, y: 300, r: 170, col: 'dim', dash: [5, 6], w: 1.4, at: 2 }, { t: 'art', x: 720, y: 300, rot: '-50*t', paths: [{ d: 'M0 -7L170 -7L170 7L0 7Z', fill: F2, col: 'blue', w: 2.4 }, { d: dotD(0, 0, 6), fill: 'gold2' }, { d: dotD(85, 0, 5), fill: 'lime' }], at: 2 },
            T(720, 498, '$I_{end} = \\tfrac13ML^2$', { col: 'blue', px: 23, al: 'c', at: 3 }),
            T(440, 168, '$I = I_{cm} + Md^2$', { col: 'gold', px: 25, al: 'c', at: 5 }),
            T(230, 468, '$\\tfrac1{12}ML^2 + M\\big(\\tfrac L2\\big)^2 = \\tfrac13ML^2$', { col: 'gold2', px: 20, al: 'c', at: 6 })] },
        { k: 'q', q: 'A uniform disc of mass $M$ and radius $R$ turns about an axis at right angles to its face, through a point on its rim. Its moment of inertia is',
          qn: 'A uniform disc, mass M, radius R, turns about an axis at right angles to its face, through a point on its rim. What is its moment of inertia?',
          o: ['$\\tfrac12MR^2$', '$MR^2$', '$\\tfrac54MR^2$', '$\\tfrac32MR^2$'], c: 3, a: '$\\tfrac12MR^2 + MR^2 = \\tfrac32MR^2$',
          w: ['Centre to rim is $d = R$, so add $MR^2$ to $\\tfrac12MR^2$', '$\\tfrac12$ is for the centre; $MR^2$ adds the shift but forgets what was there', '$\\tfrac54$ is for a tangent lying in the face: a flat body has $I_x + I_y = I_z$, so a diameter gives $\\tfrac14MR^2$, then add $MR^2$'],
          an: "Three halves M R squared. A half for the centre, plus M R squared for the shift. Five quarters is a different axis: a tangent lying flat in the face. There you start from a diameter, a quarter, by the perpendicular axis theorem." },
        { k: 'calc', h: 'A rod that beats free fall', q: 'A uniform rod of mass $M$ and length $L$ is hinged at one end and held level, with a coin resting on its tip. It is let go. Find the acceleration of the tip at that instant. Does the coin stay on?',
          qn: 'A uniform rod is hinged at one end and held level, with a coin resting on its tip. Let go. What is the acceleration of the tip at that instant, and does the coin stay on?',
          fig: [
            L(590, 180, 590, 330, { col: 'dim', w: 5 }),
            { t: 'art', x: 595, y: 250, rot: `9.55*(${min(loop(3.4), 2)})^2*0.5`, paths: [{ d: 'M0 -7L290 -7L290 7L0 7Z', fill: F2, col: 'blue', w: 2.4 }, { d: dotD(0, 0, 7), fill: 'gold2' }] },
            { t: 'mover', x: 872, y: `233+16*(${min(loop(3.4), 2)})^2`, r: 9, col: 'gold' },
            T(872, 205, 'coin: $g$', { col: 'gold', al: 'c', px: 18 }),
            T(740, 380, 'tip: $\\tfrac32g$', { col: 'rose', al: 'c', px: 24, step: 2 })],
          steps: [
            { s: '$\\tau = Mg\\,\\dfrac L2$', why: 'the weight acts at the middle of the rod', n: 'The weight acts at the middle, so its torque about the hinge is M g times half L. The hinge force has none.' },
            { s: '$Mg\\,\\dfrac L2 = \\tfrac13ML^2\\,\\alpha \\;\\Rightarrow\\; \\alpha = \\dfrac{3g}{2L}$', why: '$I$ about the hinge, not the centre', n: 'Set that equal to I alpha, with I about the hinge: a third M L squared. The mass cancels, and alpha is three g over two L.' },
            { s: '$a_{tip} = L\\alpha = \\tfrac32g$', why: '$a_t = r\\alpha$ with $r = L$', n: "The tip is a distance L out, so it accelerates at three halves g. That's more than free fall! The rod drops away, and the coin is left behind in the air." }] },
      ] },

      { t: 'A pulley heavy enough to matter', sub: 'Two free-body diagrams and one link', s: [
        { k: 'draw', h: 'A bucket on a winch drum',
          n: "Until now your pulleys have been light. This drum isn't. A bucket hangs from a rope wound round it. Take the two bodies one at a time. On the bucket: m g down, and tension up. On the drum: only the tension has a torque, T times R. And the rope doesn't slip, so a equals R alpha.",
          items: [
            L(190, 115, 190, 200, { col: 'dim', w: 5, at: 0 }),
            { t: 'art', x: 190, y: 200, rot: `3.8197*(${DROP})^2`, paths: [{ d: ringD(75), fill: F2, col: 'blue', w: 3 }, { d: 'M-75 0L75 0M0 -75L0 75', col: 'dim', w: 1.6 }, { d: dotD(0, 0, 6), fill: 'gold2' }], at: 0 },
            { t: 'art', x: 265, y: 200, s: `90+5*(${DROP})^2`, paths: [{ d: 'M0 0L0 1', col: 'gold2', w: 3 }], at: 0 },
            { t: 'art', x: 265, y: `290+5*(${DROP})^2`, paths: [{ d: 'M-26 6L26 6L19 52L-19 52Z', fill: 'rgba(245,220,162,.25)', col: 'gold2', w: 2.4 }, { d: 'M-24 6Q0 -16 24 6', col: 'gold2', w: 2 }, { d: 'M0 30L0 104M-9 90L0 106L9 90', col: 'ink', w: 4, at: 4 }, { d: 'M0 -12L0 -66M-9 -52L0 -68L9 -52', col: 'rose', w: 4, at: 4.5 }], at: 0 },
            T(312, 285, '$T$', { col: 'rose', al: 'c', px: 22, at: 4.6 }), T(345, 412, '$mg$', { al: 'c', px: 22, at: 4 }),
            T(480, 190, 'bucket: $\\;mg - T = ma$', { px: 29, at: 4.8 }), T(480, 290, 'drum: $\\;TR = I\\alpha$', { px: 29, col: 'blue', at: 5.4 }), T(480, 390, 'rope: $\\;a = R\\alpha$', { px: 29, col: 'gold', at: 6.3 })] },
        { k: 'eq', h: 'The drum acts like extra mass',
          lines: ['T = \\frac{I\\alpha}{R} = \\frac{I}{R^2}\\,a', 'mg = ma + \\frac{I}{R^2}\\,a', 'a = \\frac{mg}{m + I/R^2}'], box: 2, at: [0, 0.5, 1.2],
          note: 'The effective mass trick: every pulley adds $I/R^2$ to the mass being moved.',
          n: "Put T from the drum into the bucket's equation. You get m g over m plus I over R squared. Look at the bottom line. The drum behaves like extra mass that has to be moved, but doesn't help to pull." },
        { k: 'calc', h: 'The winch, with numbers', q: 'A $3.0\\,\\text{kg}$ bucket hangs from a rope wound round a solid drum (a uniform cylinder) of mass $10\\,\\text{kg}$ and radius $0.25\\,\\text{m}$. It is released from rest. Find its acceleration and the tension. ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A three kilogram bucket hangs from a rope wound round a solid drum of mass ten kilograms. It is released from rest. Find its acceleration, and the tension in the rope.',
          fig: [
            { t: 'art', x: 720, y: 220, paths: [{ d: ringD(80), fill: F2, col: 'blue', w: 3 }, { d: dotD(0, 0, 6), fill: 'gold2' }] }, T(720, 262, '$10\\,\\text{kg}$', { al: 'c', col: 'blue' }),
            L(800, 220, 800, 350, { col: 'gold2', w: 3 }), { t: 'rect', x: 775, y: 350, w: 50, h: 46, col: 'gold2', fill: 'rgba(245,220,162,.2)' }, T(840, 374, '$3.0\\,\\text{kg}$', { col: 'gold2' }),
            T(600, 130, 'acts like $+5.0\\,\\text{kg}$', { col: 'gold', step: 0 })],
          steps: [
            { s: '$\\dfrac{I}{R^2} = \\dfrac{\\tfrac12MR^2}{R^2} = \\tfrac12M = 5.0\\,\\text{kg}$', why: 'solid cylinder: $I = \\tfrac12MR^2$', n: "The drum is a solid cylinder, so I over R squared is half its mass: five kilograms. The radius cancels." },
            { s: '$a = \\dfrac{(3.0)(9.81)}{3.0 + 5.0} = 3.68\\,\\text{m s}^{-2}$', why: 'driving force over effective mass', n: 'Three kilograms pulls, eight has to move. So a is three point six eight metres per second squared.' },
            { s: '$T = m(g - a) = 3.0(9.81 - 3.68) = 18.4\\,\\text{N}$', why: 'less than the weight, $29.4\\,\\text{N}$', n: "The tension is m times g minus a: eighteen point four newtons. It's less than the weight, or the bucket wouldn't speed up." }] },
        { k: 'tip', warn: true, h: 'One rope, two tensions', wrong: 'The rope is continuous, so the tension is the same on both sides of any pulley.',
          p: 'If the pulley has mass, the difference is what turns it: $(T_1 - T_2)R = I\\alpha$. The heavier side pulls harder. For two hanging masses, $a = \\dfrac{(m_1 - m_2)g}{m_1 + m_2 + I/R^2}$.', strikeAt: 1,
          n: 'Hang a mass on each side, and people write one tension for the whole rope. But equal tensions have no net torque, so a heavy pulley could never start turning. The heavier side pulls harder.' },
        { k: 'q', q: 'A block of mass $M$ on a smooth table is tied by a string, over a pulley, to a hanging block of mass $M$. The pulley is a uniform disc, also of mass $M$. The acceleration is',
          qn: 'A block on a smooth table is tied over a pulley to a hanging block. The pulley is a uniform disc, and all three have the same mass. What is the acceleration?',
          o: ['$\\tfrac12g$', '$\\tfrac25g$', '$\\tfrac13g$', '$\\tfrac23g$'], c: 1, a: '$a = \\dfrac{Mg}{M + M + \\tfrac12M} = \\tfrac25g$',
          fig: [L(590, 230, 800, 230, { col: 'ink', w: 3 }), { t: 'rect', x: 620, y: 176, w: 74, h: 52, col: 'gold2', fill: 'rgba(245,220,162,.2)' }, T(657, 202, '$M$', { al: 'c' }), { t: 'art', x: 826, y: 232, paths: [{ d: ringD(30), fill: F2, col: 'blue', w: 2.6 }] }, T(826, 232, '$M$', { al: 'c', px: 17 }), L(694, 202, 826, 202, { col: 'gold2', w: 2.4 }), L(856, 232, 856, 330, { col: 'gold2', w: 2.4 }), { t: 'rect', x: 826, y: 330, w: 60, h: 52, col: 'gold2', fill: 'rgba(245,220,162,.2)' }, T(856, 356, '$M$', { al: 'c' })],
          w: ['Only the hanging block drives: $Mg$', 'What has to move: two blocks, and $\\tfrac12M$ for the disc', '$\\tfrac12g$ ignores the pulley, $\\tfrac13g$ treats it as a hoop, $\\tfrac23g$ leaves out a block'],
          an: "Two fifths of g. One M pulls. Two and a half have to move: both blocks, and half an M for the disc. A half ignores the pulley. A third treats it as a hoop." },
      ] },

      { t: 'Spin you cannot get rid of', sub: 'Angular momentum', s: [
        { k: 'draw', h: 'Arms in, arms out',
          n: "Look down on a skater holding two weights. Arms in, she whirls. Arms out, she slows. Nobody is twisting her, and ice has almost no grip. Follow the dot on the graph. I falls, omega rises, and their product never changes. That's her angular momentum, L equals I omega.",
          items: [
            { t: 'circle', x: 270, y: 320, r: 162, col: 'dim', dash: [4, 7], w: 1.4, at: 0 },
            { t: 'art', x: 270, y: 320, s: rad, rot: `-57.2958*${turn}`, paths: [{ d: 'M-1 0L1 0', col: 'ink', w: 9 }], at: 0, dur: .4 },
            { t: 'circle', x: `270+${rad}*cos(${turn})`, y: `320-${rad}*sin(${turn})`, r: 17, col: 'blue', fill: 'blue', at: 0, dur: .4 }, { t: 'circle', x: `270-${rad}*cos(${turn})`, y: `320+${rad}*sin(${turn})`, r: 17, col: 'blue', fill: 'blue', at: 0, dur: .4 },
            { t: 'art', x: 270, y: 320, rot: `-57.2958*${turn}`, paths: [{ d: 'M-38 0A38 22 0 1 0 38 0A38 22 0 1 0 -38 0Z', fill: 'gold', col: 'gold' }, { d: dotD(0, 0, 18), fill: '#3a2a20' }, { d: 'M-5 -17L0 -25L5 -17Z', fill: '#e6bd98' }], at: 0, dur: .4 },
            ...SK.items, { t: 'mover', x: `590+${(300 / 1.15).toFixed(3)}*0.9/${om}`, y: `410-75*${om}`, r: 9, col: 'gold2', at: 0 },
            T(590, 140, '$\\omega$', { col: 'gold', al: 'c', px: 22, at: 0.3 }), T(918, 410, '$I$', { col: 'blue', px: 22, at: 0.3 }),
            T(660, 440, 'arms in', { col: 'dim', al: 'c', px: 17, at: 1 }), T(850, 440, 'arms out', { col: 'dim', al: 'c', px: 17, at: 2 }),
            T(835, 225, '$L = I\\omega$, fixed', { col: 'lime', px: 24, al: 'c', at: 5 })] },
        { k: 'eq', h: 'Why it is kept',
          lines: ['\\tau = \\frac{dL}{dt}', '\\tau = 0 \\;\\Rightarrow\\; I_1\\omega_1 = I_2\\omega_2', 'K = \\tfrac12I\\omega^2 = \\frac{L^2}{2I}'], box: 1, at: [0.3, 1, 3],
          note: 'The torque must come from outside. Muscles and friction inside the system cancel in pairs.',
          n: "Torque is the rate of change of L. So with no torque from outside, L can't change. Energy is another matter. It's L squared over two I: shrink I, and it goes up." },
        { k: 'q', q: 'A skater pulls in her arms and her moment of inertia falls to one third. Her rotational kinetic energy',
          qn: 'A skater pulls in her arms, and her moment of inertia falls to one third. What happens to her rotational kinetic energy?',
          o: ['stays the same', 'becomes 3 times as big', 'becomes 9 times as big', 'falls to one third'], c: 1, a: '3 times as big',
          w: ['$\\omega$ goes up 3 times, $\\omega^2$ goes up 9 times, $I$ falls 3 times: $9 \\div 3 = 3$', '9 forgets that $I$ fell; "the same" mixes up $L$ and $K$', 'Her muscles supply the energy, hauling the weights inwards'],
          an: "Three times as big. Omega squared is nine times bigger, but I is three times smaller. Nine forgets that. The extra energy comes from her muscles, hauling her arms inwards." },
        { k: 'draw', h: 'A disc dropped on a spinning disc',
          n: "Now the opposite case. A disc spins freely, and an identical one drops onto it. They rub, then turn as one. The rubbing is internal, so L is kept: twice the I, half the omega. But watch the kinetic energy. Half of it has gone, as heat.",
          items: [
            L(270, 470, 270, 520, { col: 'dim', w: 7, at: 0 }),
            { t: 'art', x: 270, y: 400, paths: [{ d: 'M-170 0A170 50 0 1 0 170 0A170 50 0 1 0 -170 0Z', fill: F2, col: 'blue', w: 2.6 }, { d: 'M-170 0L-170 18A170 50 0 0 0 170 18L170 0', col: 'blue', w: 2.6 }], at: 0 },
            ...[0, 2.0944, 4.1888].map(p => ({ t: 'circle', x: `270+135*cos(2.4*t+${p})`, y: `400-39*sin(2.4*t+${p})`, r: 6, fill: 'gold2', col: 'gold2', at: 0, dur: .3, until: 2 })),
            { t: 'art', x: 270, y: `170+205*(${min('t/2', 1)})^2`, paths: [{ d: 'M-170 0A170 50 0 1 0 170 0A170 50 0 1 0 -170 0Z', fill: '#4a4534', col: 'gold', w: 2.6 }, { d: 'M-170 0L-170 18A170 50 0 0 0 170 18L170 0', col: 'gold', w: 2.6 }], at: 1.6, dur: .5 },
            ...[0, 2.0944, 4.1888].map(p => ({ t: 'circle', x: `270+135*cos(1.2*t+${p})`, y: `375-39*sin(1.2*t+${p})`, r: 6, fill: 'gold2', col: 'gold2', at: 2, dur: .3 })),
            { t: 'chart', x: 600, y: 170, w: 290, h: 250, vals: [100, 100], to: [100, 50], toAt: 5, labels: ['L', 'K'], cols: ['lime', 'rose'], max: 115, unit: '%', px: 20, at: 3.4 },
            T(745, 480, 'kept $\\qquad\\quad$ half lost', { al: 'c', col: 'dim', px: 18, at: 5.5 }), T(510, 400, '$\\omega_0$', { col: 'gold', al: 'c', px: 24, at: 0.3, until: 2 }), T(510, 400, '$\\tfrac12\\omega_0$', { col: 'gold', al: 'c', px: 24, at: 3.7 })] },
      ] },

      { t: 'Rolling, and the race settled', sub: 'Sharing the energy', s: [
        { k: 'draw', h: 'A point on the tyre',
          n: "Roll a wheel without slipping and paint a dot on the rim. The dot leaves a row of arches. At the top, rolling and spinning add up: twice the speed of the centre. At the bottom they cancel exactly. For that instant the contact point is at rest. That's what not slipping means, and it gives v equals omega R.",
          items: [
            L(60, 440, 910, 440, { col: 'ink', w: 2.4, at: 0 }),
            { t: 'path', pts: Array.from({ length: 181 }, (_, i) => { const a = i / 180 * 9.6; return [120 + 70 * a - 70 * Math.sin(a), 370 + 70 * Math.cos(a)]; }), col: 'rgba(245,220,162,.6)', w: 2.2, dash: [6, 5], at: 1, dur: 6 },
            { t: 'art', x: `120+84*${loop(8)}`, y: 370, rot: `68.755*${loop(8)}`, paths: [{ d: ringD(70), fill: F1, col: 'blue', w: 4 }, { d: 'M-70 0L70 0M0 -70L0 70', col: 'dim', w: 1.5 }], at: 0, dur: .5 },
            { t: 'mover', x: `120+84*${loop(8)}-70*sin(1.2*${loop(8)})`, y: `370+70*cos(1.2*${loop(8)})`, r: 8, col: 'gold2', at: 0 },
            { t: 'art', x: `120+84*${loop(8)}`, y: 370, paths: [{ d: 'M0 -70L150 -70M134 -79L151 -70L134 -61', col: 'gold', w: 4, at: 2 }, { d: 'M0 0L75 0M59 -9L76 0L59 9', col: 'gold', w: 4, at: 2.3 }, { d: ringD(10).replace(/M-10 0/, 'M-10 70').replace(/10 0A/, '10 70A').replace(/-10 0Z/, '-10 70Z'), col: 'green', w: 4, at: 3 }], at: 0 },
            T(120, 150, 'top: $v + \\omega R = 2v$', { col: 'gold', px: 22, at: 2 }), T(120, 200, 'contact point: $v - \\omega R = 0$', { col: 'green', px: 22, at: 3.5 }), T(660, 175, '$v = \\omega R$', { col: 'gold2', px: 30, al: 'c', at: 5.5 })] },
        { k: 'eq', h: 'Where the height goes',
          lines: ['Mgh = \\tfrac12Mv^2 + \\tfrac12I\\omega^2', 'I = \\beta MR^2,\\quad \\omega = \\frac vR \\;\\Rightarrow\\; Mgh = \\tfrac12(1+\\beta)Mv^2', 'v^2 = \\frac{2gh}{1+\\beta},\\qquad a = \\frac{g\\sin\\theta}{1+\\beta}'], box: 2, at: [0.3, 2, 4],
          note: '$\\beta$: hoop or pipe $1$, disc $\\tfrac12$, hollow ball $\\tfrac23$, solid ball $\\tfrac25$.',
          n: "Now energy. The height you lose pays for two things: moving along, and spinning. Write I as beta M R squared, where beta is just the shape. Then M cancels. R cancels. Only one plus beta is left. That's why the heavy pipe was no faster." },
        { k: 'draw', h: 'The race, settled',
          n: "So run it again. The ball keeps its mass closest in. It spends two sevenths of its energy on spin, and accelerates at five sevenths of g sine theta. The disc spends a third. The pipe spends a half, so it gets only half the acceleration. The times go as the square root of one plus beta: the pipe takes one point two times as long as the ball.",
          items: [...slopes, ...race(0),
            T(112, 140, '$\\beta = 1$', { col: 'blue', al: 'r', px: 18, at: 0 }), T(112, 250, '$\\beta = \\tfrac12$', { col: 'blue', al: 'r', px: 18, at: 0 }), T(112, 360, '$\\beta = \\tfrac25$', { col: 'blue', al: 'r', px: 18, at: 0 }),
            T(850, 490, '$\\tfrac57g\\sin\\theta$', { col: 'green', px: 19, at: 2 }), T(850, 380, '$\\tfrac23g\\sin\\theta$', { col: 'gold2', px: 19, at: 3 }), T(850, 270, '$\\tfrac12g\\sin\\theta$', { col: 'rose', px: 19, at: 4 }),
            T(300, 480, '$t_{\\text{pipe}}/t_{\\text{ball}} = \\sqrt{2/1.4} = 1.20$', { al: 'c', col: 'gold', px: 21, at: 5 })] },
        { k: 'q', q: 'A solid ball rolls from rest without slipping down a ramp of height $1.4\\,\\text{m}$. Its speed at the bottom is ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A solid ball rolls from rest, without slipping, down a ramp one point four metres high. How fast is it going at the bottom?',
          o: ['$5.24\\,\\text{m s}^{-1}$', '$4.28\\,\\text{m s}^{-1}$', '$4.43\\,\\text{m s}^{-1}$', '$3.71\\,\\text{m s}^{-1}$'], c: 2, a: '$v = \\sqrt{\\dfrac{2gh}{1.4}} = 4.43\\,\\text{m s}^{-1}$',
          w: ['$2gh = 27.5$, shared out by $1 + \\tfrac25$, gives $v^2 = 19.6$', '$5.24$ is a block on ice: no energy spent on spin', '$4.28$ is a disc, $3.71$ is a pipe'],
          an: 'Four point four three metres per second. Two g h, over one point four, then the square root. Five point two four is a block sliding on ice, with nothing spent on spin. Four point two eight is a disc, and three point seven one a pipe.' },
        { k: 'tip', h: 'STPM: what to say about friction',
          p: '"Static friction acts up the slope and gives the torque that spins the ball. The contact point is at rest, so friction does no work and mechanical energy is conserved." Rolling needs $\\mu \\ge \\dfrac{\\beta}{1+\\beta}\\tan\\theta$.',
          n: "Exam tip. Friction acts up the slope, and its torque spins the ball. But the contact point is at rest, so friction does no work. Write that down: it's what lets you use energy at all." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'The skidding ball, and a lump of putty', s: [
        { k: 'draw', h: 'A bowling ball starts by skidding',
          n: "A bowling ball is thrown flat, with no spin at all. It skids. Friction pushes backwards, so the ball slows. But the same friction has a torque, so the spin builds up. The two lines close in on each other. When omega R catches v, the skidding stops, and so does the friction. From there it rolls on steadily. But at what speed?",
          items: [
            L(60, 235, 900, 235, { col: 'ink', w: 2.4, at: 0 }),
            { t: 'art', x: `90+62*${KX}`, y: 205, rot: `${(62 / 30 * 180 / PI).toFixed(3)}*${KR}`, paths: [{ d: ringD(30), fill: F2, col: 'blue', w: 2.6 }, { d: `${dotD(0, -17, 4)}${dotD(-8, -10, 4)}${dotD(7, -9, 4)}`, fill: 'gold2' }], at: 0, dur: .4 },
            ...BB.items, L(BB.X(TS), BB.Y(5), BB.X(TS), BB.Y(0), { col: 'dim', w: 1.6, dash: [5, 5], at: 5 }),
            { t: 'mover', x: `150+${(560 / 2.4).toFixed(3)}*${tau}`, y: `480-23.75*(7-${AC}*${m})`, r: 7, col: 'gold', at: 0 }, { t: 'mover', x: `150+${(560 / 2.4).toFixed(3)}*${tau}`, y: `480-23.75*${2.5 * AC}*${m}`, r: 7, col: 'rose', at: 0 },
            T(735, 480, 'time', { col: 'dim', px: 17, at: 0.2 }), T(215, 298, '$v$', { col: 'gold', px: 22, at: 2 }), T(292, 450, '$\\omega R$', { col: 'rose', px: 22, at: 3 }),
            T(740, 350, 'rolling: $v = \\omega R$', { col: 'green', px: 20, at: 5 }), T(272, 505, 'skidding', { col: 'dim', px: 17, al: 'c', at: 1 }), T(560, 505, 'rolling', { col: 'dim', px: 17, al: 'c', at: 6 })] },
        { k: 'calc', h: 'When does it roll?', q: 'A solid ball is launched along a level floor at $8.4\\,\\text{m s}^{-1}$ with no spin, $\\mu = 0.25$. Find the speed at which it starts to roll, and how far it skids. ($g = 9.81\\,\\text{m s}^{-2}$)',
          qn: 'A solid ball is launched along a floor at eight point four metres per second, with no spin. At what speed does it start to roll, and how far does it skid?',
          fig: [
            L(580, 330, 920, 330, { col: 'ink', w: 2.4 }), { t: 'art', x: 740, y: 270, paths: [{ d: ringD(60), fill: F2, col: 'blue', w: 2.6 }, { d: dotD(0, 0, 5), fill: 'gold2' }] },
            A(740, 270, 860, 270, 'gold'), T(872, 270, '$v$', { col: 'gold', px: 22 }), A(740, 332, 630, 332, 'rose', { w: 4 }), T(640, 356, '$f = \\mu Mg$', { col: 'rose', al: 'c' }),
            { t: 'angle', x: 740, y: 270, r: 80, a0: 2.3, a1: 1.1, col: 'violet', step: 1 }, T(740, 172, '$\\omega$', { col: 'violet', al: 'c', px: 22, step: 1 })],
          steps: [
            { s: '$v = v_0 - \\mu gt$', why: 'friction is the only horizontal force', n: 'Friction is the only horizontal force, so the ball slows at mu g.' },
            { s: '$\\mu MgR = \\tfrac25MR^2\\alpha \\;\\Rightarrow\\; \\omega R = \\tfrac52\\mu gt$', why: 'its torque about the centre', n: 'Its torque about the centre, mu M g R, equals two fifths M R squared alpha. So omega R grows at five halves mu g.' },
            { s: '$v_0 - \\mu gt = \\tfrac52\\mu gt \\;\\Rightarrow\\; \\mu gt = \\tfrac27v_0$', why: 'rolling begins when $v = \\omega R$', n: 'Rolling begins when they match. That makes mu g t two sevenths of the launch speed.' },
            { s: '$v = \\tfrac57v_0 = 6.0\\,\\text{m s}^{-1}$', why: 'no $\\mu$, no $R$, no $M$', n: 'So it rolls at five sevenths of it: six metres per second. Friction has dropped out. A slippery floor only makes it take longer.' },
            { s: '$s = \\dfrac{v_0^2 - v^2}{2\\mu g} = \\dfrac{70.6 - 36.0}{2(0.25)(9.81)} = 7.0\\,\\text{m}$', why: '$v^2 = u^2 + 2as$ while it skids', n: 'The skid comes from v squared equals u squared plus two a s: seven point zero metres.' }] },
        { k: 'tip', oly: true, h: 'The same answer in one line',
          p: 'Take $L$ about a point on the floor. Friction acts along the floor, through that point: no torque. So $Mv_0R = MvR + \\tfrac25MR^2\\,\\dfrac vR = \\tfrac75MvR$, and $v = \\tfrac57v_0$.',
          n: "Here's the Olympiad way. Take angular momentum about a point on the floor. Friction acts straight through that point, so it has no torque. M v nought R equals seven fifths M v R. Done. Choose the point that kills the force you don't know." },
        { k: 'xq', ctx: 'A turntable of moment of inertia $0.024\\,\\text{kg m}^2$ spins freely at $6.0\\,\\text{rad s}^{-1}$. A $0.30\\,\\text{kg}$ lump of putty is dropped gently onto it, $0.20\\,\\text{m}$ from the axis, and goes round with it.',
          ctxn: 'A turntable spins freely at six radians per second. A lump of putty is dropped gently onto it, and goes round with it. The numbers are on the board.',
          parts: [
            { q: 'State the principle of conservation of angular momentum.', m: 2, a: ['B1 the total angular momentum of a system is constant', 'B1 when no external torque acts on it'], an: 'Total angular momentum stays constant, if no external torque acts. Leave out the condition and you lose half the marks.' },
            { q: 'Find the new angular velocity.', m: 3, a: ['M1 putty: $I = mr^2 = 0.30(0.20)^2 = 0.012\\,\\text{kg m}^2$', 'M1 $0.024(6.0) = (0.024 + 0.012)\\,\\omega$', 'A1 $\\omega = 4.0\\,\\text{rad s}^{-1}$'], an: 'The putty is a point mass, so add m r squared: zero point zero one two. The total I goes up by half, so omega drops from six to four.' },
            { q: 'Find the kinetic energy lost, and say where it goes.', m: 3, a: ['M1 $\\tfrac12(0.024)(6.0)^2 - \\tfrac12(0.036)(4.0)^2$', 'A1 $0.432 - 0.288 = 0.144\\,\\text{J}$', 'B1 heat, from friction as the putty is dragged up to speed'], an: 'A half I omega squared, before and after. Zero point one four joules is lost, as heat, while friction drags the putty up to speed.' }] },
        { k: 'sum', h: 'Ask where the mass is', p: ['$I = \\sum mr^2$; move the axis off the centre of mass and add $Md^2$', '$\\tau = I\\alpha$: one equation per body, linked by $a = R\\alpha$', 'A heavy pulley adds $I/R^2$ to the moving mass, and has two tensions', 'No outside torque: $I\\omega$ is kept, kinetic energy usually is not', 'Rolling: $v = \\omega R$ and $a = \\dfrac{g\\sin\\theta}{1+\\beta}$', 'Skidding ball: take $L$ about the floor, $v = \\tfrac57v_0$'],
          n: "So, where is the mass? It sets how fast a torque spins you up, how much a pulley holds you back, how fast a skater whirls, and who wins down a slope. Try the race yourself, with a marble and a wedding ring." },
      ] },
    ],
  });
})();
