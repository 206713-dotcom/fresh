// The Proof Toolkit, topic 3 — Tools for competitions. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: what to watch gold, the trouble rose, the second kind blue, results lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const shape = (g, p, fill, edge, lw) => { g.beginPath(); p.forEach((q, i) => i ? g.lineTo(q[0], q[1]) : g.moveTo(q[0], q[1])); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.stroke(); } };
  const PAL = ['#e8bd62', '#8cc8ff', '#f6a58a', '#9fe0b6', '#c9b4ff', '#e4eeb2'], LIGHT = 'rgba(240,244,232,.34)', DARK = '#1c4a3c';
  const box = (g, x, y, w, h, r, fill, edge, lw) => { g.beginPath(); g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2.4; g.stroke(); } };

  // the fifteen puzzle: the hole is 0; a walk is a list of squares the hole goes to
  const START = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 15, 14, 0];
  const WALK = (() => { let s = 77, h = 15, last = -1; const r = () => (s = (s * 16807) % 2147483647) / 2147483647, w = []; for (let i = 0; i < 90; i++) { const o = [h % 4 ? h - 1 : -1, h % 4 < 3 ? h + 1 : -1, h - 4, h + 4].filter(q => q >= 0 && q < 16 && q !== last), n = o[Math.floor(r() * o.length)]; last = h; h = n; w.push(h); } return w; })();
  const LOOPS = [14, 13, 9, 10, 11, 15, 11, 7, 6, 10, 14, 15];
  // the blocks after k slides (k may lie between two whole numbers)
  const puzzle = (g, q, x, y, s, walk, k, paint) => {
    const { C, say } = q, B = START.slice(); let h = 15; const n = Math.max(0, Math.min(walk.length, Math.floor(k))), f = ease(k - n); for (let i = 0; i < n; i++) { B[h] = B[walk[i]]; h = walk[i]; B[h] = 0; }
    box(g, x - 9, y - 9, 4 * s + 18, 4 * s + 18, 12, '#0c201a', C.dim, 3); if (paint > 0) for (let i = 0; i < 16; i++) { g.save(); g.globalAlpha *= paint; g.fillStyle = (Math.floor(i / 4) + i) % 2 ? '#2d6b57' : 'rgba(240,244,232,.8)'; g.fillRect(x + i % 4 * s, y + Math.floor(i / 4) * s, s, s); g.restore(); }
    const nx = n < walk.length ? walk[n] : -1, pad = mix(3, 11, cl(paint || 0)); B.forEach((v, i) => { if (!v) return; let X = x + i % 4 * s, Y = y + Math.floor(i / 4) * s; if (i === nx && f > 0) { X = mix(X, x + h % 4 * s, f); Y = mix(Y, y + Math.floor(h / 4) * s, f); } const hot = v > 13; box(g, X + pad, Y + pad, s - 2 * pad, s - 2 * pad, 10, hot ? C.rose : '#b98f45'); say(String(v), X + s / 2, Y + s / 2 + 2, '#14241e', 32); }); return [n, h];
  };

  const CUPS = [[1, 1, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 1, 1], [0, 0, 1, 1, 0, 0, 1], [1, 1, 0, 1, 1, 0, 1], [0, 0, 0, 0, 0, 0, 1]], UP = CUPS.map(c => c.reduce((a, b) => a + b, 0));
  const cup = (g, x, y, s, a, c) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.fillStyle = c; g.beginPath(); g.moveTo(-26, -36); g.lineTo(26, -36); g.lineTo(18, 36); g.lineTo(-18, 36); g.closePath(); g.fill(); g.fillStyle = 'rgba(10,25,20,.55)'; g.beginPath(); g.ellipse(0, -36, 26, 7, 0, 0, 7); g.fill(); g.strokeStyle = c; g.lineWidth = 3; g.stroke(); g.restore(); };
  // who meets whom on the island: each pair turns into the third colour
  const MEET = [[1, 2], [0, 2], [1, 2], [0, 1], [1, 2], [0, 2], [0, 1], [1, 2], [1, 2], [0, 2]];

  // the chessboard without two corners: as many dominoes as will fit (30), found by matching light squares to dark ones
  const OK = (r, c) => r >= 0 && c >= 0 && r < 8 && c < 8 && !(r === 0 && c === 0) && !(r === 7 && c === 7), WHO = {};
  const near = (r, c) => (((r + c) >> 1) % 2 ? [[0, 1], [1, 0], [0, -1], [-1, 0]] : [[1, 0], [0, 1], [-1, 0], [0, -1]]).map(d => [r + d[0], c + d[1]]).filter(q => OK(...q));
  const take = (r, c, seen) => near(r, c).some(([a, b]) => { const k = a * 8 + b; if (seen.has(k)) return false; seen.add(k); if (WHO[k] == null || take(Math.floor(WHO[k] / 8), WHO[k] % 8, seen)) { WHO[k] = r * 8 + c; return true; } return false; });
  for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (OK(r, c) && (r + c) % 2 === 0) take(r, c, new Set());
  const DOM = Object.entries(WHO).map(([k, v]) => [[Math.floor(v / 8), v % 8], [Math.floor(k / 8), k % 8]]).sort((a, b) => Math.min(a[0][0], a[1][0]) - Math.min(b[0][0], b[1][0]) || a[0][1] - b[0][1]);
  const LEFT = []; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) if (OK(r, c) && (r + c) % 2 && WHO[r * 8 + c] == null) LEFT.push([r, c]);

  // ten people, three enemies each, all in one room; somebody with two or more enemies there goes next door
  const ENE = []; for (let i = 0; i < 5; i++) ENE.push([i, (i + 1) % 5], [i, i + 5], [i + 5, (i + 2) % 5 + 5]);
  const foes = (R, p) => ENE.filter(e => e.includes(p) && R[e[0]] === R[e[1]]).length, ROOMS = [Array(10).fill(0)], MOVER = [];
  for (; ;) { const R = ROOMS[ROOMS.length - 1], p = [3, 8, 0, 6, 1, 7, 4, 5, 2, 9].find(i => foes(R, i) > 1); if (p == null) break; const Q = R.slice(); Q[p] = 1 - Q[p]; MOVER.push(p); ROOMS.push(Q); }
  const EP = ROOMS.map(R => ENE.filter(e => R[e[0]] === R[e[1]]).length);

  // houses and wells: uncross two paths at a time until none cross
  const RED = [[85, 150], [80, 335], [165, 480], [300, 135], [410, 475], [520, 290]], BLU = [[225, 240], [350, 290], [270, 420], [470, 190], [535, 430], [110, 245]];
  const crosses = (a, b, c, d) => { const s = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]); return s(a, b, c) * s(a, b, d) < 0 && s(c, d, a) * s(c, d, b) < 0; };
  const PAIR = [[0, 4, 1, 2, 5, 3]], SWAP = []; for (; ;) { const m = PAIR[PAIR.length - 1]; let f = null; for (let i = 0; i < 6 && !f; i++) for (let j = i + 1; j < 6 && !f; j++) if (crosses(RED[i], BLU[m[i]], RED[j], BLU[m[j]])) f = [i, j]; if (!f) break; const n = m.slice(); n[f[0]] = m[f[1]]; n[f[1]] = m[f[0]]; SWAP.push(f); PAIR.push(n); }
  const LEN = PAIR.map(m => m.reduce((s, b, i) => s + Math.hypot(RED[i][0] - BLU[b][0], RED[i][1] - BLU[b][1]), 0));

  const FOUR = [['gold', 'blue', 'rose', 'green'], ['blue', 'rose', 'green', 'gold'], ['rose', 'green', 'gold', 'blue'], ['green', 'gold', 'blue', 'rose']];
  const nums = (L, y, step, col, gap) => L.map((v, i) => S(T(748 + (i - (L.length - 1) / 2) * gap, y, `$${v}$`, null, col, 23, 'c'), step));

  BVL.add('oly-proof-t3', {
    title: 'Tools for competitions',
    intro: 'A thousand dollars for swapping two blocks, and nobody ever won it. Invariants, colourings, things that can only fall, the biggest and the smallest, and what to do when you have no idea at all.',
    chapters: [
      { t: 'A thousand dollars', sub: 'The prize nobody could win', s: [
        fx('Just swap two blocks',
          N('Fifteen sliding blocks in a frame, all in order, except that fourteen and fifteen have changed places.', "Slide them about until everything is in order, with the gap back in its corner.", 'The puzzle maker Sam Loyd offered a thousand dollars to anyone who could.', 'Nobody ever won, and nobody ever will.', "And it isn't because the puzzle is hard.", "It's because something in there never changes, and soon you'll know what."),
          [T(540, 185, 'wanted:', 1, 'dim', 21), T(540, 232, '$14$ and $15$ in order', 1.2, 'rose', 26), T(540, 320, '1000 dollars', 2, 'gold', 38), T(540, 415, 'winners: none', 3, 'ink', 26)],
          (g, q) => fade(g, q.on(0), () => puzzle(g, q, 75, 122, 94, WALK, q.at(1) / .36))),
        { k: 'pts', h: 'Five tools for your bag',
          p: ['Invariants: what never changes', 'Colourings: an invariant you paint on', 'Things that only fall, so they must stop', 'Extremes: take the biggest or the smallest', 'Small cases, when you have no idea'],
          n: N('You need tools for the problems that look impossible to start.', 'Here are five of them, and each one is a habit: a question to ask of an empty page.') },
      ] },

      { t: 'What never changes?', sub: 'Invariants', s: [
        fx('Seven cups',
          N('Seven cups stand upright.', 'In one move you turn over exactly four, whichever four you like.', 'Can you get all seven upside down?', 'Try it: three up, three again, five, one, so close!', 'But every number on that list is odd.', 'Say x of your four cups were up: you lose those, and gain the other four minus x.', "That's a change of four minus two x, always even.", 'So odd stays odd, and zero is even: impossible.', 'Something no move can change is called an invariant.'),
          [T(480, 325, 'cups up:', 3, 'dim', 21, 'c'), ...UP.map((u, i) => T(340 + i * 70, 370, `$${u}$`, i ? 3 + i * .19 : 3, 'gold', 32, 'c')), T(480, 425, 'change: $-x+(4-x) = 4-2x$', 5.3, 'ink', 24, 'c'), T(480, 485, 'always odd, so never $0$', 7, 'lime', 27, 'c')],
          (g, q) => {
            const { on, at, sec, C } = q, span = (sec(4) - sec(3)) / 4.4; let j = 0, f = 1; for (let i = 1; i < 5; i++) { const a = at(3) - (i - 1) * span - .1; if (a > 0) { j = i; f = cl(a / .7); } }
            for (let i = 0; i < 7; i++) { const A = CUPS[Math.max(0, j - 1)][i], B = CUPS[j][i], k = A === B ? 1 : ease(f), a = PI * (1 - mix(A, B, k)), lift = A === B ? 0 : Math.sin(PI * f) * 26; fade(g, on(i * .1, .5), () => cup(g, 165 + i * 105, 205 - lift, 1.05, a, B ? C.gold : C.blue)); }
          }),
        { k: 'calc', h: 'Rub out two', q: 'The numbers $1,2,\\dots,10$ are on a board. In one move you rub out two of them, $a$ and $b$, and write $|a-b|$. After nine moves one number is left. Can it be $0$?',
          qn: 'The numbers one to ten are on a board. In one move you rub out two of them, and write their difference. After nine moves, one number is left. Can it be zero?',
          fig: [...nums([10, 9, 8, 7, 6, 5, 4, 3, 2, 1], 160, 0, 'gold', 34).map(x => { delete x.step; return x; }), ...nums([1, 1, 1, 1, 1], 225, 3, 'ink', 68), ...nums([0, 0, 1], 290, 3, 'ink', 68), ...nums([0, 1], 355, 3, 'ink', 68), ...nums([1], 420, 3, 'lime', 68)],
          steps: [
            { s: 'Look at the sum of all the numbers', why: 'try the simplest quantity first', n: 'What might stay the same? Try the easiest thing you can compute: the sum.' },
            { s: '$a+b-|a-b| = 2\\min(a,b)$: an even change', why: 'the sum never switches between odd and even', n: 'You take away a plus b, and put back the difference. So the sum drops by twice the smaller one, and that is even.' },
            { s: 'Start: $1+2+\\dots+10 = 55$, odd. So the last number is odd, not $0$', why: '$0$ is even', n: 'It starts at fifty five, which is odd. So it is odd at the end as well, and zero is even. No.' },
            { s: 'Can it be $1$? Yes, here is a way', why: 'an example settles a "yes"', n: 'And one? The invariant allows it, but that is not a proof. This is: pair the neighbours, get five ones, and keep going down to a single one.' } ] },
        fx('Chameleons',
          N('An island has thirteen grey, fifteen brown and seventeen green chameleons.', 'When two of different colours meet, both turn into the third.', 'Could they all end up the same colour?', 'Watch the gap between two groups.', 'If one from each of them meets, the gap stays; otherwise it changes by three.', 'So each gap keeps its remainder when you divide by three, and here that remainder is always one.', 'But one colour means two empty groups, with a gap of zero.', 'So it never happens, however long you wait.'),
          [T(600, 135, 'gap', 3, 'dim', 20, 'c'), T(800, 135, 'remainder by $3$', 3, 'dim', 20, 'c'), T(600, 395, 'all one colour: gap $0$', 6, 'rose', 23), T(600, 450, 'remainder $1 \\ne 0$', 7, 'lime', 26)],
          (g, q) => {
            const { on, at, t, C, say } = q, N3 = [13, 15, 17], col = ['#a9b4b0', '#b98252', '#8fce7e'], n = Math.max(0, Math.min(MEET.length, Math.floor(at(1.3) / 1.9 + 0))), f = at(1.3) > 0 && n < MEET.length ? (at(1.3) % 1.9) / 1.9 : 0; for (let i = 0; i < n; i++) { const [a, b] = MEET[i], c = 3 - a - b; N3[a]--; N3[b]--; N3[c] += 2; }
            const X = [62, 222, 382], pos = (c, i) => [X[c] + i % 4 * 35, 440 - Math.floor(i / 4) * 40], liz = (x, y, c, z) => { g.save(); g.translate(x, y); g.scale(z || 1, z || 1); g.strokeStyle = c; g.lineWidth = 4; g.lineCap = 'round'; g.beginPath(); g.arc(-11, 3, 5, 0, 4.6); g.stroke(); g.fillStyle = c; g.beginPath(); g.ellipse(0, 0, 11, 8, 0, 0, 7); g.fill(); g.beginPath(); g.arc(9, -4, 6.5, 0, 7); g.fill(); g.fillStyle = '#0a1914'; g.beginPath(); g.arc(10.5, -5.5, 2.2, 0, 7); g.fill(); g.restore(); };
            const M = f > 0 ? MEET[n] : null; for (let c = 0; c < 3; c++) { for (let i = 0; i < N3[c] - (M && M.includes(c) ? 1 : 0); i++) { const p = pos(c, i); fade(g, on(c * .25, .8), () => liz(p[0], p[1], col[c])); } fade(g, on(c * .25), () => say(String(N3[c]), X[c] + 48, 492, col[c], 30)); }
            if (M) { const c = 3 - M[0] - M[1], mid = [(X[0] + X[2]) / 2 + 48, 165]; M.forEach((m, i) => { const a = pos(m, N3[m] - 1), b = pos(c, N3[c] + i), h = [mid[0] + (i ? 20 : -20), mid[1]], k = f < .45 ? ease(f / .45) : ease((f - .55) / .45), p = f < .5 ? [mix(a[0], h[0], k), mix(a[1], h[1], k)] : [mix(h[0], b[0], k), mix(h[1], b[1], k)]; liz(p[0], p[1], f < .5 ? col[m] : col[c], 1.25); }); }
            [[0, 1], [1, 2], [2, 0]].forEach(([a, b], i) => fade(g, on(3 + i * .2), () => { const y = 190 + i * 58, d = N3[a] - N3[b]; liz(540, y, col[a], 1.1); say('−', 566, y, C.ink, 24); liz(595, y, col[b], 1.1); say('= ' + String(d).replace('-', '−'), 670, y, C.ink, 26); fade(g, on(5), () => say(String(((d % 3) + 3) % 3), 800, y, C.lime, 30)); }));
          }),
        { k: 'tip', warn: true, h: 'An invariant can only say no', wrong: 'The remainders agree, so it can be done.',
          p: 'Different values: impossible, proved. Equal values: nothing proved yet. For a "yes" you must show how.',
          n: N('The classic mistake: the invariant agrees, so it must be possible.', 'No.', 'If the values differ, you have a proof.', 'If they agree, you have nothing yet.'), strikeAt: 1 },
        { k: 'q', q: 'Now there are $12$ grey, $15$ brown and $18$ green chameleons. Every gap has remainder $0$. What follows?', qn: 'Now there are twelve, fifteen and eighteen. Every gap has remainder zero. What follows?',
          o: ['They can become one colour', 'They cannot', 'Nothing yet: find a way to do it', 'Only green can win'], c: 2, a: 'Nothing yet. But there is a way',
          w: ['Equal values never prove "possible"', 'One brown meets one green: now $14$, $14$, $17$', 'Then the $14$ grey and $14$ brown meet in pairs, and all $45$ are green'],
          fig: [{ t: 'chart', x: 600, y: 170, w: 310, h: 230, vals: [12, 15, 18], max: 20, labels: ['grey', 'brown', 'green'], cols: ['dim', '#b98252', 'green'] }],
          an: "Nothing yet. Now you have to go and look. Let one brown meet one green, and you have fourteen, fourteen and seventeen. Then the two fourteens meet in pairs, and the whole island is green. So the answer to the puzzle is yes, but the example proved it, not the remainders." },
      ] },

      { t: 'Paint the board', sub: 'Colouring proofs', s: [
        fx('Two missing corners',
          N('Take a chessboard, and saw off two opposite corners.', 'Sixty two squares are left, so thirty one dominoes should do it.', 'Try it, and you will always be left with at least two squares.', 'Now look at the colours.', 'Each domino covers one light and one dark square, wherever you lay it.', 'The corners you cut were both light, so thirty light ones are left, and thirty two dark.', 'Thirty one dominoes need thirty one of each.', 'Impossible, in one line.'),
          [T(560, 150, '$62 = 31\\times2$', 1, 'ink', 25), T(560, 240, 'light: $30$', 5, 'ink', 27), T(560, 290, 'dark: $32$', 5.5, 'green', 27), T(560, 375, 'needed: $31$ and $31$', 6, 'gold', 25), T(560, 440, 'impossible', 7, 'lime', 28)],
          (g, q) => {
            const { on, at, sec, C } = q, s = 48, x = 90, y = 118; for (let r = 0; r < 8; r++) for (let c = 0; c < 8; c++) { const gone = !OK(r, c), k = gone ? 1 - on(.5) : 1; fade(g, on(0) * k, () => { g.fillStyle = (r + c) % 2 ? DARK : LIGHT; g.fillRect(x + c * s, y + r * s + (1 - k) * 30, s, s); }); if (gone) fade(g, on(.6), () => { g.strokeStyle = C.rose; g.lineWidth = 2; g.setLineDash([5, 5]); g.strokeRect(x + c * s + 3, y + r * s + 3, s - 6, s - 6); g.setLineDash([]); }); }
            g.strokeStyle = 'rgba(228,238,178,.3)'; g.lineWidth = 1; const see = 1 - on(3) * .62, n = at(1.3) / (sec(2.7) - sec(1.3)) * 30;
            DOM.forEach((d, i) => { const a = cl(n - i); if (a <= 0) return; const r = Math.min(d[0][0], d[1][0]), c = Math.min(d[0][1], d[1][1]), v = d[0][1] === d[1][1]; g.save(); g.globalAlpha *= a * see; box(g, x + c * s + 4, y + r * s + 4 - (1 - a) * 20, (v ? 1 : 2) * s - 8, (v ? 2 : 1) * s - 8, 9, PAL[(i * 5) % 6]); g.restore(); });
            LEFT.forEach(([r, c]) => fade(g, on(2.7) * (.55 + .45 * Math.sin(at(2.7) * 4)), () => { g.strokeStyle = C.red; g.lineWidth = 5; g.strokeRect(x + c * s + 3, y + r * s + 3, s - 6, s - 6); }));
            if (at(4) > 0 && at(5) < 0) { const i = Math.floor(at(4) / .8) * 7 % 30; DOM[i].forEach(([r, c]) => { g.fillStyle = (r + c) % 2 ? '#2f8a6d' : '#f0f4e8'; g.fillRect(x + c * s + 2, y + r * s + 2, s - 4, s - 4); }); const d = DOM[i], r = Math.min(d[0][0], d[1][0]), c = Math.min(d[0][1], d[1][1]), v = d[0][1] === d[1][1]; box(g, x + c * s, y + r * s, (v ? 1 : 2) * s, (v ? 2 : 1) * s, 9, null, C.gold, 5); }
          }),
        { k: 'calc', h: 'When two colours are not enough', q: 'Can a $10\\times10$ board be covered by straight $1\\times4$ tiles?',
          qn: 'Can a ten by ten board be covered by straight tiles, one by four?',
          fig: [{ t: 'board', cx: 755, cy: 262, n: 10, s: 33 }, S({ t: 'board', cx: 755, cy: 262, n: 10, s: 33, chess: 1 }, 0), S({ t: 'rect', x: 590, y: 97, w: 330, h: 330, col: '#10271f', fill: '#10271f' }, 1), S({ t: 'board', cx: 755, cy: 262, n: 10, s: 33, cols: FOUR, tiles: [{ cells: [[2, 1], [2, 2], [2, 3], [2, 4]], col: 'ink' }, { cells: [[4, 7], [5, 7], [6, 7], [7, 7]], col: 'ink' }] }, 1), ...['gold', 'blue', 'rose', 'green'].map((c, i) => S(T(635 + i * 80, 458, `$${[25, 26, 25, 24][i]}$`, null, c, 27, 'c'), 2))],
          steps: [
            { s: 'Area: $100 = 25\\times4$. Chessboard: each tile takes $2+2$, and there are $50+50$', why: 'no contradiction, and no proof either', n: 'The area is fine, twenty five tiles. Chessboard colours? Each tile takes two and two, and there are fifty of each. Fine again. So two colours see nothing wrong.' },
            { s: 'Use four colours: square $(r,c)$ gets $(r+c)\\bmod4$', why: 'now every tile takes one of each', n: 'So choose colours to suit the tile. Four of them, along the diagonals. Now each tile covers one of each colour, whichever way it lies.' },
            { s: 'Count them: $25,\\;26,\\;25,\\;24$', why: 'second colour: diagonals of $2+6+10+6+2$', n: 'Twenty five tiles would need twenty five of each. Count the board. The blue diagonals have two, six, ten, six and two squares: twenty six.' },
            { s: '$26\\ne25$, so it is impossible', why: 'one colour out is enough', n: 'One too many, and the covering is dead. Two colours saw nothing, four colours saw it at once.' } ] },
        { k: 'q', q: 'Can a $10\\times10$ board be covered by $25$ T-shapes of four squares?', qn: 'Can a ten by ten board be covered by twenty five T shapes, each of four squares?',
          o: ['Yes, $100 = 25\\times4$', 'No: a T never fits into corners', 'No: $25$ odd numbers have an odd sum, and $50$ is even', 'No: each T takes $2$ light and $2$ dark'], c: 2, a: 'No. Each T covers $3+1$ colours',
          w: ['On a chessboard a T covers $3$ or $1$ light squares: odd', '$25$ odd numbers add up to something odd, but there are $50$ light squares', 'Corners are no problem: four Ts cover a $4\\times4$ board'],
          fig: [{ t: 'board', cx: 755, cy: 290, n: 6, s: 52, chess: 1, tiles: [{ cells: [[1, 0], [1, 1], [1, 2], [2, 1]], col: 'gold' }, { cells: [[2, 4], [3, 4], [4, 4], [3, 3]], col: 'blue' }] }],
          an: 'No. Back to two colours. A T covers three of one and one of the other, so the number of light squares under it is odd. Twenty five odd numbers add up to an odd number, but the board has fifty light squares. Corners are no excuse: four Ts cover a four by four board perfectly.' },
      ] },

      { t: 'It has to stop', sub: 'Quantities that only fall', s: [
        fx('Two rooms',
          N('Some things do change, but only ever one way.', 'Ten people, and each has three enemies.', 'Put them in two rooms so that nobody has more than one enemy in their own room.', 'Start badly, with everyone together.', 'Now send anyone with two or more enemies in their room next door.', 'Count the enemy pairs that share a room: each move loses at least two, and gains at most one.', "So the count falls each time, and a whole number can't fall for ever.", "It stops, and it can only stop when you've won."),
          [T(480, 490, 'shared enemy pairs:', 3, 'ink', 23, 'r'), T(630, 490, 'down, and down', 6, 'lime', 23)],
          (g, q) => {
            const { on, at, sec, C, say } = q, per = (sec(7) - sec(4.4)) / MOVER.length, k = Math.max(0, at(4.4) / per), n = Math.min(MOVER.length, Math.floor(k)), f = n < MOVER.length ? ease((k - n) / .6) : 0, R = ROOMS[n];
            [60, 490].forEach((x, i) => fade(g, on(i * .2), () => box(g, x, 108, 410, 345, 14, 'rgba(240,244,232,.05)', C.dim, 3)));
            const P = i => { const a = -PI / 2 + (i % 5) * 2 * PI / 5, r = i < 5 ? 140 : 66, room = R[i] + (i === MOVER[n] ? (1 - 2 * R[i]) * f : 0); return [265 + 430 * room + r * Math.cos(a), 290 + r * Math.sin(a)]; }, pts = Array.from({ length: 10 }, (_, i) => P(i));
            ENE.forEach(([a, b]) => fade(g, on(1.4), () => { const same = R[a] === R[b] && !((a === MOVER[n] || b === MOVER[n]) && f > .5); g.save(); g.globalAlpha *= same ? 1 : .16; q.line(g, ...pts[a], ...pts[b], same ? C.red : C.dim, same ? 4.4 : 2); g.restore(); }));
            pts.forEach((p, i) => fade(g, on(.7 + i * .05, .5), () => { const hot = i === MOVER[n] && k > 0; g.fillStyle = hot ? C.gold : '#14382f'; g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); g.arc(p[0], p[1], 19, 0, 7); g.fill(); g.stroke(); g.fillStyle = hot ? '#14241e' : C.gold2; g.beginPath(); g.arc(p[0], p[1] - 5, 5, 0, 7); g.fill(); g.beginPath(); g.arc(p[0], p[1] + 11, 9, PI, 0); g.closePath(); g.fill(); }));
            fade(g, on(3), () => say(String(EP[f > .5 ? n + 1 : n]), 530, 490, n === MOVER.length ? C.lime : C.gold, 42));
          }),
        { k: 'q', q: 'With $20$ people, $17$ enemy pairs share a room at the start. At most how many moves can there be?', qn: 'With twenty people, seventeen enemy pairs share a room at the start. At most how many moves can there be?',
          o: ['$17$', '$20$', '$34$', 'There is no limit'], c: 0, a: 'At most $17$',
          w: ['Each move lowers the count by at least $1$, and it cannot go below $0$', '$20$ counts people, but a person may move more than once', '"No limit" would need a whole number that falls for ever'],
          fig: [{ t: 'rect', x: 590, y: 170, w: 155, h: 220, col: 'dim' }, { t: 'rect', x: 765, y: 170, w: 155, h: 220, col: 'dim' }, { t: 'people', x: 618, y: 208, n: 12, per: 4, gap: 33, size: 26, mark: 0, off: '#f5dca2' }, { t: 'people', x: 810, y: 208, n: 8, per: 3, gap: 33, size: 26, mark: 0, off: '#f5dca2' }, T(755, 428, '$17$ shared pairs', null, 'rose', 23, 'c')],
          an: 'Seventeen. Each move takes the count down by at least one, and it cannot go below zero. The number of people is a red herring, because someone may move twice. A quantity that only falls gives you the stop, and a limit on the time as well.' },
      ] },

      { t: 'Look at the smallest', sub: 'The extremal principle', s: [
        fx('Houses and wells',
          N('Six houses, six wells, and each house gets a straight path to its own well.', 'Can you always avoid crossings?', 'Suppose two paths cross.', 'Swap the partners, and by the triangle inequality the new pair is shorter.', 'So uncross, and uncross, and the total keeps falling.', 'Or say it in one breath: take the pairing with the smallest total length.', "If that had a crossing, you could make it shorter, and you can't beat the smallest.", 'So it has none.'),
          [T(600, 400, 'total length', 4, 'dim', 21), T(600, 455, 'smallest: no crossings', 7, 'lime', 24)],
          (g, q) => {
            const { on, at, sec, C, dot, say } = q, per = (sec(5.6) - sec(4)) / SWAP.length, k = Math.max(0, at(4) / per), n = Math.min(SWAP.length, Math.floor(k)), f = n < SWAP.length ? ease((k - n) * 1.6) : 0, m = PAIR[n], M = PAIR[Math.min(SWAP.length, n + 1)], sw = SWAP[n] || [];
            RED.forEach((p, i) => { const hot = sw.includes(i) && at(2) > 0, a = BLU[m[i]], b = BLU[M[i]], e = on(.4 + i * .08, .7), X = mix(a[0], b[0], f), Y = mix(a[1], b[1], f); if (e > 0) q.line(g, p[0], p[1], mix(p[0], X, e), mix(p[1], Y, e), hot ? C.gold : C.dim, hot ? 5 : 3); });
            RED.forEach((p, i) => fade(g, on(i * .05, .5), () => { g.fillStyle = C.rose; g.fillRect(p[0] - 12, p[1] - 7, 24, 19); g.beginPath(); g.moveTo(p[0] - 17, p[1] - 6); g.lineTo(p[0], p[1] - 22); g.lineTo(p[0] + 17, p[1] - 6); g.closePath(); g.fill(); })); BLU.forEach((p, i) => fade(g, on(.3 + i * .05, .5), () => { dot(g, p[0], p[1], 13, C.blue); dot(g, p[0], p[1], 6, '#10271f'); }));
            const A = [650, 160], B = [870, 300], D = [650, 300], E = [870, 160]; fade(g, on(2), () => { const o = mix(1, .35, on(3)); g.save(); g.globalAlpha *= o; q.line(g, ...A, ...B, C.ink, 4); q.line(g, ...D, ...E, C.ink, 4); g.restore(); const z = on(3.2, 1.2); if (z > 0) { q.line(g, ...A, mix(A[0], E[0], z), A[1], C.gold, 5); q.line(g, ...D, mix(D[0], B[0], z), D[1], C.gold, 5); } dot(g, 760, 230, 7, C.ink); [A, D].forEach(p => dot(g, ...p, 11, C.rose)); [B, E].forEach(p => dot(g, ...p, 11, C.blue)); });
            fade(g, on(3.6), () => say('shorter', 760, 340, C.gold, 22)); fade(g, on(4), () => say(String(Math.round(mix(LEN[n], LEN[Math.min(SWAP.length, n + 1)], f) / 10)), 840, 400, C.gold, 34));
          }),
        fx('A line through exactly two',
          N('Some points, not all on one line.', 'Prove that some line passes through exactly two of them.', 'Of all the lines through two or more, take the one with the smallest gap to a point off it.', 'Suppose that line held three points.', 'Then two of them, A and B, lie on the same side of the foot, F.', 'Draw the line from P to B.', 'A is closer to it than P was to the first one.', 'But nothing beats the smallest gap, so that line holds only two.', 'The question had waited about forty years for this.'),
          [T(640, 150, 'smallest gap: $PF$', 2.4, 'gold', 23), T(640, 210, 'yet $A$ is nearer', 6, 'rose', 23), T(640, 270, 'contradiction', 7, 'lime', 27)],
          (g, q) => {
            const { on, at, C, dot, say } = q, P = [300, 150], F = [300, 430], A = [400, 430], B = [590, 430], D = [120, 430], ux = B[0] - P[0], uy = B[1] - P[1], L = Math.hypot(ux, uy), w = ((A[0] - P[0]) * ux + (A[1] - P[1]) * uy) / L / L, G = [P[0] + ux * w, P[1] + uy * w], seg = (a, b, k, c, lw, d) => { if (k > 0) q.line(g, a[0], a[1], mix(a[0], b[0], k), mix(a[1], b[1], k), c, lw, d); };
            seg([60, 430], [700, 430], on(2, 1.2), C.lime, 4); seg(P, F, on(2.5), C.gold, 5, [10, 8]); seg([P[0] - ux * .12, P[1] - uy * .12], [B[0] + ux * .16, B[1] + uy * .16], on(5), C.blue, 4); seg(A, G, on(6), C.rose, 7); if (at(6) > 1 && at(7) < 0) fade(g, .5 + .5 * Math.sin(at(6) * 5), () => { q.line(g, ...A, ...G, C.ink, 3); });
            const Z = [[200, 250], [470, 205], [130, 330]]; Z.forEach((p, i) => fade(g, on(.2 + i * .1) * mix(1, .35, on(3)), () => dot(g, ...p, 9, C.dim))); fade(g, on(0), () => dot(g, ...P, 11, C.gold)); [[A, 0], [B, .1], [D, .2]].forEach(([p, d]) => fade(g, on(.3 + d), () => dot(g, ...p, 11, at(3) > 0 ? C.rose : C.gold))); fade(g, on(2.4), () => say('P', P[0] + 4, P[1] - 28, C.gold, 26)); fade(g, on(4), () => { say('A', A[0], 466, C.rose, 26); say('B', B[0], 466, C.rose, 26); say('F', F[0], 466, C.ink, 26); dot(g, ...F, 6, C.ink); });
          }),
        { k: 'calc', h: 'No way down', q: 'Prove that $x^2+y^2 = 3z^2$ has no solution in positive whole numbers.',
          qn: 'Prove that x squared plus y squared equals three z squared has no solution in positive whole numbers.',
          fig: [T(600, 130, '$n$', null, 'dim', 21, 'c'), T(600, 178, '$n^2$', null, 'dim', 21, 'c'), T(745, 88, 'remainders by $3$', null, 'dim', 19, 'c'), ...[[0, 0], [1, 1], [2, 1]].flatMap(([a, b], i) => [T(680 + i * 80, 130, `$${a}$`, null, 'ink', 25, 'c'), T(680 + i * 80, 178, `$${b}$`, null, 'gold', 25, 'c')]), ...[0, 1, 2, 3].flatMap(i => [S({ t: 'rect', x: 590 + i * 80, y: 250 + i * 55, w: 76, h: 200 - i * 55, col: 'blue', fill: 'rgba(140,200,255,.25)' }, 3), S(T(628 + i * 80, 275 + i * 55, ['$z$', '$z/3$', '$z/9$', '…'][i], null, 'ink', 20, 'c'), 3)])],
          steps: [
            { s: 'Suppose there is one. Take a solution with the smallest $z$', why: 'positive whole numbers always have a smallest', n: 'Suppose there is a solution. Then take the one with the smallest z. Whole numbers let you do that.' },
            { s: 'Squares leave $0$ or $1$. So $3\\mid x^2+y^2$ forces $x = 3a$, $y = 3b$', why: '$0+1$ and $1+1$ are not multiples of $3$', n: 'Divided by three, a square leaves zero or one. The right side is a multiple of three, and only zero plus zero gives that. So x and y are both multiples of three.' },
            { s: '$9a^2+9b^2 = 3z^2$, so $z^2 = 3(a^2+b^2)$ and $z = 3c$', why: 'put them in, and divide by $3$', n: 'Put them in and divide by three. Now z squared is a multiple of three, so z is too. Call it three c.' },
            { s: '$a^2+b^2 = 3c^2$ with $c<z$: a smaller solution', why: 'contradiction: $z$ was the smallest', n: "Divide once more, and you have the same equation with a smaller z. But yours was the smallest. Fermat called it infinite descent: you can't walk down the whole numbers for ever." } ] },
        { k: 'q', q: '$100$ numbers stand in a circle, and each is the average of its two neighbours. One of them is $7$. What is their sum?', qn: 'A hundred numbers stand in a circle, and each is the average of its two neighbours. One of them is seven. What is their sum?',
          o: ['$0$', '$7$', '$700$', 'You cannot tell'], c: 2, a: 'All are equal, so $700$',
          w: ['Look at the largest, $M$. Its neighbours average $M$, and neither is bigger, so both are $M$', 'Go round: every number is $M$, and so $M = 7$', '"Cannot tell" imagines waves, but a wave has a top'],
          fig: Array.from({ length: 20 }, (_, i) => ({ t: 'circle', x: 755 + 145 * Math.cos(i * PI / 10), y: 300 + 145 * Math.sin(i * PI / 10), r: 11, col: 'gold', fill: i === 15 ? 'gold' : undefined })).concat([T(755, 192, '$7$', null, 'gold', 26, 'c')]),
          an: 'Seven hundred. Look at the largest one. Its neighbours average to it, and neither of them is bigger, so both are equal to it. Then so are theirs, all the way round. If you said you cannot tell, you were picturing waves, but a wave has a top, and the top is where it breaks.' },
      ] },

      { t: 'No idea? Start small', sub: 'Finding a proof', s: [
        fx('A hundred lockers',
          N('A corridor has a hundred shut lockers.', 'Student one changes every locker, student two every second one, student three every third, and so on, up to a hundred.', 'Which ones are open at the end?', "If you have no idea, don't stare at a hundred.", 'Do ten by hand: one, four and nine stay open.', 'The squares!', 'Now ask why: locker n changes once for each divisor, and divisors come in pairs.', 'Twelve has three pairs, so it ends shut.', 'But in thirty six, six is its own partner, so the count is odd.'),
          [T(560, 205, '$1,\\;4,\\;9,\\;\\dots$', 4, 'gold', 30), T(560, 300, '$12$:', 7, 'ink', 24), T(625, 300, '$1\\cdot12\\;\\;2\\cdot6\\;\\;3\\cdot4$', 7.2, 'ink', 23), T(560, 360, '$36$:', 8, 'gold', 24), T(625, 360, '$1\\cdot36\\;\\;2\\cdot18\\;\\;3\\cdot12$', 8.1, 'ink', 23), T(625, 405, '$4\\cdot9\\;\\;\\;6\\cdot6$', 8.4, 'gold', 23), T(560, 465, 'open: the ten squares', 8.7, 'lime', 24)],
          (g, q) => {
            const { on, at, sec, C, say } = q, p = cl(at(1) / (sec(2.6) - sec(1))), st = p <= 0 ? 0 : Math.max(1, Math.round(100 * Math.pow(p, 2.6))), ten = at(3) > 0 && at(5) < 0 ? cl(at(3) * 2) : 0;
            for (let i = 1; i <= 100; i++) { let o = 0; for (let k = 1; k <= st; k++) if (i % k === 0) o ^= 1; const x = 75 + (i - 1) % 10 * 43, y = 106 + Math.floor((i - 1) / 10) * 39.5; g.save(); g.globalAlpha *= on(0) * (ten && i > 10 ? mix(1, .2, ten) : 1); box(g, x, y, 38, 36, 5, o ? C.gold : '#234a3f', o ? C.gold2 : 'rgba(228,238,178,.3)', 1.6); say(String(i), x + 19, y + 19, o ? '#14241e' : C.dim, 15); g.restore(); if (at(1) > 0 && p < 1 && i % st === 0) { g.strokeStyle = C.ink; g.lineWidth = 2.4; g.strokeRect(x, y, 38, 36); } }
            fade(g, on(1), () => { say('student ' + st, 560, 140, C.ink, 25, 'left'); });
          }),
        { k: 'q', q: 'The same game with $1000$ lockers and $1000$ students. How many lockers are open at the end?', qn: 'The same game with a thousand lockers and a thousand students. How many are open at the end?',
          o: ['$10$', '$31$', '$32$', '$100$'], c: 1, a: '$31$',
          w: ['Open lockers are squares: $31^2 = 961$, and $32^2 = 1024$ is too big', '$32$ rounds $\\sqrt{1000} = 31.6$ up', '$100$ scales the old answer by ten, but squares thin out'],
          fig: [{ t: 'graph', x: 620, y: 170, w: 290, h: 240, xr: [0, 1000], yr: [0, 35], fns: [{ f: 'sqrt(x)', col: 'gold' }], xt: [[100, '100'], [1000, '1000']], yt: [[10, '10']], guides: [{ x: 100, y1: 10 }] }, T(765, 462, 'lockers', null, 'dim', 19, 'c'), T(625, 145, 'squares', null, 'dim', 19, 'c')],
          an: 'Thirty one. Count the squares up to a thousand. Thirty one squared is nine hundred and sixty one, and thirty two squared is already past a thousand. A hundred comes from scaling up the old answer, but squares get rarer as you go.' },
      ] },

      { t: 'Why Loyd kept his money', sub: 'Two tools at once', s: [
        fx('Watch the hole',
          N('Back to the thousand dollars.', 'Paint the frame like a chessboard, and watch the hole.', 'Each slide moves it onto the other colour.', 'At the end it must be back in its corner, so the number of slides is even.', 'And every slide is a swap: the hole with one block.', 'So an even number of swaps would have to add up to one single swap, fourteen with fifteen.', 'But a swap always turns even into odd, or odd into even.', 'Even is not odd, and the money was never in danger.'),
          [T(530, 260, 'hole at home: even', 3, 'gold', 24), T(530, 325, 'each slide $=$ one swap', 4, 'ink', 24), T(530, 390, 'wanted: $1$ swap, odd', 5, 'rose', 24), T(530, 460, 'even $\\ne$ odd', 7, 'lime', 30)],
          (g, q) => {
            const { on, at, sec, C, say } = q, W = [...LOOPS, ...LOOPS], k = cl(at(2) / (sec(4.9) - sec(2))) * W.length, r = puzzle(g, q, 75, 122, 94, W, k, on(1)); fade(g, on(2), () => { const light = (Math.floor(r[1] / 4) + r[1]) % 2 === 0; say('slides: ' + r[0], 530, 140, C.ink, 28, 'left'); say('hole on ' + (light ? 'light' : 'dark'), 530, 190, light ? C.ink : C.green, 24, 'left'); });
            if (at(1) > 0) { g.save(); g.globalAlpha *= on(1.5) * (.6 + .4 * Math.sin(at(1) * 5)); g.strokeStyle = C.gold; g.lineWidth = 5; const f = k >= W.length ? 0 : ease(k - Math.floor(k)), a = r[1], b = k >= W.length ? a : W[Math.floor(k)], X = mix(a % 4, b % 4, f), Y = mix(Math.floor(a / 4), Math.floor(b / 4), f); g.strokeRect(75 + X * 94 + 5, 122 + Y * 94 + 5, 84, 84); g.restore(); }
          }),
        { k: 'tip', oly: true, h: 'Why a swap changes the parity',
          p: 'Count the pairs in the wrong order. Swapping two neighbours changes that count by exactly $1$. Swapping two things $d$ places apart takes $2d-1$ neighbour swaps: an odd number. So every swap flips odd and even.',
          n: N('That last step deserves a proof.', 'Write the blocks in a row, and count the pairs in the wrong order.', 'Swap two neighbours, and the count changes by exactly one.', 'Swap two things d places apart, and that is two d minus one neighbour swaps, which is odd.', 'So every swap flips the parity.') },
      ] },

      { t: 'Write it so they believe you', sub: 'Three short problems', s: [
        { k: 'tip', h: 'Name the tool in line one',
          p: '"Let $u$ be the number of cups that stand up. Every move changes $u$ by an even number." Then the start, the target, and the conclusion.',
          n: N('In a competition, name your tool in the first line.', 'Let u be the number of cups that stand up, and each move changes u by an even number.', 'Then the start, the target, and you are done in three lines.', 'And never write obviously at the place where the idea is.') },
        { k: 'xq', ctx: 'Three short problems. In each one, say which quantity, colouring or pairing you use.',
          ctxn: 'Three short problems. In each one, say which quantity, colouring or pairing you use.',
          parts: [
            { q: 'Nine coins show heads. A move turns over exactly two. Prove that they can never all show tails.', qn: 'Nine coins show heads. A move turns over exactly two. Prove that they can never all show tails.', m: 3,
              a: ['M1 The number of heads changes by $-2$, $0$ or $+2$', 'A1 It starts at $9$, so it is always odd', 'A1 All tails means $0$ heads, which is even: impossible'],
              an: 'The number of heads changes by two, or not at all. It starts at nine, so it stays odd. All tails is zero, which is even. Three lines, three marks.' },
            { q: 'A $5\\times5$ classroom is full. Everybody must move to a desk in front, behind, left or right. Is it possible?', qn: 'A five by five classroom is full. Everybody must move one desk: front, back, left or right. Is it possible?', m: 4,
              a: ['M1 Colour the desks like a chessboard', 'B1 $13$ dark and $12$ light', 'M1 Every student changes colour', 'A1 $13$ students need $12$ light desks: impossible'],
              an: 'Colour it like a chessboard: thirteen dark desks, twelve light. Every student changes colour, so thirteen students need thirteen light desks. There are twelve. Impossible.' },
            { q: '$12$ people sit round a table. Each has a whole number, and the numbers add up to $100$. Prove that two neighbours add up to at least $17$.', qn: 'Twelve people sit round a table. Each has a whole number, and the numbers add up to a hundred. Prove that two neighbours add up to at least seventeen.', m: 4,
              a: ['M1 Pair them: $(a_1,a_2),(a_3,a_4),\\dots,(a_{11},a_{12})$', 'B1 Six pairs of neighbours, and their sums add up to $100$', 'M1 If every pair made at most $16$, the total would be at most $96$', 'A1 $96<100$, so some pair makes at least $17$'],
              w: '"On average" is not enough: the pairs must be neighbours.',
              an: 'Cut the circle into six pairs of neighbours. Together they make a hundred. If each pair made sixteen at most, the total would be ninety six at most. Too little, so some pair makes seventeen. Saying on average earns nothing until you name the pairs.' } ] },
        { k: 'sum', p: ['Invariant: start and target differ, so impossible', 'A colouring is an invariant you paint on: make every tile count the same', 'A whole number that only falls must stop', 'Take the biggest or the smallest, and use that nothing beats it', 'No idea: try small cases, then ask why'],
          n: N('So, an empty page.', 'Ask what never changes, and try odd and even first.', 'Ask how to paint it.', 'Ask what only falls.', 'Look at the biggest, the smallest, the closest.', 'And if nothing comes, do the case of ten by hand.', 'The lectures add working backwards, symmetry games and water balloons.'), at: [1, 2, 3, 4, 5] },
      ] },
    ],
  });
})();
