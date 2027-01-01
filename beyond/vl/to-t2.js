// Topology, topic 2 — Loops and holes. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: loop a gold, loop b blue, c green, a hole or what goes wrong rose, answers lime.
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

  const unit = p => { const l = Math.hypot(...p); return p.map(x => x / l); };
  const qb = (A, B, M, n = 20) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, a = (1 - t) * (1 - t), b = 2 * t * (1 - t), c = t * t; return [a * A[0] + b * M[0] + c * B[0], a * A[1] + b * M[1] + c * B[1]]; });
  const line2 = (A, B, n) => Array.from({ length: n + 1 }, (_, i) => [mix(A[0], B[0], i / n), mix(A[1], B[1], i / n)]);
  // a string pulled tight from P round a post at H (radius r), d = 1 clockwise on the screen; always 73 points
  function taut(P, H, r, d) { const a0 = Math.atan2(P[1] - H[1], P[0] - H[0]), L = Math.hypot(P[0] - H[0], P[1] - H[1]), b = Math.acos(Math.min(1, r / L)), A = a0 + d * b, E = a0 - d * b + d * TAU, at = a => [H[0] + r * Math.cos(a), H[1] + r * Math.sin(a)]; return line2(P, at(A), 18).concat(Array.from({ length: 35 }, (_, i) => at(mix(A, E, (i + 1) / 36))), line2(at(E), P, 18)); }
  const pull = (Q, P, k) => Q.map(([x, y]) => [mix(x, P[0], k), mix(y, P[1], k)]);

  /* ---------- a small town from above, and the same town on a map that lies in it ---------- */
  function town(g, C, big) {
    const R = (x, y, w, h, c) => { g.fillStyle = c; g.fillRect(x, y, w, h); }, road = (p, w) => { g.beginPath(); p.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.strokeStyle = '#e9dfc4'; g.lineWidth = w; g.lineJoin = 'round'; g.lineCap = 'butt'; g.stroke(); };
    g.save(); g.beginPath(); g.rect(-360, -190, 720, 380); g.clip(); R(-360, -190, 720, 380, '#2c5340'); g.beginPath(); g.moveTo(-360, 60); g.bezierCurveTo(-220, 10, -140, 150, -20, 90); g.bezierCurveTo(90, 40, 120, -60, 220, -50); g.bezierCurveTo(290, -45, 320, -120, 360, -140); g.strokeStyle = '#3f8fb5'; g.lineWidth = 34; g.stroke();
    road([[-360, -70], [360, 110]], 13); road([[-170, -190], [-60, 190]], 13); road([[130, -190], [230, 190]], 13); road([[-360, 140], [-85, 105]], 8); road([[-130, -60], [170, -130]], 8);
    [[-320, -160, 60, 44, 'rose'], [-240, -165, 40, 50, 'gold'], [-300, -20, 46, 40, 'ink'], [-235, -5, 40, 34, 'rose'], [-95, -150, 70, 40, 'gold'], [10, -165, 44, 40, 'rose'], [80, -100, 34, 34, 'ink'], [-50, -20, 54, 40, 'ink'], [30, 10, 40, 30, 'rose'], [190, -150, 50, 52, 'gold'], [270, -60, 50, 46, 'rose'], [60, 130, 56, 40, 'gold'], [140, 90, 40, 54, 'ink'], [260, 120, 64, 44, 'rose'], [-300, 155, 60, 26, 'gold'], [-20, 140, 40, 36, 'rose'], [-215, 75, 44, 34, 'gold']].forEach(([x, y, w, h, c]) => R(x, y, w, h, css(RGB[c], .88)));
    g.fillStyle = '#4b8a5c'; g.beginPath(); g.ellipse(-180, 40, 0, 0, 0, 0, TAU); g.ellipse(290, 40, 46, 34, 0, 0, TAU); g.fill(); g.restore(); g.strokeStyle = big ? C.dim : '#fff'; g.lineWidth = big ? 2 : 7; g.strokeRect(-360, -190, 720, 380);
  }
  const MAP = { k: .47, a: .5, x: 62, y: -28 }, FIX = (() => { const c = MAP.k * Math.cos(MAP.a), s = MAP.k * Math.sin(MAP.a), d = (1 - c) * (1 - c) + s * s; return [((1 - c) * MAP.x - s * MAP.y) / d, (s * MAP.x + (1 - c) * MAP.y) / d]; })();   // the one point that lies on itself

  /* ---------- letters as thin lines ---------- */
  const LET = { C: 'M46,10 C30,-6 0,0 0,30 C0,60 30,66 46,50', I: 'M20,0 V60', D: 'M0,0 V60 C56,60 56,0 0,0 Z', O: 'M24,0 C-8,0 -8,60 24,60 C56,60 56,0 24,0 Z', E: 'M42,0 H0 V60 H42 M0,30 H34', T: 'M0,0 H46 M23,0 V60', X: 'M0,0 L44,60 M44,0 L0,60' };
  const LP = { C: [600, 150], I: [680, 150], E: [752, 150], X: [848, 150], D: [600, 300], O: [682, 300], T: [766, 300] }, lett = (k, col, step) => { const o = { t: 'art', x: LP[k][0], y: LP[k][1], s: 1.25, paths: [{ d: LET[k], col, w: 6 }] }; return step == null ? o : S(o, step); };

  /* ---------- complex numbers ---------- */
  const cm = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]], pol = (r, d) => [r * Math.cos(d * PI / 180), r * Math.sin(d * PI / 180)], ROOT = [pol(.7, 40), pol(1.2, 200), pol(1.7, -65)], poly3 = z => ROOT.reduce((w, r) => cm(w, [z[0] - r[0], z[1] - r[1]]), [1, 0]);
  const R5 = (() => { const f = z => { let w = [1, 0]; for (let i = 0; i < 5; i++) w = cm(w, z); return [w[0] + 3 * z[0] + 1, w[1] + 3 * z[1]]; }; let Z = [0, 1, 2, 3, 4].map(i => pol(1.2, 20 + 72 * i)); for (let n = 0; n < 200; n++) Z = Z.map((z, i) => { let d = [1, 0]; Z.forEach((w, j) => { if (j !== i) d = cm(d, [z[0] - w[0], z[1] - w[1]]); }); const p = f(z), m = d[0] * d[0] + d[1] * d[1]; return [z[0] - (p[0] * d[0] + p[1] * d[1]) / m, z[1] - (p[1] * d[0] - p[0] * d[1]) / m]; }); return Z; })();
  const LIM = Array.from({ length: 121 }, (_, i) => { const a = TAU * i / 120, r = 1 + 2 * Math.cos(a); return [655 + 82 * r * Math.cos(a), 300 - 82 * r * Math.sin(a)]; });   // a curve that goes twice round its inner part
  const head3 = (Q, i, c) => { const A = Q[i], B = Q[i - 3], l = Math.hypot(A[0] - B[0], A[1] - B[1]), e = [(A[0] - B[0]) / l, (A[1] - B[1]) / l]; return { t: 'path', pts: [[A[0] + e[0] * 9, A[1] + e[1] * 9], [A[0] - e[0] * 9 - e[1] * 10, A[1] - e[1] * 9 + e[0] * 10], [A[0] - e[0] * 9 + e[1] * 10, A[1] - e[1] * 9 - e[0] * 10]], close: true, fill: c, col: c, w: 1 }; };

  // the string on two nails: one loop for each letter, all from the hook of the picture; gone[i] = how far that nail's loops have come off
  const NAIL = [[330, 205], [570, 205]], WORD = [[0, 1, 13], [1, 1, 13], [0, -1, 24], [1, -1, 24]];
  function hung(g, q, gone, drop, tilt) {
    const { C, K } = q, H = [450, 335 + drop], c = [C.gold, C.blue]; WORD.forEach(([n, d, r]) => { const Q = pull(taut(H, [NAIL[n][0], NAIL[n][1] + drop], r, d), H, .92 * gone[n]); K.poly(g, Q, 1, c[n], 4); });
    g.save(); g.translate(H[0], H[1]); g.rotate(tilt || 0); g.scale(.82, .82); g.fillStyle = '#7a5526'; g.fillRect(-92, 8, 184, 126); g.fillStyle = '#cfe3ea'; g.fillRect(-78, 22, 156, 98); g.fillStyle = '#3f7d5b'; g.beginPath(); g.moveTo(-78, 120); g.lineTo(-30, 62); g.lineTo(4, 96); g.lineTo(34, 72); g.lineTo(78, 120); g.fill(); g.fillStyle = C.gold; g.beginPath(); g.arc(44, 46, 11, 0, TAU); g.fill(); g.restore(); K.dot(g, H[0], H[1] + 2, 7, '#3a2c16');
  }

  BVL.add('to-t2', {
    title: 'Loops and holes',
    intro: 'What does it mean not to rip? One word, open, settles it. Then a loop of string finds holes it cannot see, hangs a picture on two nails so that either one drops it, and proves that a map dropped in its own town has a point that is exactly right.',
    chapters: [
      { t: 'A map on the floor', sub: 'One point is always right', s: [
        fx('Drop a map of your town',
          "Here's your town, from above. You drop a map of it on the floor, somewhere in that town. Here it is, far too big. One point of that map lies exactly on the place it shows. Always, however it fell. Want to find it? The map shows the floor too, so it shows a map lying there. And in that one there's another. They close in on a single point. Crumple the map first, and it's still true.",
          [T(480, 517, 'this point lies on itself', 8, 'lime', 23, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, X = 480, Y = 302; g.save(); g.translate(X, Y); g.save(); g.scale(1.02, 1.02); town(g, C, 1); g.restore();
            const n = at(1) < 0 ? 0 : at(6) < 0 ? 1 : at(7) < 0 ? 2 : 2 + Math.min(5, Math.floor(1 + at(7) / .45)); g.save(); for (let i = 0; i < n; i++) { const e = i ? i === 1 ? on(6) : 1 : on(1, 1.2); g.translate(MAP.x, MAP.y - (1 - e) * 260); g.rotate(MAP.a + (1 - e) * .8); g.scale(MAP.k, MAP.k); g.save(); g.globalAlpha *= e; if (i === 0) { g.shadowColor = 'rgba(0,0,0,.5)'; g.shadowBlur = 18; g.fillStyle = '#000'; g.fillRect(-360, -190, 720, 380); g.shadowColor = 'transparent'; } town(g, C); g.restore(); } g.restore();
            fade(g, on(8, .7), () => { const r = 15 + 5 * Math.sin(q.t * 4); g.strokeStyle = C.lime; g.lineWidth = 4; g.beginPath(); g.arc(FIX[0], FIX[1], r, 0, TAU); g.stroke(); K.dot(g, FIX[0], FIX[1], 4, '#fff'); K.line(g, FIX[0], FIX[1] + r, FIX[0], 196, C.lime, 2.5); }); g.restore();
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say exactly what "no ripping" means', 'Prove that two spaces are different', 'Find a hole with a loop, and count turns', 'Use loops to prove that a point, or a root, must exist'],
          n: "To prove it you need a loop of string. That same loop will find roots of polynomials, and hang a picture very badly." },
      ] },

      { t: 'What counts as a rip?', sub: 'Open sets and continuous maps', s: [
        fx('Room on both sides',
          "To say what ripping means, topology only needs to know which sets are open. Take the numbers between nought and one, without the ends. Pick any of them, however near the end. There's always a small interval round it that stays inside. That's open. Now let nought in. Every interval round nought sticks out on the left, however small you make it. So this one isn't open.",
          [T(480, 150, '$(0, 1)$', 1, 'ink', 27, 'c'), T(480, 268, 'open', 4, 'lime', 23, 'c'), T(480, 355, '$[0, 1)$', 5, 'ink', 27, 'c'), T(480, 478, 'not open', 7, 'rose', 23, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, A = 190, B = 770, row = (y, shut) => { K.line(g, 90, y, 870, y, 'rgba(159,179,164,.45)', 2.5); K.line(g, A, y, B, y, C.ink, 7); K.dot(g, A, y, 11, shut ? C.ink : C.ink, !shut); K.dot(g, B, y, 11, C.ink, true); q.say('0', A, y + 34, C.dim, 21); q.say('1', B, y + 34, C.dim, 21); };
            row(215); if (at(2) > 0) { const u = ease(at(2) / 3), x = mix(.45, .965, u), r = (1 - x) * .62, px = mix(A, B, x), h = r * (B - A); fade(g, on(3, .5), () => { g.fillStyle = 'rgba(228,238,178,.35)'; g.fillRect(px - h, 196, 2 * h, 38); }); K.dot(g, px, 215, 7, C.gold); K.line(g, px, 180, px, 203, C.gold, 2.5); }
            fade(g, on(5), () => { row(425, 1); const h = mix(110, 26, .5 - .5 * Math.cos(Math.max(0, at(6)) * .9)); fade(g, on(6, .5), () => { g.fillStyle = 'rgba(246,165,138,.55)'; g.fillRect(A - h, 406, h, 38); g.fillStyle = 'rgba(228,238,178,.3)'; g.fillRect(A, 406, h, 38); }); K.dot(g, A, 425, 9, C.gold); });
          }),
        { k: 'def', term: 'Continuous', text: '$f: X \\to Y$ is **continuous** if, for every open set $U$ in $Y$, the points that land in $U$ form an open set in $X$. If the way back is continuous too, $f$ is a **homeomorphism**, and $X$ and $Y$ are the same space.',
          n: "And that's enough to define continuous. Take any open target. The points that land in it must form an open set too. So whatever is close to you lands close to you, and nothing gets ripped off. If the way back is continuous too, the two spaces are the same. The word is homeomorphism." },
        fx('A short line and an endless one',
          "Is a short line without its ends the same as an endless one? Bend it into a half circle, and put a lamp at the centre. Every point throws a shadow on the long line. Near the rim, the shadow races away. Every shadow belongs to exactly one point, and both directions are continuous. So yes, they're the same. Length means nothing here.",
          [T(480, 505, '$x \\mapsto \\tan\\frac{\\pi x}2$', 4, 'lime', 27, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, X = 480, Y = 200, R = 190, k = ease((at(1) - .2) / 1.6), P = x => { const b = x * PI / 2; const fx0 = X + x * R * PI / 2; return [mix(fx0, X + R * Math.sin(b), k), mix(Y + 90, Y + R * Math.cos(b), k)]; };
            fade(g, on(2), () => { K.line(g, 20, 420, 940, 420, C.blue, 6); K.head(g, 900, 420, 950, 420, C.blue, 20); K.head(g, 60, 420, 10, 420, C.blue, 20); });
            K.poly(g, Array.from({ length: 61 }, (_, i) => P(-1 + i / 30)), 1, C.gold, 7); [-1, 1].forEach(s => { const p = P(s); K.dot(g, p[0], p[1], 10, C.gold, true); });
            fade(g, on(1.6), () => { K.dot(g, X, Y, 12, '#fff3c0'); for (let i = 0; i < 8; i++) K.line(g, X + 17 * Math.cos(i * PI / 4), Y + 17 * Math.sin(i * PI / 4), X + 24 * Math.cos(i * PI / 4), Y + 24 * Math.sin(i * PI / 4), '#fff3c0', 2.5); });
            if (at(2) > .3) { const s = at(2) - .3, x = at(3) < 0 ? .62 * Math.sin(s * 1.1) : .05 + .87 * Math.sin((at(3)) * .9 + .2), p = P(x), sx = X + (420 - Y) * Math.tan(x * PI / 2); K.line(g, X, Y, sx, 420, 'rgba(255,243,192,.65)', 3); K.dot(g, p[0], p[1], 10, C.rose); if (Math.abs(sx - 480) < 480) K.dot(g, sx, 420, 10, C.rose); }
          }),
        fx('Wrapping it is not enough',
          "Now a line with one end, nought, and one end missing. Wrap it round a circle. Every point of the circle gets hit once, and nothing was ripped. So are they the same? Look at the way back. Two neighbours on the circle, one at the join, and one just before it. Unroll it, and they fly to opposite ends. The way back rips the circle open.",
          [T(480, 510, 'one way continuous, the other way not', 7, 'rose', 23, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, k = ease((at(1) - .1) / 2) - ease((at(6) - .1) / 2.2), R = 112, L = TAU * R, P = s => { if (k < 1e-3) return [480 + (s - .5) * L, 320]; const r = R / k, a = (s - .5) * TAU * k; return [480 + r * Math.sin(a), mix(320, 420, k) - r * (1 - Math.cos(a))]; };
            K.poly(g, Array.from({ length: 91 }, (_, i) => P(i / 90)), 1, C.gold, 8); const e = P(1), s = P(0); if (k < .995) K.dot(g, e[0], e[1], 12, C.gold, true); K.dot(g, s[0], s[1], 12, C.gold);
            fade(g, on(5, .6), () => { const a = P(0), b = P(.955); K.dot(g, a[0], a[1], 13, C.blue); K.dot(g, b[0], b[1], 13, C.rose); });
            if (k < .02 && at(1) < 1) { q.say('0', s[0], s[1] + 36, C.dim, 22); q.say('1', e[0], e[1] + 36, C.dim, 22); }
          }),
        { k: 'q', q: 'The map $f(x) = x^2$ sends the open set $(-1, 1)$ to $[0, 1)$, which is not open. What follows?', qn: 'The map x squared sends the open set from minus one to one onto nought to one, with nought included. That is not open. What follows?',
          fig: [{ t: 'graph', x: 610, y: 170, w: 300, h: 250, xr: [-1.6, 1.6], yr: [-.3, 2.2], fns: [{ f: 'x^2', col: 'gold' }], xt: [-1, 1], yt: [1] }, T(905, 412, '$x$', null, 'dim', 18), T(778, 160, '$y$', null, 'dim', 18)],
          o: ['$x^2$ is not continuous', 'nothing at all', '$x^2$ can be undone', '$[0, 1)$ is closed'], c: 1, a: 'Nothing: test open sets backwards',
          w: ['Continuous asks for the points that **land** in an open set, not for where an open set goes', 'The points that land in $(1, 4)$: $(-2, -1)$ and $(1, 2)$, open', 'It cannot be undone: $-1$ and $1$ land on the same point', 'Closed means that the rest is open. The rest of $[0, 1)$ has $1$ on its edge: not open. So $[0, 1)$ is neither'],
          an: "Nothing. You test backwards: which points land in an open target? For one to four, that's two open pieces, and that's fine. It can't be undone either, as minus one and one land on the same spot." },
      ] },

      { t: 'Telling spaces apart', sub: 'Take a point away', s: [
        fx('Take out one point and count',
          "How do you show that two spaces are different? You can't try every map. Find something that no homeomorphism can change, such as the number of pieces. Take one point out, and count. A line falls into two. A circle doesn't: it's still one. A T can fall into three, and an X into four. So that's four different spaces.",
          [T(130, 470, '$2$', 4, 'lime', 36, 'c'), T(363, 470, '$1$', 5, 'lime', 36, 'c'), T(597, 470, '$3$', 6, 'lime', 36, 'c'), T(830, 470, '$4$', 6.5, 'lime', 36, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, c = [C.gold, C.blue, C.rose, C.green], Y = 290, sp = at(3) < 0 ? 0 : q.t, hole = (x, y) => { K.dot(g, x, y, 11, '#10241d'); g.strokeStyle = C.ink; g.lineWidth = 2.5; g.setLineDash([4, 4]); g.beginPath(); g.arc(x, y, 11, 0, TAU); g.stroke(); g.setLineDash([]); }, cut = k => on(k, .5);
            const arm = (x0, y0, L, i0, k) => { const f = cut(k); L.forEach(([dx, dy], i) => { const n = Math.hypot(dx, dy), o = 20 * f; K.line(g, x0 + dx / n * o, y0 + dy / n * o, x0 + dx + dx / n * o * .6, y0 + dy + dy / n * o * .6, f > .5 ? c[i] : C.ink, 7); }); fade(g, f, () => hole(x0, y0)); };
            const u = at(4) > 0 ? 50 * Math.sin(at(4) * .8) : 0; arm(130, Y + u, [[0, -105 - u], [0, 105 - u]], 0, 4);
            { const f = cut(5), a = at(5) > 0 ? at(5) * .5 : 0, w = .2 * f; g.strokeStyle = f > .5 ? C.gold : C.ink; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(363, Y, 92, a + w, a + TAU - w); g.stroke(); fade(g, f, () => hole(363 + 92 * Math.cos(a), Y + 92 * Math.sin(a))); }
            arm(597, Y - 95, [[-85, 0], [85, 0], [0, 190]], 0, 6); arm(830, Y, [[-72, -95], [72, -95], [-72, 95], [72, 95]], 0, 6.5);
          }),
        { k: 'calc', h: 'Sort the letters', q: 'Drawn as thin lines, which of C, D, E, I, O, T, X are the same space?', qn: 'Drawn as thin lines, which of the letters C, D, E, I, O, T and X are the same space?',
          fig: [...Object.keys(LP).map(k => lett(k, 'dim')), ...[['C', 'gold', 0], ['I', 'gold', 0], ['D', 'blue', 1], ['O', 'blue', 1], ['E', 'rose', 2], ['T', 'rose', 2], ['X', 'green', 3]].map(([k, c, s]) => lett(k, c, s)), S(T(750, 450, 'four spaces', null, 'lime', 24, 'c'), 3)],
          steps: [
            { s: 'C, I: two ends, no branch', why: 'straighten the C', n: 'A C is a bent line. Straighten it, and you have an I.' },
            { s: 'D, O: one loop', why: 'corners do not count', n: 'D has corners, but topology cannot see corners. Push them out, and it is an O.' },
            { s: 'E, T: one branch point with three arms', why: 'remove it: $3$ pieces', n: 'Now E. Its two corners do not matter. Only the middle is a branch, with three arms. So an E is a T.' },
            { s: 'X: a branch point with four arms, alone', why: '$4$ pieces, and no other letter gives $4$', n: 'And X falls into four, which none of the others can do. Four spaces.' } ] },
        fx('Can you cover it with a few?',
          "A line with its ends, and one without: same space? Cover the open one with open pieces. A half to one. A third to one. A quarter, and so on. All together, they cover it. But stop anywhere, and a bit beside nought is left bare. With both ends in, that can't happen: a few pieces of any open cover will do. That's called compact. In the plane, it means closed and bounded. So the two are different.",
          [T(700, 500, '$\\left(\\frac1n, 1\\right)$ for $n = 2, 3, 4, \\dots$', 4, 'gold', 23, 'c'), T(130, 500, 'bare', 6, 'rose', 23, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, A = 130, B = 840, X = x => mix(A, B, x), n = at(2) < 0 ? 0 : at(3) < 0 ? 1 : Math.min(10, 2 + Math.floor(at(3) / .8)); K.line(g, A, 160, B, 160, C.ink, 7); K.dot(g, A, 160, 11, C.ink, true); K.dot(g, B, 160, 11, C.ink, true); q.say('0', A, 124, C.dim, 21); q.say('1', B, 124, C.dim, 21);
            for (let i = 0; i < n; i++) { const e = i === 0 ? on(2, .6) : ease((at(3) - (i - 1) * .8) / .6), y = 205 + i * 26, x = X(1 / (i + 2)); K.line(g, B - 9, y, mix(B - 9, x + 9, e), y, i % 2 ? C.blue : C.gold, 9); fade(g, e, () => { K.dot(g, x, y, 7, i % 2 ? C.blue : C.gold, true); if (i < 6) q.say(`1/${i + 2}`, x - 32, y, C.dim, 18); }); }
            fade(g, on(6), () => { const x = X(1 / (n + 1)); g.fillStyle = 'rgba(246,165,138,.4)'; g.fillRect(A, 148, x - A, 322); K.line(g, A + 10, 160, x, 160, C.rose, 8); });
          }),
        { k: 'q', q: 'Which two are the same space?', qn: 'Which two are the same space?',
          o: ['the edge of a square, and a circle', 'a segment with its ends, and one without', 'a line, and the plane', 'a circle, and a figure eight'], c: 0, a: 'The edge of a square, and a circle',
          w: ['Push the square out from its centre: both ways continuous', 'Segment: with its ends it is compact, without them it is not', 'Line: one point less, and it falls apart. The plane does not', 'Figure eight: take out the crossing, and two pieces are left. No point of a circle does that'],
          an: "The square's edge, and the circle. Just push it out from the middle. Compactness separates the two segments. Take out a point, and the line falls apart, but the plane doesn't. Take out the crossing of the eight, and two pieces are left." },
      ] },

      { t: 'A loop can feel a hole', sub: 'Pull the string', s: [
        fx('Pull it in',
          "Now try the plane, and the plane with a hole. Take a point out, and both stay in one piece. You need a better tool. Take a loop of string, pinned at one point, and pull it in. Here, it comes in all the way. Here, there's a hole in the way. It gets caught. The string has found the hole.",
          [T(245, 500, 'comes in: a trivial loop', 4, 'lime', 22, 'c'), T(715, 500, 'caught', 6, 'rose', 22, 'c')],
          (g, q) => {
            const { C, K, at, on } = q; [[30, 430], [500, 430]].forEach(([x, w]) => { g.fillStyle = 'rgba(140,200,255,.10)'; g.fillRect(x, 115, w, 345); g.strokeStyle = 'rgba(140,200,255,.35)'; g.lineWidth = 2; g.strokeRect(x, 115, w, 345); });
            const H = [725, 245], r = 46, blob = (P, H2, R) => { const a0 = Math.atan2(P[1] - H2[1], P[0] - H2[0]), L = Math.hypot(P[0] - H2[0], P[1] - H2[1]); return Array.from({ length: 72 }, (_, i) => { const u = i / 71, a = a0 + TAU * u, rr = mix(L, R * (1 + .1 * Math.sin(3 * a)), ease(Math.sin(PI * u) * 1.7)); return [H2[0] + rr * Math.cos(a), H2[1] + rr * Math.sin(a)]; }); };
            const P1 = [245, 420], P2 = [690, 420], b1 = blob(P1, [245, 270], 125), b2 = blob(P2, H, 112), t2 = taut(P2, H, r + 6, 1), T2 = Array.from({ length: 72 }, (_, i) => t2[Math.round(i / 71 * (t2.length - 1))]), k1 = ease((at(4) - .1) / 2.2), k2 = ease((at(6) - .1) / 1.8);
            fade(g, on(0, .5), () => { K.dot(g, H[0], H[1], r, '#06110d'); g.strokeStyle = C.rose; g.lineWidth = 3; g.beginPath(); g.arc(H[0], H[1], r, 0, TAU); g.stroke(); });
            if (at(3) > 0) { const a = cl(at(3) / 1.6); K.poly(g, pull(b1, P1, k1), a, C.gold, 5); const w = k2 >= 1 ? 1.2 * Math.sin(q.t * 9) * Math.exp(-(at(6) - 1.9) * 1.2) : 0; K.poly(g, b2.map(([x, y], i) => [mix(x, T2[i][0], k2) + w, mix(y, T2[i][1], k2)]), a, C.gold, 5); K.dot(g, ...P1, 10, '#fff'); K.dot(g, ...P2, 10, '#fff'); }
          }),
        fx('A staircase over the circle',
          "How do you count turns, if you also go backwards? Build a spiral staircase over the circle, one floor for each turn. You walk below. A friend keeps exactly above you, on the stairs. Round you go, more than twice, then back a bit, and home. You're where you started. She's on floor two. Nudge your path a little. Where she ends can only move a little too. But floors are whole numbers, so it can't move at all. That's the winding number.",
          [T(600, 200, 'you: home again', 5, 'gold', 23), T(600, 255, 'she: on floor $2$', 6, 'rose', 23), T(600, 345, 'nudge the path:', 7, 'ink', 22), T(600, 383, 'still floor $2$', 9, 'ink', 22), T(600, 460, 'winding number $2$', 10, 'lime', 25)],
          (g, q) => {
            const { C, K, at, on } = q, P = cam(.3, .36, 150, 300, 440), hz = u => .55 + u * .42, up = on(1, 1.6), f = u => [Math.cos(TAU * u - 1.2), Math.sin(TAU * u - 1.2)], L = [];
            wire(L, P, Array.from({ length: 73 }, (_, i) => [...f(i / 72), 0]), C.gold, 5, 0); const N = Math.round(170 * up); for (let i = 0; i < N; i++) { const a = -.15 + i / 60, b = a + 1 / 60, A = f(a), B = f(b), w = .8; face(L, [[...A, hz(a)], [...B, hz(a)], [B[0] * w, B[1] * w, hz(a)], [A[0] * w, A[1] * w, hz(a)]].map(P), RGB.blue, 0); }
            const s = at(4), u = s < 0 ? 0 : s < 3.2 ? 2.35 * ease(s / 3.2) : s < 4.6 ? mix(2.35, 1.75, ease((s - 3.2) / 1.4)) : mix(1.75, 2, ease((s - 4.6) / 1.1)); paint(g, L);
            [0, 1, 2].forEach(n => fade(g, on(1.7), () => { const p = P([...f(n), hz(n)]); q.say(String(n), 482, p[1] + 4, C.ink, 25); }));
            if (at(2) > 0) { const w = at(7) > 0 && at(7) < 5 ? .035 * Math.sin(at(7) * 5) * Math.sin(PI * cl(at(7) / 5)) : 0, a = P([...f(u + w), 0]), b = P([...f(u + w), hz(u + w)]); fade(g, on(3, .5), () => { K.line(g, a[0], a[1], b[0], b[1], 'rgba(255,255,255,.55)', 2.5, [6, 6]); K.dot(g, b[0], b[1] - 7, 11, C.rose); }); K.dot(g, a[0], a[1], 11, '#fff'); }
          }),
        { k: 'def', term: 'Fundamental group $\\pi_1(X)$', text: 'Loops from one fixed point. Two count as equal if one can be pulled into the other. Combine: first one loop, then the other. Inverse: the same loop backwards. For the circle, $\\pi_1 = \\mathbb Z$, the winding numbers. If every loop comes in, $X$ is **simply connected**.',
          n: "So loops from one point form a group. First one, then the other. To undo a loop, run it backwards. Loops that can be pulled into each other count as the same. For a circle, or a plane with one hole, this fundamental group is the whole numbers." },
        { k: 'q', q: 'The string is tied in this loop round a post. What is its winding number?', qn: 'Here is a loop round a post. What is its winding number?',
          fig: [{ t: 'path', pts: LIM, close: true, col: 'gold', w: 4 }, head3(LIM, 14, 'gold'), head3(LIM, 30, 'gold'), head3(LIM, 62, 'gold'), { t: 'circle', x: 705, y: 300, r: 9, fill: 'rose', col: 'rose' }],
          o: ['$0$', '$1$', '$2$', '$3$'], c: 2, a: '$2$',
          w: ['Walk from the post to the far outside: you cross the string twice, both times the same way', 'It crosses itself once, but crossings of the string with itself are not turns', '$1$ counts only the big loop and forgets the small one inside'],
          an: "Two. Walk from the post straight out to the right, and add up the crossings, plus for one direction and minus for the other. You meet two, both the same way." },
        fx('On a ball, and on a ring',
          "Now put loops on surfaces. On a ball, any loop slides off, and shrinks to nothing. On a ring, two kinds get stuck: once the long way, and once the short way. Any other loop is so many of one and so many of the other, in any order.",
          [T(245, 495, '$\\pi_1$ of a ball: nothing', 1.8, 'lime', 22, 'c'), T(690, 495, '$\\pi_1$ of a ring: pairs $(m, n)$', 3, 'lime', 22, 'c')],
          (g, q) => {
            const { C, at, on } = q, L = [], P = cam(.3, .5, 138, 245, 300), ax = unit([.45, -.72, .62]), e1 = unit([ax[1], -ax[0], 0]), e2 = [ax[1] * e1[2] - ax[2] * e1[1], ax[2] * e1[0] - ax[0] * e1[2], ax[0] * e1[1] - ax[1] * e1[0]], k = ease((at(1) - .8) / 3), th = mix(1.35, .015, k); surf(L, P, (u, v) => [Math.sin(v) * Math.cos(u), Math.sin(v) * Math.sin(u), Math.cos(v)], 0, TAU, .001, PI - .001, 34, 20, RGB.green);
            if (at(1) > 0) wire(L, P, Array.from({ length: 73 }, (_, i) => { const a = TAU * i / 72 * ease(at(1) / 1); return [0, 1, 2].map(m => 1.01 * (Math.cos(th) * ax[m] + Math.sin(th) * (Math.cos(a) * e1[m] + Math.sin(a) * e2[m]))); }), C.gold, 6, 12); paint(g, L);
            fade(g, on(2, .6), () => { const M = [], Q = cam(.5 + q.t * .05, .72, 150, 690, 300), f = (s, t) => { const r = 1 + .42 * Math.cos(t); return [r * Math.cos(s), r * Math.sin(s), .42 * Math.sin(t)]; }; surf(M, Q, f, 0, TAU, 0, TAU, 54, 20, RGB.violet); const tw = .12 * Math.sin(q.t * 3); wire(M, Q, Array.from({ length: 91 }, (_, i) => f(TAU * i / 90 * ease((at(2) - .8) / 1.4), 1.25 + tw)), C.gold, 6, 16); wire(M, Q, Array.from({ length: 49 }, (_, i) => f(-1.9 + tw - q.t * .05, TAU * i / 48 * ease((at(2) - 3) / 1.2))), C.blue, 6, 16); paint(g, M); });
          }),
      ] },

      { t: 'Two holes, and an argument', sub: 'Where order matters', s: [
        fx('Nought and nought, and still stuck',
          "Now two holes. Call it a, once round the left one. And b, once round the right one. Go a, then b. Then back round the left, and back round the right. Count the turns. Left: one there, one back: nought. Right: nought as well. So does it come in? No! With two holes, order matters. A letter cancels only if its own backwards stands right next to it.",
          [T(480, 145, '$a\\;\\,b\\;\\,a^{-1}\\,b^{-1}$', 4, 'ink', 32, 'c'), T(290, 500, 'left: $+1-1 = 0$', 6, 'gold', 21, 'c'), T(690, 500, 'right: $+1-1 = 0$', 7, 'blue', 21, 'c'), T(480, 200, '$\\ne e$', 9, 'rose', 29, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, B = [480, 465], H = [[265, 290], [695, 290]], seq = [[0, 1, 62, 1], [1, 1, 62, 2], [0, -1, 92, 4], [1, -1, 92, 4.6]], c = [C.gold, C.blue];
            H.forEach((h, i) => { K.dot(g, ...h, 42, '#06110d'); g.strokeStyle = C.rose; g.lineWidth = 3; g.beginPath(); g.arc(...h, 42, 0, TAU); g.stroke(); });
            let tip = null; seq.forEach(([n, d, r, k], i) => { const u = cl(at(k) / (i < 2 ? 1.7 : 1.3)); if (u <= 0) return; const Q = taut(B, H[n], r, d), t = K.poly(g, Q, ease(u), c[n], 5, i > 1 ? [12, 8] : null); if (u < 1) tip = t; [22, 52].forEach(j => { if (u > j / 72 + .05) K.head(g, ...Q[j - 2], ...Q[j], c[n], 19); }); });
            if (tip) K.dot(g, tip[0], tip[1], 11, '#fff'); K.dot(g, ...B, 11, '#fff');
          }),
        fx('How to hang a picture badly',
          "Here's a use for it. Hang a picture on two nails, with the string along that word. It holds. Now pull out the right nail. Every b becomes nothing. That leaves a, and a backwards, side by side. They cancel, and down it comes. Put it back, and pull out the left nail instead. Now b meets b backwards. Down again.",
          [T(700, 200, '$a\\,b\\,a^{-1}b^{-1}$', 1, 'ink', 29), ...[['$a\\;a^{-1} = e$', 5, 'gold', 7], ['$b\\;b^{-1} = e$', 8, 'blue', null]].map(([s, k, c, u]) => Object.assign(T(700, 270, s, k, c, 29), u ? { until: u } : {})), T(700, 385, 'either nail out:', 8.5, 'dim', 22), T(700, 422, 'it falls', 8.5, 'rose', 27)],
          (g, q) => {
            const { C, K, at, on } = q, sec = at(7) > 0, d = sec ? at(8.4) : at(5.7), out = sec ? at(7) - 1.3 : at(3), o = ease(out / .7), m = sec ? 0 : 1; g.fillStyle = 'rgba(159,179,164,.10)'; g.fillRect(70, 112, 590, 400);
            const gone = [0, 0]; gone[m] = ease((out - .5) / .9); gone[1 - m] = ease((d - .2) / .7); const s = Math.max(0, d - .75), drop = Math.min(60, 420 * s * s), tilt = -.13 * ease((s - .36) / .25);
            g.save(); g.beginPath(); g.rect(70, 112, 590, 400); g.clip(); fade(g, sec ? ease(at(7) / .6) : on(1), () => hung(g, q, gone, drop, tilt)); K.line(g, 70, 508, 660, 508, C.dim, 4); g.restore();
            NAIL.forEach(([x, y], i) => { const off = i === m ? o : 0; fade(g, 1 - off, () => { K.dot(g, x, y - 50 * off, 9, '#dfe7e2'); K.dot(g, x - 2, y - 2 - 50 * off, 4, '#8fa39a'); }); q.say(i ? 'b' : 'a', x + (i ? 46 : -46), y - 12, i ? C.blue : C.gold, 26); });
          }),
        { k: 'tip', warn: true, h: 'Nought turns is not enough', wrong: 'It goes nought times round each hole, so it can be pulled in',
          p: 'Write the loop as a word, and cancel only neighbours. $aba^{-1}b^{-1}$ has none, so it is stuck. On the ring, $ab = ba$: there you may sort first, and it does come in.',
          n: "So don't say: nought turns, so it comes in. Write down the word, and cancel only neighbours. On the ring it's different. There, a b is b a, so you may sort the letters first, and this very loop comes in.", strikeAt: 1, pAt: 1 },
        { k: 'calc', h: 'Three nails', q: 'Hang the picture on three nails, so that it falls whichever one you pull out. Find a word.', qn: 'Hang the picture on three nails, so that it falls whichever one you pull out. Find a word.',
          fig: [...[[640, 'gold', 'a'], [760, 'blue', 'b'], [880, 'green', 'c']].flatMap(([x, c, s]) => [{ t: 'circle', x, y: 210, r: 9, fill: 'ink', col: 'ink' }, T(x, 172, `$${s}$`, null, c, 26, 'c'), { t: 'line', x1: x, y1: 219, x2: 760, y2: 335, col: c, w: 3.5 }]), { t: 'rect', x: 690, y: 335, w: 140, h: 100, col: 'gold', fill: '#22463c' }],
          steps: [
            { s: '$w = aba^{-1}b^{-1}$', why: 'falls without $a$, and without $b$', n: 'You already have a word for two nails. Call the whole thing w.' },
            { s: 'Same trick again: $w\\,c\\,w^{-1}c^{-1}$', why: 'treat $w$ as one letter', n: 'Now treat w as one letter, and play the same trick with c.' },
            { s: '$w^{-1} = b\\,a\\,b^{-1}a^{-1}$', why: 'undo in the opposite order', n: 'You need w backwards. Undo each step, last one first: b, a, b back, a back.' },
            { s: 'No $c$: $\\;w\\,w^{-1} = e$. No $a$ or no $b$: $\\;w = e$, so $c\\,c^{-1} = e$', why: 'check every nail', n: 'Check it. Without c, w meets its own inverse. Without a, or without b, w is nothing, and c meets its inverse.' },
            { s: '$aba^{-1}b^{-1}$ $c$ $bab^{-1}a^{-1}$ $c^{-1}$', why: 'ten letters for three nails', n: 'So the string makes ten turns. Four nails would take twenty two.' } ] },
        { k: 'q', q: 'In the plane with two holes, which of these loops can be pulled in?', qn: 'In the plane with two holes, which of these loops can be pulled in?',
          o: ['$a\\,b\\,a^{-1}$', '$a\\,b^{-1}\\,b\\,a^{-1}$', '$a\\,b\\,a^{-1}\\,b^{-1}$', '$a\\,b\\,a\\,b$'], c: 1, a: '$a\\,b^{-1}\\,b\\,a^{-1} = a\\,a^{-1} = e$',
          w: ['$b^{-1}$ and $b$ are neighbours. Cancel them, and $a$, $a^{-1}$ become neighbours', '$a\\,b\\,a^{-1}$ still goes once round the right hole', '$a\\,b\\,a^{-1}\\,b^{-1}$: nought turns, but no neighbours to cancel', '$a\\,b\\,a\\,b$ goes twice round each'],
          an: "The second. B back and b stand side by side, so they go. Then a meets a back. The first still has one turn round the right hole." },
      ] },

      { t: 'What a loop can prove', sub: 'Points and roots that must exist', s: [
        fx('Suppose no point stays put',
          "Back to the map on the floor. Take a disc, and a continuous map f from the disc into itself. Suppose that no point stays put. Then draw a line from f of x, through x, and on to the rim. Call the point where it arrives r of x. Move x, and that point moves along smoothly. And if x is on the rim, r of x is x itself.",
          [T(590, 200, '$f(x) \\ne x$ for every $x$', 2, 'ink', 25), T(590, 280, 'so $r$ is continuous', 5, 'lime', 25), T(590, 335, 'from the disc to its rim', 5.5, 'ink', 22), T(590, 380, 'on the rim: $r(x) = x$', 6, 'ink', 22)],
          (g, q) => {
            const { C, K, at, on } = q, X = 300, Y = 318, R = 185, P = ([x, y]) => [X + R * x, Y - R * y]; K.dot(g, X, Y, R, 'rgba(140,200,255,.13)'); g.strokeStyle = C.blue; g.lineWidth = 4; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke();
            const s = Math.max(0, at(3)), x = pol(mix(.45 + .12 * Math.sin(s), 1, ease(at(6) / 1.2)), 30 + 17 * s), f = pol(.42, 200 + 20 * Math.sin(s * .8)), d = [x[0] - f[0], x[1] - f[1]], dd = d[0] * d[0] + d[1] * d[1], bb = f[0] * d[0] + f[1] * d[1], cc = f[0] * f[0] + f[1] * f[1] - 1, l = (-bb + Math.sqrt(bb * bb - dd * cc)) / dd, r = [f[0] + l * d[0], f[1] + l * d[1]], A = P(f), B = P(x), D = P(r);
            fade(g, on(1, .7), () => { fade(g, on(3, .6), () => { K.line(g, ...A, ...D, C.ink, 3); if (l > 1.15) K.head(g, ...B, mix(B[0], D[0], .6), mix(B[1], D[1], .6), C.ink, 16); }); K.dot(g, ...A, 10, C.rose); K.dot(g, ...B, 10, C.gold); fade(g, on(4, .5), () => { K.dot(g, ...D, 11, C.lime); q.say('r(x)', D[0] + (D[0] - X) * .19, D[1] + (D[1] - Y) * .15, C.lime, 23); }); q.say('f(x)', A[0] - 8, A[1] + 28, C.rose, 22); if (at(6) < 0) q.say('x', B[0] + 4, B[1] + 26, C.gold, 23); });
          }),
        fx('One turn cannot become none',
          "Now take the loop once round the rim, and pull it in across the disc. Let r push every moment of it out to the rim. You get a loop that shrinks to a point, and never leaves the rim. But it starts with one turn, and it ends with none. And a turn count can't change. So some point does stay put. Even on a crumpled map.",
          [T(250, 500, 'in the disc', 0, 'gold', 21, 'c'), T(700, 500, 'after $r$', 1, 'lime', 21, 'c'), T(480, 200, '$1$ turn', 3, 'gold', 25, 'c'), T(480, 310, '$0$ turns', 3.5, 'rose', 25, 'c'), T(480, 400, 'impossible', 4, 'lime', 23, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, R = 155, Y = 305, k = ease((at(0) - 2.2) / 4), rim = (X, a) => fade(g, a, () => { K.dot(g, X, Y, R, 'rgba(140,200,255,.13)'); g.strokeStyle = C.blue; g.lineWidth = 3; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke(); }); rim(250, 1); rim(700, on(1));
            g.strokeStyle = C.gold; g.lineWidth = 6; g.beginPath(); g.arc(250, Y, Math.max(3, R * (1 - .985 * k)), 0, TAU * ease(at(0) / 1.6)); g.stroke();
            fade(g, on(1), () => { const a = at(1) * 1.5, e = at(2) > 0 ? .5 : 1; g.globalAlpha *= e; g.strokeStyle = C.lime; g.lineWidth = 6; g.beginPath(); g.arc(700, Y, R, 0, TAU); g.stroke(); for (let i = 0; i < 12; i++) K.dot(g, 700 + R * Math.cos(a - i * .05), Y - R * Math.sin(a - i * .05), 12 - i * .6, C.lime); });
            fade(g, on(2), () => q.say('?', 700, Y + 4, C.rose, 92)); fade(g, on(3.5), () => { K.arrow(g, 480, 222, 480, 285, C.ink, 3, 1, 14); }); fade(g, on(4), () => K.line(g, 455, 268, 505, 238, C.rose, 5));
          }),
        fx('Every polynomial has a root',
          "Winding numbers find roots, too. Take a cubic polynomial, p. Let z run round a circle on the left, and p of z draws a loop on the right. Tiny circle, tiny loop: it doesn't go round nought at all. Now let the circle grow. In the end z cubed wins, and the loop goes round three times. But the number can only change when the loop crosses nought. So it has to cross. And every crossing is a root!",
          [T(235, 490, '$z$ on a circle', 2, 'gold', 22, 'c'), T(675, 490, '$p(z)$, drawn squeezed', 2.4, 'blue', 22, 'c')],
          (g, q) => {
            const { C, K, at, on } = q, X = 235, Y = 295, U = 66, rad = at(3) < 0 ? .25 : at(4) < 0 ? .25 : at(6) < 0 ? mix(.25, 2.5, cl(at(4) / Math.max(2, at(4) - at(5.6)))) : mix(mix(2.5, 1.45, ease((at(6) - .3) / 1.5)), 2.3, cl((at(7) - .2) / 3)), N = 400, sq = w => { const m = Math.hypot(...w), k = 168 * Math.log(1 + 1.6 * m) / Math.log(1 + 1.6 * 42) / (m || 1); return [675 + k * w[0], Y - k * w[1]]; };
            [[X, 178], [675, 178]].forEach(([x, r]) => { K.line(g, x - r, Y, x + r, Y, C.axis, 2); K.line(g, x, Y - r, x, Y + r - 5, C.axis, 2); });
            if (at(2) > 0) { const k = ease(at(2) / 2.5), Z = Array.from({ length: N + 1 }, (_, i) => pol(rad, 360 * i / N)), W = Z.map(poly3); let w = 0; for (let i = 1; i <= N; i++) { let d = Math.atan2(W[i][1], W[i][0]) - Math.atan2(W[i - 1][1], W[i - 1][0]); d -= TAU * Math.round(d / TAU); w += d; } w = Math.round(w / TAU); K.poly(g, Z.map(z => [X + U * z[0], Y - U * z[1]]), k, C.gold, 5); K.poly(g, W.map(sq), k, C.blue, 4); const i = Math.floor((q.t * 90) % N), z = Z[i], p = sq(W[i]); if (k >= 1) { K.dot(g, X + U * z[0], Y - U * z[1], 8, '#fff'); K.dot(g, p[0], p[1], 8, '#fff'); }
              ROOT.forEach(r => { if (Math.hypot(...r) < rad) { K.dot(g, X + U * r[0], Y - U * r[1], 8, C.lime); } }); if (k >= 1) { q.say(String(w), 890, 200, C.lime, 58); q.say(w === 1 ? 'turn' : 'turns', 890, 248, C.dim, 21); } }
            K.dot(g, 675, Y, 8, C.rose); q.say('0', 693, Y + 20, C.rose, 20);
          }),
        { k: 'calc', h: 'Count roots without finding them', q: 'How many roots of $z^5+3z+1$ have $|z| < 1$, and how many have $1 < |z| < 2$?', qn: 'How many roots of z to the five, plus three z, plus one, have size less than one? And how many lie between one and two?',
          fig: [{ t: 'line', x1: 590, y1: 300, x2: 930, y2: 300, col: 'dim', w: 1.5 }, { t: 'line', x1: 760, y1: 130, x2: 760, y2: 470, col: 'dim', w: 1.5 }, { t: 'circle', x: 760, y: 300, r: 76, col: 'gold' }, { t: 'circle', x: 760, y: 300, r: 152, col: 'blue' }, T(842, 322, '$1$', null, 'gold', 20), T(918, 322, '$2$', null, 'blue', 20), ...R5.map(z => S({ t: 'circle', x: 760 + 76 * z[0], y: 300 - 76 * z[1], r: 7, fill: 'lime', col: 'lime' }, 3))],
          steps: [
            { s: 'On $|z| = 1$: $\\;|3z| = 3$, but $|z^5+1| \\le 2$', why: 'find the biggest term', n: 'On the circle of size one, three z has size three. The rest never gets past two.' },
            { s: 'So $p$ turns as often as $3z$: once. $\\;1$ root', why: 'a dog on a short rope goes round the post as often as you', n: 'So p goes round nought as often as three z. Walk a dog round a post, on a rope too short to reach it: the dog goes round as often as you do. Once, so one root.' },
            { s: 'On $|z| = 2$: $\\;|z^5| = 32$, but $|3z+1| \\le 7$', why: 'now another term wins', n: 'At size two, z to the five has size thirty two, and the rest at most seven. So five turns, and five roots.' },
            { s: '$5-1 = 4$ roots between', why: 'and none on the circles', n: 'Five inside the big circle, one inside the small one. So four between.' } ] },
        fx('Comb a ball, comb a ring',
          "Now comb the hair on a ball, flat, all over. You can't: somewhere there's a whirl. Count how often the hair turns round each such spot, and add up. You always get chi: two, for a ball. So at this moment, there's a place on Earth with no breeze at all. On a ring, chi is nought. Comb it all the way round, and nothing goes wrong. That's why machines that hold hot plasma for fusion are rings.",
          [T(245, 500, '$\\chi = 2$: a whirl', 3, 'rose', 23, 'c'), T(695, 500, '$\\chi = 0$: no whirl', 5, 'lime', 23, 'c')],
          (g, q) => {
            const { C, at, on } = q, L = [], P = cam(.3, .5, 145, 245, 300), ax = unit([.32, -.78, .62]), e1 = unit([ax[1], -ax[0], 0]), e2 = [ax[1] * e1[2] - ax[2] * e1[1], ax[2] * e1[0] - ax[0] * e1[2], ax[0] * e1[1] - ax[1] * e1[0]]; surf(L, P, (u, v) => [Math.sin(v) * Math.cos(u), Math.sin(v) * Math.sin(u), Math.cos(v)], 0, TAU, .001, PI - .001, 34, 20, [70, 120, 96]);
            const sp = (th, a) => [0, 1, 2].map(m => 1.015 * (Math.cos(th) * ax[m] + Math.sin(th) * (Math.cos(a) * e1[m] + Math.sin(a) * e2[m]))), hair = (M, Q, f, c, w, z) => wire(M, Q, [0, 1, 2, 3].map(i => f(i / 3)), c, w, z); for (let j = 1; j <= 16; j++) { const th = j * .17, n = Math.max(5, Math.round(30 * Math.sin(th))), dr = Math.max(0, q.t) * .35; for (let i = 0; i < n; i++) { const a = TAU * i / n + dr + j; hair(L, P, k => sp(th, a + k * .17 / Math.sin(th)), C.gold, 3.4, 12); } } if (at(1) > 0) { const c = P(ax.map(x => x * 1.02)); L.push({ z: -1e4, d(g2) { g2.strokeStyle = C.rose; g2.lineWidth = 4; g2.globalAlpha *= on(1, .6); g2.beginPath(); g2.arc(c[0], c[1], 20, 0, TAU); g2.stroke(); } }); } paint(g, L);
            fade(g, on(4.8, .8), () => { const M = [], Q = cam(.5, .78, 152, 695, 300), f = (s, t) => { const r = 1 + .42 * Math.cos(t); return [r * Math.cos(s), r * Math.sin(s), .42 * Math.sin(t)]; }; surf(M, Q, f, 0, TAU, 0, TAU, 48, 18, [88, 78, 130]); const dr = q.t * .3; for (let j = 0; j < 12; j++) { const t = TAU * j / 12, r = 1 + .42 * Math.cos(t), n = Math.round(22 * r); for (let i = 0; i < n; i++) { const s = TAU * i / n + dr / r + j * .4; hair(M, Q, k => { const p = f(s + k * .17 / r, t); return [p[0] * 1.008, p[1] * 1.008, p[2] * 1.02]; }, C.gold, 3, 11); } } paint(g, M); });
          }),
        { k: 'q', q: 'On a planet shaped like a ball there are $7$ peaks and $4$ basins. A peak and a basin each count $+1$, a mountain pass $-1$. How many passes are there?', qn: 'A planet shaped like a ball has seven peaks and four basins. Peaks and basins count plus one each, and a mountain pass counts minus one. How many passes are there?',
          o: ['$2$', '$9$', '$11$', '$13$'], c: 1, a: '$7+4-s = 2$, so $s = 9$',
          w: ['The downhill arrows are a field, and its counts add up to $\\chi = 2$', '$11$ would make the sum $0$: a planet shaped like a ring', '$13$ has the wrong sign: $7+4-13 = -2$'],
          an: "Nine. The downhill arrows are a combed field, so everything adds up to two. Eleven would be right on a planet shaped like a ring." },
      ] },

      { t: 'Put it together', sub: 'A million dollars, and a ring of paper', s: [
        { k: 'tip', more: true, h: 'A million dollars, no thank you',
          p: 'On only one closed surface does every loop come in: the ball. Is it the same one dimension up? Poincaré asked in $1904$. Grigori Perelman proved it in $2002$ and $2003$, and turned down the Fields Medal and the million-dollar prize.',
          n: "Only on the ball does every loop come in. In nineteen hundred and four, Henri Poincaré asked if that still holds one dimension up. About a hundred years later, Grigori Perelman put the proof on the internet, in three papers. He was offered the Fields Medal, and a million dollars. He said no to both." },
        { k: 'xq', ctx: 'Let $A$ be a flat ring of paper, with both its rims, and $D$ a disc with its rim.', ctxn: 'Let A be a flat ring of paper, with both its rims, and D a disc with its rim.',
          fig: [{ t: 'art', x: 690, y: 425, s: .8, paths: [{ d: 'M-76,0 a76,76 0 1 0 152,0 a76,76 0 1 0 -152,0 Z M-32,0 a32,32 0 1 1 64,0 a32,32 0 1 1 -64,0 Z', fill: 'gold' }] }, { t: 'circle', x: 850, y: 425, r: 61, fill: 'blue', col: 'blue' }, T(690, 510, '$A$', null, 'gold', 23, 'c'), T(850, 510, '$D$', null, 'blue', 23, 'c')],
          parts: [
            { q: 'Every continuous map of $D$ into itself has a fixed point. Give a map of $A$ into itself that has none.', qn: 'Every continuous map of D into itself has a fixed point. Give a map of A into itself that has none.', m: 2,
              a: ['M1 turn $A$ about its centre, say by $90^\\circ$', 'A1 only the centre stays put, and it is not in $A$'],
              an: 'Turn it by ninety degrees. Only the centre stays put, and the centre is in the hole.' },
            { q: 'Prove that $A$ and $D$ are not homeomorphic.', qn: 'Prove that A and D are not homeomorphic.', m: 3,
              a: ['B1 a homeomorphism carries loops, and the pulling of loops, across', 'B1 in $D$ every loop can be pulled to a point', 'B1 in $A$ a loop round the hole has winding number $1$: stuck'], w: 'Part (a) is a second proof: one has the fixed point property, the other has not.',
              an: 'A homeomorphism carries loops across, and the pulling too. In the disc every loop comes in. In the ring, one that goes round the hole is stuck.' },
            { q: 'Take the centre out of $D$. Now loops cannot tell it from $A$. Are the two homeomorphic?', qn: 'Take the centre out of D. Now loops cannot tell it from A. Are the two homeomorphic?', m: 3,
              a: ['B1 no', 'M1 $A$ is closed and bounded, so it is compact', 'A1 without its centre $D$ is not closed, so not compact'], w: 'Equal groups never prove that two spaces are the same.',
              an: 'No. The ring has both rims, so it is closed and bounded: compact. The disc without its centre is not closed. Loops can tell spaces apart, but never prove that two are the same.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Continuous: what lands in an open set comes from an open set', 'Same space: continuous both ways', 'Different: take points out, check compactness, pull loops', 'Winding number: a whole number, so a small change cannot change it', 'Two holes: cancel only neighbours. $aba^{-1}b^{-1}$ is stuck', 'Loops prove fixed points, roots and whirls'],
          at: [0, .6, 1, 2, 3, 4],
          n: "Continuous means: test open sets backwards. To tell two spaces apart, take points out, or pull loops. A turn count is a whole number, so it can't creep. With two holes, cancel only neighbours. That number finds fixed points, roots, and a calm spot on a stormy planet." },
      ] },
    ] });
})();
