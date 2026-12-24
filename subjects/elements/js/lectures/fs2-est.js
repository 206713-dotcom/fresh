/* Elements lecture: Estimation, confidence intervals and tests (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-est",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": -1.96,
   "b": 1.96,
   "ml": "x̄",
   "sl": "σ/√n"
  }
 ],
 "hook": "So today, we're going to ask how much you can trust an estimate. A survey says the average screen time is four hours a day. But that's just one sample. Another sample would give a different answer. And by the end, you'll be able to judge an estimator, build a confidence interval, and test whether two populations have different means. A bit of history: confidence intervals were set out by the statistician Jerzy Neyman in the 1930s, and they're now everywhere, from opinion polls to drug trials.",
 "ideas": [
  "So what's an estimator? It's a formula you work out from a sample to estimate a population parameter, like using the sample mean to estimate mu. Some estimators aim slightly off target on average. That average error is the bias: the expected value of the estimator, minus the parameter. If the bias is zero, the estimator is unbiased. It hits the target on average.",
  "The sample mean is unbiased for mu, which feels pretty reasonable. But here's the surprising part. If you estimate the variance by dividing by n, you'll come out too small on average. Dividing by n minus one fixes it exactly. That's S squared, the unbiased estimator of sigma squared, and it's why your calculator has two standard deviation buttons.",
  "So how do you choose between two estimators? First, prefer one that's unbiased. Then, among the unbiased ones, prefer the one with the smaller variance, because its estimates cluster more tightly around the truth. You may have to find the expectation and the variance of each, then compare. Say both things in your answer: unbiased, and smaller variance.",
  "The standard error of the sample mean is sigma over root n. It's simply the standard deviation of the sample mean. Notice the root n. To halve the standard error, you need four times the sample size, not twice. That's why precise surveys get expensive so quickly.",
  "Now the confidence interval. When sigma is known, a ninety five percent interval for mu is x bar, plus or minus one point nine six standard errors. For ninety percent, use one point six four four nine. For ninety nine percent, use two point five seven five eight. A higher confidence level means a wider interval: you pay for confidence with precision.",
  "But what does ninety five percent actually mean? Here's the subtle bit. Once you've calculated an interval, it either contains mu or it doesn't. The ninety five percent describes the method: if you took many samples, ninety five percent of the intervals would contain mu. And there's a neat link with tests. A two-tailed test at five percent rejects a value of mu exactly when that value lies outside the ninety five percent interval.",
  "What about comparing two populations? The difference between two independent sample means is normal. Its mean is mu x minus mu y, and its variance is sigma x squared over n x, plus sigma y squared over n y. Remember, variances add. So the test statistic is the difference in sample means, minus the difference under the null hypothesis, all over the square root of that variance. Then compare it with the normal distribution.",
  "And if the population variances aren't known? With large samples, the central limit theorem comes to the rescue. Use the sample variances, s x squared and s y squared, in place of the population ones. The test statistic is now only approximately normal, but that's fine for large samples. And the populations don't even have to be normal. Say that you're using the central limit theorem, because that's a mark."
 ],
 "examples": [
  {
   "q": "A sample of $25$ from a normal population with $\\sigma = 5$ has mean $48.2$. Find a $95\\%$ confidence interval for $\\mu$.",
   "steps": [
    "\\text{standard error} = \\tfrac{5}{\\sqrt{25}} = 1",
    "48.2 \\pm 1.96 \\times 1",
    "(46.24,\\ 50.16)"
   ],
   "a": "(46.24,\\ 50.16)"
  },
  {
   "q": "Find an unbiased estimate of $\\sigma^2$ given $n = 10$, $\\sum x = 50$ and $\\sum x^2 = 290$.",
   "steps": [
    "S_{xx} = 290 - \\dfrac{50^2}{10} = 40",
    "s^2 = \\dfrac{40}{9} = 4.44"
   ],
   "a": "4.44"
  },
  {
   "q": "Samples of $50$ and $40$ come from populations with $\\sigma_x = 6$ and $\\sigma_y = 4$. Find the standard error of $\\bar X - \\bar Y$.",
   "steps": [
    "\\sqrt{\\tfrac{36}{50} + \\tfrac{16}{40}}",
    "= \\sqrt{1.12} = 1.06"
   ],
   "a": "1.06"
  },
  {
   "q": "$X_1$ and $X_2$ are independent observations from a population with mean $\\mu$ and variance $\\sigma^2$. Compare the estimators $T_1 = \\dfrac{X_1 + X_2}{2}$ and $T_2 = \\dfrac{X_1 + 2X_2}{3}$.",
   "steps": [
    "E(T_1) = \\tfrac{\\mu + \\mu}{2} = \\mu,\\quad E(T_2) = \\tfrac{\\mu + 2\\mu}{3} = \\mu \\text{: both unbiased}",
    "\\operatorname{Var}(T_1) = \\tfrac{\\sigma^2 + \\sigma^2}{4} = \\tfrac{\\sigma^2}{2},\\quad \\operatorname{Var}(T_2) = \\tfrac{\\sigma^2 + 4\\sigma^2}{9} = \\tfrac{5\\sigma^2}{9}",
    "\\tfrac{\\sigma^2}{2} < \\tfrac{5\\sigma^2}{9} \\text{, so } T_1 \\text{ is the better estimator}"
   ],
   "a": "T_1",
   "say": [
    "Both have expectation mu, so both are unbiased.",
    "For the variances, square the coefficients: T one has a half sigma squared, and T two has five ninths sigma squared.",
    "A half is less than five ninths, so T one has the smaller variance, and it's the better estimator."
   ]
  },
  {
   "q": "Samples of $50$ and $40$ from normal populations with $\\sigma_x = 6$ and $\\sigma_y = 4$ have means $82.4$ and $80.1$. Test, at the $5\\%$ level, whether $\\mu_x > \\mu_y$.",
   "steps": [
    "H_0: \\mu_x = \\mu_y,\\quad H_1: \\mu_x > \\mu_y",
    "z = \\dfrac{82.4 - 80.1}{\\sqrt{\\tfrac{36}{50} + \\tfrac{16}{40}}} = \\dfrac{2.3}{1.058} = 2.17",
    "2.17 > 1.6449: \\text{ reject } H_0 \\text{; there is evidence that } \\mu_x > \\mu_y"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The null hypothesis is that the means are equal, and the alternative is that mu x is bigger.",
    "The test statistic is the difference, two point three, over the standard error, one point nought five eight, which is two point one seven.",
    "That's above the one-tailed critical value, one point six four four nine, so we reject the null hypothesis."
   ]
  },
  {
   "q": "Large samples of $100$ and $120$ have $\\bar x = 25.3$, $s_x^2 = 16$ and $\\bar y = 24.1$, $s_y^2 = 20$. Test, at the $5\\%$ level, whether the population means differ.",
   "steps": [
    "H_0: \\mu_x = \\mu_y,\\quad H_1: \\mu_x \\ne \\mu_y \\text{; the samples are large, so use the central limit theorem}",
    "z = \\dfrac{25.3 - 24.1}{\\sqrt{\\tfrac{16}{100} + \\tfrac{20}{120}}} = \\dfrac{1.2}{0.5715} = 2.10",
    "2.10 > 1.96: \\text{ reject } H_0 \\text{; there is evidence that the means differ}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The alternative is just that the means differ, so it's two-tailed. The variances are only estimates, but the samples are large, so the central limit theorem lets us use them.",
    "The standard error is the square root of nought point one six plus nought point one six seven, about nought point five seven, so z is two point one nought.",
    "That's bigger than one point nine six, so we reject the null hypothesis: there's evidence that the means differ."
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
  /* twenty 95% intervals from twenty samples (standard error 2), one of which misses the true mean, 50 */
  const MIDS = [49.1, 51.6, 48.2, 50.7, 52.3, 47.9, 50.2, 49.6, 51.1, 48.8, 54.6, 50.9, 49.3, 47.4, 51.8, 50.4, 48.5, 52.9, 49.9, 50.6];
  const CIS = MIDS.map((m, i) => ({seg: [[m - 3.92, 20 - i], [m + 3.92, 20 - i]], color: Math.abs(m - 50) > 3.92 ? 'pink' : 'blue', id: 'ci' + i}));
  /* a number line drawn as items (so it can be faded): a base line and zero-height bars carrying the tick labels */
  const axis = (id, x0, n, lab) => [
    {seg: [[x0 - 0.4, 0], [x0 + n - 0.6, 0]], color: 'muted', id: id + 'l'},
    {bars: {values: Array(n).fill(0), x0, width: 0.02, labels: Array.from({length: n}, (_, i) => lab(x0 + i))}, color: 'muted', id: id + 't'}];
  const base = (x0, x1) => ({seg: [[x0, 0], [x1, 0]], color: 'muted'});
  /* a tape of total length L from x0 at height y, cut into k equal pieces */
  const cuts = (x0, y, L, k, color, pre) => Array.from({length: k - 1}, (_, i) => ({seg: [[x0 + L * (i + 1) / k, y], [x0 + L * (i + 1) / k, y + 0.3]], color, id: pre + i}));
  /* a dartboard (an ellipse that looks round in Part 1's figure) */
  const ring = (cx, id) => ({param: [cx + '+1.1*cos(t)', '0.2+0.032*sin(t)'], t: [0, 6.2832], color: 'muted', id});

  EL.lec.specs['fs2-est'].video = {asks: 2, scenes: [
    {part: 'Estimators and bias', k: [0], layout: 'split',
      figure: {view: [2, 18, -0.03, 0.32], axes: false},
      beats: [
        b("So today, we're going to ask how much you can trust an estimate. And by the end, you'll be able to judge an estimator by its bias and its variance, build a confidence interval for a mean, and test whether two populations have different means.",
          [{title: 'Estimators and bias'}, {draw: [base(2, 18), {seg: [[10, 0], [10, 0.3]], color: 'muted', dashed: true, id: 'tl'}, {label: [10, 0.31], text: R`$\theta$`, anchor: 's', id: 'tlab'}, {fn: NS, params: {m: 10, s: 1.6}, domain: [2, 18], color: 'blue', dashed: true, id: 'pv'}]}]),
        b("A survey of fifty students finds an average screen time of four point two hours a day. But that's one sample. Another sample would give a different number. So how good is the method behind it?",
          [{fade: 'pv'}, {draw: {point: [9.1, 0.02], color: 'yellow', id: 's1', label: R`$4.2$`, anchor: 'n'}}, {draw: {point: [11.4, 0.02], color: 'muted', id: 's2'}, at: 3}, {draw: {point: [10.6, 0.02], color: 'muted', id: 's3'}, at: 4.2}, {draw: {point: [8.3, 0.02], color: 'muted', id: 's4'}, at: 5.4}]),
        b("A parameter, like the population mean mu, is a fixed number we don't know. A statistic is something we work out from the sample. When we use a statistic to estimate a parameter, we call it an estimator. We write theta hat for an estimator of a parameter theta.",
          [{math: R`\hat\theta \text{ estimates } \theta`}]),
        b("The sample is random, so theta hat is a random variable. It has its own distribution: all the values it would take over many different samples.",
          [{draw: {fn: NS, params: {m: 10, s: 1.6}, domain: [2, 18], color: 'blue', id: 'c', label: R`$\hat\theta$`, labelAt: 12}}, {fade: 's1', at: 2}, {fade: 's2', at: 2}, {fade: 's3', at: 2}, {fade: 's4', at: 2}]),
        b("If, on average, it hits the true value, it's unbiased. Its expected value is exactly theta.",
          [{math: R`\text{unbiased: } E(\hat\theta) = \theta`, id: 'u'}, {highlight: 'tl'}, {highlight: 'c'}]),
        b("If its average is off target, it's biased. The bias is E of theta hat, minus theta. Here the whole curve has slid to the left, so this estimator tends to come out too small.",
          [{animate: {id: 'c', to: {params: {m: 7.5}}, dur: 1.8}}, {math: R`\text{bias} = E(\hat\theta) - \theta`, id: 'bi'}, {box: 'bi'}, {draw: {vector: [[10, 0.28], [7.5, 0.28]], color: 'pink', id: 'bv', label: 'bias', anchor: 'w', labelAt: 1}, at: 2}], {pause: 1.4}),
        b("Think of darts. An unbiased thrower's darts are centred on the bullseye, even if they're spread out. A biased thrower's darts are centred somewhere else.",
          [{fade: 'c'}, {fade: 'bv'}, {fade: 'tl'}, {fade: 'tlab'},
            {draw: [ring(6, 'b1'), {point: [6, 0.2], color: 'yellow', id: 'bc1'}, {label: [6, 0.14], text: 'unbiased', color: 'green', id: 'n1'}, ring(14, 'b2'), {point: [14, 0.2], color: 'yellow', id: 'bc2'}, {label: [14, 0.14], text: 'biased', color: 'pink', id: 'n2'}]},
            {draw: [[5.3, 0.215], [6.6, 0.188], [5.6, 0.184], [6.5, 0.216]].map((p, i) => ({point: p, color: 'green', id: 'g' + i})), at: 2},
            {draw: [[14.4, 0.214], [14.65, 0.222], [14.5, 0.209], [14.75, 0.215]].map((p, i) => ({point: p, color: 'pink', id: 'h' + i})), at: 4.5}]),
        b("Let's try one. X one, X two and X three are independent observations, each with mean mu. Is T, equal to X one plus two X two plus X three, over five, unbiased?",
          [{clear: 'board'}, {math: R`T = \dfrac{X_1 + 2X_2 + X_3}{5}`}, {clear: 'figure'},
            {draw: [{rect: [[4, 0.15], 2, 0.04], fill: true, color: 'blue', id: 'w1'}, {rect: [[6, 0.15], 4, 0.04], fill: true, color: 'green', id: 'w2'}, {rect: [[10, 0.15], 2, 0.04], fill: true, color: 'blue', id: 'w3'}, {label: [5, 0.22], text: R`$\frac15$`, color: 'blue', id: 'l1'}, {label: [8, 0.22], text: R`$\frac25$`, color: 'green', id: 'l2'}, {label: [11, 0.22], text: R`$\frac15$`, color: 'blue', id: 'l3'}]}]),
        b("Find its expected value. Means combine just as the variables do. So it's mu plus two mu plus mu, over five.",
          [{math: R`E(T) = \dfrac{\mu + 2\mu + \mu}{5} = \dfrac{4\mu}{5}`}, {draw: [{rect: [[4, 0.15], 10, 0.04], color: 'muted', dashed: true, id: 'full'}, {label: [9, 0.07], text: R`weights add to $\tfrac45$, not $1$`, color: 'muted', id: 'wl'}]}]),
        b("That's four fifths of mu, not mu. So T is biased, and its bias is four fifths mu minus mu, which is minus a fifth of mu.",
          [{math: R`\text{bias} = \tfrac45\mu - \mu = -\tfrac15\mu`, id: 'a1'}, {box: 'a1'}, {draw: [{rect: [[12, 0.15], 2, 0.04], fill: true, color: 'pink', id: 'gap'}, {label: [13, 0.22], text: R`$-\frac15\mu$`, color: 'pink', id: 'gapl'}]}], {pause: 1.4}),
        b("Notice you can fix it. Five quarters of T has expected value mu, so five quarters of T is unbiased.",
          [{math: R`E\left(\tfrac54T\right) = \mu`}, {fade: 'gap'}, {fade: 'gapl'}, {fade: 'wl'}, {fade: 'l1'}, {fade: 'l2'}, {fade: 'l3'}, {draw: {label: [9, 0.24], text: R`$\times\frac54$: weights add to $1$`, color: 'green'}, at: 1.4}, {animate: {id: 'w1', to: {rect: [[4, 0.15], 2.5, 0.04]}, dur: 1.4}}, {animate: {id: 'w2', to: {rect: [[6.5, 0.15], 5, 0.04]}, dur: 1.4}, at: 0}, {animate: {id: 'w3', to: {rect: [[11.5, 0.15], 2.5, 0.04]}, dur: 1.4}, at: 0}]),
        b("Your turn. Is two X one plus X two, over three, an unbiased estimator of mu?",
          [{try: R`Pause the video and try: is $\dfrac{2X_1 + X_2}{3}$ unbiased for $\mu$?`, seconds: 20}, {clear: 'figure'}, {draw: [{rect: [[4, 0.15], 10, 0.04], color: 'muted', dashed: true}, {label: [9, 0.24], text: R`weights add to $1$?`, color: 'muted'}]}]),
        b("Its expected value is two mu plus mu, over three, which is mu. So yes, it's unbiased.",
          [{answer: R`$E = \dfrac{2\mu + \mu}{3} = \mu$: unbiased.`}, {draw: [{rect: [[4, 0.15], 6.667, 0.04], fill: true, color: 'green'}, {rect: [[10.667, 0.15], 3.333, 0.04], fill: true, color: 'blue'}, {label: [7.33, 0.11], text: R`$\frac23$`, color: 'green'}, {label: [12.33, 0.11], text: R`$\frac13$`, color: 'blue'}]}], {pause: 1.4}),
        b("Here's the slip. Thinking an unbiased estimator gives the right answer every time. It doesn't. It's right on average. Any one estimate can still be some way off.",
          [{clear: 'board'}, {text: 'Unbiased means it is always right.', id: 'm'}, {strike: 'm'}, {text: 'Unbiased means it is right on average.', tone: 'good'}, {clear: 'figure'},
            {draw: [base(2, 18), {seg: [[10, 0], [10, 0.3]], color: 'muted', dashed: true}, {label: [10, 0.31], text: R`$\theta$`, anchor: 's'}, {fn: NS, params: {m: 10, s: 1.6}, domain: [2, 18], color: 'blue'}, {point: [8.3, 0.02], color: 'pink', label: 'one estimate', anchor: 'w'}]}]),
        b("So the takeaway. The bias of an estimator is its expected value, minus the true value. Unbiased means the bias is nought.",
          [{math: R`\text{bias} = E(\hat\theta) - \theta`, id: 'tk'}, {box: 'tk'}, {draw: {label: [11.4, 0.27], text: R`bias $= 0$`, color: 'green', anchor: 'e'}}], {pause: 1.6})
      ]},

    {part: 'Unbiased estimates of the mean and variance', k: [1], layout: 'split',
      figure: {view: [1, 11, -1.5, 2.5], axes: false},
      beats: [
        b("The sample mean, x bar, is the natural estimator of mu. Is it unbiased?",
          [{title: 'Estimating the mean and variance'}, {draw: [{seg: [[1.5, 0], [10.5, 0]], color: 'muted'}, {point: [3, 0], id: 'q0'}, {point: [5, 0], id: 'q1'}, {point: [6, 0], id: 'q2'}, {point: [9, 0], id: 'q3'}]}]),
        b("E of X bar is the mean of X one up to X n, divided by n. Each has mean mu, so that's n mu over n, which is mu. Yes, unbiased.",
          [{math: R`E(\bar X) = \dfrac{E(X_1) + \cdots + E(X_n)}{n} = \dfrac{n\mu}{n} = \mu`}, {highlight: 'q0'}, {highlight: 'q1'}, {highlight: 'q2'}, {highlight: 'q3'}], {pause: 1}),
        b("The variance is trickier. The obvious estimator is the average squared distance from x bar. But that's biased. It comes out too small on average. So why?",
          [{math: R`\tfrac1n \sum (x - \bar x)^2 \ \text{is too small}`, id: 'ts'}]),
        b("Here's a sample of four values, and the true mean mu, which we don't know.",
          [{highlight: 'q0'}, {highlight: 'q1'}, {highlight: 'q2'}, {highlight: 'q3'}, {draw: [{seg: [[7.5, -0.9], [7.5, 1.6]], color: 'pink', dashed: true}, {label: [7.5, 1.9], text: R`$\mu$`, color: 'pink'}]}]),
        b("But x bar is worked out from these very values, so it sits right in their middle. Here it's five point seven five.",
          [{draw: [{seg: [[5.75, -0.9], [5.75, 1.6]], color: 'yellow'}, {label: [5.75, 1.9], text: R`$\bar x$`, color: 'yellow'}]}]),
        b("In fact, x bar is the point that makes the sum of squared distances as small as possible. So the distances to x bar are smaller than the distances to the true mean mu.",
          [{draw: [{seg: [[3, 0.5], [5.75, 0.5]], color: 'yellow'}, {seg: [[9, 0.5], [5.75, 0.5]], color: 'yellow'}, {seg: [[3, -0.5], [7.5, -0.5]], color: 'pink'}, {seg: [[9, -0.5], [7.5, -0.5]], color: 'pink'}]}]),
        b("How much smaller? There's a neat identity. The sum of squared distances to x bar is the sum of squared distances to mu, minus n times x bar minus mu, squared.",
          [{math: R`\sum (X - \bar X)^2 = \sum (X - \mu)^2 - n(\bar X - \mu)^2`}]),
        b("Take expectations. The first part is n sigma squared. The second is n times the variance of X bar, which is n times sigma squared over n, just sigma squared. So on average we get n minus one, times sigma squared.",
          [{math: R`E\left[\sum (X - \bar X)^2\right] = n\sigma^2 - \sigma^2 = (n - 1)\sigma^2`, id: 'e'}, {highlight: 'e'}], {pause: 1.2}),
        b("So divide by n minus one, not n, and the estimate is right on average. That's s squared.",
          [{math: R`S^2 = \dfrac{1}{n - 1}\sum (x - \bar x)^2 = \dfrac{S_{xx}}{n - 1}`, id: 's2'}, {box: 's2'}], {pause: 1.4}),
        b("It's as if one piece of information was used up in finding x bar. That's where the phrase degrees of freedom comes from.",
          [{math: R`\sum (x - \bar x) = 0`}, {draw: [{label: [3, 1.15], text: R`$-2.75$`, color: 'green'}, {label: [4.6, 1.15], text: R`$-0.75$`, color: 'green'}, {label: [6.45, 1.15], text: R`$0.25$`, color: 'green'}, {label: [9.2, 1.15], text: R`$3.25$`, color: 'pink'}, {label: [9.2, -1.2], text: 'fixed by the rest', color: 'pink'}]}]),
        b("Let's do one. A sample of eight has a sum of x of ninety six, and a sum of x squared of twelve hundred and ten. Find unbiased estimates of mu and sigma squared.",
          [{clear: 'all'}, {text: R`$n = 8$, $\sum x = 96$, $\sum x^2 = 1210$. Find unbiased estimates of $\mu$ and $\sigma^2$.`},
            {draw: [{seg: [[1.5, 0.6], [10.5, 0.6]], color: 'muted'}, ...[[2, 0.6], [4.4, 0.6], [5.2, 0.6], [5.2, 0.95], [6.8, 0.6], [6.8, 0.95], [8.4, 0.6], [9.2, 0.6]].map((p, i) => ({point: p, id: 'e' + i}))]}]),
        b("x bar is ninety six over eight, which is twelve.",
          [{math: R`\bar x = \tfrac{96}{8} = 12`}, {draw: [{seg: [[6, 0.1], [6, 1.5]], color: 'yellow'}, {label: [6, 1.8], text: R`$\bar x = 12$`, color: 'yellow'}]}]),
        b("S x x is twelve ten, minus ninety six squared over eight. That's twelve ten minus eleven fifty two, which is fifty eight.",
          [{math: R`S_{xx} = 1210 - \tfrac{96^2}{8} = 58`}, {draw: [{rect: [[1.5, -0.9], 8.7, 0.3], fill: true, color: 'blue', id: 'tp'}, {label: [5.85, -0.45], text: R`$S_{xx} = 58$`, color: 'blue', anchor: 'n', id: 'tpl'}]}]),
        b("So s squared is fifty eight over seven, which is eight point two nine.",
          [{math: R`s^2 = \tfrac{58}{7} = 8.29`, id: 'a1'}, {box: 'a1'}, {fade: 'tpl'}, {draw: cuts(1.5, -0.9, 8.7, 7, 'white', 'k')}, {draw: [{rect: [[1.5, -0.9], 1.243, 0.3], fill: true, color: 'green'}, {label: [2.12, -1.2], text: R`$8.29$`, color: 'green'}], at: 1.5}], {pause: 1.4}),
        b("Your turn. A sample of ten has a sum of fifty two, and a sum of squares of three hundred. Find unbiased estimates of the mean and the variance.",
          [{try: R`Pause the video and try: $n = 10$, $\sum x = 52$, $\sum x^2 = 300$.`, seconds: 35}, {clear: 'figure'}]),
        b("x bar is five point two. S x x is three hundred minus fifty two squared over ten, which is twenty nine point six. So s squared is twenty nine point six over nine, which is three point two nine.",
          [{answer: R`$\bar x = 5.2$, $\ s^2 = \tfrac{29.6}{9} = 3.29$`}, {draw: [{rect: [[1.5, 0], 8.88, 0.3], fill: true, color: 'blue'}, {label: [5.94, 0.6], text: R`$S_{xx} = 29.6$`, color: 'blue'}, ...cuts(1.5, 0, 8.88, 9, 'white', 'u'), {rect: [[1.5, 0], 0.987, 0.3], fill: true, color: 'green'}, {label: [2, -0.3], text: R`$3.29$`, color: 'green'}]}], {pause: 1.4}),
        b("Here's the slip. Dividing by n. Fifty eight over eight is seven point two five, which underestimates sigma squared on average.",
          [{math: R`s^2 = \tfrac{58}{8} = 7.25`, id: 'm'}, {strike: 'm'}, {clear: 'figure'},
            {draw: [{rect: [[1.5, 0.8], 8.7, 0.3], fill: true, color: 'green'}, ...cuts(1.5, 0.8, 8.7, 7, 'white', 'v'), {label: [5.85, 1.35], text: R`$\div 7$: $8.29$`, color: 'green', anchor: 'n'},
              {rect: [[1.5, -0.6], 8.7, 0.3], fill: true, color: 'pink'}, ...cuts(1.5, -0.6, 8.7, 8, 'white', 'w'), {label: [5.85, -0.75], text: R`$\div 8$: $7.25$, too small`, color: 'pink', anchor: 's'}]}]),
        b("So the takeaway. x bar is unbiased for mu, and S x x over n minus one is unbiased for sigma squared.",
          [{text: R`$\bar x$ for $\mu$; $\ s^2 = \dfrac{S_{xx}}{n - 1}$ for $\sigma^2$.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Choosing an estimator', k: [2], layout: 'split',
      figure: {view: [2, 18, -0.07, 0.44], axes: false},
      beats: [
        b("Often there's more than one sensible estimator. How do you pick the best?",
          [{title: 'Choosing an estimator'}, {draw: [base(2, 18), {seg: [[10, 0], [10, 0.4]], color: 'muted', dashed: true, id: 'tl'}, {label: [10, 0.41], text: R`$\theta$`, anchor: 's', id: 'tlab'}]}]),
        b("Here are two unbiased estimators of the same theta. Both are centred on the truth. But one is tall and narrow, and the other is low and wide.",
          [{draw: [{fn: NS, params: {m: 10, s: 1}, domain: [2, 18], color: 'green', label: R`$T_1$`, id: 'T1'}, {fn: NS, params: {m: 10, s: 2.2}, domain: [2, 18], color: 'pink', label: R`$T_2$`, id: 'T2'}]}]),
        b("The narrow one lands closer to theta more often. Smaller variance means more reliable estimates.", [{highlight: 'T1'}, {draw: {seg: [[9, 0.01], [11, 0.01]], color: 'yellow', label: R`near $\theta$`, anchor: 's'}}], {pause: 1}),
        b("So the rule is: prefer an unbiased estimator. And among unbiased ones, choose the one with the smaller variance.",
          [{text: 'Prefer unbiased. Then choose the smaller variance.', tone: 'accent', id: 'r'}, {box: 'r'}], {pause: 1.4}),
        b("Let's compare three estimators of mu, from independent observations X one, X two, X three, each with variance sigma squared.",
          [{clear: 'board'}, {math: R`T_1 = \dfrac{X_1 + X_2 + X_3}{3}, \quad T_2 = \dfrac{X_1 + X_3}{2}, \quad T_3 = \dfrac{X_1 + 2X_2 + X_3}{4}`}, {clear: 'figure'},
            {draw: [base(2, 18), {bars: {values: [0.2, 0.2, 0.2], x0: 3, width: 0.7}, color: 'green', id: 'B1'}, {bars: {values: [0.3, 0, 0.3], x0: 8, width: 0.7}, color: 'pink', id: 'B2'}, {bars: {values: [0.15, 0.3, 0.15], x0: 13, width: 0.7}, color: 'blue', id: 'B3'},
              {label: [4, 0.41], text: R`$T_1$`, color: 'green'}, {label: [9, 0.41], text: R`$T_2$`, color: 'pink'}, {label: [14, 0.41], text: R`$T_3$`, color: 'blue'}]}]),
        b("First, all three are unbiased. Each one's weights add up to one, so each has expected value mu.",
          [{math: R`E(T_1) = E(T_2) = E(T_3) = \mu`}, {draw: [{label: [4, -0.035], text: R`$\frac13 + \frac13 + \frac13$`, color: 'green'}, {label: [9, -0.035], text: R`$\frac12 + 0 + \frac12$`, color: 'pink'}, {label: [14, -0.035], text: R`$\frac14 + \frac12 + \frac14$`, color: 'blue'}]}]),
        b("Now the variances. Square each multiplier, and add. T one is three ninths of sigma squared, which is a third.",
          [{math: R`\operatorname{Var}(T_1) = \tfrac{1 + 1 + 1}{9}\sigma^2 = \tfrac13\sigma^2`}, {draw: {label: [4, 0.34], text: R`$\frac13\sigma^2$`, color: 'green'}}]),
        b("T two is two quarters, which is a half. And T three is one plus four plus one, over sixteen, which is three eighths.",
          [{math: R`\operatorname{Var}(T_2) = \tfrac{2}{4}\sigma^2 = \tfrac12\sigma^2, \quad \operatorname{Var}(T_3) = \tfrac{1 + 4 + 1}{16}\sigma^2 = \tfrac38\sigma^2`}, {draw: [{label: [9, 0.34], text: R`$\frac12\sigma^2$`, color: 'pink'}, {label: [14, 0.34], text: R`$\frac38\sigma^2$`, color: 'blue'}]}]),
        b("A third is the smallest. So T one, the plain sample mean, is the best of the three.",
          [{math: R`\tfrac13 < \tfrac38 < \tfrac12 \;\Rightarrow\; T_1 \text{ is best}`, id: 'a1'}, {box: 'a1'}, {highlight: 'B1'}], {pause: 1.4}),
        b("That makes sense. T one uses all three observations equally. T two throws one away, and T three leans too hard on one of them.",
          [{highlight: 'B1'}, {highlight: 'B2', at: 2.4}, {highlight: 'B3', at: 4.4}]),
        b("Your turn. Which is better: X one plus three X two, over four, or X one plus X two, over two?",
          [{try: R`Pause the video and try: compare $\dfrac{X_1 + 3X_2}{4}$ and $\dfrac{X_1 + X_2}{2}$.`, seconds: 30}, {clear: 'figure'},
            {draw: [base(2, 18), {bars: {values: [0.1, 0.3], x0: 4.5, width: 0.7}, color: 'blue', id: 'C1'}, {bars: {values: [0.2, 0.2], x0: 11.5, width: 0.7}, color: 'green', id: 'C2'},
              {label: [5, -0.035], text: R`$\frac14,\ \frac34$`, color: 'blue'}, {label: [12, -0.035], text: R`$\frac12,\ \frac12$`, color: 'green'}]}]),
        b("Both are unbiased. The first has variance ten sixteenths of sigma squared, and the second has a half. A half is smaller, so X one plus X two, over two, is better.",
          [{answer: R`$\tfrac{10}{16}\sigma^2 > \tfrac12\sigma^2$: choose $\dfrac{X_1 + X_2}{2}$.`}, {draw: [{label: [5, 0.37], text: R`$\frac{1 + 9}{16}\sigma^2$`, color: 'blue'}, {label: [12, 0.37], text: R`$\frac{1 + 1}{4}\sigma^2$`, color: 'green'}]}, {highlight: 'C2'}], {pause: 1.4}),
        b("Here's the slip. Forgetting to square the multiplier. The variance of X one plus X three, over two, is not two sigma squared over two. It's two sigma squared over four.",
          [{clear: 'board'}, {math: R`\operatorname{Var}\left(\tfrac{X_1 + X_3}{2}\right) = \tfrac{2\sigma^2}{2}`, id: 'm'}, {strike: 'm'}, {math: R`\operatorname{Var}\left(\tfrac{X_1 + X_3}{2}\right) = \tfrac{2\sigma^2}{4}`}, {clear: 'figure'},
            {draw: [base(2, 18), {bars: {values: [0.3, 0.3], x0: 9.5, width: 0.7}, color: 'pink'}, {label: [10, -0.035], text: R`$\frac12,\ \frac12$`, color: 'pink'}, {label: [10, 0.38], text: R`$\left(\tfrac12\right)^2 + \left(\tfrac12\right)^2 = \tfrac24$`, color: 'yellow'}]}]),
        b("So the takeaway. Check each estimator is unbiased, then pick the one with the smallest variance.",
          [{text: 'Unbiased first, then the smallest variance.', id: 'tk'}, {box: 'tk'}, {clear: 'figure'},
            {draw: [base(2, 18), {seg: [[10, 0], [10, 0.4]], color: 'muted', dashed: true}, {fn: NS, params: {m: 10, s: 1}, domain: [2, 18], color: 'green', label: 'best'}, {fn: NS, params: {m: 10, s: 2.2}, domain: [2, 18], color: 'pink'}]}], {pause: 1.6})
      ]},

    {part: 'Standard error', k: [3], layout: 'split',
      figure: {view: [26, 74, -0.02, 0.3], axes: 'x', ticks: [10, 0.1]},
      beats: [
        b("How far is x bar likely to be from mu? Its standard deviation tells us, and it has a special name: the standard error.",
          [{title: 'Standard error'}, {draw: [{seg: [[50, 0], [50, 0.28]], color: 'muted', dashed: true}, {label: [50, 0.29], text: R`$\mu$`, anchor: 's'}]}]),
        b("Here's a population with mean fifty and standard deviation twelve. It's quite spread out.",
          [{draw: {fn: NS, params: {m: 50, s: 12}, domain: [26, 74], color: 'muted', label: 'population'}}]),
        b("Now take samples of four, and plot where x bar lands. It's much more concentrated. Its standard deviation is twelve over root four, which is six.",
          [{draw: {fn: NS, params: {m: 50, s: 6}, domain: [26, 74], color: 'blue', id: 'xb'}}, {math: R`n = 4: \ \tfrac{12}{\sqrt4} = 6`}]),
        b("Samples of sixteen: twelve over root sixteen is three. And samples of sixty four: one point five.",
          [{animate: {id: 'xb', to: {params: {s: 3}}, dur: 1.4}}, {math: R`n = 16: \ \tfrac{12}{\sqrt{16}} = 3`}, {animate: {id: 'xb', to: {params: {s: 1.5}}, dur: 1.4}, at: 2.6}, {math: R`n = 64: \ \tfrac{12}{\sqrt{64}} = 1.5`, at: 2.6}]),
        b("So the standard error of x bar is sigma over root n.",
          [{math: R`\text{standard error of } \bar X = \dfrac{\sigma}{\sqrt n}`, id: 'se'}, {box: 'se'}], {pause: 1.4}),
        b("So why root n? The total of n separate observations has variance n sigma squared, because the variances add. Dividing by n divides the variance by n squared. That leaves sigma squared over n, and its square root is sigma over root n.",
          [{math: R`\operatorname{Var}(\bar X) = \dfrac{n\sigma^2}{n^2} = \dfrac{\sigma^2}{n}`}]),
        b("Notice the square root. To halve the standard error, you need four times as much data. Precision gets expensive.",
          [{animate: {id: 'xb', to: {params: {s: 6}}, dur: 1.2}}, {draw: {label: [60, 0.1], text: R`$n = 4$`, color: 'blue', id: 'n4', anchor: 'e'}},
            {fade: 'n4', at: 2.4}, {animate: {id: 'xb', to: {params: {s: 3}}, dur: 1.2}, at: 2.4}, {draw: {label: [56, 0.12], text: R`$n = 16$`, color: 'blue', id: 'n16', anchor: 'e'}, at: 2.6}]),
        b("Let's do one. The population standard deviation is twelve, and n is thirty six. The standard error is twelve over six, which is two.",
          [{clear: 'board'}, {math: R`\sigma = 12, \ n = 36: \quad \dfrac{12}{\sqrt{36}} = 2`, id: 'a1'}, {box: 'a1'}, {fade: 'n16'}, {animate: {id: 'xb', to: {params: {s: 2}}, dur: 1.2}},
            {draw: {seg: [[48, 0.12], [52, 0.12]], color: 'yellow', id: 'se2', label: R`$\pm 2$`, anchor: 'e'}, at: 1.2}], {pause: 1.2}),
        b("Now, how big a sample gives a standard error of at most nought point five? Twelve over root n must be at most a half. So root n is at least twenty four, and n is at least five hundred and seventy six.",
          [{math: R`\dfrac{12}{\sqrt n} \le 0.5 \;\Rightarrow\; \sqrt n \ge 24 \;\Rightarrow\; n \ge 576`, id: 'a2'}, {box: 'a2'}, {animate: {id: 'se2', to: {seg: [[49.5, 0.12], [50.5, 0.12]]}, dur: 1.6}}], {pause: 1.4}),
        b("Your turn. The population standard deviation is ten. How large a sample gives a standard error of at most nought point five?",
          [{try: R`Pause the video and try: $\dfrac{10}{\sqrt n} \le 0.5$.`, seconds: 25}, {fade: 'se2'}]),
        b("Root n must be at least twenty, so n is at least four hundred.",
          [{answer: R`$\sqrt n \ge 20$, so $n \ge 400$`}], {pause: 1.4}),
        b("Here's the slip. Dividing by n instead of root n. Twelve over thirty six is a third, which is far too small.",
          [{math: R`\tfrac{12}{36} = \tfrac13`, id: 'm'}, {strike: 'm'}, {math: R`\tfrac{12}{\sqrt{36}} = 2`}]),
        b("So the takeaway. The standard error of x bar is sigma over root n. Four times the data halves it.",
          [{text: R`Standard error $= \dfrac{\sigma}{\sqrt n}$. Four times the data halves it.`, id: 'tk'}, {box: 'tk'}, {animate: {id: 'xb', to: {params: {s: 3}}, dur: 1}}, {draw: [{fn: NS, params: {m: 50, s: 1.5}, domain: [26, 74], color: 'green'}, {label: [51.5, 0.23], text: R`$4n$`, color: 'green', anchor: 'e'}, {label: [54, 0.1], text: R`$n$`, color: 'blue', anchor: 'e'}], at: 1}], {pause: 1.6})
      ]},

    {part: 'Confidence intervals', k: [4, 5], layout: 'split',
      figure: {view: [40, 70, 0, 23.5], axes: 'x', ticks: [5, 5]},
      beats: [
        b("A single number, like x bar equals forty eight point two, is a point estimate. It's almost certainly not exactly right. A better answer gives a range, with a level of confidence. That's a confidence interval.",
          [{title: 'Confidence intervals'}, {draw: {point: [48.2, 12], color: 'yellow', id: 'pe', label: 'point estimate', anchor: 'n'}}, {draw: {seg: [[44.28, 12], [52.12, 12]], color: 'blue', id: 'iv', label: 'interval', anchor: 's'}, at: 4.5}]),
        b("Here's the idea. X bar is normal, centred on mu, with standard error sigma over root n. So ninety five percent of the time, x bar lands within one point nine six standard errors of mu.",
          [{math: R`P\left(|\bar X - \mu| < 1.96\tfrac{\sigma}{\sqrt n}\right) = 0.95`}, {fade: 'pe'}, {fade: 'iv'},
            {draw: [{fn: '18*exp(-((x-50)/2)^2/2)', domain: [40, 60], color: 'blue', id: 'bell'}, {shade: {fn: '18*exp(-((x-50)/2)^2/2)', to2: '0', from: 46.08, to: 53.92}, color: 'green', id: 'bs', label: R`$95\%$`}]}]),
        b("Now turn it round. If x bar is within that distance of mu, then mu is within that distance of x bar. So the interval is x bar, plus or minus one point nine six, sigma over root n.",
          [{math: R`\bar x \pm z\dfrac{\sigma}{\sqrt n}`, id: 'ci'}, {box: 'ci'}, {fade: 'bell'}, {fade: 'bs'},
            {draw: [{point: [48.2, 12], color: 'yellow', id: 'xp', label: R`$\bar x$`, anchor: 'n'}, {seg: [[44.28, 12], [52.12, 12]], color: 'blue', id: 'i95'}]}], {pause: 1.4}),
        b("The number z depends on the confidence level. One point six four four nine for ninety percent, one point nine six for ninety five, and two point five seven five eight for ninety nine.",
          [{table: [['Level', R`$90\%$`, R`$95\%$`, R`$99\%$`], [R`$z$`, '1.6449', '1.9600', '2.5758']]},
            {draw: [{seg: [[44.91, 15.5], [51.49, 15.5]], color: 'green', id: 'i90', label: R`$90\%$`, anchor: 'e', labelAt: 1}, {seg: [[43.05, 8.5], [53.35, 8.5]], color: 'pink', id: 'i99', label: R`$99\%$`, anchor: 'e', labelAt: 1}]}]),
        b("Now, what does ninety five percent really mean? Imagine twenty different samples, each giving its own interval. Here they are, one above another.",
          [{fade: 'xp'}, {fade: 'i95'}, {fade: 'i90'}, {fade: 'i99'}, {draw: CIS, at: 0.5}]),
        b("The true mean, fifty, is this line. Nineteen of the intervals cross it. One, in pink, misses. In the long run, ninety five percent of intervals made this way contain mu.",
          [{draw: [{seg: [[50, 0], [50, 21]], color: 'yellow', dashed: true}, {label: [50, 22.3], text: R`$\mu$`, color: 'yellow'}]}], {pause: 1.2}),
        b("So once an interval is worked out, it either contains mu or it doesn't. The ninety five percent describes the method, not any one interval.", [{highlight: 'ci10'}, {highlight: 'ci3', at: 2.5}], {pause: 1}),
        b("Let's build one. A sample of twenty from a normal population, with sigma equal to eight, has mean sixty three point four. Find a ninety nine percent confidence interval for mu.",
          [{clear: 'board'}, {text: R`$n = 20$, $\sigma = 8$, $\bar x = 63.4$. Find a $99\%$ interval for $\mu$.`}, {clear: 'figure'}, {draw: {point: [63.4, 12], color: 'yellow', label: R`$\bar x = 63.4$`, anchor: 'n', id: 'x2'}}]),
        b("For ninety nine percent, z is two point five seven five eight. The standard error is eight over root twenty.",
          [{math: R`63.4 \pm 2.5758 \times \dfrac{8}{\sqrt{20}}`}, {draw: {seg: [[63.4, 9], [65.189, 9]], color: 'muted', label: R`$\tfrac{8}{\sqrt{20}}$`, anchor: 's', id: 'sef'}}]),
        b("That's sixty three point four, plus or minus four point six one.",
          [{math: R`= 63.4 \pm 4.61`}, {fade: 'sef'}, {draw: {seg: [[63.4, 12], [63.4, 12]], color: 'pink', id: 'c99'}}, {animate: {id: 'c99', to: {seg: [[58.79, 12], [68.01, 12]]}, dur: 1.4}, at: 0.4}]),
        b("So the interval is from fifty eight point eight to sixty eight point zero.",
          [{math: R`(58.79,\ 68.01)`, id: 'a1'}, {box: 'a1'}, {draw: [{label: [58.79, 10.6], text: '58.79', color: 'pink', anchor: 's'}, {label: [68.01, 10.6], text: '68.01', color: 'pink', anchor: 's'}]}, {highlight: 'c99'}], {pause: 1.4}),
        b("Intervals and tests are linked. A two-tailed test at one percent of H nought, mu equals sixty, would not reject, because sixty is inside the ninety nine percent interval. A two-tailed test rejects exactly when the H nought value is outside.",
          [{text: R`$60$ is inside, so a $1\%$ two-tailed test of $\mu = 60$ does not reject $H_0$.`, tone: 'muted'}, {draw: [{seg: [[60, 0], [60, 21]], color: 'yellow', dashed: true, id: 'h60'}, {label: [60, 22.3], text: R`$60$`, color: 'yellow'}]}]),
        b("Your turn. Find a ninety percent interval for the same data. Would a two-tailed ten percent test reject mu equals sixty?",
          [{try: R`Pause the video and try: the $90\%$ interval, and a $10\%$ two-tailed test of $\mu = 60$.`, seconds: 35}]),
        b("It's sixty three point four, plus or minus one point six four four nine times eight over root twenty. That's plus or minus two point nine four, giving sixty point four six to sixty six point three four. Sixty is outside, so yes, the test would reject.",
          [{answer: R`$(60.46,\ 66.34)$; $60$ is outside, so reject $H_0$.`}, {draw: {seg: [[60.46, 6], [66.34, 6]], color: 'green', label: R`$90\%$: $(60.46, 66.34)$`, anchor: 's'}}], {pause: 1.4}),
        b("Here's the slip. Saying there's a ninety five percent probability that mu lies in this particular interval. Mu isn't random. The interval is. It's ninety five percent of such intervals that contain mu.",
          [{clear: 'board'}, {text: R`$P(\mu \text{ is in this interval}) = 0.95$`, id: 'm'}, {strike: 'm'}, {text: R`$95\%$ of such intervals contain $\mu$.`, tone: 'good'}, {clear: 'figure'},
            {draw: [...CIS, {seg: [[50, 0], [50, 21]], color: 'yellow', dashed: true}, {label: [50, 22.3], text: R`$\mu$`, color: 'yellow'}]}]),
        b("So the takeaway. x bar plus or minus z sigma over root n, and ninety five percent of such intervals contain mu.",
          [{math: R`\bar x \pm z\dfrac{\sigma}{\sqrt n}`, id: 'tk'}, {box: 'tk'}, {highlight: 'ci10'}], {pause: 1.6})
      ]},

    {part: 'The difference between two means', k: [6], layout: 'split',
      figure: {view: [-4, 4, -0.04, 0.48], axes: 'x', ticks: [1, 0.1]},
      beats: [
        b("Do two populations have different means? We compare the sample means. But both are random, so their difference wobbles too.",
          [{title: 'Two means'}, {draw: [{fn: '0.38*exp(-((x+0.8)/0.45)^2/2)', domain: [-4, 4], color: 'pink', id: 'yb', label: R`$\bar Y$`, labelAt: -1.4}, {fn: '0.38*exp(-((x-0.8)/0.45)^2/2)', domain: [-4, 4], color: 'green', id: 'xbb', label: R`$\bar X$`, labelAt: 1.4}]}]),
        b("X bar minus Y bar has mean mu x minus mu y. Its variance is sigma x squared over n x, plus sigma y squared over n y. Variances add, even for a difference.",
          [{math: R`\bar X - \bar Y \sim N\left(\mu_x - \mu_y,\ \dfrac{\sigma_x^2}{n_x} + \dfrac{\sigma_y^2}{n_y}\right)`}, {fade: 'yb'}, {fade: 'xbb'}, {draw: {fn: NS, params: {m: 0, s: 1}, domain: [-4, 4], color: 'blue', id: 'dc', label: R`$\bar X - \bar Y$`, labelAt: 1.6}}]),
        b("For normal populations with known variances, that's exactly normal. So standardise it.",
          [{math: R`Z = \dfrac{(\bar X - \bar Y) - (\mu_x - \mu_y)}{\sqrt{\frac{\sigma_x^2}{n_x} + \frac{\sigma_y^2}{n_y}}} \sim N(0, 1)`, id: 'z'}, {box: 'z'}, {highlight: 'dc'}], {pause: 1.4}),
        b("Under H nought, the means are equal, so mu x minus mu y is nought. Then the top is just x bar minus y bar.",
          [{draw: {seg: [[0, 0], [0, 0.42]], color: 'yellow', dashed: true, label: R`$\mu_x - \mu_y = 0$`, anchor: 'n', labelAt: 1}}]),
        b("Let's test one. Batteries from factory X have lifetimes with standard deviation five hours, and from factory Y, six hours. Forty from X have mean thirty one point two. Fifty from Y have mean twenty nine. Test at five percent whether the means differ.",
          [{clear: 'board'}, {text: R`$\sigma_x = 5$, $n_x = 40$, $\bar x = 31.2$; $\ \sigma_y = 6$, $n_y = 50$, $\bar y = 29.0$. Test at $5\%$.`}, {highlight: 'dc'}]),
        b("Differ means two-tailed. H nought: mu x equals mu y. H one: mu x is not equal to mu y.",
          [{math: R`H_0: \mu_x = \mu_y, \quad H_1: \mu_x \ne \mu_y`}, {draw: [{vector: [[0.3, 0.3], [2.2, 0.3]], color: 'pink', id: 'ar1'}, {vector: [[-0.3, 0.3], [-2.2, 0.3]], color: 'pink', id: 'ar2'}]}]),
        b("The standard error is the square root of twenty five over forty, plus thirty six over fifty. That's root one point three four five, which is one point one six.",
          [{math: R`\sqrt{\tfrac{25}{40} + \tfrac{36}{50}} = \sqrt{1.345} = 1.160`}, {fade: 'ar1'}, {fade: 'ar2'}]),
        b("So z is two point two over one point one six, which is one point eight nine seven.",
          [{math: R`z = \dfrac{31.2 - 29.0}{1.160} = 1.897`, id: 'zv'}],
          ),
        b("Here's the standard normal, with the critical regions beyond plus and minus one point nine six. And here's our z.",
          [{draw: [{shade: {fn: NS, to2: '0', from: 1.96, to: 4}, params: {m: 0, s: 1}, color: 'pink', id: 't1'}, {shade: {fn: NS, to2: '0', from: -4, to: -1.96}, params: {m: 0, s: 1}, color: 'pink', id: 't2'},
            {point: [1.897, 0], color: 'yellow', label: R`$1.897$`, id: 'zp', anchor: 'nw'}]}]),
        b("It's just short of one point nine six. So we don't reject H nought. There's not enough evidence, at five percent, that the mean lifetimes differ.",
          [{text: R`$1.897 < 1.96$: do not reject $H_0$. No evidence that the means differ.`, tone: 'accent', id: 'c'}, {box: 'c'}], {pause: 1.4}),
        b("But if the question had asked whether factory X's batteries last longer, the test would be one-tailed. The critical value would be one point six four four nine, and we would reject. So read the question carefully.",
          [{math: R`\text{one-tailed: } 1.897 > 1.6449`}, {fade: 't1'}, {fade: 't2'}, {draw: {shade: {fn: NS, to2: '0', from: 1.6449, to: 4}, params: {m: 0, s: 1}, color: 'green', id: 't3'}, at: 0.6}]),
        b("Your turn. Sigma x is four, n x is thirty, and x bar is fifty one point eight. Sigma y is three, n y is twenty five, and y bar is fifty. Test at five percent whether mu x is greater than mu y.",
          [{try: R`Pause the video and try: $\sigma_x = 4, n_x = 30, \bar x = 51.8$; $\sigma_y = 3, n_y = 25, \bar y = 50.0$; $H_1: \mu_x > \mu_y$.`, seconds: 45}]),
        b("The standard error is root of sixteen over thirty plus nine over twenty five, which is nought point nine four five. So z is one point eight over nought point nine four five, which is one point nine zero four. That's more than one point six four four nine, so reject H nought. There's evidence mu x is greater.",
          [{answer: R`$z = \dfrac{1.8}{0.945} = 1.904 > 1.6449$: reject $H_0$.`}, {fade: 'zp'}, {draw: {point: [1.904, 0], color: 'green', label: R`$1.904$`, anchor: 'nw'}}], {pause: 1.4}),
        b("Here's the slip. Forgetting to divide each variance by its own sample size. The standard error is not root of twenty five plus thirty six.",
          [{clear: 'board'}, {math: R`\sqrt{25 + 36}`, id: 'm'}, {strike: 'm'}, {math: R`\sqrt{\tfrac{25}{40} + \tfrac{36}{50}}`}, {highlight: 'dc'}]),
        b("So the takeaway. Standardise the difference of the sample means, with each variance over its own sample size.",
          [{math: R`z = \dfrac{\bar x - \bar y}{\sqrt{\frac{\sigma_x^2}{n_x} + \frac{\sigma_y^2}{n_y}}}`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Large samples with unknown variances', k: [7], layout: 'split',
      figure: {view: [-0.3, 8.3, -0.2, 1.7], axes: false},
      beats: [
        b("Last part. In real life you rarely know sigma. And the populations might not be normal at all. Does that ruin the test?",
          [{title: 'Large samples'}, {draw: [...axis('a', 0, 9, (v) => String(v)), {fn: 'x*exp(-x)', domain: [0, 8.3], color: 'muted', id: 'pop'}, {label: [4.2, 0.3], text: 'population', color: 'muted', id: 'popl'}]}]),
        b("Here's a skewed population, nothing like a normal curve. Its mean is two.",
          [{highlight: 'pop'}, {draw: {seg: [[2, 0], [2, 0.6]], color: 'yellow', dashed: true, label: R`mean $2$`, anchor: 'n', labelAt: 1}}]),
        b("But take samples of thirty, and look at where x bar lands. It's close to a normal curve, centred on two. That's the central limit theorem: for large samples, x bar is approximately normal, whatever the population.",
          [{draw: {fn: NS, params: {m: 2, s: 0.258}, domain: [0, 8.3], color: 'blue', label: R`$\bar X$`, id: 'xbar', labelAt: 2.4}}], {pause: 1.2}),
        b("And with a large sample, s squared is a very good estimate of sigma squared. So we can put s x squared and s y squared in place of the sigmas.",
          [{math: R`Z \approx \dfrac{\bar x - \bar y}{\sqrt{\frac{s_x^2}{n_x} + \frac{s_y^2}{n_y}}}`, id: 'z'}, {box: 'z'}], {pause: 1.4}),
        b("Two things change. The result is now approximate. And you must say why it's allowed: the samples are large, so by the central limit theorem the means are approximately normal, and s squared estimates sigma squared well.",
          [{text: 'Large samples: the central limit theorem, and $s^2 \\approx \\sigma^2$. The populations need not be normal.', tone: 'accent'}, {highlight: 'xbar'}, {highlight: 'pop', at: 3}]),
        b("Let's test one. A sample of eighty from one population has mean fourteen point six and s squared nine point two. A sample of sixty from another has mean thirteen point four and s squared ten point five. Test at five percent whether the means differ.",
          [{clear: 'board'}, {text: R`$n_x = 80$, $\bar x = 14.6$, $s_x^2 = 9.2$; $\ n_y = 60$, $\bar y = 13.4$, $s_y^2 = 10.5$. Test at $5\%$.`}, {clear: 'figure'},
            {draw: [...axis('b', 0, 9, (v) => String(v + 10)), {fn: NS, params: {m: 4.6, s: 0.339}, domain: [0, 8.3], color: 'green', label: R`$\bar X$`, id: 'cx', labelAt: 5.1}, {fn: NS, params: {m: 3.4, s: 0.418}, domain: [0, 8.3], color: 'pink', label: R`$\bar Y$`, id: 'cy', labelAt: 2.8}]}]),
        b("H nought: the means are equal. H one: they're not. That's two-tailed.",
          [{math: R`H_0: \mu_x = \mu_y, \quad H_1: \mu_x \ne \mu_y`}, {highlight: 'cx'}, {highlight: 'cy'}]),
        b("The standard error is the square root of nine point two over eighty, plus ten point five over sixty. That's root nought point two nine, which is nought point five three nine.",
          [{math: R`\sqrt{\tfrac{9.2}{80} + \tfrac{10.5}{60}} = \sqrt{0.29} = 0.539`}, {clear: 'figure'},
            {draw: [...axis('c', 0, 9, (v) => String(v - 4)), {fn: 'exp(-((x-4)^2)/2)', domain: [0, 8.3], color: 'blue', id: 'sn', label: R`$Z$`, labelAt: 5}, {shade: {fn: 'exp(-((x-4)^2)/2)', to2: '0', from: 5.96, to: 8.3}, color: 'pink'}, {seg: [[5.96, 0], [5.96, 0.5]], color: 'pink', dashed: true, label: R`$1.96$`, anchor: 'n', labelAt: 1}, {shade: {fn: 'exp(-((x-4)^2)/2)', to2: '0', from: -0.3, to: 2.04}, color: 'pink'}, {seg: [[2.04, 0], [2.04, 0.5]], color: 'pink', dashed: true, label: R`$-1.96$`, anchor: 'n', labelAt: 1}]}]),
        b("So z is one point two over nought point five three nine, which is two point two three.",
          [{math: R`z = \dfrac{14.6 - 13.4}{0.539} = 2.23`}, {draw: {point: [6.23, 0], color: 'yellow', label: R`$2.23$`, anchor: 'n', id: 'zz'}}]),
        b("That's beyond one point nine six, so reject H nought. There's evidence that the population means differ. And we never needed the populations to be normal.",
          [{math: R`2.23 > 1.96 \;\Rightarrow\; \text{reject } H_0`, id: 'a1'}, {box: 'a1'}, {highlight: 'zz'}], {pause: 1.4}),
        b("Your turn. Sixty observations have mean seven point nine and s squared four point eight. Fifty have mean seven point two and s squared three point five. Test at five percent whether the means differ.",
          [{try: R`Pause the video and try: $n_x = 60, \bar x = 7.9, s_x^2 = 4.8$; $n_y = 50, \bar y = 7.2, s_y^2 = 3.5$; two-tailed $5\%$.`, seconds: 45}, {fade: 'zz'}]),
        b("The standard error is root of nought point nought eight plus nought point nought seven, which is nought point three eight seven. So z is nought point seven over nought point three eight seven, which is one point eight one. That's less than one point nine six, so don't reject H nought.",
          [{answer: R`$z = \dfrac{0.7}{0.387} = 1.81 < 1.96$: do not reject $H_0$.`}, {draw: {point: [5.81, 0], color: 'green', label: R`$1.81$`, anchor: 'n'}}], {pause: 1.4}),
        b("Here's the slip. Using this with small samples. With a small sample and an unknown variance, s squared isn't reliable enough, and the normal distribution isn't right. That needs the t distribution, which comes later.",
          [{clear: 'board'}, {text: R`$n = 8$: use $s^2$ in the normal test`, id: 'm'}, {strike: 'm'}, {clear: 'figure'},
            {draw: [...axis('c', 0, 9, (v) => String(v - 4)), {fn: 'exp(-((x-4)^2)/2)', domain: [0, 8.3], color: 'blue', label: 'normal', labelAt: 4.9}, {fn: '0.965*(1+((x-4)^2)/7)^(-4)', domain: [0, 8.3], color: 'pink', dashed: true, label: R`$t$, small $n$`, labelAt: 6.5}]}]),
        b("So the takeaway. With large samples, use s squared in place of sigma squared, thanks to the central limit theorem, and say so.",
          [{text: R`Large samples: $s^2$ for $\sigma^2$, by the central limit theorem.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]}
  ]};
})();
