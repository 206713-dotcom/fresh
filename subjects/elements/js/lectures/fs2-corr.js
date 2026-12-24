/* Elements lecture: Correlation (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-corr",
 "viz": [
  "scatter",
  {
   "r": 0.75,
   "line": true,
   "seed": 17
  }
 ],
 "iv": {
  "2": [
   "table",
   {
    "h": [
     "x rank",
     "y rank",
     "d",
     "d²"
    ],
    "r": [
     [
      "1",
      "2",
      "−1",
      "1"
     ],
     [
      "2",
      "1",
      "1",
      "1"
     ],
     [
      "3",
      "4",
      "−1",
      "1"
     ],
     [
      "4",
      "3",
      "1",
      "1"
     ],
     [
      "5",
      "5",
      "0",
      "0"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to measure how strongly two things are linked. Do taller people have bigger hands? Do two judges at a talent show agree? And by the end, you'll be able to calculate two different correlation coefficients, choose the right one, and test whether a correlation is real. A bit of history: Charles Spearman, a psychologist, published his rank coefficient in 1904, because his data were rankings, not measurements. So we'll meet both kinds.",
 "ideas": [
  "So how do we measure a straight-line link? The product moment correlation coefficient, r, is S x y over the square root of S x x times S y y. It's always between minus one and one. One means a perfect line going up, minus one a perfect line going down, and zero means no straight-line link at all. Have a look at the scatter: the tighter the points hug a line, the closer r gets to one.",
  "Here's something useful. Coding doesn't change r. If you replace x by x minus a, over b, you're just sliding and stretching the axes, and the shape of the scatter stays the same. So r for the coded data is the same as r for the original data. That feels pretty reasonable. Just watch for a negative multiplier: that flips the sign of r.",
  "Now Spearman's coefficient. Rank each variable separately, from one to n. For each pair, find d, the difference between the two ranks. Then r s is one, minus six times the sum of d squared, over n times n squared minus one. Have a look at the table: rank, subtract, square, add.",
  "But what if two values are equal? Here's the rule. Tied values share the mean of the ranks they would have taken. So if two values tie for second and third place, they both get two and a half. When there are ties, the d squared formula is only approximate. So put the ranks into your calculator and find their product moment coefficient instead.",
  "So which one should you use? The product moment coefficient measures a straight-line link, and its test needs the data to come from a bivariate normal population. Spearman's works with ranks, so use it when you only have rankings, or when the link is curved but always goes up, or always goes down. In an exam, give the reason in context.",
  "Finally, the test. The null hypothesis is that the population correlation, rho, is zero. The alternative says rho is positive, negative, or just not zero. Then compare your coefficient with the critical value for your sample size and significance level, from the right table. And here's the surprising part: the product moment critical values only work if the population is bivariate normal. You don't need to check that formally, but you do need to know it."
 ],
 "examples": [
  {
   "q": "$S_{xx} = 40$, $S_{yy} = 90$ and $S_{xy} = 48$. Find the product moment correlation coefficient.",
   "steps": [
    "r = \\dfrac{48}{\\sqrt{40 \\times 90}}",
    "= \\dfrac{48}{60} = 0.8"
   ],
   "a": "0.8"
  },
  {
   "q": "Two judges rank $6$ entries, and $\\sum d^2 = 8$. Find Spearman's rank correlation coefficient.",
   "steps": [
    "r_s = 1 - \\dfrac{6 \\times 8}{6(36 - 1)}",
    "= 1 - \\dfrac{48}{210} = 0.771"
   ],
   "a": "0.771"
  },
  {
   "q": "Spearman's coefficient is $0.771$ for $n = 6$, and the one-tailed $5\\%$ critical value is $0.8286$. Conclude.",
   "steps": [
    "0.771 < 0.8286",
    "\\text{Do not reject } H_0: \\text{ no evidence of agreement between the judges}"
   ],
   "a": "\\text{not significant}"
  },
  {
   "q": "Data are coded with $u = \\dfrac{x - 100}{5}$ and $v = 2y + 3$. The PMCC between $u$ and $v$ is $0.83$. Find the PMCC between $x$ and $y$.",
   "steps": [
    "\\text{Linear coding with positive multipliers does not change } r",
    "r_{xy} = r_{uv} = 0.83"
   ],
   "a": "0.83",
   "say": [
    "Both codings just slide and stretch the axes by positive amounts, so the shape of the scatter doesn't change.",
    "So the correlation is still nought point eight three."
   ]
  },
  {
   "q": "Rank the values $12, 15, 15, 18, 20$ in ascending order.",
   "steps": [
    "15 \\text{ and } 15 \\text{ would take ranks } 2 \\text{ and } 3",
    "\\text{Each takes the mean, } \\tfrac{2 + 3}{2} = 2.5",
    "\\text{ranks: } 1,\\ 2.5,\\ 2.5,\\ 4,\\ 5"
   ],
   "a": "1,\\ 2.5,\\ 2.5,\\ 4,\\ 5",
   "say": [
    "The two fifteens would take ranks two and three.",
    "So they share the mean of those, two and a half.",
    "That gives ranks one, two and a half, two and a half, four and five. Notice the next rank is still four."
   ]
  },
  {
   "q": "For $10$ pairs of bivariate normal data, $r = 0.62$. Test $H_0: \\rho = 0$ against $H_1: \\rho > 0$ at the $5\\%$ level, given the critical value $0.5494$.",
   "steps": [
    "0.62 > 0.5494",
    "\\text{Reject } H_0: \\text{ there is evidence of positive correlation}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "Nought point six two is bigger than the critical value, nought point five four nine four.",
    "So we reject the null hypothesis: there's evidence of positive correlation in the population."
   ]
  }
 ]
});

/* The lesson's video, part by part (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  const b = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  /* points with ids p0, p1, ... and a way to move them all at once */
  const pts = (xs, ys, color, pre) => xs.map((x, i) => ({point: [x, ys[i]], color: color || 'blue', id: (pre || 'p') + i}));
  const move = (xs, ys, dur, at, pre) => xs.map((x, i) => Object.assign({animate: {id: (pre || 'p') + i, to: {point: [x, ys[i]]}, dur: dur || 1.6}}, at != null ? {at} : {}));
  const X = [2, 4, 5, 7, 8], Y = [50, 58, 62, 66, 74];

  EL.lec.specs['fs2-corr'].video = {asks: 2, scenes: [
    {part: 'The product moment correlation coefficient', k: [0], layout: 'split',
      figure: {view: [0, 10, 40, 80], axes: true, ticks: [2, 10], axisLabels: [R`x`, R`y`]},
      beats: [
        b("So today, we're going to measure how strongly two things are linked. And by the end, you'll be able to calculate two correlation coefficients, choose the right one, and test whether a correlation is real.",
          [{title: 'Measuring correlation'}, {draw: pts(X, Y)}]),
        b("Do students who revise for longer score higher? Here are five students: hours of revision, and their test score.",
          [{table: [[R`hours $x$`, '2', '4', '5', '7', '8'], [R`score $y$`, '50', '58', '62', '66', '74']]}, {highlight: 'p0'}, {highlight: 'p1'}, {highlight: 'p2'}, {highlight: 'p3'}, {highlight: 'p4'}]),
        b("The points climb from left to right, close to a straight line. We want one number that says how close.",
          [{draw: [{line: [[0, 42.842], [10, 79.684]], color: 'muted', dashed: true, id: 'ln'}, {label: [8.6, 46], text: 'how close?', color: 'yellow', id: 'lq'}]}]),
        b("Here's the idea. Draw a cross through the mean point: x bar is five point two, and y bar is sixty two.",
          [{fade: 'ln'}, {fade: 'lq'}, {draw: [{seg: [[5.2, 40], [5.2, 80]], color: 'muted', dashed: true, id: 'cx'}, {seg: [[0, 62], [10, 62]], color: 'muted', dashed: true, id: 'cy'}, {point: [5.2, 62], color: 'yellow', id: 'mp', label: R`$(\bar x, \bar y)$`, anchor: 'nw'}]}]),
        b("For each point, multiply how far it is from x bar, by how far it is from y bar. In the top right and bottom left, both distances have the same sign, so the product is positive. In the other two corners, it's negative.",
          [{draw: [{rect: [[5.2, 62], 4.8, 18], fill: true, color: 'green', id: 'q1', label: '+', anchor: 'c'}, {rect: [[0, 40], 5.2, 22], fill: true, color: 'green', id: 'q3', label: '+', anchor: 'c'}, {rect: [[0, 62], 5.2, 18], fill: true, color: 'pink', id: 'q2', label: '−', anchor: 'c'}, {rect: [[5.2, 40], 4.8, 22], fill: true, color: 'pink', id: 'q4', label: '−', anchor: 'c'}]}]),
        b("Add up all the products and you get S x y. Here every point is in a green corner, so S x y is large and positive.",
          [{math: R`S_{xy} = \sum (x - \bar x)(y - \bar y) = \sum xy - \dfrac{\sum x \sum y}{n}`}, {highlight: 'q1'}, {highlight: 'q3'}], {t: R`$S_{xy} = \sum(x - \bar x)(y - \bar y)$`}),
        b("But S x y depends on the units. So we divide by the square root of S x x times S y y. That gives the product moment correlation coefficient, r.",
          [{math: R`r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}`, id: 'r'}, {box: 'r'}, {highlight: 'p0'}, {highlight: 'p1'}, {highlight: 'p2'}, {highlight: 'p3'}, {highlight: 'p4'}], {pause: 1.4}),
        b("And r always lies between minus one and one. That's a result called the Cauchy Schwarz inequality: S x y squared can never beat S x x times S y y.",
          [{math: R`-1 \le r \le 1`}, {draw: {label: [8.5, 44], text: R`$|r| \le 1$`, color: 'yellow', id: 'rl'}}]),
        b("Watch what r measures. If the points lie exactly on a rising straight line, r is one.",
          [{fade: 'rl'}, {fade: 'q1'}, {fade: 'q2'}, {fade: 'q3'}, {fade: 'q4'}, {fade: 'cx'}, {fade: 'cy'}, {fade: 'mp'}, ...move(X, [48, 56, 60, 68, 72], 1.6),
            {draw: [{line: [[0, 40], [10, 80]], color: 'green', dashed: true, id: 'l1'}, {label: [2, 75], text: R`$r = 1$`, color: 'green', id: 'r1'}], at: 1.8}]),
        b("If they fall along a line, r is minus one. And if they're a shapeless cloud, r is close to nought.",
          [{fade: 'l1'}, {fade: 'r1'}, ...move(X, [72, 64, 60, 52, 48], 1.6), {draw: [{line: [[0, 80], [10, 40]], color: 'pink', dashed: true, id: 'l2'}, {label: [8, 75], text: R`$r = -1$`, color: 'pink', id: 'r2'}], at: 1.6},
            {fade: 'l2', at: 3.6}, {fade: 'r2', at: 3.6}, ...move(X, [60, 70, 52, 66, 56], 1.6, 3.8), {draw: {label: [8, 75], text: R`$r \approx 0$`, color: 'muted', id: 'r3'}, at: 5.4}]),
        b("Now back to our real data. Let's calculate r.",
          [{fade: 'r3'}, ...move(X, Y, 1.6), {clear: 'board'}, {math: R`\sum x = 26, \ \sum y = 310, \ \sum x^2 = 158, \ \sum y^2 = 19540, \ \sum xy = 1696`},
            {draw: [{seg: [[5.2, 40], [5.2, 80]], color: 'muted', dashed: true, id: 'c2x'}, {seg: [[0, 62], [10, 62]], color: 'muted', dashed: true, id: 'c2y'}], at: 1.6}]),
        b("S x x is one fifty eight, minus twenty six squared over five. That's twenty two point eight.",
          [{math: R`S_{xx} = 158 - \tfrac{26^2}{5} = 22.8`}, {draw: {seg: [[5.2, 42], [8, 42]], color: 'blue', id: 'dx', label: R`$x - \bar x$`, anchor: 's'}}]),
        b("S y y is nineteen thousand five hundred and forty, minus three hundred and ten squared over five. That's three hundred and twenty.",
          [{math: R`S_{yy} = 19540 - \tfrac{310^2}{5} = 320`}, {draw: {seg: [[9.2, 62], [9.2, 74]], color: 'pink', id: 'dy', label: R`$y - \bar y$`, anchor: 'w'}}]),
        b("S x y is sixteen ninety six, minus twenty six times three hundred and ten, over five. That's eighty four.",
          [{math: R`S_{xy} = 1696 - \tfrac{26 \times 310}{5} = 84`}, {draw: {rect: [[5.2, 62], 2.8, 12], fill: true, color: 'green', id: 'pr'}}]),
        b("So r is eighty four over the square root of twenty two point eight times three hundred and twenty. That's nought point nine eight three. Strong positive correlation.",
          [{math: R`r = \dfrac{84}{\sqrt{22.8 \times 320}} = 0.983`, id: 'a1'}, {box: 'a1'}, {fade: 'dx'}, {fade: 'dy'}, {fade: 'pr'}, {draw: {line: [[0, 42.842], [10, 79.684]], color: 'green', dashed: true, id: 'fl', label: R`$r = 0.983$`, anchor: 'n'}}], {pause: 1.4}),
        b("Your turn. S x x is fifty, S y y is seventy two, and S x y is minus fifty four. Find r, and describe the correlation.",
          [{try: R`Pause the video and try: $S_{xx} = 50$, $S_{yy} = 72$, $S_{xy} = -54$. Find $r$.`, seconds: 25}, {fade: 'fl'}, {fade: 'c2x'}, {fade: 'c2y'}, ...move(X, [70, 66, 58, 60, 50], 1.6)]),
        b("The square root of fifty times seventy two is sixty. So r is minus fifty four over sixty, which is minus nought point nine. Strong negative correlation.",
          [{answer: R`$r = \dfrac{-54}{\sqrt{3600}} = -0.9$`}, {draw: {label: [8, 76], text: 'strong negative', color: 'pink', id: 'sn'}}], {pause: 1.4}),
        b("Here's the slip. Saying r near nought means no relationship. These points lie on a perfect U shape, yet r is almost exactly nought, because r only measures straight line correlation.",
          [{clear: 'board'}, {fade: 'sn'}, ...move(X, [61.8, 47, 45, 51.8, 60.6], 1.6), {text: R`$r \approx 0$, so no relationship`, id: 'm'}, {strike: 'm'},
            {draw: [{fn: '1.8*(x-5.05)^2+45', domain: [1.3, 8.7], color: 'yellow', dashed: true}, {label: [5.05, 72], text: 'a perfect U', color: 'yellow'}], at: 1.8}]),
        b("So the takeaway. r measures how close the points are to a straight line, from minus one to one.",
          [{text: R`$r = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}$: closeness to a straight line, from $-1$ to $1$.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Coding', k: [1], layout: 'split',
      figure: {view: [0, 10, -4, 80], axes: true, ticks: [2, 20]},
      beats: [
        b("Big numbers make the sums messy. So data are often coded first. Does coding change r?",
          [{title: 'Coding'}, {draw: pts(X, Y)}]),
        b("Take our revision data, and code the scores with v equals y minus fifty, over two.",
          [{math: R`v = \dfrac{y - 50}{2}`}, {highlight: 'p0'}, {highlight: 'p1'}, {highlight: 'p2'}, {highlight: 'p3'}, {highlight: 'p4'}], {t: R`$v = \frac{y - 50}{2}$`}),
        b("Watch the points. Subtracting fifty slides them down. Dividing by two squashes them. But the pattern, how close they are to a line, doesn't change at all.",
          [{draw: pts(X, Y, 'muted', 'g')}, ...move(X, [0, 8, 12, 16, 24], 1.6, 1), ...move(X, [0, 4, 6, 8, 12], 1.6, 3),
            {draw: {label: [8.8, 32], text: R`$\div 2$`, color: 'yellow'}, at: 3}]),
        b("So r is unchanged by linear coding, as long as you don't multiply by a negative.",
          [{math: R`u = \dfrac{x - a}{b}, \ v = \dfrac{y - c}{d}, \ b, d > 0 \;\Rightarrow\; r_{uv} = r_{xy}`, id: 'r'}, {box: 'r'}], {pause: 1.4}),
        b("So why? Subtracting a constant doesn't change any distance from the mean. And dividing by d divides S v v by d squared, and S x v by d. In r, the d's cancel.",
          [{math: R`r_{xv} = \dfrac{S_{xy}/d}{\sqrt{S_{xx}\,S_{yy}/d^2}} = \dfrac{S_{xy}}{\sqrt{S_{xx}S_{yy}}}`}, {draw: [{seg: [[8, 62], [8, 74]], color: 'pink', label: R`$12$`, anchor: 'e'}, {seg: [[8, 6], [8, 12]], color: 'pink', label: R`$6$`, anchor: 'e'}]}]),
        b("Let's check it with numbers. The coded scores are nought, four, six, eight and twelve.",
          [{clear: 'board'}, {table: [[R`$x$`, '2', '4', '5', '7', '8'], [R`$v$`, '0', '4', '6', '8', '12']]}]),
        b("S v v is two sixty minus thirty squared over five, which is eighty. That's three twenty over four.",
          [{math: R`S_{vv} = 260 - \tfrac{30^2}{5} = 80 = \tfrac{320}{4}`}]),
        b("S x v is one ninety eight, minus twenty six times thirty over five, which is forty two. That's eighty four over two.",
          [{math: R`S_{xv} = 198 - \tfrac{26 \times 30}{5} = 42 = \tfrac{84}{2}`}]),
        b("So r is forty two over the square root of twenty two point eight times eighty. That's nought point nine eight three again. Exactly the same.",
          [{math: R`r = \dfrac{42}{\sqrt{22.8 \times 80}} = 0.983`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Data are coded with u equals x minus twenty, over ten, and v equals y minus a thousand, over fifty. The correlation between u and v is minus nought point six two. What's the correlation between x and y?",
          [{try: R`Pause the video and try: $u = \frac{x - 20}{10}$, $v = \frac{y - 1000}{50}$, $r_{uv} = -0.62$. Find $r_{xy}$.`, seconds: 20}, {clear: 'figure'},
            {draw: [...pts([2, 3.5, 5, 6.5, 8], [60, 66, 46, 52, 38], 'blue', 'u'), {label: [8.3, 72], text: R`$r_{uv} = -0.62$`, color: 'pink'}]}]),
        b("Both codings are linear, with positive divisors. So r is unchanged: minus nought point six two.",
          [{answer: R`$r_{xy} = -0.62$`}, {draw: {label: [8.3, 22], text: R`$r_{xy} = -0.62$`, color: 'green'}}], {pause: 1.4}),
        b("Here's the catch. If one coding multiplies by a negative, like v equals fifty minus y, the points flip upside down. The size of r stays the same, but its sign changes.",
          [{clear: 'figure'}, {draw: pts(X, [0, 4, 6, 8, 12])}, {animate: {id: 'p0', to: {point: [2, 12]}, dur: 1.4}, at: 1}, {animate: {id: 'p1', to: {point: [4, 8]}, dur: 1.4}, at: 1}, {animate: {id: 'p2', to: {point: [5, 6]}, dur: 1.4}, at: 1}, {animate: {id: 'p3', to: {point: [7, 4]}, dur: 1.4}, at: 1}, {animate: {id: 'p4', to: {point: [8, 0]}, dur: 1.4}, at: 1},
            {text: R`$v = 50 - y$: $\ r$ changes sign`, tone: 'muted'}]),
        b("And the slip is to scale r with the coding, like dividing r by two because y was divided by two. Coding never changes the size of r.",
          [{clear: 'board'}, {math: R`r_{xv} = \tfrac{0.983}{2}`, id: 'm'}, {strike: 'm'}]),
        b("So the takeaway. Linear coding, with positive multipliers, leaves r unchanged.",
          [{text: R`Linear coding leaves $r$ unchanged.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: "Spearman's rank correlation coefficient", k: [2], layout: 'split',
      figure: {view: [0, 8, 0, 8], axes: true, ticks: [1, 1], equal: true, axisLabels: [R`\text{A}`, R`\text{B}`]},
      beats: [
        b("Sometimes we don't have measurements at all, just an order. Two judges at a baking contest rank seven cakes from best to worst. Do they agree?",
          [{title: "Spearman's rank correlation"}, {draw: {line: [[0, 0], [8, 8]], color: 'muted', dashed: true, id: 'dg'}}]),
        b("Here are their rankings.",
          [{table: [['Cake', 'P', 'Q', 'R', 'S', 'T', 'U', 'V'], ['Judge A', '1', '2', '3', '4', '5', '6', '7'], ['Judge B', '2', '1', '4', '3', '7', '5', '6']]}]),
        b("If they agreed perfectly, every cake would sit on this diagonal line. Each judge's rank would match.",
          [{highlight: 'dg'}, {draw: pts([1, 2, 3, 4, 5, 6, 7], [1, 2, 3, 4, 5, 6, 7])}]),
        b("Now move each cake to its real pair of ranks. They're close to the line, but not on it.",
          move([1, 2, 3, 4, 5, 6, 7], [2, 1, 4, 3, 7, 5, 6], 1.8)),
        b("Spearman's idea is beautifully simple. Work out the product moment correlation coefficient of the ranks. And with ranks, the formula simplifies.",
          [{text: R`Spearman's $r_s$ is the PMCC of the ranks.`, tone: 'accent'}, {highlight: 'p0'}, {highlight: 'p1'}, {highlight: 'p2'}, {highlight: 'p3'}, {highlight: 'p4'}, {highlight: 'p5'}, {highlight: 'p6'}]),
        b("For each cake, find d, the difference in ranks. Then r s is one minus six times the sum of d squared, over n times n squared minus one.",
          [{math: R`r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}`, id: 'r'}, {box: 'r'}], {pause: 1.4}),
        b("So where does that come from? For the ranks one to n, S x x and S y y are both n times n squared minus one, over twelve. And S x y turns out to be S x x minus half the sum of d squared.",
          [{clear: 'board'}, {math: R`S_{xx} = S_{yy} = \dfrac{n(n^2 - 1)}{12}, \qquad S_{xy} = S_{xx} - \tfrac12\sum d^2`}]),
        b("So r is S x y over S x x, which is one minus the sum of d squared, over two S x x. Put in S x x, and out comes the six.",
          [{math: R`r_s = \dfrac{S_{xy}}{S_{xx}} = 1 - \dfrac{\sum d^2}{2S_{xx}} = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}`}], {pause: 1.2}),
        b("Let's do it. The differences are minus one, one, minus one, one, minus two, one and one.",
          [{clear: 'board'}, {table: [['A', '1', '2', '3', '4', '5', '6', '7'], ['B', '2', '1', '4', '3', '7', '5', '6'], [R`$d$`, '-1', '1', '-1', '1', '-2', '1', '1'], [R`$d^2$`, '1', '1', '1', '1', '4', '1', '1']]},
            {draw: [[1, 2], [2, 1], [3, 4], [4, 3], [5, 7], [6, 5], [7, 6]].map(([a, c], i) => ({seg: [[a, a], [a, c]], color: 'pink', id: 'd' + i}))}]),
        b("Square them and add: that's ten. And n is seven.",
          [{math: R`\sum d^2 = 10, \quad n = 7`}, {highlight: 'd4'}]),
        b("So r s is one minus sixty, over seven times forty eight. That's one minus sixty over three hundred and thirty six, which is nought point eight two one.",
          [{math: R`r_s = 1 - \dfrac{6 \times 10}{7 \times 48} = 0.821`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. A third judge ranks the cakes three, one, two, four, seven, six, five. Find Spearman's coefficient between judge A and this judge.",
          [{try: R`Pause the video and try: ranks $3, 1, 2, 4, 7, 6, 5$ against $1, 2, \dots, 7$.`, seconds: 40}, ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({fade: 'd' + i})),
            ...move([1, 2, 3, 4, 5, 6, 7], [3, 1, 2, 4, 7, 6, 5], 1.6)]),
        b("The differences are minus two, one, one, nought, minus two, nought and two. The squares add up to fourteen. So r s is one minus eighty four over three hundred and thirty six, which is nought point seven five.",
          [{answer: R`$\sum d^2 = 14$, $\ r_s = 1 - \tfrac{84}{336} = 0.75$`}, {draw: [[1, 3], [2, 1], [3, 2], [5, 7], [7, 5]].map(([a, c], i) => ({seg: [[a, a], [a, c]], color: 'pink', id: 'e' + i}))}], {pause: 1.4}),
        b("Here's the slip. Adding up d without squaring. The sum of d is always nought, because the ranks have the same total. That's exactly why we square.",
          [{clear: 'board'}, {math: R`\sum d = 0 \;\Rightarrow\; r_s = 1`, id: 'm'}, {strike: 'm'}, {highlight: 'e0'}, {highlight: 'e3'}, {highlight: 'e1', at: 2}, {highlight: 'e2', at: 2}, {highlight: 'e4', at: 2}]),
        b("And rank both variables the same way round, both from smallest to largest, or both from largest to smallest. Otherwise the sign comes out wrong.",
          [...[0, 1, 2, 3, 4].map((i) => ({fade: 'e' + i})), ...move([1, 2, 3, 4, 5, 6, 7], [5, 7, 6, 4, 1, 2, 3], 1.6),
            {draw: {label: [6.2, 7.2], text: R`$r_s < 0$`, color: 'pink', id: 'neg'}, at: 1.6}, {fade: 'neg', at: 4}, ...move([1, 2, 3, 4, 5, 6, 7], [3, 1, 2, 4, 7, 6, 5], 1.6, 4)]),
        b("So the takeaway. Rank both variables, find the differences, square, and use the formula.",
          [{math: R`r_s = 1 - \dfrac{6\sum d^2}{n(n^2 - 1)}`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Tied ranks', k: [3], layout: 'split',
      figure: {view: [10, 22, -2, 3], axes: false},
      beats: [
        b("What happens when two values are equal? Who gets which rank?",
          [{title: 'Tied ranks'}, {draw: [{seg: [[10.5, 0], [21.5, 0]], color: 'muted'}, {point: [15, 0.35], id: 'b'}, {point: [15, -0.35], id: 'c'}, {label: [15, -1.25], text: '15'}, {label: [16.2, 0], text: '?', color: 'pink', anchor: 'e', id: 'qq'}]}]),
        b("Here are five reaction times: twelve, fifteen, fifteen, eighteen and twenty.",
          [{fade: 'qq'}, {draw: [{point: [12, 0], id: 'a'}, {point: [18, 0], id: 'd'}, {point: [20, 0], id: 'e'},
            {label: [12, -0.9], text: '12'}, {label: [18, -0.9], text: '18'}, {label: [20, -0.9], text: '20'}]}]),
        b("Twelve is first. The two fifteens would take ranks two and three, but there's no reason to give either one the lower rank.",
          [{draw: [{label: [12, 1.2], text: '1', color: 'yellow'}, {label: [15, 1.2], text: '2 or 3?', color: 'pink', id: 'q'}]}]),
        b("So they share. Each gets the mean of the ranks they would take: two and three average to two point five.",
          [{fade: 'q'}, {draw: {label: [15, 1.2], text: '2.5, 2.5', color: 'yellow'}}, {math: R`\dfrac{2 + 3}{2} = 2.5`}]),
        b("Then carry on as if both places were used. Eighteen is fourth, and twenty is fifth.",
          [{draw: [{label: [18, 1.2], text: '4', color: 'yellow'}, {label: [20, 1.2], text: '5', color: 'yellow'}]}]),
        b("So the ranks are one, two point five, two point five, four and five. Notice they still add up to fifteen, just like one to five.",
          [{math: R`1,\ 2.5,\ 2.5,\ 4,\ 5`, id: 'rk'}, {box: 'rk'}], {pause: 1.4}),
        b("Here's the catch. The short formula with six times the sum of d squared assumes the ranks are exactly one to n. With ties, they aren't. So find r s as the product moment correlation coefficient of the ranks.",
          [{text: R`With ties: $r_s$ = the PMCC of the ranks.`, tone: 'accent', id: 'w'}, {box: 'w'}, {highlight: 'b'}, {highlight: 'c'}], {pause: 1.2}),
        b("Let's see the difference. The second variable has values thirty, thirty four, thirty three, forty and thirty eight. Their ranks are one, three, two, five and four.",
          [{clear: 'board'}, {table: [[R`$x$ rank`, '1', '2.5', '2.5', '4', '5'], [R`$y$ rank`, '1', '3', '2', '5', '4']]}, {clear: 'figure'},
            {draw: [{seg: [[10.5, 0], [21.5, 0]], color: 'muted'}, ...[[30, '1'], [33, '2'], [34, '3'], [38, '4'], [40, '5']].map(([v, r], i) => ({point: [10 + (v - 28) * 0.9, 0], color: 'green', id: 'y' + i})),
              {label: [11.8, -0.9], text: '30'}, {label: [14.5, -0.9], text: '33'}, {label: [15.4, -1.5], text: '34'}, {label: [19, -0.9], text: '38'}, {label: [20.8, -0.9], text: '40'}]},
            {draw: [{label: [11.8, 1.2], text: '1', color: 'yellow'}, {label: [14.5, 1.2], text: '2', color: 'yellow'}, {label: [15.4, 1.9], text: '3', color: 'yellow'}, {label: [19, 1.2], text: '4', color: 'yellow'}, {label: [20.8, 1.2], text: '5', color: 'yellow'}], at: 2.5}]),
        b("The PMCC of these ranks is nought point eight seven two. The short formula would give nought point eight seven five. Close, but not the same.",
          [{math: R`r_s = 0.872 \quad (\text{formula: } 0.875)`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("In the exam, if there are ties, use the PMCC of the ranks, or the method the question asks for. With only a tie or two, the answers are very close.",
          [{highlight: 'a1'}, {math: R`0.872 \approx 0.875`}]),
        b("Your turn. Rank these scores from smallest to largest: seven, nine, nine, nine, twelve.",
          [{try: R`Pause the video and try: rank $7, 9, 9, 9, 12$.`, seconds: 25}, {clear: 'figure'},
            {draw: [{seg: [[10.5, 0], [21.5, 0]], color: 'muted'}, {point: [11.6, 0]}, {point: [14.8, 0.6]}, {point: [14.8, 0]}, {point: [14.8, -0.6]}, {point: [19.6, 0]},
              {label: [11.6, -0.9], text: '7'}, {label: [16, 0], text: '9', anchor: 'e'}, {label: [19.6, -0.9], text: '12'}]}]),
        b("Seven is first. The three nines would take ranks two, three and four, so each gets three. Twelve is fifth.",
          [{answer: R`$1, 3, 3, 3, 5$`}, {draw: [{label: [11.6, 1.2], text: '1', color: 'yellow'}, {label: [14.8, 1.5], text: R`$\tfrac{2 + 3 + 4}{3} = 3$`, color: 'yellow'}, {label: [19.6, 1.2], text: '5', color: 'yellow'}]}], {pause: 1.4}),
        b("Here's the slip. Giving the tied values the same lower rank, then carrying on from the next number. Two, two, then three. That wrecks the total.",
          [{math: R`1,\ 2,\ 2,\ 3,\ 4`, id: 'm'}, {strike: 'm'}, {math: R`1,\ 2.5,\ 2.5,\ 4,\ 5`}, {clear: 'figure'},
            {draw: [{seg: [[10.5, 0], [21.5, 0]], color: 'muted'}, {point: [12, 0]}, {point: [15, 0.35]}, {point: [15, -0.35]}, {point: [18, 0]}, {point: [20, 0]},
              {label: [12, 1.2], text: '1', color: 'green'}, {label: [15, 1.2], text: '2.5, 2.5', color: 'green'}, {label: [18, 1.2], text: '4', color: 'green'}, {label: [20, 1.2], text: '5', color: 'green'},
              {label: [15, -1.25], text: R`not $2, 2$`, color: 'pink'}, {label: [19, -1.25], text: R`not $3, 4$`, color: 'pink'}]}]),
        b("So the takeaway. Tied values share the mean of their ranks, and with ties, r s is the PMCC of the ranks.",
          [{text: R`Ties share the mean rank. Then $r_s$ = PMCC of the ranks.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Which coefficient?', k: [4], layout: 'split',
      figure: {view: [0, 7, 0, 70], axes: true, ticks: [1, 10]},
      beats: [
        b("So we have two coefficients. When should you use which?",
          [{title: 'Which coefficient?'}, {draw: {fn: '2^x', domain: [0.5, 6.1], color: 'muted', dashed: true, id: 'cv'}}]),
        b("Here are six points on a curve that rises faster and faster. y doubles each time x goes up by one.",
          [{draw: pts([1, 2, 3, 4, 5, 6], [2, 4, 8, 16, 32, 64])}]),
        b("The product moment coefficient is nought point nine zero six. High, but not one, because the points aren't on a straight line.",
          [{math: R`r = 0.906`}, {draw: [{line: [[0, -19.2], [6, 49.714]], color: 'pink', dashed: true, id: 'rl'}, {label: [4.75, 9], text: 'straight line', color: 'pink', anchor: 'w', id: 'rll'}]}]),
        b("But the ranks agree perfectly: as x goes up, y always goes up. So Spearman's coefficient is exactly one.",
          [{math: R`r_s = 1`, id: 'rs'}, {highlight: 'rs'}, {fade: 'rl'}, {fade: 'rll'}, {draw: {seg: [[1, 2], [2, 4], [3, 8], [4, 16], [5, 32], [6, 64]], color: 'green', id: 'mono', label: 'always up', anchor: 'w', labelAt: 0.75}}], {pause: 1.2}),
        b("So the PMCC measures how straight the relationship is. Spearman measures whether it's monotonic, always going the same way.",
          [{table: [['', 'measures'], [R`$r$`, 'closeness to a straight line'], [R`$r_s$`, 'always up, or always down']]}]),
        b("When is the PMCC right? When the data come from a bivariate normal distribution. On a scatter diagram, that looks like an elliptical cloud, thickest in the middle.",
          [{clear: 'figure'}, {draw: [{param: ['3.5+2.2*cos(t)+0.9*sin(t)', '35+22*cos(t)-9*sin(t)'], t: [0, 6.2832], color: 'muted', dashed: true, id: 'el'},
            ...pts([2.1, 2.9, 3.4, 3.6, 4.2, 4.9, 3.1, 4.0, 2.6, 4.6], [20, 28, 33, 39, 41, 50, 36, 34, 24, 44], 'green', 'e')]}]),
        b("That matters, because the critical values for testing the PMCC rely on it. With bivariate normal data, the PMCC is the better choice.", [{highlight: 'el'}, {draw: {line: [[0, -3.2], [7, 73.8]], color: 'blue', dashed: true, label: 'PMCC', anchor: 'e'}}], {pause: 1}),
        b("And Spearman? Use it when the data are ranks to begin with, like judges' placings. Or when the relationship is monotonic but clearly not straight. Or when the data aren't bivariate normal.",
          [{clear: 'board'}, {list: [R`Bivariate normal, straight line: PMCC.`, R`Ranks, a curve that keeps rising or falling, or not normal: Spearman.`]}, {clear: 'figure'},
            {draw: [{fn: '2^x', domain: [0.5, 6.1], color: 'muted', dashed: true}, ...pts([1, 2, 3, 4, 5, 6], [2, 4, 8, 16, 32, 64], 'pink', 'q'), {label: [2.2, 55], text: R`Spearman: $r_s = 1$`, color: 'pink'}]}]),
        b("Your turn. Two wine tasters each put ten wines in order of preference. Which coefficient should you use, and why?",
          [{try: 'Pause the video and try: which coefficient, and why?', seconds: 20}]),
        b("Spearman's, because the data are rankings, not measurements.",
          [{answer: R`Spearman's $r_s$: the data are ranks.`}], {pause: 1.4}),
        b("Here's the slip. Thinking r s equals one means the points lie on a straight line. It only means they're in the same order. The doubling curve has r s equal to one.",
          [{text: R`$r_s = 1$, so the points lie on a straight line`, id: 'm'}, {strike: 'm'}, {text: R`$r_s = 1$: perfectly monotonic`, tone: 'good'}, {highlight: 'q0'}, {highlight: 'q1'}, {highlight: 'q2'}, {highlight: 'q3'}, {highlight: 'q4'}, {highlight: 'q5'}]),
        b("So the takeaway. PMCC for linear, bivariate normal data. Spearman for ranks, or a relationship that's monotonic but not linear.",
          [{text: 'PMCC: linear, bivariate normal. Spearman: ranks or monotonic.', id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Testing for correlation', k: [5], layout: 'split',
      figure: {view: [-1.15, 1.15, -1, 1.6], axes: false},
      beats: [
        b("Last part. A sample shows some correlation. But could that just be chance, in a population with none at all? That's what a hypothesis test decides.",
          [{title: 'Testing for correlation'}, {draw: [{rect: [[-0.9, 0.15], 1.8, 1.35], color: 'muted', id: 'sb'}, ...pts([-0.7, -0.45, -0.3, -0.1, 0.1, 0.25, 0.45, 0.7], [0.45, 0.8, 0.5, 0.95, 0.7, 1.15, 0.9, 1.25], 'blue', 'c'), {label: [0, 1.5], text: 'a sample', color: 'muted', anchor: 'n', id: 'sl'}]}]),
        b("We write rho for the correlation in the whole population. The null hypothesis is that rho is nought: no correlation.",
          [{math: R`H_0: \rho = 0`}, {clear: 'figure'}, {draw: [{seg: [[-1, 0], [1, 0]], color: 'muted', id: 'nl'}, {label: [-1, -0.35], text: '-1'}, {label: [0, -0.35], text: '0'}, {label: [1, -0.35], text: '1'}, {point: [0, 0], color: 'yellow', id: 'z', label: R`$\rho = 0$`, anchor: 'n'}]}]),
        b("The alternative depends on the question. Rho greater than nought if we're looking for positive correlation, less than nought for negative, and not equal to nought if either will do.",
          [{math: R`H_1: \rho > 0, \quad \rho < 0, \quad \text{or} \quad \rho \ne 0`}, {draw: [{vector: [[0.05, 0.6], [0.8, 0.6]], color: 'green', id: 'v1', label: R`$\rho > 0$`, anchor: 'n'}, {vector: [[-0.05, 0.6], [-0.8, 0.6]], color: 'pink', id: 'v2', label: R`$\rho < 0$`, anchor: 'n'}]}]),
        b("Then compare r with a critical value from the tables, for the sample size n and the significance level. Here's the line of r values from minus one to one.",
          [{fade: 'v1'}, {fade: 'v2'}, {fade: 'z'}, {highlight: 'nl'}]),
        b("Say n is twelve, and we test for positive correlation at five percent. The critical value is nought point four nine seven three. Any r beyond it is in the critical region.",
          [{math: R`n = 12, \ 5\% \text{ one-tailed: } 0.4973`}, {draw: [{rect: [[0.4973, 0], 0.5027, 0.5], fill: true, color: 'pink', id: 'cr'}, {label: [0.75, 0.75], text: '0.4973', color: 'pink', id: 'cl'}]}]),
        b("Our sample has r equals nought point five four. That's in the critical region. So we reject H nought. There's evidence of positive correlation.",
          [{draw: {point: [0.54, 0], color: 'yellow', label: R`$r = 0.54$`, id: 'r'}}, {text: 'Reject $H_0$: evidence of positive correlation.', tone: 'good'}], {pause: 1.2}),
        b("Now test the same data two-tailed, for any correlation at five percent. Half the level goes in each tail, so we need the two and a half percent value, nought point five seven six. The critical region is beyond plus or minus nought point five seven six.",
          [{clear: 'board'}, {math: R`5\% \text{ two-tailed: } \pm 0.5760`}, {fade: 'cl'}, {animate: {id: 'cr', to: {rect: [[0.576, 0], 0.424, 0.5]}, dur: 1.4}},
            {draw: [{rect: [[-1, 0], 0.424, 0.5], fill: true, color: 'pink'}, {label: [0.79, 0.75], text: '0.576', color: 'pink'}, {label: [-0.79, 0.75], text: '-0.576', color: 'pink'}], at: 1.6}]),
        b("Now nought point five four is not in the critical region. So we don't reject H nought. The same data, a different conclusion, because the question asked something different.",
          [{text: 'Do not reject $H_0$: no evidence of correlation.', tone: 'accent', id: 'c2'}, {box: 'c2'}], {pause: 1.4}),
        b("Spearman works the same way, with its own table. Remember the third judge, with r s equal to nought point seven five, for seven cakes? The one-tailed five percent critical value is nought point seven one four three. So there's evidence of positive agreement.",
          [{math: R`r_s = 0.75 > 0.7143 \;\Rightarrow\; \text{reject } H_0`}, {clear: 'figure'},
            {draw: [{seg: [[-1, 0], [1, 0]], color: 'muted'}, {label: [-1, -0.35], text: '-1'}, {label: [0, -0.35], text: '0'}, {label: [1, -0.35], text: '1'}, {rect: [[0.7143, 0], 0.2857, 0.5], fill: true, color: 'pink'}, {label: [0.6, 0.85], text: '0.7143', color: 'pink'}, {point: [0.75, 0], color: 'yellow', label: R`$r_s = 0.75$`, anchor: 's'}]}]),
        b("One caution. The PMCC critical values assume the population is bivariate normal. Spearman's don't need that.",
          [{draw: [{param: ['-0.5+0.35*cos(t)+0.1*sin(t)', '1.05+0.26*cos(t)-0.15*sin(t)'], t: [0, 6.2832], color: 'blue', dashed: true}, {label: [-0.5, 1.42], text: 'PMCC needs this shape', color: 'blue'}]}]),
        b("Your turn. For ten pairs of bivariate normal data, r is minus nought point six. Test for negative correlation at five percent. The critical value is nought point five four nine four.",
          [{try: R`Pause the video and try: $n = 10$, $r = -0.6$, $H_1: \rho < 0$, critical value $0.5494$.`, seconds: 30}, {clear: 'figure'},
            {draw: [{seg: [[-1, 0], [1, 0]], color: 'muted'}, {label: [-1, -0.35], text: '-1'}, {label: [0, -0.35], text: '0'}, {label: [1, -0.35], text: '1'}, {rect: [[-1, 0], 0.4506, 0.5], fill: true, color: 'pink'}, {label: [-0.6, 0.85], text: '-0.5494', color: 'pink'}]}]),
        b("H nought is rho equals nought, and H one is rho less than nought. Minus nought point six is beyond minus nought point five four nine four. So reject H nought: there's evidence of negative correlation.",
          [{answer: R`$-0.6 < -0.5494$: reject $H_0$; evidence of negative correlation.`}, {draw: {point: [-0.6, 0], color: 'yellow', label: R`$r = -0.6$`, anchor: 's'}}], {pause: 1.4}),
        b("Always finish in context. Not just reject H nought, but, there's evidence that longer revision goes with higher scores.",
          [{clear: 'figure'}, {draw: [...pts([-0.66, -0.22, 0, 0.44, 0.66], [0.3, 0.7, 0.9, 1.1, 1.5], 'blue', 'w'), {label: [0, 0.05], text: R`hours of revision $\to$`, color: 'muted'}, {label: [-0.95, 0.9], text: R`score`, color: 'muted', anchor: 'e'}]},
            {text: 'Longer revision goes with higher scores.', tone: 'good'}]),
        b("Here's the slip. Rejecting H nought doesn't prove that one thing causes the other. Ice cream sales and sunburn are correlated, but neither causes the other. Hot weather drives both.",
          [{clear: 'board'}, {text: 'Correlation proves that one causes the other.', id: 'm'}, {strike: 'm'}, {clear: 'figure'},
            {draw: [{label: [0, 1.35], text: 'hot weather', color: 'yellow'}, {vector: [[-0.12, 1.15], [-0.55, 0.45]], color: 'yellow'}, {vector: [[0.12, 1.15], [0.55, 0.45]], color: 'yellow'},
              {label: [-0.65, 0.25], text: 'ice cream', color: 'blue'}, {label: [0.65, 0.25], text: 'sunburn', color: 'pink'}, {seg: [[-0.3, 0.05], [0.3, 0.05]], color: 'muted', dashed: true, label: 'correlated', anchor: 's'}]}]),
        b("So the takeaway. Test H nought, rho equals nought, by comparing r with the critical value for n and the level, and conclude in context.",
          [{text: R`$H_0: \rho = 0$. Compare $r$ with the table for $n$; conclude in context.`, id: 'tk'}, {box: 'tk'}, {clear: 'figure'},
            {draw: [{seg: [[-1, 0], [1, 0]], color: 'muted'}, {label: [-1, -0.35], text: '-1'}, {label: [0, -0.35], text: '0'}, {label: [1, -0.35], text: '1'}, {rect: [[0.4973, 0], 0.5027, 0.5], fill: true, color: 'pink', label: 'reject', anchor: 'n'}]}], {pause: 1.6})
      ]}
  ]};
})();
