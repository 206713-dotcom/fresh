/* Elements lecture: Linear regression (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-regress",
 "viz": [
  "scatter",
  {
   "r": 0.9,
   "line": true,
   "mean": true,
   "xl": "x",
   "yl": "y",
   "seed": 13
  }
 ],
 "iv": {
  "3": [
   "scatter",
   {
    "r": 0.05,
    "n": 20,
    "seed": 8,
    "xl": "x",
    "yl": "residual"
   }
  ],
  "4": [
   "scatter",
   {
    "r": 0.05,
    "n": 20,
    "seed": 8,
    "xl": "x",
    "yl": "residual"
   }
  ]
 },
 "hook": "So today, we're going to find the straight line that fits a set of data best. And by the end, you'll be able to work it out from summary statistics, use it to predict, and check whether a straight line was the right choice at all. A bit of history: in the 1880s, Francis Galton compared the heights of parents and their grown-up children. Very tall parents tended to have children a bit less tall, closer to the average. He called that regression towards the mean, and the name stuck to the line we'll draw today.",
 "ideas": [
  "So what does best fit actually mean? For each point, the residual is the vertical gap between the point and the line. Some are positive and some are negative, so we square them, and add them up. The least squares line is the one line that makes that total as small as possible. Use it to predict y from x. But only trust it within the range of the data, because outside it, the pattern might change.",
  "Here's the line itself. It's y equals a plus b x. The gradient b is S x y over S x x. And a is y bar minus b times x bar. Notice what that means: the line always passes through the point x bar, y bar. That's a lovely check on your answer.",
  "So where do the S's come from? S x y is the sum of x y, minus the sum of x times the sum of y, over n. It measures how x and y move together. S x x is the sum of x squared, minus the sum of x, squared, over n. Most exam questions give you the sums, so these two formulas do all the work.",
  "Now, is a straight line even the right model? Have a look at the residuals plotted here. If they're scattered randomly above and below zero, with no pattern, a linear model is reasonable. But if they curve, say positive at both ends and negative in the middle, a curve would fit better. That's the intuitive test the syllabus asks for.",
  "What if one residual is much bigger than all the others? That point is a possible outlier. So what do you do with it? Check it first: it might be a typing error or a faulty reading. If it's a mistake, remove it and recalculate the line. That's how you refine a model, one step at a time.",
  "Finally, one number for the total misfit. The residual sum of squares is S y y, minus S x y squared over S x x. It's exactly the total that the least squares line made as small as possible. A small value means the points sit close to the line. You don't need to derive the formula, but you do need to use it."
 ],
 "examples": [
  {
   "q": "For $8$ pairs, $\\sum x = 40$, $\\sum y = 96$, $S_{xx} = 42$ and $S_{xy} = 63$. Find the regression line of $y$ on $x$.",
   "steps": [
    "b = \\dfrac{63}{42} = 1.5",
    "\\bar x = 5,\\quad \\bar y = 12",
    "a = 12 - 1.5 \\times 5 = 4.5: \\ y = 4.5 + 1.5x"
   ],
   "a": "y = 4.5 + 1.5x"
  },
  {
   "q": "The point $(6, 14)$ is one of the data pairs. Find its residual.",
   "steps": [
    "\\text{predicted } y = 4.5 + 1.5 \\times 6 = 13.5",
    "\\text{residual} = 14 - 13.5 = 0.5"
   ],
   "a": "0.5"
  },
  {
   "q": "For the same data, $S_{yy} = 100$. Find the residual sum of squares.",
   "steps": [
    "\\text{RSS} = S_{yy} - \\dfrac{S_{xy}^2}{S_{xx}}",
    "= 100 - \\dfrac{63^2}{42} = 100 - 94.5 = 5.5"
   ],
   "a": "5.5"
  },
  {
   "q": "For the same $8$ pairs, $\\sum x = 40$ and $\\sum x^2 = 242$. Find $S_{xx}$.",
   "steps": [
    "S_{xx} = \\sum x^2 - \\dfrac{\\left(\\sum x\\right)^2}{n}",
    "= 242 - \\dfrac{40^2}{8} = 242 - 200 = 42"
   ],
   "a": "42",
   "say": [
    "Use the sum of x squared, minus the sum of x, squared, over n.",
    "That's two hundred and forty two, minus sixteen hundred over eight, which is two hundred. So S x x is forty two, just as the question before used."
   ]
  },
  {
   "q": "The residuals for six points are $0.4$, $-0.3$, $0.1$, $3.2$, $-0.5$ and $0.2$. Comment.",
   "steps": [
    "\\text{Five residuals are small and scattered either side of } 0",
    "3.2 \\text{ is much larger: that point is a possible outlier}",
    "\\text{Check it; if it is an error, remove it and refit the line}"
   ],
   "a": "\\text{a possible outlier}",
   "say": [
    "Five of the residuals are small, and they sit on both sides of zero, so a straight line looks fine.",
    "But three point two is far bigger than the rest, so that point is a possible outlier.",
    "Check it, and if it's an error, take it out and work out the line again."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each (js/vx/build.js plays them in order). */
