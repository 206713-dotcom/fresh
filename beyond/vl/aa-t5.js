// Abstract algebra, topic 5 — Groups as matrices, equations as shapes. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what we take apart gold, turns blue, flips rose, the plane green, answers lime, what fails rose.
(function () {
  const TAU = Math.PI * 2, RAD = Math.PI / 180, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const num = (v, d = 2) => { const s = Math.abs(v).toFixed(d); return (v < 0 && +s ? '−' : '') + s; };
  const circ = (g, x, y, r, c, w, dash) => { g.save(); g.strokeStyle = c; g.lineWidth = w || 2; if (dash) g.setLineDash(dash); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };
  // a two by two matrix of short words, its middle at (x, y)
  function matx(g, q, x, y, M, o = {}) {
    const { K, C } = q, w = o.w || 62, h = o.h || 44, px = o.px || 21, c = o.col || C.ink; [-1, 1].forEach(s => { g.save(); g.strokeStyle = C.dim; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x + s * (w - 10), y - h); g.lineTo(x + s * w, y - h); g.lineTo(x + s * w, y + h); g.lineTo(x + s * (w - 10), y + h); g.stroke(); g.restore(); });
    M.forEach((v, i) => q.say(v, x + (i % 2 ? 1 : -1) * w * .47, y + (i > 1 ? 1 : -1) * h * .5 + 1, (o.cols || [])[i] || c, px));
  }

  /* ---------- a water molecule: oxygen at (x, y), bonds L long, the hydrogens moved by d1 and d2 ---------- */
  const HA = 52.25 * RAD, HV = [[-Math.sin(HA), Math.cos(HA)], [Math.sin(HA), Math.cos(HA)]];
  function water(g, q, x, y, L, D, o = {}) {
    const { K, C } = q, sx = o.sx == null ? 1 : o.sx, k = L / 105, P = HV.map((h, i) => [x + sx * (L * h[0] + D[i][0]), y + L * h[1] + D[i][1]]), Ox = x + (D[2] || [0, 0])[0], Oy = y + (D[2] || [0, 0])[1];
    P.forEach(p => K.line(g, Ox, Oy, p[0], p[1], C.dim, 11 * k)); const H = i => { K.dot(g, ...P[i], 21 * k * (o.z ? 1 + .16 * o.z[i] : 1), i ? C.gold2 : C.ink); q.say('H', P[i][0], P[i][1] + 1, '#0a1914', 21 * k); };
    H(0); H(1); K.dot(g, Ox, Oy, 35 * k, C.rose); q.say('O', Ox, Oy + 1, '#0a1914', 30 * k); return [[Ox, Oy, 35 * k], [...P[0], 21 * k], [...P[1], 21 * k]];
  }
  /* ---------- the triangle and its moves: matrices [a b; c d], y up ---------- */
  const mul = (A, B) => [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]], rot = a => [Math.cos(a), -Math.sin(a), Math.sin(a), Math.cos(a)], flip = k => [1 - 2 * k, 0, 0, 1];
  const TRI = [90, 210, 330].map(a => [Math.cos(a * RAD), Math.sin(a * RAD)]), TC = ['gold', 'blue', 'rose'];
  function tri(g, q, x, y, R, M, r = 20) { const { K, C } = q, P = TRI.map(([a, b]) => [x + R * (M[0] * a + M[1] * b), y - R * (M[2] * a + M[3] * b)]); g.save(); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = 'rgba(159,224,182,.13)'; g.fill(); g.strokeStyle = C.green; g.lineWidth = 3.4; g.lineJoin = 'round'; g.stroke(); g.restore(); P.forEach((p, i) => { K.dot(g, ...p, r, K.col(TC[i])); q.say('ABC'[i], p[0], p[1] + 1, '#0a1914', r * 1.1); }); }

  // the two curves x² + y² = 5 and xy = c, and the four roots of x⁴ − 5x² + c² = 0
  const roots = c => { const D = 25 - 4 * c * c, z = D >= 0 ? [[(5 + Math.sqrt(D)) / 2, 0], [(5 - Math.sqrt(D)) / 2, 0]] : [[2.5, Math.sqrt(-D) / 2], [2.5, -Math.sqrt(-D) / 2]]; return z.flatMap(([a, b]) => { const m = Math.hypot(a, b), re = Math.sqrt((m + a) / 2), im = (b < 0 ? -1 : 1) * Math.sqrt(Math.max(0, (m - a) / 2)); return [[re, im], [-re, -im]]; }); };

  const tab = (rows, X, Y, dy, col) => rows.flatMap(([name, v, c], r) => [T(X[0], Y + r * dy, name, null, c || 'dim', 20, 'r'), ...v.map((s, i) => T(X[i + 1], Y + r * dy, s, null, c || col || 'ink', 21, 'c'))]);
  const arcP = (x, y, r, a, b) => Array.from({ length: 41 }, (_, i) => { const z = mix(a, b, i / 40) * RAD; return [x + r * Math.cos(z), y - r * Math.sin(z)]; });

  BVL.add('aa-t5', {
    title: 'Groups as matrices, equations as shapes',
    intro: 'A water molecule can shake in exactly three ways, and four small sums prove it. First a group is written in matrices, then in single numbers. After that, curves get the same treatment: count where they meet, and solve them the way you solve straight lines.',
    chapters: [
      { t: 'Three ways to shake', sub: 'What a water molecule can do', s: [
        fx('One oxygen, two hydrogens',
          "Here's a water molecule. It can shake. Both hydrogens go out, and both come in. That's one way. It can open and shut, like scissors. Two. Or one goes out while the other comes in. Three. And that's the lot: any small shake at all is a mix of these. Each one swallows infrared light, which is how water vapour holds in so much of the Earth's heat. But how do you know there isn't a fourth? You don't need a laboratory. You need four moves, and one small table.",
          [T(170, 425, 'both out, both in', 2, 'gold', 20, 'c'), T(480, 425, 'open and shut', 4, 'gold', 20, 'c'), T(790, 425, 'one out, one in', 6, 'gold', 20, 'c'), T(480, 490, 'why not a fourth?', 10, 'lime', 27, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, A = 23; [[170, 1.4, t => [[HV[0][0], HV[0][1]], [HV[1][0], HV[1][1]], [0, -.12]].map(v => v.map(z => z * A * t))], [480, 4, t => [[-HV[0][1], HV[0][0]], [HV[1][1], -HV[1][0]], [0, .1]].map((v, i) => v.map(z => z * A * 1.1 * t * (i < 2 ? 1 : 1)))], [790, 6, t => [[HV[0][0], HV[0][1]], [-HV[1][0], -HV[1][1]], [.14, 0]].map(v => v.map(z => z * A * t))]].forEach(([x, k, f], i) => {
              const a = i ? on(k) : 1, s = at(k) > 0 ? Math.sin(3.1 * at(k)) * cl(at(k) / .8) : 0; fade(g, a, () => { if (at(9) > 0) { const u = on(9, 1.6), P = Array.from({ length: 90 }, (_, j) => { const y = mix(118, 218, j / 89); return [x - 60 + j * .5 + 7 * Math.sin(j * .42 - 5 * at(9)), y]; }); K.poly(g, P, u, C.red, 3); } water(g, q, x, 265, 110, f(s)); });
            });
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Write a group in matrices, and then in single numbers', 'Take a representation apart with a few small sums', 'Count the vibrations of water', 'Say how often two curves meet, before you draw them', 'Solve curved equations the way you solve straight ones'],
          n: "So first we turn moves into numbers. Then we'll do the same to curves, and let the algebra do the looking." },
      ] },

      { t: 'Moves become matrices', sub: 'Representations', s: [
        fx('Six moves, six matrices',
          "Here's a triangle, with its centre at nought. It has six moves: three turns, if you count doing nothing, and three flips. Give each one a matrix. Here's a turn by a hundred and twenty degrees. Here's the flip, left to right. Now do the turn, then the flip. That's another flip, over a slanted line. Multiply the two matrices, and you get exactly that flip's matrix. So the group is now something you can calculate with.",
          [T(510, 190, 'flip', 4, 'rose', 21, 'c'), T(674, 190, 'turn', 3, 'blue', 21, 'c'), T(864, 190, 'slanted flip', 6, 'lime', 21, 'c'), T(674, 420, 'one move after another', 8, 'lime', 23, 'c'), T(674, 455, '$=$ one matrix times another', 8, 'lime', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = 225, Y = 335, R = 140, r = on(3, 1.2) * (1 - on(3.8, .5)) + on(5, 1.1), f = on(4, 1.2) * (1 - on(4.8, .5)) + cl((at(5) - 1.3) / 1.1), ml = (a, c, w) => K.line(g, X - 190 * Math.cos(a), Y + 190 * Math.sin(a), X + 190 * Math.cos(a), Y - 190 * Math.sin(a), c, w, [9, 8]);
            fade(g, Math.max(on(4, .4) * (1 - on(4.9, .3)), cl((at(5) - 1.1) * 3) * (1 - on(6, .4))), () => ml(Math.PI / 2, C.rose, 2.6)); fade(g, on(6), () => ml(30 * RAD, C.lime, 3.4)); K.dot(g, X, Y, 4, C.dim); tri(g, q, X, Y, R, mul(flip(ease(f)), rot(120 * RAD * r)));
            const s3 = '√3/2'; fade(g, on(4), () => matx(g, q, 510, 275, ['−1', '0', '0', '1'])); fade(g, on(3), () => matx(g, q, 674, 275, ['−1/2', '−' + s3, s3, '−1/2'], { w: 78, px: 19 })); fade(g, on(7), () => { q.say('=', 771, 276, C.ink, 30); matx(g, q, 864, 275, ['1/2', s3, s3, '−1/2'], { w: 72, px: 19, col: C.lime }); });
          }),
        { k: 'def', term: 'Representation',
          text: 'A matrix $\\rho(g)$ for every $g$ in $G$, with $\\rho(gh) = \\rho(g)\\,\\rho(h)$. Its size is its **dimension**. It is **irreducible**, an atom, if no smaller line or plane is carried into itself by every move. Maschke: for a finite group, every representation is a sum of atoms.',
          n: "That's called a representation. It's irreducible if no line or plane inside it is carried into itself by every move. Those are the atoms. The triangle's plane is one, because a third of a turn leaves no line where it was. And for a finite group, everything is a sum of atoms. That's Maschke's theorem." },
        fx('Three directions, split in two',
          "Now the same group, in space. Let it shuffle the three coordinates. Is that an atom? Look for something that never moves. Here: the arrow one, one, one. Shuffle its entries, and nothing happens. Flat across it lies a plane, where the entries add up to nought. Look at the three axes from there. They move exactly like the corners of our triangle. So three equals one plus two.",
          [T(590, 170, '$(x, y, z) \\to (z, x, y)$', 1, 'ink', 25), T(590, 255, '$(1, 1, 1)$ never moves', 4, 'gold', 23), T(590, 330, '$x+y+z = 0$, a plane', 6, 'green', 23), T(590, 420, '$3 = 1+2$', 9, 'lime', 34)],
          (g, q) => {
            const { K, C, at, on, t } = q, X = 290, Y = 350, s = 185, pit = .42, tt = at(1), n = Math.max(0, Math.floor(tt / 2.4)), a = (n + ease((tt % 2.4) / 1.3) * (tt > 0 ? 1 : 0)) * 120, P = (r, ang, h) => [X + s * r * Math.cos(ang * RAD), Y + s * r * Math.sin(ang * RAD) * Math.sin(pit) - s * h * Math.cos(pit)], R = Math.sqrt(2 / 3), H = 1 / Math.sqrt(3);
            fade(g, on(6), () => { const D = Array.from({ length: 61 }, (_, i) => P(1.28, i * 6, 0)); g.save(); g.beginPath(); D.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.fillStyle = 'rgba(159,224,182,.16)'; g.fill(); g.strokeStyle = C.green; g.lineWidth = 1.6; g.stroke(); g.restore(); });
            const ax = [0, 1, 2].map(i => 20 + i * 120 + a), ord = [0, 1, 2].sort((i, j) => Math.sin(ax[i] * RAD) - Math.sin(ax[j] * RAD));
            fade(g, on(7), () => { const Q = ax.map(z => P(R, z, 0)); g.save(); g.beginPath(); Q.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = 'rgba(159,224,182,.25)'; g.fill(); g.strokeStyle = C.green; g.lineWidth = 3; g.stroke(); g.restore(); ax.forEach((z, i) => K.line(g, ...P(R, z, H), ...Q[i], C.dim, 1.6, [4, 5])); });
            const diag = () => fade(g, on(4), () => { K.arrow(g, X, Y, ...P(0, 0, 1.15), C.gold, 6, 1, 17); q.say('(1, 1, 1)', X + 12, P(0, 0, 1.15)[1] - 18, C.gold, 23); });
            let d = 0; ord.forEach(i => { const p = P(R, ax[i], H); if (!d && Math.sin(ax[i] * RAD) > 0) { diag(); d = 1; } K.arrow(g, X, Y, ...p, K.col(['ink', 'blue', 'rose'][i]), 4.6, 1, 14); q.say('xyz'[i], X + (p[0] - X) * 1.12, p[1] - 14, K.col(['ink', 'blue', 'rose'][i]), 25); }); if (!d) diag();
          }),
        { k: 'q', q: 'The group of all shuffles of four things shuffles the four coordinates of a list. Why is that representation never an atom?', qn: 'Take all the shuffles of four things, and let them shuffle four coordinates. Why is that never an atom?',
          o: ['dimension $4$ is too big for an atom', 'the arrow $(1, 1, 1, 1)$ never moves', 'its matrices are full of noughts', 'some of the shuffles are odd'], c: 1, a: '$(1, 1, 1, 1)$ never moves',
          w: ['Its line is carried into itself by every move, so a piece of dimension $1$ splits off', 'Size alone decides nothing: atoms can have any dimension', 'Noughts depend on the axes you chose, and odd shuffles change nothing here'],
          an: "Because the arrow one, one, one, one never moves. So its line splits off, and three dimensions are left. Size isn't the reason: the card shuffles you'll meet later have an atom of dimension fifty one." },
      ] },

      { t: 'One number is enough', sub: 'Characters', s: [
        fx('What the axes cannot change',
          "There's a snag. A matrix depends on the axes you pick. Here's one flip, over a fixed line, with its four numbers. Now turn the axes, and watch. All four change, though the flip is the same. But add the top left to the bottom right. Nought. Always. That sum is the trace. So throw away the matrix, and keep its trace. It's called the character. And since our three flips differ only by turning the axes, all three get the same number.",
          [T(700, 455, '$\\chi(g) = \\mathrm{tr}\\,\\rho(g)$', 9, 'lime', 29, 'c'), T(700, 503, 'the character', 10, 'lime', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = 250, Y = 325, a = 65 * RAD, th = at(3) > 0 ? .55 * Math.max(0, at(3)) * cl(at(3) / 1.5) : 0, c = Math.cos(2 * (a - th)), s = Math.sin(2 * (a - th)), L = 180;
            fade(g, on(2), () => { K.line(g, X - L * Math.cos(a), Y + L * Math.sin(a), X + L * Math.cos(a), Y - L * Math.sin(a), C.rose, 3, [10, 8]); const E = [[-.42, -.62], [-.42, .62], [.46, .62], [.46, .34], [-.12, .34], [-.12, .1], [.28, .1], [.28, -.17], [-.12, -.17], [-.12, -.62]], M = [Math.cos(2 * a), Math.sin(2 * a), Math.sin(2 * a), -Math.cos(2 * a)]; [0, 1].forEach(k => { g.save(); g.beginPath(); E.forEach((e, i) => { let x = .95 + e[0] * .62, y = .55 + e[1] * .62; if (k) [x, y] = [M[0] * x + M[1] * y, M[2] * x + M[3] * y]; i ? g.lineTo(X + x * 100, Y - y * 100) : g.moveTo(X + x * 100, Y - y * 100); }); g.closePath(); g.globalAlpha *= k ? .4 : .75; g.fillStyle = C.gold; g.fill(); g.restore(); }); });
            fade(g, on(1), () => { const A = (z, cc, n) => { const x = X + 150 * Math.cos(z), y = Y - 150 * Math.sin(z); K.arrow(g, X, Y, x, y, cc, 5, 1, 15); q.say(n, X + 172 * Math.cos(z), Y - 172 * Math.sin(z), cc, 22); }; A(th, C.green, '1'); A(th + Math.PI / 2, C.blue, '2'); });
            fade(g, on(2.4), () => matx(g, q, 700, 230, [num(c), num(s), num(s), num(-c)], { w: 136, h: 78, px: 32, cols: at(5) > 0 ? [C.lime, C.dim, C.dim, C.lime] : [] }));
            fade(g, on(5), () => q.say(`${num(c)} ${c > 0 ? '−' : '+'} ${num(Math.abs(c))} = 0`, 700, 375, C.lime, 34));
          }),
        { k: 'draw', h: 'The whole triangle in nine numbers',
          n: "Now line them up. There are three kinds of move: do nothing, three flips, and two turns. The simplest atom writes one for everything. Another writes minus one for every flip. And our plane? Doing nothing has trace two. A flip has nought. A third of a turn has minus one. That's the entire table. Two things always hold. It's square: as many atoms as kinds of move. And the first column, squared and added, gives the size of the group.",
          items: [
            ...[[400, 'do nothing', 'gold'], [600, '$3$ flips', 'rose'], [800, '$2$ turns', 'blue']].map(([x, s, c], i) => T(x, 140, s, 1 + i * .25, c, 22, 'c')), { t: 'line', x1: 110, y1: 172, x2: 890, y2: 172, col: 'dim', w: 1.6, at: 1 },
            T(120, 215, 'always $1$', 2, 'dim', 22), ...[400, 600, 800].map(x => T(x, 215, '$1$', 2, 'ink', 29, 'c')), T(120, 285, 'the sign', 3, 'dim', 22), ...['1', '-1', '1'].map((s, i) => T(400 + 200 * i, 285, `$${s}$`, 3, 'ink', 29, 'c')), T(120, 355, 'the plane', 4, 'green', 22), T(400, 355, '$2$', 5, 'green', 29, 'c'), T(600, 355, '$0$', 6, 'green', 29, 'c'), T(800, 355, '$-1$', 7, 'green', 29, 'c'),
            T(800, 400, '$2\\cos 120^\\circ$', 7, 'dim', 18, 'c'), T(640, 462, '$3$ kinds, $3$ atoms', 10, 'lime', 23), { t: 'hl', x: 345, y: 186, w: 110, h: 200, at: 11 }, T(400, 462, '$1^2+1^2+2^2 = 6$', 11, 'gold', 25, 'c') ] },
        fx('A detector for atoms',
          "Why is that table so useful? Write out two rows, with one column for each of the six moves. Multiply downwards, and add. Two, then nothing from the flips, then minus one, and minus one. Nought. Two different atoms always give nought. Now the plane with itself. Four, and one, and one: six. Divide by the size of the group, and you get one. So this sum is a detector. Feed it anything, and it says how often each atom is inside.",
          [T(480, 495, '$\\langle\\chi,\\psi\\rangle = \\tfrac{1}{|G|}\\sum_g \\chi(g)\\,\\overline{\\psi(g)}$', 9, 'lime', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 320 + 92 * i, two = on(6, .7), SG = [1, -1, -1, -1, 1, 1], PL = [2, 0, 0, 0, -1, -1], top = SG.map((v, i) => mix(v, PL[i], two)), names = ['nothing', 'flip', 'flip', 'flip', 'turn', 'turn'], cc = ['gold', 'rose', 'rose', 'rose', 'blue', 'blue'];
            fade(g, on(1), () => { names.forEach((s, i) => q.say(s, X(i), 130, K.col(cc[i]), 19)); q.say(two < .5 ? 'the sign' : 'the plane', 235, 180, two < .5 ? C.ink : C.green, 21, 'right'); q.say('the plane', 235, 232, C.green, 21, 'right'); top.forEach((v, i) => { q.say(num(Math.round(v), 0), X(i), 181, two > .02 && two < .98 ? 'rgba(0,0,0,0)' : two < .5 ? C.ink : C.green, 27); q.say(num(PL[i], 0), X(i), 233, C.green, 27); }); });
            const B = 370, go = i => two < .01 ? on(2 + (i < 1 ? 0 : i < 4 ? .35 : .7) + .5, .6) : on(6.6 + (i < 1 ? 0 : i < 4 ? .2 : .45 + .12 * (i - 4)), .6), V = two < .01 ? SG : PL; fade(g, on(2), () => { q.say('multiply', 235, 300, C.dim, 21, 'right'); K.line(g, 270, 258, 830, 258, C.dim, 1.6); K.line(g, 270, B, 830, B, C.dim, 2); });
            let sum = 0; PL.forEach((p, i) => { const v = p * V[i], k = go(i); if (at(2) < 0 || (two > 0 && two < .01) || (two >= .01 && at(6.5) < 0)) return; sum += v * k; g.save(); g.globalAlpha *= .85 * k; g.fillStyle = v < 0 ? C.rose : C.lime; g.fillRect(X(i) - 24, v > 0 ? B - v * 20 * k : B, 48, Math.abs(v) * 20 * k); g.restore(); if (k > .5) q.say(num(v, 0), X(i), v > 0 ? B - v * 20 - 15 : B + Math.abs(v) * 20 + 17, v < 0 ? C.rose : C.lime, 22); });
            fade(g, at(6) < 0 ? on(4, .5) : on(7, .5) , () => q.say(at(6) < 0 ? 'total  0' : at(8) > 0 ? 'total  6,   6 ÷ 6 = 1' : 'total  6', 480, 434, at(6) < 0 ? C.rose : C.lime, 31));
          }),
        { k: 'calc', h: 'Take it apart', q: 'Shuffling three coordinates has the character $\\pi = (3, 1, 0)$: how many coordinates stay put. Which atoms are in it?',
          qn: 'Shuffling three coordinates has the character three, one, nought. That just counts the coordinates that stay put. Which atoms are in it, and how often?',
          fig: [...tab([['', ['$1$', '$3$', '$2$'], 'dim'], ['always $1$', ['$1$', '$1$', '$1$']], ['the sign', ['$1$', '$-1$', '$1$']], ['the plane', ['$2$', '$0$', '$-1$'], 'green'], ['$\\pi$', ['$3$', '$1$', '$0$'], 'gold']], [690, 740, 797, 854], 165, 58), T(595, 165, 'how many', null, 'dim', 18), { t: 'line', x1: 590, y1: 194, x2: 880, y2: 194, col: 'dim', w: 1.6 }, { t: 'line', x1: 590, y1: 368, x2: 880, y2: 368, col: 'dim', w: 1.6 }, ...[[1, 223, '$\\times1$', 'lime'], [1, 281, '$\\times0$', 'dim'], [2, 339, '$\\times1$', 'lime']].map(([s, y, x, c]) => S(T(917, y, x, null, c, 20, 'c'), s - 1)), S(T(765, 455, '$\\pi = 1+\\text{plane}$', null, 'lime', 25, 'c'), 2)],
          steps: [
            { s: 'Always $1$: $\\tfrac16(3\\cdot1+3\\cdot1+2\\cdot0) = 1$', why: 'the middle column counts three times', n: 'Against the first row: three, plus three flips giving one each, plus nothing. Six over six is one.' },
            { s: 'Sign: $\\tfrac16(3-3+0) = 0$', why: 'the flips turn negative', n: 'Against the sign: three, minus three. Nought, so it isn\'t in there.' },
            { s: 'Plane: $\\tfrac16(3\\cdot2+0+0) = 1$', why: 'dimensions: $3 = 1+2$', n: 'And against the plane: six, over six, is one. So it splits into the fixed arrow and the plane. Same answer as the picture, from three tiny sums.' } ] },
        { k: 'tip', warn: true, h: 'Count every move', wrong: '$\\langle\\pi, 1\\rangle = \\tfrac16(3+1+0) = \\tfrac23$', strikeAt: 2,
          p: 'A column stands for a whole kind of move. There are three flips, so that column counts three times: $\\tfrac16(3+3\\cdot1+0) = 1$.',
          n: "Here's the slip everyone makes once. Three columns, so they add three numbers. But there are three flips, so that column counts three times. And look at the alarm bell: two thirds of an atom. If it isn't whole, you've forgotten a size." },
        { k: 'q', q: 'For the triangle\'s group, $\\chi = (4, 0, 1)$. You find $\\langle\\chi,\\chi\\rangle = \\tfrac16(16+0+2) = 3$. What is $\\chi$ made of?', qn: 'A character of the triangle\'s group is four, nought, one. Its sum with itself comes to three. What is it made of?',
          o: ['one atom, used three times', 'three different atoms', 'one atom of dimension $3$', 'nothing: $3$ is a mistake'], c: 1, a: 'Three different atoms: $1+\\text{sign}+\\text{plane}$',
          w: ['$\\langle\\chi,\\chi\\rangle$ is the sum of the **squares** of how often each atom appears', '$3 = 1^2+1^2+1^2$ is the only way. Check: $1+1+2 = 4$', 'One atom three times would give $3^2 = 9$; a single atom gives $1$'],
          an: "Three different atoms. That sum adds up the squares of how often each one appears, and three is only one plus one plus one. The same atom three times would give nine. And a single atom always gives one: that's the test." },
        { k: 'q', q: 'A group has $24$ elements and five kinds of move. Two of its atoms have dimension $1$. The other three have dimensions', qn: 'A group has twenty four elements, and five kinds of move. Two of its atoms have dimension one. What about the other three?',
          o: ['$7, 7, 8$', '$2, 2, 4$', '$2, 3, 3$', '$3, 3, 3$'], c: 2, a: '$2, 3, 3$',
          w: ['The **squares** add up to $24$: $1+1+4+9+9 = 24$', '$7, 7, 8$ adds up the dimensions without squaring', '$2, 2, 4$ makes $24$ by itself, and forgets the two ones', '$3, 3, 3$ gives $29$'],
          an: "Two, three, three. The squares must make twenty four, and one plus one plus four plus nine plus nine does. Seven, seven, eight forgets to square. Two, two, four forgets the two ones." },
      ] },

      { t: 'Back to the water', sub: 'Counting shakes', s: [
        fx('Nine numbers, four moves',
          "Water has four moves. Do nothing. Half a turn. A mirror lying flat in the molecule, and another standing across it. Three atoms, each free in three directions: that's nine numbers, so it's nine dimensional. And the trace only notices atoms that stay put. Nothing moves: nine. In the half turn, only the oxygen stays, and it gives minus one. In the flat mirror all three stay, and give one each. Three. Across, just the oxygen. One.",
          [...[['do nothing', 1], ['half turn', 2], ['flat mirror', 3], ['mirror across', 3.5]].map(([s, k], i) => T(128 + 235 * i, 130, s, k, 'dim', 21, 'c')), ...[['$3\\times3$', 6], ['$1\\times(-1)$', 7], ['$3\\times1$', 8], ['$1\\times1$', 10]].map(([s, k], i) => T(128 + 235 * i, 395, s, k, 'ink', 23, 'c')), ...[['$9$', 6.5], ['$-1$', 7.5], ['$3$', 9], ['$1$', 11]].map(([s, k], i) => T(128 + 235 * i, 450, s, k, 'gold', 38, 'c')), T(480, 508, 'atoms that stay $\\times$ what each one gives', 5, 'lime', 20, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, O3 = [[0, 0], [0, 0]], k0 = [1, 2, 3, 3.5], lit = [6, 7, 8, 10], w = (k, p) => { const s = at(k); if (s < 0) return 0; const n = Math.floor(s / p); return n + ease((s - n * p) / (p * .55)); };
            [0, 1, 2, 3].forEach(i => fade(g, i ? on(k0[i]) : 1, () => { const x = 128 + 235 * i, y = 215, L = 88; let A;
              if (i === 1) { const a = w(2, 2.6) * Math.PI, c = Math.cos(a), s = Math.sin(a); K.line(g, x, 158, x, 345, C.blue, 2.4, [8, 7]); A = water(g, q, x, y, L, O3, { sx: c, z: [s, -s] }); } else if (i === 2) { g.save(); g.fillStyle = 'rgba(140,200,255,.15)'; g.strokeStyle = C.blue; g.lineWidth = 2.4; g.fillRect(x - 103, 162, 206, 175); g.strokeRect(x - 103, 162, 206, 175); g.restore(); A = water(g, q, x, y, L, O3); } else if (i === 3) { const a = w(3.5, 2.6), c = Math.cos(a * Math.PI); A = water(g, q, x, y, L, O3, { sx: c }); K.line(g, x, 158, x, 345, C.blue, 5); g.save(); g.fillStyle = 'rgba(140,200,255,.22)'; g.beginPath(); g.moveTo(x, 158); g.lineTo(x + 26, 146); g.lineTo(x + 26, 333); g.lineTo(x, 345); g.fill(); g.restore(); } else A = water(g, q, x, y, L, O3);
              const a = on(lit[i], .5); fade(g, a, () => A.slice(0, i === 0 || i === 2 ? 3 : 1).forEach(p => circ(g, p[0], p[1], p[2] + 5, C.lime, 4))); }));
          }),
        { k: 'calc', h: 'How many shakes?', q: 'Water\'s nine directions have the character $\\Gamma = (9, -1, 3, 1)$. Which atoms are in it, and how many of them are shakes?',
          qn: 'Water\'s nine directions have the character nine, minus one, three, one. Which atoms are in it? And how many of them are real shakes?',
          fig: [...tab([['', ['$1$', '$1$', '$1$', '$1$'], 'dim'], ['$A_1$', ['$1$', '$1$', '$1$', '$1$']], ['$A_2$', ['$1$', '$1$', '$-1$', '$-1$']], ['$B_1$', ['$1$', '$-1$', '$-1$', '$1$']], ['$B_2$', ['$1$', '$-1$', '$1$', '$-1$']], ['$\\Gamma$', ['$9$', '$-1$', '$3$', '$1$'], 'gold']], [630, 696, 750, 806, 860], 160, 55), T(566, 160, 'how many', null, 'dim', 17), { t: 'line', x1: 590, y1: 187, x2: 880, y2: 187, col: 'dim', w: 1.6 }, { t: 'line', x1: 590, y1: 407, x2: 880, y2: 407, col: 'dim', w: 1.6 }, ...[[215, '$3$', 0], [270, '$1$', 1], [325, '$2$', 1], [380, '$3$', 1]].map(([y, s, k]) => S(T(920, y, s, null, 'lime', 26, 'c'), k))],
          steps: [
            { s: '$A_1$: $\\tfrac14(9-1+3+1) = 3$', why: 'four moves, each its own kind', n: 'Four moves, and each is a kind of its own, so every atom has dimension one. Against the first row: nine, minus one, plus three, plus one is twelve. Over four: three times.' },
            { s: '$A_2$: $\\tfrac14\\cdot4 = 1$, $\\;B_1$: $\\tfrac14\\cdot8 = 2$, $\\;B_2$: $\\tfrac14\\cdot12 = 3$', why: 'check: $3+1+2+3 = 9$', n: 'The same sum with the other rows gives one, two, and three. Together that\'s nine, as it must be.' },
            { s: 'Sliding: $A_1, B_1, B_2$', why: 'the whole molecule moves along $x$, $y$ or $z$', n: 'But not everything here is a shake. Slide the whole molecule along, in three directions, and nothing has shaken. Those use up three.' },
            { s: 'Spinning: $A_2, B_1, B_2$', why: 'it turns about three axes', n: 'Spin it, about three axes. That\'s three more gone.' },
            { s: 'Left: $2A_1+B_2$, so $3$ shakes', why: '$9-3-3 = 3$', n: 'What\'s left is three. Two keep the molecule symmetric: both out, and the scissors. The third, one out and one in, flips its sign in the mirror. There is no fourth.' } ] },
        { k: 'tip', more: true, h: 'How long to shuffle a pack?',
          p: 'Swap two random cards, again and again. On each atom, one average swap is a plain number. The slow one has dimension $51$ and factor $1-\\tfrac{2}{52}$. About $\\tfrac12\\cdot52\\ln52 \\approx 103$ swaps mix the pack (Diaconis and Shahshahani, 1981).',
          n: "The same idea tells you how to mix cards. Swap two at random, again and again. On every atom, an average swap just multiplies by a number. The slow atom has dimension fifty one, and loses one part in twenty six each time. So it takes about a hundred and three swaps. Well before that, the pack is hardly mixed." },
      ] },

      { t: 'Where curves meet', sub: 'Count before you look', s: [
        fx('The points that vanish',
          "Now the same trick on curves: let algebra do the looking. Here's a circle, and here's x y equals two. They meet four times. Put y equals two over x into the circle, and you get one equation for x, of degree four. Its four roots are on the right. Now push the second curve out. The points close in. They touch. And they're gone! But look at the roots. There are still four. They've only stepped off the line, and become complex.",
          [T(258, 508, '$x^2+y^2 = 5$', 1, 'blue', 20, 'c'), T(258, 132, '$xy = c$', 1.5, 'rose', 20, 'c'), T(715, 132, '$x^4-5x^2+c^2 = 0$', 3, 'gold', 23, 'c'), T(715, 508, 'all four roots $x$, complex ones too', 4, 'dim', 19, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = 58, X = 258, Y = 318, X2 = 715, k = ease(at(5) / (at(5) - at(7) || 1) * .95), c = at(5) < 0 ? 2 : at(7) < 0 ? mix(2, 2.5, k) : mix(2.5, 3.6, ease(at(7.6) / 3.2)), P = (x, y) => [X + u * x, Y - u * y];
            K.arrow(g, X - 190, Y, X + 195, Y, C.axis, 1.8, 1, 9); K.arrow(g, X, Y + 168, X, Y - 168, C.axis, 1.8, 1, 9); q.say('x', X + 207, Y, C.dim, 19); q.say('y', X + 15, Y - 160, C.dim, 19);
            fade(g, on(1), () => circ(g, X, Y, Math.sqrt(5) * u, C.blue, 3.6)); fade(g, on(1.5), () => [1, -1].forEach(s => { const a = c / 2.85, Q = Array.from({ length: 61 }, (_, i) => { const x = a * (2.85 / a) ** (i / 60); return P(s * x, s * c / x); }); K.poly(g, Q, 1, C.rose, 3.6); }));
            const R = roots(c), real = 25 - 4 * c * c >= -1e-9; fade(g, on(2), () => { if (real) R.forEach(z => K.dot(g, ...P(z[0], c / z[0]), 9, C.lime)); });
            fade(g, on(4), () => { K.arrow(g, X2 - 190, Y, X2 + 195, Y, C.axis, 1.8, 1, 9); K.arrow(g, X2, Y + 158, X2, Y - 158, C.axis, 1.8, 1, 9); q.say('real', X2 + 190, Y + 20, C.dim, 18); q.say('imaginary', X2 + 12, Y - 148, C.dim, 18, 'left'); R.forEach(z => { if (Math.abs(z[1]) > .03) K.line(g, X2 + u * z[0], Y, X2 + u * z[0], Y - u * z[1], 'rgba(228,238,178,.4)', 1.6, [4, 5]); K.dot(g, X2 + u * z[0], Y - u * z[1], 9, C.lime); }); });
            fade(g, on(3), () => q.say('c = ' + c.toFixed(1), X + 190, 160, C.rose, 24));
          }),
        { k: 'def', term: 'Bézout\'s theorem',
          text: 'Two curves of degree $m$ and $n$, with no common piece, meet in exactly $m\\cdot n$ points. Count fairly: **1** complex points too, **2** points at infinity too, **3** a touch counts twice, or more.',
          n: "So here's the rule. Curves of degree m and n meet m times n times. Always, as long as they don't share a whole piece. But you have to count fairly: complex points, points at infinity, and a touch counts as two." },
        fx('Two circles, and two missing points',
          "Test it. Two circles have degree two each, so they should meet four times. You only ever see two. Where are the others? Subtract one equation from the other, and the squares cancel. What's left is a straight line, through the two points you see. So the other two can't be anywhere on the page. They're at infinity. Far out, only the squares matter, so x squared plus y squared is nought. That gives y equals plus or minus i x: two complex directions, and every circle on Earth goes through both.",
          [T(560, 160, 'the squares cancel:', 4, 'dim', 20), T(560, 200, 'circle $-$ circle $=$ line', 4, 'gold', 25), T(560, 290, 'far out: $x^2+y^2 = 0$', 8, 'ink', 24), T(560, 340, '$y = \\pm i\\,x$', 9, 'rose', 27), T(560, 430, '$2+2 = 4$', 9.6, 'lime', 33)],
          (g, q) => {
            const { K, C, t, on } = q, X = 190, Y = 320, R = 125, r = 100, d = 145 + 38 * Math.sin(.7 * t), a = (d * d + R * R - r * r) / (2 * d), h = Math.sqrt(Math.max(0, R * R - a * a)); circ(g, X, Y, R, C.blue, 3.6); circ(g, X + d, Y, r, C.rose, 3.6);
            fade(g, on(5), () => K.line(g, X + a, 130, X + a, 510, C.gold, 3.4)); fade(g, on(2), () => { K.dot(g, X + a, Y - h, 9, C.lime); K.dot(g, X + a, Y + h, 9, C.lime); });
          }),
        { k: 'q', q: 'In how many real points do $y = x^2-2$ and $x = y^2-2$ meet?', qn: 'Two parabolas: one opens upwards, and the other lies on its side. The equations are on the board. In how many points do they meet?',
          o: ['$1$', '$2$', '$3$', '$4$'], c: 3, a: '$4$, as Bézout allows: $2\\cdot2$',
          w: ['On $y = x$: $x^2-x-2 = 0$, so $x = 2$ or $-1$', 'Off it: $x+y = -1$, so $x^2+x-1 = 0$: two more real points', '$2$ comes from thinking of a line and a parabola, or from stopping at $y = x$'],
          an: "Four. Two times two, and here all of them are real. Two sit on the line y equals x: that's where most people stop. The other two are mirror images of each other, one on each side." },
      ] },

      { t: 'Gauss, for curves', sub: 'Cancel the leaders', s: [
        { k: 'calc', h: 'Where does the elbow go?', q: 'A robot arm has lengths $2$ and $1$. Its shoulder is at $(0, 0)$ and its hand must reach $(2, 1)$. Where can the elbow $(a, b)$ be?',
          qn: 'A robot\'s upper arm has length two, and its forearm length one. The shoulder is at nought, nought. The hand must reach two, one. Where can the elbow be?',
          fig: [{ t: 'path', pts: arcP(600, 440, 220, -12, 100), col: 'blue', w: 2.6, dash: [7, 7] }, { t: 'circle', x: 820, y: 330, r: 110, col: 'rose', w: 2.6, dash: [7, 7] }, { t: 'circle', x: 600, y: 440, r: 9, fill: 'ink' }, { t: 'circle', x: 820, y: 330, r: 9, fill: 'gold', col: 'gold' }, T(600, 468, 'shoulder', null, 'dim', 18, 'c'), T(834, 312, 'hand', null, 'gold', 19), S({ t: 'line', x1: 752, y1: 180, x2: 842, y2: 0, col: 'gold' }, 9), S({ t: 'line', x1: 840, y1: 480, x2: 705, y2: 210, col: 'gold', w: 2.4 }, 1), S({ t: 'line', x1: 600, y1: 440, x2: 820, y2: 440, col: 'lime', w: 7 }, 3), S({ t: 'line', x1: 820, y1: 440, x2: 820, y2: 330, col: 'lime', w: 7 }, 3), S({ t: 'line', x1: 600, y1: 440, x2: 732, y2: 264, col: 'green', w: 7 }, 3), S({ t: 'line', x1: 732, y1: 264, x2: 820, y2: 330, col: 'green', w: 7 }, 3)].filter(o => o.step !== 9),
          steps: [
            { s: '$a^2+b^2 = 4$, $\\;(2-a)^2+(1-b)^2 = 1$', why: 'the elbow lies on two circles', n: 'The elbow is two away from the shoulder, and one away from the hand. So it lies on two circles.' },
            { s: 'Subtract: $4a+2b = 8$, so $b = 4-2a$', why: 'circle minus circle is a line', n: 'You know this trick. Subtract, and the squares cancel. A line: b is four, minus two a.' },
            { s: '$5a^2-16a+12 = 0$: $\\;a = 2$ or $a = 1.2$', why: 'put $b$ into the first circle', n: 'Put that into the first circle. A quadratic in a, and its roots are two, and one point two.' },
            { s: 'Elbow at $(2, 0)$ or $(1.2, 1.6)$', why: 'check: $1.2^2+1.6^2 = 4$', n: 'So the elbow goes low, at two, nought. Or high, at one point two, one point six. Your own arm does one of these. A robot with six joints can have up to sixteen answers.' } ] },
        { k: 'eq', h: 'When the squares don\'t cancel by luck', lines: ['f = x^2-y, \\qquad g = xy-1', 'y\\,f-x\\,g = x-y^2', 'x = y^2: \\quad xy-1 \\;\\to\\; y^3-1', '\\{\\; x-y^2, \\;\\; y^3-1 \\;\\}'], box: 3, at: [1, 3, 5, 7], note: 'A Gröbner basis: the same solutions, now a staircase.',
          n: "That time, the squares cancelled by luck. Usually they don't. So do what Gauss does with straight lines. Pick the leading terms, and make them cancel: y times f, minus x times g. Out comes something new: x equals y squared. Use it to tidy up the others. Now the last equation has only y in it. Solve that, and climb back up. This is a Gröbner basis. Bruno Buchberger found the method as a student, and named it after his teacher." },
        fx('A theorem that proves itself',
          "Here's what that buys you. Take a half circle, and any point C on it. Is the angle at C always a right angle? It is, if x plus one, times x minus one, plus y squared is nought. Multiply out. That's x squared, plus y squared, minus one. But that's just the circle's own equation! So it's nought all the way round. Take C off the circle, and it isn't. Proved, without trusting the picture. A computer does hundreds of school theorems like this.",
          [T(545, 165, '$C$ is on $\\;x^2+y^2-1 = 0$', 1, 'blue', 21), T(545, 240, '$(x+1)(x-1)+y\\cdot y$', 3, 'gold', 25), T(545, 290, '$= x^2+y^2-1$', 5, 'gold', 25)],
          (g, q) => {
            const { K, C, t, at, on } = q, X = 265, Y = 375, R = 185, a = (90 + 55 * Math.sin(.8 * t)) * RAD, off = at(8) > 0 ? .3 * Math.sin(Math.PI * cl(at(8) / (at(8) - at(9) || 1))) : 0, rr = 1 - off, x = rr * Math.cos(a), y = rr * Math.sin(a), P = [X + R * x, Y - R * y], A = [X - R, Y], B = [X + R, Y];
            g.save(); g.strokeStyle = C.blue; g.lineWidth = 3.4; g.beginPath(); g.arc(X, Y, R, Math.PI, 0); g.stroke(); g.restore(); K.line(g, ...A, ...B, C.dim, 2.4); q.say('(−1, 0)', A[0] + 8, Y + 25, C.dim, 19); q.say('(1, 0)', B[0], Y + 25, C.dim, 19);
            fade(g, on(1), () => { K.line(g, ...A, ...P, C.gold2, 3.6); K.line(g, ...B, ...P, C.gold2, 3.6); const u = [A, B].map(z => { const d = [z[0] - P[0], z[1] - P[1]], l = Math.hypot(...d); return [d[0] / l * 20, d[1] / l * 20]; }); g.save(); g.strokeStyle = off > .02 ? C.rose : C.lime; g.lineWidth = 2.6; g.beginPath(); g.moveTo(P[0] + u[0][0], P[1] + u[0][1]); g.lineTo(P[0] + u[0][0] + u[1][0], P[1] + u[0][1] + u[1][1]); g.lineTo(P[0] + u[1][0], P[1] + u[1][1]); g.stroke(); g.restore(); K.dot(g, ...P, 9, C.ink); q.say('C', P[0], P[1] - 22, C.ink, 23); });
            const v = x * x + y * y - 1; fade(g, on(3), () => { q.say('right now it is', 545, 368, C.dim, 20, 'left'); q.say(num(v), 545, 422, Math.abs(v) < .005 ? C.lime : C.rose, 50, 'left'); });
          }),
        { k: 'q', q: 'You run the method on some equations, and the basis comes out as $\\{1\\}$. What have you learned?', qn: 'You run that method on some equations, and all that\'s left is the single number one. What have you learned?',
          o: ['the answer is $x = 1$', 'there is exactly one solution', 'there is no solution at all', 'every point is a solution'], c: 2, a: 'No solution, not even a complex one',
          w: ['At a solution every equation is $0$, so anything built from them is $0$ too. But $1 \\ne 0$', 'Example: $xy = 1$ and $x^2y = 0$. Then $y\\cdot(x^2y)-(xy+1)(xy-1) = 1$', 'Hilbert\'s Nullstellensatz: no complex solution means such a certificate always exists'],
          an: "There's no solution at all. At a solution, every equation is nought, so whatever you build from them is nought. If you can build one, then one is nought. It's a certificate that anybody can check. And Hilbert proved that it always exists when there are no complex solutions." },
      ] },

      { t: 'Your turn', sub: 'A pyramid and a parabola', s: [
        { k: 'xq', ctx: 'A tetrahedron has $12$ turns, of four kinds: $1$ that does nothing, $3$ half turns, $4$ third-turns one way and $4$ the other way. They shuffle its $4$ corners, with the character $\\chi = (4, 0, 1, 1)$.', ctxn: 'A tetrahedron has twelve turns, of four kinds. One does nothing. Three are half turns. Four are a third of a turn one way, and four the other way. They shuffle its four corners, with the character four, nought, one, one.',
          fig: [{ t: 'path', pts: [[640, 480], [860, 500], [765, 372]], close: true, col: 'green', w: 3 }, { t: 'path', pts: [[860, 500], [905, 425], [765, 372]], col: 'green', w: 3 }, { t: 'line', x1: 640, y1: 480, x2: 905, y2: 425, col: 'dim', w: 2, dash: [6, 6] }, ...[[640, 480, 'gold'], [860, 500, 'blue'], [765, 372, 'rose'], [905, 425, 'lime']].map(([x, y, c]) => ({ t: 'circle', x, y, r: 11, fill: c, col: c }))],
          parts: [
            { q: 'Three of its atoms have dimension $1$. Find the dimension of the last.', qn: 'Three of its atoms have dimension one. Find the dimension of the last one.', m: 2,
              a: ['M1 $1+1+1+d^2 = 12$', 'A1 $d = 3$'],
              an: 'The squares add up to twelve. Three ones leave nine, so the last has dimension three.' },
            { q: 'Show that $\\chi$ is the always-$1$ atom and one other atom.', qn: 'Show that the character is the always one atom, and one other atom.', m: 3,
              a: ['M1 $\\langle\\chi, 1\\rangle = \\tfrac1{12}(4+0+4+4) = 1$', 'A1 Left: $\\psi = (3, -1, 0, 0)$', 'B1 $\\langle\\psi,\\psi\\rangle = \\tfrac1{12}(9+3) = 1$: an atom'], w: 'Without the sizes $1, 3, 4, 4$ the sums are not whole.',
              an: 'With the sizes: four, plus nought, plus four, plus four, over twelve is one. Take it away, and three, minus one, nought, nought is left. With itself that gives nine plus three, over twelve. One, so it is an atom.' },
            { q: 'Solve $x^2+y = 3$, $x+y = 1$, and say why there can be no more solutions.', qn: 'Now solve the two equations on the board, and say why there can be no more solutions.', m: 3,
              a: ['M1 $y = 1-x$: $\\;x^2-x-2 = 0$', 'A1 $(2, -1)$ and $(-1, 2)$', 'B1 Bézout: $2\\cdot1 = 2$ points'],
              an: 'Put y equals one minus x into the first. X squared, minus x, minus two is nought, so x is two or minus one. The points are two, minus one, and minus one, two. Degree two times degree one is two, so you have them all.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Representation: a matrix for each move, and products match', 'Character: the trace, the same whatever axes you use', 'Atoms: $\\sum d^2 = |G|$, as many as kinds of move', '$\\langle\\chi,\\psi\\rangle$ finds them. Count every move', 'Bézout: $m\\cdot n$ points, counted fairly', 'Cancel the leaders until one unknown is left'],
          at: [0, 1, 2, 3, 4, 5],
          n: "A representation writes moves as matrices. The character keeps only the trace. The atoms' dimensions, squared, add up to the group. A small sum finds each atom, if you count every move. Curves meet m times n times, counted fairly. And to solve them, cancel the leaders. And water? It shakes three ways, and you can prove it." },
      ] },
    ] });
})();
