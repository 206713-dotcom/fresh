// Linear algebra, topic 7 — Symmetric matrices and the SVD. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the strongest direction gold, the one at right angles to it violet, any other arrow green, answers lime.
(function () {
  const TAU = Math.PI * 2, R5 = Math.sqrt(5), R10 = Math.sqrt(10), cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });

  /* ---------- the picture (40 by 40, from js/la-kit.js) and its layers ---------- */
  const KS = [[2, 1], [4, 2], [5, 3], [7, 5], [8, 10]], outer = [];
  const lay = i => { if (!outer[i]) { const s = LA.picSvd().S[i]; outer[i] = s.u.map(a => s.v.map(b => s.s * a * b)); } return outer[i]; };
  const lift = (D, a) => D.map(r => Array.from(r, v => a + v));
  const noisy = (() => { let r = 5; const R = () => (r = (r * 16807) % 2147483647) / 2147483647; return () => LA.picture().map(a => a.map(v => v + .4 * (R() + R() + R() - 1.5))); })();
  let NOISE = null; const noise = () => NOISE || (NOISE = noisy());

  /* ---------- surfaces: a net of rings and spokes, turning slowly ---------- */
  function surface(g, K, x, y, s, a, b, spin, c, k) {   // z = a x² + b y² over the unit disc
    const cy = Math.cos(spin), sy = Math.sin(spin), P = (r, w) => { const X = r * Math.cos(w), Y = r * Math.sin(w), Z = (a * X * X + b * Y * Y) * ease(k); return [x + (X * cy - Y * sy) * s, y + (X * sy + Y * cy) * s * .36 - Z * s * .95]; };
    g.save(); g.globalAlpha *= cl(k * 2); for (let i = 1; i <= 7; i++) K.poly(g, Array.from({ length: 61 }, (_, j) => P(i / 7, j / 60 * TAU)), 1, c, i === 7 ? 2.6 : 1.1); for (let i = 0; i < 20; i++) K.poly(g, Array.from({ length: 9 }, (_, j) => P(j / 8, i / 20 * TAU)), 1, c, 1); g.restore();
  }
  /* ---------- a cloud of points, long in one direction ---------- */
  const CLOUD = (() => { let r = 41; const R = () => (r = (r * 16807) % 2147483647) / 2147483647, N = () => Math.sqrt(-2 * Math.log(R() + 1e-9)) * Math.cos(TAU * R()); const p = Array.from({ length: 40 }, () => { const a = 1.35 * N(), b = .42 * N(); return [a * .857 - b * .515, a * .515 + b * .857]; }), m = [0, 1].map(i => p.reduce((s, q) => s + q[i], 0) / 40); return p.map(q => [q[0] - m[0], q[1] - m[1]]); })();
  const SP = CLOUD.reduce((s, p) => [s[0] + p[0] * p[0] / 39, s[1] + p[0] * p[1] / 39, s[2] + p[1] * p[1] / 39], [0, 0, 0]), spread = w => SP[0] * Math.cos(w) ** 2 + 2 * SP[1] * Math.cos(w) * Math.sin(w) + SP[2] * Math.sin(w) ** 2, BEST = Math.atan2(2 * SP[1], SP[0] - SP[2]) / 2;
  const curve = (g, K, x, y, w, h, f, mx, c, k, span) => { K.line(g, x, y + h, x + w, y + h, K.C.axis, 1.6); K.line(g, x, y + h, x, y, K.C.axis, 1.6); K.poly(g, Array.from({ length: 91 }, (_, i) => [x + w * i / 90, y + h - h * f(i / 90 * (span || Math.PI)) / mx]), k, c, 3); };

  const ell = (a, b, w, X, Y, u) => Array.from({ length: 73 }, (_, i) => { const t = i / 72 * TAU, p = a * Math.cos(t), q = b * Math.sin(t); return [X + u * (p * Math.cos(w) - q * Math.sin(w)), Y - u * (p * Math.sin(w) + q * Math.cos(w))]; });
  const EX = 760, EY = 300, EU = 62, W1 = Math.atan2(1, 2);
  const c45 = Math.SQRT1_2, VT = [c45, c45, -c45, c45], SVT = [R10 * c45, R10 * c45, -R10 / 2 * c45, R10 / 2 * c45], HALF = [2, 0, 1.5, 2.5];   // half of (4 0; 3 5): the same axes, half the stretches
  const NUD = '(0.1*(1-cos(0.9*t)))', lx = x => 150 + 130 * x, ly = y => 430 - 130 * y;

  BVL.add('linalg-t7', {
    title: 'Symmetric matrices and the SVD',
    intro: 'Any picture comes apart into smudges, one column times one row each, the most important first. Find out how: matrices whose own directions stand at right angles, bowls and saddles, and the one theorem that works for every matrix there is.',
    chapters: [
      { t: 'A picture made of smudges', sub: 'Most important piece first', s: [
        fx('Can you tell what it is yet?',
          "This is going to be a picture: sixteen hundred numbers, one for each square. But I'll give it to you in pieces. Take one column of numbers, times one row. It's a smudge. Add a second smudge. And a third. Any idea yet? Five. Ten. The moon, a dark hill, some stars, and light on the water, from half as many numbers. Every matrix comes apart like this, with the most important piece first. So how do you find the pieces?",
          [{ t: 'pix', x: 60, y: 112, s: 10, lab: false, k0: 0, seq: KS.map(([at, k]) => ({ at, k })), at: 0 }, T(520, 160, 'the whole picture:', 0.4, 'dim', 21), T(520, 200, '$40\\times40 = 1600$ numbers', 0.4, 'ink', 24), T(520, 290, 'one smudge: a column,', 2, 'dim', 21), T(520, 322, 'a row, and its strength', 2, 'dim', 21)],
          (g, q) => { const { at, say, C } = q; let k = 0; KS.forEach(([a, n]) => { if (at(a) > 0) k = n; }); if (k) { say(k + (k > 1 ? ' smudges' : ' smudge'), 520, 410, C.gold, 34, 'left'); say(81 * k + ' numbers', 520, 462, C.lime, 30, 'left'); } }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say why a symmetric matrix has axes at right angles', 'Sort bowls from saddles, and sketch a tilted ellipse', 'Take any matrix apart: turn, stretch, turn', 'Squeeze a picture, and clean a noisy one', 'Find the direction that matters most in data'],
          n: "It starts with the best behaved matrices there are. Then it turns out that every other matrix has one of those hiding inside it." },
      ] },

      { t: 'The matrices with no tilt', sub: 'Symmetric means right angles', s: [
        { k: 'draw', h: 'Two circles, squashed',
          n: "Here are two matrices, each about to squash a circle. The left one's symmetric: flip it over its diagonal, and nothing changes. The right one isn't. Both circles turn into ellipses. Now draw in the eigenvectors. On the right, they're all over the place. On the left, they stand at right angles, and they're exactly the axes of the ellipse. So a symmetric matrix only stretches, along two perpendicular lines. No shear, ever.",
          items: [
            { t: 'plane', x: 50, y: 110, w: 410, h: 340, u: 66, grid: false, shape: { p: 'circle' }, seq: [{ m: [1.8, .8, .8, 1], at: 3, dur: 2.4 }], eig: [1.8, .8, .8, 1], eigAt: 6, at: 0 }, T(255, 490, '$\\begin{pmatrix}1.8&0.8\\\\0.8&1\\end{pmatrix}$', 1, 'lime', 21, 'c'),
            { t: 'plane', x: 500, y: 110, w: 410, h: 340, u: 66, grid: false, shape: { p: 'circle' }, seq: [{ m: [2, 1.2, 0, .8], at: 3, dur: 2.4 }], eig: [2, 1.2, 0, .8], eigAt: 5, at: 0 }, T(705, 490, '$\\begin{pmatrix}2&1.2\\\\0&0.8\\end{pmatrix}$', 2, 'rose', 21, 'c') ] },
        { k: 'eq', h: 'Why right angles?',
          lines: ['A\\mathbf u = \\lambda\\mathbf u,\\qquad A\\mathbf v = \\mu\\mathbf v,\\qquad A^{\\mathsf T} = A', '\\lambda\\,(\\mathbf u\\cdot\\mathbf v) = (A\\mathbf u)\\cdot\\mathbf v = \\mathbf u\\cdot(A\\mathbf v) = \\mu\\,(\\mathbf u\\cdot\\mathbf v)', '(\\lambda-\\mu)\\,\\mathbf u\\cdot\\mathbf v = 0', 'A = Q\\,D\\,Q^{\\mathsf T}'], box: 3, at: [0, 1, 3, 5],
          note: 'The spectral theorem: real eigenvalues, perpendicular eigenvectors, and $Q^{-1} = Q^{\\mathsf T}$.',
          n: "Take two eigenvectors, u and v, with different eigenvalues. A symmetric matrix can hop across a dot product, from u onto v. So the same number equals lambda times u dot v, and mu times u dot v. Lambda and mu are different, so u dot v has to be zero. Right angles. And the eigenvalues are always real. Put it together, and A is Q, D, Q transpose: turn, stretch, turn back. That's called the spectral theorem." },
      ] },

      { t: 'Bowls and saddles', sub: 'What a symmetric matrix is for', s: [
        fx('The sign of each eigenvalue',
          "Where do symmetric matrices come from? From squares. Take five x squared, plus four x y, plus two y squared. The five and the two go on the diagonal, and the four gets shared, two in each corner. Turn to the eigenvectors, and the mixed term goes. You're left with lambda one u squared, plus lambda two v squared. Both positive: a bowl. Both negative: a dome. One of each: a saddle. And that's what the second derivative test in calculus was checking all along: the signs of two eigenvalues.",
          [T(480, 128, '$5x^2+4xy+2y^2 = \\begin{pmatrix}x&y\\end{pmatrix}\\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}\\begin{pmatrix}x\\\\y\\end{pmatrix} = \\lambda_1u^2+\\lambda_2v^2$', 2, 'ink', 20, 'c'), T(180, 480, '$+\\;+$  bowl', 6, 'lime', 23, 'c'), T(480, 480, '$-\\;-$  dome', 7, 'blue', 23, 'c'), T(780, 480, '$+\\;-$  saddle', 8, 'rose', 23, 'c')],
          (g, q) => { const { K, C, t, at } = q; [[180, 395, 1.25, .7, C.lime, 6], [480, 255, -1.25, -.7, C.blue, 7], [780, 325, 1, -1, C.rose, 8]].forEach(([x, y, a, b, c, k]) => { if (at(k) > 0) surface(g, K, x, y, 118, a, b, .4 + .35 * t, c, at(k) / 1.4); }); }),
        { k: 'calc', h: 'A tilted ellipse', q: 'Describe the curve $5x^2+4xy+2y^2 = 6$.',
          qn: 'Describe the curve five x squared, plus four x y, plus two y squared, equals six.',
          fig: [{ t: 'line', x1: 590, y1: EY, x2: 930, y2: EY, col: 'dim', w: 1.4 }, { t: 'line', x1: EX, y1: 125, x2: EX, y2: 475, col: 'dim', w: 1.4 }, T(926, 320, '$x$', null, 'dim', 18, 'r'), T(742, 132, '$y$', null, 'dim', 18),
            S({ t: 'line', x1: EX - 154, y1: EY + 77, x2: EX + 154, y2: EY - 77, col: 'gold', dash: [8, 7] }, 2), S({ t: 'line', x1: EX - 82, y1: EY - 164, x2: EX + 82, y2: EY + 164, col: 'violet', dash: [8, 7] }, 2), S(T(866, 206, '$(2, 1)$', null, 'gold', 20), 2), S(T(848, 446, '$(1, -2)$', null, 'violet', 20), 2),
            S({ t: 'path', pts: ell(1, Math.sqrt(6), W1, EX, EY, EU), col: 'lime', w: 3.4 }, 4), S({ t: 'line', x1: EX, y1: EY, x2: EX + EU * 2 / R5, y2: EY - EU / R5, col: 'gold', w: 6 }, 4), S({ t: 'line', x1: EX, y1: EY, x2: EX + EU * Math.sqrt(6) / R5, y2: EY + EU * 2 * Math.sqrt(6) / R5, col: 'violet', w: 6 }, 4)],
          steps: [
            { s: '$A = \\begin{pmatrix}5&2\\\\2&2\\end{pmatrix}$', why: 'half of $4$ in each corner', n: 'The matrix has five and two on the diagonal. Halve the four: two in each corner.' },
            { s: '$\\lambda^2-7\\lambda+6 = 0$: $\\;6$ and $1$', why: 'trace $7$, determinant $6$. Both positive', n: 'Trace seven, determinant six. So the eigenvalues are six and one. Both positive, so it closes up: an ellipse.' },
            { s: '$6$: $(2, 1)$. $\\;1$: $(1, -2)$', why: 'perpendicular, as promised', n: 'Six goes with two, one. One goes with one, minus two. Multiply and add, and you get zero: right angles, for free.' },
            { s: '$6u^2+v^2 = 6$, so $\\dfrac{u^2}1+\\dfrac{v^2}6 = 1$', why: '$u$ and $v$ are measured along the eigenvectors', n: 'Along those two lines, the curve is just six u squared plus v squared equals six. Divide by six.' },
            { s: 'Half axes: $1$ along $(2, 1)$, $\\;\\sqrt6$ along $(1, -2)$', why: 'bigger eigenvalue, shorter axis', n: 'So it reaches one along two, one, and root six along the other. Look at which is which. The bigger eigenvalue has the shorter axis, because the sum climbs faster that way.' } ] },
        fx('The biggest value on a circle',
          "Here's a question you'll need twice more today. Walk once round the unit circle. Where is that same expression biggest? It climbs and falls, twice. The top is six, exactly at two, one. The bottom is one, at right angles to it. So the largest eigenvalue is the largest value, and its eigenvector tells you where.",
          [T(560, 128, '$5x^2+4xy+2y^2$', 1, 'green', 21), T(548, 189, '$6$', 4, 'gold', 20, 'r'), T(548, 406, '$1$', 5, 'violet', 20, 'r'), T(930, 472, 'once round', 1, 'dim', 18, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, X = 275, Y = 315, R = 172, w = at(2) < 0 ? 0 : at(5) > .5 ? mix(TAU + W1, TAU + W1 + Math.PI / 2, ease((at(5) - .5) / 2)) : at(4) > 0 ? mix(TAU, TAU + W1, ease(at(4) / 1.2)) : TAU * cl(at(2) / (at(2) - at(4) || 1)), f = w => 3.5 + 2.5 * Math.cos(2 * (w - W1)), v = f(w);
            K.line(g, 60, Y, 490, Y, C.axis, 1.2); K.line(g, X, 110, X, 520, C.axis, 1.2); g.strokeStyle = C.dim; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke();
            [[W1, C.gold, 4], [W1 + Math.PI / 2, C.violet, 5]].forEach(([a, c, k]) => { const o = on(k); if (o <= 0) return; g.save(); g.globalAlpha *= o; K.line(g, X - 205 * Math.cos(a), Y + 205 * Math.sin(a), X + 205 * Math.cos(a), Y - 205 * Math.sin(a), c, 2, [8, 7]); g.restore(); });
            K.arrow(g, X, Y, X + R * Math.cos(w), Y - R * Math.sin(w), C.green, 4); K.dot(g, X + R * Math.cos(w), Y - R * Math.sin(w), 8, C.green);
            curve(g, K, 560, 150, 360, 300, f, 6.9, C.lime, on(1, 1.6), TAU); const x = 560 + 360 * (w > TAU ? w - TAU : w) / TAU, y = 450 - 300 * v / 6.9; if (at(1) > 0) { K.line(g, x, 450, x, y, 'rgba(245,220,162,.5)', 1.5, [4, 4]); K.dot(g, x, y, 8, C.green); q.say(v.toFixed(2), 930, 128, C.green, 24, 'right'); }
          }),
        { k: 'q', q: 'At the origin, the surface $z = x^2+6xy+y^2$ has', qn: 'At the origin, what does the surface z equals x squared, plus six x y, plus y squared have?',
          o: ['a minimum', 'a maximum', 'a saddle', 'a flat line of minimum points'], c: 2, a: 'A saddle: the eigenvalues are $4$ and $-2$',
          w: ['$\\begin{pmatrix}1&3\\\\3&1\\end{pmatrix}$: trace $2$, determinant $1-9 = -8$', 'Along $(1, -1)$: $1-6+1 = -4$, so it goes down', 'Every coefficient is positive, and it is still not a bowl'],
          an: "A saddle. The corners are three each, so the determinant is one minus nine. It's negative, so the eigenvalues have opposite signs: four and minus two. Every number in it looks positive, and that's the trap. Go along one, minus one, and you walk downhill." },
      ] },

      { t: 'One theorem for every matrix', sub: 'The singular value decomposition', s: [
        fx('The pair that stays square',
          "But most matrices aren't symmetric. Plenty aren't even square. So what can we save? Any matrix turns a circle into an ellipse. Take two arrows at right angles on the circle, and look where they land. Not at right angles. But turn the pair round, slowly, and watch the angle on the right. There! Square going in, and square coming out. Every matrix has a pair like that.",
          [T(150, 410, 'going in', 3, 'dim', 20, 'c'), T(440, 522, 'coming out', 4, 'dim', 20, 'c'), T(660, 170, 'angle going in', 4, 'dim', 21), T(660, 290, 'angle coming out', 4, 'dim', 21), T(660, 430, '$A\\,\\mathbf v_1 = \\sigma_1\\mathbf u_1$', 7, 'gold', 25), T(660, 480, '$A\\,\\mathbf v_2 = \\sigma_2\\mathbf u_2$', 7.3, 'violet', 25)],
          (g, q) => {
            const { K, C, at, on } = q, u = 62, w = at(6) < 0 ? .12 : mix(.12, Math.PI / 4, ease(at(6) / 4.2)), P = [[150, 315], [440, 315]], M = (x, y) => [2 * x, 1.5 * x + 2.5 * y], vs = [[Math.cos(w), Math.sin(w)], [-Math.sin(w), Math.cos(w)]], im = vs.map(v => M(...v)), done = Math.abs(w - Math.PI / 4) < .004;
            P.forEach(([x, y], i) => { const r = i ? 195 : 120; K.line(g, x - (i ? 165 : 110), y, x + (i ? 165 : 110), y, C.axis, 1.2); K.line(g, x, y - r, x, y + r, C.axis, 1.2); });
            const ring = (x, y, f, k) => K.poly(g, Array.from({ length: 73 }, (_, i) => { const p = f(Math.cos(i / 72 * TAU), Math.sin(i / 72 * TAU)); return [x + u * p[0], y - u * p[1]]; }), k, C.dim, 2.4); ring(...P[0], (a, b) => [a, b], on(2)); ring(...P[1], M, on(2.5, 1.4)); K.arrow(g, 232, 200, 300, 200, C.lime, 3, on(2.5)); if (on(2.5) > .5) q.say('A', 266, 178, C.lime, 24);
            if (at(3) > 0) [C.gold, C.violet].forEach((c, i) => { K.arrow(g, ...P[0], P[0][0] + u * vs[i][0], P[0][1] - u * vs[i][1], c, 4.5, on(3)); K.arrow(g, ...P[1], P[1][0] + u * im[i][0], P[1][1] - u * im[i][1], c, 4.5, on(4)); });
            if (at(4) > 0) { const d = (im[0][0] * im[1][0] + im[0][1] * im[1][1]) / Math.hypot(...im[0]) / Math.hypot(...im[1]), a = Math.acos(d) * 360 / TAU; q.say('90°', 660, 215, C.ink, 34, 'left'); q.say(a.toFixed(0) + '°', 660, 337, done ? C.lime : C.rose, 38, 'left'); }
          }),
        { k: 'draw', h: 'Turn, stretch, turn',
          n: "So here's what every matrix does, in three moves. Turn, until that special pair lies along the axes. Stretch each axis by its own number: those are the singular values, sigma one and sigma two. Then turn again, into place. That's it. Every matrix, of any shape. And if one of the sigmas is zero, that direction gets crushed. So the number of sigmas that aren't zero is the rank.",
          items: [
            { t: 'plane', x: 50, y: 105, w: 540, h: 422, u: 62, ox: 320, oy: 318, shape: { p: 'circle' }, seq: [{ m: VT, at: 1, dur: 1.9 }, { m: SVT, at: 2, dur: 2 }, { m: HALF, at: 3, dur: 1.9 }], vecs: [{ v: [c45, c45], col: 'gold', w: 5 }, { v: [-c45, c45], col: 'violet', w: 5 }], at: 0 },
            T(630, 170, '$A = U\\,\\Sigma\\,V^{\\mathsf T}$', 4, 'lime', 29), T(630, 255, '$V^{\\mathsf T}$: turn', 1, 'ink', 23), T(630, 305, '$\\Sigma$: stretch', 2, 'ink', 23), T(630, 355, '$U$: turn', 3, 'ink', 23), T(630, 440, 'rank: how many $\\sigma_i \\ne 0$', 7, 'gold', 21) ] },
        { k: 'eq', h: 'The symmetric matrix hiding inside',
          lines: ['|A\\mathbf x|^2 = \\mathbf x^{\\mathsf T}A^{\\mathsf T}A\\,\\mathbf x', 'A^{\\mathsf T}A\\,\\mathbf v_i = \\sigma_i^2\\,\\mathbf v_i', '\\mathbf u_i = \\frac{A\\mathbf v_i}{\\sigma_i}'], box: 1, at: [1, 3, 5],
          n: "How do you find that pair without turning it by hand? Ask which arrow on the circle gets stretched most. The length squared is x transpose, A transpose A, x. And A transpose A is always symmetric. So you've done this one already: the eigenvectors of A transpose A are the v's, and its eigenvalues are the sigmas squared. Then the u's are just where the v's land, divided by sigma." },
        { k: 'calc', h: 'An SVD by hand', q: 'Find the singular value decomposition of $A = \\begin{pmatrix}4&0\\\\3&5\\end{pmatrix}$.',
          qn: 'Find the singular value decomposition of this matrix.',
          fig: [{ t: 'plane', x: 590, y: 120, w: 340, h: 360, u: 27, grid: false, shape: { p: 'circle' } }, S({ t: 'plane', x: 590, y: 120, w: 340, h: 360, u: 27, grid: false, vecs: [{ v: [c45, c45], col: 'gold', w: 4 }, { v: [c45, -c45], col: 'violet', w: 4 }] }, 1), S({ t: 'plane', x: 590, y: 120, w: 340, h: 360, u: 27, grid: false, m0: [4, 0, 3, 5], shape: { p: 'circle', col: 'lime' } }, 3), S({ t: 'plane', x: 590, y: 120, w: 340, h: 360, u: 27, grid: false, m0: [4, 0, 3, 5], vecs: [{ v: [c45, c45], col: 'gold', w: 5 }, { v: [c45, -c45], col: 'violet', w: 5 }] }, 3)],
          steps: [
            { s: '$A^{\\mathsf T}A = \\begin{pmatrix}25&15\\\\15&25\\end{pmatrix}$', why: 'columns dotted with columns', n: 'First, A transpose A: every column dotted with every column. Twenty five, fifteen, fifteen, twenty five.' },
            { s: '$40$ with $(1, 1)$, $\\;10$ with $(1, -1)$', why: 'trace $50$, determinant $400$', n: 'Its eigenvalues are forty, with one, one, and ten, with one, minus one.' },
            { s: '$\\sigma_1 = \\sqrt{40} = 6.32$, $\\;\\sigma_2 = \\sqrt{10} = 3.16$', why: 'square roots, and the larger first', n: 'Take square roots. Six point three two, and three point one six.' },
            { s: '$A(1, 1) = (4, 8)$: $\\;\\mathbf u_1 = \\tfrac1{\\sqrt5}(1, 2)$. $\\;A(1, -1) = (4, -2)$: $\\;\\mathbf u_2 = \\tfrac1{\\sqrt5}(2, -1)$', why: 'let $A$ give you the $\\mathbf u$s, so the signs match', n: "See where they land. Four, eight is along one, two. Four, minus two is along two, minus one. Don't solve for the u's separately, or the signs may not match." },
            { s: 'Check: $\\sigma_1\\sigma_2 = \\sqrt{400} = 20 = |\\det A|$', why: 'turns keep areas, so only the stretches count', n: 'And check. The sigmas multiply to twenty, which is the determinant. And the eigenvalues of A? Four and five. Not the same thing at all.' } ] },
        { k: 'q', q: 'A symmetric matrix has the eigenvalues $3$ and $-5$. Its singular values are', qn: 'A symmetric matrix has the eigenvalues three and minus five. What are its singular values?',
          o: ['$3$ and $-5$', '$5$ and $3$', '$25$ and $9$', '$\\sqrt5$ and $\\sqrt3$'], c: 1, a: '$5$ and $3$',
          w: ['$A^{\\mathsf T}A = A^2$ has the eigenvalues $9$ and $25$', 'Then the square roots: $3$ and $5$, larger first', 'A stretch is a length. It is never negative: a flip is hidden in the turns'],
          an: "Five and three. A transpose A is A squared here, with eigenvalues nine and twenty five. Then take roots. If you said twenty five and nine, you stopped one step early. And a singular value's a length, so it's never negative." },
        { k: 'draw', h: 'When one stretch is tiny',
          n: "The smallest sigma is also a warning light. These two equations are nearly the same, so their lines almost lie on top of each other. They cross at one, one. Now nudge one number by half a percent. The crossing shoots off to nought, two. Divide the biggest stretch by the smallest, and here you get about four hundred. It's called the condition number, and it tells you how much a small error can grow.",
          items: [
            { t: 'line', x1: 60, y1: ly(0), x2: 590, y2: ly(0), col: 'dim', w: 1.5, at: 1 }, { t: 'line', x1: lx(0), y1: 110, x2: lx(0), y2: 515, col: 'dim', w: 1.5, at: 1 },
            { t: 'line', x1: lx(-.45), y1: ly(2.45), x2: lx(2.6), y2: ly(-.6), col: 'green', w: 3.6, at: 1 }, { t: 'line', x1: lx(-.45), y1: ly(2.16), x2: lx(2.6), y2: ly(-.28), col: 'rose', w: 3.6, at: 1.4, until: 3 }, { t: 'circle', x: lx(1), y: ly(1), r: 9, fill: 'gold', col: 'gold', at: 2, until: 3 },
            { t: 'line', x1: lx(-.45), y1: `${ly(2.16)}-130*${NUD}`, x2: lx(2.6), y2: `${ly(-.28)}-130*${NUD}`, col: 'rose', w: 3.6, at: 3, dur: .05 }, { t: 'circle', x: `${lx(1)}-650*${NUD}`, y: `${ly(1)}-650*${NUD}`, r: 9, fill: 'gold', col: 'gold', at: 3, dur: .05 },
            T(630, 160, '$x+y = 2$', 1, 'green', 23), T(630, 210, '$x+1.01y = 2.01$', 1.4, 'rose', 23), T(630, 258, 'crossing: $(1, 1)$', 2, 'gold', 21), T(630, 325, '$x+1.01y = 2.02$', 3, 'rose', 23), T(630, 373, 'crossing: $(0, 2)$', 4, 'gold', 21), T(630, 450, '$\\sigma_1/\\sigma_2 \\approx 402$', 5, 'lime', 25), T(590, 128, 'angle drawn wider than it is', 1.5, 'dim', 17, 'r') ] },
      ] },

      { t: 'Layers', sub: 'Back to the picture', s: [
        fx('One column times one row',
          "Now multiply it out the other way, and the matrix falls into layers. Each one is a column, times a row, times its sigma. Here's the first layer of our picture, a bright band below the moon. The second darkens the hill. The third gives the moon its edges. Add them up, and it's already coming. And there's a theorem: no other matrix built from three layers gets closer. The first few layers are always the best copy you can have.",
          [T(480, 138, '$A = \\sigma_1\\mathbf u_1\\mathbf v_1^{\\mathsf T}+\\sigma_2\\mathbf u_2\\mathbf v_2^{\\mathsf T}+\\sigma_3\\mathbf u_3\\mathbf v_3^{\\mathsf T}+\\cdots$', 0.5, 'lime', 24, 'c'), T(155, 452, '$\\sigma_1 = 14.5$', 2, 'gold', 21, 'c'), T(375, 452, '$\\sigma_2 = 3.5$', 3, 'gold', 21, 'c'), T(595, 452, '$\\sigma_3 = 1.5$', 4, 'gold', 21, 'c'), T(820, 452, 'the sum', 5, 'lime', 21, 'c'), T(480, 505, 'the nearest copy made of three layers', 6, 'ink', 21, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, s = 4.3, Y = 250, N = 40 * s;
            [70, 290, 510].forEach((x, i) => { const a = on(i + 2); if (a <= 0) return; const L = LA.picSvd().S[i], sg = L.u.reduce((p, v) => p + v, 0) < 0 ? -1 : 1, tn = v => LA.tone(i ? .5 + 1.5 * v : .1 + 3.6 * v); g.save(); g.globalAlpha *= a; L.u.forEach((v, j) => { g.fillStyle = tn(sg * v); g.fillRect(x - 20, Y + j * s, 12, s + .6); }); L.v.forEach((v, j) => { g.fillStyle = tn(sg * v); g.fillRect(x + j * s, Y - 20, s + .6, 12); }); g.restore(); LA.drawPix(g, i ? lift(lay(i), .45) : lay(0), x, Y, s, a); if (i) q.say('+', x - 36, Y + N / 2, C.ink, 34); });
            const e = on(5); if (e > 0) { q.say('=', 710, Y + N / 2, C.ink, 34); LA.drawPix(g, LA.picRank(LA.picSvd(), 3), 734, Y, s, e); }
          }),
        { k: 'q', q: 'A photo is $3000\\times2000$ pixels. You keep $60$ layers. About how much of the original do you store?', qn: 'A photo is three thousand by two thousand pixels, and you keep sixty layers. About what share of the numbers do you store?',
          o: ['$2\\%$', '$3\\%$', '$5\\%$', '$60\\%$'], c: 2, a: 'About $5\\%$',
          w: ['One layer: $3000+2000+1 = 5001$ numbers', '$60\\times5001 = 300\\,060$, out of $6\\,000\\,000$', '$2\\%$ is $60/3000$ and $3\\%$ is $60/2000$: each counts only one side'],
          an: "Five percent. Each layer is a column of three thousand, a row of two thousand, and one sigma. Sixty of those make about three hundred thousand numbers, out of six million. Two or three percent counts only one side of the picture." },
        { k: 'draw', h: 'Seeing through the noise',
          n: "Layers also clean things up. Here's the picture again, with random speckle thrown all over it. Speckle has no pattern, so it's spread thinly over all forty layers. But the picture sits in the first few. So keep two, and throw away the rest. Most of the speckle's gone, and the moon and the hill are still there. People clean up measurements this way, and fill the gaps in tables of film ratings.",
          items: [
            { t: 'pix', x: 60, y: 130, s: 7.6, data: noise(), key: 'vl7noise', lab: false, at: 1 }, T(212, 462, 'all $40$ layers', 1, 'gold2', 20, 'c'), { t: 'pix', x: 400, y: 130, s: 7.6, data: noise(), key: 'vl7noise', k: 2, lab: false, at: 4 }, T(552, 462, '$2$ layers', 4, 'gold2', 20, 'c'), { t: 'arrow', x1: 372, y1: 282, x2: 394, y2: 282, col: 'lime', at: 4 },
            T(736, 200, 'speckle: in all', 2, 'rose', 20), T(736, 230, 'layers, thinly', 2, 'rose', 20), T(736, 300, 'picture: in the', 3, 'lime', 20), T(736, 330, 'first few', 3, 'lime', 20) ] },
        { k: 'q', q: 'Two friends like the same films, but one always gives higher marks. Their table has rank $1$: $\\;\\begin{pmatrix}6&3&9\\\\4&2&?\\end{pmatrix}$. The missing mark is', qn: 'Two friends have the same taste, but one gives higher marks. So their table has rank one. What is the missing mark?',
          o: ['$7$', '$6$', '$8$', 'It cannot be known'], c: 1, a: '$6$',
          w: ['Rank $1$: each row is a multiple of the same row', '$4 = \\tfrac23\\cdot6$ and $2 = \\tfrac23\\cdot3$, so $\\;\\tfrac23\\cdot9 = 6$', '$7$ subtracts $2$, which fits the first column and fails the second'],
          an: "Six. In a rank one table every row is a multiple of one row, and here that's two thirds. Two thirds of nine is six. Seven takes two away, and that fits the first film but not the second." },
      ] },

      { t: 'The direction that matters', sub: 'Principal components', s: [
        fx('Turn a line through the cloud',
          "Last stop: data. Every point here is a person, say, height across and arm length up, with the averages taken away. Put a line through the middle, and drop everyone onto it. How spread out are the shadows? Turn the line, and watch. Here they bunch up. And here they spread out most. It's the same curve you walked along on the circle. So the best direction is an eigenvector again: the top one of the symmetric matrix S. It's called the first principal component.",
          [T(620, 128, 'spread of the shadows', 2, 'green', 20), T(930, 408, 'angle of the line', 2, 'dim', 18, 'r'), T(620, 456, '$S = B^{\\mathsf T}B\\,/\\,(n-1)$', 7, 'lime', 24), T(620, 502, '$B$: the data, centred', 7, 'dim', 18)],
          (g, q) => {
            const { K, C, at, on } = q, X = 310, Y = 318, u = 76, half = Math.PI / 2, w = at(4) < 0 ? 0 : at(6) < 0 ? mix(0, BEST + half - Math.PI, ease(at(4) / 2.6)) : mix(BEST - half, BEST, ease(at(6) / 2.2)), c = Math.cos(w), s = Math.sin(w), o = on(2), f = a => spread(a - half);
            g.save(); g.beginPath(); g.rect(50, 105, 540, 422); g.clip(); K.line(g, 50, Y, 590, Y, C.axis, 1.2); K.line(g, X, 105, X, 527, C.axis, 1.2);
            if (o > 0) { g.globalAlpha *= o; K.line(g, X - 420 * c, Y + 420 * s, X + 420 * c, Y - 420 * s, C.gold, 3); CLOUD.forEach(p => { const d = p[0] * c + p[1] * s; K.line(g, X + p[0] * u, Y - p[1] * u, X + d * c * u, Y - d * s * u, 'rgba(240,244,232,.2)', 1.2); K.dot(g, X + d * c * u, Y - d * s * u, 4.5, C.green); }); g.globalAlpha /= o; }
            CLOUD.forEach((p, i) => { const a = cl(at(1) * 2 - i / 30); if (a > 0) K.dot(g, X + p[0] * u, Y - p[1] * u, 6 * a, C.gold2); }); g.restore();
            if (at(2) > 0) { const mx = spread(BEST) * 1.12; curve(g, K, 620, 160, 300, 220, f, mx, C.lime, on(2, 1.6)); const x = 620 + 300 * (w + half) / Math.PI, y = 380 - 220 * spread(w) / mx; K.line(g, x, 380, x, y, 'rgba(245,220,162,.5)', 1.5, [4, 4]); K.dot(g, x, y, 8, C.green); }
          }),
        { k: 'calc', h: 'Four students, two tests', q: 'Four students score $(3, 3)$, $(6, 6)$, $(9, 6)$ and $(10, 5)$ on two tests. Find the first principal component, and its share of the spread.',
          qn: 'Four students take two tests, and their marks are on the board. Find the first principal component, and its share of the spread.',
          fig: [{ t: 'line', x1: 590, y1: 300, x2: 930, y2: 300, col: 'dim', w: 1.4 }, { t: 'line', x1: 760, y1: 130, x2: 760, y2: 470, col: 'dim', w: 1.4 }, ...[[-4, -2], [-1, 1], [2, 1], [3, 0]].map(([x, y]) => S({ t: 'circle', x: 760 + 36 * x, y: 300 - 36 * y, r: 8, fill: 'gold2', col: 'gold2' }, 0)), S({ t: 'line', x1: 760 - 162, y1: 354, x2: 760 + 162, y2: 246, col: 'gold', w: 3, dash: [9, 7] }, 3), S(T(905, 226, '$(3, 1)$', null, 'gold', 21, 'c'), 3)],
          steps: [
            { s: 'Means $7$ and $5$: $\\;(-4, -2)$, $(-1, 1)$, $(2, 1)$, $(3, 0)$', why: 'centre it first, or the arrow points at the mean', n: "Take the averages away first: seven and five. Skip that, and your best direction mostly points at the middle of the cloud." },
            { s: '$B^{\\mathsf T}B = \\begin{pmatrix}30&9\\\\9&6\\end{pmatrix}$, $\\;S = \\begin{pmatrix}10&3\\\\3&2\\end{pmatrix}$', why: 'divide by $n-1 = 3$', n: 'Dot the columns with each other, and divide by three, one less than the number of people.' },
            { s: '$\\lambda^2-12\\lambda+11 = 0$: $\\;11$ and $1$', why: 'trace $12$, determinant $20-9 = 11$', n: 'Trace twelve, determinant eleven. So the eigenvalues are eleven and one.' },
            { s: '$11$: $\\;-x+3y = 0$, so $(3, 1)$', why: '$S-11I$ has the row $(-1, 3)$', n: 'And eleven goes with three, one.' },
            { s: 'Share: $\\dfrac{11}{12} = 92\\%$', why: 'the trace is the whole spread', n: 'The whole spread is the trace, twelve. So one number for each student keeps ninety two percent of it.' } ] },
        { k: 'tip', warn: true, h: 'It is not the line of best fit', wrong: 'The first component is just the least squares line',
          p: 'Least squares keeps the vertical gaps small: it predicts $y$ from $x$. The component keeps the gaps at right angles small, and treats both the same. Here: slope $\\tfrac9{30} = 0.30$ against $\\tfrac13$.',
          n: "People say that's just the line of best fit. It isn't. Best fit keeps the vertical gaps small, because it's trying to predict y. This one keeps the perpendicular gaps small. The component doesn't predict anything. It treats both tests alike.", strikeAt: 1 },
        { k: 'q', q: 'People\'s heights are in millimetres, with variance $6400$. Their weights are in kilograms, with variance $144$. With no scaling, the first component', qn: 'You have heights in millimetres, with variance six thousand four hundred, and weights in kilograms, with variance a hundred and forty four. You scale nothing. What does the first component do?',
          o: ['points almost along height', 'points almost along weight', 'treats the two equally', 'is the same in any units'], c: 0, a: 'It points almost along height',
          w: ['It hunts for spread, and the millimetres make the numbers huge', 'In metres the height variance is $0.0064$, and weight would win', 'So divide each column by its standard deviation first'],
          an: "It points almost along height. It only hunts for spread, and millimetres make big numbers. Switch to metres, and weight would win instead. So when the units differ, divide each column by its standard deviation first." },
      ] },

      { t: 'Put it together', sub: 'A spinning book, and an exam question', s: [
        { k: 'tip', oly: true, h: 'Throw a book',
          p: 'How a solid\'s mass is spread is a symmetric $3\\times3$ matrix. So any shape has three perpendicular axes of its own. Spin about the largest or the smallest eigenvalue: steady. About the middle one: near that axis the motion is a saddle, so it tumbles.',
          n: "Put a rubber band round a book, and throw it up spinning. About its longest line, it spins nicely. Flat, like a plate, nicely too. About the third way, it always flips over. Why? How the mass is spread is a symmetric matrix, so there are three perpendicular axes. Near the largest and the smallest eigenvalue, a wobble stays small. Near the middle one, it's a saddle. A cosmonaut saw a wing nut do it in space, again and again." },
        { k: 'xq', ctx: '$A = \\begin{pmatrix}2&1\\\\2&-2\\end{pmatrix}$.', ctxn: 'The matrix A is on the board.',
          fig: [{ t: 'plane', x: 600, y: 265, w: 320, h: 245, u: 38, grid: false, shape: { p: 'circle', stay: true, col: 'dim' } }, { t: 'plane', x: 600, y: 265, w: 320, h: 245, u: 38, grid: false, m0: [2, 1, 2, -2], shape: { p: 'circle', col: 'lime', flip: false } }],
          parts: [
            { q: 'Find $A^{\\mathsf T}A$ and the singular values of $A$.', qn: 'Find A transpose A, and the singular values of A.', m: 3,
              a: ['B1 $A^{\\mathsf T}A = \\begin{pmatrix}8&-2\\\\-2&5\\end{pmatrix}$', 'M1 $\\lambda^2-13\\lambda+36 = 0$: $\\;9$ and $4$', 'A1 $\\sigma_1 = 3$, $\\sigma_2 = 2$'],
              an: 'Columns dotted with columns. Then nine and four, and do take the square roots: three and two. Check: three times two is the size of the determinant.' },
            { q: 'Find unit vectors $\\mathbf v_1$, $\\mathbf v_2$, $\\mathbf u_1$, $\\mathbf u_2$.', qn: 'Find unit vectors v one, v two, u one and u two.', m: 3,
              a: ['M1 $9$: $(2, -1)$ and $4$: $(1, 2)$', 'A1 $\\mathbf v_1 = \\tfrac1{\\sqrt5}(2, -1)$, $\\;\\mathbf v_2 = \\tfrac1{\\sqrt5}(1, 2)$', 'A1 $\\mathbf u_1 = \\tfrac1{\\sqrt5}(1, 2)$, $\\;\\mathbf u_2 = \\tfrac1{\\sqrt5}(2, -1)$'],
              an: "Nine goes with two, minus one, and four with one, two. Now multiply each by A. You get three, six, and four, minus two. Scale them to length one, and those are your u's." },
            { q: 'Find the best copy of $A$ with rank $1$, and its error.', qn: 'Find the best copy of A with rank one, and its error.', m: 3,
              a: ['M1 $\\sigma_1\\mathbf u_1\\mathbf v_1^{\\mathsf T} = \\tfrac35\\begin{pmatrix}1\\\\2\\end{pmatrix}\\begin{pmatrix}2&-1\\end{pmatrix}$', 'A1 $\\begin{pmatrix}1.2&-0.6\\\\2.4&-1.2\\end{pmatrix}$', 'B1 error $= \\sigma_2 = 2$'], w: 'Check: the differences squared, $0.64+2.56+0.16+0.64$, add up to $4$.',
              an: "Keep only the first layer: three, times u one, times v one laid on its side. The error's whatever you threw away, and that's sigma two: two." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Symmetric: real eigenvalues, axes at right angles', 'All positive is a bowl. Mixed signs, a saddle', 'On the unit circle, the largest value is the largest $\\lambda$', '$A = U\\,\\Sigma\\,V^{\\mathsf T}$: turn, stretch, turn', '$\\sigma_i^2$ and $\\mathbf v_i$ come from $A^{\\mathsf T}A$', 'The first few layers are the best copy'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Symmetric means stretching along right angles. The signs tell you bowl or saddle. The largest eigenvalue is the largest value on the circle. Any matrix at all is a turn, a stretch and a turn. You find it from A transpose A, and then square roots. And its first few layers are the best copy there is. So that's how ten smudges made a moon." },
      ] },
    ] });
})();
