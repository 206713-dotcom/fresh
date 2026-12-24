/* Elements lecture: Discrete random variables (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-drv",
 "viz": [
  "bars",
  {
   "v": [
    0.1,
    0.3,
    0.4,
    0.2
   ],
   "l": [
    1,
    2,
    3,
    4
   ],
   "show": true,
   "yl": "P(X = x)"
  }
 ],
 "iv": {
  "3": [
   "bars",
   {
    "v": [
     0.028,
     0.121,
     0.233,
     0.267,
     0.2,
     0.103,
     0.037,
     0.009,
     0.001,
     0,
     0
    ],
    "l": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9,
     10
    ],
    "yl": "B(10, 0.3): mean 3, variance 2.1"
   }
  ]
 },
 "hook": "So today, we're going to measure two things about a random variable: its average and its spread. We'll start with a simple table of values and probabilities. And by the end, you'll be able to find the mean and the variance of any discrete distribution, and of anything built from it. Picture a stall at a school fair. You pay to roll a dice, and the prize depends on the number. Will the stall make money in the long run? That's exactly the question the expectation answers.",
 "ideas": [
  "So what does the expectation actually mean? Well, it's the long-run average. If you repeated the experiment thousands of times, it's the mean you'd get. To find it, multiply each value by its probability, and add them all up. Have a look at the bar chart: the expectation is the balance point, where the bars would balance on a ruler. And here's the nice part. The expectation of any function of X, like X squared or one over X, works the same way. Multiply each value of the function by its probability, and add.",
  "Next, the spread. The variance is the expectation of X squared, minus the square of the expectation. So find E of X squared first, using the squares of the values, then take away the mean squared. A really common slip is to square the probabilities as well. Don't: only the values get squared. And the standard deviation is just the square root of the variance.",
  "What happens if you scale and shift X? E of a X plus b is a times E of X, plus b. That feels pretty reasonable. But here's the surprising part. The variance of a X plus b is a squared times the variance of X, and the b disappears completely. Why? Adding b slides every value along by the same amount, so the spread doesn't change. Multiplying by a stretches every gap by a, and variance measures squared gaps, so it goes up by a squared.",
  "For a binomial, B of n and p, you don't need a table at all. The mean is n p, and the variance is n p times one minus p. Have a look at B of ten and nought point three: the mean is three, right where the bars peak. You don't need to derive these here. But you do need them instantly, because they save a long calculation.",
  "So how do you know if a model is any good? Well, work out what the model predicts, its mean and its variance, and compare them with the data. If the model says the mean should be two, and the data's mean is five, the model's wrong. Exam questions often say, comment on the suitability of the model. Quote both numbers, say whether they're close, and say what that means in context."
 ],
 "examples": [
  {
   "q": "$X$ takes the values $1, 2, 3, 4$ with probabilities $0.1, 0.3, 0.4, 0.2$. Find $E(X)$ and $\\operatorname{Var}(X)$.",
   "steps": [
    "E(X) = 1(0.1) + 2(0.3) + 3(0.4) + 4(0.2) = 2.7",
    "E(X^2) = 1(0.1) + 4(0.3) + 9(0.4) + 16(0.2) = 8.1",
    "\\operatorname{Var}(X) = 8.1 - 2.7^2 = 0.81"
   ],
   "a": "2.7,\\ 0.81"
  },
  {
   "q": "For the same $X$, find $E(3X - 2)$ and $\\operatorname{Var}(3X - 2)$.",
   "steps": [
    "E(3X - 2) = 3(2.7) - 2 = 6.1",
    "\\operatorname{Var}(3X - 2) = 3^2 \\times 0.81 = 7.29"
   ],
   "a": "6.1,\\ 7.29"
  },
  {
   "q": "$X \\sim B(20, 0.3)$. Find the mean and the standard deviation of $X$.",
   "steps": [
    "E(X) = np = 6",
    "\\operatorname{Var}(X) = np(1 - p) = 4.2",
    "\\sigma = \\sqrt{4.2} = 2.05"
   ],
   "a": "6,\\ 2.05"
  },
  {
   "q": "For the same $X$, with values $1, 2, 3, 4$ and probabilities $0.1, 0.3, 0.4, 0.2$, find $E\\left(\\frac{1}{X}\\right)$.",
   "steps": [
    "E\\left(\\tfrac1X\\right) = \\tfrac11(0.1) + \\tfrac12(0.3) + \\tfrac13(0.4) + \\tfrac14(0.2)",
    "= 0.1 + 0.15 + 0.1333 + 0.05 = 0.4333"
   ],
   "a": "0.433",
   "say": [
    "Multiply one over each value by its probability: one times nought point one, a half times nought point three, a third times nought point four, a quarter times nought point two.",
    "Add them up to get nought point four three three, to three significant figures."
   ]
  },
  {
   "q": "A model says that the number of heads $X$ when $4$ coins are tossed is $\\text{B}(4, 0.5)$. Over $100$ sets of tosses the mean of $X$ is $2.1$ and the variance is $2.9$. Comment on the model.",
   "steps": [
    "\\text{model: } E(X) = 4(0.5) = 2,\\quad \\operatorname{Var}(X) = 4(0.5)(0.5) = 1",
    "\\text{data: mean } 2.1 \\approx 2 \\text{, but variance } 2.9 \\text{ is far from } 1",
    "\\text{The model is not suitable: the coins may not be fair or independent}"
   ],
   "a": "\\text{not suitable}",
   "say": [
    "The model's mean is four times a half, which is two, and its variance is four times a half times a half, which is one.",
    "The data's mean is close to two, but its variance, two point nine, is nearly three times the model's.",
    "So the binomial model isn't suitable. Perhaps the coins aren't fair, or the tosses aren't independent."
   ]
  }
 ]
});

/* The video, written by hand in short parts, one syllabus point each (js/vx/build.js uses it in place of the lecture's own scenes). */
(function () {
  const R = String.raw;
  const C = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c; };
  const bin = (n, p) => Array.from({length: n + 1}, (_, k) => +(C(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k)).toFixed(4));
  /* a stick for each value of the spinner (0, 1, 2, 5 with 0.4, 0.3, 0.2, 0.1), so the values can move */
  const P = [0.4, 0.3, 0.2, 0.1], XS = [0, 1, 2, 5];
  const sticks = (xs, col) => xs.map((x, i) => ({id: 'k' + i, seg: [[x, 0], [x, P[i]]], color: col || 'blue'}));
  const to = xs => xs.map((x, i) => ({animate: {id: 'k' + i, to: {seg: [[x, 0], [x, P[i]]]}, dur: 1.6}}));
  EL.lec.specs['fs1-drv'].video = { asks: 2, scenes: [

    { part: 'The expected value', k: [0], layout: 'split',
      figure: { view: [-0.8, 5.8, -0.04, 0.5], axes: 'x', ticks: 1 },
      beats: [
        { say: "So today, we're going to find the centre and the spread of a random variable. And by the end, you'll be able to work out a mean and a variance, see what happens when you scale things, and judge whether a binomial model fits real data.",
          do: [{title: 'The expected value'}, {draw: {id: 'pv', bars: {values: [0.4, 0.3, 0.2, 0, 0, 0.1], x0: 0, width: 0.55}, color: 'muted'}}] },
        { say: "Let's start at a school fair. There's a spinner. Four times in ten it pays nothing, three times in ten it pays one ringgit, twice in ten it pays two, and once in ten it pays five.",
          do: [{fade: 'pv'}, {table: [['$x$ (RM)', '0', '1', '2', '5'], ['$P(X = x)$', '0.4', '0.3', '0.2', '0.1']]}] },
        { say: "It costs one ringgit fifty to play. Is that a good deal? To answer that, we need the average payout.", do: [{text: 'Cost to play: RM 1.50. Worth it?', tone: 'accent'}, {draw: {id: 'cost', seg: [[1.5, 0], [1.5, 0.46]], color: 'pink', label: 'cost $1.50$', anchor: 'e', labelAt: 1}}] },
        { say: "Here's the distribution as a picture. Each bar's height is a probability.",
          do: [{draw: {id: 'b', bars: {values: [0.4, 0.3, 0.2, 0, 0, 0.1], x0: 0, width: 0.55}}}] },
        { say: "Imagine a thousand spins. About four hundred pay nothing, three hundred pay one, two hundred pay two, and a hundred pay five.",
          do: [{math: R`0 \times 400 + 1 \times 300 + 2 \times 200 + 5 \times 100`, id: 'tot'}] },
        { say: "That's twelve hundred ringgit over a thousand spins. So on average, each spin pays one point two ringgit.", t: R`That's $1200$ over $1000$ spins: $1.2$ per spin.`,
          do: [{replace: 'tot', math: R`0 + 300 + 400 + 500 = 1200`}, {math: R`\frac{1200}{1000} = 1.2 \text{ per spin}`}], pause: 1.2 },
        { say: "Now here's a lovely way to see that number. Think of the bars as weights sitting on a see-saw. Where would it balance?",
          do: [{draw: {id: 'bal', seg: [[2.5, 0], [2.5, 0.46]], dashed: true, color: 'yellow'}}] },
        { say: "Not in the middle. The heavy bars are on the left, so the balance point slides left, and it settles at exactly one point two.",
          do: [{animate: {id: 'bal', to: {seg: [[1.2, 0], [1.2, 0.46]]}, dur: 2}}, {draw: {label: [1.2, 0.48], text: '$E(X) = 1.2$', anchor: 'w', color: 'yellow', id: 'el'}, at: 2}], pause: 1.2 },
        { say: "That's the expected value. It's the long-run average, and it's also the balance point of the distribution.", do: [{clear: 'board'}, {text: 'The expected value is the long-run average: the balance point.', tone: 'accent'}, {highlight: 'bal'}, {highlight: 'el'}] },
        { say: "So how do we find it in general? Multiply each value by its probability, and add them all up.", t: R`Multiply each value by its probability, and add: $E(X) = \sum xP(X = x)$.`,
          do: [{math: R`E(X) = \sum x\,P(X = x)`, id: 'def'}] },
        { say: "And why does that work? In N spins, the value x turns up about N times P of x times. So the total payout is the sum of x times N P of x.", t: R`In $N$ trials, $x$ turns up about $NP(X = x)$ times, so the total is about $\sum x \cdot NP(X = x)$.`,
          do: [{math: R`\text{total} \approx \sum x \cdot N P(X = x)`, id: 'why'}] },
        { say: "Divide by N to get the average, and the N cancels. What's left is the sum of x times P of x. It's a weighted average: each value counts as much as it's likely.",
          do: [{replace: 'why', math: R`\text{average} \approx \frac{1}{N}\sum x \cdot NP(X = x) = \sum x\,P(X = x)`}, {box: 'def'}], pause: 1.2 },
        { say: "So, one ringgit fifty to play? On average you'd get back one point two. You'd lose thirty sen a go, which is how the fair makes its money.",
          do: [{math: R`1.50 - 1.20 = 0.30 \text{ lost a go, on average}`}, {highlight: 'cost'}, {highlight: 'bal'}] },
        { say: "Notice something else. One point two isn't a payout you can ever actually win. The expected value doesn't have to be a possible value.", do: [{highlight: 'el'}, {math: R`1.2 \notin \{0, 1, 2, 5\}`}] },
        { say: "Let's do an exam-style one. X takes the values one, two, three and four, with probabilities nought point one, k, nought point three and two k. Find k, then E of X.",
          do: [{clear: 'all'}, {table: [['$x$', '1', '2', '3', '4'], ['$P(X = x)$', '0.1', '$k$', '0.3', '$2k$']]},
            {draw: [{id: 'kb', bars: {values: [0, 0.1, 0, 0.3, 0], x0: 0, width: 0.55}}, {id: 'kq', label: [3, 0.42], text: '$k$, $2k$ = ?', color: 'orange'}]}] },
        { say: "First, the probabilities must add up to one. That's always your first equation when there's an unknown.", t: R`First, $0.1 + k + 0.3 + 2k = 1$.`,
          do: [{math: R`0.1 + k + 0.3 + 2k = 1`, id: 's1'}] },
        { say: "So three k is nought point six, and k is nought point two.", t: R`So $3k = 0.6$ and $k = 0.2$.`,
          do: [{replace: 's1', math: R`3k = 0.6 \;\Rightarrow\; k = 0.2`}, {fade: 'kq'}, {draw: {id: 'kk', bars: {values: [0, 0, 0.2, 0, 0.4], x0: 0, width: 0.55}, color: 'orange'}}] },
        { say: "Now weight each value by its probability: one times nought point one, two times nought point two, three times nought point three, and four times nought point four.", t: R`$E(X) = 1(0.1) + 2(0.2) + 3(0.3) + 4(0.4)$`,
          do: [{math: R`E(X) = 1(0.1) + 2(0.2) + 3(0.3) + 4(0.4)`, id: 's2'}] },
        { say: "That's nought point one, plus nought point four, plus nought point nine, plus one point six. Which is exactly three.", t: R`$0.1 + 0.4 + 0.9 + 1.6 = 3$`,
          do: [{replace: 's2', math: R`E(X) = 0.1 + 0.4 + 0.9 + 1.6 = 3`}, {box: 's2'}, {draw: {id: 'b3', seg: [[3, 0], [3, 0.46]], dashed: true, color: 'yellow', label: '$E(X) = 3$', anchor: 'w', labelAt: 1}}], pause: 1.2 },
        { say: "Your turn. Y takes the values one, two and three, with probabilities nought point five, nought point three and nought point two. Find E of Y. Pause the video and try it.",
          do: [{clear: 'all'}, {table: [['$y$', '1', '2', '3'], ['$P(Y = y)$', '0.5', '0.3', '0.2']]}, {try: 'Pause the video and try: find $E(Y)$.', seconds: 20}, {draw: {id: 'yb', bars: {values: [0, 0.4, 0.24, 0.16], x0: 0, width: 0.55}}}] },
        { say: "Nought point five, plus nought point six, plus nought point six. E of Y is one point seven.", t: R`$0.5 + 0.6 + 0.6 = 1.7$`,
          do: [{answer: R`$E(Y) = 1(0.5) + 2(0.3) + 3(0.2) = 1.7$`}, {draw: {id: 'b17', seg: [[1.7, 0], [1.7, 0.46]], dashed: true, color: 'yellow', label: '$1.7$', anchor: 'n', labelAt: 1}}], pause: 1.4 },
        { say: "Here's the slip to avoid. Don't just add the values and divide by three. That treats them as equally likely, and gives two, which is wrong.",
          do: [{math: R`E(Y) = \frac{1 + 2 + 3}{3} = 2`, id: 'bad'}, {strike: 'bad'}, {draw: {id: 'b2w', seg: [[2, 0], [2, 0.38]], dashed: true, color: 'pink', label: '$2$?', anchor: 'e', labelAt: 1}}] },
        { say: "So the expected value is the sum of x times P of x: the long-run average, and the balance point of the bars.",
          do: [{text: R`$E(X) = \sum xP(X = x)$: the long-run average, the balance point.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The expected value of a function', k: [0], layout: 'split',
      figure: { view: [-0.5, 6.5, -0.5, 6.5], equal: true },
      beats: [
        { say: "Here's a puzzle. You roll a dice, and draw a square whose side is the number you roll, in centimetres. What's the average area?",
          do: [{title: 'The expected value of a function'}, {text: 'Side $X$ = a dice roll. Average area?', tone: 'accent'}, {draw: {id: 'avg', rect: [[0, 0], 3.5, 3.5], dashed: true, color: 'muted', label: '?'}}] },
        { say: "Here are all six possible squares, sitting in the corner, from side one up to side six.",
          do: [{draw: [1, 2, 3, 4, 5, 6].map(s => ({id: 'q' + s, rect: [[0, 0], s, s], color: s === 6 ? 'orange' : 'blue'}))}] },
        { say: "The average side is three point five. So surely the average area is three point five squared, which is twelve point two five?", t: R`The average side is $3.5$, so is the average area $3.5^2 = 12.25$?`,
          do: [{math: R`\text{average area} = 3.5^2 = 12.25\ ?`, id: 'guess'}, {highlight: 'avg'}] },
        { say: "Let's check. The areas are one, four, nine, sixteen, twenty five and thirty six, each with probability one sixth.",
          do: [{table: [['side $x$', '1', '2', '3', '4', '5', '6'], ['area $x^2$', '1', '4', '9', '16', '25', '36']]}] },
        { say: "Add them up and divide by six. That's ninety one over six, about fifteen point one seven. Bigger than our guess!", t: R`$\frac{91}{6} \approx 15.17$, bigger than the guess.`,
          do: [{math: R`E(X^2) = \frac{1 + 4 + 9 + 16 + 25 + 36}{6} = \frac{91}{6} \approx 15.17`, id: 'right'}], pause: 1.2 },
        { say: "So why is it bigger? Look at the side six square. It's thirty six times the size of the side one square. Squaring stretches the big values much more than it shrinks the small ones, so they drag the average up.",
          do: [{highlight: 'q6'}, {strike: 'guess'}] },
        { say: "So here's the rule. To find the expected value of a function g of X, apply g to each value, keep the same probabilities, and add.", t: R`To find $E(g(X))$, apply $g$ to each value, keep the probabilities, and add.`,
          do: [{clear: 'board'}, {fade: 'avg'}, {math: R`E\big(g(X)\big) = \sum g(x)\,P(X = x)`, id: 'rule'}] },
        { say: "Why the same probabilities? Because g of X equals g of x exactly when X equals x. The values change, the chances don't.", do: [{box: 'rule'}], pause: 1.2 },
        { say: "And the big lesson from the squares: E of g of X is usually not g of E of X. You have to go through the values.", t: R`$E(g(X))$ is usually not $g(E(X))$.`,
          do: [{math: R`E\big(g(X)\big) \ne g\big(E(X)\big) \text{ in general}`, id: 'ne'}] },
        { say: "Let's try one. X takes the values one, two and four, with probabilities a half, a quarter and a quarter. Find E of X, and E of one over X.",
          do: [{clear: 'all'}, {table: [['$x$', '1', '2', '4'], ['$P(X = x)$', '0.5', '0.25', '0.25']]},
            {draw: [{id: 'ax', seg: [[0, 6.3], [0, 0], [6.3, 0]], color: 'muted'}, {id: 'p1', point: [1, 0]}, {id: 'p2', point: [2, 0]}, {id: 'p4', point: [4, 0]}, {label: [6.2, 0.35], text: '$x$', color: 'muted'}]}] },
        { say: "E of X first: one times a half, plus two times a quarter, plus four times a quarter. That's two.", t: R`$E(X) = 0.5 + 0.5 + 1 = 2$`,
          do: [{math: R`E(X) = 1(0.5) + 2(0.25) + 4(0.25) = 2`, id: 'e1'}, {draw: {id: 'ex', seg: [[2, 0], [2, 6.2]], dashed: true, color: 'yellow', label: '$E(X) = 2$', anchor: 'e', labelAt: 1}}] },
        { say: "Now the function is one over x. So the values become one, a half and a quarter, and the probabilities stay put.", t: R`The values become $1$, $\frac12$ and $\frac14$.`,
          do: [{math: R`E\left(\tfrac1X\right) = 1(0.5) + \tfrac12(0.25) + \tfrac14(0.25)`, id: 'e2'}, {draw: {id: 'g', fn: '4/x', domain: [0.66, 6.3], color: 'blue', label: '$\\frac1x$', anchor: 'e', labelAt: 0.75}},
            {animate: {id: 'p1', to: {point: [1, 4]}, dur: 1.2}}, {animate: {id: 'p2', to: {point: [2, 2]}, dur: 1.2}}, {animate: {id: 'p4', to: {point: [4, 1]}, dur: 1.2}}] },
        { say: "That's nought point five, plus nought point one two five, plus nought point nought six two five. Which is nought point six eight seven five.", t: R`$0.5 + 0.125 + 0.0625 = 0.6875$`,
          do: [{replace: 'e2', math: R`E\left(\tfrac1X\right) = 0.5 + 0.125 + 0.0625 = 0.6875`}, {box: 'e2'}, {draw: {id: 'h1', seg: [[0, 2.75], [6.3, 2.75]], dashed: true, color: 'green', label: '$E\\left(\\frac1X\\right) = 0.6875$', anchor: 'n', labelAt: 0.78}}], pause: 1.2 },
        { say: "And one over E of X would be one over two, a half. Not the same. Exactly the warning we just saw.", t: R`$\frac{1}{E(X)} = \frac12$, which is different.`,
          do: [{math: R`\frac{1}{E(X)} = \frac12 = 0.5 \ne 0.6875`}, {draw: {id: 'h2', seg: [[0, 2], [6.3, 2]], dashed: true, color: 'pink', label: '$\\frac{1}{E(X)} = 0.5$', anchor: 's', labelAt: 0.88}}, {highlight: 'p2'}] },
        { say: "Your turn. For the same X, find E of X squared. Pause the video and try.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: find $E(X^2)$ for the same $X$.', seconds: 20},
            {draw: [{id: 's1', rect: [[0, 0], 1, 1]}, {id: 's2', rect: [[0, 0], 2, 2]}, {id: 's4', rect: [[0, 0], 4, 4]}, {label: [2, 4.4], text: 'areas $1, 4, 16$', color: 'orange'}]}] },
        { say: "Square the values: one, four and sixteen. Then nought point five, plus one, plus four. E of X squared is five point five.", t: R`$1(0.5) + 4(0.25) + 16(0.25) = 5.5$`,
          do: [{answer: R`$E(X^2) = 1(0.5) + 4(0.25) + 16(0.25) = 5.5$`}, {draw: [{id: 'sa', rect: [[0, 0], 2.345, 2.345], dashed: true, color: 'green'}, {label: [4.5, 2.3], text: 'area $5.5$', anchor: 'e', color: 'green'}]}], pause: 1.4 },
        { say: "The classic mistake here is squaring the probabilities as well. Don't. Only the values go through the function.",
          do: [{clear: 'board'}, {math: R`E(X^2) = \sum x^2\,P(X = x)^2`, id: 'bad'}, {strike: 'bad'}, {draw: [{id: 'sw', rect: [[0, 0], 1.225, 1.225], dashed: true, color: 'pink'}, {label: [4.1, 1.0], text: 'only $1.5$', anchor: 'e', color: 'pink'}]}] },
        { say: "So: change the values, never the probabilities.",
          do: [{text: R`$E(g(X)) = \sum g(x)P(X = x)$: change the values, never the probabilities.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Variance', k: [1], layout: 'split',
      figure: { view: [-0.8, 5.8, -0.04, 0.62], axes: 'x', ticks: 1 },
      beats: [
        { say: "Two games both pay two points on average. In the first, you nearly always get close to two.",
          do: [{title: 'Variance'}, {draw: [{id: 'b', bars: {values: [0, 0.25, 0.5, 0.25, 0], x0: 0, width: 0.55}}, {id: 'm', seg: [[2, 0], [2, 0.56]], dashed: true, color: 'yellow', label: R`$\mu = 2$`, anchor: 'e', labelAt: 1}]}] },
        { say: "In the second, it's nothing, or two, or a jackpot of four. Watch the bars move out. The mean hasn't changed at all.",
          do: [{animate: {id: 'b', to: {bars: {values: [0.25, 0, 0.5, 0, 0.25]}}, dur: 2}}] },
        { say: "Same mean, totally different game. So we need a number for the spread.", do: [{text: 'Same mean, different spread. How do we measure it?', tone: 'accent'}, {highlight: 'b'}] },
        { say: "Idea one: the average distance from the mean, X minus mu. But the distances on the left are negative and on the right positive, and they cancel. It's always zero.", t: R`The average of $X - \mu$ is always zero: the distances cancel.`,
          do: [{draw: [{id: 'dl', vector: [[2, 0.36], [0, 0.36]], color: 'pink', label: '$-2$', anchor: 'n', labelAt: 0.6}, {id: 'dr', vector: [[2, 0.36], [4, 0.36]], color: 'pink', label: '$+2$', anchor: 'n', labelAt: 0.6}]}, {math: R`E(X - \mu) = 0`, id: 'zero'}] },
        { say: "So square the distances first. Then they're all positive, and values far from the mean count extra. The average squared distance is the variance.",
          do: [{math: R`\operatorname{Var}(X) = E\big((X - \mu)^2\big)`, id: 'def'}], pause: 1.2 },
        { say: "For the tight game that's a quarter times one, plus a quarter times one: nought point five. For the spread game, a quarter times four, twice, which is two.", t: R`Tight game: $0.25(1) + 0.25(1) = 0.5$. Spread game: $0.25(4) + 0.25(4) = 2$.`,
          do: [{math: R`\text{tight: } 0.25(1) + 0.25(1) = 0.5 \qquad \text{spread: } 0.25(4) + 0.25(4) = 2`}, {animate: {id: 'b', to: {bars: {values: [0, 0.25, 0.5, 0.25, 0]}}, dur: 1.2}, at: 0.3}, {animate: {id: 'b', to: {bars: {values: [0.25, 0, 0.5, 0, 0.25]}}, dur: 1.2}, at: 4.6}] },
        { say: "There's a quicker way to calculate it, and it's the one you'll use most. The variance is E of X squared, minus the square of E of X.", t: R`$\operatorname{Var}(X) = E(X^2) - [E(X)]^2$`,
          do: [{clear: 'board'}, {math: R`\operatorname{Var}(X) = E(X^2) - [E(X)]^2`, id: 'short'}] },
        { say: "Where does that come from? Expand the bracket. X minus mu, squared, is X squared, minus two mu X, plus mu squared.", t: R`$(X - \mu)^2 = X^2 - 2\mu X + \mu^2$`,
          do: [{math: R`E\big((X - \mu)^2\big) = E\big(X^2 - 2\mu X + \mu^2\big)`, id: 'd1'}] },
        { say: "The expectation of a sum is the sum of the expectations, and mu is just a number. So we get E of X squared, minus two mu times mu, plus mu squared.", t: R`$= E(X^2) - 2\mu E(X) + \mu^2 = E(X^2) - 2\mu^2 + \mu^2$`,
          do: [{math: R`= E(X^2) - 2\mu \cdot \mu + \mu^2`, id: 'd2'}] },
        { say: "And that tidies up to E of X squared minus mu squared. The mean of the squares, minus the square of the mean.", t: R`$= E(X^2) - \mu^2$: the mean of the squares minus the square of the mean.`,
          do: [{math: R`= E(X^2) - \mu^2`, id: 'd3'}, {box: 'short'}], pause: 1.4 },
        { say: "Let's use it on the fair's spinner from part one. Its values were nought, one, two and five, and E of X was one point two.", t: R`The spinner: values $0, 1, 2, 5$ and $E(X) = 1.2$.`,
          do: [{clear: 'all'}, {table: [['$x$', '0', '1', '2', '5'], ['$P(X = x)$', '0.4', '0.3', '0.2', '0.1']]},
            {draw: [{id: 'sb', bars: {values: [0.4, 0.3, 0.2, 0, 0, 0.1], x0: 0, width: 0.55}}, {id: 'sm', seg: [[1.2, 0], [1.2, 0.56]], dashed: true, color: 'yellow', label: '$1.2$', anchor: 'e', labelAt: 1}]}] },
        { say: "First, E of X squared. Square each value, and keep the probabilities: nought, one, four and twenty five.", t: R`$E(X^2) = 0(0.4) + 1(0.3) + 4(0.2) + 25(0.1)$`,
          do: [{math: R`E(X^2) = 0(0.4) + 1(0.3) + 4(0.2) + 25(0.1)`, id: 'w1'}, {draw: [{label: [1, 0.3], text: '$1$', anchor: 'n', color: 'pink'}, {label: [2, 0.2], text: '$4$', anchor: 'n', color: 'pink'}, {label: [5, 0.1], text: '$25$', anchor: 'n', color: 'pink'}]}] },
        { say: "That's nought point three, plus nought point eight, plus two point five, which is three point six.", t: R`$= 0.3 + 0.8 + 2.5 = 3.6$`,
          do: [{replace: 'w1', math: R`E(X^2) = 0.3 + 0.8 + 2.5 = 3.6`}] },
        { say: "Now take away the mean squared. One point two squared is one point four four, so the variance is two point one six.", t: R`$\operatorname{Var}(X) = 3.6 - 1.2^2 = 2.16$`,
          do: [{math: R`\operatorname{Var}(X) = 3.6 - 1.2^2 = 2.16`, id: 'w2'}, {box: 'w2'}], pause: 1.2 },
        { say: "And the standard deviation is its square root, about one point four seven ringgit. That's back in the units of the payout.", t: R`$\sigma = \sqrt{2.16} \approx 1.47$`,
          do: [{math: R`\sigma = \sqrt{2.16} \approx 1.47`}, {draw: [{id: 'sl', vector: [[1.2, 0.48], [-0.27, 0.48]], color: 'pink'}, {id: 'sr', vector: [[1.2, 0.48], [2.67, 0.48]], color: 'pink', label: '$\\sigma \\approx 1.47$', anchor: 'e', labelAt: 1}]}] },
        { say: "Your turn. Y takes one, two and three with probabilities nought point five, nought point three and nought point two, and E of Y is one point seven. Find the variance of Y.",
          do: [{clear: 'board'}, {table: [['$y$', '1', '2', '3'], ['$P(Y = y)$', '0.5', '0.3', '0.2']]}, {try: 'Pause the video and try: find $\\operatorname{Var}(Y)$, given $E(Y) = 1.7$.', seconds: 25}, {clear: 'figure'},
            {draw: [{id: 'yb', bars: {values: [0, 0.5, 0.3, 0.2], x0: 0, width: 0.55}}, {id: 'ym', seg: [[1.7, 0], [1.7, 0.56]], dashed: true, color: 'yellow', label: '$1.7$', anchor: 'e', labelAt: 1}]}] },
        { say: "E of Y squared is nought point five, plus one point two, plus one point eight, which is three point five. Then three point five minus two point eight nine gives nought point six one.", t: R`$E(Y^2) = 3.5$, so $\operatorname{Var}(Y) = 3.5 - 2.89 = 0.61$.`,
          do: [{answer: R`$E(Y^2) = 3.5$, so $\operatorname{Var}(Y) = 3.5 - 1.7^2 = 0.61$`}, {draw: [{id: 'yl', vector: [[1.7, 0.42], [0.92, 0.42]], color: 'pink'}, {id: 'yr', vector: [[1.7, 0.42], [2.48, 0.42]], color: 'pink', label: '$\\sigma \\approx 0.78$', anchor: 'e', labelAt: 1}]}], pause: 1.4 },
        { say: "The mistake to watch for is forgetting to square the mean. Three point five minus one point seven is not the variance.",
          do: [{math: R`\operatorname{Var}(Y) = 3.5 - 1.7`, id: 'bad'}, {strike: 'bad'}] },
        { say: "And a quick check: a variance can never be negative. If you get one, something's gone wrong.", do: [{math: R`\operatorname{Var}(X) \ge 0`, id: 'pos'}, {box: 'pos'}] },
        { say: "So the variance is the mean of the squares, minus the square of the mean.",
          do: [{text: R`$\operatorname{Var}(X) = E(X^2) - [E(X)]^2$: the mean of the squares minus the square of the mean.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Scaling and shifting', k: [2], layout: 'split',
      figure: { view: [-3, 14, -0.04, 0.5], axes: 'x', ticks: 2 },
      beats: [
        { say: "Back to the spinner. Say the fair adds a bonus of three ringgit to every prize. What happens to the mean, and to the spread?",
          do: [{title: 'Scaling and shifting'}, {draw: [...sticks(XS), {id: 'm', seg: [[1.2, 0], [1.2, 0.44]], dashed: true, color: 'yellow', label: R`$\mu$`, anchor: 'n', labelAt: 1}]}] },
        { say: "Every value slides three to the right. So the whole picture moves, and the mean goes up by three, to four point two.", t: R`Every value moves $3$ to the right, and the mean goes up by $3$ to $4.2$.`,
          do: [...to(XS.map(x => x + 3)), {animate: {id: 'm', to: {seg: [[4.2, 0], [4.2, 0.44]]}, dur: 1.6}}] },
        { say: "But look at the gaps between the values. They haven't changed. So the spread hasn't changed, and the variance stays at two point one six.", t: R`The gaps are the same, so the variance stays $2.16$.`,
          do: [{math: R`E(X + 3) = 4.2, \qquad \operatorname{Var}(X + 3) = 2.16`}] },
        { say: "Now a different deal: the fair doubles every prize instead. Watch.",
          do: [...to(XS.map(x => 2 * x)), {animate: {id: 'm', to: {seg: [[2.4, 0], [2.4, 0.44]]}, dur: 1.6}}] },
        { say: "Every value doubles, so the mean doubles, to two point four. But every distance from the mean doubles too. And the variance is built from squared distances, so it goes up by two squared, which is four.", t: R`The mean doubles to $2.4$; distances double, so the variance goes up by $2^2 = 4$.`,
          do: [{math: R`E(2X) = 2.4, \qquad \operatorname{Var}(2X) = 4 \times 2.16 = 8.64`}], pause: 1.2 },
        { say: "So here are the two rules. E of a X plus b is a times E of X, plus b. And the variance of a X plus b is a squared times the variance of X.", t: R`$E(aX + b) = aE(X) + b$ and $\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)$.`,
          do: [{clear: 'board'}, {math: R`E(aX + b) = aE(X) + b`, id: 'r1'}, {math: R`\operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)`, id: 'r2'}], pause: 1.2 },
        { say: "Why the first one? E of a X plus b is the sum of a x plus b, times P. Split it into a times the sum of x P, plus b times the sum of P. And the probabilities add to one.", t: R`$\sum (ax + b)P = a\sum xP + b\sum P = aE(X) + b$`,
          do: [{math: R`\sum (ax + b)P(X = x) = a\sum xP(X = x) + b\sum P(X = x)`, id: 'w1'}] },
        { say: "Why the second? Take a X plus b, minus its mean, a mu plus b. The b's cancel, leaving a times X minus mu. Square it, and a squared comes out in front.", t: R`$(aX + b) - (a\mu + b) = a(X - \mu)$, and squaring gives $a^2(X - \mu)^2$.`,
          do: [{math: R`(aX + b) - (a\mu + b) = a(X - \mu)`, id: 'w2'}, {box: 'r2'}], pause: 1.2 },
        { say: "Here's an example. It costs two ringgit to play a new version, and the prize is three times the spinner's value. So the profit is Y equals three X minus two. Find its mean and variance.", t: R`Profit $Y = 3X - 2$. Find $E(Y)$ and $\operatorname{Var}(Y)$.`,
          do: [{clear: 'all'}, {math: R`Y = 3X - 2, \quad E(X) = 1.2, \quad \operatorname{Var}(X) = 2.16`}, {draw: [...sticks(XS), {id: 'm', seg: [[1.2, 0], [1.2, 0.44]], dashed: true, color: 'yellow', label: R`$\mu$`, anchor: 'n', labelAt: 1}]}] },
        { say: "The mean: three times one point two is three point six, and take away two. So E of Y is one point six ringgit.", t: R`$E(Y) = 3(1.2) - 2 = 1.6$`,
          do: [{math: R`E(Y) = 3(1.2) - 2 = 1.6`, id: 'e1'}, ...to(XS.map(x => 3 * x - 2)), {animate: {id: 'm', to: {seg: [[1.6, 0], [1.6, 0.44]]}, dur: 1.6}}] },
        { say: "The variance: the minus two does nothing to the spread, and the three gets squared. Nine times two point one six is nineteen point four four.", t: R`$\operatorname{Var}(Y) = 3^2 \times 2.16 = 19.44$`,
          do: [{math: R`\operatorname{Var}(Y) = 3^2 \times 2.16 = 19.44`, id: 'e2'}, {box: 'e2'}, {draw: {id: 'sy', vector: [[1.6, 0.3], [6.01, 0.3]], color: 'pink', label: '$\\sigma_Y = 3 \\times 1.47$', anchor: 'e', labelAt: 1}}], pause: 1.2 },
        { say: "Your turn. Y has mean one point seven and variance nought point six one. Find the mean and the variance of five minus two Y.", t: R`$E(Y) = 1.7$, $\operatorname{Var}(Y) = 0.61$. Find $E(5 - 2Y)$ and $\operatorname{Var}(5 - 2Y)$.`,
          do: [{clear: 'all'}, {text: R`$E(Y) = 1.7$, $\operatorname{Var}(Y) = 0.61$`}, {try: 'Pause the video and try: find $E(5 - 2Y)$ and $\\operatorname{Var}(5 - 2Y)$.', seconds: 25},
            {draw: [{id: 'y1', seg: [[1, 0], [1, 0.4]], color: 'blue'}, {id: 'y2', seg: [[2, 0], [2, 0.24]], color: 'blue'}, {id: 'y3', seg: [[3, 0], [3, 0.16]], color: 'blue'}, {id: 'ym', seg: [[1.7, 0], [1.7, 0.44]], dashed: true, color: 'yellow', label: '$1.7$', anchor: 'n', labelAt: 1}]}] },
        { say: "The mean is five minus three point four, which is one point six. And the variance is minus two, squared, which is four, times nought point six one. That's two point four four.", t: R`$E = 5 - 3.4 = 1.6$ and $\operatorname{Var} = (-2)^2 \times 0.61 = 2.44$.`,
          do: [{answer: R`$E(5 - 2Y) = 1.6$, $\operatorname{Var}(5 - 2Y) = (-2)^2(0.61) = 2.44$`},
            {animate: {id: 'y1', to: {seg: [[3, 0], [3, 0.4]]}, dur: 1.6}}, {animate: {id: 'y2', to: {seg: [[1, 0], [1, 0.24]]}, dur: 1.6}}, {animate: {id: 'y3', to: {seg: [[-1, 0], [-1, 0.16]]}, dur: 1.6}}, {animate: {id: 'ym', to: {seg: [[1.6, 0], [1.6, 0.44]]}, dur: 1.6}}], pause: 1.4 },
        { say: "Two classic slips. Multiplying the variance by minus two, which gives a negative variance. Or adding the five on. Both are wrong: the shift vanishes, and the scale is squared.",
          do: [{math: R`\operatorname{Var}(5 - 2Y) = -2(0.61)`, id: 'bad1'}, {math: R`\operatorname{Var}(5 - 2Y) = 5 + 4(0.61)`, id: 'bad2'}, {strike: 'bad1'}, {strike: 'bad2'}] },
        { say: "So adding moves the centre but not the spread. Multiplying by a multiplies the variance by a squared.",
          do: [{text: R`$+b$ moves the centre, not the spread; $\times a$ multiplies the variance by $a^2$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The binomial mean and variance', k: [3], layout: 'split',
      figure: { view: [-0.8, 14.8, -0.02, 0.34], axes: 'x', ticks: 2 },
      beats: [
        { say: "A seed sprouts with probability nought point three, independently of the others. You plant ten. How many sprout, on average?",
          do: [{title: 'The binomial mean and variance'}, {draw: {id: 'b', bars: {values: bin(10, 0.3), x0: 0, width: 0.6}}}] },
        { say: "Your gut says three: ten times nought point three. And look where the bars balance. Right at three.", t: R`Ten times $0.3$ is $3$, and the bars balance at $3$.`,
          do: [{draw: {id: 'm', seg: [[3, 0], [3, 0.31]], dashed: true, color: 'yellow', label: R`$np$`, anchor: 'e', labelAt: 1}}] },
        { say: "Change p to a half, and the bars and their balance point slide together, to five.",
          do: [{animate: {id: 'b', to: {bars: {values: bin(10, 0.5)}}, dur: 1.8}}, {animate: {id: 'm', to: {seg: [[5, 0], [5, 0.31]]}, dur: 1.8}}] },
        { say: "At nought point eight, the balance point is at eight. It's always n times p.",
          do: [{animate: {id: 'b', to: {bars: {values: bin(10, 0.8)}}, dur: 1.8}}, {animate: {id: 'm', to: {seg: [[8, 0], [8, 0.31]]}, dur: 1.8}}] },
        { say: "And watch the spread. It's widest at a half, and it squashes up as p heads towards nought or one. The variance has to capture that.",
          do: [{animate: {id: 'b', to: {bars: {values: bin(10, 0.5)}}, dur: 1.8}}, {animate: {id: 'm', to: {seg: [[5, 0], [5, 0.31]]}, dur: 1.8}}] },
        { say: "Here's the result. For X following B of n and p, the mean is n p, and the variance is n p times one minus p.", t: R`For $X \sim B(n, p)$: $E(X) = np$ and $\operatorname{Var}(X) = np(1 - p)$.`,
          do: [{math: R`X \sim B(n, p): \quad E(X) = np, \quad \operatorname{Var}(X) = np(1 - p)`, id: 'res'}], pause: 1.2 },
        { say: "So why is it true? Split X into its n single trials. Call one trial Y: it's one for a success and zero for a failure.",
          do: [{clear: 'all'}, {table: [['$y$', '0', '1'], ['$P(Y = y)$', '$1 - p$', '$p$']]},
            {draw: [{id: 'yb', bars: {values: [0.28, 0.12], x0: 0, width: 0.6}}, {label: [4, 0.2], text: 'one trial', color: 'muted'}]}] },
        { say: "One trial has mean zero times one minus p, plus one times p. That's just p.", t: R`$E(Y) = 0(1 - p) + 1(p) = p$`,
          do: [{math: R`E(Y) = 0(1 - p) + 1 \cdot p = p`}, {draw: {id: 'ym', seg: [[0.3, 0], [0.3, 0.33]], dashed: true, color: 'yellow', label: '$p$', anchor: 'e', labelAt: 1}}] },
        { say: "And E of Y squared is also p, because nought squared and one squared don't change. So the variance of one trial is p minus p squared, which is p times one minus p.", t: R`$E(Y^2) = p$, so $\operatorname{Var}(Y) = p - p^2 = p(1 - p)$.`,
          do: [{math: R`\operatorname{Var}(Y) = p - p^2 = p(1 - p)`}] },
        { say: "Now X is the sum of n of these, all independent. Means add. And for independent trials, variances add too. So the mean is n p, and the variance is n lots of p times one minus p.", t: R`$X = Y_1 + \dots + Y_n$, so $E(X) = np$ and $\operatorname{Var}(X) = np(1 - p)$.`,
          do: [{math: R`X = Y_1 + Y_2 + \dots + Y_n \;\Rightarrow\; np, \ \ np(1 - p)`, id: 'sum'}, {box: 'sum'}, {clear: 'figure'}, {draw: [{id: 'bb', bars: {values: bin(10, 0.3), x0: 0, width: 0.6}}, {id: 'bm', seg: [[3, 0], [3, 0.31]], dashed: true, color: 'yellow', label: '$np$', anchor: 'e', labelAt: 1}]}], pause: 1.4 },
        { say: "And that explains the spread we saw. p times one minus p is biggest at a half, and shrinks to zero at the ends.", do: [{fade: 'bb'}, {fade: 'bm'},
            {draw: [{id: 'pq', fn: '(x/10)*(1 - x/10)', domain: [0, 10], color: 'green'}, {label: [5, 0.25], text: '$p(1 - p)$: biggest at $p = \\frac12$', anchor: 'n', color: 'green'}, {label: [10, 0.02], text: '$p = 1$', anchor: 'e', color: 'muted'}]}] },
        { say: "Let's use it. X follows B of twenty and nought point three five. Find the mean and the standard deviation.", t: R`$X \sim B(20, 0.35)$. Find the mean and the standard deviation.`,
          do: [{clear: 'all'}, {math: R`X \sim B(20, 0.35)`}, {draw: {id: 'b20', bars: {values: bin(20, 0.35).slice(0, 15), x0: 0, width: 0.6}}}] },
        { say: "The mean is twenty times nought point three five, which is seven.", t: R`$E(X) = 20 \times 0.35 = 7$`, do: [{math: R`E(X) = 20 \times 0.35 = 7`}, {draw: {id: 'm7', seg: [[7, 0], [7, 0.3]], dashed: true, color: 'yellow', label: '$7$', anchor: 'e', labelAt: 1}}] },
        { say: "The variance is seven times nought point six five, which is four point five five. So the standard deviation is root four point five five, about two point one three.", t: R`$\operatorname{Var}(X) = 7 \times 0.65 = 4.55$, so $\sigma \approx 2.13$.`,
          do: [{math: R`\operatorname{Var}(X) = 7 \times 0.65 = 4.55, \quad \sigma = \sqrt{4.55} \approx 2.13`, id: 'a1'}, {box: 'a1'}, {draw: [{id: 'sl', vector: [[7, 0.24], [4.87, 0.24]], color: 'pink'}, {id: 'sr', vector: [[7, 0.24], [9.13, 0.24]], color: 'pink', label: '$\\sigma \\approx 2.13$', anchor: 'e', labelAt: 1}]}], pause: 1.2 },
        { say: "Exams love to run this backwards. X is binomial with mean six and variance four point two. Find n and p.", t: R`$X \sim B(n, p)$ with mean $6$ and variance $4.2$. Find $n$ and $p$.`,
          do: [{math: R`np = 6, \qquad np(1 - p) = 4.2`, id: 'b1'}, {clear: 'figure'}, {draw: {id: 'm6', seg: [[6, 0], [6, 0.3]], dashed: true, color: 'yellow', label: '$np = 6$', anchor: 'e', labelAt: 1}}] },
        { say: "Divide the second equation by the first. The n p cancels, and one minus p is four point two over six, which is nought point seven. So p is nought point three, and n is six over nought point three, which is twenty.", t: R`$1 - p = \frac{4.2}{6} = 0.7$, so $p = 0.3$ and $n = \frac{6}{0.3} = 20$.`,
          do: [{math: R`1 - p = \frac{4.2}{6} = 0.7 \;\Rightarrow\; p = 0.3, \ n = 20`, id: 'b2'}, {box: 'b2'}, {draw: {id: 'b203', bars: {values: bin(20, 0.3).slice(0, 15), x0: 0, width: 0.6}}}], pause: 1.2 },
        { say: "Your turn. X follows B of twelve and a quarter. Find its mean and its standard deviation.", t: R`$X \sim B(12, 0.25)$. Find the mean and standard deviation.`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $X \\sim B(12, 0.25)$. Find the mean and the standard deviation.', seconds: 20}, {draw: {id: 'b12', bars: {values: bin(12, 0.25), x0: 0, width: 0.6}}}] },
        { say: "The mean is twelve times a quarter, three. The variance is three times three quarters, two point two five. So the standard deviation is one point five.", t: R`Mean $3$, variance $3 \times 0.75 = 2.25$, standard deviation $1.5$.`,
          do: [{answer: R`$E(X) = 3$, $\operatorname{Var}(X) = 2.25$, $\sigma = 1.5$`}, {draw: [{id: 'm3', seg: [[3, 0], [3, 0.31]], dashed: true, color: 'yellow', label: '$3$', anchor: 'w', labelAt: 1}, {id: 'tl', vector: [[3, 0.29], [1.5, 0.29]], color: 'pink'}, {id: 'tr', vector: [[3, 0.29], [4.5, 0.29]], color: 'pink', label: '$\\sigma = 1.5$', anchor: 'e', labelAt: 1}]}], pause: 1.4 },
        { say: "Watch out for calling n p times one minus p the standard deviation. It's the variance. The standard deviation is its square root.",
          do: [{math: R`\sigma = np(1 - p)`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So a binomial has mean n p and variance n p times one minus p, because it's n independent single trials added up.",
          do: [{text: R`$B(n, p)$: mean $np$, variance $np(1 - p)$, from $n$ independent trials.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Is the model suitable?', k: [4], layout: 'split',
      figure: { view: [-0.8, 5.8, -0.03, 0.5], axes: 'x', ticks: 1 },
      beats: [
        { say: "A quiz has four questions, each with four options. A teacher thinks her sixty students simply guessed. Here's how many got each score.",
          do: [{title: 'Is the model suitable?'}, {table: [['score $x$', '0', '1', '2', '3', '4'], ['students $f$', '21', '24', '9', '4', '2']]}] },
        { say: "If they all guessed, each question is right with probability a quarter, independently. So the score would be B of four and a quarter.", t: R`If they guessed, $X \sim B(4, 0.25)$.`,
          do: [{math: R`\text{model: } X \sim B(4, 0.25)`, id: 'mod'}] },
        { say: "Here's the data, as proportions of the class, in blue.",
          do: [{draw: [{id: 'd', bars: {values: [0.35, 0.4, 0.15, 0.067, 0.033], x0: -0.18, width: 0.34}}, {label: [2.8, 0.3], text: 'data', color: 'blue', anchor: 'e'}]}] },
        { say: "And here's the guessing model, in orange, beside it. Close in places, but look at the ends. More zeros, and more threes and fours, than guessing would give.",
          do: [{draw: [{id: 'mb', bars: {values: bin(4, 0.25), x0: 0.18, width: 0.34}, color: 'orange'}, {label: [2.8, 0.25], text: 'model', color: 'orange', anchor: 'e'}]}] },
        { say: "Let's put numbers on that. The model's mean is four times a quarter, one. Its variance is one times three quarters, nought point seven five.", t: R`Model: mean $1$, variance $0.75$.`,
          do: [{math: R`\text{model: mean } 1, \quad \text{variance } 0.75`, id: 'mm'}] },
        { say: "Now the data. The sum of f x is sixty two, so the mean is sixty two over sixty, about one point oh three.", t: R`$\sum fx = 62$, so the mean is $\frac{62}{60} \approx 1.03$.`,
          do: [{math: R`\bar x = \frac{62}{60} \approx 1.03`, id: 'dm'}] },
        { say: "The sum of f x squared is a hundred and twenty eight. So the variance is a hundred and twenty eight over sixty, minus the mean squared. About one point oh seven.", t: R`$\sum fx^2 = 128$, so the variance is $\frac{128}{60} - 1.033^2 \approx 1.07$.`,
          do: [{math: R`s^2 = \frac{128}{60} - \left(\frac{62}{60}\right)^2 \approx 1.07`, id: 'dv'}] },
        { say: "Compare. The means are close, one point oh three against one. But the data's variance is about one point oh seven, much bigger than nought point seven five.", t: R`The means are close, but $1.07$ is much bigger than $0.75$.`,
          do: [{highlight: 'dv'}, {draw: [{id: 'sd', vector: [[1.03, 0.47], [2.07, 0.47]], color: 'blue', label: '$s \\approx 1.03$', anchor: 'e', labelAt: 1}, {id: 'sm', vector: [[1, 0.43], [1.87, 0.43]], color: 'orange', label: '$\\sigma \\approx 0.87$', anchor: 'e', labelAt: 1}]}] },
        { say: "So what does that tell us, in context? There's too much spread for guessing. That fits some students actually knowing answers, and others not, so the chance of a right answer isn't the same for everyone.",
          do: [{clear: 'board'}, {text: 'Too much spread: the probability of success is not the same for every student.'}, {highlight: 'd'}] },
        { say: "So the guessing model, B of four and a quarter, is not suitable.", do: [{text: R`$B(4, 0.25)$ is not a suitable model.`, id: 'conc', tone: 'good'}, {box: 'conc'}], pause: 1.2 },
        { say: "Here's the method in general. Work out the model's mean and variance. Work out the data's. Compare them. Then say what it means for the situation, naming the assumption that fails.",
          do: [{list: ['Model: mean and variance.', 'Data: mean and variance.', 'Compare them.', 'Comment in context: which assumption fails?']}] },
        { say: "Your turn. A model is B of five and nought point four. Some data have mean two point one and variance one point one eight. Is the model suitable?", t: R`Model $B(5, 0.4)$; data mean $2.1$, variance $1.18$. Suitable?`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: model $B(5, 0.4)$; data mean $2.1$, variance $1.18$. Suitable?', seconds: 25}, {draw: {id: 'm5', bars: {values: bin(5, 0.4), x0: 0, width: 0.5}, color: 'orange'}}] },
        { say: "The model has mean two and variance two times nought point six, which is one point two. Both are close to the data's, so yes, the model looks suitable.", t: R`Model: mean $2$, variance $1.2$. Both close to the data, so it is suitable.`,
          do: [{answer: R`Model mean $2$, variance $1.2$: both close to $2.1$ and $1.18$, so suitable.`}, {draw: [{id: 'mm2', seg: [[2, 0], [2, 0.42]], dashed: true, color: 'orange', label: '$2$', anchor: 'w', labelAt: 1}, {id: 'dm2', seg: [[2.1, 0], [2.1, 0.42]], dashed: true, color: 'blue', label: '$2.1$', anchor: 'e', labelAt: 1}]}], pause: 1.4 },
        { say: "Where people lose marks: comparing only the means, or writing 'it's not suitable' with no reason. Always compare the variance too, and say why in context.",
          do: [{text: 'The means are close, so the model is suitable.', id: 'bad'}, {strike: 'bad'}] },
        { say: "So to judge a model, compare its mean and variance with the data's, and explain the difference in context.",
          do: [{text: 'Compare mean and variance with the data, then comment in context.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
