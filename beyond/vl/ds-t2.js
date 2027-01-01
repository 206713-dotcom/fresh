// Algorithms and data structures, topic 2 — Where to put things. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the item in question gold, answers and good lime, what fails or costs rose, places and structure blue.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .7)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', BOX = 'rgba(10,25,20,.7)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const disc = (g, q, x, y, s, c, r, full) => { r = r || 26; q.K.dot(g, x, y, r, full ? q.K.col(c) : DISC); g.save(); g.strokeStyle = q.K.col(c); g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); q.say(s, x, y + 1, full ? INK : q.C.ink, r * .86); };
  const box = (g, q, x, y, w, h, s, c, full, px) => { g.save(); g.fillStyle = full ? q.K.col(c) : BOX; g.fillRect(x, y, w, h); g.strokeStyle = q.K.col(c); g.lineWidth = 2.4; g.strokeRect(x, y, w, h); g.restore(); if (s != null) q.say(s, x + w / 2, y + h / 2 + 1, full ? INK : q.C.ink, px || h * .46); };
  const link = (g, q, a, b, c, k, r, w) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; r = r == null ? 26 : r; if (L < 2 * r || k <= 0) return; const x1 = a[0] + ux * r, y1 = a[1] + uy * r, x2 = b[0] - ux * r, y2 = b[1] - uy * r; q.K.line(g, x1, y1, mix(x1, x2, k), mix(y1, y2, k), q.K.col(c || 'dim'), w || 2.4); };
  const along = (P, u) => { u = cl(u, 0, P.length - 1); const i = Math.min(P.length - 2, Math.floor(u)), f = ease(u - i); return [mix(P[i][0], P[i + 1][0], f), mix(P[i][1], P[i + 1][1], f)]; };

  /* ---------- doubling: what each of 32 appends costs, and who shares the copies ---------- */
  const COPY = { 2: 1, 3: 2, 5: 4, 9: 8, 17: 16 }, SHARE = [];   // append number -> items copied; the copy of size k is paid by the k/2 appends before it, two each
  Object.entries(COPY).forEach(([a, k]) => { a = +a; for (let j = 0; j < k; j++) SHARE.push({ a, j, to: k === 1 ? 1 : a - 1 - Math.floor(j / 2), h: k === 1 ? 1 : 1 + j % 2 }); });

  /* ---------- the birthday table: a fixed run of random places, the first collision at the 23rd key ---------- */
  const DROPS = (() => { let x = 24; return Array.from({ length: 23 }, () => { x = x * 16807 % 2147483647; return Math.floor(x / 2147483647 * 365); }); })();

  /* ---------- trees ---------- */
  const TREE = { 8: [480, 145], 3: [290, 225], 10: [670, 225], 1: [170, 305], 6: [400, 305], 14: [800, 305], 4: [345, 385] }, UP = { 3: 8, 10: 8, 1: 3, 6: 3, 14: 10, 4: 6 };
  const route = k => { const p = [TREE[k]]; for (let a = UP[k]; a; a = UP[a]) p.unshift(TREE[a]); return p; };
  const HP = [[480, 140], [320, 225], [640, 225], [240, 310], [400, 310], [560, 310]];
  // little trees beside a worked example
  const small = (step, nodes, links, hot) => [...links.map(([a, b]) => S({ t: 'line', x1: nodes[a][0], y1: nodes[a][1], x2: nodes[b][0], y2: nodes[b][1], col: 'dim' }, step)), ...Object.entries(nodes).flatMap(([k, [x, y]]) => [S({ t: 'circle', x, y, r: 19, fill: DISC, col: hot && hot.includes(+k) ? 'rose' : 'gold' }, step), S(T(x, y, String(k), null, 'ink', 18, 'c'), step)])];

  BVL.add('ds-t2', {
    title: 'Where to put things: arrays, hash tables, trees and heaps',
    intro: 'The same million names, kept in three ways: half a million looks, twenty, or one. Every way of keeping data is a bargain, and choosing the right one is often the whole trick.',
    chapters: [
      { t: 'One name in a million', sub: 'Same names, same computer', s: [
        fx('Find Nora',
          "Here are a million names, kept in three ways. Same names, same computer. Find Nora. In the first box they're in any order, so start at the front, and look, and look. On an average day, that's half a million looks. The second box is sorted. Look in the middle, throw half away, and look again. Twenty looks. And the third? One. It did a small sum with her name, and the answer was the place.",
          [T(56, 172, 'any order', 0.3, 'ink', 21), T(56, 302, 'sorted', 0.5, 'ink', 21), T(56, 432, 'hash table', 0.7, 'ink', 21)],
          (g, q) => {
            const { K, C, at, on } = q, X = 222, W = 500, P = p => X + W * p, Y = [145, 275, 405];
            Y.forEach((y, i) => fade(g, on(.3 + .2 * i), () => { box(g, q, X, y, W, 54, null, 'dim'); for (let j = 1; j < 100; j++) K.line(g, X + j * 5, y + 8, X + j * 5, y + 46, 'rgba(228,238,178,.16)', 1.2); }));
            const a = cl(at(3) / 7) * .5, b = at(3) > 0; if (b) { g.fillStyle = 'rgba(246,165,138,.35)'; g.fillRect(X, 145, W * a, 54); K.line(g, P(a), 136, P(a), 208, C.gold, 4); q.say(Math.round(a * 1e6).toLocaleString('en'), 904, 166, C.rose, 30, 'right'); q.say('looks', 904, 196, C.dim, 18, 'right'); }
            const n = at(6) > 0 ? Math.min(20, Math.floor(at(6) / .26) + 1) : 0; if (n) { let lo = 0, hi = 1; const M = .372; let m = .5; for (let i = 0; i < n; i++) { m = (lo + hi) / 2; if (M < m) hi = m; else lo = m; } g.fillStyle = 'rgba(10,25,20,.75)'; g.fillRect(X, 275, W * lo, 54); g.fillRect(P(hi), 275, W * (1 - hi), 54); g.fillStyle = 'rgba(232,189,98,.4)'; g.fillRect(P(lo), 275, Math.max(3, W * (hi - lo)), 54); K.line(g, P(m), 266, P(m), 338, C.gold, 4); q.say(String(n), 904, 296, C.gold, 30, 'right'); q.say(n > 1 ? 'looks' : 'look', 904, 326, C.dim, 18, 'right'); }
            const j = on(9, .5); if (j > 0) { K.arrow(g, P(.713), 356, P(.713), 356 + 46 * j, C.lime, 4); g.fillStyle = C.lime; g.globalAlpha = j; g.fillRect(P(.713) - 3, 409, 6, 46); g.globalAlpha = 1; q.say('1', 904, 426, C.lime, 30, 'right'); q.say('look', 904, 456, C.dim, 18, 'right'); }
            fade(g, on(10), () => q.say('sum(Nora) = 713 004', P(.713) - 18, 376, C.lime, 21, 'right'));
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Say what an array, a list, a stack and a queue are each good at', 'Fill and search a hash table by hand', 'Build a search tree, and repair one that leans', 'Take the smallest out of a heap', 'Choose the right one for a job, and say why'],
          n: "Every way of keeping things makes some jobs cheap and others dear. By the end you'll know the bargains, and which one to take." },
      ] },

      { t: 'Side by side, or a treasure hunt', sub: 'Arrays and linked lists', s: [
        fx('An array: work out the address',
          "In an array, items sit side by side in memory. Each box here is four bytes wide, and the first one starts at address four hundred. So where's item six? Don't walk. Four hundred, plus six times four. One sum, for any item. Now put something in at the front. Everything has to shuffle up, starting from the back. A million items, a million moves.",
          [T(56, 222, 'item', 0.4, 'dim', 18), T(56, 358, 'address', 1, 'dim', 15), T(480, 450, '$400 + 6\\times4 = 424$', 4, 'gold', 30, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, V = [31, 7, 52, 18, 40, 9, 26, 63], X = i => 130 + 86 * i, ins = at(6), sh = i => ease((at(7) - (7 - i) * .32) / .5);
            for (let i = 0; i < 9; i++) fade(g, on(.1 + .04 * i), () => { g.strokeStyle = 'rgba(159,179,164,.55)'; g.lineWidth = 2; g.strokeRect(X(i), 250, 80, 80); q.say(String(i), X(i) + 40, 222, C.dim, 20); fade(g, on(1), () => q.say(String(400 + 4 * i), X(i) + 40, 358, C.dim, 18)); });
            V.forEach((v, i) => { const s = sh(i), hot = i === 6 && at(3) > 0 && ins < 0; fade(g, on(.1 + .04 * i), () => box(g, q, X(i) + 86 * s + 4, 254 - 10 * Math.sin(Math.PI * s), 72, 72, String(v), hot ? 'gold' : 'blue', hot, 30)); });
            fade(g, on(2) * (1 - on(6)), () => K.arrow(g, X(6) + 40, 138, X(6) + 40, 200, C.gold, 3.6));
            const d = ease((at(7) - 2.7) / .7); fade(g, on(6), () => box(g, q, X(0) + 4, mix(128, 254, d), 72, 72, '99', 'gold', true, 30));
          }),
        fx('A linked list: follow the arrows',
          "A linked list is a treasure hunt. Each item can lie anywhere, and it tells you where the next one is. To put one in after the first, change two arrows. Nothing else moves. But to reach the fifth item, you have to follow the trail from the start. One, two, three, four arrows. So an array is quick to look up, and a list is quick to change. From now on, we want both.",
          [T(56, 478, 'array: quick to look up', 6, 'blue', 22), T(904, 478, 'list: quick to change', 6.4, 'gold', 22, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, P = [[130, 180], [330, 390], [460, 180], [610, 390], [740, 180], [860, 390]], V = [31, 7, 52, 18, 40, 9], N = [130, 390], r = 34;
            const arr = (a, b, c, k, w) => { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; K.arrow(g, a[0] + ux * r, a[1] + uy * r, b[0] - ux * (r + 5), b[1] - uy * (r + 5), C[c], w || 3, k); };
            for (let i = 0; i < 5; i++) fade(g, i ? 1 : 1 - on(2.4), () => arr(P[i], P[i + 1], 'dim', on(1 + .1 * i)));
            arr(P[0], N, 'gold', on(2.4)); arr(N, P[1], 'gold', on(2.1));
            V.forEach((v, i) => fade(g, on(.1 + .1 * i), () => disc(g, q, P[i][0], P[i][1], String(v), 'blue', r))); fade(g, on(2), () => disc(g, q, N[0], N[1], '99', 'gold', r, true));
            const W = [P[0], N, P[1], P[2], P[3]], u = at(4) < 0 ? -1 : cl((at(5) - .1) / .62, 0, 4); if (u >= 0) { const [x, y] = along(W, u); g.save(); g.strokeStyle = C.lime; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r + 9, 0, 7); g.stroke(); g.restore(); for (let i = 0; i <= Math.floor(u + .02); i++) q.say(String(i + 1), W[i][0] + (i === 3 || i === 2 || i === 4 ? 56 : -56), W[i][1], C.lime, 24); }
          }),
        fx('When the array is full',
          "An array has a fixed length, so what if it's full? Get one twice as long, and copy everything across. Here's the bill. Each append costs one block. But the third one also copies two items, the fifth copies four, the ninth eight, and the seventeenth sixteen. Ugly. Now share out each tall bill among the appends just before it. Nobody pays more than three. So n appends cost less than three n steps in all. That's called amortised cost. One append can be slow, but a long run of them never is.",
          [T(56, 120, 'steps', 2, 'dim', 18), T(904, 505, 'append number', 2, 'dim', 18, 'r'), T(480, 150, '$1+2+4+8+16 = 31 < 32$', 9, 'lime', 27, 'c'), T(480, 200, 'amortised: under $3$ steps each', 10, 'lime', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = a => 76 + 25.5 * (a - 1), Y = h => 466 - 18.5 * (h + 1), bl = (a, h, c) => { g.fillStyle = C[c]; g.fillRect(X(a), Y(h), 21, 16); };
            fade(g, on(2), () => { K.line(g, 68, 468, 896, 468, C.axis, 2); [1, 3, 5, 9, 17, 32].forEach(a => q.say(String(a), X(a) + 10, 485, C.dim, 16)); });
            for (let a = 1; a <= 32; a++) fade(g, ease((at(3) - a * .05) / .3), () => bl(a, 0, 'blue'));
            const when = { 2: 3.7, 3: 4.1, 5: 4.35, 9: 4.6, 17: 4.8 };
            SHARE.forEach((b, i) => { const k = ease((at(when[b.a]) - b.j * .03) / .3); if (k <= 0) return; const f = ease((at(6) - .3 - i * .07) / .8); g.globalAlpha = k; g.fillStyle = f > .95 ? C.gold : C.rose; g.fillRect(mix(X(b.a), X(b.to), f), mix(Y(1 + b.j), Y(b.h), f) - 30 * Math.sin(Math.PI * f), 21, 16); g.globalAlpha = 1; });
            fade(g, on(7), () => { K.line(g, 60, Y(2) - 4, 900, Y(2) - 4, C.lime, 2.4, [9, 7]); q.say('3', 46, Y(2) - 3, C.lime, 24); });
          }),
        { k: 'q', q: 'An array starts with room for $1$ item and doubles when it is full. You append $100$ items. How many items are copied in all?', qn: 'An array starts with room for one item, and doubles when it is full. You append a hundred items. How many items are copied in all?',
          o: ['$64$', '$100$', '$127$', '$4950$'], c: 2, a: '$1+2+4+\\cdots+64 = 127$',
          w: ['It is full at $1, 2, 4, 8, 16, 32$ and $64$: copy that many each time', '$64$ is only the last copy', '$100$ would be one copy for each item', '$4950$: growing by one place at a time, and copying everything every time'],
          an: "A hundred and twenty seven. It's full at one, two, four, and so on up to sixty four, and those add up to one less than a hundred and twenty eight. Sixty four is only the last copy. And four thousand nine hundred and fifty is the bill if you grow by one place each time." },
      ] },

      { t: 'Only the end matters', sub: 'Stacks and queues', s: [
        fx('The same orders, two answers',
          "Often you don't need the middle at all. A stack is a pile of plates. Put on top, take from the top. A queue is a line at a shop. Join at the back, leave at the front. Give both the same orders. Add four. Add seven. Add two. Now take one. The stack hands you the two, last in. The queue hands you the four, first in. Your undo button is a stack, because you want the last mistake back first.",
          [T(250, 130, 'stack', 1, 'gold', 26, 'c'), T(690, 130, 'queue', 3, 'blue', 26, 'c'), T(250, 500, 'last in, first out', 10, 'gold', 22, 'c'), T(690, 500, 'first in, first out', 11, 'blue', 22, 'c')],
          (g, q) => {
            const { K, C, on } = q, A = [[6, 4], [7, 7], [8, 2]], out = on(10, 1), oq = on(11, 1);
            fade(g, on(1), () => K.poly(g, [[165, 200], [165, 462], [335, 462], [335, 200]], 1, C.dim, 4)); fade(g, on(3), () => { K.line(g, 480, 272, 900, 272, C.dim, 4); K.line(g, 480, 368, 900, 368, C.dim, 4); q.say('back', 490, 398, C.dim, 18, 'left'); q.say('front', 890, 398, C.dim, 18, 'right'); });
            A.forEach(([k, v], i) => { const a = on(k, .8); if (a <= 0) return; const top = v === 2; let y = mix(120, 398 - 64 * i, a); if (top) y = mix(y, 168, out); g.globalAlpha = Math.min(1, a * 2); box(g, q, 178, y, 144, 56, String(v), 'gold', top && out > 0, 30); const shift = oq * 92; let x = mix(400, 808 - 92 * i, a); const first = v === 4; x += first ? 0 : shift; if (first) g.globalAlpha = 1; box(g, q, x, first ? mix(282, 176, oq) : 282, 76, 76, String(v), 'blue', first && oq > 0, 30); g.globalAlpha = 1; });
          }),
        fx('Do the brackets match?',
          "Here's a stack earning its keep. Do these brackets match? Walk along. Every opening bracket goes on the pile. Curly, square, round. Now a closing one. Take the top one off, and check that it's the partner. Round and round. Good. Square and square. Good. Another round one goes on. Then a curly one closes, but on top there's a round one. Wrong, and found in one pass. Your editor does this while you type.",
          [T(800, 500, 'the stack', 2, 'dim', 20, 'c'), T(72, 400, 'not partners', 12, 'rose', 34)],
          (g, q) => {
            const { K, C, at, on } = q, TK = ['{', '[', '(', ')', ']', '(', '}'], W = [4, 4.35, 4.7, 5, 9, 11, 12], X = i => 104 + 84 * i; let c = -1; W.forEach((w, i) => { if (at(w) > 0) c = i; });
            const st = (a, b) => on(a, .5) * (1 - on(b, .5)), PILE = [['{', 4.1, 99, 0], ['[', 4.45, 9.3, 1], ['(', 4.8, 6.2, 2], ['(', 11.2, 99, 1]];
            TK.forEach((s, i) => { const bad = (i === 5 || i === 6) && at(13) > 0, ok = (i === 2 || i === 3) && at(8) > 0 || (i === 1 || i === 4) && at(10) > 0; box(g, q, X(i) - 35, 190, 70, 90, s, bad ? 'rose' : ok ? 'lime' : i === c ? 'gold' : 'dim', false, 46); });
            if (c >= 0) { const p = c ? mix(X(c - 1), X(c), ease(at(W[c]) / .35)) : X(0); K.arrow(g, p, 345, p, 292, C.gold, 4); }
            fade(g, on(3), () => K.poly(g, [[720, 190], [720, 470], [880, 470], [880, 190]], 1, C.dim, 4));
            PILE.forEach(([s, a, b, h]) => fade(g, st(a, b), () => box(g, q, 734, mix(140, 398 - 74 * h, on(a, .5)) - 60 * on(b, .5), 132, 64, s, at(13) > 0 && h === 1 ? 'rose' : 'gold', false, 38)));
            if (at(13) > 0) { const k = on(13); fade(g, k, () => { K.line(g, X(6) + 40, 235, 728, 352, C.rose, 3.6, [9, 7]); }); }
          }),
        { k: 'q', q: 'A stack starts empty: push $4$, push $7$, pop, push $2$, push $9$, pop, pop. What is on top?', qn: 'A stack starts empty. Push four, push seven, pop, push two, push nine, pop, pop. What is on top?',
          o: ['$9$', '$7$', '$4$', '$2$'], c: 2, a: '$4$',
          w: ['$[4, 7] \\to [4] \\to [4, 2, 9] \\to [4, 2] \\to [4]$', '$2$: one pop too few. The last two pops take $9$ and then $2$', '$7$: a queue would hand out $4$ first and keep $7$. A stack does not'],
          an: "Four. The first pop takes the seven, and the last two take the nine and the two. Two is one pop early." },
      ] },

      { t: 'Work out where it is', sub: 'Hash tables', s: [
        fx('Seven places, six keys',
          "Now the trick that took one look. Here are seven places. Divide a key by seven, and the remainder is its place. Fifty leaves one. Twenty one leaves nought. Fifty eight leaves two, and seventeen leaves three. Fifteen leaves one, but fifty's already there. That's a collision. So hang it behind. Forty nine goes behind twenty one. Now find fifteen. Work out place one, look at fifty, look at fifteen. Two looks.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 120 + 120 * i, KEY = [[50, 1, 0, 3], [21, 0, 0, 4], [58, 2, 0, 5], [17, 3, 0, 5.5], [15, 1, 1, 6], [49, 0, 1, 9]], Y = j => 262 + 92 * j;
            for (let i = 0; i < 7; i++) fade(g, on(1 + .07 * i), () => { const hot = i === 1 && at(11) > 0; box(g, q, X(i) - 46, 140, 92, 58, String(i), 'blue', hot, 30); });
            KEY.forEach(([k, p, j, a], i) => { const land = k === 15 ? 8 : a + .35, s = on(a, .4); if (s <= 0) return; const f = ease((at(land)) / .8), x = mix(480, X(p), f), y = mix(470, Y(j), f); fade(g, f, () => link(g, q, [X(p), j ? Y(j - 1) : 198 - 30], [X(p), Y(j)], 'dim', 1, 30)); const nx = KEY[i + 1]; fade(g, 1 - (f > .02 ? f : 0), () => { if (!(nx && at(nx[3]) > 0)) q.say(`${k} = 7 × ${Math.floor(k / 7)} + ${k % 7}`, 530, 471, C.gold2, 26, 'left'); }); fade(g, s, () => disc(g, q, x, y, String(k), k === 15 && at(10) > 0 ? 'lime' : k === 15 && at(6) > 0 && at(8) < 0 ? 'rose' : 'gold', 32, k === 15 && at(11.8) > 0)); });
            const st = at(11); if (st > 0) { const u = cl((at(11.15)) / 1.25, 0, 2), [x, y] = along([[X(1), 169], [X(1), Y(0)], [X(1), Y(1)]], u); g.save(); g.strokeStyle = C.lime; g.lineWidth = 5; g.beginPath(); g.arc(x, y, 41, 0, 7); g.stroke(); g.restore(); }
            fade(g, on(12), () => q.say('2 looks', 480, 470, C.lime, 30));
          }),
        { k: 'def', term: 'Load factor $\\alpha$', text: '$\\alpha = \\dfrac{n}{m}$: the keys divided by the places. If the hash function scatters the keys evenly, a search for a key that is not there looks at $\\alpha$ keys on average. Keep $\\alpha$ below about $1$, and every operation takes about one step.',
          n: "How long do the chains get? The load factor, alpha, is the number of keys divided by the number of places, so it's the average length of a chain. Keep it below about one. When it gets too big, double the table, as we did with the array." },
        fx('Collisions come early',
          "You might hope that collisions are rare. So take three hundred and sixty five places, and drop in keys at random. The curve is the chance that two have already met. It passes a half at just twenty three keys. Yes, it's the birthday problem. Twenty three people in a room, and it's more likely than not that two share one. In general, it takes about one point one eight times the root of m. So collisions aren't bad luck. They're normal.",
          [{ t: 'graph', x: 90, y: 150, w: 400, h: 290, xr: [0, 60], yr: [0, 1], fns: [{ f: '1-exp(-x*(x-1)/730)', col: 'gold' }], xt: [[23, '23'], [60, '60']], yt: [[.5, '½'], [1, '1']], guides: [{ x: 23, y1: .5 }, { y: .5, x1: 23 }], at: 2, dur: 2 }, T(90, 122, 'chance of a collision', 2, 'dim', 18), T(492, 482, 'keys', 2, 'dim', 18, 'r'), T(290, 500, '$n \\approx 1.18\\sqrt m$', 6, 'lime', 28, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, s = 18.5, X = i => 560 + i % 20 * s, Y = i => 125 + Math.floor(i / 20) * s, n = Math.floor(cl(at(1.3) / .32, 0, 23) + 1e-6);
            fade(g, on(1), () => { for (let i = 0; i < 365; i++) { g.fillStyle = 'rgba(140,200,255,.16)'; g.fillRect(X(i), Y(i), s - 2, s - 2); } });
            DROPS.slice(0, n).forEach((p, i) => { const hit = i === 22; g.fillStyle = hit ? C.rose : C.gold; g.fillRect(X(p), Y(p), s - 2, s - 2); if (hit) { g.strokeStyle = C.rose; g.lineWidth = 4; g.beginPath(); g.arc(X(p) + 8, Y(p) + 8, 22 + 3 * Math.sin(q.t * 4), 0, 7); g.stroke(); } });
            if (n) q.say(`${n} key${n > 1 ? 's' : ''}${n === 23 ? ': two in one place' : ''}`, 560, 506, n === 23 ? C.rose : C.gold, 23, 'left');
          }),
        { k: 'calc', h: 'In both lists', q: 'Two lists hold a million numbers each. Which numbers are in both? A computer takes $10^8$ steps a second. Compare the double loop with something better.',
          qn: 'Two lists hold a million numbers each. Which numbers are in both? The computer takes a hundred million steps a second. Compare the double loop with something better.',
          fig: [T(752, 112, 'every pair', null, 'dim', 19, 'c'), { t: 'cells', x: 652, y: 132, cell: 40, rows: [0, 1, 2, 3, 4].map(() => ['', '', '', '', '']), cols: [0, 1, 2, 3, 4].map(() => ['rose', 'rose', 'rose', 'rose', 'rose']) }, S(T(752, 356, '$10^{12}$ pairs', null, 'rose', 21, 'c'), 0), S(T(590, 405, 'list A, hashed', null, 'dim', 18), 2), S({ t: 'cells', x: 590, y: 424, cell: 46, rows: [[21, 50, 58, 17, '', '', '']], cols: [['blue', 'blue', 'blue', 'blue', null, null, null]] }, 2), S({ t: 'arrow', x1: 705, y1: 512, x2: 705, y2: 474, col: 'lime' }, 3), S(T(720, 502, '$58$? yes', null, 'lime', 20), 3)],
          steps: [
            { s: 'Double loop: $10^6\\times10^6 = 10^{12}$ steps', why: 'every number against every number', n: 'The double loop checks every number against every number. A million times a million.' },
            { s: '$10^{12}\\div10^8 = 10^4$ s $\\approx 2.8$ hours', why: '$10\\,000\\div3600$', n: "At a hundred million a second, that's ten thousand seconds. Nearly three hours." },
            { s: 'Put list A in a hash table: $10^6$ steps', why: 'about one step for each number', n: 'Now put the first list into a hash table. About one step each.' },
            { s: 'Look up all of B: $10^6$ more. In all $0.02$ s', why: '$2\\times10^6\\div10^8$', n: 'Then look up every number of the second list. Two million steps, a fiftieth of a second. Same computer. You only put things somewhere sensible.' } ] },
        { k: 'tip', warn: true, h: 'One step, always?', wrong: 'A hash table always finds a key in one step.',
          p: 'One step **on average**. If all keys land in one place, it is a plain list: $\\Theta(n)$. So real systems choose the hash function at random.',
          n: "People say that a hash table always takes one step. It's an average. If every key lands in the same place, you're walking a list again. Websites have been brought down with such keys, so real systems choose the hash function at random.", strikeAt: 1 },
        { k: 'q', q: 'Which job is a hash table bad at?', qn: 'Which of these jobs is a hash table bad at?',
          o: ['Finding the number for a name', 'Listing everyone from Lee to Lim', 'Noticing that a word came up before', 'Taking one name out'], c: 1, a: 'Listing everyone from Lee to Lim',
          w: ['Neighbours in the alphabet are scattered, so you would have to look everywhere', 'The other three start from one exact key: work out its place and go there'],
          an: "Everyone from Lee to Lim. A good hash function scatters neighbours all over the table, so you'd have to look everywhere. The other three start from one exact key, and that's just what it's for. To keep an order, we need something else." },
      ] },

      { t: 'Keep it in order', sub: 'Search trees', s: [
        fx('A tree that sorts itself',
          "In a search tree, smaller goes left and bigger goes right. Eight comes first. Three is smaller, so left. Ten is bigger, so right. Every new number starts at the top, and falls until it finds a gap. Four goes left of eight, right of three, left of six. To find it again, take the same path. Four looks. And now go along from left to right. One, three, four, six, eight, ten, fourteen. Sorted.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, IN = [[8, 1, .5], [3, 2, .7], [10, 3, .7], [1, 4, 1.1], [6, 4.35, 1.1], [14, 4.7, 1.1], [4, 5, 3]], hot = [8, 3, 6, 4], u = at(6) > 0 ? cl(at(6.1) / .8, 0, 3.9) : -1;
            IN.forEach(([k, a, d]) => { if (UP[k]) { const p = ease((at(a) - d) / .3); link(g, q, TREE[UP[k]], TREE[k], u >= 0 && hot.indexOf(k) > 0 && u >= hot.indexOf(k) - .2 ? 'lime' : 'dim', p, 30, 3); } });
            IN.forEach(([k, a, d]) => { const s = at(a); if (s <= 0) return; const R = route(k), P = R.length > 1 ? along(R, s / d * (R.length - 1)) : R[0], moving = s < d && R.length > 1, i = hot.indexOf(k), lit = u >= 0 && i >= 0 && u >= i - .2; disc(g, q, P[0], P[1] - (moving ? 40 : 0), String(k), lit ? 'lime' : moving ? 'gold2' : 'gold', 30, moving || lit && k === 4); });
            if (at(8) > 0) [1, 3, 4, 6, 8, 10, 14].forEach((k, i) => { const a = ease((at(8.6) - i * .33) / .4); fade(g, a, () => { K.line(g, TREE[k][0], TREE[k][1] + 32, TREE[k][0], 448, C.lime, 1.8, [4, 7]); q.say(String(k), TREE[k][0], 475, C.lime, 30); }); });
            fade(g, on(7) * (1 - on(8)), () => q.say('4 looks', 480, 475, C.lime, 28));
          }),
        fx('The same seven, in a worse order',
          "But the shape depends on who came first. Four, two, six, one, three, five, seven. Three levels. Now the same numbers, already sorted. One, two, three, and each is bigger, so always to the right. Seven levels. That isn't a tree, it's a list on a slope. And sorted input is the commonest kind there is. With h levels you can hold at most two to the h, minus one. So a billion names could be thirty looks away, or a billion.",
          [T(225, 388, '$3$ levels', 2, 'lime', 26, 'c'), T(560, 388, '$7$ levels', 5, 'rose', 26, 'c'), T(270, 452, '$n \\le 2^h-1$', 8, 'ink', 28, 'c'), T(270, 490, '$2^{30}-1 = 1\\,073\\,741\\,823$', 9, 'lime', 21, 'c')],
          (g, q) => {
            const { at } = q, A = { 4: [225, 150], 2: [135, 235], 6: [315, 235], 1: [85, 320], 3: [185, 320], 5: [265, 320], 7: [365, 320] }, UA = { 2: 4, 6: 4, 1: 2, 3: 2, 5: 6, 7: 6 }, OA = [4, 2, 6, 1, 3, 5, 7], B = i => [500 + 62 * (i - 1), 130 + 58 * (i - 1)];
            OA.forEach((k, i) => { const s = at(1) - i * .42; if (UA[k]) link(g, q, A[UA[k]], A[k], 'dim', ease(s / .3), 27); }); OA.forEach((k, i) => fade(g, ease((at(1) - i * .42) / .3), () => disc(g, q, A[k][0], A[k][1], String(k), 'gold', 27)));
            for (let i = 1; i < 8; i++) { const s = at(4) - (i - 1) * .6; if (i > 1) link(g, q, B(i - 1), B(i), 'dim', ease(s / .3), 27); } for (let i = 1; i < 8; i++) fade(g, ease((at(4) - (i - 1) * .6) / .3), () => disc(g, q, ...B(i), String(i), 'rose', 27));
          }),
        fx('Repair: a rotation',
          "So a good tree repairs itself. Under y, the left side hangs two levels lower than the right. Now lift x up, and let y down. B changes parents, from x to y. Three links change, and that's all. Look at what didn't happen. Nothing moved sideways. A, x, B, y, C. The order is the same, and the tree is one level shorter. That's a rotation. An A V L tree does one or two after an insert, whenever two sides differ by more than one.",
          [T(160, 500, '$A$', 7, 'lime', 27, 'c'), T(320, 500, '$x$', 7.15, 'lime', 27, 'c'), T(480, 500, '$B$', 7.3, 'lime', 27, 'c'), T(640, 500, '$y$', 7.45, 'lime', 27, 'c'), T(800, 500, '$C$', 7.6, 'lime', 27, 'c')],
          (g, q) => {
            const { K, C, on } = q, f = on(2, 1.9), L = l => 140 + 88 * l, y = { A: L(mix(2, 1, f)), x: L(mix(1, 0, f)), B: L(2), y: L(mix(0, 1, f)), C: L(mix(1, 2, f)) }, X = { A: 160, x: 320, B: 480, y: 640, C: 800 };
            for (let l = 0; l < 4; l++) K.line(g, 60, L(l), 900, L(l), 'rgba(228,238,178,.13)', 2, [3, 9]);
            const pt = k => [X[k], y[k]], tri = (k, lv, c) => { const [a, b] = pt(k), h = 26 + 88 * (lv - 1) + 22; g.save(); g.fillStyle = 'rgba(140,200,255,.18)'; g.strokeStyle = K.col(c); g.lineWidth = 2.6; g.lineJoin = 'round'; g.beginPath(); g.moveTo(a, b - 26); g.lineTo(a - 62, b - 26 + h + 22); g.lineTo(a + 62, b - 26 + h + 22); g.closePath(); g.fill(); g.stroke(); g.restore(); q.say(k, a, b + 14 + 44 * (lv - 1), C.ink, 28); };
            const ln = (a, b, al, c) => fade(g, al, () => { const p = pt(a), r = pt(b), m = 'ABC'.includes(b); K.line(g, p[0], p[1], r[0], r[1] - (m ? 26 : 0), C[c], 3.4); });
            ln('x', 'A', 1, 'dim'); ln('y', 'C', 1, 'dim'); const s = on(2.9, .9); ln('x', 'B', 1 - s, 'gold'); ln('y', 'B', s, 'gold'); ln('y', 'x', 1, 'gold');
            K.line(g, X.y, y.y, X.y, y.y, C.gold, 1); tri('A', 2, 'blue'); tri('B', 1, 'blue'); tri('C', 1, 'blue'); disc(g, q, X.x, y.x, 'x', 'gold', 32, true); disc(g, q, X.y, y.y, 'y', 'gold', 32, true);
            fade(g, on(6), () => Object.keys(X).forEach(k => K.line(g, X[k], k === 'A' ? y.A + 132 : 'BC'.includes(k) ? y[k] + 46 : y[k] + 36, X[k], 480, C.lime, 1.8, [4, 7])));
          }),
        { k: 'calc', h: 'Sorted input, on purpose', q: 'Insert $10, 20, 30, 40, 50$ into an empty AVL tree. What does it look like at the end?', qn: 'Insert ten, twenty, thirty, forty, fifty into an empty A V L tree. What does it look like at the end?',
          fig: [...small(0, { 10: [590, 140], 20: [640, 195], 30: [690, 250] }, [[10, 20], [20, 30]], [10]), S({ t: 'arrow', x1: 722, y1: 190, x2: 768, y2: 190, col: 'dim' }, 0), ...small(0, { 20: [845, 150], 10: [800, 215], 30: [890, 215] }, [[20, 10], [20, 30]]), ...small(1, { 20: [630, 340], 10: [592, 392], 30: [668, 392], 40: [706, 444], 50: [744, 496] }, [[20, 10], [20, 30], [30, 40], [40, 50]], [30, 20]), S({ t: 'arrow', x1: 725, y1: 360, x2: 775, y2: 360, col: 'dim' }, 3), ...small(3, { 20: [850, 340], 10: [808, 400], 40: [892, 400], 30: [856, 460], 50: [926, 460] }, [[20, 10], [20, 40], [40, 30], [40, 50]])],
          steps: [
            { s: 'After $30$: node $10$ has $0$ levels left, $2$ right. Rotate', why: 'a difference of $2$ is too much', n: 'Ten, twenty, thirty hang in a line. On the left of ten there is nothing, on the right two levels. Too much. So twenty goes up.' },
            { s: '$40$ goes under $30$, and $50$ under $40$', why: 'always bigger, always right', n: 'Forty is fine where it falls. Then fifty falls under it.' },
            { s: 'Node $30$: $0$ and $2$. Node $20$: $1$ and $3$. Repair the lower one', why: 'its repair shortens everything above it', n: "Now two nodes are out of balance, thirty and twenty. Which one do you repair? Most people grab the top. Take the lowest one." },
            { s: 'Rotate at $30$: $20$ on top, $10$ and $40$ below, then $30$ and $50$', why: 'node $20$ now has $1$ and $2$: allowed', n: 'Forty goes up, with thirty and fifty under it. And twenty has healed by itself: one level on the left, two on the right. Three levels, where a plain tree would have five.' } ] },
        { k: 'q', q: 'Every child here is on the correct side of its own parent. Is this a search tree?', qn: 'Every child here is on the correct side of its own parent. Is this a search tree?',
          fig: small(undefined, { 8: [750, 170], 3: [660, 270], 12: [840, 270], 1: [600, 370], 9: [720, 370] }, [[8, 3], [8, 12], [3, 1], [3, 9]]).map(it => { delete it.step; return it; }),
          o: ['Yes', 'No: $9$ is in the wrong half', 'No: $12$ has no children', 'No: it is not balanced'], c: 1, a: 'No: $9$ sits to the left of $8$',
          w: ['**Everything** on the left of $8$ must be smaller than $8$', 'Search for $9$: it is bigger than $8$, so you go right, and never find it', 'A node may have no children, and balance is about speed, not about being correct'],
          an: "No. Nine is bigger than three, so its parent is happy. But it's in the left half of eight. Look for nine, and eight sends you right, where you'll never find it. Everything on the left has to be smaller, not only the child." },
      ] },

      { t: 'Who is next?', sub: 'Heaps', s: [
        fx('A tree that lives in a list',
          "Sometimes you only want the smallest. The next patient, the next event. A heap fills a tree level by level, and it has one rule. No parent is bigger than its children. So the smallest is on top. The rest isn't sorted. And it needs no arrows. Write it level by level into a list. The children of place i are at two i plus one, and two i plus two. For place one, that's three and four.",
          [T(480, 515, 'children of place $i$: $\\;2i+1$ and $2i+2$', 7, 'lime', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, V = [2, 5, 3, 9, 6, 8], X = i => 282 + 66 * i, hi = at(8) > 0;
            for (let i = 1; i < 6; i++) link(g, q, HP[i >> 1 === i / 2 ? i / 2 - 1 : (i - 1) / 2], HP[i], hi && (i === 3 || i === 4) ? 'lime' : 'dim', on(2 + .1 * i), 29, hi && (i === 3 || i === 4) ? 4 : 2.6);
            V.forEach((v, i) => fade(g, on(2 + .1 * i), () => { const c = hi && i === 1 ? 'lime' : hi && (i === 3 || i === 4) ? 'lime' : !i && at(4) > 0 ? 'lime' : 'gold'; disc(g, q, ...HP[i], String(v), c, 29, !i && at(4) > 0 || hi && i === 1); }));
            V.forEach((v, i) => { const k = ease((at(6) + .6 - i * .25 - .6) / .7); if (k <= 0) return; fade(g, k, () => { const c = hi && (i === 1 || i === 3 || i === 4) ? 'lime' : 'gold'; box(g, q, mix(HP[i][0] - 30, X(i), k), mix(HP[i][1] - 30, 380, k), 60, 60, String(v), c, hi && i === 1, 28); q.say(String(i), X(i) + 30, 460, C.dim, 18); }); });
          }),
        fx('Take the smallest',
          "Take out the two. That leaves a hole on top. Fill it with the very last one, the eight. It's far too big up there. So look at the two below it, five and three, and swap with the smaller. Why the smaller? Because whoever goes up becomes the parent of the other. And that's it. One swap. With a million items, it's nineteen swaps at most. Keep taking the top one, and they come out sorted. That's heapsort.",
          [T(480, 515, 'at most one swap for each level: $\\;\\Theta(\\log n)$', 9, 'lime', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 282 + 66 * i, a = on(0, 1), b = on(2, 1.1), s = on(4.75, 1.1), V = [5, 3, 9, 6, 8], home = [1, 2, 3, 4, 5];
            for (let i = 1; i < 6; i++) fade(g, i === 5 ? 1 - b : 1, () => link(g, q, HP[(i - 1) >> 1], HP[i], 'dim', 1, 29, 2.6));
            for (let i = 0; i < 6; i++) fade(g, i === 5 ? 1 - .75 * b : 1, () => { g.strokeStyle = 'rgba(159,179,164,.5)'; g.lineWidth = 2; g.strokeRect(X(i) - 2, 378, 64, 64); q.say(String(i), X(i) + 30, 460, C.dim, 18); });
            fade(g, on(1) * (1 - b), () => { g.strokeStyle = C.rose; g.lineWidth = 3; g.setLineDash([6, 6]); g.beginPath(); g.arc(HP[0][0], HP[0][1], 29, 0, 7); g.stroke(); g.setLineDash([]); });
            disc(g, q, mix(480, 790, a), 140, '2', 'lime', 29, true); fade(g, a, () => q.say('out', 790, 190, C.lime, 20)); fade(g, 1 - a, () => box(g, q, X(0), 380, 60, 60, '2', 'lime', false, 28));
            V.forEach((v, i) => { let p = home[i], P = HP[p], bx = X(p); if (v === 8) { P = [mix(HP[5][0], HP[0][0], b), mix(HP[5][1], HP[0][1], b)]; bx = mix(X(5), X(0), b); P = [mix(P[0], HP[2][0], s) + 26 * Math.sin(Math.PI * s), mix(P[1], HP[2][1], s)]; bx = mix(bx, X(2), s); } if (v === 3) { P = [mix(HP[2][0], HP[0][0], s) - 26 * Math.sin(Math.PI * s), mix(HP[2][1], HP[0][1], s)]; bx = mix(X(2), X(0), s); } const c = v === 8 ? 'rose' : v === 3 && at(4.5) > 0 ? 'lime' : 'gold', fin = at(7) > 0; disc(g, q, P[0], P[1], String(v), fin && v === 8 ? 'gold' : c, 29, v === 8 && !fin && at(2) > 0); box(g, q, bx, 380 - (v === 8 || v === 3 ? 0 : 0), 60, 60, String(v), fin && v === 8 ? 'gold' : c, false, 28); });
            if (at(4) > 0 && at(4.75) < 0) [1, 2].forEach(i => { g.strokeStyle = C.lime; g.lineWidth = 4; g.beginPath(); g.arc(HP[i][0], HP[i][1], 37, 0, 7); g.stroke(); });
          }),
        { k: 'q', q: 'To insert into a heap, put the key at the end, and swap it with its parent while it is smaller. Insert $1$ into $[2, 5, 3, 9, 6, 8]$. How many swaps?', qn: 'To insert into a heap, put the key at the end, and swap it with its parent while it is smaller. Insert one into this heap. How many swaps does it take?',
          fig: [...small(undefined, { 2: [750, 160], 5: [670, 245], 3: [830, 245], 9: [625, 330], 6: [710, 330], 8: [790, 330] }, [[2, 5], [2, 3], [5, 9], [5, 6], [3, 8]]).map(it => { delete it.step; return it; }), { t: 'line', x1: 830, y1: 245, x2: 872, y2: 330, col: 'dim', dash: [5, 6] }, { t: 'circle', x: 872, y: 330, r: 19, fill: 'lime', col: 'lime' }, T(872, 330, '$1$', null, INK, 18, 'c')],
          o: ['$1$', '$2$', '$3$', '$6$'], c: 1, a: '$2$, and the heap is $[1, 5, 2, 9, 6, 8, 3]$',
          w: ['It starts at place $6$. Its parent is at place $2$: swap with $3$', 'Then the parent is at place $0$: swap with $2$. Now it is on top', '$6$ would be a walk through the whole list: only the way up counts'],
          an: "Two. It starts at place six, whose parent is at place two. Swap with the three. Then the parent is the top. Swap with the two. It never meets the other four, because only the way up matters." },
        { k: 'tip', more: true, h: 'A billion records, four looks',
          p: 'One look at a disk costs as much as about a million steps in memory. So a database uses a **B-tree**: hundreds of children for each node. With $200$: $\\;200^4 = 1.6\\times10^9$.',
          n: "A database keeps its tree on a disk, and one look there can cost as much as a million steps in memory. So it makes the tree wide, with hundreds of children on every node. With two hundred, four levels reach more than a billion records." },
      ] },

      { t: 'Choose the box', sub: 'What happens often?', s: [
        { k: 'tbl', h: 'The bargains', rows: [['', 'find', 'add', 'take it for'], ['array', 'item $i$: $1$; sorted, a name: $\\log n$', 'middle: $n$', 'things that stay put'], ['linked list', '$n$', 'after a known item: $1$', 'changing in the middle'], ['hash table', '$1$ on average', '$1$ on average', 'exact keys'], ['balanced tree', '$\\log n$', '$\\log n$', 'keys in order'], ['heap', 'smallest: $1$', '$\\log n$', 'who is next']],
          at: [0, 1, 1.5, 2, 3, 4],
          n: "Here are the bargains. An array is quick by number, and slow to change. A list is the other way round. A hash table is fastest for exact keys, but forgets the order. A balanced tree keeps the order, for a logarithm. And a heap knows only one thing, who's next." },
        { k: 'tip', h: 'Operations first, structure second',
          p: 'Write down which operations happen **often**. Then name the structure, the cost of each operation, and say "on average" for a hash table.',
          n: "Exam tip. When you're asked to choose, first list what happens often. The choice follows from that list." },
        { k: 'xq', ctx: 'A hospital calls its patients by urgency, $1$ being the most urgent. New patients keep arriving. The waiting patients are in a heap, $[3, 7, 5, 12, 9, 6]$, with the smallest on top.',
          ctxn: 'A hospital calls its patients by urgency, and the smallest number is the most urgent. New patients keep arriving. The ones waiting are in a heap. Three, seven, five, twelve, nine, six.',
          parts: [
            { q: 'Why is a heap better here than a sorted array?', qn: 'Why is a heap better here than a sorted array?', m: 2, a: ['M1 Inserting into a sorted array moves up to $n$ patients', 'A1 A heap inserts, and takes the next one, in $\\Theta(\\log n)$'], an: 'Every new patient in a sorted array pushes others along, up to all of them. A heap does both jobs, adding one and taking the next, in about log n steps.' },
            { q: 'The next patient is called. Give the list afterwards.', qn: 'The next patient is called. Give the list afterwards.', m: 3, a: ['M1 Take $3$, and put the last key on top: $[6, 7, 5, 12, 9]$', 'M1 Swap with the **smaller** child, $5$', 'A1 $[5, 7, 6, 12, 9]$'], w: 'Show the list after each step: the method earns two of the three marks.', an: 'The three goes, and the last one, six, jumps to the top. Its children are seven and five. Swap with the smaller, the five. Six now has no children. Five, seven, six, twelve, nine.' },
            { q: 'Reception must find a patient from the number on a wristband. What do you add, and what does a lookup cost?', qn: 'Reception must also find a patient from the number on a wristband. What do you add, and what does a lookup cost?', m: 2, a: ['B1 A hash table from wristband number to patient', 'B1 $\\Theta(1)$ on average'], an: "A hash table, with the wristband number as the key. About one step, on average." } ] },
        { k: 'sum', h: 'Take this with you', p: ['Array: by number at once. Linked list: cheap changes', 'Double when full: under $3$ steps for each append', 'Stack: last in, first out. Queue: first in, first out', 'Hash table: work out the place. $\\Theta(1)$ on average, no order', 'Search tree: in order, and fast only while it is low', 'Heap: the smallest on top, $\\Theta(\\log n)$ to change'],
          at: [1, 2, 3, 4, 5, 6],
          n: "So, back to Nora. An array is quick by number, a list is quick to change. Double it when it's full. A stack gives back the last one in, and a queue the first. A hash table works out where a thing has to be. A tree keeps the order, as long as it stays low. And a heap always has the next one ready. So ask what you'll do most, and choose for that." },
      ] },
    ] });
})();
