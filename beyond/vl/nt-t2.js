// Number Theory, topic 2 — Powers. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: numbers and bases gold, a partner or the public side blue, secrets and misses rose, answers lime.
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
  const pw = (a, k, n) => { let r = 1; for (a %= n; k; k >>= 1) { if (k & 1) r = r * a % n; a = a * a % n; } return r; };
  // the picture that is scrambled: 33 by 33 squares
  const PIC = Array.from({ length: 33 }, (_, j) => Array.from({ length: 33 }, (_, i) => { const x = i - 16, y = j - 16, r = Math.hypot(x, y); if (r > 14.6) return (i + j) % 8 < 4 ? '#1f5a63' : '#2b7480'; if (Math.hypot(x + 5, y + 4) < 2.3 || Math.hypot(x - 5, y + 4) < 2.3) return '#142a24'; if (r > 7 && r < 9.7 && y > 2.5) return '#c2503f'; return r > 13 ? '#b98f3e' : '#e8bd62'; }));
  const CUBE = Array.from({ length: 33 }, (_, i) => pw(i, 3, 33));
  const TWO = Array.from({ length: 12 }, (_, k) => pw(2, k, 91));                       // 1, 2, 4, … on a clock with 91 hours: 12 steps
  const PR = [5, 13, 17, 29, 37, 41, 3, 7, 11, 19, 23, 31, 43];                          // primes 1 mod 4 first, then 3 mod 4
  const isSq = (a, p) => pw(a % p, (p - 1) / 2, p) === 1;
  const RUN = [3, 5, 7, 11, 13, 17, 19, 23, 29];

  BVL.add('nt-t2', {
    title: 'Powers: a lock that everyone may close',
    intro: 'Cube every number and a picture turns to dust. Raise to the seventh power and it is back. Fermat, Euler and the lock on your browser, and then a law about squares that Gauss called golden.',
    chapters: [
      { t: 'The picture that comes back', sub: 'Scrambled by cubing', s: [
        fx('Cube it, and it’s gone',
          "Here's a picture, thirty three squares across and thirty three down. Take the number of each column, cube it, and keep the remainder after thirty three. That's its new place. Do the same with the rows. Nothing left to see. Now raise every place to the power of seven, and keep the remainder again. And it's back. So I can tell the whole world how to scramble: cube it. The way back is another number. Could they work out the seven from the three? With a big enough clock, nobody knows how.",
          [T(40, 190, '$x\\to x^3$', 1, 'gold', 31), T(40, 240, 'modulo $33$', 1.4, 'dim', 23), T(920, 190, '$x\\to x^7$', 5, 'lime', 31, 'r'), T(920, 240, 'modulo $33$', 5.4, 'dim', 23, 'r'), T(480, 507, 'public: $33$ and $3$. Secret: $7$', 7, 'ink', 24, 'c')],
          (g, q) => { const { at } = q, s = 11, x0 = 298, y0 = 105; for (let j = 0; j < 33; j++) for (let i = 0; i < 33; i++) { const a = ease((at(1.2) - i * .03) / 1.8), b = ease((at(3) - j * .02) / 1.4), c = ease((at(5) - (i + j) * .012) / 2), X = mix(mix(i, CUBE[i], a), i, c), Y = mix(mix(j, CUBE[j], b), j, c); g.fillStyle = PIC[j][i]; g.fillRect(x0 + X * s, y0 + Y * s, s - .6, s - .6); } }),
        { k: 'pts', h: 'By the end of this lesson you can',
          p: ['Find huge powers on a clock', 'Show that a number is not prime without a factor', 'Lock and unlock a message with RSA', 'Decide which numbers are squares'],
          n: "By the end you'll know where the seven comes from, and why it stays secret. You'll prove that a number isn't prime without finding a factor. And you'll meet a law about squares that makes no sense at first sight." },
      ] },

      { t: 'Fermat’s little theorem', sub: 'The same numbers in another order', s: [
        fx('Multiply everybody by 3',
          "Take a clock with seven hours, and all its numbers except nought. Multiply every one by three. One goes to three. Two goes to six. Three would be nine, so that's two. And so on. Could two of them land in one place? No, because seven is prime, so you can divide by three again. And nobody lands on nought. So it's the same six numbers, only in another order.",
          [T(480, 464, '$\\{3, 6, 2, 5, 1, 4\\} = \\{1, 2, 3, 4, 5, 6\\}$', 7, 'lime', 29, 'c'), T(480, 508, 'modulo $7$', 7.3, 'dim', 22, 'c')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 130 + 140 * (i - 1), ks = [2, 3, 4, 5, 5.3, 5.6]; for (let i = 1; i <= 6; i++) { g.save(); g.setLineDash([5, 6]); circ(g, X(i), 375, 30, C.dim, 2); g.restore(); q.say(String(i), X(i), 420, C.dim, 20); }
            for (let i = 1; i <= 6; i++) { const k = ease(at(ks[i - 1]) / .9), a = X(i), b = X(i * 3 % 7), y = mix(160, 375, k); if (k > 0) K.arrow(g, a, 192, mix(a, b, k), mix(192, 341, k), 'rgba(232,189,98,.55)', 2.6, 1, 12); disc(g, q, a, 160, 30, String(i), 'gold', 29); if (k > 0) disc(g, q, mix(a, b, k), y, 30, k > .9 ? String(i * 3 % 7) : String(i * 3), k > .9 ? 'lime' : 'blue', 27); } fade(g, on(1), () => q.say('× 3', 56, 268, C.gold, 29));
          }),
        { k: 'eq', h: 'Now multiply them all together',
          lines: ['(3\\cdot1)(3\\cdot2)\\cdots(3\\cdot6)\\equiv1\\cdot2\\cdots6 \\pmod 7', '3^6\\cdot6!\\equiv6!', '3^6\\equiv1', 'a^{p-1}\\equiv1 \\pmod p \\quad\\text{for } p\\nmid a'], box: 3, at: [0, 1, 2, 3],
          n: "The same numbers have the same product. On the left you get six threes, times six factorial. On the right, just six factorial. Cancel that, and three to the power of six is one. Nothing was special about three or seven. For any prime p, and any a that it doesn't divide, a to the power of p minus one is one. That's Fermat's little theorem." },
        { k: 'tip', warn: true, h: 'Exponents live on another clock', wrong: '$8\\equiv1 \\pmod 7$, so $2^8\\equiv2^1$.',
          p: '$2^8 = 256\\equiv4$, and $2^1 = 2$. Modulo a prime $p$, reduce the exponent modulo $p-1$: $\\;8\\equiv2 \\pmod 6$, so $2^8\\equiv2^2$.',
          n: "Watch the exponent. Eight is one modulo seven, so is two to the eight the same as two? It's not. It's four. Powers come round every p minus one steps, so the exponent lives on a clock with six hours.", strikeAt: 2 },
        { k: 'q', q: 'Find $3^{100}$ modulo $7$.', qn: 'What is three to the power of a hundred, modulo seven?',
          o: ['$1$', '$2$', '$4$', '$5$'], c: 2, a: '$3^{100}\\equiv3^4 = 81\\equiv4$',
          w: ['$3^6\\equiv1$ and $100 = 16\\cdot6+4$', '$2$ comes from reducing $100$ modulo $7$: $3^2 = 9\\equiv2$', '$1$ would need an exponent that $6$ divides'],
          an: "Four. Three to the six is one, and a hundred is sixteen sixes and four. So it's three to the four, eighty one, which is four. If you got two, you reduced the hundred modulo seven instead of six." },
      ] },

      { t: 'Clocks that aren’t prime', sub: 'Euler’s phi', s: [
        fx('Who shares nothing with 36?',
          "Most clocks aren't prime. Take thirty six hours. The shuffle only works with numbers that share no factor with it. So drop the multiples of two. Half of them go. Then the multiples of three: a third of what's left. Twelve remain. That count is called phi of thirty six. Multiply those twelve by one of them, and they only change places. So now a to the power of phi of n is one. That's Euler's theorem.",
          [T(480, 385, '$\\varphi(36) = 36\\cdot\\tfrac12\\cdot\\tfrac23 = 12$', 7, 'gold', 30, 'c'), T(480, 440, '$a^{\\varphi(n)}\\equiv1 \\pmod n$ when $\\gcd(a, n) = 1$', 9, 'lime', 27, 'c'), T(480, 498, '$\\varphi(p) = p-1 \\qquad \\varphi(pq) = (p-1)(q-1)$', 9.4, 'ink', 25, 'c')],
          (g, q) => { const { K, C, at, on } = q; for (let n = 1; n <= 36; n++) { const c = (n - 1) % 12, r = Math.floor((n - 1) / 12), x = 95 + 70 * c, y = 145 + 75 * r, k = n % 2 === 0 ? ease((at(3) - c * .05 - r * .1) / .8) : n % 3 === 0 ? ease((at(5) - c * .05 - r * .1) / .8) : 0, a = on(1 + n * .015, .5), w = on(6); fade(g, a * (1 - k * .86), () => disc(g, q, x, y + k * 6, mix(28, 20, k), String(n), k > .5 ? null : w > .5 && k === 0 ? 'lime' : 'gold', mix(25, 18, k))); } }),
        { k: 'calc', h: 'Two digits of a giant', q: 'Find the last two digits of $3^{2027}$.', qn: 'Find the last two digits of three to the power of two thousand and twenty seven.',
          fig: [S({ t: 'boxes', px: 27, list: [{ x: 660, y: 165, w: 120, h: 62, s: '43', col: 'gold' }, { x: 660, y: 290, w: 120, h: 62, s: '49', col: 'gold' }, { x: 660, y: 415, w: 120, h: 62, s: '1', col: 'lime' }], links: [{ a: 0, b: 1, s: 'square', col: 'dim' }, { a: 1, b: 2, s: 'square', col: 'dim' }] }, 3), S(T(745, 165, '$3^5 = 243$', null, 'ink', 24), 3), S(T(745, 290, '$43^2 = 1849$', null, 'ink', 24), 3), S(T(745, 415, '$49^2 = 2401$', null, 'ink', 24), 3)],
          steps: [
            { s: 'The last two digits: work modulo $100$', why: '$\\gcd(3, 100) = 1$, so Euler applies', n: 'Two digits means a clock with a hundred hours. Three shares nothing with a hundred, so you can use Euler.' },
            { s: '$\\varphi(100) = 100\\cdot\\frac12\\cdot\\frac45 = 40$', why: 'the primes in $100$ are $2$ and $5$', n: 'Phi of a hundred: half of it goes for two, and then a fifth for five. Forty.' },
            { s: '$2027 = 50\\cdot40+27$: $\\;3^{27}$', why: 'forty threes make $1$', n: 'So every forty threes are one. Fifty forties go, and twenty seven are left.' },
            { s: '$3^{20}\\equiv1$ already, so $3^7 = 2187\\equiv87$', why: '$3^5\\equiv43$, $3^{10}\\equiv49$, $3^{20}\\equiv1$', n: "You could stop there and multiply. But square step by step, and you'll notice that three to the twenty is already one. So seven threes are left, and it ends in eighty seven. Euler promises that you're home after phi steps. You may be home sooner." } ] },
      ] },

      { t: 'Not prime, and no factor', sub: 'Fermat as a lie detector', s: [
        fx('Is 91 prime?',
          "Is ninety one prime? If it were, two to the power of ninety would have to be one. So keep doubling, on a clock with ninety one hours. After twelve doublings you're back at one. Ninety is seven rounds, and six more. So you stop at sixty four. That's not one. So ninety one isn't prime, and you never saw a factor. For numbers with hundreds of digits this takes a moment, and finding a factor could take longer than the universe has been there.",
          [T(600, 160, 'prime: $\\;2^{90}\\equiv1$', 1, 'ink', 27), T(600, 225, '$2^{12} = 4096\\equiv1$', 3, 'gold', 27), T(600, 290, '$90 = 7\\cdot12+6$', 4, 'ink', 27), T(600, 355, '$2^{90}\\equiv2^6 = 64$', 5, 'rose', 27), T(600, 420, '$91$ is not prime', 7, 'lime', 27)],
          (g, q) => {
            const { K, C, at } = q, P = ring(12, 300, 315, 168); let k = 0; if (at(2) > 0) k = 12 * cl(at(2) / 4.4); if (at(4) > 0) k = 12 + 78 * ease(at(4) / 4.2); k = Math.min(90, k); circ(g, 300, 315, 168, C.axis, 2.4); const n = Math.floor(k + .001), done = n >= 90; for (let i = 0; i < 12; i++) { const hit = i <= n, here = i === n % 12; disc(g, q, ...P(i), 29, String(TWO[i]), done && here ? 'rose' : hit ? 'gold' : null, 25); } const p = P(k % 12); circ(g, p[0], p[1], 36, C.ink, 4.5); q.say('step', 300, 280, C.dim, 22); q.say(String(n), 300, 325, done ? C.rose : C.ink, 52);
          }),
        { k: 'q', q: '$3^{90}\\equiv1 \\pmod{91}$. What does this tell you about $91$?', qn: 'Three to the power of ninety is one, modulo ninety one. What does this tell you about ninety one?',
          o: ['It is prime', 'It is probably prime, so $2^{90}$ was wrong', 'Nothing certain', '$3$ divides it'], c: 2, a: 'Nothing certain: the test works one way only',
          w: ['Prime $\\Rightarrow$ always $1$. Not $1$ $\\Rightarrow$ not prime. But $1$ proves nothing', '$561 = 3\\cdot11\\cdot17$ passes for every $a$ that shares no factor with it', 'Better tests (Miller–Rabin) also watch the square roots of $1$ on the way'],
          an: "Nothing certain. Primes always give one, but some other numbers do as well. Three simply lies here, and two told the truth. Five hundred and sixty one even passes for every base that shares no factor with it. So modern tests also watch the square roots of one on the way." },
      ] },

      { t: 'A lock for strangers', sub: 'RSA and Diffie–Hellman', s: [
        { k: 'eq', h: 'Making the two keys',
          lines: ['n = pq, \\qquad \\varphi = (p-1)(q-1)', 'ed\\equiv1 \\pmod\\varphi', 'm^{ed} = m\\cdot(m^{\\varphi})^k\\equiv m \\pmod n'], box: 2, at: [0, 2, 4],
          note: 'The picture: $33 = 3\\cdot11$, $\\varphi = 2\\cdot10 = 20$, and $3\\cdot7 = 21\\equiv1$.',
          n: "Here's the lock. Take two large primes, and multiply them to get n. Then phi is p minus one times q minus one. Choose e, and let Euclid find its inverse d on the clock of phi. Now raise a message to the e, and then to the d. All the full rounds of phi are one, so the message comes back. And that's the seven. Thirty three is three times eleven, so phi is twenty, and three sevens are one more than that." },
        { k: 'draw', h: 'Everybody hears it',
          n: "Ben makes the keys, and shouts n and e across the room. Anna raises her message to the e, and sends it. Everyone sees it go. Only Ben has d, so only Ben gets the message back. Could a listener find d? They'd need phi, and so p and q. Multiplying two primes takes no time. But nobody knows a fast way to split a number with six hundred digits.",
          items: [{ t: 'person', x: 110, y: 190, s: 1.1, col: 'gold', s1: 'Anna', at: 0 }, { t: 'person', x: 850, y: 190, s: 1.1, col: 'blue', s1: 'Ben', at: 0 }, T(850, 320, 'secret: $d$', 0.5, 'rose', 24, 'c'), { t: 'arrow', x1: 770, y1: 150, x2: 195, y2: 150, col: 'blue', w: 2.6, at: 0.5 }, T(480, 125, '$n$ and $e$', 0.7, 'blue', 27, 'c'), T(110, 320, '$c = m^e$', 1, 'gold', 27, 'c'), { t: 'line', x1: 195, y1: 235, x2: 765, y2: 235, col: 'dim', dash: [6, 8], at: 1 }, { t: 'circle', x: '200+560*(t/3.4-floor(t/3.4))', y: 235, r: 22, fill: 'gold', col: 'gold', at: 1.6 }, T(480, 275, '$c$', 1.6, 'gold', 27, 'c'), T(850, 365, '$c^d = m$', 3, 'lime', 27, 'c'), { t: 'person', x: 480, y: 360, s: 0.9, col: 'dim', face: 'sad', s1: 'a listener', at: 2 }, T(560, 400, 'knows $n, e, c$', 2, 'dim', 22), T(480, 503, '$p, q \\to n$: a moment. $\\;\\;n\\to p, q$: nobody knows how', 6, 'rose', 25, 'c')] },
        { k: 'calc', h: 'A toy lock', q: 'Take $p = 5$, $q = 17$, $e = 3$. Lock the message $m = 9$, and unlock it again.', qn: 'Take the primes five and seventeen, and e equal to three. Lock the message nine, and unlock it again.',
          fig: [S({ t: 'boxes', px: 24, list: [{ x: 645, y: 165, w: 120, h: 64, s: '9', col: 'gold' }, { x: 870, y: 165, w: 120, h: 64, s: '49', col: 'rose' }], links: [{ a: 0, b: 1, s: 'cube', col: 'gold' }] }, 1), S({ t: 'boxes', px: 24, list: [{ x: 870, y: 335, w: 120, h: 64, s: '49', col: 'rose' }, { x: 645, y: 335, w: 120, h: 64, s: '9', col: 'lime' }], links: [{ a: 0, b: 1, s: 'power 43', col: 'lime' }] }, 3), S(T(757, 250, 'everything modulo $85$', null, 'dim', 21, 'c'), 1)],
          steps: [
            { s: '$n = 85$, $\\;\\varphi = 4\\cdot16 = 64$, $\\;d = 43$', why: '$3\\cdot43 = 129 = 2\\cdot64+1$', n: 'n is eighty five, and phi is four times sixteen, sixty four. The inverse of three is forty three, because three times forty three is two sixty fours and one.' },
            { s: 'Lock: $\\;9^3 = 729 = 8\\cdot85+49$', why: '$c = m^e$', n: 'To lock, cube it. Seven hundred and twenty nine leaves forty nine. That is what you send.' },
            { s: 'Square: $\\;49^2\\equiv21$, $\\;49^4\\equiv16$, $\\;49^8\\equiv1$', why: '$441\\equiv16$ and $256 = 3\\cdot85+1$', n: 'To unlock, you need the power of forty three. Keep squaring. Twenty one, then sixteen, then one. That was lucky.' },
            { s: '$43 = 40+2+1$: $\\;49^{43}\\equiv21\\cdot49 = 1029\\equiv9$', why: '$49^{40} = (49^8)^5\\equiv1$', n: 'Forty of the forty three disappear. What is left is twenty one times forty nine, and that leaves nine. There is your message.' } ] },
        fx('A secret, agreed in public',
          "There's another way, by Diffie and Hellman. Everyone knows the clock, twenty nine, and the number two. Anna has a secret, five, and sends two to the five, which is three. Ben's secret is twelve, and he sends two to the twelve, which is seven. Now each raises what arrived to their own secret. Both get sixteen. That's two to the power of five times twelve, either way. A listener saw three and seven, and would have to find the exponents. Nobody knows a fast way to do that either.",
          [{ t: 'person', x: 120, y: 190, s: 1.1, col: 'gold', s1: 'Anna', at: 0 }, { t: 'person', x: 840, y: 190, s: 1.1, col: 'blue', s1: 'Ben', at: 0 }, T(480, 130, 'modulo $29$, $\\;g = 2$', 1, 'ink', 25, 'c'), T(120, 318, 'secret $5$', 2, 'rose', 24, 'c'), T(840, 318, 'secret $12$', 3, 'rose', 24, 'c'), T(120, 372, '$7^5\\equiv16$', 5, 'lime', 28, 'c'), T(840, 372, '$3^{12}\\equiv16$', 5.3, 'lime', 28, 'c'), T(480, 440, '$(2^{12})^5 = (2^5)^{12} = 2^{60}\\equiv16$', 6, 'lime', 28, 'c'), T(480, 500, 'a listener has only $3$ and $7$', 7, 'dim', 23, 'c')],
          (g, q) => { const { K, C, at, on } = q, go = (k, y, a, b, c, s, l) => fade(g, on(k, .4), () => { K.line(g, 200, y, 760, y, C.dim, 1.6, [5, 8]); const f = ease(at(k + .3) / 2.4); disc(g, q, mix(a, b, f), y, 27, s, c, 28); q.say(l, 480, y - 27, K.col(c), 23); }); go(2, 215, 215, 745, 'gold', '3', '2⁵ = 32'); go(3, 320, 745, 240, 'blue', '7', '2¹² = 4096'); }),
        { k: 'q', q: 'RSA with $n = 3233$ and $e = 17$. Which leak lets a stranger read everything?', qn: 'A lock has n equal to three thousand two hundred and thirty three, and e equal to seventeen. Which leak lets a stranger read everything?',
          o: ['$e = 17$', '$\\varphi(n) = 3120$', 'a locked message $c$', '$n = 3233$'], c: 1, a: '$\\varphi(n) = 3120$',
          w: ['$d$ is the inverse of $e$ modulo $\\varphi(n)$: Euclid finds it at once', 'You even get the primes: $p+q = n+1-\\varphi = 114$ and $pq = 3233$, so $53$ and $61$', '$n$, $e$ and $c$ are public anyway'],
          an: "Phi. With it, Euclid finds d at once. You even get the primes: their sum is n plus one minus phi, a hundred and fourteen, and you know their product. Fifty three and sixty one. All the others are public anyway." },
      ] },

      { t: 'Which numbers are squares?', sub: 'Half of them', s: [
        fx('The squares modulo 13',
          "One power is special: the square. Square every number on a clock with thirteen hours. One, four, nine, then sixteen is three, and so on. Halfway through, it all comes back in reverse. That's because x and minus x have the same square. So just half of the numbers are squares. The others are squares of nothing. And look at twelve, which is minus one. Here it has a root: five times five is twenty five, and that's minus one.",
          [T(40, 120, '$x^2$ modulo $13$', 1, 'gold', 25), T(890, 120, '$5^2 = 25\\equiv-1$', 8, 'lime', 27, 'r')],
          (g, q) => {
            const { K, C, at, on } = q, X = i => 130 + 64 * (i - 1), b = 385, h = 17; K.line(g, 90, b, 875, b, C.axis, 2); q.say('x', 66, b + 24, C.dim, 22);
            for (let i = 1; i <= 12; i++) { const v = i * i % 13, k = i <= 6 ? ease((at(2) - (i - 1) * .62) / .6) : ease((at(3) - (i - 7) * .32) / .6), hot = at(8) > 0 && (i === 5 || i === 8); q.say(String(i), X(i), b + 24, hot ? C.lime : C.ink, 22); if (k > 0) { box(g, X(i) - 22, b - v * h * k, 44, v * h * k, hot ? C.lime : i <= 6 ? C.gold : '#b98f3e'); q.say(String(v), X(i), b - v * h * k - 16, hot ? C.lime : C.gold2, 24); } }
            fade(g, on(4) * .8, () => K.line(g, X(6.5), 150, X(6.5), b + 34, C.ink, 2, [6, 7])); const S2 = [1, 3, 4, 9, 10, 12]; fade(g, on(5), () => { for (let i = 1; i <= 12; i++) { const sq = S2.includes(i), on6 = on(6); g.save(); g.globalAlpha *= sq ? 1 : mix(.35, 1, on6); disc(g, q, X(i), 462, 23, String(i), sq ? 'lime' : on6 > .5 ? 'rose' : null, 23); g.restore(); } }); fade(g, on(5), () => q.say('squares', 200, 514, C.lime, 20, 'left')); fade(g, on(6), () => q.say('squares of nothing', 340, 514, C.rose, 20, 'left'));
          }),
        { k: 'eq', h: 'Euler’s test',
          lines: ['b = a^{(p-1)/2}:\\quad b^2 = a^{p-1}\\equiv1 \\;\\Rightarrow\\; b\\equiv\\pm1', 'a\\equiv x^2 \\;\\Rightarrow\\; b\\equiv x^{p-1}\\equiv1', '\\left(\\frac ap\\right)\\equiv a^{(p-1)/2} \\pmod p'], box: 2, at: [1, 3, 4],
          note: '$-1$ is a square exactly when $\\frac{p-1}2$ is even: $\\;p\\equiv1 \\pmod 4$.',
          n: "How can you tell without squaring everything? Go only half of Fermat's way, to a to the power of p minus one over two. Its square is one, so it's one or minus one. If a is a square, you get one. All the others give minus one. We write that answer as a over p in brackets, the Legendre symbol. Try it on minus one, and you get one exactly when p leaves one on dividing by four." },
      ] },

      { t: 'The golden law', sub: 'Two clocks that know about each other', s: [
        fx('Fold it along the diagonal',
          "Rows and columns are primes. A square is lit if the row's prime is a square on the column's clock. Is thirteen a square on the clock of seventeen? That's one question. Seventeen on the clock of thirteen is another. Now fold the picture along its diagonal. It fits. Only in this corner it's the other way round, every time. Those are the primes that leave three on dividing by four. Why should two clocks know about each other? Gauss called this the golden theorem, and proved it eight times.",
          [T(530, 150, 'lit: $p$ is a square modulo $q$', 1, 'gold', 24), T(530, 225, '$\\left(\\frac pq\\right) = \\left(\\frac qp\\right)$', 6, 'lime', 29), T(530, 300, 'but both $\\equiv3 \\pmod 4$:', 8, 'rose', 24), T(530, 360, '$\\left(\\frac pq\\right) = -\\left(\\frac qp\\right)$', 8, 'rose', 29), T(530, 440, '$\\left(\\frac2p\\right) = 1$: $\\;p\\equiv\\pm1\\bmod 8$', 9, 'dim', 22)],
          (g, q) => {
            const { K, C, at, on } = q, s = 29, x0 = 100, y0 = 132, N = 13, f = ease((at(5) - .3) / 2.2); for (let i = 0; i < N; i++) { q.say(String(PR[i]), x0 - 20, y0 + (i + .5) * s, i < 6 ? C.gold2 : C.rose, 17); q.say(String(PR[i]), x0 + (i + .5) * s, y0 - 15, i < 6 ? C.gold2 : C.rose, 17); } q.say('p', 48, y0 + N * s / 2, C.dim, 22); q.say('q', x0 + N * s + 18, y0 - 14, C.dim, 22);
            const cell = (x, y, v, c, a) => { g.save(); g.globalAlpha *= a == null ? 1 : a; box(g, x + 1.5, y + 1.5, s - 3, s - 3, v ? c : 'rgba(10,25,20,.75)', EDGE, 1); g.restore(); };
            for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const a = on(1 + (i + j) * .012, .5); if (a <= 0) continue; if (i === j) { box(g, x0 + j * s + 1.5, y0 + i * s + 1.5, s - 3, s - 3, 'rgba(159,179,164,.25)'); continue; } const low = i > j; if (!low || f <= 0) cell(x0 + j * s, y0 + i * s, isSq(PR[i], PR[j]), C.gold, a); }
            if (at(5) > 0) for (let i = 0; i < N; i++) for (let j = 0; j < i; j++) { const v = isSq(PR[i], PR[j]), w = isSq(PR[j], PR[i]), X = mix(j, i, f), Y = mix(i, j, f), same = v === w; cell(x0 + X * s, y0 + Y * s, v, f > .97 ? same ? C.lime : C.rose : C.gold); if (f > .97 && !same && !v) box(g, x0 + X * s + 4, y0 + Y * s + 4, s - 8, s - 8, null, C.rose, 2.4); }
            [[2, 1, 2], [4, 2, 1]].forEach(([k, i, j]) => { if (at(k) > 0 && at(5) < 0) box(g, x0 + j * s, y0 + i * s, s, s, null, C.ink, 4); }); fade(g, on(7), () => box(g, x0 + 6 * s - 2, y0 + 6 * s - 2, 7 * s + 4, 7 * s + 4, null, C.rose, 4));
          }),
        { k: 'calc', h: 'Turn it over', q: '$2027$ is prime. Is $26$ a square modulo $2027$?', qn: 'Two thousand and twenty seven is a prime. Is twenty six a square on its clock?',
          fig: [S({ t: 'boxes', px: 23, list: [{ x: 750, y: 150, w: 150, h: 60, s: '26', col: 'ink' }, { x: 650, y: 280, w: 130, h: 60, s: '2', col: 'rose' }, { x: 850, y: 280, w: 130, h: 60, s: '13', col: 'lime' }], links: [{ a: 0, b: 1 }, { a: 0, b: 2 }] }, 0), S(T(650, 345, '$-1$', null, 'rose', 31, 'c'), 1), S(T(850, 345, '$+1$', null, 'lime', 31, 'c'), 3), S(T(750, 420, '$-1$: not a square', null, 'rose', 28, 'c'), 3)],
          steps: [
            { s: '$\\left(\\frac{26}{2027}\\right) = \\left(\\frac{2}{2027}\\right)\\left(\\frac{13}{2027}\\right)$', why: 'powers split: $(ab)^k = a^kb^k$', n: "Trying out a thousand squares is no fun. Split it into primes. Two times thirteen, and the symbols multiply." },
            { s: '$2027\\equiv3 \\pmod 8$: $\\;\\left(\\frac{2}{2027}\\right) = -1$', why: '$2$ needs $p\\equiv\\pm1 \\pmod 8$', n: 'Two has its own rule: it is a square when the prime is one or minus one, modulo eight. This one leaves three. So that gives minus one.' },
            { s: '$13\\equiv1 \\pmod 4$: $\\;\\left(\\frac{13}{2027}\\right) = \\left(\\frac{2027}{13}\\right)$', why: 'one of them is $1$ modulo $4$: the sign stays', n: 'Now turn over the thirteen. It leaves one on dividing by four, so the sign stays. And suddenly you are on a clock with just thirteen hours.' },
            { s: '$2027\\equiv12\\equiv-1$, and $5^2\\equiv-1$: $\\;+1$', why: '$(-1)(+1) = -1$: no', n: 'There, two thousand and twenty seven is minus one, and you have seen its root: five. So that is plus one. The product is minus one. Twenty six is not a square, and it took three lines.' } ] },
        { k: 'q', q: '$11\\equiv4$ is a square modulo $7$. Is $7$ a square modulo $11$?', qn: 'Eleven is four modulo seven, so it is a square there. Is seven a square modulo eleven?',
          o: ['Yes, by the golden law', 'No', 'It cannot be decided', 'Only modulo $77$'], c: 1, a: 'No: both primes are $3$ modulo $4$',
          w: ['$7 = 4+3$ and $11 = 8+3$: the signs are opposite', 'Check: the squares modulo $11$ are $1, 3, 4, 5, 9$', '“Yes” forgets the corner of the picture'],
          an: "No. Seven and eleven both leave three on dividing by four, so you're in that corner, and the answers are opposite. Check it: the squares are one, three, four, five and nine. No seven." },
      ] },

      { t: 'Two squares', sub: 'And one exam question', s: [
        fx('Circles through the grid',
          "One last picture. Put a dot at every pair of whole numbers, and grow a circle from the corner. Stop whenever the radius squared is a prime. Five hits a dot, and so do thirteen, seventeen and twenty nine. Three, seven, eleven, nineteen and twenty three slip through. You know the pattern by now. Squares leave nought or one on dividing by four, so two of them never make three. And if p leaves one, minus one has a root, and that always gives you the two squares. Fermat knew it.",
          [T(560, 125, '$x^2+y^2 = p$', 1, 'ink', 27)],
          (g, q) => {
            const { K, C, at, on } = q, X = x => 95 + 64 * x, Y = y => 485 - 64 * y; for (let x = 0; x <= 6; x++) for (let y = 0; y <= 5; y++) fade(g, on(1 + (x + y) * .03), () => K.dot(g, X(x), Y(y), 4.5, C.dim)); K.line(g, X(0), Y(0), X(6.3), Y(0), C.axis, 2); K.line(g, X(0), Y(0), X(0), Y(5.5), C.axis, 2);
            const D = 1.25, u = at(2) < 0 ? 0 : at(2) / D; let r2 = 0; RUN.forEach((n, i) => { const k = ease((u - i) / .55); r2 = k > 0 ? mix(i ? RUN[i - 1] : 0, n, k) : r2; if (k < 1) return; const sq = n % 4 === 1, c = sq ? C.lime : C.rose, R = Math.sqrt(n) * 64; fade(g, .75, () => { g.strokeStyle = c; g.lineWidth = sq ? 3 : 2; if (!sq) g.setLineDash([6, 7]); g.beginPath(); g.arc(X(0), Y(0), R, -Math.PI / 2, 0); g.stroke(); g.setLineDash([]); }); let t = `${n}: no dot`; for (let x = 1; x <= 6; x++) for (let y = 1; y <= 5; y++) if (x * x + y * y === n) { K.dot(g, X(x), Y(y), 10, C.lime); if (x > y) t = `${n} = ${x}² + ${y}²`; } const col = sq ? [5, 13, 17, 29].indexOf(n) : [3, 7, 11, 19, 23].indexOf(n); q.say(t, sq ? 560 : 760, 185 + 45 * col, c, 25, 'left'); });
            if (r2 > 0 && u < RUN.length) { g.strokeStyle = C.ink; g.lineWidth = 3.4; g.beginPath(); g.arc(X(0), Y(0), Math.sqrt(r2) * 64, -Math.PI / 2, 0); g.stroke(); } fade(g, on(5), () => { q.say('p = 4k + 1', 560, 420, C.lime, 26, 'left'); q.say('p = 4k + 3', 760, 420, C.rose, 26, 'left'); });
          }),
        { k: 'q', q: 'Which number is a sum of two squares?', qn: 'Which of these is a sum of two squares?',
          o: ['$21$', '$27$', '$35$', '$45$'], c: 3, a: '$45 = 36+9 = 6^2+3^2$',
          w: ['$n$ works exactly when every prime $4k+3$ occurs an even number of times', '$45 = 3^2\\cdot5$: two threes', '$21 = 3\\cdot7$, $\\;27 = 3^3$, $\\;35 = 5\\cdot7$: one of them occurs an odd number of times'],
          an: "Forty five: thirty six plus nine. Break the numbers into primes. Every prime that leaves three on dividing by four must come an even number of times. Forty five has two threes, and that's fine. The others have a three or a seven left alone." },
        { k: 'tip', more: true, h: 'What a quantum computer would do',
          p: '$2$ comes round after $12$ steps modulo $91$, so $2^6 = 64$ is a square root of $1$. Then $91\\mid63\\cdot65$: $\\gcd(63, 91) = 7$ and $\\gcd(65, 91) = 13$.',
          n: "And the lock? Go back to ninety one. Two came round after twelve steps. So halfway, at sixty four, you were at a square root of one. Take one off, or add one, and Euclid finds both primes. So whoever can find how long a circle is can break the lock. In nineteen ninety four Peter Shor showed that a quantum computer could do that fast. The large machine it needs doesn't exist yet." },
        { k: 'xq', ctx: 'An RSA lock uses $p = 5$, $q = 11$ and $e = 7$.', ctxn: 'An R S A lock uses the primes five and eleven, and e equal to seven.',
          parts: [
            { q: 'Find $n$, $\\varphi(n)$ and the secret $d$.', qn: 'Find n, phi of n, and the secret d.', m: 3,
              a: ['B1 $n = 55$ and $\\varphi = 4\\cdot10 = 40$', 'M1 $7d\\equiv1 \\pmod{40}$', 'A1 $7\\cdot23 = 161 = 4\\cdot40+1$, so $d = 23$'], w: 'The inverse modulo $55$ earns nothing: $d$ lives on the clock of $\\varphi$.',
              an: 'n is fifty five, and phi is four times ten, forty. You need seven d to be one modulo forty. That gives twenty three, because seven times twenty three is a hundred and sixty one.' },
            { q: 'Lock the message $m = 2$.', qn: 'Lock the message two.', m: 2,
              a: ['M1 $c = 2^7 = 128$', 'A1 $128 = 2\\cdot55+18$, so $c = 18$'],
              an: 'Two to the seven is a hundred and twenty eight. Take away two fifty fives, and eighteen is left.' },
            { q: 'Use Euler’s test to decide whether $2$ is a square modulo $11$.', qn: "Use Euler's test to decide whether two is a square modulo eleven.", m: 2,
              a: ['M1 $2^{(11-1)/2} = 2^5 = 32$', 'A1 $32\\equiv-1$: not a square'],
              an: 'Half of ten is five. Two to the five is thirty two, which is one less than thirty three. So it is minus one, and two is not a square there.' } ] },
        { k: 'sum', h: 'Take this with you',
          p: ['$a^{p-1}\\equiv1$: so reduce exponents modulo $p-1$', '$a^{\\varphi(n)}\\equiv1$ when $\\gcd(a, n) = 1$', 'RSA: $ed\\equiv1 \\pmod\\varphi$, and $\\varphi$ needs the primes', '$\\left(\\frac ap\\right)\\equiv a^{(p-1)/2}$: half of them are squares', 'Turn a symbol over: the sign changes only if both are $4k+3$'],
          at: [0, 1, 2, 3, 4],
          n: "Powers on a prime clock come round after p minus one steps. On any clock, phi steps will do. That makes a lock: everyone may have n and e, but d needs the primes. Half of the numbers are squares, and Euler's test finds them. And you can turn the question over, and watch the sign. In nineteen forty G. H. Hardy was proud that he'd never done anything useful. Number theory was his favourite example. It's now in every phone." },
      ] },
    ] });
})();
