// Olympiad problem solving, topic 2 — Number theory. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the number in question gold, what it is measured by blue, what is left over rose, results lime.
(function () {
  const PI = Math.PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al });
  const S = (o, step) => Object.assign(o, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, arrow: K.arrow, line: K.line, dot: K.dot, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const rect = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2.4; g.strokeRect(x, y, w, h); } };
  const disc = (g, q, x, y, r, c, s, px) => { g.fillStyle = '#14382f'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.strokeStyle = c; g.lineWidth = 3; g.stroke(); q.say(s, x, y + 2, c, px || r * .95); };
  const GOLD = 'rgba(232,189,98,.8)', BLUE = 'rgba(140,200,255,.75)', ROSE = 'rgba(246,165,138,.8)', GREEN = 'rgba(159,224,182,.8)', DARK = '#10241d', EDGE = 'rgba(228,238,178,.6)', PALE = 'rgba(240,244,232,.07)';
  const pow = (q, b, e, x, y, c) => { q.say(b, x - 5, y, c, 28); q.say(String(e), x + 11, y - 11, c, 18); };
  const BIG = (3n ** 2026n).toString();   // 967 digits; the last two are the question
  const flips = (n, s) => { let c = 0; for (let d = 1; d <= s && d <= n; d++) if (n % d === 0) c++; return c; };   // how often door n has been flipped after s students
  const P3 = [3, 2, 6, 4, 5, 1];

  BVL.add('oly-ps-t2', {
    title: 'Number theory: small questions about huge numbers',
    intro: 'A number with 967 digits, and you will find its last two on paper. What is it made of, what is left over, and is there any room? Three small questions that open most problems about whole numbers.',
    chapters: [
      { t: 'The last two digits', sub: 'Of a number with 967', s: [
        fx('Three to the power $2026$',
          "Here's three to the power two thousand and twenty six, written out in full. Nine hundred and sixty seven digits. I've covered up the last two. What are they? Your calculator will tell you how it starts, and then give up. But the back end of a number is much easier than the front. In a few minutes you'll get those two digits with a pencil.",
          [],
          (g, q) => { const { at, C, say } = q, ROW = j => 112 + j * 17.6 + (j > 19 ? 22 : 0), k = cl(at(0) / 4), N = 967, per = 48; if (k <= 0) return; g.fillStyle = 'rgba(228,238,178,.72)'; g.font = '500 18px "Source Serif 4", Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < N - 2 && i < k * N; i++) g.fillText(BIG[i], 62 + (i % per) * 17.8, ROW(Math.floor(i / per))); const a = q.on(2); fade(g, a, () => { const x = 62 + 5 * 17.8, y = ROW(20), z = 1 + .05 * Math.sin(q.t * 3); rect(g, x - 9, y - 21 * z, 84, 42 * z, '#14382f', C.gold, 3.4); say('? ?', x + 33, y + 1, C.gold, 31); say('the last two digits', x + 96, y + 1, C.gold, 24, 'left'); }); }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Read a number by its prime exponents', 'Find a greatest common divisor without factorising', 'Cut a huge power down to size', 'Handle several remainders at once', 'Prove that an equation has no more solutions'],
          n: "Number theory keeps asking three small questions. What is it made of? What's left over? And is there any room? Nearly everything here falls to one of those." },
      ] },

      { t: 'What is it made of?', sub: 'A number is a list of exponents', s: [
        fx('Every divisor is a choice',
          "Seventy two is two cubed times three squared, and there's no other way to build it from primes. So a divisor of seventy two is just a choice. How many twos? None, one, two or three: four columns. How many threes? None, one or two: three rows. Every box is a divisor, and every divisor has a box. Twelve. So add one to each exponent, and multiply.",
          [T(600, 160, '$72 = 2^3\\cdot3^2$', 0, 'ink', 29), T(600, 250, '$(3+1)(2+1) = 12$', 7, 'lime', 26), T(600, 350, 'divisors of $p^a q^b \\cdots$:', 8, 'ink', 24), T(600, 398, '$(a+1)(b+1)\\cdots$', 8, 'gold', 27)],
          (g, q) => { const { on, at, C, say } = q, X = 130, Y = 165, w = 104, h = 96; for (let i = 0; i < 4; i++) fade(g, on(3 + i * .22), () => { pow(q, '2', i, X + (i + .5) * w, Y - 24, C.gold); rect(g, X + i * w + 4, Y, w - 8, 3 * h, 'rgba(232,189,98,.16)'); });
            for (let j = 0; j < 3; j++) fade(g, on(5 + j * .22), () => { pow(q, '3', j, X - 32, Y + (j + .5) * h, C.blue); rect(g, X, Y + j * h + 4, 4 * w, h - 8, 'rgba(140,200,255,.14)'); });
            for (let n = 0; n < 12; n++) { const i = n % 4, j = Math.floor(n / 4), k = cl((at(6) - n * .22) / .5); fade(g, k, () => { rect(g, X + i * w + 7, Y + j * h + 7, w - 14, h - 14, n === 11 ? GOLD : 'rgba(20,56,47,.95)', EDGE, 2); say(String(2 ** i * 3 ** j), X + (i + .5) * w, Y + (j + .5) * h + 2, n === 11 ? DARK : C.ink, 31); }); } }),
        fx('A hundred doors',
          "An old puzzle. A hundred lockers in a corridor, all shut, and a hundred students. The first one flips every door. The next flips every second door, the one after that every third, and so on. Which doors are open at the end? Watch. Door n gets flipped once for each divisor of n. So it ends up open if it has an odd number of them. Add one to each exponent and multiply: that's odd only if they're all even. So the number is a perfect square. One, four, nine, sixteen: ten doors.",
          [],
          (g, q) => { const { on, at, C, say } = q, X = 62, Y = 116, w = 41.8, h = 69, z = ease(at(5) / 1), t5 = at(5), s = t5 > 0 ? Math.min(100, Math.floor(4 + 96 * Math.pow(cl(t5 / 9), 2.2))) : at(3.55) > 0 ? 3 : at(3) > 0 ? 2 : at(2) > 0 ? 1 : 0, k = on(1, 1.4); if (k <= 0) return;
            for (let i = 0; i < 100; i++) { const n = i + 1, x = X + (i % 20) * w, y = Y + Math.floor(i / 20) * h, open = flips(n, s) % 2 === 1, hit = s > 0 && n % s === 0 && s < 100, sq = Math.sqrt(n) % 1 === 0; fade(g, k * 2 - i / 100, () => { rect(g, x, y, w - 5, h - 9, '#0c1f1a', hit ? C.ink : 'rgba(228,238,178,.3)', hit ? 2.6 : 1.4); if (open) { rect(g, x + 2, y + 2, 7, h - 13, '#7a543a'); rect(g, x + 10, y + 2, w - 17, h - 13, sq && at(9) > 0 ? C.gold : 'rgba(232,189,98,.38)'); } else { rect(g, x + 2, y + 2, w - 9, h - 13, '#4b6b60'); rect(g, x + w - 14, y + h / 2 - 6, 3, 8, '#cfd9cf'); } say(String(n), x + (w - 5) / 2 + (open ? 3 : 0), y + 19, open ? (sq && at(9) > 0 ? DARK : C.gold2) : C.ink, 15); }); }
            if (s > 0) say(s < 100 ? 'student ' + s : 'open at the end: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100', 480, 492, s < 100 ? C.ink : C.gold, 25); }),
        { k: 'q', q: 'What is the smallest whole number with exactly $10$ divisors?', qn: 'What is the smallest whole number with exactly ten divisors?',
          o: ['$48$', '$60$', '$80$', '$512$'], c: 0, a: '$2^4\\cdot3 = 48$',
          w: ['$10 = 10$ or $5\\cdot2$: exponents $9$, or $4$ and $1$', '$2^9 = 512$, but $2^4\\cdot3 = 48$', '$80 = 2^4\\cdot5$ has ten as well, but it is bigger', '$60 = 2^2\\cdot3\\cdot5$ has $3\\cdot2\\cdot2 = 12$'],
          an: "Forty eight. Ten is just ten, or five times two. So the exponents are nine, or four and one. Two to the nine is five hundred and twelve. But two to the four, times three, is only forty eight. Give the big exponent to the small prime. Sixty is a good guess, but it has twelve." },
      ] },

      { t: 'What do two numbers share?', sub: 'Euclid cuts squares', s: [
        fx('The biggest tile that fits',
          "What's the largest number that divides both sixty and forty two? You could factorise. With really big numbers, you can't. Euclid had a better way. Draw a rectangle, sixty by forty two. Cut off the biggest square you can. What's left is eighteen wide. Again: two squares of eighteen. That leaves a strip, eighteen by six. Three squares of six, and nothing's left. So the answer is six. Whatever measures both sides measures every piece you cut. And this last square tiles the whole floor.",
          [T(620, 165, '$60 = 1\\cdot42+18$', 6, 'ink', 26), T(620, 225, '$42 = 2\\cdot18+6$', 8, 'ink', 26), T(620, 285, '$18 = 3\\cdot6+0$', 9, 'ink', 26), T(620, 380, '$\\gcd(60, 42) = 6$', 10, 'lime', 29)],
          (g, q) => { const { on, C, say, line } = q, s = 8, X = 90, Y = 122, k = on(4); if (k <= 0) return; fade(g, k, () => { rect(g, X, Y, 60 * s, 42 * s, PALE, EDGE, 3); say('60', X + 30 * s, Y + 42 * s + 24, C.ink, 25); say('42', X - 28, Y + 21 * s, C.ink, 25); });
            [[0, 0, 42, GOLD, 5], [42, 0, 18, BLUE, 7], [42, 18, 18, BLUE, 7.5], [42, 36, 6, ROSE, 9], [48, 36, 6, ROSE, 9.25], [54, 36, 6, ROSE, 9.5]].forEach(([x, y, z, c, a]) => fade(g, on(a), () => { const e = on(a); rect(g, X + x * s, Y + y * s, z * s * e, z * s * e, c, DARK, 3); if (e > .9) say(String(z), X + (x + z / 2) * s, Y + (y + z / 2) * s + 2, DARK, z > 20 ? 44 : z > 6 ? 32 : 23); }));
            const m = on(12, 1.8); if (m > 0) { for (let i = 1; i < 10; i++) line(g, X + i * 48, Y, X + i * 48, Y + 336 * m, C.lime, 2); for (let j = 1; j < 7; j++) line(g, X, Y + j * 48, X + 480 * m, Y + j * 48, C.lime, 2); } }),
        { k: 'calc', h: 'A fraction that never cancels', q: 'Take any whole number $n \\ge 1$. Can the fraction $\\dfrac{8n+5}{5n+3}$ ever be cancelled?',
          qn: 'Take any whole number n. Can the fraction eight n plus five, over five n plus three, ever be cancelled?',
          fig: [{ t: 'chart', x: 590, y: 150, w: 340, h: 290, vals: [85, 53, 32, 21, 11, 10, 1], max: 90, cols: ['gold', 'blue', 'rose', 'green', 'violet', 'lime', 'ink'], px: 19, labels: ['', '', '', '', '', '', ''], step: 2 }, S(T(760, 466, 'subtract the two before', null, 'dim', 18, 'c'), 2), S(T(760, 125, 'for $n = 10$', null, 'ink', 21, 'c'), 2)],
          steps: [
            { s: '$d$ divides both, so it divides $3n+2$', why: '$(8n+5)-(5n+3) = 3n+2$', n: 'Use Euclid, with letters. If d divides the top and the bottom, it divides their difference: three n plus two.' },
            { s: 'Again: $2n+1$, then $n+1$', why: '$(5n+3)-(3n+2)$, then $(3n+2)-(2n+1)$', n: 'Do it again, with the two smallest. Two n plus one. And once more: n plus one.' },
            { s: 'Again: $n$, then $1$', why: '$(2n+1)-(n+1)$, then $(n+1)-n$', n: 'Then n. Then one. With n equal to ten, these are the bars: each one is the difference of the two before it.' },
            { s: '$d$ divides $1$, so it never cancels', why: 'true for every $n$', n: 'So d divides one, whatever n is. It never cancels. The first International Olympiad, in nineteen fifty nine, began with a question of this kind.' } ] },
        { k: 'q', q: 'How many zeros does $200! = 1\\cdot2\\cdot3\\cdots200$ end in?', qn: 'How many zeros does two hundred factorial end in? That is every number from one to two hundred, multiplied together.',
          o: ['$20$', '$40$', '$48$', '$49$'], c: 3, a: '$40+8+1 = 49$',
          w: ['Each zero needs a $2$ and a $5$. Twos are plentiful: count fives', 'Multiples of $5$: $40$. Of $25$: $8$ more. Of $125$: $1$ more', '$40$ forgets that $25 = 5\\cdot5$', '$48$ forgets $125 = 5\\cdot5\\cdot5$'],
          an: "Forty nine. A zero needs a two and a five, and there are plenty of twos. So count fives. Forty multiples of five. Eight multiples of twenty five, and each brings a second five. And a hundred and twenty five brings a third. If you said forty, you counted multiples, not fives." },
      ] },

      { t: 'What is left over?', sub: 'Powers run in circles', s: [
        fx('Powers of three, modulo seven',
          "Now remainders. Take the powers of three, and keep only what's left when you divide by seven. Three. Nine leaves two. Times three: six. Eighteen leaves four. Twelve leaves five. Fifteen leaves one. And after one, it all starts again. There are only six places to stand, so it had to come back. One lap is six steps. So what about three to the power a hundred? Sixteen laps, and four more steps. It leaves four.",
          [T(580, 395, '$100 = 6\\cdot16+4$', 12, 'ink', 26), T(580, 455, '$3^{100}$ leaves $4$', 13, 'lime', 29)],
          (g, q) => { const { on, at, C, say, dot, arrow } = q, O = [285, 312], R = 165, A = i => -PI / 2 + i * 2 * PI / 7, P = i => [O[0] + R * Math.cos(A(i)), O[1] + R * Math.sin(A(i))], seq = [1, 3, 2, 6, 4, 5, 1], k = on(1); if (k <= 0) return; fade(g, k * .5, () => { g.strokeStyle = C.dim; g.lineWidth = 1.6; g.beginPath(); g.arc(O[0], O[1], R, 0, 7); g.stroke(); });
            for (let i = 0; i < 6; i++) { const z = on(2 + i); if (z <= 0) break; const a = P(seq[i]), b = P(seq[i + 1]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L; arrow(g, a[0] + ux * 29, a[1] + uy * 29, b[0] - ux * 31, b[1] - uy * 31, C.gold, 3.4, z, 15); }
            for (let i = 0; i < 7; i++) fade(g, k, () => { const p = P(i), j = seq.indexOf(i, 1), lit = j > 0 && at(1 + j) > .5; disc(g, q, p[0], p[1], 27, i === 0 ? 'rgba(159,179,164,.5)' : lit ? C.gold2 : C.blue, String(i), 28); });
            for (let i = 0; i < 6; i++) fade(g, on(2 + i), () => { const x = 580 + (i % 3) * 115, y = 165 + Math.floor(i / 3) * 88; say('3' + '¹²³⁴⁵⁶'[i], x, y, C.ink, 27, 'left'); say('→ ' + P3[i], x + 34, y, C.gold, 27, 'left'); });
            const r = at(8); if (r > 0) { const u = r / .62, n = Math.floor(u), f = ease((u - n) * 1.3), a = P(seq[n % 6]), b = P(seq[n % 6 + 1]); if (f > .16 && f < .84) dot(g, mix(a[0], b[0], f), mix(a[1], b[1], f), 11, C.lime); const p = f < .5 ? a : b; g.strokeStyle = C.lime; g.lineWidth = 5; g.beginPath(); g.arc(p[0], p[1], 32, 0, 7); g.stroke(); } }),
        fx('The same numbers, shuffled',
          "Was six just luck? No, and here's why. Write down one to six. Multiply each by three, and keep the remainder. One goes to three. Two goes to six. Three goes to nine, which leaves two. They land on the same six numbers, in a new order. No two can collide, because seven is prime. So both rows have the same product. But the bottom row has picked up six extra threes. So three to the six must leave one. It works for every prime, and it's called Fermat's little theorem.",
          [T(650, 170, 'product: $6!$', 9, 'blue', 24), T(650, 415, 'product: $3^6\\cdot6!$', 10, 'gold', 24), T(650, 262, '$3^6 \\equiv 1 \\pmod 7$', 11, 'lime', 24), T(650, 318, '$a^{p-1} \\equiv 1 \\pmod p$', 12, 'lime', 24)],
          (g, q) => { const { on, at, C, line } = q, X = i => 95 + (i - 1) * 96, Y0 = 170, Y1 = 415, c = [0, C.gold, C.blue, C.rose, C.green, C.violet, C.lime], D = [0, 4, 5, 6, 7, 7.15, 7.3]; for (let i = 1; i < 7; i++) { const e = 3 * i % 7, z = on(D[i], 1.3); if (z > 0) line(g, X(i), Y0 + 30, mix(X(i), X(e), z), mix(Y0 + 30, Y1 - 30, z), c[i], 3); } for (let i = 1; i < 7; i++) fade(g, on(2 + i * .1), () => disc(g, q, X(i), Y0, 29, c[i], String(i), 29));
            for (let i = 1; i < 7; i++) { const e = 3 * i % 7, z = on(D[i], 1.3); if (z > 0) disc(g, q, mix(X(i), X(e), z), mix(Y0, Y1, z), 29, c[i], String(z > .5 ? e : i), 29); } fade(g, on(3), () => q.say('times 3, modulo 7', 335, 482, C.dim, 24)); }),
        { k: 'eq', h: 'When the modulus is not prime: Euler',
          lines: ['\\varphi(n) = \\text{how many of } 1, \\dots, n \\text{ share no factor with } n', 'a^{\\varphi(n)} \\equiv 1 \\pmod n', '\\varphi(100) = 100\\cdot\\tfrac12\\cdot\\tfrac45 = 40'], box: 1, at: [1, 3, 4],
          note: 'Only if $a$ and $n$ share no factor. $\\varphi(n)$ is a period, not always the shortest.',
          n: "And if the modulus isn't prime? Count the numbers that share no factor with it. Euler called that phi. The same shuffle works, with phi of n steps to a lap. For a hundred, keep the odd half, and then four fifths of those. Forty. Since nineteen seventy seven, this has also been a secret code, RSA, and it still guards a lot of the internet." },
        { k: 'tip', warn: true, h: 'Two different clocks', wrong: '$5^{2026} \\bmod 13$: $\\;2026 = 13\\cdot155+11$, so use $5^{11}$',
          p: 'The base goes modulo $13$. The exponent counts steps, and a lap has $12$. $2026 = 12\\cdot168+10$, so $5^{10} = 25^5 \\equiv (-1)^5$: the remainder is $12$.',
          n: "Here's a mistake that feels right. Five to the two thousand and twenty six, divided by thirteen. So you reduce the exponent by thirteen? No! The exponent counts steps, and a lap is twelve. That leaves ten. Five squared is twenty five, which is minus one. So minus one to the five: minus one, or twelve.", strikeAt: 3 },
        { k: 'calc', h: 'The digits under the cover', q: 'Find the last two digits of $3^{2026}$.', qn: 'So, the opening question. Find the last two digits of three to the power two thousand and twenty six.',
          fig: [...[0, 1, 2].map(i => ({ t: 'text', x: 750, y: 150 + i * 34, s: (i ? '' : '… ') + BIG.slice(-62 + i * 20, -42 + i * 20), col: 'dim', px: 20, al: 'c' })), { t: 'rect', x: 708, y: 242, w: 84, h: 52, col: 'gold', fill: '#14382f' }, { t: 'text', x: 694, y: 268, s: 'last two', col: 'gold', px: 21, al: 'r' }].concat([S({ t: 'boxes', px: 21, list: [{ x: 625, y: 395, w: 105, h: 50, s: '43', col: 'blue' }, { x: 750, y: 395, w: 105, h: 50, s: '49', col: 'blue' }, { x: 875, y: 395, w: 105, h: 50, s: '01', col: 'lime' }], links: [{ a: 0, b: 1 }, { a: 1, b: 2 }] }, 2), S(T(625, 345, '$3^5$', null, 'blue', 23, 'c'), 2), S(T(750, 345, '$3^{10}$', null, 'blue', 23, 'c'), 2), S(T(875, 345, '$3^{20}$', null, 'lime', 23, 'c'), 2), S(T(750, 268, '29', null, 'gold', 34, 'c'), 3)]),
          steps: [
            { s: '$\\varphi(100) = 40$, so $3^{40} \\equiv 1 \\pmod{100}$', why: '$3$ and $100$ share no factor', n: 'The last two digits are the remainder by a hundred. Phi is forty, so forty steps make a lap.' },
            { s: '$2026 = 40\\cdot50+26$: we need $3^{26}$', why: 'fifty whole laps do nothing', n: 'Take out fifty laps, and twenty six steps are left. Nine hundred digits have just gone.' },
            { s: '$3^5 \\to 43$, $\\;3^{10} \\to 49$, $\\;3^{20} \\to 01$', why: '$243$, then $43^2 = 1849$, then $49^2 = 2401$', n: 'Three to the five ends in forty three. Square it: forty nine. Square that: nought one. So three to the twenty is already one.' },
            { s: '$3^{26} \\equiv 3^6 = 729$: the last two digits are $29$', why: '$26 = 20+6$', n: 'That leaves three to the six, seven hundred and twenty nine. So the two digits are two and nine.' } ] },
        { k: 'q', q: 'What is the remainder when $2^{2027}$ is divided by $11$?', qn: 'What is the remainder when two to the power two thousand and twenty seven is divided by eleven?',
          o: ['$1$', '$7$', '$8$', '$9$'], c: 1, a: '$2^7 = 128 = 11\\cdot11+7$: remainder $7$',
          w: ['$11$ is prime: a lap is $10$', '$2027 = 10\\cdot202+7$, so $2^7$', '$8 = 2^3$ comes from reducing $2027$ by $11$', '$9$ is $2^6$: one step short'],
          an: "Seven. Eleven is prime, so a lap is ten steps. That leaves two to the seven, a hundred and twenty eight, which is seven more than a hundred and twenty one. Eight means you reduced the exponent by eleven. Wrong clock." },
      ] },

      { t: 'Two remainders at once', sub: 'The Chinese remainder theorem', s: [
        fx('One number in every box',
          "Suppose you know two remainders of the same number. In threes, two are left over. In fives, three are left over. Which number is it? Make a board: a row for each remainder by three, a column for each remainder by five. Now count up from nought. Every step goes one down and one right, and if you fall off, you come back in on the other side. Fifteen numbers, fifteen boxes, and no box twice. Ours is eight. After that, just add fifteens. It works because three and five share no factor.",
          [T(640, 190, '$x \\equiv 2 \\pmod 3$', 1, 'gold', 26), T(640, 240, '$x \\equiv 3 \\pmod 5$', 2, 'blue', 26), T(640, 345, '$x = 8$', 8, 'lime', 32), T(640, 400, '$8,\\;23,\\;38,\\;\\dots$', 9, 'ink', 26)],
          (g, q) => { const { on, at, C, say } = q, X = 130, Y = 178, z = 88, k = on(4); if (k <= 0) return; fade(g, k, () => { say('left over when you divide by 5', X + 2.5 * z, Y - 64, C.blue, 19); for (let c = 0; c < 5; c++) say(String(c), X + (c + .5) * z, Y - 21, C.blue, 25); for (let r = 0; r < 3; r++) say(String(r), X - 24, Y + (r + .5) * z, C.gold, 26); say('rows: left over when you divide by 3', X + 2.5 * z, Y + 3 * z + 30, C.gold, 19); });
            const u = at(5) / .62; for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) { const n = (10 * r + 6 * c) % 15, me = n === 8 && at(8) > 0; fade(g, k, () => rect(g, X + c * z + 3, Y + r * z + 3, z - 6, z - 6, me ? C.lime : 'rgba(20,56,47,.95)', me ? C.lime : 'rgba(228,238,178,.35)', me ? 4 : 1.6)); if (u > n) fade(g, (u - n) * 2, () => say(String(n), X + (c + .5) * z, Y + (r + .5) * z + 2, me ? DARK : C.ink, 34)); }
            const n = Math.floor(u); if (u > 0 && n < 15) { rect(g, X + (n % 5) * z + 3, Y + (n % 3) * z + 3, z - 6, z - 6, 'rgba(232,189,98,.3)', C.gold, 5); } if (at(8) < 0 && at(4.4) > 0) { fade(g, .5 + .5 * Math.sin(q.t * 4), () => rect(g, X + 3 * z + 1, Y + 2 * z + 1, z - 2, z - 2, null, C.lime, 3)); } }),
        { k: 'q', q: 'A number leaves $2$ when divided by $3$, $\\;3$ when divided by $4$, and $4$ when divided by $5$. What is the smallest such number?', qn: 'A number leaves two when divided by three, three when divided by four, and four when divided by five. What is the smallest such number?',
          o: ['$11$', '$59$', '$60$', '$119$'], c: 1, a: '$60-1 = 59$',
          w: ['Each remainder is one too small: $x+1$ is a multiple of $3$, $4$ and $5$', '$x+1 = 60$', '$11$ fits $3$ and $4$, but dividing by $5$ leaves $1$', '$119$ fits too, but it is the second one'],
          an: "Fifty nine. You can build a board, but look first. Every remainder is one short. So add one, and the number divides by three, four and five. That's sixty. Take the one away again. A hundred and nineteen works too, but it isn't the smallest." },
      ] },

      { t: 'Is there any room?', sub: 'Equations in whole numbers', s: [
        fx('Remainders say no',
          "Last question: equations where only whole numbers count. Remainders are very good at saying no. Take a square of dots with an even side. It breaks into four equal blocks. With an odd side, it's four equal blocks, round one dot. So divide a square by four, and you get nought left over, or one. Add two squares, and you can get nought, one or two. Never three. So is two thousand and twenty seven a sum of two squares? It leaves three. No. And you haven't tried a single case.",
          [T(650, 190, '$x^2$ leaves $0$ or $1$', 5, 'ink', 24), T(650, 245, '$x^2+y^2$: $\\;0, 1, 2$', 6, 'ink', 24), T(650, 335, '$2027 = 4\\cdot506+3$', 9, 'gold', 24), T(650, 390, 'no solution', 10, 'rose', 27)],
          (g, q) => { const { on, at, C, dot, say } = q, s = 25, B = (cx, cy, L, k, d) => { const c = [C.gold, C.blue, C.green, C.violet], V = [[-1, -1], [1, -1], [1, 1], [-1, 1]]; L.forEach((b, i) => b.forEach(([r, e, n], j) => { const h = (n - 1) / 2; if (k * 1.4 - (r + e) / (2 * n) * .4 > 0) dot(g, cx + (e - h) * s + V[i][0] * d, cy + (r - h) * s + V[i][1] * d, 8.5, d > .5 ? c[i] : C.gold2); })); };
            const R = (n, r0, r1, c0, c1) => { const o = []; for (let r = r0; r < r1; r++) for (let c = c0; c < c1; c++) o.push([r, c, n]); return o; }; const a = on(2), b = on(4), w = t => t > 0 ? 9 * ease(t) + 3 * Math.sin(Math.max(0, t - 1) * 1.6) * cl(t - 1) : 0;
            if (a > 0) fade(g, a, () => { B(165, 285, [R(8, 0, 4, 0, 4), R(8, 0, 4, 4, 8), R(8, 4, 8, 4, 8), R(8, 4, 8, 0, 4)], a, w(at(3))); say('8 × 8: 0 left', 165, 455, C.ink, 23); });
            if (b > 0) fade(g, b, () => { B(480, 285, [R(9, 0, 4, 0, 5), R(9, 0, 5, 5, 9), R(9, 5, 9, 4, 9), R(9, 4, 9, 0, 4)], b, w(at(4.3))); dot(g, 480, 285, 9 + 1.5 * Math.sin(q.t * 4), C.rose); say('9 × 9: 1 left', 480, 455, C.ink, 23); }); }),
        fx('Squeeze it between neighbours',
          "The other way to say no is to leave no room. When is n squared plus three n, plus one, a perfect square? Look at the squares next door. Below it is n plus one, squared. To reach the next one, n plus two, squared, you'd have to fill this whole edge. But you've only got n dots, and it needs two n plus three. Let n grow. You're always stuck in between. The only way out is n equal to nought: then you're sitting on the lower square.",
          [T(560, 150, '$n^2+3n+1$', 1, 'gold', 28), T(560, 215, '$= (n+1)^2+n$', 3, 'ink', 26), T(560, 275, '$(n+2)^2$: $\\;2n+3$ more', 4, 'blue', 26)],
          (g, q) => { const { on, at, C, dot, say, line } = q, a6 = at(6), z8 = at(8), n = z8 > 0 ? Math.max(0, Math.round(mix(9, 0, cl(z8 / 2)))) : a6 > 0 ? Math.min(9, 4 + Math.floor(a6 / .9)) : 4, s = Math.min(84, 370 / (n + 2)), X = 85, Y = 488, D = (c, r, col, h) => { const x = X + (c + .5) * s, y = Y - (r + .5) * s; if (h) { g.strokeStyle = col; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, s * .3, 0, 7); g.stroke(); } else dot(g, x, y, s * .34, col); };
            const k = on(3, 1.3); if (k <= 0) return; for (let r = 0; r <= n; r++) for (let c = 0; c <= n; c++) if ((r + c) / (2 * n + 2) < k) D(c, r, C.blue); let m = 0; const e = on(4), f = at(5); for (let i = 0; i < 2 * n + 3; i++) { const c = i <= n + 1 ? n + 1 : 2 * n + 2 - i, r = i <= n + 1 ? i : n + 1; if (i < n && f > i * .12) D(c, r, C.gold); else if (e > 0) fade(g, e, () => D(c, r, 'rgba(240,244,232,.5)', 1)); }
            fade(g, on(5), () => { say('n = ' + n, 560, 350, C.ink, 27, 'left'); const L = 560, W = 330, y = 425, lo = (n + 1) ** 2, hi = (n + 2) ** 2, v = lo + n, px = L + 20 + (v - lo) / (hi - lo) * (W - 40); line(g, L, y, L + W, y, EDGE, 2.4); dot(g, L + 20, y, 9, C.blue); dot(g, L + W - 20, y, 9, C.blue); dot(g, px, y, 10, C.gold); say(String(lo), L + 20, y + 32, C.blue, 25); say(String(hi), L + W - 20, y + 32, C.blue, 25); say(String(v), px, y - 30, C.gold, 27); }); }),
        { k: 'calc', h: 'A difference of squares', q: 'Find all positive whole numbers $x, y$ with $x^2-y^2 = 60$.', qn: 'Find all positive whole numbers x and y, where x squared minus y squared is sixty.',
          fig: [S({ t: 'cells', x: 640, y: 115, cell: 52, px: 23, rows: [['x−y', 'x+y'], ['1', '60'], ['2', '30'], ['3', '20'], ['4', '15'], ['5', '12'], ['6', '10']], cols: [['gold', 'gold']] }, 0), S({ t: 'rect', x: 638, y: 219, w: 108, h: 52, col: 'lime', lw: 4 }, 2), S({ t: 'rect', x: 638, y: 427, w: 108, h: 52, col: 'lime', lw: 4 }, 2), S(T(762, 193, 'mixed', null, 'dim', 20), 1), S(T(762, 297, 'mixed', null, 'dim', 20), 1), S(T(762, 349, 'mixed', null, 'dim', 20), 1), S(T(762, 401, 'mixed', null, 'dim', 20), 1), S(T(762, 245, '$16,\\;14$', null, 'lime', 25), 3), S(T(762, 453, '$8,\\;2$', null, 'lime', 25), 3)],
          steps: [
            { s: '$(x-y)(x+y) = 60$', why: 'a product is a list of cases', n: 'Factorise. Now it is a product, so there are only six ways to split sixty.' },
            { s: '$x-y$ and $x+y$ differ by $2y$', why: 'so both are even, or both are odd', n: 'But the two factors differ by two y, an even number. So one even and one odd is impossible. That kills four rows.' },
            { s: 'Left: $2\\cdot30$ and $6\\cdot10$', why: 'both even', n: 'Only two and thirty, and six and ten, survive.' },
            { s: '$(x, y) = (16, 14)$ and $(8, 2)$', why: 'add and halve: $x = \\tfrac{2+30}2$, $\\tfrac{6+10}2$', n: 'Add the factors and halve to get x. Sixteen and fourteen, or eight and two. And there are no others, which is the half people forget to say.' } ] },
        { k: 'q', q: 'Which of these is not a difference of two whole-number squares?', o: ['$2024$', '$2025$', '$2026$', '$2027$'], c: 2, a: '$2026 = 2\\cdot1013$',
          w: ['$2026 = 2\\cdot1013$: one factor even, one odd, always', 'Odd $N$: $1\\cdot N$ works, so $2025$ and $2027$ are fine', '$2024 = 2\\cdot1012$: both even, fine', 'Only numbers $4k+2$ fail'],
          qn: 'Which of these is not a difference of two squares: twenty twenty four, twenty twenty five, twenty twenty six, or twenty twenty seven?',
          an: "Twenty twenty six. It has just one factor two, so however you split it, one part is even and the other is odd. An odd number always works: one times itself. And a multiple of four can share out its twos." },
      ] },

      { t: 'Olympiad corner and exam practice', sub: 'Everybody finds a partner', s: [
        { k: 'tip', oly: true, h: 'What does $2025!$ leave, divided by the prime $2027$?',
          p: 'In $1\\cdot2\\cdots2026$ every number has its inverse: they cancel in pairs. Only $1$ and $2026 \\equiv -1$ pair with themselves. So $2026! \\equiv -1$ (Wilson). Divide by $2026 \\equiv -1$: $\\;2025! \\equiv 1$.',
          n: "Two thousand and twenty seven is prime. Multiply all the numbers below it. Each one has a partner, and the pair multiplies to one. So they cancel. Only the first and the last are their own partners, and the last one is minus one. So the whole product leaves minus one. That's Wilson's theorem. Now take the last factor away, and what's left is exactly one." },
        { k: 'tip', h: 'Small cases first, then no more',
          p: 'Try $n = 1, 2, 3, \\dots$ and write down what you find. Then prove there is nothing else: factors, remainders or a squeeze. Both halves carry marks.',
          n: "Exam tip. Try small numbers, and write down every solution you find. Then prove there aren't any more. Both halves carry marks." },
        { k: 'xq', ctx: 'Let $A = 7^{2026}$.', ctxn: 'Let A be seven to the power two thousand and twenty six.',
          parts: [
            { q: 'How many divisors does $A$ have?', qn: 'How many divisors does A have?', m: 1, a: ['B1 $2026+1 = 2027$'], an: 'One prime, so add one to its exponent. Two thousand and twenty seven.' },
            { q: 'Find the last two digits of $A$.', qn: 'Find the last two digits of A.', m: 3, a: ['M1 $7^4 = 2401 \\equiv 1 \\pmod{100}$', 'M1 $2026 = 4\\cdot506+2$', 'A1 $7^2 = 49$'], w: '$\\varphi(100) = 40$ also works: $2026 \\to 26$, and $7^{26} \\equiv 7^2$.', an: 'Seven to the four is two thousand four hundred and one, so a lap is only four. Two steps are left: forty nine.' },
            { q: 'Prove that $A+2$ is not a perfect square.', qn: 'Prove that A plus two is not a perfect square.', m: 3, a: ['M1 $A = (7^{1013})^2$ is a square', 'M1 The next square is $A+2\\cdot7^{1013}+1$', 'A1 $A < A+2 < A+2\\cdot7^{1013}+1$: no room for a square'], an: 'The exponent is even, so A is already a square. The next one is far more than two away. So A plus two is stuck between neighbours. Or go by four: it leaves three, and no square does.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['Exponents first: $(a+1)(b+1)\\cdots$ divisors, and squares have even exponents', 'Euclid: subtract until nothing is left', 'Reduce the base by $m$, the exponent by the lap', 'Two remainders, no shared factor: one number in each box', 'Equations: factorise, go by $4$, or squeeze'],
          at: [0, 1, 2, 3, 4],
          n: "Take the number apart, and read its exponents. For what two numbers share, keep subtracting, like Euclid. For a huge power, find the length of the lap, and throw the laps away. Two remainders point to one box. And for an equation, factorise it, look at remainders, or squeeze it between two squares. Nine hundred and sixty seven digits, and you only ever needed a few." },
      ] },
    ] });
})();
