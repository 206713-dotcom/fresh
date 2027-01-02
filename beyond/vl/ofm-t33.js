// OFM Physics topic 33 · Experimental physics and data analysis (one lesson for the whole topic)
// Colours: readings gold, uncertainties rose, the truth and the mean lime, the fitted line blue, spread of one reading violet.
(function () {
  'use strict';
  const PI = Math.PI, T = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, px: 20 }, o);
  const L = (x1, y1, x2, y2, col, at, o) => Object.assign({ t: 'line', x1, y1, x2, y2, col, at, w: 2.4 }, o);
  const dash = (x1, y1, x2, y2, col, at, o) => L(x1, y1, x2, y2, col, at, Object.assign({ dash: [6, 6], w: 1.8 }, o));
  const bar = (x1, y1, x2, y2, col, w, at, o) => Object.assign({ t: 'arrow', x1, y1, x2, y2, col, w, hs: .01, at, dur: .05 }, o);
  const dot = (x, y, r, col, at, o) => Object.assign({ t: 'circle', x, y, r, col, fill: col, at, dur: .3 }, o);
  const box = (x, y, w, h, col, fill, at, o) => Object.assign({ t: 'rect', x, y, w, h, col, fill, at }, o);
  const lo = (a, b) => `(((${a})+(${b})-abs((${a})-(${b})))/2)`, CLEAR = 'rgba(0,0,0,0)', RED = 'rgba(221,140,120,.38)';
  // an interval on a line: a dot with a bar and two ends
  const span = (x, y, d, col, at) => [L(x - d, y, x + d, y, col, at, { w: 5 }), L(x - d, y - 13, x - d, y + 13, col, at, { w: 4 }), L(x + d, y - 13, x + d, y + 13, col, at, { w: 4 }), dot(x, y, 9, col, at)];
  const axes = (x, y, w, h, at) => [{ t: 'arrow', x1: x, y1: y, x2: x + w, y2: y, col: 'dim', w: 2, hs: 10, at }, { t: 'arrow', x1: x, y1: y, x2: x, y2: y - h, col: 'dim', w: 2, hs: 10, at }];

  // g on a line: 9.5 at x = 130, 1400 px for one m/s²
  const G = g => 130 + (g - 9.5) * 1400;
  // sixty readings with the same scatter, by a small random number maker; the second set is pushed up by 105 px
  let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }, N1 = Array.from({ length: 60 }, () => ((rnd() + rnd() + rnd()) / 1.5 - 1) * 78), N2 = Array.from({ length: 60 }, () => ((rnd() + rnd() + rnd()) / 1.5 - 1) * 78);
  const run = (N, y) => { let s = 0; return N.map((v, i) => { s += v; return [120 + i * 10.5, y + s / (i + 1)]; }); };
  // the pendulum: bob 265 px below the pivot, swinging 14 degrees
  const SW = '(14*cos(2.2*t))', pend = (x, y, len, at, o) => Object.assign({ t: 'art', x, y, rot: SW, at, paths: [{ d: `M0 0 L0 ${len}`, col: 'ink', w: 2.4 }, { d: `M-17 ${len} a17 17 0 1 0 34 0 a17 17 0 1 0 -34 0`, fill: 'gold', col: 'gold2', w: 2 }] }, o);
  // six runs of twenty swings on a line: 32.0 s at x = 80, 500 px a second
  const X6 = t => 80 + (t - 32) * 500;
  // g against T for L = 0.650 m: T from 1.2 to 2.2, g from 4 to 18
  const TX = v => `(110+(${v}-1.2)*480)`, GY = v => `(480-(25.66/(${v})^2-4)*23.5)`, TC = '(1.62+0.27*cos(0.6*t))';
  // one pendulum at seven lengths: period T, then T² at half the scale
  const LEN = [.1, .25, .4, .55, .7, .85, 1], PX = l => 110 + l * 480, T1 = l => 2.006 * Math.sqrt(l), P1 = v => 480 - v * 145, M = lo('t/2.6', 1), S = `(${M}^2*(3-2*${M}))`;
  // least squares: five points, x 85 px and y 27 px a unit; the best line has gradient 2.04 through (3, 7)
  const Q = [[1, 2.6], [2, 5.6], [3, 6.4], [4, 9.6], [5, 10.8]], QX = x => 70 + 85 * x, QY = y => `(480-27*(${y}))`, SL = '(2.04+0.75*cos(0.7*t))', fit = x => QY(`7+${SL}*${x - 3}`);
  // a slightly bent law: its points about the straight line, then magnified fifteen times
  const BX = Array.from({ length: 9 }, (_, i) => i), bow = i => ((i - 4) * (i - 4) - 20 / 3) * .32;

  BVL.add('ofm-t33', {
    title: 'Experimental physics and data analysis',
    intro: 'Two students measure g. The careful one is wrong, and nothing in his readings tells him. Follow one pendulum from a shaky thumb to a straight line that finds his mistake.',
    chapters: [
      { t: 'The careful one is wrong', sub: 'What plus or minus really claims', s: [
        { k: 'draw', h: 'Two students measure g',
          n: "Two students measure g, with a string and a stopwatch. Mei gets nine point seven eight, give or take nought point one five. Tom gets nine point seven nought, give or take nought point nought three. Where they are, the accepted value is nine point eight one. So who has a problem? Tom does. His answer rules out the truth. Something in his experiment is off, and he doesn't know it yet.",
          items: [
            { t: 'arrow', x1: 90, y1: 440, x2: 890, y2: 440, col: 'dim', w: 2.2, at: 0 }, ...[9.5, 9.6, 9.7, 9.8, 9.9, 10].flatMap(g => [L(G(g), 433, G(g), 447, 'dim', 0, { w: 2 }), T(G(g), 470, g.toFixed(1), 'dim', 0, { al: 'c', px: 18 })]), T(890, 505, '$g\\;/\\;\\text{m s}^{-2}$', 'dim', 0, { al: 'r' }),
            ...span(G(9.78), 210, 210, 'gold', 1), T(G(9.63) - 20, 210, 'Mei: $9.78 \\pm 0.15$', 'gold', 1, { al: 'r', px: 23 }), ...span(G(9.70), 340, 42, 'blue', 2), T(G(9.70) - 64, 340, 'Tom: $9.70 \\pm 0.03$', 'blue', 2, { al: 'r', px: 23 }),
            dash(G(9.81), 130, G(9.81), 440, 'lime', 3, { w: 3 }), T(G(9.81) + 14, 128, 'accepted: $9.81$', 'lime', 3, { px: 21 }), T(G(9.81) + 20, 340, 'the truth is outside', 'rose', 6, { px: 21 }) ] },
        { k: 'draw', h: 'Two ways to be off',
          n: "There are two ways to be off. Readings can scatter, on both sides of the truth. That's a random error, and averaging tames it: watch the mean settle. Or every reading can be pushed the same way. That's a systematic error. The mean settles just as calmly, in the wrong place. So the scatter in your table will never warn you about this one.",
          items: [
            ...axes(110, 490, 660, 370, 0), T(770, 515, 'number of readings', 'dim', 0, { al: 'r', px: 18 }), T(124, 128, 'reading', 'dim', 0, { px: 18 }), L(110, 380, 770, 380, 'lime', 0, { w: 2.6, dash: [9, 7] }), T(784, 380, 'the truth', 'lime', 0),
            ...N1.map((v, i) => dot(120 + i * 10.5, 380 + v, 3.2, 'gold', 1 + i / 60)), { t: 'path', pts: run(N1, 380), col: 'gold2', w: 4, at: 2, dur: 5 }, T(784, 420, 'random', 'gold', 2),
            ...N2.map((v, i) => dot(120 + i * 10.5, 232 + v, 3.2, 'rose', 3 + i / 60)), { t: 'path', pts: run(N2, 232), col: 'rose', w: 4, at: 4.5, dur: 5 }, T(784, 232, 'systematic', 'rose', 4), { t: 'brace', x1: 755, y1: 240, x2: 755, y2: 374, col: 'rose', at: 6 } ] },
      ] },

      { t: 'How sure is one reading?', sub: 'Rulers, meters and thumbs', s: [
        { k: 'draw', h: 'The display is not the uncertainty',
          n: "On a ruler you can judge half a millimetre. But a length has two ends, so that's one millimetre in all. A digital meter shows twelve point four eight volts. Its handbook says half a percent, plus two digits. That makes nought point nought eight. And a stopwatch shows hundredths of a second, but your thumb is only good to about nought point two. The display is not the uncertainty.",
          items: [
            box(50, 300, 260, 70, 'ink', 'rgba(232,189,98,.18)', 0), ...Array.from({ length: 21 }, (_, i) => L(60 + i * 12, 300, 60 + i * 12, i % 10 ? i % 5 ? 314 : 322 : 332, 'ink', 0, { w: 1.6, dur: .3 })), T(60, 350, '0', 'ink', 0, { al: 'c', px: 17 }), T(180, 350, '1', 'ink', 0, { al: 'c', px: 17 }), T(300, 350, '2 cm', 'ink', 0, { al: 'r', px: 17 }), box(84, 262, 168, 34, 'blue', 'rgba(140,200,255,.25)', 0),
            box(78, 246, 12, 62, CLEAR, RED, 1), box(246, 246, 12, 62, CLEAR, RED, 1), T(180, 420, '$0.5 + 0.5 = 1\\,\\text{mm}$', 'rose', 1, { al: 'c', px: 21 }), T(180, 170, 'two ends', 'ink', 1, { al: 'c' }),
            box(360, 210, 240, 160, 'ink', 'rgba(10,25,20,.7)', 2), box(385, 235, 190, 72, 'lime', 'rgba(185,217,120,.10)', 2), T(480, 272, '12.48 V', 'lime', 2, { al: 'c', px: 32 }), T(480, 170, '$\\pm(0.5\\% + 2\\text{ digits})$', 'ink', 3, { al: 'c' }), T(480, 340, '$0.062 + 0.02$', 'dim', 4, { al: 'c', px: 19 }), T(480, 420, '$\\pm\\,0.08\\,\\text{V}$', 'rose', 4, { al: 'c', px: 21 }),
            { t: 'circle', x: 780, y: 298, r: 76, col: 'ink', w: 4, at: 5 }, L(780, 222, 780, 204, 'ink', 5, { w: 8 }), bar(780, 298, '780+60*sin(1.2*t)', '298-60*cos(1.2*t)', 'gold', 4, 5), T(780, 170, 'shows $0.01\\,\\text{s}$', 'ink', 5, { al: 'c' }), T(780, 420, 'your thumb: $\\pm\\,0.2\\,\\text{s}$', 'rose', 5.5, { al: 'c', px: 21 }) ] },
        { k: 'draw', h: 'The cheapest trick in physics',
          n: "Here's how to beat your own thumb. Time one swing, and nought point two in one point six is over ten percent. Now time twenty swings without stopping. Your thumb still costs nought point two, but only once, and twenty periods share it. So each period is good to a hundredth of a second. Same stopwatch, same thumb, twenty times better.",
          items: [
            L(60, 130, 260, 130, 'ink', 0, { w: 5 }), pend(160, 130, 265, 0),
            T(330, 145, 'one swing', 'ink', 1, { px: 21 }), box(330, 170, 160, 50, 'gold', 'rgba(232,189,98,.3)', 1), box(470, 162, 40, 66, 'rose', RED, 1), T(530, 196, '$1.6 \\pm 0.2\\,\\text{s}$: $12\\%$', 'rose', 1, { px: 22 }),
            T(330, 290, 'twenty swings', 'ink', 2, { px: 21 }), ...Array.from({ length: 20 }, (_, i) => box(330 + i * 28, 315, 28, 50, 'gold', 'rgba(232,189,98,.3)', 2 + i * .045, { dur: .4 })), box(886.5, 307, 7, 66, 'rose', RED, 3),
            T(330, 408, '$32.4 \\pm 0.2\\,\\text{s}$', 'rose', 3, { px: 22 }), T(330, 462, '$T = \\dfrac{32.4 \\pm 0.2}{20} = 1.62 \\pm 0.01\\,\\text{s}$: $0.6\\%$', 'lime', 4, { px: 22 }) ] },
        { k: 'draw', h: 'Then do it again',
          n: "Now repeat the whole run, six times. The readings scatter. The standard deviation, s, is roughly how far one run sits from the mean. But you'll quote the mean, and that is steadier, because highs and lows cancel. Its uncertainty is s over root N. Look how stingy that is. To halve it you need four times the runs. After a few, go and fix something else.",
          items: [
            { t: 'arrow', x1: 60, y1: 400, x2: 500, y2: 400, col: 'dim', w: 2, at: 0 }, ...[32, 32.2, 32.4, 32.6, 32.8].flatMap(v => [L(X6(v), 394, X6(v), 406, 'dim', 0, { w: 2 }), T(X6(v), 426, v.toFixed(1), 'dim', 0, { al: 'c', px: 17 })]), T(500, 460, 'twenty swings / s', 'dim', 0, { al: 'r', px: 18 }),
            ...[[32.1, 0], [32.6, 0], [32.4, 0], [32.3, 0], [32.7, 0], [32.3, 1]].map(([v, k], i) => dot(X6(v), 378 - 24 * k, 9, 'gold', .2 + i * .25)),
            box(X6(32.4) - 109.5, 210, 219, 44, 'violet', 'rgba(190,160,235,.22)', 2), T(X6(32.4), 184, 'one run: $\\pm s$', 'violet', 2, { al: 'c' }), box(X6(32.4) - 44.7, 262, 89.4, 44, 'lime', 'rgba(185,217,120,.28)', 4), T(X6(32.4) + 58, 285, 'mean: $\\pm\\dfrac{s}{\\sqrt N}$', 'lime', 4), dash(X6(32.4), 262, X6(32.4), 395, 'lime', 3),
            { t: 'graph', x: 610, y: 150, w: 280, h: 290, xr: [0, 26], yr: [0, 1.1], xt: [1, 4, 9, 16, 25], yt: [[.25, 's/4'], [.5, 's/2'], [1, 's']], grid: true, fns: [{ f: '1/sqrt(x)', a: .85, col: 'lime' }], trace: { f: 0, x: '13-12*cos(.5*t)' }, at: 4, dur: 2 }, T(890, 484, 'runs, $N$', 'dim', 4, { al: 'r', px: 18 }) ] },
        { k: 'calc', h: 'Six runs', q: 'Six timings of 20 swings: $32.1,\\ 32.6,\\ 32.4,\\ 32.3,\\ 32.7,\\ 32.3\\,\\text{s}$. Find the period and its uncertainty.',
          qn: 'Six timings of twenty swings, as on the board. Find the period, with its uncertainty.',
          steps: [
            { s: '$\\bar t = \\dfrac{194.4}{6} = 32.40\\,\\text{s}$', why: 'the best estimate', n: 'The mean comes out at thirty two point four.' },
            { s: 'Deviations: $-0.3,\\ 0.2,\\ 0,\\ -0.1,\\ 0.3,\\ -0.1$; squares add to $0.24\\,\\text{s}^2$', why: 'how far each run sits from the mean', n: 'Take the mean from each, square, and add. That makes nought point two four.' },
            { s: '$s = \\sqrt{\\dfrac{0.24}{6-1}} = 0.22\\,\\text{s}$', why: '$N-1$, because the mean came from the same data', n: 'Divide by five, not six, because the mean was made from these same readings. The root is nought point two two: your thumb, as promised.' },
            { s: '$\\dfrac{s}{\\sqrt6} = 0.09\\,\\text{s}$, so $T = 1.620 \\pm 0.004\\,\\text{s}$', why: 'for the mean, then divide both by 20', n: 'Over root six, nought point nought nine for the mean. Then share both between twenty swings. One point six two, give or take four thousandths.' } ] },
        { k: 'q', q: 'A micrometer reads $+0.03\\,\\text{mm}$ with its jaws shut. Ten readings of a wire have a mean of $3.47\\,\\text{mm}$. The best value for the diameter is', qn: 'A micrometer shows plus nought point nought three millimetres with its jaws shut. Ten readings of a wire average three point four seven. What is the best value for the diameter?',
          o: ['$3.47\\,\\text{mm}$', '$3.44\\,\\text{mm}$', '$3.50\\,\\text{mm}$', '$3.467\\,\\text{mm}$'], c: 1, a: '$3.47 - (+0.03) = 3.44\\,\\text{mm}$', w: ['The zero error is in every reading, so it is in the mean', '$3.47$ trusts averaging to remove it', '$3.50$ corrects the wrong way', '$3.467$ shares it among ten readings, as if it were random'],
          an: "Three point four four. Every reading is too big by nought point nought three, so the mean is too. Averaging doesn't touch it, and it can't be shared out among ten readings. Three point five corrects it the wrong way." },
      ] },

      { t: 'How errors travel', sub: 'From what you measured to what you want', s: [
        { k: 'draw', h: 'A wobble in, a wobble out',
          n: "You measured T, but you want g. So how does a wobble in T become a wobble in g? Look at the curve. Across a small wobble it's just a slope. So the wobble that comes out is the slope, times the wobble that went in. Where the curve is steep, the damage is big. For powers it comes out beautifully. Since g goes as T to the minus two, one percent in T makes two percent in g.",
          items: [
            { t: 'graph', x: 110, y: 151, w: 480, h: 329, xr: [1.2, 2.2], yr: [4, 18], xt: [[1.4, '1.4'], [1.6, '1.6'], [1.8, '1.8'], [2, '2.0']], yt: [[6, '6'], [10, '10'], [14, '14'], [18, '18']], grid: true, fns: [{ f: '25.66/x^2', col: 'blue' }], at: 0, dur: 2 }, T(600, 505, '$T$ / s', 'gold', 0, { al: 'r' }), T(124, 130, '$g$ / m s$^{-2}$', 'rose', 0),
            ...[-.05, .05].flatMap(d => [bar(TX(`${TC}+${d}`), 480, TX(`${TC}+${d}`), GY(`${TC}+${d}`), 'gold', 2.4, 2), bar(TX(`${TC}+${d}`), GY(`${TC}+${d}`), 110, GY(`${TC}+${d}`), 'rose', 2.4, 2)]), bar(TX(`${TC}-.05`), 480, TX(`${TC}+.05`), 480, 'gold', 9, 2), bar(110, GY(`${TC}-.05`), 110, GY(`${TC}+.05`), 'rose', 9, 2),
            T(640, 210, '$\\Delta g = \\left|\\dfrac{dg}{dT}\\right|\\Delta T$', 'ink', 4, { px: 24 }), T(640, 320, '$g = \\dfrac{4\\pi^2L}{T^2}$', 'blue', 7, { px: 23 }), T(640, 420, '$\\dfrac{\\Delta g}{g} = 2\\,\\dfrac{\\Delta T}{T}$', 'lime', 7, { px: 25 }) ] },
        { k: 'eq', h: 'The rules', lines: ['f = x \\pm y: \\quad \\Delta f = \\Delta x + \\Delta y', 'f = x^a y^b: \\quad \\frac{\\Delta f}{f} = |a|\\frac{\\Delta x}{x} + |b|\\frac{\\Delta y}{y}', '\\text{independent: } \\sqrt{(\\text{first})^2 + (\\text{second})^2}'], box: 1, note: 'Constants such as $4\\pi^2$ carry no uncertainty. State which method you used.',
          n: "In a sum or a difference, add the absolute uncertainties. In a product or a quotient, add the relative ones, each times its power.  That's the worst case, where everything goes wrong together. If the errors are independent, square them, add, and take the root. It comes out a bit smaller. Markers take either, if you say which." },
        { k: 'calc', h: 'Mei\'s answer', q: 'A pendulum has $L = (0.650 \\pm 0.002)\\,\\text{m}$, and 20 swings take $(32.4 \\pm 0.2)\\,\\text{s}$. Find $g$ with its uncertainty. What should be improved?',
          qn: 'A pendulum is nought point six five metres long, give or take two millimetres. Twenty swings take thirty two point four seconds, give or take nought point two. Find g with its uncertainty, and say what should be improved.',
          fig: [{ t: 'chart', x: 640, y: 160, w: 250, h: 260, vals: [.31, 1.23], labels: ['length', 'time, twice'], cols: ['blue', 'rose'], unit: '%', dp: 2, max: 1.4, px: 18, step: 2 }],
          steps: [
            { s: '$T = \\dfrac{32.4}{20} = 1.620\\,\\text{s}$, $\\ g = \\dfrac{4\\pi^2(0.650)}{1.620^2} = 9.778$', why: 'keep spare digits until the end', n: 'The period is one point six two, which makes g nine point seven seven eight.' },
            { s: '$\\dfrac{\\Delta L}{L} = 0.31\\%$', why: '$0.002/0.650$', n: 'Two millimetres in six hundred and fifty is nought point three one percent.' },
            { s: '$2\\,\\dfrac{\\Delta T}{T} = 2 \\times 0.62\\% = 1.23\\%$', why: 'dividing by 20 leaves the percentage alone', n: 'The time is nought point six two percent, and it counts twice. That bar is four times the other.' },
            { s: 'Total $1.54\\%$: $\\ g = (9.78 \\pm 0.15)\\,\\text{m s}^{-2}$', why: 'one or two figures in the uncertainty, and the value to match', n: 'Add them, and g is nine point seven eight, give or take nought point one five. Mei should time more swings. A better ruler would be wasted money.' } ] },
        { k: 'tip', warn: true, h: 'The letter that appears twice', wrong: '$f = \\dfrac{uv}{u+v}$: add $2.5\\%$ for $uv$ and $1.3\\%$ for $u+v$.', strikeAt: 2,
          p: '$u = 25.0\\pm0.3$, $v = 37.5\\pm0.5\\,\\text{cm}$. Push both up, then both down: $f$ runs from $14.81$ to $15.19$. Half the gap: $\\pm0.19$, not $\\pm0.57$.',
          n: "Careful with a lens. u and v each appear twice in this formula. So don't add the top's percentage to the bottom's: you'd count the same error two times, and get three times too much. Just push the readings to their limits, work out the biggest and smallest f, and take half the gap." },
        { k: 'q', q: 'A spring is $(41.2 \\pm 0.1)\\,\\text{cm}$ long, and $(41.8 \\pm 0.1)\\,\\text{cm}$ when loaded. In the worst case, the uncertainty in its extension is about', qn: 'A spring is forty one point two centimetres long, and forty one point eight when loaded, each give or take nought point one. In the worst case, what is the percentage uncertainty in the extension?',
          o: ['$0.2\\%$', '$0.5\\%$', '$17\\%$', '$33\\%$'], c: 3, a: '$0.6 \\pm 0.2\\,\\text{cm}$: $33\\%$', w: ['A difference: add absolute uncertainties, $0.1 + 0.1 = 0.2\\,\\text{cm}$', '$0.5\\%$ adds percentages, the rule for a product', '$0.2\\%$ is one length; $17\\%$ counts only one end', 'Two big, good readings, one small, bad answer'],
          an: "Thirty three percent. It's a difference, so nought point one plus nought point one, out of only nought point six. Half a percent adds percentages, which is the rule for products. Seventeen counts one end. Two good readings have made one terrible answer, so measure the change directly." },
      ] },

      { t: 'Make it a straight line', sub: 'One length is a number, seven are evidence', s: [
        { k: 'draw', h: 'Bend the law, not the data',
          n: "So far we've used one length. Use seven, and draw a graph. Here's the period against length. It's a curve, but which curve? A square root, or something near it? Nobody can tell by eye. Now square every period. Same readings, and they fall into a straight line. Your eye can judge that. And its gradient, four pi squared over g, comes from every reading at once.",
          items: [
            ...axes(110, 480, 520, 350, 0), T(630, 508, '$L$ / m', 'dim', 1, { al: 'r' }), ...[.2, .4, .6, .8, 1].map(l => T(PX(l), 500, l.toFixed(1), 'dim', 1, { al: 'c', px: 17 })).slice(0, 4),
            { t: 'path', pts: Array.from({ length: 61 }, (_, i) => [PX(i / 60 * 1.02), P1(T1(i / 60 * 1.02))]), col: 'dim', w: 2.4, dash: [7, 6], at: 2, until: 5 }, T(126, 130, '$T$ / s', 'gold', 2, { px: 22, until: 5 }), T(126, 130, '$T^2$ / s$^2$', 'lime', 5.2, { px: 22 }),
            { t: 'path', pts: [[110, 480], [PX(1.04), P1(4.024 * 1.04 / 2)]], col: 'blue', w: 3.4, at: 6.3, dur: 1.4 },
            ...LEN.map(l => dot(PX(l), P1(T1(l)), 9, 'gold', 2, { until: 5 })), ...LEN.map(l => dot(PX(l), `${P1(T1(l)).toFixed(2)}+(${(P1(T1(l) ** 2 / 2) - P1(T1(l))).toFixed(2)})*${S}`, 9, 'gold', 5, { dur: .05 })),
            T(670, 200, '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$', 'gold', 2, { px: 23 }), T(670, 300, '$T^2 = \\dfrac{4\\pi^2}{g}\\,L$', 'lime', 5, { px: 23 }), T(670, 410, 'gradient $= \\dfrac{4\\pi^2}{g}$', 'blue', 8, { px: 23 }) ] },
        { k: 'tbl', h: 'What to plot', rows: [['Law', 'Plot', 'Gradient'], ['$T = 2\\pi\\sqrt{L/g}$', '$T^2$ against $L$', '$4\\pi^2/g$'], ['$y = ax^n$', '$\\ln y$ against $\\ln x$', '$n$'], ['$V = V_0e^{-t/RC}$', '$\\ln V$ against $t$', '$-1/RC$'], ['$L + c = v/4f$', '$L$ against $1/f$', '$v/4$']],
          n: "It's always the same game. Turn the law into y equals m x plus c, with readings in x and y, and the thing you want in m. For an unknown power, take logs of both, and the power is the gradient. For a decay, take one log. For a resonance tube, plot length against one over the frequency. And put any offset you don't know into c, out of harm's way." },
        { k: 'q', q: 'For $y = ax^n$, a graph of $\\lg y$ against $\\lg x$ passes through $(1.0,\\ 0.7)$ and $(3.0,\\ 3.7)$. Then $n$ is', qn: 'For y equals a times x to the n, a graph of log y against log x goes through one, nought point seven, and three, three point seven. What is n?', o: ['$0.67$', '$1.2$', '$1.5$', '$3.0$'], c: 2, a: '$n = \\dfrac{3.7 - 0.7}{3.0 - 1.0} = 1.5$', w: ['$\\lg y = n\\lg x + \\lg a$: the gradient is $n$', '$0.67$ is the gradient upside down', '$1.2$ is $3.7/3.0$, as if the line went through the origin', '$3.0$ is the rise, without the run'],
          an: "One and a half: a rise of three over a run of two. Nought point six seven is upside down. One point two divides one point by itself, as if the line went through the origin. Three is the rise on its own." },
      ] },

      { t: 'The best line, and the worst', sub: 'Where a gradient gets its uncertainty', s: [
        { k: 'draw', h: 'Tilt until the misses are smallest',
          n: "Which line is best? Each point misses the line by a little. Those misses are the residuals. Square them, add them up, and tilt the line until the total is as small as it goes. That's least squares, and your calculator has a button for it. Notice where the line turns. The best line always goes through the middle of the data: the average x, and the average y. So by eye, start there.",
          items: [
            ...axes(70, 480, 480, 350, 0), ...Q.map(([x, y]) => bar(QX(x), 480 - 27 * y, QX(x), fit(x), 'rose', 4, 1)), bar(QX(.4), fit(.4), QX(5.5), fit(5.5), 'blue', 4, 1), ...Q.map(([x, y]) => dot(QX(x), 480 - 27 * y, 8, 'gold', 0)), T(540, 508, '$x$', 'dim', 0), T(84, 128, '$y$', 'dim', 0), T(440, 440, 'residuals', 'rose', 2, { al: 'c' }),
            { t: 'graph', x: 640, y: 150, w: 250, h: 290, xr: [1.2, 2.88], yr: [0, 9], fns: [{ f: '1.264+10*(x-2.04)^2', col: 'rose' }], xt: [[2.04, 'best']], trace: { f: 0, x: SL }, at: 1, dur: .1 }, T(890, 484, 'gradient', 'dim', 3, { al: 'r', px: 18 }), T(655, 128, 'total of squares', 'rose', 3, { px: 19 }),
            { t: 'circle', x: QX(3), y: 480 - 189, r: 15, col: 'lime', w: 4, at: 5 }, T(QX(3) + 22, 322, '$(\\bar x,\\ \\bar y)$', 'lime', 6, { px: 22 }) ] },
        { k: 'draw', h: 'Swing it as far as it will go',
          n: "How sure are you of that gradient? Put an error bar on every point. Now swing the line. Find the steepest that still gets through the bars, and the shallowest. Half the difference is your uncertainty. And look what happens if the points are squeezed together. The same bars, and the line can swing wildly. So use the widest range you can get.",
          items: [
            ...[[70, 400, 'wide range', 1], [540, 120, 'squeezed', 5]].flatMap(([x, w, s, at]) => { const cx = x + 190, a = 34 / (w / 2 - 20), b = .42, K = `(${b}+${(a * .78).toFixed(4)}*cos(0.9*t))`, xs = [-1, -.5, 0, .5, 1].map(k => k * (w / 2 - 20)); return [...axes(x, 470, 370, 320, at), T(x + 190, 128, s, 'ink', at, { al: 'c', px: 22 }), ...xs.flatMap((d, i) => { const y = 310 - b * d + [5, -7, 3, -6, 4][i]; return [L(cx + d, y - 34, cx + d, y + 34, 'rose', at, { w: 3, dur: .3 }), dot(cx + d, y, 7, 'gold', at)]; }), bar(cx - (w > 200 ? 184 : 100), `310+${w > 200 ? 184 : 100}*${K}`, cx + (w > 200 ? 184 : 100), `310-${w > 200 ? 184 : 100}*${K}`, 'blue', 3.6, at === 5 ? 6 : 2)]; }),
            T(260, 506, '$\\Delta m = \\tfrac12(m_{\\text{max}} - m_{\\text{min}})$', 'lime', 4, { al: 'c', px: 22 }), T(730, 506, 'same bars, far less certain', 'rose', 6, { al: 'c' }) ] },
        { k: 'q', q: 'A calculator gives $g = 9.7814$ with an uncertainty of $0.0586$, in $\\text{m s}^{-2}$. Write it as', qn: 'A calculator gives g as nine point seven eight one four, with an uncertainty of nought point nought five eight six. How do you write that?', o: ['$9.7814 \\pm 0.0586$', '$9.781 \\pm 0.06$', '$9.78 \\pm 0.06$', '$9.8 \\pm 0.06$'], c: 2, a: '$(9.78 \\pm 0.06)\\,\\text{m s}^{-2}$', w: ['Round the uncertainty first, to one figure: $0.06$', 'Then stop the value at the same decimal place', '$9.8$ throws away a digit you earned; the first two claim digits you never had'],
          an: "Nine point seven eight, give or take nought point nought six. Round the uncertainty first, then stop the value at the same place. Nine point eight throws away a digit you earned." },
      ] },

      { t: 'What the line is telling you', sub: 'Tom finds his mistake', s: [
        { k: 'draw', h: 'Top of the bob',
          n: "Back to Tom. He measured his string to the top of the bob, and not to its centre. So every length is short, by the same one point one centimetres. With one length, that poisons g. But on a graph it slides every point sideways by the same amount. The line moves over. The gradient doesn't change at all. His mistake is sitting in the intercept, where he can find it.",
          items: [
            L(60, 130, 240, 130, 'ink', 0, { w: 5 }), L(150, 130, 150, 400, 'ink', 0), { t: 'circle', x: 150, y: 436, r: 36, col: 'gold2', fill: 'rgba(232,189,98,.5)', at: 0 }, dot(150, 436, 4, 'ink', 0),
            { t: 'brace', x1: 90, y1: 130, x2: 90, y2: 400, col: 'rose', at: 1 }, T(78, 265, '$\\ell$', 'rose', 1, { al: 'r', px: 24 }), { t: 'brace', x1: 214, y1: 400, x2: 214, y2: 436, col: 'rose', at: 2 }, T(226, 418, '$r = 1.1\\,\\text{cm}$', 'rose', 2),
            ...axes(440, 440, 450, 310, 3), T(890, 468, 'length', 'dim', 3, { al: 'r', px: 18 }), T(454, 128, '$T^2$', 'dim', 3, { px: 22 }), L(440, 440, 830, 167, 'lime', 3, { w: 3 }), T(812, 212, 'true length', 'lime', 3, { px: 18, al: 'l' }),
            ...[100, 170, 240, 310, 380].map(d => dot(`${440 + d}-60*${lo('t/2.5', 1)}`, 440 - .7 * d, 8, 'gold', 4)), { t: 'arrow', x1: 800, y1: 290, x2: 740, y2: 290, col: 'rose', w: 3, at: 4 }, L(440, 398, 796, 148.8, 'blue', 5, { w: 3.4 }), 
            T(640, 400, '$T^2 = \\dfrac{4\\pi^2}{g}(\\ell + r)$', 'blue', 5, { px: 22 }), dot(440, 398, 9, 'rose', 7), { t: 'arrow', x1: 372, y1: 340, x2: 430, y2: 390, col: 'rose', w: 2.6, at: 7 }, T(356, 318, 'here it is', 'rose', 7, { al: 'c' }), T(665, 506, '(the shift is drawn larger than it was)', 'dim', 4, { al: 'c', px: 17 }) ] },
        { k: 'calc', h: 'Tom tries again', q: 'Tom plots $T^2$ against $\\ell$. His best line passes through $(0.20\\,\\text{m},\\ 0.85\\,\\text{s}^2)$ and $(1.00\\,\\text{m},\\ 4.07\\,\\text{s}^2)$. The steepest line that fits has gradient $4.05$, and the shallowest $4.00\\,\\text{s}^2\\,\\text{m}^{-1}$. Find $g$ with its uncertainty, and the radius of the bob.',
          qn: 'Tom plots T squared against the length to the top of the bob. His best line goes through the two points on the board. The steepest line that fits has gradient four point nought five, the shallowest four point nought. Find g with its uncertainty, and the radius of the bob.',
          steps: [
            { s: '$m = \\dfrac{4.07 - 0.85}{1.00 - 0.20} = 4.025\\,\\text{s}^2\\,\\text{m}^{-1}$', why: 'two points on the line, far apart', n: 'The gradient is three point two two over nought point eight: four point nought two five.' },
            { s: '$g = \\dfrac{4\\pi^2}{4.025} = 9.81\\,\\text{m s}^{-2}$', why: 'gradient $= 4\\pi^2/g$', n: 'Four pi squared over that is nine point eight one. There it is.' },
            { s: '$\\Delta m = \\tfrac12(4.05 - 4.00) = 0.025$, so $\\dfrac{\\Delta g}{g} = 0.62\\%$, $\\ \\Delta g = 0.06$', why: 'one power of $m$: same percentage', n: 'Half the swing is nought point nought two five. That is nought point six two percent, so g is good to nought point nought six.' },
            { s: 'Intercept: $0.85 - 4.025 \\times 0.20 = 0.045\\,\\text{s}^2$', why: '$c = m\\,r$', n: 'Now the intercept. Nought point eight five, minus the gradient times nought point two, leaves nought point nought four five.' },
            { s: '$r = \\dfrac{0.045}{4.025} = 0.011\\,\\text{m} = 1.1\\,\\text{cm}$', why: 'the line finds the radius he forgot', n: 'Divide by the gradient, and out comes one point one centimetres. The line has measured the thing he forgot.' } ] },
        { k: 'q', q: 'A stopwatch runs $1\\%$ fast, so every time it shows is $1\\%$ too long. On a graph of $T^2$ against $L$, this makes', qn: 'A stopwatch runs one percent fast, so every time it shows is one percent too long. You plot T squared against L. What goes wrong?', o: ['only the intercept wrong', '$g$ about $1\\%$ too small', '$g$ about $2\\%$ too small', '$g$ about $2\\%$ too large'], c: 2, a: 'Gradient $2\\%$ too big, so $g$ is $2\\%$ too small', w: ['$T^2$ grows by $1.01^2$: every point rises by $2\\%$ of itself, so the line tilts', '$g = 4\\pi^2/m$: a bigger gradient gives a smaller $g$', 'Only an added offset hides in the intercept; a multiplied one does not', '$1\\%$ forgets the square'],
          an: "g comes out two percent too small. Squaring makes one percent into two, the gradient grows, and g is underneath. A graph saves you from an offset that is added to every reading. It can't save you from one that multiplies." },
        { k: 'draw', h: 'Look at what is left over',
          n: "One last check. These points look fine on their line. But take the line away, and magnify what's left. That's a residual plot. If you see random scatter, the law fits. If you see a smooth bow, like this one, the law is wrong, or something you ignored is growing. And one point miles from the rest? Go and measure that one again. Don't just rub it out.",
          items: [
            ...axes(90, 290, 500, 170, 0), L(110, 280, 560, 145, 'blue', 0, { w: 3 }), ...BX.map(i => dot(125 + i * 52, 275.5 - i * 15.6 - bow(i) * .9, 7, 'gold', 1, { dur: .3 })), T(620, 200, 'looks fine', 'ink', 1, { px: 22 }),
            L(90, 430, 590, 430, 'blue', 2, { w: 3 }), ...BX.map(i => dot(125 + i * 52, `430-${bow(i).toFixed(3)}*(0.9+17*${lo('t/2.5', 1)})`, 8, 'gold', 2, { dur: .05 })), T(78, 430, '0', 'dim', 2, { al: 'r', px: 18 }), T(104, 340, 'residuals, magnified', 'dim', 3, { px: 18 }),
            T(620, 350, 'scatter: the law fits', 'lime', 4, { px: 21 }), T(620, 400, 'a bow: wrong law', 'rose', 5, { px: 21 }), T(620, 450, 'one far off: redo it', 'ink', 6, { px: 21 }) ] },
      ] },

      { t: 'Writing it down', sub: 'Where the practical marks are', s: [
        { k: 'tip', oly: true, h: 'Two unknowns from one line', p: 'A rigid body on a pivot a distance $h$ from its centre of mass: $T = 2\\pi\\sqrt{\\dfrac{k^2+h^2}{gh}}$. Square it and multiply by $h$: $\\ T^2h = \\dfrac{4\\pi^2}{g}\\,h^2 + \\dfrac{4\\pi^2k^2}{g}$.',
          n: "Here's the Olympiad version. A rigid body swings about a pivot, and you know neither g nor k, its radius of gyration. Square, and multiply by h. Now plot T squared h, against h squared. The gradient gives g. Intercept over gradient gives k squared. One line, two unknowns." },
        { k: 'tip', h: 'What the marker looks for', p: 'Axes: quantity / unit. Scales that fill over half the grid. Gradient from two far points on the line. Answer: value $\\pm$ uncertainty, unit, as in $(9.81 \\pm 0.06)\\,\\text{m s}^{-2}$.',
          n: "The marks are in plain habits. Put a quantity and a unit on both axes, and let the points fill more than half the grid. Take the gradient from two far points on the line, not from your data. Then give a value, an uncertainty and a unit, and stop at the digit you're unsure of." },
        { k: 'xq', ctx: 'The first resonance length $L$ of a closed tube is measured for several forks of frequency $f$. Theory: $L = \\dfrac{v}{4f} - c$. On a graph of $L$ against $1/f$ the best line passes through $(0.0020\\,\\text{s},\\ 0.158\\,\\text{m})$ and $(0.0040\\,\\text{s},\\ 0.330\\,\\text{m})$. The steepest and shallowest gradients are $87.5$ and $84.5\\,\\text{m s}^{-1}$.',
          ctxn: 'The first resonance length of a closed tube is measured for several tuning forks. In theory, L is v over four f, minus an end correction c. The best line of L against one over f goes through the two points on the board, and the steepest and shallowest gradients are also there.',
          parts: [
            { q: 'Find the speed of sound, with its uncertainty.', m: 4, a: ['M1 Gradient $= \\dfrac{0.330 - 0.158}{0.0020} = 86.0\\,\\text{m s}^{-1}$', 'M1 $v = 4 \\times$ gradient', 'M1 $\\Delta m = \\tfrac12(87.5 - 84.5) = 1.5$', 'A1 $v = (344 \\pm 6)\\,\\text{m s}^{-1}$'], w: 'The 4 multiplies the uncertainty too.', an: 'The gradient is eighty six, and it is v over four. So v is three hundred and forty four. Half the swing is one and a half, and the four multiplies that too: give or take six.' },
            { q: 'Find the end correction $c$.', qn: 'Find the end correction, c.', m: 2, a: ['M1 Intercept $= 0.158 - 86.0 \\times 0.0020 = -0.014\\,\\text{m}$', 'A1 $c = 1.4\\,\\text{cm}$'], an: 'The intercept is minus nought point nought one four, so c is one point four centimetres.' },
            { q: 'A table gives $338.6\\,\\text{m s}^{-1}$ at the temperature of the room. Does the result agree?', qn: 'A table gives three hundred and thirty eight point six, at the temperature of the room. Does the result agree?', m: 1, a: ['B1 Yes: the gap, $5.4$, is less than the uncertainty, $6$'], an: 'Yes. They differ by five point four, which is inside six. Compare with the uncertainty, never with a percentage you feel happy with.' } ] },
        { k: 'sum', p: ['$\\pm$ is a claim: the truth is probably in here', 'Averaging shrinks random error as $s/\\sqrt N$, and never touches systematic error', 'Sums: add absolute. Products: add relative, times the power', 'Straighten the law, so that what you want is the gradient', 'Added offsets hide in the intercept; scale errors tilt the line; residuals show what is missing'],
          n: "So Mei was never in trouble. Her answer was rough, and it said so. Tom's was sharp and wrong, and nothing in his repeated readings could tell him. It took a second length, a third, and a straight line. That's the whole craft. Say how sure you are, find the weakest reading and spend your time there, and give your mistakes somewhere to show themselves." },
      ] },
    ],
  });
})();
