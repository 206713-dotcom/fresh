// Probability, topic 4: The long run. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: what chance does gold, the true value lime, a spread or a helper blue, what is lost rose, a probability violet.
(function () {
  const PI = Math.PI;
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, sy: e => `(${y + h}-${ky}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2, dash: [7, 6] }, o);
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const curve = (b, f, a, c, o, n) => Object.assign({ t: 'path', pts: Array.from({ length: (n || 120) + 1 }, (_, i) => { const x = a + (c - a) * i / (n || 120); return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 3.2 }, o);
  // a smooth 0 to 1 between a and a + d seconds
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };
  const GOLD = 'rgba(245,205,110,.42)', RED = 'rgba(240,110,110,.75)';

  // real chance, from a fixed seed: the walks below are played out, not drawn by hand
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; };
  const walk = (seed, p, from, lo, hi, max) => { const R = rng(seed); let s = from; const q = [s]; while (q.length <= max && s > lo && s < hi) { s += R() < p ? 1 : -1; q.push(s); } return q; };
  const thin = (q, k) => q.map((v, i) => [i, v]).filter((_, i) => i % k === 0 || i === q.length - 1);
  const track = (b, q, k, o) => Object.assign({ t: 'path', pts: thin(q, k).map(([i, v]) => [b.X(i), b.Y(v)]), col: 'gold', w: 2.2 }, o);

  const ev = box(400, 150, 500, 320, [0, 8400], [0, 200]);
  const coin = walk(2496, 0.5, 0, -1e9, 1e9, 2000), gap = box(90, 150, 360, 320, [0, 2000], [-20, 80]), share = box(560, 150, 350, 320, [0, 2000], [0.4, 0.8]);
  const shp = coin.map((d, i) => i ? (1 + d / i) / 2 : 1).map((v, i) => [i, v]).filter(([i]) => i > 9 && (i < 60 || i % 8 === 0));
  // the bell of the average, getting narrower: strips whose heights follow the spread
  const nb = box(80, 140, 560, 340, [-3, 3], [0, 1.72]), nx = Array.from({ length: 60 }, (_, i) => -2.95 + 0.1 * i);
  const bell = (s0, s1, at, until) => nx.filter(x => Math.abs(x) < 3.3 * s0).map(x => { const s = `(${s0}-${(s0 - s1).toFixed(3)}*${go(0.1, 1.6)})`; return seg(nb.X(x), nb.Y(0) - 2, nb.X(x), nb.sy(`0.3989/${s}*exp(-${(x * x / 2).toFixed(4)}/${s}^2)`), Math.abs(x) < 0.6 ? GOLD : RED, { w: 8.4, at, until, dur: 0.01 }); });
  const LT = '(1.5*sin(0.75*t))', LX = `(480+150*tan${LT})`;
  const conv = (a, b) => { const r = Array(a.length + b.length - 1).fill(0); a.forEach((x, i) => b.forEach((y, j) => { r[i + j] += x * y; })); return r; };
  const one = [0.4, 0.1, 0.05, 0.05, 0.4], two = conv(one, one), four = conv(two, two), twelve = conv(conv(four, four), four);
  const bin = (() => { const q = []; let c = 1; for (let k = 0; k <= 100; k++) { q.push(c * Math.pow(2, -100)); c = c * (100 - k) / (k + 1); } return q.slice(35, 66); })();
  // the chance to win from a pounds: staircase of 40 steps of 5 pounds, the table tilting from fair to unfair
  const st = box(90, 140, 480, 330, [0, 200], [0, 1]), sx = Array.from({ length: 40 }, (_, i) => 5 * (i + 1)), LN = `(0.0001+0.05396*${go(0.3, 4)})`;
  const stairs = (e, at, until) => sx.map(a => seg(st.X(a - 2.5), st.Y(0) - 2, st.X(a - 2.5), st.sy(e(a)), 'rgba(190,150,255,.62)', { w: 9.4, at, until, dur: 0.01 }));
  const rung = i => 130 + 100 * i;
  const home = walk(1321, 0.5, 1, 0, 1e9, 900), hb = box(80, 130, 480, 350, [0, 680], [0, 44]);
  const plane2 = (() => { const R = rng(162), P = [[250, 320]]; let x = 0, y = 0; do { const k = Math.floor(R() * 4); x += [1, -1, 0, 0][k]; y += [0, 0, 1, -1][k]; P.push([250 + 19 * x, 320 - 19 * y]); } while (x || y); return P; })();
  const iso = p => [700 + 15 * (p[0] - p[1]) * 0.87, 395 - 15 * p[2] + 15 * (p[0] + p[1]) * 0.42];
  const cube3 = (() => { const R = rng(1335), p = [0, 0, 0], P = [iso(p)]; for (let i = 0; i < 160; i++) { const k = Math.floor(R() * 6); p[k >> 1] += k & 1 ? 1 : -1; P.push(iso(p)); } return P; })();

  BVL.add('prob-t4', {
    title: 'The long run',
    intro: 'Two people bet the same hundred pounds on the same wheel. One doubles it half the time, the other almost never. On the way to the reason: why averages settle, why everything turns into a bell, and how to solve a random walk by looking one step ahead.',
    chapters: [
      { t: 'The careful gambler', sub: 'Same wheel, same money', s: [
        { k: 'draw', h: 'Two ways to double a hundred pounds',
          n: 'Two people walk up to the same roulette wheel. Each wants to double a hundred pounds. Ann puts the lot on red, once. She wins forty nine times in a hundred. Ben is careful. One pound at a time, until he has two hundred or nothing. Here are four of his evenings. He gets there less than one time in two hundred. So what did the careful man do wrong?',
          items: [
            dash(70, ev.Y(200), 905, ev.Y(200), 'lime', { at: 1 }), dash(70, ev.Y(0), 905, ev.Y(0), 'rose', { at: 1 }), say(70, ev.Y(200) + 21, '£200', { col: 'lime', at: 1 }), say(70, ev.Y(0) + 22, 'nothing', { col: 'rose', at: 1 }),
            say(215, 120, 'Ann: one bet', { al: 'c', col: 'gold', px: 22, at: 2 }), dot(215, ev.Y(100), 'gold', { r: 10, at: 1 }), say(190, ev.Y(100), '£100', { al: 'r', at: 1 }),
            arr(222, ev.Y(100) - 12, 262, ev.Y(200) + 8, 'lime', { at: 3 }), arr(222, ev.Y(100) + 12, 262, ev.Y(0) - 8, 'rose', { at: 3 }), say(262, ev.Y(150) + 6, '$0.486$', { px: 23, col: 'lime', at: 3 }), say(262, ev.Y(50) - 6, '$0.514$', { px: 23, col: 'rose', at: 3.4 }),
            say(650, 120, 'Ben: £1 at a time', { al: 'c', col: 'gold', px: 22, at: 4 }), seg(ev.X(0), ev.Y(0), ev.X(0), ev.Y(200), 'dim', { w: 1.8, at: 5 }), dot(ev.X(0), ev.Y(100), 'gold', { at: 5 }),
            ...[[7, 'blue'], [6, 'gold'], [20, 'violet'], [12, 'orange']].map(([s, c], i) => track(ev, walk(s, 18 / 37, 100, 0, 200, 20000), 20, { col: c === 'orange' ? 'gold2' : c, at: 6, dur: 7 + i })),
            say(900, ev.Y(0) + 22, 'about 8000 bets', { al: 'r', col: 'dim', px: 18, at: 6 }), say(900, 175, '$0.0045$', { al: 'r', px: 27, col: 'rose', at: 7 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 0.3, 0.6, 1], p: ['Prove that averages settle, in two lines', 'Turn a sum of almost anything into a bell, and use it', 'Say how far a random walk gets', 'Find the chance of ruin, and explain Ben’s evenings'],
          n: 'Averages settle down, sums turn into bells, and a walk of coin tosses ends in ruin. Ben is waiting at the end.' },
      ] },

      { t: 'Averages settle down', sub: 'And nothing pulls them', s: [
        { k: 'draw', h: 'Four people, four hundred throws each',
          n: 'Throw a die again and again, and keep the average so far. Four people do it. The start is chaos: throw one six, and your average is six. Now wait. All four drift to three and a half, and stay. The dashed lines are two standard deviations, and they close in like one over root n. Nobody is steering.',
          items: [
            { t: 'paths', cx: 480, cy: 300, w: 720, hh: 340, src: 'die', avg: 1, n: 400, m: 4, y: [1, 6], base: 1, mu: 3.5, env: 3.416, lines: [{ v: 3.5, lab: '3.5', col: 'lime' }], ticks: [100, 200, 300, 400], _w: 1.2, dur: 13, at: 0 },
            say(118, 116, 'average so far', { col: 'dim', px: 18, at: 0 }), say(840, 515, 'throws', { col: 'dim', al: 'r', px: 18, at: 0 }), say(540, 190, '$3.5\\pm\\dfrac{2\\sigma}{\\sqrt n}$', { px: 23, col: 'lime', at: 5 }) ] },
        { k: 'draw', h: 'A coin that started with too many heads',
          n: 'Most people think chance makes up for things. So take a coin that began with sixty heads in a hundred. It is twenty ahead. Does it come back? The coin has no memory. On average, later tosses add nothing, so expect to stay twenty ahead. But look at the share. Sixty percent sinks to fifty one. Chance does not correct its mistakes. It drowns them.',
          items: [
            gap.ax({ at: 1, xt: [1000, 2000], yt: [[20, '20'], [40, '40'], [60, '60']] }), say(gap.X(1000), 122, 'heads minus tails', { al: 'c', px: 21, at: 1 }), dash(gap.X(0), gap.Y(0), gap.X(2000), gap.Y(0), 'lime', { at: 1 }),
            track(gap, coin.slice(0, 101), 2, { at: 1, dur: 2 }), dot(gap.X(100), gap.Y(20), 'rose', { at: 2 }), Object.assign(track(gap, coin, 8, { at: 4, dur: 9 })), dash(gap.X(100), gap.Y(20), gap.X(2000), gap.Y(20), 'rose', { at: 5 }), say(gap.X(60), gap.Y(0) + 44, 'expected: 20 ahead', { col: 'rose', px: 18, at: 5 }),
            share.ax({ at: 6, xt: [1000, 2000], yt: [[0.5, '0.5'], [0.6, '0.6'], [0.7, '0.7']] }), say(share.X(1000), 122, 'share of heads', { al: 'c', px: 21, at: 6 }), dash(share.X(0), share.Y(0.5), share.X(2000), share.Y(0.5), 'lime', { at: 6 }), { t: 'path', pts: shp.map(([i, v]) => [share.X(i), share.Y(v)]), col: 'gold', w: 2.4, at: 6, dur: 5 }, dot(share.X(100), share.Y(0.6), 'rose', { at: 6.4 }),
            say(gap.X(2000), gap.Y(0) + 44, 'tosses', { al: 'r', col: 'dim', px: 18, at: 1 }), say(share.X(2000), share.Y(0.4) + 44, 'tosses', { al: 'r', col: 'dim', px: 18, at: 6 }) ] },
        { k: 'q', q: 'A fair coin shows $80$ heads in its first $100$ tosses. How many heads do you expect after $500$ tosses?', qn: 'A fair coin shows eighty heads in its first hundred tosses. How many heads do you expect after five hundred?',
          o: ['$250$', '$280$', '$400$', '$220$'], c: 1, a: '$80+\\frac12\\times400=280$', w: ['The next $400$ tosses bring $200$ on average, whatever came before', '$250$ expects the coin to pay back its $30$ extra heads', '$400$ thinks the luck goes on at $80\\%$', '$220$ expects it to overpay'],
          an: 'Two hundred and eighty. You have eighty, and four hundred more tosses bring two hundred. Two hundred and fifty makes the coin pay back.' },
      ] },

      { t: 'Two lines of proof', sub: 'Markov, Chebyshev, and the law', s: [
        { k: 'draw', h: 'How many can earn three times the average?',
          n: 'Here is why it has to happen. Nine people earn three thousand pounds a month on average. How many could earn nine thousand or more? There are twenty seven thousand pounds in the room. Hand out nine thousand each. After three people, it is gone. So at most a third. That is Markov’s inequality, and all it needs is that nothing is negative.',
          items: [
            { t: 'chart', x: 90, y: 190, w: 760, h: 270, vals: [3, 3, 3, 3, 3, 3, 3, 3, 3], to: [9, 9, 9, 0, 0, 0, 0, 0, 0], toAt: 4, cols: ['gold', 'gold', 'gold', 'blue', 'blue', 'blue', 'blue', 'blue', 'blue'], max: 9, unit: 'k', px: 20, at: 1 },
            dash(90, 190 + 180, 850, 190 + 180, 'lime', { at: 1.5 }), say(862, 370, 'mean', { col: 'lime', at: 1.5 }), dash(90, 190, 850, 190, 'rose', { at: 2 }), say(862, 190, '£9k', { col: 'rose', at: 2 }),
            say(620, 260, '$P(X\\ge a)\\le\\dfrac{E(X)}a$', { px: 29, col: 'violet', al: 'c', at: 6.5 }), say(620, 322, 'for $X\\ge0$', { al: 'c', px: 21, at: 7.4 }) ] },
        { k: 'eq', h: 'Markov, used on the square', at: [1, 2, 4, 5],
          lines: ['(X-\\mu)^2\\ge0,\\qquad E\\big((X-\\mu)^2\\big)=\\sigma^2', 'P\\big(|X-\\mu|\\ge k\\sigma\\big)\\le\\frac{\\sigma^2}{k^2\\sigma^2}=\\frac1{k^2}', '\\operatorname{Var}(\\bar X_n)=\\frac{n\\sigma^2}{n^2}=\\frac{\\sigma^2}n', 'P\\big(|\\bar X_n-\\mu|\\ge\\varepsilon\\big)\\le\\frac{\\sigma^2}{n\\varepsilon^2}\\to0'], box: 3,
          n: 'Now a trick. The squared distance from the mean is never negative, and its average is the variance. Put that into Markov: being k standard deviations away has chance at most one over k squared. That is Chebyshev, for any shape. An average of n copies has variance sigma squared over n. So the chance of missing by epsilon goes to nought. That is the law of large numbers.' },
        { k: 'draw', h: 'The same picture, moving',
          n: 'See it happen. This is where one value may land, red outside a narrow gate around the truth. Most of it is outside. Average four, and the hill is half as wide. Average sixteen, and it halves again. The gate never moved. The red ran out.',
          items: [
            ...bell(1, 1, 1, 3), ...bell(1, 0.5, 3, 4), ...bell(0.5, 0.25, 4), seg(nb.X(-3), nb.Y(0), nb.X(3), nb.Y(0), 'dim', { at: 1 }),
            seg(nb.X(-0.6), nb.Y(0) + 8, nb.X(-0.6), nb.Y(1.65), 'lime', { at: 1.4 }), seg(nb.X(0.6), nb.Y(0) + 8, nb.X(0.6), nb.Y(1.65), 'lime', { at: 1.4 }), say(nb.X(0), nb.Y(0) + 26, '$\\mu\\pm\\varepsilon$', { al: 'c', col: 'lime', px: 23, at: 1.4 }),
            say(690, 210, '$n=1$', { px: 30, at: 1, until: 3 }), say(690, 210, '$n=4$', { px: 30, at: 3, until: 4 }), say(690, 210, '$n=16$', { px: 30, at: 4 }), say(690, 275, 'outside: $55\\%$', { px: 25, col: 'rose', at: 2, until: 3 }), say(690, 275, 'outside: $23\\%$', { px: 25, col: 'rose', at: 3.5, until: 4 }), say(690, 275, 'outside: $1.6\\%$', { px: 25, col: 'rose', at: 4.5 }), say(690, 358, 'spread $\\dfrac{\\sigma}{\\sqrt n}$', { px: 25, at: 3.5 }) ] },
        { k: 'calc', h: 'Asking people', q: 'A poll should be within $3$ points of the truth with probability at least $95\\%$. How many people are enough, by Chebyshev?', qn: 'A poll should be within three percentage points of the truth, with probability at least ninety five percent. How many people are enough, by Chebyshev?',
          fig: [{ t: 'people', x: 610, y: 170, n: 60, per: 10, gap: 32, size: 25, mark: [1, 4, 5, 9, 12, 13, 17, 18, 22, 24, 27, 28, 30, 33, 36, 38, 39, 41, 44, 45, 47, 50, 52, 53, 56, 58, 59, 20, 7, 15, 34], col: 'gold' }, say(754, 430, 'gold: yes, with share $p$', { al: 'c' })],
          steps: [
            { s: 'One answer: $\\sigma^2=p(1-p)\\le\\frac14$', why: 'largest at $p=\\frac12$', n: 'One answer is yes or no, with variance p times one minus p. Whatever p is, that is at most a quarter.' },
            { s: '$\\dfrac{1/4}{n\\times0.03^2}\\le0.05$', why: 'the chance of missing by $0.03$', n: 'So the chance of missing is at most a quarter, over n times nought point nought three squared. We want that under five percent.' },
            { s: '$n\\ge\\dfrac{0.25}{0.0009\\times0.05}=5556$', why: 'round up', n: 'Five thousand five hundred and fifty six people. And the size of the country never came up.' } ] },
        { k: 'q', q: '$X$ has mean $50$ and variance $25$. What can you say about $P(|X-50|\\ge10)$, knowing nothing else?', qn: 'X has mean fifty and variance twenty five. What can you say about the chance of being ten or more away from fifty, knowing nothing else?',
          o: ['It is about $4.6\\%$', 'It is at most $25\\%$', 'It is at most $50\\%$, and no better', 'It is exactly $25\\%$'], c: 1, a: '$\\sigma=5$, so $10=2\\sigma$: at most $\\frac1{2^2}=25\\%$', w: ['$4.6\\%$ is true for a bell, and nobody said it is one', '$50\\%$ forgets to square the $2$', 'Chebyshev is a ceiling, not the value'],
          an: 'At most a quarter. Ten is two standard deviations, and one over two squared is a quarter. Four point six percent is only for a bell. And it is a ceiling, not the value.' },
      ] },

      { t: 'An average that never settles', sub: 'The law needs a mean', s: [
        { k: 'draw', h: 'A lamp and a long wall',
          n: 'The proof needed a mean. What if there is none? Put a lamp in front of an endless wall, and turn it to a random angle. Most spots land close by. But when the beam runs almost along the wall, it hits a mile away. Those rare, huge values ruin the sum: there is no mean. This is the Cauchy distribution. The average of a million spots is exactly as spread out as a single one. Averaging buys you nothing.',
          items: [
            seg(0, 190, 960, 190, 'ink', { w: 5, at: 2 }), dash(480, 340, 480, 196, 'dim', { at: 2 }), dot(480, 340, 'gold2', { r: 13, at: 2 }), seg(480, 340, LX, 192, 'gold', { w: 4, at: 2 }), { t: 'mover', x: LX, y: 190, r: 10, col: 'gold2', at: 2 },
            ...[-2.4, -1.5, -1.1, -0.8, -0.55, -0.35, -0.2, -0.05, 0.1, 0.25, 0.45, 0.65, 0.95, 1.3, 2].map((v, i) => dot(480 + 150 * v, 160, 'gold', { r: 5, at: 3 + i * 0.05 })), say(480, 128, 'most land here', { al: 'c', px: 19, at: 3 }), arr(790, 128, 940, 128, 'rose', { at: 4 }), say(778, 128, 'a few, far away', { al: 'r', col: 'rose', px: 19, at: 4 }),
            say(480, 440, '$\\displaystyle\\int_{-\\infty}^{\\infty}|x|\\,\\frac{1}{\\pi(1+x^2)}\\,dx=\\infty$', { al: 'c', px: 26, col: 'violet', at: 5 }), say(480, 505, 'no mean, so no law', { al: 'c', col: 'rose', at: 7 }) ] },
      ] },

      { t: 'Everything turns into a bell', sub: 'The central limit theorem', s: [
        { k: 'draw', h: 'Start with something ugly',
          n: 'Averages settle. But how do they wobble on the way? Here is an ugly distribution: nearly always at one end or the other. Add two copies. Still ugly. Add four, and the tallest bar is in the middle. Add twelve. There it is. Start from any shape that has a variance, and you end at the same bell.',
          items: [{ t: 'hist', cx: 480, cy: 325, w: 720, hh: 290, labs: 0, fit: 1, seq: [{ p: one, lab: 'one number' }, { p: two, lab: 'the sum of 2', at: 3 }, { p: four, lab: 'the sum of 4', at: 5 }, { p: twelve, lab: 'the sum of 12', at: 6 }], curve: { at: 7 }, at: 2 }, say(480, 500, 'the value of the sum', { al: 'c', col: 'dim', px: 18, at: 2 })] },
        { k: 'def', term: 'Central limit theorem', text: 'Add $n$ independent copies, each with mean $\\mu$ and variance $\\sigma^2$. For large $n$ the sum is nearly normal, with mean $n\\mu$ and standard deviation $\\sigma\\sqrt n$. The average is nearly normal too, with mean $\\mu$ and standard deviation $\\dfrac\\sigma{\\sqrt n}$.',
          n: 'That is the central limit theorem. Only the mean and the variance survive. The rest of the shape is washed away. But single values do not change. Wages stay lopsided. It is their average that is a bell.' },
        { k: 'calc', h: 'Is this coin fair?', q: 'A coin shows $60$ heads in $100$ tosses. How likely is it that a fair coin gives $60$ or more?', qn: 'A coin shows sixty heads in a hundred tosses. How likely is it that a fair coin gives sixty or more?',
          fig: [{ t: 'hist', cx: 755, cy: 300, w: 350, hh: 270, x0: 35, p: bin, curve: 1, lpx: 17 }, { t: 'hist', cx: 755, cy: 300, w: 350, hh: 270, x0: 35, p: bin.map((v, i) => i < 25 ? 0 : v), max: bin[15] * 1.12, labs: 0, col: 'rose', step: 1 }, say(755, 480, 'number of heads', { al: 'c', col: 'dim', px: 18 })],
          steps: [
            { s: 'Mean $100\\times\\frac12=50$, $\\;\\sigma=\\sqrt{100\\times\\frac14}=5$', why: '$\\sigma\\sqrt n$, for the sum', n: 'The number of heads is a sum of a hundred tosses. Its mean is fifty, and its standard deviation is the root of twenty five: five.' },
            { s: 'The bar over $60$ starts at $59.5$', why: 'continuity correction', n: 'People leave this step out. Heads are whole numbers, and the bar over sixty begins at fifty nine and a half. So start there.' },
            { s: '$z=\\dfrac{59.5-50}5=1.9$', why: 'in standard deviations', n: 'That is one point nine standard deviations above the mean.' },
            { s: '$1-\\Phi(1.9)=0.0287$', why: 'the exact value is $0.0284$', n: 'The area beyond is nought point nought two nine. One fair coin in thirty five does this. Six hundred in a thousand, though, is more than six standard deviations out. Then I want my money back.' } ] },
        { k: 'draw', h: 'Turn it round: where is the truth?',
          n: 'In real life you have the average, and you want the truth. The average lands within one point nine six standard errors of it, ninety five times in a hundred. So go that far both ways, and call it an interval. Here are twenty five people with a sample each. Blue ones catch it. Red ones miss, and their owners have no idea.',
          items: [{ t: 'nets', cx: 370, cy: 295, w: 560, hh: 360, n: 25, seed: 4, dur: 7, at: 3 }, say(690, 190, '$\\bar x\\pm1.96\\,\\dfrac{\\sigma}{\\sqrt n}$', { px: 29, col: 'gold', at: 2 }), say(690, 270, 'catches the truth', { col: 'blue', at: 4 }), say(690, 310, 'misses it', { col: 'rose', at: 5 })] },
        { k: 'tip', warn: true, h: 'What 95% means', wrong: 'The truth is in my interval with probability $95\\%$.', strikeAt: 1, p: 'The truth does not move. The method catches it $95$ times in $100$: the chance belongs to the intervals, not to $\\mu$.',
          n: 'Everybody says this: the truth is in my interval with probability ninety five percent. No. The truth is a fixed number, and your interval has it or not. It is the method that works ninety five times in a hundred.' },
        { k: 'q', q: 'For $\\pm3\\%$ at $95\\%$, the bell needs $1068$ people instead of Chebyshev’s $5556$. How many for $\\pm1.5\\%$?', qn: 'For plus or minus three percent, the bell needs only one thousand and sixty eight people, not five and a half thousand. How many people does it need for plus or minus one and a half percent?',
          o: ['about $534$', 'about $1510$', 'about $2136$', 'about $4270$'], c: 3, a: 'Half the width needs $4$ times the people: about $4270$', w: ['The width goes like $\\dfrac1{\\sqrt n}$, and $\\dfrac1{\\sqrt4}=\\dfrac12$', '$2136$ doubles $n$: that only divides the width by $1.41$', '$1510$ multiplies by $\\sqrt2$ instead of $2^2$'],
          an: 'About four thousand two hundred and seventy. The width goes like one over root n, so half the width costs four times the people.' },
      ] },

      { t: 'A walk made of coin tosses', sub: 'How far does it get?', s: [
        { k: 'draw', h: 'Left or right, each with a half',
          n: 'Now don’t average. Just keep adding. Start at nought, and each toss moves you one up or one down. The mean stays nought. You do not. Each step has variance one, and variances add up to n. So the typical distance is root n. After four hundred steps, you are about twenty away.',
          items: [
            { t: 'paths', cx: 480, cy: 300, w: 730, hh: 350, n: 400, m: 6, y: [-55, 55], env: 2, ticks: [100, 200, 300, 400], seed: 280, _w: 0.3, dur: 13, at: 2 }, say(122, 112, 'position', { col: 'dim', px: 18, at: 2 }), say(850, 515, 'steps', { col: 'dim', al: 'r', px: 18, at: 2 }),
            say(150, 165, '$E(S_n^2)=n$', { px: 25, col: 'violet', at: 4 }), say(150, 440, 'typical distance $\\sqrt n$', { px: 23, col: 'violet', at: 5 }), say(852, 190, '$2\\sqrt n$', { px: 22, col: 'lime', at: 6.5 }) ] },
        { k: 'q', q: 'A molecule of scent wanders at random and needs about $3$ hours to get $1$ m from the cake. How long for $2$ m?', qn: 'A molecule of scent wanders about at random. It needs about three hours to get one metre from the cake. How long does it need for two metres?',
          o: ['$4.2$ hours', '$6$ hours', '$9$ hours', '$12$ hours'], c: 3, a: '$12$ hours: twice as far takes $2^2=4$ times as long', w: ['Distance $\\approx\\sqrt n$, so $n\\approx$ distance$^2$', '$6$ h is for walking straight', '$4.2$ h multiplies by $\\sqrt2$: the root is on the wrong side', '$9$ h squares the hours instead of the distance'],
          an: 'Twelve hours. Distance is the root of the time, so twice as far takes four times as long. If you smell the cake at once, thank the draught.' },
      ] },

      { t: 'All or nothing', sub: 'Look one step ahead', s: [
        { k: 'draw', h: 'The chance from here',
          n: 'Put a wall at each end. At nought you are ruined. At N you go home happy. You win a round with chance p, and lose it with chance q. Call your chance of reaching N, from a pounds, P of a. Now play just one round. You are next door, and the game starts again from there. So P of a is p times the chance on the right, plus q times the chance on the left.',
          items: [
            seg(rung(0), 330, rung(7), 330, 'dim', { at: 0 }), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => dot(rung(i), 330, i === 0 ? 'rose' : i === 7 ? 'lime' : 'dim', { r: i % 7 ? 8 : 15, at: 0 })), say(rung(0), 375, '$0$', { al: 'c', px: 25, at: 1 }), say(rung(0), 412, 'ruined', { al: 'c', col: 'rose', at: 1 }), say(rung(7), 375, '$N$', { al: 'c', px: 25, at: 2 }), say(rung(7), 412, 'home happy', { al: 'c', col: 'lime', at: 2 }),
            say(rung(3), 375, '$a$', { al: 'c', px: 25, at: 4 }), say(rung(2), 375, '$a-1$', { al: 'c', px: 22, at: 6 }), say(rung(4), 375, '$a+1$', { al: 'c', px: 22, at: 6 }), dot(rung(3), 330, 'gold', { r: 15, at: 3, until: 5 }), { t: 'mover', x: `${rung(3)}+100*sin(0.9*t)*abs(sin(0.9*t))`, y: '330-46*abs(sin(1.8*t))', r: 14, col: 'gold', at: 5 },
            arr(rung(3) + 14, 262, rung(4) - 14, 262, 'lime', { at: 3 }), say(rung(3.5), 240, '$p$', { al: 'c', px: 25, col: 'lime', at: 3 }), arr(rung(3) - 14, 262, rung(2) + 14, 262, 'rose', { at: 3.5 }), say(rung(2.5), 240, '$q$', { al: 'c', px: 25, col: 'rose', at: 3.5 }),
            say(480, 150, '$P_a=p\\,P_{a+1}+q\\,P_{a-1}$', { al: 'c', px: 31, col: 'violet', at: 7 }), say(480, 480, '$P_0=0,\\qquad P_N=1$', { al: 'c', px: 25, col: 'violet', at: 7.6 }) ] },
        { k: 'eq', h: 'The steps of the staircase', at: [0, 2, 3, 5],
          lines: ['p\\,(P_{a+1}-P_a)=q\\,(P_a-P_{a-1})', 'P_{a+1}-P_a=r\\,(P_a-P_{a-1}),\\qquad r=\\frac qp', 'p=\\tfrac12:\\quad P_a=\\frac aN', 'p\\ne\\tfrac12:\\quad P_a=\\frac{1-r^a}{1-r^N}'], box: 3,
          n: 'Since p plus q is one, you can sort that by differences. Think of the chances as a staircase. Each step up is r times the step before, where r is q over p. In a fair game r is one, and N equal steps climb to one. So you are at a over N. Otherwise the steps are a geometric series, and adding it up gives the last line.' },
        { k: 'draw', h: 'Tilt the table a little',
          n: 'Here is that staircase, up to two hundred pounds. In a fair game it is a straight ramp, and half way along you are half way up. Now tilt the table to roulette. Each step is only one eighteenth bigger than the one before. But it happens two hundred times. The whole climb moves to the far end, and at a hundred pounds you are on the floor. That is Ben.',
          items: [
            st.ax({ at: 0, xt: [100, 200], yt: [0.5, 1] }), say(st.X(200), st.Y(0) + 46, 'pounds you have', { al: 'r', col: 'dim', px: 18, at: 0 }), say(st.X(0), 118, 'chance to reach 200', { col: 'dim', px: 18, at: 0 }),
            ...stairs(a => `${a / 200}`, 1, 2), ...stairs(a => `(exp(${a}*${LN})-1)/(exp(200*${LN})-1)`, 2), dash(st.X(100), st.Y(0), st.X(100), st.Y(1), 'gold', { at: 1.5 }), dot(st.X(97.5), st.Y(0.5), 'gold', { at: 1.5, until: 2 }), { t: 'mover', x: st.X(97.5), y: st.sy(`(exp(100*${LN})-1)/(exp(200*${LN})-1)`), r: 8, col: 'gold', at: 2 },
            say(620, 200, 'fair: $r=1$', { px: 24, at: 1 }), say(620, 250, 'chance $0.5$', { px: 24, col: 'gold', at: 1.5 }), say(620, 330, 'roulette: $r=\\dfrac{19}{18}$', { px: 24, at: 3 }), say(620, 400, 'chance $0.0045$', { px: 24, col: 'rose', at: 5 }) ] },
        { k: 'calc', h: 'Ben, worked out', q: 'On red, $p=\\frac{18}{37}$. Betting £1 a time, find the chance to double £10, and then £100.', qn: 'On red, your chance is eighteen over thirty seven. Betting one pound at a time, find the chance to double ten pounds, and then a hundred.',
          steps: [
            { s: '$r=\\dfrac qp=\\dfrac{19/37}{18/37}=\\dfrac{19}{18}$', why: 'losing over winning', n: 'First r: losing over winning, nineteen over eighteen. In a bad game r must be more than one. Upside down, and Ben gets rich.' },
            { s: '$N=2a:\\;\\dfrac{1-r^a}{1-r^{2a}}=\\dfrac{1}{1+r^a}$', why: '$1-r^{2a}=(1-r^a)(1+r^a)$', n: 'Doubling means N is two a. The bottom is a difference of two squares, and most of it cancels.' },
            { s: '$a=10:\\;\\dfrac1{1+1.717}=0.368$', why: 'a fair game gives $0.5$', n: 'For ten pounds, the chance is nought point three seven.' },
            { s: '$a=100:\\;\\dfrac1{1+222.9}=0.0045$', why: 'once in $224$ evenings', n: 'For a hundred, r to the hundred is two hundred and twenty three. So he makes it one evening in two hundred and twenty four.' } ] },
        { k: 'draw', h: 'What the careful man did wrong',
          n: 'Give Ben a choice of bets. One pound at a time: hopeless. Ten at a time is like having ten pounds and betting one: thirty seven percent. Fifty at a time, forty seven. The lot, once: nearly forty nine. The wheel takes a little every time you play. Ann met it once. Ben met it thousands of times, and gave the long run time to work.',
          items: [
            { t: 'chart', x: 110, y: 170, w: 740, h: 280, vals: [0.45, 36.8, 47.3, 48.6], labels: ['£1 a time', '£10 a time', '£50 a time', '£100, once'], cols: ['rose', 'gold', 'gold', 'lime'], max: 58, show: false, px: 20, at: 1, dur: 3.5 }, ...[['0.45%', 'rose'], ['36.8%', 'gold'], ['47.3%', 'gold'], ['48.6%', 'lime']].map(([v, c], i) => say(110 + 185 * (i + 0.5), 450 - 280 * parseFloat(v) / 58 - 20, v, { al: 'c', px: 24, col: c, at: [1.3, 2, 3, 4][i] })), say(480, 125, 'chance to turn £100 into £200 (a fair game: 50%)', { al: 'c', px: 22, at: 0 }), say(480, 510, 'size of each bet', { al: 'c', col: 'dim', px: 18, at: 1 }) ] },
        { k: 'q', q: 'In a fair game you have £30, bet £1 a time, and stop at £0 or £120. Your chance of reaching £120 is', qn: 'In a fair game you have thirty pounds, and stop at nothing or a hundred and twenty. What is your chance of reaching a hundred and twenty?',
          o: ['$\\frac13$', '$\\frac12$', '$\\frac14$', '$\\frac34$'], c: 2, a: '$\\dfrac aN=\\dfrac{30}{120}=\\dfrac14$', w: ['On average you win nothing: $\\frac14\\times120=30$ ✓', '$\\frac13$ is $30$ over the $90$ still to win', '$\\frac12$ thinks fair means even; $\\frac34$ is the chance of ruin'],
          an: 'A quarter: thirty over a hundred and twenty. A quarter of a hundred and twenty is thirty, so on average you gain nothing, as in any fair game.' },
      ] },

      { t: 'Does it always come home?', sub: 'For certain, and never soon', s: [
        { k: 'draw', h: 'Take the roof away',
          n: 'One more question. A fair walk starts one step from home. Does it surely get back? Put in a roof at ten. It gets home first with chance nine tenths. Raise the roof to twenty, then forty. The chance goes to one, so yes, it always comes home. But the average wait goes nine, nineteen, thirty nine, without end. It comes home for certain, and on average it takes for ever.',
          items: [
            hb.ax({ at: 1, xt: [200, 400, 600], yt: [10, 20, 40] }), say(hb.X(680), hb.Y(0) + 46, 'steps', { al: 'r', col: 'dim', px: 18, at: 1 }), track(hb, home, 1, { at: 1, dur: 14, w: 2 }), say(576, 462, 'home', { col: 'lime', at: 1 }), seg(hb.X(0), hb.Y(0), hb.X(680), hb.Y(0), 'lime', { w: 4, at: 1 }),
            dash(hb.X(0), hb.Y(10), hb.X(680), hb.Y(10), 'blue', { at: 3 }), dash(hb.X(0), hb.Y(20), hb.X(680), hb.Y(20), 'blue', { at: 5 }), dash(hb.X(0), hb.Y(40), hb.X(680), hb.Y(40), 'blue', { at: 5.5 }),
            say(626, 170, 'roof', { al: 'c', col: 'blue', at: 3 }), say(750, 170, 'home first', { al: 'c', col: 'violet', at: 4 }), say(880, 170, 'wait', { al: 'c', col: 'rose', at: 7 }),
            ...[[10, 9], [20, 19], [40, 39]].flatMap(([N, w], i) => [say(626, 225 + 60 * i, `$${N}$`, { al: 'c', px: 24, at: i ? 5 + (i - 1) * 0.5 : 3 }), say(750, 225 + 60 * i, `$\\frac{${w}}{${N}}$`, { al: 'c', px: 26, col: 'violet', at: i ? 5.2 + (i - 1) * 0.5 : 4 }), say(880, 225 + 60 * i, `$${w}$`, { al: 'c', px: 24, col: 'rose', at: 7 + i * 0.25 })]),
            say(626, 410, '$N$', { al: 'c', px: 24, at: 6 }), say(750, 410, '$1-\\frac1N$', { al: 'c', px: 25, col: 'violet', at: 6 }), say(880, 410, '$N-1$', { al: 'c', px: 24, col: 'rose', at: 8 }) ] },
        { k: 'draw', h: 'A drunk man, and a drunk bird',
          n: 'On a flat grid it is the same. This walker strays, doubles back, and finds the door. George Pólya proved that it always does. But add a third direction, and it comes back only about a third of the time. So a drunk man finds his way home. A drunk bird may never see its nest again.',
          items: [
            ...Array.from({ length: 17 }, (_, i) => i - 8).flatMap(i => [seg(250 + 19 * i, 168, 250 + 19 * i, 472, 'rgba(228,238,178,.16)', { w: 1, at: 0 }), seg(98, 320 + 19 * i, 402, 320 + 19 * i, 'rgba(228,238,178,.16)', { w: 1, at: 0 })]), { t: 'path', pts: plane2, col: 'gold', w: 2.8, at: 1, dur: 7 }, dot(250, 320, 'lime', { r: 9, at: 0 }), say(250, 130, 'on a grid', { al: 'c', px: 22, at: 0 }), say(262, 498, 'returns with chance $1$', { al: 'c', px: 21, col: 'lime', at: 2 }),
            ...[[9, 0, 0], [0, 9, 0], [0, 0, 11]].map(p => seg(...iso([0, 0, 0]), ...iso(p), 'dim', { w: 1.8, at: 3 })), { t: 'path', pts: cube3, col: 'blue', w: 2.8, at: 3, dur: 7 }, dot(...iso([0, 0, 0]), 'lime', { r: 9, at: 3 }), dot(...cube3[160], 'blue', { r: 8, at: 4.6 }), say(700, 130, 'in space', { al: 'c', px: 22, at: 3 }), say(700, 498, 'returns with chance about $0.34$', { al: 'c', px: 21, col: 'rose', at: 4 }) ] },
        { k: 'tip', more: true, h: 'Counting with a mirror', p: 'Paths from $a$ to $b$ that touch $0$: reflect the part before the first touch, and they are all the paths from $-a$ to $b$. So if $A$ gets $x$ votes and $B$ gets $y<x$, then $A$ is ahead during the whole count with probability $\\dfrac{x-y}{x+y}$.',
          n: 'Going further: how many walks touch nought on the way? Reflect each one in a mirror, up to its first touch, and you can count them all at once. It solves an old puzzle. In an election won by sixty votes to forty, the winner is ahead during the whole count only one time in five.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: 'You have £20 and bet £1 a round, until you have £50 or nothing. $P_a$ is the chance to reach £50 from £$a$, and $D_a$ the expected number of rounds left.', ctxn: 'You have twenty pounds, and bet one pound a round, until you have fifty or nothing. P of a is the chance to reach fifty from a pounds, and D of a the expected number of rounds left.',
          parts: [
            { q: 'The game is fair. Write the equation for $P_a$ with its end values, and find $P_{20}$.', qn: 'The game is fair. Write down the equation for P of a, with its end values, and find P of twenty.', m: 3, a: ['M1 $P_a=\\frac12P_{a+1}+\\frac12P_{a-1}$', 'B1 $P_0=0$ and $P_{50}=1$', 'A1 Equal steps, so $P_{20}=\\frac{20}{50}=0.4$'], an: 'One step ahead, a half each way. Then the end values, which are a mark of their own. Equal steps, so twenty over fifty: nought point four.' },
            { q: 'Show that $D_a=a(50-a)$ fits $D_a=1+\\frac12D_{a+1}+\\frac12D_{a-1}$, and find $D_{20}$.', qn: 'Show that D of a equals a times fifty minus a fits its equation, and find D of twenty.', m: 3, a: ['M1 $\\frac12\\big[(a+1)(49-a)+(a-1)(51-a)\\big]$', 'A1 $=a(50-a)-1$, and $D_0=D_{50}=0$', 'A1 $D_{20}=20\\times30=600$'], w: 'The $1$ in the equation is the round you are about to play. Forgetting it is the usual slip.', an: 'The average of the two neighbours is one less than the middle, and the plain one puts it back. It is nought at both ends. Twenty times thirty is six hundred rounds.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 2, 3, 4, 7],
          p: ['$P(|\\bar X_n-\\mu|\\ge\\varepsilon)\\le\\dfrac{\\sigma^2}{n\\varepsilon^2}$: averages settle, and nothing pulls them', 'Sum $\\approx N(n\\mu,\\,n\\sigma^2)$, average $\\approx N(\\mu,\\,\\sigma^2/n)$, and $\\bar x\\pm1.96\\,\\sigma/\\sqrt n$', 'A random walk gets about $\\sqrt n$ away', 'Ruin: $P_a=\\dfrac aN$ if fair, else $\\dfrac{1-r^a}{1-r^N}$ with $r=\\dfrac qp$', 'If the game is against you, play it once, or not at all'],
          n: 'Averages settle, because their variance is divided by n. Nothing ever pays you back. Sums turn into bells. A walk gets about root n away. For ruin, look one step ahead. And Ben? He was careful with the money, and careless with time. If the game is against you, play it once. Better still, be the wheel.' },
      ] },
    ],
  });
})();
