// Algorithms and data structures, topic 4 — Flows, chance and hard problems. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: water blue, what is being looked at gold, settled or right lime, full, blocked or given up rose.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => step == null ? it : Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .7)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', BOX = 'rgba(10,25,20,.7)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const disc = (g, q, x, y, s, c, r, full, px) => { r = r || 28; q.K.dot(g, x, y, r, full ? q.K.col(c) : DISC); g.save(); g.strokeStyle = q.K.col(c); g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); q.say(s, x, y + 1, full ? INK : q.C.ink, px || r * .86); };
  const box = (g, q, x, y, w, h, s, c, full, px) => { g.save(); g.fillStyle = full ? q.K.col(c) : BOX; g.fillRect(x, y, w, h); g.strokeStyle = q.K.col(c); g.lineWidth = 2.4; g.strokeRect(x, y, w, h); g.restore(); if (s != null) q.say(s, x + w / 2, y + h / 2 + 1, full ? INK : q.C.ink, px || h * .46); };
  // a pipe as wide as its limit, with as much water in it as it carries; hot: a coloured edge
  const pipe = (g, q, P, Z, cap, flow, o = {}) => {
    const L = Math.hypot(Z[0] - P[0], Z[1] - P[1]), u = (Z[0] - P[0]) / L, v = (Z[1] - P[1]) / L, w = o.w || 6, a = [P[0] + u * 20, P[1] + v * 20], b = [Z[0] - u * 20, Z[1] - v * 20];
    if (o.hot) q.K.line(g, a[0], a[1], b[0], b[1], q.K.col(o.hot), w * cap + 14); q.K.line(g, a[0], a[1], b[0], b[1], '#2b5548', w * cap + 7); q.K.line(g, a[0], a[1], b[0], b[1], '#0d221b', w * cap + 2);
    if (flow > .05) { q.K.line(g, a[0], a[1], b[0], b[1], o.col || '#4d93d6', w * flow); g.save(); g.strokeStyle = 'rgba(240,248,255,.85)'; g.lineWidth = Math.min(5, w * flow * .6); g.lineCap = 'round'; g.setLineDash([1, 26]); g.lineDashOffset = -q.t * 60 * (o.back ? -1 : 1); g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); g.restore(); }
    const h = o.h || .52, x = mix(P[0], Z[0], h), y = mix(P[1], Z[1], h); q.K.head(g, x - u * 9, y - v * 9, x + u * 10, y + v * 10, o.hot ? q.K.col(o.hot) : 'rgba(240,244,232,.75)', 19);
  };
  const face = (g, x, y, c, mood) => { g.save(); g.translate(x, y); g.fillStyle = c; g.beginPath(); g.moveTo(-20, 25); g.quadraticCurveTo(-20, 3, 0, 3); g.quadraticCurveTo(20, 3, 20, 25); g.closePath(); g.fill(); g.fillStyle = '#e6bd98'; g.beginPath(); g.arc(0, -8, 14, 0, 7); g.fill(); g.fillStyle = '#3a2a20'; g.beginPath(); g.arc(0, -10, 14.5, Math.PI * 1.03, Math.PI * 1.97); g.quadraticCurveTo(0, -17, -14, -10); g.fill(); g.fillStyle = '#1b2420'; g.beginPath(); g.arc(-5, -7, 1.7, 0, 7); g.arc(5, -7, 1.7, 0, 7); g.fill(); g.strokeStyle = '#1b2420'; g.lineWidth = 1.6; g.lineCap = 'round'; g.beginPath(); if (mood > 0) g.arc(0, -4, 5, .5, Math.PI - .5); else if (mood < 0) g.arc(0, 3, 5, Math.PI + .5, -.5); else { g.moveTo(-4, -1); g.lineTo(4, -1); } g.stroke(); g.restore(); };
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;

  /* ---------- six students, six clubs ---------- */
  const WHO = ['Ana', 'Ben', 'Cal', 'Dot', 'Eli', 'Fay'], CLUB = ['chess', 'art', 'film', 'band', 'code', 'drama'], LIKE = [[0, 1], [1, 2], [2, 5], [3, 1], [4, 3], [0]], CHAIN = [[0, 0, 1], [1, 1, 2], [2, 2, 5]];
  const WY = i => 138 + 69 * i;

  /* ---------- the small networks ---------- */
  const N4 = { S: [120, 315], A: [430, 170], B: [430, 460], T: [740, 315] }, E4 = [['S', 'A', 4, 4], ['S', 'B', 3, 3], ['A', 'B', 2, 1], ['A', 'T', 3, 3], ['B', 'T', 5, 4]];
  const OFF = { SA: [-26, -30], SB: [-26, 32], AB: [40, 0], AT: [26, -30], BT: [26, 32] };
  const num4 = (g, q, k, s, c, px) => { const [a, b] = [N4[k[0]], N4[k[1]]]; q.say(s, (a[0] + b[0]) / 2 + OFF[k][0], (a[1] + b[1]) / 2 + OFF[k][1], c, px || 26); };
  const N6 = { S: [100, 315], A: [300, 175], B: [300, 455], C: [610, 175], D: [610, 455], T: [810, 315] }, E6 = [['S', 'A', 4, 4, -24, -24], ['S', 'B', 3, 1, -24, 26], ['A', 'C', 2, 2, -70, -32], ['A', 'D', 3, 2, -36, 26], ['B', 'D', 3, 1, 0, 32], ['C', 'T', 4, 2, 28, -24], ['D', 'T', 3, 3, 28, 28]];
  // the slices of the small network: the parts on the side of S, the line, and what crosses
  const CUT = [[['S', 'A', 'B'], [545, 112], [545, 522], ['AT', 'BT'], '3 + 5 = 8', 3], [['S', 'A'], [622, 112], [242, 522], ['SB', 'AB', 'AT'], '3 + 2 + 3 = 8', 4], [['S', 'B'], [242, 112], [622, 522], ['SA', 'BT'], '4 + 5 = 9', 5], [['S'], [285, 112], [285, 522], ['SA', 'SB'], '4 + 3 = 7', 7]];

  /* ---------- quicksort, level by level: what is bright still has to be compared ---------- */
  const QN = 24, levels = (arr, pick) => { let segs = [arr.slice()], row = arr.map(v => [v, 1]), rows = [row], cmp = 0; while (segs.some(s => s.length)) { const nx = [], out = []; segs.forEach(s => { if (!s.length) { return; } if (s.done) { out.push([s[0], 0]); return nx.push(s); } const p = s[pick(s.length)], lo = s.filter(v => v < p), hi = s.filter(v => v > p), m = [p]; m.done = 1; cmp += s.length - 1; lo.length && nx.push(lo); nx.push(m); hi.length && nx.push(hi); lo.forEach(v => out.push([v, 1])); out.push([p, 0]); hi.forEach(v => out.push([v, 1])); }); rows.push(out); if (nx.every(s => s.done)) break; segs = nx; } return { rows, cmp }; };
  const SORTED = Array.from({ length: QN }, (_, i) => i), r1 = rng(5), MIXED = SORTED.map(v => [r1(), v]).sort((a, b) => a[0] - b[0]).map(a => a[1]), r2 = rng(3141);
  const QA = levels(MIXED, () => 0), QB = levels(SORTED, () => 0), QC = levels(SORTED, n => Math.floor(r2() * n));
  const field = (g, q, Q, x, k, al) => Q.rows.forEach((r, i) => fade(g, cl(k - i) * al, () => r.forEach(([v, live], j) => { g.fillStyle = `hsla(${46 + 150 * v / QN},62%,66%,${live ? 1 : .16})`; g.fillRect(x + 16.4 * j, 164 + 13.2 * i, 15, 11.6); })));

  /* ---------- a row of bits ---------- */
  const BAD = [['free-gold', [3, 9, 17], 190, 3], ['fake-bank', [5, 9, 20], 480, 4], ['win-a-car', [1, 14, 17], 770, 4.5]], ASK = [['school', [5, 11, 20], 250, 5, 6], ['my-cat', [1, 9, 20], 620, 7, 7.5]], BX = i => 48 + 36 * i;

  /* ---------- names as coin tosses ---------- */
  const fnv = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0; h ^= h >>> 15; h = Math.imul(h, 2246822519) >>> 0; h ^= h >>> 13; return h >>> 0; }, LOG = ['ana', 'ben', 'cal', 'dot', 'ana', 'eli', 'fay', 'gus', 'hal'], BITS = LOG.map(n => fnv(n + '251').toString(2).padStart(32, '0').slice(0, 14)), LEAD = BITS.map(b => b.indexOf('1'));

  /* ---------- fifty cities: the cheapest tree, the walk round it, the tour ---------- */
  const r3 = rng(34), P50 = []; while (P50.length < 50) { const p = [60 + r3() * 500, 125 + r3() * 385]; if (P50.every(z => Math.hypot(z[0] - p[0], z[1] - p[1]) > 34)) P50.push(p); }
  const D = (a, b) => Math.hypot(P50[a][0] - P50[b][0], P50[a][1] - P50[b][1]), TREE = [], KIDS = P50.map(() => []);
  (() => { const inn = new Set([0]); while (inn.size < 50) { let m = [Infinity]; inn.forEach(a => P50.forEach((_, b) => { if (!inn.has(b) && D(a, b) < m[0]) m = [D(a, b), a, b]; })); inn.add(m[2]); TREE.push([m[1], m[2]]); KIDS[m[1]].push(m[2]); } })();
  const ang = (a, b) => Math.atan2(P50[b][1] - P50[a][1], P50[b][0] - P50[a][0]), WALK = [], TOUR = [];
  (function go(v, from) { WALK.push(v); TOUR.push(v); const a0 = from == null ? 0 : ang(v, from); KIDS[v].sort((a, b) => ((ang(v, a) - a0 + 12.5664) % 6.28319) - ((ang(v, b) - a0 + 12.5664) % 6.28319)).forEach(c => { go(c, v); WALK.push(v); }); })(0, null); TOUR.push(0);
  const TL = TREE.reduce((s, [a, b]) => s + D(a, b), 0), RL = TOUR.slice(1).reduce((s, b, i) => s + D(TOUR[i], b), 0), RATIO = (RL / TL).toFixed(2);

  /* ---------- pictures beside questions ---------- */
  const node = (x, y, s, c, step, r) => [S({ t: 'circle', x, y, r: r || 23, fill: DISC, col: c || 'gold', w: 2.4 }, step), S(T(x, y, s, null, 'ink', 20, 'c'), step)];
  const arr = (P, Z, col, w, step, dash, r) => { const L = Math.hypot(Z[0] - P[0], Z[1] - P[1]), u = (Z[0] - P[0]) / L, v = (Z[1] - P[1]) / L; r = r || 26; return S({ t: 'arrow', x1: P[0] + u * r, y1: P[1] + v * r, x2: Z[0] - u * r, y2: Z[1] - v * r, col, w, dash }, step); };
  const C6 = { S: [590, 300], A: [690, 185], B: [690, 415], C: [815, 185], D: [815, 415], T: [915, 300] }, sh = (P, d, e) => [P[0] + d, P[1] + e];
  const X5 = { S: [610, 405], A: [755, 318], B: [755, 490], T: [900, 405] };
  const X4 = { S: [600, 300], A: [750, 185], B: [750, 415], T: [900, 300] };

  BVL.add('ds-t4', {
    title: 'Flows, chance and hard problems',
    intro: 'One algorithm finds everybody a club, moves water, and decides who can still win the league. Then a coin makes programs faster, a row of bits remembers ten million addresses, and a problem nobody can solve gets a good answer with a promise.',
    chapters: [
      { t: 'No room for Fay', sub: 'Or is there?', s: [
        fx('Six students, six clubs',
          "Six students, six clubs, one place in each. They come in one at a time, and take the first free club they like. Ana gets chess. Ben gets art, Cal film, Dot band, and Eli code. Then Fay walks in. She only wants chess, and it's gone. Drama is free, but she doesn't want drama. So do you tell her no? Wait. Ana also likes art. Ben also likes film. And Cal also likes drama. Move all three along, and chess is free. Everybody's happy, and nobody started again.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, sh_ = i => ease((at(12) - .35 * (2 - i)) / .7), when = [2, 3, 3.3, 3.6, 3.85], X1 = 232, X2 = 560;
            LIKE.forEach((L, i) => L.forEach((c, j) => { const second = at(9 + i) > 0 && i < 3 && j === 1; fade(g, i === 5 ? on(5) : on(1 + .1 * i), () => K.line(g, X1, WY(i), X2, WY(c), second ? C.gold : 'rgba(159,179,164,.42)', second ? 3.6 : 2, [7, 8])); }));
            WHO.forEach((n, i) => { const m = CHAIN.find(c => c[0] === i), k = i < 5 ? on(when[i], .6) : on(12.7, .7); if (k > 0) { const y = WY(m ? mix(m[1], m[2], sh_(i)) : i === 5 ? 0 : LIKE[i][0]); K.line(g, X1, WY(i), mix(X1, X2, k), mix(WY(i), y, k), m && sh_(i) > 0 || i === 5 ? C.lime : C.blue, 7); } });
            WHO.forEach((n, i) => fade(g, i < 5 ? on(.1 * i) : on(4), () => { face(g, 198, WY(i) + 2, i === 5 ? C.rose : C.blue, i === 5 ? (at(12.9) > 0 ? 1 : at(5) > 0 ? -1 : 0) : at(when[i]) > 0 ? 1 : 0); q.say(n, 160, WY(i) + 2, C.ink, 23, 'right'); }));
            CLUB.forEach((n, i) => fade(g, on(.3 + .1 * i), () => { const tk = i < 5 && at(when[i]) > 0 || at(12.6) > 0; box(g, q, X2, WY(i) - 24, 130, 48, n, at(5) > 0 && at(6) < 0 && i === 0 ? 'rose' : at(6) > 0 && at(8) < 0 && i === 5 ? 'gold' : tk ? 'blue' : 'dim', false, 22); }));
            const nn = at(13) > 0 ? 6 : when.filter(w => at(w) > .4).length; q.say(String(nn), 830, 270, nn === 6 ? C.lime : C.gold, 84); q.say('of 6 happy', 830, 335, C.dim, 21);
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find the greatest flow, and prove that it is the greatest', 'Turn clubs and football leagues into pipes', 'Say who is in the way when it cannot work', 'Use a coin to make a program faster or smaller', 'Promise "at most twice the best" without knowing the best'],
          n: "That chain of small moves is one algorithm, and it does far more than clubs. After that we'll let a coin decide. And we'll end with a problem nobody can solve quickly, solved well enough to use." },
      ] },

      { t: 'Water in pipes', sub: 'And how to take back a bad choice', s: [
        fx('How much gets through?',
          "Now think of water. It comes in at S, and has to get out at T. Each pipe takes three litres a second, and no water stays at a corner. Take a way with room in it, S, A, B, T, and send three. Now look. S to A is full, and so is B to T. Stuck, at three. But it was a bad choice, so take it back. Send three along the bottom, and push the middle three back up to A. From there they go straight out. Six. No water ran backwards. You only changed your mind.",
          [T(862, 250, 'through', 1, 'dim', 20, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, a = ease(at(3.4) / 1.2), b = ease(at(8.2) / 1.4), f = { SA: 3 * a, AB: 3 * a * (1 - b), BT: 3 * a, SB: 3 * b, AT: 3 * b }, blocked = at(5) > 0 && at(7) < 0;
            fade(g, on(.5), () => { E4.forEach(([x, y]) => { const k = x + y; pipe(g, q, N4[x], N4[y], 3, f[k], { w: 9, hot: blocked && (k === 'SA' || k === 'BT') ? 'rose' : at(3) > 0 && at(4) < 0 && 'SAABBT'.includes(k) && k !== 'SB' ? 'gold' : at(8) > 0 && at(9.6) < 0 && (k === 'SB' || k === 'AB' || k === 'AT') ? 'gold' : null }); fade(g, on(2), () => num4(g, q, k, '3', C.ink)); });
              if (at(8) > 0 && at(10) < 0) fade(g, on(8), () => { K.arrow(g, 385, 372, 385, 258, C.gold, 5, on(8.4, .9), 20); q.say('back', 348, 315, C.gold, 23); });
              Object.entries(N4).forEach(([k, [x, y]]) => disc(g, q, x, y, k, k === 'S' || k === 'T' ? 'gold' : 'blue', 32)); });
            fade(g, on(1), () => { K.arrow(g, 30, 315, 84, 315, C.blue, 5, on(1), 18); K.arrow(g, 776, 315, 830, 315, C.blue, 5, on(1.4), 18); const v = 3 * a + 3 * b; q.say(String(Math.round(v)), 862, 316, v > 5.5 ? C.lime : C.gold, 74); q.say('litres a second', 862, 372, C.dim, 18); });
          }),
        { k: 'q', q: 'You have found a way $S$, $B$, $A$, $T$. It goes **backwards** along the arrow from $A$ to $B$, which has limit $8$ and carries $2$. How much can you send?', qn: 'You have found a way from S to B, back to A, and out to T. The first arrow has room for seven more, the last one for five. The middle one is used backwards. It has limit eight, and carries two. How much can you send?',
          fig: [arr(X4.S, X4.B, 'gold', 5), arr(X4.A, X4.T, 'gold', 5), arr(X4.A, X4.B, 'blue', 5), { t: 'arrow', x1: 722, y1: 372, x2: 722, y2: 228, col: 'gold', dash: [8, 7], w: 4 }, ...node(...X4.S, '$S$'), ...node(...X4.A, '$A$'), ...node(...X4.B, '$B$'), ...node(...X4.T, '$T$'), T(655, 388, '$7$ left', null, 'ink', 20, 'r'), T(850, 222, '$5$ left', null, 'ink', 20, 'l'), T(768, 300, '$2$ of $8$', null, 'blue', 21, 'l')],
          o: ['$2$', '$5$', '$6$', '$8$'], c: 0, a: '$\\min\\{7, 2, 5\\} = 2$',
          w: ['Going backwards, you can take back only what is there: $2$', '$6$ is the room left forwards, $8 - 2$', '$5$ forgets the middle step, and $8$ is the limit of an empty pipe'],
          an: "Two. Backwards means taking water back, and there are only two to take. Six is the room going forwards, which is no help here. And five forgets the middle altogether." },
      ] },

      { t: 'The narrow place', sub: 'A proof you can check in ten seconds', s: [
        fx('Every slice is a limit',
          "Say I tell you that seven is the most that gets through here. How could you check? Slice the network in two, with S on one side and T on the other. All the water has to cross, so add up the pipes that cross it. Eight. Slice here instead, eight again. Or here, nine. The middle pipe points back, so it doesn't count. And here, only seven. So no flow beats seven. And I can show you a flow of seven. Done. You never have to trust me.",
          [T(862, 500, 'limit of this slice', 3, 'dim', 18, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; let c = -1; [3, 5, 6, 8].forEach((k, i) => { if (at(k) > 0) c = i; }); const starts = [3, 5, 6, 8], water = ease(at(10) / 1.2), cut = c >= 0 ? CUT[c] : null;
            E4.forEach(([x, y, cap, f]) => { const k = x + y, hot = cut && cut[3].includes(k); pipe(g, q, N4[x], N4[y], cap, f * water, { w: 7, hot: hot && at(starts[c]) > .5 ? 'gold' : null, h: k === 'AB' ? .5 : .5 }); num4(g, q, k, String(cap), hot ? C.gold : C.ink, hot ? 32 : 26); });
            if (at(2) > 0) { const from = CUT[Math.max(0, c - 1)], to = cut || CUT[0], m = c > 0 ? ease(at(starts[c]) / .8) : 1, P = i => [mix(from[1 + i][0], to[1 + i][0], m), mix(from[1 + i][1], to[1 + i][1], m)], a = P(0), b = P(1), k = on(2, 1.1); K.line(g, a[0], a[1], mix(a[0], b[0], k), mix(a[1], b[1], k), C.rose, 5, [13, 11]); }
            Object.entries(N4).forEach(([k, [x, y]]) => { const s = at(2) > 0 && (cut || CUT[0])[0].includes(k); disc(g, q, x, y, k, s ? 'lime' : 'blue', 32, s); });
            if (c === 2 && at(7) > 0) fade(g, on(7), () => q.say('points back: 0', 322, 318, C.rose, 20));
            if (c >= 0) fade(g, ease((at(starts[c]) - .3) / .5), () => { q.say(cut[4].split('=')[0], 862, 404, C.ink, 26); q.say(cut[4].split('= ')[1], 862, 456, c === 3 ? C.lime : C.gold, 52); });
            fade(g, on(10), () => { q.say('flow', 862, 128, C.dim, 20); q.say('7', 862, 176, C.lime, 56); });
          }),
        { k: 'calc', h: 'More than it looks', q: 'Find the greatest flow from $S$ to $T$. The numbers are the limits.', qn: 'Here is a bigger network, with the limit of every pipe. Find the greatest flow from S to T.',
          fig: [...E6.map(([a, b]) => arr(C6[a], C6[b], 'dim', 2.6)), ...[['S', 'A', 4, -18, -14], ['S', 'B', 3, -18, 16], ['A', 'C', 2, 0, -20], ['A', 'D', 3, 20, -14], ['B', 'D', 3, 0, 22], ['C', 'T', 4, 20, -12], ['D', 'T', 3, 20, 16]].map(([a, b, n, dx, dy]) => T((C6[a][0] + C6[b][0]) / 2 + dx, (C6[a][1] + C6[b][1]) / 2 + dy, `$${n}$`, null, 'ink', 21, 'c')),
            ...[['S', 'A'], ['A', 'D'], ['D', 'T']].map(([a, b]) => arr(C6[a], C6[b], 'blue', 7, 0)), ...[['S', 'A'], ['A', 'C'], ['C', 'T']].map(([a, b]) => arr(sh(C6[a], 2, 8), sh(C6[b], 2, 8), 'lime', 4, 1)), ...[['S', 'B'], ['B', 'D']].map(([a, b]) => arr(C6[a], C6[b], 'gold', 5, 2)), arr(sh(C6.D, -12, 5), sh(C6.A, -12, 5), 'gold', 4, 2, [8, 7]), ...[['A', 'C'], ['C', 'T']].map(([a, b]) => arr(sh(C6[a], -2, -6), sh(C6[b], -2, -6), 'gold', 4, 2)),
            ...Object.entries(C6).flatMap(([k, [x, y]]) => node(x, y, `$${k}$`)), S(T(590, 490, '$3$', null, 'blue', 28, 'c'), 0), S(T(660, 490, '$+\\,1$', null, 'lime', 28, 'c'), 1), S(T(740, 490, '$+\\,1$', null, 'gold', 28, 'c'), 2), S(T(830, 490, '$= 5$', null, 'ink', 30, 'c'), 3)],
          steps: [
            { s: '$S\\,A\\,D\\,T$: room $4, 3, 3$. Send $3$', why: 'the narrowest decides', n: 'Take S, A, D, T. The narrowest pipe on the way takes three, so send three.' },
            { s: '$S\\,A\\,C\\,T$: room $1, 2, 4$. Send $1$', why: '$S \\to A$ had only $1$ left', n: 'S to A has one left. Send it along the top. Now S to A is full.' },
            { s: '$S\\,B\\,D$, back to $A$, then $C\\,T$: room $3, 3, 3, 1, 3$. Send $1$', why: 'take one back from $A \\to D$', n: "Go along the bottom, and at D you're stuck, because D to T is full. So push one back up to A. A still has room for one towards C. It gets out along the top." },
            { s: 'No way left: $3 + 1 + 1 = 5$', why: 'yet $7$ could leave $S$, and $7$ could reach $T$', n: "Now nothing more goes. Five. Strange, because seven could leave S, and seven could arrive at T. So where's the narrow place?" } ] },
        fx('Stuck? Then look how far you got',
          "Start at S, and colour every place that still has a way to it. S to B has room. So has B to D. From D, go back up to A. And there it ends. Now look at the edge of the coloured part. Every pipe out of it is full, or you'd have got further. Any pipe into it would be empty, or you could push that back. So the flow is exactly as big as this slice. Two plus three, five. This always works. The greatest flow is the smallest cut.",
          [T(400, 522, 'greatest flow $=$ smallest cut', 11, 'gold', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, hit = { S: 0, B: 1, D: 2, A: 3 }, edge = at(5) > 0;
            E6.forEach(([a, b, cap, f, dx, dy]) => { const k = a + b, hot = edge && (k === 'AC' || k === 'DT') ? (at(6) > 0 ? 'rose' : 'gold') : k === 'SB' && at(1) > 0 && at(5) < 0 || k === 'BD' && at(2) > 0 && at(5) < 0 || k === 'AD' && at(3) > 0 && at(5) < 0 ? 'lime' : null; pipe(g, q, N6[a], N6[b], cap, f, { w: 6, hot, h: k === 'AD' ? .6 : .5 }); q.say(f + ' of ' + cap, (N6[a][0] + N6[b][0]) / 2 + dx, (N6[a][1] + N6[b][1]) / 2 + dy, hot ? K.col(hot) : C.ink, 20, k[0] === 'S' ? 'right' : k[1] === 'T' ? 'left' : k === 'AD' ? 'right' : 'center'); });
            if (at(3) > 0 && at(5) < 0) { const k = on(3, 1); K.arrow(g, 548, 448, mix(548, 332, k), mix(448, 226, k), C.lime, 5, 1, 18); }
            fade(g, on(5), () => { K.poly(g, [[470, 106], [470, 210], [530, 275], [670, 320], [706, 390], [706, 522]], on(5, 1.2), C.rose, 5, [13, 11]); });
            Object.entries(N6).forEach(([k, [x, y]]) => { const s = hit[k] != null && at(hit[k] + (k === 'S' ? 0 : .4)) > 0; disc(g, q, x, y, k, s ? 'lime' : 'blue', 31, s); });
            fade(g, on(9), () => q.say('2 + 3 = 5', 862, 452, C.lime, 34)); fade(g, on(4) * (1 - on(5)), () => q.say('full', 470, 128, C.rose, 22));
          }),
        { k: 'tip', warn: true, h: 'Which arrows count?', wrong: 'The size of a cut is the sum of all arrows that it crosses.',
          p: 'Only arrows from the side of $S$ **to** the side of $T$. An arrow pointing back counts $0$. In an answer: name the two parts, add up the arrows, and say that it equals your flow.',
          n: "The usual mistake is to add up every arrow the cut touches. Only the ones from S's side to T's side count. And in an exam, finish with the cut. Name the two parts, add up, and show that it equals your flow.", strikeAt: 1 },
        { k: 'tip', more: true, h: 'A secret map, and your phone',
          p: 'In 1955 a secret report for the US Air Force looked at the railways of the Soviet Union and Eastern Europe: $44$ places, $105$ lines. How much can be moved, and where is the narrow place? The answer was a cut. It came out in 1999.',
          n: "This began with trains. In nineteen fifty five, a secret American report drew the Soviet railways as a network, and looked for its narrow place. Today, the same idea cuts you out of a photo. Every pixel is a place, pixels that look alike are joined by thick pipes, and the smallest cut runs round your hair." },
      ] },

      { t: 'Who is in the way?', sub: 'Clubs and football, as water', s: [
        fx('Students as water',
          "Back to the clubs, as pipes. From S, one to each student, with room for one. From each student to the clubs they like. From each club to T, one for each place. All the limits are whole numbers, so the best flow can be too, and nobody gets cut in half. Three through, three happy students. Now Ben changes his mind, and wants only chess. Two through. Is there a cleverer way? No. Ben and Cal both want one club, with one place. That's Hall's theorem. If it can't work, there's always a group like that to point at.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, Y = [170, 315, 460], SS = [90, 315], TT = [862, 315], X1 = 330, X2 = 610, gone = ease(at(7) / .8), f = ease(at(5.2) / 1), blame = at(10) > 0;
            const st = [[0, 1], [1, 2], [2, 0]];   // Ana art, Ben film, Cal chess
            [0, 1, 2].forEach(i => { pipe(g, q, SS, [X1 - 20, Y[i]], 1, f * (i === 1 ? 1 - gone : 1), { w: 9, hot: blame && i > 0 ? 'rose' : null }); });
            [[0, 0], [0, 1], [1, 0], [1, 2], [2, 0]].forEach(([i, j]) => { const a = i === 1 && j === 2 ? 1 - .9 * gone : 1; fade(g, on(2 + .1 * i) * a, () => pipe(g, q, [X1 + 20, Y[i]], [X2 - 11, Y[j]], 1, st.some(s => s[0] === i && s[1] === j) ? f * (i === 1 ? 1 - gone : 1) : 0, { w: 9, h: .36, hot: blame && i > 0 && j === 0 ? 'rose' : null })); });
            [0, 1, 2].forEach(j => fade(g, on(3), () => pipe(g, q, [X2 + 60, Y[j]], TT, 1, f * (j === 2 ? 1 - gone : 1), { w: 9 })));
            fade(g, on(1), () => { [0, 1, 2].forEach(i => { q.say('1', mix(SS[0], X1, .5) - 4, mix(SS[1], Y[i], .5) + (i === 2 ? 34 : -28), C.dim, 20); }); });
            disc(g, q, ...SS, 'S', 'gold', 32); fade(g, on(3), () => disc(g, q, ...TT, 'T', 'gold', 32));
            [0, 1, 2].forEach(i => fade(g, on(1 + .15 * i), () => { K.dot(g, X1, Y[i], 36, DISC); g.save(); g.strokeStyle = blame && i > 0 ? C.rose : C.blue; g.lineWidth = 2.6; g.beginPath(); g.arc(X1, Y[i], 36, 0, 7); g.stroke(); g.restore(); face(g, X1, Y[i] + 2, blame && i > 0 ? C.rose : C.blue, at(7.5) > 0 && i === 1 ? -1 : f > .5 ? 1 : 0); q.say(WHO[i], X1, Y[i] + (i === 0 ? -52 : 54), C.ink, 20); }));
            [0, 1, 2].forEach(j => fade(g, on(2 + .15 * j), () => box(g, q, X2 - 28, Y[j] - 25, 106, 50, CLUB[j], blame && j === 0 ? 'rose' : 'blue', false, 22)));
            if (at(5) > 0) fade(g, on(5), () => { const n = at(7.3) > 0 ? 2 : 3; q.say(n + ' through', 862, 150, n === 3 ? C.lime : C.rose, 27); });
            fade(g, on(10.5), () => q.say('2 people, 1 place', 560, 520, C.rose, 25));
          }),
        { k: 'q', q: 'Twenty students each choose exactly $3$ of $20$ projects. Each project is chosen by exactly $3$ students, and has one place. Can everybody get a project they chose?', qn: 'Twenty students each choose exactly three out of twenty projects. Each project is chosen by exactly three students, and has one place. Can everybody get a project they chose?',
          o: ['Never', 'Only with luck', 'Always', 'Only if nobody chooses the same three'], c: 2, a: 'Always',
          w: ['Any group of $k$ students makes $3k$ choices', 'One project can take up only $3$ of them, so the group knows at least $3k \\div 3 = k$ projects', 'So no group is in the way, and Hall says it works', 'Three students may choose the same three projects: then they simply share them out'],
          an: "Always. Take any group of k students. They make three k choices, and one project can use up only three of them. So they know at least k projects between them, and no group is in the way." },
        { k: 'calc', h: 'Are we out of the league?', q: 'We can finish on $80$ points at most. Our rivals: $A$ has $78$, $B$ has $78$, $C$ has $74$. A win gives $1$ point, and there are no draws. Left to play: $A$ against $B$ five times, $A$ against $C$ once, $B$ against $C$ once. Can all three stay at $80$ or below?', qn: 'We can finish on eighty points at most. Team A has seventy eight, B has seventy eight, and C has seventy four. A win is one point, and there are no draws. A still plays B five times, and C plays each of them once. Can all three stay at eighty or below?',
          fig: [T(640, 130, 'games left', null, 'dim', 18, 'c'), T(860, 130, 'room', null, 'dim', 18, 'c'), ...[[180, 'A–B', 5], [310, 'A–C', 1], [440, 'B–C', 1]].flatMap(([y, s, n]) => [{ t: 'rect', x: 582, y: y - 25, w: 116, h: 50, col: 'blue' }, T(622, y, s, null, 'ink', 21, 'c'), S(T(678, y, `$${n}$`, null, 'gold', 24, 'c'), 1)]), ...[[180, 'A', 2], [310, 'B', 2], [440, 'C', 6]].flatMap(([y, s, n]) => [{ t: 'circle', x: 835, y, r: 25, col: 'gold', fill: DISC }, T(835, y, `$${s}$`, null, 'ink', 21, 'c'), S(T(890, y, `$${n}$`, null, 'lime', 26, 'c'), 0)]),
            ...[[180, 180], [180, 310], [310, 180], [310, 440], [440, 310], [440, 440]].map(([a, b]) => { const L = Math.hypot(135, b - a), u = 135 / L * 27, v = (b - a) / L * 27; return { t: 'arrow', x1: 700, y1: a, x2: 835 - u, y2: b - v, col: 'dim', w: 2.4 }; }), S({ t: 'arrow', x1: 700, y1: 180, x2: 806, y2: 180, col: 'rose', w: 6 }, 2), S({ t: 'arrow', x1: 700, y1: 180, x2: 815.6, y2: 291.3, col: 'rose', w: 6 }, 2), S({ t: 'hl', x: 800, y: 145, w: 112, h: 200, col: 'rose' }, 3), S(T(750, 500, '$5$ games, room for $4$', null, 'rose', 24, 'c'), 3)],
          steps: [
            { s: 'Room: $A\\;2$, $\\;B\\;2$, $\\;C\\;6$. Together $10$', why: '$80 - 78$, $80 - 78$, $80 - 74$', n: 'How many more wins may each of them have? A two, B two, and C six. Together, ten.' },
            { s: 'Wins still to come: $5 + 1 + 1 = 7$', why: 'every game gives one win to somebody', n: "Seven games are left, and each one gives a win to somebody. Seven wins, room for ten. Looks fine, doesn't it?" },
            { s: 'But the five games $A$–$B$ flow only to $A$ or $B$', why: 'look at a group, not at the total', n: 'But follow the pipes. Five of those wins can only go to A or to B. C has lots of room, and none of them can get there.' },
            { s: 'Room of $A$ and $B$: $4 < 5$. We are out', why: 'the greatest flow is $4 + 1 + 1 = 6$, not $7$', n: "And A and B have room for four. So one of them passes eighty, whatever happens. We're out, and the league table doesn't show it. The group does." } ] },
      ] },

      { t: 'Toss a coin', sub: 'Chance as a tool', s: [
        fx('A pivot nobody can guess',
          "Quicksort takes one number, the pivot. Smaller ones go left, bigger ones right, and each side does it again. Bright squares still have work to do. Soon done. Now give it a sorted list, and always take the first number. It splits off one at a time. A million numbers would take half a million million comparisons. So toss a coin for the pivot. Same list, and it's quick again. On average, under twenty eight million, for every list there is. Somebody may know your program. They can't know your coin.",
          [T(257, 138, 'a mixed list', 0, 'dim', 19, 'c'), { ...T(707, 138, 'a sorted list, first number', 4, 'dim', 19, 'c'), until: 7 }, T(707, 138, 'the same list, with a coin', 7.3, 'dim', 19, 'c'), T(257, 395, '$' + QA.cmp + '$ comparisons', 2, 'lime', 24, 'c'), { ...T(707, 506, '$' + QB.cmp + '$ comparisons', 5, 'rose', 24, 'c'), until: 7 }, T(707, 395, '$' + QC.cmp + '$ comparisons', 8, 'lime', 24, 'c'), T(257, 440, '$n = 10^6$: $\\;5\\times10^{11}$', 6, 'rose', 24, 'c'), T(257, 482, 'with a coin: $< 2.8\\times10^{7}$', 9, 'lime', 24, 'c')],
          (g, q) => { const { at, on } = q; field(g, q, QA, 60, at(0) > 0 ? 1 + cl(at(1) / 5) * 30 : 0, 1); const sw = on(7); field(g, q, QB, 510, at(4) > 0 ? 1 + at(4.6) * 6 : 0, 1 - sw); if (sw > 0) field(g, q, QC, 510, 1 + at(7.3) * 4, sw); }),
        { k: 'q', q: 'A hundred different numbers are sorted with random pivots. What is the chance that the smallest and the largest are ever compared with each other?', qn: 'A hundred different numbers are sorted with random pivots. What is the chance that the smallest and the largest are ever compared with each other?',
          o: ['$1$', '$\\tfrac12$', '$\\tfrac1{50}$', '$\\tfrac1{100}$'], c: 2, a: '$\\tfrac2{100} = \\tfrac1{50}$',
          w: ['Every number is compared only with pivots', 'Any first pivot between them sends them to different sides, for good', 'So one of the two must be the very first pivot: $2$ chances in $100$', '$\\tfrac1{100}$ counts only one of them'],
          an: "One in fifty. Numbers are only ever compared with the pivot. If the first pivot is anything in between, one goes left, the other goes right, and they never meet. So the first pivot has to be one of those two." },
        { k: 'eq', h: 'The whole proof',
          lines: ['P(i\\text{-th meets } j\\text{-th}) = \\frac{2}{j - i + 1}', '\\text{all pairs: about } 2n\\left(\\tfrac12 + \\tfrac13 + \\dots + \\tfrac1n\\right)', '< 2n\\ln n', 'n = 10^6:\\quad 2\\times10^6\\times13.8 = 2.76\\times10^7'], box: 2,
          n: "Here's why. For any two numbers, count how many lie from one to the other, and the chance is two over that. Add it up for all pairs, and it's less than two n times the natural log of n. For a million, under twenty eight million." },
        fx('Remembering without keeping',
          "Your browser checks every page against ten million bad addresses. That's a lot to keep. So it keeps one long row of bits, all nought. To add an address, a few hash functions pick some places, and those become one. And the next, and the next. Now open a page. One of its places is nought, so it's certainly not on the list. Another page, and all its places are one. Is it bad? Look up. Other addresses set those bits. A false alarm. With ten bits for each address, that's under one page in a hundred. Then the browser asks the full list.",
          [T(480, 522, '$10$ bits each: $12.5$ MB in all, and $0.8\\%$ false alarms', 12, 'lime', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, bit = Array(24).fill(Infinity); BAD.forEach(([, B, , w]) => B.forEach(b => { bit[b] = Math.min(bit[b], w); })); const hl = at(9) > 0;
            BAD.forEach(([n, B, x, w]) => fade(g, on(w), () => { B.forEach((b, i) => { const k = ease((at(w) - .3 - .2 * i) / .5), mine = hl && ASK[1][1].includes(b); K.line(g, x, 160, mix(x, BX(b) + 17, k), mix(160, 276, k), mine ? C.gold : 'rgba(246,165,138,.6)', mine ? 4.5 : 2.4); }); box(g, q, x - 76, 116, 152, 44, n, 'rose', false, 21); }));
            ASK.forEach(([n, B, x, w, v], j) => fade(g, on(w), () => { B.forEach((b, i) => { const k = ease((at(w) - .3 - .2 * i) / .5), no = bit[b] === Infinity; K.line(g, x, 404, mix(x, BX(b) + 17, k), mix(404, 318, k), no && at(v) > 0 ? C.lime : C.blue, no && at(v) > 0 ? 5 : 3); }); box(g, q, x - 66, 404, 132, 46, n, 'blue', false, 22); }));
            bit.forEach((w, i) => fade(g, on(2 + .02 * i), () => { const one = w < 99 && at(w) > .6, ring = at(6) > 0 && at(7) < 0 && i === 11; box(g, q, BX(i), 278, 34, 38, one ? '1' : '0', ring ? 'lime' : one ? 'rose' : 'dim', one, 21); if (ring) { g.strokeStyle = C.lime; g.lineWidth = 5; g.strokeRect(BX(i) - 2, 275, 38, 44); } }));
            fade(g, on(6), () => q.say('no: certain', 250, 484, C.lime, 25)); fade(g, on(7), () => q.say(at(10) > 0 ? 'yes: a false alarm' : 'yes?', 620, 484, at(10) > 0 ? C.rose : C.gold, 25));
          }),
        { k: 'q', q: 'An address turns out to be harmless. You take it off the filter by setting its bits back to $0$. What goes wrong?', qn: 'An address turns out to be harmless. You take it off the filter by setting its bits back to nought. What goes wrong?',
          o: ['Nothing', 'There are more false alarms', 'Some bad addresses are no longer found', 'The filter gets slower'], c: 2, a: 'Some bad addresses are no longer found',
          w: ['Other addresses may need the same bits', 'Then a bad one meets a $0$, and the filter says "certainly not"', 'Fewer ones means fewer false alarms, not more: you lost the promise instead'],
          an: "Some bad addresses slip through. Bits are shared. If a bad address needs one that you cleared, the filter says certainly not, and it's wrong. That was the one promise it made." },
        fx('Counting people with coins',
          "How many different people visited a site today? A list of names would be huge. So turn each name into coin tosses, and look how many noughts come first. One name in two starts with a nought. One in eight starts with three. So the longest run tells you roughly how many there were. When Ana comes back, she has the same tosses, so nothing changes. Twenty noughts means about a million people. That's rough, so average a thousand records, cleverly. Three percent off, in less than a kilobyte.",
          [T(770, 128, 'longest run so far', 2, 'dim', 20, 'c'), T(770, 440, '$20$ noughts: $2^{20} \\approx 10^6$', 7, 'gold', 24, 'c'), T(770, 488, '$1024$ records: $3\\%$ off', 8, 'lime', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; let rec = 0, seen = 0; const tm = i => i < 4 ? at(2) - .9 * i : i === 4 ? at(6) : at(4) - 1.1 * (i - 5), order = [0, 1, 2, 3, 5, 6, 7, 8, 4];
            LOG.forEach((n, i) => { if (tm(i) > .6) { rec = Math.max(rec, LEAD[i]); seen++; } });
            order.forEach((i, r) => fade(g, ease(tm(i) / .5), () => { const y = 138 + 43 * r, again = i === 4; q.say(LOG[i], 120, y, again ? C.gold : C.ink, 23, 'right'); [...BITS[i]].forEach((b, j) => q.say(b, 160 + 27 * j, y, j < LEAD[i] ? C.gold : C.dim, j < LEAD[i] ? 27 : 21)); if (LEAD[i]) K.line(g, 148, y + 17, 145 + 27 * LEAD[i], y + 17, C.gold, 3); }));
            fade(g, on(2), () => { q.say(String(rec), 770, 200, C.gold, 92); q.say('about ' + Math.pow(2, rec) + ' people', 770, 282, C.lime, 28); });
            fade(g, on(6), () => q.say('8 came, and one came twice', 762, 340, C.dim, 20));
          }),
      ] },

      { t: 'Good enough', sub: 'A promise about something nobody knows', s: [
        fx('Fifty cities, one round trip',
          "Fifty cities, one round trip, as short as you can. There are three times ten to the sixty two, and nobody knows a quick way to the best. So settle for good enough. Join the cities with the cheapest tree. That's easy. Then walk round it, and skip every city you've seen. There's your tour. Now the promise. Take the best tour, and remove one road. What's left joins all the cities, so our tree is no longer than that. We walked the tree twice, and skipping only saves. So we're never worse than double.",
          [T(600, 150, 'tours: $49!/2 \\approx 3\\times10^{62}$', 1, 'rose', 23), T(600, 215, 'cheapest tree: $1$', 3, 'blue', 23), T(600, 255, 'our tour: $' + RATIO + '$', 6, 'gold', 23), T(600, 335, 'tree $\\le$ best tour', 9, 'ink', 24), T(600, 380, 'our tour $\\le 2\\times$ tree', 10, 'ink', 24), T(600, 445, 'our tour $\\le 2\\times$ best', 11, 'lime', 25)],
          (g, q) => {
            const { K, C, at, on } = q, pt = i => P50[i], tk = at(3) > 0 ? at(3) / 2.2 * 49 : 0, w = at(5) > 0 ? cl(at(5) / Math.max(1, at(5) - at(6))) : 0, tour = on(6, 1.6);
            TREE.forEach(([a, b], i) => { const k = cl(tk - i); if (k > 0) K.line(g, pt(a)[0], pt(a)[1], mix(pt(a)[0], pt(b)[0], k), mix(pt(a)[1], pt(b)[1], k), C.blue, tour > 0 ? 2.4 : 4.5); });
            if (w > 0 && tour < 1) { const tip = K.poly(g, WALK.map(pt), w, 'rgba(232,189,98,.45)', 9); if (tip) K.dot(g, tip[0], tip[1], 10, C.gold); }
            if (tour > 0) K.poly(g, TOUR.map(pt), tour, C.gold, 4);
            P50.forEach((p, i) => fade(g, on(.015 * i), () => K.dot(g, p[0], p[1], 7, tour >= 1 ? C.gold2 : C.ink)));
          }),
        { k: 'tip', h: 'Two lines, every time',
          p: 'To prove "at most $c$ times the best", find a bound $B$ that you can work out. **1** What I made is at most $c\\cdot B$. **2** The best is at least $B$. In the tour, $B$ was the tree.',
          n: "Exam tip. Every proof like this has two lines, and something in the middle that you can work out. What I made is at most twice the tree. The best is at least the tree. You never find out what the best is, and you don't need to." },
        { k: 'q', q: 'Every corridor needs a guard at one of its ends. Your rule: take any unguarded corridor, and put guards at **both** ends. You did this $7$ times, so you used $14$ guards. The smallest possible number is', qn: 'Every corridor needs a guard at one of its ends. Your rule is to take any unguarded corridor, and put guards at both ends. You did this seven times, so you used fourteen guards. What do you know about the smallest possible number?',
          fig: [...[[600, 170, 700, 130], [800, 150, 900, 200], [610, 290, 690, 350], [780, 280, 880, 330], [620, 440, 720, 470], [790, 420, 900, 440], [700, 220, 740, 290]].map(([a, b, c, d]) => ({ t: 'line', x1: a, y1: b, x2: c, y2: d, col: 'gold', w: 6 })), ...[[700, 130, 800, 150], [700, 130, 700, 220], [690, 350, 740, 290], [740, 290, 780, 280], [690, 350, 720, 470], [900, 200, 880, 330], [880, 330, 900, 440], [720, 470, 790, 420], [610, 290, 620, 440], [800, 150, 700, 220]].map(([a, b, c, d]) => ({ t: 'line', x1: a, y1: b, x2: c, y2: d, col: 'dim', w: 2.4 })), ...[[600, 170], [700, 130], [800, 150], [900, 200], [610, 290], [690, 350], [780, 280], [880, 330], [620, 440], [720, 470], [790, 420], [900, 440], [700, 220], [740, 290]].map(([x, y]) => ({ t: 'circle', x, y, r: 11, fill: 'gold', col: 'gold' }))],
          o: ['exactly $7$', 'at least $7$', 'at least $14$', 'at most $7$'], c: 1, a: 'At least $7$',
          w: ['The seven corridors share no end, so each needs a guard of its own', 'So the best is at least $7$, and $14$ is at most twice the best', 'It may be more than $7$: the other corridors must be guarded too'],
          an: "At least seven. Your seven corridors have no end in common, so even the best plan needs a separate guard for each. It may need more, for the others. So fourteen is never worse than double." },
        { k: 'tip', more: true, h: 'Two short stories',
          p: 'In 1976 the $2$ for tours became $\\tfrac32$. It was first beaten in 2020, by about $10^{-36}$. And for prime numbers, quick tests needed coins until 2002, when Agrawal, Kayal and Saxena found one without.',
          n: "In nineteen seventy six, that two became one and a half. It took until twenty twenty to beat it, by about ten to the minus thirty six. And is the coin ever really needed? For spotting primes quickly, it was, for twenty five years. Then a professor and two young students did it without one." },
      ] },

      { t: 'Put it together', sub: 'Which pipe would you widen?', s: [
        { k: 'xq', ctx: 'Water runs from a lake $S$ to a town $T$. Limits in litres a second: $S \\to A$: $8$, $\\;S \\to B$: $5$, $\\;A \\to B$: $4$, $\\;A \\to T$: $3$, $\\;B \\to T$: $7$.',
          ctxn: 'Water runs from a lake, S, to a town, T. From S to A the pipe takes eight litres a second, and from S to B, five. From A to B it takes four, from A to T three, and from B to T seven.',
          fig: [...[['S', 'A'], ['S', 'B'], ['A', 'B'], ['A', 'T'], ['B', 'T']].map(([a, b]) => arr(X5[a], X5[b], 'blue', 4)), ...node(...X5.S, '$S$'), ...node(...X5.A, '$A$'), ...node(...X5.B, '$B$'), ...node(...X5.T, '$T$'), T(668, 346, '$8$', null, 'ink', 24, 'c'), T(668, 464, '$5$', null, 'ink', 24, 'c'), T(775, 404, '$4$', null, 'ink', 24, 'l'), T(842, 346, '$3$', null, 'ink', 24, 'c'), T(842, 464, '$7$', null, 'ink', 24, 'c')],
          parts: [
            { q: 'Find the greatest flow.', qn: 'Find the greatest flow.', m: 3, a: ['M1 $S\\,A\\,T$: $3$, $\\;S\\,B\\,T$: $5$', 'M1 $S\\,A\\,B\\,T$: room $5, 4, 2$, so $2$', 'A1 $3 + 5 + 2 = 10$'], an: 'S, A, T takes three, and S, B, T takes five. Then S, A, B, T. There, only two are left in the last pipe, so two more. Ten.' },
            { q: 'Prove that it is the greatest.', qn: 'Prove that it is the greatest.', m: 2, a: ['M1 Cut: $S, A, B$ on one side, $T$ on the other', 'A1 $3 + 7 = 10$, equal to the flow'], an: 'Cut off the town. The pipes into T take three and seven, which is ten. The flow is ten as well, so neither can be beaten.' },
            { q: 'Widen one pipe. Which, and what is the new greatest flow?', qn: 'You may make one pipe as wide as you like. Which one do you choose, and what is the new greatest flow?', m: 3, a: ['M1 Only a pipe in the smallest cut can help: $A \\to T$ or $B \\to T$', 'M1 $B \\to T$: now $5 + 4 + 3 = 12$ is the smallest cut', 'A1 $A \\to T$: $8 + 5 = 13$, so choose $A \\to T$'], w: 'Widening the biggest pipe, or the one nearest the lake, gains nothing.', an: 'Only a pipe in the smallest cut can help. Widen B to T, and the cut round S and A stops you at twelve. Widen A to T, and everything that leaves the lake arrives, eight and five. So the thinnest pipe on the map was the one to choose, and you get thirteen.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Look for a way with room, forwards or back', 'Greatest flow $=$ smallest cut: it proves itself', 'If a pairing fails, some group knows too few', 'A coin nobody can guess beats a clever rule', 'A few bits can remember, if some false alarms are fine', 'Good enough: compare with a bound you can work out'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Look for a way with room, and if you're stuck, take something back. When nothing goes any more, the smallest cut shows you why. If people can't be matched, there's a group to point at. A coin makes the worst list as good as any other. A few bits can remember millions, if you can bear a false alarm. And when the best is out of reach, prove how close you are. As for Fay, she's playing chess." },
      ] },
    ] });
})();
