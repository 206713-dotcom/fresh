/* Elements — Prove it simulations: Further Mathematics · Decision Mathematics 2. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const nf = (x, d = 4) => String(+(+x).toFixed(d)).replace(/^-/, '−');
  const LET = (i) => String.fromCharCode(65 + i);
  /* a small instance chosen by the sliders (and, in the random tests, by S.rand too); fixed() ignores S, for simulations that draw their own trials */
  const mulb = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const mk = (h, k) => { k.forEach((x) => { h = Math.imul(h ^ Math.round(x * 997 + 13), 2654435761) >>> 0; }); const r = mulb(h); return { r, int: (a, b) => a + Math.floor(r() * (b - a + 1)) }; };
  const inst = (S, ...k) => mk(Math.floor(S.rand() * 4294967296) >>> 0, k);
  const fixed = (...k) => mk(12345, k);
  const perms = (n) => { const out = [], p = [], used = Array(n).fill(false); const go = () => { if (p.length === n) { out.push(p.slice()); return; } for (let i = 0; i < n; i++) if (!used[i]) { used[i] = true; p.push(i); go(); p.pop(); used[i] = false; } }; go(); return out; };
  /* the largest flow from s to t, by augmenting along shortest routes; F[u][w] is the flow on u → w */
  const maxflow = (C, s, t) => {
    const n = C.length, F = C.map((r) => r.map(() => 0)); let tot = 0;
    for (;;) {
      const prev = Array(n).fill(-1); prev[s] = s; const q = [s];
      while (q.length && prev[t] < 0) { const u = q.shift(); for (let w = 0; w < n; w++) if (prev[w] < 0 && C[u][w] - F[u][w] > 0) { prev[w] = u; q.push(w); } }
      if (prev[t] < 0) break;
      let b = Infinity; for (let w = t; w !== s; w = prev[w]) b = Math.min(b, C[prev[w]][w] - F[prev[w]][w]);
      for (let w = t; w !== s; w = prev[w]) { F[prev[w]][w] += b; F[w][prev[w]] -= b; }
      tot += b;
    }
    return { tot, F };
  };
  /* arcs as arrows with labels, nodes as points */
  const arcs = (P, A, o = {}) => {
    const arrows = [], text = [], pts = [];
    A.forEach((a) => {
      const [x1, y1] = P[a.i], [x2, y2] = P[a.j], L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L, sh = o.sh || 0.17, t = o.t || 0.5;
      arrows.push({ x1: x1 + sh * ux, y1: y1 + sh * uy, x2: x2 - sh * ux, y2: y2 - sh * uy, c: a.c != null ? a.c : 5, w: a.lw || 1.5, d: a.d });
      if (a.lab != null) text.push({ x: x1 + t * (x2 - x1) - uy * 0.17, y: y1 + t * (y2 - y1) + ux * 0.17 - 0.06, s: String(a.lab), c: a.tc != null ? a.tc : 4 });
    });
    P.forEach((p, i) => { if (!o.skip || !o.skip.includes(i)) pts.push({ x: p[0], y: p[1], c: o.vc ? o.vc[i] : 0, l: o.vl ? o.vl[i] : '' }); });
    return { arrows, text, pts };
  };
  /* flow networks: S = 0, internal nodes 1 … k, T = k + 1 */
  const LAY = { 2: [[0, 0], [2, 1], [2, -1], [4, 0]], 3: [[0, 0], [1.4, 1], [1.4, -1], [2.7, 0], [4, 0]], 4: [[0, 0], [1.3, 1], [1.3, -1], [2.7, 1], [2.7, -1], [4, 0]] };
  const NAME = (k) => (i) => (i === 0 ? 'S' : i === k + 1 ? 'T' : LET(i - 1));
  const flowNet = (G, k) => {
    const P = LAY[k], n = k + 2, A = [], has = (i, j) => A.some((a) => a.i === i && a.j === j);
    for (let u = 0; u < n; u++) for (let w = u + 1; w < n; w++) {
      if (u === 0 && w === n - 1) continue;
      let i = u, j = w; if (P[u][0] > P[w][0]) [i, j] = [w, u]; else if (P[u][0] === P[w][0] && G.r() < 0.5) [i, j] = [w, u];
      if (i === n - 1 || j === 0) continue;
      if (G.r() < 0.6) A.push({ i, j, cap: G.int(1, 9) });
    }
    for (let v = 1; v <= k; v++) { if (!A.some((a) => a.j === v)) A.push({ i: 0, j: v, cap: G.int(1, 9) }); if (!A.some((a) => a.i === v)) A.push({ i: v, j: n - 1, cap: G.int(1, 9) }); }
    const C = [...Array(n)].map(() => Array(n).fill(0)); A.forEach((a) => { C[a.i][a.j] = a.cap; });
    return { P, A, C, n, has };
  };
  const side = (mask, k) => (i) => (i === 0 ? true : i === k + 1 ? false : !!(mask & (1 << (i - 1))));
  const cutCap = (A, src, up = (a) => a.cap, low = () => 0) => A.reduce((s, a) => s + (src(a.i) && !src(a.j) ? up(a) : !src(a.i) && src(a.j) ? -low(a) : 0), 0);
  /* stage networks for dynamic programming */
  const stages = (G, T, s) => {
    const L = [[0]]; let id = 1; for (let t = 0; t < T; t++) L.push([...Array(s)].map(() => id++)); L.push([id++]);
    const A = [], P = [];
    L.forEach((lay, t) => lay.forEach((u, q) => { P[u] = [t, (lay.length - 1) / 2 - q]; }));
    for (let t = 0; t + 1 < L.length; t++) {
      for (const u of L[t]) for (const w of L[t + 1]) if (L[t].length === 1 || L[t + 1].length === 1 || G.r() < 0.6) A.push({ i: u, j: w, w: G.int(1, 9) });
      for (const w of L[t + 1]) if (!A.some((a) => a.j === w)) A.push({ i: G.int(0, L[t].length - 1) + L[t][0], j: w, w: G.int(1, 9) });
      for (const u of L[t]) if (!A.some((a) => a.i === u)) A.push({ i: u, j: L[t + 1][G.int(0, L[t + 1].length - 1)], w: G.int(1, 9) });
    }
    return { L, A, P, N: id };
  };
  const stageFig = (P, A, N, vl, best, T) => {
    const on = new Set(); for (let q = 0; q + 1 < best.length; q++) on.add(best[q] + ',' + best[q + 1]);
    A.forEach((a) => { const g = on.has(a.i + ',' + a.j); a.c = g ? 1 : 5; a.lw = g ? 2.6 : 1.3; a.lab = a.w; a.tc = g ? 1 : 4; });
    const F = arcs(P, A, { t: 0.3, sh: 0.1 });
    P.forEach((p, i) => { if (vl[i] !== '') F.text.push({ x: p[0] + 0.06, y: p[1] + 0.2, s: vl[i], c: 3, al: 'left' }); });
    return Object.assign({ x: [-0.3, T + 1.45], y: [-1.5, 1.5], axes: false }, F);
  };
  /* recurrence closed forms for u_{n+2} = p u_{n+1} + q u_n */
  const cm = (z, w) => [z[0] * w[0] - z[1] * w[1], z[0] * w[1] + z[1] * w[0]];
  const cdv = (z, w) => { const d = w[0] * w[0] + w[1] * w[1]; return [(z[0] * w[0] + z[1] * w[1]) / d, (z[1] * w[0] - z[0] * w[1]) / d]; };
  const cpow = (z, n) => { const r = Math.pow(Math.hypot(z[0], z[1]), n), t = Math.atan2(z[1], z[0]) * n; return [r * Math.cos(t), r * Math.sin(t)]; };
  /* a random distribution: k probabilities, multiples of 0.05 */
  const probs = (G, k) => { const c = Array(k).fill(1); for (let i = k; i < 20; i++) c[G.int(0, k - 1)]++; return c.map((x) => x / 20); };
  const pick = (u, p) => { let s = 0; for (let i = 0; i < p.length; i++) { s += p[i]; if (u < s) return i; } return p.length - 1; };

  EL.prove.add({
    'd2-transport': [
      { v: { m: [2, 3, 1, 3], n: [2, 4, 1, 3], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, m: R`\text{sources}`, n: R`\text{destinations}` },
        sim: R`A random transportation problem, started by the north-west corner method. Solve $R_i + K_j = C_{ij}$ in the used cells, with $R_1 = 0$. The shadow costs then price the whole plan: adding up cost × units cell by cell gives the same total as $\sum R_i \times \text{supply}_i + \sum K_j \times \text{demand}_j$.`,
        a: 'Total cost, cell by cell', b: R`$\sum R_i s_i + \sum K_j d_j$`,
        run: (v, S) => {
          const T = transport(inst(S, v.m, v.n, v.seed), v.m, v.n);
          const { m, n, C, X, U, Rr, K, sup, dem } = T;
          let a = 0; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) a += X[i][j] * C[i][j];
          const b = sup.reduce((s, x, i) => s + x * Rr[i], 0) + dem.reduce((s, x, j) => s + x * K[j], 0);
          const fine = U.every((r, i) => r.every((u, j) => !u || Rr[i] + K[j] === C[i][j]));
          return { a, b, ok: a === b && fine,
            note: R`Shadow costs $R = ${Rr.join(', ')}$ and $K = ${K.join(', ')}$; in every used cell $R_i + K_j = C_{ij}$.`.replace(/-/g, '−'),
            fig: tableFig(T, null) };
        } },
      { v: { m: [2, 3, 1, 3], n: [2, 4, 1, 3], seed: [1, 40, 1, 1], k: [1, 6, 1, 1] },
        lab: { seed: R`\text{example}`, m: R`\text{sources}`, n: R`\text{destinations}`, k: R`\text{empty cell}` },
        sim: R`A random transportation problem, started by the north-west corner method. Move one unit into an empty cell round its stepping-stone cycle (+ and − in turn through used cells) and work out how much the total cost changes. The improvement index says $I_{ij} = C_{ij} - R_i - K_j$.`,
        a: 'Change in total cost, moving 1 unit', b: R`$C_{ij} - R_i - K_j$`,
        run: (v, S) => {
          const T = transport(inst(S, v.m, v.n, v.seed), v.m, v.n), { m, n, C, X, U, Rr, K } = T;
          const empty = []; for (let i = 0; i < m; i++) for (let j = 0; j < n; j++) if (!U[i][j]) empty.push([i, j]);
          if (!empty.length) return { a: 0, b: 0, note: 'Every cell is used.', fig: tableFig(T, null) };
          const [ei, ej] = empty[(v.k - 1) % empty.length];
          /* the cycle: the route through used cells from row ei to column ej */
          const prev = new Map([['r' + ei, null]]), q = ['r' + ei];
          while (q.length) { const x = q.shift(), r = x[0] === 'r', a = +x.slice(1); for (let t = 0; t < (r ? n : m); t++) { const y = (r ? 'c' : 'r') + t, cell = r ? U[a][t] : U[t][a]; if (cell && !prev.has(y)) { prev.set(y, x); q.push(y); } } }
          const route = []; for (let x = 'c' + ej; x; x = prev.get(x)) route.unshift(x);
          const cyc = [[ei, ej, 1]]; for (let s = 0; s + 1 < route.length; s++) { const a = route[s], b = route[s + 1], i = +(a[0] === 'r' ? a : b).slice(1), j = +(a[0] === 'c' ? a : b).slice(1); cyc.push([i, j, s % 2 ? 1 : -1]); }
          const cost = (Y) => Y.reduce((s, r, i) => s + r.reduce((t, x, j) => t + x * C[i][j], 0), 0), Y = X.map((r) => r.slice());
          cyc.forEach(([i, j, s]) => { Y[i][j] += s; });
          const all = empty.map(([i, j]) => C[i][j] - Rr[i] - K[j]);
          return { a: cost(Y) - cost(X), b: C[ei][ej] - Rr[ei] - K[ej],
            note: (R`Cell (${ei + 1}, ${ej + 1}): $${C[ei][ej]} - (${Rr[ei]}) - (${K[ej]})$. All the indices: ${all.join(', ')}. ` + (Math.min(...all) >= 0 ? 'None is negative: this plan is already optimal.' : 'A negative index means moving units there saves money.')).replace(/-/g, '−'),
            fig: tableFig(T, cyc) };
        } }
    ],

    'd2-alloc': [
      { v: { n: [2, 5, 1, 4], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, n: R`n \text{ workers}` },
        sim: R`A random $n \times n$ cost table. Try every allocation of workers to tasks and find the cheapest. Then reduce the table: take the least entry $r_i$ from each row, then the least $k_j$ from each column. Every allocation drops by the same $\sum r_i + \sum k_j$, so the best allocation on the reduced table is still the best.`,
        a: 'Cheapest allocation, every one tried', b: R`Best on reduced $+ \sum r_i + \sum k_j$`,
        run: (v, S) => {
          const G = inst(S, v.n, v.seed), n = v.n, C = [...Array(n)].map(() => [...Array(n)].map(() => G.int(1, 20)));
          const r = C.map((row) => Math.min(...row)), D = C.map((row, i) => row.map((x) => x - r[i]));
          const k = [...Array(n)].map((_, j) => Math.min(...D.map((row) => row[j]))); D.forEach((row) => row.forEach((x, j) => { row[j] = x - k[j]; }));
          const tot = (M, p) => p.reduce((s, j, i) => s + M[i][j], 0), all = perms(n), sh = r.reduce((s, x) => s + x, 0) + k.reduce((s, x) => s + x, 0);
          const A = all.map((p) => tot(C, p)), B = all.map((p) => tot(D, p)), ma = Math.min(...A), mb = Math.min(...B);
          const same = A.every((x, i) => x - B[i] === sh) && all.every((_, i) => (A[i] === ma) === (B[i] === mb));
          const best = all[A.indexOf(ma)];
          return { a: ma, b: mb + sh, ok: ma === mb + sh && same,
            note: R`All ${all.length} allocations cost exactly ${sh} less on the reduced table, so the same ones are cheapest. Gold rings: a cheapest allocation; green: zeros.`,
            fig: twoTables(C, D, best, null, 'cost', 'reduced') };
        } },
      { v: { n: [3, 5, 1, 4], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, n: R`n \text{ workers}` },
        sim: R`A reduced cost table whose zeros can be covered by fewer than $n$ lines (found by trying every set of lines). Take the least uncovered entry $m$ from the uncovered entries and add it where lines cross. Try every allocation before and after: each changes by the same amount, so the best allocation is unchanged.`,
        a: 'Cheapest allocation before adjusting', b: 'Cheapest after, corrected',
        run: (v, S) => {
          const G = inst(S, v.n, v.seed), n = v.n; let D, cov;
          for (let tries = 0; tries < 60; tries++) {
            const C = [...Array(n)].map(() => [...Array(n)].map(() => G.int(1, 15)));
            const r = C.map((row) => Math.min(...row)); D = C.map((row, i) => row.map((x) => x - r[i]));
            const k = [...Array(n)].map((_, j) => Math.min(...D.map((row) => row[j]))); D.forEach((row) => row.forEach((x, j) => { row[j] = x - k[j]; }));
            cov = null;
            for (let mask = 0; mask < 1 << (2 * n); mask++) {
              const rows = [...Array(n)].map((_, i) => !!(mask & (1 << i))), cols = [...Array(n)].map((_, j) => !!(mask & (1 << (n + j)))), size = rows.filter(Boolean).length + cols.filter(Boolean).length;
              if (cov && size >= cov.size) continue;
              if (D.every((row, i) => row.every((x, j) => x !== 0 || rows[i] || cols[j]))) cov = { rows, cols, size };
            }
            if (cov.size < n) break;
          }
          const { rows, cols, size } = cov; let m = Infinity;
          D.forEach((row, i) => row.forEach((x, j) => { if (!rows[i] && !cols[j]) m = Math.min(m, x); }));
          if (!Number.isFinite(m)) m = 0;
          const E = D.map((row, i) => row.map((x, j) => x + (rows[i] && cols[j] ? m : !rows[i] && !cols[j] ? -m : 0)));
          const tot = (M, p) => p.reduce((s, j, i) => s + M[i][j], 0), all = perms(n), sh = m * (n - size);
          const A = all.map((p) => tot(D, p)), B = all.map((p) => tot(E, p)), ma = Math.min(...A), mb = Math.min(...B);
          const same = A.every((x, i) => x - B[i] === sh) && all.every((_, i) => (A[i] === ma) === (B[i] === mb));
          return { a: ma, b: mb + sh, ok: ma === mb + sh && same,
            note: size < n ? R`The zeros need only ${size} lines (gold), fewer than ${n}; $m = ${m}$. Every allocation drops by $m(n - \text{lines}) = ${sh}$.` : R`The zeros here already need ${n} lines, so no adjustment is needed.`,
            fig: twoTables(D, E, all[A.indexOf(ma)], cov, 'reduced', 'adjusted') };
        } }
    ],

    'd2-flows1': [
      { v: { k: [2, 4, 1, 3], seed: [1, 40, 1, 1], cut: [0, 15, 1, 1] },
        lab: { seed: R`\text{example}`, k: R`\text{inner nodes}`, cut: R`\text{cut}` },
        sim: R`A random network. Choose a cut: the inner nodes on the source side are blue, those on the sink side pink. Its capacity adds only the forward arcs (gold); arcs crossing back (dashed) add nothing. Find the maximum flow by augmenting paths: it can never be more than the cut.`,
        a: 'Maximum flow (augmenting paths)', b: 'Capacity of this cut',
        run: (v, S) => {
          const k = v.k, { P, A, C, n } = flowNet(inst(S, k, v.seed), k), mask = v.cut % (1 << k), src = side(mask, k), nm = NAME(k);
          const { tot, F } = maxflow(C, 0, n - 1), cap = cutCap(A, src);
          let mc = Infinity; for (let s = 0; s < 1 << k; s++) mc = Math.min(mc, cutCap(A, side(s, k)));
          const fw = A.filter((a) => src(a.i) && !src(a.j)), bw = A.filter((a) => !src(a.i) && src(a.j));
          A.forEach((a) => { const f = src(a.i) && !src(a.j), b = !src(a.i) && src(a.j); a.c = f ? 1 : 5; a.lw = f ? 2.6 : 1.4; a.d = b; a.lab = Math.max(0, F[a.i][a.j]) + '/' + a.cap; a.tc = f ? 1 : 4; });
          return { a: tot, b: cap, ok: tot <= cap,
            note: R`Forward: ${fw.map((a) => nm(a.i) + nm(a.j) + ' ' + a.cap).join(' + ') || 'none'}` + (bw.length ? R`; back (not counted): ${bw.map((a) => nm(a.i) + nm(a.j)).join(', ')}` : '') + R`. Arcs show flow/capacity. The smallest cut is ${mc}` + (cap === mc ? ': this one.' : '.'),
            fig: Object.assign({ x: [-0.5, 4.6], y: [-1.5, 1.5], eq: true, axes: false }, arcs(P, A, { vc: P.map((_, i) => (src(i) ? 0 : 2)), vl: P.map((_, i) => nm(i)) })) };
        } },
      { v: { k: [2, 4, 1, 4], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, k: R`\text{inner nodes}` },
        sim: R`A random network. Try every cut, every way of putting the inner nodes on the source or sink side, and find the smallest capacity. Then find the largest flow by augmenting paths. The theorem says they are equal.`,
        a: 'Smallest cut, every cut tried', b: 'Maximum flow (augmenting paths)',
        run: (v, S) => {
          const k = v.k, { P, A, C, n } = flowNet(inst(S, k, v.seed), k), nm = NAME(k);
          const { tot, F } = maxflow(C, 0, n - 1);
          let mc = Infinity, mm = 0; for (let s = 0; s < 1 << k; s++) { const c = cutCap(A, side(s, k)); if (c < mc) { mc = c; mm = s; } }
          const src = side(mm, k);
          A.forEach((a) => { const f = src(a.i) && !src(a.j); a.c = f ? 1 : 5; a.lw = f ? 2.6 : 1.4; a.lab = Math.max(0, F[a.i][a.j]) + '/' + a.cap; a.tc = f ? 1 : 4; });
          return { a: mc, b: tot,
            note: R`All ${1 << k} cuts tried; the smallest (gold arcs, blue nodes on the source side) is ${mc}. Its arcs are all full in the maximum flow.`,
            fig: Object.assign({ x: [-0.5, 4.6], y: [-1.5, 1.5], eq: true, axes: false }, arcs(P, A, { vc: P.map((_, i) => (src(i) ? 0 : 2)), vl: P.map((_, i) => nm(i)) })) };
        } }
    ],

    'd2-flows2': [
      { v: { k: [2, 3, 1, 3], seed: [1, 40, 1, 1], cut: [0, 7, 1, 1] },
        lab: { seed: R`\text{example}`, k: R`\text{inner nodes}`, cut: R`\text{cut}` },
        sim: R`Arcs with lower and upper capacities, shown as $l$–$u$. Find the largest feasible flow by trying every whole-number flow that fits. A cut's capacity is $\sum u$ over forward arcs minus $\sum l$ over arcs crossing back (dashed), because those must carry at least $l$ back. No feasible flow can beat it.`,
        a: 'Largest flow, every flow tried', b: R`$\sum u_{\text{forward}} - \sum l_{\text{back}}$`,
        run: (v, S) => {
          const G = inst(S, v.k, v.seed), k = v.k, nm = NAME(k);
          const P = k === 2 ? [[0, 0], [2, 1], [2, -1], [4, 0]] : [[0, 0], [1.4, 1], [1.4, -1], [2.7, 0], [4, 0]];
          const A = (k === 2 ? [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3]] : [[0, 1], [0, 2], [1, 2], [1, 3], [2, 3], [3, 4], [2, 4]]).map(([i, j]) => ({ i, j, f: 0 }));
          const routes = k === 2 ? [[0, 3], [1, 4], [0, 2, 4]] : [[0, 3, 5], [1, 4, 5], [1, 6], [0, 2, 6], [0, 2, 4, 5]];
          routes.forEach((r) => { const x = G.int(0, 3); r.forEach((a) => { A[a].f += x; }); });
          A.forEach((a) => { a.l = Math.max(0, a.f - G.int(0, 2)); a.u = a.f + G.int(0, 2); if (!a.u) a.u = G.int(1, 2); });
          const n = k + 2, f = Array(A.length).fill(0), last = [...Array(n)].map((_, x) => Math.max(...A.map((a, q) => (a.i === x || a.j === x ? q : -1))));
          let best = -Infinity, bf = null;
          const bal = (x) => A.reduce((s, a, q) => s + (a.j === x ? f[q] : 0) - (a.i === x ? f[q] : 0), 0);
          const go = (q) => {
            if (q === A.length) { const val = A.reduce((s, a, t) => s + (a.i === 0 ? f[t] : 0), 0); if (val > best) { best = val; bf = f.slice(); } return; }
            for (let x = A[q].l; x <= A[q].u; x++) { f[q] = x; let okk = true; for (let y = 1; y <= k; y++) if (last[y] === q && bal(y) !== 0) okk = false; if (okk) go(q + 1); }
          };
          go(0);
          const mask = v.cut % (1 << k), src = side(mask, k), up = (a) => a.u, low = (a) => a.l, cap = cutCap(A, src, up, low);
          let mc = Infinity; for (let s = 0; s < 1 << k; s++) mc = Math.min(mc, cutCap(A, side(s, k), up, low));
          A.forEach((a, q) => { const fw = src(a.i) && !src(a.j), bk = !src(a.i) && src(a.j); a.c = fw ? 1 : 5; a.lw = fw ? 2.6 : 1.4; a.d = bk; a.lab = bf[q] + ' (' + a.l + '–' + a.u + ')'; a.tc = fw ? 1 : bk ? 2 : 4; });
          return { a: best, b: cap, ok: best <= cap && mc === best,
            note: R`Arcs show a largest flow, then (lower–upper). This cut: ${cap}. The smallest cut is ${mc}, equal to the largest flow.`,
            fig: Object.assign({ x: [-0.5, 4.6], y: [-1.5, 1.5], eq: true, axes: false }, arcs(P, A, { vc: P.map((_, i) => (src(i) ? 0 : 2)), vl: P.map((_, i) => nm(i)) })) };
        } },
      { v: { c: [1, 15, 1, 6], seed: [1, 40, 1, 12] },
        lab: { seed: R`\text{example}`, c: R`c \text{ (vertex } V)` },
        sim: R`Vertex $V$ can pass at most $c$ units. Find the largest flow by trying every whole-number flow, keeping only those with at most $c$ through $V$. Then split $V$ into $V_1 \to V_2$ with an arc of capacity $c$ (gold) and find the maximum flow of the new network by augmenting paths.`,
        a: 'Largest flow, every flow tried', b: R`Maximum flow with $V$ split`,
        run: (v, S) => {
          const G = inst(S, v.seed), c = v.c, cap = { SA: G.int(1, 8), SV: G.int(1, 8), AV: G.int(1, 8), AB: G.int(1, 8), VB: G.int(1, 8), VT: G.int(1, 8), BT: G.int(1, 8) };
          let best = 0;
          for (let sa = 0; sa <= cap.SA; sa++) for (let sv = 0; sv <= cap.SV; sv++) for (let av = 0; av <= cap.AV; av++) for (let vb = 0; vb <= cap.VB; vb++) {
            const ab = sa - av, vt = sv + av - vb, bt = ab + vb;
            if (ab < 0 || ab > cap.AB || sv + av > c || vt < 0 || vt > cap.VT || bt > cap.BT) continue;
            best = Math.max(best, sa + sv);
          }
          /* split network: S 0, A 1, V1 2, V2 3, B 4, T 5 */
          const E = [[0, 1, cap.SA], [0, 2, cap.SV], [1, 2, cap.AV], [1, 4, cap.AB], [2, 3, c], [3, 4, cap.VB], [3, 5, cap.VT], [4, 5, cap.BT]];
          const C = [...Array(6)].map(() => Array(6).fill(0)); E.forEach(([i, j, x]) => { C[i][j] = x; });
          const { tot, F } = maxflow(C, 0, 5);
          const P = [[0, 0], [1.3, 1.1], [1.3, -1], [2.4, -1], [2.7, 1.1], [4, 0]], nm = ['S', 'A', 'V₁', 'V₂', 'B', 'T'];
          const A = E.map(([i, j, x]) => ({ i, j, lab: Math.max(0, F[i][j]) + '/' + x, c: i === 2 && j === 3 ? 1 : 5, lw: i === 2 && j === 3 ? 2.6 : 1.4, tc: i === 2 && j === 3 ? 1 : 4 }));
          return { a: best, b: tot,
            note: R`Arcs show flow/capacity. ` + (F[2][3] < c ? R`Only ${F[2][3]} of the ${c} units $V$ could pass are used: something else limits the flow.` : R`$V$ is full: all ${c} units it can pass are used.`),
            fig: Object.assign({ x: [-0.5, 4.6], y: [-1.5, 1.6], eq: true, axes: false }, arcs(P, A, { vl: nm })) };
        } }
    ],

    'd2-dp': [
      { v: { T: [2, 5, 1, 3], s: [2, 3, 1, 3], seed: [1, 40, 1, 1], mode: [1, 2, 1, 1] },
        lab: { seed: R`\text{example}`, T: R`\text{stages}`, s: R`\text{states}`, mode: R`1 \text{ shortest}, 2 \text{ longest}` },
        sim: R`A random stage network. List every route from the start to the end and keep the shortest (or longest). Then work backwards with Bellman's principle: $V(s) = \min(w + V(\text{next}))$ over the arcs out of $s$ (max for longest), starting from $V = 0$ at the end. Each node shows its $V$.`,
        a: 'Best of every route listed', b: R`$V(\text{start})$, working back`,
        run: (v, S) => {
          const { L, A, P, N } = stages(inst(S, v.T, v.s, v.seed), v.T, v.s), mx = v.mode === 2, better = (x, y) => (mx ? x > y : x < y);
          const V = Array(N).fill(0), nxt = Array(N).fill(-1);
          for (let t = L.length - 2; t >= 0; t--) for (const u of L[t]) { let b = null; A.forEach((a) => { if (a.i === u && (b === null || better(a.w + V[a.j], b))) { b = a.w + V[a.j]; nxt[u] = a.j; } }); V[u] = b; }
          let best = null, bp = null, cnt = 0; const route = [0];
          const go = (u, s) => { if (u === N - 1) { cnt++; if (best === null || better(s, best)) { best = s; bp = route.slice(); } return; } A.forEach((a) => { if (a.i === u) { route.push(a.j); go(a.j, s + a.w); route.pop(); } }); };
          go(0, 0);
          return { a: best, b: V[0],
            note: R`${cnt} routes listed; the ${mx ? 'longest' : 'shortest'} (gold) is ${best}.`,
            fig: stageFig(P, A, N, V.map(String), bp, v.T) };
        } },
      { v: { T: [2, 5, 1, 3], s: [2, 3, 1, 3], seed: [1, 40, 1, 1], mode: [1, 2, 1, 1] },
        lab: { seed: R`\text{example}`, T: R`\text{stages}`, s: R`\text{states}`, mode: R`1 \text{ minimax}, 2 \text{ maximin}` },
        sim: R`A random stage network. A route is judged by its worst arc: its largest (minimax) or smallest (maximin) weight. List every route and keep the best. Then work backwards: $V(s) = \min \max(w, V(\text{next}))$ over the arcs out of $s$ (swap min and max for maximin).`,
        a: 'Best of every route listed', b: R`$V(\text{start})$, working back`,
        run: (v, S) => {
          const { L, A, P, N } = stages(inst(S, v.T, v.s, v.seed), v.T, v.s), mm = v.mode === 1;
          const comb = mm ? Math.max : Math.min, better = (x, y) => (mm ? x < y : x > y);
          const V = Array(N).fill(mm ? -Infinity : Infinity);
          for (let t = L.length - 2; t >= 0; t--) for (const u of L[t]) { let b = null; A.forEach((a) => { if (a.i === u) { const c = comb(a.w, V[a.j]); if (b === null || better(c, b)) b = c; } }); V[u] = b; }
          let best = null, bp = null, cnt = 0; const route = [0];
          const go = (u, s) => { if (u === N - 1) { cnt++; if (best === null || better(s, best)) { best = s; bp = route.slice(); } return; } A.forEach((a) => { if (a.i === u) { route.push(a.j); go(a.j, comb(s, a.w)); route.pop(); } }); };
          go(0, mm ? -Infinity : Infinity);
          return { a: best, b: V[0],
            note: R`${cnt} routes listed; the best route (gold) has worst arc ${best}.`,
            fig: stageFig(P, A, N, V.map((x, i) => (i === N - 1 ? '' : String(x))), bp, v.T) };
        } }
    ],

    'd2-games': [
      { v: { m: [2, 4, 1, 3], n: [2, 4, 1, 3], seed: [1, 40, 1, 6] },
        lab: { seed: R`\text{example}`, m: R`\text{rows}`, n: R`\text{columns}` },
        sim: R`A random pay-off matrix for the row player. Search every cell for a saddle point: the smallest in its row and the largest in its column. Then compare the play-safe values: the row maximin (gold) and the column minimax (pink). A stable solution exists exactly when they are equal.`,
        a: 'Saddle point, every cell checked', b: 'Play-safe values compared',
        run: (v, S) => {
          const G = inst(S, v.m, v.n, v.seed), m = v.m, n = v.n, M = [...Array(m)].map(() => [...Array(n)].map(() => G.int(-5, 5)));
          const rmin = M.map((r) => Math.min(...r)), cmax = [...Array(n)].map((_, j) => Math.max(...M.map((r) => r[j])));
          const sad = []; M.forEach((r, i) => r.forEach((x, j) => { if (x === Math.min(...r) && x === Math.max(...M.map((q) => q[j]))) sad.push([i, j]); }));
          const lo = Math.max(...rmin), hi = Math.min(...cmax), mi = (x) => String(x).replace('-', '−');
          const text = [], circles = [];
          M.forEach((r, i) => r.forEach((x, j) => text.push({ x: j, y: -i - 0.15, s: mi(x) })));
          rmin.forEach((x, i) => text.push({ x: n + 0.2, y: -i - 0.15, s: mi(x), c: x === lo ? 1 : 5 }));
          cmax.forEach((x, j) => text.push({ x: j, y: -m - 0.15, s: mi(x), c: x === hi ? 2 : 5 }));
          text.push({ x: n + 0.2, y: 0.6, s: 'row min', c: 1 }, { x: -0.9, y: -m - 0.15, s: 'col max', c: 2 });
          sad.forEach(([i, j]) => circles.push({ x: j, y: -i, r: 0.32, c: 3 }));
          return { a: sad.length ? 'stable: value ' + mi(M[sad[0][0]][sad[0][1]]) : 'no stable solution', b: lo === hi ? 'stable: value ' + mi(lo) : 'no stable solution',
            note: R`Maximin ${mi(lo)} $\le$ minimax ${mi(hi)}, as always.` + (sad.length ? ' Green: the saddle point.' : ' With no saddle point, the players should mix their strategies.'),
            fig: { x: [-1.5, n + 0.8], y: [-m - 0.6, 0.9], axes: false, text, circles, segs: [{ x1: n - 0.4, y1: 0.45, x2: n - 0.4, y2: -m + 0.45, c: 5, w: 1 }, { x1: -0.5, y1: -m + 0.5, x2: n - 0.5, y2: -m + 0.5, c: 5, w: 1 }] } };
        } },
      { v: { p: [0, 1, 0.05, 0.4], j: [1, 4, 1, 1], n: [2, 4, 1, 3], seed: [1, 40, 1, 11] },
        lab: { seed: R`\text{example}`, j: R`\text{column played}`, n: R`\text{columns}` },
        sim: R`A random $2 \times n$ game. The row player plays row 1 with probability $p$; the column player sticks to one column. Play 40 000 rounds and average the gain. The formula is $E = pa_1 + (1 - p)a_2$, a straight line in $p$ for each column; the best $p$ is the highest point of the lowest line.`,
        a: 'Average gain over 40 000 rounds', b: R`$pa_1 + (1 - p)a_2$`,
        run: (v, S) => {
          const G = fixed(v.n, v.seed), n = v.n, M = [0, 1].map(() => [...Array(n)].map(() => G.int(-5, 5))), j = Math.min(v.j, n) - 1, p = v.p;
          let s = 0; const N = 40000; for (let t = 0; t < N; t++) s += S.rand() < p ? M[0][j] : M[1][j];
          const E = (q, c) => q * M[0][c] + (1 - q) * M[1][c], low = (q) => Math.min(...M[0].map((_, c) => E(q, c)));
          const cand = [0, 1]; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) { const d = (M[0][a] - M[1][a]) - (M[0][b] - M[1][b]); if (d) { const q = (M[1][b] - M[1][a]) / d; if (q > 0 && q < 1) cand.push(q); } }
          const bq = cand.reduce((b, q) => (low(q) > low(b) + 1e-12 ? q : b), 0);
          return { a: s / N, b: E(p, j),
            note: R`Column ${j + 1} pays ${nf(M[0][j])} against row 1 and ${nf(M[1][j])} against row 2.${v.j > n ? ' (The slider is past the last column.)' : ''} The best $p$ is ${nf(bq, 3)}, which guarantees ${nf(low(bq), 3)} (green).`,
            fig: { x: [-0.05, 1.05], y: [-5.5, 5.5], fns: M[0].map((_, c) => ({ f: (q) => E(q, c), a: 0, b: 1, c: c === j ? 1 : 5, w: c === j ? 2.6 : 1.4 })).concat([{ f: low, a: 0, b: 1, c: 2, w: 1.2, d: true }]),
              pts: [{ x: p, y: s / N, c: 0, l: 'average' }, { x: bq, y: low(bq), c: 3 }] } };
        }, mc: true, tol: 0.12 }
    ],

    'd2-recur': [
      { v: { a: [-1.2, 1.2, 0.1, 0.8], b: [-5, 10, 1, 2], u0: [0, 30, 1, 25], n: [1, 15, 1, 6] },
        lab: { u0: R`u_0` },
        sim: R`Step $u_{n + 1} = au_n + b$ from $u_0$, $n$ times: the cobweb goes up to the line $y = ax + b$ and across to $y = x$ each step. The closed form says $u_n = Aa^n + \frac{b}{1 - a}$, with $A = u_0 - \frac{b}{1 - a}$ fixed by the first term.`,
        a: R`$u_n$, step by step`, b: R`$Aa^n + \frac{b}{1 - a}$`,
        run: (v) => {
          const us = [v.u0]; for (let i = 0; i < v.n; i++) us.push(v.a * us[i] + v.b);
          const one = Math.abs(v.a - 1) < 1e-9, L = one ? null : v.b / (1 - v.a), A = one ? 0 : v.u0 - L, b = one ? v.u0 + v.n * v.b : A * Math.pow(v.a, v.n) + L;
          const all = us.concat(one ? [] : [L]), lo = Math.min(...all) - 2, hi = Math.max(...all) + 2, segs = [];
          for (let i = 0; i < v.n; i++) segs.push({ x1: us[i], y1: i ? us[i] : lo, x2: us[i], y2: us[i + 1], c: 1, w: 1.3 }, { x1: us[i], y1: us[i + 1], x2: us[i + 1], y2: us[i + 1], c: 1, w: 1.3 });
          return { a: us[v.n], b,
            note: one ? R`With $a = 1$ there is no fixed value: $u_n = u_0 + nb$.` : R`The lines cross at the fixed value ${nf(L)}; $A = ${nf(A)}$. ` + (Math.abs(v.a) < 1 ? 'With |a| < 1 the cobweb closes in on it.' : 'With |a| ≥ 1 it runs away (or swings).'),
            fig: { x: [lo, hi], y: [lo, hi], eq: true, fns: [{ f: (x) => v.a * x + v.b, c: 0 }, { f: (x) => x, c: 5, w: 1.2 }], segs, pts: [{ x: us[v.n], y: us[v.n], c: 1 }] } };
        }, tol: 1e-8 },
      { v: { p: [-3, 3, 1, 1], q: [-3, 6, 1, 1], u0: [-3, 3, 1, 0], u1: [-3, 3, 1, 1] },
        lab: { u0: R`u_0`, u1: R`u_1` },
        sim: R`Run $u_{n + 2} = pu_{n + 1} + qu_n$ for 12 steps (with $p = q = 1$, $u_0 = 0$, $u_1 = 1$ it is Fibonacci). Then solve $r^2 = pr + q$ for $\alpha$ and $\beta$, fix $A$ and $B$ from the first two terms, and compare $A\alpha^n + B\beta^n$ (or $(A + Bn)\alpha^n$ for a repeated root) with every term.`,
        a: R`$u_{12}$, step by step`, b: R`$A\alpha^{12} + B\beta^{12}$`,
        run: (v) => {
          const { p, q, u0, u1 } = v, us = [u0, u1]; for (let i = 2; i <= 12; i++) us.push(p * us[i - 1] + q * us[i - 2]);
          const D = p * p + 4 * q; let cf, sc, rt;
          if (D === 0 && p === 0) { cf = (k) => (k === 0 ? u0 : k === 1 ? u1 : 0); sc = () => 1; rt = R`a repeated root 0, so $u_n = 0$ from $u_2$ on`; }
          else if (D === 0) { const al = p / 2, A = u0, B = u1 / al - u0; cf = (k) => (A + B * k) * Math.pow(al, k); sc = (k) => (Math.abs(A) + Math.abs(B) * k) * Math.pow(Math.abs(al), k); rt = R`a repeated root $\alpha = ${nf(al)}$: $(${nf(A)} + ${nf(B)}n)\alpha^n$`; }
          else {
            const s = D > 0 ? [Math.sqrt(D), 0] : [0, Math.sqrt(-D)], al = [(p + s[0]) / 2, s[1] / 2], be = [(p - s[0]) / 2, -s[1] / 2];
            const B = cdv([u1 - al[0] * u0, -al[1] * u0], [be[0] - al[0], be[1] - al[1]]), A = [u0 - B[0], -B[1]];
            cf = (k) => cm(A, cpow(al, k))[0] + cm(B, cpow(be, k))[0]; sc = (k) => Math.hypot(...A) * Math.pow(Math.hypot(...al), k) + Math.hypot(...B) * Math.pow(Math.hypot(...be), k);
            rt = D > 0 ? R`$\alpha = ${nf(al[0])}$, $\beta = ${nf(be[0])}$, $A = ${nf(A[0])}$, $B = ${nf(B[0])}$` : R`complex roots $${nf(al[0])} \pm ${nf(al[1])}i$; the imaginary parts cancel`;
          }
          return { a: us[12], b: cf(12), ok: us.every((u, k) => Math.abs(u - cf(k)) <= 1e-9 * (1 + sc(k))),
            note: R`Roots: ${rt}. All 13 terms agree.`,
            fig: { x: [-0.5, 12.5], polys: [{ p: us.map((_, k) => [k, cf(k)]), open: true, c: 1, w: 1.2 }], pts: us.map((u, k) => ({ x: k, y: u, c: 0, r: 4.5 })) } };
        } }
    ],

    'd2-decision': [
      { v: { k: [2, 4, 1, 3], seed: [1, 40, 1, 1], sure: [0, 40, 1, 10] },
        lab: { seed: R`\text{example}`, k: R`\text{outcomes}`, sure: R`\text{sure pay-off}` },
        sim: R`Choose between a risky venture (a chance node with random probabilities and pay-offs, in £1000s) and a sure pay-off. Play the venture 100 000 times and average what it pays. The EMV, $\sum p \times \text{pay-off}$, predicts that long-run average; take the better branch.`,
        a: 'Best long-run average (100 000 plays)', b: 'Best EMV',
        run: (v, S) => {
          const G = fixed(v.k, v.seed), p = probs(G, v.k), x = p.map(() => G.int(-20, 60)), N = 100000;
          let s = 0, s2 = 0; for (let t = 0; t < N; t++) { const y = x[pick(S.rand(), p)]; s += y; s2 += y * y; }
          const avg = s / N, se = Math.sqrt(Math.max(0, s2 / N - avg * avg) / N), emv = p.reduce((t, q, i) => t + q * x[i], 0);
          const a = Math.max(avg, v.sure), b = Math.max(emv, v.sure), risky = emv > v.sure;
          const segs = [{ x1: 0.3, y1: 0, x2: 1.8, y2: 0.8, c: risky ? 1 : 5, w: risky ? 2.6 : 1.4 }, { x1: 0.3, y1: 0, x2: 4, y2: -1.5, c: risky ? 5 : 1, w: risky ? 1.4 : 2.6 }], text = [];
          const gbp = (y) => (y < 0 ? '−£' : '£') + Math.abs(y) + 'k';
          p.forEach((q, i) => { const y = 2 - i * (2 / Math.max(1, v.k - 1)) * 0.75; segs.push({ x1: 2, y1: 0.8, x2: 4, y2: y, c: 5, w: 1.3 }); text.push({ x: 3.55, y: 0.8 + (y - 0.8) * 0.78 + 0.1, s: 'p = ' + q, c: 4 }, { x: 4.15, y: y - 0.05, s: gbp(x[i]), al: 'left', c: 3 }); });
          text.push({ x: 1.95, y: 0.35, s: 'EMV ' + nf(emv, 2), c: 1 }, { x: 4.15, y: -1.55, s: gbp(v.sure) + ' sure', al: 'left', c: 3 });
          return { a, b, ok: Math.abs(a - b) <= 4.5 * se + 1e-9,
            note: R`EMV $= ${p.map((q, i) => q + R` \times ${x[i]}`).join(' + ')} = ${nf(emv, 3)}$` + (risky ? ', better than the sure pay-off: take the risk.' : ', no better than the sure pay-off: take the sure thing.'),
            fig: { x: [-0.2, 5.3], y: [-2, 2.2], axes: false, segs, text, polys: [{ p: [[-0.1, -0.3], [0.5, -0.3], [0.5, 0.3], [-0.1, 0.3]], c: 0, fill: true }], circles: [{ x: 2, y: 0.8, r: 0.22, c: 2, fill: true }] } };
        }, mc: true },
      { v: { r: [0.2, 1, 0.1, 0.5], k: [2, 4, 1, 3], seed: [1, 40, 1, 7] },
        lab: { seed: R`\text{example}`, r: R`r \text{ in } u = x^r`, k: R`\text{outcomes}` },
        sim: R`A gamble with random pay-offs from 0 to 100 and a utility function $u(x) = x^r$ (a cautious person has $r < 1$). Play it 100 000 times and average the utility of what it pays. The formula: expected utility $= \sum p \times u(\text{pay-off})$.`,
        a: 'Average utility over 100 000 plays', b: R`$\sum p \times u(\text{pay-off})$`,
        run: (v, S) => {
          const G = fixed(v.k, v.seed), p = probs(G, v.k), x = p.map(() => G.int(0, 100)), u = (y) => Math.pow(y, v.r), N = 100000;
          let s = 0, s2 = 0; for (let t = 0; t < N; t++) { const y = u(x[pick(S.rand(), p)]); s += y; s2 += y * y; }
          const avg = s / N, se = Math.sqrt(Math.max(0, s2 / N - avg * avg) / N), eu = p.reduce((t, q, i) => t + q * u(x[i]), 0), emv = p.reduce((t, q, i) => t + q * x[i], 0), ce = Math.pow(eu, 1 / v.r);
          return { a: avg, b: eu, ok: Math.abs(avg - eu) <= 4.5 * se + 1e-9,
            note: R`EMV ${nf(emv, 2)}. A sure ${nf(ce, 2)} has the same utility (gold), ` + (v.r < 1 ? 'less than the EMV: a cautious person would swap the gamble for less than its average.' : 'equal to the EMV: with r = 1 utility is just money.'),
            fig: { x: [-2, 104], fns: [{ f: (y) => u(Math.max(0, y)), a: 0, b: 100, c: 0 }], pts: x.map((y, i) => ({ x: y, y: u(y), c: 2, l: 'p = ' + p[i] })),
              segs: [{ x1: 0, y1: eu, x2: ce, y2: eu, c: 1, d: true }, { x1: ce, y1: 0, x2: ce, y2: eu, c: 1, d: true }, { x1: emv, y1: 0, x2: emv, y2: u(emv), c: 5, d: true }],
              text: [{ x: emv, y: -0.06 * u(100), s: 'EMV', c: 5 }, { x: ce, y: -0.12 * u(100), s: 'sure', c: 1 }] } };
        }, mc: true }
    ]
  });

  /* ---------- transportation tables ---------- */
  function transport(G, m, n) {
    const sup = [...Array(m)].map(() => G.int(5, 20)), tot = sup.reduce((s, x) => s + x, 0);
    const cuts = new Set(); while (cuts.size < n - 1) cuts.add(G.int(1, tot - 1));
    const cs = [0, ...[...cuts].sort((a, b) => a - b), tot], dem = cs.slice(1).map((c, i) => c - cs[i]);
    const C = [...Array(m)].map(() => [...Array(n)].map(() => G.int(1, 12)));
    const X = C.map((r) => r.map(() => 0)), U = C.map((r) => r.map(() => false)), s = sup.slice(), d = dem.slice();
    let i = 0, j = 0;
    while (i < m && j < n) {
      const q = Math.min(s[i], d[j]); X[i][j] = q; U[i][j] = true; s[i] -= q; d[j] -= q;
      if (s[i] === 0 && d[j] === 0) { if (i + 1 < m && j + 1 < n) U[i + 1][j] = true; i++; j++; }
      else if (s[i] === 0) i++; else j++;
    }
    const Rr = Array(m).fill(null), K = Array(n).fill(null); Rr[0] = 0;
    for (let it = 0; it < m + n; it++) for (let a = 0; a < m; a++) for (let b = 0; b < n; b++) if (U[a][b]) { if (Rr[a] !== null && K[b] === null) K[b] = C[a][b] - Rr[a]; else if (K[b] !== null && Rr[a] === null) Rr[a] = C[a][b] - K[b]; }
    return { m, n, C, X, U, Rr, K, sup, dem };
  }
  function tableFig(T, cyc) {
    const { m, n, C, X, U, Rr, K, sup, dem } = T, text = [], segs = [], circles = [], mi = (x) => String(x).replace('-', '−');
    for (let i = 0; i <= m; i++) segs.push({ x1: 0.5, y1: -i - 0.5, x2: n + 0.5, y2: -i - 0.5, c: 5, w: 1 });
    for (let j = 0; j <= n; j++) segs.push({ x1: j + 0.5, y1: -0.5, x2: j + 0.5, y2: -m - 0.5, c: 5, w: 1 });
    for (let i = 0; i < m; i++) {
      text.push({ x: -0.15, y: -i - 1.12, s: 'R = ' + mi(Rr[i]), c: 1 }, { x: n + 0.95, y: -i - 1.12, s: String(sup[i]), c: 5 });
      for (let j = 0; j < n; j++) { text.push({ x: j + 1.3, y: -i - 0.82, s: String(C[i][j]), c: 5 }); if (U[i][j]) text.push({ x: j + 1, y: -i - 1.2, s: String(X[i][j]), c: 4 }); }
    }
    for (let j = 0; j < n; j++) text.push({ x: j + 1, y: -0.2, s: 'K = ' + mi(K[j]), c: 1 }, { x: j + 1, y: -m - 1.05, s: String(dem[j]), c: 5 });
    const polys = [];
    if (cyc) {
      cyc.forEach(([i, j, s]) => text.push({ x: j + 0.72, y: -i - 0.82, s: s > 0 ? '+' : '−', c: s > 0 ? 3 : 2 }));
      polys.push({ p: cyc.map(([i, j]) => [j + 1, -i - 1]), c: 1, w: 1.6 });
      circles.push({ x: cyc[0][1] + 1, y: -cyc[0][0] - 1, r: 0.3, c: 1 });
    }
    return { x: [-0.9, n + 1.4], y: [-m - 1.3, 0.2], axes: false, text, segs, polys, circles };
  }
  function twoTables(A, B, best, cov, la, lb) {
    const n = A.length, text = [], circles = [], segs = [], off = n + 1;
    [A, B].forEach((M, t) => M.forEach((row, i) => row.forEach((x, j) => text.push({ x: j + t * off, y: -i - 0.15, s: String(x), c: x === 0 ? 3 : 4 }))));
    best.forEach((j, i) => { circles.push({ x: j, y: -i, r: 0.32, c: 1 }, { x: j + off, y: -i, r: 0.32, c: 1 }); });
    text.push({ x: (n - 1) / 2, y: 0.75, s: la, c: 5 }, { x: off + (n - 1) / 2, y: 0.75, s: lb, c: 5 });
    if (cov) {
      cov.rows.forEach((r, i) => { if (r) segs.push({ x1: -0.45, y1: -i, x2: n - 0.55, y2: -i, c: 1, w: 2 }); });
      cov.cols.forEach((c, j) => { if (c) segs.push({ x1: j, y1: 0.45, x2: j, y2: -n + 0.55, c: 1, w: 2 }); });
    }
    return { x: [-0.7, 2 * n + 0.7], y: [-n + 0.4, 1.1], axes: false, text, circles, segs };
  }
})();
