/* Elements — Prove it simulations: Further Mathematics · Core Pure 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* a number for TeX: rounded, no trailing zeros */
  const nf = (x, d = 3) => { const s = String(+(+x).toFixed(d)); return s === '-0' ? '0' : s; };
  const cz = (z, d = 3) => { const re = +z[0].toFixed(d), im = +z[1].toFixed(d); if (!im) return nf(re, d); const ai = Math.abs(im), t = (ai === 1 ? '' : nf(ai, d)) + 'i'; return re ? `${nf(re, d)} ${im < 0 ? '-' : '+'} ${t}` : (im < 0 ? '-' : '') + t; };
  /* complex helpers */
  const cadd = (z, w) => [z[0] + w[0], z[1] + w[1]], csub = (z, w) => [z[0] - w[0], z[1] - w[1]];
  const cm = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
  const cd = (z, w) => { const q = w[0] * w[0] + w[1] * w[1]; return [(z[0] * w[0] + z[1] * w[1]) / q, (z[1] * w[0] - z[0] * w[1]) / q]; };
  /* every root of a polynomial with real coefficients (highest power first), found numerically:
     Durand–Kerner iterations, then each root polished on its own by Newton's method */
  const proots = (co) => {
    const n = co.length - 1, m = co.map((x) => x / co[0]);
    const ev = (z) => { let p = [1, 0], dp = [0, 0]; for (let k = 1; k <= n; k++) { dp = cadd(cm(dp, z), p); p = cadd(cm(p, z), [m[k], 0]); } return [p, dp]; };
    const Rb = 1 + Math.max(...m.slice(1).map(Math.abs));
    let zs = []; let g = [1, 0];
    for (let k = 0; k < n; k++) { zs.push([g[0] * Rb * 0.7, g[1] * Rb * 0.7]); g = cm(g, [0.4, 0.9]); }
    for (let it = 0; it < 600; it++) {
      let mv = 0;
      for (let i = 0; i < n; i++) {
        let den = [1, 0]; for (let j = 0; j < n; j++) if (j !== i) den = cm(den, csub(zs[i], zs[j]));
        if (!den[0] && !den[1]) den = [1e-12, 0];
        const st = cd(ev(zs[i])[0], den); zs[i] = csub(zs[i], st); mv = Math.max(mv, Math.hypot(st[0], st[1]));
      }
      if (mv < 1e-15) break;
    }
    return zs.map((z) => {
      for (let k = 0; k < 6; k++) { const [p, dp] = ev(z); if (Math.hypot(dp[0], dp[1]) < 1e-9) break; const z2 = csub(z, cd(p, dp)); if (Math.hypot(...ev(z2)[0]) <= Math.hypot(p[0], p[1])) z = z2; else break; }
      return z;
    });
  };
  /* inverse of a square matrix by row reduction (Gauss–Jordan with pivoting); null if singular */
  const gj = (M) => {
    const n = M.length, A = M.map((r, i) => r.concat(r.map((_, j) => (i === j ? 1 : 0))));
    for (let c = 0; c < n; c++) {
      let p = c; for (let r = c + 1; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r;
      if (Math.abs(A[p][c]) < 1e-12) return null;
      [A[c], A[p]] = [A[p], A[c]];
      const pv = A[c][c]; A[c] = A[c].map((x) => x / pv);
      for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c]; A[r] = A[r].map((x, j) => x - f * A[c][j]); }
    }
    return A.map((r) => r.slice(n));
  };
  const inv2 = (M) => { const [[a, b], [c, d]] = M, D = a * d - b * c; return [[d / D, -b / D], [-c / D, a / D]]; };
  const app = (M, p) => [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]];
  const maxDiff = (A, B) => Math.max(...A.map((r, i) => Math.max(...r.map((x, j) => Math.abs(x - B[i][j])))));
  const mtx = (M) => R`\begin{pmatrix} ${nf(M[0][0])} & ${nf(M[0][1])} \\ ${nf(M[1][0])} & ${nf(M[1][1])} \end{pmatrix}`;
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const box = (pts, m = 0.6) => { const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]); return { x: [Math.min(...xs) - m, Math.max(...xs) + m], y: [Math.min(...ys) - m, Math.max(...ys) + m] }; };
  const shoelace = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  /* small step-by-step solver that keeps the path */
  const rk4 = (f, t0, y0, t1, n) => { const h = (t1 - t0) / n, out = [y0]; let y = y0, t = t0; const ad = (u, k, s) => u.map((x, i) => x + k[i] * s); for (let i = 0; i < n; i++) { const k1 = f(t, y), k2 = f(t + h / 2, ad(y, k1, h / 2)), k3 = f(t + h / 2, ad(y, k2, h / 2)), k4 = f(t + h, ad(y, k3, h)); y = y.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); t += h; out.push(y); } return out; };
  /* three dimensions drawn on the flat board */
  const pr = (u) => [0.82 * u[1] - 0.57 * u[0], 0.94 * u[2] - 0.28 * u[0] - 0.2 * u[1]];
  /* a picture's range fitted to everything drawn in it */
  const fit = (fig, m = 0.4) => { const P = []; (fig.segs || []).concat(fig.arrows || []).forEach((s) => P.push([s.x1, s.y1], [s.x2, s.y2])); (fig.polys || []).forEach((q) => P.push(...q.p)); (fig.pts || []).forEach((p) => P.push([p.x, p.y])); const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]); fig.x = [Math.min(...xs) - m, Math.max(...xs) + m]; fig.y = [Math.min(...ys) - m, Math.max(...ys) + m]; return fig; };
  const ax3 = (L = 3.5) => [[L, 0, 0, 'x'], [0, L, 0, 'y'], [0, 0, L, 'z']].map(([x, y, z, s]) => { const p = pr([x, y, z]), q = pr([-x * 0.4, -y * 0.4, -z * 0.4]); return { seg: { x1: q[0], y1: q[1], x2: p[0], y2: p[1], c: 5, w: 1 }, text: { x: p[0] * 1.08, y: p[1] * 1.08 + 0.15, s, c: 5 } }; });
  const ar3 = (u, c, o = [0, 0, 0]) => { const a = pr(o), b = pr(u.map((x, i) => x + o[i])); return { x1: a[0], y1: a[1], x2: b[0], y2: b[1], c }; };
  const sub3 = (u, v) => u.map((x, i) => x - v[i]), add3 = (u, v) => u.map((x, i) => x + v[i]), sc3 = (u, k) => u.map((x) => x * k);
  const unit = (u) => sc3(u, 1 / Math.hypot(...u));
  /* the angle between two vectors measured from the chord between their unit vectors */
  const chordAngle = (u, v) => 2 * Math.asin(Math.min(1, Math.hypot(...sub3(unit(u), unit(v))) / 2));

  EL.prove.add({
    'fm-complex1': [
      { v: { a: [-5, 5, 0.5, 3], b: [-5, 5, 0.5, 4] },
        sim: R`Multiply $z = a + bi$ by its conjugate $z^* = a - bi$ term by term, using $i^2 = -1$. The $i$ terms cancel, leaving the real number $a^2 + b^2$.`,
        a: R`$zz^*$ multiplied out`, b: R`$a^2 + b^2$`,
        run: (v, S) => {
          const z = [v.a, v.b], w = [v.a, -v.b], p = S.cmul(z, w), m = v.a * v.a + v.b * v.b;
          return { a: p[0], b: m, ok: Math.abs(p[0] - m) < 1e-9 && Math.abs(p[1]) < 1e-9,
            note: R`The product is $${cz(p)}$: its imaginary part is $0$, so dividing by $z$ can be done by multiplying top and bottom by $z^*$.`,
            fig: { x: [-6, Math.max(6, m + 2)], y: [-6, 6], arrows: [{ x1: 0, y1: 0, x2: v.a, y2: v.b, c: 0 }, { x1: 0, y1: 0, x2: v.a, y2: -v.b, c: 1 }],
              pts: [{ x: v.a, y: v.b, c: 0, l: 'z' }, { x: v.a, y: -v.b, c: 1, l: 'z*' }, { x: m, y: 0, c: 2, l: 'zz*' }] } };
        } },
      { v: { p: [-4, 4, 0.5, 2], q: [0.5, 4, 0.5, 3], x: [-5, 5, 0.1, 1] },
        lab: { p: R`\text{Re}(z)`, q: R`\text{Im}(z)` },
        sim: R`Take $z = p + qi$ and a real $x$. Multiply the complex numbers $(x - z)$ and $(x - z^*)$ out with $i^2 = -1$; the answer is real and equals $x^2 - 2\,\text{Re}(z)\,x + |z|^2$, a quadratic with real coefficients.`,
        a: R`$(x - z)(x - z^*)$ multiplied out`, b: R`$x^2 - 2\text{Re}(z)x + |z|^2$`,
        run: (v, S) => {
          const pr2 = S.cmul([v.x - v.p, -v.q], [v.x - v.p, v.q]), Q = (x) => x * x - 2 * v.p * x + v.p * v.p + v.q * v.q;
          return { a: pr2[0], b: Q(v.x), ok: Math.abs(pr2[0] - Q(v.x)) < 1e-9 * Math.max(1, Q(v.x)) && Math.abs(pr2[1]) < 1e-9,
            note: R`The quadratic is $x^2 ${v.p > 0 ? '-' : '+'} ${nf(Math.abs(2 * v.p))}x + ${nf(v.p * v.p + v.q * v.q)}$; its roots $${cz([v.p, v.q])}$ and $${cz([v.p, -v.q])}$ are the gold points, off the real axis, so the curve never meets it.`,
            fig: { x: [-5.5, 5.5], y: [-5, 22], fns: [{ f: Q }], pts: [{ x: v.x, y: Q(v.x), c: 0 }, { x: v.p, y: v.q, c: 1, l: 'z' }, { x: v.p, y: -v.q, c: 1, l: 'z*' }] } };
        } }
    ],
    'fm-argand': [
      { v: { r1: [0.5, 2.5, 0.1, 1.5], t1: [-180, 180, 5, 40], r2: [0.5, 2.5, 0.1, 1.2], t2: [-180, 180, 5, 70] },
        lab: { r1: R`|z_1|`, t1: R`\arg z_1\ (^\circ)`, r2: R`|z_2|`, t2: R`\arg z_2\ (^\circ)` },
        sim: R`Build $z_1$ and $z_2$ from their moduli and arguments, multiply them out as $(a + bi)(c + di)$, then measure the modulus and argument of the product. The modulus is $|z_1|\,|z_2|$ and the argument is $\arg z_1 + \arg z_2$ (brought back into $-180^\circ < \theta \le 180^\circ$).`,
        a: R`$|z_1z_2|$ measured`, b: R`$|z_1|\,|z_2|$`,
        run: (v, S) => {
          const rad = Math.PI / 180, z1 = [v.r1 * Math.cos(v.t1 * rad), v.r1 * Math.sin(v.t1 * rad)], z2 = [v.r2 * Math.cos(v.t2 * rad), v.r2 * Math.sin(v.t2 * rad)];
          const p = S.cmul(z1, z2), mod = S.cabs(p), arg = S.carg(p) / rad;
          let sum = v.t1 + v.t2; const raw = sum; while (sum > 180) sum -= 360; while (sum <= -180) sum += 360;
          const dA = Math.abs(((arg - sum) % 360 + 540) % 360 - 180);
          return { a: mod, b: v.r1 * v.r2, ok: Math.abs(mod - v.r1 * v.r2) < 1e-9 && dA < 1e-7,
            note: R`Argument measured: $${nf(arg, 2)}^\circ$. Sum of the arguments: $${raw}^\circ$${raw !== sum ? R`, which is $${sum}^\circ$ after taking $360^\circ$ ${raw > 0 ? 'off' : 'on'}` : ''}.`,
            fig: { x: [-6.5, 6.5], y: [-6.5, 6.5], eq: true, circles: [{ x: 0, y: 0, r: 1, c: 5, w: 1 }],
              arrows: [{ x1: 0, y1: 0, x2: z1[0], y2: z1[1], c: 0 }, { x1: 0, y1: 0, x2: z2[0], y2: z2[1], c: 1 }, { x1: 0, y1: 0, x2: p[0], y2: p[1], c: 2 }],
              pts: [{ x: z1[0], y: z1[1], c: 0, l: 'z₁' }, { x: z2[0], y: z2[1], c: 1, l: 'z₂' }, { x: p[0], y: p[1], c: 2, l: 'z₁z₂' }] } };
        } },
      { v: { p: [-3, -0.5, 0.5, -2], q: [-3, 3, 0.5, 1], u: [0.5, 3, 0.5, 2], w: [-3, 3, 0.5, -1] },
        lab: { p: R`\text{Re}\,z_1`, q: R`\text{Im}\,z_1`, u: R`\text{Re}\,z_2`, w: R`\text{Im}\,z_2` },
        sim: R`Hunt along seventeen horizontal lines for the point that is exactly as far from $z_1$ as from $z_2$ (by halving intervals), then measure the angle between the line through the points found and the segment $z_1z_2$. It is $90^\circ$ and the line passes through the midpoint: $|z - z_1| = |z - z_2|$ is the perpendicular bisector.`,
        a: 'Angle of the points found to $z_1z_2$', b: R`Perpendicular: $90^\circ$`,
        run: (v, S) => {
          const z1 = [v.p, v.q], z2 = [v.u, v.w], dist = (x, y, z) => Math.hypot(x - z[0], y - z[1]), P = [];
          for (let k = -4; k <= 4; k += 0.5) P.push([S.root((x) => dist(x, k, z1) - dist(x, k, z2), -60, 60), k]);
          const A = P[0], B = P[P.length - 1], d = [B[0] - A[0], B[1] - A[1]], dl = Math.hypot(...d), e = [z2[0] - z1[0], z2[1] - z1[1]];
          const ang = Math.acos(Math.abs(d[0] * e[0] + d[1] * e[1]) / (dl * Math.hypot(...e))) * 180 / Math.PI;
          const off = (pt) => Math.abs((pt[0] - A[0]) * d[1] - (pt[1] - A[1]) * d[0]) / dl, M = [(v.p + v.u) / 2, (v.q + v.w) / 2];
          const dev = Math.max(...P.map(off)), mid = off(M), r = dist(P[10][0], P[10][1], z1);
          return { a: ang, b: 90, ok: Math.abs(ang - 90) < 1e-6 && dev < 1e-8 && mid < 1e-8,
            note: R`All ${P.length} points lie on one straight line (farthest off it: $${dev.toExponential(1).replace(/e(.*)/, R`\times 10^{$1}`)}$), which passes through the midpoint $${cz(M)}$. Each green circle is a locus $|z - z_k| = r$, here with $r = ${nf(r)}$: the two meet on the bisector.`,
            fig: { x: [-6, 6], y: [-5, 5], eq: true, dots: P.map((pt) => [pt[0], pt[1], 3]), circles: [{ x: v.p, y: v.q, r, c: 3, w: 1 }, { x: v.u, y: v.w, r, c: 3, w: 1 }],
              segs: [{ x1: A[0], y1: A[1], x2: B[0], y2: B[1], c: 1, d: true }, { x1: v.p, y1: v.q, x2: v.u, y2: v.w, c: 5 }],
              pts: [{ x: v.p, y: v.q, c: 0, l: 'z₁' }, { x: v.u, y: v.w, c: 0, l: 'z₂' }, { x: M[0], y: M[1], c: 2 }, { x: P[10][0], y: P[10][1], c: 3 }] } };
        } }
    ],
    'fm-series': [1, 2, 3].map((pw) => ({
      v: { n: [1, 100, 1, 10] },
      sim: [R`Add $1 + 2 + 3 + \cdots + n$ one term at a time and compare every running total with $\tfrac12n(n + 1)$. The bars are the running totals; the gold marks are the formula.`,
        R`Add $1^2 + 2^2 + \cdots + n^2$ one term at a time and compare every running total with $\tfrac16n(n + 1)(2n + 1)$. The bars are the running totals; the gold marks are the formula.`,
        R`Add $1^3 + 2^3 + \cdots + n^3$ one term at a time and compare every running total with $\tfrac14n^2(n + 1)^2$, which is the square of $1 + 2 + \cdots + n$. The bars are the running totals; the gold marks are the formula.`][pw - 1],
      a: 'Added term by term', b: [R`$\tfrac12n(n + 1)$`, R`$\tfrac16n(n + 1)(2n + 1)$`, R`$\tfrac14n^2(n + 1)^2$`][pw - 1],
      run: (v) => {
        const F = [(n) => n * (n + 1) / 2, (n) => n * (n + 1) * (2 * n + 1) / 6, (n) => n * n * (n + 1) * (n + 1) / 4][pw - 1];
        const run = []; let s = 0; for (let r = 1; r <= v.n; r++) { s += Math.pow(r, pw); run.push(s); }
        const all = run.every((x, i) => x === F(i + 1));
        return { a: s, b: F(v.n), ok: all, note: all ? `Every running total from n = 1 to ${v.n} matches the formula.` : 'A running total misses the formula.',
          fig: { bars: { l: run.map((_, i) => i + 1), a: run, b: run.map((_, i) => F(i + 1)) } } };
      } }))
    ,
    'fm-roots': [
      { v: { a: [1, 3, 1, 1], b: [-6, 6, 1, -2], c: [-6, 6, 1, -5], d: [-6, 6, 1, 6] },
        sim: R`Find the three roots of $ax^3 + bx^2 + cx + d = 0$ numerically (complex ones too), then add them, add their products in pairs and multiply all three. The results are $-\frac ba$, $\frac ca$ and $-\frac da$.`,
        a: R`$\alpha + \beta + \gamma$ from the roots`, b: R`$-\frac ba$`,
        run: (v) => {
          const r = proots([v.a, v.b, v.c, v.d]), s1 = r.reduce((s, z) => cadd(s, z), [0, 0]);
          const s2 = cadd(cadd(cm(r[0], r[1]), cm(r[0], r[2])), cm(r[1], r[2])), s3 = cm(cm(r[0], r[1]), r[2]);
          const F = [-v.b / v.a, v.c / v.a, -v.d / v.a], M = [s1, s2, s3];
          const ok = M.every((z, i) => Math.abs(z[0] - F[i]) < 1e-6 * Math.max(1, Math.abs(F[i])) && Math.abs(z[1]) < 1e-6);
          const f = (x) => ((v.a * x + v.b) * x + v.c) * x + v.d, real = r.filter((z) => Math.abs(z[1]) < 1e-7);
          const L = Math.max(3, ...r.map((z) => Math.abs(z[0]) + 1));
          return { a: s1[0], b: F[0], ok,
            note: R`Roots found: $${r.map((z) => cz(z)).join(',\ ')}$. Products in pairs: $${nf(s2[0], 4)}$ against $\frac ca = ${nf(F[1], 4)}$; product: $${nf(s3[0], 4)}$ against $-\frac da = ${nf(F[2], 4)}$.`,
            fig: { x: [-L, L], fns: [{ f }], pts: real.map((z) => ({ x: z[0], y: 0, c: 1 })) } };
        }, tol: 1e-6 },
      { v: { d: [-10, 10, 1, 6], k: [0.5, 3, 0.5, 2] },
        sim: R`Find the roots $\alpha, \beta, \gamma$ of $x^3 - 2x^2 - 5x + d = 0$ numerically, and separately the roots of the equation made by substituting $x = \frac wk$, which is $w^3 - 2kw^2 - 5k^2w + dk^3 = 0$. Each new root is $k$ times an old one.`,
        a: R`Largest gap from $k\alpha, k\beta, k\gamma$`, b: 'Gap if they match',
        run: (v) => {
          const k = v.k, old = proots([1, -2, -5, v.d]), nw = proots([1, -2 * k, -5 * k * k, v.d * k * k * k]);
          let gap = 0; const used = [];
          old.forEach((z) => { const kz = [k * z[0], k * z[1]]; let bi = -1, bd = Infinity; nw.forEach((w, j) => { if (used.includes(j)) return; const dd = Math.hypot(w[0] - kz[0], w[1] - kz[1]); if (dd < bd) { bd = dd; bi = j; } }); used.push(bi); gap = Math.max(gap, bd); });
          const f = (x) => ((x - 2) * x - 5) * x + v.d, g = (w) => (((w - 2 * k) * w - 5 * k * k) * w + v.d * k * k * k) / (k * k * k);
          const real = old.filter((z) => Math.abs(z[1]) < 1e-7);
          return { a: gap, b: 0,
            note: R`Old roots: $${old.map((z) => cz(z)).join(',\ ')}$. New roots: $${nw.map((z) => cz(z)).join(',\ ')}$.`,
            fig: { x: [-10, 12], y: [-30, 30], fns: [{ f }, { f: g, c: 1 }], arrows: real.map((z) => ({ x1: z[0], y1: -2, x2: k * z[0], y2: -2, c: 2 })), pts: real.map((z) => ({ x: z[0], y: 0, c: 0 })).concat(real.map((z) => ({ x: k * z[0], y: 0, c: 1 }))) } };
        }, tol: 1e-6 }
    ],
    'fm-volumes': [
      { v: { k: [0.5, 3, 0.1, 1.2], b: [1, 4, 0.1, 3] },
        sim: R`Turn $y = 1.5 + \sin kx$ from $x = 0$ to $b$ about the $x$-axis. Fill the solid with tiny boxes (a 0.004 by 0.004 grid across, 400 slices along) and count the ones inside. The formula $\pi\int_0^b y^2\,dx$ gives the same volume.`,
        a: 'Volume by counting tiny boxes', b: R`$\pi\int_0^b y^2\,dx$`,
        run: (v, S) => {
          const y = (x) => 1.5 + Math.sin(v.k * x), nx = 400, dx = v.b / nx, h = 0.004; let cnt = 0;
          for (let i = 0; i < nx; i++) { const s = y((i + 0.5) * dx) / h, s2 = s * s; for (let r = 0; r + 0.5 <= s; r++) cnt += Math.floor(Math.sqrt(s2 - (r + 0.5) * (r + 0.5)) + 0.5); }
          const vol = 4 * cnt * h * h * dx;
          return { a: vol, b: Math.PI * S.area((x) => y(x) * y(x), 0, v.b),
            note: R`About ${(4 * cnt / 1e6).toFixed(1)} million boxes in all; the small difference is the boxes' ragged edge.`,
            fig: { x: [-0.3, v.b + 0.3], y: [-2.8, 2.8], fns: [{ f: y, a: 0, b: v.b }, { f: (x) => -y(x), a: 0, b: v.b }], shade: [{ f: y, g: (x) => -y(x), a: 0, b: v.b, n: 16 }] } };
        }, tol: 1e-4 },
      { v: { k: [0.5, 3, 0.1, 1], c: [0, 2, 0.1, 0.5], d: [2.5, 5, 0.1, 4] },
        sim: R`Turn the region inside the bowl $y = kx^2$ between $y = c$ and $y = d$ about the $y$-axis. Stand the solid on a fine grid of thin vertical columns and add up their volumes. The formula $\pi\int_c^d x^2\,dy$, with $x^2 = \frac yk$, gives the same.`,
        a: 'Volume of thin columns', b: R`$\pi\int_c^d \frac yk\,dy$`,
        run: (v, S) => {
          const rm = Math.sqrt(v.d / v.k), m = 300, h = rm / m; let vol = 0;
          for (let i = 0; i < m; i++) for (let j = 0; j < m; j++) { const r2 = ((i + 0.5) * h) ** 2 + ((j + 0.5) * h) ** 2, lo = Math.max(v.c, v.k * r2); if (lo < v.d) vol += (v.d - lo) * h * h; }
          vol *= 4;
          return { a: vol, b: Math.PI * S.area((y) => y / v.k, v.c, v.d),
            fig: { x: [-rm - 0.5, rm + 0.5], y: [-0.3, v.d + 0.5], eq: true, fns: [{ f: (x) => v.k * x * x }], shade: [{ f: () => v.d, g: (x) => Math.min(v.d, Math.max(v.c, v.k * x * x)), a: -rm, b: rm }],
              segs: [{ x1: -rm - 0.3, y1: v.c, x2: rm + 0.3, y2: v.c, c: 5, d: true }, { x1: -rm - 0.3, y1: v.d, x2: rm + 0.3, y2: v.d, c: 5, d: true }] } };
        }, tol: 2e-5 }
    ],
    'fm-matrices': [
      { v: { a: [-4, 4, 1, 3], b: [-4, 4, 1, 1], c: [-4, 4, 1, 2], d: [-4, 4, 1, 4] },
        sim: R`Invert $\mathbf M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ by row reduction: write $(\mathbf M \mid \mathbf I)$ and use row operations until the left half is $\mathbf I$. Compare with the formula $\frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$, entry by entry.`,
        a: 'Top-left entry, by row reduction', b: R`$\frac{d}{ad - bc}$`,
        run: (v, S) => {
          const M = [[v.a, v.b], [v.c, v.d]], D = v.a * v.d - v.b * v.c, G = gj(M);
          const sq = SQ.map((p) => app(M, p));
          if (!D || !G) return { a: G ? G[0][0] : 'no inverse', b: D ? v.d / D : 'no inverse', note: R`Here $ad - bc = 0$: $\mathbf M$ squashes the square flat, so nothing can undo it.`, fig: { eq: true, ...box(SQ.concat(sq)), polys: [{ p: SQ, c: 5 }, { p: sq, c: 0, fill: true }] } };
          const N = inv2(M), back = sq.map((p) => app(N, p)), I = S.mul(M, N);
          return { a: G[0][0], b: N[0][0], ok: maxDiff(G, N) < 1e-9 && maxDiff(I, [[1, 0], [0, 1]]) < 1e-9,
            note: R`Row reduction gives $${mtx(G)}$; the formula gives $${mtx(N)}$. The gold square is the blue image sent back by the inverse.`,
            fig: { eq: true, ...box(SQ.concat(sq)), polys: [{ p: sq, c: 0, fill: true }, { p: back, c: 1, w: 3 }] } };
        } },
      { v: { a: [0, 4, 0.5, 1], b: [-2, 2, 1, 1], c: [-2, 2, 1, -1] },
        sim: R`With $\mathbf A = \begin{pmatrix} a & 1 \\ -1 & 2 \end{pmatrix}$ and $\mathbf B = \begin{pmatrix} 1 & b \\ c & 3 \end{pmatrix}$, multiply out $\mathbf{AB}$ and invert it by row reduction. Compare with $\mathbf B^{-1}\mathbf A^{-1}$: the inverses in the opposite order.`,
        a: R`Top-left of $(\mathbf{AB})^{-1}$, row reduced`, b: R`Top-left of $\mathbf B^{-1}\mathbf A^{-1}$`,
        run: (v, S) => {
          const A = [[v.a, 1], [-1, 2]], B = [[1, v.b], [v.c, 3]], AB = S.mul(A, B), G = gj(AB), F = S.mul(inv2(B), inv2(A)), W = S.mul(inv2(A), inv2(B));
          const sq = SQ.map((p) => app(AB, p)), back = sq.map((p) => app(F, p));
          return { a: G[0][0], b: F[0][0], ok: maxDiff(G, F) < 1e-9,
            note: R`$(\mathbf{AB})^{-1} = ${mtx(G)}$. In the wrong order, $\mathbf A^{-1}\mathbf B^{-1} = ${mtx(W)}$${maxDiff(W, F) < 1e-9 ? ' (the same here, by chance)' : ', which is different'}.`,
            fig: { eq: true, ...box(SQ.concat(sq)), polys: [{ p: sq, c: 0, fill: true }, { p: back, c: 1, w: 3 }] } };
        } }
    ],
    'fm-lintrans': [
      { v: { t: [-180, 180, 5, 60], px: [-3, 3, 0.5, 2], py: [-3, 3, 0.5, 1] },
        lab: { t: R`\theta\ (^\circ)`, px: 'x', py: 'y' },
        sim: R`Turn the point $(x, y)$ about the origin a tiny step at a time (always moving at right angles to the radius) until it has gone through $\theta$. Compare where it ends with the matrix $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$ times $\begin{pmatrix} x \\ y \end{pmatrix}$.`,
        a: 'New $x$, turned step by step', b: R`$x\cos\theta - y\sin\theta$`,
        run: (v) => {
          const th = v.t * Math.PI / 180, path = rk4((t, p) => [-p[1], p[0]], 0, [v.px, v.py], th, 400), e = path[path.length - 1];
          const c = Math.cos(th), s = Math.sin(th), f = [c * v.px - s * v.py, s * v.px + c * v.py], rot = (p) => [c * p[0] - s * p[1], s * p[0] + c * p[1]];
          return { a: e[0], b: f[0], ok: Math.hypot(e[0] - f[0], e[1] - f[1]) < 1e-8,
            note: R`Turned step by step: $(${nf(e[0], 4)}, ${nf(e[1], 4)})$. By the matrix: $(${nf(f[0], 4)}, ${nf(f[1], 4)})$.`,
            fig: { x: [-4.5, 4.5], y: [-4.5, 4.5], eq: true, polys: [{ p: SQ, c: 5 }, { p: SQ.map(rot), c: 1, fill: true }], dots: path.filter((_, i) => i % 8 === 0).map((p) => [p[0], p[1], 3]),
              pts: [{ x: v.px, y: v.py, c: 0 }, { x: e[0], y: e[1], c: 2 }] } };
        }, tol: 1e-8 },
      { v: { a: [-3, 3, 0.5, 2], b: [-3, 3, 0.5, 1], c: [-3, 3, 0.5, 0.5], d: [-3, 3, 0.5, 1.5] },
        sim: R`Transform a lopsided pentagon by $\mathbf M = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$ and measure the area of the image from its corners (the shoelace method). It is $|\det\mathbf M|$ times the pentagon's area.`,
        a: 'Area of the image, measured', b: R`$|ad - bc| \times$ area of object`,
        run: (v) => {
          const M = [[v.a, v.b], [v.c, v.d]], P = [[0, 0], [2, 0], [2.5, 1], [1, 2], [-0.5, 1]], Q = P.map((p) => app(M, p)), A0 = shoelace(P), A1 = shoelace(Q), D = v.a * v.d - v.b * v.c;
          return { a: Math.abs(A1), b: Math.abs(D) * A0,
            note: D < 0 ? R`$\det\mathbf M = ${nf(D)}$ is negative: the image is flipped over, so going round its corners in the same order runs the other way.` : R`$\det\mathbf M = ${nf(D)}$; the pentagon's area is $${nf(A0)}$.`,
            fig: { eq: true, ...box(P.concat(Q)), polys: [{ p: P, c: 0, fill: true }, { p: Q, c: 1, fill: true }], pts: [{ x: P[1][0], y: P[1][1], c: 0, r: 3 }, { x: Q[1][0], y: Q[1][1], c: 1, r: 3 }] } };
        }, tol: 1e-9 },
      { v: { t: [-180, 180, 15, 90], s: [-2, 2, 0.5, 1], px: [-3, 3, 0.5, 1], py: [-3, 3, 0.5, 2] },
        lab: { t: R`\theta\ (^\circ)`, s: R`\text{shear } s`, px: 'x', py: 'y' },
        sim: R`$\mathbf N$ turns the point through $\theta$ and $\mathbf M$ shears it, $(x, y) \to (x + sy, y)$. Do one and then the other, as moves on the point; then multiply the matrices to make $\mathbf{MN}$ and apply that once. Same point: $\mathbf{MN}\mathbf x = \mathbf M(\mathbf N\mathbf x)$, with $\mathbf N$ first.`,
        a: R`$\mathbf M(\mathbf N\mathbf x)$: $x$, two moves`, b: R`$(\mathbf{MN})\mathbf x$: $x$, one matrix`,
        run: (v, S) => {
          const th = v.t * Math.PI / 180, r = Math.hypot(v.px, v.py), ph = Math.atan2(v.py, v.px) + th;
          const n1 = [r * Math.cos(ph), r * Math.sin(ph)], m1 = [n1[0] + v.s * n1[1], n1[1]];
          const N = [[Math.cos(th), -Math.sin(th)], [Math.sin(th), Math.cos(th)]], M = [[1, v.s], [0, 1]], MN = S.mul(M, N), f = app(MN, [v.px, v.py]), w = app(S.mul(N, M), [v.px, v.py]);
          return { a: m1[0], b: f[0], ok: Math.hypot(m1[0] - f[0], m1[1] - f[1]) < 1e-9,
            note: R`Two moves: $(${nf(m1[0])}, ${nf(m1[1])})$; one matrix: $(${nf(f[0])}, ${nf(f[1])})$. In the other order, $\mathbf{NM}\mathbf x = (${nf(w[0])}, ${nf(w[1])})$.`,
            fig: { x: [-8, 8], y: [-4.5, 4.5], eq: true, polys: [{ p: SQ.map((p) => app(MN, p)), c: 1, fill: true }],
              arrows: [{ x1: v.px, y1: v.py, x2: n1[0], y2: n1[1], c: 0, d: true }, { x1: n1[0], y1: n1[1], x2: m1[0], y2: m1[1], c: 2 }],
              pts: [{ x: v.px, y: v.py, c: 4, l: 'x' }, { x: n1[0], y: n1[1], c: 0, l: 'Nx' }, { x: m1[0], y: m1[1], c: 2, l: 'MNx' }] } };
        } }
    ],
    'fm-proof': [
      { v: { s: [1, 4, 1, 1], N: [1, 60, 1, 20] },
        lab: { s: R`\text{statement}`, N: R`\text{check up to } n` },
        sim: R`Pick a statement $P(n)$ and check it for every $n$ from $1$ up to a bound, building each case from the one before. Induction says it holds for all of them: every domino falls.`,
        a: 'Cases checked that hold', b: 'Cases claimed by induction',
        run: (v, S) => {
          const T = [R`1 + 3 + \cdots + (2n - 1) = n^2`, R`\sum_{r = 1}^n r(r + 1) = \tfrac13n(n + 1)(n + 2)`, R`\begin{pmatrix} 1 & 1 \\ 0 & 1 \end{pmatrix}^n = \begin{pmatrix} 1 & n \\ 0 & 1 \end{pmatrix}`, R`5 \text{ divides } 6^n - 1`][v.s - 1];
          const hold = []; let L = 0, Mx = [[1, 0], [0, 1]], P6 = 1n;
          for (let n = 1; n <= v.N; n++) {
            let ok;
            if (v.s === 1) { L += 2 * n - 1; ok = L === n * n; }
            else if (v.s === 2) { L += n * (n + 1); ok = L === n * (n + 1) * (n + 2) / 3; }
            else if (v.s === 3) { Mx = S.mul(Mx, [[1, 1], [0, 1]]); ok = Mx[0][0] === 1 && Mx[0][1] === n && Mx[1][0] === 0 && Mx[1][1] === 1; }
            else { P6 *= 6n; ok = (P6 - 1n) % 5n === 0n; }
            hold.push(ok);
          }
          const cnt = hold.filter(Boolean).length, show = Math.min(v.N, 30);
          return { a: cnt, b: v.N, note: R`$P(n)$: $${T}$. It holds for $n = 1$, and each case follows from the one before.`,
            fig: { axes: false, x: [0, show + 1.5], y: [-0.6, 1.6], segs: hold.slice(0, show).map((h, i) => (h ? { x1: i + 1, y1: 0, x2: i + 1.75, y2: 0.65, c: 3, w: 5 } : { x1: i + 1, y1: 0, x2: i + 1, y2: 1, c: 2, w: 5 })).concat([{ x1: 0.5, y1: 0, x2: show + 1, y2: 0, c: 5, w: 1 }]),
              text: [{ x: 1, y: -0.35, s: 'n = 1' }, { x: show, y: -0.35, s: 'n = ' + show }] } };
        } },
      { v: { q: [1, 6, 1, 3], d: [2, 6, 1, 4], k: [1, 12, 1, 3] },
        lab: { d: R`p - q` },
        sim: R`Take $f(n) = p^n - q^n$, which is always divisible by $p - q$. Work out $f(k + 1) - p\,f(k)$ exactly in whole numbers: it is $(p - q)\,q^k$, a multiple of the divisor. That is the inductive step, so $f(k)$ divisible means $f(k + 1)$ is too.`,
        a: R`$\frac{f(k + 1) - p\,f(k)}{p - q}$, worked out`, b: R`$q^k$, a whole number`,
        run: (v) => {
          const p = v.q + v.d, B = (x) => BigInt(x), f = (n) => B(p) ** B(n) - B(v.q) ** B(n), diff = f(v.k + 1) - B(p) * f(v.k), rem = diff % B(v.d), qk = B(v.q) ** B(v.k);
          let every = true; for (let n = 1; n <= v.k + 1; n++) if (f(n) % B(v.d) !== 0n) every = false;
          const fk = f(v.k), l = [], a = [];
          for (let m = 2; m <= 12; m++) { l.push(m); a.push(Number(fk % B(m))); }
          return { a: Number(diff) / v.d, b: Number(qk), ok: rem === 0n && diff / B(v.d) === qk && every,
            note: R`With $p = ${p}$: $f(${v.k}) = ${fk.toString()}$. The bars are its remainders on dividing by $2, 3, \ldots, 12$: zero at $p - q = ${v.d}$ (and its factors).`,
            fig: { bars: { l, a } } };
        } }
    ],
    'fm-vectors': [
      { v: { p: [-3, 3, 0.5, 2], q: [-3, 3, 0.5, -1], r: [-3, 3, 0.5, 1], s: [0.5, 3, 0.5, 2] },
        lab: { p: 'a_1', q: 'b_1', r: 'b_2', s: 'b_3' },
        sim: R`With $\mathbf a = (a_1, 1, 2)$ and $\mathbf b = (b_1, b_2, b_3)$, measure the angle $\theta$ between them from the chord joining their unit vectors, then work out $|\mathbf a|\,|\mathbf b|\cos\theta$. It equals $a_1b_1 + a_2b_2 + a_3b_3$.`,
        a: R`$|\mathbf a|\,|\mathbf b|\cos\theta$, $\theta$ measured`, b: R`$a_1b_1 + a_2b_2 + a_3b_3$`,
        run: (v, S) => {
          const A = [v.p, 1, 2], B = [v.q, v.r, v.s], th = chordAngle(A, B), ax = ax3();
          return { a: S.len(A) * S.len(B) * Math.cos(th), b: S.dot(A, B), note: R`$\theta = ${nf(th * 180 / Math.PI, 2)}^\circ$${Math.abs(S.dot(A, B)) < 1e-12 ? ': the vectors are perpendicular' : ''}.`,
            fig: fit({ axes: false, eq: true, segs: ax.map((o) => o.seg), text: ax.map((o) => o.text), arrows: [ar3(A, 0), ar3(B, 1)],
              pts: [{ x: pr(A)[0], y: pr(A)[1], c: 0, l: 'a', r: 2 }, { x: pr(B)[0], y: pr(B)[1], c: 1, l: 'b', r: 2 }] }) };
        }, tol: 1e-9 },
      { v: { n1: [-3, 3, 0.5, 1], n2: [-3, 3, 0.5, 2], n3: [0.5, 3, 0.5, 2], a1: [-2, 2, 0.5, 1] },
        lab: { a1: 'a_1' },
        sim: R`The plane through $A = (a_1, 1, -1)$ at right angles to $\mathbf n$ is the set of points as far from $A + \mathbf n$ as from $A - \mathbf n$. Find such points by halving intervals, then work out $\mathbf r \cdot \mathbf n$ for each: always $\mathbf a \cdot \mathbf n$.`,
        a: R`$\mathbf r \cdot \mathbf n$ at a point found`, b: R`$\mathbf a \cdot \mathbf n$`,
        run: (v, S) => {
          const n = [v.n1, v.n2, v.n3], A = [v.a1, 1, -1], Bp = add3(A, n), Bm = sub3(A, n), d = S.dot(A, n);
          const find = (x, y) => [x, y, S.root((z) => S.len(sub3([x, y, z], Bp)) - S.len(sub3([x, y, z], Bm)), -1000, 1000)];
          const P = [[2, 2], [2, -2], [-2, -2], [-2, 2]].map(([x, y]) => find(x, y)), dots = P.map((p) => S.dot(p, n));
          const worst = Math.max(...dots.map((x) => Math.abs(x - d))), ax = ax3();
          return { a: dots[0], b: d, ok: worst < 1e-9 * Math.max(1, Math.abs(d)),
            note: R`At all four corners $\mathbf r \cdot \mathbf n = ${nf(d)}$; in Cartesian form the plane is $${nf(v.n1)}x ${v.n2 < 0 ? '-' : '+'} ${nf(Math.abs(v.n2))}y + ${nf(v.n3)}z = ${nf(d)}$.`,
            fig: fit({ axes: false, eq: true, segs: ax.map((o) => o.seg), text: ax.map((o) => o.text), polys: [{ p: P.map(pr), c: 0, fill: true }], arrows: [ar3(n, 1, A)], pts: [{ x: pr(A)[0], y: pr(A)[1], c: 2, l: 'A' }].concat(P.map((p) => ({ x: pr(p)[0], y: pr(p)[1], c: 3, r: 3 }))) }) };
        } },
      { v: { b1: [-3, 3, 0.5, 2], b2: [-3, 3, 0.5, 1], b3: [0.5, 3, 0.5, 1] },
        lab: { b1: 'b_1', b2: 'b_2', b3: 'b_3' },
        sim: R`The angle between a line and a plane is the smallest angle the line makes with any direction in the plane. Try every direction in the plane with normal $\mathbf n = (1, 2, 2)$, keep the smallest angle with $\mathbf b$, and compare its sine with $\frac{|\mathbf b \cdot \mathbf n|}{|\mathbf b|\,|\mathbf n|}$.`,
        a: R`$\sin\theta$, smallest angle found`, b: R`$\frac{|\mathbf b \cdot \mathbf n|}{|\mathbf b|\,|\mathbf n|}$`,
        run: (v, S) => {
          const n = [1, 2, 2], B = [v.b1, v.b2, v.b3], u = unit(S.cross(n, [0, 0, 1])), w = unit(S.cross(n, u));
          const dir = (ph) => add3(sc3(u, Math.cos(ph)), sc3(w, Math.sin(ph))), ang = (ph) => { const t = chordAngle(B, dir(ph)); return Math.min(t, Math.PI - t); };
          let best = 0, bv = Infinity; const N = 720;
          for (let i = 0; i < N; i++) { const t = ang(i * Math.PI / N); if (t < bv) { bv = t; best = i * Math.PI / N; } }
          let lo = best - Math.PI / N, hi = best + Math.PI / N; const g = (Math.sqrt(5) - 1) / 2;
          for (let i = 0; i < 90; i++) { const m1 = hi - g * (hi - lo), m2 = lo + g * (hi - lo); if (ang(m1) < ang(m2)) hi = m2; else lo = m1; }
          const ph = (lo + hi) / 2, th = ang(ph), d = dir(ph), Bd = S.dot(B, d) >= 0 ? sc3(d, S.len(B) * Math.cos(th)) : sc3(d, -S.len(B) * Math.cos(th)), ax = ax3();
          const patch = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([s, t]) => pr(add3(sc3(u, 2.2 * s), sc3(w, 2.2 * t))));
          return { a: Math.sin(th), b: Math.abs(S.dot(B, n)) / (S.len(B) * S.len(n)),
            note: R`Smallest angle found: $\theta = ${nf(th * 180 / Math.PI, 3)}^\circ$. The gold dashed arrow is the direction in the plane that gives it: the shadow of $\mathbf b$.`,
            fig: fit({ axes: false, eq: true, segs: ax.map((o) => o.seg).concat([{ ...ar3(Bd, 1), d: true }]), text: ax.map((o) => o.text), polys: [{ p: patch, c: 0, fill: true }], arrows: [ar3(B, 2), ar3(unit(n), 3)] }) };
        }, tol: 1e-6 }
    ]
  });
})();
