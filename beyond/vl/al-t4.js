// Algorithms and Secret Codes, topic 4: Secret codes. One lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the open message green and lime, the secret text blue, the key gold, Bela violet, the spy and what fails rose.
(function () {
  const PI = Math.PI, TAU = 2 * PI;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al }), S = (o, step) => Object.assign(o, { step }), off = (o, until) => Object.assign(o, { until });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .8)), C: K.C, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const card = (g, x, y, w, h, r, fill, edge, lw) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); if (fill) { g.fillStyle = fill; g.fill(); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.stroke(); } };
  const ring = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const DARK = '#0a1914', OFF = '#15392f';
  const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', A = c => ABC.indexOf(c), mod = (a, n) => ((a % n) + n) % n, move = (s, k) => [...s].map(c => A(c) < 0 ? c : ABC[mod(A(c) + k, 26)]).join(''), pw = (b, e, n) => { let r = 1; for (let i = 0; i < e; i++) r = r * b % n; return r; };
  const GREEN = '#2c5a41', BLUE = '#1d3f5c', GOLD = '#5a4a24';
  // a letter on a tile
  const tile = (q, g, x, y, s, ch, fill, ink, edge) => { card(g, x - s * .46, y - s * .46, s * .92, s * .92, s * .14, fill, edge || q.C.dim, 2); if (ch) q.say(ch, x, y + s * .04, ink || q.C.ink, s * (ch.length > 2 ? .4 : .56)); };
  const MSG = 'COME AT NINE', SEC = move(MSG, 3);
  /* ---------- a mixed alphabet, and the note it hides ---------- */
  const MIX = 'KVRTQMZCJUBYLAGWNFHXSOEDIP', NOTE = ['MEET ME AT THE', 'THEATRE AFTER', 'THE SHOW THE KEY', 'IS UNDER A SEAT'], hide = s => [...s].map(c => A(c) < 0 ? c : MIX[A(c)]).join(''), CNT = {}; NOTE.join('').replace(/ /g, '').split('').forEach(c => { CNT[c] = (CNT[c] || 0) + 1; }); const TOP = Object.entries(CNT).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const PAD = 'XQZB', WORDS = ['PARK', 'HOME', 'SHOP', 'LAKE', 'CAFE', 'POOL', 'ZOOM', 'BENE'.replace('BENE', 'GYMS'), 'QUAY', 'DOCK'];
  /* ---------- paint: mixing multiplies what each colour lets through ---------- */
  const YEL = [246, 206, 62], MINE = [60, 118, 222], HERS = [226, 78, 92], blend = (...L) => [0, 1, 2].map(i => Math.round(Math.pow(L.reduce((a, c) => a * c[i], 1), 1 / L.length))), rgb = c => `rgb(${c.join(',')})`, fades = (a, b, k) => a.map((v, i) => Math.round(mix(v, b[i], cl(k))));
  const pot = (q, g, x, y, s, c, full) => { const w = 58 * s, h = 62 * s, f = full == null ? 1 : full; if (c && f > 0) { card(g, x - w / 2 + 3, y + h / 2 - (h - 12) * f, w - 6, (h - 12) * f - 2, 9 * s, rgb(c)); } card(g, x - w / 2, y - h / 2, w, h, 11 * s, null, q.C.ink, 2.6); q.K.line(g, x - w / 2 - 4, y - h / 2, x + w / 2 + 4, y - h / 2, q.C.ink, 3.4); };
  const PWR = Array.from({ length: 23 }, (_, i) => pw(5, i, 23));   // 1, 5, 2, 10, 4, 20, 8 …
  const PRIMES = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53];
  // a padlock: open from 0 to 1, and a box for it
  const lock = (q, g, x, y, s, open, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = '#cfd8d0'; g.lineWidth = 8; g.lineCap = 'round'; g.save(); g.translate(0, -14 * open); if (open > 0) { g.translate(17, 0); g.rotate(.5 * open); g.translate(-17, 0); } g.beginPath(); g.moveTo(-17, 2); g.lineTo(-17, -18); g.arc(0, -18, 17, PI, 0); g.lineTo(17, open > .05 ? 4 : 2); g.stroke(); g.restore(); card(g, -29, 0, 58, 46, 9, c || q.C.gold, '#3a2e10', 2); g.fillStyle = '#3a2e10'; g.beginPath(); g.arc(0, 19, 6.5, 0, TAU); g.fill(); g.fillRect(-2.6, 20, 5.2, 14); g.restore(); };
  const key = (q, g, x, y, s, c) => { g.save(); g.translate(x, y); g.scale(s, s); g.strokeStyle = c || q.C.lime; g.lineWidth = 7; g.lineCap = 'round'; g.beginPath(); g.arc(-26, 0, 13, 0, TAU); g.moveTo(-13, 0); g.lineTo(32, 0); g.moveTo(20, 0); g.lineTo(20, 13); g.moveTo(31, 0); g.lineTo(31, 13); g.stroke(); g.restore(); };
  const chest = (q, g, x, y, s, lid) => { g.save(); g.translate(x, y); g.scale(s, s); card(g, -62, -22, 124, 74, 6, '#7a5230', '#3c2612', 3); g.save(); g.translate(-62, -22); g.rotate(-.9 * lid); card(g, 0, -20, 124, 22, 6, '#8f6238', '#3c2612', 3); g.restore(); g.restore(); };
  const mail = (q, g, x, y, c, s) => { s = s || 1; card(g, x - 34 * s, y - 22 * s, 68 * s, 44 * s, 6, '#f1eedd', c, 3); q.K.line(g, x - 32 * s, y - 19 * s, x, y + 5 * s, c, 2.5); q.K.line(g, x + 32 * s, y - 19 * s, x, y + 5 * s, c, 2.5); };
  const spectrum = m => `hsl(${Math.round(m / 55 * 300)},68%,60%)`, CUBE = Array.from({ length: 55 }, (_, m) => pw(m, 3, 55));
  const tx = (x, y, s, col, step, px, al) => S(T(x, y, s, null, col, px || 22, al || 'c'), step), word = (x, y, w, col, step) => S({ t: 'cells', x, y, cell: 46, rows: [[...w]], cols: [[...w].map(() => col || null)], px: 24 }, step);

  BVL.add('al-t4', {
    title: 'Secret codes', challenge: true,
    intro: 'Two people shout across a full room, everybody hears every word, and still they end up with a secret that nobody else knows. From Caesar\'s alphabet and how to break it, to the sum behind it, to a lock made of two prime numbers that anyone can shut.',
    chapters: [
      { t: 'Shout it across the room', sub: 'A secret that everybody hears', s: [
        fx('Everybody is listening', N(
          'You and Bela stand at opposite ends of a full room.',
          'You may only shout, and everybody hears every word.',
          'You shout: eight!',
          'She shouts: twenty one!',
          'And now you both know the same secret number, and nobody else in the room does.',
          'For two thousand years, people would have sworn that this is impossible.',
          'Your phone does it every time you open a web page.'),
          [{ t: 'person', x: 110, y: 330, s: 1.5, col: 'gold', s1: 'you', at: 0 }, { t: 'person', x: 850, y: 330, s: 1.5, col: 'violet', hair: '#5b2a1c', s1: 'Bela', at: 0 }, { t: 'people', x: 262, y: 290, n: 36, per: 9, gap: 54, size: 38, at: 0.4 }, { t: 'say', x: 52, y: 160, w: 150, s: 'Eight!', px: 27, at: 2 }, { t: 'say', x: 670, y: 160, w: 250, s: 'Twenty one!', px: 27, tip: 'r', at: 3 }],
          (g, q) => {
            const { at, on, C, say } = q; [[2, 150, 240, C.gold], [3, 810, 240, C.violet]].forEach(([k, x, y, c]) => { if (at(k) > 0 && at(k) < 3) for (let i = 0; i < 3; i++) { const r = (at(k) * 260 - i * 110); if (r > 10 && r < 760) fade(g, .6 * (1 - r / 760), () => { g.save(); g.beginPath(); g.rect(20, 245, 920, 290); g.clip(); ring(g, x, y + 40, r, c, 4); g.restore(); }); } });
            if (at(4) > 0) { fade(g, on(4), () => [[110, 262], [850, 262]].forEach(([x]) => key(q, g, x + 2, 478, .95, C.lime))); if (at(4.5) > 0) for (let i = 0; i < 9; i++) fade(g, ease((at(4.5) - .08 * i) / .3), () => say('?', 262 + 54 * i, 244 + 4 * Math.sin(q.t * 3 + i), C.rose, 30)); }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Break two old codes with a pencil', 'Say what makes a code truly safe', 'Agree on a secret while everybody listens', 'Build a lock from two prime numbers'],
          n: "By the end you can do it yourself, with a pencil. But first, let's break something." },
      ] },

      { t: 'Three places along', sub: 'Caesar, and how to break him', s: [
        fx('Slide the alphabet', N(
          'Julius Caesar moved every letter three places along.',
          'A becomes D, B becomes E, and after Z you start again.',
          'So this message turns into that one.',
          'The three is the key.',
          'Whoever knows it slides the letters back.'),
          [T(60, 130, 'the alphabet', 0, 'lime', 20), T(60, 268, 'three along', 1, 'blue', 20), T(820, 268, 'key: $3$', 3, 'gold', 26, 'c')],
          (g, q) => {
            const { at, on, C } = q, s = 32.5, sl = 3 * ease(at(.3) / 1.6), x = i => 73 + s * i; for (let i = 0; i < 26; i++) { tile(q, g, x(i), 172, s, ABC[i], GREEN, C.ink); const p = mod(i - sl, 26), e = p > 25.3 || p < -.3 ? 0 : 1; fade(g, e, () => tile(q, g, x(Math.min(p, 25.5)), 222, s, ABC[i], BLUE, C.ink, C.blue)); }
            if (at(1) > 0) [[0, 1], [1, 1.5], [25, 2]].forEach(([i, k]) => fade(g, on(k, .3), () => { g.strokeStyle = C.gold; card(g, x(i) - 18, 152, 36, 92, 8, null, C.gold, 3.5); }));
            if (at(2) > 0) [...MSG].forEach((c, i) => { if (c === ' ') return; const X = 96 + 64 * i + 32, k = ease((at(2) - .1 * i) / .4), back = at(4) > 0 ? ease((at(4) - .1 * i) / .4) : 0, d = ease((at(2.3) - .16 * i) / .5); fade(g, k, () => tile(q, g, X, 345, 58, c, GREEN, C.ink, back > .5 ? C.lime : null)); if (d > 0) { q.K.arrow(g, X, back > 0 ? 428 : 378, X, back > 0 ? 380 : 424, back > 0 ? C.gold : C.dim, 2.6, back > 0 ? back : d, 10); fade(g, d, () => tile(q, g, X, 460, 58, SEC[i], BLUE, C.ink, C.blue)); } });
          }),
        fx('Try every key', N(
          "Now you're the spy.",
          'You caught this, and you know the method, but not the key.',
          'How many keys are there?',
          'Twenty five.',
          'So write them all down, one under the other.',
          'Nonsense, nonsense, nonsense.',
          'And there it is.',
          'Your tea is still hot.'),
          [T(60, 128, SEC, 1, 'blue', 32), T(900, 128, '$25$ keys', 3, 'rose', 26, 'r')],
          (g, q) => {
            const { at, on, C, say } = q, d = (at(4) - at(6)) / 25; for (let k = 1; k <= 25; k++) { const r = (k - 1) % 9, c = Math.floor((k - 1) / 9), x = 60 + 300 * c, y = 182 + 38 * r, a = ease((at(4) - .05 * k) / .3), win = k === 3 && at(6) > 0, scan = at(5) > 0 && at(6) < 0 && Math.floor(at(5) * 13) % 25 === k - 1; if (a <= 0) continue; fade(g, a * (at(6) > 0 && !win ? .45 : 1), () => { if (win) card(g, x - 12, y - 19, 282, 38, 8, 'rgba(200,226,120,.16)', C.lime, 3); if (scan) card(g, x - 12, y - 19, 282, 38, 8, null, C.gold, 2); say(String(k), x + 22, y + 1, win ? C.lime : C.dim, 19, 'right'); say(move(SEC, -k), x + 40, y + 1, win ? C.lime : C.ink, 22, 'left'); }); } void d;
          }),
        { k: 'q', q: 'To be safer, you use Caesar\'s code **twice**: first with key $3$, then with key $5$ on the result. How much safer is that?', qn: "To be safer, you use Caesar's code twice, first with key three, then with key five. How much safer is that?",
          fig: [T(750, 150, 'A', null, 'lime', 40, 'c'), { t: 'arrow', x1: 750, y1: 180, x2: 750, y2: 228, col: 'gold' }, T(766, 204, '$+3$', null, 'gold', 24), T(750, 258, 'D', null, 'blue', 40, 'c'), { t: 'arrow', x1: 750, y1: 288, x2: 750, y2: 336, col: 'gold' }, T(766, 312, '$+5$', null, 'gold', 24), T(750, 366, 'I', null, 'blue', 40, 'c')],
          o: ['Twice as safe', '$25$ times as safe', 'Not at all', 'Nobody can break it now'], c: 2, a: 'Not at all: it is the same as key $8$',
          w: ['$3+5 = 8$: A becomes D, and D becomes I, eight after A', 'The spy still tries $25$ keys and finds the message at number $8$', '$25$ times would be true only if two moves made something new'],
          an: "Not at all. Three along, then five along, is eight along. The spy still tries twenty five keys, and number eight works. Doing something weak twice doesn't make it strong." },
      ] },

      { t: 'Mix the letters', sub: 'A huge number of keys, and still weak', s: [
        fx('More keys than you can try', N(
          "So don't slide the letters.",
          'Mix them, in any wild order.',
          'Now how many keys are there?',
          'Twenty six choices for A, twenty five for B, and so on.',
          "That's a number with twenty seven digits.",
          'Try a billion every second, and you need thirteen billion years.',
          'That sounds safe.'),
          [T(480, 412, '$26! = 403\\,291\\,461\\,126\\,605\\,635\\,584\\,000\\,000$', 4, 'gold', 28, 'c'), T(480, 470, 'about $13$ billion years', 5, 'rose', 27, 'c')],
          (g, q) => {
            const { at, on, C, K } = q, s = 32.5, x = i => 73 + s * i, kk = ease(at(1) / 1.8); for (let i = 0; i < 26; i++) { const j = A(MIX[i]); if (at(1) > 0) { const e = ease((at(1) - .05 * i) / .8), hot = at(3) > 0 && Math.floor(at(3) * 3) === i; K.line(g, x(i), 160, mix(x(i), x(i), e), 160, C.dim, 1); fade(g, hot ? 1 : .55, () => K.poly(g, [[x(i), 158], [x(i), 185], [x(j), 290], [x(j), 318]], e, hot ? C.gold : C.blue, hot ? 4 : 2)); } tile(q, g, x(i), 140, s, ABC[i], GREEN, C.ink); fade(g, .4 + .6 * kk, () => tile(q, g, x(i), 336, s, ABC[i], BLUE, C.ink, C.blue)); }
          }),
        fx('But E is still E', N(
          'Now watch it fall.',
          'Count the letters.',
          'Q turns up most, and the commonest letter in English is E.',
          'Look at this word, X C Q.',
          'It comes three times, and it ends in E: that must be THE.',
          'So X is T, and C is H.',
          'A letter standing alone is A or I.',
          'Here it fits as A.',
          'Now this can only be theatre, and that one after.',
          'And the rest falls like dominoes.'),
          [T(836, 128, 'how often', 1, 'dim', 19, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, when = { E: 2.6, T: 5, H: 5.4, A: 7, R: 8, F: 8.5 }, s = 41; NOTE.forEach((ln, r) => [...ln].forEach((c, i) => { if (c === ' ') return; const x = 62 + s * i, y = 160 + 94 * r, w = when[c] || 9 + .018 * A(c), k = ease(at(w) / .45), inn = ease((at(0) - .02 * (r * 14 + i)) / .3); fade(g, inn, () => { tile(q, g, x, y, s, k > .5 ? c : hide(c), k > .5 ? GREEN : BLUE, k > .5 ? C.ink : C.blue, k > .5 ? C.lime : C.blue); if (k > .5) say(hide(c), x, y + 32, C.dim, 15); }); }));
            const the = [[0, 11], [2, 0], [2, 9]]; if (at(3) > 0 && at(6) < 0) the.forEach(([r, i], j) => fade(g, on(3 + .3 * j, .4), () => card(g, 62 + s * i - 24, 160 + 94 * r - 24, s * 3 + 6, 48, 9, null, C.gold, 4))); if (at(6) > 0 && at(8) < 0) fade(g, on(6), () => card(g, 62 + s * 9 - 24, 160 + 94 * 3 - 24, 48, 48, 9, null, C.gold, 4));
            if (at(8) > 0 && at(9) < 0) [[1, 0, 7], [1, 8, 5]].forEach(([r, i, n], j) => fade(g, on(8 + .4 * j, .4), () => card(g, 62 + s * i - 24, 160 + 94 * r - 24, s * n + 6, 48, 9, null, C.gold, 4)));
            if (at(1) > 0) { K.line(g, 746, 440, 926, 440, C.axis, 2); TOP.forEach(([c, n], i) => { const k = ease((at(1) - .15 * i) / .6), x = 766 + 35 * i, known = at(when[c] || 9) > 0; g.fillStyle = known ? C.lime : C.blue; g.fillRect(x - 12, 440 - 22 * n * k, 24, 22 * n * k); fade(g, k, () => { say(String(n), x, 440 - 22 * n * k - 14, C.dim, 18); say(hide(c), x, 460, C.blue, 21); if (known) say(c, x, 488, C.lime, 21); }); }); }
          }),
        { k: 'calc', h: 'Crack this one', q: 'Another mixed alphabet, in English: $\\;$ **XKZ FDX IDX MA XKZ GDX**. What does it say?', qn: "Here's another mixed alphabet. You see six short words, and the first and the fifth are the same. What does it say?",
          fig: [word(590, 130, 'XKZ'), word(774, 130, 'FDX'), word(590, 245, 'IDX'), word(774, 245, 'MA'), word(590, 360, 'XKZ'), word(774, 360, 'GDX'),
            ...[[590, 192], [590, 422]].flatMap(([x, y]) => [...'THE'].map((c, i) => tx(x + 23 + 46 * i, y, c, 'lime', 0, 26))), tx(889, 192, 'T', 'lime', 0, 26), tx(705, 307, 'T', 'lime', 0, 26), tx(889, 422, 'T', 'lime', 0, 26), tx(843, 192, 'A', 'gold', 1, 26), tx(659, 307, 'A', 'gold', 1, 26), tx(843, 422, 'A', 'gold', 1, 26), tx(797, 307, 'O', 'blue', 2, 26), tx(843, 307, 'N', 'blue', 2, 26), tx(797, 192, 'C', 'rose', 3, 26), tx(613, 307, 'S', 'rose', 3, 26), tx(797, 422, 'M', 'rose', 3, 26)],
          steps: [
            { s: 'XKZ twice: **THE**', why: 'the most common word of three letters', n: 'The same three letters twice. Try THE. That gives you T, H and E.' },
            { s: 'FDX, IDX, GDX are ?DT: D is A', why: 'a vowel has to stand before the T', n: 'Three words end in D X, and X is T. So D must be a vowel. Try A: three words that end in A T.' },
            { s: 'MA stands before THE: **ON**', why: 'not AT or TO: A and T are taken', n: 'Two letters in front of THE. Not at, and not to, because A and T are taken. On, or in. Try on.' },
            { s: '?AT ?AT ON THE ?AT: **CAT SAT, MAT**', why: 'F, I and G are three different letters', n: 'Something at, something at, on the something at. The cat sat on the mat!' },
            { s: 'Or THE RAT SAT ON THE HAT? No: H is taken', why: 'but RAT and MAT would fit as well', n: "But careful. The rat sat on the mat would fit as well. Six words are too few to be sure. The longer the message, the surer the spy." } ] },
        { k: 'tip', warn: true, h: '"Nobody knows how my code works"', wrong: 'I invented my code myself and tell nobody how it works, so it is safe.',
          p: 'Methods get found out, and patterns show through. Trust a method that **everybody** knows and many have tried to break, where only the **key** is secret.',
          n: "I made up my own code, and nobody knows how it works, so it's safe. No! Methods get found out, and patterns show through. Trust a method that everybody knows, where only the key is secret.", strikeAt: 1 },
      ] },

      { t: 'The code nobody can break', sub: 'And its price', s: [
        fx('Every word is possible', N(
          'Is there a code that nobody can break?',
          'Yes.',
          'Give every letter a move of its own, by pure chance, and never use those moves again.',
          "Here's a secret word: the place where they'll meet.",
          'With these moves it says park.',
          'With these it says home.',
          "Or shop, lake, café: every word of four letters has its row of moves.",
          'So counting and trying tell you nothing.',
          'The price is a key as long as the message, carried there in secret.',
          "But if you can do that, why not carry the message?"),
          [T(60, 168, 'you caught', 3, 'blue', 23), T(60, 303, 'the moves', 4, 'gold', 23), T(60, 438, 'it says', 4, 'lime', 23), T(905, 168, 'one-time pad', 2, 'gold', 24, 'r'), T(905, 438, 'or any other', 7, 'rose', 24, 'r')],
          (g, q) => {
            const { at, on, C, say, K } = q, X = i => 300 + 105 * i, n = at(5) < 0 ? 0 : at(6) < 0 ? 1 : 2 + Math.floor(at(6) / .95) % 8, age = at(5) < 0 ? at(4) : at(6) < 0 ? at(5) : at(6) % .95, W = WORDS[n];
            if (at(3) < 0 && at(2) > 0) fade(g, on(2) * (1 - on(2.95, .3)), () => { for (let i = 0; i < 4; i++) tile(q, g, X(i), 303, 88, '+' + Math.floor(mod(13 + 47 * Math.sin(i * 5 + Math.floor(q.t * 5)), 26)), GOLD, C.gold, C.gold); });
            if (at(3) > 0) [...PAD].forEach((c, i) => { fade(g, ease((at(3) - .1 * i) / .4), () => tile(q, g, X(i), 168, 92, c, BLUE, C.ink, C.blue)); if (at(4) < 0) return; const k = ease((age - .06 * i) / .22), m = mod(A(c) - A(W[i]), 26); fade(g, on(4), () => { tile(q, g, X(i), 303, 88, k > .5 ? '+' + m : '', GOLD, C.gold2, C.gold); K.arrow(g, X(i), 388, X(i), 353, C.dim, 2.5, 1, 10); K.arrow(g, X(i), 254, X(i), 219, C.dim, 2.5, 1, 10); tile(q, g, X(i), 438, 92, k > .5 ? W[i] : '', GREEN, C.ink, C.lime); }); });
          }),
        { k: 'q', q: 'To save paper, somebody uses the same random key for **two** messages. Why is that a disaster?', qn: 'To save paper, somebody uses the same random key for two messages. Why is that a disaster?',
          fig: [{ t: 'boxes', list: [{ x: 660, y: 170, w: 150, h: 54, s: 'message 1', col: 'lime', px: 19 }, { x: 840, y: 170, w: 150, h: 54, s: 'message 2', col: 'lime', px: 19 }, { x: 750, y: 280, w: 176, h: 54, s: 'the same key', col: 'gold', px: 19 }, { x: 660, y: 390, w: 150, h: 54, s: 'secret 1', col: 'blue', px: 19 }, { x: 840, y: 390, w: 150, h: 54, s: 'secret 2', col: 'blue', px: 19 }], links: [{ a: 0, b: 3 }, { a: 1, b: 4 }, { a: 2, b: 3, col: 'gold' }, { a: 2, b: 4, col: 'gold' }] }],
          o: ['The key wears out', 'The spy compares the two, and the key drops out', 'The second message arrives twice', 'It isn\'t: random is random'], c: 1, a: 'Compare the two, and the key drops out',
          w: ['Take one secret from the other: the same moves cancel', 'What is left is one English text minus another, and that has patterns', 'This mistake has really been made, and messages were read because of it', 'Random helps only **once**'],
          an: "Because the spy can take one from the other. The same moves cancel, the key drops out, and what's left is full of patterns. That mistake has really been made, and the messages were read." },
      ] },

      { t: 'A secret agreed in public', sub: 'Paint, then powers', s: [
        fx('Two pots of paint', N(
          'So how do two people get a key, if they can only shout?',
          'Think of paint.',
          'In public, you agree on yellow.',
          'Each of you has a secret colour, and mixes it in.',
          'Now you swap the pots, in front of everyone.',
          'And each adds their own secret colour again.',
          'Both pots now hold yellow, blue and red.',
          'The same colour!',
          'The spy has seen yellow, green and orange, and paint can\'t be unmixed.'),
          [T(150, 128, 'you', 1, 'blue', 25, 'c'), T(810, 128, 'Bela', 1, 'rose', 25, 'c'), T(480, 128, 'everybody sees', 2, 'gold', 23, 'c'), T(480, 500, 'the same secret colour', 7, 'lime', 26, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, SIDE = [[150, MINE, 1], [810, HERS, -1]]; fade(g, on(1), () => { [310, 650].forEach(x => K.line(g, x, 150, x, 470, 'rgba(228,238,178,.25)', 2, [8, 8])); });
            if (at(2) > 0) fade(g, on(2), () => pot(q, g, 480, 190, 1.1, YEL));
            SIDE.forEach(([x, c, d], i) => { const other = SIDE[1 - i], k3 = on(3), m = ease(at(3.5) / .8), sw = ease(at(4.2) / 2), k5 = ease(at(5.5) / .8), x1 = mix(x, other[0], sw), y1 = 320 + (i ? 70 : -40) * Math.sin(PI * sw), all = blend(YEL, MINE, HERS), my = blend(YEL, c);
              if (at(3) > 0) fade(g, k3, () => { pot(q, g, x - 95 * d, 205, .8, c, .9); say('secret', x - 95 * d, 250, C.dim, 17); }); if (at(2.3) > 0 && at(3) < 0) pot(q, g, mix(480, x, on(2.3)), mix(190, 320, on(2.3)), 1.25, YEL); if (at(3) > 0) { const oc = at(5) > 0 ? fades(my, all, k5) : fades(YEL, my, m); pot(q, g, x1, y1, 1.25, oc); if (at(3.2) > 0 && m < 1) K.dot(g, mix(x - 95 * d, x, m), mix(190, 290, m * m), 9, rgb(c)); if (at(5.2) > 0 && k5 < 1) K.dot(g, mix(other[0] + 95 * d, other[0], k5), mix(190, 290, k5 * k5), 9, rgb(other[1])); } });
            if (at(4.6) > 0) fade(g, on(5, .6), () => { pot(q, g, 430, 320, .8, blend(YEL, MINE), .9); pot(q, g, 530, 320, .8, blend(YEL, HERS), .9); say('seen on the way', 480, 372, C.dim, 18); }); if (at(7) > 0) fade(g, on(7), () => { [150, 810].forEach(x => ring(g, x, 320, 62, C.lime, 5)); K.line(g, 220, 430, 740, 430, C.lime, 3, [4, 8]); [150, 810].forEach(x => K.arrow(g, x, 430, x, 392, C.lime, 3, 1, 11)); K.line(g, 150, 430, 810, 430, C.lime, 3); });
          }),
        fx('A sum that mixes like paint', N(
          'We need a sum that is easy forwards and hopeless backwards.',
          'Multiply by five, again and again, but on a clock with twenty three hours.',
          'Five.',
          'Twenty five: once round, and you stand on two.',
          'Then ten.',
          'Fifty: that is four.',
          'Twenty, and then eight.',
          'It jumps about like dice.',
          "So if I tell you that I landed on eight, how many fives did I take?",
          "There's no warmer and no colder; you have to try them all."),
          [T(560, 150, 'how many fives', 2, 'dim', 20, 'l'), T(790, 150, 'you land on', 2, 'dim', 20, 'l'), T(560, 490, 'no warmer, no colder', 9, 'rose', 26)],
          (g, q) => {
            const { at, on, C, say, K } = q, cx = 285, cy = 318, R = 172, P = (v, r) => { const a = -PI / 2 + v / 23 * TAU; return [cx + (r || R) * Math.cos(a), cy + (r || R) * Math.sin(a)]; }, when = [1, 2, 3, 4, 5, 6, 6.5]; fade(g, on(1), () => { ring(g, cx, cy, R, C.axis, 2); for (let v = 0; v < 23; v++) { const p = P(v, R + 29); say(String(v), p[0], p[1], C.dim, 18); K.dot(g, ...P(v), 4, C.dim); } });
            const spin = at(7) > 0 ? Math.min(22, 6 + at(7) / .22) : 0; for (let i = 1; i <= 22; i++) { const k = i <= 6 ? ease(at(when[i]) / .7) : cl(spin - i + 1); if (k > 0) { const a = P(PWR[i - 1]), b = P(PWR[i]), faint = at(7) > 0 || i <= 6 && at(when[i]) > 1.2; fade(g, faint ? .6 : 1, () => K.line(g, a[0], a[1], mix(a[0], b[0], k), mix(a[1], b[1], k), i <= 6 && at(7) < 0 ? C.gold : C.blue, 2.6)); } } let cur = at(7) > 0 && spin < 22 ? Math.floor(spin) : at(8) > 0 || at(7) > 0 ? 6 : Math.max(0, ...when.map((w, i) => i && at(w) > .4 ? i : 0)); if (at(1) > 0) { const p = P(PWR[cur]); K.dot(g, p[0], p[1], 13, at(8) > 0 ? C.lime : C.gold); ring(g, p[0], p[1], 18, C.ink, 2); }
            for (let i = 1; i <= 6; i++) fade(g, on(when[i] + .25, .4), () => { const y = 192 + 43 * i - 20; say(String(i), 620, y, at(8) > 0 && i === 6 ? C.rose : C.gold, 27); K.arrow(g, 660, y, 790, y, C.dim, 2.4, 1, 10); say(String(PWR[i]), 838, y, i === 6 && at(8) > 0 ? C.lime : C.ink, 29); });
          }),
        fx('Now shout', N(
          'Back to the room.',
          'In public: five, and the clock with twenty three.',
          'You secretly choose six, take six fives, and land on eight.',
          'Bela secretly chooses thirteen, and lands on twenty one.',
          'You shout eight, and she shouts twenty one.',
          'You multiply six of her twenty ones.',
          'She multiplies thirteen of your eights.',
          'And both of you stand on eighteen.',
          "It has to come out the same, because both of you took six times thirteen fives, only in a different order.",
          'Eighteen was never spoken.'),
          [T(165, 126, 'you', 0, 'gold', 25, 'c'), T(795, 126, 'Bela', 0, 'violet', 25, 'c'), T(480, 126, 'the room hears', 1, 'dim', 21, 'c'), T(480, 172, '$5$, clock of $23$', 1, 'ink', 26, 'c'), T(165, 255, '$5^{6} \\to 8$', 2, 'gold', 30, 'c'), T(795, 255, '$5^{13} \\to 21$', 3, 'violet', 30, 'c'), T(165, 385, '$21^{6} \\to 18$', 5, 'lime', 32, 'c'), T(795, 385, '$8^{13} \\to 18$', 6, 'lime', 32, 'c'), T(480, 480, '$(5^{13})^{6} = (5^{6})^{13} = 5^{78}$', 8, 'gold', 28, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q; fade(g, on(0), () => [310, 650].forEach(x => K.line(g, x, 112, x, 430, 'rgba(228,238,178,.28)', 2, [8, 8]))); [[165, '6', 2, C.gold], [795, '13', 3, C.violet]].forEach(([x, s, k, c]) => fade(g, on(k), () => { card(g, x - 76, 166, 152, 50, 10, '#12352b', c, 2.5); say('secret ' + s, x, 192, c, 23); }));
            if (at(4) > 0) [[165, 795, '8', C.gold, 285, 0], [795, 165, '21', C.violet, 345, .9]].forEach(([a, b, s, c, y, d]) => { const k = ease((at(4) - d) / 1.5); if (k <= 0) return; fade(g, 1, () => { K.line(g, mix(a, 480, .55), y, mix(a, b, .2 + .6 * k), y, c, 2, [5, 7]); const x = mix(a, b, .2 + .6 * k); card(g, 480 - 34, y - 24, 68, 48, 10, k > .5 ? '#12352b' : null, k > .5 ? c : 'rgba(0,0,0,0)', 2.5); if (k > .5) say(s, 480, y + 1, c, 29); K.dot(g, x, y, 9, c); }); });
            if (at(7) > 0) fade(g, on(7), () => [165, 795].forEach(x => card(g, x - 100, 355, 200, 62, 14, null, C.lime, 4))); if (at(9) > 0) fade(g, on(9), () => say('18?', 480, 410, C.rose, 30));
          }),
        { k: 'calc', h: 'Your turn to shout', q: 'In public: $3$, on a clock of $17$. Your secret number is $6$. Bela shouts $11$. What do you shout, and what is the shared secret? How would a spy find Bela\'s number?',
          qn: "In public: three, on a clock of seventeen. Your secret number is six. Bela shouts eleven. What do you shout, and what's the shared secret? And how would a spy find Bela's number?",
          fig: [{ t: 'circle', x: 750, y: 290, r: 140, col: 'dim' }, ...Array.from({ length: 17 }, (_, v) => T(750 + 165 * Math.sin(v / 17 * TAU), 290 - 165 * Math.cos(v / 17 * TAU), String(v), null, 'dim', 19, 'c')), ...[[15, 'gold', 1], [8, 'lime', 3], [11, 'violet', null]].map(([v, col, step]) => S({ t: 'circle', x: 750 + 140 * Math.sin(v / 17 * TAU), y: 290 - 140 * Math.cos(v / 17 * TAU), r: 11, col, fill: col }, step)), T(750, 258, 'Bela: $11$', null, 'violet', 23, 'c'), tx(750, 296, 'you: $15$', 'gold', 1, 23), tx(750, 334, 'secret: $8$', 'lime', 3, 25)],
          steps: [
            { s: '$3\\cdot3\\cdot3 = 27 \\to 10$', why: '$27-17 = 10$', n: 'Three threes are twenty seven. Once round the clock, and you stand on ten.' },
            { s: '$10\\cdot10 = 100 \\to 15$. Shout $15$', why: 'six threes are three threes, twice. $100-85 = 15$', n: 'Six threes is that twice over. Ten times ten is a hundred. Take away eighty five, and you shout fifteen.' },
            { s: '$11\\cdot11 = 121 \\to 2$', why: '$121-119 = 2$', n: 'Now her eleven. Eleven times eleven is a hundred and twenty one, and that leaves two.' },
            { s: '$2\\cdot2\\cdot2 = 8$: the secret', why: 'six elevens are three pairs', n: 'Six elevens are three of those pairs. Two times two times two: eight. That is your secret.' },
            { s: 'Spy: $3, 9, 10, 13, 5, 15, 11$: the $7$th', why: 'with a clock of hundreds of digits, this never ends', n: 'The spy tries three, nine, ten, and so on, and meets eleven at the seventh step. So real clocks have hundreds of digits, and then he never gets there.' } ] },
        fx('But is it Bela?', N(
          "There's one catch.",
          'You share a secret with somebody.',
          'But is it Bela?',
          'Somebody in the middle can shout to you as Bela, and to Bela as you.',
          'Then you share one key with him, and she shares another.',
          'He opens every letter, reads it, and locks it up again.',
          'And you both feel perfectly safe.',
          "That's why a website also shows a certificate, a kind of passport."),
          [{ t: 'person', x: 120, y: 290, s: 1.35, col: 'gold', s1: 'you', at: 0 }, { t: 'person', x: 840, y: 290, s: 1.35, col: 'violet', hair: '#5b2a1c', s1: 'Bela', at: 0 }, { t: 'person', x: 480, y: 290, s: 1.35, col: 'rose', hair: '#101010', s1: 'the man in the middle', at: 3 }, T(300, 205, 'key $1$', 4, 'gold', 25, 'c'), T(660, 205, 'key $2$', 4.5, 'violet', 25, 'c'), T(480, 488, 'certificate: **this is really Bela**', 7, 'lime', 26, 'c')],
          (g, q) => {
            const { at, on, C, K, say } = q; if (at(1) > 0 && at(3) < .5) fade(g, on(1) * (1 - on(3, .5)), () => { K.line(g, 190, 300, 770, 300, C.dim, 3, [8, 9]); if (at(2) > 0) say('?', 480, 290, C.rose, 90); }); if (at(4) > 0) fade(g, on(4), () => { K.line(g, 190, 255, 410, 255, C.gold, 3, [8, 9]); K.line(g, 550, 255, 770, 255, C.violet, 3, [8, 9]); });
            if (at(5) > 0) { const k = (at(5) / 3.6) % 1, x = k < .4 ? mix(200, 415, ease(k / .4)) : k < .6 ? 480 : mix(545, 765, ease((k - .6) / .4)); if (k < .4 || k >= .6) { mail(q, g, x, 318, k < .4 ? C.gold : C.violet); } else { card(g, 420, 378, 120, 62, 6, '#f1eedd', C.rose, 3); [393, 407, 421].forEach((y, i) => K.line(g, 434, y, 526 - 22 * i, y, '#45564d', 3)); } }
          }),
        { k: 'q', q: 'Guessing a number from $1$ to $100$ takes seven questions: too high, too low. Why can\'t the spy do the same with the clock?', qn: "Guessing a number up to a hundred takes seven questions: too high, too low. Why can't the spy do the same with the clock?",
          fig: [{ t: 'graph', x: 610, y: 150, w: 300, h: 250, xr: [0, 23], yr: [0, 24], fns: [], pts: [] }, ...Array.from({ length: 22 }, (_, i) => ({ t: 'circle', x: 610 + (i + 1) / 23 * 300, y: 400 - PWR[i + 1] / 24 * 250, r: 5.5, col: i === 5 ? 'lime' : 'gold', fill: i === 5 ? 'lime' : 'gold' })), T(760, 428, 'how many fives', null, 'dim', 19, 'c'), T(632, 130, 'you land on', null, 'dim', 19)],
          o: ['The numbers are too big to write', 'The results jump about, so nothing is "too high"', 'There is no right answer', 'He would need to know Bela'], c: 1, a: 'The results jump about',
          w: ['Halving works only when things are in order', 'Land on $20$ when you look for $8$, and you still do not know whether to take more fives or fewer', 'There **is** an answer, and trying would find it. It just takes too long', 'The numbers can be written down in a moment. It is the trying that never ends'],
          an: "Because the results jump about. If you land on twenty and want eight, should you take more fives, or fewer? You can't tell. Halving needs order, and here there is none." },
      ] },

      { t: 'A lock anyone can shut', sub: 'Two primes', s: [
        fx('Padlocks for the whole world', N(
          "Here's another idea, from nineteen seventy seven.",
          'Hand out open padlocks to the whole world, and keep the only key.',
          'Anyone can put a message in a box, and snap your lock shut.',
          'From then on not even the sender can open it.',
          'The box can travel past a thousand spies.',
          'Only your key opens it.',
          'The open lock is your public key, and the other one is your private key.'),
          [T(140, 480, 'anyone', 2, 'dim', 23, 'c'), T(820, 480, 'you', 1, 'gold', 25, 'c'), T(150, 218, 'public: shuts', 6, 'gold', 25, 'c'), T(818, 218, 'private: opens', 6.5, 'lime', 25, 'c'), { t: 'person', x: 140, y: 345, s: 1.6, col: 'blue', at: 2 }, { t: 'person', x: 820, y: 345, s: 1.6, col: 'gold', at: 0 }],
          (g, q) => {
            const { at, on, C, K } = q; if (at(1) > 0 && at(2) < 0) for (let i = 0; i < 6; i++) { const k = ease((at(1) - .25 * i) / 1.6); fade(g, k * (1 - on(1.95, .3)), () => lock(q, g, mix(820, 100 + 112 * i, k), mix(330, 225 + 120 * (i % 2), k), 1.35, 1)); } if (at(1) > 0 && at(5) < 0) fade(g, on(1), () => key(q, g, 905, 250, .9, C.lime));
            if (at(2) > 0) { const x = mix(330, 590, ease(at(4) / 2.4)), y = 345, lid = at(5) > 0 ? ease(at(5.4) / .7) : 1 - ease(at(2.45) / .6), L = at(5) > 0 ? ease(at(5.1) / .5) : 1 - ease(at(2.75) / .4), e = mix(.0, 1, ease(at(2.15) / .6)); fade(g, on(2, .4), () => { chest(q, g, x, y, 1.6, lid); if (at(2.45) < 0 || at(5.5) > 0) mail(q, g, x, at(5) > 0 ? mix(y, y - 118, on(5.6)) : mix(y - 130, y - 28, e), C.blue, 1.15); if (at(2.5) > 0) fade(g, ease(at(2.5) / .2), () => lock(q, g, x, y + 8, 1.15, L)); if (at(5) > 0) key(q, g, mix(905, x + 84, on(5, .5)), mix(250, y + 32, on(5, .5)), .95, C.lime); });
              if (at(4) > 0 && at(5) < 0) for (let i = 0; i < 5; i++) fade(g, on(4) * .9, () => { const sx = 335 + 72 * i; g.fillStyle = '#31463e'; g.beginPath(); g.arc(sx, 476, 11, 0, TAU); g.fill(); card(g, sx - 18, 488, 36, 30, 12, '#31463e'); K.dot(g, sx - 4, 474, 2.4, C.rose); K.dot(g, sx + 4, 474, 2.4, C.rose); }); }
          }),
        fx('Easy forwards, hard backwards', N(
          'The lock is made of two prime numbers.',
          'Fifty three times sixty one.',
          "With a pencil that's a minute: three thousand two hundred and thirty three.",
          'Now backwards.',
          'Which two numbers make it?',
          'Two? No. Three? No. Five, seven, eleven, no.',
          'You go all the way up to fifty three.',
          'And a real lock has more than six hundred digits.',
          'Nobody knows a way to take it apart that would finish in time.'),
          [T(480, 150, '$53\\times61 = 3233$', 1, 'lime', 38, 'c'), T(480, 225, '$3233 = \\;?\\times\\;?$', 4, 'rose', 34, 'c'), T(480, 498, 'a real lock: more than $600$ digits', 7, 'gold', 26, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q; PRIMES.forEach((p, i) => { const x = 130 + 100 * (i % 8), y = 318 + 92 * Math.floor(i / 8), k5 = (at(5) - at(5.95)) || 1, t = i < 5 ? at(5) - [0, 2, 4, 5.2, 5.8][i] * k5 / 7 : at(6) - .17 * (i - 5), win = i === 15; if (at(4) < 0) return; fade(g, ease((at(4) - .05 * i) / .3), () => { const d = t > 0; card(g, x - 38, y - 30, 76, 60, 12, d ? (win ? 'rgba(200,226,120,.2)' : 'rgba(232,130,120,.1)') : '#12352b', d ? (win ? C.lime : C.rose) : C.dim, win && d ? 4 : 2); say(String(p), x, y + 1, d ? (win ? C.lime : C.dim) : C.ink, 29); if (d && !win) { const e = ease(t / .25); K.line(g, x - 24, y + 16, mix(x - 24, x + 24, e), mix(y + 16, y - 16, e), C.rose, 3.5); } }); });
          }),
        { k: 'q', q: 'Break this little lock: $\\;n = 221$. What is the smaller of its two primes?', qn: 'Break this little lock: two hundred and twenty one. What is the smaller of its two primes?',
          fig: [{ t: 'rect', x: 640, y: 180, w: 220, h: 120, col: 'gold' }, T(750, 240, '$221$', null, 'gold', 46, 'c'), T(750, 345, '$?\\times\\;?$', null, 'rose', 38, 'c')],
          o: ['$7$', '$11$', '$13$', 'It is prime itself'], c: 2, a: '$221 = 13\\times17$',
          w: ['$7\\times31 = 217$ and $11\\times20 = 220$: both leave something over', 'You need not try beyond $14$: $15\\times15 = 225$ is already too large, so the smaller prime lies below', 'Six tries: $2, 3, 5, 7, 11, 13$. Giving up after $11$ makes it look prime'],
          an: "Thirteen, times seventeen. Six tries: two, three, five, seven, eleven, thirteen. And past fifteen you needn't look, because fifteen fifteens are already more. It looks prime only if you give up at eleven." },
        fx('Shuffle, and shuffle back', N(
          "Here's the lock at work.",
          'Five times eleven is fifty five.',
          'Take every number below that, one colour each.',
          'Cube it, and keep what is left over after taking out fifty fives.',
          'Seven cubed is three hundred and forty three, and that leaves thirteen.',
          'They all get a new place, and no two land on the same one.',
          'To get back, take the twenty seventh power.',
          'Thirteen goes home to seven, and so does everybody else.',
          'But only someone who knows the five and the eleven can work out that twenty seven.'),
          [T(40, 126, 'message', 2, 'dim', 19), T(190, 512, 'opened', 7, 'dim', 19), T(920, 126, '$n = 5\\times11 = 55$', 1, 'gold', 24, 'r'), T(920, 512, 'private: $27$', 8, 'lime', 23, 'r'), T(480, 512, 'public: $55$ and $3$', 3, 'gold', 23, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, w = 16.2, X = v => 42 + w * v + w / 2, rows = [164, 300, 468], sq = (v, m, y, hot) => { g.fillStyle = spectrum(m); g.fillRect(X(v) - w / 2 + .5, y - 17, w - 1, 34); if (hot) { g.strokeStyle = C.ink; g.lineWidth = 4; g.strokeRect(X(v) - w / 2 - 1, y - 20, w + 2, 40); } };
            for (let m = 0; m < 55; m++) { const a = ease((at(2) - .015 * m) / .3), b = ease((at(3.3) - .03 * m) / .6), c = ease((at(6.3) - .03 * m) / .6), v = CUBE[m], hot = m === 7; if (a > 0) fade(g, a, () => sq(m, m, rows[0], hot && at(4) > 0)); if (b > 0) { fade(g, .55, () => K.line(g, X(m), rows[0] + 19, mix(X(m), X(v), b), mix(rows[0] + 19, rows[1] - 19, b), hot && at(4) > 0 ? C.ink : spectrum(m), hot && at(4) > 0 ? 6 : 1.7)); if (b > .9) sq(v, m, rows[1], hot && at(4) > 0); } if (c > 0) { fade(g, .55, () => K.line(g, X(v), rows[1] + 19, mix(X(v), X(m), c), mix(rows[1] + 19, rows[2] - 19, c), hot && at(7) > 0 ? C.ink : spectrum(m), hot && at(7) > 0 ? 6 : 1.7)); if (c > .9) sq(m, m, rows[2], hot && at(7) > 0); } }
            if (at(4) > 0) { fade(g, 1, () => { card(g, 34, 324, 62, 30, 7, DARK, null); say('sent', 65, 339, C.dim, 19); }); const lab = (v, y, s, k) => fade(g, on(k), () => { card(g, X(v) - 20, y - 15, 40, 30, 7, DARK, C.ink, 2); say(s, X(v), y + 1, C.ink, 22); }); lab(7, rows[0] + 36, '7', 4); lab(13, rows[1] - 36, '13', 4.5); if (at(7) > 0) lab(7, rows[2] - 36, '7', 7); }
          }),
        { k: 'calc', h: 'Make your own lock', q: 'Build a lock from the primes $3$ and $11$, with the public number $3$. Find the private number. Then lock the message $4$, and open it again.', qn: 'Build a lock from the primes three and eleven, with the public number three. Find the private number. Then lock the message four, and open it again.',
          fig: [{ t: 'boxes', list: [{ x: 750, y: 150, w: 250, h: 56, s: 'primes 3 and 11', col: 'rose', px: 20 }] }, S({ t: 'boxes', list: [{ x: 750, y: 236, w: 250, h: 56, s: 'public: 33 and 3', col: 'gold', px: 20 }] }, 0), S({ t: 'boxes', list: [{ x: 750, y: 322, w: 250, h: 56, s: 'private: 7', col: 'lime', px: 20 }] }, 1), tx(660, 408, '$4$', 'ink', 2, 34), S({ t: 'arrow', x1: 680, y1: 408, x2: 728, y2: 408, col: 'gold' }, 2), tx(754, 408, '$31$', 'blue', 2, 34), S({ t: 'arrow', x1: 780, y1: 408, x2: 828, y2: 408, col: 'lime' }, 3), tx(850, 408, '$4$', 'ink', 3, 34)],
          steps: [
            { s: '$n = 3\\cdot11 = 33$', why: 'everybody may see $33$ and the public $3$', n: 'Three elevens: thirty three. That, and the public three, you can print on a poster.' },
            { s: '$2\\cdot10 = 20$, and $3\\cdot7 = 21 = 20+1$: private $7$', why: 'one less than each prime, multiplied; then find what gives remainder $1$', n: 'Now in secret: one less than each prime, two times ten, is twenty. Three times what leaves one over twenty? Seven. That is your private number.' },
            { s: 'Lock $4$: $\\;4^3 = 64 \\to 31$', why: '$64-33 = 31$', n: 'Lock the four. Cubed it is sixty four, and that leaves thirty one. Send it.' },
            { s: 'Open: $31\\cdot31 = 961 \\to 4$', why: '$961-957 = 4$, and $957 = 29\\cdot33$', n: 'To open it you need seven thirty ones. Two of them are nine hundred and sixty one, which leaves four.' },
            { s: '$31^7 \\to 4\\cdot4\\cdot4\\cdot31 \\to 31\\cdot31 \\to 4$', why: 'three pairs, and one left', n: 'Three such pairs, and one more: four fours are, once again, thirty one, times thirty one, four. The message is back.' } ] },
        { k: 'q', q: 'You want to prove that a message really comes from **you**. What do you do?', qn: 'You want to prove that a message really comes from you. What do you do?',
          fig: [{ t: 'boxes', list: [{ x: 750, y: 180, w: 300, h: 60, s: 'public: for everybody', col: 'gold', px: 19 }, { x: 750, y: 300, w: 300, h: 60, s: 'private: only for you', col: 'lime', px: 19 }] }],
          o: ['Shut it with your public key', 'Shut it with your private key', 'Send both keys along', 'Write your name under it'], c: 1, a: 'Shut it with your **private** key',
          w: ['Only you could have done that, and everybody can check it with the public one', 'It hides nothing. It **signs**', 'With the public key anybody could have done it', 'Never give away the private key: then everybody is you'],
          an: "Shut it with the private one. Everyone can open it with the public key, so it's no secret, but only you could have shut it. That's a signature. It's how your phone knows that an update really comes from its maker." },
        { k: 'tip', more: true, h: 'Nobody has proved it',
          p: 'That taking $n$ apart is hard is **not proved**. We only know that nobody has found a fast way. A large quantum computer could do it, so new methods are already being brought in.',
          n: "And here's the uncomfortable part. Nobody has proved that it's hard. We only know that nobody has found a fast way. A large quantum computer could do it, so new locks are already being fitted." },
      ] },

      { t: 'Put it together', sub: 'Four notes from a spy', s: [
        { k: 'xq', ctx: 'You are the spy now. Four notes lie on your desk.',
          ctxn: "You're the spy now. Four notes lie on your desk.",
          fig: [{ t: 'boxes', list: [{ x: 680, y: 408, w: 150, h: 50, s: 'KHOS', col: 'blue', px: 20 }, { x: 850, y: 408, w: 150, h: 50, s: '… JPV …', col: 'blue', px: 20 }, { x: 680, y: 472, w: 150, h: 50, s: '“Ten!”', col: 'gold', px: 20 }, { x: 850, y: 472, w: 150, h: 50, s: '35', col: 'rose', px: 20 }] }],
          parts: [
            { q: 'Caesar, key unknown: **KHOS**. What does it say, and what was the key?', qn: "Caesar's code, key unknown: K, H, O, S. What does it say, and what was the key?", m: 2, a: ['M1 Try the keys one after another', 'A1 Key $3$: HELP'], an: 'Slide back one: nothing. Two: nothing. Three: help. The key was three.' },
            { q: 'In a long text with a mixed alphabet, V is most common, and **JPV** comes again and again. Which three letters do you have?', qn: 'In a long text with a mixed alphabet, V is the most common letter, and J P V comes again and again. Which three letters do you have?', m: 2, a: ['B1 V is E', 'B1 JPV is THE: J is T, P is H'], an: 'V is probably E, and the word is probably the. So J is T, and P is H.' },
            { q: 'Fives on a clock of $23$: somebody shouts $10$. What is the secret number?', qn: 'Fives, on a clock of twenty three. Somebody shouts ten. What is the secret number?', m: 2, a: ['M1 $5,\\; 25 \\to 2,\\; 2\\cdot5 = 10$', 'A1 Three fives: $3$'], an: 'Five, then two, then ten. Three fives, so the secret number is three. A small clock hides nothing.' },
            { q: 'A lock: $n = 35$. Why is it worthless?', qn: 'A lock: thirty five. Why is it worthless?', m: 1, a: ['B1 Everybody sees $5\\times7$, and with the primes the private key'], an: 'Everybody sees five times seven. And whoever has the primes has your private key.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['Few keys: try them all', 'Many keys, but patterns: count the letters', 'Perfect: random moves, used once', 'Easy to mix, hard to unmix: agree in public', 'Two primes: everybody shuts, only you open'],
          at: [0, 1, 2, 3, 4],
          n: 'If there are few keys, try them all. If there are many, but patterns show, count the letters. Random moves, used once, are perfect, if you can carry them. If mixing is easy and unmixing hard, you can agree on a secret in public. And two primes make a lock that everybody can shut. Next time a page opens with a little padlock, you know who was shouting.' },
      ] },
    ] });
})();
