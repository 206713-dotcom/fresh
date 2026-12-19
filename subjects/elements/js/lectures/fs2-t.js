/* Elements lecture: Confidence intervals and tests using the t-distribution (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-t",
 "viz": [
  "plot",
  {
   "f": [
    "0.3989*e^(-x^2/2)",
    "0.375*(1+x^2/4)^(-2.5)"
   ],
   "x": [
    -4.5,
    4.5
   ],
   "y": [
    0,
    0.45
   ],
   "sx": 1,
   "sy": 0.1,
   "c": [
    "rgba(245,245,247,.5)",
    "#2997ff"
   ]
  }
 ],
 "hook": "So today, we're going to deal with small samples where we don't know the population's standard deviation. And by the end, you'll be able to build confidence intervals and carry out tests for one mean, for paired data, and for the difference between two means. Here's a true story. In 1908, William Gosset was working for the Guinness brewery in Dublin, testing barley with tiny samples. The normal distribution gave answers that were too confident. Guinness wouldn't let him use his own name, so he published his fix as Student. That's why it's called Student's t.",
 "ideas": [
  "So what goes wrong with the normal distribution? When sigma is unknown, you replace it with the sample standard deviation, s. But s is only an estimate, and with a small sample it can be quite a long way off. So x bar minus mu, over s over root n, doesn't follow a normal distribution. It follows a t-distribution with n minus one degrees of freedom. Have a look at its curve: it's like the normal, but with heavier tails.",
  "The confidence interval is x bar, plus or minus the t critical value times s over root n. And here's the honest part. With only a few degrees of freedom, the t value is bigger than the normal one, so the interval is wider. That's the price of not knowing sigma. As the sample grows, t gets closer and closer to the normal.",
  "Testing a mean works the same way. Work out t: x bar minus the claimed mean, over s over root n. Then compare it with the t critical value for n minus one degrees of freedom, using the right tail. And state the condition: the population must be normal. Without that, the t-test isn't valid for a small sample.",
  "Now paired data, like the same students' scores before and after a revision course. So why not treat them as two separate samples? Because each pair belongs together, and comparing within each pair removes the differences between students. Work out the difference for every pair. Then do a one-sample t-test on those differences, with the null hypothesis that their mean is zero. The degrees of freedom are the number of pairs minus one.",
  "For two independent samples with the same population variance, we pool the information. Weight each sample variance by its degrees of freedom, n minus one. Add them, and divide by the total degrees of freedom, n one plus n two minus two. That pooled variance is the best estimate of the common variance.",
  "Then the test statistic is the difference in sample means, minus the difference under the null hypothesis, over s p times the square root of one over n x plus one over n y. It has n x plus n y minus two degrees of freedom. And the conditions matter: both populations normal, with equal variances, and the samples independent. For a confidence interval for the difference, use the same pieces: the difference, plus or minus t times that standard error."
 ],
 "examples": [
  {
   "q": "A sample of $9$ from a normal population has mean $52.4$ and $s = 3.6$. Find a $95\\%$ confidence interval for $\\mu$, given $t_8 = 2.306$.",
   "steps": [
    "\\dfrac{s}{\\sqrt n} = \\dfrac{3.6}{3} = 1.2",
    "52.4 \\pm 2.306 \\times 1.2 = 52.4 \\pm 2.77",
    "(49.63,\\ 55.17)"
   ],
   "a": "(49.63,\\ 55.17)"
  },
  {
   "q": "With the same sample, test $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at $5\\%$, given that the upper $5\\%$ point of $t_8$ is $1.860$.",
   "steps": [
    "t = \\dfrac{52.4 - 50}{1.2} = 2",
    "2 > 1.860",
    "\\text{Reject } H_0: \\text{ evidence that the mean is more than } 50"
   ],
   "a": "\\text{reject } H_0"
  },
  {
   "q": "Find the pooled variance for samples with $n_1 = 6$, $s_1^2 = 10$ and $n_2 = 8$, $s_2^2 = 13$.",
   "steps": [
    "s_p^2 = \\dfrac{5 \\times 10 + 7 \\times 13}{6 + 8 - 2}",
    "= \\dfrac{141}{12} = 11.75"
   ],
   "a": "11.75"
  },
  {
   "q": "Eight students take a test before and after a course. The differences (after $-$ before) have $\\bar d = 1.5$ and $s_d = 1.8$. Test, at the $5\\%$ level, whether the course improves scores, given that the upper $5\\%$ point of $t_7$ is $1.895$.",
   "steps": [
    "H_0: \\mu_d = 0,\\quad H_1: \\mu_d > 0",
    "t = \\dfrac{1.5}{1.8/\\sqrt8} = \\dfrac{1.5}{0.6364} = 2.36",
    "2.36 > 1.895: \\text{ reject } H_0 \\text{; there is evidence that the course improves scores}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "Work with the differences: the null hypothesis is that their mean is zero, and the alternative is that it's positive.",
    "t is one point five, over one point eight over root eight, which is two point three six, with seven degrees of freedom.",
    "That's above one point eight nine five, so we reject the null hypothesis: there's evidence the course helps."
   ]
  },
  {
   "q": "Samples of $6$ and $8$ from normal populations with a common variance have means $24.0$ and $20.5$, and pooled variance $s_p^2 = 11.75$. Test $H_0: \\mu_1 = \\mu_2$ against $H_1: \\mu_1 > \\mu_2$ at the $5\\%$ level, given that the upper $5\\%$ point of $t_{12}$ is $1.782$.",
   "steps": [
    "s_p\\sqrt{\\tfrac16 + \\tfrac18} = 3.428 \\times 0.5401 = 1.851",
    "t = \\dfrac{24.0 - 20.5}{1.851} = 1.89",
    "1.89 > 1.782: \\text{ reject } H_0 \\text{; there is evidence that } \\mu_1 > \\mu_2"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "The standard error is the pooled standard deviation, three point four two eight, times the square root of a sixth plus an eighth. That's one point eight five one.",
    "So t is three point five over one point eight five one, which is one point eight nine, with six plus eight minus two, twelve degrees of freedom.",
    "That's above one point seven eight two, so we reject the null hypothesis: there's evidence that the first mean is bigger."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each (js/vx/build.js plays them in order). */
