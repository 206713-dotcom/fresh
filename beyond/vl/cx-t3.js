// Complex numbers and symmetry, topic 3 — Groups. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: turns and the element in question gold, flips and a second copy blue, rose and green the other slices, answers lime.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const COL = ['gold', 'blue', 'rose', 'green'];

  /* ---------- the sliding puzzle: B the tiles (0 the gap), W a string of steps of the gap (U D L R), u how many are done ---------- */
  const HOME = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 0], PRIZE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0], GO = { U: -4, D: 4, L: -1, R: 1 }, BACK = { U: 'D', D: 'U', L: 'R', R: 'L' };
  const play = (B, W, u) => { B = B.slice(); let slide = null; for (let i = 0; i < W.length && i < u; i++) { const z = B.indexOf(0), a = z + GO[W[i]], k = u - i; if (k < 1) slide = { v: B[a], a, z, k: ease(k) }; else { B[z] = B[a]; B[a] = 0; } } return { B, slide }; };
  const undo = W => W.split('').reverse().map(c => BACK[c]).join(''), WILD = 'LUURDLLUURRDLDLLURD';
  function board(g, K, x0, y0, w, { B, slide }, hot, chess) {
    const s = w / 4, C = K.C, rr = (x, y, a) => { g.beginPath(); if (g.roundRect) g.roundRect(x, y, a, a, 8); else g.rect(x, y, a, a); };
    g.fillStyle = '#0c1f19'; g.fillRect(x0 - 7, y0 - 7, w + 14, w + 14); g.strokeStyle = C.axis; g.lineWidth = 2.5; g.strokeRect(x0 - 7, y0 - 7, w + 14, w + 14);
    if (chess > 0) { g.save(); g.globalAlpha *= chess; for (let i = 0; i < 16; i++) { const c = i % 4, r = i >> 2; g.fillStyle = (c + r) % 2 ? '#e4eeb2' : '#3d2f63'; g.fillRect(x0 + c * s, y0 + r * s, s, s); } g.restore(); }
    B.forEach((v, i) => { if (!v) return; let c = i % 4, r = i >> 2; if (slide && slide.v === v) { c = mix(c, slide.z % 4, slide.k); r = mix(r, slide.z >> 2, slide.k); } const m = chess ? mix(3, 12, chess) : 3, h = hot && (v === 14 || v === 15); g.fillStyle = h ? C.gold : '#1d4438'; rr(x0 + c * s + m, y0 + r * s + m, s - 2 * m); g.fill(); K.label(g, String(v), x0 + (c + .5) * s, y0 + (r + .5) * s + 1, h ? '#0a1914' : C.ink, s * .36, 'center', '600'); });
  }

  /* ---------- the same three ideas drawn more than once ---------- */
  const P13 = [1, 2, 4, 8, 3, 6, 12, 11, 9, 5, 10, 7], P55 = Array.from({ length: 20 }, (_, i) => { let v = 1; for (let j = 0; j < i; j++) v = v * 2 % 55; return v; });
  const r13 = ring(12, 755, 290, 128);

  BVL.add('cx-t3', {
    title: 'Groups: the arithmetic of moves',
    intro: 'A sliding puzzle with a prize nobody could win, a clock that falls into equal slices, and a lock that everybody can close and only you can open. One idea runs through all three: you can multiply moves.',
    chapters: [
      { t: 'The safest thousand dollars', sub: 'A puzzle with a prize', s: [
        fx('Fifteen tiles and a gap',
          "Fifteen tiles, and one empty place. Slide a tile into the gap. And another. Around eighteen eighty, people stopped working because of this thing. Here's the famous version. Everything's in order, except that fifteen and fourteen are the wrong way round. Put them right, just by sliding, and you win a thousand dollars. Nobody ever did. Slide for a week, and those two will still be wrong. Today you'll prove it, without touching a tile.",
          [T(560, 170, 'slide, slide, slide', 2, 'dim', 22), T(560, 270, 'fix these two:', 5, 'ink', 24), T(560, 318, '15 and 14', 5, 'gold', 34), T(560, 400, 'prize: 1000 dollars', 6, 'lime', 26), T(560, 448, 'paid out: 0', 7, 'rose', 26)],
          (g, q) => {
            const { K, at } = q, x = 90, y = 118, w = 372; if (at(4) < 0) { const u = at(1) < 0 ? 0 : cl(at(1) / .7) + cl(at(2) / .6) + Math.max(0, at(3) * 2.2); return board(g, K, x, y, w, play(HOME, 'LUURDLLUURRDLDLLURDRRU', u)); }
            const W = WILD + undo(WILD), d = Math.max(.1, at(6) - at(9)), u = at(6) < 0 ? 0 : cl(at(6) / d) * W.length; board(g, K, x, y, w, play(PRIZE, W, u), true);
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Multiply moves, and say what a group is', 'Cut any group into equal slices', 'Find the remainder of a huge power by hand', 'Lock a message, and crack a weak lock', 'Tell odd from even, and settle the puzzle'],
          n: "The trick is to stop looking at the tiles, and do arithmetic with the moves. The same arithmetic guards your bank card, so we'll stop there on the way." },
      ] },

      { t: 'Multiplying moves', sub: 'One triangle and four rules', s: [
        { k: 'draw', h: 'Same two moves, other order',
          n: "Take a cardboard triangle, and put it back into its own outline. Turn it by a third. Call that r. Now flip it over the upright line. Call that s. Corner A ends up bottom right. Do it again, the other way round. Flip first. Then turn. This time, A is bottom left. So the order matters. And careful how you write it: the move on the right goes first, just as in f of g of x.",
          items: [
            { t: 'shape', cx: 250, cy: 300, n: 3, s: 118, seq: [{ r: 1, at: 1 }, { s: 0, at: 3 }], at: 0 }, { t: 'shape', cx: 710, cy: 300, n: 3, s: 118, seq: [{ s: 0, at: 7 }, { r: 1, at: 8 }], at: 6 },
            T(250, 455, 'turn, then flip', 1, 'dim', 20, 'c'), T(710, 455, 'flip, then turn', 7, 'dim', 20, 'c'), T(250, 500, '$s\\,r$', 11, 'gold', 30, 'c'), T(710, 500, '$r\\,s$', 11, 'gold', 30, 'c'), T(480, 480, '$\\ne$', 10, 'rose', 36, 'c') ] },
        { k: 'draw', h: 'How many moves are there?',
          n: "How many moves are there? Corner A can go to three places. After that B has two left, and C gets no say. Three times two is six. Three turns, counting the one that does nothing, called e. And three flips. That's all.",
          items: [
            { t: 'shape', cx: 130, cy: 212, n: 3, s: 66, places: 0, at: 4 }, { t: 'shape', cx: 330, cy: 212, n: 3, s: 66, places: 0, seq: [{ r: 1, t: .3 }], at: 4.3 }, { t: 'shape', cx: 530, cy: 212, n: 3, s: 66, places: 0, seq: [{ r: 2, t: .3 }], at: 4.6 },
            { t: 'shape', cx: 130, cy: 400, n: 3, s: 66, places: 0, seq: [{ s: 0, t: .3 }], at: 5 }, { t: 'shape', cx: 330, cy: 400, n: 3, s: 66, places: 0, seq: [{ s: 0, t: -9 }, { r: 1, t: .3 }], at: 5.2 }, { t: 'shape', cx: 530, cy: 400, n: 3, s: 66, places: 0, seq: [{ s: 0, t: -9 }, { r: 2, t: .3 }], at: 5.4 },
            T(130, 291, '$e$', 4.1, 'gold', 24, 'c'), T(330, 291, '$r$', 4.4, 'gold', 24, 'c'), T(530, 291, '$r^2$', 4.7, 'gold', 24, 'c'), T(130, 479, '$s$', 5.1, 'blue', 24, 'c'), T(330, 479, '$rs$', 5.3, 'blue', 24, 'c'), T(530, 479, '$r^2s$', 5.5, 'blue', 24, 'c'),
            T(680, 180, 'A: $3$ places', 1, 'ink', 25), T(680, 232, 'B: $2$ places', 2, 'ink', 25), T(680, 284, 'C: no choice', 2.5, 'ink', 25), T(680, 360, '$3\\times2\\times1 = 6$', 3, 'lime', 30), T(680, 430, '$n$ corners: $2n$', 6, 'dim', 22) ] },
        { k: 'draw', h: 'The whole group in one table',
          n: "Now multiply every move by every other, and write it all down. Look along any row: every move comes up exactly once. It's a sudoku! Why? Suppose a b and a c were the same. Undo a, and b is c. So nothing can turn up twice. It all hangs on being able to undo.",
          items: [
            { t: 'table', g: 'D3', cx: 265, cy: 306, w: 385, dur: 3, at: 0 }, { t: 'hl', x: 127, y: 223.5, w: 332, h: 55, col: 'ink', at: 1 },
            T(550, 190, '$ab = ac$', 4, 'rose', 27), T(550, 250, '$a^{-1}ab = a^{-1}ac$', 5, 'ink', 27), T(550, 310, '$b = c$', 5.5, 'lime', 27), T(550, 400, 'once in every row', 6, 'gold', 21), T(550, 440, 'and once in every column', 6.3, 'gold', 21) ] },
        { k: 'def', term: 'Group',
          text: 'A set $G$ with a multiplication. **1** $ab$ is in $G$ again. **2** $(ab)c = a(bc)$. **3** There is an $e$ with $ea = ae = a$. **4** Every $a$ has an inverse: $aa^{-1} = a^{-1}a = e$. The size $|G|$ is called its order.',
          n: "Here's the definition. You can't fall out. Brackets don't matter. One element does nothing. And everything can be undone. Whole numbers with plus are a group. So are the moves of a Rubik's cube, all forty three quintillion of them." },
        { k: 'draw', h: 'A mirror swaps left and right',
          n: "One rule for flips. Turn left, and then flip. Or flip first, and then turn right. Same place! In a mirror, a left turn is a right turn. So an s can jump over an r, as long as the r turns into its inverse.",
          items: [
            { t: 'shape', cx: 250, cy: 295, n: 5, s: 112, seq: [{ r: 1, at: 1 }, { s: 0, at: 1.5 }], at: 0 }, { t: 'shape', cx: 710, cy: 295, n: 5, s: 112, seq: [{ s: 0, at: 2 }, { r: -1, at: 2.5 }], at: 0 },
            T(250, 455, 'left, then flip', 1, 'dim', 20, 'c'), T(710, 455, 'flip, then right', 2, 'dim', 20, 'c'), T(480, 497, '$s\\,r = r^{-1}s$', 5, 'lime', 32, 'c') ] },
        { k: 'calc', h: 'No picture needed', q: 'A regular pentagon: $r$ is a turn by $72^\\circ$, $s$ is a flip. Simplify $r^2s\\,r^3s$.',
          qn: 'In the group of the pentagon, simplify r squared s, r cubed s.',
          fig: [{ t: 'shape', cx: 750, cy: 290, n: 5, s: 118, seq: [{ s: 0, t: 101 }, { r: 3, t: 102.5 }, { s: 0, t: 104 }, { r: 2, t: 105.5 }] }, S(T(750, 462, 'flip, turn by $3$, flip, turn by $2$', null, 'dim', 19, 'c'), 0)],
          steps: [
            { s: '$s\\,r^3 = r^{-3}s$', why: 'the flip jumps over three turns', n: 'Get the flips next to each other. The first s jumps over r cubed, and that becomes r to the minus three.' },
            { s: '$r^2\\,r^{-3}\\,s\\,s = r^{-1}$', why: '$ss = e$: two flips cancel', n: 'Now there are two flips side by side, and they cancel. What is left is r to the minus one.' },
            { s: '$r^{-1} = r^4$', why: '$r^5 = e$', n: "One turn back is the same as four turns on. Check the picture: flip, turn by three, flip, turn by two, and A has moved one place to the right." } ] },
        { k: 'q', q: 'Which of these is a group?', qn: 'Which of these is a group?',
          o: ['the whole numbers, with $\\times$', 'the odd numbers, with $+$', '$1$ to $5$, with $\\times$ modulo $6$', '$1$ to $4$, with $\\times$ modulo $5$'], c: 3, a: '$1$ to $4$, with $\\times$ modulo $5$',
          w: ['$2\\cdot3 = 6 = 1$ and $4\\cdot4 = 16 = 1$: everything has an inverse', 'With $\\times$, nothing undoes $2$: one half is not a whole number', 'Odd plus odd is even: you fall out', 'Modulo $6$: $2\\cdot3 = 0$, and $0$ is not in the set'],
          an: "The last one. Modulo five means keep only the remainder when you divide by five. Two and three undo each other, and four undoes itself. The first has no inverse for two. The odd numbers fall out at once: one plus one is two. And modulo six, two times three is nought. Six isn't prime, and that's the trouble." },
      ] },

      { t: 'Equal slices', sub: 'Lagrange and Fermat', s: [
        fx('Four triangles on a clock',
          "Here's a clock. Twelve hours, and adding is the multiplication. Start at nought, and keep adding four. Nought, four, eight, and you're back. So those three are a small group inside the big one: a subgroup. Now add one to all of them. The triangle turns to one, five, nine. Add two. Add three. Four triangles, and every hour has been used exactly once. Nothing missed, and nothing used twice.",
          [T(560, 170, '$H = \\{0,\\,4,\\,8\\}$', 4, 'gold', 26), T(560, 230, '$1+H = \\{1,\\,5,\\,9\\}$', 6, 'blue', 26), T(560, 290, '$2+H = \\{2,\\,6,\\,10\\}$', 7, 'rose', 26), T(560, 350, '$3+H = \\{3,\\,7,\\,11\\}$', 8, 'green', 26), T(560, 440, '$12 = 4\\times3$', 9, 'lime', 34)],
          (g, q) => {
            const { K, C, at, on } = q, X = 265, Y = 318, R = 150, p = ring(12, X, Y, R), tri = (k, c, a) => { const P = [0, 4, 8, 12].map(i => p(i + k)); g.save(); g.globalAlpha *= a; g.beginPath(); P.forEach((v, i) => i ? g.lineTo(...v) : g.moveTo(...v)); g.closePath(); g.fillStyle = K.col(c); g.save(); g.globalAlpha *= .13; g.fill(); g.restore(); K.poly(g, P, 1, K.col(c), 3.4); g.restore(); };
            g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke();
            if (at(2) > 0) K.poly(g, [0, 4, 8, 12].map(p), ease(at(2) / (at(2) - at(4) || 1)), C.gold, 3.6);
            if (at(4) > 0) tri(0, 'gold', on(4)); [6, 7, 8].forEach((k, i) => { if (at(k) > 0) tri(i + on(k, 1.3), COL[i + 1], 1); });
            for (let i = 0; i < 12; i++) { const [x, y] = p(i), m = i % 4, hot = m === 0 ? (i === 0 ? at(2) > 0 : at(3) > (i / 4 - 1) * .7) : at(5 + m) > 1.1; K.dot(g, x, y, 20, hot ? K.col(COL[m]) : '#17392f'); q.say(String(i), x, y + 1, hot ? '#0a1914' : C.ink, 19); }
          }),
        { k: 'eq', h: 'The same in every finite group',
          lines: ['gH = \\{\\,gh : h \\in H\\,\\}, \\qquad |gH| = |H|', 'gh = g\'h\' \\;\\Rightarrow\\; g\' = g\\,hh\'^{-1} \\in gH', '|G| = k\\cdot|H|'], box: 2, at: [0, 2, 3],
          note: 'Lagrange: the size of a subgroup divides the size of the group.',
          n: "Shift a subgroup H by any element g, and you get a copy of it, called a coset. It's as big as H, because you can undo the shift. And if two copies share one element, they're the same copy. So the group falls into k equal slices, and the size of H divides the size of G. That's Lagrange's theorem. Twelve can't hide a subgroup of five. Seven can't hide anything, because seven is prime." },
        fx('Going round by multiplying',
          "Now multiply instead. Take one to six, and keep only the remainder on dividing by seven. Start at one, and multiply by three, again and again. Three, two, six, four, five, one. Six steps, and home. Try two. Two, four, one. Home in three. Try six. There and back in two. Each loop is a subgroup, so its length has to divide six. Which means six steps bring every number home.",
          [T(560, 165, 'powers of $3$: length $6$', 3, 'gold', 24), T(560, 215, 'powers of $2$: length $3$', 6, 'blue', 24), T(560, 265, 'powers of $6$: length $2$', 9, 'rose', 24), T(560, 350, '$a^6 \\equiv 1 \\pmod 7$', 11, 'ink', 27), T(560, 425, '$a^{p-1} \\equiv 1 \\pmod p$', 11.5, 'lime', 31), T(560, 475, "Fermat's little theorem", 11.6, 'dim', 20)],
          (g, q) => {
            const { K, C, at } = q, V = [1, 3, 2, 6, 4, 5], p = ring(6, 265, 318, 150), run = (st, n, a, b, c, cc) => { if (at(a) < 0) return; const old = at(c) > .3; g.save(); if (old) g.globalAlpha *= .38; const u = cl(at(a) / (at(a) - at(b) - .3 || 1)) * n, i = Math.min(n - 1, Math.floor(u)), P = Array.from({ length: n + 1 }, (_, j) => p(j * st)), now = [mix(P[i][0], P[i + 1][0], ease(u - i)), mix(P[i][1], P[i + 1][1], ease(u - i))]; for (let j = 0; j < i; j++) K.line(g, ...P[j], ...P[j + 1], cc, 4); K.line(g, ...P[i], ...now, cc, 4); g.restore(); return old ? null : now; };
            g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(265, 318, 150, 0, TAU); g.stroke();
            const H = [[run(1, 6, 3, 5, 5.6, C.gold), C.gold], [run(2, 3, 6, 8, 8.6, C.blue), C.blue], [run(3, 2, 9, 10.6, 99, C.rose), C.rose]];
            V.forEach((v, i) => { const [x, y] = p(i); K.dot(g, x, y, 25, '#17392f'); q.say(String(v), x, y + 1, C.ink, 23); });
            H.forEach(([h, c]) => { if (h) { g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(h[0], h[1], 30, 0, TAU); g.stroke(); } });
          }),
        { k: 'calc', h: 'A number with 611 digits', q: 'Find the remainder when $2^{2027}$ is divided by $13$.',
          qn: 'Find the remainder when two to the power two thousand and twenty seven is divided by thirteen.',
          fig: [{ t: 'circle', x: 755, y: 290, r: 128, col: 'dim' }, ...P13.map((v, i) => { const [x, y] = r13(i); return { t: 'circle', x, y, r: 19, fill: '#17392f', col: 'dim' }; }), ...P13.map((v, i) => { const [x, y] = r13(i); return T(x, y, String(v), null, i ? 'ink' : 'gold', 19, 'c'); }), T(755, 290, 'powers of $2$', null, 'dim', 18, 'c'), S(T(755, 470, '$168$ laps, then $11$ steps', null, 'gold', 20, 'c'), 1), S({ t: 'circle', x: r13(11)[0], y: r13(11)[1], r: 24, col: 'lime' }, 2), S({ t: 'circle', x: '755+162*sin(2.2*t)', y: '290-162*cos(2.2*t)', r: 7, fill: 'gold', col: 'gold' }, 1)],
          steps: [
            { s: '$2^{12} \\equiv 1 \\pmod{13}$', why: 'Fermat: $13$ is prime, $13-1 = 12$', n: 'Thirteen is prime, so twelve steps bring you home.' },
            { s: '$2027 = 12\\cdot168+11$', why: 'whole laps change nothing', n: 'That is a hundred and sixty eight whole laps, and eleven steps. The laps change nothing.' },
            { s: '$2^{2027} \\equiv 2^{11}$, and $2\\cdot2^{11} \\equiv 1$', why: 'eleven steps: one short of home', n: 'So you need two to the eleven. Look where that is: one step short of home. Double it, and you get one.' },
            { s: '$2\\cdot7 = 14 \\equiv 1$, so the remainder is $7$', why: 'check: $2048 = 13\\cdot157+7$', n: 'What doubles to one? Seven, because fourteen leaves one.' } ] },
        { k: 'tip', warn: true, h: 'Which number do you divide the exponent by?', wrong: '$2027 = 13\\cdot155+12$, so $2^{2027} \\equiv 2^{12} \\equiv 1$',
          p: 'The exponent counts steps, and a lap has $p-1$ steps. Divide the exponent by $p-1 = 12$. Only the base may be reduced modulo $13$.',
          n: "People divide the exponent by thirteen. But the exponent counts steps, and a lap has twelve. So divide by p minus one. Only the base gets reduced by p.", strikeAt: 1 },
        { k: 'q', q: 'A group has $21$ elements, and $a^5 = e$ for one of them. Then', qn: 'A group has twenty one elements, and for one of them, a to the fifth is e. What follows?',
          o: ['$a$ has order $5$', '$a = e$', 'this cannot happen', 'the group is a clock with $21$ hours'], c: 1, a: '$a = e$',
          w: ['The order of $a$ divides $5$, so it is $1$ or $5$', 'It also divides $21$ (Lagrange), so it is $1$', 'It can happen: $e^5 = e$ always'],
          an: "A is e. The loop of a closes after five steps, so its length is one or five. But Lagrange says it also divides twenty one, and five doesn't. So the length is one. And it can happen, because e to the fifth is always e." },
      ] },

      { t: 'A lock anyone can close', sub: 'RSA, with tiny primes', s: [
        fx('Shouting a secret',
          "You want Ben to send you a secret number, and the whole room is listening. Multiply two primes, five and eleven, and tell everyone: fifty five, and a three. Ben's secret is two. He takes it to the power three, and shouts eight. The thief hears eight, and fifty five, and three. But only you know another number: twenty seven. Take eight to the power twenty seven, divide by fifty five, and the remainder is two. Why does that work?",
          [{ t: 'person', x: 130, y: 300, s: 1.25, col: 'gold', face: 'happy', s1: 'Ben', at: 0 }, { t: 'person', x: 830, y: 300, s: 1.25, col: 'blue', face: 'happy', s1: 'you', at: 0 }, { t: 'person', x: 480, y: 415, s: 1.1, col: 'rose', face: 'flat', s1: 'the thief', hair: '#111', at: 0 },
            T(830, 150, '$n = 5\\cdot11$', 1, 'blue', 23, 'c'), T(830, 192, '$e = 3$', 1.4, 'blue', 21, 'c'), T(130, 150, 'secret: $2$', 2, 'gold', 24, 'c'), T(130, 192, '$2^3 = 8$', 3, 'gold', 26, 'c'), T(480, 325, 'hears $8$, $55$, $3$', 4, 'rose', 21, 'c'), T(830, 440, '$d = 27$, private', 5, 'lime', 22, 'c'), T(830, 488, '$8^{27} \\to 2$', 6, 'lime', 26, 'c')],
          (g, q) => { const { K, C, at } = q; if (at(3.5) > 0) { const k = ease(at(3.5) / 2.2), x = mix(200, 755, k), y = 265 - 40 * Math.sin(k * Math.PI); K.line(g, 200, 265, x, y, 'rgba(232,189,98,.3)', 2, [5, 8]); K.dot(g, x, y, 25, C.gold); q.say('8', x, y + 1, '#0a1914', 27); } }),
        fx('Eighty one steps',
          "Here are the powers of two, as remainders modulo fifty five. They go round in a loop of twenty. Ben's lock was three steps from one: he stopped at eight. Now to the power twenty seven. That's his three steps, twenty seven times over. Eighty one steps. Watch. Four full laps are eighty. One more, and you're standing on two. You open the lock by walking on, until you're back at the message.",
          [T(600, 165, 'lock: $3$ steps', 2, 'gold', 25), T(600, 215, 'open: $27$ times as far', 4, 'blue', 25), T(600, 265, '$3\\cdot27 = 81$ steps', 5, 'blue', 25), T(600, 420, '$81 = 4\\cdot20+1$', 7, 'lime', 32), T(600, 475, 'home, and one step on', 8, 'lime', 21)],
          (g, q) => {
            const { K, C, at } = q, X = 275, Y = 318, R = 172, p = ring(20, X, Y, R), a = at(2) < 0 ? 0 : 3 * ease(at(2) / 1.6), b = at(5.4) < 0 ? 0 : 80 * ease(at(5.4) / Math.max(1, at(5.4) - at(7.8))) + ease(at(8) / 1); g.strokeStyle = C.axis; g.lineWidth = 2; g.beginPath(); g.arc(X, Y, R, 0, TAU); g.stroke();
            if (a > 0) { g.strokeStyle = C.gold; g.lineWidth = 7; g.beginPath(); g.arc(X, Y, R, -TAU / 4, -TAU / 4 + TAU * a / 20); g.stroke(); }
            if (b > 0) { g.strokeStyle = C.blue; g.lineWidth = 3; g.beginPath(); const N = Math.round(b * 6); for (let i = 0; i <= N; i++) { const s = b * i / N, r = 128 - 15 * s / 20, w = -TAU / 4 + TAU * s / 20; g.lineTo(X + r * Math.cos(w), Y + r * Math.sin(w)); } g.stroke(); const w = -TAU / 4 + TAU * b / 20, r = 128 - 15 * b / 20; K.dot(g, X + r * Math.cos(w), Y + r * Math.sin(w), 9, C.blue); q.say(String(Math.round(b)), X, Y, C.blue, 40); }
            P55.forEach((v, i) => { const [x, y] = p(i), hot = i === 1 ? at(8) > .6 : i === 3 && at(2) > 1.4; K.dot(g, x, y, 19, hot ? i === 1 ? C.lime : C.gold : '#17392f'); q.say(String(v), x, y + 1, hot ? '#0a1914' : C.ink, 17); });
          }),
        { k: 'eq', h: 'Making the keys',
          lines: ['n = pq, \\qquad \\varphi = (p-1)(q-1)', 'ed = 1+k\\varphi', 'c^d = m^{ed} = m\\cdot(m^{\\varphi})^k \\equiv m \\pmod n'], box: 2, at: [0, 2, 3],
          note: 'Public: $n$ and $e$. Private: $d$, and so $p$, $q$ and $\\varphi$.',
          n: "For any two primes, the loop's length divides p minus one times q minus one. Call that phi. So pick d to make e times d one more than a multiple of phi. Whole laps vanish, and the message is left. And the thief? To find d you need phi, and for phi you need the two primes. With fifty five, that's easy. With six hundred digits, nobody can." },
        { k: 'calc', h: 'Be the thief', q: 'A careless friend publishes $n = 91$ and $e = 29$. You overhear the locked message $c = 2$. Find the secret $m$.',
          qn: 'A careless friend publishes n equals ninety one, and e equals twenty nine. You overhear the locked message: two. Find the secret.',
          fig: [S({ t: 'boxes', list: [{ x: 750, y: 145, w: 130, h: 58, s: '91', col: 'blue', px: 26 }, { x: 670, y: 255, w: 110, h: 58, s: '7', col: 'gold', px: 26 }, { x: 830, y: 255, w: 110, h: 58, s: '13', col: 'gold', px: 26 }], links: [{ a: 0, b: 1 }, { a: 0, b: 2 }] }, 0), S(T(670, 310, '$7-1 = 6$', null, 'dim', 19, 'c'), 1), S(T(830, 310, '$13-1 = 12$', null, 'dim', 19, 'c'), 1), S(T(750, 360, '$\\varphi = 72$', null, 'lime', 27, 'c'), 1), S(T(750, 415, '$29\\cdot5 = 2\\cdot72+1$', null, 'ink', 22, 'c'), 2)],
          steps: [
            { s: '$91 = 7\\cdot13$', why: 'it only looks prime', n: 'First break ninety one. It looks prime, but it is seven times thirteen. The lock is already open.' },
            { s: '$\\varphi = 6\\cdot12 = 72$', why: '$(p-1)(q-1)$', n: 'So phi is six times twelve, seventy two.' },
            { s: '$29d \\equiv 1 \\pmod{72}$: $\\;d = 5$', why: 'try $73$, $145$, $217$, …', n: 'Now find d. You want twenty nine times d to be one more than a multiple of seventy two. A hundred and forty five works, and that is five times twenty nine.' },
            { s: '$m \\equiv 2^5 = 32$', why: '$c^d$ modulo $91$', n: 'And two to the fifth is thirty two. You just read your friend\'s mail. So choose bigger primes.' } ] },
        { k: 'q', q: 'RSA with $p = 3$, $q = 11$, $e = 3$. Which $d$ opens the lock?', qn: 'The primes are three and eleven, and e is three. Which d opens the lock?',
          o: ['$11$', '$13$', '$7$', '$17$'], c: 2, a: '$d = 7$',
          w: ['$\\varphi = 2\\cdot10 = 20$ and $3\\cdot7 = 21 = 20+1$', '$11$: $3\\cdot11 = 33 = n$, but the laps have to do with $\\varphi$, not $n$', '$13$: $39$ is one less than $40$, not one more', '$17$: $3+17 = 20$, but it is the product that counts'],
          an: "Seven. Phi is two times ten, twenty, and three times seven is twenty one: one lap and one step. Eleven gives thirty three, and that's n, not phi. Thirteen lands one short. And seventeen adds to twenty, when you need to multiply." },
      ] },

      { t: 'Odd and even', sub: 'What a shuffle cannot hide', s: [
        fx('Count the crossings',
          "Back to the tiles. A shuffle is a move too, and all the shuffles of n things form a group. Draw one as strands. One goes to place four, two goes to one, and so on. Now count the crossings. Five, so call it odd. But what if you'd drawn the strands differently? Pull one across another. Two new crossings. Let go, and both disappear. They only come and go in pairs. So the number can change, but odd stays odd.",
          [{ t: 'strands', p: [3, 0, 4, 1, 2], cx: 270, cy: 300, w: 440, hh: 280, go: 2, dur: 4, cross: 1, at: 2 }, T(730, 495, 'pairs: odd stays odd', 10, 'lime', 23, 'c')],
          (g, q) => {
            const { K, C, at } = q; if (at(6) < 0) return; const b = at(7) < 0 ? 0 : at(9) < 0 ? 210 * ease(at(7) / 1.3) : 210 * (1 - ease(at(9) / 1.2)), x1 = 660, x2 = 800, P = Array.from({ length: 61 }, (_, i) => [x1 + b * Math.sin(Math.PI * i / 60) ** 2, 140 + 290 * i / 60]), hit = b > 140 ? Math.asin(Math.sqrt(140 / b)) / Math.PI : 0; g.save(); g.globalAlpha *= q.on(6);
            K.line(g, x2, 140, x2, 430, C.rose, 5); K.poly(g, P, 1, '#0e221b', 11); K.poly(g, P, 1, C.gold, 5); [[x1, C.gold], [x2, C.rose]].forEach(([x, c]) => { K.dot(g, x, 140, 12, c); K.dot(g, x, 430, 12, c); });
            if (hit) [hit, 1 - hit].forEach(h => { g.strokeStyle = C.ink; g.lineWidth = 2.6; g.beginPath(); g.arc(x2, 140 + 290 * h, 13, 0, TAU); g.stroke(); }); g.restore();
          }),
        fx('One swap is always odd',
          "Now swap two things that are far apart: gold and blue, with three others in between. Use only swaps of neighbours. Gold walks right. One, two, three, four. Now blue walks back. Five, six, seven. Seven crossings, and seven is odd. With k things in between it's k, plus one, plus k. That's odd every time. So every swap, near or far, turns odd into even, and even into odd.",
          [T(600, 180, 'gold: $k+1$', 2, 'gold', 26), T(600, 235, 'blue: $k$', 4, 'blue', 26), T(600, 310, 'in all: $2k+1$', 7, 'lime', 32), T(600, 400, 'every swap flips', 9, 'ink', 23), T(600, 435, 'odd and even', 9, 'ink', 23)],
          (g, q) => {
            const { K, C, at } = q, sw = [0, 1, 2, 3, 2, 1, 0], c = ['gold', 'dim', 'dim', 'dim', 'blue'], X = i => 90 + 95 * i, Y = j => 135 + 51 * j, u = at(2) < 0 ? 0 : at(4) < 0 ? 4 * cl(at(2) / (at(2) - at(4) || 1)) : 4 + 3 * cl(at(4) / (at(4) - at(6) || 1));
            const pos = [[0, 1, 2, 3, 4]], ord = [0, 1, 2, 3, 4]; sw.forEach(i => { [ord[i], ord[i + 1]] = [ord[i + 1], ord[i]]; pos.push([0, 1, 2, 3, 4].map(v => ord.indexOf(v))); });
            [1, 2, 3, 4, 0].forEach(v => { const P = [[X(v), Y(0)]]; for (let j = 0; j < 7 && j < u; j++) { const k = Math.min(1, u - j); for (let i = 1; i <= 10; i++) { const e = i / 10 * k; P.push([X(mix(pos[j][v], pos[j + 1][v], ease(e))), Y(j + e)]); } } K.poly(g, P, 1, '#0e221b', 10); K.poly(g, P, 1, K.col(c[v]), v % 4 ? 3.4 : 5); const e = P[P.length - 1]; K.dot(g, X(v), Y(0), 11, K.col(c[v])); K.dot(g, e[0], e[1], 11, K.col(c[v])); });
            sw.forEach((i, j) => { if (u > j + .6) q.say(String(j + 1), X(i + .5), Y(j + .5) - (j < 4 ? 20 : 20), C.lime, 21); });
          }),
        { k: 'pts', h: 'Reading a shuffle', p: ['$1\\to4\\to2\\to1$ and $3\\to5\\to3$: write $(1\\,4\\,2)(3\\,5)$', 'A cycle of $k$ things is $k-1$ swaps', '$(1\\,4\\,2)(3\\,5)$: $2+1 = 3$ swaps, so odd', 'Back in order after $\\mathrm{lcm}(3, 2) = 6$ repeats'],
          at: [0, 2, 4, 5],
          n: "Counting crossings is slow. Follow the arrows instead. One goes to four, four to two, two back to one: a cycle. Three and five just swap. A cycle of k things takes k minus one swaps. So two swaps, plus one, is three: odd, as we counted. And it's all back in order after six repeats, because six is the first number that both three and two divide." },
        { k: 'q', q: 'The shuffle $(1\\,2\\,3\\,4)(5\\,6\\,7\\,8\\,9\\,10)$ is', qn: 'A shuffle is made of a cycle of four and a cycle of six. What is it?',
          o: ['even, in order again after $12$', 'even, in order again after $24$', 'odd, in order again after $12$', 'even, in order again after $10$'], c: 0, a: 'Even, and in order again after $12$ repeats',
          w: ['Swaps: $3+5 = 8$, even', '$\\mathrm{lcm}(4, 6) = 12$. $24$ works too, but it is not the first', 'Each of the two cycles is odd, and odd times odd is even', '$10$ adds the lengths'],
          an: "Even, after twelve. Three swaps and five swaps make eight. Careful: a cycle of four is odd, and so is a cycle of six. Together they're even. And twelve is the first number in both tables. Ten just adds the lengths." },
      ] },

      { t: 'The money was safe', sub: 'The proof, and an exam question', s: [
        fx('A chessboard under the tiles',
          "Now look under the tiles. Colour the board like a chessboard, and call the gap number sixteen. Every slide swaps the gap with its neighbour. One swap! So the tiles go odd, then even, then odd. And the gap steps from dark to light, or back. Now bring it home. It's on its own colour again, so the number of slides is even. So the order of the tiles is even. But swapping fifteen and fourteen is one swap. That's odd. So it can't be done.",
          [T(560, 250, 'each slide: one swap', 2, 'ink', 22), T(560, 290, 'the gap changes colour', 5, 'ink', 22), T(560, 365, 'gap home $\\Rightarrow$ even', 7, 'lime', 27), T(560, 425, '$15 \\leftrightarrow 14$: odd', 9, 'rose', 27), T(560, 485, 'impossible', 11, 'rose', 30)],
          (g, q) => {
            const { K, C, at, on } = q, W = 'LLUURURDDD', u = at(2) < 0 ? 0 : at(4) < 0 ? cl(at(2) / .8) : at(6) < 0 ? 1 + 3 * cl(at(4) / Math.max(1, at(4) - at(5.6))) : 4 + 6 * cl(at(6) / 3.4), n = Math.floor(u + .02);
            if (at(9) > 0) { const k = on(9, .5); g.save(); g.globalAlpha *= 1 - k; board(g, K, 90, 118, 372, play(HOME, W, 10), false, 1); g.restore(); g.save(); g.globalAlpha *= k; board(g, K, 90, 118, 372, play(PRIZE, '', 0), true, 1); g.restore(); } else board(g, K, 90, 118, 372, play(HOME, W, u), false, on(1, 1.2));
            if (at(2) > 0) { q.say(`slides: ${n}`, 560, 145, C.gold, 32, 'left'); q.say(n % 2 ? 'odd' : 'even', 560, 195, n % 2 ? C.rose : C.lime, 32, 'left'); }
          }),
        { k: 'q', q: 'The gap is in its corner. Which start can you slide back into order?', qn: 'The gap is in its corner. Which of these can you slide back into order?',
          o: ['$1$ and $15$ swapped', '$1, 2, 3$ standing as $2, 3, 1$', '$1, 2, 3, 4$ standing as $2, 3, 4, 1$', '$1, 2$ swapped, $3, 4$ swapped, $5, 6$ swapped'], c: 1, a: '$2, 3, 1$: a cycle of three is even',
          w: ['A cycle of $3$ is $2$ swaps: even', 'A: one swap. C: a cycle of $4$ is $3$ swaps. D: three swaps', 'And every even order really can be reached: half of all of them'],
          an: "Two, three, one. A cycle of three is two swaps, so it's even. The others take one swap, three swaps, and three swaps, all odd. Every even order can be reached: about ten trillion positions. The other ten trillion, never." },
        { k: 'tip', oly: true, h: 'A hundred prisoners',
          p: 'Look for what no move can change, or for cycles. $100$ drawers hold the numbers $1$ to $100$, mixed. Each prisoner opens $50$. All must find their own number, or all lose. Plan: open your own drawer, then the one it names, and so on. They win if no cycle is longer than $50$: chance $1-\\left(\\tfrac1{51}+\\cdots+\\tfrac1{100}\\right) \\approx 31\\%$.',
          n: "A hundred drawers hold a hundred numbers, mixed. Each prisoner may open fifty, and everyone must find their own number, or they all lose. Guessing is hopeless. But the drawers are a shuffle! So open your own drawer, then the one whose number is inside, and keep going round your cycle. They all win if no cycle is longer than fifty. The chance is thirty one percent." },
        { k: 'xq', ctx: 'A machine shuffles eight cards. The card in place $1$ goes to place $5$, and $2\\to7$, $3\\to1$, $4\\to8$, $5\\to3$, $6\\to6$, $7\\to4$, $8\\to2$.', ctxn: 'A machine shuffles eight cards, always in the same way. Where each card goes is on the board.',
          fig: [{ t: 'strands', p: [4, 6, 0, 7, 2, 5, 3, 1], cx: 755, cy: 436, w: 350, hh: 124 }],
          parts: [
            { q: 'Write the shuffle in cycles.', qn: 'Write it in cycles.', m: 2,
              a: ['B1 $(1\\,5\\,3)$', 'B1 $(2\\,7\\,4\\,8)$, with $6$ staying'],
              an: 'Start at one: five, three, and back to one. Then two, seven, four, eight, and back. Six stays.' },
            { q: 'After how many shuffles are the cards first in order again?', qn: 'After how many shuffles are the cards back in order?', m: 2,
              a: ['M1 $\\mathrm{lcm}(3, 4)$', 'A1 $12$'], w: 'Adding the lengths gives $7$ and no marks.',
              an: "You need a multiple of three, and of four. So twelve." },
            { q: 'Show that ten swaps can never give this shuffle.', qn: 'Show that exactly ten swaps can never give this shuffle.', m: 3,
              a: ['M1 Cycles of $3$ and $4$: $2+3 = 5$ swaps', 'A1 so the shuffle is odd', 'B1 Ten swaps always make an even one, and no shuffle is both'],
              an: 'Two swaps and three swaps make five, so this shuffle is odd. Ten swaps always give an even one. Any ten at all.' },
            { q: 'Its repeats form a subgroup of all $40\\,320$. How many cosets?', qn: 'The repeats of this shuffle form a subgroup of all forty thousand three hundred and twenty shuffles. How many cosets does it have?', m: 2,
              a: ['M1 $|H| = 12$', 'A1 $40\\,320\\div12 = 3360$'],
              an: 'The subgroup has twelve elements, one for each repeat. Divide, and you get three thousand three hundred and sixty slices.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['A group: stay inside, brackets free, $e$, and undo', 'The right-hand move goes first, and order matters', 'Slices are equal: $|H|$ divides $|G|$', '$a^{p-1} \\equiv 1$: reduce the exponent by $p-1$', 'RSA: $ed = 1+k\\varphi$, whole laps and one step', 'Every swap flips odd and even'],
          at: [0, 1, 2, 3, 4, 5],
          n: "A group is moves you can combine and undo. The right-hand one goes first. Slices are equal, so sizes divide. Exponents run in laps of p minus one. RSA is whole laps and one step. And every swap flips odd and even. That's why a thousand dollars sat there, perfectly safe, behind two little tiles." },
      ] },
    ] });
})();
