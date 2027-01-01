// Algorithms and Secret Codes, topic 3: Everything is switches. One lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: a switch that is on gold, off dark; checks and codes blue; mistakes rose; what is found or right lime.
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
  // one switch as a tile, centre (x, y): gold is on; f from 0 to 1 turns it over to the other side
  const bit = (q, g, x, y, s, v, o) => { o = o || {}; const f = o.f || 0, w = Math.abs(Math.cos(PI * f)), b = f > .5 ? 1 - v : v, W = Math.max(.06, w) * s * .88; card(g, x - W / 2, y - s * .44, W, s * .88, Math.min(s * .14, W / 2), b ? o.on || q.C.gold : OFF, o.edge || (b ? q.C.gold2 : 'rgba(228,238,178,.38)'), o.lw || 2); if (o.num !== 0 && w > .5) q.say(String(b), x, y + s * .03, b ? DARK : q.C.dim, s * .5); };
  const bits = s => [...s].map(Number);

  /* ---------- the card trick: five by five, and the cards that make every row and column even ---------- */
  const G5 = ['10110', '01101', '11010', '00111', '10001'].map(bits), ROW5 = G5.map(r => r.reduce((a, b) => a ^ b)), COL5 = [0, 1, 2, 3, 4].map(c => G5.reduce((a, r) => a ^ r[c], 0));
  // the whole board: top left corner of the grid, size of a card, how far each part is in, which cards are turned [r, c, f]
  const board = (q, g, x, y, s, o) => { const turned = (r, c) => (o.flip || []).reduce((a, z) => z[0] === r && z[1] === c ? z[2] : a, 0); for (let r = 0; r < 6; r++) for (let c = 0; c < 6; c++) { if (r === 5 && c === 5) continue; const mine = r === 5 || c === 5, k = mine ? o.mine(r === 5 ? 5 + c : r) : o.in(r * 5 + c), v = r === 5 ? COL5[c] : c === 5 ? ROW5[r] : G5[r][c]; fade(g, k, () => bit(q, g, x + (c + .5) * s + (mine && c === 5 ? 12 : 0), y + (r + .5) * s + (mine && r === 5 ? 12 : 0) + (1 - ease(k)) * 16, s, v, { num: 0, f: turned(r, c), on: mine ? q.C.blue : null, edge: mine ? q.C.blue : null })); } };

  /* ---------- a picture of 10 by 8 greys: a sail on the sea under a moon ---------- */
  const PIC = [[52, 58, 64, 70, 76, 82, 88, 96, 104, 110], [58, 66, 72, 205, 86, 94, 102, 233, 240, 118], [64, 72, 214, 224, 96, 104, 112, 228, 236, 124], [70, 205, 220, 232, 106, 112, 120, 125, 119, 110], [196, 212, 226, 240, 116, 122, 125, 121, 115, 108], [90, 90, 88, 176, 92, 94, 96, 98, 100, 100], [60, 45, 42, 40, 41, 44, 62, 70, 74, 76], [66, 71, 50, 46, 48, 52, 68, 79, 72, 65]];

  /* ---------- the tree for SLEEPLESSNESS ---------- */
  const WORD = 'SLEEPLESSNESS', CODE = { S: '0', E: '10', L: '110', P: '1110', N: '1111' }, LEAF = { S: [150, 214, 5], E: [285, 300, 4], L: [415, 386, 2], P: [545, 470, 1], N: [705, 470, 1] }, NODE = [[290, 128, 13], [425, 214, 8], [555, 300, 4], [625, 386, 2]];
  const shaky = t => .62 * Math.sin(2.3 * t) + .5 * Math.sin(5.1 * t + 1) + .3 * Math.sin(9.7 * t + 2);
  /* one moment of music: how loud each of 30 notes is, and what the loud ones drown */
  const LOUD = [30, 62, 190, 95, 40, 52, 24, 70, 150, 248, 170, 84, 30, 46, 60, 28, 74, 205, 110, 44, 20, 34, 52, 26, 120, 66, 22, 14, 18, 9], MASK = LOUD.map((_, i) => Math.max(24, ...LOUD.map((v, j) => v * .78 - 27 * Math.abs(i - j)))), KEPT = LOUD.filter((v, i) => v > MASK[i]).length;
  /* seven cards, four of them free: the cards 1, 2 and 4 keep their group even */
  const SEVEN = bits('0110011'), GROUP = [1, 2, 4].map(w => [1, 2, 3, 4, 5, 6, 7].filter(n => n & w));
  const QR = [534462591, 273681729, 391610461, 390891869, 390885213, 274606401, 534074751, 1850368, 122692327, 321951225, 124151544, 344006634, 16690863, 210982875, 383601952, 361601819, 350386574, 396766387, 334664012, 321475689, 376417782, 2083097, 532719440, 273152795, 391789052, 391406500, 391781362, 273407058, 533452756];   // a real code for https://gisfresh.me, strongest setting
  const tx = (x, y, s, col, step, px, al) => S(T(x, y, s, null, col, px || 22, al || 'c'), step), bx = (x, y, w, s, col, step) => S({ t: 'boxes', list: [{ x, y, w, h: 46, s, col, px: 19 }] }, step), ln = (x1, y1, x2, y2, col, step) => S({ t: 'line', x1, y1, x2, y2, col: col || 'dim', w: 2.6 }, step);
  const cells = (x, y, cell, rows, step) => S({ t: 'cells', x, y, cell, rows: rows.map(r => [...r]), cols: rows.map(r => [...r].map(c => c === '1' ? 'gold' : null)) }, step);
  // four by four with a check for each row and column, one of the checks turned over (row 3): only that row is odd
  const G4 = ['1010', '0110', '1101', '0011'], R4 = G4.map(r => String([...r].filter(c => c === '1').length % 2)), C4 = [0, 1, 2, 3].map(c => String(G4.filter(r => r[c] === '1').length % 2)).join('');

  BVL.add('al-t3', {
    title: 'Everything is switches', challenge: true,
    intro: 'A card trick you can do tonight, and it runs inside every phone. On the way to it: how eight switches become a number, a letter or a grey, how a message gets shorter without losing a letter, and how it mends itself when something goes wrong.',
    chapters: [
      { t: 'A trick with cards', sub: 'One is turned over, and you find it', s: [
        fx('Turn one over, I won\'t look', N(
          "Here's a trick you can do tonight.",
          'Somebody lays out twenty five cards, gold side up or dark side up, just as they like.',
          'You add ten of your own, and say it makes things harder.',
          'Now you turn round, and they turn over one card.',
          'You look back, think for three seconds, and point.',
          'That one.',
          "You didn't peek.",
          'The same trick keeps your music playing when the disc is scratched.'),
          [T(560, 150, '$25$ cards: theirs', 1, 'gold', 25), T(560, 196, '$10$ cards: yours', 2, 'blue', 25), T(560, 242, 'one is turned over', 3, 'rose', 25), { t: 'person', x: 800, y: 405, s: 1.35, col: 'blue', at: 0 }, { t: 'say', x: 570, y: 318, w: 156, s: 'That one.', px: 23, tip: 'r', at: 5 }],
          (g, q) => {
            const { at, on, C } = q, f = ease(at(3.5) / .8); board(q, g, 78, 104, 63, { in: i => cl((at(1) - .07 * i) / .35), mine: i => cl((at(2) - .12 * i) / .35), flip: [[2, 3, f]] });
            if (at(3) > 0 && at(4) < 0) fade(g, on(3, .4) * (1 - on(3.9, .4)), () => { g.fillStyle = '#26352f'; card(g, 765, 376, 70, 20, 8, '#26352f', C.dim, 2); });
            if (at(4) > 0 && at(5) < 0) { const k = at(4) * 2.2, r = Math.floor(k) % 6, c = Math.floor(k * 1.7) % 5; fade(g, .8, () => { g.strokeStyle = C.ink; g.lineWidth = 3; g.strokeRect(78 + 63 * c, 104 + 63 * Math.min(4, r), 63, 63); }); }
            if (at(5) > 0) { const k = on(5, .5); ring(g, 78 + 3.5 * 63, 104 + 2.5 * 63, mix(90, 46, k), C.lime, 5); }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Read eight switches as a number, a letter or a grey', 'Give a message its shortest code', 'Say what can never be squashed', 'Do the card trick, and say why it works'],
          n: "To see why it works, we need to know what the cards are. Inside your phone there is nothing else." },
      ] },

      { t: 'On or off', sub: 'Bits and bytes', s: [
        fx('Why not ten levels?', N(
          'A photo, a song, this sentence: in your phone they are all rows of switches, on or off.',
          'Why only two?',
          'Suppose you used ten levels of electricity, one for each digit.',
          'You send a six.',
          'But electricity always shakes a little, so now it says seven.',
          'And now five.',
          'With only on and off, the same shaking does no harm.',
          "You'd have to push it half way down to fool it.",
          'So we use two levels, and a great many of them.',
          'One switch is a bit, and eight are a byte.'),
          [T(232, 122, 'ten levels', 2, 'dim', 21, 'c'), T(700, 122, 'two levels', 6, 'dim', 21, 'c'), T(480, 516, '$8$ bits $= 1$ byte', 9, 'gold', 25, 'c')],
          (g, q) => {
            const { at, on, C, K, say } = q, t = q.t, wave = (x0, lev, k0) => { const P = []; for (let i = 0; i <= 120; i++) { const s = t - (120 - i) * .022, a = cl((s - q.sec(k0)) / .6); P.push([x0 + i * 2.3, 470 - (lev + a * shaky(s)) * 34]); } K.poly(g, P, 1, C.gold, 3.5); return lev + cl((t - q.sec(k0)) / .6) * shaky(t); };
            if (at(0) > 0 && at(2) < .6) fade(g, 1 - on(2, .6), () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 15; c++) bit(q, g, 74 + 58 * c, 150 + 58 * r, 54, (Math.sin(c * 12.9 + r * 78.2 + Math.floor(t * .9 + c * .37 + r * .61) * 3.1) > 0) ? 1 : 0, { num: 0 }); });
            if (at(2) > 0) fade(g, on(2.3), () => { for (let i = 0; i <= 9; i++) { K.line(g, 84, 470 - 34 * i, 372, 470 - 34 * i, 'rgba(228,238,178,.2)', 1.5); say(String(i), 62, 470 - 34 * i, C.dim, 19); } });
            if (at(3) > 0) { const v = wave(90, 6, 4), r = Math.round(v); K.dot(g, 366, 470 - 34 * v, 7, C.gold2); say(String(r), 432, 300, r === 6 ? C.lime : C.rose, 74); if (at(4) > 0) say(r === 6 ? '' : 'wrong', 432, 358, C.rose, 20); }
            if (at(6) > 0) fade(g, on(6), () => { g.fillStyle = 'rgba(228,238,178,.06)'; g.fillRect(560, 130 + 17, 282, 170); [[9, 'on'], [0, 'off']].forEach(([i, s]) => { K.line(g, 560, 470 - 34 * i, 842, 470 - 34 * i, 'rgba(228,238,178,.3)', 1.5); say(s, 532, 470 - 34 * i, C.dim, 20); }); K.line(g, 560, 317, 842, 317, C.rose, 2, [7, 7]); if (at(7) > 0) fade(g, on(7), () => { K.arrow(g, 700, 190, 700, 306, C.rose, 3, on(7, 1.2), 12); say('half way', 756, 340, C.rose, 20); }); const v = wave(564, 9, 5); K.dot(g, 840, 470 - 34 * v, 7, C.gold2); say('on', 898, 250, C.lime, 46); });
          }),
        fx('What the places are worth', N(
          "Here's a byte.",
          'How do you read it as a number?',
          'In ordinary numbers the places are worth one, ten, a hundred.',
          'Here each place is worth twice its neighbour: one, two, four, and so on, up to a hundred and twenty eight.',
          'Switch on thirty two, eight and two.',
          'Forty two.',
          'Now count upwards, and watch the right end flutter.',
          'All on is two hundred and fifty five.',
          'With nought, that makes two hundred and fifty six patterns.'),
          [off(T(480, 455, '$32+8+2$', 4.6, 'dim', 27, 'c'), 6), T(480, 505, '$0$ to $255$: $\\;2^8 = 256$ patterns', 8, 'lime', 26, 'c')],
          (g, q) => {
            const { at, on, C, say } = q, run = cl(at(6) / Math.max(1, at(6) - at(7.3))), v = at(6) < 0 ? [32, 8, 2].reduce((a, w, i) => a + (at(4 + .3 * i) > 0 ? w : 0), 0) : Math.round(mix(42, 255, run * run));
            for (let i = 0; i < 8; i++) { const w = 128 >> i, x = 130 + 100 * i, lit = v & w, k = ease((at(0) - .07 * i) / .4), e = on(3 + .1 * (7 - i), .4); fade(g, k, () => { card(g, x - 38, 190, 76, 132, 16, '#0d241d', lit ? C.gold : C.dim, 3); card(g, x - 28, lit ? 200 : 254, 56, 58, 10, lit ? C.gold : '#3a4f46', lit ? C.gold2 : C.dim, 2); say(lit ? '1' : '0', x, lit ? 230 : 284, lit ? DARK : C.ink, 30); }); fade(g, e, () => say(String(w), x, 152, lit ? C.gold : C.dim, 27)); }
            if (at(4) > 0) fade(g, on(4), () => say(String(v), 480, 390, C.gold2, 72));
          }),
        { k: 'calc', h: 'A message of sixteen switches', q: 'This arrives: $\\;01001000\\;\\;01001001$. Read it as letters. In the list that everybody agreed on, A is $65$, B is $66$, and so on.',
          qn: 'These sixteen switches are letters. In the list that everybody agreed on, A is sixty five, B is sixty six, and so on. What do they say?',
          fig: [...['01001000', '01001001'].flatMap((b, r) => [cells(584, 150 + 150 * r, 42, [b]), T(605, 136 + 150 * r, '$128$', null, 'dim', 17, 'c'), T(647, 136 + 150 * r, '$64$', null, 'dim', 17, 'c'), T(773, 136 + 150 * r, '$8$', null, 'dim', 17, 'c'), T(899, 136 + 150 * r, '$1$', null, 'dim', 17, 'c')]), tx(700, 226, '$72$', 'gold', 0, 30), tx(800, 226, 'H', 'lime', 1, 40), tx(700, 376, '$73$', 'gold', 2, 30), tx(800, 376, 'I', 'lime', 2, 40), S({ t: 'rect', x: 690, y: 425, w: 60, h: 60, col: 'dim', fill: 'rgb(72,72,72)' }, 3), S({ t: 'rect', x: 770, y: 425, w: 60, h: 60, col: 'dim', fill: 'rgb(73,73,73)' }, 3)],
          steps: [
            { s: 'First byte: $64+8 = 72$', why: 'the switches worth $64$ and $8$ are on', n: 'Sixty four and eight are on. Seventy two.' },
            { s: '$72-65 = 7$ steps after A: H', why: 'A B C D E F G **H**', n: "That's seven steps after A, and not the seventh letter. So H." },
            { s: 'Second byte: $64+8+1 = 73$: I', why: 'one more than before', n: 'The second has the one as well. Seventy three, which is I. Somebody says hi.' },
            { s: 'Read as greys: two dark squares', why: 'the switches are the same, the reader is not', n: 'But give the same switches to a photo program, and it shows you two dark squares. Who is right?' } ] },
        fx('The same bytes, another reader', N(
          'Both are.',
          'A switch has no idea what it means.',
          'The meaning is an agreement about how to read it.',
          "Here's a tiny photo, one byte for each square.",
          'These are its numbers.',
          'And if you open it in a text editor, you get this.',
          'Nothing is broken.',
          "You're reading greys as letters."),
          [T(665, 190, 'as a picture', 3, 'gold', 25), T(665, 260, 'as numbers', 4, 'blue', 25), T(665, 330, 'as letters', 5, 'rose', 25), T(665, 430, 'the same bytes', 6, 'lime', 27)],
          (g, q) => {
            const { at, on, C, say } = q, s = 50, x0 = 110, y0 = 112; if (at(3) < .3) fade(g, 1 - on(3, .3), () => { bits('01000110').forEach((v, i) => bit(q, g, 200 + 80 * i, 220, 76, v)); [['number', '70', 250, 1], ['letter', 'F', 480, 1.4], ['grey', '', 710, 1.8]].forEach(([a, b, x, k]) => fade(g, on(k), () => { q.K.arrow(g, 480 + (x - 480) * .35, 275, x, 330, C.dim, 2.5, 1, 10); if (b) say(b, x, 375, C.gold2, 54); else { g.fillStyle = 'rgb(70,70,70)'; g.fillRect(x - 32, 343, 64, 64); g.strokeStyle = C.dim; g.lineWidth = 2; g.strokeRect(x - 32, 343, 64, 64); } say(a, x, 440, C.dim, 22); })); });
            if (at(3) > 0) PIC.forEach((r, i) => r.forEach((v, j) => fade(g, ease((at(3) - .012 * (i * 10 + j)) / .3), () => { const d = .09 * j + .02 * i, n = ease((at(4) - d) / .35), l = ease((at(5) - d) / .35), x = x0 + s * j, y = y0 + s * i; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(x, y, s + .6, s + .6); if (n > 0) fade(g, n, () => { g.fillStyle = '#0f2a22'; g.fillRect(x, y, s + .6, s + .6); g.strokeStyle = 'rgba(228,238,178,.16)'; g.lineWidth = 1; g.strokeRect(x, y, s, s); }); if (n > 0 && l < 1) fade(g, n * (1 - l), () => say(String(v), x + s / 2, y + s / 2, C.blue, 21)); if (l > 0) fade(g, l, () => say(String.fromCharCode(v), x + s / 2, y + s / 2, C.rose, 27)); })));
          }),
        { k: 'q', q: 'You add a $0$ at the **right** end of a number written in switches: $10110$ becomes $101100$. What happens to the number?', qn: 'You add a nought at the right end of a number written in switches. What happens to the number?',
          fig: [cells(640, 190, 46, ['10110']), S({ t: 'arrow', x1: 755, y1: 250, x2: 755, y2: 300, col: 'dim' }), cells(640, 315, 46, ['101100']), T(755, 410, '?', null, 'gold', 44, 'c')],
          o: ['It becomes ten times as large', 'It doubles', 'It stays the same', 'It grows by one'], c: 1, a: 'It doubles: $22$ becomes $44$',
          w: ['Every switch moves to a place worth twice as much', '$10110$: $16+4+2 = 22$. $\\;101100$: $32+8+4 = 44$', 'Ten times is what happens in our ordinary numbers, where each place is worth ten times its neighbour', 'It stays the same only if the $0$ goes in front'],
          an: "It doubles. Every switch moves to a place worth twice as much, so twenty two becomes forty four. Ten times is our habit from ordinary numbers." },
      ] },

      { t: 'Short codes for common letters', sub: 'Huffman\'s tree', s: [
        fx('Where does one letter end?', N(
          'Normally every letter takes eight switches.',
          "That's comfortable, and wasteful.",
          'In the word sleeplessness, S turns up five times, and P only once.',
          'So give S a short code, and P a long one.',
          'But careful.',
          'Say A is nought, B is one, and C is nought one.',
          'Now nought one arrives.',
          'Is that C?',
          'Or A, and then B?',
          "You can't know.",
          'So no code may be the beginning of another.'),
          [T(480, 498, 'no code may be the beginning of another', 10, 'lime', 27, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, go = on(4, .5); if (go < 1) fade(g, 1 - go, () => { [...WORD].forEach((c, i) => { const x = 84 + 66 * i, hi = at(2) > 0 && (c === 'S' || c === 'P' && at(2.6) > 0), up = hi ? on(c === 'S' ? 2 : 2.6, .4) : 0; say(c, x, 190 - 8 * up, hi ? (c === 'S' ? C.gold : C.blue) : C.ink, 40); const code = c.charCodeAt(0).toString(2).padStart(8, '0'); bits(code).forEach((v, j) => fade(g, ease((at(.2) - .03 * i - .03 * j) / .3) * (at(3) > 0 && hi && c === 'S' ? 1 - .85 * on(3) : 1), () => bit(q, g, x, 240 + 33 * j, 32, v))); if (at(3) > 0 && c === 'S') fade(g, on(3), () => bit(q, g, x, 240, 32, 0, { on: C.gold })); }); });
            if (at(5) > 0) { [['A', '0', C.gold], ['B', '1', C.blue], ['C', '01', C.rose]].forEach(([c, b, col], i) => fade(g, on(5 + .25 * i), () => { const x = 270 + 200 * i; say(c + '  =', x, 150, col, 34); bits(b).forEach((v, j) => bit(q, g, x + 62 + 46 * j, 150, 46, v)); }));
              if (at(6) > 0) fade(g, on(6), () => { bit(q, g, mix(900, 435, on(6, 1.1)), 275, 84, 0); bit(q, g, mix(990, 525, on(6, 1.1)), 275, 84, 1); });
              if (at(7) > 0) fade(g, on(7), () => { g.strokeStyle = C.rose; g.lineWidth = 3; card(g, 388, 227, 184, 96, 12, null, C.rose, 3); K.arrow(g, 420, 330, 320, 400, C.rose, 3, on(7), 12); say('C', 300, 430, C.rose, 54); });
              if (at(8) > 0) fade(g, on(8), () => { K.arrow(g, 540, 330, 640, 400, C.gold, 3, on(8), 12); say('A', 642, 430, C.gold, 54); say('B', 700, 430, C.blue, 54); }); if (at(9) > 0) fade(g, on(9), () => say('?', 480, 420, C.ink, 70)); }
          }),
        fx('Begin at the bottom', N(
          'In nineteen fifty one a class was told: solve this, and skip the exam.',
          'David Huffman had nearly given up when he saw it.',
          'Begin at the bottom.',
          'Take the two rarest letters, P and N, and join them.',
          'They count as one now, worth two.',
          'Again the two rarest: L, and that pair.',
          'Four.',
          'Then E.',
          'Then S.',
          'Now walk down from the top: left is nought, right is one.',
          'S is just nought.',
          'N is one one one one.',
          'Every letter ends a branch, so no code begins another.'),
          [],
          (g, q) => {
            const { at, on, C, say, K } = q, J = [[3, 'P', 'N', null], [5, 'L', null, 3], [7, 'E', null, 2], [8, 'S', null, 1]], live = { P: 3, N: 3.3, L: 5, E: 7, S: 8 };
            J.forEach(([k, a, b, c], i) => { const n = NODE[3 - i], A = LEAF[a], B = b ? LEAF[b] : NODE[c], e = on(k + .4, .8); if (e <= 0) return; [[A, 0], [B, 1]].forEach(([p, s]) => { const lit = at(10) > 0 && (s === 0 && a === 'S' && at(11) < 0) || at(11) > 0 && at(12) < 0 && s === 1; K.line(g, p[0], p[1], mix(p[0], n[0], e), mix(p[1], n[1], e), lit ? C.lime : C.dim, lit ? 6 : 3); if (at(9) > 0) fade(g, on(9 + .12 * (3 - i)), () => say(String(s), (p[0] + n[0]) / 2 + (s ? 18 : -18), (p[1] + n[1]) / 2 - 10, C.gold, 24)); }); });
            J.forEach(([k], i) => { const n = NODE[3 - i]; fade(g, on(k + .8), () => { card(g, n[0] - 26, n[1] - 21, 52, 42, 10, '#12352b', C.gold, 2.5); say(String(n[2]), n[0], n[1] + 1, C.gold2, 24); }); });
            Object.entries(LEAF).forEach(([c, [x, y, n]], i) => fade(g, ease((at(.4) - .2 * i) / .5), () => { const hot = at(live[c]) > 0 && at(live[c]) < 1.6, r = hot ? 1 + .12 * Math.sin(at(live[c]) * 6) : 1; card(g, x - 33 * r, y - 27 * r, 66 * r, 54 * r, 12, '#163b52', hot ? C.gold : C.blue, 3); say(c, x - 11, y + 1, C.ink, 32); say(String(n), x + 18, y + 7, C.blue, 21); }));
            if (at(9) > 0) Object.entries(CODE).forEach(([c, b], i) => { const k = c === 'S' ? 10 : c === 'N' ? 11 : 11.4 + .1 * i; fade(g, on(k), () => { say(c, 775, 130 + 62 * i, C.ink, 30); bits(b).forEach((v, j) => bit(q, g, 818 + 33 * j, 130 + 62 * i, 34, v)); }); });
          }),
        fx('A quarter of the space', N(
          'With eight switches a letter, sleeplessness takes a hundred and four.',
          'With our tree: five times one, four times two, two times three, and two times four.',
          'Twenty seven.',
          "That's about a quarter, and not one letter is lost.",
          'Huffman proved that no code of this kind can beat his tree.',
          'You do have to send the tree as well, but for a whole book that is nothing.'),
          [T(60, 225, '$13\\times8 = 104$', 0, 'rose', 26), T(60, 455, '$5\\times1+4\\times2+2\\times3+2\\times4$', 1, 'dim', 24), T(900, 455, '$27$ bits', 2, 'lime', 30, 'r'), T(480, 510, 'no code of this kind is shorter', 4, 'gold', 24, 'c')],
          (g, q) => {
            const { at, on, C, say } = q, w = 8.1; let n = 0; [...WORD].forEach((c, i) => bits(c.charCodeAt(0).toString(2).padStart(8, '0')).forEach((v, j) => { const a = ease((at(0) - .012 * (i * 8 + j)) / .2); if (a > 0) fade(g, a, () => { g.fillStyle = v ? C.rose : '#4a2a2a'; g.fillRect(60 + w * (i * 8 + j), 140, w - 1, 50); }); }));
            [...WORD].forEach((c, i) => { const s = n; bits(CODE[c]).forEach((v, j) => { const a = ease((at(1) - .1 * i) / .3), b = on(2, 1.2), x = mix(60 + w * (s + j), 60 + 31.1 * (s + j), b), ww = mix(w, 31.1, b); fade(g, a, () => { const y = mix(300, 330, b), h = mix(50, 66, b); g.fillStyle = v ? C.gold : '#1f4d3f'; g.fillRect(x, y, ww - 1.5, h); if (b > .7) say(String(v), x + ww / 2, y + h / 2 + 1, v ? DARK : C.dim, 22); }); n++; }); fade(g, on(2.4), () => say(c, 60 + 31.1 * (s + CODE[c].length / 2), 308, C.lime, 24)); });
          }),
        { k: 'calc', h: 'Sixteen days of weather', q: 'A weather station sends one word a day. In $16$ days: $8$ sun, $4$ cloud, $3$ rain, $1$ snow. How many bits does the best code need for all $16$? And if all four came $4$ times each?',
          qn: 'A weather station sends one word a day. In sixteen days: eight times sun, four times cloud, three times rain, and snow once. How many bits does the best code need? And what if all four came equally often?',
          fig: [ln(848, 376, 812, 345, 'dim', 0), ln(748, 376, 788, 345, 'dim', 0), ln(674, 296, 716, 265, 'dim', 1), ln(786, 296, 742, 265, 'dim', 1), ln(612, 216, 650, 185, 'dim', 1), ln(718, 216, 680, 185, 'dim', 1), bx(600, 240, 86, 'sun 8', 'gold'), bx(655, 320, 112, 'cloud 4', 'blue'), bx(740, 400, 98, 'rain 3', 'blue'), bx(862, 400, 108, 'snow 1', 'blue'), bx(800, 320, 48, '4', 'lime', 0), bx(730, 240, 48, '8', 'lime', 1), bx(665, 160, 52, '16', 'lime', 1), tx(600, 282, '$1$ bit', 'dim', 2, 19), tx(660, 362, '$2$', 'dim', 2, 19), tx(740, 442, '$3$', 'dim', 2, 19), tx(858, 442, '$3$', 'dim', 2, 19)],
          steps: [
            { s: 'Join rain and snow: $3+1 = 4$', why: 'the two rarest', n: 'The two rarest are rain and snow. Together they count four.' },
            { s: 'Join cloud: $8$. Join sun: $16$', why: 'again the two smallest, each time', n: 'Four and cloud make eight. Eight and sun make sixteen, and the tree is done.' },
            { s: 'Lengths: $1, 2, 3, 3$', why: 'count the branches from the top', n: 'Count the branches from the top. Sun needs one bit, cloud two, rain and snow three each.' },
            { s: '$8\\cdot1+4\\cdot2+3\\cdot3+1\\cdot3 = 28$', why: 'how often, times how long', n: 'How often, times how long: eight, eight, nine and three. Twenty eight.' },
            { s: 'All equal: $16\\cdot2 = 32$. Nothing saved', why: 'the tree comes out level', n: 'And if all are equally common? The tree is level, every word gets two bits, that makes thirty two, and nothing is saved. Squashing lives on things being uneven.' } ] },
        { k: 'q', q: 'Which set of codes can always be read in only one way, without gaps between the letters?', qn: 'Which set of codes can always be read in only one way, with no gaps between the letters?',
          o: ['$0,\\; 1,\\; 01$', '$0,\\; 01,\\; 11$', '$0,\\; 10,\\; 11$', '$1,\\; 10,\\; 00$'], c: 2, a: '$0,\\; 10,\\; 11$: no code begins another',
          fig: [ln(750, 170, 660, 270), ln(750, 170, 830, 270), ln(830, 270, 770, 370), ln(830, 270, 890, 370), ...[[660, 270], [770, 370], [890, 370]].map(([x, y]) => ({ t: 'circle', x, y, r: 20, col: 'gold', fill: 'gold' })), T(686, 212, '$0$', null, 'dim', 24, 'c'), T(812, 212, '$1$', null, 'dim', 24, 'c'), T(782, 318, '$0$', null, 'dim', 24, 'c'), T(880, 318, '$1$', null, 'dim', 24, 'c')],
          w: ['$01$ in the first set is one letter, or two', 'In the second, $0$ begins $01$: after a $0$ you would have to wait and see what follows', 'In the last, $1$ begins $10$', 'In the third, every code is the end of a branch: as soon as it is complete, you know it'],
          an: "Nought, one nought, one one. In all the others, one code is the beginning of another, so you can't tell if the letter is finished." },
      ] },

      { t: 'What can\'t be squashed', sub: 'And what nobody misses', s: [
        fx('Eight files, seven places', N(
          'Somebody sells a program that makes every file smaller.',
          "Don't buy it.",
          'Take all the files that are three switches long.',
          'There are eight.',
          'How many shorter files are there?',
          'Four with two switches, two with one, and the empty one.',
          'Seven.',
          'So give each file a shorter one of its own.',
          'The eighth has nowhere to go.',
          "It would have to share, and then you couldn't get both of them back.",
          'So if some files shrink, others must grow.'),
          [T(215, 122, '$8$ files', 3, 'gold', 24, 'c'), T(700, 122, '$7$ shorter ones', 6, 'blue', 24, 'c'), T(500, 522, 'if some shrink, others must grow', 10, 'lime', 26, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, L = ['', '0', '1', '00', '01', '10', '11'], Y = i => 160 + 44 * i, Y2 = i => 182 + 44 * i, ord = [5.9, 5.5, 5.6, 5, 5.1, 5.2, 5.3]; for (let i = 0; i < 8; i++) fade(g, ease((at(2) - .18 * i) / .4), () => { const bad = i === 7 && at(8) > 0, sh = bad ? 5 * Math.sin(at(8) * 22) * Math.exp(-1.6 * at(8)) : 0; bits(i.toString(2).padStart(3, '0')).forEach((v, j) => bit(q, g, 175 + 42 * j + sh, Y(i), 41, v, bad ? { edge: C.rose, lw: 3 } : {})); });
            L.forEach((b, i) => fade(g, on(ord[i], .4), () => { if (!b) { card(g, 660, Y2(i) - 18, 92, 36, 8, null, C.blue, 2); say('empty', 706, Y2(i) + 1, C.blue, 20); } else bits(b).forEach((v, j) => bit(q, g, 681 + 42 * j, Y2(i), 41, v, { on: C.blue, edge: C.blue })); }));
            if (at(7) > 0) for (let i = 0; i < 7; i++) { const e = ease((at(7) - .22 * i) / .5); if (e > 0) K.arrow(g, 295, Y(i), mix(295, 648, e), mix(Y(i), Y2(i), e), C.lime, 2.6, 1, 11); } if (at(8) > 0) { K.arrow(g, 295, Y(7), 440, Y(7) + 4, C.rose, 3.4, on(8), 12); fade(g, on(8.3), () => say('?', 470, Y(7) + 2, C.rose, 44)); }
          }),
        fx('Drowned by its neighbours', N(
          'A song can cheat, though.',
          'It only has to sound the same.',
          'Here is one moment of music, low notes left, high notes right.',
          'A loud note drowns its quiet neighbours.',
          "Below this line you wouldn't hear a thing.",
          'So MP3 spends hardly any bits down there.',
          'JPEG does the same with patterns that your eye skips.',
          "That's how a song gets ten times smaller.",
          "But what's gone is gone.",
          'Save a JPEG again and again, and it loses a little each time.'),
          [T(90, 486, 'low', 2, 'dim', 20, 'c'), T(850, 486, 'high', 2, 'dim', 20, 'c'), T(470, 486, 'notes', 2, 'dim', 20, 'c'), T(66, 122, 'loud', 2, 'dim', 20, 'l'), T(900, 130, 'the line of silence', 4, 'rose', 23, 'r'), T(900, 168, `heard: $${KEPT}$ of $30$`, 5, 'gold', 23, 'r')],
          (g, q) => {
            const { at, on, C, K } = q, X = i => 76 + 26.6 * i, j = i => 1 + .07 * Math.sin(q.t * (4 + i % 5) + i * 1.9); K.line(g, 66, 462, 888, 462, C.axis, 2); LOUD.forEach((v, i) => { const k = ease((at(2) - .05 * i) / .4); if (k <= 0) return; const h = v * 1.24 * j(i) * k, quiet = v <= MASK[i], go = quiet ? on(5, 1.2) : 0; fade(g, 1 - .86 * go, () => { g.fillStyle = quiet && at(4) > 0 ? C.dim : C.gold; g.fillRect(X(i), 461 - h, 19, h); }); });
            const P = MASK.map((v, i) => [X(i) + 9, 461 - 1.24 * v]); if (at(4) > 0) K.poly(g, P, on(4, 1.6), C.rose, 4); if (at(3) > 0 && at(4.3) < 0) { const k = on(3); fade(g, .9 * (1 - on(4)), () => [-1, 1].forEach(s => K.arrow(g, X(9) + 9 + 14 * s, 461 - 300, X(9) + 9 + 100 * s, 461 - 140, C.rose, 3, k, 12))); }
          }),
      ] },

      { t: 'One card more', sub: 'Noticing a mistake', s: [
        fx('Say it three times', N(
          'Switches get flipped.',
          'By a scratch, by a weak signal, even by a particle from space.',
          'What can you do?',
          'Say everything three times.',
          'You send nought, nought, nought.',
          'One of them is flipped on the way.',
          'But two against one: it was nought.',
          'It works, at three times the price.'),
          [T(130, 130, 'you send', 4, 'dim', 21, 'c'), T(480, 130, 'on the way', 1, 'rose', 21, 'c'), T(830, 130, 'it arrives', 5.5, 'dim', 21, 'c'), T(480, 512, '$3$ bits for every $1$', 7, 'rose', 26, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, jig = Array.from({ length: 12 }, (_, i) => [480 + (i % 2 ? 26 : -26) + 8 * Math.sin(q.t * 7 + i * 2), 155 + i * 28]); if (at(1) > 0) fade(g, .85 * on(1), () => K.poly(g, jig, 1, C.rose, 4)); if (at(0) > 0 && at(3) < 0) fade(g, 1 - on(2.6), () => bit(q, g, 250, 300, 120, 0, { f: ease(at(.3) / .6) }));
            if (at(4) > 0) [0, 1, 2].forEach(i => { const k = ease((at(4.6) - .25 * i) / 2.2), x = mix(130, 830, k), y = 215 + 95 * i, f = i === 1 ? ease((k - .45) / .15) : 0; fade(g, on(4 + .2 * i, .3), () => { bit(q, g, 130, y, 82, 0, { edge: C.dim }); if (k > 0) bit(q, g, x, y, 82, 0, { f, edge: i === 1 && f > .5 ? C.rose : null, lw: 3 }); }); });
            if (at(6) > 0) fade(g, on(6), () => { [215, 405].forEach(y => ring(g, 830, y, 54, C.lime, 4)); say('0', 655, 310, C.lime, 84); say('2 to 1', 655, 372, C.lime, 24); });
          }),
        { k: 'tip', warn: true, h: 'Mended, so now it\'s right?', wrong: 'The vote has repaired the message, so now it is right.',
          p: 'You send $000$. **Two** get flipped: $110$. The vote says $1$. It has "mended" your message to the wrong thing, and nobody notices. Every such code has a limit.',
          n: "It's been mended, so now it's right? Not always. If two of the three are flipped, the vote goes wrong, and nobody notices. Every code like this has a limit.", strikeAt: 1 },
        fx('Make the gold ones even', N(
          "Here's something cheaper.",
          'Seven cards.',
          'Five are gold, an odd number.',
          'So add an eighth card, and make it gold too.',
          'Six: even.',
          'Had it been even already, you would have added a dark one.',
          'This is a parity bit.',
          'Now one card is flipped.',
          'Five again, which is odd, so you know that something is wrong.',
          'But which one?',
          'It could be any of the eight, even yours.'),
          [T(820, 165, 'parity bit', 6, 'blue', 23, 'c'), T(480, 505, 'it notices. It can\'t say where', 10, 'rose', 27, 'c')],
          (g, q) => {
            const { at, on, C, say } = q, V = bits('1101101'), f = ease(at(7.3) / .7), n = at(3.6) < 0 ? 5 : at(7.5) < 0 ? 6 : 5, X = i => 120 + 100 * i; V.forEach((v, i) => fade(g, ease((at(1) - .1 * i) / .4), () => bit(q, g, X(i), 250, 92, v, { num: 0, f: i === 4 ? f : 0 }))); fade(g, on(3.2), () => bit(q, g, X(7), 250, 92, 1, { num: 0, on: C.blue, edge: C.blue }));
            if (at(2) > 0) { const odd = n % 2, c = odd ? C.rose : C.lime; fade(g, on(2), () => { say(String(n), 430, 385, c, 72); say(odd ? 'odd' : 'even', 530, 392, c, 34); }); } if (at(9) > 0) { const i = Math.floor(at(9) * 3.2) % 8; say('?', X(i), 170, C.rose, 46); g.strokeStyle = C.rose; card(g, X(i) - 48, 202, 96, 96, 14, null, C.rose, 4); }
          }),
        { k: 'q', q: 'Two cards in the same row of eight get flipped. What does the parity bit say?', qn: 'Two cards in the same row of eight get flipped. What does the parity bit say?',
          fig: [cells(575, 250, 44, ['11010110']), S({ t: 'circle', x: 641, y: 272, r: 30, col: 'rose' }), S({ t: 'circle', x: 817, y: 272, r: 30, col: 'rose' }), T(750, 350, 'two flipped', null, 'rose', 22, 'c')],
          o: ['Two mistakes', 'One mistake', 'Nothing at all', 'It mends them both'], c: 2, a: 'Nothing: the number is even again',
          w: ['Each flip changes even to odd, or odd to even', 'Two flips, and you are back where you started', 'Parity does not count mistakes. It only tells odd from even'],
          an: "Nothing at all. One flip makes it odd, and the second makes it even again. Parity doesn't count mistakes. It only knows odd from even." },
      ] },

      { t: 'Two checks that cross', sub: 'The trick, explained', s: [
        fx('The trick, slowly', N(
          'Back to our trick.',
          'They lay out twenty five cards.',
          'At the end of every row, you add a card that makes the bright ones even.',
          'Under every column, the same.',
          "That's all your ten cards were.",
          'They turn one over.',
          'Now count.',
          'Third row: odd.',
          'Fourth column: odd too.',
          'Where they cross, there it is.',
          'One check says that something is wrong.',
          'Two that cross say where.'),
          [T(580, 200, 'every row even', 2, 'blue', 25), T(580, 245, 'every column even', 3, 'blue', 25), T(580, 330, 'row $3$: odd', 7, 'rose', 27), T(580, 375, 'column $4$: odd', 8, 'rose', 27), T(580, 460, 'there!', 9, 'lime', 32)],
          (g, q) => {
            const { at, on, C, say, K } = q, x = 78, y = 104, s = 63; board(q, g, x, y, s, { in: i => cl((at(1) - .03 * i) / .3), mine: i => i < 5 ? cl((at(2) - .45 * i - .4) / .35) : cl((at(3) - .3 * (i - 5)) / .35), flip: [[2, 3, ease(at(5.2) / .7)]] });
            const row = (r, c, a) => fade(g, a, () => card(g, x - 4, y + s * r + 1, s * 6 + 20, s - 2, 12, null, c, 4)), colm = (c, k, a) => fade(g, a, () => card(g, x + s * c + 1, y - 2, s - 2, s * 6 + 18, 12, null, k, 4));
            if (at(2) > .4 && at(3) < 0) { const r = Math.floor((at(2) - .4) / .45); if (r < 5) row(r, C.blue, .8); } if (at(6) > 0) { const r = at(7) > 0 ? 2 : Math.min(2, Math.floor(at(6) / Math.max(.3, (at(6) - at(7)) / 2.2))), o = r === 2; row(r, o ? C.rose : C.dim, 1); if (at(8) > 0) colm(3, C.rose, on(8, .4)); if (at(9) > 0) { const k = on(9, .5); ring(g, x + 3.5 * s, y + 2.5 * s, mix(95, 42, k), C.lime, 6); } }
          }),
        { k: 'calc', h: 'They turned over one of yours', q: 'A clever friend turns over one of **your** cards. In this block, the rows $1, 2, 4$ are even, row $3$ is odd, and every column is even. Which card was it, and is the message damaged?',
          qn: 'A clever friend turns over one of your own cards. Row three is odd, and all the rest are even. Which card was it? And is the message damaged?',
          fig: [cells(610, 145, 52, G4), cells(826, 145, 52, [R4[0], R4[1], String(1 - R4[2]), R4[3]]), cells(610, 361, 52, [C4]), ...[0, 1, 3].map(r => T(896, 171 + 52 * r, 'even', null, 'dim', 18)), T(896, 275, 'odd', null, 'rose', 20), S({ t: 'hl', x: 608, y: 249, w: 272, h: 52 }, 0), S({ t: 'hl', x: 608, y: 249, w: 212, h: 52 }, 1), S({ t: 'circle', x: 852, y: 275, r: 33, col: 'lime', w: 4 }, 2)],
          steps: [
            { s: 'Row $3$ is odd: the card is in row $3$', why: 'that row holds four of theirs, and one of yours', n: 'Row three is odd, so the card is in row three. Five to choose from.' },
            { s: 'If it were one of theirs, a column would be odd as well', why: 'each of the four stands in a row **and** in a column', n: 'Suppose it was one of theirs. Then its column would be odd as well. But all of them are even.' },
            { s: 'So it is your card at the end of row $3$', why: 'it belongs to a row, and to no column', n: "Only one card in that row has no column: yours, at the end. Point at it, and your friend gives up." },
            { s: 'The message is not damaged', why: 'its sixteen cards were never touched', n: 'And the message is fine. Only the check was hit. In real life that happens too, because checks travel down the same wire.' } ] },
        fx('Where it goes blind', N(
          'Can they beat you?',
          'Yes.',
          'Let them turn over two cards in the same row.',
          'The row is even again, and says nothing.',
          'Two columns complain, so something is wrong, but in which row?',
          'And if they turn over four, in a rectangle?',
          'Every row is even.',
          'Every column is even.',
          'And you bow for a trick that failed.'),
          [T(580, 190, 'two in a row:', 2, 'dim', 24), T(580, 232, 'wrong, but where?', 4, 'gold', 24), T(580, 330, 'four in a rectangle:', 5, 'dim', 24), T(580, 372, 'not a word', 7, 'rose', 27)],
          (g, q) => {
            const { at, on, C, say } = q, x = 78, y = 104, s = 63, a = ease(at(2.3) / .7), b = ease(at(5.3) / .7); board(q, g, x, y, s, { in: () => 1, mine: () => 1, flip: [[1, 0, a], [1, 3, a], [3, 0, b], [3, 3, b]] });
            if (at(3) > 0 && at(5) < 0) fade(g, on(3), () => card(g, x - 4, y + s + 1, s * 6 + 20, s - 2, 12, null, C.dim, 3)); if (at(4) > 0 && at(5) < 0) [0, 3].forEach(c => fade(g, on(4), () => card(g, x + s * c + 1, y - 2, s - 2, s * 6 + 18, 12, null, C.rose, 4))); if (at(5) > 0) { fade(g, on(5.6), () => { g.setLineDash([9, 8]); g.strokeStyle = C.rose; g.lineWidth = 3.5; g.strokeRect(x + s * .5, y + s * 1.5, 3 * s, 2 * s); g.setLineDash([]); }); [1, 3].forEach(r => fade(g, on(6), () => say('even', x + s * 6 + 46, y + s * (r + .5), C.dim, 20))); }
          }),
        { k: 'q', q: 'You want to protect a block of $8\\times8$ bits. Sending it three times costs $128$ extra bits. What does a check for every row and every column cost?', qn: 'Here are eight by eight bits. Sending them three times costs a hundred and twenty eight extra. What does a check for every row and column cost?',
          fig: [{ t: 'rect', x: 640, y: 150, w: 224, h: 224, col: 'gold' }, { t: 'rect', x: 872, y: 150, w: 28, h: 224, col: 'blue' }, { t: 'rect', x: 640, y: 382, w: 224, h: 28, col: 'blue' }, T(752, 262, '$64$ bits', null, 'gold', 26, 'c')],
          o: ['$2$', '$8$', '$16$', '$64$'], c: 2, a: '$8+8 = 16$ extra bits',
          w: ['One for each of $8$ rows, one for each of $8$ columns', '$8$ would cover the rows only, and then you know the row, but not the place in it', 'And it mends **any** single flip, just as three copies do. Eight times cheaper'],
          an: "Sixteen. Eight rows and eight columns. With eight, you'd know the row, and not the place in it. And those sixteen mend any single flip, for an eighth of the price." },
      ] },

      { t: 'Checks that spell the place', sub: 'Hamming\'s seven cards', s: [
        fx('Ask about ones, twos and fours', N(
          "Can it be cheaper still?",
          'In the nineteen forties, Richard Hamming had a computer that stopped whenever it found an error.',
          "If it can find the mistake, he asked, why can't it mend it?",
          "So here's his idea.",
          'Number seven cards, and split each number into ones, twos and fours.',
          'The first check guards every card with a one in its number: one, three, five, seven.',
          'The second guards those with a two in them.',
          'The third, those with a four.',
          'And each group is kept even.'),
          [T(96, 352, 'ones', 5, 'gold', 22, 'c'), T(96, 410, 'twos', 6, 'blue', 22, 'c'), T(96, 468, 'fours', 7, 'violet', 22, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, X = n => 90 + 105 * n, col = [C.gold, C.blue, C.violet]; for (let n = 1; n <= 7; n++) fade(g, ease((at(3) - .15 * n) / .4), () => { bit(q, g, X(n), 180, 88, SEVEN[n - 1], { num: 0, edge: n === 1 || n === 2 || n === 4 ? C.ink : null, lw: 3 }); say(String(n), X(n), 254, C.ink, 32); if (at(4) > 0) fade(g, on(4.3), () => say([4, 2, 1].filter(w => n & w).join('+'), X(n), 292, C.dim, 19)); });
            GROUP.forEach((G, i) => { const y = 352 + 58 * i; if (at(5 + i) < 0) return; G.forEach((n, j) => { const k = ease((at(5 + i) - .3 * j) / .4); fade(g, k, () => { if (j) K.line(g, X(G[j - 1]), y, X(n), y, col[i], 2.5, [3, 6]); K.dot(g, X(n), y, 15 * k, col[i]); }); }); if (at(8) > 0) fade(g, on(8 + .2 * i), () => say('even', 895, y, C.lime, 22)); });
          }),
        fx('Add up the complaints', N(
          'Now somebody turns over a card, and you ask the three checks.',
          'The ones are still even.',
          'The twos are odd.',
          'The fours are odd too.',
          'So add up the ones that complain.',
          'Two and four make six.',
          "It's card six.",
          'The checks have spelled its number!',
          'Try another.',
          'Ones and twos complain: card three.'),
          [T(96, 352, 'ones', 0, 'gold', 22, 'c'), T(96, 410, 'twos', 0, 'blue', 22, 'c'), T(96, 468, 'fours', 0, 'violet', 22, 'c'), off(T(480, 518, '$2+4 = 6$', 5, 'lime', 30, 'c'), 8), T(480, 518, '$1+2 = 3$', 9.5, 'lime', 30, 'c')],
          (g, q) => {
            const { at, on, C, say, K } = q, X = n => 90 + 105 * n, col = [C.gold, C.blue, C.violet], two = at(8) > 0, F = two ? 3 : 6, f = two ? ease(at(8.3) / .7) : ease(at(.3) / .7), show = (i) => two ? on(9 + .1 * i, .4) : on(1 + i, .4);
            for (let n = 1; n <= 7; n++) { const hit = n === F && (two ? at(9.6) > 0 : at(6) > 0); bit(q, g, X(n), 180, 88, SEVEN[n - 1], { num: 0, f: n === F ? f : 0 }); say(String(n), X(n), 262, hit ? C.lime : C.ink, hit ? 44 : 32); if (hit) ring(g, X(n), 180, mix(80, 58, two ? on(9.6, .4) : on(6, .4)), C.lime, 5); }
            GROUP.forEach((G, i) => { const y = 352 + 58 * i, odd = F & [1, 2, 4][i], k = show(i); G.forEach((n, j) => { if (j) K.line(g, X(G[j - 1]), y, X(n), y, col[i], 2.5, [3, 6]); K.dot(g, X(n), y, n === F && k > .5 ? 19 : 14, n === F && k > .5 ? C.rose : col[i]); }); fade(g, k, () => say(odd ? 'odd!' : 'even', 895, y, odd ? C.rose : C.dim, odd ? 27 : 22)); });
          }),
        { k: 'q', q: 'Seven cards again. The **ones** are odd, the **twos** are even, the **fours** are odd. Which card do you turn back?', qn: 'Seven cards again. The ones are odd. The twos are even. The fours are odd. Which card do you turn back?',
          fig: [...['ones: odd', 'twos: even', 'fours: odd'].map((s, i) => ({ t: 'boxes', list: [{ x: 750, y: 190 + 90 * i, w: 220, h: 62, s, col: ['rose', 'dim', 'rose'][i], px: 23 }] }))],
          o: ['Card $1$', 'Card $4$', 'Card $5$', 'Two cards: $1$ and $4$'], c: 2, a: 'Card $5$, because $1+4 = 5$',
          w: ['$5$ is the only number with a one and a four, and no two', 'Card $1$ alone would make only the ones odd', 'Card $4$ alone would make only the fours odd', 'If **both** $1$ and $4$ were turned, the checks would say the same, and you would "mend" card $5$. That is this code\'s limit'],
          an: "Card five. One and four make five. Card one would upset only the ones, and card four only the fours. But if both had been turned, you'd hear the same complaint, and mend the wrong card. This code mends one flip, and no more." },
        { k: 'tip', more: true, h: 'Ten checks for a thousand',
          p: 'Checks worth $1, 2, 4, \\dots, 512$ can spell any number up to $1023$. So $10$ check bits look after $1013$ others. It is **halving** again: every check cuts the suspects in half.',
          n: "With ten checks, worth one, two, four, and so on, you can spell any number up to a thousand and twenty three. So ten bits look after a thousand others. Every check cuts the suspects in half." },
        fx('Scan it anyway', N(
          'This is a real QR code, and it leads to this website.',
          'It uses a stronger relative of our trick: at the top setting, about thirty percent may be damaged.',
          "So let's spill some ketchup on it.",
          'Now pause, and hold your phone in front of the screen.',
          'It still works.'),
          [T(560, 190, 'a real code', 0, 'gold', 27), T(560, 245, 'about $30\\%$ may go', 1, 'blue', 24), T(560, 330, 'pause, and scan it', 3, 'lime', 29)],
          (g, q) => {
            const { at, on } = q, m = 11, x0 = 94, y0 = 140; fade(g, on(0, .5), () => { card(g, x0 - 38, y0 - 36, 29 * m + 76, 29 * m + 72, 14, '#f4f5ee'); g.fillStyle = '#0b1512'; QR.forEach((r, i) => { for (let j = 0; j < 29; j++) if (r >> (28 - j) & 1) g.fillRect(x0 + j * m, y0 + i * m, m + .4, m + .4); }); });
            if (at(2) > 0) { const k = ease(at(2.3) / 1.4), R = 5.1 * m * k; g.fillStyle = '#c8402c'; g.beginPath(); for (let i = 0; i <= 60; i++) { const a = i / 60 * TAU, r = R * (1 + .1 * Math.sin(3 * a + 1) + .07 * Math.sin(7 * a)); g[i ? 'lineTo' : 'moveTo'](x0 + 15 * m + r * Math.cos(a), y0 + 15 * m + r * Math.sin(a)); } g.fill(); fade(g, k, () => { g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(x0 + 13.2 * m, y0 + 13 * m, 13, 6, -.6, 0, TAU); g.fill(); }); }
          }),
      ] },

      { t: 'Put it together', sub: 'A robot on a bad line', s: [
        { k: 'xq', ctx: 'A robot understands four words. In $100$ messages it hears: forward $60$, left $20$, right $15$, stop $5$.',
          ctxn: 'A robot understands four words. In a hundred messages it hears forward sixty times, left twenty, right fifteen, and stop five.',
          fig: [{ t: 'chart', x: 660, y: 425, w: 265, h: 62, vals: [60, 20, 15, 5], labels: ['forward', 'left', 'right', 'stop'], cols: ['gold', 'blue', 'blue', 'blue'], max: 62, px: 18 }],
          parts: [
            { q: 'Build the best code. How many bits do they need, and how many with $2$ bits each?', qn: 'Build the best code. How many bits do they need, and how many with two bits each?', m: 3, a: ['M1 Join right and stop, then left, then forward', 'A1 Lengths $1, 2, 3, 3$', 'A1 $60+40+45+15 = 160$ bits, and not $200$'], an: "Join right and stop, twenty. Then left, then forward. The lengths are one, two, three and three. That's sixty, forty, forty five and fifteen: a hundred and sixty bits, and not two hundred." },
            { q: 'Every block ends with a parity bit that makes the ones even. $10110101$ arrives. What does the robot know, and what not?', qn: 'Every block ends with a parity bit that makes the ones even. The robot receives a block with five ones. What does it know, and what not?', m: 2, a: ['B1 Five ones is odd: something was flipped', 'B1 It cannot tell which bit, so it must ask again'], an: "Five is odd, so something was flipped. It can't tell which bit, so it has to ask again." },
            { q: 'Seven cards, three checks, all odd. What now?', qn: 'Now it gets seven cards with three checks, all odd. What does it do?', m: 2, a: ['M1 $1+2+4 = 7$', 'A1 It turns back card $7$'], an: 'One, two and four make seven. It turns card seven back, and drives on.' } ] },
        { k: 'sum', h: 'Take this with you', p: ['A byte: $8$ switches, $256$ patterns, no meaning of its own', 'Common letters get short codes: join the two rarest', 'No method can shrink every file', 'One check says that. Two that cross say where', 'Checks worth $1, 2, 4$ spell the place'],
          at: [0, 1, 2, 3, 4],
          n: 'Switches mean nothing until we agree how to read them. Give common things the short codes. No method can shrink everything. One check notices a mistake, and two that cross can find it. With one, two and four, they spell its place. Now go and find some cards.' },
      ] },
    ] });
})();
