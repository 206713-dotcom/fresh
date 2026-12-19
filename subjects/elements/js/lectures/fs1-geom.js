/* Elements lecture: Geometric and negative binomial distributions (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-geom",
 "viz": [
  "bars",
  {
   "f": "0.3*0.7^(n-1)",
   "n": 10,
   "l": [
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
   "yl": "Geo(0.3)"
  }
 ],
 "hook": "So today, we're going to answer a really simple question: how long do you have to wait? We'll start by rolling a dice until a six turns up. And by the end, you'll be able to find the chance that the wait is any length, for the first success or the fifth, and the average wait too. Think about a board game where you need a six to start. Some people get it straight away. Others are still rolling ten turns later. Both distributions in this lesson come from one idea: a string of failures, then a success.",
 "ideas": [
  "First, when do these models work? You need a run of independent trials, each with just two outcomes, success or failure. And the probability of success, p, must stay the same every time. X counts the trials up to and including the success, so X starts at one, not zero. If the chance changes, say a player gets better with practice, the model breaks.",
  "So what's the chance that the first success comes on trial x? Well, the first x minus one trials must all fail, and then trial x succeeds. That's one minus p, to the power x minus one, times p. The mean wait is one over p, which feels pretty reasonable: if p is a sixth, you expect to wait six rolls. And the variance is one minus p, over p squared.",
  "Now here's a shortcut that saves a lot of adding up. The chance that you need more than x trials is one minus p, to the power x. Why? Needing more than x trials just means the first x trials all failed. So the chance of more than ten rolls to get a six is five sixths to the power ten. And for at most x trials, take that away from one.",
  "What about waiting for the r th success? Here's the key. The last trial must be a success, because that's when you stop. The other r minus one successes can be anywhere in the first x minus one trials. So the probability is x minus one choose r minus one, times p to the r, times one minus p to the power x minus r. The mean is r over p, and the variance is r times one minus p, over p squared.",
  "So how do the two fit together? A negative binomial with r equal to one is just the geometric distribution. And waiting for r successes is like r separate geometric waits, one after another, all independent. That's why the mean and the variance are both r times the geometric ones. So if you ever forget a formula, that picture brings it straight back."
 ],
 "examples": [
  {
   "q": "A dice is rolled until a six appears. Find the probability that this takes exactly $4$ rolls, and the expected number of rolls.",
   "steps": [
    "X \\sim \\text{Geo}\\left(\\tfrac16\\right)",
    "P(X = 4) = \\left(\\tfrac56\\right)^3 \\tfrac16 = 0.0965",
    "E(X) = \\tfrac{1}{1/6} = 6"
   ],
   "a": "0.0965,\\ 6"
  },
  {
   "q": "For the same dice, find the probability that more than $10$ rolls are needed.",
   "steps": [
    "P(X > 10) = \\left(\\tfrac56\\right)^{10}",
    "= 0.1615"
   ],
   "a": "0.1615"
  },
  {
   "q": "A basketball player scores with probability $0.4$ each shot. Find the probability that her third basket comes on her sixth shot.",
   "steps": [
    "\\binom{5}{2}(0.4)^3(0.6)^3",
    "= 10 \\times 0.064 \\times 0.216 = 0.1382"
   ],
   "a": "0.1382"
  },
  {
   "q": "The basketball player scores with probability $0.4$ on each shot. Find the mean and the standard deviation of the number of shots she needs to score $3$ baskets.",
   "steps": [
    "X \\sim \\text{negative binomial with } r = 3,\\ p = 0.4",
    "E(X) = \\tfrac{3}{0.4} = 7.5",
    "\\operatorname{Var}(X) = \\dfrac{3(0.6)}{0.4^2} = 11.25,\\quad \\sigma = \\sqrt{11.25} = 3.35"
   ],
   "a": "7.5,\\ 3.35",
   "say": [
    "We're waiting for the third success, so it's a negative binomial with r equal to three and p equal to nought point four.",
    "The mean is r over p, three over nought point four, which is seven and a half shots.",
    "The variance is three times nought point six, over nought point four squared, which is eleven point two five, so the standard deviation is its square root, three point three five."
   ]
  }
 ]
});

/* The video, written by hand in short parts, one syllabus point each (js/vx/build.js uses it in place of the lecture's own scenes). */
(function () {
  const R = String.raw;
  const geo = (p, n) => Array.from({length: n}, (_, i) => +(Math.pow(1 - p, i) * p).toFixed(4));
  const tail = (p, n, after) => geo(p, n).map((v, i) => (i + 1 > after ? v : 0));
  /* trials as boxes in a row: S for a success, F for a failure */
  const HZ = [0.3077, 0.3137, 0.32, 0.3265, 0.3333, 0.3404, 0.3478, 0.3556, 0.3636, 0.3721, 0.381, 0.3902, 0.4, 0.4103];   // 4 x P(ace on draw k | none before) = 4 x 4/(53 - k), drawn to scale with each other
  const row = (y, marks, col) => marks.split('').map((m, i) => ({id: 'r' + y + '-' + i, rect: [[i + 0.55, y - 0.4], 0.9, 0.8], fill: m === 'S', color: m === 'S' ? (col || 'green') : 'muted'}));
  EL.lec.specs['fs1-geom'].video = { asks: 2, scenes: [

    { part: 'The geometric model', k: [0, 1], layout: 'split',
      figure: { view: [0, 14.8, -0.03, 0.76], axes: 'x', ticks: 1 },
      beats: [
        { say: "So today, we're going to answer a really simple question: how long do you have to wait? And by the end, you'll be able to find the chance that a wait is any length, for the first success or the fifth, along with the average wait and its spread.",
          do: [{title: 'The geometric model'}, {draw: {id: 'pv', bars: {values: geo(1 / 6, 14), x0: 1, width: 0.6}, color: 'muted'}}] },
        { say: "Think of a board game where you need a six to start. Some people roll it straight away. Others are still rolling ten turns later. Let X be the number of rolls it takes.",
          do: [{fade: 'pv'}, {math: R`X = \text{the number of rolls to get a six}`}] },
        { say: "So what does a wait of four rolls look like? Fail, fail, fail, then succeed. Three rolls that aren't sixes, then a six.",
          do: [{math: R`\text{F} \;\; \text{F} \;\; \text{F} \;\; \text{S}`, id: 'seq'}, {draw: [1, 2, 3, 4].map(i => ({id: 'x' + i, rect: [[i - 0.42, 0.62], 0.84, 0.1], fill: i === 4, color: i === 4 ? 'green' : 'muted', label: i === 4 ? 'S' : 'F'}))}] },
        { say: "Each fail has probability five sixths, and the success one sixth. If the rolls are independent, we just multiply.", t: R`Each fail has probability $\frac56$, the success $\frac16$; multiply.`,
          do: [{math: R`P(X = 4) = \tfrac56 \times \tfrac56 \times \tfrac56 \times \tfrac16`, id: 'p4'}, {draw: {id: 'xp', label: [2.5, 0.57], text: '$\\frac56 \\times \\frac56 \\times \\frac56 \\times \\frac16$'}}] },
        { say: "That's five sixths cubed times one sixth, about nought point nought nine six five.", t: R`$\left(\frac56\right)^3\frac16 \approx 0.0965$`,
          do: [{replace: 'p4', math: R`P(X = 4) = \left(\tfrac56\right)^3 \tfrac16 \approx 0.0965`}], pause: 1.2 },
        { say: "Do that for every x, and here's the whole distribution. It starts at x equals one, the tallest bar, and every bar after is five sixths of the one before.", t: R`It starts at $x = 1$, and each bar is $\frac56$ of the one before.`,
          do: [{draw: {id: 'b', bars: {values: geo(1 / 6, 14), x0: 1, width: 0.6}}}, {draw: {id: 'b4', label: [4, 0.0965], text: '$0.0965$', anchor: 'n', color: 'yellow'}, at: 1.4}] },
        { say: "Now push the chance of success up to a half. The bars fall away much faster. With a likely success, long waits become rare.",
          do: [{fade: 'b4'}, {animate: {id: 'b', to: {bars: {values: geo(0.5, 14)}}, dur: 2}}] },
        { say: "And back down to a sixth. A long, slow tail.", do: [{animate: {id: 'b', to: {bars: {values: geo(1 / 6, 14)}}, dur: 2}}] },
        { say: "So here's the model. If the first success comes on trial x, the first x minus one trials fail, and then one succeeds. That's one minus p, to the power x minus one, times p.", t: R`$P(X = x) = (1 - p)^{x - 1}p$`,
          do: [{clear: 'board'}, {math: R`X \sim \text{Geo}(p): \quad P(X = x) = (1 - p)^{x - 1}p, \quad x = 1, 2, 3, \dots`, id: 'pmf'}, {box: 'pmf'}], pause: 1.4 },
        { say: "But that multiplying only works under some conditions. What are they? Each trial has just two outcomes, success or failure. The trials are independent. And the probability of success, p, stays the same every time.",
          do: [{list: ['Two outcomes each trial: success or failure.', 'Trials independent.', 'The same probability $p$ every time.', '$X$ counts trials up to and including the success.']}, {highlight: 'x1'}, {highlight: 'x2'}, {highlight: 'x3'}, {highlight: 'x4'}] },
        { say: "And notice what X counts: the trials up to and including the success. So X starts at one, not zero.", do: [{math: R`x = 1, 2, 3, \dots \quad (\text{never } 0)`}, {draw: {id: 'one', label: [1.3, 0.2], text: 'starts at $x = 1$', anchor: 'e', color: 'yellow'}}] },
        { say: "Let's test that. You draw cards from a pack, without putting them back, until you get an ace. Is the number of draws geometric?",
          do: [{clear: 'all'}, {text: 'Draw cards without replacement until an ace. Geometric?', tone: 'accent'},
            {draw: [{id: 'hz', seg: HZ.map((v, i) => [i + 1, v]), color: 'pink'}, {label: [7.5, 0.47], text: 'chance of an ace, draw by draw', color: 'pink'}]}] },
        { say: "No. Each card you take out changes the pack, so the chance of an ace changes every draw, and the draws aren't independent. Put each card back and shuffle, and it would be geometric.",
          do: [{text: 'No: without replacement, $p$ changes each draw.', tone: 'good'}, {highlight: 'hz'}, {draw: [{id: 'flat', seg: [[1, 0.3077], [14, 0.3077]], dashed: true, color: 'green'}, {label: [10.5, 0.25], text: 'with replacement: the same', color: 'green'}], at: 3}] },
        { say: "Your turn. A player scores a free throw with probability nought point three, independently each time. Find the probability that her first score is on her third throw.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $p = 0.3$. Find $P(X = 3)$.', seconds: 20}, {draw: {id: 'b3', bars: {values: geo(0.3, 14), x0: 1, width: 0.6}, color: 'muted'}}] },
        { say: "Two misses, then a score. Nought point seven squared, times nought point three, which is nought point one four seven.", t: R`$0.7^2 \times 0.3 = 0.147$`,
          do: [{answer: R`$P(X = 3) = 0.7^2 \times 0.3 = 0.147$`}, {draw: [{id: 'b33', bars: {values: [0, 0, 0.147], x0: 1, width: 0.6}, color: 'orange'}, {label: [3, 0.147], text: '$0.147$', anchor: 'n', color: 'orange'}]}], pause: 1.4 },
        { say: "Watch the power. A common slip is using one minus p to the power x. But the last trial is the success, so there are only x minus one failures.",
          do: [{math: R`P(X = 3) = 0.7^3 \times 0.3`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the geometric distribution is a run of failures, then one success: one minus p to the x minus one, times p.",
          do: [{text: R`$x - 1$ failures, then a success: $(1 - p)^{x - 1}p$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The mean and variance of the geometric', k: [1], layout: 'split',
      figure: { view: [0, 10, 0, 10], equal: true },
      beats: [
        { say: "If a six comes up one time in six, how long do you wait, on average? Most people say six. And they're right. But why?",
          do: [{title: 'The mean and variance of the geometric'}, {math: R`E(X) = 6 \ ? \quad \text{why}`}, {draw: {id: 'mq', label: [1.2, 5.7], text: '$\\mu = \\, ?$', anchor: 'n'}}] },
        { say: "Here's a neat argument. Look at just the first trial. It either succeeds, or it fails.",
          do: [{draw: [{id: 'o', point: [1.2, 5], color: 'white'}, {id: 'up', seg: [[1.2, 5], [5, 8]], color: 'green', label: '$p$'}, {id: 'dn', seg: [[1.2, 5], [5, 2]], color: 'pink', label: '$1 - p$'}]}] },
        { say: "If it succeeds, with probability p, the wait is over. It took exactly one trial.",
          do: [{draw: {label: [5.4, 8], text: 'done: $1$ trial', anchor: 'w', color: 'green'}}] },
        { say: "If it fails, with probability one minus p, we've used up one trial, and then we're back exactly where we started. Because the trials are independent, the rest of the wait looks just like the whole wait.",
          do: [{draw: {label: [5.4, 2], text: '$1 +$ a fresh wait', anchor: 'w', color: 'pink'}}] },
        { say: "So, writing mu for the mean: mu equals p times one, plus one minus p times one plus mu.", t: R`$\mu = p \cdot 1 + (1 - p)(1 + \mu)$`,
          do: [{math: R`\mu = p \cdot 1 + (1 - p)(1 + \mu)`, id: 'm1'}] },
        { say: "Expand: mu equals p, plus one minus p, plus mu minus p mu. That's one, plus mu, minus p mu.", t: R`$\mu = 1 + \mu - p\mu$`,
          do: [{math: R`\mu = 1 + \mu - p\mu`, id: 'm2'}] },
        { say: "The mu's on each side cancel, leaving p mu equals one. So the mean is one over p.", t: R`$p\mu = 1$, so $\mu = \frac1p$.`,
          do: [{math: R`p\mu = 1 \;\Rightarrow\; E(X) = \frac1p`, id: 'm3'}, {box: 'm3'}], pause: 1.4 },
        { say: "Same trick for E of X squared, though the algebra is longer. It comes out at two minus p, over p squared. Take away the mean squared, and the variance is one minus p, over p squared.", t: R`$E(X^2) = \frac{2 - p}{p^2}$, so $\operatorname{Var}(X) = \frac{2 - p}{p^2} - \frac{1}{p^2} = \frac{1 - p}{p^2}$.`,
          do: [{clear: 'board'}, {math: R`E(X^2) = \frac{2 - p}{p^2}`, id: 'v1'}, {math: R`\operatorname{Var}(X) = \frac{2 - p}{p^2} - \frac{1}{p^2} = \frac{1 - p}{p^2}`, id: 'v2'}] },
        { say: "So here are the results to know. Mean one over p. Variance one minus p over p squared. Both are in the formula book, but now you know where they come from.",
          do: [{math: R`E(X) = \frac1p, \qquad \operatorname{Var}(X) = \frac{1 - p}{p^2}`, id: 'res'}, {box: 'res'}], pause: 1.4 },
        { say: "Do they make sense? As p gets small, the mean grows, which is right: rare successes mean long waits. And the variance grows even faster, because of the p squared. Long waits are also very unpredictable.", do: [{clear: 'figure'}, {draw: [{id: 'ax', seg: [[0.3, 9.8], [0.3, 0.3], [10, 0.3]], color: 'muted'}, {label: [9.8, 0.75], text: '$p$', color: 'muted'},
            {id: 'mc', fn: '10/x', domain: [1, 10], color: 'blue', label: '$E(X) = \\frac1p$', anchor: 'e', labelAt: 4},
            {id: 'vc', fn: '(1 - x/10)*100/x^2', domain: [2.4, 10], color: 'pink', label: '$\\operatorname{Var}(X)$', anchor: 'e', labelAt: 3.3}]}] },
        { say: "Let's do the dice. p is one sixth. The mean is one over a sixth, which is six rolls.", t: R`$E(X) = \frac{1}{1/6} = 6$`,
          do: [{clear: 'board'}, {math: R`E(X) = \frac{1}{1/6} = 6`}, {draw: {id: 'd6', point: [1.667, 6], label: 'dice: $6$', anchor: 'w'}}] },
        { say: "The variance is five sixths over one thirty-sixth. That's five sixths times thirty six, which is thirty.", t: R`$\operatorname{Var}(X) = \frac{5/6}{1/36} = 30$`,
          do: [{math: R`\operatorname{Var}(X) = \frac{5/6}{1/36} = 30`}] },
        { say: "So the standard deviation is root thirty, about five point four eight rolls. Almost as big as the mean itself. That's why some people wait ages.", t: R`$\sigma = \sqrt{30} \approx 5.48$`,
          do: [{math: R`\sigma = \sqrt{30} \approx 5.48`, id: 'sd'}, {box: 'sd'}], pause: 1.2 },
        { say: "Your turn. A machine part fails a test with probability nought point two, independently each time. Find the mean and the variance of the number of tests up to and including the first failure.",
          do: [{try: 'Pause the video and try: $p = 0.2$. Find $E(X)$ and $\\operatorname{Var}(X)$.', seconds: 20}] },
        { say: "The mean is one over nought point two, which is five. The variance is nought point eight over nought point nought four, which is twenty.", t: R`$E(X) = 5$, $\operatorname{Var}(X) = \frac{0.8}{0.04} = 20$.`,
          do: [{answer: R`$E(X) = \frac{1}{0.2} = 5$, $\operatorname{Var}(X) = \frac{0.8}{0.2^2} = 20$`}, {draw: {id: 'd5', point: [2, 5], color: 'green', label: '$5$', anchor: 'e'}}], pause: 1.4 },
        { say: "The slip to avoid: forgetting to square the p on the bottom of the variance.",
          do: [{math: R`\operatorname{Var}(X) = \frac{1 - p}{p}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the average wait is one over p, because a failure just starts the wait again.",
          do: [{text: R`$E(X) = \frac1p$, $\operatorname{Var}(X) = \frac{1 - p}{p^2}$: a failure starts the wait again.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'More than x trials', k: [2], layout: 'split',
      figure: { view: [0, 16.8, -0.012, 0.19], axes: 'x', ticks: 2 },
      beats: [
        { say: "What's the chance you need more than ten rolls to get a six? You could add up the bars for eleven, twelve, thirteen and on forever. Or there's a much better way.",
          do: [{title: 'More than x trials'}, {draw: {id: 'b', bars: {values: geo(1 / 6, 16), x0: 1, width: 0.6}}}] },
        { say: "Here's the tail we want, in orange: everything beyond ten.",
          do: [{draw: {id: 't', bars: {values: tail(1 / 6, 16, 10), x0: 1, width: 0.6}, color: 'orange'}}] },
        { say: "So what does needing more than ten rolls actually mean? It means the first ten rolls all failed. That's all. Whatever happens after doesn't matter.",
          do: [{math: R`X > 10 \iff \text{the first 10 rolls all fail}`, id: 'why'}] },
        { say: "And ten failures in a row has probability five sixths to the power ten.", t: R`$P(X > 10) = \left(\frac56\right)^{10}$`,
          do: [{math: R`P(X > 10) = \left(\tfrac56\right)^{10} \approx 0.1615`, id: 'a1'}, {box: 'a1'}], pause: 1.2 },
        { say: "So about one person in six is still waiting after ten rolls. No infinite sum needed.", do: [{highlight: 't'}, {draw: {label: [13.5, 0.06], text: '$\\approx \\frac16$ still waiting', color: 'orange'}}] },
        { say: "In general: P of X greater than x is one minus p, to the power x. And for at most x trials, take it away from one.", t: R`$P(X > x) = (1 - p)^x$ and $P(X \le x) = 1 - (1 - p)^x$.`,
          do: [{clear: 'board'}, {math: R`P(X > x) = (1 - p)^x`, id: 'r1'}, {math: R`P(X \le x) = 1 - (1 - p)^x`, id: 'r2'}, {box: 'r1'}], pause: 1.4 },
        { say: "Careful with greater than or equal. X at least x means more than x minus one, so the power is x minus one.", t: R`$P(X \ge x) = P(X > x - 1) = (1 - p)^{x - 1}$`,
          do: [{math: R`P(X \ge x) = (1 - p)^{x - 1}`, id: 'r3'}] },
        { say: "Now a range. What's the chance the six arrives somewhere from roll four to roll eight? That's more than three, but not more than eight.", t: R`$P(4 \le X \le 8) = P(X > 3) - P(X > 8)$`,
          do: [{clear: 'board'}, {math: R`P(4 \le X \le 8) = P(X > 3) - P(X > 8)`, id: 'g1'}, {animate: {id: 't', to: {bars: {values: geo(1 / 6, 16).map((v, i) => (i + 1 >= 4 && i + 1 <= 8 ? v : 0))}}, dur: 1.5}}] },
        { say: "That's five sixths cubed, minus five sixths to the eight. Nought point five seven nine minus nought point two three three, which is about nought point three four six.", t: R`$\left(\frac56\right)^3 - \left(\frac56\right)^8 \approx 0.5787 - 0.2326 = 0.346$`,
          do: [{math: R`= \left(\tfrac56\right)^3 - \left(\tfrac56\right)^8 \approx 0.346`, id: 'g2'}, {box: 'g2'}], pause: 1.2 },
        { say: "And here's a classic exam question. How many rolls must you allow, so that you're at least ninety percent sure of getting a six?",
          do: [{clear: 'all'}, {math: R`\text{smallest } n \text{ with } P(X \le n) \ge 0.9`},
            {draw: [{id: 'cdf', fn: '0.18*(1 - (5/6)^x)', domain: [0, 16.5], color: 'blue'}, {label: [9, 0.1], text: '$P(X \\le n)$', color: 'blue'}, {id: 'l90', seg: [[0, 0.162], [16.5, 0.162]], dashed: true, color: 'pink', label: '$0.9$', anchor: 'n', labelAt: 0.05}]}] },
        { say: "We need one minus five sixths to the n to be at least nought point nine. So five sixths to the n must be at most nought point one.", t: R`$1 - \left(\frac56\right)^n \ge 0.9$, so $\left(\frac56\right)^n \le 0.1$.`,
          do: [{math: R`\left(\tfrac56\right)^n \le 0.1`, id: 'n1'}] },
        { say: "Take logs. Careful: the log of five sixths is negative, so dividing by it flips the inequality. n is at least twelve point six three.", t: R`$n \ge \frac{\ln 0.1}{\ln(5/6)} = 12.63$, flipping the inequality.`,
          do: [{math: R`n \ge \frac{\ln 0.1}{\ln \frac56} = 12.63\ldots`, id: 'n2', note: 'dividing by a negative flips it'}] },
        { say: "n is a whole number, so allow thirteen rolls. Check: twelve rolls gives nought point eight eight eight, not quite enough. Thirteen gives nought point nine oh seven.", t: R`$n = 13$: $P(X \le 12) = 0.888$, $P(X \le 13) = 0.907$.`,
          do: [{math: R`n = 13`, id: 'n3'}, {box: 'n3'}, {draw: [{id: 'p12', point: [12, 0.1597], color: 'pink'}, {id: 'p13', point: [13, 0.1632], color: 'green', label: '$13$', anchor: 'n'}]}], pause: 1.2 },
        { say: "Your turn. With p equal to nought point three, find P of X greater than five, and P of X at least five.", t: R`$p = 0.3$. Find $P(X > 5)$ and $P(X \ge 5)$.`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $p = 0.3$. Find $P(X > 5)$ and $P(X \\ge 5)$.', seconds: 25}, {draw: {id: 'g3', bars: {values: geo(0.3, 16).map(v => v * 0.55), x0: 1, width: 0.6}, color: 'muted'}}] },
        { say: "More than five means five failures: nought point seven to the five, about nought point one six eight. At least five means four failures: nought point seven to the four, which is nought point two four oh one.", t: R`$0.7^5 \approx 0.168$ and $0.7^4 = 0.2401$.`,
          do: [{answer: R`$P(X > 5) = 0.7^5 \approx 0.168$, $\;P(X \ge 5) = 0.7^4 = 0.2401$`}, {draw: [{id: 'g3t', bars: {values: tail(0.3, 16, 5).map(v => v * 0.55), x0: 1, width: 0.6}, color: 'orange'}, {id: 'g35', bars: {values: [0, 0, 0, 0, 0.0396], x0: 1, width: 0.6}, color: 'pink'}, {label: [9, 0.05], text: '$X > 5$', color: 'orange'}, {label: [5, 0.0396], text: '$X = 5$', anchor: 'n', color: 'pink'}]}], pause: 1.4 },
        { say: "And that's exactly the mistake people make: using the same power for both.",
          do: [{math: R`P(X \ge 5) = 0.7^5`, id: 'bad'}, {strike: 'bad'}, {highlight: 'g35'}] },
        { say: "So: more than x trials means x failures in a row.",
          do: [{text: R`$P(X > x) = (1 - p)^x$: the first $x$ trials all fail.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Waiting for the rth success', k: [3], layout: 'split',
      figure: { view: [0, 8, -3.2, 1] },
      beats: [
        { say: "A basketball player scores with probability nought point four. What's the chance that her third basket comes on her seventh shot?",
          do: [{title: 'Waiting for the $r$th success'}, {math: R`\text{3rd basket on shot } 7: \ P = \, ?`}, {draw: row(0, 'FFFFFFF')}] },
        { say: "Let's draw the seven shots as boxes. Green for a basket. Here's one way it could happen.",
          do: [{draw: row(0, 'SFFSFFS')}, {draw: {label: [4, 0.75], text: 'shots 1 to 7', color: 'muted'}}] },
        { say: "And here's another. And another. The baskets can be in different places. But what's the same every time?",
          do: [{draw: row(-1.3, 'FSSFFFS', 'green')}, {draw: row(-2.6, 'FFFSFSS', 'green')}] },
        { say: "The seventh shot is always a basket. It has to be, because that's when she reaches three. The other two baskets can be anywhere in the first six.",
          do: [{draw: {rect: [[6.5, -3.05], 1, 3.5], color: 'yellow', id: 'last'}}] },
        { say: "So count the arrangements: choose two places out of six for the other baskets. That's six choose two, which is fifteen.", t: R`Choose $2$ of the first $6$ shots: $\binom62 = 15$.`,
          do: [{math: R`\binom{6}{2} = 15 \text{ arrangements}`, id: 'c'}] },
        { say: "And every arrangement has three baskets and four misses, so each has probability nought point four cubed, times nought point six to the four.", t: R`Each has probability $0.4^3 \times 0.6^4$.`,
          do: [{math: R`\text{each: } 0.4^3 \times 0.6^4`, id: 'e'}] },
        { say: "Multiply: fifteen times nought point nought six four times nought point one two nine six. About nought point one two four.", t: R`$15 \times 0.064 \times 0.1296 \approx 0.124$`,
          do: [{math: R`P(X = 7) = 15 \times 0.4^3 \times 0.6^4 \approx 0.124`, id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "So here's the general rule, the negative binomial distribution. If X is the trial of the r th success, the last trial is fixed as a success, and the other r minus one go among the first x minus one trials.", t: R`$X$ is the trial of the $r$th success.`,
          do: [{clear: 'board'}, {math: R`P(X = x) = \binom{x - 1}{r - 1}p^r(1 - p)^{x - r}`, id: 'pmf'}, {box: 'pmf'}], pause: 1.4 },
        { say: "Read it piece by piece. x minus one choose r minus one counts the arrangements. p to the r is the r successes. And one minus p to the x minus r is the failures.", t: R`$\binom{x-1}{r-1}$ arrangements, $p^r$ for the successes, $(1-p)^{x-r}$ for the failures.`,
          do: [{list: [R`$\binom{x - 1}{r - 1}$: where the other successes go`, R`$p^r$: the $r$ successes`, R`$(1 - p)^{x - r}$: the failures`]}, {draw: {id: 'six', rect: [[0.5, -3.05], 6, 3.5], color: 'blue'}}, {highlight: 'six'}, {highlight: 'last', at: 4.5}] },
        { say: "And its mean and variance are r over p, and r times one minus p over p squared. We'll see exactly why in the next part.", t: R`$E(X) = \frac rp$, $\operatorname{Var}(X) = \frac{r(1 - p)}{p^2}$.`,
          do: [{math: R`E(X) = \frac rp, \qquad \operatorname{Var}(X) = \frac{r(1 - p)}{p^2}`, id: 'mv'}], pause: 1.2 },
        { say: "Your turn. A dice is rolled until two sixes have appeared. Find the probability that this takes exactly five rolls.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: the second six on the fifth roll.', seconds: 25}, {draw: row(0.45, 'FFFFS')}] },
        { say: "The fifth roll is the second six, and the other six is among the first four rolls: four ways. So four times one sixth squared, times five sixths cubed. About nought point nought six four three.", t: R`$\binom41\left(\frac16\right)^2\left(\frac56\right)^3 \approx 0.0643$`,
          do: [{answer: R`$\binom{4}{1}\left(\tfrac16\right)^2\left(\tfrac56\right)^3 \approx 0.0643$`}, {draw: [...row(0.45, 'SFFFS'), ...row(-0.55, 'FSFFS'), ...row(-1.55, 'FFSFS'), ...row(-2.55, 'FFFSS'), {label: [5.8, -1.05], text: '$4$ ways', anchor: 'e', color: 'green'}]}], pause: 1.4 },
        { say: "The mistake to avoid is choosing from all the trials. Seven choose three counts arrangements where the seventh shot is a miss, and those don't count.",
          do: [{clear: 'figure'}, {math: R`\binom{7}{3}(0.4)^3(0.6)^4`, id: 'bad'}, {strike: 'bad'}, {draw: [...row(0, 'SFSSFFF'), {id: 'miss', rect: [[6.5, -0.5], 1, 1], color: 'pink'}, {label: [5.6, -0.8], text: 'a miss: not allowed', color: 'pink'}]}] },
        { say: "So for the r th success: the last trial is fixed, and the rest are arranged in x minus one choose r minus one ways.",
          do: [{text: R`The last trial is the $r$th success: $\binom{x - 1}{r - 1}$, not $\binom{x}{r}$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'One wait after another', k: [4], layout: 'split',
      figure: { view: [0, 13, -1.5, 2.5] },
      beats: [
        { say: "Here's a beautiful way to see the negative binomial. Waiting for the third success is just three separate waits, one after another.",
          do: [{title: 'One wait after another'}, {draw: row(0, 'FFSFFFSFFFFS')}] },
        { say: "The first wait ends at the first success. Here, three trials.",
          do: [{draw: {id: 'w1', seg: [[0.55, -0.8], [3.45, -0.8]], color: 'blue', label: '$G_1 = 3$'}}] },
        { say: "Then the clock starts again. Because the trials are independent, the next wait doesn't remember the first. Here it's four trials.",
          do: [{draw: {id: 'w2', seg: [[3.55, -0.8], [7.45, -0.8]], color: 'pink', label: '$G_2 = 4$'}}] },
        { say: "And the third wait is five trials. In total, twelve.",
          do: [{draw: {id: 'w3', seg: [[7.55, -0.8], [12.45, -0.8]], color: 'orange', label: '$G_3 = 5$'}}] },
        { say: "So X is the sum of r independent geometric waits, each with the same p.", t: R`$X = G_1 + G_2 + \dots + G_r$, each $G_i \sim \text{Geo}(p)$.`,
          do: [{math: R`X = G_1 + G_2 + \dots + G_r, \quad G_i \sim \text{Geo}(p)`, id: 'sum'}], pause: 1.2 },
        { say: "Now the mean and variance fall straight out. Means always add, so the mean is r lots of one over p.", t: R`$E(X) = r \times \frac1p = \frac rp$`,
          do: [{math: R`E(X) = r \times \frac1p = \frac rp`}] },
        { say: "And because the waits are independent, the variances add too. So the variance is r lots of one minus p over p squared.", t: R`$\operatorname{Var}(X) = r \times \frac{1 - p}{p^2}$`,
          do: [{math: R`\operatorname{Var}(X) = r \times \frac{1 - p}{p^2} = \frac{r(1 - p)}{p^2}`, id: 'v'}, {box: 'v'}], pause: 1.4 },
        { say: "And with r equal to one, there's just one wait. The negative binomial becomes the geometric distribution. Check the formula: zero choose zero is one, and it gives back one minus p to the x minus one, times p.", t: R`With $r = 1$: $\binom{x-1}{0}p(1-p)^{x-1}$, the geometric.`,
          do: [{math: R`r = 1: \ \binom{x - 1}{0}p(1 - p)^{x - 1} = (1 - p)^{x - 1}p`, id: 'r1'}] },
        { say: "Let's use it. Our player scores with probability nought point four. Find the mean and the standard deviation of the number of shots she needs for three baskets.",
          do: [{clear: 'board'}, {math: R`r = 3, \quad p = 0.4: \quad E(X), \ \sigma \ ?`}] },
        { say: "The mean is three over nought point four, which is seven and a half shots.", t: R`$E(X) = \frac{3}{0.4} = 7.5$`,
          do: [{math: R`E(X) = \frac{3}{0.4} = 7.5`}, {draw: {id: 'm75', seg: [[7.5, -1.2], [7.5, 0.9]], dashed: true, color: 'yellow', label: 'mean $7.5$', anchor: 'n', labelAt: 1}}] },
        { say: "The variance is three times nought point six, over nought point one six. That's eleven point two five. So the standard deviation is about three point three five.", t: R`$\operatorname{Var}(X) = \frac{3(0.6)}{0.16} = 11.25$, $\sigma \approx 3.35$`,
          do: [{math: R`\operatorname{Var}(X) = \frac{3 \times 0.6}{0.4^2} = 11.25, \quad \sigma \approx 3.35`, id: 'a'}, {box: 'a'}, {draw: [{id: 'sl', vector: [[7.5, 1.85], [4.15, 1.85]], color: 'pink'}, {id: 'sr', vector: [[7.5, 1.85], [10.85, 1.85]], color: 'pink', label: '$\\sigma \\approx 3.35$', anchor: 'n', labelAt: 0.5}]}], pause: 1.2 },
        { say: "Exam questions also run it backwards. A negative binomial has mean ten and variance fifteen. Find r and p.", t: R`Mean $10$, variance $15$. Find $r$ and $p$.`,
          do: [{math: R`\frac rp = 10, \qquad \frac{r(1 - p)}{p^2} = 15`, id: 'b1'}, {fade: 'm75'}, {fade: 'sl'}, {fade: 'sr'}] },
        { say: "Divide the variance by the mean. One minus p over p is one point five. So one minus p is one point five p, which gives p equals nought point four, and r is ten times nought point four, which is four.", t: R`$\frac{1 - p}{p} = 1.5$, so $p = 0.4$ and $r = 4$.`,
          do: [{math: R`\frac{1 - p}{p} = 1.5 \;\Rightarrow\; p = 0.4, \ r = 4`, id: 'b2'}, {box: 'b2'}], pause: 1.2 },
        { say: "Your turn. A dice is rolled until four sixes appear. Find the mean and the standard deviation of the number of rolls.",
          do: [{clear: 'board'}, {try: 'Pause the video and try: $r = 4$, $p = \\frac16$. Mean and standard deviation?', seconds: 25}] },
        { say: "The mean is four times six, twenty four rolls. The variance is four times thirty, a hundred and twenty. So the standard deviation is about ten point nine five.", t: R`Mean $24$, variance $120$, $\sigma \approx 10.95$.`,
          do: [{answer: R`$E(X) = 24$, $\operatorname{Var}(X) = 4 \times 30 = 120$, $\sigma \approx 10.95$`}], pause: 1.4 },
        { say: "One slip: multiplying the standard deviation by r. It's the variance that's r times bigger, so the standard deviation is only root r times bigger.",
          do: [{math: R`\sigma = 4 \times \sqrt{30}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So a negative binomial is r geometric waits in a row, and that's why its mean and variance are r times the geometric ones.",
          do: [{text: 'Negative binomial = $r$ independent geometric waits: mean and variance are $r$ times as big.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
