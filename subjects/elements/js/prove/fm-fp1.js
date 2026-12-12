/* Elements — Prove it simulations: Further Mathematics · Further Pure 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const nf = (x, d = 3) => { const s = String(+(+x).toFixed(d)); return s === '-0' ? '0' : s; };
  const sci = (x) => (Math.abs(x) < 1e-14 ? '0' : x.toPrecision(2).replace(/e(.*)/, R`\times 10^{$1}`).replace('+', ''));
  /* three dimensions drawn on the flat board */
  const pr = (u) => [0.82 * u[1] - 0.57 * u[0], 0.94 * u[2] - 0.28 * u[0] - 0.2 * u[1]];
  /* a picture's range fitted to everything drawn in it */
  const fit = (fig, m = 0.4) => { const P = []; (fig.segs || []).concat(fig.arrows || []).forEach((s) => P.push([s.x1, s.y1], [s.x2, s.y2])); (fig.polys || []).forEach((q) => P.push(...q.p)); (fig.pts || []).forEach((p) => P.push([p.x, p.y])); const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); fig.x = [Math.min(...xs) - m, Math.max(...xs) + m]; fig.y = [Math.min(...ys) - m, Math.max(...ys) + m]; return fig; };
  const ax3 = (L = 3.5) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, s]) => { const p = pr([x, y, z]), q = pr([-x * 0.4, -y * 0.4, -z * 0.4]); return { seg: { x1: q[0], y1: q[1], x2: p[0], y2: p[1], c: 5, w: 1 }, text: { x: p[0] * 1.08, y: p[1] * 1.08 + 0.15, s, c: 5 } }; });
  const sg3 = (u, w, c, extra = {}) => { const a = pr(u), b = pr(w); return { x1: a[0], y1: a[1], x2: b[0], y2: b[1], c, ...extra }; };
  const sub3 = (u, v) => u.map((x, i) => x - v[i]), add3 = (u, v) => u.map((x, i) => x + v[i]), sc3 = (u, k) => u.map((x) => x * k);
  const unit = (u) => sc3(u, 1 / Math.hypot(...u));
  /* the area of a triangle from its three sides (Heron's formula in Kahan's stable form) */
  const heron = (p, q, r) => { const [x, y, z] = [p, q, r].sort((m, n) => n - m); return 0.25 * Math.sqrt(Math.max(0, (x + (y + z)) * (z - (x - y)) * (z + (x - y)) * (x + (y - z)))); };
  const rk4 = (f, t0, y0, t1, n) => { const h = (t1 - t0) / n, out = [y0]; let y = y0, t = t0; const ad = (u, k, s) => u.map((x, i) => x + k[i] * s); for (let i = 0; i < n; i++) { const k1 = f(t, y), k2 = f(t + h / 2, ad(y, k1, h / 2)), k3 = f(t + h / 2, ad(y, k2, h / 2)), k4 = f(t + h, ad(y, k3, h)); y = y.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); t += h; out.push(y); } return out; };
  /* the solution of Y'' + b Y' + c Y = 0 with Y(0) = 1, Y'(0) = 0, from the roots of m^2 + b m + c = 0 */
  const aux = (b, c) => {
    const D = b * b - 4 * c;
    if (D > 0) { const m1 = (-b + Math.sqrt(D)) / 2, m2 = (-b - Math.sqrt(D)) / 2, A = -m2 / (m1 - m2), B = m1 / (m1 - m2); return { f: (u) => A * Math.exp(m1 * u) + B * Math.exp(m2 * u), tx: R`m = ${nf(m1)}, ${nf(m2)}` }; }
    if (D === 0) { const m = -b / 2; return { f: (u) => (1 - m * u) * Math.exp(m * u), tx: R`m = ${nf(m)} \text{ (repeated)}` }; }
    const p = -b / 2, q = Math.sqrt(-D) / 2, B = -p / q; return { f: (u) => Math.exp(p * u) * (Math.cos(q * u) + B * Math.sin(q * u)), tx: R`m = ${nf(p)} \pm ${nf(q)}i` };
  };
  const box = (pts, m = 0.8) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { x: [Math.min(...xs) - m, Math.max(...xs) + m], y: [Math.min(...ys) - m, Math.max(...ys) + m] }; };
  /* runs of grid points where a test holds, as thick segments on the x-axis */
  const runs = (xs, ok, c = 2) => { const out = []; let st = null; xs.forEach((x, i) => { if (ok[i] && st === null) st = x; if ((!ok[i] || i === xs.length - 1) && st !== null) { out.push({ x1: st, y1: 0, x2: ok[i] ? x : xs[i - 1], y2: 0, c, w: 5 }); st = null; } }); return out; };

  EL.prove.add({
    'fp1-vectors': [
      { v: { p: [-3, 3, 0.5, 2], q: [-3, 3, 0.5, 1], r: [-3, 3, 0.5, -1], s: [-3, 3, 0.5, 2] },
        lab: { p: 'a_1', q: 'a_2', r: 'b_1', s: 'b_3' },
        sim: R`With $\mathbf a = (a_1, a_2, 1)$ and $\mathbf b = (b_1, 2, b_3)$, measure the parallelogram they span from its side lengths alone (Heron's formula, twice). Its area $|\mathbf a|\,|\mathbf b|\sin\theta$ is the length of $\mathbf a \times \mathbf b$ worked out from components, and $\mathbf a \times \mathbf b$ is at right angles to both.`,
        a: 'Parallelogram area from its sides', b: R`$|\mathbf a \times \mathbf b|$ from components`,
        run: (v, S) => {
          const A = [v.p, v.q, 1], B = [v.r, 2, v.s], C = S.cross(A, B), area = 2 * heron(S.len(A), S.len(B), S.len(sub3(A, B))), L = S.len(C);
          const th = 2 * Math.asin(Math.min(1, S.len(sub3(unit(A), unit(B))) / 2)), ax = ax3(), n = L > 1e-12 ? sc3(C, 2.5 / L) : [0, 0, 0];
          const perp = Math.abs(S.dot(C, A)) < 1e-9 && Math.abs(S.dot(C, B)) < 1e-9, right = L < 1e-12 || S.det([A, B, C]) > 0;
          return { a: area, b: L, ok: Math.abs(area - L) <= 1e-5 * Math.max(1, L) && perp && right,
            note: R`$\theta = ${nf(th * 180 / Math.PI, 2)}^\circ$ and $|\mathbf a|\,|\mathbf b|\sin\theta = ${nf(S.len(A) * S.len(B) * Math.sin(th), 4)}$. $\mathbf a \times \mathbf b = (${C.map((x) => nf(x)).join(', ')})$: its scalar product with $\mathbf a$ and with $\mathbf b$ is $0$.`,
            fig: fit({ axes: false, eq: true, segs: ax.map((o) => o.seg), text: ax.map((o) => o.text), polys: [{ p: [[0, 0, 0], A, add3(A, B), B].map(pr), c: 0, fill: true }],
              arrows: [sg3([0, 0, 0], A, 0), sg3([0, 0, 0], B, 1), sg3([0, 0, 0], n, 2)], pts: [{ x: pr(A)[0], y: pr(A)[1], c: 0, l: 'a', r: 2 }, { x: pr(B)[0], y: pr(B)[1], c: 1, l: 'b', r: 2 }, { x: pr(n)[0], y: pr(n)[1], c: 2, l: 'n̂', r: 2 }] }) };
        } },
      { v: { p: [-3, 3, 0.5, 1], q: [-3, 3, 0.5, 2], r: [-3, 3, 0.5, 1], s: [0.5, 3, 0.5, 2] },
        lab: { p: 'a_1', q: 'a_3', r: 'c_1', s: 'c_3' },
        sim: R`The box has edges $\mathbf a = (a_1, 1, a_3)$, $\mathbf b = (2, 1, 0)$ and $\mathbf c = (c_1, 2, c_3)$. Measure its base (the parallelogram of $\mathbf b$ and $\mathbf c$, from side lengths) and its height (the shortest distance from the tip of $\mathbf a$ to the base's plane), and multiply. Compare with $|\mathbf a \cdot (\mathbf b \times \mathbf c)|$.`,
        a: 'Base × height, measured', b: R`$|\mathbf a \cdot (\mathbf b \times \mathbf c)|$`,
        run: (v, S) => {
          const A = [v.p, 1, v.q], B = [2, 1, 0], C = [v.r, 2, v.s], base = 2 * heron(S.len(B), S.len(C), S.len(sub3(B, C)));
          const g11 = S.dot(B, B), g12 = S.dot(B, C), g22 = S.dot(C, C), r1 = S.dot(A, B), r2 = S.dot(A, C), det = g11 * g22 - g12 * g12;
          const s = (r1 * g22 - r2 * g12) / det, t = (g11 * r2 - g12 * r1) / det, F = add3(sc3(B, s), sc3(C, t)), hgt = S.len(sub3(A, F));
          const O = [0, 0, 0], V = [O, B, add3(B, C), C], segs = [], ax = ax3(4);
          V.forEach((p, i) => { const q = V[(i + 1) % 4]; segs.push(sg3(p, q, 0), sg3(add3(p, A), add3(q, A), 0), sg3(p, add3(p, A), 5, { w: 1 })); });
          return { a: base * hgt, b: Math.abs(S.dot(A, S.cross(B, C))),
            note: R`Base area $${nf(base, 4)}$, height $${nf(hgt, 4)}$. The tetrahedron on the same edges has $\frac16$ of this volume.`,
            fig: fit({ axes: false, eq: true, segs: ax.map((o) => o.seg).concat(segs, [sg3(F, A, 1, { d: true })]), text: ax.map((o) => o.text), polys: [{ p: V.map(pr), c: 0, fill: true }],
              arrows: [sg3(O, A, 2)], pts: [{ x: pr(F)[0], y: pr(F)[1], c: 1, r: 3 }] }) };
        }, tol: 1e-9 }
    ],
    'fp1-conics1': [
      { v: { a: [0.5, 3, 0.1, 1], t: [-3, 3, 0.1, 1.5] },
        sim: R`Take the point $P = (at^2, 2at)$ on $y^2 = 4ax$. Measure its distance to the focus $S(a, 0)$ and its distance to the directrix $x = -a$. They are always equal: that is what makes it a parabola.`,
        a: R`Distance to the focus $PS$`, b: R`Distance to the directrix $PM$`,
        run: (v) => {
          const a = v.a, P = [a * v.t * v.t, 2 * a * v.t], PS = Math.hypot(P[0] - a, P[1]), PM = P[0] + a, f = (x) => 2 * Math.sqrt(a * x);
          const W = Math.max(4, P[0] + 1.5), H = Math.max(3, Math.abs(P[1]) + 1);
          return { a: PS, b: PM, ok: Math.abs(PS - PM) < 1e-9 * Math.max(1, PM) && Math.abs(P[1] * P[1] - 4 * a * P[0]) < 1e-9 * Math.max(1, P[1] * P[1]),
            fig: { x: [-a - 1, W], y: [-H, H], eq: true, fns: [{ f, a: 0 }, { f: (x) => -f(x), a: 0 }], segs: [{ x1: -a, y1: -H - 5, x2: -a, y2: H + 5, c: 5, d: true }, { x1: P[0], y1: P[1], x2: a, y2: 0, c: 2 }, { x1: P[0], y1: P[1], x2: -a, y2: P[1], c: 1 }],
              pts: [{ x: a, y: 0, c: 2, l: 'S' }, { x: P[0], y: P[1], c: 4, l: 'P' }, { x: -a, y: P[1], c: 1, l: 'M' }] } };
        } },
      { v: { a: [0.5, 3, 0.1, 1], t: [-2.9, 3, 0.2, 1.1] },
        sim: R`Measure the gradient of $y^2 = 4ax$ at $P(at^2, 2at)$ from a tiny chord on the curve $y = \pm 2\sqrt{ax}$. The tangent $ty = x + at^2$, rearranged as $y = \frac xt + at$, has gradient $\frac1t$ and passes through $P$.`,
        a: 'Gradient measured from a tiny chord', b: R`Gradient of $ty = x + at^2$: $\frac1t$`,
        run: (v, S) => {
          const a = v.a, t = v.t, x0 = a * t * t, y0 = 2 * a * t, br = (x) => Math.sign(t) * 2 * Math.sqrt(a * Math.max(0, x)), m = S.slope(br, x0, Math.min(1e-5, x0 / 100));
          const tan = (x) => (x + a * t * t) / t, W = Math.max(4, x0 + 2), H = Math.max(3, Math.abs(y0) + 1.5);
          return { a: m, b: 1 / t, ok: Math.abs(m - 1 / t) <= 1e-5 * Math.max(1, 1 / Math.abs(t)) && Math.abs(t * y0 - (x0 + a * t * t)) < 1e-9 * Math.max(1, x0),
            note: R`Putting $x = ty - at^2$ into $y^2 = 4ax$ gives $(y - ${nf(2 * a * t)})^2 = 0$: a repeated root, so the line touches the curve at $P$ only.`,
            fig: { x: [-a - 1, W], y: [-H, H], eq: true, fns: [{ f: (x) => 2 * Math.sqrt(a * x), a: 0 }, { f: (x) => -2 * Math.sqrt(a * x), a: 0 }, { f: tan, c: 1, d: true }], pts: [{ x: x0, y: y0, c: 2, l: 'P' }] } };
        }, tol: 1e-5 },
      { v: { c: [0.5, 3, 0.1, 2], t: [-2.9, 3, 0.2, 1.1] },
        sim: R`$xy = c^2$ is a hyperbola turned through $45^\circ$, with foci $S(c\sqrt2, c\sqrt2)$ and $S'(-c\sqrt2, -c\sqrt2)$. Take the point $(ct, \frac ct)$ for any $t$ and measure its distances to the two foci: they always differ by $2\sqrt2\,c$, so every such point is on the hyperbola.`,
        a: R`$|PS' - PS|$ measured`, b: R`$2\sqrt2\,c$`,
        run: (v) => {
          const c = v.c, P = [c * v.t, c / v.t], k = c * Math.SQRT2, d1 = Math.hypot(P[0] - k, P[1] - k), d2 = Math.hypot(P[0] + k, P[1] + k);
          return { a: Math.abs(d2 - d1), b: 2 * Math.SQRT2 * c, ok: Math.abs(Math.abs(d2 - d1) - 2 * Math.SQRT2 * c) < 1e-9 * Math.max(1, d2) && Math.abs(P[0] * P[1] - c * c) < 1e-9 * c * c,
            note: R`$P = (${nf(P[0])}, ${nf(P[1])})$ and $xy = ${nf(P[0] * P[1], 6)} = c^2$.`,
            fig: { x: [-8, 8], y: [-7, 7], eq: true, fns: [{ f: (x) => c * c / x, a: 0.02 }, { f: (x) => c * c / x, b: -0.02 }],
              segs: [{ x1: P[0], y1: P[1], x2: k, y2: k, c: 2 }, { x1: P[0], y1: P[1], x2: -k, y2: -k, c: 1 }], pts: [{ x: k, y: k, c: 2, l: 'S' }, { x: -k, y: -k, c: 1, l: "S'" }, { x: P[0], y: P[1], c: 4, l: 'P' }] } };
        } }
    ],
    'fp1-conics2': [
      { v: { a: [1, 5, 0.1, 3], e: [0.05, 0.95, 0.01, 0.6] },
        sim: R`Build the curve from its definition: points whose distance to the focus $(ae, 0)$ is $e$ times their distance to the directrix $x = \frac ae$, found one by one by halving intervals. Measure the curve's greatest height $b$: then $b^2 = a^2(1 - e^2)$, and every point found fits $\frac{x^2}{a^2} + \frac{y^2}{b^2} = 1$.`,
        a: R`(Greatest height)$^2$, measured`, b: R`$a^2(1 - e^2)$`,
        run: (v, S) => {
          const a = v.a, e = v.e, P = [];
          for (let i = 0; i <= 400; i++) { const x = -a + 2 * a * i / 400; const g = (y) => e * (a / e - x) - Math.hypot(x - a * e, y); P.push([x, g(0) <= 0 ? 0 : S.root(g, 0, 2 * a)]); }
          const hmax = Math.max(...P.map((p) => p[1])), b2 = a * a * (1 - e * e), fit = Math.max(...P.map((p) => Math.abs(p[0] * p[0] / (a * a) + p[1] * p[1] / b2 - 1)));
          return { a: hmax * hmax, b: b2, ok: Math.abs(hmax * hmax - b2) < 1e-9 * Math.max(1, b2) && fit < 1e-8,
            note: R`Greatest height $b = ${nf(hmax, 4)}$. The directrices $x = \pm${nf(a / e)}$ are ${a / e > a + 1 ? 'off the picture' : 'dashed'}.`,
            fig: { x: [-a - 1, a + 1], y: [-a, a], eq: true, polys: [{ p: P, c: 0, open: true }, { p: P.map((p) => [p[0], -p[1]]), c: 0, open: true }], segs: [{ x1: 0, y1: 0, x2: 0, y2: hmax, c: 1, w: 3 }, { x1: a / e, y1: -a - 2, x2: a / e, y2: a + 2, c: 5, d: true }, { x1: -a / e, y1: -a - 2, x2: -a / e, y2: a + 2, c: 5, d: true }],
              pts: [{ x: a * e, y: 0, c: 2, l: 'S' }, { x: -a * e, y: 0, c: 2, l: "S'" }] } };
        } },
      { v: { a: [1, 4, 0.1, 2], e: [1.1, 3, 0.05, 1.5] },
        sim: R`Find points whose distance to the focus $(ae, 0)$ is $e$ times their distance to the directrix $x = \frac ae$, now with $e > 1$, by halving intervals. For a point $(x, y)$ found, work out $\frac{a^2y^2}{x^2 - a^2}$: it is the same at every point, and equals $a^2(e^2 - 1)$, the $b^2$ of $\frac{x^2}{a^2} - \frac{y^2}{b^2} = 1$.`,
        a: R`$b^2$ measured from the point at $x = 2a$`, b: R`$a^2(e^2 - 1)$`,
        run: (v, S) => {
          const a = v.a, e = v.e, find = (x) => S.root((y) => (e * x - a) - Math.hypot(x - a * e, y), 0, 20 * e * x);
          const P = []; for (let i = 0; i <= 60; i++) { const x = a * (1 + 3 * i / 60); P.push([x, find(x)]); }
          const meas = [1.2, 1.5, 2, 3].map((k) => { const y = find(k * a); return a * a * y * y / (k * k * a * a - a * a); }), b2 = a * a * (e * e - 1), sl = Math.sqrt(b2) / a;
          return { a: meas[2], b: b2, ok: meas.every((m) => Math.abs(m - b2) < 1e-9 * Math.max(1, b2)),
            note: R`At $x = 1.2a, 1.5a, 2a, 3a$ the measurements give $${meas.map((m) => nf(m, 5)).join(',\ ')}$. The gold lines are the asymptotes $y = \pm\frac bax$.`,
            fig: { x: [-1, 4 * a + 0.5], y: [-2.6 * a, 2.6 * a], eq: true, polys: [{ p: P, c: 0, open: true }, { p: P.map((p) => [p[0], -p[1]]), c: 0, open: true }], fns: [{ f: (x) => sl * x, c: 1, d: true, w: 1 }, { f: (x) => -sl * x, c: 1, d: true, w: 1 }],
              segs: [{ x1: a / e, y1: -3 * a, x2: a / e, y2: 3 * a, c: 5, d: true }], pts: [{ x: a * e, y: 0, c: 2, l: 'S' }, { x: 2 * a, y: find(2 * a), c: 4 }] } };
        } },
      { v: { a: [1, 3, 0.1, 2], e: [0.1, 2.5, 0.05, 0.6], t: [-1, 1, 0.01, 0.3] },
        lab: { t: R`\text{position of }P` },
        sim: R`Choose $e$: an ellipse ($e < 1$), a parabola ($e = 1$) or a hyperbola ($e > 1$). Put a point $P$ on the curve, and measure its distance $PS$ to the focus and $PM$ to the directrix. The ratio $\frac{PS}{PM}$ is always $e$.`,
        a: R`$\frac{PS}{PM}$ measured`, b: R`$e$`,
        run: (v) => {
          const a = v.a, e = v.e, par = Math.abs(e - 1) < 1e-9, curve = [];
          let P, Sx, dx, kind;
          if (par) { const s = 2 * v.t; P = [a * s * s, 2 * a * s]; Sx = a; dx = -a; kind = 'parabola'; for (let i = 0; i <= 80; i++) { const u = -2 + 4 * i / 80; curve.push([a * u * u, 2 * a * u]); } }
          else if (e < 1) { const b = a * Math.sqrt(1 - e * e), th = Math.PI * v.t; P = [a * Math.cos(th), b * Math.sin(th)]; Sx = a * e; dx = a / e; kind = 'ellipse'; for (let i = 0; i <= 80; i++) { const u = 2 * Math.PI * i / 80; curve.push([a * Math.cos(u), b * Math.sin(u)]); } }
          else { const b = a * Math.sqrt(e * e - 1), u0 = 2 * v.t; P = [a * Math.cosh(u0), b * Math.sinh(u0)]; Sx = a * e; dx = a / e; kind = 'hyperbola'; for (let i = 0; i <= 80; i++) { const u = -2 + 4 * i / 80; curve.push([a * Math.cosh(u), b * Math.sinh(u)]); } }
          const PS = Math.hypot(P[0] - Sx, P[1]), PM = Math.abs(P[0] - dx), bx = box(curve.concat([[dx, 0], [Sx, 0]]));
          return { a: PS / PM, b: e, note: R`A ${kind}: $PS = ${nf(PS, 4)}$, $PM = ${nf(PM, 4)}$.`,
            fig: { ...bx, eq: true, polys: [{ p: curve, c: 0, open: !(e < 1 && !par) }], segs: [{ x1: dx, y1: bx.y[0] - 5, x2: dx, y2: bx.y[1] + 5, c: 5, d: true }, { x1: P[0], y1: P[1], x2: Sx, y2: 0, c: 2 }, { x1: P[0], y1: P[1], x2: dx, y2: P[1], c: 1 }],
              pts: [{ x: Sx, y: 0, c: 2, l: 'S' }, { x: P[0], y: P[1], c: 4, l: 'P' }, { x: dx, y: P[1], c: 1, l: 'M' }] } };
        }, tol: 1e-9 }
    ],
    'fp1-ineq': [
      { v: { p: [-4, 4, 0.5, 1], q: [-4, 4, 0.5, 2], k: [-3, 3, 0.5, 1] },
        sim: R`Test $\frac{x + p}{x - q} > k$ directly at 4000 points between $-6$ and $6$, and test $(x + p)(x - q) > k(x - q)^2$ at the same points. Both pass at exactly the same points: multiplying by the square $(x - q)^2$, which is never negative, keeps the inequality the right way round.`,
        a: R`Points where $\frac fg > k$`, b: R`Points where $fg > kg^2$`,
        run: (v) => {
          const f = (x) => x + v.p, g = (x) => x - v.q, xs = [], A = [], B = []; let wrong = 0;
          for (let i = 0; i < 4000; i++) { const x = -6 + 12 * (i + 0.37) / 4000; xs.push(x); A.push(f(x) / g(x) > v.k); B.push(f(x) * g(x) > v.k * g(x) * g(x)); if (f(x) > v.k * g(x)) wrong++; }
          const cA = A.filter(Boolean).length, cB = B.filter(Boolean).length;
          return { a: cA, b: cB, ok: A.every((t, i) => t === B[i]),
            note: R`Multiplying by $x - q$ instead (forgetting it can be negative) would pass at ${wrong} points instead of ${cA}. The pink stretches are the solution.`,
            fig: { x: [-6.2, 6.2], y: [-8, 8], fns: [{ f: (x) => f(x) / g(x) }, { f: () => v.k, c: 1, d: true, w: 1 }], segs: runs(xs, A).concat([{ x1: v.q, y1: -8, x2: v.q, y2: 8, c: 5, d: true, w: 1 }]) } };
        } },
      { v: { p: [-4, 4, 0.5, -2], q: [-4, 4, 0.5, 1], r: [-4, 4, 0.5, 3] },
        sim: R`Scan $\frac{(x - p)(x - q)}{x - r}$ at 4000 points and pin down every place where its sign changes by halving intervals. Each one is a critical value: a zero of the top ($p$ or $q$) or of the bottom ($r$). When values coincide, some critical values do not change the sign at all.`,
        a: 'Sign changes found by scanning', b: 'Critical values',
        run: (v, S) => {
          const h = (x) => (x - v.p) * (x - v.q) / (x - v.r), xs = [], ch = [];
          for (let i = 0; i <= 4000; i++) xs.push(-6 + 12 * (i + 0.37) / 4001);
          for (let i = 0; i < xs.length - 1; i++) if ((h(xs[i]) > 0) !== (h(xs[i + 1]) > 0)) ch.push(S.root(h, xs[i], xs[i + 1]));
          const crit = [...new Set([v.p, v.q, v.r])], all = ch.every((x) => crit.some((c) => Math.abs(x - c) < 1e-9));
          const still = crit.filter((c) => !ch.some((x) => Math.abs(x - c) < 1e-9));
          return { a: ch.length, b: crit.length, ok: all,
            note: R`Sign changes at $${ch.map((x) => nf(x)).join(',\ ') || R`\text{none}`}$; critical values $${crit.map((x) => nf(x)).join(',\ ')}$.${still.length ? R` No change at $${still.map((x) => nf(x)).join(',\ ')}$: there a repeated factor or a cancelled one keeps the sign.` : ''}`,
            fig: { x: [-6.2, 6.2], y: [-8, 8], fns: [{ f: h }], segs: crit.map((c) => ({ x1: c, y1: -8, x2: c, y2: 8, c: 5, d: true, w: 1 })), pts: ch.map((x) => ({ x, y: 0, c: 2 })) } };
        } }
    ],
    'fp1-tform': [
      { v: { t: [-4, 4, 0.05, 0.6] },
        sim: R`Draw the line through $(-1, 0)$ with gradient $t$ and find, by halving intervals, where it meets the unit circle again. By the angle at the circumference, that point is $(\cos\theta, \sin\theta)$ with $\theta = 2\arctan t$, so $t = \tan\frac\theta2$. Its coordinates are $\frac{1 - t^2}{1 + t^2}$ and $\frac{2t}{1 + t^2}$.`,
        a: R`Height of the point found`, b: R`$\frac{2t}{1 + t^2}$`,
        run: (v, S) => {
          const t = v.t, x = S.root((u) => u * u + t * t * (u + 1) * (u + 1) - 1, -1 + 1e-9, 1), y = t * (x + 1), th = 2 * Math.atan(t);
          const cx = (1 - t * t) / (1 + t * t), sy = 2 * t / (1 + t * t);
          return { a: y, b: sy, ok: Math.abs(y - sy) < 1e-9 && Math.abs(x - cx) < 1e-9 && Math.abs(x - Math.cos(th)) < 1e-9 && Math.abs(y - Math.sin(th)) < 1e-9,
            note: R`The point is $(${nf(x, 5)}, ${nf(y, 5)})$; $\frac{1 - t^2}{1 + t^2} = ${nf(cx, 5)}$ and $\theta = ${nf(th * 180 / Math.PI, 2)}^\circ$.`,
            fig: { x: [-1.6, 1.6], y: [-1.4, 1.4], eq: true, circles: [{ x: 0, y: 0, r: 1, c: 5, w: 1 }], segs: [{ x1: -1, y1: 0, x2: x + 0.3 * (x + 1) / Math.hypot(x + 1, y), y2: y + 0.3 * y / Math.hypot(x + 1, y), c: 1 }, { x1: 0, y1: 0, x2: x, y2: y, c: 0 }],
              pts: [{ x: -1, y: 0, c: 1 }, { x, y, c: 2, l: 'P' }], text: [{ x: -0.72, y: 0.06 + 0.12 * Math.sign(t), s: 'θ/2', c: 1 }, { x: 0.22, y: 0.1 * Math.sign(t || 1), s: 'θ', c: 0 }] } };
        } }
    ],
    'fp1-taylor': [
      { v: { a: [0.5, 4, 0.1, 1], x: [0.2, 5, 0.05, 1.5], N: [1, 10, 1, 3] },
        lab: { N: R`\text{up to } (x - a)^N` },
        sim: R`Expand $\ln x$ about $x = a$, where its derivatives are $f^{(r)}(a) = \frac{(-1)^{r-1}(r - 1)!}{a^r}$, up to $(x - a)^N$, and compare with the true value of $\ln x$. It is an approximation, always within the Lagrange error bound, and best near $a$.`,
        a: R`True value $\ln x$`, b: R`Taylor polynomial about $a$`,
        run: (v) => {
          const a = v.a, N = v.N, P = (x) => { let s = Math.log(a); for (let r = 1; r <= N; r++) s += (r % 2 ? 1 : -1) * Math.pow(x - a, r) / (r * Math.pow(a, r)); return s; };
          const tv = Math.log(v.x), sv = P(v.x), err = Math.abs(tv - sv), bound = Math.pow(Math.abs(v.x - a) / Math.min(a, v.x), N + 1) / (N + 1);
          return { a: tv, b: sv, ok: err <= bound * (1 + 1e-9) + 1e-13, note: R`The polynomial is out by $${sci(err)}$; the Lagrange bound allows $${sci(bound)}$.`,
            fig: { x: [0, 5.5], y: [-3, 2.5], fns: [{ f: Math.log, a: 0.02 }, { f: P, c: 1, d: true }], pts: [{ x: a, y: Math.log(a), c: 2, l: 'a' }, { x: v.x, y: tv, c: 0 }, { x: v.x, y: sv, c: 1, r: 3 }] } };
        } },
      { v: { x0: [-1, 1, 0.1, 0], A: [-2, 2, 0.1, 1], B: [-2, 2, 0.1, 0], d: [-2, 2, 0.05, 1.5] },
        lab: { x0: 'x_0', A: 'y(x_0)', B: R`y'(x_0)`, d: 'x - x_0' },
        sim: R`For $y'' = -xy$, differentiate the equation again and again to get $y'''(x_0), y''''(x_0), \ldots$ from $y(x_0)$ and $y'(x_0)$, and add up the Taylor series (45 terms). Compare with a numerical solution of the equation in 400 small steps. The dashed curve keeps only the terms up to $(x - x_0)^2$.`,
        a: 'Numerical solution', b: 'Taylor series from the equation',
        run: (v, S) => {
          const D = [v.A, v.B, -v.x0 * v.A]; for (let n = 1; D.length < 46; n++) D.push(-v.x0 * D[n] - n * D[n - 1]);
          const ser = (h) => { let s = 0, f = 1; for (let n = 0; n < 46; n++) { s += D[n] * f; f *= h / (n + 1); } return s; }, q = (h) => D[0] + D[1] * h + D[2] * h * h / 2;
          const num = S.ode((x, y) => [y[1], -x * y[0]], v.x0, [v.A, v.B], v.x0 + v.d, 400)[0], path = rk4((x, y) => [y[1], -x * y[0]], v.x0, [v.A, v.B], v.x0 + v.d, 30);
          return { a: num, b: ser(v.d), note: R`$y''(x_0) = ${nf(D[2])}$, $y'''(x_0) = ${nf(D[3])}$, $y''''(x_0) = ${nf(D[4])}$. Up to $(x - x_0)^2$ only: $${nf(q(v.d), 4)}$.`,
            fig: { x: [v.x0 - 2.2, v.x0 + 2.2], y: [-4, 4], fns: [{ f: (x) => ser(x - v.x0), c: 1 }, { f: (x) => q(x - v.x0), c: 5, d: true }], dots: path.map((y, i) => [v.x0 + v.d * i / 30, y[0], 0]), pts: [{ x: v.x0, y: v.A, c: 2 }, { x: v.x0 + v.d, y: num, c: 0 }] } };
        }, tol: 1e-8 }
    ],
    'fp1-calc': [
      { v: { m: [1, 5, 1, 3], k: [-2, 2, 0.5, 1], n: [1, 10, 1, 4], x: [-1.5, 1.5, 0.1, 0.5] },
        sim: R`Differentiate $x^me^{kx}$ $n$ times, one step at a time (each step turns $P(x)e^{kx}$ into $(P' + kP)e^{kx}$), and compare with Leibniz's sum $\sum\binom nr u^{(n - r)}v^{(r)}$ with $u = x^m$, $v = e^{kx}$. The bars show the size of each term: those with $n - r > m$ vanish.`,
        a: R`$\frac{d^n}{dx^n}(x^me^{kx})$, step by step`, b: R`Leibniz's sum`,
        run: (v, S) => {
          let P = new Array(v.m + 1).fill(0); P[v.m] = 1;
          for (let s = 0; s < v.n; s++) P = P.map((c, i) => v.k * c + (i + 1 < P.length ? (i + 1) * P[i + 1] : 0));
          const ev = (C, x) => C.reduceRight((acc, c) => acc * x + c, 0), E = Math.exp(v.k * v.x), stepw = ev(P, v.x) * E;
          const ud = (j) => (j > v.m ? 0 : S.fact(v.m) / S.fact(v.m - j) * Math.pow(v.x, v.m - j));
          const terms = []; for (let r = 0; r <= v.n; r++) terms.push(S.nCr(v.n, r) * ud(v.n - r) * Math.pow(v.k, r) * E);
          return { a: stepw, b: terms.reduce((s, t) => s + t, 0), fig: { bars: { l: terms.map((_, r) => 'r=' + r), a: terms.map(Math.abs) } } };
        }, tol: 1e-9 },
      { v: { a: [0.5, 3, 0.1, 1], p: [0.5, 4, 0.5, 3], q: [0.5, 4, 0.5, 2] },
        sim: R`$\frac{x^p - a^p}{x^q - a^q}$ is $\frac00$ at $x = a$. Creep up on $x = a$ from both sides and read off the value the fraction settles to (with Richardson's trick to remove the leftover). L'Hôpital's rule says it is $\frac{pa^{p - 1}}{qa^{q - 1}}$.`,
        a: R`The fraction close to $x = a$`, b: R`$\frac{f'(a)}{g'(a)}$`,
        run: (v) => {
          const a = v.a, F = (x) => (Math.pow(x, v.p) - Math.pow(a, v.p)) / (Math.pow(x, v.q) - Math.pow(a, v.q)), L = (h) => (F(a + h) + F(a - h)) / 2, h = 1e-3 * a;
          const lim = (4 * L(h / 2) - L(h)) / 3, lh = v.p * Math.pow(a, v.p - 1) / (v.q * Math.pow(a, v.q - 1));
          return { a: lim, b: lh, note: R`At $x = a \pm ${nf(h, 4)}$ the fraction is $${nf(F(a - h), 6)}$ and $${nf(F(a + h), 6)}$.`,
            fig: { x: [0, a + 2], fns: [{ f: F, a: 0.05 }], pts: [{ x: a, y: lh, c: 1, l: 'limit' }] } };
        }, tol: 1e-8 }
    ],
    'fp1-numeric': [
      { v: { y0: [-1, 2, 0.1, 0.5], X: [0.5, 2, 0.1, 1], n: [2, 100, 1, 10] },
        lab: { y0: 'y(0)', n: R`\text{steps } n` },
        sim: R`Use Euler's method for $\frac{dy}{dx} = x + y$ from $x = 0$ to $X$ in $n$ steps of $h = \frac Xn$, and compare with an accurate solution (400 Runge–Kutta steps). Euler is an estimate: its error is always within the standard bound $\frac{hM}{2}(e^X - 1)$, and halving $h$ roughly halves it.`,
        a: 'Accurate solution', b: R`Euler's method, $n$ steps`,
        run: (v, S) => {
          const f = (x, y) => x + y, h = v.X / v.n, pts = [[0, v.y0]]; let y = v.y0;
          for (let i = 0; i < v.n; i++) { y += h * f(i * h, y); pts.push([(i + 1) * h, y]); }
          const acc = S.ode(f, 0, v.y0, v.X, 400), ex = (x) => (v.y0 + 1) * Math.exp(x) - x - 1, M = Math.abs(v.y0 + 1) * Math.exp(v.X), bound = h * M / 2 * (Math.exp(v.X) - 1);
          return { a: acc, b: y, ok: Math.abs(acc - y) <= bound * (1 + 1e-9) + 1e-12 && Math.abs(acc - ex(v.X)) < 1e-8 * Math.max(1, Math.abs(ex(v.X))),
            note: R`Euler is out by $${sci(Math.abs(acc - y))}$, within the bound $${sci(bound)}$.`,
            fig: { x: [-0.05, v.X + 0.1], fns: [{ f: ex, a: 0, b: v.X }], polys: [{ p: pts, c: 1, open: true }], dots: v.n <= 40 ? pts.map((p) => [p[0], p[1], 1]) : [] } };
        } },
      { v: { n: [2, 20, 2, 4], b: [1, 6, 0.1, 3] },
        lab: { n: R`\text{strips } n` },
        sim: R`Estimate $\int_0^b (\sin x + 0.2x^3)\,dx$ with Simpson's rule on $n$ strips, and compare with 40 000 thin strips added up. Simpson fits a parabola to each pair of strips (gold): the cubic part comes out exactly, and the error is within $\frac{b\,h^4}{180}\max|f^{(4)}|$.`,
        a: '40 000 thin strips', b: R`Simpson's rule, $n$ strips`,
        run: (v, S) => {
          const f = (x) => Math.sin(x) + 0.2 * x * x * x, n = v.n, h = v.b / n, ys = []; for (let i = 0; i <= n; i++) ys.push(f(i * h));
          let s = ys[0] + ys[n]; for (let i = 1; i < n; i++) s += (i % 2 ? 4 : 2) * ys[i]; const simp = h / 3 * s;
          const fine = S.strips(f, 0, v.b, 40000), H = v.b / 40000, bound = v.b * Math.pow(h, 4) * (v.b >= Math.PI / 2 ? 1 : Math.sin(v.b)) / 180 + v.b * H * H * (1 + 1.2 * v.b) / 24;
          const par = []; for (let j = 0; j < n; j += 2) { const x0 = j * h, y0 = ys[j], y1 = ys[j + 1], y2 = ys[j + 2], P = []; for (let k = 0; k <= 12; k++) { const u = k / 6; P.push([x0 + u * h, y0 * (u - 1) * (u - 2) / 2 - y1 * u * (u - 2) + y2 * u * (u - 1) / 2]); } par.push({ p: P, c: 1, open: true }); }
          return { a: fine, b: simp, ok: Math.abs(fine - simp) <= bound * (1 + 1e-9) + 1e-12,
            note: R`Simpson is out by $${sci(Math.abs(fine - simp))}$, within the bound $${sci(bound)}$. The exact value is $1 - \cos b + 0.05b^4 = ${nf(1 - Math.cos(v.b) + 0.05 * Math.pow(v.b, 4), 6)}$.`,
            fig: { x: [-0.2, v.b + 0.3], fns: [{ f, a: 0, b: v.b }], polys: par, pts: ys.map((y, i) => ({ x: i * h, y, c: 1, r: 3 })) } };
        } }
    ],
    'fp1-reducible': [
      { v: { y1: [0.5, 3, 0.1, 1], X: [1.1, 4, 0.1, 3] },
        lab: { y1: 'y(1)' },
        sim: R`Solve $\frac{dy}{dx} = \frac yx + \frac xy$ numerically from $x = 1$. With $y = vx$, $\frac{dy}{dx} = v + x\frac{dv}{dx}$, the equation becomes $v\frac{dv}{dx} = \frac1x$, so $v^2 = 2\ln x + y(1)^2$ and $y = x\sqrt{2\ln x + y(1)^2}$. The two agree.`,
        a: R`$y(X)$, step by step`, b: R`$x\sqrt{2\ln x + y(1)^2}$`,
        run: (v, S) => {
          const F = (x, y) => y / x + x / y, sol = (x) => x * Math.sqrt(2 * Math.log(x) + v.y1 * v.y1), num = S.ode(F, 1, v.y1, v.X, 400), path = rk4((x, y) => [F(x, y[0])], 1, [v.y1], v.X, 30);
          return { a: num, b: sol(v.X), fig: { x: [0.9, 4.2], fns: [{ f: sol, c: 1, a: 1, b: v.X }], dots: path.map((y, i) => [1 + (v.X - 1) * i / 30, y[0], 0]), pts: [{ x: v.X, y: num, c: 2 }] } };
        }, tol: 1e-8 },
      { v: { b: [-2, 4, 0.5, 2], c: [-2, 4, 0.5, 2], X: [1.2, 5, 0.1, 3] },
        sim: R`Solve $x^2y'' + bxy' + cy = 0$ from $y(1) = 1$, $y'(1) = 0$ numerically in $x$. With $x = e^u$, $xy' = \frac{dy}{du}$ and $x^2y'' = \frac{d^2y}{du^2} - \frac{dy}{du}$, so it becomes $\frac{d^2y}{du^2} + (b - 1)\frac{dy}{du} + cy = 0$, solved with its auxiliary equation and then $u = \ln x$. They agree.`,
        a: R`$y(X)$, step by step in $x$`, b: R`From the equation in $u$, $u = \ln X$`,
        run: (v, S) => {
          const F = (x, y) => [y[1], -(v.b * x * y[1] + v.c * y[0]) / (x * x)], sol = aux(v.b - 1, v.c), num = S.ode(F, 1, [1, 0], v.X, 800)[0], path = rk4(F, 1, [1, 0], v.X, 30);
          return { a: num, b: sol.f(Math.log(v.X)), note: R`In $u$: $m^2 ${v.b - 1 < 0 ? '-' : '+'} ${nf(Math.abs(v.b - 1))}m ${v.c < 0 ? '-' : '+'} ${nf(Math.abs(v.c))} = 0$, $${sol.tx}$.`,
            fig: { x: [0.9, v.X + 0.2], fns: [{ f: (x) => sol.f(Math.log(x)), c: 1, a: 1, b: v.X }], dots: path.map((y, i) => [1 + (v.X - 1) * i / 30, y[0], 0]), pts: [{ x: v.X, y: num, c: 2 }] } };
        }, tol: 1e-7 }
    ]
  });
})();
