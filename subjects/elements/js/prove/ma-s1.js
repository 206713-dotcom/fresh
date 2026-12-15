/* Elements — Prove it simulations: A Level Mathematics · Statistics Year 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* bars of height h[i] from x0 + i·w, as filled outlines */
  const rects = (h, x0, w, c) => h.map((y, i) => ({ p: [[x0 + i * w, 0], [x0 + (i + 1) * w, 0], [x0 + (i + 1) * w, y], [x0 + i * w, y]], c, fill: true, w: 1 }));
  /* within 4.5 standard errors of a proportion b, from n trials (the gap is chance) */
  const near = (a, b, n) => Math.abs(a - b) <= 4.5 * Math.sqrt(Math.max(b * (1 - b), 0) / n) + 1.5 / n;
  /* the probability that X ~ B(n, p) is r, by counting one order and multiplying by the number of orders */
  const pmf = (S, n, p, r) => (r < 0 || r > n ? 0 : S.nCr(n, r) * Math.pow(p, r) * Math.pow(1 - p, n - r));
  /* one binomial count, by n trials */
  const trials = (S, n, p) => { let k = 0; for (let i = 0; i < n; i++) if (S.rand() < p) k++; return k; };
  EL.prove.add({
    'ma-sampling': [
      { v: { N: [200, 1000, 20, 500], g: [10, 200, 5, 120], n: [10, 60, 1, 40] },
        lab: { g: R`\text{group}` },
        sim: R`A population of $N$ has a group of the size shown. Take 2000 simple random samples of $n$ and count how many of each come from the group. On average the group gets its fair share, $\frac{\text{group}}{N} \times n$: a stratified sample takes exactly that many, every time.`,
        a: 'Average number from the group', b: R`$\frac{\text{group}}{N} \times n$`, mc: true,
        run: (v, S) => {
          const T = 2000, idx = Array.from({ length: v.N }, (_, i) => i), cnt = new Array(v.n + 1).fill(0); let tot = 0;
          for (let t = 0; t < T; t++) {
            let k = 0;
            for (let i = 0; i < v.n; i++) { const j = i + Math.floor(S.rand() * (v.N - i)); const q = idx[i]; idx[i] = idx[j]; idx[j] = q; if (idx[i] < v.g) k++; }
            cnt[k]++; tot += k;
          }
          const a = tot / T, b = v.g / v.N * v.n, p = v.g / v.N, sd = Math.sqrt(v.n * p * (1 - p) / T);
          const top = Math.max(...cnt) / T;
          return { a, b, ok: Math.abs(a - b) <= 4.5 * sd + 1e-9,
            note: R`One random sample can be well off the fair share; the stratified sample never is. The small gap here is chance.`,
            fig: { x: [-0.5, Math.max(8, b * 2.2)], y: [0, top * 1.15], polys: rects(cnt.map((c) => c / T), -0.5, 1, 0), segs: [{ x1: b, y1: 0, x2: b, y2: top * 1.1, c: 1, w: 3 }], text: [{ x: b, y: top * 1.12, s: 'fair share', c: 1 }] } };
        } },
      { v: { N: [50, 1000, 10, 500], n: [5, 50, 1, 20] },
        sim: R`Walk along a list of $N$ in equal steps of $k$, starting as late as $k$ itself. How long can the step be and still fit in $n$ choices? Try step lengths, halving the gap each time, and compare the longest with $\frac Nn$.`,
        a: 'Longest step that fits, by trial', b: R`$\frac Nn$`,
        run: (v) => {
          const fits = (k) => { let c = 0; for (let i = 1; i * k <= v.N + 1e-9; i++) c++; return c >= v.n; };
          let lo = 1, hi = v.N;
          for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (fits(m)) lo = m; else hi = m; }
          const k = lo, cols = 25, rows = Math.ceil(v.N / cols), dots = [], pts = [], s = Math.max(1, Math.ceil(k / 2));
          for (let i = 0; i < v.N; i++) dots.push([i % cols, -Math.floor(i / cols), 5]);
          for (let i = 0; s + Math.round(i * k) <= v.N && i < v.n; i++) { const j = s + Math.round(i * k) - 1; pts.push({ x: j % cols, y: -Math.floor(j / cols), r: 3.5 }); }
          return { a: k, b: v.N / v.n, note: R`The gold members are one systematic sample: start at member ${s}, then every ${(v.N / v.n).toFixed(2).replace(/\.00$/, '')}th (rounded).`,
            fig: { x: [-1, cols], y: [-rows, 1], axes: false, dots, pts } };
        } }
    ],
    'ma-spread': [
      { v: { n: [5, 50, 1, 12], s: [1, 20, 1, 5], c: [0, 100, 5, 50] },
        lab: { c: R`\text{centre}`, s: R`\text{spread}` },
        sim: R`Make a random list of $n$ values. Work out the variance the long way, as the mean of the squared distances from the mean, and the quick way, $\frac{\sum x^2}{n} - \bar x^2$.`,
        a: R`Mean of $(x - \bar x)^2$`, b: R`$\frac{\sum x^2}{n} - \bar x^2$`, mc: true,
        run: (v, S) => {
          const xs = Array.from({ length: v.n }, () => Math.round((v.c + v.s * S.normal()) * 10) / 10), n = v.n;
          const m = xs.reduce((p, x) => p + x, 0) / n, a = xs.reduce((p, x) => p + (x - m) * (x - m), 0) / n, b = xs.reduce((p, x) => p + x * x, 0) / n - m * m;
          return { a, b, note: R`The mean is ${m.toFixed(2)}; each pink line is one value's distance from it.`,
            fig: { y: [-1, n + 1], x: [Math.min(...xs) - 2, Math.max(...xs) + 2], axes: false, segs: xs.map((x, i) => ({ x1: m, y1: i + 0.5, x2: x, y2: i + 0.5, c: 2 })).concat([{ x1: m, y1: 0, x2: m, y2: n + 0.5, c: 1, d: true }]), pts: xs.map((x, i) => ({ x, y: i + 0.5, c: 0, r: 3 })) } };
        }, tol: 1e-8 },
      { v: { a: [0, 400, 10, 250], b: [1, 20, 1, 5], n: [5, 40, 1, 12] },
        sim: R`Make a random list of $n$ values $x$, code them as $y = \frac{x - a}{b}$, and work out the mean and standard deviation of the $y$ values. Then decode: $\bar x = a + b\bar y$ and $\sigma_x = b\sigma_y$, against the mean and standard deviation of $x$ worked out directly.`,
        a: R`$\bar x$, worked out directly`, b: R`$a + b\bar y$`, mc: true,
        run: (v, S) => {
          const xs = Array.from({ length: v.n }, () => Math.round(300 + 40 * S.normal())), ys = xs.map((x) => (x - v.a) / v.b);
          const mean = (z) => z.reduce((p, q) => p + q, 0) / z.length, sd = (z) => { const m = mean(z); return Math.sqrt(z.reduce((p, q) => p + (q - m) * (q - m), 0) / z.length); };
          const mx = mean(xs), my = mean(ys), sx = sd(xs), sy = sd(ys);
          return { a: mx, b: v.a + v.b * my, ok: Math.abs(mx - v.a - v.b * my) < 1e-9 * Math.max(1, mx) && Math.abs(sx - v.b * sy) < 1e-9 * Math.max(1, sx),
            note: R`$\bar y = ${my.toFixed(3)}$, $\sigma_y = ${sy.toFixed(3)}$; $\sigma_x = ${sx.toFixed(3)}$ directly and $b\sigma_y = ${(v.b * sy).toFixed(3)}$. The shift $a$ never touched the spread.`,
            fig: { x: [150, 450], fns: [{ f: (x) => (x - v.a) / v.b, c: 5 }], pts: xs.map((x, i) => ({ x, y: ys[i], c: 0, r: 3 })).concat([{ x: mx, y: my, c: 1, r: 6, l: R`(x̄, ȳ)` }]) } };
        } }
    ],
    'ma-repr': [
      { v: { k: [1, 3, 0.1, 1.5], s: [1, 20, 1, 5] },
        lab: { s: R`\sigma` },
        sim: R`Draw 20 000 values from a normal distribution with mean 50, find $Q_1$ and $Q_3$ from the data, and flag every value beyond $Q_1 - k \times \text{IQR}$ or $Q_3 + k \times \text{IQR}$. For normal data the quartiles sit $0.674\sigma$ from the mean, so the fences are $(0.674 + 1.349k)\sigma$ out, and the tables say what share lies beyond.`,
        a: '% of the data flagged', b: '% beyond the fences, from tables', mc: true, dp: 3,
        run: (v, S) => {
          const n = 20000, xs = Array.from({ length: n }, () => 50 + v.s * S.normal()).sort((p, q) => p - q);
          const q = (f) => { const h = (n - 1) * f, i = Math.floor(h); return xs[i] + (h - i) * (xs[i + 1] - xs[i]); };
          const Q1 = q(0.25), Q3 = q(0.75), I = Q3 - Q1, lo = Q1 - v.k * I, hi = Q3 + v.k * I;
          const out = xs.filter((x) => x < lo || x > hi), a = 100 * out.length / n;
          const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), Phi = (z) => 0.5 + S.area(phi, 0, z, 400);
          const z75 = S.root((z) => Phi(z) - 0.75, 0, 2), zf = z75 * (1 + 2 * v.k), p = 2 * (1 - Phi(zf)), b = 100 * p;
          const vq = 0.125 / (n * phi(z75) * phi(z75)), se = Math.sqrt(p * (1 - p) / n + Math.pow(phi(zf) * (1 + 2 * v.k), 2) * 2 * vq);
          const bins = 40, w = 8 * v.s / bins, h = new Array(bins).fill(0);
          xs.forEach((x) => { const i = Math.floor((x - 50 + 4 * v.s) / w); if (i >= 0 && i < bins) h[i]++; });
          const top = Math.max(...h);
          return { a, b, ok: Math.abs(a - b) <= 100 * 4.5 * se + 0.03,
            note: R`${out.length} of 20 000 values flagged; the formula's fences predict ${(p * n).toFixed(1)}. The gap is chance, in the data and in its quartiles.`,
            fig: { x: [50 - 4.6 * v.s, 50 + 4.6 * v.s], y: [-top * 0.08, top * 1.15], axes: false, polys: rects(h, 50 - 4 * v.s, w, 0),
              segs: [{ x1: lo, y1: 0, x2: lo, y2: top, c: 2, w: 2.5 }, { x1: hi, y1: 0, x2: hi, y2: top, c: 2, w: 2.5 }, { x1: Q1, y1: 0, x2: Q1, y2: top * 0.6, c: 1 }, { x1: Q3, y1: 0, x2: Q3, y2: top * 0.6, c: 1 }],
              dots: out.map((x) => [x, -top * 0.04, 2]) } };
        } },
      { v: { L: [0, 40, 5, 20], w: [5, 40, 5, 20], n: [50, 500, 10, 200] },
        lab: { L: R`\text{start}`, w: R`\text{width}` },
        sim: R`Make $n$ random values and take the class from the start shown, of the width shown. Cut it into pieces 1 unit wide and count the values in each: the average count per unit of width is the height the bar must have. Compare with $\frac{\text{frequency}}{\text{class width}}$.`,
        a: 'Average count per unit width', b: R`$\frac{\text{frequency}}{\text{class width}}$`, mc: true,
        run: (v, S) => {
          const xs = Array.from({ length: v.n }, () => 35 + 12 * S.normal()), u = new Array(80).fill(0);
          xs.forEach((x) => { const i = Math.floor(x); if (i >= 0 && i < 80) u[i]++; });
          const pieces = u.slice(v.L, v.L + v.w), a = pieces.reduce((p, q) => p + q, 0) / v.w;
          const f = xs.filter((x) => x >= v.L && x < v.L + v.w).length, b = f / v.w;
          return { a, b, note: R`Frequency ${f} in a class ${v.w} wide. The gold bar has the same area as the grey pieces under it.`,
            fig: { x: [-1, 81], polys: rects(u, 0, 1, 5).concat([{ p: [[v.L, 0], [v.L + v.w, 0], [v.L + v.w, b], [v.L, b]], c: 1, fill: true, w: 2.5 }]) } };
        }, tol: 1e-9 }
    ],
    'ma-corr1': [
      { v: { be: [-2, 2, 0.1, 0.8], e: [0, 3, 0.1, 1], n: [6, 30, 1, 12] },
        lab: { be: R`\text{true slope}`, e: R`\text{scatter}` },
        sim: R`Make $n$ random points near a line. Search for the line that makes the total of the squared vertical distances smallest, by narrowing in on the gradient and intercept, then compare its gradient with $b = \frac{S_{xy}}{S_{xx}}$ and its intercept with $a = \bar y - b\bar x$.`,
        a: 'Gradient found by searching', b: R`$b = \frac{S_{xy}}{S_{xx}}$`, mc: true,
        run: (v, S) => {
          const xs = Array.from({ length: v.n }, () => 10 * S.rand()), ys = xs.map((x) => 2 + v.be * x + v.e * S.normal());
          const sse = (a, b) => xs.reduce((s, x, i) => s + (ys[i] - a - b * x) ** 2, 0);
          const gold = (f, lo, hi) => { const r = (Math.sqrt(5) - 1) / 2; let c = hi - r * (hi - lo), d = lo + r * (hi - lo), fc = f(c), fd = f(d); for (let i = 0; i < 70; i++) { if (fc < fd) { hi = d; d = c; fd = fc; c = hi - r * (hi - lo); fc = f(c); } else { lo = c; c = d; fc = fd; d = lo + r * (hi - lo); fd = f(d); } } return (lo + hi) / 2; };
          const bestA = (b) => gold((a) => sse(a, b), -60, 60), bs = gold((b) => sse(bestA(b), b), -10, 10), as = bestA(bs);
          const mx = S.mean(xs), my = S.mean(ys), Sxy = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0), Sxx = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
          const b = Sxy / Sxx, a = my - b * mx;
          return { a: bs, b, ok: Math.abs(bs - b) < 1e-5 * Math.max(1, Math.abs(b)) && Math.abs(as - a) < 1e-5 * Math.max(1, Math.abs(a)),
            note: R`Intercept: ${as.toFixed(4)} by searching, $\bar y - b\bar x = ${a.toFixed(4)}$.`,
            fig: { x: [-0.5, 10.5], fns: [{ f: (x) => a + b * x, c: 1 }], segs: xs.map((x, i) => ({ x1: x, y1: ys[i], x2: x, y2: a + b * x, c: 2, w: 1 })), pts: xs.map((x, i) => ({ x, y: ys[i], c: 0, r: 3.5 })) } };
        } }
    ],
    'ma-prob': [
      { v: { N: [10, 100, 1, 60], p: [2, 9, 1, 3], q: [2, 9, 1, 4] },
        sim: R`Pick a number from 1 to $N$ at random. $A$: it is a multiple of $p$; $B$: a multiple of $q$. Check every number to count $A \cup B$, and compare with $P(A) + P(B) - P(A \cap B)$.`,
        a: R`$P(A \cup B)$ by checking each number`, b: R`$P(A) + P(B) - P(A \cap B)$`,
        run: (v) => {
          let u = 0, nA = 0, nB = 0, nAB = 0; const pts = [];
          for (let k = 1; k <= v.N; k++) {
            const A = k % v.p === 0, B = k % v.q === 0; if (A || B) u++; if (A) nA++; if (B) nB++; if (A && B) nAB++;
            pts.push({ x: (k - 1) % 10, y: -Math.floor((k - 1) / 10), r: 4, c: A && B ? 2 : A ? 0 : B ? 1 : 5 });
          }
          return { a: u / v.N, b: nA / v.N + nB / v.N - nAB / v.N,
            note: R`${nA} in $A$ (blue or pink), ${nB} in $B$ (gold or pink), ${nAB} in both (pink): ${nA} + ${nB} − ${nAB} = ${u}.`,
            fig: { x: [-1, 10], y: [-10, 1], eq: true, axes: false, pts } };
        } },
      { v: { pA: [0.05, 0.95, 0.05, 0.4], pB: [0.05, 0.95, 0.05, 0.6] },
        lab: { pA: R`P(A)`, pB: R`P(B)` },
        sim: R`Spin two separate spinners 20 000 times. $A$: the first lands in its blue part; $B$: the second lands in its gold part. Count how often both happen and compare with $P(A) \times P(B)$.`,
        a: 'Fraction of spins with both', b: R`$P(A) \times P(B)$`, mc: true,
        run: (v, S) => {
          const n = 20000, dots = []; let k = 0;
          for (let i = 0; i < n; i++) { const x = S.rand(), y = S.rand(), both = x < v.pA && y < v.pB; if (both) k++; if (i < 700) dots.push([x, y, both ? 2 : 5]); }
          const a = k / n, b = v.pA * v.pB;
          return { a, b, ok: near(a, b, n), note: 'The pink rectangle is both: its area is the product. The small gap is chance.',
            fig: { x: [0, 1], y: [0, 1], eq: true, axes: false, polys: [{ p: [[0, 0], [1, 0], [1, 1], [0, 1]], c: 5 }, { p: [[0, 0], [v.pA, 0], [v.pA, 1], [0, 1]], c: 0, fill: true, w: 1 }, { p: [[0, 0], [1, 0], [1, v.pB], [0, v.pB]], c: 1, fill: true, w: 1 }], dots } };
        } }
    ],
    'ma-binom': [
      { v: { n: [1, 15, 1, 10], p: [0.05, 0.95, 0.05, 0.3], r: [0, 15, 1, 3] },
        sim: R`Do $n$ trials, each a success with probability $p$, and count the successes. Repeat 5000 times. How often were there exactly $r$? Compare with $\binom nr p^r(1 - p)^{n - r}$; the gold marks are the formula for every $r$.`,
        a: R`Fraction with exactly $r$`, b: R`$\binom nr p^r(1-p)^{n-r}$`, mc: true,
        run: (v, S) => {
          const T = 5000, c = new Array(v.n + 1).fill(0);
          for (let t = 0; t < T; t++) c[trials(S, v.n, v.p)]++;
          const a = v.r <= v.n ? c[v.r] / T : 0, b = pmf(S, v.n, v.p, v.r);
          return { a, b, ok: near(a, b, T), note: 'The small gap is chance: run it again and it moves.',
            fig: { bars: { l: c.map((_, i) => i), a: c.map((x) => x / T), b: c.map((_, i) => pmf(S, v.n, v.p, i)) } } };
        } },
      { v: { n: [1, 15, 1, 10], p: [0.05, 0.95, 0.05, 0.4], r: [1, 15, 1, 4] },
        sim: R`Do $n$ trials with success probability $p$, 5000 times over, and count directly how often there were at least $r$ successes. Compare with $1 - P(X \le r - 1)$, worked out from the bars below $r$ (grey).`,
        a: R`Fraction with at least $r$`, b: R`$1 - P(X \le r - 1)$`, mc: true,
        run: (v, S) => {
          const T = 5000, c = new Array(v.n + 1).fill(0); let k = 0;
          for (let t = 0; t < T; t++) { const x = trials(S, v.n, v.p); c[x]++; if (x >= v.r) k++; }
          const a = k / T, b = 1 - S.sum(0, v.r - 1, (i) => pmf(S, v.n, v.p, i)), top = Math.max(...c) / T;
          return { a, b, ok: near(a, b, T), note: 'Blue bars are the outcomes counted; grey ones are taken away from 1. The small gap is chance.',
            fig: { x: [-0.8, v.n + 0.8], y: [0, top * 1.15], polys: c.map((x, i) => ({ p: [[i - 0.4, 0], [i + 0.4, 0], [i + 0.4, x / T], [i - 0.4, x / T]], c: i >= v.r ? 0 : 5, fill: true, w: 1 })),
              segs: c.map((_, i) => ({ x1: i - 0.45, y1: pmf(S, v.n, v.p, i), x2: i + 0.45, y2: pmf(S, v.n, v.p, i), c: 1, w: 2.5 })) } };
        } }
    ],
    'ma-hyp': [
      { v: { n: [5, 30, 1, 20], p0: [0.1, 0.9, 0.05, 0.3], x: [0, 30, 1, 10], al: [0.01, 0.1, 0.01, 0.05] },
        lab: { p0: R`p_0`, al: R`\alpha` },
        sim: R`Suppose $H_0$ is true: run 10 000 experiments of $n$ trials with $p = p_0$, and count how often the result is at least as large as the observed $x$. That is $P(X \ge x)$, measured; compare it with the binomial calculation, and with $\alpha$ for the decision.`,
        a: R`$P(X \ge x)$ from 10 000 runs`, b: R`$P(X \ge x)$ calculated`, mc: true,
        run: (v, S) => {
          const T = 10000, c = new Array(v.n + 1).fill(0); let k = 0;
          for (let t = 0; t < T; t++) { const y = trials(S, v.n, v.p0); c[y]++; if (y >= v.x) k++; }
          const a = k / T, b = 1 - S.sum(0, v.x - 1, (i) => pmf(S, v.n, v.p0, i)), top = Math.max(...c) / T;
          const dec = (p) => (p < v.al ? R`reject $H_0$` : R`do not reject $H_0$`);
          return { a, b, ok: near(a, b, T),
            note: R`Calculated: ${b.toFixed(4)} ${b < v.al ? '<' : '≥'} $\alpha = ${v.al}$, so ${dec(b)}. From the runs: ${dec(a)}. Near $\alpha$ the runs can disagree by chance.`,
            fig: { x: [-0.8, v.n + 0.8], y: [0, top * 1.15], polys: c.map((y, i) => ({ p: [[i - 0.4, 0], [i + 0.4, 0], [i + 0.4, y / T], [i - 0.4, y / T]], c: i >= v.x ? 2 : 5, fill: true, w: 1 })), pts: v.x <= v.n ? [{ x: v.x, y: 0, c: 2, l: 'x' }] : [] } };
        } },
      { v: { n: [5, 30, 1, 20], p0: [0.1, 0.9, 0.05, 0.25], al: [0.01, 0.1, 0.01, 0.05] },
        lab: { p0: R`p_0`, al: R`\alpha` },
        sim: R`Find the critical value $c$: the smallest with $P(X \ge c) \le \alpha$ under $H_0$. Then run 10 000 experiments with $H_0$ true and count how often they land in the critical region. That is how often the test wrongly rejects $H_0$: the actual significance level, $P(X \ge c)$, never more than $\alpha$.`,
        a: 'Runs in the critical region', b: R`$P(X \ge c)$, the actual level`, mc: true,
        run: (v, S) => {
          const tail = (c) => 1 - S.sum(0, c - 1, (i) => pmf(S, v.n, v.p0, i));
          let c = 0; while (tail(c) > v.al) c++;
          const T = 10000, h = new Array(v.n + 1).fill(0); let k = 0;
          for (let t = 0; t < T; t++) { const y = trials(S, v.n, v.p0); h[y]++; if (y >= c) k++; }
          const a = k / T, b = tail(c), top = Math.max(...h) / T;
          return { a, b, ok: near(a, b, T) && b <= v.al + 1e-12 && tail(c - 1) > v.al,
            note: R`Critical region $X \ge ${c}$: $P(X \ge ${c}) = ${b.toFixed(4)} \le ${v.al}$ but $P(X \ge ${c - 1}) = ${tail(c - 1).toFixed(4)} > ${v.al}$. The small gap with the runs is chance.`,
            fig: { x: [-0.8, v.n + 0.8], y: [0, top * 1.15], polys: h.map((y, i) => ({ p: [[i - 0.4, 0], [i + 0.4, 0], [i + 0.4, y / T], [i - 0.4, y / T]], c: i >= c ? 2 : 5, fill: true, w: 1 })), pts: c <= v.n ? [{ x: c, y: 0, c: 2, l: 'c' }] : [] } };
        } }
    ]
  });
})();
