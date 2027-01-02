// Life and the Brain, topic 1: how life works (one long lesson, FORMAT.md section 7)
// Colours: what gains or is safe green, rabbits and the thing to watch gold, foxes, mistakes and the ill rose, letters blue and violet.
(function () {
  'use strict';
  const PI = Math.PI, r1 = v => Math.round(v * 10) / 10;
  const text = (x, y, s, col, px, al, at, more) => Object.assign({ t: 'text', x, y, s, col, px: px || 19, al: al || 'c', at }, more || {});
  const art = (x, y, paths, at, more) => Object.assign({ t: 'art', x, y, paths, at }, more || {});
  const line = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at }, more || {});
  const arrow = (x1, y1, x2, y2, col, at, more) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, at }, more || {});
  const rect = (x, y, w, h, col, fill, at, more) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, more || {});
  const circle = (x, y, r, col, fill, at, more) => Object.assign({ t: 'circle', x, y, r, col, fill, at }, more || {});
  const cells = (x, y, cell, rows, at, more) => Object.assign({ t: 'cells', x, y, cell, rows, at }, more || {});
  const path = (pts, col, at, more) => Object.assign({ t: 'path', pts, col, at }, more || {});
  const S = (c, sp) => `(0.5+0.5*tanh(${sp || 4}*(t-${(+c).toFixed(2)})))`;         // 0, then 1, round second c
  const loop = T => `(t/${T}-floor(t/${T}))`;

  // moths and bark
  const WING = 'M0 -12Q-30 -34 -44 -12Q-40 12 -6 10Q-18 22 -4 22L0 12L4 22Q18 22 6 10Q40 12 44 -12Q30 -34 0 -12Z', FEEL = 'M-2 -16Q-8 -28 -14 -30M2 -16Q8 -28 14 -30', DOTS = 'M-28 -14a2 2 0 1 0 .1 0M-18 -4a2 2 0 1 0 .1 0M-32 -3a1.6 1.6 0 1 0 .1 0M-14 -14a1.6 1.6 0 1 0 .1 0M28 -14a2 2 0 1 0 .1 0M18 -4a2 2 0 1 0 .1 0M32 -3a1.6 1.6 0 1 0 .1 0M14 -14a1.6 1.6 0 1 0 .1 0';
  const moth = (fill, edge, dot) => [{ d: FEEL, col: edge, w: 1.8 }, { d: WING, fill, col: edge, w: 1.8 }, { d: DOTS, fill: dot, col: dot, w: 1 }, { d: 'M0 -14Q5 0 0 18Q-5 0 0 -14Z', fill: edge, col: edge, w: 1 }];
  const PALE = moth('#d3cfbd', '#8d8a79', '#55554a'), BLACK = moth('#1d1d20', '#4a4a4f', '#2c2c30'), SOOT = moth('#1f1f23', '#a3a3ab', '#5a5a62'), GREY = moth('#8b887c', '#5d5b52', '#403f39');
  const LICHEN = Array.from({ length: 70 }, (_, i) => { const a = Math.sin(i * 12.99) * 43758.5, b = Math.sin(i * 78.23) * 12543.1, x = 68 + 824 * (a - Math.floor(a)), y = 18 + 356 * (b - Math.floor(b)); return `M${r1(x)} ${r1(y)}a${3 + i % 4} ${2 + i % 3} 0 1 0 .1 0`; }).join('');
  const CRACK = Array.from({ length: 12 }, (_, i) => `M${95 + 70 * i} 12q${i % 2 ? 14 : -12} 90 2 180t${i % 3 ? 6 : -10} 186`).join('');
  const SPOT = [[130, 170], [260, 250], [390, 160], [520, 240], [650, 165], [800, 245], [170, 350], [320, 410], [450, 340], [590, 415], [720, 345], [840, 415]];
  const TURN = [[0, 4.4], [2, 4.8], [3, 5.1], [5, 5.4], [6, 5.7], [7, 6], [8, 6.15], [9, 6.3], [10, 6.6], [11, 6.9]];   // where a black one sits instead, and when
  const BIRD = [{ d: 'M-30 0Q-10 -14 14 -8Q24 -16 32 -8L42 -5L32 -1Q20 12 -8 8L-34 14Z', fill: '#6b4a32', col: 'ink', w: 2 }, { d: 'M-8 -6Q-22 -34 -44 -36Q-30 -10 6 -2Z', fill: '#8a6346', col: 'ink', w: 2 }, { d: 'M28 -9a2 2 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }];

  // the sentence in threes
  const TRI = ['rgba(140,190,240,.9)', 'rgba(232,189,98,.9)', 'rgba(200,170,240,.9)', 'rgba(120,200,140,.9)', 'rgba(140,190,240,.9)'];
  const threes = s => [Array.from(s, (_, i) => TRI[Math.floor(i / 3)])], chars = s => [Array.from(s)];

  // the start of the gene for one half of haemoglobin, and its beads
  const GENE = 'ATGGTGCATCTGACTCCTGAGGAG', BEAD = ['start', 'Val', 'His', 'Leu', 'Thr', 'Pro', 'Glu', 'Glu'], BX = i => 102 + 108 * i, BY = i => 235 + (i % 2 ? 34 : -6);
  const HUE = { start: '#8fa79b', Val: '#e8bd62', His: '#8cbef0', Leu: '#c8aaf0', Thr: '#78c88c', Pro: '#f0b48c', Glu: '#f08c8c' };
  const bead = (x, y, n, at, more) => [circle(x, y, 29, HUE[n], '#10231d', at, Object.assign({ w: 4, dur: .4 }, more || {})), text(x, y, n, HUE[n], 20, 'c', at, more)];

  // blood cells
  const ROUND = [{ d: 'M0 -25a25 25 0 1 0 .1 0', fill: '#c9483f', col: '#f0a097', w: 2 }, { d: 'M0 -11a11 11 0 1 0 .1 0', fill: '#a83a33', col: '#a83a33', w: 1 }], SICKLE = [{ d: 'M-32 12Q-24 -22 2 -22Q26 -22 33 10Q18 -8 0 -8Q-18 -8 -32 12Z', fill: '#c9483f', col: '#f0a097', w: 2 }];

  // foxes and rabbits: two that turn each other (the Lotka-Volterra equations), one round in P seconds, as sums of waves
  const ORB = (() => { let x = 2.1, y = 1, n = 0, up = 0; const h = .002, f = (x, y) => [x * (1 - y), .8 * y * (x - 1)], L = [[x, y]]; for (; n < 20000; n++) { const a = f(x, y), b = f(x + h / 2 * a[0], y + h / 2 * a[1]), c = f(x + h / 2 * b[0], y + h / 2 * b[1]), d = f(x + h * c[0], y + h * c[1]), y0 = y; x += h / 6 * (a[0] + 2 * b[0] + 2 * c[0] + d[0]); y += h / 6 * (a[1] + 2 * b[1] + 2 * c[1] + d[1]); L.push([x, y]); if (y0 < 1 && y >= 1 && x > 1 && n > 500) { up = n; break; } } return L; })();
  const wave = k => { const N = 240, V = Array.from({ length: N }, (_, i) => ORB[Math.floor(i / N * ORB.length)][k]), m = V.reduce((a, b) => a + b) / N; return { m, h: [1, 2, 3, 4, 5, 6].map(j => [V.reduce((a, v, i) => a + v * Math.cos(2 * PI * j * i / N), 0) * 2 / N, V.reduce((a, v, i) => a + v * Math.sin(2 * PI * j * i / N), 0) * 2 / N]) }; };
  const WV = [wave(0), wave(1)], PER = 7;
  const say = (k, u) => `(${WV[k].m.toFixed(4)}${WV[k].h.map(([a, b], j) => `+${a.toFixed(4)}*cos(${j + 1}*${u})+${b.toFixed(4)}*sin(${j + 1}*${u})`).join('')})`.replace(/\+-/g, '-');
  const val = (k, p) => WV[k].m + WV[k].h.reduce((s, [a, b], j) => s + a * Math.cos(2 * PI * (j + 1) * p) + b * Math.sin(2 * PI * (j + 1) * p), 0);
  const TX = p => 90 + 250 * p, TY = v => 470 - 135 * v, NOW = `(2*pi*t/${PER})`;
  const trackOf = k => Array.from({ length: 161 }, (_, i) => [r1(TX(i / 80)), r1(TY(val(k, i / 80 - .25)))]);
  const peak = k => { let b = 0; for (let i = 0; i < 400; i++) if (val(k, i / 400 - .25) > val(k, b - .25)) b = i / 400; return b; };
  const RABBIT = [{ d: 'M-8 -22Q-16 -52 -8 -54Q0 -50 -1 -24M4 -24Q6 -54 14 -52Q20 -46 9 -20', fill: '#cdbba0', col: 'ink', w: 2 }, { d: 'M-30 26Q-40 -2 -12 -8Q-12 -26 4 -26Q20 -26 20 -10Q20 0 12 6Q18 18 16 28H-26Z', fill: '#d9c9ae', col: 'ink', w: 2.2 }, { d: 'M10 -15a2.5 2.5 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }, { d: 'M-34 12a7 7 0 1 0 .1 0', fill: '#f4eee0', col: 'ink', w: 1.6 }];
  const FOX = [{ d: 'M-36 14Q-66 16 -66 -10Q-52 2 -34 -2Z', fill: '#e8935c', col: 'ink', w: 2 }, { d: 'M-38 26V4Q-36 -10 -12 -8L8 -10L10 -32L20 -20L32 -32L34 -12L48 2L28 8Q20 12 18 26H8L4 12H-22L-26 26Z', fill: '#d9743c', col: 'ink', w: 2.2 }, { d: 'M27 -10a2.5 2.5 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }];

  // under the sea
  const KELP = 'M0 0Q-16 -45 0 -90T0 -180T0 -260M-2 -40Q-34 -46 -40 -66Q-12 -66 -2 -44M2 -85Q34 -92 40 -112Q12 -112 2 -89M-2 -130Q-34 -136 -40 -156Q-12 -156 -2 -134M2 -175Q34 -182 40 -202Q12 -202 2 -179M-1 -220Q-28 -226 -34 -244Q-8 -244 -1 -224', KX = Array.from({ length: 10 }, (_, i) => 110 + 58 * i);
  const kelp = (at, until, s, lag) => KX.map((x, i) => art(x, 478, [{ d: KELP, col: '#7fae4e', w: 4 }], at, Object.assign({ s: s(i), rot: `3*sin(1.1*t+${i})`, dur: lag || .05 }, until != null ? { until } : {})));
  const SPIKE = Array.from({ length: 14 }, (_, i) => { const a = i / 14 * 2 * PI; return `M${r1(8 * Math.cos(a))} ${r1(8 * Math.sin(a))}L${r1(18 * Math.cos(a))} ${r1(18 * Math.sin(a))}`; }).join(''), URCHIN = [{ d: SPIKE, col: '#c8aaf0', w: 2.4 }, { d: 'M0 -9a9 9 0 1 0 .1 0', fill: '#6b4f9a', col: '#c8aaf0', w: 2 }];
  const OTTER = [{ d: 'M-52 4Q-30 -14 6 -12Q14 -26 32 -22Q48 -16 44 0Q36 14 10 14Q-24 18 -52 10L-72 14L-70 2Z', fill: '#8a6346', col: 'ink', w: 2.2 }, { d: 'M34 -12a2.4 2.4 0 1 0 .1 0', fill: '#16241e', col: '#16241e', w: 1 }, { d: 'M42 -6L56 -10M42 -3L57 -2M-6 -12L-2 -24M6 -12L10 -22', col: 'ink', w: 1.8 }];
  const UX = [170, 285, 400, 520, 620, 130, 230, 345, 460, 575];

  // who gives it to whom: one, three, nine, twenty seven
  const GX = [80, 210, 360, 530], GY = (g, i) => 300 + (i - (3 ** g - 1) / 2) * [0, 126, 42, 14][g];
  const tree = [0, 1, 2].flatMap(g => Array.from({ length: 3 ** (g + 1) }, (_, i) => line(GX[g], GY(g, Math.floor(i / 3)), GX[g + 1], GY(g + 1, i), 'dim', [.5, 1.6, 3][g], { w: 1.8, dur: .7 }))).concat([0, 1, 2, 3].flatMap(g => Array.from({ length: 3 ** g }, (_, i) => circle(GX[g], GY(g, i), [15, 12, 9, 5.5][g], 'rose', '#c9584f', [0, .8, 2, 3.3][g], { w: 2, dur: .4 }))));
  const sparks = [0, 1, 2].flatMap(g => [0, 1, 2].map(i => { const a = [0, 1, 4][g], b = a * 3 + i, u = loop(1.6); return { t: 'mover', x: `${GX[g]}+${GX[g + 1] - GX[g]}*${u}`, y: `${GY(g, a)}+${r1(GY(g + 1, b) - GY(g, a))}*${u}`, r: 5, col: 'gold2', at: [1, 2.4, 3.6][g] }; }));
  // the same with two of every three protected
  const CX = g => 95 + 108 * g, chain = [0, 1, 2, 3].flatMap(g => [...[-1, 1].map(s => line(CX(g), 270, CX(g + 1), 270 + 92 * s, 'dim', 1 + g * .3, { w: 2, dash: [5, 6] })), line(CX(g), 270, CX(g + 1), 270, 'rose', 1.15 + g * .3, { w: 3 })]).concat([0, 1, 2, 3, 4].flatMap(g => [circle(CX(g), 270, 16, 'rose', '#c9584f', g ? 1 + g * .3 : 0, { w: 2, dur: .4 }), ...(g ? [-1, 1].map(s => circle(CX(g), 270 + 92 * s, 16, 'green', '#3f7f58', .7 + g * .3, { w: 2.4, dur: .4 })) : [])]));
  const bell = (m, s, h) => `${h}*exp(-((x-${m})/${s})^2/2)`;

  BVL.add('br-t1', {
    title: 'How life works', challenge: true,
    intro: 'Moths that turned black, one changed letter that bends a blood cell, foxes and rabbits that go round and round, and an illness that stops before everybody is protected. Four stories in which nobody is in charge, and simple rules do the work.',
    chapters: [
      { t: 'The moths that turned black', sub: 'And not one of them changed', s: [
        { k: 'draw', h: 'Find the moths',
          n: "This is a tree in England, two hundred years ago. It's pale, with specks of lichen. Twelve moths are sitting on it, pale and speckled as well. Then the factories come, and the soot. Look who stands out now! The birds see it too. In eighteen forty eight, somebody noticed a black moth near Manchester. Fifty years later, nearly all of them were black. And here's the strange part: no moth ever changed its colour.",
          items: [
            art(0, 100, [{ d: 'M60 8H900V382H60Z', fill: '#b3ae99', col: '#8d8977', w: 3 }, { d: CRACK, col: '#948f7c', w: 3 }, { d: LICHEN, fill: '#d9d8c6', col: '#8fa07c', w: 1.2 }], 0, { dur: .8 }),
            art(0, 100, [{ d: 'M60 8H900V382H60Z', fill: '#2a2826', col: '#3a3835', w: 3 }, { d: CRACK, col: '#1b1a19', w: 3 }], 3, { dur: 1.6 }),
            ...SPOT.map(([x, y], i) => { const q = TURN.find(v => v[0] === i); return art(x, y, i === 4 ? BLACK : PALE, i === 4 ? 6 : 2, Object.assign({ s: 1.15, rot: (i * 47) % 70 - 35, dur: .5 }, q ? { until: q[1] + (q[1] > 5.5 ? .6 : 0) } : {})); }), art(650, 165, PALE, 2, { s: 1.15, rot: -22, until: 5.6, dur: .5 }),
            ...TURN.map(([i, at]) => art(SPOT[i][0], SPOT[i][1], BLACK, 7 + (at - 4.4) * .2, { s: 1.15, rot: (i * 31) % 70 - 35, dur: .5 })),
            art('-60+210*t', '200+60*sin(1.6*t)', BIRD, 5, { s: 1.3, until: 7 }), text(480, 508, 'pale on pale: hard to see', 'ink', 20, 'c', 2, { until: 4 }), text(480, 508, 'pale on black: easy to see', 'rose', 20, 'c', 4, { until: 7 }), text(480, 508, 'fifty years later', 'gold', 20, 'c', 7) ] },
        { k: 'pts', h: 'By the end you can', p: ['Say what evolution needs, and work out a few rounds of it', 'Read DNA by threes, and say which slip does most harm', 'Explain waves that nobody makes', 'Work out how many people to protect against an illness'], at: [1, 2, 3, 4],
          n: "So what did change? You'll work that out with two numbers. Then we open up the letters that make a moth, or you. Then foxes and rabbits, going up and down for ever. And last, an outbreak, which you get to stop. Nobody is in charge of any of it." } ] },

      { t: 'Three things, and time', sub: 'Natural selection', s: [
        { k: 'draw', h: 'All it needs',
          n: "You need three things. One: the moths are different from each other, by chance. Two: children take after their parents, but not exactly. Three: some have more children than others, and not only by luck. On black bark, the pale ones get eaten, so most children come from dark parents. That's all. Put these three together, and things change by themselves. Nobody has to want it. It's called natural selection.",
          items: [
            ...[['1', 135, 1, 'different'], ['2', 275, 2, 'like their parents'], ['3', 415, 3, 'unequal numbers']].flatMap(([n, y, at, s]) => [circle(90, y, 24, 'gold', null, at, { w: 3 }), text(90, y, n, 'gold', 26, 'c', at), text(135, y, s, 'ink', 23, 'l', at)]),
            art(530, 135, PALE, 1, { s: 1.1 }), art(650, 135, GREY, 1.3, { s: 1.1 }), art(770, 135, SOOT, 1.6, { s: 1.1 }),
            art(530, 275, GREY, 2, { s: 1.1 }), arrow(590, 275, 660, 275, 'dim', 2.2), art(710, 262, moth('#77746a', '#4f4d46', '#36352f'), 2.4, { s: .8 }), art(790, 285, moth('#9d9a8c', '#68665c', '#48473f'), 2.6, { s: .8 }), art(862, 262, GREY, 2.8, { s: .8 }),
            art(520, 385, PALE, 3, { s: .9 }), arrow(570, 385, 630, 385, 'dim', 3.2), art(670, 385, PALE, 3.3, { s: .6 }), art(520, 460, SOOT, 3.5, { s: .9 }), arrow(570, 460, 630, 460, 'dim', 3.6), ...[0, 1, 2, 3].map(i => art(670 + 62 * i, 460, SOOT, 3.7 + .1 * i, { s: .6 })), art('560+6*sin(9*t)', '366-5*sin(5*t)', BIRD, 4, { s: .75, flip: true }), text(135, 500, 'together: natural selection', 'green', 23, 'l', 6) ] },
        { k: 'calc', h: 'Six rounds of moths', q: 'In a sooty wood, $10$ moths in every $100$ are black. Each year $60$ of every $100$ black moths survive, but only $40$ of every $100$ pale ones. All survivors have equally many children. When is more than half the wood black?', qn: 'In a sooty wood, ten moths in every hundred are black. Each year, sixty of every hundred black ones survive, but only forty of every hundred pale ones. The survivors have equally many children. When is more than half the wood black?',
          fig: [
            { t: 'chart', x: 590, y: 150, w: 330, h: 270, vals: [10, 0, 0, 0, 0, 0, 0], max: 66, show: false, cols: ['#77777e'] }, { t: 'chart', x: 590, y: 150, w: 330, h: 270, vals: [0, 14.3, 0, 0, 0, 0, 0], max: 66, show: false, cols: ['', '#77777e'], step: 1 }, { t: 'chart', x: 590, y: 150, w: 330, h: 270, vals: [0, 0, 20, 27.3, 36, 45.8, 55.9], max: 66, show: false, cols: ['', '', '#77777e', '#77777e', '#77777e', '#77777e', 'gold'], step: 3 },
            ...[10, 14, 20, 27, 36, 46, 56].map((v, i) => text(613.5 + 47.15 * i, 420 - v / 66 * 270 + (i === 5 ? 18 : -14), String(v), i === 6 ? 'gold' : 'ink', 19, 'c', 0, i ? { step: i > 1 ? 3 : 1 } : {})), ...[0, 1, 2, 3, 4, 5, 6].map(i => text(613.5 + 47.15 * i, 440, String(i), 'dim', 17, 'c', 0)), text(755, 465, 'years', 'dim', 18, 'c', 0), text(600, 128, 'black, out of 100', 'ink', 19, 'l', 0), line(585, 420 - 50 / 66 * 270, 925, 420 - 50 / 66 * 270, 'rose', 0, { dash: [7, 6], w: 2 }), text(600, 200, 'half', 'rose', 18, 'l', 0) ],
          steps: [
            { s: '$1000$ moths: $100$ black, $900$ pale', why: 'start with a number that is easy to share', n: 'Take a thousand moths. A hundred are black, nine hundred pale.' },
            { s: 'Left: $60$ black, $360$ pale. $\\dfrac{60}{420}=14\\%$', why: '$60\\%$ of $100$, and $40\\%$ of $900$', n: 'After a year, sixty black and three hundred and sixty pale are left. Sixty out of four hundred and twenty: fourteen per cent. Not much of a revolution.' },
            { s: 'For each pale one: $\\times\\dfrac{60}{40}=1.5$ every year', why: 'black to pale: $1:9$, then $1.5:9$', n: 'But compare black with pale. At first it was one to nine. Each year, that one gets multiplied by one and a half.' },
            { s: '$1\\to1.5\\to2.3\\to3.4\\to5.1\\to7.6\\to11.4$', why: 'more than $9$ means more than half', n: "One point five, two point three, three point four, five point one, seven point six, eleven point four. That's more than nine, so after six years, black is ahead. Small difference, many rounds." } ] },
        { k: 'tip', warn: true, h: 'What it does not mean', wrong: 'The moths turned black because they needed to.', p: 'Needing it did nothing. A few were black by chance, and those were left. When the air got clean again, the pale ones came back: no goal, no ladder.', strikeAt: 1,
          n: "The moths turned black because they needed to. No. Needing it did nothing. A few were black by chance, and those were the ones left. Later the air got clean, the bark turned pale, and so did the moths. There's no goal, and no ladder." },
        { k: 'q', q: 'An antibiotic is used in a hospital for years. Then it stops working on one germ. What happened?', qn: 'A hospital uses one antibiotic for years. Then it stops working on a certain germ. What happened?', o: ['Each germ slowly got used to it', 'A few could bear it by chance, and only those were left', 'The germs changed in order to survive', "The patients' bodies got used to it"], c: 1, a: 'The few that could bear it took over',
          w: ['The same three things: differences, children like their parents, not equally many left', 'A germ does not get used to it in its own life and pass that on', '"In order to" is the moths needing to be black again', 'The germs changed as a group. The patients did not'],
          an: "A few could bear it by chance. The drug killed all the others, so those few had the place to themselves. It's the moths again. In order to survive sounds right, but no germ has a plan. That's why you only take antibiotics when a doctor says so." } ] },

      { t: 'Reading by threes', sub: 'The letters inside', s: [
        { k: 'draw', h: 'A letter goes missing',
          n: "So where do the differences come from? From spelling mistakes. Your plan is written with four letters, three billion of them, and it's read by threes. Try that with this sentence. The cat ate the rat. Now lose one letter: the C. We still read by threes. T H E, fine. Then A T A. T E T. H E R. Everything after the gap is rubbish. Change one letter, and you spoil one word. Lose one, and you spoil all the rest.",
          items: [
            cells(75, 150, 54, chars('THECATATETHERAT'), 3, { cols: threes('THECATATETHERAT'), px: 28, dur: 1 }), text(75, 128, 'read by threes', 'dim', 18, 'l', 3), text(480, 236, 'THE  CAT  ATE  THE  RAT', 'green', 23, 'c', 4),
            { t: 'strike', x1: 242, y1: 196, x2: 286, y2: 158, at: 5 }, art(0, 150, [{ d: 'M264 58Q262 100 240 150', col: 'rose', w: 2.6 }], 5), cells(75, 310, 54, chars('THEATATETHERAT'), 6, { cols: threes('THEATATETHERAT'), px: 28, dur: 1 }),
            art(`75+162*floor(5*${loop(6)})`, 150, [{ d: 'M0 -5H162V59H0Z', col: 'ink', w: 5 }], 3.4, { until: 6 }),
            ...[[7, 0], [8, 1], [9, 2], [10, 3]].map(([at, i]) => art(75 + 162 * i, 310, [{ d: 'M0 -5H162V59H0Z', col: 'ink', w: 5 }], at, { until: at + 1, dur: .2 })), ...[['THE', 7, 'green'], ['ATA', 8, 'rose'], ['TET', 9, 'rose'], ['HER', 10, 'rose'], ['AT…', 10.6, 'rose']].map(([s, at, c], i) => text(156 + 162 * i - (i === 4 ? 27 : 0), 396, s, c, 25, 'c', at)),
            text(480, 450, 'changed: one word wrong', 'gold', 22, 'c', 12), text(480, 486, 'lost: everything after it', 'rose', 22, 'c', 13) ] },
        { k: 'draw', h: 'Words into beads',
          n: "What does a word say? It names a bead. There are twenty kinds, and your body strings them into long chains, called proteins. Here's the real start of one: part of haemoglobin, the stuff that carries oxygen in your blood. A T G means begin. G T G is valine. C A T, histidine. And so on, three letters, one bead. The order decides how the chain folds, and the folding decides what it can do.",
          items: [
            cells(48, 400, 36, chars(GENE), 3, { cols: [Array.from(GENE, (_, i) => HUE[BEAD[Math.floor(i / 3)]])], px: 21, dur: 1 }), text(48, 462, 'DNA: three letters, one word', 'dim', 19, 'l', 3.3), text(48, 130, 'protein: a chain of beads', 'dim', 19, 'l', 1),
            ...BEAD.flatMap((n, i) => { const at = [4, 5, 6, 7, 7.25, 7.5, 7.75, 8][i], nx = [5, 6, 7, 7.25, 7.5, 7.75, 8, null][i]; return [...(i ? [line(BX(i - 1) + 22, BY(i - 1) + (i % 2 ? 14 : -14), BX(i) - 22, BY(i) - (i % 2 ? 14 : -14), 'ink', at, { w: 4, dur: .3 })] : []), arrow(BX(i), 388, BX(i), BY(i) + 36, 'dim', at, { w: 2.4, dur: .3 }), art(48 + 108 * i, 400, [{ d: 'M0 -5H108V41H0Z', col: 'ink', w: 5 }], at, Object.assign({ dur: .2 }, nx != null ? { until: nx } : {})), ...bead(BX(i), BY(i), n, at + .05)]; }),
            text(540, 500, '$4\\times4\\times4=64$ words, $20$ beads: several are alike', 'gold', 20, 'c', 8.5) ] },
        { k: 'q', q: 'Which slip in a gene usually does the most harm?', qn: 'Which slip in a gene usually does the most harm?', o: ['A changed letter that still means the same bead', 'One letter lost near the start', 'Three neighbours lost: one whole word', 'One letter changed in the last word'], c: 1, a: 'One letter lost near the start',
          w: ['Every word after it is read wrongly', 'Three letters lost in a row: one bead is missing, but the reading stays in step', 'Several words mean the same bead, so some changes do nothing at all', 'More letters gone is not more harm: it depends on the threes'],
          an: "One letter lost near the start, because everything after it shifts. Losing three sounds worse. But if it's one whole word, one bead is missing, and the rest still reads fine. And some changes do nothing, because several words mean the same bead." } ] },

      { t: 'One letter, and your blood', sub: 'A mistake that stays', s: [
        { k: 'draw', h: 'An A becomes a T',
          n: "Look at word seven. G A G, a bead called glu. Change one letter, the A, to a T. Now it says val. That's all. One letter, out of three billion. But these blood cells no longer stay round. When they've given off their oxygen, they bend, like sickles. Round cells slip through the narrowest vessels. Sickles catch on each other, and get stuck. It hurts, and it's dangerous. That's sickle cell disease, if you have the change from both parents.",
          items: [
            cells(90, 130, 56, chars('GAG'), 1, { cols: [[HUE.Glu, HUE.Glu, HUE.Glu]], px: 29, dur: .6 }), arrow(270, 158, 310, 158, 'dim', 1.2), ...bead(350, 158, 'Glu', 1.3), { t: 'strike', x1: 152, y1: 180, x2: 196, y2: 136, at: 2 }, arrow(400, 158, 470, 158, 'gold', 2.4), cells(495, 130, 56, chars('GTG'), 2.6, { cols: [[HUE.Val, HUE.Val, HUE.Val]], px: 29, dur: .6 }), arrow(675, 158, 715, 158, 'dim', 3), ...bead(755, 158, 'Val', 3),
            ...[300, 425].flatMap((y, j) => [art(0, y, [{ d: 'M60 -46H430Q500 -46 540 -28H900M60 46H430Q500 46 540 28H900', col: '#e59a91', w: 4 }], j ? 7 : 6)]),
            ...[0, 1, 2, 3, 4].map(i => art(`90+780*(t/6+${i / 5}-floor(t/6+${i / 5}))`, 300, ROUND, 6, { s: .92 })), text(70, 366, 'round: they slip through', 'green', 19, 'l', 8),
            ...[0, 1].map(i => art(`90+${330 - 60 * i}*${loop(3.6)}`, 425 + 12 - 24 * i, SICKLE, 7, { s: .9, rot: '40*t', until: 9 })), ...[[548, 424, 80], [522, 412, 8], [512, 445, 190], [482, 424, 95], [455, 408, -12], [446, 442, 172]].map(([x, y, a], i) => art(`75+${x - 75}*${S(.5 + .25 * i, 3)}`, y, SICKLE, 9, { s: .78, rot: a, dur: .1 })), text(70, 493, 'bent: they get stuck', 'rose', 19, 'l', 9) ] },
        { k: 'draw', h: 'Why has it not died out?',
          n: "That ought to vanish, like a pale moth on black bark. It doesn't. In parts of Africa it's common. Why? Say both parents carry the change once. They're mostly healthy. Each child gets one copy from each, by chance. One in four gets none. Two in four get it once. One in four gets it twice, and is ill. Now add malaria. Those who have it once are much better protected than those who have none. So where there is malaria, selection keeps the letter.",
          items: [
            ...[[190, 'mother'], [300, '']].flatMap(([x, s], i) => [circle(x, 140, 22, ['green', 'rose'][i], ['#3f7f58', '#a8443c'][i], 4, { w: 2.4 }), text(x, 140, ['A', 'T'][i], 'ink', 22, 'c', 4)]), ...[[250, 0], [380, 1]].flatMap(([y, i]) => [circle(90, y, 22, ['green', 'rose'][i], ['#3f7f58', '#a8443c'][i], 4, { w: 2.4 }), text(90, y, ['A', 'T'][i], 'ink', 22, 'c', 4)]), text(245, 105, 'one parent', 'dim', 18, 'c', 4), text(86, 315, 'other', 'dim', 18, 'c', 4),
            ...[[190, 250, 'A A', 'dim', 'rgba(159,179,164,.25)', 7], [300, 250, 'A T', 'gold', 'rgba(232,189,98,.35)', 8], [190, 380, 'A T', 'gold', 'rgba(232,189,98,.35)', 8.3], [300, 380, 'T T', 'rose', 'rgba(240,140,130,.35)', 9]].flatMap(([x, y, s, c, f, at]) => [rect(x - 50, y - 60, 100, 120, c, f, at), text(x, y, s, 'ink', 25, 'c', at)]),
            ...[[170, 'none', '1 in 4', 'dim', 7], [265, 'once', '2 in 4', 'gold', 8], [360, 'twice', '1 in 4', 'rose', 9]].flatMap(([y, a, b, c, at]) => [text(430, y, a, c, 25, 'l', at), text(535, y, b, c, 25, 'l', at)]), text(640, 170, 'malaria is a danger', 'rose', 21, 'l', 11), text(640, 265, 'protected', 'green', 21, 'l', 11.3), text(640, 360, 'sickle cell disease', 'rose', 21, 'l', 9),
            { t: 'hl', x: 415, y: 236, w: 480, h: 58, at: 12 }, text(480, 490, 'where there is malaria, selection keeps it', 'green', 23, 'c', 12) ] },
        { k: 'q', q: 'Both parents carry the change once. Their first child got it twice. What is the chance that the next child does too?', qn: 'Both parents carry the change once. Their first child got it twice. What is the chance that the next one does too?', o: ['None: that one is used up', '$1$ in $4$', '$1$ in $3$', '$1$ in $2$'], c: 1, a: '$1$ in $4$, every time',
          w: ['Half from one parent, half from the other: $\\tfrac12\\times\\tfrac12$', '"One in four" is a chance, not a plan for four children', '$1$ in $3$ takes the first child out of the four', '$1$ in $2$ is the chance of having it exactly once'],
          an: "One in four, every time. A half from one parent, times a half from the other. The letters don't remember the first child. One in two is the chance of carrying it once." },
        { k: 'tip', more: true, h: 'Putting the letter right', p: 'In late 2023 the first treatment that edits genes with CRISPR was approved. It is for sickle cell disease: blood-making cells are taken out, changed, and put back.',
          n: "And since late twenty twenty three, doctors can do something about it. The first approved treatment that edits genes is for sickle cell disease. They take out the cells that make blood, change them, and put them back." } ] },

      { t: 'Foxes and rabbits', sub: 'Waves that nobody makes', s: [
        { k: 'draw', h: 'Round and round',
          n: "Now from one body to a whole field. There are lots of rabbits. So the foxes eat well, and raise more cubs. More foxes eat more rabbits, and the rabbits crash. Then the foxes go hungry, and they crash too. And with hardly any foxes, the rabbits come back. Look at the two peaks. The foxes always come later, because cubs take time. Two that depend on each other, with a delay: that makes waves. Nobody steers them.",
          items: [
            arrow(90, 470, 614, 470, 'axis', 1, { w: 2 }), arrow(90, 470, 90, 118, 'axis', 1, { w: 2 }), text(600, 494, 'time', 'dim', 18, 'r', 1), text(104, 120, 'how many', 'dim', 18, 'l', 1), path(trackOf(0), 'gold', 1, { w: 4.5, dur: 5 }), path(trackOf(1), 'rose', 1, { w: 4.5, dur: 5 }),
            ...[[0, 'gold', 6], [1, 'rose', 6.5]].flatMap(([k, c, at]) => [0, 1].map(j => line(TX(peak(k) + j), TY(val(k, peak(k) - .25)) + 4, TX(peak(k) + j), 470, c, at, { dash: [5, 6], w: 2.2 }))), { t: 'brace', x1: TX(peak(0) + 1), y1: 440, x2: TX(peak(1) + 1), y2: 440, at: 7 }, text(TX(peak(1) + 1) + 12, 440, 'later', 'ink', 20, 'l', 7),
            art(745, 245, RABBIT, 1, { s: `0.35+0.68*${say(0, NOW)}` }), ...[[0, 'gold'], [1, 'rose']].map(([k, c]) => circle(`90+250*(t/${PER}+0.25-2*floor((t/${PER}+0.25)/2))`, `470-135*${say(k, NOW)}`, 10, '#ffffff', c === 'gold' ? '#e8bd62' : '#f0a08c', 1, { w: 2, dur: .3 })), art(752, 432, FOX, 1, { s: `0.3+0.68*${say(1, NOW)}` }), text(745, 318, 'rabbits', 'gold', 21, 'c', 1), text(745, 494, 'foxes', 'rose', 21, 'c', 1) ] },
        { k: 'calc', h: 'The spray that grew greenfly', q: '$1000$ greenfly on your roses would grow by half each week, but $100$ ladybirds eat $500$ a week. You spray: $90\\%$ of both die. Ladybirds breed slowly, so they stay at ten. What happens to the greenfly?', qn: 'A thousand greenfly sit on your roses. They would grow by half each week, but a hundred ladybirds eat five hundred a week. You spray, and nine tenths of both die. Ladybirds breed slowly, so they stay at ten. What happens to the greenfly?',
          fig: [
            arrow(600, 430, 925, 430, 'axis', 0, { w: 2 }), line(600, 430, 600, 130, 'axis', 0, { w: 2 }), line(600, 430 - 200, 920, 430 - 200, 'green', 0, { dash: [8, 6], w: 2.6 }), text(614, 210, 'before: 1000', 'green', 19, 'l', 0), circle(612, 410, 7, 'gold', 'gold', 0, { step: 1 }), text(612, 386, '100', 'gold', 18, 'l', 0, { step: 1 }),
            circle(654, 401, 7, 'gold', 'gold', 0, { step: 2 }), text(654, 378, '145', 'gold', 18, 'l', 0, { step: 2 }), path([[612, 410], [654, 401], [696, 388], [738, 369], [780, 341.6], [822, 301.8], [864, 244.2], [906, 160.4]], 'gold', 0, { w: 4, dur: 2.5, step: 3 }), text(892, 148, '1348', 'gold', 21, 'r', 0, { step: 3 }), ...[1, 3, 5, 7].map(v => text(612 + 42 * v, 450, String(v), 'dim', 17, 'c', 0)), text(755, 474, 'weeks after the spray', 'dim', 18, 'c', 0) ],
          steps: [
            { s: 'Before: $+500$ and $-500$. In balance', why: 'half of $1000$ is $500$', n: 'Before you spray: five hundred more each week, five hundred eaten. It stays at a thousand.' },
            { s: 'After: $100$ greenfly, $10$ ladybirds', why: 'each ladybird also finds only a tenth as many', n: 'After it: a hundred greenfly, ten ladybirds. But each ladybird also finds only a tenth as many.' },
            { s: 'Eaten: $10\\times0.5=5$. So $100+50-5=145$', why: 'it was $5$ for each ladybird, and is now $0.5$', n: 'They used to eat five each. Now it is half of one. So five are eaten, and fifty are added. A hundred and forty five.' },
            { s: '$\\times1.45$ a week: after $7$ weeks $1348$', why: '$1.45^7\\approx13.5$', n: "That's one point four five times as many, every week. After seven weeks: thirteen hundred and forty eight. More than before you sprayed! You hit the pest, but you hit its enemy harder." } ] },
        { k: 'draw', h: 'When one goes missing',
          n: "Sometimes one animal holds up a whole world. Sea otters eat sea urchins. Urchins eat kelp. So there are few urchins, and the kelp stands tall, full of fish. Then people hunt the otters for their fur. Now nobody eats the urchins. Watch the forest. It's grazed bare, and the fish go with it. Later the otters are protected, and come back. And so does the forest. An animal like that is called a keystone.",
          items: [
            rect(50, 110, 640, 372, 'rgba(0,0,0,0)', 'rgba(60,120,150,.16)', 0), line(50, 482, 690, 482, '#b9a277', 0, { w: 6 }), path(Array.from({ length: 33 }, (_, i) => [50 + 20 * i, 128 + 5 * Math.sin(i * 1.3)]), 'blue', 0, { w: 2.6 }),
            ...kelp(2, 6, i => '1.1', 1), ...kelp(6, 9, i => `(1.1-0.95*${S(1.2 + .28 * i, 1.8)})`), ...kelp(9, null, i => `(0.15+0.95*${S(1 + .2 * i, 1.6)})`),
            ...[0, 1].map(j => art(`${230 + 280 * j}+40*sin(0.7*t+${j * 2})`, 128, OTTER, 1, { s: 1.1, until: 4 + .4 * j })), ...[0, 1].map(j => art(`${230 + 280 * j}+40*sin(0.7*t+${j * 2})`, 128, OTTER, 8 + .3 * j, { s: 1.1 })),
            ...UX.map((x, i) => art(x + (i > 4 ? 6 : 0), i > 4 ? 446 : 466, URCHIN, i === 0 || i === 2 ? 1 : 5 + .1 * i, Object.assign({ dur: .5 }, i === 0 || i === 2 ? {} : { until: 9 + .08 * i }))),
            ...[0, 1, 2].map(i => art(`${120 + 60 * i}+460*(0.5+0.5*sin(0.5*t+${i * 2.1}))`, 250 + 62 * i, [{ d: 'M-20 0Q0 -14 18 0Q0 14 -20 0ZM18 0L30 -9V9Z', fill: '#e8bd62', col: 'ink', w: 1.8 }], 3, { until: 7.4 })), ...[0, 1, 2].map(i => art(`${120 + 60 * i}+460*(0.5+0.5*sin(0.5*t+${i * 2.1}))`, 250 + 62 * i, [{ d: 'M-20 0Q0 -14 18 0Q0 14 -20 0ZM18 0L30 -9V9Z', fill: '#e8bd62', col: 'ink', w: 1.8 }], 9.6)),
            { t: 'boxes', at: 1, px: 21, list: [{ x: 810, y: 160, w: 180, h: 62, s: 'otters', col: 'gold', at: 1 }, { x: 810, y: 300, w: 180, h: 62, s: 'urchins', col: 'violet', at: 1.5 }, { x: 810, y: 440, w: 180, h: 62, s: 'kelp', col: 'green', at: 2 }], links: [{ a: 0, b: 1, at: 1.5 }, { a: 1, b: 2, at: 2 }] }, text(826, 230, 'eat', 'dim', 19, 'l', 1.5), text(826, 370, 'eat', 'dim', 19, 'l', 2), text(810, 505, 'a keystone', 'gold', 21, 'c', 10) ] },
        { k: 'q', q: 'The rabbits are already getting fewer, but the foxes are still getting more. What comes next?', qn: 'The rabbits are already getting fewer, but the foxes are still getting more. What comes next?', o: ['The foxes go on growing for ever', 'The rabbits recover at once', 'The foxes peak, then they fall too', 'The rabbits die out, and that is the end'], c: 2, a: 'The foxes peak, then fall',
          w: ['Food is running short, but the cubs are already born: the foxes are late', 'The rabbits recover only once there are few foxes', 'Before the last rabbit is gone, most foxes are starving', 'A model is no forecast: a real field has winter, illness and other food'],
          an: "The foxes peak, then fall too. They're running on last month's rabbits. Only when there are few foxes do the rabbits recover. A real field has winter as well, and other food, so don't use this as a forecast." } ] },

      { t: 'One number', sub: 'How to stop an outbreak', s: [
        { k: 'draw', h: 'One, three, nine',
          n: "One person is ill, and gives it to three others. Each of those gives it to three. Nine. Twenty seven. After ten rounds it's fifty nine thousand and forty nine. But what if each one passes it on to less than one other, on average? Say a hundred ill people give it to eighty, those to sixty four, and so on. It fades, all by itself. So everything hangs on that one number. It's called R. Above one it grows. Below one it dies out.",
          items: [
            ...tree, ...sparks, ...[0, 1, 2, 3].map(g => text(GX[g], g ? 508 : 336, String(3 ** g), 'rose', 22, 'c', [0, .8, 2, 3.3][g])), text(600, 150, 'round 10: 59,049', 'rose', 23, 'l', 4),
            ...[100, 80, 64, 51, 41, 33, 26].flatMap((v, i) => [line(625 + 44 * i, 470, 625 + 44 * i, 470 - 1.9 * v + 13, 'green', 6 + i * .2, { w: 26, dur: .5 })]), ...[100, 80, 64].map((v, i) => text(625 + 44 * i, 470 - 1.9 * v - 14, String(v), 'green', 19, 'c', 6 + i * .2)), text(750, 510, '$R=0.8$: it fades', 'green', 21, 'c', 7), text(600, 190, '$R=3$: it grows', 'rose', 21, 'l', 9) ] },
        { k: 'draw', h: 'Protect two of every three',
          n: "Now protect people. Everyone ill would still pass it on to three, but two of those three have been vaccinated. So one ill person makes only one other. R is down from three to one, and it has stopped growing. Protect a few more, and it dies out. The rule: you need more than one, minus one over R. For flu that's about a third. For measles, which spreads like almost nothing else, it's more than ninety three in a hundred.",
          items: [
            ...chain, text(CX(2), 425, 'green: protected', 'green', 20, 'c', 1.6), text(CX(2), 462, '$R=3\\times\\tfrac13=1$', 'gold', 25, 'c', 3), { t: 'mover', x: `95+432*${loop(4)}`, y: 270, r: 7, col: 'gold2', at: 2.4 },
            text(755, 140, '$p>1-\\tfrac1R$', 'gold', 34, 'c', 5), text(755, 192, '$p$: the share to protect', 'dim', 18, 'c', 5),
            ...[[255, 'flu', '$R=1.5$', 33, 6], [335, 'first COVID', '$R=3$', 67, 6.5], [415, 'measles', '$R=15$', 93, 7]].flatMap(([y, s, r, p, at]) => [text(600, y, s, 'ink', 20, 'l', at), text(905, y, r, 'dim', 19, 'r', at), line(613, y + 30, 840, y + 30, 'rgba(159,179,164,.22)', at, { w: 24 }), line(613, y + 30, 613 + 2.27 * p, y + 30, 'green', at, { w: 24 }), text(905, y + 30, `${p}%`, 'green', 21, 'r', at)]) ] },
        { k: 'calc', h: 'Is ninety five per cent enough?', q: 'Measles has $R=15$. The vaccine works for $97$ of every $100$ people who get it. In your town, $95\\%$ have had it. Can measles spread?', qn: 'Measles has an R of fifteen. The vaccine works for ninety seven of every hundred people who get it. In your town, ninety five per cent have had it. Can measles spread?',
          fig: [
            { t: 'people', x: 612, y: 145, n: 100, per: 10, gap: 31, size: 21, mark: 0, off: 'rgba(159,179,164,.5)', at: 0 }, { t: 'people', x: 612, y: 145, n: 92, per: 10, gap: 31, size: 21, mark: 92, col: 'green', step: 0 }, { t: 'people', x: 674, y: 145 + 31 * 1.25 * 9, n: 8, per: 8, gap: 31, size: 21, mark: 8, col: 'rose', step: 0 } ],
          steps: [
            { s: 'Protected: $0.95\\times0.97=0.92$', why: 'vaccinated, and it worked', n: 'Ninety five per cent had it, and it worked for ninety seven per cent of those. So about ninety two in a hundred are protected, and eight are not.' },
            { s: 'Needed: $1-\\tfrac1{15}=0.933$', why: 'the rule with $R=15$', n: 'And how many do you need? One minus one fifteenth. Ninety three point three per cent.' },
            { s: '$R$ now: $15\\times(1-0.92)\\approx1.2$', why: 'above $1$: it still grows', n: "So R is fifteen times eight hundredths, about one point two. It's above one. Yes, it can spread, in a town where nearly everyone did the right thing." },
            { s: 'Vaccinate $0.933\\div0.97=96.2\\%$', why: 'a little over one more in a hundred', n: 'You need ninety six point two per cent. One or two more people in every hundred decide it.' } ] },
        { k: 'draw', h: 'If you cannot stop it, slow it',
          n: "And if you can't get R below one? Then slow it down. This hospital has twenty beds. Let it run, and sixty people need one in the same week. Now wear masks, open windows, stay at home when you're ill. Each one makes R a little smaller. In this picture just as many people fall ill, but spread out. At the worst moment, it's eighteen. The same number of patients, and there's a bed for each of them.",
          items: [
            { t: 'graph', x: 110, y: 130, w: 740, h: 330, xr: [0, 20], yr: [0, 66], fns: [{ f: bell(4, 1, 60), col: 'rose', w: 5, fill: 'rgba(240,140,130,.18)' }], xt: [], yt: [], at: 3, dur: 2.4 }, { t: 'graph', x: 110, y: 130, w: 740, h: 330, xr: [0, 20], yr: [0, 66], fns: [{ f: bell(10.5, 3.333, 18), col: 'green', w: 5, fill: 'rgba(120,200,140,.2)' }], xt: [], yt: [], at: 6, dur: 2.4, trace: { f: 0, x: '10-9*cos(0.7*t)' } },
            line(110, 360, 850, 360, 'gold', 2, { dash: [9, 7], w: 3.2 }), text(846, 340, '20 beds', 'gold', 21, 'r', 2), text(300, 150, '60 at once', 'rose', 23, 'l', 3.4), text(500, 392, '18', 'green', 22, 'c', 7), text(122, 116, 'people who need a bed', 'dim', 18, 'l', 2), text(850, 484, 'weeks', 'dim', 18, 'r', 2), ...[[610, 190, 'masks', 4], [700, 230, 'fresh air', 4.35], [770, 270, 'stay at home', 4.7]].map(([x, y, s, at]) => text(x, y, s, 'ink', 21, 'c', at)), text(480, 508, 'same number of people under both curves', 'dim', 19, 'c', 8) ] },
        { k: 'q', q: 'A hundred people are ill, and $R=0.8$. About how many more will catch it before it is over?', qn: 'A hundred people are ill, and R is zero point eight. About how many more will catch it, before it is over?', o: ['None', '$80$', '$400$', 'It never ends'], c: 2, a: 'About $400$',
          w: ['$80+64+51+41+\\ldots$: each round is $0.8$ of the last, and they add up to $400$', 'Below $1$ it fades. It does not stop at once', '$80$ is only the next round', 'The rounds get smaller and smaller, so the sum has an end'],
          an: "About four hundred. Eighty, then sixty four, then fifty one, and so on, down to nobody. Below one it fades, but it doesn't stop that day. Eighty is only the next round. So don't give up when the numbers keep coming for a while." },
        { k: 'tip', more: true, h: 'The one that is gone', p: 'Smallpox killed about 300 million people in the 20th century. After a worldwide vaccination campaign, the last natural case was in Somalia in 1977. In 1980 it was declared gone.',
          n: "It has worked once, completely. Smallpox killed about three hundred million people in the twentieth century. Then the whole world vaccinated. The last natural case was in nineteen seventy seven. It wasn't luck. R went below one, everywhere." } ] },

      { t: 'Your turn', sub: 'An island with a new illness', s: [
        { k: 'xq', ctx: 'An illness reaches an island. At the start, each ill person infects $5$ others. $60\\%$ of the islanders are already protected.', ctxn: 'An illness reaches an island. With nobody protected, each ill person infects five others. But sixty per cent of the islanders are protected already.',
          parts: [
            { q: 'How large is $R$ now? One person is ill. How many catch it in the 4th round?', qn: 'How large is R now? One person is ill. How many catch it in the fourth round?', m: 2, a: ['M1 $R=5\\times0.4=2$', 'A1 $2^4=16$'], an: 'Four in ten can still catch it, so R is two. Two, four, eight, sixteen.' },
            { q: 'What share must be protected so that it dies out?', qn: 'What share must be protected, so that it dies out?', m: 2, a: ['M1 $1-\\dfrac15$', 'A1 More than $80\\%$'], an: 'One minus one fifth: more than eighty per cent.' },
            { q: 'The island uses one medicine for everybody. After two years it hardly works. Explain why, without "the germs wanted to".', qn: 'The island gives everybody the same medicine. After two years, it hardly works. Explain why, without saying that the germs wanted to.', m: 3, a: ['B1 By chance, a few germs could already bear it', 'B1 It killed the others, so those few multiplied', 'B1 Their offspring could bear it too'], w: 'A difference, unequal survival, and passing it on: all three are needed.', an: 'By chance, a few germs could bear it. The others died, so those few multiplied. And their offspring could bear it too. Three things, three marks.' } ] },
        { k: 'sum', p: ['Selection: differences, heredity, unequal numbers', 'DNA is read by threes. A lost letter shifts everything', 'One changed letter can harm, and still be kept', 'Two that need each other, with a delay, make waves', 'Hit a pest and its enemy, and the pest may win', '$R$ below $1$: it fades. Protect more than $1-\\tfrac1R$'], at: [1, 2, 3, 4, 5, 6],
          n: "So, nobody is in charge. Small differences, passed on, and round after round the moths turn black. The letters are read by threes, and a lost one shifts the rest. A harmful one can stay, if it helps somewhere. Foxes and rabbits make their own waves. Hit a pest and its enemy together, and the pest may win. And an illness dies out when R falls below one, long before everybody is protected." } ] },
    ],
  });
})();
