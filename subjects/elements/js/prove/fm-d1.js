/* Elements — Prove it simulations: Further Mathematics · Decision Mathematics 1. Format in js/el-prove.js. */
(function () {
  const R = String.raw;
  const nf = (x, d = 4) => String(+(+x).toFixed(d));
  const LET = (i) => String.fromCharCode(65 + i);
  /* a small instance chosen by the sliders (and, in the random tests, by S.rand too) */
  const mulb = (a) => () => { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const inst = (S, ...k) => { let h = Math.floor(S.rand() * 4294967296) >>> 0; k.forEach((x) => { h = Math.imul(h ^ Math.round(x * 997 + 13), 2654435761) >>> 0; }); const r = mulb(h); return { r, int: (a, b) => a + Math.floor(r() * (b - a + 1)) }; };
  const ring = (n, r = 1, dx = 0) => [...Array(n)].map((_, i) => [dx + r * Math.sin(2 * Math.PI * i / n), r * Math.cos(2 * Math.PI * i / n)]);
  /* a connected weighted graph: a random spanning tree, then every other pair with chance p */
  const graph = (G, n, p, wmax = 9, cap = 99) => {
    const E = [], has = new Set(), add = (i, j) => { const a = Math.min(i, j), b = Math.max(i, j), k = a + ',' + b; if (has.has(k)) return; has.add(k); E.push({ i: a, j: b, w: G.int(1, wmax) }); };
    for (let i = 1; i < n; i++) add(G.int(0, i - 1), i);
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (E.length < cap && G.r() < p) add(i, j);
    return E;
  };
  const matrix = (n, E) => { const W = [...Array(n)].map(() => Array(n).fill(Infinity)); E.forEach((e) => { W[e.i][e.j] = W[e.j][e.i] = e.w; }); return W; };
  /* every simple path from s to t: calls f(length, path) */
  const paths = (W, s, t, f) => { const n = W.length, vis = Array(n).fill(false), path = [s]; vis[s] = true; const go = (u, L) => { if (u === t) { f(L, path); return; } for (let w = 0; w < n; w++) if (!vis[w] && W[u][w] < Infinity) { vis[w] = true; path.push(w); go(w, L + W[u][w]); path.pop(); vis[w] = false; } }; go(s, 0); };
  /* a network as a picture: segments, weights and labelled vertices */
  const net = (P, E, o = {}) => {
    const segs = [], text = [], pts = [];
    E.forEach((e) => {
      const [x1, y1] = P[e.i], [x2, y2] = P[e.j]; segs.push({ x1, y1, x2, y2, c: e.c != null ? e.c : 5, w: e.lw || 1.5, d: e.d });
      if (e.w != null && !o.nw) { const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, t = o.t || 0.4; text.push({ x: x1 + t * dx - dy / L * 0.09, y: y1 + t * dy + dx / L * 0.09 - 0.04, s: String(e.w), c: e.tc != null ? e.tc : 4 }); }
    });
    P.forEach((p, i) => pts.push({ x: p[0], y: p[1], c: o.vc ? o.vc[i] : 0, l: o.vl ? o.vl[i] : LET(i) }));
    return { segs, text, pts };
  };
  const RING = { x: [-1.35, 1.35], y: [-1.2, 1.25], eq: true, axes: false };
  /* TSP instances: points with whole-number coordinates, weights the rounded distances */
  const tsp = (G, n) => {
    const P = []; while (P.length < n) { const p = [G.int(0, 10), G.int(0, 10)]; if (!P.some((q) => q[0] === p[0] && q[1] === p[1])) P.push(p); }
    const W = P.map((p) => P.map((q) => (p === q ? 0 : Math.max(1, Math.round(Math.hypot(p[0] - q[0], p[1] - q[1]))))));
    return { P, W };
  };
  const tours = (W) => {
    const n = W.length, used = Array(n).fill(false), t = [0]; let best = Infinity, bt = null, cnt = 0; used[0] = true;
    const go = (L) => { if (t.length === n) { if (t[1] < t[n - 1]) { cnt++; const c = L + W[t[n - 1]][0]; if (c < best) { best = c; bt = t.slice(); } } return; } for (let i = 1; i < n; i++) if (!used[i]) { used[i] = true; t.push(i); go(L + W[t[t.length - 2]][i]); t.pop(); used[i] = false; } };
    go(0); return { best, bt, cnt };
  };
  const prim = (W, skip) => {
    const n = W.length, vs = [...Array(n).keys()].filter((i) => i !== skip), inT = new Set([vs[0]]), E = []; let tot = 0;
    while (inT.size < vs.length) { let b = null; for (const i of inT) for (const j of vs) if (!inT.has(j) && (!b || W[i][j] < b[2])) b = [i, j, W[i][j]]; inT.add(b[1]); E.push(b); tot += b[2]; }
    return { tot, E };
  };
  const lowerBound = (W, X) => { const m = prim(W, X), ar = [...Array(W.length).keys()].filter((i) => i !== X).sort((a, b) => W[X][a] - W[X][b]).slice(0, 2); return { lb: m.tot + W[X][ar[0]] + W[X][ar[1]], m, ar }; };
  const tourSegs = (P, t, c, d) => t.map((a, i) => { const b = t[(i + 1) % t.length]; return { x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], c, d, w: 1.5 }; });
  /* linear programming: the region from constraints a x + b y <= c, its corners, and the best corner */
  const corners = (C) => {
    const V = [];
    for (let i = 0; i < C.length; i++) for (let j = i + 1; j < C.length; j++) {
      const [a1, b1, c1] = C[i], [a2, b2, c2] = C[j], d = a1 * b2 - a2 * b1; if (Math.abs(d) < 1e-12) continue;
      const x = (c1 * b2 - c2 * b1) / d, y = (a1 * c2 - a2 * c1) / d;
      if (C.every(([a, b, c]) => a * x + b * y <= c + 1e-9) && !V.some((p) => Math.abs(p[0] - x) + Math.abs(p[1] - y) < 1e-9)) V.push([x, y]);
    }
    const cx = V.reduce((s, p) => s + p[0], 0) / V.length, cy = V.reduce((s, p) => s + p[1], 0) / V.length;
    return V.sort((p, q) => Math.atan2(p[1] - cy, p[0] - cx) - Math.atan2(q[1] - cy, q[0] - cx));
  };
  const lineSeg = ([a, b, c], k, col = 5) => { /* the line a x + b y = c across the view [0, 13] */
    const P = []; if (Math.abs(b) > 1e-12) { P.push([0, c / b], [13, (c - 13 * a) / b]); } else P.push([c / a, 0], [c / a, 13]);
    return { x1: P[0][0], y1: P[0][1], x2: P[1][0], y2: P[1][1], c: col, d: true, w: k || 1 };
  };
  /* activity networks: events 0 … n − 1 in order, activities i → j */
  const actNet = (G, n, p) => {
    const A = [], has = new Set(), add = (i, j) => { const k = i * 32 + j; if (has.has(k)) return; has.add(k); A.push({ i, j, d: G.int(1, 9) }); };
    for (let j = 1; j < n; j++) add(G.int(Math.max(0, j - 3), j - 1), j);
    for (let i = 0; i < n - 1; i++) if (!A.some((a) => a.i === i)) add(i, G.int(i + 1, Math.min(n - 1, i + 3)));
    for (let i = 0; i < n; i++) for (let j = i + 1; j < Math.min(n, i + 4); j++) if (G.r() < p) add(i, j);
    A.sort((a, b) => a.i - b.i || a.j - b.j); A.forEach((a, k) => { a.n = LET(k); });
    return A;
  };
  const passes = (n, A) => {
    const e = Array(n).fill(0); for (let j = 1; j < n; j++) e[j] = Math.max(...A.filter((a) => a.j === j).map((a) => e[a.i] + a.d));
    const l = Array(n).fill(Infinity); l[n - 1] = e[n - 1]; for (let i = n - 2; i >= 0; i--) l[i] = Math.min(...A.filter((a) => a.i === i).map((a) => l[a.j] - a.d));
    return { e, l };
  };
  /* every route through the activity network from event s to the finish */
  const routes = (n, A, s, f) => { const go = (u, L, used) => { if (u === n - 1) { f(L, used); return; } A.forEach((a, k) => { if (a.i === u) { used.push(k); go(a.j, L + a.d, used); used.pop(); } }); }; go(s, 0, []); };
  const actFig = (n, A, lab, crit) => {
    const Y = (i) => (i === n - 1 ? 0 : [0, 0.95, -0.95][i % 3]), arrows = [], text = [], pts = [];
    A.forEach((a, k) => {
      const x1 = a.i, y1 = Y(a.i), x2 = a.j, y2 = Y(a.j), L = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / L, uy = (y2 - y1) / L;
      arrows.push({ x1: x1 + 0.14 * ux, y1: y1 + 0.14 * uy, x2: x2 - 0.14 * ux, y2: y2 - 0.14 * uy, c: crit && crit[k] ? 1 : 5, w: crit && crit[k] ? 2.4 : 1.4 });
      text.push({ x: (x1 + x2) / 2 - uy * 0.13, y: (y1 + y2) / 2 + ux * 0.13 - 0.05, s: a.n + ' ' + a.d, c: crit && crit[k] ? 1 : 4 });
    });
    for (let i = 0; i < n; i++) pts.push({ x: i, y: Y(i), c: 0, l: lab[i] });
    return { x: [-0.4, n - 0.4], y: [-1.3, 1.35], axes: false, arrows, text, pts };
  };

  EL.prove.add({
    'd1-algo': [
      { v: { n: [3, 9, 1, 7], B: [6, 20, 1, 10], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, n: R`\text{items}`, B: R`\text{bin size}` },
        sim: R`Make $n$ random items and find the fewest bins they fit in by trying every way of packing them. The lower bound $\left\lceil \frac{\text{total}}{\text{bin size}} \right\rceil$ can never be beaten, but it is not always reached. Move the example slider for a new set of items.`,
        a: 'Fewest bins, every packing tried', b: R`Lower bound $\lceil \text{total} \div \text{bin} \rceil$`,
        run: (v, S) => {
          const G = inst(S, v.n, v.B, v.seed), B = v.B, it = [...Array(v.n)].map(() => G.int(1, Math.ceil(0.75 * B))).sort((x, y) => y - x);
          const tot = it.reduce((s, x) => s + x, 0), lb = Math.ceil(tot / B);
          let best = it.length + 1, bestA = null; const load = [], asg = [];
          const go = (k) => {
            if (best === lb) return;
            if (k === it.length) { if (load.length < best) { best = load.length; bestA = asg.slice(); } return; }
            const tried = new Set();
            for (let b = 0; b < load.length; b++) if (load[b] + it[k] <= B && !tried.has(load[b])) { tried.add(load[b]); load[b] += it[k]; asg[k] = b; go(k + 1); load[b] -= it[k]; }
            if (load.length + 1 < best) { load.push(it[k]); asg[k] = load.length - 1; go(k + 1); load.pop(); }
          };
          go(0);
          const polys = [], text = [], h = Array(best).fill(0);
          for (let b = 0; b < best; b++) polys.push({ p: [[b * 1.4, 0], [b * 1.4 + 1, 0], [b * 1.4 + 1, B], [b * 1.4, B]], c: 5, w: 1.5 });
          it.forEach((s, k) => { const b = bestA[k], x = b * 1.4, y = h[b]; polys.push({ p: [[x + 0.06, y + 0.06], [x + 0.94, y + 0.06], [x + 0.94, y + s - 0.06], [x + 0.06, y + s - 0.06]], c: k % 4, fill: true, w: 1 }); text.push({ x: x + 0.5, y: y + s / 2 - 0.25, s: String(s) }); h[b] += s; });
          return { a: best, b: lb, ok: lb <= best,
            note: R`Items ${it.join(', ')}: total ${tot}, so at least $\lceil ${tot} \div ${B} \rceil = ${lb}$ bins. ` + (best === lb ? 'The best packing reaches the bound, so it is optimal.' : `The best packing needs ${best}: the bound cannot be reached here.`),
            fig: { x: [-0.3, best * 1.4], y: [-0.5, B + 0.5], axes: false, polys, text } };
        } },
      { v: { k: [1, 3, 1, 2], n1: [2, 20, 1, 10], n2: [2, 60, 1, 30] },
        lab: { k: R`k \text{ (order)}`, n1: R`n_1`, n2: R`n_2` },
        sim: R`Three algorithms of order 1, 2 and 3: a linear search through $n$ items, comparing every item with every other, and Floyd's algorithm on $n$ vertices. Run the algorithm and count its comparisons, at 1 microsecond each. The rule $T_2 = T_1\left(\frac{n_2}{n_1}\right)^k$ predicts the time at size $n_2$ from the time at $n_1$.`,
        a: R`$T_2$, counted (μs)`, b: R`$T_1\left(\frac{n_2}{n_1}\right)^k$`,
        run: (v) => {
          const count = (n, k) => {
            let c = 0;
            if (k === 1) { const L = [...Array(n)].map((_, i) => 2 * i + 1); for (let i = 0; i < n; i++) { c++; if (L[i] === 0) break; } }
            else if (k === 2) { const L = [...Array(n)].map((_, i) => (i * 7) % 11); let same = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c++; if (L[i] === L[j]) same++; } }
            else { const d = [...Array(n)].map((_, i) => [...Array(n)].map((_, j) => (i === j ? 0 : ((i * 7 + j * 3) % 11) + 1))); for (let m = 0; m < n; m++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { c++; if (d[i][m] + d[m][j] < d[i][j]) d[i][j] = d[i][m] + d[m][j]; } }
            return c;
          };
          const T1 = count(v.n1, v.k), T2 = count(v.n2, v.k), k = v.k, top = Math.max(v.n1, v.n2);
          const pts = []; for (let i = 1; i <= 6; i++) { const n = Math.max(1, Math.round(top * i / 6)); pts.push({ x: n, y: count(n, k), c: 0, r: 3.5 }); }
          pts.push({ x: v.n1, y: T1, c: 3, l: R`T₁` }, { x: v.n2, y: T2, c: 1, l: R`T₂` });
          const bs = (n) => n * (n - 1) / 2;
          return { a: T2, b: T1 * Math.pow(v.n2 / v.n1, k),
            note: k === 2 ? R`Bubble sort makes $\frac12 n(n - 1)$ comparisons, not exactly $cn^2$: for it the rule gives ${nf(bs(v.n1) * Math.pow(v.n2 / v.n1, 2), 1)} against the true ${bs(v.n2)}, an estimate that improves as $n$ grows.` : R`$T_1 = ${T1}$ μs at $n_1 = ${v.n1}$.`,
            fig: { x: [0, top * 1.05], fns: [{ f: (x) => T1 * Math.pow(x / v.n1, k), a: 0, c: 1 }], pts } };
        } }
    ],

    'd1-graphs': [
      { v: { n: [2, 9, 1, 6], p: [0.1, 1, 0.1, 0.5], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, p: R`\text{chance of an edge}` },
        sim: R`Draw a random graph (sometimes with loops). Go round the vertices counting the edge ends at each one, and add up the degrees. Then count the edges and double: the handshaking lemma says $\sum \deg(v) = 2e$.`,
        a: 'Degrees added up', b: R`$2e$`,
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, E = [];
          for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) if (G.r() < v.p) E.push({ i, j });
          for (let i = 0; i < n; i++) if (G.r() < v.p / 4) E.push({ i, j: i });
          const deg = [...Array(n)].map((_, u) => E.reduce((s, e) => s + (e.i === u) + (e.j === u), 0)), sum = deg.reduce((s, x) => s + x, 0);
          const P = ring(n), F = net(P, E.filter((e) => e.i !== e.j), { vc: deg.map((d) => (d % 2 ? 2 : 0)), vl: deg.map((d, i) => LET(i) + ' ' + d) });
          const circles = E.filter((e) => e.i === e.j).map((e) => ({ x: P[e.i][0] * 1.17, y: P[e.i][1] * 1.17, r: 0.17, c: 5, w: 1.5 }));
          const odd = deg.filter((d) => d % 2).length;
          return { a: sum, b: 2 * E.length,
            note: R`$${deg.join(' + ')} = ${sum}$ and there are ${E.length} edges. Odd vertices (pink): ${odd}, an even number, as it must be.` + (circles.length ? ' A loop adds 2 to its vertex.' : ''),
            fig: Object.assign({}, RING, F, { circles }) };
        } },
      { v: { n: [1, 12, 1, 6] },
        sim: R`Draw $K_n$: from each vertex draw a line to every other vertex, skipping any line already drawn, and count the lines. The formula says there are $\frac12 n(n - 1)$.`,
        a: 'Lines drawn and counted', b: R`$\frac12 n(n - 1)$`,
        run: (v) => {
          const n = v.n, drawn = new Set(), E = [];
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if (i === j) continue; const k = Math.min(i, j) + '-' + Math.max(i, j); if (!drawn.has(k)) { drawn.add(k); E.push({ i: Math.min(i, j), j: Math.max(i, j), c: 0 }); } }
          return { a: drawn.size, b: n * (n - 1) / 2,
            note: R`Each of the ${n} vertices has degree ${Math.max(0, n - 1)}, so $2e = ${n} \times ${Math.max(0, n - 1)}$.`,
            fig: Object.assign({}, RING, net(ring(n), E, { nw: true })) };
        } }
    ],

    'd1-algos': [
      { v: { n: [4, 8, 1, 6], p: [0, 0.8, 0.1, 0.4], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, p: R`\text{extra roads}` },
        sim: R`A random network. Find the shortest route from A to the last vertex by listing every route that does not revisit a vertex. Then run Dijkstra's algorithm, updating each temporary label by $L_{\text{new}} = \min(L_{\text{old}}, P + w)$.`,
        a: 'Shortest of every route listed', b: "Dijkstra's final label",
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, E = graph(G, n, v.p), W = matrix(n, E);
          const L = Array(n).fill(Infinity), perm = Array(n).fill(false); L[0] = 0;
          for (let it = 0; it < n; it++) {
            let u = -1; for (let i = 0; i < n; i++) if (!perm[i] && (u < 0 || L[i] < L[u])) u = i;
            perm[u] = true; for (let w = 0; w < n; w++) if (!perm[w] && W[u][w] < Infinity) L[w] = Math.min(L[w], L[u] + W[u][w]);
          }
          let best = Infinity, bp = null, cnt = 0; paths(W, 0, n - 1, (len, p) => { cnt++; if (len < best) { best = len; bp = p.slice(); } });
          const on = new Set(bp.slice(1).map((x, i) => Math.min(x, bp[i]) + ',' + Math.max(x, bp[i])));
          E.forEach((e) => { if (on.has(e.i + ',' + e.j)) { e.c = 1; e.lw = 3; e.tc = 1; } });
          return { a: best, b: L[n - 1],
            note: R`${cnt} routes listed; the shortest is ${bp.map(LET).join('')}. Dijkstra's final labels: ${L.map((x, i) => LET(i) + ' ' + x).join(', ')}.`,
            fig: Object.assign({}, RING, net(ring(n), E, { vc: L.map((_, i) => (i === 0 ? 3 : i === n - 1 ? 2 : 0)), vl: L.map((x, i) => LET(i) + ' ' + x) })) };
        } },
      { v: { n: [3, 6, 1, 5], p: [0, 1, 0.1, 0.4], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, p: R`\text{extra roads}` },
        sim: R`A random network. For every pair of vertices, list every route between them and keep the shortest. Then run Floyd's algorithm, $d_{ij} \leftarrow \min(d_{ij}, d_{ik} + d_{kj})$ for each $k$ in turn, and compare the two tables of distances.`,
        a: 'Sum of all shortest distances, listed', b: "Sum of Floyd's final table",
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, E = graph(G, n, v.p), W = matrix(n, E);
          const d = W.map((r, i) => r.map((x, j) => (i === j ? 0 : x)));
          for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (d[i][k] + d[k][j] < d[i][j]) d[i][j] = d[i][k] + d[k][j];
          const bf = d.map((r) => r.map(() => 0));
          for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) { let b = Infinity; paths(W, i, j, (L) => { if (L < b) b = L; }); bf[i][j] = b; }
          let sa = 0, sb = 0; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { sa += bf[i][j]; sb += d[i][j]; }
          const ok = bf.every((r, i) => r.every((x, j) => x === d[i][j]));
          const tab = R`\begin{array}{c|${'c'.repeat(n)}} & ${[...Array(n)].map((_, j) => LET(j)).join(' & ')} \\ \hline ` + d.map((r, i) => LET(i) + ' & ' + r.map((x, j) => (i !== j && x < W[i][j] ? R`\textcolor{#f0c650}{${x}}` : String(x))).join(' & ')).join(R` \\ `) + R`\end{array}`;
          return { a: sa, b: sb, ok,
            note: R`Every one of the ${n * (n - 1)} distances matches the listing. Gold entries in Floyd's final table are shorter than the direct road (or there is none): the route goes through another vertex. $${tab}$`,
            fig: Object.assign({}, RING, net(ring(n), E)) };
        } }
    ],

    'd1-route': [
      { v: { n: [4, 7, 1, 5], p: [0, 0.6, 0.1, 0.4], seed: [1, 40, 1, 6] },
        lab: { seed: R`\text{example}`, p: R`\text{extra roads}` },
        sim: R`A random network of roads. By brute force, try every set of roads to travel twice and keep the cheapest that makes every vertex even, so that a closed route can use every road. The method: pair up the odd vertices in the cheapest way, using shortest paths, and add that to the total weight $W$.`,
        a: 'Every set of repeated roads tried', b: R`$W + $ best pairing`,
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, E = graph(G, n, v.p, 9, 13), W = matrix(n, E);
          const tot = E.reduce((s, e) => s + e.w, 0), deg = [...Array(n)].map((_, u) => E.filter((e) => e.i === u || e.j === u).length);
          const odd = deg.map((d, i) => (d % 2 ? i : -1)).filter((i) => i >= 0);
          const d = W.map((r, i) => r.map((x, j) => (i === j ? 0 : x)));
          for (let k = 0; k < n; k++) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) d[i][j] = Math.min(d[i][j], d[i][k] + d[k][j]);
          let bestP = Infinity, bestPair = [];
          const pair = (rest, s, used) => { if (!rest.length) { if (s < bestP) { bestP = s; bestPair = used.slice(); } return; } const a = rest[0]; for (let k = 1; k < rest.length; k++) { used.push([a, rest[k]]); pair(rest.slice(1, k).concat(rest.slice(k + 1)), s + d[a][rest[k]], used); used.pop(); } };
          pair(odd, 0, []);
          const target = odd.reduce((m, i) => m | (1 << i), 0), par = E.map((e) => (1 << e.i) ^ (1 << e.j));
          let bestD = Infinity, bestM = 0;
          for (let m = 0; m < 1 << E.length; m++) { let x = 0, w = 0; for (let k = 0; k < E.length; k++) if (m & (1 << k)) { x ^= par[k]; w += E[k].w; } if (x === target && w < bestD) { bestD = w; bestM = m; } }
          E.forEach((e, k) => { if (bestM & (1 << k)) { e.c = 1; e.lw = 3.5; e.tc = 1; } });
          return { a: tot + bestD, b: tot + bestP,
            note: (odd.length ? R`Odd vertices ${odd.map(LET).join(', ')}; best pairing ${bestPair.map((q) => LET(q[0]) + LET(q[1]) + ' (' + d[q[0]][q[1]] + ')').join(' + ')}. ` : 'Every vertex is already even. ') + R`$W = ${tot}$; all ${1 << E.length} sets of repeated roads were tried (gold: the best).`,
            fig: Object.assign({}, RING, net(ring(n), E, { vc: deg.map((x) => (x % 2 ? 2 : 0)) })) };
        } },
      { v: { m: [2, 12, 2, 6] },
        lab: { m: R`2n` },
        sim: R`Put $2n$ odd vertices round a circle and list every way of pairing them up, by building sets of $n$ separate lines one line at a time and counting the complete ones. The formula says there are $(2n - 1)(2n - 3) \cdots 3 \times 1$.`,
        a: 'Pairings listed and counted', b: R`$(2n - 1)(2n - 3) \cdots 1$`,
        run: (v) => {
          const m = v.m, edges = []; for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) edges.push([i, j]);
          let cnt = 0; const first = [], cur = [];
          const go = (st, used, k) => {
            if (k === m / 2) { cnt++; if (first.length < 15) first.push(cur.slice()); return; }
            for (let e = st; e < edges.length; e++) { const [i, j] = edges[e]; if (used & ((1 << i) | (1 << j))) continue; cur.push(edges[e]); go(e + 1, used | (1 << i) | (1 << j), k + 1); cur.pop(); }
          };
          go(0, 0, 0);
          let f = 1; for (let k = m - 1; k > 0; k -= 2) f *= k;
          const segs = [], dots = [], text = [];
          first.forEach((pr, q) => {
            const cx = (q % 5) + 0.5, cy = 2.5 - Math.floor(q / 5), P = ring(m, 0.36).map(([x, y]) => [x + cx, y + cy]);
            P.forEach((p) => dots.push([p[0], p[1], 4]));
            pr.forEach(([i, j]) => segs.push({ x1: P[i][0], y1: P[i][1], x2: P[j][0], y2: P[j][1], c: q % 4, w: 1.6 }));
          });
          if (cnt > 15) text.push({ x: 2.5, y: -0.15, s: `the first 15 of ${cnt}`, c: 5 });
          return { a: cnt, b: f,
            note: R`$${[...Array(m / 2)].map((_, i) => m - 1 - 2 * i).join(R` \times `)} = ${f}$.`,
            fig: { x: [0, 5], y: [-0.35, 3], eq: true, axes: false, segs, dots, text } };
        } }
    ],

    'd1-tsp': [
      { v: { n: [4, 8, 1, 6], X: [1, 8, 1, 1], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, X: R`\text{deleted vertex}` },
        sim: R`Random towns with rounded distances. Find the shortest tour by trying every tour. Then the lower bound: delete vertex $X$, find a minimum spanning tree of the rest (blue, weight $M$), and add the two shortest arcs from $X$ (pink). It can never be more than the best tour.`,
        a: 'Shortest tour, every tour tried', b: R`Lower bound $M + a_1 + a_2$`,
        run: (v, S) => {
          const G = inst(S, v.n, v.seed), n = v.n, { P, W } = tsp(G, n), X = Math.min(v.X, n) - 1;
          const T = tours(W), { lb, m, ar } = lowerBound(W, X);
          const segs = tourSegs(P, T.bt, 1, true);
          m.E.forEach(([i, j]) => segs.push({ x1: P[i][0], y1: P[i][1], x2: P[j][0], y2: P[j][1], c: 0, w: 2.5 }));
          ar.forEach((j) => segs.push({ x1: P[X][0], y1: P[X][1], x2: P[j][0], y2: P[j][1], c: 2, w: 2.5 }));
          return { a: T.best, b: lb, ok: lb <= T.best,
            note: R`Deleting ${LET(X)}${v.X > n ? ' (the slider is past the last vertex)' : ''}: $M = ${m.tot}$, plus $${W[X][ar[0]]} + ${W[X][ar[1]]}$, gives ${lb} $\le$ ${T.best}, the best of ${T.cnt} tours (gold dashed).`,
            fig: { x: [-0.8, 11], y: [-0.8, 10.8], eq: true, axes: false, segs, pts: P.map((p, i) => ({ x: p[0], y: p[1], c: i === X ? 2 : 0, l: LET(i) })) } };
        } },
      { v: { n: [4, 8, 1, 6], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}` },
        sim: R`Random towns with rounded distances. Find the shortest tour by trying every tour. The largest lower bound (deleting each vertex in turn) and the shortest nearest-neighbour tour (from each start) must trap it: $L \le \text{optimal} \le U$.`,
        a: 'Shortest tour, every tour tried', b: R`Bounds $L$ and $U$`,
        run: (v, S) => {
          const G = inst(S, v.n, v.seed), n = v.n, { P, W } = tsp(G, n), T = tours(W);
          let L = 0; for (let X = 0; X < n; X++) L = Math.max(L, lowerBound(W, X).lb);
          let U = Infinity, ut = null;
          for (let s = 0; s < n; s++) { const t = [s], used = new Set(t); let c = 0; while (t.length < n) { const u = t[t.length - 1]; let b = -1; for (let j = 0; j < n; j++) if (!used.has(j) && (b < 0 || W[u][j] < W[u][b])) b = j; c += W[u][b]; t.push(b); used.add(b); } c += W[t[n - 1]][s]; if (c < U) { U = c; ut = t; } }
          return { a: T.best, b: R`$${L} \le \text{optimal} \le ${U}$`, ok: L <= T.best && T.best <= U,
            note: R`The optimal tour (gold) is ${T.best}; the best nearest-neighbour tour (blue dashed, from ${LET(ut[0])}) is ${U}.` + (L === T.best ? ' Here the lower bound is the optimum itself.' : '') + (U === T.best ? ' Here nearest neighbour found the optimum.' : ''),
            fig: { x: [-0.8, 11], y: [-0.8, 10.8], eq: true, axes: false, segs: tourSegs(P, T.bt, 1, false).concat(tourSegs(P, ut, 0, true)), pts: P.map((p, i) => ({ x: p[0], y: p[1], c: 0, l: LET(i) })) } };
        } }
    ],

    'd1-lp': [
      { v: { px: [1, 6, 1, 3], py: [1, 6, 1, 4], r: [4, 12, 1, 8] },
        lab: { px: R`\text{profit on } x`, py: R`\text{profit on } y`, r: R`r` },
        sim: R`Maximise $P = (\text{profit on } x)\,x + (\text{profit on } y)\,y$ subject to $x + y \le r$, $x + 3y \le 18$, $3x + y \le 21$ and $x, y \ge 0$. Test every point of a fine grid (spacing $\frac{1}{40}$) and keep the best. Compare with the best corner of the feasible region.`,
        a: 'Best of every grid point', b: 'Best corner of the region',
        run: (v) => {
          const C = [[1, 1, v.r], [1, 3, 18], [3, 1, 21], [-1, 0, 0], [0, -1, 0]], ok = (x, y) => C.every(([a, b, c]) => a * x + b * y <= c + 1e-9);
          let best = -Infinity, cnt = 0;
          for (let i = 0; i <= 480; i++) for (let j = 0; j <= 480; j++) { const x = i / 40, y = j / 40; if (ok(x, y)) { cnt++; const P = v.px * x + v.py * y; if (P > best) best = P; } }
          const V = corners(C); let bv = V[0]; V.forEach((p) => { if (v.px * p[0] + v.py * p[1] > v.px * bv[0] + v.py * bv[1]) bv = p; });
          const Pb = v.px * bv[0] + v.py * bv[1], dots = [];
          for (let x = 0; x <= 12; x++) for (let y = 0; y <= 12; y++) if (ok(x, y)) dots.push([x, y, 5]);
          return { a: best, b: Pb,
            note: R`${cnt} grid points are feasible. Best corner $(${nf(bv[0])}, ${nf(bv[1])})$, with $P = ${nf(Pb)}$; gold: the objective line through it.`,
            fig: { x: [-0.5, 12.5], y: [-0.5, 8.5], eq: true, polys: [{ p: V, fill: true, c: 0 }], segs: C.slice(0, 3).map((c) => lineSeg(c)).concat([{ x1: Pb / v.px, y1: 0, x2: 0, y2: Pb / v.py, c: 1, d: true, w: 2 }]), dots, pts: [{ x: bv[0], y: bv[1], c: 1 }] } };
        } },
      { v: { px: [1, 6, 1, 3], py: [1, 6, 1, 4], r: [4, 12, 1, 8] },
        lab: { px: R`\text{profit on } x`, py: R`\text{profit on } y`, r: R`r` },
        sim: R`Same region: $x + y \le r$, $x + 3y \le 18$, $3x + y \le 21$, $x, y \ge 0$. Slide the objective line $ax + by = k$ (same gradient every time) outwards, homing in on the largest $k$ for which it still touches the region. Compare with testing every corner.`,
        a: R`Largest $k$ as the line slides out`, b: 'Best corner of the region',
        run: (v) => {
          const C = [[1, 1, v.r], [1, 3, 18], [3, 1, 21], [-1, 0, 0], [0, -1, 0]];
          const meets = (k) => { let lo = 0, hi = 1; for (const [a, b, c] of C) { const al = a * k / v.px, be = b * k / v.py - a * k / v.px; if (Math.abs(be) < 1e-15) { if (al > c + 1e-12) return false; } else if (be > 0) hi = Math.min(hi, (c - al) / be); else lo = Math.max(lo, (c - al) / be); } return lo <= hi + 1e-12; };
          let lo = 0, hi = 200; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (meets(m)) lo = m; else hi = m; }
          const V = corners(C); let bv = V[0]; V.forEach((p) => { if (v.px * p[0] + v.py * p[1] > v.px * bv[0] + v.py * bv[1]) bv = p; });
          const Pb = v.px * bv[0] + v.py * bv[1], segs = C.slice(0, 3).map((c) => lineSeg(c));
          [0.25, 0.5, 0.75].forEach((f) => segs.push({ x1: f * lo / v.px, y1: 0, x2: 0, y2: f * lo / v.py, c: 5, d: true, w: 1.5 }));
          segs.push({ x1: lo / v.px, y1: 0, x2: 0, y2: lo / v.py, c: 1, w: 2.2 });
          return { a: lo, b: Pb,
            note: R`The lines are parallel, gradient $-\frac{${v.px}}{${v.py}}$. The last one to touch the region meets it at $(${nf(bv[0])}, ${nf(bv[1])})$.`,
            fig: { x: [-0.5, 12.5], y: [-0.5, 8.5], eq: true, polys: [{ p: V, fill: true, c: 0 }], segs, pts: [{ x: bv[0], y: bv[1], c: 1 }] } };
        } }
    ],

    'd1-simplex': [
      { v: { px: [1, 5, 1, 3], py: [1, 5, 1, 2], c: [2, 8, 1, 7] },
        lab: { px: R`\text{profit on } x`, py: R`\text{profit on } y`, c: R`c` },
        sim: R`Maximise $P$ subject to $x + y \le c$, $x + 3y \le 9$, $2x + y \le 10$. Find the best corner by testing them all, and see how much of the resource $c$ it leaves unused. Then run the simplex method with slack variables, $x + y + s = c$, and read $s$ from the final tableau.`,
        a: R`Unused $c - (x + y)$ at the best corner`, b: R`$s$ in the final tableau`,
        run: (v) => {
          const C = [[1, 1, v.c], [1, 3, 9], [2, 1, 10], [-1, 0, 0], [0, -1, 0]];
          const T = [[1, 1, 1, 0, 0, v.c], [1, 3, 0, 1, 0, 9], [2, 1, 0, 0, 1, 10], [-v.px, -v.py, 0, 0, 0, 0]], basis = [2, 3, 4];
          for (let it = 0; it < 10; it++) {
            let e = 0; for (let j = 1; j < 5; j++) if (T[3][j] < T[3][e]) e = j; if (T[3][e] >= -1e-12) break;
            let r = -1; for (let i = 0; i < 3; i++) if (T[i][e] > 1e-12 && (r < 0 || T[i][5] / T[i][e] < T[r][5] / T[r][e] - 1e-12)) r = i;
            const pv = T[r][e]; T[r] = T[r].map((x) => x / pv);
            for (let i = 0; i < 4; i++) if (i !== r) { const f = T[i][e]; T[i] = T[i].map((x, j) => x - f * T[r][j]); }
            basis[r] = e;
          }
          const val = (j) => { const i = basis.indexOf(j); return i < 0 ? 0 : T[i][5]; };
          const s = val(2), x = val(0), y = val(1), Ps = T[3][5];
          const V = corners(C), Pv = (p) => v.px * p[0] + v.py * p[1], best = Math.max(...V.map(Pv));
          const opt = V.filter((p) => Pv(p) > best - 1e-9), un = opt.map((p) => v.c - p[0] - p[1]);
          const k = un.reduce((b, u, i) => (Math.abs(u - s) < Math.abs(un[b] - s) ? i : b), 0);
          return { a: un[k], b: s, ok: Math.abs(un[k] - s) < 1e-9 && Math.abs(Ps - best) < 1e-9,
            note: R`Best corner $(${nf(opt[k][0])}, ${nf(opt[k][1])})$ with $P = ${nf(best)}$. The simplex method ends at $x = ${nf(x)}$, $y = ${nf(y)}$, $s = ${nf(s)}$` + (s > 1e-9 ? ': that much of $c$ is left over.' : ': all of $c$ is used.') + (opt.length > 1 ? ' (Several corners tie for best here.)' : ''),
            fig: { x: [-0.5, 9.5], y: [-0.5, 5.5], eq: true, polys: [{ p: V, fill: true, c: 0 }], segs: [lineSeg(C[0], 2.2, 3), lineSeg(C[1]), lineSeg(C[2])], pts: [{ x: opt[k][0], y: opt[k][1], c: 1, l: 's = ' + nf(s, 3) }] } };
        } },
      { v: { m: [2, 5, 1, 3], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, m: R`\text{rows}` },
        sim: R`A random pivot column: each row has a value and an entry. As the entering variable $t$ increases, each row's basic variable falls as $\text{value} - \text{entry} \times t$. Home in on how far $t$ can go before one of them would turn negative, and compare with the smallest ratio $\theta = \frac{\text{value}}{\text{entry}}$ over positive entries.`,
        a: R`Furthest $t$ can go, found by search`, b: R`Smallest $\theta$`,
        run: (v, S) => {
          const G = inst(S, v.m, v.seed), rows = [...Array(v.m)].map(() => ({ val: G.int(1, 24), e: G.int(-3, 6) }));
          if (!rows.some((r) => r.e > 0)) rows[0].e = G.int(1, 6);
          const feas = (t) => rows.every((r) => r.val - r.e * t >= 0);
          let lo = 0, hi = 1000; for (let i = 0; i < 80; i++) { const m = (lo + hi) / 2; if (feas(m)) lo = m; else hi = m; }
          const th = rows.map((r) => (r.e > 0 ? r.val / r.e : Infinity)), b = Math.min(...th), piv = th.indexOf(b);
          return { a: lo, b,
            note: R`$\theta$: ` + rows.map((r, i) => (r.e > 0 ? R`$${r.val} \div ${r.e} = ${nf(th[i], 3)}$` : R`row ${i + 1} ignored (entry ${String(r.e).replace('-', '−')})`)).join(', ') + R`. Pivot on row ${piv + 1}.`,
            fig: { x: [0, Math.max(1, 1.6 * b)], fns: rows.map((r, i) => ({ f: (t) => r.val - r.e * t, c: i === piv ? 1 : [0, 2, 3, 4, 5][i % 5], w: i === piv ? 2.6 : 1.6 })),
              segs: [{ x1: b, y1: -2, x2: b, y2: Math.max(...rows.map((r) => r.val)) + 2, c: 5, d: true }], pts: [{ x: b, y: 0, c: 1, l: 'θ' }], text: rows.map((r, i) => { const t = 1.45 * Math.max(1, 1.6 * b) / 1.6; return { x: t, y: r.val - r.e * t + 0.8, s: 'row ' + (i + 1), al: 'right', c: i === piv ? 1 : 4 }; }) } };
        } }
    ],

    'd1-cpa': [
      { v: { n: [4, 8, 1, 6], p: [0.1, 0.7, 0.1, 0.3], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, n: R`\text{events}`, p: R`\text{extra activities}` },
        sim: R`A random activity network. For each event, list every route to it from the start and take the longest. Then do the forward pass: $e_j = \max(e_i + d)$ over the activities into $j$, working left to right.`,
        a: 'Longest route to each event', b: 'Forward pass',
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, A = actNet(G, n, v.p), { e } = passes(n, A);
          const bf = Array(n).fill(-Infinity); bf[0] = 0; let cnt = 0;
          const go = (u, L) => { if (L > bf[u]) bf[u] = L; if (u === n - 1) cnt++; A.forEach((a) => { if (a.i === u) go(a.j, L + a.d); }); }; go(0, 0);
          return { a: bf.join(', '), b: e.join(', '),
            note: R`The project takes ${e[n - 1]}; there are ${cnt} routes from start to finish. Each event shows its early time.`,
            fig: actFig(n, A, e.map(String)) };
        } },
      { v: { n: [4, 8, 1, 6], p: [0.1, 0.7, 0.1, 0.3], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, n: R`\text{events}`, p: R`\text{extra activities}` },
        sim: R`A random activity network. The latest an event can happen is the project length minus the longest route from it to the finish: list every route to find that. Then do the backward pass: $l_i = \min(l_j - d)$ over the activities out of $i$, working right to left.`,
        a: 'Length minus longest route onwards', b: 'Backward pass',
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, A = actNet(G, n, v.p), { e, l } = passes(n, A);
          const longest = (s) => { let b = 0; routes(n, A, s, (L) => { if (L > b) b = L; }); return b; };
          const Lp = longest(0), bf = [...Array(n)].map((_, i) => Lp - longest(i));
          return { a: bf.join(', '), b: l.join(', '),
            note: R`Each event shows early | late. Events where they are equal are critical.`,
            fig: actFig(n, A, e.map((x, i) => x + ' | ' + l[i]), A.map((a) => e[a.i] === l[a.i] && e[a.j] === l[a.j] && l[a.j] - e[a.i] === a.d)) };
        } },
      { v: { n: [4, 8, 1, 6], p: [0.1, 0.7, 0.1, 0.3], seed: [1, 40, 1, 1] },
        lab: { seed: R`\text{example}`, n: R`\text{events}`, p: R`\text{extra activities}` },
        sim: R`A random activity network. Delay each activity by 1, 2, 3, … and find, from every route through the network, the largest delay that does not make the project late. The formula: float $= l_j - e_i - d$, from the two passes.`,
        a: 'Largest harmless delay of each', b: R`$l_j - e_i - d$`,
        run: (v, S) => {
          const G = inst(S, v.n, v.p, v.seed), n = v.n, A = actNet(G, n, v.p), { e, l } = passes(n, A);
          const all = []; routes(n, A, 0, (L, used) => all.push({ L, s: new Set(used) }));
          const Lp = Math.max(...all.map((r) => r.L));
          const bf = A.map((_, k) => { let d = 0; while (Math.max(...all.map((r) => r.L + (r.s.has(k) ? d + 1 : 0))) <= Lp) d++; return d; });
          const fl = A.map((a) => l[a.j] - e[a.i] - a.d), say = (F) => A.map((a, k) => a.n + F[k]).join(' ');
          return { a: say(bf), b: say(fl),
            note: R`Activities with zero float (gold) are critical: ${A.filter((_, k) => fl[k] === 0).map((a) => a.n).join(', ')}. The project takes ${Lp}.`,
            fig: actFig(n, A, e.map((x, i) => x + ' | ' + l[i]), fl.map((f) => f === 0)) };
        } }
    ]
  });
})();
