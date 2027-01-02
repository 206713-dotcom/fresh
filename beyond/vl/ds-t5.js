// Algorithms and data structures, topic 5 — Text, and structures that repair themselves. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: text and keys blue, what is being looked at gold, found or right lime, moved, slow or wrong rose.
(function () {
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => step == null ? it : Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .7)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', BOX = 'rgba(10,25,20,.7)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const disc = (g, q, x, y, s, c, r, full, px) => { r = r || 28; q.K.dot(g, x, y, r, full ? q.K.col(c) : DISC); g.save(); g.strokeStyle = q.K.col(c); g.lineWidth = 2.6; g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.restore(); if (s != null) q.say(s, x, y + 1, full ? INK : q.C.ink, px || r * .86); };
  const box = (g, q, x, y, w, h, s, c, full, px) => { g.save(); g.fillStyle = full ? q.K.col(c) : BOX; g.fillRect(x, y, w, h); g.strokeStyle = q.K.col(c); g.lineWidth = 2.4; g.strokeRect(x, y, w, h); g.restore(); if (s != null) q.say(s, x + w / 2, y + h / 2 + 1, full ? INK : q.C.ink, px || h * .46); };
  const frame = (g, x, y, w, h, c, lw) => { g.save(); g.strokeStyle = c; g.lineWidth = lw || 4; g.strokeRect(x, y, w, h); g.restore(); };
  const rng = s => () => (s = s * 16807 % 2147483647) / 2147483647;

  /* ---------- a stretch of genome ---------- */
  const r0 = rng(11), GEN = Array.from({ length: 6 }, () => Array.from({ length: 64 }, () => 'ACGT'[Math.floor(r0() * 4)])), PIECE = 'GATTACATTGCAGGCATCTA', BASE = { A: '#9fe0b6', C: '#8cc8ff', G: '#e8bd62', T: '#f6a58a' };

  /* ---------- the tree of letters ---------- */
  const TR = { '': [400, 128], c: [250, 212], d: [590, 212], ca: [170, 300], co: [370, 300], do: [590, 300], car: [95, 388], cat: [250, 388], cow: [370, 388], dog: [590, 388], cart: [95, 478] }, WORDS = ['car', 'cat', 'cow', 'cart', 'dog'], born = k => { if (!k) return 2; const i = WORDS.findIndex(w => w.startsWith(k)); return 3 + i + .12 * k.length; };

  /* ---------- a fingerprint that rolls ---------- */
  const TXT = [3, 1, 4, 1, 5, 2, 5, 9, 6], HASH = TXT.slice(0, 7).map((_, i) => (100 * TXT[i] + 10 * TXT[i + 1] + TXT[i + 2]) % 13), SLIDE = [4, 6.35, 6.7, 9, 9.35, 9.65, 13.5], TELL = [6, 6.35, 6.7, 9, 9.35, 9.65, 13.5], CX = i => 118 + 81 * i;

  /* ---------- the endings of banana ---------- */
  const BA = 'banana', END = [...BA].map((_, i) => BA.slice(i)), ORDER = END.map((e, i) => i).sort((a, b) => END[a] < END[b] ? -1 : 1), RANK = END.map((_, i) => ORDER.indexOf(i));

  /* ---------- the piggy bank ---------- */
  const N = 33, COST = Array.from({ length: N + 1 }, (_, i) => i ? 1 + (i > 1 && Number.isInteger(Math.log2(i - 1)) ? i - 1 : 0) : 0), BANK = [0]; for (let i = 1; i <= N; i++) BANK[i] = BANK[i - 1] + 3 - COST[i];

  /* ---------- search trees: the keys keep their place from left to right, only the depth changes ---------- */
  const depth = (t, d = 0, o = {}) => { if (t) { o[t.k] = [d, t.up]; [t.l, t.r].forEach(c => { if (c) { c.up = t.k; depth(c, d + 1, o); } }); } return o; }, snap = t => { if (t) t.up = null; return JSON.parse(JSON.stringify(depth(t))); };
  const rotR = t => { const x = t.l; t.l = x.r; x.r = t; return x; }, rotL = t => { const x = t.r; t.r = x.l; x.l = t; return x; };
  const put = (t, k, p) => { if (!t) return { k, p }; if (k < t.k) { t.l = put(t.l, k, p); if (t.l.p > t.p) t = rotR(t); } else { t.r = put(t.r, k, p); if (t.r.p > t.p) t = rotL(t); } return t; };
  const MK = 15, r4 = rng(29), TICKET = (() => { const o = []; while (o.length < MK) { const v = 10 + Math.floor(r4() * 90); if (!o.includes(v)) o.push(v); } return o; })(), TREAP = (() => { const F = []; let t = null; for (let k = 1; k <= MK; k++) { t = put(t, k, TICKET[k - 1]); F.push(snap(t)); } return F; })(), TD = 1 + Math.max(...Object.values(TREAP[MK - 1]).map(a => a[0]));
  // a splay tree: find one key in a chain, two rotations at a time
  const SPLAY = (() => {
    let root = null; for (let k = 1; k <= MK; k++) root = { k, l: root }; const F = [snap(root)], path = []; let n = root; while (n.k !== 1) { path.push(n); n = n.l; } path.push(n);
    while (path.length > 1) { const x = path.pop(), p = path.pop(), gp = path.pop(); if (gp) { gp.l = p.r; p.r = gp; } p.l = x.r; x.r = p; if (path.length) path[path.length - 1].l = x; else root = x; path.push(x); F.push(snap(root)); } return F;
  })(), SD = 1 + Math.max(...Object.values(SPLAY[SPLAY.length - 1]).map(a => a[0]));
  const KX = k => 48 + 54 * k;
  const keys = (g, q, A, B, m, dy, seen, hot, r, top, kids) => { const Y = k => { const a = A && A[k], b = B[k]; return top + dy * mix(a ? a[0] : b[0], b[0], m); }; Object.entries(B).forEach(([k, [, up]]) => { if (up == null || !seen(k)) return; q.K.line(g, KX(k), Y(k), KX(up), Y(up), q.C.dim, 2.6); }); Object.keys(B).forEach(k => seen(k) && disc(g, q, KX(k), Y(k), k, hot(k) || 'blue', r, !!hot(k), r * .95)); return Y; };

  /* ---------- the thinnest AVL trees ---------- */
  const thin = h => h < 1 ? null : h === 1 ? { h } : { h, l: thin(h - 1), r: thin(h - 2) }, size = t => t ? 1 + size(t.l) + size(t.r) : 0, lay = t => { let i = 0; const P = [], L = []; (function go(n, d) { let a, b; if (n.l) a = go(n.l, d + 1); const me = [i++, d]; if (n.r) b = go(n.r, d + 1); P.push(me); [a, b].forEach(c => c && L.push([me, c])); return me; })(t, 0); return { P, L, w: i }; };
  const THIN = [1, 2, 3, 4, 5].map(h => lay(thin(h))), TX0 = [70, 145, 250, 415, 645], TW = [20, 34, 34, 30, 24];

  const arrow = (x1, y1, x2, y2, col, step, w) => S({ t: 'arrow', x1, y1, x2, y2, col, w }, step);
  const bin = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(v => v.toString(2).padStart(4, '0').split(''));

  BVL.add('ds-t5', {
    title: 'Text, and structures that repair themselves',
    intro: 'How to find twenty letters among three thousand million in thirty two looks, and how lists and trees that get untidy put themselves right while you use them.',
    chapters: [
      { t: 'Twenty letters', sub: 'Somewhere in three thousand million', s: [
        fx('Where is this piece?',
          "A genome is written in four letters. Yours has about three thousand one hundred million of them. A doctor wants to know where these twenty are. Go through it letter by letter, at a million a second, and you'll wait fifty two minutes. The machine in the hospital needs thirty two looks. Somebody prepared the text once, so that nobody ever has to go through it again.",
          [T(40, 396, '$3.1\\times10^9$ letters', 1, 'ink', 24), T(40, 440, 'one by one: $52$ minutes', 3, 'rose', 24), T(40, 484, 'halving: $32$ looks', 4, 'lime', 24)],
          (g, q) => {
            const { K, C, at, on } = q, sl = at(3) > 0 ? 60 * at(3) : 0, sh = (q.t * 10 + sl) % (64 * 30); g.save(); g.beginPath(); g.rect(30, 104, 900, 196); g.clip();
            GEN.forEach((R, i) => { const o = (sh * (1 + .12 * i)) % (64 * 30); R.forEach((c, j) => { let x = 46 + 30 * j - o; if (x < 10) x += 64 * 30; if (x > 940) return; q.say(c, x, 122 + 32 * i, BASE[c], 22); }); }); g.restore();
            if (at(3) > 0 && at(4) < 0) { const k = (at(3) * .9) % 1; frame(g, 30 + 840 * k, 106, 58, 190, C.rose, 4); }
            fade(g, on(2), () => { [...PIECE].forEach((c, i) => box(g, q, 105 + 38 * i, 326, 36, 40, c, at(4) > 0 ? 'lime' : 'gold', false, 22)); });
            if (at(4) > 0) { let a = 420, b = 930; const goal = 731; for (let i = 0; i < 12; i++) { const k = ease((at(4) - .28 * i) / .3); if (k <= 0) break; const w = Math.max(b - a, 3); fade(g, k, () => { g.fillStyle = `hsl(${46 + 9 * i},62%,66%)`; g.fillRect(a, 392 + 10.4 * i, w, 7.6); }); const m = (a + b) / 2; if (goal < m) b = m; else a = m; } }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Finish a word while somebody types it', 'Search a text with a number that rolls along', 'Sort the endings of a text, and search them by halving', 'Pay for a slow step in advance', 'Keep a tree low: by rules, by luck, or by habit'],
          n: "So first, we'll prepare texts. Then we'll look at lists and trees that get untidy while you use them, and put themselves right as they go." },
      ] },

      { t: 'A tree of letters', sub: 'How the search box knows', s: [
        fx('A branch for every letter',
          "You type two letters, and the search box already has ideas. Here's how. Put the words into a tree, with one letter on each branch. Car. Cat shares the first two, so it needs just one new branch. Cow shares one. Cart simply goes on from car. And dog starts its own. Now somebody types. C, then A. Two steps, and everything that hangs below here begins with what they typed. Add a million more words, and it's still two steps. You pay for the letters, not for the words.",
          [T(785, 132, 'the search box', 8, 'dim', 19, 'c'), T(785, 478, 'steps $=$ letters typed', 12, 'lime', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, typed = at(9.6) > 0 ? 2 : at(9) > 0 ? 1 : 0, below = at(10) > 0, lit = k => typed >= k.length && 'ca'.startsWith(k) && k ? 'gold' : below && k.startsWith('ca') && k.length > 2 ? 'lime' : null;
            Object.entries(TR).forEach(([k, [x, y]]) => { if (!k) return; const P = TR[k.slice(0, -1)], a = on(born(k), .45), c = lit(k); if (a <= 0) return; K.line(g, P[0], P[1], mix(P[0], x, a), mix(P[1], y, a), c ? C[c] : C.dim, c ? 6 : 3); fade(g, a, () => { const mx = (P[0] + x) / 2, my = (P[1] + y) / 2, s = x < P[0] ? -1 : 1; q.say(k.slice(-1), mx + 20 * s, my - 3, c ? C[c] : C.rose, 28); }); });
            Object.entries(TR).forEach(([k, [x, y]]) => fade(g, on(born(k) + (k ? .1 : 0), .4), () => { const w = WORDS.includes(k), c = lit(k); disc(g, q, x, y, null, c || (w ? 'green' : 'dim'), w ? 15 : 11, w || !!c); if (w) q.say(k, k === 'cart' || k === 'car' ? x + 24 : x, k === 'cart' || k === 'car' ? y + 3 : y + 34, c ? C[c] : C.green, 23, k === 'cart' || k === 'car' ? 'left' : 'center'); }));
            fade(g, on(8), () => { box(g, q, 680, 160, 210, 54, null, 'gold'); q.say('ca'.slice(0, typed) + (q.t % 1 < .6 ? '|' : ''), 700, 188, C.ink, 30, 'left'); });
            ['car', 'cart', 'cat'].forEach((w, i) => fade(g, ease((at(10) - .25 * i) / .4), () => box(g, q, 680, 222 + 50 * i, 210, 44, w, 'lime', false, 24)));
          }),
        { k: 'q', q: 'You put the words *tea*, *ten*, *to* and *in* into such a tree. How many nodes does it have, with the root?', qn: 'You put the words tea, ten, to, and in, into such a tree. How many nodes does it have, counting the root?',
          o: ['$4$', '$7$', '$8$', '$10$'], c: 2, a: '$1 + 7 = 8$',
          w: ['Below the root: t, te, tea, ten, to, i, in', 'The t is stored once, and so is te', '$10$ counts every letter of every word', '$7$ forgets the root'],
          an: "Eight. The root, then t, te, tea, ten, and to, and then i, and in. Ten is the number of letters in all four words, but three words share the t, and two of them share the e. Seven forgets the root." },
        { k: 'tbl', h: 'One slip away from "recieve"', rows: [['The slip', 'New words'], ['drop one of $7$ letters', '$7$'], ['swap two neighbours', '$6$'], ['change one letter', '$7\\times25 = 175$'], ['add one letter', '$8\\times26 = 208$'], ['together', '$396$']],
          n: "And when somebody can't spell receive? The checker makes every word that's one slip away. Drop a letter, swap two, change one, or add one. That's three hundred and ninety six words, most of them nonsense. It looks each one up in a hash table, and one is real. It never goes through the dictionary." },
      ] },

      { t: 'A number that rolls', sub: 'For a text you search once', s: [
        fx('Give every window a number',
          "Here's a text you only search once. Say the letters are digits, and you want four one five. Turn that into a small number, its remainder when you divide by thirteen. Twelve. Now slide a window along the text, and give each window its number. When it moves, one digit drops out and one comes in, so the next number takes the same few steps, however long the window is. Two, eleven, twelve. Stop, and compare the digits. It's a match. Nine, five, and twelve again. Compare. Two five nine. A false alarm. Real programs divide by a prime near a thousand million, and then it's rare.",
          [],
          (g, q) => {
            const { K, C, at, on } = q; let w = 0, m = 0; SLIDE.forEach((k, i) => { if (i && at(k) > 0) { w = i; m = ease(at(k) / .45); } }); const pos = w ? w - 1 + m : 0, hit = at(8) > 0 && at(9) < 0, no = at(11) > 0 && at(13) < 0;
            TXT.forEach((d, i) => fade(g, on(.1 * i), () => { const a = at(4) > 0 && i > pos - .5 && i < pos + 2.5; box(g, q, CX(i), 128, 75, 78, String(d), a ? (hit ? 'lime' : no ? 'rose' : 'gold') : 'dim', hit && a, 40); }));
            fade(g, on(4), () => frame(g, CX(0) - 6 + 81 * pos, 121, 249, 92, hit ? C.lime : no ? C.rose : C.gold, 6));
            HASH.forEach((h, i) => fade(g, on(TELL[i], .4), () => { const x = CX(i) + 118; q.say(String(h), x, 262 + (i % 2) * 0, h === 12 ? (i === 2 ? C.lime : C.rose) : C.ink, h === 12 ? 42 : 30); if (h === 12) q.say(i === 2 ? 'match' : 'false alarm', x, 304, i === 2 ? C.lime : C.rose, 20); }));
            fade(g, on(4), () => q.say('remainder', 32, 262, C.dim, 17, 'left'));
            fade(g, on(5) * (1 - .0 * on(6)), () => { q.say('one out, one in:', 685, 404, C.dim, 20); q.say('new = (old − first × 100) × 10 + next', 685, 440, C.gold, 20); q.say('then the remainder again', 685, 478, C.dim, 20); });
            fade(g, on(1), () => { [4, 1, 5].forEach((d, i) => box(g, q, 118 + 62 * i, 384, 57, 62, String(d), 'lime', false, 32)); q.say('wanted', 206, 358, C.dim, 19); }); fade(g, on(3), () => q.say('12', 350, 416, C.lime, 40)); fade(g, on(2), () => q.say('415 = 31 × 13 + 12', 206, 480, C.ink, 21));
          }),
        { k: 'calc', h: 'Roll it once yourself', q: 'Windows of three digits, remainders after dividing by $11$. The window $8\\,2\\,6$ has the number $1$. The next digit is $7$. You want $4\\,2\\,1$, which has the number $3$. Is this a hit?', qn: 'Windows of three digits, and remainders after dividing by eleven. The window eight two six has the number one. The next digit is seven. You want four two one, which has the number three. Is this a hit?',
          fig: [{ t: 'cells', x: 590, y: 170, cell: 80, rows: [['8', '2', '6', '7']] }, { t: 'hl', x: 590, y: 170, w: 240, h: 80, col: 'gold' }, T(710, 148, 'number $1$', null, 'gold', 21, 'c'), S({ t: 'strike', x1: 600, y1: 240, x2: 660, y2: 180 }, 1), S({ t: 'hl', x: 670, y: 170, w: 240, h: 80, col: 'lime' }, 2), arrow(600, 290, 690, 290, 'gold', 2), S(T(790, 290, '$-63$', null, 'ink', 30, 'c'), 2), S(T(790, 340, '$-63 + 66 = 3$', null, 'lime', 30, 'c'), 3), S({ t: 'cells', x: 670, y: 385, cell: 62, rows: [['4', '2', '1']], cols: [['rose', 'lime', 'rose']] }, 4), S(T(650, 416, 'wanted', null, 'dim', 19, 'r'), 4)],
          steps: [
            { s: 'The $8$ stands for $800$, and $100 = 99 + 1$', why: 'so each hundred counts $1$', n: 'The eight is worth eight hundreds. And a hundred leaves one when you divide by eleven. So every hundred counts one.' },
            { s: 'Take it out: $1 - 8\\times1 = -7$', why: 'the first digit leaves', n: 'Take the eight out. One minus eight is minus seven.' },
            { s: 'Move up, add the $7$: $-70 + 7 = -63$', why: 'every digit moves one place', n: 'The others move up one place, so times ten, and the seven comes in. Minus sixty three.' },
            { s: 'Back to $0 \\dots 10$: $-63 + 66 = 3$', why: 'many languages give a negative remainder here', n: "A remainder can't be negative, so add elevens. Three. Forget this step, and your program misses matches, and you'll spend an evening finding out why." },
            { s: '$3 = 3$, but $267 \\ne 421$: a false alarm', why: 'equal numbers only mean: now compare', n: "Three is what we wanted. But the window says two six seven. Same number, different text. So always compare before you shout." } ] },
        { k: 'q', q: 'You give each of a million different strings a number below $10^9$. About how many **pairs** get the same number by chance?', qn: 'You give each of a million different strings a number below a thousand million. About how many pairs get the same number by chance?',
          o: ['$0.001$', '$1$', '$500$', '$1\\,000\\,000$'], c: 2, a: '$\\dfrac{5\\times10^{11}}{10^9} = 500$',
          w: ['Pairs: $10^6\\times10^6\\div2 = 5\\times10^{11}$', 'Each pair agrees with chance $1$ in $10^9$', '$0.001$ counts strings, not pairs', 'Two primes together: $10^{18}$ numbers, and hardly ever a clash'],
          an: "Five hundred. It's the birthday puzzle again. A million strings make half a million million pairs, and one in a thousand million of those agrees. If you said nought point nought nought one, you counted strings instead of pairs. Use two primes at once, and it's gone." },
      ] },

      { t: 'All endings in order', sub: 'For a text you search all day', s: [
        fx('Sort the endings of banana',
          "And a text you search all day? Take banana. Write down all its endings, from the whole word to the last letter. Now sort them, like a dictionary. That's the whole idea. Any piece of the text is the start of some ending, and endings that start the same way now stand together. So where's ana? Open the list in the middle, too far, and halve again. There, and right below it. So it comes twice, and the numbers say where. Do this to the genome, once. Three thousand million endings, sorted, and every question after that takes thirty two looks.",
          [T(90, 462, 'starts at', 2, 'dim', 18, 'c'), T(560, 480, 'suffix array: $5, 3, 1, 0, 4, 2$', 9, 'gold', 23)],
          (g, q) => {
            const { K, C, at, on } = q, Y = r => 136 + 56 * r, so = ease(at(3) / 1.6), found = at(8) > 0, look = at(7.55) > 0 ? 1 : at(7) > 0 ? 3 : -1;
            END.forEach((e, i) => { const y = mix(Y(i), Y(RANK[i]), so), dx = Math.sin(Math.PI * so) * 26 * (RANK[i] > i ? 1 : -1), hit = found && e.startsWith('ana'); fade(g, on(2 + .1 * i), () => { box(g, q, 68 + dx, y - 22, 44, 44, String(i), hit ? 'lime' : 'gold', hit, 23); [...e].forEach((c, j) => box(g, q, 136 + 46 * j + dx, y - 22, 43, 44, c, hit && j < 3 ? 'lime' : 'blue', hit && j < 3, 26)); }); });
            if (look >= 0 && !found) fade(g, on(7, .3), () => { K.arrow(g, 500, Y(look), 436, Y(look), C.gold, 6, 1, 22); q.say(look === 3 ? 'too far' : 'yes', 512, Y(look), C.gold, 23, 'left'); });
            fade(g, on(1), () => { [...BA].forEach((c, j) => { box(g, q, 560 + 58 * j, 200, 54, 58, c, 'blue', false, 32); q.say(String(j), 587 + 58 * j, 280, C.dim, 19); }); });
            fade(g, on(6), () => { q.say('ana?', 733, 142, C.gold, 34); });
            if (at(9) > 0) { const k = on(9); [[1, 316, 'lime'], [3, 356, 'lime']].forEach(([p, y, c]) => { K.line(g, 562 + 58 * p, y, mix(562 + 58 * p, 730 + 58 * p, k), y, C[c], 6); q.say('at ' + p, 562 + 58 * p - 12, y, C[c], 21, 'right'); }); }
            fade(g, on(11), () => q.say('genome: 32 looks', 733, 420, C.lime, 30));
          }),
        { k: 'q', q: 'What is the longest piece that occurs twice in *abracadabra*, and how long is it?', qn: 'How long is the longest piece that occurs twice in abracadabra?',
          o: ['$1$', '$3$', '$4$', '$5$'], c: 2, a: '*abra*: $4$ letters',
          w: ['Two of its sorted endings are neighbours: *abra* and *abracadabra*', 'They share their first four letters', '*bra* is a repeat too, but shorter', '*abrac* has $5$ letters and occurs only once'],
          an: "Four. It's abra, at the start and at the end. In the sorted list, the ending abra stands right above the whole word, and they agree for four letters. So for the longest repeat, you only ever compare neighbours. That's how copied homework gets found." },
        { k: 'tip', h: 'Once, or all day?',
          p: 'First ask how often the text is searched. **Once**: roll a number along it. **Often**: sort its endings. **Words on many pages**: for each word, keep the list of pages, and begin with the shortest list.',
          n: "Exam tip. First ask how often the text is searched. Once, so roll a number along it. All day, so sort its endings. And a search engine turns everything round. For each word, it keeps a list of pages. Ask for blue whale heart, and it begins with whale, because that's the shortest list." },
        { k: 'tip', more: true, h: 'A heap of rubble',
          p: 'Put an end sign ▪ after *banana*, sort the endings, and for each write only the letter **in front** of it: **a n n b ▪ a a**. Like letters lie together, so it packs well. And from this alone you can get *banana* back.',
          n: "There's a mad idea hiding in there. For each sorted ending, write down only the letter in front of it. It looks like rubble, but it packs beautifully, and you can get the whole text back out of it. David Wheeler had this idea around nineteen eighty, and didn't think it was worth publishing. Today it's how genomes are put together." },
      ] },

      { t: 'Paid in advance', sub: 'The piggy bank', s: [
        fx('Three coins each',
          "Now for things that repair themselves. A list is full, so it moves to a place twice as big, and everything has to be carried. Whoever comes in at that moment gets a terrible bill. So open a piggy bank. Everybody who comes in pays three coins. One for being written down. One for being carried, at the next move. And one for carrying somebody older, who has nothing left. Now watch the bank. It fills up, and every move nearly empties it. But it never runs dry. That's called amortised cost. It isn't luck. It's a promise about the total.",
          [T(480, 524, 'who comes in', 8, 'dim', 18, 'c'), T(116, 216, 'coins', 8, 'dim', 18)],
          (g, q) => {
            const { K, C, at, on } = q, x0 = 96, y0 = 490, sx = 25, sy = 7.6, n = at(8) > 0 ? cl(at(8) / 7.5) * N : 0;
            [['written down', 'rose', 5], ['my own move', 'lime', 6], ['an older one', 'blue', 7]].forEach(([s, c, k], i) => { fade(g, on(4 + .15 * i), () => { disc(g, q, 130 + 275 * i, 140, '1', 'gold', 25, true, 26); }); fade(g, on(k), () => q.say(s, 166 + 275 * i, 141, C[c], 21, 'left')); });
            fade(g, on(1) * (1 - on(4.5)), () => { for (let i = 0; i < 16; i++) { const k = i < 8 ? ease((at(1.5) - .12 * i) / .6) : 0; if (i < 8) { box(g, q, 200 + 42 * i, 270, 39, 42, null, 'dim'); } box(g, q, 140 + 42 * i, 400, 39, 42, null, 'dim'); } for (let i = 0; i < 8; i++) { const k = ease((at(1.5) - .12 * i) / .6); box(g, q, mix(202 + 42 * i, 142 + 42 * i, k), mix(272, 402, k), 35, 38, null, 'blue', true); } fade(g, on(2), () => { box(g, q, 142 + 336, 402, 35, 38, null, 'rose', true); q.say('bill: 8 + 1', 496, 364, C.rose, 23); }); });
            fade(g, on(8), () => { K.line(g, x0, y0, 930, y0, C.axis, 2); K.line(g, x0, y0, x0, 205, C.axis, 2); [10, 20, 30].forEach(v => { q.say(String(v), x0 - 10, y0 - v * sy, C.dim, 17, 'right'); q.say(String(v), x0 + sx * v, y0 + 15, C.dim, 16); });
              for (let i = 1; i <= n; i++) { g.fillStyle = C.rose; g.fillRect(x0 + sx * i - 8, y0 - sy * COST[i], 16, sy * COST[i]); }
              const P = BANK.slice(0, Math.floor(n) + 1).map((b, i) => [x0 + sx * i, y0 - sy * b]); if (P.length > 1) { K.poly(g, P, 1, C.gold, 4.5); const z = P[P.length - 1]; K.dot(g, z[0], z[1], 8, C.gold2); }
              q.say('in the bank', 720, 200 + 30, C.gold, 21); q.say('cost of this one', 400, 300, C.rose, 21); });
          }),
        fx('Back and forth',
          "The list can shrink as well. When half of it is empty, move to half the room? Sounds tidy. Here are eight things, in a room for eight. One comes in, so everybody moves to sixteen. One goes out. Half empty, so everybody moves back. In, out, in, out, and every time, all eight are carried. The promise is broken. So wait until only a quarter is full. Then there's space on both sides, and lots of cheap steps before the next move. Your heating at home does the same, or it would click on and off all night.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, ev = [4, 6.3, 7, 7.3, 7.6, 7.85], X = i => 62 + 52.4 * i; let m = 0, t0 = 0; ev.forEach((k, i) => { if (at(k) > .35) { m = i + 1; t0 = at(k) - .35; } });
            if (at(9) < 0) fade(g, on(3), () => { const big = m % 2 === 1, k = m ? ease(t0 / .8) : 1, yA = 160, yB = 300, from = m ? (big ? yA : yB) : yA, to = big ? yB : yA; for (let i = 0; i < 16; i++) { if (i < 8) fade(g, big ? .35 : 1, () => box(g, q, X(i), yA, 48, 60, null, 'dim')); fade(g, big ? 1 : .18, () => box(g, q, X(i), yB, 48, 60, null, 'dim')); }
                for (let i = 0; i < 8; i++) box(g, q, X(i) + 4, mix(from, to, k) + 4, 40, 52, null, 'blue', true);
                if (big) fade(g, ease(t0 / .5), () => box(g, q, X(8) + 4, yB + 4, 40, 52, null, 'gold', true)); q.say('room for 8', X(8) + 12, yA + 30, big ? C.dim : C.ink, 21, 'left'); q.say('room for 16', X(15) + 48, yB + 84, big ? C.ink : C.dim, 21, 'right');
                fade(g, on(4), () => { q.say('carried so far', 300, 440, C.dim, 22, 'right'); q.say(String(8 * m), 350, 438, C.rose, 62, 'left'); }); fade(g, on(8), () => q.say('no promise left', 760, 440, C.rose, 28)); });
            else fade(g, on(9), () => { const out = at(9.3) > 0 ? Math.min(4, Math.floor(at(9.3) / .45)) : 0, k = ease((at(10) - .1) / .9); q.say('room for 16', X(15) + 48, 244, C.dim, 21, 'right'); for (let i = 0; i < 16; i++) box(g, q, X(i), 160, 48, 60, null, 'dim'); for (let i = 0; i < 8 - out; i++) box(g, q, X(i) + 4, mix(164, 304, i < 4 ? k : 0), 40, 52, null, 'blue', true); if (out === 4) q.say('a quarter full: now move', X(0), 136, C.gold, 23, 'left');
              fade(g, on(10), () => { for (let i = 0; i < 8; i++) if (i > 3 || k > .9) fade(g, i < 4 ? 0 : 1, () => box(g, q, X(i), 300, 48, 60, null, 'dim')); q.say('room for 8', X(8) + 12, 330, C.ink, 21, 'left'); });
              fade(g, on(10.5), () => { K.arrow(g, X(4), 392, X(8) - 6, 392, C.lime, 5); K.arrow(g, X(4) - 6, 392, X(2), 392, C.lime, 5); q.say('up to 8', X(4) + 60, 424, C.lime, 21, 'left'); q.say('down to 2', X(3) + 30, 424, C.lime, 21, 'right'); q.say('no move in between', 760, 424, C.lime, 26); }); });
          }),
        { k: 'calc', h: 'A counter', q: 'A binary counter goes from $0$ to $1000$. Each bit that turns over costs $1$. What is the total cost?', qn: 'A binary counter goes from nought to one thousand. Each bit that turns over costs one. What is the total cost?',
          fig: [T(742, 118, '$0$ to $8$', null, 'dim', 19, 'c'), { t: 'cells', x: 658, y: 134, cell: 37, px: 19, rows: bin }, S({ t: 'hl', x: 769, y: 134, w: 37, h: 333, col: 'gold' }, 0), ...[['8', 787], ['4', 750], ['2', 713], ['1', 676]].map(([s, x], i) => S(T(x, 490, `$${s}$`, null, i ? 'lime' : 'gold', 24, 'c'), i ? 1 : 0)), S(T(830, 490, 'turns', null, 'dim', 19), 0), S({ t: 'hl', x: 658, y: 393, w: 148, h: 74, col: 'rose' }, 3), S(T(822, 430, 'all $4$', null, 'rose', 21), 3)],
          steps: [
            { s: 'The last bit turns every time: $1000$', why: '$0, 1, 0, 1, \\dots$', n: 'Go column by column. The last bit turns over every time. A thousand.' },
            { s: 'Next: $500$, $250$, $125$, $62$, $31$, $15$, $7$, $3$, $1$', why: 'each half as often, rounded down', n: 'The one before it turns every second time, so five hundred. Then every fourth time, and so on. Halve it, and round down.' },
            { s: 'Together $1994 < 2\\times1000$', why: '$1 + \\tfrac12 + \\tfrac14 + \\dots < 2$', n: "Add them up. One thousand nine hundred and ninety four. Always under two for each step, however far you count." },
            { s: 'Yet $511 \\to 512$ turns ten bits at once', why: 'the nine ones were saved up before', n: 'And yet one step, from five hundred and eleven, turns ten bits at once. That was paid for by all the easy steps that made those ones. Another piggy bank.' } ] },
        { k: 'tip', warn: true, h: 'A promise about what?', wrong: 'Amortised $O(1)$ means that every step is quick.',
          p: 'It promises the **total**, for every input. A single step may still carry everything. In a brake or a pacemaker, carry a few items with every step instead.',
          n: "Don't say that every step is quick. It's the total that's promised. One step may still carry a million things. That's fine for a shop, and not for the brakes of a car. There, you'd carry a few items with every step.", strikeAt: 1 },
        { k: 'q', q: 'Somebody makes a list grow by $100$ places each time, not double. It starts with $100$ places. How many copies until $1000$ items are in?', qn: 'Somebody makes a list grow by a hundred places each time, instead of doubling. It starts with a hundred places. How many items are copied until a thousand are in?',
          o: ['$900$', '$1000$', '$4500$', '$9000$'], c: 2, a: '$100 + 200 + \\dots + 900 = 4500$',
          w: ['Every move carries everything that is there', '$900$ is only the last move', '$9000$ pretends that all nine moves are as big as the last', 'For $10^6$ items: $5\\times10^9$ copies. Doubling: about $10^6$'],
          an: "Four thousand five hundred. Each of the nine moves carries everything there is, a hundred, then two hundred, up to nine hundred. It doesn't look too bad. But for a million items, it's five thousand million copies, where doubling needs about one million." },
      ] },

      { t: 'Trees that stay low', sub: 'By luck, by rule, by habit', s: [
        fx('By luck: a raffle ticket for every key',
          "Put sorted keys into a plain search tree, and you get a staircase, fifteen levels deep. So give every key a random number too, like a raffle ticket. Higher tickets have to stand higher. A new key comes in at the bottom, and turns its way up past the lower ones. Watch them come in, still in order. Look, nobody moves sideways. A rotation only changes who's above whom. " + ({ 5: 'Five', 6: 'Six', 7: 'Seven' })[TD] + " levels. It's the tree that a random order would have made. The luck is in the program, so no data can be nasty enough. It's called a treap.",
          [T(68, 466, 'tickets', 1, 'dim', 18, 'l')],
          (g, q) => {
            const { K, C, at, on } = q, top = 126, dy = 23.4, n = at(4) > 0 ? at(4) / Math.max(.3, (at(4) - at(7)) / MK) : 0, i = Math.min(MK - 1, Math.floor(n)), m = ease((n - i) / .6);
            fade(g, on(0, 1.4) * (at(4) > 0 ? .22 : 1), () => { for (let k = 1; k <= MK; k++) { if (k > 1) K.line(g, KX(k - 1), top + dy * (k - 2), KX(k), top + dy * (k - 1), C.rose, 2.4); } for (let k = 1; k <= MK; k++) { disc(g, q, KX(k), top + dy * (k - 1), at(4) > 0 ? null : String(k), 'rose', 14, false, 15); } });
            for (let k = 1; k <= MK; k++) fade(g, on(1 + .03 * k), () => q.say(String(TICKET[k - 1]), KX(k), 494, at(4) > 0 && k > i + 1 ? C.dim : C.gold, 20));
            if (n > 0) { const A = i ? Object.assign({}, TREAP[i - 1], { [i + 1]: [Math.max(...Object.values(TREAP[i - 1]).map(a => a[0])) + 1, null] }) : null; keys(g, q, A, TREAP[i], m, 46, () => true, k => +k === i + 1 && n < MK + .5 ? 'gold' : null, 20, top + 4); }
          }),
        fx('By rule: how thin can it get?',
          "An A V L tree leaves nothing to luck. At every node, left and right may differ by one level, no more. So what's the thinnest tree that's still allowed? One level needs one node. Two levels need two. For three, take a root, hang the thinnest two level tree on one side, and the thinnest one level tree on the other. Four. The same way, seven, and twelve. Each is the last two together, plus one. That grows by more than half with every level. So a million keys are never deeper than twenty eight levels. Perfect would be twenty.",
          [T(480, 470, '$N(h) = N(h-1) + N(h-2) + 1$', 8, 'gold', 27, 'c'), T(480, 516, '$10^6$ keys: at most $28$ levels, perfect $20$', 10, 'lime', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, W = [3, 4, 5, 7, 7.5]; THIN.forEach((t, h) => fade(g, on(W[h]), () => { const X = i => TX0[h] + TW[h] * i, Y = d => 142 + 52 * d, rt = t.P.find(p => p[1] === 0)[0], col = i => i === rt ? 'gold' : i < rt ? 'blue' : 'violet'; t.L.forEach(([a, b]) => K.line(g, X(a[0]), Y(a[1]), X(b[0]), Y(b[1]), C.dim, 2.6)); t.P.forEach(p => { disc(g, q, X(p[0]), Y(p[1]), null, h > 1 ? col(p[0]) : 'blue', 10.5, true); }); q.say(String(t.w), X((t.w - 1) / 2), 410, C.lime, 34); }));
            fade(g, on(3), () => q.say('nodes', 48, 376, C.dim, 18, 'left'));
          }),
        { k: 'q', q: 'The thinnest AVL trees with $1$ to $5$ levels have $1, 2, 4, 7, 12$ nodes. How many has the thinnest one with $6$ levels?', qn: 'The thinnest A V L trees with one to five levels have one, two, four, seven and twelve nodes. How many has the thinnest one with six levels?',
          o: ['$19$', '$20$', '$24$', '$63$'], c: 1, a: '$12 + 7 + 1 = 20$',
          w: ['One side has $5$ levels, the other may have only $4$, and there is a root', '$19$ forgets the root', '$24$ doubles the last one', '$63$ is the **fullest** tree with $6$ levels'],
          an: "Twenty. One side has the thinnest five level tree, twelve nodes. The other side may be one level shorter, so seven. And one root. Nineteen forgets the root, and sixty three is the fullest tree with six levels, not the thinnest." },
        fx('By habit: bring it to the top',
          "And then there's the splay tree, which remembers nothing at all. No heights, no tickets. It has one habit. Whatever you look for gets turned up to the top. Here's the worst tree there is, and you ask for the one, right at the bottom. That's a long walk. But look what the walk leaves behind. " + ({ 8: 'Eight', 9: 'Nine' })[SD] + " levels instead of fifteen. The slow search has tidied up for the next ones. So one search can be slow, and a long run of them never is. It's the piggy bank again. And whatever you ask for often stays near the top by itself.",
          [],
          (g, q) => {
            const { K, C, at, on } = q, L = SPLAY.length - 1, f = at(6) > 0 ? cl(at(6) / 1.15, 0, L) : 0, i = Math.min(L, Math.floor(f) + (f > Math.floor(f) ? 1 : 0)), m = i ? ease((f - (i - 1)) / .8) : 1, walk = at(4.4) > 0 ? at(4.4) / 2.4 * 15 : 0;
            fade(g, on(.3, 1), () => keys(g, q, i ? SPLAY[i - 1] : null, SPLAY[i], m, 25.6, () => true, k => k === '1' && at(4) > 0 ? 'gold' : at(6) < 0 && 16 - k <= walk ? 'rose' : null, 16, 122));
            fade(g, on(7), () => q.say('15 levels → ' + SD, 690, 486, C.lime, 30)); if (at(4.4) > 0 && at(6) < 0) q.say('steps: ' + Math.min(14, Math.floor(walk)), 690, 486, C.rose, 30);
          }),
        { k: 'tbl', h: 'Four ways to stay low', rows: [['Tree', 'Remembers', 'Promise'], ['AVL', 'the heights', 'never deeper than $1.44\\log_2 n$'], ['Treap', 'a random number', 'about $2\\ln n$ on average'], ['Splay', 'nothing', '$O(\\log n)$, amortised'], ['B-tree', 'many keys in each node', 'a few trips to the disk']],
          n: "So there's a rule, luck, or a habit. And for a disk, a B tree, which is wide and flat, because every trip is slow. Here's something nobody knows. The splay tree may be as good as any search tree at all, up to a fixed factor, even one that knows the future. That was guessed in nineteen eighty five, and it's still open." },
      ] },

      { t: 'Put it together', sub: 'A site full of songs', s: [
        { k: 'xq', ctx: 'A site keeps the words of many songs, $10^7$ letters in all.',
          ctxn: 'A site keeps the words of many songs, ten million letters in all.',
          parts: [
            { q: 'Once, $1000$ pieces of $30$ letters must be found. Compare trying each piece at every place with a rolling hash.', qn: 'Just once, a thousand pieces of thirty letters must be found. Compare trying each piece at every place with a rolling hash.', m: 3, a: ['M1 One by one: $1000\\times10^7 = 10^{10}$ places', 'M1 Put the $1000$ hashes into a hash table, and roll along once', 'A1 About $10^7$ steps, and a comparison at each hit'], an: 'One by one, every piece meets every place. Ten thousand million. Instead, put the thousand numbers into a hash table, and roll along the text once. Ten million steps, and you compare only when a number turns up.' },
            { q: 'Now pieces come in all day. What do you build, and how many looks does a piece take?', qn: 'Now pieces come in all day. What do you build, and how many looks does a piece take?', m: 2, a: ['B1 A suffix array: all endings, sorted', 'A1 $\\log_2 10^7 = 23.3$, so about $24$'], an: 'Sort all the endings, once. Then halve. Log two of ten million is a little over twenty three, so about twenty four looks.' },
            { q: 'Requests wait in a list. It doubles when it is full, and halves when half of it is empty. What can go wrong, and what is the cure?', qn: 'The requests wait in a list. It doubles when it is full, and halves when half of it is empty. What can go wrong, and what is the cure?', m: 3, a: ['M1 At the edge, one in and one out moves it each time', 'M1 Each move copies all $n$: no longer $O(1)$ amortised', 'A1 Halve only when a **quarter** is full'], w: '"It is slow" earns nothing. Say when it moves, and what each move costs.', an: 'At the edge, one comes in, one goes out, and it moves every time. Each move copies everything, so the promise is gone. Halve only at a quarter, and there is always a stretch of cheap steps in between.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['A tree of letters: you pay for letters, not for words', 'A rolling number: one out, one in. Then compare', 'Sorted endings: prepare once, then halve', 'Amortised: pay in advance, a promise on the total', 'Leave a gap between growing and shrinking', 'Keep a tree low by luck, by rule or by habit'],
          at: [0, 1, 2, 3, 4, 5],
          n: "A tree of letters finishes your words. A rolling number searches a text once, as long as you compare at the end. Sorted endings let you search it all day. A slow step is fine when it's paid for in advance. Leave a gap, or you'll move back and forth for ever. And a tree stays low by luck, by rule, or by habit. Somebody just tidied up before you asked." },
      ] },
    ] });
})();
