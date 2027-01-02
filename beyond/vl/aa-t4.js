// Abstract algebra, topic 4 — Groups at work. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what the group moves gold, its partner blue, answers lime, what is too much or impossible rose.
(function () {
  const TAU = Math.PI * 2, PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const INK = '#0a1914', DISC = '#17392f';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const circ = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const disc = (g, q, x, y, r, s, c, px) => { q.K.dot(g, x, y, r, c ? q.K.col(c) : DISC); if (!c) circ(g, x, y, r, 'rgba(228,238,178,.3)', 1.4); q.say(s, x, y + 1, c ? INK : q.C.ink, px || r); };

  /* ---------- a cube in space: y up, z towards you ---------- */
  const mm = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])), mv = (A, v) => A.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]), ID = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const rot = (a, th) => { const L = Math.hypot(...a), [x, y, z] = a.map(v => v / L), c = Math.cos(th), s = Math.sin(th), C = 1 - c; return [[c + x * x * C, x * y * C - z * s, x * z * C + y * s], [y * x * C + z * s, c + y * y * C, y * z * C - x * s], [z * x * C - y * s, z * y * C + x * s, c + z * z * C]]; };
  const VIEW = mm(rot([1, 0, 0], .44), rot([0, 1, 0], -.62)), FN = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]], FU = [[0, 0, -1], [0, 0, 1], [1, 0, 0], [1, 0, 0], [1, 0, 0], [-1, 0, 0]], FV = [[0, 1, 0], [0, 1, 0], [0, 0, -1], [0, 0, 1], [0, 1, 0], [0, 1, 0]];
  const EFF = [[-.3, -.5], [-.3, .5], [.36, .5], [.36, .28], [-.06, .28], [-.06, .1], [.22, .1], [.22, -.1], [-.06, -.1], [-.06, -.5]];
  const turns = L => L.reduce((M, [a, th, s, d]) => { const k = ease(s / d); return k > 0 ? mm(rot(a, th * k), M) : M; }, ID);
  const pr = (R, cx, cy, s) => v => { const p = mv(R, v); return [cx + s * p[0], cy - s * p[1], p[2]]; };
  function cube(g, K, cx, cy, s, M, cols, o = {}) {
    const R = mm(VIEW, M), P = pr(R, cx, cy, s), F = FN.map((n, i) => [mv(R, n)[2], i]).sort((a, b) => a[0] - b[0]);
    F.forEach(([z, i]) => { const back = z < 0; if (back && !o.ghost) return; const n = FN[i], u = FU[i], v = FV[i], at = (a, b) => P(n.map((w, k) => w + a * u[k] + b * v[k])); g.save(); g.beginPath(); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((c, k) => { const p = at(...c); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); const c = cols && cols[i];
      g.save(); g.globalAlpha *= c ? (o.ghost ? back ? .5 : .78 : 1) : back ? .1 : .32; g.fillStyle = c ? K.col(c) : '#2c5a4c'; g.fill(); if (c) { g.globalAlpha *= .34 * (1 - Math.abs(z)); g.fillStyle = '#04120d'; g.fill(); } g.restore();
      g.globalAlpha *= back ? .35 : 1; g.lineJoin = 'round'; g.strokeStyle = o.edge || (c && !o.ghost ? INK : K.C.axis); g.lineWidth = o.w || 2; g.stroke(); if (o.letter === i) { g.beginPath(); EFF.forEach((e, k) => { const p = at(e[0], e[1]); k ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]); }); g.closePath(); g.fillStyle = INK; g.fill(); } g.restore(); });
    return P;
  }
  const axis = (g, K, cx, cy, s, a, c, len) => { const P = pr(VIEW, cx, cy, s), L = Math.hypot(...a), e = a.map(v => v / L * (len || 2.1)); const p = P(e), q = P(e.map(v => -v)); K.line(g, p[0], p[1], q[0], q[1], c, 2.4, [7, 6]); };
  const G = 'gold', B = 'blue', paint = set => FN.map((_, i) => set.includes(i) ? G : B);
  const TEN = [[[], 1], [[2], 6], [[2, 4], 12], [[2, 3], 3], [[0, 2, 4], 8], [[1, 2, 0], 12], [[0, 1, 3, 4], 12], [[0, 2, 1, 3], 3], [[0, 1, 2, 3, 4], 6], [[0, 1, 2, 3, 4, 5], 1]];
  const HOW = [1, 1, 1, 2, 1, 2, 1, 5, 2, 2, 1, 5, 1, 2, 1, 14];
  // a tetrahedron that turns about its upright axis: the ends of its edges are expressions in t
  const tb = [0, 1, 2].map(i => [`750+128*cos(0.8*t+${(i * TAU / 3).toFixed(4)})`, `400+40*sin(0.8*t+${(i * TAU / 3).toFixed(4)})`]);

  BVL.add('aa-t4', {
    title: 'Groups at work: let it move, and count',
    intro: 'Tell me only that your group has fifteen elements, and I can write down its whole table. The trick is to let the group move something, and count. It also tells you how many turns a cube has, and how many ways there are to paint it.',
    chapters: [
      { t: 'One number says it all', sub: 'The secret of fifteen', s: [
        fx('How many groups are there?',
          "Here's a game. I'm thinking of a group, and I'll tell you just one thing: it has fifteen elements. You can tell me everything else, down to the last entry of its table, because there is only one. With eight elements you couldn't. There are five. And with sixteen, there are fourteen. So how can one number say so much? You let the group move something, and you count. That's all we'll do today.",
          [T(480, 516, 'number of elements', 1, 'dim', 19, 'c'), T(70, 122, 'number of groups', 1, 'dim', 19), T(430, 190, '$15$: only one', 2, 'lime', 29, 'c'), T(430, 240, '$8$: five', 4, 'rose', 26, 'c'), T(430, 286, '$16$: fourteen', 5, 'rose', 26, 'c')],
          (g, q) => { const { K, C, at, on } = q; K.line(g, 62, 470, 905, 470, C.axis, 2.4); HOW.forEach((v, i) => { const n = i + 1, x = 90 + 52 * i, k = n === 15 ? on(2) : n === 8 ? on(4) : n === 16 ? on(5, 1.3) : ease((at(6) - i * .07) / .6), h = 22.5 * v * k, c = n === 15 ? C.lime : n === 8 || n === 16 ? C.rose : C.blue; fade(g, on(1), () => q.say(String(n), x, 490, n === 15 ? C.lime : C.dim, n === 15 ? 25 : 19)); if (k <= 0) return; g.fillStyle = c; g.fillRect(x - 18, 470 - h, 36, h); if (k > .6) q.say(String(v), x, 470 - h - 15, c, 20); }); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Count the symmetries of any solid', 'Count patterns that are really different', 'Read a group from its size', 'Say when two groups can be twisted together'],
          n: "You'll count the symmetries of a solid, paint a cube, and then read a whole group from its size." },
      ] },

      { t: 'Let the group move something', sub: 'Orbit times stabiliser', s: [
        fx('How many turns has a cube?',
          "In how many ways can you turn a cube so that it fills the same space? You could pick one up and count, and lose your place. So look at one face. Where can this gold one go? To any of the six places. Now keep it where it is. What can still turn? Four turns, about the line through its middle. Six places, times four turns. Twenty four. Check with a corner: eight places, and three turns that keep it there. Twenty four again.",
          [T(864, 216, '$6$ places', 4, 'gold', 24, 'c'), T(590, 366, '$4$ turns keep it there', 7, 'gold', 24), T(590, 414, '$6\\times4 = 24$', 9, 'lime', 32), T(590, 474, 'corner: $\\;8\\times3 = 24$', 10.4, 'lime', 25)],
          (g, q) => {
            const { K, C, at, on } = q, Y = [0, 1, 0], X = [1, 0, 0], a = at(3) - .4, st = .86, d = .74, L = [[Y, PI / 2], [Y, PI / 2], [Y, PI / 2], [Y, PI / 2], [X, -PI / 2], [X, PI], [X, -PI / 2]].map(([v, th], i) => [v, th, a - i * st, d]).concat([0, 1, 2, 3].map(i => [[0, 0, 1], PI / 2, at(7) - i * 1, .8]), [0, 1, 2].map(i => [[1, 1, 1], TAU / 3, at(10) - 1.2 - i * 1.5, 1.2])), M = turns(L), W = [255, 312, 92];
            if (at(7) > 0 && at(9) < 0) axis(g, K, ...W, [0, 0, 1], C.lime, 2); if (at(10) > 0) axis(g, K, ...W, [1, 1, 1], C.lime, 2.3); const P = cube(g, K, ...W, M, [null, null, null, null, G, null], { ghost: 1, letter: 4, w: 2.6 }); if (at(10) > 0) { const p = P([1, 1, 1]); K.dot(g, p[0], p[1], 11, C.lime); }
            const net = [[1, 1, 0], [2, 1, 1], [3, 1, 2], [0, 1, 3], [1, 0, 5], [1, 2, 6]]; fade(g, on(3), () => net.forEach(([c, r, k]) => { const x = 545 + 60 * c, y = 122 + 60 * r, hit = k ? a - (k - 1) * st - d * .8 : a; g.fillStyle = hit > 0 ? C.gold : 'rgba(10,25,20,.7)'; g.fillRect(x + 1, y + 1, 58, 58); g.strokeStyle = C.axis; g.lineWidth = 2; g.strokeRect(x, y, 60, 60); }));
          }),
        { k: 'def', term: 'Orbit and stabiliser',
          text: 'A group $G$ **acts** on things when each $g$ moves each $x$ to a place $gx$. The **orbit** $Gx$: every place $x$ can reach. The **stabiliser** $G_x$: every move that leaves $x$ where it is. Then $|G| = |Gx|\\cdot|G_x|$.',
          n: "Two words. The orbit of x is every place it can reach. The stabiliser is every move that leaves it alone. Multiply their sizes, and you get the size of the group. Always." },
        { k: 'eq', h: 'Why it is always a product',
          lines: ['gx = hx', '\\Longleftrightarrow\\;\\; h^{-1}g\\,x = x', '\\Longleftrightarrow\\;\\; h^{-1}g \\in G_x', '|G| = |Gx|\\cdot|G_x|'], box: 3, at: [0, 1, 1.6, 4],
          note: 'Each place in the orbit belongs to one slice of the stabiliser.',
          n: "When do two moves take x to the same place? When undoing one after the other leaves x alone, so it's in the stabiliser. That's just what it means to be in the same slice. So each place has its own slice, and all slices are the same size. That's Lagrange, at work." },
        { k: 'calc', h: 'Shuffle a word', q: 'How many different words can you make from the letters of BANANA?', qn: 'How many different words can you make from the letters of banana?',
          fig: [...'BANANA'.split('').flatMap((c, i) => [{ t: 'rect', x: 590 + 57 * i, y: 200, w: 51, h: 64, col: 'dim', fill: DISC }, T(615 + 57 * i, 233, c, null, 'ink', 32, 'c')]), ...[1, 3, 5].map(i => S({ t: 'rect', x: 590 + 57 * i, y: 200, w: 51, h: 64, col: 'gold' }, 1)), ...[2, 4].map(i => S({ t: 'rect', x: 590 + 57 * i, y: 200, w: 51, h: 64, col: 'blue' }, 1)), S(T(755, 320, '$3!$ for the A, $\\;2!$ for the N', null, 'gold', 23, 'c'), 1), S(T(755, 385, '$720\\div12 = 60$', null, 'lime', 31, 'c'), 2)],
          steps: [
            { s: 'The $6! = 720$ shuffles move the letters', why: 'all the words are one orbit', n: 'Let all seven hundred and twenty shuffles move the letters. Every word can be reached from every other, so the words are one orbit.' },
            { s: 'Stabiliser: $3!\\cdot2! = 12$', why: 'swap equal letters: nothing changes', n: 'Which shuffles leave the word as it is? Those that only move the three A around, and the two N. Six times two is twelve.' },
            { s: 'Orbit: $720\\div12 = 60$', why: '$|Gx| = |G|\\div|G_x|$', n: 'So there are sixty words. The formula you know from school is orbit and stabiliser in disguise.' } ] },
        { k: 'tip', warn: true, h: 'Places, or moves?', wrong: 'The orbit of a face is the $4$ turns that keep it in place.',
          p: 'The orbit is a set of **places**: $6$. The stabiliser is a set of **moves**: $4$. Only the stabiliser is a subgroup.',
          n: "People mix these up all the time. The four turns are not the orbit. They're the stabiliser: a set of moves, and a subgroup. The orbit is a set of places.", strikeAt: 1 },
        { k: 'q', q: 'A group with $15$ elements moves $7$ points around. What can the sizes of the orbits be?', qn: 'A group with fifteen elements moves seven points around. What can the sizes of the orbits be?',
          o: ['$7$', '$3, 4$', '$2, 5$', '$1, 1, 5$'], c: 3, a: '$1, 1, 5$',
          w: ['The size of an orbit divides $15$: only $1, 3, 5, 15$', '$7$ does not divide $15$', 'In $3, 4$ the $4$ fails, in $2, 5$ the $2$'],
          an: "One, one, five. An orbit's size times its stabiliser is fifteen, so it divides fifteen. Seven doesn't, four doesn't, and two doesn't. They all add up to seven, but that isn't enough." },
      ] },

      { t: 'Paint a cube', sub: 'Burnside takes the average', s: [
        fx('Sixty-four paintings',
          "Paint each face of a cube gold or blue. That's two to the six: sixty four paintings. But look at these six, with one gold face each. Turn them, and they're all the same cube. So how many are really different? Sixty four over twenty four isn't even a whole number.",
          [T(480, 468, '$2^6 = 64$', 1, 'gold', 29, 'c'), T(340, 511, 'one cube, seen six times', 3, 'lime', 22, 'c'), T(655, 511, '$64\\div24$ ?', 5, 'rose', 24, 'c')],
          (g, q) => { const { K, t, at } = q, k2 = at(2), al = at(3); for (let n = 0; n < 64; n++) { const c = n % 16, r = n >> 4, k = ease((at(0) + .1 - (c + r * 4) * .07) / .6), set = [0, 1, 2, 3, 4, 5].filter(i => n >> i & 1), one = set.length === 1; if (k <= 0) continue; let M = rot([0, 1, 0], .35 * t); if (one && al > 0) { const f = FN[set[0]], e = ease(al / 1.6), to = [[[0, 0, 1], PI / 2], [[0, 0, 1], -PI / 2], [[1, 0, 0], 0], [[1, 0, 0], PI], [[1, 0, 0], -PI / 2], [[1, 0, 0], PI / 2]][set[0]]; M = mm(M, rot(to[0], to[1] * e)); } fade(g, k * (k2 > 0 && !one ? mix(1, .17, ease(k2 / .7)) : 1), () => cube(g, K, 70 + 54.6 * c, 146 + 84 * r, one && k2 > 0 ? 17 + 3 * ease(k2) : 17, M, paint(set), { w: 1.2 })); } }),
        fx("Burnside's lemma",
          "Burnside's lemma: for each turn, count the paintings it leaves alone, and take the average. No turn leaves all sixty four. A quarter turn carries four faces round, so those four share a colour. That's three free choices, eight paintings, and there are six such turns. Three half turns leave sixteen each. Eight turns about a corner leave four. Six half turns about an edge leave eight. Add it all up: two hundred and forty. Over twenty four, that's ten.",
          [[105, 1, '$1\\times2^6$', '$64$'], [292, 3, '$6\\times2^3$', '$48$'], [480, 4, '$3\\times2^4$', '$48$'], [668, 5, '$8\\times2^2$', '$32$'], [855, 6, '$6\\times2^3$', '$48$']].flatMap(([x, k, a, b]) => [T(x, 346, a, k, 'ink', 24, 'c'), T(x, 390, b, k, 'gold', 28, 'c')]).concat([T(480, 448, '$64+48+48+32+48 = 240$', 7, 'ink', 26, 'c'), T(480, 500, '$240\\div24 = 10$', 8, 'lime', 33, 'c')]),
          (g, q) => {
            const { K, C, at, on } = q, L = [[105, 1, null, 0, [2, 4, 1], 'no turn'], [292, 2, [0, 1, 0], PI / 2, [2, 3], 'quarter turn'], [480, 4, [0, 1, 0], PI, [4, 5, 2], 'half turn'], [668, 5, [1, 1, -1], TAU / 3, [0, 2, 5], 'corner turn'], [855, 6, [1, 1, 0], PI, [0, 2], 'edge turn']];
            L.forEach(([x, k, a, th, set, nm]) => fade(g, on(k, .6), () => { const s = Math.max(0, at(k) - .5), n = Math.floor(s / 1.7), e = ease((s / 1.7 - n) / .65), y = 205; if (a) axis(g, K, x, y, 46, a, C.lime, a[2] ? 2.3 : 1.95); cube(g, K, x, y, 46, a ? rot(a, th * (n + e)) : ID, paint(set)); q.say(nm, x, 306, C.dim, 19); }));
          }),
        fx('All ten of them',
          "And here are all ten. None gold. One. Two gold faces: neighbours, or opposite each other. Three: round one corner, or in a strip. Then swap the colours for four, five and six. Each number says how many of the sixty four it stands for. They add up, and every one of them divides twenty four. Of course: they're orbits.",
          [T(480, 515, '$1+6+12+3+8+12+12+3+6+1 = 64$', 7, 'lime', 24, 'c')],
          (g, q) => { const { K, C, t, at, on } = q, k0 = [1, 2, 3, 3.7, 4, 4.7, 5, 5.3, 5.55, 5.8]; TEN.forEach(([set, n], i) => { const x = 105 + 187 * (i % 5), y = i < 5 ? 178 : 372; fade(g, on(k0[i], .5), () => { cube(g, K, x - 34, y, 37, mm(rot([1, 0, 0], .22 * t), rot([0, 1, 0], .4 * t)), paint(set)); [[2, 1, 0], [0, 1, 1], [1, 0, 2], [1, 2, 3], [1, 1, 4], [3, 1, 5]].forEach(([c, r, f]) => { g.fillStyle = set.includes(f) ? C.gold : C.blue; g.fillRect(x + 27 + 15 * c, y - 22 + 15 * r, 14, 14); }); }); fade(g, on(6, .7), () => q.say(String(n), x - 34, y + 87, C.ink, 25)); }); }),
        { k: 'calc', h: 'A pyramid in three colours', q: 'The $4$ faces of a regular tetrahedron are painted with $3$ colours. How many really different ones are there, up to its $12$ turns?', qn: 'The four faces of a regular tetrahedron are painted with three colours. How many really different ones are there, up to its twelve turns?',
          fig: [S({ t: 'line', x1: 750, y1: 110, x2: 750, y2: 470, col: 'lime', dash: [7, 6], w: 2 }, 1), ...tb.map(([x, y]) => ({ t: 'line', x1: 750, y1: 165, x2: x, y2: y, col: 'gold', w: 3, at: 0 })), ...[0, 1, 2].map(i => ({ t: 'line', x1: tb[i][0], y1: tb[i][1], x2: tb[(i + 1) % 3][0], y2: tb[(i + 1) % 3][1], col: 'gold', w: 3, at: 0 })), { t: 'circle', x: 750, y: 165, r: 7, fill: 'gold', col: 'gold' }, ...tb.map(([x, y]) => ({ t: 'circle', x, y, r: 7, fill: 'gold', col: 'gold', at: 0 }))],
          steps: [
            { s: 'No turn: $3^4 = 81$', why: 'every painting stays', n: 'Doing nothing leaves all of them: three to the four, eighty one.' },
            { s: '$8$ turns about a corner: $3^2 = 9$ each', why: 'one face stays, three go round', n: 'Eight turns have an axis through a corner. One face stays put, and three go round. Two free choices, so nine.' },
            { s: '$3$ half turns: $3^2 = 9$ each', why: 'the faces swap in two pairs', n: 'Three half turns go through the middles of two edges. The faces swap in pairs. Nine again.' },
            { s: '$(81+72+27)\\div12 = 15$', why: '$180\\div12$', n: 'A hundred and eighty over twelve is fifteen.' } ] },
        { k: 'q', q: 'The corners of a square are black or white. How many patterns are there, up to its $4$ turns (no flips)?', qn: 'The corners of a square are black or white. How many patterns are really different, up to its four turns, without flips?',
          o: ['$4$', '$5$', '$6$', '$16$'], c: 2, a: '$6$',
          w: ['$(2^4+2^1+2^2+2^1)\\div4 = 24\\div4 = 6$', '$4$ is $16\\div4$: but all black has no copies', '$5$ counts only how many are black: two black ones can be neighbours or opposite', '$16$ counts every turned copy'],
          an: "Six. No turn leaves sixteen, the quarter turns leave two each, and the half turn four. Twenty four over four. Just dividing sixteen by four forgets that an all black square has no copies. And five only counts the black corners. Two of them can be neighbours, or opposite." },
      ] },

      { t: 'A group looks at itself', sub: 'Classes and the centre', s: [
        fx('The same turn, from another side',
          "A group can even move its own elements. Undo g, do x, then do g again: that's x, seen from another side. Everything you reach like that is the class of x. Take the cube again, and watch its four long diagonals. The turns shuffle them in all twenty four ways. One does nothing. Six swap two of them. Three swap them in pairs. Eight move three of them round. And six move all four. Every class is an orbit, so its size divides twenty four.",
          [T(560, 145, '$x \\;\\to\\; g\\,x\\,g^{-1}$', 1, 'gold', 29), ...[[205, 5, '$1$', 'nothing'], [255, 6, '$6$', 'swap two'], [305, 7, '$3$', 'two swaps'], [355, 8, '$8$', 'three round'], [405, 9, '$6$', 'four round']].flatMap(([y, k, n, w]) => [T(600, y, n, k, 'gold', 29, 'r'), T(630, y, w, k, 'ink', 23)]), T(560, 470, '$1+6+3+8+6 = 24$', 10, 'lime', 24)],
          (g, q) => {
            const { K, C, at } = q, W = [265, 315, 98], KD = [[[1, 1, 0], PI, 6], [[0, 1, 0], PI, 7], [[1, 1, 1], TAU / 3, 8], [[0, 1, 0], PI / 2, 9]], DG = [[[1, 1, 1], C.gold], [[-1, 1, 1], C.blue], [[1, -1, 1], C.rose], [[1, 1, -1], C.green]], M = turns(KD.map(([a, th, k]) => [a, th, at(k) - .25, 1.5]).concat([[[1, 1, 1], TAU / 3, at(4) - .2, 1.3]].slice(0, 0))), R = mm(VIEW, M);
            KD.forEach(([a, , k], i) => { const s = at(k), e = i < 3 ? at(KD[i + 1][2]) : -1; if (s > 0 && e < 0 && at(10) < 0) axis(g, K, ...W, a, C.lime, a[2] ? 2.3 : 2); }); cube(g, K, ...W, M, null, { ghost: 1, w: 2.4 }); const P = pr(R, ...W), k = ease(at(3) / 1.4); DG.map(([v, c]) => [v, c]).forEach(([v, c]) => { if (k <= 0) return; const a = P(v), b = P(v.map(z => -z)), m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; K.line(g, mix(m[0], a[0], k), mix(m[1], a[1], k), mix(m[0], b[0], k), mix(m[1], b[1], k), c, 6); if (k > .9) [a, b].forEach(z => K.dot(g, z[0], z[1], 10, c)); });
          }),
        { k: 'eq', h: 'A group of prime power size has a centre',
          lines: ['|G| = |Z|+\\sum \\frac{|G|}{|G_x|}', '|G| = p^n:\\;\\; \\text{each term in the sum is a multiple of } p', 'p \\text{ divides } |Z|', '|Z| \\ge p'], box: 3, at: [1, 3, 4, 5],
          note: '$Z$, the centre: what commutes with everything. The sum has one term for each bigger class.',
          n: "Some elements are alone in their class: those that commute with everything. They form the centre, Z, and the bigger classes make up the rest. Now let the size be a power of a prime p. Each bigger class divides it and is more than one, so it's a multiple of p. Then what's left, the centre, is one too. And it contains e, so it has at least p elements. You know nothing about the group, and still that's certain." },
        { k: 'q', q: 'A group with $27$ elements moves $25$ points. What is certain?', qn: 'A group with twenty seven elements moves twenty five points. What is certain?',
          o: ['All the points are one orbit', 'No point stays still', 'Exactly two points stay still', 'At least one point stays still'], c: 3, a: 'At least one point stays still',
          w: ['Orbits have $1, 3, 9$ or $27$ points', 'Without a $1$, the total would be a multiple of $3$', 'One orbit: $25$ does not divide $27$', 'It could be $1$ point, or $4$, or $7$: not exactly $2$'],
          an: "At least one point never moves. Orbits have one, three, nine or twenty seven points. Without a one among them, the total would be a multiple of three, and twenty five isn't. It could be one point, or four, or seven. Never two." },
      ] },

      { t: 'Read a group from its size', sub: 'Cauchy and Sylow', s: [
        fx('A ring of p elements',
          "Say a prime p divides the size of a group. Must there be an element of order p? Cauchy says yes. Write p elements in a ring, so that their product is e. All but the last are free, so the number of rings is a multiple of p. Turn a ring by one place: the product is still e. So rings come p at a time, unless all entries are equal. Then the number of those is a multiple of p as well. All e is one. So there are more: some other g, with g to the p equal to e.",
          [T(255, 492, '$a\\,b\\,c\\,d\\,f = e$', 3, 'gold', 28, 'c'), T(700, 502, '$g^p = e$', 9, 'lime', 31, 'c'), T(250, 320, '$|G|^{p-1}$ rings', 4, 'ink', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, L = ['a', 'b', 'c', 'd', 'f'], s = at(5), n = s < 0 ? 0 : Math.floor(s / 1.5), e = s < 0 ? 0 : ease((s / 1.5 - n) / .6), fz = at(8) > 0 ? null : n + e, u = fz == null ? Math.floor((at(5) - at(8)) / 1.5) + 1 : fz, p = ring(5, 250, 318, 126); fade(g, on(3), () => { circ(g, 250, 318, 126, C.axis, 2); L.forEach((c, i) => { const k = ease((at(3) - .3 * i) / .5), last = i === 4; fade(g, k, () => disc(g, q, ...p(i + u), 32, c, last && at(4) > 0 ? 'rose' : 'gold', 31)); }); if (at(4) > 0) q.say('the last one is forced', 250, 127, C.rose, 20); });
            fade(g, on(6.5), () => { circ(g, 700, 318, 126, C.axis, 2); const pp = ring(5, 700, 318, 126), c = at(9) > 0 ? 'g' : at(8) > 0 ? 'e' : 'g'; for (let i = 0; i < 5; i++) disc(g, q, ...pp(i + u), 32, c, 'lime', 31); q.say('turning changes nothing', 700, 127, C.lime, 20); });
          }),
        { k: 'def', term: "Sylow's theorem",
          text: 'Let $|G| = p^k m$, where $p$ does not divide $m$. Then $G$ has a subgroup with $p^k$ elements. Their number $n_p$ **divides** $m$, and leaves the remainder $1$ on dividing by $p$. If $n_p = 1$, that subgroup is **normal**.',
          n: "A schoolteacher in Norway, Ludwig Sylow, went further. Take out the whole power of p. There's a subgroup of exactly that size. And the number of them divides what's left, and is one more than a multiple of p. If there's only one, seen from any side it's still itself. So it's normal." },
        { k: 'calc', h: 'The secret of fifteen', q: 'Show that every group with $15$ elements is the clock $\\mathbb Z_{15}$.', qn: 'Show that every group with fifteen elements is the clock with fifteen hours.',
          fig: [...Array.from({ length: 15 }, (_, i) => [610 + 72 * (i % 5), 190 + 82 * Math.floor(i / 5)]).flatMap(([x, y], i) => [{ t: 'circle', x, y, r: 27, fill: DISC, col: 'dim' }, ...(i ? [S({ t: 'circle', x, y, r: 27, fill: DISC, w: 4, col: i < 5 ? 'rose' : i < 7 ? 'blue' : 'lime' }, i < 7 ? 2 : 3), S(T(x, y, i < 5 ? '$5$' : i < 7 ? '$3$' : '$15$', null, i < 5 ? 'rose' : i < 7 ? 'blue' : 'lime', 23, 'c'), i < 7 ? 2 : 3)] : [T(x, y, '$e$', null, 'ink', 24, 'c')])]), S(T(754, 428, 'the order of each element', null, 'dim', 19, 'c'), 2)],
          steps: [
            { s: '$n_5$ divides $3$, and is $1, 6, 11, \\dots$: $\\;n_5 = 1$', why: 'one more than a multiple of $5$', n: 'How many subgroups of five? A divisor of three, and one more than a multiple of five. Only one.' },
            { s: '$n_3$ divides $5$, and is $1, 4, 7, \\dots$: $\\;n_3 = 1$', why: 'one more than a multiple of $3$', n: 'Subgroups of three? A divisor of five: one or five. And five is two more than a multiple of three. So again, one.' },
            { s: 'They use up $1+4+2 = 7$ elements', why: 'orders $1$, $5$ and $3$', n: 'So four elements have order five, two have order three, and there is e. Seven.' },
            { s: 'The other $8$ have order $15$', why: 'an order divides $15$', n: 'What about the other eight? Their order divides fifteen, and it is not one, three or five. So it is fifteen. One of those makes the whole group: a clock. That is the secret.' } ] },
        fx('Thirty seats',
          "Could a group with thirty elements be simple, with no normal subgroup inside? Then no Sylow subgroup may be alone. So there are six with five elements, and ten with three. The fives share only e, so each brings four new elements. Twenty four. Each of the threes brings two. Twenty more. But there are only thirty seats. So one kind is alone after all, and alone means normal. No group of thirty is simple.",
          [T(85, 380, '$n_5 = 6$: $\\;6\\times4 = 24$', 4, 'rose', 25), T(85, 428, '$n_3 = 10$: $\\;10\\times2 = 20$', 6, 'blue', 25), T(85, 484, '$1+24+20 = 45 > 30$', 7, 'lime', 25)],
          (g, q) => {
            const { K, C, at, on } = q, seat = i => [138 + 76 * (i % 10), 145 + 72 * Math.floor(i / 10)]; for (let i = 0; i < 30; i++) { const [x, y] = seat(i); g.strokeStyle = C.axis; g.lineWidth = 2; g.strokeRect(x - 33, y - 31, 66, 62); } fade(g, on(1), () => disc(g, q, ...seat(0), 24, 'e', 'ink', 25));
            for (let i = 0; i < 24; i++) { const e = ease((at(3) - .2 - Math.floor(i / 4) * .55 - (i % 4) * .07) / .6); if (e <= 0) continue; const [x, y] = seat(i + 1); disc(g, q, x, mix(y - 90, y, e), 24, '5', 'rose', 24); }
            for (let i = 0; i < 20; i++) { const s = at(5) - .2 - Math.floor(i / 2) * .26 - (i % 2) * .08, e = ease(s / .6); if (e <= 0) continue; const fit = i < 5, [x, y] = fit ? seat(25 + i) : [560 + 62 * ((i - 5) % 6), 385 + 57 * Math.floor((i - 5) / 6)]; disc(g, q, x, mix(y - 90, y, e), fit ? 24 : 22, '3', 'blue', 24); } fade(g, on(7), () => { g.save(); g.setLineDash([8, 6]); g.strokeStyle = C.rose; g.lineWidth = 3; g.strokeRect(526, 353, 380, 178); g.restore(); q.say('no seat', 812, 499, C.rose, 23); });
          }),
        { k: 'q', q: 'A group has $56 = 7\\cdot8$ elements, and more than one subgroup with $7$. How many of them are there?', qn: 'A group has fifty six elements, and more than one subgroup with seven elements. How many of those are there?',
          o: ['$2$', '$4$', '$7$', '$8$'], c: 3, a: '$8$',
          w: ['$n_7$ divides $8$ and leaves $1$ on dividing by $7$: $1$ or $8$', '$2$ and $4$ divide $8$, but leave $2$ and $4$', '$7$ does not divide $8$'],
          an: "Eight. The number divides eight, so it's one, two, four or eight. And it's one more than a multiple of seven. Only one and eight survive. Seven is the size of each, not how many there are." },
      ] },

      { t: 'Twist, or no twist?', sub: 'Building groups from clocks', s: [
        { k: 'def', term: 'Every finite abelian group',
          text: 'is a product of clocks whose sizes are powers of primes, in exactly one way. With $8$ elements: $\\mathbb Z_8$, $\\;\\mathbb Z_4\\times\\mathbb Z_2$ and $\\mathbb Z_2\\times\\mathbb Z_2\\times\\mathbb Z_2$.',
          n: "Now build groups. If the order of multiplying never matters, the list is complete: every finite abelian group is a product of clocks with prime power sizes, in just one way. So for eight, write the exponent three as a sum. Three. Two plus one. One plus one plus one. Three groups." },
        { k: 'q', q: 'How many abelian groups have $72 = 2^3\\cdot3^2$ elements?', qn: 'How many abelian groups have seventy two elements? Seventy two is two cubed times three squared.',
          o: ['$2$', '$5$', '$6$', '$12$'], c: 2, a: '$3\\times2 = 6$',
          w: ['$3$ has three sums, $2$ has two: $3\\times2$', '$5$ adds, but you choose one of each', '$2$ counts the primes', '$12$ counts the divisors of $72$'],
          an: "Six. Three choices for the twos, and two for the threes: nine, or three and three. Each goes with each, so multiply. Five comes from adding. Twelve is the number of divisors, and that's a different question." },
        fx('Why twenty-one has a second group',
          "Fifteen gives one group, but twenty one gives two. Why? Take the clock with seven hours, and add a new element b of order three. b may shuffle the hours, if sums stay sums. So it multiplies them by some k. And after three times, all must be home. Two does it. One, two, four, home. Three, six, five, home. So there's a twisted group, where b a isn't a b. Now try that with five hours. One, two, four, three: not home. No number but one is home after three. So at fifteen, nothing twists.",
          [T(250, 488, '$2^3 = 8 \\equiv 1 \\pmod 7$', 6, 'lime', 26, 'c'), T(710, 488, '$2^3 = 8 \\equiv 3 \\pmod 5$', 11, 'rose', 26, 'c'), T(250, 282, '$\\times\\,2$', 6, 'gold', 29, 'c'), T(710, 282, '$\\times\\,2$', 11, 'gold', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, arc = (p, a, b, s, c, r) => { const e = ease(s / .7); if (e <= 0) return; const A = p(a), Z = p(b), L = Math.hypot(Z[0] - A[0], Z[1] - A[1]), u = (r + 3) / L; K.arrow(g, mix(A[0], Z[0], u), mix(A[1], Z[1], u), mix(A[0], Z[0], 1 - u), mix(A[1], Z[1], 1 - u), c, 4, e, 14); };
            fade(g, on(2), () => { const p = ring(7, 250, 282, 140); circ(g, 250, 282, 140, C.axis, 1.8); [[1, 2, 7, C.gold], [2, 4, 7.35, C.gold], [4, 1, 7.7, C.gold], [3, 6, 8, C.blue], [6, 5, 8.35, C.blue], [5, 3, 8.7, C.blue]].forEach(([a, b, k, c]) => arc(p, a, b, at(k), c, 26)); for (let i = 0; i < 7; i++) { const t1 = [1, 2, 4].includes(i), k = t1 ? at(7) : at(8); disc(g, q, ...p(i), 26, String(i), i && k > .3 ? t1 ? 'gold' : 'blue' : null, 25); } });
            fade(g, on(10), () => { const p = ring(5, 710, 282, 140); circ(g, 710, 282, 140, C.axis, 1.8); [[1, 2, 11], [2, 4, 11.25], [4, 3, 11.5]].forEach(([a, b, k]) => arc(p, a, b, at(k), C.rose, 26)); for (let i = 0; i < 5; i++) disc(g, q, ...p(i), 26, String(i), i && at(11) > .3 ? 'rose' : null, 25); });
          }),
      ] },

      { t: 'Put it to the test', sub: 'A famous theorem, and an octahedron', s: [
        { k: 'tip', oly: true, h: 'Fermat, with necklaces: $p$ divides $a^p-a$',
          p: 'String $p$ beads on a ring, each in one of $a$ colours: $a^p$ ways. The $p$ turns act. An orbit has $1$ or $p$ members, since its size divides $p$. Alone are the $a$ rings in one colour. The other $a^p-a$ come in heaps of $p$.',
          n: "Here's a theorem of Fermat, without any calculation. For a prime p, p always divides a to the p, minus a. Make rings of p beads, with a colours to choose from: a to the p of them. Turn them. Orbits have one member or p, because p is prime. Alone are only the rings of a single colour, and there are a of those. All the others come in heaps of p. Done." },
        { k: 'xq', ctx: 'A regular octahedron has $8$ triangular faces. Each face is painted black or white.', ctxn: 'A regular octahedron has eight triangular faces. Each face is painted black or white.',
          fig: [...(() => { const P = { t: [770, 345], b: [770, 505], l: [694, 427], r: [846, 423], f: [742, 445], k: [799, 407] }, ln = (a, b, d) => ({ t: 'line', x1: P[a][0], y1: P[a][1], x2: P[b][0], y2: P[b][1], col: d ? 'dim' : 'gold', w: d ? 1.6 : 3, dash: d ? [5, 5] : undefined }); return [['t', 'l'], ['t', 'r'], ['t', 'f'], ['b', 'l'], ['b', 'r'], ['b', 'f'], ['l', 'f'], ['f', 'r'], ['t', 'k', 1], ['b', 'k', 1], ['l', 'k', 1], ['k', 'r', 1]].map(a => ln(...a)); })()],
          parts: [
            { q: 'Show that it has $24$ turns.', qn: 'Show that it has twenty four turns.', m: 2,
              a: ['M1 A face can go to $8$ places', 'A1 $3$ turns keep it there: $8\\times3 = 24$'], w: 'Name both numbers: the orbit and the stabiliser.',
              an: 'A face has eight places to go, and three turns keep it there. Eight times three.' },
            { q: 'The turns are of five kinds. Their numbers are $1, 6, 3, 8, 6$, and they move the faces in $8, 2, 4, 4, 4$ cycles. How many paintings are really different?', qn: 'There are one, six, three, eight and six turns of the five kinds, and they move the faces in eight, two, four, four and four cycles. How many paintings are really different?', m: 4,
              a: ['M1 A turn with $c$ cycles leaves $2^c$ paintings alone', 'M1 $256+6\\cdot4+3\\cdot16+8\\cdot16+6\\cdot16$', 'A1 $= 552$', 'A1 $552\\div24 = 23$'],
              an: 'Every cycle must have one colour, so a turn with c cycles leaves two to the c. That gives two hundred and fifty six, twenty four, forty eight, a hundred and twenty eight, and ninety six. Together, five hundred and fifty two. Over twenty four, that is twenty three.' },
            { q: 'How many subgroups have $3$ elements?', qn: 'How many subgroups with three elements does this group have?', m: 2,
              a: ['M1 $24 = 3\\cdot8$: $\\;n_3$ is $1$ or $4$', 'A1 Eight turns of order $3$, two in each: $4$'],
              an: 'Sylow leaves one or four. The eight turns about a face have order three, and each subgroup holds two of them. So, four.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$|G| = |\\text{orbit}|\\cdot|\\text{stabiliser}|$', 'Different patterns: the average number left alone', 'A class is an orbit: its size divides $|G|$', '$|G| = p^n$: the centre is never just $e$', '$n_p$ divides $m$, and is $1$ more than a multiple of $p$', 'Abelian groups are products of clocks'],
          at: [0, 1, 2, 3, 4, 5],
          n: "Orbit times stabiliser is the size of the group. Different patterns: take the average number left alone. A class is an orbit, so it divides. In a prime power group, the centre is never just e. Sylow's numbers tell you what fits. And abelian groups are products of clocks. So if anyone ever boasts of a group with fifteen elements, tell them you know it already. It's a clock." },
      ] },
    ] });
})();
