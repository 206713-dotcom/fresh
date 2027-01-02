// Linear algebra, topic 4 — Determinants. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: first column green, second rose, third blue, the area in question gold; violet means turned over (a minus sign).
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, arrow: K.arrow, line: K.line, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const M = (rows, x, y, at, s, hl, cols) => ({ t: 'mat', M: rows, x, y, s: s || 38, at, hl, cols });
  const GRB = ['green', 'rose', 'blue'];
  const num = (v, d = 2) => (v < 0 ? '−' : '+') + Math.abs(v).toFixed(d);
  const fillP = (g, pts, fill, a, stroke, w, dash) => { g.save(); g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); if (fill) { g.save(); g.globalAlpha *= a; g.fillStyle = fill; g.fill(); g.restore(); } if (stroke) { g.strokeStyle = stroke; g.lineWidth = w || 2; g.lineJoin = 'round'; if (dash) g.setLineDash(dash); g.stroke(); } g.restore(); };
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };

  /* ---------- a solid made of twenty triangles, each one facing us or not ---------- */
  const F = (1 + Math.sqrt(5)) / 2, IV = []; for (const a of [-1, 1]) for (const b of [-F, F]) IV.push([0, a, b], [a, b, 0], [b, 0, a]);
  const sub = (p, q) => p.map((x, i) => x - q[i]), cross = (p, q) => [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], dot = (p, q) => p.reduce((s, x, i) => s + x * q[i], 0);
  const IF = []; for (let i = 0; i < 12; i++) for (let j = i + 1; j < 12; j++) for (let k = j + 1; k < 12; k++) if ([[i, j], [j, k], [i, k]].every(([p, q]) => Math.abs(Math.hypot(...sub(IV[p], IV[q])) - 2) < .01)) IF.push(dot(cross(sub(IV[j], IV[i]), sub(IV[k], IV[i])), IV[i]) > 0 ? [i, j, k] : [i, k, j]);
  const turned = (v, a, b) => { const x = v[0] * Math.cos(a) + v[2] * Math.sin(a), z = -v[0] * Math.sin(a) + v[2] * Math.cos(a), y = v[1] * Math.cos(b) - z * Math.sin(b); return [x, y, v[1] * Math.sin(b) + z * Math.cos(b)]; };
  const facing = (P, f) => { const [p, q, r] = f.map(i => P[i]); return (q[0] - p[0]) * (r[1] - p[1]) - (r[0] - p[0]) * (q[1] - p[1]); };
  const HF = 7; let A0 = 0; for (let a = 0; a < 2 * PI; a += .01) { const d = x => facing(IV.map(v => turned(v, x, .42)), IF[HF]); if (d(a) > 0 && d(a + .01) <= 0) A0 = a; }   // the turn at which the marked triangle goes edge on
  // where the parallelogram of two columns stands, drawn with its two sides
  const para = (g, q, X, Y, u, v, col, a) => { fillP(g, [[0, 0], u, [u[0] + v[0], u[1] + v[1]], v].map(p => [X(p[0]), Y(p[1])]), q.C[col], a == null ? .26 : a, q.C[col], 2.4); };

  /* ---------- a network and the ways to keep it just joined ---------- */
  const NP = [[0, 0], [1, 0], [1, 1], [0, 1]], NL = [[0, 1], [1, 2], [2, 3], [3, 0], [0, 2]];
  const TREES = []; for (let m = 0; m < 32; m++) { const e = NL.filter((_, i) => m >> i & 1); if (e.length !== 3) continue; const r = [0, 1, 2, 3], f = i => r[i] === i ? i : f(r[i]); let ok = true; e.forEach(([a, b]) => { a = f(a); b = f(b); if (a === b) ok = false; else r[a] = b; }); if (ok) TREES.push(e); }

  BVL.add('linalg-t4', {
    title: 'Determinants',
    intro: 'Two multiplications and a subtraction decide which half of a video game never gets painted. The same number tells you how much any area grows, whether a matrix can be undone, and the value of one unknown in a system.',
    chapters: [
      { t: 'Half of every game is thrown away', sub: 'One number, and its sign', s: [
        fx('Is this triangle facing me?',
          "Everything solid in a video game is a shell of triangles. This one has twenty. At any moment, half of them face away from you, so painting them is wasted work. So before it paints a triangle, the graphics chip asks: are you facing me? It can't look. It does two multiplications, and one subtraction. Plus means paint it. Minus means throw it away. Watch the marked one as it goes round. Plus, and then minus. How does a bit of arithmetic know which way a triangle is facing?",
          [T(600, 170, '20 triangles', 1, 'ink', 24), T(600, 225, 'plus: paint it', 6, 'lime', 24), T(600, 270, 'minus: skip it', 7, 'violet', 24)],
          (g, q) => {
            const { on, at, C, say } = q, R = 98, P = IV.map(v => turned(v, A0 + .42 * (at(9) - 1.3), .42)), S = p => [310 + p[0] * R, 318 - p[1] * R], k = on(0, 1.4), lit = on(2, 1.2), Z = on(6, .8), W = on(7, .8);
            const L = IF.map((f, i) => ({ f, i, d: facing(P, f) })); g.save(); g.globalAlpha *= k;
            L.filter(x => x.d <= 0).forEach(x => fillP(g, x.f.map(i => S(P[i])), C.violet, .1 * lit * (1 - .6 * W), lit > .5 ? C.violet : C.dim, 1.3, [5, 6]));
            L.filter(x => x.d > 0).forEach(x => fillP(g, x.f.map(i => S(P[i])), C.lime, (.1 + .2 * x.d / 3.5) * lit + .25 * Z * x.d / 3.5, C.lime, 2));
            const h = L[HF], m = on(8, .6); if (m > 0) { const c = h.d > 0 ? C.gold : C.violet; fillP(g, h.f.map(i => S(P[i])), c, .5 * m, c, 4); say(num(h.d), 650, 390, c, 52, 'left'); say(h.d > 0 ? 'paint' : 'skip', 652, 440, c, 24, 'left'); }
            g.restore();
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what a matrix does to every area', 'Read the sign: turned over, or not', 'Work out a determinant of any size', 'Find one unknown without the others', 'Tell a game which triangles to skip'],
          n: "That number is called a determinant. You may have met it as a rule to memorise. It's really a picture, so we'll start there." },
      ] },

      { t: 'One number for the whole map', sub: 'How much does area grow?', s: [
        { k: 'draw', h: 'Every area grows by the same factor',
          n: "Take graph paper, and let a matrix move it. Each little square becomes the same tilted box. So they all grow by the same factor: here, two and a half. What about something that isn't a square? Cut it into tiny squares. Each one grows two and a half times. So the whole thing does. One matrix, one number, and it works for every shape on the page.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 68, ox: 300, oy: 410, basis: true, shape: [{ p: 'square', area: true }, { p: Array.from({ length: 40 }, (_, i) => { const a = i / 40 * 2 * PI, r = .62 + .14 * Math.sin(3 * a) + .08 * Math.cos(2 * a); return [-.75 + r * Math.cos(a), 2 + r * Math.sin(a)]; }), col: 'blue', at: 3 }], seq: [{ m: [2, 1, .5, 1.5], at: 1, dur: 2.6 }], at: 0 },
            M([[2, 1], [.5, 1.5]], 640, 150, 0.6, 46, null, ['green', 'rose']),
            T(630, 310, 'every area $\\times\\,2.5$', 2, 'gold', 27), T(630, 365, 'whatever its shape', 6, 'ink', 21) ] },
        { k: 'def', term: 'Determinant', text: '$\\det A$ is the number by which the map $A$ multiplies every area, or in space every volume. It carries a minus sign if the map turns the page over. If $\\det A = 0$, everything is crushed flat.',
          n: "So that's what a determinant is: the number a map multiplies every area by. In space, it's volume. If it's zero, everything gets crushed flat. And sometimes it carries a minus sign. We'll see why in a minute." },
        fx('Two multiplications and a subtraction',
          "How do you get it from the four numbers? Put the tilted box inside an upright one, a plus b wide, and c plus d tall. Now take away what isn't ours. Two small rectangles, b by c. Two triangles, which fit together into a rectangle, a by c. And two more, which make b by d. Multiply out the big one, and nearly everything cancels. All that survives is a d, minus b c.",
          [M([['a', 'b'], ['c', 'd']], 700, 118, 0, 40, null, ['green', 'rose']), T(600, 250, '$(a+b)(c+d)$', 1, 'ink', 25), T(600, 300, '$-\\;2bc$', 3, 'blue', 25), T(600, 346, '$-\\;ac$', 4, 'green', 25), T(600, 392, '$-\\;bd$', 5, 'rose', 25), T(600, 462, '$= ad-bc$', 7, 'gold', 31), { t: 'hl', x: 584, y: 434, w: 236, h: 58, at: 7.3 }],
          (g, q) => {
            const { on, C, arrow, say } = q, a = 3, c = 1, b = 1.15, d = 2.5, u = 100, X = x => 118 + x * u, Y = y => 480 - y * u, P = L => L.map(p => [X(p[0]), Y(p[1])]), piece = (L, col, k) => { const s = on(k); if (s > 0) fillP(g, P(L), C[col], .34 * s, C[col], 1.6); };
            fade(g, on(1), () => { fillP(g, P([[0, 0], [a + b, 0], [a + b, c + d], [0, c + d]]), null, 0, C.ink, 2.2); say('a', X(a / 2), Y(0) + 20, C.green, 21); say('b', X(a + b / 2), Y(0) + 20, C.rose, 21); say('c', X(a + b) + 20, Y(c / 2), C.green, 21); say('d', X(a + b) + 20, Y(c + d / 2), C.rose, 21); });
            piece([[a, 0], [a + b, 0], [a + b, c], [a, c]], 'blue', 3); piece([[0, d], [b, d], [b, c + d], [0, c + d]], 'blue', 3.3);
            piece([[0, 0], [a, 0], [a, c]], 'green', 4); piece([[b, d], [a + b, c + d], [b, c + d]], 'green', 4.4); piece([[a, c], [a + b, c], [a + b, c + d]], 'rose', 5); piece([[0, 0], [b, d], [0, d]], 'rose', 5.3);
            fade(g, on(3), () => { say('bc', X(a + b / 2), Y(c / 2), C.blue, 21); say('bc', X(b / 2), Y(d + c / 2), C.blue, 21); });
            fade(g, on(0), () => { para(g, { C }, X, Y, [a, c], [b, d], 'gold', .16 + .3 * on(7)); arrow(g, X(0), Y(0), X(a), Y(c), C.green, 5, 1, 15); arrow(g, X(0), Y(0), X(b), Y(d), C.rose, 5, 1, 15); });
          }),
        { k: 'draw', h: 'What a minus sign means',
          n: "So how can an area be negative? Watch the two arrows. From green to red is a left turn, and the number is positive. Now swing red round, towards green. The area shrinks. When they line up, the page is squashed onto a line, and the number is zero. Keep going, and red comes out on the other side. Now look at the F. It's back to front. The page has been turned over, and that's all the minus says.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 420, u: 92, ox: 285, oy: 330, basis: true, read: 'det', m0: [1.8, -.4, .5, 1.6], shape: [{ p: 'square' }, { p: [[.3, .2], [.42, .2], [.42, .46], [.6, .46], [.6, .57], [.42, .57], [.42, .71], [.68, .71], [.68, .82], [.3, .82]], col: 'ink' }], seq: [{ m: [1.8, 1.44, .5, .4], at: 3, dur: 4.6 }, { m: [1.8, 1.5, .5, -1], at: 6, dur: 3 }], at: 0 },
            T(620, 190, 'left turn: $\\det > 0$', 2, 'gold', 24), T(620, 255, 'lined up: $\\det = 0$', 5, 'ink', 24), T(620, 320, 'right turn: $\\det < 0$', 6.5, 'violet', 24), T(620, 385, 'turned over', 9, 'violet', 21) ] },
        { k: 'q', q: 'What does $\\begin{pmatrix}1&2\\\\2&1\\end{pmatrix}$ do to the plane?', qn: 'What does this matrix do to the plane?',
          o: ['Areas $\\times\\,3$', 'Areas $\\times\\,3$, and turns it over', 'Areas shrink to a third', 'Areas $\\times\\,5$'], c: 1, a: 'Areas $\\times\\,3$, and turned over',
          w: ['$1\\cdot1-2\\cdot2 = -3$: the size is the factor, the sign is the flip', 'A minus is not a shrink. Shrinking is a size below $1$', '$5$ adds the products instead of subtracting'],
          an: "Three times the area, and turned over. One, minus four, is minus three. Don't read minus as smaller. Smaller is a size less than one. And if you got five, you added the products." },
      ] },

      { t: 'Slide, stretch, flatten', sub: 'The rules, from the picture', s: [
        fx('Slide it, and nothing changes',
          "This is the most useful fact about determinants. Fix the base, and slide the top side along. Lean it as far as you like. But the base hasn't changed, and the height hasn't changed. So the area hasn't either. In symbols: add any multiple of one column to the other, and the determinant stays put.",
          [T(480, 452, '$\\det(\\mathbf u,\\;\\mathbf v+c\\,\\mathbf u) = \\det(\\mathbf u,\\;\\mathbf v)$', 5, 'gold', 28, 'c'), { t: 'hl', x: 190, y: 420, w: 580, h: 66, at: 5.4 }],
          (g, q) => {
            const { on, at, C, arrow, line, say } = q, s = at(1) > 0 ? 150 * Math.sin(.95 * at(1)) + 130 * ease((at(2) - 3) / 2) * Math.sin(.95 * at(1)) : 0, x0 = 380, yb = 370, yt = 170, w = 200, p = [[x0, yb], [x0 + w, yb], [x0 + w + 40 + s, yt], [x0 + 40 + s, yt]];
            line(g, 60, yt, 900, yt, C.dim, 1.6, [7, 8]); line(g, 60, yb, 900, yb, C.dim, 1.6, [7, 8]); fillP(g, p, C.gold, .3, C.gold, 2.4);
            arrow(g, x0, yb, x0 + w, yb, C.green, 5.5, 1, 15); arrow(g, x0, yb, x0 + 40 + s, yt, C.rose, 5.5, 1, 15); say('u', x0 + w / 2, yb + 22, C.green, 25); say('v + cu', x0 + 40 + s, yt - 24, C.rose, 23);
            fade(g, on(3), () => { arrow(g, 820, (yb + yt) / 2, 820, yt + 3, C.ink, 2.2, 1, 11); arrow(g, 820, (yb + yt) / 2, 820, yb - 3, C.ink, 2.2, 1, 11); say('same height', 806, (yb + yt) / 2, C.ink, 20, 'right'); });
          }),
        fx('Stretch it, and count the sides',
          "Stretch one side to double, and the area doubles. So doubling one column doubles the determinant. But double the whole matrix, and both sides stretch. That's four times, not two. A box in space has three sides to stretch. So that's eight.",
          [T(170, 455, 'one side: $\\times\\,2$', 0.6, 'ink', 23, 'c'), T(450, 455, 'both: $\\times\\,2^2$', 3, 'ink', 23, 'c'), T(765, 455, 'all three: $\\times\\,2^3$', 5, 'ink', 23, 'c'), T(480, 508, '$\\det(cA) = c^n\\det A$', 5.3, 'gold', 26, 'c')],
          (g, q) => {
            const { on, C, K } = q, two = (x, k1, k2, a) => fade(g, a, () => { const u = [84 * (1 + k1), -22 * (1 + k1)], v = [26 * (1 + k2), -106 * (1 + k2)], P = (i, j) => [x + i * 84 + j * 26, 410 - i * 22 - j * 106]; fillP(g, [[x, 410], [x + u[0], 410 + u[1]], [x + u[0] + v[0], 410 + u[1] + v[1]], [x + v[0], 410 + v[1]]], C.gold, .22, C.gold, 2.2); fillP(g, [P(0, 0), P(1, 0), P(1, 1), P(0, 1)], C.gold, .35, C.gold2, 1.4, [5, 5]); K.arrow(g, x, 410, x + u[0], 410 + u[1], C.green, 5, 1, 13); K.arrow(g, x, 410, x + v[0], 410 + v[1], C.rose, 5, 1, 13); });
            two(70, on(0, 1.6), 0, 1); two(330, on(2, 1.6), on(3, 1.6), on(2, .5));
            const k = on(5, 1.8), b = on(4); if (b > 0) { const c = 80, E = (i, j, l) => [650 + i * c + j * 42, 410 - l * c - j * 33], face = (o, a, b2, al) => fillP(g, [o, o.map((v, i) => v + a[i]), o.map((v, i) => v + a[i] + b2[i]), o.map((v, i) => v + b2[i])].map(p => E(...p)), C.gold, al, C.gold, 1.5); fade(g, b, () => { const L = []; for (let j = 1; j >= 0; j--) for (let l = 0; l < 2; l++) for (let i = 0; i < 2; i++) L.push([i, j, l]); L.forEach(([i, j, l]) => { const e = i + j + l ? k : 1; if (e > 0) fade(g, e, () => { const gap = .12 * (i + j + l ? 1 : 0), o = [i * 1.06, j * 1.06, l * 1.06]; face(o, [1, 0, 0], [0, 0, 1], .2); face([o[0], o[1], o[2] + 1], [1, 0, 0], [0, 1, 0], .32); face([o[0] + 1, o[1], o[2]], [0, 1, 0], [0, 0, 1], .12); }); }); }); }
          }),
        { k: 'tip', warn: true, h: 'The trap everyone falls into', wrong: '$\\det(3A) = 3\\det A$', strikeAt: 2,
          p: 'All $n$ columns are stretched, so $\\det(3A) = 3^n\\det A$: nine times for a $2\\times2$, twenty seven for a $3\\times3$. And $\\det(A+B)$ has no rule at all.',
          n: "Determinant of three A is three times the determinant. Looks fine, doesn't it? It's wrong. Every column gets stretched, so a three by three grows twenty seven times. And don't hunt for a rule for A plus B. There isn't one." },
        { k: 'eq', h: 'Flatten it: why a swap flips the sign',
          lines: ['0 = \\det(\\mathbf u+\\mathbf v,\\;\\mathbf u+\\mathbf v)', '\\phantom{0} = \\underbrace{\\det(\\mathbf u,\\mathbf u)}_{0}+\\det(\\mathbf u,\\mathbf v)+\\det(\\mathbf v,\\mathbf u)+\\underbrace{\\det(\\mathbf v,\\mathbf v)}_{0}', '\\det(\\mathbf v,\\mathbf u) = -\\det(\\mathbf u,\\mathbf v)'], box: 2, at: [2, 3.2, 5],
          note: 'Linear in each column, $0$ when two columns are equal, and $\\det I = 1$. Only the determinant does all three.',
          n: "One more. If two sides are the same, the box is flat. So put u plus v in both places, and you get nothing. Now split it up, one column at a time. The doubles are flat too, so they go. And what's left has to cancel: swap two columns, and the sign flips." },
        { k: 'q', q: '$\\det(\\mathbf a, \\mathbf b, \\mathbf c) = 5$. Find $\\;\\det(\\mathbf a+2\\mathbf b,\\; 3\\mathbf b,\\; \\mathbf c-\\mathbf a)$.', qn: 'The determinant of a, b, c is five. What about the one on the board?',
          o: ['$5$', '$15$', '$30$', '$135$'], c: 1, a: '$3\\times5 = 15$',
          w: ['Take the $3$ out of the middle: one side stretched', '$+2\\mathbf b$ and $-\\mathbf a$ are slides, and slides are free', '$30$ counts the $2$ as a stretch; $135$ stretches all three'],
          an: "Fifteen. The three stretches one side, so it counts once. Adding two b is a slide. Then taking a away is a slide. And slides are free. If you said thirty, you charged for a slide." },
      ] },

      { t: 'One map after another', sub: 'Products, inverses, and a free ellipse', s: [
        { k: 'draw', h: 'Factors multiply',
          n: "Now do two maps in a row. The first doubles every area. The next makes every area half as big again. Together? Three times. So the determinant of a product is the determinants, multiplied. And what about undoing a map? There and back leaves every area alone, so the inverse must have one over the determinant. Which is a problem, if the determinant is zero. Once the page is flat, nothing can unflatten it.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 530, h: 420, u: 76, ox: 290, oy: 420, basis: true, shape: { p: 'square', area: true }, seq: [{ m: [1, -1, 1, 1], at: 1, dur: 2 }, { m: [2, -1, 1, 1], at: 2, dur: 2 }], at: 0 },
            T(620, 170, 'first map: $\\times\\,2$', 1, 'ink', 22), T(620, 212, 'second map: $\\times\\,1.5$', 2, 'ink', 22),
            T(620, 285, '$\\det(AB) = \\det A\\,\\det B$', 5, 'gold', 22), T(620, 350, '$\\det(A^{-1}) = \\dfrac1{\\det A}$', 7, 'lime', 25), T(620, 440, '$\\det A = 0$: no inverse', 8, 'violet', 24) ] },
        { k: 'draw', h: 'An area for free',
          n: "Here's a present. What's the area inside an ellipse? Start with a circle of radius one. You know its area: pi. Stretch it a times one way, and b times the other. That map has determinant a b. So the area is pi a b. No integral needed.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 560, h: 420, u: 84, ox: 330, oy: 315, shape: { p: 'circle' }, seq: [{ m: [2.8, 0, 0, 1], at: 4, dur: 1.8 }, { m: [2.8, 0, 0, 1.7], at: 4.6, dur: 1.8 }], vecs: [{ v: [1, 0], col: 'green', w: 5, at: 2 }, { v: [0, 1], col: 'rose', w: 5, at: 2 }], at: 1 },
            M([['a', '0'], ['0', 'b']], 660, 145, 4, 44, null, ['green', 'rose']), T(650, 290, 'circle: $\\pi$', 3, 'ink', 24), T(650, 340, 'map: $\\times\\,ab$', 5, 'ink', 24), T(650, 410, 'ellipse: $\\pi ab$', 6, 'gold', 29) ] },
        { k: 'calc', h: 'A field with no right angles', q: 'A field has corners at $(2,1)$, $(7,3)$ and $(3,6)$, in hundreds of metres. Find its area in hectares.',
          qn: 'A field has the three corners on the board, measured in hundreds of metres. Find its area in hectares.',
          fig: [{ t: 'plane', x: 580, y: 120, w: 345, h: 360, u: 42, ox: 594, oy: 462, grid: false, shape: { p: [[2, 1], [7, 3], [3, 6]] } }, { t: 'plane', x: 580, y: 120, w: 345, h: 360, u: 42, ox: 594, oy: 462, grid: false, vecs: [{ v: [5, 2], from: [2, 1], col: 'green', w: 5 }, { v: [1, 5], from: [2, 1], col: 'rose', w: 5 }], step: 0 }, { t: 'path', pts: [[678, 420], [888, 336], [930, 126], [720, 210]], close: true, col: 'dim', dash: [6, 6], w: 2, step: 1 }, T(690, 443, '$(2,1)$', 0, 'ink', 17), T(858, 362, '$(7,3)$', 0, 'ink', 17), T(636, 196, '$(3,6)$', 0, 'ink', 17)],
          steps: [
            { s: 'Sides from $(2,1)$: $\\;(5,2)$ and $(1,5)$', why: 'put one corner at the origin', n: 'Measure from one corner. That gives you two sides: five, two, and one, five.' },
            { s: '$\\det\\begin{pmatrix}5&1\\\\2&5\\end{pmatrix} = 25-2 = 23$', why: 'the whole parallelogram', n: 'Put them in as columns. Twenty five minus two is twenty three. But that is the whole parallelogram.' },
            { s: 'Triangle: $\\tfrac12(23) = 11.5$', why: 'the triangle is half of it', n: 'The triangle is half of that: eleven and a half squares.' },
            { s: '$11.5$ hectares', why: '$100\\,\\text{m}\\times100\\,\\text{m}$ is one hectare', n: 'Each square is a hundred metres by a hundred metres, which is a hectare. So, eleven and a half hectares, and you never measured an angle.' } ] },
        { k: 'q', q: '$\\det A = 3$ and $\\det B = -2$. Find $\\det(A^2B)$.', qn: 'The determinant of A is three, and of B is minus two. What is the determinant of A squared B?',
          o: ['$-12$', '$-18$', '$18$', '$36$'], c: 1, a: '$3\\cdot3\\cdot(-2) = -18$',
          w: ['Map after map: multiply the factors', '$-12$ doubles the $3$ instead of squaring it', '$36$ squares the $-2$ as well: only $A$ is done twice'],
          an: "Minus eighteen. Three, times three, times minus two. Minus twelve doubles the three instead of squaring it. And the sign stays, because the page only gets turned over once." },
      ] },

      { t: 'Getting the number', sub: 'Three by three, and beyond', s: [
        fx('Slide the box until it stands up',
          "In space, the three columns are the edges of a box, and the determinant is its volume. This one is leaning. So slide it straight. The red edge slides along the green one, and the volume doesn't change. Now the blue edge slides along both, and it still doesn't. What's left is an upright box. So just multiply its three edges. That's why, when there's nothing below the diagonal, the determinant is the diagonal multiplied together.",
          [M([['a', '∗', '∗'], ['0', 'b', '∗'], ['0', '0', 'c']], 690, 140, 0.4, 46, null, GRB), T(690, 340, 'slides are free', 3.5, 'ink', 23), T(680, 400, 'volume $= abc$', 6, 'gold', 29)],
          (g, q) => {
            const { on, t } = q, r = on(3, 1.8), b = on(4, 1.8), v2 = [mix(1, 0, r), 1.3, 0], v3 = [mix(.7, 0, b), mix(.8, 0, b), 1.7], up = on(6);
            LA.ITEMS.space3(g, { x: 235, y: 405, u: 106, R: 2, yaw: -.55, spin: .035, pit: .36, axes: false, boxes: [{ v: [[1.6, 0, 0], v2, v3], col: up > .5 ? 'lime' : 'gold' }], vecs: [{ v: [1.6, 0, 0], col: 'green', w: 5.5 }, { v: v2, col: 'rose', w: 5.5 }, { v: v3, col: 'blue', w: 5.5 }] }, 1, t);
          }),
        { k: 'tbl', h: 'Rows work too: what each move costs',
          rows: [['Row move', 'The determinant'], ['$R_i\\to R_i+c\\,R_j$', 'stays the same'], ['swap two rows', 'changes sign'], ['$R_i\\to c\\,R_i$', 'is multiplied by $c$']],
          n: "Turn a matrix on its side, rows for columns, and the determinant doesn't change. So everything you can do to columns, you can do to rows. That's elimination, and you know it already. Just keep count. Adding a multiple of another row is free. Every swap flips the sign. Multiplying a row costs exactly what you multiplied by." },
        { k: 'calc', h: 'Four by four, with two minus signs', q: 'Find $\\det\\begin{pmatrix}0&1&2&1\\\\1&1&0&2\\\\2&3&1&4\\\\1&2&3&7\\end{pmatrix}$.', qn: 'Find the determinant of this four by four matrix.',
          fig: [Object.assign(M([[1, 1, 0, 2], [0, 1, 2, 1], [2, 3, 1, 4], [1, 2, 3, 7]], 660, 112, 0, 29, [[0, null], [1, null]]), { step: 0 }), Object.assign(M([[1, 1, 0, 2], [0, 1, 2, 1], [0, 1, 1, 0], [0, 1, 3, 5]], 660, 252, 0, 29, [[0, 0]]), { step: 1 }), Object.assign(M([[1, 1, 0, 2], [0, 1, 2, 1], [0, 0, -1, -1], [0, 0, 0, 3]], 660, 392, 0, 29, [[0, 0], [1, 1], [2, 2], [3, 3]]), { step: 3 })],
          steps: [
            { s: 'Swap $R_1$ and $R_2$: one minus sign', why: 'no pivot can be $0$', n: 'The top left is zero, so it can\'t be a pivot. Swap the first two rows, and write down a minus sign straight away, or you will forget it.' },
            { s: '$R_3-2R_1$ and $R_4-R_1$', why: 'slides, so free', n: 'Clear the first column. These are slides, so they cost nothing.' },
            { s: '$R_3-R_2 = (0,0,-1,-1)$, $\\;R_4-R_2 = (0,0,1,4)$', why: 'clear below the second pivot', n: 'Clear the second column. Rows three and four become nought, nought, minus one, minus one, and nought, nought, one, four.' },
            { s: '$R_4+R_3 = (0,0,0,3)$', why: 'and the third', n: 'Add row three to row four, and only a three is left.' },
            { s: '$-(1\\cdot1\\cdot(-1)\\cdot3) = 3$', why: 'one swap, times the pivots', n: 'The pivots multiply to minus three, and there was one swap. So the answer is plus three. Lose either minus, and you get it wrong.' } ] },
        fx('Or cross things out',
          "For small ones, there's a shortcut. Look for a row with lots of zeros. This row has one number in it. Cross out its row, and its column, and take the two by two that's left. That's minus six. Now the sign. Lay a chessboard of pluses and minuses on top, starting with a plus in the corner. Our three sits on a minus. So it's minus three, times minus six: eighteen.",
          [M([[2, 5, -1], [0, 0, 3], [4, 7, 6]], 90, 150, 0, 74, [[1, 2]]), T(620, 160, '$\\det\\begin{pmatrix}2&5\\\\4&7\\end{pmatrix} = -6$', 4, 'green', 23), T(620, 440, '$-3\\times(-6) = 18$', 8, 'gold', 30)],
          (g, q) => {
            const { on, C, line, say } = q, cw = 74 * 1.55, X = j => 96 + (j + .5) * cw, Y = i => 150 + (i + .5) * 74;
            const k = on(3, .8), k2 = on(3.5, .8); if (k > 0) line(g, 100, Y(1), mix(100, 440, k), Y(1), C.red, 5); if (k2 > 0) line(g, X(2), 152, X(2), mix(152, 370, k2), C.red, 5);
            [[0, 0], [0, 1], [2, 0], [2, 1]].forEach(([i, j]) => fade(g, on(4), () => { g.fillStyle = 'rgba(159,224,182,.2)'; g.fillRect(X(j) - cw / 2 + 4, Y(i) - 34, cw - 8, 68); }));
            for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) fade(g, on(6 + (i + j) * .18, .4), () => { const s = 54, x = 640 + j * s, y = 215 + i * s, p = (i + j) % 2 === 0, hit = i === 1 && j === 2 && on(7) > 0; g.fillStyle = hit ? 'rgba(232,189,98,.55)' : p ? 'rgba(228,238,178,.2)' : 'rgba(201,180,255,.16)'; g.fillRect(x, y, s - 3, s - 3); say(p ? '+' : '−', x + s / 2 - 1, y + s / 2, hit ? C.ink : p ? C.lime : C.violet, 30); });
          }),
        { k: 'q', q: 'A computer does a billion products a second. By crossing out, a $20\\times20$ determinant has $20!$ products. How long is that?', qn: 'A computer does a billion products a second. By crossing out, a twenty by twenty determinant has twenty factorial products. About how long does it take?',
          o: ['a millionth of a second', 'about a minute', 'about a day', 'about 77 years'], c: 3, a: 'About $77$ years',
          w: ['$20! \\approx 2.4\\times10^{18}$, so $2.4\\times10^{9}$ seconds', 'Row moves: about $\\tfrac13(20)^3 \\approx 2700$ multiplications, a few millionths of a second', 'Same answer. Only the method is different'],
          an: "About seventy seven years. Row moves need about two thousand seven hundred multiplications, so they're done in a few millionths of a second. Cross out when it's small, or nearly all zeros." },
        { k: 'tip', h: 'In an exam, do both', p: 'Make zeros in one column with free row moves, then cross out along it. Asked for an area or a volume, give the size. Asked for a determinant, keep the sign.',
          n: "In an exam, mix them. Make zeros with free row moves, then cross out. And check what's asked. An area or a volume is never negative. A determinant can be." },
      ] },

      { t: 'One unknown, without the others', sub: "Cramer's rule is two areas", s: [
        fx('Divide one area by another',
          "Say you've got two equations, and you only want x. So many greens, plus so many reds, get you to the gold point. Draw the box on green and red. Its area is the determinant: five. Now draw the one on gold and red. That's ten. Here's the trick. Slide gold along, parallel to red. Slides are free, so it's still ten. Stop when it reaches the green line. Now its side is x greens long. So x times five is ten, and x is two.",
          [T(600, 160, '$x\\,\\mathbf a_1+y\\,\\mathbf a_2 = \\mathbf b$', 1, 'ink', 25), T(600, 215, '$\\det(\\mathbf a_1,\\mathbf a_2) = 5$', 3, 'lime', 23), T(600, 262, '$\\det(\\mathbf b,\\mathbf a_2) = 10$', 5, 'gold', 23), T(600, 360, '$x = \\dfrac{\\det(\\mathbf b,\\mathbf a_2)}{\\det(\\mathbf a_1,\\mathbf a_2)} = 2$', 11, 'gold', 26)],
          (g, q) => {
            const { on, C, arrow, line, say, K } = q, u = 46, X = x => 100 + x * u, Y = y => 505 - y * u, k = on(7, 2.6), b = [5 - k, 5 - 3 * k], A = (v, c, w) => arrow(g, X(0), Y(0), X(v[0]), Y(v[1]), c, w || 5, 1, 14);
            fade(g, on(1), () => line(g, X(0), Y(0), X(8.6), Y(4.3), C.green, 1.6, [6, 7]));
            fade(g, on(7, .5), () => line(g, X(3.7), Y(1.1), X(6.1), Y(8.3), C.rose, 1.6, [6, 7]));
            fade(g, on(4), () => para(g, q, X, Y, b, [1, 3], 'gold', .22)); fade(g, on(2), () => para(g, q, X, Y, [2, 1], [1, 3], 'lime', .3));
            fade(g, on(4), () => A(b, C.gold, 5)); fade(g, on(1), () => { A([2, 1], C.green, 6); A([1, 3], C.rose, 6); K.dot(g, X(5), Y(5), 8, C.gold2); say('b', X(5) + 24, Y(5) + 6, C.gold, 25); say('a₁', X(2) + 2, Y(1) + 24, C.green, 23); say('a₂', X(1) - 22, Y(3) - 4, C.rose, 23); });
            fade(g, on(10), () => say('x greens', X(3.4), Y(1.2) + 12, C.green, 21, 'left'));
          }),
        { k: 'calc', h: 'I only want y', q: '$x+2y+z = 4$, $\\;2x-y+3z = 17$, $\\;3x+y-z = 1$. Find $y$.', qn: 'Three equations, three unknowns. Find y, and only y.',
          fig: [Object.assign(M([[1, 2, 1], [2, -1, 3], [3, 1, -1]], 650, 140, 0, 42, [[null, 1]]), { step: 0 }), Object.assign(M([[1, 4, 1], [2, 17, 3], [3, 1, -1]], 650, 320, 0, 42, [[null, 1]]), { step: 1 })],
          steps: [
            { s: '$\\det A = 1(-2)-2(-11)+1(5) = 25$', why: 'along the top row, signs $+\\,-\\,+$', n: 'First the determinant of the matrix. Go along the top row, with signs plus, minus, plus. Minus two, plus twenty two, plus five: twenty five.' },
            { s: 'Put $(4, 17, 1)$ in column $2$', why: 'y belongs to the second column', n: 'We want y, so the totals go in the second column, where y\'s numbers were. Everything else stays.' },
            { s: '$\\det A_2 = 1(-20)-4(-11)+1(-49) = -25$', why: 'same row, same signs', n: 'Same again. Minus twenty, plus forty four, minus forty nine: minus twenty five.' },
            { s: '$y = \\dfrac{-25}{25} = -1$', why: 'new area over old area', n: 'Divide, and y is minus one. We never found x or z. For a big system, elimination is far quicker. But for one letter, this is lovely.' } ] },
        { k: 'q', q: 'In $5x+2y = 1$, $\\;3x+4y = 9$, what is $x$?', qn: 'What is x?',
          o: ['$-14$', '$-1$', '$1$', '$3$'], c: 1, a: '$x = \\dfrac{-14}{14} = -1$',
          w: ['$\\det A = 20-6 = 14$', 'Column $1$ becomes $(1, 9)$: $\\;4-18 = -14$', '$3$ is $y$: that replaces column $2$. $-14$ forgot to divide'],
          an: "Minus one. The determinant is fourteen. With one, nine in the first column, it's minus fourteen. Three is y, from changing the wrong column." },
      ] },

      { t: 'Back to the game', sub: 'And one surprise', s: [
        fx('One, two, three',
          "So how does the chip know? Number the corners one, two, three, going anticlockwise on the outside. On the screen, take the two sides from corner one, and find the determinant. While it's facing you, green to red is a left turn: plus. As it turns, the area shrinks. Edge on, it's zero. And from behind, the same one, two, three runs clockwise. Minus. So skip it. The chip never looked. It just asked which way you turn.",
          [T(620, 180, '$\\det(\\mathbf u,\\mathbf v)$', 2, 'ink', 25)],
          (g, q) => {
            const { on, at, C, arrow, say, line } = q, w = at(4) < 0 ? .25 : .25 + mix(0, PI - .5, ease(at(4) / (at(4) - at(6) + 1.2))) + (at(7) > 0 ? .25 * Math.sin(at(7)) : 0), c = Math.cos(w), s = Math.sin(w), P = [[-1, -.8, .0], [1.05, -.5, 0], [-.1, 1.15, 0]].map(([x, y]) => [320 + (x * c) * 172, 338 - (y + .12 * x * s) * 166]), u = [P[1][0] - P[0][0], P[0][1] - P[1][1]], v = [P[2][0] - P[0][0], P[0][1] - P[2][1]], d = (u[0] * v[1] - u[1] * v[0]) / 172 / 172, neg = d < 0;
            line(g, 320, 120, 320, 520, C.dim, 1.2, [4, 9]); fillP(g, P, neg ? C.violet : C.lime, .26, neg ? C.violet : C.lime, 3, neg ? [8, 7] : null);
            fade(g, on(2), () => { arrow(g, ...P[0], ...P[1], C.green, 6, 1, 16); arrow(g, ...P[0], ...P[2], C.rose, 6, 1, 16); });
            fade(g, on(1), () => P.forEach((p, i) => { const mx = (P[0][0] + P[1][0] + P[2][0]) / 3, my = (P[0][1] + P[1][1] + P[2][1]) / 3, L = Math.hypot(p[0] - mx, p[1] - my) || 1; say(String(i + 1), p[0] + (p[0] - mx) / L * 24, p[1] + (p[1] - my) / L * 24, C.ink, 28); }));
            fade(g, on(3), () => { const k = Math.abs(d) < .06 ? C.ink : neg ? C.violet : C.gold; say(Math.abs(d) < .06 ? '0' : num(d), 622, 260, k, 58, 'left'); say(Math.abs(d) < .06 ? 'edge on' : neg ? 'skip it' : 'paint it', 624, 325, k, 27, 'left'); });
          }),
        fx('Determinants can count',
          "Here's something that has nothing to do with area. Four towns, joined by five roads. You want to shut two roads, and still have every town connected. How many ways? Make a table. Down the diagonal, how many roads meet at each town. Put minus one wherever two towns are joined. Cross out the last row and column, and take the determinant. Eight. And there they are, all eight. Kirchhoff found that in eighteen forty seven, working on electric circuits.",
          [M([[3, -1, -1], [-1, 2, -1], [-1, -1, 3]], 100, 360, 5, 38), T(312, 419, '$\\det = 8$', 7.6, 'gold', 27)],
          (g, q) => {
            const { on, C, line, say, K } = q, net = (x, y, s, E, r, c, w, lab) => { E.forEach(([a, b]) => line(g, x + NP[a][0] * s, y + NP[a][1] * s, x + NP[b][0] * s, y + NP[b][1] * s, c, w)); NP.forEach((p, i) => { K.dot(g, x + p[0] * s, y + p[1] * s, r, lab ? '#14382f' : C.gold2); if (lab) { g.save(); g.strokeStyle = C.gold; g.lineWidth = 2.4; g.beginPath(); g.arc(x + p[0] * s, y + p[1] * s, r, 0, 7); g.stroke(); g.restore(); say(String(i + 1), x + p[0] * s, y + p[1] * s + 1, C.ink, 19); } }); };
            fade(g, on(1), () => net(170, 140, 160, NL, 17, C.lime, 4, true));
            TREES.forEach((E, i) => fade(g, on(8 + i * .11, .5), () => net(520 + (i % 4) * 106, 180 + (i >> 2) * 155, 66, E, 6, C.gold, 4)));
            fade(g, on(8), () => say('three roads each, all joined', 708, 445, C.ink, 20));
          }),
        { k: 'tip', oly: true, h: 'Going round a loop', p: 'The square loop $1$–$2$–$3$–$4$–$1$ alone: $\\det\\begin{pmatrix}2&-1&0\\\\-1&2&-1\\\\0&-1&2\\end{pmatrix} = 4$: leave out any one road. For a loop of $n$ towns the determinant is $n$. Prove it from $D_k = 2D_{k-1}-D_{k-2}$.',
          n: "Want to push it? Take a plain loop of towns, with no road across. You can only shut one road, so for n towns the count has to be n. Now prove that the determinant agrees. Expand along the top row, and each one is twice the last, minus the one before. So they go up in equal steps: two, three, four, and so on." },
        { k: 'xq', ctx: '$A = \\begin{pmatrix}1&1&1\\\\1&2&4\\\\1&k&k^2\\end{pmatrix}$', ctxn: 'A three by three matrix is on the board, with a letter k in the bottom row.',
          parts: [
            { q: 'Show that $\\det A = (k-1)(k-2)$.', qn: 'Show that the determinant is k minus one, times k minus two.', m: 3, a: ['M1 $R_2-R_1$ and $R_3-R_1$: $\\;(0,1,3)$, $(0,k-1,k^2-1)$', 'M1 down column $1$: $\\;(k^2-1)-3(k-1)$', 'A1 $= (k-1)(k+1-3) = (k-1)(k-2)$'],
              an: "Take row one from the other two, which is free. Then go down the first column. Spot the k minus one in both parts, and take it out. Don't multiply everything out first." },
            { q: 'For which $k$ has $A$ no inverse?', qn: 'For which k has A no inverse?', m: 1, a: ['B1 $k = 1$ and $k = 2$'], an: 'One and two. Then the bottom row copies one of the others, and the box is flat.' },
            { q: 'Take $k = 4$. Find $\\det(2A)$ and $\\det(A^{-1})$.', qn: 'Now take k as four. Find the determinants of two A, and of A inverse.', m: 3, a: ['B1 $\\det A = 3\\cdot2 = 6$', 'B1 $2^3\\cdot6 = 48$', 'B1 $\\tfrac16$'], w: '$12$ for $\\det(2A)$ scores nothing: all three columns are doubled.',
              an: "With k four, the determinant is six. Doubling stretches three sides, so it's eight times six: forty eight. And the inverse has one sixth." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$\\det$: the factor for every area or volume', 'Minus: turned over. Zero: flat, no inverse', 'Slides are free, swaps flip, stretches count', '$\\det(AB) = \\det A\\,\\det B$, $\\;\\det(cA) = c^n\\det A$', 'Row moves to a staircase, then multiply the pivots', 'One unknown $=$ new area $\\div$ old area'], at: [0, 1, 2, 3, 4, 5],
          n: "The determinant is how much a map stretches every area. Minus means it turned the page over, and zero means there's no way back. Slides are free, swaps flip the sign, and stretches cost what they stretch. Maps in a row multiply. For a big one, use row moves, then multiply the pivots. And one area over another gives you one unknown." },
      ] },
    ] });
})();
