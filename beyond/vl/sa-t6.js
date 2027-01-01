// Statistics, topic 6: Data that break the rules. One long lesson for the whole topic (format: beyond/FORMAT.md section 7).
// Colours: the treated and deaths rose, people last seen alive and controls blue, the curve and the mean gold, the median and the result lime, weights violet.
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
  // ten patients: month, and whether they died (1) or were last seen alive (0)
  const TEN = [[2, 1], [3, 0], [5, 1], [6, 0], [7, 1], [9, 0], [11, 1], [12, 0], [14, 1], [15, 0]], MX = m => 110 + 48 * m, RY = i => 128 + 34 * i;
  const life = (at, t0, per, o) => TEN.flatMap(([m, d], i) => { const c = d ? 'rose' : 'blue', T = t0 + m * per, k = Object.assign({ at, dur: 0.1 }, d ? {} : o); return [seg(MX(0), RY(i), `${MX(0)}+${48 * m}*${lin(t0, +(m * per).toFixed(2))}`, RY(i), c, Object.assign({ w: 4 }, k)), d ? dot(MX(m), RY(i), 'rose', Object.assign({}, k, { r: `9*${go(T, 0.3)}` })) : arr(MX(m), RY(i), `${MX(m)}+34*${go(T, 0.3)}`, RY(i), 'blue', Object.assign({}, k, { hs: 11 }))]; });
  const months = [dash(MX(0), 115, MX(0), 462, 'dim', { at: 0, dash: null, w: 1.6 }), arr(MX(0), 462, MX(16.3), 462, 'dim', { at: 0, w: 1.8 }), ...[4, 8, 12, 16].map(m => say(MX(m), 482, `${m}`, { al: 'c', col: 'dim', px: 18, at: 0 })), say(MX(16.3), 508, 'months since joining', { al: 'r', col: 'dim', px: 18, at: 0 })];

  // all twenty ways to deal the labels: the real one first, the others in a shuffled order
  const SIX = [5, 8, 10, 11, 14, 15], CX = [150, 282, 414, 546, 678, 810], pick = (a, k) => k === 0 ? [[]] : a.length < k ? [] : [...pick(a.slice(1), k - 1).map(c => [a[0], ...c]), ...pick(a.slice(1), k)];
  const DEALS = (() => { const R = rng(6), L = pick([0, 1, 2, 3, 4, 5], 3).reverse(), rest = L.slice(1); for (let i = rest.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [rest[i], rest[j]] = [rest[j], rest[i]]; } return [L[0], ...rest]; })();
  const gapOf = d => { const s = d.reduce((a, i) => a + SIX[i], 0); return s / 3 - (63 - s) / 3; }, GX = g => 480 + 62 * g, DT = 0.5;
  const stack = (() => { const n = {}; return DEALS.map(d => { const g = Math.round(gapOf(d) * 3), h = n[g] = (n[g] || 0) + 1; return [GX(g / 3), 448 - 22 * (h - 1)]; }); })();

  // values that turn into ranks
  const VAL = [[2.1, 1], [2.9, 0], [4.4, 0], [5.0, 1], [5.6, 0], [6.1, 0], [7.7, 1], [9.0, 0], [14, 1]], VX = v => 70 + 55 * v, KX = k => 60 + 88 * k;
  // the curve of Kaplan and Meier for the ten
  const km = box(130, 128, 740, 290, [0, 16], [0, 1.06]), EV = [[2, 1, 0.9, 10], [5, 0.9, 0.7875, 8], [7, 0.7875, 0.65625, 6], [11, 0.65625, 0.4921875, 4], [14, 0.4921875, 0.24609375, 2]], ENDS = [0, 2, 5, 7, 11, 14, 16], SV = [1, 0.9, 0.7875, 0.65625, 0.4921875, 0.24609375], KA = [1, 2, 4, 5, 6];
  const k8 = box(600, 140, 310, 290, [0, 16], [0, 1.06]), steps8 = [[0, 1], [4, 1], [4, 0.875], [6, 0.875], [6, 0.58333], [13, 0.58333], [13, 0.38889], [16, 0.38889]];
  // a hundred devices with a constant hazard of 0.015 a month, ten seconds for 150 months
  const DEV = (() => { const R = rng(42), L = Array.from({ length: 100 }, () => -Math.log(1 - R()) / 0.015); return L; })(), dv = box(540, 150, 370, 290, [0, 150], [0, 1.06]);
  const c1 = box(90, 150, 360, 290, [0, 60], [0, 1.06]), c2 = box(540, 150, 360, 290, [0, 60], [0, 1.06]), sweep = `60*${lin(0.5, 7)}`;
  const TRI = 'M0 0 L-24 42 L24 42 Z', BX = v => 90 + 37 * v, slide = `(t-1)`;

  BVL.add('sa-t6', {
    title: 'Data that break the rules',
    intro: 'A trial reports an average life of 7.8 months, and every sum in it is right. It is still wrong, because of the people who were left out. This lesson is about data that do not fit the textbook: no bell curve, one absurd reading, patients who walked out, and answers nobody gave.',
    chapters: [
      { t: 'The ones who were left out', sub: 'A right sum and a wrong answer', s: [
        { k: 'draw', h: 'How long do they live?',
          n: 'Ten patients join a trial. Each line is one of them, month by month. Five die, and those are the red dots. The other five are still alive when we last hear from them. Somebody writes the report. They have five dates of death, so they take the average: seven point eight months. Every sum is right. And the answer is badly wrong. Look who was thrown out: the ones who lived.',
          items: [...months, ...life(1, 0.3, 0.42, { until: 5, dim: true }), { t: 'line', x1: MX(7.8), y1: 115, x2: MX(7.8), y2: 462, col: 'gold', w: 3, dash: [8, 6], at: 5.5 }, say(MX(7.8) + 12, 128, 'average of the dead: $7.8$', { col: 'gold', px: 22, at: 5.5 }), say(MX(16.2), 190, 'still alive,', { al: 'r', col: 'blue', px: 22, at: 8 }), say(MX(16.2), 218, 'not counted', { al: 'r', col: 'blue', px: 22, at: 8 })] },
        { k: 'pts', h: 'By the end you can', at: [0, 1, 2, 3, 4],
          p: ['Test a difference with no formula at all', 'Use ranks when there is no bell curve', 'Choose an average that survives a typing slip', 'Draw a survival curve from people who left', 'Repair a survey that the rich did not answer'],
          n: 'First, a test with no formula in it. Then ranks, and one absurd reading. Then back to these ten patients, and a fair curve. And last, the people who never answered at all.' },
      ] },

      { t: 'Shuffle the labels', sub: 'A test with no formula', s: [
        { k: 'draw', h: 'Twenty ways to deal',
          n: 'Six people, three of them on a new drug. Their scores are eleven, fourteen, fifteen. The others got five, eight, ten. The averages are five point seven apart. Luck? A t-test assumes a bell curve, and you have six numbers. So try this. If the drug does nothing, these numbers would have come out anyway. The labels are just stickers. Move them, in every possible way, and mark the gap each time. Twenty ways. Only one gap is as big as ours, and it’s ours. One in twenty.',
          items: [
            ...SIX.map((v, i) => ({ t: 'rect', x: CX[i] - 36, y: 118, w: 72, h: 84, col: 'dim', fill: 'rgba(228,238,178,.07)', at: 0 + i * 0.1 })), ...SIX.map((v, i) => say(CX[i], 161, `$${v}$`, { al: 'c', px: 32, at: 0.3 + i * 0.1 })),
            ...[0, 1, 2].map(k => ({ t: 'mover', x: hops([...DEALS, DEALS[0]].map(d => CX[d[k]]), 1, DT, 0.35), y: 222, r: 11, col: 'rose', at: 8 })), ...[3, 4, 5].map(i => dot(CX[i], 222, 'rose', { r: 11, at: 1, until: 8 })), say(64, 222, 'drug', { col: 'rose', at: 1 }),
            arr(GX(-6.4), 462, GX(6.6), 462, 'dim', { at: 8, w: 1.8 }), ...[-6, -3, 0, 3, 6].map(g => say(GX(g), 484, `$${g}$`, { al: 'c', col: 'dim', px: 18, at: 8 })), say(GX(6.6), 510, 'gap between the averages', { al: 'r', col: 'dim', px: 18, at: 8 }),
            ...stack.map(([x, y], i) => dot(x, y, i ? 'gold2' : 'rose', { at: 8, dur: 0.1, r: `10*${go(1 + i * DT - 0.2, 0.3)}` })), say(GX(5.67), 412, 'ours', { al: 'c', col: 'rose', px: 21, at: 11 }), say(90, 300, '$p=\\dfrac1{20}=0.05$', { px: 28, col: 'lime', at: 11.3 })] },
        { k: 'def', term: 'Permutation test', text: 'If the treatment does nothing, every way of sharing out the labels was equally likely: they are exchangeable. Work out the statistic for each way. $p$ is the share that are at least as extreme as the real one.',
          n: 'That is a permutation test. It needs one idea: if nothing is going on, any way of handing out the labels was as likely as any other. Draw lots for the drug, and you make that true yourself.' },
        { k: 'calc', h: 'Count the deals', q: 'Treated: $12,15,17,20$. Untreated: $6,9,11,14$. Find the one-sided $p$-value by permutation.', qn: 'Treated: twelve, fifteen, seventeen, twenty. Untreated: six, nine, eleven, fourteen. Find the one-sided p-value by shuffling the labels.',
          fig: [...[20, 17, 15, 14, 12, 11, 9, 6].map((v, i) => ({ t: 'rect', x: 590 + 84 * (i % 4), y: 150 + 96 * Math.floor(i / 4), w: 70, h: 74, col: [0, 1, 2, 4].includes(i) ? 'rose' : 'dim', fill: [0, 1, 2, 4].includes(i) ? 'rgba(240,120,130,.16)' : undefined })), ...[20, 17, 15, 14, 12, 11, 9, 6].map((v, i) => say(625 + 84 * (i % 4), 188 + 96 * Math.floor(i / 4), `$${v}$`, { al: 'c', px: 28 })), say(590, 360, 'ours adds to $64$', { col: 'rose', px: 22, step: 1 }), say(590, 400, 'the top four: $66$', { col: 'gold', px: 22, step: 2 }), say(590, 440, 'the next best: $63$', { col: 'dim', px: 22, step: 2 })],
          steps: [
            { s: '$\\binom84=70$ deals, all equally likely', why: 'choose which four get the label', n: 'Choose which four of the eight carry the label. That makes seventy deals.' },
            { s: 'Gap is largest when the treated sum is largest: ours is $64$', why: 'the total is fixed at $104$', n: 'The total never changes, so a big gap is just a big treated sum. Ours is sixty four.' },
            { s: 'Sums of $64$ or more: $66$ and $64$', why: 'swap the $12$ for the $14$, and nothing else', n: 'Which deals reach sixty four? The top four give sixty six. And ours. The next best gives sixty three. So two deals.' },
            { s: '$p=\\dfrac2{70}=0.029$', why: 'our own deal counts too', n: 'Two in seventy: nought point nought two nine.' } ] },
        { k: 'eq', h: 'Too many deals to list', at: [0, 2, 4],
          lines: ['\\binom{24}{12}=2\\,704\\,156', '\\hat p=\\frac{1+b}{1+B}=\\frac{1+9}{1+2000}=0.0050', '\\text{uncertainty}\\approx\\sqrt{\\frac{p\\,(1-p)}{B}}'], box: 1, note: '$B$ random shuffles, of which $b$ were at least as extreme.',
          n: 'Twelve against twelve makes two point seven million deals. So let a computer try two thousand at random. Say nine beat the real one. Don’t report nine in two thousand. The real deal is a possible deal too, so count it, above and below. Otherwise, with no hits, you would claim a p of nought.' },
        { k: 'q', q: 'Five get a new method, five the old, chosen by lot. However huge the effect, what is the smallest one-sided $p$ this design can give?', qn: 'Five pupils get a new method, and five the old, chosen by lot. However huge the effect, what is the smallest one-sided p that this design can give?',
          o: ['$0$', '$\\frac1{252}$', '$\\frac1{120}$', '$\\frac1{10}$'], c: 1, a: '$1/\\binom{10}5=\\dfrac1{252}\\approx0.004$', w: ['The real deal always counts as one', '$120=5!$ shuffles pairs, not two groups', 'Work this out before the experiment: $3$ against $3$ stops at $0.05$'],
          an: 'One in two hundred and fifty two. There are that many ways to split ten into fives, and the real one always counts. Five factorial is for shuffling pairs.' },
        { k: 'tip', warn: true, h: 'Shuffle what was really random', wrong: 'Before and after for each patient: shuffle all the labels together.', p: 'In a paired design only the two values inside a pair could have been swapped. With $n$ pairs there are $2^n$ arrangements, not $\\binom{2n}n$.',
          n: 'A common mistake: each patient is measured before and after, and all the labels go in one bag. But only the two numbers inside one patient could have been swapped. So flip a coin for each pair.', strikeAt: 1 },
      ] },

      { t: 'Keep only the order', sub: 'Ranks', s: [
        { k: 'draw', h: 'From sizes to places',
          n: 'Nine results, group A in gold, group B in blue. Now forget the sizes, and line them up: first, second, third, up to ninth. Add up the places of group A. One, four, seven and nine: twenty one. By chance alone you would expect twenty. Nothing here. Now watch the largest value. Make it fourteen thousand. Off it goes. And its place? Still ninth. The test doesn’t even notice.',
          items: [
            arr(60, 200, 905, 200, 'dim', { at: 0, w: 1.8 }), ...[2, 4, 6, 8, 10, 12, 14].map(v => say(VX(v), 224, `${v}`, { al: 'c', col: 'dim', px: 18, at: 0 })), say(70, 130, 'group A', { col: 'gold', px: 22, at: 0.5 }), say(220, 130, 'group B', { col: 'blue', px: 22, at: 0.7 }),
            ...VAL.slice(0, 8).map(([v, a], i) => dot(VX(v), 180, a ? 'gold' : 'blue', { r: 10, at: 0 + i * 0.06 })), { t: 'circle', x: `${VX(14)}+220*${go(0, 2.5)}`, y: 180, r: 10, fill: 'gold', col: 'gold', at: 8 }, dot(VX(14), 180, 'gold', { r: 10, at: 0.5, until: 8 }), say(905, 145, '$14\\,000\\rightarrow$', { al: 'r', col: 'rose', px: 24, at: 7.6 }),
            ...VAL.map(([v, a], i) => ({ t: 'circle', x: KX(i + 1), y: 380, r: 27, col: 'dim', w: 1.6, at: 1 })), ...VAL.map(([v, a], i) => ({ t: 'mover', x: `${VX(v)}+${(KX(i + 1) - VX(v)).toFixed(1)}*${go(0.3 + i * 0.35, 0.8)}`, y: `180+200*${go(0.3 + i * 0.35, 0.8)}`, r: 13, col: a ? 'gold' : 'blue', at: 1 })), ...VAL.map(([v, a], i) => say(KX(i + 1), 426, `$${i + 1}$`, { al: 'c', px: 24, col: a ? 'gold' : 'dim', at: 1.4 + i * 0.06 })),
            say(480, 485, '$W=1+4+7+9=21$', { al: 'c', px: 28, col: 'gold', at: 3 }), say(740, 485, 'expected: $20$', { px: 23, col: 'lime', at: 4 })] },
        { k: 'eq', h: 'What chance alone would give', at: [1, 3, 5],
          lines: ['E[W]=n_1\\cdot\\frac{N+1}{2}=4\\cdot\\frac{10}2=20', '\\operatorname{Var}(W)=\\frac{n_1n_2\\,(N+1)}{12}=\\frac{4\\cdot5\\cdot10}{12}=16.7', 'z=\\frac{21-20}{4.08}=0.24'], box: 0, note: 'The Wilcoxon rank sum, also called Mann–Whitney.',
          n: 'Where does twenty come from? If the labels mean nothing, each member of group A is equally likely to hold any place from one to nine. So on average, five. Four members, twenty. The variance has a formula too, and its root is four point nought eight. We are a quarter of that away. Frank Wilcoxon, a chemist who tested insecticides, published this in nineteen forty five.' },
        { k: 'draw', h: 'The price of safety',
          n: 'But you threw the sizes away. What does that cost? Take a t-test on a thousand observations. If the data really are a bell curve, ranks need one thousand and forty seven to do the same work. Under five percent more. Now give the data heavy tails, with more wild values. There the ranks need only six hundred and sixty seven. A cheap insurance, and sometimes it pays you.',
          items: [
            { t: 'chart', x: 120, y: 160, w: 720, h: 270, vals: [1000, 1000, 1000, 1000], to: [1000, 1047, 1000, 667], toAt: 3, labels: ['t-test', 'ranks', 't-test', 'ranks'], cols: ['blue', 'gold', 'blue', 'gold'], max: 1150, px: 20, at: 2 },
            say(300, 490, 'bell curve', { al: 'c', px: 23, at: 3 }), say(660, 490, 'heavy tails', { al: 'c', px: 23, at: 5 }), say(300, 130, '$\\times\\,\\frac\\pi3$', { al: 'c', px: 28, col: 'rose', at: 4 }), say(660, 130, '$\\times\\,\\frac23$', { al: 'c', px: 28, col: 'lime', at: 6 })] },
        { k: 'calc', h: 'A rank sum by hand', q: 'Treated: $3.1,\\ 4.8,\\ 5.2,\\ 6.0,\\ 9.7$. Control: $1.2,\\ 2.0,\\ 2.7,\\ 3.9,\\ 4.1$. Use ranks. Is there a difference?', qn: 'Treated: three point one, four point eight, five point two, six, and nine point seven. Control: one point two, two, two point seven, three point nine, four point one. Use ranks. Is there a difference?',
          fig: [[1.2, 0], [2.0, 0], [2.7, 0], [3.1, 1], [3.9, 0], [4.1, 0], [4.8, 1], [5.2, 1], [6.0, 1], [9.7, 1]].flatMap(([v, a], i) => { const x = 615 + 66 * (i % 5), y = 190 + 150 * Math.floor(i / 5); return [dot(x, y, a ? 'rose' : 'blue', { r: 24 }), say(x, y + 1, v.toFixed(1), { al: 'c', px: 19, col: '#0a1914' }), say(x, y + 46, `$${i + 1}$`, { al: 'c', px: 24, col: a ? 'rose' : 'dim', step: 0 })]; }).concat([say(590, 130, 'treated', { col: 'rose' }), say(715, 130, 'control', { col: 'blue' }), say(590, 450, '$W=38$', { px: 24, col: 'rose', step: 0 })]),
          steps: [
            { s: 'Treated places: $4,7,8,9,10$, so $W=38$', why: 'rank all ten together', n: 'Rank all ten in one line. The treated hold places four, seven, eight, nine and ten. Together thirty eight.' },
            { s: '$E[W]=5\\cdot\\dfrac{11}2=27.5$', why: 'average place $5.5$, five members', n: 'By chance: five members with an average place of five and a half. Twenty seven and a half.' },
            { s: 'sd $=\\sqrt{\\dfrac{5\\cdot5\\cdot11}{12}}=4.79$, so $z=2.19$', why: '$10.5$ above the mean', n: 'The standard deviation is four point seven nine. So we are more than two of them above.' },
            { s: 'Exactly: $4$ of $252$ deals reach $38$, $p=0.016$', why: 'small groups: count, do not approximate', n: 'And with groups this small, you can count. Only four of the two hundred and fifty two deals reach thirty eight: nought point nought one six.' } ] },
      ] },

      { t: 'One slip of the finger', sub: 'Averages that do not panic', s: [
        { k: 'draw', h: 'The balance point moves',
          n: 'Six readings, all close to two. The mean is where they balance. Now somebody types twenty one instead of two point one. Watch the balance point. It has to follow, all the way to five point three, where there isn’t a single reading. The median only asks which value is in the middle. One wrong value is one vote, however wrong it is. So it hardly stirs: two point two five.',
          items: [
            seg(70, 350, 900, 350, 'ink', { w: 5, at: 0 }), ...[0, 5, 10, 15, 20].map(v => say(BX(v), 440, `$${v}$`, { al: 'c', col: 'dim', px: 20, at: 0 })), ...[0, 5, 10, 15, 20].map(v => seg(BX(v), 410, BX(v), 424, 'dim', { w: 2, at: 0 })), seg(70, 417, 900, 417, 'dim', { w: 1.4, at: 0 }),
            ...[2.0, 2.1, 2.2, 2.3, 2.4].map((v, i) => dot(BX(v), 334 - 27 * i, 'blue', { r: 13, at: 0 + i * 0.1 })), dot(BX(2.1) + 27, 334, 'rose', { r: 13, at: 0.5, until: 2 }), { t: 'mover', x: `${(BX(2.1) + 27).toFixed(1)}+${(BX(21) - BX(2.1) - 27).toFixed(1)}*${go(1, 7)}`, y: 334, r: 13, col: 'rose', at: 2 },
            { t: 'art', x: BX(2.183), y: 353, paths: [{ d: TRI, fill: 'gold', col: 'gold2' }], at: 1, until: 2 }, { t: 'art', x: `${BX(2.183).toFixed(1)}+${(37 * 3.15).toFixed(1)}*${go(1, 7)}`, y: 353, paths: [{ d: TRI, fill: 'gold', col: 'gold2' }], at: 2 },
            say(BX(21), 296, '$21$', { al: 'c', col: 'rose', px: 26, at: 3.6 }), say(BX(5.333), 480, 'mean $5.33$', { al: 'c', col: 'gold', px: 24, at: 4.5 }), arr(BX(2.25), 150, BX(2.25), 200, 'lime', { at: 5, w: 4 }), say(BX(2.25) + 18, 160, 'median $2.25$', { col: 'lime', px: 24, at: 5 })] },
        { k: 'tbl', h: 'One keystroke', rows: [['', 'without the slip', 'with it'], ['mean', '$2.18$', '$5.33$'], ['standard deviation', '$0.15$', '$7.68$'], ['median', '$2.15$', '$2.25$'], ['$1.4826\\times$ MAD', '$0.15$', '$0.22$']],
          n: 'The spread is hit even harder, because it squares distances: from nought point one five to seven point seven. Fifty times too wide, from one key. So use the median absolute deviation: the middle one of the distances from the median. Times one point four eight, it matches a standard deviation on a bell curve. It hardly moves.' },
        { k: 'q', q: 'You have $11$ readings. How many can be complete rubbish while the median still has to lie among the good ones?', qn: 'You have eleven readings. How many of them can be complete rubbish, while the median still has to lie among the good ones?',
          o: ['$0$', '$1$', '$5$', '$10$'], c: 2, a: '$5$: fewer than half', w: ['The median is the $6$th of $11$: five on each side', 'Even if all five bad ones sit at one end, the $6$th is a good one', '$0$ is the answer for the mean: a single bad value can take it anywhere'],
          an: 'Five. The median is the sixth in line. Put all five bad ones at one end, and the sixth is still good. For the mean the answer is none.' },
        { k: 'tip', h: 'So why does anybody use the mean?', p: 'On a true bell curve the median needs $\\frac\\pi2=1.57$ times the data. Sure of your world: the mean. Not sure: the median. In an exam, say what you assume before you compute.',
          n: 'Then why keep the mean? Because on a real bell curve it’s better. The median needs fifty seven percent more data for the same precision. So say what you assume, before you compute. Sure of your world? The mean. Not sure? The median.' },
      ] },

      { t: 'Last seen alive', sub: 'Censored data and the survival curve', s: [
        { k: 'draw', h: 'Who is still at risk?',
          n: 'Back to our ten. One line ends at month six with an arrow. We don’t know what came next. But we know they lived through six months, and that’s evidence. Such a value is called censored. Calling it a death gives eight point four, still too small. So stop asking for an average. Go month by month. Take month five. Draw a line down. Who is still being watched? Eight people. One of them dies. Seven eighths came through.',
          items: [...months, ...life(0, -20, 0.1), { t: 'rect', x: MX(0) + 4, y: RY(3) - 15, w: 48 * 6 + 40, h: 30, col: 'gold', at: 1, until: 6 }, seg(MX(5), 112, MX(5), 462, 'gold', { w: 3.4, at: 8 }), ...TEN.slice(2).map((q, i) => dot(MX(5), RY(i + 2), 'gold2', { r: 9, at: 10 + i * 0.08 })), say(MX(5) + 16, 145, '$8$ at risk, $1$ dies: $\\times\\dfrac78$', { px: 26, col: 'gold', at: 11 })] },
        { k: 'draw', h: 'The curve, step by step',
          n: 'Do that at every death, and multiply. At month two, ten are at risk and one dies: nine tenths. At month five, times seven eighths. Somebody left at month three, so the crowd is smaller. At month seven, times five sixths. At eleven, times three quarters. And at fourteen, two are left, and one dies. The curve crosses a half at month eleven. That is the median survival. Not seven point eight.',
          items: [
            km.ax({ at: 0, xt: [[2, '2'], [5, '5'], [7, '7'], [11, '11'], [14, '14']], yt: [[0.5, '0.5'], [1, '1']] }), say(km.X(16), 448, 'months', { al: 'r', col: 'dim', px: 18, at: 0 }), say(136, 112, 'alive', { col: 'dim', px: 18, at: 0 }), seg(km.X(0), km.Y(1), km.X(2), km.Y(1), 'gold', { w: 4, at: 0.3 }),
            ...EV.flatMap(([m, a, b, n], i) => [seg(km.X(m), km.Y(a), km.X(m), km.Y(b), 'rose', { w: 4, at: KA[i] + 0.1, dur: 0.5 }), seg(km.X(m), km.Y(b), km.X(ENDS[i + 2]), km.Y(b), 'gold', { w: 4, at: KA[i] + 0.4 }), say(km.X(m) + 10, km.Y(a) - 24, `$\\times\\frac{${n - 1}}{${n}}$`, { px: 27, col: 'rose', at: KA[i] + 0.1 }), say(km.X(m), 484, `$${n}$`, { al: 'c', px: 26, col: 'blue', at: KA[i] })]), say(122, 484, 'at risk', { al: 'r', px: 18, col: 'blue', at: 1 }),
            ...[[3, 0.9, 2.3], [6, 0.7875, 3], [9, 0.65625, 4.5], [12, 0.4921875, 5.5], [15, 0.24609375, 6.6]].map(([m, s, at]) => seg(km.X(m), km.Y(s) - 11, km.X(m), km.Y(s) + 11, 'blue', { w: 3.4, at })), dash(km.X(0), km.Y(0.5), km.X(11), km.Y(0.5), 'lime', { w: 3, at: 7 }), dash(km.X(11), km.Y(0.5), km.X(11), km.Y(0), 'lime', { w: 3, at: 7.5 }), say(km.X(8.8), km.Y(0.13), 'median $11$', { al: 'c', col: 'lime', px: 24, at: 8 })] },
        { k: 'eq', h: 'Kaplan and Meier, 1958', at: [0, 1, 3],
          lines: ['S(t)=P_1\\cdot P_2\\cdot P_3\\cdots', '\\hat S(t)=\\prod_{t_i\\le t}\\left(1-\\frac{d_i}{n_i}\\right)', '\\operatorname{Var}(\\hat S)\\approx\\hat S^2\\sum_i\\frac{d_i}{n_i\\,(n_i-d_i)}'], box: 1, note: '$d_i$ deaths among $n_i$ at risk. The last line is Greenwood’s formula.',
          n: 'To survive past a year, you come through the first danger, then the second given the first, and so on. Each factor is estimated by the people still being watched then. Edward Kaplan was thinking about vacuum tubes, Paul Meier about patients, and they published it together. The last line says how far to trust it.' },
        { k: 'calc', h: 'Two deaths on one day', q: 'Eight patients. Deaths at $4,6,6,13$ months. Last seen alive at $5,9,15,15$. Find the survival at $14$ months, its standard error, and the median.', qn: 'Eight patients. Deaths at four, six, six and thirteen months. Last seen alive at five, nine, fifteen and fifteen. Find the survival at fourteen months, its standard error, and the median.',
          fig: [k8.ax({ xt: [[4, '4'], [6, '6'], [13, '13']], yt: [[0.5, '0.5'], [1, '1']] }), say(910, 474, 'months', { al: 'r', col: 'dim', px: 18 }), ...[[0, 1, -1], [1, 3, 0], [3, 5, 1], [5, 7, 2]].map(([a, b, st]) => way(steps8.slice(a, b + 1).map(([x, y]) => [k8.X(x), k8.Y(y)]), 'gold', st < 0 ? { w: 3.4 } : { w: 3.4, step: st })), dash(k8.X(0), k8.Y(0.5), k8.X(16), k8.Y(0.5), 'lime', { step: 3 }), say(k8.X(13) + 6, k8.Y(0.389) + 20, '$0.39$', { px: 22, col: 'gold', step: 2 })],
          steps: [
            { s: 'Month $4$: $8$ at risk, $\\times\\dfrac78$', why: 'nobody has left yet', n: 'At month four, eight at risk, and one dies.' },
            { s: 'Month $6$: $6$ at risk, $2$ die, $\\times\\dfrac46$', why: 'one died, one left at month $5$', n: 'By month six, one has died and one has left. Six at risk, and two die: four sixths.' },
            { s: 'Month $13$: $3$ at risk, $\\times\\dfrac23$, so $\\hat S=0.39$', why: '$\\frac78\\cdot\\frac46\\cdot\\frac23$', n: 'At thirteen, three are left. Multiply all: nought point three nine.' },
            { s: 'Median: $13$ months', why: '$0.58$ before, $0.39$ after', n: 'Before that the curve stood at nought point five eight. So it drops through a half at month thirteen.' },
            { s: '$0.39\\sqrt{\\dfrac1{56}+\\dfrac2{24}+\\dfrac16}=0.20$', why: '$d/(n(n-d))$ for each death time', n: 'Greenwood’s sum gives an error of nought point two. So survival could be almost nothing, or nearly eighty percent. Eight patients buy you a shape, not a number.' } ] },
        { k: 'q', q: 'A patient was last seen alive at month $9$. In which risk sets do they count?', qn: 'A patient was last seen alive at month nine. In which risk sets do they count?',
          o: ['None: the outcome is unknown', 'All of them', 'Those up to month $9$', 'Only the one at month $9$'], c: 2, a: 'All up to month $9$, none after', w: ['We know they came through every death before month $9$', 'None throws away true evidence', 'All would claim they lived on, and nobody knows that'],
          an: 'Every one up to month nine, and none after. Leaving them out throws away evidence. Keeping them in claims something nobody knows.' },
      ] },

      { t: 'The risk of the next moment', sub: 'Hazard, and comparing two curves', s: [
        { k: 'draw', h: 'A hundred devices',
          n: 'Here are a hundred devices. Each month, each one that still works has the same small chance to fail: one and a half percent. That rate is called the hazard. Watch them go out. Later fewer fail, but only because fewer are left. The risk of each one never changes. So the curve is e to the minus h t, and half are gone after forty six months. To estimate the rate, divide failures by all the time watched. Nine failures in six hundred device months gives nought point nought one five.',
          items: [
            ...DEV.map((T, i) => dot(85 + 38 * (i % 10), 135 + 36 * Math.floor(i / 10), 'gold', Object.assign({ at: 0, dur: 0.6, until: 3, r: 12 }))), ...DEV.map((T, i) => ({ t: 'circle', x: 85 + 38 * (i % 10), y: 135 + 36 * Math.floor(i / 10), r: 12, col: 'dim', w: 1, at: 0 })), ...DEV.map((T, i) => ({ t: 'circle', dur: 0.05, x: 85 + 38 * (i % 10), y: 135 + 36 * Math.floor(i / 10), fill: 'gold', col: 'gold', w: 1, at: 3, r: T > 148 ? 12 : `12*(1-${go(1.1 + T / 15, 0.3)})` })),
            dv.ax({ at: 3, xt: [[50, '50'], [100, '100'], [150, '150']], yt: [[0.5, '0.5'], [1, '1']], fns: [{ f: 'exp(-0.015*x)', col: 'gold' }], trace: { f: 0, x: `150*${lin(1.1, 10)}` } }), say(910, 482, 'months', { al: 'r', col: 'dim', px: 18, at: 3 }), say(546, 132, 'share working', { col: 'dim', px: 18, at: 3 }),
            say(690, 162, '$S(t)=e^{-ht}$', { px: 27, col: 'gold', at: 6 }), dash(dv.X(46.2), dv.Y(0.5), dv.X(46.2), dv.Y(0), 'lime', { w: 3, at: 6.5 }), dash(dv.X(0), dv.Y(0.5), dv.X(46.2), dv.Y(0.5), 'lime', { w: 3, at: 6.5 }), say(690, 222, '$\\dfrac{\\ln2}{h}=46$', { px: 24, col: 'lime', at: 6.5 }), say(728, 292, '$\\hat h=\\dfrac{9}{600}$', { px: 24, col: 'violet', at: 8 })] },
        { k: 'draw', h: 'Two curves, one number',
          n: 'Now compare two groups. The log-rank test goes from death to death, and asks how many you would expect in each group if they were alike. A Cox model gives one number, the hazard ratio. Nought point six four means: at any moment, people on the drug die at sixty four percent of the rate. But that’s only fair if the ratio stays the same. On the right, the new treatment hurts first, and helps later. The curves cross. One number for that is nonsense.',
          items: [
            c1.ax({ at: 0, xt: [[20, '20'], [40, '40'], [60, '60']], yt: [[0.5, '0.5'], [1, '1']], fns: [{ f: 'exp(-0.03*x)', col: 'blue' }], trace: { f: 0, x: sweep } }), c1.ax({ at: 0.4, axes: false, fns: [{ f: 'exp(-0.0192*x)', col: 'gold' }], trace: { f: 0, x: sweep } }), say(450, 482, 'months', { al: 'r', col: 'dim', px: 18, at: 0 }), say(96, 132, 'share alive', { col: 'dim', px: 18, at: 0 }), say(310, 222, 'drug', { px: 22, col: 'gold', at: 0.5 }), say(150, 372, 'control', { px: 22, col: 'blue', at: 0.5 }), say(290, 170, 'hazard ratio $0.64$', { px: 22, al: 'c', col: 'lime', at: 3 }),
            c2.ax({ at: 5, xt: [[20, '20'], [40, '40'], [60, '60']], yt: [[0.5, '0.5'], [1, '1']], fns: [{ f: 'exp(-0.03*x)', col: 'blue' }], trace: { f: 0, x: sweep } }), c2.ax({ at: 5, fns: [{ f: 'exp(-0.9*(1-exp(-x/8)))', col: 'gold' }], trace: { f: 0, x: sweep } }), say(900, 482, 'months', { al: 'r', col: 'dim', px: 18, at: 5 }), say(546, 132, 'share alive', { col: 'dim', px: 18, at: 5 }), { t: 'circle', x: c2.X(29.2), y: c2.Y(Math.exp(-0.03 * 29.2)), r: 17, col: 'rose', w: 3, at: 6 }, say(740, 190, 'no single ratio', { px: 22, al: 'c', col: 'rose', at: 7 })] },
        { k: 'q', q: 'With the old treatment $40\\%$ survive three years. The new one has a hazard ratio of $0.5$ throughout. How many survive three years on it?', qn: 'With the old treatment, forty percent survive three years. The new one has a hazard ratio of nought point five throughout. How many survive three years on it?',
          o: ['$20\\%$', '$63\\%$', '$70\\%$', '$80\\%$'], c: 1, a: '$S_{\\text{new}}=S_{\\text{old}}^{\\,0.5}=\\sqrt{0.4}=0.63$', w: ['The ratio multiplies the hazard, and the hazard sits in the exponent', '$80\\%$ doubles the survivors', '$70\\%$ halves the share of deaths: near, but the risk acts on fewer and fewer people'],
          an: 'Sixty three percent. The ratio multiplies the hazard, which sits in the exponent. So take survival to the power of a half. Halving the deaths gives seventy, but the risk acts on fewer and fewer people.' },
      ] },

      { t: 'The answers nobody gave', sub: 'Missing for a reason', s: [
        { k: 'draw', h: 'The quiet rich',
          n: 'A town of twenty. Twelve earn three units, eight earn nine. The true mean is five point four. Now send round a survey. Half of the high earners don’t answer. The mean of the answers is four point five. Ask ten times as many people, and it’s four point five again. The cure: weight each answer by one over the chance of getting it. The rich who did answer count double. Five point four again. But you must know that chance.',
          items: [
            { t: 'people', x: 90, y: 190, n: 12, per: 6, gap: 62, size: 46, mark: 12, col: 'blue', at: 1 }, say(245, 335, 'earn $3$', { al: 'c', px: 24, col: 'blue', at: 1 }), { t: 'people', x: 580, y: 190, n: 4, per: 4, gap: 62, size: 46, mark: 4, col: 'gold', at: 1.5 }, { t: 'people', x: 580, y: 267.5, n: 4, per: 4, gap: 62, size: 46, mark: 4, col: 'gold', at: 1.6, until: 4, dim: true }, say(673, 335, 'earn $9$', { al: 'c', px: 24, col: 'gold', at: 1.5 }),
            say(860, 268, 'no answer', { al: 'c', px: 21, col: 'rose', at: 4 }), ...[0, 1, 2, 3].map(i => say(580 + 62 * i, 142, '$\\times2$', { al: 'c', px: 23, col: 'violet', at: 8 })),
            say(60, 392, 'truth: $\\dfrac{12\\cdot3+8\\cdot9}{20}=5.4$', { px: 23, col: 'lime', at: 2 }), say(510, 392, 'answers: $\\dfrac{12\\cdot3+4\\cdot9}{16}=4.5$', { px: 23, col: 'rose', at: 5 }), say(425, 482, 'weighted: $\\dfrac{12\\cdot3+2\\cdot4\\cdot9}{12+8}=5.4$', { px: 23, col: 'violet', at: 9 })] },
        { k: 'q', q: 'Someone fills every empty cell of a table with the average of its column. What does that do?', qn: 'Someone fills every empty cell of a table with the average of its column. What does that do?',
          o: ['Nothing: the mean is unchanged', 'It makes the spread too small', 'It makes the spread too large', 'It repairs the bias'], c: 1, a: 'The spread shrinks, and every test is too sure', w: ['The invented people are all exactly average', 'The mean of the answers stays, and so does its bias', 'Better: fill each gap several times, with noise, and compare the copies'],
          an: 'It makes the spread too small. You invented people who are all exactly average, so every test becomes too sure. And the bias is still there.' },
        { k: 'tip', more: true, h: 'When leaving is not innocent', p: 'Kaplan–Meier is fair only if leaving has nothing to do with the risk. Missing for no reason, for a reason you measured, or because of the missing value itself: only the first two can be repaired from the data.',
          n: 'Going further. There is one weak spot. If patients leave because they feel the end coming, then those who stay are too healthy, and the curve is too kind. Same with the survey. Missing for a reason you measured can be repaired. Missing because of the value itself cannot, and no formula will warn you.' },
      ] },

      { t: 'Put it all together', sub: 'An exam question, then the whole topic on one board', s: [
        { k: 'xq', ctx: 'Twelve patients are followed for $12$ months. They die at months $3,8,8$. Two are last seen alive at months $5$ and $6$. The other seven are alive at month $12$.', ctxn: 'Twelve patients are followed for twelve months. Three die, at months three, eight and eight. Two are last seen alive, at months five and six. The other seven are alive at month twelve.',
          parts: [
            { q: 'A report says: average survival $6.3$ months. What is wrong?', qn: 'A report says that average survival is six point three months. What is wrong?', m: 2, a: ['B1 It uses only the three who died', 'B1 The nine others were alive when last seen, seven of them at month $12$: it is far too small'], an: 'One mark for saying that it uses only the dead. One for saying that most of the others lived longer, so it’s too small.' },
            { q: 'Find the Kaplan–Meier survival at $12$ months.', qn: 'Find the Kaplan Meier survival at twelve months.', m: 3, a: ['M1 Month $3$: $\\dfrac{11}{12}$', 'M1 Month $8$: $9$ at risk, $2$ die, $\\dfrac79$', 'A1 $\\dfrac{11}{12}\\cdot\\dfrac79=0.71$'], w: 'Using $11$ at risk forgets the two who left.', an: 'Eleven twelfths, then seven ninths, because one has died and two have left. Nought point seven one.' },
            { q: 'Estimate the death rate per patient-month, taking the hazard as constant.', qn: 'Estimate the death rate per patient month, taking the hazard as constant.', m: 3, a: ['M1 Time watched: $3+8+8+5+6+7\\cdot12$', 'A1 $114$ patient-months', 'A1 $\\dfrac3{114}=0.026$'], an: 'Everybody gives the time they were watched: a hundred and fourteen months in all. Three over that is nought point nought two six.' } ] },
        { k: 'sum', h: 'The whole topic', at: [0, 1, 2, 3, 5],
          p: ['Permutation test: $p=$ share of deals at least as extreme', 'Ranks keep the order only: $E[W]=n_1\\dfrac{N+1}2$, at a price under $5\\%$', 'One bad value can move the mean anywhere, the median hardly', 'Kaplan–Meier: $\\hat S=\\prod\\left(1-\\dfrac{d_i}{n_i}\\right)$, and leavers count until they leave', 'Ask who is missing, and why, before you average'],
          n: 'No bell curve? Move the labels, and count. Keep only the order, and it costs almost nothing. Afraid of one bad value? Take the median. For lives, multiply what came through at each death. Someone who walked out has still told you something true. And whenever somebody shows you an average, ask who isn’t in it.' },
      ] },
    ],
  });
})();
