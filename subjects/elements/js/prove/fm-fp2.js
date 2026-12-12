/* Elements — Prove it simulations: Further Mathematics · Further Pure 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const nf = (x, d = 4) => String(+(+x).toFixed(d));
  const isPrime = (n) => { if (n < 2) return false; for (let d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; };
  const PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71];
  /* the circle through three points: [cx, cy, r] */
  const circ3 = (p, q, s) => {
    const ax = p[0], ay = p[1], bx = q[0], by = q[1], cx = s[0], cy = s[1];
    const d = 2 * (ax * (by - cy) + bx * (cy - ay) + cx * (ay - by));
    const ux = ((ax * ax + ay * ay) * (by - cy) + (bx * bx + by * by) * (cy - ay) + (cx * cx + cy * cy) * (ay - by)) / d;
    const uy = ((ax * ax + ay * ay) * (cx - bx) + (bx * bx + by * by) * (ax - cx) + (cx * cx + cy * cy) * (bx - ax)) / d;
    return [ux, uy, Math.hypot(ax - ux, ay - uy)];
  };
  /* permutations as arrays: composition, closure of a set of generators */
  const comp = (p, q) => q.map((x) => p[x]);
  const closure = (gens, n) => {
    const id = Array.from({ length: n }, (_, i) => i), seen = new Map([[id.join(), id]]), queue = [id];
    while (queue.length) { const x = queue.pop(); for (const g of gens) { const y = comp(x, g), k = y.join(); if (!seen.has(k)) { seen.set(k, y); queue.push(y); } } }
    return seen;
  };
  const cpow = (z, n) => { const r = Math.pow(Math.hypot(z[0], z[1]), n), t = Math.atan2(z[1], z[0]) * n; return [r * Math.cos(t), r * Math.sin(t)]; };
  const csqrt = (x) => (x >= 0 ? [Math.sqrt(x), 0] : [0, Math.sqrt(-x)]);
  const cadd = (a, b) => [a[0] + b[0], a[1] + b[1]], csub = (a, b) => [a[0] - b[0], a[1] - b[1]];
  const pmat = (M, f) => R`$\begin{pmatrix} ${f(M[0][0])} & ${f(M[0][1])} \\ ${f(M[1][0])} & ${f(M[1][1])} \end{pmatrix}$`;
  const cz = (x, y) => { x = +x.toFixed(4) || 0; y = +y.toFixed(4) || 0; return (y === 0 ? String(x) : x === 0 ? (y === 1 ? '' : y === -1 ? '-' : String(y)) + 'i' : x + (y < 0 ? ' - ' : ' + ') + (Math.abs(y) === 1 ? '' : Math.abs(y)) + 'i').replace(/-/g, '−'); };
  const tidy = (x) => (Math.abs(x - Math.round(x)) < 1e-6 * Math.max(1, Math.abs(x)) ? String(Math.round(x)) : nf(x, 3));
  const curves = [null,
    { y: (x) => x * x, d: (x) => 2 * x, t: R`y = x^2` },
    { y: (x) => Math.cosh(x), d: (x) => Math.sinh(x), t: R`y = \cosh x` },
    { y: (x) => Math.sin(x), d: (x) => Math.cos(x), t: R`y = \sin x` }];

  EL.prove.add({
    'fp2-number': [
      { v: { a: [10, 500, 1, 252], b: [2, 300, 1, 198] },
        sim: R`Find $\gcd(a, b)$ the slow way, by testing every number from the smaller one downwards until one divides both. Then run the Euclidean algorithm: $\gcd(a, b) = \gcd(b, a \bmod b)$ again and again until the remainder is 0. The picture cuts the $a \times b$ rectangle into squares, one size for each step.`,
        a: 'Largest common divisor, by testing', b: 'The Euclidean algorithm',
        run: (v) => {
          const x = Math.max(v.a, v.b), y = Math.min(v.a, v.b);
          let bf = 1; for (let d = y; d >= 1; d--) if (x % d === 0 && y % d === 0) { bf = d; break; }
          const st = []; let p = x, q = y; while (q) { st.push(R`${p} = ${Math.floor(p / q)} \times ${q} + ${p % q}`); [p, q] = [q, p % q]; }
          const polys = []; let X0 = 0, Y0 = 0, w = x, h = y, k = 0, last = 0, side = 0;
          while (w > 0 && h > 0 && polys.length < 400) {
            if (w >= h) { if (h !== side) { side = h; k++; } polys.push({ p: [[X0, Y0], [X0 + h, Y0], [X0 + h, Y0 + h], [X0, Y0 + h]], c: k % 4, fill: true, w: 1 }); X0 += h; w -= h; last = h; }
            else { if (w !== side) { side = w; k++; } polys.push({ p: [[X0, Y0], [X0 + w, Y0], [X0 + w, Y0 + w], [X0, Y0 + w]], c: k % 4, fill: true, w: 1 }); Y0 += w; h -= w; last = w; }
          }
          return { a: bf, b: p,
            note: '$' + st.slice(0, 4).join(R`, \quad `) + (st.length > 4 ? R`, \ \ldots` : '') + R`$. The last non-zero remainder is ${p}; the smallest squares are ${last} by ${last}.`,
            fig: { x: [0, x], y: [0, y], eq: true, axes: false, polys } };
        } },
      { v: { k: [1, 20, 1, 4], a: [2, 30, 1, 3] },
        lab: { k: R`k \ (p \text{ is the } k\text{th prime})` },
        sim: R`For the $k$th prime $p$, work out $a^{p - 1} \bmod p$ for every $a$ from 1 to $p - 1$, by multiplying and taking remainders, and count how many give 1. Fermat's little theorem says they all do. The bars show the powers $a, a^2, a^3, \ldots$ of the chosen $a$ modulo $p$.`,
        a: R`Values of $a$ with $a^{p-1} \equiv 1$`, b: R`$p - 1$: every one of them`,
        run: (v) => {
          const p = PR[v.k - 1], pw = (b, e, n) => { let r = 1; for (let i = 0; i < e; i++) r = r * b % n; return r; };
          let cnt = 0; for (let b = 1; b < p; b++) if (pw(b, p - 1, p) === 1) cnt++;
          const n = p > 2 ? p + 1 : 4; let cn = 0; for (let b = 1; b < n; b++) if (pw(b, n - 1, n) === 1) cn++;
          const l = [], a = []; let r = 1; for (let e = 1; e < p; e++) { r = r * v.a % p; l.push(e); a.push(r); }
          return { a: cnt, b: p - 1,
            note: (v.a % p === 0 ? R`Here $p = ${p}$ and $a = ${v.a}$ is a multiple of $p$, so every power is 0: the theorem leaves such $a$ out. ` : R`Here $p = ${p}$ and $${v.a}^{${p - 1}} \equiv ${pw(v.a % p, p - 1, p)} \pmod{${p}}$. `) + R`For the non-prime $n = ${n}$, only ${cn} of the ${n - 1} values gives $a^{n - 1} \equiv 1$.`,
            fig: { bars: { l, a } } };
        } }
    ],

    'fp2-groups': [
      { v: { s: [1, 5, 1, 2], n: [2, 12, 1, 7] },
        lab: { s: R`\text{set}` },
        sim: R`Five sets with an operation modulo $n$: (1) $\{0, \ldots, n - 1\}$ with $+$; (2) $\{1, \ldots, n - 1\}$ with $\times$; (3) the numbers coprime to $n$ with $\times$; (4) $\{0, \ldots, n - 1\}$ with $\times$; (5) $\{0, \ldots, n - 1\}$ with $-$. Check all four axioms by brute force from the Cayley table, every pair and every triple, and compare with what number theory predicts.`,
        a: 'Axioms checked from the table', b: 'Predicted from number theory',
        run: (v) => {
          const n = v.n, g = (a, b) => ((a % b) + b) % b;
          const S = [null,
            { els: [...Array(n).keys()], op: (x, y) => g(x + y, n), sym: '+' },
            { els: [...Array(n - 1).keys()].map((x) => x + 1), op: (x, y) => g(x * y, n), sym: '×' },
            { els: [...Array(n).keys()].filter((x) => x > 0 && gcd(x, n) === 1), op: (x, y) => g(x * y, n), sym: '×' },
            { els: [...Array(n).keys()], op: (x, y) => g(x * y, n), sym: '×' },
            { els: [...Array(n).keys()], op: (x, y) => g(x - y, n), sym: '−' }][v.s];
          function gcd(a, b) { while (b) [a, b] = [b, a % b]; return a; }
          const E = S.els, op = S.op, inS = new Set(E);
          let clo = true, ass = true; for (const x of E) for (const y of E) { if (!inS.has(op(x, y))) clo = false; for (const z of E) if (op(op(x, y), z) !== op(x, op(y, z))) ass = false; }
          const e = E.find((c) => E.every((x) => op(c, x) === x && op(x, c) === x));
          const idn = e !== undefined, inv = idn && E.every((x) => E.some((y) => op(x, y) === e && op(y, x) === e));
          const pr = isPrime(n);
          const pred = [null, [1, 1, 1, 1], [pr, 1, 1, pr], [1, 1, 1, 1], [1, 1, 1, 0], n === 2 ? [1, 1, 1, 1] : [1, 0, 0, 0]][v.s];
          const say = (f) => { const nm = ['closure', 'associativity', 'identity', 'inverses'], bad = nm.filter((_, i) => !f[i]); return bad.length ? 'not a group: no ' + bad.join(', no ') : 'a group'; };
          const why = [null, R`Addition mod $n$ always gives a group.`, R`Prediction: $\{1, \ldots, n - 1\}$ is closed with inverses under $\times$ exactly when $n$ is prime (a factor of $n$ would multiply to 0).`,
            R`Prediction: the numbers coprime to $n$ always form a group under $\times$ (Bézout gives the inverses).`, R`Prediction: 0 never has an inverse under $\times$.`, R`Prediction: subtraction is not associative for $n \ge 3$, as $(a - b) - c$ and $a - (b - c)$ differ by $2c$.`][v.s];
          const m = E.length, text = [], segs = [];
          E.forEach((x, i) => { text.push({ x: i + 1, y: -0.2, s: String(x), c: 1 }); text.push({ x: 0, y: -(i + 1) - 0.2, s: String(x), c: 1 }); });
          text.push({ x: 0, y: -0.2, s: S.sym, c: 1 });
          E.forEach((x, i) => E.forEach((y, j) => { const r = op(x, y); text.push({ x: j + 1, y: -(i + 1) - 0.2, s: String(r), c: !inS.has(r) ? 2 : r === e ? 3 : 4 }); }));
          segs.push({ x1: 0.5, y1: 0.5, x2: 0.5, y2: -m - 0.5, c: 5, w: 1 }, { x1: -0.5, y1: -0.5, x2: m + 0.5, y2: -0.5, c: 5, w: 1 });
          return { a: say([clo, ass, idn, inv]), b: say(pred.map(Boolean)),
            note: why + ' In the table, green marks each product equal to the identity, pink a result outside the set.',
            fig: { x: [-0.6, m + 0.6], y: [-m - 0.6, 0.6], axes: false, text, segs } };
        } },
      { v: { g: [1, 4, 1, 1], n: [2, 12, 1, 6] },
        lab: { g: R`\text{group}` },
        sim: R`Take a group: (1) the cyclic group $C_n$, (2) the dihedral group $D_n$ of order $2n$, (3) $A_4$, (4) $S_4$, as permutations. Find every subgroup by brute force, as everything that one or two elements generate, and list their orders. Lagrange's theorem says each order divides $|G|$.`,
        a: 'Orders of the subgroups found', b: R`Divisors of $|G|$`,
        run: (v) => {
          let gens, pts, name;
          if (v.g === 1) { pts = v.n; gens = [[...Array(pts).keys()].map((i) => (i + 1) % pts)]; name = R`C_{${pts}}`; }
          else if (v.g === 2) { pts = Math.max(3, v.n); gens = [[...Array(pts).keys()].map((i) => (i + 1) % pts), [...Array(pts).keys()].map((i) => (pts - i) % pts)]; name = R`D_{${pts}}`; }
          else if (v.g === 3) { pts = 4; gens = [[1, 2, 0, 3], [1, 0, 3, 2]]; name = R`A_4`; }
          else { pts = 4; gens = [[1, 0, 2, 3], [1, 2, 3, 0]]; name = R`S_4`; }
          const G = [...closure(gens, pts).values()], N = G.length, subs = new Map();
          for (let i = 0; i < N; i++) for (let j = i; j < N; j++) {
            const H = closure([G[i], G[j]], pts), key = [...H.keys()].sort().join('|');
            if (!subs.has(key)) subs.set(key, H.size);
          }
          const orders = [...new Set(subs.values())].sort((x, y) => x - y), divs = [];
          for (let d = 1; d <= N; d++) if (N % d === 0) divs.push(d);
          const missing = divs.filter((d) => !orders.includes(d));
          return { a: orders.join(', '), b: divs.join(', '), ok: orders.every((o) => N % o === 0),
            note: R`$${name}$ has order ${N} and ${subs.size} subgroups.` + (missing.length ? R` No subgroup has order ${missing.join(' or ')}, although it divides ${N}: the converse of Lagrange's theorem is false.` : R` Every divisor of ${N} is the order of a subgroup here.`) + ' Bars: how many subgroups have each order.' + (v.g > 2 ? R` (The slider $n$ is not used for this group.)` : ''),
            fig: { bars: { l: divs, a: divs.map((d) => [...subs.values()].filter((s) => s === d).length) } } };
        } }
    ],

    'fp2-complex': [
      { v: { ax: [0.5, 3, 0.5, 2], bx: [-3, 0, 0.5, -1], by: [-2, 2, 0.5, 0], k: [0.2, 2.9, 0.3, 2] },
        lab: { ax: 'a', bx: R`\text{Re}(b)`, by: R`\text{Im}(b)` },
        sim: R`Trace the locus $|z - a| = k|z - b|$ point by point: along 90 rays from inside it, home in on where the two distances are in the ratio $k$. Fit a circle through three of the points found. Squaring and completing the square predicts a circle of radius $\frac{k|a - b|}{|1 - k^2|}$ with centre $\frac{a - k^2 b}{1 - k^2}$.`,
        a: 'Radius of the traced locus', b: R`$\frac{k|a - b|}{|1 - k^2|}$`,
        run: (v) => {
          const a = [v.ax, 0], b = [v.bx, v.by], k = v.k, ab = Math.hypot(a[0] - b[0], a[1] - b[1]);
          const P = k < 1 ? a : b, f = (z) => Math.hypot(z[0] - a[0], z[1] - a[1]) - k * Math.hypot(z[0] - b[0], z[1] - b[1]);
          const found = [];
          for (let i = 0; i < 90; i++) {
            const t = 2 * Math.PI * i / 90, at = (s) => [P[0] + s * Math.cos(t), P[1] + s * Math.sin(t)], s0 = Math.sign(f(P));
            let lo = 0, hi = 1; while (Math.sign(f(at(hi))) === s0 && hi < 1e6) { lo = hi; hi *= 2; }
            for (let j = 0; j < 80; j++) { const m = (lo + hi) / 2; if (Math.sign(f(at(m))) === s0) lo = m; else hi = m; }
            found.push(at((lo + hi) / 2));
          }
          const [fx, fy, fr] = circ3(found[0], found[30], found[60]);
          const cx = (a[0] - k * k * b[0]) / (1 - k * k), cy = (a[1] - k * k * b[1]) / (1 - k * k), r = k * ab / Math.abs(1 - k * k);
          const eps = 1e-7 * Math.max(1, r), on = found.every((z) => Math.abs(Math.hypot(z[0] - fx, z[1] - fy) - fr) < eps);
          const z = found[12], lo = Math.min(cx - r, a[0], b[0]) - 0.6, hi = Math.max(cx + r, a[0], b[0]) + 0.6, ylo = Math.min(cy - r, b[1]) - 0.6, yhi = Math.max(cy + r, b[1]) + 0.6;
          return { a: fr, b: r, ok: Math.abs(fr - r) < eps && Math.hypot(fx - cx, fy - cy) < eps && on,
            note: `Centre of the traced circle: ${cz(fx, fy)}; predicted ${cz(cx, cy)}. All 90 points lie on the fitted circle.`,
            fig: { x: [lo, hi], y: [ylo, yhi], eq: true, circles: [{ x: cx, y: cy, r, c: 1 }], dots: found.map((p) => [p[0], p[1], 4]),
              segs: [{ x1: z[0], y1: z[1], x2: a[0], y2: a[1], c: 0, d: true }, { x1: z[0], y1: z[1], x2: b[0], y2: b[1], c: 2, d: true }],
              pts: [{ x: a[0], y: a[1], c: 0, l: 'a' }, { x: b[0], y: b[1], c: 2, l: 'b' }, { x: z[0], y: z[1], c: 4, r: 3.5, l: 'z' }] } };
        } },
      { v: { c: [0.25, 3, 0.25, 0.5], th: [0, 345, 15, 0] },
        lab: { th: R`\theta^\circ` },
        sim: R`Take 200 points $z$ on a line at distance $c$ from 0 (its nearest point is $ce^{i\theta}$) and map each by $w = \frac1z$. Fit a circle through three of the images. Substituting $z = \frac1w$ into the line's equation predicts a circle of radius $\frac{1}{2c}$ with centre $\frac{e^{-i\theta}}{2c}$.`,
        a: 'Circle through three image points', b: R`Substitution: radius $\frac{1}{2c}$`,
        run: (v, S) => {
          const t = v.th * Math.PI / 180, e = [Math.cos(t), Math.sin(t)], c = v.c;
          const zs = [], ws = [];
          for (let i = 0; i < 200; i++) { const s = Math.tan(-Math.PI / 2 + Math.PI * (i + 0.5) / 200), z = [c * e[0] - s * e[1], c * e[1] + s * e[0]]; zs.push(z); ws.push(S.cdiv([1, 0], z)); }
          const img = (s) => S.cdiv([1, 0], [c * e[0] - s * e[1], c * e[1] + s * e[0]]);
          const [fx, fy, fr] = circ3(img(0), img(1), img(-1)), cx = e[0] / (2 * c), cy = -e[1] / (2 * c), r = 1 / (2 * c);
          const on = ws.every((w) => Math.abs(Math.hypot(w[0] - fx, w[1] - fy) - fr) < 1e-9);
          return { a: fr, b: r, ok: Math.abs(fr - r) < 1e-9 && Math.hypot(fx - cx, fy - cy) < 1e-9 && on,
            note: R`All 200 images lie on the circle with centre ${cz(cx, cy)}. The point $w = 0$ is never reached: it would need $z$ at infinity.`,
            fig: { x: [-4.5, 4.5], y: [-2.6, 2.6], eq: true, segs: [{ x1: c * e[0] - 20 * e[1], y1: c * e[1] + 20 * e[0], x2: c * e[0] + 20 * e[1], y2: c * e[1] - 20 * e[0], c: 0 }],
              circles: [{ x: cx, y: cy, r, c: 1 }, { x: 0, y: 0, r: 0.06, c: 2 }], dots: ws.map((w) => [w[0], w[1], 1]).concat(zs.filter((z) => Math.abs(z[0]) < 5 && Math.abs(z[1]) < 3).map((z) => [z[0], z[1], 0])),
              pts: [{ x: zs[130][0], y: zs[130][1], c: 2, l: 'z' }, { x: ws[130][0], y: ws[130][1], c: 2, l: 'w = 1/z' }] } };
        } }
    ],

    'fp2-recur': [
      { v: { a: [-1.5, 1.5, 0.1, 0.5], b: [-10, 10, 1, 4], u0: [-20, 20, 1, 10], n: [1, 20, 1, 10] },
        lab: { u0: R`u_0` },
        sim: R`Apply $u_{n + 1} = au_n + b$ again and again, starting from $u_0$. The closed form says $u_n = Aa^n + \frac{b}{1 - a}$, with $A = u_0 - \frac{b}{1 - a}$: the gap from the fixed value (dashed) is multiplied by $a$ each step.`,
        a: R`$u_n$ by iterating`, b: R`$Aa^n + \frac{b}{1 - a}$`,
        run: (v) => {
          const us = [v.u0]; for (let i = 0; i < v.n; i++) us.push(v.a * us[i] + v.b);
          const one = Math.abs(v.a - 1) < 1e-9, L = one ? 0 : v.b / (1 - v.a), A = v.u0 - L;
          const cf = (n) => (one ? v.u0 + n * v.b : A * Math.pow(v.a, n) + L);
          return { a: us[v.n], b: cf(v.n),
            note: one ? R`With $a = 1$ there is no fixed value: $u_n = u_0 + nb$, adding $b$ each time.` : R`Fixed value $\frac{b}{1 - a} = ${nf(L)}$ and $A = ${nf(A)}$.`,
            fig: { x: [-0.5, v.n + 0.5], fns: one ? [] : [{ f: () => L, c: 1, d: true }], polys: [{ p: us.map((u, i) => [i, u]), open: true, c: 5, w: 1 }], pts: us.map((u, i) => ({ x: i, y: u, c: 0, r: 3.5 })).concat([{ x: v.n, y: cf(v.n), c: 1, r: 5.5 }]) } };
        }, tol: 1e-8 },
      { v: { p: [-6, 6, 1, -5], q: [-6, 9, 1, 6], u1: [-5, 5, 1, 4], n: [0, 12, 1, 6] },
        lab: { u1: R`u_1` },
        sim: R`Run $u_{n + 2} = -pu_{n + 1} - qu_n$ from $u_0 = 1$ and $u_1$. Then solve the auxiliary equation $m^2 + pm + q = 0$ and build the closed form: $A\alpha^n + B\beta^n$, or $(A + Bn)\alpha^n$ for a repeated root, with $A$ and $B$ from $u_0$ and $u_1$. Complex roots work too.`,
        a: R`$u_n$ by iterating`, b: 'The closed form',
        run: (v) => {
          const { p, q, u1 } = v, u0 = 1, N = v.n, us = [u0, u1];
          for (let i = 2; i <= 12; i++) us.push(-p * us[i - 1] - q * us[i - 2]);
          const D = p * p - 4 * q; let cf, scale, roots;
          if (D === 0 && p === 0) { cf = (n) => (n === 0 ? u0 : n === 1 ? u1 : 0); scale = () => 1; roots = R`m = 0` + ' (twice)'; }
          else if (D === 0) { const al = -p / 2, A = u0, B = u1 / al - u0; cf = (n) => (A + B * n) * Math.pow(al, n); scale = (n) => (Math.abs(A) + Math.abs(B * n)) * Math.pow(Math.abs(al), n); roots = R`m = ${nf(al)}` + ' (twice)'; }
          else {
            const sq = csqrt(D), al = [(-p + sq[0]) / 2, sq[1] / 2], be = [(-p - sq[0]) / 2, -sq[1] / 2];
            const B = csub([u1, 0], [al[0] * u0, al[1] * u0]); const Bc = cdiv(B, csub(be, al)), Ac = csub([u0, 0], Bc);
            function cdiv(z, w) { const d = w[0] * w[0] + w[1] * w[1]; return [(z[0] * w[0] + z[1] * w[1]) / d, (z[1] * w[0] - z[0] * w[1]) / d]; }
            const cm = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
            cf = (n) => cadd(cm(Ac, cpow(al, n)), cm(Bc, cpow(be, n)))[0];
            scale = (n) => Math.hypot(...Ac) * Math.pow(Math.hypot(...al), n) + Math.hypot(...Bc) * Math.pow(Math.hypot(...be), n);
            roots = D > 0 ? R`m = ${nf(al[0])}, \ ${nf(be[0])}` : R`m = ${nf(al[0])} \pm ${nf(al[1])}i`;
          }
          const ok = us.every((u, n) => Math.abs(u - cf(n)) <= 1e-9 * (1 + scale(n)));
          return { a: us[N], b: cf(N), ok,
            note: R`Roots $${roots}$. The closed form matches every term from $u_0$ to $u_{12}$.`,
            fig: { x: [-0.5, N + 0.5], polys: N ? [{ p: us.slice(0, N + 1).map((u, i) => [i, u]), open: true, c: 5, w: 1 }] : [], pts: us.slice(0, N + 1).map((u, i) => ({ x: i, y: u, c: 0, r: 5 })).concat(us.slice(0, N + 1).map((u, i) => ({ x: i, y: cf(i), c: 1, r: 2.5 }))) } };
        } }
    ],

    'fp2-matrix': [
      { v: { a: [-4, 5, 1, 4], b: [-4, 4, 1, 1], c: [-4, 4, 1, 2], d: [-4, 5, 1, 3] },
        sim: R`Turn a unit vector $\mathbf v$ all the way round and watch $M\mathbf v$: find, by searching 720 directions and homing in, the ones where $M\mathbf v$ is parallel to $\mathbf v$, and measure the scale factor. The characteristic equation $\det(M - \lambda I) = \lambda^2 - (a + d)\lambda + (ad - bc) = 0$ predicts them.`,
        a: 'Scale factors of the directions kept', b: R`Roots of $\det(M - \lambda I) = 0$`,
        run: (v) => {
          const { a, b, c, d } = v, M = (x, y) => [a * x + b * y, c * x + d * y];
          const f = (t) => { const x = Math.cos(t), y = Math.sin(t), m = M(x, y); return x * m[1] - y * m[0]; };
          const lam = (t) => { const x = Math.cos(t), y = Math.sin(t), m = M(x, y); return x * m[0] + y * m[1]; };
          let found = [], dirs = [];
          if (b === 0 && c === 0 && a === d) { found = [a]; dirs = [0, Math.PI / 2]; }
          else {
            const N = 720, h = Math.PI / N, F = []; for (let i = 0; i <= N + 1; i++) F.push(f(i * h));
            const scale = Math.abs(a) + Math.abs(b) + Math.abs(c) + Math.abs(d);
            for (let i = 0; i < N; i++) {
              const f0 = F[i], f1 = F[i + 1];
              if (f0 === 0) dirs.push(i * h);
              else if (f0 * f1 < 0) { let lo = i * h, hi = lo + h; for (let j = 0; j < 60; j++) { const m = (lo + hi) / 2; if (f(m) * f0 > 0) lo = m; else hi = m; } dirs.push((lo + hi) / 2); }
              else if (i > 0 && F[i - 1] * f0 > 0 && f0 * f1 > 0 && Math.abs(f0) <= Math.abs(F[i - 1]) && Math.abs(f0) <= Math.abs(f1)) {
                let lo = (i - 1) * h, hi = (i + 1) * h; const g = (Math.sqrt(5) - 1) / 2;
                for (let j = 0; j < 80; j++) { const m1 = hi - g * (hi - lo), m2 = lo + g * (hi - lo); if (Math.abs(f(m1)) < Math.abs(f(m2))) hi = m2; else lo = m1; }
                const m = (lo + hi) / 2; if (Math.abs(f(m)) < 1e-12 * scale) dirs.push(m);
              }
            }
            dirs.forEach((t) => { const l = lam(t); if (!found.some((x) => Math.abs(x - l) < 1e-5)) found.push(l); });
          }
          found.sort((x, y) => y - x);
          const tr = a + d, det = a * d - b * c, D = tr * tr - 4 * det;
          const pred = D < 0 ? [] : D === 0 ? [tr / 2] : [(tr + Math.sqrt(D)) / 2, (tr - Math.sqrt(D)) / 2];
          const say = (L) => (L.length ? '$\\lambda = ' + L.map((x) => nf(x)).join(R`, \ `) + '$' : 'none: every vector turns');
          const ok = found.length === pred.length && found.every((x, i) => Math.abs(x - pred[i]) < 1e-6 * Math.max(1, Math.abs(pred[i])));
          const circle = [], ell = []; for (let i = 0; i <= 72; i++) { const t = 2 * Math.PI * i / 72; circle.push([Math.cos(t), Math.sin(t)]); ell.push(M(Math.cos(t), Math.sin(t))); }
          const ext = Math.max(1.2, ...ell.map((p) => Math.max(Math.abs(p[0]), Math.abs(p[1])))) * 1.1;
          const segs = [], arrows = [];
          dirs.slice(0, 2).forEach((t) => { const x = Math.cos(t), y = Math.sin(t), m = M(x, y); segs.push({ x1: -ext * 2 * x, y1: -ext * 2 * y, x2: ext * 2 * x, y2: ext * 2 * y, c: 1, d: true, w: 1.5 }); arrows.push({ x1: 0, y1: 0, x2: m[0], y2: m[1], c: 2 }, { x1: 0, y1: 0, x2: x, y2: y, c: 3 }); });
          return { a: say(found), b: say(pred), ok,
            note: D < 0 ? R`The characteristic equation has discriminant ${D} < 0: no real eigenvalues, and the search finds no direction that is kept.` : D === 0 && !(b === 0 && c === 0 && a === d) ? R`A repeated eigenvalue: the search finds only one direction kept (the gradient of $\mathbf v \times M\mathbf v$ just touches 0).` : b === 0 && c === 0 && a === d ? R`$M = ${a}I$: every direction is kept.` : R`Gold dashed: the directions kept. Green: $\mathbf v$; pink: $M\mathbf v = \lambda\mathbf v$.`,
            fig: { x: [-ext, ext], y: [-ext, ext], eq: true, polys: [{ p: circle, c: 5, w: 1 }, { p: ell, c: 0 }], segs, arrows } };
        } },
      { v: { a: [-3, 5, 1, 4], c: [-3, 4, 1, 2], d: [-3, 5, 1, 3], n: [1, 10, 1, 5] },
        sim: R`Take $M = \begin{pmatrix} a & 1 \\ c & d \end{pmatrix}$ and multiply it by itself $n$ times. Then find its eigenvalues and eigenvectors, put them in $P$ and $D$, and work out $PD^nP^{-1}$, which only needs powers of two numbers. Complex eigenvalues work just as well.`,
        a: R`$M^n$ by repeated multiplying`, b: R`$PD^nP^{-1}$`,
        run: (v, S) => {
          const { a, c, d, n } = v, M = [[a, 1], [c, d]];
          let Mn = M; for (let i = 1; i < n; i++) Mn = S.mul(Mn, M);
          const tr = a + d, D = (a - d) * (a - d) + 4 * c, cm = S.cmul, cdv = S.cdiv;
          let F, note, l1, l2;
          if (D === 0) {
            const l = tr / 2, ln = Math.pow(l, n), ln1 = n * Math.pow(l, n - 1), t = l - a;
            const P = [[1, 0], [t, 1]], J = [[ln, ln1], [0, ln]], Pi = [[1, 0], [-t, 1]];
            F = S.mul(S.mul(P, J), Pi); l1 = l2 = [l, 0];
            note = R`A repeated eigenvalue $\lambda = ${nf(l)}$ with only one eigenvector: $M$ cannot be diagonalised, so $PJ^nP^{-1}$ with $J = \begin{pmatrix} \lambda & 1 \\ 0 & \lambda \end{pmatrix}$ is used instead.`;
          } else {
            const sq = csqrt(D); l1 = [(tr + sq[0]) / 2, sq[1] / 2]; l2 = [(tr - sq[0]) / 2, -sq[1] / 2];
            const P = [[[1, 0], [1, 0]], [csub(l1, [a, 0]), csub(l2, [a, 0])]], det = csub(l2, l1);
            const Pi = [[cdv(P[1][1], det), cdv([-P[0][1][0], -P[0][1][1]], det)], [cdv([-P[1][0][0], -P[1][0][1]], det), cdv(P[0][0], det)]];
            const Dn = [cpow(l1, n), cpow(l2, n)];
            F = [[0, 0], [0, 0]].map((r, i) => r.map((_, j) => cadd(cm(cm(P[i][0], Dn[0]), Pi[0][j]), cm(cm(P[i][1], Dn[1]), Pi[1][j]))[0]));
            note = D > 0 ? R`Eigenvalues ${nf(l1[0])} and ${nf(l2[0])}, eigenvectors $\binom{1}{\lambda - a}$.` : R`Complex eigenvalues $${nf(l1[0])} \pm ${nf(l1[1])}i$: $P$ and $D$ are complex, but $PD^nP^{-1}$ comes out real.`;
          }
          const big = Math.max(1, ...Mn.flat().map(Math.abs)), ok = Mn.every((r, i) => r.every((x, j) => Math.abs(x - F[i][j]) <= 1e-8 * big));
          const pts = [], segs = []; let w = [1, 0.3];
          for (let k = 0; k <= n; k++) { const L = Math.hypot(w[0], w[1]); pts.push({ x: w[0] / L, y: w[1] / L, c: k === n ? 1 : 0, r: k === n ? 5 : 3.5, l: k === 0 ? '0' : k === n ? String(n) : '' }); w = [M[0][0] * w[0] + M[0][1] * w[1], M[1][0] * w[0] + M[1][1] * w[1]]; }
          if (D >= 0) [l1, l2].forEach((l) => { const x = 1, y = l[0] - a, L = Math.hypot(x, y); segs.push({ x1: -1.6 * x / L, y1: -1.6 * y / L, x2: 1.6 * x / L, y2: 1.6 * y / L, c: 1, d: true, w: 1.5 }); });
          const circle = []; for (let i = 0; i <= 72; i++) circle.push([Math.cos(2 * Math.PI * i / 72), Math.sin(2 * Math.PI * i / 72)]);
          return { a: pmat(Mn, tidy), b: pmat(F, tidy), ok,
            note: note + R` The dots show the direction of $M^k\binom{1}{0.3}$ for $k = 0, \ldots, n$: they swing towards the eigenvector whose eigenvalue is largest in size.`,
            fig: { x: [-1.7, 1.7], y: [-1.3, 1.3], eq: true, polys: [{ p: circle, c: 5, w: 1 }], segs, pts } };
        } }
    ],

    'fp2-integ': [
      { v: { f: [1, 3, 1, 1], a: [-1, 1, 0.1, 0], w: [0.2, 2, 0.1, 1] },
        lab: { f: R`\text{curve}`, w: R`b - a` },
        sim: R`Curve 1 is $y = x^2$, 2 is $y = \cosh x$, 3 is $y = \sin x$. Lay 20 000 tiny straight chords along it from $a$ to $b$ and add up their lengths. The formula adds up $\sqrt{1 + (y')^2}\,\delta x$ instead, as an integral. The gold chords show the idea with only 6.`,
        a: 'Total length of 20 000 chords', b: R`$\int_a^b \sqrt{1 + (y')^2}\,dx$`,
        run: (v, S) => {
          const C = curves[v.f], a = v.a, b = v.a + v.w, N = 20000, h = (b - a) / N;
          let s = 0; for (let i = 0; i < N; i++) s += Math.hypot(h, C.y(a + (i + 1) * h) - C.y(a + i * h));
          const I = S.area((x) => Math.sqrt(1 + C.d(x) ** 2), a, b, 2000);
          const six = []; for (let i = 0; i <= 6; i++) six.push([a + i * v.w / 6, C.y(a + i * v.w / 6)]);
          let s6 = 0; for (let i = 0; i < 6; i++) s6 += Math.hypot(six[i + 1][0] - six[i][0], six[i + 1][1] - six[i][1]);
          return { a: s, b: I, tol: 1e-6,
            note: R`For $${C.t}$: with only 6 chords the total is ${nf(s6)}, a little short, because each chord cuts a corner.`,
            fig: { x: [a - 0.4, b + 0.4], fns: [{ f: C.y }], polys: [{ p: six, open: true, c: 1, w: 1.5 }], pts: [{ x: a, y: C.y(a), l: 'a' }, { x: b, y: C.y(b), l: 'b' }] } };
        } },
      { v: { f: [1, 3, 1, 2], a: [0, 1.5, 0.1, 0], w: [0.2, 1.5, 0.1, 1] },
        lab: { f: R`\text{curve}`, w: R`b - a` },
        sim: R`Rotate the arc (1: $y = x^2$, 2: $y = \cosh x$, 3: $y = \sin x$) from $a$ to $b$ about the $x$-axis. Cut the surface into 20 000 thin bands, each a slice of a cone with area $\pi(y_1 + y_2) \times \text{slant}$, and add them up. The formula is $2\pi\int y\,ds$.`,
        a: 'Area of 20 000 cone slices', b: R`$2\pi\int_a^b y\sqrt{1 + (y')^2}\,dx$`,
        run: (v, S) => {
          const C = curves[v.f], a = v.a, b = v.a + v.w, N = 20000, h = (b - a) / N;
          let A = 0; for (let i = 0; i < N; i++) { const y1 = C.y(a + i * h), y2 = C.y(a + (i + 1) * h); A += Math.PI * (y1 + y2) * Math.hypot(h, y2 - y1); }
          const I = 2 * Math.PI * S.area((x) => C.y(x) * Math.sqrt(1 + C.d(x) ** 2), a, b, 2000);
          const segs = []; for (let i = 0; i <= 6; i++) { const x = a + i * v.w / 6, y = C.y(x); segs.push({ x1: x, y1: -y, x2: x, y2: y, c: 1, d: true, w: 1.2 }); }
          return { a: A, b: I, tol: 1e-6,
            note: R`For $${C.t}$ from ${nf(a, 2)} to ${nf(b, 2)}. The dashed lines are band edges: circles seen side on.`,
            fig: { x: [a - 0.3, b + 0.3], fns: [{ f: C.y, a, b }, { f: (x) => -C.y(x), a, b, c: 0 }, { f: C.y, c: 5, w: 1 }], segs } };
        } }
    ]
  });
})();
