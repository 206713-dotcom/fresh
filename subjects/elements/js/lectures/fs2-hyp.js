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

  EL.lec.specs['fs2-hyp'].video = { asks: 2, scenes: [

    { part: 'How a sample variance behaves', k: [0], layout: 'split', figure: {view: [0, 26, 0, 0.2], axes: true}, beats: [
      { say: "So today, we're going to test claims about spread, not just about averages. And by the end, you'll be able to test a variance, find a confidence interval for it, and compare the variances of two populations.",
        do: [{title: 'Tests for variances'}] },
      { say: "Picture a factory making bolts. If the average length is right but the lengths vary too much, half of them won't fit the nuts. Often the spread matters more than the mean. So how do we test a claim about a variance?",
        do: [{text: 'The mean can be right and the spread still wrong.', tone: 'accent'}] },
      { say: "We need to know how the sample variance, S squared, behaves from sample to sample. Take a sample of ten from a normal population, and S squared comes out different every time.",
        do: [{text: 'Each sample gives a different $s^2$.', tone: 'muted'}] },
      { say: "Here's the key fact. For a normal population, n minus one, times S squared, over sigma squared, has a chi squared distribution with n minus one degrees of freedom.",
        t: "For a normal population, $\\dfrac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}$.",
        do: [{math: '\\dfrac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}', id: 'k'}, {box: 'k'}, {draw: {id: 'c9', fn: C9, domain: [0, 26], color: 'yellow', label: '$\\chi^2_9$'}}], pause: 1.4 },
      { say: "So where does chi squared come from? If you square a standard normal and add up nu of them, you get chi squared with nu degrees of freedom.",
        t: "A sum of $\\nu$ squared independent standard normals is $\\chi^2_\\nu$.",
        do: [{math: 'Z_1^2 + Z_2^2 + \\dots + Z_\\nu^2 \\sim \\chi^2_\\nu', id: 'z'}] },
      { say: "And n minus one times S squared, over sigma squared, is the sum of the squared deviations from the mean, each divided by sigma squared. That's a sum of squares of standardised values.",
        t: "$\\dfrac{(n - 1)S^2}{\\sigma^2} = \\sum\\left(\\dfrac{X_i - \\bar X}{\\sigma}\\right)^2$.",
        do: [{math: '\\dfrac{(n - 1)S^2}{\\sigma^2} = \\sum \\left(\\dfrac{X_i - \\bar X}{\\sigma}\\right)^2', id: 'd'}] },
      { say: "So why n minus one, and not n? Because the deviations from x bar always add up to nought. Once you know n minus one of them, the last one is fixed. Only n minus one are free.",
        do: [{text: 'The deviations add to $0$: only $n - 1$ are free.', tone: 'accent'}], pause: 1.2 },
      { say: "The chi squared distribution only takes positive values, it's skewed to the right, and its mean is its degrees of freedom. With nine degrees of freedom, the mean is nine, and the skew puts the peak a little to the left of it, at seven.",
        do: [{clear: 'board'}, {list: ['positive values only', 'skewed to the right', 'mean $= \\nu$']}, {draw: {id: 'c4', fn: C4, domain: [0, 26], color: 'blue', label: '$\\chi^2_4$'}}] },
      { say: "Tables give its critical values. For nine degrees of freedom, the upper five percent point is sixteen point nine one nine, and the lower five percent point is three point three two five.",
        t: "$\\chi^2_9$: upper 5% point $16.919$, lower 5% point $3.325$.",
        do: [{fade: 'c4'}, {draw: [{id: 'up', shade: {fn: C9, to2: '0', from: 16.919, to: 26}, color: 'pink'}, {id: 'lo', shade: {fn: C9, to2: '0', from: 0, to: 3.325}, color: 'pink'}, {id: 'u1', point: [16.919, 0], label: '$16.919$', color: 'pink'}, {id: 'l1', point: [3.325, 0], label: '$3.325$', color: 'pink'}]},
          {math: '\\chi^2_9:\\ \\ 3.325 \\ \\text{and}\\ 16.919', id: 'tb'}] },
      { say: "Each shaded tail holds five percent of the probability. Notice they're not the same distance from the middle. The distribution isn't symmetric.",
        do: [{text: 'The tails are not symmetric.', tone: 'muted'}] },
      { say: "Your turn. Use tables to find the upper and lower two point five percent points of chi squared with nine degrees of freedom.",
        t: "Your turn: the upper and lower 2.5% points of $\\chi^2_9$.",
        do: [{clear: 'board'}, {try: 'Pause the video and try: find the upper and lower $2.5\\%$ points of $\\chi^2_9$ from tables.', seconds: 20}] },
      { say: "The upper two point five percent point is nineteen point nought two three, and the lower one is two point seven nought nought. Both further out than the five percent points, as they should be.",
        t: "Upper $19.023$, lower $2.700$.",
        do: [{answer: '$2.700$ and $19.023$'}], pause: 1.4 },
      { say: "The classic slip is using n degrees of freedom. With a sample of ten, it's chi squared nine, not chi squared ten.",
        do: [{title: 'Watch out'}, {math: 'n = 10:\\ \\chi^2_{10}', id: 'x'}, {strike: 'x'}, {math: 'n = 10:\\ \\chi^2_{9}', id: 'xr'}] },
      { say: "So: for a normal population, n minus one times S squared over sigma squared follows chi squared with n minus one degrees of freedom.",
        do: [{math: '\\dfrac{(n - 1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Testing a variance', k: [1], layout: 'split', figure: {view: [0, 32, 0, 0.12], axes: true}, beats: [
      { say: "Now let's use it. A machine fills bags of flour, and the variance of the masses should be four grams squared. A sample of twelve bags has s squared equal to seven point one. Is the variance now bigger? Test at the five percent level.",
        t: "$\\sigma^2$ should be $4$. A sample of $12$ has $s^2 = 7.1$. Test at 5% whether $\\sigma^2 > 4$.",
        do: [{title: 'A test for a variance'}, {text: '$n = 12$, $s^2 = 7.1$. Is $\\sigma^2 > 4$? 5% level.', id: 'q'}] },
      { say: "Hypotheses first. H nought: sigma squared equals four. H one: sigma squared is greater than four.",
        t: "$H_0: \\sigma^2 = 4$, $H_1: \\sigma^2 > 4$.",
        do: [{math: 'H_0: \\sigma^2 = 4,\\quad H_1: \\sigma^2 > 4', id: 'h'}] },
      { say: "If H nought is true, eleven times S squared over four follows chi squared with eleven degrees of freedom. So that's our test statistic.",
        t: "Under $H_0$: $\\frac{11S^2}{4} \\sim \\chi^2_{11}$.",
        do: [{math: '\\dfrac{11 \\times 7.1}{4} = 19.525', id: 's'}, {draw: {id: 'c', fn: C11, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{11}$'}}] },
      { say: "Why does a big value count against H nought? If the real variance is bigger than four, s squared tends to be bigger, and so does the statistic. So the critical region is in the upper tail.",
        do: [{text: 'Bigger $\\sigma^2$ pushes the statistic up: upper tail.', tone: 'muted'}] },
      { say: "The upper five percent point of chi squared eleven is nineteen point six seven five.",
        t: "Upper 5% point of $\\chi^2_{11}$: $19.675$.",
        do: [{math: '\\chi^2_{11}(5\\%) = 19.675', id: 'cv'}, {draw: [{id: 'cr', shade: {fn: C11, to2: '0', from: 19.675, to: 32}, color: 'pink'}, {id: 'cvp', point: [19.675, 0], label: '$19.675$', anchor: 'sw', color: 'pink'}]}] },
      { say: "Nineteen point five two five is just below it. So the statistic is not in the critical region.",
        t: "$19.525 < 19.675$: not in the critical region.",
        do: [{draw: {id: 'sp', point: [19.525, 0.03], label: '$19.525$', anchor: 'se', color: 'green'}}, {math: '19.525 < 19.675', id: 'cmp'}] },
      { say: "Conclusion, in context. Do not reject H nought: there's insufficient evidence at the five percent level that the variance of the masses has increased. Close, but not over the line.",
        do: [{text: 'Insufficient evidence that the variance has increased.', id: 'c1', tone: 'good'}, {box: 'c1'}], pause: 1.4 },
      { say: "And one assumption to state: the masses are normally distributed. The chi squared result depends on it.",
        do: [{text: 'Assumption: the population is normal.', tone: 'muted'}] },
      { say: "For a two tailed test, H one is sigma squared not equal to the value, and you put half the significance level in each tail. Small values count against H nought too.",
        t: "Two-tailed: $H_1: \\sigma^2 \\ne \\sigma_0^2$, half the level in each tail.",
        do: [{clear: 'board'}, {text: 'Two-tailed: half the level in each tail.', id: 'two', tone: 'accent'}, {box: 'two'}, {clear: 'figure'}, {draw: [{id: 'c14', fn: C14, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{14}$'}, {id: 'l2', shade: {fn: C14, to2: '0', from: 0, to: 5.629}, color: 'pink'}, {id: 'u2', shade: {fn: C14, to2: '0', from: 26.119, to: 32}, color: 'pink'}]}] },
      { say: "Your turn. A sample of fifteen has s squared equal to nought point seven. Test at the five percent level whether the population variance differs from two. The lower and upper two point five percent points of chi squared fourteen are five point six two nine and twenty-six point one one nine.",
        t: "Your turn: $n = 15$, $s^2 = 0.7$. Test $H_0: \\sigma^2 = 2$ against $H_1: \\sigma^2 \\ne 2$ at 5%. ($\\chi^2_{14}$: $5.629$, $26.119$.)",
        do: [{try: 'Pause the video and try: $n = 15$, $s^2 = 0.7$. Test $\\sigma^2 = 2$ against $\\sigma^2 \\ne 2$ at $5\\%$. ($\\chi^2_{14}$: $5.629$ and $26.119$.)', seconds: 40}] },
      { say: "The statistic is fourteen times nought point seven over two, which is four point nine. That's below five point six two nine, in the lower tail. Reject H nought: there's evidence the variance has changed. In fact, it looks smaller.",
        t: "$\\frac{14 \\times 0.7}{2} = 4.9 < 5.629$: reject $H_0$.",
        do: [{answer: '$4.9 < 5.629$: reject $H_0$; the variance has changed'}, {draw: {id: 'sp2', point: [4.9, 0.01], label: '$4.9$', color: 'green'}}], pause: 1.4 },
      { say: "Watch out when a question gives the standard deviation. If s is two point six, then s squared is six point seven six. Put the variance into the statistic, never the standard deviation.",
        do: [{title: 'Watch out'}, {math: '\\dfrac{(n - 1)\\,s}{\\sigma_0^2}', id: 'x'}, {strike: 'x'}, {math: '\\dfrac{(n - 1)\\,s^2}{\\sigma_0^2}', id: 'xr'}] },
      { say: "So: to test a variance, work out n minus one times s squared over the claimed variance, and compare it with chi squared n minus one, splitting the level between both tails if the test is two tailed.",
        do: [{text: 'Statistic $\\dfrac{(n - 1)s^2}{\\sigma_0^2}$ against $\\chi^2_{n-1}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'A confidence interval for a variance', k: [2], layout: 'split', figure: {view: [0, 32, 0, 0.12], axes: true}, beats: [
      { say: "A test answers yes or no. But often we want a range of believable values for the variance. So how do we build a confidence interval for sigma squared?",
        do: [{title: 'An interval for $\\sigma^2$'}] },
      { say: "Start from the distribution. With ninety-five percent probability, the statistic lands between the lower and upper two point five percent points of chi squared.",
        t: "$P\\left(\\chi^2_{\\text{lower}} < \\frac{(n - 1)S^2}{\\sigma^2} < \\chi^2_{\\text{upper}}\\right) = 0.95$.",
        do: [{math: '\\chi^2_{\\text{lower}} < \\dfrac{(n - 1)S^2}{\\sigma^2} < \\chi^2_{\\text{upper}}', id: 'p'},
          {draw: [{id: 'c', fn: C11, domain: [0, 32], color: 'yellow', label: '$\\chi^2_{11}$'}, {id: 'mid', shade: {fn: C11, to2: '0', from: 3.816, to: 21.920}, color: 'blue'}, {id: 'a', point: [3.816, 0], label: '$3.816$', color: 'pink'}, {id: 'b', point: [21.920, 0], label: '$21.920$', color: 'pink'}]}] },
      { say: "Now solve for sigma squared. Turning a fraction upside down flips the inequalities. So sigma squared lies between n minus one s squared over the upper value, and n minus one s squared over the lower value.",
        t: "Inverting flips the inequalities.",
        do: [{math: '\\dfrac{(n - 1)s^2}{\\chi^2_{\\text{upper}}} < \\sigma^2 < \\dfrac{(n - 1)s^2}{\\chi^2_{\\text{lower}}}', id: 'ci'}, {box: 'ci'}], pause: 1.4 },
      { say: "So the big critical value gives the lower limit, and the small one gives the upper limit. That's the bit people trip on.",
        do: [{text: 'Upper $\\chi^2$ gives the lower limit, and the other way round.', tone: 'accent'}] },
      { say: "Back to the flour. Twelve bags, s squared seven point one. For ninety-five percent, use eleven degrees of freedom: three point eight one six and twenty-one point nine two.",
        t: "$n = 12$, $s^2 = 7.1$; $\\chi^2_{11}$: $3.816$ and $21.920$.",
        do: [{clear: 'board'}, {text: '$n = 12$, $s^2 = 7.1$, 95%', id: 'q'}, {math: '(n - 1)s^2 = 11 \\times 7.1 = 78.1', id: 'e1'}] },
      { say: "The lower limit is seventy-eight point one over twenty-one point nine two, which is three point five six. The upper limit is seventy-eight point one over three point eight one six, which is twenty point five.",
        t: "$\\frac{78.1}{21.920} = 3.56$ and $\\frac{78.1}{3.816} = 20.5$.",
        do: [{math: '\\left(\\dfrac{78.1}{21.920},\\ \\dfrac{78.1}{3.816}\\right) = (3.56,\\ 20.5)', id: 'e2'}, {box: 'e2'}], pause: 1.4 },
      { say: "Look how lopsided it is. s squared is seven point one, but the interval reaches much further above it than below. That's the skew of chi squared, carried over.",
        do: [{text: 'Not symmetric about $s^2 = 7.1$.', tone: 'muted'}] },
      { say: "And notice: four is inside it. That matches the test, which didn't reject sigma squared equals four. A value inside a ninety-five percent interval would survive a two tailed test at five percent.",
        do: [{text: '$4$ is inside: a two-tailed 5% test would not reject $\\sigma^2 = 4$.', tone: 'good'}] },
      { say: "Want an interval for the standard deviation instead? Just take square roots of both ends: one point eight nine to four point five two grams.",
        t: "For $\\sigma$: $(\\sqrt{3.56}, \\sqrt{20.5}) = (1.89, 4.52)$.",
        do: [{math: '\\sigma: (1.89,\\ 4.52)', id: 'sd'}] },
      { say: "Your turn. A sample of ten from a normal population has s squared equal to two point four. Find a ninety percent confidence interval for sigma squared. Chi squared nine has five percent points three point three two five and sixteen point nine one nine.",
        t: "Your turn: $n = 10$, $s^2 = 2.4$, 90%. ($\\chi^2_9$: $3.325$, $16.919$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n = 10$, $s^2 = 2.4$. Find a $90\\%$ confidence interval for $\\sigma^2$. ($\\chi^2_9$: $3.325$ and $16.919$.)', seconds: 35}] },
      { say: "Nine times two point four is twenty-one point six. Twenty-one point six over sixteen point nine one nine is one point two eight, and over three point three two five it's six point five nought. So the interval is one point two eight to six point five nought.",
        t: "$\\left(\\frac{21.6}{16.919}, \\frac{21.6}{3.325}\\right) = (1.28, 6.50)$.",
        do: [{answer: '$(1.28,\\ 6.50)$'}], pause: 1.4 },
      { say: "The slip: dividing by the small value for the lower limit. That gives a lower limit bigger than the upper one, which is a sure sign something's flipped.",
        do: [{title: 'Watch out'}, {math: '\\left(\\dfrac{21.6}{3.325},\\ \\dfrac{21.6}{16.919}\\right)', id: 'x'}, {strike: 'x'}, {text: 'Divide by the larger value for the lower limit.', tone: 'good'}] },
      { say: "So: the interval for sigma squared runs from n minus one s squared over the upper chi squared value to n minus one s squared over the lower one, and it isn't symmetric.",
        do: [{math: '\\left(\\dfrac{(n - 1)s^2}{\\chi^2_{\\text{upper}}},\\ \\dfrac{(n - 1)s^2}{\\chi^2_{\\text{lower}}}\\right)', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Comparing two variances', k: [3], layout: 'split', figure: {view: [0, 5.5, 0, 0.85], axes: true}, beats: [
      { say: "Two machines make the same part. Is one of them less consistent than the other? Now we're comparing two variances. So what should we look at?",
        do: [{title: 'Two variances'}] },
      { say: "Look at their ratio, S one squared over S two squared. If the population variances are equal, the ratio should be near one. A ratio far above one suggests the top one is bigger.",
        t: "If $\\sigma_1^2 = \\sigma_2^2$, then $\\frac{S_1^2}{S_2^2}$ should be near $1$.",
        do: [{math: '\\dfrac{S_1^2}{S_2^2}', id: 'r'}] },
      { say: "Under H nought, sigma one squared equals sigma two squared, that ratio follows an F distribution, with n one minus one and n two minus one degrees of freedom. The samples must be independent, from normal populations.",
        t: "Under $H_0: \\sigma_1^2 = \\sigma_2^2$: $\\dfrac{S_1^2}{S_2^2} \\sim F_{n_1 - 1,\\, n_2 - 1}$.",
        do: [{math: '\\dfrac{S_1^2}{S_2^2} \\sim F_{n_1 - 1,\\ n_2 - 1}', id: 'f'}, {box: 'f'}, {draw: {id: 'F', fn: F79, domain: [0.01, 5.5], color: 'yellow', label: '$F_{7,9}$'}}], pause: 1.4 },
      { say: "Why F? Each S squared, scaled, is a chi squared over its degrees of freedom. When the sigmas are equal, they cancel in the ratio, and a ratio of two of those is exactly what the F distribution describes.",
        t: "$\\dfrac{S_1^2}{S_2^2} = \\dfrac{\\chi^2_{\\nu_1}/\\nu_1}{\\chi^2_{\\nu_2}/\\nu_2}$ when $\\sigma_1 = \\sigma_2$.",
        do: [{math: '\\dfrac{S_1^2}{S_2^2} = \\dfrac{\\chi^2_{\\nu_1}/\\nu_1}{\\chi^2_{\\nu_2}/\\nu_2}', id: 'w'}] },
      { say: "It's positive and skewed right, with its hump near one. And here's the trick: always put the larger sample variance on top. Then the ratio is at least one, and you only ever need the upper tail, which is what the tables give.",
        do: [{text: 'Larger variance on top: only the upper tail is needed.', id: 't', tone: 'accent'}, {box: 't'}] },
      { say: "Example. Machine one: a sample of eight with s squared seven point six. Machine two: a sample of ten with s squared one point nine. Test at five percent whether machine one is more variable.",
        t: "$n_1 = 8$, $s_1^2 = 7.6$; $n_2 = 10$, $s_2^2 = 1.9$. Test $H_1: \\sigma_1^2 > \\sigma_2^2$ at 5%.",
        do: [{clear: 'board'}, {text: '$n_1 = 8$, $s_1^2 = 7.6$; $\\ n_2 = 10$, $s_2^2 = 1.9$. 5% level.', id: 'q'}, {math: 'H_0: \\sigma_1^2 = \\sigma_2^2,\\quad H_1: \\sigma_1^2 > \\sigma_2^2', id: 'h'}] },
      { say: "The ratio is seven point six over one point nine, which is four.",
        t: "$F = \\frac{7.6}{1.9} = 4.0$.",
        do: [{math: 'F = \\dfrac{7.6}{1.9} = 4.0', id: 'e1'}] },
      { say: "Degrees of freedom: the top sample first, seven, then the bottom, nine. The upper five percent point of F seven nine is three point two nine three.",
        t: "$F_{7,9}$ upper 5% point: $3.293$.",
        do: [{math: 'F_{7,9}(5\\%) = 3.293', id: 'e2'}, {draw: [{id: 'cr', shade: {fn: F79, to2: '0', from: 3.293, to: 5.5}, color: 'pink'}, {id: 'cv', point: [3.293, 0], label: '$3.293$', color: 'pink'}, {id: 'st', point: [4, 0.03], label: '$4$', color: 'green'}]}] },
      { say: "Four is bigger than three point two nine three, so it's in the critical region. Reject H nought: there's evidence that machine one's lengths vary more.",
        do: [{text: '$4.0 > 3.293$: reject $H_0$. Machine one is more variable.', id: 'c', tone: 'good'}, {box: 'c'}], pause: 1.4 },
      { say: "Your turn. A sample of nine has s squared five point four, and an independent sample of eight has s squared one point five. Test at five percent whether the first population has the bigger variance. The upper five percent point of F eight seven is three point seven two six.",
        t: "Your turn: $n_1 = 9$, $s_1^2 = 5.4$; $n_2 = 8$, $s_2^2 = 1.5$; 5%. ($F_{8,7}$: $3.726$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n_1 = 9$, $s_1^2 = 5.4$; $n_2 = 8$, $s_2^2 = 1.5$. Test $\\sigma_1^2 > \\sigma_2^2$ at $5\\%$. ($F_{8,7}$: $3.726$.)', seconds: 30}] },
      { say: "The ratio is five point four over one point five, three point six. That's below three point seven two six, so don't reject H nought. There's not enough evidence that the first variance is bigger.",
        t: "$\\frac{5.4}{1.5} = 3.6 < 3.726$: do not reject $H_0$.",
        do: [{answer: '$3.6 < 3.726$: do not reject $H_0$'}], pause: 1.4 },
      { say: "Watch the order of the degrees of freedom. It's the top sample's first. F nine seven and F seven nine are different distributions, with different critical values.",
        do: [{title: 'Watch out'}, {math: '\\dfrac{7.6}{1.9} \\ \\text{with}\\ F_{9,7}', id: 'x'}, {strike: 'x'}, {math: '\\dfrac{7.6}{1.9} \\ \\text{with}\\ F_{7,9}', id: 'xr'}] },
      { say: "So: compare two variances with the ratio of the sample variances, larger on top, against F with the top sample's degrees of freedom first.",
        do: [{text: '$\\dfrac{s_1^2}{s_2^2}$, larger on top, against $F_{n_1 - 1,\\, n_2 - 1}$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'One tail or two', k: [4], layout: 'split', figure: {view: [0, 5.5, 0, 0.85], axes: true}, beats: [
      { say: "So far, H one said which variance was bigger. But what if we only ask whether they're different? Then small ratios count against H nought too. So how do we handle the lower tail?",
        do: [{title: 'Two-tailed F tests'}, {draw: {id: 'F', fn: F810, domain: [0.01, 5.5], color: 'yellow', label: '$F_{8,10}$'}}] },
      { say: "Here's the neat bit. A ratio in the lower tail, with one variance on top, is the same as a ratio in the upper tail with the other one on top. Flipping the fraction moves you from one tail to the other.",
        do: [{text: 'Flip the ratio: the lower tail becomes the upper tail.', tone: 'muted'}] },
      { say: "So if you always put the larger variance on top, you've already moved into the upper tail. For a two tailed test at ten percent, compare with the upper five percent point.",
        t: "Two-tailed at 10%: larger on top, compare with the upper 5% point.",
        do: [{list: ['One-tailed: upper point at the full level', 'Two-tailed: upper point at half the level']}, {draw: [{id: 'cr', shade: {fn: F810, to2: '0', from: 3.072, to: 5.5}, color: 'pink'}, {id: 'cv', point: [3.072, 0], label: '$3.072$', color: 'pink'}]}] },
      { say: "That's the rule: a one tailed test uses the upper point at the full level, and a two tailed test uses the upper point at half the level.",
        do: [{text: 'Two-tailed at $\\alpha$: the upper $\\tfrac{\\alpha}{2}$ point.', id: 'rule', tone: 'accent'}, {box: 'rule'}], pause: 1.4 },
      { say: "Example. A sample of eleven has s squared nought point eight four, and an independent sample of nine has s squared two point three one. Test at the ten percent level whether the variances are different.",
        t: "$n_1 = 11$, $s_1^2 = 0.84$; $n_2 = 9$, $s_2^2 = 2.31$. Test $H_1: \\sigma_1^2 \\ne \\sigma_2^2$ at 10%.",
        do: [{clear: 'board'}, {text: '$n_1 = 11$, $s_1^2 = 0.84$; $\\ n_2 = 9$, $s_2^2 = 2.31$. 10%, two-tailed.', id: 'q'}, {math: 'H_0: \\sigma_1^2 = \\sigma_2^2,\\quad H_1: \\sigma_1^2 \\ne \\sigma_2^2', id: 'h'}] },
      { say: "The larger variance is the second one, so it goes on top: two point three one over nought point eight four, which is two point seven five.",
        t: "$F = \\frac{2.31}{0.84} = 2.75$.",
        do: [{math: 'F = \\dfrac{2.31}{0.84} = 2.75', id: 'e1'}] },
      { say: "The top sample has eight degrees of freedom, the bottom ten. For a two tailed ten percent test, we want the upper five percent point of F eight ten: three point nought seven two.",
        t: "$F_{8,10}$ upper 5% point: $3.072$.",
        do: [{math: 'F_{8,10}(5\\%) = 3.072', id: 'e2'}, {draw: {id: 'st', point: [2.75, 0.03], label: '$2.75$', color: 'green'}}] },
      { say: "Two point seven five is less than three point nought seven two. Do not reject H nought: no evidence at ten percent that the variances differ.",
        do: [{text: '$2.75 < 3.072$: do not reject $H_0$.', id: 'c', tone: 'good'}, {box: 'c'}], pause: 1.4 },
      { say: "And that's useful later on. When a two sample t test assumes equal variances, this is the test that checks it.",
        do: [{text: 'This checks the equal-variance assumption for a two-sample $t$ test.', tone: 'muted'}] },
      { say: "Your turn. A sample of seven has s squared twelve point five, and an independent sample of thirteen has s squared three point one. Test at the ten percent level whether the variances differ. The upper five percent point of F six twelve is two point nine nine six.",
        t: "Your turn: $n_1 = 7$, $s_1^2 = 12.5$; $n_2 = 13$, $s_2^2 = 3.1$; 10%, two-tailed. ($F_{6,12}$: $2.996$.)",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $n_1 = 7$, $s_1^2 = 12.5$; $n_2 = 13$, $s_2^2 = 3.1$. Test at $10\\%$ whether the variances differ. ($F_{6,12}$ upper $5\\%$: $2.996$.)', seconds: 30}] },
      { say: "The ratio is twelve point five over three point one, about four point nought three. That's more than two point nine nine six, so reject H nought: there's evidence the variances are different.",
        t: "$\\frac{12.5}{3.1} = 4.03 > 2.996$: reject $H_0$.",
        do: [{answer: '$4.03 > 2.996$: reject $H_0$'}], pause: 1.4 },
      { say: "The trap: using the upper ten percent point for a ten percent two tailed test. That's two point three eight for F eight ten, and it would make you reject far too easily.",
        do: [{title: 'Watch out'}, {text: 'Two-tailed 10%: use the upper 10% point.', id: 'x'}, {strike: 'x'}, {text: 'Two-tailed 10%: the upper 5% point.', tone: 'good'}] },
      { say: "So: with the larger variance on top, a one tailed test uses the full level, and a two tailed test uses half the level, always in the upper tail.",
        do: [{text: 'Larger on top. One tail: full level. Two tails: half the level.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] }
  ] };
})();
