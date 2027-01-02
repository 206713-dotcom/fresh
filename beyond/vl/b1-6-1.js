// BPhO Round 1, 6.1 Networks: cubes, ladders and cones. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: current in rose, current out blue, points half-way gold, results lime.
(function () {
  const T = (x, y, s, at, o) => Object.assign({ t: 'text', x, y, s, at }, o || {}), C = { al: 'c' };
  const res = (a, b, at, c) => ({ t: 'circuit', parts: [{ t: 'res', a, b }], col: c || 'ink', at }), wire = (pts, at, c) => ({ t: 'path', pts, col: c || 'ink', w: 3, at });
  // a square net: lines every s pixels, running past the last knots
  const net = (x0, y0, nx, ny, s, at) => Array.from({ length: nx }, (_, i) => ({ t: 'line', x1: x0 + s * i, y1: y0 - s * .5, x2: x0 + s * i, y2: y0 + s * (ny - .5), col: 'dim', w: 2.4, at })).concat(Array.from({ length: ny }, (_, j) => ({ t: 'line', x1: x0 - s * .5, y1: y0 + s * j, x2: x0 + s * (nx - .5), y2: y0 + s * j, col: 'dim', w: 2.4, at })));
  const dot = (p, c, at, r, o) => Object.assign({ t: 'circle', x: p[0], y: p[1], r: r || 9, col: c, fill: c, at }, o || {});
  // a cube drawn from its front bottom left corner: A, B right, D back, E up, and the corners over them
  const cube = (x, y, s, dx, dy) => { const p = (i, j, k) => [x + s * i + dx * j, y - s * k - dy * j]; return { A: p(0, 0, 0), B: p(1, 0, 0), C: p(1, 1, 0), D: p(0, 1, 0), E: p(0, 0, 1), F: p(1, 0, 1), G: p(1, 1, 1), H: p(0, 1, 1) }; };
  const edges = (q, at) => [['A', 'B'], ['A', 'E'], ['E', 'F'], ['B', 'F'], ['B', 'C'], ['C', 'G'], ['F', 'G'], ['E', 'H'], ['H', 'G'], ['A', 'D', 1], ['D', 'C', 1], ['D', 'H', 1]].map(([a, b, h]) => ({ t: 'line', x1: q[a][0], y1: q[a][1], x2: q[b][0], y2: q[b][1], col: h ? 'dim' : 'ink', w: 3, dash: h ? [7, 7] : undefined, at }));
  const Q = cube(110, 450, 210, 110, 90), K = cube(120, 440, 190, 110, 85);
  const OUT = { A: [-42, -26], B: [40, 24], C: [42, 20], D: [-42, -16], E: [-42, -16], F: [40, 24], G: [42, -20], H: [-42, -18] };
  const SW = '(0.5-0.5*cos(0.55*t))', go = (a, b, i) => `${a[i]}+${b[i] - a[i]}*${SW}`;
  const half = (x, y, r) => Array.from({ length: 41 }, (_, i) => [x + r * Math.cos(Math.PI * i / 40), y + r * Math.sin(Math.PI * i / 40)]);
  const curve = (a, b, c, d) => Array.from({ length: 33 }, (_, i) => { const u = i / 32, v = 1 - u; return [0, 1].map(k => v ** 3 * a[k] + 3 * v * v * u * b[k] + 3 * v * u * u * c[k] + u ** 3 * d[k]); });
  const SL = '(0.5-0.5*cos(0.45*t))', WB = 'rgba(120,180,240,.20)';
  // the lamp: I = 0.5 sqrt(V) with 8 ohms and a supply of E volts that goes down and up again
  const E = '(9+3*cos(0.5*t))', VL = `(sqrt(4+${E})-2)^2`, gx = v => `(90+${480 / 13}*(${v}))`, gy = i => `(450-${300 / 1.95}*(${i}))`;
  // arrows that go out of (or into) a knot
  const star = (p, s, out, c, o) => [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => { const n = [p[0] + 12 * a, p[1] + 12 * b], f = [p[0] + s * a, p[1] + s * b]; const [u, v] = out ? [n, f] : [f, n]; return Object.assign({ t: 'arrow', x1: u[0], y1: u[1], x2: v[0], y2: v[1], col: c, w: 5 }, o); });
  const away = (p, out, c, o) => [[528, p[1]], [52, p[1]], [p[0], 498], [p[0], 102]].map(f => { return Object.assign({ t: 'flow', pts: out ? [p, f] : [f, p], speed: 46, n: 7, col: c }, o); });
  const A = [250, 300], B = [330, 300];

  BVL.add('b1-6-1', {
    title: 'Networks: cubes, ladders and cones',
    intro: 'The resistance of an endless net in a few sentences, a cube with no Kirchhoff, a ladder that contains itself, the ground under a lightning strike, and how to join twenty-four cells.',
    chapters: [
      { t: 'An endless net', sub: 'More ways round than you can count', s: [
        { k: 'draw', h: 'What does the meter say?',
          n: "Picture a wire net that goes on for ever, in every direction. Each little link has a resistance of one ohm. Now touch a meter to two knots that sit side by side. The current can go straight across. Or it can wander off round the net, and there's no end to the ways it can go. So what does the meter say? Half an ohm. Exactly half. And you can prove it in about six sentences, without solving a single equation.",
          items: [ ...net(90, 140, 6, 5, 80, 0), T(780, 460, 'each link $1\\,\\Omega$', 1, { al: 'c', col: 'dim' }),
            dot(A, 'rose', 2), dot(B, 'blue', 2), { t: 'path', pts: curve(A, [380, 150], [560, 170], [688, 265]), col: 'rose', w: 3, at: 2 }, { t: 'path', pts: curve(B, [420, 410], [580, 400], [688, 335]), col: 'blue', w: 3, at: 2 },
            { t: 'rect', x: 690, y: 230, w: 180, h: 140, col: 'ink', fill: '#1b3a30', at: 2 }, T(780, 400, 'meter', 2, { al: 'c', col: 'dim' }), T(780, 300, '?', 2, { al: 'c', px: 44, until: 6 }), T(780, 300, '$0.5\\,\\Omega$', 6, { al: 'c', px: 34, col: 'lime' }),
            { t: 'flow', pts: [A, B], speed: 60, n: 2, col: 'gold', at: 3 }, { t: 'flow', pts: [A, [250, 220], [330, 220], B], speed: 60, n: 4, col: 'gold', at: 4 }, { t: 'flow', pts: [A, [250, 380], [330, 380], B], speed: 60, n: 4, col: 'gold', at: 4 }, { t: 'flow', pts: [A, [170, 300], [170, 140], [410, 140], [410, 300], B], speed: 60, n: 8, col: 'gold2', at: 4.4 }, { t: 'flow', pts: [A, [170, 300], [170, 460], [490, 460], [490, 300], B], speed: 60, n: 10, col: 'gold2', at: 4.6 } ] },
        { k: 'pts', h: 'By the end you can',
          p: ['Use a mirror to fold a cube flat', 'Find the resistance of a net or a ladder with no end', 'Slice a cone, or the ground itself', 'Join cells for the most power', 'Put a lamp into a circuit with a graph'],
          n: "Nearly all of it is looking before you calculate. Let's start with something smaller than infinity." } ] },

      { t: 'Same potential, no current', sub: 'Mirrors do the work', s: [
        { k: 'draw', h: 'A mirror through a cube',
          n: "Twelve equal resistors make the edges of a cube. Put a battery across A and C, at opposite corners of the bottom face. Kirchhoff would give you a page of equations. So look for a mirror first. This one swaps A and C. Plus becomes minus. But four corners lie on the mirror, so they don't move at all. All four must be at half the voltage. So there's no current between them. Cut the links that join them, or join them all with a fat wire. The circuit can't tell.",
          items: [ ...edges(Q, 0), dot(Q.A, 'rose', 1, 10), dot(Q.C, 'blue', 1, 10), T(Q.A[0] - 20, Q.A[1] + 24, 'A', 1, { al: 'c', col: 'rose', px: 24 }), T(Q.C[0] + 24, Q.C[1] + 6, 'C', 1, { al: 'c', col: 'blue', px: 24 }),
            { t: 'path', pts: [Q.B, Q.D, Q.H, Q.F], close: true, col: 'gold', w: 2, fill: 'rgba(230,190,90,.20)', at: 4 },
            { t: 'mover', x: go(Q.A, Q.C, 0), y: go(Q.A, Q.C, 1), r: 7, trail: .5, col: 'rose', at: 4 }, { t: 'mover', x: go(Q.C, Q.A, 0), y: go(Q.C, Q.A, 1), r: 7, trail: .5, col: 'blue', at: 4 },
            ...['B', 'D', 'H', 'F'].map(k => dot(Q[k], 'gold', 6, 10)),
            T(560, 170, 'A is at $V$', 1, { col: 'rose', px: 23 }), T(560, 215, 'C is at $0$', 1, { col: 'blue', px: 23 }), T(560, 280, 'all four gold: $\\tfrac12V$', 7, { col: 'gold', px: 23 }), T(560, 350, 'same potential,', 8, { col: 'lime', px: 23 }), T(560, 384, 'so no current', 8, { col: 'lime', px: 23 }), T(560, 440, 'cut them or join them', 9, { px: 21 }) ] },
        { k: 'calc', h: 'The cube, folded', q: 'Every edge is $R$. Find the resistance between A and C, at opposite corners of one face.',
          qn: 'Every edge is R. Find the resistance between A and C, at opposite corners of one face.',
          fig: [dot([610, 290], 'rose'), dot([890, 290], 'gold'), T(592, 262, 'A', null, { al: 'c', col: 'rose', px: 22 }), T(868, 290, '$\\tfrac12V$', null, { al: 'r', col: 'gold', px: 20 }),
            wire([[610, 290], [610, 200], [690, 200]]), res([690, 200], [810, 200]), wire([[810, 200], [890, 200], [890, 290]]), T(750, 166, '$\\tfrac12R$: two edges', null, { al: 'c', px: 19 }),
            wire([[610, 290], [610, 380], [626, 380]]), res([626, 380], [730, 380]), res([770, 380], [874, 380]), wire([[730, 380], [770, 380]]), wire([[874, 380], [890, 380], [890, 290]]), dot([750, 380], 'ink', null, 6), T(750, 412, 'E', null, { al: 'c', px: 20 }), T(678, 346, '$R$', null, { al: 'c', px: 19 }), T(822, 346, '$\\tfrac12R$', null, { al: 'c', px: 19 }) ],
          steps: [
            { s: 'Join the four gold corners into one point', why: 'by reflection, all at $\\tfrac12V$', n: 'Join the four corners at half V into one point. Say why: by reflection in the plane half-way between A and C.' },
            { s: 'Straight there: $\\tfrac12R$. By way of E: $R + \\tfrac12R = \\tfrac32R$', why: 'three edges leave A, and two leave E', n: 'From A, two edges go straight there. The third goes up to E, and two more go on from E. So we have a half R beside one and a half R.' },
            { s: '$\\dfrac{\\tfrac12\\times\\tfrac32}{2}R = \\tfrac38R$', why: 'product over sum', n: 'Product over sum: three eighths of R.' },
            { s: '$R_{AC} = 2\\times\\tfrac38R = \\tfrac34R$', why: 'the other half is its mirror image', n: "And the other half is a mirror image, in series. So three quarters of R. Twelve resistors, one line of sums." } ] },
        { k: 'q', q: 'Six equal resistors $R$ make the edges of a tetrahedron. The resistance between two of its corners is',
          qn: 'Six equal resistors, R each, make the edges of a tetrahedron. What is the resistance between two of its corners?',
          o: ['$\\tfrac13R$', '$\\tfrac23R$', '$R$', '$\\tfrac12R$'], c: 3, a: '$\\tfrac12R$',
          fig: [...[[[620, 400], [880, 400]], [[620, 400], [750, 180]], [[880, 400], [750, 180]], [[620, 400], [770, 330]], [[880, 400], [770, 330]], [[750, 180], [770, 330]]].map(([a, b], i) => ({ t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: i < 3 ? 'ink' : 'dim', w: 3 })), dot([620, 400], 'rose'), dot([880, 400], 'blue'), dot([750, 180], 'gold'), dot([770, 330], 'gold'), T(604, 424, 'A', null, { al: 'c', col: 'rose' }), T(896, 424, 'B', null, { al: 'c', col: 'blue' })],
          w: ['The mirror that swaps A and B holds the other two corners: both at $\\tfrac12V$', 'Drop the link between them: $R$, $2R$ and $2R$ in parallel', '$\\tfrac23R$ leaves out one of the two ways round; $\\tfrac13R$ sees only the three edges at A'],
          an: "Half R. The other two corners are both half-way, so the link between them does nothing. That leaves R, two R and two R, side by side." } ] },

      { t: 'The net, solved', sub: 'Two easy problems on top of each other', s: [
        { k: 'draw', h: 'In at A, out at B',
          n: "Back to the net. Push a current I in at A, and let it drain off far away. The four links are all alike, so each carries a quarter of I. Start again. Take I out at B, and let it come in from far away. A quarter arrives along each link. Now do both. Far away, out and in cancel. So I goes in at A and out at B, and the link between them carries two quarters. Half of I, so half the voltage. The whole net is worth half a link.",
          items: [ ...net(90, 140, 6, 5, 80, 0), dot(A, 'rose', 0, 9), dot(B, 'blue', 0, 9), T(234, 278, 'A', 0, { al: 'c', col: 'rose', px: 22 }), T(348, 278, 'B', 0, { al: 'c', col: 'blue', px: 22 }),
            ...away(A, 1, 'rose', { at: 1, until: 3 }), ...star(A, 66, 1, 'rose', { at: 2, until: 3 }), T(590, 180, 'in at A: $\\tfrac14I$ in each link', 2, { col: 'rose', px: 22 }),
            ...away(B, 0, 'blue', { at: 4, until: 6 }), ...star(B, 66, 0, 'blue', { at: 5, until: 6 }), T(590, 235, 'out at B: $\\tfrac14I$ in each link', 5, { col: 'blue', px: 22 }),
            { t: 'arrow', x1: 264, y1: 300, x2: 316, y2: 300, col: 'lime', w: 7, at: 8 }, ...away(A, 1, 'rose', { at: 6, until: 8 }), ...away(B, 0, 'blue', { at: 6, until: 8 }), T(590, 305, 'both: $\\tfrac14I + \\tfrac14I = \\tfrac12I$', 8, { col: 'lime', px: 22 }), T(590, 375, '$V = \\tfrac12I\\times R$', 9, { px: 22 }), T(590, 430, '$R_{AB} = \\tfrac12R$', 10, { col: 'lime', px: 26 }),
            { t: 'flow', pts: [A, B], speed: 50, n: 2, col: 'lime', at: 8 } ] },
        { k: 'q', q: 'In the endless net, you cut out the link between neighbours A and B. The resistance between A and B is now',
          qn: 'In the endless net, take a pair of cutters to the link between A and B, and remove it. What is the resistance between A and B now?',
          o: ['$\\tfrac34R$', '$R$', '$2R$', 'infinite'], c: 1, a: '$R$',
          fig: [...net(630, 220, 4, 4, 70).filter((_, i) => i !== 5), { t: 'line', x1: 595, y1: 290, x2: 700, y2: 290, col: 'dim', w: 2.4 }, { t: 'line', x1: 770, y1: 290, x2: 875, y2: 290, col: 'dim', w: 2.4 }, dot([700, 290], 'rose'), dot([770, 290], 'blue'), T(684, 268, 'A', null, { al: 'c', col: 'rose' }), T(788, 268, 'B', null, { al: 'c', col: 'blue' })],
          w: ['Before the cut: the link $R$ in parallel with all the rest, $X$, made $\\tfrac12R$', '$\\dfrac1X = \\dfrac2R - \\dfrac1R = \\dfrac1R$, so $X = R$', 'Not infinite: there are still endless ways round'],
          an: 'It is R. The link and everything else, side by side, made a half R. Two equal resistors do that. So the whole of the rest of infinity is worth exactly one more link.' } ] },

      { t: 'A ladder with itself inside', sub: 'And one trick for awkward bridges', s: [
        { k: 'draw', h: 'Cover the first section',
          n: "Here's a ladder. One ohm along, two ohms down, and the same again, for ever. You can't begin at the far end, because there isn't one. So cover up the first section with your hand. Now what do you see? One ohm along, two ohms down, for ever. It's the same ladder. So if the whole thing is x, what's left is x too. And now it's just three resistors.",
          items: [ ...[0, 1, 2, 3, 4].flatMap(i => [res([70 + 150 * i, 190], [170 + 150 * i, 190], 0), wire([[170 + 150 * i, 190], [220 + 150 * i, 190]], 0), res([195 + 150 * i, 220], [195 + 150 * i, 330], 0, 'gold'), wire([[195 + 150 * i, 190], [195 + 150 * i, 220]], 0, 'gold'), wire([[195 + 150 * i, 330], [195 + 150 * i, 360]], 0, 'gold')]), wire([[70, 360], [820, 360]], 0), T(880, 275, 'for ever', 1, { al: 'c', col: 'dim' }), T(120, 160, '$1\\,\\Omega$', 1, { al: 'c', until: 3 }), T(212, 275, '$2\\,\\Omega$', 1, { col: 'gold', until: 3 }), T(292, 160, '$1\\,\\Omega$', 4, C), T(362, 275, '$2\\,\\Omega$', 4, { col: 'gold' }),
            ...Array.from({ length: 24 }, (_, i) => ({ t: 'line', x1: '-250+306*(1-exp(-1.1*t))', x2: '-50+306*(1-exp(-1.1*t))', y1: 148 + 10 * i, y2: 148 + 10 * i, col: '#2c5648', w: 14, at: 3, dur: .1 })), T(154, 262, 'covered', 3.5, { al: 'c', col: 'dim' }),
            { t: 'brace', x1: 262, y1: 392, x2: 830, y2: 392, at: 6 }, T(546, 420, 'still $x$', 6, { al: 'c', col: 'lime', px: 24 }), T(560, 480, '$x = 1 + \\dfrac{2x}{2+x}$', 7, { al: 'c', col: 'lime', px: 25 }) ] },
        { k: 'calc', h: 'The ladder that halves', q: 'The ladder has $1\\,\\Omega$ along and $2\\,\\Omega$ down. Find its resistance. Put $16\\,\\text{V}$ across the front: what is the voltage across the fourth rung?',
          qn: 'So find x. Then put sixteen volts across the front. What is the voltage across the fourth rung?',
          fig: [wire([[590, 210], [630, 210]]), res([630, 210], [730, 210]), wire([[730, 210], [860, 210], [860, 250]]), res([780, 240], [780, 350], null, 'gold'), wire([[780, 210], [780, 240]], null, 'gold'), wire([[780, 350], [780, 380]], null, 'gold'), { t: 'rect', x: 830, y: 250, w: 60, h: 90, col: 'lime', fill: 'rgba(160,210,90,.15)' }, T(860, 295, '$x$', null, { al: 'c', col: 'lime', px: 26 }), wire([[860, 340], [860, 380], [590, 380]]), T(680, 178, '$1\\,\\Omega$', null, C), T(750, 295, '$2\\,\\Omega$', null, { al: 'r', col: 'gold' }), T(588, 295, '$16\\,\\text{V}$', null, { al: 'l', col: 'rose' }) ],
          steps: [
            { s: '$x(2+x) = (2+x) + 2x$, so $x^2 - x - 2 = 0$', why: 'multiply by $2+x$', n: 'Multiply out, and you get x squared minus x minus two equals nought.' },
            { s: '$(x-2)(x+1) = 0$, so $x = 2\\,\\Omega$', why: '$-1$ solves the algebra, not the circuit', n: "So x is two, or minus one. If you ever build the minus one, let me know. It's two ohms." },
            { s: 'Rung and rest: $2\\parallel2 = 1\\,\\Omega$, in series with $1\\,\\Omega$', why: 'an equal share of the voltage', n: 'At the first rung, two ohms and two ohms side by side make one. In series with one. So the voltage is shared equally, and it halves.' },
            { s: '$16 \\to 8 \\to 4 \\to 2 \\to 1\\,\\text{V}$', why: 'every section does the same', n: 'And it halves again at each section. Eight, four, two, one volt. Chips use this kind of ladder to turn binary numbers into voltages.' } ] },
        { k: 'q', q: 'An endless ladder has $3\\,\\Omega$ along and $6\\,\\Omega$ down. Its resistance is',
          qn: 'Your turn. An endless ladder has three ohms along and six ohms down. What is its resistance?',
          o: ['$6\\,\\Omega$', '$9\\,\\Omega$', '$6.6\\,\\Omega$', '$3\\,\\Omega$'], c: 0, a: '$x^2 - 3x - 18 = 0$, so $x = 6\\,\\Omega$',
          fig: [wire([[590, 230], [610, 230]]), res([610, 230], [690, 230]), wire([[690, 230], [760, 230]]), res([760, 230], [840, 230]), wire([[840, 230], [910, 230]]), res([725, 260], [725, 350], null, 'gold'), res([875, 260], [875, 350], null, 'gold'), ...[725, 875].flatMap(x => [wire([[x, 230], [x, 260]], null, 'gold'), wire([[x, 350], [x, 380]], null, 'gold')]), wire([[590, 380], [910, 380]]), T(650, 198, '$3\\,\\Omega$', null, C), T(752, 305, '$6\\,\\Omega$', null, { col: 'gold' })],
          w: ['$x = 3 + \\dfrac{6x}{6+x}$ gives $(x-6)(x+3) = 0$', '$9$ stops after one section, $6.6$ after two', '$3$ is the other root with its minus sign lost'],
          an: 'Six ohms. One section alone would be nine. Two would be six point six. Each new section brings it down towards six.' },
        { k: 'draw', h: 'When there is no symmetry left',
          n: "Some bridges have no mirror and no balance. Then you need one more tool. Take three resistors in a triangle, and swap them for three that meet in the middle. For three equal ones, each arm is a third. Look at what happens here. Two plus four, beside two plus ten. Six and twelve side by side make four. Add the first two, and it's six ohms.",
          items: [
            ...[[0, 'ink']].flatMap(() => [res([70, 300], [210, 180], 0, 'rose'), res([70, 300], [210, 420], 0, 'rose'), res([210, 180], [210, 420], 0, 'rose'), res([210, 180], [380, 300], 0), res([210, 420], [380, 300], 0)]), dot([70, 300], 'ink', 0, 7), dot([380, 300], 'ink', 0, 7), T(48, 300, 'A', 0, { al: 'r' }), T(398, 300, 'B', 0), T(118, 216, '$6$', 0, { al: 'c', col: 'rose' }), T(118, 386, '$6$', 0, { al: 'c', col: 'rose' }), T(240, 300, '$6$', 0, { al: 'c', col: 'rose' }), T(316, 214, '$4$', 0, C), T(316, 388, '$10$', 0, C), T(225, 480, 'all in ohms', 0, { al: 'c', col: 'dim', px: 18 }),
            { t: 'arrow', x1: 440, y1: 300, x2: 500, y2: 300, col: 'dim', w: 4, at: 2 },
            res([555, 300], [660, 300], 2, 'lime'), res([660, 300], [740, 180], 2, 'lime'), res([660, 300], [740, 420], 2, 'lime'), res([740, 180], [890, 300], 2), res([740, 420], [890, 300], 2), dot([555, 300], 'ink', 2, 7), dot([890, 300], 'ink', 2, 7), T(538, 300, 'A', 2, { al: 'r' }), T(908, 300, 'B', 2), T(608, 268, '$2$', 3, { al: 'c', col: 'lime' }), T(674, 226, '$2$', 3, { al: 'c', col: 'lime' }), T(674, 378, '$2$', 3, { al: 'c', col: 'lime' }), T(838, 214, '$4$', 2, C), T(838, 388, '$10$', 2, C),
            T(640, 480, '$2 + (6\\parallel12) = 6\\,\\Omega$', 6, { al: 'c', col: 'lime', px: 24 }) ] } ] },

      { t: 'Slice it', sub: 'Cones, foil and the ground', s: [
        { k: 'draw', h: 'A cone with its tip cut off',
          n: "Rho L over A is for a wire that's the same all the way along. What about this, a cone with its tip cut off? Slice it. A thin slice has just one radius. Its resistance is rho d x over pi r squared. The slices are in series, so add them up. The thinnest third does most of the work. And the sum comes out tidy: rho L over pi a b. It treats the current as going straight along, so keep it for a gentle taper.",
          items: [
            { t: 'path', pts: [[90, 260], [460, 200], [460, 380], [90, 320]], close: true, col: 'blue', w: 3, fill: WB, at: 1 }, T(90, 346, '$a$', 1, { al: 'c', col: 'blue', px: 22 }), T(474, 290, '$b$', 1, { col: 'blue', px: 22 }), { t: 'brace', x1: 460, y1: 408, x2: 90, y2: 408, at: 1 }, T(275, 442, '$L$', 1, C),
            { t: 'line', x1: `90+370*${SL}`, x2: `90+370*${SL}`, y1: `260-60*${SL}`, y2: `320+60*${SL}`, col: 'gold', w: 9, at: 2 }, T(230, 150, '$dR = \\dfrac{\\rho\\,dx}{\\pi r^2}$', 4, { al: 'c', col: 'gold', px: 22 }),
            { t: 'graph', x: 580, y: 170, w: 310, h: 200, xr: [0, 1], yr: [0, 1.1], fns: [{ f: '1/(1+2*x)^2', col: 'gold' }], xt: [[.333, 'L/3'], [1, 'L']], trace: { f: 0, x: SL }, at: 2, dur: 1 }, T(592, 142, 'resistance of each slice', 2, { px: 17, col: 'dim' }),
            T(660, 460, '$R = \\dfrac{\\rho L}{\\pi ab}$', 7, { al: 'c', col: 'lime', px: 28 }) ] },
        { k: 'tip', warn: true, h: 'Not the average radius', wrong: 'Use the average radius, $\\tfrac12(a+b)$.', strikeAt: 2,
          p: 'From $2\\,\\text{mm}$ to $4\\,\\text{mm}$ it gives $11\\%$ too little. The thin end costs more than the thick end saves. Use $\\sqrt{ab}$.',
          n: "You'll be tempted to take the average radius. It feels fair. It's wrong. From two millimetres to four, you'd be eleven per cent too low, because the thin end costs more than the thick end saves. The radius that works is root a b." },
        { k: 'q', q: 'Two squares are cut from one sheet of foil. One has sides of $1\\,\\text{cm}$, the other $1\\,\\text{m}$. Each is measured from one edge to the opposite edge. Compared with the small one, the large one has',
          qn: 'Two squares are cut from one sheet of foil. One is a centimetre wide and the other is a metre wide. You measure each from one edge to the opposite edge. How does the large one compare?',
          o: ['$100$ times the resistance', '$\\tfrac1{100}$ of the resistance', 'the same resistance', '$\\tfrac1{10\\,000}$ of the resistance'], c: 2, a: 'The same: $R = \\dfrac{\\rho s}{st} = \\dfrac\\rho t$',
          fig: [{ t: 'rect', x: 610, y: 340, w: 46, h: 46, col: 'blue', fill: WB }, { t: 'rect', x: 710, y: 206, w: 180, h: 180, col: 'blue', fill: WB }, { t: 'arrow', x1: 582, y1: 363, x2: 606, y2: 363, col: 'rose' }, { t: 'arrow', x1: 674, y1: 296, x2: 706, y2: 296, col: 'rose' }, T(633, 412, '$1\\,\\text{cm}$', null, C), T(800, 412, '$1\\,\\text{m}$', null, C)],
          w: ['$100$ times as long, and $100$ times as wide', 'The side cancels: only the thickness $t$ is left', 'A hundred times more is the length alone; a hundred times less is the width alone'],
          an: "The same. It's a hundred times as long, but a hundred times as wide as well. Engineers quote films in ohms per square, and never say how big the square is." },
        { k: 'draw', h: 'Why a cow should fear the ground',
          n: "Now let the current spread. Lightning hits flat ground, and heads off in every direction. So the slices are half-spheres, and they keep growing. Add them up from radius a outwards, and you get rho over two pi a. The ground goes on for ever. Its resistance doesn't. Near the strike the voltage falls steeply. Here's a cow, with its front feet nearer than its back feet. That can be thousands of volts, with the heart in between. So in a storm, keep your feet together.",
          items: [
            { t: 'line', x1: 40, y1: 260, x2: 620, y2: 260, col: 'ink', w: 4, at: 0 }, { t: 'path', pts: [[176, 120], [200, 170], [180, 180], [206, 222], [192, 226], [200, 256]], col: 'gold', w: 5, at: 1 }, ...[[1, 0], [.87, .5], [.5, .87], [0, 1], [-.5, .87]].map(([a, b]) => ({ t: 'flow', pts: [[200, 262 + 2], [200 + 230 * a * (a < 0 ? .6 : 1), 264 + 225 * b * (a < 0 ? .8 : 1)]], speed: 55, n: 6, col: 'gold2', at: 1 })),
            ...[28, 56, 95, 145].map((r, i) => ({ t: 'path', pts: half(200, 262, r), col: 'blue', w: i ? 2.2 : 4, at: 2 + i * .2 })), T(700, 134, '$dR = \\dfrac{\\rho\\,dr}{2\\pi r^2}$', 2, { al: 'l', col: 'blue', px: 21 }), T(700, 226, '$R = \\dfrac{\\rho}{2\\pi a}$', 3, { al: 'l', col: 'lime', px: 25 }),
            { t: 'art', x: 470, y: 260, paths: [{ d: 'M-50 0L-50 -60Q-50 -92 -20 -94L60 -94Q84 -92 84 -60L84 0L72 0L70 -44L-34 -44L-38 0Z', fill: 'ink' }, { d: 'M-44 -80L-82 -106L-104 -92L-98 -76L-60 -58Z', fill: 'ink' }, { d: 'M84 -84Q100 -70 96 -36', col: 'ink', w: 3 }], at: 7 },
            T(428, 290, '$r_1$', 7, { al: 'c', col: 'rose' }), T(550, 290, '$r_2$', 7, { al: 'c', col: 'rose' }),
            { t: 'graph', x: 700, y: 290, w: 200, h: 150, xr: [0, 10], yr: [0, 1.1], fns: [{ f: '1/(x+0.00001)', col: 'rose', from: .95, to: 10 }], trace: { f: 0, x: '5.5-4.4*cos(0.5*t)' }, at: 6 }, T(740, 300, 'voltage', 6, { px: 17, col: 'dim' }), T(905, 466, 'distance', 6, { px: 17, al: 'r', col: 'dim' }),
            T(460, 470, '$V = \\dfrac{\\rho I}{2\\pi}\\left(\\dfrac1{r_1} - \\dfrac1{r_2}\\right)$', 8, { al: 'c', col: 'rose', px: 21 }) ] } ] },

      { t: 'Real batteries and real lamps', sub: 'Cells to share out, and a graph', s: [
        { k: 'draw', h: 'Twenty-four cells, one heater',
          n: "You've got twenty-four cells, and a one ohm heater. Each cell gives one and a half volts, and has one and a half ohms inside it. How should you join them? All in one row gives thirty-six volts, and thirty-six ohms inside. You'd get less than one watt, and very warm cells. All side by side gives hardly any resistance, but only one and a half volts. That's two watts. The best is somewhere between, and the curve has a clear top.",
          items: [ ...[0, 1, 2, 3, 4, 5].flatMap(j => [0, 1, 2, 3].map(i => ({ t: 'circuit', parts: [{ t: 'cell', a: [90 + 80 * i, 150 + 50 * j], b: [170 + 80 * i, 150 + 50 * j] }], col: 'gold', at: 0 }))), wire([[90, 150], [90, 400]], 2), wire([[410, 150], [410, 400]], 2), T(250, 450, 'four in a row, six rows: one way of many', 2, { al: 'c', col: 'dim', px: 18 }),
            { t: 'graph', x: 530, y: 170, w: 360, h: 250, xr: [0, 25], yr: [0, 10], fns: [{ f: '2.25*x^2/(1+x^2/16)^2', col: 'lime' }], xt: [[1, '1'], [4, '4'], [12, '12'], [24, '24']], yt: [[2, '2'], [9, '9']], trace: { f: 0, x: '12.5+11.5*cos(0.3*t)' }, at: 3, dur: 1.4 }, T(545, 142, 'power in the heater / W', 3, { px: 17, col: 'dim' }), T(905, 466, 'cells in each row', 3, { px: 17, al: 'r', col: 'dim' }), T(830, 345, 'one row', 4, { al: 'c', col: 'rose', px: 18 }), T(590, 395, 'side by side', 5, { al: 'l', col: 'rose', px: 18 }) ] },
        { k: 'calc', h: 'Share them out', q: '$24$ cells, each $1.5\\,\\text{V}$ and $1.5\\,\\Omega$. The heater is $1.0\\,\\Omega$. Find the best arrangement and the power.',
          qn: 'Put n cells in each row, and m rows side by side. Find the best arrangement, and the power.',
          fig: [...[0, 1, 2].flatMap(j => [res([690, 200 + 56 * j], [770, 200 + 56 * j], null, 'gold'), { t: 'circuit', parts: [{ t: 'cell', a: [610, 200 + 56 * j], b: [690, 200 + 56 * j] }], col: 'gold' }, wire([[770, 200 + 56 * j], [880, 200 + 56 * j]], null, 'gold')]), wire([[610, 200], [610, 410], [700, 410]]), res([700, 410], [800, 410], null, 'rose'), wire([[800, 410], [880, 410], [880, 200]]), T(750, 442, '$1.0\\,\\Omega$', null, { al: 'c', col: 'rose' }), T(745, 166, 'each row: $nE$ and $nr$', null, { al: 'c', col: 'gold', px: 19 })],
          steps: [
            { s: 'Match: $\\dfrac{nr}{m} = R$, so $\\dfrac nm = \\dfrac23$', why: 'most power when the inside equals the load', n: 'You get the most power when the resistance inside equals the load. So n times one point five over m is one. n over m is two thirds.' },
            { s: '$nm = 24$, so $n^2 = 16$: $4$ in a row, $6$ rows', why: 'every cell is used', n: 'And n times m is twenty-four. So n squared is sixteen. Four in a row, and six rows.' },
            { s: '$E = 6.0\\,\\text{V}$, $r = 1.0\\,\\Omega$, $I = \\dfrac{6.0}{2.0} = 3.0\\,\\text{A}$', why: 'four cells of emf; six rows share the resistance', n: 'That gives six volts, with one ohm inside. Six over two is three amps.' },
            { s: '$P = 3.0^2\\times1.0 = 9.0\\,\\text{W}$', why: 'check: $24\\times\\dfrac{E^2}{4r} = 24\\times0.375 = 9.0$', n: "Nine watts. Check it: one cell alone can give at most nought point three seven five of a watt, and twenty-four of those is nine. So nobody can do better." } ] },
        { k: 'q', q: 'A $12.6\\,\\text{V}$ car battery ($0.02\\,\\Omega$) is joined plus to plus, minus to minus, with a flat one of $11.4\\,\\text{V}$ ($0.03\\,\\Omega$). The current is',
          qn: 'A good car battery gives twelve point six volts, with nought point nought two ohms inside. You join it, plus to plus, with a flat one of eleven point four volts and nought point nought three ohms. What current flows?',
          o: ['$0\\,\\text{A}$', '$480\\,\\text{A}$', '$630\\,\\text{A}$', '$24\\,\\text{A}$'], c: 3, a: '$\\dfrac{12.6 - 11.4}{0.05} = 24\\,\\text{A}$',
          fig: [{ t: 'circuit', parts: [{ t: 'battery', a: [640, 350], b: [640, 430] }, { t: 'battery', a: [840, 350], b: [840, 430] }], col: 'gold' }, wire([[640, 350], [640, 310], [840, 310], [840, 350]]), wire([[640, 430], [640, 460], [840, 460], [840, 430]]), T(640, 486, '$12.6\\,\\text{V}$', null, { px: 18, al: 'c' }), T(840, 486, '$11.4\\,\\text{V}$', null, { px: 18, al: 'c' })],
          w: ['Round the loop the two emfs push against each other', '$480$ adds them: that is what happens if you join them the wrong way round', '$630$ forgets the flat battery altogether'],
          an: "Twenty-four amps. The emfs oppose each other, so only the difference counts. Join them the wrong way round and it's four hundred and eighty. Please don't." },
        { k: 'draw', h: 'A lamp that will not obey',
          n: "Last tool. A lamp isn't ohmic. As it heats up, its resistance climbs, so its graph bends over. Put it in series with eight ohms and a twelve volt battery. What's the current? If the lamp takes V, the resistor gets twelve minus V. That gives a straight line on the same graph. The lamp has to be on its curve. The circuit has to be on the line. So it's here: four volts, and one amp. Turn the battery down, and the line slides in.",
          items: [
            { t: 'graph', x: 90, y: 150, w: 480, h: 300, xr: [0, 13], yr: [0, 1.95], fns: [{ f: '0.5*sqrt(x)', col: 'gold' }], xt: [[4, '4'], [8, '8'], [12, '12']], yt: [[.5, '0.5'], [1, '1.0'], [1.5, '1.5']], at: 1, dur: 1.4 }, T(104, 128, '$I$ / A', 1, { px: 18, col: 'dim' }), T(585, 492, '$V$ across the lamp / V', 1, { px: 18, al: 'r', col: 'dim' }), T(500, 168, 'lamp', 2, { al: 'c', col: 'gold' }),
            { t: 'line', x1: 90, y1: 450 - 1.5 * 300 / 1.95, x2: 90 + 12 * 480 / 13, y2: 450, col: 'blue', w: 4, at: 6, until: 10 }, { t: 'line', x1: gx('0'), y1: gy(`${E}/8`), x2: gx(E), y2: gy('0'), col: 'blue', w: 4, at: 10, dur: .1 }, T(400, 332, '$I = \\dfrac{12 - V}{8}$', 6, { col: 'blue', px: 20, until: 10 }),
            dot([90 + 4 * 480 / 13, 450 - 300 / 1.95], 'lime', 9, 9, { until: 10 }), { t: 'mover', x: gx(VL), y: gy(`0.5*sqrt(${VL})`), r: 9, trail: 0, col: 'lime', at: 10 },
            { t: 'circuit', parts: [{ t: 'battery', a: [660, 260], b: [660, 340] }, { t: 'res', a: [720, 200], b: [830, 200] }, { t: 'lamp', a: [880, 260], b: [880, 340] }, { t: 'wire', a: [660, 260], b: [660, 200] }, { t: 'wire', a: [660, 200], b: [720, 200] }, { t: 'wire', a: [830, 200], b: [880, 200] }, { t: 'wire', a: [880, 200], b: [880, 260] }, { t: 'wire', a: [880, 340], b: [880, 400] }, { t: 'wire', a: [880, 400], b: [660, 400] }, { t: 'wire', a: [660, 400], b: [660, 340] }], at: 3 }, T(690, 300, '$12\\,\\text{V}$', 3), T(775, 168, '$8\\,\\Omega$', 3, C), T(848, 300, '$V$', 5, { al: 'r', col: 'gold' }), T(770, 450, 'at $12\\,\\text{V}$: $4.0\\,\\text{V}$, $1.0\\,\\text{A}$', 9, { al: 'c', col: 'lime', px: 22 }) ] } ] },

      { t: 'Olympiad corner and exam practice', sub: 'The net in a box, and eight marks', s: [
        { k: 'tip', h: 'Round 1: name the mirror',
          p: '"By symmetry" earns little. Write: by reflection in the plane half-way between A and C, these corners are at $\\tfrac12V$. Keep $R$ as a letter to the end, then let one resistor go to zero and see if your answer still makes sense.',
          n: "In Round 1 your words carry marks. Don't just write, by symmetry. Say which mirror, and what it does to A and to C. Keep letters until the last line, then push one resistor to nought and see if the answer still makes sense." },
        { k: 'draw', h: 'The net trick in a box',
          n: "The current needs somewhere to go. It doesn't have to be infinity. Take the cube. Push I in at A, and take a seventh of it out at each of the other seven corners. Three edges leave A, all alike, so each carries a third. Now take I out at B, next door, and push a seventh in at each of the others. Edge A B carries a third again. Add the two. Six corners cancel. Eight sevenths of I goes in at A, and two thirds goes along the edge.",
          items: [ ...edges(K, 0), ...['C', 'D', 'E', 'F', 'G', 'H'].map(k => dot(K[k], 'dim', 0, 6)), dot(K.A, 'rose', 0, 10), dot(K.B, 'blue', 0, 10), T(K.A[0] - 24, K.A[1] + 20, 'A', 0, { al: 'c', col: 'rose', px: 24 }), T(K.B[0] - 10, K.B[1] + 30, 'B', 0, { al: 'c', col: 'blue', px: 24 }),
            { t: 'arrow', x1: 40, y1: 440, x2: 106, y2: 440, col: 'rose', w: 5, at: 3, until: 5 }, ...['B', 'C', 'D', 'E', 'F', 'G', 'H'].map(k => ({ t: 'arrow', x1: K[k][0] + .3 * OUT[k][0], y1: K[k][1] + .3 * OUT[k][1], x2: K[k][0] + OUT[k][0], y2: K[k][1] + OUT[k][1], col: 'rose', w: 3, hs: 9, at: 3, until: 5 })), ...['B', 'D', 'E'].map(k => ({ t: 'flow', pts: [K.A, K[k]], speed: 50, n: 4, col: 'rose', at: 4, until: 5 })),
            { t: 'arrow', x1: 322, y1: 440, x2: 388, y2: 440, col: 'blue', w: 5, at: 5, until: 7 }, ...['A', 'C', 'D', 'E', 'F', 'G', 'H'].map(k => ({ t: 'arrow', x1: K[k][0] + OUT[k][0], y1: K[k][1] + OUT[k][1], x2: K[k][0] + .3 * OUT[k][0], y2: K[k][1] + .3 * OUT[k][1], col: 'blue', w: 3, hs: 9, at: 5, until: 7 })), ...['A', 'C', 'F'].map(k => ({ t: 'flow', pts: [K[k], K.B], speed: 50, n: 4, col: 'blue', at: 5.5, until: 7 })),
            { t: 'arrow', x1: 40, y1: 440, x2: 106, y2: 440, col: 'lime', w: 6, at: 7 }, { t: 'arrow', x1: 322, y1: 440, x2: 388, y2: 440, col: 'lime', w: 6, at: 7 }, { t: 'flow', pts: [K.A, K.B], speed: 50, n: 4, col: 'lime', at: 7 },
            T(530, 170, 'in at A: edge AB has $\\tfrac13I$', 4, { col: 'rose', px: 22 }), T(530, 220, 'out at B: edge AB has $\\tfrac13I$', 6, { col: 'blue', px: 22 }), T(530, 290, 'in and out: $I + \\tfrac17I = \\tfrac87I$', 9, { px: 22 }), T(530, 332, 'along AB: $\\tfrac23I$', 9, { px: 22 }), T(530, 430, '$R_{AB} = \\dfrac{\\tfrac23IR}{\\tfrac87I} = \\dfrac7{12}R$', 9.5, { col: 'lime', px: 24 }) ] },
        { k: 'tip', oly: true, h: 'One formula for every even net',
          p: 'If all $N$ corners look the same, and each has $z$ equal links, all alike, then neighbours have $R_{AB} = \\dfrac{2(N-1)}{zN}R$. Tetrahedron: $\\tfrac12R$. Cube: $\\tfrac7{12}R$. Endless square net: $\\tfrac12R$.',
          n: "Two thirds over eight sevenths is seven twelfths. And the same steps work for any net where all N corners are alike, with z equal links at each. Try it with four corners and three links. Then let N go to infinity, with four links, and you're back at the net with half an ohm." },
        { k: 'xq', ctx: 'A metal half-sphere of radius $a$ is buried with its flat face level with flat ground of resistivity $\\rho$. Current enters it and spreads out evenly in all directions. (In the style of Round 1.)',
          ctxn: 'A metal half-sphere of radius a is buried, with its flat face level with the ground. The ground has resistivity rho. Current enters the metal and spreads out evenly in all directions.',
          fig: [{ t: 'line', x1: 600, y1: 412, x2: 920, y2: 412, col: 'ink', w: 4 }, { t: 'path', pts: half(760, 414, 32), col: 'gold', fill: '#8a6a34', close: true, w: 3 }, { t: 'path', pts: half(760, 414, 60), col: 'blue', w: 2 }, { t: 'path', pts: half(760, 414, 86), col: 'blue', w: 2 }, { t: 'arrow', x1: 760, y1: 368, x2: 760, y2: 407, col: 'rose', w: 4 }, T(778, 386, '$I$', null, { col: 'rose' }), T(884, 456, '$\\rho$', null, { col: 'blue', px: 22 })],
          parts: [
            { q: 'Show that the resistance of the ground is $\\dfrac{\\rho}{2\\pi a}$.', qn: 'Show that the resistance of the ground is rho over two pi a.', m: 3,
              a: ['M1 Half-sphere, radius $r$, thickness $dr$: $dR = \\dfrac{\\rho\\,dr}{2\\pi r^2}$', 'M1 In series, so add from $r = a$ to infinity', 'A1 $R = \\dfrac{\\rho}{2\\pi}\\left[-\\dfrac1r\\right]_a^\\infty = \\dfrac{\\rho}{2\\pi a}$'],
              an: 'One mark for the resistance of a thin half-sphere. One for saying that they are in series, and adding from a to infinity. And one for the result.' },
            { q: 'Find it for $\\rho = 150\\,\\Omega\\,\\text{m}$ and $a = 0.30\\,\\text{m}$.', qn: 'Find its value for a resistivity of one hundred and fifty ohm metres, and a radius of nought point three metres.', m: 2,
              a: ['M1 $R = \\dfrac{150}{2\\pi\\times0.30}$', 'A1 $R = 80\\,\\Omega$ (79.6)'],
              an: 'One mark for putting the numbers in, and one for eighty ohms.' },
            { q: 'Lightning sends $12\\,\\text{kA}$ into it. Find the voltage between points $8.0\\,\\text{m}$ and $9.6\\,\\text{m}$ away.', qn: 'Lightning sends twelve thousand amps into it. Find the voltage between two points on the ground in line with it, eight and nine point six metres away.', m: 3,
              a: ['M1 $V = \\dfrac{\\rho I}{2\\pi}\\left(\\dfrac1{r_1} - \\dfrac1{r_2}\\right)$', 'M1 $\\dfrac{150\\times1.2\\times10^4}{2\\pi}\\times(0.1250 - 0.1042)$', 'A1 $V = 6.0\\times10^3\\,\\text{V}$'],
              w: 'Distances are from the centre of the half-sphere. Its own radius has dropped out.',
              an: 'The same sum, but between two distances. One mark for that, one for the numbers, and one for six thousand volts.' } ] },
        { k: 'sum', p: ['Name the mirror. Same potential means no current', 'Endless net: add two easy problems. $\\tfrac12R$', 'Endless ladder: the rest is $x$ again', 'Slice across the current: $R = \\rho L/\\pi ab$, $\\rho/2\\pi a$', 'Cells: match $nr/m$ to $R$. Lamps: curve meets line'],
          n: "So, look before you calculate. Find the mirror. Add two easy problems. Cover the first section. Slice across the current. And when a lamp won't obey, draw it. Now go and sketch a cube, and find the one pair of corners we haven't done." } ] },
    ],
  });
})();
