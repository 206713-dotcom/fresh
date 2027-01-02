// Complex numbers and symmetry, topic 4 — What symmetry can do. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the two bead colours gold and blue, what stands still lime, what goes wrong rose; the solutions keep one colour each.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const BG = '#0e221b';

  /* ---------- four beads in two colours: all sixteen patterns, sorted into families ---------- */
  const FAM = [[[0, 0, 0, 0]], [[1, 0, 0, 0], [0, 1, 0, 0], [0, 0, 1, 0], [0, 0, 0, 1]], [[1, 1, 0, 0], [0, 1, 1, 0], [0, 0, 1, 1], [1, 0, 0, 1]], [[1, 0, 1, 0], [0, 1, 0, 1]], [[1, 1, 1, 0], [0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 0, 1]], [[1, 1, 1, 1]]];
  const ALL = FAM.flatMap((f, i) => f.map((b, j) => ({ b, i, j }))), MIX = [5, 12, 0, 9, 3, 14, 7, 10, 1, 15, 6, 2, 11, 4, 13, 8];
  const beads = (g, K, b, x, y, r, a) => { g.strokeStyle = 'rgba(228,238,178,.45)'; g.lineWidth = Math.max(1.5, r * .08); g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); b.forEach((c, i) => { const w = (a || 0) + TAU * i / b.length - TAU / 4; K.dot(g, x + r * Math.cos(w), y + r * Math.sin(w), r * .36, c ? K.C.gold : K.C.blue); }); };

  /* ---------- a cube that turns: M a 3 × 3 matrix, faces coloured ---------- */
  const mul = (A, B) => A.map(r => [0, 1, 2].map(j => r[0] * B[0][j] + r[1] * B[1][j] + r[2] * B[2][j])), I3 = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const rot = ([x, y, z], a) => { const l = Math.hypot(x, y, z); x /= l; y /= l; z /= l; const c = Math.cos(a), s = Math.sin(a), d = 1 - c; return [[c + x * x * d, x * y * d - z * s, x * z * d + y * s], [y * x * d + z * s, c + y * y * d, y * z * d - x * s], [z * x * d - y * s, z * y * d + x * s, c + z * z * d]]; };
  const FACE = [[[0, 0, 1], 'gold'], [[0, 0, -1], 'green'], [[1, 0, 0], 'blue'], [[-1, 0, 0], 'violet'], [[0, 1, 0], 'rose'], [[0, -1, 0], 'lime']], VIEW = mul(rot([1, 0, 0], -1.05), rot([0, 0, 1], .62));
  function cube(g, K, X, Y, s, M) {
    const V = mul(VIEW, M), P = v => { const q = V.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]); return [X + s * q[0], Y - s * q[1], q[2]]; };
    FACE.forEach(([n, c], i) => { if (P(n)[2] <= .001) return; const a = n[0] ? [0, 1, 0] : [1, 0, 0], b = [n[1] * a[2] - n[2] * a[1], n[2] * a[0] - n[0] * a[2], n[0] * a[1] - n[1] * a[0]], C = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([u, v]) => P([0, 1, 2].map(k => n[k] + u * a[k] + v * b[k]))); g.save(); g.beginPath(); C.forEach((p, j) => j ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1])); g.closePath(); g.fillStyle = K.col(c); g.globalAlpha *= .55 + .4 * P(n)[2]; g.fill(); g.globalAlpha = 1; g.strokeStyle = BG; g.lineWidth = 4; g.lineJoin = 'round'; g.stroke(); g.restore(); const m = P(n); K.label(g, String(i + 1), m[0], m[1], '#0a1914', 34, 'center', '700'); });
  }

  /* ---------- one glyph, moved by [a b; c d] and a shift ---------- */
  const EFF = [[0, 0], [0, 1.5], [.95, 1.5], [.95, 1.15], [.4, 1.15], [.4, .9], [.8, .9], [.8, .55], [.4, .55], [.4, 0]];
  const glyph = (g, K, X, Y, u, m, c, f) => { const P = EFF.map(([x, y]) => [X + u * (m[0] * x + m[1] * y + (m[4] || 0)), Y - u * (m[2] * x + m[3] * y + (m[5] || 0))]); g.save(); g.beginPath(); P.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); g.fillStyle = K.col(c); g.save(); g.globalAlpha *= f == null ? .45 : f; g.fill(); g.restore(); g.strokeStyle = K.col(c); g.lineWidth = 2.6; g.lineJoin = 'round'; g.stroke(); g.restore(); };
  const turnM = a => [Math.cos(a), -Math.sin(a), Math.sin(a), Math.cos(a)], mirM = (w, k) => { const c = Math.cos(w), s = Math.sin(w), m = 1 - 2 * k; return [c * c + m * s * s, c * s * (1 - m), c * s * (1 - m), s * s + m * c * c]; }, mm = (A, B) => [A[0] * B[0] + A[1] * B[2], A[0] * B[1] + A[1] * B[3], A[2] * B[0] + A[3] * B[2], A[2] * B[1] + A[3] * B[3]];

  /* ---------- a brick wall, each row moved on by half a brick ---------- */
  const BW = 116, BH = 50, BX = 755, BY = 295, wall = []; for (let r = -3; r <= 4; r++) wall.push({ t: 'line', x1: 581, y1: BY + (r - .5) * BH, x2: 929, y2: BY + (r - .5) * BH, col: 'dim', w: 2.2 }); for (let r = -3; r <= 3; r++) for (let c = -2; c <= 2; c++) { const x = BX + (c + .5 + (Math.abs(r) % 2) / 2) * BW; if (x > 580 && x < 930) wall.push({ t: 'line', x1: x, y1: BY + (r - .5) * BH, x2: x, y2: BY + (r + .5) * BH, col: 'dim', w: 2.2 }); }
  const hexa = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)], p6 = hexa(6, 755, 285, 105), p5 = hexa(5, 755, 290, 120);

  BVL.add('cx-t4', {
    title: 'What symmetry can do',
    intro: 'Count bracelets without listing them, find out why no wallpaper has fivefold turns, and watch five dots prove that degree five has no formula. All three come from one question: what stays still?',
    chapters: [
      { t: 'A dance with five dots', sub: 'One question for the whole lesson', s: [
        { k: 'draw', h: 'Everything is back, and nothing is',
          n: "On the right are five dots: the five solutions of z to the fifth, minus z, equals c. On the left is the number c. I'll take c for a walk, and bring it home. Watch the dots. They have to follow. Round one rose point, round another, then both again, backwards. Now c is home. And the dots? Home too, but three of them are standing in each other's places. That little dance is why people searched for a formula for nearly three hundred years, and never found one.",
          items: [{ t: 'braid', fam: 'quint', loops: [1, 2, -1, -2], cx: 480, cy: 295, w: 800, hh: 350, go: 3, dur: 15, lb: 'the solutions', at: 0 }] },
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Count patterns that are really different', 'Say why no wallpaper has fivefold turns', 'Name the symmetry of a brick wall', 'Explain why degree five has no formula'],
          n: "Three famous results today, and one question runs through them all: what stays still?" },
      ] },

      { t: 'Counting what is different', sub: "Burnside's lemma", s: [
        fx('Sixteen patterns, how many bracelets?',
          "Four beads, two colours. Nail the ring to a table, and there are sixteen patterns. Now pick it up. Some of them turn into each other. Four turns, so divide by four, and it's four bracelets? Let them gather into families, and see. That's six, not four! Look who's spoiling it. All blue is a family of one, because turning does nothing to it. And these two only have each other. The patterns with symmetry break the division.",
          [T(480, 515, '$16\\div4 = 4\\,?$', 4, 'rose', 27, 'c')],
          (g, q) => {
            const { K, C, at } = q, k = at(5), F = [0, 1, 2, 3, 4, 5];
            ALL.forEach((p, n) => { const m = MIX[n], a = cl(at(.3 + m * .09) / .5), x0 = 95 + 110 * (m % 8), y0 = 215 + 150 * (m >> 3), e = ease((k - n * .1) / 1.5), x = mix(x0, 105 + 150 * p.i, e), y = mix(y0, 145 + 84 * p.j, e), dull = at(7) > 0 && FAM[p.i].length === 4 ? 1 - .65 * q.on(7) : 1; g.save(); g.globalAlpha *= a * dull; beads(g, K, p.b, x, y, mix(38, 27, e), at(3) > 0 && at(5) < 0 ? TAU / 4 * ease((at(3) % 1.5) / 1.1) : 0); g.restore(); });
            if (k > 2.6) F.forEach(i => q.say('× ' + FAM[i].length, 105 + 150 * i, 455, FAM[i].length === 4 ? C.dim : C.rose, 22)); if (at(6) > 0) q.say('6 families', 800, 515, C.lime, 30);
          }),
        fx('Places times stabilisers',
          "Here's why. Take a cube. Any of its six faces can go on top. Hold it there, and it can still turn four ways. Six times four: a cube has twenty four turns. Now hold a corner instead. Eight places it can go, and three turns that leave it alone. Twenty four again. It always works: places it can go, times moves that leave it alone, is the whole group. More symmetry, smaller family.",
          [T(560, 170, 'face: $6\\times4 = 24$', 4, 'gold', 29), T(560, 240, 'corner: $8\\times3 = 24$', 7, 'blue', 29), T(560, 345, '$|\\mathrm{orbit}|\\cdot|G_x| = |G|$', 8, 'lime', 31), T(560, 410, 'orbit: where $x$ can go', 8.3, 'dim', 20), T(560, 444, '$G_x$: what leaves $x$ alone', 8.6, 'dim', 20)],
          (g, q) => {
            const { K, at } = q; let M = I3; const go = (ax, a, k) => { if (k > 0) M = mul(rot(ax, a * ease(k)), M); }, z = at(2);[[1, 0, 0], [0, 1, 0], [1, 0, 0], [0, 1, 0]].forEach((a, i) => go(a, TAU / 4, (z - i * .8) / .7)); const v = at(3); [0, 1, 2, 3].forEach(i => go([0, 0, 1], TAU / 4, (v - i * .8) / .7)); const w = at(6); [0, 1, 2].forEach(i => go([1, -1, 1], TAU / 3, (w - i * 1.2) / 1)); cube(g, K, 270, 325, 108, M);
            if (at(5) > 0) { const c = VIEW.map(r => r[0] - r[1] + r[2]), X = 270 + 108 * c[0], Y = 325 - 108 * c[1]; g.save(); g.globalAlpha *= q.on(5); K.dot(g, X, Y, 12, K.C.ink); g.restore(); }
          }),
        { k: 'q', q: 'The $24$ turns of a cube can take any edge to any other edge. How many of them leave one given edge in its place?', qn: 'The turns of a cube can take any edge to any other. How many of them leave one edge in its place?',
          o: ['$1$', '$2$', '$3$', '$4$'], c: 1, a: '$24\\div12 = 2$',
          w: ['$12$ edges, and $12\\cdot2 = 24$', 'The two: do nothing, and a half turn about the middle of the edge', '$3$ belongs to a corner, $4$ to a face'],
          an: "Two. Twelve edges, so twenty four over twelve. One is doing nothing. The other swaps the two ends of the edge, and that's easy to miss." },
        fx('Count the ones that stand still',
          "Now a neat trick. Patterns along the top, and the four turns down the side. Put a mark wherever a turn leaves a pattern alone. No turn at all: all sixteen. A quarter turn: only the two plain ones. Half a turn: four. Three quarters: two. Now read it downwards, family by family. Four times one. Two times two. One times four. Every family collects exactly four marks! So add up all the marks, twenty four, divide by four, and you've counted the families: six.",
          [T(40, 226, 'none', 3, 'ink', 19), T(40, 286, '$\\frac14$ turn', 4, 'ink', 19), T(40, 346, '$\\frac12$ turn', 5, 'ink', 19), T(40, 406, '$\\frac34$ turn', 6, 'ink', 19), T(890, 226, '$16$', 3, 'lime', 26, 'c'), T(890, 286, '$2$', 4, 'lime', 26, 'c'), T(890, 346, '$4$', 5, 'lime', 26, 'c'), T(890, 406, '$2$', 6, 'lime', 26, 'c'), T(890, 466, '$24$', 12, 'gold', 28, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, x = (i, n) => 148 + 41 * n + 11 * i; let n = 0; const mid = [];
            FAM.forEach((f, i) => { const a = x(i, n); f.forEach(b => { const X = x(i, n), N = n++; g.save(); g.globalAlpha *= on(1 + N * .04); beads(g, K, b, X, 155, 11.5); [0, 1, 2, 3].forEach(r => { const still = b.every((c, j) => c === b[(j + r) % 4]), Y = 226 + 60 * r, v = at(3 + r) - (r ? 0 : N * .05); g.strokeStyle = 'rgba(228,238,178,.22)'; g.lineWidth = 1.4; g.strokeRect(X - 15, Y - 15, 30, 30); if (still && v > 0) K.dot(g, X, Y, 11 * ease(v / .4), C.lime); }); g.restore(); }); mid.push([a, x(i, n - 1)]); });
            const when = [10, 8, 8.4, 9, 8.7, 10.3]; mid.forEach(([a, b], i) => { const k = on(when[i]); if (k <= 0) return; g.save(); g.globalAlpha *= k; K.line(g, a - 14, 438, b + 14, 438, C.gold, 3); q.say('4', (a + b) / 2, 464, C.gold, 26); g.restore(); });
          }),
        { k: 'eq', h: "Burnside's lemma",
          lines: ['\\text{number of families} = \\frac1{|G|}\\sum_{g\\in G}|\\mathrm{Fix}(g)|', '|\\mathrm{Fix}(g)| = c^{\\,\\text{cycles of }g}', '\\frac1n\\sum_{k=0}^{n-1}c^{\\gcd(n,k)}'], box: 0, at: [0, 3, 4],
          note: 'The last line: rings of $n$ beads in $c$ colours, turned but not flipped.',
          n: "So the number of families is the average number of patterns a move leaves alone. And how many is that? A move carries beads round in cycles, and each cycle needs a single colour. So it's c to the number of cycles. Turn a ring by k places, and that's the g c d of n and k." },
        { k: 'calc', h: 'Bracelets you can flip', q: 'How many bracelets have six beads in three colours, if you may turn them and flip them over?',
          qn: 'How many different bracelets have six beads in three colours, if you may turn them and also flip them over?',
          fig: [...[0, 1, 2].map(i => { const a = p6(i), b = p6(i + 3), u = v => [755 + (v[0] - 755) * 1.35, 285 + (v[1] - 285) * 1.35]; return S({ t: 'line', x1: u(a)[0], y1: u(a)[1], x2: u(b)[0], y2: u(b)[1], col: 'lime', dash: [8, 7], w: 2.2 }, 1); }), ...[.5, 1.5, 2.5].map(i => { const a = p6(i), b = p6(i + 3), u = v => [755 + (v[0] - 755) * 1.35, 285 + (v[1] - 285) * 1.35]; return S({ t: 'line', x1: u(a)[0], y1: u(a)[1], x2: u(b)[0], y2: u(b)[1], col: 'violet', dash: [3, 7], w: 2.2 }, 2); }), { t: 'circle', x: 755, y: 285, r: 105, col: 'dim' }, ...['gold', 'blue', 'rose', 'gold', 'rose', 'blue'].map((c, i) => ({ t: 'circle', x: p6(i)[0], y: p6(i)[1], r: 21, fill: c, col: c })), S(T(755, 463, 'through beads: $2+2$ cycles', null, 'lime', 19, 'c'), 1), S(T(755, 496, 'between beads: $3$ cycles', null, 'violet', 19, 'c'), 2)],
          steps: [
            { s: 'Turns: $3^6+3+3^2+3^3+3^2+3 = 780$', why: '$\\gcd(6, k)$: $6, 1, 2, 3, 2, 1$', n: 'Six turns first. The g c ds are six, one, two, three, two, one. So threes to those powers, and they add up to seven hundred and eighty.' },
            { s: '$3$ axes through beads: $3\\cdot3^4 = 243$', why: '$2$ beads stay, $2$ pairs swap', n: 'Now the flips, and there are two kinds. Three axes go through opposite beads. Two beads stay put, and the others swap in two pairs. Four cycles, so eighty one each.' },
            { s: '$3$ axes between beads: $3\\cdot3^3 = 81$', why: '$3$ pairs', n: 'Three axes run between the beads. Nobody stays, and you get three pairs. Twenty seven each.' },
            { s: '$\\dfrac{780+243+81}{12} = \\dfrac{1104}{12} = 92$', why: 'all $12$ moves of the hexagon', n: 'Add them, and divide by twelve moves, not by six. Ninety two bracelets, and you never drew one.' } ] },
        { k: 'q', q: 'Five beads, two colours, turning only. How many rings are different?', qn: 'Five beads, two colours, and turning only. How many rings are different?',
          o: ['$6$', '$7$', '$8$', '$10$'], c: 2, a: '$\\dfrac{32+4\\cdot2}5 = 8$',
          w: ['No turn: $2^5 = 32$. The other four turns: one cycle each, so $2$', '$6$ and $7$ come from rounding $32\\div5 = 6.4$', '$10$ is only $5\\cdot2$'],
          an: "Eight. No turn leaves all thirty two alone. Each of the other four turns runs through all five beads in one cycle, so only the two plain rings survive. Forty over five. If you got six or seven, you rounded six point four. Don't round. Ask who's standing still." },
      ] },

      { t: 'Seventeen wallpapers', sub: 'And never a five', s: [
        { k: 'draw', h: 'One leaf, different rules',
          n: "Now cover a whole wall. Take one leaf, and repeat it in two directions. Just shifts: that's the plainest wallpaper there is. Now add half turns. Or quarter turns. Or sixths of a turn, with mirrors. You'd think this goes on for ever. It doesn't. There are exactly seventeen kinds.",
          items: [{ t: 'wall', cx: 335, cy: 300, w: 570, hh: 370, s: 120, lab: 0, seq: [{ g: 'p1' }, { g: 'p2', at: 3 }, { g: 'p4', at: 4 }, { g: 'p6m', at: 5 }], cell: 1, at: 1 }, T(660, 170, 'p1: shifts', 2, 'ink', 24), T(660, 225, 'p2: half turns', 3, 'ink', 24), T(660, 280, 'p4: quarter turns', 4, 'ink', 24), T(660, 335, 'p6m: sixths', 5, 'ink', 24), T(660, 430, '$17$ kinds', 8, 'lime', 36)] },
        fx('Everything that keeps distances',
          "What can you do to a wall without stretching it? Four things. Shift it. Turn it. Reflect it. Or glide: reflect, and take a step along the mirror. You do that one on the beach. Left foot, right foot, each print is the last one flipped, and moved on.",
          [T(140, 284, 'shift', 2, 'gold', 22, 'c'), T(375, 284, 'turn', 3, 'gold', 22, 'c'), T(610, 284, 'mirror', 4, 'blue', 22, 'c'), T(840, 284, 'glide', 5, 'blue', 22, 'c')],
          (g, q) => {
            const { K, C, at } = q, u = 50, lp = k => { const v = at(k) % 3.4; return ease((v - .5) / 1.5); }; if (at(2) > 0) { glyph(g, K, 85, 230, u, [1, 0, 0, 1], 'dim', .12); glyph(g, K, 85, 230, u, [1, 0, 0, 1, 1.5 * lp(2), 0], 'gold'); }
            if (at(3) > 0) { glyph(g, K, 375, 190, u * .9, [1, 0, 0, 1], 'dim', .12); glyph(g, K, 375, 190, u * .9, turnM(TAU / 3 * lp(3)), 'gold'); K.dot(g, 375, 190, 6, C.ink); }
            if (at(4) > 0) { K.line(g, 610, 120, 610, 240, C.lime, 2.4, [8, 7]); glyph(g, K, 618, 225, u, [1, 0, 0, 1], 'dim', .12); const k = lp(4); glyph(g, K, mix(618, 602, k), 225, u, [1 - 2 * k, 0, 0, 1], k > .5 ? 'blue' : 'gold'); }
            if (at(5) > 0) { K.line(g, 745, 190, 935, 190, C.lime, 2.4, [8, 7]); glyph(g, K, 755, 184, u * .75, [1, 0, 0, 1], 'dim', .12); const k = lp(5); glyph(g, K, 755, mix(184, 196, k), u * .75, [1, 0, 0, 1 - 2 * k, 2 * k, 0], k > .5 ? 'blue' : 'gold'); }
            const foot = (x, y, s) => { g.save(); g.fillStyle = s > 0 ? C.gold : C.blue; g.translate(x, y); g.scale(1, s); g.beginPath(); g.ellipse(0, 0, 30, 13, -.06, 0, TAU); g.fill(); g.beginPath(); g.ellipse(-37, 2, 11, 10, 0, 0, TAU); g.fill();[[34, -11, 7], [40, -3, 5.5], [41, 4, 5], [39, 10, 4.5]].forEach(([a, b, r]) => { g.beginPath(); g.arc(a, b, r, 0, TAU); g.fill(); }); g.restore(); };
            if (at(6) > 0) { K.line(g, 60, 400, 900, 400, C.lime, 2.2, [8, 7]); for (let i = 0; i < 7; i++) { const a = cl((at(6.3) - i * .62) / .25); if (a <= 0) continue; g.save(); g.globalAlpha *= a; foot(120 + 118 * i, i % 2 ? 437 : 363, i % 2 ? -1 : 1); g.restore(); } }
          }),
        fx('Two mirrors make a turn',
          "Mirrors can build the turns for you. Here are two that cross at sixty degrees. Reflect in the first. Reflect in the second. It has simply turned, by twice the angle: a hundred and twenty degrees. That's how a kaleidoscope works. And if the mirrors are parallel, you get a shift, by twice the gap.",
          [T(600, 190, 'mirrors at $\\theta$', 1, 'lime', 23), T(600, 245, 'a turn by $2\\theta$', 4, 'gold', 30), T(600, 340, 'parallel, $d$ apart', 6, 'lime', 23), T(600, 395, 'a shift by $2d$', 6.5, 'gold', 30)],
          (g, q) => {
            const { K, C, at, on } = q, X = 285, Y = 322, u = 60, w1 = 0, w2 = TAU / 6, base = [1, 0, 0, 1, 1.6, .35], ap = (M, B) => [...mm(M, B), M[0] * B[4] + M[1] * B[5], M[2] * B[4] + M[3] * B[5]], ray = (w, a) => { g.save(); g.globalAlpha *= a; K.line(g, X - 195 * Math.cos(w), Y + 195 * Math.sin(w), X + 195 * Math.cos(w), Y - 195 * Math.sin(w), C.lime, 2.6, [9, 7]); g.restore(); }; ray(w1, on(1)); ray(w2, on(1.3));
            if (on(1) > .5) { g.strokeStyle = C.lime; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, 44, -w2, 0); g.stroke(); q.say('60°', X + 70, Y - 26, C.lime, 20); }
            const a = ease(at(2) / 1.5), b = ease(at(3) / 1.5), M1 = mirM(w1, a), M2 = mirM(w2, b); glyph(g, K, X, Y, u, base, 'gold', at(2) > 0 ? .2 : .5); if (at(2) > 0) { const m = ap(M1, base); glyph(g, K, X, Y, u, m, 'blue', at(3) > 0 ? .15 : .5); if (at(3) > 0) glyph(g, K, X, Y, u, ap(M2, m), b > .5 ? 'gold' : 'blue', .6); }
            if (at(4) > 0) { const r = 205, k = on(4, 1.6), s = Math.atan2(1.1, 2.07); g.strokeStyle = C.gold; g.lineWidth = 3.4; g.beginPath(); g.arc(X, Y, r, -s - TAU / 3 * k, -s); g.stroke(); q.say('120°', X + 18, Y - r + 24, C.gold, 23); }
          }),
        fx('The gap at five',
          "So which turns can a wallpaper have? Try a fifth of a turn. Take two centres, A and B, as close together as centres ever get. Turn B about A. Turn A about B. Both of the new points have to be centres as well. But look how close they are! That's nought point three eight of the distance you started with. You said A and B were the closest. So five is impossible. Try quarters: the gap is the same, no problem. Sixths: the two points meet, no problem either.",
          [T(600, 160, 'turn by $\\alpha$', 1, 'dim', 22), T(600, 380, 'gap $= d\\,|1-2\\cos\\alpha|$', 7, 'lime', 27), T(600, 440, 'only $0$, or at least $d$', 9, 'ink', 23)],
          (g, q) => {
            const { K, C, at, on } = q, d = 280, A = [125, 458], B = [405, 458], deg = at(10) < 0 ? 72 : at(11) < 0 ? mix(72, 90, ease(at(10) / 1.2)) : mix(90, 60, ease(at(11) / 1.2)), a = deg * TAU / 360, k1 = on(3, 1.4), k2 = on(4, 1.4), P = w => [A[0] + d * Math.cos(w), A[1] - d * Math.sin(w)], Q = w => [B[0] - d * Math.cos(w), B[1] - d * Math.sin(w)], gap = Math.abs(1 - 2 * Math.cos(a)), bad = gap > .004 && gap < .99;
            if (at(2) > 0) { g.save(); g.globalAlpha *= on(2); K.line(g, ...A, ...B, C.ink, 3.4); q.say('d', 265, 484, C.ink, 23); g.restore(); }
            [[k1, A, P, C.gold, 0], [k2, B, Q, C.blue, 1]].forEach(([k, O, f, c, m]) => { if (k <= 0) return; const p = f(a * k); g.strokeStyle = c; g.lineWidth = 2.2; g.setLineDash([6, 7]); g.beginPath(); if (m) g.arc(...O, d, Math.PI, Math.PI + a * k); else g.arc(...O, d, -a * k, 0); g.stroke(); g.setLineDash([]); K.line(g, ...O, ...p, c, 3); K.dot(g, ...p, 11, c); });
            if (at(6) > 0) { const p = P(a), r = Q(a); K.line(g, ...p, ...r, bad ? C.rose : C.lime, 6); }
            if (at(2) > 0) [[A, 'A', -26], [B, 'B', 26]].forEach(([p, s, o]) => { K.dot(g, ...p, 11, C.lime); q.say(s, p[0] + o, p[1] + 10, C.lime, 24); });
            if (at(1) > 0) q.say(Math.round(deg) + '°', 600, 205, C.ink, 36, 'left'); if (at(7) > 0) { q.say('gap: ' + gap.toFixed(2) + ' d', 600, 275, bad ? C.rose : C.lime, 36, 'left'); q.say(bad ? 'too close' : 'allowed', 600, 325, bad ? C.rose : C.lime, 26, 'left'); }
          }),
        { k: 'eq', h: 'The same thing in three lines',
          lines: ['R \\text{ has whole-number entries} \\;\\Rightarrow\\; \\mathrm{tr}\\,R \\text{ is whole}', '\\mathrm{tr}\\,R = 2\\cos\\alpha \\in \\{-2,\\,-1,\\,0,\\,1,\\,2\\}', '\\alpha = 180^\\circ,\\;120^\\circ,\\;90^\\circ,\\;60^\\circ,\\;0^\\circ'], box: 2, at: [0, 2, 4],
          note: '$2\\cos72^\\circ \\approx 0.618$: not a whole number.',
          n: "With matrices it's even quicker. Measure in steps of the pattern, and a turn has only whole numbers in it. So its trace is whole. But the trace of a turn is two cos alpha, in any basis. Whole numbers between minus two and two: that leaves half turns, thirds, quarters, sixths, and nothing at all." },
        { k: 'calc', h: 'Name that wall', q: 'Which of the seventeen is an ordinary brick wall, each row moved on by half a brick?',
          qn: 'Which of the seventeen is an ordinary brick wall, with each row moved on by half a brick?',
          fig: [...wall, ...[[0, 0], [-1, 0], [1, 0], [-.5, 1], [.5, 1], [-.5, -1], [.5, -1], [0, 2], [0, -2], [-1, 2], [1, 2], [-1, -2], [1, -2]].map(([c, r]) => S({ t: 'circle', x: BX + c * BW, y: BY + r * BH, r: 7, fill: 'gold', col: 'gold' }, 0)), ...[-1, -.5, 0, .5, 1].map(c => S({ t: 'line', x1: BX + c * BW, y1: 112, x2: BX + c * BW, y2: 478, col: 'lime', dash: [8, 7], w: 2 }, 1)), ...[-2, -1, 0, 1, 2].map(r => S({ t: 'line', x1: 575, y1: BY + r * BH, x2: 935, y2: BY + r * BH, col: 'blue', dash: [8, 7], w: 2 }, 1)), S({ t: 'circle', x: BX + BW / 4, y: BY + BH / 2, r: 9, fill: 'rose', col: 'rose' }, 2), S(T(755, 500, 'this centre lies on no mirror', null, 'rose', 19, 'c'), 2)],
          steps: [
            { s: 'Largest turn: $180^\\circ$', why: 'a brick is not square. Left: p2, pmm, pmg, pgg, cmm', n: 'Always start with the turns. A half turn about the middle of a brick works. A quarter turn does not. So only five groups are left.' },
            { s: 'Mirrors in two directions', why: 'left: pmm and cmm', n: 'Now mirrors. Upright ones through the middle of every brick, and level ones along every row. Two directions, so it is p m m, or c m m.' },
            { s: 'One centre is on no mirror: cmm', why: 'in pmm every centre is on a mirror', n: 'Now the centres. Here is one between two rows, a quarter of a brick along. A half turn about it works, but no mirror goes through it. So it is c m m.' } ] },
        { k: 'q', q: 'Two mirrors cross at $45^\\circ$. You reflect in one, then in the other. The result is', qn: 'Two mirrors cross at forty five degrees. You reflect in one, then in the other. What do you get?',
          o: ['a reflection in the line between them', 'a turn by $45^\\circ$', 'a turn by $90^\\circ$', 'a glide'], c: 2, a: 'A turn by $90^\\circ$',
          w: ['Two mirrors turn by twice the angle', 'Flipped twice, left is left again: no reflection and no glide', 'Do it $4$ times and you are home: together they make the $8$ moves of a square'],
          an: "A turn by ninety degrees, twice the angle. Flip twice, and your left hand is a left hand again, so it can't be a reflection, and it can't be a glide." },
        { k: 'tip', oly: true, h: 'Seventeen ways to spend two euros',
          p: "John Conway's price list: a centre of order $n$ costs $\\tfrac{n-1}n$, a mirror $1$, a corner of mirrors half a centre, a glide $1$. Every wallpaper costs exactly $2$. Three centres only: $\\tfrac1a+\\tfrac1b+\\tfrac1c = 1$, so $(3,3,3)$, $(2,4,4)$ or $(2,3,6)$.",
          n: "Why seventeen? John Conway gave every feature a price. A centre of order six costs five sixths, a mirror costs one, and so on. And every wallpaper costs exactly two. So find all the ways of spending two euros, and there are seventeen. Try it with three centres and nothing else. You'll find three answers." },
      ] },

      { t: 'No formula for degree five', sub: 'Back to the dance', s: [
        { k: 'draw', h: 'The square root swaps',
          n: "Back to the dots, but start small. z squared equals c has two solutions. Walk c once round nought. The solutions go half as fast, so they only make half a turn. Now c is home, and the solutions have changed places. Now take a formula made only of plus, minus, times and divide. Same c in, same number out. It can't swap. So even degree two needs a root in its formula.",
          items: [{ t: 'braid', fam: 'sq', loops: [1], cx: 480, cy: 295, w: 800, hh: 350, go: 2, dur: 7, lb: 'the two solutions', at: 0 }] },
        fx('A walk that fools every root',
          "But roots can swap as well. So you need a sneakier walk. Let w be some number in the formula, and follow its cube root. Walk a takes w once round nought, so the cube root turns a third of a circle. Walk b goes round twice: two thirds more. Now walk a backwards. And b backwards. Every turn gets taken back, and the root is home. Any root. Turns about one point don't care about order. This walk is called a commutator.",
          [T(230, 496, '$w$', 2, 'gold', 26, 'c'), T(500, 496, '$\\sqrt[3]{w}$', 2, 'blue', 26, 'c'), T(690, 170, '$a$: $+120^\\circ$', 3, 'ink', 24), T(690, 220, '$b$: $+240^\\circ$', 4, 'ink', 24), T(690, 270, '$a^{-1}$: $-120^\\circ$', 5, 'ink', 24), T(690, 320, '$b^{-1}$: $-240^\\circ$', 6, 'ink', 24), T(690, 390, 'in all: $0^\\circ$', 7, 'lime', 30), T(690, 450, '$[a, b]$', 10, 'gold', 30)],
          (g, q) => {
            const { K, C, at } = q, W = [1, 2, -1, -2].reduce((s, n, i) => s + n * ease(at(3 + i) / Math.max(.8, at(3 + i) - at(4 + i) - .25)), 0), dial = (X, R, turns, c, r0) => { g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, 320, R, 0, TAU); g.stroke(); K.line(g, X - R - 14, 320, X + R + 14, 320, C.axis, 1.4); K.line(g, X, 320 - R - 14, X, 320 + R + 14, C.axis, 1.4); if (Math.abs(turns) > .002) { g.strokeStyle = c; g.lineWidth = 3; g.beginPath(); const N = Math.ceil(Math.abs(turns) * 60); for (let i = 0; i <= N; i++) { const t = turns * i / N, r = r0 + 14 * t, w = TAU * t; g.lineTo(X + r * Math.cos(w), 320 - r * Math.sin(w)); } g.stroke(); } const w = TAU * turns; K.arrow(g, X, 320, X + R * Math.cos(w), 320 - R * Math.sin(w), c, 4); K.dot(g, X + R * Math.cos(w), 320 - R * Math.sin(w), 11, c); K.dot(g, X, 320, 5, C.rose); };
            if (at(2) > 0) { dial(230, 125, W, C.gold, 34); dial(500, 105, W / 3, C.blue, 34); }
          }),
        fx('But swaps remember the order',
          "Now try the same four steps with three solutions. Say walk a swaps one and two, and walk b swaps two and three. So a. Then b. Undo a. Undo b. Follow the strands down. Nobody's home! All three have moved on. So after this walk, every simple root is back in place, and the solutions aren't. A formula for degree three has to have roots inside roots. And Cardano's formula, printed in fifteen forty five, does.",
          [T(560, 178, '$a$', 2, 'gold', 26), T(560, 258, '$b$', 3, 'blue', 26), T(560, 338, '$a^{-1}$', 4, 'gold', 26), T(560, 418, '$b^{-1}$', 5, 'blue', 26), T(680, 210, 'every simple root:', 9, 'ink', 21), T(680, 245, 'home', 9, 'lime', 27), T(680, 315, 'the solutions:', 9.5, 'ink', 21), T(680, 350, 'not home', 9.5, 'rose', 27)],
          (g, q) => {
            const { K, at } = q, sw = [0, 1, 0, 1], c = ['gold', 'blue', 'rose'], X = i => 130 + 155 * i, Y = j => 138 + 80 * j, u = [0, 1, 2, 3].reduce((s, j) => s + ease(at(2 + j) / Math.max(.5, Math.min(1.2, at(2 + j) - at(3 + j)))), 0), ord = [0, 1, 2], pos = [[0, 1, 2]]; sw.forEach(i => { [ord[i], ord[i + 1]] = [ord[i + 1], ord[i]]; pos.push([0, 1, 2].map(v => ord.indexOf(v))); });
            [2, 1, 0].forEach(v => { const P = [[X(v), Y(0)]]; for (let j = 0; j < 4 && j < u; j++) { const k = Math.min(1, u - j); for (let i = 1; i <= 14; i++) { const e = i / 14 * k; P.push([X(mix(pos[j][v], pos[j + 1][v], ease(e))), Y(j + e)]); } } K.poly(g, P, 1, BG, 13); K.poly(g, P, 1, K.col(c[v]), 5.5); const e = P[P.length - 1]; [[X(v), Y(0)], e].forEach(p => { K.dot(g, p[0], p[1], 19, K.col(c[v])); q.say(String(v + 1), p[0], p[1] + 1, '#0a1914', 22); }); });
          }),
        { k: 'calc', h: 'With five things, it never runs out', q: 'Let $a = (1\\,2\\,3)$ and $b = (1\\,4\\,5)$. Work out $aba^{-1}b^{-1}$, doing $b^{-1}$ first.',
          qn: 'Let a be the cycle one two three, and b the cycle one four five. Work out the commutator, doing b inverse first.',
          fig: [{ t: 'circle', x: 755, y: 290, r: 120, col: 'dim' }, S({ t: 'path', pts: [p5(0), p5(1), p5(3), p5(0)], close: true, col: 'lime', w: 5 }, 2), S(T(755, 470, '$1\\to2\\to4\\to1$', null, 'lime', 25, 'c'), 2), ...[0, 1, 2, 3, 4].map(i => ({ t: 'circle', x: p5(i)[0], y: p5(i)[1], r: 24, fill: '#17392f', col: ['gold', 'gold', 'gold', 'blue', 'blue'][i] })), ...[0, 1, 2, 3, 4].map(i => T(p5(i)[0], p5(i)[1], String(i + 1), null, 'ink', 23, 'c'))],
          steps: [
            { s: '$1\\to5\\to5\\to1\\to2$, so $1\\to2$', why: 'in turn: $b^{-1}$, $a^{-1}$, $b$, $a$', n: 'Follow one number through all four. B inverse sends one to five. A inverse leaves five alone. B sends it back to one, and a sends one to two. So one goes to two.' },
            { s: '$2\\to2\\to1\\to4\\to4$, so $2\\to4$', why: 'the same four steps', n: 'Two stays, goes to one, then to four, and stays. So two goes to four.' },
            { s: '$4\\to1\\to3\\to3\\to1$. $3$ and $5$ stay: $(1\\,2\\,4)$', why: 'a cycle of three again', n: 'Four goes to one, to three, stays, and back to one. Three and five end up at home. So the answer is one, two, four.' },
            { s: 'With $5$ things, every $3$-cycle is a commutator of $3$-cycles', why: 'you can always find two helpers, here $3$ and $5$', n: 'Two cycles of three went in, and a cycle of three came out. So put that back in, again and again. With five things there are always two helpers to borrow, and it never dies away.' } ] },
        { k: 'draw', h: 'How deep can you go?',
          n: "Now count. Start with all the shuffles, and keep only what commutators can make. Two solutions: one step, and nothing is left. Three solutions take two steps. Four take three. Each of those degrees has a formula, with roots nested that deep. But five? A hundred and twenty. Sixty. Sixty. Sixty. It never gets to one. So if your formula has seven layers of roots, there's a walk seven layers deep that brings every piece of it home, and still moves the solutions. Seven million layers? Same story. There's no formula.",
          items: [
            T(125, 128, 'degree $2$', 2, 'ink', 22, 'c'), T(330, 128, 'degree $3$', 3, 'ink', 22, 'c'), T(535, 128, 'degree $4$', 4, 'ink', 22, 'c'), T(780, 128, 'degree $5$', 6, 'rose', 24, 'c'),
            { t: 'boxes', px: 24, at: 2, list: [[125, 0, '2', 2], [125, 1, '1', 2.5], [330, 0, '6', 3], [330, 1, '3', 3.3], [330, 2, '1', 3.6], [535, 0, '24', 4], [535, 1, '12', 4.3], [535, 2, '4', 4.6], [535, 3, '1', 4.8]].map(([x, r, s, at]) => ({ x, y: 185 + 88 * r, w: 110, h: 50, s, col: s === '1' ? 'lime' : 'gold', at })), links: [[0, 1, 2.5], [2, 3, 3.3], [3, 4, 3.6], [5, 6, 4.3], [6, 7, 4.6], [7, 8, 4.8]].map(([a, b, at]) => ({ a, b, at })) },
            { t: 'boxes', px: 24, at: 7, list: [0, 1, 2, 3].map(r => ({ x: 780, y: 185 + 88 * r, w: 110, h: 50, s: r ? '60' : '120', col: 'rose', at: 7 + r })), links: [0, 1, 2].map(r => ({ a: r, b: r + 1, at: 8 + r })) },
            T(780, 495, '$\\vdots$', 11, 'rose', 28, 'c'), T(235, 472, 'steps to $1$: one, two, three', 5, 'lime', 21, 'c'), T(858, 405, 'never $1$', 11, 'rose', 20) ] },
        { k: 'tip', warn: true, h: 'What Abel did not say', wrong: 'Equations of degree five have no solutions',
          p: 'They always have five, and a computer finds them to a million digits. What does not exist is one formula made of $+$, $-$, $\\times$, $\\div$ and roots that works for all of them.',
          n: "Niels Abel proved it in eighteen twenty four. People say it means these equations have no solutions. They do, always five of them, and a computer will find them to a million digits. What's missing is a formula made of roots that works for every one.", strikeAt: 2 },
        { k: 'q', q: '$w$ walks $3$ times round $0$. How far does $\\sqrt[4]{w}$ turn?', qn: 'The number w walks three times round nought. How far does its fourth root turn?',
          o: ['$90^\\circ$', '$270^\\circ$', '$480^\\circ$', '$1080^\\circ$'], c: 1, a: '$\\dfrac34$ of a turn: $270^\\circ$',
          w: ['$3\\cdot360^\\circ = 1080^\\circ$, and the root turns a quarter as far', '$90^\\circ$ is for one walk, $1080^\\circ$ is what $w$ does', '$480^\\circ$ is $\\tfrac43$ of a turn: upside down'],
          an: "Two hundred and seventy degrees. The fourth root turns a quarter as fast, and three quarters of a turn is two hundred and seventy. Ninety is one walk only. And four hundred and eighty has the fraction upside down." },
        { k: 'q', q: 'Which of these has solutions you can write with roots?', qn: 'Which of these equations has solutions that you can write with roots?',
          o: ['only $x^5 = 2$', 'only $x^5-x-1 = 0$', 'both', 'neither: the degree is $5$'], c: 0, a: 'Only $x^5 = 2$',
          w: ['$x = \\sqrt[5]2$, turned by fifths of a circle', 'Abel: no formula for all of them. Some are easy', 'Galois: it depends on the group of the equation. For $x^5-x-1$ it is all $120$ shuffles'],
          an: "Only the first. Its solutions are the fifth root of two, turned by fifths of a circle. Abel rules out one formula for everything, not every single equation. Evariste Galois, still a teenager, found how to tell them apart: every equation has its own group. He died after a duel, at twenty." },
      ] },

      { t: 'Put it together', sub: 'A window, and a summary', s: [
        { k: 'xq', ctx: 'A square window has $3\\times3$ panes, each red or clear. It can be turned, and seen from the other side. Two windows are the same if such a move takes one to the other.', ctxn: 'A square window has three by three panes, each red or clear. You can turn it, or look from the other side. Windows that match count as the same.',
          fig: [{ t: 'cells', x: 680, y: 330, cell: 58, rows: [['', '', ''], ['', '', ''], ['', '', '']], cols: [['rose', '', 'rose'], ['', 'rose', ''], ['', '', 'rose']] }],
          parts: [
            { q: 'Sam says $2^9\\div8 = 64$ windows. What is wrong?', qn: 'Sam says it is two to the nine, divided by eight: sixty four windows. What is wrong?', m: 1,
              a: ['B1 A window with symmetry has fewer than $8$ versions, so $64$ is too small'],
              an: 'Dividing by eight needs every window to have eight versions. An all red one has only one. So sixty four is too small.' },
            { q: 'Find the number of windows each of the $8$ moves leaves alone.', qn: 'For each of the eight moves, how many windows does it leave alone?', m: 4,
              a: ['B1 No move: $2^9 = 512$', 'B1 Quarter turns: centre $+2$ cycles, $2^3 = 8$ each', 'B1 Half turn: centre $+4$ pairs, $2^5 = 32$', 'B1 Each of $4$ flips: $3$ panes stay $+3$ pairs, $2^6 = 64$'],
              an: 'Count cycles of panes. No move: nine, so five hundred and twelve. A quarter turn has the centre, the four corners, and the four edges: three cycles, so eight. The half turn has five, so thirty two. And each flip keeps a line of three, and swaps three pairs: sixty four.' },
            { q: 'How many different windows are there?', qn: 'How many different windows are there?', m: 2,
              a: ['M1 $\\dfrac{512+2\\cdot8+32+4\\cdot64}8 = \\dfrac{816}8$', 'A1 $102$'],
              an: 'Add them, with two quarter turns and four flips: eight hundred and sixteen. Divide by eight: a hundred and two.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Different patterns: the average number left alone', 'Where it goes, times what leaves it alone, is $|G|$', 'Repeating patterns turn by halves, thirds, quarters, sixths', 'Two mirrors at $\\theta$: a turn by $2\\theta$', 'A commutator brings every simple root home', 'With five solutions, commutators never run out'],
          at: [0, 1, 2, 3, 4, 5],
          n: "To count what's different, average what's left alone. Places times stabiliser is the whole group. Wallpaper never turns by fifths. Two mirrors turn by twice their angle. A commutator brings every simple root home. And with five solutions, the commutators never run out. So next time you're stuck, don't ask what changes. Ask what stays still." },
      ] },
    ] });
})();
