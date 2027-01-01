// Classical Mechanics, topic 2 — Turning, orbits and a new way to do mechanics. One lesson for the topic (format: beyond/FORMAT.md §7).
// Colours: bodies gold2, velocity and spin gold, forces and torques rose, angular momentum violet, distances and orbits blue, energy curves lime.
(function () {
  const PI = Math.PI;
  const T = (x, y, s, o) => Object.assign({ t: 'text', x, y, s }, o), A = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col }, o), L = (x1, y1, x2, y2, o) => Object.assign({ t: 'line', x1, y1, x2, y2 }, o);
  const O = (x, y, r, c, o) => Object.assign({ t: 'circle', x, y, r, col: c, fill: c }, o), P = (pts, o) => Object.assign({ t: 'path', pts }, o);
  const pos = a => `((abs(${a})+(${a}))/2)`, loop = n => `(t-${n}*floor(t/${n}))`, cap = (a, m) => `(${m}-${pos(m + '-' + a)})`;
  const ball = r => `M${-r} 0A${r} ${r} 0 1 0 ${r} 0A${r} ${r} 0 1 0 ${-r} 0Z`, N = 32;
  const span = (a, b, n, f) => Array.from({ length: n + 1 }, (_, i) => f(a + (b - a) * i / n));

  // a hoop turning about its upright diameter, seen from the front (short lines), with a bead at angle th from the bottom
  const hoop = (cx, cy, R, w, th, at) => [L(cx, cy - R - 28, cx, cy + R + 22, { col: 'dim', w: 1.8, dash: [6, 6], at }),
    ...Array.from({ length: N }, (_, i) => { const a = i / N * 2 * PI, b = (i + 1) / N * 2 * PI; return L(`${cx}+${(R * Math.sin(a)).toFixed(2)}*cos(${w}*t)`, cy + R * Math.cos(a), `${cx}+${(R * Math.sin(b)).toFixed(2)}*cos(${w}*t)`, cy + R * Math.cos(b), { col: 'blue', w: 3.6, at, dur: .3 }); }),
    O(`${cx}+${(R * Math.sin(th)).toFixed(2)}*cos(${w}*t)`, cy + R * Math.cos(th), 12, 'gold2', { at, dur: .3 })];
  const TH2 = Math.acos(9.81 / ((4 * PI) ** 2 * .1));   // 10 cm hoop at two turns a second: 51.6 degrees

  // the race: ball, disc, ring on three equal slopes; distance = (1/2) a t^2, stopping at the foot
  const u7 = loop(7.5), SL = Math.hypot(640, 64), TILT = Math.atan2(64, 640), lane = (y, b, paths) => { const s = cap(`(${(45.5 / (1 + b)).toFixed(3)}*(${u7})^2/2)`, SL.toFixed(1)), c = Math.cos(TILT), sn = Math.sin(TILT); return [L(70, y, 710, y + 64, { col: 'dim', w: 3, at: 1 }), { t: 'art', x: `${(70 + 24 * sn).toFixed(2)}+${c.toFixed(5)}*${s}`, y: `${(y - 24 * c).toFixed(2)}+${sn.toFixed(5)}*${s}`, rot: `57.29578*${s}/22`, paths, at: 1, dur: .3 }]; };

  // a heavy wheel on the end of an axle, going round its stand: L points outwards, so it goes anticlockwise seen from above
  const ph = '(-0.7*t)', GX = 250, GY = 290, cX = `(${GX}+150*cos(${ph}))`, cY = `(${GY}+45*sin(${ph}))`, wp = (r, psi) => [`${cX}-${r}*(${psi[0]})*sin(${ph})`, `${cY}+${(r * .3).toFixed(1)}*(${psi[0]})*cos(${ph})-${r}*(${psi[1]})`];
  const wheel = [...Array.from({ length: N }, (_, i) => { const q = j => [Math.cos(j / N * 2 * PI).toFixed(4), Math.sin(j / N * 2 * PI).toFixed(4)], a = wp(84, q(i)), b = wp(84, q(i + 1)); return L(a[0], a[1], b[0], b[1], { col: 'blue', w: 5, at: 2.3, dur: .3 }); }),
    ...[0, 1, 2].map(i => { const q = k => [`cos(${k}-5*t)`, `sin(${k}-5*t)`], k = (i * PI / 3).toFixed(4), a = wp(82, q(k)), b = wp(-82, q(k)); return L(a[0], a[1], b[0], b[1], { col: 'blue', w: 2, at: 2.3, dur: .3 }); })];

  // Kepler's motion with the right timing, as sums of waves in the mean anomaly M (half the long axis = 1, nearest point on the right)
  const kepler = (e, M, n) => {
    const K = 720, xs = [], ys = [], rs = [], b = Math.sqrt(1 - e * e); for (let i = 0; i < K; i++) { const m = i / K * 2 * PI; let E = m + e * Math.sin(m); for (let j = 0; j < 40; j++) E -= (E - e * Math.sin(E) - m) / (1 - e * Math.cos(E)); xs.push(Math.cos(E) - e); ys.push(b * Math.sin(E)); rs.push(1 - e * Math.cos(E)); }
    const c = (v, k, f) => v.reduce((s, q, i) => s + q * f(k * i / K * 2 * PI), 0) * (k ? 2 : 1) / K, sum = (v, f, nm, k0) => '(' + Array.from({ length: n + 1 - k0 }, (_, i) => `(${c(v, i + k0, f).toFixed(5)})*${nm}(${i + k0}*${M})`).join('+') + ')';
    return { x: sum(xs, Math.cos, 'cos', 0), y: sum(ys, Math.sin, 'sin', 1), r: sum(rs, Math.cos, 'cos', 0) };
  };
  // gravity with GM = m = L = 1 and E = -0.3: a = 5/3, e = 0.632
  const ec = Math.sqrt(1 - .6), ax = 5 / 3, K1 = kepler(ec, '(0.9*t)', 14), SX = 795, SY = 300, U = 84;
  const VX = v => 90 + v / 4.6 * 350, VY = v => 340 - v / .8 * 200, veff = r => .5 / r / r - 1 / r, rt = `(${ax.toFixed(5)}*${K1.r})`;
  const curve = (f, a, b, col, o) => P(span(a, b, 140, r => [VX(r), VY(f(r))]), { col, w: 3.4, dur: 1.4, ...o });
  // the transfer: 6700 km to 42 200 km, half an ellipse (150 px is the outer circle)
  const eH = 35500 / 48900, aH = 150 * 24450 / 42200, KH = kepler(eH, `(${PI.toFixed(5)}*${cap(loop(6.5) + '/5', 1)})`, 20), HX = 765, HY = 290;

  // Newton's kicks: in equal times A to B, then B to C, then C to D, each corner kicked towards S
  const S = [300, 480], KA = [170, 170], KB = [370, 170], kc = [570, 170], KC = [570 - 21, 170 + 93], kd = [549 + 179, 263 + 93], KD = [728 - 74.7, 356 + 65.1];
  const u4 = loop(4), leg = j => cap(pos(`1.1*${u4}-${j}`), 1), hop = i => `${KA[i]}+${(KB[i] - KA[i]).toFixed(1)}*${leg(0)}+(${(KC[i] - KB[i]).toFixed(1)})*${leg(1)}+(${(KD[i] - KC[i]).toFixed(1)})*${leg(2)}`;

  // the hoop's own energy curve: U = -cos(th) - (k/2) sin^2(th), k = (rate / critical rate)^2: slow for 15 s, then up past the critical rate
  const k = `(0.3+0.2*(1-cos(0.6*t))+1.8*(1-cos(${PI.toFixed(5)}*${cap(pos('t-15') + '/8', 1)}))/2)`, thk = `acos(1/(1+${pos(k + '-1')}))`, UX = v => 300 + v * 105, UY = v => 250 - v * 145, M = 36;
  const morph = Array.from({ length: M }, (_, i) => { const a = -2.1 + 4.2 * i / M, b = -2.1 + 4.2 * (i + 1) / M, y = v => `${(250 + 145 * Math.cos(v)).toFixed(2)}+${(72.5 * Math.sin(v) ** 2).toFixed(3)}*${k}`; return L(UX(a), y(a), UX(b), y(b), { col: 'lime', w: 4, at: 0, dur: .3 }); });

  // an orbit whose long axis creeps round
  const eR = .55, KR = kepler(eR, '(1.9*t)', 12), cr = `(${(1.9 / 12).toFixed(6)}*t)`, RX = 290, RY = 312, RS = 126, rose = (() => { const pts = []; for (let i = 0; i <= 2400; i++) { const tt = i / 2400 * 12 * 2 * PI / 1.9, m = 1.9 * tt; let E = m; for (let j = 0; j < 30; j++) E -= (E - eR * Math.sin(E) - m) / (1 - eR * Math.cos(E)); const x = Math.cos(E) - eR, y = Math.sqrt(1 - eR * eR) * Math.sin(E), d = 1.9 / 12 * tt; pts.push([RX + RS * (x * Math.cos(d) - y * Math.sin(d)), RY - RS * (x * Math.sin(d) + y * Math.cos(d))]); } return pts; })();

  const pend = '(0.62*cos(1.7*t))';

  BVL.add('cm-t2', {
    title: 'Turning, orbits and a new way to do mechanics',
    intro: 'Spin a hoop with a bead on it and, at one exact speed, the bead climbs the side and stays there. Explaining it takes angular momentum, a wheel that refuses to fall, planets on a line, and a way of doing mechanics with no forces at all.',
    chapters: [
      { t: 'The bead that climbs', sub: 'And nothing holds it up', s: [
        { k: 'draw', h: 'Spin the hoop',
          n: "Here's a wire hoop, ten centimetres in radius, with a bead that slides on it freely. Spin it about its upright diameter, once a second. The bead sits at the bottom. Try one and a half turns. Still at the bottom. Now two turns a second. The bead climbs the side to fifty two degrees, and stays there. Somewhere between, the bottom stopped being a place to rest. Where, and why?",
          items: [
            ...hoop(170, 280, 122, 1.57, 0, 0), ...hoop(480, 280, 122, 2.36, 0, 3), ...hoop(790, 280, 122, 3.14, TH2, 5),
            T(170, 440, '$1$ turn a second', { px: 20, al: 'c', at: 1 }), T(480, 440, '$1\\tfrac12$ turns a second', { px: 20, al: 'c', at: 3 }), T(790, 440, '$2$ turns a second', { px: 20, al: 'c', at: 5 }),
            T(170, 475, 'bottom', { px: 20, col: 'gold2', al: 'c', at: 2 }), T(480, 475, 'bottom', { px: 20, col: 'gold2', al: 'c', at: 4 }), T(790, 475, '$52^\\circ$ up the side', { px: 20, col: 'gold2', al: 'c', at: 6 })] },
        { k: 'pts', h: 'What you will be able to do', p: ['Use the second law for turning', 'Say why a spinning wheel does not fall', 'Squash an orbit onto a single line', 'Send a satellite to a higher orbit', 'Get equations of motion with no forces at all'],
          n: "With forces and arrows, that bead is a nuisance. By the end you'll do it in a few lines. First you'll need turning, and orbits." },
      ] },

      { t: 'Newton\'s law for turning', sub: 'Angular momentum', s: [
        { k: 'draw', h: 'You can turn without curving',
          n: "A puck slides past a point O in a straight line, with no force on it. Draw the line from O to the puck. That line is turning. So give its turning a size: the distance, times the sideways part of the momentum. Here that's m v times d, the closest distance, and it never changes. See it as area. In equal times the line sweeps equal triangles: same base, same height. Hold on to that picture.",
          items: [
            L(70, 170, 900, 170, { col: 'dim', w: 2, dash: [7, 7], at: 0 }), O(330, 470, 7, 'ink', { at: 0 }), T(310, 492, '$O$', { px: 22, al: 'r', at: 0 }),
            ...[[90, 210], [210, 330], [330, 450], [450, 570], [570, 690], [690, 810]].map(([a, b], i) => P([[330, 470], [a, 170], [b, 170]], { close: true, col: 'violet', fill: i % 2 ? 'rgba(201,180,255,.26)' : 'rgba(201,180,255,.12)', w: 1.4, at: 6 })),
            L(330, 470, `90+80*${loop(9)}`, 170, { col: 'blue', w: 3, at: 0, dur: .3 }), O(`90+80*${loop(9)}`, 170, 15, 'gold2', { at: 0, dur: .3 }), A(`90+80*${loop(9)}`, 138, `170+80*${loop(9)}`, 138, 'gold', { at: 0, dur: .3 }),
            L(330, 470, 330, 170, { col: 'rose', w: 2.4, dash: [6, 6], at: 4 }), T(342, 330, '$d$', { col: 'rose', px: 24, at: 4 }),
            T(600, 400, '$\\mathbf L = \\mathbf r\\times\\mathbf p$', { px: 27, col: 'violet', at: 3 }), T(600, 450, '$L = mvd$', { px: 25, col: 'violet', at: 4 })] },
        { k: 'eq', h: 'What changes it?', lines: ['\\dot{\\mathbf L} = \\dot{\\mathbf r}\\times\\mathbf p + \\mathbf r\\times\\dot{\\mathbf p}', '\\dot{\\mathbf r}\\times\\mathbf p = \\mathbf v\\times m\\mathbf v = 0', '\\frac{d\\mathbf L}{dt} = \\mathbf r\\times\\mathbf F = \\boldsymbol\\tau'], box: 2, at: [0, 1, 2],
          note: 'For many particles, inside forces along the joining lines cancel in pairs: only outside torques count.',
          n: "What changes it? Differentiate r cross p. The first piece is v crossed with itself, so it's zero. The second is r cross F, the torque. So torque does to angular momentum what force does to momentum. No torque, no change, in size or in direction." },
        { k: 'draw', h: 'Where the mass sits',
          n: "In a solid body every piece turns at the same omega, so L is I omega, where I adds up m r squared. Far out counts for more. Race three shapes down a hill. Some of the energy goes into spin, and the ring, with all its mass at the rim, pays the most. The ball wins, then the disc, then the ring. Mass and size cancel. Only the shape matters.",
          items: [
            ...lane(165, .4, [{ d: ball(22), fill: 'gold2' }, { d: 'M-22 0L22 0', col: '#3a4a30', w: 3 }]), ...lane(290, .5, [{ d: ball(22), fill: 'blue' }, { d: 'M-22 0L22 0', col: '#1d3a4a', w: 3 }]), ...lane(415, 1, [{ d: ball(19), col: 'rose', w: 7 }, { d: 'M-16 0L16 0', col: 'rose', w: 1.6 }]),
            T(735, 200, 'ball $\\;\\tfrac25MR^2$', { px: 20, col: 'gold2', at: 1.5 }), T(735, 325, 'disc $\\;\\tfrac12MR^2$', { px: 20, col: 'blue', at: 1.5 }), T(735, 450, 'ring $\\;MR^2$', { px: 20, col: 'rose', at: 1.5 }),
            T(735, 236, '$a = \\tfrac57g\\sin\\alpha$', { px: 20, at: 4 }), T(735, 361, '$a = \\tfrac23g\\sin\\alpha$', { px: 20, at: 4 }), T(735, 486, '$a = \\tfrac12g\\sin\\alpha$', { px: 20, at: 4 }),
            T(480, 128, '$L = I\\omega,\\quad I = \\sum mr^2$', { px: 24, col: 'violet', al: 'c', at: 0 })] },
        { k: 'q', q: 'A skater turns with arms out, $I = 4.0\\,\\text{kg m}^2$, then pulls them in: $I = 1.6\\,\\text{kg m}^2$. There is no torque. What happens to the kinetic energy?',
          qn: 'A skater pulls in their arms, and the moment of inertia drops from four to one point six. There is no outside torque. What happens to the kinetic energy?',
          o: ['it stays the same', 'it grows $2.5$ times', 'it grows $6.25$ times', 'it shrinks to $0.4$ of its value'], c: 1, a: '$T = \\dfrac{L^2}{2I}$: same $L$, so $\\times\\,\\dfrac{4.0}{1.6} = 2.5$',
          w: ['$L$ is fixed, so the spin rate grows $2.5$ times', '$6.25$ squares the rate but forgets that $I$ fell as well', 'The extra energy is work done by the arms, pulling inwards'],
          an: "It grows two and a half times. L can't change, and the energy is L squared over two I. Six point two five squares the spin but forgets that I went down. The extra isn't free: the arms do that work." },
      ] },

      { t: 'The wheel that refuses to fall', sub: 'A torque that turns you sideways', s: [
        { k: 'draw', h: 'It falls sideways',
          n: "Hang a wheel by one end of its axle, and let go. It drops. Now spin it fast first. It doesn't drop. It walks slowly round its stand. Look from above. The spin gives a big L, pointing along the axle. Gravity's torque points sideways, at right angles to L. So in each moment it adds a little sideways piece. That doesn't tip L down, and doesn't make it longer. It only turns it.",
          items: [
            L(GX, GY, GX, 500, { col: 'dim', w: 7, at: 0 }), L(GX - 50, 502, GX + 50, 502, { col: 'dim', w: 7, at: 0 }), { t: 'art', x: GX, y: GY, rot: '90-90*exp(-0.45*t)*cos(2.6*t)', paths: [{ d: 'M0 0L150 0', col: 'ink', w: 5 }, { d: 'M150 -84A20 84 0 1 1 149.9 -84ZM150 -84L150 84', col: 'blue', w: 4.5 }], at: 0.55, dur: .3, until: 2 },
            L(GX, GY, cX, cY, { col: 'ink', w: 5, at: 2.3, dur: .3 }), ...wheel, O(GX, GY, 7, 'ink', { at: 0 }),
            { t: 'art', x: cX, y: cY, paths: [{ d: 'M0 0L0 125M-10 107L0 125L10 107', col: 'rose', w: 4.5, at: 7 }], at: 2.3 }, T(60, 125, '$Mg$: its torque points sideways', { col: 'rose', px: 19, at: 7 }),
            T(705, 122, 'from above', { px: 19, col: 'dim', al: 'c', at: 5 }), { t: 'circle', x: 705, y: 320, r: 150, col: 'dim', w: 1.6, dash: [5, 7], at: 5 }, O(705, 320, 6, 'ink', { at: 5 }),
            { t: 'art', x: 705, y: 320, rot: '-0.7*t*57.29578', paths: [{ d: 'M0 0L148 0M128 -10L148 0L128 10', col: 'violet', w: 6, at: 6 }, { d: 'M150 0L150 -76M141 -60L150 -76L159 -60', col: 'rose', w: 5, at: 7 }], at: 2.3 },
            T(560, 505, '$\\mathbf L$: the spin', { col: 'violet', px: 21, at: 6 }), T(740, 505, '$d\\mathbf L = \\boldsymbol\\tau\\,dt$', { col: 'rose', px: 21, at: 8 })] },
        { k: 'calc', h: 'How fast does it go round?', q: 'A bicycle wheel, all its mass at the rim, has $R = 0.30\\,\\text{m}$ and spins $5$ times a second. Its axle rests on a stand $0.20\\,\\text{m}$ from the wheel. How long does it take to go once round the stand?',
          qn: 'A bicycle wheel, all its mass at the rim, spins five times a second. It hangs zero point two metres from the stand. How long does it take to go once round?',
          fig: [L(740, 300, 905, 300, { col: 'violet', w: 6 }), { t: 'angle', x: 740, y: 300, r: 90, a0: 0, a1: .42, col: 'gold', step: 2 }, T(842, 277, '$d\\phi$', { col: 'gold', px: 20, step: 2 }), { t: 'art', x: 740, y: 300, rot: -24, paths: [{ d: 'M0 0L180 0M160 -9L180 0L160 9', col: 'violet', w: 6 }], step: 2 }, A(907, 298, 906, 232, 'rose', { w: 5, step: 1 }), T(918, 262, '$\\tau\\,dt$', { col: 'rose', px: 19, step: 1 }), T(820, 330, '$L = I\\omega$', { col: 'violet', px: 21, al: 'c', step: 0 }), O(740, 300, 6, 'ink'), T(740, 420, 'seen from above', { px: 18, col: 'dim' })],
          steps: [
            { s: '$L = I\\omega = MR^2\\omega$', why: 'a ring: all the mass at distance $R$', n: 'All the mass is at the rim, so I is M R squared, and L is that times omega.' },
            { s: '$\\tau = Mgd$', why: 'the weight, a distance $d$ from the stand', n: 'Gravity pulls at a distance d from the stand, so the torque is M g d.' },
            { s: '$d\\phi = \\dfrac{\\tau\\,dt}{L} \\;\\Rightarrow\\; \\Omega = \\dfrac{\\tau}{L} = \\dfrac{gd}{R^2\\omega}$', why: 'a small turn = the side piece over the length', n: 'In a moment, L turns by the sideways piece divided by its length. So the rate is torque over L. The mass has gone.' },
            { s: '$\\Omega = \\dfrac{9.81(0.20)}{(0.30)^2(31.4)} = 0.694\\,\\text{rad s}^{-1}$', why: '$\\omega = 2\\pi(5) = 31.4$', n: 'Put the numbers in, with omega in radians a second. Zero point six nine four.' },
            { s: 'Once round: $\\dfrac{2\\pi}{0.694} = 9.1\\,\\text{s}$', why: 'spin it faster and it goes round more slowly', n: "Nine seconds to go round. And omega is on the bottom: as friction slows the spin, the wheel goes round faster. Watch a dying top." } ] },
      ] },

      { t: 'A planet on a line', sub: 'Orbits from two conserved numbers', s: [
        { k: 'draw', h: 'Kick it towards the Sun',
          n: "Back to the straight line. In one second a planet goes from A to B. With no Sun it would go the same distance on, to here: an equal triangle. Now let the Sun kick it at B, straight towards S. The kick moves the end point along a line parallel to S B. Same base, same height: the same area again. Kick again, and the path bends into an orbit. The area swept each second never changes. That's Kepler's second law, and it holds for any pull towards a fixed centre.",
          items: [
            O(S[0], S[1], 15, 'gold', { at: 0 }), T(S[0] - 24, S[1] + 8, '$S$', { px: 23, col: 'gold', al: 'r', at: 0 }),
            P([S, KA, KB], { close: true, col: 'blue', fill: 'rgba(140,200,255,.2)', w: 2, at: 1 }), T(KA[0] - 12, KA[1] - 18, '$A$', { px: 22, at: 1 }), T(KB[0] - 6, KB[1] - 24, '$B$', { px: 22, at: 1 }),
            P([S, KB, kc], { close: true, col: 'dim', w: 2, dash: [6, 6], at: 2 }), O(kc[0], kc[1], 6, 'dim', { at: 2 }), A(kc[0], kc[1], KC[0], KC[1], 'rose', { w: 4, at: 4 }), T(kc[0] + 8, 225, 'parallel to $SB$', { px: 18, col: 'rose', at: 4 }),
            P([S, KB, KC], { close: true, col: 'blue', fill: 'rgba(140,200,255,.32)', w: 2.6, at: 5 }), T(KC[0] + 12, KC[1] + 4, '$C$', { px: 22, at: 5 }),
            P([S, KC, KD], { close: true, col: 'blue', fill: 'rgba(140,200,255,.2)', w: 2.6, at: 6 }), T(KD[0] + 14, KD[1] + 2, '$D$', { px: 22, at: 6 }),
            P([KA, KB, KC, KD], { col: 'gold2', w: 4, at: 6.5 }), A(KB[0], KB[1], KB[0] - 21, KB[1] + 93, 'rose', { w: 6, at: 3 }), T(KB[0] - 24, KB[1] + 70, 'kick', { px: 18, col: 'rose', al: 'r', at: 3 }), O(hop(0), hop(1), 12, 'gold2', { at: 7, dur: .3 }), T(720, 470, '$\\dfrac{dA}{dt} = \\dfrac{L}{2m}$', { px: 25, col: 'violet', at: 8 })] },
        { k: 'draw', h: 'Two dimensions become one',
          n: "Now the trick. Velocity has a part in and out, and a part across. Since L is fixed, the across part depends only on r. So its energy can join the potential. That gives a wall near the centre, which pushes the planet out, and gravity, which pulls it in. Together they make a valley. So r behaves like a particle on a line. Draw the energy level, and watch the two pictures keep time.",
          items: [
            A(90, 490, 90, 118, 'axis', { w: 2, at: 0, hs: 10 }), A(90, 340, 462, 340, 'axis', { w: 2, at: 0, hs: 10 }), T(104, 110, 'energy', { px: 18, col: 'dim', at: 0 }), T(470, 340, '$r$', { px: 21, col: 'dim', at: 0 }),
            curve(r => .5 / r / r, .87, 4.5, 'rose', { dash: [7, 6], w: 2.4, at: 4 }), T(VX(1.15) + 6, 195, '$\\dfrac{L^2}{2mr^2}$', { px: 20, col: 'rose', at: 4 }), curve(r => -1 / r, 1.68, 4.5, 'blue', { dash: [7, 6], w: 2.4, at: 4.5 }), T(VX(2.75), 478, '$-GMm/r$', { px: 20, col: 'blue', at: 4.5 }),
            curve(veff, .385, 4.5, 'lime', { at: 5, w: 4 }), T(VX(3.3), 372, '$V_{\\text{eff}}$', { px: 22, col: 'lime', at: 5 }),
            L(90, VY(-.3), 440, VY(-.3), { col: 'violet', w: 2.4, at: 7 }), T(450, VY(-.3), '$E$', { px: 21, col: 'violet', at: 7 }),
            { t: 'art', x: `90+${(350 / 4.6).toFixed(4)}*${rt}`, y: VY(-.3), paths: [{ d: ball(10), fill: 'gold2', at: 7 }], at: 0 },
            P(span(0, 2 * PI, 120, q => [SX + U * ax * (Math.cos(q) - ec), SY - U * ax * Math.sqrt(1 - ec * ec) * Math.sin(q)]), { col: 'blue', w: 2, dash: [6, 6], at: 0 }), O(SX, SY, 14, 'gold', { at: 0 }),
            L(SX, SY, `${SX}+${(U * ax).toFixed(3)}*${K1.x}`, `${SY}-${(U * ax).toFixed(3)}*${K1.y}`, { col: 'blue', w: 2.6, at: 0, dur: .3 }), O(`${SX}+${(U * ax).toFixed(3)}*${K1.x}`, `${SY}-${(U * ax).toFixed(3)}*${K1.y}`, 10, 'gold2', { at: 0, dur: .3 }),
            T(560, 452, '$v^2 = \\dot r^2 + (r\\dot\\theta)^2$', { px: 21, at: 1 }), T(560, 496, '$r\\dot\\theta = L/(mr)$', { px: 20, col: 'violet', at: 2 })] },
        { k: 'q', q: 'Read it off that graph. A body has some angular momentum and total energy $E > 0$. What does it do?',
          qn: 'Read it off that graph. A body has some angular momentum, and an energy above zero. What does it do?',
          o: ['falls into the Sun', 'goes round an ellipse', 'comes in once, turns, and leaves for ever', 'goes round a circle'], c: 2, a: 'One turning point only: in, round, and away (a hyperbola)',
          w: ['Above zero the level line meets the curve once, on the inner wall', 'With any $L$ at all, the wall stops it falling in', 'An ellipse needs two turning points, so $E < 0$; a circle sits at the very bottom'],
          an: "It comes in once and leaves for ever. A level line above zero meets the curve only once, at the wall. It can't fall in, because the wall rises without limit. An ellipse needs two turning points, so an energy below zero." },
      ] },

      { t: 'The one formula for spaceflight', sub: 'Ellipses and transfers', s: [
        { k: 'eq', h: 'From energy to speed', lines: ['r = \\frac{p}{1+e\\cos\\theta}', 'E = -\\frac{GMm}{2a}, \\qquad T^2 = \\frac{4\\pi^2}{GM}a^3', 'v^2 = GM\\left(\\frac2r - \\frac1a\\right)'], box: 2, at: [0, 2, 4],
          note: '$a$ is half the long axis. On a circle $r = a$, and $v = \\sqrt{GM/r}$.',
          n: "Newton's law then gives the shape: a circle, an ellipse, a parabola or a hyperbola, with the Sun at a focus. I'll leave that proof to the notes. What you need is this: the energy depends only on a, half the long axis. So does the period. Put that energy back, and out comes the speed anywhere on the orbit." },
        { k: 'q', q: 'Halley\'s comet comes within $0.586\\,\\text{au}$ of the Sun and returns every $75.3$ years. How far out does it go? (In years and au, $T^2 = a^3$.)',
          qn: "Halley's comet comes closer to the Sun than Venus, and returns every seventy five point three years. How far out does it go?",
          o: ['$17.2\\,\\text{au}$', '$17.8\\,\\text{au}$', '$35.1\\,\\text{au}$', '$653\\,\\text{au}$'], c: 2, a: '$a = 75.3^{2/3} = 17.8$, so $r_{\\max} = 2a - 0.586 = 35.1\\,\\text{au}$',
          w: ['Nearest plus farthest is the whole long axis, $2a$', '$17.8$ is $a$ itself; $17.2$ takes the near distance off $a$, not $2a$', '$653$ uses $a = T^{3/2}$: the law upside down'],
          an: "Thirty five point one, out beyond Neptune. The period gives a, seventeen point eight. Nearest plus farthest is the whole long axis, two a. Seventeen point two takes the near distance off half the axis." },
        { k: 'calc', h: 'Two pushes to a higher orbit', q: 'A satellite circles at $r_1 = 6700\\,\\text{km}$ and must reach $r_2 = 42\\,200\\,\\text{km}$, along half an ellipse touching both circles. Find both pushes and the time. ($GM = 3.986\\times10^{14}\\,\\text{m}^3\\text{s}^{-2}$)',
          qn: 'A satellite must climb from the small circle to the big one, along half an ellipse that touches both. Find the two pushes, and the time.',
          fig: [O(HX, HY, 12, 'blue', { fill: 'blue' }), { t: 'circle', x: HX, y: HY, r: 150 * 6700 / 42200, col: 'dim', w: 2.2 }, { t: 'circle', x: HX, y: HY, r: 150, col: 'dim', w: 2.2 }, P(span(0, PI, 80, q => [HX + aH * (Math.cos(q) - eH), HY - aH * Math.sqrt(1 - eH * eH) * Math.sin(q)]), { col: 'gold', w: 3, dash: [7, 5] }), O(`${HX}+${aH.toFixed(3)}*${KH.x}`, `${HY}-${aH.toFixed(3)}*${KH.y}`, 8, 'gold2', { dur: .3 }), A(HX + 24, HY, HX + 24, HY - 62, 'rose', { w: 4, step: 2 }), T(HX + 34, HY - 62, '$+2.4$', { col: 'rose', px: 19, step: 2 }), A(HX - 150, HY, HX - 150, HY + 46, 'rose', { w: 4, step: 3 }), T(HX - 136, HY + 34, '$+1.5$', { col: 'rose', px: 19, step: 3 }), T(HX, 478, 'pushes in km/s', { col: 'dim', px: 18, al: 'c', step: 2 })],
          steps: [
            { s: '$2a = r_1 + r_2 \\;\\Rightarrow\\; a = 24\\,450\\,\\text{km}$', why: 'the long axis reaches from one circle to the other', n: 'The long axis runs from one circle to the other, so a is half their sum.' },
            { s: 'Before: $v = \\sqrt{\\dfrac{GM}{r_1}} = 7.71\\,\\text{km s}^{-1}$', why: 'on a circle', n: 'On the small circle it does seven point seven one kilometres a second.' },
            { s: '$v_1 = \\sqrt{GM\\left(\\dfrac2{r_1} - \\dfrac1a\\right)} = 10.13$: push $2.42$', why: 'the speed the ellipse needs at its low end', n: 'The ellipse needs ten point one three at that point. So the first push is two point four two.' },
            { s: '$v_2 = v_1\\dfrac{r_1}{r_2} = 1.61$, needs $3.07$: push $1.46$', why: '$L = mrv$ is the same at both ends', n: 'At the top, use L. It has slowed to one point six one, and the big circle needs three point zero seven. So push again: one point four six.' },
            { s: '$t = \\pi\\sqrt{\\dfrac{a^3}{GM}} = 1.90\\times10^4\\,\\text{s} = 5.3\\,\\text{h}$', why: 'half of one period', n: "Half a period is five point three hours. And notice: you pushed it forwards twice, and it ended up slower than it began. That's orbits for you." } ] },
      ] },

      { t: 'Mechanics with no forces', sub: 'Lagrange\'s way', s: [
        { k: 'draw', h: 'What do you actually need?',
          n: "A pendulum, done Newton's way, needs the weight, the tension, and two directions. But the tension never does any work. Lagrange asked: why write it at all? One number says where everything is: the angle. So write the two energies with that angle, kinetic T and potential V. Then take T minus V. That's the Lagrangian.",
          items: [
            L(150, 122, 430, 122, { col: 'dim', w: 6, at: 0 }), L(290, 122, `290+300*sin(${pend})`, `122+300*cos(${pend})`, { col: 'ink', w: 3.4, at: 0, dur: .3 }), O(`290+300*sin(${pend})`, `122+300*cos(${pend})`, 18, 'gold2', { at: 0, dur: .3 }),
            A(`290+300*sin(${pend})`, `122+300*cos(${pend})`, `290+300*sin(${pend})`, `208+300*cos(${pend})`, 'rose', { at: 0, until: 4, dur: .3, w: 4 }), A(`290+300*sin(${pend})`, `122+300*cos(${pend})`, `290+190*sin(${pend})`, `122+190*cos(${pend})`, 'rose', { at: 0, until: 3, dur: .3, w: 4 }),
            T(60, 300, 'tension', { col: 'rose', px: 19, at: 0, until: 3 }), T(60, 480, 'weight', { col: 'rose', px: 19, at: 0, until: 4 }),
            L(290, 122, 290, 300, { col: 'dim', w: 2, dash: [6, 6], at: 4 }), T(300, 245, '$\\theta$', { col: 'gold', px: 25, at: 4 }),
            L(560, 440, 900, 440, { col: 'dim', w: 2.4, at: 5 }), ...Array.from({ length: 15 }, (_, i) => [L(611 + 4 * i, 437, 611 + 4 * i, `436-190*(sin(1.7*t))^2`, { col: 'gold', w: 6, at: 5, dur: .5 }), L(771 + 4 * i, 437, 771 + 4 * i, `436-190*(cos(1.7*t))^2`, { col: 'blue', w: 6, at: 5, dur: .5 })]).flat(),
            T(640, 500, '$T$: motion', { col: 'gold', px: 20, al: 'c', at: 5 }), T(800, 500, '$V$: height', { col: 'blue', px: 20, al: 'c', at: 5 }), T(720, 165, '$\\mathcal L = T - V$', { px: 31, col: 'violet', al: 'c', at: 6 })] },
        { k: 'eq', h: 'Turn the handle', lines: ['\\frac{d}{dt}\\left(\\frac{\\partial\\mathcal L}{\\partial\\dot q}\\right) = \\frac{\\partial\\mathcal L}{\\partial q}', '\\mathcal L = \\tfrac12m\\ell^2\\dot\\theta^2 + mg\\ell\\cos\\theta', 'm\\ell^2\\ddot\\theta = -mg\\ell\\sin\\theta', '\\ddot\\theta = -\\frac g\\ell\\sin\\theta'], box: 0, at: [0, 2, 3, 4.5],
          note: 'While you differentiate, treat $q$ and $\\dot q$ as separate letters.',
          n: "Here's the one rule. Differentiate by the velocity, then by time, and set it equal to the derivative by the position. Try the pendulum. By theta dot, you get m l squared theta dot, and its rate of change goes on the left. By theta, you get minus m g l sine theta. Divide, and there's the pendulum. No tension, no arrows." },
        { k: 'tip', warn: true, h: 'Minus, not plus', wrong: '$\\mathcal L = T + V$, the total energy',
          p: '$\\mathcal L = T - V$. With a plus sign the pendulum would fall upwards: $\\ddot\\theta = +\\tfrac g\\ell\\sin\\theta$.', strikeAt: 1,
          n: "People write T plus V, because that's the energy. It's wrong. Put a plus there and your pendulum falls upwards, which is at least easy to spot." },
        { k: 'q', q: 'Masses $3m$ and $m$ hang from a light string over a light pulley. With $x$ the drop of the heavy one, $\\mathcal L = \\tfrac12(3m+m)\\dot x^2 + (3m-m)gx$. What is its acceleration?',
          qn: 'Masses three m and m hang over a light pulley. With x as the drop of the heavy one, the Lagrangian is on the board. What is the acceleration?',
          o: ['$\\tfrac g2$', '$\\tfrac{2g}3$', '$g$', '$2g$'], c: 0, a: '$4m\\ddot x = 2mg \\;\\Rightarrow\\; \\ddot x = \\tfrac g2$',
          w: ['$\\dfrac{\\partial\\mathcal L}{\\partial\\dot x} = 4m\\dot x$ and $\\dfrac{\\partial\\mathcal L}{\\partial x} = 2mg$', '$\\tfrac{2g}3$ moves only the heavy mass and forgets the light one', '$2g$ leaves the masses out; $g$ is free fall, with no string at all'],
          an: "Half g. By x dot you get four m x dot, and by x you get two m g. Two thirds of g comes from moving only the heavy mass. And the tension never appeared." },
      ] },

      { t: 'The bead, settled', sub: 'A few lines, as promised', s: [
        { k: 'calc', h: 'Where can the bead rest?', q: 'A bead slides without friction on a hoop of radius $R = 0.10\\,\\text{m}$, which turns at a steady rate $\\Omega$ about its upright diameter. Where can it rest, and what happens at $2$ turns a second?',
          qn: 'Our bead slides without friction, and the hoop turns at a steady rate, omega. Where can the bead rest, and what happens at two turns a second?',
          fig: [L(750, 110, 750, 480, { col: 'dim', w: 2, dash: [6, 6] }), { t: 'circle', x: 750, y: 300, r: 140, col: 'blue', w: 4 }, L(750, 300, 750 + 140 * Math.sin(TH2), 300 + 140 * Math.cos(TH2), { col: 'dim', w: 2.4 }), O(750 + 140 * Math.sin(TH2), 300 + 140 * Math.cos(TH2), 12, 'gold2'), { t: 'angle', x: 750, y: 300, r: 46, a0: -PI / 2, a1: -PI / 2 + TH2, col: 'gold' }, T(768, 366, '$\\theta$', { col: 'gold', px: 22 }), T(806, 318, '$R$', { px: 21, col: 'dim' }), L(750, 300 + 140 * Math.cos(TH2), 738 + 140 * Math.sin(TH2), 300 + 140 * Math.cos(TH2), { col: 'rose', w: 2, dash: [5, 5], step: 0 }), T(806, 406, '$R\\sin\\theta$', { px: 18, col: 'rose', al: 'c', step: 0 }), T(766, 122, '$\\Omega$', { col: 'gold', px: 23 })],
          steps: [
            { s: '$\\mathcal L = \\tfrac12mR^2(\\dot\\theta^2 + \\Omega^2\\sin^2\\theta) + mgR\\cos\\theta$', why: 'along the wire $R\\dot\\theta$; round the axis $\\Omega R\\sin\\theta$', n: 'The bead has two speeds: along the wire, and round the axis at a distance R sine theta. Square both, and take away the potential.' },
            { s: '$R\\ddot\\theta = \\sin\\theta\\,(\\Omega^2R\\cos\\theta - g)$', why: 'turn the handle, then divide by $mR$', n: 'Turn the handle. Theta double dot is sine theta, times a bracket.' },
            { s: 'Rest: $\\theta = 0,\\ \\pi$ or $\\cos\\theta = \\dfrac{g}{\\Omega^2R}$', why: 'the right side must be zero', n: 'At rest that must be zero. Top and bottom, always. Or the bracket is zero.' },
            { s: 'Needs $\\Omega > \\sqrt{\\dfrac gR} = 9.9\\,\\text{rad s}^{-1}$: $1.58$ turns a second', why: 'a cosine cannot be more than $1$', n: "But a cosine can't beat one. So the new place exists only above nine point nine radians a second. That's one point five eight turns. Remember, at one and a half it stayed put." },
            { s: '$\\Omega = 4\\pi$: $\\cos\\theta = \\dfrac{9.81}{158(0.10)} = 0.621$, $\\theta = 51.6^\\circ$', why: 'two turns a second', n: 'At two turns a second, the cosine is zero point six two one. Fifty two degrees.' } ] },
        { k: 'draw', h: 'Watch the valley split',
          n: "And here's why it leaves the bottom. Put the turning part in with the potential, exactly as we did for the planet, and draw the curve. Turn slowly, and there's one valley, at the bottom of the hoop. Turn faster, and the floor flattens. Past the critical rate it rises into a hill, with a valley on each side. The bead has to choose one. The problem treats left and right alike. The answer can't.",
          items: [
            A(60, 250, 560, 250, 'axis', { w: 2, at: 0, hs: 10 }), A(300, 490, 300, 118, 'axis', { w: 2, at: 0, hs: 10 }), T(314, 114, 'energy', { px: 18, col: 'dim', at: 0 }), T(572, 250, '$\\theta$', { px: 22, col: 'dim', at: 0 }), ...morph,
            O(`300+105*${thk}`, `250+145*cos(${thk})+72.5*${k}*(sin(${thk}))^2-13`, 12, 'gold2', { at: 0, dur: .3 }),
            { t: 'circle', x: 770, y: 250, r: 120, col: 'blue', w: 4, at: 0 }, L(770, 110, 770, 395, { col: 'dim', w: 1.8, dash: [6, 6], at: 0 }), O(`770+120*sin(${thk})`, `250+120*cos(${thk})`, 12, 'gold2', { at: 0, dur: .3 }),
            L(640, 450, 900, 450, { col: 'dim', w: 3, at: 0 }), L(640 + 145, 438, 640 + 145, 462, { col: 'rose', w: 4, at: 0 }), T(785, 490, '$\\Omega = \\sqrt{g/R}$', { px: 19, col: 'rose', al: 'c', at: 0 }), T(640, 490, 'slow', { px: 18, col: 'dim', al: 'c', at: 0 }), T(900, 490, 'fast', { px: 18, col: 'dim', al: 'c', at: 0 }), O(`640+145*sqrt(${k})`, 450, 10, 'gold', { at: 0, dur: .3 })] },
      ] },

      { t: 'What never changes', sub: 'Symmetry, a wandering orbit, and an exam', s: [
        { k: 'tbl', h: 'Why anything is conserved', rows: [['If it does not matter…', 'then this is fixed'], ['where you are', 'momentum'], ['which way you face', 'angular momentum'], ['when you do it', 'energy']], at: [0, 2, 3, 4],
          n: "If a coordinate isn't in the Lagrangian, only its velocity, then the right side of the rule is zero, and something is conserved. Emmy Noether made that a theorem. If it doesn't matter where you are, momentum is fixed. If it doesn't matter which way you face, angular momentum is. And if it doesn't matter when, energy is." },
        { k: 'q', q: 'A ball on a string can swing in any direction under gravity, with no air. What is conserved?',
          qn: 'A ball on a string can swing in any direction, under gravity, with no air. What is conserved?',
          o: ['all of its angular momentum, and its energy', 'its angular momentum about the vertical, and its energy', 'its momentum and its energy', 'only its energy'], c: 1, a: '$L$ about the vertical axis, and $E$',
          w: ['Turn the whole setup about the vertical and nothing changes: that part of $\\mathbf L$ is fixed', 'Tip it over and gravity points a new way, so the rest of $\\mathbf L$ changes', 'The string and gravity push on it, so momentum is not conserved'],
          an: "Its energy, and its angular momentum about the vertical. Turn the whole thing about the vertical and nothing changes. Tip it over, and gravity points somewhere new, so the rest of L isn't safe." },
        { k: 'draw', h: 'An orbit that will not close',
          n: "Here's how delicate orbits are. Change the force law a little, and the ellipse stops closing: its long axis creeps round, and the path draws a flower. For orbits to close every time, only two laws will do: the inverse square, and a spring. Mercury's orbit does creep. The other planets explain most of it, but forty three seconds of arc a century were left over, until Einstein changed the law of gravity.",
          items: [
            P(rose, { col: 'rgba(140,200,255,.45)', w: 1.6, at: 1, dur: 9 }), O(RX, RY, 13, 'gold', { at: 0 }),
            { t: 'art', x: RX, y: RY, rot: `-${cr}*57.29578`, paths: [{ d: `M${-RS * (1 + eR)} 0L${RS * (1 - eR)} 0`, col: 'rose', w: 2, at: 1.3 }], at: 1 }, O(`${RX}+${RS}*(${KR.x}*cos(${cr})-${KR.y}*sin(${cr}))`, `${RY}-${RS}*(${KR.x}*sin(${cr})+${KR.y}*cos(${cr}))`, 9, 'gold2', { at: 1, dur: .3 }),
            T(570, 170, 'always closes:', { px: 20, col: 'dim', at: 2 }), T(570, 218, '$F\\propto\\dfrac1{r^2}\\quad$ or $\\quad F\\propto r$', { px: 24, at: 2 }), T(570, 265, "Bertrand's theorem", { px: 18, col: 'dim', at: 2 }), T(570, 350, 'Mercury, left over:', { px: 20, col: 'dim', at: 4 }), T(570, 394, '$43\'\'$ a century', { px: 26, col: 'rose', at: 4 })] },
        { k: 'tip', more: true, h: 'Where the rule comes from',
          p: 'Between two fixed moments, nature takes a path for which the action $S = \\int\\mathcal L\\,dt$ does not change to first order when you bend the path a little. Bend $q$ to $q + \\eta$, integrate by parts, and the condition is exactly Lagrange\'s equation.',
          n: "Where does Lagrange's rule come from? Add up T minus V along a whole path. That total is called the action. Bend the real path slightly, and the action hardly changes at all. Demand that for every small bend, and the rule drops out." },
        { k: 'tip', h: 'Most lost marks are in $T$', p: 'State your coordinates. Write $x$ and $y$ in terms of them, differentiate, then square: $T$ comes from real velocities. Say why something is conserved: "$\\theta$ does not appear in $\\mathcal L$".',
          n: 'For the exam, say what your coordinates are. Then get T from real velocities: write x and y, differentiate, and square. That is where the marks go missing.' },
        { k: 'xq', ctx: 'A puck ($m_1 = 0.20\\,\\text{kg}$) on a smooth table is tied through a hole to a hanging mass ($m_2 = 0.50\\,\\text{kg}$). It is at $(r, \\theta)$ from the hole. $g = 9.81\\,\\text{m s}^{-2}$.',
          ctxn: 'A puck on a smooth table is tied to a string. The string goes through a hole to a hanging mass. The puck circles the hole, at a distance r.',
          fig: [P([[600, 366], [880, 366], [930, 444], [650, 444]], { close: true, col: 'dim', w: 3 }), L(765, 404, 765, 444, { col: 'gold2', w: 2, dash: [4, 5] }), L(765, 444, 765, 474, { col: 'gold2', w: 2.4 }), L(765, 404, '765+84*cos(1.3*t)', '404-25*sin(1.3*t)', { col: 'gold2', w: 2.4, dur: .3 }), O('765+84*cos(1.3*t)', '404-25*sin(1.3*t)', 10, 'rose', { dur: .3 }), O(765, 404, 5, 'ink'), { t: 'rect', x: 745, y: 474, w: 40, h: 34, col: 'blue', fill: 'rgba(140,200,255,.4)' }, T(798, 492, '$m_2$', { px: 20, col: 'blue' }), T(632, 388, '$m_1$', { px: 20, col: 'rose' })].map(i => Object.assign(i, { at: 0 })),
          parts: [
            { q: 'Write $\\mathcal L$ in terms of $r$ and $\\theta$.', qn: 'Write the Lagrangian in terms of r and theta.', m: 3,
              a: ['M1 Puck: $\\tfrac12m_1(\\dot r^2 + r^2\\dot\\theta^2)$', 'B1 Hanging mass: $\\tfrac12m_2\\dot r^2$, $V = m_2gr$', 'A1 $\\mathcal L = \\tfrac12(m_1+m_2)\\dot r^2 + \\tfrac12m_1r^2\\dot\\theta^2 - m_2gr$'],
              an: 'The puck moves in and out, and across. The hanging mass moves only as r changes, and it rises as r grows. So V is plus m two g r.' },
            { q: 'Find both equations of motion.', m: 3,
              a: ['A1 $m_1r^2\\dot\\theta = L$, constant ($\\theta$ is absent)', 'M1 Lagrange for $r$', 'A1 $(m_1+m_2)\\ddot r = m_1r\\dot\\theta^2 - m_2g$'],
              an: 'Theta is missing, so the angular momentum is constant. For r, you get m one plus m two, times r double dot, equals m one r theta dot squared, minus m two g.' },
            { q: 'Find the speed for a circle of radius $0.30\\,\\text{m}$.', qn: 'Find the speed for a circle of radius zero point three metres.', m: 2,
              a: ['M1 $\\ddot r = 0$: $\\dfrac{m_1v^2}{r} = m_2g$', 'A1 $v = \\sqrt{\\dfrac{0.50(9.81)(0.30)}{0.20}} = 2.7\\,\\text{m s}^{-1}$'],
              an: 'On a circle r does not change, so the two terms balance. Two point seven metres a second.' },
            { q: 'Nudge it. Find $\\omega$ for small wobbles.', qn: 'It is nudged. Find the angular frequency of the small oscillations in r.', m: 3,
              a: ['M1 Put $\\dot\\theta = \\dfrac{L}{m_1r^2}$: $(m_1+m_2)\\ddot r = \\dfrac{L^2}{m_1r^3} - m_2g$', 'M1 Slope at the circle: $-\\dfrac{3L^2}{m_1r^4} = -\\dfrac{3m_2g}{r}$', 'A1 $\\omega = \\sqrt{\\dfrac{3m_2g}{(m_1+m_2)r}} = 8.4\\,\\text{rad s}^{-1}$'],
              w: 'Use $L$ before differentiating: $\\dot\\theta$ changes when $r$ does.',
              an: 'Swap theta dot for L first, because theta dot changes when r does. Then the slope at the balance point gives the stiffness: three m two g over r. Eight point four radians a second.' } ] },
        { k: 'sum', p: ['$\\dot{\\mathbf L} = \\boldsymbol\\tau$: no torque, no change', 'A torque across $\\mathbf L$ turns it: $\\Omega = \\tau/L$', 'Central force: equal areas, and $r$ lives in $V_{\\text{eff}}$', '$v^2 = GM\\left(\\dfrac2r - \\dfrac1a\\right)$', '$\\mathcal L = T - V$, then turn the handle', 'A missing coordinate means something is conserved'],
          n: "So, torque changes angular momentum, and sideways torque only turns it. Fix L, and an orbit becomes a particle in a valley. And when arrows get in the way, pick good coordinates, write T minus V, and turn the handle. That's what got the bead up the side of the hoop, with a hill growing under it." },
      ] },
    ],
  });
})();
