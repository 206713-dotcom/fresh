/* Elements — Prove it simulations: A Level Mathematics · Statistics Year 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const rects = (h, x0, w, c) => h.map((y, i) => ({ p: [[x0 + i * w, 0], [x0 + (i + 1) * w, 0], [x0 + (i + 1) * w, y], [x0 + i * w, y]], c, fill: true, w: 1 }));
  /* within 4.5 standard errors of a proportion b, from n trials (the gap is chance) */
  const near = (a, b, n) => Math.abs(a - b) <= 4.5 * Math.sqrt(Math.max(b * (1 - b), 0) / n) + 1.5 / n;
  const phi = (z) => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI);
  EL.prove.add({
    'ma-corr': [
      { v: { n: [5, 30, 1, 10], al: [0.01, 0.1, 0.005, 0.05] },
        lab: { al: R`\alpha` },
        sim: R`Make 2000 samples of $n$ pairs with no correlation at all ($\rho = 0$) and work out $r$ for each. How often does $r$ beat the critical value? The critical value comes from the exact distribution of $r$ when $\rho = 0$, which is what the tables list; it should be beaten a fraction $\alpha$ of the time.`,
        a: R`Fraction with $r > $ critical value`, b: R`$\alpha$`, mc: true, dp: 4,
        run: (v, S) => {
          const f = (r) => Math.pow(Math.max(0, 1 - r * r), (v.n - 4) / 2), Z = S.area(f, -1, 1, 2000), tail = (c) => S.area(f, c, 1, 600) / Z;
          let lo = 0, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (tail(m) > v.al) lo = m; else hi = m; }
          const cv = (lo + hi) / 2, T = 2000, x = new Array(v.n), y = new Array(v.n), bins = 40, h = new Array(bins).fill(0); let k = 0;
          for (let t = 0; t < T; t++) {
            let sx = 0, sy = 0;
            for (let i = 0; i < v.n; i++) { x[i] = S.normal(); y[i] = S.normal(); sx += x[i]; sy += y[i]; }
            const mx = sx / v.n, my = sy / v.n; let sxy = 0, sxx = 0, syy = 0;
            for (let i = 0; i < v.n; i++) { const p = x[i] - mx, q = y[i] - my; sxy += p * q; sxx += p * p; syy += q * q; }
            const r = sxy / Math.sqrt(sxx * syy); if (r > cv) k++; h[Math.min(bins - 1, Math.floor((r + 1) / 2 * bins))]++;
          }
          const a = k / T, dens = h.map((c) => c / T / (2 / bins)), top = Math.max(...dens, f(0) / Z);
          return { a, b: v.al, ok: near(a, v.al, T),
            note: R`Critical value for $n = ${v.n}$: ${cv.toFixed(4)}. ${k} of 2000 uncorrelated samples beat it: chance alone, at the rate $\alpha$.`,
            fig: { x: [-1.05, 1.05], y: [0, top * 1.15], polys: rects(dens, -1, 2 / bins, 5), fns: [{ f: (r) => f(r) / Z, c: 1, a: -1, b: 1 }], shade: [{ f: (r) => f(r) / Z, a: cv, b: 1, c: 2 }], segs: [{ x1: cv, y1: 0, x2: cv, y2: top, c: 2, w: 2.5 }] } };
        } },
      { v: { a: [0.5, 20, 0.5, 3], b: [0.2, 3, 0.05, 1.5] },
        sim: R`Plot $\log y$ against $x$ for eleven points on $y = ab^x$, $x = 0, 1, \dots, 10$. They lie on a straight line: measure its gradient and intercept from the points and compare them with $\log b$ and $\log a$ (logs to base 10).`,
        a: 'Gradient measured from the points', b: R`$\log b$`,
        run: (v) => {
          const xs = Array.from({ length: 11 }, (_, i) => i), ly = xs.map((x) => Math.log10(v.a * Math.pow(v.b, x)));
          const mx = 5, my = ly.reduce((p, q) => p + q, 0) / 11, sxy = xs.reduce((s, x, i) => s + (x - mx) * (ly[i] - my), 0), sxx = 110;
          const m = sxy / sxx, c = my - m * mx;
          return { a: m, b: Math.log10(v.b), ok: Math.abs(m - Math.log10(v.b)) < 1e-9 && Math.abs(c - Math.log10(v.a)) < 1e-9,
            note: R`Intercept ${c.toFixed(4)} measured; $\log a = ${Math.log10(v.a).toFixed(4)}$.`,
            fig: { x: [-0.5, 10.5], fns: [{ f: (x) => Math.log10(v.a) + x * Math.log10(v.b), c: 1 }], pts: xs.map((x, i) => ({ x, y: ly[i], c: 0 })) } };
        } }
    ],
    'ma-condprob': [
      { v: { t: [2, 12, 1, 9], k: [1, 6, 1, 5] },
        sim: R`Roll two dice 20 000 times. $B$: the total is at least $t$; $A$: the first die shows at least $k$. Keep only the rolls where $B$ happened and count how many also have $A$. Compare with $\frac{P(A \cap B)}{P(B)}$, from the 36 equally likely outcomes.`,
        a: R`Share of $B$ rolls with $A$`, b: R`$\frac{P(A \cap B)}{P(B)}$`, mc: true,
        run: (v, S) => {
          let nB = 0, nAB = 0, cB = 0, cAB = 0;
          for (let i = 0; i < 20000; i++) { const d1 = S.int(1, 6), d2 = S.int(1, 6); if (d1 + d2 >= v.t) { nB++; if (d1 >= v.k) nAB++; } }
          const polys = [];
          for (let d1 = 1; d1 <= 6; d1++) for (let d2 = 1; d2 <= 6; d2++) {
            const B = d1 + d2 >= v.t, AB = B && d1 >= v.k; if (B) cB++; if (AB) cAB++;
            polys.push({ p: [[d1 - 0.45, d2 - 0.45], [d1 + 0.45, d2 - 0.45], [d1 + 0.45, d2 + 0.45], [d1 - 0.45, d2 + 0.45]], c: AB ? 2 : B ? 1 : d1 >= v.k ? 0 : 5, fill: AB || B, w: 1 });
          }
          const a = nB ? nAB / nB : 0, b = (cAB / 36) / (cB / 36);
          return { a, b, ok: near(a, b, Math.max(1, nB)),
            note: R`$B$ is the gold and pink squares (${cB} of 36); $A \cap B$ is the pink (${cAB}). ${nB} of the 20 000 rolls were in $B$. The small gap is chance.`,
            fig: { x: [0.3, 6.7], y: [0.3, 6.7], eq: true, axes: false, polys, text: [{ x: 3.5, y: 0.05, s: 'first die', c: 5 }] } };
        } },
      { v: { r: [1, 10, 1, 4], gr: [1, 10, 1, 6] },
        lab: { gr: 'g' },
        sim: R`A bag holds $r$ red and $g$ green counters. Take two without replacement, 20 000 times, and count how often both are red. Compare with $P(\text{red first}) \times P(\text{red second} \mid \text{red first}) = \frac{r}{r + g} \times \frac{r - 1}{r + g - 1}$.`,
        a: 'Fraction of draws with two reds', b: R`$P(A)\,P(B \mid A)$`, mc: true,
        run: (v, S) => {
          const N = v.r + v.gr, n = 20000; let k = 0, k1 = 0;
          for (let i = 0; i < n; i++) { const a = S.rand() * N < v.r; if (a) { k1++; if (S.rand() * (N - 1) < v.r - 1) k++; } }
          const pA = v.r / N, pBA = (v.r - 1) / (N - 1), b = pA * pBA, a = k / n;
          return { a, b, ok: near(a, b, n),
            note: R`Red first in ${k1} draws; of those, red again in ${k}: ${(k1 ? k / k1 : 0).toFixed(3)}, near $\frac{r - 1}{r + g - 1} = ${pBA.toFixed(3)}$. The small gap is chance.`,
            fig: { x: [-0.3, 3.4], y: [-2, 2], axes: false,
              segs: [{ x1: 0, y1: 0, x2: 1.4, y2: 1, c: 2, w: 3 }, { x1: 0, y1: 0, x2: 1.4, y2: -1, c: 3 }, { x1: 1.4, y1: 1, x2: 2.8, y2: 1.5, c: 2, w: 3 }, { x1: 1.4, y1: 1, x2: 2.8, y2: 0.5, c: 3 }, { x1: 1.4, y1: -1, x2: 2.8, y2: -0.5, c: 2 }, { x1: 1.4, y1: -1, x2: 2.8, y2: -1.5, c: 3 }],
              text: [{ x: 0.6, y: 0.75, s: `${v.r}/${N}`, c: 2 }, { x: 0.6, y: -0.8, s: `${v.gr}/${N}`, c: 3 }, { x: 2.05, y: 1.55, s: `${v.r - 1}/${N - 1}`, c: 2 }, { x: 2.05, y: 0.45, s: `${v.gr}/${N - 1}`, c: 3 }, { x: 2.05, y: -0.45, s: `${v.r}/${N - 1}`, c: 2 }, { x: 2.05, y: -1.6, s: `${v.gr - 1}/${N - 1}`, c: 3 }, { x: 3.15, y: 1.45, s: 'RR', c: 2 }, { x: 3.15, y: -1.6, s: 'GG', c: 3 }] } };
        } }
    ],
    'ma-normal': [
      { v: { mu: [-20, 100, 1, 50], s: [0.5, 20, 0.5, 10], x: [-40, 160, 1, 62] },
        lab: { mu: R`\mu`, s: R`\sigma` },
        sim: R`Add up the area under the curve of $X \sim N(\mu, \sigma^2)$ up to $x$, in thin strips. Then work out $z = \frac{x - \mu}{\sigma}$ and add up the area under the standard normal curve up to $z$. The two areas match.`,
        a: R`$P(X < x)$, area under $X$'s curve`, b: R`$P(Z < z)$, area under $Z$'s curve`,
        run: (v, S) => {
          const fX = (t) => Math.exp(-0.5 * ((t - v.mu) / v.s) ** 2) / (v.s * Math.sqrt(2 * Math.PI)), z = (v.x - v.mu) / v.s;
          const lo = v.mu - 12 * v.s, hiX = Math.min(Math.max(v.x, lo), v.mu + 12 * v.s), zz = Math.min(Math.max(z, -12), 12);
          const a = S.area(fX, lo, hiX, 4000), b = S.area(phi, -12, zz, 4000);
          return { a, b, note: R`$z = ${z.toFixed(3)}$: $x$ is that many standard deviations from the mean.`,
            fig: { x: [v.mu - 4 * v.s, v.mu + 4 * v.s], fns: [{ f: fX }], shade: [{ f: fX, a: v.mu - 4 * v.s, b: Math.min(Math.max(v.x, v.mu - 4 * v.s), v.mu + 4 * v.s), c: 0 }], segs: [{ x1: v.mu, y1: 0, x2: v.mu, y2: fX(v.mu), c: 5, d: true }] } };
        }, tol: 1e-7 },
      { v: { mu: [0, 100, 5, 50], s: [1, 20, 1, 10], n: [1, 30, 1, 10] },
        lab: { mu: R`\mu`, s: R`\sigma` },
        sim: R`Take 4000 samples of size $n$ from $N(\mu, \sigma^2)$ and work out each sample's mean. Find the variance of those 4000 means and compare it with $\frac{\sigma^2}{n}$. The gold curve is $N\left(\mu, \frac{\sigma^2}{n}\right)$; the grey one is the population.`,
        a: 'Variance of 4000 sample means', b: R`$\frac{\sigma^2}{n}$`, mc: true,
        run: (v, S) => {
          const T = 4000, ms = new Array(T);
          for (let t = 0; t < T; t++) { let s = 0; for (let i = 0; i < v.n; i++) s += v.mu + v.s * S.normal(); ms[t] = s / v.n; }
          const m = S.mean(ms), a = ms.reduce((p, q) => p + (q - m) ** 2, 0) / (T - 1), b = v.s * v.s / v.n;
          const bins = 40, lo = v.mu - 4 * v.s, w = 8 * v.s / bins, h = new Array(bins).fill(0);
          ms.forEach((x) => { const i = Math.floor((x - lo) / w); if (i >= 0 && i < bins) h[i]++; });
          const sd = Math.sqrt(b), g = (x) => phi((x - v.mu) / sd) / sd, P = (x) => phi((x - v.mu) / v.s) / v.s;
          return { a, b, ok: Math.abs(a - b) <= 4.5 * b * Math.sqrt(2 / (T - 1)),
            note: R`The means average ${m.toFixed(3)}, near $\mu$; their spread is $\frac{1}{\sqrt n}$ of the population's. The small gap is chance.`,
            fig: { x: [lo, v.mu + 4 * v.s], polys: rects(h.map((c) => c / T / w), lo, w, 0), fns: [{ f: g, c: 1 }, { f: P, c: 5 }] } };
        } }
    ]
  });
})();
