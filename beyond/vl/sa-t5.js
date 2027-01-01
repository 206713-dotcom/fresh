// Statistics, topic 5: Data in time, and samples that simulate. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the data gold, a second series blue, the mean and what is settled lime, surprises and errors rose, a formula violet.
(function () {
  const box = (x, y, w, h, xr, yr) => { const kx = w / (xr[1] - xr[0]), ky = h / (yr[1] - yr[0]); return { X: v => x + (v - xr[0]) * kx, Y: v => y + h - (v - yr[0]) * ky, ax: o => Object.assign({ t: 'graph', x, y, w, h, xr, yr }, o) }; };
  const seg = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, w: 2, dash: [7, 6] }, o);
  const arr = (x1, y1, x2, y2, col, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w: 3 }, o);
  const say = (x, y, s, o) => Object.assign({ t: 'text', x, y, s, px: 20 }, o);
  const dot = (x, y, col, o) => Object.assign({ t: 'circle', x, y, r: 6, fill: col, col, w: 1 }, o);
  const way = (pts, col, o) => Object.assign({ t: 'path', pts, col, w: 2.6 }, o);
  // a smooth 0 to 1 between a and a + d seconds, a hop through a list, and a line that is drawn in step with others
  const lin = (a, d) => { const u = `((t-${(+a).toFixed(2)})/${d})`; return `((abs(${u})-abs(${u}-1)+1)/2)`; };
  const go = (a, d) => { const s = lin(a, d); return `(${s}^2*(3-2*${s}))`; };
  const hops = (L, t0, gap, d) => L.slice(1).reduce((e, v, i) => v === L[i] ? e : `${e}+${(v - L[i]).toFixed(2)}*${go(t0 + i * gap, d)}`, `${L[0]}`);
  const run = (pts, col, at, t0, per, o) => pts.slice(1).map((p, i) => { const [a, b] = pts[i], T = (t0 + i * per).toFixed(2), off = `1500*(1-sign(t-${T}))`, k = lin(T, per); return seg(`${a.toFixed(1)}+${off}`, b, `${a.toFixed(1)}+${off}+${(p[0] - a).toFixed(1)}*${k}`, `${b.toFixed(1)}+${(p[1] - b).toFixed(1)}*${k}`, col, Object.assign({ at, dur: 0.1 }, o)); });
  const rng = seed => { let a = seed >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let z = Math.imul(a ^ a >>> 15, 1 | a); z = z + Math.imul(z ^ z >>> 7, 61 | z) ^ z; return ((z ^ z >>> 14) >>> 0) / 4294967296; }; };
  const gauss = R => () => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
  const walk = (R, n) => { const w = [0]; for (let i = 0; i < n; i++) w.push(w[i] + (R() < 0.5 ? -1 : 1)); return w; };

  // two coins, a hundred tosses each: r = 0.89 between the walks, 0.01 between their steps
  const R1 = rng(3082), WA = walk(R1, 100), WB = walk(R1, 100), hk = box(90, 125, 780, 345, [0, 100], [-8, 24]);
  const line = (w, B) => w.map((v, i) => [B.X(i), B.Y(v)]);
  // thirty days that remember (seed 155), and the same days as pairs
  const AR = (() => { const g = gauss(rng(155)); let x = 0.3; const P = [x]; for (let i = 1; i < 31; i++) { x = 0.8 * x + 0.6 * g(); P.push(x); } return P; })();
  const tm = box(70, 150, 450, 310, [0, 30], [-2.2, 2.2]), pr = box(600, 150, 310, 310, [-2.2, 2.2], [-2.2, 2.2]), TG = 0.62;
  // forty means of a hundred days each, independent and with memory (seed 3): really drawn
  const means = (() => { const g = gauss(rng(3)), A = [], B = []; for (let j = 0; j < 40; j++) { let p = 0; for (let i = 0; i < 100; i++) p += g(); A.push(p / 100); let x = g(), q = x; for (let i = 1; i < 100; i++) { x = 0.8 * x + 0.6 * g(); q += x; } B.push(q / 100); } return [A, B]; })();
  const MX = v => 480 + 400 * v, pile = (L, base, col, at) => { const n = {}; return L.map((v, i) => { const b = Math.round(v / 0.05), h = n[b] = (n[b] || 0) + 1, y = base - 9 - (h - 1) * 16; return { t: 'mover', x: +MX(b * 0.05).toFixed(1), y: `${y - 60}+60*${go(0, 0.5)}`, r: 7, col, at: at + i * 0.045 }; }); };
  // a forecast that slides back to its mean, with its band and three days-to-come that could happen
  const fc = box(90, 130, 560, 330, [0, 14], [8, 30]), F = h => 15 + 10 * Math.pow(0.7, h), E = h => 1.96 * 2 * Math.sqrt((1 - Math.pow(0.49, h)) / 0.51), hh = Array.from({ length: 57 }, (_, i) => i / 4);
  const future = (() => { const g = gauss(rng(8)); return [0, 1, 2].map(() => { let x = 25; const P = [[0, 25]]; for (let i = 1; i <= 14; i++) { x = 15 + 0.7 * (x - 15) + 2 * g(); P.push([i, x]); } return P.map(([a, b]) => [fc.X(a), fc.Y(b)]); }); })();
  // a noisy series with a jump, and two smoothers chasing it
  const sm = box(80, 130, 800, 330, [0, 48], [0, 20]), ser = (() => { const g = gauss(rng(21)); return Array.from({ length: 49 }, (_, i) => (i < 20 ? 6 : 14) + 1.5 * g()); })();
  const smooth = a => { let s = 6; return ser.map((v, i) => { s = i ? a * v + (1 - a) * s : 6; return [sm.X(i), sm.Y(s)]; }); };
  // thirty walks
  const fan = box(90, 125, 600, 350, [0, 100], [-32, 32]), many = (() => { const R = rng(4); return Array.from({ length: 30 }, () => walk(R, 100)); })(), root = k => Array.from({ length: 51 }, (_, i) => [fan.X(i * 2), fan.Y(k * Math.sqrt(i * 2))]);
  // level against level, step against step
  const lv = box(80, 150, 350, 320, [-8, 24], [-8, 24]), st = box(540, 150, 350, 320, [-2, 2], [-2, 2]), jit = rng(9);
  const steps = WA.slice(1).map((v, i) => [v - WA[i], WB[i + 1] - WB[i]]);
  const count = (a, b) => steps.filter(q => q[0] === a && q[1] === b).length;
  // three islands: thirty six days of the real walk (seed 646), one counter a day
  const isl = (() => { const R = rng(646), P = [2]; for (let i = 1, x = 2; i < 36; i++) { const y = x + (R() < 0.5 ? -1 : 1); if (y >= 1 && y <= 3 && R() < y / x) x = y; P.push(x); } return P; })();
  const IX = [0, 180, 480, 780], IH = [0, 36, 58, 80], IY = 466, DG = 0.62, foot = i => IY - IH[i] - 31;
  const land = i => ({ t: 'art', x: IX[i], y: IY, paths: [{ d: `M${-95} 0 Q${-60} ${-IH[i]} 0 ${-IH[i]} Q60 ${-IH[i]} 95 0 Z`, fill: 'rgba(110,170,110,.75)', col: 'lime' }], at: 0 });
  const tally = (() => { const n = [0, 0, 0, 0]; return isl.map((s, i) => { const k = n[s]++; return dot(IX[s] - 65 + 26 * (k % 6), 306 - 26 * Math.floor(k / 6), 'gold2', { at: 2, dur: 0.1, r: `9*${go(1 + i * DG, 0.3)}` }); }); })();
  const arc = (a, b, h, y) => Array.from({ length: 21 }, (_, i) => [a + (b - a) * i / 20, y - 4 * h * (i / 20) * (1 - i / 20)]);
  // the coin: the curve p^6 (1 - p)^2 and chains that walk on it
  const post = p => 252 * Math.pow(p, 6) * Math.pow(1 - p, 2), cb = box(590, 140, 320, 300, [0, 1], [0, 3.2]);
  const chain = (start, seed, n, d) => { const R = rng(seed), C = [start]; for (let i = 1, p = start; i < n; i++) { const q = p + (R() - 0.5) * d; if (q > 0 && q < 1 && R() < post(q) / post(p)) p = q; C.push(p); } return C; };
  const ct = box(80, 130, 560, 340, [0, 120], [0, 1]), chains = [[0.04, 16, 'blue'], [0.5, 19, 'gold'], [0.99, 14, 'rose']].map(([s, k, c]) => [chain(s, k, 121, 0.2), c]);
  const long = chain(0.5, 77, 20000, 0.4), bins = Array.from({ length: 20 }, (_, i) => long.filter(p => Math.floor(p * 20) === i).length / long.length * 20);

  BVL.add('sa-t5', {
    title: 'Data in time, and samples that simulate',
    intro: 'Two lines rise together with a correlation of 0.89, and nothing connects them. Numbers in a row remember each other. This lesson shows what that does to averages, forecasts and tests, and how a walk with a memory can answer sums that nobody can do.',
    chapters: [
      { t: 'Two lines with nothing in common', sub: 'And a correlation of 0.89', s: [
        { k: 'draw', h: 'What links them?',
          n: 'Here are two lines, a hundred days each. One gets ahead, the other catches up, and both climb. Their correlation is nought point eight nine. So what links them? Nothing at all. I tossed two coins every day, one for each line. Heads, one step up. Tails, one step down. Two coins that never met.',
          items: [
            hk.ax({ at: 0, xt: [[0, '0'], [50, '50'], [100, '100']], yt: [[0, '0'], [10, '10'], [20, '20']] }), say(hk.X(100), hk.Y(-8) + 42, 'days', { al: 'r', col: 'dim', px: 18, at: 0 }),
            ...run(line(WA, hk), 'gold', 0, 0.8, 0.09), ...run(line(WB, hk), 'blue', 0, 0.8, 0.09),
            say(130, 150, '$r=0.89$', { px: 34, col: 'lime', at: 3 }), say(545, 425, 'heads: one step up', { px: 22, at: 7 }), say(545, 458, 'tails: one step down', { px: 22, at: 8 }) ] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3, 4],
          p: ['Say how much a hundred linked days are really worth', 'Forecast, with a band that is honest', 'Catch a nonsense correlation', 'Take the season out of a series', 'Answer hard sums by throwing dice, and by a clever walk'],
          n: 'First, what a hundred linked days are worth. Then forecasts. Then back to these two lines, and why they fool the usual test three times out of four. Then seasons. And last, dice, where the same memory turns up again.' },
      ] },

      { t: 'Today knows about yesterday', sub: 'How many opinions in a hundred days?', s: [
        { k: 'draw', h: 'Each day against the day before',
          n: 'Each dot is one day’s temperature, above or below its mean. Take two neighbours, yesterday and today. Make them one point: yesterday across, today up. Now slide along, and do that for every pair. If days were independent, you would get a shapeless cloud. But this one leans. Warm follows warm, cold follows cold. That lean has a name: the autocorrelation at lag one. Here it is close to nought point eight.',
          items: [
            tm.ax({ at: 0 }), say(tm.X(30), tm.Y(-2.2) + 24, 'day', { al: 'r', col: 'dim', px: 18, at: 0 }), say(75, 128, 'temperature, from its mean', { col: 'dim', px: 18, at: 0 }), way(AR.map((v, i) => [tm.X(i), tm.Y(v)]), 'dim', { w: 1.6, at: 0, dur: 2 }), ...AR.map((v, i) => dot(tm.X(i), tm.Y(v), 'gold', { r: 5, at: 0 + i * 0.03 })),
            { t: 'circle', r: 10, col: 'blue', w: 3, at: 1, x: hops(AR.slice(0, 30).map((_, i) => tm.X(i)), 4, TG, 0.4), y: hops(AR.slice(0, 30).map(v => tm.Y(v)), 4, TG, 0.4) }, { t: 'circle', r: 10, col: 'rose', w: 3, at: 1, x: hops(AR.slice(1).map((_, i) => tm.X(i + 1)), 4, TG, 0.4), y: hops(AR.slice(1).map(v => tm.Y(v)), 4, TG, 0.4) },
            pr.ax({ at: 2 }), say(pr.X(2.2), pr.Y(-2.2) + 24, 'yesterday', { al: 'r', col: 'blue', px: 18, at: 2 }), say(605, 128, 'today', { col: 'rose', px: 18, at: 2 }),
            ...AR.slice(1).map((v, i) => dot(pr.X(AR[i]), pr.Y(v), 'gold2', { at: 1, r: `6*${go(3.9 + i * TG, 0.3)}`, dur: 0.1 })),
            dash(pr.X(-2.1), pr.Y(-1.68), pr.X(2.1), pr.Y(1.68), 'lime', { w: 3, at: 5 }), say(pr.X(-2.1) + 8, pr.Y(1.85), '$r_1\\approx0.8$', { px: 25, col: 'lime', at: 7 }) ] },
        { k: 'draw', h: 'Forty averages, twice',
          n: 'So what does memory cost? Average a hundred independent days. Do it forty times, with new days. The averages sit in a tight bunch. Now take a hundred days that remember, with the same daily spread. Forty averages again. This bunch is three times as wide. Neighbours nearly repeat each other, so a hundred days aren’t a hundred opinions.',
          items: [
            seg(80, 270, 880, 270, 'dim', { at: 0 }), seg(80, 490, 880, 490, 'dim', { at: 3.6 }), dash(480, 110, 480, 490, 'lime', { at: 0 }), say(492, 122, 'true mean', { col: 'lime', px: 18, at: 0 }),
            say(80, 150, 'independent days', { col: 'gold', px: 22, at: 1 }), ...pile(means[0], 270, 'gold', 1.2), say(80, 192, 'error $0.1\\,\\sigma$', { px: 22, at: 3 }),
            say(80, 350, 'days with $r_1=0.8$', { col: 'blue', px: 22, at: 4 }), ...pile(means[1], 490, 'blue', 4.6), say(80, 392, 'error $0.3\\,\\sigma$', { px: 22, at: 6 }) ] },
        { k: 'eq', h: 'How many opinions?', at: [1, 3, 5, 6],
          lines: ['\\operatorname{Var}(\\bar x)=\\frac{\\sigma^2}{n}\\,\\bigl(1+2r+2r^2+2r^3+\\cdots\\bigr)', '1+\\frac{2r}{1-r}=\\frac{1+r}{1-r}', 'n_{\\text{eff}}\\approx n\\,\\frac{1-r}{1+r}', '100\\cdot\\frac{0.2}{1.8}\\approx11'], box: 2, note: 'For a long series whose memory fades like $r^k$.',
          n: 'Here is why. Square a sum, and every pair of days gives a term. Independent pairs average out. Linked ones don’t: neighbours add r, twice, the next ones r squared, and so on. Add up that geometric series. Turn it round, and you have the number of days that really count. A hundred days at nought point eight are worth eleven.' },
        { k: 'q', q: 'A sensor gives $200$ values with $r_1=0.6$. How many independent values is that worth?', qn: 'A sensor gives two hundred values, with an autocorrelation of nought point six. How many independent values is that worth?',
          o: ['$200$', '$125$', '$80$', '$50$'], c: 3, a: '$200\\cdot\\dfrac{0.4}{1.6}=50$', w: ['One minus $r$ on top, one plus $r$ below', '$80$ forgets the $1.6$ below, $125$ forgets the $0.4$ on top', '$200$ forgets the memory: its error is half what it should be'],
          an: 'Fifty. Nought point four over one point six is a quarter. So the true error is twice what you would report if you forgot.' },
      ] },

      { t: 'Forecast, and say how far', sub: 'Back to the mean', s: [
        { k: 'draw', h: 'Ten degrees too warm',
          n: 'Memory has a good side: you can forecast. Today it’s twenty five degrees, and the mean is fifteen. Tomorrow? A warm day keeps part of its warmth, here seventy percent. So ten degrees over becomes seven, then four point nine, then three point four. The forecast slides back to the mean. But every day also brings a surprise, of about two degrees. Here are three futures that could happen. Surprises add up, so the band opens, and then it stops. From there on, you know no more than a calendar.',
          items: [
            fc.ax({ at: 0, xt: [[2, '2'], [4, '4'], [6, '6'], [8, '8'], [10, '10'], [12, '12'], [14, '14']], yt: [[10, '10'], [15, '15'], [20, '20'], [25, '25']] }), say(fc.X(14), fc.Y(8) + 44, 'days ahead', { al: 'r', col: 'dim', px: 18, at: 0 }), say(96, 112, '°C', { col: 'dim', px: 18, at: 0 }),
            { t: 'path', close: true, fill: 'rgba(240,120,130,.14)', col: 'rose', w: 1.4, at: 8, dur: 1.6, pts: hh.map(h => [fc.X(h), fc.Y(F(h) + E(h))]).concat(hh.slice().reverse().map(h => [fc.X(h), fc.Y(F(h) - E(h))])) },
            dash(fc.X(0), fc.Y(15), fc.X(14), fc.Y(15), 'lime', { at: 1 }), dot(fc.X(0), fc.Y(25), 'gold', { r: 9, at: 1 }), say(fc.X(0) + 16, fc.Y(25) - 42, 'today', { col: 'gold', at: 1 }),
            ...[1, 2, 3].map(h => dot(fc.X(h), fc.Y(F(h)), 'gold', { r: 8, at: 4 + (h - 1) * 0.33 })), way(hh.map(h => [fc.X(h), fc.Y(F(h))]), 'gold', { w: 3, at: 5, dur: 2 }),
            ...future.flatMap((P, i) => run(P, ['blue', 'violet', 'ink'][i], 7, 0.2, 0.22, { w: 1.8 })),
            say(685, 190, '$+10$', { px: 26, col: 'gold', at: 1 }), say(685, 228, '$+7$', { px: 26, col: 'gold', at: 4 }), say(685, 266, '$+4.9$', { px: 26, col: 'gold', at: 4.35 }), say(685, 304, '$+3.4$', { px: 26, col: 'gold', at: 4.7 }), say(780, 228, '$\\times0.7$', { px: 24, col: 'dim', at: 3.5 }), say(780, 266, '$\\times0.7$', { px: 24, col: 'dim', at: 4.35 }), say(780, 304, '$\\times0.7$', { px: 24, col: 'dim', at: 4.7 }),
            say(685, 385, '$95\\%$ band', { col: 'rose', px: 22, at: 8 }), say(685, 416, 'stops opening', { col: 'rose', px: 22, at: 8.6 }) ] },
        { k: 'eq', h: 'The AR(1) model', at: [0, 1, 3, 5],
          lines: ['x_t-\\mu=\\varphi\\,(x_{t-1}-\\mu)+\\varepsilon_t', '\\hat x_{t+h}=\\mu+\\varphi^h\\,(x_t-\\mu)', '\\text{error variance}=\\sigma^2\\,(1+\\varphi^2+\\varphi^4+\\cdots)=\\sigma^2\\,\\frac{1-\\varphi^{2h}}{1-\\varphi^2}', 'h\\to\\infty:\\quad\\hat x=\\mu,\\quad\\text{error}=\\frac{\\sigma}{\\sqrt{1-\\varphi^2}}'], box: 1,
          n: 'In symbols: today’s distance from the mean is phi times yesterday’s, plus a surprise. So h steps ahead, phi to the h of it is left. Old surprises fade too. So their variances add up with smaller and smaller weights. That sum stays finite, and its root is the ordinary spread of the series.' },
        { k: 'calc', h: 'A river after the rain', q: 'A river’s level follows an AR(1) with mean $2.0$ m, $\\varphi=0.8$ and daily surprises $\\sigma=0.3$ m. Today it stands at $3.5$ m. Forecast it for $2$ days ahead, with its error. How long until half the excess is gone?', qn: 'A river has a mean level of two metres. Phi is nought point eight, and the daily surprises are nought point three metres. Today it stands at three and a half. Forecast it two days ahead, with its error. And how long until half the excess is gone?',
          fig: [(() => { const b = box(600, 140, 310, 300, [0, 8], [1, 4]); return b.ax({ xt: [[2, '2'], [4, '4'], [6, '6'], [8, '8']], yt: [[2, '2'], [3, '3'], [4, '4']], fns: [{ f: '2+1.5*exp(-0.22314*x)', col: 'gold' }, { f: '2', col: 'lime', dash: [6, 6] }] }); })(), say(910, 482, 'days ahead', { al: 'r', col: 'dim', px: 18 }), say(606, 122, 'level in m', { col: 'dim', px: 18 }), dot(600 + 2 * 38.75, 440 - 1.96 * 100, 'gold2', { step: 1, r: 8 }), seg(677.5, 440 - 2.344 * 100, 677.5, 440 - 1.576 * 100, 'rose', { step: 2, w: 4 }), dot(600 + 3.106 * 38.75, 440 - 175, 'violet', { step: 3, r: 8 })],
          steps: [
            { s: 'Excess today: $3.5-2.0=1.5$ m', why: 'work with the distance from the mean', n: 'Always start with the distance from the mean: one and a half metres.' },
            { s: '$2.0+0.8^2\\times1.5=2.96$ m', why: 'the excess shrinks, not the level', n: 'Two steps, so nought point six four of it is left. That makes two point nine six metres.' },
            { s: 'Error: $0.3\\sqrt{1+0.64}=0.38$ m', why: 'yesterday’s surprise counts with $0.8$', n: 'Two surprises by then: a fresh one, and an older one that has faded to nought point eight. Square, add, take the root: nought point three eight.' },
            { s: '$0.8^h=\\dfrac12\\;\\Rightarrow\\;h=\\dfrac{\\ln0.5}{\\ln0.8}=3.1$ days', why: 'the same for any excess', n: 'Half is left when nought point eight to the h is a half. Take logs: just over three days.' } ] },
        { k: 'draw', h: 'Smoothing: quick or calm',
          n: 'No model at hand? Then smooth. Keep one number. Each day, blend in a share, alpha, of the new value. Watch two of them chase a series that jumps. Alpha at nought point seven is there in two days, but shakes at every wobble. Nought point one five is calm, and late. Which is better? See which would have missed by less so far.',
          items: [
            sm.ax({ at: 0, xt: [[10, '10'], [20, '20'], [30, '30'], [40, '40']] }), say(sm.X(48), sm.Y(0) + 44, 'day', { al: 'r', col: 'dim', px: 18, at: 0 }), say(86, 112, 'value', { col: 'dim', px: 18, at: 0 }),
            ...ser.map((v, i) => dot(sm.X(i), sm.Y(v), 'dim', { r: 4.5, at: 0.6 + i * 0.03 })), say(250, 140, '$s_t=\\alpha\\,x_t+(1-\\alpha)\\,s_{t-1}$', { px: 25, col: 'violet', al: 'c', at: 3 }),
            ...run(smooth(0.7), 'gold', 4, 0.5, 0.2, { w: 3 }), ...run(smooth(0.15), 'blue', 4, 0.5, 0.2, { w: 3 }), say(560, 380, '$\\alpha=0.7$: quick, nervous', { col: 'gold', px: 22, at: 5 }), say(560, 420, '$\\alpha=0.15$: calm, late', { col: 'blue', px: 22, at: 6 }) ] },
        { k: 'tip', h: 'The bar to jump over', p: 'Every forecaster must beat the lazy ones: **as today**, **as a week ago**, **the mean**. Test it on the **last** stretch of the data, never on random days, and always show the band.'.replace(/\*\*/g, ''),
          n: 'Plot first. Then name the lazy forecaster yours must beat: as today, as last week, or the mean. And test on the last stretch of data, not on random days. Nobody will hand you next week in advance.' },
      ] },

      { t: 'The drunkard', sub: 'A trend out of nothing', s: [
        { k: 'draw', h: 'Nothing pulls back',
          n: 'Now turn the memory all the way up, to phi equals one. Nothing pulls back any more. Each step starts from wherever you stand. Here are thirty such walks. After n steps the variance is n steps’ worth, so the typical distance is root n. Ten, after a hundred steps. Your best forecast is today’s value, for ever. And its band never stops opening.',
          items: [
            fan.ax({ at: 0, yt: [[-20, '-20'], [20, '20']] }), say(fan.X(100), fan.Y(-32) + 24, 'after $100$ steps', { al: 'r', col: 'dim', px: 18, at: 0 }), say(96, 108, 'position', { col: 'dim', px: 18, at: 0 }),
            ...many.map((w, i) => way(line(w, fan), ['gold', 'blue', 'gold2'][i % 3], { w: 1.2, at: 3, dur: 6 })), way(root(1), 'rose', { w: 4, at: 4.5, dur: 2 }), way(root(-1), 'rose', { w: 4, at: 4.5, dur: 2 }), say(fan.X(100) + 12, fan.Y(10), '$+\\sqrt n$', { px: 25, col: 'rose', at: 4.7 }), say(fan.X(100) + 12, fan.Y(-10), '$-\\sqrt n$', { px: 25, col: 'rose', at: 4.7 }),
            say(930, 150, '$x_t=x_{t-1}+\\varepsilon_t$', { px: 24, col: 'violet', al: 'r', at: 1 }), dash(fan.X(0), fan.Y(0), fan.X(100), fan.Y(0), 'lime', { w: 3, at: 6 }), say(fan.X(100) + 24, fan.Y(0), 'forecast', { px: 21, col: 'lime', at: 6 }) ] },
        { k: 'draw', h: 'The two lines again',
          n: 'Back to our two coins. Plot one line against the other, one point a day. It looks like a law of nature. But a walk wanders slowly, in long stretches up and long stretches down. And two long stretches nearly always match, or mirror, each other. Now plot step against step instead. Did they move the same way on the same day? Fifty two times yes, forty eight times no. The law is gone.',
          items: [
            lv.ax({ at: 0.6, xt: [[10, '10'], [20, '20']], yt: [[10, '10'], [20, '20']] }), say(lv.X(24), lv.Y(-8) + 24, 'first line', { al: 'r', col: 'gold', px: 18, at: 0.6 }), say(86, 130, 'second line', { col: 'blue', px: 18, at: 0.6 }), ...WA.map((v, i) => dot(lv.X(v), lv.Y(WB[i]), 'gold2', { r: 5, at: 1 + i * 0.012 })), say(lv.X(1.2), lv.Y(21), '$r=0.89$', { px: 22, col: 'rose', at: 2 }),
            st.ax({ at: 5 }), say(st.X(2), st.Y(-2) + 24, 'first’s step', { al: 'r', col: 'gold', px: 18, at: 5 }), say(546, 130, 'second’s step', { col: 'blue', px: 18, at: 5 }),
            ...steps.map(([a, b], i) => dot(st.X(a + (jit() - 0.5) * 0.9), st.Y(b + (jit() - 0.5) * 0.9), 'gold2', { r: 5, at: 5.3 + i * 0.01 })), ...[[1, 1], [1, -1], [-1, 1], [-1, -1]].map(([a, b]) => say(st.X(a), st.Y(b * 1.75), `${count(a, b)} days`, { al: 'c', px: 21, at: 7 })), say(890, 130, '$r=0.01$', { px: 25, al: 'r', col: 'lime', at: 8 }) ] },
        { k: 'tip', warn: true, h: 'Everything that grows is correlated', wrong: 'Both rose for forty years and $r=0.97$, so they must be connected.', p: 'Two independent walks pass the usual $5\\%$ test for a link about three times in four (Granger and Newbold, 1974). Correlate the changes, not the levels.',
          n: 'The trap: both rose for years, so they must be connected. In nineteen seventy four, Clive Granger and Paul Newbold tried it with pure random walks. The usual test saw a link about three times in four. It should be one in twenty. Correlate the changes instead.', strikeAt: 1 },
        { k: 'q', q: 'Over forty years, televisions per home and life expectancy both rose: $r=0.97$. What is the best next step?', qn: 'Over forty years, televisions per home and life expectancy both rose. The correlation is nought point nine seven. What is the best next step?',
          o: ['Test $r$ with $n=40$', 'Collect eighty years', 'Compare the yearly changes', 'Conclude that TV is healthy'], c: 2, a: 'Compare the yearly changes', w: ['A real link should show up in the changes too', 'The test needs independent values, and these are not', 'More years of the same trend give a higher $r$, not better evidence', 'Growing wealth would raise both'],
          an: 'Compare the yearly changes. With a real link, a jump in one should show in the other. The test needs independent years, and more years only add trend.' },
      ] },

      { t: 'Take it apart', sub: 'Trend, season, and the rest', s: [
        { k: 'draw', h: 'The collapse that was autumn',
          n: 'Two years of an ice cream shop, quarter by quarter. The headline says: sales collapse after the summer, from a hundred and sixty eight to seventy two. Did they? Each season has its usual share. Winter sells about half of an average quarter, summer one and two thirds. Divide each bar by its share. Eighty five all through the first year, a hundred and two all through the second. The collapse was only autumn. Underneath, the shop grew by twenty percent.',
          items: [
            { t: 'chart', x: 90, y: 165, w: 780, h: 280, vals: [40, 100, 140, 60, 48, 120, 168, 72], to: [85, 85, 85, 85, 102, 102, 102, 102], toAt: 5, labels: ['winter', 'spring', 'summer', 'autumn', 'winter', 'spring', 'summer', 'autumn'], cols: ['blue', 'green', 'gold', 'rose', 'blue', 'green', 'gold', 'rose'], max: 180, dp: 0, px: 19, at: 0 },
            say(285, 500, 'first year', { al: 'c', col: 'dim', at: 0 }), say(675, 500, 'second year', { al: 'c', col: 'dim', at: 0 }), arr(752, 200, 806, 292, 'red', { at: 1, until: 5 }), ...[0.47, 1.18, 1.65, 0.71].flatMap((v, i) => [0, 4].map(j => say(138.75 + 97.5 * (i + j), 130, `$\\div${v}$`, { al: 'c', px: 22, col: 'violet', at: i < 1 ? 4 : 4.3 + i * 0.1 }))) ] },
        { k: 'q', q: 'Accidents a month: $50,52,47,51,49$. Then a new law: $41,44,40$. Monthly counts like these scatter by about $7$. Did the law work?', qn: 'Accidents a month: fifty, fifty two, forty seven, fifty one, forty nine. Then a new law: forty one, forty four, forty. Counts like these scatter by about seven. Did the law work?',
          o: ['Yes, down $16\\%$', 'Yes, all three are lower', 'A hint, no more', 'No, counts are random'], c: 2, a: 'A hint: $1.6$ standard errors, and nothing to compare with', w: ['The fall is $49.8-41.7=8.1$', 'Its error: $\\sqrt{\\frac{50}5+\\frac{50}3}=5.2$, so $1.6$ errors', 'Three low months in a row can be memory, not law', 'Look at a region without the law'],
          an: 'A hint, no more. The fall is eight, and its error is five. Three low months together can also be memory. Look at a place that did not get the law.' },
      ] },

      { t: 'Let the computer throw', sub: 'Monte Carlo', s: [
        { k: 'draw', h: 'Count instead of calculate',
          n: 'Nineteen forty six. Stanislaw Ulam is ill in bed, playing patience. How often does it come out? He tries to calculate it, and gives up. Then he thinks: why not play a hundred games, and count? Try it on something you know. Let rain fall on a square, and count the drops inside the quarter circle. Their share should be pi over four. Times four, and you have pi, more or less.',
          items: [
            { t: 'square', cx: 300, cy: 312, w: 330, rule: 'circle', dots: 800, seed: 5, dur: 12, at: 5 }, say(560, 185, 'share inside $\\approx\\dfrac\\pi4$', { px: 27, col: 'gold', at: 6 }), say(560, 300, '$4\\times\\dfrac{642}{800}=3.21$', { px: 30, col: 'lime', at: 7 }), say(560, 410, 'error: $\\dfrac{1.64}{\\sqrt{800}}=0.06$', { px: 23, col: 'rose', at: 7.5 }) ] },
        { k: 'draw', h: 'Why bother? Dimensions',
          n: 'For pi, that’s a miserable method. The error falls like one over root N. So one more decimal costs a hundred times the work. Then why use it? Dimensions. A grid with ten points a side needs ten points on a line. A hundred on a square. A thousand in a cube. With fifty unknowns, ten to the fifty, and no computer will ever finish. Random drops don’t mind. Their error is the same in any number of dimensions.',
          items: [
            say(480, 130, 'error $=\\dfrac{\\sigma}{\\sqrt N}$', { al: 'c', px: 28, col: 'violet', at: 1 }),
            ...Array.from({ length: 10 }, (_, i) => dot(70 + 19 * i, 400, 'gold', { r: 5, at: 5 + i * 0.05 })), say(155, 450, '$10$', { al: 'c', px: 26, col: 'gold', at: 5 }),
            ...Array.from({ length: 100 }, (_, i) => dot(310 + 19 * (i % 10), 400 - 19 * Math.floor(i / 10), 'gold', { r: 5, at: 6 + i * 0.004 })), say(396, 450, '$100$', { al: 'c', px: 26, col: 'gold', at: 6 }),
            ...Array.from({ length: 10 }, (_, z) => 9 - z).flatMap((z, j) => Array.from({ length: 19 }, (_, i) => { const a = i < 10 ? i : 9, b = i < 10 ? (z ? 9 : 9) : 18 - i; return dot(545 + 17 * a + 8.5 * z, 400 - 17 * b - 8.5 * z, z ? 'gold' : 'gold2', { r: 3.6, at: 7 + j * 0.03 }); })), ...Array.from({ length: 81 }, (_, i) => dot(545 + 17 * (i % 9), 400 - 17 * Math.floor(i / 9), 'gold2', { r: 4.2, at: 7.4 })), say(640, 450, '$1000$', { al: 'c', px: 26, col: 'gold', at: 7 }),
            say(850, 330, '$10^{50}$', { al: 'c', px: 40, col: 'rose', at: 8 }), say(850, 450, '$50$ unknowns', { al: 'c', px: 21, col: 'rose', at: 8 }) ] },
        { k: 'calc', h: 'Mirror your dice', q: 'Estimate $\\displaystyle\\int_0^1e^x\\,dx$ by throwing random $u$ in $[0,1]$ and averaging $e^u$. Is it better to use two fresh throws, or the pair $u$ and $1-u$?', qn: 'Estimate the integral of e to the x, from nought to one, by throwing a random u and averaging e to the u. Two throws: should both be fresh, or should the second be one minus u?',
          fig: [(() => { const b = box(600, 140, 310, 300, [0, 1], [0, 3]); return b.ax({ xt: [[1, '1']], yt: [[1, '1'], [2, '2']], fns: [{ f: 'exp(x)', col: 'gold' }] }); })(), { t: 'mover', r: 8, col: 'blue', x: '755+130*sin(0.9*t)', y: '440-100*exp(0.5+0.4194*sin(0.9*t))' }, { t: 'mover', r: 8, col: 'rose', x: '755-130*sin(0.9*t)', y: '440-100*exp(0.5-0.4194*sin(0.9*t))' }, { t: 'mover', r: 8, col: 'lime', step: 2, x: 755, y: '440-50*(exp(0.5+0.4194*sin(0.9*t))+exp(0.5-0.4194*sin(0.9*t)))' }, say(624, 170, '$e^x$', { px: 24, col: 'gold' }), say(624, 212, 'their average', { col: 'lime', step: 2 }), say(890, 480, '$u$ and $1-u$', { al: 'r', col: 'dim' })],
          steps: [
            { s: '$\\operatorname{Var}(e^u)=\\dfrac{e^2-1}2-(e-1)^2=0.242$', why: 'mean of the square, minus square of the mean', n: 'First one throw. Mean of the square, minus square of the mean: nought point two four two.' },
            { s: 'Two fresh throws: $\\dfrac{0.242}2=0.121$', why: 'independent: the variance halves', n: 'With two fresh throws, the variance of the average halves.' },
            { s: '$\\operatorname{Cov}=e-(e-1)^2=-0.234$', why: '$e^u\\,e^{1-u}=e$, always', n: 'Now mirror. When u is large, one minus u is small, so they pull opposite ways. Their product is always e, so the covariance is minus nought point two three four.' },
            { s: 'Mirrored: $\\dfrac{0.242-0.234}2=0.0039$', why: 'about $31$ times smaller', n: 'The pair’s average has variance nought point nought nought three nine. Thirty one times better, for one subtraction.' } ] },
        { k: 'q', q: 'A simulation with $10\\,000$ throws has an error of $0.03$. How many throws for an error of $0.01$?', qn: 'A simulation with ten thousand throws has an error of nought point nought three. How many throws for nought point nought one?',
          o: ['$30\\,000$', '$90\\,000$', '$100\\,000$', '$1\\,000\\,000$'], c: 1, a: '$10\\,000\\times3^2=90\\,000$', w: ['The error goes like $\\frac1{\\sqrt N}$: a third of it costs $9$ times the work', '$30\\,000$ forgets the root', '$1\\,000\\,000$ is for a tenth of the error'],
          an: 'Ninety thousand. A third of the error costs nine times the work.' },
        { k: 'tip', more: true, h: 'Rare things: aim, then correct', p: '$P(Z>5)=2.9\\times10^{-7}$: a million throws mostly miss. Throw from a bell around $5$ instead, and give each throw the weight $w=\\dfrac{p(x)}{q(x)}=e^{-5x+12.5}$. Then $10\\,000$ throws give $2\\%$ accuracy.',
          n: 'Going further. A standard normal passes five about three times in ten million. Plain throwing mostly sees nothing. So aim: throw from a bell around five, and half of them land there. Then correct for the cheating. Weight each throw by the true density over the one you used.' },
      ] },

      { t: 'A walk that finds its own way', sub: 'Metropolis', s: [
        { k: 'draw', h: 'Three islands, no census',
          n: 'Three islands, with one, two and three thousand people. A politician wants to share out his days in proportion, but nobody knows the total. So each day he tosses a coin: left or right? If that island has more people, he goes. If it has fewer, he goes with chance new over old. Otherwise he stays, and the day counts again. Thirty six days: six, twelve and eighteen. I picked a neat run, but any long one gets close.',
          items: [
            seg(40, IY, 920, IY, 'blue', { at: 0 }), land(1), land(2), land(3), ...[1, 2, 3].map(i => say(IX[i], IY + 24, `$${i}000$`, { al: 'c', px: 21, at: 0.3 })),
            { t: 'person', x: hops(isl.map(i => IX[i]), 1, DG, 0.45), y: hops(isl.map(i => foot(i) + 2), 1, DG, 0.45), s: 0.5, at: 2 }, ...tally,
            say(225, 140, 'uphill: always', { al: 'c', col: 'lime', px: 23, at: 3 }), say(650, 140, 'downhill: with chance $\\dfrac{\\text{new}}{\\text{old}}$', { al: 'c', col: 'rose', px: 23, at: 4 }),
            ...[6, 12, 18].map((n, i) => say(IX[i + 1] + 102, 290, `$${n}$`, { px: 34, col: 'gold', at: 6 })) ] },
        { k: 'eq', h: 'Why it settles there: detailed balance', at: [0, 1, 2, 4],
          lines: ['\\text{take }p(x\')\\ge p(x)', 'x\\to x\':\\quad p(x)\\cdot q\\cdot1', 'x\'\\to x:\\quad p(x\')\\cdot q\\cdot\\frac{p(x)}{p(x\')}=p(x)\\cdot q', '\\text{accept with}\\quad\\min\\!\\left(1,\\frac{p(x\')}{p(x)}\\right)'], box: 3, note: 'Only ratios: an unknown constant in front of $p$ cancels.',
          n: 'Why does it work? Take two places. Uphill he always goes: that traffic is p of x times q. Downhill he goes with the ratio, and the large p cancels. Equal traffic both ways, so the shares stay put. The method is from nineteen fifty three. It’s named after Nicholas Metropolis, but the program was written by Arianna Rosenbluth.' },
        { k: 'calc', h: 'A coin with a doubt', q: 'A coin gives $6$ heads in $8$ throws. Before, all $p$ were equally plausible. Your walk stands at $p=0.7$ and a step to $0.9$ is proposed. The computer’s random number is $0.64$. What happens?', qn: 'A coin gives six heads in eight throws. Before, all values of p were equally plausible. Your walk stands at p equals nought point seven. A step to nought point nine is proposed, and the computer’s random number is nought point six four. What happens?',
          fig: [cb.ax({ xt: [[0.5, '0.5'], [0.7, '0.7'], [0.9, '0.9']], fns: [{ f: '252*x^6*(1-x)^2', col: 'gold' }] }), say(910, 482, '$p$', { al: 'r', col: 'dim' }), say(600, 122, 'how plausible', { col: 'dim', px: 18 }), { t: 'mover', r: 9, col: 'lime', x: cb.X(0.7), y: cb.Y(post(0.7)) }, { t: 'circle', r: 9, col: 'rose', x: cb.X(0.9), y: cb.Y(post(0.9)), step: 1 }, arr(cb.X(0.7) + 14, cb.Y(post(0.7)), cb.X(0.9) + 4, cb.Y(post(0.9)) - 14, 'rose', { step: 1, w: 2.2 })],
          steps: [
            { s: 'Plausible in proportion to $p^6(1-p)^2$', why: 'likelihood times a flat prior', n: 'Bayes says: likelihood times prior, divided by an integral nobody wants to do. We leave that out.' },
            { s: '$\\dfrac{0.9^6\\times0.1^2}{0.7^6\\times0.3^2}=\\dfrac{0.005314}{0.010588}=0.50$', why: 'the unknown constant cancels', n: 'The ratio of new to old is nought point five. The missing integral would be on top and below.' },
            { s: '$0.64>0.50$: refused, stay at $0.7$', why: 'go only if the random number is below the ratio', n: 'So go half the time. Nought point six four is above a half: refused.' },
            { s: 'Write down $0.7$ once more', why: 'staying is part of the sample', n: 'And now the part people forget. Write down nought point seven again. Staying is a day spent there.' } ] },
        { k: 'draw', h: 'Three starts, one answer',
          n: 'Let it run from three different starts. At first each chain remembers where it began. Throw that part away. Then they all wander over the same stretch: a sign that they have arrived. Turn a long chain into a histogram, and there is the whole curve, without an integral. Its mean is nought point seven. But these are numbers in a row! Ten thousand steps, with an autocorrelation of nought point nine eight, are worth about a hundred.',
          items: [
            ct.ax({ at: 0, xt: [[40, '40'], [80, '80'], [120, '120']], yt: [[0.5, '0.5'], [1, '1']] }), say(ct.X(120), ct.Y(0) + 44, 'step', { al: 'r', col: 'dim', px: 18, at: 0 }), say(86, 112, '$p$', { col: 'dim', at: 0 }), { t: 'rect', x: ct.X(0), y: 130, w: ct.X(20) - ct.X(0), h: 340, fill: 'rgba(240,120,130,.13)', col: 'rgba(0,0,0,0)', at: 2 }, say(ct.X(21), 455, 'throw away', { col: 'rose', px: 19, at: 2 }),
            ...chains.flatMap(([c, col]) => run(c.map((p, i) => [ct.X(i), ct.Y(p)]), col, 0, 1, 0.09, { w: 2 })),
            ...bins.map((b, i) => ({ t: 'rect', x: 690, y: ct.Y((i + 1) / 20) + 1, w: Math.max(0.5, b * 58), h: 15, fill: 'gold', col: 'gold', lw: 1, at: 4 })), way(Array.from({ length: 101 }, (_, i) => [690 + 58 * post(i / 100), ct.Y(i / 100)]), 'lime', { w: 3, at: 4.6, dur: 2 }), say(700, 445, 'mean $0.70$', { col: 'lime', px: 23, at: 5 }), say(778, 112, '$n_{\\text{eff}}=10\\,000\\cdot\\frac{0.02}{1.98}\\approx101$', { al: 'c', px: 22, col: 'violet', at: 7 }) ] },
        { k: 'q', q: 'Someone’s Metropolis program only saves a value when a step is accepted. What goes wrong?', qn: 'Someone’s Metropolis program only saves a value when a step is accepted. What goes wrong?',
          o: ['Nothing, it is only shorter', 'The peaks are undercounted', 'The chain stops moving', 'The mean is right, the spread is not'], c: 1, a: 'The peaks are undercounted', w: ['Steps off a peak are often refused, so the walk stays there longest', 'Those repeats are what make a peak high', 'On the islands: $3000$ people would get too few days'],
          an: 'The peaks are undercounted. Near a peak most steps lead down, so many are refused. Those repeated days are what makes the peak high.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: 'Daily electricity demand follows an AR(1) with mean $40$ GW, $\\varphi=0.6$ and surprises of standard deviation $\\sigma=3.2$ GW. Today’s demand is $50$ GW.', ctxn: 'Daily electricity demand follows an A R one model. Its mean is forty gigawatts, phi is nought point six, and the surprises have a standard deviation of three point two. Today’s demand is fifty.',
          parts: [
            { q: 'Forecast the demand three days ahead.', qn: 'Forecast the demand three days ahead.', m: 2, a: ['M1 $40+0.6^3\\times10$', 'A1 $42.2$ GW'], an: 'Nought point six cubed of the excess is left. Forty two point two.' },
            { q: 'Give a $95\\%$ band for that forecast.', qn: 'Give a ninety five percent band for that forecast.', m: 3, a: ['M1 Variance $3.2^2\\,(1+0.6^2+0.6^4)$', 'A1 Error $3.91$ GW', 'A1 $42.2\\pm7.7$, so $34.5$ to $49.8$ GW'], w: 'Using $3.2$ alone is the error for one day, not three.', an: 'Three surprises, each faded by its age. The error is three point nine one, so the band is plus or minus seven point seven.' },
            { q: 'The mean was estimated from $144$ days. Find its standard error.', qn: 'The mean was estimated from a hundred and forty four days. Find its standard error.', m: 4, a: ['M1 Spread of the series $\\dfrac{3.2}{\\sqrt{1-0.36}}$', 'A1 $4.0$ GW', 'M1 $n_{\\text{eff}}=144\\cdot\\dfrac{0.4}{1.6}=36$', 'A1 $\\dfrac4{\\sqrt{36}}=0.67$ GW'], an: 'The series itself spreads by three point two over nought point eight, which is four. The days are worth thirty six. So four over six: nought point six seven.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 4, 5],
          p: ['Linked days are worth fewer: $n_{\\text{eff}}\\approx n\\,\\dfrac{1-r}{1+r}$', 'AR(1) forecast: $\\mu+\\varphi^h(x_t-\\mu)$, with a band that opens, then stops', 'Two walks correlate by themselves: compare changes, and equal seasons', 'Monte Carlo: average random throws, error $\\dfrac{\\sigma}{\\sqrt N}$ in any dimension', 'Metropolis: accept with $\\min(1,\\text{new}/\\text{old})$, and count the place when you stay'],
          n: 'Linked days are worth fewer than they look. A forecast goes back to the mean, and its band says how far you can see. Two lines that wander will match by themselves. So look at the changes, and compare winter with winter. When a sum is too hard, throw dice and average. Or walk, and count the days you stayed.' },
      ] },
    ],
  });
})();
