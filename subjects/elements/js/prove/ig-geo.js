/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Geometry. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  const n3 = (x) => String(+x.toFixed(3)).replace('-', '−');
  /* the angle between two directions from a point, measured from coordinates (degrees, 0 to 180) */
  const ang = (P, A, B) => { const u = [A[0] - P[0], A[1] - P[1]], w = [B[0] - P[0], B[1] - P[1]]; return Math.atan2(Math.abs(u[0] * w[1] - u[1] * w[0]), u[0] * w[0] + u[1] * w[1]) / D; };
  /* the house: a cuboid with a roof, as triangles */
  const HV = [[0, 0, 0], [2, 0, 0], [2, 1, 0], [0, 1, 0], [0, 0, 1], [2, 0, 1], [2, 1, 1], [0, 1, 1], [0, 0.5, 1.6], [2, 0.5, 1.6]];
  const HT = [[0, 1, 2], [0, 2, 3], [0, 1, 5], [0, 5, 4], [3, 2, 6], [3, 6, 7], [0, 3, 7], [0, 7, 8], [0, 8, 4], [1, 2, 6], [1, 6, 9], [1, 9, 5], [4, 5, 9], [4, 9, 8], [7, 6, 9], [7, 9, 8]];
  const HE = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [1, 5], [2, 6], [3, 7], [4, 5], [7, 6], [4, 8], [7, 8], [5, 9], [6, 9], [8, 9]];
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
  const crs = (u, w) => [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
  const measure = (V) => {
    const c = [0, 1, 2].map((i) => V.reduce((s, p) => s + p[i], 0) / V.length);
    let L = 0, A = 0, Vol = 0;
    HE.forEach(([i, j]) => { L += Math.hypot(...sub(V[i], V[j])); });
    HT.forEach(([i, j, k]) => { const n = crs(sub(V[j], V[i]), sub(V[k], V[i])); A += Math.hypot(...n) / 2; const d = sub(c, V[i]); Vol += Math.abs(n[0] * d[0] + n[1] * d[1] + n[2] * d[2]) / 6; });
    return [L, A, Vol];
  };
  /* a triangle drawn with a ruler and protractor: base PQ of length L turned through rot, angles A at P and B at Q */
  const tri = (x, y, L, rot, A, B) => {
    const P = [x, y], Q = [x + L * Math.cos(rot * D), y + L * Math.sin(rot * D)];
    const d0 = [Math.cos((rot + A) * D), Math.sin((rot + A) * D)], d1 = [Math.cos((rot + 180 - B) * D), Math.sin((rot + 180 - B) * D)];
    const t = ((Q[0] - P[0]) * d1[1] - (Q[1] - P[1]) * d1[0]) / (d0[0] * d1[1] - d0[1] * d1[0]);
    return [P, Q, [P[0] + t * d0[0], P[1] + t * d0[1]]];
  };
  const dist = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  EL.prove.add({
    'ig-construct': [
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
    'ig-similar': [
      { v: { k: [0.5, 3, 0.1, 2] },
        sim: R`Enlarge a model house by a scale factor $k$. Measure its edges (total length), its surface (adding up triangles) and its volume (adding up pyramids) before and after, and divide. The rule says lengths grow by $k$, areas by $k^2$ and volumes by $k^3$.`,
        a: 'Ratios measured: length, area, volume', b: R`$k$, $k^2$, $k^3$`,
        run: (v) => {
          const m0 = measure(HV), m1 = measure(HV.map((p) => p.map((x) => x * v.k))), r = m1.map((x, i) => x / m0[i]), f = [v.k, v.k * v.k, v.k ** 3];
          const view = (s, dx) => [[0, 0], [1, 0], [1, 1], [0.5, 1.6], [0, 1]].map((p) => [dx + p[0] * s, p[1] * s]);
          return { a: r.map(n3).join(', '), b: f.map(n3).join(', '), ok: r.every((x, i) => Math.abs(x - f[i]) < 1e-9 * f[i]),
            note: R`The house has volume $${n3(m0[2])}$; the enlarged one has $${n3(m1[2])}$.`,
            fig: { eq: true, x: [-0.5, 5.5], y: [-0.3, 5], polys: [{ p: view(1, 0), fill: true }, { p: view(v.k, 1.5), c: 1, fill: true }] } };
        }, dp: 3 },
      { v: { A: [20, 100, 1, 55], B: [20, 70, 1, 45], L: [1, 8, 0.1, 6] },
        sim: R`Draw triangle $ABC$ with angles $A$ and $B$ on a base of 3, and triangle $PQR$ with the same angles on a base of $L$, turned and moved. Measure all six sides from the coordinates. Similar triangles say $\frac{PQ}{AB} = \frac{QR}{BC} = \frac{RP}{CA}$.`,
        a: R`$\frac{QR}{BC}$ and $\frac{RP}{CA}$, measured`, b: R`$k = \frac{PQ}{AB}$`,
        run: (v) => {
          const T1 = tri(-6, -1, 3, 0, v.A, v.B), T2 = tri(0, -3, v.L, 20, v.A, v.B);
          const k = dist(T2[0], T2[1]) / dist(T1[0], T1[1]), q = dist(T2[1], T2[2]) / dist(T1[1], T1[2]), r = dist(T2[2], T2[0]) / dist(T1[2], T1[0]);
          return { a: `${n3(q)} and ${n3(r)}`, b: n3(k), ok: Math.abs(q - k) < 1e-9 * k && Math.abs(r - k) < 1e-9 * k,
            fig: { eq: true, polys: [{ p: T1, fill: true }, { p: T2, c: 1, fill: true }], pts: [{ x: T1[0][0], y: T1[0][1], l: 'A', r: 2 }, { x: T1[1][0], y: T1[1][1], l: 'B', r: 2 }, { x: T1[2][0], y: T1[2][1], l: 'C', r: 2 }, { x: T2[0][0], y: T2[0][1], l: 'P', c: 1, r: 2 }, { x: T2[1][0], y: T2[1][1], l: 'Q', c: 1, r: 2 }, { x: T2[2][0], y: T2[2][1], l: 'R', c: 1, r: 2 }] } };
        }, dp: 3 }
    ],
    'ig-angles': [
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
        }, mc: true, dp: 2 },
      { v: { n: [3, 12, 1, 5], s: [0, 1, 0.1, 0] },
        lab: { s: R`\text{how irregular}` },
        sim: R`Walk once round a polygon whose corners lie on an oval, measuring the turn at every corner, and add up the $n$ turns. With "how irregular" at $0$ it is regular and every turn is the same $e$. The rule says the turns make one full turn: $n \times e = 360^\circ$.`,
        a: 'All the turns added up', b: R`$n \times e = 360^\circ$`,
        run: (v, S) => {
          const g = S.range(1, v.n).map(() => 1 + v.s * (2 * S.rand() - 0.6)), tot = g.reduce((s, x) => s + x, 0);
          let t = 0; const P = g.map((x) => { const th = 2 * Math.PI * t / tot; t += x; return [3.5 * Math.cos(th), (3.5 - 1.5 * v.s) * Math.sin(th)]; });
          const turns = P.map((p, i) => {
            const pr = P[(i + v.n - 1) % v.n], nx = P[(i + 1) % v.n], d1 = [p[0] - pr[0], p[1] - pr[1]], d2 = [nx[0] - p[0], nx[1] - p[1]];
            return Math.atan2(d1[0] * d2[1] - d1[1] * d2[0], d1[0] * d2[0] + d1[1] * d2[1]) / D;
          });
          const sum = turns.reduce((s, x) => s + x, 0);
          return { a: sum, b: 360, note: v.s ? R`The turns range from $${Math.min(...turns).toFixed(1)}^\circ$ to $${Math.max(...turns).toFixed(1)}^\circ$, but they still add to $360^\circ$.` : R`Every turn measures $${turns[0].toFixed(2)}^\circ$, and $360 \div ${v.n} = ${(360 / v.n).toFixed(2)}$.`,
            fig: { eq: true, x: [-5, 5], y: [-4.5, 4.5], axes: false, polys: [{ p: P, fill: true }],
              segs: P.map((p, i) => { const pr = P[(i + v.n - 1) % v.n]; return { x1: p[0], y1: p[1], x2: p[0] + (p[0] - pr[0]) * 0.4, y2: p[1] + (p[1] - pr[1]) * 0.4, c: 1, d: true }; }) } };
        }, mc: true, dp: 2 }
    ],
    'ig-circles': [
      { v: { w: [20, 180, 2, 100], f: [0.05, 0.95, 0.01, 0.4] },
        lab: { w: R`\text{arc } AB`, f: R`\text{where } P \text{ is}` },
        sim: R`Put $A$ and $B$ on a circle and $P$ anywhere on the major arc. Measure $\angle AOB$ at the centre and $\angle APB$ at the edge from the coordinates. The theorem says the angle at the centre is twice the angle at the circumference.`,
        a: R`$\angle AOB$, measured`, b: R`$2 \times \angle APB$ (measured)`,
        run: (v) => {
          const t = v.w / 2, on = (d) => [3 * Math.cos(d * D), 3 * Math.sin(d * D)];
          const A = on(-90 - t), B = on(-90 + t), P = on(-90 + t + v.f * (360 - 2 * t)), O = [0, 0];
          const aob = ang(O, A, B), apb = ang(P, A, B);
          return { a: aob, b: 2 * apb, note: R`$\angle APB$ measures $${apb.toFixed(2)}^\circ$.`,
            fig: { eq: true, x: [-4, 4], y: [-4, 4], axes: false, circles: [{ x: 0, y: 0, r: 3, c: 5 }], polys: [{ p: [A, O, B], open: true, c: 1 }, { p: [A, P, B], open: true }],
              pts: [{ x: 0, y: 0, c: 1, l: 'O' }, { x: A[0], y: A[1], l: 'A' }, { x: B[0], y: B[1], l: 'B' }, { x: P[0], y: P[1], c: 2, l: 'P' }] } };
        }, tol: 1e-9, dp: 2 },
      { v: { g1: [20, 100, 1, 80], g2: [20, 100, 1, 70], g3: [20, 100, 1, 90] },
        lab: { g1: R`\text{arc } AB`, g2: R`\text{arc } BC`, g3: R`\text{arc } CD` },
        sim: R`Place four points $A$, $B$, $C$, $D$ round a circle, with the arcs between them set by the sliders. Measure the angles at $A$ and $C$ from the coordinates and add them. The theorem says opposite angles of a cyclic quadrilateral add to $180^\circ$.`,
        a: R`$\angle A + \angle C$, measured`, b: R`$180^\circ$`,
        run: (v) => {
          const on = (d) => [3 * Math.cos((d + 200) * D), 3 * Math.sin((d + 200) * D)];
          const A = on(0), B = on(v.g1), C = on(v.g1 + v.g2), Dp = on(v.g1 + v.g2 + v.g3);
          const a = ang(A, Dp, B), c = ang(C, B, Dp);
          return { a: a + c, b: 180, note: R`$\angle A = ${a.toFixed(2)}^\circ$ and $\angle C = ${c.toFixed(2)}^\circ$.`,
            fig: { eq: true, x: [-4, 4], y: [-4, 4], axes: false, circles: [{ x: 0, y: 0, r: 3, c: 5 }], polys: [{ p: [A, B, C, Dp], fill: true }],
              pts: [{ x: A[0], y: A[1], c: 1, l: 'A' }, { x: B[0], y: B[1], l: 'B' }, { x: C[0], y: C[1], c: 1, l: 'C' }, { x: Dp[0], y: Dp[1], l: 'D' }] } };
        }, tol: 1e-9, dp: 2 }
    ]
  });
})();