(function () {
  var X = [1, 2, 3, 4, 5], Yd = [3, 4, 6, 7, 10];
  var SC = {view: [0, 6, 0, 12], axes: true};
  function pts(ys, col) { return X.map(function (x, i) { return {id: 'p' + i, point: [x, ys[i]], color: col || 'yellow'}; }); }
  /* residual segments to the line through the mean point (3, 6) with gradient b */
  function res(b) { return X.map(function (x, i) { return {id: 'r' + i, seg: [[x, Yd[i]], [x, 6 + b * (x - 3)]], color: 'pink', dashed: true}; }); }
  /* Part 2: the seedlings drawn small in the upper part of the gradient figure (data x 1..5 -> 0.4..2.8, y -> 8 + 2y) */
  function MX(x) { return 0.4 + 0.6 * (x - 1); }
  function MY(y) { return 8 + 2 * y; }
  function sc(pre) { return X.map(function (x, i) { return {id: pre + i, point: [MX(x), MY(Yd[i])], color: 'yellow'}; }); }
  function dev(pre) { return X.map(function (x, i) { return {id: pre + i, seg: [[1.6, MY(Yd[i])], [MX(x), MY(Yd[i])]], color: 'blue'}; }); }
  function box(pre) { var o = []; X.forEach(function (x, i) { if (i === 2) return; var px = MX(x), py = MY(Yd[i]); o.push({id: pre + i, rect: [[Math.min(px, 1.6), Math.min(py, 20)], Math.abs(px - 1.6), Math.abs(py - 20)], fill: true, color: 'green'}); }); return o; }
  function goneB(pre) { return [0, 1, 3, 4].map(function (i) { return {fade: pre + i}; }); }
  function gone(pre, n) { var o = []; for (var i = 0; i < n; i++) o.push({fade: pre + i}); return o; }
  function means(pre) { return [{id: pre + 'x', seg: [[1.6, 13], [1.6, 30]], color: 'muted', dashed: true}, {id: pre + 'y', seg: [[0.2, 20], [3.1, 20]], color: 'muted', dashed: true}]; }
  function BAX(p) { return [{id: p + 'a', seg: [[0, 0], [3.4, 0]], color: 'muted'}, {id: p + 'b', bars: {values: [0, 0, 0], x0: 1, width: 0.02, labels: ['1', '2', '3']}, color: 'muted'}, {id: p + 'c', label: [3.3, 1.5], text: '$b$', color: 'muted', anchor: 'n'}]; }
  function noBAX(p) { return [{fade: p + 'a'}, {fade: p + 'b'}, {fade: p + 'c'}]; }
  function turn(b, at) { var a = [{animate: {id: 'L', to: {params: {b: b}}, dur: 1.6}, at: at}]; X.forEach(function (x, i) { a.push({animate: {id: 'r' + i, to: {seg: [[x, Yd[i]], [x, 6 + b * (x - 3)]]}, dur: 1.6}, at: at}); }); return a; }

  EL.lec.specs['fs2-regress'].video = { asks: 2, scenes: [

    { part: 'The line of best fit, made exact', k: [0], layout: 'split', figure: SC, beats: [
      { say: "So today, we're going to find the best straight line through a scatter of points, and say exactly what best means. And by the end, you'll be able to find a regression line, use it to predict, read its residuals, and measure how well it fits.",
        do: [{title: 'Least squares regression'}, {draw: pts(Yd)}] },
      { say: "Here's some data. A gardener gives five seedlings different hours of extra light a day, x, and measures their growth in a week, y, in centimetres. The points rise roughly in a line.",
        do: [{table: [['$x$', '1', '2', '3', '4', '5'], ['$y$', '3', '4', '6', '7', '10']]}] },
      { say: "Everyone can draw a line through these by eye, and everyone draws a slightly different one. So which line is the best? We need a rule.",
        do: [{draw: {id: 'L', fn: '6 + b*(x-3)', params: {b: 0.5}, color: 'blue'}}] },
      { say: "For each point, the vertical gap between the point and the line is called its residual. It's how far the line misses that point, in the y direction.",
        do: [{draw: res(0.5)}, {text: 'Residual: the vertical miss at each point.', id: 'r', tone: 'accent'}] },
      { say: "Why vertical? Because we'll use the line to predict y from x, so a miss in y is the error that matters.",
        do: [{text: 'We predict $y$ from $x$: the errors are in $y$.', tone: 'muted'}, {highlight: 'r4'}, {draw: {id: 'my', label: [5.15, 8.5], text: 'miss in $y$', color: 'pink', anchor: 'w'}}] },
      { say: "Now we want all the residuals small. But some are positive and some negative, so just adding them can hide big misses. So we square them first, and add the squares.",
        do: [{text: 'Square each residual, then add.', id: 's'}, {fade: 'my'}, {draw: [{id: 'k0', rect: [[0.2, 3], 0.8, 2], fill: true, color: 'pink'}, {id: 'k1', rect: [[1.4, 4], 0.6, 1.5], fill: true, color: 'pink'}, {id: 'k3', rect: [[3.8, 6.5], 0.2, 0.5], fill: true, color: 'pink'}, {id: 'k4', rect: [[3.8, 7], 1.2, 3], fill: true, color: 'pink'}], at: 4}, {draw: {id: 'ssa', label: [1.5, 11], text: 'sum of squares $15.5$', color: 'pink'}, at: 6}] },
      { say: "Watch the sum of squares as the line turns. Too shallow, and it's fifteen point five. Too steep, and it's eighteen. Somewhere in between, it's smallest.",
        do: [{table: [['gradient', '0.5', '1.7', '3'], ['sum of squares', '15.5', '1.1', '18']], id: 't'}, {fade: 'k0', at: 0.2}, {fade: 'k1', at: 0.2}, {fade: 'k3', at: 0.2}, {fade: 'k4', at: 0.2}, {fade: 'ssa', at: 1.4}, {draw: {id: 'ssb', label: [1.5, 11], text: 'sum of squares $18$', color: 'pink'}, at: 1.6}, {fade: 'ssb', at: 2.6}, {draw: {id: 'ssc', label: [1.5, 11], text: 'sum of squares $1.1$', color: 'green'}, at: 4.2}].concat(turn(3, 0.6), turn(1.7, 2.6)) },
      { say: "The least squares regression line of y on x is the line that makes the sum of the squared residuals as small as possible. Here that's the line with gradient one point seven.",
        do: [{clear: 'board'}, {text: 'The regression line of $y$ on $x$ makes $\\sum(\\text{residual})^2$ as small as possible.', id: 'd'}, {box: 'd'}, {highlight: 'L'}], pause: 1.4 },
      { say: "Why squares, and not just the sizes of the residuals? Squaring punishes a big miss far more than a small one, and it gives one best line, with neat formulas, as we'll see.",
        do: [{text: 'Squares: big misses cost more, and there is one best line.', tone: 'muted'}, {fade: 'ssc'}, {draw: [{id: 'w1', rect: [[0.3, 10.8], 0.4, 1], fill: true, color: 'blue'}, {id: 'w1l', label: [0.85, 11.3], text: 'miss $1$ costs $1$', color: 'blue', anchor: 'e'}]}, {draw: [{id: 'w2', rect: [[0.3, 6.3], 1.2, 3], fill: true, color: 'pink'}, {id: 'w2l', label: [1.65, 7.8], text: 'miss $3$ costs $9$', color: 'pink', anchor: 'e'}], at: 2}] },
      { say: "This line is y equals nought point nine plus one point seven x. Use it to predict y for a given x. With three and a half hours, we'd predict nought point nine plus one point seven times three point five, which is six point eight five centimetres.",
        t: "$y = 0.9 + 1.7x$. At $x = 3.5$: $y = 0.9 + 1.7(3.5) = 6.85$ cm.",
        do: [{math: 'y = 0.9 + 1.7x', id: 'eq'}, {math: 'x = 3.5:\\ y = 6.85', id: 'pr'}, {draw: {id: 'q', point: [3.5, 6.85], color: 'green'}}, {fade: 'w1'}, {fade: 'w1l'}, {fade: 'w2'}, {fade: 'w2l'}, {draw: [{id: 'qg1', seg: [[3.5, 0], [3.5, 6.85]], color: 'green', dashed: true}, {id: 'qg2', seg: [[0, 6.85], [3.5, 6.85]], color: 'green', dashed: true}, {id: 'qgl', label: [1.2, 7.4], text: '$6.85$', color: 'green'}], at: 6}] },
      { say: "That's interpolation: predicting inside the range of the data, here from one to five hours. It's reliable, because we've seen how the seedlings behave there.",
        do: [{text: 'Inside the data range: interpolation. Reliable.', tone: 'good'}, {draw: [{id: 'b1', seg: [[1, 0], [1, 12]], color: 'blue', dashed: true}, {id: 'b5', seg: [[5, 0], [5, 12]], color: 'blue', dashed: true}, {id: 'bl', label: [3, 11.3], text: 'inside the data', color: 'blue'}]}] },
      { say: "Your turn. Would you trust the line to predict the growth with twelve hours of extra light? What does it give, and why be careful?",
        t: "Your turn: what does the line predict at $x = 12$, and should you trust it?",
        do: [{clear: 'board'}, {try: 'Pause the video and try: what does $y = 0.9 + 1.7x$ predict at $x = 12$? Would you trust it?', seconds: 20}] },
      { say: "It gives twenty-one point three centimetres. But twelve is far outside one to five. That's extrapolation. The pattern might not carry on: the plant might get scorched. So it's unreliable.",
        t: "$0.9 + 1.7(12) = 21.3$ cm, but $x = 12$ is outside the data: extrapolation, unreliable.",
        do: [{answer: '$21.3$ cm, but it is extrapolation: unreliable'}, {draw: [{id: 'ex', seg: [[5, 9.4], [6, 11.1]], color: 'pink', dashed: true}, {id: 'exl', label: [5.5, 0.8], text: '$x = 12$ is far off here', color: 'pink', anchor: 'w'}, {id: 'exv', vector: [[5.1, 1.5], [5.95, 1.5]], color: 'pink'}]}], pause: 1.4 },
      { say: "One more trap: residuals are vertical, not the shortest distance to the line. A perpendicular gap is a different idea, and it gives a different line.",
        do: [{title: 'Watch out'}, {text: 'Residual $=$ perpendicular distance to the line', id: 'x'}, {strike: 'x'}, {text: 'Residual $=$ vertical gap, in $y$.', tone: 'good'}, {fade: 'qg1'}, {fade: 'qg2'}, {fade: 'qgl'}, {fade: 'q'}, {fade: 'b1'}, {fade: 'b5'}, {fade: 'bl'}, {fade: 'ex'}, {fade: 'exl'}, {fade: 'exv'},
          {draw: [{id: 'tp', point: [2, 9], color: 'white'}, {id: 'tv', seg: [[2, 9], [2, 4.3]], color: 'green', label: 'residual', anchor: 'w', labelAt: 0.5}]}, {draw: {id: 'tq', seg: [[2, 9], [2.859, 5.763]], color: 'pink', dashed: true, label: 'not this', anchor: 'e', labelAt: 0.4}, at: 1.5}] },
      { say: "So: the least squares line makes the sum of squared residuals as small as possible, and we predict y from x with it, inside the range of the data.",
        do: [{text: 'Least squares: smallest $\\sum(\\text{residual})^2$. Predict within the data.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {fade: 'tp'}, {fade: 'tv'}, {fade: 'tq'}, {highlight: 'L'}], pause: 1.6 }
    ] },

    { part: 'Finding the line', k: [1, 2], layout: 'split', figure: {view: [0, 3.4, -2, 32], axes: false}, beats: [
      { say: "So how do we find that best line without trying every gradient? Two summary numbers do all the work, S x x and S x y.",
        do: [{title: 'The regression line'}, {draw: BAX('ba')}, {draw: [{id: 't0', point: [0.5, 15.5], color: 'muted', label: '$15.5$', anchor: 'e'}, {id: 't1', point: [1.7, 1.1], color: 'muted', label: '$1.1$', anchor: 'n'}, {id: 't2', point: [3, 18], color: 'muted', label: '$18$', anchor: 'w'}]}] },
      { say: "S x x is the sum of x squared, minus the sum of x, squared, over n. It measures how spread out the x values are.",
        t: "$S_{xx} = \\sum x^2 - \\frac{(\\sum x)^2}{n}$: the spread of $x$.",
        do: [{math: 'S_{xx} = \\sum x^2 - \\dfrac{\\left(\\sum x\\right)^2}{n}', id: 'sxx'}].concat(noBAX('ba').concat([{fade: 't0'}, {fade: 't1'}, {fade: 't2'}, {draw: sc('s').concat(means('m'))}, {draw: dev('d'), at: 2.5}, {draw: {id: 'dl', label: [1.6, 31], text: 'spread of $x$', color: 'blue'}, at: 2.5}])) },
      { say: "S x y is the sum of x y, minus the sum of x times the sum of y, over n. It measures how x and y move together: positive when they rise together.",
        t: "$S_{xy} = \\sum xy - \\frac{\\sum x\\sum y}{n}$: how $x$ and $y$ move together.",
        do: [{math: 'S_{xy} = \\sum xy - \\dfrac{\\sum x\\sum y}{n}', id: 'sxy'}].concat([{fade: 'dl'}].concat(gone('d', 5), [{draw: box('g')}, {draw: {id: 'gl', label: [1.6, 31], text: 'rise together: all positive', color: 'green'}, at: 3}])) },
      { say: "Then the gradient b is S x y over S x x, and the intercept a is y bar minus b x bar. The line is y equals a plus b x.",
        t: "$b = \\dfrac{S_{xy}}{S_{xx}}$, $\\ a = \\bar y - b\\bar x$, $\\ y = a + bx$.",
        do: [{math: 'b = \\dfrac{S_{xy}}{S_{xx}},\\qquad a = \\bar y - b\\bar x', id: 'ab'}, {box: 'ab'}].concat([{fade: 'gl'}].concat(goneB('g'), [{draw: {id: 'rl', fn: '20 + 5.6667*(x - 1.6)', domain: [0.2, 3.35], color: 'blue'}}])), pause: 1.4 },
      { say: "So why do these work? First, the intercept. a equals y bar minus b x bar says the line passes through the mean point, x bar, y bar. For any gradient, that's the best height: it makes the residuals average out to nought.",
        t: "$a = \\bar y - b\\bar x$ puts the line through $(\\bar x, \\bar y)$: the residuals average to $0$.",
        do: [{clear: 'board'}, {text: 'The line passes through $(\\bar x, \\bar y)$.', id: 'm', tone: 'accent'}, {draw: {id: 'mpt', point: [1.6, 20], color: 'pink', label: '$(\\bar x, \\bar y)$', anchor: 'nw'}}] },
      { say: "Now pivot the line about the mean point. The sum of squares turns out to be a quadratic in the gradient: S y y, minus two b S x y, plus b squared S x x.",
        t: "Through $(\\bar x, \\bar y)$: $\\sum(\\text{residual})^2 = S_{yy} - 2bS_{xy} + b^2S_{xx}$.",
        do: [{math: '\\text{SS}(b) = S_{yy} - 2bS_{xy} + b^2S_{xx}', id: 'q'}, {draw: {id: 'ss', fn: '30 - 34*x + 10*x^2', domain: [0, 3.4], color: 'yellow', label: '$\\text{SS}(b)$'}}].concat([{fade: 'rl'}, {fade: 'mpt'}, {fade: 'mx'}, {fade: 'my'}, {draw: BAX('bb')}].concat(gone('s', 5))) },
      { say: "That's a U shaped parabola in b, and the bottom of a U is halfway between its roots, at b equals S x y over S x x. That's exactly where the sum of squares is smallest.",
        t: "The minimum of the parabola is at $b = \\frac{S_{xy}}{S_{xx}}$.",
        do: [{math: '\\text{minimum at } b = \\dfrac{S_{xy}}{S_{xx}}', id: 'mn'}, {box: 'mn'}, {draw: {id: 'mp', point: [1.7, 1.1], label: '$1.7$', color: 'pink'}}, {draw: [{id: 'ch', seg: [[0.7566, 10], [2.6434, 10]], color: 'blue', dashed: true}, {id: 'ch1', point: [0.7566, 10], color: 'blue'}, {id: 'ch2', point: [2.6434, 10], color: 'blue'}, {id: 'chm', seg: [[1.7, 1.1], [1.7, 10]], color: 'pink', dashed: true}]}], pause: 1.4 },
      { say: "Let's do it for the seedlings. Sum of x is fifteen, sum of y is thirty, sum of x squared is fifty-five, sum of x y is a hundred and seven, and n is five.",
        t: "$\\sum x = 15$, $\\sum y = 30$, $\\sum x^2 = 55$, $\\sum xy = 107$, $n = 5$.",
        do: [{clear: 'board'}, {text: '$\\sum x = 15$, $\\sum y = 30$, $\\sum x^2 = 55$, $\\sum xy = 107$, $n = 5$', id: 'd'}].concat(noBAX('bb').concat([{fade: 'ss'}, {fade: 'mp'}, {fade: 'ch'}, {fade: 'ch1'}, {fade: 'ch2'}, {fade: 'chm'}, {draw: sc('u').concat(means('n')), at: 0.6}])) },
      { say: "S x x is fifty-five minus fifteen squared over five, which is fifty-five minus forty-five, ten.",
        t: "$S_{xx} = 55 - \\frac{15^2}{5} = 10$.",
        do: [{math: 'S_{xx} = 55 - 45 = 10', id: 'e1'}, {draw: dev('dd')}, {draw: {id: 'el', label: [1.6, 31], text: '$S_{xx} = 10$', color: 'blue'}}] },
      { say: "S x y is a hundred and seven minus fifteen times thirty over five, which is a hundred and seven minus ninety, seventeen.",
        t: "$S_{xy} = 107 - \\frac{15 \\times 30}{5} = 17$.",
        do: [{math: 'S_{xy} = 107 - 90 = 17', id: 'e2'}].concat([{fade: 'el'}].concat(gone('dd', 5), [{draw: box('h')}, {draw: {id: 'hl', label: [1.6, 31], text: '$S_{xy} = 17$', color: 'green'}}])) },
      { say: "So b is seventeen over ten, one point seven. The means are three and six, so a is six minus one point seven times three, nought point nine.",
        t: "$b = 1.7$; $a = 6 - 1.7(3) = 0.9$.",
        do: [{math: 'b = 1.7,\\quad a = 6 - 1.7(3) = 0.9', id: 'e3'}].concat([{fade: 'hl'}].concat(goneB('h'), [{draw: [{id: 'rl2', fn: '20 + 5.6667*(x - 1.6)', domain: [0.2, 3.35], color: 'blue'}, {id: 'mp2', point: [1.6, 20], color: 'pink', label: '$(3, 6)$', anchor: 'nw'}]}])) },
      { say: "The regression line is y equals nought point nine plus one point seven x. The same line we found by turning.",
        t: "$y = 0.9 + 1.7x$.",
        do: [{math: 'y = 0.9 + 1.7x', id: 'e4'}, {box: 'e4'}, {draw: {id: 'rle', label: [2.4, 28], text: '$y = 0.9 + 1.7x$', color: 'blue', anchor: 'w'}}], pause: 1.4 },
      { say: "And in context: each extra hour of light goes with about one point seven centimetres more growth. That's what the gradient means.",
        do: [{text: 'Each extra hour: about $1.7$ cm more growth.', tone: 'good'}, {draw: [{id: 'st1', seg: [[1.6, 20], [2.2, 20]], color: 'yellow', label: '$+1$ hour', anchor: 's'}, {id: 'st2', seg: [[2.2, 20], [2.2, 23.4]], color: 'yellow', label: '$+1.7$ cm', anchor: 'e'}]}] },
      { say: "Your turn. For eight pairs of data, the sum of x is forty, the sum of y is ninety-six, the sum of x squared is two hundred and forty, and the sum of x y is five hundred and twenty. Find the regression line of y on x.",
        t: "Your turn: $n = 8$, $\\sum x = 40$, $\\sum y = 96$, $\\sum x^2 = 240$, $\\sum xy = 520$. Find the regression line of $y$ on $x$.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n = 8$, $\\sum x = 40$, $\\sum y = 96$, $\\sum x^2 = 240$, $\\sum xy = 520$. Find the regression line of $y$ on $x$.', seconds: 40}] },
      { say: "S x x is two hundred and forty minus two hundred, forty. S x y is five hundred and twenty minus four hundred and eighty, forty. So b is one. The means are five and twelve, so a is seven. The line is y equals seven plus x.",
        t: "$S_{xx} = 40$, $S_{xy} = 40$, $b = 1$, $a = 12 - 5 = 7$: $y = 7 + x$.",
        do: [{answer: '$y = 7 + x$'}], pause: 1.4 },
      { say: "The trap: using the sum of x squared where you need S x x. The sum of x squared is fifty-five, but the spread is only ten.",
        do: [{title: 'Watch out'}, {math: 'b = \\dfrac{107}{55}', id: 'x'}, {strike: 'x'}, {math: 'b = \\dfrac{S_{xy}}{S_{xx}} = \\dfrac{17}{10}', id: 'xr'}, {draw: [{rect: [[0.3, 24], 2.75, 1.6], fill: true, color: 'pink'}, {label: [1.675, 27.4], text: '$\\sum x^2 = 55$', color: 'pink'}, {rect: [[0.3, 16], 0.5, 1.6], fill: true, color: 'green'}, {label: [0.9, 16.8], text: '$S_{xx} = 10$', color: 'green', anchor: 'e'}]}] },
      { say: "So: find S x x and S x y, then b is their ratio, and the line goes through the mean point.",
        do: [{text: '$b = S_{xy}/S_{xx}$, and the line passes through $(\\bar x, \\bar y)$.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: sc('v').concat(means('o'), [{fn: '20 + 5.6667*(x - 1.6)', domain: [0.2, 3.35], color: 'blue'}, {point: [1.6, 20], color: 'pink', label: '$(\\bar x, \\bar y)$', anchor: 'nw'}])}], pause: 1.6 }
    ] },

    { part: 'Residuals and the shape of the data', k: [3], layout: 'split', figure: {view: [0, 6, -3, 3], axes: true}, beats: [
      { say: "A regression line always exists, even for data that isn't straight at all. So how can we tell whether a straight line was a good idea? Look at what it leaves behind: the residuals.",
        do: [{title: 'Reading the residuals'}, {draw: [{id: 'z0l', seg: [[0, 0], [6, 0]], color: 'muted'}, {id: 'z0t', label: [5.3, 0.35], text: 'residual $0$', color: 'muted'}]}] },
      { say: "A residual is the observed y minus the predicted y. Positive means the point is above the line. Negative means it's below.",
        t: "Residual $=$ observed $y$ $-$ predicted $y$.",
        do: [{math: '\\text{residual} = y - (a + bx)', id: 'r'}, {box: 'r'}, {draw: [{id: 'ra', vector: [[0.8, 0], [0.8, 1.6]], color: 'green', label: 'above: $+$', anchor: 'e', labelAt: 1}, {id: 'rb', vector: [[0.8, 0], [0.8, -1.6]], color: 'pink', label: 'below: $-$', anchor: 'e', labelAt: 1}], at: 3}], pause: 1.2 },
      { say: "For the seedlings, at x equals one the line predicts two point six, and the seedling grew three. So the residual is nought point four.",
        t: "At $x = 1$: predicted $2.6$, observed $3$, residual $0.4$.",
        do: [{math: 'x = 1:\\ 3 - 2.6 = 0.4', id: 'e1'}, {fade: 'ra'}, {fade: 'rb'}, {draw: {id: 'r1v', vector: [[1, 0], [1, 0.4]], color: 'green', label: '$0.4$', anchor: 'e', labelAt: 1}}] },
      { say: "Doing all five gives nought point four, minus nought point three, nought, minus nought point seven and nought point six. Notice they add up to nought. They always do, because the line goes through the mean point.",
        t: "Residuals: $0.4,\\ -0.3,\\ 0,\\ -0.7,\\ 0.6$. They add to $0$.",
        do: [{table: [['$x$', '1', '2', '3', '4', '5'], ['residual', '0.4', '-0.3', '0', '-0.7', '0.6']]}, {draw: [{id: 'z', seg: [[0, 0], [6, 0]], color: 'muted'}, {id: 'q0', point: [1, 0.4], color: 'yellow'}, {id: 'q1', point: [2, -0.3], color: 'yellow'}, {id: 'q2', point: [3, 0], color: 'yellow'}, {id: 'q3', point: [4, -0.7], color: 'yellow'}, {id: 'q4', point: [5, 0.6], color: 'yellow'}]}, {fade: 'r1v'}, {fade: 'z0t'}] },
      { say: "Now plot the residuals against x. Here they're scattered above and below nought with no pattern. That's what a good straight line model leaves: just random noise.",
        do: [{text: 'Random scatter about $0$: a linear model fits.', id: 'g', tone: 'good'}, {highlight: 'q0'}, {highlight: 'q1'}, {highlight: 'q2'}, {highlight: 'q3'}, {highlight: 'q4'}, {draw: {id: 'np', label: [3, 2.2], text: 'no pattern', color: 'green'}, at: 3}] },
      { say: "So why do the residuals always add to nought? Their sum is the sum of y, minus n a, minus b times the sum of x. Divide by n, and that's y bar minus a minus b x bar, which is nought, because a is y bar minus b x bar.",
        t: "$\\sum(y - a - bx) = n(\\bar y - a - b\\bar x) = 0$, since $a = \\bar y - b\\bar x$.",
        do: [{math: '\\sum(y - a - bx) = n(\\bar y - a - b\\bar x) = 0', id: 'z0'}, {fade: 'np'}, {draw: [{id: 'v0', seg: [[1, 0], [1, 0.4]], color: 'green'}, {id: 'v4', seg: [[5, 0], [5, 0.6]], color: 'green'}, {id: 'v1', seg: [[2, 0], [2, -0.3]], color: 'pink'}, {id: 'v3', seg: [[4, 0], [4, -0.7]], color: 'pink'}, {id: 'vp', label: [3, 1.4], text: '$0.4 + 0.6 = 1$ above', color: 'green'}, {id: 'vn', label: [3, -1.6], text: '$0.3 + 0.7 = 1$ below', color: 'pink'}]}], pause: 1.2 },
      { say: "Compare a curve. Take y equals x squared at x equals one to five, and force a straight line through it. The line is y equals minus seven plus six x.",
        t: "Data $y = x^2$ at $x = 1, \\dots, 5$: the line is $y = -7 + 6x$.",
        do: [{clear: 'board'}, {math: 'y = -7 + 6x', id: 'c1'}, {fade: 'q0'}, {fade: 'q1'}, {fade: 'q2'}, {fade: 'q3'}, {fade: 'q4'}, {fade: 'v0'}, {fade: 'v4'}, {fade: 'v1'}, {fade: 'v3'}, {fade: 'vp'}, {fade: 'vn'}] },
      { say: "Its residuals are two, minus one, minus two, minus one, two. Plot them, and they make a clear U shape: above, below, below, below, above.",
        t: "Residuals: $2, -1, -2, -1, 2$: a U shape.",
        do: [{draw: [{id: 'u0', point: [1, 2], color: 'pink'}, {id: 'u1', point: [2, -1], color: 'pink'}, {id: 'u2', point: [3, -2], color: 'pink'}, {id: 'u3', point: [4, -1], color: 'pink'}, {id: 'u4', point: [5, 2], color: 'pink'}, {id: 'uc', fn: '0.5*(x-3)^2 - 2', domain: [0.6, 5.4], color: 'pink', dashed: true}]}] },
      { say: "A pattern in the residuals means the line is missing something systematic. Here the data curves, so a curve would fit better.",
        do: [{text: 'A pattern in the residuals: try a curve.', id: 'p', tone: 'accent'}, {box: 'p'}, {highlight: 'uc'}], pause: 1.4 },
      { say: "Your turn. A regression line is y equals two plus three x. At x equals four, the observed y is fifteen. Find the residual, and say whether the point is above or below the line.",
        t: "Your turn: $y = 2 + 3x$; at $x = 4$ the observed $y$ is $15$. Find the residual.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: the line is $y = 2 + 3x$; at $x = 4$ the observed $y$ is $15$. Find the residual. Above or below the line?', seconds: 20}] },
      { say: "The line predicts fourteen. Fifteen minus fourteen is one, positive, so the point is one above the line.",
        t: "Predicted $14$; residual $15 - 14 = 1$: above the line.",
        do: [{answer: '$1$, above the line'}, {draw: [{seg: [[0, 0], [6, 0]], color: 'muted'}, {id: 'an', vector: [[4, 0], [4, 1]], color: 'green', label: '$15 - 14 = 1$', anchor: 'e', labelAt: 1}, {point: [4, 1], color: 'green', label: 'above', anchor: 'n'}]}], pause: 1.4 },
      { say: "Watch the order. It's observed minus predicted. Predicted minus observed flips every sign, and your above and below will be the wrong way round.",
        do: [{title: 'Watch out'}, {math: '\\text{residual} = 14 - 15', id: 'x'}, {strike: 'x'}, {math: '\\text{residual} = 15 - 14 = 1', id: 'xr'}, {draw: [{point: [4, -1], color: 'pink'}, {label: [3.85, -1], text: '$14 - 15$: wrong side', color: 'pink', anchor: 'w'}]}] },
      { say: "So: residual is observed minus predicted. Random scatter supports a straight line. A pattern says try a curve.",
        do: [{text: 'Random residuals: linear fits. Pattern: a curve would fit better.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{seg: [[0, 0], [6, 0]], color: 'muted'}, {point: [0.6, 0.5], color: 'green'}, {point: [1.1, -0.6], color: 'green'}, {point: [1.6, 0.2], color: 'green'}, {point: [2.1, -0.3], color: 'green'}, {point: [2.6, 0.6], color: 'green'}, {label: [1.6, 2.2], text: 'linear fits', color: 'green'},
            {fn: '0.9*(x - 4.5)^2 - 1.5', domain: [3.2, 5.8], color: 'pink', dashed: true}, {point: [3.5, -0.6], color: 'pink'}, {point: [4.5, -1.5], color: 'pink'}, {point: [5.5, -0.6], color: 'pink'}, {label: [4.5, 2.2], text: 'try a curve', color: 'pink'}]}], pause: 1.6 }
    ] },

    { part: 'Outliers', k: [4], layout: 'split', figure: {view: [0, 7, 0, 13], axes: true}, beats: [
      { say: "Sometimes one point sits well away from the rest. Maybe someone wrote down a number wrong. How do we spot it, and what should we do about it?",
        do: [{title: 'Outliers'}, {draw: [{id: 'a0', point: [1, 3], color: 'yellow'}, {id: 'a1', point: [2, 4], color: 'yellow'}, {id: 'a3', point: [4, 7], color: 'yellow'}, {id: 'a4', point: [5, 10], color: 'yellow'}, {id: 'a5', point: [6, 11], color: 'yellow'}]}, {draw: {id: 'a2', point: [3, 11], color: 'pink', label: '?'}, at: 3}] },
      { say: "Here's a set of six points. Five of them lie near a line. But look at the third one, at x equals three. It's sitting much higher than the others.",
        do: [{table: [['$x$', '1', '2', '3', '4', '5', '6'], ['$y$', '3', '4', '11', '7', '10', '11']]}, {highlight: 'a2'}] },
      { say: "The regression line through all six is y equals two point two seven plus one point five four x. Now the residuals.",
        t: "With all six points: $y = 2.27 + 1.54x$.",
        do: [{math: 'y = 2.27 + 1.54x', id: 'l1'}, {draw: {id: 'L1', fn: '2.2667 + 1.5429*x', domain: [0, 7], color: 'blue'}}] },
      { say: "They're minus nought point eight one, minus one point three five, four point one nought, minus one point four four, nought point nought two and minus nought point five two. One of these is not like the others.",
        t: "Residuals: $-0.81, -1.35, 4.10, -1.44, 0.02, -0.52$.",
        do: [{table: [['$x$', '1', '2', '3', '4', '5', '6'], ['res.', '-0.81', '-1.35', '4.10', '-1.44', '0.02', '-0.52']], id: 'rt'}, {draw: [{id: 'e0', seg: [[1, 3], [1, 3.81]], color: 'muted', dashed: true}, {id: 'e1', seg: [[2, 4], [2, 5.352]], color: 'muted', dashed: true}, {id: 'e2', seg: [[3, 11], [3, 6.895]], color: 'pink'}, {id: 'e3', seg: [[4, 7], [4, 8.438]], color: 'muted', dashed: true}, {id: 'e4', seg: [[5, 10], [5, 9.981]], color: 'muted', dashed: true}, {id: 'e5', seg: [[6, 11], [6, 11.524]], color: 'muted', dashed: true}]}] },
      { say: "A point with a much bigger residual than the rest is a possible outlier. Four point one is roughly three times any other residual.",
        do: [{text: 'Much larger residual: a possible outlier.', id: 'o', tone: 'accent'}, {box: 'o'}, {highlight: 'e2'}, {draw: {id: 'e2l', label: [3.15, 9], text: '$4.10$', color: 'pink', anchor: 'e'}}], pause: 1.2 },
      { say: "And notice what it did to the line. It dragged the line up towards itself, so now most of the other points sit below it, with negative residuals.",
        do: [{text: 'It pulls the line towards itself.', tone: 'muted'}, {draw: {id: 'pull', vector: [[3, 6.9], [3, 9.6]], color: 'pink'}}, {highlight: 'e0', at: 3}, {highlight: 'e1', at: 3}, {highlight: 'e3', at: 3}, {highlight: 'e5', at: 3}] },
      { say: "So what do we do? First, check it. If it's a mistake in recording, remove it and fit the line again. If it's a real value, keep it, and say it's unusual.",
        do: [{clear: 'board'}, {list: ['Check the point.', 'An error: remove it and refit.', 'Genuine: keep it and comment.']}, {fade: 'pull'}, {draw: {id: 'ring', param: ['3 + 0.3*cos(t)', '11 + 0.75*sin(t)'], t: [0, 6.2832], color: 'yellow', label: 'check it', anchor: 'e'}}] },
      { say: "Say this one was a typing error. Without it, the line becomes y equals nought point nine three plus one point six nine x, and it runs right through the other five.",
        t: "Without $(3, 11)$: $y = 0.93 + 1.69x$.",
        do: [{fade: 'a2'}, {fade: 'L1'}, {math: 'y = 0.93 + 1.69x', id: 'l2'}, {box: 'l2'}, {draw: {id: 'L2', fn: '0.9302 + 1.6860*x', domain: [0, 7], color: 'green'}}, {fade: 'ring'}, {fade: 'e0'}, {fade: 'e1'}, {fade: 'e2'}, {fade: 'e2l'}, {fade: 'e3'}, {fade: 'e4'}, {fade: 'e5'}], pause: 1.4 },
      { say: "Look at the difference it makes to the fit. With the outlier, the sum of the squared residuals was about twenty-one point seven. Without it, about one point one. One bad point was doing almost all the damage.",
        t: "Sum of squared residuals: with the outlier $\\approx 21.7$; without it $\\approx 1.10$.",
        do: [{math: '\\textstyle\\sum(\\text{residual})^2: 21.7 \\to 1.10', id: 'rs'}, {draw: [{seg: [[1, 3], [1, 2.616]], color: 'green'}, {seg: [[2, 4], [2, 4.302]], color: 'green'}, {seg: [[4, 7], [4, 7.674]], color: 'green'}, {seg: [[5, 10], [5, 9.36]], color: 'green'}, {seg: [[6, 11], [6, 11.046]], color: 'green'}, {label: [2, 11.5], text: 'tiny misses: $1.10$', color: 'green'}]}] },
      { say: "Your turn. The residuals from a regression are nought point two, minus nought point five, nought point three, minus five point one, and nought point four. Which point is a possible outlier, and what should you do?",
        t: "Your turn: residuals $0.2, -0.5, 0.3, -5.1, 0.4$. Which point is a possible outlier, and what next?",
        do: [{clear: 'all'}, {try: 'Pause the video and try: residuals $0.2,\\ -0.5,\\ 0.3,\\ -5.1,\\ 0.4$. Which is a possible outlier? What should you do?', seconds: 20}, {draw: [{seg: [[0.3, 7.5], [6.7, 7.5]], color: 'muted'}, {label: [6, 6.8], text: 'residual $0$', color: 'muted'}, {point: [1, 7.7], color: 'yellow'}, {point: [2, 7], color: 'yellow'}, {point: [3, 7.8], color: 'yellow'}, {id: 'o4', point: [4, 2.4], color: 'yellow'}, {point: [5, 7.9], color: 'yellow'}]}] },
      { say: "The fourth point, with residual minus five point one. It's far below the line. Check it. If it's an error, remove it and recalculate the line.",
        do: [{answer: 'The fourth point ($-5.1$). Check it; if it is an error, remove it and refit.'}, {draw: {id: 'o4b', point: [4, 2.4], color: 'pink', label: '$-5.1$', anchor: 'e'}}], pause: 1.4 },
      { say: "Don't just delete a point because it doesn't fit. Real data can be surprising, and throwing it away without a reason is cheating.",
        do: [{title: 'Watch out'}, {text: 'Delete any point that does not fit.', id: 'x'}, {strike: 'x'}, {text: 'Remove it only if it is an error.', tone: 'good'}] },
      { say: "So: a residual much bigger than the others marks a possible outlier. Check it, and refit only if it's an error.",
        do: [{text: 'Big residual: possible outlier. Check it; refit if it is an error.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {highlight: 'o4b'}], pause: 1.6 }
    ] },

    { part: 'The residual sum of squares', k: [5], layout: 'split', figure: {view: [0, 3.4, -2, 32], axes: true}, beats: [
      { say: "Last part. We said the regression line makes the sum of the squared residuals as small as possible. That smallest value has a name: the residual sum of squares, R S S. It measures how well the line fits.",
        do: [{title: 'Residual sum of squares'}, {text: '$\\text{RSS} = \\sum(\\text{residual})^2$ for the regression line.', id: 'd'}, {draw: [{id: 'ss0', fn: '30 - 34*x + 10*x^2', domain: [0, 3.4], color: 'yellow', dashed: true}, {id: 'mp0', point: [1.7, 1.1], color: 'pink', label: 'smallest', anchor: 'n'}]}] },
      { say: "For the seedlings, square the residuals: nought point one six, nought point nought nine, nought, nought point four nine, nought point three six. They add to one point one.",
        t: "$0.16 + 0.09 + 0 + 0.49 + 0.36 = 1.1$.",
        do: [{math: '0.4^2 + 0.3^2 + 0^2 + 0.7^2 + 0.6^2 = 1.1', id: 'e1'}, {draw: [{id: 'k0', rect: [[1, 27], 0.32, 1.6], fill: true, color: 'pink'}, {id: 'k1', rect: [[1.32, 27], 0.18, 1.6], fill: true, color: 'blue'}, {id: 'k3', rect: [[1.5, 27], 0.98, 1.6], fill: true, color: 'pink'}, {id: 'k4', rect: [[2.48, 27], 0.72, 1.6], fill: true, color: 'blue'}, {id: 'kl', label: [2.1, 25.5], text: 'total $1.1$', color: 'white', anchor: 's'}]}] },
      { say: "But there's a shortcut that doesn't need every residual. R S S equals S y y minus S x y squared over S x x.",
        t: "$\\text{RSS} = S_{yy} - \\dfrac{(S_{xy})^2}{S_{xx}}$.",
        do: [{math: '\\text{RSS} = S_{yy} - \\dfrac{\\left(S_{xy}\\right)^2}{S_{xx}}', id: 'f'}, {box: 'f'}, {fade: 'k0'}, {fade: 'k1'}, {fade: 'k3'}, {fade: 'k4'}, {fade: 'kl'}, {highlight: 'mp0'}], pause: 1.4 },
      { say: "Why? Remember the parabola: the sum of squares was S y y minus two b S x y plus b squared S x x. Put in the best b, S x y over S x x, and it simplifies to exactly this.",
        t: "$\\text{SS}(b) = S_{yy} - 2bS_{xy} + b^2S_{xx}$ at $b = \\frac{S_{xy}}{S_{xx}}$ gives $S_{yy} - \\frac{S_{xy}^2}{S_{xx}}$.",
        do: [{math: 'S_{yy} - 2\\tfrac{S_{xy}}{S_{xx}}S_{xy} + \\tfrac{S_{xy}^2}{S_{xx}^2}S_{xx}', id: 'w'}, {draw: [{id: 'ss', fn: '30 - 34*x + 10*x^2', domain: [0, 3.4], color: 'yellow'}, {id: 'mp', point: [1.7, 1.1], label: '$\\text{RSS}$', color: 'pink'}]}, {fade: 'ss0'}, {fade: 'mp0'}] },
      { say: "So the residual sum of squares is just the height of the bottom of that U.",
        do: [{replace: 'w', math: '= S_{yy} - \\dfrac{S_{xy}^2}{S_{xx}}'}, {draw: [{id: 'hb', seg: [[0, 1.1], [1.7, 1.1]], color: 'pink', dashed: true}]}, {highlight: 'mp'}] },
      { say: "Check it. The sum of y squared is two hundred and ten, so S y y is two hundred and ten minus thirty squared over five, thirty.",
        t: "$S_{yy} = 210 - \\frac{30^2}{5} = 30$.",
        do: [{clear: 'board'}, {math: 'S_{yy} = 210 - 180 = 30', id: 'c1'}, {draw: {id: 'sy', point: [0, 30], color: 'blue', label: '$b = 0$: $S_{yy} = 30$', anchor: 'e'}}] },
      { say: "Then thirty minus seventeen squared over ten is thirty minus twenty-eight point nine, which is one point one. It matches.",
        t: "$\\text{RSS} = 30 - \\frac{17^2}{10} = 1.1$.",
        do: [{math: '\\text{RSS} = 30 - \\dfrac{289}{10} = 1.1', id: 'c2'}, {box: 'c2'}, {highlight: 'mp'}], pause: 1.4 },
      { say: "What does it tell us? S y y is the total variation in y. Most of it, twenty-eight point nine, is explained by the line. Only one point one is left over. A small R S S compared with S y y means a close fit.",
        do: [{text: 'Small RSS compared with $S_{yy}$: a close fit.', tone: 'good'}, {draw: [{id: 'ex1', seg: [[2.9, 1.1], [2.9, 30]], color: 'green', label: 'explained $28.9$', anchor: 'w', labelAt: 0.6}, {id: 'ex2', seg: [[3.05, 0], [3.05, 1.1]], color: 'pink'}, {id: 'ex3', label: [3.05, 2.5], text: '$1.1$ left', color: 'pink', anchor: 'n'}]}] },
      { say: "Your turn. Back to the eight pairs, with S x x and S x y both forty. Now the sum of y squared is twelve hundred, and the sum of y is ninety-six. Find the residual sum of squares.",
        t: "Your turn: $n = 8$, $S_{xx} = S_{xy} = 40$, $\\sum y = 96$, $\\sum y^2 = 1200$. Find the RSS.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n = 8$, $S_{xx} = 40$, $S_{xy} = 40$, $\\sum y = 96$, $\\sum y^2 = 1200$. Find the RSS.', seconds: 30}] },
      { say: "S y y is twelve hundred minus ninety-six squared over eight, which is forty-eight. Then forty-eight minus forty squared over forty is forty-eight minus forty, eight.",
        t: "$S_{yy} = 1200 - 1152 = 48$; $\\text{RSS} = 48 - \\frac{40^2}{40} = 8$.",
        do: [{answer: '$\\text{RSS} = 8$'}, {draw: [{fn: '48 - 80*x + 40*x^2', domain: [0.25, 1.75], color: 'yellow'}, {point: [1, 8], color: 'green', label: '$\\text{RSS} = 8$', anchor: 's'}]}], pause: 1.4 },
      { say: "The usual slip is forgetting to square S x y. That gives thirty minus one point seven, twenty-eight point three, which would say the line hardly fits at all. Square S x y first.",
        do: [{title: 'Watch out'}, {math: '30 - \\dfrac{17}{10}', id: 'x'}, {strike: 'x'}, {math: '30 - \\dfrac{17^2}{10}', id: 'xr'}, {clear: 'figure'}, {draw: [{fn: '30 - 34*x + 10*x^2', domain: [0, 3.4], color: 'yellow'}, {id: 'gp', point: [1.7, 1.1], color: 'green', label: '$1.1$', anchor: 'n'}, {point: [1.7, 28.3], color: 'pink', label: '$28.3$?', anchor: 'e'}]}] },
      { say: "So: the residual sum of squares is S y y minus S x y squared over S x x, the smallest possible sum of squared residuals.",
        do: [{math: '\\text{RSS} = S_{yy} - \\dfrac{S_{xy}^2}{S_{xx}}', id: 'tk'}, {box: 'tk'}, {highlight: 'gp'}], pause: 1.6 }
    ] }
  ] };
})();
