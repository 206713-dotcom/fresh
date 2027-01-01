// Number Theory, topic 1 — Divisibility and remainders. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: the first number gold, the second blue, what is left over rose, answers lime.
(function () {
  const TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 21, al }), S = (it, step) => Object.assign(it, { step });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const at = k => t - BVLCore.uAt(this, k) * this.d; d2(g, { t, at, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, K, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const INK = '#0a1914', DISC = '#17392f', EDGE = 'rgba(228,238,178,.3)';
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= Math.min(1, a); f(); g.restore(); };
  const circ = (g, x, y, r, c, w) => { g.strokeStyle = c; g.lineWidth = w || 2; g.beginPath(); g.arc(x, y, r, 0, TAU); g.stroke(); };
  const disc = (g, q, x, y, r, s, c, px) => { q.K.dot(g, x, y, r, c ? q.K.col(c) : DISC); q.say(s, x, y + 1, c ? INK : q.C.ink, px || r); };
  const ring = (n, X, Y, R) => i => [X + R * Math.sin(TAU * i / n), Y - R * Math.cos(TAU * i / n)];
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x, y, w, h); } };
  const AZ = ring(26, 760, 290, 150);

  BVL.add('nt-t1', {
    title: 'Divisibility and remainders: what is left over',
    intro: 'In a world with only even numbers, 36 breaks into primes in two ways. Why never in ours? Euclid’s machine gives the answer, and the same machine solves equations on clocks and a riddle that is over 1500 years old.',
    chapters: [
      { t: 'A world where primes go wrong', sub: '36 in two ways', s: [
        fx('Only even numbers exist',
          "Imagine you only knew the even numbers. Then you couldn't break up six, because there's no such thing as three. So in that world, six is a prime. Now take thirty six. It's six times six: two primes. Slide the dots around, and it's two times eighteen. You can't break up eighteen either, because nine doesn't exist. So there are two primes again, and they're different ones. One number, two ways. In our world that never happens, or so you've been told. Has anyone ever shown you why?",
          [T(480, 455, '$36 = 6\\times6$', 4, 'gold', 30, 'c'), T(480, 503, '$36 = 2\\times18$', 5, 'blue', 30, 'c')],
          (g, q) => {
            const { K, C, at, on } = q; for (let i = 1; i <= 19; i++) { const x = 60 + 44 * i, odd = i % 2; if (odd) fade(g, 1 - .84 * on(.4, 1.2), () => q.say(String(i), x, 130, C.dim, 23)); else { const six = i === 6 && at(2) > 0, e18 = i === 18 && at(6) > 0; if (six || e18) K.dot(g, x, 130, 20, six ? C.gold : C.blue); q.say(String(i), x, 130, six || e18 ? INK : C.ink, 23); } }
            const k = ease(at(5) / 1.8); for (let i = 0; i < 36; i++) { const a = on(3 + i * .012, .5), r = Math.floor(i / 6), c = i % 6, x = mix(480 + (c - 2.5) * 40, 480 + (i % 18 - 8.5) * 47, k), y = mix(305 + (r - 2.5) * 40, 305 + (Math.floor(i / 18) - .5) * 50, k); fade(g, a, () => K.dot(g, x, y, 13, k > .5 ? (i < 18 ? C.blue : '#5c9ad0') : r % 2 ? C.gold : '#b98f3e')); }
          }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find a greatest common divisor, fast', 'Solve $ax+by=c$ in whole numbers', 'Prove that primes break numbers up in one way only', 'Calculate on clocks, and solve equations there', 'Combine several clocks into one'],
          n: "By the end you'll be able to prove it. You need one small machine, and it's two thousand three hundred years old. The second half takes the same machine to clocks." },
      ] },

      { t: 'Euclid’s machine', sub: 'Keep cutting, and look at what is left', s: [
        fx('The longest ruler for both',
          "Here are two sticks, one thousand and seventy one long, and four hundred and sixty two. You want the longest ruler that measures both exactly. Cut the short one off the long one, as often as it goes. Twice, and a hundred and forty seven is left. Now cut that off the second stick. Three times, and twenty one is left. Cut again. It goes exactly seven times, and nothing's left. So the ruler is twenty one. It fits the first stick fifty one times, and the second twenty two times.",
          [T(905, 205, '$1071 = 2\\cdot462+147$', 3, 'ink', 24, 'r'), T(905, 285, '$462 = 3\\cdot147+21$', 5, 'ink', 24, 'r'), T(905, 385, '$147 = 7\\cdot21+0$', 7, 'ink', 24, 'r'), T(480, 480, '$\\gcd(1071, 462) = 21$', 8, 'lime', 32, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = 52, s = .797, cut = (y, len, d, n, k0, c1, c2, gap) => { for (let i = 0; i < n; i++) { const k = ease((at(k0) - i * gap) / .6); if (k <= 0) continue; fade(g, k, () => { box(g, X + i * d * s + 1.5, y - 20 - (1 - k) * 22, d * s - 3, 40, K.col(c1), null); if (d * s > 60 && at(8.6) < 0) q.say(String(d), X + (i + .5) * d * s, y + 1 - (1 - k) * 22, INK, 22); }); } const r = len - n * d; if (r) fade(g, ease((at(k0) - n * gap - .2) / .5), () => { box(g, X + n * d * s + 1.5, y - 20, r * s - 3, 40, K.col(c2), null); if (r * s > 60 && at(8.6) < 0) q.say(String(r), X + (n * d + r / 2) * s, y + 1, INK, 22); }); };
            box(g, X, 130, 1071 * s, 40, DISC, C.gold, 2.4); fade(g, 1 - on(2.4, .4), () => q.say('1071', X + 1071 * s / 2, 151, C.ink, 24)); cut(150, 1071, 462, 2, 2.5, 'blue', 'rose', .8);
            fade(g, on(.5), () => { box(g, X, 265, 462 * s, 40, DISC, C.blue, 2.4); fade(g, 1 - on(4.1, .4), () => q.say('462', X + 231 * s, 286, C.ink, 24)); }); cut(285, 462, 147, 3, 4.2, 'rose', 'lime', .5);
            fade(g, on(6), () => box(g, X, 365, 147 * s, 40, DISC, C.rose, 2.4)); cut(385, 147, 21, 7, 6.3, 'lime', 'lime', .18);
            [[150, 1071, 9], [285, 462, 9.6]].forEach(([y, n, k]) => { const m = Math.floor(cl(at(k) / 1.5) * n / 21); for (let i = 1; i <= m; i++) K.line(g, X + i * 21 * s, y - 20, X + i * 21 * s, y + 20, i * 21 < n ? '#0a1914' : 'rgba(0,0,0,0)', 1.8); if (m) K.line(g, X, y + 26, X + m * 21 * s, y + 26, C.lime, 5); });
          }),
        { k: 'eq', h: 'Why nothing gets lost',
          lines: ['a = qb+r', 'd\\mid a,\\;\\; d\\mid b \\;\\Rightarrow\\; d\\mid a-qb = r', 'd\\mid b,\\;\\; d\\mid r \\;\\Rightarrow\\; d\\mid qb+r = a', '\\gcd(a, b) = \\gcd(b, r)'], box: 3, at: [0, 1, 2, 3],
          note: 'Every two steps the number at least halves: $600$ digits take only a few thousand steps.',
          n: "Why does it work? Whatever divides a and b divides r, because r is just a minus some b's. And whatever divides b and r divides a. So the common divisors stay the same. And it's fast. Every two steps, the number at least halves. Your browser runs it every time it opens a secure page." },
        { k: 'calc', h: 'Forwards, then backwards', q: 'Find $d = \\gcd(299, 221)$, and whole numbers $x, y$ with $299x+221y = d$.',
          qn: 'Find the greatest common divisor of two hundred and ninety nine and two hundred and twenty one. Then build it from them, as x times the first plus y times the second.',
          fig: [S(T(620, 160, '$299 = 1\\cdot221+78$', null, 'ink', 25), 0), S(T(620, 225, '$221 = 2\\cdot78+65$', null, 'ink', 25), 0), S(T(620, 290, '$78 = 1\\cdot65+13$', null, 'ink', 25), 0), S(T(620, 355, '$65 = 5\\cdot13+0$', null, 'dim', 25), 0), S({ t: 'arrow', x1: 590, y1: 145, x2: 590, y2: 365, col: 'dim' }, 0), S({ t: 'arrow', x1: 905, y1: 305, x2: 905, y2: 145, col: 'lime', w: 3.4 }, 1), S(T(890, 120, 'back up', null, 'lime', 21, 'c'), 1)],
          steps: [
            { s: 'The last remainder that isn’t $0$: $\\;d = 13$', why: 'write every line down: you need them again', n: "Run the machine. Seventy eight left, then sixty five, then thirteen, then nothing. So it's thirteen. Keep those lines, because now you go back up." },
            { s: '$13 = 78-65$', why: 'the third line, turned round', n: 'The third line says that thirteen is seventy eight minus sixty five.' },
            { s: '$65 = 221-2\\cdot78$ $\\Rightarrow$ $13 = 3\\cdot78-221$', why: 'swap the smaller number out', n: 'The second line gets rid of the sixty five. One seventy eight and two more make three.' },
            { s: '$78 = 299-221$ $\\Rightarrow$ $13 = 3\\cdot299-4\\cdot221$', why: 'check: $897-884 = 13$', n: "And the first line gets rid of the seventy eight. So x is three, and y is minus four." } ] },
      ] },

      { t: 'What can you pay?', sub: 'Whole solutions of ax + by = c', s: [
        fx('Notes of 14 and 21, with change',
          "A country has only two notes, fourteen and twenty one, but every shop gives change. Hand over a twenty one, and get a fourteen back. You've paid seven. Do it again, and again. So you can pay any multiple of seven. Anything in between? No, because both notes are multiples of seven, so you can never leave them. That's Bézout's theorem. From a and b you can build exactly the multiples of their greatest common divisor.",
          [T(75, 130, 'pay $21$', 1, 'gold', 23), T(75, 168, 'get $14$ back', 1.5, 'blue', 23), T(480, 440, '$14x+21y = 7\\,(2x+3y)$', 6, 'ink', 27, 'c'), T(480, 497, '$ax+by$ gives exactly the multiples of $\\gcd(a, b)$', 8, 'lime', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = n => 68 + n * 16.8, Y = 340, P = [0]; for (let i = 0; i < 4; i++) P.push(P[P.length - 1] + 21, P[P.length - 1] + 21 - 14); const ts = [[1, 1], [1.5, 1.1], [3, .9], [3.25, .9], [3.55, .9], [3.9, .9], [4.15, .9], [4.5, .9]];
            K.line(g, 50, Y, 915, Y, C.axis, 2.4); for (let n = 0; n <= 49; n++) { const m = n % 7 === 0; K.line(g, X(n), Y - (m ? 10 : 5), X(n), Y + (m ? 10 : 5), m ? C.ink : C.dim, m ? 2.4 : 1.2); if (m) q.say(String(n), X(n), Y + 30, on(4) > .3 ? C.lime : C.ink, 23); }
            let u = 0; ts.forEach(([k, d], i) => { u = at(k) > 0 ? i + cl(at(k) / d) : u; }); const arc = (a, b, k, c) => { const h = Math.abs(b - a) * 5.4, Q = []; for (let i = 0; i <= 40; i++) { const f = i / 40 * k; Q.push([X(mix(a, b, f)), Y - 4 * h * f * (1 - f)]); } K.poly(g, Q, 1, c, 3); return Q[40]; };
            let p = [X(0), Y]; for (let i = 0; i < 8; i++) { const k = ease(u - i); if (k <= 0) break; g.save(); g.globalAlpha *= i < Math.floor(u) - 1 ? .35 : 1; p = arc(P[i], P[i + 1], k, i % 2 ? C.blue : C.gold); g.restore(); if (i % 2 && k > .95) K.dot(g, X(P[i + 1]), Y, 9, C.lime); } K.dot(g, p[0], p[1], 12, C.gold2);
            if (on(4) > 0) for (let n = 0; n <= 49; n += 7) fade(g, on(4), () => K.dot(g, X(n), Y, 9, C.lime));
          }),
        fx('Every way to pay 91',
          "So how do you pay ninety one? Every point here is a way to pay, with x fourteens across, and y twenty ones up. This line is everything worth ninety one. You want the points where it meets the grid. Two across and three up: twenty eight plus sixty three. Now trade. Three fourteens are worth two twenty ones. So go three across, two down, and you're at the next one. Below nought, you're getting change. Once you've found one solution, you have them all.",
          [T(610, 150, '$14x+21y = 91$', 2, 'gold', 27), T(610, 215, '$x = 2,\\;\\; y = 3$', 4, 'lime', 27), T(610, 285, '$3\\cdot14 = 2\\cdot21$', 6, 'rose', 27), T(610, 355, '$x = 2+3t$', 9, 'lime', 27), T(610, 398, '$y = 3-2t$', 9, 'lime', 27), T(610, 470, '$x+\\frac bd\\,t,\\; y-\\frac ad\\,t$', 9.1, 'dim', 23), T(563, 418, '$x$', 1, 'ink', 22, 'c'), T(171, 124, '$y$', 1, 'ink', 22)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 155 + 43 * x, Y = y => 418 - 50 * y; for (let x = -2; x <= 9; x++) for (let y = -1; y <= 6; y++) fade(g, on(1 + (x + y) * .03), () => K.dot(g, X(x), Y(y), 3.4, C.dim)); K.line(g, X(-2.3), Y(0), X(9.2), Y(0), C.axis, 2); K.line(g, X(0), Y(-1.4), X(0), Y(6.3), C.axis, 2); [2, 5, 8].forEach(n => q.say(String(n), X(n) + (n === 8 ? 17 : 0), Y(0) + 24, C.dim, 20)); [1, 3, 5].forEach(n => q.say(String(n), X(0) - 15, Y(n) + 17, C.dim, 20));
            const f = x => (91 - 14 * x) / 21, k = on(2, 1.4); if (k > 0) K.line(g, X(-2.3), Y(f(-2.3)), X(mix(-2.3, 9.2, k)), Y(f(mix(-2.3, 9.2, k))), C.gold, 3.4);
            fade(g, on(4), () => K.dot(g, X(2), Y(3), 11, C.lime)); const stair = (x, k0, d) => { const k = cl(at(k0) / d) * 5; if (k <= 0) return; const y = f(x), a = Math.min(k, 3), b = cl(k - 3, 0, 2); K.line(g, X(x), Y(y), X(x + a), Y(y), C.rose, 3, [7, 6]); if (b) K.line(g, X(x + 3), Y(y), X(x + 3), Y(y - b), C.rose, 3, [7, 6]); if (k >= 5) K.dot(g, X(x + 3), Y(y - 2), 11, C.lime); }; stair(2, 7, 1.8); stair(5, 8, 1.6); fade(g, on(8.6), () => { K.line(g, X(-1), Y(5), X(2), Y(5), C.rose, 3, [7, 6]); K.line(g, X(2), Y(5), X(2), Y(3), C.rose, 3, [7, 6]); K.dot(g, X(-1), Y(5), 11, C.lime); K.dot(g, X(2), Y(3), 11, C.lime); });
          }),
        { k: 'q', q: 'Which equation has a solution in whole numbers?', qn: 'Which of these has a solution in whole numbers?',
          o: ['$6x+9y = 20$', '$12x+8y = 30$', '$9x+15y = 21$', '$10x+15y = 12$'], c: 2, a: '$9x+15y = 21$: $\\;\\gcd = 3$ divides $21$',
          w: ['For instance $x = -1$, $y = 2$: $-9+30 = 21$', '$\\gcd(6, 9) = 3$, and $3\\nmid20$', '$\\gcd(12, 8) = 4$, and $4\\nmid30$: all even is not enough', '$\\gcd(10, 15) = 5$, and $5\\nmid12$'],
          an: "The third. Nine and fifteen share a three, and three divides twenty one. The second one's tempting, because everything's even. But twelve and eight share a four, and four doesn't divide thirty." },
      ] },

      { t: 'Only one way', sub: 'The fundamental theorem of arithmetic', s: [
        { k: 'eq', h: 'Euclid’s lemma: if $p$ is prime and $p\\mid ab$, then $p\\mid a$ or $p\\mid b$',
          lines: ['p\\nmid a \\;\\Rightarrow\\; \\gcd(p, a) = 1', 'px+ay = 1', 'pbx+aby = b', 'p\\mid pbx,\\;\\; p\\mid ab \\;\\Rightarrow\\; p\\mid b'], box: 3, at: [1, 2, 3, 4],
          n: "Now you can prove that primes behave. Say a prime p divides a b, but not a. Then p and a share nothing, so their greatest common divisor is one. By Bézout you can build one: p x plus a y. Multiply by b. Now p divides the first part, and it divides a b, so it divides the second. So it divides b." },
        fx('Two lists, one number',
          "Suppose one number had two lists of primes. The first prime on top divides the number, so it divides the product below. By the lemma, it divides one of those primes, so it is that prime. Cancel both. Then take the next one, and do it again. And again, until nothing's left. So the two lists were the same all along. And the even world? There, six divides two times eighteen. But it divides neither of them. The lemma fails, and the rest falls with it.",
          [T(165, 190, 'list $1$', 0, 'gold', 22, 'r'), T(165, 295, 'list $2$', 0, 'blue', 22, 'r'), T(480, 440, 'the same list, in another order', 6, 'lime', 27, 'c'), T(480, 498, 'only even numbers: $\\;6\\mid2\\times18$, but $6\\nmid2$ and $6\\nmid18$', 9, 'rose', 25, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, A = [2, 3, 3, 5, 7], B = [5, 3, 7, 2, 3], M = [3, 1, 4, 0, 2], go = [1.6, 4, 4.6, 5, 5.3], X = i => 230 + 125 * i, tile = (x, y, c, s, e) => { box(g, x - 38, y - 38, 76, 76, K.col(c), null); q.say(s, x, y + 1, INK, 36); };
            const left = n => at(go[n]) - (n ? .8 : 2.4); for (let i = 0; i < 4; i++) { q.say('×', X(i) + 62, 190, C.dim, 26); q.say('×', X(i) + 62, 295, C.dim, 26); } q.say('=', 120, 243, C.ink, 34);
            B.forEach((v, j) => { const i = M.indexOf(j), o = 1 - ease(left(i) / .5); fade(g, .16, () => box(g, X(j) - 38, 257, 76, 76, null, C.blue)); fade(g, o, () => tile(X(j), 295, 'blue', String(v))); });
            A.forEach((v, i) => { const k = ease(at(go[i]) / (i ? .7 : 1.5)), o = 1 - ease(left(i) / .5); fade(g, .16, () => box(g, X(i) - 38, 152, 76, 76, null, C.gold)); fade(g, o, () => tile(mix(X(i), X(M[i]), k), mix(190, 275, k), 'gold', String(v))); });
            fade(g, on(5.9), () => { q.say('1', 480, 190, C.gold, 40); q.say('1', 480, 295, C.blue, 40); });
          }),
        { k: 'tip', warn: true, h: 'The lemma needs a prime', wrong: 'If $6$ divides $ab$, then $6$ divides $a$ or $b$.',
          p: '$6\\mid4\\cdot9$, but $6$ divides neither: $4$ brings the $2$, and $9$ brings the $3$. It works for a prime, or for any $n$ with $\\gcd(n, a) = 1$.',
          n: "Here's the slip. People use this for six. That's wrong: six divides four times nine, but neither of them. The four brings the two, and the nine brings the three.", strikeAt: 2 },
        fx('Every divisor of 360',
          "Once you know the primes, you know every divisor. Three hundred and sixty is two cubed, times three squared, times five. A divisor takes up to three of the twos, so there are four choices. Up to two of the threes, so three choices. And the five, or no five. That makes twenty four, and you can't have missed one. Nothing below seven hundred and twenty has more.",
          [T(480, 122, '$360 = 2^3\\cdot3^2\\cdot5$', 1, 'ink', 29, 'c'), T(265, 420, 'no $5$', 4, 'dim', 22, 'c'), T(735, 420, 'times $5$', 4.4, 'blue', 22, 'c'), T(480, 458, '$(3+1)(2+1)(1+1) = 24$', 5, 'lime', 29, 'c'), T(480, 508, 'their sum: $(1+2+4+8)(1+3+9)(1+5) = 1170$', 6, 'dim', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, w = 88, h = 74; [0, 1].forEach(f => { const x0 = f ? 560 : 90; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) { const k0 = f ? 4.3 + (i + j * 4) * .05 : j ? 3 + .3 * j + i * .06 : 2 + i * .22, a = on(k0, .5), v = 2 ** i * 3 ** j * 5 ** f; fade(g, a, () => { const x = x0 + i * w, y = 322 - j * h; box(g, x + 3, y + 3 + (1 - a) * 12, w - 6, h - 6, f ? '#1b3a52' : j ? '#3b3118' : '#26402c', f ? C.blue : j ? C.gold : C.lime, 2); q.say(String(v), x + w / 2, y + h / 2 + 1 + (1 - a) * 12, C.ink, 28); }); } });
            fade(g, on(2), () => q.say('× 2', 498, 360, C.lime, 24)); fade(g, on(3), () => { K.arrow(g, 62, 380, 62, 190, C.gold, 2.6, on(3), 11); q.say('× 3', 44, 160, C.gold, 23); });
          }),
        { k: 'q', q: 'How many zeros stand at the end of $100! = 1\\cdot2\\cdot3\\cdots100$?', qn: 'Multiply all the numbers from one to a hundred. How many noughts are at the end?',
          o: ['$11$', '$20$', '$24$', '$97$'], c: 2, a: '$20+4 = 24$',
          w: ['Each zero needs a $2$ and a $5$, and fives are rare', '$20$ multiples of $5$; $25, 50, 75, 100$ give one more each', '$20$ forgets the second five in $25$', '$97$ is the number of twos; $11$ counts only the zeros you can see'],
          an: "Twenty four. Each nought needs a two and a five. There are ninety seven twos, so count the fives. Twenty multiples of five. And twenty five, fifty, seventy five and a hundred have a second one." },
        { k: 'q', q: 'Take $2\\cdot3\\cdot5\\cdot7\\cdot11\\cdot13+1 = 30031$. What do you know without dividing?', qn: 'Multiply the primes from two to thirteen, and add one. What do you know about that number without dividing?',
          o: ['It is prime', 'Every prime factor is bigger than $13$', 'It has no prime factor', 'Nothing'], c: 1, a: 'Every prime factor is bigger than $13$',
          w: ['Divided by $2, 3, 5, 7, 11$ or $13$ it leaves $1$', 'So no finite list of primes is complete: multiply, add $1$, and there is a new one', 'It need not be prime itself: $30031 = 59\\cdot509$'],
          an: "Its prime factors are all new, because dividing by any prime on the list leaves one. You can do that to any list, so the primes never end. That's Euclid too. But the number itself needn't be prime. This one is fifty nine times five hundred and nine." },
      ] },

      { t: 'Clocks', sub: 'Keep the remainder, forget the rest', s: [
        { k: 'def', term: 'Congruent modulo $n$',
          text: '$a\\equiv b \\pmod n$ means $n\\mid a-b$: both leave the same remainder. If $a\\equiv b$ and $c\\equiv d$, then $a+c\\equiv b+d$ and $ac\\equiv bd$.',
          n: "Fifteen o'clock is three o'clock. You threw away twelve, and kept what was left. Gauss turned that into a language when he was about twenty. Two numbers are congruent modulo n if they leave the same remainder. And you may swap one for the other whenever you add or multiply." },
        fx('The last digit of a giant',
          "What's the last digit of three to the power of two thousand and twenty seven? The number has nine hundred and sixty eight digits. But you only want the last, so put it on a clock with ten hours. Start at one, and keep multiplying by three. Three. Nine. Twenty seven, so seven. Twenty one, so one. Four steps, and you're round. Two thousand and twenty seven is five hundred and six full rounds, and three steps more. So it ends in seven.",
          [T(610, 150, '$3^1\\to3$', 4, 'gold', 26), T(610, 195, '$3^2\\to9$', 5, 'gold', 26), T(610, 240, '$3^3 = 27\\to7$', 6, 'gold', 26), T(610, 285, '$3^4 = 81\\to1$', 7, 'gold', 26), T(610, 365, '$2027 = 4\\cdot506+3$', 9, 'ink', 27), T(610, 430, '$3^{2027}\\equiv3^3\\equiv7$', 10, 'lime', 27)],
          (g, q) => {
            const { K, C, at, on } = q, P = ring(10, 300, 315, 165), seq = [1, 3, 9, 7, 1]; circ(g, 300, 315, 165, C.axis, 2.4); let u = 0; [4, 5, 6, 7].forEach(k => { u += ease(at(k) / .9); }); const end = at(10) > 0;
            if (end) u = ease(at(10) / .5) + ease((at(10) - .55) / .5) + ease((at(10) - 1.1) / .5); for (let i = 0; i < 4; i++) { const k = cl(u - i); if (k > 0) { const a = P(seq[i]), b = P(seq[i + 1]), L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = 32 / L; K.arrow(g, mix(a[0], b[0], f), mix(a[1], b[1], f), mix(a[0], b[0], 1 - f), mix(a[1], b[1], 1 - f), end ? C.lime : C.gold, 4, k, 15); } }
            const n = Math.floor(u + .02); for (let i = 0; i < 10; i++) { const s = seq.indexOf(i), hit = at(3) > 0 && s >= 0 && s <= n; disc(g, q, ...P(i), 27, String(i), hit ? (end && s === n && n === 3 ? 'lime' : 'gold') : null, 27); } q.say('× 3', 300, 316, C.dim, 30);
          }),
        { k: 'q', q: 'What is the remainder of $1234\\cdot5678$ divided by $9$?', qn: 'Divide one thousand two hundred and thirty four times five thousand six hundred and seventy eight by nine. What is the remainder?',
          o: ['$0$', '$1$', '$8$', 'You have to multiply it out first'], c: 2, a: '$1\\cdot8 = 8$',
          w: ['$10\\equiv1 \\pmod 9$, so a number is congruent to the sum of its digits', '$1+2+3+4 = 10\\equiv1$ and $5+6+7+8 = 26\\equiv8$', '$0$ adds the remainders, $1+8 = 9$, but this is a product'],
          an: "Eight, and you needn't multiply. On a clock with nine hours, ten is one, and so is a hundred. So a number is as good as the sum of its digits. Here you get one and eight, and their product is eight." },
      ] },

      { t: 'Equations on a clock', sub: 'When can you divide?', s: [
        fx('Which steps reach everywhere?',
          "On a clock you can add and multiply. Can you divide? Take twelve hours, and steps of five. Five, ten, three, eight, one. Keep going, and you've been everywhere before you're home. So five times something is one, and that something is the inverse of five. You can divide by five. Now take steps of four. Four, eight, home. You never get to one, so you can't divide by four. It's Bézout again. You can reach one exactly when the step and the clock share no factor.",
          [T(250, 465, '$5\\cdot5 = 25\\equiv1$', 5, 'lime', 25, 'c'), T(710, 465, '$4x\\equiv1$: never', 9, 'rose', 25, 'c'), T(510, 512, 'you can divide by $a$ when $\\gcd(a, n) = 1$', 11, 'gold', 24, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, clock = (X, st, k0, kE, N, slow, c) => { const P = ring(12, X, 280, 132), m = cl(at(k0) < 0 ? 0 : at(k0) / slow, 0, st === 5 ? 5 : N), u = st === 5 && at(4) > 0 ? 5 + cl(at(4) / 2.6) * 7 : m; circ(g, X, 280, 132, C.axis, 2); const pt = v => { const i = Math.floor(v), f = ease(v - i), a = P(i * st), b = P((i + 1) * st); return [mix(a[0], b[0], f), mix(a[1], b[1], f)]; }, Q = []; for (let i = 0; i <= Math.floor(u); i++) Q.push(P(i * st)); Q.push(pt(u)); K.poly(g, Q, 1, K.col(c), 3.2); for (let i = 0; i < 12; i++) { let hit = false; for (let j = 0; j <= u + .02; j++) if (j * st % 12 === i) hit = true; disc(g, q, ...P(i), 21, String(i), hit ? i === 1 ? 'lime' : c : null, 21); } circ(g, ...pt(Math.min(u, N)), 26, C.ink, 4); };
            clock(250, 5, 3, 4, 12, .75, 'gold'); fade(g, on(7), () => clock(710, 4, 8, 9, 3, .8, 'rose')); q.say('+5', 250, 281, C.gold, 27); fade(g, on(7), () => q.say('+4', 710, 281, C.rose, 27));
          }),
        { k: 'calc', h: 'Undo a cipher', q: 'A cipher numbers the letters $A = 0$ to $Z = 25$ and multiplies by $15$, modulo $26$. An $H$ arrives. Which letter was sent?',
          qn: 'A cipher numbers the letters from nought to twenty five, and multiplies by fifteen, modulo twenty six. An H arrives. Which letter was sent?',
          fig: [{ t: 'circle', x: 760, y: 290, r: 150, col: 'dim' }, ...Array.from({ length: 26 }, (_, i) => [{ t: 'circle', x: AZ(i)[0], y: AZ(i)[1], r: 15, fill: DISC, col: 'dim', w: 1 }, T(AZ(i)[0], AZ(i)[1], String.fromCharCode(65 + i), null, 'ink', 17, 'c')]).flat(), S({ t: 'circle', x: AZ(7)[0], y: AZ(7)[1], r: 20, col: 'gold', w: 4 }, 0), S(T(760, 270, '$H = 7$', null, 'gold', 25, 'c'), 0), S({ t: 'circle', x: AZ(23)[0], y: AZ(23)[1], r: 20, col: 'lime', w: 4 }, 3), S(T(760, 310, '$X = 23$', null, 'lime', 25, 'c'), 3)],
          steps: [
            { s: '$15x\\equiv7 \\pmod{26}$', why: '$\\gcd(15, 26) = 1$: it can be undone', n: "H is number seven, so fifteen x is seven, modulo twenty six. Fifteen and twenty six share nothing, so there's exactly one answer." },
            { s: 'Euclid: $26 = 15+11$, $\\;15 = 11+4$, $11 = 2\\cdot4+3$, $\\;4 = 3+1$', why: 'run the machine down to $1$', n: 'You need the inverse of fifteen. So run Euclid on twenty six and fifteen: eleven, four, three, one.' },
            { s: 'Back up: $\\;1 = 7\\cdot15-4\\cdot26$', why: 'on this clock $26\\equiv0$, so $15^{-1} = 7$', n: 'Go back up, and one is seven fifteens minus four twenty sixes. On this clock a twenty six is nothing. So the inverse of fifteen is seven.' },
            { s: '$x\\equiv7\\cdot7 = 49\\equiv23$: the letter $X$', why: 'check: $15\\cdot23 = 345 = 13\\cdot26+7$', n: 'Multiply both sides by seven. Forty nine, take away twenty six, is twenty three. It was an X.' } ] },
        { k: 'q', q: '$6x\\equiv6\\cdot5 \\pmod{15}$. What do you know about $x$?', qn: 'Six x is congruent to six times five, modulo fifteen. What do you know about x?',
          o: ['$x\\equiv5 \\pmod{15}$', '$x\\equiv5 \\pmod 5$', 'nothing', '$x\\equiv5 \\pmod{3}$'], c: 1, a: '$x\\equiv5 \\pmod 5$: $\\;x = 0, 5, 10$',
          w: ['$15\\mid6(x-5)$, so $5\\mid2(x-5)$, so $5\\mid x-5$', 'You may cancel $6$ only if the clock shrinks by $\\gcd(6, 15) = 3$', 'Modulo $15$ you lose $x = 0$ and $x = 10$', 'The $3$ is what you divided out, and the $5$ stays'],
          an: "Only that x is five modulo five, so nought, five or ten. Six and fifteen share a three. If you cancel the six, the clock has to shrink too, from fifteen to five. The first answer loses two of the three." },
      ] },

      { t: 'Several clocks at once', sub: 'The Chinese remainder theorem', s: [
        fx('A riddle from China',
          "Here's a riddle from a Chinese book, more than fifteen hundred years old. Count some things in threes, and two are left over. In fives, three are left over. In sevens, two again. How many are there? Each row lights up where one clock is right. Run along until all three agree. Twenty three. And then nothing, for another hundred and five.",
          [T(480, 462, '$x\\equiv23 \\pmod{105}$', 7, 'lime', 32, 'c'), T(480, 508, '$105 = 3\\cdot5\\cdot7$', 8, 'dim', 23, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = n => 122 + 27 * n, rows = [[3, 2, 'gold', 190, 1], [5, 3, 'blue', 265, 2], [7, 2, 'rose', 340, 3]], s = at(7) > 0 ? 23 : at(6) > 0 ? cl(at(6) / 3) * 23 : 0; for (let n = 0; n < 30; n += 1) if (n % 5 === 0 || (n === 23 && at(7) > 0)) q.say(String(n), X(n), 130, n === 23 && at(7) > 0 ? C.lime : C.dim, n === 23 && at(7) > 0 ? 30 : 20);
            rows.forEach(([m, r, c, y, k]) => { fade(g, on(k), () => { q.say('÷ ' + m, 62, y - 9, K.col(c), 26); q.say(r + ' left', 62, y + 17, C.dim, 19); }); for (let n = 0; n < 30; n++) fade(g, on(.2, 1), () => { const hit = n % m === r, lit = hit && at(k + .3) > n * .03; K.dot(g, X(n), y, lit ? 11 : 5, lit ? K.col(c) : 'rgba(159,179,164,.5)'); }); });
            fade(g, on(6), () => { g.strokeStyle = at(7) > 0 ? C.lime : C.ink; g.lineWidth = 4; g.strokeRect(X(s) - 16, 158, 32, 214); });
          }),
        { k: 'def', term: 'The Chinese remainder theorem',
          text: 'If $\\gcd(m, n) = 1$, then $x\\equiv a \\pmod m$ and $x\\equiv b \\pmod n$ have exactly one common solution modulo $mn$. By hand: put $x = a+mt$ into the second one, and find $t$.',
          n: "That always works. If two clocks share no factor, each pair of remainders belongs to exactly one number on the big clock. Here, both three and seven say two. So x is two, plus twenty one t. On the five clock that's two plus t, and it should be three. So t is one. Twenty three." },
        fx('The square roots of 1',
          "On a clock with thirty five hours, which numbers square to one? Write every number at its remainders, down for five, and across for seven. They fill the board, one in each square. Now, five and seven are primes. So on each of those clocks, only one and minus one square to one. That's two rows and two columns. They cross in four places. One and thirty four, which is minus one. But also six, and twenty nine. Six squared is thirty six. One has four square roots here!",
          [T(340, 120, 'modulo $7$', 1, 'blue', 22, 'c'), T(92, 157, 'mod $5$', 1, 'gold', 22, 'r'), T(600, 165, '$x\\equiv\\pm1 \\pmod 5$', 4, 'gold', 25), T(600, 212, '$x\\equiv\\pm1 \\pmod 7$', 4.5, 'blue', 25), T(600, 290, '$2\\cdot2 = 4$ roots', 6, 'lime', 27), T(600, 345, '$1,\\; 34,\\; 6,\\; 29$', 8, 'lime', 27), T(600, 410, '$6^2 = 36\\equiv1$', 9, 'ink', 25)],
          (g, q) => {
            const { K, C, at, on } = q, x0 = 130, y0 = 175, s = 60; for (let c = 0; c < 7; c++) q.say(String(c), x0 + (c + .5) * s, 156, at(5) > 0 && (c === 1 || c === 6) ? C.blue : C.dim, 22); for (let r = 0; r < 5; r++) q.say(String(r), x0 - 22, y0 + (r + .5) * s, at(5) > 0 && (r === 1 || r === 4) ? C.gold : C.dim, 22);
            const n = at(1.2) < 0 ? -1 : Math.floor(at(1.2) / 4.2 * 35), h = on(5), good = on(6.4); for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { let v = 0; while (v % 5 !== r || v % 7 !== c) v++; const x = x0 + c * s, y = y0 + r * s, R = r === 1 || r === 4, D = c === 1 || c === 6, win = R && D; box(g, x + 2, y + 2, s - 4, s - 4, DISC, EDGE, 1.2); fade(g, h * .32, () => { if (R) box(g, x + 2, y + 2, s - 4, s - 4, C.gold); if (D) box(g, x + 2, y + 2, s - 4, s - 4, C.blue); }); if (win) fade(g, good, () => box(g, x + 2, y + 2, s - 4, s - 4, C.lime)); if (v <= n) q.say(String(v), x + s / 2, y + s / 2 + 1, win && good > .5 ? INK : C.ink, 25); if (v === n && n < 34) box(g, x + 2, y + 2, s - 4, s - 4, null, C.ink, 4); }
          }),
        { k: 'tip', more: true, h: 'A strange root breaks a number',
          p: '$27^2 = 729 = 8\\cdot91+1$, so $91$ divides $27^2-1 = 26\\cdot28$, but neither factor. Then $\\gcd(26, 91) = 13$ and $\\gcd(28, 91) = 7$: $\\;91 = 7\\cdot13$.',
          n: "What's it good for? Say you can't split ninety one, but you notice that twenty seven squared is one there. Then ninety one divides twenty six times twenty eight, but neither of them. So it shares something with each, and Euclid finds it: thirteen, and seven. That's how large numbers get factored today: hunt for a strange root of one." },
        { k: 'calc', h: 'Numbers that survive squaring', q: '$76^2 = 5776$ ends in $76$ again. Find every three-digit ending that survives squaring like that.',
          qn: 'Seventy six squared is five thousand seven hundred and seventy six. It ends in seventy six again. Which three digit endings survive squaring like that?',
          fig: [S({ t: 'boxes', px: 21, list: [{ x: 660, y: 150, w: 130, h: 58, s: '0 mod 8', col: 'gold' }, { x: 850, y: 150, w: 130, h: 58, s: '1 mod 8', col: 'gold' }] }, 1), S({ t: 'boxes', px: 21, list: [{ x: 660, y: 245, w: 150, h: 58, s: '0 mod 125', col: 'blue' }, { x: 850, y: 245, w: 150, h: 58, s: '1 mod 125', col: 'blue' }] }, 1), S(T(660, 320, '$000$', null, 'dim', 30, 'c'), 2), S(T(850, 320, '$001$', null, 'dim', 30, 'c'), 2), S({ t: 'line', x1: 695, y1: 182, x2: 815, y2: 213, col: 'lime', w: 3 }, 3), S({ t: 'line', x1: 815, y1: 182, x2: 695, y2: 213, col: 'rose', w: 3 }, 3), S(T(850, 385, '$376$', null, 'lime', 34, 'c'), 3), S(T(660, 385, '$625$', null, 'rose', 34, 'c'), 3), S(T(755, 440, '$625^2 = 390\\,625$', null, 'rose', 25, 'c'), 3), S(T(755, 482, '$376^2 = 141\\,376$', null, 'lime', 25, 'c'), 3)],
          steps: [
            { s: '$x^2\\equiv x \\pmod{1000}$, so $\\;1000\\mid x(x-1)$', why: 'the last three digits are the remainder modulo $1000$', n: 'Look at remainders modulo a thousand. You want a thousand to divide x squared minus x, and that is x times x minus one.' },
            { s: '$1000 = 8\\cdot125$: $\\;x\\equiv0$ or $1$ on both clocks', why: '$x$ and $x-1$ share no factor', n: "Split the clock into eight and a hundred and twenty five. Neighbours share no factor. So the eight must go into one of them completely, and so must the hundred and twenty five." },
            { s: 'Both $0$: $\\;000$. Both $1$: $\\;001$', why: 'the two dull ones', n: 'Nought on both clocks is nought, and one on both is one. Those are dull.' },
            { s: 'Mixed: $\\;376$ and $625$', why: '$376 = 3\\cdot125+1 = 47\\cdot8$; $625$ is the other way round', n: 'The mixed ones are the surprise. Three hundred and seventy six, and six hundred and twenty five. Square them on your phone. There are no others.' } ] },
      ] },

      { t: 'Put it to work', sub: 'One exam question, and the whole story', s: [
        { k: 'xq', ctx: 'A choir stands in rows of $7$, and $2$ singers are left over. In rows of $11$, $5$ are left over.', ctxn: 'A choir stands in rows of seven, and two singers are left over. In rows of eleven, five are left over.',
          parts: [
            { q: 'There are between $80$ and $150$ singers. How many?', qn: 'There are between eighty and a hundred and fifty singers. How many?', m: 4,
              a: ['M1 $x = 2+7t$, so $7t\\equiv3 \\pmod{11}$', 'M1 $7\\cdot8 = 56\\equiv1$, so $7^{-1}\\equiv8$', 'A1 $t\\equiv24\\equiv2$, so $x\\equiv16 \\pmod{77}$', 'A1 $16+77 = 93$'], w: 'Stopping at $16$ loses the last mark: the answer is a whole class modulo $77$.',
              an: 'Put x equal to two plus seven t. Then seven t is three. Seven eights are fifty six, which is one, so t is eight times three. That is two. So x is sixteen, and then every seventy seven. There are ninety three.' },
            { q: 'Show that $24$ divides $p^2-1$ for every prime $p>3$.', qn: 'Show that twenty four divides p squared minus one, for every prime p above three.', m: 3,
              a: ['B1 $p\\equiv\\pm1 \\pmod 3$, so $p^2\\equiv1 \\pmod 3$', 'B1 $p$ is odd: $1, 9, 25, 49\\equiv1 \\pmod 8$', 'A1 $3$ and $8$ share no factor, so $24\\mid p^2-1$'],
              an: "Split twenty four into three and eight. Such a prime isn't a multiple of three, so its square is one there. It's odd, and every odd number squares to one on a clock with eight hours. Three and eight share no factor, so you're done." } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$\\gcd(a, b) = \\gcd(b, r)$: cut, and keep what is left', '$ax+by = c$ works exactly when $\\gcd(a, b)\\mid c$', '$p\\mid ab$ gives $p\\mid a$ or $p\\mid b$: one way only', 'On a clock, divide by $a$ only if $\\gcd(a, n) = 1$', 'Clocks with no common factor make one big clock'],
          at: [0, 1, 2, 3, 4],
          n: "Euclid's machine keeps the remainder, and never loses a common divisor. Run it backwards, and you know what you can build from two numbers. That gives Euclid's lemma, so primes break a number up in one way only. It also lets you divide on a clock. And clocks that share no factor make one big clock. The lectures add how common primes are, and why the thirteenth is so often a Friday. So can you prove it now? You needed a one, and the even world hasn't got one." },
      ] },
    ] });
})();
