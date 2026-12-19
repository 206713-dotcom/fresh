/* Elements lecture: Chi-squared tests (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-chi",
 "viz": [
  "table",
  {
   "h": [
    "",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6"
   ],
   "r": [
    [
     "O",
     "8",
     "12",
     "9",
     "11",
     "6",
     "14"
    ],
    [
     "E",
     "10",
     "10",
     "10",
     "10",
     "10",
     "10"
    ]
   ],
   "side": true
  }
 ],
 "iv": {
  "5": [
   "table",
   {
    "h": [
     "",
     "A",
     "B",
     "total"
    ],
    "r": [
     [
      "X",
      "18",
      "22",
      "40"
     ],
     [
      "Y",
      "12",
      "68",
      "80"
     ],
     [
      "total",
      "30",
      "90",
      "120"
     ]
    ],
    "side": true,
    "hl": [
     [
      0,
      1
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to test whether a model really fits some data. Is a dice fair? Is choice of subject linked to year group? And by the end, you'll be able to carry out a full chi-squared test, for a distribution or for a table. The statistic we'll use was introduced by Karl Pearson in 1900, and the idea is simple. Compare what you observed with what the model expects, and ask whether the gaps are too big to be chance.",
 "ideas": [
  "So what are we actually testing? The null hypothesis says the model fits: the dice is fair, or the data follow a Poisson distribution. For a table, it says the two factors are independent. The alternative just says they don't. Write them in words, in context. There's no parameter here, so don't write a Greek letter.",
  "Here's the test statistic. For every class, take observed minus expected, square it, and divide by expected. Then add them all up. Small values mean a good fit, and big values mean the model's struggling. If your value is bigger than the chi-squared critical value, reject the null hypothesis. Or get the p-value from your calculator, and reject if it's below the significance level.",
  "So where do the expected frequencies come from? Multiply the total frequency by the model's probability for each class. For a fair dice, every face gets a sixth. For a binomial, a Poisson or a geometric, use their formulas. But here's the trap. The last class is often open, like four or more. It must take all the remaining probability, so the expected frequencies add up to the total.",
  "Every expected frequency must be at least five. Why? The chi-squared distribution is only an approximation, and it breaks down when expected values are small. So if a class has an expected value under five, combine it with a neighbouring class. Combine the observed values in the same way, and do it before you calculate.",
  "Now the degrees of freedom. Start with the number of classes, after combining. Take away one, because the totals have to match. Then take away one more for each parameter you estimated from the data. So if you estimated lambda from the sample mean to fit a Poisson, that's another one gone. Questions check this carefully, so say which parameters you estimated.",
  "For a contingency table, the expected frequency in each cell is the row total times the column total, over the grand total. Have a look at the table: each cell's expected value comes straight from its row and its column. The degrees of freedom are the number of rows minus one, times the number of columns minus one. And the null hypothesis is that the two factors are independent."
 ],
 "examples": [
  {
   "q": "A dice is rolled $60$ times, giving $8, 12, 9, 11, 6, 14$. Find $X^2$ and test at the $5\\%$ level whether the dice is fair.",
   "steps": [
    "E = 10 \\text{ for each face}",
    "X^2 = \\tfrac{4 + 4 + 1 + 1 + 16 + 16}{10} = 4.2",
    "\\nu = 5,\\ \\chi^2_5(5\\%) = 11.07: \\ 4.2 < 11.07 \\text{, no evidence of bias}"
   ],
   "a": "4.2"
  },
  {
   "q": "How many degrees of freedom does a $3 \\times 4$ contingency table have?",
   "steps": [
    "\\nu = (r - 1)(c - 1)",
    "= 2 \\times 3 = 6"
   ],
   "a": "6"
  },
  {
   "q": "A cell has row total $40$ and column total $30$, and the grand total is $120$. Find its expected frequency.",
   "steps": [
    "E = \\dfrac{40 \\times 30}{120}",
    "= 10"
   ],
   "a": "10"
  },
  {
   "q": "A geometric model $\\text{Geo}(0.5)$ is fitted to $80$ observations, with classes $1$, $2$, $3$ and $x \\ge 4$. Find the expected frequencies.",
   "steps": [
    "P(1) = 0.5,\\quad P(2) = 0.25,\\quad P(3) = 0.125",
    "P(X \\ge 4) = 0.5^3 = 0.125",
    "E = 40,\\ 20,\\ 10,\\ 10"
   ],
   "a": "40,\\ 20,\\ 10,\\ 10",
   "say": [
    "The first three probabilities are a half, a quarter and an eighth.",
    "The open class takes the rest: four or more means the first three trials failed, so it's a half cubed, an eighth.",
    "Multiply each by eighty to get forty, twenty, ten and ten. Notice they add up to eighty."
   ]
  },
  {
   "q": "A Poisson model, with $\\lambda = 1.2$ estimated from $100$ observations, gives expected frequencies $30.12$, $36.14$, $21.69$, $8.67$ and $3.38$ for $x = 0, 1, 2, 3$ and $x \\ge 4$. How many degrees of freedom does the test have?",
   "steps": [
    "3.38 < 5 \\text{, so combine } x = 3 \\text{ and } x \\ge 4: \\ 12.05",
    "4 \\text{ classes remain}",
    "\\nu = 4 - 1 - 1 = 2 \\quad (\\lambda \\text{ was estimated})"
   ],
   "a": "2",
   "say": [
    "The last expected frequency is under five, so combine it with the one before, giving twelve point nought five.",
    "That leaves four classes.",
    "Take one for the total and one more because lambda was estimated from the data, so there are two degrees of freedom."
   ]
  }
 ]
});

/* The video, written by hand in short parts, one syllabus point each (js/vx/build.js uses it in place of the lecture's own scenes). */
(function () {
  const R = String.raw;
  // chi-squared density with 3 degrees of freedom, drawn in part 1's frame: x = 0.4 + 0.33 u, y = 110 f(u)
  const C3 = '110*sqrt((x-0.4)/0.33)*exp(-(x-0.4)/0.66)/sqrt(2*pi)';
  // a stacked 100% bar: counts -> rects from x = 0 to 10 at height y
  const stack = (ids, counts, y, cols) => { const tot = counts.reduce((a, b) => a + b, 0); let x = 0;
    return counts.map((c, i) => { const w = 10 * c / tot, it = {id: ids[i], rect: [[x, y], w, 0.8], fill: true, color: cols[i]}; x += w; return it; }); };
  const restack = (ids, counts, y) => { const tot = counts.reduce((a, b) => a + b, 0); let x = 0;
    return counts.map((c, i) => { const w = 10 * c / tot, a = {animate: {id: ids[i], to: {rect: [[x, y], w, 0.8]}, dur: 1.6}}; x += w; return a; }); };
  const COLS = ['blue', 'yellow', 'pink'];
  EL.lec.specs['fs1-chi'].video = { asks: 2, scenes: [

    { part: 'Measuring how badly a model fits', k: [0, 1], layout: 'split',
      figure: { view: [-0.3, 4.8, -4, 33] },
      beats: [
        { say: "So today, we're going to test whether a model really fits some data. And by the end, you'll be able to find expected frequencies, combine small classes, count degrees of freedom, and run a chi-squared test, including on a table of two factors.",
          do: [{title: 'Measuring how badly a model fits'}, {draw: [{id: 'pc', fn: C3, domain: [0.4, 4.69], color: 'muted'}, {id: 'pt', shade: {fn: C3, to2: '0', from: 2.979, to: 4.69}, color: 'pink'}]}] },
        { say: "A spinner has four colours, and it's meant to be fair. Spin it eighty times. Here's what happened.",
          do: [{clear: 'figure'}, {table: [['colour', 'red', 'blue', 'green', 'yellow'], ['observed $O$', '26', '18', '14', '22']]}, {draw: {id: 'o', bars: {values: [26, 18, 14, 22], x0: 1, width: 0.6, labels: ['red', 'blue', 'green', 'yellow']}}}] },
        { say: "If it's fair, we'd expect a quarter of eighty, twenty of each. That's the expected frequency, E.",
          do: [{draw: {id: 'e', seg: [[0.5, 20], [4.5, 20]], dashed: true, color: 'yellow', label: '$E = 20$', anchor: 'w', labelAt: 0}}, {table: [['expected $E$', '20', '20', '20', '20']]}] },
        { say: "The bars don't sit exactly on the line. But they never would, even for a fair spinner. So the real question is: are these gaps bigger than chance would make?",
          do: [{text: 'Are the gaps bigger than chance would make?', tone: 'accent'}, {draw: [
            {id: 'g1', seg: [[1, 20], [1, 26]], color: 'pink', label: '$+6$', anchor: 'e', labelAt: 0.5},
            {id: 'g2', seg: [[2, 18], [2, 20]], color: 'pink', label: '$-2$', anchor: 'n', labelAt: 1},
            {id: 'g3', seg: [[3, 14], [3, 20]], color: 'pink', label: '$-6$', anchor: 'e', labelAt: 0.5},
            {id: 'g4', seg: [[4, 20], [4, 22]], color: 'pink', label: '$+2$', anchor: 'n', labelAt: 1}]}] },
        { say: "We need one number that measures the total misfit. Let's build it. Start with the gaps, O minus E: six, minus two, minus six, two.", t: R`$O - E$: $6, -2, -6, 2$.`,
          do: [{clear: 'board'}, {math: R`O - E: \quad 6, \ -2, \ -6, \ 2`, id: 'g'}, {highlight: 'g1'}, {highlight: 'g2'}, {highlight: 'g3'}, {highlight: 'g4'}] },
        { say: "Add them and you get zero. They always add to zero, because the totals match. So square them first. That makes them all count, and big gaps count extra.",
          do: [{math: R`(O - E)^2: \quad 36, \ 4, \ 36, \ 4`, id: 'g2'}] },
        { say: "Now, a gap of six is huge when you expected twenty. But if you expected a thousand, a gap of six is nothing. So divide each squared gap by E, to judge it against the size of the cell.",
          do: [{math: R`\frac{(O - E)^2}{E}: \quad 1.8, \ 0.2, \ 1.8, \ 0.2`, id: 'g3'}] },
        { say: "Add them up. That's the chi-squared statistic. Here it's four.", t: R`$X^2 = \sum\frac{(O - E)^2}{E} = 4$`,
          do: [{math: R`X^2 = \sum \frac{(O - E)^2}{E} = 4`, id: 'x2'}, {box: 'x2'}], pause: 1.4 },
        { say: "So is four big? We compare it with a chi-squared distribution. For four classes it has three degrees of freedom, and we'll see why in part four. The five percent critical value is seven point eight one five.", t: R`$\nu = 3$: the 5% critical value is $7.815$.`,
          do: [{clear: 'all'}, {math: R`H_0: \text{the spinner is fair} \qquad H_1: \text{it is not}`, id: 'h'}, {math: R`\chi^2_3(5\%) = 7.815`, id: 'cv'},
            {draw: [{id: 'ax', seg: [[0.3, 0], [4.75, 0]], color: 'muted'}, {id: 'cc', fn: C3, domain: [0.4, 4.69]}, {label: [1.15, 25], text: '$\\chi^2_3$', anchor: 'e'},
              {id: 'tail', shade: {fn: C3, to2: '0', from: 2.979, to: 4.69}, color: 'pink'}, {id: 'cvp', point: [2.979, 0], color: 'pink', label: '$7.815$', anchor: 's'},
              {id: 'x2p', point: [1.72, 0], label: '$X^2 = 4$', anchor: 's'}]}] },
        { say: "Four is less than seven point eight one five. So we don't reject H nought. There isn't enough evidence that the spinner is unfair.", t: R`$4 < 7.815$: do not reject $H_0$.`,
          do: [{highlight: 'x2p'}, {math: R`4 < 7.815 \;\Rightarrow\; \text{do not reject } H_0`, id: 'dec'}, {text: 'Not enough evidence that the spinner is unfair.', tone: 'good', id: 'ctx'}, {box: 'ctx'}], pause: 1.4 },
        { say: "So here's the shape of every test in this lesson. H nought says the model fits. H one says it doesn't. Big X squared means a bad fit, so we reject when X squared is bigger than the critical value, or when its p-value is below the significance level.",
          do: [{clear: 'board'}, {list: ['$H_0$: the model fits. $H_1$: it does not.', R`$X^2 = \sum\frac{(O - E)^2}{E}$`, 'Reject $H_0$ if $X^2 >$ the critical value.']}, {draw: {id: 'rj', label: [3.75, 6], text: 'reject $H_0$', color: 'pink'}}] },
        { say: "Your turn. The same spinner on another day gives thirty, twelve, fifteen and twenty three. Find X squared and test at five percent.",
          do: [{try: 'Pause the video and try: $O = 30, 12, 15, 23$; $E = 20$ each. Test at 5%.', seconds: 30}] },
        { say: "The gaps are ten, minus eight, minus five and three. Squared, a hundred, sixty four, twenty five and nine, which add to a hundred and ninety eight. Divide by twenty: nine point nine. That's more than seven point eight one five, so reject H nought. There is evidence the spinner isn't fair.", t: R`$X^2 = \frac{198}{20} = 9.9 > 7.815$: evidence it is not fair.`,
          do: [{answer: R`$X^2 = \frac{100 + 64 + 25 + 9}{20} = 9.9 > 7.815$: reject; evidence it is not fair.`}, {fade: 'x2p'}, {draw: {id: 'x9', point: [3.667, 0], label: '$9.9$', anchor: 's'}}], pause: 1.4 },
        { say: "The slip to avoid: dividing by O instead of E. The E is what the model predicts, and that's what we measure against.",
          do: [{math: R`\sum\frac{(O - E)^2}{O}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So X squared adds up each squared gap, scaled by what was expected. Big means a bad fit.",
          do: [{text: R`$X^2 = \sum\frac{(O - E)^2}{E}$: big means a bad fit.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Expected frequencies from a model', k: [2], layout: 'split',
      figure: { view: [-0.6, 4.6, -0.03, 0.47] },
      beats: [
        { say: "Usually the model isn't just equal shares. It's a distribution: binomial, Poisson, geometric, or discrete uniform. So how do we get E?",
          do: [{title: 'Expected frequencies from a model'}, {math: R`\text{B}(n, p), \ \ \text{Po}(\lambda), \ \ \text{Geo}(p), \ \ \text{uniform} \;\longrightarrow\; E = \, ?`}] },
        { say: "Simple. Each expected frequency is the total number of observations, times the model's probability for that class.", t: R`$E = \text{total} \times P(\text{class})$`,
          do: [{math: R`E = \text{total} \times P(\text{class})`, id: 'r'}, {box: 'r'}], pause: 1.2 },
        { say: "Here's an example. A hundred and twenty observations, and the model is Poisson with mean one point five. The classes are nought, one, two, three, and four or more.", t: R`$120$ observations; model $\text{Po}(1.5)$; classes $0, 1, 2, 3, \ge 4$.`,
          do: [{clear: 'board'}, {math: R`n = 120, \quad X \sim \text{Po}(1.5), \quad x = 0, 1, 2, 3, \ge 4`}] },
        { say: "Here are the model's probabilities for nought to three.",
          do: [{draw: {id: 'p', bars: {values: [0.2231, 0.3347, 0.251, 0.1255, 0], x0: 0, width: 0.6, labels: ['0', '1', '2', '3', '$\\ge 4$']}}}] },
        { say: "Now the last class. It's not just four. It's four or more: five, six, everything to infinity. So it takes all the probability that's left.",
          do: [{draw: {id: 'last', bars: {values: [0, 0, 0, 0, 0.0656], x0: 0, width: 0.6}, color: 'orange'}}] },
        { say: "That's one minus the other four probabilities, which is nought point nought six five six.", t: R`$P(X \ge 4) = 1 - 0.9344 = 0.0656$`,
          do: [{math: R`P(X \ge 4) = 1 - P(X \le 3) = 0.0656`}] },
        { say: "Then multiply each by a hundred and twenty. Twenty six point seven eight, forty point one six, thirty point one two, fifteen point oh six and seven point eight eight.",
          do: [{table: [['$x$', '0', '1', '2', '3', '$\\ge 4$'], ['$E$', '26.78', '40.16', '30.12', '15.06', '7.88']], id: 'tb'}, {draw: [{label: [0, 0.2231], text: '$26.78$', anchor: 'n'}, {label: [1, 0.3347], text: '$40.16$', anchor: 'n'}, {label: [2, 0.251], text: '$30.12$', anchor: 'n'}, {label: [3, 0.1255], text: '$15.06$', anchor: 'n'}, {label: [4, 0.0656], text: '$7.88$', anchor: 'n', color: 'orange'}]}] },
        { say: "A good check: the expected frequencies must add up to the total, a hundred and twenty. If yours don't, the last class probably isn't open.", do: [{math: R`26.78 + 40.16 + 30.12 + 15.06 + 7.88 = 120`, note: 'check'}] },
        { say: "And they don't have to be whole numbers. Expected frequencies are averages, so keep the decimals.", do: [{highlight: 'tb'}] },
        { say: "Your turn. A geometric model with p equal to nought point four is fitted to fifty observations, with classes one, two, three, and four or more. Find the expected frequencies.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $\\text{Geo}(0.4)$, $50$ observations; classes $1, 2, 3, \\ge 4$. Find $E$.', seconds: 30},
            {draw: [{id: 'gb', bars: {values: [0.4, 0.24, 0.144, 0], x0: 0.5, width: 0.6, labels: ['1', '2', '3', '$\\ge 4$']}}, {id: 'g4', bars: {values: [0, 0, 0, 0.216], x0: 0.5, width: 0.6}, color: 'orange'}]}] },
        { say: "The probabilities are nought point four, nought point two four, nought point one four four, and for four or more, nought point six cubed, nought point two one six. Times fifty: twenty, twelve, seven point two and ten point eight.", t: R`$P$: $0.4, 0.24, 0.144, 0.6^3 = 0.216$. $E$: $20, 12, 7.2, 10.8$.`,
          do: [{answer: R`$E = 20, \ 12, \ 7.2, \ 10.8$ (last: $50 \times 0.6^3$)`}, {draw: [{label: [0.5, 0.4], text: '$20$', anchor: 'n'}, {label: [1.5, 0.24], text: '$12$', anchor: 'n'}, {label: [2.5, 0.144], text: '$7.2$', anchor: 'n'}, {label: [3.5, 0.216], text: '$10.8$', anchor: 'n', color: 'orange'}]}], pause: 1.4 },
        { say: "Notice the shortcut for the last class: four or more trials means the first three failed, nought point six cubed.", do: [{highlight: 'g4'}, {math: R`P(X \ge 4) = P(\text{first three fail}) = 0.6^3 = 0.216`}] },
        { say: "The mistake: using P of X equals four for the last class. Then the expected frequencies come up short of the total.",
          do: [{math: R`E(\ge 4) = 120 \times P(X = 4)`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So expected frequency is total times probability, and an open last class takes all the probability that's left.",
          do: [{text: '$E$ = total $\\times$ probability; an open last class takes what is left.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Combining small classes', k: [3], layout: 'split',
      figure: { view: [-1.1, 4.6, -2.5, 33] },
      beats: [
        { say: "Here's a problem. Sixty observations, and the model is B of four and nought point two. Look at the expected frequencies.",
          do: [{title: 'Combining small classes'}, {table: [['$x$', '0', '1', '2', '3', '4'], ['$E$', '24.58', '24.58', '9.22', '1.54', '0.10']]}, {draw: {id: 'e', bars: {values: [24.58, 24.58, 9.22, 1.54, 0.1], x0: 0, width: 0.6, labels: ['0', '1', '2', '3', '4']}}}] },
        { say: "Four is expected only nought point one times. Imagine just one person scored four. The gap is nought point nine, squared is nought point eight one, and divided by nought point one, that's eight point one. One person would wreck the whole test.", t: R`One observation of $4$: $\frac{0.9^2}{0.1} = 8.1$.`,
          do: [{math: R`\frac{(1 - 0.1)^2}{0.1} = 8.1`, id: 'blow'}] },
        { say: "Dividing by a tiny E blows up any gap. And the chi-squared distribution only describes X squared well when the expected frequencies are big enough.", do: [{draw: {id: 'tiny', vector: [[4, 10], [4, 1.2]], color: 'pink', label: '$\\div\\, 0.1$', anchor: 'n', labelAt: 0}}] },
        { say: "So here's the rule: every expected frequency must be at least five. Here's that line on the picture.",
          do: [{draw: {id: 'five', seg: [[-0.5, 5], [4.5, 5]], dashed: true, color: 'pink', label: '$5$', anchor: 'w', labelAt: 0}}, {math: R`\text{every } E \ge 5`, id: 'rule'}, {box: 'rule'}], pause: 1.2 },
        { say: "Classes three and four are under the line. So we combine them with their neighbour. Three plus four is still under five, so take in two as well: two or more.",
          do: [{fade: 'tiny'}, {animate: {id: 'e', to: {bars: {values: [24.58, 24.58, 10.85, 0, 0]}}, dur: 2}}] },
        { say: "Now the classes are nought, one, and two or more, with expected frequencies twenty four point five eight, twenty four point five eight and ten point eight five. All at least five.",
          do: [{clear: 'board'}, {table: [['$x$', '0', '1', '$\\ge 2$'], ['$E$', '24.58', '24.58', '10.85']]}, {fade: 'e'}, {draw: {id: 'e3', bars: {values: [24.58, 24.58, 10.85], x0: 0, width: 0.6, labels: ['0', '1', '$\\ge 2$']}}}] },
        { say: "And you combine the observed frequencies in exactly the same way. Whatever you do to E, do to O.", do: [{math: R`O_{\ge 2} = O_2 + O_3 + O_4, \qquad E_{\ge 2} = E_2 + E_3 + E_4`}] },
        { say: "Always combine adjacent classes, the ones next to each other, usually at the ends where the small ones are.", do: [{draw: {id: 'adj', seg: [[1.65, 12], [1.65, 13.2], [2.35, 13.2], [2.35, 12]], color: 'green', label: '$2, 3, 4$ joined', anchor: 'n', labelAt: 0.5}}] },
        { say: "Let's finish this one. The sixty observations were twenty two, twenty seven, eight, two and one. Combine the last three just like the E's: eight plus two plus one is eleven.", t: R`$O$: $22, 27, 8, 2, 1$; combined: $22, 27, 11$.`,
          do: [{clear: 'board'}, {table: [['$x$', '0', '1', '$\\ge 2$'], ['$O$', '22', '27', '11'], ['$E$', '24.58', '24.58', '10.85']], id: 'oc'}, {fade: 'adj'}, {fade: 'five'},
            {animate: {id: 'e3', to: {bars: {x0: 0.16, width: 0.3}}, dur: 1}},
            {draw: [{id: 'ob', bars: {values: [22, 27, 11], x0: -0.16, width: 0.3}, color: 'orange'}, {label: [3.2, 24], text: '$O$', color: 'orange'}, {label: [3.7, 24], text: '$E$', color: 'blue'}]}] },
        { say: "X squared is two point five eight squared over twenty four point five eight, plus two point four two squared over twenty four point five eight, plus nought point one five squared over ten point eight five. About nought point five one.", t: R`$X^2 \approx 0.270 + 0.239 + 0.002 = 0.511$`,
          do: [{math: R`X^2 \approx 0.270 + 0.239 + 0.002 \approx 0.511`, id: 'x2'}] },
        { say: "Three classes now, and p was given, not estimated, so there are two degrees of freedom. The five percent critical value is five point nine nine one, and nought point five one is far below it. The model B of four and nought point two fits well.", t: R`$\nu = 3 - 1 = 2$; $0.511 < 5.991$: the model fits.`,
          do: [{math: R`\nu = 3 - 1 = 2, \quad 0.511 < 5.991`, id: 'dec'}, {box: 'dec'}], pause: 1.4 },
        { say: "Your turn. Expected frequencies are thirty, twenty two, eleven, four point five, and two point five. Which classes should you combine, and how many are left?", t: R`$E$: $30, 22, 11, 4.5, 2.5$. Combine which? How many classes are left?`,
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $E = 30, 22, 11, 4.5, 2.5$. Combine which classes?', seconds: 20},
            {draw: [{id: 'e2', bars: {values: [30, 22, 11, 4.5, 2.5], x0: 0, width: 0.6, labels: ['1', '2', '3', '4', '5']}}, {id: 'five2', seg: [[-0.5, 5], [4.5, 5]], dashed: true, color: 'pink', label: '$5$', anchor: 'w', labelAt: 0}]}] },
        { say: "The last two, four point five and two point five, are both under five. Together they make seven. So combine those, and four classes are left.", t: R`$4.5 + 2.5 = 7$: four classes left.`,
          do: [{answer: R`Combine the last two: $4.5 + 2.5 = 7$; four classes left.`}, {animate: {id: 'e2', to: {bars: {values: [30, 22, 11, 7, 0]}}, dur: 1.6}}, {draw: {label: [3, 7.5], text: '$4.5 + 2.5$', anchor: 'n', color: 'green'}}], pause: 1.4 },
        { say: "The common slip is combining the E's but forgetting the O's. Then nothing lines up.",
          do: [{text: 'Combine $E$ but leave $O$ as it was.', id: 'bad'}, {strike: 'bad'}] },
        { say: "So every expected frequency must be at least five. Combine neighbouring classes, O and E together, until it is.",
          do: [{text: 'Every $E \\ge 5$: combine neighbouring classes, $O$ and $E$ together.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Degrees of freedom', k: [4], layout: 'split',
      figure: { view: [-0.6, 6.6, -3, 29] },
      beats: [
        { say: "Why did four classes give three degrees of freedom? Degrees of freedom count how many of the numbers are really free to vary.",
          do: [{title: 'Degrees of freedom'}, {draw: {id: 'sp', bars: {values: [26, 18, 14, 0], x0: 0, width: 0.6}}}] },
        { say: "Picture the spinner's four counts. The total has to be eighty. So once you know three of them, the fourth is forced. Only three are free.",
          do: [{math: R`26 + 18 + 14 + \ ? = 80 \;\Rightarrow\; ? = 22`, id: 'f'}, {draw: [{id: 'f1', bars: {values: [0, 0, 0, 22], x0: 0, width: 0.6}, color: 'orange'}, {id: 'f1l', label: [3, 25], text: 'forced', color: 'orange'}]}] },
        { say: "Now suppose you estimate a parameter from the data, like lambda from the sample mean. That forces the model to match the data's mean too. Another constraint, so another degree of freedom gone.", do: [{math: R`\text{total fixed}, \ \ \hat\lambda = \bar{x} \text{ fixed} \;\Rightarrow\; \text{one fewer free}`}, {draw: [{id: 'f2', bars: {values: [0, 0, 14, 0], x0: 0, width: 0.6}, color: 'orange'}, {id: 'f2l', label: [2, 19.5], text: 'forced too', color: 'orange'}]}] },
        { say: "So: degrees of freedom equal the number of classes, minus one, minus the number of parameters estimated from the data. And count the classes after combining.", t: R`$\nu = \text{classes} - 1 - \text{parameters estimated}$, after combining.`,
          do: [{math: R`\nu = \text{classes} - 1 - \text{parameters estimated}`, id: 'nu'}, {box: 'nu'}], pause: 1.4 },
        { say: "If the question gives you the parameter, it isn't estimated, so it costs nothing. Only estimates from the data count.", do: [{fade: 'f2'}, {fade: 'f2l'}, {text: 'Parameter given: no extra cost.', tone: 'muted'}] },
        { say: "Let's put it all together. Eighty days at a shop. The number of complaints each day is recorded. Test, at five percent, whether a Poisson model fits.",
          do: [{clear: 'all'}, {table: [['$x$', '0', '1', '2', '3', '4', '5'], ['$O$', '15', '17', '21', '13', '8', '6']]}, {draw: {id: 'o6', bars: {values: [15, 17, 21, 13, 8, 6], x0: 0, width: 0.6, labels: ['0', '1', '2', '3', '4', '5']}}}] },
        { say: "No lambda is given, so estimate it from the data. The sum of f x is a hundred and sixty, over eighty days. So lambda is two.", t: R`$\hat\lambda = \frac{160}{80} = 2$`,
          do: [{math: R`\hat\lambda = \frac{160}{80} = 2`}, {draw: {id: 'mean', seg: [[2, 0], [2, 24]], dashed: true, color: 'yellow', label: '$\\hat\\lambda = 2$', anchor: 'n', labelAt: 1}}] },
        { say: "Expected frequencies from Poisson two, with the last class five or more. That last one is only four point two one, so combine four with five or more.",
          do: [{table: [['$x$', '0', '1', '2', '3', '$\\ge 4$'], ['$O$', '15', '17', '21', '13', '14'], ['$E$', '10.83', '21.65', '21.65', '14.44', '11.43']], id: 'tb'}, {clear: 'figure'}, {draw: [{id: 'ob', bars: {values: [15, 17, 21, 13, 14], x0: -0.16, width: 0.3, labels: ['0', '1', '2', '3', '$\\ge 4$']}}, {id: 'eb', bars: {values: [10.83, 21.65, 21.65, 14.44, 11.43], x0: 0.16, width: 0.3}, color: 'orange'}, {label: [5, 26], text: '$O$', color: 'blue'}, {label: [5.6, 26], text: '$E$', color: 'orange'}]}] },
        { say: "X squared adds the five pieces: one point six one, one point oh oh, nought point oh two, nought point one four, and nought point five eight. That's about three point three five.", t: R`$X^2 \approx 1.61 + 1.00 + 0.02 + 0.14 + 0.58 = 3.35$`,
          do: [{math: R`X^2 \approx 3.35`, id: 'x2'}] },
        { say: "Degrees of freedom: five classes, minus one, minus one for the lambda we estimated. That's three.", t: R`$\nu = 5 - 1 - 1 = 3$`,
          do: [{math: R`\nu = 5 - 1 - 1 = 3, \quad \chi^2_3(5\%) = 7.815`, id: 'n'}] },
        { say: "Three point three five is less than seven point eight one five. So don't reject H nought. The Poisson model is a suitable fit for the number of complaints a day.", t: R`$3.35 < 7.815$: the Poisson model fits.`,
          do: [{text: '$3.35 < 7.815$: no reason to reject the Poisson model.', id: 'c', tone: 'good'}, {box: 'c'}], pause: 1.4 },
        { say: "Your turn. A binomial model with p estimated from the data has seven classes, but the last two had to be combined. How many degrees of freedom?",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $7$ classes, last two combined, $p$ estimated. $\\nu = ?$', seconds: 20},
            {draw: {id: 'b7', bars: {values: [8, 16, 20, 16, 9, 3.5, 1.5], x0: 0, width: 0.6, labels: ['1', '2', '3', '4', '5', '6', '7']}, color: 'muted'}}] },
        { say: "After combining, six classes. Minus one for the total, minus one for p. That's four degrees of freedom.", t: R`$\nu = 6 - 1 - 1 = 4$`,
          do: [{answer: R`$\nu = 6 - 1 - 1 = 4$`}, {animate: {id: 'b7', to: {bars: {values: [8, 16, 20, 16, 9, 5, 0]}}, dur: 1.6}}, {draw: {label: [3, 25], text: '$6$ classes, then $\\nu = 6 - 1 - 1$', color: 'green'}}], pause: 1.4 },
        { say: "The trap is counting the classes before combining. Combine first, then count.",
          do: [{math: R`\nu = 7 - 1 - 1`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So degrees of freedom are the classes after combining, minus one, minus each parameter you estimated.",
          do: [{text: R`$\nu$ = classes after combining $- 1 -$ parameters estimated.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Contingency tables', k: [5, 0], layout: 'split',
      figure: { view: [-2.4, 10.4, 0.2, 4.6] },
      beats: [
        { say: "Last idea. Do year tens and year elevens revise in the same way? A hundred and fifty students said whether they mostly use videos, notes, or past papers.",
          do: [{title: 'Contingency tables'}, {table: [['', 'videos', 'notes', 'papers', 'total'], ['Year 10', '30', '20', '10', '60'], ['Year 11', '30', '25', '35', '90'], ['total', '60', '45', '45', '150']], id: 'obs'}, {draw: [
            ...stack(['a1', 'a2', 'a3'], [30, 20, 10], 2.8, COLS), ...stack(['b1', 'b2', 'b3'], [30, 25, 35], 1.4, COLS),
            {label: [-0.25, 3.2], text: 'Y10', anchor: 'w'}, {label: [-0.25, 1.8], text: 'Y11', anchor: 'w'},
            {label: [2, 4.15], text: 'videos', color: 'blue'}, {label: [5.5, 4.15], text: 'notes', color: 'yellow'}, {label: [8.5, 4.15], text: 'papers', color: 'pink'}]}] },
        { say: "H nought: revision method and year group are independent. H one: they're not, so they're associated.",
          do: [{math: R`H_0: \text{method and year are independent}`}] },
        { say: "So what would independence look like? The whole group splits sixty, forty five, forty five: forty, thirty and thirty percent. If year doesn't matter, every row splits in those same proportions.",
          do: [{math: R`60 : 45 : 45 = 40\% : 30\% : 30\%`}, {draw: [{id: 'd1', seg: [[4, 1.0], [4, 3.85]], dashed: true, color: 'white'}, {id: 'd2', seg: [[7, 1.0], [7, 3.85]], dashed: true, color: 'white'}, {id: 'dl', label: [5.5, 0.65], text: 'all students: $40\\%$, $30\\%$, $30\\%$', color: 'muted'}]}] },
        { say: "So year ten's sixty students would be split forty percent to videos. That's sixty times sixty over a hundred and fifty, which is twenty four.", t: R`$E = \frac{60 \times 60}{150} = 24$`,
          do: [{highlight: 'a1'}, {math: R`E = \frac{\text{row total} \times \text{column total}}{\text{grand total}} = \frac{60 \times 60}{150} = 24`, id: 'e'}, {box: 'e'}], pause: 1.2 },
        { say: "Do that for every cell.",
          do: [{table: [['$E$', 'videos', 'notes', 'papers'], ['Year 10', '24', '18', '18'], ['Year 11', '36', '27', '27']]},
            ...restack(['a1', 'a2', 'a3'], [24, 18, 18], 2.8), ...restack(['b1', 'b2', 'b3'], [36, 27, 27], 1.4)] },
        { say: "Then X squared, over all six cells. Thirty six over twenty four, four over eighteen, sixty four over eighteen, thirty six over thirty six, four over twenty seven, and sixty four over twenty seven. About eight point eight.", t: R`$X^2 = \frac{36}{24} + \frac{4}{18} + \frac{64}{18} + \frac{36}{36} + \frac{4}{27} + \frac{64}{27} \approx 8.80$`,
          do: [{clear: 'board'}, {math: R`X^2 = \tfrac{36}{24} + \tfrac{4}{18} + \tfrac{64}{18} + \tfrac{36}{36} + \tfrac{4}{27} + \tfrac{64}{27} \approx 8.80`, id: 'x'},
            ...restack(['a1', 'a2', 'a3'], [30, 20, 10], 2.8), ...restack(['b1', 'b2', 'b3'], [30, 25, 35], 1.4)] },
        { say: "Degrees of freedom for a table: rows minus one, times columns minus one. Why? Once the row and column totals are fixed, you can only choose that many cells freely. Here it's one times two, which is two.", t: R`$\nu = (r - 1)(c - 1) = (2 - 1)(3 - 1) = 2$`,
          do: [{math: R`\nu = (r - 1)(c - 1) = 1 \times 2 = 2`, id: 'nu'}, {highlight: 'a1'}, {highlight: 'a2'}] },
        { say: "The five percent critical value for two degrees of freedom is five point nine nine one. Eight point eight is bigger, so reject H nought.", t: R`$8.80 > 5.991$: reject $H_0$.`,
          do: [{math: R`8.80 > 5.991 \;\Rightarrow\; \text{reject } H_0`}] },
        { say: "In context: there is evidence, at the five percent level, of an association between year group and revision method. Looking at the table, year elevens use past papers far more than independence would predict.",
          do: [{highlight: 'b3'}, {text: 'Evidence of an association between year group and revision method.', id: 'c', tone: 'good'}, {box: 'c'}], pause: 1.4 },
        { say: "Your turn. Fifty students who used a revision site and fifty who didn't: forty and thirty passed, ten and twenty failed. Test at five percent whether passing is independent of using the site. The critical value is three point eight four one.",
          do: [{clear: 'board'}, {table: [['', 'pass', 'fail'], ['used', '40', '10'], ['did not', '30', '20']]}, {try: 'Pause the video and try: test independence at 5%. ($\\chi^2_1(5\\%) = 3.841$)', seconds: 40}, {clear: 'figure'},
            {draw: [...stack(['u1', 'u2'], [40, 10], 2.8, ['green', 'pink']), ...stack(['n1', 'n2'], [30, 20], 1.4, ['green', 'pink']),
              {label: [-0.25, 3.2], text: 'used', anchor: 'w'}, {label: [-0.25, 1.8], text: 'did not', anchor: 'w'},
              {label: [3.5, 4.15], text: 'pass', color: 'green'}, {label: [8.5, 4.15], text: 'fail', color: 'pink'}]}] },
        { say: "The expected frequencies are thirty five and fifteen in both rows. Each gap is five. So X squared is twenty five over thirty five, twice, plus twenty five over fifteen, twice: about four point seven six. With one degree of freedom, that's more than three point eight four one, so reject H nought: there is evidence that passing is associated with using the site.", t: R`$E$: $35, 15$; $X^2 \approx 4.76 > 3.841$: evidence of an association.`,
          do: [{answer: R`$E = 35, 15, 35, 15$; $X^2 \approx 4.76 > 3.841$: reject independence.`}, {draw: {id: 'd7', seg: [[7, 1.0], [7, 3.85]], dashed: true, color: 'white', label: 'all: $70\\%$ pass', anchor: 's', labelAt: 0}}], pause: 1.4 },
        { say: "Careful with the wording. An association isn't proof that the site caused the passes. Maybe keener students use it.", do: [{math: R`\text{association} \;\not\Rightarrow\; \text{cause}`, id: 'cz'}, {box: 'cz'}] },
        { say: "The slip in tables: using rows times columns for the degrees of freedom. It's rows minus one, times columns minus one.",
          do: [{math: R`\nu = r \times c - 1`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So in a contingency table, E is row total times column total over the grand total, and nu is r minus one times c minus one.",
          do: [{text: R`$E = \frac{\text{row} \times \text{column}}{\text{grand total}}$, $\nu = (r - 1)(c - 1)$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
