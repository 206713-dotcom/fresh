// Number theory, topic 5: Functions of the divisors, and other whole numbers. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the number in question gold, its partner blue, answers and what comes back lime, what is thrown out or fails rose.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= a; f(); g.restore(); };
  const circ = (g, x, y, r, c, w, dash) => { g.save(); if (dash) g.setLineDash(dash); g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); g.restore(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { g.fillStyle = fill; g.fillRect(x, y, w, h); if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2.4; g.strokeRect(x, y, w, h); } };
  const plate = (g, x, y, w, h) => { g.fillStyle = 'rgba(10,25,20,.88)'; g.fillRect(x, y, w, h); };
  const gcd = (a, b) => b ? gcd(b, a % b) : a, prime = n => { if (n < 2) return false; for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; };
  // a prime of the Gaussian integers: norm prime, or on an axis at a prime 4k + 3
  const gp = (a, b) => a && b ? prime(a * a + b * b) : prime(Math.abs(a + b)) && Math.abs(a + b) % 4 === 3;
  // the rings of six beads that do not repeat: the smallest turn of each
  const RINGS = (() => { const out = []; for (let m = 0; m < 64; m++) { const t = Array.from({ length: 6 }, (_, k) => ((m << k) | (m >> (6 - k))) & 63); if (Math.min(...t) === m && new Set(t).size === 6) out.push(m); } return out; })();
  // the crossings of a grid within a square, as one path of small dots
  const dots = (R, u, r) => { let d = ''; for (let a = -R; a <= R; a++) for (let b = -R; b <= R; b++) d += `M${a * u - r} ${b * u}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`; return d; };
  const ON85 = []; for (let a = -9; a <= 9; a++) for (let b = -9; b <= 9; b++) if (a * a + b * b === 85) ON85.push([a, b]);
  const MP = new Set([2, 3, 5, 7, 13, 17, 19, 31, 61, 89, 107, 127]), EXP = Array.from({ length: 127 }, (_, i) => i + 1).filter(prime).slice(0, 30);

  BVL.add('nt-t5', {
    title: 'Divisors, and whole numbers in the plane',
    intro: 'A lecture without a single word, a recipe for perfect numbers, one small function that puts back what you took away too often, and a grid where five is no longer prime. Then a grid where six falls apart in two ways.',
    chapters: [
      { t: 'The silent lecture', sub: 'One number on two blackboards', s: [
        fx('New York, October 1903',
          "New York, October nineteen oh three. Frank Nelson Cole walks up to give a lecture, and says nothing. He writes two to the power sixty seven, works it out by hand, and takes away one. On the other board he multiplies two big numbers, digit by digit. The answers match. He sits down, still without a word. The hall, so it's told, stood up and clapped. Mersenne had called that number prime, and it isn't. How long did the factors take him? Three years of Sundays, said Cole.",
          [T(250, 190, '$2^{67}-1$', 2, 'gold', 36, 'c'), T(710, 168, '$193\\,707\\,721$', 3, 'blue', 29, 'c'), T(710, 212, '$\\times\\;761\\,838\\,257\\,287$', 3.3, 'blue', 29, 'c'), T(480, 420, 'not prime after all', 7, 'rose', 27, 'c'), T(480, 474, '"three years of Sundays"', 9, 'gold2', 27, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, N = '147 573 952 589 676 412 927'; [50, 510].forEach(x => { box(g, x, 120, 400, 232, '#10261f', '#8a6a3c', 7); box(g, x + 120, 358, 90, 7, '#8a6a3c'); });
            const a = at(2.4) / 3.2, n = Math.ceil(cl(a) * N.length), m = Math.ceil(cl(at(3.5) / 2.6) * N.length), c = at(4) > 0 ? C.lime : C.ink;
            const put = (x, i0, i1) => [[0, 15, 276], [16, 27, 318]].forEach(([p, r, y]) => { const A = Math.max(p, i0), B = Math.min(r, i1); if (B > A) { g.save(); g.textAlign = 'left'; const w = p ? 11 : 15, d = 15.2; for (let i = A; i < B; i++) if (N[i] !== ' ') q.say(N[i], x + (i - p - (w - 1) / 2) * d, y, c, 27); g.restore(); } }); put(250, 0, n); K.line(g, 560, 245, 860, 245, C.axis, 2); put(710, N.length - m, N.length);
            fade(g, on(4), () => q.say('=', 480, 292, C.lime, 44));
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Count and add all divisors of a number in one line', 'Build perfect numbers from primes', 'Undo a sum over divisors with $\\mu$', 'Write a number as two squares, in every way', 'Say where unique factorisation fails'],
          n: "Why would anybody spend three years on one number? You'll see soon. Then we'll let whole numbers spread over a plane, and something you've trusted all your life will break." },
      ] },

      { t: 'Every divisor at once', sub: 'Multiplicative functions', s: [
        fx('Twelve is a rectangle',
          "Twelve is four times three. Along the top, put the divisors of four: one, two and four. Down the side, the divisors of three: one and three. Now multiply, tile by tile. One, two, four. Three, six, twelve. That's every divisor of twelve, once each. How many? Three columns times two rows, so six. And what do they add up to? That's just the area. Seven times four, twenty eight.",
          [T(778, 200, '$\\tau(12) = 3\\times2 = 6$', 8, 'blue', 24, 'c'), T(778, 240, 'how many', 8, 'dim', 20, 'c'), T(778, 350, '$\\sigma(12) = 7\\times4 = 28$', 11, 'lime', 24, 'c'), T(778, 390, 'their sum', 11, 'dim', 20, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = 70, X0 = 96, Y0 = 165, A = [[1, 0], [2, 1], [4, 3]], B = [[1, 0], [3, 1]], sum = on(10);
            A.forEach(([a, x], i) => fade(g, on(1 + i * .25), () => { q.say(String(a), X0 + (x + a / 2) * u, Y0 - 24, C.gold, 29); K.line(g, X0 + x * u + 4, Y0 - 6, X0 + (x + a) * u - 4, Y0 - 6, C.gold, 5); }));
            B.forEach(([b, y], i) => fade(g, on(2 + i * .3), () => { q.say(String(b), X0 - 30, Y0 + (y + b / 2) * u, C.blue, 29); K.line(g, X0 - 7, Y0 + y * u + 4, X0 - 7, Y0 + (y + b) * u - 4, C.blue, 5); }));
            B.forEach(([b, y], j) => A.forEach(([a, x], i) => { const k = on(4 + j + i * .28, .6); fade(g, k, () => { g.save(); g.globalAlpha *= .35 + .4 * sum; box(g, X0 + x * u + 3, Y0 + y * u + 3, a * u - 6, b * u - 6, K.col(j ? 'blue' : 'gold')); g.restore(); g.strokeStyle = K.col(j ? 'blue' : 'gold'); g.lineWidth = 2.6; g.strokeRect(X0 + x * u + 3, Y0 + y * u + 3, a * u - 6, b * u - 6); q.say(String(a * b), X0 + (x + a / 2) * u, Y0 + (y + b / 2) * u, sum > .5 ? INK : C.ink, 34); }); }));
          }),
        { k: 'eq', h: 'Three functions, one trick',
          lines: ['f(mn) = f(m)\\,f(n) \\quad\\text{when } \\gcd(m, n) = 1', '\\tau(p^k) = k+1', '\\sigma(p^k) = 1+p+\\dots+p^k = \\frac{p^{k+1}-1}{p-1}', '\\varphi(p^k) = p^k-p^{k-1}'], box: 0, at: [1, 3, 4, 5],
          note: '$\\tau$ counts divisors, $\\sigma$ adds them, $\\varphi(n)$ counts the numbers up to $n$ with no factor in common with $n$.',
          n: "It worked because four and three share no prime. A function that splits like that is multiplicative. So you only need it on powers of a prime. Tau counts the divisors: k plus one. Sigma adds them, a geometric sum. And Euler's phi counts the numbers up to n that share no factor with n: here, throw away the multiples of p." },
        { k: 'calc', h: 'Three answers about 504', q: 'Find $\\tau(504)$, $\\sigma(504)$ and $\\varphi(504)$.', qn: 'Find tau, sigma and phi of five hundred and four.',
          fig: [...[[690, '$2^3$'], [785, '$3^2$'], [880, '$7$']].map(([x, s]) => S(T(x, 150, s, null, 'gold', 30, 'c'), 0)), S({ t: 'line', x1: 590, y1: 185, x2: 925, y2: 185, col: 'dim' }, 0), ...[[232, '$\\tau$', [4, 3, 2], 'blue', 1], [312, '$\\sigma$', [15, 13, 8], 'lime', 2], [392, '$\\varphi$', [4, 6, 6], 'rose', 3]].flatMap(([y, s, v, c, k]) => [S(T(612, y, s, null, c, 30, 'c'), k), ...v.map((n, i) => S(T(690 + 95 * i, y, String(n), null, c, 30, 'c'), k))])],
          steps: [
            { s: '$504 = 2^3\\cdot3^2\\cdot7$', why: 'prime powers first, always', n: 'Take it apart into prime powers. Two cubed, three squared, seven.' },
            { s: '$\\tau = 4\\cdot3\\cdot2 = 24$', why: 'each exponent plus one', n: 'Each exponent plus one: four times three times two, twenty four.' },
            { s: '$\\sigma = 15\\cdot13\\cdot8 = 1560$', why: '$1+2+4+8$, $\\;1+3+9$, $\\;1+7$', n: 'One plus two plus four plus eight is fifteen. One, three, nine makes thirteen. One and seven, eight. Multiply: one thousand five hundred and sixty.' },
            { s: '$\\varphi = 4\\cdot6\\cdot6 = 144$', why: '$8-4$, $\\;9-3$, $\\;7-1$', n: "Four times six times six, a hundred and forty four. And you haven't written down a single divisor." } ] },
        { k: 'tip', warn: true, h: 'Split at the primes, not anywhere', wrong: '$\\sigma(12) = \\sigma(2)\\,\\sigma(6) = 3\\cdot12 = 36$',
          p: '$2$ and $6$ share a prime, so the tiles repeat. $\\sigma(12) = \\sigma(4)\\,\\sigma(3) = 7\\cdot4 = 28$.',
          n: "Here's the slip everybody makes once. Twelve is also two times six, so sigma is three times twelve, thirty six? No. Two and six share a prime, so some divisors get counted twice. Keep the whole power of each prime together.", strikeAt: 2 },
        { k: 'q', q: 'What is $\\sigma(100)$?', qn: 'What is sigma of one hundred?',
          o: ['$9$', '$117$', '$217$', '$324$'], c: 2, a: '$\\sigma(100) = 7\\cdot31 = 217$',
          w: ['$100 = 2^2\\cdot5^2$: $(1+2+4)(1+5+25)$', '$9$ is $\\tau$: it counts them', '$117$ leaves out $100$ itself', '$324 = \\sigma(10)^2$, but $10$ and $10$ share primes'],
          an: "Two hundred and seventeen: seven times thirty one. Nine only counts them. A hundred and seventeen forgets that a hundred divides itself. And the last one is sigma of ten, squared, but ten and ten share primes." },
      ] },

      { t: 'Perfect numbers', sub: "Euclid's recipe", s: [
        fx('Lay the divisors end to end',
          "Take twenty eight, and lay its divisors end to end, all but itself. One. Two. Four. That makes seven. Here comes seven, and we're at fourteen. Here comes fourteen, and we land exactly on twenty eight. The Greeks called such a number perfect. And do you see why it works? Doubling from one gets you to one less than the next double. That was seven, and seven is prime. From there on, each piece is as long as everything before it.",
          [T(480, 458, '$1+2+4 = 2^3-1 = 7$', 9, 'gold', 29, 'c'), T(480, 145, '$28 = 1+2+4+7+14$', 7, 'lime', 31, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = 29, X = 74, P = [[1, 0, 1, 'gold'], [2, 1, 2, 'gold'], [4, 3, 3, 'gold'], [7, 7, 5, 'blue'], [14, 14, 6, 'rose']];
            box(g, X, 330, 28 * u, 46, 'rgba(10,25,20,.6)', C.axis, 2); q.say('28', X + 28 * u, 410, C.lime, 27);
            P.forEach(([n, a, k, c]) => { const e = on(k, .8); fade(g, cl(e * 2), () => { box(g, X + a * u + 2, mix(215, 264, e), n * u - 4, 56, K.col(c), INK, 1); q.say(String(n), X + (a + n / 2) * u, mix(215, 264, e) + 29, INK, n === 1 ? 24 : 29); }); });
            [[7, 4], [14, 5.5], [28, 6.5]].forEach(([n, k]) => fade(g, on(k), () => K.line(g, X + n * u, 322, X + n * u, 384, C.lime, 4)));
            fade(g, on(11), () => { [[7, 7, 'blue'], [14, 14, 'rose']].forEach(([a, n, c]) => { K.line(g, X + 4, a === 7 ? 236 : 208, X + a * u - 18, a === 7 ? 236 : 208, K.col(c), 4); K.line(g, X + a * u + 18, a === 7 ? 236 : 208, X + (a + n) * u - 4, a === 7 ? 236 : 208, K.col(c), 4); q.say('=', X + a * u, a === 7 ? 236 : 208, C.ink, 28); }); });
          }),
        { k: 'calc', h: "Euclid's theorem", q: 'Show that $n = 2^{p-1}(2^p-1)$ is perfect whenever $2^p-1$ is prime. Then find the third and fourth perfect numbers.', qn: 'Suppose that two to the p, minus one, is a prime. Multiply it by half of two to the p. Show that the result is perfect, and find the third and fourth.',
          fig: [...[[620, '$p$'], [730, '$2^p-1$'], [865, 'perfect']].map(([x, s]) => T(x, 140, s, null, 'dim', 22, 'c')), { t: 'line', x1: 590, y1: 168, x2: 925, y2: 168, col: 'dim' }, ...[[2, 3, 6, 0], [3, 7, 28, 0], [5, 31, 496, 4], [7, 127, 8128, 4]].flatMap(([p, m, n, k], i) => [[620, p, 'ink'], [730, m, 'gold'], [865, n, 'lime']].map(([x, v, c]) => S(T(x, 205 + 56 * i, String(v), null, c, 29, 'c'), k)))],
          steps: [
            { s: '$n = 2^{p-1}\\cdot q$, $\\;q = 2^p-1$ odd', why: 'no prime in common, so $\\sigma$ splits', n: 'Call the prime q. It is odd, and the other factor is a power of two, so sigma splits.' },
            { s: '$\\sigma(2^{p-1}) = 2^p-1 = q$', why: '$1+2+\\dots+2^{p-1}$', n: 'The powers of two add up to one less than the next. That is q again.' },
            { s: '$\\sigma(q) = q+1 = 2^p$', why: 'a prime has two divisors', n: 'And q is prime, so its divisors are one and q. Together, two to the p.' },
            { s: '$\\sigma(n) = q\\cdot2^p = 2n$', why: '$n$ itself is counted too', n: 'Multiply: two n. Take away n itself, and the others add up to n. Perfect.' },
            { s: '$16\\cdot31 = 496$, $\\;64\\cdot127 = 8128$', why: '$p = 5$ and $p = 7$', n: 'Five and seven give four hundred and ninety six, and eight thousand one hundred and twenty eight.' } ] },
        fx('Why Cole cared',
          "Two thousand years later, Euler proved that every even perfect number comes from this recipe. So each such prime is worth one perfect number. Here are the first thirty prime exponents. The gold ones work. Eleven doesn't: you get twenty three times eighty nine. And there's Cole's, sixty seven. So a prime exponent is not enough. In twenty twenty four a new one turned up, with over forty one million digits. An odd perfect number? Nobody has found one, and nobody can prove there isn't one.",
          [T(740, 190, '$2^{11}-1 = 23\\cdot89$', 4, 'rose', 25, 'c'), T(740, 250, '$2^{67}-1$: Cole, $1903$', 5, 'rose', 25, 'c'), T(740, 330, '$2^{136\\,279\\,841}-1$', 7, 'gold', 29, 'c'), T(740, 372, 'the largest known prime', 7.3, 'dim', 20, 'c'), T(740, 440, 'an odd one: unknown', 8, 'lime', 25, 'c')],
          (g, q) => { const { K, C, at, on } = q, s = 74; EXP.forEach((p, i) => { const x = 60 + i % 6 * s, y = 128 + Math.floor(i / 6) * s; fade(g, cl(at(2 + i * .02) / .4), () => { const hit = MP.has(p) && at(3) > i * .04, bad = (p === 11 && at(4) > 0) || (p === 67 && at(5) > 0); box(g, x, y, s - 8, s - 8, hit ? C.gold : DISC, bad ? C.rose : 'rgba(228,238,178,.3)', bad ? 5 : 1.5); q.say(String(p), x + s / 2 - 4, y + s / 2 - 3, hit ? INK : C.ink, 26); }); }); }),
      ] },

      { t: 'Take away, put back', sub: 'The Möbius function', s: [
        fx('Twelve fractions, sorted',
          "Write down one twelfth, two twelfths, and so on up to twelve. Now cancel. Two twelfths is one sixth. Three twelfths is a quarter. Sort them by the number underneath. There's a heap for every divisor of twelve. And the heap for d holds phi of d fractions, because the top shares no factor with d. One, one, two, two, two, four. Nothing got lost, so that's twelve. Gauss: add phi over the divisors of n, and you get n back.",
          [T(480, 190, '$\\sum_{d\\,\\mid\\,n}\\varphi(d) = n$', 9, 'lime', 33, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, D = [1, 2, 3, 4, 6, 12], col = ['ink', 'rose', 'green', 'blue', 'violet', 'gold'], X = D.map((_, i) => 110 + 148 * i), cnt = {}, can = on(1.2), frac = (a, b, x, y, c) => { q.say(String(a), x, y - 14, c, 23); K.line(g, x - 15, y, x + 15, y, c, 2.2); q.say(String(b), x, y + 15, c, 23); };
            fade(g, on(5), () => X.forEach((x, i) => { K.line(g, x - 58, 422, x + 58, 422, C.axis, 2.6); fade(g, on(7 - .0), () => q.say(String([1, 1, 2, 2, 2, 4][i]), x, 446, C.lime, 27)); }));
            for (let k = 1; k <= 12; k++) { const h = gcd(k, 12), d = 12 / h, j = D.indexOf(d), i = cnt[d] = (cnt[d] || 0) + 1, e = ease((at(4) - k * .09) / 1), x = mix(62 + 76 * (k - 1), X[j] + (i % 2 ? (d <= 2 ? 0 : -27) : 27), e), y = mix(160, 388 - 66 * Math.floor((i - 1) / 2), e), c = K.col(can > .5 ? col[j] : 'ink'); fade(g, cl(at(0) / .3 - k * .35), () => can > .5 ? frac(k / h, d, x, y, c) : frac(k, 12, x, y, c)); }
          }),
        fx('Throw out every square',
          "Here's a counting question. How many numbers up to a hundred have no square inside them? Throw out the multiples of four. That's twenty five. Then those of nine: eleven more. Of twenty five: four. Of forty nine: two. But look. Thirty six and seventy two went out twice, and so did one hundred. So put three back. Sixty one.",
          [T(730, 128, '$100$', 1, 'ink', 29, 'c'), T(730, 178, '$-\\,25$', 3, 'rose', 29, 'c'), T(730, 228, '$-\\,11$', 4, 'rose', 29, 'c'), T(730, 278, '$-\\,4$', 5, 'rose', 29, 'c'), T(730, 328, '$-\\,2$', 6, 'rose', 29, 'c'), T(730, 378, '$+\\,2+1$', 9, 'blue', 29, 'c'), { t: 'line', x1: 660, y1: 412, x2: 800, y2: 412, col: 'dim', at: 10 }, T(730, 450, '$61$', 10, 'lime', 40, 'c')],
          (g, q) => { const { K, C, at } = q, s = 40, sq = [[4, 2], [9, 4], [25, 5], [49, 6]]; for (let n = 1; n <= 100; n++) { const x = 90 + (n - 1) % 10 * s, y = 112 + Math.floor((n - 1) / 10) * s, h = sq.filter(([m, k]) => n % m === 0 && at(k) > n * .012).length, tw = h > 1 && at(8) > 0, good = !h && at(10) > 0; box(g, x, y, s - 4, s - 4, tw ? C.blue : h ? 'rgba(246,165,138,.3)' : good ? C.lime : DISC, h ? C.rose : 'rgba(228,238,178,.25)', h ? 2 : 1); q.say(String(n), x + s / 2 - 2, y + s / 2 - 1, tw || good ? INK : h ? C.rose : C.ink, 18); } }),
        { k: 'def', term: 'The Möbius function $\\mu$',
          text: '$\\mu(1) = 1$. $\\mu(n) = (-1)^k$ when $n$ is a product of $k$ different primes. $\\mu(n) = 0$ when the square of a prime divides $n$. It undoes a sum over divisors: if $g(n) = \\sum_{d\\mid n} f(d)$, then $f(n) = \\sum_{d\\mid n}\\mu(d)\\,g\\!\\left(\\tfrac nd\\right)$.',
          n: "That rule of take away and put back has a name: the Möbius function, mu. One prime, minus one: take away. Two different primes, plus one: put back. Three, take away again. And if a prime appears twice, nought: leave it alone. Now if g is a sum of f over the divisors, mu gets f back out of g." },
        { k: 'calc', h: 'Necklaces that do not repeat', q: 'Six beads, gold or blue, lie in a ring. Turned rings count as the same. How many rings do not repeat within one turn?', qn: 'Six beads, gold or blue, lie in a ring. Turned rings count as the same. How many rings do not repeat within one turn?',
          fig: RINGS.flatMap((m, r) => { const X = 645 + 115 * (r % 3), Y = 165 + 120 * Math.floor(r / 3); return [{ t: 'circle', x: X, y: Y, r: 34, col: 'dim', dash: [4, 6] }, ...Array.from({ length: 6 }, (_, i) => S({ t: 'circle', x: +(X + 34 * Math.sin(TAU * i / 6)).toFixed(1), y: +(Y - 34 * Math.cos(TAU * i / 6)).toFixed(1), r: 12, col: INK, fill: m >> i & 1 ? 'gold' : 'blue' }, 3))]; }),
          steps: [
            { s: 'Words of $6$ beads: $2^6 = 64$', why: 'cut each ring open', n: 'Cut a ring open and you get a word of six letters. There are sixty four of those.' },
            { s: '$2^n = \\sum_{d\\mid n}f(d)$', why: '$f(d)$: words whose shortest block has length $d$', n: 'Every word is a shortest block, repeated. The length of the block divides six. So sixty four is a sum over the divisors.' },
            { s: '$f(6) = 2^6-2^3-2^2+2^1 = 54$', why: '$\\mu(2) = \\mu(3) = -1$, $\\;\\mu(6) = 1$', n: 'Undo it with mu. Sixty four, minus eight, minus four, and put two back. Fifty four words that never repeat.' },
            { s: '$54\\div6 = 9$ rings', why: 'each ring can be cut in $6$ places', n: "Each ring can be cut in six places. So nine rings, and there they are." } ] },
        { k: 'q', q: 'What is $\\mu(60)$?', qn: 'What is mu of sixty?',
          o: ['$-1$', '$0$', '$1$', '$3$'], c: 1, a: '$\\mu(60) = 0$',
          w: ['$60 = 2^2\\cdot3\\cdot5$, and $4$ divides it', '$-1$ counts three primes and misses the square', '$1$ counts $2, 2, 3, 5$ as four primes', '$\\mu$ is only ever $-1$, $0$ or $1$'],
          an: "Nought. Sixty is four times fifteen, and that four is the square of a prime. Minus one sees three primes and misses the square." },
      ] },

      { t: 'Whole numbers in the plane', sub: 'The Gaussian integers', s: [
        fx('Five is not prime here',
          "Is five a prime? On the number line, of course. Now allow i, the square root of minus one. Then the whole numbers are the crossings of a grid: a plus b i. The norm is the distance from nought, squared: a squared plus b squared. Two minus i has norm five. Multiply it by two plus i, and it turns and stretches. Where does it land? On five. So five has come apart.",
          [T(540, 150, '$N(a+bi) = a^2+b^2$', 4, 'blue', 28), T(540, 205, '$N(zw) = N(z)\\,N(w)$', 6, 'blue', 28), T(540, 460, '$5 = (2+i)(2-i)$', 8, 'lime', 34)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 130 + 104 * x, Y = y => 316 - 104 * y, k = on(6, 2), a = mix(Math.atan2(-1, 2), 0, k), r = mix(Math.sqrt(5), 5, k);
            K.arrow(g, 60, 316, 740, 316, C.axis, 2); for (let n = 0; n <= 5; n++) { K.dot(g, X(n), Y(0), 5, n === 5 && at(8) > 0 ? C.lime : C.ink); q.say(String(n), X(n) + 13, Y(0) + 24, n === 5 && at(0) > 0 ? C.gold : C.dim, 24); }
            fade(g, on(3), () => { K.line(g, X(0), 120, X(0), 505, C.axis, 2); for (let x = 0; x <= 5; x++) for (const y of [-1, 1]) if (!(y === 1 && x > 3)) K.dot(g, X(x), Y(y), 4, C.dim); q.say('i', X(0) - 20, Y(1), C.dim, 24); q.say('−i', X(0) - 24, Y(-1), C.dim, 24); });
            fade(g, on(6), () => { K.arrow(g, X(0), Y(0), X(2), Y(1), C.gold, 3.4); q.say('2 + i', X(2) + 20, Y(1) - 24, C.gold, 26); });
            fade(g, on(5), () => { K.arrow(g, X(0), Y(0), X(2), Y(-1), C.blue, k > 0 ? 2 : 4); q.say('2 − i', X(2) + 20, Y(-1) + 26, C.blue, 26); if (k > 0) K.arrow(g, X(0), Y(0), X(r * Math.cos(a)), Y(r * Math.sin(a)), C.lime, 5); });
          }),
        fx('Dividing, with a remainder',
          "Can you divide here? Let's try seven plus three i by two minus i. The multiples of two minus i make a grid of their own, bigger and tilted. Our number isn't on it. But a corner is close by: seven plus four i. So the remainder is minus i, with norm one. You're never further from a corner than half a diagonal. So the remainder has at most half the norm. Euclid's algorithm works, and every number splits into primes in only one way.",
          [T(750, 150, '$(7+3i)-(7+4i) = -i$', 5, 'ink', 24, 'c'), T(750, 215, '$N(-i) = 1$', 5.5, 'rose', 26, 'c'), T(750, 262, '$N(2-i) = 5$', 5.8, 'blue', 26, 'c'), T(750, 355, '$N(r) \\le \\frac12 N(w)$', 7, 'lime', 30, 'c'), T(750, 425, 'so factors are unique', 8, 'lime', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = 46, X = x => 90 + u * x, Y = y => 496 - u * y; g.save(); g.beginPath(); g.rect(62, 108, 470, 394); g.clip(); for (let x = -1; x < 10; x++) for (let y = -1; y < 9; y++) K.dot(g, X(x), Y(y), 2.6, C.dim);
            const k = on(2, 1.6); if (k > 0) { g.globalAlpha = k; for (let n = -9; n <= 9; n++) { K.line(g, X(2 * n - 12), Y(-n - 24), X(2 * n + 12), Y(-n + 24), 'rgba(140,200,255,.6)', 1.8); K.line(g, X(n - 24), Y(2 * n + 12), X(n + 24), Y(2 * n - 12), 'rgba(140,200,255,.6)', 1.8); } for (let a = -12; a <= 12; a++) for (let b = -12; b <= 12; b++) K.dot(g, X(2 * a + b), Y(-a + 2 * b), 5, C.blue); } g.restore();
            fade(g, on(1), () => { K.dot(g, X(7), Y(3), 9, C.gold); plate(g, X(7) - 124, Y(3) + 6, 84, 30); q.say('7 + 3i', X(7) - 44, Y(3) + 21, C.gold, 24, 'right'); });
            fade(g, on(4), () => { circ(g, X(7), Y(4), 13, C.lime, 4); plate(g, X(7) + 16, Y(4) - 42, 84, 30); q.say('7 + 4i', X(7) + 20, Y(4) - 27, C.lime, 24, 'left'); K.arrow(g, X(7), Y(4) + 12, X(7), Y(3) - 9, C.rose, 4, 1, 11); }); fade(g, on(6), () => circ(g, X(7), Y(4), u * Math.sqrt(2.5), C.rose, 2.4, [7, 7]));
          }),
        fx('All the primes near nought',
          "Here they come: the primes of this world, from the middle outwards. A quarter turn is just multiplying by i, so four turned copies count as one prime. Now go along the line to the right. Three is there. Seven. Eleven. But no two, no five, and no thirteen. What's the rule?",
          [T(750, 175, '$1,\\; i,\\; -1,\\; -i$', 1, 'blue', 28, 'c'), T(750, 215, 'the four units', 1, 'dim', 21, 'c'), T(745, 320, 'stay prime: $3, 7, 11, \\dots$', 3, 'rose', 25, 'c'), T(745, 372, 'fall apart: $2, 5, 13, \\dots$', 6, 'gold', 25, 'c')],
          (g, q) => { const { K, C, at, on } = q, u = 15.4, X0 = 284, Y0 = 314, R = 13.2 * cl(at(0) / 5), marks = []; K.line(g, X0 - 208, Y0, X0 + 220, Y0, C.axis, 1.6); K.line(g, X0, Y0 - 206, X0, Y0 + 206, C.axis, 1.6); for (let a = -13; a <= 13; a++) for (let b = -13; b <= 13; b++) { const r = Math.hypot(a, b); if (r > 13.2 || r > R || !gp(a, b)) continue; const ax = !a || !b, hot = b === 0 && ((a === 3 && at(3) > 0) || (a === 7 && at(4) > 0) || (a === 11 && at(5) > 0)); box(g, X0 + a * u - 6.4, Y0 - b * u - 6.4, 12.8, 12.8, ax ? C.rose : C.gold); if (hot) { circ(g, X0 + a * u, Y0, 15, C.ink, 3); marks.push(a); } } marks.forEach(a => { plate(g, X0 + a * u - 17, Y0 + 20, 34, 27); q.say(String(a), X0 + a * u, Y0 + 34, C.ink, 24); }); if (R < 13.2) circ(g, X0, Y0, R * u, C.axis, 1.6); }),
        { k: 'q', q: 'Which of these is the same prime as $3+2i$, up to a unit?', qn: 'Up to a unit, which of these is the same prime as three plus two i?',
          o: ['$3-2i$', '$2+3i$', '$-2+3i$', '$6+4i$'], c: 2, a: '$i(3+2i) = -2+3i$',
          w: ['A unit only turns the number by quarter turns', '$3-2i$ is the mirror image: the other prime over $13$', '$2+3i = i(3-2i)$, a turn of the mirror image', '$6+4i$ is twice it, with norm $52$'],
          an: "Minus two plus three i. That's a quarter turn. The first is the mirror image, a different prime, and the second is that one turned. The last is twice as long." },
      ] },

      { t: 'Sums of two squares', sub: 'Which primes fall apart?', s: [
        { k: 'eq', h: 'The rule',
          lines: ['p = zw \\;\\Rightarrow\\; N(z)\\,N(w) = p^2', 'N(z) = p, \\;\\text{ so }\\; p = a^2+b^2', 'a^2+b^2 \\equiv 0, 1, 2 \\pmod 4, \\;\\text{ never } 3', 'p \\equiv 1:\\;\\; p \\mid x^2+1 = (x+i)(x-i)'], at: [0, 1, 3, 5],
          note: '$p$ falls apart exactly when $p = 2$ or $p = 4k+1$.',
          n: "If a prime p falls apart, the two norms multiply to p squared. So each is p. And p is a sum of two squares. But a square leaves nought or one when you divide by four, so two squares never leave three. That's why three, seven and eleven hold. And if p leaves one, some x squared plus one is a multiple of p. That's x plus i, times x minus i. Yet p divides neither, so p can't be prime here." },
        { k: 'q', q: 'Which prime is a sum of two squares?', qn: 'Which of these primes is a sum of two squares?',
          o: ['$43$', '$59$', '$73$', '$83$'], c: 2, a: '$73 = 64+9$',
          w: ['$73 = 4\\cdot18+1$', '$43$, $59$ and $83$ all leave $3$', 'No searching: one division by $4$ decides it'],
          an: "Seventy three: it leaves one when you divide by four. The other three all leave three, so you needn't even look." },
        { k: 'calc', h: 'In every possible way', q: 'Write $85$ as a sum of two squares in every way.', qn: 'Write eighty five as a sum of two squares, in every way there is.',
          fig: [{ t: 'art', x: 755, y: 300, paths: [{ d: dots(9, 18, 1.5), fill: 'dim', col: 'dim', w: .5 }] }, { t: 'line', x1: 590, y1: 300, x2: 920, y2: 300, col: 'dim' }, { t: 'line', x1: 755, y1: 135, x2: 755, y2: 465, col: 'dim' }, S({ t: 'circle', x: 755, y: 300, r: 18 * Math.sqrt(85), col: 'blue' }, 0), ...ON85.map(([a, b]) => S({ t: 'circle', x: 755 + 18 * a, y: 300 - 18 * b, r: 6, fill: Math.abs(a) === 7 || Math.abs(a) === 6 ? 'gold' : 'lime', col: INK }, Math.abs(a) === 7 || Math.abs(a) === 6 ? 2 : 3))],
          steps: [
            { s: 'We need $85 = N(a+bi)$', why: 'points at distance $\\sqrt{85}$', n: 'A sum of two squares is a norm. So we want the crossings on this circle.' },
            { s: '$85 = (2+i)(2-i)(4+i)(4-i)$', why: '$5 = 4+1$, $\\;17 = 16+1$', n: 'Eighty five is five times seventeen. Both fall apart.' },
            { s: '$(2+i)(4+i) = 7+6i$: $\\;49+36$', why: 'take one factor from each pair', n: 'Take one factor from each pair. Two plus i times four plus i is seven plus six i. Forty nine and thirty six.' },
            { s: '$(2+i)(4-i) = 9+2i$: $\\;81+4$', why: 'the other choice', n: 'Now swap one for its mirror image. Nine plus two i. Eighty one and four. The other choices are turns and mirror images.' } ] },
        fx('Right triangles for free',
          "One more gift. Take two plus i, and square it. The angle doubles, and the length gets squared. You land on three plus four i. Its length is five, so there's your three, four, five triangle. Square three plus two i, and you get five, twelve, thirteen. Every right triangle with whole sides comes from a square like this, or is a multiple of one.",
          [T(560, 170, '$(2+i)^2 = 3+4i$', 2, 'lime', 29), T(560, 215, '$3^2+4^2 = 5^2$', 4, 'lime', 29), T(560, 305, '$(3+2i)^2 = 5+12i$', 5, 'gold', 29), T(560, 350, '$5^2+12^2 = 13^2$', 5, 'gold', 29), T(560, 440, '$(m^2-n^2)+2mn\\,i$', 6, 'blue', 29)],
          (g, q) => {
            const { K, C, at, on } = q, u = 88, X = x => 150 + u * x, Y = y => 482 - u * y, k = on(2, 1.8), th = Math.atan2(1, 2), a = th * (1 + k), r = mix(Math.sqrt(5), 5, k); K.arrow(g, 110, 482, 510, 482, C.axis, 2); K.arrow(g, 150, 510, 150, 112, C.axis, 2); for (let x = 0; x <= 4; x++) for (let y = 0; y <= 4; y++) K.dot(g, X(x), Y(y), 3, C.dim);
            fade(g, on(1), () => { K.arrow(g, X(0), Y(0), X(2), Y(1), C.gold, 4); q.say('2 + i', X(2) + 14, Y(1) + 4, C.gold, 26, 'left'); });
            if (k > 0) { K.arrow(g, X(0), Y(0), X(r * Math.cos(a)), Y(r * Math.sin(a)), C.lime, 5); g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); g.arc(X(0), Y(0), 74, -th, 0); g.stroke(); g.strokeStyle = C.lime; g.beginPath(); g.arc(X(0), Y(0), 88, -a, -th); g.stroke(); }
            fade(g, on(3), () => q.say('3 + 4i', X(3) + 16, Y(4) + 2, C.lime, 26, 'left')); fade(g, on(4), () => { K.line(g, X(3), Y(0), X(3), Y(4) + 8, C.blue, 4); K.line(g, X(0), Y(0), X(3), Y(0), C.blue, 4); q.say('3', X(1.5), 505, C.blue, 26); q.say('4', X(3) + 18, Y(1.7), C.blue, 26); q.say('5', X(1.5) - 24, Y(2) - 14, C.lime, 28); });
          }),
      ] },

      { t: 'Where it breaks', sub: 'Six, in two different ways', s: [
        fx('Another grid',
          "Now use the square root of minus five instead of i. Another grid, with taller steps. Six is two times three. It's also one plus that root, times one minus it: one plus five. Can we break these up further? Two has norm four, so a piece would need norm two. A piece of three needs norm three. But draw those two circles. They miss every point. So nothing here can be broken up, and six has two different factorisations.",
          [T(480, 138, '$6 = 2\\cdot3 = (1+\\sqrt{-5})(1-\\sqrt{-5})$', 2, 'lime', 29, 'c'), T(715, 205, '$N(a+b\\sqrt{-5}) = a^2+5b^2$', 5, 'blue', 23, 'c'), T(715, 300, 'norm $2$: no point', 7.3, 'rose', 25, 'c'), T(715, 352, 'norm $3$: no point', 7.6, 'rose', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, u = 84, X0 = 250, Y0 = 448, h = u * Math.sqrt(5); K.line(g, 60, Y0, 900, Y0, C.axis, 2); K.line(g, X0, 190, X0, Y0, C.axis, 2);
            for (let x = -2; x <= 7; x++) for (let y = 0; y <= (x > 3 ? 0 : 1); y++) fade(g, on(1), () => K.dot(g, X0 + x * u, Y0 - y * h, 6, C.ink)); q.say('0', X0, Y0 + 26, C.dim, 23); q.say('1', X0 + u, Y0 + 26, C.dim, 23); fade(g, on(1), () => q.say('√−5', X0 - 12, Y0 - h - 24, C.dim, 23, 'right'));
            fade(g, on(2), () => { K.dot(g, X0 + 6 * u, Y0, 11, C.lime); q.say('6', X0 + 6 * u, Y0 + 28, C.lime, 26); [2, 3].forEach(x => { K.dot(g, X0 + x * u, Y0, 11, C.gold); q.say(String(x), X0 + x * u, Y0 + 28, C.gold, 26); }); }); fade(g, on(3), () => { [-1, 1].forEach(x => K.dot(g, X0 + x * u, Y0 - h, 11, C.blue)); q.say('1 + √−5', X0 + u + 20, Y0 - h - 24, C.blue, 24); });
            [[2, 7], [3, 7.3]].forEach(([n, k]) => fade(g, on(k), () => { g.save(); g.setLineDash([8, 6]); g.strokeStyle = C.rose; g.lineWidth = 3.4; g.beginPath(); g.arc(X0, Y0, u * Math.sqrt(n), Math.PI, TAU); g.stroke(); g.restore(); }));
          }),
        fx('Numbers that are not there',
          "In eighteen forty seven, Gabriel Lamé told the Paris Academy he'd proved Fermat's last theorem. He had taken unique factorisation for granted. Ernst Kummer already knew that it can fail, and he found a repair. Pretend there are hidden pieces behind the numbers. Two is the first piece, twice. Three is two others. Now swap partners. There's the second factorisation, from the same four pieces. Dedekind made them real: sets of numbers, called ideals. And their factors are always unique.",
          [Object.assign(T(290, 400, '$2$', 4, 'gold', 36, 'c'), { until: 6 }), Object.assign(T(670, 400, '$3$', 5, 'gold', 36, 'c'), { until: 6 }), T(290, 400, '$1+\\sqrt{-5}$', 6.6, 'blue', 29, 'c'), T(670, 400, '$1-\\sqrt{-5}$', 6.6, 'blue', 29, 'c'), T(480, 165, '$6$', 3, 'lime', 42, 'c'), T(480, 478, '$6 = \\mathfrak p^2\\,\\mathfrak q\\,\\mathfrak q^{\\prime}$', 7, 'lime', 29, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, k = on(6, 1.4), P = [[230, 'p', 'gold', 3, 230], [350, 'p', 'gold', 3.2, 610], [610, 'q', 'rose', 3.4, 350], [730, 'q′', 'violet', 3.6, 730]];
            P.forEach(([x, s, c, a, x2], i) => fade(g, on(a), () => { const y = 290 + (i === 1 ? -62 : i === 2 ? 62 : 0) * Math.sin(Math.PI * k), xx = mix(x, x2, k); box(g, xx - 48, y - 44, 96, 88, K.col(c), INK, 1); q.say(s, xx, y, INK, 42); }));
            [[290, 4], [670, 5]].forEach(([x, a]) => fade(g, on(a) * (k > 0 && k < 1 ? .25 : 1), () => { g.strokeStyle = k > .5 ? C.blue : C.gold; g.lineWidth = 4; g.strokeRect(x - 122, 234, 244, 112); K.line(g, 480 + (x - 480) * .12, 190, x, 228, C.axis, 2); }));
          }),
        { k: 'q', q: 'In $\\mathbb Z[\\sqrt{-5}]$, the number $2$', qn: 'In this world with the root of minus five, what can you say about two?',
          o: ['is a product of two smaller numbers', 'divides $1+\\sqrt{-5}$', 'cannot be broken up, yet divides a product without dividing either factor', 'is a unit'], c: 2, a: 'It cannot be broken up, yet it divides $(1+\\sqrt{-5})(1-\\sqrt{-5})$ and neither factor',
          w: ['A smaller factor would have norm $2$: impossible', '$\\frac{1+\\sqrt{-5}}2$ is not on the grid', 'The units are only $1$ and $-1$', 'Where factors are unique, this cannot happen'],
          an: "It can't be broken up, and yet it divides six without dividing either factor. A smaller piece would need norm two, and there's none. And half of one plus the root isn't on the grid." },
        { k: 'tip', oly: true, h: 'A square just below a cube',
          p: '$y^2+2 = x^3$ has only $25+2 = 27$. With $\\sqrt{-2}$ factors are unique: $(y+\\sqrt{-2})(y-\\sqrt{-2}) = x^3$, and the two share nothing. So $y+\\sqrt{-2} = (a+b\\sqrt{-2})^3$. Compare the roots: $1 = b(3a^2-2b^2)$, so $b = 1$, $a = \\pm1$, $y = \\pm5$.',
          n: "Fermat said that twenty five is the only square two below a cube. Use the root of minus two, where factors are unique. The left side splits into two pieces that share nothing, so each is a cube. Multiply out, and only y equal to plus or minus five survives." },
        { k: 'xq', ctx: 'In the Gaussian integers, $N(a+bi) = a^2+b^2$.', ctxn: 'Use norms in the Gaussian integers.',
          fig: [{ t: 'art', x: 776, y: 326, paths: [{ d: dots(8, 17, 1.6), fill: 'dim', col: 'dim', w: .5 }] }, { t: 'arrow', x1: 630, y1: 326, x2: 926, y2: 326, col: 'dim' }, { t: 'arrow', x1: 776, y1: 472, x2: 776, y2: 180, col: 'dim' }, { t: 'circle', x: 776, y: 326, r: 17 * Math.sqrt(50), col: 'blue' }, T(896, 490, '$\\sqrt{50}$', null, 'blue', 23, 'c')],
          parts: [
            { q: 'Write $50$ as a sum of two squares in two ways.', qn: 'Write fifty as a sum of two squares, in two ways.', m: 3,
              a: ['M1 $50 = (1+i)(1-i)(2+i)^2(2-i)^2$', 'A1 $(1+i)(2+i)^2 = -1+7i$: $\\;1+49$', 'A1 $(1+i)(2+i)(2-i) = 5+5i$: $\\;25+25$'],
              w: 'Any correct pair earns its mark, even without $i$.',
              an: 'Start with one plus i. Two plus i, twice, gives minus one plus seven i: one and forty nine. Two plus i and its mirror image give five plus five i: twenty five, twice.' },
            { q: 'Explain why $2027$ is not a sum of two squares.', qn: 'Explain why two thousand and twenty seven is not a sum of two squares.', m: 2,
              a: ['M1 A square leaves $0$ or $1$ on division by $4$', 'A1 $2027 = 4\\cdot506+3$, and two squares never leave $3$'],
              an: 'Divide by four. Squares leave nought or one, so two of them leave at most two. This number leaves three.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$\\tau$, $\\sigma$, $\\varphi$: work out each prime power, then multiply', '$2^p-1$ prime $\\;\\Rightarrow\\; 2^{p-1}(2^p-1)$ perfect', '$\\mu$ undoes a sum over divisors', '$p = a^2+b^2$ exactly when $p = 2$ or $p = 4k+1$', 'With $\\sqrt{-5}$, factors are not unique: $6 = 2\\cdot3 = (1+\\sqrt{-5})(1-\\sqrt{-5})$'],
          at: [0, 1, 2, 3, 4],
          n: "Split into prime powers, and the divisors take care of themselves. A prime one below a power of two gives a perfect number. Mu takes away and puts back. A prime is a sum of two squares unless it leaves three. And unique factors need a proof: some grids don't have them. Cole's three years of Sundays? Your phone needs less than a second." },
      ] },
    ] });
})();
