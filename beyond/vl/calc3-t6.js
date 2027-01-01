// Calculus 3, topic 6 — The curvature of surfaces. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: K positive gold, K negative blue, K zero green; the first principal direction rose, the second violet; what is being measured lime.
(function () {
  const PI = Math.PI, TAU = 2 * PI, { sin, cos, tan, sqrt, atan, exp, cosh, sinh, abs } = Math;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), GOLD = hex('#e8bd62'), BLUE = hex('#6fb4f5'), ZERO = hex('#7fc79b'), LIME = hex('#e4eeb2');
  const blend = (a, b, k) => a.map((x, i) => mix(x, b[i], cl(k)));
  const byK = (K, s) => blend(ZERO, K > 0 ? GOLD : BLUE, abs(K) / (s || .25));
  /* ---------- a small painter for shaded surfaces: quads sorted from the back, seen by a camera that may turn ---------- */
  const cam = (yaw, pit, S, ox, oy) => { const a = cos(yaw), b = sin(yaw), c = cos(pit), d = sin(pit); return p => { const X = p[0] * a - p[1] * b, Y = p[0] * b + p[1] * a; return [ox + X * S, oy - (p[2] * c + Y * d) * S, Y * c - p[2] * d]; }; };
  const quads = (P, F, [a, b, n], [c, d, m], colour, o) => {
    o = o || {}; const G = [], out = []; for (let i = 0; i <= n; i++) { G.push([]); for (let j = 0; j <= m; j++) { const p = F(a + (b - a) * i / n, c + (d - c) * j / m); G[i].push([p, P(p)]); } }
    for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) {
      const q = [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]], e = q[2][0].map((x, k) => x - q[0][0][k]), f = q[3][0].map((x, k) => x - q[1][0][k]), N = [e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]], L = Math.hypot(...N) || 1;
      const lit = o.flat ? 1 : .4 + .6 * abs((N[0] * .35 - N[1] * .5 + N[2] * .79) / L), cc = typeof colour === 'function' ? colour(a + (b - a) * (i + .5) / n, c + (d - c) * (j + .5) / m) : colour;
      out.push({ q: q.map(x => x[1]), z: q.reduce((s, x) => s + x[1][2], 0) / 4, c: cc.map(x => Math.round(x * lit)), a: o.a == null ? .94 : o.a, li: o.li && i % o.li === 0, lj: o.lj && j % o.lj === 0, lc: o.lc });
    } return out; };
  const paint = (g, ...lists) => { g.save(); g.lineJoin = 'round'; [].concat(...lists).sort((x, y) => y.z - x.z).forEach(({ q, c, a, li, lj, lc }) => { const s = `rgba(${c},${a})`; g.fillStyle = s; g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fill(); if (a > .6) { g.strokeStyle = s; g.lineWidth = .8; g.stroke(); } g.strokeStyle = lc || 'rgba(10,25,20,.42)'; g.lineWidth = 1.1; const e = (u, v) => { g.beginPath(); g.moveTo(u[0], u[1]); g.lineTo(v[0], v[1]); g.stroke(); }; if (li) e(q[0], q[3]); if (lj) e(q[0], q[1]); }); g.restore(); };
  const run = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
  // a curve in space; where `front` says no it is drawn faint
  const trail = (g, P, pts, c, w, k, front) => { const L = Math.max(1, Math.round((pts.length - 1) * (k == null ? 1 : cl(k)))); if (k != null && k <= 0) return; g.save(); g.strokeStyle = c; g.lineWidth = w || 3; g.lineCap = 'round'; for (let i = 0; i < L; i++) { const a = P(pts[i]), b = P(pts[i + 1]); g.globalAlpha = front && !front(a) ? .22 : 1; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } g.restore(); };
  const spot = (g, p, r, c) => { g.save(); g.fillStyle = c; g.strokeStyle = 'rgba(10,25,20,.8)'; g.lineWidth = 2; g.beginPath(); g.arc(p[0], p[1], r, 0, TAU); g.fill(); g.stroke(); g.restore(); };
  // a scene painted here: `on(k)` is how far something that starts with sentence k has come, `at(k)` the seconds since then
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, T, K) { const at = k => t - BVLCore.uAt(this, k) * this.d, on = (k, d) => ease(at(k) / (d || 1)); d2(g, { t, at, on, C: K.C, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'left', '500') }); } });
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al });
  const num = (v, d) => { const s = abs(v).toFixed(d == null ? 2 : d); return (v < 0 && +s ? '−' : '') + s; };

  // the slice: s along it, v across it; `sag` bends it down along its length, `fold` bends it up across
  const slice = (sag, fold) => (s, v) => { const L = 3.1, A = Math.max(1e-4, sag), x = sin(A * s) / A * L, z = -(1 - cos(A * s)) / A * L, w = v * 1.05 * (1 - s), c = Math.max(1e-4, fold), y = sin(c * w) / c, r = (1 - cos(c * w)) / c; return [x - 1.4 + r * sin(A * s), y, z + r * cos(A * s)]; };
  const TOP = [[.16, -.45], [.2, .42], [.36, 0], [.5, -.45], [.55, .4], [.72, 0]];
  const pizza = (g, P, F) => {
    paint(g, quads(P, F, [0, 1, 26], [-1, 1, 16], () => GOLD));
    TOP.forEach(([s, v]) => { g.save(); g.fillStyle = '#c9604a'; g.beginPath(); for (let i = 0; i <= 24; i++) { const a = i / 24 * TAU, p = P(F(s + .047 * cos(a), v + .135 * sin(a) / (1 - s))); i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); } g.fill(); g.restore(); });
    trail(g, P, run(20, k => F(0, -1 + 2 * k)), '#b9813f', 17); trail(g, P, run(20, k => F(0, -1 + 2 * k)), '#dca861', 9);
  };
  const quad = (k1, k2) => (r, a) => [r * cos(a), r * sin(a), .5 * r * r * (k1 * cos(a) ** 2 + k2 * sin(a) ** 2)];
  const torus = (R, r) => (u, v) => [(R + r * cos(u)) * cos(v), (R + r * cos(u)) * sin(v), r * sin(u)];
  const ball = R => (f, l) => [R * sin(f) * cos(l), R * sin(f) * sin(l), R * cos(f)];
  const great = (a, b) => { const d = Math.acos(cl(a[0] * b[0] + a[1] * b[1] + a[2] * b[2], -1, 1)), s = sin(d) || 1; return k => [0, 1, 2].map(i => (sin((1 - k) * d) * a[i] + sin(k * d) * b[i]) / s); };
  const near = p => p[2] < .02;
  // the dented ball: turned from the profile r(f) = 1 - a exp(-(f/0.55)^2), with its K and its total worked out from the profile
  const dent = a => { const r = f => 1 - a * exp(-((f / .55) ** 2)), q = f => [r(f) * sin(f), r(f) * cos(f)], h = 1e-3; const K = f => { f = cl(f, .0035, PI - .0035); const A = q(f - h), B = q(f), D = q(f + h), p = [(D[0] - A[0]) / 2 / h, (D[1] - A[1]) / 2 / h], s = [(D[0] - 2 * B[0] + A[0]) / h / h, (D[1] - 2 * B[1] + A[1]) / h / h], v = Math.hypot(...p); return [(p[0] * s[1] - s[0] * p[1]) / v ** 3 * p[1] / (B[0] * v), B[0] * v]; }; let sum = 0; for (let i = 0; i < 900; i++) { const f = (i + .5) / 900 * PI, k = K(f); sum += k[0] * k[1] * TAU * PI / 900; } return { F: (f, l) => [q(f)[0] * cos(l), q(f)[0] * sin(l), q(f)[1]], K: f => K(f)[0], sum }; };
  // a wire drawing for a board with a figure beside it
  const wire = (P, F, [a, b, n], [c, d, m], col) => [...run(n, k => run(24, j => P(F(a + (b - a) * k, c + (d - c) * j)).slice(0, 2))), ...run(m, k => run(24, j => P(F(a + (b - a) * j, c + (d - c) * k)).slice(0, 2)))].map(pts => ({ t: 'path', pts, col, w: 1.3, dur: .6 }));
  const PR = cam(-.5, .5, 21, 752, 330), roof = (x, y) => [x, y, .5 * 2.2 * (.07 * x * x - .04 * x * y + .04 * y * y)];
  const E1 = [2 / sqrt(5), -1 / sqrt(5)], E2 = [1 / sqrt(5), 2 / sqrt(5)], across = (e, L) => run(24, k => { const s = (2 * k - 1) * L; return PR(roof(s * e[0], s * e[1])).slice(0, 2); });

  BVL.add('calc3-t6', {
    title: 'The curvature of surfaces',
    intro: 'Why folding a slice of pizza stops it drooping, why every flat map is wrong, and how adding up the bending of a surface counts its holes. One number does it all: Gauss’s K.',
    chapters: [
      { t: 'The slice that stops drooping', sub: 'You already use this theorem', s: [
        fx('Fold it, and it stands up',
          "Pick up a slice of pizza by the crust. The tip droops, and there goes the cheese. So you do what everybody does: you pinch the crust into a valley. And the tip comes up straight. You added nothing. You only bent it sideways, so why can't it bend down any more? The answer's a theorem from eighteen twenty seven. It also says that every flat map of the world is wrong.",
          [T(665, 190, 'bent down', 1, 'rose', 23), T(665, 250, 'bent sideways', 2, 'violet', 23), T(665, 310, '…and never both', 5, 'ink', 23)],
          (g, { t, on }) => { const f = on(2, 2.4), sag = mix(.12 + .95 * on(1, 1.6), .03, f) + .03 * sin(2 * t) * (1 - f); pizza(g, cam(-.5 + .1 * sin(.35 * t), .5, 142, 350, 262 + 45 * f), slice(sag, 1.75 * f)); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say how much a surface bends, in any direction', 'Turn that into one number, $K$, and read its sign', 'Work out $K$ from a formula $z = f(x, y)$', 'Say what bending can change, and what it can’t', 'Add $K$ up over a whole surface, and count its holes'],
          n: "First we measure the bending. Then we boil it down to one number that nobody can bend away." },
      ] },

      { t: 'How bent, and which way?', sub: 'A surface bends differently in every direction', s: [
        fx('A curve first: the circle that fits',
          "Start with a curve. How bent is it here? Slide in the circle that fits it best. On a tight bend, that's a small circle. On a lazy stretch, it's huge. So take one over the radius, and call it kappa. A straight line gets zero.",
          [T(640, 170, '$\\kappa = \\dfrac{1}{r}$', 5, 'lime', 30), { t: 'hl', x: 615, y: 122, w: 170, h: 96, at: 5.3 }],
          (g, { t, at, on, C, say }) => {
            const f = x => .9 * sin(1.25 * x), S = 92, X = x => 320 + S * x, Y = y => 320 - S * y, x = -1.25664 + 1.03 * on(4, 1.6) + 1.48328 * on(5, 2.4) - 1.25664 * on(6, 1.6), y = f(x), p = 1.125 * cos(1.25 * x), q = -1.40625 * sin(1.25 * x), k = q / (1 + p * p) ** 1.5, R = 1 / k, n = sqrt(1 + p * p), cx = x - p / n * R, cy = y + R / n;
            g.save(); g.beginPath(); g.rect(0, 104, 600, 400); g.clip(); g.strokeStyle = C.gold; g.lineWidth = 4; g.beginPath(); const e = on(0, 1.6); run(120, j => -2.7 + 5.4 * j * e).forEach((z, i) => i ? g.lineTo(X(z), Y(f(z))) : g.moveTo(X(z), Y(f(z)))); g.stroke();
            const a = on(2, .8); if (a > 0) { g.globalAlpha = a; g.strokeStyle = C.lime; g.fillStyle = 'rgba(228,238,178,.1)'; g.lineWidth = 2.6; if (abs(R) < 60) { g.beginPath(); g.arc(X(cx), Y(cy), abs(R) * S, 0, TAU); if (abs(R) < 1.5) g.fill(); g.stroke(); } else { g.beginPath(); g.moveTo(X(x - 9), Y(y - 9 * p)); g.lineTo(X(x + 9), Y(y + 9 * p)); g.stroke(); } if (abs(R) < 2.4) { g.setLineDash([6, 6]); g.beginPath(); g.moveTo(X(x), Y(y)); g.lineTo(X(cx), Y(cy)); g.stroke(); g.setLineDash([]); } } g.restore();
            if (on(1) > 0) spot(g, [X(x), Y(y)], 8, C.rose);
            if (on(5) > .5) { say('radius   ' + (abs(R) > 50 ? 'huge' : num(abs(R))), 640, 290, C.ink, 24); say('kappa   ' + num(abs(k)), 640, 340, C.lime, 24); } }),
        fx('It depends which way you face',
          "Now stand on a surface. How bent is it? It depends which way you face. Put up a pole, and slice down through it. The cut's a curve, so it has a kappa. Turn the slice, and it changes. This way it bends up: positive. A quarter turn later it bends down: negative. And in between, there's a direction where it's straight.",
          [{ t: 'graph', x: 610, y: 190, w: 290, h: 230, xr: [0, 180], yr: [-.32, .72], xt: [[90, '90°'], [180, '180°']], yt: [[.6, '0.6'], [-.2, '−0.2']], fns: [{ f: '0.6*cos(x*pi/180)^2-0.2*sin(x*pi/180)^2', col: 'gold' }], at: 5 }, T(610, 150, 'kappa, as you turn', 5, 'gold', 20), T(755, 455, 'direction', 5, 'dim', 18, 'c')],
          (g, { t, at, on, C }) => {
            const P = cam(-.55, .5, 92, 300, 345), a = PI * ease(at(5) / 5.2) + PI / 2 * on(7, 1.6) - PI / 6 * on(8, 1.6), K = .6 * cos(a) ** 2 - .2 * sin(a) ** 2, d = [cos(a), sin(a)], pl = on(3.4, .9), L = [quads(P, quad(.6, -.2), [0, 2.25, 12], [0, TAU, 44], () => blend(ZERO, [240, 244, 232], .1), { li: 3, lj: 11 })];
            if (pl > 0) L.push(quads(P, (s, z) => [s * d[0], s * d[1], z], [-2.3, 2.3, 22], [-.75, .95 + .85 * pl, 9], LIME, { a: .2 * pl, flat: 1 })); paint(g, ...L);
            if (on(3) > 0) { const b = P([0, 0, 0]), e = P([0, 0, 1.75 * on(3)]); g.strokeStyle = C.ink; g.lineWidth = 3.4; g.beginPath(); g.moveTo(b[0], b[1]); g.lineTo(e[0], e[1]); g.stroke(); }
            trail(g, P, run(40, k => { const s = -2.25 + 4.5 * k; return [s * d[0], s * d[1], .5 * K * s * s]; }), abs(K) < .012 ? C.green : K > 0 ? C.gold : C.blue, 5.5, on(4, 1.1)); spot(g, P([0, 0, 0]), 8, C.rose);
            if (on(5.3) > .6) { const th = ((a * 180 / PI) % 180.001 + 180) % 180.001; spot(g, [610 + 290 * th / 180, 420 - 230 * (K + .32) / 1.04], 8, C.rose); } }),
        { k: 'eq', h: 'Two numbers give you every direction',
          lines: ['z \\approx \\tfrac12\\left(\\kappa_1x^2+\\kappa_2y^2\\right)', 'x = s\\cos\\theta, \\qquad y = s\\sin\\theta', 'z \\approx \\tfrac12\\left(\\kappa_1\\cos^2\\theta+\\kappa_2\\sin^2\\theta\\right)s^2', '\\kappa(\\theta) = \\kappa_1\\cos^2\\theta+\\kappa_2\\sin^2\\theta'], box: 3, at: [1, 3, 4, 5],
          note: 'Euler, 1760. $\\kappa_1$ and $\\kappa_2$, the principal curvatures, are the largest and the smallest, at right angles.', noteAt: 6,
          n: "Is there a pattern? Close up, and with the axes turned the right way, every smooth surface is half kappa one x squared, plus half kappa two y squared. Walk out a distance s, at an angle theta. So x is s cos theta, and y is s sine theta. Put those in, and it's a parabola. Its bend is kappa one cos squared, plus kappa two sine squared. That's Euler, seventeen sixty. And the biggest and smallest bends are always at right angles." },
        { k: 'calc', h: 'A path over the pass', q: 'At the top of a mountain pass, $\\kappa_1 = 0.6$ and $\\kappa_2 = -0.2$ per metre. How much does the ground bend at $30^\\circ$ from the first direction? Which directions are straight?',
          qn: 'At the top of a mountain pass, kappa one is nought point six, and kappa two is minus nought point two. How much does the ground bend at thirty degrees from the first direction? And which directions are straight?',
          steps: [
            { s: '$\\kappa(30^\\circ) = 0.6\\left(\\tfrac34\\right)-0.2\\left(\\tfrac14\\right) = 0.40$', why: '$\\cos^230^\\circ = \\tfrac34$ and $\\sin^230^\\circ = \\tfrac14$', n: 'Cos squared of thirty is three quarters, and sine squared is a quarter. That comes to nought point four.' },
            { s: 'Straight: $0.6\\cos^2\\theta = 0.2\\sin^2\\theta$', why: 'the up and the down cancel', n: 'Straight means the up part and the down part cancel.' },
            { s: '$\\tan^2\\theta = 3$, so $\\theta = \\pm60^\\circ$', why: 'a saddle always has two straight ways through', n: 'So tan squared is three, and theta is sixty degrees, either side. Every saddle has two of these straight ways through.' } ] },
        { k: 'q', q: '$\\kappa_1 = 0.8$ and $\\kappa_2 = 0.3$ per metre. What is the curvature at $60^\\circ$ from the first direction?',
          qn: 'Kappa one is nought point eight, and kappa two is nought point three. What is the curvature at sixty degrees from the first direction?',
          o: ['$0.425$', '$0.550$', '$0.660$', '$0.675$'], c: 0, a: '$0.8\\left(\\tfrac14\\right)+0.3\\left(\\tfrac34\\right) = 0.425$',
          w: ['At $60^\\circ$ you face mostly along the second direction, so the answer is nearer $0.3$', '$0.675$ swaps cos and sine; $0.660$ forgets the squares', '$0.550$ is the average, right only at $45^\\circ$'],
          an: "Nought point four two five. At sixty you're mostly facing the second way, so it's nearer nought point three. The last one swaps cos and sine. And the third forgets to square." },
      ] },

      { t: 'Multiply them', sub: 'One number for a point', s: [
        fx('Bowl, trough, saddle',
          "Gauss took those two numbers and multiplied them. He called the answer K. What does it tell you? Both positive: that's a bowl, and K is positive. Now relax one of them to zero. It's a trough, and K is zero. Keep going, until it bends the other way. A saddle, and K is negative. What about a dome? Both negative, so K is positive again. K doesn't care which way is up.",
          [T(630, 150, '$K = \\kappa_1\\kappa_2$', 1, 'lime', 28)],
          (g, { t, at, on, C, say }) => {
            const k1 = mix(.5, -.5, on(8, 1.8)), k2 = mix(mix(mix(.5, 0, on(4, 1.8)), -.5, on(6, 1.8)), -.5, on(8)), K = k1 * k2, P = cam(-.55 + .12 * sin(.3 * t), .52, 96, 320, 320);
            paint(g, quads(P, quad(k1, k2), [0, 2.1, 12], [0, TAU, 44], () => byK(K, .2), { li: 3, lj: 11 }));
            trail(g, P, run(30, k => quad(k1, k2)(abs(-2.1 + 4.2 * k), k < .5 ? PI : 0)), C.rose, 4.6); trail(g, P, run(30, k => quad(k1, k2)(abs(-2.1 + 4.2 * k), k < .5 ? -PI / 2 : PI / 2)), C.violet, 4.6);
            if (on(3) > .2) { say('kappa one', 630, 230, C.rose, 22); say(num(k1), 905, 230, C.rose, 24, 'right'); say('kappa two', 630, 275, C.violet, 22); say(num(k2), 905, 275, C.violet, 24, 'right'); const c = abs(K) < .004 ? C.green : K > 0 ? C.gold : C.blue; say('K', 630, 335, c, 28); say(num(K), 905, 335, c, 28, 'right'); } }),
        { k: 'def', term: 'Gaussian curvature $K$, mean curvature $H$',
          text: '$K = \\kappa_1\\kappa_2$, the product. $H = \\tfrac12(\\kappa_1+\\kappa_2)$, the average. Since $\\kappa$ is measured per metre, $K$ is per square metre. A ball of radius $R$ has $K = \\dfrac{1}{R^2}$.',
          n: "There's an average too, called H. We'll need it once, for soap. Mind the units: K is one over a length squared. Make a ball twice as wide, and its K drops to a quarter." },
        { k: 'tip', warn: true, h: 'The drinks can', wrong: 'A can is curved, so its $K$ is not zero',
          p: 'Across the can, $\\kappa_1 = \\dfrac1r$. Along it, $\\kappa_2 = 0$. So $K = 0$. In Gauss’s sense a can is flat.',
          n: "Surely a drinks can is curved? Not for Gauss. Along it, it's dead straight, so one number is zero, and that kills the product. A can is flat. It sounds like a technicality. It's the whole secret.", strikeAt: 1 },
      ] },

      { t: 'Straight from the formula', sub: 'K from second derivatives', s: [
        { k: 'eq', h: '$K$ for a graph $z = f(x, y)$',
          lines: ['K = f_{xx}f_{yy}-f_{xy}^2 \\qquad\\text{where the ground is level}', 'K = \\frac{f_{xx}f_{yy}-f_{xy}^2}{\\left(1+f_x^2+f_y^2\\right)^2} \\qquad\\text{anywhere}'], box: 1, at: [1, 4],
          note: 'Top or bottom: $K > 0$. Saddle: $K < 0$. It is the second derivative test.', noteAt: 2.5,
          n: "Mostly you're handed a formula: z is f of x and y. Where the ground's level, K is f x x times f y y, minus f x y squared. Seen that before? It's the second derivative test, and it was asking for the sign of K. On a slope, you divide: by one, plus both slopes squared, all squared." },
        fx('The same bend, spread thin',
          "Here's z equals x y. In the middle it's level, and K is minus one. Now walk out to the point one, one. The second derivatives haven't changed. But the ground's steeper, so the same bend is spread over more surface. K has dropped to minus a ninth. Leave out the bottom, and you're nine times too big.",
          [T(600, 150, '$z = xy$', 0, 'ink', 26), T(600, 215, '$f_{xx} = f_{yy} = 0,\\quad f_{xy} = 1$', 1, 'dim', 20), T(600, 290, '$K = \\dfrac{-1}{(1+x^2+y^2)^2}$', 1.5, 'blue', 23)],
          (g, { t, at, on, C, say }) => {
            const P = cam(-.9 + .1 * sin(.3 * t), 0.62, 74, 320, 300), F = (x, y) => [x, y, x * y], s = on(2, 3.4), K = -1 / (1 + 2 * s * s) ** 2;
            paint(g, quads(P, F, [-1.45, 1.45, 24], [-1.45, 1.45, 24], (x, y) => blend(ZERO, BLUE, 1.15 / (1 + x * x + y * y) ** 2), { li: 4, lj: 4 })); trail(g, P, run(20, k => F(k * s, k * s)), C.lime, 3.4); spot(g, P(F(s, s)), 9, C.rose);
            if (on(1.5) > .6) { say('at (' + num(s, 1) + ', ' + num(s, 1) + ')', 600, 375, C.rose, 22); say('K = ' + num(K), 600, 420, C.blue, 28); } }),
        { k: 'calc', h: 'A glass roof', q: 'A glass roof panel is measured near its lowest point, where it is level: $f_{xx} = 0.07$, $f_{yy} = 0.04$, $f_{xy} = -0.02$ per metre. Find $K$, the two principal curvatures, and the tightest radius.',
          qn: 'A glass roof panel is level at its lowest point, and its second derivatives are on the board. Find K, the principal curvatures, and the tightest radius.',
          fig: [...wire(PR, roof, [-7, 7, 7], [-7, 7, 7], 'dim'), { t: 'path', pts: across(E1, 7), col: 'rose', w: 4.5, step: 2 }, { t: 'path', pts: across(E2, 7), col: 'violet', w: 4.5, step: 2 }, { t: 'circle', x: 752, y: 330, r: 6, fill: 'gold', col: 'gold' }],
          steps: [
            { s: '$K = 0.07(0.04)-(-0.02)^2 = 0.0024\\text{ m}^{-2}$', why: 'level, so there is nothing to divide by', n: "It's level, so there's nothing to divide by. K is nought point nought nought two four." },
            { s: '$\\kappa_1+\\kappa_2 = 0.11$, $\\;\\kappa_1\\kappa_2 = 0.0024$', why: 'the eigenvalues of $\\begin{pmatrix}0.07&-0.02\\\\-0.02&0.04\\end{pmatrix}$', n: 'The principal curvatures are the eigenvalues of that little matrix. So they add to its trace, and multiply to K.' },
            { s: '$\\kappa_1 = 0.08$, $\\;\\kappa_2 = 0.03$', why: 'the eigenvectors are at right angles', n: 'That gives nought point nought eight, and nought point nought three. Their directions are at right angles, as Euler promised.' },
            { s: 'Tightest radius $= \\dfrac{1}{0.08} = 12.5$ m', why: 'the larger curvature is the smaller circle', n: 'The tightest radius is one over the bigger one. Twelve and a half metres.' } ] },
        fx('One doughnut, three kinds of point',
          "Now a doughnut. On the outside, it bends away from you in both directions. Gold: K is positive, like a ball. Now go over the top and into the hole. Round the tube it still bends away. Round the hole it bends towards you. That's a saddle, so blue. Somewhere between gold and blue, K has to be zero. It's the ring on the very top, and the one it sits on. So K can change from point to point.",
          [T(620, 155, 'outside: $K = +0.25$', 2, 'gold', 22), T(620, 210, 'in the hole: $K = -0.50$', 6, 'blue', 21), T(620, 265, 'top ring: $K = 0$', 8, 'green', 22), T(620, 335, 'tube $1$, middle ring $3$', 2, 'dim', 18)],
          (g, { t, at, on, C, say }) => {
            const P = cam(.25 * t * .35, .82, 61, 315, 315), F = torus(3, 1), yaw = .0875 * t, v = -yaw - .3, u = mix(mix(.1, PI, on(3, 3.6)), PI / 2, on(8, 1.6)), K = x => cos(x) / (3 + cos(x));
            paint(g, quads(P, F, [0, TAU, 26], [0, TAU, 54], x => byK(K(x), .2)));
            if (on(8) > 0) trail(g, P, run(80, k => F(PI / 2, k * TAU)), C.green, 4, on(8, 1.8)); spot(g, P(F(u, v)), 10, C.rose);
            if (on(2) > .6) say('K here = ' + num(K(u)), 620, 400, C.rose, 26); }),
        { k: 'q', q: 'What is $K$ on the bowl $z = x^2+y^2$ at the point $(1, 0)$?', qn: 'What is K on the bowl z equals x squared plus y squared, at the point one, nought?',
          o: ['$4$', '$\\dfrac45$', '$\\dfrac{4}{25}$', '$\\dfrac{1}{25}$'], c: 2, a: '$K = \\dfrac{2\\times2-0}{(1+2^2)^2} = \\dfrac{4}{25}$',
          w: ['$f_x = 2x = 2$ there, so the bottom is $(1+4)^2 = 25$', '$4$ is right only at the very bottom; $\\tfrac45$ forgets to square the bracket', '$\\tfrac{1}{25}$ uses the coefficients, not the second derivatives'],
          an: 'Four over twenty five. Both second derivatives are two, so the top is four. The slope is two, so the bottom is five, squared. Four belongs at the bottom of the bowl. And four fifths forgets that last square.' },
      ] },

      { t: 'The number you can’t bend away', sub: 'Gauss’s remarkable theorem', s: [
        fx('Ask somebody who lives in the paper',
          "Draw a triangle on a sheet of paper, and roll the paper up. Now ask an ant that lives in the paper. The sides are as long as before. The angles are the same. Nothing stretched, so the ant can't tell it happened. And our two numbers? Kappa one has grown. Kappa two is zero. And K hasn't moved.",
          [T(635, 150, 'sides: the same', 2, 'lime', 21), T(635, 195, 'angles: the same', 3, 'lime', 21)],
          (g, { t, at, on, C, say }) => {
            const A = .001 + 4.3 * ease(at(.35) / 3.2), W = 5, P = cam(-.5 + .1 * sin(.3 * t), .5, 82, 330, 300 - 55 * ease(at(.35) / 3.2)), F = (s, y) => [W / A * sin(A * s), y, -W / A * (1 - cos(A * s))], k1 = A / W, tri = [[-.2, -.95], [.22, -.75], [-.02, 1]];
            paint(g, quads(P, F, [-.5, .5, 40], [-1.5, 1.5, 10], () => ZERO, { li: 4, lj: 2 })); tri.forEach((a, i) => { const b = tri[(i + 1) % 3]; trail(g, P, run(24, k => F(mix(a[0], b[0], k), mix(a[1], b[1], k))), C.rose, 4.6, on(0, 1.2)); });
            if (on(5) > .3) { say('kappa one', 635, 290, C.rose, 22); say(num(k1), 905, 290, C.rose, 24, 'right'); } if (on(6.5) > .2) { say('kappa two', 635, 335, C.violet, 22); say('0', 905, 335, C.violet, 24, 'right'); } if (on(8) > .2) { say('K', 635, 395, C.green, 28); say('0', 905, 395, C.green, 28, 'right'); } }),
        fx('Gauss, 1827: bend it all you like',
          "Is that just luck, because paper's flat? Here's a soap film between two rings. It pulls so tight that the two bends cancel. That's H equal to zero. K is negative all over. Now cut it down one side and twist it, with no stretching. It becomes a spiral ramp. A new shape, and every point has kept its K. Gauss called this his remarkable theorem. If you don't stretch a surface, you can't change K.",
          [T(605, 160, 'soap film: $H = 0$', 3, 'ink', 21), T(605, 205, '$K < 0$ everywhere', 4, 'blue', 21), T(605, 300, 'bent, not stretched', 8, 'dim', 20), T(605, 345, 'so $K$ stays the same', 9, 'lime', 23), { t: 'hl', x: 590, y: 318, w: 325, h: 54, at: 9.4 }],
          (g, { t, at, on, C }) => {
            const th = PI / 2 * (1 - ease(at(5.2) / 5.5)), P = cam(.35 * t * .5, .3, 57, 320, 318), F = (u, v) => [cos(th) * sinh(v) * sin(u) + sin(th) * cosh(v) * cos(u), -cos(th) * sinh(v) * cos(u) + sin(th) * cosh(v) * sin(u), u * cos(th) + v * sin(th)], V = 1.35;
            paint(g, quads(P, F, [-PI, PI, 54], [-V, V, 18], (u, v) => blend(ZERO, BLUE, .15 + 1.1 / cosh(v) ** 4), { li: 6, lj: 3 })); [-V, V].forEach(v => trail(g, P, run(70, k => F(-PI + TAU * k, v)), C.ink, 3.6)); }),
        fx('So, the pizza',
          "So back to your slice. Flat dough has K equal to zero, and dough doesn't stretch much. So K must stay zero. Fold it, and kappa one is big. But kappa one times kappa two still has to be zero. So kappa two has no choice. And kappa two is the droop.",
          [T(690, 170, '$K = 0$, always', 2, 'green', 24), T(690, 235, '$\\kappa_1$: big', 3, 'violet', 24), T(690, 300, '$\\kappa_1\\kappa_2 = 0$', 4, 'ink', 24), T(690, 365, 'so $\\kappa_2 = 0$', 5, 'rose', 24), { t: 'hl', x: 672, y: 338, w: 200, h: 54, at: 5.5 }],
          (g, { t, at, on, C }) => { const f = on(3, 1.6), P = cam(-.5 + .1 * sin(.35 * t), .5, 142, 350, 265 + 42 * f), F = slice(mix(1, .02, f), 1.75 * f); pizza(g, P, F); trail(g, P, run(24, k => F(.3, -1 + 2 * k)), '#c9b4ff', 6, on(3.4)); trail(g, P, run(24, k => F(.06 + .9 * k, 0)), '#ff8a7a', 6, on(5)); }),
        { k: 'q', q: 'One cut is allowed. Which of these can then be pressed flat, with no stretching and no creases?', qn: 'One cut is allowed. Which of these can then be pressed flat, with no stretching and no creases?',
          o: ['Half an orange skin', 'A paper cone', 'A contact lens', 'A saddle-shaped crisp'], c: 1, a: 'A paper cone',
          w: ['From the tip to the rim a cone is straight, so $K = 0$ all over its side', 'The orange skin and the lens have $K > 0$: they split at the edge', 'The crisp has $K < 0$: too much edge, so it creases'],
          an: "The cone. From tip to rim it's straight, so K is zero. The orange skin and the lens have positive K, so their edges split. And the crisp has too much edge, so it wrinkles." },
        { k: 'draw', h: 'Every flat map has to lie',
          n: "The Earth has positive K, and a flat map has none. So every map stretches something. Mercator kept compass directions right, and paid in area. At the equator, nothing's wrong. At sixty degrees north, everything's four times too big. Greenland's at about seventy two, so it's ten times too big. So it looks the size of Africa. Africa's really fourteen times bigger.",
          items: [
            { t: 'chart', x: 90, y: 150, w: 380, h: 310, vals: [1, 1, 1, 1, 1], to: [1, 1.33, 2, 4, 10.5], toAt: 2.5, labels: ['0°', '30°', '45°', '60°', '72°'], cols: ['green', 'lime', 'gold', 'gold', 'rose'], max: 11, dp: 1, pre: '×', px: 18, at: 2 },
            T(90, 125, 'area on the map', 2, 'dim', 18), T(280, 510, 'latitude', 2.2, 'dim', 18, 'c'),
            { t: 'art', x: 545, y: 440, s: 1, paths: [{ d: 'M0 0L0 -193L193 -193L193 0Z', fill: 'rgba(232,189,98,.3)', col: 'gold', w: 3, len: 800 }], at: 5 }, T(641, 343, 'Africa', 5, 'gold', 22, 'c'),
            { t: 'art', x: 760, y: 440, s: '1+2.24*((1-cos(0.7*((t+4.488-abs(t-4.488))/2)))/2)', paths: [{ d: 'M0 0L0 -51.6L51.6 -51.6L51.6 0Z', fill: 'rgba(246,165,138,.3)', col: 'rose', w: 3, len: 240 }], at: 5, until: 7 },
            { t: 'art', x: 760, y: 440, s: 1, paths: [{ d: 'M0 0L0 -51.6L51.6 -51.6L51.6 0Z', fill: 'rgba(246,165,138,.3)', col: 'rose', w: 3, len: 240 }], at: 7.3 },
            T(760, 468, 'Greenland', 5, 'rose', 20), Object.assign(T(545, 510, 'on the map', 5, 'dim', 20), { until: 7 }), T(545, 510, 'the truth', 7.3, 'lime', 20) ] },
      ] },

      { t: 'Curvature from the inside', sub: 'What the ant can measure', s: [
        fx('A circle that comes up short',
          "How would an ant find K, if it can never look from outside? Here's one way. Walk a fixed distance out, in every direction, and then walk round the edge. On flat ground, once round is two pi times that distance. On a ball, the edge curls in, so it comes up short. On a saddle it's wavy, and it's too long. The ant measures the difference, and that tells it K.",
          [T(250, 480, 'ball: too short', 4, 'gold', 22, 'c'), T(700, 480, 'saddle: too long', 5, 'blue', 22, 'c'), T(480, 512, 'flat ground: $2\\pi r$', 3, 'ink', 20, 'c')],
          (g, { t, at, on, C }) => {
            const P = cam(.18 * t, .55, 145, 250, 330), F = ball(1), a = .05 + 1.15 * on(2, 2.6), fr = p => p[2] < .05; paint(g, quads(P, F, [0, a, 12], [0, TAU, 44], () => GOLD), quads(P, F, [a, PI, 16], [0, TAU, 44], () => blend(ZERO, [20, 50, 42], .62)));
            [0, 1, 2, 3, 4, 5, 6, 7].forEach(i => trail(g, P, run(14, k => F(k * a, i * PI / 4)), 'rgba(240,244,232,.55)', 2, null, fr)); trail(g, P, run(70, k => F(a, k * TAU)), C.rose, 5, on(3.3, 1.4), fr); spot(g, P([0, 0, 1]), 6, C.ink);
            const s = on(5, 2); if (s > 0) { const Q = cam(.18 * t, .6, 118, 700, 300), R = .1 + 1.25 * s, G = (r, l) => [r * cos(l), r * sin(l), .55 * r * r * cos(2 * l)]; paint(g, quads(Q, G, [0, R, 10], [0, TAU, 48], () => BLUE, { lj: 6 })); trail(g, Q, run(90, k => G(R, k * TAU)), C.rose, 5); spot(g, Q([0, 0, 0]), 6, C.ink); } }),
        { k: 'calc', h: 'Round the North Pole', q: 'Walk $1000$ km from the North Pole in every direction. How much shorter than $2\\pi r$ is the circle you reach? ($R = 6371$ km)',
          qn: 'Walk a thousand kilometres from the North Pole, in every direction. How much shorter than two pi r is the circle you reach?',
          fig: [{ t: 'circle', x: 750, y: 330, r: 160, col: 'dim' }, { t: 'line', x1: 750, y1: 330, x2: 750, y2: 170, col: 'dim', w: 2, dash: [6, 6] }, { t: 'circle', x: 750, y: 170, r: 6, fill: 'ink' }, { t: 'path', pts: run(20, k => [750 + 160 * sin(.55 * k), 330 - 160 * cos(.55 * k)]), col: 'gold', w: 5 }, { t: 'text', x: 800, y: 142, s: '$r = 1000$', col: 'gold', px: 19 }, { t: 'line', x1: 750, y1: 330, x2: 833.6, y2: 193.6, col: 'dim', w: 2, step: 0 }, { t: 'text', x: 800, y: 285, s: '$R$', step: 0 }, { t: 'line', x1: 750, y1: 193.6, x2: 833.6, y2: 193.6, col: 'rose', w: 4, step: 1 }, { t: 'text', x: 854, y: 180, s: '$R\\sin\\theta$', col: 'rose', step: 1, px: 19 }, { t: 'text', x: 766, y: 262, s: '$\\theta$', step: 0, px: 19 }],
          steps: [
            { s: '$\\theta = \\dfrac{1000}{6371} = 0.15696$ rad', why: 'arc over radius', n: "From the Earth's centre, that walk is an angle: arc over radius." },
            { s: 'True radius: $6371\\sin\\theta = 995.9$ km', why: 'the edge has curled in', n: "The edge has curled in. So the circle's true radius is R sine theta: nine hundred and ninety six, near enough." },
            { s: '$2\\pi(995.9) = 6257.4$ km, not $6283.2$', why: 'compare with flat ground', n: 'Times two pi, and compare with flat ground.' },
            { s: 'Short by $25.8$ km. And $\\tfrac{\\pi}{3}Kr^3 = 25.8$ too', why: 'that is how the ant gets $K$', n: "Nearly twenty six kilometres short. For a small circle, the shortfall's a third of pi, times K, times r cubed. Turn that round, and the ant has K." } ] },
        fx('Or measure a triangle',
          "Or try a triangle. On a ball, straight means a great circle, the straightest path there is. Go from the North Pole down to the equator. Turn, and go a quarter of the way round. Then head home. Three right angles: two hundred and seventy degrees. Shrink it, and the extra melts away. Grow it, and it comes back. The extra, in radians, is K times the area.",
          [T(595, 160, 'angles add up to', 5, 'dim', 20), T(595, 330, 'sum $-\\;\\pi = K\\times$ area', 8, 'lime', 23), { t: 'hl', x: 580, y: 300, w: 335, h: 60, at: 8.4 }],
          (g, { t, at, on, C, say }) => {
            const yaw = .12 * sin(.3 * t), P = cam(yaw, .5, 185, 320, 320), F = ball(1), c = PI / 2 - 1.25 * on(6, 1.8) + 1.25 * on(7, 1.6), l = -PI / 2 - PI / 4, N = [0, 0, 1], A = F(c, l), B = F(c, l + PI / 2), e = [great(N, A), great(A, B), great(B, N)];
            paint(g, quads(P, F, [0, PI, 26], [0, TAU, 44], () => blend(ZERO, [20, 50, 42], .5), { li: 0, lj: 0 })); trail(g, P, run(80, k => F(PI / 2, k * TAU)), 'rgba(240,244,232,.35)', 1.6, null, near);
            if (on(5) > 0) { g.save(); g.fillStyle = `rgba(232,189,98,${.45 * on(5)})`; g.beginPath(); [].concat(...e.map(f => run(24, f))).forEach((p, i) => { const q = P(p); i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1]); }); g.fill(); g.restore(); }
            e.forEach((f, i) => trail(g, P, run(40, f), C.rose, 5, on(2 + i, 1.3))); [N, A, B].forEach((p, i) => on(2 + .5 * i) > .5 && spot(g, P(p), 7, C.gold));
            if (on(5) > .5) say(num(90 + 2 * atan(1 / Math.max(1e-9, cos(c))) * 180 / PI, 0) + '°', 595, 215, C.gold, 40); }),
        fx('The arrow that came back turned',
          "One more, the strangest. Take an arrow round the same triangle, and never let it turn. Down to the equator, pointing south. Along the equator, still pointing south. Back up to the pole, still pointing south. And it's home, at a right angle to how it left. The curvature inside the loop turned it.",
          [T(620, 200, 'left like this', 1, 'violet', 21), T(620, 245, 'came back like this', 5, 'rose', 21), T(620, 320, 'turned by $K\\times$ area', 6, 'lime', 23)],
          (g, { t, at, on, C, arrow }) => {
            const P = cam(0, .62, 185, 320, 325), F = ball(1), l = -PI / 2 - PI / 4, N = [0, 0, 1], A = F(PI / 2, l), B = F(PI / 2, l + PI / 2), S = [[great(N, A), 2], [great(A, B), 3], [great(B, N), 4]];
            paint(g, quads(P, F, [0, PI, 26], [0, TAU, 44], () => blend(ZERO, [20, 50, 42], .5), {})); S.forEach(([f]) => trail(g, P, run(40, f), 'rgba(232,189,98,.75)', 3));
            const a = k => cl(at(k) / 2.2), s = a(4) > 0 ? 2 : a(3) > 0 ? 1 : 0, k = a(2 + s), p = S[s][0](s === 1 ? ease(k) : k), south = s === 0 ? F(PI / 2 * k + PI / 2, l) : s === 1 ? [0, 0, -1] : F(PI / 2 * (1 - k) + PI / 2, l + PI / 2), put = (q, d, c, w) => { const x = P(q), y = P(q.map((v, i) => v + .5 * d[i])); arrow(g, x[0], x[1], y[0], y[1], c, w || 5, 1, 17); };
            if (on(1) > 0) put(N, F(PI / 2, l), C.violet, 4); if (on(2) > 0) put(p, south, C.rose, 5); spot(g, P(N), 7, C.gold); if (on(2) > 0) spot(g, P(p), 6, C.ink); }),
        { k: 'q', q: 'On a ball of radius $100$ m, the angles of a triangle add up to $182^\\circ$. What is its area?', qn: 'On a ball of radius a hundred metres, the angles of a triangle add up to a hundred and eighty two degrees. What is its area?',
          o: ['$3.5\\text{ m}^2$', '$349\\text{ m}^2$', '$20\\,000\\text{ m}^2$', '$31\\,800\\text{ m}^2$'], c: 1, a: 'area $= R^2\\times$ excess $= 10^4\\times0.0349 = 349\\text{ m}^2$',
          w: ['The extra is $2^\\circ = 0.0349$ radians, and $K = 1/R^2$', '$20\\,000$ leaves the $2$ in degrees', '$31\\,800$ forgets to take away $\\pi$; $3.5$ multiplies by $R$, not $R^2$'],
          an: "Three hundred and forty nine. The extra is two degrees, but it has to be in radians. Divide by K, which means times R squared. Twenty thousand leaves it in degrees. And the last one forgets to take away pi." },
      ] },

      { t: 'Add it all up', sub: 'Gauss and Bonnet count the holes', s: [
        fx('Dent it, and the total won’t budge',
          "Add up K over a whole surface. On a ball, K is one over R squared, and there's four pi R squared of it. So the total's four pi, for a marble or a planet. Push in a dent. The bottom of the dent's a bowl, and its rim bends harder: more gold. But its sides are saddles: blue. They cancel exactly. Still four pi.",
          [T(650, 170, '$\\dfrac{1}{R^2}\\times4\\pi R^2 = 4\\pi$', 2, 'gold', 24)],
          (g, { t, at, on, C, say }) => {
            const a = .5 * ease(at(3) / 2.4) + (at(6) > 0 ? .1 * sin(1.2 * at(6)) : 0), D = dent(a), P = cam(.1 * t, .8, 180, 320, 325); paint(g, quads(P, D.F, [0, PI, 46], [0, TAU, 46], f => byK(D.K(f), 1.1), { lj: 0 }));
            if (on(2.5) > .3) { say('total', 650, 270, C.dim, 22); say(num(D.sum), 650, 320, C.gold, 40); } }),
        fx('And a doughnut adds up to nothing',
          "And the doughnut? Gold outside, blue inside. Add them up, and you get nothing. Fat or thin: still nothing. Put in a second hole, and it's minus four pi. Each hole takes away four pi more. So add up how a thing bends, and you've counted its holes. That's the theorem of Gauss and Bonnet.",
          [T(620, 150, 'no holes: $\\;4\\pi$', 0, 'gold', 23), T(620, 200, 'one hole: $\\;0$', 2, 'green', 23), T(620, 250, 'two holes: $\\;-4\\pi$', 4, 'blue', 23), T(770, 350, '$\\displaystyle\\iint K\\,dA = 4\\pi(1-g)$', 5, 'lime', 22, 'c'), { t: 'hl', x: 605, y: 308, w: 330, h: 84, at: 5.4 }, T(770, 420, '$g$: the number of holes', 5.6, 'dim', 18, 'c')],
          (g, { t, at, on }) => { const r = 1 + (at(3) > 0 ? .55 * sin(.9 * at(3)) : 0), P = cam(.09 * t, .8, 55, 325, 318); paint(g, quads(P, torus(2.9, r), [0, TAU, 26], [0, TAU, 54], x => byK(cos(x) / (r * (2.9 + r * cos(x))), .22))); }),
        { k: 'tip', oly: true, h: 'Count the corners of a football',
          p: 'Flat patches, so all the curvature sits at the corners. Each of its $60$ corners has $108^\\circ+120^\\circ+120^\\circ = 348^\\circ$: $12^\\circ$ missing. $60\\times12^\\circ = 720^\\circ = 4\\pi$. A cube: $8\\times90^\\circ = 720^\\circ$.',
          n: "Take a football made of flat pentagons and hexagons. All its curvature sits at the sixty corners. At each one, twelve degrees are missing. Sixty times twelve is seven hundred and twenty: four pi. A cube has eight corners, with ninety missing at each. Seven hundred and twenty again." },
        { k: 'q', q: 'A pretzel has three holes. What is $\\iint K\\,dA$ over its whole surface?', qn: 'A pretzel has three holes. What is the total of K over its whole surface?',
          o: ['It depends how it is baked', '$-12\\pi$', '$-8\\pi$', '$0$'], c: 2, a: '$4\\pi(1-3) = -8\\pi$',
          w: ['Start at $4\\pi$, and each hole takes away $4\\pi$', '$-12\\pi$ forgets the $4\\pi$ you began with', 'Baking moves the curvature about. The total stays'],
          an: "Minus eight pi. You begin with four pi, and lose four pi three times. Minus twelve forgets where you began. And baking can't change the total." },
      ] },

      { t: 'Put it together', sub: 'One surface, all the tools', s: [
        { k: 'xq', ctx: 'A surface has the equation $z = \\tfrac32x^2+2xy$, and $O$ is the origin.', ctxn: 'A surface has the equation on the board. O is the origin.',
          parts: [
            { q: 'Show that the surface is level at $O$, and find $K$ there.', qn: 'Show that the surface is level at O, and find K there.', m: 3,
              a: ['B1 $f_x = 3x+2y$ and $f_y = 2x$ are both $0$ at $O$', 'M1 $f_{xx} = 3$, $f_{yy} = 0$, $f_{xy} = 2$', 'A1 $K = 3(0)-2^2 = -4$'],
              an: 'Both slopes are zero at O, so say so. The second derivatives are three, zero and two. K is minus four.' },
            { q: 'Find the principal curvatures at $O$.', qn: 'Find the principal curvatures at O.', m: 2,
              a: ['M1 sum $3$, product $-4$: $\\;\\kappa^2-3\\kappa-4 = 0$', 'A1 $\\kappa_1 = 4$, $\\kappa_2 = -1$'],
              an: 'They add up to three, and multiply to minus four. So four, and minus one.' },
            { q: 'At what angle to the first principal direction is the surface straight?', qn: 'At what angle to the first principal direction is the surface straight?', m: 2,
              a: ['M1 $4\\cos^2\\theta-\\sin^2\\theta = 0$', 'A1 $\\tan\\theta = \\pm2$, so $\\theta = \\pm63.4^\\circ$'], w: 'One of these is the $y$-axis. Put $x = 0$, and $z = 0$: a straight line lying in the surface.',
              an: "Set Euler's formula to zero. Tan theta is two, either way: sixty three point four degrees. One of those is the y axis, and it really is a straight line." },
            { q: 'Could a piece of it near $O$ be made by bending a flat metal sheet?', qn: 'Could a piece of it near O be made by bending a flat metal sheet?', m: 1,
              a: ['B1 No: a flat sheet has $K = 0$, and bending cannot change $K$'],
              an: "No. A flat sheet has K zero, and bending can't change it. You'd have to stretch the metal." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Every direction: $\\kappa = \\kappa_1\\cos^2\\theta+\\kappa_2\\sin^2\\theta$', '$K = \\kappa_1\\kappa_2$: bowl $+$, trough $0$, saddle $-$', '$K = \\dfrac{f_{xx}f_{yy}-f_{xy}^2}{(1+f_x^2+f_y^2)^2}$', 'Bending without stretching never changes $K$', 'Triangle on a surface: angle sum $-\\;\\pi = K\\times$ area, when $K$ is constant', 'Whole surface: $\\iint K\\,dA = 4\\pi(1-g)$'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Two bends give you the rest. Multiply them for K. From a formula, don't forget the bottom. Bend without stretching, and K stays put. An ant can find it with a triangle. And the grand total counts the holes. So why fold your pizza? Because K is zero." },
      ] },
    ] });
})();
