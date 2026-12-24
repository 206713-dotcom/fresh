/* Elements lecture: Further hypothesis tests (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-hyp",
 "viz": [
  "plot",
  {
   "f": [
    "0.133*x^1.5*e^(-x/2)"
   ],
   "x": [
    0,
    16
   ],
   "y": [
    0,
    0.18
   ],
   "sx": 2,
   "sy": 0.05,
   "shade": [
    0,
    11.07,
    16
   ],
   "vl": [
    11.07
   ],
   "pts": [
    [
     11.07,
     0.012,
     "11.07"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to test spread, not just averages. Imagine a factory filling bottles. Getting the mean right isn't enough: if the amounts vary too much, some bottles overflow and some are half empty. And by the end, you'll be able to test a claim about a variance, give a confidence interval for it, and test whether two populations are equally spread out. We'll use two new distributions: chi-squared for one sample, and F for two.",
 "ideas": [
  "So what's the key fact? Take a sample of n from a normal population. Then n minus one, times S squared, over sigma squared, follows a chi-squared distribution with n minus one degrees of freedom. Have a look at the curve: it's skewed to the right, and never negative, because variances can't be negative. This only works if the population is normal, so say so.",
  "To test a claim that sigma squared equals some value, put that value into the formula: n minus one, times s squared, over the claimed variance. Then compare with the chi-squared critical values for n minus one degrees of freedom. If you're testing for an increase, use the upper tail. For a decrease, the lower tail. And for a two-tailed test, split the significance level, half in each tail.",
  "Now the confidence interval for sigma squared. Divide n minus one, times s squared, by the upper chi-squared value, and then by the lower one. Here's the surprising part. Dividing by the bigger number gives the lower limit, so the order flips. And because the chi-squared curve is lopsided, the interval isn't symmetric about s squared. That's fine, and it's expected.",
  "To compare two variances, divide one sample variance by the other. If the population variances are equal, that ratio follows an F distribution. The degrees of freedom are n one minus one on top, and n two minus one underneath, in that order. Put the larger sample variance on top, so the ratio is bigger than one. And remember the conditions: independent samples, from normal populations.",
  "So which critical value do you use? Because the larger variance is on top, you only ever need upper critical values. For a one-tailed test, use the full significance level. But for a two-tailed test, the significance level is split, so use half of it. A ten percent two-tailed test uses the upper five percent point. That's the step most people miss."
 ],
 "examples": [
  {
   "q": "A sample of $10$ from a normal population has $s^2 = 6.4$. Test $H_0: \\sigma^2 = 4$ against $H_1: \\sigma^2 > 4$ at $5\\%$, given that the upper $5\\%$ point of $\\chi^2_9$ is $16.919$.",
   "steps": [
    "\\dfrac{(n - 1)s^2}{\\sigma^2} = \\dfrac{9 \\times 6.4}{4} = 14.4",
    "14.4 < 16.919",
    "\\text{Do not reject } H_0: \\text{ no evidence that the variance has increased}"
   ],
   "a": "\\text{not significant}"
  },
  {
   "q": "Find a $95\\%$ confidence interval for $\\sigma^2$, with $n = 10$ and $s^2 = 6.4$, given the $\\chi^2_9$ points $2.700$ and $19.023$.",
   "steps": [
    "(n - 1)s^2 = 57.6",
    "\\left(\\dfrac{57.6}{19.023},\\ \\dfrac{57.6}{2.700}\\right) = (3.03,\\ 21.3)"
   ],
   "a": "(3.03,\\ 21.3)"
  },
  {
   "q": "Samples of $8$ and $11$ have $s_1^2 = 12.5$ and $s_2^2 = 5$. Find the $F$ statistic and its degrees of freedom.",
   "steps": [
    "F = \\dfrac{12.5}{5} = 2.5",
    "\\nu_1 = 7,\\quad \\nu_2 = 10"
   ],
   "a": "F = 2.5,\\ F_{7,10}"
  },
  {
   "q": "Samples of $8$ and $11$ from normal populations have $s_1^2 = 12.5$ and $s_2^2 = 5$. Test, at the $10\\%$ level, whether the population variances differ, given that the upper $5\\%$ point of $F_{7,10}$ is $3.14$.",
   "steps": [
    "H_0: \\sigma_1^2 = \\sigma_2^2,\\quad H_1: \\sigma_1^2 \\ne \\sigma_2^2",
    "F = \\dfrac{12.5}{5} = 2.5 \\text{, with } F_{7,10}",
    "\\text{Two-tailed at } 10\\% \\text{: compare with the upper } 5\\% \\text{ point, } 3.14",
    "2.5 < 3.14: \\text{ do not reject } H_0 \\text{; no evidence that the variances differ}"
   ],
   "a": "\\text{do not reject } H_0",
   "say": [
    "The null hypothesis is equal variances, and the alternative is that they differ, so it's two-tailed.",
    "Put the larger variance on top: twelve point five over five is two point five, with seven and ten degrees of freedom.",
    "Ten percent two-tailed means five percent in the upper tail, so the critical value is three point one four.",
    "Two point five is below that, so there's no evidence that the variances differ."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each (js/vx/build.js plays them in order). */
