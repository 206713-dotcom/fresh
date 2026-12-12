/* Elements — Prove it simulations: Further Mathematics · Further Statistics 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* ---------- helpers ---------- */
  const LC = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
  const lgam = (z) => { if (z < 0.5) return Math.log(Math.PI / Math.sin(Math.PI * z)) - lgam(1 - z); z -= 1; let x = LC[0]; for (let i = 1; i < 9; i++) x += LC[i] / (z + i); const t = z + 7.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x); };
  /* the Poisson and binomial probabilities, used by the formula side */
  const poPmf = (l, k) => (k < 0 ? 0 : Math.exp(-l + k * Math.log(l) - lgam(k + 1)));
  const poCdf = (l, x) => { let s = 0; for (let k = 0; k <= x; k++) s += poPmf(l, k); return s; };
  const poTail = (l, x) => (x <= 0 ? 1 : Math.max(0, 1 - poCdf(l, x - 1)));
  const poCrit = (l, al) => { let c = 0; while (poTail(l, c) > al) c++; return c; };
  const biPmf = (n, p, k) => (k < 0 || k > n ? 0 : Math.exp(lgam(n + 1) - lgam(k + 1) - lgam(n - k + 1) + k * Math.log(p) + (n - k) * Math.log(1 - p)));
  /* a random Poisson count, made by multiplying random numbers until the product drops below e^(-λ) (events at random times) */
  const pois = (S, l) => { const L = Math.exp(-l); let k = 0, p = S.rand(); while (p > L) { k++; p *= S.rand(); } return k; };
  /* chi-squared: density, and the distribution function from its series */
  const chiPdf = (nu, x) => (x <= 0 ? 0 : Math.exp((nu / 2 - 1) * Math.log(x) - x / 2 - (nu / 2) * Math.LN2 - lgam(nu / 2)));
  const chiCdf = (nu, x) => { if (x <= 0) return 0; const a = nu / 2, y = x / 2; let t = 1 / a, s = t; for (let k = 1; k < 2000; k++) { t *= y / (a + k); s += t; if (t < s * 1e-15) break; } return Math.min(1, s * Math.exp(-y + a * Math.log(y) - lgam(a))); };
  const chiCrit = (nu, al) => { let lo = 0, hi = 400; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (chiCdf(nu, m) < 1 - al) lo = m; else hi = m; } return (lo + hi) / 2; };
  /* pictures: bars for simulated shares (pink where hl(k)), gold marks for the formula; a histogram scaled as a density */
  const cols = (ks, sim, ex, hl) => ({ x: [ks[0] - 0.8, ks[ks.length - 1] + 0.8],
    polys: ks.map((k, i) => ({ p: [[k - 0.38, 0], [k + 0.38, 0], [k + 0.38, sim[i]], [k - 0.38, sim[i]]], c: hl && hl(k) ? 2 : 0, fill: true, w: 1 })),
    segs: ks.map((k, i) => ({ x1: k - 0.46, y1: ex[i], x2: k + 0.46, y2: ex[i], c: 1, w: 3 })) });
  const hist = (xs, lo, hi, nb, c = 0) => {
    const w = (hi - lo) / nb, h = new Array(nb).fill(0);
    xs.forEach((x) => { const i = Math.floor((x - lo) / w); if (i >= 0 && i < nb) h[i]++; });
    return h.map((v, i) => { const y = v / (xs.length * w); return { p: [[lo + i * w, 0], [lo + (i + 1) * w, 0], [lo + (i + 1) * w, y], [lo + i * w, y]], c, fill: true, w: 1 }; });
  };
  const fx = (x, d = 4) => String(+(+x).toFixed(d));
  const pc = (x) => (100 * x).toFixed(1) + '%';
  const range = (a, b) => { const r = []; for (let k = a; k <= b; k++) r.push(k); return r; };

  EL.prove.add({
    'fs1-drv': [
      { v: { p1: [0.05, 0.45, 0.05, 0.2], p2: [0.05, 0.45, 0.05, 0.4], c: [3, 10, 1, 3] },
        lab: { p1: 'P(X = 1)', p2: 'P(X = 2)', c: R`\text{third value}` },
        sim: R`A game pays $1$, $2$ or $c$ points, with the chances on the sliders (the third gets whatever is left). Play it 10,000 times and average the winnings; the formula weights each value by its probability, $\sum xP(X = x)$.`,
        a: 'Average win over 10,000 games', b: R`$\sum xP(X = x)$`,
        run: (v, S) => {
          const p3 = Math.round((1 - v.p1 - v.p2) * 100) / 100, vals = [1, 2, v.c], ps = [v.p1, v.p2, p3], N = 10000, cnt = [0, 0, 0];
          let tot = 0;
          for (let i = 0; i < N; i++) { const u = S.rand(), j = u < v.p1 ? 0 : u < v.p1 + v.p2 ? 1 : 2; cnt[j]++; tot += vals[j]; }
          return { a: tot / N, b: S.sum(0, 2, (j) => vals[j] * ps[j]),
            note: R`Each value turned up about as often as its probability says, so the average settles on the weighted average. The small gap is chance: it shrinks as the games go on.`,
            fig: { bars: { l: vals.map(String), a: cnt.map((k) => k / N), b: ps } } };
        }, tol: 0.04, mc: true, dp: 3 },
      { v: { n: [2, 8, 1, 4], k: [-2, 2, 0.5, 1] },
        lab: { n: R`\text{values } 1 \ldots n`, k: R`\text{weighting } k` },
        sim: R`A spinner shows $1$ to $n$, value $x$ with a chance proportional to $x^k$. Spin it 10,000 times and find the mean squared distance of the results from their own mean: that is what variance means. The formula says it is $E(X^2) - [E(X)]^2$.`,
        a: 'Mean squared distance, 10,000 spins', b: R`$E(X^2) - [E(X)]^2$`,
        run: (v, S) => {
          const w = range(1, v.n).map((x) => Math.pow(x, v.k)), W = w.reduce((s, x) => s + x, 0), ps = w.map((x) => x / W), N = 10000, xs = [], cnt = new Array(v.n).fill(0);
          for (let i = 0; i < N; i++) { let u = S.rand(), j = 0; while (j < v.n - 1 && u >= ps[j]) { u -= ps[j]; j++; } xs.push(j + 1); cnt[j]++; }
          const ex = S.sum(1, v.n, (x) => x * ps[x - 1]), ex2 = S.sum(1, v.n, (x) => x * x * ps[x - 1]);
          return { a: S.vari(xs), b: ex2 - ex * ex,
            note: R`$E(X^2) = ${fx(ex2, 3)}$ and $[E(X)]^2 = ${fx(ex * ex, 3)}$. The gap between the two results is chance.`,
            fig: { bars: { l: range(1, v.n).map(String), a: cnt.map((c) => c / N), b: ps } } };
        }, tol: 0.08, mc: true, dp: 3 },
      { v: { a: [-3, 3, 0.5, 3], b: [-5, 5, 1, 1] },
        sim: R`$X$ is the score on a fair dice. List the six values of $aX + b$ and find their mean and their variance directly, from the list. The formula says $E(aX + b) = aE(X) + b$ and $\text{Var}(aX + b) = a^2\,\text{Var}(X)$, with $E(X) = 3.5$ and $\text{Var}(X) = \frac{35}{12}$.`,
        a: R`From the list of six values`, b: R`$aE(X) + b$ and $a^2\,\text{Var}(X)$`,
        run: (v) => {
          const ys = range(1, 6).map((x) => v.a * x + v.b), m = ys.reduce((s, y) => s + y, 0) / 6, va = ys.reduce((s, y) => s + (y - m) * (y - m), 0) / 6;
          const mb = v.a * 3.5 + v.b, vb = v.a * v.a * 35 / 12;
          const lo = Math.min(1, ...ys) - 1, hi = Math.max(6, ...ys) + 1;
          return { a: R`$E = ${fx(m)}$, $\text{Var} = ${fx(va)}$`, b: R`$E = ${fx(mb)}$, $\text{Var} = ${fx(vb)}$`,
            ok: Math.abs(m - mb) < 1e-9 && Math.abs(va - vb) < 1e-9 * Math.max(1, vb),
            note: R`Adding $b$ slides every value along; multiplying by $a$ stretches every gap by $|a|$, so the squared gaps by $a^2$.`,
            fig: { x: [lo, hi], y: [-0.6, 1.6], segs: range(1, 6).map((x, i) => ({ x1: x, y1: 0, x2: ys[i], y2: 1, c: 5, d: true })).concat([{ x1: 3.5, y1: -0.25, x2: 3.5, y2: 0.25, c: 4 }, { x1: m, y1: 0.75, x2: m, y2: 1.25, c: 4 }]),
              pts: range(1, 6).map((x) => ({ x, y: 0 })).concat(ys.map((y) => ({ x: y, y: 1, c: 1 }))),
              text: [{ x: lo + 0.8, y: 0.25, s: 'X' }, { x: lo + 0.8, y: 1.3, s: 'aX + b', c: 1 }] } };
        } }
    ],

    'fs1-poisson': [
      { v: { l: [0.5, 8, 0.5, 3], x: [0, 12, 1, 2] },
        lab: { l: R`\lambda` },
        sim: R`Scatter events at random along a time line, $\lambda$ per minute on average, and cut it into 40,000 one-minute intervals. Count the share of minutes with exactly $x$ events, and compare with $\frac{e^{-\lambda}\lambda^x}{x!}$.`,
        a: R`Share of minutes with $x$ events`, b: R`$\frac{e^{-\lambda}\lambda^x}{x!}$`,
        run: (v, S) => {
          const K = 40000, n = Math.round(K * v.l), c = new Int32Array(K);
          for (let i = 0; i < n; i++) c[Math.floor(S.rand() * K)]++;
          const top = Math.max(v.x, Math.ceil(v.l + 4 * Math.sqrt(v.l)) + 1), f = new Array(top + 1).fill(0);
          for (let i = 0; i < K; i++) if (c[i] <= top) f[c[i]]++;
          const ks = range(0, top);
          return { a: f[v.x] / K, b: poPmf(v.l, v.x),
            note: R`Nothing about $e$ or factorials went into the scattering: the events were simply dropped at random times. The gap is chance.`,
            fig: cols(ks, ks.map((k) => f[k] / K), ks.map((k) => poPmf(v.l, k)), (k) => k === v.x) };
        }, tol: 0.0075, mc: true },
      { v: { n: [50, 500, 10, 100], p: [0.002, 0.04, 0.002, 0.02], x: [0, 15, 1, 2] },
        sim: R`Work out the exact binomial probability $\binom nx p^x(1 - p)^{n - x}$ and the Poisson one with $\lambda = np$. A theorem (Barbour and Hall) says that no probability can differ by more than $p$, so for small $p$ the two pictures match.`,
        a: R`Exact $B(n, p)$ probability`, b: R`$\text{Po}(np)$ probability`,
        run: (v) => {
          const l = v.n * v.p, A = biPmf(v.n, v.p, v.x), B = poPmf(l, v.x), top = Math.max(v.x, Math.ceil(l + 4 * Math.sqrt(l)) + 1), ks = range(0, top);
          return { a: A, b: B, ok: Math.abs(A - B) <= v.p * (1 - Math.exp(-l)) + 1e-12,
            note: R`They differ by $${(Math.abs(A - B)).toPrecision(2)}$, within the bound $p\,(1 - e^{-np}) = ${fx(v.p * (1 - Math.exp(-l)), 4)}$. Raise $p$ and the gap grows.`,
            fig: cols(ks, ks.map((k) => biPmf(v.n, v.p, k)), ks.map((k) => poPmf(l, k)), (k) => k === v.x) };
        }, dp: 5 }
    ],

    'fs1-geom': [
      { v: { p: [0.05, 0.9, 0.01, 0.2], x: [1, 12, 1, 3] },
        sim: R`Repeat trials, each a success with probability $p$, until the first success; play 8000 such games. Count the share whose first success came on trial $x$, and the average wait. The formula says $(1 - p)^{x - 1}p$ and $\frac1p$.`,
        a: R`8000 games: share, average wait`, b: R`$(1 - p)^{x - 1}p$ and $\frac1p$`,
        run: (v, S) => {
          const N = 8000, top = Math.max(v.x, Math.min(25, Math.ceil(3 / v.p))), f = new Array(top + 1).fill(0);
          let tot = 0;
          for (let i = 0; i < N; i++) { let t = 1; while (S.rand() >= v.p) t++; tot += t; if (t <= top) f[t]++; }
          const pa = f[v.x] / N, pb = Math.pow(1 - v.p, v.x - 1) * v.p, ma = tot / N, mb = 1 / v.p, ks = range(1, top);
          return { a: R`$${fx(pa, 3)}$, wait $${fx(ma, 2)}$`, b: R`$${fx(pb, 3)}$, wait $${fx(mb, 2)}$`,
            ok: Math.abs(pa - pb) <= 0.022 && Math.abs(ma - mb) <= 0.05 * mb,
            note: R`The gaps are chance. The bars shrink by the same factor $1 - p$ each step: one more failure first.`,
            fig: cols(ks, ks.map((k) => f[k] / N), ks.map((k) => Math.pow(1 - v.p, k - 1) * v.p), (k) => k === v.x) };
        }, mc: true },
      { v: { r: [1, 5, 1, 3], p: [0.1, 0.9, 0.05, 0.7], x: [1, 14, 1, 5] },
        sim: R`List all $2^{14}$ possible runs of 14 trials, find in each the trial on which the $r$th success comes, and add up the chances of the runs where it is trial $x$. The formula counts the orders instead: $\binom{x - 1}{r - 1}p^r(1 - p)^{x - r}$.`,
        a: R`Adding up all $2^{14}$ runs`, b: R`$\binom{x-1}{r-1}p^r(1-p)^{x-r}$`,
        run: (v, S) => {
          const L = 14, d = new Array(L + 1).fill(0), lp = Math.log(v.p), lq = Math.log(1 - v.p);
          for (let m = 0; m < 1 << L; m++) {
            let s = 0, at = 0;
            for (let i = 0; i < L; i++) if (m >> i & 1) { s++; if (s === v.r) at = i + 1; }
            if (at) d[at] += Math.exp(s * lp + (L - s) * lq);
          }
          const F = (x) => (x < v.r ? 0 : S.nCr(x - 1, v.r - 1) * Math.pow(v.p, v.r) * Math.pow(1 - v.p, x - v.r)), ks = range(1, L);
          return { a: d[v.x], b: F(v.x),
            note: v.x < v.r ? R`The $r$th success cannot come before trial $r$, so both are 0.` : R`$\binom{${v.x - 1}}{${v.r - 1}} = ${S.nCr(v.x - 1, v.r - 1)}$ orders for the other ${v.r - 1} successes among the first ${v.x - 1} trials.`,
            fig: cols(ks, ks.map((k) => d[k]), ks.map(F), (k) => k === v.x) };
        }, tol: 1e-9, dp: 5 }
    ],

    'fs1-hyp': [
      { v: { l0: [2, 12, 0.5, 8], x: [0, 25, 1, 15], al: [0.01, 0.1, 0.01, 0.05] },
        lab: { l0: R`\lambda_0`, x: R`\text{observed } x`, al: R`\alpha` },
        sim: R`Suppose $H_0$ is true: simulate 20,000 counts from $\text{Po}(\lambda_0)$ and see what share are at least as large as the observed $x$. The test compares that tail, $P(X \ge x)$, with $\alpha$.`,
        a: R`Share of $H_0$ counts $\ge x$`, b: R`$P(X \ge x)$ when $\lambda = \lambda_0$`,
        run: (v, S) => {
          const N = 20000, top = Math.max(v.x, Math.ceil(v.l0 + 4 * Math.sqrt(v.l0)) + 2), f = new Array(top + 1).fill(0);
          let up = 0;
          for (let i = 0; i < N; i++) { const k = pois(S, v.l0); if (k >= v.x) up++; f[Math.min(k, top)]++; }
          const A = up / N, B = poTail(v.l0, v.x), ks = range(0, top);
          const dec = (p) => (p <= v.al ? R`reject $H_0$` : R`do not reject $H_0$`);
          return { a: A, b: B,
            note: R`Formula: $P(X \ge ${v.x}) = ${fx(B, 4)}$, so ${dec(B)}. A count this large turned up ${pc(A)} of the time under $H_0$, so the simulation says ${dec(A)} too. Near the boundary chance can tip them apart.`,
            fig: cols(ks, ks.map((k) => f[k] / N), ks.map((k) => (k < top ? poPmf(v.l0, k) : poTail(v.l0, top))), (k) => k >= v.x) };
        }, tol: 0.012, mc: true },
      { v: { l0: [1, 12, 0.5, 8], al: [0.01, 0.1, 0.01, 0.05] },
        lab: { l0: R`\lambda_0`, al: R`\alpha` },
        sim: R`The critical region is $X \ge c$, the largest upper tail of $\text{Po}(\lambda_0)$ with probability at most $\alpha$. Simulate 20,000 counts with $H_0$ true and see how often they land in it: that is how often a true $H_0$ is rejected.`,
        a: R`Share of $H_0$ counts in the region`, b: R`$P(X \ge c)$ when $H_0$ is true`,
        run: (v, S) => {
          const c = poCrit(v.l0, v.al), N = 20000, top = Math.max(c, Math.ceil(v.l0 + 4 * Math.sqrt(v.l0)) + 2), f = new Array(top + 1).fill(0);
          let rej = 0;
          for (let i = 0; i < N; i++) { const k = pois(S, v.l0); if (k >= c) rej++; f[Math.min(k, top)]++; }
          const B = poTail(v.l0, c), ks = range(0, top);
          return { a: rej / N, b: B,
            note: R`Critical region $X \ge ${c}$. Its actual significance level is ${pc(B)}, below the nominal ${pc(v.al)}: the next region, $X \ge ${c - 1}$, would have ${pc(poTail(v.l0, c - 1))}, too much.`,
            fig: cols(ks, ks.map((k) => f[k] / N), ks.map((k) => (k < top ? poPmf(v.l0, k) : poTail(v.l0, top))), (k) => k >= c) };
        }, tol: 0.007, mc: true }
    ],

    'fs1-clt': [
      { v: { n: [1, 50, 1, 30], l: [0.5, 5, 0.5, 2.5] },
        lab: { l: R`\lambda` },
        sim: R`Take samples of $n$ values from a Poisson population with mean $\lambda$ (so $\sigma^2 = \lambda$), 2500 samples, and find each sample's mean. The theorem says the means have standard deviation $\frac{\sigma}{\sqrt n}$ and, for large $n$, a normal shape.`,
        a: 'Spread of 2500 sample means', b: R`$\frac{\sigma}{\sqrt n}$`,
        run: (v, S) => {
          const M = 2500, ms = [], se = Math.sqrt(v.l / v.n);
          for (let i = 0; i < M; i++) { let t = 0; for (let j = 0; j < v.n; j++) t += pois(S, v.l); ms.push(t / v.n); }
          const sd = Math.sqrt(S.vari(ms)), inside = ms.filter((m) => Math.abs(m - v.l) <= 1.96 * se).length / M;
          const g = Math.max(1, Math.ceil(se * v.n / 3)), w = g / v.n, lo = Math.max(-0.5 / v.n, v.l - 4.5 * se), i0 = Math.floor((lo * v.n + 0.5) / g), i1 = Math.ceil(((v.l + 4.5 * se) * v.n + 0.5) / g);
          const h = new Array(i1 - i0 + 1).fill(0);
          ms.forEach((m) => { const i = Math.floor((Math.round(m * v.n) + 0.5) / g) - i0; if (i >= 0 && i < h.length) h[i]++; });
          const nd = (x) => Math.exp(-0.5 * Math.pow((x - v.l) / se, 2)) / (se * Math.sqrt(2 * Math.PI));
          return { a: sd, b: se,
            note: R`${pc(inside)} of the means lie within $1.96\frac{\sigma}{\sqrt n}$ of $\lambda$; a normal distribution would have 95%. Small $n\lambda$ leaves the means lumpy and lopsided; raise $n$ and the bell appears.`,
            fig: { x: [(i0 * g - 0.5) / v.n, ((i1 + 1) * g - 0.5) / v.n], polys: h.map((c, i) => { const x0 = ((i0 + i) * g - 0.5) / v.n, y = c / (M * w); return { p: [[x0, 0], [x0 + w, 0], [x0 + w, y], [x0, y]], fill: true, w: 1 }; }),
              fns: [{ f: nd, c: 1 }] } };
        }, tol: 0.045, mc: true }
    ],

    'fs1-chi': [
      { v: { k: [3, 8, 1, 6], n: [50, 300, 10, 60], s: [0, 2, 0.25, 0] },
        lab: { k: R`\text{classes } k`, s: R`\text{unevenness}` },
        sim: R`A spinner has $k$ classes (uneven ones when the third slider is up). Spin it $n$ times, work out $X^2 = \sum\frac{(O - E)^2}{E}$, and repeat 2000 times. Dividing by $E$ makes every class add about 1 on average, less one for the fixed total, so the average is $k - 1$ and the values follow $\chi^2_{k - 1}$.`,
        a: R`Average $X^2$, 2000 experiments`, b: R`$k - 1$`,
        run: (v, S) => {
          const w = range(1, v.k).map((i) => Math.pow(i, v.s)), W = w.reduce((a, b) => a + b, 0), ps = w.map((x) => x / W), E = ps.map((p) => p * v.n), M = 2000, xs = [], O = new Array(v.k);
          let raw = 0;
          for (let e = 0; e < M; e++) {
            O.fill(0);
            for (let j = 0; j < v.n; j++) { let u = S.rand(), i = 0; while (i < v.k - 1 && u >= ps[i]) { u -= ps[i]; i++; } O[i]++; }
            let x2 = 0; for (let i = 0; i < v.k; i++) { const d = O[i] - E[i]; x2 += d * d / E[i]; raw += d * d; }
            xs.push(x2);
          }
          const nu = v.k - 1, cr = chiCrit(nu, 0.05), above = xs.filter((x) => x > cr).length / M, hi = Math.max(cr * 1.5, nu + 4 * Math.sqrt(2 * nu));
          return { a: S.mean(xs), b: nu,
            note: R`${pc(above)} of the experiments gave $X^2$ above $${fx(cr, 3)}$, the 5% point of $\chi^2_{${nu}}$. Without dividing by $E$, $\sum(O - E)^2$ averaged ${fx(raw / M, 1)}, which depends on the class sizes. The gap between the results is chance.`,
            fig: { x: [0, hi], polys: hist(xs, 0, hi, 28), fns: [{ f: (x) => chiPdf(nu, x), c: 1, a: 0.01 }], segs: [{ x1: cr, y1: 0, x2: cr, y2: chiPdf(nu, cr) * 3 + 0.02, c: 2, d: true }] } };
        }, tol: 0.09, mc: true },
      { v: { k: [3, 6, 1, 5], m: [0, 1, 1, 1], p: [0.4, 0.6, 0.05, 0.5] },
        lab: { k: R`\text{classes } k`, m: R`\text{parameters estimated}` },
        sim: R`Data come from $B(k - 1, p)$, giving $k$ classes. Test the binomial model on 300 values, either with the true $p$ or with $p$ estimated from the data, and repeat 2000 times. The average $X^2$ is the number of degrees of freedom: $k - 1$, less one for the estimate.`,
        a: R`Average $X^2$, 2000 experiments`, b: R`$\nu = k - 1 - m$`,
        run: (v, S) => {
          const t = v.k - 1, n = 300, M = 2000, ps = range(0, t).map((i) => biPmf(t, v.p, i)), O = new Array(v.k), xs = [];
          for (let e = 0; e < M; e++) {
            O.fill(0);
            for (let j = 0; j < n; j++) { let u = S.rand(), i = 0; while (i < t && u >= ps[i]) { u -= ps[i]; i++; } O[i]++; }
            const q = v.m ? O.reduce((s, o, i) => s + o * i, 0) / (n * t) : v.p;
            let x2 = 0; for (let i = 0; i <= t; i++) { const E = n * biPmf(t, q, i); x2 += (O[i] - E) * (O[i] - E) / E; }
            xs.push(x2);
          }
          const nu = t - v.m, A = S.mean(xs);
          return { a: A, b: nu, ok: Math.abs(A - nu) <= 0.3,
            note: v.m ? R`Fitting $p$ to the data pulls the expected frequencies towards the observed ones, so $X^2$ comes out smaller: about one less on average. Forgetting it would predict ${t}, a whole 1 too many.` : R`With the true $p$ there is nothing estimated: only the fixed total costs a degree of freedom. Set the second slider to 1 and watch the average drop by 1.`,
            fig: { x: [0, nu + 5 * Math.sqrt(2 * nu) + 2], polys: hist(xs, 0, nu + 5 * Math.sqrt(2 * nu) + 2, 26), fns: [{ f: (x) => chiPdf(nu, x), c: 1, a: nu < 2 ? 0.08 : 0.01 }] } };
        }, mc: true, dp: 3 },
      { v: { r: [10, 90, 1, 40], c: [10, 90, 1, 60], N: [100, 200, 10, 100] },
        lab: { r: R`\text{row total}`, c: R`\text{column total}`, N: R`\text{grand total}` },
        sim: R`$N$ people: a row total of them are in row 1, a column total in column 1, and the two are matched up at random (independence). Repeat 4000 times and average the count in the top left cell. The formula says $\frac{\text{row total} \times \text{column total}}{\text{grand total}}$.`,
        a: 'Average count, 4000 random tables', b: R`$\frac{\text{row} \times \text{column}}{\text{grand total}}$`,
        run: (v, S) => {
          const M = 4000; let tot = 0;
          for (let e = 0; e < M; e++) { let left = v.N, inC = v.c, k = 0; for (let i = 0; i < v.r; i++) { if (S.rand() * left < inC) { k++; inC--; } left--; } tot += k; }
          const A = tot / M, B = v.r * v.c / v.N;
          const cell = [[A, v.r - A], [v.c - A, v.N - v.r - v.c + A]], ex = [[B, v.r - B], [v.c - B, v.N - v.r - v.c + B]], txt = [];
          for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { txt.push({ x: j + 0.5, y: 1.62 - i, s: 'sim ' + cell[i][j].toFixed(1) }, { x: j + 0.5, y: 1.32 - i, s: 'E = ' + fx(ex[i][j], 2), c: 1 }); }
          txt.push({ x: 2.4, y: 1.5, s: String(v.r), c: 5 }, { x: 2.4, y: 0.5, s: String(v.N - v.r), c: 5 }, { x: 0.5, y: -0.3, s: String(v.c), c: 5 }, { x: 1.5, y: -0.3, s: String(v.N - v.c), c: 5 }, { x: 2.4, y: -0.3, s: String(v.N), c: 5 });
          return { a: A, b: B,
            note: R`Row 1 holds $\frac{${v.r}}{${v.N}}$ of everyone, so under independence it should hold that share of column 1's ${v.c}. The gap is chance.`,
            fig: { x: [-0.3, 2.8], y: [-0.55, 2.15], axes: false, polys: [{ p: [[0, 0], [2, 0], [2, 2], [0, 2]], c: 5 }, { p: [[0, 1], [1, 1], [1, 2], [0, 2]], c: 0, fill: true }],
              segs: [{ x1: 1, y1: 0, x2: 1, y2: 2, c: 5 }, { x1: 0, y1: 1, x2: 2, y2: 1, c: 5 }], text: txt } };
        }, tol: 0.04, mc: true, dp: 3 }
    ],

    'fs1-pgf': [
      { v: { n: [1, 6, 1, 3], p: [0.1, 0.9, 0.05, 0.5], t: [0, 1.5, 0.05, 0.5] },
        sim: R`$X \sim B(n, p)$, the heads in $n$ biased coin tosses. Toss 6000 times over and average $t^X$: that is $E(t^X)$, measured. The formula puts each probability in front of its own power of $t$: $\sum P(X = x)\,t^x$.`,
        a: R`Average of $t^X$, 6000 runs`, b: R`$\sum P(X = x)\,t^x$`,
        run: (v, S) => {
          const N = 6000, xs = [];
          for (let i = 0; i < N; i++) { let k = 0; for (let j = 0; j < v.n; j++) if (S.rand() < v.p) k++; xs.push(k); }
          const G = (t) => S.sum(0, v.n, (x) => biPmf(v.n, v.p, x) * Math.pow(t, x)), m = (t) => S.mean(xs.map((x) => Math.pow(t, x)));
          const ts = range(0, 15).map((i) => i / 10);
          return { a: m(v.t), b: G(v.t),
            note: R`The blue points are averages of $t^X$ over the same 6000 runs; the gold curve is $G(t)$. At $t = 1$ both are 1. The small gaps are chance.`,
            fig: { x: [-0.05, 1.6], fns: [{ f: G, c: 1, a: 0, b: 1.55 }], pts: ts.map((t) => ({ x: t, y: m(t), r: 3 })).concat([{ x: v.t, y: m(v.t), c: 2, r: 5 }]) } };
        }, tol: 0.018, mc: true },
      { v: { n: [0, 6, 1, 3], p: [0.1, 0.9, 0.05, 0.5], l: [0.5, 5, 0.5, 1] },
        lab: { l: R`\lambda` },
        sim: R`$X$ is the heads in $n$ coin tosses plus a Poisson count with mean $\lambda$, so $G(t) = (1 - p + pt)^n e^{\lambda(t - 1)}$. Work out the mean and variance from the probabilities themselves, and compare with $G'(1)$ and $G''(1) + G'(1) - G'(1)^2$, measured from the curve.`,
        a: 'From the probabilities', b: R`From $G'(1)$ and $G''(1)$`,
        run: (v, S) => {
          const K = Math.ceil(v.l + 12 * Math.sqrt(v.l) + 15), P = new Array(v.n + K + 1).fill(0);
          for (let j = 0; j <= v.n; j++) for (let i = 0; i <= K; i++) P[i + j] += biPmf(v.n, v.p, j) * poPmf(v.l, i);
          const m = P.reduce((s, q, k) => s + k * q, 0), va = P.reduce((s, q, k) => s + (k - m) * (k - m) * q, 0);
          const G = (t) => Math.pow(1 - v.p + v.p * t, v.n) * Math.exp(v.l * (t - 1)), g1 = S.slope(G, 1), g2 = S.slope2(G, 1), vb = g2 + g1 - g1 * g1;
          return { a: R`$E = ${fx(m)}$, $\text{Var} = ${fx(va)}$`, b: R`$E = ${fx(g1)}$, $\text{Var} = ${fx(vb)}$`,
            ok: Math.abs(m - g1) < 1e-5 * Math.max(1, g1) && Math.abs(va - vb) < 1e-5 * Math.max(1, vb),
            note: R`$G'(1) = ${fx(g1)}$ is the gradient of the dashed tangent at $t = 1$, and $G''(1) = ${fx(g2)}$, measured from tiny chords.`,
            fig: { x: [0, 1.3], fns: [{ f: G, c: 1 }, { f: (t) => 1 + g1 * (t - 1), c: 5, d: true, a: 0.6 }], pts: [{ x: 1, y: 1, c: 2 }] } };
        }, dp: 4 }
    ],

    'fs1-quality': [
      { v: { n: [5, 30, 1, 10], p0: [0.2, 0.8, 0.05, 0.5], c: [1, 30, 1, 8] },
        lab: { p0: R`p \text{ in } H_0`, c: R`\text{reject when } X \ge c` },
        sim: R`$H_0$ is true: $X \sim B(n, p)$ with the $p$ of $H_0$. Run the experiment 10,000 times and see how often the test rejects $H_0$ (lands in $X \ge c$). That is the chance of a Type I error, and the formula says it is $P(X \ge c)$ worked out under $H_0$.`,
        a: R`Share of wrong rejections`, b: R`$P(X \ge c)$ under $H_0$`,
        run: (v, S) => {
          const c = Math.min(v.c, v.n), N = 10000, f = new Array(v.n + 1).fill(0);
          let rej = 0;
          for (let i = 0; i < N; i++) { let k = 0; for (let j = 0; j < v.n; j++) if (S.rand() < v.p0) k++; f[k]++; if (k >= c) rej++; }
          const B = S.sum(c, v.n, (k) => biPmf(v.n, v.p0, k)), ks = range(0, v.n);
          return { a: rej / N, b: B,
            note: R`Rejecting when $X \ge ${c}$${c < v.c ? R` (the region cannot go beyond $n = ${v.n}$)` : ''}: every rejection here is a mistake, because $H_0$ is true. The gap is chance.`,
            fig: cols(ks, ks.map((k) => f[k] / N), ks.map((k) => biPmf(v.n, v.p0, k)), (k) => k >= c) };
        }, tol: 0.02, mc: true },
      { v: { l0: [2, 10, 0.5, 4], l1: [1, 15, 0.5, 7], al: [0.01, 0.1, 0.01, 0.05] },
        lab: { l0: R`\lambda \text{ in } H_0`, l1: R`\text{true } \lambda`, al: R`\alpha` },
        sim: R`A test of $H_0: \lambda = \lambda_0$ rejects for $X \ge c$. Let the true mean be $\lambda$, simulate 10,000 counts and see how often the test rejects: that is its power. The formula works out $P(X \ge c)$ at the true value.`,
        a: 'Share of rejections at the true $\\lambda$', b: R`$1 - P(\text{Type II})$`,
        run: (v, S) => {
          const c = poCrit(v.l0, v.al), N = 10000;
          let rej = 0;
          for (let i = 0; i < N; i++) if (pois(S, v.l1) >= c) rej++;
          const pw = (l) => poTail(l, c), A = rej / N, B = pw(v.l1);
          return { a: A, b: B,
            note: R`Critical region $X \ge ${c}$. At $\lambda = ${v.l1}$ the chance of a Type II error is ${pc(1 - B)}. The gold curve is the power function; it starts at the size, ${pc(pw(v.l0))}, at $\lambda_0$.`,
            fig: { x: [0, 16], y: [-0.05, 1.08], fns: [{ f: pw, c: 1, a: 0.05 }], segs: [{ x1: v.l0, y1: 0, x2: v.l0, y2: 1, c: 5, d: true }],
              pts: [{ x: v.l1, y: A, c: 2, r: 5 }, { x: v.l0, y: pw(v.l0), c: 0 }] } };
        }, tol: 0.02, mc: true }
    ]
  });
})();
