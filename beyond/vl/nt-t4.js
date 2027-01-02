// Number theory, topic 4 — Primes, near and far. One lesson for the whole topic (format: beyond/FORMAT.md §7).
// Colours: primes gold, numbers that are not prime and the thief's tools rose, curves and clocks blue, results lime.
(function () {
  const PI = Math.PI, TAU = 2 * PI, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, k) => a + (b - a) * k, ease = k => { k = cl(k); return k * k * (3 - 2 * k); };
  const N = (...s) => s.join(' ');   // one string is one sentence, so "at" can be counted
  const T = (x, y, s, at, col, px, al) => ({ t: 'text', x, y, s, at, col, px: px || 22, al }), S = (o, step) => Object.assign(o, { step }), off = (o, until) => Object.assign(o, { until });
  const fx = (h, n, items, d2) => ({ k: 'fx', h, n, items, d2(g, u, t, TT, K) { const sec = k => BVLCore.uAt(this, k) * this.d, at = k => t - sec(k); d2(g, { t, at, sec, K, on: (k, d) => ease(at(k) / (d || .9)), C: K.C, line: K.line, dot: K.dot, arrow: K.arrow, say: (s, x, y, c, px, al) => K.label(g, s, x, y, c, px || 22, al || 'center', '600') }); } });
  const fade = (g, a, f) => { if (a <= 0) return; g.save(); g.globalAlpha *= cl(a); f(); g.restore(); };
  const box = (g, x, y, w, h, fill, edge, lw) => { if (fill) { g.fillStyle = fill; g.fillRect(x, y, w, h); } if (edge) { g.strokeStyle = edge; g.lineWidth = lw || 2; g.strokeRect(x, y, w, h); } };
  const gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, noise = i => { const r = Math.sin(i * 12.9898) * 43758.5453; return r - Math.floor(r); };

  // two real primes of 300 digits, found by guessing: after 238 and 204 odd numbers
  const P1 = '859575706250710168992632461043567811484925064467187964807741902053354103709271375798471667842810208572002987283615345378018956266252645599640659903055495169910146919727493272299415366787005921410971762783227701228754729723144161787009419706648030753297820389057735878368786779518225000952562925570201';
  const P2 = '194860907469935394901811345734312243787162769753101318009602964679321389873315140504934746243679054701274285801834162366733798500483075057545708478731153675146589478329761922144160098101800360419408318410941058224863406707325252511927128553475995655962361972245386411356437506549266869703370052696529';
  const PROD = '167497702159124001888958508136425919205973478610031910557366814440491054747693088248800746714664157630149464813567047731794589829137875320086213940396455564053642461458478439419866490265180815594775813714052647722286938080735313313072177189300786973006245537945423733656238228903093065965035616303938226122874345066602810823494150866180952214231512577089533979448165281009913044021840571645864337436730051926198978894418498017492551305984112467132430200499966483032467831487226954772394690060619175045932949071019640505998670469414842452420416236517652495166626058632468630884319150741109004938532329';   // their product
  const digits = (g, s, x, y, w, rows, c) => { const per = Math.ceil(s.length / rows), st = w / per; g.save(); g.fillStyle = c; g.font = `500 ${(st * 1.5).toFixed(1)}px ui-monospace, Menlo, Consolas, monospace`; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let i = 0; i < s.length; i++) g.fillText(s[i], x + (i % per + .5) * st, y + Math.floor(i / per) * st * 2.1); g.restore(); };
  const guess = k => Array.from({ length: 300 }, (_, i) => i === 299 ? '1379'[Math.floor(noise(k * 7 + 3) * 4)] : Math.floor(noise(k * 311 + i * 1.37 + 1) * 10)).join('');

  let PR = null; const primes = () => { if (!PR) { const n = 100001, s = new Uint8Array(n); PR = []; for (let i = 2; i < n; i++) if (!s[i]) { PR.push(i); for (let j = i * i; j < n; j += i) s[j] = 1; } } return PR; };
  const count = x => { const p = primes(); let a = 0, b = p.length; while (a < b) { const m = (a + b) >> 1; if (p[m] <= x) a = m + 1; else b = m; } return a; };
  let AR = null; const area = x => { if (!AR) { AR = [0]; for (let i = 1; i <= 4000; i++) { const a = 2 * Math.exp(Math.log(50000) * (i - 1) / 4000), b = 2 * Math.exp(Math.log(50000) * i / 4000); AR.push(AR[i - 1] + (b - a) / Math.log((a + b) / 2)); } } return x <= 2 ? 0 : AR[Math.min(4000, Math.round(Math.log(x / 2) / Math.log(50000) * 4000))]; };
  const SMALL = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];

  // the first thirty zeros of Riemann's function, and the waves they make
  const ZER = [14.134725, 21.02204, 25.010858, 30.424876, 32.935062, 37.586178, 40.918719, 43.327073, 48.005151, 49.773832, 52.970321, 56.446248, 59.347044, 60.831779, 65.112544, 67.079811, 69.546402, 72.067158, 75.704691, 77.14484, 79.337375, 82.910381, 84.735493, 87.425275, 88.809111, 92.491899, 94.651344, 95.870634, 98.831194, 101.317851];
  const WX = Array.from({ length: 341 }, (_, i) => 1.8 + i * .09), WV = WX.map(x => { const r = Math.sqrt(x), L = Math.log(x); let s = x - Math.log(TAU) - .5 * Math.log(1 - 1 / (x * x)); const o = [s]; ZER.forEach(z => { s -= 2 * r * (.5 * Math.cos(z * L) + z * Math.sin(z * L)) / (.25 + z * z); o.push(s); }); return o; });
  const LAM = []; for (let n = 2; n <= 32; n++) { const p = SMALL.find(q => n % q === 0); let m = n; while (m % p === 0) m /= p; if (m === 1) LAM.push([n, Math.log(p)]); }

  const R31 = k => 55 + k * 850 / 32, RHO = [2, 5, 26, 13, 4, 17, 41, 22, 70], LOOP = i => { const a = PI + (i - 4) * TAU / 5; return [330 + 112 * Math.cos(a), 285 + 112 * Math.sin(a)]; }, RP = RHO.map((v, i) => i < 4 ? [92 + i * 31, 484 - i * 51] : LOOP(i)), RI = i => i < 9 ? i : 4 + (i - 4) % 5;

  BVL.add('nt-t4', {
    title: 'Primes, near and far',
    intro: 'To make a secret key, a computer guesses numbers with three hundred digits until one is prime. Why does that work, how does it know, and why can nobody undo the result? Three questions, and most of what is known about primes.',
    chapters: [
      { t: 'Guess a number with 300 digits', sub: 'How a secret key is born', s: [
        fx('Guess, test, throw away',
          N('To make an RSA key, a computer needs two secret primes with about three hundred digits each.', 'No list of those exists.', 'So it guesses an odd number, tests it, and throws it away.', 'And again, and again.', 'This run took two hundred and thirty eight guesses.', 'Then it does the same once more, and multiplies the two primes.', 'The product is public, for everyone to see.', 'And still nobody can take it apart.'),
          [T(62, 128, 'guess', 2, 'dim', 22), T(480, 128, '$300$ digits', 0, 'gold', 22, 'c'), T(898, 128, 'prime', 4, 'lime', 28, 'r'), T(480, 273, '$\\times$ a second one', 5, 'dim', 21, 'c'), T(480, 400, 'the product: public', 6, 'blue', 22, 'c')],
          (g, q) => {
            const { at, sec, on, C, say } = q, d = sec(4) - sec(2), k = at(2) < 0 ? 0 : Math.min(238, 1 + Math.floor(237 * cl(at(2) / d) ** 2)), ok = k >= 238; if (at(0) > .2) digits(g, ok ? P1 : guess(k), 55, 165, 850, 4, ok ? C.gold : 'rgba(159,179,164,.8)'); if (k) say(String(k), 158, 129, ok ? C.lime : C.rose, 26, 'left');
            if (k && !ok && (at(2) < 2.4 || k % 2)) { g.strokeStyle = C.rose; g.lineWidth = 5; g.globalAlpha = .55; g.beginPath(); g.moveTo(420, 155); g.lineTo(540, 245); g.moveTo(540, 155); g.lineTo(420, 245); g.stroke(); g.globalAlpha = 1; } if (ok) box(g, 42, 148, 876, 104, null, C.lime, 2.6);
            fade(g, on(5), () => digits(g, P2, 55, 298, 850, 4, C.gold)); fade(g, on(6), () => { digits(g, PROD, 55, 432, 850, 5, C.blue); }); fade(g, on(7), () => { g.fillStyle = C.rose; g.strokeStyle = C.rose; g.lineWidth = 6; g.beginPath(); g.arc(662, 396, 10, PI, TAU); g.stroke(); g.fillRect(647, 396, 30, 21); });
          }),
        { k: 'pts', h: 'Three questions', p: ['Are there enough primes up there?', 'How can you tell a prime without dividing?', 'Why can nobody undo the product?'], at: [0, 1, 2],
          n: N('So three questions: are there enough primes that far out?', 'How does it know that one is prime, without dividing?', "And if it's so easy to make the product, why can't a thief undo it?") },
      ] },

      { t: 'Close up and far away', sub: 'The prime number theorem', s: [
        fx('One to a hundred',
          N('Start small: the numbers from one to a hundred.', 'Cross out the multiples of two, then of three, five and seven.', 'What is left is prime: twenty five of them.', 'Now look at the gaps from each prime to the next.', 'One, two, two, four, two, four: no rhythm at all.'),
          [T(560, 150, '$25$ primes up to $100$', 2, 'gold', 25), T(560, 210, 'gap to the next prime', 3, 'dim', 20)],
          (g, q) => {
            const { at, on, sec, C, line, dot, say } = q, s = 39, x0 = 72, y0 = 108, W = [2, 3, 5, 7], d = (sec(2) - sec(1)) / 4.4; for (let n = 1; n <= 100; n++) { const r = Math.floor((n - 1) / 10), c = (n - 1) % 10, x = x0 + c * s, y = y0 + r * s, p = SMALL.includes(n), i = n === 1 ? 0 : W.findIndex(w => n % w === 0 && n > w), gone = p ? 0 : ease((at(1) - i * d - c * .03 - r * .02) / .4); fade(g, on(0, .6), () => { box(g, x + 2, y + 2, s - 4, s - 4, p && at(2) > 0 ? C.gold : 'rgba(240,244,232,.07)'); g.save(); g.globalAlpha *= 1 - gone * .72; say(String(n), x + s / 2, y + s / 2 + 1, p && at(2) > 0 ? '#0a1914' : C.ink, 18); g.restore(); if (gone > 0) line(g, x + 7, y + s - 8, x + 7 + (s - 14) * gone, y + s - 8 - (s - 16) * gone, 'rgba(246,165,138,.75)', 2); }); }
            const b = 480; fade(g, on(3), () => line(g, 556, b, 912, b, C.axis, 2)); SMALL.slice(0, 24).forEach((p, i) => { const v = SMALL[i + 1] - p, e = on(3 + i * .06, .4) * v * 28; if (e > 0) { box(g, 560 + i * 14.5, b - e, 11, e, C.blue); } }); fade(g, on(4), () => { [[0, 1], [1, 2], [2, 2], [3, 4], [4, 2], [5, 4]].forEach(([i, v]) => say(String(v), 565.5 + i * 14.5, b - v * 28 - 14, C.ink, 17)); say('8', 565.5 + 23 * 14.5, b - 238, C.ink, 17); });
          }),
        fx('Step back',
          N('So count instead, and climb one step at each prime.', 'Close up it is a crooked staircase.', 'Step back to a thousand.', 'To ten thousand, to a hundred thousand.', 'The steps melt into one smooth curve.', 'Gauss saw that when he was about fifteen, counting primes for fun, and found its slope: one over the natural logarithm of x.', 'So near x, about one number in log x is prime.'),
          [T(560, 420, 'slope $1/\\ln x$', 5, 'blue', 28), T(118, 118, 'primes so far', 0, 'dim', 19), T(922, 484, '$x$', 0, 'dim', 22)],
          (g, q) => {
            const { at, sec, on, C, line, say } = q, X0 = 105, Y0 = 485, W = 790, Hh = 340; let k = Math.log(30); [[2, 1000], [3, 10000], [3.5, 100000]].forEach(([a, v]) => { k = mix(k, Math.log(v), ease(at(a) / (a === 2 ? 2 : 1.7))); }); const M = Math.exp(k), top = count(Math.max(30, M)) * 1.06, X = v => X0 + v / M * W, Y = v => Y0 - v / top * Hh; line(g, X0, Y0, X0 + W + 10, Y0, C.axis, 2.2); line(g, X0, Y0, X0, Y0 - Hh - 10, C.axis, 2.2);
            const show = on(0, 2.2), lim = M * show; g.strokeStyle = C.gold; g.lineWidth = mix(3.4, 7, on(4)); g.lineJoin = 'round'; g.beginPath(); g.moveTo(X(0), Y(0)); if (M < 1500) { let c = 0; for (const p of primes()) { if (p > lim) break; g.lineTo(X(p), Y(c)); c++; g.lineTo(X(p), Y(c)); } g.lineTo(X(lim), Y(c)); } else for (let i = 1; i <= 790; i++) { const v = i / 790 * M; g.lineTo(X(v), Y(count(v))); } g.stroke();
            fade(g, on(5), () => { g.strokeStyle = '#1b5fa8'; g.lineWidth = 3; g.setLineDash([10, 9]); g.beginPath(); for (let i = 0; i <= 200; i++) { const v = 2 + i / 200 * (M - 2); i ? g.lineTo(X(v), Y(area(v))) : g.moveTo(X(v), Y(area(v))); } g.stroke(); g.setLineDash([]); });
            const rd = v => Math.round(v).toLocaleString('en').replace(/,/g, ' '), nice = M > 99000 ? 100000 : M; say(rd(nice), X0 + W - 30, Y0 + 24, C.ink, 20); say(rd(count(nice)), X0 + W - 20, Y(count(nice)) - 24, C.gold, 22);
          }),
        { k: 'tbl', h: 'The prime number theorem: $\\pi(x)\\sim\\dfrac{x}{\\ln x}$', rows: [['$x$', 'primes up to $x$', '$x/\\ln x$', 'Gauss\'s area'], ['$1000$', '$168$', '$145$', '$177$'], ['$100\\,000$', '$9592$', '$8686$', '$9629$'], ['$1\\,000\\,000$', '$78\\,498$', '$72\\,382$', '$78\\,627$']], at: [0, 1, 2, 3],
          n: N('This is the prime number theorem: the count is about x over its natural log.', 'The ratio of the two creeps towards one.', 'Adding up the density, the area under one over log x, works far better.', 'At a million it is wrong by less than two in a thousand, and the proof took another hundred years.') },
        { k: 'calc', h: 'How many guesses?', q: 'A computer guesses numbers with about $300$ digits, but skips all multiples of $2$, $3$ and $5$. How many guesses does it need on average to hit a prime?',
          qn: 'A computer guesses numbers with about three hundred digits, but skips all multiples of two, three and five. How many guesses does it need on average to hit a prime?',
          fig: [S(T(745, 130, 'one prime in …', null, 'dim', 21, 'c'), 1), S({ t: 'chart', x: 590, y: 175, w: 320, h: 260, vals: [691, 345, 184], labels: ['all', 'odd', 'kept'], cols: ['rose', 'blue', 'green'], max: 740, px: 18 }, 1)],
          steps: [
            { s: '$\\ln10^{300}=300\\ln10=691$', why: '$\\ln10=2.303$', n: 'The density is one over the natural log. And the log of ten to the three hundred is three hundred times log ten: six hundred and ninety one.' },
            { s: 'All numbers: one in $691$', why: 'as many guesses as the density says, on average', n: 'So one number in six hundred and ninety one is prime up there. Rare, but hardly a needle in a haystack.' },
            { s: 'Kept: $\\frac12\\cdot\\frac23\\cdot\\frac45=\\frac4{15}$', why: 'half are odd, two thirds of those skip $3$, four fifths skip $5$', n: 'Skipping the multiples of two, three and five keeps four numbers in fifteen, and throws away no large prime.' },
            { s: '$691\\cdot\\frac4{15}=184$ guesses', why: 'the same primes among fewer numbers', n: 'So the wait shrinks to about a hundred and eighty four. That answers question one: there are plenty.' } ] },
        { k: 'tip', warn: true, h: 'Which logarithm?', wrong: 'Near $10^{300}$ one number in $300$ is prime.', strikeAt: 1,
          p: '$300$ is the logarithm to base $10$. The theorem uses the natural one: $\\ln10^{300}=691$.',
          n: N('The classic slip: one in three hundred.', 'That is the log to base ten, which just counts digits.', 'The theorem wants the natural log, more than twice as large.') },
        { k: 'q', q: 'Near some large $x$, one number in $20$ is prime. About how many are prime near $x^2$?', qn: 'Near some large x, one number in twenty is prime. About how many are prime near x squared?',
          o: ['one in $20$', 'one in $40$', 'one in $400$', 'hardly any'], c: 1, a: '$\\ln x^2=2\\ln x$: one in $40$',
          w: ['$\\ln x=20$, so $\\ln x^2=40$', 'One in $400$ squares the logarithm instead of doubling it', 'The density falls very slowly: $x$ here is already near $5\\times10^8$'],
          an: 'One in forty. The log of x squared is twice the log of x. One in four hundred squares the log instead. Primes thin out, but terribly slowly.' },
      ] },

      { t: 'They never run out', sub: 'Euler, and a wave in the stairs', s: [
        fx('Every prime takes its share',
          N('Why a logarithm?', 'Two wipes out half of all numbers.', 'Three takes a third of the rest, then five a fifth, then seven a seventh.', 'Each prime p leaves the share one minus one over p.', 'The pile shrinks and shrinks, but later primes take less and less.'),
          [T(60, 128, 'numbers still standing', 0, 'dim', 21), ...[['2', '1/2', 1], ['3', '1/3', 2], ['5', '4/15', 2.35], ['7', '8/35', 2.7], ['11', '16/77', 4], ['13', '0.19', 4.3]].map(([p, v, k], i) => T(860, 222 + i * 52, `$${v}$`, k, 'gold', 25, 'c')), T(480, 518, 'each prime $p$ leaves $1-1/p$', 3, 'lime', 23, 'c')],
          (g, q) => {
            const { on, C, say } = q, W = 690, x = 110; fade(g, on(0), () => box(g, x, 154, W, 34, C.gold)); let s = 1; [[2, 1], [3, 2], [5, 2.35], [7, 2.7], [11, 4], [13, 4.3]].forEach(([p, k], i) => { const y = 206 + i * 52, e = on(k, .8), n = s * (1 - 1 / p); fade(g, e, () => { box(g, x, y, W * n, 34, C.gold); box(g, x + W * n + 1, y + (1 - e) * 0, W * (s - n), 34, 'rgba(246,165,138,.55)'); say(String(p), x - 28, y + 18, C.rose, 25); }); s = n; });
          }),
        { k: 'eq', h: 'Turn it over: Euler\'s product',
          lines: ['\\frac1{1-\\frac1{p^s}}=1+\\frac1{p^s}+\\frac1{p^{2s}}+\\cdots', '\\prod_p\\frac1{1-p^{-s}}=1+\\frac1{2^s}+\\frac1{3^s}+\\frac1{4^s}+\\cdots', 's\\to1:\\quad 1+\\frac12+\\frac13+\\frac14+\\cdots=\\infty'], box: 1, at: [0, 1, 3],
          note: 'Finitely many primes would give a finite product. So there are infinitely many.',
          n: N('Turn one of those shares over, and it unrolls into the powers of p.', 'Multiply them for all primes, and every whole number appears exactly once.', 'That is unique factorisation, written as a formula by Euler.', 'Now let s slide down to one: the right side is the harmonic series, which is infinite.', 'With finitely many primes, the left side would be finite, so they never run out.') },
        fx('Strangers',
          N('The same product answers a nice question.', 'Pick two whole numbers at random: how likely is it that they share no factor?', 'Light up each pair that shares none.', 'They avoid a common two with chance three quarters, a common three with eight ninths, and so on.', 'Multiply that over all primes, and you get six over pi squared, about sixty one percent.', 'Yes, that is the pi from circles.'),
          [T(560, 145, 'lit: no common factor', 2, 'gold', 23), T(560, 275, '$(1-1/4)(1-1/9)\\cdots$', 3, 'ink', 24), T(560, 355, '$=6/\\pi^2=0.608$', 4, 'lime', 30), T(290, 522, 'first number', 1, 'dim', 19, 'c')],
          (g, q) => {
            const { at, on, sec, C, say } = q, n = 40, s = 9.9, x0 = 92, y0 = 505, d = sec(3.8) - sec(2), w = Math.floor(n * cl(at(2) / d)); let c = 0; for (let a = 1; a <= n; a++) for (let b = 1; b <= n; b++) { const m = Math.max(a, b), ok = gcd(a, b) === 1, lit = m <= w; if (lit && ok) c++; g.fillStyle = lit ? ok ? C.gold : 'rgba(246,165,138,.2)' : 'rgba(240,244,232,.08)'; g.globalAlpha = on(1); g.fillRect(x0 + (a - 1) * s, y0 - b * s, s - 1.4, s - 1.4); g.globalAlpha = 1; }
            if (w > 0) say(`${(100 * c / w / w).toFixed(1)} % of ${w} × ${w}`, 560, 198, C.gold, 27, 'left'); g.save(); g.translate(70, 310); g.rotate(-PI / 2); fade(g, on(1), () => say('second number', 0, 0, C.dim, 18)); g.restore();
          }),
        { k: 'q', q: 'How many of the $19$ numbers $20!+2,\\;20!+3,\\;\\dots,\\;20!+20$ are prime?', qn: 'How many of the nineteen numbers from twenty factorial plus two to twenty factorial plus twenty are prime?',
          o: ['none', 'exactly one', 'about $\\frac{19}{42}$ of one, so maybe', 'nobody can know'], c: 0, a: 'None',
          w: ['$20!+k$ is a multiple of $k$, for $k=2$ to $20$', 'The density $\\frac1{\\ln20!}=\\frac1{42}$ is an average, no promise for one place', 'Same trick with any $n!$: gaps as long as you like'],
          an: 'None. Twenty factorial plus k is a multiple of k, every time. The density, one in forty two here, is only an average. And the same trick makes prime deserts as long as you like.' },
        fx('Waves that build the stairs',
          N('Riemann found out what the wobble in the stairs is made of.', 'Make each step as high as the log of its prime, and they follow a straight line.', 'Now add one wave.', 'Five waves, ten.', 'Thirty waves, and the line bends into the steps, corner by corner.', 'Each wave comes from a zero of his zeta function.', 'If all that matter lie on one line, the primes stay as close to average as they can.', 'Trillions have been checked, nobody has a proof, and one is worth a million dollars.'),
          [T(70, 118, 'steps at $2,3,4,5,7,8,9,11,\\dots$', 1, 'dim', 20), T(905, 512, '$x$', 0, 'dim', 22, 'r'), T(890, 455, 'zeros: real part $1/2$?', 6, 'lime', 24, 'r')],
          (g, q) => {
            const { at, on, sec, C, line, say } = q, X = v => 70 + (v - 1.8) * 27, Y = v => 480 - v * 11.2; line(g, 65, 482, 905, 482, C.axis, 2); let c = 0; const e = on(0, 2), pts = [[1.8, 0]]; LAM.forEach(([n, l]) => { pts.push([n, c]); c += l; pts.push([n, c]); }); pts.push([32.4, c]); g.strokeStyle = C.gold; g.lineWidth = 3; g.beginPath(); pts.forEach(([a, b], i) => { if (a <= 1.8 + 30.6 * e) i ? g.lineTo(X(a), Y(b)) : g.moveTo(X(a), Y(b)); }); g.stroke(); [2, 5, 11, 17, 23, 31].forEach(p => fade(g, e, () => say(String(p), X(p), 500, C.dim, 18)));
            const k = at(2) < 0 ? 0 : at(3) < 0 ? ease(at(2) / .8) : at(4) < 0 ? 1 + 9 * cl(at(3) / (sec(4) - sec(3))) : Math.min(30, 10 + 20 * cl(at(4) / (sec(5) - sec(4)))), m = Math.floor(k), f = k - m; fade(g, on(1), () => { g.strokeStyle = C.blue; g.lineWidth = 3.2; g.beginPath(); WX.forEach((x, i) => { const v = mix(WV[i][m], WV[i][Math.min(30, m + 1)], f); i ? g.lineTo(X(x), Y(v)) : g.moveTo(X(x), Y(v)); }); g.stroke(); say(`waves: ${Math.round(k)}`, 890, 408, C.blue, 27, 'right'); });
          }),
      ] },

      { t: 'Is it prime?', sub: 'Testing without dividing', s: [
        fx('A fingerprint, not a factor',
          N('Question two: how do you test three hundred digits?', 'Dividing up to the square root takes ten to the hundred and fifty steps, so forget that.', 'Fermat offers a fingerprint: if n is prime, then a to the n minus one leaves remainder one.', 'Any other remainder, and n is not prime, though you never saw a factor.', 'And big powers are quick, because you square, and square again.', 'Here on a clock with ninety one places: two, four, sixteen, seventy four, and back to sixteen.'),
          [T(590, 150, '$n$ prime $\\Rightarrow a^{n-1}\\equiv1$', 2, 'gold', 27), T(590, 215, 'else: not prime', 3, 'rose', 25), T(590, 300, 'squaring on $91$ places', 5, 'dim', 21), ...[['2^{2}', 4, 5.15], ['2^{4}', 16, 5.3], ['2^{8}', 74, 5.45], ['2^{16}', 16, 5.6]].map(([a, b, k], i) => T(590, 345 + i * 42, `$${a}\\equiv${b}$`, k, 'blue', 24))],
          (g, q) => {
            const { at, on, C, dot, say, K } = q, X = 300, Y = 315, R = 182, P = v => [X + R * Math.sin(TAU * v / 91), Y - R * Math.cos(TAU * v / 91)]; fade(g, on(4), () => { for (let i = 0; i < 91; i++) { const p = P(i); dot(g, p[0], p[1], 3.2, C.dim); } }); fade(g, on(1) * (1 - on(3.6)), () => { say('10', X - 20, Y, C.rose, 110); say('150', X + 92, Y - 46, C.rose, 46); say('divisions', X, Y + 82, C.rose, 26); });
            fade(g, on(5), () => { const p = P(2); dot(g, p[0], p[1], 9, C.gold); say('2', p[0] - 4, p[1] - 24, C.gold, 22); }); [[2, 4, 5.15], [4, 16, 5.3], [16, 74, 5.45], [74, 16, 5.6]].forEach(([a, b, k], i) => { const e = on(k, .8), p = P(a), r = P(b); if (e <= 0) return; const o = i === 3 ? 14 : i === 2 ? -6 : 0; g.save(); g.translate(0, o); K.arrow(g, p[0], p[1], r[0], r[1], C.blue, 3, e, 13); g.restore(); dot(g, r[0], r[1], 9 * e, C.gold); if (i < 3) say(String(b), X + (r[0] - X) * 1.13, Y + (r[1] - Y) * 1.13, C.gold, 22); });
          }),
        { k: 'calc', h: 'Convict 91', q: 'Show that $91$ is not prime without looking for a factor: work out $2^{90}$ modulo $91$.', qn: 'Show that ninety one is not prime without looking for a factor: work out two to the ninety, modulo ninety one.',
          fig: [S(T(745, 128, '$90=64+16+8+2$', null, 'gold', 24, 'c'), 1), ...[['2', '4', 1], ['4', '16', 0], ['8', '74', 1], ['16', '16', 1], ['32', '74', 0], ['64', '16', 1]].flatMap(([e, v, u], i) => [S(T(700, 182 + i * 50, `$2^{${e}}$`, null, u ? 'gold' : 'dim', 25, 'c'), 0), S(T(810, 182 + i * 50, `$${v}$`, null, u ? 'gold' : 'dim', 25, 'c'), 0), ...(u ? [S({ t: 'rect', x: 655, y: 161 + i * 50, w: 200, h: 42, col: 'gold' }, 1)] : [])])],
          steps: [
            { s: 'Square and reduce: $4,16,74,16,74,16$', why: '$16^2=256=2\\cdot91+74$; $\\;74^2=5476\\equiv16$', n: 'Keep squaring, and take the remainder each time, so that nothing gets big. Four, sixteen, seventy four, and then it swings between sixteen and seventy four.' },
            { s: '$2^{90}=2^{64}\\cdot2^{16}\\cdot2^8\\cdot2^2$', why: 'write $90$ in powers of two', n: 'Ninety is sixty four plus sixteen plus eight plus two. So pick those four rows.' },
            { s: '$\\equiv16\\cdot16\\cdot74\\cdot4\\equiv74\\cdot74\\cdot4$', why: '$16\\cdot16\\equiv74$ again', n: 'Sixteen times sixteen is seventy four again, and seventy four squared is sixteen.' },
            { s: '$\\equiv16\\cdot4=64\\ne1$: not prime', why: 'indeed $91=7\\cdot13$, but we never needed that', n: 'Sixteen times four is sixty four, and that is not one. So ninety one is guilty, and nobody had to name seven or thirteen.' } ] },
        { k: 'q', q: 'You find $2^{340}\\equiv1$ modulo $341$. What do you know?', qn: 'You find that two to the three hundred and forty leaves one, modulo three hundred and forty one. What do you know?',
          o: ['$341$ is prime', '$341$ is not prime', 'neither for certain', '$2$ divides $341$'], c: 2, a: 'Neither for certain',
          w: ['Primes always pass; some others pass too', '$341=11\\cdot31$ passes for $a=2$', 'Only a failed test is a proof'],
          an: 'Neither. Every prime passes, but so do some cheats, and this is one: eleven times thirty one. Failing is a proof. Passing is a hint.' },
        fx('Two roots of one',
          N('Some cheats are worse: five hundred and sixty one fools the test for every a that shares no factor with it.', 'So look closer, at the numbers whose square leaves one.', 'With a prime, like thirty one, there are just two: one and minus one.', 'With thirty three, there are four.', 'So on the way to a to the n minus one, stop and look.', 'If one comes from squaring something that was not plus or minus one, n is caught.'),
          [T(60, 138, 'modulo $31$, a prime', 2, 'gold', 23), T(60, 318, 'modulo $33=3\\cdot11$', 3, 'rose', 23), T(480, 480, 'only $\\pm1$ may square to $1$ if $n$ is prime', 5, 'lime', 25, 'c')],
          (g, q) => {
            const { at, on, C, dot, say } = q; [[31, 205, 2, [1, 30], C.gold], [33, 385, 3, [1, 10, 23, 32], C.rose]].forEach(([n, y, k, L, c]) => { const sw = cl(at(k) / 2.4) * n; for (let x = 1; x < n; x++) { const X = 30 + x * 27.3, hit = L.includes(x) && sw >= x; fade(g, on(1), () => { dot(g, X, y, hit ? 15 : 6, hit ? c : C.dim); if (hit) { say(String(x), X, y + 1, '#0a1914', 18); say(x === 1 ? '1' : x === n - 1 ? '−1' : '?', X, y + 36, c, 22); } }); } if (sw > 0 && sw < n) { const x = 30 + sw * 27.3; q.line(g, x, y - 30, x, y + 26, C.lime, 3); } });
          }),
        { k: 'calc', h: 'Catch the cheat', q: 'Test $561$ with $a=2$, watching the square roots on the way.', qn: 'Test five hundred and sixty one with a equals two, watching the square roots on the way.',
          fig: [...[['2^{35}', '263'], ['2^{70}', '166'], ['2^{140}', '67'], ['2^{280}', '1'], ['2^{560}', '1']].flatMap(([a, b], i) => [S(T(680, 150 + i * 70, `$${a}$`, null, 'ink', 25, 'c'), 1), S(T(820, 150 + i * 70, `$${b}$`, null, i === 2 ? 'rose' : i > 2 ? 'lime' : 'ink', 28, 'c'), 1), ...(i < 4 ? [S({ t: 'arrow', x1: 820, y1: 171 + i * 70, x2: 820, y2: 199 + i * 70, col: i === 2 ? 'rose' : 'dim', w: 2.6 }, 1)] : [])]), S({ t: 'circle', x: 820, y: 290, r: 27, col: 'rose' }, 2)],
          steps: [
            { s: '$560=2^4\\cdot35$', why: 'split off all the twos', n: 'Take all the twos out of five hundred and sixty. That leaves thirty five.' },
            { s: '$2^{35}\\equiv263$, then $166,\\;67,\\;1,\\;1$', why: 'square four times', n: 'So start at two to the thirty five, which leaves two hundred and sixty three, and square: a hundred and sixty six, sixty seven, one, one.' },
            { s: '$67^2\\equiv1$, but $67\\ne\\pm1$: not prime', why: 'the last step passes Fermat; this one does not', n: 'The last line says one, so Fermat is fooled. But sixty seven squared gives one, and sixty seven is not plus or minus one. Caught.' },
            { s: '$561\\mid66\\cdot68$, and $\\gcd(66,561)=33$', why: '$67^2-1=(67-1)(67+1)$', n: 'And a bonus: sixty seven squared minus one is sixty six times sixty eight, and sixty six shares thirty three with our number. This time you even get a factor.' } ] },
        { k: 'def', term: 'Miller and Rabin\'s test', text: 'Repeat this with random $a$. A number that is not prime passes one round with chance at most $\\frac14$, so $40$ rounds with chance at most $4^{-40}\\approx8\\times10^{-25}$.',
          n: 'That is the Miller Rabin test. A number that is not prime survives one round with chance at most a quarter. After forty rounds you should worry more about a broken chip.' },
      ] },

      { t: 'Take it apart', sub: 'Why the thief gives up', s: [
        fx('A square with a bite',
          N('Question three: now you are the thief.', 'Your number is eight thousand and fifty one.', 'It is nearly a square: ninety squared is eight thousand one hundred, which is forty nine too many.', 'And forty nine is a square too, so bite it out of the corner.', 'Now slide the strip on top round to the side.', 'A rectangle: ninety seven by eighty three.', 'One try, because the two factors were close to the root.'),
          [T(560, 150, '$8051 = 90^2 - 7^2$', 3, 'gold', 27), T(560, 215, '$=(90+7)(90-7)$', 5, 'ink', 27), T(560, 280, '$=97\\cdot83$', 5.4, 'lime', 30), T(560, 410, 'try $x$ just above $\\sqrt n$:', 6, 'dim', 22), T(560, 448, 'is $x^2-n$ a square?', 6.3, 'dim', 22)],
          (g, q) => {
            const { on, C, say } = q, s = 4.1, x = 75, y = 130, A = 90 * s, B = 7 * s; fade(g, on(1), () => box(g, x, y + B, A, A - B, 'rgba(232,189,98,.72)', C.gold, 2)); const e = on(4, 1.8), bite = on(3), w = A - B;
            fade(g, on(1), () => { g.save(); if (e > 0) { const cx = mix(x + w / 2, x + A + B / 2, e), cy = mix(y + B / 2, y + B + w / 2, e) - Math.sin(e * PI) * 26; g.translate(cx, cy); g.rotate(e * PI / 2); box(g, -w / 2, -B / 2, w, B, 'rgba(140,200,255,.8)', C.blue, 2); } else box(g, x, y, w, B, 'rgba(232,189,98,.72)', C.gold, 2); g.restore(); }); fade(g, on(1) * (1 - bite), () => box(g, x + w, y, B, B, bite > 0 ? C.rose : 'rgba(232,189,98,.72)', C.gold, 2)); fade(g, bite * (1 - on(4)), () => { g.setLineDash([5, 4]); box(g, x + w, y, B, B, null, C.rose, 2); g.setLineDash([]); say('7²', x + A + 24, y + B / 2, C.rose, 22); });
            fade(g, on(2) * (1 - on(4)), () => { say('90', x + A / 2, y + A + 22, C.ink, 23); say('90', x - 24, y + A / 2, C.ink, 23); }); fade(g, on(5), () => { say('97', x + (A + B) / 2, y + A + 22, C.lime, 24); say('83', x - 24, y + B + w / 2, C.lime, 24); });
          }),
        { k: 'q', q: 'Take $5959$ apart the same way. ($\\sqrt{5959}=77.2$) What is its larger factor?', qn: 'Take five thousand nine hundred and fifty nine apart the same way. Its root is seventy seven point two. What is its larger factor?',
          o: ['$59$', '$80$', '$101$', '$103$'], c: 2, a: '$80^2-5959=441=21^2$, so $101\\cdot59$',
          w: ['$x=78$: $125$, no. $\\;x=79$: $282$, no. $\\;x=80$: $441=21^2$', '$80$ is $x$ itself; the factors are $80\\pm21$', 'So a key from a prime and the next prime is worthless: one try finds it'],
          an: 'A hundred and one. Seventy eight and seventy nine fail, eighty leaves four hundred and forty one, twenty one squared. So the factors are eighty plus and minus twenty one. Never build a key from two neighbours.' },
        fx('A walk that bites its tail',
          N('If the factors are far apart, take a walk.', 'Square, add one, keep the remainder, repeat.', 'We walk modulo ten thousand five hundred and forty one, but watch it modulo a hidden factor, eighty three.', 'Few places, so the walk soon steps on its own tail: this is Pollard\'s rho.', 'You cannot see that clock.', 'So send two walkers, one twice as fast.', 'When they meet on the hidden clock, their difference is a multiple of eighty three, and one gcd pulls the factor out.'),
          [T(560, 145, '$x\\to x^2+1$', 1, 'gold', 27), T(560, 205, '$n=10\\,541$', 2, 'ink', 25), T(560, 245, 'seen modulo $83$', 2.4, 'blue', 23), T(560, 330, 'about $\\sqrt p$ steps', 3, 'rose', 25), T(560, 440, '$\\gcd(x_i-x_{2i},\\,n)=83$', 6.3, 'lime', 26)],
          (g, q) => {
            const { at, sec, on, C, dot, say, K } = q, d = (sec(4) - sec(1)) / 9.5; for (let i = 0; i < 9; i++) { const a = RP[i], b = RP[RI(i + 1)], e = ease((at(1) - (i + .4) * d) / (d * .8)), L = Math.hypot(b[0] - a[0], b[1] - a[1]), ux = (b[0] - a[0]) / L * 24, uy = (b[1] - a[1]) / L * 24; if (e > 0) K.arrow(g, a[0] + ux, a[1] + uy, b[0] - ux, b[1] - uy, i === 8 ? C.rose : C.dim, i === 8 ? 4 : 2.6, e, 12); } RP.forEach((p, i) => fade(g, ease((at(1) - i * d) / .4), () => { dot(g, p[0], p[1], 21, i < 4 ? '#2b5245' : C.blue); say(String(RHO[i]), p[0], p[1] + 1, i < 4 ? C.ink : '#0a1914', 19); }));
            if (at(5) > 0) { const T0 = (sec(6.5) - sec(5)) / 5, z = Math.min(5, at(5) / T0), st = (v, c, r) => { const m = Math.floor(v), f = ease(v - m), a = RP[RI(m)], b = RP[RI(m + 1)]; g.strokeStyle = c; g.lineWidth = 5; g.beginPath(); g.arc(mix(a[0], b[0], f), mix(a[1], b[1], f), r, 0, TAU); g.stroke(); }; st(z, C.gold, 27); st(2 * z, C.rose, 34); if (z >= 5) { const p = RP[RI(5)]; say('met!', p[0] - 6, p[1] - 50, C.lime, 24); } }
          }),
        { k: 'q', q: 'The smallest factor of $n$ has $20$ digits. At $10^9$ steps a second, about how long does rho need?', qn: 'The smallest factor of n has twenty digits. At a billion steps a second, about how long does rho need?',
          o: ['ten seconds', 'a day', '$3200$ years', 'longer than the universe is old'], c: 0, a: '$\\sqrt{10^{20}}=10^{10}$ steps: ten seconds',
          w: ['Rho needs about $\\sqrt p$ steps, and $p\\approx10^{20}$', '$3200$ years is dividing by everything up to $p$', 'For $300$ digits rho needs $10^{150}$ steps, and that really is hopeless'],
          an: 'Ten seconds. The root of ten to the twenty is ten to the ten. Plain division would take three thousand two hundred years.' },
        fx('The gap that guards your bank',
          N('Now put it side by side, for primes of three hundred digits.', 'A test takes about a thousand squarings: ten to the three.', 'A billion steps a second since the universe began: under ten to the twenty seven.', 'Rho: ten to the hundred and fifty.', 'Dividing: ten to the three hundred.', 'Cleverer methods exist, and the record for a key like this stands at two hundred and fifty digits, in two thousand and twenty.', 'But nobody has proved that it must be hard.'),
          [...[['one test', 1, 'lime'], ['universe so far', 2, 'dim'], ["Pollard's rho", 3, 'rose'], ['dividing', 4, 'rose']].map(([s, k, c], i) => T(250, 165 + i * 78, s, k, c, 22, 'r')), T(480, 462, 'record: a product of $250$ digits ($2020$)', 5, 'gold', 23, 'c'), T(480, 505, 'proof that it must be hard: none', 6, 'blue', 23, 'c')],
          (g, q) => { const { on, C, line, say } = q; line(g, 275, 130, 275, 430, C.axis, 2); [[3, 1, C.lime], [27, 2, C.dim], [150, 3, C.rose], [300, 4, C.rose]].forEach(([v, k, c], i) => { const e = on(k, i > 1 ? 1.6 : .8), y = 165 + i * 78, w = v * 1.83 * e; if (e > 0) { box(g, 277, y - 20, w, 40, c); fade(g, e, () => { say('10', 277 + w + 22, y + 3, C.ink, 23); say(String(v), 277 + w + 36, y - 9, C.ink, 16, 'left'); }); } }); }),
        { k: 'tip', more: true, h: 'A machine that hears the period', p: 'Shor, $1994$: find the smallest $r$ with $a^r\\equiv1$. If $r$ is even and $a^{r/2}\\ne\\pm1$, then $\\gcd(a^{r/2}-1,\\,n)$ is a factor. No ordinary computer is known to find $r$ fast. Locks that do not need primes became standard in $2024$.',
          n: N('You have seen the thief of the future already.', 'In five hundred and sixty one, a strange root of one gave a factor for free.', 'In nineteen ninety four, Peter Shor showed that a quantum computer could find such roots quickly.', "Today's machines are far too small, but the new locks are ready.") },
      ] },

      { t: 'On paper', sub: 'An exam-style question', s: [
        { k: 'xq', ctx: 'Let $n=2021$.', ctxn: 'Let n be two thousand and twenty one.',
          parts: [
            { q: 'Estimate how many primes lie between $2000$ and $2100$.', qn: 'Estimate how many primes lie between two thousand and two thousand one hundred.', m: 2,
              a: ['M1 Density $\\dfrac1{\\ln2050}=\\dfrac1{7.63}$', 'A1 $\\dfrac{100}{7.63}\\approx13$'],
              w: 'The true number is $14$.',
              an: 'The method mark is for the density, one over the natural log of a number in between. A hundred over seven point six three is thirteen. The true count is fourteen.' },
            { q: 'A computer finds $2^{2020}\\equiv661$ modulo $2021$. What follows, and why?', qn: 'A computer finds that two to the two thousand and twenty leaves six hundred and sixty one. What follows, and why?', m: 2,
              a: ['M1 If $n$ were prime, Fermat would give $2^{n-1}\\equiv1$', 'A1 $661\\ne1$, so $2021$ is not prime'],
              an: 'Say what would happen for a prime: the remainder would be one. It is not, so the number is not prime. No factor needed.' },
            { q: 'Find its factors, and say why such a number would make a bad key.', qn: 'Find its factors, and say why such a number would make a bad key.', m: 4,
              a: ['M1 $\\sqrt{2021}=44.96$, so try $x=45$', 'A1 $45^2-2021=4=2^2$', 'A1 $2021=(45-2)(45+2)=43\\cdot47$', 'B1 The factors are close, so this search ends at once, however long the number is'],
              an: 'Start just above the root, at forty five. Its square is four too many, and four is a square, so forty three times forty seven. The last mark is for saying that close factors are found at once, however long the number is.' } ] },
        { k: 'sum', p: ['Near $x$ about one number in $\\ln x$ is prime', 'Euler\'s product: primes never end', 'Fermat and Miller–Rabin: "not prime" without a factor', 'Close factors: $x^2-n$. Small factors: rho', 'Testing is fast, splitting is not'], at: [1, 2, 3, 4, 5],
          n: N('So, back to that computer guessing away.', 'It finds primes because about one number in log x is prime.', 'They never run out, by Euler\'s product.', 'It knows a prime by its powers, not by dividing.', 'A thief gets close factors, and small ones.', 'Large ones, far apart, keep their secret, as far as anyone knows.', 'The lectures add prime classes, twin primes, and one more trick of Pollard\'s.') },
      ] },
    ],
  });
})();
