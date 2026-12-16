/* Elements lecture: Combinations of random variables (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-combo",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": 0,
   "ml": "X − Y",
   "sl": "σ"
  }
 ],
 "hook": "So today, we're going to combine random quantities. Think about the total mass of four bags of flour, or the gap between two runners' times. Each one varies, so how much does the combination vary? And by the end, you'll be able to find the mean, the variance and the distribution of any sum or difference of independent normal variables. There's one result in here that surprises almost everyone, so keep an eye out for it.",
 "ideas": [
  "Let's start with the easy part. Expectations combine just as you'd expect. The expectation of a X plus b Y is a times E of X, plus b times E of Y. And for a difference, it's a minus. That feels pretty reasonable: on average, the total of two things is the total of their averages.",
  "Now here's the surprising part. For independent variables, the variance of a X plus or minus b Y is a squared times the variance of X, plus b squared times the variance of Y. Plus, even for a difference. So why do the variances add when you subtract? Because subtracting a random quantity still adds uncertainty, it doesn't cancel it. Two wobbly numbers make a wobblier gap, never a steadier one.",
  "And there's a lovely fact about normal variables. Any linear combination of independent normal variables is itself normal. So once you've got the mean and the variance, you know the whole distribution. Have a look at the curve: that's the combination, ready to standardise.",
  "This is where most marks are lost. Three separate observations, X one plus X two plus X three, are not the same as three times one observation. So why not? Three separate bags each wobble on their own, and some of the wobbles cancel out. The variance is three sigma squared. But three X is one bag's wobble tripled, so its variance is nine sigma squared. Read the question carefully: is it three different items, or one item scaled?",
  "So how do you answer a question like, what's the chance that X is bigger than Y? Rewrite it as a single variable. X bigger than Y is the same as X minus Y bigger than zero. Now find the mean and the variance of X minus Y, remembering the variances add. Then standardise, and read off the probability."
 ],
 "examples": [
  {
   "q": "$X \\sim N(30, 9)$ and $Y \\sim N(20, 16)$ are independent. Find the distribution of $X - Y$ and $P(X > Y)$.",
   "steps": [
    "X - Y \\sim N(10, 9 + 16) = N(10, 25)",
    "P(X - Y > 0) = P\\left(Z > \\tfrac{0 - 10}{5}\\right) = P(Z > -2)",
    "= 0.9772"
   ],
   "a": "0.9772"
  },
  {
   "q": "Bags of flour have masses $N(1000, 25)$ in grams. Find the distribution of the total mass of $4$ bags.",
   "steps": [
    "\\text{Four separate bags: } X_1 + X_2 + X_3 + X_4",
    "\\sim N(4000, 4 \\times 25) = N(4000, 100)"
   ],
   "a": "N(4000, 100)"
  },
  {
   "q": "Compare the variance of $X_1 + X_2 + X_3$ with that of $3X$, where $\\operatorname{Var}(X) = \\sigma^2$.",
   "steps": [
    "\\operatorname{Var}(X_1 + X_2 + X_3) = 3\\sigma^2",
    "\\operatorname{Var}(3X) = 9\\sigma^2"
   ],
   "a": "3\\sigma^2 \\text{ and } 9\\sigma^2"
  },
  {
   "q": "$X \\sim N(40, 9)$ and $Y \\sim N(25, 4)$ are independent. Find $P(2X - 3Y > 10)$.",
   "steps": [
    "E(2X - 3Y) = 2(40) - 3(25) = 5",
    "\\operatorname{Var}(2X - 3Y) = 4(9) + 9(4) = 72",
    "P(2X - 3Y > 10) = P\\left(Z > \\dfrac{10 - 5}{\\sqrt{72}}\\right) = P(Z > 0.589) = 0.278"
   ],
   "a": "0.278",
   "say": [
    "The mean is two times forty, minus three times twenty five, which is five.",
    "For the variance, square the multipliers and add: four times nine plus nine times four, which is seventy two. Notice it's plus, even though it's a difference.",
    "Standardise: ten minus five, over root seventy two, is nought point five eight nine, so the probability is nought point two seven eight."
   ]
  }
 ]
});

/* The lesson's video, part by part (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  const b = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  /* a normal curve with mean m and standard deviation s */
  const NS = 'exp(-((x-m)/s)^2/2)/(s*sqrt(2*pi))';
  const six = [1 / 6, 1 / 6, 2 / 6, 1 / 6, 1 / 6].map((v) => +v.toFixed(4));

  EL.lec.specs['fs2-combo'].video = {asks: 2, scenes: [
    {part: 'The mean of a combination', k: [0], layout: 'split',
      figure: {view: [-2.2, 6.2, -0.04, 0.45], axes: 'x', ticks: [1, 0.1]},
      beats: [
        b("So today, we're going to combine random quantities: add them, subtract them, and scale them. And by the end, you'll be able to find the mean, the variance and the distribution of any sum or difference of independent normal variables, and use them to compare two quantities.",
          [{title: 'Combining random variables'}]),
        b("Picture a café. A sandwich takes a random time to make, and so does a drink. How long does an order take on average? And how much does that time vary? That's what this lesson is about."),
        b("Let's start with a tiny example we can check by hand. X is a spinner showing one, two or three, all equally likely. Y is a coin showing nought or two.",
          [{table: [[R`$x$`, '1', '2', '3'], [R`$P$`, R`$\tfrac13$`, R`$\tfrac13$`, R`$\tfrac13$`]]}, {table: [[R`$y$`, '0', '2'], [R`$P$`, R`$\tfrac12$`, R`$\tfrac12$`]]}]),
        b("The mean of X is two, and the mean of Y is one.",
          [{math: R`E(X) = 2, \quad E(Y) = 1`}]),
        b("Now list every outcome of X plus Y. There are six, all equally likely: one, three, two, four, three and five. Here they are as a bar chart.",
          [{draw: {bars: {values: six, labels: ['', '', '', '', ''], x0: 1, width: 0.7}, id: 'xy'}}]),
        b("Their mean is eighteen over six, which is three. And three is two plus one.",
          [{math: R`E(X + Y) = \tfrac{18}{6} = 3 = E(X) + E(Y)`, id: 'm1'}, {highlight: 'm1'}], {pause: 1}),
        b("That feels reasonable. On average, the total of two things is the total of their averages."),
        b("Here's the rule in general. The mean of a X plus or minus b Y is a times the mean of X, plus or minus b times the mean of Y.",
          [{clear: 'board'}, {math: R`E(aX \pm bY) = aE(X) \pm bE(Y)`, id: 'rule'}, {box: 'rule'}], {pause: 1.4}),
        b("So why is it true? An expectation is a weighted sum, and sums can be split up. Each outcome contributes a x plus b y, times its probability. Split that into the a x parts and the b y parts, and you get a E of X plus b E of Y.",
          [{math: R`E(aX + bY) = \sum (ax + by)P = a\sum xP + b\sum yP`}]),
        b("And notice that this part doesn't even need X and Y to be independent. Means always add."),
        b("Let's use it. X has mean ten and Y has mean three. Find the mean of two X minus three Y.",
          [{clear: 'board'}, {text: R`$E(X) = 10$, $E(Y) = 3$. Find $E(2X - 3Y)$.`}]),
        b("Scale each mean, and keep the signs. Two times ten, minus three times three.",
          [{math: R`E(2X - 3Y) = 2 \times 10 - 3 \times 3`}]),
        b("That's twenty minus nine, which is eleven.",
          [{math: R`= 11`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. With the same X and Y, find the mean of X minus four Y.",
          [{try: R`Pause the video and try: $E(X - 4Y)$.`, seconds: 20}]),
        b("It's ten minus four times three, which is minus two. A negative mean is fine: on average, four Y is bigger than X.",
          [{answer: R`$10 - 12 = -2$`}], {pause: 1.4}),
        b("The slip here is losing the minus sign. The mean of a difference is a difference of means.",
          [{math: R`E(2X - 3Y) = 2E(X) + 3E(Y)`, id: 'm'}, {strike: 'm'}]),
        b("So the takeaway. Means combine exactly as the variables do.",
          [{math: R`E(aX \pm bY) = aE(X) \pm bE(Y)`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Variances add', k: [1], layout: 'split',
      figure: {view: [-2.2, 6.2, -0.04, 0.45], axes: 'x', ticks: [1, 0.1]},
      beats: [
        b("Now the surprising part. What happens to the variance?",
          [{title: 'Variances add'}]),
        b("Back to our spinner and coin. The variance of X is two thirds, and the variance of Y is one.",
          [{math: R`\operatorname{Var}(X) = \tfrac23, \quad \operatorname{Var}(Y) = 1`}]),
        b("Here's X plus Y again. Its values run from one to five, and its variance works out at five thirds. That's two thirds plus one. So the variances add.",
          [{draw: [{bars: {values: six, labels: ['', '', '', '', ''], x0: 1, width: 0.7}, id: 'xy'}, {label: [3, 0.42], text: R`$X + Y$`, id: 'lp'}]},
            {math: R`\operatorname{Var}(X + Y) = \tfrac53 = \tfrac23 + 1`}]),
        b("So what do you think happens for X minus Y? Most people guess the variances subtract. Let's see.", [], {pause: 1}),
        b("The six outcomes of X minus Y are one, minus one, two, nought, three and one. Watch where the bars go.",
          [{animate: {id: 'xy', to: {bars: {x0: -1}}, dur: 2}}, {fade: 'lp'}, {draw: {label: [1, 0.42], text: R`$X - Y$`, color: 'pink'}, at: 2}]),
        b("Look at that. It's exactly the same shape, just slid two places to the left. The spread hasn't shrunk at all. The variance is still five thirds.",
          [{math: R`\operatorname{Var}(X - Y) = \tfrac53 = \tfrac23 + 1`, id: 'd'}, {box: 'd'}], {pause: 1.4}),
        b("So why do the variances add, even for a difference? Because subtracting a random quantity still adds uncertainty. Two wobbly numbers make a wobblier gap, never a steadier one."),
        b("Here's the rule. For independent X and Y, the variance of a X plus or minus b Y is a squared times the variance of X, plus b squared times the variance of Y. Always plus.",
          [{clear: 'board'}, {math: R`\operatorname{Var}(aX \pm bY) = a^2\operatorname{Var}(X) + b^2\operatorname{Var}(Y)`, id: 'rule'}, {box: 'rule'}], {pause: 1.4}),
        b("Where do the squares come from? Multiplying by a stretches every deviation by a, so every squared deviation grows by a squared. And minus b, squared, is plus b squared. That's why the sign disappears.",
          [{math: R`\operatorname{Var}(aX) = a^2\operatorname{Var}(X), \quad (-b)^2 = b^2`}]),
        b("And where's independence needed? Expand the variance of X plus Y. You get the two variances, plus a cross term that measures how X and Y move together. For independent variables, that cross term is nought.",
          [{math: R`\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y) + 2E\big[(X - \mu_X)(Y - \mu_Y)\big]`}, {text: 'The last term is $0$ when $X$ and $Y$ are independent.', tone: 'muted'}]),
        b("Let's use it. X has variance four and Y has variance one, independently. Find the variance of two X minus three Y.",
          [{clear: 'board'}, {text: R`$\operatorname{Var}(X) = 4$, $\operatorname{Var}(Y) = 1$, independent. Find $\operatorname{Var}(2X - 3Y)$.`}]),
        b("Square each multiplier, and add. Two squared times four, plus three squared times one.",
          [{math: R`\operatorname{Var}(2X - 3Y) = 2^2 \times 4 + 3^2 \times 1`}]),
        b("That's sixteen plus nine, which is twenty five. So the standard deviation is five.",
          [{math: R`= 25, \quad \text{standard deviation } 5`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Find the variance of X minus four Y.",
          [{try: R`Pause the video and try: $\operatorname{Var}(X - 4Y)$.`, seconds: 25}]),
        b("It's one squared times four, plus four squared times one. That's four plus sixteen, which is twenty.",
          [{answer: R`$4 + 16 = 20$`}], {pause: 1.4}),
        b("And here's the slip that loses the most marks. Subtracting the variances for a difference. Four times four, minus nine times one, gives seven, which is wrong.",
          [{math: R`2^2 \times 4 - 3^2 \times 1 = 7`, id: 'm'}, {strike: 'm'}]),
        b("So the takeaway. Square the multipliers, and add the variances, even for a difference.",
          [{text: 'Variances add, even for a difference. Square the multipliers.', id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Normal combinations are normal', k: [2], layout: 'split',
      figure: {view: [0, 16, -0.03, 0.46], axes: 'x', ticks: [2, 0.1]},
      beats: [
        b("We can find the mean and the variance of a combination. But what's its whole distribution? For normal variables, there's a lovely answer.",
          [{title: 'Normal combinations'}]),
        b("Your walk to the bus stop takes W minutes, normal with mean four and standard deviation one. The bus ride takes R minutes, normal with mean six and standard deviation one point five. They're independent.",
          [{math: R`W \sim N(4, 1^2), \quad R \sim N(6, 1.5^2)`},
            {draw: [{fn: NS, params: {m: 4, s: 1}, domain: [0, 16], color: 'blue', label: R`$W$`}, {fn: NS, params: {m: 6, s: 1.5}, domain: [0, 16], color: 'pink', label: R`$R$`}]}],
          {t: R`$W \sim N(4, 1^2)$ and $R \sim N(6, 1.5^2)$, independent.`}),
        b("The total time T is W plus R. Its mean is four plus six, which is ten.",
          [{math: R`E(T) = 4 + 6 = 10`}]),
        b("Its variance is one squared plus one point five squared, which is three point two five.",
          [{math: R`\operatorname{Var}(T) = 1 + 2.25 = 3.25`}]),
        b("And here's the lovely fact. T is normal too. So now we know everything about it.",
          [{math: R`T \sim N(10, 3.25)`, id: 'T'}, {box: 'T'}, {draw: {fn: NS, params: {m: 10, s: 1.8028}, domain: [0, 16], color: 'green', label: R`$T$`}}], {pause: 1.2}),
        b("Notice the green curve is wider and flatter than either of the others. Variances add, so the total is more spread out than either part."),
        b("In general, any linear combination of independent normal variables is normal. a X plus or minus b Y has mean a mu x plus or minus b mu y, and variance a squared sigma x squared, plus b squared sigma y squared.",
          [{clear: 'board'}, {math: R`aX \pm bY \sim N\left(a\mu_X \pm b\mu_Y,\ a^2\sigma_X^2 + b^2\sigma_Y^2\right)`, id: 'rule'}, {box: 'rule'}], {pause: 1.4}),
        b("So why does the bell shape survive? The full proof uses moment generating functions, which come later. What matters here is that normal pieces, added or scaled, always give an exact normal. That isn't true for most distributions."),
        b("So, what's the probability your journey takes more than twelve minutes?",
          [{clear: 'board'}, {text: R`$T \sim N(10, 3.25)$. Find $P(T > 12)$.`}, {draw: {shade: {fn: NS, to2: '0', from: 12, to: 16}, params: {m: 10, s: 1.8028}, color: 'green', id: 'sh'}}]),
        b("Standardise. Twelve minus ten, over the square root of three point two five. The square root is one point eight zero three, so z is one point one zero nine.",
          [{math: R`z = \dfrac{12 - 10}{\sqrt{3.25}} = 1.109`}]),
        b("P of Z more than one point one zero nine is nought point one three three six.",
          [{math: R`P(T > 12) = 0.1336`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Find the probability the journey takes less than nine minutes.",
          [{try: R`Pause the video and try: $P(T < 9)$.`, seconds: 25}]),
        b("Nine minus ten, over one point eight zero three, is minus nought point five five five. P of Z below that is nought point two eight nine five.",
          [{answer: R`$P(Z < -0.555) = 0.2895$`}], {pause: 1.4}),
        b("It works with multiples too. If X is normal with mean thirty and variance nine, and Y is normal with mean twenty and variance sixteen, then three X minus two Y has mean ninety minus forty, which is fifty, and variance eighty one plus sixty four, which is one hundred and forty five.",
          [{math: R`3X - 2Y \sim N(90 - 40,\ 9 \times 9 + 4 \times 16) = N(50, 145)`}], {pause: 1}),
        b("Here's the slip. Adding the standard deviations. One plus one point five is two point five, so people write T is normal with standard deviation two point five. It isn't. Variances add, not standard deviations.",
          [{math: R`T \sim N(10, 2.5^2)`, id: 'm'}, {strike: 'm'}, {math: R`T \sim N(10, 1^2 + 1.5^2)`}]),
        b("So the takeaway. A combination of independent normals is normal. Find its mean and variance, then standardise.",
          [{text: 'Independent normals combine to a normal: mean and variance, then standardise.', id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Separate observations or one multiplied', k: [3], layout: 'split',
      figure: {view: [290, 430, -0.004, 0.048], axes: 'x', ticks: [20, 0.01]},
      beats: [
        b("This is where most marks are lost. What's the difference between adding six separate eggs, and taking one egg six times?",
          [{title: 'Six eggs, or one egg times six?'}]),
        b("Eggs have masses that are normal, with mean sixty grams and standard deviation four. A box holds six eggs.",
          [{math: R`X \sim N(60, 4^2)`}]),
        b("The total mass is X one plus X two, all the way to X six. Six different eggs.",
          [{math: R`T = X_1 + X_2 + \cdots + X_6`}]),
        b("Its mean is six times sixty, three hundred and sixty. Its variance is six lots of sixteen, which is ninety six. The variances of separate eggs add.",
          [{math: R`T \sim N(360,\ 6 \times 16) = N(360, 96)`, id: 'T'}, {draw: {fn: NS, params: {m: 360, s: 9.798}, domain: [290, 430], color: 'green', id: 'g', label: R`$T$`}}]),
        b("Now compare six X. That's one egg's mass, multiplied by six. Its mean is three hundred and sixty too. But its variance is six squared times sixteen, which is five hundred and seventy six.",
          [{math: R`6X \sim N(360,\ 6^2 \times 16) = N(360, 576)`, id: 'S'}]),
        b("Watch the difference. Start from the curve for six eggs, and now multiply one egg by six instead. The curve spreads right out.",
          [{draw: {fn: NS, params: {m: 360, s: 9.798}, domain: [290, 430], color: 'pink', id: 'p'}}, {animate: {id: 'p', to: {params: {s: 24}}, dur: 2.2}, at: 1.4},
            {draw: {label: [404, 0.009], text: R`$6X$`, color: 'pink'}, at: 3.6}], {pause: 1}),
        b("So why? Six separate eggs each wobble on their own. A heavy one here, a light one there, and the wobbles partly cancel. But six X is one egg's wobble, multiplied by six. Nothing cancels."),
        b("Here's the rule. The sum of n separate observations has variance n sigma squared. One observation times n has variance n squared sigma squared.",
          [{clear: 'board'}, {math: R`\operatorname{Var}(X_1 + \cdots + X_n) = n\sigma^2`, id: 'r1'}, {math: R`\operatorname{Var}(nX) = n^2\sigma^2`, id: 'r2'}, {box: 'r1'}, {box: 'r2'}], {pause: 1.4}),
        b("Let's use it. Find the probability that a box of six eggs weighs more than three hundred and seventy grams.",
          [{clear: 'board'}, {text: R`Find $P(T > 370)$, where $T \sim N(360, 96)$.`}, {draw: {shade: {fn: NS, to2: '0', from: 370, to: 430}, params: {m: 360, s: 9.798}, color: 'green'}}]),
        b("It's a box of separate eggs, so we use T, with variance ninety six. Standardise: ten over the square root of ninety six, which is one point zero two one.",
          [{math: R`z = \dfrac{370 - 360}{\sqrt{96}} = 1.021`}]),
        b("P of Z more than one point zero two one is nought point one five three seven.",
          [{math: R`P(T > 370) = 0.1537`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Compare that with six X. Same question, but z is ten over twenty four, which is nought point four one seven, giving nought point three three eight five. Wrongly using six X more than doubles the answer.",
          [{math: R`P(6X > 370) = P(Z > 0.417) = 0.3385`, tone: 'muted'}]),
        b("Your turn. Find the probability that a box of six eggs weighs less than three hundred and fifty five grams.",
          [{try: R`Pause the video and try: $P(T < 355)$.`, seconds: 25}]),
        b("Minus five over the square root of ninety six is minus nought point five one zero. P of Z below that is nought point three zero four nine.",
          [{answer: R`$P(Z < -0.510) = 0.3049$`}], {pause: 1.4}),
        b("And here's the slip. Writing the variance of three separate items as nine sigma squared. That treats them as one item tripled.",
          [{clear: 'board'}, {math: R`\operatorname{Var}(X_1 + X_2 + X_3) = 9\sigma^2`, id: 'm'}, {strike: 'm'}, {math: R`\operatorname{Var}(X_1 + X_2 + X_3) = 3\sigma^2`}]),
        b("So ask yourself one question. Are these different items, or one measurement scaled, like a price per kilo or a change of units? Different items add their variances. A scaled one multiplies by n squared."),
        b("So the takeaway. n separate items: n sigma squared. One item times n: n squared sigma squared.",
          [{text: R`$n$ separate items: $n\sigma^2$. One item times $n$: $n^2\sigma^2$.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Comparing two quantities', k: [4], layout: 'split',
      figure: {view: [-14, 20, -0.012, 0.11], axes: 'x', ticks: [5, 0.02]},
      beats: [
        b("Last part. How do you find the chance that one random quantity beats another?",
          [{title: 'Which is bigger?'}]),
        b("Ali's journey to school takes A minutes, normal with mean thirty five and standard deviation four. Bea's takes B minutes, normal with mean thirty two and standard deviation three. They're independent. What's the chance Ali takes less time than Bea?",
          [{math: R`A \sim N(35, 4^2), \quad B \sim N(32, 3^2)`}, {math: R`P(A < B)?`}]),
        b("Both sides are random, so we can't standardise straight away. So here's the trick. Move everything to one side.",
          [{math: R`P(A < B) = P(A - B < 0)`, id: 'rw'}, {highlight: 'rw'}], {pause: 1}),
        b("Now A minus B is one normal variable. Its mean is thirty five minus thirty two, which is three. Its variance is sixteen plus nine, which is twenty five. Remember, variances add.",
          [{math: R`A - B \sim N(3,\ 16 + 9) = N(3, 25)`}, {draw: {fn: NS, params: {m: 3, s: 5}, domain: [-14, 20], color: 'blue', label: R`$A - B$`}}]),
        b("Here's its curve. Ali takes less time whenever A minus B is negative, the shaded part, left of nought.",
          [{draw: [{seg: [[0, 0], [0, 0.1]], color: 'muted', dashed: true}, {shade: {fn: NS, to2: '0', from: -14, to: 0}, params: {m: 3, s: 5}, color: 'yellow', id: 'sh'}]}]),
        b("Standardise nought. Nought minus three, over five, is minus nought point six. And P of Z less than minus nought point six is nought point two seven four three.",
          [{math: R`P\left(Z < \dfrac{0 - 3}{5}\right) = P(Z < -0.6) = 0.2743`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("So why does this work? Because A less than B, and A minus B less than nought, are the same event. We've just rewritten it as one variable we know everything about."),
        b("So the method is: rewrite the comparison as one combination compared with nought, find its mean and variance, then standardise.",
          [{clear: 'board'}, {math: R`P(X > Y) = P(X - Y > 0)`, id: 'rule'}, {box: 'rule'}], {pause: 1.2}),
        b("Your turn. Find the probability that Bea is at least five minutes faster than Ali.",
          [{try: R`Pause the video and try: $P(A - B \ge 5)$.`, seconds: 30}]),
        b("At least five minutes faster means A minus B is at least five. Five minus three, over five, is nought point four. P of Z more than nought point four is nought point three four four six.",
          [{answer: R`$P(Z > 0.4) = 0.3446$`}], {pause: 1.4}),
        b("Now a harder one. A roll of ribbon has length X, normal with mean fifty centimetres and standard deviation three. You cut two separate pieces, each normal with mean twenty four and standard deviation one. What's the chance the roll is long enough?",
          [{clear: 'all'}, {math: R`X \sim N(50, 3^2), \quad Y_1, Y_2 \sim N(24, 1^2)`}]),
        b("Long enough means X is more than Y one plus Y two. Two separate pieces, so it's Y one plus Y two, not two Y.",
          [{math: R`P(X > Y_1 + Y_2) = P(X - Y_1 - Y_2 > 0)`}]),
        b("The mean is fifty minus twenty four minus twenty four, which is two. The variance is nine plus one plus one, which is eleven.",
          [{math: R`X - Y_1 - Y_2 \sim N(2, 11)`}, {draw: [{fn: NS, params: {m: 2, s: 3.3166}, domain: [-14, 20], color: 'blue'}, {shade: {fn: NS, to2: '0', from: 0, to: 20}, params: {m: 2, s: 3.3166}, color: 'green'}]}]),
        b("So the probability is P of Z more than minus two over root eleven. That's P of Z less than nought point six zero three, which is nought point seven two six eight.",
          [{math: R`P\left(Z > \dfrac{-2}{\sqrt{11}}\right) = P(Z < 0.603) = 0.7268`, id: 'a2'}, {box: 'a2'}], {pause: 1.4}),
        b("Here are the two slips in that question. Subtracting the variances, nine minus one minus one. And treating two pieces as two Y, which would give a variance of thirteen.",
          [{clear: 'board'}, {math: R`\operatorname{Var} = 9 - 1 - 1`, id: 'm1'}, {strike: 'm1'}, {math: R`\operatorname{Var}(X - 2Y) = 9 + 4`, id: 'm2'}, {strike: 'm2'}, {math: R`\operatorname{Var}(X - Y_1 - Y_2) = 9 + 1 + 1 = 11`}]),
        b("So the takeaway. To compare two quantities, subtract, find the mean and the variance of the difference, and compare with nought.",
          [{text: R`$P(X > Y) = P(X - Y > 0)$: subtract, then standardise.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]}
  ]};
})();
