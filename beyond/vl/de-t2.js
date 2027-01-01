// Differential Equations, topic 2 — Two at once. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the moving state gold, calm and stable lime, what runs away or hunts rose, a second path blue.
(function () {
  const upTo = (T, a) => `((${a || 't'}+${T}-abs(${a || 't'}-${T}))/2)`, LINE = 0.01, TR = 'rgba(0,0,0,0)';
  const n4 = v => (+v.toFixed(4)).toString();
  // paths worked out step by step (Runge–Kutta), then drawn as curves; a closed one also becomes a formula in t (its Fourier series), so a dot can run along it
  const step = (f, s, h) => { const ad = (a, b, m) => a.map((v, i) => v + b[i] * m), a = f(s), b = f(ad(s, a, h / 2)), c = f(ad(s, b, h / 2)), d = f(ad(s, c, h)); return s.map((v, i) => v + h / 6 * (a[i] + 2 * b[i] + 2 * c[i] + d[i])); };
  const loop = (f, s0, g, speed, K, lin) => {   // one full turn: from s0 until g(s) next goes from below 0 to above it (lin: x gains 2 pi a turn)
    const h = 0.004, P = [s0]; let s = s0, on = false; for (let i = 0; i < 20000; i++) { const a = s; s = step(f, s, h); P.push(s); if (i > 50 && g(a) < 0 && g(s) >= 0) { on = true; break; } } if (!on) throw Error('no loop');
    const N = P.length - 1, W = 2 * Math.PI / (N * h), ser = j => { const A = (k, q) => { let u = 0; for (let i = 0; i < N; i++) u += (P[i][j] - (lin && !j ? 2 * Math.PI * i / N : 0)) * q(2 * Math.PI * k * i / N); return 2 * u / N; }; let o = n4(A(0, Math.cos) / 2); for (let k = 1; k <= K; k++) { const a = A(k, Math.cos), b = A(k, Math.sin); if (Math.abs(a) > 2e-4) o += `${a < 0 ? '-' : '+'}${n4(Math.abs(a))}*cos(${n4(k * W * speed)}*t)`; if (Math.abs(b) > 2e-4) o += `${b < 0 ? '-' : '+'}${n4(Math.abs(b))}*sin(${n4(k * W * speed)}*t)`; } return lin && !j ? `(${n4(W * speed)}*t+${o})` : `(${o})`; };
    return { pts: P.filter((_, i) => i % 12 === 0 || i === N), x: ser(0), y: ser(1) };
  };
  const on = (B, pts) => pts.map(([x, y]) => [B.x0 + B.sx * x, B.y0 - B.sy * y]), ex = (B, e) => `${B.x0}+${B.sx}*${e}`, ey = (B, e) => `${B.y0}-${B.sy}*${e}`;
  // the sea
  const FISH = 'M-13 0C-5 -9 9 -9 15 0C9 9 -5 9 -13 0ZM-11 0L-21 -8L-21 8Z', SHARK = 'M-58 0C-34 -20 20 -22 60 2C30 16 -20 18 -58 0ZM-4 -18L14 -44L22 -15ZM-54 0L-80 -24L-70 1L-78 22Z', BOAT = 'M-60 0L60 0L44 26L-46 26ZM-6 0L-6 -58M-6 -56L34 -14L-6 -14Z';
  const fish = (x, y, i, at, off) => ({ t: 'art', x: `${x}+16*sin(0.7*t+${i * 1.3})`, y: `${y}+5*sin(1.1*t+${i})`, paths: [{ d: FISH, fill: 'gold', col: 'gold', w: 1 }], at, ...(off != null ? { until: off } : {}) });
  const shark = (x, y, i, at) => ({ t: 'art', x: `${x}+26*sin(0.45*t+${i})`, y: `${y}+6*sin(0.8*t+${i})`, paths: [{ d: SHARK, fill: 'rose', col: 'rose', w: 1 }], at });
  // the spring under its own phase plane: both use the same x
  const SP = { x0: 360, y0: 255, sx: 66, sy: 66 }, SX = ex(SP, '1.8*cos(1.1*t)'), coil = Array.from({ length: 12 }, (_, i) => { const P = (k, e) => [`100+(${SX}-132)*${n4(k / 12)}`, 458 + (k === 0 || k === 12 ? 0 : k % 2 ? 13 : -13)], a = P(i), b = P(i + 1); return { t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: 'lime', w: 2.6, at: 0, dur: 0.3 }; });
  // two tanks: x = a e^-s + b e^-3s, y = a e^-s - b e^-3s
  const TK = { x0: 340, y0: 315, sx: 58, sy: 58 }, tank = (a, b, col, at) => ({ t: 'mover', x: ex(TK, `(${a}*exp(-0.45*t)+${b}*exp(-1.35*t))`), y: ey(TK, `(${a}*exp(-0.45*t)-(${b})*exp(-1.35*t))`), r: 7, col, trail: 12, at });
  // the pendulum, g/L = 1
  const PD = { x0: 660, y0: 310, sx: 66, sy: 60 }, pend = ([x, y]) => [y, -Math.sin(x)], swing = loop(pend, [1.3, 0], s => -s[1], 1.4, 7), big = loop(pend, [2.4, 0], s => -s[1], 1.4, 11), over = loop(pend, [-Math.PI, 1.3], s => s[0] - Math.PI, 1.1, 9, 1);
  const level = (E, a, b, sg) => on(PD, Array.from({ length: 81 }, (_, i) => { const x = a + (b - a) * i / 80; return [x, sg * Math.sqrt(Math.max(0, 2 * (E + Math.cos(x))))]; }));
  const bob = (x, y, col, at, off) => [{ t: 'arrow', x1: 190, y1: 300, x2: `190+135*sin${x}`, y2: `300+135*cos${x}`, col: 'dim', w: 5, hs: LINE, at, until: off, dur: 0.05 }, { t: 'mover', x: `190+135*sin${x}`, y: `300+135*cos${x}`, r: 17, col, at, until: off }];
  const wrap = x => `(${x}-6.28319*floor((${x}+3.14159)/6.28319))`, SEP = '(1.1*t)', sepX = `(2*atan((exp(${SEP})-exp(-${SEP}))/2))`, sepY = `(4/(exp(${SEP})+exp(-${SEP})))`;
  // foxes and rabbits
  const FR = { x0: 90, y0: 490, sx: 118, sy: 104 }, lv = ([x, y]) => [x * (1 - y), y * (x - 1)], LV = y0 => loop(lv, [1, y0], s => s[0] - 1, 0.9, 12), fox1 = LV(0.3), fox2 = LV(0.55), fox3 = LV(0.15);
  const bar = (x, e, col) => Array.from({ length: 10 }, (_, i) => ({ t: 'line', x1: x - 27 + 6 * i, y1: 440, x2: x - 27 + 6 * i, y2: `440-92*${e}`, col, w: 7, at: 2, dur: 0.05 }));
  // the sharks' answer: the balance point (1 + h, 1 - h) moves as the boats go
  const out = loop(([x, y]) => [x * (0.55 - y), y * (x - 1.45)], [1.45, 0.3], s => s[0] - 1.45, 1, 2);
  const SQ = { x0: 90, y0: 490, sx: 190, sy: 190 }, HH = `(0.45*(1-${upTo(5)}/5))`;

  BVL.add('de-t2', {
    title: 'Two at once',
    intro: 'When two things push each other, the state is a point in a plane and the equation is an arrow at every point. Two numbers then name the picture. With that you can read a pendulum, a war-time sea full of sharks, an epidemic and a heartbeat.',
    chapters: [
      { t: 'Fewer boats, more sharks', sub: 'A puzzle from the Adriatic', s: [
        { k: 'draw', h: 'Who gains when the fishing stops?',
          n: "In the First World War, far fewer boats fished the Adriatic Sea. The fish had peace at last. So you'd expect more of everything. But what went up was the share of sharks. The fish we eat lost out. A young biologist took the puzzle to a mathematician, Vito Volterra. The answer needs two equations that push each other, and one picture.",
          items: [
            { t: 'rect', x: 40, y: 200, w: 880, h: 315, col: TR, fill: 'rgba(140,200,255,.12)', at: 0, dur: 0.5 }, { t: 'line', x1: 40, y1: 200, x2: 920, y2: 200, col: 'blue', w: 4, at: 0 },
            ...[170, 420, 660, 850].map((x, i) => ({ t: 'art', x, y: `176+4*sin(1.3*t+${i})`, paths: [{ d: BOAT, col: 'ink', w: 3 }], at: 0, until: i === 1 ? undefined : 0.6 + i * 0.1 })),
            ...[[110, 260], [230, 320], [330, 250], [440, 340], [560, 262], [680, 330], [800, 255], [870, 345], [150, 430], [300, 470], [520, 460], [640, 420]].map(([x, y], i) => fish(x, y, i, 0, { 1: 3.2, 4: 3.5, 7: 3.8, 9: 4, 10: 4.2, 2: 4.4, 11: 4.6 }[i])),
            shark(250, 395, 0, 0), shark(700, 480, 2, 0), shark(470, 400, 4, 3), shark(820, 410, 1, 3.5), shark(600, 300, 5, 4),
            { t: 'text', x: 490, y: 150, s: 'fewer boats', px: 22, col: 'ink', at: 1 }, { t: 'text', x: 735, y: 150, s: 'more sharks', px: 22, col: 'rose', at: 3 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Draw the state of a system as a moving point', 'Name the picture from two eigenvalues', 'Read every motion of a pendulum from one drawing', 'Explain the sharks', 'Say when an epidemic peaks, and how many escape it', 'Tell a heartbeat from a circle'],
          n: 'That picture also holds pendulums, epidemics and your own heartbeat. We start with a spring.' },
      ] },

      { t: 'A state is a point', sub: 'The phase plane', s: [
        { k: 'draw', h: 'Place and speed, one dot',
          n: "A mass slides on a spring. What do you need to know to predict it? Where it is, and how fast it goes. Two numbers, so one point: place across, speed upwards. Now watch the dot above it. Far right, speed zero. Through the middle, fastest, going left. To and fro down here is round and round up there. This is the phase plane. Notice what is missing: time. It only runs along the curve.",
          items: [
            { t: 'line', x1: 100, y1: 425, x2: 100, y2: 482, col: 'ink', w: 5, at: 0 }, { t: 'line', x1: 100, y1: 482, x2: 570, y2: 482, col: 'dim', w: 2, at: 0 }, ...coil, { t: 'art', x: SX, y: 458, paths: [{ d: 'M-32 -22L32 -22L32 22L-32 22Z', fill: 'gold', col: 'gold2' }], at: 0, dur: 0.3 },
            { t: 'arrow', x1: 170, y1: 255, x2: 555, y2: 255, col: 'axis', w: 2, at: 2 }, { t: 'arrow', x1: 360, y1: 400, x2: 360, y2: 112, col: 'axis', w: 2, at: 2 }, { t: 'text', x: 565, y: 255, s: 'place $x$', px: 20, col: 'dim', at: 2.5 }, { t: 'text', x: 376, y: 116, s: 'speed $y$', px: 20, col: 'dim', at: 2.8 },
            { t: 'circle', x: 360, y: 255, r: 118.8, col: 'gold', w: 2, dash: [6, 7], at: 6 },
            { t: 'mover', x: SX, y: '255+66*1.8*sin(1.1*t)', r: 10, col: 'gold2', at: 0 },
            { t: 'text', x: 640, y: 150, s: 'far right: speed $0$', px: 22, at: 5 }, { t: 'text', x: 640, y: 192, s: 'middle: fastest', px: 22, at: 6 }, { t: 'text', x: 640, y: 325, s: 'the phase plane', px: 25, col: 'gold', at: 8 }, { t: 'text', x: 640, y: 370, s: 'no axis for time', px: 22, col: 'dim', at: 9 } ] },
        { k: 'eq', h: 'Two first-order equations',
          lines: ["x'' = -x", "y = x' \\;\\Rightarrow\\; \\begin{cases} x' = y\\\\ y' = -x\\end{cases}", "\\mathbf v' = A\\mathbf v, \\qquad A = \\begin{pmatrix}0&1\\\\-1&0\\end{pmatrix}"], box: 2, at: [0, 1, 3],
          note: 'At every point $(x,y)$ the equation gives one arrow, $(x\', y\')$.',
          n: 'On paper: x double prime is minus x. Give the speed its own letter, y. Then one second-order equation becomes two first-order ones. Write it with a matrix. So every point of the plane gets one arrow, and the state follows it.' },
        { k: 'draw', h: 'Look for the straight roads',
          n: "Now two tanks that leak into each other. Most paths bend. But two roads are straight: the eigenvectors. On one, the arrow points exactly along the line. So you slide in, like e to the minus t. On the other, also straight, but three times as quick. Every other path is a mix of the two. The quick part dies first. So they all swing round to the slow road, and come in along it.",
          items: [
            { t: 'phase', cx: 340, cy: 315, w: 520, hh: 370, A: [[-2, 1], [1, -2]], x: [-4.483, 4.483], y: [-3.19, 3.19], nx: 16, at: 0 }, { t: 'text', x: 610, y: 315, s: '$x$', col: 'dim', at: 0 }, { t: 'text', x: 352, y: 116, s: '$y$', col: 'dim', at: 0 },
            { t: 'line', x1: 340 - 185, y1: 315 + 185, x2: 340 + 185, y2: 315 - 185, col: 'lime', w: 4, at: 3 }, { t: 'line', x1: 340 - 185, y1: 315 - 185, x2: 340 + 185, y2: 315 + 185, col: 'rose', w: 4, at: 5 },
            { t: 'mover', x: ex(TK, '(3*exp(-0.45*t))'), y: ey(TK, '(3*exp(-0.45*t))'), r: 9, col: 'lime', at: 4 }, { t: 'mover', x: ex(TK, '(-3*exp(-1.35*t))'), y: ey(TK, '(3*exp(-1.35*t))'), r: 9, col: 'rose', at: 5.5 },
            { t: 'text', x: 650, y: 150, s: "$x' = -2x+y$", px: 23, col: 'gold', at: 0 }, { t: 'text', x: 650, y: 186, s: "$y' = x-2y$", px: 23, col: 'gold', at: 0 },
            { t: 'text', x: 650, y: 255, s: 'slow road: $e^{-t}$', px: 21, col: 'lime', at: 4 }, { t: 'text', x: 650, y: 360, s: 'quick road: $e^{-3t}$', px: 21, col: 'rose', at: 5.5 },
            tank(2, 2, 'gold', 6), tank(1, -2, 'blue', 6), tank(-2.5, -0.5, 'violet', 6), tank(-0.75, 2.25, 'gold2', 6), { t: 'text', x: 650, y: 440, s: 'a stable node', px: 24, at: 8 } ] },
        { k: 'calc', h: 'Two tanks', q: "$x' = -2x+y$, $\\;y' = x-2y$, starting at $(4,0)$. Find $x(t)$ and $y(t)$.",
          qn: 'X prime is minus two x plus y. Y prime is x minus two y. Start at four, zero. Find x and y.',
          fig: [ { t: 'phase', cx: 750, cy: 305, w: 320, hh: 300, A: [[-2, 1], [1, -2]], x: [-1, 4.6], y: [-2.6, 2.65], nx: 11 }, { t: 'text', x: 918, y: 306, s: '$x$', col: 'dim' }, { t: 'text', x: 656, y: 140, s: '$y$', col: 'dim' },
            { t: 'line', x1: 647.14, y1: 306.43, x2: 798, y2: 155.5, col: 'lime', w: 3, step: 1 }, { t: 'line', x1: 647.14, y1: 306.43, x2: 795, y2: 454.3, col: 'rose', w: 3, step: 1 },
            { t: 'path', pts: Array.from({ length: 81 }, (_, i) => { const u = i * 0.07, a = Math.exp(-u), b = Math.exp(-3 * u); return [647.14 + 57.14 * 2 * (a + b), 306.43 - 57.14 * 2 * (a - b)]; }), col: 'gold', w: 4, dur: 3, step: 3 }, { t: 'circle', x: 875.7, y: 306.43, r: 8, fill: 'gold', col: 'gold' } ],
          steps: [
            { s: '$(\\lambda+2)^2-1 = 0$: $\\;\\lambda = -1,\\,-3$', why: '$\\det(A-\\lambda I) = 0$', n: 'Find the eigenvalues. Lambda plus two, squared, is one. So lambda is minus one or minus three.' },
            { s: '$\\lambda = -1$: $(1,1)$. $\\quad\\lambda = -3$: $(1,-1)$', why: 'check: $A(1,1) = (-1,-1)$', n: 'The roads: one, one for minus one, and one, minus one for minus three.' },
            { s: '$(4,0) = 2\\,(1,1)+2\\,(1,-1)$', why: 'split the start into the two roads', n: 'Split the start into the two roads. Two of each.' },
            { s: '$x = 2e^{-t}+2e^{-3t}$ and $\\;y = 2e^{-t}-2e^{-3t}$', why: 'each part runs on its own clock', n: 'Each part fades on its own clock. And after a short while only the slow part is left, so x and y are nearly equal.' } ] },
      ] },

      { t: 'Only a handful of pictures', sub: 'Nodes, saddles, spirals and centres', s: [
        { k: 'draw', h: 'Two eigenvalues name the picture',
          n: 'For linear systems there are only a few pictures. Both eigenvalues negative: a node, everything comes in. One of each sign: a saddle. It comes in along one road, and is thrown out along the other. Complex, with a negative real part: a spiral in. The imaginary part says how fast it turns. Purely imaginary: a centre, closed curves for ever. Flip the signs, and the node and the spiral run outwards.',
          items: [
            ...[[135, [[-2, 1], [1, -2]], [[2.3, 0.3], [-0.6, 2.2], [-2.3, -1], [0.8, -2.2]], 5, 1, 'lime'], [365, [[1, 0], [0, -1]], [[0.15, 2.3], [-0.15, 2.3], [0.15, -2.3], [-0.15, -2.3]], 2.8, 2, 'rose'], [595, [[-0.25, -1], [1, -0.25]], [[2.3, 0], [-2.3, 0]], 14, 4, 'gold'], [825, [[0, 1], [-1, 0]], [[1, 0], [1.9, 0]], 6.4, 6, 'blue']].map(([cx, A, st, T, at, col]) => ({ t: 'phase', cx, cy: 235, w: 205, hh: 205, A, x: [-2.5, 2.5], y: [-2.5, 2.5], nx: 9, T, dur: 7, heads: 1, go: at + 0.5, starts: st.map(q => [...q, col]), at })),
            { t: 'text', x: 135, y: 370, s: 'node', al: 'c', px: 24, col: 'lime', at: 1 }, { t: 'text', x: 135, y: 408, s: '$-1,\\,-3$', al: 'c', px: 20, at: 1 },
            { t: 'text', x: 365, y: 370, s: 'saddle', al: 'c', px: 24, col: 'rose', at: 2 }, { t: 'text', x: 365, y: 408, s: '$1,\\,-1$', al: 'c', px: 20, at: 2 },
            { t: 'text', x: 595, y: 370, s: 'spiral', al: 'c', px: 24, col: 'gold', at: 4 }, { t: 'text', x: 595, y: 408, s: '$-\\tfrac14\\pm i$', al: 'c', px: 20, at: 4 },
            { t: 'text', x: 825, y: 370, s: 'centre', al: 'c', px: 24, col: 'blue', at: 6 }, { t: 'text', x: 825, y: 408, s: '$\\pm i$', al: 'c', px: 20, at: 6 },
            { t: 'text', x: 480, y: 475, s: 'real part: in or out.  Imaginary part: turning', al: 'c', px: 22, col: 'dim', at: 7 } ] },
        { k: 'draw', h: 'A map of all of them',
          n: 'You do not even need the eigenvalues. Take the trace, which is their sum, and the determinant, which is their product. Below the line, the product is negative: saddles. Above the parabola, they are complex, and it turns. Left is in, right is out. Now put a spring on this map, and turn up the friction. No friction: a centre. A little: it spirals. And past the parabola it stops swinging, and only creeps.',
          items: [
            { t: 'arrow', x1: 60, y1: 370, x2: 610, y2: 370, col: 'axis', w: 2, at: 1 }, { t: 'arrow', x1: 335, y1: 500, x2: 335, y2: 112, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 606, y: 396, s: 'trace $T$', al: 'r', px: 20, col: 'dim', at: 1 }, { t: 'text', x: 350, y: 118, s: 'determinant $D$', px: 20, col: 'dim', at: 1.5 },
            { t: 'rect', x: 62, y: 372, w: 540, h: 128, col: TR, fill: 'rgba(246,165,138,.13)', at: 2, dur: 0.6 }, { t: 'text', x: 190, y: 440, s: 'saddles', al: 'c', px: 24, col: 'rose', at: 2 },
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => { const T = -3.95 + 7.9 * i / 60; return [335 + 66 * T, 370 - 60 * T * T / 4]; }), col: 'gold', w: 3.4, at: 3 }, { t: 'text', x: 250, y: 205, s: 'spirals in', al: 'c', px: 21, col: 'gold', at: 4 }, { t: 'text', x: 422, y: 205, s: 'spirals out', al: 'c', px: 21, col: 'gold', at: 4 }, { t: 'text', x: 112, y: 342, s: 'nodes in', al: 'c', px: 21, col: 'lime', at: 4.4 }, { t: 'text', x: 548, y: 342, s: 'nodes out', al: 'c', px: 21, col: 'lime', at: 4.6 },
            { t: 'mover', x: `335-205*${upTo(9)}/9`, y: 310, r: 10, col: 'blue', trail: 10, at: 6 },
            { t: 'text', x: 640, y: 160, s: '$T = a+d = \\lambda_1+\\lambda_2$', px: 21, at: 1 }, { t: 'text', x: 640, y: 205, s: '$D = ad-bc = \\lambda_1\\lambda_2$', px: 21, at: 1.5 }, { t: 'text', x: 640, y: 270, s: 'turns when $T^2 < 4D$', px: 21, col: 'gold', at: 3 },
            { t: 'text', x: 640, y: 350, s: "$x''+c\\,x'+x = 0$", px: 21, col: 'blue', at: 5 }, { t: 'text', x: 640, y: 395, s: '$T = -c$, $\\;D = 1$', px: 21, col: 'blue', at: 5.5 }, { t: 'text', x: 640, y: 440, s: '$c = 2$: critical', px: 21, col: 'blue', at: 8 } ] },
        { k: 'q', q: "$x' = -x-4y$, $\\;y' = x-y$. The origin is a",
          qn: 'X prime is minus x minus four y. Y prime is x minus y. What is the origin?',
          o: ['stable node', 'spiral in', 'saddle', 'centre'], c: 1, a: 'A spiral in: $\\lambda = -1\\pm2i$',
          w: ['$T = -2$, $\\;D = (-1)(-1)-(-4)(1) = 5$', '$T^2-4D = 4-20 < 0$: it turns, and $T < 0$ takes it in', 'Saddle comes from $D = 1-4 = -3$, a lost minus sign; a centre needs $T = 0$'],
          an: 'A spiral in. The trace is minus two. The determinant is one plus four: five. Four is less than twenty, so it turns, and the negative trace brings it in. If you said saddle, you lost a minus sign in the determinant.' },
        { k: 'q', q: "$R$ is how much Romeo loves Juliet, $J$ how much she loves him. $R' = J$, but $J' = -R$: the more he loves, the more she backs off. What happens?",
          qn: "Here is a love story made famous by Steven Strogatz. Romeo's love grows when Juliet loves him. But the more he loves her, the more she backs off. What happens?",
          o: ['It ends in love', 'It all fades to nothing', 'Round for ever, in love together a quarter of the time', 'Round for ever, in love together half the time'], c: 2, a: 'A centre: they love each other a quarter of the time',
          w: ['$T = 0$, $D = 1$: a centre, so nothing fades and nothing wins', 'Both are positive only in one quarter of the circle', 'Half the time is for one of them, not both at once'],
          an: 'Round and round for ever. The trace is zero and the determinant is one, so it is a centre. Both are in love in only one quarter of the circle. Half the time is true for each of them alone. Poor things.' },
      ] },

      { t: 'The pendulum', sub: 'Every motion in one drawing', s: [
        { k: 'draw', h: 'Swing, or over the top',
          n: 'A pendulum feels the sine of its angle, so this is not linear any more. Angle across, speed upwards. Let it go from a small angle: a small loop. From higher up: a bigger one, and slower at the ends. Now throw it hard. It goes over the top, again and again, and the dot never turns back. Between the two there is one special curve. With exactly that push it climbs to the top, and never quite arrives.',
          items: [
            { t: 'circle', x: 190, y: 300, r: 6, fill: 'ink', col: 'ink', at: 0 }, { t: 'circle', x: 190, y: 300, r: 135, col: 'dim', w: 1.4, dash: [4, 8], at: 0 },
            { t: 'line', x1: 190, y1: 300, x2: 307, y2: 367, col: 'dim', w: 5, at: 0, until: 2 }, { t: 'circle', x: 307, y: 367, r: 17, fill: 'gold', col: 'gold', at: 0, until: 2 },
            { t: 'arrow', x1: 405, y1: 310, x2: 905, y2: 310, col: 'axis', w: 2, at: 1 }, { t: 'arrow', x1: 660, y1: 480, x2: 660, y2: 118, col: 'axis', w: 2, at: 1 }, { t: 'text', x: 905, y: 366, s: 'angle', al: 'r', px: 19, col: 'dim', at: 1 }, { t: 'text', x: 672, y: 120, s: 'speed', px: 19, col: 'dim', at: 1 },
            { t: 'text', x: 867, y: 285, s: '$\\pi$', al: 'c', px: 20, col: 'dim', at: 1 }, { t: 'text', x: 450, y: 285, s: '$-\\pi$', al: 'c', px: 20, col: 'dim', at: 1 },
            { t: 'path', pts: on(PD, swing.pts), col: 'gold', w: 3, at: 2, dur: 2.5 }, { t: 'path', pts: on(PD, big.pts), col: 'blue', w: 3, at: 3, dur: 2.5 },
            ...bob(swing.x, swing.y, 'gold', 2, 3), { t: 'mover', x: ex(PD, swing.x), y: ey(PD, swing.y), r: 8, col: 'gold2', at: 2, until: 3 },
            ...bob(big.x, big.y, 'blue', 3, 4), { t: 'mover', x: ex(PD, big.x), y: ey(PD, big.y), r: 8, col: 'gold2', at: 3, until: 4 },
            { t: 'path', pts: level(1.845, -Math.PI, Math.PI, 1), col: 'rose', w: 3, at: 4, dur: 2 }, { t: 'path', pts: level(1.845, Math.PI, -Math.PI, -1), col: 'rose', w: 3, at: 4.6, dur: 2 },
            ...bob(over.x, over.y, 'rose', 4, 6), { t: 'mover', x: ex(PD, wrap(over.x)), y: ey(PD, over.y), r: 8, col: 'gold2', at: 4, until: 6 },
            { t: 'path', pts: level(1, -Math.PI, Math.PI, 1), col: 'lime', w: 4, at: 6 }, { t: 'path', pts: level(1, Math.PI, -Math.PI, -1), col: 'lime', w: 4, at: 6.3 },
            ...bob(sepX, sepY, 'lime', 7), { t: 'mover', x: ex(PD, sepX), y: ey(PD, sepY), r: 8, col: 'gold2', at: 7 },
            { t: 'text', x: 190, y: 484, s: "$\\theta'' = -\\sin\\theta$", al: 'c', px: 23, col: 'gold', at: 0 } ] },
        { k: 'def', term: 'Linearise at every resting point',
          text: 'Find the points where both rates are $0$. At each one, put it into the Jacobian $J = \\begin{pmatrix}f_x&f_y\\\\g_x&g_y\\end{pmatrix}$ and read $T$ and $D$. Pendulum: $J = \\begin{pmatrix}0&1\\\\-\\cos x&0\\end{pmatrix}$. Hanging: $D = 1$, a centre. Standing on its head: $D = -1$, a saddle.',
          n: 'How do you see this without a computer? Find the resting points. Zoom in on each one, and the system is nearly linear. Its matrix is the Jacobian. Hanging down, the determinant is one: a centre. Standing on its head, it is minus one: a saddle. So you can balance it there, but any small error grows.' },
        { k: 'tip', warn: true, h: 'A centre is only a guess', wrong: 'The linear picture is a centre, so the real one is too.',
          p: 'With real part $0$, the small terms you threw away can turn a centre into a slow spiral. You need a second reason. For the pendulum it is energy: $E = \\tfrac12y^2-\\cos x$ never changes, so each path is a level curve of $E$.',
          n: 'Careful. Nodes, saddles and spirals survive the zoom. A centre may not: the tiny terms you threw away can make it a slow spiral. So find a second reason. Here it is energy, which never changes. Each path is a level curve of it, and those do close.', strikeAt: 2 },
        { k: 'calc', h: 'How hard must you push?', q: 'A pendulum hangs still. In units with $\\tfrac gL = 1$, $E = \\tfrac12y^2-\\cos x$. What speed at the bottom just reaches the top? And for a real one, $1\\,$m long?',
          qn: 'A pendulum hangs still. Its energy is a half y squared, minus the cosine of x. What speed at the bottom just reaches the top? And what is that for a real one, one metre long?',
          fig: [ { t: 'circle', x: 750, y: 300, r: 120, col: 'dim', w: 1.6, dash: [4, 8] }, { t: 'line', x1: 750, y1: 300, x2: 750, y2: 420, col: 'ink', w: 5 }, { t: 'circle', x: 750, y: 300, r: 6, fill: 'ink', col: 'ink' }, { t: 'circle', x: 750, y: 420, r: 17, fill: 'gold', col: 'gold' }, { t: 'arrow', x1: 772, y1: 420, x2: 862, y2: 420, col: 'rose', w: 4 }, { t: 'text', x: 874, y: 420, s: '$y$', px: 24, col: 'rose' },
            { t: 'circle', x: 750, y: 180, r: 17, col: 'lime', w: 3, step: 1 }, { t: 'text', x: 778, y: 168, s: '$E = 1$', px: 21, col: 'lime', step: 1 }, { t: 'text', x: 750, y: 462, s: '$E = \\tfrac12y^2-1$', al: 'c', px: 21, col: 'gold', step: 0 } ],
          steps: [
            { s: 'Bottom, $x = 0$: $\\;E = \\tfrac12y^2-1$', why: '$\\cos0 = 1$', n: 'At the bottom, x is zero, so the energy is a half y squared, minus one.' },
            { s: 'Top, $x = \\pi$, just arriving: $\\;E = 0+1 = 1$', why: '$\\cos\\pi = -1$, and no speed left', n: 'At the top, cosine is minus one, and there is no speed left. So the energy is one.' },
            { s: '$\\tfrac12y^2-1 = 1$, so $y = 2$', why: 'energy does not change on the way', n: 'They must be equal, so y is two. Less, and it swings back. More, and it goes round.' },
            { s: 'Real: $2\\sqrt{gL} = 2\\sqrt{9.81} = 6.3\\,$m/s', why: 'one unit of speed is $\\sqrt{gL}$', n: 'One unit of speed is root g L. So for one metre, that is six point three metres a second. A good hard push.' } ] },
        { k: 'draw', h: 'Now let the energy leak',
          n: 'Add a little friction. Energy only goes down now. The centres become spirals, and the saddles stay saddles. Throw it hard from where it hangs, and follow the gold dot. Over the top once, over the top twice, and then it winds down, two whole turns from where it began. The blue one was pushed gently, and comes home. Each resting place collects its own set of starts, and curves into the saddles are the borders.',
          items: [
            { t: 'phase', cx: 350, cy: 310, w: 620, hh: 330, f: 'pend', p: 0.25, x: [-9, 9], y: [-3.4, 4.5], T: 32, dur: 13, nx: 20, go: 3, heads: 1, starts: [[-6.2832, 4.2, 'gold'], [-6.2832, 1.7, 'blue']], pts: [{ x: 0, y: 0, col: 'lime', at: 2 }, { x: 6.2832, y: 0, col: 'lime', at: 2 }, { x: -6.2832, y: 0, col: 'lime', at: 2 }, { x: 3.1416, y: 0, col: 'rose', open: 1, at: 2.5 }, { x: -3.1416, y: 0, col: 'rose', open: 1, at: 2.5 }], at: 0 },
            { t: 'text', x: 668, y: 335, s: 'angle', px: 19, col: 'dim', at: 0 }, { t: 'text', x: 362, y: 128, s: 'speed', px: 19, col: 'dim', at: 0 },
            { t: 'text', x: 690, y: 165, s: "$y' = -\\sin x-c\\,y$", px: 21, col: 'gold', at: 0 }, { t: 'text', x: 690, y: 215, s: "$E' = -c\\,y^2 \\le 0$", px: 21, at: 1 }, { t: 'text', x: 690, y: 390, s: 'hanging: spiral in', px: 20, col: 'lime', at: 2 }, { t: 'text', x: 690, y: 430, s: 'standing: saddle', px: 20, col: 'rose', at: 2.5 } ] },
        { k: 'q', q: "$x' = y$, $\\;y' = x^2-4$. What is the fixed point $(2,0)$?",
          qn: 'X prime is y, and y prime is x squared minus four. What is the fixed point at two, zero?',
          o: ['A centre', 'A saddle', 'A stable node', 'Not a fixed point'], c: 1, a: 'A saddle: $D = -4$',
          w: ['$J = \\begin{pmatrix}0&1\\\\2x&0\\end{pmatrix}$, and at $x = 2$: $D = -4$', 'The centre is the other one, at $(-2,0)$, where $D = +4$', 'Both rates are $0$ at $(2,0)$, so it is a fixed point'],
          an: 'A saddle. The Jacobian has two x in the corner. At two, the determinant is minus four. The other fixed point, at minus two, gives plus four, which looks like a centre. Each point needs its own matrix.' },
      ] },

      { t: 'Foxes, rabbits and sharks', sub: 'The puzzle, solved', s: [
        { k: 'draw', h: 'Round and round they go',
          n: 'Foxes eat rabbits. Alone, rabbits multiply, and foxes starve. When they meet, rabbits vanish and foxes thrive. Start low, with few foxes. Rabbits boom. Then foxes boom, just after them. Then the rabbits crash, and then the foxes do. And the curve closes, so it all begins again. There is one balance point in the middle, where nothing changes. Start nearer, and you get a smaller loop round it.',
          items: [
            { t: 'graph', x: 90, y: 130, w: 430, h: 360, xr: [0, 3.644], yr: [0, 3.462], xt: [1, 2, 3], yt: [1, 2, 3], at: 2 }, { t: 'text', x: 520, y: 472, s: 'rabbits', al: 'r', px: 19, col: 'gold', at: 2 }, { t: 'text', x: 106, y: 116, s: 'foxes', px: 19, col: 'rose', at: 2 },
            { t: 'text', x: 590, y: 130, s: "$x' = x\\,(a-b\\,y)$", px: 21, col: 'gold', at: 1 }, { t: 'text', x: 590, y: 168, s: "$y' = y\\,(-c+d\\,x)$", px: 21, col: 'rose', at: 2 },
            { t: 'path', pts: on(FR, fox1.pts), col: 'gold2', w: 3, dur: 3, at: 3 }, { t: 'mover', x: ex(FR, fox1.x), y: ey(FR, fox1.y), r: 9, col: 'gold', at: 2 }, ...bar(650, fox1.x, 'gold'), ...bar(790, fox1.y, 'rose'), { t: 'line', x1: 600, y1: 444, x2: 845, y2: 444, col: 'dim', w: 2, at: 2 },
            { t: 'text', x: 650, y: 470, s: 'rabbits', al: 'c', px: 19, col: 'gold', at: 2 }, { t: 'text', x: 790, y: 470, s: 'foxes', al: 'c', px: 19, col: 'rose', at: 2 },
            { t: 'circle', x: 208, y: 386, r: 7, fill: 'lime', col: 'lime', at: 8 }, { t: 'path', pts: on(FR, fox2.pts), col: 'blue', w: 2.4, at: 9, dur: 1.5 } ] },
        { k: 'eq', h: 'The averages never change',
          lines: ["\\frac{y'}{y} = -c+d\\,x", '0 = -c\\,P+d\\int_0^P x\\,dt', '\\text{average of } x = \\frac cd, \\qquad \\text{average of } y = \\frac ab'], box: 2, at: [0, 2, 4],
          note: 'Rabbits: fixed by the foxes\' numbers. Foxes: fixed by the rabbits\'.',
          n: 'Now the strange part. Divide the fox equation by y. The left is the derivative of log y. Over one full turn of length P, log y comes back to where it was, so the left adds up to zero. And that leaves the average of x: c over d. Look closely. The average number of rabbits depends only on the foxes.' },
        { k: 'draw', h: 'Back to the Adriatic',
          n: 'So, food fish across, sharks up. Fishing takes both. It cuts the growth of the fish, a, and it adds to the deaths of the sharks, c. So with the boats out, the balance sits here: more fish, fewer sharks. Now the war comes, and the boats stay home. Watch the balance. It slides left and up. Fewer food fish, more sharks. The same with poison that kills greenfly and ladybirds alike: you can end up with more greenfly.',
          items: [
            { t: 'graph', x: 90, y: 130, w: 430, h: 360, xr: [0, 2.263], yr: [0, 1.895], at: 0 }, { t: 'text', x: 520, y: 516, s: 'food fish', al: 'r', px: 20, col: 'gold', at: 0 }, { t: 'text', x: 106, y: 116, s: 'sharks', px: 20, col: 'rose', at: 0 },
            { t: 'text', x: 570, y: 160, s: 'balance: $\\left(\\dfrac cd,\\;\\dfrac ab\\right)$', px: 22, at: 0.5 }, { t: 'text', x: 570, y: 250, s: 'fishing: $\\left(\\dfrac{c+h}{d},\\;\\dfrac{a-h}{b}\\right)$', px: 22, col: 'blue', at: 2 },
            { t: 'circle', x: 90 + 190 * 1.45, y: 490 - 190 * 0.55, r: 9, fill: 'blue', col: 'blue', at: 3 }, { t: 'path', pts: on(SQ, out.pts), col: 'blue', w: 2.4, dur: 2.5, at: 3.3, until: 6.6, dim: 1 }, { t: 'path', pts: on(SQ, fox2.pts), col: 'gold2', w: 2.4, dur: 2.5, at: 6.3 }, { t: 'text', x: 90 + 190 * 1.45, y: 458, al: 'c', s: 'boats out', px: 20, col: 'blue', at: 3 },
            { t: 'mover', x: ex(SQ, `(1+${HH})`), y: ey(SQ, `(1-${HH})`), r: 11, col: 'gold2', trail: 16, at: 5 }, { t: 'line', x1: 365.5, y1: 385.5, x2: 292, y2: 312, col: 'gold2', w: 2.4, dash: [6, 7], at: 6 }, { t: 'text', x: 280, y: 272, s: 'boats home', al: 'c', px: 20, col: 'gold2', at: 6 },
            { t: 'text', x: 570, y: 350, s: 'food fish: down', px: 23, col: 'gold', at: 7 }, { t: 'text', x: 570, y: 395, s: 'sharks: up', px: 23, col: 'rose', at: 7.5 } ] },
        { k: 'q', q: 'You give the rabbits better food, so $a$ goes up. On average, over the years, there are',
          qn: 'You give the rabbits better food, so they breed faster, and a goes up. What happens to the averages?',
          o: ['more rabbits, same foxes', 'same rabbits, more foxes', 'more of both', 'fewer foxes'], c: 1, a: 'Same rabbits, more foxes',
          w: ['Average rabbits: $\\tfrac cd$, with no $a$ in it', 'Average foxes: $\\tfrac ab$, which goes up', '"More rabbits" is true for a season. Then the foxes have eaten them'],
          an: 'Same rabbits, more foxes. The rabbits average c over d, and there is no a in it. The foxes average a over b, which goes up. You fed the rabbits, and the foxes ate it.' },
      ] },

      { t: 'An epidemic', sub: 'Why it stops before everyone has had it', s: [
        { k: 'draw', h: 'Read it from right to left',
          n: "Let s be the share of people who can still catch it, and i the share who are ill now. New cases need a meeting, so they go like s times i. At the start, one ill person infects R nought others. Here that is three. Begin at the far right, where nearly everyone can catch it. The ill go up, while s goes down. At one third, each ill person infects just one other. That's the peak. After that it can only shrink.",
          items: [
            { t: 'phase', cx: 340, cy: 310, w: 500, hh: 340, f: 'sir', p: [3, 1], x: [0, 1], y: [0, 0.42], T: 10, dur: 11.5, nx: 16, go: 5, heads: 1, yticks: [[0.1, '0.1'], [0.2, '0.2'], [0.3, '0.3']], ticks: [[0.5, '0.5'], [1, '1']], starts: [[0.99, 0.01, 'gold']], at: 2 },
            { t: 'text', x: 590, y: 516, s: 'can still catch it, $s$', al: 'r', px: 19, col: 'dim', at: 2 }, { t: 'text', x: 104, y: 124, s: 'ill, $i$', px: 19, col: 'dim', at: 2 },
            { t: 'text', x: 620, y: 165, s: "$s' = -\\beta\\,s\\,i$", px: 22, col: 'blue', at: 1 }, { t: 'text', x: 620, y: 208, s: "$i' = \\beta\\,s\\,i-\\gamma\\,i$", px: 22, col: 'gold', at: 1.4 }, { t: 'text', x: 620, y: 280, s: '$R_0 = \\dfrac{\\beta}{\\gamma} = 3$', px: 23, at: 2.5 },
            { t: 'line', x1: 90 + 500 / 3, y1: 480, x2: 90 + 500 / 3, y2: 150, col: 'lime', w: 2.4, dash: [7, 7], at: 6 }, { t: 'text', x: 90 + 500 / 3, y: 502, s: '$\\tfrac13$', al: 'c', px: 23, col: 'lime', at: 6 }, { t: 'text', x: 620, y: 365, s: 'peak at $s = \\dfrac1{R_0}$', px: 22, col: 'lime', at: 7 } ] },
        { k: 'calc', h: 'How bad, and how many?', q: 'With $R_0 = 3$ the path is $i = 1-s+\\tfrac13\\ln s$. How many are ill at the peak? What share catches it in the end?',
          qn: 'With R nought equal to three, the path is i equals one, minus s, plus a third of the log of s. How many are ill at the peak? And what share catches it in the end?',
          fig: [ { t: 'graph', x: 620, y: 150, w: 290, h: 280, xr: [0, 1], yr: [0, 0.36], xt: [0.5, 1], yt: [0.1, 0.2, 0.3], fns: [{ f: '1-x+ln(x)/3', col: 'gold', a: 0.0596 }] }, { t: 'text', x: 912, y: 470, s: '$s$', al: 'r', col: 'dim' }, { t: 'text', x: 636, y: 126, s: '$i$', col: 'dim' },
            { t: 'circle', x: 620 + 290 / 3, y: 430 - 280 * 0.30046 / 0.36, r: 7, fill: 'lime', col: 'lime', step: 1 }, { t: 'circle', x: 620 + 290 * 0.0595, y: 430, r: 7, fill: 'rose', col: 'rose', step: 2 } ],
          steps: [
            { s: "$\\dfrac{di}{ds} = -1+\\dfrac{1}{3s} = 0$, so $s = \\tfrac13$", why: 'the top of the curve', n: 'The peak is where the curve is flat. Minus one plus one over three s is zero, so s is a third.' },
            { s: '$i = 1-\\tfrac13-\\tfrac13\\ln3 \\approx 0.30$', why: '$\\ln\\tfrac13 = -\\ln3$', n: 'Put it in. About zero point three. Nearly a third of everybody, ill at the same time.' },
            { s: 'End, $i = 0$: $\\;s = e^{-3(1-s)}$, $\\;s \\approx 0.06$', why: 'no formula: try numbers until they agree', n: 'At the end, nobody is ill. That equation has no neat solution, so try numbers. They settle near zero point zero six.' },
            { s: '$94\\%$ catch it, and $6\\%$ never do', why: 'the ill run out of people to infect', n: 'So ninety four per cent catch it, but not all. It stops because the ill no longer find enough others.' } ] },
        { k: 'q', q: 'Another illness has $R_0 = 4$. What share of people must be protected beforehand, so that it cannot even start?',
          qn: 'Another illness has R nought equal to four. What share of people must be protected beforehand, so that it cannot even start?',
          o: ['More than $\\tfrac14$', 'More than $\\tfrac12$', 'More than $\\tfrac34$', 'Everybody'], c: 2, a: 'More than $1-\\tfrac14 = \\tfrac34$',
          w: ['It shrinks when $R_0\\,s < 1$, so $s < \\tfrac14$', 'Then at least $\\tfrac34$ must be protected', '$\\tfrac14$ is the share who may still be able to catch it'],
          an: 'More than three quarters. It shrinks when fewer than a quarter can catch it. A quarter is the trap: that is who may be left open. And you never need everybody, which is how a vaccine protects people who cannot have it.' },
      ] },

      { t: 'A beat that comes back', sub: 'Limit cycles', s: [
        { k: 'draw', h: 'From inside and from outside',
          n: 'The foxes have a weakness. A storm moves them to another loop, and there they stay. A heart must do better. This is the equation Van der Pol found in radio circuits. Close to the middle, the friction is negative, and feeds the swing. Far out, it is positive, and brakes it. So start tiny, and it grows. Start huge, and it shrinks. Both end on the same loop: a limit cycle. Push it off, and it comes back.',
          items: [
            { t: 'phase', cx: 340, cy: 312, w: 480, hh: 370, f: 'vdp', p: 1, x: [-3.9, 3.9], y: [-4, 4], T: 22, dur: 12, nx: 15, go: 6, heads: 1, starts: [[0.1, 0, 'gold'], [3.5, 3.6, 'blue'], [-3.4, -3.5, 'rose']], at: 3 }, { t: 'text', x: 596, y: 312, s: '$x$', col: 'dim', at: 3 }, { t: 'text', x: 352, y: 114, s: 'speed', px: 19, col: 'dim', at: 3 },
            { t: 'path', pts: on({ x0: 250, y0: 315, sx: 90, sy: 90 }, fox1.pts.map(([x, y]) => [x - 0.3, y - 1.1])), col: 'dim', w: 3, at: 0, until: 3 }, { t: 'path', pts: on({ x0: 250, y0: 315, sx: 90, sy: 90 }, fox3.pts.map(([x, y]) => [x - 0.3, y - 1.1])), col: 'rose', w: 3, at: 1, until: 3 },
            { t: 'mover', x: `223+90*${fox1.x}`, y: `414-90*${fox1.y}`, r: 10, col: 'gold2', at: 0, until: 1.4 }, { t: 'mover', x: `223+90*${fox3.x}`, y: `414-90*${fox3.y}`, r: 10, col: 'rose', at: 1.4, until: 3 }, { t: 'text', x: 590, y: 220, s: 'foxes and rabbits:', px: 22, col: 'dim', at: 0, until: 3 }, { t: 'text', x: 590, y: 260, s: 'knocked to another loop,', px: 22, col: 'rose', at: 1, until: 3 }, { t: 'text', x: 590, y: 300, s: 'it stays there', px: 22, col: 'rose', at: 1.6, until: 3 },
            { t: 'text', x: 620, y: 150, s: "$x''+\\mu(x^2-1)x'+x = 0$", px: 18, col: 'gold', at: 3 }, { t: 'text', x: 620, y: 225, s: '$|x| < 1$: feeds it', px: 21, col: 'lime', at: 4 }, { t: 'text', x: 620, y: 265, s: '$|x| > 1$: brakes it', px: 21, col: 'rose', at: 5 }, { t: 'text', x: 620, y: 360, s: 'a limit cycle', px: 25, at: 8 }, { t: 'text', x: 620, y: 400, s: 'it stands alone', px: 20, col: 'dim', at: 8.5 } ] },
        { k: 'tip', more: true, h: 'Why there is no chaos in a plane',
          p: 'Poincaré and Bendixson: a path that stays in a bounded part of the plane, and keeps away from every fixed point, closes or winds onto a closed curve. Paths cannot cross, so a path that comes back near its start has built a wall. In three dimensions it can pass over itself.',
          n: 'Could a path in the plane wander for ever, and never settle? No. Paths cannot cross. So a path that comes back near its own start has built a wall, and can only wind more and more tightly. A point or a loop: nothing else. In three dimensions it can hop over itself, and that is where chaos comes in.' },
        { k: 'xq', ctx: "Two kinds of animal eat the same grass: $x' = x(3-x-2y)$, $\\;y' = y(3-y-2x)$, with $x, y \\ge 0$.",
          ctxn: 'Two kinds of animal eat the same grass. X prime is x times three minus x minus two y. Y prime is y times three minus y minus two x.',
          parts: [
            { q: 'Find all four fixed points.', qn: 'Find all four fixed points.', m: 3,
              a: ['B1 $(0,0)$', 'B1 $(3,0)$ and $(0,3)$', 'B1 $x+2y = 3$ and $2x+y = 3$ give $(1,1)$'],
              w: 'Each factor can be zero: that is why there are four.',
              an: 'Each factor can be zero. Nobody at all. Only the first, at three. Only the second, at three. Or both brackets zero, which gives one, one.' },
            { q: 'Show that $(1,1)$ is a saddle.', qn: 'Show that one, one is a saddle.', m: 3,
              a: ['M1 $J = \\begin{pmatrix}3-2x-2y&-2x\\\\-2y&3-2y-2x\\end{pmatrix}$', 'A1 at $(1,1)$: $\\begin{pmatrix}-1&-2\\\\-2&-1\\end{pmatrix}$', 'A1 $D = 1-4 = -3 < 0$, so a saddle'],
              an: 'Differentiate each bracketed product, then put in the point. That gives minus one, minus two, minus two, minus one. The determinant is minus three, so it is a saddle.' },
            { q: 'They start at $(2,\\,1.9)$. What happens in the end?', qn: 'They start at two, and one point nine. What happens in the end?', m: 2,
              a: ['M1 By symmetry the border is $y = x$, and here $x > y$', 'A1 The path goes to $(3,0)$: the first kind wins, the second dies out'],
              w: 'Living together is balanced on a knife edge.',
              an: 'The equations are symmetric, so the border is the line y equals x. We start just on the side of x. So it ends at three, zero. A tenth of a unit decides who dies out.' } ] },
        { k: 'sum', p: ['Two numbers, one point; the equation is an arrow at every point', 'Real part: in or out. Imaginary part: turning. $D < 0$: saddle', 'Nonlinear: find each fixed point, then $J$ there. A centre needs a second reason', 'Energy: paths are its level curves. Averages: $\\tfrac cd$ and $\\tfrac ab$', 'Epidemic: peak at $s = \\tfrac1{R_0}$; protect more than $1-\\tfrac1{R_0}$', 'Limit cycle: neighbours come back to it'],
          n: 'So. Two numbers make one point, and the equation tells it where to go. The eigenvalues say in or out, and whether it turns. When it is not linear, find each resting point and zoom in. And the sharks? Stopping the boats moved the balance, and balance belongs to the other side. When two things push each other, ask what the other one gets out of it.' },
      ] },
    ],
  });
})();
