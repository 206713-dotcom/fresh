/* Elements — Prove it simulations: Further Mathematics · Core Pure 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const nf = (x, d = 3) => { const s = String(+(+x).toFixed(d)); return s === '-0' ? '0' : s; };
  const cz = (z, d = 3) => { const re = +z[0].toFixed(d), im = +z[1].toFixed(d); if (!im) return nf(re, d); const ai = Math.abs(im), t = (ai === 1 ? '' : nf(ai, d)) + 'i'; return re ? `${nf(re, d)} ${im < 0 ? '-' : '+'} ${t}` : (im < 0 ? '-' : '') + t; };
  const cm = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
  const cd = (z, w) => { const q = w[0] * w[0] + w[1] * w[1]; return [(z[0] * w[0] + z[1] * w[1]) / q, (z[1] * w[0] - z[0] * w[1]) / q]; };
  const circ = (r = 1, c = 5) => ({ x: 0, y: 0, r, c, w: 1 });
  /* step-by-step solution of a system that keeps the path (fourth-order Runge–Kutta) */
  const rk4 = (f, t0, y0, t1, n) => { const h = (t1 - t0) / n, out = [y0]; let y = y0, t = t0; const ad = (u, k, s) => u.map((x, i) => x + k[i] * s); for (let i = 0; i < n; i++) { const k1 = f(t, y), k2 = f(t + h / 2, ad(y, k1, h / 2)), k3 = f(t + h / 2, ad(y, k2, h / 2)), k4 = f(t + h, ad(y, k3, h)); y = y.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); t += h; out.push(y); } return out; };
  const step = (f, t, y, h) => { const ad = (u, k, s) => u.map((x, i) => x + k[i] * s), k1 = f(t, y), k2 = f(t + h / 2, ad(y, k1, h / 2)), k3 = f(t + h / 2, ad(y, k2, h / 2)), k4 = f(t + h, ad(y, k3, h)); return y.map((x, j) => x + h / 6 * (k1[j] + 2 * k2[j] + 2 * k3[j] + k4[j])); };
  /* the solution of a y'' + b y' + c y = 0 with y(0) = 1, y'(0) = 0, from the roots of a m^2 + b m + c = 0 */
  const aux = (a, b, c) => {
    const D = b * b - 4 * a * c;
    if (D > 0) { const m1 = (-b + Math.sqrt(D)) / (2 * a), m2 = (-b - Math.sqrt(D)) / (2 * a), A = -m2 / (m1 - m2), B = m1 / (m1 - m2); return { kind: 'real', f: (x) => A * Math.exp(m1 * x) + B * Math.exp(m2 * x), tx: R`m = ${nf(m1)}, ${nf(m2)}`, gen: R`Ae^{${nf(m1)}x} + Be^{${nf(m2)}x}` }; }
    if (D === 0) { const m = -b / (2 * a); return { kind: 'repeated', f: (x) => (1 - m * x) * Math.exp(m * x), tx: R`m = ${nf(m)} \text{ (repeated)}`, gen: R`(A + Bx)e^{${nf(m)}x}` }; }
    const p = -b / (2 * a), q = Math.sqrt(-D) / (2 * a), B = -p / q; return { kind: 'complex', f: (x) => Math.exp(p * x) * (Math.cos(q * x) + B * Math.sin(q * x)), tx: R`m = ${nf(p)} \pm ${nf(q)}i`, gen: R`e^{${nf(p)}x}(A\cos ${nf(q)}x + B\sin ${nf(q)}x)` };
  };
  const shoelace = (P) => P.reduce((s, p, i) => { const q = P[(i + 1) % P.length]; return s + p[0] * q[1] - q[0] * p[1]; }, 0) / 2;
  /* the largest value of g on [a, b]: a scan, then golden-section search */
  const argmax = (g, a, b, n = 2000) => {
    let bi = a, bv = -Infinity; const h = (b - a) / n;
    for (let i = 0; i <= n; i++) { const t = a + i * h, y = g(t); if (y > bv) { bv = y; bi = t; } }
    let lo = Math.max(a, bi - h), hi = Math.min(b, bi + h); const G = (Math.sqrt(5) - 1) / 2;
    for (let i = 0; i < 100; i++) { const m1 = hi - G * (hi - lo), m2 = lo + G * (hi - lo); if (g(m1) > g(m2)) hi = m2; else lo = m1; }
    return (lo + hi) / 2;
  };

  EL.prove.add({
    'fm-complex2': [
      { v: { t: [-6.28, 6.28, 0.01, 1] },
        lab: { t: R`\theta` },
        sim: R`Add up the series $1 + i\theta + \frac{(i\theta)^2}{2!} + \frac{(i\theta)^3}{3!} + \cdots$ term by term, multiplying by $i$ each time, for forty terms. The total lands on the unit circle at $\cos\theta + i\sin\theta$. The gold path is the running total.`,
        a: R`Real part of the series for $e^{i\theta}$`, b: R`$\cos\theta$`,
        run: (v) => {
          let term = [1, 0], s = [1, 0]; const path = [[1, 0]];
          for (let k = 1; k <= 40; k++) { term = cm(term, [0, v.t / k]); s = [s[0] + term[0], s[1] + term[1]]; if (k <= 24) path.push(s.slice()); }
          return { a: s[0], b: Math.cos(v.t), ok: Math.abs(s[0] - Math.cos(v.t)) < 1e-11 && Math.abs(s[1] - Math.sin(v.t)) < 1e-11,
            note: R`The series gives $${cz(s, 5)}$; $\cos\theta + i\sin\theta = ${cz([Math.cos(v.t), Math.sin(v.t)], 5)}$.`,
            fig: { x: [-2.2, 2.2], y: [-1.8, 1.8], eq: true, circles: [circ()], polys: [{ p: path, c: 1, open: true, w: 1.5 }], arrows: [{ x1: 0, y1: 0, x2: s[0], y2: s[1], c: 0 }], pts: [{ x: s[0], y: s[1], c: 2, l: 'e^iθ' }] } };
        } },
      { v: { n: [-6, 12, 1, 5], t: [-3.14, 3.14, 0.01, 0.5] },
        lab: { t: R`\theta` },
        sim: R`Multiply $\cos\theta + i\sin\theta$ by itself $n$ times (for a negative $n$, divide $1$ by it), working out each product as $(a + bi)(c + di)$. The answer is $\cos n\theta + i\sin n\theta$: each multiplication turns by $\theta$.`,
        a: R`Real part, multiplied out $n$ times`, b: R`$\cos n\theta$`,
        run: (v) => {
          const z = [Math.cos(v.t), Math.sin(v.t)]; let p = [1, 0]; const pts = [{ x: 1, y: 0, c: 5, r: 3 }];
          for (let k = 0; k < Math.abs(v.n); k++) { p = v.n > 0 ? cm(p, z) : cd(p, z); pts.push({ x: p[0], y: p[1], c: 0, r: 3 }); }
          pts[pts.length - 1] = { x: p[0], y: p[1], c: 2, l: 'zⁿ' };
          return { a: p[0], b: Math.cos(v.n * v.t), ok: Math.abs(p[0] - Math.cos(v.n * v.t)) < 1e-10 && Math.abs(p[1] - Math.sin(v.n * v.t)) < 1e-10,
            note: R`Multiplied out: $${cz(p, 5)}$; $\cos n\theta + i\sin n\theta = ${cz([Math.cos(v.n * v.t), Math.sin(v.n * v.t)], 5)}$.`,
            fig: { x: [-1.6, 1.6], y: [-1.4, 1.4], eq: true, circles: [circ()], arrows: [{ x1: 0, y1: 0, x2: z[0], y2: z[1], c: 1 }, { x1: 0, y1: 0, x2: p[0], y2: p[1], c: 2 }], pts } };
        } },
      { v: { n: [2, 8, 1, 5], r: [0.5, 8, 0.5, 8], t: [-3.14, 3.14, 0.01, 1] },
        lab: { t: R`\theta` },
        sim: R`Solve $z^n = re^{i\theta}$ numerically, hunting for all $n$ roots at once (the Durand–Kerner method), and compare them with $r^{1/n}e^{i(\theta + 2k\pi)/n}$ for $k = 0, 1, \ldots, n - 1$. They form a regular $n$-gon.`,
        a: 'Numerical roots matching the formula', b: R`$n$ roots from the formula`,
        run: (v) => {
          const n = v.n, w = [v.r * Math.cos(v.t), v.r * Math.sin(v.t)], pw = (z) => { let p = [1, 0]; for (let k = 0; k < n; k++) p = cm(p, z); return p; };
          let zs = []; let g = [1, 0]; for (let k = 0; k < n; k++) { zs.push(g.slice()); g = cm(g, [0.4, 0.9]); }
          for (let it = 0; it < 500; it++) {
            let mv = 0;
            for (let i = 0; i < n; i++) { let den = [1, 0]; for (let j = 0; j < n; j++) if (j !== i) den = cm(den, [zs[i][0] - zs[j][0], zs[i][1] - zs[j][1]]); const p = pw(zs[i]), st = cd([p[0] - w[0], p[1] - w[1]], den); zs[i] = [zs[i][0] - st[0], zs[i][1] - st[1]]; mv = Math.max(mv, Math.hypot(...st)); }
            if (mv < 1e-15) break;
          }
          const F = []; for (let k = 0; k < n; k++) { const a = (v.t + 2 * k * Math.PI) / n, m = Math.pow(v.r, 1 / n); F.push([m * Math.cos(a), m * Math.sin(a)]); }
          const used = new Set(); let match = 0, gap = 0;
          F.forEach((f) => { let bj = -1, bd = Infinity; zs.forEach((z, j) => { if (used.has(j)) return; const d = Math.hypot(z[0] - f[0], z[1] - f[1]); if (d < bd) { bd = d; bj = j; } }); used.add(bj); gap = Math.max(gap, bd); if (bd < 1e-8) match++; });
          const L = Math.max(1.6, Math.pow(v.r, 1 / n) * 1.3);
          return { a: match, b: n, note: R`Largest gap between a numerical root and its formula root: $${gap < 1e-14 ? '0' : gap.toExponential(1).replace(/e(.*)/, R`\times 10^{$1}`)}$. Each root is $\frac{2\pi}{${n}}$ round from the last.`,
            fig: { x: [-L, L], y: [-L, L], eq: true, circles: [circ(Math.pow(v.r, 1 / n), 5)], polys: [{ p: F, c: 1 }], dots: zs.map((z) => [z[0], z[1], 4]),
              pts: F.map((f, k) => ({ x: f[0], y: f[1], c: k ? 0 : 2, l: k ? '' : 'k = 0' })) } };
        } }
    ],
    'fm-maclaurin': [
      { v: { s: [1, 4, 1, 1], x: [-0.9, 1, 0.05, 0.5], N: [1, 12, 1, 3] },
        lab: { s: R`\text{function}`, N: R`\text{up to } x^N` },
        sim: R`Build the Maclaurin polynomial up to $x^N$ from the derivatives at $0$ (for $e^x$ all $1$; for $\sin x$ and $\cos x$ they cycle; for $\ln(1 + x)$ they are $(-1)^{r-1}(r - 1)!$) and compare it with the function's true value. With few terms it is an approximation, always within the Lagrange error bound; add terms and the gap closes.`,
        a: R`True value $f(x)$`, b: R`Series up to $x^N$`,
        run: (v, S) => {
          const x = v.x, N = v.N, fs = [Math.exp, Math.sin, Math.cos, (t) => Math.log(1 + t)], f = fs[v.s - 1];
          const co = (r) => (v.s === 1 ? 1 / S.fact(r) : v.s === 2 ? [0, 1, 0, -1][r % 4] / S.fact(r) : v.s === 3 ? [1, 0, -1, 0][r % 4] / S.fact(r) : r === 0 ? 0 : (r % 2 ? 1 : -1) / r);
          const P = (t) => { let s = 0; for (let r = N; r >= 0; r--) s = s * t + co(r); return s; };
          const ax = Math.abs(x), bound = v.s === 1 ? Math.exp(Math.max(0, x)) * Math.pow(ax, N + 1) / S.fact(N + 1) : v.s < 4 ? Math.pow(ax, N + 1) / S.fact(N + 1) : x >= 0 ? Math.pow(x, N + 1) / (N + 1) : Math.pow(ax / (1 + x), N + 1) / (N + 1);
          const tv = f(x), sv = P(x), err = Math.abs(tv - sv);
          const nm = [R`e^x`, R`\sin x`, R`\cos x`, R`\ln(1 + x)`][v.s - 1];
          return { a: tv, b: sv, ok: err <= bound * (1 + 1e-9) + 1e-13,
            note: R`$f(x) = ${nm}$. The polynomial is out by $${err < 1e-13 ? '0' : err.toPrecision(2).replace(/e(.*)/, R`\times 10^{$1}`)}$; the Lagrange bound allows $${bound.toPrecision(2).replace(/e(.*)/, R`\times 10^{$1}`)}$.`,
            fig: { x: [-1, 1.3], y: [-2.5, 3.2], fns: [{ f, a: v.s === 4 ? -0.99 : null }, { f: P, c: 1, d: true }], pts: [{ x, y: tv, c: 0 }, { x, y: sv, c: 1, r: 3 }] } };
        } },
      { v: { c: [0, 5, 1, 0], n: [1, 40, 1, 10] },
        sim: R`Add $\frac{1}{(r + c)(r + c + 1)}$ from $r = 1$ to $n$ one term at a time. Each term is $f(r) - f(r + 1)$ with $f(r) = \frac{1}{r + c}$, so the sum collapses to $f(1) - f(n + 1)$. Each drop in the picture is one term; together they make the gold drop.`,
        a: 'Added term by term', b: R`$f(1) - f(n + 1)$`,
        run: (v, S) => {
          const f = (r) => 1 / (r + v.c), s = S.sum(1, v.n, (r) => 1 / ((r + v.c) * (r + v.c + 1))), segs = [];
          for (let r = 1; r <= v.n; r++) { segs.push({ x1: r, y1: f(r), x2: r, y2: f(r + 1), c: r % 2 ? 0 : 3, w: 3 }); segs.push({ x1: r, y1: f(r + 1), x2: r + 1, y2: f(r + 1), c: 5, w: 1 }); }
          segs.push({ x1: v.n + 1.8, y1: f(1), x2: v.n + 1.8, y2: f(v.n + 1), c: 1, w: 4 });
          return { a: s, b: f(1) - f(v.n + 1), fig: { x: [0.3, v.n + 2.5], y: [0, f(1) * 1.1], segs, pts: [{ x: 1, y: f(1), c: 2, r: 3 }, { x: v.n + 1, y: f(v.n + 1), c: 2, r: 3 }] } };
        }, tol: 1e-12 }
    ],
    'fm-calc': [
      { v: { p: [1.2, 4, 0.1, 2], a: [0.5, 3, 0.1, 1], t: [2, 50, 1, 10] },
        sim: R`Add up strips under $y = \frac{1}{x^p}$ from $x = a$ out to an enormous $x$ ($ae^{150}$, using strips that widen as $x$ grows). The total is the limit of $\int_a^t \frac{dx}{x^p} = \frac{a^{1 - p} - t^{1 - p}}{p - 1}$ as $t \to \infty$, which is $\frac{a^{1 - p}}{p - 1}$. The slider $t$ shows the area creeping up.`,
        a: R`Strips out to $x = ae^{150}$`, b: R`$\lim_{t\to\infty}$: $\frac{a^{1 - p}}{p - 1}$`,
        run: (v, S) => {
          const f = (x) => Math.pow(x, -v.p), big = S.area((u) => Math.pow(v.a * Math.exp(u), 1 - v.p), 0, 150, 12000), lim = Math.pow(v.a, 1 - v.p) / (v.p - 1);
          const upto = S.area(f, v.a, v.t);
          return { a: big, b: lim, note: R`Up to $t = ${v.t}$ the strips give $${nf(upto, 4)}$, which is $${(100 * upto / lim).toFixed(1)}\%$ of the limit.`,
            fig: { x: [0, Math.max(v.t, 4) + 1], y: [0, Math.min(f(v.a) * 1.3, 4)], fns: [{ f, a: 0.2 }], shade: [{ f, a: v.a, b: v.t }] } };
        }, tol: 1e-7 },
      { v: { a: [-3, 2, 0.1, 0], b: [2.5, 6, 0.1, 4] },
        sim: R`Sample $f(x) = 2 + \sin x + \frac{x^2}{4}$ at 20 000 evenly spaced points between $a$ and $b$ and average the samples. The formula $\frac{1}{b - a}\int_a^b f(x)\,dx$ gives the height of the gold rectangle with the same area.`,
        a: 'Average of 20 000 samples', b: R`$\frac{1}{b - a}\int_a^b f\,dx$`,
        run: (v) => {
          const f = (x) => 2 + Math.sin(x) + x * x / 4, F = (x) => 2 * x - Math.cos(x) + x * x * x / 12, N = 20000; let s = 0;
          for (let i = 0; i < N; i++) s += f(v.a + (i + 0.5) * (v.b - v.a) / N);
          const m = s / N, mf = (F(v.b) - F(v.a)) / (v.b - v.a);
          return { a: m, b: mf, fig: { x: [-3.5, 6.5], y: [0, 13], fns: [{ f }], shade: [{ f, a: v.a, b: v.b }], polys: [{ p: [[v.a, 0], [v.b, 0], [v.b, mf], [v.a, mf]], c: 1 }] } };
        }, tol: 1e-7 },
      { v: { a: [0.5, 4, 0.1, 2], X: [-5, 8, 0.1, 3] },
        sim: R`Add up thin strips under $y = \frac{1}{a^2 + x^2}$ from $0$ to $X$, and compare with $\frac1a\arctan\frac Xa$.`,
        a: 'Area of 2000 strips', b: R`$\frac1a\arctan\frac Xa$`,
        run: (v, S) => {
          const f = (x) => 1 / (v.a * v.a + x * x);
          return { a: S.area(f, 0, v.X), b: Math.atan(v.X / v.a) / v.a, fig: { x: [-5.5, 8.5], fns: [{ f }], shade: [{ f, a: Math.min(0, v.X), b: Math.max(0, v.X), c: v.X < 0 ? 2 : 0 }] } };
        }, tol: 1e-9 }
    ],
    'fm-volumes2': [
      { v: { t1: [0, 2, 0.1, 0.5], t2: [2.5, 6, 0.1, 5] },
        lab: { t1: 't_1', t2: 't_2' },
        sim: R`Turn the curve $x = t + \frac12\sin t$, $y = 1 + \frac t4 + 0.4\sin 2t$ about the $x$-axis. Slice the solid into 4000 thin discs along $x$ (finding $t$ for each slice by Newton's method) and add their volumes. The formula works in $t$ throughout: $\pi\int_{t_1}^{t_2} y^2\frac{dx}{dt}\,dt$.`,
        a: '4000 thin discs along $x$', b: R`$\pi\int_{t_1}^{t_2} y^2\frac{dx}{dt}\,dt$`,
        run: (v, S) => {
          const X = (t) => t + 0.5 * Math.sin(t), Y = (t) => 1 + t / 4 + 0.4 * Math.sin(2 * t), dX = (t) => 1 + 0.5 * Math.cos(t);
          const x1 = X(v.t1), x2 = X(v.t2), N = 4000, h = (x2 - x1) / N; let t = v.t1, vol = 0;
          for (let i = 0; i < N; i++) { const xm = x1 + (i + 0.5) * h; for (let k = 0; k < 6; k++) t -= (X(t) - xm) / dX(t); vol += Math.PI * Y(t) * Y(t) * h; }
          const top = [], bot = [], segs = [];
          for (let i = 0; i <= 80; i++) { const s = v.t1 + (v.t2 - v.t1) * i / 80; top.push([X(s), Y(s)]); bot.push([X(s), -Y(s)]); if (i % 5 === 0) segs.push({ x1: X(s), y1: -Y(s), x2: X(s), y2: Y(s), c: 0, w: 1 }); }
          return { a: vol, b: Math.PI * S.area((s) => Y(s) * Y(s) * dX(s), v.t1, v.t2),
            fig: { x: [-0.5, 6.5], y: [-3.2, 3.2], eq: true, polys: [{ p: top, c: 0, open: true }, { p: bot, c: 0, open: true }], segs } };
        }, tol: 1e-6 },
      { v: { x: [0, 6.28, 0.01, 2] },
        lab: { x: 'X' },
        sim: R`Add up thin strips under $y = \sin^2 x$ from $0$ to $X$ and compare with $\int_0^X \tfrac12(1 - \cos 2x)\,dx = \frac X2 - \frac{\sin 2X}{4}$. The blue curve $\sin^2 x$ and the gold dashed $\tfrac12(1 - \cos 2x)$ lie on top of each other: a cosine wave about $y = \tfrac12$.`,
        a: R`Strips under $\sin^2 x$`, b: R`$\frac X2 - \frac{\sin 2X}{4}$`,
        run: (v, S) => {
          const f = (t) => Math.sin(t) * Math.sin(t), g = (t) => 0.5 * (1 - Math.cos(2 * t));
          return { a: S.area(f, 0, v.x), b: v.x / 2 - Math.sin(2 * v.x) / 4, ok: Math.abs(S.area(f, 0, v.x) - (v.x / 2 - Math.sin(2 * v.x) / 4)) < 1e-9 && Math.abs(f(v.x) - g(v.x)) < 1e-12,
            note: R`At $x = X$: $\sin^2 X = ${nf(f(v.x), 6)}$ and $\tfrac12(1 - \cos 2X) = ${nf(g(v.x), 6)}$.`,
            fig: { x: [-0.2, 6.5], y: [-0.2, 1.3], fns: [{ f }, { f: g, c: 1, d: true }, { f: () => 0.5, c: 5, w: 1 }], shade: [{ f, a: 0, b: v.x }] } };
        } }
    ],
    'fm-polar': [
      { v: { r: [0.5, 5, 0.1, 3], t: [-3.14, 3.14, 0.01, 0.8] },
        lab: { t: R`\theta` },
        sim: R`Start at $(r, 0)$ and turn about the origin a tiny step at a time, always at right angles to the radius, until the angle is $\theta$. Where it stops is $(r\cos\theta, r\sin\theta)$, and $x^2 + y^2$ is still $r^2$.`,
        a: R`$x$ reached, step by step`, b: R`$r\cos\theta$`,
        run: (v) => {
          const path = rk4((t, p) => [-p[1], p[0]], 0, [v.r, 0], v.t, 400), e = path[path.length - 1], X = v.r * Math.cos(v.t), Y = v.r * Math.sin(v.t);
          return { a: e[0], b: X, ok: Math.abs(e[0] - X) < 1e-8 && Math.abs(e[1] - Y) < 1e-8 && Math.abs(e[0] * e[0] + e[1] * e[1] - v.r * v.r) < 1e-8,
            note: R`Reached $(${nf(e[0], 4)}, ${nf(e[1], 4)})$; $(r\cos\theta, r\sin\theta) = (${nf(X, 4)}, ${nf(Y, 4)})$; $x^2 + y^2 = ${nf(e[0] * e[0] + e[1] * e[1], 6)}$.`,
            fig: { x: [-5.5, 5.5], y: [-5.5, 5.5], eq: true, circles: [circ(v.r)], dots: path.filter((_, i) => i % 6 === 0).map((p) => [p[0], p[1], 3]),
              segs: [{ x1: 0, y1: 0, x2: e[0], y2: e[1], c: 4 }, { x1: e[0], y1: 0, x2: e[0], y2: e[1], c: 1, d: true }, { x1: 0, y1: 0, x2: e[0], y2: 0, c: 0, w: 3 }], pts: [{ x: e[0], y: e[1], c: 2, l: 'P' }] } };
        }, tol: 1e-8 },
      { v: { p: [2, 4, 0.1, 3], q: [0, 2, 0.1, 1.5], al: [0, 3, 0.05, 0.5], be: [3.2, 6.28, 0.05, 4] },
        lab: { al: R`\alpha`, be: R`\beta` },
        sim: R`Mark 20 000 points on $r = p + q\cos\theta$ from $\theta = \alpha$ to $\beta$, join them to the origin and measure the area of that polygon from its corners (the shoelace method). The formula $\tfrac12\int_\alpha^\beta r^2\,d\theta$ gives the same area.`,
        a: 'Area of the polygon, measured', b: R`$\tfrac12\int_\alpha^\beta r^2\,d\theta$`,
        run: (v, S) => {
          const r = (t) => v.p + v.q * Math.cos(t), N = 20000, P = [[0, 0]], pic = [[0, 0]], full = [];
          for (let i = 0; i <= N; i++) { const t = v.al + (v.be - v.al) * i / N; P.push([r(t) * Math.cos(t), r(t) * Math.sin(t)]); if (i % 250 === 0) pic.push(P[P.length - 1]); }
          for (let i = 0; i < 120; i++) { const t = 2 * Math.PI * i / 120; full.push([r(t) * Math.cos(t), r(t) * Math.sin(t)]); }
          return { a: shoelace(P), b: 0.5 * S.area((t) => r(t) * r(t), v.al, v.be),
            fig: { x: [-6.5, 6.5], y: [-6, 6], eq: true, polys: [{ p: full, c: 5, w: 1.5 }, { p: pic, c: 0, fill: true }] } };
        }, tol: 1e-7 },
      { v: { p: [1, 3, 0.1, 2], q: [0.2, 2, 0.1, 1] },
        sim: R`On $r = p + q\cos\theta$, scan the curve for its highest point (largest $y = r\sin\theta$). Separately, solve $\frac{dy}{d\theta} = \frac{dr}{d\theta}\sin\theta + r\cos\theta = 0$. Same $\theta$: the tangent there is parallel to the initial line.`,
        a: R`$\theta$ at the highest point (scan)`, b: R`$\theta$ where $\frac{dy}{d\theta} = 0$`,
        run: (v, S) => {
          const r = (t) => v.p + v.q * Math.cos(t), Y = (t) => r(t) * Math.sin(t), dY = (t) => -v.q * Math.sin(t) * Math.sin(t) + r(t) * Math.cos(t);
          const top = argmax(Y, 0, Math.PI); let a = 0.001, n = 0; while (dY(a + 0.01) > 0 && n++ < 400) a += 0.01;
          const root = S.root(dY, a, a + 0.01), ym = Y(root), xm = r(root) * Math.cos(root), full = [];
          for (let i = 0; i <= 160; i++) { const t = 2 * Math.PI * i / 160; full.push([r(t) * Math.cos(t), r(t) * Math.sin(t)]); }
          return { a: top, b: root, note: R`At $\theta = ${nf(root, 4)}$ the height is $y = ${nf(ym, 4)}$, the greatest on the curve.`,
            fig: { x: [-3.5, 5.5], y: [-4, 4], eq: true, polys: [{ p: full, c: 0 }], segs: [{ x1: xm - 2, y1: ym, x2: xm + 2, y2: ym, c: 1, d: true }, { x1: 0, y1: 0, x2: xm, y2: ym, c: 5, w: 1 }], pts: [{ x: xm, y: ym, c: 2 }] } };
        }, tol: 1e-6 }
    ],
    'fm-hyper': [
      { v: { t: [-3, 3, 0.05, 1] },
        sim: R`On the hyperbola $x^2 - y^2 = 1$, move out from $(1, 0)$ until the region swept out from the origin has area $\frac t2$ (measured with strips, with no exponentials anywhere). The point reached is $(\cosh t, \sinh t)$, and its height matches $\frac{e^t - e^{-t}}{2}$.`,
        a: 'Height of the point reached', b: R`$\frac{e^t - e^{-t}}{2}$`,
        run: (v, S) => {
          const swept = (Y) => 0.5 * S.area((s) => 1 / Math.sqrt(1 + s * s), 0, Y, 400);
          const Y = S.root((y) => swept(y) - v.t / 2, -30, 30), X = Math.sqrt(1 + Y * Y), sh = (Math.exp(v.t) - Math.exp(-v.t)) / 2, ch = (Math.exp(v.t) + Math.exp(-v.t)) / 2;
          const L = Math.max(2.5, X + 0.6), br = [], sec = [[0, 0]];
          for (let i = 0; i <= 80; i++) { const s = -L + 2 * L * i / 80; br.push([Math.sqrt(1 + s * s), s]); }
          for (let i = 0; i <= 40; i++) { const s = Y * i / 40; sec.push([Math.sqrt(1 + s * s), s]); }
          return { a: Y, b: sh, ok: Math.abs(Y - sh) < 1e-7 * Math.max(1, sh) && Math.abs(X - ch) < 1e-7 * ch,
            note: R`The point is $(${nf(X, 4)}, ${nf(Y, 4)})$; $\frac{e^t + e^{-t}}{2} = ${nf(ch, 4)}$.`,
            fig: { x: [-0.5, L], y: [-L, L], eq: true, polys: [{ p: br, c: 5, open: true }, { p: sec, c: 0, fill: true }],
              segs: [{ x1: X, y1: 0, x2: X, y2: Y, c: 1, d: true }, { x1: 0, y1: Y, x2: X, y2: Y, c: 1, d: true }], pts: [{ x: X, y: Y, c: 2, l: '(cosh t, sinh t)' }] } };
        }, tol: 1e-7 },
      { v: { x: [-10, 10, 0.1, 2] },
        sim: R`Solve $\sinh y = x$ by halving an interval again and again (with $\sinh y = \frac{e^y - e^{-y}}{2}$), and compare the answer with $\ln\left(x + \sqrt{x^2 + 1}\right)$.`,
        a: R`$y$ with $\sinh y = x$, by halving`, b: R`$\ln\left(x + \sqrt{x^2 + 1}\right)$`,
        run: (v, S) => {
          const sh = (y) => (Math.exp(y) - Math.exp(-y)) / 2, y = S.root((t) => sh(t) - v.x, -20, 20);
          return { a: y, b: Math.log(v.x + Math.sqrt(v.x * v.x + 1)),
            fig: { x: [-3.5, 3.5], y: [-11, 11], fns: [{ f: sh }], segs: [{ x1: -3.5, y1: v.x, x2: y, y2: v.x, c: 1, d: true }, { x1: y, y1: 0, x2: y, y2: v.x, c: 1, d: true }], pts: [{ x: y, y: v.x, c: 2 }, { x: y, y: 0, c: 1, l: 'arsinh x' }] } };
        }, tol: 1e-9 },
      { v: { x: [-4, 4, 0.05, 1.2] },
        sim: R`Work out $\cosh x = 1 + \frac{x^2}{2!} + \frac{x^4}{4!} + \cdots$ and $\sinh x = x + \frac{x^3}{3!} + \cdots$ term by term (forty terms each), then $\cosh^2 x - \sinh^2 x$. It is always $1$: the point $(\cosh x, \sinh x)$ is on the hyperbola $X^2 - Y^2 = 1$.`,
        a: R`$\cosh^2 x - \sinh^2 x$ from the series`, b: 'The identity: $1$',
        run: (v) => {
          let term = 1, C = 0, Sh = 0;
          for (let k = 0; k < 80; k++) { if (k % 2) Sh += term; else C += term; term *= v.x / (k + 1); }
          const L = Math.max(3, C + 1), br = [];
          for (let i = 0; i <= 80; i++) { const s = -L + 2 * L * i / 80; br.push([Math.sqrt(1 + s * s), s]); }
          return { a: C * C - Sh * Sh, b: 1, note: R`$\cosh x = ${nf(C, 5)}$, $\sinh x = ${nf(Sh, 5)}$.`,
            fig: { x: [-0.5, L], y: [-L, L], eq: true, polys: [{ p: br, c: 0, open: true }], segs: [{ x1: 0, y1: 0, x2: C, y2: Sh, c: 5, w: 1 }], pts: [{ x: C, y: Sh, c: 2, l: '(cosh x, sinh x)' }] } };
        }, tol: 1e-9 }
    ],
    'fm-de': [
      { v: { k: [0.2, 2, 0.1, 1], y0: [-2, 2, 0.1, 1], X: [0.2, 3, 0.1, 2] },
        lab: { y0: 'y(0)' },
        sim: R`Solve $\frac{dy}{dx} + kx\,y = \cos x$ numerically in 400 small steps. The integrating factor is $I = e^{kx^2/2}$, so $yI = y(0) + \int_0^x I\cos x\,dx$; work that integral out with strips and divide by $I$. The two answers agree.`,
        a: R`$y(X)$, step by step`, b: R`$\frac{1}{I}\left(y(0) + \int_0^X I\cos x\,dx\right)$`,
        run: (v, S) => {
          const I = (x) => Math.exp(v.k * x * x / 2), g = (x) => Math.cos(x) * I(x), num = S.ode((x, y) => Math.cos(x) - v.k * x * y, 0, v.y0, v.X, 400);
          const form = (v.y0 + S.area(g, 0, v.X)) / I(v.X);
          const curve = []; let acc = 0; for (let i = 0; i <= 60; i++) { const x = 3 * i / 60; if (i) acc += S.area(g, 3 * (i - 1) / 60, x, 20); curve.push([x, (v.y0 + acc) / I(x)]); }
          const path = rk4((x, y) => [Math.cos(x) - v.k * x * y[0]], 0, [v.y0], v.X, 40);
          return { a: num, b: form, fig: { x: [-0.1, 3.2], polys: [{ p: curve, c: 1, open: true }], dots: path.map((y, i) => [v.X * i / 40, y[0], 0]), pts: [{ x: v.X, y: num, c: 2 }] } };
        }, tol: 1e-7 },
      { v: { a: [0.5, 3, 0.5, 1], b: [-1, 4, 0.5, 3], c: [-3, 5, 0.5, 2], X: [0.5, 3, 0.1, 2] },
        sim: R`Solve $ay'' + by' + cy = 0$ with $y(0) = 1$, $y'(0) = 0$ numerically, in 600 small steps. Then use the roots of the auxiliary equation $am^2 + bm + c = 0$ to write the general solution and fit it to the same start. They agree, whether the roots are real, repeated or complex.`,
        a: R`$y(X)$, step by step`, b: R`$y(X)$ from the auxiliary equation`,
        run: (v, S) => {
          const sol = aux(v.a, v.b, v.c), num = S.ode((x, y) => [y[1], -(v.b * y[1] + v.c * y[0]) / v.a], 0, [1, 0], v.X, 600)[0];
          const path = rk4((x, y) => [y[1], -(v.b * y[1] + v.c * y[0]) / v.a], 0, [1, 0], v.X, 40);
          return { a: num, b: sol.f(v.X), note: R`Roots: $${sol.tx}$, so $y = ${sol.gen}$.`,
            fig: { x: [-0.1, v.X + 0.2], fns: [{ f: sol.f, c: 1, a: 0, b: v.X }], dots: path.map((y, i) => [v.X * i / 40, y[0], 0]), pts: [{ x: v.X, y: num, c: 2 }] } };
        }, tol: 1e-6 }
    ],
    'fm-demodel': [
      { v: { w: [0.5, 4, 0.1, 2], A: [0.5, 2, 0.1, 1], B: [-2, 2, 0.1, 0.5] },
        lab: { w: R`\omega` },
        sim: R`Let $\ddot x = -\omega^2x$ run numerically from $x = A$, $\dot x = B\omega$, in steps of $0.002$, and time the gap between two upward crossings of $x = 0$. It is $\frac{2\pi}{\omega}$, and the motion follows $A\cos\omega t + B\sin\omega t$.`,
        a: 'Period timed from the motion', b: R`$\frac{2\pi}{\omega}$`,
        run: (v) => {
          const f = (t, y) => [y[1], -v.w * v.w * y[0]], h = 0.002, X = (t) => v.A * Math.cos(v.w * t) + v.B * Math.sin(v.w * t);
          let y = [v.A, v.B * v.w], i = 0, at5 = null; const ups = [], dots = [];
          while (ups.length < 2 && i < 40000) {
            const t = i * h, y2 = step(f, t, y, h);
            if (y[0] < 0 && y2[0] >= 0) { let tau = -y[0] / y[1]; for (let k = 0; k < 4; k++) { const z = step(f, t, y, tau); tau -= z[0] / z[1]; } ups.push(t + tau); }
            if (i % 40 === 0) dots.push([t, y[0], 0]);
            y = y2; i++; if (i === 2500) at5 = y[0];
          }
          const T = ups[1] - ups[0], tEnd = i * h;
          if (at5 === null) { while (i < 2500) { y = step(f, i * h, y, h); i++; } at5 = y[0]; }
          return { a: T, b: 2 * Math.PI / v.w, ok: Math.abs(T - 2 * Math.PI / v.w) < 1e-7 && Math.abs(at5 - X(5)) < 1e-7 * Math.max(1, Math.abs(v.A) + Math.abs(v.B)),
            note: R`At $t = 5$ the motion is at $x = ${nf(at5, 5)}$; $A\cos 5\omega + B\sin 5\omega = ${nf(X(5), 5)}$.`,
            fig: { x: [0, tEnd + 0.3], fns: [{ f: X, c: 1, a: 0 }], dots, segs: [{ x1: ups[0], y1: 0, x2: ups[1], y2: 0, c: 2, w: 4 }], pts: [{ x: ups[0], y: 0, c: 2, r: 3 }, { x: ups[1], y: 0, c: 2, r: 3 }] } };
        } },
      { v: { k: [0, 6, 0.25, 1], w: [0.5, 3, 0.25, 2] },
        lab: { w: R`\omega` },
        sim: R`Release $\ddot x + k\dot x + \omega^2x = 0$ from $x = 1$ at rest, solve it numerically for 20 seconds and count how often it crosses $x = 0$. If $k^2 < 4\omega^2$ (light damping) it oscillates, and the solution predicts the count; if $k^2 \ge 4\omega^2$ (critical or heavy) it never crosses.`,
        a: 'Crossings counted in 20 s', b: 'Crossings the theory predicts',
        run: (v) => {
          const f = (t, y) => [y[1], -v.k * y[1] - v.w * v.w * y[0]], h = 0.005, n = 4000; let y = [1, 0], cross = 0; const path = [[0, 1]];
          for (let i = 0; i < n; i++) { const y2 = step(f, i * h, y, h); if ((y[0] > 0 && y2[0] <= 0) || (y[0] < 0 && y2[0] >= 0)) cross++; y = y2; if (i % 20 === 19) path.push([(i + 1) * h, y[0]]); }
          const D = v.k * v.k - 4 * v.w * v.w; let pred = 0, kind, env = [];
          if (D < 0) { const be = Math.sqrt(v.w * v.w - v.k * v.k / 4), ph = Math.atan(v.k / (2 * be)), Rr = 1 / Math.cos(ph); while ((Math.PI / 2 + ph + pred * Math.PI) / be < 20) pred++; kind = 'light'; env = [{ f: (t) => Rr * Math.exp(-v.k * t / 2), c: 1, d: true, w: 1 }, { f: (t) => -Rr * Math.exp(-v.k * t / 2), c: 1, d: true, w: 1 }]; }
          else kind = D === 0 ? 'critical' : 'heavy';
          return { a: cross, b: pred, note: R`$k^2 = ${nf(v.k * v.k)}$ and $4\omega^2 = ${nf(4 * v.w * v.w)}$: ${kind} damping.`,
            fig: { x: [-0.3, 20.3], y: [-1.3, 1.3], fns: env, polys: [{ p: path, c: 0, open: true }] } };
        } }
    ]
  });
})();
