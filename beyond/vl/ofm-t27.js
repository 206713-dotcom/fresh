// OFM Physics topic 27 · The physics problem-solving toolkit (one lesson for the whole topic)
// Colours: the thing asked for gold, lengths and sizes blue, forces rose, what is checked and passes green, small quantities violet.
(function () {
  'use strict';
  const PI = Math.PI, R0 = PI / 180;
  const mod = (e, P) => `((${e})-${P}*floor((${e})/${P}))`;
  const T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 19 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const A = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at, w: 2.8 }, o);
  const C = (x, y, r, fill, at, o) => Object.assign({ t: 'circle', x, y, r, fill, col: fill, w: 1.4, at }, o);
  // 0 → 1 while e goes from a to a + 1
  const step = (e, a) => `((abs(${e}-${a})-abs(${e}-${a + 1})+1)/2)`;
  const SUN = (x, y, r, at) => [C(x, y, r + 9, 'rgba(232,189,98,.25)', at), C(x, y, r, 'gold', at)];
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

  // a straight fall from rest: distance left = R (1 − u²)^(2/3), u the fraction of the fall time (within 2% of the exact motion)
  const fall = u => `(1-(${u})^2)^(2/3)`;
  // ellipses that keep their far end at r and bring their near end in to q r
  const SX = 330, SY = 320, RR = 190, ell = q => { const a = (1 + q) * RR / 2, b = RR * Math.sqrt(q), cx = SX + RR - a; return Array.from({ length: 81 }, (_, i) => [cx + a * Math.cos(i / 40 * PI), SY - b * Math.sin(i / 40 * PI)]); };
  const TQ = 12, TF = TQ / Math.pow(2, 1.5);

  // water round a ball: lines on which y²(1 − a³/r³) keeps one value
  const stream = k => { const a = 62, out = []; for (let x = -230; x <= 230; x += 5) { let lo = Math.sqrt(Math.max(0, a * a - x * x)), hi = 400; for (let i = 0; i < 50; i++) { const y = (lo + hi) / 2, r = Math.hypot(x, y); if (y * y * (1 - a * a * a / (r * r * r)) < k * k) lo = y; else hi = y; } out.push([300 + x, lo]); } return out; };
  const FL = [22, 58, 98, 140].flatMap(k => [1, -1].map(s => stream(k).map(p => [p[0], 300 + s * p[1]])));

  // a beast standing on two legs, drawn from its feet
  const BEAST = [{ d: 'M-46 -44 L-46 -86 Q-46 -98 -34 -98 L30 -98 Q40 -98 44 -108 L62 -108 L62 -86 L46 -80 L46 -44 Z', fill: '#7d8f86', col: 'dim', w: 2 }, { d: 'M50 -99 a3 3 0 1 0 6 0 a3 3 0 1 0 -6 0 Z', fill: '#16241e', col: '#16241e', w: 1 }, { d: 'M-46 -84 Q-60 -78 -58 -58', col: 'dim', w: 3 }, { d: 'M-40 -44 L-40 0 L-28 0 L-28 -44 Z M28 -44 L28 0 L40 0 L40 -44 Z', fill: '#b9c8c0', col: 'dim', w: 2 }];

  // the smooth dome of the worked example
  const DX = 740, DY = 430, DR = 150, TL = Math.acos(2 / 3), ON = a => [DX + DR * Math.sin(a), DY - DR * Math.cos(a)], DOME = Array.from({ length: 41 }, (_, i) => ON((-90 + i * 4.5) * R0)), P = ON(TL);
  const TH = `(0.841*${step(`(${mod('t', 5)}/3)`, 0)}^2)`;

  // field lines that come home to the minus charge of the dipole from far away (the kit draws only those that leave the plus)
  const HOME = [-45, -15, 15, 45].flatMap(a => { let x = 785 + 17 * Math.cos(a * R0), y = 310 - 17 * Math.sin(a * R0); const pts = [[x, y]]; for (let i = 0; i < 400; i++) { const f = [[715, 1], [785, -1]].reduce((v, q) => { const dx = x - q[0], dy = y - 310, r = Math.hypot(dx, dy); return [v[0] + q[1] * dx / r ** 3, v[1] + q[1] * dy / r ** 3]; }, [0, 0]), m = Math.hypot(f[0], f[1]); x -= 3 * f[0] / m; y -= 3 * f[1] / m; if (x < 580 || x > 920 || y < 130 || y > 440) break; pts.push([x, y]); } pts.reverse(); const k = Math.floor(pts.length * .55); return [{ t: 'path', pts, col: 'lime', w: 1.8 }, { t: 'arrow', x1: pts[k][0], y1: pts[k][1], x2: pts[k + 2][0], y2: pts[k + 2][1], col: 'lime', w: 1.8, hs: 10 }]; });

  // the breath that spreads over the whole world
  const RB = rng(91), AIR = Array.from({ length: 70 }, () => { const a = RB() * 2 * PI, r = 150 + RB() * 26; return [290 + r * Math.cos(a), 320 - r * Math.sin(a)]; });

  BVL.add('ofm-t27', {
    title: 'The physics problem-solving toolkit',
    intro: 'If the Earth stopped dead, how long would it take to fall into the Sun? You can answer that without an integral. Five questions to ask of any problem you have never seen: dimensions, scaling, extreme cases, symmetry, and what is small.',
    chapters: [
      { t: 'Stop the Earth', sub: 'A question with no formula for it', s: [
        { k: 'draw', h: 'How many days have we got?',
          n: "The Earth goes round the Sun. Now stop it dead. It falls, slowly at first, then faster and faster. How many days until it arrives? You can't use constant acceleration, because the pull grows all the way in. And the honest integral is nasty. Yet there's an answer in two lines.",
          items: [
            ...SUN(SX, SY, 30, 0), { t: 'circle', x: SX, y: SY, r: RR, col: 'rgba(140,200,255,.45)', dash: [6, 7], w: 1.8, at: 0 },
            { t: 'mover', x: `${SX}+${RR}*cos(0.9*t)`, y: `${SY}-${RR}*sin(0.9*t)`, r: 11, col: 'blue', at: 0, until: 1 }, C(SX + RR, SY, 11, 'blue', 1, { until: 2, dur: .2 }), T(SX + RR + 24, SY - 26, 'stopped', 'blue', 1, { until: 3 }),
            { t: 'mover', x: `${SX}+${RR}*${fall(step(`(${mod('t', 7)}/5.5)`, 0))}`, y: SY, r: 11, col: 'blue', trail: .6, at: 2 }, dash(SX + 34, SY, SX + RR, SY, 'dim', 2),
            T(600, 180, 'constant acceleration?', 'dim', 4), T(600, 210, 'no: the pull keeps growing', 'rose', 4), T(600, 290, 'integrate?', 'dim', 5), T(600, 320, 'possible, and horrible', 'rose', 5), T(600, 410, 'how many days?', 'gold', 3, { px: 26 }) ] },
        { k: 'pts', h: 'Five questions for a problem you have never met', p: ['What can the answer depend on?', 'What if everything were bigger?', 'What must happen at the extremes?', 'What stays the same?', 'What is small?'], at: [1, 1.5, 2, 2.5, 3],
          n: "Hard problems don't tell you which law to use. So ask these five questions. The first two will drop the Earth into the Sun. The next two catch wrong answers. The last one makes impossible sums easy." },
      ] },

      { t: 'What can it depend on?', sub: 'Dimensions, and how many groups are left', s: [
        { k: 'draw', h: 'Water dragging on a ball',
          n: "You know that units must match. Here's how far that goes. What's the drag on a ball in moving water? It can depend on speed, radius, density and viscosity. With the force, that's five quantities. They're built from three things: mass, length and time. Five minus three is two. So whatever the law is, it links just two pure numbers.",
          items: [
            ...FL.map(p => ({ t: 'path', pts: p, col: 'rgba(140,200,255,.35)', w: 1.6, at: 2, dur: .8 })), ...FL.map(p => ({ t: 'flow', pts: p, n: 5, speed: 60, r: 3, col: 'blue', at: 2 })),
            C(300, 300, 62, '#7b6a4d', 2, { col: 'gold2', w: 2.4 }), A(300, 300, 440, 300, 'rose', 2.4, { w: 4 }), T(450, 300, '$F$', 'rose', 2.4, { px: 24 }), A(300, 300, 262, 256, 'ink', 3, { w: 2 }), T(262, 282, '$R$', 'ink', 3, { al: 'r' }), A(90, 490, 180, 490, 'blue', 3, { w: 3 }), T(192, 490, '$v$, density $\\rho$, viscosity $\\eta$', 'blue', 3),
            T(590, 160, '5 quantities: $F, v, R, \\rho, \\eta$', 'ink', 4), T(590, 200, '3 dimensions: M, L, T', 'ink', 5), L(590, 226, 880, 226, 'dim', 6), T(590, 254, '$5 - 3 = 2$ pure numbers', 'gold', 6, { px: 22 }), T(590, 330, '$\\dfrac{F}{\\rho v^2R^2}$', 'rose', 7, { px: 24 }), T(725, 330, 'and', 'dim', 7), T(785, 330, '$\\dfrac{\\rho vR}{\\eta}$', 'violet', 7, { px: 24 }), T(590, 430, '$F = \\rho v^2R^2\\;\\varphi\\!\\left(\\dfrac{\\rho vR}{\\eta}\\right)$', 'gold', 7.6, { px: 24 }) ] },
        { k: 'draw', h: 'Now push it to the extremes',
          n: "The unknown function depends on one number, Reynolds number. So push it. Honey, very slow: the liquid's inertia can't matter, so density must cancel. That forces the drag to go as eta v R. That's Stokes' law. Now fast: stickiness can't matter, so the curve goes flat, and drag goes as v squared. Two laws, and we solved nothing.",
          items: [
            { t: 'graph', x: 130, y: 120, w: 440, h: 350, xr: [0, 7], yr: [0, 5], fns: [{ f: 'ln(18.85*10^(2-x)+0.6)/2.302585+1', col: 'gold', w: 3.4 }], trace: { x: '3.5-3.3*cos(0.5*t)' }, at: 0, dur: 2 },
            T(150, 136, '$\\varphi = \\dfrac{F}{\\rho v^2R^2}$', 'rose', .4), T(570, 505, 'Reynolds number $\\dfrac{\\rho vR}{\\eta}$ ', 'violet', .4, { al: 'r', px: 18 }), T(330, 226, 'a sketch, log scales', 'dim', .4, { px: 17, al: 'l' }),
            T(620, 170, 'slow and sticky', 'blue', 2, { px: 22 }), T(620, 208, '$\\rho$ must cancel: $\\varphi \\propto 1/\\text{Re}$', 'ink', 2.6), T(620, 250, '$F \\propto \\eta vR$', 'gold', 3, { px: 24 }), T(620, 290, '(Stokes: the number is $6\\pi$)', 'dim', 4, { px: 17 }),
            T(620, 350, 'fast', 'blue', 5, { px: 22 }), T(620, 390, '$\\eta$ must cancel: $\\varphi$ constant', 'ink', 5.4), T(620, 432, '$F \\propto \\rho v^2R^2$', 'gold', 5.8, { px: 24 }) ] },
        { k: 'q', q: 'Gravity ($G$), quantum physics ($\\hbar$) and relativity ($c$) together pick out one length. It is',
          qn: 'Take big G, h bar and c. Only one combination of them is a length. Which?',
          o: ['$\\sqrt{\\hbar c/G}$', '$\\sqrt{\\hbar G/c^5}$', '$\\sqrt{\\hbar G/c^3}$', '$\\hbar G/c^2$'], c: 2, a: '$\\sqrt{\\dfrac{\\hbar G}{c^3}} \\approx 1.6\\times10^{-35}\\,\\text{m}$',
          w: ['$[\\hbar] = \\text{ML}^2\\text{T}^{-1}$, $[G] = \\text{M}^{-1}\\text{L}^3\\text{T}^{-2}$: multiply, and the mass goes', '$\\hbar G = \\text{L}^5\\text{T}^{-3}$; divide by $c^3 = \\text{L}^3\\text{T}^{-3}$ to get $\\text{L}^2$', 'A is a mass, B is a time, D has no root and is not a length'],
          an: "Root h bar G over c cubed, the Planck length. Multiply h bar by G, and mass cancels: length to the five, over time cubed. Divide by c cubed and you have length squared. So take the root. A is a mass, and B is a time." },
      ] },

      { t: 'What if it were bigger?', sub: 'Scaling, and the end of the Earth', s: [
        { k: 'draw', h: 'Why elephants have thick legs',
          n: "Second question. Make everything twice as big. Each leg bone has four times the area, so it's four times as strong. But volume, and so weight, goes up eight times. Each bit of bone now carries double. Scale an animal up without changing its shape, and its legs snap. We never needed to know how strong bone is.",
          items: [
            L(60, 470, 560, 470, 'dim', 0, { w: 3 }), { t: 'art', x: 150, y: 470, s: 1.3, paths: BEAST, at: 0 }, { t: 'art', x: 390, y: 470, s: `1.3+1.3*${step('(t/1.6)', 0)}`, paths: BEAST, at: 1 }, T(150, 496, 'size 1', 'dim', 0, { al: 'c' }), T(390, 496, 'same shape, bigger', 'dim', 1, { al: 'c' }),
            { t: 'chart', x: 610, y: 170, w: 280, h: 280, vals: [1, 1, 1], to: [4, 8, 2], toAt: 2, max: 8.6, labels: ['strength', 'weight', 'load'], cols: ['blue', 'rose', 'gold'], pre: '×', at: 1 },
            T(657, 496, '$\\lambda^2$', 'blue', 2, { al: 'c' }), T(750, 496, '$\\lambda^3$', 'rose', 3, { al: 'c' }), T(843, 496, '$\\lambda$', 'gold', 4, { al: 'c' }), T(70, 130, 'twice as big: $\\lambda = 2$', 'ink', 1, { px: 22 }) ] },
        { k: 'draw', h: 'A fall is an orbit, squashed flat',
          n: "Now we can drop the Earth. Here's the trick. Take its orbit, and squash it, keeping the far end where it is. Ellipse, thinner ellipse, thinner still. In the limit, it's a straight line: in to the Sun, and back out. And half of that trip is our fall. So a fall is an orbit, of half the size.",
          items: [
            ...SUN(SX, SY, 17, 0), { t: 'path', pts: ell(1), col: 'blue', w: 2.6, at: 0, dur: 1.2 }, { t: 'mover', x: `${SX}+${RR}*cos(${(2 * PI / TQ).toFixed(4)}*t)`, y: `${SY}-${RR}*sin(${(2 * PI / TQ).toFixed(4)}*t)`, r: 9, col: 'blue', at: 0 },
            { t: 'path', pts: ell(.5), col: 'rgba(245,220,162,.55)', w: 2.2, at: 3 }, { t: 'path', pts: ell(.18), col: 'rgba(245,220,162,.7)', w: 2.2, at: 3.4 }, { t: 'path', pts: ell(.04), col: 'gold2', w: 2.2, at: 3.8 },
            L(SX, SY, SX + RR, SY, 'gold', 4, { w: 4 }), { t: 'mover', x: `${SX}+${RR}*${fall(`1-abs(2*${mod('t', TF.toFixed(4))}/${TF.toFixed(4)}-1)`)}`, y: SY, r: 9, col: 'gold', at: 4 },
            T(600, 180, 'the orbit: size $r$, time $T$', 'blue', 0), T(600, 240, 'far end stays put', 'dim', 2), T(600, 300, 'squashed flat: size $\\dfrac r2$', 'gold', 4, { px: 22 }), T(600, 380, 'the fall: half a trip', 'gold', 5, { px: 22 }), C(SX + RR, SY, 5, 'ink', 2) ] },
        { k: 'calc', h: 'The end of the Earth', q: 'The Earth is stopped in its orbit of radius $r$ (period $T = 365$ days). Treat the straight fall as a flattened ellipse, and use $T^2 \\propto a^3$ to find how long it takes to reach the Sun.',
          qn: 'Treat the fall as a flattened ellipse, and use Kepler: period squared goes as size cubed. How long does the Earth take to reach the Sun?',
          steps: [
            { s: 'Flattened ellipse: $a = \\dfrac r2$', why: 'its far end is at $r$ and its near end is at the Sun', n: 'The long axis runs from the Earth to the Sun, so its half length, a, is r over two.' },
            { s: '$T\' = T\\left(\\dfrac12\\right)^{3/2} = 0.354\\,T$', why: 'a ratio: no $G$, no mass of the Sun', n: 'Kepler says period goes as size to the three halves. Half the size, so zero point three five four of a year. We never needed G, or the mass of the Sun.' },
            { s: '$t = \\dfrac{T\'}{2} = \\dfrac{T}{4\\sqrt2} = \\dfrac{365}{5.66} = 65\\,\\text{days}$', why: 'in and back is a whole period; we only go in', n: 'The fall is only the way in, half of that. Sixty five days. Two lines, as promised.' } ] },
        { k: 'q', q: 'A film crew builds a $1:25$ model of a bridge and films it falling. To look real when played back, the motion must be',
          qn: 'A film crew builds a bridge at one twenty fifth of its real size, and films it falling down. How must they change the speed of the film, so that it looks real?',
          o: ['slowed down 5 times', 'slowed down 25 times', 'speeded up 5 times', 'left alone: $g$ is the same'], c: 0, a: 'Slowed down $\\sqrt{25} = 5$ times',
          w: ['The only time you can build from a length and $g$ is $\\sqrt{L/g}$', 'So times shrink as $\\sqrt{1/25} = \\tfrac15$: the model falls too quickly', '25 forgets the square root; the same $g$ over a shorter drop takes less time'],
          an: "Slow it down five times. The only time you can build from a length and g is root L over g. A twenty fifth of the length takes a fifth of the time, so the model falls too quickly. Twenty five forgets the root." },
      ] },

      { t: 'Does it survive the extremes?', sub: 'Killing wrong answers', s: [
        { k: 'draw', h: 'Four answers, two tests',
          n: "Third question. Two masses hang over a heavy pulley. Here are four answers for the acceleration, all with the right units. Test one. Make the masses equal. Nothing should move, so the last one is dead. Test two. Make the pulley enormous. Nothing should move again. The first ignores the pulley, and the third blows up. One answer is left standing, and we haven't drawn a single force.",
          items: [
            { t: 'circle', x: 220, y: 210, r: 54, col: 'gold2', w: 4, fill: '#4f4a38', at: 1 }, { t: 'art', x: 220, y: 210, rot: '55*sin(0.9*t)', paths: [{ d: 'M-46 0 L46 0 M0 -46 L0 46', col: 'gold2', w: 3 }], at: 1 }, L(220, 110, 220, 210, 'dim', 1, { w: 4 }), T(220, 285, '$M$', 'gold2', 1, { al: 'c' }),
            A(274, 210, 274, '370+50*sin(0.9*t)', 'ink', 1, { hs: .01, w: 2 }), A(166, 210, 166, '370-50*sin(0.9*t)', 'ink', 1, { hs: .01, w: 2 }), { t: 'art', x: 274, y: '370+50*sin(0.9*t)', paths: [{ d: 'M-27 0 L27 0 L27 56 L-27 56 Z', fill: '#a8503c', col: 'rose', w: 2 }], at: 1 }, { t: 'art', x: 166, y: '370-50*sin(0.9*t)', paths: [{ d: 'M-20 0 L20 0 L20 40 L-20 40 Z', fill: '#335f8a', col: 'blue', w: 2 }], at: 1 }, T(312, 400, '$m_1$', 'rose', 1), T(128, 390, '$m_2$', 'blue', 1, { al: 'r' }),
            T(440, 160, '$\\dfrac{(m_1-m_2)g}{m_1+m_2}$', 'ink', 2, { px: 22 }), T(440, 255, '$\\dfrac{(m_1-m_2)g}{m_1+m_2+M/2}$', 'ink', 2, { px: 22 }), T(440, 350, '$\\dfrac{(m_1-m_2)g}{m_1+m_2-M/2}$', 'ink', 2, { px: 22 }), T(440, 445, '$\\dfrac{(m_1+m_2)g}{m_1+m_2+M/2}$', 'ink', 2, { px: 22 }),
            { t: 'strike', x1: 430, y1: 479, x2: 660, y2: 411, at: 5 }, T(705, 445, '$m_1 = m_2$: still moves', 'red', 5, { px: 18 }), { t: 'strike', x1: 430, y1: 194, x2: 660, y2: 126, at: 9 }, T(705, 160, '$M$ is not in it', 'red', 9, { px: 18 }), { t: 'strike', x1: 430, y1: 384, x2: 660, y2: 316, at: 9.6 }, T(705, 350, 'infinite at some $M$', 'red', 9.6, { px: 18 }), { t: 'hl', x: 428, y: 212, w: 262, h: 86, at: 10 }, T(705, 255, 'survives', 'green', 10, { px: 22 }) ] },
        { k: 'q', q: 'A block slides down a slope of angle $\\theta$ with friction coefficient $\\mu$. Without drawing any forces: which of these can be its acceleration?',
          qn: 'A block slides down a rough slope of angle theta, with friction coefficient mu. Without drawing any forces, which of these can be its acceleration?',
          o: ['$g(\\cos\\theta - \\mu\\sin\\theta)$', '$g(\\sin\\theta + \\mu\\cos\\theta)$', '$g(\\sin\\theta - \\mu\\cos\\theta)$', '$\\dfrac{g\\sin\\theta}{1+\\mu}$'], c: 2, a: '$a = g(\\sin\\theta - \\mu\\cos\\theta)$',
          w: ['Stand the slope upright, $\\theta = 90^\\circ$: the block just falls, so $a = g$', 'A gives $-\\mu g$ there, and D gives $\\dfrac{g}{1+\\mu}$: both dead', 'B makes friction speed the block up'],
          an: "C. Stand the slope upright. The block just falls past it, so the answer must be g, whatever mu is. That kills A and D. And friction must slow it down, but in B it helps. Only C is left." },
        { k: 'tip', h: 'OFM: cross out before you calculate', p: 'Cross out every option with the wrong units. Then try one extreme on the rest. Often one option is left. But units never see a missing $2$ or $2\\pi$: $s = ut + at^2$ passes, and it is wrong.',
          n: "An exam tip for multiple choice. Cross out every option with the wrong units, then try one extreme on the rest. Often that's the whole question. Just remember that units can't see a missing two." },
        { k: 'draw', h: 'What stays the same?',
          n: "Fourth question. Here's a charged ball. Which way does its field point, out here? Suppose it leans upwards. Flip the whole picture over, and the ball looks identical, but now the field leans down. The same ball can't give both. So it must point straight out. That's symmetry, and it's how Gauss's law and resistor cubes come apart.",
          items: [
            { t: 'circle', x: 290, y: 315, r: 92, col: 'rose', fill: 'rgba(246,165,138,.16)', w: 3, at: 1 }, ...Array.from({ length: 12 }, (_, i) => T(290 + 68 * Math.cos(i * PI / 6), 315 + 68 * Math.sin(i * PI / 6), '$+$', 'rose', 1, { al: 'c', px: 20 })),
            dash(110, 315, 640, 315, 'dim', 1.5, { w: 1.4 }), C(450, 315, 6, 'ink', 2), A(450, 315, 585, 225, 'red', 3, { w: 4, until: 6 }), T(596, 215, 'leans up?', 'red', 3, { until: 6 }), A(450, 315, 585, 405, 'red', 4.4, { w: 4, until: 6 }), T(596, 417, 'then it also leans down', 'red', 4.4, { until: 6 }),
            A(450, 315, 610, 315, 'lime', 6, { w: 5 }), T(624, 290, 'straight out', 'lime', 6, { px: 22 }), ...Array.from({ length: 11 }, (_, i) => { const a = (i + 1) * PI / 6; return A(290 + 112 * Math.cos(a), 315 - 112 * Math.sin(a), 290 + 185 * Math.cos(a), 315 - 185 * Math.sin(a), 'lime', 6.4, { w: 2.4 }); }), T(624, 340, '$E$ depends only on $r$', 'lime', 7) ] },
        { k: 'calc', h: 'Leaving the dome', q: 'A block starts from rest at the top of a smooth fixed dome of radius $R$ and slides down after a tiny push. Where does it leave the surface? Then test the answer with an extreme case.',
          qn: 'A block slides from rest off the top of a smooth, round dome of radius R. At what height does it leave the surface? Then test your answer.',
          fig: [
            { t: 'path', pts: DOME, col: 'blue', w: 4, close: true, fill: 'rgba(140,200,255,.10)' }, { t: 'line', x1: 575, y1: DY, x2: 905, y2: DY, col: 'dim', w: 2 }, { t: 'line', x1: DX, y1: DY, x2: DX, y2: DY - DR, col: 'dim', w: 1.8, dash: [5, 5] },
            { t: 'mover', x: `${DX}+158*sin(${TH})`, y: `${DY}-158*cos(${TH})`, r: 9, col: 'gold' },
            { t: 'line', x1: DX, y1: DY, x2: P[0], y2: P[1], col: 'gold2', w: 2.2, step: 0 }, { t: 'angle', x: DX, y: DY, r: 46, a0: PI / 2 - TL, a1: PI / 2, col: 'violet', step: 0 }, { t: 'text', x: DX + 20, y: DY - 62, s: '$\\theta$', col: 'violet', step: 0 },
            { t: 'arrow', x1: P[0], y1: P[1], x2: P[0], y2: P[1] + 70, col: 'rose', step: 1 }, { t: 'text', x: P[0] - 8, y: P[1] + 58, s: '$mg$', col: 'rose', al: 'r', step: 1 },
            { t: 'line', x1: DX, y1: P[1], x2: P[0], y2: P[1], col: 'green', w: 2, dash: [5, 5], step: 2 }, { t: 'text', x: DX - 10, y: DY - 52, s: '$\\tfrac23R$', col: 'green', al: 'r', step: 2 } ],
          steps: [
            { s: 'Energy: $v^2 = 2gR(1-\\cos\\theta)$', why: 'the surface does no work, so energy stays the same', n: 'What stays the same? Energy, because the smooth surface does no work. So v squared is two g R, times one minus cos theta.' },
            { s: 'Leaves when $N = 0$: $\\;g\\cos\\theta = \\dfrac{v^2}{R}$', why: 'gravity alone must bend the path', n: 'It leaves when the surface stops pushing. At that moment, gravity alone must supply v squared over R.' },
            { s: '$\\cos\\theta = 2 - 2\\cos\\theta$, so height $= R\\cos\\theta = \\dfrac23R$', why: 'about $48^\\circ$, for any $m$, $R$ or $g$', n: 'Put them together, and cos theta is two thirds. It leaves two thirds of the way up, on any planet, with any block.' },
            { s: 'With a push $u$: $\\cos\\theta = \\dfrac13\\left(2 + \\dfrac{u^2}{gR}\\right)$. At $u^2 = gR$: $\\theta = 0$', why: 'fast enough to leave at once: the extreme case agrees', n: 'Now test it. Start with speed u instead, and the same steps give this. When u squared reaches g R, theta is zero: it takes off at once. Which is exactly right.' } ] },
      ] },

      { t: 'What is small?', sub: 'Approximations, and how wrong they are', s: [
        { k: 'draw', h: 'Two centimetres of slack',
          n: "Last question. A rope lies pegged flat between two posts, a hundred metres apart. Somebody adds two centimetres of slack. How high can you lift the middle? A finger's width? No. A whole metre. The height is small beside fifty metres, and the slack goes as its square. So a little slack buys a lot of height.",
          items: [
            L(70, 440, 890, 440, 'dim', 0, { w: 3 }), L(90, 410, 90, 455, 'ink', 1, { w: 7 }), L(870, 410, 870, 455, 'ink', 1, { w: 7 }), { t: 'brace', x1: 90, y1: 480, x2: 870, y2: 480, at: 1 }, T(480, 502, '$100$ m', 'ink', 1, { al: 'c' }),
            L(90, 436, 870, 436, 'gold', 1, { w: 4, until: 6 }), T(480, 400, '+ 2 cm', 'violet', 2, { al: 'c', px: 24, until: 5 }),
            A(90, 436, 480, `436-210*${step('(t/2.5)', 0)}`, 'gold', 6, { hs: .01, w: 4, dur: .05 }), A(870, 436, 480, `436-210*${step('(t/2.5)', 0)}`, 'gold', 6, { hs: .01, w: 4, dur: .05 }),
            dash(480, 436, 480, 236, 'blue', 6.6), T(494, 360, '$h = 1$ m', 'blue', 6.6, { px: 24 }), T(480, 200, '(height drawn 27 times too big)', 'dim', 6.6, { al: 'c', px: 17 }),
            T(480, 130, '$\\sqrt{50^2 + h^2} \\approx 50 + \\dfrac{h^2}{2\\times50}\\;$ on each side', 'gold2', 7, { al: 'c', px: 22 }) ] },
        { k: 'draw', h: 'Add terms until it is good enough',
          n: "That came from a Taylor series. Zoom in on any smooth curve, and it looks straight. So sine of x is nearly x. Further out it bends away, and the next term bends after it: minus x cubed over six. One more, and you can hardly tell. The first term you leave out tells you how wrong you are.",
          items: [
            { t: 'graph', x: 110, y: 120, w: 500, h: 350, xr: [0, 3.4], yr: [0, 1.7], fns: [{ f: 'sin(x)', col: 'ink', w: 4 }], xt: [1, 2, 3], yt: [.5, 1, 1.5], at: 1 },
            { t: 'graph', x: 110, y: 120, w: 500, h: 350, xr: [0, 3.4], yr: [0, 1.7], fns: [{ f: 'x', col: 'rose', b: 1.68 }], at: 2, dur: 1.6 }, { t: 'graph', x: 110, y: 120, w: 500, h: 350, xr: [0, 3.4], yr: [0, 1.7], fns: [{ f: 'x-x^3/6', col: 'gold', b: 2.44 }], at: 3, dur: 1.8 }, { t: 'graph', x: 110, y: 120, w: 500, h: 350, xr: [0, 3.4], yr: [0, 1.7], fns: [{ f: 'x-x^3/6+x^5/120', col: 'green' }], trace: { x: '1.5-1.4*cos(0.7*t)' }, at: 4, dur: 1.8 },
            T(620, 510, '$x$ (radians)', 'dim', 1, { px: 18, al: 'r' }), T(660, 150, '$\\sin x$', 'ink', 1, { px: 22 }), T(660, 205, '$x$', 'rose', 2, { px: 22 }), T(660, 260, '$x - \\tfrac16x^3$', 'gold', 3, { px: 22 }), T(660, 315, '$x - \\tfrac16x^3 + \\tfrac1{120}x^5$', 'green', 4, { px: 22 }), T(660, 395, 'error $\\approx$ the first', 'violet', 5), T(660, 422, 'term you left out', 'violet', 5) ] },
        { k: 'eq', h: 'The ones to know by heart',
          lines: ['(1+x)^n \\approx 1 + nx + \\tfrac{n(n-1)}2x^2', '\\sin x \\approx x - \\tfrac16x^3,\\qquad \\cos x \\approx 1 - \\tfrac12x^2', '\\tan x \\approx x + \\tfrac13x^3,\\qquad \\ln(1+x) \\approx x - \\tfrac12x^2'], box: 0, at: [1, 2, 3],
          note: '$x$ has no units, and angles are in radians. Write it as small $\\div$ big first: $h/R$, $v/c$, $d/r$.',
          n: "These three lines cover most of physics. The first does nearly all the work: roots, inverse squares, anything to a power. Then the small angles, in radians. And tan, and the log. But x must be a pure number, something small divided by something big." },
        { k: 'tip', warn: true, h: 'Stopping one term too soon', wrong: 'For small θ, tan θ and sin θ are both θ, so their difference is zero.', strikeAt: 2,
          p: 'The first terms cancel, so the answer lives in the next ones: $\\left(\\theta + \\tfrac13\\theta^3\\right) - \\left(\\theta - \\tfrac16\\theta^3\\right) = \\tfrac12\\theta^3$.',
          n: "Small theta, so tan minus sine is theta minus theta, which is zero. Is it? No. When the first terms cancel, you have to go one further. The answer is a half theta cubed." },
        { k: 'q', q: 'Charges $+q$ and $-q$ sit a small distance $d$ apart. Far away, at $r \\gg d$ along their line, the electric field falls off as',
          qn: 'A plus and a minus charge sit close together. Far away along their line, how does the electric field fall off with distance r?',
          o: ['$1/r$', '$1/r^2$', '$1/r^3$', 'it is zero'], c: 2, fig: [{ t: 'field', charges: [{ x: 715, y: 310, q: 1 }, { x: 785, y: 310, q: -1 }], region: [580, 130, 920, 440], lines: 12 }, ...HOME, { t: 'charge', x: 715, y: 310, q: 1, r: 15 }, { t: 'charge', x: 785, y: 310, q: -1, r: 15 }, { t: 'brace', x1: 715, y1: 350, x2: 785, y2: 350 }, { t: 'text', x: 750, y: 370, s: '$d$', al: 'c' }], a: '$E \\approx \\dfrac{2qd}{4\\pi\\varepsilon_0r^3}$',
          w: ['The two $1/r^2$ fields nearly cancel: the total charge is zero', 'What is left is smaller by about $d/r$: $\\;1/r^3$', 'Zero stops a term too soon; $1/r^2$ would need some charge left over'],
          an: "One over r cubed. The two inverse squares cancel, because there's no total charge. What's left is smaller by d over r, so one over r squared becomes one over r cubed. Zero is the same mistake again: stopping a term too soon." },
      ] },

      { t: 'Switch it off, then on again', sub: 'Small effects on motion you can solve', s: [
        { k: 'draw', h: 'Every valley is a parabola',
          n: "Here's the most useful Taylor series in physics. Take any energy curve, however ugly, and sit at the bottom. The slope there is zero. So the first term that survives is the squared one, and that's a spring. Small wobbles are simple harmonic, always, and the curvature gives you omega.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 520, h: 340, xr: [0, 6], yr: [0, 5], fns: [{ f: '4*(1-exp(-0.9*(x-1.6)))^2+0.5', a: .62, col: 'ink', w: 3.6 }], trace: { x: '1.6+0.34*cos(2.2*t)' }, at: 1, dur: 1.6 },
            { t: 'graph', x: 110, y: 130, w: 520, h: 340, xr: [0, 6], yr: [0, 5], fns: [{ f: '3.24*(x-1.6)^2+0.5', a: .5, b: 2.72, col: 'gold', dash: [8, 7] }], at: 3, dur: 1.4 },
            T(126, 122, '$U(x)$', 'dim', 1), T(630, 500, '$x$', 'dim', 1, { al: 'r' }), T(478, 250, 'the real curve', 'ink', 1, { px: 18 }), T(366, 176, 'a spring', 'gold', 3, { px: 18 }), L(200, 436, 298, 436, 'green', 2, { w: 3 }), T(310, 447, 'slope zero', 'green', 2, { px: 18 }),
            T(660, 200, '$U \\approx U_0 + 0 + \\tfrac12U\'\'\\xi^2$', 'gold', 3, { px: 21 }), T(670, 300, '$\\omega^2 = \\dfrac{U\'\'(x_0)}{m}$', 'gold2', 4, { px: 26 }), T(670, 390, 'pendulums, molecules,', 'dim', 4, { px: 18 }), T(670, 416, 'planets in their orbits', 'dim', 4, { px: 18 }) ] },
        { k: 'calc', h: 'A throw through thin air', q: 'A ball is thrown straight up at $u = 20\\,\\text{m s}^{-1}$. Air slows it by an extra $kv$, with $k = 0.050\\,\\text{s}^{-1}$. Find its greatest height without solving the equation of motion. Take $g = 9.81\\,\\text{m s}^{-2}$.',
          qn: 'A ball is thrown straight up at twenty metres per second. Air gives it a small extra deceleration, k times v, with k zero point zero five per second. How high does it go? Do it without solving the motion.',
          fig: [
            { t: 'graph', x: 600, y: 150, w: 300, h: 235, xr: [0, 24], yr: [0, 23], fns: [{ f: 'sqrt(abs(400-19.62*x))', a: 0, b: 20.387, col: 'gold', fill: 'rgba(246,165,138,.20)' }], xt: [10, 20], yt: [10, 20], trace: { x: '10+9.5*sin(0.8*t)' } },
            { t: 'text', x: 616, y: 134, s: 'speed with no air (m/s)', col: 'dim', px: 17 }, { t: 'text', x: 912, y: 424, s: 'height (m)', col: 'dim', px: 17, al: 'r' }, { t: 'text', x: 690, y: 330, s: 'area $\\times\\,mk$ = lost', col: 'rose', px: 17, al: 'c', step: 2 } ],
          steps: [
            { s: 'Is it small? $\\dfrac{ku}{g} = \\dfrac{0.050\\times20}{9.81} = 0.10$', why: 'drag against gravity: a pure number', n: 'What is small? Compare the drag with gravity at the start. k u over g is a tenth. Small enough.' },
            { s: 'No air: $H_0 = \\dfrac{u^2}{2g} = 20.4\\,\\text{m}$, $\\;v = \\sqrt{u^2 - 2gx}$', why: 'the motion we can solve', n: 'Switch the air off. Then it reaches twenty point four metres, and we know its speed at every height.' },
            { s: 'Drag\'s work on that path: $\\displaystyle\\int_0^{H_0}mkv\\,dx = \\dfrac{mku^3}{3g}$', why: 'the mistake in using the old path is second order', n: 'Now switch it on, but only to add up the work it does along that same path. It comes to m k u cubed, over three g.' },
            { s: '$H \\approx 20.4 - \\dfrac{ku^3}{3g^2} = 20.4 - 1.4 = 19.0\\,\\text{m}$', why: 'the exact answer is $19.1$ m', n: 'That energy is missing at the top, so divide by m g: one point four metres lost. Nineteen point zero. The exact solution, with its logarithm, gives nineteen point one.' } ] },
        { k: 'q', q: 'A pendulum clock with a brass rod ($\\alpha = 1.9\\times10^{-5}\\,\\text{K}^{-1}$) is right at $25^\\circ$C. At $35^\\circ$C, in one day it loses about',
          qn: 'A pendulum clock has a brass rod, which grows by one point nine parts in a hundred thousand for each degree. It warms up by ten degrees. How much time does it lose in a day?',
          o: ['$0.8\\,\\text{s}$', '$8.2\\,\\text{s}$', '$16\\,\\text{s}$', '$490\\,\\text{s}$'], c: 1, a: '$86400\\times\\tfrac12(1.9\\times10^{-4}) = 8.2\\,\\text{s}$',
          w: ['$T \\propto \\sqrt L$: half of the fractional change in length', '$16$ s forgets the half', '$0.8$ s forgets the ten degrees'],
          an: "Eight point two seconds. The period goes as root L, so its fractional change is half the change in length. Half of one point nine in ten thousand, times the seconds in a day. Sixteen forgets the half." },
      ] },

      { t: 'Guess well, then prove it', sub: 'Estimates, and the exam', s: [
        { k: 'draw', h: 'Somewhere between ten and a thousand',
          n: "When all you need is the power of ten, guess well. Say a number is somewhere between ten and a thousand. The middle isn't five hundred. Measure in powers of ten, and the middle is a hundred. Now you're wrong by ten times at most, either way.",
          items: [
            A(90, 320, 890, 320, 'dim', 1, { w: 3 }), ...[0, 1, 2, 3, 4].flatMap(i => [L(120 + i * 180, 308, 120 + i * 180, 332, 'dim', 1, { w: 2.4 }), T(120 + i * 180, 356, ['1', '10', '100', '1000', '10 000'][i], 'ink', 1, { al: 'c' })]),
            C(300, 320, 9, 'blue', 1), C(660, 320, 9, 'blue', 1), L(300, 320, 660, 320, 'blue', 1, { w: 6 }), A(120 + 180 * Math.log10(505), 172, 120 + 180 * Math.log10(505), 304, 'red', 2, { w: 3 }), T(120 + 180 * Math.log10(505), 148, '505', 'red', 2, { al: 'c', px: 22 }), A(480, 220, 480, 302, 'gold', 3, { w: 5 }), T(430, 192, '$\\sqrt{10\\times1000} = 100$', 'gold', 3, { al: 'c', px: 24 }),
            { t: 'brace', x1: 304, y1: 410, x2: 476, y2: 410, col: 'green', at: 4 }, { t: 'brace', x1: 484, y1: 410, x2: 656, y2: 410, col: 'green', at: 4 }, T(390, 438, '$\\times\\,10$', 'green', 4, { al: 'c' }), T(570, 438, '$\\times\\,10$', 'green', 4, { al: 'c' }) ] },
        { k: 'calc', h: 'Caesar\'s last breath', q: 'Estimate how many molecules of Julius Caesar\'s last breath are in the breath you take now. Use $p = 10^5\\,\\text{Pa}$, $k_BT = 4\\times10^{-21}\\,\\text{J}$, $R_E = 6.4\\times10^6\\,\\text{m}$, and $5\\times10^{-26}\\,\\text{kg}$ for a molecule of air.',
          qn: "Two thousand years ago, Julius Caesar breathed out for the last time. Those molecules have mixed with all the air on Earth. How many of them are in the breath you're taking now?",
          fig: [
            { t: 'circle', x: 750, y: 300, r: 118, col: 'blue', fill: '#1f4a5e', w: 2.4 }, { t: 'circle', x: 750, y: 300, r: 142, col: 'rgba(140,200,255,.4)', dash: [5, 6], w: 1.6 },
            ...AIR.map((p, i) => { const X = 750 + (p[0] - 290) * .8, Y = 300 + (p[1] - 320) * .8; return { t: 'mover', x: `785+${(X - 785).toFixed(1)}*${step(`(${mod('t', 9)}/5)`, 0)}`, y: `176+${(Y - 176).toFixed(1)}*${step(`(${mod('t', 9)}/5)`, 0)}`, r: 2.8, col: i % 3 ? 'gold2' : 'gold' }; }), { t: 'text', x: 705, y: 478, s: 'one breath, everywhere', col: 'dim', al: 'c', px: 17 } ],
          steps: [
            { s: 'One breath, half a litre: $N = \\dfrac{pV}{k_BT} = \\dfrac{10^5\\times5\\times10^{-4}}{4\\times10^{-21}} \\approx 10^{22}$', why: 'the ideal gas law', n: 'A breath is about half a litre. The gas law gives roughly ten to the twenty two molecules in it.' },
            { s: 'All the air: $M = \\dfrac{p\\times4\\pi R_E^2}{g} \\approx 5\\times10^{18}\\,\\text{kg}$', why: 'air pressure is the weight of the air above', n: 'Now all the air there is. Pressure is the weight of air over each square metre. So multiply by the area of the Earth, and divide by g.' },
            { s: '$\\dfrac{5\\times10^{18}}{5\\times10^{-26}} = 10^{44}$ molecules', why: 'so one breath is $10^{-22}$ of the air', n: 'Divide by the mass of one molecule: ten to the forty four. So a breath is one part in ten to the twenty two of the air.' },
            { s: 'Shared: $10^{22}\\times\\dfrac{10^{22}}{10^{44}} = 1$', why: 'good to a factor of a few, if the air has mixed and kept its molecules', n: "So of his ten to the twenty two, your breath holds about one. Every breath, about one molecule of Caesar's. If the air is well mixed, that is, and nothing has been swallowed by a plant." } ] },
        { k: 'tip', oly: true, h: 'One rule for every power-law force',
          p: 'If $U \\propto r^k$, making a motion $\\lambda$ times larger makes every time $\\lambda^{1-k/2}$ times longer. Springs ($k=2$): no change. Falling ($k=1$): $\\sqrt\\lambda$. Gravity far out ($k=-1$): $\\lambda^{3/2}$, which is Kepler\'s law.',
          n: "An Olympiad corner. If the potential energy goes as r to the k, then scaling the motion by lambda scales its time by lambda to the one minus k over two. Springs, falling stones and Kepler's third law, all from one line." },
        { k: 'xq', ctx: 'A drop of liquid floating in a space station wobbles about its round shape. The period $\\tau$ depends on its density $\\rho$, its radius $R$ and its surface tension $\\gamma$ (in $\\text{N m}^{-1}$).',
          ctxn: 'In a space station, a floating drop wobbles about its round shape. Its period depends on density, radius and surface tension, which is a force per length.',
          parts: [
            { q: 'Use dimensions to find how $\\tau$ depends on $\\rho$, $R$ and $\\gamma$.', qn: 'Use dimensions to find how.', m: 4,
              a: ['B1 $[\\gamma] = \\text{MLT}^{-2}/\\text{L} = \\text{MT}^{-2}$', 'M1 $\\text{T} = (\\text{ML}^{-3})^a\\,\\text{L}^b\\,(\\text{MT}^{-2})^c$', 'M1 M: $a + c = 0$; $\\;$ L: $-3a + b = 0$; $\\;$ T: $-2c = 1$', 'A1 $\\tau = C\\sqrt{\\dfrac{\\rho R^3}{\\gamma}}$'],
              w: 'The marks are for the three equations. A bare answer can lose most of them.',
              an: 'Surface tension is mass over time squared, one mark. One for writing the powers, and one for the three equations. Then c is minus a half, a is a half, and b is three halves.' },
            { q: 'A water drop of radius $1.0\\,\\text{mm}$ has a period of $8.2\\,\\text{ms}$. Find the period for a ball of water of radius $1.0\\,\\text{cm}$.', qn: 'A one millimetre water drop has a period of eight point two milliseconds. Find it for a one centimetre ball of water.', m: 2,
              a: ['M1 $\\tau \\propto R^{3/2}$, so multiply by $10^{3/2} = 31.6$', 'A1 $\\tau = 31.6\\times8.2\\,\\text{ms} = 0.26\\,\\text{s}$'],
              w: 'No need for $C$, $\\rho$ or $\\gamma$: take the ratio.',
              an: 'Same liquid, so only the radius changes. Ten to the three halves is thirty one point six, which gives zero point two six seconds. Slow enough to watch.' },
            { q: 'On Earth, a puddle is flat but a tiny drop is round. Use a pure number made from $\\rho$, $g$, $R$ and $\\gamma$ to explain why.', qn: 'On Earth, a puddle is flat but a tiny drop is round. Build a pure number that explains why.', m: 2,
              a: ['M1 $\\dfrac{\\rho gR^2}{\\gamma}$: gravity against surface tension', 'A1 It grows as $R^2$: small drops, surface tension wins and they are round; large ones, gravity flattens them'],
              an: 'Rho g R squared over gamma compares gravity with surface tension, one mark. It grows as R squared. So tiny drops are round, and big ones are flattened, one mark.' } ] },
        { k: 'sum', h: 'Ask it five questions', p: ['Depends on what? $n - k$ pure numbers are all there is', 'Bigger? Take ratios: areas $\\lambda^2$, volumes $\\lambda^3$, orbits $\\lambda^{3/2}$', 'At the extremes? One bad limit kills an answer', 'What stays the same? Symmetry, energy, momentum', 'What is small? Expand to the first term that survives'],
          n: "So the next time a problem looks like nothing you've seen, don't hunt for a formula. Ask what it can depend on. Ask what happens if it's bigger. Push it to the extremes, and look for what never changes. Then find what's small, and keep the first term that survives." },
      ] },
    ],
  });
})();
