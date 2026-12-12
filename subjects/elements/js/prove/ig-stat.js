/* Elements — Prove it simulations: Cambridge IGCSE 0580 · Statistics. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const n1 = (x) => x.toFixed(1);
  /* the ternary search for the lowest point of a valley-shaped function on [a, b] */
  const valley = (f, a, b) => { for (let i = 0; i < 90; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (f(m1) < f(m2)) b = m2; else a = m1; } return (a + b) / 2; };
  EL.prove.add({
    'ig-averages': [
      { v: { f1: [1, 20, 1, 4], f2: [0, 20, 1, 9], f3: [0, 20, 1, 6], f4: [0, 20, 1, 3] },
        lab: { f1: R`f \text{ for } x = 1`, f2: R`f \text{ for } x = 2`, f3: R`f \text{ for } x = 3`, f4: R`f \text{ for } x = 4` },
        sim: R`A frequency table of the number of pets owned. Write out every single answer in a long list, add them all up and divide by how many there are. The formula works from the table: $\bar x = \frac{\sum fx}{\sum f}$.`,
        a: 'Mean of the full list', b: R`$\frac{\sum fx}{\sum f}$`,
        run: (v) => {
          const F = [v.f1, v.f2, v.f3, v.f4], list = [];
          F.forEach((f, i) => { for (let k = 0; k < f; k++) list.push(i + 1); });
          let tot = 0; list.forEach((x) => { tot += x; });
          const sfx = F.reduce((s, f, i) => s + f * (i + 1), 0), sf = F.reduce((s, f) => s + f, 0), pts = [];
          F.forEach((f, i) => { for (let k = 0; k < f; k++) pts.push({ x: i + 1, y: k + 0.5, r: 3.5, c: 0 }); });
          return { a: tot / list.length, b: sfx / sf, note: R`The list has $${list.length}$ answers adding up to $${tot}$.`,
            fig: { x: [0.3, 4.7], y: [0, 21], pts, segs: [{ x1: sfx / sf, y1: 0, x2: sfx / sf, y2: 20.5, c: 1, d: true }], text: [{ x: sfx / sf, y: 20.8, s: 'mean', c: 1 }] } };
        } },
      { v: { k: [2, 12, 1, 4], o: [0, 100, 5, 40] },
        lab: { k: R`n = 4k + 3`, o: R`\text{outlier}` },
        sim: R`Make a random set of $n$ marks, find $Q_1$ and $Q_3$ from their positions and subtract. Then drag the top and bottom marks far out by the outlier slider, cross off the lowest and highest quarter, and measure the range of the middle half that is left.`,
        a: 'Range of the middle half, with outliers', b: R`$Q_3 - Q_1$ of the original`,
        run: (v, S) => {
          const n = 4 * v.k + 3, x = S.range(1, n).map(() => S.int(20, 60)).sort((p, q) => p - q);
          const Q1 = x[(n + 1) / 4 - 1], Q3 = x[3 * (n + 1) / 4 - 1];
          const y = x.slice(); y[0] -= v.o; y[n - 1] += v.o;
          const mid = y.slice().sort((p, q) => p - q).slice(v.k, n - v.k), r = mid[mid.length - 1] - mid[0];
          const pts = y.map((t, i) => ({ x: t, y: 1, r: 3, c: i >= v.k && i < n - v.k ? 1 : 5 })), seen = {};
          pts.forEach((p) => { seen[p.x] = (seen[p.x] || 0) + 1; p.y = seen[p.x] * 0.6; });
          return { a: r, b: Q3 - Q1, note: R`The range went from $${x[n - 1] - x[0]}$ to $${y[n - 1] - y[0]}$, but the middle half did not move: $Q_1 = ${Q1}$, $Q_3 = ${Q3}$.`,
            fig: { x: [Math.min(-45, y[0] - 5), Math.max(125, y[n - 1] + 5)], y: [-1, 6], pts, segs: [{ x1: Q1, y1: 0, x2: Q3, y2: 0, c: 1, w: 4 }] } };
        } }
    ],
    'ig-charts': [
      { v: { f1: [1, 30, 1, 12], f2: [1, 30, 1, 7], f3: [1, 30, 1, 15], f4: [1, 30, 1, 6] },
        lab: { f1: R`\text{blue}`, f2: R`\text{gold}`, f3: R`\text{pink}`, f4: R`\text{green}` },
        sim: R`Scatter $31\,000$ evenly spaced dots over a circle. Sweep a line round from the top until the blue slice holds the blue category's share of the dots, and read its angle. The formula says the angle is $\frac{\text{frequency}}{\text{total}} \times 360^\circ$.`,
        a: 'Angle of the blue slice, by the dots', b: R`$\frac{\text{frequency}}{\text{total}} \times 360^\circ$`,
        run: (v) => {
          const F = [v.f1, v.f2, v.f3, v.f4], T = F.reduce((s, x) => s + x, 0), ang = [];
          for (let i = 0; i < 200; i++) for (let j = 0; j < 200; j++) { const x = -1 + (i + 0.5) / 100, y = -1 + (j + 0.5) / 100; if (x * x + y * y <= 1) { let a = Math.atan2(x, y) * 180 / Math.PI; if (a < 0) a += 360; ang.push(a); } }
          ang.sort((p, q) => p - q);
          const k = Math.round(ang.length * v.f1 / T), meas = (ang[k - 1] + ang[Math.min(k, ang.length - 1)]) / 2, f = v.f1 / T * 360;
          let c0 = 0; const polys = F.map((fq, i) => { const a0 = c0, a1 = c0 + fq / T * 360; c0 = a1; const p = [[0, 0]]; for (let s = 0; s <= 30; s++) { const t = (a0 + (a1 - a0) * s / 30) * Math.PI / 180; p.push([Math.sin(t), Math.cos(t)]); } return { p, c: i, fill: true }; });
          const mt = meas * Math.PI / 180, dots = [];
          for (let i = 0; i < 40; i++) for (let j = 0; j < 40; j++) { const x = -1 + (i + 0.5) / 20, y = -1 + (j + 0.5) / 20; if (x * x + y * y <= 1) { let a = Math.atan2(x, y) * 180 / Math.PI; if (a < 0) a += 360; dots.push([x, y, a < meas ? 4 : 5]); } }
          return { a: meas, b: f, ok: Math.abs(meas - f) <= 0.5,
            note: R`The dots give the angle to within about $0.5^\circ$ (here $${(meas - f).toFixed(2)}^\circ$ out). The gold slice works the same way: $${(v.f2 / T * 360).toFixed(1)}^\circ$.`,
            fig: { eq: true, axes: false, x: [-1.2, 1.2], y: [-1.2, 1.2], polys, dots, segs: [{ x1: 0, y1: 0, x2: 1.15 * Math.sin(mt), y2: 1.15 * Math.cos(mt), c: 4, d: true }] } };
        }, dp: 2 },
      { v: { m: [-3, 3, 0.25, 1.5], c: [-5, 5, 0.5, 2], s: [0.2, 3, 0.2, 1.2], x: [-4, 14, 0.5, 6] },
        lab: { m: R`\text{trend } m`, c: R`\text{trend } c`, s: R`\text{scatter}`, x: R`x \text{ to estimate at}` },
        sim: R`Scatter 20 points around a trend. Try lines, again and again, closing in on the one whose points are nearest (the smallest total of squared gaps), and read off its height at $x$. The formula uses the best-fit $m$ and $c$: $y = mx + c$.`,
        a: 'Best line found by trying lines', b: R`$y = mx + c$, best $m$ and $c$`,
        run: (v, S) => {
          const P = S.range(1, 20).map(() => { const x = 10 * S.rand(); return [x, v.m * x + v.c + v.s * S.normal()]; });
          const err = (m, c) => P.reduce((s, p) => s + (p[1] - m * p[0] - c) ** 2, 0);
          const bestC = (m) => valley((c) => err(m, c), -60, 60), m1 = valley((m) => err(m, bestC(m)), -10, 10), c1 = bestC(m1);
          const xb = S.mean(P.map((p) => p[0])), yb = S.mean(P.map((p) => p[1]));
          const m2 = P.reduce((s, p) => s + (p[0] - xb) * (p[1] - yb), 0) / P.reduce((s, p) => s + (p[0] - xb) ** 2, 0), c2 = yb - m2 * xb;
          const out = v.x < 0 || v.x > 10;
          return { a: m1 * v.x + c1, b: m2 * v.x + c2,
            note: R`The best line is $y = ${m2.toFixed(2)}x ${c2 < 0 ? '-' : '+'} ${Math.abs(c2).toFixed(2)}$. ${out ? 'This $x$ is outside the data (extrapolation), so the estimate may be unreliable.' : 'This $x$ is inside the data, so the estimate is sensible.'}`,
            fig: { x: [-5, 15], pts: P.map((p) => ({ x: p[0], y: p[1], r: 3, c: 5 })).concat([{ x: v.x, y: m2 * v.x + c2, c: out ? 2 : 1, r: 5 }]), fns: [{ f: (x) => m1 * x + c1 }], segs: [{ x1: v.x, y1: 0, x2: v.x, y2: m2 * v.x + c2, c: out ? 2 : 1, d: true }] } };
        }, tol: 1e-6, dp: 3 }
    ],
    'ig-cumfreq': [
      { v: { n: [100, 2000, 100, 400], s: [8, 18, 1, 12] },
        lab: { n: 'n', s: R`\text{spread}` },
        sim: R`Take $n$ random marks, group them in classes of 5 and draw the cumulative frequency curve. Read across at $\frac n2$, $\frac n4$ and $\frac{3n}{4}$ to estimate the median, $Q_1$ and $Q_3$, and compare them with the exact values from the sorted raw marks.`,
        a: R`Median, $Q_1$, $Q_3$ of the raw data`, b: 'Read from the curve',
        run: (v, S) => {
          const x = S.range(1, v.n).map(() => Math.min(99.99, Math.max(0, 50 + v.s * S.normal()))).sort((p, q) => p - q);
          const at = (p) => { const h = p * v.n; return h % 1 === 0 ? (x[h - 1] + x[h]) / 2 : x[Math.ceil(h) - 1]; };
          const cf = [0]; for (let b = 5; b <= 100; b += 5) cf.push(x.filter((t) => t < b).length);
          const read = (h) => { let i = 0; while (cf[i + 1] < h) i++; return 5 * i + 5 * (h - cf[i]) / (cf[i + 1] - cf[i]); };
          const A = [0.5, 0.25, 0.75].map(at), B = [0.5, 0.25, 0.75].map((p) => read(p * v.n));
          return { a: A.map(n1).join(', '), b: B.map(n1).join(', '), ok: A.every((t, i) => Math.abs(t - B[i]) <= 1.5),
            note: R`Grouping loses detail, so the curve only estimates: here it is out by at most $${Math.max(...A.map((t, i) => Math.abs(t - B[i]))).toFixed(2)}$ marks (within $1.5$ for samples this size).`,
            fig: { x: [0, 100], y: [0, v.n * 1.05], polys: [{ p: cf.map((c, i) => [5 * i, c]), open: true }],
              segs: [0.25, 0.5, 0.75].map((p, i) => [{ x1: 0, y1: p * v.n, x2: B[[1, 0, 2][i]], y2: p * v.n, c: 1, d: true }, { x1: B[[1, 0, 2][i]], y1: p * v.n, x2: B[[1, 0, 2][i]], y2: 0, c: 1, d: true }]).flat() } };
        }, mc: true }
    ],
    'ig-histo': [
      { v: { L: [20, 70, 1, 40], w: [1, 20, 1, 8] },
        lab: { L: R`\text{class starts at}`, w: R`\text{class width}` },
        sim: R`Take 500 random marks and look at the class from $L$ to $L + w$. Split it into strips one mark wide, count the marks in each strip, and average the counts. The formula says the frequency per unit is $\frac{\text{frequency}}{\text{class width}}$.`,
        a: 'Average count per one-mark strip', b: R`$\frac{\text{frequency}}{\text{class width}}$`,
        run: (v, S) => {
          const x = S.range(1, 500).map(() => 50 + 15 * S.normal());
          const sub = S.range(0, v.w - 1).map((i) => x.filter((t) => t >= v.L + i && t < v.L + i + 1).length);
          const freq = x.filter((t) => t >= v.L && t < v.L + v.w).length, fd = freq / v.w;
          const polys = sub.map((c, i) => ({ p: [[v.L + i, 0], [v.L + i + 1, 0], [v.L + i + 1, c], [v.L + i, c]], c: 5, fill: true, w: 1 }));
          polys.push({ p: [[v.L, 0], [v.L + v.w, 0], [v.L + v.w, fd], [v.L, fd]], c: 0, w: 2.5 });
          return { a: sub.reduce((s, c) => s + c, 0) / v.w, b: fd, note: R`$${freq}$ marks lie in the class. The bar's area, $${fd.toFixed(2)} \times ${v.w}$, is the frequency.`,
            fig: { x: [v.L - 2, v.L + v.w + 2], y: [0, Math.max(...sub, fd) * 1.15 + 1], polys } };
        }, dp: 3 }
    ]
  });
})();
