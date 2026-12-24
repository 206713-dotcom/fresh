/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Mensuration. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const D = Math.PI / 180;
  const n2 = (x) => String(+x.toFixed(2));
  /* count the points of an N × N (× N) grid that fall inside a shape, times the size of one cell */
  const count2 = (N, x0, x1, y0, y1, inside) => {
    const hx = (x1 - x0) / N, hy = (y1 - y0) / N; let k = 0;
    for (let i = 0; i < N; i++) { const x = x0 + (i + 0.5) * hx; for (let j = 0; j < N; j++) if (inside(x, y0 + (j + 0.5) * hy)) k++; }
    return k * hx * hy;
  };
  const count3 = (N, b, inside) => {
    const h = [0, 1, 2].map((i) => (b[i][1] - b[i][0]) / N); let k = 0;
    for (let i = 0; i < N; i++) { const x = b[0][0] + (i + 0.5) * h[0]; for (let j = 0; j < N; j++) { const y = b[1][0] + (j + 0.5) * h[1]; for (let l = 0; l < N; l++) if (inside(x, y, b[2][0] + (l + 0.5) * h[2])) k++; } }
    return k * h[0] * h[1] * h[2];
  };
  const tarea = (p, q, s) => { const u = [q[0] - p[0], q[1] - p[1], q[2] - p[2]], w = [s[0] - p[0], s[1] - p[1], s[2] - p[2]]; return Math.hypot(u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]) / 2; };
  /* a solid drawn in an oblique view: depth z goes up and to the right */
  const ob = (x, y, z) => [x + 0.45 * z, y + 0.3 * z];
  const pct = (x, f) => (100 * (x - f) / f).toFixed(2);
  EL.prove.add({
    'ic-area': [
      { v: { a: [1, 8, 0.5, 6], b: [1, 8, 0.5, 3], h: [1, 6, 0.5, 4], s: [-3, 3, 0.5, 1] },
        lab: { s: R`\text{shift of the top}` },
        sim: R`Slice the trapezium into $1000$ thin horizontal strips, measure the width of each one where it crosses the sides, and add up the strips' areas. The formula says the area is $\frac12(a + b)h$.`,
        a: 'Area of 1000 strips', b: R`$\frac12(a + b)h$`,
        run: (v, S) => {
          const P = [[0, 0], [v.a, 0], [v.s + v.b, v.h], [v.s, v.h]];
          const width = (y) => { const xs = []; P.forEach((p, i) => { const q = P[(i + 1) % 4]; if ((p[1] - y) * (q[1] - y) < 0) xs.push(p[0] + (y - p[1]) * (q[0] - p[0]) / (q[1] - p[1])); }); return xs.length === 2 ? Math.abs(xs[0] - xs[1]) : 0; };
          return { a: S.strips(width, 0, v.h, 1000), b: (v.a + v.b) * v.h / 2,
            fig: { eq: true, x: [-3.5, 11.5], y: [-0.5, 6.5], polys: [{ p: P, fill: true }], segs: S.range(1, 9).map((k) => { const y = v.h * k / 10, l = v.s * k / 10; return { x1: l, y1: y, x2: l + width(y), y2: y, c: 1 }; }),
              text: [{ x: v.a / 2, y: -0.35, s: 'a' }, { x: v.s + v.b / 2, y: v.h + 0.3, s: 'b' }] } };
        }, tol: 1e-9 },
      { v: { r: [0.5, 10, 0.5, 3] },
        sim: R`Walk once round the circle in $10\,000$ tiny straight steps and add up their lengths; then cover the circle with a grid of $250\,000$ tiny squares and count those inside. The formulas say $C = 2\pi r$ and $A = \pi r^2$.`,
        a: 'Steps walked · squares counted', b: 'The formulas',
        run: (v) => {
          let L = 0, px = v.r, py = 0;
          for (let i = 1; i <= 10000; i++) { const a = 2 * Math.PI * i / 10000, x = v.r * Math.cos(a), y = v.r * Math.sin(a); L += Math.hypot(x - px, y - py); px = x; py = y; }
          const A = count2(500, -v.r, v.r, -v.r, v.r, (x, y) => x * x + y * y <= v.r * v.r), fC = 2 * Math.PI * v.r, fA = Math.PI * v.r * v.r;
          return { a: `C ${n2(L)} · A ${n2(A)}`, b: `C ${n2(fC)} · A ${n2(fA)}`, ok: Math.abs(L - fC) <= 1e-6 * fC && Math.abs(A - fA) <= 0.01 * fA,
            note: R`The steps get the circumference to within a millionth; counting squares gets the area to within about $1\%$ (here $${pct(A, fA)}\%$). The walk is $${(L / (2 * v.r)).toFixed(4)}$ diameters long: that number is $\pi$.`,
            fig: { eq: true, x: [-v.r * 1.15, v.r * 1.15], y: [-v.r * 1.15, v.r * 1.15], axes: false, circles: [{ x: 0, y: 0, r: v.r, fill: true }], segs: [{ x1: 0, y1: 0, x2: v.r, y2: 0, c: 1 }], text: [{ x: v.r / 2, y: v.r * 0.08, s: 'r', c: 1 }] } };
        } },
      { v: { t: [10, 350, 5, 120], r: [1, 10, 0.5, 4] },
        lab: { t: R`\theta` },
        sim: R`Walk round the arc in $10\,000$ tiny straight steps; then cover the sector with a grid of $250\,000$ tiny squares and count those inside it. The formulas take the fraction $\frac{\theta}{360}$ of the circle's circumference $2\pi r$ and of its area $\pi r^2$.`,
        a: 'Arc walked · squares counted', b: 'The formulas',
        run: (v) => {
          const th = v.t * D, A = count2(500, -v.r, v.r, -v.r, v.r, (x, y) => { if (x * x + y * y > v.r * v.r) return false; let a = Math.atan2(y, x); if (a < 0) a += 2 * Math.PI; return a <= th; });
          let L = 0, px = v.r, py = 0; for (let i = 1; i <= 10000; i++) { const a = th * i / 10000, x = v.r * Math.cos(a), y = v.r * Math.sin(a); L += Math.hypot(x - px, y - py); px = x; py = y; }
          const fA = v.t / 360 * Math.PI * v.r * v.r, fL = v.t / 360 * 2 * Math.PI * v.r;
          const pts = [[0, 0]]; for (let i = 0; i <= 60; i++) pts.push([v.r * Math.cos(th * i / 60), v.r * Math.sin(th * i / 60)]);
          return { a: `arc ${n2(L)} · area ${n2(A)}`, b: `arc ${n2(fL)} · area ${n2(fA)}`, ok: Math.abs(A - fA) <= 0.01 * fA && Math.abs(L - fL) <= 1e-6 * fL,
            note: R`Counting squares gets the area to within about $1\%$ (here $${pct(A, fA)}\%$); the tiny steps get the arc to within a millionth.`,
            fig: { eq: true, x: [-v.r * 1.15, v.r * 1.15], y: [-v.r * 1.15, v.r * 1.15], axes: false, circles: [{ x: 0, y: 0, r: v.r, c: 5 }], polys: [{ p: pts, fill: true }, { p: pts.slice(1), open: true, c: 1, w: 3 }] } };
        } }
    ],
    'ic-volume': [
      { v: { w: [1, 6, 0.5, 4], h: [1, 5, 0.5, 3], l: [1, 8, 0.5, 5] },
        lab: { w: R`\text{base}`, h: R`\text{height}`, l: 'l' },
        sim: R`A prism with a triangular cross-section (base $w$, height $h$) and length $l$. Fill its box with a grid of $512\,000$ tiny cubes and count those inside the prism. The formula says $V = A \times l$ with $A = \frac12 wh$.`,
        a: 'Cubes counted', b: R`$A \times l$`,
        run: (v) => {
          const ax = 0.3 * v.w, A = v.w * v.h / 2;
          const V = count3(80, [[0, v.w], [0, v.h], [0, v.l]], (x, y) => y * ax <= x * v.h && y * (ax - v.w) >= (x - v.w) * v.h);
          const T = [[0, 0], [v.w, 0], [ax, v.h]], f = T.map((p) => ob(p[0], p[1], 0)), bk = T.map((p) => ob(p[0], p[1], v.l));
          return { a: V, b: A * v.l, ok: Math.abs(V - A * v.l) <= 0.02 * A * v.l,
            note: R`Counting cubes gets within $2\%$; here it is out by $${pct(V, A * v.l)}\%$.`,
            fig: { eq: true, axes: false, polys: [{ p: bk, c: 5 }, { p: f, fill: true }], segs: f.map((p, i) => ({ x1: p[0], y1: p[1], x2: bk[i][0], y2: bk[i][1], c: 5 })) } };
        }, dp: 2 },
      { v: { r: [0.5, 5, 0.5, 3], h: [1, 8, 0.5, 4] },
        sim: R`Fill the cone's box with $729\,000$ tiny cubes and count those inside; then cover the curved surface with $2000$ thin triangles from the tip and add their areas. The formulas say $V = \frac13\pi r^2 h$ and the curved surface is $\pi r l$, with slant height $l$.`,
        a: 'Cubes counted · triangles added', b: 'The formulas',
        run: (v) => {
          const V = count3(90, [[-v.r, v.r], [-v.r, v.r], [0, v.h]], (x, y, z) => { const q = v.r * (1 - z / v.h); return x * x + y * y <= q * q; });
          const M = 2000, top = [0, 0, v.h]; let Sa = 0;
          for (let i = 0; i < M; i++) { const a = 2 * Math.PI * i / M, b = 2 * Math.PI * (i + 1) / M; Sa += tarea(top, [v.r * Math.cos(a), v.r * Math.sin(a), 0], [v.r * Math.cos(b), v.r * Math.sin(b), 0]); }
          const l = Math.hypot(v.r, v.h), fV = Math.PI * v.r * v.r * v.h / 3, fS = Math.PI * v.r * l;
          const el = []; for (let i = 0; i <= 40; i++) el.push([v.r * Math.cos(Math.PI * i / 20), 0.3 * v.r * Math.sin(Math.PI * i / 20)]);
          return { a: `V ${n2(V)} · curved ${n2(Sa)}`, b: `V ${n2(fV)} · curved ${n2(fS)}`, ok: Math.abs(V - fV) <= 0.02 * fV && Math.abs(Sa - fS) <= 1e-4 * fS,
            note: R`The cubes get the volume to within $2\%$ (here $${pct(V, fV)}\%$); the triangles get the surface to within $0.01\%$.`,
            fig: { eq: true, axes: false, x: [-5.5, 5.5], y: [-2, 8.5], polys: [{ p: el, c: 5 }, { p: [[-v.r, 0], [0, v.h], [v.r, 0]], open: true, fill: true }], segs: [{ x1: 0, y1: 0, x2: 0, y2: v.h, c: 1, d: true }, { x1: 0, y1: 0, x2: v.r, y2: 0, c: 1, d: true }],
              text: [{ x: 0.35, y: v.h / 2, s: 'h', c: 1 }, { x: v.r / 2, y: -0.4, s: 'r', c: 1 }, { x: v.r / 2 + 0.4, y: v.h / 2 + 0.2, s: 'l' }] } };
        } },
      { v: { r: [0.5, 6, 0.5, 3] },
        sim: R`Fill a box round the sphere with $729\,000$ tiny cubes and count those inside; then cover the surface with a mesh of $28\,800$ thin triangles and add their areas. The formulas say $V = \frac43\pi r^3$ and $A = 4\pi r^2$.`,
        a: 'Cubes counted · triangles added', b: 'The formulas',
        run: (v) => {
          const r = v.r, V = count3(90, [[-r, r], [-r, r], [-r, r]], (x, y, z) => x * x + y * y + z * z <= r * r);
          const N = 120, G = []; for (let i = 0; i <= N; i++) { G.push([]); for (let j = 0; j <= N; j++) { const t = Math.PI * i / N, p = 2 * Math.PI * j / N; G[i].push([r * Math.sin(t) * Math.cos(p), r * Math.sin(t) * Math.sin(p), r * Math.cos(t)]); } }
          let A = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = G[i][j], b = G[i + 1][j], c = G[i + 1][j + 1], d = G[i][j + 1]; A += tarea(a, b, c) + tarea(a, c, d); }
          const fV = 4 / 3 * Math.PI * r ** 3, fA = 4 * Math.PI * r * r;
          const eq = []; for (let i = 0; i <= 40; i++) eq.push([r * Math.cos(Math.PI * i / 20), 0.3 * r * Math.sin(Math.PI * i / 20)]);
          return { a: `V ${n2(V)} · A ${n2(A)}`, b: `V ${n2(fV)} · A ${n2(fA)}`, ok: Math.abs(V - fV) <= 0.02 * fV && Math.abs(A - fA) <= 1e-3 * fA,
            note: R`The cubes get the volume to within $2\%$ (here $${pct(V, fV)}\%$); the flat triangles fall just short of the curved surface, by $${(100 * (fA - A) / fA).toFixed(3)}\%$.`,
            fig: { eq: true, axes: false, x: [-6.5, 6.5], y: [-6.5, 6.5], circles: [{ x: 0, y: 0, r, fill: true }], polys: [{ p: eq, open: true, c: 5 }], segs: [{ x1: 0, y1: 0, x2: r, y2: 0, c: 1 }], text: [{ x: r / 2, y: 0.35, s: 'r', c: 1 }] } };
        } }
    ]
  });
})();
