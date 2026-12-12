/* Elements — Explore scenes for decision mathematics and a little more mechanics (drawn by ../../../fresh-explore.js):
     net     one small weighted network on the floor: Dijkstra (each vertex lifted to its distance), Kruskal, route
             inspection, the travelling salesman's bounds, flows and cuts, critical paths with a Gantt chart behind,
             dynamic programming by stages, famous graphs, decision trees, bubble sort as a staircase of passes, the
             simplex method walking the edges of a 3D region, transportation, allocation, games and recurrences
     lamina  centres of mass: a lamina hanging from a corner, and a block on a slope that slides or topples */
(function () {
  'use strict';
  const FX = window.FreshExplore; if (!FX) return;
  const { add, sub, scl, len, norm, rot } = FX.v, { clamp, lerp, ease, PI, TAU } = FX.m, N = FX.n, I = (s) => `<i>${s}</i>`;
  const V = { A: [-3.2, 1.4], B: [-1.4, 2.7], C: [-1.6, 0.1], D: [0.7, 2.2], E: [0.5, -0.9], F: [2.7, 1.2], G: [3.1, -1.6] };
  const E = [['A', 'B', 7], ['A', 'C', 5], ['B', 'C', 4], ['B', 'D', 6], ['C', 'D', 8], ['C', 'E', 6], ['D', 'E', 5], ['D', 'F', 4], ['E', 'F', 7], ['E', 'G', 9], ['F', 'G', 3]];
  const Y0 = -1.4, P3 = (v, h = 0) => [V[v][0], Y0 + h, -V[v][1] + 0.4];
  const adj = () => { const a = {}; Object.keys(V).forEach((v) => (a[v] = [])); E.forEach(([u, v, w]) => { a[u].push([v, w]); a[v].push([u, w]); }); return a; };
  const dijkstra = (src) => { const A = adj(), d = {}, prev = {}, done = []; Object.keys(V).forEach((v) => (d[v] = Infinity)); d[src] = 0;
    while (done.length < 7) { let u = null; Object.keys(V).forEach((v) => { if (!done.includes(v) && (u == null || d[v] < d[u])) u = v; }); done.push(u); A[u].forEach(([v, w]) => { if (d[u] + w < d[v]) { d[v] = d[u] + w; prev[v] = u; } }); } return { d, prev, order: done }; };
  const edgeKey = (u, v) => [u, v].sort().join('');
  const drawNet = (g, hl = {}, o = {}) => {
    E.forEach(([u, v, w]) => { const k = edgeKey(u, v), c = hl[k] || 'g'; g.l(P3(u), P3(v), c, { w: hl[k] ? 2.2 : 1.1, a: hl[k] ? 1 : 0.6, d: o.dash && o.dash[k] }); g.tx(add(FX.v.mix3(P3(u), P3(v), 0.5), [0, 0.18, 0]), String(w), 'g', { size: 11 }); });
    Object.keys(V).forEach((v) => { g.pt(P3(v), o.vc ? o.vc(v) : 'ink', 4.5); g.tx(add(P3(v), [0, -0.3, 0]), v, 'ink', { bold: 1, size: 12 }); });
  };
  /* the 3D linear programme for the simplex scene */
  const LPC = [[1, 1, 1, 6], [2, 1, 0, 8], [0, 1, 2, 8], [-1, 0, 0, 0], [0, -1, 0, 0], [0, 0, -1, 0]], OBJ = [3, 2, 4];
  const lp3 = (() => { const verts = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) for (let k = j + 1; k < 6; k++) { const A = [LPC[i], LPC[j], LPC[k]], det = (m) => m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]); const D = det(A); if (Math.abs(D) < 1e-9) continue; const sol = [0, 1, 2].map((c) => det(A.map((r) => r.map((v, q) => (q === c ? r[3] : v))))) .map((v) => v / D); if (LPC.every((r) => r[0] * sol[0] + r[1] * sol[1] + r[2] * sol[2] <= r[3] + 1e-9) && !verts.some((q) => Math.hypot(q.p[0] - sol[0], q.p[1] - sol[1], q.p[2] - sol[2]) < 1e-6)) verts.push({ p: sol, t: LPC.map((r, q) => (Math.abs(r[0] * sol[0] + r[1] * sol[1] + r[2] * sol[2] - r[3]) < 1e-9 ? q : -1)).filter((q) => q >= 0) }); }
    const edges = []; verts.forEach((a, i) => verts.forEach((b, j) => { if (j > i && a.t.filter((q) => b.t.includes(q)).length >= 2) edges.push([i, j]); }));
    const val = (v) => OBJ[0] * v.p[0] + OBJ[1] * v.p[1] + OBJ[2] * v.p[2]; let cur = verts.findIndex((v) => v.p.every((x) => Math.abs(x) < 1e-9)); const path = [cur];
    while (true) { const nb = edges.filter(([a, b]) => a === cur || b === cur).map(([a, b]) => (a === cur ? b : a)); let best = null; nb.forEach((n) => { if (val(verts[n]) > val(verts[cur]) + 1e-9 && (best == null || val(verts[n]) > val(verts[best]))) best = n; }); if (best == null) break; cur = best; path.push(cur); }
    return { verts, edges, path, val }; })();
  /* critical path analysis */
  const ACTS = [['A', 3, []], ['B', 4, []], ['C', 2, ['A']], ['D', 5, ['A']], ['E', 3, ['B', 'C']], ['F', 4, ['D', 'E']], ['G', 2, ['E']]];
  const cpa = (dc) => { const acts = ACTS.map(([n, d, p]) => ({ n, d: n === 'C' ? dc : d, p })), es = {}, ef = {}; acts.forEach((a) => { es[a.n] = Math.max(0, ...a.p.map((q) => ef[q])); ef[a.n] = es[a.n] + a.d; }); const T = Math.max(...Object.values(ef)), lf = {}, ls = {};
    acts.slice().reverse().forEach((a) => { const succ = acts.filter((b) => b.p.includes(a.n)); lf[a.n] = succ.length ? Math.min(...succ.map((b) => ls[b.n])) : T; ls[a.n] = lf[a.n] - a.d; }); return { acts, es, ef, ls, lf, T, crit: acts.filter((a) => Math.abs(ls[a.n] - es[a.n]) < 1e-9).map((a) => a.n) }; };
  const GRAPHS = {
    cube: { v: [[-1, -1, -1], [1, -1, -1], [1, 1, -1], [-1, 1, -1], [-1, -1, 1], [1, -1, 1], [1, 1, 1], [-1, 1, 1]], e: [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], name: 'the cube graph Q₃', planar: true },
    k4: { v: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], e: [[0, 1], [0, 2], [0, 3], [1, 2], [1, 3], [2, 3]], name: 'K₄', planar: true },
    k5: { v: Array.from({ length: 5 }, (_, i) => [1.6 * Math.cos((i * TAU) / 5), 1.6 * Math.sin((i * TAU) / 5), (i % 2) * 0.6 - 0.3]), e: [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [1, 3], [1, 4], [2, 3], [2, 4], [3, 4]], name: 'K₅', planar: false },
    k33: { v: [[-1.5, 1.2, 0], [0, 1.2, 0.4], [1.5, 1.2, 0], [-1.5, -1.2, 0], [0, -1.2, -0.4], [1.5, -1.2, 0]], e: [[0, 3], [0, 4], [0, 5], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5]], name: 'K₃,₃', planar: false },
    pete: { v: Array.from({ length: 10 }, (_, i) => { const r = i < 5 ? 1.9 : 0.9, a = PI / 2 + ((i % 5) * TAU) / 5; return [r * Math.cos(a), r * Math.sin(a), i < 5 ? 0.4 : -0.4]; }), e: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 5], [1, 6], [2, 7], [3, 8], [4, 9], [5, 7], [7, 9], [9, 6], [6, 8], [8, 5]], name: 'the Petersen graph', planar: false }
  };
  FX.def('net', {
    p(sc) {
      const m = (sc.o || {}).m;
      return {
        dijkstra: [['k', 'steps done', 0, 7, 1, 3]], mst: [['k', 'edges added', 0, 6, 1, 3]], route: [], tsp: [], flow: [['cut', 'cut', 1, 3, 1, 1]], cpa: [['dc', 'length of C', 1, 8, 1, 2]], dp: [['w', 'weight of the middle road', 1, 12, 1, 6]],
        graph: [], decision: [['p', 'chance of success', 0, 1, 0.01, 0.6], ['a', 'success pays', 0, 100, 5, 70], ['c', 'the safe choice pays', 0, 60, 5, 35]], sort: [['k', 'passes done', 0, 7, 1, 2]], simplex: [['k', 'iterations', 0, 4, 1, 1]],
        transport: [['k', 'cells filled', 0, 5, 1, 3]], alloc: [['c', 'cost of A doing job 1', 1, 15, 1, 9]], game: [['m', 'A1 against B3 pays', -4, 6, 1, 4]], recur: [['a', 'multiplier <i>a</i>', -1.5, 1.5, 0.05, 0.6], ['b', 'add <i>b</i>', -4, 4, 0.5, 2], ['u0', 'start <i>u</i>₀', -5, 10, 0.5, 1]]
      }[m] || [];
    },
    ch(sc) { const m = (sc.o || {}).m; return m === 'dijkstra' ? [['src', 'Start', Object.keys(V).map((v) => [v, v]), 'A']] : m === 'tsp' ? [['src', 'Start', Object.keys(V).map((v) => [v, v]), 'A']] : m === 'graph' ? [['gr', 'Graph', [['cube', 'cube'], ['k4', 'K₄'], ['k5', 'K₅'], ['k33', 'K₃,₃'], ['pete', 'Petersen']], 'cube']] : []; },
    anim: true,
    view: (sc) => { const m = (sc.o || {}).m; return { yaw: ['graph', 'simplex'].includes(m) ? 0.6 : 0.35, pitch: ['graph', 'simplex'].includes(m) ? 0.35 : { cpa: 0.42, sort: 0.35, transport: 0.5, alloc: 0.45, game: 0.2, recur: 0.25, decision: 0.3 }[m] || 0.62, r: ['game', 'recur', 'decision'].includes(m) ? 4.3 : 3.7 }; },
    build(g, S) { NT[S.o.m](g, S); },
    read(S) { return NTR[S.o.m](S); }
  });
  const NT = {
    dijkstra(g, S) {
      const P = S.P, r = dijkstra(P.src), fixed = r.order.slice(0, P.k + 1), hl = {};
      fixed.forEach((v) => { if (r.prev[v]) hl[edgeKey(v, r.prev[v])] = 'c'; });
      drawNet(g, hl, { vc: (v) => (fixed.includes(v) ? 'c' : 'ink') });
      /* each fixed vertex lifted to its distance from the start: the shortest-path tree as a landscape */
      fixed.forEach((v) => { const h = r.d[v] * 0.16; g.l(P3(v), P3(v, h), 'c', { d: 1, a: 0.6 }); g.pt(P3(v, h), 'c', 4); g.tx(add(P3(v, h), [0.25, 0.15, 0]), String(r.d[v]), 'c', { size: 12, al: 'l', bold: 1 }); if (r.prev[v]) g.l(P3(r.prev[v], r.d[r.prev[v]] * 0.16), P3(v, h), 'c', { a: 0.5 }); });
      S.mem.r = r;
    },
    mst(g, S) {
      const sorted = E.slice().sort((a, b) => a[2] - b[2]), par = {}, find = (x) => (par[x] === undefined || par[x] === x ? x : (par[x] = find(par[x]))), take = [], rej = [];
      for (const e of sorted) { if (take.length >= S.P.k) break; const a = find(e[0]), b = find(e[1]); if (a !== b) { par[a] = b; take.push(e); } else rej.push(e); }
      const hl = {}; take.forEach(([u, v]) => (hl[edgeKey(u, v)] = 'c')); rej.forEach(([u, v]) => (hl[edgeKey(u, v)] = 'e')); drawNet(g, hl); S.mem.take = take; S.mem.rej = rej;
    },
    route(g, S) {
      const deg = {}; Object.keys(V).forEach((v) => (deg[v] = 0)); E.forEach(([u, v]) => { deg[u]++; deg[v]++; }); const odd = Object.keys(V).filter((v) => deg[v] % 2);
      const D = {}; odd.forEach((v) => (D[v] = dijkstra(v))); const pairings = (list) => { if (!list.length) return [[]]; const [a, ...rest] = list, out = []; rest.forEach((b, i) => pairings(rest.filter((_, j) => j !== i)).forEach((p) => out.push([[a, b], ...p]))); return out; };
      let best = null; pairings(odd).forEach((p) => { const c = p.reduce((s, [a, b]) => s + D[a].d[b], 0); if (!best || c < best.c) best = { p, c }; });
      const dash = {}; if (best) best.p.forEach(([a, b]) => { let v = b; while (v !== a) { const u = D[a].prev[v]; dash[edgeKey(u, v)] = true; v = u; } });
      const hl = {}; Object.keys(dash).forEach((k) => (hl[k] = 'c')); drawNet(g, hl, { vc: (v) => (odd.includes(v) ? 'e' : 'ink') });
      Object.keys(dash).forEach((k) => { const [u, v] = k.split(''); g.l(P3(u, 0.12), P3(v, 0.12), 'c', { d: 1, w: 1.6 }); });
      S.mem.r = { odd, best, total: E.reduce((s, e) => s + e[2], 0) };
    },
    tsp(g, S) {
      const names = Object.keys(V), Dm = {}; names.forEach((v) => (Dm[v] = dijkstra(v).d));
      let cur = S.P.src; const tour = [cur], left = new Set(names.filter((v) => v !== cur)); while (left.size) { let nx = null; left.forEach((v) => { if (nx == null || Dm[cur][v] < Dm[cur][nx]) nx = v; }); tour.push(nx); left.delete(nx); cur = nx; } tour.push(S.P.src);
      const ub = tour.slice(1).reduce((s, v, i) => s + Dm[tour[i]][v], 0);
      const del = S.P.src, par = {}, find = (x) => (par[x] === undefined || par[x] === x ? x : (par[x] = find(par[x]))); let mst = 0; E.filter(([u, v]) => u !== del && v !== del).sort((a, b) => a[2] - b[2]).forEach(([u, v, w]) => { const a = find(u), b = find(v); if (a !== b) { par[a] = b; mst += w; } });
      const two = E.filter(([u, v]) => u === del || v === del).map((e) => e[2]).sort((a, b) => a - b).slice(0, 2), lb = mst + two.reduce((s, w) => s + w, 0);
      drawNet(g, {}); for (let i = 1; i < tour.length; i++) { const a = P3(tour[i - 1], 0.25 + i * 0.05), b = P3(tour[i], 0.25 + (i + 1) * 0.05); g.ar(a, b, 'c', { w: 1.6, h: 0.2 }); }
      S.mem.r = { tour, ub, lb };
    },
    flow(g, S) {
      /* source S to sink T; capacities as pipe widths; the flow shown is a maximum flow */
      const Vf = { S: [-3.4, 0], A: [-1.2, 1.6], B: [-1.2, -1.6], C: [1.2, 1.6], D: [1.2, -1.6], T: [3.4, 0] }, Ef = [['S', 'A', 8, 7], ['S', 'B', 6, 6], ['A', 'B', 3, 0], ['A', 'C', 5, 5], ['A', 'D', 4, 2], ['B', 'D', 7, 6], ['C', 'T', 7, 5], ['D', 'C', 2, 0], ['D', 'T', 9, 8]];
      const Q = (v, h = 0) => [Vf[v][0], -1.2 + h, -Vf[v][1]], cuts = { 1: ['S'], 2: ['S', 'A', 'B'], 3: ['S', 'A', 'B', 'D'] }, side = cuts[S.P.cut];
      let cap = 0; Ef.forEach(([u, v, c, f]) => { const cross = side.includes(u) && !side.includes(v); if (cross) cap += c; g.l(Q(u), Q(v), cross ? 'e' : 'g', { w: 0.6 + c * 0.35, a: 0.35 }); g.l(Q(u, 0.02), Q(v, 0.02), 'a', { w: 0.6 + f * 0.35, a: f ? 0.9 : 0.15 }); g.tx(add(FX.v.mix3(Q(u), Q(v), 0.5), [0, 0.25, 0]), `${f}/${c}`, 'g', { size: 11 });
        for (let k = 0; k < f; k++) { const t = ((S.t * 0.35 + k / Math.max(1, f)) % 1); g.pt(FX.v.mix3(Q(u, 0.05), Q(v, 0.05), t), 'c', 2.2); } });
      Object.keys(Vf).forEach((v) => { g.pt(Q(v), side.includes(v) ? 'b' : 'ink', 5); g.tx(add(Q(v), [0, -0.32, 0]), v, 'ink', { bold: 1 }); });
      S.mem.r = { cap, flow: 13 };
    },
    cpa(g, S) {
      const r = cpa(S.P.dc), s = 0.5;
      r.acts.forEach((a, i) => { const z = 1.6 - i * 0.55, crit = r.crit.includes(a.n); g.box([-3.4 + r.es[a.n] * s, -1.4, z - 0.15], [-3.4 + r.ef[a.n] * s, -1.1, z + 0.15], crit ? 'e' : 'a', { w: 1.3 }); g.face([[-3.4 + r.es[a.n] * s, -1.1, z - 0.15], [-3.4 + r.ef[a.n] * s, -1.1, z - 0.15], [-3.4 + r.ef[a.n] * s, -1.1, z + 0.15], [-3.4 + r.es[a.n] * s, -1.1, z + 0.15]], crit ? 'e' : 'a', 0.25);
        if (!crit) g.l([-3.4 + r.ef[a.n] * s, -1.25, z], [-3.4 + r.lf[a.n] * s, -1.25, z], 'g', { d: 1 }); g.tx([-3.6, -1.25, z], `${a.n} (${a.d})`, crit ? 'e' : 'a', { size: 11, al: 'r' }); });
      for (let t = 0; t <= r.T; t++) { g.l([-3.4 + t * s, -1.4, 1.9], [-3.4 + t * s, -1.4, -2.2], 'h', { a: 0.4 }); if (t % 2 === 0) g.tx([-3.4 + t * s, -1.7, 2.1], String(t), 'g', { size: 10 }); }
      S.mem.r = r;
    },
    dp(g, S) {
      /* stages from left to right; the best route back from each state is worked out from the end */
      const st = [['S'], ['A', 'B', 'C'], ['D', 'E'], ['T']], pos = {}; st.forEach((col, i) => col.forEach((v, j) => (pos[v] = [-3.2 + i * 2.13, -1.4, (j - (col.length - 1) / 2) * 1.6])));
      const W = { 'S-A': 4, 'S-B': 3, 'S-C': 5, 'A-D': 6, 'A-E': 7, 'B-D': S.P.w, 'B-E': 9, 'C-D': 4, 'C-E': 3, 'D-T': 5, 'E-T': 6 }, best = { T: [0, null] };
      ['D', 'E', 'A', 'B', 'C', 'S'].forEach((v) => { let b = null; Object.keys(W).forEach((k) => { const [a, c] = k.split('-'); if (a === v && best[c] && (b == null || W[k] + best[c][0] < b[0])) b = [W[k] + best[c][0], c]; }); best[v] = b; });
      const on = new Set(); let v = 'S'; while (best[v] && best[v][1]) { on.add(v + '-' + best[v][1]); v = best[v][1]; }
      Object.keys(W).forEach((k) => { const [a, c] = k.split('-'); g.l(pos[a], pos[c], on.has(k) ? 'c' : 'g', { w: on.has(k) ? 2.2 : 1.1, a: on.has(k) ? 1 : 0.6 }); g.tx(add(FX.v.mix3(pos[a], pos[c], 0.5), [0, 0.18, 0]), String(W[k]), 'g', { size: 11 }); });
      Object.keys(pos).forEach((n) => { const h = best[n][0] * 0.12; g.pt(pos[n], 'ink', 4.5); g.tx(add(pos[n], [0, -0.3, 0]), n, 'ink', { bold: 1 }); g.l(pos[n], add(pos[n], [0, h, 0]), 'b', { d: 1, a: 0.6 }); g.tx(add(pos[n], [0.2, h + 0.15, 0]), String(best[n][0]), 'b', { size: 11, al: 'l' }); });
      S.mem.r = { best, on: [...on] };
    },
    graph(g, S) {
      const G0 = GRAPHS[S.P.gr], k = 1.3, deg = G0.v.map(() => 0); G0.e.forEach(([a, b]) => { deg[a]++; deg[b]++; });
      G0.e.forEach(([a, b]) => g.l(scl(G0.v[a], k), scl(G0.v[b], k), 'a', { w: 1.5 })); G0.v.forEach((p, i) => { g.pt(scl(p, k), 'c', 5); g.tx(add(scl(p, k), [0.2, 0.22, 0]), String(deg[i]), 'g', { size: 11 }); });
      S.mem.r = { deg, G0 };
    },
    decision(g, S) {
      const P = S.P, root = [-3.2, 0, 0], ch = [0, 1.2, 0], safe = [0, -1.4, 0], w = [3.2, 2.2, 0], l = [3.2, 0.3, 0], emv = P.p * P.a + (1 - P.p) * 0, best = emv >= P.c ? 'risk' : 'safe';
      g.box(add(root, [-0.2, -0.2, -0.2]), add(root, [0.2, 0.2, 0.2]), 'ink', { w: 1.4 }); g.sph(ch, 0.2, 'b', {}, 3, 6);
      g.l(root, ch, best === 'risk' ? 'c' : 'g', { w: best === 'risk' ? 2.2 : 1.2 }); g.l(root, safe, best === 'safe' ? 'c' : 'g', { w: best === 'safe' ? 2.2 : 1.2 }); g.l(ch, w, 'b', { w: 0.8 + P.p * 2.4 }); g.l(ch, l, 'b', { w: 0.8 + (1 - P.p) * 2.4 });
      g.tx(add(w, [0.3, 0, 0]), `£${P.a}k`, 'b', { al: 'l' }); g.tx(add(l, [0.3, 0, 0]), '£0', 'b', { al: 'l' }); g.tx(add(safe, [0.3, 0, 0]), `£${P.c}k for sure`, 'ink', { al: 'l' }); g.tx(add(ch, [0, 0.45, 0]), `EMV £${N(emv, 1)}k`, 'b', { size: 12 });
      g.tx(add(FX.v.mix3(ch, w, 0.5), [0, 0.25, 0]), N(P.p, 2), 'b', { size: 11 }); g.tx(add(FX.v.mix3(ch, l, 0.5), [0, -0.25, 0]), N(1 - P.p, 2), 'b', { size: 11 });
      /* the two expected values as columns behind */
      [[emv, 'risky', 'b'], [P.c, 'safe', 'ink']].forEach(([v, n, c], i) => { const x = -2.6 + i * 1.2; g.box([x - 0.25, -2.2, -2], [x + 0.25, -2.2 + v * 0.03, -1.5], c, {}); g.tx([x, -2.45, -1.75], n, c, { size: 11 }); });
      S.mem.r = { emv, best };
    },
    sort(g, S) {
      const start = [5, 1, 7, 3, 8, 2, 6, 4], rows = [start.slice()], sw = [], cmp = [];
      for (let p = 0; p < 7; p++) { const a = rows[rows.length - 1].slice(); let s = 0, c = 0; for (let i = 0; i < 7 - p; i++) { c++; if (a[i] > a[i + 1]) { [a[i], a[i + 1]] = [a[i + 1], a[i]]; s++; } } rows.push(a); sw.push(s); cmp.push(c); }
      rows.slice(0, S.P.k + 1).forEach((row, r) => row.forEach((v, i) => { const x = -2.8 + i * 0.8, z = 1.6 - r * 0.62, last = r === S.P.k; g.box([x - 0.22, -1.6, z - 0.2], [x + 0.22, -1.6 + v * 0.34, z + 0.2], last ? 'c' : 'a', { a: last ? 1 : 0.4 }); if (last) g.tx([x, -1.6 + v * 0.34 + 0.22, z], String(v), 'c', { size: 11 }); }));
      g.tx([-3.4, -1.6, 1.6], 'start', 'g', { size: 11, al: 'r' }); S.mem.r = { rows, sw, cmp };
    },
    simplex(g, S) {
      const { verts, edges, path, val } = lp3, k = 0.55, W = (p) => [p[0] * k - 1.4, p[2] * k - 1.6, -p[1] * k + 1.2], K = Math.min(S.P.k, path.length - 1);
      g.ar(W([0, 0, 0]), W([5.4, 0, 0]), 'g', {}); g.ar(W([0, 0, 0]), W([0, 7, 0]), 'g', {}); g.ar(W([0, 0, 0]), W([0, 0, 5]), 'g', {}); g.tx(W([5.8, 0, 0]), 'x', 'g', { it: 1 }); g.tx(W([0, 7.4, 0]), 'y', 'g', { it: 1 }); g.tx(W([0, 0, 5.4]), 'z', 'g', { it: 1 });
      edges.forEach(([a, b]) => g.l(W(verts[a].p), W(verts[b].p), 'a', { a: 0.75 })); verts.forEach((v) => g.pt(W(v.p), 'a', 3));
      for (let i = 1; i <= K; i++) g.ar(W(verts[path[i - 1]].p), W(verts[path[i]].p), 'c', { w: 2.2 });
      const cur = verts[path[K]]; g.pt(W(cur.p), 'c', 5.5); S.mem.r = { cur, val: val(cur), K, end: K === path.length - 1 };
    },
    transport(g, S) {
      const sup = [30, 25, 20], dem = [20, 35, 20], cost = [[4, 6, 8], [5, 3, 7], [6, 4, 2]], al = [[0, 0, 0], [0, 0, 0], [0, 0, 0]]; let i = 0, j = 0, k = 0; const s2 = sup.slice(), d2 = dem.slice();
      while (i < 3 && j < 3 && k < S.P.k) { const q = Math.min(s2[i], d2[j]); al[i][j] = q; s2[i] -= q; d2[j] -= q; k++; if (s2[i] === 0) i++; else j++; }
      let tot = 0; for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) { const x = -1.6 + b * 1.6, z = -1.2 + a * 1.2, h = al[a][b] * 0.08; tot += al[a][b] * cost[a][b]; if (h) g.box([x - 0.4, -1.6, z - 0.4], [x + 0.4, -1.6 + h, z + 0.4], 'a', { w: 1.3 }); else g.pl([[x - 0.4, -1.6, z - 0.4], [x + 0.4, -1.6, z - 0.4], [x + 0.4, -1.6, z + 0.4], [x - 0.4, -1.6, z + 0.4]], 'g', { close: 1, a: 0.4 }); g.tx([x, -1.6 + h + 0.25, z], h ? `${al[a][b]} @ ${cost[a][b]}` : `@${cost[a][b]}`, h ? 'c' : 'g', { size: 11 }); }
      ['P', 'Q', 'R'].forEach((n, a) => g.tx([-2.8, -1.6, -1.2 + a * 1.2], `${n} (${sup[a]})`, 'ink', { size: 11, al: 'r' })); ['X', 'Y', 'Z'].forEach((n, b) => g.tx([-1.6 + b * 1.6, -1.9, -2.1], `${n} (${dem[b]})`, 'ink', { size: 11 }));
      S.mem.r = { tot, k: S.P.k };
    },
    alloc(g, S) {
      const C = [[S.P.c, 4, 6, 8], [5, 7, 3, 9], [6, 3, 8, 4], [8, 6, 5, 7]], perms = []; const per = (a, l = []) => { if (!a.length) perms.push(l); a.forEach((x, i) => per(a.filter((_, j) => j !== i), l.concat(x))); }; per([0, 1, 2, 3]);
      let best = null; perms.forEach((p) => { const c = p.reduce((s, j, i) => s + C[i][j], 0); if (!best || c < best.c) best = { p, c }; });
      C.forEach((row, i) => row.forEach((v, j) => { const x = -1.8 + j * 1.2, z = -1.8 + i * 1.2, on = best.p[i] === j; g.box([x - 0.35, -1.6, z - 0.35], [x + 0.35, -1.6 + v * 0.22, z + 0.35], on ? 'c' : 'a', { a: on ? 1 : 0.4, w: on ? 1.6 : 1 }); g.tx([x, -1.6 + v * 0.22 + 0.22, z], String(v), on ? 'c' : 'g', { size: 11 }); }));
      ['A', 'B', 'C', 'D'].forEach((n, i) => g.tx([-2.8, -1.6, -1.8 + i * 1.2], n, 'ink', { bold: 1 })); ['1', '2', '3', '4'].forEach((n, j) => g.tx([-1.8 + j * 1.2, -1.9, -2.7], 'job ' + n, 'ink', { size: 11 }));
      S.mem.r = best;
    },
    game(g, S) {
      /* A plays row 1 with chance p; each of B's columns gives A an expected payoff that is a line in p */
      const M = [[2, -1, S.P.m], [-1, 3, 0]], fr = FX.frame({ x: [0, 1], y: [-2, 6], w: 6, h: 4.4 }), Mf = fr.M; g.grid(fr, 'xy'); g.axes(fr, { lab: { x: 'p', y: 'A’s payoff' }, tx: 0.25, ty: 2 });
      const lines = [0, 1, 2].map((c) => (p) => p * M[0][c] + (1 - p) * M[1][c]); lines.forEach((f, c) => g.cv((p) => Mf(p, f(p)), 0, 1, 2, ['a', 'b', 'd'][c], { w: 1.3 }));
      let best = [0, -Infinity]; for (let i = 0; i <= 1000; i++) { const p = i / 1000, v = Math.min(...lines.map((f) => f(p))); if (v > best[1]) best = [p, v]; }
      g.cv((p) => Mf(p, Math.min(...lines.map((f) => f(p)))), 0, 1, 200, 'c', { w: 2.4 }); g.pt(Mf(best[0], best[1]), 'e', 5); g.tx(add(Mf(best[0], best[1]), [0, 0.32, 0]), 'maximin', 'e', { size: 12 });
      S.mem.r = { best, M };
    },
    recur(g, S) {
      const P = S.P, us = [P.u0]; for (let n = 1; n <= 10; n++) us.push(P.a * us[n - 1] + P.b); const mx = Math.max(1, ...us.map(Math.abs)), k = 2.6 / mx;
      us.forEach((u, n) => { const x = -3.3 + n * 0.66; g.box([x - 0.2, Math.min(0, u * k) - 0.6, -0.2], [x + 0.2, Math.max(0, u * k) - 0.6, 0.2], 'a', {}); g.tx([x, -0.6 - 0.3 * Math.sign(u || 1) - (u < 0 ? 0 : 0), 0.4], String(n), 'g', { size: 10 }); });
      g.l([-3.6, -0.6, 0], [3.6, -0.6, 0], 'g', {}); if (Math.abs(1 - P.a) > 1e-9) { const L = P.b / (1 - P.a); if (Math.abs(L * k) < 4) { g.l([-3.6, L * k - 0.6, 0], [3.6, L * k - 0.6, 0], 'e', { d: 1 }); g.tx([3.8, L * k - 0.6, 0], 'L', 'e', { it: 1 }); } }
      S.mem.us = us;
    }
  };
  const NTR = {
    dijkstra(S) { const r = S.mem.r; if (!r) return ''; const fixed = r.order.slice(0, S.P.k + 1); return `Order of fixing: ${fixed.join(' → ')} · each vertex is raised to its shortest distance from ${S.P.src}: ${fixed.map((v) => `${v} ${r.d[v]}`).join(', ')}${S.P.k >= 6 ? ` · e.g. route to G: ${(() => { const p = []; let v = 'G'; while (v) { p.unshift(v); v = r.prev[v]; } return p.join(' → '); })()}` : ''}`; },
    mst(S) { const t = S.mem.take || []; return `Kruskal: take the shortest edge that makes no cycle · ${t.map((e) => e[0] + e[1] + ' ' + e[2]).join(', ') || 'nothing yet'}${(S.mem.rej || []).length ? ` · rejected (would make a cycle): ${S.mem.rej.map((e) => e[0] + e[1]).join(', ')}` : ''} · total ${t.reduce((s, e) => s + e[2], 0)}${t.length === 6 ? ': a minimum spanning tree' : ''}`; },
    route(S) { const r = S.mem.r; if (!r) return ''; return `Odd vertices (red): ${r.odd.join(', ')} · best pairing ${r.best ? r.best.p.map(([a, b]) => a + b).join(' + ') + ' = ' + r.best.c : '–'} · repeat those paths (dashed): route = ${r.total} + ${r.best ? r.best.c : 0} = ${r.total + (r.best ? r.best.c : 0)}`; },
    tsp(S) { const r = S.mem.r; if (!r) return ''; return `Nearest neighbour from ${S.P.src}: ${r.tour.join(' → ')} = ${r.ub} (an upper bound) · delete ${S.P.src}: minimum spanning tree of the rest + its two shortest edges = ${r.lb} (a lower bound) · the best tour lies between ${r.lb} and ${r.ub}`; },
    flow(S) { const r = S.mem.r; if (!r) return ''; return `Flow ${r.flow} from S to T (moving dots; thick line = flow, faint = capacity) · this cut (red) has capacity ${r.cap} · every cut is at least the flow; the smallest cut equals the largest flow`; },
    cpa(S) { const r = S.mem.r; if (!r) return ''; return `Project time ${r.T} · critical path ${r.crit.join(' → ')} (red): no float, any delay delays the project · dashed tails are float · make C longer and watch the critical path change`; },
    dp(S) { const r = S.mem.r; if (!r) return ''; return `Working back from T, each state keeps the best way to finish (heights) · best route ${['S'].concat(r.on.map((k) => k.split('-')[1])).join(' → ')}, total ${r.best.S[0]}`; },
    graph(S) { const r = S.mem.r; if (!r) return ''; const odd = r.deg.filter((d) => d % 2).length; return `${r.G0.name}: ${r.G0.v.length} vertices, ${r.G0.e.length} edges · degrees add to ${r.deg.reduce((a, b) => a + b, 0)} = 2 × edges · ${odd ? `${odd} odd vertices: not Eulerian` : 'every degree even: Eulerian'} · ${r.G0.planar ? 'planar' : 'not planar: it cannot be drawn flat without crossings'}`; },
    decision(S) { const r = S.mem.r, P = S.P; if (!r) return ''; return `EMV of the risky choice = ${N(P.p)} × £${P.a}k + ${N(1 - P.p)} × £0 = £${N(r.emv, 1)}k against £${P.c}k for sure · choose ${r.best === 'risk' ? 'the risk' : 'the safe option'} (on expected value alone)`; },
    sort(S) { const r = S.mem.r; if (!r) return ''; const k = S.P.k; return `After ${k} pass${k === 1 ? '' : 'es'}: ${r.rows[k].join(', ')} · ${k ? `this pass: ${r.cmp[k - 1]} comparisons, ${r.sw[k - 1]} swaps` : 'each pass carries the largest remaining value to the end'}${k && !r.sw[k - 1] ? ' · no swaps: sorted' : ''}`; },
    simplex(S) { const r = S.mem.r; if (!r) return ''; const p = r.cur.p; return `Maximise ${I('P')} = 3${I('x')} + 2${I('y')} + 4${I('z')} on the region (x + y + z ≤ 6, 2x + y ≤ 8, y + 2z ≤ 8) · after ${r.K} iteration${r.K === 1 ? '' : 's'}: (${p.map((v) => N(v, 2)).join(', ')}), ${I('P')} = ${N(r.val, 2)} · each step walks an edge to a better corner${r.end ? ' · no better neighbour: optimal' : ''}`; },
    transport(S) { const r = S.mem.r; if (!r) return ''; return `North-west corner: fill the top-left cell as much as you can, then move right or down · ${r.k} cells filled · cost so far ${r.tot}`; },
    alloc(S) { const r = S.mem.r; if (!r) return ''; return `Cheapest allocation: ${r.p.map((j, i) => 'ABCD'[i] + '→' + (j + 1)).join(', ')} · total ${r.c} (the Hungarian algorithm finds this without trying all 24)`; },
    game(S) { const r = S.mem.r; if (!r) return ''; return `A plays row 1 with probability ${N(r.best[0], 3)}: whatever B does, A expects at least ${N(r.best[1], 3)}, the value of the game (the highest point of the lowest lines)`; },
    recur(S) { const P = S.P, us = S.mem.us || []; if (Math.abs(1 - P.a) < 1e-9) return `${I('u')}<sub>n</sub> = ${N(P.u0)} + ${N(P.b)}${I('n')}: arithmetic`; const L = P.b / (1 - P.a); return `${I('u')}<sub>n+1</sub> = ${N(P.a)}${I('u')}<sub>n</sub> + ${N(P.b)} · fixed point L = ${N(L, 3)} · ${I('u')}<sub>n</sub> = (${N(P.u0)} − ${N(L, 3)})(${N(P.a)})<sup>n</sup> + ${N(L, 3)} · ${I('u')}<sub>10</sub> = ${N(us[10] || 0, 4)} · ${Math.abs(P.a) < 1 ? 'it settles at L' : 'it runs away'}`; }
  };

  /* ---------- centres of mass ---------- */
  FX.def('lamina', {
    p(sc) { return (sc.o || {}).m === 'topple' ? [['th', 'slope', 0, 60, 1, 20, '°'], ['w', 'width', 0.5, 3, 0.1, 1.4], ['h', 'height', 0.5, 4, 0.1, 2.6], ['mu', 'friction μ', 0, 1.5, 0.05, 0.9]] : [['u', 'let it hang', 0, 1, 0.01, 1], ['cut', 'size of the cut-out', 0, 2, 0.1, 1.2]]; },
    ch(sc) { return (sc.o || {}).m === 'topple' ? [] : [['sh', 'Lamina', [['L', 'L-shape'], ['hole', 'square with a hole'], ['T', 'T-shape']], 'L']]; },
    view: () => ({ yaw: 0.2, pitch: 0.18, r: 4.2 }),
    build(g, S) {
      const P = S.P;
      if (S.o.m === 'topple') {
        const th = (P.th * PI) / 180, base = [-3, -2, 0], L = 6.4, u = [Math.cos(th), Math.sin(th), 0], n = [-Math.sin(th), Math.cos(th), 0], sc = 0.7;
        g.pl([base, add(base, [L * Math.cos(th), 0, 0]), add(base, scl(u, L))], 'g', { close: 1, w: 1.3 });
        const c0 = add(base, scl(u, 3.2)), w = P.w * sc, h = P.h * sc, cor = [c0, add(c0, scl(u, w)), add(add(c0, scl(u, w)), scl(n, h)), add(c0, scl(n, h))]; [-0.4, 0.4].forEach((z) => g.pl(cor.map((p) => add(p, [0, 0, z])), 'a', { close: 1, w: 1.5 })); cor.forEach((p) => g.l(add(p, [0, 0, -0.4]), add(p, [0, 0, 0.4]), 'a', {}));
        const G = add(add(c0, scl(u, w / 2)), scl(n, h / 2)); g.pt(G, 'c', 4.5); g.l(G, [G[0], base[1] - 0.2, 0], 'c', { d: 1, w: 1.4 }); g.pt(c0, 'e', 4); g.tx(add(c0, [-0.2, -0.3, 0]), 'lower edge', 'e', { size: 11, al: 'r' });
        S.mem.r = { topples: Math.tan(th) > P.w / P.h, slides: Math.tan(th) > P.mu };
        return;
      }
      /* the lamina as rectangles (minus a hole); its centre of mass, and how it hangs from corner O */
      const shapes = { L: [[0, 0, 3, 1, 1], [0, 1, 1, 2 + P.cut, 1]], hole: [[0, 0, 3, 3, 1], [1.5 - P.cut / 2, 1.5 - P.cut / 2, P.cut, P.cut, -1]], T: [[-P.cut / 2, 2, 3 + P.cut, 1, 1], [1, 0, 1, 2, 1]] }[P.sh];
      const A = shapes.reduce((s, r) => s + r[4] * r[2] * r[3], 0), cx = shapes.reduce((s, r) => s + r[4] * r[2] * r[3] * (r[0] + r[2] / 2), 0) / A, cy = shapes.reduce((s, r) => s + r[4] * r[2] * r[3] * (r[1] + r[3] / 2), 0) / A;
      const O = { L: [0, 3 + P.cut], hole: [0, 3], T: [-P.cut / 2, 3] }[P.sh], phi = Math.atan2(cy - O[1], cx - O[0]), need = -PI / 2 - phi, th = need * ease(P.u), k = 0.8;
      const world = (x, y) => add(rot([(x - O[0]) * k, (y - O[1]) * k, 0], [0, 0, 1], th), [-0.4, 2.2, 0]), ang = need;
      shapes.forEach(([x, y, w, h, s]) => { const q = [world(x, y), world(x + w, y), world(x + w, y + h), world(x, y + h)]; g.pl(q, s > 0 ? 'a' : 'e', { close: 1, w: 1.5 }); if (s > 0) g.face(q, 'a', 0.12); });
      const Gp = world(cx, cy); g.pt(world(O[0], O[1]), 'ink', 5); g.tx(add(world(O[0], O[1]), [-0.3, 0.1, 0]), 'O', 'ink', { bold: 1, al: 'r' }); g.pt(Gp, 'c', 5); g.tx(add(Gp, [0.3, 0, 0]), 'G', 'c', { bold: 1, al: 'l' });
      g.l(world(O[0], O[1]), add(world(O[0], O[1]), [0, -4.2, 0]), 'g', { d: 1 });
      S.mem.r = { cx, cy, ang, O };
    },
    read(S) {
      const P = S.P, r = S.mem.r; if (!r) return '';
      if (S.o.m === 'topple') return `It topples when the vertical through G passes the lower edge: tan θ > width ÷ height = ${N(P.w / P.h, 3)} (θ > ${N((Math.atan(P.w / P.h) * 180) / PI, 1)}°) · it slides when tan θ > μ = ${N(P.mu)} (θ > ${N((Math.atan(P.mu) * 180) / PI, 1)}°) · at ${P.th}°: ${r.topples && r.slides ? 'both: whichever angle comes first decides' : r.topples ? 'it topples' : r.slides ? 'it slides' : 'it stays put'}`;
      return `Centre of mass G = (${N(r.cx, 3)}, ${N(r.cy, 3)}) from the bottom-left corner: Σ(area × centre) ÷ total area · hung from O it turns until G is straight below O: OG makes ${N(Math.abs((r.ang * 180) / PI), 1)}° with the vertical`;
    }
  });
})();
