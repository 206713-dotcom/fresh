// Linear algebra, topic 5 — Orthogonality. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the arrows we project onto green and blue, the vector in question gold, its shadow lime, the miss rose.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, arrow: K.arrow, line: K.line, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const num = (v, d = 2) => (v < 0 ? '−' : '') + Math.abs(v).toFixed(d);
  const fillP = (g, pts, fill, a, stroke, w, dash) => { g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.save(); g.globalAlpha *= a; g.fillStyle = fill; g.fill(); g.restore(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 2; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.stroke(); } g.restore(); };
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  // a small square in the corner at p, along the unit directions u and v (on the screen)
  const corner = (g, p, u, v, c, s = 17) => { g.save(); g.strokeStyle = c; g.lineWidth = 2.4; g.beginPath(); g.moveTo(p[0] + u[0] * s, p[1] + u[1] * s); g.lineTo(p[0] + (u[0] + v[0]) * s, p[1] + (u[1] + v[1]) * s); g.lineTo(p[0] + v[0] * s, p[1] + v[1] * s); g.stroke(); g.restore(); };
  const unit = v => { const L = Math.hypot(...v) || 1; return v.map(x => x / L); };

  /* ---------- the sky in 1801: the Earth and Ceres on their circles, to scale, day by day from 1 January ---------- */
  const SUN = [300, 318], AU = 68, earth = d => { const a = (100 + .9856 * d) * PI / 180; return [SUN[0] + AU * Math.cos(a), SUN[1] - AU * Math.sin(a)]; }, ceres = d => { const a = (68 + .2143 * d) * PI / 180; return [SUN[0] + 2.77 * AU * Math.cos(a), SUN[1] - 2.77 * AU * Math.sin(a)]; };
  /* ---------- four measurements and a line that is tried ---------- */
  const PT = [[0, 2], [1, 1], [2, 4], [3, 5]], DX = x => 130 + x * 76, DY = y => 500 - y * 72;
  const LM = [[.2, 3.8], [1.6, 3], [1.6, 0], [1.2, 1.2]];   // slope, height at 0
  const ROUGH = '1-7.4866667*x+14.3833333*x^2-8.2583333*x^3+1.9166667*x^4-0.155*x^5', RP = [[0, 1], [1, 1.4], [2, 3.2], [3, 2.6], [4, 4.6], [5, 4.4]];
  const S3 = (o, step) => Object.assign({ t: 'space3', x: 750, y: 395, u: 42, R: 2, pit: .32, yaw: -.5, spin: 0, axes: false, floor: false }, o, step == null ? {} : { step });

  const SQ = { x: 690, y: 480, u: 32, yaw: .4636, pit: .7297 };   // looking straight at the drone's line and the miss, so their right angle is a true one

  BVL.add('linalg-t5', {
    title: 'Orthogonality',
    intro: 'A new world is seen for 41 days, and lost behind the Sun. The measurements disagree with each other. One right angle is enough to get the best answer out of them, to draw the best line through any data, and to break a square wave into pure notes.',
    chapters: [
      { t: 'The world that got lost', sub: 'Measurements that disagree', s: [
        fx('Palermo, 1 January 1801',
          "On the first of January, eighteen hundred and one, an astronomer in Sicily finds a new world. He follows it for forty one days. Then the Earth swings on, and it's lost behind the Sun. He's seen about nine degrees of its path. And his measurements don't quite agree, so no orbit goes through them all. But a twenty four year old called Gauss balances the errors, and says where to look. In December, there it is. So how do you get one good answer, out of measurements that disagree?",
          [T(570, 150, 'seen for $41$ days', 1, 'gold', 24), T(570, 200, '$9^\\circ$ of its path', 3, 'gold', 24), T(570, 260, 'every measurement', 4, 'rose', 22), T(570, 292, 'slightly wrong', 4.2, 'rose', 22), T(570, 360, 'Gauss, aged $24$', 5, 'lime', 24), T(570, 430, 'found again: December', 6, 'gold', 24)],
          (g, q) => {
            const { at, on, C, K, line, say } = q, f = (a, b, k0, d) => mix(a, b, cl(at(k0) / d)), d = at(6) > 0 ? f(230, 364, 6, 2.4) : at(2) > 0 ? f(41, 192, 2, 4.5) + cl((at(2) - 4.5) / 9) * 38 : f(0, 41, 1, 3), E = earth(d), W = ceres(d), R = 2.77 * AU;
            const ring = (r, c, w, a) => { g.save(); g.globalAlpha *= a; g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(SUN[0], SUN[1], r, 0, 7); g.stroke(); g.restore(); };
            fade(g, on(0), () => {
              ring(AU, C.blue, 1.5, .45); ring(R, C.lime, 2, .5 * on(5, 1.5)); K.dot(g, SUN[0], SUN[1], 15, C.gold); say('Sun', SUN[0], SUN[1] + 32, C.gold, 19);
              const lost = on(2.5) * (1 - on(6)); for (let i = 0; i <= Math.min(41, d); i += 4.1) { const p = ceres(i), e = (Math.sin(i * 7.3) * 5); line(g, ...earth(i), ...ceres(i), 'rgba(246,165,138,.2)', 1.2); K.dot(g, p[0] + e * .6, p[1] + e, 4, C.rose); }
              if (d > 1) { g.save(); g.strokeStyle = C.gold; g.lineWidth = 6; g.globalAlpha *= on(3); g.beginPath(); g.arc(SUN[0], SUN[1], R, -68 * PI / 180, -(68 + .2143 * 41) * PI / 180, true); g.stroke(); g.restore(); }
              line(g, ...E, ...W, lost > .5 ? 'rgba(159,179,164,.5)' : C.gold2, 1.6, [6, 7]); K.dot(g, ...E, 9, C.blue); say('Earth', E[0] + (E[0] - SUN[0]) * .1 + 30, E[1] + (E[1] - SUN[1]) * .35, C.blue, 19);
              fade(g, 1 - .88 * lost, () => K.dot(g, ...W, 9, C.gold2)); const u = unit([W[0] - SUN[0], W[1] - SUN[1]]); say(lost > .5 ? '?' : at(6) > 1.6 ? 'Ceres' : 'new world', W[0] + (at(6) > 1.6 ? -38 : lost > .5 ? 24 : 62), W[1] + (at(6) > 1.6 ? -10 : -20), lost > .5 ? C.rose : C.gold2, lost > .5 ? 34 : 19);
            });
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Test for a right angle with one sum', 'Find the nearest point on a line or a plane', 'Fit the best line to data', 'Build your own right-angled arrows', 'See why an average is a shadow'],
          n: "One right angle does all of it. It finds nearest points, it fits lines to data, and it even takes sounds apart. Let's start with the angle." },
      ] },

      { t: 'The shortest way down', sub: 'Shadows on a line', s: [
        fx('A sum that measures angle',
          "Take two arrows. Multiply them entry by entry, and add. That's the dot product. What does it measure? Watch the shadow gold casts on green. Long shadow, big number. Swing gold upright, and the shadow shrinks to nothing: zero. Swing it past, and it's negative. So zero means a right angle. It still does with three hundred entries, when nobody can draw it. That's how a streaming service finds people with your taste: a small angle between two long lists.",
          [T(600, 150, '$\\mathbf a\\cdot\\mathbf b = a_1b_1+a_2b_2$', 1, 'ink', 23), T(600, 365, '$\\mathbf a\\cdot\\mathbf b = 0$: $\\;\\mathbf a\\perp\\mathbf b$', 8, 'lime', 25)],
          (g, q) => {
            const { at, on, C, arrow, line, say } = q, a = .5 + mix(0, PI / 2 - .5, ease(at(6) / 2)) + mix(0, .75, ease(at(7) / 1.6)) - mix(0, .75, ease(at(8) / 1.2)) + (at(3) > 0 && at(6) < 0 ? .22 * Math.sin(1.5 * at(3)) * cl(-at(6)) : 0), O = [250, 430], L = 235, c = Math.cos(a), s = Math.sin(a), P = [O[0] + L * c, O[1] - L * s], v = 3 * 2.35 * c;
            line(g, 60, O[1], 560, O[1], C.dim, 1.3, [5, 7]); fade(g, on(0), () => { arrow(g, ...O, O[0] + 290, O[1], C.green, 5, 1, 15); say('a', O[0] + 300, O[1] + 24, C.green, 25); });
            fade(g, on(4), () => { line(g, ...P, P[0], O[1], C.rose, 2, [6, 6]); line(g, ...O, P[0], O[1], C.lime, 11); });
            fade(g, on(0), () => { arrow(g, ...O, ...P, C.gold, 5, 1, 15); say('b', P[0] + 20 * c + 4, P[1] - 20 * s, C.gold, 25); });
            fade(g, on(2), () => { say('a · b = ' + num(Math.abs(v) < .02 ? 0 : v, 1), 602, 260, Math.abs(v) < .25 ? C.lime : v < 0 ? C.rose : C.gold, 42, 'left'); });
            if (Math.abs(c) < .05) corner(g, O, [1, 0], [0, -1], C.lime, 24);
          }),
        fx('Which point is nearest?',
          "Now, a line, and a point that isn't on it. Which spot on the line is nearest? Walk along, and watch the distance. It falls, and then it grows again. The lowest it gets is here, where the dashed line meets ours at a right angle. And you can prove it in one breath. Any other spot makes a right-angled triangle, with this distance as its longest side. So nothing beats the shadow.",
          [T(620, 320, 'nearest = the shadow', 7, 'lime', 24)],
          (g, q) => {
            const { at, on, C, K, arrow, line, say } = q, O = [90, 480], th = .34, u = [Math.cos(th), -Math.sin(th)], n = [-Math.sin(th), -Math.cos(th)], F = 330, H = 205, B = [O[0] + F * u[0] + H * n[0], O[1] + F * u[1] + H * n[1]], t2 = at(2), s = t2 < 0 ? 60 : at(4) < 0 ? mix(60, 480, ease(t2 / (t2 - at(4)) * 1.05)) : at(6) < 0 ? mix(480, F, ease(at(4) / 1.5)) : F, S = [O[0] + s * u[0], O[1] + s * u[1]], D = Math.hypot(s - F, H) / 41, hit = Math.abs(s - F) < 2;
            line(g, O[0] - 40 * u[0], O[1] - 40 * u[1], O[0] + 520 * u[0], O[1] + 520 * u[1], C.green, 3); arrow(g, ...O, O[0] + 130 * u[0], O[1] + 130 * u[1], C.green, 6, 1, 16); say('a', O[0] + 118 * u[0] + 6, O[1] + 118 * u[1] + 30, C.green, 25);
            fade(g, on(6), () => { const o = F + 120, P = [O[0] + o * u[0], O[1] + o * u[1]], f = [O[0] + F * u[0], O[1] + F * u[1]]; fillP(g, [B, f, P], C.gold, .2, null); line(g, ...B, ...P, C.gold2, 3); line(g, ...f, ...P, C.dim, 4); K.dot(g, ...P, 6, C.gold2); say('longer', (B[0] + P[0]) / 2 + 42, (B[1] + P[1]) / 2 - 12, C.gold2, 20); });
            fade(g, on(1), () => { line(g, ...B, ...S, hit ? C.rose : C.gold2, 3.4, [8, 7]); K.dot(g, ...S, 8, hit ? C.lime : C.gold2); }); if (hit) corner(g, S, u.map(x => -x), n, C.lime, 20); K.dot(g, ...B, 9, C.gold); say('b', B[0] - 24, B[1] - 8, C.gold, 26);
            fade(g, on(2), () => { say('distance', 622, 178, C.dim, 21, 'left'); say(D.toFixed(2), 620, 232, hit ? C.lime : C.gold2, 54, 'left'); });
          }),
        { k: 'eq', h: 'The shadow, in symbols', lines: ['\\mathbf p = \\hat x\\,\\mathbf a', '\\mathbf a\\cdot(\\mathbf b-\\hat x\\,\\mathbf a) = 0', '\\hat x = \\frac{\\mathbf a\\cdot\\mathbf b}{\\mathbf a\\cdot\\mathbf a}'], box: 2, at: [1, 3, 5], note: 'The bottom belongs to the arrow you project onto.',
          n: "Now turn that into algebra. The shadow is some number of a's. Call the number x hat. What's left over is at a right angle to a, so its dot product with a is zero. Rearrange. And there's your number: a dot b, over a dot a. Careful with the bottom. It's the arrow you land on, twice." },
        { k: 'calc', h: 'How close does the drone get?', q: 'A drone leaves $(0,0,0)$ and flies along $(2,1,2)$. The top of a mast is at $(4,5,7)$, in tens of metres. How close does it pass?', qn: 'A drone flies in a straight line along two, one, two. The top of a mast is at four, five, seven, in tens of metres. How close does it pass?',
          fig: [S3(Object.assign({ vecs: [{ v: [8, 4, 8], col: 'green', w: 3 }, { v: [2, 1, 2], lab: 'a', lx: 20, ly: 16, col: 'green', w: 6 }, { v: [0, 0, 7], from: [4, 5, 0], col: 'dim', dash: true }], dots: [{ p: [4, 5, 7], col: 'gold', r: 9 }] }, SQ)), T(718, 156, 'mast', 0, 'gold', 20), S3(Object.assign({ dots: [{ p: [6, 3, 6], col: 'lime', r: 8 }] }, SQ), 1), Object.assign(T(838, 232, '$(6,3,6)$', 0, 'lime', 19), { step: 1 }), S3(Object.assign({ vecs: [{ v: [-2, 2, 1], from: [6, 3, 6], col: 'rose', w: 4.5 }] }, SQ), 2)],
          steps: [
            { s: '$\\mathbf a\\cdot\\mathbf b = 8+5+14 = 27$, $\\;\\mathbf a\\cdot\\mathbf a = 9$', why: 'two dot products are all you need', n: 'Two dot products. a dot b is eight, plus five, plus fourteen: twenty seven. And a dot a is nine.' },
            { s: '$\\hat x = \\tfrac{27}9 = 3$, $\\;\\mathbf p = (6,3,6)$', why: 'three lots of the direction', n: 'So x hat is three, and the nearest point is three times the direction: six, three, six.' },
            { s: '$\\mathbf e = \\mathbf b-\\mathbf p = (-2,2,1)$', why: 'check: $-4+2+2 = 0$', n: 'The miss is minus two, two, one. Check it against the direction. Minus four, plus two, plus two: zero. A right angle, so we have not slipped.' },
            { s: '$|\\mathbf e| = \\sqrt{4+4+1} = 3$: $\\;30\\,\\text{m}$', why: 'the length of the miss', n: 'Its length is the square root of nine: three. So the drone passes thirty metres away.' } ] },
        { k: 'q', q: 'Project $(3,5,10)$ onto $(1,1,1)$.', qn: 'What is the shadow of three, five, ten, on one, one, one?',
          o: ['$(18,18,18)$', '$(1,1,1)$', '$(6,6,6)$', '$(5,5,5)$'], c: 2, a: '$(6,6,6)$: the average',
          w: ['$\\mathbf a\\cdot\\mathbf b = 18$, $\\;\\mathbf a\\cdot\\mathbf a = 3$, so $\\hat x = 6$', '$6$ is the mean of $3$, $5$ and $10$: averaging is a projection', '$18$ forgot to divide; $5$ is the middle value, not the mean'],
          an: "Six, six, six. Eighteen over three. And look what that is: the average! When you average three numbers, you're finding the nearest list where they all agree. Eighteen forgets to divide." },
      ] },

      { t: 'Shadow on a plane', sub: 'One right angle for each arrow', s: [
        fx('Drop it straight down',
          "Now swap the line for a flat sheet: everywhere that two arrows can reach. Drop b straight down. Where it lands is p, the nearest point on the sheet. What's left is e, the miss. And e is at right angles to the whole sheet. That's a lot of directions to check. But if it's square to both arrows, it's square to everything they can make. So that's two equations, for two unknown numbers.",
          [T(620, 170, '$\\mathbf a_1\\cdot\\mathbf e = 0$', 6, 'green', 26), T(620, 220, '$\\mathbf a_2\\cdot\\mathbf e = 0$', 6.4, 'blue', 26), T(620, 310, '$\\mathbf p = \\hat x_1\\mathbf a_1+\\hat x_2\\mathbf a_2$', 7, 'lime', 24)],
          (g, q) => {
            const { at, on, t } = q, V = (v, lab, col, k, o) => on(k) > 0 ? [Object.assign({ v: v.map(x => x), lab, col, w: 5.5 }, o)] : [], k = ease(at(1) / 1.6), B = [1.25, 1.0, 1.75];
            LA.ITEMS.space3(g, { x: 310, y: 385, u: 104, R: 2, yaw: -.62 + .3 * Math.sin(.22 * t), spin: 0, pit: .36, axes: false, floor: false, planes: [{ n: [0, 0, 1], d: 0, col: 'lime', op: .15 }], vecs: [...V([1.6, .1, 0], 'a₁', 'green', 0), ...V([.1, 1.5, 0], 'a₂', 'blue', 0), ...V(B, 'b', 'gold', .6), ...(at(1) > 0 && k < 1 ? [{ v: [0, 0, -1.75 * k], from: B, dash: true, col: 'rose' }] : []), ...V([B[0], B[1], 0], 'p', 'lime', 2), ...V([0, 0, B[2]], 'e', 'rose', 3, { from: [B[0], B[1], 0], lx: 20, ly: 112 })], dots: at(1) > 0 ? [{ p: [B[0], B[1], B[2] * (1 - k)], col: 'gold2', r: 7 }] : [] }, 1, t);
          }),
        { k: 'eq', h: 'The normal equations', lines: ['A^{\\mathsf T}(\\mathbf b-A\\hat{\\mathbf x}) = \\mathbf 0', 'A^{\\mathsf T}A\\,\\hat{\\mathbf x} = A^{\\mathsf T}\\mathbf b', '\\mathbf p = A\\hat{\\mathbf x}'], box: 1, at: [1, 3, 5], note: 'The arrows are the columns of $A$, and they must be independent.',
          n: "Put the arrows into a matrix, A, as columns. Then A turned on its side takes both dot products at once: A transpose, times the miss, is zero. Multiply that out. A transpose A, times x hat, equals A transpose b. These are called the normal equations, and they're the one line to remember today. Solve for x hat, and A times x hat is the shadow." },
        { k: 'tip', warn: true, h: 'It does not cancel', wrong: '$P = A(A^{\\mathsf T}A)^{-1}A^{\\mathsf T} = AA^{-1}(A^{\\mathsf T})^{-1}A^{\\mathsf T} = I$', strikeAt: 2,
          p: '$A$ is tall, so it has no inverse to split off. What is true: $P^2 = P$, and $P^{\\mathsf T} = P$.',
          n: "Solve it in letters, and the shadow comes from one matrix, P. And it looks as if everything in it cancels. It doesn't. A is tall, not square, so there's no A inverse to split off. What's true is that P squared is P. The shadow of a shadow is the same shadow." },
        { k: 'q', q: 'How far is $(3,2,4)$ from the plane $2x-y+2z = 0$?', qn: 'How far is three, two, four from the plane on the board?',
          o: ['$12$', '$4$', '$\\tfrac43$', '$\\sqrt{29}$'], c: 1, a: '$\\dfrac{12}{3} = 4$',
          w: ['Use the one direction that is square to the plane: $\\mathbf n = (2,-1,2)$', '$\\mathbf n\\cdot\\mathbf b = 6-2+8 = 12$, and $|\\mathbf n| = 3$', '$\\tfrac43$ divides by $\\mathbf n\\cdot\\mathbf n$: that is $\\hat x$, not a length'],
          an: "Four. Don't project onto the plane, which takes two arrows. Project onto the one direction square to it: two, minus one, two. The dot product is twelve, and that arrow has length three. Four thirds is the number of arrows, not the distance." },
      ] },

      { t: 'When nothing fits', sub: 'Least squares', s: [
        fx('Real squares',
          "So what's all this for? Here are four measurements, and no straight line goes through them. Try any line. See how far each point misses it, straight up or down. Now draw a real square on every miss, and add up the areas. That's how bad your line is. Turn it. Slide it. The total drops. And here it stops, at two point eight. Nudge it any way you like, and it only gets worse.",
          [T(560, 360, '$y = 1.2+1.2x$', 9, 'gold', 28)],
          (g, q) => {
            const { at, on, C, K, line, say } = q; let i = 0, k = 0; [6, 7, 9].forEach((s, j) => { if (at(s) > 0) { i = j; k = ease(at(s) / 1.7); } }); let m = at(6) > 0 ? mix(LM[i][0], LM[i + 1][0], k) : LM[0][0], c = at(6) > 0 ? mix(LM[i][1], LM[i + 1][1], k) : LM[0][1]; if (at(10) > 0) { const a = at(10), w = cl(a / .5) * cl((3.9 - a) / .7); m += .28 * Math.sin(2.1 * a) * w; c += -.25 * Math.sin(2.1 * a) * w + .18 * Math.sin(3.4 * a) * w; }
            line(g, 70, DY(0), 480, DY(0), C.dim, 1.6); line(g, DX(0), 518, DX(0), 112, C.dim, 1.6); [1, 2, 3].forEach(x => say(String(x), DX(x), DY(0) + 16, C.dim, 16)); [2, 4].forEach(y => say(String(y), DX(0) - 14, DY(y), C.dim, 16)); say('x', 490, DY(0), C.dim, 20); say('y', DX(0) - 16, 118, C.dim, 20);
            let sum = 0; PT.forEach(([x, y]) => { const e = y - c - m * x; sum += e * e; const X = DX(x), Y0 = DY(c + m * x), Y1 = DY(y), s = Math.abs(Y1 - Y0); fade(g, on(4), () => fillP(g, [[X, Y0], [X, Y1], [X + s, Y1], [X + s, Y0]], C.rose, .26, C.rose, 1.6)); fade(g, on(3), () => line(g, X, Y0, X, Y1, C.rose, 3.6)); });
            g.save(); g.beginPath(); g.rect(60, 105, 460, 425); g.clip(); fade(g, on(2), () => line(g, DX(-.7), DY(c - .7 * m), DX(4.9), DY(c + 4.9 * m), C.gold, 4)); g.restore();
            fade(g, on(1, .7), () => PT.forEach(([x, y]) => K.dot(g, DX(x), DY(y), 8, C.gold2)));
            fade(g, on(5), () => { say('total area', 562, 180, C.dim, 22, 'left'); const best = sum < 2.805; say(sum.toFixed(best ? 1 : 2), 558, 242, best ? C.lime : C.rose, 62, 'left'); });
          }),
        { k: 'eq', h: 'Four equations, two unknowns', lines: ['c+mx_i = y_i', '\\begin{pmatrix}1&0\\\\1&1\\\\1&2\\\\1&3\\end{pmatrix}\\begin{pmatrix}c\\\\m\\end{pmatrix} = \\begin{pmatrix}2\\\\1\\\\4\\\\5\\end{pmatrix}', '|\\mathbf e|^2 = e_1^2+e_2^2+e_3^2+e_4^2'], box: 2, at: [1, 2, 5],
          n: "Here's why we did all that geometry. Each point gives one equation: c plus m x equals y. That's four equations, and two unknowns. So b, our data, isn't on the sheet that A can reach. Then take its shadow! The miss has four entries, one for each point, and its length squared is exactly our four squares added up. Nearest point, smallest squares: it's the same problem." },
        { k: 'calc', h: 'The best line, by hand', q: 'Fit $y = c+mx$ to $(0,2)$, $(1,1)$, $(2,4)$, $(3,5)$.', qn: 'Find the best line through these four points.',
          fig: [{ t: 'graph', x: 620, y: 140, w: 290, h: 320, xr: [0, 3.5], yr: [0, 6], xt: [1, 2, 3], yt: [2, 4], pts: PT.map(([x, y]) => ({ x, y })), fns: [] }, T(915, 487, '$x$', 0, 'dim', 18), T(634, 122, '$y$', 0, 'dim', 18), { t: 'graph', x: 620, y: 140, w: 290, h: 320, xr: [0, 3.5], yr: [0, 6], fns: [{ f: '1.2+1.2*x', col: 'gold' }], step: 2 }, ...PT.map(([x, y]) => ({ t: 'line', x1: 620 + x * 290 / 3.5, y1: 460 - y * 320 / 6, x2: 620 + x * 290 / 3.5, y2: 460 - (1.2 + 1.2 * x) * 320 / 6, col: 'rose', w: 4, step: 3 }))],
          steps: [
            { s: '$A^{\\mathsf T}A = \\begin{pmatrix}4&6\\\\6&14\\end{pmatrix}$, $\\;A^{\\mathsf T}\\mathbf b = \\begin{pmatrix}12\\\\24\\end{pmatrix}$', why: '$n$, $\\sum x$, $\\sum x^2$; then $\\sum y$, $\\sum xy$', n: 'For a line, it is always the same five sums. How many points, the x\'s, and their squares. Then the y\'s, and x times y: twelve, and twenty four.' },
            { s: '$4c+6m = 12$, $\\;6c+14m = 24$', why: 'the normal equations', n: 'So we get two ordinary equations.' },
            { s: '$m = 1.2$, $\\;c = 1.2$', why: '$5m = 6$, after taking away $1.5$ of the first', n: 'Take one and a half of the first from the second, and five m is six. So m is one point two, and so is c.' },
            { s: 'Misses: $0.8$, $-1.4$, $0.4$, $0.2$', why: 'they add to $0$: square to the column of ones', n: 'Now check. The misses are zero point eight, minus one point four, zero point four, and zero point two. They add up to zero, and they have to. That is the right angle with the column of ones.' } ] },
        { k: 'q', q: 'Which of these can you not fit directly this way?', qn: 'Which of these can you not fit directly this way?',
          o: ['$y = a+b\\sin x$', '$y = ax^2+bx$', '$y = a\\,e^{bx}$', '$y = a+\\dfrac bx$'], c: 2, a: '$y = a\\,e^{bx}$: take logs first',
          w: ['Only the unknowns have to be linear. The curve can be anything', '$\\sin x$, $x^2$ and $\\frac1x$ are just numbers in a column of $A$', 'Here $b$ is inside the exponential. $\\ln y = \\ln a+bx$ is a line'],
          an: "The exponential. Sine x, x squared and one over x are just numbers that go in a column. It's the unknowns that have to be plain. Here, b is stuck in the power. Take logs, and it's a line: that's how you'd fit a cup of tea cooling down." },
        { k: 'draw', h: 'A perfect fit can be terrible',
          n: "One warning. Give a curve as many unknowns as you have points, and it goes through every single one. No misses at all. So is it a better model? Look what it does at the start, and just past the end. It says the next reading will be far below zero. The straight line misses everything by a little, and I'd trust it a lot more. There's a score for fit, called R squared, and the wild one gets full marks.",
          items: [
            { t: 'graph', x: 90, y: 130, w: 520, h: 370, xr: [0, 6], yr: [-2, 6], xt: [1, 2, 3, 4, 5], yt: [2, 4], fns: [], pts: RP.map(([x, y]) => ({ x, y })), at: 0 }, T(626, 428, '$x$', 0, 'dim', 20), T(106, 116, '$y$', 0, 'dim', 20),
            { t: 'graph', x: 90, y: 130, w: 520, h: 370, xr: [0, 6], yr: [-2, 6], acol: 'rgba(0,0,0,0)', fns: [{ f: ROUGH, col: 'rose', a: 0, b: 5.4 }], trace: { f: 0, x: '2.7+2.7*sin(0.8*t-1.57)' }, at: 1 },
            { t: 'graph', x: 90, y: 130, w: 520, h: 370, xr: [0, 6], yr: [-2, 6], acol: 'rgba(0,0,0,0)', fns: [{ f: '1.0095238+0.7428571*x', col: 'gold' }], at: 6 },
            T(640, 180, '$6$ unknowns: $R^2 = 1$', 7.2, 'rose', 20), T(640, 230, '$2$ unknowns: $R^2 = 0.86$', 7.5, 'gold', 20), T(640, 320, '$R^2 = 1-\\dfrac{|\\mathbf e|^2}{\\sum(y_i-\\bar y)^2}$', 7.7, 'ink', 20) ] },
      ] },

      { t: 'Make your own right angles', sub: 'Gram–Schmidt and QR', s: [
        { k: 'draw', h: 'Why bother? Because it is easy',
          n: "Say you want this gold point, in steps along two slanted arrows. Normally you'd have to solve a system. But these two are at right angles, and each is one unit long. So just take dot products. Ten along the first. Minus five along the second. That's it. No system, no elimination. Arrows like these are called orthonormal.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 560, h: 420, u: 38, ox: 120, oy: 470, m: [.6, -.8, .8, .6], wait: 0, move: .1, vecs: [{ v: [1, 0], col: 'green', w: 7, at: 1 }, { v: [0, 1], col: 'blue', w: 7, at: 1 }, { v: [10, 5], dot: 9, stay: true, col: 'gold', at: 0 }, { v: [10, 0], col: 'green', w: 3.4, at: 4 }, { v: [0, -5], from: [10, 0], col: 'blue', w: 3.4, at: 5 }], at: 0 },
            T(516, 272, '$(10,5)$', 0, 'gold', 21), T(640, 150, '$\\mathbf q_1 = \\tfrac15(3,4)$', 1.5, 'green', 23), T(640, 200, '$\\mathbf q_2 = \\tfrac15(-4,3)$', 1.7, 'blue', 23), T(640, 290, '$\\mathbf q_1\\cdot\\mathbf v = 10$', 4, 'green', 24), T(640, 340, '$\\mathbf q_2\\cdot\\mathbf v = -5$', 5, 'blue', 24) ] },
        fx('Take the shadow away',
          "So how do you get arrows like that? You make them. Keep the first one. The second casts a shadow on it. Take the shadow away. What's left stands at a right angle, and you can still reach the same places. Got a third? Take away two shadows, one on each of your new arrows. Then divide each one by its length. That's all there is to Gram–Schmidt. And do use the new arrows, not the old ones. Only the new ones are square to each other.",
          [T(600, 180, '$\\mathbf u_1 = \\mathbf a_1$', 2, 'green', 25), T(600, 255, '$\\mathbf u_2 = \\mathbf a_2-\\dfrac{\\mathbf u_1\\cdot\\mathbf a_2}{\\mathbf u_1\\cdot\\mathbf u_1}\\,\\mathbf u_1$', 4, 'rose', 23), T(600, 340, '$\\mathbf u_3 = \\mathbf a_3-\\text{two shadows}$', 7, 'ink', 23), T(600, 415, '$\\mathbf q = \\dfrac{\\mathbf u}{|\\mathbf u|}$', 8, 'lime', 23)],
          (g, q) => {
            const { at, on, t, C, arrow, line, say } = q, three = on(6, 1), O = [150, 440], u = 128, a = [3, 1], b = [1.35, 2.45], f = (a[0] * b[0] + a[1] * b[1]) / 10, sh = [f * 3, f], k = ease(at(4) / 1.9), w = [b[0] - k * sh[0], b[1] - k * sh[1]], n = 0, la = mix(1, 1 / Math.sqrt(10), n), e = [b[0] - sh[0], b[1] - sh[1]], lw = mix(1, 1 / Math.hypot(...e), n), P = p => [O[0] + p[0] * u, O[1] - p[1] * u];
            g.save(); g.globalAlpha *= 1 - three;
            line(g, ...P([-.35, -.35 / 3]), ...P([3.3, 1.1]), C.dim, 1.3, [5, 7]); fade(g, on(2, .5), () => { arrow(g, ...O, ...P([3 * la, la]), C.green, 6, 1, 16); say(n > .6 ? 'q₁' : 'a₁', P([3 * la, la])[0] + 16, P([3 * la, la])[1] + 24, C.green, 24); });
            fade(g, on(3.3) * (1 - n), () => { line(g, ...O, ...P(sh), C.lime, 11); line(g, ...P(b), ...P(sh), C.rose, 2.2, [7, 7]); say('shadow', P([sh[0] / 2, sh[1] / 2])[0] + 14, P([sh[0] / 2, sh[1] / 2])[1] + 30, C.lime, 20); });
            fade(g, on(4) * (1 - n), () => { line(g, ...P([b[0] + .25 * 3, b[1] + .25]), ...P([b[0] - .85 * 3, b[1] - .85]), C.dim, 1.3, [5, 7]); if (k < .999) arrow(g, ...O, ...P(b), 'rgba(232,189,98,.3)', 3, 1, 13); });
            fade(g, on(3, .5), () => { const c = k > .98 ? C.rose : C.gold, T1 = P([w[0] * lw, w[1] * lw]); arrow(g, ...O, ...T1, c, 6, 1, 16); say(n > .6 ? 'q₂' : k > .98 ? 'u₂' : k > 0 ? '' : 'a₂', T1[0] - 24, T1[1] - 10, c, 24); }); if (k > .98) corner(g, O, unit([3, -1]), unit([e[0], -e[1]]), C.lime, 20); g.restore();
            if (three > 0) fade(g, three, () => {   // the third arrow loses a shadow on each of the first two
              const k1 = ease((at(7) - .6) / 1.4), k2 = ease((at(7) - 2.2) / 1.4), n3 = ease(at(8) / 1.4), L = (x) => mix(x, 1.1, n3), v3 = [.95 * (1 - k1), .85 * (1 - k2), mix(1.6, 1.1, n3)], up = k2 > .98, sh = on(7) * (1 - n3);
              const V = [{ v: [L(1.45), 0, 0], col: 'green', w: 6, lab: n3 > .6 ? 'q₁' : 'u₁' }, { v: [0, L(1.4), 0], col: 'blue', w: 6, lab: n3 > .6 ? 'q₂' : 'u₂' }, { v: v3, col: up ? 'rose' : 'gold', w: 6, lab: n3 > .6 ? 'q₃' : up ? 'u₃' : 'a₃' }];
              if (sh > .02) V.unshift({ v: [.95, 0, 0], col: 'lime', w: 12 }, { v: [0, .85, 0], col: 'lime', w: 12 }); if (sh > .02 && !up) V.push({ v: [.95 * k1, .85 * k2, 0], from: v3, col: 'dim', dash: true });
              LA.ITEMS.space3(g, { x: 285, y: 420, u: 130, R: 1.5, yaw: -.55 + .12 * Math.sin(.4 * at(6)), spin: 0, pit: .34, axes: false, floor: false, planes: [{ n: [0, 0, 1], d: 0, col: 'lime', op: .1 }], vecs: V }, 1, t);
            });
          }),
        { k: 'calc', h: 'Three arrows, and the trap', q: 'Make $(1,1,1)$, $(0,1,2)$, $(1,2,6)$ perpendicular.', qn: 'Use Gram–Schmidt on these three arrows.',
          fig: [S3({ u: 80, x: 760, y: 445, yaw: -.9, vecs: [{ v: [1, 1, 1], lab: 'u₁', col: 'green', w: 5 }] }, 0), S3({ u: 80, x: 760, y: 445, yaw: -.9, vecs: [{ v: [-1, 0, 1], lab: 'u₂', col: 'blue', w: 5 }] }, 1), S3({ u: 80, x: 760, y: 445, yaw: -.9, vecs: [{ v: [1, 2, 6].map(x => x * .62), lab: 'a₃', col: 'gold', w: 3.4, lx: 16 }] }, 2), S3({ u: 80, x: 760, y: 445, yaw: -.9, vecs: [{ v: [1, -2, 1], lab: 'u₃', col: 'rose', w: 5 }] }, 3)],
          steps: [
            { s: '$\\mathbf u_1 = (1,1,1)$', why: 'keep the first', n: 'Keep the first one exactly as it is.' },
            { s: '$\\mathbf u_2 = (0,1,2)-\\tfrac33(1,1,1) = (-1,0,1)$', why: 'take away its shadow on $\\mathbf u_1$', n: 'For the second, the dot products are three and three. So take away one lot. That leaves minus one, nought, one.' },
            { s: 'Shadows of $(1,2,6)$: $\\;\\tfrac93(1,1,1)$ and $\\tfrac52(-1,0,1)$', why: 'on the new $\\mathbf u_2$, not the old $(0,1,2)$', n: 'The third has two shadows. Three lots of u one, and two and a half of u two. This is the trap. Use the new second arrow, not the one you were given.' },
            { s: '$\\mathbf u_3 = (\\tfrac12,-1,\\tfrac12)\\;\\to\\;(1,-2,1)$', why: 'double it: only the direction matters yet', n: 'Take both away, and you get a half, minus one, a half. Double it, because the length does not matter yet. One, minus two, one.' },
            { s: 'Check: $1-2+1 = 0$, $\\;-1+0+1 = 0$', why: 'then divide by $\\sqrt3$, $\\sqrt2$, $\\sqrt6$', n: 'Check the dot products: zero, and zero. Now divide by the lengths. Leave that to the end, and the square roots never get in your way.' } ] },
        { k: 'draw', h: 'Nothing gets bent',
          n: "Put arrows like these into a square matrix, and call it Q. What does it do to the page? It can turn it. Or it can turn it over, like a mirror. But it never stretches anything. Every length survives, and so does every angle. And undoing it costs nothing: just swap rows for columns. Q inverse is Q transpose.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 420, u: 74, ox: 320, oy: 330, basis: true, shape: [{ p: 'F', col: 'gold' }], seq: [{ m: [.8, -.6, .6, .8], at: 2, dur: 2 }, { m: [.8, .6, .6, -.8], at: 3, dur: 2.2 }], at: 0 },
            T(620, 180, 'turn: $\\det Q = 1$', 2, 'gold', 24), T(620, 230, 'mirror: $\\det Q = -1$', 3.3, 'violet', 24), T(620, 310, '$|Q\\mathbf x| = |\\mathbf x|$', 5, 'ink', 25), T(620, 380, '$Q^{-1} = Q^{\\mathsf T}$', 7, 'lime', 27) ] },
        { k: 'q', q: '$\\mathbf q_1$ and $\\mathbf q_2$ are orthonormal. How long is $3\\mathbf q_1-4\\mathbf q_2$?', qn: 'Two arrows are orthonormal. How long is three of the first, minus four of the second?',
          o: ['$5$', '$1$', '$7$', '$25$'], c: 0, a: '$\\sqrt{3^2+4^2} = 5$',
          w: ['Perpendicular sides $3$ and $4$: Pythagoras', '$1$ and $7$ treat the arrows as if they lay along one line', '$25$ is the length squared'],
          an: "Five. Three one way, four at a right angle to it: that's Pythagoras. One and seven pretend that the arrows lie along the same line." },
        { k: 'eq', h: 'Keep the shadows: $A = QR$', lines: ['A = QR', 'Q^{\\mathsf T}Q = I', 'R\\,\\hat{\\mathbf x} = Q^{\\mathsf T}\\mathbf b'], box: 2, at: [2, 3, 4], note: '$R = Q^{\\mathsf T}A$: triangular, with the lengths of the $\\mathbf u$s down its diagonal.',
          n: "And the shadows you took away? Write them down, in a triangle called R. Then A is Q times R. Put that in the normal equations, and nearly everything cancels. R x hat equals Q transpose b. R is a triangle, so you start at the bottom and climb. Good software does it this way, because working out A transpose A throws away about half of your digits." },
        { k: 'q', q: '$Q$ is $5\\times3$, and its columns are orthonormal. Which is true?', qn: 'Q has five rows and three orthonormal columns. Which is true?',
          o: ['$QQ^{\\mathsf T} = I$', '$Q^{-1} = Q^{\\mathsf T}$', '$\\det Q = \\pm1$', '$Q^{\\mathsf T}Q = I$'], c: 3, a: '$Q^{\\mathsf T}Q = I$',
          w: ['$Q^{\\mathsf T}Q$ holds the dot products of the columns: ones and zeros', 'Tall, so no inverse and no determinant', '$QQ^{\\mathsf T}$ is the shadow matrix $P$ onto its three columns'],
          an: "Q transpose Q is the identity. It's just the table of dot products. The other way round, Q Q transpose casts a shadow: three arrows can't fill five dimensions. And there's no inverse and no determinant, because it isn't square." },
        { k: 'tip', h: 'The ten second check', p: 'After any projection, show that $\\mathbf b-\\mathbf p$ gives $0$ with every column. In Gram–Schmidt, clear fractions as you go, and divide by lengths last.',
          n: "In an exam, always check the miss against every column. You want zeros. It takes ten seconds, and it catches nearly every slip." },
      ] },

      { t: 'Everything casts a shadow', sub: 'Even a sound', s: [
        fx('A square wave, made of smooth ones',
          "Functions have shadows too. Multiply two of them, and add up over a whole cycle: that's their dot product. And sine x, sine two x, sine three x are all at right angles. So take this square wave. Its shadow on the first sine is this. Add its shadow on the third. The fifth. Keep going, and out comes the square. Those shadows are the notes inside a sound. It's called a Fourier series, and the formula is still a dot b, over a dot a.",
          [T(640, 150, '$b_k = \\dfrac{\\langle\\sin kx,\\,f\\rangle}{\\langle\\sin kx,\\,\\sin kx\\rangle}$', 9, 'lime', 20)],
          (g, q) => {
            const { at, on, C, K, line, say } = q, X = x => 70 + x * 535 / (2 * PI), Y = y => 325 - y * 130, ks = [1, 3, 5, 7, 9, 11, 13], tm = i => i < 3 ? at(4 + i) : at(7) - (i - 3) * .55, am = ks.map((k, i) => ease(tm(i) / .9)), N = 420;
            line(g, 60, Y(0), 625, Y(0), C.dim, 1.5); say('x', 636, Y(0) + 2, C.dim, 20);
            fade(g, on(1) * (1 - on(3)), () => [1, 2, 3].forEach((k, j) => K.poly(g, Array.from({ length: 200 }, (_, i) => [X(i / 199 * 2 * PI), Y(.8 * Math.sin(k * i / 199 * 2 * PI))]), on(1.4 + j * .35), [C.green, C.blue, C.violet][j], 3)));
            fade(g, on(3), () => K.poly(g, [[0, 0], [0, 1], [PI, 1], [PI, -1], [2 * PI, -1], [2 * PI, 0]].map(p => [X(p[0]), Y(p[1])]), 1, C.gold, 3, [9, 6]));
            if (am[0] > 0) K.poly(g, Array.from({ length: N }, (_, i) => { const x = i / (N - 1) * 2 * PI; return [X(x), Y(ks.reduce((s, k, j) => s + am[j] * 4 / (PI * k) * Math.sin(k * x), 0))]; }), 1, C.lime, 4);
            fade(g, on(4), () => { line(g, 655, 450, 920, 450, C.dim, 1.5); ks.forEach((k, j) => { const h = 150 * am[j] / k; g.save(); g.globalAlpha *= .85; g.fillStyle = C.lime; g.fillRect(662 + j * 37, 450 - h, 24, h); g.restore(); if (am[j] > .2) say(String(k), 674 + j * 37, 468, C.dim, 17); }); say('how much of each', 787, 496, C.dim, 18); });
          }),
        { k: 'tip', oly: true, h: 'One line from a shadow', p: 'If $x^2+y^2+z^2 = 9$, how big can $2x+y+2z$ be? It is $\\mathbf a\\cdot\\mathbf v$ with $|\\mathbf a| = 3$ and $|\\mathbf v| = 3$. A shadow is never longer than its arrow, so $|\\mathbf a\\cdot\\mathbf v| \\le |\\mathbf a||\\mathbf v| = 9$, at $(2,1,2)$.',
          n: "An olympiad favourite. Three squares add up to nine. How big can two x, plus y, plus two z be? Don't reach for calculus. It's a dot product of two arrows, each of length three. And a shadow's never longer than the arrow that casts it. So the most you can get is nine, when they point the same way. That's the Cauchy–Schwarz inequality." },
        { k: 'xq', ctx: '$W$ is the plane spanned by $\\mathbf a_1 = (1,0,1)$ and $\\mathbf a_2 = (1,1,0)$, and $\\mathbf b = (4,3,4)$.', ctxn: 'W is the plane made by two arrows, and b is a point off it.',
          parts: [
            { q: 'Find a vector in $W$ perpendicular to $\\mathbf a_1$.', qn: 'Find a vector in W that is perpendicular to a one.', m: 2, a: ['M1 $(1,1,0)-\\tfrac12(1,0,1)$', 'A1 $(1,2,-1)$, or any multiple'],
              an: 'Take the shadow away from a two. Half a lot goes, and doubling clears the fractions: one, two, minus one.' },
            { q: 'Find the point of $W$ nearest to $\\mathbf b$.', qn: 'Find the point of W nearest to b.', m: 3, a: ['M1 uses perpendicular vectors: two separate shadows', 'A1 $\\tfrac82 = 4$ and $\\tfrac66 = 1$', 'A1 $4(1,0,1)+(1,2,-1) = (5,2,3)$'], w: 'Adding the shadows on $\\mathbf a_1$ and $\\mathbf a_2$ scores nothing: those two are not perpendicular.',
              an: "Now the two shadows can just be added: four lots, and one lot. Five, two, three. But only because the arrows are perpendicular. Do it with the ones you were given, and it's wrong." },
            { q: 'Find the distance from $\\mathbf b$ to $W$, and check it.', qn: 'Find the distance from b to W, and check it.', m: 3, a: ['B1 $\\mathbf e = (-1,1,1)$', 'B1 $\\mathbf e\\cdot\\mathbf a_1 = 0$ and $\\mathbf e\\cdot\\mathbf a_2 = 0$', 'A1 $|\\mathbf e| = \\sqrt3$'],
              an: 'The miss is minus one, one, one. It gives zero with both arrows, so it is right. Its length is root three.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$\\mathbf a\\cdot\\mathbf b = 0$: a right angle, in any dimension', 'Nearest point = shadow. The miss is square to it', '$\\hat x = \\dfrac{\\mathbf a\\cdot\\mathbf b}{\\mathbf a\\cdot\\mathbf a}$, and $A^{\\mathsf T}A\\hat{\\mathbf x} = A^{\\mathsf T}\\mathbf b$', 'Best line: the smallest total of squares', 'Gram–Schmidt: take the shadows away', 'Perpendicular arrows: shadows just add'], at: [0, 1, 2, 3, 4, 5],
          n: "A zero dot product is a right angle. The nearest point is the shadow, and the miss is square to it. Write that down once, and you've got the normal equations. They give you the best line. Take shadows away, and you get arrows at right angles. And once you have those, everything just adds. So when your measurements disagree, don't pick a favourite. Drop a perpendicular." },
      ] },
    ] });
})();
