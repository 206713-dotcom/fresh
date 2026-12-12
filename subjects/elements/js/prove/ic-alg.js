/* Elements — Prove it simulations: Cambridge IGCSE 0580 Core · Algebra and graphs. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  /* the lowest point of f between a and b (golden-section search) */
  const gold = (f, a, b) => { const g = (Math.sqrt(5) - 1) / 2; let c = b - g * (b - a), d = a + g * (b - a), fc = f(c), fd = f(d); for (let i = 0; i < 90; i++) { if (fc < fd) { b = d; d = c; fd = fc; c = b - g * (b - a); fc = f(c); } else { a = c; c = d; fc = fd; d = a + g * (b - a); fd = f(d); } } return (a + b) / 2; };
  /* every x in [lo, hi] where f(x) = 0, found by scanning n steps: where the sign changes, and where |f| touches 0 */
  const zeros = (S, f, lo, hi, n) => {
    const h = (hi - lo) / n, X = [], Y = [], out = [];
    for (let i = 0; i <= n; i++) { X.push(lo + i * h); Y.push(f(lo + i * h)); }
    for (let i = 0; i < n; i++) { if (Y[i] === 0) out.push(X[i]); else if (Y[i] * Y[i + 1] < 0) out.push(S.root(f, X[i], X[i + 1])); }
    for (let i = 1; i < n; i++) if (Math.abs(Y[i]) <= Math.abs(Y[i - 1]) && Math.abs(Y[i]) <= Math.abs(Y[i + 1])) { const x = gold((t) => Math.abs(f(t)), X[i - 1], X[i + 1]); if (Math.abs(f(x)) < 1e-9) out.push(x); }
    out.sort((p, q) => p - q);
    return out.filter((x, i) => !i || x - out[i - 1] > 1e-5);
  };
  const num = (x) => (Math.abs(x) < 5e-5 ? 0 : x).toFixed(3).replace('-', '−');
  const list = (xs) => (xs.length ? xs.map(num).join(', ') : 'none');
  const sq = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const sgn = (x) => (x < 0 ? '-' : '+');
  EL.prove.add({
    'ic-manip': [
      { v: { a: [1, 8, 1, 5], b: [1, 6, 1, 2], c: [1, 8, 1, 4], d: [1, 6, 1, 3] },
        sim: R`Make a rectangle of unit tiles, $a + b$ tiles across and $c + d$ tiles up, and count every tile one by one. Expanding says the four pieces $ac$, $ad$, $bc$ and $bd$ add up to the whole.`,
        a: 'Tiles counted one by one', b: R`$ac + ad + bc + bd$`,
        run: (v) => {
          let n = 0; const W = v.a + v.b, H = v.c + v.d, segs = [];
          for (let i = 0; i < W; i++) for (let j = 0; j < H; j++) n++;
          for (let k = 1; k < W; k++) segs.push({ x1: k, y1: 0, x2: k, y2: H, c: 5, w: 0.5 });
          for (let k = 1; k < H; k++) segs.push({ x1: 0, y1: k, x2: W, y2: k, c: 5, w: 0.5 });
          return { a: n, b: v.a * v.c + v.a * v.d + v.b * v.c + v.b * v.d,
            note: R`The four pieces hold $${v.a * v.c}$, $${v.a * v.d}$, $${v.b * v.c}$ and $${v.b * v.d}$ tiles. Forgetting the middle two pieces would give only $${v.a * v.c + v.b * v.d}$.`,
            fig: { x: [-0.5, 14.5], y: [-0.5, 14.5], eq: true, axes: false,
              polys: [{ p: sq(0, 0, v.a, v.c), c: 0, fill: true }, { p: sq(0, v.c, v.a, v.d), c: 1, fill: true }, { p: sq(v.a, 0, v.b, v.c), c: 2, fill: true }, { p: sq(v.a, v.c, v.b, v.d), c: 3, fill: true }], segs,
              text: [{ x: v.a / 2, y: v.c / 2, s: 'ac' }, { x: v.a / 2, y: v.c + v.d / 2, s: 'ad' }, { x: v.a + v.b / 2, y: v.c / 2, s: 'bc' }, { x: v.a + v.b / 2, y: v.c + v.d / 2, s: 'bd' }] } };
        } },
      { v: { k: [1, 9, 1, 3], a: [1, 9, 1, 4], b: [1, 9, 1, 2] },
        sim: R`Lay out $ka$ counters in $k$ rows and $kb$ counters in $k$ rows, side by side, and count every counter one by one. Factorising says the two blocks join into one block of $k$ rows, each $a + b$ long: $k(a + b)$.`,
        a: R`$ka + kb$, counters counted`, b: R`$k(a + b)$`,
        run: (v, S) => {
          let n = 0; const dots = [];
          for (let r = 0; r < v.k; r++) for (let i = 0; i < v.a + v.b; i++) { n++; dots.push([i + (i >= v.a ? 0.6 : 0), r, i < v.a ? 0 : 1]); }
          const p = v.k * v.a, q = v.k * v.b, common = []; for (let d = 1; d <= Math.min(p, q); d++) if (p % d === 0 && q % d === 0) common.push(d);
          const h = common[common.length - 1];
          return { a: n, b: v.k * (v.a + v.b),
            note: R`Common factors of $${p}$ and $${q}$: ${common.join(', ')}. ` + (h === v.k ? R`The highest is $${h}$, so $${p} + ${q} = ${h}(${v.a} + ${v.b})$ is fully factorised.` : R`The highest is $${h}$, not $${v.k}$, so take out $${h}$: $${p} + ${q} = ${h}(${p / h} + ${q / h})$.`),
            fig: { x: [-1, Math.max(8, v.a + v.b + 0.6)], y: [-1, Math.max(5, v.k)], eq: true, axes: false, circles: dots.map((d) => ({ x: d[0], y: d[1], r: 0.36, c: d[2], fill: true })) } };
        } }
    ],
    'ic-indices': [
      { v: { x: [2, 5, 1, 2], m: [1, 6, 1, 4], n: [1, 6, 1, 2], k: [1, 4, 1, 3] },
        sim: R`Write $x^m$ and $x^n$ as rows of copies of $x$. To multiply, put the rows together; to divide, cross off one copy from the top for each copy on the bottom; to raise to the power $k$, write the row out $k$ times. Count the copies left each time.`,
        a: 'Copies counted: ×, ÷, power', b: R`$m + n$, $m - n$, $mk$`,
        run: (v) => {
          const row = (c) => Array(c).fill(v.x), top = row(v.m), bot = row(v.n);
          const prod = top.concat(bot).length;
          const t2 = top.slice(), b2 = bot.slice(); while (t2.length && b2.length) { t2.pop(); b2.pop(); }
          const quot = t2.length - b2.length;
          let pw = []; for (let i = 0; i < v.k; i++) pw = pw.concat(top);
          const f = [v.m + v.n, v.m - v.n, v.m * v.k], c = [prod, quot, pw.length];
          const val = top.concat(bot).reduce((s, t) => s * t, 1);
          return { a: c.join(', '), b: f.join(', '), ok: c.every((x, i) => x === f[i]),
            note: R`For example $${v.x}^{${v.m}} \times ${v.x}^{${v.n}} = ${val} = ${v.x}^{${prod}}$.` + (quot < 0 ? R` In the division the bottom has more copies, so $${-quot}$ are left underneath: $\frac{1}{${v.x}^{${-quot}}} = ${v.x}^{${quot}}$.` : ''),
            fig: { x: [-0.5, 25], y: [-0.5, 3.5], axes: false,
              pts: top.map((t, i) => ({ x: i, y: 3, c: 0, r: 4 })).concat(bot.map((t, i) => ({ x: v.m + i, y: 3, c: 1, r: 4 })), pw.map((t, i) => ({ x: i, y: 1, c: 3, r: 3 }))),
              text: [{ x: 0, y: 2.2, s: 'm copies (blue) and n copies (gold), together', al: 'left', c: 5 }, { x: 0, y: 0.2, s: 'the m copies written out k times', al: 'left', c: 5 }] } };
        } },
      { v: { x: [2, 10, 1, 2], n: [1, 5, 1, 3] },
        sim: R`Start at $x^4$ and keep dividing by $x$, taking $1$ off the index each step, down past $x^0$ to $x^{-n}$. Read off the values where you land. The rules say $x^0 = 1$ and $x^{-n} = \frac{1}{x^n}$.`,
        a: R`$x^{-n}$, by dividing by $x$ again and again`, b: R`$\frac{1}{x^n}$`,
        run: (v) => {
          let val = v.x * v.x * v.x * v.x, idx = 4, at0 = null; const pts = [{ x: 4, y: 0, c: 0, r: 3.5, l: String(val) }], ladder = [];
          while (idx > -v.n) { val /= v.x; idx--; if (idx === 0) at0 = val; pts.push({ x: idx, y: idx % 2 ? 0.5 : 0, c: idx === 0 ? 1 : idx === -v.n ? 2 : 0, r: 3.5, l: String(+val.toPrecision(4)) }); if (idx <= 1) ladder.push(R`${v.x}^{${idx}} = ${+val.toPrecision(6)}`); }
          let p = 1; for (let i = 0; i < v.n; i++) p *= v.x;
          return { a: val, b: 1 / p, ok: at0 === 1 && Math.abs(val - 1 / p) < 1e-12,
            note: R`On the way: $${ladder.join(',\\ ')}$. So $x^0$ landed on exactly $1$.`,
            fig: { x: [-6, 5.5], y: [-1, 1.5], axes: false, segs: [{ x1: -5.5, y1: -0.4, x2: 4.5, y2: -0.4, c: 5 }], pts, text: pts.map((p) => ({ x: p.x, y: -0.8, s: 'x' + (p.x < 0 ? '⁻' : '') + '⁰¹²³⁴⁵'[Math.abs(p.x)], c: 5 })) } };
        }, tol: 1e-12, dp: 6 }
    ],
    'ic-linear': [
      { v: { a: [1, 5, 1, 2], b: [1, 6, 1, 3], d: [-6, 6, 1, 1], y: [-6, 6, 1, 2] },
        lab: { y: R`\text{the answer for } y` },
        sim: R`The equations $ax + by = c$ and $ax + dy = f$ have their numbers set so that $x = 3$ and $y$ is the answer on the slider. Try every pair of whole numbers $x$ and $y$ from $-20$ to $20$ and keep the pairs that fit both. Elimination says $(b - d)y = c - f$.`,
        a: R`$y$ found by trying every pair`, b: R`$\frac{c - f}{b - d}$`,
        run: (v) => {
          const c = 3 * v.a + v.b * v.y, f = 3 * v.a + v.d * v.y, hits = [];
          for (let x = -20; x <= 20; x++) for (let y = -20; y <= 20; y++) if (v.a * x + v.b * y === c && v.a * x + v.d * y === f) hits.push([x, y]);
          const eq = R`$${v.a}x ${sgn(v.b)} ${Math.abs(v.b)}y = ${c}$ and $${v.a}x ${sgn(v.d)} ${Math.abs(v.d)}y = ${f}$`;
          if (v.b === v.d) return { a: hits.length > 1 ? 'Many pairs fit' : 'No single pair', b: 'Many pairs fit', note: R`${eq} are the same equation, so $b - d = 0$ and $c - f = 0$: there is no single answer.`, fig: { x: [-8, 8], y: [-8, 8], fns: [{ f: (x) => (c - v.a * x) / v.b }] } };
          const fy = (c - f) / (v.b - v.d), l1 = (x) => (c - v.a * x) / v.b;
          return { a: hits.length === 1 ? hits[0][1] : NaN, b: fy,
            note: R`${eq}. Taking one from the other: $${v.b - v.d}y = ${c - f}$. Only $(${hits.map((h) => h.join(', ')).join('), (')})$ fits both.`,
            fig: { x: [-8, 8], y: [-10, 10], fns: [{ f: l1 }].concat(v.d ? [{ f: (x) => (f - v.a * x) / v.d, c: 1 }] : []), segs: v.d ? [] : [{ x1: f / v.a, y1: -10, x2: f / v.a, y2: 10, c: 1, w: 2.2 }], pts: [{ x: 3, y: v.y, c: 2, l: '(3, ' + v.y + ')' }] } };
        } },
      { v: { m: [0.5, 5, 0.5, 2], c: [-10, 10, 1, 3], y: [-20, 20, 1, 11] },
        sim: R`Search, halving the range each time, for the $x$ that makes $mx + c$ come out as $y$. Changing the subject says $x = \frac{y - c}{m}$: take off $c$ first, then divide by $m$.`,
        a: R`$x$ found by searching`, b: R`$\frac{y - c}{m}$`,
        run: (v, S) => {
          const x = S.root((t) => v.m * t + v.c - v.y, -100, 100);
          return { a: x, b: (v.y - v.c) / v.m, note: R`Dividing first, $\frac{y}{m} - c = ${+(v.y / v.m - v.c).toFixed(4)}$, is the wrong order.`,
            fig: { x: [Math.min(-1, x - 4), Math.max(1, x + 4)], y: [-25, 25], fns: [{ f: (t) => v.m * t + v.c }], segs: [{ x1: -100, y1: v.y, x2: x, y2: v.y, c: 1, d: true }, { x1: x, y1: v.y, x2: x, y2: 0, c: 1, d: true }], pts: [{ x, y: 0, c: 2, l: 'x' }] } };
        }, tol: 1e-9 }
    ],
    'ic-ineq': [
      { v: { a: [-6, 5, 0.5, -2], g: [0.5, 8, 0.5, 5] },
        lab: { g: R`b - a` },
        sim: R`Test every number from $a - 1$ to $b + 1$, in steps of $0.001$, against $a < x \le b$, and list the whole numbers that pass. The number line says: open circle at $a$ (not included), filled circle at $b$ (included), everything in between.`,
        a: 'Whole numbers that pass the test', b: 'Whole numbers read off the line',
        run: (v, S) => {
          const b = v.a + v.g, ints = [], lo = Math.round(v.a * 1000) - 1000, hi = Math.round(b * 1000) + 1000;
          let first = null, last = null;
          for (let i = lo; i <= hi; i++) { const x = i / 1000; if (v.a < x && x <= b) { if (first == null) first = x; last = x; if (i % 1000 === 0) ints.push(i / 1000); } }
          const want = []; for (let k = Number.isInteger(v.a) ? v.a + 1 : Math.ceil(v.a); k <= Math.floor(b); k++) want.push(k);
          const show = (L) => (L.length ? L.join(', ').replace(/-/g, '−') : 'none');
          return { a: show(ints), b: show(want),
            note: R`The smallest number that passed is $${first}$, just above $a = ${v.a}$, which fails. The largest is $${last}$: $b$ itself passes.`,
            fig: { x: [-8, 14], y: [-1, 1.5], axes: false, segs: [{ x1: -8, y1: 0, x2: 14, y2: 0, c: 5 }, { x1: v.a, y1: 0.5, x2: b, y2: 0.5, c: 0, w: 3 }].concat(want.map((k) => ({ x1: k, y1: -0.15, x2: k, y2: 0.15, c: 1 }))),
              circles: [{ x: v.a, y: 0.5, r: 0.22, c: 0 }, { x: b, y: 0.5, r: 0.22, c: 0, fill: true }], pts: [{ x: b, y: 0.5, c: 0, r: 4 }],
              text: [{ x: v.a, y: 1.1, s: 'a' }, { x: b, y: 1.1, s: 'b' }].concat(S.range(-8, 14).filter((k) => k % 2 === 0).map((k) => ({ x: k, y: -0.6, s: String(k).replace('-', '−'), c: 5 }))) } };
        } }
    ],
    'ic-seq': [
      { v: { a: [-10, 10, 1, 5], d: [-5, 5, 1, 3], n: [1, 30, 1, 10] },
        sim: R`Start at the first term $a$ and keep adding $d$ until you reach the $n$th term. The formula jumps straight there: $dn + (a - d)$.`,
        a: 'The nth term, by adding d again and again', b: R`$dn + (a - d)$`,
        run: (v) => {
          let t = v.a; const pts = [{ x: 1, y: t, c: v.n === 1 ? 2 : 0, r: 3.5 }];
          for (let i = 2; i <= v.n; i++) { t += v.d; pts.push({ x: i, y: t, c: i === v.n ? 2 : 0, r: 3.5 }); }
          return { a: t, b: v.d * v.n + (v.a - v.d), note: R`The $n$th term is $${v.d}n ${sgn(v.a - v.d)} ${Math.abs(v.a - v.d)}$.`,
            fig: { x: [0, 31], fns: [{ f: (x) => v.d * x + v.a - v.d, c: 5, d: true }], pts } };
        } },
      { v: { p: [2, 3, 1, 2], k: [-3, 5, 1, 2], c: [-10, 10, 1, 1], n: [1, 20, 1, 10] },
        lab: { p: R`\text{squares (2) or cubes (3)}` },
        sim: R`Write down the first few terms of $kn^2 + c$ (or $kn^3 + c$), then carry the sequence on using only its differences: the differences of the differences become constant, so fill the table forwards. Compare the $n$th term with the formula.`,
        a: 'The nth term, carried on by differences', b: R`$kn^p + c$`,
        run: (v) => {
          const u = (n) => v.k * Math.pow(n, v.p) + v.c, start = [];
          for (let n = 1; n <= v.p + 1; n++) start.push(u(n));
          const rows = [start.slice()]; while (rows.length <= v.p) { const r = rows[rows.length - 1]; rows.push(r.slice(1).map((x, i) => x - r[i])); }
          const seq = start.slice();
          while (seq.length < v.n) { for (let r = v.p - 1; r >= 0; r--) { const row = rows[r], below = rows[r + 1]; row.push(row[row.length - 1] + below[below.length - 1]); } seq.push(rows[0][rows[0].length - 1]); }
          return { a: seq[v.n - 1], b: u(v.n),
            note: R`It starts $${start.join(', ')}, \ldots$ and the ${v.p === 2 ? 'second' : 'third'} differences are all $${rows[v.p][0]}$.`,
            fig: { x: [0, 21], fns: [{ f: (n) => v.k * Math.pow(n, v.p) + v.c, c: 5, d: true, a: 0.5 }], pts: seq.slice(0, Math.max(v.n, 1)).map((y, i) => ({ x: i + 1, y, r: 3.5, c: i === v.n - 1 ? 2 : i <= v.p ? 1 : 0 })) } };
        } }
    ],
    'ic-practical': [
      { v: { v1: [20, 120, 5, 60], d1: [10, 200, 10, 60], v2: [20, 120, 5, 100], d2: [10, 200, 10, 100] },
        lab: { v1: R`v_1 \text{ (km/h)}`, d1: R`d_1 \text{ (km)}`, v2: R`v_2 \text{ (km/h)}`, d2: R`d_2 \text{ (km)}` },
        sim: R`A car drives $d_1$ km at $v_1$ km/h, then $d_2$ km at $v_2$ km/h. Step the journey forward in moments of $0.0001$ hours, read the speedometer at each one, and average the readings. The formula says average speed $= \frac{\text{total distance}}{\text{total time}}$.`,
        a: 'Average of the speedometer', b: R`$\frac{\text{total distance}}{\text{total time}}$`,
        run: (v) => {
          const dt = 1e-4, D = v.d1 + v.d2; let x = 0, sum = 0, n = 0; const path = [[0, 0]];
          while (x < D) { const sp = x < v.d1 ? v.v1 : v.v2; sum += sp; n++; x += sp * dt; if (n % 200 === 0) path.push([n * dt, x]); }
          path.push([n * dt, D]);
          const T = v.d1 / v.v1 + v.d2 / v.v2;
          return { a: sum / n, b: D / T, ok: Math.abs(sum / n - D / T) <= (Math.abs(v.v1 - v.v2) + Math.max(v.v1, v.v2)) * dt / T,
            note: R`Readings every $0.0001$ h give the average to within a step's worth. The mean of the two speeds, $${(v.v1 + v.v2) / 2}$ km/h, is not the average speed: the car spends longer at the slower one.`,
            fig: { x: [0, T * 1.05], polys: [{ p: path, open: true }], segs: [{ x1: 0, y1: 0, x2: T, y2: D, c: 1, d: true }], text: [{ x: T * 0.3, y: D * 0.9, s: 'distance against time', c: 4 }] } };
        }, dp: 3 },
      { v: { s: [0.5, 20, 0.5, 12], t1: [0, 4, 0.5, 1], t2: [5, 10, 0.5, 8] },
        lab: { s: R`\text{speed}`, t1: 't_1', t2: 't_2' },
        sim: R`A cyclist rides at a steady speed. Step the ride forward a hundredth of a second at a time to draw the distance–time graph, then read two points off it and work out change in $y$ over change in $x$. It comes out as the speed.`,
        a: 'Gradient read off the graph', b: 'The speed',
        run: (v) => {
          const D = [0]; for (let i = 1; i <= 1000; i++) D.push(D[i - 1] + v.s * 0.01);
          const at = (t) => D[Math.round(t * 100)], g = (at(v.t2) - at(v.t1)) / (v.t2 - v.t1);
          return { a: g, b: v.s,
            note: R`Change in distance ${(at(v.t2) - at(v.t1)).toFixed(2)} m over ${v.t2 - v.t1} s.`,
            fig: { x: [-0.5, 10.5], y: [0, 210], fns: [{ f: (t) => v.s * t, a: 0, b: 10 }], segs: [{ x1: v.t1, y1: at(v.t1), x2: v.t2, y2: at(v.t1), c: 1, d: true }, { x1: v.t2, y1: at(v.t1), x2: v.t2, y2: at(v.t2), c: 2, d: true }], pts: [{ x: v.t1, y: at(v.t1) }, { x: v.t2, y: at(v.t2) }] } };
        }, tol: 1e-9 }
    ],
    'ic-graphs': [
      { v: { x1: [-6, 6, 0.5, -2], x2: [-6, 6, 0.5, 4], a: [0.25, 3, 0.25, 1] },
        lab: { x1: 'x_1', x2: 'x_2', a: R`\text{stretch}` },
        sim: R`Draw $y = a(x - x_1)(x - x_2)$, which crosses the $x$-axis at $x_1$ and $x_2$, and search along it for its lowest point. The line of symmetry goes through that point, and the rule says it is at $x = \frac{x_1 + x_2}{2}$.`,
        a: 'Turning point found by searching', b: R`$\frac{x_1 + x_2}{2}$`,
        run: (v) => {
          const f = (x) => v.a * (x - v.x1) * (x - v.x2), xm = gold(f, -20, 20), m = (v.x1 + v.x2) / 2, ym = f(m);
          return { a: xm, b: m, note: R`The pairs $x = ${m - 1}$ and $x = ${m + 1}$ both give $y = ${+f(m - 1).toFixed(3)}$: the curve is the same on both sides.`,
            fig: { x: [m - 7, m + 7], y: [Math.min(-2, ym - 2), Math.max(4, -ym)], fns: [{ f }], segs: [{ x1: m, y1: -100, x2: m, y2: 100, c: 5, d: true }],
              pts: [{ x: v.x1, y: 0, c: 1, r: 3.5 }, { x: v.x2, y: 0, c: 1, r: 3.5 }, { x: xm, y: f(xm), c: 2, l: 'turning point' }] } };
        }, tol: 1e-6 },
      { v: { m: [-4, 4, 0.5, 0], c: [-6, 8, 0.5, 5] },
        sim: R`Draw the curve $y = x^2 - 2x - 3$ and the line $y = mx + c$, and scan along them for where they cross. Those $x$-values should solve $x^2 - 2x - 3 = mx + c$, which can also be solved exactly with the quadratic formula.`,
        a: R`$x$ where the graphs cross`, b: 'Exact solutions of the equation',
        run: (v, S) => {
          const f = (x) => x * x - 2 * x - 3, g = (x) => v.m * x + v.c, found = zeros(S, (x) => f(x) - g(x), -15, 15, 3000);
          const B = -(2 + v.m), C = -3 - v.c, D = B * B - 4 * C, sol = D < 0 ? [] : D === 0 ? [-B / 2] : [(-B - Math.sqrt(D)) / 2, (-B + Math.sqrt(D)) / 2];
          return { a: list(found), b: list(sol),
            note: v.m === 0 ? R`With $m = 0$ the line is $y = ${v.c}$: a horizontal line, as in "$x^2 - 2x - 3 = ${v.c}$".` : found.length ? R`At each crossing both graphs have the same $y$ value for the same $x$.` : R`The graphs do not meet, so the equation has no solutions.`,
            fig: { x: [-5, 7], y: [-8, 15], fns: [{ f }, { f: g, c: 1 }], pts: found.map((x) => ({ x, y: f(x), c: 2 })), segs: found.map((x) => ({ x1: x, y1: f(x), x2: x, y2: 0, c: 2, d: true })) } };
        } }
    ]
  });
})();
