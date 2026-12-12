/* Elements — Prove it simulations: Further Mathematics · Further Statistics 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* ---------- helpers ---------- */
  const LC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const lgam = (z) => { if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z); z -= 1; let x = LC[0]; for (let i = 1; i < 9; i++) x += LC[i] / (z + i); const t = z + 7.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x); };
  /* a value where an increasing function g reaches y, by halving [lo, hi] */
  const solve = (g, y, lo, hi, it = 60) => { for (let i = 0; i < it; i++) { const m = (lo + hi) / 2; if (g(m) < y) lo = m; else hi = m; } return (lo + hi) / 2; };
  /* densities, their areas found numerically, and the critical values that cut off a tail */
  const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  const zq = (S, p) => solve((z) => 0.5 + S.area(phi, 0, z, 200), p, 0, 8);
  const tpdf = (nu, t) => Math.exp(lgam((nu + 1) / 2) - lgam(nu / 2) - 0.5 * Math.log(nu * Math.PI) - (nu + 1) / 2 * Math.log(1 + t * t / nu));
  const tq = (S, nu, p) => solve((c) => 0.5 + S.area((t) => tpdf(nu, t), 0, c, 400), p, 0, 60);
  const chiPdf = (nu, x) => (x <= 0 ? 0 : Math.exp((nu / 2 - 1) * Math.log(x) - x / 2 - (nu / 2) * Math.LN2 - lgam(nu / 2)));
  const chiCdf = (nu, x) => { if (x <= 0) return 0; const a = nu / 2, y = x / 2; let t = 1 / a, s = t; for (let k = 1; k < 2000; k++) { t *= y / (a + k); s += t; if (t < s * 1e-15) break; } return Math.min(1, s * Math.exp(-y + a * Math.log(y) - lgam(a))); };
  const fPdf = (d1, d2, x) => (x <= 0 ? 0 : Math.exp((d1 / 2) * Math.log(d1 / d2) + (d1 / 2 - 1) * Math.log(x) - (d1 + d2) / 2 * Math.log(1 + d1 * x / d2) - lgam(d1 / 2) - lgam(d2 / 2) + lgam((d1 + d2) / 2)));
  /* the upper α point of F(d1, d2): the area under its density (as a beta density in u = d1x/(d1x + d2)) from 0 reaches 1 − α */
  const fCrit = (S, d1, d2, al) => {
    const a = d1 / 2, b = d2 / 2, lb = lgam(a) + lgam(b) - lgam(a + b), bd = (u) => (u <= 0 || u >= 1 ? (u <= 0 ? (a === 1 ? Math.exp(-lb) : 0) : (b === 1 ? Math.exp(-lb) : 0)) : Math.exp((a - 1) * Math.log(u) + (b - 1) * Math.log(1 - u) - lb));
    const z = solve((z) => S.area(bd, 0, z, 600), 1 - al, 0, 1, 50);
    return d2 * z / (d1 * (1 - z));
  };
  /* least squares by search: for each gradient the best intercept is found by ternary search, then the best gradient */
  const tern = (f, lo, hi, it = 90) => { for (let i = 0; i < it; i++) { const m1 = lo + (hi - lo) / 3, m2 = hi - (hi - lo) / 3; if (f(m1) < f(m2)) hi = m2; else lo = m1; } return (lo + hi) / 2; };
  const search = (xs, ys) => {
    const rss = (a, b) => { let s = 0; for (let i = 0; i < xs.length; i++) { const e = ys[i] - a - b * xs[i]; s += e * e; } return s; };
    const bestA = (b) => tern((a) => rss(a, b), -200, 200);
    const b = tern((b) => rss(bestA(b), b), -50, 50), a = bestA(b);
    return { a, b, rss: rss(a, b) };
  };
  const summ = (xs, ys) => {
    const n = xs.length, sx = xs.reduce((s, x) => s + x, 0), sy = ys.reduce((s, y) => s + y, 0);
    let sxy = 0, sxx = 0, syy = 0; for (let i = 0; i < n; i++) { sxy += xs[i] * ys[i]; sxx += xs[i] * xs[i]; syy += ys[i] * ys[i]; }
    return { n, sx, sy, mx: sx / n, my: sy / n, Sxy: sxy - sx * sy / n, Sxx: sxx - sx * sx / n, Syy: syy - sy * sy / n };
  };
  const data = (S, n, beta, s) => { const xs = [], ys = []; for (let i = 0; i < n; i++) { const x = Math.round(100 * S.rand()) / 10; xs.push(x); ys.push(2 + beta * x + s * S.normal()); } return { xs, ys }; };
  const sample = (S, n, mu, s) => { const r = []; for (let i = 0; i < n; i++) r.push(mu + s * S.normal()); return r; };
  const svar = (xs) => { const m = xs.reduce((s, x) => s + x, 0) / xs.length; return xs.reduce((s, x) => s + (x - m) * (x - m), 0) / (xs.length - 1); };
  const hist = (xs, lo, hi, nb, c = 0) => {
    const w = (hi - lo) / nb, h = new Array(nb).fill(0);
    xs.forEach((x) => { const i = Math.floor((x - lo) / w); if (i >= 0 && i < nb) h[i]++; });
    return h.map((v, i) => { const y = v / (xs.length * w); return { p: [[lo + i * w, 0], [lo + (i + 1) * w, 0], [lo + (i + 1) * w, y], [lo + i * w, y]], c, fill: true, w: 1 }; });
  };
  /* intervals as upright segments: green when they catch the true mean, pink when they miss */
  const ivFig = (iv, mu) => ({ x: [0, iv.length + 1], y: (() => { const lo = Math.min(...iv.map((r) => r[0])), hi = Math.max(...iv.map((r) => r[1])), m = (hi - lo) * 0.1; return [lo - m, hi + m]; })(), segs: iv.map(([lo, hi], i) => ({ x1: i + 1, y1: lo, x2: i + 1, y2: hi, c: lo <= mu && mu <= hi ? 3 : 2, w: 2 })).concat([{ x1: 0, y1: mu, x2: iv.length + 1, y2: mu, c: 1 }]) });
  const fx = (x, d = 4) => String(+(+x).toFixed(d));
  const pc = (x) => (100 * x).toFixed(1) + '%';
  const nd = (m, s) => (x) => Math.exp(-0.5 * Math.pow((x - m) / s, 2)) / (s * Math.sqrt(2 * Math.PI));

  EL.prove.add({
    'fs2-regress': [
      { v: { beta: [-2, 2, 0.1, 0.8], s: [0.2, 3, 0.1, 1], n: [5, 30, 1, 10] },
        lab: { beta: R`\text{true gradient}`, s: R`\text{scatter}` },
        sim: R`Make $n$ random points scattered about a line. Search, by repeatedly narrowing down, for the gradient and intercept that make $\sum(y - a - bx)^2$ as small as possible. The formulae give the answer at once: $b = \frac{S_{xy}}{S_{xx}}$, $a = \bar y - b\bar x$.`,
        a: 'Best line found by searching', b: R`$\frac{S_{xy}}{S_{xx}}$ and $\bar y - b\bar x$`,
        run: (v, S) => {
          const { xs, ys } = data(S, v.n, v.beta, v.s), q = summ(xs, ys), F = search(xs, ys), b = q.Sxy / q.Sxx, a = q.my - b * q.mx;
          return { a: R`$b = ${fx(F.b)}$, $a = ${fx(F.a)}$`, b: R`$b = ${fx(b)}$, $a = ${fx(a)}$`,
            ok: Math.abs(F.b - b) < 1e-5 * Math.max(1, Math.abs(b)) && Math.abs(F.a - a) < 1e-4 * Math.max(1, Math.abs(a)),
            note: R`No other line has a smaller sum of squared vertical gaps: the search tried thousands and ended where the formulae point.`,
            fig: { x: [-0.5, 10.5], pts: xs.map((x, i) => ({ x, y: ys[i], r: 3 })), fns: [{ f: (x) => a + b * x, c: 1 }] } };
        } },
      { v: { beta: [-2, 2, 0.1, 0.8], s: [0.2, 3, 0.1, 1.5], n: [4, 20, 1, 8] },
        lab: { beta: R`\text{true gradient}`, s: R`\text{scatter}` },
        sim: R`From the point $(\bar x, \bar y)$ draw a rectangle to every data point and add up their signed areas, $\sum(x - \bar x)(y - \bar y)$: green ones count as positive, pink as negative. The formula gets the same total from the sums alone: $\sum xy - \frac{\sum x\sum y}{n}$.`,
        a: R`$\sum(x - \bar x)(y - \bar y)$`, b: R`$\sum xy - \frac{\sum x \sum y}{n}$`,
        run: (v, S) => {
          const { xs, ys } = data(S, v.n, v.beta, v.s), q = summ(xs, ys);
          const A = xs.reduce((s, x, i) => s + (x - q.mx) * (ys[i] - q.my), 0);
          return { a: A, b: q.Sxy,
            note: R`Here $\sum xy = ${fx(q.Sxy + q.sx * q.sy / q.n, 2)}$, $\sum x = ${fx(q.sx, 2)}$, $\sum y = ${fx(q.sy, 2)}$. A rising pattern has mostly green rectangles, so $S_{xy} > 0$.`,
            fig: { x: [-0.5, 10.5], polys: xs.map((x, i) => ({ p: [[q.mx, q.my], [x, q.my], [x, ys[i]], [q.mx, ys[i]]], c: (x - q.mx) * (ys[i] - q.my) >= 0 ? 3 : 2, fill: true, w: 1 })),
              segs: [{ x1: q.mx, y1: Math.min(...ys) - 1, x2: q.mx, y2: Math.max(...ys) + 1, c: 5, d: true }, { x1: -0.5, y1: q.my, x2: 10.5, y2: q.my, c: 5, d: true }],
              pts: xs.map((x, i) => ({ x, y: ys[i], r: 3, c: 4 })).concat([{ x: q.mx, y: q.my, c: 1 }]) } };
        }, tol: 1e-9 },
      { v: { beta: [-2, 2, 0.1, 0.8], s: [0.2, 3, 0.1, 1], n: [5, 30, 1, 12] },
        lab: { beta: R`\text{true gradient}`, s: R`\text{scatter}` },
        sim: R`Search over all lines for the smallest possible sum of squared residuals $\sum(y - a - bx)^2$ (the pink gaps). The formula says that minimum is $S_{yy} - \frac{S_{xy}^2}{S_{xx}}$: the variation in $y$ less the part the line explains.`,
        a: 'Smallest RSS found by searching', b: R`$S_{yy} - \frac{S_{xy}^2}{S_{xx}}$`,
        run: (v, S) => {
          const { xs, ys } = data(S, v.n, v.beta, v.s), q = summ(xs, ys), F = search(xs, ys);
          return { a: F.rss, b: q.Syy - q.Sxy * q.Sxy / q.Sxx,
            note: R`$S_{yy} = ${fx(q.Syy, 3)}$ of variation in $y$; the line explains $${fx(q.Sxy * q.Sxy / q.Sxx, 3)}$ of it. More scatter, bigger RSS.`,
            fig: { x: [-0.5, 10.5], segs: xs.map((x, i) => ({ x1: x, y1: ys[i], x2: x, y2: F.a + F.b * x, c: 2 })), pts: xs.map((x, i) => ({ x, y: ys[i], r: 3 })), fns: [{ f: (x) => F.a + F.b * x, c: 1 }] } };
        }, tol: 1e-6 }
    ],

    'fs2-corr': [
      { v: { rho: [-0.95, 0.95, 0.05, 0.6], n: [5, 40, 1, 15] },
        lab: { rho: R`\text{true correlation}` },
        sim: R`Make $n$ random points with a chosen correlation. Turn each coordinate into a $z$-score (subtract the mean, divide by the standard deviation), so the units vanish, and search for the least-squares line through them. Its gradient is the PMCC, $r = \frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$.`,
        a: 'Gradient of best line, $z$-scores', b: R`$\frac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$`,
        run: (v, S) => {
          const xs = [], ys = [];
          for (let i = 0; i < v.n; i++) { const x = S.normal(); xs.push(x); ys.push(v.rho * x + Math.sqrt(1 - v.rho * v.rho) * S.normal()); }
          const q = summ(xs, ys), sx = Math.sqrt(q.Sxx / v.n), sy = Math.sqrt(q.Syy / v.n), zx = xs.map((x) => (x - q.mx) / sx), zy = ys.map((y) => (y - q.my) / sy), F = search(zx, zy);
          return { a: F.b, b: q.Sxy / Math.sqrt(q.Sxx * q.Syy),
            note: R`The data were made with a true correlation of $${v.rho}$; this sample's $r$ differs from it by chance, more so for small $n$. Once the units are gone the gradient can never pass $\pm 1$.`,
            fig: { x: [-3.2, 3.2], y: [-3.2, 3.2], eq: true, pts: zx.map((x, i) => ({ x, y: zy[i], r: 3 })), fns: [{ f: (x) => x, c: 5, d: true }, { f: (x) => -x, c: 5, d: true }, { f: (x) => F.b * x, c: 1 }] } };
        }, tol: 1e-5 },
      { v: { n: [4, 30, 1, 10], k: [0.25, 3, 0.25, 1.5], s: [0, 2, 0.1, 0.5] },
        lab: { k: R`\text{curvature}`, s: R`\text{scatter}` },
        sim: R`Make $n$ points on a rising curve $y = e^{kx}$, with some scatter. Rank the $x$ values and the $y$ values, and work out the PMCC of the ranks from its definition. The formula $1 - \frac{6\sum d^2}{n(n^2 - 1)}$ only needs the rank differences $d$ (the pink gaps).`,
        a: 'PMCC of the ranks', b: R`$1 - \frac{6\sum d^2}{n(n^2 - 1)}$`,
        run: (v, S) => {
          const xs = [], ys = [];
          for (let i = 0; i < v.n; i++) { const x = 3 * S.rand(); xs.push(x); ys.push(Math.exp(v.k * x + v.s * S.normal())); }
          const rank = (a) => { const o = a.map((x, i) => i).sort((i, j) => a[i] - a[j]), r = []; o.forEach((i, j) => { r[i] = j + 1; }); return r; };
          const rx = rank(xs), ry = rank(ys), m = (v.n + 1) / 2;
          let sxy = 0, sxx = 0, syy = 0, d2 = 0;
          for (let i = 0; i < v.n; i++) { sxy += (rx[i] - m) * (ry[i] - m); sxx += (rx[i] - m) * (rx[i] - m); syy += (ry[i] - m) * (ry[i] - m); d2 += (rx[i] - ry[i]) * (rx[i] - ry[i]); }
          return { a: sxy / Math.sqrt(sxx * syy), b: 1 - 6 * d2 / (v.n * (v.n * v.n - 1)),
            note: R`$\sum d^2 = ${d2}$. With no scatter every point keeps its place in both orders, so $r_s = 1$ even though the curve is not a straight line.`,
            fig: { x: [0, v.n + 1], y: [0, v.n + 1], eq: true, fns: [{ f: (x) => x, c: 5, d: true }], segs: rx.map((x, i) => ({ x1: x, y1: x, x2: x, y2: ry[i], c: 2 })), pts: rx.map((x, i) => ({ x, y: ry[i], r: 3 })) } };
        }, tol: 1e-9 }
    ],

    'fs2-cont': [
      { v: { a: [0, 4, 0.1, 1], b: [0, 4, 0.1, 3] },
        sim: R`$X$ has density $f(x) = \frac{3}{32}x(4 - x)$ on $[0, 4]$. Throw darts at random into the box round the curve and keep the $x$ of those that land under it: 20,000 values of $X$. The share between $a$ and $b$ should be the area $\int_a^b f(x)\,dx$.`,
        a: R`Share of 20,000 values in $(a, b)$`, b: R`$\int_a^b f(x)\,dx$`,
        run: (v, S) => {
          const f = (x) => 3 / 32 * x * (4 - x), lo = Math.min(v.a, v.b), hi = Math.max(v.a, v.b), N = 20000, dots = [];
          let got = 0, inn = 0;
          while (got < N) { const x = 4 * S.rand(), y = 0.375 * S.rand(), keep = y < f(x), k = keep && x > lo && x < hi; if (dots.length < 900) dots.push([x, y, k ? 1 : keep ? 0 : 5]); if (keep) { got++; if (k) inn++; } }
          return { a: inn / N, b: S.area(f, lo, hi),
            note: R`A dart under the curve at $x$ is more likely where the curve is high, so the kept values have density $f$. The gap is chance.`,
            fig: { x: [-0.2, 4.2], y: [-0.03, 0.42], fns: [{ f, c: 1, a: 0, b: 4 }], shade: [{ f, a: lo, b: hi, c: 1 }], dots } };
        }, tol: 0.012, mc: true },
      { v: { w: [1, 4, 0.5, 2], m: [0.05, 0.95, 0.05, 0.3] },
        lab: { w: R`\text{width}`, m: R`\text{peak position}` },
        sim: R`$X$ has a triangular density on $[0, w]$, peaking part of the way along. Draw 20,000 values (darts under the triangle) and find their mean and variance. The formulae integrate instead: $\int x f(x)\,dx$ and $\int x^2 f(x)\,dx - \mu^2$.`,
        a: '20,000 values: mean, variance', b: 'The integrals',
        run: (v, S) => {
          const c = v.m * v.w, h = 2 / v.w, f = (x) => (x < c ? h * x / c : h * (v.w - x) / (v.w - c)), N = 20000, xs = [];
          while (xs.length < N) { const x = v.w * S.rand(); if (h * S.rand() < f(x)) xs.push(x); }
          const ma = S.mean(xs), va = S.vari(xs), I = (g) => S.area(g, 0, c, 400) + S.area(g, c, v.w, 400), mb = I((x) => x * f(x)), vb = I((x) => x * x * f(x)) - mb * mb;
          return { a: R`$${fx(ma, 3)}$, $${fx(va, 3)}$`, b: R`$${fx(mb, 3)}$, $${fx(vb, 3)}$`,
            ok: Math.abs(ma - mb) <= 0.03 * Math.max(1, mb) && Math.abs(va - vb) <= 0.035 * Math.max(1, vb),
            note: R`The gold line marks the mean $${fx(mb, 3)}$: the balance point of the triangle. The gaps are chance.`,
            fig: { x: [-0.1, v.w + 0.1], polys: hist(xs, 0, v.w, 30), fns: [{ f, c: 1, a: 0, b: v.w }], segs: [{ x1: mb, y1: 0, x2: mb, y2: h * 1.1, c: 1, d: true }] } };
        }, mc: true },
      { v: { k: [0, 5, 0.5, 2] },
        sim: R`$X$ has density $f(x) = (k + 1)(k + 2)\,x^k(1 - x)$ on $[0, 1]$. Draw 10,001 values (darts under the curve), sort them and take the middle one. The formula finds the $m$ where the area to its left reaches one half: $F(m) = 0.5$.`,
        a: 'Middle of 10,001 values', b: R`Solving $\int_0^m f(x)\,dx = 0.5$`,
        run: (v, S) => {
          const C = (v.k + 1) * (v.k + 2), f = (x) => C * Math.pow(x, v.k) * (1 - x), top = f(v.k / (v.k + 1)) * 1.001, N = 10001, xs = new Float64Array(N);
          let i = 0;
          while (i < N) { const x = S.rand(); if (top * S.rand() < f(x)) xs[i++] = x; }
          xs.sort();
          const A = xs[(N - 1) / 2], B = solve((m) => S.area(f, 0, m, 400), 0.5, 0, 1, 50);
          return { a: A, b: B,
            note: R`Half the area lies left of $m = ${fx(B, 4)}$. The mean, $\frac{k + 1}{k + 3} = ${fx((v.k + 1) / (v.k + 3), 4)}$, is not the same: the long tail pulls it away. The gap is chance.`,
            fig: { x: [-0.05, 1.05], fns: [{ f, c: 1, a: 0, b: 1 }], shade: [{ f, a: 0, b: B, c: 1 }], segs: [{ x1: A, y1: 0, x2: A, y2: top, c: 0 }, { x1: B, y1: 0, x2: B, y2: top, c: 1, d: true }] } };
        }, tol: 0.012, mc: true }
    ],

    'fs2-combo': [
      { v: { a: [0.5, 3, 0.5, 2], b: [-3, 3, 0.5, -1], sx: [0.5, 3, 0.5, 1], sy: [0.5, 3, 0.5, 2] },
        lab: { sx: R`\text{SD of } X`, sy: R`\text{SD of } Y` },
        sim: R`Draw independent $X$ and $Y$ (normal, with the standard deviations on the sliders) 10,000 times and find the variance of the values of $aX + bY$. The formula says $a^2\,\text{Var}(X) + b^2\,\text{Var}(Y)$, whatever the sign of $b$.`,
        a: R`Variance of 10,000 values`, b: R`$a^2\text{Var}(X) + b^2\text{Var}(Y)$`,
        run: (v, S) => {
          const N = 10000, ws = [];
          for (let i = 0; i < N; i++) ws.push(v.a * (10 + v.sx * S.normal()) + v.b * (5 + v.sy * S.normal()));
          const B = v.a * v.a * v.sx * v.sx + v.b * v.b * v.sy * v.sy, mu = 10 * v.a + 5 * v.b, sd = Math.sqrt(B);
          return { a: S.vari(ws), b: B,
            note: R`Turn $b$ negative: subtracting $Y$ spreads the results just as much as adding it. Variances never cancel. The gap is chance.`,
            fig: { x: [mu - 4 * sd, mu + 4 * sd], polys: hist(ws, mu - 4 * sd, mu + 4 * sd, 36), fns: [{ f: nd(mu, sd), c: 1 }] } };
        }, tol: 0.06, mc: true },
      { v: { n: [2, 6, 1, 3], s: [0.5, 3, 0.5, 1] },
        lab: { s: R`\sigma` },
        sim: R`Draw $n$ separate values of $X$ (standard deviation $\sigma$) and add them; also draw one value and multiply it by $n$. Do each 10,000 times and find the variances. The formulae say $n\sigma^2$ for the total and $n^2\sigma^2$ for the multiple.`,
        a: R`Measured: total, multiple`, b: R`$n\sigma^2$, $n^2\sigma^2$`,
        run: (v, S) => {
          const N = 10000, tot = [], mul = [];
          for (let i = 0; i < N; i++) { let t = 0; for (let j = 0; j < v.n; j++) t += 5 + v.s * S.normal(); tot.push(t); mul.push(v.n * (5 + v.s * S.normal())); }
          const ta = S.vari(tot), ma = S.vari(mul), tb = v.n * v.s * v.s, mb = v.n * v.n * v.s * v.s, mu = 5 * v.n, hw = 4 * v.n * v.s;
          return { a: R`$${fx(ta, 2)}$, $${fx(ma, 2)}$`, b: R`$${fx(tb, 2)}$, $${fx(mb, 2)}$`,
            ok: Math.abs(ta - tb) <= 0.06 * Math.max(1, tb) && Math.abs(ma - mb) <= 0.06 * Math.max(1, mb),
            note: R`Blue: the total of ${v.n} separate values, whose errors partly cancel. Pink: one value times ${v.n}, whose error is simply scaled up. The gaps are chance.`,
            fig: { x: [mu - hw, mu + hw], polys: hist(tot, mu - hw, mu + hw, 40, 0).concat(hist(mul, mu - hw, mu + hw, 40, 2)), fns: [{ f: nd(mu, Math.sqrt(tb)), c: 0 }, { f: nd(mu, Math.sqrt(mb)), c: 2 }] } };
        }, mc: true }
    ],

    'fs2-est': [
      { v: { cl: [80, 99, 1, 95], n: [4, 50, 1, 10], s: [0.5, 5, 0.5, 2] },
        lab: { cl: R`\text{confidence } \%`, s: R`\sigma` },
        sim: R`Take 4000 random samples of size $n$ from a normal population with mean 20 and known $\sigma$, and make the interval $\bar x \pm z\frac{\sigma}{\sqrt n}$ from each ($z$ found from the normal curve). See what share of the intervals catch the true mean.`,
        a: 'Share of intervals catching $\\mu$', b: 'The confidence level',
        run: (v, S) => {
          const z = zq(S, 0.5 + v.cl / 200), M = 4000, e = z * v.s / Math.sqrt(v.n), iv = [];
          let hit = 0;
          for (let i = 0; i < M; i++) { const m = S.mean(sample(S, v.n, 20, v.s)); if (Math.abs(m - 20) <= e) hit++; if (i < 40) iv.push([m - e, m + e]); }
          return { a: hit / M, b: v.cl / 100,
            note: R`Here $z = ${fx(z, 3)}$. Each interval either catches $\mu$ (green) or misses it (pink); in the long run the share that catch it is the confidence level. The gap is chance.`,
            fig: ivFig(iv, 20) };
        }, tol: 0.025, mc: true },
      { v: { n: [2, 10, 1, 3], s: [0.5, 3, 0.5, 1] },
        lab: { s: R`\sigma` },
        sim: R`Take 8000 random samples of size $n$ from a population with variance $\sigma^2$, and average their values of $s^2 = \frac{1}{n - 1}\sum(x - \bar x)^2$. Unbiased means the average comes out at $\sigma^2$. Dividing by $n$ instead (pink) falls short.`,
        a: R`Average $s^2$ over 8000 samples`, b: R`$\sigma^2$`,
        run: (v, S) => {
          const M = 8000, pts = [], ptsN = [];
          let t = 0, tn = 0;
          for (let i = 1; i <= M; i++) { const ss = svar(sample(S, v.n, 0, v.s)); t += ss; tn += ss * (v.n - 1) / v.n; if (i % 100 === 0) { pts.push([i, t / i]); ptsN.push([i, tn / i]); } }
          const B = v.s * v.s;
          return { a: t / M, b: B,
            note: R`Dividing by $n$ averaged $${fx(tn / M, 3)}$, about $\frac{n - 1}{n}\sigma^2 = ${fx(B * (v.n - 1) / v.n, 3)}$: the deviations are measured from $\bar x$, which sits closer to the data than $\mu$ does. The gap is chance.`,
            fig: { x: [0, M], y: [0, B * 1.5], polys: [{ p: pts, open: true, c: 0 }, { p: ptsN, open: true, c: 2 }], segs: [{ x1: 0, y1: B, x2: M, y2: B, c: 1, d: true }] } };
        }, tol: 0.05, mc: true }
    ],

    'fs2-hyp': [
      { v: { n: [3, 15, 1, 6], s: [0.5, 3, 0.5, 1], al: [0.02, 0.5, 0.01, 0.05] },
        lab: { s: R`\sigma`, al: R`\text{tail } \alpha` },
        sim: R`Take 5000 normal samples of size $n$ and work out $\frac{(n - 1)S^2}{\sigma^2}$ for each. If it follows $\chi^2_{n - 1}$, the share above that distribution's upper $\alpha$ point (found from its curve) should be $\alpha$.`,
        a: R`Share above the $\chi^2_{n-1}$ point`, b: R`$\alpha$`,
        run: (v, S) => {
          const nu = v.n - 1, cr = solve((x) => chiCdf(nu, x), 1 - v.al, 0, 200), M = 5000, xs = [];
          let up = 0;
          for (let i = 0; i < M; i++) { const x = nu * svar(sample(S, v.n, 50, v.s)) / (v.s * v.s); xs.push(x); if (x > cr) up++; }
          const hi = Math.max(cr * 1.3, nu + 4 * Math.sqrt(2 * nu));
          return { a: up / M, b: v.al,
            note: R`The upper ${pc(v.al)} point of $\chi^2_{${nu}}$ is $${fx(cr, 3)}$. The histogram of the 5000 values follows the gold $\chi^2_{${nu}}$ curve, whatever $\sigma$ is. The gap is chance.`,
            fig: { x: [0, hi], polys: hist(xs, 0, hi, 30), fns: [{ f: (x) => chiPdf(nu, x), c: 1, a: 0.01 }], shade: [{ f: (x) => chiPdf(nu, x), a: Math.min(cr, hi), b: hi, c: 2 }] } };
        }, tol: 0.03, mc: true },
      { v: { n1: [3, 12, 1, 6], n2: [3, 12, 1, 8], al: [0.02, 0.5, 0.01, 0.05] },
        lab: { n1: R`n_1`, n2: R`n_2`, al: R`\text{tail } \alpha` },
        sim: R`Two normal populations with the same variance: take 5000 pairs of samples, of sizes $n_1$ and $n_2$, and work out $\frac{S_1^2}{S_2^2}$ for each. If it follows $F_{n_1 - 1, n_2 - 1}$, the share above that distribution's upper $\alpha$ point should be $\alpha$.`,
        a: R`Share above the $F$ point`, b: R`$\alpha$`,
        run: (v, S) => {
          const d1 = v.n1 - 1, d2 = v.n2 - 1, cr = fCrit(S, d1, d2, v.al), M = 5000, xs = [];
          let up = 0;
          for (let i = 0; i < M; i++) { const x = svar(sample(S, v.n1, 0, 2)) / svar(sample(S, v.n2, 0, 2)); xs.push(x); if (x > cr) up++; }
          const hi = Math.max(cr * 1.2, 4);
          return { a: up / M, b: v.al,
            note: R`The upper ${pc(v.al)} point of $F_{${d1}, ${d2}}$ is $${fx(cr, 3)}$. In a test the larger sample variance goes on top, and this point is compared with it. The gap is chance.`,
            fig: { x: [0, hi], polys: hist(xs, 0, hi, 32), fns: [{ f: (x) => fPdf(d1, d2, x), c: 1, a: d1 < 2 ? 0.05 : 0.005 }], shade: [{ f: (x) => fPdf(d1, d2, x), a: Math.min(cr, hi), b: hi, c: 2 }] } };
        }, tol: 0.025, mc: true }
    ],

    'fs2-t': [
      { v: { n: [3, 20, 1, 6], al: [0.02, 0.2, 0.01, 0.05] },
        lab: { al: R`\alpha \text{ (two tails)}` },
        sim: R`Take 5000 small normal samples and work out $T = \frac{\bar X - \mu}{S/\sqrt n}$ for each. If $T$ follows $t_{n - 1}$, the share beyond that distribution's two-tailed $\alpha$ points (found from its curve) should be $\alpha$.`,
        a: R`Share beyond the $t_{n-1}$ points`, b: R`$\alpha$`,
        run: (v, S) => {
          const nu = v.n - 1, c = tq(S, nu, 1 - v.al / 2), z = zq(S, 1 - v.al / 2), M = 5000, ts = [];
          let out = 0, outz = 0;
          for (let i = 0; i < M; i++) { const x = sample(S, v.n, 10, 3), t = (S.mean(x) - 10) / Math.sqrt(svar(x) / v.n); ts.push(t); if (Math.abs(t) > c) out++; if (Math.abs(t) > z) outz++; }
          const top = tpdf(nu, 0) * 1.1;
          return { a: out / M, b: v.al,
            note: R`The $t_{${nu}}$ points are $\pm${fx(c, 3)}$. Using the normal's $\pm${fx(z, 3)}$ instead would have rejected ${pc(outz / M)}: $S$ varies from sample to sample, which fattens the tails. The gap is chance.`,
            fig: { x: [-5, 5], polys: hist(ts, -5, 5, 40), fns: [{ f: phi, c: 5, d: true }, { f: (t) => tpdf(nu, t), c: 1 }], segs: [{ x1: -c, y1: 0, x2: -c, y2: top, c: 2, d: true }, { x1: c, y1: 0, x2: c, y2: top, c: 2, d: true }] } };
        }, tol: 0.02, mc: true },
      { v: { cl: [80, 99, 1, 95], n: [3, 20, 1, 6], s: [0.5, 5, 0.5, 2] },
        lab: { cl: R`\text{confidence } \%`, s: R`\sigma` },
        sim: R`Take 4000 small samples from a normal population with mean 20, and make the interval $\bar x \pm t_{n-1}\frac{s}{\sqrt n}$ from each, using only the sample's own $s$. See what share of the intervals catch the true mean.`,
        a: 'Share of intervals catching $\\mu$', b: 'The confidence level',
        run: (v, S) => {
          const nu = v.n - 1, t = tq(S, nu, 0.5 + v.cl / 200), z = zq(S, 0.5 + v.cl / 200), M = 4000, iv = [];
          let hit = 0, hitz = 0;
          for (let i = 0; i < M; i++) { const x = sample(S, v.n, 20, v.s), m = S.mean(x), se = Math.sqrt(svar(x) / v.n); if (Math.abs(m - 20) <= t * se) hit++; if (Math.abs(m - 20) <= z * se) hitz++; if (i < 40) iv.push([m - t * se, m + t * se]); }
          return { a: hit / M, b: v.cl / 100,
            note: R`Here $t_{${nu}} = ${fx(t, 3)}$. With $z = ${fx(z, 3)}$ in its place only ${pc(hitz / M)} of the intervals would catch $\mu$. Interval widths vary because $s$ does. The gap is chance.`,
            fig: ivFig(iv, 20) };
        }, tol: 0.022, mc: true }
    ]
  });
})();
