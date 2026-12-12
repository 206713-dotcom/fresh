/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Trigonometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  const n4 = (x) => String(+x.toFixed(4)).replace('-', '−');
  const S50 = Array.from({ length: 50 }, (_, j) => j);
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  /* count the points of an N × N grid inside a convex polygon (corners anticlockwise), times one cell's area */
  const countIn = (P, N) => {
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
    const hx = (x1 - x0) / N, hy = (y1 - y0) / N; let k = 0;
    for (let i = 0; i < N; i++) { const x = x0 + (i + 0.5) * hx; for (let j = 0; j < N; j++) { const y = y0 + (j + 0.5) * hy; let ins = true; for (let e = 0; e < P.length && ins; e++) { const p = P[e], q = P[(e + 1) % P.length]; if ((q[0] - p[0]) * (y - p[1]) - (q[1] - p[1]) * (x - p[0]) < 0) ins = false; } if (ins) k++; } }
    return k * hx * hy;
  };
  /* a triangle drawn with a ruler and protractor: base PQ of length c, angle A at P and B at Q */
  const tri = (c, A, B) => {
    const P = [0, 0], Q = [c, 0], d0 = [Math.cos(A * D), Math.sin(A * D)], d1 = [Math.cos((180 - B) * D), Math.sin((180 - B) * D)];
    const t = (c * d1[1]) / (d0[0] * d1[1] - d0[1] * d1[0]);
    return [P, Q, [t * d0[0], t * d0[1]]];
  };
  /* a 3D point in an oblique drawing */
  const ob = (x, y, z) => [x + 0.5 * y, z + 0.35 * y];
  /* the roots of f between a and b, found by scanning for sign changes and then halving */
  const roots = (f, a, b, st, S) => { const out = []; for (let t = a; t < b; t += st) if (f(t) * f(t + st) < 0) out.push(S.root(f, t, t + st)); return out; };
  EL.prove.add({
    'ig-pyth': [
      { v: { a: [1, 8, 0.5, 3], b: [1, 8, 0.5, 4] },
        sim: R`Draw the square on the hypotenuse of a right-angled triangle with shorter sides $a$ and $b$. Cover it with a grid of $160\,000$ tiny squares and count those inside. Pythagoras says its area, $c^2$, equals $a^2 + b^2$.`,
        a: R`Area of the square on $c$, counted`, b: R`$a^2 + b^2$`,
        run: (v) => {
          const P = [v.a, 0], Q = [0, v.b], sq = [P, [v.a + v.b, v.a], [v.b, v.a + v.b], Q], A = countIn(sq, 400), f = v.a * v.a + v.b * v.b;
          return { a: A, b: f, ok: Math.abs(A - f) <= 0.005 * f, note: R`Counting squares gets within $0.5\%$; here it is out by $${(100 * (A - f) / f).toFixed(3)}\%$.`,
            fig: { eq: true, axes: false, polys: [{ p: [[0, 0], P, Q], c: 4, fill: true }, { p: sq, c: 1, fill: true }, { p: [[0, 0], [v.a, 0], [v.a, -v.a], [0, -v.a]], c: 0, fill: true }, { p: [[0, 0], [0, v.b], [-v.b, v.b], [-v.b, 0]], c: 2, fill: true }],
              text: [{ x: v.a / 2, y: -v.a / 2, s: 'a²' }, { x: -v.b / 2, y: v.b / 2, s: 'b²' }, { x: (v.a + v.b) / 2, y: (v.a + v.b) / 2, s: 'c²' }] } };
        }, dp: 2 },
      { v: { t: [5, 85, 1, 35], H: [1, 10, 0.5, 5] },
        lab: { t: R`\theta`, H: R`\text{hypotenuse}` },
        sim: R`Make a right-angled triangle with angle $\theta$ by walking round a circle of radius $H$, in 400 small steps, through the angle $\theta$; then measure its sides. The ratios $\frac{\text{opp}}{\text{hyp}}$, $\frac{\text{adj}}{\text{hyp}}$, $\frac{\text{opp}}{\text{adj}}$ come out as the calculator's $\sin\theta$, $\cos\theta$, $\tan\theta$, whatever the size.`,
        a: 'opp/hyp, adj/hyp, opp/adj measured', b: R`$\sin\theta$, $\cos\theta$, $\tan\theta$`,
        run: (v, S) => {
          const end = S.ode((s, p) => [-p[1] / v.H, p[0] / v.H], 0, [v.H, 0], v.H * v.t * D), adj = end[0], opp = end[1];
          const m = [opp / v.H, adj / v.H, opp / adj], f = [Math.sin(v.t * D), Math.cos(v.t * D), Math.tan(v.t * D)];
          const arc = []; for (let i = 0; i <= 30; i++) arc.push([0.25 * v.H * Math.cos(v.t * D * i / 30), 0.25 * v.H * Math.sin(v.t * D * i / 30)]);
          return { a: m.map(n4).join(', '), b: f.map(n4).join(', '), ok: m.every((x, i) => Math.abs(x - f[i]) < 1e-8 * Math.max(1, f[i])),
            fig: { eq: true, x: [-0.5, 10.5], y: [-0.5, 10.5], polys: [{ p: [[0, 0], [adj, 0], [adj, opp]], fill: true }, { p: arc, open: true, c: 1 }], fns: [{ f: (x) => Math.sqrt(Math.max(0, v.H * v.H - x * x)), a: 0, b: v.H, c: 5, d: true }],
              text: [{ x: adj / 2, y: -0.35, s: 'adj' }, { x: adj + 0.5, y: opp / 2, s: 'opp' }, { x: adj / 2 - 0.4, y: opp / 2 + 0.4, s: 'hyp' }] } };
        } }
    ],
    'ig-trigfun': [
      { v: { x: [2.5, 177.5, 5, 32.5] },
        sim: R`Scan the graphs of $\sin t$ and $\cos t$ from $0^\circ$ to $360^\circ$ for every angle where they take the same value as at $x$. Besides $x$ itself, the rule says the other solutions are $180^\circ - x$ for sine and $360^\circ - x$ for cosine.`,
        a: 'The other solution, found by scanning', b: R`$180^\circ - x$ and $360^\circ - x$`,
        run: (v, S) => {
          const s0 = Math.sin(v.x * D), c0 = Math.cos(v.x * D);
          const rs = roots((t) => Math.sin(t * D) - s0, 0.1, 360, 0.3, S), rc = roots((t) => Math.cos(t * D) - c0, 0.1, 360, 0.3, S);
          const other = (r) => r.reduce((b, t) => (Math.abs(t - v.x) > Math.abs(b - v.x) ? t : b), v.x);
          const os = other(rs), oc = other(rc);
          return { a: R`sin: $${os.toFixed(2)}^\circ$, cos: $${oc.toFixed(2)}^\circ$`, b: R`sin: $${(180 - v.x).toFixed(2)}^\circ$, cos: $${(360 - v.x).toFixed(2)}^\circ$`, ok: Math.abs(os - (180 - v.x)) < 1e-6 && Math.abs(oc - (360 - v.x)) < 1e-6,
            fig: { x: [0, 360], y: [-1.3, 1.3], fns: [{ f: (t) => Math.sin(t * D) }, { f: (t) => Math.cos(t * D), c: 1 }], segs: [{ x1: 0, y1: s0, x2: 360, y2: s0, c: 5, d: true }, { x1: 0, y1: c0, x2: 360, y2: c0, c: 5, d: true }],
              pts: [{ x: v.x, y: s0 }, { x: os, y: s0, c: 2 }, { x: v.x, y: c0, c: 1 }, { x: oc, y: c0, c: 2 }] } };
        } },
      { v: { x: [0, 360, 5, 30] },
        sim: R`Slide a copy of each graph to the right, half a degree at a time, until it lands exactly on top of the original at 50 test angles. The smallest slide that works is the period: $360^\circ$ for $\sin x$ and $180^\circ$ for $\tan x$.`,
        a: 'Smallest slide that repeats: sin, tan', b: R`$360^\circ$ and $180^\circ$`,
        run: (v) => {
          const T1 = S50.map((j) => j * 7.3 + 1), T2 = S50.slice(0, 25).map((j) => 10 + 3.1 * j);
          let ps = 0, pt = 0;
          for (let p = 0.5; p <= 400 && !(ps && pt); p += 0.5) {
            if (!ps && T1.every((t) => Math.abs(Math.sin((t + p) * D) - Math.sin(t * D)) < 1e-9)) ps = p;
            if (!pt && T2.every((t) => Math.abs(Math.tan((t + p) * D) - Math.tan(t * D)) < 1e-9 * (1 + Math.abs(Math.tan(t * D))))) pt = p;
          }
          return { a: R`$${ps}^\circ$ and $${pt}^\circ$`, b: R`$360^\circ$ and $180^\circ$`,
            note: R`At $x = ${v.x}^\circ$: $\sin x = ${n4(Math.sin(v.x * D))}$ and $\sin(x + 360^\circ) = ${n4(Math.sin((v.x + 360) * D))}$.`,
            fig: { x: [-30, 750], y: [-1.5, 1.5], fns: [{ f: (t) => Math.sin(t * D) }], pts: [{ x: v.x, y: Math.sin(v.x * D), c: 1 }, { x: v.x + 360, y: Math.sin(v.x * D), c: 1 }], segs: [{ x1: v.x, y1: -1.3, x2: v.x + 360, y2: -1.3, c: 1, d: true }] } };
        } }
    ],
    'ig-sincos': [
      { v: { A: [20, 120, 1, 50], B: [20, 50, 1, 40], c: [2, 10, 0.5, 7] },
        sim: R`Draw triangle $ABC$ with ruler and protractor: side $c$ and the angles $A$ and $B$ at its ends. Measure side $a$ from the coordinates. The sine rule predicts it from $c$ and the angles: $a = \frac{c \sin A}{\sin C}$.`,
        a: R`Side $a$, measured`, b: R`$\frac{c\sin A}{\sin C}$`,
        run: (v) => {
          const T = tri(v.c, v.A, v.B), C = 180 - v.A - v.B;
          return { a: dist(T[1], T[2]), b: v.c * Math.sin(v.A * D) / Math.sin(C * D), note: R`Angle $C = 180^\circ - A - B = ${C}^\circ$.`,
            fig: { eq: true, axes: false, polys: [{ p: T, fill: true }, { p: [T[1], T[2]], open: true, c: 1, w: 3 }], pts: [{ x: T[0][0], y: T[0][1], l: 'A', r: 2 }, { x: T[1][0], y: T[1][1], l: 'B', r: 2 }, { x: T[2][0], y: T[2][1], l: 'C', r: 2 }] } };
        }, tol: 1e-9 },
      { v: { b: [1, 8, 0.5, 5], c: [1, 8, 0.5, 6], A: [10, 170, 1, 60] },
        sim: R`Draw sides $b$ and $c$ from $A$ with the angle $A$ between them, then measure the third side $a$ from the coordinates of its ends. The cosine rule predicts $a^2 = b^2 + c^2 - 2bc\cos A$.`,
        a: R`$a$, measured`, b: R`$\sqrt{b^2 + c^2 - 2bc\cos A}$`,
        run: (v) => {
          const B = [v.c, 0], C = [v.b * Math.cos(v.A * D), v.b * Math.sin(v.A * D)], a = dist(B, C);
          return { a, b: Math.sqrt(v.b * v.b + v.c * v.c - 2 * v.b * v.c * Math.cos(v.A * D)), note: R`Pythagoras alone would say $\sqrt{b^2 + c^2} = ${Math.hypot(v.b, v.c).toFixed(3)}$; the correction $-2bc\cos A$ ${v.A < 90 ? 'shortens' : v.A > 90 ? 'lengthens' : 'is zero for'} it.`,
            fig: { eq: true, axes: false, polys: [{ p: [[0, 0], B, C], fill: true }, { p: [B, C], open: true, c: 1, w: 3 }], pts: [{ x: 0, y: 0, l: 'A', r: 2 }, { x: B[0], y: B[1], l: 'B', r: 2 }, { x: C[0], y: C[1], l: 'C', r: 2 }] } };
        }, tol: 1e-9 },
      { v: { a: [1, 8, 0.5, 6], b: [1, 8, 0.5, 4], C: [20, 160, 1, 50] },
        sim: R`Draw sides $a$ and $b$ with the angle $C$ between them, cover the triangle with a grid of $160\,000$ tiny squares and count those inside. The formula says the area is $\frac12ab\sin C$.`,
        a: 'Area counted in squares', b: R`$\frac12 ab\sin C$`,
        run: (v) => {
          const T = [[0, 0], [v.a, 0], [v.b * Math.cos(v.C * D), v.b * Math.sin(v.C * D)]], A = countIn(T, 400), f = v.a * v.b * Math.sin(v.C * D) / 2;
          return { a: A, b: f, ok: Math.abs(A - f) <= 0.02 * f, note: R`Counting squares gets within $2\%$ (worse for thin triangles); here it is out by $${(100 * (A - f) / f).toFixed(3)}\%$.`,
            fig: { eq: true, axes: false, polys: [{ p: T, fill: true }], segs: [{ x1: T[2][0], y1: T[2][1], x2: T[2][0], y2: 0, c: 1, d: true }], pts: [{ x: 0, y: 0, l: 'C', r: 2 }] } };
        }, dp: 3 }
    ],
    'ig-3d': [
      { v: { a: [1, 8, 0.5, 4], b: [1, 8, 0.5, 3], c: [1, 8, 0.5, 5] },
        sim: R`Turn the cuboid about two axes, using its own angles, until the long diagonal lies flat along the $x$-axis, then read its length off the axis. The formula says $d = \sqrt{a^2 + b^2 + c^2}$.`,
        a: 'Length read after turning', b: R`$\sqrt{a^2 + b^2 + c^2}$`,
        run: (v) => {
          const t1 = Math.atan2(v.b, v.a), x1 = v.a * Math.cos(t1) + v.b * Math.sin(t1), t2 = Math.atan2(v.c, x1), x2 = x1 * Math.cos(t2) + v.c * Math.sin(t2);
          const C = [[0, 0, 0], [v.a, 0, 0], [v.a, v.b, 0], [0, v.b, 0], [0, 0, v.c], [v.a, 0, v.c], [v.a, v.b, v.c], [0, v.b, v.c]].map((p) => ob(...p));
          const E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
          return { a: x2, b: Math.sqrt(v.a * v.a + v.b * v.b + v.c * v.c),
            fig: { eq: true, axes: false, segs: E.map(([i, j]) => ({ x1: C[i][0], y1: C[i][1], x2: C[j][0], y2: C[j][1], c: 5 })).concat([{ x1: C[0][0], y1: C[0][1], x2: C[6][0], y2: C[6][1], c: 1, w: 3 }, { x1: C[0][0], y1: C[0][1], x2: C[2][0], y2: C[2][1], c: 0, d: true }]) } };
        }, tol: 1e-9 },
      { v: { h: [0.5, 6, 0.5, 3], dx: [-5, 5, 0.5, 3], dy: [0.5, 5, 0.5, 2] },
        lab: { h: R`\text{height}`, dx: R`\text{shadow across}`, dy: R`\text{shadow back}` },
        sim: R`A rod leans from a point on the ground to a point at height $h$. Swing a pointer all the way round on the ground, a hundredth of a degree at a time, and find the smallest angle it makes with the rod: that is the angle between the rod and the plane. The formula uses the shadow: $\tan\theta = \frac{\text{height}}{\text{shadow}}$.`,
        a: 'Smallest angle with the ground, swept', b: R`$\tan^{-1}\frac{\text{height}}{\text{shadow}}$`,
        run: (v) => {
          const L = [v.dx, v.dy, v.h], len = Math.hypot(...L); let mn = 180;
          for (let i = 0; i < 36000; i++) { const p = i / 100 * D, a = Math.acos(Math.min(1, (L[0] * Math.cos(p) + L[1] * Math.sin(p)) / len)) / D; if (a < mn) mn = a; }
          const sh = Math.hypot(v.dx, v.dy), top = ob(v.dx, v.dy, v.h), foot = ob(v.dx, v.dy, 0);
          const pl = [[-6, -1, 0], [6, -1, 0], [6, 6, 0], [-6, 6, 0]].map((p) => ob(...p));
          return { a: mn, b: Math.atan(v.h / sh) / D, note: R`The shadow is $\sqrt{${v.dx < 0 ? `(${v.dx})` : v.dx}^2 + ${v.dy}^2} = ${sh.toFixed(3)}$ long.`,
            fig: { eq: true, axes: false, polys: [{ p: pl, c: 5 }], segs: [{ x1: 0, y1: 0, x2: top[0], y2: top[1], w: 3 }, { x1: 0, y1: 0, x2: foot[0], y2: foot[1], c: 1, d: true }, { x1: foot[0], y1: foot[1], x2: top[0], y2: top[1], c: 2, d: true }] } };
        }, tol: 1e-6, dp: 3 }
    ]
  });
})();
