// Graphs and Counting, topic 3 — Chance and flow. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: chance and the thing to watch gold, bad or blocked rose, flow and the second kind blue, what is proved lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
  const disc = (g, x, y, r, fill, edge, w) => { g.beginPath(); g.arc(x, y, r, 0, 7); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = w || 2.6; g.stroke(); } };
  const blob = (g, p, c, a) => { g.save(); g.globalAlpha *= a; g.strokeStyle = g.fillStyle = c; g.lineWidth = 92; g.lineJoin = g.lineCap = 'round'; g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); g.stroke(); g.fill(); g.restore(); };

  // ten dots, and a honeycomb of coins laid at some shift: which dots are covered?
  const R = 42, H3 = R * Math.sqrt(3), BOX = [70, 112, 540, 400];
  const DOTS = [[118, 168], [207, 214], [342, 150], [471, 189], [556, 262], [398, 283], [262, 318], [141, 372], [330, 447], [512, 430]];
  const coinAt = (p, o) => { const r = Math.round((p[1] - o[1]) / H3); for (const a of [r - 1, r, r + 1]) { const b = Math.round((p[0] - o[0] - (a & 1) * R) / (2 * R)), x = o[0] + b * 2 * R + (a & 1) * R, y = o[1] + a * H3; if (Math.hypot(p[0] - x, p[1] - y) <= R) return [x, y]; } return null; };
  const cover = o => DOTS.filter(p => coinAt(p, o)).length;
  const THROWS = (() => { const r = rng(4711), L = []; for (const want of [8, 9, 9, 8, 9, 10]) { let o, i = 0; do o = [r() * 2 * R, r() * 2 * H3]; while (cover(o) !== want && ++i < 4000); L.push(o); } return L; })();

  // ten people, fifteen friendships; a coin for each person
  const PE = []; for (let i = 0; i < 5; i++) PE.push([i, (i + 1) % 5], [i, i + 5], [i + 5, (i + 2) % 5 + 5]);
  const TOSS = (() => { const r = rng(2029), L = []; for (let i = 0; i < 60; i++) L.push(Array.from({ length: 10 }, () => r() < .5 ? 1 : 0)); return L; })();
  const across = c => PE.filter(e => c[e[0]] !== c[e[1]]).length, ACR = TOSS.map(across);

  // six guests, a coin for each pair, and the foursomes of one kind
  const PAIRS = []; for (let i = 0; i < 6; i++) for (let j = i + 1; j < 6; j++) PAIRS.push([i, j]);
  const FOURS = []; for (let m = 0; m < 64; m++) { const q = [0, 1, 2, 3, 4, 5].filter(i => m >> i & 1); if (q.length === 4) FOURS.push(q); }
  const badFours = c => FOURS.filter(q => { const v = PAIRS.map((p, i) => q.includes(p[0]) && q.includes(p[1]) ? c[i] : -1).filter(x => x >= 0); return v.every(x => x === v[0]); });
  const PARTY = (() => { const r = rng(77), L = []; for (const want of [0, 1, 0, 0, 2, 0, 0]) { let c, i = 0; do c = PAIRS.map(() => r() < .5 ? 1 : 0); while (badFours(c).length !== want && ++i < 9000); L.push(c); } return L; })();

  // a random network: 140 people, friendships added one after another; the biggest piece after each
  const NP = 140, FOLK = (() => { const r = rng(91), L = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 14; j++) L.push([72 + j * 37 + r() * 25, 118 + i * 40 + r() * 26]); return L; })();
  const LINKS = (() => { const r = rng(5501), L = [], had = new Set(); while (L.length < 210) { const a = Math.floor(r() * NP), b = Math.floor(r() * NP), k = Math.min(a, b) + '-' + Math.max(a, b); if (a === b || had.has(k)) continue; had.add(k); L.push([a, b]); } return L; })();
  const GIANT = (() => { const p = Array.from({ length: NP }, (_, i) => i), f = x => { while (p[x] !== x) x = p[x]; return x; }, L = [new Set([0])]; LINKS.forEach(([a, b]) => { p[f(a)] = f(b); const c = {}; for (let i = 0; i < NP; i++) (c[f(i)] = c[f(i)] || []).push(i); L.push(new Set(Object.values(c).reduce((x, y) => y.length > x.length ? y : x))); }); return L; })();
  const share = c => { let s = c > 1 ? .9 : 0; for (let i = 0; i < 400; i++) s = 1 - Math.exp(-c * s); return s < 1e-3 ? 0 : s; };

  // the network of pipes: [from, to, capacity]
  const AT = { s: [95, 310], A: [330, 185], B: [330, 435], C: [620, 185], D: [620, 435], t: [865, 310] };
  const PIPE = [['s', 'A', 10], ['s', 'B', 8], ['A', 'B', 3], ['A', 'C', 6], ['A', 'D', 4], ['B', 'D', 5], ['C', 't', 9], ['D', 't', 10]], FULL = [10, 5, 0, 6, 4, 5, 6, 9];
  const LAB = [[195, 218], [195, 402], [297, 310], [425, 156], [494, 292], [425, 465], [768, 222], [768, 398]];
  const pipe = (g, q, a, b, cap, f, c, lit, k) => {   // one pipe: wall, water with drops in it, arrowhead
    const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, x1 = a[0] + ux * 24, y1 = a[1] + uy * 24, x2 = b[0] - ux * 34, y2 = b[1] - uy * 34; k = k == null ? 1 : k;
    g.save(); g.lineCap = 'butt'; q.line(g, x1, y1, mix(x1, x2, k), mix(y1, y2, k), lit || 'rgba(228,238,178,.24)', 5 + cap * 1.5); if (f > .02) { q.line(g, x1, y1, x2, y2, c || q.C.blue, 1 + f * 1.5); const n = Math.floor(L / 46), s = (q.t * 62) % 46; for (let i = 0; i < n; i++) { const z = 24 + s + i * 46; if (z < L - 38) disc(g, a[0] + ux * z, a[1] + uy * z, 3.6, '#f0f4e8'); } }
    if (k > .9) { g.fillStyle = f > .02 ? c || q.C.blue : lit || 'rgba(190,205,160,.8)'; g.translate(b[0] - ux * 23, b[1] - uy * 23); g.rotate(Math.atan2(uy, ux)); g.beginPath(); g.moveTo(0, 0); g.lineTo(-18, -12); g.lineTo(-18, 12); g.closePath(); g.fill(); } g.restore();
  };
  const knot = (g, q, n, p, c) => { disc(g, p[0], p[1], 22, '#14382f', c || q.C.ink, 3); q.say(n, p[0], p[1] + 1, c || q.C.ink, 24); };
  const water = (g, q, F, o) => { o = o || {}; PIPE.forEach((e, i) => { pipe(g, q, AT[e[0]], AT[e[1]], e[2], F[i], (o.col || {})[i], (o.lit || {})[i], q.on(.2 + i * .07)); if (o.lab !== false) fade(g, q.on(.9), () => q.say((o.cap ? '' : Math.round(F[i]) + '/') + e[2], LAB[i][0], LAB[i][1], (o.col || {})[i] || (F[i] >= e[2] - .01 ? q.C.gold : q.C.ink), 23)); }); Object.keys(AT).forEach(n => knot(g, q, n, AT[n], (o.knot || {})[n])); };

  // a network standing still beside a question: items for a fig
  const still = (P, E, px, step0) => E.flatMap(([a, b, c, x, y, step, col]) => { const p = P[a], q = P[b], L = Math.hypot(q[0] - p[0], q[1] - p[1]), ux = (q[0] - p[0]) / L, uy = (q[1] - p[1]) / L, r = [{ t: 'arrow', x1: p[0] + ux * 21, y1: p[1] + uy * 21, x2: q[0] - ux * 22, y2: q[1] - uy * 22, col: col || 'blue', w: 3 }, T((p[0] + q[0]) / 2 + x, (p[1] + q[1]) / 2 + y, `$${c}$`, null, col || 'ink', px || 22, 'c')]; return step == null ? r : r.map(i => S(i, step)); }).concat(Object.keys(P).flatMap(n => [{ t: 'circle', x: P[n][0], y: P[n][1], r: 19, col: 'ink', fill: '#14382f' }, T(P[n][0], P[n][1] + 1, P[n][2] || `$${n}$`, null, 'ink', P[n][2] ? 17 : 22, 'c')].map(i => step0 == null ? i : S(i, step0))));
  const QN = { s: [605, 300], A: [715, 300], B: [815, 190], C: [815, 410], t: [912, 300] }, XN = { s: [590, 360], A: [695, 262], B: [695, 458], C: [815, 262], D: [815, 458], t: [915, 360] };
  const TN = { s: [590, 290], X: [692, 190, 'BC'], Y: [692, 390, 'BD'], B: [805, 160], C: [805, 290], D: [805, 420], t: [912, 290] };
  const sector = (x, y, a) => [[x, y]].concat(Array.from({ length: 13 }, (_, i) => [x + 140 * Math.cos(a + i / 12 * PI / 3), y + 140 * Math.sin(a + i / 12 * PI / 3)]));

  BVL.add('gc-t3', {
    title: 'Chance and flow',
    intro: 'Throw coins at a table with your eyes shut, and you have a proof. Then the random network that hangs together all at once, how many people a vaccine has to reach, and the pipes whose largest flow is exactly their narrowest bottleneck.',
    chapters: [
      { t: 'With your eyes shut', sub: 'A proof that begins with a throw', s: [
        fx('Cover the ten dots',
          N('Ten dots of ink on a table, anywhere you like.', 'You have a bag of equal coins, and they must not overlap.', 'Can you always cover all ten?', "You'd expect a hunt through nasty patterns, but there's a proof in three lines, and it starts with shutting your eyes.", 'Throw down a honeycomb of coins, count the dots you hit, and throw again.', 'Some throw gets all ten.', "And you'll know that before the first one."),
          [T(650, 160, '10 dots', 0, 'ink', 26), T(650, 210, 'coins: no overlaps', 1, 'dim', 21), T(650, 300, 'covered:', 4, 'dim', 22), T(650, 440, 'always possible', 6, 'lime', 28)],
          (g, q) => {
            const { on, at, sec, C, say } = q, per = (sec(5.2) - sec(4)) / (THROWS.length - 1), k = cl(at(4) / per, 0, THROWS.length - 1), n = Math.min(THROWS.length - 2, Math.floor(k)), f = ease((k - n) * 2.2 - .2), a = THROWS[n], b = THROWS[n + 1], o = k > 0 ? [mix(a[0], b[0], f), mix(a[1], b[1], f)] : a, end = on(5.6, 1.2);
            fade(g, on(0), () => { g.fillStyle = '#21493c'; g.fillRect(...BOX); g.strokeStyle = C.dim; g.lineWidth = 3; g.strokeRect(...BOX); });
            const used = new Set(DOTS.map(p => coinAt(p, o)).filter(Boolean).map(c => Math.round(c[0]) + ',' + Math.round(c[1])));
            g.save(); g.beginPath(); g.rect(...BOX); g.clip(); fade(g, on(3.7), () => { for (let r = -2; r < 12; r++) for (let c = -2; c < 11; c++) { const x = o[0] + c * 2 * R + (r & 1) * R, y = o[1] + r * H3; if (x < 20 || x > 660 || y < 60 || y > 570) continue; const u = used.has(Math.round(x) + ',' + Math.round(y)); fade(g, u ? 1 : 1 - end * .88, () => { disc(g, x, y, R - 1, 'rgba(232,189,98,.42)', C.gold, 2.2); disc(g, x, y, R - 8, null, 'rgba(245,220,162,.45)', 1.2); }); } }); g.restore();
            const nasty = Math.sin(PI * cl(at(3) / (sec(3.62) - sec(3)))); DOTS.forEach((p0, i) => fade(g, on(i * .07, .5), () => { const z = ease(nasty * 1.6), p = [mix(p0[0], 200 + (i % 4) * 75 + (i > 7 ? 75 : 0), z), mix(p0[1], 200 + Math.floor(i / 4) * 85, z)], hit = at(3.7) > 0 && coinAt(p, o); disc(g, p[0], p[1], 8, at(3.9) < 0 ? C.ink : hit ? C.lime : C.red, '#0c201a', 2); if (at(3.9) > 0 && !hit) disc(g, p[0], p[1], 15, null, C.red, 3); }));
            if (at(1) > 0 && at(3.7) < 0) fade(g, on(1) * (1 - on(3.4)), () => [0, 1, 2].forEach(i => { disc(g, 690 + i * 90, 300, R, 'rgba(232,189,98,.42)', C.gold, 2.6); }));
            fade(g, on(4), () => say(String(cover(o)), 825, 298, cover(o) === 10 ? C.lime : C.gold, 54));
          }),
        { k: 'pts', h: 'By the end you can',
          p: ['Prove that something exists without showing it', 'Say when a random network hangs together', 'Work out how many people must be immune', 'Find the largest flow, and prove nothing beats it'],
          n: N('First, proofs by coin toss.', 'Then what chance does to friendships and epidemics.', 'And then pipes: how much can get from here to there?') },
      ] },

      { t: 'At least the average', sub: 'The first trick', s: [
        fx('Two teams',
          N('Something smaller first: ten people, with fifteen friendships.', 'Split them into two teams, so that as many friendships as you can manage run across.', "Don't think: toss a coin for each person.", 'A friendship runs across when its two coins differ, so the chance is one half.', 'Fifteen halves make seven and a half, on average.', "But the splits can't all be below their average.", "So some split has at least eight, and you never had to find it."),
          [T(690, 148, 'run across', 2, 'dim', 21, 'c'), T(744, 190, '$15\\times\\frac12 = 7.5$', 4, 'gold', 25, 'c'), T(750, 500, 'some split has $\\ge 8$', 6, 'lime', 27, 'c')],
          (g, q) => {
            const { on, at, sec, C, say } = q, per = .62, k = Math.max(0, at(2) / per), n = Math.min(TOSS.length - 1, Math.floor(k)), stop = at(6) > 0, i0 = stop ? ACR.findIndex(x => x >= 11) : n, c = TOSS[Math.max(0, i0)], seen = at(2) > 0;
            const P = i => { const a = -PI / 2 + (i % 5) * 2 * PI / 5, r = i < 5 ? 185 : 92; return [290 + r * Math.cos(a), 325 + r * Math.sin(a)]; };
            PE.forEach(([a, b], i) => { const x = seen && c[a] !== c[b], e = on(.3 + i * .03); if (e > 0) q.line(g, ...P(a), mix(P(a)[0], P(b)[0], e), mix(P(a)[1], P(b)[1], e), x ? C.lime : 'rgba(228,238,178,.32)', x ? 5.5 : 3); });
            for (let i = 0; i < 10; i++) fade(g, on(i * .04, .5), () => { const p = P(i), m = seen ? (c[i] ? C.gold : C.blue) : C.ink; disc(g, ...p, 21, seen ? m : '#14382f', m, 3); if (seen) say(c[i] ? 'H' : 'T', p[0], p[1] + 1, '#14241e', 21); });
            fade(g, on(2), () => { say(String(ACR[Math.max(0, i0)]), 820, 148, C.lime, 34); const h = Array(16).fill(0); for (let i = 0; i <= n; i++) h[ACR[i]]++; const top = Math.max(8, ...h), X = v => 585 + (v - 2) * 29.5; h.forEach((v, i) => { if (v) { g.fillStyle = i >= 8 ? C.lime : 'rgba(140,200,255,.75)'; g.fillRect(X(i) - 11, 430 - v / top * 190, 22, v / top * 190); } }); q.line(g, 575, 430, 915, 430, C.axis, 2); for (let i = 2; i <= 13; i += 1) say(String(i), X(i), 452, C.dim, 17); const m = on(4); if (m > 0) q.line(g, X(7.5), 430, X(7.5), 430 - 220 * m, C.gold, 3.4, [9, 7]); });
          }),
        { k: 'def', term: 'The probabilistic method',
          text: 'If a random choice works with probability $>0$, some choice works. If a random number has mean $m$, some case gives at least $m$. And means add up, $E(X_1+\\dots+X_n) = E(X_1)+\\dots+E(X_n)$, even if the $X$s depend on each other.',
          n: N('Paul Erdős turned this into one of the sharpest tools in mathematics.', 'If a random choice works with any chance above zero, then a choice that works exists.', 'And means simply add up, even when the things depend on each other.') },
        { k: 'calc', h: 'The ten dots', q: 'Show that any ten points can be covered by equal coins that do not overlap.',
          qn: 'Show that any ten points can be covered by equal coins that do not overlap.',
          fig: [{ t: 'path', pts: [[610, 430], [890, 430], [750, 187.5]], close: true, col: 'ink', w: 3 }, { t: 'path', pts: sector(610, 430, -PI / 3), close: true, col: 'gold', fill: 'rgba(232,189,98,.5)' }, { t: 'path', pts: sector(890, 430, -PI), close: true, col: 'gold', fill: 'rgba(232,189,98,.5)' }, { t: 'path', pts: sector(750, 187.5, PI / 3), close: true, col: 'gold', fill: 'rgba(232,189,98,.5)' }, T(750, 145, 'three coins that touch', null, 'dim', 19, 'c')],
          steps: [
            { s: 'Coins in a honeycomb cover $\\dfrac{\\pi/2}{\\sqrt3} = 0.9069$ of the table', why: 'in the triangle: three sixths of a coin, over its area', n: 'Lay the coins in a honeycomb. The triangle between three centres holds three sixths of a coin. Divide by its area: about ninety point seven percent is covered.' },
            { s: 'Shift it at random: each point is covered with probability $0.9069$', why: 'no spot on the table is special', n: 'Now shift the whole pattern at random. Each dot is covered with that same chance, wherever it is.' },
            { s: 'Expected number covered: $10\\times0.9069 = 9.069$', why: 'means add up', n: 'The ten dots depend on each other, but means add up anyway. On average, nine point zero six nine dots are covered.' },
            { s: 'Some position covers more than $9$, so all $10$', why: 'dots are whole', n: "So some position covers more than nine. And more than nine, out of ten whole dots, is ten." } ] },
        { k: 'q', q: 'A network has $37$ edges. You split its dots into two teams. How many edges can you surely get to run across, at least?', qn: 'A network has thirty seven edges. You split its dots into two teams. How many edges can you surely get to run across, at least?',
          o: ['$18$', '$19$', '$20$', 'all $37$'], c: 1, a: 'At least $19$',
          w: ['The average is $37\\times\\frac12 = 18.5$, and some split gives at least that', 'A whole number that is at least $18.5$ is at least $19$', '$18$ rounds the wrong way; $37$ fails as soon as there is a triangle'],
          fig: [[0, 3], [0, 4], [1, 3], [1, 5], [2, 4], [2, 5], [0, 1], [4, 5]].map(([a, b]) => { const P = i => [i < 3 ? 650 : 860, 170 + (i % 3) * 120], x = (a < 3) !== (b < 3); return { t: 'line', x1: P(a)[0], y1: P(a)[1], x2: P(b)[0], y2: P(b)[1], col: x ? 'lime' : 'dim', w: x ? 4 : 2.6 }; }).concat([0, 1, 2, 3, 4, 5].map(i => ({ t: 'circle', x: i < 3 ? 650 : 860, y: 170 + (i % 3) * 120, r: 17, col: i < 3 ? 'gold' : 'blue', fill: i < 3 ? 'gold' : 'blue' }))),
          an: 'Nineteen. The average is eighteen and a half, and some split reaches at least that. Edges are whole, so you round up. Eighteen rounds the wrong way. And all thirty seven can fail: in a triangle, one edge always stays at home.' },
      ] },

      { t: 'Fewer than one bad thing', sub: 'The second trick', s: [
        fx('A party of six',
          N('Six guests, and every two are either friends or strangers.', 'Can you avoid four who are all friends, or four who are all strangers?', 'Toss a coin for every pair.', 'A given four have six pairs, so the chance that all six agree is two over sixty four.', 'There are fifteen foursomes, so you expect fifteen over thirty two bad ones: less than a half.', 'If every party had one, the average would be at least one.', 'So some party has none.'),
          [T(560, 150, 'friends', 0, 'gold', 22), T(680, 150, 'strangers', 0, 'blue', 22), T(560, 260, 'each: $2\\times\\frac1{2^6} = \\frac1{32}$', 3, 'ink', 23), T(560, 325, 'expected: $15\\times\\frac1{32} = 0.47$', 4, 'gold', 24), T(560, 460, 'so some party has none', 5.5, 'lime', 24)],
          (g, q) => {
            const { on, at, sec, C, say } = q, per = (sec(6) - sec(2)) / (PARTY.length - 1), k = Math.max(0, at(2) / per), n = Math.min(PARTY.length - 1, Math.floor(k)), f = at(2) > 0 ? cl((k - n) * per / .7) : 0, c = PARTY[n], B = badFours(c), P = i => [290 + 180 * Math.cos(-PI / 2 + i * PI / 3), 315 + 180 * Math.sin(-PI / 2 + i * PI / 3)];
            if (f > .95 && B.length) { const w = B[0]; g.save(); g.globalAlpha *= .2; g.fillStyle = C.red; g.beginPath(); w.forEach((i, j) => j ? g.lineTo(...P(i)) : g.moveTo(...P(i))); g.closePath(); g.fill(); g.restore(); }
            PAIRS.forEach(([a, b], i) => { const o = at(2) > 0 ? cl(f * 2.4 - i / 15 * 1.4) : 0; q.line(g, ...P(a), ...P(b), `rgba(228,238,178,${.18 * on(.4)})`, 2); if (o > 0) fade(g, o, () => { const hot = f > .95 && B.length && B[0].includes(a) && B[0].includes(b); q.line(g, ...P(a), ...P(b), c[i] ? C.gold : C.blue, hot ? 8 : 4); }); });
            for (let i = 0; i < 6; i++) fade(g, on(i * .07, .5), () => { const p = P(i), hot = f > .95 && B.length && B[0].includes(i); disc(g, ...p, 22, '#14382f', hot ? C.red : C.ink, hot ? 5 : 3); disc(g, p[0], p[1] - 6, 6, C.gold2); g.fillStyle = C.gold2; g.beginPath(); g.arc(p[0], p[1] + 13, 10.5, PI, 0); g.closePath(); g.fill(); });
            fade(g, on(2.3), () => { say('bad fours:', 560, 205, C.dim, 22, 'left'); if (f > .9) say(String(B.length), 740, 205, B.length ? C.red : C.lime, 34); });
          }),
        { k: 'eq', h: 'Erdős, 1947',
          lines: ['E(\\text{bad groups of }k) = \\binom nk\\cdot2\\cdot2^{-\\binom k2}', '\\binom nk\\,2^{1-\\binom k2}<1\\;\\Rightarrow\\;\\text{a good party of }n\\text{ exists}', 'n = 1000,\\;k = 20:\\quad \\approx 4\\times10^{-16}'], box: 1, at: [0, 1, 2],
          note: 'The size you can reach grows at least like $2^{k/2}$.',
          n: N('In general, there are n choose k groups, and each is bad with chance two over two to the k choose two.', 'If that comes to less than one, a good party exists.', 'With a thousand guests and groups of twenty, it comes to less than a millionth of a billionth.', 'So almost every party works, and yet nobody has a recipe, without chance, that is proved to do nearly as well for large parties.') },
        { k: 'calc', h: 'Nobody is safe', q: 'In a tournament every two of $21$ players meet once, with no draws. Show that it can turn out so that for every two players, a third has beaten both.',
          qn: 'Twenty one players, and every two meet once, with no draws. Show that it can turn out so that for every two players, a third one has beaten both.',
          fig: [...[['X', 670], ['Y', 860]].flatMap(([n, x]) => [{ t: 'circle', x, y: 228, r: 21, col: 'rose' }, T(x, 229, `$${n}$`, null, 'ink', 21, 'c')]), { t: 'circle', x: 765, y: 120, r: 21, col: 'gold' }, T(765, 121, '$Z$', null, 'gold', 21, 'c'), { t: 'arrow', x1: 748, y1: 139, x2: 690, y2: 205, col: 'gold' }, { t: 'arrow', x1: 782, y1: 139, x2: 840, y2: 205, col: 'gold' }, S(T(702, 160, '$\\frac12$', null, 'gold', 22, 'r'), 0), S(T(828, 160, '$\\frac12$', null, 'gold', 22), 0)].concat([{ t: 'graph', x: 630, y: 310, w: 280, h: 120, xr: [0, 27], yr: [0, 5.6], fns: [{ f: 'x*(x-1)/2*0.75^(x-2)', col: 'rose' }], xt: [[7, '7'], [14, '14'], [21, '21']], yt: [[1, '1'], [5, '5']], guides: [{ y: 1, x1: 27 }], pts: [{ x: 21, y: .888, col: 'lime' }] }, T(770, 470, 'number of players', null, 'dim', 18, 'c'), T(770, 285, 'expected number of safe pairs', null, 'dim', 18, 'c')].map(o => S(o, 2))),
          steps: [
            { s: 'Toss a coin for each game. $Z$ beats both $X$ and $Y$: $\\frac12\\cdot\\frac12 = \\frac14$', why: 'two different games', n: 'Toss a coin for every game. Take two players, X and Y. A third player beats both of them with chance one quarter.' },
            { s: '$X,Y$ are safe if none of the other $19$ does: $\\left(\\frac34\\right)^{19}$', why: '$= 0.00423$', n: 'The pair is safe if all nineteen others fail. Three quarters to the power nineteen: about four in a thousand.' },
            { s: '$\\binom{21}2\\left(\\frac34\\right)^{19} = 210\\times0.00423 = 0.888$', why: 'means add up over the pairs', n: 'There are two hundred and ten pairs, so the expected number of safe pairs is zero point eight eight eight.' },
            { s: '$0.888<1$, so some tournament has no safe pair', why: 'with $20$ players it is $1.07$: no proof', n: "Below one, so some tournament has none. In fact seven players are enough, so this proves existence, not the best." } ] },
        { k: 'tip', warn: true, h: 'Careful with the last line', wrong: 'The object exists with probability $0.53$.',
          p: 'It exists. Full stop. What has probability is that your coins find it. And a mean below $1$ says "some case has none", not "no case has any".',
          n: N('Watch your last line.', 'The good party does not exist with probability one half.', 'It exists.', 'Chance is only in whether your coins happen to find it.'), strikeAt: 1 },
        { k: 'q', q: 'For some random design, the expected number of faults is $0.4$. What follows?', qn: 'For some random design, the expected number of faults is zero point four. What follows?',
          o: ['No design has a fault', 'Some design has no fault', 'Every design has a fault', 'Exactly $60\\%$ of the designs have no fault'], c: 1, a: 'Some design has no fault',
          w: ['If each had at least $1$, the mean would be at least $1$', '"No design" would need a mean of $0$', 'At least $60\\%$ are free of faults, but not exactly: a few designs may have many'],
          fig: [{ t: 'chart', x: 610, y: 170, w: 300, h: 240, vals: [0, 0, 1, 0, 1], max: 3, cols: ['lime', 'lime', 'rose', 'lime', 'rose'], labels: ['A', 'B', 'C', 'D', 'E'] }, T(760, 465, 'faults: mean $0.4$', null, 'dim', 20, 'c')],
          an: 'Some design has no fault, because if each had at least one, so would the average. That no design has any would need a mean of zero. And sixty percent is tempting, but one bad design may hold several faults, so the share without any is at least sixty percent, not exactly.' },
      ] },

      { t: 'One friend each', sub: 'Random networks and epidemics', s: [
        fx('All at once',
          N('Here are a hundred and forty people, and no friendships.', 'Join two of them at random, and again, and again.', 'At first you get crumbs: pairs, and little chains.', 'Now watch what happens as the average passes one friend each.', 'The crumbs find each other, and one giant piece appears.', 'At two friends each, it holds about four people in five.', "It's as sudden as water freezing."),
          [T(765, 462, 'friends each, on average', .5, 'dim', 19, 'c'), T(765, 132, 'share in the biggest piece', .5, 'dim', 19, 'c')],
          (g, q) => {
            const { on, at, sec, C, say } = q, key = [[1, 0], [2.9, .85], [4, 1.25], [5, 2], [6, 2.05], [6.9, 3]], t = q.t; let c = 0; for (let i = 0; i < key.length - 1; i++) { const a = sec(key[i][0]), b = sec(key[i + 1][0]); if (t >= a) c = mix(key[i][1], key[i + 1][1], cl((t - a) / (b - a))); } const m = Math.floor(c * NP / 2 + 1e-6), G = GIANT[m], big = G.size > 4;
            for (let i = 0; i < m; i++) { const [a, b] = LINKS[i], h = big && G.has(a); q.line(g, ...FOLK[a], ...FOLK[b], h ? 'rgba(232,189,98,.7)' : 'rgba(159,179,164,.55)', h ? 2.6 : 2); if (i > m - 3) q.line(g, ...FOLK[a], ...FOLK[b], C.ink, 4); }
            FOLK.forEach((p, i) => fade(g, on(0), () => disc(g, ...p, 6.6, big && G.has(i) ? C.gold : C.dim)));
            const X = v => 640 + v * 86, Y = v => 420 - v * 250; fade(g, on(.5), () => { q.line(g, 640, 420, 905, 420, C.axis, 2); q.line(g, 640, 420, 640, 160, C.axis, 2); [1, 2, 3].forEach(v => { q.line(g, X(v), 415, X(v), 425, C.axis, 2); say(String(v), X(v), 440, C.dim, 18); }); [.5, 1].forEach(v => { q.line(g, 635, Y(v), 645, Y(v), C.axis, 2); say(v * 100 + '%', 630, Y(v), C.dim, 17, 'right'); }); q.line(g, X(1), 420, X(1), Y(1), 'rgba(246,165,138,.55)', 2, [6, 6]); });
            g.save(); g.strokeStyle = C.gold; g.lineWidth = 4; g.beginPath(); for (let i = 0; i <= m; i++) { const x = X(i * 2 / NP), y = Y(GIANT[i].size / NP); i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.restore(); if (m) disc(g, X(c), Y(G.size / NP), 7, C.gold2);
            fade(g, on(.5), () => say('biggest piece: ' + G.size, 765, 500, C.ink, 22));
          }),
        fx('How big is the giant?',
          N('Call its share S.', 'You are outside exactly when none of your friends is inside.', 'With c friends on average, the chance of that is e to the minus c S.', 'So S is one minus e to the minus c S.', 'Draw both sides, and let c grow.', 'Up to one, the curves meet only at zero: no giant.', 'Past one, a second crossing lifts off, and that is the giant.'),
          [T(60, 160, '$1-S$', 1, 'ink', 27), T(60, 205, 'you are outside', 1, 'dim', 19), T(60, 265, '$=\\;e^{-cS}$', 2, 'ink', 27), T(60, 310, 'no friend is inside', 2, 'dim', 19), T(60, 390, '$S = 1-e^{-cS}$', 3, 'gold', 31), T(868, 496, '$S$', 4, 'dim', 22), T(790, 160, '$y = S$', 4, 'blue', 21, 'r')],
          (g, q) => {
            const { on, at, sec, C, say } = q, c = mix(.5, 2.2, ease(at(4.6) / (sec(6.8) - sec(4.6)))), X = v => 460 + v * 380, Y = v => 480 - v * 350; fade(g, on(3.7), () => { q.line(g, 460, 480, 860, 480, C.axis, 2.2); q.line(g, 460, 480, 460, 115, C.axis, 2.2); say('0', 445, 496, C.dim, 18); say('1', X(1), 500, C.dim, 18); say('1', 445, Y(1), C.dim, 18); });
            const e = on(4, 1); if (e > 0) { q.line(g, X(0), Y(0), X(e), Y(e), C.blue, 4); g.save(); g.strokeStyle = C.gold; g.lineWidth = 5; g.beginPath(); for (let i = 0; i <= 60 * e; i++) { const s = i / 60; i ? g.lineTo(X(s), Y(1 - Math.exp(-c * s))) : g.moveTo(X(s), Y(0)); } g.stroke(); g.restore(); const s = share(c); disc(g, X(0), Y(0), 8, C.ink); if (s > .01) { q.line(g, X(s), Y(s), X(s), 480, C.lime, 2.6, [7, 6]); disc(g, X(s), Y(s), 11, C.lime, '#0c201a', 2); } say('c = ' + c.toFixed(1), 680, 400, C.gold, 28); say(s > .01 ? 'S = ' + s.toFixed(2) : 'S = 0', 680, 440, s > .01 ? C.lime : C.dim, 26); }
          }),
        { k: 'q', q: 'People have $3$ friends each on average, chosen at random. Which share is in the giant piece?', qn: 'People have three friends each on average, chosen at random. Which share is in the giant piece?',
          o: ['$67\\%$', '$94\\%$', '$95\\%$, from $1-e^{-3}$', '$100\\%$'], c: 1, a: '$S = 0.94$',
          w: ['Put it in: $1-e^{-3\\times0.94} = 0.940$. It fits itself', '$1-e^{-3} = 0.950$ is the share with a friend at all: the friend must be in the giant too', '$67\\%$ is $1-\\frac13$, the next question; $100\\%$ forgets people with no friends'],
          fig: [{ t: 'graph', x: 620, y: 150, w: 290, h: 270, xr: [0, 3.4], yr: [0, 1.05], fns: [{ f: '1', col: 'dim', dash: [6, 6] }], xt: [[1, '1'], [2, '2'], [3, '3']], yt: [[1, '1']] }, { t: 'path', pts: Array.from({ length: 49 }, (_, i) => { const c = 1 + i / 20; return [620 + c / 3.4 * 290, 420 - share(c + 1e-9) / 1.05 * 270]; }), col: 'gold', w: 4 }, T(765, 462, 'friends each', null, 'dim', 19, 'c'), T(765, 125, 'share in the giant', null, 'dim', 19, 'c')],
          an: 'Ninety four percent: put it into the equation, and it gives itself back. The tempting one is ninety five, which is the share of people who have a friend at all. But a friend is not enough: the friend must be in the giant as well.' },
        { k: 'draw', h: 'Six handshakes',
          items: [...['1', '100', '10 000', '1 million', '100 million', '10 billion'].flatMap((w, i) => { const r = 14 + i * 12, x = [75, 180, 310, 460, 635, 840][i], at = [0, 1, 1.5, 2.3, 2.6, 3][i], X = [75, 180, 310, 460, 635, 840]; return [...(i ? [{ t: 'arrow', x1: X[i - 1] + 8 + 14 + (i - 1) * 12, y1: 250, x2: x - r - 8, y2: 250, col: 'dim', at }] : []), { t: 'circle', x, y: 250, r, col: i > 4 ? 'lime' : 'gold', fill: i > 4 ? 'rgba(228,238,178,.3)' : 'rgba(232,189,98,.3)', at }, T(x, 355, w, at, i > 4 ? 'lime' : 'gold', 21, 'c')]; }), T(840, 395, 'more than all', 3, 'dim', 18, 'c'), T(480, 465, '$100^d = 8\\times10^9\\quad\\Rightarrow\\quad d = \\dfrac{\\ln(8\\times10^9)}{\\ln100} = 4.95$', 3.5, 'ink', 25, 'c')],
          n: N('Suppose everybody on Earth knows a hundred people, chosen at random.', 'One step reaches a hundred, and two steps ten thousand.', 'So when do you have all eight billion?', 'After five steps.', 'Real friends know each other, which wastes steps, but a few friendships far away repair that.') },
        fx('Stopping an epidemic',
          N('Now let the links be infections.', 'Each sick person infects three others: three, nine, twenty seven.', 'The giant piece is the outbreak.', 'So vaccinate, until most contacts end at somebody immune.', 'If a share v is immune, three becomes three times one minus v.', 'Push that below one, and every chain dies out.', 'For three, that takes more than two thirds.', 'For measles, about fifteen, it takes ninety three percent.'),
          [T(240, 462, 'nobody immune: $R_0 = 3$', 1, 'rose', 21, 'c'), T(710, 462, 'most are immune', 3, 'blue', 21, 'c'), T(480, 505, '$R_0(1-v)<1\\quad\\Rightarrow\\quad v>1-\\frac1{R_0}$', 5, 'lime', 24, 'c')],
          (g, q) => {
            const { on, at, sec, C } = q, Y = [135, 235, 335, 425], xs = (l, n, x0, w) => Array.from({ length: n }, (_, i) => x0 + (i + .5) * w / n), man = (x, y, r, c, sh) => { disc(g, x, y, r, c); if (sh) disc(g, x, y, r + 5, null, C.blue, 3); };
            const L = [1, 3, 9, 27].map((n, l) => xs(l, n, 45, 400)); for (let l = 0; l < 4; l++) { const k = on(l ? 1 + l * .25 : .4, .8); if (k <= 0) continue; if (l) L[l].forEach((x, i) => { const p = L[l - 1][Math.floor(i / 3)]; q.line(g, p, Y[l - 1], mix(p, x, k), mix(Y[l - 1], Y[l], k), 'rgba(246,165,138,.75)', 2.6); }); fade(g, l ? cl(k * 3 - 2) : k, () => L[l].forEach(x => man(x, Y[l], [15, 12, 9, 6][l], C.rose))); }
            // on the right each sick person still meets three, but only some can catch it
            const Q = [[[710, 1, -1]], [[580, 0, 0], [710, 1, 0], [840, 0, 0]], [[620, 0, 1], [710, 0, 1], [800, 1, 1]], [[710, 0, 2], [800, 0, 2], [890, 0, 2]]]; Q.forEach((row, l) => { const k = on(l ? 3 + l * .6 : 3, .8); if (k <= 0) return; row.forEach(([x, sick, p]) => { if (l) { const a = Q[l - 1][p]; q.line(g, a[0], Y[l - 1], mix(a[0], x, k), mix(Y[l - 1], Y[l], k), sick ? C.rose : 'rgba(140,200,255,.55)', sick ? 4 : 2.4); } fade(g, l ? cl(k * 3 - 2) : k, () => man(x, Y[l], l ? 12 : 15, sick ? C.rose : C.blue, !sick)); }); });
            fade(g, on(5) * (.6 + .4 * Math.sin(at(5) * 4)), () => [710, 800, 890].forEach(x => disc(g, x, Y[3], 23, null, C.lime, 3)));
          }),
        { k: 'q', q: 'A disease has $R_0 = 4$. Which share must be immune to stop it?', qn: 'A disease infects four others per sick person. Which share must be immune to stop it?',
          o: ['more than $25\\%$', 'more than $75\\%$', 'more than $80\\%$', 'everybody'], c: 1, a: 'More than $75\\%$',
          w: ['$4(1-v)<1$ gives $v>1-\\frac14 = 0.75$', '$25\\%$ is $\\frac1{R_0}$: the share who may stay unprotected', '$80\\%$ belongs to $R_0 = 5$; "everybody" forgets that chains only need to shrink'],
          fig: [{ t: 'people', x: 620, y: 190, n: 32, per: 8, gap: 38, size: 28, mark: 24, col: 'blue', off: '#f6a58a' }, T(755, 405, '$1-\\frac14$ immune', null, 'blue', 22, 'c')],
          an: 'More than seventy five percent. Four times one minus v must be below one. Twenty five percent turns it round: that is the share who may stay unprotected, such as newborn babies, and the others stand round them like a wall.' },
      ] },

      { t: 'How much fits through?', sub: 'Flows', s: [
        fx('Pour it in',
          N('From chance to pipes.', 'Water goes from s to t, each pipe has a capacity, and nothing may pile up on the way.', 'How much can you get through?', 'Along s A C t the tightest pipe takes six, so send six.', 'Along s A D t, send four more.', 'Along s B D t, five.', "That's fifteen, and no free path is left.", 'But is stuck the same as best?'),
          [T(480, 510, 'value:', 3, 'dim', 23, 'r')],
          (g, q) => {
            const { on, C, say } = q, a = 6 * on(3.3, 1.4), b = 4 * on(4.2, 1.2), c = 5 * on(5.2, 1.2), F = [a + b, c, 0, a, b, c, a, b + c]; water(g, q, F); fade(g, on(3), () => say(String(Math.round(a + b + c)), 515, 509, on(6) > .5 ? C.gold : C.ink, 34)); fade(g, on(6.9), () => say('best?', 620, 509, C.rose, 26));
          }),
        fx('Take it back',
          N('Not always.', 'Here every pipe takes one, and somebody sent one unit down the middle.', 'Every path from s to t is blocked, so the value is stuck at one.', 'But s to B is free.', 'At B, ask the unit from A to turn back, and use its place.', 'At A, that unit goes on to t by the other pipe.', 'Now two get through.', 'So a step backwards along a pipe means: send less there.', 'With that step allowed, no early mistake can hurt you.'),
          [T(620, 170, 'every capacity: $1$', 1, 'dim', 21), T(620, 250, 'value $1$', 2, 'gold', 26), T(620, 310, '$s\\to B$: free', 3, 'lime', 23), T(620, 355, '$B\\to A$: backwards', 4, 'rose', 23), T(620, 400, '$A\\to t$: free', 5, 'lime', 23), T(620, 470, 'value $2$', 6, 'lime', 32)],
          (g, q) => {
            const { on, at, C } = q, P = { s: [90, 310], A: [310, 165], B: [310, 455], t: [530, 310] }, k = on(6, 1.2), E = [['s', 'A', 1], ['A', 'B', 1 - k], ['B', 't', 1], ['s', 'B', k], ['A', 't', k]];
            E.forEach(([a, b, f], i) => { pipe(g, q, P[a], P[b], 7, f * 7, null, null, on(.2 + i * .1)); }); const way = [['s', 'B', 3, C.lime], ['B', 'A', 4, C.rose], ['A', 't', 5, C.lime]]; way.forEach(([a, b, z, c]) => { const e = on(z, 1) * (1 - on(6.3)); if (e <= 0) return; const p = P[a], r = P[b], L = Math.hypot(r[0] - p[0], r[1] - p[1]), nx = -(r[1] - p[1]) / L * 24, ny = (r[0] - p[0]) / L * 24, s = a === 's' ? 1 : a === 'B' ? -1 : -1; fade(g, Math.min(1, e * 2), () => q.arrow(g, mix(p[0], r[0], .14) + nx * s, mix(p[1], r[1], .14) + ny * s, mix(p[0], r[0], .14 + .7 * e) + nx * s, mix(p[1], r[1], .14 + .7 * e) + ny * s, c, 5, 1, 15)); });
            Object.keys(P).forEach(n => knot(g, q, n, P[n]));
          }),
      ] },

      { t: 'The bottleneck', sub: 'Largest flow = smallest cut', s: [
        fx('Nothing beats a cut',
          N('To prove that nothing is better, draw a fence.', 'Put s on one side and t on the other, and add up the pipes that lead across.', 'Fence off s alone: ten plus eight, eighteen.', 'Fence off t alone: nine plus ten, nineteen.', 'All the water must cross every fence, so each one is a limit.', 'Here is a better one: six, four and five.', "That's fifteen, and we already have fifteen.", 'The flow and the fence prove each other perfect.'),
          [T(480, 512, 'flow $\\le$ every cut', 4, 'dim', 23, 'c')],
          (g, q) => {
            const { on, at, sec, C, say } = q, key = [[1.6, 250, '10 + 8 = 18'], [3, 745, '9 + 10 = 19'], [5, 470, '6 + 4 + 5 = 15']]; let x = 250, j = 0; key.forEach((e, i) => { if (at(e[0]) > 0) { x = mix(x, e[1], i ? on(e[0], 1.1) : 1); j = i; } }); const lit = [[0, 1], [6, 7], [3, 4, 5]][j], col = {}; if (at(2) > 0) lit.forEach(i => col[i] = '#f6a58a');
            water(g, q, FULL, { cap: 1, col }); fade(g, on(1), () => { q.line(g, x, 134, x, 488, C.red, 4, [13, 9]); }); if (at(2) > 0) fade(g, on(key[j][0] + (j ? .3 : .4)), () => say(key[j][2], j === 0 ? 250 : j === 1 ? 745 : 470, 112, C.red, 26)); fade(g, on(6), () => say('= 15', 690, 511, C.lime, 30));
          }),
        fx('Why they always meet',
          N('And this always works.', 'Take a largest flow, and start walking from s.', 'You may go along a pipe with room to spare, or backwards along one that carries something.', 'To B: eight fit, five flow, so yes.', 'To A: full, so no, and B to D is full as well.', 'You can never get to t, or you could push more through.', 'So fence off the places you did get to.', 'Every pipe out of there is full, and every pipe into it is empty.', 'So that fence equals the flow: ten plus five.'),
          [T(390, 510, 'largest flow $=$ smallest cut', 8, 'lime', 26, 'c')],
          (g, q) => {
            const { on, at, C, say } = q, got = { s: at(1) > 0 ? C.lime : null, B: at(3.4) > 0 ? C.lime : null }, lit = {}, col = {}; if (at(4) > 0) { col[0] = '#f6a58a'; if (at(4.4) > 0) col[5] = '#f6a58a'; }
            fade(g, on(6), () => blob(g, [AT.s, AT.B, AT.B], C.lime, .2)); if (at(3) > 0) col[1] = '#e4eeb2'; water(g, q, FULL, { col, knot: got }); fade(g, on(7.5), () => { say('empty', 262, 340, C.lime, 20); });
            fade(g, on(4) * (1 - on(6) * 0), () => say('full', 105, 222, C.rose, 21)); fade(g, on(4.5), () => say('full', 480, 465, C.rose, 21)); fade(g, on(8), () => { say('10 + 5 = 15', 790, 511, C.gold, 26); });
          }),
        { k: 'q', q: 'The numbers are capacities. What is the largest flow from $s$ to $t$?', qn: 'The numbers on the board are capacities. What is the largest flow from s to t?',
          o: ['$10$', '$7$', '$5$', '$3$'], c: 2, a: 'The largest flow is $5$',
          w: ['$3$ along $sABt$ and $2$ along $sACt$', 'The cut $A\\to B$ and $C\\to t$ has $3+2 = 5$', '$10$ looks at the ends, $7$ at what leaves $A$; $3$ uses one path only'],
          fig: still(QN, [['s', 'A', 10, 0, -22], ['A', 'B', 3, -18, -16], ['A', 'C', 4, -18, 16], ['B', 't', 8, 18, -16], ['C', 't', 2, 18, 16]]),
          an: 'Five: three along the top, two along the bottom. The proof is the cut through A B and C t, three plus two. Ten only looks at the ends, seven at what leaves A, and three forgets the second path. A bottleneck need not stand in a straight line.' },
      ] },

      { t: 'Everything is a flow', sub: 'Teams, jobs, pictures and the exam', s: [
        fx('Jobs and pictures',
          N('Once you have this, you see it everywhere.', 'People and jobs: give every line capacity one, and a flow of whole numbers hands out jobs.', 'Blocked roads: the fewest you must block equals the number of separate ways through.', 'And pictures: every dot is a knot, and neighbours that look alike share a wide pipe.', 'The cheapest cut then runs round your head.', 'In nineteen fifty five, a secret American report used it on the Soviet railways, and it was the cut they wanted.'),
          [T(690, 480, 'the smallest cut finds the outline', 4, 'lime', 20, 'c')],
          (g, q) => {
            const { on, at, C } = q, y = i => 165 + i * 85, M = [1, 0, 3, 2], X = [[0, 0], [0, 1], [1, 0], [2, 1], [2, 3], [3, 2], [3, 3]], s = [48, 292], t = [388, 292], L = 145, W = 290; const k = on(1.5), dots = pts => { const z = (q.t * .32) % 1 * 3, i = Math.floor(z), f = z - i; disc(g, mix(pts[i][0], pts[i + 1][0], f), mix(pts[i][1], pts[i + 1][1], f), 6, C.ink); };
            fade(g, on(1) * mix(1, .45, on(3)), () => { g.translate(260 * (1 - on(2.6, 1.2)), 0); q.say('jobs, one each', 218, 480, C.dim, 21); for (let i = 0; i < 4; i++) { q.line(g, ...s, L, y(i), k > 0 ? C.blue : C.dim, 4); q.line(g, W, y(i), ...t, k > 0 ? C.blue : C.dim, 4); } X.forEach(([a, b]) => q.line(g, L, y(a), W, y(b), M[a] === b && k > .5 ? C.gold : 'rgba(228,238,178,.35)', M[a] === b && k > .5 ? 5 : 2.4)); if (k > .9) M.forEach((b, a) => dots([s, [L, y(a)], [W, y(b)], t])); for (let i = 0; i < 4; i++) { disc(g, L, y(i), 19, '#14382f', C.gold, 3); disc(g, L, y(i) - 5, 5, C.gold2); g.fillStyle = C.gold2; g.beginPath(); g.arc(L, y(i) + 11, 9, PI, 0); g.closePath(); g.fill(); g.fillStyle = '#14382f'; g.strokeStyle = C.blue; g.lineWidth = 3; g.beginPath(); g.rect(W - 17, y(i) - 17, 34, 34); g.fill(); g.stroke(); } disc(g, ...s, 15, '#14382f', C.ink, 3); disc(g, ...t, 15, '#14382f', C.ink, 3); q.say('s', s[0], s[1] + 1, C.ink, 19); q.say('t', t[0], t[1] + 1, C.ink, 19); });
            const n = 16, h = 13, z = 26, x0 = 480, y0 = 118, inn = (r, c) => { const u = (c - 7.5) / 3.6, v = (r - 4) / 3.9; return u * u + v * v < 1 || (r >= 9 && Math.abs(c - 7.5) < 3 + (r - 8) * 1.1) || (r > 6 && r < 10 && Math.abs(c - 7.5) < 2); }, e = on(3), hh = (r, c) => ((r * 37 + c * 91) % 17) / 17;
            fade(g, e, () => { for (let r = 0; r < h; r++) for (let c = 0; c < n; c++) { const a = hh(r, c), i = inn(r, c); g.fillStyle = i ? `rgb(${215 + a * 25 | 0},${150 + a * 30 | 0},${95 + a * 20 | 0})` : `rgb(${38 + a * 22 | 0},${86 + a * 24 | 0},${104 + a * 26 | 0})`; g.fillRect(x0 + c * z + 1, y0 + r * z + 1, z - 2, z - 2); } const p = on(3.5); for (let r = 0; r < h; r++) for (let c = 0; c < n; c++) { if (c < n - 1 && inn(r, c) === inn(r, c + 1)) q.line(g, x0 + c * z + 13, y0 + r * z + 13, x0 + c * z + 39, y0 + r * z + 13, `rgba(240,244,232,${.3 * p})`, 3); if (r < h - 1 && inn(r, c) === inn(r + 1, c)) q.line(g, x0 + c * z + 13, y0 + r * z + 13, x0 + c * z + 13, y0 + r * z + 39, `rgba(240,244,232,${.3 * p})`, 3); } });
            const cut = []; for (let r = 0; r < h; r++) for (let c = 0; c < n; c++) { if (c < n - 1 && inn(r, c) !== inn(r, c + 1)) cut.push([c + 1, r, c + 1, r + 1]); if (r < h - 1 && inn(r, c) !== inn(r + 1, c)) cut.push([c, r + 1, c + 1, r + 1]); } const m = cl(at(4) / 1.8) * cut.length; cut.sort((a, b) => Math.atan2(a[1] - 6, a[0] - 8) - Math.atan2(b[1] - 6, b[0] - 8)).forEach((d, i) => { if (i < m) q.line(g, x0 + d[0] * z, y0 + d[1] * z, x0 + d[2] * z, y0 + d[3] * z, C.red, 5); });
          }),
        { k: 'calc', h: 'Is my team out?', q: 'Your team $A$ has finished, with $40$ wins. $B$ has $38$, $C$ has $39$, $D$ has $38$. Left to play: $B$–$C$ four times, $B$–$D$ once. Every game has a winner. Can $A$ still be first, or share first place?',
          qn: 'Your team, A, has finished with forty wins. B has thirty eight, C thirty nine, D thirty eight. B still plays C four times, and D once, and every game has a winner. Can A still be first, or share first place?',
          fig: still(TN, [['s', 'X', 4, -18, -14, 1], ['s', 'Y', 1, -18, 16, 1], ['X', 'B', '', 0, 0, 1], ['X', 'C', '', 0, 0, 1], ['Y', 'B', '', 0, 0, 1], ['Y', 'D', '', 0, 0, 1], ['B', 't', 2, 18, -16, 1], ['C', 't', 1, -4, -17, 1], ['D', 't', 2, 18, 18, 1]].map(e => e[2] === '' ? [e[0], e[1], '\\,', 0, 0, e[5], 'dim'] : e), 23, 1).concat([S({ t: 'circle', x: 876, y: 209, r: 17, col: 'rose' }, 3), S({ t: 'circle', x: 855, y: 273, r: 17, col: 'rose' }, 3), S({ t: 'circle', x: 623, y: 356, r: 17, col: 'rose' }, 3), S(T(750, 480, 'games $\\;\\to\\;$ winners', null, 'dim', 19, 'c'), 1), T(750, 105, 'wins: $A$ 40, $B$ 38, $C$ 39, $D$ 38', null, 'gold', 19, 'c')]),
          steps: [
            { s: '$B$ may win $2$ more, $C$ one, $D$ two: room for $5$', why: 'nobody may pass $40$', n: 'Nobody may pass forty. So B may win two more, C one, and D two. Room for five wins, and five games. Looks fine!' },
            { s: 'Flow: source $\\to$ games $\\to$ winners $\\to$ sink. $A$ survives if it reaches $5$', why: 'each unit is one game won by somebody', n: 'Make it a flow. Each unit is one game, which goes to its winner, and then to the sink. A survives only if all five games fit.' },
            { s: 'The four $B$–$C$ games must end in $B$ or $C$: room for $2+1 = 3$', why: '$D$ cannot take them', n: 'But the four games between B and C must be won by B or by C, and those two have room for three.' },
            { s: 'Cut: $2+1+1 = 4<5$. $A$ is out', why: '$B\\to t$, $C\\to t$, source $\\to BD$', n: 'The cut is two, plus one, plus one: four. Five games will not fit, so your team is out. Adding up the totals said yes, and the bottleneck says no.' } ] },
        { k: 'tip', oly: true, h: 'Separate ways',
          p: 'Menger, 1927: the smallest number of roads whose loss cuts $s$ off from $t$ equals the largest number of ways from $s$ to $t$ that share no road. Give each road capacity $1$: max flow $=$ min cut. Opposite corners of a cube: $3$ and $3$.',
          n: N('For the Olympiad, keep this version.', 'Give every road capacity one.', 'Then the largest number of ways that share no road equals the smallest number of roads that cut you off.', 'Opposite corners of a cube: three ways, and three edges to block.') },
        { k: 'xq', ctx: 'The numbers in the network are capacities.',
          ctxn: 'A network has the capacities you see on the board.',
          fig: still(XN, [['s', 'A', 4, -16, -16], ['s', 'B', 6, -16, 18], ['A', 'C', 5, 0, -20], ['B', 'C', 2, -16, -14], ['B', 'D', 3, 0, 22], ['C', 't', 5, 16, -16], ['D', 't', 7, 16, 18]]),
          parts: [
            { q: 'Find a flow of value $8$.', qn: 'Find a flow of value eight.', m: 3,
              a: ['M1 $4$ along $s\\,A\\,C\\,t$', 'M1 $1$ along $s\\,B\\,C\\,t$: now $C\\to t$ is full', 'A1 $3$ along $s\\,B\\,D\\,t$; value $4+1+3 = 8$'],
              an: 'Four along the top, then one from B up to C, which fills the last pipe. Three more go along the bottom.' },
            { q: 'Prove that it is the largest.', qn: 'Prove that it is the largest.', m: 2,
              a: ['M1 The cut with $s,A,B,C$ on one side is crossed by $C\\to t$ and $B\\to D$', 'A1 Capacity $5+3 = 8$, and no flow exceeds a cut'],
              w: 'Count only pipes that lead from the side of $s$ to the side of $t$.',
              an: 'Cut C to t and B to D: five plus three is eight, and no flow beats a cut. Without the cut, your flow is only a claim. And never add a pipe that crosses backwards.' },
            { q: '$D\\to t$ is widened to $20$. Find the new largest flow.', qn: 'The pipe from D to t is widened to twenty. What is the new largest flow?', m: 2,
              a: ['M1 The cut of capacity $8$ does not contain $D\\to t$', 'A1 Still $8$'],
              an: 'Still eight. That pipe is not in the bottleneck, so the same cut stands. Only a pipe that lies in every smallest cut is worth your money.' } ] },
        { k: 'sum', p: ['Mean $m$: some case gives at least $m$', 'Expected number of bad things below $1$: some case has none', 'A giant appears when the mean number of friends passes $1$: $S = 1-e^{-cS}$', 'To stop an epidemic: $v>1-\\dfrac1{R_0}$', 'Largest flow $=$ smallest cut. Show both'],
          n: N("OK, let's put it together.", 'Some case is at least the average.', 'Fewer than one bad thing on average, and some case has none.', 'A network hangs together once people have more than one friend each, and an epidemic stops below one.', 'And for a flow, always show the cut that matches it.') },
      ] },
    ],
  });
})();
