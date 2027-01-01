// Topology, topic 1 — Shapes made of rubber. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the glued pair a blue, the pair b rose, the thing in question gold, answers lime.
(function () {
  const TAU = Math.PI * 2, PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const RGB = { gold: [232, 189, 98], blue: [126, 186, 245], rose: [240, 150, 124], green: [140, 212, 166], violet: [190, 166, 250], ink: [236, 238, 228], paper: [238, 222, 186], red: [214, 92, 84], lime: [214, 228, 140] };
  const mixc = (a, b, k) => a.map((v, i) => mix(v, b[i], k)), css = (c, k) => `rgb(${c.map(v => Math.round(v * k)).join(',')})`;

  /* ---------- space: a camera, a surface cut into small quads, painted from the back to the front ---------- */
  const cam = (yaw, pit, s, X, Y) => { const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pit), sp = Math.sin(pit); return p => { const a = p[0] * cy - p[1] * sy, b = p[0] * sy + p[1] * cy; return [X + s * a, Y - s * (p[2] * cp + b * sp), s * (b * cp - p[2] * sp)]; }; };
  const shade = (A, B, D) => { const u = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], v = [D[0] - A[0], D[1] - A[1], D[2] - A[2]], n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], l = Math.hypot(...n) || 1, s = n[2] > 0 ? -1 : 1; return .5 + .5 * cl(s * (-.38 * n[0] - .5 * n[1] - .78 * n[2]) / l); };
  const face = (L, Q, c, op, edge) => { const z = Q.reduce((s, q) => s + q[2], 0) / Q.length, k = shade(Q[0], Q[1], Q[Q.length - 1]); L.push({ z, d(g) { g.beginPath(); Q.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); const f = css(c, k); if (op) { g.save(); g.globalAlpha *= op; } g.fillStyle = f; g.fill(); if (op) g.restore(); else { g.strokeStyle = edge || f; g.lineWidth = edge ? 2.4 : 1; g.lineJoin = 'round'; g.stroke(); } } }); };
  function surf(L, P, f, u0, u1, v0, v1, nu, nv, c, op) { const G = []; for (let i = 0; i <= nu; i++) { const r = []; for (let j = 0; j <= nv; j++) r.push(P(f(mix(u0, u1, i / nu), mix(v0, v1, j / nv), i / nu))); G.push(r); } for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) face(L, [G[i][j], G[i + 1][j], G[i + 1][j + 1], G[i][j + 1]], typeof c === 'function' ? c((i + .5) / nu, (j + .5) / nv) : c, op); }
  const wire = (L, P, pts, c, w, lift) => { const q = pts.map(P); for (let i = 1; i < q.length; i++) { const a = q[i - 1], b = q[i]; L.push({ z: (a[2] + b[2]) / 2 - (lift == null ? 16 : lift), d(g) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }); } };
  const paint = (g, L) => L.sort((a, b) => b.z - a.z).forEach(x => x.d(g));

  /* ---------- a strip of paper: kb bends it into a ring, kt gives it half a twist; u from 0 to 2 follows one edge round twice ---------- */
  const strip = (u, v, kb, kt) => { if (u > 1) { u -= 1; v = -v; } const f = (u - .5) * TAU * kb, w = (u - .5) * PI * kt, x = kb < 1e-3 ? (u - .5) * TAU : Math.sin(f) / kb, y = kb < 1e-3 ? 0 : (1 - Math.cos(f)) / kb - kb, c = Math.cos(w) * v; return [x + Math.sin(f) * c, y - Math.cos(f) * c, Math.sin(w) * v]; };
  function scissors(g, x, y, a, open, C) { g.save(); g.translate(x, y); g.rotate(a); [1, -1].forEach(s => { g.save(); g.rotate(s * open); g.fillStyle = '#dfe7e2'; g.beginPath(); g.moveTo(34, 0); g.lineTo(-14, -4.5 * s); g.lineTo(-14, 4 * s); g.closePath(); g.fill(); g.strokeStyle = C.rose; g.lineWidth = 5; g.beginPath(); g.ellipse(-29, 9 * s, 15, 9, 0, 0, TAU); g.stroke(); g.restore(); }); g.fillStyle = '#26352e'; g.beginPath(); g.arc(-4, 0, 3, 0, TAU); g.fill(); g.restore(); }

  /* ---------- solids: the corners are given, the faces are found ---------- */
  const PH = (1 + Math.sqrt(5)) / 2, sg = [1, -1], cyc3 = ([a, b, c]) => [[a, b, c], [b, c, a], [c, a, b]], unit = p => { const l = Math.hypot(...p); return p.map(x => x / l); };
  const ICO = sg.flatMap(a => sg.flatMap(b => cyc3([0, a, b * PH]))), DOD = sg.flatMap(a => sg.flatMap(b => sg.map(c => [a, b, c]))).concat(sg.flatMap(a => sg.flatMap(b => cyc3([0, a / PH, b * PH]))));
  const SOL = { tetra: [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]], cube: sg.flatMap(a => sg.flatMap(b => sg.map(c => [a, b, c]))), octa: [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], dode: DOD, ico: ICO, ball: [] };
  ICO.forEach(a => ICO.forEach(b => { if (a !== b && Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - 2) < 1e-6) SOL.ball.push(a.map((x, i) => (2 * x + b[i]) / 3)); }));
  function hull(V) {
    V = V.map(p => p); const n = V.length, F = [], seen = new Set();
    for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) {
      const a = V[i], u = V[j].map((x, m) => x - a[m]), v = V[k].map((x, m) => x - a[m]), N = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], d = N[0] * a[0] + N[1] * a[1] + N[2] * a[2]; if (Math.hypot(...N) < 1e-9 || Math.abs(d) < 1e-9) continue;
      const on = []; let ok = true; for (let m = 0; m < n && ok; m++) { const e = (N[0] * V[m][0] + N[1] * V[m][1] + N[2] * V[m][2] - d) * Math.sign(d); if (e > 1e-7) ok = false; else if (e > -1e-7) on.push(m); } if (!ok) continue; const key = on.join(); if (seen.has(key)) continue; seen.add(key);
      const c = [0, 1, 2].map(m => on.reduce((s, q) => s + V[q][m], 0) / on.length), e1 = unit(V[on[0]].map((x, m) => x - c[m])), M = unit(N), e2 = [M[1] * e1[2] - M[2] * e1[1], M[2] * e1[0] - M[0] * e1[2], M[0] * e1[1] - M[1] * e1[0]], A = q => { const w = V[q].map((x, m) => x - c[m]); return Math.atan2(w[0] * e2[0] + w[1] * e2[1] + w[2] * e2[2], w[0] * e1[0] + w[1] * e1[1] + w[2] * e1[2]); };
      F.push(on.sort((p, q) => A(p) - A(q)));
    } return F;
  }
  const HULL = {}, faces = k => HULL[k] || (HULL[k] = hull(SOL[k]));
  function solid(g, P, k, c, s) { const V = SOL[k], R = Math.hypot(...V[0]) / (s || 1), L = []; faces(k).forEach(f => face(L, f.map(i => P(V[i].map(x => x / R))), typeof c === 'function' ? c(f) : c, 0, '#14241d')); paint(g, L); }
  // the football beside a worked example: only the faces you can see, as flat shapes
  const BALL = (() => { const P = cam(.35, .33, 128, 758, 300), V = SOL.ball, R = Math.hypot(...V[0]); return faces('ball').map(f => ({ n: f.length, q: f.map(i => P(V[i].map(x => x / R))) })).filter(o => o.q.reduce((s, q) => s + q[2], 0) < -60).map(o => ({ t: 'path', pts: o.q.map(q => [q[0], q[1]]), close: true, fill: o.n === 5 ? 'gold' : '#20463a', col: o.n === 5 ? 'gold2' : 'dim', w: 2 })); })();

  /* ---------- seven countries on a ring: hexagons with the plane rolled up along (1, 2) and (3, −1) ---------- */
  const HC = ['gold', 'blue', 'rose', 'green', 'violet', 'ink', 'red'], R3 = Math.sqrt(3), hx = (q, r) => [q + r / 2, r * R3 / 2], HK = i => [Math.cos(PI / 6 + i * PI / 3) / R3, Math.sin(PI / 6 + i * PI / 3) / R3];
  const ST = ([x, y]) => { const a = [2, R3], b = [2.5, -R3 / 2], d = a[0] * b[1] - a[1] * b[0]; return [(x * b[1] - y * b[0]) / d, (a[0] * y - a[1] * x) / d]; }, ringPt = ([s, t]) => { const a = TAU * s, b = TAU * t, r = 1 + .46 * Math.cos(b); return [r * Math.cos(a), r * Math.sin(a), .46 * Math.sin(b)]; };
  function sevenRing(P) { const L = [], n = 6; for (let c = 0; c < 7; c++) for (let i = 0; i < 6; i++) { const A = HK(i), B = HK(i + 1), at = (p, q) => ringPt(ST([c + (A[0] * p + B[0] * q) / n, (A[1] * p + B[1] * q) / n])); for (let p = 0; p < n; p++) for (let q = 0; p + q < n; q++) { face(L, [at(p, q), at(p + 1, q), at(p, q + 1)].map(P), RGB[HC[c]]); if (p + q < n - 1) face(L, [at(p + 1, q), at(p + 1, q + 1), at(p, q + 1)].map(P), RGB[HC[c]]); } wire(L, P, Array.from({ length: 9 }, (_, k) => ringPt(ST([c + mix(A[0], B[0], k / 8), mix(A[1], B[1], k / 8)]))), '#14241d', 3.4, 15); } return L; }

  /* ---------- the Klein bottle, in the shape glass blowers make ---------- */
  const klein = (u, v) => { const c = Math.cos(u), s = Math.sin(u), C = Math.cos(v), c2 = c * c, c3 = c2 * c, c4 = c2 * c2, c5 = c4 * c, c6 = c4 * c2, c7 = c6 * c; return [-2 / 15 * c * (3 * C - 30 * s + 90 * c4 * s - 60 * c6 * s + 5 * c * C * s), 2 / 15 * (3 + 5 * c * s) * Math.sin(v), -2 + 1 / 15 * s * (3 * C - 3 * c2 * C - 48 * c4 * C + 48 * c6 * C - 60 * s + 5 * c * C * s - 5 * c3 * C * s - 80 * c5 * C * s + 80 * c7 * C * s) + 4]; };
  // a square whose sides carry arrows
  const sides = (g, K, x, y, w, h, a, b, ka, kb) => { const C = K.C, ar = (x1, y1, x2, y2, c) => { K.line(g, x1, y1, x2, y2, c, 5); K.head(g, x1, y1, mix(x1, x2, .6), mix(y1, y2, .6), c, 19); }; if (ka > 0) fade(g, ka, () => { ar(x, y + h, x, y, C.blue); a > 0 ? ar(x + w, y + h, x + w, y, C.blue) : ar(x + w, y, x + w, y + h, C.blue); }); if (kb > 0) fade(g, kb, () => { ar(x, y, x + w, y, C.rose); b > 0 ? ar(x, y + h, x + w, y + h, C.rose) : ar(x + w, y + h, x, y + h, C.rose); }); };
  const qb = (A, B, M, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; return [a * A[0] + b * M[0] + c * B[0], a * A[1] + b * M[1] + c * B[1]]; });
  const KN = [[760, 150], [760, 470], [650, 310], [880, 310]], KB = [[0, 2, [665, 215]], [0, 2, [745, 245]], [1, 2, [665, 405]], [1, 2, [745, 375]], [0, 3, [850, 205]], [1, 3, [850, 415]], [2, 3, [765, 310]]];
  const HEXP = i => [760 + 125 * Math.cos(PI * 2 / 3 - i * PI / 3), 300 - 125 * Math.sin(PI * 2 / 3 - i * PI / 3)];   // corner i of the six-sided gluing plan, clockwise

  BVL.add('to-t1', {
    title: 'Shapes made of rubber',
    intro: 'Stretch it, squeeze it, crumple it: one number stays the same. It fixes how many pentagons a football has, says why a ring is not a ball, and together with one yes-or-no question it names every closed surface there is.',
    chapters: [
      { t: 'One strip, one pair of scissors', sub: 'Guess before you cut', s: [
        fx('Cut it all the way round',
          "Take a strip of paper. Give it half a twist, and tape the ends together. Now cut along the middle, all the way round, until the scissors are home. How many pieces will you be holding? Most people say two. Well, here they go. Once round, and they're back. Now pull it apart. One piece. Follow the dot: it's a single band, twice as long as before.",
          [T(480, 505, 'How many pieces?', 3, 'gold', 27, 'c'), T(480, 512, 'one band, twice as long', 9, 'lime', 27, 'c')].map((x, i) => i ? x : Object.assign(x, { until: 5 })),
          (g, q) => {
            const { C, K, at, on } = q, kt = on(1, 1.6), kb = ease((at(1) - .9) / 2), cut = cl(at(5) / Math.max(1, at(5) - at(6) + 1.2)), open = on(7, 2), one = on(8, 1), s = mix(128, 166 - 24 * open, kb), P = cam(-.25 * kb + .1 * Math.max(0, at(7)) * kb, mix(1.15, .72, kb), s, 480, mix(300, 300 - 14 * open, kb)), L = [];
            const n = 76, w = mix(.42, .36, open); [1, -1].forEach(d => { for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n, um = a + .5 / n, done = ((um + .5) % 1) < cut, v0 = done ? mix(.025, .24, open) : 0, c = mixc(RGB.paper, mixc(RGB.gold, RGB.blue, .5 - .5 * Math.cos(PI * (um + (d < 0 ? 1 : 0)))), one);
              for (let j = 0; j < 3; j++) face(L, [[a, j], [b, j], [b, j + 1], [a, j + 1]].map(([x, y]) => P(strip(x, d * (v0 + w * y / 3), kb, kt))), c); } });
            if (at(2) > 0 && cut < 1) wire(L, P, Array.from({ length: 81 }, (_, i) => strip((.5 + cut + (1 - cut) * i / 80) % 1, 0, kb, kt)), '#8a5a3c', 2.4, 34); paint(g, L);
            if (at(4) > 0 && at(6) < 1.2) { const u = (.5 + cut) % 1, a = P(strip(u, 0, 1, 1)), b = P(strip((u + .012) % 1, 0, 1, 1)); fade(g, on(4) * (1 - ease((at(6) - .5) / .6)), () => scissors(g, a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]), .12 + .16 * Math.abs(Math.sin(q.t * 7)), C)); }
            if (at(9) > 0) { const u = (at(9) * .42) % 2; for (let i = 14; i >= 0; i--) { const z = P(strip((u - i * .012 + 2) % 2, .42, 1, 1)); fade(g, i ? .5 - i * .03 : 1, () => K.dot(g, z[0], z[1], i ? 4 : 10, i ? C.rose : '#fff')); } }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why that strip stays in one piece', 'Use $V-E+F$ to settle questions about footballs and maps', 'Glue a square into a ring, or into something stranger', 'Name any closed surface from two facts'],
          n: "By the end you'll know why. And you'll be able to name any closed surface from just two facts about it: one number, and one yes or no." },
      ] },

      { t: 'Where measuring stops', sub: 'Seven bridges', s: [
        fx('Seven bridges, four dots',
          "Königsberg, seventeen thirty six. One river, four pieces of land, seven bridges. Can you walk over every bridge exactly once? How long a bridge is makes no difference. Nor does the shape of the island. So shrink each piece of land to a dot, and let the bridges be lines. All that's left is what's joined to what. Now count the bridges at each dot. Five, three, three, three.",
          [],
          (g, q) => {
            const { C, K, on } = q, e = ease(q.at(5) / 2.4), D = [[480, 150], [480, 490], [300, 320], [700, 320]], wav = (y, d) => Array.from({ length: 41 }, (_, i) => [80 + 20 * i, y + d * Math.sin(i * .55) * 7]);
            const land = [wav(196, 1).concat([[880, 108], [80, 108]]), wav(446, -1).concat([[880, 530], [80, 530]]), Array.from({ length: 48 }, (_, i) => { const a = TAU * i / 48; return [300 + 150 * Math.cos(a), 320 + 58 * Math.sin(a) + 7 * Math.sin(3 * a)]; }), Array.from({ length: 48 }, (_, i) => { const a = TAU * i / 48; return [735 + 145 * Math.cos(a) * (1 + .05 * Math.sin(4 * a)), 320 + 66 * Math.sin(a)]; })];
            fade(g, 1 - e, () => { g.fillStyle = '#17465a'; g.fillRect(80, 108, 800, 422); }); const a1 = on(1, .8);
            land.forEach((p, i) => { g.beginPath(); p.forEach(([x, y], j) => { const X = mix(x, D[i][0], e), Y = mix(y, D[i][1], e); j ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.closePath(); g.fillStyle = '#39664a'; g.fill(); g.strokeStyle = C.green; g.lineWidth = 2; g.stroke(); });
            const B = [[0, 2, 235, 186, 268, [330, 190]], [0, 2, 365, 192, 268, [420, 260]], [1, 2, 235, 452, 372, [330, 450]], [1, 2, 365, 448, 372, [420, 380]], [0, 3, 735, 192, 262, [640, 200]], [1, 3, 735, 452, 378, [640, 440]], [2, 3, 0, 0, 0, [500, 320]]];
            B.forEach(([a, b, x, y1, y2, M], i) => { const A0 = i < 6 ? [x, y1] : [444, 320], B0 = i < 6 ? [x, y2] : [596, 320], m0 = [(A0[0] + B0[0]) / 2, (A0[1] + B0[1]) / 2], f = (p, r) => [mix(p[0], r[0], e), mix(p[1], r[1], e)], pts = qb(f(A0, D[a]), f(B0, D[b]), f(m0, M)), k = cl(q.at(1) / 1.2 * 2 - i / 7); if (k > 0) { K.poly(g, pts, k, '#3a2c16', mix(15, 0, e)); K.poly(g, pts, k, C.gold, mix(10, 4.5, e)); } });
            fade(g, e, () => D.forEach(([x, y]) => K.dot(g, x, y, 17, C.green))); [[2, '5', -44, 0], [0, '3', -50, -4], [3, '3', 44, 0], [1, '3', -50, 4]].forEach(([i, s, dx, dy], j) => fade(g, ease((q.at(8) + .2 - j * .38) / .35), () => q.say(s, D[i][0] + dx, D[i][1] + dy, C.rose, 42)));
          }),
        fx('One in, one out',
          "Why count? Because walking through a place uses up two bridges: one in, one out. Come back, and there go two more. So they go in pairs, and with an odd number, one is left over. That's fine where you start, or where you stop. But that makes two odd places at most. Here all four are odd. So there's no such walk, and nobody has to try.",
          [T(545, 190, 'even: walk in, walk out', 2, 'gold', 23), T(545, 245, 'odd: one left over', 3, 'rose', 23), T(545, 300, 'so you start or stop there', 4, 'ink', 23), T(545, 385, 'at most $2$ odd places', 5, 'lime', 25), T(545, 440, 'here there are $4$: no walk', 6, 'rose', 23)],
          (g, q) => {
            const { C, K, at, on } = q, X = 275, Y = 315, A = [150, 35, 215, 325, 270], R = i => [X + 185 * Math.cos(A[i] * PI / 180), Y - 175 * Math.sin(A[i] * PI / 180)], col = [C.gold, C.gold, C.blue, C.blue, C.rose];
            [0, 1, 2, 3, 4].forEach(i => { const [x, y] = R(i), k = [1, 1, 2, 2, 3][i], lit = on(k + (i % 2 && i < 4 ? .5 : 0), .5); K.line(g, X, Y, x, y, 'rgba(159,179,164,.5)', 5); fade(g, lit, () => K.line(g, X, Y, x, y, col[i], 7)); });
            [[0, 1, 1.1], [2, 3, 2]].forEach(([a, b, k]) => { const u = at(k) / 1.5; if (u > 0 && u < 2.2) { const p = u < 1 ? R(a) : R(b), f = u < 1 ? 1 - ease(u) : ease(u - 1), o = cl((2.2 - u) * 5); fade(g, o, () => K.dot(g, mix(X, p[0], f), mix(Y, p[1], f), 13, '#fff')); } });
            K.dot(g, X, Y, 27, C.green); [0, 1, 2, 3, 4].forEach(i => { const [x, y] = R(i), k = [1, 1, 2, 2, 3][i]; fade(g, on(k + (i % 2 && i < 4 ? .5 : 0), .5), () => q.say(['in', 'out', 'in', 'out', 'left over'][i], x + (i === 4 ? 0 : x < X ? -26 : 30), y + (i === 4 ? 22 : 0), col[i], 21)); });
          }),
        { k: 'def', term: 'Topology', text: 'The study of what survives **continuous** change: bend, stretch and squeeze as you like, but never tear, and never glue. Lengths, angles and areas are lost. What is joined to what is kept.',
          n: "That way of looking has a name: topology. Bend, stretch and squeeze, but never rip and never glue. Lengths and angles are gone. What's joined to what stays." },
        { k: 'q', q: 'The city builds an eighth bridge, straight from the north bank to the south bank. Is the walk possible now?', qn: 'The city builds an eighth bridge, straight from the north bank to the south bank. Is the walk possible now?',
          fig: [...KB.map(([a, b, M]) => ({ t: 'path', pts: qb(KN[a], KN[b], M), col: 'dim', w: 3 })), { t: 'path', pts: qb(KN[0], KN[1], [1085, 310]), col: 'rose', w: 4 }, ...KN.map(([x, y]) => ({ t: 'circle', x, y, r: 12, fill: 'green', col: 'green' })), T(735, 132, 'north', null, 'dim', 18, 'r'), T(735, 490, 'south', null, 'dim', 18, 'r'), T(610, 345, 'island', null, 'dim', 18, 'c'), T(862, 332, 'east', null, 'dim', 18, 'r')],
          o: ['No, still not', 'Yes, starting anywhere', 'Yes, from bank to bank', 'Yes, from the island to the east'], c: 3, a: 'Yes, from the island to the east (or back)',
          w: ['North and south now have $4$ bridges each: even', 'Island $5$ and east $3$ are odd: start at one, stop at the other', 'Starting anywhere needs no odd place at all', 'The banks are even, so a walk that starts there cannot stop elsewhere'],
          an: "Yes, between the island and the east. Both banks are even now. Five and three are odd, so those two are the ends. Starting anywhere would need every place even. And the banks are just the two places that can't be ends." },
      ] },

      { t: 'One number', sub: 'Corners, edges, faces', s: [
        fx('Corners minus edges plus faces',
          "Count a cube. Eight corners, twelve edges, six faces. Corners minus edges plus faces: two. Now a pyramid. Five, eight, five. Two again! Blow the cube up like a balloon, and draw more lines on it if you like. Each line across a face adds one edge, and one face. Still two. Squash it. Still two.",
          [T(170, 440, '$8-12+6$', 1, 'ink', 24, 'c'), T(170, 490, '$=2$', 2, 'lime', 30, 'c'), T(440, 440, '$5-8+5$', 4, 'ink', 24, 'c'), T(440, 490, '$=2$', 5, 'lime', 30, 'c'), T(745, 440, '$8-14+8$', 7, 'ink', 24, 'c'), T(745, 490, '$=2$', 8, 'lime', 30, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, y = .5 + q.t * .12; solid(g, cam(y, .42, 108, 170, 275), 'cube', RGB.gold, 1); K.dot(g, 0, 0, 0, C.ink);
            fade(g, on(3), () => { const P = cam(y * 1.2, .38, 110, 440, 290), b = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([a, c]) => P([a * .78, c * .78, -.55])), t = P([0, 0, .95]), L = []; face(L, b, RGB.blue, 0, '#14241d'); b.forEach((p, i) => face(L, [p, b[(i + 1) % 4], t], RGB.blue, 0, '#14241d')); paint(g, L); });
            const a = on(5.9, .7); if (a > 0) fade(g, a, () => {
              const k = ease((at(6) - .2) / 1.6), sq = on(9, 1.2), ln = on(6.5, 1), L = [], P = cam(.55 + Math.max(0, at(6)) * .14, .4, 118, 745, 275), f = p => { const n = unit(p), r = [0, 1, 2].map(i => mix(p[i] / 1.72, n[i], k)); return [r[0] * (1 + .25 * sq), r[1] * (1 + .25 * sq), r[2] * (1 - .48 * sq) + .22 * sq * Math.sin(2.6 * r[0])]; };
              [[0, 1, 2], [1, 2, 0], [2, 0, 1]].forEach(([i, j, m]) => sg.forEach(s => { const pt = (u, v) => { const p = []; p[i] = s; p[j] = u; p[m] = v; return f(p); }; surf(L, P, pt, -1, 1, -1, 1, 8, 8, RGB.rose); if (i === 0 && ln > 0) wire(L, P, Array.from({ length: 21 }, (_, h) => pt(mix(-1, 1, h / 20 * ln), mix(-1, 1, h / 20 * ln))), C.ink, 3.6, 22); }));
              sg.forEach(u => sg.forEach(v => [0, 1, 2].forEach(i => wire(L, P, Array.from({ length: 17 }, (_, h) => { const p = []; p[i] = -1 + h / 8; p[(i + 1) % 3] = u; p[(i + 2) % 3] = v; return f(p); }), '#14241d', 3, 20)))); paint(g, L); });
          }),
        fx('Why it is always two',
          "Here's why. Open one face of the cube, and press the rest flat. The open face is now everything outside, so it's still six. Rub out an edge that's part of a loop. One edge less, and two faces run together, so one face less. The total hasn't noticed. Keep going until no loop is left. Now pick off the loose ends. Each one takes an edge, and a corner. In the end there's one dot, and one face. One minus nought plus one. Two.",
          [],
          (g, q) => {
            const { C, K, at, on } = q, V = [[110, 125], [500, 125], [500, 515], [110, 515], [215, 230], [395, 230], [395, 410], [215, 410]], E = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]], F = [[[4, 5, 6, 7], 4, 'gold'], [[0, 1, 5, 4], 0, 'blue'], [[1, 2, 6, 5], 1, 'rose'], [[2, 3, 7, 6], 2, 'green'], [[3, 0, 4, 7], 3, 'violet']];
            const out = [[0, 3], [1, 5.4], [2, 6.1], [3, 6.5], [4, 6.9]], leaf = [[8, 0, 7.4], [9, 1, 7.9], [10, 2, 8.2], [11, 3, 8.5], [5, 5, 8.8], [6, 6, 9.1], [7, 7, 9.4]], k0 = on(1, 1.2);
            const eo = E.map((_, i) => { const a = out.find(o => o[0] === i), b = leaf.find(o => o[0] === i); return a ? on(a[1], .7) : b ? on(b[2], .6) : 0; }), vo = V.map((_, i) => { const b = leaf.find(o => o[1] === i); return b ? on(b[2], .6) : 0; });
            const P = cam(0, 1.02, 150, 305, 320), cube = (i) => { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]][i % 4], z = i < 4 ? 1 : -1; const p = P([c[0] * .8, -c[1] * .8, z * .8]); return p; }, X = i => [mix(cube(i)[0], V[i][0], k0), mix(cube(i)[1], V[i][1], k0)];
            F.forEach(([f, e, c]) => fade(g, (1 - eo[e]) * .55, () => { g.beginPath(); f.forEach((i, j) => j ? g.lineTo(...X(i)) : g.moveTo(...X(i))); g.closePath(); g.fillStyle = C[c]; g.fill(); }));
            E.forEach(([a, b], i) => fade(g, 1 - eo[i], () => K.line(g, ...X(a), ...X(b), eo[i] > 0 ? C.rose : C.ink, eo[i] > 0 ? 6 : 3.4))); V.forEach((_, i) => fade(g, 1 - vo[i], () => K.dot(g, ...X(i), i === 4 && at(10) > 0 ? 13 : 8, i === 4 && at(10) > 0 ? C.lime : C.ink)));
            const e = eo.filter(x => x < .5).length, v = vo.filter(x => x < .5).length; [['corners', v, 185, C.ink], ['edges', e, 255, C.rose], ['faces', e - v + 2, 325, C.blue]].forEach(([s, n, y, c], i) => { q.say(['', '−', '+'][i], 640, y, C.dim, 34); q.say(String(n), 730, y, c, 46, 'right'); q.say(s, 760, y + 2, C.dim, 23, 'left'); }); K.line(g, 625, 364, 860, 364, C.dim, 2); q.say('2', 730, 408, C.lime, 52, 'right'); fade(g, k0 * (1 - on(2.9, .5)), () => q.say('sixth face: all the outside', 540, 490, C.dim, 20, 'left')); fade(g, on(7, .6) * (1 - on(7.9, .5)), () => q.say('no loop left: a tree', 540, 490, C.gold, 23, 'left'));
          }),
        { k: 'eq', h: 'Euler\'s formula', lines: ['\\chi = V - E + F', '\\chi(\\text{ball}) = 2', '2E = \\text{sides of all the faces} = \\text{edges at all the corners}'], box: 1, at: [0, 1, 3],
          note: '$\\chi$ is the Greek letter chi: the Euler characteristic.',
          n: "That's Euler's formula, and the number is called chi. For anything you can squeeze into a ball, chi is two. And here's the trick to go with it. Every edge borders two faces, and has two ends. So you can count twice the edges in two ways." },
        { k: 'tip', warn: true, h: 'A face with a hole in it', wrong: 'Draw a small square in the middle of a cube\'s top: $12-16+7 = 3$, so Euler was wrong',
          p: 'The rest of the top is now a face with a hole, and a face must be a disc. Join the small square to the edge with one line: $12-17+7 = 2$.',
          n: "One warning. Draw a small square in the middle of a cube's top, and you count twelve minus sixteen plus seven. Three! But the rest of that top is now a frame, and faces have to be discs. One line from the square to the rim mends it: seventeen edges, and two again.", strikeAt: 2, pAt: 3 },
      ] },

      { t: 'What two forces on the world', sub: 'Footballs and perfect solids', s: [
        { k: 'calc', h: 'Pentagons on a football', q: 'A ball is sewn from pentagons and hexagons, three at every corner. How many pentagons are there?', qn: 'A ball is sewn from pentagons and hexagons, three at every corner. How many pentagons are there?',
          fig: BALL,
          steps: [
            { s: '$p$ pentagons, $h$ hexagons: $\\;F = p+h$', why: 'name what you do not know', n: 'Call them p pentagons and h hexagons. Together they are the faces.' },
            { s: '$E = \\dfrac{5p+6h}{2},\\quad V = \\dfrac{5p+6h}{3}$', why: 'each edge lies in $2$ faces, each corner in $3$', n: 'Add up all the sides: five p plus six h. Every edge got counted twice, and every corner three times.' },
            { s: '$V-E+F = -\\dfrac{5p+6h}{6}+p+h = \\dfrac p6$', why: '$\\frac13-\\frac12 = -\\frac16$', n: 'Put them in. A third minus a half is minus a sixth. The hexagons cancel completely, and p over six is left.' },
            { s: '$\\dfrac p6 = 2$, so $p = 12$', why: 'always, on any ball', n: 'That has to be two. So twelve pentagons, whatever the ball. Hexagons: as many as you like.' } ] },
        { k: 'q', q: 'Another ball is sewn from squares and hexagons, three at every corner. How many squares?', qn: 'Another ball is sewn from squares and hexagons, three at every corner. How many squares?',
          o: ['$6$', '$8$', '$12$', 'it depends on the size'], c: 0, a: '$6$',
          w: ['$\\frac{4s+6h}3-\\frac{4s+6h}2+s+h = \\frac s3$, and $\\frac s3 = 2$', '$12$ is for pentagons: a square does twice the work of one', '$8$ is how many hexagons go with them on the best-known one, and that number is free'],
          an: "Six. This time s over three is left. Twelve was for pentagons, and a square counts double. The size never comes into it: only the hexagons are free. With none at all, you get a cube." },
        fx('Only five perfect solids',
          "Now a perfect solid: every face the same, every corner the same. Say a face has n sides, and k faces meet at a corner. Counting sides, n F is twice the edges. Counting corners, so is k V. Put both into Euler's formula, and one over n plus one over k must be more than a half. Three and three will do. Four and three, or three and four. Five and three, or three and five. And that's all. The Greeks found these five with angles. You haven't measured one.",
          [T(480, 135, '$nF = 2E = kV$', 2, 'ink', 25, 'c'), T(480, 200, '$\\dfrac1n+\\dfrac1k = \\dfrac12+\\dfrac1E > \\dfrac12$', 4, 'lime', 26, 'c'), ...[['$(3,3)$', 'tetrahedron', 5], ['$(4,3)$', 'cube', 6], ['$(3,4)$', 'octahedron', 6.5], ['$(5,3)$', 'dodecahedron', 7], ['$(3,5)$', 'icosahedron', 7.5]].flatMap(([a, b, k], i) => [T(112 + 184 * i, 455, a, k, 'gold', 24, 'c'), T(112 + 184 * i, 492, b, k, 'dim', 19, 'c')])],
          (g, q) => { ['tetra', 'cube', 'octa', 'dode', 'ico'].forEach((k, i) => { const a = q.on([5, 6, 6.5, 7, 7.5][i], .8); fade(g, a, () => solid(g, cam(.5 + q.t * .3, .42, 80 * mix(.6, 1, a), 112 + 184 * i, 350), k, RGB[['gold', 'blue', 'rose', 'green', 'violet'][i]], 1)); }); }),
      ] },

      { t: 'A ring is not a ball', sub: 'Chi counts the holes', s: [
        fx('Roll a square into a ring',
          "Take a square of rubber. Glue the two blue sides, arrow onto arrow. That's a tube. Now bend it round, and glue the two red ends. A ring: the skin of a doughnut. Count what's drawn on it. All four corners have met at one point. Four sides have become two edges. And there's one face. One minus two plus one is nought. Not two. So however you knead it, a ring never becomes a ball.",
          [T(655, 200, '$V = 1$', 6, 'ink', 27), T(655, 255, '$E = 2$', 7, 'ink', 27), T(655, 310, '$F = 1$', 8, 'ink', 27), T(655, 390, '$1-2+1 = 0$', 9, 'lime', 28)],
          (g, q) => {
            const { C, K, at } = q, k1 = ease((at(1) - .3) / 2.2), k2 = ease((at(3) - .2) / 2.4), rr = .43, W = mix(3, TAU * rr, k1), Le = mix(3, TAU, k2), r = k1 < 1e-3 ? 0 : W / (TAU * k1), R = k2 < 1e-3 ? 0 : Le / (TAU * k2);
            const f = (s, t) => { const b = (t - .5) * TAU * k1, y = k1 < 1e-3 ? (t - .5) * W : r * Math.sin(b), z = k1 < 1e-3 ? 0 : -r * Math.cos(b) + r * k1; const d = k1 < 1e-3 ? 0 : z - r * k1 * 0, a = (s - .5) * TAU * k2; if (k2 < 1e-3) return [(s - .5) * Le, y, d - r * k1 * .9]; return [(R - y) * Math.sin(a), R * (1 - k2) - (R - y) * Math.cos(a) + k2 * 0 + (k2 < 1 ? 0 : 0), d - r * k1 * .9]; };
            const P = cam(mix(.28, 2.9, k2) + .06 * Math.max(0, at(4)), mix(.95, .72, k2), mix(112, 168, k2), 335, 320), L = []; surf(L, P, f, 0, 1, 0, 1, 64, 22, (a, b) => RGB.gold);
            const line = (fn, n) => Array.from({ length: n + 1 }, (_, i) => fn(i / n)); [0, 1].forEach(e => { wire(L, P, line(x => f(x, e), 60), C.blue, 5.5, 20); wire(L, P, line(x => f(e, x), 30), C.red, 5.5, 20); }); paint(g, L);
            fade(g, 1 - k2, () => { [[x => f(x, 0), C.blue], [x => f(x, 1), C.blue], [x => f(0, x), C.red], [x => f(1, x), C.red]].forEach(([h, c]) => { const a = P(h(.5)), b = P(h(.58)); K.head(g, a[0], a[1], b[0], b[1], c, 21); }); });
            fade(g, q.on(6), () => { const p = P(f(0, 0)); K.dot(g, p[0], p[1], 9, '#fff'); });
          }),
        { k: 'q', q: 'You sew a closed surface from hexagons only, three at every corner. Which of these can it be?', qn: 'You sew a closed surface from hexagons only, three at every corner. Which of these can it be?',
          o: ['a ball, if it is big enough', 'a ring', 'a pretzel with two holes', 'none of these'], c: 1, a: 'A ring',
          w: ['$F = h$, $E = 3h$, $V = 2h$: $\\;\\chi = 2h-3h+h = 0$', 'A honeycomb sheet, rolled up both ways, does it', 'A ball needs $\\chi = 2$: twelve pentagons, at any size'],
          an: "A ring. H hexagons have two h corners, and three h edges, so chi is nought. Roll up a sheet of honeycomb both ways, and there you are. A ball needs two, however big it is." },
        fx('Every handle costs two',
          "What if you want another hole? Cut two triangles out of the skin. Two faces gone. Now join the rims with a three sided tube. That adds three edges and three faces, and those cancel. So chi has dropped by two. Start from the ball, with two. One handle makes a ring: nought. Two handles, minus two. With g holes, chi is two minus two g.",
          [T(290, 482, '$-2\\;\\;-3+3$', 4, 'rose', 27, 'c'), T(290, 517, 'faces cut, edges, faces added', 4, 'dim', 18, 'c'), T(820, 165, '$2$', 6, 'lime', 27), T(820, 260, '$0$', 7, 'lime', 27), T(820, 355, '$-2$', 8, 'lime', 27), T(735, 470, '$\\chi = 2-2g$', 9, 'lime', 31, 'c')],
          (g, q) => {
            const { C, at, on } = q, P = cam(.34, .5, 112, 290, 345), tri = [[-.42, -.34], [.34, -.34], [-.04, .42]], rim = s => tri.map(([d, y]) => [s < 0 ? -(1 - d) : 1 - d, y, 0]), cut = on(1, .8), k = ease((at(3) - .2) / 2.4), pth = Q => Q.map(P).forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
            g.beginPath(); pth([[-2, -1.15, 0], [2, -1.15, 0], [2, 1.15, 0], [-2, 1.15, 0]]); g.closePath(); g.fillStyle = '#b08a3e'; g.fill(); g.strokeStyle = C.gold; g.lineWidth = 2.5; g.stroke();
            [-1, 1].forEach(s => { fade(g, on(.9, .5), () => { g.beginPath(); pth(rim(s)); g.closePath(); g.strokeStyle = C.ink; g.lineWidth = 3; g.stroke(); }); fade(g, cut, () => { g.beginPath(); pth(rim(s)); g.closePath(); g.fillStyle = '#07130f'; g.fill(); g.strokeStyle = C.rose; g.lineWidth = 4; g.stroke(); }); });
            if (cut > 0 && at(1) < 4) [-1, 1].forEach(s => fade(g, 1 - cut, () => { g.beginPath(); pth(rim(s).map(p => [p[0], p[1], cut * .9])); g.closePath(); g.fillStyle = C.gold; g.fill(); }));
            if (k > 0) { const L = [], sw = (i, a) => { const [d, y] = tri[i], r = 1 - d; return [-r * Math.cos(a), y, r * Math.sin(a) * .95]; }; [0, 1, 2].forEach(i => { const j = (i + 1) % 3; surf(L, P, (a, m) => { const p = sw(i, a), q2 = sw(j, a); return p.map((x, z) => mix(x, q2[z], m)); }, 0, PI * k, 0, 1, 28, 1, RGB[['blue', 'green', 'violet'][i]]); wire(L, P, Array.from({ length: 29 }, (_, h) => sw(i, PI * k * h / 28)), C.ink, 3.4, 9); }); paint(g, L); }
            [[6, 0, 165], [7, 1, 260], [8, 2, 355]].forEach(([a, n, y]) => fade(g, on(a, .7), () => { const m = Math.max(1, n), xs = Array.from({ length: m }, (_, i) => 700 + (i - (m - 1) / 2) * 66); g.fillStyle = C.gold; g.beginPath(); xs.forEach(x => { g.moveTo(x + 44, y); g.ellipse(x, y, n ? 46 : 38, n ? 33 : 38, 0, 0, TAU); }); g.fill(); if (n) xs.forEach(x => { g.fillStyle = '#0d231c'; g.beginPath(); g.ellipse(x, y, 17, 8.5, 0, 0, TAU); g.fill(); }); }));
          }),
        { k: 'q', q: 'A two-sided closed surface is cut into $32$ faces, with $24$ corners and $60$ edges. How many holes has it?', qn: 'A two sided closed surface is cut into thirty two faces, with twenty four corners and sixty edges. How many holes has it?',
          o: ['$2$', '$3$', '$4$', '$-4$'], c: 1, a: '$24-60+32 = -4 = 2-2g$, so $g = 3$',
          w: ['$-4$ is $\\chi$, not the number of holes', '$2$ comes from $-4 = -2g$, forgetting the ball\'s own $2$', '$4$ drops the sign'],
          an: "Three. Chi is twenty four minus sixty plus thirty two: minus four. Set that equal to two minus two g. Minus four is chi, not the holes. And two is what you get if you forget the ball's own two." },
        fx('Seven countries, all neighbours',
          "Colour a map so that neighbours differ. On a ball, four colours will do, and the first proof, in nineteen seventy six, kept a computer busy for over a thousand hours. On a ring, look at this map. Seven countries. Number one touches all the other six. So does every one of them. So you need seven colours. Roll it up, and there it is.",
          [T(270, 500, 'flat: the pattern repeats', 2, 'dim', 19, 'c'), T(710, 500, 'seven countries on a ring', 7, 'lime', 23, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, U = 62, X = 270, Y = 300; fade(g, on(2), () => { g.save(); g.beginPath(); g.rect(75, 118, 390, 354); g.clip();
              for (let r = -5; r <= 5; r++) for (let c = -7; c <= 7; c++) { const [x, y] = hx(c, r), px = X + U * 1.28 * x, py = Y - U * 1.28 * y; if (px < 10 || px > 530 || py < 60 || py > 540) continue; const n = (((c + 3 * r) % 7) + 7) % 7, near = Math.hypot(x, y) < 1.1, a = at(3) > 0 ? mix(1, near ? 1 : .32, on(4)) : 1; g.save(); g.globalAlpha *= a; g.beginPath(); for (let i = 0; i < 6; i++) { const k = HK(i); g.lineTo(px + U * 1.28 * k[0], py - U * 1.28 * k[1]); } g.closePath(); g.fillStyle = css(RGB[HC[n]], .92); g.fill(); g.strokeStyle = '#14241d'; g.lineWidth = 4; g.stroke(); q.say(String(n + 1), px, py + 1, '#0d1f18', 27); g.restore(); } g.restore(); });
            fade(g, on(6.6, 1), () => paint(g, sevenRing(cam(.3 + .35 * Math.max(0, at(6.6)), .68, 128, 710, 300))));
          }),
        { k: 'calc', h: 'Seven are always enough', q: 'Show that seven colours are enough for every map on a ring. (Three countries meet at every corner.)', qn: 'Show that seven colours are enough for every map on a ring. Three countries meet at every corner.',
          fig: [...[0, 1, 2, 3, 4, 5].flatMap(i => { const a = i * PI / 3, x = 755 + 116 * Math.cos(a), y = 300 - 116 * Math.sin(a), c = ['blue', 'rose', 'green', 'violet', 'ink', 'red'][i]; return [{ t: 'path', pts: [0, 1, 2, 3, 4, 5].map(j => { const k = HK(j); return [x + 116 * k[0], y - 116 * k[1]]; }), close: true, fill: c, col: '#14241d', w: 4 }]; }), S({ t: 'path', pts: [0, 1, 2, 3, 4, 5].map(j => { const k = HK(j); return [755 + 116 * k[0], 300 - 116 * k[1]]; }), close: true, fill: 'gold', col: '#14241d', w: 4 }, 3), S(T(755, 490, 'at most six neighbours', null, 'dim', 18, 'c'), 2)],
          steps: [
            { s: '$3V = 2E$, so $V = \\frac23E$', why: 'three edges leave each corner, each edge has two ends', n: 'Three borders leave every corner, and each border has two ends. So V is two thirds of E.' },
            { s: '$\\frac23E-E+F = 0$, so $2E = 6F$', why: '$\\chi = 0$ on a ring', n: 'On a ring chi is nought. So twice the edges is exactly six times the faces.' },
            { s: 'Average: $6$ neighbours. Somebody has $6$ or fewer', why: 'not everyone can be above the average', n: "So countries have six borders on average. They can't all be above average. Somebody has six neighbours, or fewer." },
            { s: 'Shrink that one away, colour the rest, put it back', why: 'six neighbours use at most six colours', n: 'Shrink that country away, and colour the smaller map the same way. Put it back. Its neighbours use at most six colours, so one is free. No computer needed.' } ] },
      ] },

      { t: 'Only one side', sub: 'Turn an arrow round', s: [
        fx('Four squares, four surfaces',
          "On paper, a surface is just a square with arrows. Glue blue to blue and red to red, arrow onto arrow. This one is the ring. Now turn one blue arrow round, and leave top and bottom free. That's half a twist: your strip from the start, the Möbius band. Glue top and bottom as well, and it's called the Klein bottle. Turn both pairs round: the projective plane. In our space, those last two have to pass through themselves. In four dimensions there's room.",
          [T(130, 385, 'ring', 2, 'ink', 23, 'c'), T(363, 385, 'Möbius band', 4, 'ink', 23, 'c'), T(597, 385, 'Klein bottle', 5, 'ink', 23, 'c'), T(830, 385, 'projective plane', 6, 'ink', 23, 'c'), T(130, 430, '$\\chi = 0$', 2.5, 'dim', 21, 'c'), T(363, 430, '$\\chi = 0$', 4.5, 'dim', 21, 'c'), T(597, 430, '$\\chi = 0$', 5.5, 'dim', 21, 'c'), T(830, 430, '$\\chi = 1$', 6.5, 'dim', 21, 'c'), T(130, 475, 'two sides', 2.5, 'lime', 21, 'c'), T(597, 475, 'one side', 4.5, 'rose', 21, 'c')],
          (g, q) => { const { K, on } = q; [[0, 1, 1, 0, 1], [1, -1, 0, 3, 9], [2, -1, 1, 5, 5], [3, -1, -1, 6, 6]].forEach(([i, a, b, k, kb]) => { const x = 55 + 233.3 * i, v = k ? on(k) : 1; fade(g, v, () => { g.fillStyle = 'rgba(232,189,98,.22)'; g.fillRect(x, 185, 150, 150); if (!b) { K.line(g, x, 185, x + 150, 185, K.C.dim, 2.4, [7, 7]); K.line(g, x, 335, x + 150, 335, K.C.dim, 2.4, [7, 7]); } sides(g, K, x, 185, 150, 150, a, b, i ? 1 : on(1, .7), b ? i ? 1 : on(1, .7) : 0); }); }); fade(g, on(4.5) , () => K.line(g, 300, 458, 895, 458, K.C.rose, 2)); }),
        fx('An ant on a Klein bottle',
          "Here's the bottle. Send an ant for a walk, on the outside. Down the side, round the bottom, and up the thin neck. The neck goes in through the wall. So now it's inside, climbing back to the top. And here's the spot where it began, but on the other side of the skin. It never crossed an edge, because there isn't one. So inside and outside are the same side. You couldn't keep tea in it.",
          [T(560, 200, 'no edge', 6, 'ink', 25), T(560, 250, 'no inside', 7, 'ink', 25), T(560, 320, 'one side', 7.3, 'rose', 31), T(560, 395, '$\\chi = 0$, like the ring', 7.6, 'dim', 21)],
          (g, q) => {
            const { C, K, at, on } = q, P = cam(.42, .16, 95, 290, 325), L = []; surf(L, P, klein, 0, PI, 0, TAU, 62, 26, a => mixc(RGB.blue, RGB.violet, a), .5); paint(g, L);
            const t0 = at(1), seg = (a, b) => cl(at(a) / Math.max(.1, at(a) - at(b))), k = .06 * seg(1, 2) + .66 * seg(2, 3) + .12 * seg(3, 4) + .16 * seg(4, 5), v = PI / 2 * 3, off = (u, d) => { const e = 1e-3, p = klein(u, v), a = klein(u + e, v), b = klein(u, v + e), A = a.map((x, i) => x - p[i]), B = b.map((x, i) => x - p[i]), n = unit([A[1] * B[2] - A[2] * B[1], A[2] * B[0] - A[0] * B[2], A[0] * B[1] - A[1] * B[0]]); return p.map((x, i) => x + n[i] * d); };
            if (t0 > 0) { const U = k * PI * .9999, pts = []; for (let i = 0; i <= 90; i++) pts.push(P(off(Math.max(.0005, U * i / 90), .09))); K.poly(g, pts, 1, C.gold, 4); const z = pts[90], s = pts[0]; K.dot(g, s[0], s[1], 7, C.lime); g.save(); g.translate(z[0], z[1]); const y = pts[86] || s; g.rotate(Math.atan2(z[1] - y[1], z[0] - y[0])); g.scale(1.4, 1.4); [[-11, 7], [0, 5], [10, 6]].forEach(([x, r]) => { g.fillStyle = '#1a0d08'; g.strokeStyle = '#fff'; g.lineWidth = 1.6; g.beginPath(); g.arc(x, 0, r, 0, TAU); g.fill(); g.stroke(); }); [-7, 0, 7].forEach(x => K.line(g, x, -12, x, 12, '#fff', 1.6)); g.restore(); }
          }),
        { k: 'def', term: 'Orientable', text: 'A surface is **orientable** (two-sided) if you can say "clockwise" everywhere without ever contradicting yourself. That fails exactly when it contains a Möbius band: take a clock once round it, and it comes home running backwards.',
          n: "The proper word is orientable. You can say clockwise everywhere, and never contradict yourself. A Möbius band spoils it. Take a clock once round, and it comes home running backwards." },
        fx('What the scissors did',
          "Back to the scissors. Before you tape it, the cut gives a gold half and a blue half. Now follow the arrows. The twist brings the right end of gold to the left end of blue. So turn the blue half over, and hang it on there. And the far end of blue? That arrow goes to the left end of gold. So it closes up into one loop, twice as long. No magic. Just follow the arrows.",
          [T(480, 480, 'one loop, twice as long', 7, 'lime', 28, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, W = 380, H = 84, k = ease((at(4) - .2) / 2.2), gp = 10 * on(1), x1 = mix(290, 98, k), y1 = mix(190, 250, k), x2 = mix(290, 98 + W + 4, k), y2 = mix(190 + H + gp, 250, k), sy = Math.cos(PI * k), ar = (x, ya, yb, c) => { K.line(g, x, ya, x, yb, c, 6); K.head(g, x, ya, x, mix(ya, yb, .68), c, 18); };
            g.fillStyle = C.gold; g.globalAlpha = .85; g.fillRect(x1, y1, W, H); g.save(); g.translate(x2, y2 + H / 2); g.scale(1, sy); g.fillStyle = C.blue; g.fillRect(0, -H / 2, W, H); g.restore(); g.globalAlpha = 1;
            if (at(1) < 0) K.line(g, 290, 190 + H, 670, 190 + H, '#3a2c16', 3, [9, 7]); const a = on(2, .6); fade(g, a, () => { ar(x1, y1 + H, y1, C.rose); ar(x1 + W, y1, y1 + H, C.rose); ar(x2, y2 + H / 2 + sy * H / 2, y2 + H / 2 - sy * H / 2, C.rose); ar(x2 + W, y2 + H / 2 - sy * H / 2, y2 + H / 2 + sy * H / 2, C.rose); });
            fade(g, on(3, .6) * (1 - on(4, .4)), () => { const p = qb([680, 232], [280, 325], [480, 560], 30); K.poly(g, p, cl(at(3) / 1.4), C.ink, 3, [8, 8]); [[684, 232], [276, 325]].forEach(z => K.dot(g, ...z, 9, C.ink)); });
            fade(g, on(5, .6), () => { const p = qb([870, 292], [90, 292], [480, 560], 40); K.poly(g, p, cl((at(5) - .2) / 1.6), C.lime, 4, [10, 8]); K.dot(g, 868, 292, 8, C.lime); K.dot(g, 92, 292, 8, C.lime); });
          }),
        { k: 'q', q: 'Make a new Möbius band, and cut it one third of the way in from the edge, keeping that distance until you are back at the start. What do you get?', qn: 'Make a new Möbius band, and cut it one third of the way in from the edge. Keep that distance until you are back at the start. What do you get?',
          o: ['one band, three times as long', 'two equal bands', 'two linked bands, one twice as long as the other', 'three separate bands'], c: 2, a: 'Two linked bands, one twice as long as the other',
          w: ['The cut goes round twice before it meets its start', 'The middle third is glued to itself: a Möbius band of the old length', 'The outer thirds are glued to each other: one band, twice as long', 'Cut with the same arrows as before: top third to bottom third'],
          an: "Two bands, linked, and one is twice as long. Follow the arrows again. The middle third meets itself, so it's a thin Möbius band. The top third meets the bottom third, and they make one long loop. Don't take my word for it. You have paper." },
      ] },

      { t: 'Every surface there is', sub: 'Two facts and a name', s: [
        { k: 'tbl', h: 'The whole list', at: [0, 2, 3, 4, 5, 5.4],
          rows: [['$\\chi$', 'two-sided', 'one-sided'], ['$2$', 'ball', 'none'], ['$1$', 'none', 'projective plane'], ['$0$', 'ring', 'Klein bottle'], ['$-1$', 'none', '$3$ projective planes'], ['$-2$', 'pretzel, $2$ holes', '$4$ projective planes']],
          n: "And now the best part: this list is complete. Every closed surface in one piece is fixed by two facts. Chi two: only the ball. Chi one: only the projective plane. Nought: the ring, or the Klein bottle, and the yes or no decides. And so on down. Same chi, same answer: same surface." },
        { k: 'calc', h: 'Name the surface', q: 'Six sides, read clockwise: $a\\,b\\,c\\,b^{-1}a^{-1}c$. (The $-1$ means the arrow points against us.) Which surface is it?', qn: 'Six sides, going clockwise: a, b, c, b backwards, a backwards, c. Glue equal letters, arrow onto arrow. Which surface is it?',
          fig: [...[['a', 1, 'blue'], ['b', 1, 'rose'], ['c', 1, 'green'], ['b', -1, 'rose'], ['a', -1, 'blue'], ['c', 1, 'green']].flatMap(([s, d, c], i) => { const A = HEXP(i), B = HEXP(i + 1), [p, q] = d > 0 ? [A, B] : [B, A], m = [(A[0] + B[0]) / 2 - 760, (A[1] + B[1]) / 2 - 300]; return [{ t: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: c, w: 5 }, (() => { const e = [(q[0] - p[0]) / 125, (q[1] - p[1]) / 125], z = k => [mix(p[0], q[0], k), mix(p[1], q[1], k)], A = z(.62), B = z(.44); return { t: 'path', pts: [A, [B[0] - e[1] * 11, B[1] + e[0] * 11], [B[0] + e[1] * 11, B[1] - e[0] * 11]], close: true, fill: c, col: c, w: 1 }; })(), T(760 + m[0] * 1.25, 300 + m[1] * 1.25, `$${s}$`, null, c, 25, 'c')]; }), ...[0, 2, 3, 5].map(i => S({ t: 'circle', x: HEXP(i)[0], y: HEXP(i)[1], r: 11, fill: 'gold', col: 'gold' }, 1)), ...[1, 4].map(i => S({ t: 'circle', x: HEXP(i)[0], y: HEXP(i)[1], r: 11, fill: 'ink', col: 'ink' }, 1))],
          steps: [
            { s: '$E = 3$, $\\;F = 1$', why: 'six sides in three pairs, one polygon', n: 'Six sides, glued in pairs: three edges. And one face.' },
            { s: 'Corners: $4$ meet at one point, $2$ at another. $\\;V = 2$', why: 'start of $a$ goes to start of $a$, end to end', n: 'Now the corners. Gluing joins start to start, and end to end. Do it for all three letters, and follow them round. Four corners meet at one point, the other two at another.' },
            { s: '$\\chi = 2-3+1 = 0$', why: 'ring or Klein bottle', n: 'Two minus three plus one is nought. So it is a ring, or a Klein bottle.' },
            { s: '$c$ comes twice the same way round: one-sided', why: 'the two sides $c$ make a Möbius band', n: 'Look at c. Both arrows run the same way round. So gluing them takes half a twist: a Möbius band. One sided.' },
            { s: 'The Klein bottle', why: '$\\chi = 0$ and one-sided', n: 'So it is a Klein bottle. Six sides, and you never had to picture it.' } ] },
        { k: 'tip', more: true, h: 'What shape is the world?',
          p: 'Creatures on a huge ring would think they live on a plane, until one walks straight on and comes home from the other side. Space could be like that one dimension up: finite, with no wall. Astronomers have looked for matching circles in the oldest light. None so far.',
          n: "Creatures on a huge ring would swear it's flat. Until one walks straight on, and comes home from the other side. Our space could do that too: finite, but with no wall. Astronomers have looked for matching circles in the oldest light in the sky. So far, nothing." },
        { k: 'xq', ctx: 'A closed surface in one piece is built from $40$ triangles. It has $14$ corners, and it is two-sided.', fig: [...[0, 1, 2, 3, 4, 5].map(i => ({ t: 'path', pts: [[760, 400], [760 + 105 * Math.cos(i * PI / 3), 400 - 90 * Math.sin(i * PI / 3)], [760 + 105 * Math.cos((i + 1) * PI / 3), 400 - 90 * Math.sin((i + 1) * PI / 3)]], close: true, fill: ['#2b5245', '#39664a', '#22463c'][i % 3], col: 'gold', w: 3 })), T(760, 512, 'a piece of it', null, 'dim', 18, 'c')], ctxn: 'A closed surface in one piece is built from forty triangles. It has fourteen corners, and it is two sided.',
          parts: [
            { q: 'How many edges has it, and what is $\\chi$?', qn: 'How many edges has it, and what is chi?', m: 2,
              a: ['M1 $2E = 3\\cdot40$, so $E = 60$', 'A1 $\\chi = 14-60+40 = -6$'],
              an: 'Forty triangles have a hundred and twenty sides, and that is twice the edges: sixty. So chi is fourteen minus sixty plus forty: minus six.' },
            { q: 'Name the surface.', qn: 'Name the surface.', m: 2,
              a: ['M1 two-sided: $2-2g = -6$', 'A1 $g = 4$: a pretzel with four holes'],
              an: 'Two sided, so chi is two minus two g. That gives g equal to four: a pretzel with four holes.' },
            { q: 'Cut a disc out of it and one out of a projective plane, and sew the rims together. What is the new $\\chi$, and how many projective planes make the same surface?', qn: 'Cut a disc out of it, and one out of a projective plane, and sew the rims together. What is the new chi, and how many projective planes make the same surface?', m: 3,
              a: ['M1 two discs are lost: $\\chi = -6+1-2$', 'A1 $\\chi = -7$', 'A1 one-sided: $2-k = -7$, so $k = 9$'], w: 'Forgetting the two discs gives $-5$ and $k = 7$.',
              an: 'Add the two values, and take away two for the two discs. Minus seven. It contains a projective plane, so it is one sided. Then chi is two minus k, and k is nine. One projective plane, and all four holes can be traded for eight more.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Topology keeps what is joined to what, and nothing you can measure', '$\\chi = V-E+F$: $2$ for a ball, $0$ for a ring, $2-2g$ with $g$ holes', 'Count $2E$ twice: by the faces, and by the corners', 'Square with arrows: turn one round, and the surface has one side', 'Two facts name every closed surface: $\\chi$, and one side or two'],
          at: [0, 1, 2, 3, 4],
          n: "Forget lengths, and keep what's joined to what. Chi is two for a ball, and every hole costs two. Count the edges twice. Turn an arrow round, and the surface has one side. Those two facts name them all. Now go and find some scissors." },
      ] },
    ] });
})();
