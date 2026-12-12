/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Statistics. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const ord = (k) => k + ([11, 12, 13].includes(k % 100) ? 'th' : ['th', 'st', 'nd', 'rd'][k % 10] || 'th');
  const n2 = (x) => String(+x.toFixed(2)).replace('-', '−');
  /* a small seeded generator, so that a "data set" slider gives the same data every time */
  const gen = (seed) => { let a = seed * 2654435761 >>> 0; return () => { a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  /* the ternary search for the lowest point of a valley-shaped function on [a, b] */
  const valley = (f, a, b) => { for (let i = 0; i < 90; i++) { const m1 = a + (b - a) / 3, m2 = b - (b - a) / 3; if (f(m1) < f(m2)) b = m2; else a = m1; } return (a + b) / 2; };
  /* points scattered around a trend, from a data-set number */
  const cloud = (set, m, c, s) => { const g = gen(set), P = []; for (let i = 0; i < 16; i++) { const x = 1 + 9 * g(); let u = 0; while (!u) u = g(); P.push([x, m * x + c + s * Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * g())]); } return P; };
  const lsq = (P) => { const xb = P.reduce((s, p) => s + p[0], 0) / P.length, yb = P.reduce((s, p) => s + p[1], 0) / P.length, m = P.reduce((s, p) => s + (p[0] - xb) * (p[1] - yb), 0) / P.reduce((s, p) => s + (p[0] - xb) ** 2, 0); return [m, yb - m * xb, xb, yb]; };
  EL.prove.add({
    'ic-averages': [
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
      { v: { n: [3, 25, 1, 9], set: [1, 50, 1, 1] },
        lab: { n: R`n \text{ (how many values)}`, set: R`\text{data set}` },
        sim: R`Take $n$ marks in no particular order. Cross off the largest and the smallest, again and again, until one value is left (or two, then take halfway between them). Then measure the spread of the dot plot from end to end. The rules say: median $=$ the $\frac{n + 1}{2}$th value in order, range $=$ largest $-$ smallest.`,
        a: 'Median by crossing off · spread measured', b: 'The rules',
        run: (v) => {
          const g = gen(v.set + 100 * v.n), x = Array.from({ length: v.n }, () => 1 + Math.floor(20 * g()));
          const left = x.slice(); let lo = Infinity, hi = -Infinity;
          x.forEach((t) => { lo = Math.min(lo, t); hi = Math.max(hi, t); });
          while (left.length > 2) { left.splice(left.indexOf(Math.max(...left)), 1); left.splice(left.indexOf(Math.min(...left)), 1); }
          const med1 = left.length === 1 ? left[0] : (left[0] + left[1]) / 2;
          const s = x.slice().sort((p, q) => p - q), pos = (v.n + 1) / 2, med2 = pos % 1 ? (s[pos - 1.5] + s[pos - 0.5]) / 2 : s[pos - 1];
          const seen = {}, dots = x.map((t) => { seen[t] = (seen[t] || 0) + 1; return { x: t, y: seen[t] * 0.6, r: 3.5, c: 0 }; });
          return { a: `median ${n2(med1)} · range ${hi - lo}`, b: `median ${n2(med2)} · range ${s[v.n - 1] - s[0]}`, ok: med1 === med2 && hi - lo === s[v.n - 1] - s[0],
            note: R`The marks: ${x.join(', ')}. In order: ${s.join(', ')}. The median is ${pos % 1 ? 'halfway between the ' + ord(pos - 0.5) + ' and ' + ord(pos + 0.5) + ' values' : 'the ' + ord(pos) + ' value'}.`,
            fig: { x: [0, 21], y: [-0.8, Math.max(...dots.map((d) => d.y)) + 1], pts: dots.concat([{ x: med1, y: -0.4, c: 1, r: 5, l: 'median' }]), segs: [{ x1: lo, y1: -0.4, x2: hi, y2: -0.4, c: 2, w: 3 }] } };
        } }
    ],
    'ic-charts': [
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
      { v: { s: [0.5, 10, 0.5, 4.5], k: [2, 20, 2, 4], b: [1, 20, 1, 6], m: [1, 20, 1, 9] },
        lab: { s: R`\text{symbols}`, k: R`\text{one symbol stands for}`, b: R`\text{bottom part}`, m: R`\text{middle part}` },
        sim: R`Count along a pictogram row, adding the key's value for every whole symbol and half of it for a half symbol. Then, on a stacked bar, count the grid squares in the middle part one at a time. The rules say: number $=$ symbols $\times$ value of one symbol, and part $=$ top $-$ bottom.`,
        a: 'Counted along the row · squares counted', b: R`$\text{symbols} \times \text{value}$ · $\text{top} - \text{bottom}$`,
        run: (v) => {
          let tot = 0, left = v.s; while (left >= 1) { tot += v.k; left -= 1; } if (left > 0) tot += v.k / 2;
          let sq = 0; for (let y = v.b; y < v.b + v.m; y++) sq++;
          const top = v.b + v.m, polys = [];
          for (let i = 0; i < Math.ceil(v.s); i++) { const x0 = 7 + i * 2, w = i + 1 > v.s ? 0.8 : 1.6; polys.push({ p: [[x0, 40], [x0 + w, 40], [x0 + w, 43], [x0, 43]], c: 1, fill: true }); }
          polys.push({ p: [[1, 0], [4, 0], [4, v.b], [1, v.b]], c: 0, fill: true }, { p: [[1, v.b], [4, v.b], [4, top], [1, top]], c: 2, fill: true }, { p: [[1, top], [4, top], [4, top + 3], [1, top + 3]], c: 3, fill: true });
          return { a: `${tot} · ${sq}`, b: `${v.s * v.k} · ${top - v.b}`, ok: tot === v.s * v.k && sq === top - v.b,
            note: R`The key: one symbol $= ${v.k}$. The middle part of the bar starts at $${v.b}$ and ends at $${top}$, read off the scale.`,
            fig: { x: [-1.5, 27], y: [-2, 46], polys,
              segs: [{ x1: 0, y1: top, x2: 5, y2: top, c: 4, d: true }, { x1: 0, y1: v.b, x2: 5, y2: v.b, c: 4, d: true }], text: [{ x: 7, y: 36, s: 'key: one symbol = ' + v.k, c: 1, al: 'left' }] } };
        } }
    ],
    'ic-scatter': [
      { v: { m: [-2, 2, 0.25, 1], s: [0.2, 3, 0.2, 1], x: [1, 10, 0.5, 6], set: [1, 50, 1, 1] },
        lab: { m: R`\text{trend}`, s: R`\text{scatter}`, x: R`x \text{ you know}`, set: R`\text{data set}` },
        sim: R`Draw the line of best fit through the points. Then do what you would on paper: step up (or down) from $x$ on the axis, in steps of $0.001$, until you reach the line, and read the height across on the $y$-axis. With the line's equation you can substitute instead.`,
        a: R`$y$ read off the graph`, b: R`$y$ from the line's equation`,
        run: (v) => {
          const P = cloud(v.set, v.m, 10, v.s), [m, c] = lsq(P), line = (x) => m * x + c;
          let y = 0; const st = line(v.x) > 0 ? 0.001 : -0.001; while ((line(v.x) - y) * Math.sign(st) > 0.0005) y += st;
          return { a: y, b: line(v.x), ok: Math.abs(y - line(v.x)) <= 0.0006,
            note: R`The line is $y = ${n2(m)}x ${c < 0 ? '-' : '+'} ${n2(Math.abs(c))}$. Reading off a graph is good to the nearest step. ` + (v.x < Math.min(...P.map((p) => p[0])) || v.x > Math.max(...P.map((p) => p[0])) ? R`$x = ${v.x}$ is outside the data, so the trend may not continue: the estimate is unreliable.` : R`$x = ${v.x}$ is inside the data, so the estimate is sensible.`),
            fig: { x: [0, 11], pts: P.map((p) => ({ x: p[0], y: p[1], r: 3, c: 5 })).concat([{ x: v.x, y, c: 1, r: 5 }]), fns: [{ f: line, a: 0.5, b: 10.5 }], segs: [{ x1: v.x, y1: 0, x2: v.x, y2: y, c: 1, d: true }, { x1: 0, y1: y, x2: v.x, y2: y, c: 1, d: true }] } };
        }, dp: 3 },
      { v: { m: [-2, 2, 0.25, 1], s: [0.2, 3, 0.2, 1.4], set: [1, 50, 1, 3] },
        lab: { m: R`\text{trend}`, s: R`\text{scatter}`, set: R`\text{data set}` },
        sim: R`Try straight lines again and again, closing in on the one that is nearest to all the points (the smallest total of squared gaps). A good line of best fit goes through the middle of the points: check where the best line is at the mean $x$, against the mean height of the points, and count the points on each side.`,
        a: R`Height of the best line at the mean $x$`, b: 'Mean height of the points',
        run: (v) => {
          const P = cloud(v.set, v.m, 10, v.s), err = (m, c) => P.reduce((s, p) => s + (p[1] - m * p[0] - c) ** 2, 0);
          const bestC = (m) => valley((c) => err(m, c), -60, 80), m1 = valley((m) => err(m, bestC(m)), -10, 10), c1 = bestC(m1);
          const xb = P.reduce((s, p) => s + p[0], 0) / P.length, yb = P.reduce((s, p) => s + p[1], 0) / P.length;
          const above = P.filter((p) => p[1] > m1 * p[0] + c1).length, mo = P.reduce((s, p) => s + p[0] * p[1], 0) / P.reduce((s, p) => s + p[0] * p[0], 0);
          const xs = P.map((p) => p[0]), lo = Math.min(...xs), hi = Math.max(...xs);
          return { a: m1 * xb + c1, b: yb,
            note: R`$${above}$ points above the line and $${P.length - above}$ below, and it runs from $x = ${n2(lo)}$ to $${n2(hi)}$. Forced through $(0, 0)$ instead (grey), the total of squared gaps grows from $${n2(err(m1, c1))}$ to $${n2(err(mo, 0))}$.`,
            fig: { x: [0, 11], pts: P.map((p) => ({ x: p[0], y: p[1], r: 3, c: p[1] > m1 * p[0] + c1 ? 0 : 1 })).concat([{ x: xb, y: yb, c: 2, r: 5, l: 'mean point' }]), fns: [{ f: (x) => m1 * x + c1, a: lo, b: hi, c: 4 }, { f: (x) => mo * x, a: 0, b: hi, c: 5, d: true }] } };
        }, tol: 1e-6, dp: 3 }
    ]
  });
})();
