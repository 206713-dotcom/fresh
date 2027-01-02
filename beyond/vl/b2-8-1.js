// BPhO Round 2, 8.1: Data, graphs and uncertainty. Video lesson script (format: beyond/FORMAT.md section 7).
// Colours: readings gold, the best line lime, errors rose, hidden or true values blue, warnings red.
(function () {
  const PI = Math.PI, f1 = x => +x.toFixed(1), f3 = x => +x.toFixed(4);
  const loop = T => `(t-${T}*floor(t/${T}))`, upto = (u, m) => `((${u}+${m}-abs(${u}-${m}))/2)`;
  const target = (x, y, at) => [150, 100, 50].map(r => ({ t: 'circle', x, y, r: r * .86, col: 'dim', w: 2, at })).concat([{ t: 'circle', x, y, r: 5, fill: 'blue', col: 'blue', at }]);
  const shots = (x, y, L, at, step) => L.map(([a, b], i) => ({ t: 'circle', x: x + a, y: y + b, r: 6, fill: 'gold', col: 'gold', at: f3(at + i * step), dur: .3 }));
  // a gamma source hidden in a holder: 1/sqrt(rate) against distance
  const D = [5, 10, 15, 20, 25], R = [27.6, 48.5, 68.4, 89.4, 109.1];
  // a tired cell: V against I, every bar 0.02 V
  const I = [.2, .4, .6, .8, 1], V = [1.42, 1.29, 1.19, 1.05, .94], CX = i => 120 + i * 440, CY = v => 470 - (v - .8) * 420, sw = '(0.6+0.05*sin(1.5*t))';
  const bars = at => I.flatMap((i, k) => [{ t: 'line', x1: CX(i), y1: CY(V[k] + .02), x2: CX(i), y2: CY(V[k] - .02), col: 'gold', w: 3, at }, ...[1, -1].map(s => ({ t: 'line', x1: CX(i) - 8, y1: CY(V[k] + s * .02), x2: CX(i) + 8, y2: CY(V[k] + s * .02), col: 'gold', w: 3, at })), { t: 'circle', x: CX(i), y: CY(V[k]), r: 4, fill: 'gold', col: 'gold', at }]);
  // craters in sand, 18 pixels to the centimetre
  const KX = [170, 320, 500, 740], KW = [2.9, 4.1, 5.7, 8.2].map(d => d * 18), SAND = 390;
  const ground = (() => { let p = [[60, SAND]]; KX.forEach((x, i) => { const w = KW[i] / 2; for (let j = -10; j <= 10; j++) { const u = j / 10; p.push([f1(x + w * u), f1(SAND + w * .55 * (1 - u * u))]); } }); p.push([900, SAND], [900, 440], [60, 440]); return p; })();
  // a light ball falling: distance against time squared, and what the line leaves over (cm)
  const T = [.2, .3, .4, .5, .6, .7, .8, .9, 1], S = [.195, .437, .771, 1.194, 1.699, 2.283, 2.938, 3.659, 4.44], E = [-4.8, -2.8, -.4, 2, 3.7, 4.5, 3.5, .2, -5.9], TX = t => 130 + 560 * t * t, go = '(1/(1+exp(-3*(t-1.6))))';

  BVL.add('b2-8-1', {
    title: 'Data, graphs and uncertainty',
    intro: 'Fifteen thousand neutrinos seemed to beat light, because of a plug. What more data can cure and what it cannot, how an intercept finds a hidden source, and how marbles in sand give you a meteor crater.',
    chapters: [
      { t: 'Faster than light', sub: 'For about six months', s: [
        { k: 'draw', h: 'A race through 730 kilometres of rock',
          n: "In two thousand and eleven, physicists sent neutrinos through the ground, from Geneva to a laboratory in Italy. Light would need two point four milliseconds. The neutrinos got there sixty nanoseconds sooner. Faster than light! They had fifteen thousand events. The uncertainty was about ten nanoseconds, so it couldn't be chance. They checked for months, and then they told the world. Do you know what it was? A plug. A fibre optic plug that wasn't pushed in all the way.",
          items: [
            { t: 'line', x1: 110, y1: 250, x2: 850, y2: 250, col: 'dim', w: 3, at: 0 }, { t: 'text', x: 110, y: 214, s: 'Geneva', al: 'c', px: 20, at: 0 }, { t: 'text', x: 850, y: 214, s: 'Italy', al: 'c', px: 20, at: 0 }, { t: 'rect', x: 92, y: 232, w: 36, h: 36, col: 'dim', at: 0 }, { t: 'rect', x: 832, y: 232, w: 36, h: 36, col: 'dim', at: 0 },
            { t: 'mover', x: `130+690*(${loop(4)}/4)`, y: 292, r: 8, col: 'gold', at: 1 }, { t: 'line', x1: 130, y1: 292, x2: `130+690*(${loop(4)}/4)`, y2: 292, col: 'gold', w: 2, at: 1, dur: .05 }, { t: 'text', x: 110, y: 318, s: 'light', al: 'c', px: 18, col: 'gold', at: 1 }, { t: 'mover', x: `130+700*${upto(`(${loop(4)}/3.84)`, 1)}`, y: 342, r: 8, col: 'violet', at: 2 }, { t: 'line', x1: 130, y1: 342, x2: `130+700*${upto(`(${loop(4)}/3.84)`, 1)}`, y2: 342, col: 'violet', w: 2, at: 2, dur: .05 }, { t: 'text', x: 110, y: 368, s: 'neutrinos', al: 'c', px: 18, col: 'violet', at: 2 },
            { t: 'text', x: 480, y: 420, s: '$60\\pm10\\,\\text{ns}$ early', al: 'c', px: 28, col: 'rose', at: 5 }, { t: 'text', x: 480, y: 480, s: 'the cause: one loose plug', al: 'c', px: 24, col: 'blue', at: 8 } ] },
        { k: 'draw', h: 'Two kinds of wrong',
          n: "Here are two archers. The first one scatters. Her arrows are everywhere, but round the middle. Take the average of enough of them, and it lands on the centre. The second one is beautifully steady, and always up and to the right. More arrows? They'd only make you more certain of the wrong place. Scatter is a random error. A shift is a systematic one. More data cures the first. Only a new idea finds the second.",
          items: [
            ...target(250, 300, 0), ...shots(250, 300, [[-70, 30], [52, -72], [20, 84], [-38, -62], [86, 22], [-20, 8], [34, -14], [-84, -34], [10, -96], [-30, 72]], 1.2, .13), { t: 'circle', x: 256, y: 298, r: 14, col: 'rose', w: 4, at: 3.4 }, { t: 'text', x: 250, y: 470, s: 'random: average it', al: 'c', px: 22, at: 6 },
            ...target(690, 300, 0), ...shots(690, 300, [[66, -60], [78, -74], [58, -76], [84, -56], [72, -66], [64, -52], [88, -68], [74, -84]], 4, .1), { t: 'circle', x: 763, y: 233, r: 14, col: 'rose', w: 4, at: 5 }, { t: 'text', x: 690, y: 470, s: 'systematic: find the cause', al: 'c', px: 22, at: 7 } ] },
        { k: 'pts', h: 'By the end of this lesson you can', at: [0, .4, .8, 1.2, 1.6],
          p: ['Say which measurement is worth improving', 'Put an honest error on a count', 'Make any law straight, and use the intercept', 'Find a power law and say how far to trust it', 'Catch a wrong law by what is left over'],
          n: "By the end, you'll know what to improve, how to pull a hidden length out of a graph, and how to get a meteor crater from a marble." } ] },

      { t: 'The weakest link', sub: 'Where the error really comes from', s: [
        { k: 'eq', h: 'Percentages, times their powers', lines: ['y = \\frac{a^p\\,b^q}{c^r}', '\\frac{\\Delta y}{y} = p\\,\\frac{\\Delta a}{a}+q\\,\\frac{\\Delta b}{b}+r\\,\\frac{\\Delta c}{c}'], box: 1, at: [0, 1], note: 'Worst case. For independent errors you may add squares and take the root. Say which.',
          n: "For products and powers, work in percentages. Each one counts as many times as its power, and they all add, even when you divide. That's the worst case, with every error pulling the same way. If you'd rather add squares, fine. Just say so. For plain sums and differences, add the errors themselves." },
        { k: 'calc', h: 'What should you buy?', q: 'For a wire, $E = \\dfrac{4FL}{\\pi d^2x}$. Uncertainties: $F$ $0.5\\%$, $L$ $0.1\\%$, $d = 0.38\\pm0.01\\,\\text{mm}$, $x = 1.50\\pm0.03\\,\\text{mm}$. Find the percentage uncertainty in $E$.',
          qn: 'You stretch a wire, to find how stiff the steel is. Force, half a per cent. Length, a tenth of a per cent. The thickness and the stretch are on the board. How uncertain is E?',
          fig: [ { t: 'chart', x: 600, y: 180, w: 320, h: 240, vals: [.5, .1, 5.3, 2], labels: ['F', 'L', 'd', 'x'], cols: ['dim', 'dim', 'rose', 'gold'], unit: '%', dp: 1, max: 6, step: 1 } ],
          steps: [
            { s: '$\\dfrac{\\Delta d}d = \\dfrac{0.01}{0.38} = 2.6\\%$, squared: $5.3\\%$', why: '$d$ counts twice', n: 'The thickness is two point six per cent. But it comes in squared, so it counts twice: five point three.' },
            { s: '$\\dfrac{\\Delta x}x = 2.0\\%$', why: 'once', n: 'The stretch is two per cent, and counts once.' },
            { s: 'Sum: $0.5+0.1+5.3+2.0 = 7.9\\%$', why: 'worst case', n: 'Add them all. Seven point nine per cent.' },
            { s: 'Buy a better micrometer', why: 'perfect $L$ would only give $7.8\\%$', n: "Now look at the bars. Two thirds of it is that little diameter. Buy a better micrometer. Buy a fancy ruler, and you've gone from seven point nine to seven point eight. Well done." } ] },
        { k: 'q', q: 'The greatest percentage uncertainty in $(10.0\\pm0.1)-(9.6\\pm0.1)$ is',
          qn: 'Here are two measurements, each good to about one per cent. Take one from the other. What is the greatest percentage uncertainty in the difference?',
          o: ['$1\\%$', '$2\\%$', '$50\\%$', '$20\\%$'], c: 2, a: '$0.4\\pm0.2$: $\\;50\\%$',
          fig: [ { t: 'rect', x: 620, y: 180, w: 70, h: 250, col: 'gold', fill: 'rgba(232,189,98,.3)' }, { t: 'rect', x: 740, y: 190, w: 70, h: 240, col: 'gold', fill: 'rgba(232,189,98,.3)' }, { t: 'text', x: 655, y: 455, s: '$10.0$', al: 'c', px: 20 }, { t: 'text', x: 775, y: 455, s: '$9.6$', al: 'c', px: 20 }, { t: 'rect', x: 866, y: 420, w: 50, h: 10, col: 'rose', fill: 'rose' }, { t: 'text', x: 891, y: 455, s: '?', al: 'c', px: 22, col: 'rose' } ],
          w: ['Differences add the errors themselves: $0.1+0.1$', 'But the value has shrunk to $0.4$', 'Measure the small difference directly instead'],
          an: 'Fifty per cent. The errors add to nought point two, and there is only nought point four left. One per cent in, fifty per cent out. Never subtract two nearly equal numbers, if you can measure the difference itself.' } ] },

      { t: 'Counting', sub: 'The root of N', s: [
        { k: 'draw', h: 'The same count, ten times',
          n: "A source sits by a counter. Nothing changes. Count for ten seconds, ten times over. You never get the same answer twice, because nuclei don't keep appointments. But the scatter isn't random chaos. Count about one hundred, and it wobbles by about ten. That's the rule: count N, and the uncertainty is root N. So one hundred counts is good to ten per cent. For one per cent, you need ten thousand.",
          items: [
            ...[103, 94, 110, 88, 99, 107, 91, 114, 97, 102].flatMap((n, i) => { const h = f1(n / 128 * 300), x = 120 + i * 52; return [{ t: 'rect', x, y: f1(450 - h), w: 36, h, col: 'gold', fill: 'rgba(232,189,98,.55)', at: f3(2 + i * .22) }, { t: 'text', x: x + 18, y: 424, s: '' + n, al: 'c', px: 18, at: f3(2.1 + i * .22) }]; }), { t: 'line', x1: 110, y1: 450, x2: 634, y2: 450, col: 'axis', w: 2, at: 0 },
            { t: 'rect', x: 104, y: f1(450 - 110 / 128 * 300), w: 532, h: f1(20 / 128 * 300), col: 'rose', fill: 'rgba(246,165,138,.16)', at: 5 }, { t: 'text', x: 648, y: f1(450 - 100 / 128 * 300), s: '$100\\pm10$', px: 22, col: 'rose', at: 5 }, { t: 'text', x: 800, y: 330, s: '$N\\pm\\sqrt N$', al: 'c', px: 32, col: 'gold', at: 6 }, { t: 'text', x: 800, y: 410, s: '$\\dfrac{\\Delta N}N = \\dfrac1{\\sqrt N}$', al: 'c', px: 24, at: 7 }, { t: 'text', x: 370, y: 494, s: 'counts in 10 s, ten times over', al: 'c', px: 18, col: 'dim', at: 2 } ] },
        { k: 'calc', h: 'A weak source', q: 'In $10$ minutes a counter gives $1480$ with a source and $620$ without. Find the count rate of the source, with its uncertainty.',
          qn: 'In ten minutes, a counter gives one thousand four hundred and eighty with the source, and six hundred and twenty without. What is the count rate of the source, and how sure are you?',
          fig: [ { t: 'chart', x: 610, y: 180, w: 300, h: 240, vals: [1480, 620], labels: ['with', 'without'], cols: ['gold', 'dim'], max: 1700 } ],
          steps: [
            { s: '$1480-620 = 860$ in $600\\,\\text{s}$', why: 'take the background off', n: 'Take the background off. Eight hundred and sixty, in six hundred seconds.' },
            { s: 'Errors: $\\sqrt{1480}$ and $\\sqrt{620}$', why: 'each count has its own', n: 'Each count has its own error, and both of them matter.' },
            { s: '$\\Delta = \\sqrt{1480+620} = 46$', why: 'add squares: the square of $\\sqrt N$ is $N$', n: 'They are independent, so add squares. And the square of root N is just N. So it is the root of the sum: forty six.' },
            { s: '$1.43\\pm0.08\\,\\text{s}^{-1}$', why: 'divide both by $600$', n: 'Divide by the time. One point four three, give or take nought point nought eight. The counts subtract. The errors never do.' } ] },
        { k: 'q', q: 'A count of $400$ is good to $5\\%$. How many times as long must you count to reach $1\\%$?',
          qn: 'A count of four hundred is good to five per cent. How many times as long must you count, to get to one per cent?',
          o: ['$5$', '$20$', '$100$', '$25$'], c: 3, a: '$25$ times: $N = 10\\,000$',
          w: ['$1/\\sqrt N$ five times smaller', '$N$ must be $5^2$ times larger', 'Precision is expensive'],
          an: 'Twenty five times. Five times better means twenty five times the counts. That is why the last decimal place is always the expensive one.' } ] },

      { t: 'Let the intercept work', sub: 'Straight lines with a secret', s: [
        { k: 'draw', h: 'Where is the source?',
          n: "A gamma source is sealed somewhere inside this holder. You can't see it. You move a detector, and write down the distance from the front, d. Inverse square, you think. Five times further should give twenty five times less. You get only fifteen or sixteen. Is the law broken? No. Your distance is wrong, by the same hidden bit every time. Call it d nought.",
          items: [
            { t: 'rect', x: 110, y: 230, w: 130, h: 120, col: 'dim', fill: 'rgba(228,238,178,.1)', at: 0 }, { t: 'text', x: 175, y: 208, s: 'holder', al: 'c', px: 19, col: 'dim', at: 0 }, { t: 'circle', x: 184, y: 290, r: 9, fill: 'rose', col: 'rose', at: 1, until: 1.8 }, { t: 'text', x: 184, y: 292, s: '?', al: 'c', px: 30, col: 'rose', at: 1.2, until: 7 },
            { t: 'line', x1: 240, y1: 180, x2: 240, y2: 420, col: 'dim', w: 2, dash: [5, 6], at: 2 }, { t: 'line', x1: '560+190*sin(0.8*t)', y1: 262, x2: '560+190*sin(0.8*t)', y2: 318, col: 'blue', w: 8, at: 2, dur: .1 }, { t: 'line', x1: '564+190*sin(0.8*t)', y1: 290, x2: '640+190*sin(0.8*t)', y2: 290, col: 'blue', w: 26, at: 2, dur: .1 }, { t: 'text', x: 600, y: 216, s: 'detector', al: 'c', px: 19, col: 'blue', at: 2 },
            { t: 'line', x1: 242, y1: 380, x2: '556+190*sin(0.8*t)', y2: 380, col: 'gold', w: 3, at: 2, dur: .1 }, { t: 'text', x: 340, y: 406, s: '$d$', al: 'c', px: 24, col: 'gold', at: 2 }, { t: 'line', x1: 184, y1: 380, x2: 238, y2: 380, col: 'rose', w: 4, at: 7 }, { t: 'text', x: 200, y: 406, s: '$d_0$', al: 'c', px: 24, col: 'rose', at: 7 }, { t: 'circle', x: 184, y: 290, r: 9, fill: 'rose', col: 'rose', at: 7 },
            { t: 'text', x: 520, y: 474, s: '$C = \\dfrac k{(d+d_0)^2}$', al: 'c', px: 26, at: 7.4 } ] },
        { k: 'calc', h: 'The line that points at it', q: 'The corrected rate is $C = k/(d+d_0)^2$. With $d$ in cm, $1/\\sqrt C$ (in $10^{-3}\\,\\text{s}^{1/2}$) is $27.6$ at $d = 5$ and $109.1$ at $d = 25$, and the points between lie on the line. Find $d_0$.',
          qn: 'The rate is k over d plus d nought, squared. One over root C comes out as a straight line. You have two points on it. Where is the source?',
          fig: [ { t: 'graph', x: 620, y: 170, w: 290, h: 270, xr: [-5, 28], yr: [0, 125], fns: [{ f: '4.078*x+7.44', a: 0, b: 27, col: 'lime' }], pts: D.map((d, i) => ({ x: d, y: R[i], col: 'gold' })), xt: [[10, '10'], [20, '20']], yt: [[50, ''], [100, '']] }, { t: 'text', x: 680, y: 150, s: '$1/\\sqrt C$', px: 18, col: 'dim' }, { t: 'text', x: 912, y: 478, s: '$d$ / cm', al: 'r', px: 18, col: 'dim' }, { t: 'line', x1: 664, y1: 424, x2: 648, y2: 440, col: 'rose', w: 3, step: 2 }, { t: 'circle', x: 648, y: 440, r: 7, fill: 'rose', col: 'rose', step: 2 }, { t: 'text', x: 640, y: 466, s: '$-d_0$', al: 'c', px: 19, col: 'rose', step: 2 } ],
          steps: [
            { s: '$\\dfrac1{\\sqrt C} = \\dfrac{d}{\\sqrt k}+\\dfrac{d_0}{\\sqrt k}$', why: 'turn it over, take the root: $Y = mX+c$', n: 'Turn it over, and take the root. Now it says Y equals m X plus c. The secret has gone into the intercept.' },
            { s: 'Gradient $\\dfrac{109.1-27.6}{20} = 4.08$', why: 'two points far apart', n: 'The gradient, from two points far apart: four point nought eight.' },
            { s: '$c = 27.6-5(4.08) = 7.2$, $d_0 = c/m = 1.8\\,\\text{cm}$', why: 'the same factor $1/\\sqrt k$ cancels', n: 'The intercept is seven point two. Divide by the gradient, and the source is one point eight centimetres in. Follow the line back to zero, and it points straight at it.' } ] },
        { k: 'tip', warn: true, h: 'Do not force it through zero', wrong: 'The theory says the line goes through the origin, so draw it there.',
          p: 'Draw the line the points ask for. If it misses the origin, something is hiding: a length, a mass, a zero error. That is a result.', strikeAt: 1,
          n: "The theory says it goes through the origin, so draw it through the origin? No! You'd throw away the best clue you have. Draw what the points say. If the line misses zero, find out why." } ] },

      { t: 'The worst line you would accept', sub: 'An error for a gradient', s: [
        { k: 'draw', h: 'How far can it swing?',
          n: "A tired old cell. Voltage against current, with an error bar on each point. Here's the best line. As many points above as below. But it isn't the only one that fits. Swing it. It can go steeper, until it just leaves the bars. It can go flatter, the same way. Those two are the worst lines you'd accept. Half of the difference between their gradients is your uncertainty. So the resistance inside is nought point six, give or take nought point nought five ohms.",
          items: [
            { t: 'arrow', x1: 120, y1: 470, x2: 640, y2: 470, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 120, y1: 470, x2: 120, y2: 120, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 136, y: 122, s: '$V$ / V', px: 18, col: 'dim', at: 1 }, { t: 'text', x: 640, y: 496, s: '$I$ / A', al: 'r', px: 18, col: 'dim', at: 1 }, ...[1, 1.2, 1.4].map(v => ({ t: 'text', x: 108, y: CY(v), s: `$${v.toFixed(1)}$`, al: 'r', px: 17, col: 'dim', at: 1 })), ...bars(1),
            { t: 'line', x1: 120, y1: f1(CY(1.538)), x2: f1(CX(1.1)), y2: f1(CY(.878)), col: 'lime', w: 3, at: 2, until: 5, dim: true },
            { t: 'line', x1: 120, y1: `${f1(CY(1.178))}-252*${sw}`, x2: f1(CX(1.1)), y2: `${f1(CY(1.178))}+210*${sw}`, col: 'rose', w: 3, at: 5, dur: .1 },
            { t: 'text', x: 780, y: 170, s: 'steepest: $-0.65$', al: 'c', px: 22, col: 'rose', at: 6 }, { t: 'text', x: 780, y: 212, s: 'flattest: $-0.55$', al: 'c', px: 22, col: 'rose', at: 7 }, { t: 'text', x: 780, y: 300, s: '$\\Delta m = \\dfrac{m_{\\max}-m_{\\min}}2$', al: 'c', px: 22, at: 9 }, { t: 'text', x: 780, y: 396, s: '$r = 0.60\\pm0.05\\,\\Omega$', al: 'c', px: 24, col: 'lime', at: 10 } ] },
        { k: 'q', q: 'A voltmeter always shows $0.10\\,\\text{V}$ too much. Which result for a resistor is not spoiled?',
          qn: 'Your voltmeter always shows a tenth of a volt too much. Which of these results is not spoiled?',
          o: ['the gradient of $V$ against $I$', '$V/I$ from one reading', 'the mean of ten values of $V/I$', '$V^2/R$ for the power'], c: 0, a: 'The gradient',
          fig: [ { t: 'graph', x: 610, y: 190, w: 290, h: 230, xr: [0, 1.1], yr: [0, 1.3], fns: [{ f: 'x', col: 'lime' }, { f: 'x+0.15', col: 'rose', dash: [7, 6] }] }, { t: 'text', x: 622, y: 166, s: '$V$', px: 18, col: 'dim' }, { t: 'text', x: 906, y: 444, s: '$I$', al: 'r', px: 18, col: 'dim' } ],
          w: ['A constant shift lifts the whole line', 'The slope does not change', 'Averaging ten shifted values keeps the shift'],
          an: 'The gradient. A constant shift lifts the whole line, and leaves its slope alone. That is the real reason we draw graphs. Averaging would just give you a very precise wrong answer.' } ] },

      { t: 'From a marble to a meteor', sub: 'Power laws', s: [
        { k: 'draw', h: 'Drop a ball in the sand',
          n: "Drop a steel ball into sand, and measure the crater. Then hit it with four times the energy, and four times again, and again. The widths are two point nine centimetres, four point one, five point seven, eight point two. What's the law? Look at the factors. Each time, the energy goes up four times, and the width goes up by about one point four. Equal factors give equal factors. That's a power law. And four to the power of a quarter is one point four.",
          items: [
            { t: 'path', pts: ground, close: true, fill: 'rgba(232,189,98,.3)', col: 'gold', w: 3, at: 0, dur: 1.6 }, ...KX.map((x, i) => ({ t: 'mover', x, y: `${130 + (3 - i) * 26}+${f1(SAND + KW[i] * .2 - 130 - (3 - i) * 26)}*${upto(`(${loop(2.6)}/${f3(.9 - .08 * i)})`, 1)}^2`, r: 8 + i * 2, col: 'ink', at: i ? 1 : 0 })),
            ...KX.map((x, i) => ({ t: 'text', x, y: 466, s: `$${[.01, .04, .16, .64][i]}\\,\\text{J}$`, al: 'c', px: 20, col: 'blue', at: i ? 1 : .5 })), ...KX.map((x, i) => ({ t: 'text', x, y: 500, s: `$${[2.9, 4.1, 5.7, 8.2][i].toFixed(1)}\\,\\text{cm}$`, al: 'c', px: 20, col: 'gold', at: 2 + i * .25 })), { t: 'text', x: 480, y: 128, s: 'energy $\\times4$, width $\\times1.4$', al: 'c', px: 24, col: 'lime', at: 5 } ] },
        { k: 'draw', h: 'Keep following the line',
          n: "Put both on logarithmic scales, and a power law becomes a straight line, with the power as its gradient. Here are our four marbles, down in the corner. The gradient's a quarter. Now keep going. Up, and up, to four times ten to the sixteen joules. That's the meteor that hit Arizona. The line says one point three kilometres. The real crater is one point two. From a marble!",
          items: [
            { t: 'arrow', x1: 150, y1: 460, x2: 850, y2: 460, col: 'axis', w: 2, at: 0 }, { t: 'arrow', x1: 150, y1: 460, x2: 150, y2: 130, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 166, y: 128, s: 'width', px: 18, col: 'dim', at: 0 }, { t: 'text', x: 850, y: 510, s: 'energy', al: 'r', px: 18, col: 'dim', at: 0 },
            ...[[0, '1\\,\\text{J}'], [5, '10^5'], [10, '10^{10}'], [15, '10^{15}']].map(([e, s]) => ({ t: 'text', x: 220 + e * 33, y: 482, s: `$${s}$`, al: 'c', px: 17, col: 'dim', at: 0 })), ...[[-1, '10\\,\\text{cm}'], [0, '1\\,\\text{m}'], [1, '10\\,\\text{m}'], [2, '100\\,\\text{m}'], [3, '1\\,\\text{km}']].map(([e, s]) => ({ t: 'text', x: 140, y: 352 - e * 66, s: `$${s}$`, al: 'r', px: 17, col: 'dim', at: 0 })),
            ...[.01, .04, .16, .64].map((e, i) => ({ t: 'circle', x: f1(220 + 33 * Math.log10(e)), y: f1(352 - 66 * Math.log10([.029, .041, .057, .082][i])), r: 5, fill: 'gold', col: 'gold', at: 1 })), { t: 'text', x: 268, y: 428, s: 'our marbles', px: 19, col: 'gold', at: 1 }, { t: 'line', x1: 154, y1: f1(352 - 66 * (-2 * .25 - 1.041)), x2: 226, y2: f1(352 - 66 * (.18 * .25 - 1.041)), col: 'lime', w: 3, at: 2 }, { t: 'text', x: 262, y: 300, s: 'gradient $\\tfrac14$', px: 22, col: 'lime', at: 2, until: 7 },
            { t: 'line', x1: 226, y1: f1(352 - 66 * (.18 * .25 - 1.041)), x2: f1(220 + 33 * 16.6), y2: f1(352 - 66 * (16.6 * .25 - 1.041)), col: 'lime', w: 2.6, dash: [8, 7], at: 3, dur: 4 }, { t: 'circle', x: f1(220 + 33 * 16.6), y: f1(352 - 66 * Math.log10(1200)), r: 10, fill: 'rose', col: 'rose', at: 5 }, { t: 'text', x: f1(220 + 33 * 16.6 - 20), y: 134, s: 'Arizona: $1.2\\,\\text{km}$', al: 'r', px: 22, col: 'rose', at: 7 } ] },
        { k: 'tip', oly: true, h: 'When may you follow a line that far?', p: 'Only with a reason. Here: a hole of size $D$ means sand of mass $\\rho D^3$ lifted by about $D$. So $E\\sim\\rho gD^4$ and $D\\propto E^{1/4}$, as long as weight is what must be beaten. If breaking rock cost more, $D\\propto E^{1/3}$.',
          n: "But why should that work? To make a hole, you lift the sand out. Its mass goes as D cubed, and you lift it by about D. So the energy goes as D to the fourth. And the same is true for a meteor. Without a reason like that, a line outside your data is just a wish." },
        { k: 'q', q: 'In equal steps of $x$, a quantity $y$ goes $80$, $60$, $45$, $33.8$. Which plot is straight?',
          qn: 'Now a different one. In equal steps of x, y goes eighty, sixty, forty five, and about thirty four. Which plot is straight?',
          o: ['$y$ against $x$', '$\\ln y$ against $x$', '$\\log y$ against $\\log x$', '$y$ against $1/x$'], c: 1, a: '$\\ln y$ against $x$',
          fig: [ { t: 'chart', x: 610, y: 180, w: 300, h: 240, vals: [80, 60, 45, 33.8], labels: ['0', '1', '2', '3'], col: 'gold', max: 92, dp: 0 } ],
          w: ['Each step multiplies by $\\tfrac34$', 'Equal steps, equal factors: exponential', 'Equal factors, equal factors: power law'],
          an: 'Log of y, against plain x. Each step multiplies by three quarters. Equal steps and equal factors: that is an exponential. A power law needs equal factors on both sides.' } ] },

      { t: 'What is left over', sub: 'Catch a law that lies', s: [
        { k: 'draw', h: 'It looks straight. It is not.',
          n: "A light ball falls. Distance against time squared should be a straight line, and look, it is. The gradient gives you g, and you get eight point nine. Ten per cent low. So what's wrong? Take away the line, and stretch what's left. There. Low, then high, then low again. Scatter would jump about. This is a bow. The law itself is bending, because the air's holding the ball back. More readings would only have made you surer of the wrong g.",
          items: [
            { t: 'arrow', x1: 130, y1: 466, x2: 740, y2: 466, col: 'axis', w: 2, at: 0, until: 5 }, { t: 'arrow', x1: 130, y1: 466, x2: 130, y2: 126, col: 'axis', w: 2, at: 0 }, { t: 'text', x: 146, y: 126, s: '$s$ / m', px: 18, col: 'dim', at: 1, until: 5 }, { t: 'text', x: 744, y: 492, s: '$t^2$ / s$^2$', al: 'r', px: 18, col: 'dim', at: 1 },
            { t: 'line', x1: 130, y1: f1(460 - 65 * .066), x2: 712, y2: f1(460 - 65 * (4.434 * 1.04 + .066)), col: 'lime', w: 3, at: 1.4, until: 5 }, ...T.map((t, i) => ({ t: 'circle', x: f1(TX(t)), y: f1(460 - 65 * S[i]), r: 6, fill: 'gold', col: 'gold', at: 1, until: 5 })),
            { t: 'line', x1: 130, y1: `${f1(460 - 65 * .066)}+(${f1(310 - 460 + 65 * .066)})*${go}`, x2: 712, y2: `${f1(460 - 65 * (4.434 * 1.04 + .066))}+(${f1(310 - 460 + 65 * (4.434 * 1.04 + .066))})*${go}`, col: 'lime', w: 3, at: 5, dur: .05 }, ...T.map((t, i) => ({ t: 'circle', x: f1(TX(t)), y: `${f1(460 - 65 * S[i])}+(${f1(310 - 22 * E[i] - 460 + 65 * S[i])})*${go}`, r: 6, fill: 'gold', col: 'gold', at: 5, dur: .05 })),
            { t: 'text', x: 146, y: 130, s: 'reading $-$ line: $\\pm5$ cm', px: 20, col: 'rose', at: 6 }, { t: 'text', x: 840, y: 200, s: '$g = 8.9$ ?', al: 'c', px: 26, col: 'red', at: 2 }, { t: 'text', x: 840, y: 300, s: 'a bow:', al: 'c', px: 22, at: 9 }, { t: 'text', x: 840, y: 334, s: 'the law bends', al: 'c', px: 22, at: 10 } ] },
        { k: 'q', q: 'Residuals jump up and down with no pattern, by about one error bar. So',
          qn: 'In another graph, what is left over jumps up and down with no pattern, by about the size of the error bars. What does that mean?',
          o: ['the law is wrong', 'there is a zero error', 'the gradient is zero', 'the law fits the data'], c: 3, a: 'The law fits',
          fig: [ { t: 'line', x1: 600, y1: 310, x2: 910, y2: 310, col: 'lime', w: 3 }, ...[[620, 12], [655, -18], [690, 20], [725, -6], [760, -22], [795, 14], [830, 6], [865, -16], [895, 18]].flatMap(([x, d]) => [{ t: 'line', x1: x, y1: 310 - d - 20, x2: x, y2: 310 - d + 20, col: 'gold', w: 2 }, { t: 'circle', x, y: 310 - d, r: 5, fill: 'gold', col: 'gold' }]) ],
          w: ['No pattern: nothing is left to explain', 'The size of the scatter is your real uncertainty', 'A zero error would not show here: the line has already moved with it'],
          an: 'The law fits. There is nothing left to explain, and the scatter tells you your real uncertainty. But careful. A constant zero error would not show up here, because the line would have moved with it.' } ] },

      { t: 'A graph you have never seen', sub: 'And how to collect the marks', s: [
        { k: 'draw', h: 'Ask the two ends',
          n: "In Round two you'll meet a graph you've never seen. Don't panic. Ask its two ends. This is a cup of water on a fifty watt heater. At the very start, it's as cold as the room, so nothing's lost. The gradient there is the power over m c. Right at the end it's flat. Now everything you put in leaks out: fifty watts for sixty kelvin. Two answers from one curve. The bend in the middle only says that both are going on.",
          items: [
            { t: 'graph', x: 120, y: 140, w: 560, h: 320, xr: [0, 5300], yr: [0, 70], fns: [{ f: '60*(1-exp(-x/1260))', col: 'gold', w: 4 }], trace: { x: `5000*(${loop(7)}/7)` }, xt: [[1260, '1260'], [2500, '2500'], [3750, '3750']], yt: [[20, '20'], [40, '40'], [60, '60']], at: 3, dur: 2 }, { t: 'text', x: 136, y: 120, s: 'above the room / K', px: 18, col: 'dim', at: 3 }, { t: 'text', x: 690, y: 502, s: 'time / s', al: 'r', px: 18, col: 'dim', at: 3 },
            { t: 'line', x1: 120, y1: 460, x2: f1(120 + 560 * 1260 / 5300), y2: f1(460 - 320 * 60 / 70), col: 'rose', w: 3, dash: [7, 6], at: 4 }, { t: 'text', x: 822, y: 210, s: 'start: $\\dfrac P{mc}$', al: 'c', px: 24, col: 'rose', at: 5 }, { t: 'line', x1: 120, y1: f1(460 - 320 * 60 / 70), x2: 680, y2: f1(460 - 320 * 60 / 70), col: 'blue', w: 2.4, dash: [7, 6], at: 6 }, { t: 'text', x: 822, y: 320, s: 'end: $P$ = loss', al: 'c', px: 24, col: 'blue', at: 7 }, { t: 'text', x: 822, y: 388, s: '$\\dfrac{50}{60} = 0.83\\,\\text{W K}^{-1}$', al: 'c', px: 20, col: 'blue', at: 7.5 } ] },
        { k: 'tip', h: 'Round 2: the cheapest marks there are', p: '1. Axes: quantity and unit. 2. Scales that fill the page. 3. Mark the two points you use for the gradient, far apart, on the line. 4. Value, uncertainty, unit: $0.60\\pm0.05\\,\\Omega$, one figure in the error.',
          n: "Graph marks are the cheapest in the paper. Label each axis with its unit. Fill the page. Show which two points you used, on the line, far apart. And finish with a value, an uncertainty, and a unit. Not six decimal places. Nobody believes them." },
        { k: 'xq', ctx: 'A tube closed at one end is loudest when $L+c = \\dfrac v{4f}$, where $c$ is a small unknown length. Results: $f$ = $300$, $400$, $500$, $600$, $700\\,\\text{Hz}$ and $L$ = $27.5$, $20.3$, $16.1$, $13.2$, $11.2\\,\\text{cm}$.',
          ctxn: "In the style of Round two. A tube closed at one end is loudest when its length, plus a small unknown c, is v over four f. Five notes were tried, and the best lengths are on the board.",
          fig: [ { t: 'line', x1: 620, y1: 410, x2: 880, y2: 410, col: 'ink', w: 4 }, { t: 'line', x1: 620, y1: 470, x2: 880, y2: 470, col: 'ink', w: 4 }, { t: 'line', x1: 620, y1: 410, x2: 620, y2: 470, col: 'ink', w: 4 }, ...Array.from({ length: 7 }, (_, i) => { const u = (i + 1) / 7.3; return { t: 'mover', x: `${f1(620 + 262 * u)}+${f1(22 * Math.sin(u * PI / 2))}*sin(4*t)`, y: 440, r: 5, col: 'gold' }; }), { t: 'brace', x1: 620, y1: 496, x2: 880, y2: 496 }, { t: 'text', x: 750, y: 516, s: '$L$', al: 'c', px: 19 } ],
          parts: [
            { q: 'What should be plotted to find $v$ without knowing $c$?', qn: 'What would you plot, to find v without knowing c?', m: 2,
              a: ['M1 $L = \\dfrac v4\\cdot\\dfrac1f-c$', 'A1 $L$ against $1/f$: gradient $v/4$'],
              an: 'Make L the subject. Then L against one over f is a straight line, and its gradient is a quarter of v. The unknown c goes into the intercept.' },
            { q: 'Find $v$. The first and last points lie on the line.', qn: 'Find v. You may use the first and last points.', m: 3,
              a: ['M1 $1/f$: $3.33\\times10^{-3}$ and $1.43\\times10^{-3}\\,\\text{s}$', 'M1 gradient $= \\dfrac{0.275-0.112}{1.905\\times10^{-3}} = 85.6$', 'A1 $v = 342\\,\\text{m s}^{-1}$'],
              an: 'Work out one over f for both, then the change in L over the change in one over f. Eighty five point six. Times four: three hundred and forty two metres per second.' },
            { q: 'Find $c$.', qn: 'Find c.', m: 2,
              a: ['M1 $c = 85.6\\times3.33\\times10^{-3}-0.275$', 'A1 $c\\approx1.0\\,\\text{cm}$'],
              an: 'Put one point back in. C is about one centimetre. The wave leans out of the end of the tube.' },
            { q: 'A student uses only $300\\,\\text{Hz}$ and $v = 4fL$. What goes wrong?', qn: 'A student uses only the first note, and leaves c out. What goes wrong?', m: 2,
              a: ['B1 $v = 330\\,\\text{m s}^{-1}$: too small', 'B1 systematic: repeating will not help'],
              an: 'You get three hundred and thirty. Too small, and it will be too small every time. Repeating it will not help. A graph does.' } ] },
        { k: 'sum', p: ['Random: average. Systematic: hunt', 'Improve the largest term only', 'Count $N$: error $\\sqrt N$', 'Hidden shifts go into the intercept', 'Power law: straight on log scales, gradient $n$', 'Look at the residuals: a pattern means a wrong law'],
          n: "So what beat the speed of light? Fifteen thousand events, all agreeing, all shifted by the same loose plug. They did the right thing, by the way. They said: this is what we see, please help us find what's wrong. That's what an uncertainty is. It isn't an apology. It's you being honest about how well you know." } ] },
    ],
  });
})();
