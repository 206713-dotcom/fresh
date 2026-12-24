/* Elements lecture: Central limit theorem (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-clt",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "ml": "μ",
   "sl": "σ/√n",
   "b": 1.5
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "v": [
     0.35,
     0.25,
     0.15,
     0.1,
     0.07,
     0.05,
     0.03
    ],
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7
    ],
    "yl": "any population…"
   }
  ]
 },
 "hook": "So today, we're going to meet one of the most surprising results in all of statistics. We'll start with a population that's nowhere near normal, lopsided and lumpy. And by the end, you'll be able to find probabilities for the mean of a big sample from almost any distribution. Here's the idea. Roll one dice and every number is equally likely, so the bars are flat. But roll a hundred dice and take the mean, again and again, and those means pile up into a beautiful bell curve. That's the central limit theorem.",
 "ideas": [
  "So what does the theorem actually say? Take a large sample from any distribution with mean mu and variance sigma squared. The sample mean is approximately normal, with mean mu and variance sigma squared over n. Have a look at the population here: it's nothing like a bell. And yet the sample mean still ends up normal. That's the surprising part, and no proof is needed.",
  "So the first job is always the same: find mu and sigma squared for the population. It might be a binomial, a Poisson, a geometric, a uniform, or just a table of probabilities. Use the formulas you already know, like one over p and one minus p over p squared for a geometric. Then divide the variance by n. Forgetting that division is the classic slip.",
  "Here's a neat special case. For a Poisson population with mean lambda, the variance is also lambda. So the sample mean is approximately normal, with mean lambda and variance lambda over n. That's handy when you're estimating a rate from lots of counts.",
  "And it isn't just the mean. The total of n observations is n times the mean, so it's approximately normal too, with mean n mu and variance n sigma squared. So if a question asks about a total, you can use either form. Just don't mix them up halfway through.",
  "So how big does n need to be? The bigger the sample, the better the approximation. And here's something reassuring: the spread of the sample mean shrinks as n grows, because sigma squared over n gets smaller. That's why big samples give more reliable estimates. If the population is very skewed, you need a bigger n before the bell shape appears."
 ],
 "examples": [
  {
   "q": "A population has mean $50$ and standard deviation $12$. Find the probability that the mean of a random sample of $36$ is more than $53$.",
   "steps": [
    "\\bar X \\approx N\\left(50, \\tfrac{144}{36}\\right) = N(50, 4)",
    "z = \\dfrac{53 - 50}{2} = 1.5",
    "P(\\bar X > 53) = 1 - 0.9332 = 0.0668"
   ],
   "a": "0.0668"
  },
  {
   "q": "Faults occur at a rate modelled by $\\text{Po}(4)$ per metre. Estimate the probability that the mean number per metre, over $50$ metres, is less than $3.8$.",
   "steps": [
    "\\bar X \\approx N\\left(4, \\tfrac{4}{50}\\right)",
    "z = \\dfrac{3.8 - 4}{\\sqrt{0.08}} = -0.707",
    "P = 0.240"
   ],
   "a": "0.240"
  },
  {
   "q": "Why does the central limit theorem need a large sample?",
   "steps": [
    "\\text{The sample mean is only approximately normal}",
    "\\text{The approximation improves as } n \\text{ grows, whatever the population's shape}"
   ],
   "a": "\\text{for a good approximation}"
  },
  {
   "q": "$X \\sim \\text{Geo}(0.25)$. A random sample of $40$ observations of $X$ is taken. Estimate the probability that the sample mean is more than $4.5$.",
   "steps": [
    "\\mu = \\tfrac{1}{0.25} = 4,\\quad \\sigma^2 = \\dfrac{0.75}{0.25^2} = 12",
    "\\bar X \\approx N\\left(4, \\tfrac{12}{40}\\right) = N(4, 0.3)",
    "P(\\bar X > 4.5) = P\\left(Z > \\dfrac{0.5}{\\sqrt{0.3}}\\right) = P(Z > 0.913) = 0.181"
   ],
   "a": "0.181",
   "say": [
    "First the population: a geometric with p a quarter has mean one over p, which is four, and variance nought point seven five over a sixteenth, which is twelve.",
    "By the central limit theorem, the sample mean is approximately normal with mean four and variance twelve over forty, which is nought point three.",
    "Standardise: nought point five over the square root of nought point three is nought point nine one three, and the probability above that is nought point one eight one."
   ]
  }
 ]
});

/* The video, written by hand in short parts, one syllabus point each (js/vx/build.js uses it in place of the lecture's own scenes). */
(function () {
  const R = String.raw;
  /* the mean of n dice, drawn as a histogram whose area is 1 (bar width 1/n), so it can sit under a normal curve */
  const dice = n => { let p = [1]; for (let j = 0; j < n; j++) { const q = new Array(p.length + 6).fill(0); p.forEach((v, i) => { for (let f = 1; f <= 6; f++) q[i + f] += v / 6; }); p = q; } return p; };
  const hist = n => {
    const p = dice(n), pts = [], w = 1 / n;
    for (let k = n; k <= 6 * n; k++) { const x = k / n, h = +(n * p[k]).toFixed(4); pts.push([+(x - w / 2).toFixed(4), h], [+(x + w / 2).toFixed(4), h]); }
    return [[pts[0][0], 0], ...pts, [pts[pts.length - 1][0], 0]];
  };
  const normal = (m, v, col, id) => ({id, fn: 'exp(-(x - m)^2/(2*v))/sqrt(2*pi*v)', params: {m, v}, color: col || 'yellow'});
  /* a histogram outline from bar heights at x = 1, 2, … (bar width 1) */
  const steps = hs => { const pts = [[0.5, 0]]; hs.forEach((h, i) => pts.push([i + 0.5, h], [i + 1.5, h])); pts.push([hs.length + 0.5, 0]); return pts; };
  const PO6 = [0.0025, 0.0149, 0.0446, 0.0892, 0.1339, 0.1606, 0.1606, 0.1377, 0.1033, 0.0688, 0.0413, 0.0225, 0.0113];
  const PO3 = [0.0498, 0.1494, 0.224, 0.224, 0.168, 0.1008, 0.0504, 0.0216, 0.0081, 0.0027, 0.0008];
  const Z = 'exp(-x^2/2)/sqrt(2*pi)';
  EL.lec.specs['fs1-clt'].video = { asks: 2, scenes: [

    { part: 'Averages pile up', k: [0, 4], layout: 'split',
      figure: { view: [0.4, 6.6, -0.03, 1.2], axes: 'x', ticks: 1 },
      beats: [
        { say: "So today, we're going to meet one of the most surprising results in all of statistics. And by the end, you'll be able to find, approximately, the probability that the mean of a large sample lands anywhere you like, whatever the population looks like.",
          do: [{title: 'Averages pile up'}, {draw: normal(3.5, 35 / 12 / 20, 'muted', 'pv')}] },
        { say: "Start with one roll of a dice. Every face is equally likely, so the picture is completely flat. Nothing like a bell.",
          do: [{fade: 'pv'}, {draw: {id: 'h1', poly: hist(1), fill: true, color: 'blue'}}, {text: '$n = 1$: flat', tone: 'muted'}] },
        { say: "Now roll two dice and take their mean. Suddenly the middle is more likely than the ends. Why? Because there are lots of ways to average three and a half, but only one way to average one: double one.",
          do: [{fade: 'h1'}, {draw: {id: 'h2', poly: hist(2), fill: true, color: 'blue'}}, {text: '$n = 2$: a triangle', tone: 'muted'}] },
        { say: "Five dice. Now it's rounding off into a hump.",
          do: [{fade: 'h2'}, {draw: {id: 'h5', poly: hist(5), fill: true, color: 'blue'}}, {text: '$n = 5$: a hump', tone: 'muted'}] },
        { say: "Twenty dice. It's narrow, and it's shaped like a bell. In fact, here's a normal curve laid on top. It fits almost perfectly.",
          do: [{fade: 'h5'}, {draw: {id: 'h20', poly: hist(20), fill: true, color: 'blue'}}, {draw: normal(3.5, 35 / 12 / 20, 'yellow', 'nc'), at: 1.5}, {draw: {label: [4.3, 0.9], text: '$N\\left(3.5, \\frac{\\sigma^2}{20}\\right)$', anchor: 'e', color: 'yellow'}, at: 2.4}, {text: '$n = 20$: a bell', tone: 'muted'}], pause: 1.2 },
        { say: "And that's the central limit theorem. Take a large sample from any distribution at all, with mean mu and variance sigma squared. Then the sample mean is approximately normal, with mean mu and variance sigma squared over n.", t: R`For large $n$, $\bar X \approx N\left(\mu, \frac{\sigma^2}{n}\right)$, whatever the population.`,
          do: [{clear: 'board'}, {math: R`\bar X \approx N\left(\mu, \ \frac{\sigma^2}{n}\right)`, id: 'clt'}, {box: 'clt'}], pause: 1.4 },
        { say: "Any distribution. Flat, skewed, lumpy, it doesn't matter. Averaging irons out the shape. That's why the normal distribution turns up everywhere.", do: [{text: 'The population can have any shape.', tone: 'accent'}, {draw: {id: 'sk', poly: steps([0.45, 0.25, 0.12, 0.08, 0.06, 0.04]), color: 'orange'}}, {draw: {id: 'skl', label: [1.5, 0.6], text: 'skewed', color: 'orange'}}] },
        { say: "Notice two things in the pictures. The centre never moved: it stayed at three and a half, the population mean. But the spread kept shrinking. Averages are less spread out than single values.", t: R`The centre stays at $\mu = 3.5$; the spread shrinks.`,
          do: [{fade: 'sk'}, {fade: 'skl'}, {list: [R`Centre: always $\mu$.`, R`Spread: $\frac{\sigma^2}{n}$, shrinking as $n$ grows.`, 'Shape: closer to normal as $n$ grows.']},
            {draw: [{id: 'mu', seg: [[3.5, 0], [3.5, 1.1]], dashed: true, color: 'white', label: '$\\mu = 3.5$', anchor: 'n', labelAt: 1}, {id: 'o1', poly: hist(1), color: 'muted'}]}] },
        { say: "And it's an approximation. The bigger the sample, the better it gets. With two dice it was a triangle, not a bell. A common rule of thumb is that n should be at least thirty or so.",
          do: [{fade: 'o1'}, {draw: {id: 'o2', poly: hist(2), color: 'pink'}}, {draw: {id: 'o2l', label: [1.2, 0.3], text: '$n = 2$', color: 'pink'}}, {math: R`n \gtrsim 30`, note: 'a rule of thumb for "large"', id: 'big'}] },
        { say: "Your turn to think. A population has mean twenty and variance eighteen. For a sample of fifty, what's the approximate distribution of the sample mean?",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $\\mu = 20$, $\\sigma^2 = 18$, $n = 50$. Distribution of $\\bar X$?', seconds: 20}] },
        { say: "Approximately normal, with mean twenty and variance eighteen over fifty, which is nought point three six.", t: R`$\bar X \approx N(20, 0.36)$`,
          do: [{answer: R`$\bar X \approx N\left(20, \frac{18}{50}\right) = N(20, 0.36)$`}], pause: 1.4 },
        { say: "The mistake: thinking the population itself becomes normal. It doesn't. One dice roll is still flat. It's the mean of many that's normal.",
          do: [{text: 'For large $n$, $X$ becomes normal.', id: 'bad'}, {strike: 'bad'},
            {draw: [{id: 'x1', poly: hist(1), color: 'pink'}, {label: [1.3, 0.27], text: 'one roll: flat', color: 'pink'}, {id: 'x20', poly: hist(20), fill: true, color: 'blue'}, {label: [4.2, 0.95], text: 'mean $\\bar X$', anchor: 'e', color: 'blue'}]}] },
        { say: "So: the mean of a large sample is approximately normal, centred on mu, with variance sigma squared over n.",
          do: [{text: R`Large $n$: $\bar X \approx N\left(\mu, \frac{\sigma^2}{n}\right)$, from any population.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Why the variance is sigma squared over n', k: [0], layout: 'split',
      figure: { view: [34, 46, -0.05, 0.85], axes: 'x', ticks: 2 },
      beats: [
        { say: "Where does sigma squared over n come from? Let's build it, then use it.",
          do: [{title: 'Why the variance is $\\sigma^2/n$'}, {draw: [normal(40, 36, 'muted', 'pop'), {id: 'popl', label: [35.2, 0.12], text: 'one value', color: 'muted'}]}] },
        { say: "The sample mean is the total divided by n. And the total is n independent values added up.", t: R`$\bar X = \frac{X_1 + X_2 + \dots + X_n}{n}$`,
          do: [{math: R`\bar X = \frac{X_1 + X_2 + \dots + X_n}{n}`, id: 'm'}] },
        { say: "For the total, the means add: n mu. And because the values are independent, the variances add too: n sigma squared.", t: R`The total has mean $n\mu$ and variance $n\sigma^2$.`,
          do: [{math: R`E(\textstyle\sum X) = n\mu, \qquad \operatorname{Var}(\textstyle\sum X) = n\sigma^2`, id: 't'}] },
        { say: "Now divide by n. The mean divides by n, giving mu. But the variance divides by n squared, because scaling by a scales the variance by a squared. So n sigma squared over n squared is sigma squared over n.", t: R`$E(\bar X) = \mu$, $\operatorname{Var}(\bar X) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}$.`,
          do: [{math: R`E(\bar X) = \mu, \qquad \operatorname{Var}(\bar X) = \frac{n\sigma^2}{n^2} = \frac{\sigma^2}{n}`, id: 'v'}, {box: 'v'}, {fade: 'popl'}, {animate: {id: 'pop', to: {params: {m: 40, v: 4}}, dur: 2}}, {draw: {id: 'n9', label: [42.6, 0.2], text: '$\\bar X$, $n = 9$', anchor: 'e', color: 'muted'}}], pause: 1.4 },
        { say: "So the standard deviation of the mean is sigma over root n. Four times the sample halves the spread.", t: R`The standard deviation of $\bar X$ is $\frac{\sigma}{\sqrt n}$.`,
          do: [{math: R`\text{sd of } \bar X = \frac{\sigma}{\sqrt n}`, id: 'sd'}, {draw: [normal(40, 1, 'blue', 'n36'), {id: 'n36l', label: [40.9, 0.38], text: '$n = 36$', anchor: 'e', color: 'blue'}]}] },
        { say: "Those two facts are true for any n. What the central limit theorem adds is the shape: for large n, it's normal.", do: [{math: R`E, \ \operatorname{Var}: \text{ any } n \qquad \text{normal shape: large } n`}, {highlight: 'n36'}] },
        { say: "Let's use it. Batteries last forty hours on average, with standard deviation six hours. A sample of thirty six is tested. Find the probability that their mean life is under thirty eight and a half hours.",
          do: [{clear: 'all'}, {math: R`\mu = 40, \quad \sigma = 6, \quad n = 36: \quad P(\bar X < 38.5) = \, ?`}, {draw: {id: 'c385', seg: [[38.5, 0], [38.5, 0.5]], dashed: true, color: 'orange', label: '$38.5$', anchor: 'n', labelAt: 1}}] },
        { say: "The variance of the mean is thirty six over thirty six, which is one. So X bar is approximately normal with mean forty and variance one.", t: R`$\bar X \approx N\left(40, \frac{36}{36}\right) = N(40, 1)$`,
          do: [{math: R`\bar X \approx N\left(40, \tfrac{6^2}{36}\right) = N(40, 1)`, id: 'e1'}, {draw: [normal(40, 1, 'blue', 'n1'), {shade: {fn: 'exp(-(x - 40)^2/2)/sqrt(2*pi)', to2: '0', from: 34, to: 38.5}, color: 'orange', id: 'sh'}]}] },
        { say: "Standardise: thirty eight and a half minus forty, over one, is minus one point five.", t: R`$z = \frac{38.5 - 40}{1} = -1.5$`,
          do: [{math: R`P(\bar X < 38.5) = P\left(Z < \tfrac{38.5 - 40}{1}\right) = P(Z < -1.5)`, id: 'e2'}, {draw: {id: 'dz', vector: [[40, 0.62], [38.5, 0.62]], color: 'white', label: '$1.5$ sd', anchor: 'n'}}] },
        { say: "And P of Z less than minus one point five is nought point nought six six eight.", t: R`$P(Z < -1.5) = 0.0668$`,
          do: [{math: R`= 0.0668`, id: 'e3'}, {box: 'e3'}, {highlight: 'sh'}, {draw: {label: [36.6, 0.1], text: '$0.0668$', color: 'orange'}}], pause: 1.4 },
        { say: "Your turn. Same batteries, but a sample of sixty four. Find the probability that the mean life is more than forty one hours.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $\\mu = 40$, $\\sigma = 6$, $n = 64$. Find $P(\\bar X > 41)$.', seconds: 30}, {draw: {id: 'c41', seg: [[41, 0], [41, 0.66]], dashed: true, color: 'green', label: '$41$', anchor: 'n', labelAt: 1}}] },
        { say: "The standard deviation of the mean is six over eight, nought point seven five. So z is one over nought point seven five, one point three three. And P of Z greater than that is about nought point nought nine one two.", t: R`$\frac{6}{8} = 0.75$, $z = 1.33$, $P \approx 0.0912$.`,
          do: [{answer: R`$\bar X \approx N(40, 0.75^2)$; $P\left(Z > \frac{1}{0.75}\right) \approx 0.0912$`}, {draw: [normal(40, 0.5625, 'blue', 'n64'), {id: 'sh64', shade: {fn: 'exp(-(x - 40)^2/1.125)/sqrt(1.125*pi)', to2: '0', from: 41, to: 46}, color: 'green'}, {label: [42.6, 0.12], text: '$0.0912$', color: 'green'}]}], pause: 1.4 },
        { say: "The mistake that sinks this question: dividing sigma by n instead of root n. Or using sigma squared over n as if it were the standard deviation.",
          do: [{math: R`\text{sd of } \bar X = \frac{6}{64}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the variance of the mean is sigma squared over n, and the standard deviation is sigma over root n.",
          do: [{text: R`$\operatorname{Var}(\bar X) = \frac{\sigma^2}{n}$, so the sd is $\frac{\sigma}{\sqrt n}$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'First find the mean and variance', k: [1], layout: 'split',
      figure: { view: [-0.6, 2.6, -0.1, 0.66] },
      beats: [
        { say: "In exam questions, nobody hands you mu and sigma squared. You have to find them from the population first. Then the central limit theorem does the rest.",
          do: [{title: 'First find $\\mu$ and $\\sigma^2$'}, {draw: [{id: 'ax', seg: [[-0.5, 0], [2.5, 0]], color: 'muted'}, {id: 'q', label: [1, 0.33], text: '$\\mu = \\, ? \\qquad \\sigma^2 = \\, ?$', color: 'muted'}]}] },
        { say: "Here's your toolkit. A table: use E of X and E of X squared. A dice or any discrete uniform: the mean is the middle. Binomial: n p, and n p times one minus p. Poisson: lambda, twice. Geometric: one over p, and one minus p over p squared.",
          do: [{table: [['population', '$\\mu$', '$\\sigma^2$'], ['a table', '$\\sum xP$', '$E(X^2) - \\mu^2$'], ['$B(m, p)$', '$mp$', '$mp(1 - p)$'], ['$\\text{Po}(\\lambda)$', '$\\lambda$', '$\\lambda$'], ['$\\text{Geo}(p)$', '$\\frac1p$', '$\\frac{1 - p}{p^2}$']], id: 'tk'}], pause: 1.2 },
        { say: "Let's do one from a table. A family has nought, one or two pets with probabilities nought point five, nought point three and nought point two. Fifty families are chosen at random. Find the probability that their mean number of pets is more than nought point eight.",
          do: [{clear: 'board'}, {fade: 'q'}, {table: [['$x$', '0', '1', '2'], ['$P(X = x)$', '0.5', '0.3', '0.2']]}, {text: '$n = 50$. Find $P(\\bar X > 0.8)$.', tone: 'accent'},
            {draw: {id: 'pb', bars: {values: [0.5, 0.3, 0.2], x0: 0, width: 0.4, labels: ['0 pets', '1', '2'], showValues: true}}}] },
        { say: "Step one, the mean: nought point three plus nought point four, which is nought point seven.", t: R`$\mu = 0.3 + 0.4 = 0.7$`,
          do: [{math: R`\mu = 0(0.5) + 1(0.3) + 2(0.2) = 0.7`}, {draw: {id: 'mu', seg: [[0.7, 0], [0.7, 0.6]], dashed: true, color: 'yellow', label: '$\\mu = 0.7$', anchor: 'n', labelAt: 1}}] },
        { say: "Step two, the variance. E of X squared is nought point three plus nought point eight, one point one. Take away nought point seven squared, and sigma squared is nought point six one.", t: R`$E(X^2) = 1.1$, so $\sigma^2 = 1.1 - 0.49 = 0.61$.`,
          do: [{math: R`\sigma^2 = 1.1 - 0.7^2 = 0.61`}, {draw: {id: 'sg', vector: [[0.7, 0.42], [1.481, 0.42]], color: 'pink', label: '$\\sigma \\approx 0.78$', anchor: 'n'}}] },
        { say: "Step three, the central limit theorem. Fifty is large, so X bar is approximately normal with mean nought point seven and variance nought point six one over fifty, which is nought point nought one two two.", t: R`$\bar X \approx N\left(0.7, \frac{0.61}{50}\right) = N(0.7, 0.0122)$`,
          do: [{math: R`\bar X \approx N\left(0.7, \ \tfrac{0.61}{50}\right) = N(0.7, \ 0.0122)`}, {fade: 'sg'}, {fade: 'pb'}, {draw: [{id: 'pbm', bars: {values: [0.5, 0.3, 0.2], x0: 0, width: 0.4, labels: ['0 pets', '1', '2']}, color: 'muted'}, {id: 'xb', fn: '0.5*exp(-(x - 0.7)^2/0.0244)', domain: [0.25, 1.15], color: 'green'}, {id: 'xbl', label: [1.05, 0.45], text: '$\\bar X$ of $50$', anchor: 'e', color: 'green'}]}] },
        { say: "Step four, standardise. Nought point one over root nought point nought one two two is about nought point nine oh five. And P of Z above that is about nought point one eight three.", t: R`$z = \frac{0.1}{\sqrt{0.0122}} \approx 0.905$, $P(Z > 0.905) \approx 0.183$.`,
          do: [{math: R`P\left(Z > \tfrac{0.8 - 0.7}{\sqrt{0.0122}}\right) = P(Z > 0.905) \approx 0.183`, id: 'a'}, {box: 'a'}, {draw: [{id: 'tl', shade: {fn: '0.5*exp(-(x - 0.7)^2/0.0244)', to2: '0', from: 0.8, to: 1.15}, color: 'orange'}, {label: [1.5, 0.1], text: '$0.183$', color: 'orange'}]}], pause: 1.4 },
        { say: "Notice: nobody's number of pets is normal. It's nought, one or two. But the mean of fifty families is.", do: [{highlight: 'pbm'}, {highlight: 'xb', at: 3}] },
        { say: "Your turn. A fair dice is rolled forty times. Find, approximately, the probability that the mean score is more than four. The variance of one roll is thirty five over twelve.", t: R`$n = 40$, $\mu = 3.5$, $\sigma^2 = \frac{35}{12}$. Find $P(\bar X > 4)$.`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $40$ dice rolls, $\\sigma^2 = \\frac{35}{12}$. Find $P(\\bar X > 4)$.', seconds: 30},
            {draw: [{id: 'ax2', seg: [[-0.5, 0], [2.5, 0]], color: 'muted'}, {id: 'dflat', poly: [[-0.2, 0], [-0.2, 0.12], [2.2, 0.12], [2.2, 0]], fill: true, color: 'blue'}, {label: [0, -0.05], text: '$1$', anchor: 's'}, {label: [2, -0.05], text: '$6$', anchor: 's'}, {label: [0.25, 0.17], text: 'one roll', color: 'blue'}]}] },
        { say: "X bar is approximately normal with mean three point five and variance thirty five over four eighty, about nought point nought seven two nine. So z is nought point five over nought point two seven, about one point eight five, and the probability is about nought point nought three two.", t: R`$\bar X \approx N(3.5, 0.0729)$, $z \approx 1.85$, $P \approx 0.032$.`,
          do: [{answer: R`$\bar X \approx N\left(3.5, \frac{35}{480}\right)$; $P(Z > 1.85) \approx 0.032$`},
            {draw: [{id: 'dm', fn: '0.55*exp(-(x - 1)^2/0.02333)', domain: [0.5, 1.5], color: 'green'}, {id: 'dsh', shade: {fn: '0.55*exp(-(x - 1)^2/0.02333)', to2: '0', from: 1.2, to: 1.5}, color: 'orange'}, {label: [1.2, -0.05], text: '$4$', anchor: 's', color: 'orange'}]}], pause: 1.4 },
        { say: "The slip here is using the variance of one value, and forgetting to divide by n. Always ask: is this about one value, or about a mean?",
          do: [{clear: 'figure'}, {math: R`\bar X \approx N(0.7, \ 0.61)`, id: 'bad'}, {strike: 'bad'},
            {draw: [{id: 'ax3', seg: [[-0.5, 0], [2.5, 0]], color: 'muted'}, {id: 'ok', fn: '0.5*exp(-(x - 0.7)^2/0.0244)', domain: [0.25, 1.15], color: 'green', label: '$\\frac{0.61}{50}$', anchor: 'e', labelAt: 0.85},
              {id: 'wide', fn: '0.0707*exp(-(x - 0.7)^2/1.22)', domain: [-0.5, 2.5], color: 'pink', dashed: true}, {label: [2.0, 0.12], text: '$0.61$', color: 'pink'}]}] },
        { say: "So find the population's mean and variance first, then divide the variance by n.",
          do: [{text: 'Find $\\mu$ and $\\sigma^2$ of the population first, then divide $\\sigma^2$ by $n$.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The mean of a Poisson sample', k: [2], layout: 'split',
      figure: { view: [-0.6, 12.6, -0.1, 1.9], axes: 'x', ticks: 1 },
      beats: [
        { say: "Poisson populations come up all the time in this topic, and there's a neat shortcut. For a Poisson, the mean and variance are both lambda.",
          do: [{title: 'The mean of a Poisson sample'}, {math: R`X \sim \text{Po}(\lambda): \quad \mu = \lambda, \quad \sigma^2 = \lambda`}, {draw: {id: 'po', bars: {values: PO6, x0: 0, width: 0.6}, color: 'muted'}}] },
        { say: "So the central limit theorem says X bar is approximately normal, with mean lambda and variance lambda over n.", t: R`$\bar X \approx N\left(\lambda, \frac{\lambda}{n}\right)$`,
          do: [{math: R`\bar X \approx N\left(\lambda, \ \frac{\lambda}{n}\right)`, id: 'r'}, {box: 'r'}], pause: 1.4 },
        { say: "Here's an example. Emails arrive at a rate of six an hour, modelled by Poisson six. Over a sample of thirty hours, find the probability that the mean per hour is less than five and a half.", t: R`$X \sim \text{Po}(6)$, $n = 30$. Find $P(\bar X < 5.5)$.`,
          do: [{clear: 'board'}, {math: R`X \sim \text{Po}(6), \quad n = 30: \quad P(\bar X < 5.5) = \, ?`}, {highlight: 'po'}, {draw: {id: 'pol', label: [9.5, 0.3], text: 'one hour', color: 'muted'}}] },
        { say: "The variance of the mean is six over thirty, nought point two. So X bar is approximately normal with mean six and variance nought point two.", t: R`$\bar X \approx N(6, 0.2)$`,
          do: [{math: R`\bar X \approx N\left(6, \tfrac{6}{30}\right) = N(6, 0.2)`}, {draw: [normal(6, 0.2, 'blue', 'n1'), {shade: {fn: 'exp(-(x - 6)^2/0.4)/sqrt(0.4*pi)', to2: '0', from: 4, to: 5.5}, color: 'orange', id: 'sh'}, {id: 'nl', label: [6.6, 0.85], text: '$\\bar X$ of $30$ hours', anchor: 'e', color: 'blue'}]}] },
        { say: "Standardise: five and a half minus six, over root nought point two. That's minus nought point five over nought point four four seven, which is minus one point one two.", t: R`$z = \frac{5.5 - 6}{\sqrt{0.2}} \approx -1.118$`,
          do: [{math: R`z = \frac{5.5 - 6}{\sqrt{0.2}} \approx -1.118`}, {draw: {id: 'c55', seg: [[5.5, 0], [5.5, 1.35]], dashed: true, color: 'orange', label: '$5.5$', anchor: 'n', labelAt: 1}}] },
        { say: "So the probability is about nought point one three two.", t: R`$P(Z < -1.118) \approx 0.132$`,
          do: [{math: R`P(\bar X < 5.5) \approx P(Z < -1.118) \approx 0.132`, id: 'a'}, {box: 'a'}, {highlight: 'sh'}], pause: 1.4 },
        { say: "Why does this matter? Because a single hour's count is lumpy and skewed: whole numbers only. But the thirty-hour average is smooth and normal. That's the theorem doing its job.", do: [{highlight: 'po'}, {highlight: 'n1', at: 4}] },
        { say: "Your turn. A Poisson three population. A sample of sixty is taken. Find the probability that the sample mean is more than three point three.", t: R`$X \sim \text{Po}(3)$, $n = 60$. Find $P(\bar X > 3.3)$.`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $\\text{Po}(3)$, $n = 60$. Find $P(\\bar X > 3.3)$.', seconds: 30}, {draw: [{id: 'po3', bars: {values: PO3, x0: 0, width: 0.6}, color: 'muted'}, {id: 'c33', seg: [[3.3, 0], [3.3, 1.75]], dashed: true, color: 'green', label: '$3.3$', anchor: 'e', labelAt: 1}]}] },
        { say: "The variance is three over sixty, nought point nought five, so the standard deviation is nought point two two four. z is nought point three over that, about one point three four. So the probability is about nought point nought nine.", t: R`$\bar X \approx N(3, 0.05)$, $z \approx 1.34$, $P \approx 0.0899$.`,
          do: [{answer: R`$\bar X \approx N(3, 0.05)$; $P(Z > 1.342) \approx 0.0899$`}, {draw: [normal(3, 0.05, 'blue', 'n3'), {id: 'sh3', shade: {fn: 'exp(-(x - 3)^2/0.1)/sqrt(0.1*pi)', to2: '0', from: 3.3, to: 4.2}, color: 'green'}, {label: [4.6, 0.5], text: '$0.0899$', color: 'green'}]}], pause: 1.4 },
        { say: "The slip: using root lambda as the variance, or forgetting that lambda is also the variance. For a Poisson, both mean and variance are lambda, and only the variance gets divided by n.",
          do: [{math: R`\bar X \approx N\left(\tfrac{\lambda}{n}, \ \lambda\right)`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So for a Poisson sample, X bar is approximately normal with mean lambda and variance lambda over n.",
          do: [{text: R`$\text{Po}(\lambda)$: $\bar X \approx N\left(\lambda, \frac{\lambda}{n}\right)$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Totals', k: [3], layout: 'split',
      figure: { view: [-3.6, 3.6, -0.09, 0.5] },
      beats: [
        { say: "Sometimes the question is about a total, not a mean. How much does a hundred bags weigh altogether? The good news: the total is approximately normal too.",
          do: [{title: 'Totals'}, {draw: [{id: 'ax', seg: [[-3.5, 0], [3.5, 0]], color: 'muted'}, {id: 'T', fn: Z, domain: [-3.4, 3.4], color: 'blue'}]}] },
        { say: "The total is just n times the mean. So it has mean n mu, and variance n squared times sigma squared over n, which is n sigma squared.", t: R`$\sum X = n\bar X$, so its mean is $n\mu$ and its variance $n^2 \cdot \frac{\sigma^2}{n} = n\sigma^2$.`,
          do: [{math: R`\sum X \approx N(n\mu, \ n\sigma^2)`, id: 'r'}, {box: 'r'}, {draw: {id: 'Tl', label: [-1.3, 0.33], text: '$\\sum X$', anchor: 'w', color: 'blue'}}], pause: 1.4 },
        { say: "Notice the difference. For a mean, the variance gets smaller as n grows. For a total, it gets bigger. A hundred bags vary more in total than one bag does.", do: [{math: R`\operatorname{Var}(\bar X) = \frac{\sigma^2}{n} \ \text{shrinks}, \qquad \operatorname{Var}\left(\textstyle\sum X\right) = n\sigma^2 \ \text{grows}`}] },
        { say: "Here's one. Checked bags on a flight have mean mass eighteen kilograms and standard deviation five. The hold takes a hundred bags and is safe up to eighteen fifty kilograms. Find the probability that a hundred bags are over that.",
          do: [{clear: 'board'}, {math: R`\mu = 18, \quad \sigma = 5, \quad n = 100: \quad P(T > 1850) = \, ?`}, {draw: {id: 'c', seg: [[1, 0], [1, 0.4]], dashed: true, color: 'orange', label: '$1850$', anchor: 'n', labelAt: 1}}] },
        { say: "The total has mean a hundred times eighteen, which is eighteen hundred. Its variance is a hundred times twenty five, which is two thousand five hundred, so its standard deviation is fifty.", t: R`Mean $1800$, variance $2500$, standard deviation $50$.`,
          do: [{math: R`T \approx N(1800, \ 2500), \quad \text{sd} = 50`}, {draw: [{id: 'm', point: [0, 0], color: 'white', label: '$1800$', anchor: 's'}, {id: 'sd', vector: [[0, 0.15], [1, 0.15]], color: 'white', label: '$50$', anchor: 'n'}]}] },
        { say: "Eighteen fifty is exactly one standard deviation above the mean. So the probability is P of Z greater than one, which is nought point one five eight seven.", t: R`$P(T > 1850) = P(Z > 1) = 0.1587$`,
          do: [{math: R`P(T > 1850) = P\left(Z > \tfrac{1850 - 1800}{50}\right) = P(Z > 1) = 0.1587`, id: 'a'}, {box: 'a'}, {draw: [{id: 'sh', shade: {fn: Z, to2: '0', from: 1, to: 3.4}, color: 'orange'}, {label: [2.5, 0.12], text: '$0.1587$', color: 'orange'}]}], pause: 1.4 },
        { say: "And you could have done it with the mean instead. A total over eighteen fifty is the same as a mean over eighteen and a half. The mean has standard deviation five over ten, a half, and eighteen and a half is again one standard deviation up. Same answer.", t: R`Same as $\bar X > 18.5$: $z = \frac{0.5}{0.5} = 1$.`,
          do: [{math: R`P(\bar X > 18.5) = P\left(Z > \tfrac{0.5}{0.5}\right) = P(Z > 1)`}, {draw: {label: [-1.7, 0.45], text: '$\\bar X > 18.5$: same picture', color: 'yellow'}}] },
        { say: "Your turn. Bags of rice have mean mass one point oh two kilograms and standard deviation nought point oh three. Find the probability that fifty bags weigh less than fifty point eight kilograms in total.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $\\mu = 1.02$, $\\sigma = 0.03$, $n = 50$. Find $P(\\text{total} < 50.8)$.', seconds: 30},
            {draw: [{id: 'ax2', seg: [[-3.5, 0], [3.5, 0]], color: 'muted'}, {id: 'T2', fn: Z, domain: [-3.4, 3.4], color: 'blue'}, {id: 'c2', seg: [[-0.943, 0], [-0.943, 0.4]], dashed: true, color: 'green', label: '$50.8$', anchor: 'n', labelAt: 1}]}] },
        { say: "The total has mean fifty one and variance fifty times nought point nought nought nought nine, which is nought point nought four five. So z is minus nought point two over nought point two one two, about minus nought point nine four. The probability is about nought point one seven three.", t: R`$T \approx N(51, 0.045)$, $z \approx -0.943$, $P \approx 0.173$.`,
          do: [{answer: R`$T \approx N(51, 0.045)$; $P(Z < -0.943) \approx 0.173$`}, {draw: [{id: 'm2', point: [0, 0], color: 'white', label: '$51$', anchor: 's'}, {id: 'sh2', shade: {fn: Z, to2: '0', from: -3.4, to: -0.943}, color: 'green'}, {label: [-2.5, 0.12], text: '$0.173$', color: 'green'}]}], pause: 1.4 },
        { say: "The trap: giving the total a variance of n squared sigma squared, as if it were one bag multiplied by fifty. Fifty different bags aren't the same as one bag fifty times over.",
          do: [{math: R`\operatorname{Var}(T) = 50^2 \times 0.03^2`, id: 'bad'}, {strike: 'bad'}, {draw: [{id: 'wide', fn: 'exp(-x^2/100)/sqrt(100*pi)', domain: [-3.5, 3.5], color: 'pink', dashed: true}, {label: [2.6, 0.17], text: 'far too wide', color: 'pink'}]}] },
        { say: "So a total of n values is approximately normal with mean n mu and variance n sigma squared.",
          do: [{text: R`Total: $\sum X \approx N(n\mu, n\sigma^2)$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