(function () {
  var N = '0.398942*exp(-x^2/2)', T2 = '0.353553*(1 + x^2/2)^(-1.5)', T5 = '0.379607*(1 + x^2/5)^(-3)';
  var T8 = '0.386699*(1 + x^2/8)^(-4.5)', T9 = '0.388035*(1 + x^2/9)^(-5)', T16 = '0.392761*(1 + x^2/16)^(-8.5)';
  var TV = {view: [-4.5, 4.5, 0, 0.45], axes: 'x'};
  var T7 = '0.38497*(1 + x^2/7)^(-4)', T10 = '0.38911*(1 + x^2/10)^(-5.5)', T11 = '0.38999*(1 + x^2/11)^(-6)', T15 = '0.39235*(1 + x^2/15)^(-8)', T30 = '0.39561*(1 + x^2/30)^(-15.5)';

  EL.lec.specs['fs2-t'].video = { asks: 2, scenes: [

    { part: 'Why t, and not the normal', k: [0], layout: 'split', figure: TV, beats: [
      { say: "So today, we're going to find out what to do when you don't know the population's standard deviation, which is nearly always. And by the end, you'll be able to find confidence intervals and carry out tests for a mean, for paired data, and for the difference between two means.",
        do: [{title: 'The $t$-distribution'}, {draw: [{id: 'pv', fn: T5, domain: [-4.5, 4.5], color: 'muted', dashed: true}, {id: 'pvs', shade: {fn: T5, to2: '0', from: -2.571, to: 2.571}, color: 'blue'}]}] },
      { say: "Here's a true story. In the early nineteen hundreds, William Gosset worked at the Guinness brewery in Dublin. He had to work with small samples, often just a handful of measurements, and the normal tables kept giving him answers that were too confident.",
        do: [{text: 'Gosset, Guinness, 1908: small samples, unknown $\\sigma$.', tone: 'accent'}, {fade: 'pv'}, {fade: 'pvs'}, {draw: [-1.2, -0.4, 0.3, 0.9, 1.6].map(function (x, i) { return {id: 'g' + i, point: [x, 0.03], color: 'yellow'}; })}, {draw: {id: 'gl', label: [0.2, 0.09], text: 'a handful of measurements', color: 'yellow'}, at: 4}] },
      { say: "Why? With sigma known, x bar minus mu, over sigma over root n, is exactly standard normal. But we don't know sigma. We estimate it with s, from the same small sample.",
        t: "With $\\sigma$ known, $\\frac{\\bar X - \\mu}{\\sigma/\\sqrt n} \\sim N(0, 1)$. But $\\sigma$ is unknown: we use $s$.",
        do: [{math: '\\dfrac{\\bar X - \\mu}{\\sigma/\\sqrt n} \\sim N(0, 1)', id: 'z'}, {draw: {id: 'n', fn: N, domain: [-4.5, 4.5], color: 'blue', label: '$N(0,1)$'}}, {fade: 'g0'}, {fade: 'g1'}, {fade: 'g2'}, {fade: 'g3'}, {fade: 'g4'}, {fade: 'gl'}] },
      { say: "And s wobbles from sample to sample. Sometimes it comes out too small, and then the ratio comes out too big. So the extra uncertainty in s spreads the distribution out, with fatter tails.",
        do: [{text: 'A small $s$ makes the ratio large: fatter tails.', tone: 'muted'}, {draw: {id: 't2', fn: T2, domain: [-4.5, 4.5], color: 'pink', label: '$t_2$'}}, {draw: [{id: 'ft1', shade: {fn: T2, to2: '0', from: 2.2, to: 4.5}, color: 'pink'}, {id: 'ft2', shade: {fn: T2, to2: '0', from: -4.5, to: -2.2}, color: 'pink'}, {id: 'ftl', label: [3.3, 0.1], text: 'fatter tails', color: 'pink'}], at: 4}] },
      { say: "Gosset worked out that distribution exactly, and published it under the pen name Student. For a normal population, x bar minus mu, over s over root n, follows a t distribution with n minus one degrees of freedom.",
        t: "$T = \\dfrac{\\bar X - \\mu}{S/\\sqrt n} \\sim t_{n-1}$, for a normal population.",
        do: [{clear: 'board'}, {math: 'T = \\dfrac{\\bar X - \\mu}{S/\\sqrt n} \\sim t_{n-1}', id: 't'}, {box: 't'}], pause: 1.4 },
      { say: "Why n minus one? It's the same n minus one as in s itself: the degrees of freedom of the deviations from x bar.",
        do: [{text: '$n - 1$: the degrees of freedom of $s$.', tone: 'muted'}, {highlight: 't2'}] },
      { say: "Watch what happens as the sample grows. With more data, s is a better estimate of sigma, so the t curve tightens up towards the normal.",
        do: [{draw: [{id: 't5', fn: T5, domain: [-4.5, 4.5], color: 'yellow'}, {id: 't5l', label: [-2.9, 0.09], text: '$t_5$', color: 'yellow', anchor: 'w'}]}, {fade: 'ft1'}, {fade: 'ft2'}, {fade: 'ftl'}] },
      { say: "With thirty or so degrees of freedom you can barely tell them apart. That's why large samples can use the normal, but small samples need t.",
        do: [{text: 'As $\\nu$ grows, $t_\\nu$ approaches $N(0, 1)$.', id: 'lim', tone: 'accent'}, {fade: 't2'}, {draw: [{id: 't30', fn: T30, domain: [-4.5, 4.5], color: 'green', dashed: true}, {id: 't30l', label: [2.9, 0.3], text: '$t_{30}$: almost $N(0, 1)$', color: 'green'}]}] },
      { say: "Here's what it means in numbers. For ninety-five percent two tailed, the normal uses one point nine six. With a sample of eight, t seven uses two point three six five. Wider, to allow for not knowing sigma.",
        t: "95%: $z = 1.96$, but $t_7 = 2.365$.",
        do: [{table: [['', '95% two-tailed'], ['$N(0, 1)$', '$1.960$'], ['$t_7$', '$2.365$']]}, {clear: 'figure'}, {draw: [{fn: N, domain: [-4.5, 4.5], color: 'blue', label: '$N(0,1)$'}, {fn: T7, domain: [-4.5, 4.5], color: 'pink', dashed: true}, {label: [-3, 0.09], text: '$t_7$', color: 'pink', anchor: 'w'}]}, {draw: [{seg: [[1.96, 0], [1.96, 0.2]], color: 'blue', dashed: true, label: '$1.96$', anchor: 'n', labelAt: 1}], at: 4}, {draw: [{seg: [[2.365, 0], [2.365, 0.12]], color: 'pink', label: '$2.365$', anchor: 'e', labelAt: 1}], at: 7}] },
      { say: "Your turn. A sample of ten is taken from a normal population with unknown variance. How many degrees of freedom does the t distribution have, and what's the upper two point five percent point? Use tables.",
        t: "Your turn: $n = 10$, $\\sigma$ unknown. Degrees of freedom, and the upper 2.5% point?",
        do: [{clear: 'board'}, {try: 'Pause the video and try: a sample of $10$, $\\sigma$ unknown. How many degrees of freedom? What is the upper $2.5\\%$ point of $t$?', seconds: 20}, {clear: 'figure'}, {draw: [{id: 'c9', fn: T9, domain: [-4.5, 4.5], color: 'yellow', label: '$t_9$'}, {id: 'qm', label: [3.2, 0.1], text: 'upper $2.5\\%$?', color: 'pink'}]}] },
      { say: "Nine degrees of freedom, and the upper two point five percent point of t nine is two point two six two.",
        t: "$t_9$: $2.262$.",
        do: [{answer: '$\\nu = 9$, $\\ t_9 = 2.262$'}, {fade: 'qm'}, {draw: [{shade: {fn: T9, to2: '0', from: 2.262, to: 4.5}, color: 'pink'}, {point: [2.262, 0], color: 'pink', label: '$2.262$', anchor: 'ne'}]}], pause: 1.4 },
      { say: "The trap is using one point nine six for a small sample with sigma unknown. It makes your interval too narrow and your test too keen to reject.",
        do: [{title: 'Watch out'}, {text: '$\\sigma$ unknown, $n = 10$: use $z = 1.96$', id: 'x'}, {strike: 'x'}, {text: 'Use $t_9 = 2.262$.', tone: 'good'}, {draw: {seg: [[1.96, 0], [1.96, 0.2]], color: 'blue', dashed: true, label: '$1.96$: too narrow', anchor: 'n', labelAt: 1}}] },
      { say: "So: with sigma unknown and a normal population, standardise with s, and use t with n minus one degrees of freedom.",
        do: [{text: '$\\sigma$ unknown: $\\dfrac{\\bar X - \\mu}{S/\\sqrt n} \\sim t_{n-1}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {highlight: 'c9'}], pause: 1.6 }
    ] },

    { part: 'A confidence interval for a mean', k: [1], layout: 'split', figure: TV, beats: [
      { say: "Now let's estimate a mean with a range. If T follows t with n minus one degrees of freedom, then ninety-five percent of the time it lands between minus t and t, where t is the two point five percent point.",
        t: "$P(-t < T < t) = 0.95$.",
        do: [{title: 'An interval for $\\mu$'}, {draw: [{id: 'c', fn: T9, domain: [-4.5, 4.5], color: 'yellow', label: '$t_9$'}, {id: 'm', shade: {fn: T9, to2: '0', from: -2.262, to: 2.262}, color: 'blue'}, {id: 'a', point: [-2.262, 0], label: '$-2.262$', color: 'pink'}, {id: 'b', point: [2.262, 0], label: '$2.262$', color: 'pink'}]}] },
      { say: "Rearranging for mu gives the interval: x bar plus or minus t times s over root n.",
        t: "$\\bar x \\pm t_{n-1}\\dfrac{s}{\\sqrt n}$.",
        do: [{math: '\\bar x \\pm t_{n-1}\\,\\dfrac{s}{\\sqrt n}', id: 'ci'}, {box: 'ci'}, {draw: {id: 'k95', label: [0, 0.15], text: '$95\\%$', color: 'white'}}], pause: 1.4 },
      { say: "It's the same shape as the interval with sigma known. We've just swapped sigma for s, and z for t.",
        do: [{text: '$\\sigma \\to s$ and $z \\to t$.', tone: 'muted'}, {draw: [{id: 'nz', fn: N, domain: [-4.5, 4.5], color: 'blue', dashed: true}, {id: 'nzl', label: [2.8, 0.25], text: '$z$ before, $t$ now', color: 'blue'}]}] },
      { say: "Example. Ten bolts have mean length forty-eight point three millimetres and standard deviation two point six. Assuming lengths are normal, find a ninety-five percent confidence interval for the mean.",
        t: "$n = 10$, $\\bar x = 48.3$, $s = 2.6$. A 95% confidence interval for $\\mu$.",
        do: [{clear: 'board'}, {text: '$n = 10$, $\\bar x = 48.3$, $s = 2.6$, 95%', id: 'q'}, {fade: 'nz'}, {fade: 'nzl'}, {fade: 'k95'}, {draw: [{id: 'ml', seg: [[-4.3, 0.42], [4.3, 0.42]], color: 'muted'}, {id: 'mll', label: [4.1, 0.4], text: 'mm', color: 'muted', anchor: 's'}, {id: 'mx', point: [0, 0.42], color: 'yellow', label: '$48.3$', anchor: 'sw'}]}] },
      { say: "Nine degrees of freedom, so t is two point two six two.",
        do: [{math: 't_9 = 2.262', id: 'e1'}, {highlight: 'a'}, {highlight: 'b'}] },
      { say: "The half width is two point two six two times two point six over root ten, which is one point eight six.",
        t: "$2.262 \\times \\frac{2.6}{\\sqrt{10}} = 1.86$.",
        do: [{math: '2.262 \\times \\dfrac{2.6}{\\sqrt{10}} = 1.86', id: 'e2'}, {draw: {id: 'hw', vector: [[0, 0.33], [1.86, 0.33]], color: 'green', label: '$1.86$', anchor: 'n'}}] },
      { say: "So the interval is forty-eight point three plus or minus one point eight six: from forty-six point four four to fifty point one six millimetres.",
        t: "$48.3 \\pm 1.86 = (46.44, 50.16)$.",
        do: [{math: '(46.44,\\ 50.16)', id: 'e3'}, {box: 'e3'}, {fade: 'hw'}, {draw: [{id: 'iv', seg: [[-1.86, 0.42], [1.86, 0.42]], color: 'yellow'}, {id: 'ivl', label: [-1.86, 0.4], text: '$46.44$', color: 'yellow', anchor: 's'}, {id: 'ivu', label: [1.86, 0.4], text: '$50.16$', color: 'yellow', anchor: 's'}]}], pause: 1.4 },
      { say: "With one point nine six, the half width would have been only one point six one. The t interval is honestly wider, because s was only an estimate.",
        do: [{text: 'With $z$: half width $1.61$. Too narrow.', tone: 'muted'}, {draw: {seg: [[-1.61, 0.3], [1.61, 0.3]], color: 'blue', dashed: true, label: 'with $z$: $\\pm 1.61$', anchor: 'e', labelAt: 1}}] },
      { say: "Your turn. A sample of sixteen from a normal population has mean twelve point four and standard deviation one point eight. Find a ninety-nine percent confidence interval for the mean. The upper half percent point of t fifteen is two point nine four seven.",
        t: "Your turn: $n = 16$, $\\bar x = 12.4$, $s = 1.8$, 99%. ($t_{15}$: $2.947$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n = 16$, $\\bar x = 12.4$, $s = 1.8$. Find a $99\\%$ confidence interval for $\\mu$. ($t_{15}$ upper $0.5\\%$: $2.947$.)', seconds: 35}, {draw: [{fn: T15, domain: [-4.5, 4.5], color: 'yellow', label: '$t_{15}$'}, {shade: {fn: T15, to2: '0', from: -2.947, to: 2.947}, color: 'blue'}, {label: [0, 0.15], text: '$99\\%$', color: 'white'}, {point: [2.947, 0], color: 'pink', label: '$2.947$', anchor: 'ne'}]}] },
      { say: "s over root n is one point eight over four, nought point four five. Times two point nine four seven is one point three three. So the interval is eleven point nought seven to thirteen point seven three.",
        t: "$2.947 \\times 0.45 = 1.33$: $(11.07, 13.73)$.",
        do: [{answer: '$(11.07,\\ 13.73)$'}, {draw: [{seg: [[-4.3, 0.42], [4.3, 0.42]], color: 'muted'}, {point: [0, 0.42], color: 'yellow', label: '$12.4$', anchor: 'sw'}, {seg: [[-1.33, 0.42], [1.33, 0.42]], color: 'green'}, {label: [-1.6, 0.4], text: '$11.07$', color: 'green', anchor: 's'}, {label: [1.6, 0.4], text: '$13.73$', color: 'green', anchor: 's'}]}], pause: 1.4 },
      { say: "Watch out for which s you're given. The formula needs the unbiased estimate, with n minus one in the divisor. If a question gives the sample variance with n in the divisor, convert it first.",
        do: [{title: 'Watch out'}, {text: 'Divisor $n$ in the variance', id: 'x'}, {strike: 'x'}, {math: 's^2 = \\dfrac{1}{n - 1}\\sum(x - \\bar x)^2', id: 'xr'}, {clear: 'figure'}, {draw: [{seg: [[-4.3, 0.3], [-0.2, 0.3]], color: 'pink', label: 'divisor $n$: too small', anchor: 'e', labelAt: 1}, {seg: [[-4.3, 0.18], [0.25, 0.18]], color: 'green', label: 'divisor $n - 1$', anchor: 'e', labelAt: 1}]}] },
      { say: "So: the interval for a mean with sigma unknown is x bar plus or minus t n minus one, times s over root n.",
        do: [{math: '\\bar x \\pm t_{n-1}\\dfrac{s}{\\sqrt n}', id: 'tk'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{fn: T9, domain: [-4.5, 4.5], color: 'yellow'}, {shade: {fn: T9, to2: '0', from: -2.262, to: 2.262}, color: 'blue'}, {label: [0, 0.15], text: '$\\bar x \\pm t\\,\\frac{s}{\\sqrt n}$', color: 'white'}]}], pause: 1.6 }
    ] },

    { part: 'Testing a mean', k: [2], layout: 'split', figure: TV, beats: [
      { say: "Now a test. A company says its bags of rice hold five hundred grams on average. A sample of nine bags has mean four hundred and ninety-seven point two grams and standard deviation three point six. Is the company overstating? Test at five percent.",
        t: "Claim: $\\mu = 500$. $n = 9$, $\\bar x = 497.2$, $s = 3.6$. Test at 5% whether $\\mu < 500$.",
        do: [{title: 'A $t$-test for a mean'}, {text: '$n = 9$, $\\bar x = 497.2$, $s = 3.6$. Is $\\mu < 500$? 5%.', id: 'q'}, {draw: [{id: 'gl', seg: [[-4.3, 0.42], [4.3, 0.42]], color: 'muted'}, {id: 'gll', label: [4.1, 0.4], text: 'g', color: 'muted', anchor: 's'}, {id: 'g500', point: [0, 0.42], color: 'white', label: '$500$', anchor: 'se'}]}, {draw: {id: 'gx', point: [-2.333, 0.42], color: 'green', label: '$497.2$', anchor: 's'}, at: 4}] },
      { say: "Hypotheses: H nought, mu equals five hundred. H one, mu is less than five hundred.",
        t: "$H_0: \\mu = 500$, $H_1: \\mu < 500$.",
        do: [{math: 'H_0: \\mu = 500,\\quad H_1: \\mu < 500', id: 'h'}, {draw: {id: 'h1v', vector: [[0, 0.33], [-1.6, 0.33]], color: 'pink', label: '$H_1$: less', anchor: 'n'}, at: 2}] },
      { say: "If H nought is true, the statistic follows t with eight degrees of freedom. So work it out with mu equal to five hundred.",
        t: "$t = \\frac{497.2 - 500}{3.6/\\sqrt9}$.",
        do: [{math: 't = \\dfrac{497.2 - 500}{3.6/\\sqrt 9}', id: 's'}, {draw: {id: 'c', fn: T8, domain: [-4.5, 4.5], color: 'yellow', label: '$t_8$'}}, {fade: 'h1v'}] },
      { say: "That's minus two point eight over one point two, which is minus two point three three three.",
        t: "$= \\frac{-2.8}{1.2} = -2.333$.",
        do: [{replace: 's', math: 't = \\dfrac{-2.8}{1.2} = -2.333'}, {draw: {id: 'gd', seg: [[-2.333, 0.4], [-2.333, 0.02]], color: 'green', dashed: true}}] },
      { say: "H one points down, so the critical region is the lower tail. The five percent point of t eight is one point eight six, so the critical value is minus one point eight six.",
        t: "Lower tail: critical value $-1.860$.",
        do: [{math: '\\text{critical value} = -1.860', id: 'cv'}, {draw: [{id: 'cr', shade: {fn: T8, to2: '0', from: -4.5, to: -1.860}, color: 'pink'}, {id: 'cvp', point: [-1.86, 0], label: '$-1.86$', anchor: 'se', color: 'pink'}]}] },
      { say: "Minus two point three three three is further out than minus one point eight six, so it's in the critical region.",
        do: [{draw: {id: 'sp', point: [-2.333, 0.06], label: '$-2.333$', anchor: 'nw', color: 'green'}}, {math: '-2.333 < -1.860', id: 'cmp'}, {fade: 'gd'}] },
      { say: "Reject H nought. There's evidence at the five percent level that the mean mass is less than five hundred grams. Assuming the masses are normal.",
        do: [{text: 'Reject $H_0$: evidence the mean is below $500$ g.', id: 'c1', tone: 'good'}, {box: 'c1'}, {highlight: 'sp'}], pause: 1.4 },
      { say: "So why does a big negative t count against the claim? Under H nought, a sample mean this far below five hundred, measured in standard errors, would happen less than five percent of the time.",
        do: [{text: 'So far below $500$ that it is unlikely if $\\mu = 500$.', tone: 'muted'}, {draw: {id: 'lt5', label: [-3.4, 0.13], text: 'under $5\\%$', color: 'pink'}}, {highlight: 'cr'}] },
      { say: "Your turn. A sample of twelve has mean twenty-six point one and standard deviation two. Test at five percent whether the population mean differs from twenty-five. The upper two point five percent point of t eleven is two point two nought one.",
        t: "Your turn: $n = 12$, $\\bar x = 26.1$, $s = 2$. Test $\\mu = 25$ against $\\mu \\ne 25$ at 5%. ($t_{11}$: $2.201$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n = 12$, $\\bar x = 26.1$, $s = 2$. Test $H_0: \\mu = 25$ against $H_1: \\mu \\ne 25$ at $5\\%$. ($t_{11}$ upper $2.5\\%$: $2.201$.)', seconds: 35}, {draw: [{fn: T11, domain: [-4.5, 4.5], color: 'yellow', label: '$t_{11}$'}, {shade: {fn: T11, to2: '0', from: 2.201, to: 4.5}, color: 'pink'}, {shade: {fn: T11, to2: '0', from: -4.5, to: -2.201}, color: 'pink'}, {point: [2.201, 0], color: 'pink', label: '$2.201$', anchor: 'ne'}, {point: [-2.201, 0], color: 'pink', label: '$-2.201$', anchor: 'nw'}]}] },
      { say: "t is one point one over two over root twelve, which is one point nine nought five. That's less than two point two nought one, so don't reject H nought. There's no evidence the mean differs from twenty-five.",
        t: "$t = \\frac{1.1}{2/\\sqrt{12}} = 1.905 < 2.201$: do not reject $H_0$.",
        do: [{answer: '$t = 1.905 < 2.201$: do not reject $H_0$'}, {draw: {point: [1.905, 0.04], color: 'green', label: '$1.905$', anchor: 'n'}}], pause: 1.4 },
      { say: "The classic slip: dividing by s, not by s over root n. That gives a tiny t, and you'd almost never reject anything.",
        do: [{title: 'Watch out'}, {math: 't = \\dfrac{\\bar x - \\mu_0}{s}', id: 'x'}, {strike: 'x'}, {math: 't = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n}', id: 'xr'}, {draw: [{point: [0.55, 0.04], color: 'pink'}, {label: [-0.2, 0.2], text: '$\\frac{1.1}{2} = 0.55$?', color: 'pink'}, {seg: [[0.55, 0.06], [0.2, 0.17]], color: 'pink'}]}] },
      { say: "So: to test a mean with sigma unknown, compare x bar minus mu nought, over s over root n, with t n minus one.",
        do: [{math: 't = \\dfrac{\\bar x - \\mu_0}{s/\\sqrt n} \\ \\text{against}\\ t_{n-1}', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'The paired t-test', k: [3], layout: 'split', figure: {view: [0.3, 6.7, 7, 19], axes: true}, beats: [
      { say: "Here's a different kind of question. Six students take a test, do a revision course, then take a similar test. Did the course help? Each student gives two scores, a before and an after.",
        do: [{title: 'Paired data'}, {table: [['student', '1', '2', '3', '4', '5', '6'], ['before', '12', '15', '9', '14', '10', '11'], ['after', '16', '17', '14', '13', '13', '16']]}, {draw: [[1, 16], [2, 17], [3, 14], [4, 13], [5, 13], [6, 16]].map(function (p, i) { return {id: 'af' + i, point: p, color: 'yellow'}; })}] },
      { say: "Look at the picture. The students differ a lot from each other: some score around ten, some around fifteen. But for nearly every student, the line goes up.",
        do: [{draw: [[1, 12, 16], [2, 15, 17], [3, 9, 14], [4, 14, 13], [5, 10, 13], [6, 11, 16]].map(function (r, i) { return {id: 'd' + i, seg: [[r[0], r[1]], [r[0], r[2]]], arrow: true, color: r[2] > r[1] ? 'green' : 'pink'}; })},
          {draw: [1, 2, 3, 4, 5, 6].map(function (x, i) { return {id: 'b' + i, point: [x, [12, 15, 9, 14, 10, 11][i]], color: 'muted'}; })}] },
      { say: "So don't compare the two groups as a whole. The differences between students would drown out the change. Instead, take each student's own difference, after minus before.",
        do: [{clear: 'board'}, {math: 'd = \\text{after} - \\text{before}', id: 'd'}, {table: [['$d$', '4', '2', '5', '-1', '3', '5']], id: 'dt'}, {draw: [[1, 16, '+4'], [2, 17, '+2'], [3, 14, '+5'], [4, 14, '-1'], [5, 13, '+3'], [6, 16, '+5']].map(function (r, i) { return {id: 'dl' + i, label: [r[0], r[1] + 0.8], text: r[2], color: r[2] === '-1' ? 'pink' : 'green'}; }), at: 3}] },
      { say: "That's a paired t test. Treat the differences as one sample, and test H nought, mu d equals nought, using t equals d bar over s d over root n, with n minus one degrees of freedom. Here n is the number of pairs.",
        t: "Paired $t$-test: $H_0: \\mu_d = 0$, $t = \\dfrac{\\bar d}{s_d/\\sqrt n}$, $n - 1$ degrees of freedom.",
        do: [{math: 't = \\dfrac{\\bar d}{s_d/\\sqrt n} \\sim t_{n-1}', id: 'f'}, {box: 'f'}, {highlight: 'd0'}, {highlight: 'd1'}, {highlight: 'd2'}, {highlight: 'd3'}, {highlight: 'd4'}, {highlight: 'd5'}], pause: 1.4 },
      { say: "The one assumption: the differences are normally distributed.",
        do: [{text: 'Assumption: the differences are normal.', tone: 'muted'}, {draw: {id: 'nl', label: [3.5, 7.8], text: 'the differences: normal', color: 'muted'}}] },
      { say: "Let's do it at the five percent level, with H one, mu d greater than nought: the course raises scores.",
        t: "$H_0: \\mu_d = 0$, $H_1: \\mu_d > 0$, 5%.",
        do: [{clear: 'board'}, {math: 'H_0: \\mu_d = 0,\\quad H_1: \\mu_d > 0', id: 'h'}, {clear: 'figure'}, {draw: [{id: 'zl', seg: [[0.5, 10], [6.5, 10]], color: 'muted'}, {id: 'zll', label: [0.6, 9.5], text: '$d = 0$', color: 'muted', anchor: 'e'}].concat([4, 2, 5, -1, 3, 5].map(function (d, i) { return {id: 'dv' + i, vector: [[i + 1, 10], [i + 1, 10 + d]], color: d > 0 ? 'green' : 'pink'}; }))}] },
      { say: "The differences add to eighteen, so d bar is three. Their squares add to eighty.",
        t: "$\\sum d = 18$, $\\bar d = 3$, $\\sum d^2 = 80$.",
        do: [{math: '\\sum d = 18,\\ \\bar d = 3,\\ \\sum d^2 = 80', id: 'e1'}, {draw: [{id: 'mn', seg: [[0.5, 13], [6.5, 13]], color: 'yellow', dashed: true}, {id: 'mnl', label: [3.5, 18], text: '$\\bar d = 3$', color: 'yellow'}]}] },
      { say: "So s d squared is eighty minus six times three squared, over five. That's twenty-six over five, five point two. And s d is two point two eight.",
        t: "$s_d^2 = \\frac{80 - 6(3^2)}{5} = 5.2$, $s_d = 2.280$.",
        do: [{math: 's_d^2 = \\dfrac{80 - 54}{5} = 5.2', id: 'e2'}, {draw: [{id: 'sb1', seg: [[0.5, 15.28], [6.5, 15.28]], color: 'blue', dashed: true}, {id: 'sb2', seg: [[0.5, 10.72], [6.5, 10.72]], color: 'blue', dashed: true}, {id: 'sbl', label: [5.6, 18], text: '$\\pm s_d = 2.28$', color: 'blue'}]}] },
      { say: "t is three over two point two eight over root six, which is three point two two.",
        t: "$t = \\frac{3}{2.280/\\sqrt6} = 3.22$.",
        do: [{math: 't = \\dfrac{3}{2.280/\\sqrt6} = 3.22', id: 'e3'}, {fade: 'sb1'}, {fade: 'sb2'}, {fade: 'sbl'}, {draw: {id: 'tv', seg: [[6.45, 10], [6.45, 13]], color: 'white', label: '$3.22$ SE', anchor: 'w', labelAt: 0.5}}] },
      { say: "Five degrees of freedom, one tailed at five percent: the critical value is two point nought one five. Three point two two is bigger, so reject H nought. There's evidence the course raised the scores.",
        t: "$t_5$: $2.015$. $3.22 > 2.015$: reject $H_0$.",
        do: [{math: '3.22 > 2.015', id: 'e4'}, {text: 'Reject $H_0$: evidence the course raises scores.', id: 'c', tone: 'good'}, {box: 'c'}, {highlight: 'mn'}], pause: 1.4 },
      { say: "Your turn. Eight pairs give differences with mean one point two and standard deviation one point five. Test at five percent whether the mean difference is not nought. The upper two point five percent point of t seven is two point three six five.",
        t: "Your turn: $n = 8$ pairs, $\\bar d = 1.2$, $s_d = 1.5$. Test $\\mu_d = 0$ against $\\mu_d \\ne 0$ at 5%. ($t_7$: $2.365$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $8$ pairs, $\\bar d = 1.2$, $s_d = 1.5$. Test $\\mu_d = 0$ against $\\mu_d \\ne 0$ at $5\\%$. ($t_7$ upper $2.5\\%$: $2.365$.)', seconds: 30}] },
      { say: "t is one point two over one point five over root eight, which is two point two six. That's less than two point three six five, so don't reject H nought. No evidence of a difference.",
        t: "$t = \\frac{1.2}{1.5/\\sqrt8} = 2.26 < 2.365$: do not reject $H_0$.",
        do: [{answer: '$t = 2.26 < 2.365$: do not reject $H_0$'}, {draw: [{seg: [[0.5, 10], [6.5, 10]], color: 'muted'}, {label: [0.6, 9.5], text: '$d = 0$', color: 'muted', anchor: 'e'}, {seg: [[0.5, 11.2], [6.5, 11.2]], color: 'yellow', dashed: true}, {label: [3.5, 12], text: '$\\bar d = 1.2$: only $2.26$ SE', color: 'yellow'}]}], pause: 1.4 },
      { say: "The slip: using twelve degrees of freedom because there are twelve scores. It's the number of pairs that counts: six pairs, five degrees of freedom.",
        do: [{title: 'Watch out'}, {text: '$12$ scores, so $11$ degrees of freedom', id: 'x'}, {strike: 'x'}, {text: '$6$ pairs, so $5$ degrees of freedom.', tone: 'good'}, {clear: 'figure'}, {draw: [[1, 12, 16], [2, 15, 17], [3, 9, 14], [4, 14, 13], [5, 10, 13], [6, 11, 16]].map(function (r) { return {seg: [[r[0], r[1]], [r[0], r[2]]], color: 'green'}; }).concat([{label: [3.5, 18.2], text: '$6$ pairs: $\\nu = 5$', color: 'green'}])}] },
      { say: "So: for paired data, work with the differences, one per pair, and do a one sample t test on them with mean nought.",
        do: [{text: 'Paired: a one-sample $t$-test on the differences.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{seg: [[0.5, 10], [6.5, 10]], color: 'muted'}].concat([4, 2, 5, -1, 3, 5].map(function (d, i) { return {vector: [[i + 1, 10], [i + 1, 10 + d]], color: d > 0 ? 'green' : 'pink'}; }))}], pause: 1.6 }
    ] },

    { part: 'Two samples: the pooled variance', k: [4], layout: 'split', figure: {view: [-1, 9.5, 0, 0.5], axes: false}, beats: [
      { say: "Now two separate groups, not pairs. Say, eight plants with one fertiliser and ten with another. To compare their means we need the standard error of x bar minus y bar, and that needs the variance.",
        do: [{title: 'Two independent samples'}, {draw: [0.8, 1.9, 2.4, 2.9, 3.2, 3.7, 4.1, 5].map(function (x, i) { return {id: 'pa' + i, point: [x, 0.06], color: 'blue'}; }).concat([3.2, 4, 4.6, 5.1, 5.4, 5.8, 6.3, 6.7, 7.4, 8.2].map(function (x, i) { return {id: 'pb' + i, point: [x, 0.14], color: 'pink'}; }), [{id: 'pal', label: [-0.5, 0.06], text: '$8$', color: 'blue', anchor: 'e'}, {id: 'pbl', label: [8.8, 0.14], text: '$10$', color: 'pink', anchor: 'e'}])}] },
      { say: "Here's the assumption that makes it work: both populations are normal with the same variance, sigma squared. Their means may differ, but their spreads are the same.",
        do: [{text: 'Assume: normal, with a common variance $\\sigma^2$.', id: 'a', tone: 'accent'}, {draw: [{id: 'p1', fn: '0.4*exp(-(x-3)^2/2)', domain: [-1, 9.5], color: 'blue', label: '$X$'}, {id: 'p2', fn: '0.4*exp(-(x-5.5)^2/2)', domain: [-1, 9.5], color: 'pink', label: '$Y$'}, {id: 'pbase', seg: [[-1, 0], [9.5, 0]], color: 'muted'}]}].concat([{fade: 'pal'}, {fade: 'pbl'}].concat([0, 1, 2, 3, 4, 5, 6, 7].map(function (i) { return {fade: 'pa' + i}; }), [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (i) { return {fade: 'pb' + i}; }), [{draw: [{id: 'w1', seg: [[1.82, 0.2], [4.18, 0.2]], color: 'blue'}, {id: 'w2', seg: [[4.32, 0.2], [6.68, 0.2]], color: 'pink'}, {id: 'wl', label: [4.25, 0.45], text: 'same spread', color: 'white'}], at: 4}])) },
      { say: "So both samples are estimating the same sigma squared. It'd be a waste to use only one of them. Pool them, to get one better estimate.",
        do: [{text: 'Two estimates of one $\\sigma^2$: pool them.', tone: 'muted'}, {fade: 'wl'}, {highlight: 'w1'}, {highlight: 'w2'}, {draw: {id: 'vl', label: [8.2, 0.3], text: 'one $\\sigma^2$', color: 'white'}}] },
      { say: "But not by a plain average. A bigger sample gives a more reliable s squared, so it should count for more. We weight each one by its degrees of freedom.",
        t: "$s_p^2 = \\dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}$.",
        do: [{math: 's_p^2 = \\dfrac{(n_1 - 1)s_1^2 + (n_2 - 1)s_2^2}{n_1 + n_2 - 2}', id: 'f'}, {box: 'f'}, {fade: 'p1'}, {fade: 'p2'}, {fade: 'w1'}, {fade: 'w2'}, {fade: 'vl'}, {fade: 'pbase'}, {draw: [{id: 'r1', rect: [[0, 0.3], 3.5, 0.03], fill: true, color: 'blue'}, {id: 'r1l', label: [1.75, 0.37], text: 'weight $n_1 - 1$', color: 'blue'}, {id: 'r2', rect: [[3.5, 0.3], 4.5, 0.03], fill: true, color: 'pink'}, {id: 'r2l', label: [5.75, 0.37], text: 'weight $n_2 - 1$', color: 'pink'}]}], pause: 1.4 },
      { say: "Why is that natural? n minus one times s squared is just the sum of squared deviations in that sample. So the top is all the squared deviations from both samples together, and the bottom is the total degrees of freedom.",
        do: [{text: 'All the squared deviations, over all the degrees of freedom.', tone: 'muted'}, {draw: {id: 'dvl', label: [4, 0.22], text: 'divide by $n_1 + n_2 - 2$', color: 'white'}}] },
      { say: "Example. Sample one: eight values, s squared four point two. Sample two: ten values, s squared five point nought. Find the pooled estimate.",
        t: "$n_1 = 8$, $s_1^2 = 4.2$; $n_2 = 10$, $s_2^2 = 5.0$.",
        do: [{clear: 'board'}, {text: '$n_1 = 8$, $s_1^2 = 4.2$; $\\ n_2 = 10$, $s_2^2 = 5.0$', id: 'q'}, {fade: 'r1'}, {fade: 'r1l'}, {fade: 'r2'}, {fade: 'r2l'}, {fade: 'dvl'}, {draw: [0.5, 1.4, 2, 2.6, 3, 3.5, 4.1, 5].map(function (x, i) { return {id: 'xa' + i, point: [x, 0.1], color: 'blue'}; }).concat([{id: 'xal', label: [2.75, 0.17], text: '$8$ values, $s_1^2 = 4.2$', color: 'blue'}]), at: 1}, {draw: [0.2, 1, 1.8, 2.4, 3.1, 3.9, 4.6, 5.5, 6.4, 7.3].map(function (x, i) { return {id: 'xb' + i, point: [x, 0.26], color: 'pink'}; }).concat([{id: 'xbl', label: [3.75, 0.33], text: '$10$ values, $s_2^2 = 5.0$', color: 'pink'}]), at: 4}] },
      { say: "Seven times four point two is twenty-nine point four. Nine times five is forty-five. Together, seventy-four point four.",
        t: "$7(4.2) + 9(5.0) = 29.4 + 45 = 74.4$.",
        do: [{math: '7(4.2) + 9(5.0) = 74.4', id: 'e1'}, {fade: 'xal'}, {fade: 'xbl'}, {fade: 'xa0'}, {fade: 'xa1'}, {fade: 'xa2'}, {fade: 'xa3'}, {fade: 'xa4'}, {fade: 'xa5'}, {fade: 'xa6'}, {fade: 'xa7'}, {fade: 'xb0'}, {fade: 'xb1'}, {fade: 'xb2'}, {fade: 'xb3'}, {fade: 'xb4'}, {fade: 'xb5'}, {fade: 'xb6'}, {fade: 'xb7'}, {fade: 'xb8'}, {fade: 'xb9'}, {draw: [{id: 'u1', rect: [[0, 0.3], 2.94, 0.03], fill: true, color: 'blue'}, {id: 'u1l', label: [1.47, 0.37], text: '$29.4$', color: 'blue'}]}, {draw: [{id: 'u2', rect: [[2.94, 0.3], 4.5, 0.03], fill: true, color: 'pink'}, {id: 'u2l', label: [5.19, 0.37], text: '$45$', color: 'pink'}], at: 2.5}, {draw: {id: 'u3', label: [7.5, 0.25], text: '$74.4$', color: 'white', anchor: 'e'}, at: 4.5}] },
      { say: "Divide by seven plus nine, sixteen. The pooled variance is four point six five.",
        t: "$s_p^2 = \\frac{74.4}{16} = 4.65$.",
        do: [{math: 's_p^2 = \\dfrac{74.4}{16} = 4.65', id: 'e2'}, {box: 'e2'}, {draw: [{id: 'nl0', seg: [[0, 0.1], [9, 0.1]], color: 'muted'}, {id: 'sp4', point: [5.2, 0.1], color: 'yellow', label: '$4.65$', anchor: 'n'}]}], pause: 1.4 },
      { say: "Notice it's closer to five than to four point two. The bigger sample pulled it towards its own value.",
        do: [{text: 'Nearer $5.0$: the larger sample counts for more.', tone: 'muted'}, {draw: [{id: 'q42', point: [1.6, 0.1], color: 'blue', label: '$4.2$', anchor: 'n'}, {id: 'q50', point: [8, 0.1], color: 'pink', label: '$5.0$', anchor: 'n'}, {id: 'qa', seg: [[1.6, 0.06], [5.2, 0.06]], color: 'blue', label: '$0.45$', anchor: 's'}, {id: 'qb', seg: [[5.2, 0.06], [8, 0.06]], color: 'pink', label: '$0.35$', anchor: 's'}]}] },
      { say: "Is it fair to assume equal variances here? You can check with an F test. Five over four point two is about one point one nine. The upper five percent point of F nine seven is three point six eight, so there's no evidence the variances differ.",
        t: "Check: $\\frac{5.0}{4.2} = 1.19 < F_{9,7}(5\\%) = 3.68$: no evidence the variances differ.",
        do: [{clear: 'board'}, {math: '\\tfrac{5.0}{4.2} = 1.19 < 3.68', id: 'fc'}, {text: 'Equal variances is a fair assumption.', tone: 'good'}, {clear: 'figure'}, {draw: [{seg: [[0, 0.15], [9, 0.15]], color: 'muted'}, {point: [2.38, 0.15], color: 'green', label: '$1.19$', anchor: 'n'}, {point: [7.36, 0.15], color: 'pink', label: 'critical $3.68$', anchor: 'n'}, {seg: [[7.36, 0.15], [9, 0.15]], color: 'pink'}, {label: [4.5, 0.32], text: '$\\frac{5.0}{4.2}$ is well short of $F_{9,7}$', color: 'white'}]}] },
      { say: "Your turn. Two samples of six have s squared one point eight and two point two. Find the pooled variance.",
        t: "Your turn: $n_1 = n_2 = 6$, $s_1^2 = 1.8$, $s_2^2 = 2.2$. Find $s_p^2$.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: two samples of $6$, with $s_1^2 = 1.8$ and $s_2^2 = 2.2$. Find $s_p^2$.', seconds: 20}] },
      { say: "Five times one point eight plus five times two point two is twenty, over ten: two. With equal sample sizes, it's just the average.",
        t: "$\\frac{5(1.8) + 5(2.2)}{10} = 2$.",
        do: [{answer: '$s_p^2 = 2$'}, {draw: [{seg: [[0, 0.15], [9, 0.15]], color: 'muted'}, {point: [3, 0.15], color: 'blue', label: '$1.8$', anchor: 'n'}, {point: [7, 0.15], color: 'pink', label: '$2.2$', anchor: 'n'}, {point: [5, 0.15], color: 'yellow', label: '$2$', anchor: 's'}, {label: [5, 0.3], text: 'equal sizes: the average', color: 'yellow'}]}], pause: 1.4 },
      { say: "The slip is weighting by n instead of n minus one, or dividing by n one plus n two. The divisor is n one plus n two minus two.",
        do: [{title: 'Watch out'}, {math: '\\dfrac{8(4.2) + 10(5.0)}{18}', id: 'x'}, {strike: 'x'}, {math: '\\dfrac{7(4.2) + 9(5.0)}{16}', id: 'xr'}, {clear: 'figure'}, {draw: [{rect: [[0, 0.32], 7.2, 0.03], fill: true, color: 'pink'}, {label: [7.4, 0.335], text: '$\\div 18$', color: 'pink', anchor: 'e'}, {rect: [[0, 0.18], 6.4, 0.03], fill: true, color: 'green'}, {label: [6.6, 0.195], text: '$\\div 16$', color: 'green', anchor: 'e'}]}] },
      { say: "So: with a common variance, pool the two estimates, weighting each by its degrees of freedom.",
        do: [{text: 'Pool: weight each $s^2$ by its degrees of freedom.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{rect: [[0, 0.3], 3.5, 0.03], fill: true, color: 'blue'}, {label: [1.75, 0.37], text: '$n_1 - 1$', color: 'blue'}, {rect: [[3.5, 0.3], 4.5, 0.03], fill: true, color: 'pink'}, {label: [5.75, 0.37], text: '$n_2 - 1$', color: 'pink'}]}], pause: 1.6 }
    ] },

    { part: 'Comparing two means', k: [5], layout: 'split', figure: TV, beats: [
      { say: "Now we can compare the two means. What's the standard error of x bar minus y bar? Variances add, so it's sigma squared over n x plus sigma squared over n y. With s p for sigma, that's s p times root of one over n x plus one over n y.",
        t: "Standard error: $s_p\\sqrt{\\frac{1}{n_x} + \\frac{1}{n_y}}$.",
        do: [{title: 'The two-sample $t$-test'}, {math: 's_p\\sqrt{\\tfrac{1}{n_x} + \\tfrac{1}{n_y}}', id: 'se'}, {draw: {id: 'c', fn: T16, domain: [-4.5, 4.5], color: 'yellow', label: '$t_{16}$'}}] },
      { say: "So the test statistic is x bar minus y bar, minus the difference in H nought, all over that standard error. It follows t with n x plus n y minus two degrees of freedom.",
        t: "$t = \\dfrac{(\\bar x - \\bar y) - (\\mu_x - \\mu_y)}{s_p\\sqrt{\\frac{1}{n_x} + \\frac{1}{n_y}}} \\sim t_{n_x + n_y - 2}$.",
        do: [{math: 't = \\dfrac{(\\bar x - \\bar y) - (\\mu_x - \\mu_y)}{s_p\\sqrt{\\frac{1}{n_x} + \\frac{1}{n_y}}}', id: 'f'}, {box: 'f'}, {highlight: 'c'}], pause: 1.4 },
      { say: "Why that many degrees of freedom? Each sample lost one to its own mean, so n x minus one plus n y minus one.",
        do: [{text: '$\\nu = (n_x - 1) + (n_y - 1)$', tone: 'muted'}, {draw: {id: 'nu', label: [3, 0.3], text: '$7 + 9 = 16$', color: 'yellow'}}] },
      { say: "Back to our fertilisers. Eight plants with x bar twenty-four point five centimetres, ten with y bar twenty-two point one, and pooled variance four point six five. Test at five percent whether the first fertiliser gives taller plants.",
        t: "$\\bar x = 24.5$ ($n_x = 8$), $\\bar y = 22.1$ ($n_y = 10$), $s_p^2 = 4.65$. Test $\\mu_x > \\mu_y$ at 5%.",
        do: [{clear: 'board'}, {text: '$\\bar x = 24.5$, $n_x = 8$; $\\ \\bar y = 22.1$, $n_y = 10$; $\\ s_p^2 = 4.65$', id: 'q'}, {math: 'H_0: \\mu_x = \\mu_y,\\quad H_1: \\mu_x > \\mu_y', id: 'h'}, {fade: 'nu'}, {draw: [{id: 'cl', seg: [[-4.3, 0.42], [4.3, 0.42]], color: 'muted'}, {id: 'cll', label: [-3.9, 0.4], text: 'cm', color: 'muted', anchor: 's'}, {id: 'c0', point: [0, 0.42], color: 'white', label: '$0$', anchor: 'sw'}, {id: 'c24', point: [2.346, 0.42], color: 'green', label: '$2.4$', anchor: 's'}]}] },
      { say: "The standard error is root four point six five, times root of an eighth plus a tenth. That's one point nought two three.",
        t: "$\\sqrt{4.65}\\sqrt{\\frac18 + \\frac1{10}} = 1.023$.",
        do: [{math: '\\sqrt{4.65}\\sqrt{0.225} = 1.023', id: 'e1'}, {draw: {id: 'se1', seg: [[2.4, 0.2], [3.4, 0.2]], color: 'blue', label: '$1$ SE $= 1.023$ cm', anchor: 'n'}}] },
      { say: "So t is two point four over one point nought two three, which is two point three four six.",
        t: "$t = \\frac{24.5 - 22.1}{1.023} = 2.346$.",
        do: [{math: 't = \\dfrac{2.4}{1.023} = 2.346', id: 'e2'}, {draw: [{id: 'cr', shade: {fn: T16, to2: '0', from: 1.746, to: 4.5}, color: 'pink'}, {id: 'cv', point: [1.746, 0], label: '$1.746$', anchor: 'sw', color: 'pink'}, {id: 'sp', point: [2.346, 0.08], label: '$2.346$', anchor: 'ne', color: 'green'}]}] },
      { say: "Sixteen degrees of freedom, one tailed at five percent: one point seven four six. Two point three four six is bigger, so reject H nought. There's evidence the first fertiliser gives taller plants.",
        t: "$2.346 > 1.746$: reject $H_0$.",
        do: [{text: '$2.346 > 1.746$: reject $H_0$.', id: 'c1', tone: 'good'}, {box: 'c1'}, {fade: 'se1'}, {highlight: 'sp'}], pause: 1.4 },
      { say: "And the confidence interval for the difference in means follows the same pattern: x bar minus y bar, plus or minus t times the standard error.",
        t: "$(\\bar x - \\bar y) \\pm t\\,s_p\\sqrt{\\frac{1}{n_x} + \\frac{1}{n_y}}$.",
        do: [{clear: 'board'}, {math: '(\\bar x - \\bar y) \\pm t\\,s_p\\sqrt{\\tfrac{1}{n_x} + \\tfrac{1}{n_y}}', id: 'ci'}, {box: 'ci'}, {fade: 'cr'}, {fade: 'cv'}, {fade: 'sp'}, {draw: [{id: 'm95', shade: {fn: T16, to2: '0', from: -2.12, to: 2.12}, color: 'blue'}]}] },
      { say: "For ninety-five percent, t sixteen is two point one two. Two point one two times one point nought two three is two point one seven. So the interval is two point four plus or minus two point one seven: nought point two three to four point five seven centimetres.",
        t: "$2.4 \\pm 2.120 \\times 1.023 = 2.4 \\pm 2.17$: $(0.23, 4.57)$.",
        do: [{math: '2.4 \\pm 2.17 = (0.23,\\ 4.57)', id: 'e3'}, {draw: [{id: 'civ', seg: [[0.225, 0.42], [4.467, 0.42]], color: 'yellow'}, {id: 'cia', label: [3.2, 0.36], text: '$(0.23,\\ 4.57)$', color: 'yellow', anchor: 's'}]}] },
      { say: "Nought isn't in it, which agrees with the test: the means really do seem different.",
        do: [{text: '$0$ is not in the interval.', tone: 'good'}, {highlight: 'c0'}] },
      { say: "Your turn. Two samples of six have means ten point two and eight point nine, and pooled variance two. Test at five percent whether the first mean is bigger. The upper five percent point of t ten is one point eight one two.",
        t: "Your turn: $n_x = n_y = 6$, $\\bar x = 10.2$, $\\bar y = 8.9$, $s_p^2 = 2$. Test $\\mu_x > \\mu_y$ at 5%. ($t_{10}$: $1.812$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n_x = n_y = 6$, $\\bar x = 10.2$, $\\bar y = 8.9$, $s_p^2 = 2$. Test $\\mu_x > \\mu_y$ at $5\\%$. ($t_{10}$ upper $5\\%$: $1.812$.)', seconds: 35}, {draw: [{fn: T10, domain: [-4.5, 4.5], color: 'yellow', label: '$t_{10}$'}, {shade: {fn: T10, to2: '0', from: 1.812, to: 4.5}, color: 'pink'}, {point: [1.812, 0], color: 'pink', label: '$1.812$', anchor: 'ne'}]}] },
      { say: "The standard error is root two times root of a third, nought point eight one six. t is one point three over that, one point five nine. Less than one point eight one two, so don't reject H nought.",
        t: "$\\sqrt2\\sqrt{\\frac13} = 0.816$; $t = \\frac{1.3}{0.816} = 1.59 < 1.812$: do not reject $H_0$.",
        do: [{answer: '$t = 1.59 < 1.812$: do not reject $H_0$'}, {draw: {point: [1.59, 0.04], color: 'green', label: '$1.59$', anchor: 'nw'}}], pause: 1.4 },
      { say: "Watch out: don't use this test on paired data. Two scores from the same student aren't independent samples. Pairs get the paired test.",
        do: [{title: 'Watch out'}, {text: 'Before and after scores of the same students: two-sample test', id: 'x'}, {strike: 'x'}, {text: 'Same students: the paired test.', tone: 'good'}, {clear: 'figure'}, {draw: [[-3, 0.08, 0.2], [-1, 0.12, 0.27], [1, 0.05, 0.16], [3, 0.1, 0.22]].map(function (r) { return {vector: [[r[0], r[1]], [r[0], r[2]]], color: 'green'}; }).concat([{label: [0, 0.35], text: 'same students: pairs', color: 'green'}])}] },
      { say: "So: for two independent normal samples with a common variance, divide the difference in means by s p root of one over n x plus one over n y, and use t with n x plus n y minus two degrees of freedom.",
        do: [{text: 'Two samples: $t_{n_x + n_y - 2}$ with the pooled standard error.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{fn: T16, domain: [-4.5, 4.5], color: 'yellow', label: '$t_{n_x + n_y - 2}$'}, {shade: {fn: T16, to2: '0', from: 1.746, to: 4.5}, color: 'pink'}]}], pause: 1.6 }
    ] }
  ] };
})();
