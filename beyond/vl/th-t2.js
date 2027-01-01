// Heat, Entropy and Statistical Physics, topic 2: Counting. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: energy gold, numbers of ways lime, hot rose, cold blue, temperature and kT violet.
(function () {
  const PI = Math.PI;
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, sx: e => `(${x}+${kx}*((${e})-(${xr[0]})))`, sy: e => `(${y + h}-${ky}*((${e})-(${yr[0]})))`, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2, dash: [7, 6] }, o);
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 7, fill: col, col }, o);
  const curve = (b, f, a, c, o) => Object.assign({ t: 'path', pts: Array.from({ length: 121 }, (_, i) => { const x = a + (c - a) * i / 120; return [b.X(x), b.Y(f(x))]; }), col: 'gold', w: 3.2 }, o);
  const go = (a, d) => { const u = `((t-${a})/${d})`, s = `((abs(${u})-abs(${u}-1)+1)/2)`; return `(${s}^2*(3-2*${s}))`; };   // a smooth 0 to 1 between a and a + d seconds
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; };
  const bar = (x, y, w, h, fill, o) => Object.assign({ t: 'rect', x: x - w / 2, y: y - h, w, h, fill, col: 'rgba(0,0,0,0)' }, o);
  const f2 = v => +v.toFixed(2), range = n => Array.from({ length: n }, (_, i) => i);
  const BOTTLE = 'M-20 -92 L20 -92 L20 -58 Q46 -34 46 -2 L46 88 Q46 98 36 98 L-36 98 Q-46 98 -46 88 L-46 -2 Q-46 -34 -20 -58 Z', CAP = 'M-24 -108 L24 -108 L24 -92 L-24 -92 Z';
  const bottle = (x, y, cap, o) => Object.assign({ t: 'art', x, y, s: 1, paths: [{ d: BOTTLE, fill: '#e8eee0', col: 'ink' }, { d: CAP, fill: cap, col: cap }] }, o);

  // the sixteen results of four coins, in columns by the number of heads
  const COINS = range(5).map(h => range(16).filter(m => [0, 1, 2, 3].reduce((s, b) => s + (m >> b & 1), 0) === h));
  const cx = h => 150 + 165 * h, rowY = j => 400 - 44 * j, ring = (x, r) => `M${x - r} 0 a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const coinRow = (m, h, j, at) => ({ t: 'art', x: cx(h), y: rowY(j), at, dur: 0.5, paths: [0, 1, 2, 3].map(b => m >> b & 1 ? { d: ring(-48 + 32 * b, 12), fill: 'gold', col: 'gold' } : { d: ring(-48 + 32 * b, 12), col: 'dim' }) });
  // a shaken box jumps from one of the sixteen to another, with no plan
  const hop = (() => { const R = rng(12), A = COINS.flatMap((c, h) => c.map((_, j) => [cx(h), rowY(j)])), S = range(26).map(() => A[Math.floor(R() * 16)]); const ex = k => S.map((p, i) => i ? `${f2(p[k] - S[i - 1][k])}*(1+sign(t-${(i * 0.55).toFixed(2)}))/2` : `${p[k]}`).join('+').replace(/\+-/g, '-'); return [ex(0), ex(1)]; })();

  // the share of heads: strips whose height is the number of ways, scaled; the peak sharpens as N grows
  const pk = box(110, 130, 700, 330, [0, 1], [0, 1.08]), px = range(99).map(i => 0.01 * (i + 1));
  const peak = (n0, n1, at, until) => px.filter(x => Math.exp(-2 * n0 * (x - 0.5) ** 2) > 0.004).map(x => seg(pk.X(x), pk.Y(0), pk.X(x), pk.sy(`exp(-${f2(2 * 10000 * (x - 0.5) ** 2)}*${(n0 / 10000).toFixed(4)}*exp(${Math.log(n1 / n0).toFixed(4)}*${go(0.2, 2)}))`), 'rgba(190,225,110,.62)', { w: 6.2, at, until, dur: 0.01 }));

  // a gas: dots that run to and fro; first in half of the box, then in all of it
  const GR = rng(5), GAS = range(26).map(() => [0.05 + 0.1 * GR(), GR(), 0.06 + 0.1 * GR(), GR()]);
  const tri = (a, b, v, p) => `${a}+${b - a}*abs(2*(${f2(v)}*t+${f2(p)}-floor(${f2(v)}*t+${f2(p)}))-1)`;
  const gas = (x0, x1, k, at, until) => GAS.map(([vx, px, vy, py]) => ({ t: 'circle', x: tri(x0 + 10, x1 - 10, vx * k, px), y: tri(142, 468, vy, py), r: 6.5, fill: 'gold', col: 'gold', at, until, dur: 0.3 }));

  // four packets of energy on two solids of three atoms each: eleven of the 126 ways in turn
  const ATOM = k => [100 + 62 * (k % 3) + (k > 2 ? 232 : 0), 330];
  const PACK = (() => { const all = []; (function f(a, s, k) { if (k === 5) { all.push([...a, s]); return; } for (let i = 0; i <= s; i++) f([...a, i], s - i, k + 1); })([], 4, 0); const R = rng(41), seqs = range(13).map(() => all[Math.floor(R() * all.length)]); const place = seqs.map(s => { const P = []; s.forEach((n, k) => { for (let j = 0; j < n; j++) P.push([ATOM(k)[0], ATOM(k)[1] - 26 * j]); }); return P; });
    return { total: all.length, items: o => range(4).map(j => ({ t: 'circle', r: 11, fill: 'gold', col: 'gold2', ...Object.fromEntries(['x', 'y'].map((c, q) => [c, place.map((P, i) => i ? `${P[j][q] - place[i - 1][j][q]}*${go(f2(i * 1.5), 0.5)}` : `${P[j][q]}`).join('+').replace(/\+-/g, '-')])), ...o })) }; })();

  // two bodies share ten units of energy: the entropy of each, and the sum
  const sl = box(110, 125, 500, 350, [0, 10], [0, 11.5]), SA = x => 2 * Math.log(1 + 2 * x), SB = x => 3 * Math.log(1 + 2 * (10 - x) / 1.5);   // best at x = 4
  const EX = `(9.3-5.3*${go(0.6, 7)})`, tang = (f, df, col, at) => ({ t: 'line', x1: sl.sx(`${EX}-0.9`), y1: sl.sy(`${f}-0.9*${df}`), x2: sl.sx(`${EX}+0.9`), y2: sl.sy(`${f}+0.9*${df}`), col, w: 6, at, dur: 0.3 });
  const eA = `2*ln(1+2*${EX})`, dA = `(4/(1+2*${EX}))`, eB = `3*ln(1+2*(10-${EX})/1.5)`, dB = `(-4/(1+2*(10-${EX})/1.5))`;

  // ladder of energy levels: how many sit on each step when kT is so many steps
  const LY = n => 470 - 48 * n, lad = (a, b, at, until) => { const T = `(${a}+${f2(b - a)}*${go(0.2, 2.2)})`; return [...range(35).map(j => { const n = Math.floor(j / 5), y = LY(n) - 6 - 4 * (j % 5); return { t: 'line', x1: 262, y1: y, x2: `262+430*exp(-${n}/${T})*(1-exp(-1/${T}))`, y2: y, col: 'rgba(245,205,110,.9)', w: 4.2, at, until, dur: 0.01 }; }), { t: 'arrow', x1: 780, y1: LY(0), x2: 780, y2: `${LY(0)}-48*${T}`, col: 'violet', w: 5, at, until, dur: 0.01 }]; };

  // the air: 150 molecules spread in height as the Boltzmann factor says, 7.3 km for every factor of e at 250 K
  const AR = rng(77), HY = h => 480 - 17.5 * h, PEAKS = [[60, 480], [190, 480], [235, 405], [256, 412], [300, 325], [332, 385], [352, 378], [415, 480], [600, 480]], MOUNT = 'M' + PEAKS.map(p => p.join(' ')).join(' L') + ' Z';
  const land = x => { const i = PEAKS.findIndex(p => p[0] >= x), a = PEAKS[i - 1], b = PEAKS[i]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); };
  const AIR = range(210).map(i => [72 + 515 * ((i * 0.61803 + 0.05 * AR()) % 1), -7.327 * Math.log(1 - (i + 0.5) / 210)]).filter(([x, h]) => h < 15.5 && HY(h) < land(x) - 5);

  // the speeds of nitrogen: a curve that stretches from 300 K to 900 K
  const mw = box(110, 130, 720, 340, [0, 2000], [0, 1.12]), sp = range(79).map(i => 25 * (i + 1));
  const S9 = `(422+309*${go(0.3, 3.5)})`, speeds = (s, at, until) => sp.map(v => seg(mw.X(v), mw.Y(0), mw.X(v), mw.sy(`2.718*${v}^2*422/${s}^3*exp(-(${v}/${s})^2)`), v > 1190 ? 'rgba(240,120,110,.9)' : 'rgba(150,190,255,.6)', { w: 7.4, at, until, dur: 0.01 }));

  // the steps down: every step divides by 2.72
  const steps = range(6).flatMap(i => [[590 + 56 * i, 185 + 52 * i], [590 + 56 * (i + 1), 185 + 52 * i]]);

  BVL.add('th-t2', {
    title: 'Counting',
    intro: 'A fridge makes milk only seven percent colder, and it keeps nine times as long. Counting ways explains it: what entropy is, what temperature is, and why one small formula runs the air on Everest, the speed of molecules and your breakfast.',
    chapters: [
      { t: 'Seven percent colder', sub: 'And nine times slower', s: [
        { k: 'draw', h: 'Two bottles of milk',
          n: 'Two bottles of milk. One stands in a warm kitchen, at twenty four degrees. The other is in the fridge, at four. In kelvin that is two nine seven, and two seven seven. So the fridge takes away only seven percent. Yet the cold milk keeps about nine times as long. How can seven percent do that?',
          items: [
            bottle(120, 290, 'rose', { at: 1 }), say(120, 415, 'kitchen', { al: 'c', at: 1 }), say(120, 445, '24 °C', { al: 'c', col: 'rose', px: 22, at: 1 }),
            bottle(265, 290, 'blue', { at: 2 }), say(265, 415, 'fridge', { al: 'c', at: 2 }), say(265, 445, '4 °C', { al: 'c', col: 'blue', px: 22, at: 2 }),
            { t: 'chart', x: 375, y: 160, w: 230, h: 300, vals: [297, 277], labels: ['kitchen', 'fridge'], cols: ['rose', 'blue'], max: 330, unit: ' K', px: 20, at: 3 }, say(490, 125, 'temperature', { al: 'c', px: 22, at: 3 }), say(490, 510, '7% less', { al: 'c', px: 24, col: 'gold', at: 4 }),
            { t: 'chart', x: 680, y: 160, w: 230, h: 300, vals: [1, 9], labels: ['kitchen', 'fridge'], cols: ['rose', 'blue'], max: 10, px: 20, at: 5 }, say(795, 125, 'time to go sour', { al: 'c', px: 22, at: 5 }), say(795, 510, '9 times', { al: 'c', px: 24, col: 'gold', at: 5.5 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 0.3, 0.6, 1], p: ['Say what entropy counts, and work it out', 'Say what temperature really is', 'Use the Boltzmann factor $e^{-E/k_BT}$', 'Work out the milk'],
          n: 'The answer is counting. It gives you entropy, then temperature, then one formula. Then we come back for the milk.' },
      ] },

      { t: 'Count the ways', sub: 'What entropy is', s: [
        { k: 'draw', h: 'Four coins in a box',
          n: 'Put four coins in a box, and shake. There are sixteen results, and each is as likely as any other. Sort them by heads. No heads: one way. One head: four ways. Two heads: six. Then four, and one again. Keep shaking. The box jumps about with no plan at all. But you mostly find it in the middle, because most of the results are there.',
          items: [
            ...[0, 1, 2, 3, 4].flatMap(h => COINS[h].map((m, j) => coinRow(m, h, j, [3, 4, 5, 6, 6.5][h]))),
            ...['0 heads', '1 head', '2 heads', '3 heads', '4 heads'].map((s, h) => say(cx(h), 440, s, { al: 'c', px: 19, col: 'dim', at: [3, 4, 5, 6, 6.5][h] })), ...[1, 4, 6, 4, 1].map((w, h) => say(cx(h), 478, `$W=${w}$`, { al: 'c', px: 24, col: 'lime', at: [3, 4, 5, 6, 6.5][h] + 0.3 })),
            { t: 'rect', x: 78, y: 112, w: 10, h: 10, col: 'rgba(0,0,0,0)', at: 0 }, { t: 'circle', x: hop[0], y: hop[1], r: 74, col: 'rgba(0,0,0,0)', at: 7 }, { t: 'line', x1: `${hop[0]}-66`, y1: `${hop[1]}+19`, x2: `${hop[0]}+66`, y2: `${hop[1]}+19`, col: 'rose', w: 5, at: 7, dur: 0.1 },
            say(120, 150, 'filled: heads', { col: 'gold', px: 19, at: 3 }), say(120, 180, 'the box now', { col: 'rose', px: 19, at: 7 }) ] },
        { k: 'def', term: 'Microstate and macrostate', text: 'A **microstate** says what every single part is doing: $HTTH$. A **macrostate** is what you see from outside: two heads. $W$ is the number of microstates that belong to one macrostate.'.replace(/\*\*/g, ''),
          n: 'A microstate says what every coin is doing. A macrostate is what you see from outside: two heads. W is the number of ways to get it.' },
        { k: 'draw', h: 'More coins, sharper peak',
          n: 'Now take ten coins, and plot the number of ways against the share of heads. A wide hill. With a hundred coins, the hill is narrower: ninety six percent of all results have between forty and sixty heads. A thousand coins: narrower still. A glass of air has far more than ten to the twenty three molecules. There, the hill is a needle. Nothing pulls the box there. Nearly everything is there.',
          items: [
            pk.ax({ at: 0, xt: [[0.25, '25%'], [0.5, '50%'], [0.75, '75%']] }), say(pk.X(1), 506, 'share of heads', { al: 'r', col: 'dim', px: 18, at: 0 }), say(128, 118, 'number of ways (scaled)', { col: 'dim', px: 18, at: 0 }),
            ...peak(10, 10, 0, 2), ...peak(10, 100, 2, 3), ...peak(100, 1000, 3),
            say(600, 190, '10 coins', { px: 26, col: 'lime', at: 0, until: 2 }), say(600, 190, '100 coins', { px: 26, col: 'lime', at: 2, until: 3 }), say(600, 190, '1000 coins', { px: 26, col: 'lime', at: 3 }), say(600, 250, 'width shrinks as $\\dfrac1{\\sqrt N}$', { px: 21, at: 3.3 }),
            dash(pk.X(0.4), pk.Y(0), pk.X(0.4), pk.Y(0.62), 'gold', { at: 2.4, until: 3 }), dash(pk.X(0.6), pk.Y(0), pk.X(0.6), pk.Y(0.62), 'gold', { at: 2.4, until: 3 }), say(pk.X(0.615), pk.Y(0.5), '96% in here', { col: 'gold', at: 2.4, until: 3 }) ] },
        { k: 'q', q: 'You throw a fair coin eight times. Compared with $HTTHTHHT$, the sequence $HHHHHHHH$ is', qn: 'You throw a fair coin eight times. Compare heads eight times in a row with the exact mixed sequence on the board. The row of heads is',
          o: ['less likely', 'just as likely', 'more likely', 'impossible in practice'], c: 1, a: 'Just as likely: each exact sequence has chance $\\frac1{256}$', w: ['Each is one microstate', '“Four heads” is likely, because it has $70$ sequences. This one has not', 'It comes up once in $256$ goes: rare, not impossible'],
          an: 'Just as likely. Each is one single microstate: one in two hundred and fifty six. Four heads in some order is likely: that has seventy sequences.' },
        { k: 'eq', h: 'Why a logarithm?', at: [1, 2, 4], lines: ['W=W_1\\times W_2', '\\ln W=\\ln W_1+\\ln W_2', 'S=k_B\\ln W'], box: 2, note: '$k_B=1.38\\times10^{-23}\\,\\text{J/K}$: one molecule’s share. For a mole, $N_Ak_B=R=8.31\\,\\text{J/(mol K)}$.',
          n: 'Put two boxes side by side. Each way of one goes with each way of the other, so the ways multiply. But two cups of tea should have twice the entropy of one: entropies add. What turns a product into a sum? The logarithm. So entropy is k times the log of W. It’s carved on Ludwig Boltzmann’s grave in Vienna.' },
      ] },

      { t: 'Gas in half a room', sub: 'The second law is a bet', s: [
        { k: 'draw', h: 'Take the wall away',
          n: 'A gas sits behind a wall, in half of a box. Pull the wall out. It fills the whole box, and never goes back. Is going back forbidden? No. Each molecule is in the left half with chance one half. With ten, all are on the left one time in a thousand. With a hundred, you could look a billion times a second since the Big Bang, and probably never see it. A room has far more than a hundred.',
          items: [
            { t: 'rect', x: 70, y: 130, w: 500, h: 350, col: 'dim', at: 0 }, ...gas(70, 320, 1, 0, 1.3), ...gas(70, 570, 1, 1.3), seg(320, 130, 320, 480, 'lime', { w: 7, at: 0, until: 1 }), dash(320, 130, 320, 480, 'lime', { at: 4 }),
            say(620, 160, 'chance: all on the left', { px: 19, at: 4 }), say(620, 205, '$\\left(\\frac12\\right)^N$', { px: 27, col: 'lime', at: 4 }),
            say(620, 280, '$N=10$', { px: 23, at: 5 }), say(782, 280, '$\\frac1{1024}$', { px: 26, col: 'lime', at: 5 }), say(620, 345, '$N=100$', { px: 23, at: 6 }), say(782, 345, '$8\\times10^{-31}$', { px: 24, col: 'lime', at: 6 }), say(620, 410, '$N=10^{23}$', { px: 23, at: 7 }), say(782, 410, '$0.000\\ldots$', { px: 24, col: 'lime', at: 7 }), say(620, 458, '$3\\times10^{22}$ zeros', { px: 19, col: 'lime', at: 7.3 }) ] },
        { k: 'calc', h: 'A bigger box', q: 'Half a mole of gas goes from $2$ L to $10$ L at the same temperature. Find the change in entropy.', qn: 'Half a mole of gas spreads from two litres to ten litres, at the same temperature. By how much does its entropy grow?',
          fig: [ { t: 'rect', x: 600, y: 140, w: 300, h: 300, col: 'dim' }, { t: 'rect', x: 600, y: 140, w: 60, h: 300, col: 'lime', fill: 'rgba(190,225,110,.14)' }, ...range(4).map(i => seg(660 + 60 * i, 140, 660 + 60 * i, 440, 'rgba(190,225,110,.45)', { w: 1.6, step: 0 })), ...range(5).map(i => dot(630 + 60 * i, 290, 'gold', { r: i ? 6 : 9, step: i ? 0 : undefined })), say(630, 465, '2 L', { al: 'c', col: 'lime' }), say(750, 500, '10 L', { al: 'c' }), { t: 'brace', x1: 600, y1: 482, x2: 900, y2: 482 } ],
          steps: [
            { s: 'One molecule: $5$ times as many places', why: 'five times the room', n: 'One molecule first. Five times the room, so five times as many places to be.' },
            { s: '$N$ molecules: $\\dfrac{W_2}{W_1}=5^N$', why: 'ways multiply', n: 'For N molecules, the ways multiply: five to the N.' },
            { s: '$\\Delta S=k_B\\ln5^N=Nk_B\\ln5$', why: 'the log brings the power down', n: 'Take the log, and that becomes N times log five.' },
            { s: '$\\Delta S=nR\\ln5=0.5\\times8.31\\times1.609=6.69\\,\\text{J/K}$', why: '$Nk_B=nR$', n: 'N k is n R. That gives six point six nine joules per kelvin, just by counting.' } ] },
        { k: 'tip', more: true, h: 'Why was yesterday tidier?', p: 'The laws for atoms work equally well in both directions of time. So counting alone would say that entropy was larger in the **past** too. It was not. We must add that the universe began with very low entropy, and nobody knows why.'.replace(/\*\*/g, ''),
          n: 'Going further. Atoms obey the same laws backwards in time. So by counting alone, entropy should have been bigger yesterday as well. It wasn’t. The universe must have begun very tidy, and nobody knows why.' },
      ] },

      { t: 'What temperature is', sub: 'Two bodies share energy', s: [
        { k: 'draw', h: 'Four packets, six atoms',
          n: 'Now let energy spread. Two small solids, three atoms each. Together they hold four packets of energy, which hop about at random. Count the ways for each split. All four in A, or none: fifteen ways. Three and one: thirty. Two and two: thirty six. An even split wins, but not by much. Make the solids bigger, and that hill becomes a needle too. That is why heat flows from hot to cold.',
          items: [
            { t: 'rect', x: 68, y: 215, w: 190, h: 150, col: 'blue', at: 1 }, { t: 'rect', x: 300, y: 215, w: 190, h: 150, col: 'rose', at: 1 }, say(163, 395, 'A', { al: 'c', px: 24, col: 'blue', at: 1 }), say(395, 395, 'B', { al: 'c', px: 24, col: 'rose', at: 1 }), ...range(6).map(k => ({ t: 'circle', x: ATOM(k)[0], y: 330, r: 19, col: 'dim', at: 1 })),
            ...PACK.items({ at: 2, dur: 0.3 }), say(279, 180, '4 packets of energy', { al: 'c', col: 'gold', at: 2 }),
            say(735, 125, 'ways for A $\\times$ ways for B', { al: 'c', col: 'lime', px: 21, at: 3 }), ...[[15, 0, 4.4], [30, 1, 5.4], [36, 2, 6], [30, 3, 5], [15, 4, 4]].flatMap(([v, i, at]) => [bar(575 + 80 * i, 450, 52, 7.2 * v, i === 2 ? 'rgba(215,240,140,.9)' : 'rgba(190,225,110,.55)', { at }), say(575 + 80 * i, 450 - 7.2 * v - 18, String(v), { al: 'c', px: 22, col: 'lime', at }), say(575 + 80 * i, 474, String(i), { al: 'c', col: 'dim', at: 3 })]), seg(535, 451, 935, 451, 'dim', { w: 2, at: 3 }), say(735, 506, 'packets in A', { al: 'c', col: 'dim', px: 19, at: 3 }) ] },
        { k: 'draw', h: 'Where does it settle?',
          n: 'Take two big bodies, and plot entropy against the energy that A has. A starts with nearly all of it. Its curve is almost flat there, so giving some away costs it few ways. B has little, and its curve is steep, so it gains many. Energy flows from A to B. It stops where both slopes are the same, since the sum of the two can’t grow any more.',
          items: [
            sl.ax({ at: 0 }), say(sl.X(10), 500, 'energy in A', { al: 'r', col: 'dim', px: 18, at: 0 }), say(128, 112, 'entropy', { col: 'dim', px: 18, at: 0 }),
            curve(sl, SA, 0, 10, { col: 'rose', at: 0 }), say(sl.X(1.2), sl.Y(2.2), 'A', { col: 'rose', px: 24, at: 0.5 }), curve(sl, SB, 0, 10, { col: 'blue', at: 0.3 }), say(sl.X(0.35), sl.Y(8.9), 'B', { col: 'blue', px: 24, at: 0.5 }),
            tang(eA, dA, 'rose', 4), tang(eB, dB, 'blue', 4), { t: 'line', x1: sl.X(9.3) - 41, y1: sl.Y(SA(9.3) - 0.82 * 4 / 19.6), x2: sl.X(9.3) + 41, y2: sl.Y(SA(9.3) + 0.82 * 4 / 19.6), col: 'rose', w: 6, at: 2, until: 4 }, { t: 'line', x1: sl.X(9.3) - 30, y1: sl.Y(SB(9.3) + 0.6 * 4 / (1 + 1.4 / 1.5)), x2: sl.X(9.3) + 30, y2: sl.Y(SB(9.3) - 0.6 * 4 / (1 + 1.4 / 1.5)), col: 'blue', w: 6, at: 3, until: 4 },
            dash(sl.X(4), sl.Y(0), sl.X(4), sl.Y(SB(4)), 'lime', { at: 5.5 }), say(sl.X(4) + 12, sl.Y(0.7), 'settled', { col: 'lime', at: 5.5 }),
            say(660, 190, 'A: flat curve', { col: 'rose', px: 22, at: 2 }), say(660, 222, 'loses few ways', { px: 20, at: 2.4 }), say(660, 285, 'B: steep curve', { col: 'blue', px: 22, at: 3 }), say(660, 317, 'gains many ways', { px: 20, at: 3.4 }), say(660, 390, 'equal slopes:', { col: 'lime', px: 22, at: 5 }), say(660, 422, 'nothing more to gain', { px: 20, at: 5.4 }) ] },
        { k: 'eq', h: 'So temperature is a slope', at: [1, 3, 4, 4.5], lines: ['\\frac1T=\\frac{dS}{dU}', 'S=\\tfrac32Nk_B\\ln U+\\cdots', '\\frac1T=\\frac{3Nk_B}{2U}', 'U=\\tfrac32Nk_BT'], box: 0, note: 'Steep curve: cold. Flat curve: hot.',
          n: 'That shared slope is what the same temperature means. So one over T is d S by d U: steep is cold, flat is hot. Is that the temperature you know? For a gas of single atoms, counting gives S as three halves N k log U. Take the slope, and turn it round: U is three halves N k T. An old friend.' },
        { k: 'q', q: 'Give body $P$ one more joule and its entropy rises by $5$ mJ/K. For $Q$ it is $2$ mJ/K. They touch. Energy flows', qn: 'Give body P one more joule, and its entropy rises by five millijoules per kelvin. For body Q it is only two. Now they touch. Which way does energy flow?',
          fig: [ { t: 'rect', x: 600, y: 200, w: 130, h: 170, col: 'gold' }, { t: 'rect', x: 770, y: 200, w: 130, h: 170, col: 'gold' }, say(665, 270, '$P$', { al: 'c', px: 30, col: 'gold' }), say(835, 270, '$Q$', { al: 'c', px: 30, col: 'gold' }), say(665, 325, '$+5$ mJ/K', { al: 'c', px: 21, col: 'lime' }), say(835, 325, '$+2$ mJ/K', { al: 'c', px: 21, col: 'lime' }), say(750, 405, 'for one more joule', { al: 'c', px: 19, col: 'dim' }) ],
          o: ['from $P$ to $Q$', 'from $Q$ to $P$', 'not at all', 'it depends on size'], c: 1, a: 'From $Q$ to $P$: $Q$ is at $500$ K, $P$ at $200$ K', w: ['$Q$ loses $2$, $P$ gains $5$: the total rises by $3$ mJ/K', '$T=\\dfrac{dU}{dS}$: $\\frac1{0.005}=200$ K and $\\frac1{0.002}=500$ K', '$P$ to $Q$ takes “more entropy” for “hotter”. It is the other way round', 'Size decides how long it takes, not the direction'],
          an: 'From Q to P. Q loses two and P gains five, so together they gain. One over the slope is the temperature: five hundred kelvin for Q, two hundred for P. Gaining more entropy means colder.' },
      ] },

      { t: 'One small formula', sub: 'The Boltzmann factor', s: [
        { k: 'draw', h: 'Taking energy from the world',
          n: 'Now make one of the two tiny: a single molecule. The other is the rest of the world, at temperature T. If the molecule takes energy, the world has less. So the world has fewer ways. Take k T, and its ways are divided by two point seven. Take another, and divide again. And again. High energy isn’t forbidden. It just leaves fewer ways for everything else.',
          items: [
            { t: 'circle', x: 250, y: 260, r: 128, col: 'violet', fill: 'rgba(190,150,255,.08)', at: 1 }, say(250, 166, 'the world, at $T$', { al: 'c', col: 'violet', px: 20, at: 1 }), { t: 'rect', x: 120, y: 432, w: 260, h: 64, col: 'gold', at: 0 }, say(250, 518, 'one molecule', { al: 'c', col: 'gold', px: 19, at: 0 }),
            ...[[200, 215], [290, 225], [180, 290], [255, 320], [320, 290], [240, 265]].map(([x, y], i) => dot(x, y, 'gold', { r: 11, at: 1, until: { 3: 4, 2: 5, 4: 6 }[i] })), ...[[255, 320, 4], [180, 290, 5], [320, 290, 6]].flatMap(([x, y, at], i) => [{ t: 'circle', x: `${x}+${190 + 60 * i - x}*${go(0.1, 0.9)}`, y: `${y}+${464 - y}*${go(0.1, 0.9)}`, r: 11, fill: 'gold', col: 'gold2', at, dur: 0.1 }]),
            say(720, 125, 'ways left for the world', { al: 'c', col: 'lime', px: 21, at: 3 }), seg(500, 451, 930, 451, 'dim', { w: 2, at: 3 }), ...[1, 0.368, 0.135, 0.05].flatMap((v, i) => { const at = [3, 4.3, 5.3, 6.3][i], x = 555 + 105 * i; return [bar(x, 450, 66, 270 * v, 'rgba(190,225,110,.7)', { at }), say(x, 450 - 270 * v - 18, i ? String(v) : '1', { al: 'c', col: 'lime', px: 21, at }), say(x, 475, ['$0$', '$k_BT$', '$2k_BT$', '$3k_BT$'][i], { al: 'c', px: 20, at })]; }), say(720, 510, 'energy the molecule has', { al: 'c', col: 'dim', px: 18, at: 3 }) ] },
        { k: 'eq', h: 'The Boltzmann factor', at: [0, 1, 2, 3], lines: ['\\Delta S_{\\text{world}}=-\\frac ET', '\\frac{W_{\\text{after}}}{W_{\\text{before}}}=e^{-E/k_BT}', 'P(E)\\propto e^{-E/k_BT}', 'P_i=\\frac{e^{-E_i/k_BT}}Z,\\quad Z=\\sum_i e^{-E_i/k_BT}'], box: 2, note: 'At $300$ K, $k_BT=4.1\\times10^{-21}\\,\\text{J}=0.026$ eV: the small change of the world.',
          n: 'In symbols: the world gives away E, so its entropy falls by E over T. Undo the log, and its ways shrink by e to the minus E over k T. That is how likely a state is: the Boltzmann factor. For real probabilities, add up the factors of all the states. Divide by that sum, called Z.' },
        { k: 'draw', h: 'Who sits on which step?',
          n: 'Here is a ladder of energies, with molecules on it. The violet arrow shows how big k T is. At about one step, most sit at the bottom, and a few are higher up. Warm it: the arrow grows, and they spread up the ladder. Now cool it hard. When k T is much smaller than one step, everybody is at the bottom, and that motion is frozen. Below about eighty kelvin, hydrogen molecules stop turning.',
          items: [
            ...range(7).flatMap(n => [seg(260, LY(n), 720, LY(n), 'dim', { w: 2, at: 0 }), say(245, LY(n) - 10, n === 0 ? '$0$' : n === 1 ? '$E$' : `$${n}E$`, { al: 'r', px: 20, col: 'gold', at: 0 })]), say(100, 300, 'energy', { col: 'gold', px: 21, at: 0 }), say(490, 505, 'how many are on each step', { al: 'c', col: 'dim', px: 18, at: 0 }),
            ...lad(1, 1, 0, 3), ...lad(1, 3, 3, 4), ...lad(3, 0.2, 4), say(780, 498, '$k_BT$', { al: 'c', col: 'violet', px: 23, at: 1 }), say(780, 280, 'warm', { al: 'c', col: 'rose', px: 24, at: 3, until: 4 }), say(780, 300, 'very cold', { al: 'c', col: 'blue', px: 24, at: 4.4 }), say(780, 337, 'frozen', { al: 'c', col: 'blue', px: 20, at: 5 }) ] },
        { k: 'tip', h: 'Look at one number first', p: 'Work out $\\dfrac E{k_BT}$ before anything else. It has no unit. Much less than $1$: the state is nearly as full as the lowest one. About $20$: almost never filled, $e^{-20}=2\\times10^{-9}$.',
          n: 'Exam tip. Find E over k T first. It is a pure number. Far below one: the state is easily reached. About twenty: two in a billion. Then your calculator can’t fool you.' },
        { k: 'calc', h: 'Two levels', q: 'A state lies $0.050$ eV above the lowest one. What share of atoms is up there at $300$ K? At what temperature is it one third? ($k_B=8.617\\times10^{-5}$ eV/K)', qn: 'An atom has two states, nought point nought five electronvolts apart. What share of the atoms is in the upper one at three hundred kelvin? And how hot must it be for one third?',
          fig: [ seg(600, 430, 860, 430, 'dim', { w: 3 }), seg(600, 220, 860, 220, 'dim', { w: 3 }), arr(890, 428, 890, 226, 'gold'), say(900, 325, '$E$', { col: 'gold', px: 24 }), say(600, 462, 'lowest state', { col: 'dim', px: 18 }), ...range(7).map(i => dot(620 + 36 * i, 412, 'gold', { r: 10, step: 2, })), dot(728, 202, 'gold', { r: 10, step: 2 }), say(600, 165, '1 in 8 at 300 K', { col: 'lime', px: 21, step: 2 }) ],
          steps: [
            { s: '$\\dfrac E{k_BT}=\\dfrac{0.050}{0.02585}=1.934$', why: 'the pure number first', n: 'The pure number first: E over k T is one point nine three.' },
            { s: 'Factors: $1$ and $e^{-1.934}=0.1445$', why: '$e^0=1$ for the lowest state', n: 'The lowest state has a factor of one. The upper one has nought point one four five.' },
            { s: '$P=\\dfrac{0.1445}{1+0.1445}=0.126$', why: 'divide by $Z$', n: 'Divide by the sum of both. Thirteen percent: about one in eight.' },
            { s: '$P=\\frac13$: the factor is $\\frac12$', why: 'one up for every two below', n: 'Now backwards. One third up means two thirds below, so the factor is a half, not a third.' },
            { s: '$T=\\dfrac E{k_B\\ln2}=837$ K', why: 'heat alone never gets past a half', n: 'So E over k T is log two, and T is eight hundred and thirty seven kelvin. However hot you make it, never more than half are up. A laser needs more, and must cheat.' } ] },
        { k: 'q', q: 'There is **one** state at energy $0$, and there are **three** states at $2k_BT$. How likely is it to find the energy $2k_BT$?'.replace(/\*\*/g, ''), qn: 'One state has energy nought. Three states have energy two k T. How likely is it to find the energy two k T?',
          fig: [ seg(690, 400, 790, 400, 'ink', { w: 4 }), ...[0, 1, 2].map(i => seg(590 + 115 * i, 210, 680 + 115 * i, 210, 'ink', { w: 4 })), arr(890, 398, 890, 216, 'gold', { w: 2.6 }), say(880, 310, '$2k_BT$', { al: 'r', col: 'gold', px: 23 }), say(740, 430, 'one state, energy 0', { al: 'c', px: 19, col: 'dim' }), say(740, 175, 'three states', { al: 'c', px: 19, col: 'dim' }) ],
          o: ['$0.119$', '$0.135$', '$0.289$', '$0.406$'], c: 2, a: '$\\dfrac{3e^{-2}}{1+3e^{-2}}=\\dfrac{0.406}{1.406}=0.289$', w: ['Each of the three states has its own factor $e^{-2}=0.135$', '$0.119$ counts them as one state', '$0.406$ forgets to divide by $Z$; $0.135$ forgets both'],
          an: 'Nought point two eight nine. Three factors of nought point one three five make nought point four. Divide by one point four. Nought point one two counts them as one state. Nought point four forgets to divide.' },
      ] },

      { t: 'Air, speed and the moon', sub: 'The same formula, outdoors', s: [
        { k: 'draw', h: 'Why the air gets thin',
          n: 'Lifting a molecule to height h costs m g h. Put that in, and you have the atmosphere. Most air lies low, and it thins out upwards, with no edge. On top of Everest, m g h over k T is one point two. So you get nought point three of the air at the sea. Climbers find about a third. Now warm the air, and it swells.',
          items: [
            { t: 'art', x: 0, y: 0, paths: [{ d: MOUNT, fill: 'rgba(150,170,160,.35)', col: 'dim' }], at: 0 }, seg(60, 480, 600, 480, 'dim', { w: 3, at: 0 }), ...AIR.map(([x, h], i) => ({ t: 'circle', x, y: HY(h), r: 3.6, fill: 'blue', col: 'blue', at: 1 + (i % 10) / 12, until: 6, dur: 0.3 })), ...AIR.map(([x, h]) => ({ t: 'circle', x, y: `${f2(HY(h))}-${f2(17.5 * h * 0.35)}*${go(0.3, 3)}`, r: 3.6, fill: 'blue', col: 'blue', at: 6, dur: 0.05 })),
            dash(300, HY(8.85), 640, HY(8.85), 'gold', { at: 3 }), say(650, HY(8.85), 'Everest, 8850 m', { col: 'gold', at: 3 }), arr(614, 478, 614, HY(8.85) + 6, 'gold', { at: 0.3, w: 2.4 }), say(628, 410, '$E=mgh$', { col: 'gold', px: 23, at: 0.3 }),
            say(650, 150, '$p=p_0\\,e^{-mgh/k_BT}$', { px: 26, col: 'lime', at: 1 }), say(650, 205, '$\\dfrac{mgh}{k_BT}=1.21$ at 250 K', { px: 21, at: 3 }), say(650, 268, '$e^{-1.21}=0.30$', { px: 24, col: 'lime', at: 4 }), say(330, 120, 'warmer', { al: 'c', col: 'rose', px: 24, at: 6.3 }) ] },
        { k: 'draw', h: 'How fast do molecules fly?',
          n: 'What about speed? Two things fight. The Boltzmann factor makes high speeds rare. But a fast arrow has more directions, as v squared. Multiply, and you get a hill. For nitrogen in a room, the top is at four hundred and twenty metres per second. Make it three times as hot. The hill moves only by root three. But look at the far end, beyond twelve hundred. It was nearly empty. Now there is a crowd.',
          items: [
            mw.ax({ at: 0, xt: [500, 1000, 1500, 2000] }), say(mw.X(2000), 510, 'speed, m/s', { al: 'r', col: 'dim', px: 18, at: 0 }), say(128, 116, 'share of molecules', { col: 'dim', px: 18, at: 0 }),
            curve(mw, v => Math.exp(-((v / 422) ** 2)), 0, 2000, { col: 'rose', at: 2, until: 5 }), say(mw.X(60), mw.Y(1.06), 'rarer', { col: 'rose', at: 2, until: 5 }), curve(mw, v => 1.05 * (v / 850) ** 2, 0, 870, { col: 'gold', at: 3, until: 5 }), say(mw.X(890), mw.Y(0.98), 'more directions: $v^2$', { col: 'gold', at: 3, until: 5 }),
            ...speeds('422', 4, 6), ...speeds(S9, 6), dash(mw.X(422), mw.Y(0), mw.X(422), mw.Y(1), 'ink', { at: 5 }), say(mw.X(422), mw.Y(1.06), '422', { al: 'c', px: 21, at: 5 }), say(560, 190, '300 K', { px: 26, col: 'blue', at: 5, until: 6 }), say(560, 190, '900 K', { px: 26, col: 'rose', at: 6 }), dash(mw.X(1200), mw.Y(0), mw.X(1200), mw.Y(0.52), 'rose', { at: 8 }), say(mw.X(1215), mw.Y(0.47), 'the fast tail', { col: 'rose', px: 21, at: 8 }),
            say(560, 245, 'typical speed $\\sqrt{\\dfrac{3k_BT}m}$', { px: 21, at: 6.5 }) ] },
        { k: 'draw', h: 'Why the moon has no air',
          n: 'That tail decides who keeps an atmosphere. To leave the moon, a molecule needs two point four kilometres per second. Nitrogen averages half a kilometre per second, more than a sixth of that. So its tail keeps leaking, and in a few billion years it is all gone. The earth asks for eleven point two. Nitrogen is far too slow. Hydrogen leaks away.',
          items: [
            { t: 'circle', x: 210, y: 330, r: 75, col: 'dim', fill: 'rgba(200,205,195,.55)', at: 1 }, say(210, 330, 'moon', { al: 'c', px: 21, at: 1 }), say(210, 500, 'escape: 2.4 km/s', { al: 'c', px: 20, col: 'gold', at: 1 }), { t: 'circle', x: 690, y: 330, r: 115, col: 'blue', fill: 'rgba(90,140,220,.5)', at: 4 }, say(690, 330, 'earth', { al: 'c', px: 23, at: 4 }), say(690, 500, 'escape: 11.2 km/s', { al: 'c', px: 20, col: 'gold', at: 4 }),
            ...range(7).map(i => { const a = 0.35 + i * 0.9, u = `(0.13*t+${f2(i * 0.37 % 1)}-floor(0.13*t+${f2(i * 0.37 % 1)}))`; return { t: 'circle', x: `210+${f2(Math.cos(a))}*(84+92*${u})`, y: `330-${f2(Math.sin(a))}*(84+92*${u})`, r: 5.5, fill: 'lime', col: 'lime', at: 2 }; }),
            ...range(9).map(i => { const a = 0.2 + i * 0.7, h = `(126+16*abs(sin(${f2(0.7 + 0.07 * i)}*t+${i})))`; return { t: 'circle', x: `690+${f2(Math.cos(a))}*${h}`, y: `330-${f2(Math.sin(a))}*${h}`, r: 5.5, fill: 'lime', col: 'lime', at: 5 }; }),
            ...range(4).map(i => { const a = 0.5 + i * 1.55, u = `(0.16*t+${f2(i * 0.29)}-floor(0.16*t+${f2(i * 0.29)}))`; return { t: 'circle', x: `690+${f2(Math.cos(a))}*(124+70*${u})`, y: `330-${f2(Math.sin(a))}*(124+70*${u})`, r: 4.5, fill: 'rose', col: 'rose', at: 6 }; }),
            say(370, 150, 'nitrogen: 0.52 km/s', { col: 'lime', px: 20, at: 2 }), say(370, 182, 'hydrogen: 1.9 km/s', { col: 'rose', px: 20, at: 6 }), say(60, 130, 'at 300 K', { col: 'dim', px: 19, at: 2 }) ] },
        { k: 'q', q: 'A gas is heated from $300$ K to $1200$ K. Its molecules now fly on average', qn: 'A gas is heated from three hundred to twelve hundred kelvin. How much faster do its molecules fly, on average?',
          o: ['$\\sqrt2$ times as fast', '$2$ times as fast', '$4$ times as fast', '$16$ times as fast'], c: 1, a: '$\\sqrt{\\dfrac{1200}{300}}=2$ times as fast', w: ['$\\frac12m\\overline{v^2}=\\frac32k_BT$, so the speed goes as $\\sqrt T$', '$4$ is how much the energy grows', '$16$ squares instead of taking the root'],
          an: 'Twice as fast. Four is the energy, and speed goes as its square root.' },
      ] },

      { t: 'Back to the milk', sub: 'Why a little warmth does so much', s: [
        { k: 'draw', h: 'Only the tail can react',
          n: 'Milk turns sour by chemical reactions. To react, molecules must get over a barrier, the activation energy. Here is how energy is shared out. Only the few out on the right can do it. Now warm it a little. The curve hardly changes. But beyond the barrier, that thin tail has grown several times over. And only the tail counts.',
          items: (() => { const b = box(100, 130, 740, 340, [0, 10], [0, 1.05]), xs = range(99).map(i => 0.1 * (i + 1)), T = `(1+0.3*${go(0.3, 3)})`, bars = (s, at, until) => xs.map(x => seg(b.X(x), b.Y(0), b.X(x), b.sy(`exp(-${f2(x)}/${s})/${s}`), x > 6 ? 'rgba(240,110,100,1)' : 'rgba(245,205,110,.5)', { w: 5.6, at, until, dur: 0.01 })); const z = box(560, 160, 320, 150, [6, 10], [0, 0.0085]), zs = range(40).map(i => 6.05 + 0.1 * i), zb = (s, at, until) => zs.map(x => seg(z.X(x), z.Y(0), z.X(x), z.sy(`exp(-${f2(x)}/${s})/${s}`), 'rgba(240,110,100,.95)', { w: 6.6, at, until, dur: 0.01 }));
            return [b.ax({ at: 2 }), say(b.X(10), 502, 'energy', { al: 'r', col: 'dim', px: 18, at: 2 }), say(118, 116, 'how many molecules', { col: 'dim', px: 18, at: 2 }), ...bars('1', 2, 4), ...bars(T, 4), dash(b.X(6), b.Y(0), b.X(6), 340, 'lime', { at: 1, w: 3 }), say(b.X(6), 502, '$E_a$', { al: 'c', col: 'lime', px: 24, at: 1 }),
              { t: 'rect', x: 548, y: 150, w: 350, h: 172, col: 'rose', at: 3.2 }, say(723, 126, 'the tail, magnified', { al: 'c', col: 'rose', px: 19, at: 3.2 }), ...zb('1', 3.2, 4), ...zb(T, 4), say(245, 190, 'warmer', { col: 'rose', px: 26, at: 4 }), say(245, 222, '(drawn with a low barrier)', { col: 'dim', px: 17, at: 2.5 })]; })() },
        { k: 'calc', h: 'The milk', q: 'Milk goes sour with $E_a=75$ kJ/mol, and the rate goes as $e^{-E_a/RT}$. Compare 24\u00a0°C with 4\u00a0°C.', qn: 'Milk goes sour with an activation energy of seventy five kilojoules per mole. The rate goes as e to the minus E over R T. How much faster is it at twenty four degrees than at four?',
          fig: [ { t: 'path', pts: steps, col: 'dim', w: 3 }, say(750, 130, 'each step: divide by 2.72', { al: 'c', px: 20, col: 'lime' }), ...range(6).map(i => say(618 + 56 * i, 205 + 52 * i, String(29 + i), { al: 'c', px: 18, col: 'dim' })), dot(590 + 56 * 1.4, 224, 'rose', { r: 12, step: 1 }), say(688, 212, 'kitchen, 30.4', { col: 'rose', px: 20, step: 1 }), dot(590 + 56 * 3.6, 328, 'blue', { r: 12, step: 2 }), say(811, 314, 'fridge, 32.6', { col: 'blue', px: 20, step: 2 }) ],
          steps: [
            { s: '$T=297$ K and $277$ K, $\\;\\dfrac{E_a}R=\\dfrac{75000}{8.314}=9021$ K', why: 'kelvin, and joules', n: 'Kelvin first, and joules, not kilojoules. E over R is nine thousand and twenty one kelvin.' },
            { s: 'Kitchen: $\\dfrac{9021}{297}=30.4$', why: 'steps down the ladder', n: 'In the kitchen, the barrier is thirty point four steps of k T high. Each step divides by two point seven.' },
            { s: 'Fridge: $\\dfrac{9021}{277}=32.6$', why: '$7\\%$ more steps', n: 'In the fridge, k T is smaller, so it is thirty two point six steps. There’s your seven percent. But it is seven percent of thirty.' },
            { s: '$\\dfrac{k_{24}}{k_4}=e^{32.57-30.37}=e^{2.19}=9.0$', why: 'keep the decimals until the end', n: 'That makes two point one nine extra steps, and each one divides. E to the two point one nine is nine. That’s the whole secret of the fridge.' } ] },
        { k: 'tip', warn: true, h: 'k for one, R for a mole', wrong: '$E_a/k_BT=75\\,000\\,/\\,(1.38\\times10^{-23}\\times297)$', p: 'Energy for one molecule goes with $k_B$. Energy for one mole goes with $R$. The exponent must be a pure number: if yours is $10^{25}$, you mixed them.',
          n: 'The common mistake: joules per mole, over k. That exponent is ten to the twenty five, and nothing would ever happen. Use k for one molecule, and R for a mole.', strikeAt: 1 },
        { k: 'q', q: 'From $300$ K to $310$ K, a reaction with $E_a=50$ kJ/mol gets $1.9$ times as fast. One with $E_a=100$ kJ/mol gets', qn: 'You warm a reaction from three hundred to three hundred and ten kelvin. With an activation energy of fifty kilojoules per mole, it gets one point nine times as fast. And with a hundred?',
          o: ['$0.95$ times as fast', '$1.9$ times as fast', '$3.6$ times as fast', '$3.8$ times as fast'], c: 2, a: '$1.91^2=3.6$ times as fast', w: ['Twice the barrier doubles the **exponent**, so the factor is squared'.replace(/\*\*/g, ''), '$3.8$ doubles the factor instead', '$0.95$ mixes up slow with insensitive: a high barrier is slow, but reacts strongly to warmth'],
          an: 'Three point six. Twice the barrier doubles the exponent, and that squares the factor. Three point eight only doubles it. A high barrier is slow, but very sensitive to warmth.' },
      ] },

      { t: 'Put it all together', sub: 'An egg, then the whole topic on one board', s: [
        { k: 'xq', ctx: 'A protein can be folded in just $1$ way, with energy $0$, or unfolded in $W=3.0\\times10^{31}$ ways, each with energy $E=3.3\\times10^{-19}$ J. (Model numbers; $k_B=1.38\\times10^{-23}$ J/K.)', ctxn: 'A protein can be folded, in just one way, with energy nought. Or it can be unfolded, in three times ten to the thirty one ways, each with an energy of three point three times ten to the minus nineteen joules.',
          fig: [ { t: 'path', pts: range(160).map(i => { const a = i * 0.29, r = 26 + 20 * Math.sin(i * 0.13); return [868 + r * Math.cos(a), 348 + r * Math.sin(a)]; }), col: 'gold', w: 3.4 }, say(805, 338, 'folded: 1 way,', { al: 'r', px: 19 }), say(805, 370, 'energy 0', { al: 'r', px: 19 }), ...[0, 1].map(k => ({ t: 'path', pts: range(70).map(i => [600 + 4.4 * i, 422 + 46 * k + 11 * Math.sin(i * (0.2 + 0.05 * k) + k * 2) + 8 * Math.sin(i * 0.09 * (k + 1))]), col: ['rose', 'blue', 'lime'][k], w: 3.2 })), say(750, 512, 'unfolded: $W$ ways, energy $E$', { al: 'c', px: 19 }) ],
          parts: [
            { q: 'Find the entropy gained by unfolding.', qn: 'How much entropy does one molecule gain when it unfolds?', m: 2, a: ['M1 $\\Delta S=k_B\\ln W=k_B\\times72.5$', 'A1 $1.0\\times10^{-21}$ J/K'], an: 'k times log W. The log is seventy two point five, so one point nought times ten to the minus twenty one joules per kelvin.' },
            { q: 'At what temperature are half of them unfolded?', qn: 'At what temperature are half of the molecules unfolded?', m: 3, a: ['M1 Count every state: $W\\,e^{-E/k_BT}=1$', 'M1 $T=\\dfrac E{k_B\\ln W}$', 'A1 $330$ K'], w: 'With one unfolded state the answer would be “never”.', an: 'Folded has a factor of one. Unfolded has W factors, and half means they add up to one as well. So E over k T equals log W, and T is three hundred and thirty kelvin.' },
            { q: 'What share is unfolded at $310$ K, and at $350$ K?', qn: 'What share is unfolded at three hundred and ten kelvin, and at three hundred and fifty?', m: 3, a: ['M1 $r=W\\,e^{-E/k_BT}=e^{72.48-77.14}=0.0095$', 'A1 $\\dfrac r{1+r}=0.9\\%$ at $310$ K', 'A1 $r=e^{4.16}=64$, so $98\\%$ at $350$ K'], an: 'At body temperature, under one percent. Forty degrees more, and it is ninety eight. That is how the white of an egg sets: many ways beat low energy.' } ] },
        { k: 'sum', p: ['$S=k_B\\ln W$: entropy is a number of ways', '$\\dfrac1T=\\dfrac{dS}{dU}$: energy flows until the slopes agree', '$P\\propto e^{-E/k_BT}$: what you take leaves the world fewer ways', 'Count every state, and divide by $Z$', 'Air: $e^{-mgh/k_BT}$. Speed: $\\sqrt{3k_BT/m}$. Reactions: $e^{-E_a/RT}$'],
          n: 'Put it all together. Entropy is the log of a number of ways. Temperature says how many ways a joule can buy. So taking energy costs the world ways, and each k T divides them by two point seven. That thins the air, and emptied the moon. And it gives cold milk two more steps to climb: nine times the wait.' },
      ] },
    ],
  });
})();
