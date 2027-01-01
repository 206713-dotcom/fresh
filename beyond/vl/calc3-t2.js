// Calculus 3, topic 2 — Vector functions. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: position blue, velocity gold, acceleration rose, the curve itself lime, the frame's third arrow violet.
(function () {
  const PI = Math.PI, LINE = 0.01, r1 = x => +x.toFixed(1), rng = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  const loop = (w, L) => `(${w}*t-${L}*floor(${w}*t/${L}))`;                        // a clock that starts again at L
  // a camera for curves in space: x comes towards us on the left, y goes right, z up. p for numbers, X and Y for expressions in t
  const cam = (cx, cy, s, ph, ps) => {
    const a = -s * Math.sin(ph), b = s * Math.cos(ph), c = s * Math.cos(ph) * Math.sin(ps), d = s * Math.sin(ph) * Math.sin(ps), e = s * Math.cos(ps), f = x => x.toFixed(3);
    return { p: (x, y, z) => [r1(cx + a * x + b * y), r1(cy + c * x + d * y - e * z)], front: (x, y) => x * Math.cos(ph) + y * Math.sin(ph) > 0,
      X: (x, y) => `${f(cx)}+(${f(a)})*(${x})+(${f(b)})*(${y})`, Y: (x, y, z) => `${f(cy)}+(${f(c)})*(${x})+(${f(d)})*(${y})-(${f(e)})*(${z})` };
  };
  // a space curve, the part behind drawn faint
  const space = (C, f, T, n, col, at, x) => { const out = []; let cur = null, was = null; rng(n, u => u * T).forEach(t => { const q = f(t), fr = C.front(q[0], q[1]), P = C.p(...q); if (cur && fr !== was) { cur.push(P); out.push([cur, was]); cur = null; } if (!cur) cur = []; cur.push(P); was = fr; }); out.push([cur, was]); return out.map(([pts, fr], i) => Object.assign({ t: 'path', pts, col, w: fr ? 4 : 2, dash: fr ? undefined : [3, 6], at: at + i * 0.12, dur: 0.6 }, x)); };
  const ring = (C, R, z, col, at, w) => ({ t: 'path', pts: rng(60, u => C.p(R * Math.cos(2 * PI * u), R * Math.sin(2 * PI * u), z)), col, w: w || 1.6, at });
  const wall = (C, R, z, ph, at) => [1, -1].map(k => { const a = C.p(R * Math.cos(ph + k * PI / 2), R * Math.sin(ph + k * PI / 2), 0), b = C.p(R * Math.cos(ph + k * PI / 2), R * Math.sin(ph + k * PI / 2), z); return { t: 'line', x1: a[0], y1: a[1], x2: b[0], y2: b[1], col: 'dim', w: 1.6, at }; });
  const axis = (C, v, name, at, dx, dy) => { const o = C.p(0, 0, 0), q = C.p(...v); return [{ t: 'arrow', x1: o[0], y1: o[1], x2: q[0], y2: q[1], col: 'dim', w: 1.8, at }, { t: 'text', x: q[0] + (dx || 0), y: q[1] + (dy || 0), s: `$${name}$`, col: 'dim', al: 'c', px: 18, at }]; };

  // the helix <2 cos t, 2 sin t, t/pi>, and its three parts as graphs
  const H1 = cam(235, 458, 48, 0.6, 0.35), HU = loop(1.1, 18.8496), hx = `2*cos${HU}`, hy = `2*sin${HU}`, hz = `${HU}/3.14159`;
  // cylinder x^2+y^2 = 1 cut by y+z = 2
  const H2 = cam(250, 486, 104, 0.45, 0.3), CU = '(0.9*t)';
  const cut = [[1.35, -1.25, 3.25], [1.35, 1.25, 0.75], [-1.35, 1.25, 0.75], [-1.35, -1.25, 3.25]].map(q => H2.p(...q));
  // one turn of <3 cos t, 3 sin t, 4t>, and the same turn unrolled (15 px to the unit)
  const H3 = cam(140, 502, 15, 0.5, 0.17), RU = loop(0.9, 6.2832);
  // the frame on a helix of radius 2 rising 0.5 a radian
  const H4 = cam(255, 462, 66, 0.6, 0.33), FU = loop(0.5, 7.854), cc = Math.sqrt(4.25).toFixed(4), fx = `2*cos${FU}`, fy = `2*sin${FU}`, fz = `0.5*${FU}`;
  const fr = (a, b, c, col, at) => ({ t: 'arrow', x1: H4.X(fx, fy), y1: H4.Y(fx, fy, fz), x2: H4.X(`${fx}+1.5*(${a})`, `${fy}+1.5*(${b})`), y2: H4.Y(`${fx}+1.5*(${a})`, `${fy}+1.5*(${b})`, `${fz}+1.5*(${c})`), col, w: 4, at, dur: 0.2 });
  // the sliding second point on the curve X = 80+140u, Y = 505-34u^2, at u = 1
  const SH = '(2.3*exp(-0.33*t))';
  // things that come in later but keep the same clock: 0 before T seconds, 1 after
  const late = T => `/(1+exp(5*(${T}-t)))`;
  // a stone on a string
  const TH = '(0.8*t+0.5)';
  // a rolling wheel
  const WU = loop(1.15, 12.5664), W = 58, cyc = rng(160, u => { const a = u * 4 * PI; return [r1(90 + W * (a - Math.sin(a))), r1(430 - W * (1 - Math.cos(a)))]; });
  // the osculating circle of y = x^2, 130 px to the unit, feet at (300, 490)
  const OX = '(0.5*sin(0.55*t))';
  // a ball on a spring: an ellipse, acceleration towards the centre, split along the path and across it
  const A = 215, B = 125, BA = '(0.75*t+0.35)', s_ = `sin${BA}`, c_ = `cos${BA}`, V2 = `((${A}*${s_})^2+(${B}*${c_})^2)`, bx = `290+${A}*${c_}`, by = `318-${B}*${s_}`, KA = 0.8;
  const aT = `${(KA * (A * A - B * B)).toFixed(1)}*${s_}*${c_}/${V2}`, aN = `${(KA * A * B).toFixed(1)}/${V2}`;
  // the orbit of the opening: GM = 1, r = <1, 0>, v = <0, 1.2>: e = 0.44, a = 1.7857, b = 1.6036
  const e = 0.44, a = 1.44 / (1 - e * e), b = a * Math.sqrt(1 - e * e), n = Math.pow(a, -1.5);
  const ecc = M => { let s = M; for (let i = 0; i < 9; i++) s = `(${M}+0.44*sin${s})`; return s; }, E = ecc('(0.5236*t)');
  const solveE = M => { let x = M; for (let i = 0; i < 60; i++) x = M + e * Math.sin(x); return x; };
  const orbit = (sx, sy, k) => ({ pts: rng(120, u => [r1(sx + k * a * (Math.cos(2 * PI * u) - e)), r1(sy - k * b * Math.sin(2 * PI * u))]), x: `${sx}+${(k * a).toFixed(2)}*(cos${E}-0.44)`, y: `${sy}-${(k * b).toFixed(2)}*sin${E}`,
    sector: (m0, m1) => [[sx, sy]].concat(rng(24, u => { const q = solveE(2 * PI * (m0 + (m1 - m0) * u)); return [r1(sx + k * a * (Math.cos(q) - e)), r1(sy - k * b * Math.sin(q))]; })) });
  const O = orbit(365, 312, 116), O2 = orbit(812, 300, 92), VX = `-${(85 * a * n).toFixed(2)}*sin${E}/(1-0.44*cos${E})`, VY = `-${(85 * b * n).toFixed(2)}*cos${E}/(1-0.44*cos${E})`;
  // the exam curve <3t, 3t^2, 2t^3>
  const H5 = cam(600, 440, 70, -1.05, 0.3);

  BVL.add('calc3-t2', {
    title: 'Vector functions',
    intro: 'Describe anything that moves with one vector: where it is, how fast, how sharply it turns. Then use it to do what Newton did: take two arrows, a planet\'s position and its velocity, and work out the rest of its life.',
    chapters: [
      { t: 'Two arrows', sub: 'And the whole future of a planet', s: [
        { k: 'draw', h: 'Where it is, and how it is moving',
          n: "Here's a star, and here's a planet. I'll give you two arrows. The blue one says where the planet is. The gold one says how it's moving, right now. From those two arrows, you can work out the shape of its path, how far away it'll ever go, and how long its year is. And it will keep to your answer.",
          items: [
            { t: 'circle', x: 365, y: 312, r: 15, fill: 'gold', col: 'gold', at: 0 }, { t: 'circle', x: 481, y: 312, r: 9, fill: 'blue', col: 'ink', at: 0.5, until: 4 },
            { t: 'arrow', x1: 365, y1: 312, x2: 472, y2: 312, col: 'blue', w: 4, at: 2, until: 4 }, { t: 'text', x: 422, y: 336, s: '$\\mathbf r$', col: 'blue', al: 'c', px: 25, at: 2, until: 4 },
            { t: 'arrow', x1: 481, y1: 303, x2: 481, y2: 210, col: 'gold', w: 4, at: 3, until: 4 }, { t: 'text', x: 497, y: 220, s: '$\\mathbf v$', col: 'gold', px: 25, at: 3, until: 4 },
            { t: 'text', x: 600, y: 165, s: '$\\mathbf r = \\langle 1,\\,0,\\,0\\rangle$', col: 'blue', px: 25, at: 2.3 }, { t: 'text', x: 600, y: 215, s: '$\\mathbf v = \\langle 0,\\,1.2,\\,0\\rangle$', col: 'gold', px: 25, at: 3.3 },
            { t: 'path', pts: O.pts, col: 'lime', w: 3, at: 4, dur: 3 },
            { t: 'arrow', x1: 365, y1: 312, x2: O.x, y2: O.y, col: 'blue', w: 3, hs: LINE, at: 4, dur: 0.1 }, { t: 'arrow', x1: O.x, y1: O.y, x2: `${O.x}${VX}`, y2: `${O.y}${VY}`, col: 'gold', w: 4, at: 4, dur: 0.1 }, { t: 'mover', x: O.x, y: O.y, r: 9, col: 'blue', at: 4 },
            { t: 'text', x: 600, y: 310, s: 'its path?', px: 23, at: 4 }, { t: 'text', x: 600, y: 358, s: 'its farthest point?', px: 23, at: 4.35 }, { t: 'text', x: 600, y: 406, s: 'its year?', px: 23, at: 4.7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Turn a curve in space into three ordinary functions', 'Differentiate and integrate them, and say what each arrow means', 'Measure how long a path is and how sharply it bends', 'Split acceleration into speeding up and turning', 'Settle the planet, from its two arrows'],
          n: "To get there we need four things: a way to write down a moving point, its speed, its bend, and one surprising product." },
      ] },

      { t: 'A curve is a moving point', sub: 'Three functions sharing one clock', s: [
        { k: 'draw', h: 'One point, three functions',
          n: 'Take a point climbing a spiral staircase. At each time t it has an x, a y and a z. Three ordinary functions, one clock. Here x is two cosine t, y is two sine t, and z is t over pi. Follow the dots. From above, the shadow just goes round a circle. Meanwhile the height climbs steadily, two units every turn. Pack the three together, and call the result r of t. That shape is a helix.',
          items: [
            ...axis(H1, [3.1, 0, 0], 'x', 0, -12, 6), ...axis(H1, [0, 3.1, 0], 'y', 0, 14, 0), ...axis(H1, [0, 0, 7.2], 'z', 0, 14, 4),
            ring(H1, 2, 0, 'blue', 5, 2), ...space(H1, t => [2 * Math.cos(t), 2 * Math.sin(t), t / PI], 6 * PI, 240, 'lime', 0.3),
            ...[['x', '2*cos(x)', [-2.4, 2.4], 130, 'x = 2\\cos t'], ['y', '2*sin(x)', [-2.4, 2.4], 268, 'y = 2\\sin t'], ['z', 'x/3.14159', [0, 6.6], 406, 'z = t/\\pi']].flatMap(([k, f, yr, y, s], i) => [{ t: 'graph', x: 600, y, w: 300, h: 88, xr: [0, 18.8496], yr, fns: [{ f, col: 'ink', w: 2.2 }], at: 3 + i * 0.3 }, { t: 'text', x: 586, y: y + 44, s: `$${s}$`, al: 'r', px: 20, at: 3 + i * 0.3 }]),
            { t: 'text', x: 926, y: 494, s: '$t$', col: 'dim', px: 18, at: 3.6 }, { t: 'text', x: 926, y: 174, s: '$t$', col: 'dim', px: 18, at: 3 }, { t: 'text', x: 926, y: 312, s: '$t$', col: 'dim', px: 18, at: 3.3 },
            { t: 'arrow', x1: H1.X(hx, hy), y1: H1.Y(hx, hy, '0'), x2: H1.X(hx, hy), y2: H1.Y(hx, hy, hz), col: 'dim', w: 1.6, hs: LINE, at: 4, dur: 0.1 },
            { t: 'mover', x: H1.X(hx, hy), y: H1.Y(hx, hy, '0'), r: 6, col: 'blue', at: 4 }, { t: 'mover', x: H1.X(hx, hy), y: H1.Y(hx, hy, hz), r: 9, col: 'gold', at: 4 },
            { t: 'mover', x: `600+300*${HU}/18.8496`, y: `174-88*${hx}/4.8`, r: 6.5, col: 'gold', at: 4 }, { t: 'mover', x: `600+300*${HU}/18.8496`, y: `312-88*${hy}/4.8`, r: 6.5, col: 'gold', at: 4 }, { t: 'mover', x: `600+300*${HU}/18.8496`, y: `494-88*${hz}/6.6`, r: 6.5, col: 'gold', at: 4 } ] },
        { k: 'draw', h: 'Where two surfaces meet',
          n: "Often a curve comes with no clock on it. Here's a cylinder, x squared plus y squared is one. Slice it with the plane y plus z equals two. The cut is a tilted ellipse, and you want to walk along it. On the cylinder, x is cosine t and y is sine t. Then the plane tells you the rest: z is two minus sine t. Once round the clock, once round the cut.",
          items: [
            ring(H2, 1, 0, 'dim', 1), ring(H2, 1, 3.4, 'dim', 1), ...wall(H2, 1, 3.4, 0.45, 1), { t: 'text', x: 452, y: 482, s: '$x^2+y^2 = 1$', al: 'l', px: 19, at: 1 },
            { t: 'path', pts: cut, close: true, col: 'blue', w: 2, fill: 'rgba(140,200,255,.14)', at: 2 }, { t: 'text', x: 440, y: 366, s: '$y+z = 2$', col: 'blue', px: 19, at: 2 },
            ...space(H2, t => [Math.cos(t), Math.sin(t), 2 - Math.sin(t)], 2 * PI, 120, 'lime', 3),
            { t: 'text', x: 595, y: 175, s: 'the circle:', col: 'dim', px: 20, at: 4 }, { t: 'text', x: 605, y: 222, s: '$x = \\cos t,\\;\\; y = \\sin t$', px: 24, at: 4.3 },
            { t: 'text', x: 595, y: 290, s: 'the plane gives the rest:', col: 'dim', px: 20, at: 5 }, { t: 'text', x: 605, y: 337, s: '$z = 2-y = 2-\\sin t$', px: 24, at: 5.3 },
            { t: 'text', x: 755, y: 425, al: 'c', s: '$\\langle \\cos t,\\, \\sin t,\\, 2-\\sin t\\rangle$', col: 'lime', px: 24, at: 6 },
            { t: 'mover', x: H2.X(`cos${CU}`, `sin${CU}`), y: H2.Y(`cos${CU}`, `sin${CU}`, `2-sin${CU}`), r: 9, col: 'gold', at: 6 }, { t: 'mover', x: H2.X(`cos${CU}`, `sin${CU}`), y: H2.Y(`cos${CU}`, `sin${CU}`, '0'), r: 6, col: 'blue', at: 6 } ] },
        { k: 'q', q: 'On which surface does the curve $\\langle t\\cos t,\\; t\\sin t,\\; t\\rangle$ lie?',
          qn: 'A curve has x equal to t cosine t, y equal to t sine t, and z equal to t. Which surface does it lie on?',
          o: ['the cylinder $x^2+y^2 = 1$', 'the paraboloid $z = x^2+y^2$', 'the cone $z^2 = x^2+y^2$', 'the sphere $x^2+y^2+z^2 = t^2$'], c: 2, a: 'The cone $z^2 = x^2+y^2$',
          w: ['Get rid of $t$: $x^2+y^2 = t^2(\\cos^2t+\\sin^2t) = t^2 = z^2$', 'The cylinder forgets the $t$ in front. The paraboloid needs $z = t^2$', 'The last one still has $t$ in it, so it isn\'t one surface at all'],
          an: "The cone. Square and add: x squared plus y squared is t squared, and that's z squared. The cylinder forgets the t in front. And the last one still has t in it, so it isn't a surface at all." },
      ] },

      { t: 'The velocity arrow', sub: 'Differentiate each part', s: [
        { k: 'draw', h: 'Slide the second point in',
          n: "How fast is it going, and which way? Take the point now, and the point a moment h later. Join them. That arrow is how far it moved. Divide by h, and you get the average velocity, drawn in gold. Now let h shrink. The gold arrow swings round and settles along the curve. That's r prime, the velocity. Its direction is the tangent, and its length is the speed.",
          items: [
            { t: 'path', pts: rng(60, u => [r1(80 + 140 * 3.4 * u), r1(505 - 34 * (3.4 * u) ** 2)]), col: 'lime', w: 4, at: 0 },
            { t: 'circle', x: 220, y: 471, r: 8, fill: 'blue', col: 'blue', at: 1 }, { t: 'text', x: 226, y: 500, s: '$\\mathbf r(t)$', col: 'blue', px: 21, at: 1 },
            { t: 'circle', x: 542, y: 134.7, r: 8, fill: 'blue', col: 'blue', at: 1.5, until: 5 }, { t: 'text', x: 528, y: 122, s: '$\\mathbf r(t+h)$', al: 'r', col: 'blue', px: 21, at: 1.5, until: 5 },
            { t: 'line', x1: 220, y1: 471, x2: 542, y2: 134.7, col: 'dim', w: 2, dash: [7, 6], at: 2, until: 5 }, { t: 'arrow', x1: 220, y1: 471, x2: 360, y2: 324.8, col: 'gold', w: 5, at: 4, until: 5 },
            { t: 'arrow', x1: 220, y1: 471, x2: `220+140*${SH}`, y2: `471-34*(2*${SH}+${SH}^2)`, col: 'dim', w: 2, hs: LINE, at: 5, dur: 0.1 }, { t: 'mover', x: `220+140*${SH}`, y: `471-34*(2*${SH}+${SH}^2)`, r: 8, col: 'blue', at: 5 },
            { t: 'arrow', x1: 220, y1: 471, x2: 360, y2: `471-34*(2+${SH})`, col: 'gold', w: 5, at: 5, dur: 0.1 },
            { t: 'text', x: 600, y: 180, s: '$\\dfrac{\\mathbf r(t+h)-\\mathbf r(t)}{h}$', col: 'gold', px: 26, at: 4 }, { t: 'text', x: 600, y: 258, s: '$\\to\\; \\mathbf r\'(t)$', col: 'gold', px: 26, at: 5.5 },
            { t: 'text', x: 600, y: 335, s: '$\\mathbf r\' = \\langle x\',\\, y\',\\, z\'\\rangle$', px: 25, at: 7 }, { t: 'text', x: 600, y: 385, s: 'direction: the tangent', px: 21, at: 8 }, { t: 'text', x: 600, y: 430, s: 'length $|\\mathbf r\'|$: the speed', px: 21, at: 8.5 } ] },
        { k: 'draw', h: 'Steady speed, and still accelerating',
          n: "Whirl a stone on a string at a steady speed. Its distance from your hand never changes, so r dot r is constant. Differentiate that with the product rule. Two r dot v is zero. So the velocity is always square to the string. Differentiate once more. The acceleration is there, and it points straight at your hand. The speed isn't changing at all. The direction is, and that counts.",
          items: [
            { t: 'circle', x: 270, y: 318, r: 150, col: 'dim', w: 2, dash: [6, 7], at: 0 }, { t: 'circle', x: 270, y: 318, r: 6, fill: 'ink', at: 0 },
            { t: 'arrow', x1: 270, y1: 318, x2: `270+150*cos${TH}`, y2: `318-150*sin${TH}`, col: 'blue', w: 3, hs: LINE, at: 0, dur: 0.3 },
            { t: 'arrow', x1: `270+150*cos${TH}`, y1: `318-150*sin${TH}`, x2: `270+150*cos${TH}-110*sin${TH}${late(12)}`, y2: `318-150*sin${TH}-110*cos${TH}${late(12)}`, col: 'gold', w: 4, at: 0, dur: 0.1 },
            { t: 'arrow', x1: `270+150*cos${TH}`, y1: `318-150*sin${TH}`, x2: `270+150*cos${TH}-88*cos${TH}${late(18)}`, y2: `318-150*sin${TH}+88*sin${TH}${late(18)}`, col: 'rose', w: 5, at: 0, dur: 0.1 },
            { t: 'mover', x: `270+150*cos${TH}`, y: `318-150*sin${TH}`, r: 11, col: 'ink', at: 0 },
            { t: 'text', x: 600, y: 160, s: '$\\mathbf r\\cdot\\mathbf r = R^2$', col: 'blue', px: 26, at: 1 }, { t: 'text', x: 600, y: 225, s: '$2\\,\\mathbf r\\cdot\\mathbf v = 0$', px: 26, at: 3 }, { t: 'text', x: 600, y: 275, s: '$\\mathbf v$ is square to $\\mathbf r$', col: 'gold', px: 20, at: 4 },
            { t: 'text', x: 600, y: 360, s: '$\\mathbf r = R\\,\\langle\\cos\\omega t,\\; \\sin\\omega t\\rangle$', px: 22, at: 5 }, { t: 'text', x: 600, y: 415, s: '$\\mathbf a = -\\omega^2\\,\\mathbf r$', col: 'rose', px: 26, at: 6 }, { t: 'text', x: 600, y: 462, s: 'towards your hand', col: 'rose', px: 20, at: 6.4 } ] },
        { k: 'q', q: '$|\\mathbf r(t)| = 5$ for every $t$. Which must be true?',
          qn: 'A point always stays five units from the origin. Which of these must be true?',
          o: ['$\\mathbf r\' = \\mathbf 0$', '$|\\mathbf r\'| = 5$', '$\\mathbf r\\cdot\\mathbf r\' = 0$', '$\\mathbf r\\times\\mathbf r\' = \\mathbf 0$'], c: 2, a: '$\\mathbf r\\cdot\\mathbf r\' = 0$',
          w: ['$\\mathbf r\\cdot\\mathbf r = 25$, so $2\\,\\mathbf r\\cdot\\mathbf r\' = 0$', 'A fixed length is not a fixed point: it can roam over a sphere, at any speed', 'A zero cross product means moving straight in or out, which would change the length'],
          an: "r dot r prime is zero. The length is fixed, but the point can roam all over a sphere of radius five, at any speed it likes. So the first two needn't hold. A zero cross product means moving straight in or out, which is the one thing it can't do." },
        { k: 'draw', h: 'Smooth formula, sharp point',
          n: "Now mark a wheel at its rim, and roll it. The mark traces arches, with a sharp point between them. Yet both of its formulas are perfectly smooth. Watch the gold arrow. Each time the mark touches the ground, its velocity shrinks to nothing. It stops dead, and a point that has stopped may leave in any direction. So for a smooth curve, we ask for more: a velocity that's never zero.",
          items: [
            { t: 'line', x1: 60, y1: 430, x2: 900, y2: 430, col: 'ink', w: 3, at: 0 }, { t: 'path', pts: cyc, col: 'lime', w: 3.4, at: 1, dur: 4 },
            { t: 'circle', x: `90+${W}*${WU}`, y: 430 - W, r: W, col: 'dim', w: 3, at: 0 },
            { t: 'arrow', x1: `90+${W}*${WU}`, y1: 430 - W, x2: `90+${W}*(${WU}-sin${WU})`, y2: `430-${W}*(1-cos${WU})`, col: 'dim', w: 2, hs: LINE, at: 0, dur: 0.1 },
            { t: 'arrow', x1: `90+${W}*(${WU}-sin${WU})`, y1: `430-${W}*(1-cos${WU})`, x2: `90+${W}*(${WU}-sin${WU})+48*(1-cos${WU})`, y2: `430-${W}*(1-cos${WU})-48*sin${WU}`, col: 'gold', w: 4, at: 0, dur: 0.1 },
            { t: 'mover', x: `90+${W}*(${WU}-sin${WU})`, y: `430-${W}*(1-cos${WU})`, r: 8, col: 'rose', at: 0 },
            { t: 'text', x: 130, y: 165, s: '$\\mathbf r = \\langle \\theta-\\sin\\theta,\\; 1-\\cos\\theta\\rangle$', px: 24, at: 2 }, { t: 'text', x: 130, y: 225, s: '$\\mathbf r\' = \\langle 1-\\cos\\theta,\\; \\sin\\theta\\rangle$', col: 'gold', px: 24, at: 3 },
            { t: 'text', x: 560, y: 195, s: '$\\theta = 2\\pi: \\;\\; \\mathbf r\' = \\mathbf 0$', col: 'rose', px: 26, at: 4 }, { t: 'text', x: 480, y: 492, s: 'smooth: $\\mathbf r\'$ continuous, and never $\\mathbf 0$', al: 'c', px: 22, at: 6 } ] },
        { k: 'calc', h: 'The free kick that comes back', q: 'A ball leaves the origin with $\\mathbf v(0) = \\langle 20,\\,-3,\\,15\\rangle$ and $\\mathbf a = \\langle 0,\\,2,\\,-10\\rangle$ (metres, seconds). Where does it land, and how far off line did it swing?',
          qn: 'A ball leaves the origin with velocity twenty forwards, minus three sideways and fifteen up. Gravity is minus ten, and its spin gives a steady sideways push of two. Where does it land, and how far off line did it swing?',
          fig: [
            { t: 'arrow', x1: 610, y1: 290, x2: 926, y2: 290, col: 'dim', w: 1.8 }, { t: 'text', x: 922, y: 266, s: '$x$', col: 'dim' }, { t: 'arrow', x1: 610, y1: 430, x2: 610, y2: 180, col: 'dim', w: 1.8 }, { t: 'text', x: 622, y: 184, s: '$y$', col: 'dim' },
            { t: 'text', x: 760, y: 150, s: 'seen from above', al: 'c', col: 'dim', px: 18 },
            { t: 'path', pts: rng(40, u => [r1(610 + 90 * 3 * u), r1(290 - 48 * (9 * u * u - 9 * u))]), col: 'lime', w: 4, step: 1, dur: 2 }, { t: 'circle', x: 880, y: 290, r: 7, fill: 'gold', col: 'gold', step: 2 }, { t: 'text', x: 880, y: 320, s: '$60$', al: 'c', col: 'gold', step: 2 },
            { t: 'line', x1: 745, y1: 290, x2: 745, y2: 398, col: 'rose', w: 2, dash: [5, 5], step: 3 }, { t: 'text', x: 755, y: 340, s: '$2.25$', col: 'rose', step: 3 } ],
          steps: [
            { s: '$\\mathbf v = \\langle 20,\\; 2t-3,\\; 15-10t\\rangle$', why: 'integrate $\\mathbf a$; the constant is $\\mathbf v(0)$', n: 'Integrate each part of the acceleration, and fix the constants with the starting velocity, before you go on.' },
            { s: '$\\mathbf r = \\langle 20t,\\; t^2-3t,\\; 15t-5t^2\\rangle$', why: 'integrate again; $\\mathbf r(0) = \\mathbf 0$', n: 'Integrate again. It started at the origin, so nothing is added this time.' },
            { s: '$15t-5t^2 = 0$ at $t = 3$: $\\;\\mathbf r(3) = \\langle 60,\\,0,\\,0\\rangle$', why: 'it lands when $z = 0$ again', n: 'It lands when the height is zero again, at three seconds. That is sixty metres away, and y is nought. It came back to the line.' },
            { s: 'Widest at $2t-3 = 0$, $t = 1.5$: $\\;y = -2.25\\,$m', why: 'the sideways velocity is zero there', n: 'It is widest when the sideways velocity is zero, at one and a half seconds. So it swung two and a quarter metres round the wall.' } ] },
      ] },

      { t: 'How long, and how bent', sub: 'The shape of the road, not the drive', s: [
        { k: 'draw', h: 'Length: add up the speed',
          n: "How long is a path? Distance is speed times time, so integrate the speed. Take one turn of this helix, of radius three, rising four units a radian. Its speed is the root of nine plus sixteen: always five. Over two pi seconds, that's ten pi. Don't trust me. Slit the cylinder and roll it flat. The helix becomes a straight line, six pi across and eight pi up. By Pythagoras, ten pi. And drive it twice as fast, the length stays the same.",
          items: [
            ring(H3, 3, 0, 'dim', 2), ring(H3, 3, 8 * PI, 'dim', 2), ...wall(H3, 3, 8 * PI, 0.5, 2), ...space(H3, t => [3 * Math.cos(t), 3 * Math.sin(t), 4 * t], 2 * PI, 90, 'lime', 2),
            { t: 'text', x: 610, y: 160, s: '$L = \\displaystyle\\int |\\mathbf r\'(t)|\\,dt$', px: 25, at: 1 }, { t: 'text', x: 610, y: 245, s: '$\\mathbf r = \\langle 3\\cos t,\\, 3\\sin t,\\, 4t\\rangle$', px: 21, col: 'lime', at: 2 },
            { t: 'text', x: 610, y: 305, s: '$|\\mathbf r\'| = \\sqrt{9+16} = 5$', px: 22, col: 'gold', at: 3 }, { t: 'text', x: 610, y: 365, s: '$L = 5\\cdot 2\\pi = 10\\pi$', px: 24, at: 4 },
            { t: 'rect', x: 260, y: 125, w: 282.7, h: 377, col: 'dim', fill: 'rgba(240,244,232,.05)', lw: 2, at: 6 }, { t: 'line', x1: 260, y1: 502, x2: 542.7, y2: 125, col: 'lime', w: 4, at: 7 },
            { t: 'text', x: 401, y: 522, s: '$6\\pi$', al: 'c', px: 22, at: 7.3 }, { t: 'text', x: 554, y: 400, s: '$8\\pi$', px: 22, at: 7.6 }, { t: 'text', x: 372, y: 280, s: '$10\\pi$', al: 'r', col: 'lime', px: 25, at: 8 },
            { t: 'mover', x: H3.X(`3*cos${RU}`, `3*sin${RU}`), y: H3.Y(`3*cos${RU}`, `3*sin${RU}`, `4*${RU}`), r: 8, col: 'gold', at: 8 }, { t: 'mover', x: `260+45*${RU}`, y: `502-60*${RU}`, r: 8, col: 'gold', at: 8 },
            { t: 'text', x: 610, y: 440, s: 'the road, not the driver', col: 'dim', px: 20, at: 9 } ] },
        { k: 'draw', h: 'Bend: the circle that fits best',
          n: "And how sharply does it bend? At each point, fit the circle that hugs the curve most closely. Let it run along this parabola. Near the bottom, the bend is tight and the circle's small. Out on the arms, the curve straightens, and the circle swells. Curvature is one over that radius. We write it kappa. It says how far your direction turns for each metre you travel. A straight road has none.",
          items: [
            { t: 'graph', x: 79, y: 113, w: 442, h: 377, xr: [-1.7, 1.7], yr: [0, 2.9], xt: [-1, 1], yt: [1, 2], fns: [{ f: 'x^2', col: 'lime', w: 4 }], at: 0 }, { t: 'text', x: 545, y: 488, s: '$x$', col: 'dim', at: 0 }, { t: 'text', x: 318, y: 108, s: '$y$', col: 'dim', at: 0 }, { t: 'text', x: 122, y: 150, s: '$y = x^2$', col: 'lime', al: 'l', at: 0.4 },
            { t: 'circle', x: `300-130*4*${OX}^3`, y: `490-130*(3*${OX}^2+0.5)`, r: `65*(1+4*${OX}^2)^1.5`, col: 'violet', w: 3, at: 1, dur: 0.8 },
            { t: 'arrow', x1: `300-130*4*${OX}^3`, y1: `490-130*(3*${OX}^2+0.5)`, x2: `300+130*${OX}`, y2: `490-130*${OX}^2`, col: 'violet', w: 2, hs: LINE, at: 1, dur: 0.1 },
            { t: 'mover', x: `300+130*${OX}`, y: `490-130*${OX}^2`, r: 8, col: 'gold', at: 1 },
            { t: 'text', x: 620, y: 160, s: '$\\kappa = \\dfrac{1}{\\text{radius}}$', col: 'violet', px: 27, at: 5 }, { t: 'text', x: 620, y: 272, s: '$\\kappa = \\left|\\dfrac{d\\mathbf T}{ds}\\right|$', px: 26, at: 7 }, { t: 'text', x: 620, y: 345, s: 'turn per metre of road', col: 'dim', px: 19, at: 7.3 },
            { t: 'text', x: 620, y: 412, s: 'at the bottom: $\\kappa = 2$', px: 20, at: 5.5 }, { t: 'text', x: 620, y: 458, s: 'straight line: $\\kappa = 0$', px: 20, at: 8 } ] },
        { k: 'eq', h: 'Curvature from any clock',
          lines: ['\\mathbf r\' = v\\,\\mathbf T', '\\mathbf r\'\' = v\'\\,\\mathbf T + \\kappa v^2\\,\\mathbf N', '\\mathbf r\'\\times\\mathbf r\'\' = \\kappa v^3\\;\\mathbf T\\times\\mathbf N', '\\kappa = \\frac{|\\mathbf r\'\\times\\mathbf r\'\'|}{|\\mathbf r\'|^3}'], box: 3, at: [1, 2, 4, 5],
          note: '$\\mathbf T$: one unit along the path. $\\mathbf N$: one unit across it, towards the inside of the bend.',
          n: "Here's a version for any clock. Velocity is the speed v, times a unit tangent, big T. Differentiate. The speed can change, which gives v prime along T, and the direction can turn, which gives kappa v squared along N, across the path. Now cross with the velocity. T cross T is nothing, so only the turning survives. Divide by v cubed." },
        { k: 'calc', h: 'How tight is a spiral slide?', q: 'A slide follows $\\mathbf r = \\langle 3\\cos t,\\, 3\\sin t,\\, 4t\\rangle$ round a pole of radius $3$. What is the radius of its bend?',
          qn: 'A slide follows three cosine t, three sine t, four t, round a pole of radius three. What is the radius of its bend? Guess first.',
          fig: [ring(cam(740, 440, 30, 0.5, 0.3), 3, 0, 'dim', 0), ring(cam(740, 440, 30, 0.5, 0.3), 3, 9, 'dim', 0), ...wall(cam(740, 440, 30, 0.5, 0.3), 3, 9, 0.5, 0), ...space(cam(740, 440, 30, 0.5, 0.3), t => [3 * Math.cos(t), 3 * Math.sin(t), 4 * t], 2.25, 60, 'lime', 0), { t: 'text', x: 740, y: 490, s: 'radius $3$', al: 'c', col: 'dim' } ].map(x => { const y = Object.assign({}, x); delete y.at; return y; }),
          steps: [
            { s: '$\\mathbf r\' = \\langle -3\\sin t,\\; 3\\cos t,\\; 4\\rangle$, $\\;|\\mathbf r\'| = 5$', why: 'the same at every $t$', n: 'Velocity first. Its length is five, all the way down.' },
            { s: '$\\mathbf r\'\' = \\langle -3\\cos t,\\; -3\\sin t,\\; 0\\rangle$', why: 'straight at the pole', n: 'Acceleration next. It points flat, straight at the pole.' },
            { s: '$\\mathbf r\'\\times\\mathbf r\'\' = \\langle 12\\sin t,\\; -12\\cos t,\\; 9\\rangle$, of length $15$', why: '$\\sqrt{144+81} = 15$', n: 'Cross them. Twelve sine, minus twelve cosine, nine. The length is the root of a hundred and forty four plus eighty one: fifteen.' },
            { s: '$\\kappa = \\dfrac{15}{5^3} = \\dfrac{3}{25}$, so the radius is $\\dfrac{25}{3} \\approx 8.3$', why: 'not $3$: it climbs while it turns', n: "So the radius is eight point three. Not three! It climbs while it turns, so it's gentler than the pole it's wrapped around." } ] },
        { k: 'draw', h: 'A frame that rides along',
          n: "Big T points the way you're going. N points to the inside of the bend. Cross them, and you get a third arrow, B, square to both. Together they're your own private axes, and they travel with you. Curvature is how fast T swings. Torsion, tau, is how fast B tips over. If a curve stays flat on a table, B never moves, and its torsion is zero. Those two numbers, bend and twist, fix the entire shape.",
          items: [
            ...axis(H4, [0, 0, 5.5], 'z', 0, 14, 4), ...space(H4, t => [2 * Math.cos(t), 2 * Math.sin(t), t / 2], 2.5 * PI, 130, 'lime', 0),
            fr(`-2*sin${FU}/${cc}`, `2*cos${FU}/${cc}`, `0.5/${cc}`, 'gold', 0), fr(`-cos${FU}`, `-sin${FU}`, '0', 'rose', 0), fr(`0.5*sin${FU}/${cc}`, `-0.5*cos${FU}/${cc}`, `2/${cc}`, 'violet', 0),
            { t: 'mover', x: H4.X(fx, fy), y: H4.Y(fx, fy, fz), r: 8, col: 'ink', at: 0 },
            { t: 'text', x: 590, y: 155, s: '$\\mathbf T$: where you\'re going', col: 'gold', px: 22, at: 0 }, { t: 'text', x: 590, y: 205, s: '$\\mathbf N$: into the bend', col: 'rose', px: 22, at: 1 }, { t: 'text', x: 590, y: 255, s: '$\\mathbf B = \\mathbf T\\times\\mathbf N$', col: 'violet', px: 22, at: 2 },
            { t: 'text', x: 590, y: 340, s: '$\\kappa$: how fast $\\mathbf T$ swings', px: 22, at: 4 }, { t: 'text', x: 590, y: 390, s: '$\\tau$: how fast $\\mathbf B$ tips over', px: 22, at: 5 }, { t: 'text', x: 590, y: 455, s: 'flat curve: $\\tau = 0$', col: 'dim', px: 20, at: 6 } ] },
        { k: 'q', q: 'A curve is enlarged to twice its size. What happens to its curvature at matching points?',
          qn: 'Blow a curve up to twice its size. What happens to its curvature?',
          o: ['it doubles', 'it stays the same', 'it halves', 'it drops to a quarter'], c: 2, a: 'It halves',
          w: ['Every best-fitting circle doubles its radius, and $\\kappa = 1/\\text{radius}$', 'Check: $\\dfrac{|\\mathbf r\'\\times\\mathbf r\'\'|}{|\\mathbf r\'|^3}$ gains $\\dfrac{2\\cdot2}{2^3} = \\dfrac12$', 'The shape is the same, but curvature is turn per metre, and there are more metres'],
          an: 'It halves. The hugging circle doubles with everything else, and curvature is one over its radius. The shape is the same, but the same turn is now spread over twice the road.' },
      ] },

      { t: 'Two jobs for one push', sub: 'Changing speed, changing direction', s: [
        { k: 'draw', h: 'Along the path, and across it',
          n: "Here's a ball on a spring, swinging round an ellipse. The rose arrow is its acceleration, always towards the middle. Split it in two. The gold part lies along the path, and does just one thing: it changes the speed. The violet part lies across the path, and it only turns the ball. Watch the gold part flip. Ahead of the ball, it's speeding up. Behind it, it's slowing down.",
          items: [
            { t: 'path', pts: rng(90, u => [r1(290 + A * Math.cos(2 * PI * u)), r1(318 - B * Math.sin(2 * PI * u))]), col: 'lime', w: 2.6, at: 0 }, { t: 'circle', x: 290, y: 318, r: 6, fill: 'ink', at: 0 },
            { t: 'arrow', x1: bx, y1: by, x2: `${bx}-${A * KA}*${c_}${late(4)}`, y2: `${by}+${B * KA}*${s_}${late(4)}`, col: 'rose', w: 4, at: 0, dur: 0.1 },
            { t: 'arrow', x1: bx, y1: by, x2: `${bx}-${A}*${s_}*${aT}${late(9)}`, y2: `${by}-${B}*${c_}*${aT}${late(9)}`, col: 'gold', w: 5, at: 0, dur: 0.1 },
            { t: 'arrow', x1: bx, y1: by, x2: `${bx}-${B}*${c_}*${aN}${late(15)}`, y2: `${by}+${A}*${s_}*${aN}${late(15)}`, col: 'violet', w: 5, at: 0, dur: 0.1 },
            { t: 'mover', x: bx, y: by, r: 11, col: 'ink', at: 0 },
            { t: 'text', x: 600, y: 160, s: '$\\mathbf a = v\'\\,\\mathbf T + \\kappa v^2\\,\\mathbf N$', px: 26, at: 2 }, { t: 'text', x: 600, y: 245, s: '$a_T = v\' = \\dfrac{\\mathbf v\\cdot\\mathbf a}{|\\mathbf v|}$', col: 'gold', px: 23, at: 3 }, { t: 'text', x: 600, y: 300, s: 'changes the speed', col: 'gold', px: 19, at: 3.3 },
            { t: 'text', x: 600, y: 375, s: '$a_N = \\kappa v^2 = \\dfrac{|\\mathbf v\\times\\mathbf a|}{|\\mathbf v|}$', col: 'violet', px: 23, at: 4 }, { t: 'text', x: 600, y: 430, s: 'changes the direction', col: 'violet', px: 19, at: 4.3 } ] },
        { k: 'tip', warn: true, h: 'Steady does not mean safe', wrong: 'Constant speed, so no acceleration, so no force',
          p: 'Constant speed only kills $v\'\\,\\mathbf T$. On a bend, $\\kappa v^2\\,\\mathbf N$ is still there, and the tyres must supply it.',
          n: "A steady speedometer doesn't mean no acceleration. It only kills the part along the road. On a bend, the part across it is still there, and your tyres have to supply it.", strikeAt: 1 },
        { k: 'q', q: 'A car takes a bend at $30$ km/h, then the same bend at $60$ km/h. Each speed is steady. The sideways grip it needs is',
          qn: 'A car takes a bend at thirty kilometres an hour, then the same bend at sixty. How does the sideways grip it needs compare?',
          o: ['the same', 'twice as much', 'four times as much', 'eight times as much'], c: 2, a: 'Four times as much',
          w: ['$a_N = \\kappa v^2$: same road, same $\\kappa$, twice the $v$', '"The same" mixes up the road and the drive', 'Eight comes from the $|\\mathbf r\'|^3$ in the curvature formula'],
          an: 'Four times. The road is the same, so kappa is the same, and v is squared. Twice forgets the square. Eight borrows the cube from the curvature formula, and that one is for finding kappa.' },
      ] },

      { t: 'The planet, settled', sub: 'Kepler\'s laws from one cross product', s: [
        { k: 'draw', h: 'The one thing that never changes',
          n: "Back to the planet. Gravity always pulls straight at the star, so a is parallel to r. Now take the cross product r cross v, and call it h. Differentiate it. First, v cross v is zero. And r cross a is zero too, because they're parallel. So h never changes! The path must stay in one plane. And half of h is the area swept out each second. These two wedges take equal times. Close in, it's short and fat. Far out, long and thin. The same area.",
          items: [
            { t: 'path', pts: O.pts, col: 'lime', w: 2.6, at: 0 }, { t: 'circle', x: 365, y: 312, r: 14, fill: 'gold', col: 'gold', at: 0 },
            { t: 'path', pts: O.sector(-0.05, 0.05), close: true, col: 'violet', w: 2, fill: 'rgba(190,160,255,.3)', at: 9 }, { t: 'path', pts: O.sector(0.45, 0.55), close: true, col: 'violet', w: 2, fill: 'rgba(190,160,255,.3)', at: 9.4 },
            { t: 'arrow', x1: 365, y1: 312, x2: O.x, y2: O.y, col: 'blue', w: 3, hs: LINE, at: 0, dur: 0.1 }, { t: 'mover', x: O.x, y: O.y, r: 9, col: 'blue', at: 0 },
            { t: 'text', x: 600, y: 155, s: '$\\mathbf h = \\mathbf r\\times\\mathbf v$', col: 'violet', px: 27, at: 2 }, { t: 'text', x: 600, y: 215, s: '$\\mathbf h\' = \\mathbf v\\times\\mathbf v + \\mathbf r\\times\\mathbf a$', px: 23, at: 3 }, { t: 'text', x: 646, y: 263, s: '$= \\mathbf 0 + \\mathbf 0$', px: 23, at: 5 },
            { t: 'text', x: 600, y: 325, s: 'it stays in one plane', px: 20, at: 7 }, { t: 'text', x: 600, y: 395, s: '$\\dfrac{d(\\text{area})}{dt} = \\dfrac h2$', col: 'violet', px: 23, at: 8 }, { t: 'text', x: 600, y: 470, s: 'equal times, equal areas', col: 'violet', px: 20, at: 12 } ] },
        { k: 'eq', h: 'Why the path is an ellipse',
          lines: ['\\mathbf a\\times\\mathbf h = GM\\,\\mathbf u\'', '\\mathbf v\\times\\mathbf h = GM\\,\\mathbf u + \\mathbf c', 'h^2 = GM\\,r + c\\,r\\cos\\theta', 'r = \\frac{h^2/GM}{1+e\\cos\\theta},\\quad e = \\frac{c}{GM}'], box: 3, at: [1, 2, 4, 5],
          note: '$\\mathbf u = \\mathbf r/r$ points at the planet; $\\theta$ is measured from $\\mathbf c$. For $0 \\le e < 1$ it is an ellipse, with the star at a focus.',
          n: "For gravity, a cross h works out as G M times u prime, where u is a unit arrow towards the planet. Since h is constant, integrate both sides, and out comes a constant vector, c. Dot with r. The left side is h squared. Solve for r, and you have a conic, with the star at its focus. If e is below one, it closes up: an ellipse." },
        { k: 'calc', h: 'The opening, answered', q: 'In units with $GM = 1$: $\\mathbf r = \\langle 1,0,0\\rangle$ and $\\mathbf v = \\langle 0,\\,1.2,\\,0\\rangle$. Find the orbit, its farthest distance and its period.',
          qn: 'Here are your two arrows again, in units where G M is one. Position one, nought, nought. Velocity nought, one point two, nought. Find the orbit, its farthest distance, and its year.',
          fig: [
            { t: 'path', pts: O2.pts, col: 'lime', w: 3, step: 2, dur: 2.5 }, { t: 'circle', x: 812, y: 300, r: 11, fill: 'gold', col: 'gold' }, { t: 'arrow', x1: 812, y1: 300, x2: 897, y2: 300, col: 'blue', w: 3 }, { t: 'text', x: 856, y: 324, s: '$1$', al: 'c', col: 'blue' },
            { t: 'arrow', x1: 904, y1: 293, x2: 904, y2: 210, col: 'gold', w: 3 }, { t: 'text', x: 916, y: 216, s: '$\\mathbf v$', col: 'gold' }, { t: 'circle', x: 904, y: 300, r: 7, fill: 'blue', col: 'blue' },
            { t: 'line', x1: 575.5, y1: 300, x2: 798, y2: 300, col: 'rose', w: 2.4, dash: [6, 5], step: 3 }, { t: 'text', x: 690, y: 278, s: '$2.57$', al: 'c', col: 'rose', step: 3 } ],
          steps: [
            { s: '$\\mathbf h = \\mathbf r\\times\\mathbf v = \\langle 0,0,1.2\\rangle$', why: 'so $h^2 = 1.44$', n: 'First h. r cross v is one point two, straight out of the page. So h squared is one point four four.' },
            { s: '$\\mathbf c = \\mathbf v\\times\\mathbf h-\\mathbf u = \\langle 1.44-1,\\,0,\\,0\\rangle$, $\\;e = 0.44$', why: 'below $1$: an ellipse', n: 'Now c. v cross h is one point four four along x. Take away u. That leaves nought point four four: e. Below one, so it comes back.' },
            { s: '$r = \\dfrac{1.44}{1+0.44\\cos\\theta}$', why: '$\\theta = 0$ gives $r = 1$, where it started', n: 'So there is the path. At theta nought, r is one. It started at its nearest point.' },
            { s: 'Farthest: $\\;\\dfrac{1.44}{1-0.44} = 2.57$', why: '$\\theta = \\pi$', n: 'On the far side, one point four four over nought point five six: two point five seven.' },
            { s: '$a = \\tfrac12(1+2.57) = 1.79$, $\\;T = 2\\pi a^{3/2} = 15.0$', why: 'Kepler\'s third law, $T^2 = \\dfrac{4\\pi^2}{GM}a^3$', n: "Half the long axis is one point seven nine. The ellipse's area, divided by h over two, gives Kepler's third law: the period squared goes as a cubed. So its year is fifteen time units." } ] },
        { k: 'q', q: 'A planet\'s orbit has a long axis $4$ times the Earth\'s. How long is its year?',
          qn: "A planet's orbit has a long axis four times the Earth's. How long is its year?",
          o: ['$4$ years', '$8$ years', '$16$ years', '$64$ years'], c: 1, a: '$T = 4^{3/2} = 8$ years',
          w: ['$T^2 \\propto a^3$: $\\;T^2 = 64$, so $T = 8$', '$4$ would need the same speed; but it is slower out there', '$64$ is $T^2$. $16$ squares the distance'],
          an: 'Eight years. Four cubed is sixty four, and the root of that is eight. Sixty four forgets the root. Four pretends it travels as fast as we do, and out there it is slower.' },
        { k: 'xq', ctx: 'A particle moves along $\\mathbf r(t) = \\langle 3t,\\; 3t^2,\\; 2t^3\\rangle$ for $0 \\le t \\le 1$.',
          ctxn: 'A particle moves along three t, three t squared, two t cubed, for t from nought to one.',
          fig: [...axis(H5, [3.9, 0, 0], 'x', 0, -6, 20), ...axis(H5, [0, 3.9, 0], 'y', 0, 14, -4), ...axis(H5, [0, 0, 2.7], 'z', 0, 14, 2), { t: 'path', pts: rng(40, u => H5.p(3 * u, 3 * u * u, 2 * u ** 3)), col: 'lime', w: 4 }, { t: 'path', pts: rng(40, u => H5.p(3 * u, 3 * u * u, 0)), col: 'blue', w: 2, dash: [5, 6] }, { t: 'line', x1: H5.p(3, 3, 0)[0], y1: H5.p(3, 3, 0)[1], x2: H5.p(3, 3, 2)[0], y2: H5.p(3, 3, 2)[1], col: 'dim', w: 1.6, dash: [4, 5] }, { t: 'circle', x: H5.p(3, 3, 2)[0], y: H5.p(3, 3, 2)[1], r: 6, fill: 'gold', col: 'gold' }].map(x => { const y = Object.assign({}, x); delete y.at; return y; }),
          parts: [
            { q: 'Show that the speed is $3+6t^2$, and find the length of the path.', qn: 'Show that the speed is three plus six t squared, and find the length of the path.', m: 3,
              a: ['M1 $\\mathbf v = \\langle 3,\\,6t,\\,6t^2\\rangle$, $|\\mathbf v|^2 = 9+36t^2+36t^4$', 'A1 $= (3+6t^2)^2$, and $3+6t^2 > 0$', 'A1 $L = \\int_0^1(3+6t^2)\\,dt = 5$'],
              an: 'Square and add the parts of the velocity. It is a perfect square, so the root is easy. The length is five.' },
            { q: 'Find $a_T$ and $a_N$ at time $t$.', qn: 'Find the two parts of the acceleration, along the path and across it.', m: 3,
              a: ['B1 $a_T = \\dfrac{d}{dt}(3+6t^2) = 12t$', 'M1 $|\\mathbf a|^2 = 36+144t^2 = a_T^2+a_N^2$', 'A1 $a_N = 6$ at every $t$'],
              an: 'Along the path, just differentiate the speed: twelve t. Then use Pythagoras. The whole acceleration squared is thirty six plus a hundred and forty four t squared. Take off twelve t, squared. Across the path it is six, always.' },
            { q: 'Where is the path most sharply curved? Give the radius of curvature there.', qn: 'Where does it bend most sharply, and with what radius?', m: 2,
              a: ['M1 $\\kappa = \\dfrac{a_N}{v^2} = \\dfrac{6}{(3+6t^2)^2}$, greatest at $t = 0$', 'A1 $\\kappa = \\tfrac23$, radius $\\tfrac32$'],
              an: 'Kappa is six over the speed squared, so it is biggest where the speed is smallest, at the start. That is two thirds, a radius of one and a half.' } ] },
        { k: 'tip', more: true, h: 'When $\\mathbf c$ will not keep still',
          p: '$\\mathbf c$ points at the nearest point of the orbit. Inverse-square gravity keeps it fixed, so the ellipse closes. Mercury\'s turns: after every tug from the other planets is taken off, $43$ seconds of arc a century were left. In 1915, general relativity gave exactly that.',
          n: "One more thing about that constant arrow, c. It points at the orbit's nearest point, so the ellipse never turns. But Mercury's does. Allow for every other planet, and forty three seconds of arc a century are left over. Nobody could explain it, until Einstein." },
        { k: 'sum', p: ['$\\mathbf r(t) = \\langle x, y, z\\rangle$: differentiate and integrate part by part, with a constant vector each time', '$|\\mathbf r|$ constant $\\iff \\mathbf r\\cdot\\mathbf r\' = 0$', '$L = \\int|\\mathbf r\'|\\,dt$, $\\;\\kappa = \\dfrac{|\\mathbf r\'\\times\\mathbf r\'\'|}{|\\mathbf r\'|^3}$', '$\\mathbf a = v\'\\,\\mathbf T+\\kappa v^2\\,\\mathbf N$: change speed, change direction', 'Pull towards one point: $\\mathbf r\\times\\mathbf v$ never changes, and Kepler follows'],
          n: "So: a moving point is three functions on one clock. Its derivative is an arrow along the path, and integrating the length of that arrow gives the distance. Acceleration does two jobs: along the path for speed, across it for bend. And when every pull aims at one point, r cross v never changes. Two arrows were enough." },
      ] },
    ],
  });
})();
