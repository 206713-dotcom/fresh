/* Elements lecture: Quality of tests (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-quality",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": 1.645,
   "ml": "",
   "sl": "σ"
  }
 ],
 "iv": {
  "1": [
   "normal",
   {
    "m": 0,
    "s": 1,
    "b": 0.6,
    "ml": "μ₁",
    "sl": "σ"
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "1-e^(-x)*(1+x+x^2/2+x^3/6+x^4/24+x^5/120)"
    ],
    "x": [
     0,
     12
    ],
    "y": [
     0,
     1.1
    ],
    "sx": 2,
    "sy": 0.25,
    "xl": "λ",
    "yl": "power"
   }
  ]
 },
 "hook": "So today, we're going to ask how good a hypothesis test actually is. Every test can get it wrong in two ways. It can reject a claim that was true, or it can miss a change that really happened. Think of a smoke alarm. It can go off when you're just making toast, or stay silent during a real fire. And by the end, you'll be able to work out the chance of each mistake, and the power of a test to spot a real change.",
 "ideas": [
  "So what's a Type One error? It's rejecting the null hypothesis when it's actually true: the alarm going off for toast. Its probability is called the size of the test. For a continuous test statistic, like a normal mean, the size is just the significance level. For a discrete one, like a Poisson count, it's the actual significance level, the probability of the critical region.",
  "A Type Two error is the other mistake. It's failing to reject the null hypothesis when it's actually false: the alarm staying quiet in a real fire. And here's the surprising part. You can't find its probability from the null hypothesis at all. It depends on what the true value of the parameter really is. So the question has to tell you a true value to work with.",
  "The power of a test is one minus the probability of a Type Two error. Put simply, it's the chance of correctly rejecting a null hypothesis that's false. So you calculate the probability of landing in the critical region, using the true value of the parameter, not the null one. High power is good: it means the test notices real changes.",
  "So how does power change? Have a look at the curve. When the true value is close to the null value, the power is low, because the change is hard to spot. As the true value moves further away, the power climbs towards one. That curve is the power function. You might be asked to plot a few points of it, or read it to say when a test does well.",
  "How do you choose between two tests? If they have the same size, pick the one with more power, because it's better at spotting real changes. That feels pretty reasonable. And there are two ways to boost power. Take a bigger sample. Or accept that tiny changes are always hard to detect, while big changes are easy."
 ],
 "examples": [
  {
   "q": "A test of $H_0: \\lambda = 2$ uses the critical region $X \\ge 6$, where $X \\sim \\text{Po}(\\lambda)$. Find the size of the test.",
   "steps": [
    "\\text{size} = P(X \\ge 6 \\mid \\lambda = 2)",
    "= 1 - 0.9834 = 0.0166"
   ],
   "a": "0.0166"
  },
  {
   "q": "For the same test, find the probability of a Type II error if in fact $\\lambda = 5$.",
   "steps": [
    "P(\\text{Type II}) = P(X \\le 5 \\mid \\lambda = 5)",
    "= 0.6160"
   ],
   "a": "0.6160"
  },
  {
   "q": "Hence find the power of the test when $\\lambda = 5$.",
   "steps": [
    "\\text{power} = 1 - 0.6160",
    "= 0.3840"
   ],
   "a": "0.3840"
  },
  {
   "q": "A sample of $16$ is taken from a normal population with standard deviation $4$, so $\\operatorname{Var}(\\bar X) = 1$. A test of $H_0: \\mu = 50$ against $H_1: \\mu > 50$ at the $5\\%$ level rejects $H_0$ when $\\bar x > 51.645$. Find the power of the test when $\\mu = 53$.",
   "steps": [
    "\\text{power} = P(\\bar X > 51.645 \\mid \\mu = 53)",
    "= P\\left(Z > \\dfrac{51.645 - 53}{1}\\right) = P(Z > -1.355)",
    "= 0.912"
   ],
   "a": "0.912",
   "say": [
    "Power is the chance of landing in the critical region when the true mean is fifty three.",
    "Standardise with the true mean: fifty one point six four five minus fifty three, over one, is minus one point three five five.",
    "The probability above minus one point three five five is nought point nine one two, so the test spots a change this big most of the time."
   ]
  }
 ]
});

/* The lesson's video, part by part (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  const b = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
  const po = (l, x) => Math.exp(-l) * Math.pow(l, x) / fact(x);
  const N = (n, f) => Array.from({length: n}, (_, i) => +f(i).toFixed(4));
  const L11 = N(11, (x) => x).map(String);
  const poB = (l) => N(11, (x) => po(l, x));
  const part = (l, a, c) => N(11, (x) => (x >= a && x <= c ? po(l, x) : 0));
  /* the sample mean's normal curve, centred on m with standard deviation 1 */
  const NORM = 'exp(-(x-m)^2/2)/sqrt(2*pi)', C = 21.645;
  /* the power of the one-tailed 5% test of the mean: Phi((x - c)/s), drawn with a close approximation to Phi */
  const POW = '1/(1+exp(-1.5957691*((x-c)/s+0.044715*((x-c)/s)^3)))';

  EL.lec.specs['fs1-quality'].video = {asks: 2, scenes: [
    {part: 'Type I errors and the size of a test', k: [0], layout: 'split',
      figure: {view: [-0.8, 10.8, -0.03, 0.26], axes: false},
      beats: [
        b("So today, we're going to ask how good a hypothesis test really is. And by the end, you'll be able to find the chance of each kind of wrong decision, and the power of a test to spot a real change.",
          [{title: 'Two ways to be wrong'}, {draw: {bars: {values: poB(3), x0: 0, width: 0.75}, color: 'muted', id: 'pv'}}]),
        b("Think of a smoke alarm. It can go off when you're only making toast. Or it can stay silent during a real fire. Both are mistakes, but they're very different mistakes.",
          [{math: R`\text{false alarm} \quad \text{or} \quad \text{missed fire}`}]),
        b("A hypothesis test can go wrong in the same two ways. Here's the whole picture in one table.",
          [{table: [['', R`$H_0$ true`, R`$H_0$ false`], [R`Reject $H_0$`, 'Type I error', 'correct'], [R`Accept $H_0$`, 'correct', 'Type II error']]}]),
        b("The null hypothesis is like, there's no fire. Rejecting it when it's actually true is a Type One error. That's the false alarm.",
          [{math: R`H_0: \text{no fire}. \quad \text{Reject a true } H_0 = \text{Type I}`, id: 'e1'}]),
        b("Accepting it when it's actually false is a Type Two error. That's the missed fire. In this part, we'll deal with Type One.",
          [{math: R`\text{Accept a false } H_0 = \text{Type II}`}, {highlight: 'e1'}], {pause: 1}),
        b("So how likely is a Type One error? We make one exactly when H nought is true, but our result lands in the critical region anyway. So its probability is the probability of the critical region, worked out with the H nought value.",
          [{math: R`P(\text{Type I}) = P(\text{reject } H_0 \mid H_0 \text{ true})`, id: 't1'}], {t: R`$P(\text{Type I error}) = P(\text{reject } H_0 \mid H_0 \text{ true})$`}),
        b("That probability has a name. It's called the size of the test.",
          [{text: 'This is the size of the test.', tone: 'accent', id: 'sz'}, {box: 'sz'}], {pause: 1.2}),
        b("Let's see one. A shop usually sells three umbrellas a day. After a rainy week, the manager thinks the rate has gone up. She tests H nought, lambda equals three, against H one, lambda greater than three, at the five percent level.",
          [{clear: 'board'}, {math: R`H_0: \lambda = 3, \quad H_1: \lambda > 3, \quad 5\%`}, {fade: 'pv'}, {draw: [{bars: {values: poB(3), labels: L11, x0: 0, width: 0.75}, id: 'pb'}, {bars: {values: part(3, 11, 11), x0: 0, width: 0.75}, color: 'pink', id: 'cr'}]}],
          {t: R`$H_0: \lambda = 3$ against $H_1: \lambda > 3$, at the $5\%$ level.`}),
        b("Under H nought, the count X is Po of three. The critical region is the most extreme high values, with total probability at most five percent.",
          [{highlight: 'pb'}, {draw: {label: [8, 0.2], text: R`$X \sim \text{Po}(3)$`, id: 'lp'}}]),
        b("P of X at least six is nought point zero eight three nine. That's too big. P of X at least seven is nought point zero three three five. That fits. So the critical region is X at least seven.",
          [{math: R`P(X \ge 6) = 0.0839, \quad P(X \ge 7) = 0.0335`}, {math: R`\text{critical region: } X \ge 7`, id: 'cr1'}, {animate: {id: 'cr', to: {bars: {values: part(3, 7, 10)}}, dur: 1.4}}], {pause: 1}),
        b("So what's the size? A Type One error happens if lambda really is three, but X lands at seven or more. The chance of that is nought point zero three three five, the pink bars.",
          [{math: R`\text{size} = P(X \ge 7 \mid \lambda = 3) = 0.0335`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Notice the size isn't five percent. A Poisson count jumps in whole steps, so we can't hit five percent exactly. Here the size is the actual significance level, and it's usually a bit below the nominal one.",
          [{math: R`0.0335 < 0.05`}, {highlight: 'cr'}]),
        b("For a continuous test, like a test on a normal mean, there are no jumps. The critical value can be placed to give exactly five percent. So there, the size is just the significance level.",
          [{math: R`\text{continuous: size} = 5\%; \quad \text{discrete: size} = \text{actual level}`}], {pause: 1}),
        b("Your turn. A different shop averages eight sales a day, and the owner fears the rate has dropped. Test H nought, lambda equals eight, against lambda less than eight, at five percent. Find the critical region and the size.",
          [{clear: 'board'}, {fade: 'lp'}, {animate: {id: 'pb', to: {bars: {values: poB(8)}}, dur: 1.4}}, {animate: {id: 'cr', to: {bars: {values: part(8, 11, 11)}}, dur: 0.5}},
            {try: R`Pause the video and try: $H_0: \lambda = 8$, $H_1: \lambda < 8$, $5\%$. Find the critical region and the size.`, seconds: 45}]),
        b("P of X up to three is nought point zero four two four, which is under five percent. P of X up to four is nought point zero nine nine six, which is over. So the critical region is X up to three, and the size is nought point zero four two four.",
          [{answer: R`$X \le 3$; size $= 0.0424$`}, {animate: {id: 'cr', to: {bars: {values: part(8, 0, 3)}}, dur: 1.4}}, {math: R`X \le 3, \quad \text{size} = 0.0424`}], {pause: 1.4}),
        b("Here's the slip. Writing the size of a Poisson test as nought point zero five. For a discrete test, the size is the probability of the critical region you actually use.",
          [{text: R`size $= 0.05$`, id: 'm'}, {strike: 'm'}, {text: R`size $= P(\text{critical region} \mid H_0) = 0.0424$`, tone: 'good'}, {highlight: 'cr'}]),
        b("So the takeaway. A Type One error rejects a true H nought, and its probability is the size of the test.",
          [{text: R`Type I: reject a true $H_0$. Its probability is the size.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Type II errors', k: [1], layout: 'split',
      figure: {view: [16.5, 26.5, -0.04, 0.48], axes: 'x'},
      beats: [
        b("So what about the other mistake? A Type Two error is accepting H nought when it's actually false. The missed fire.",
          [{title: 'Type II errors'}, {math: R`P(\text{Type II}) = P(\text{accept } H_0 \mid H_0 \text{ false})`}], {t: R`$P(\text{Type II error}) = P(\text{accept } H_0 \mid H_0 \text{ false})$`}),
        b("Here's a set up. A machine fills bags with a mean of twenty grams, and a standard deviation of three. We weigh a sample of nine bags, to test whether the mean has gone up.",
          [{math: R`H_0: \mu = 20, \quad H_1: \mu > 20`}]),
        b("The sample mean has standard deviation three over root nine, which is one. So under H nought, X bar is normal, with mean twenty and standard deviation one.",
          [{math: R`\bar X \sim N(20, 1^2)`}, {draw: [{fn: NORM, params: {m: 20}, domain: [16.5, 26.5], color: 'white', id: 'h0'}, {label: [20, 0.44], text: R`$H_0$`}]}], {t: R`Under $H_0$, $\bar X \sim N(20, 1^2)$.`}),
        b("At five percent, we reject when x bar is more than twenty plus one point six four four nine. That's twenty one point six four five.",
          [{math: R`\text{reject } H_0 \text{ if } \bar x > 21.645`, id: 'cv'},
            {draw: [{seg: [[C, 0], [C, 0.42]], color: 'muted', dashed: true}, {shade: {fn: NORM, to2: '0', from: C, to: 26}, params: {m: 20}, color: 'pink', id: 'sz'}]}], {t: R`Reject $H_0$ if $\bar x > 21.645$.`}),
        b("That pink tail is the size of the test. Five percent.", [{highlight: 'sz'}, {draw: {label: [23.6, 0.08], text: '$5\\%$', color: 'pink', id: 'szl'}}]),
        b("Now here's the question. What's the chance of a Type Two error? And here's the surprising part. You can't answer it yet.", [{math: R`P(\text{Type II}) = \;?`}], {pause: 1}),
        b("A Type Two error means H nought is false. But false how? The true mean could be twenty point one, or twenty five. Each gives a different answer. So you need a true value of the parameter.",
          [{fade: 'szl'}, {draw: [{fn: NORM, params: {m: 20.1}, domain: [16.5, 26.5], color: 'muted', dashed: true, id: 'g1'}, {fn: NORM, params: {m: 25}, domain: [16.5, 26.5], color: 'muted', dashed: true, id: 'g2'},
            {label: [25, 0.44], text: R`$\mu = 25$?`, id: 'g2l'}]}]),
        b("Suppose the true mean is twenty two. Then x bar really follows a normal curve centred on twenty two.",
          [{fade: 'g1'}, {fade: 'g2'}, {fade: 'g2l'}, {draw: [{fn: NORM, params: {m: 22}, domain: [16.5, 26.5], color: 'blue', id: 'h1'}, {label: [22.6, 0.44], text: R`$\mu = 22$`, color: 'blue', id: 'h1l'}]}]),
        b("We accept H nought whenever x bar is below twenty one point six four five. Under the true curve, that's this orange region. Its area is the probability of a Type Two error.",
          [{draw: {shade: {fn: NORM, to2: '0', from: 16.5, to: C}, params: {m: 22}, color: 'orange', id: 'beta'}}], {pause: 1}),
        b("Let's find it. Standardise twenty one point six four five, using the true mean, twenty two, and the standard deviation, one.",
          [{clear: 'board'}, {math: R`P(\bar X < 21.645 \mid \mu = 22) = P\left(Z < \dfrac{21.645 - 22}{1}\right)`}]),
        b("That's P of Z less than minus nought point three five five, which is nought point three six one three.",
          [{math: R`= P(Z < -0.355) = 0.3613`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("So more than a third of the time, this test would miss a real rise of two grams. That's well worth knowing before you trust it.",
          [{highlight: 'beta'}, {draw: {label: [21.3, 0.05], text: '$0.3613$', color: 'orange', anchor: 'w', id: 'bl'}}]),
        b("Watch what happens if the true mean is further away, say twenty three. The orange region shrinks.",
          [{fade: 'bl'}, {animate: {id: 'h1', to: {params: {m: 23}}, dur: 1.6}}, {animate: {id: 'beta', to: {params: {m: 23}}, dur: 1.6}}, {animate: {id: 'h1l', to: {label: [23.6, 0.44]}, dur: 1.6}}]),
        b("Your turn. Find the probability of a Type Two error when the true mean is twenty three.",
          [{try: R`Pause the video and try: $P(\bar X < 21.645 \mid \mu = 23)$.`, seconds: 30}]),
        b("Twenty one point six four five minus twenty three is minus one point three five five. P of Z below that is nought point zero eight seven seven.",
          [{answer: R`$P(Z < -1.355) = 0.0877$`}, {math: R`P(Z < -1.355) = 0.0877`}, {draw: {label: [21.3, 0.05], text: '$0.0877$', color: 'orange', anchor: 'w', id: 'bl2'}}], {pause: 1.4}),
        b("It works the same way for a Poisson test. For the umbrella shop, the critical region was X at least seven. If the true rate is five, a Type Two error means X is six or less, with lambda equal to five.",
          [{clear: 'all'}, {math: R`P(X \le 6 \mid \lambda = 5) = 0.7622`, id: 'a2'}, {box: 'a2'},
            {draw: [{bars: {values: poB(5).slice(0, 10), labels: L11.slice(0, 10), x0: 17, width: 0.75}, id: 'qb'}, {bars: {values: part(5, 0, 6).slice(0, 10), x0: 17, width: 0.75}, color: 'orange', id: 'ac'},
              {label: [25, 0.3], text: R`$\lambda = 5$`, id: 'ql'}]}], {pause: 1.2}),
        b("That's high. A rise from three to five a day is easy to miss with only one day's count.", [{highlight: 'ac'}]),
        b("Here's the slip. Using the H nought value for a Type Two error. With lambda three, you'd get nought point nine six six five, which is just one minus the size. A Type Two error must use the true value.",
          [{math: R`P(X \le 6 \mid \lambda = 3) = 0.9665`, id: 'm'}, {strike: 'm'}, {fade: 'ql'}, {animate: {id: 'qb', to: {bars: {values: poB(3).slice(0, 10)}}, dur: 1.4}}, {animate: {id: 'ac', to: {bars: {values: part(3, 0, 6).slice(0, 10)}}, dur: 1.4}},
            {draw: {label: [23.6, 0.36], text: R`$\lambda = 3$: wrong value`, color: 'pink', id: 'ql3'}}]),
        b("So the takeaway. A Type Two error accepts a false H nought, and its probability needs the true value of the parameter.",
          [{text: R`Type II: accept a false $H_0$. Use the true value.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Power', k: [2], layout: 'split',
      figure: {view: [16.5, 26.5, -0.04, 0.48], axes: 'x'},
      beats: [
        b("Now turn it round. Instead of asking how often a test misses a real change, ask how often it catches one. That's called the power of the test.",
          [{title: 'Power'}, {draw: {fn: NORM, params: {m: 22}, domain: [16.5, 26.5], color: 'muted', id: 'pv'}}]),
        b("Power is one minus the probability of a Type Two error. Put simply, it's the chance of rejecting H nought when H nought is false.",
          [{math: R`\text{power} = 1 - P(\text{Type II}) = P(\text{reject } H_0 \mid H_0 \text{ false})`, id: 'pw'}, {box: 'pw'}], {pause: 1.4}),
        b("So why one minus? Once H nought is false, there are only two possible outcomes. We reject it, which is right, or we accept it, which is a Type Two error. So the two chances add up to one.",
          [{math: R`P(\text{reject}) + P(\text{accept}) = 1`}]),
        b("Here's the bag test again. The white curve is H nought, the dashed line is the critical value, and the blue curve is the truth, with a mean of twenty two.",
          [{fade: 'pv'}, {draw: [{fn: NORM, params: {m: 20}, domain: [16.5, 26.5], color: 'white'}, {seg: [[C, 0], [C, 0.42]], color: 'muted', dashed: true},
            {fn: NORM, params: {m: 22}, domain: [16.5, 26.5], color: 'blue', id: 'h1'}]}]),
        b("Power is the green area. It's the part of the true curve that lies in the critical region.",
          [{draw: {shade: {fn: NORM, to2: '0', from: C, to: 26.5}, params: {m: 22}, color: 'green', id: 'pow'}}]),
        b("For a true mean of twenty two, that's one minus nought point three six one three, which is nought point six three eight seven.",
          [{math: R`\text{power} = 1 - 0.3613 = 0.6387`}]),
        b("Now slide the true mean. Closer to twenty, and the green area shrinks.",
          [{animate: {id: 'h1', to: {params: {m: 20.8}}, dur: 1.8}}, {animate: {id: 'pow', to: {params: {m: 20.8}}, dur: 1.8}}]),
        b("Further away, and it grows, until almost the whole true curve is in the critical region.",
          [{animate: {id: 'h1', to: {params: {m: 24}}, dur: 2}}, {animate: {id: 'pow', to: {params: {m: 24}}, dur: 2}}], {pause: 1}),
        b("So power isn't one number. It depends on the true value. And high power is good: if something really has changed, the test will very probably notice.", [{highlight: 'pow'}]),
        b("Let's do a Poisson one in full. The umbrella test, with critical region X at least seven. Find the power if the true rate is five a day.",
          [{clear: 'all'}, {text: R`Critical region $X \ge 7$. Find the power when $\lambda = 5$.`},
            {draw: [{bars: {values: poB(5).slice(0, 10), labels: L11.slice(0, 10), x0: 17, width: 0.75}, id: 'pb'}, {bars: {values: part(5, 7, 10).slice(0, 10), x0: 17, width: 0.75}, color: 'green', id: 'pr'}]}]),
        b("Power is the probability of the critical region, using the true value. So we want P of X at least seven, when lambda is five. That's the green bars.",
          [{math: R`\text{power} = P(X \ge 7 \mid \lambda = 5)`}]),
        b("That's one minus P of X up to six, with lambda five. Which is one minus nought point seven six two two.",
          [{math: R`= 1 - P(X \le 6 \mid \lambda = 5) = 1 - 0.7622`}]),
        b("So the power is nought point two three seven eight.",
          [{math: R`= 0.2378`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Find the power when the true rate is seven a day.",
          [{try: R`Pause the video and try: the power when $\lambda = 7$.`, seconds: 30}]),
        b("It's one minus P of X up to six, with lambda seven. That's one minus nought point four four nine seven, which is nought point five five zero three.",
          [{answer: R`$1 - P(X \le 6 \mid \lambda = 7) = 1 - 0.4497 = 0.5503$`}, {animate: {id: 'pb', to: {bars: {values: poB(7).slice(0, 10)}}, dur: 1.5}}, {animate: {id: 'pr', to: {bars: {values: part(7, 7, 10).slice(0, 10)}}, dur: 1.5}}], {pause: 1.4}),
        b("Even at more than twice the usual rate, the test only catches it about half the time. One day of data just isn't much to go on.",
          [{highlight: 'pr'}, {draw: {label: [25, 0.3], text: '$0.5503$', color: 'green', id: 'p7'}}]),
        b("Here's a common mix up. Power is not one minus the size. One minus the size is the chance of rightly accepting a true H nought. Power is about a false H nought.",
          [{clear: 'board'}, {text: R`power $= 1 - \text{size}$`, id: 'm'}, {strike: 'm'}, {text: R`power $= 1 - P(\text{Type II})$, at the true value`, tone: 'good'}]),
        b("So the takeaway. Power is the chance of landing in the critical region, worked out with the true value.",
          [{text: 'Power: the probability of the critical region, using the true value.', id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'The power function', k: [3], layout: 'split',
      figure: {view: [0, 11, -0.06, 1.1], axes: true, axisLabels: [R`\lambda`, R`\text{power}`], ticks: [1, 0.2]},
      beats: [
        b("We've seen that power depends on the true value. So why not draw it, for every possible true value? That graph is called the power function.",
          [{title: 'The power function'}, {draw: {fn: '1-exp(-x)*(1+x+x^2/2+x^3/6+x^4/24+x^5/120+x^6/720)', domain: [0, 11], color: 'muted', id: 'pv'}}]),
        b("For the umbrella test, the power at a true rate lambda is P of X at least seven. That's one minus P of X up to six, worked out with that lambda.",
          [{math: R`\text{power}(\lambda) = 1 - P(X \le 6 \mid \lambda)`}]),
        b("Let's build it from a table of values, using the calculator for each lambda.",
          [{table: [[R`$\lambda$`, 'power', R`$\lambda$`, 'power'], ['3', '0.034', '7', '0.550'], ['5', '0.238', '10', '0.870'], ['6', '0.394', '', '']]}]),
        b("Plot each point.",
          [{fade: 'pv'}, {draw: [[3, 0.0335], [5, 0.2378], [6, 0.3937], [7, 0.5503], [10, 0.8699]].map((p, i) => ({point: p, color: 'yellow', id: 'q' + i}))}]),
        b("And join them with a smooth curve. That's the power function of this test.",
          [{draw: {fn: '1-exp(-x)*(1+x+x^2/2+x^3/6+x^4/24+x^5/120+x^6/720)', domain: [0, 11], color: 'blue', id: 'pf'}}], {pause: 1}),
        b("So what does the shape tell us? At lambda equals three, the H nought value, the power equals the size, nought point zero three three five. That's no accident. At the H nought value, rejecting is a Type One error.",
          [{draw: {point: [3, 0.0335], color: 'pink', label: 'size', id: 'sz'}}]),
        b("As the true rate moves above three, the power climbs in an S shape, heading towards one. Big changes are easy to spot. Small ones are hard.", [{highlight: 'pf'}], {pause: 1}),
        b("And below three? The test is one tailed, upwards, so for a true rate below three the power is tiny. At lambda equals two, it's under half a percent. The test was never built to spot a fall.",
          [{draw: [{point: [2, 0.0045], color: 'pink', id: 'p2'}, {label: [1.5, 0.17], text: R`$\lambda = 2$: $0.0045$`, color: 'pink', id: 'p2l'}]}]),
        b("Let's find a new point. Find the power when lambda is eight.",
          [{clear: 'board'}, {math: R`\text{power}(8) = 1 - P(X \le 6 \mid \lambda = 8)`}]),
        b("P of X up to six, with lambda eight, is nought point three one three four. So the power is nought point six eight six six.",
          [{math: R`= 1 - 0.3134 = 0.6866`, id: 'a1'}, {box: 'a1'}, {draw: {point: [8, 0.6866], color: 'green', id: 'p8'}}], {pause: 1.4}),
        b("And here's a typical exam question. What's the smallest whole number rate for which the power is more than a half? Read across from a half.",
          [{draw: {seg: [[0, 0.5], [11, 0.5]], color: 'muted', dashed: true}}]),
        b("At six the power is nought point three nine four, and at seven it's nought point five five zero. So the answer is seven.",
          [{math: R`\lambda = 7`, id: 'a2'}, {box: 'a2'}, {highlight: 'q3'}], {pause: 1.2}),
        b("Your turn. Find the power when lambda is four.",
          [{try: R`Pause the video and try: the power when $\lambda = 4$.`, seconds: 25}]),
        b("It's one minus P of X up to six, with lambda four. That's one minus nought point eight eight nine three, which is nought point one one zero seven.",
          [{answer: R`$1 - 0.8893 = 0.1107$`}, {draw: {point: [4, 0.1107], color: 'green', id: 'p4'}}], {pause: 1.4}),
        b("Here's the slip. Thinking the power function starts at nought at the H nought value. It doesn't. There, it equals the size of the test.",
          [{text: R`power at $\lambda = 3$ is $0$`, id: 'm'}, {strike: 'm'}, {text: R`power at $\lambda = 3$ is the size, $0.0335$`, tone: 'good'}]),
        b("So the takeaway. The power function shows how the power changes with the true value. It equals the size at H nought, and climbs towards one as the truth moves away.",
          [{text: R`Power function: equals the size at $H_0$, rises towards $1$.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Comparing tests', k: [4], layout: 'split',
      figure: {view: [18.5, 25, -0.06, 1.1], axes: true, axisLabels: [R`\mu`, R`\text{power}`], ticks: [1, 0.2]},
      beats: [
        b("Last part. Suppose two tests have the same size, so the same chance of a false alarm. How do we choose between them?",
          [{title: 'Comparing tests'}, {math: R`\text{size}_A = \text{size}_B \;\Rightarrow\; ?`}]),
        b("Pick the one with more power. If the risk of a false alarm is the same, you want the test that's better at catching real changes.",
          [{text: 'Same size? Choose the more powerful test.', tone: 'accent', id: 'r1'}, {box: 'r1'}], {pause: 1.2}),
        b("Back to the bags. With nine bags, here's the power function of the five percent test, plotted against the true mean.",
          [{draw: [{fn: POW, params: {c: 21.6449, s: 1}, domain: [18.5, 25], color: 'blue', id: 'a'}, {label: [23.6, 0.7], text: R`$n = 9$`, color: 'blue'}]}]),
        b("Now weigh thirty six bags instead. The standard error halves, from one to a half. So the critical value moves in, to twenty point eight two two.",
          [{math: R`c = 20 + 1.6449 \times \dfrac{3}{\sqrt{36}} = 20.822`}], {t: R`$c = 20 + 1.6449 \times \frac{3}{\sqrt{36}} = 20.822$`}),
        b("Watch the power function change. It still starts at five percent when the mean is twenty, but now it climbs much more steeply.",
          [{draw: {fn: POW, params: {c: 21.6449, s: 1}, domain: [18.5, 25], color: 'green', id: 'b'}}, {animate: {id: 'b', to: {params: {c: 20.8224, s: 0.5}}, dur: 2.2}, at: 1.4},
            {draw: {label: [20.3, 0.9], text: R`$n = 36$`, color: 'green'}, at: 3.6}], {pause: 1}),
        b("So at a true mean of twenty one, compare. With nine bags, the power is nought point two six. With thirty six bags, it's nought point six four.",
          [{draw: [{seg: [[21, 0], [21, 0.6387]], color: 'muted', dashed: true}, {point: [21, 0.2595], color: 'blue'}, {point: [21, 0.6387], color: 'green'}]},
            {table: [['', R`$n = 9$`, R`$n = 36$`], [R`power at $\mu = 21$`, '0.259', '0.639']]}]),
        b("So why does more data help? A bigger sample makes x bar less spread out. The H nought curve and the true curve overlap less, so they're easier to tell apart.", [{math: R`\text{SD of } \bar X = \dfrac{\sigma}{\sqrt n}`}, {highlight: 'b'}], {pause: 1}),
        b("So power rises with the sample size. And, as we saw, it rises as the true value moves further from H nought.",
          [{list: ['Power rises with the sample size.', R`Power rises as the true value moves away from $H_0$.`]}, {highlight: 'b'}]),
        b("Here's an exam style question. Test A uses nine bags and test B uses thirty six. Both have size five percent. Which is better at detecting a true mean of twenty two?",
          [{clear: 'board'}, {text: R`Size $5\%$: test A has $n = 9$, test B has $n = 36$. Which is better when $\mu = 22$?`}, {draw: {seg: [[22, 0], [22, 1]], color: 'muted', dashed: true, id: 'v22'}}]),
        b("For test A, the power is P of x bar more than twenty one point six four five, when the mean is twenty two. We found that's nought point six three nine.",
          [{math: R`\text{A: } P(\bar X > 21.645 \mid \mu = 22) = 0.639`}, {draw: {point: [22, 0.6387], color: 'blue', label: '$0.639$', anchor: 'e', id: 'pa'}}]),
        b("For test B, x bar has standard deviation a half. So the power is P of Z more than twenty point eight two two minus twenty two, over a half. That's P of Z more than minus two point three five five, which is nought point nine nine one.",
          [{math: R`\text{B: } P\left(Z > \dfrac{20.822 - 22}{0.5}\right) = P(Z > -2.355) = 0.991`}, {draw: {point: [22, 0.9907], color: 'green', label: '$0.991$', anchor: 'e', id: 'pbb'}}]),
        b("Same size, more power. So test B is better.",
          [{text: 'Test B: same size, more power.', tone: 'good', id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Find the power of test B when the true mean is twenty point five.",
          [{try: R`Pause the video and try: the power of test B when $\mu = 20.5$.`, seconds: 30}]),
        b("Standardise: twenty point eight two two minus twenty point five, over a half, is nought point six four five. P of Z more than that is nought point two five nine.",
          [{answer: R`$P(Z > 0.645) = 0.259$`}, {draw: {point: [20.5, 0.2597], color: 'green', label: '$0.259$', anchor: 'w', id: 'p205'}}], {pause: 1.4}),
        b("But more data has a cost. More bags means more time and more money. In real life you balance power against the price of the data.",
          [{math: R`\text{more power} \leftrightarrow \text{more data, more cost}`}]),
        b("There's one more lever. Raising the significance level makes the critical region bigger, so the power goes up. But so does the chance of a Type One error. You can't shrink both mistakes without more data.",
          [{math: R`\text{level} \uparrow \;\Rightarrow\; \text{power} \uparrow, \ P(\text{Type I}) \uparrow`},
            {draw: [{fn: POW, params: {c: 21.2816, s: 1}, domain: [18.5, 25], color: 'orange', dashed: true, id: 'c10'}, {label: [23.6, 0.45], text: R`$n = 9$ at $10\%$`, color: 'orange', id: 'c10l'}]}]),
        b("Here's the slip. Comparing tests of different sizes by their power alone. A test with a bigger size rejects more often, including when it shouldn't, so of course it looks more powerful.",
          [{clear: 'board'}, {text: 'Test C rejects more often, so it is better.', id: 'm'}, {strike: 'm'}, {text: 'Compare power only between tests of the same size.', tone: 'good'}]),
        b("So the takeaway. For tests of the same size, the more powerful test is better, and power grows with the sample size.",
          [{text: 'Same size: more power is better. Power grows with $n$.', id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]}
  ]};
})();
