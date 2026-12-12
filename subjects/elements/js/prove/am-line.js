/* Elements — Prove it simulations: Additional Mathematics 0606 · Straight-line graphs. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* the straight line of best fit through points [[X, Y], …] (least squares): [gradient, intercept] */
  const fit = (P) => {
    const n = P.length, mx = P.reduce((s, p) => s + p[0], 0) / n, my = P.reduce((s, p) => s + p[1], 0) / n;
    let sxy = 0, sxx = 0; P.forEach((p) => { sxy += (p[0] - mx) * (p[1] - my); sxx += (p[0] - mx) ** 2; });
    const m = sxy / sxx; return [m, my - m * mx];
  };
  const S6 = [1, 2, 3, 4, 5, 6];
  EL.prove.add({
    'am-coord': [
      { v: { bx: [-1, 6, 0.5, 5], by: [-4, 5, 0.5, 0], cx: [-5, 6, 0.5, 2], cy: [-4, 5, 0.5, 4] },
        lab: { bx: 'x_2', by: 'y_2', cx: 'x_3', cy: 'y_3' },
        sim: R`The triangle has corners $(-3, -2)$, $(x_2, y_2)$ and $(x_3, y_3)$. Slice it into 4000 thin vertical strips, measure where each strip enters and leaves the triangle, and add up the strips. Compare with the shoelace formula.`,
        a: 'Area of 4000 strips', b: 'The shoelace formula',
        run: (v, S) => {
          const P = [[-3, -2], [v.bx, v.by], [v.cx, v.cy]];
          const lo = Math.min(...P.map((p) => p[0])), hi = Math.max(...P.map((p) => p[0]));
          const width = (x) => {
            const ys = [];
            for (let i = 0; i < 3; i++) { const [x1, y1] = P[i], [x2, y2] = P[(i + 1) % 3]; if (x1 !== x2 && (x - x1) * (x - x2) <= 0) ys.push(y1 + (y2 - y1) * (x - x1) / (x2 - x1)); }
            return ys.length ? Math.max(...ys) - Math.min(...ys) : 0;
          };
          const strips = hi > lo ? S.strips(width, lo, hi, 4000) : 0;
          const [[x1, y1], [x2, y2], [x3, y3]] = P;
          return { a: strips, b: 0.5 * Math.abs((x1 * y2 + x2 * y3 + x3 * y1) - (x2 * y1 + x3 * y2 + x1 * y3)),
            fig: { x: [-6, 7], y: [-5, 6], eq: true, polys: [{ p: P, fill: true }], segs: S.range(0, 23).map((i) => { const x = lo + (hi - lo) * (i + 0.5) / 24, w = width(x); let yb = Infinity; for (let k = 0; k < 3; k++) { const [a1, b1] = P[k], [a2, b2] = P[(k + 1) % 3]; if (a1 !== a2 && (x - a1) * (x - a2) <= 0) yb = Math.min(yb, b1 + (b2 - b1) * (x - a1) / (a2 - a1)); } return { x1: x, y1: Number.isFinite(yb) ? yb : 0, x2: x, y2: (Number.isFinite(yb) ? yb : 0) + w, c: 1, w: 1 }; }),
              pts: P.map((p) => ({ x: p[0], y: p[1], c: 4 })) } };
        }, tol: 1e-4 },
      { v: { bx: [0, 5, 0.5, 3], by: [1, 5, 0.5, 3], x: [-5, 6, 0.1, 1] },
        lab: { bx: 'x_B', by: 'y_B' },
        sim: R`$A$ is $(-2, -1)$ and $B$ is $(x_B, y_B)$. On the vertical line through $x$, search for the point that is the same distance from $A$ as from $B$. The perpendicular bisector $y - \bar y = -\frac{1}{m_{AB}}(x - \bar x)$ says where it is.`,
        a: R`Height of the equidistant point`, b: 'The perpendicular bisector',
        run: (v, S) => {
          const A = [-2, -1], B = [v.bx, v.by], d2 = (P, Q) => (P[0] - Q[0]) ** 2 + (P[1] - Q[1]) ** 2;
          const y = S.root((t) => d2([v.x, t], A) - d2([v.x, t], B), -200, 200);
          const xm = (A[0] + B[0]) / 2, ym = (A[1] + B[1]) / 2, m = (B[1] - A[1]) / (B[0] - A[0]), L = (x) => ym - (x - xm) / m;
          return { a: y, b: L(v.x),
            note: R`Distance to $A$: ${Math.sqrt(d2([v.x, y], A)).toFixed(4)}; to $B$: ${Math.sqrt(d2([v.x, y], B)).toFixed(4)}.`,
            fig: { x: [-7, 8], y: [-6, 8], eq: true, fns: [{ f: L, c: 1, d: true }], segs: [{ x1: A[0], y1: A[1], x2: B[0], y2: B[1], c: 4 }, { x1: v.x, y1: y, x2: A[0], y2: A[1], c: 5, d: true }, { x1: v.x, y1: y, x2: B[0], y2: B[1], c: 5, d: true }],
              pts: [{ x: A[0], y: A[1], c: 4, l: 'A' }, { x: B[0], y: B[1], c: 4, l: 'B' }, { x: xm, y: ym, c: 1 }, { x: v.x, y, c: 2 }] } };
        }, tol: 1e-9 }
    ],
    'am-linearise': [
      { v: { a: [0.5, 5, 0.5, 2], n: [-2, 3, 0.5, 1.5] },
        sim: R`Take six measurements of $y = ax^n$ at $x = 1, 2, \ldots, 6$. Plot $\lg y$ against $\lg x$ and fit the best straight line through the points: its gradient is $n$ and its intercept is $\lg a$.`,
        a: 'Gradient of the line of best fit', b: R`$n$`,
        run: (v) => {
          const P = S6.map((x) => [Math.log10(x), Math.log10(v.a * Math.pow(x, v.n))]), [m, c] = fit(P);
          return { a: m, b: v.n, ok: Math.abs(m - v.n) < 1e-9 && Math.abs(c - Math.log10(v.a)) < 1e-9,
            note: R`Intercept of the line: ${c.toFixed(4)}; $\lg a = ${Math.log10(v.a).toFixed(4)}$.`,
            fig: { x: [-0.1, 0.9], fns: [{ f: (X) => m * X + c, c: 1 }], pts: P.map((p) => ({ x: p[0], y: p[1] })), text: [{ x: 0.8, y: c + m * 0.8 + 0.25, s: 'lg y', c: 5 }] } };
        } },
      { v: { A: [0.5, 5, 0.5, 3], b: [0.5, 3, 0.1, 1.5] },
        sim: R`Take six measurements of $y = Ab^x$ at $x = 0, 1, \ldots, 5$. Plot $\lg y$ against $x$ and fit the best straight line through the points: its gradient is $\lg b$ and its intercept is $\lg A$.`,
        a: 'Gradient of the line of best fit', b: R`$\lg b$`,
        run: (v) => {
          const P = [0, 1, 2, 3, 4, 5].map((x) => [x, Math.log10(v.A * Math.pow(v.b, x))]), [m, c] = fit(P);
          return { a: m, b: Math.log10(v.b), ok: Math.abs(m - Math.log10(v.b)) < 1e-9 && Math.abs(c - Math.log10(v.A)) < 1e-9,
            note: R`Intercept of the line: ${c.toFixed(4)}; $\lg A = ${Math.log10(v.A).toFixed(4)}$.`,
            fig: { x: [-0.5, 5.5], fns: [{ f: (X) => m * X + c, c: 1 }], pts: P.map((p) => ({ x: p[0], y: p[1] })) } };
        } }
    ]
  });
})();
