// Machine Learning, topic 2: Saying which kind. Long board lesson (format: beyond/FORMAT.md §7).
// Colours: yes and spam rose, no and good mail green, the score and the model gold, the new point blue, weights violet.
(function () {
  const E1 = Math.exp, S = z => 1 / (1 + E1(-z));
  const box = (x, y, w, h, xr, yr) => ({ x, y, w, h, xr, yr, X: u => x + (u - xr[0]) / (xr[1] - xr[0]) * w, Y: v => y + h - (v - yr[0]) / (yr[1] - yr[0]) * h });
  const plot = (B, o) => Object.assign({ t: 'graph', x: B.x, y: B.y, w: B.w, h: B.h, xr: B.xr, yr: B.yr, fns: [] }, o);
  const dot = (B, x, y, col, at, r) => ({ t: 'circle', x: B.X(x), y: B.Y(y), r: r || 9, col, fill: col, at });
  const txt = (x, y, s, col, at, o) => Object.assign({ t: 'text', x, y, s, col, at, al: 'c' }, o);
  const pill = (x, y, w, s, col, at) => [{ t: 'boxes', list: [{ x, y, w, h: 46, s, col, px: 20 }], at }];
  const envelope = (x, y, s, at) => ({ t: 'art', x, y, s, at, paths: [{ d: 'M0 0 H260 V170 H0 Z', fill: '#17372f', col: 'ink', w: 2.6 }, { d: 'M0 0 L130 96 L260 0', col: 'ink', w: 2.6 }] });

  // hours and passes: seven failed, seven passed
  const FAIL = [0.5, 1, 1.5, 2, 2.5, 3.5, 4.5], PASS = [3, 4, 5, 5.5, 6.5, 7.5, 9];
  const A = box(120, 125, 740, 350, [0, 12], [-0.4, 1.6]);
  const E = box(120, 130, 600, 350, [0, 1.05], [0, 6]);
  const K = box(590, 150, 320, 250, [0, 10], [0, 1.15]);
  const D = box(590, 140, 330, 280, [-2, 3], [0, 1.15]);
  const N = box(110, 115, 385, 385, [0, 5.5], [0, 5.5]);                       // the neighbours: one unit is the same both ways
  const U = N.w / 5.5;
  // three valleys: the loss w squared, one step every 0.9 s, starting again after six
  const valley = (cx, r, w0, col, at, lab, name) => {
    const X = w => cx + w * 58, Y = w => 440 - w * w * 46, n = 'floor(t/0.9)-7*floor(t/6.3)', sg = r < 0 ? '*cos(3.14159265*(' + n + '))' : '', W = `${w0}*${Math.abs(r)}^(${n})${sg}`;
    const pts = Array.from({ length: 41 }, (_, i) => { const w = -2.4 + i * 0.12; return [X(w), Y(w)]; }), zig = Array.from({ length: 7 }, (_, i) => { const w = w0 * Math.pow(r, i); return [X(w), Y(w)]; });
    return [{ t: 'path', pts, col: 'dim', w: 3, at: 1.5 }, { t: 'path', pts: zig, col, w: 1.8, dash: [5, 5], at, dur: 3 }, { t: 'circle', x: `${cx}+58*(${W})`, y: `440-46*(${W})^2`, r: 10, col, fill: col, at },
      txt(cx, 482, lab, col, at, { px: 21 }), txt(cx, 514, name, col, at, { px: 18 })];
  };
  // two clouds of points and the line that parts them
  const YES = [[610, 190], [690, 160], [740, 240], [780, 400], [790, 180], [810, 290], [720, 330]], NO = [[240, 400], [320, 450], [380, 380], [190, 320], [300, 340], [420, 460], [250, 480]];
  const TH = '(0.906+0.9*exp(-0.5*t)*sin(1.3*t))', CX = '(500+70*exp(-0.5*t)*sin(1.6*t))';
  // a unit cube seen from the front and a little above
  const Q = (a, b, c) => [610 + 190 * a + 85 * b, 460 - 62 * b - 190 * c];
  const seg = (p, q, at, o) => Object.assign({ t: 'line', x1: p[0], y1: p[1], x2: q[0], y2: q[1], col: 'dim', w: 1.8, at }, o);
  const big = (p, col, at) => ({ t: 'circle', x: p[0], y: p[1], r: 12, col, fill: col, at });
  // ten mails: a mail slides from its place in the pile to its group
  const MAIL = [1, 1, 1, 1, 1, 0, 0, 0, 0, 0];
  const slide = (from, to, at, until, col) => ({ t: 'circle', x: `${to[0]}+(${from[0] - to[0]})*exp(-2.6*t)`, y: `${to[1]}+(${from[1] - to[1]})*exp(-2.6*t)`, r: 13, col, fill: col, at, until });
  const PILE = MAIL.map((_, i) => [300 + 40 * i, 135]);
  const G1 = [[150, 400], [200, 400], [250, 400], [300, 400], [580, 400], [630, 400], [680, 400], [730, 400], [780, 400], [830, 400]];
  const G2 = [[130, 400], [180, 400], [620, 400], [670, 400], [720, 400], [230, 400], [280, 400], [330, 400], [770, 400], [820, 400]];
  const C = m => m ? 'rose' : 'green';
  // spam against good: a bar whose border moves from one share to the next
  const share = (y, from, to, at, name) => [
    { t: 'line', x1: 355, y1: y, x2: 805, y2: y, col: 'green', w: 50, at, dur: 0.3 }, { t: 'line', x1: 355, y1: y, x2: `${305 + 500 * to}+${500 * (Math.max(from, 0.1) - to)}*exp(-2.2*t)`, y2: y, col: 'rose', w: 50, at, dur: 0.3 },
    txt(312, y, name, 'ink', at, { al: 'r', px: 20 })];
  // adding up evidence on a line of log-odds
  const H = box(110, 0, 740, 1, [-3, 3], [0, 1]);

  BVL.add('ml-t2', {
    title: 'Saying which kind',
    intro: 'Spam or good, pass or fail, flu or not. Four machines that decide, each one worked by hand: a score squeezed into a probability, a vote of neighbours, a chain of questions, and Bayes.',
    chapters: [
      { t: 'The free meeting', sub: 'Two words that disagree', s: [
        { k: 'draw', h: 'Spam, or not?',
          n: "An email arrives, and two of its words matter: free, and meeting. Free is ten times as common in spam as in good mail. Meeting is ten times as common in good mail as in spam. So the two words pull in opposite directions, exactly as hard. Is it spam? There is a best answer, and it isn't a coin toss.",
          items: [
            envelope(90, 160, 1.15, 0), txt(240, 325, 'a free meeting', 'gold2', 0.4, { px: 24 }),
            txt(440, 112, 'free', 'gold2', 1, { al: 'l', px: 24 }),
            { t: 'rect', x: 640, y: 130, w: 250, h: 20, col: 'rose', fill: 'rose', at: 1 }, { t: 'rect', x: 640, y: 162, w: 25, h: 20, col: 'green', fill: 'green', at: 1.5 },
            txt(628, 140, 'spam', 'rose', 1, { al: 'r', px: 17 }), txt(628, 172, 'good', 'green', 1.5, { al: 'r', px: 17 }), txt(905, 140, '50%', 'rose', 1, { al: 'l', px: 17 }), txt(680, 172, '5%', 'green', 1.5, { al: 'l', px: 17 }),
            txt(440, 228, 'meeting', 'gold2', 2, { al: 'l', px: 24 }),
            { t: 'rect', x: 640, y: 250, w: 10, h: 20, col: 'rose', fill: 'rose', at: 2.5 }, { t: 'rect', x: 640, y: 282, w: 100, h: 20, col: 'green', fill: 'green', at: 2 },
            txt(628, 260, 'spam', 'rose', 2, { al: 'r', px: 17 }), txt(628, 292, 'good', 'green', 2, { al: 'r', px: 17 }), txt(664, 260, '2%', 'rose', 2.5, { al: 'l', px: 17 }), txt(755, 292, '20%', 'green', 2, { al: 'l', px: 17 }),
            { t: 'line', x1: 170, y1: 445, x2: 790, y2: 445, col: 'dim', w: 4, at: 3 }, { t: 'line', x1: 480, y1: 422, x2: 480, y2: 468, col: 'ink', w: 2, at: 3 },
            { t: 'circle', x: '480+150*exp(-0.22*t)*sin(2.2*t)', y: 445, r: 15, col: 'gold', fill: 'gold', at: 3 },
            { t: 'arrow', x1: 440, y1: 490, x2: 250, y2: 490, col: 'rose', at: 3 }, { t: 'arrow', x1: 520, y1: 490, x2: 710, y2: 490, col: 'green', at: 3 },
            txt(345, 515, 'free pulls to spam', 'rose', 3.2, { px: 18 }), txt(615, 515, 'meeting pulls to good', 'green', 3.2, { px: 18 })] },
        { k: 'pts', h: 'Four machines that can answer', p: ['Add up the evidence, then squeeze it: logistic regression', 'Take a vote of the nearest neighbours', 'Ask the right questions in the right order: a tree', 'Count, then multiply: naive Bayes'],
          n: "Four machines can answer it, and you'll work each one by hand. We start with the one that sits inside every neural network." },
      ] },

      { t: 'A score, then a probability', sub: 'Logistic regression', s: [
        { k: 'draw', h: 'Hours of study, pass or fail',
          n: 'Here are fourteen students. Hours of study go along, and a pass counts as one, a fail as nothing. Fit the best straight line, and it promises a hundred and forty one percent to anyone who studies for ten hours. With none at all, minus eleven. Bend the line into an S. Now every answer lies between zero and one, so it can be a probability.',
          items: [
            plot(A, { xt: [6, 8, 10], at: 0, dur: 0.8 }), txt(868, 460, 'hours', 'dim', 0.2, { px: 17, al: 'r' }), txt(96, A.Y(1), 'pass', 'rose', 1, { al: 'r', px: 19 }), txt(106, A.Y(0), 'fail', 'green', 1, { al: 'r', px: 19 }),
            { t: 'line', x1: A.X(0), y1: A.Y(1), x2: A.X(12), y2: A.Y(1), col: 'dim', dash: [5, 6], w: 1.6, at: 1 },
            ...FAIL.map((h, i) => dot(A, h, 0, 'green', 0.2 + i * 0.08)), ...PASS.map((h, i) => dot(A, h, 1, 'rose', 0.8 + i * 0.1)),
            { t: 'line', x1: A.X(0), y1: A.Y(-0.1098), x2: A.X(11), y2: A.Y(1.5671), col: 'blue', w: 3, at: 2, until: 4, dim: true },
            dot(A, 10, 1.4146, 'blue', 2.6), txt(A.X(10) - 18, A.Y(1.4146) - 12, '141%', 'blue', 2.6, { al: 'r', px: 22 }),
            dot(A, 0, -0.1098, 'blue', 3.3, 7), txt(A.X(0) + 18, A.Y(-0.1098) + 26, '−11%', 'blue', 3.3, { al: 'l', px: 20 }),
            plot(A, { xt: [], fns: [{ f: '1/(1+exp(3-0.8*x))', col: 'gold', w: 4 }], trace: { x: '6+5.6*sin(0.7*t-1.5)' }, at: 4, dur: 1.6 })] },
        { k: 'eq', h: 'Squeeze the score', lines: ['z = wx + b', 'p = \\sigma(z) = \\dfrac{1}{1+e^{-z}}', '\\ln\\dfrac{p}{1-p} = z', 'x \\to x+1:\\quad \\text{odds} \\times e^{w}'], box: 1, at: [0, 1.5, 3.5, 5], note: 'Odds: the chance of yes divided by the chance of no.',
          n: "First make a score, z: w times x, plus b. It can be any number. Then squeeze it: one over, one plus e to the minus z. That squeeze is called sigma. Turn it round, and the score is the log of the odds. So one more unit of x adds w to the log-odds, and multiplies the odds by e to the w." },
        { k: 'calc', h: 'Hours and a pass', q: 'A model for passing is $z = 0.8h - 3$, with $h$ hours of study. Find the chance of a pass after 5 hours, the hours that give 50%, and what a sixth hour does.',
          qn: 'A model for passing says z is zero point eight times the hours, minus three. Find the chance of a pass after five hours, the hours that give fifty percent, and what a sixth hour does.',
          fig: [
            plot(K, { xt: [2, 4, 6, 8], yt: [[0.5, '0.5'], [1, '1']], fns: [{ f: '1/(1+exp(3-0.8*x))', col: 'gold', w: 3.6 }] }), txt(905, 438, 'hours $h$', 'dim', undefined, { al: 'r', px: 17 }), txt(600, 128, '$p$', 'dim', undefined, { al: 'l', px: 19 }),
            Object.assign(dot(K, 5, S(1), 'blue'), { step: 0 }), Object.assign(txt(K.X(5) + 14, K.Y(S(1)) + 12, '0.73', 'blue', undefined, { al: 'l', px: 18 }), { step: 0 }),
            Object.assign(dot(K, 3.75, 0.5, 'rose'), { step: 1 }), Object.assign(txt(K.X(3.75) + 14, K.Y(0.5) + 10, '3.75 h', 'rose', undefined, { al: 'l', px: 18 }), { step: 1 }),
            Object.assign(dot(K, 6, S(1.8), 'lime'), { step: 2 }), Object.assign(txt(K.X(6) - 12, K.Y(S(1.8)) - 12, '0.86', 'lime', undefined, { al: 'r', px: 18 }), { step: 2 })],
          steps: [
            { s: '$z = 0.8(5) - 3 = 1$, so $p = \\dfrac1{1+e^{-1}} = 0.73$', why: 'score first, then squeeze', n: 'The score after five hours is four minus three, one. Sigma of one is zero point seven three.' },
            { s: '$p = 0.5$ when $z = 0$: $h = \\dfrac{3}{0.8} = 3.75$', why: 'even odds have log zero', n: 'Fifty percent means even odds, so the score is zero. That happens at three and three quarter hours.' },
            { s: 'Odds $\\times\\, e^{0.8} = 2.23$, so $p$ goes $0.73 \\to 0.86$', why: 'not $0.73 + 0.8$', n: 'A sixth hour multiplies the odds by two point two three. The chance goes from zero point seven three to zero point eight six.' }] },
        { k: 'tip', warn: true, h: 'What a weight means', wrong: '$w = 0.8$: each hour adds 0.8 to the probability', p: 'Each hour adds $0.8$ to the log-odds. The change in $p$ is largest at $p = 0.5$, and tiny near 0 or 1.', strikeAt: 1,
          n: "Don't say each hour adds zero point eight to the probability. Two hours would take you past certain. It adds to the log-odds. The chance moves most at fifty fifty, and hardly at all when you're nearly sure." },
        { k: 'q', q: 'A model has $w = 0.7$. When $x$ grows by 2, the odds of a yes', qn: 'A model has a weight of zero point seven. When x grows by two, what happens to the odds of a yes?',
          o: ['grow by 1.4', 'are multiplied by 2.01', 'are multiplied by 4.06', 'are multiplied by 1.4'], c: 2, a: 'Multiplied by $e^{1.4} = 4.06$',
          w: ['Log-odds rise by $0.7 \\times 2 = 1.4$, so the odds are multiplied by $e^{1.4}$', '$2.01 = e^{0.7}$ is for one unit of $x$', 'The two answers with $1.4$ take the log-odds for the odds'],
          an: 'C. The log-odds rise by one point four, so the odds are multiplied by e to the one point four, about four. B is right for one unit only. A and D forget the logarithm.' },
      ] },

      { t: 'The price of being sure', sub: 'Cross-entropy', s: [
        { k: 'draw', h: 'It rained. Now they pay',
          n: 'It rained. Three forecasters had given rain ninety percent, fifty percent, and one percent. Charge each of them minus the log of the chance they gave to what really happened. The first pays zero point one. The second, zero point seven. The third pays four point six. Push that forecast down towards zero, and the bill grows without limit. So the cheapest policy is to say exactly what you believe.',
          items: [
            plot(E, { xt: [[0.5, '0.5'], [1, '1']], yt: [2, 4, 6], fns: [{ f: '-ln(x)', a: 0.0025, b: 1, col: 'gold', w: 3.6 }], at: 1.8, dur: 1.6 }),
            txt(150, 122, 'what you pay, $-\\ln p$', 'gold', 2, { al: 'l', px: 19 }), txt(690, 512, 'the chance $p$ you gave to rain', 'dim', 1, { al: 'r', px: 18 }),
            ...[[0.9, 0.105, 'blue', 3], [0.5, 0.693, 'lime', 4], [0.01, 4.605, 'rose', 5]].map(r => dot(E, r[0], r[1], r[2], r[3])),
            txt(800, 190, 'said 90%', 'blue', 1, { px: 20 }), txt(800, 218, 'pays 0.1', 'blue', 3, { px: 23 }),
            txt(800, 290, 'said 50%', 'lime', 1.3, { px: 20 }), txt(800, 318, 'pays 0.7', 'lime', 4, { px: 23 }),
            txt(800, 390, 'said 1%', 'rose', 1.6, { px: 20 }), txt(800, 418, 'pays 4.6', 'rose', 5, { px: 23 }),
            { t: 'circle', x: `${E.x}+${E.w / 1.05}*0.5*exp(-0.9*t)`, y: `${E.y + E.h}-${E.h / 6}*(0.6931+0.9*t)`, r: 9, col: 'gold2', fill: 'gold2', at: 6, until: 7 },
            txt(200, 190, 'no limit', 'gold2', 6.3, { al: 'l', px: 20 })] },
        { k: 'eq', h: 'Which way should $w$ move?', lines: ['\\ell = -y\\ln p - (1-y)\\ln(1-p)', '\\dfrac{\\partial\\ell}{\\partial z} = \\dfrac{p-y}{p(1-p)}\\cdot p(1-p) = p-y', '\\dfrac{\\partial\\ell}{\\partial w} = (p-y)\\,x, \\qquad \\dfrac{\\partial\\ell}{\\partial b} = p-y'], box: 2, at: [0, 1.5, 4], note: '$y$ is what happened: 1 for yes, 0 for no. Slope in $w$: the error times the input.',
          n: "Here is that price for yes and for no in one line. Now differentiate it. The chain rule gives two ugly fractions, and they cancel. What's left is p minus y, the error. And z depends on w through x. So the slope in w is the error times the input." },
        { k: 'q', q: 'Two forecasters, one rainy day. Ana said 0.8, Ben said 0.4. How much more does Ben pay than Ana?', qn: 'On one rainy day, Ana had said eighty percent and Ben forty. How much more does Ben pay than Ana?',
          o: ['0.4', '$\\ln 2 = 0.69$', 'twice as much', '0.92'], c: 1, a: '$-\\ln 0.4 + \\ln 0.8 = \\ln 2 = 0.69$',
          w: ['Only the ratio counts: half the chance costs $\\ln 2$ more', '$0.92$ is all of Ben\'s bill; Ana pays $0.22$', '$0.4$ subtracts the chances; twice as much treats the price as if it went with $1/p$'],
          an: "B, the log of two. Logs turn a ratio into a difference, so halving the chance always costs the same extra. Zero point nine two is Ben's whole bill." },
      ] },

      { t: 'Rolling downhill', sub: 'Gradient descent', s: [
        { k: 'draw', h: 'How long should a step be?',
          n: "There's no formula for the best w here, so we walk: find the slope, and step the other way. Eta, the learning rate, says how far. Take a simple valley, w squared. With eta at zero point one, each step leaves eight tenths of w, and it creeps down one side. At zero point nine it jumps right across the valley every time, and still gets there. At one point one, every jump lands higher than the last.",
          items: [
            txt(480, 128, '$w \\leftarrow w - \\eta\\,L\'(w)$', 'gold', 0.5, { px: 25 }),
            ...valley(180, 0.8, -2.2, 'lime', 3, '$\\eta = 0.1$', '$w \\to 0.8\\,w$'), ...valley(480, -0.8, -2.2, 'blue', 4, '$\\eta = 0.9$', '$w \\to -0.8\\,w$'), ...valley(780, -1.2, -0.75, 'rose', 5, '$\\eta = 1.1$', '$w \\to -1.2\\,w$')] },
        { k: 'calc', h: 'One step by hand', q: 'Start with $w = b = 0$ and $\\eta = 0.5$. Two examples: $x = 2$ is a yes, $x = -1$ is a no. The loss is the mean of both. Take one step.',
          qn: 'Start with w and b at zero, and eta a half. There are two examples: x equals two is a yes, and x equals minus one is a no. The loss is the mean of the two. Take one step.',
          fig: [
            plot(D, { xt: [1, 2], yt: [[1, '1']], fns: [{ f: '0.5', col: 'dim', dash: [6, 6] }] }), txt(912, 445, '$x$', 'dim', undefined, { px: 19 }), txt(592, D.Y(0.5) - 14, '0.5', 'dim', undefined, { al: 'l', px: 17 }),
            Object.assign(dot(D, 2, 1, 'rose'), {}), txt(D.X(2), D.Y(1) - 22, 'yes', 'rose', undefined, { px: 18 }), dot(D, -1, 0, 'green'), txt(D.X(-1), D.Y(0) + 40, 'no', 'green', undefined, { px: 18 }),
            { t: 'arrow', x1: D.X(2), y1: D.Y(0.5), x2: D.X(2), y2: D.Y(0.93), col: 'rose', w: 2.4, step: 0 }, { t: 'arrow', x1: D.X(-1), y1: D.Y(0.5), x2: D.X(-1), y2: D.Y(0.07), col: 'green', w: 2.4, step: 0 },
            plot(D, { fns: [{ f: '1/(1+exp(-0.375*x))', col: 'gold', w: 4 }], step: 2 }),
            Object.assign(dot(D, 2, S(0.75), 'gold2', undefined, 7), { step: 3 }), Object.assign(dot(D, -1, S(-0.375), 'gold2', undefined, 7), { step: 3 }),
            Object.assign(txt(D.X(2) + 12, D.Y(0.6), '0.68', 'gold2', undefined, { al: 'l', px: 18 }), { step: 3 }), Object.assign(txt(D.X(-1) + 12, D.Y(0.33), '0.41', 'gold2', undefined, { al: 'l', px: 18 }), { step: 3 })],
          steps: [
            { s: '$p = \\sigma(0) = 0.5$ for both. Errors $p - y$: $-0.5$ and $+0.5$', why: 'it knows nothing yet', n: 'The model says a half to everything. The errors are minus a half for the yes, and plus a half for the no.' },
            { s: 'Slopes: $\\dfrac{(-0.5)(2) + (0.5)(-1)}{2} = -0.75$ for $w$, and $0$ for $b$', why: 'error times input, then the mean', n: 'Error times input gives minus one, and minus a half. Their mean is minus zero point seven five. For b, the two errors cancel.' },
            { s: '$w = 0 - 0.5(-0.75) = 0.375$', why: 'minus a minus: $w$ goes up', n: 'Step against the slope: w goes up to zero point three seven five, and b stays.' },
            { s: 'Now $0.68$ for the yes and $0.41$ for the no; the loss fell $0.69 \\to 0.45$', why: 'both moved the right way', n: "Both answers moved the right way, and the loss fell from zero point six nine to zero point four five. With a million examples you'd find the slope from a small random batch: rough steps, but cheap ones." }] },
        { k: 'q', q: 'Gradient descent on $L(w) = 5w^2$ works only if $\\eta$ is between 0 and', qn: 'Gradient descent on five w squared works only if eta stays below some value. Which one?',
          o: ['$0.1$', '$0.2$', '$0.4$', '$1$'], c: 1, a: '$0 < \\eta < 0.2$', w: ['$w \\leftarrow w - \\eta\\cdot10w = (1 - 10\\eta)\\,w$', 'It shrinks when $|1 - 10\\eta| < 1$, that is $\\eta < 0.2$', '$0.1$ lands in one step; $0.4$ loses the 2 in the slope $10w$; $1$ is the limit for $w^2$'],
          an: 'Zero point two. Each step multiplies w by one minus ten eta, and that must stay between minus one and one. Zero point one is the perfect value: it lands in one step. Zero point four forgets the two from the slope.' },
      ] },

      { t: 'One straight cut', sub: 'What this machine cannot do', s: [
        { k: 'draw', h: 'Where yes turns into no',
          n: 'Give the machine two inputs. Its score is zero along a straight line, and there it says fifty fifty. On one side it says yes, on the other side no. The weights make an arrow that stands at right angles to the line, and points to the yes side. Training turns and slides that line until it fits.',
          items: [
            { t: 'arrow', x1: 120, y1: 510, x2: 880, y2: 510, col: 'dim', w: 2, at: 0 }, { t: 'arrow', x1: 120, y1: 510, x2: 120, y2: 110, col: 'dim', w: 2, at: 0 }, txt(895, 510, '$x_1$', 'dim', 0, { al: 'l', px: 19 }), txt(96, 120, '$x_2$', 'dim', 0, { px: 19 }),
            ...YES.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 10, col: 'rose', fill: 'rose', at: 0.1 + i * 0.06 })), ...NO.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 10, col: 'green', fill: 'green', at: 0.4 + i * 0.06 })),
            { t: 'line', x1: 342, y1: 105, x2: 655, y2: 505, col: 'gold', w: 4, at: 1, until: 4 },
            txt(810, 130, 'yes: $p > 0.5$', 'rose', 2, { px: 20 }), txt(215, 240, 'no: $p < 0.5$', 'green', 2.5, { px: 20 }),
            { t: 'arrow', x1: 498, y1: 305, x2: 593, y2: 231, col: 'violet', w: 4, at: 3, until: 4 }, txt(590, 262, '$(w_1, w_2)$', 'violet', 3, { px: 19, al: 'l' }),
            { t: 'line', x1: `${CX}-250*cos${TH}`, y1: `305-250*sin${TH}`, x2: `${CX}+250*cos${TH}`, y2: `305+250*sin${TH}`, col: 'gold', w: 4, at: 4, dur: 0.3 },
            { t: 'arrow', x1: CX, y1: 305, x2: `${CX}+115*sin${TH}`, y2: `305-115*cos${TH}`, col: 'violet', w: 4, at: 4, dur: 0.3 },
            txt(935, 478, '$w_1x_1 + w_2x_2 + b = 0$', 'gold', 1.3, { px: 18, al: 'r' })] },
        { k: 'draw', h: 'Four points that no line can part',
          n: "Now four points: yes at two opposite corners, no at the other two. Turn the line any way you like. Somebody is always on the wrong side. In 1969 a book by Minsky and Papert set out limits like this, and interest in neural networks cooled for years. One way out: give it a third input, x one times x two. That lifts the last corner, and one flat sheet now has both yeses under it and both nos above.",
          items: [
            { t: 'rect', x: 130, y: 190, w: 240, h: 240, col: 'dim', lw: 1.6, at: 0 }, { t: 'circle', x: 130, y: 190, r: 12, col: 'rose', fill: 'rose', at: 0.3 }, { t: 'circle', x: 370, y: 430, r: 12, col: 'rose', fill: 'rose', at: 0.4 }, { t: 'circle', x: 130, y: 430, r: 12, col: 'green', fill: 'green', at: 0.7 }, { t: 'circle', x: 370, y: 190, r: 12, col: 'green', fill: 'green', at: 0.8 },
            txt(112, 455, '(0, 0)', 'green', 0.7, { px: 17 }), txt(392, 455, '(1, 0)', 'rose', 0.4, { px: 17 }), txt(112, 165, '(0, 1)', 'rose', 0.3, { px: 17 }), txt(392, 165, '(1, 1)', 'green', 0.8, { px: 17 }),
            { t: 'line', x1: '250-195*cos(0.6*t)', y1: '310-195*sin(0.6*t)', x2: '250+195*cos(0.6*t)', y2: '310+195*sin(0.6*t)', col: 'gold', w: 4, at: 1, dur: 0.3 },
            ...[[[0, 0, 0], [1, 0, 0]], [[1, 0, 0], [1, 1, 0]], [[1, 1, 0], [0, 1, 0]], [[0, 1, 0], [0, 0, 0]], [[1, 1, 0], [1, 1, 1]]].map((s, i) => seg(Q(...s[0]), Q(...s[1]), 4, i > 3 ? { dash: [5, 5] } : {})),
            { t: 'arrow', x1: 610, y1: 460, x2: 610, y2: 190, col: 'dim', w: 1.8, at: 4 }, txt(610, 170, '$x_1x_2$', 'dim', 4, { px: 20 }),
            big(Q(0, 0, 0), 'green', 4), big(Q(1, 0, 0), 'rose', 4), big(Q(0, 1, 0), 'rose', 4),
            { t: 'path', pts: [Q(.5, 0, 0), Q(1, 0, .25), Q(1, 1, .75), Q(0, 1, .25), Q(0, .5, 0)], close: true, fill: 'rgba(232,189,98,.30)', col: 'gold', w: 2.4, at: 5.4 },
            { t: 'circle', x: Q(1, 1, 0)[0], y: `${Q(1, 1, 1)[1]}+190*exp(-2*t)`, r: 12, col: 'green', fill: 'green', at: 5 }, txt(Q(1, 1, 1)[0], Q(1, 1, 1)[1] - 28, '(1, 1, 1)', 'green', 5.3, { px: 17 }),
            txt(275, 505, 'no straight line works', 'gold', 2, { px: 19 }), txt(750, 505, 'one flat sheet does', 'gold', 5.7, { px: 19 })] },
      ] },

      { t: 'Ask the neighbours', sub: 'No training at all', s: [
        { k: 'draw', h: 'Let a circle grow',
          n: 'The second machine never trains. It keeps every example, and when a new point comes, it asks the nearest ones. Let a circle grow from the new point. First it meets a yes, at distance one. Then a no, at root two. Then a yes, at two. With three neighbours, that is two votes to one: yes. Ask just one, and the border is jumpy, following every accident. Ask a crowd, and it gets smooth, but loses detail.',
          items: [
            plot(N, { at: 0, dur: 0.8 }), ...[[1, 1], [2, 1], [1, 3]].map((p, i) => dot(N, p[0], p[1], 'rose', 0.6 + i * 0.1, 11)), ...[[4, 4], [5, 3], [3, 4]].map((p, i) => dot(N, p[0], p[1], 'green', 0.9 + i * 0.1, 11)),
            dot(N, 2, 3, 'blue', 1.5, 10), txt(N.X(2) + 16, N.Y(3) + 16, '?', 'blue', 1.5, { px: 26 }),
            { t: 'circle', x: N.X(2), y: N.Y(3), r: `${U}*(1-exp(-1.6*t))`, col: 'blue', w: 2.6, dash: [7, 6], at: 2, until: 4, dur: 0.1 },
            { t: 'circle', x: N.X(2), y: N.Y(3), r: `${U}*(1.4142-0.4142*exp(-2*t))`, col: 'blue', w: 2.6, dash: [7, 6], at: 4, until: 5, dur: 0.1 },
            { t: 'circle', x: N.X(2), y: N.Y(3), r: `${U}*(2-0.5858*exp(-2*t))`, col: 'blue', w: 2.6, dash: [7, 6], at: 5, dur: 0.1 },
            seg([N.X(2), N.Y(3)], [N.X(1), N.Y(3)], 3, { col: 'rose', w: 3 }), seg([N.X(2), N.Y(3)], [N.X(3), N.Y(4)], 4.3, { col: 'green', w: 3 }), seg([N.X(2), N.Y(3)], [N.X(2), N.Y(1)], 5.3, { col: 'rose', w: 3 }),
            txt(600, 160, '1st: distance $1$, yes', 'rose', 3, { al: 'l', px: 21 }), txt(600, 200, '2nd: distance $\\sqrt2$, no', 'green', 4, { al: 'l', px: 21 }), txt(600, 240, '3rd: distance $2$, yes', 'rose', 5, { al: 'l', px: 21 }),
            txt(600, 300, '$k = 3$: two to one, yes', 'gold', 6, { al: 'l', px: 24 }),
            txt(580, 390, 'small $k$: high variance', 'ink', 7, { al: 'l', px: 19 }), txt(580, 430, 'large $k$: high bias', 'ink', 8, { al: 'l', px: 19 })] },
        { k: 'q', q: 'You are 25 and earn 30 000 euros. Inputs: age in years, income in euros, no scaling. Ana is 85 and earns 30 050. Ben is 26 and earns 30 100. Your nearest neighbour is', qn: 'You are twenty five, and earn thirty thousand euros. Ana is eighty five, and earns fifty euros more than you. Ben is twenty six, and earns a hundred more. With raw numbers, who is your nearest neighbour?',
          o: ['Ana', 'Ben', 'They are equally near'], c: 0, a: 'Ana, sixty years older than you', w: ['Ana: $\\sqrt{60^2 + 50^2} = 78$. Ben: $\\sqrt{1^2 + 100^2} = 100$', 'Ben is what you would say, because you scale ages and euros in your head', 'The machine does not: put every input on the same scale first'],
          an: 'Ana! Her distance is seventy eight, and Ben is a hundred away. You know that sixty years is a lot and fifty euros is not. The machine sees only numbers. So scale your inputs first.' },
        { k: 'draw', h: 'When everyone lives far away',
          n: 'Neighbours have another weakness. Spread your data evenly over a square. A small square that catches one percent of it needs a side of one tenth. Now measure more things. In ten dimensions, the side is zero point six three. In a hundred, it is zero point nine five five, nearly the whole house. Nearest no longer means near. Luckily, most real data fill only a thin part of the space.',
          items: [
            { t: 'rect', x: 90, y: 160, w: 270, h: 270, col: 'dim', at: 1 }, ...Array.from({ length: 64 }, (_, i) => ({ t: 'circle', x: 90 + 270 * ((i % 8 + 0.5) / 8 + 0.045 * Math.sin(i * 7.3)), y: 160 + 270 * ((Math.floor(i / 8) + 0.5) / 8 + 0.045 * Math.cos(i * 5.1)), r: 3.2, col: 'green', fill: 'green', at: 1 })),
            { t: 'rect', x: 200, y: 265, w: 27, h: 27, col: 'rose', lw: 3.4, at: 2 }, txt(225, 458, '2 dimensions: side 0.1', 'rose', 2, { px: 19 }),
            plot({ x: 480, y: 150, w: 400, h: 300, xr: [0, 105], yr: [0, 1.1] }, { xt: [[10, '10'], [50, '50'], [100, '100']], yt: [[0.5, '0.5'], [1, '1']], fns: [{ f: '0.01^(1/x)', a: 1, b: 105, col: 'gold', w: 3.6 }], trace: { x: '2+98*(1-exp(-0.22*t))' }, at: 3, dur: 1.5 }),
            txt(495, 128, 'side that catches 1% of the data', 'gold', 3, { al: 'l', px: 19 }), txt(880, 490, 'number of dimensions', 'dim', 3, { al: 'r', px: 18 }),
            { t: 'circle', x: 480 + 400 * 10 / 105, y: 450 - 300 * 0.631 / 1.1, r: 7, col: 'blue', fill: 'blue', at: 4 }, txt(540, 295, '10: 0.63', 'blue', 4, { al: 'l', px: 19 }),
            { t: 'circle', x: 480 + 400 * 100 / 105, y: 450 - 300 * 0.955 / 1.1, r: 7, col: 'rose', fill: 'rose', at: 5 }, txt(880, 225, '100: 0.955', 'rose', 5, { al: 'r', px: 19 })] },
      ] },

      { t: 'Good questions', sub: 'Trees and forests', s: [
        { k: 'draw', h: 'Which question comes first?',
          n: 'The third machine asks yes or no questions. Here are ten mails, five of them spam. Ask first: does it contain the word free? Four go to the left, all of them spam, and only one spam is left on the right. Now try another question: is it longer than a hundred words? Two spam and three good, against three and two. We hardly know more than before. So ask the one that leaves the purest groups.',
          items: [
            ...PILE.map((p, i) => ({ t: 'circle', x: p[0], y: p[1], r: 13, col: C(MAIL[i]), fill: C(MAIL[i]), at: 1, until: 2.9, dim: true })),
            txt(250, 135, 'spam', 'rose', 1, { px: 18 }), txt(715, 135, 'good', 'green', 1, { px: 18 }),
            { t: 'boxes', list: [{ x: 480, y: 220, w: 330, h: 56, s: 'contains “free”?', px: 22 }], at: 2, until: 4 },
            { t: 'boxes', list: [{ x: 480, y: 220, w: 330, h: 56, s: 'longer than 100 words?', col: 'blue', px: 22 }], at: 4 },
            { t: 'arrow', x1: 400, y1: 252, x2: 250, y2: 340, col: 'dim', at: 2.2 }, { t: 'arrow', x1: 560, y1: 252, x2: 700, y2: 340, col: 'dim', at: 2.2 }, txt(295, 285, 'yes', 'dim', 2.2, { px: 19 }), txt(665, 285, 'no', 'dim', 2.2, { px: 19 }),
            ...PILE.map((p, i) => slide(p, G1[i], 3 + (i > 3 ? 0.4 : 0), 4.3, C(MAIL[i]))), txt(225, 450, 'pure', 'rose', 3.3, { px: 21, until: 4 }), txt(705, 450, '1 in 6 is spam', 'green', 3.6, { px: 21, until: 4 }),
            ...PILE.map((p, i) => slide(G1[i], G2[i], 4.2, null, C(MAIL[i]))), txt(230, 450, '2 in 5 are spam', 'dim', 5, { px: 21 }), txt(720, 450, '3 in 5 are spam', 'dim', 5, { px: 21 }),
            txt(480, 510, 'best first question: the purest groups', 'gold', 7, { px: 22 })] },
        { k: 'draw', h: 'Measure the mess',
          n: 'To measure the mess, draw a mail from the group, put it back, and draw again. The chance that the two differ is two p times one minus p, where p is the share of spam. That number is called the Gini impurity. A pure group scores zero. Half and half is the worst, and scores a half.',
          items: [
            plot({ x: 130, y: 150, w: 480, h: 300, xr: [0, 1.05], yr: [0, 0.6] }, { xt: [[0.5, '0.5'], [1, '1']], yt: [[0.25, '0.25'], [0.5, '0.5']], fns: [{ f: '2*x*(1-x)', a: 0, b: 1, col: 'gold', w: 4 }], trace: { x: '0.5-0.5*cos(0.5*t)' }, at: 0.5, dur: 1.5 }),
            txt(610, 490, 'share $p$ of spam', 'dim', 0.8, { al: 'r', px: 18 }), txt(150, 128, 'impurity $G$', 'gold', 2, { al: 'l', px: 19 }),
            txt(780, 210, '$G = 2p(1-p)$', 'gold', 1.5, { px: 28 }),
            txt(780, 290, 'pure: $G = 0$', 'ink', 3, { px: 21 }), txt(780, 335, 'half and half: $G = 0.5$', 'ink', 4, { px: 21 }),
            { t: 'circle', x: 130, y: 450, r: 8, col: 'green', fill: 'green', at: 3 }, { t: 'circle', x: 130 + 480 / 1.05, y: 450, r: 8, col: 'rose', fill: 'rose', at: 3 }, { t: 'circle', x: 130 + 240 / 1.05, y: 200, r: 8, col: 'blue', fill: 'blue', at: 4 }] },
        { k: 'calc', h: 'Free, or long?', q: '10 mails, 5 spam. “Free?” gives 4 spam, 0 good on one side and 1 spam, 5 good on the other. “Long?” gives 2 spam, 3 good and 3 spam, 2 good. Work out the impurity left by each.',
          qn: 'Take those same ten mails. How much impurity does each question leave?',
          fig: [
            { t: 'chart', x: 600, y: 170, w: 300, h: 240, vals: [0.5, 0, 0], labels: ['before', 'free?', 'long?'], cols: ['dim', 'gold', 'blue'], max: 0.55, dp: 2, show: false }, txt(650, 175, '0.50', 'dim', undefined, { px: 19 }), txt(750, 140, 'impurity left', 'dim', undefined, { px: 18 }),
            { t: 'rect', x: 717, y: 410 - 240 * 0.1667 / 0.55, w: 66, h: 240 * 0.1667 / 0.55, col: 'gold', fill: 'gold', step: 1 }, Object.assign(txt(750, 318, '0.17', 'gold', undefined, { px: 19 }), { step: 1 }),
            { t: 'rect', x: 817, y: 410 - 240 * 0.48 / 0.55, w: 66, h: 240 * 0.48 / 0.55, col: 'blue', fill: 'blue', step: 2 }, Object.assign(txt(850, 182, '0.48', 'blue', undefined, { px: 19 }), { step: 2 })],
          steps: [
            { s: 'Free: $G = 0$ for the 4; $G = 2\\cdot\\dfrac16\\cdot\\dfrac56 = 0.28$ for the 6', why: 'the first group is pure', n: 'For free, the four spam are pure: zero. In the six, one in six is spam, so the impurity is zero point two eight.' },
            { s: 'Weighted: $0.4(0) + 0.6(0.28) = 0.17$', why: 'each group counts by its size', n: 'Weight each group by its size. Six tenths of zero point two eight is zero point one seven.' },
            { s: 'Long: both groups have $G = 2(0.4)(0.6) = 0.48$', why: 'shares 0.4 and 0.6 are equally messy', n: 'For length, both groups score zero point four eight, so that is the mean.' },
            { s: 'Ask “free?” first: $0.50 \\to 0.17$', why: '“long?” only reaches 0.48', n: 'We started at a half, so free wins easily. Ask that first.' }] },
        { k: 'draw', h: 'Why a forest beats a tree',
          n: 'Let a tree grow to the end, and it learns its examples by heart. The cure is a forest: hundreds of trees, and a vote. If their errors had nothing in common, the variance would fall to nothing. But if any two trees have a correlation of zero point three, it sticks at three tenths, however many you plant. So give each tree its own random sample, and only some of the inputs. Make them disagree.',
          items: [
            ...[[150, 190], [250, 190], [200, 300], [300, 300], [100, 300]].map((p, i) => ({ t: 'art', x: p[0], y: p[1], s: 0.9, at: i ? 1 + i * 0.12 : 0, paths: [{ d: 'M0 0 V44', col: '#a98158', w: 6 }, { d: 'M0 -58 L38 8 H-38 Z', fill: ['#4f9d78', '#6fb38a', '#3f8a6b', '#86b96c', '#5aa690'][i] }] })),
            txt(200, 385, 'many trees, one vote', 'green', 1, { px: 20 }), txt(200, 440, 'own random sample', 'ink', 4, { px: 19 }), txt(200, 470, 'only some inputs', 'ink', 4.5, { px: 19 }),
            plot({ x: 470, y: 160, w: 410, h: 250, xr: [0, 52], yr: [0, 1.1] }, { xt: [[10, '10'], [25, '25'], [50, '50']], yt: [[0.3, '0.3'], [1, '1']], fns: [{ f: '1/x', a: 1, b: 50, col: 'blue', w: 3 }], at: 2, dur: 1.5 }),
            plot({ x: 470, y: 160, w: 410, h: 250, xr: [0, 52], yr: [0, 1.1] }, { fns: [{ f: '0.3+0.7/x', a: 1, b: 50, col: 'rose', w: 4 }], trace: { x: '1+48*(1-exp(-0.35*t))' }, at: 3, dur: 1.5 }),
            { t: 'line', x1: 470, y1: 410 - 250 * 0.3 / 1.1, x2: 880, y2: 410 - 250 * 0.3 / 1.1, col: 'dim', dash: [6, 6], w: 1.6, at: 3.4 },
            txt(486, 136, 'variance of the vote', 'dim', 2, { al: 'l', px: 18 }), txt(880, 448, 'number of trees', 'dim', 2, { al: 'r', px: 18 }), txt(700, 380, 'unrelated errors', 'blue', 2.4, { al: 'l', px: 18 }), txt(690, 303, 'correlation 0.3', 'rose', 3.4, { al: 'l', px: 20 }),
            txt(590, 492, '$\\rho\\sigma^2 + \\dfrac{1-\\rho}{n}\\,\\sigma^2$', 'rose', 3.7, { px: 22 })] },
        { k: 'q', q: 'A split of 12 points gives one group with 6 yes, 2 no, and one with 0 yes, 4 no. The impurity left is', qn: 'Twelve points are split. One group has six yes and two no. The other has four no. How much impurity is left?',
          o: ['$0.19$', '$0.25$', '$0.375$', '$0.5$'], c: 1, a: '$\\tfrac{8}{12}(0.375) + \\tfrac{4}{12}(0) = 0.25$', w: ['First group: $G = 2(0.75)(0.25) = 0.375$. Second: pure, $0$', '$0.19$ is the plain average, without weights', '$0.375$ forgets the second group; $0.5$ is before the split'],
          an: 'Zero point two five. The group of eight scores zero point three seven five, and the other is pure. Take eight twelfths of it. Zero point one nine is the plain average, the mistake that loses the mark.' },
      ] },

      { t: 'Bayes, and the answer', sub: 'Back to the free meeting', s: [
        { k: 'draw', h: 'Multiply what you know',
          n: 'The last machine just counts. Forty percent of all mail is spam, so that is where we start. Multiply each side by how often it uses the word free: half of spam, one good mail in twenty. Spam jumps to eighty seven percent. Now multiply by meeting, two percent against twenty. Spam falls back to forty. The words cancelled, and what was left is the forty percent we began with. So no, probably not spam.',
          items: [
            ...share(160, 0, 0.4, 1, 'all mail'), txt(430, 160, '40%', '#13251f', 1.4, { px: 22 }), txt(680, 160, 'good mail 60%', '#13251f', 1.4, { px: 20 }),
            txt(480, 220, '$\\times\\,0.5$', 'rose', 2, { px: 21 }), txt(680, 220, '$\\times\\,0.05$', 'green', 2.5, { px: 21 }),
            ...share(280, 0.4, 20 / 23, 3, '“free”'), txt(540, 280, '87%', '#13251f', 3.5, { px: 22 }),
            txt(480, 340, '$\\times\\,0.02$', 'rose', 4, { px: 21 }), txt(680, 340, '$\\times\\,0.2$', 'green', 4.5, { px: 21 }),
            ...share(400, 20 / 23, 0.4, 5, '“meeting”'), txt(430, 400, '40%', '#13251f', 5.5, { px: 22 }),
            txt(580, 470, '$\\dfrac{0.4(0.5)(0.02)}{0.4(0.5)(0.02) + 0.6(0.05)(0.2)} = \\dfrac{0.004}{0.010} = 0.4$', 'gold', 6, { px: 22 }),
            txt(150, 470, 'not spam', 'green', 7, { px: 26 })] },
        { k: 'draw', h: 'Take logs, and look again',
          n: 'Take logs, and the multiplying turns into adding. Forty percent is a score of minus zero point four. Free adds two point three, the log of ten. Meeting takes two point three away. So each word has a weight, and you add the weights. That is a score squeezed into a probability: our first machine, with its weights found by counting.',
          items: [
            { t: 'line', x1: 90, y1: 360, x2: 870, y2: 360, col: 'lime', w: 2.4, at: 0 }, ...[-3, -2, -1, 0, 1, 2, 3].flatMap(v => [{ t: 'line', x1: H.X(v), y1: 352, x2: H.X(v), y2: 368, col: 'dim', w: 1.8, at: 0 }, txt(H.X(v), 390, String(v).replace('-', '−'), 'dim', 0, { px: 18 })]), txt(480, 428, 'score $z$ = log-odds of spam', 'dim', 0.5, { px: 19 }),
            { t: 'circle', x: H.X(-0.405), y: 360, r: 11, col: 'gold', fill: 'gold', at: 1 }, txt(H.X(-0.405), 332, '$-0.4$', 'gold', 1, { px: 20 }),
            { t: 'arrow', x1: H.X(-0.405), y1: 260, x2: H.X(1.897), y2: 260, col: 'rose', w: 5, at: 2 }, txt(H.X(0.75), 235, '“free”: $+2.3$', 'rose', 2, { px: 22 }),
            { t: 'arrow', x1: H.X(1.897), y1: 170, x2: H.X(-0.405), y2: 170, col: 'green', w: 5, at: 3 }, txt(H.X(0.75), 145, '“meeting”: $-2.3$', 'green', 3, { px: 22 }),
            { t: 'circle', x: `${H.X(-0.405)}+${H.X(1.897) - H.X(-0.405)}*(0.5-0.5*cos(1.1*t))`, y: 360, r: 9, col: 'gold2', fill: 'gold2', at: 4 },
            txt(480, 490, '$z = -0.4 + 2.3\\,[\\text{free}] - 2.3\\,[\\text{meeting}], \\qquad p = \\sigma(z)$', 'gold', 5, { px: 24 })] },
        { k: 'tip', h: 'Two things to say about naive Bayes', p: 'It acts as if the words were independent within each class. Words that come together are counted twice, so it sounds too sure. A word never seen in spam gives a factor 0 and kills everything else: add 1 to every count.',
          n: 'In an exam, say two things. Naive means it treats words as independent within each class, so two that always come together get counted twice. And a word never seen in spam gives a zero that kills everything else, so add one to every count.' },
        { k: 'tip', more: true, h: 'So which machine is best?', p: 'Wolpert: averaged over all possible worlds, every method is equally good on unseen cases. A method wins only when its prejudice fits our world.',
          n: 'Which of the four is best? David Wolpert proved something strange. Averaged over every possible world, they are all equally good on new cases, and no better than guessing. Each one wins only where its prejudice fits our world.' },
        { k: 'xq', ctx: 'In a clinic, 20% of patients with a fever have flu. A cough appears in 80% of flu cases and 20% of the others; aching muscles in 60% and 15%. A patient has both. (Invented numbers.)',
          ctxn: 'In a clinic, twenty percent of patients with a fever have flu. Of those, eighty percent cough and sixty percent ache. Of the others, twenty percent cough and fifteen ache. A patient has both.',
          parts: [
            { q: 'Find $P(\\text{flu})$ by naive Bayes.', qn: 'Find the chance of flu by naive Bayes.', m: 3, a: ['M1 flu: $0.2(0.8)(0.6) = 0.096$', 'M1 others: $0.8(0.2)(0.15) = 0.024$', 'A1 $\\dfrac{0.096}{0.120} = 0.8$'], w: 'Leaving out 0.2 and 0.8 gives 0.94: the starting share is evidence too.', an: 'Flu: zero point two, times zero point eight, times zero point six, is zero point zero nine six. The others make zero point zero two four. So the chance is eighty percent.' },
            { q: 'How much does each symptom add to the log-odds?', qn: 'How much does each symptom add to the log odds?', m: 2, a: ['M1 both ratios are 4: $\\dfrac{0.8}{0.2} = \\dfrac{0.6}{0.15}$', 'A1 each adds $\\ln 4 = 1.39$'], w: 'The start is $\\ln\\frac{0.2}{0.8} = -1.39$, so $z = 1.39$ and $\\sigma(z) = 0.8$ again.', an: 'Both symptoms are four times as common with flu, so each adds the log of four, one point three nine. We start at minus one point three nine, and end at plus one point three nine. Eighty percent again.' },
            { q: 'It turns out that everyone who aches also coughs, in both groups. What is the true chance?', qn: 'It turns out that everyone who aches also coughs, in both groups. What is the true chance?', m: 2, a: ['M1 the cough adds nothing new: $\\dfrac{0.2(0.6)}{0.2(0.6) + 0.8(0.15)}$', 'A1 $\\dfrac{0.12}{0.24} = 0.5$'], w: 'Naive Bayes counted one piece of evidence twice.', an: 'Then the cough adds nothing to the ache. Use the ache alone: zero point one two against zero point one two. A coin toss. Naive Bayes counted one clue twice, and turned fifty percent into eighty.' }] },
        { k: 'sum', p: ['Score $z$, then $p = \\sigma(z)$; the score is the log of the odds', 'Slope: $(p - y)\\,x$, the error times the input. Step against it', 'Neighbours: scale the inputs, and beware many dimensions', 'Trees: least weighted Gini first. Forests: trees that disagree', 'Bayes: start with the share, then multiply', 'A straight cut cannot do everything. Next: layers'],
          n: 'So: make a score, squeeze it, and correct it by error times input. Neighbours need scaled inputs. Trees want pure groups, and forests want trees that disagree. Bayes starts from how common a thing is. Next, for those four corners, a machine that builds its own inputs.' },
      ] },
    ],
  });
})();
