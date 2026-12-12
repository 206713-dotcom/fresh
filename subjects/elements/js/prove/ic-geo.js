/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Geometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  const n2 = (x) => String(+x.toFixed(2)).replace('-', '−');
  const n3 = (x) => String(+x.toFixed(3)).replace('-', '−');
  /* the angle between two directions from a point, measured from coordinates (degrees, 0 to 180) */
  const ang = (P, A, B) => { const u = [A[0] - P[0], A[1] - P[1]], w = [B[0] - P[0], B[1] - P[1]]; return Math.atan2(Math.abs(u[0] * w[1] - u[1] * w[0]), u[0] * w[0] + u[1] * w[1]) / D; };
  /* a triangle drawn with a ruler and protractor: base PQ of length L turned through rot, angles A at P and B at Q */
  const tri = (x, y, L, rot, A, B) => {
    const P = [x, y], Q = [x + L * Math.cos(rot * D), y + L * Math.sin(rot * D)];
    const d0 = [Math.cos((rot + A) * D), Math.sin((rot + A) * D)], d1 = [Math.cos((rot + 180 - B) * D), Math.sin((rot + 180 - B) * D)];
    const t = ((Q[0] - P[0]) * d1[1] - (Q[1] - P[1]) * d1[0]) / (d0[0] * d1[1] - d0[1] * d1[0]);
    return [P, Q, [P[0] + t * d0[0], P[1] + t * d0[1]]];
  };
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  /* where line P + s(u) meets line Q + t(w) */
  const meet = (P, u, Q, w) => { const den = u[0] * w[1] - u[1] * w[0], s = ((Q[0] - P[0]) * w[1] - (Q[1] - P[1]) * w[0]) / den; return [P[0] + s * u[0], P[1] + s * u[1]]; };
  const lab3 = (T, n, c) => T.map((p, i) => ({ x: p[0], y: p[1], l: n[i], c, r: 2 }));
  EL.prove.add({
    'ic-construct': [
      { v: { n: [1000, 50000, 1000, 25000], e: [0.5, 8, 0.1, 3], s: [0.5, 8, 0.1, 4] },
        lab: { e: R`\text{km east}`, s: R`\text{km north}` },
        sim: R`A town is $e$ km east and $s$ km north of another. Draw them on a map at $1 : n$ (every real length shrunk $n$ times), measure the map length in cm, and multiply by $n$. Compare it with the real distance measured on the ground.`,
        a: 'Real distance on the ground (km)', b: R`Map length $\times\ n$ (km)`,
        run: (v) => {
          const real = Math.hypot(v.e, v.s), mx = v.e * 100000 / v.n, my = v.s * 100000 / v.n, map = Math.hypot(mx, my);
          return { a: real, b: map * v.n / 100000,
            note: R`On the map the towns are $${map.toFixed(2)}$ cm apart. Divide by $100\,000$ to turn cm into km.`,
            fig: { eq: true, x: [-1, Math.max(9, mx + 1)], y: [-1, Math.max(9, my + 1)], polys: [{ p: [[0, 0], [v.e, v.s]], open: true, c: 5 }, { p: [[0, 0], [mx, my]], open: true, c: 1 }],
              pts: [{ x: v.e, y: v.s, c: 5, l: 'real (km)' }, { x: mx, y: my, c: 1, l: 'map (cm)' }, { x: 0, y: 0 }] } };
        }, tol: 1e-9 },
      { v: { t: [0, 359, 1, 65] },
        lab: { t: R`\theta` },
        sim: R`Walk 5 km from $A$ on a bearing of $\theta$ to reach $B$. Then measure the bearing of $A$ from $B$ with a protractor (clockwise from north). The rule says it is $\theta \pm 180^\circ$.`,
        a: 'Bearing back, measured', b: R`$\theta \pm 180^\circ$`,
        run: (v) => {
          const th = v.t * D, B = [5 * Math.sin(th), 5 * Math.cos(th)];
          let back = Math.atan2(0 - B[0], 0 - B[1]) / D; back = ((back % 360) + 360) % 360; if (back > 359.9999999) back -= 360;
          const f = v.t < 180 ? v.t + 180 : v.t - 180;
          return { a: back, b: f,
            fig: { x: [-7, 7], y: [-7, 7], eq: true, axes: false, segs: [{ x1: 0, y1: -1, x2: 0, y2: 6, c: 5, d: true }, { x1: B[0], y1: B[1] - 1, x2: B[0], y2: B[1] + 2, c: 5, d: true }], arrows: [{ x1: 0, y1: 0, x2: B[0], y2: B[1] }],
              pts: [{ x: 0, y: 0, l: 'A' }, { x: B[0], y: B[1], c: 1, l: 'B' }], text: [{ x: 0, y: 6.5, s: 'N' }, { x: B[0], y: B[1] + 2.5, s: 'N' }] } };
        }, tol: 1e-9, dp: 2 }
    ],
    'ic-similar': [
      { v: { A: [20, 100, 1, 55], B: [20, 70, 1, 45], L: [1, 8, 0.1, 6] },
        sim: R`Draw triangle $ABC$ with angles $A$ and $B$ on a base of 3, and triangle $PQR$ with the same angles on a base of $L$, turned and moved. Measure all six sides from the coordinates and divide each new side by the side it matches. They all give the same scale factor $k$.`,
        a: R`$\frac{QR}{BC}$ and $\frac{RP}{CA}$, measured`, b: R`$k = \frac{PQ}{AB}$`,
        run: (v) => {
          const T1 = tri(-6, -1, 3, 0, v.A, v.B), T2 = tri(0, -3, v.L, 20, v.A, v.B);
          const k = dist(T2[0], T2[1]) / dist(T1[0], T1[1]), q = dist(T2[1], T2[2]) / dist(T1[1], T1[2]), r = dist(T2[2], T2[0]) / dist(T1[2], T1[0]);
          return { a: `${n3(q)} and ${n3(r)}`, b: n3(k), ok: Math.abs(q - k) < 1e-9 * k && Math.abs(r - k) < 1e-9 * k,
            note: k > 1 ? R`$k > 1$: an enlargement.` : k < 1 ? R`$k < 1$: a reduction.` : R`$k = 1$: the triangles are the same size (congruent).`,
            fig: { eq: true, polys: [{ p: T1, fill: true }, { p: T2, c: 1, fill: true }], pts: lab3(T1, ['A', 'B', 'C'], 0).concat(lab3(T2, ['P', 'Q', 'R'], 1)) } };
        }, dp: 3 },
      { v: { k: [1.2, 3, 0.1, 2], s: [1, 4, 0.5, 2], A: [30, 110, 5, 70] },
        lab: { k: 'k', s: R`\text{small base}`, A: R`\text{angle at the base}` },
        sim: R`Draw a small triangle, then enlarge it from a centre $O$ by scale factor $k$: for each corner, measure its distance from $O$ along a ray, multiply that distance by $k$, and mark the new corner. Measure the sides of the large triangle from the coordinates. The rule says $\text{large} = \text{small} \times k$, and $\text{small} = \text{large} \div k$.`,
        a: 'Sides of the large triangle, measured', b: R`$\text{small} \times k$`,
        run: (v) => {
          const T = tri(1, 0.5, v.s, 0, v.A, 50), O = [0, 0];
          const big = T.map((p) => { const d = Math.hypot(p[0], p[1]) * v.k, f = Math.atan2(p[1], p[0]); return [d * Math.cos(f), d * Math.sin(f)]; });
          const sm = [0, 1, 2].map((i) => dist(T[i], T[(i + 1) % 3])), lg = [0, 1, 2].map((i) => dist(big[i], big[(i + 1) % 3]));
          return { a: lg.map(n2).join(', '), b: sm.map((x) => n2(x * v.k)).join(', '), ok: lg.every((x, i) => Math.abs(x - sm[i] * v.k) < 1e-9 * x) && sm.every((x, i) => Math.abs(lg[i] / v.k - x) < 1e-9 * x),
            note: R`Small sides: $${sm.map(n2).join(',\\ ')}$. Going back, each large side $\div\ ${v.k}$ gives the small side again.`,
            fig: { eq: true, x: [-0.5, Math.max(...big.map((q) => q[0])) + 0.5], y: [-0.5, Math.max(...big.map((q) => q[1])) + 0.5], polys: [{ p: T, fill: true }, { p: big, c: 1, fill: true }], segs: big.map((p) => ({ x1: 0, y1: 0, x2: p[0], y2: p[1], c: 5, d: true })), pts: [{ x: O[0], y: O[1], c: 4, l: 'O' }] } };
        }, dp: 2 }
    ],
    'ic-angles': [
      { v: { n: [3, 12, 1, 6] },
        sim: R`Draw a random $n$-sided polygon (it may have a reflex angle), measure every interior angle from the coordinates of its corners, and add them up. The formula says the total is $(n - 2) \times 180^\circ$.`,
        a: 'Angles measured and added', b: R`$(n - 2) \times 180^\circ$`,
        run: (v, S) => {
          const g = S.range(1, v.n).map(() => 0.4 + S.rand()), tot = g.reduce((s, x) => s + x, 0);
          let t = 0; const P = g.map((x) => { t += x; const th = 2 * Math.PI * t / tot, r = 1.2 + 2.8 * S.rand(); return [r * Math.cos(th), r * Math.sin(th)]; });
          let sum = 0;
          P.forEach((p, i) => {
            const nx = P[(i + 1) % v.n], pr = P[(i + v.n - 1) % v.n], e1 = [nx[0] - p[0], nx[1] - p[1]], e2 = [pr[0] - p[0], pr[1] - p[1]];
            let a = Math.atan2(e1[0] * e2[1] - e1[1] * e2[0], e1[0] * e2[0] + e1[1] * e2[1]); if (a < 0) a += 2 * Math.PI; sum += a / D;
          });
          return { a: sum, b: (v.n - 2) * 180, fig: { eq: true, x: [-4.5, 4.5], y: [-4.5, 4.5], axes: false, polys: [{ p: P, fill: true }], pts: P.map((p) => ({ x: p[0], y: p[1], c: 1, r: 3 })) } };
        }, dp: 2 },
      { v: { n: [3, 12, 1, 5], s: [1, 4, 0.5, 3] },
        lab: { s: R`\text{size}` },
        sim: R`Draw a regular polygon with $n$ equal sides, its corners spaced evenly round a circle. At one corner, measure the turn from one side to the next (the exterior angle) and the angle inside, from the coordinates. The rules say $e = \frac{360^\circ}{n}$ and $i = 180^\circ - e$.`,
        a: 'Exterior and interior angles, measured', b: R`$\frac{360^\circ}{n}$ and $180^\circ - e$`,
        run: (v) => {
          const P = []; for (let k = 0; k < v.n; k++) { const t = Math.PI / 2 + 2 * Math.PI * k / v.n; P.push([v.s * Math.cos(t), v.s * Math.sin(t)]); }
          const pr = P[v.n - 1], p = P[0], nx = P[1], d1 = [p[0] - pr[0], p[1] - pr[1]], d2 = [nx[0] - p[0], nx[1] - p[1]];
          const e = Math.abs(Math.atan2(d1[0] * d2[1] - d1[1] * d2[0], d1[0] * d2[0] + d1[1] * d2[1])) / D, i = ang(p, pr, nx);
          const sides = P.map((q, k) => dist(q, P[(k + 1) % v.n]));
          return { a: `${n2(e)}°, ${n2(i)}°`, b: `${n2(360 / v.n)}°, ${n2(180 - 360 / v.n)}°`, ok: Math.abs(e - 360 / v.n) < 1e-9 && Math.abs(i - (180 - 360 / v.n)) < 1e-9,
            note: R`All $${v.n}$ sides measure $${n3(sides[0])}$. Going backwards: $360 \div ${n2(360 / v.n)} = ${v.n}$ sides.`,
            fig: { eq: true, x: [-5, 5], y: [-4.5, 4.5], axes: false, polys: [{ p: P, fill: true }], segs: [{ x1: p[0], y1: p[1], x2: p[0] + d1[0] * 0.6, y2: p[1] + d1[1] * 0.6, c: 1, d: true }], pts: [{ x: p[0], y: p[1], c: 2, r: 4 }] } };
        }, dp: 2 },
      { v: { p: [-60, 60, 1, 10], t: [15, 165, 1, 60], g: [1, 5, 0.5, 3] },
        lab: { p: R`\text{tilt of the parallel lines}`, t: R`\text{angle of the crossing line}`, g: R`\text{gap between them}` },
        sim: R`Draw two parallel lines a gap apart and a straight line crossing both. Find the two crossing points from the coordinates and measure, with a protractor, the angles there. Corresponding angles should be equal, alternate angles equal, and co-interior angles add up to $180^\circ$.`,
        a: 'Measured: corresponding, alternate, co-interior sum', b: R`Equal, equal, $180^\circ$`,
        run: (v) => {
          const u = [Math.cos(v.p * D), Math.sin(v.p * D)], nrm = [-u[1], u[0]], w = [Math.cos((v.p + v.t) * D), Math.sin((v.p + v.t) * D)];
          const P1 = [-nrm[0] * v.g / 2, -nrm[1] * v.g / 2], P2 = [nrm[0] * v.g / 2, nrm[1] * v.g / 2];
          const X1 = meet(P1, u, [0.4, 0.2], w), X2 = meet(P2, u, [0.4, 0.2], w);
          const far = (X, d, s) => [X[0] + s * 2 * d[0], X[1] + s * 2 * d[1]];
          const c1 = ang(X2, far(X2, u, 1), far(X2, w, 1)), c2 = ang(X1, far(X1, u, 1), far(X1, w, 1));
          const alt = ang(X1, far(X1, u, -1), far(X1, w, 1)), co = ang(X1, far(X1, u, 1), far(X1, w, 1));
          const top = ang(X2, far(X2, u, 1), far(X2, w, -1));
          const ok = Math.abs(c1 - c2) < 1e-9 && Math.abs(alt - top) < 1e-9 && Math.abs(co + top - 180) < 1e-9;
          const L = 9;
          return { a: `${n2(c2)}°, ${n2(alt)}°, ${n2(co + top)}°`, b: `${n2(c1)}°, ${n2(top)}°, 180°`, ok,
            note: R`Top crossing: $${n2(c1)}^\circ$ and, between the lines, $${n2(top)}^\circ$. Bottom crossing: corresponding $${n2(c2)}^\circ$, alternate $${n2(alt)}^\circ$, and co-interior $${n2(co)}^\circ + ${n2(top)}^\circ = ${n2(co + top)}^\circ$.`,
            fig: { eq: true, x: [-6, 6], y: [-5, 5], axes: false,
              segs: [{ x1: P1[0] - L * u[0], y1: P1[1] - L * u[1], x2: P1[0] + L * u[0], y2: P1[1] + L * u[1], c: 4 }, { x1: P2[0] - L * u[0], y1: P2[1] - L * u[1], x2: P2[0] + L * u[0], y2: P2[1] + L * u[1], c: 4 }, { x1: X1[0] - L * w[0], y1: X1[1] - L * w[1], x2: X1[0] + L * w[0], y2: X1[1] + L * w[1], c: 5 }],
              arrows: [{ x1: X2[0], y1: X2[1], x2: X2[0] + 1.2 * u[0], y2: X2[1] + 1.2 * u[1], c: 0 }, { x1: X1[0], y1: X1[1], x2: X1[0] + 1.2 * u[0], y2: X1[1] + 1.2 * u[1], c: 0 }, { x1: X1[0], y1: X1[1], x2: X1[0] - 1.2 * u[0], y2: X1[1] - 1.2 * u[1], c: 1 }],
              pts: [{ x: X1[0], y: X1[1], c: 2, r: 3.5 }, { x: X2[0], y: X2[1], c: 2, r: 3.5 }] } };
        }, dp: 2 }
    ],
    'ic-circles': [
      { v: { c: [2, 358, 2, 130], r: [1, 4, 0.5, 3] },
        lab: { c: R`\text{where } C \text{ is (degrees round)}`, r: R`\text{radius}` },
        sim: R`$AB$ is a diameter of a circle. Put $C$ anywhere else on the circle, and measure the angle $ACB$ from the coordinates with a protractor. The theorem says it is always $90^\circ$.`,
        a: R`$\angle ACB$, measured`, b: R`$90^\circ$`,
        run: (v) => {
          if (v.c === 180) return { a: 'C is on B', b: 'C is on B', fig: { eq: true, x: [-5, 5], y: [-5, 5], axes: false, circles: [{ x: 0, y: 0, r: v.r, c: 5 }] } };
          const A = [-v.r, 0], B = [v.r, 0], C = [v.r * Math.cos(v.c * D + Math.PI), v.r * Math.sin(v.c * D + Math.PI)];
          const acb = ang(C, A, B), a = ang(A, B, C), b = ang(B, A, C);
          return { a: acb, b: 90, note: R`The angles at $A$ and $B$ are $${n2(a)}^\circ$ and $${n2(b)}^\circ$: together they make $${n2(a + b)}^\circ$, the same as the angle at $C$.`,
            fig: { eq: true, x: [-5, 5], y: [-5, 5], axes: false, circles: [{ x: 0, y: 0, r: v.r, c: 5 }], polys: [{ p: [A, C, B], fill: true }], segs: [{ x1: A[0], y1: 0, x2: B[0], y2: 0, c: 1 }],
              pts: [{ x: A[0], y: A[1], l: 'A' }, { x: B[0], y: B[1], l: 'B' }, { x: C[0], y: C[1], c: 2, l: 'C' }, { x: 0, y: 0, c: 4, r: 2.5, l: 'O' }] } };
        }, tol: 1e-9, dp: 2 },
      { v: { t: [0, 358, 2, 50], r: [1, 4, 0.5, 2.5] },
        lab: { t: R`\text{where } T \text{ is (degrees round)}`, r: R`\text{radius}` },
        sim: R`Through a point $T$ on a circle, turn a line until it only just touches the circle: search, halving each time, for the direction in which the line's second crossing point with the circle closes up onto $T$. That line is the tangent. Then measure the angle $OTP$ between it and the radius.`,
        a: R`$\angle OTP$, measured`, b: R`$90^\circ$`,
        run: (v, S) => {
          const th = v.t * D, T = [v.r * Math.cos(th), v.r * Math.sin(th)];
          /* a line through T in direction phi meets the circle again a distance s along it; s = 0 when it only touches */
          const s = (phi) => -2 * (T[0] * Math.cos(phi) + T[1] * Math.sin(phi));
          const phi = S.root(s, th + 0.01, th + Math.PI - 0.01), u = [Math.cos(phi), Math.sin(phi)], P = [T[0] + 2 * u[0], T[1] + 2 * u[1]];
          const otp = ang(T, [0, 0], P);
          let near = Infinity; for (let i = -200; i <= 200; i++) { const q = [T[0] + i / 50 * u[0], T[1] + i / 50 * u[1]]; near = Math.min(near, Math.hypot(q[0], q[1])); }
          return { a: otp, b: 90, note: R`Along the tangent, the nearest point to $O$ is $${n3(near)}$ away, which is the radius: every other point of the line is outside the circle.`,
            fig: { eq: true, x: [-5, 5], y: [-5, 5], axes: false, circles: [{ x: 0, y: 0, r: v.r, c: 5 }], segs: [{ x1: T[0] - 4 * u[0], y1: T[1] - 4 * u[1], x2: T[0] + 4 * u[0], y2: T[1] + 4 * u[1], c: 1 }, { x1: 0, y1: 0, x2: T[0], y2: T[1] }],
              pts: [{ x: 0, y: 0, c: 4, l: 'O' }, { x: T[0], y: T[1], c: 2, l: 'T' }, { x: P[0], y: P[1], c: 1, l: 'P' }] } };
        }, tol: 1e-9, dp: 2 }
    ]
  });
})();