(function () {
  var C9 = '0.0037995*x^3.5*exp(-x/2)', C4 = '0.25*x*exp(-x/2)', C11 = '0.00042216*x^4.5*exp(-x/2)', C14 = '0.0000108507*x^6*exp(-x/2)';
  var F79 = '54.1009*x^2.5*(1 + 7*x/9)^(-8)', F810 = '114.688*x^3*(1 + 0.8*x)^(-9)';
  var C10 = '0.00130208*x^4*exp(-x/2)', F87 = '160.09*x^3*(1 + 8*x/7)^(-7.5)', F97 = '403.96*x^3.5*(1 + 9*x/7)^(-8)', F612 = '21*x^2*(1 + 0.5*x)^(-9)';

  EL.lec.specs['fs2-hyp'].video = { asks: 2, scenes: [

    { part: 'How a sample variance behaves', k: [0], layout: 'split', figure: {view: [0, 26, 0, 0.2], axes: true}, beats: [
      { say: "So today, we're going to test claims about spread, not just about averages. And by the end, you'll be able to test a variance, find a confidence interval for it, and compare the variances of two populations.",
        do: [{title: 'Tests for variances'}, {draw: [{id: 'n1', fn: '0.17*exp(-((x-13)/1.4)^2/2)', domain: [0, 26], color: 'green', label: 'small spread', labelAt: 15}, {id: 'n2', fn: '0.06*exp(-((x-13)/4)^2/2)', domain: [0, 26], color: 'pink'}, {id: 'n2l', label: [21, 0.03], text: 'big spread', color: 'pink'}, {id: 'nm', seg: [[13, 0], [13, 0.19]], color: 'muted', dashed: true, label: 'same mean', anchor: 'e', labelAt: 1}]}] },
      { say: "Picture a factory making bolts. If the average length is right but the lengths vary too much, half of them won't fit the nuts. Often the spread matters more than the mean. So how do we test a claim about a variance?",
        do: [{text: 'The mean can be right and the spread still wrong.', tone: 'accent'}, {draw: [{id: 'tl1', seg: [[10, 0], [10, 0.12]], color: 'yellow', dashed: true}, {id: 'tl2', seg: [[16, 0], [16, 0.12]], color: 'yellow', dashed: true}, {id: 'tlb', label: [13, 0.13], text: 'fits the nut', color: 'yellow', anchor: 'n'}]}, {draw: [{id: 'sh1', shade: {fn: '0.06*exp(-((x-13)/4)^2/2)', to2: '0', from: 0, to: 10}, color: 'pink'}, {id: 'sh2', shade: {fn: '0.06*exp(-((x-13)/4)^2/2)', to2: '0', from: 16, to: 26}, color: 'pink'}, {id: 'shl', label: [22.5, 0.05], text: "won't fit", color: 'pink'}], at: 3}] },
      { say: "We need to know how the sample variance, S squared, behaves from sample to sample. Take a sample of ten from a normal population, and S squared comes out different every time.",
        do: [{text: 'Each sample gives a different $s^2$.', tone: 'muted'}, {fade: 'n1'}, {fade: 'n2'}, {fade: 'n2l'}, {fade: 'nm'}, {fade: 'tl1'}, {fade: 'tl2'}, {fade: 'tlb'}, {fade: 'sh1'}, {fade: 'sh2'}, {fade: 'shl'},
          {draw: {id: 'd1', point: [6.4, 0.006], color: 'muted'}, at: 1}, {draw: {id: 'd2', point: [11.3, 0.006], color: 'muted'}, at: 2}, {draw: {id: 'd3', point: [7.9, 0.006], color: 'muted'}, at: 3}, {draw: {id: 'd4', point: [14.1, 0.006], color: 'muted'}, at: 4}, {draw: {id: 'd5', point: [5.2, 0.006], color: 'muted'}, at: 5},
          {draw: {id: 'dl', label: [13, 0.06], text: 'one value from each sample', color: 'muted'}, at: 5.5}] },
      { say: "Here's the key fact. For a normal population, n minus one, times S squared, over sigma squared, has a chi squared distribution with n minus one degrees of freedom.",
        t: "For a normal population, $\\dfrac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}$.",
        do: [{math: '\\dfrac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}', id: 'k'}, {box: 'k'}, {draw: {id: 'c9', fn: C9, domain: [0, 26], color: 'yellow', label: '$\\chi^2_9$'}}, {fade: 'dl'}], pause: 1.4 },
      { say: "So where does chi squared come from? If you square a standard normal and add up nu of them, you get chi squared with nu degrees of freedom.",
        t: "A sum of $\\nu$ squared independent standard normals is $\\chi^2_\\nu$.",
        do: [{math: 'Z_1^2 + Z_2^2 + \\dots + Z_\\nu^2 \\sim \\chi^2_\\nu', id: 'z'}, {draw: [{id: 'p1', rect: [[0.3, 0.15], 2.1, 0.012], fill: true, color: 'blue'}, {id: 'p2', rect: [[2.4, 0.15], 0.6, 0.012], fill: true, color: 'green'}, {id: 'p3', seg: [[3.2, 0.156], [5.6, 0.156]], color: 'muted', dashed: true}, {id: 'p4', rect: [[5.8, 0.15], 2.6, 0.012], fill: true, color: 'pink'},
            {id: 'q1', label: [1.35, 0.175], text: '$Z_1^2$', color: 'blue'}, {id: 'q2', label: [2.9, 0.19], text: '$Z_2^2$', color: 'green'}, {id: 'q4', label: [7.1, 0.175], text: '$Z_\\nu^2$', color: 'pink'}]},
          {draw: {id: 'pv', vector: [[8.4, 0.145], [8.4, 0.008]], color: 'yellow', label: 'the sum', anchor: 'e', labelAt: 0.5}, at: 3}] },
      { say: "And n minus one times S squared, over sigma squared, is the sum of the squared deviations from the mean, each divided by sigma squared. That's a sum of squares of standardised values.",
        t: "$\\dfrac{(n - 1)S^2}{\\sigma^2} = \\sum\\left(\\dfrac{X_i - \\bar X}{\\sigma}\\right)^2$.",
        do: [{math: '\\dfrac{(n - 1)S^2}{\\sigma^2} = \\sum \\left(\\dfrac{X_i - \\bar X}{\\sigma}\\right)^2', id: 'd'}, {fade: 'q1'}, {fade: 'q2'}, {fade: 'q4'}, {draw: {id: 'pl', label: [15, 0.17], text: 'each piece $\\left(\\dfrac{X_i - \\bar X}{\\sigma}\\right)^2$', color: 'muted'}}] },
      { say: "So why n minus one, and not n? Because the deviations from x bar always add up to nought. Once you know n minus one of them, the last one is fixed. Only n minus one are free.",
        do: [{text: 'The deviations add to $0$: only $n - 1$ are free.', tone: 'accent'}, {fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {fade: 'p4'}, {fade: 'pv'}, {fade: 'pl'},
          {draw: [{id: 'xb', seg: [[19.5, 0.11], [19.5, 0.185]], color: 'yellow'}, {id: 'xbl', label: [19.5, 0.19], text: '$\\bar x$', color: 'yellow', anchor: 'n'}, {id: 'v1', vector: [[19.5, 0.175], [16.5, 0.175]], color: 'green'}, {id: 'v2', vector: [[19.5, 0.158], [18.5, 0.158]], color: 'green'}, {id: 'v3', vector: [[19.5, 0.141], [21, 0.141]], color: 'green'}]},
          {draw: [{id: 'v4', vector: [[19.5, 0.124], [22, 0.124]], color: 'pink'}, {id: 'v4l', label: [22.3, 0.124], text: 'fixed', color: 'pink', anchor: 'e'}], at: 6}], pause: 1.2 },
      { say: "The chi squared distribution only takes positive values, it's skewed to the right, and its mean is its degrees of freedom. With nine degrees of freedom, the mean is nine, and the skew puts the peak a little to the left of it, at seven.",
        do: [{clear: 'board'}, {list: ['positive values only', 'skewed to the right', 'mean $= \\nu$']}, {fade: 'xb'}, {fade: 'xbl'}, {fade: 'v1'}, {fade: 'v2'}, {fade: 'v3'}, {fade: 'v4'}, {fade: 'v4l'},
          {draw: {id: 'sk', vector: [[12, 0.03], [22, 0.03]], color: 'blue', label: 'long right tail', anchor: 'n'}, at: 3}, {draw: [{id: 'mn', seg: [[9, 0], [9, 0.0923]], color: 'green', dashed: true}, {id: 'mnl', label: [9.4, 0.1], text: 'mean 9', color: 'green', anchor: 'e'}], at: 7}, {draw: [{id: 'pk', seg: [[7, 0], [7, 0.104]], color: 'yellow', dashed: true}, {id: 'pkl', label: [6.6, 0.112], text: 'peak 7', color: 'yellow', anchor: 'w'}], at: 9.5}] },
      { say: "Tables give its critical values. For nine degrees of freedom, the upper five percent point is sixteen point nine one nine, and the lower five percent point is three point three two five.",
        t: "$\\chi^2_9$: upper 5% point $16.919$, lower 5% point $3.325$.",
        do: [{draw: [{id: 'up', shade: {fn: C9, to2: '0', from: 16.919, to: 26}, color: 'pink'}, {id: 'lo', shade: {fn: C9, to2: '0', from: 0, to: 3.325}, color: 'pink'}, {id: 'u1', point: [16.919, 0], label: '$16.919$', color: 'pink'}, {id: 'l1', point: [3.325, 0], label: '$3.325$', color: 'pink'}]},
          {math: '\\chi^2_9:\\ \\ 3.325 \\ \\text{and}\\ 16.919', id: 'tb'}, {fade: 'sk'}, {fade: 'mnl'}, {fade: 'pk'}, {fade: 'pkl'}] },
      { say: "Each shaded tail holds five percent of the probability. Notice they're not the same distance from the middle. The distribution isn't symmetric.",
        do: [{text: 'The tails are not symmetric.', tone: 'muted'}, {draw: [{id: 'f1', label: [21, 0.03], text: '$5\\%$', color: 'pink'}, {id: 'f2', label: [1.4, 0.05], text: '$5\\%$', color: 'pink'}]}, {draw: [{id: 'g1', vector: [[9, 0.14], [3.325, 0.14]], color: 'pink', label: '$5.68$', anchor: 'n'}, {id: 'g2', vector: [[9, 0.14], [16.919, 0.14]], color: 'pink', label: '$7.92$', anchor: 'n'}], at: 2.5}] },
      { say: "Your turn. Use tables to find the upper and lower two point five percent points of chi squared with nine degrees of freedom.",
        t: "Your turn: the upper and lower 2.5% points of $\\chi^2_9$.",
        do: [{clear: 'board'}, {try: 'Pause the video and try: find the upper and lower $2.5\\%$ points of $\\chi^2_9$ from tables.', seconds: 20}, {fade: 'up'}, {fade: 'lo'}, {fade: 'f1'}, {fade: 'f2'}, {fade: 'g1'}, {fade: 'g2'}, {fade: 'mn'}] },
      { say: "The upper two point five percent point is nineteen point nought two three, and the lower one is two point seven nought nought. Both further out than the five percent points, as they should be.",
        t: "Upper $19.023$, lower $2.700$.",
        do: [{answer: '$2.700$ and $19.023$'}, {draw: [{shade: {fn: C9, to2: '0', from: 19.023, to: 26}, color: 'yellow'}, {shade: {fn: C9, to2: '0', from: 0, to: 2.7}, color: 'yellow'}, {seg: [[19.023, 0], [19.023, 0.07]], color: 'yellow', dashed: true, label: '$19.023$', anchor: 'n', labelAt: 1}, {seg: [[2.7, 0], [2.7, 0.07]], color: 'yellow', dashed: true, label: '$2.700$', anchor: 'n', labelAt: 1}]}], pause: 1.4 },
      { say: "The classic slip is using n degrees of freedom. With a sample of ten, it's chi squared nine, not chi squared ten.",
        do: [{title: 'Watch out'}, {math: 'n = 10:\\ \\chi^2_{10}', id: 'x'}, {strike: 'x'}, {math: 'n = 10:\\ \\chi^2_{9}', id: 'xr'}, {clear: 'figure'}, {draw: [{fn: C9, domain: [0, 26], color: 'green'}, {fn: C10, domain: [0, 26], color: 'pink', dashed: true}, {label: [5.5, 0.11], text: '$\\chi^2_9$', color: 'green', anchor: 'w'}, {label: [13.5, 0.085], text: '$\\chi^2_{10}$', color: 'pink', anchor: 'e'}]}] },
      { say: "So: for a normal population, n minus one times S squared over sigma squared follows chi squared with n minus one degrees of freedom.",
        do: [{math: '\\dfrac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}', id: 'tk'}, {box: 'tk'}, {draw: {id: 'c9', fn: C9, domain: [0, 26], color: 'yellow', label: '$\\chi^2_9$'}}], pause: 1.6 }
    ] },

    { part: 'Testing a variance', k: [1], layout: 'split', figure: {view: [0, 32, 0, 0.12], axes: true}, beats: [
      { say: "Now let's use it. A machine fills bags of flour, and the variance of the masses should be four grams squared. A sample of twelve bags has s squared equal to seven point one. Is the variance now bigger? Test at the five percent level.",
        t: "$\\sigma^2$ should be $4$. A sample of $12$ has $s^2 = 7.1$. Test at 5% whether $\\sigma^2 > 4$.",
        do: [{title: 'A test for a variance'}, {text: '$n = 12$, $s^2 = 7.1$. Is $\\sigma^2 > 4$? 5% level.', id: 'q'}, {draw: [{id: 'ta', rect: [[0.5, 0.095], 8, 0.006], fill: true, color: 'blue'}, {id: 'tal', label: [8.8, 0.098], text: '$\\sigma^2 = 4$ claimed', color: 'blue', anchor: 'e'}]}, {draw: [{id: 'tb', rect: [[0.5, 0.078], 14.2, 0.006], fill: true, color: 'pink'}, {id: 'tbl', label: [15, 0.081], text: '$s^2 = 7.1$', color: 'pink', anchor: 'e'}], at: 6}] },
      { say: "Hypotheses first. H nought: sigma squared equals four. H one: sigma squared is greater than four.",
        t: "$H_0: \\sigma^2 = 4$, $H_1: \\sigma^2 > 4$.",
        do: [{math: 'H_0: \\sigma^2 = 4,\\quad H_1: \\sigma^2 > 4', id: 'h'}, {draw: {id: 'hv', vector: [[8.5, 0.11], [14.5, 0.11]], color: 'yellow', label: '$H_1$: bigger', anchor: 'e', labelAt: 1}, at: 2}] },
      { say: "If H nought is true, eleven times S squared over four follows chi squared with eleven degrees of freedom. So that's our test statistic.",
        t: "Under $H_0$: $\\frac{11S^2}{4} \\sim \\chi^2_{11}$.",
        do: [{math: '\\dfrac{11 \\times 7.1}{4} = 19.525', id: 's'}, {draw: {id: 'c', fn: C11, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{11}$'}}, {fade: 'ta'}, {fade: 'tal'}, {fade: 'tb'}, {fade: 'tbl'}, {fade: 'hv'}] },
      { say: "Why does a big value count against H nought? If the real variance is bigger than four, s squared tends to be bigger, and so does the statistic. So the critical region is in the upper tail.",
        do: [{text: 'Bigger $\\sigma^2$ pushes the statistic up: upper tail.', tone: 'muted'}, {draw: {id: 'pu', vector: [[12, 0.06], [24, 0.06]], color: 'pink', label: 'bigger $\\sigma^2$', anchor: 'n'}}] },
      { say: "The upper five percent point of chi squared eleven is nineteen point six seven five.",
        t: "Upper 5% point of $\\chi^2_{11}$: $19.675$.",
        do: [{math: '\\chi^2_{11}(5\\%) = 19.675', id: 'cv'}, {draw: [{id: 'cr', shade: {fn: C11, to2: '0', from: 19.675, to: 32}, color: 'pink'}, {id: 'cvp', point: [19.675, 0], label: '$19.675$', anchor: 'sw', color: 'pink'}]}, {fade: 'pu'}, {draw: {id: 'p5', label: [28, 0.04], text: '$5\\%$', color: 'pink'}}] },
      { say: "Nineteen point five two five is just below it. So the statistic is not in the critical region.",
        t: "$19.525 < 19.675$: not in the critical region.",
        do: [{draw: {id: 'sp', point: [19.525, 0.03], label: '$19.525$', anchor: 'se', color: 'green'}}, {math: '19.525 < 19.675', id: 'cmp'}] },
      { say: "Conclusion, in context. Do not reject H nought: there's insufficient evidence at the five percent level that the variance of the masses has increased. Close, but not over the line.",
        do: [{text: 'Insufficient evidence that the variance has increased.', id: 'c1', tone: 'good'}, {box: 'c1'}, {highlight: 'sp'}], pause: 1.4 },
      { say: "And one assumption to state: the masses are normally distributed. The chi squared result depends on it.",
        do: [{text: 'Assumption: the population is normal.', tone: 'muted'}, {draw: [{id: 'nb', fn: '0.075+0.03*exp(-((x-27)/1)^2/2)', domain: [24, 30], color: 'green'}, {id: 'nbl', label: [27, 0.068], text: 'masses normal', color: 'green', anchor: 's'}]}] },
      { say: "For a two tailed test, H one is sigma squared not equal to the value, and you put half the significance level in each tail. Small values count against H nought too.",
        t: "Two-tailed: $H_1: \\sigma^2 \\ne \\sigma_0^2$, half the level in each tail.",
        do: [{clear: 'board'}, {text: 'Two-tailed: half the level in each tail.', id: 'two', tone: 'accent'}, {box: 'two'}, {clear: 'figure'}, {draw: [{id: 'c14', fn: C14, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{14}$'}, {id: 'l2', shade: {fn: C14, to2: '0', from: 0, to: 5.629}, color: 'pink'}, {id: 'u2', shade: {fn: C14, to2: '0', from: 26.119, to: 32}, color: 'pink'}]}, {draw: [{label: [3, 0.045], text: '$2.5\\%$', color: 'pink'}, {label: [29, 0.02], text: '$2.5\\%$', color: 'pink'}, {point: [5.629, 0], label: '$5.629$', color: 'pink', anchor: 'ne'}, {point: [26.119, 0], label: '$26.119$', color: 'pink', anchor: 'n'}], at: 2}] },
      { say: "Your turn. A sample of fifteen has s squared equal to nought point seven. Test at the five percent level whether the population variance differs from two. The lower and upper two point five percent points of chi squared fourteen are five point six two nine and twenty-six point one one nine.",
        t: "Your turn: $n = 15$, $s^2 = 0.7$. Test $H_0: \\sigma^2 = 2$ against $H_1: \\sigma^2 \\ne 2$ at 5%. ($\\chi^2_{14}$: $5.629$, $26.119$.)",
        do: [{try: 'Pause the video and try: $n = 15$, $s^2 = 0.7$. Test $\\sigma^2 = 2$ against $\\sigma^2 \\ne 2$ at $5\\%$. ($\\chi^2_{14}$: $5.629$ and $26.119$.)', seconds: 40}] },
      { say: "The statistic is fourteen times nought point seven over two, which is four point nine. That's below five point six two nine, in the lower tail. Reject H nought: there's evidence the variance has changed. In fact, it looks smaller.",
        t: "$\\frac{14 \\times 0.7}{2} = 4.9 < 5.629$: reject $H_0$.",
        do: [{answer: '$4.9 < 5.629$: reject $H_0$; the variance has changed'}, {draw: {id: 'sp2', point: [4.9, 0.01], label: '$4.9$', color: 'green', anchor: 'nw'}}], pause: 1.4 },
      { say: "Watch out when a question gives the standard deviation. If s is two point six, then s squared is six point seven six. Put the variance into the statistic, never the standard deviation.",
        do: [{title: 'Watch out'}, {math: '\\dfrac{(n - 1)\\,s}{\\sigma_0^2}', id: 'x'}, {strike: 'x'}, {math: '\\dfrac{(n - 1)\\,s^2}{\\sigma_0^2}', id: 'xr'}, {clear: 'figure'}, {draw: [{rect: [[0.5, 0.08], 7.8, 0.008], fill: true, color: 'pink'}, {label: [8.6, 0.084], text: '$s = 2.6$', color: 'pink', anchor: 'e'}]}, {draw: [{rect: [[0.5, 0.05], 20.28, 0.008], fill: true, color: 'green'}, {label: [21.1, 0.054], text: '$s^2 = 6.76$', color: 'green', anchor: 'e'}], at: 2.5}] },
      { say: "So: to test a variance, work out n minus one times s squared over the claimed variance, and compare it with chi squared n minus one, splitting the level between both tails if the test is two tailed.",
        do: [{text: 'Statistic $\\dfrac{(n - 1)s^2}{\\sigma_0^2}$ against $\\chi^2_{n-1}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{fn: C11, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{n-1}$'}, {shade: {fn: C11, to2: '0', from: 21.92, to: 32}, color: 'pink'}, {shade: {fn: C11, to2: '0', from: 0, to: 3.816}, color: 'pink'}]}], pause: 1.6 }
    ] },

    { part: 'A confidence interval for a variance', k: [2], layout: 'split', figure: {view: [0, 32, 0, 0.12], axes: true}, beats: [
      { say: "A test answers yes or no. But often we want a range of believable values for the variance. So how do we build a confidence interval for sigma squared?",
        do: [{title: 'An interval for $\\sigma^2$'}, {draw: [{id: 'pre', seg: [[3.56, 0.05], [20.47, 0.05]], color: 'blue', dashed: true}, {id: 'prel', label: [12, 0.06], text: 'believable values of $\\sigma^2$', color: 'blue', anchor: 'n'}]}] },
      { say: "Start from the distribution. With ninety-five percent probability, the statistic lands between the lower and upper two point five percent points of chi squared.",
        t: "$P\\left(\\chi^2_{\\text{lower}} < \\frac{(n - 1)S^2}{\\sigma^2} < \\chi^2_{\\text{upper}}\\right) = 0.95$.",
        do: [{math: '\\chi^2_{\\text{lower}} < \\dfrac{(n - 1)S^2}{\\sigma^2} < \\chi^2_{\\text{upper}}', id: 'p'},
          {draw: [{id: 'c', fn: C11, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{11}$'}, {id: 'mid', shade: {fn: C11, to2: '0', from: 3.816, to: 21.920}, color: 'blue'}, {id: 'a', point: [3.816, 0], label: '$3.816$', color: 'pink'}, {id: 'b', point: [21.920, 0], label: '$21.920$', color: 'pink'}]}, {fade: 'pre'}, {fade: 'prel'}, {draw: {id: 'm95', label: [11, 0.025], text: '$95\\%$', color: 'white'}, at: 2}] },
      { say: "Now solve for sigma squared. Turning a fraction upside down flips the inequalities. So sigma squared lies between n minus one s squared over the upper value, and n minus one s squared over the lower value.",
        t: "Inverting flips the inequalities.",
        do: [{math: '\\dfrac{(n - 1)s^2}{\\chi^2_{\\text{upper}}} < \\sigma^2 < \\dfrac{(n - 1)s^2}{\\chi^2_{\\text{lower}}}', id: 'ci'}, {box: 'ci'}, {fade: 'm95'}, {draw: [{id: 'sl', seg: [[0.3, 0.105], [31.7, 0.105]], color: 'muted'}, {id: 'sll', label: [31, 0.099], text: '$\\sigma^2$', color: 'muted', anchor: 's'}]}], pause: 1.4 },
      { say: "So the big critical value gives the lower limit, and the small one gives the upper limit. That's the bit people trip on.",
        do: [{text: 'Upper $\\chi^2$ gives the lower limit, and the other way round.', tone: 'accent'}, {draw: {id: 'x1', vector: [[21.92, 0.004], [3.56, 0.103]], color: 'pink'}}, {draw: {id: 'x2', vector: [[3.816, 0.004], [20.47, 0.103]], color: 'green'}, at: 2.5}] },
      { say: "Back to the flour. Twelve bags, s squared seven point one. For ninety-five percent, use eleven degrees of freedom: three point eight one six and twenty-one point nine two.",
        t: "$n = 12$, $s^2 = 7.1$; $\\chi^2_{11}$: $3.816$ and $21.920$.",
        do: [{clear: 'board'}, {text: '$n = 12$, $s^2 = 7.1$, 95%', id: 'q'}, {math: '(n - 1)s^2 = 11 \\times 7.1 = 78.1', id: 'e1'}, {highlight: 'a'}, {highlight: 'b'}] },
      { say: "The lower limit is seventy-eight point one over twenty-one point nine two, which is three point five six. The upper limit is seventy-eight point one over three point eight one six, which is twenty point five.",
        t: "$\\frac{78.1}{21.920} = 3.56$ and $\\frac{78.1}{3.816} = 20.5$.",
        do: [{math: '\\left(\\dfrac{78.1}{21.920},\\ \\dfrac{78.1}{3.816}\\right) = (3.56,\\ 20.5)', id: 'e2'}, {box: 'e2'}, {draw: [{id: 'iv', seg: [[3.56, 0.105], [20.47, 0.105]], color: 'yellow'}, {id: 'ivl', label: [3.56, 0.108], text: '$3.56$', color: 'yellow', anchor: 'n'}]}, {draw: {id: 'ivu', label: [20.47, 0.108], text: '$20.5$', color: 'yellow', anchor: 'n'}, at: 5}], pause: 1.4 },
      { say: "Look how lopsided it is. s squared is seven point one, but the interval reaches much further above it than below. That's the skew of chi squared, carried over.",
        do: [{text: 'Not symmetric about $s^2 = 7.1$.', tone: 'muted'}, {fade: 'c'}, {fade: 'mid'}, {fade: 'a'}, {fade: 'b'}, {fade: 'x1'}, {fade: 'x2'},
          {draw: [{id: 's71', point: [7.1, 0.105], color: 'white', label: '$7.1$', anchor: 's'}, {id: 'lv', vector: [[7.1, 0.07], [3.56, 0.07]], color: 'pink', label: '$3.5$', anchor: 's'}, {id: 'rv', vector: [[7.1, 0.07], [20.47, 0.07]], color: 'green', label: '$13.4$', anchor: 's'}], at: 1}] },
      { say: "And notice: four is inside it. That matches the test, which didn't reject sigma squared equals four. A value inside a ninety-five percent interval would survive a two tailed test at five percent.",
        do: [{text: '$4$ is inside: a two-tailed 5% test would not reject $\\sigma^2 = 4$.', tone: 'good'}, {fade: 'lv'}, {fade: 'rv'}, {draw: [{id: 'p4', point: [4, 0.105], color: 'green'}, {id: 'p4l', label: [4, 0.09], text: '$4$', color: 'green', anchor: 's'}]}] },
      { say: "Want an interval for the standard deviation instead? Just take square roots of both ends: one point eight nine to four point five two grams.",
        t: "For $\\sigma$: $(\\sqrt{3.56}, \\sqrt{20.5}) = (1.89, 4.52)$.",
        do: [{math: '\\sigma: (1.89,\\ 4.52)', id: 'sd'}, {draw: [{seg: [[1.89, 0.04], [4.52, 0.04]], color: 'blue'}, {label: [5, 0.04], text: '$\\sigma$: $(1.89,\\ 4.52)$', color: 'blue', anchor: 'e'}]}] },
      { say: "Your turn. A sample of ten from a normal population has s squared equal to two point four. Find a ninety percent confidence interval for sigma squared. Chi squared nine has five percent points three point three two five and sixteen point nine one nine.",
        t: "Your turn: $n = 10$, $s^2 = 2.4$, 90%. ($\\chi^2_9$: $3.325$, $16.919$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n = 10$, $s^2 = 2.4$. Find a $90\\%$ confidence interval for $\\sigma^2$. ($\\chi^2_9$: $3.325$ and $16.919$.)', seconds: 35}, {draw: [{fn: C9, domain: [0, 32], color: 'yellow', label: '$\\chi^2_9$', labelAt: 12}, {shade: {fn: C9, to2: '0', from: 3.325, to: 16.919}, color: 'blue'}, {label: [9, 0.03], text: '$90\\%$', color: 'white'}, {point: [3.325, 0], color: 'pink', label: '$3.325$', anchor: 'n'}, {point: [16.919, 0], color: 'pink', label: '$16.919$', anchor: 'ne'}]}] },
      { say: "Nine times two point four is twenty-one point six. Twenty-one point six over sixteen point nine one nine is one point two eight, and over three point three two five it's six point five nought. So the interval is one point two eight to six point five nought.",
        t: "$\\left(\\frac{21.6}{16.919}, \\frac{21.6}{3.325}\\right) = (1.28, 6.50)$.",
        do: [{answer: '$(1.28,\\ 6.50)$'}, {draw: [{seg: [[0.3, 0.105], [31.7, 0.105]], color: 'muted'}, {label: [31, 0.099], text: '$\\sigma^2$', color: 'muted', anchor: 's'}, {vector: [[16.919, 0.004], [1.28, 0.103]], color: 'pink'}, {vector: [[3.325, 0.004], [6.5, 0.103]], color: 'green'}]}, {draw: [{seg: [[1.28, 0.105], [6.5, 0.105]], color: 'yellow'}, {label: [1.28, 0.108], text: '$1.28$', color: 'yellow', anchor: 'n'}, {label: [6.5, 0.108], text: '$6.50$', color: 'yellow', anchor: 'n'}], at: 3}], pause: 1.4 },
      { say: "The slip: dividing by the small value for the lower limit. That gives a lower limit bigger than the upper one, which is a sure sign something's flipped.",
        do: [{title: 'Watch out'}, {math: '\\left(\\dfrac{21.6}{3.325},\\ \\dfrac{21.6}{16.919}\\right)', id: 'x'}, {strike: 'x'}, {text: 'Divide by the larger value for the lower limit.', tone: 'good'}, {draw: {vector: [[6.5, 0.088], [1.28, 0.088]], color: 'pink', label: 'lower above upper?', anchor: 'e', labelAt: 0}}] },
      { say: "So: the interval for sigma squared runs from n minus one s squared over the upper chi squared value to n minus one s squared over the lower one, and it isn't symmetric.",
        do: [{math: '\\left(\\dfrac{(n - 1)s^2}{\\chi^2_{\\text{upper}}},\\ \\dfrac{(n - 1)s^2}{\\chi^2_{\\text{lower}}}\\right)', id: 'tk'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{seg: [[0.3, 0.06], [31.7, 0.06]], color: 'muted'}, {label: [31, 0.054], text: '$\\sigma^2$', color: 'muted', anchor: 's'}, {seg: [[3.56, 0.06], [20.47, 0.06]], color: 'yellow'}, {point: [7.1, 0.06], color: 'white', label: '$s^2$', anchor: 'n'}, {label: [12, 0.035], text: 'not symmetric about $s^2$', color: 'muted'}]}], pause: 1.6 }
    ] },

    { part: 'Comparing two variances', k: [3], layout: 'split', figure: {view: [0, 5.5, 0, 0.85], axes: true}, beats: [
      { say: "Two machines make the same part. Is one of them less consistent than the other? Now we're comparing two variances. So what should we look at?",
        do: [{title: 'Two variances'}, {draw: [{id: 'm1', fn: '0.7*exp(-((x-2.75)/0.3)^2/2)', domain: [0, 5.5], color: 'green', label: 'machine 1', labelAt: 3.2}, {id: 'm2', fn: '0.3*exp(-((x-2.75)/0.8)^2/2)', domain: [0, 5.5], color: 'pink'}, {id: 'm2l', label: [4, 0.13], text: 'machine 2', color: 'pink', anchor: 'e'}]}] },
      { say: "Look at their ratio, S one squared over S two squared. If the population variances are equal, the ratio should be near one. A ratio far above one suggests the top one is bigger.",
        t: "If $\\sigma_1^2 = \\sigma_2^2$, then $\\frac{S_1^2}{S_2^2}$ should be near $1$.",
        do: [{math: '\\dfrac{S_1^2}{S_2^2}', id: 'r'}, {fade: 'm1'}, {fade: 'm2'}, {fade: 'm2l'}, {draw: {id: 'one', seg: [[1, 0], [1, 0.8]], color: 'muted', dashed: true, label: 'ratio $1$', anchor: 'e', labelAt: 1}, at: 1}, {draw: {id: 'far', vector: [[1.2, 0.45], [4.2, 0.45]], color: 'pink', label: 'top one bigger', anchor: 'n'}, at: 5}] },
      { say: "Under H nought, sigma one squared equals sigma two squared, that ratio follows an F distribution, with n one minus one and n two minus one degrees of freedom. The samples must be independent, from normal populations.",
        t: "Under $H_0: \\sigma_1^2 = \\sigma_2^2$: $\\dfrac{S_1^2}{S_2^2} \\sim F_{n_1 - 1,\\, n_2 - 1}$.",
        do: [{math: '\\dfrac{S_1^2}{S_2^2} \\sim F_{n_1 - 1,\\ n_2 - 1}', id: 'f'}, {box: 'f'}, {draw: {id: 'F', fn: F79, domain: [0.01, 5.5], color: 'yellow', label: '$F_{7,9}$'}}, {fade: 'far'}], pause: 1.4 },
      { say: "Why F? Each S squared, scaled, is a chi squared over its degrees of freedom. When the sigmas are equal, they cancel in the ratio, and a ratio of two of those is exactly what the F distribution describes.",
        t: "$\\dfrac{S_1^2}{S_2^2} = \\dfrac{\\chi^2_{\\nu_1}/\\nu_1}{\\chi^2_{\\nu_2}/\\nu_2}$ when $\\sigma_1 = \\sigma_2$.",
        do: [{math: '\\dfrac{S_1^2}{S_2^2} = \\dfrac{\\chi^2_{\\nu_1}/\\nu_1}{\\chi^2_{\\nu_2}/\\nu_2}', id: 'w'}, {highlight: 'F'}, {draw: {id: 'fl', label: [3.8, 0.55], text: '$\\dfrac{\\chi^2_7/7}{\\chi^2_9/9}$', color: 'yellow'}, at: 2}] },
      { say: "It's positive and skewed right, with its hump near one. And here's the trick: always put the larger sample variance on top. Then the ratio is at least one, and you only ever need the upper tail, which is what the tables give.",
        do: [{text: 'Larger variance on top: only the upper tail is needed.', id: 't', tone: 'accent'}, {box: 't'}, {fade: 'fl'}, {draw: {id: 'ut', vector: [[1.1, 0.2], [4.8, 0.2]], color: 'blue', label: 'ratio at least $1$: upper tail', anchor: 'n'}, at: 4}] },
      { say: "Example. Machine one: a sample of eight with s squared seven point six. Machine two: a sample of ten with s squared one point nine. Test at five percent whether machine one is more variable.",
        t: "$n_1 = 8$, $s_1^2 = 7.6$; $n_2 = 10$, $s_2^2 = 1.9$. Test $H_1: \\sigma_1^2 > \\sigma_2^2$ at 5%.",
        do: [{clear: 'board'}, {text: '$n_1 = 8$, $s_1^2 = 7.6$; $\\ n_2 = 10$, $s_2^2 = 1.9$. 5% level.', id: 'q'}, {math: 'H_0: \\sigma_1^2 = \\sigma_2^2,\\quad H_1: \\sigma_1^2 > \\sigma_2^2', id: 'h'}, {fade: 'ut'}, {fade: 'one'}, {draw: [{id: 'r1', rect: [[0.2, 0.78], 3.8, 0.03], fill: true, color: 'green'}, {id: 'r1l', label: [4.1, 0.795], text: '$s_1^2 = 7.6$', color: 'green', anchor: 'e'}, {id: 'r2', rect: [[0.2, 0.735], 0.95, 0.03], fill: true, color: 'pink'}, {id: 'r2l', label: [1.25, 0.75], text: '$s_2^2 = 1.9$', color: 'pink', anchor: 'e'}]}] },
      { say: "The ratio is seven point six over one point nine, which is four.",
        t: "$F = \\frac{7.6}{1.9} = 4.0$.",
        do: [{math: 'F = \\dfrac{7.6}{1.9} = 4.0', id: 'e1'}, {draw: [{seg: [[1.15, 0.78], [1.15, 0.81]], color: 'white'}, {seg: [[2.1, 0.78], [2.1, 0.81]], color: 'white'}, {seg: [[3.05, 0.78], [3.05, 0.81]], color: 'white'}]}] },
      { say: "Degrees of freedom: the top sample first, seven, then the bottom, nine. The upper five percent point of F seven nine is three point two nine three.",
        t: "$F_{7,9}$ upper 5% point: $3.293$.",
        do: [{math: 'F_{7,9}(5\\%) = 3.293', id: 'e2'}, {draw: [{id: 'cr', shade: {fn: F79, to2: '0', from: 3.293, to: 5.5}, color: 'pink'}, {id: 'cv', point: [3.293, 0], label: '$3.293$', color: 'pink'}, {id: 'st', point: [4, 0.03], label: '$4$', color: 'green'}]}] },
      { say: "Four is bigger than three point two nine three, so it's in the critical region. Reject H nought: there's evidence that machine one's lengths vary more.",
        do: [{text: '$4.0 > 3.293$: reject $H_0$. Machine one is more variable.', id: 'c', tone: 'good'}, {box: 'c'}, {highlight: 'st'}], pause: 1.4 },
      { say: "Your turn. A sample of nine has s squared five point four, and an independent sample of eight has s squared one point five. Test at five percent whether the first population has the bigger variance. The upper five percent point of F eight seven is three point seven two six.",
        t: "Your turn: $n_1 = 9$, $s_1^2 = 5.4$; $n_2 = 8$, $s_2^2 = 1.5$; 5%. ($F_{8,7}$: $3.726$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n_1 = 9$, $s_1^2 = 5.4$; $n_2 = 8$, $s_2^2 = 1.5$. Test $\\sigma_1^2 > \\sigma_2^2$ at $5\\%$. ($F_{8,7}$: $3.726$.)', seconds: 30}, {draw: [{fn: F87, domain: [0.01, 5.5], color: 'yellow', label: '$F_{8,7}$', labelAt: 1.6}, {shade: {fn: F87, to2: '0', from: 3.726, to: 5.5}, color: 'pink'}, {seg: [[3.726, 0], [3.726, 0.3]], color: 'pink', dashed: true, label: '$3.726$', anchor: 'n', labelAt: 1}]}] },
      { say: "The ratio is five point four over one point five, three point six. That's below three point seven two six, so don't reject H nought. There's not enough evidence that the first variance is bigger.",
        t: "$\\frac{5.4}{1.5} = 3.6 < 3.726$: do not reject $H_0$.",
        do: [{answer: '$3.6 < 3.726$: do not reject $H_0$'}, {draw: {point: [3.6, 0], color: 'green', label: '$3.6$', anchor: 'nw'}}], pause: 1.4 },
      { say: "Watch the order of the degrees of freedom. It's the top sample's first. F nine seven and F seven nine are different distributions, with different critical values.",
        do: [{title: 'Watch out'}, {math: '\\dfrac{7.6}{1.9} \\ \\text{with}\\ F_{9,7}', id: 'x'}, {strike: 'x'}, {math: '\\dfrac{7.6}{1.9} \\ \\text{with}\\ F_{7,9}', id: 'xr'}, {clear: 'figure'}, {draw: [{fn: F79, domain: [0.01, 5.5], color: 'green', label: '$F_{7,9}$', labelAt: 1.5}, {fn: F97, domain: [0.01, 5.5], color: 'pink', dashed: true, label: '$F_{9,7}$', labelAt: 2.6}]}] },
      { say: "So: compare two variances with the ratio of the sample variances, larger on top, against F with the top sample's degrees of freedom first.",
        do: [{text: '$\\dfrac{s_1^2}{s_2^2}$, larger on top, against $F_{n_1 - 1,\\, n_2 - 1}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{fn: F79, domain: [0.01, 5.5], color: 'yellow', label: '$F_{n_1 - 1,\\, n_2 - 1}$', labelAt: 1.6}, {shade: {fn: F79, to2: '0', from: 3.293, to: 5.5}, color: 'pink'}]}], pause: 1.6 }
    ] },

    { part: 'One tail or two', k: [4], layout: 'split', figure: {view: [0, 5.5, 0, 0.85], axes: true}, beats: [
      { say: "So far, H one said which variance was bigger. But what if we only ask whether they're different? Then small ratios count against H nought too. So how do we handle the lower tail?",
        do: [{title: 'Two-tailed F tests'}, {draw: {id: 'F', fn: F810, domain: [0.01, 5.5], color: 'yellow', label: '$F_{8,10}$'}}] },
      { say: "Here's the neat bit. A ratio in the lower tail, with one variance on top, is the same as a ratio in the upper tail with the other one on top. Flipping the fraction moves you from one tail to the other.",
        do: [{text: 'Flip the ratio: the lower tail becomes the upper tail.', tone: 'muted'}, {draw: [{id: 'lw', point: [0.4, 0], color: 'pink', label: '$0.4$', anchor: 'n'}]}, {draw: [{id: 'fv', vector: [[0.4, 0.82], [2.5, 0.82]], color: 'yellow', label: 'flip: $\\tfrac{1}{0.4} = 2.5$', anchor: 's'}, {id: 'fd1', seg: [[0.4, 0], [0.4, 0.82]], color: 'pink', dashed: true}, {id: 'fd2', seg: [[2.5, 0], [2.5, 0.82]], color: 'green', dashed: true}, {id: 'hi', point: [2.5, 0], color: 'green', label: '$2.5$', anchor: 'n'}], at: 6}] },
      { say: "So if you always put the larger variance on top, you've already moved into the upper tail. For a two tailed test at ten percent, compare with the upper five percent point.",
        t: "Two-tailed at 10%: larger on top, compare with the upper 5% point.",
        do: [{list: ['One-tailed: upper point at the full level', 'Two-tailed: upper point at half the level']}, {draw: [{id: 'cr', shade: {fn: F810, to2: '0', from: 3.072, to: 5.5}, color: 'pink'}, {id: 'cv', point: [3.072, 0], label: '$3.072$', color: 'pink'}]}, {fade: 'lw'}, {fade: 'fv'}, {fade: 'fd1'}, {fade: 'fd2'}, {fade: 'hi'}, {draw: [{id: 'lt', shade: {fn: F810, to2: '0', from: 0.01, to: 0.2988}, color: 'pink'}, {id: 'tl', label: [4.2, 0.2], text: '$5\\%$ in each tail', color: 'pink'}], at: 3}] },
      { say: "That's the rule: a one tailed test uses the upper point at the full level, and a two tailed test uses the upper point at half the level.",
        do: [{text: 'Two-tailed at $\\alpha$: the upper $\\tfrac{\\alpha}{2}$ point.', id: 'rule', tone: 'accent'}, {box: 'rule'}, {highlight: 'cr'}], pause: 1.4 },
      { say: "Example. A sample of eleven has s squared nought point eight four, and an independent sample of nine has s squared two point three one. Test at the ten percent level whether the variances are different.",
        t: "$n_1 = 11$, $s_1^2 = 0.84$; $n_2 = 9$, $s_2^2 = 2.31$. Test $H_1: \\sigma_1^2 \\ne \\sigma_2^2$ at 10%.",
        do: [{clear: 'board'}, {text: '$n_1 = 11$, $s_1^2 = 0.84$; $\\ n_2 = 9$, $s_2^2 = 2.31$. 10%, two-tailed.', id: 'q'}, {math: 'H_0: \\sigma_1^2 = \\sigma_2^2,\\quad H_1: \\sigma_1^2 \\ne \\sigma_2^2', id: 'h'}, {fade: 'lt'}, {fade: 'tl'}, {draw: [{id: 'r1', rect: [[0.2, 0.8], 0.84, 0.025], fill: true, color: 'green'}, {id: 'r1l', label: [1.15, 0.812], text: '$s_1^2 = 0.84$', color: 'green', anchor: 'e'}, {id: 'r2', rect: [[0.2, 0.76], 2.31, 0.025], fill: true, color: 'pink'}, {id: 'r2l', label: [2.6, 0.772], text: '$s_2^2 = 2.31$', color: 'pink', anchor: 'e'}]}] },
      { say: "The larger variance is the second one, so it goes on top: two point three one over nought point eight four, which is two point seven five.",
        t: "$F = \\frac{2.31}{0.84} = 2.75$.",
        do: [{math: 'F = \\dfrac{2.31}{0.84} = 2.75', id: 'e1'}, {highlight: 'r2'}, {draw: [{seg: [[1.04, 0.76], [1.04, 0.785]], color: 'white'}, {seg: [[1.88, 0.76], [1.88, 0.785]], color: 'white'}], at: 2}] },
      { say: "The top sample has eight degrees of freedom, the bottom ten. For a two tailed ten percent test, we want the upper five percent point of F eight ten: three point nought seven two.",
        t: "$F_{8,10}$ upper 5% point: $3.072$.",
        do: [{math: 'F_{8,10}(5\\%) = 3.072', id: 'e2'}, {draw: {id: 'st', point: [2.75, 0.03], label: '$2.75$', color: 'green'}}] },
      { say: "Two point seven five is less than three point nought seven two. Do not reject H nought: no evidence at ten percent that the variances differ.",
        do: [{text: '$2.75 < 3.072$: do not reject $H_0$.', id: 'c', tone: 'good'}, {box: 'c'}, {highlight: 'st'}], pause: 1.4 },
      { say: "And that's useful later on. When a two sample t test assumes equal variances, this is the test that checks it.",
        do: [{text: 'This checks the equal-variance assumption for a two-sample $t$ test.', tone: 'muted'}, {clear: 'figure'}, {draw: [{fn: '0.5*exp(-((x-2)/0.5)^2/2)', domain: [0, 5.5], color: 'green'}, {fn: '0.5*exp(-((x-3.5)/0.5)^2/2)', domain: [0, 5.5], color: 'blue'}, {label: [2.75, 0.62], text: 'same spread?', color: 'yellow'}]}] },
      { say: "Your turn. A sample of seven has s squared twelve point five, and an independent sample of thirteen has s squared three point one. Test at the ten percent level whether the variances differ. The upper five percent point of F six twelve is two point nine nine six.",
        t: "Your turn: $n_1 = 7$, $s_1^2 = 12.5$; $n_2 = 13$, $s_2^2 = 3.1$; 10%, two-tailed. ($F_{6,12}$: $2.996$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n_1 = 7$, $s_1^2 = 12.5$; $n_2 = 13$, $s_2^2 = 3.1$. Test at $10\\%$ whether the variances differ. ($F_{6,12}$ upper $5\\%$: $2.996$.)', seconds: 30}, {draw: [{fn: F612, domain: [0.01, 5.5], color: 'yellow', label: '$F_{6,12}$', labelAt: 1.5}, {shade: {fn: F612, to2: '0', from: 2.996, to: 5.5}, color: 'pink'}, {seg: [[2.996, 0], [2.996, 0.3]], color: 'pink', dashed: true, label: '$2.996$', anchor: 'n', labelAt: 1}]}] },
      { say: "The ratio is twelve point five over three point one, about four point nought three. That's more than two point nine nine six, so reject H nought: there's evidence the variances are different.",
        t: "$\\frac{12.5}{3.1} = 4.03 > 2.996$: reject $H_0$.",
        do: [{answer: '$4.03 > 2.996$: reject $H_0$'}, {draw: {point: [4.03, 0], color: 'green', label: '$4.03$', anchor: 'n'}}], pause: 1.4 },
      { say: "The trap: using the upper ten percent point for a ten percent two tailed test. That's two point three eight for F eight ten, and it would make you reject far too easily.",
        do: [{title: 'Watch out'}, {text: 'Two-tailed 10%: use the upper 10% point.', id: 'x'}, {strike: 'x'}, {text: 'Two-tailed 10%: the upper 5% point.', tone: 'good'}, {clear: 'figure'}, {draw: [{fn: F810, domain: [0.01, 5.5], color: 'yellow', label: '$F_{8,10}$', labelAt: 1.5}, {seg: [[2.38, 0], [2.38, 0.35]], color: 'pink', dashed: true, label: '$2.38$, upper $10\\%$', anchor: 'n', labelAt: 1}, {shade: {fn: F810, to2: '0', from: 3.072, to: 5.5}, color: 'green'}, {seg: [[3.072, 0], [3.072, 0.2]], color: 'green', label: '$3.072$, upper $5\\%$', anchor: 'e', labelAt: 1}]}] },
      { say: "So: with the larger variance on top, a one tailed test uses the full level, and a two tailed test uses half the level, always in the upper tail.",
        do: [{text: 'Larger on top. One tail: full level. Two tails: half the level.', id: 'tk', tone: 'accent'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{fn: F810, domain: [0.01, 5.5], color: 'yellow'}, {shade: {fn: F810, to2: '0', from: 3.072, to: 5.5}, color: 'pink'}, {label: [4, 0.2], text: '$\\tfrac{\\alpha}{2}$ if two-tailed', color: 'pink'}]}], pause: 1.6 }
    ] }
  ] };
})();
