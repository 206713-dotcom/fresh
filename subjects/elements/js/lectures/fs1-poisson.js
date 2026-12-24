/* Elements lecture: Poisson distributions (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-poisson",
 "viz": [
  "bars",
  {
   "v": [
    0.0498,
    0.1494,
    0.224,
    0.224,
    0.168,
    0.1008,
    0.0504,
    0.0216,
    0.0081,
    0.0027,
    0.0008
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
   "yl": "Po(3)"
  }
 ],
 "hook": "So today, we're going to count random events: calls to a helpline, flaws in a roll of cloth, goals in a match. And by the end, you'll be able to model them, add them together, and use them in place of a messy binomial. Here's a nice bit of history. In 1898, a statistician called Ladislaus Bortkiewicz counted the soldiers in the Prussian army who were killed by kicks from their horses, year by year. Those strange counts fitted this distribution almost perfectly. And just one number, the average rate, describes the whole thing.",
 "ideas": [
  "So what does the formula say? If X is Poisson with parameter lambda, the probability of exactly x events is e to the minus lambda, times lambda to the power x, over x factorial. Have a look at the bars: they rise to a peak near lambda, then tail off. And here's the neat part. The mean is lambda, and the variance is lambda too. One number gives you both.",
  "In the exam you'll mostly use your calculator, and that means cumulative probabilities. The calculator gives P of X less than or equal to k. So for at least k, take one minus P of X up to k minus one. For a range from a to b, take P of X up to b, minus P of X up to a minus one. Watch the ends of the range, because that's where the marks go.",
  "So when is a Poisson model the right one? Events must happen singly, so two can't happen at exactly the same moment. They must happen independently of each other. And they must happen at a constant average rate. In an exam, always say these in context: calls arrive one at a time, independently, at a constant rate per hour.",
  "You'll often be asked to comment critically on a model. Here's a quick test. A Poisson distribution has its mean equal to its variance, so work out both for the data. If they're close, the model looks reasonable. If the variance is much bigger, the events probably come in clusters. That means they're not independent, or the rate isn't constant.",
  "The rate scales with the interval. Three calls an hour means a mean of six in two hours, and one and a half in half an hour. That feels pretty reasonable. But it's the most common slip in the whole topic: people use the hourly rate for a two hour question. So scale lambda first, before you calculate anything.",
  "What happens if you add two Poisson variables? If X is Poisson lambda, and Y is Poisson mu, and they're independent, then X plus Y is Poisson with parameter lambda plus mu. So calls on line one plus calls on line two is just one bigger Poisson. Notice the word independent: without it, the result doesn't hold. You don't need to prove it, though it drops out neatly from generating functions later.",
  "Finally, a handy shortcut. When n is large and p is small, the binomial B of n and p is very close to a Poisson with mean n p. So why does that work? The binomial's variance is n p times one minus p. When p is tiny, one minus p is nearly one, so the mean and the variance are almost equal, just like a Poisson. When you use it, say why: n is large and p is small."
 ],
 "examples": [
  {
   "q": "Calls arrive at a rate of $3$ per hour. Find the probability of exactly $5$ calls in $2$ hours.",
   "steps": [
    "\\lambda = 3 \\times 2 = 6",
    "P(X = 5) = \\dfrac{e^{-6}6^5}{5!} = 0.1606"
   ],
   "a": "0.1606"
  },
  {
   "q": "$X \\sim \\text{Po}(2)$ and $Y \\sim \\text{Po}(1.5)$ are independent. Find $P(X + Y = 2)$.",
   "steps": [
    "X + Y \\sim \\text{Po}(3.5)",
    "P(X + Y = 2) = \\dfrac{e^{-3.5}3.5^2}{2!} = 0.1850"
   ],
   "a": "0.1850"
  },
  {
   "q": "$X \\sim B(200, 0.01)$. Use a Poisson approximation to estimate $P(X \\le 1)$.",
   "steps": [
    "np = 2 \\text{, so } X \\approx \\text{Po}(2)",
    "P(X \\le 1) = e^{-2}(1 + 2) = 0.4060"
   ],
   "a": "0.4060"
  },
  {
   "q": "$X \\sim \\text{Po}(4)$. Find $P(X \\le 2)$.",
   "steps": [
    "e^{-4}\\left(1 + 4 + \\tfrac{4^2}{2}\\right) = 13e^{-4}",
    "= 0.2381"
   ],
   "a": "0.2381"
  },
  {
   "q": "Emails arrive at an average rate of $6$ per hour. Find the probability that none arrive in a $10$-minute period.",
   "steps": [
    "10 \\text{ minutes is } \\tfrac16 \\text{ of an hour, so } \\lambda = 1",
    "P(X = 0) = e^{-1} = 0.3679"
   ],
   "a": "0.3679"
  },
  {
   "q": "A sample of counts has mean $3.1$ and variance $3.0$. Is a Poisson model reasonable?",
   "steps": [
    "\\text{For a Poisson distribution, the mean equals the variance}",
    "3.1 \\approx 3.0, \\text{ so a Poisson model is reasonable}"
   ],
   "a": "\\text{yes}"
  },
  {
   "q": "$X \\sim \\text{Po}(4.5)$. Find $P(3 \\le X \\le 7)$.",
   "steps": [
    "P(3 \\le X \\le 7) = P(X \\le 7) - P(X \\le 2)",
    "= 0.9134 - 0.1736 = 0.7398"
   ],
   "a": "0.7398",
   "say": [
    "Three to seven inclusive is everything up to seven, take away everything up to two. Notice it's two, not three, because three is included.",
    "From the calculator, that's nought point nine one three four minus nought point one seven three six, which gives nought point seven three nine eight."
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
  const bi = (n, p, x) => { let c = 1; for (let i = 1; i <= x; i++) c = c * (n - x + i) / i; return c * Math.pow(p, x) * Math.pow(1 - p, n - x); };
  const N = (n, f) => Array.from({length: n}, (_, i) => +f(i).toFixed(4));
  const poB = (l) => N(11, (x) => po(l, x));
  const L11 = N(11, (x) => x).map(String);
  /* bars from a to b of Po(l), the rest left out: a highlight laid over the full bars */
  const part = (l, a, c) => N(11, (x) => (x >= a && x <= c ? po(l, x) : 0));
  /* a timeline of events */
  const dots = (ts, y, color, pre) => ts.map((t, i) => ({point: [t, y], color, id: pre + i}));
  const A = [0.6, 1.9, 3.4, 4.1, 6.3, 8.8], Bt = [1.2, 5.2, 7.4, 9.5];

  EL.lec.specs['fs1-poisson'].video = {asks: 2, scenes: [
    {part: 'The Poisson formula', k: [0], layout: 'split',
      figure: {view: [-0.8, 10.8, -0.03, 0.42], axes: false},
      beats: [
        b("So today, we're going to meet the Poisson distribution, the model for counting random events. And by the end, you'll be able to find Poisson probabilities, decide when the model fits, add Poisson counts, and use one in place of a binomial.",
          [{title: 'Counting random events'}, {draw: {bars: {values: poB(2.5), x0: 0, width: 0.75}, color: 'muted', id: 'pv'}}]),
        b("Think of the number of emails you get in an hour. Or the number of typos on a page. Or the goals in a football match.",
          [{list: ['emails in an hour', 'typos on a page', 'goals in a match']}, {draw: [{seg: [[0, 0.37], [10, 0.37]], color: 'muted', id: 'tl'}, ...dots([0.7, 2.1, 2.6, 4.8, 6.9, 7.3, 9.2], 0.37, 'blue', 'e')]}]),
        b("Each one is a count: nought, one, two, three, and so on, with no top limit. And each one has an average rate. So here's our question. If we know the average, can we work out the chance of every count?",
          [{math: R`x = 0, 1, 2, 3, \dots \quad P(X = x) = \;?`}, {highlight: 'pv'}]),
        b("Here's the picture for an average of one. Most of the time you get nought or one. Two is less likely, and three or more is rare.",
          [{fade: 'pv'}, {fade: 'tl'}, ...[0, 1, 2, 3, 4, 5, 6].map((i) => ({fade: 'e' + i})), {draw: [{bars: {values: poB(1), labels: L11, x0: 0, width: 0.75}, id: 'pb'}, {label: [8, 0.36], text: R`$\lambda = 1$`, id: 'l1'}]}]),
        b("Now let's push the average up to three. Watch the bars. The peak slides right, to around three, and the bars spread out.",
          [{animate: {id: 'pb', to: {bars: {values: poB(3)}}, dur: 1.8}}, {fade: 'l1'}, {draw: {label: [8, 0.36], text: R`$\lambda = 3$`, id: 'l3'}}]),
        b("And with an average of six, the peak moves further right, and the shape gets wider and more symmetrical.",
          [{animate: {id: 'pb', to: {bars: {values: poB(6)}}, dur: 1.8}}, {fade: 'l3'}, {draw: {label: [8, 0.36], text: R`$\lambda = 6$`, id: 'l6'}}]),
        b("So one number, the average rate, controls the whole shape. We call that number lambda.",
          [{math: R`\lambda = \text{the average rate}`}, {highlight: 'pb'}], {pause: 1}),
        b("Here's the formula. If X is Poisson with parameter lambda, the probability that X equals x is e to the minus lambda, times lambda to the power x, over x factorial.",
          [{math: R`X \sim \text{Po}(\lambda)`}, {math: R`P(X = x) = \dfrac{e^{-\lambda}\lambda^x}{x!}`, id: 'pf'}], {t: R`If $X \sim \text{Po}(\lambda)$, then $P(X = x) = \dfrac{e^{-\lambda}\lambda^x}{x!}$.`, pause: 1.2}),
        b("And x can be nought, one, two, three, and so on, forever.",
          [{math: R`x = 0, 1, 2, 3, \dots`}]),
        b("So why should we believe all of those add up to one? Well, there's a lovely series from pure maths. e to the lambda is one, plus lambda, plus lambda squared over two factorial, and so on.",
          [{clear: 'board'}, {math: R`e^{\lambda} = 1 + \lambda + \dfrac{\lambda^2}{2!} + \dfrac{\lambda^3}{3!} + \cdots`, id: 'ser'}], {t: R`$e^{\lambda} = 1 + \lambda + \frac{\lambda^2}{2!} + \frac{\lambda^3}{3!} + \cdots$`}),
        b("Now add up every Poisson probability. Each one has e to the minus lambda in front. Take it out, and what's left is exactly that series. So the total is e to the minus lambda, times e to the lambda, which is one.",
          [{math: R`\sum P(X = x) = e^{-\lambda}\left(1 + \lambda + \dfrac{\lambda^2}{2!} + \cdots\right) = e^{-\lambda}e^{\lambda} = 1`, id: 'sum'}, {highlight: 'sum'}], {pause: 1.2}),
        b("That's where the factorial comes from. It's exactly what makes the bars add up to one.",
          [{highlight: 'pb'}, {draw: {label: [8, 0.3], text: 'all bars add to $1$', id: 'one'}}]),
        b("Now the mean. Multiply each value by its probability and add. The x cancels with the last factor of x factorial, and one lambda comes out at the front. What's left adds up to one again. So the mean is lambda.",
          [{math: R`E(X) = \sum_{x \ge 1} x\,\dfrac{e^{-\lambda}\lambda^x}{x!} = \lambda\sum_{x \ge 1}\dfrac{e^{-\lambda}\lambda^{x-1}}{(x-1)!} = \lambda`, id: 'mean'}], {pause: 1}),
        b("The same trick, done twice, shows the variance is lambda too. So the mean and the variance are both lambda. Hold on to that. We'll use it to check whether a model fits.",
          [{math: R`E(X) = \operatorname{Var}(X) = \lambda`, id: 'mv'}, {box: 'mv'}], {pause: 1.4}),
        b("Let's try one. A website gets an average of two point five complaints a day. Using a Poisson model, find the probability of exactly three complaints in a day.",
          [{clear: 'board'}, {text: R`Complaints arrive at an average of $2.5$ a day. Find the probability of exactly $3$ in a day.`}, {fade: 'one'}, {fade: 'l6'}, {animate: {id: 'pb', to: {bars: {values: poB(2.5)}}, dur: 1.5}}, {draw: {label: [8, 0.36], text: R`$\lambda = 2.5$`, id: 'l25'}}]),
        b("First, name the distribution. X is the number of complaints in a day, so X is Poisson with lambda two point five.",
          [{math: R`X \sim \text{Po}(2.5)`}], {t: R`$X \sim \text{Po}(2.5)$`}),
        b("Next, put x equals three into the formula. That's e to the minus two point five, times two point five cubed, over three factorial.",
          [{math: R`P(X = 3) = \dfrac{e^{-2.5}\,2.5^3}{3!}`}]),
        b("Three factorial is six, and the calculator gives nought point two one three eight, to four decimal places.",
          [{math: R`= 0.2138`, id: 'a1'}, {box: 'a1'}, {draw: [{bars: {values: part(2.5, 3, 3), x0: 0, width: 0.75}, color: 'yellow', id: 'h3'}, {label: [3, 0.27], text: '$0.2138$', color: 'yellow', id: 'h3l'}]}], {pause: 1.4}),
        b("Your turn. With the same model, find the probability of no complaints at all in a day.",
          [{try: R`Pause the video and try: find $P(X = 0)$ for $X \sim \text{Po}(2.5)$.`, seconds: 20}, {fade: 'h3'}, {fade: 'h3l'}]),
        b("With x equal to nought, lambda to the nought is one, and nought factorial is one. So it's just e to the minus two point five, which is nought point nought eight two one.",
          [{answer: R`$P(X = 0) = e^{-2.5} = 0.0821$`}, {draw: [{bars: {values: part(2.5, 0, 0), x0: 0, width: 0.75}, color: 'yellow', id: 'h0'}, {label: [0, 0.14], text: '$0.0821$', color: 'yellow', id: 'h0l'}]}], {pause: 1.4}),
        b("Here's a slip I see a lot. Someone says the standard deviation of a Poisson is lambda. It isn't. The variance is lambda, so the standard deviation is the square root of lambda.",
          [{clear: 'board'}, {text: R`standard deviation $= \lambda$`, id: 'm1'}, {strike: 'm1'}, {math: R`\sigma = \sqrt{\lambda}`}, {fade: 'h0'}, {fade: 'h0l'},
            {draw: [{seg: [[2.5, 0], [2.5, 0.31]], dashed: true, color: 'white', id: 'mu'}, {seg: [[0.92, 0.31], [4.08, 0.31]], color: 'pink', id: 'sd', label: R`$\pm\sqrt{2.5} \approx \pm 1.58$`, anchor: 'n', labelAt: 0.5}]}]),
        b("So, in one line. A Poisson count has probabilities e to the minus lambda, lambda to the x, over x factorial, and its mean and its variance are both lambda.",
          [{math: R`P(X = x) = \dfrac{e^{-\lambda}\lambda^x}{x!}, \quad \text{mean} = \text{variance} = \lambda`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Cumulative probabilities', k: [1], layout: 'split',
      figure: {view: [-0.8, 10.8, -0.03, 0.26], axes: false},
      beats: [
        b("Most questions don't ask for exactly three. They ask for at least three, or between two and five. So how do we handle those?",
          [{title: 'Cumulative probabilities'}, {draw: {bars: {values: poB(3.5), x0: 0, width: 0.75}, color: 'muted', id: 'pv'}}]),
        b("Your calculator, and the tables, give one kind of answer: the probability that X is less than or equal to some number k. That's every value from nought up to k.",
          [{math: R`P(X \le k)`, id: 'cum'}, {fade: 'pv'}, {draw: [{bars: {values: poB(3.5), labels: L11, x0: 0, width: 0.75}, id: 'pb'}, {bars: {values: part(3.5, 0, 4), x0: 0, width: 0.75}, color: 'yellow', id: 'hi'}]}],
          {t: R`Your calculator gives $P(X \le k)$: every value from $0$ up to $k$.`}),
        b("On the picture, that's all the bars from the left, up to and including k. Here k is four. Every other question has to be turned into this form.",
          [{highlight: 'hi'}, {draw: {label: [7, 0.2], text: R`$P(X \le 4)$`, color: 'yellow', id: 'kl'}}]),
        b("So what about at least k? That's every bar from k upward. The opposite is every bar up to k minus one. So P of X at least k is one minus P of X up to k minus one.",
          [{fade: 'kl'}, {animate: {id: 'hi', to: {bars: {values: part(3.5, 3, 10)}}, dur: 1.4}}, {math: R`P(X \ge k) = 1 - P(X \le k - 1)`, id: 'c1'}],
          {t: R`$P(X \ge k) = 1 - P(X \le k - 1)$`, pause: 1}),
        b("Notice it's k minus one, not k. The bar at k belongs to at least k, so it mustn't be taken away.",
          [{highlight: 'c1'}]),
        b("And for a range from a to b, including both ends? Take everything up to b, then remove everything below a. Below a means up to a minus one.",
          [{animate: {id: 'hi', to: {bars: {values: part(3.5, 2, 5)}}, dur: 1.4}}, {math: R`P(a \le X \le b) = P(X \le b) - P(X \le a - 1)`, id: 'c2'}],
          {t: R`$P(a \le X \le b) = P(X \le b) - P(X \le a - 1)$`, pause: 1}),
        b("Strict signs need care too. Less than five means up to four. More than five means one minus P of X up to five. And at least five means one minus P of X up to four.",
          [{table: [['Asked for', 'Work out'], [R`$P(X < 5)$`, R`$P(X \le 4)$`], [R`$P(X > 5)$`, R`$1 - P(X \le 5)$`], [R`$P(X \ge 5)$`, R`$1 - P(X \le 4)$`]]}]),
        b("So why does this always work? Because every question is just a set of bars. Once you can see which bars you want, you can't go wrong.", [{highlight: 'hi'}], {pause: 1}),
        b("Let's do one. Cars pass a checkpoint at an average of three point five a minute, so X is Poisson three point five. Find the probability that between two and five cars pass, inclusive.",
          [{clear: 'board'}, {text: R`$X \sim \text{Po}(3.5)$. Find $P(2 \le X \le 5)$.`}, {animate: {id: 'hi', to: {bars: {values: part(3.5, 2, 5)}}, dur: 1.2}}]),
        b("Between two and five, inclusive, means the bars two, three, four and five. That's everything up to five, minus everything up to one. One, not two, because two is included.",
          [{math: R`P(2 \le X \le 5) = P(X \le 5) - P(X \le 1)`}]),
        b("From the calculator, P of X up to five is nought point eight five seven six, and P of X up to one is nought point one three five nine.",
          [{math: R`= 0.8576 - 0.1359`}]),
        b("So the answer is nought point seven two one seven.",
          [{math: R`= 0.7217`, id: 'a1'}, {box: 'a1'}, {draw: {label: [8, 0.2], text: '$0.7217$', color: 'yellow', id: 'al'}}], {pause: 1.4}),
        b("Now, more than four. More than four means five or more. So it's one minus P of X up to four. That's one minus nought point seven two five four, which is nought point two seven four six.",
          [{fade: 'al'}, {animate: {id: 'hi', to: {bars: {values: part(3.5, 5, 10)}}, dur: 1.2}}, {math: R`P(X > 4) = 1 - P(X \le 4) = 1 - 0.7254 = 0.2746`, id: 'a2'}], {pause: 1.2}),
        b("Your turn. Find the probability that at least three cars pass in a minute.",
          [{try: R`Pause the video and try: $P(X \ge 3)$ for $X \sim \text{Po}(3.5)$.`, seconds: 25}]),
        b("At least three is one minus P of X up to two. That's one minus nought point three two zero eight, which is nought point six seven nine two.",
          [{answer: R`$1 - P(X \le 2) = 1 - 0.3208 = 0.6792$`}, {animate: {id: 'hi', to: {bars: {values: part(3.5, 3, 10)}}, dur: 1.2}}], {pause: 1.4}),
        b("And here's the classic slip. Writing at least three as one minus P of X up to three. That throws away the bar at three, which you wanted.",
          [{clear: 'board'}, {math: R`P(X \ge 3) = 1 - P(X \le 3)`, id: 'm'}, {strike: 'm'}, {math: R`P(X \ge 3) = 1 - P(X \le 2)`, id: 'ok'}]),
        b("So the takeaway. Turn every question into less than or equal to, and check which end bars belong.",
          [{text: R`Turn every question into $P(X \le k)$, and check the end bars.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'When does a Poisson model fit?', k: [2, 3], layout: 'split',
      figure: {view: [-0.6, 6.4, -2, 48], axes: false},
      beats: [
        b("So when is it fair to use a Poisson model at all? Not every count is Poisson. The events have to behave in a particular way.",
          [{title: 'When does a Poisson model fit?'}, {math: R`\text{count} \sim \text{Po}(\lambda)\;?`}]),
        b("Here's a timeline with events dropped on it at random. There's no pattern. Some gaps are long and some are short.",
          [{draw: [{seg: [[0, 38], [6, 38]], color: 'muted'}, {label: [3, 43], text: 'at random'}, ...dots([0.42, 0.96, 1.86, 2.64, 2.94, 3.96, 4.92, 5.58], 38, 'blue', 'r')]}]),
        b("There are three conditions. First, events happen singly. Two can't land at exactly the same moment.",
          [{text: '1. Events happen singly.', id: 'c1'}, {highlight: 'r3'}, {highlight: 'r4'}, {draw: {label: [2.79, 33], text: 'close, never together', id: 'q1'}}]),
        b("Second, they happen independently. One event doesn't make the next more likely, or less likely.",
          [{text: '2. Events happen independently.', id: 'c2'}, {fade: 'q1'}, {draw: {label: [3, 33], text: 'each one ignores the others', id: 'q2'}}, ...[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ({highlight: 'r' + i}))]),
        b("Third, they happen at a constant average rate. The rate doesn't change across the interval.",
          [{text: '3. Events happen at a constant average rate.', id: 'c3'}, {fade: 'q2'}, {draw: [...[1, 2, 3, 4, 5].map((x) => ({seg: [[x, 36], [x, 40]], color: 'muted', id: 'tk' + x})), {label: [3, 33], text: 'same rate in every stretch', id: 'q3'}]}], {pause: 1}),
        b("Now here's a different timeline. The events come in bunches. That's what you'd see with cars leaving a set of traffic lights, or customers in a lunchtime rush.",
          [{fade: 'q3'}, {draw: [{seg: [[0, 24], [6, 24]], color: 'muted'}, {label: [3, 29], text: 'in bunches'}, ...dots([0.66, 0.78, 0.9, 3.36, 3.48, 3.6, 3.72, 5.4], 24, 'pink', 'k')]}]),
        b("Bunching breaks the rules. Cars leaving the lights together aren't independent. And a lunchtime rush means the rate isn't constant.",
          [{highlight: 'c2'}, {highlight: 'c3'}]),
        b("In the exam, always say the conditions in context. Not just, independent. Say, customers arrive independently of each other, at a constant average rate.",
          [{text: 'In context: customers arrive one at a time, independently, at a constant average rate.', tone: 'muted'}, {highlight: 'c1'}, {highlight: 'c2'}, {highlight: 'c3'}], {pause: 1}),
        b("So how can data tell us whether the model is reasonable? Remember, a Poisson distribution has its mean equal to its variance. So we compare the two for the data.",
          [{clear: 'all'}, {math: R`\text{Poisson: mean} = \text{variance}`}]),
        b("Here's some data. The number of calls to a small help desk in each of one hundred ten minute spells.",
          [{table: [[R`$x$`, '0', '1', '2', '3', '4', '5'], [R`$f$`, '14', '27', '27', '18', '9', '5']]},
            {draw: [{bars: {values: [14, 27, 27, 18, 9, 5], labels: ['0', '1', '2', '3', '4', '5'], x0: 0.3, width: 0.5}, id: 'dat'}]}]),
        b("The mean is the sum of x times f, over one hundred. That's one hundred and ninety six over one hundred, which is one point nine six.",
          [{math: R`\bar x = \dfrac{196}{100} = 1.96`}], {t: R`$\bar x = \frac{196}{100} = 1.96$`}),
        b("For the variance, find the sum of x squared times f, which is five hundred and sixty six. Divide by one hundred, then take away the mean squared.",
          [{math: R`\text{variance} = \dfrac{566}{100} - 1.96^2 = 1.82`}], {t: R`$\text{variance} = \frac{566}{100} - 1.96^2 = 1.82$`}),
        b("One point nine six and one point eight two. They're close, so a Poisson model looks reasonable.",
          [{math: R`1.96 \approx 1.82`}, {text: 'Mean and variance are close: a Poisson model looks reasonable.', tone: 'good'}, {highlight: 'dat'}], {pause: 1.2}),
        b("And look at the picture. The blue bars are the data. The yellow bars are what Po of one point nine six predicts for a hundred spells. They match well.",
          [{draw: {bars: {values: N(6, (x) => 100 * po(1.96, x)), x0: 0.65, width: 0.25}, color: 'yellow', id: 'exp'}}]),
        b("Here's an honest caveat. Close values don't prove the model is right. They just mean the data give no reason to doubt it.", [{math: R`\text{close} \ne \text{proof}`, id: 'cav'}, {box: 'cav'}], {pause: 1}),
        b("Now a second help desk, over another hundred spells. The frequencies are forty, ten, ten, fifteen, ten and fifteen. Work out the mean and the variance, and comment.",
          [{clear: 'board'}, {table: [[R`$x$`, '0', '1', '2', '3', '4', '5'], [R`$f$`, '40', '10', '10', '15', '10', '15']]},
            {animate: {id: 'dat', to: {bars: {values: [40, 10, 10, 15, 10, 15]}}, dur: 1.5}},
            {animate: {id: 'exp', to: {bars: {values: N(6, (x) => 100 * po(1.9, x))}}, dur: 1.5}},
            {try: 'Pause the video and try: find the mean and the variance, and comment on a Poisson model.', seconds: 40}]),
        b("The mean is one point nine. The sum of x squared f is seven hundred and twenty, so the variance is seven point two, minus one point nine squared, which is three point five nine.",
          [{answer: R`mean $1.9$, variance $7.2 - 1.9^2 = 3.59$`}, {math: R`\bar x = 1.9, \quad \text{variance} = 3.59`}], {pause: 1.2}),
        b("The variance is nearly double the mean. So a Poisson model doesn't look suitable. The calls seem to come in bursts, so they may not be independent, or the rate may not be constant.",
          [{math: R`3.59 \gg 1.9`}, {text: 'Variance much bigger than the mean: calls come in bursts, so not independent, or the rate is not constant.', tone: 'accent'}, {highlight: 'dat'}], {pause: 1.2}),
        b("And here's the mistake. Stopping at the numbers. Saying the variance isn't the mean, so it's not Poisson, gets only part of the marks. Say what it means in context.",
          [{clear: 'board'}, {text: 'The variance is not equal to the mean, so it is not Poisson.', id: 'm'}, {strike: 'm'}, {text: 'Say what it means: the calls come in bursts.', tone: 'good'}]),
        b("So the takeaway. Events single, independent, at a constant rate. And for data, a mean close to the variance.",
          [{text: 'Single, independent, constant rate. For data: mean close to variance.', id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Scaling the rate', k: [4], layout: 'split',
      figure: {view: [-0.25, 2.25, -1.2, 2.2], axes: false},
      beats: [
        b("Here's a question that catches a lot of people. Calls arrive at a rate of three per hour. What's the chance of exactly four calls in two hours?",
          [{title: 'Scaling the rate'}, {text: R`$3$ calls per hour. $P(\text{exactly } 4 \text{ in } 2 \text{ hours})$?`},
            {draw: [{seg: [[0, 0], [2, 0]], color: 'muted'}, {seg: [[0, -0.12], [0, 0.12]], color: 'muted'}, {seg: [[1, -0.12], [1, 0.12]], color: 'muted'}, {seg: [[2, -0.12], [2, 0.12]], color: 'muted'}]}]),
        b("The rate is per hour, but the question is about two hours. So which lambda do we use?", [{math: R`\lambda = 3 \text{ or } \lambda = 6\,?`}]),
        b("Picture a timeline marked in hours. In the first hour we expect three calls.",
          [{draw: [{label: [0, -0.45], text: '0'}, {label: [1, -0.45], text: '1 h'}, {label: [2, -0.45], text: '2 h'},
            {rect: [[0, 0.2], 1, 0.9], fill: true, color: 'yellow', id: 'win'}, {label: [1, 1.6], text: R`$\lambda = 3$`, id: 'w1'}]}]),
        b("Stretch the window to two hours, and on average we expect twice as many. So lambda becomes six.",
          [{animate: {id: 'win', to: {rect: [[0, 0.2], 2, 0.9]}, dur: 1.5}}, {fade: 'w1'}, {draw: {label: [1, 1.6], text: R`$\lambda = 6$`, id: 'w2'}}], {t: R`Two hours: $\lambda = 6$.`}),
        b("Shrink it to twenty minutes, a third of an hour, and we expect a third as many. So lambda is one.",
          [{animate: {id: 'win', to: {rect: [[0, 0.2], 1 / 3, 0.9]}, dur: 1.5}}, {fade: 'w2'}, {draw: {label: [1, 1.6], text: R`$\lambda = 1$`, id: 'w3'}}], {t: R`Twenty minutes: $\lambda = 1$.`}),
        b("So why is that allowed? Because the rate is constant and the events are independent. Every hour behaves like every other hour, so the expected count is just the rate times the length of the interval.",
          [{math: R`\lambda = \text{rate} \times \text{length of interval}`, id: 'r'}, {box: 'r'}], {pause: 1.2}),
        b("In fact, two hours is two separate hours, each Po of three. And adding independent Poisson counts, which is the next part, gives Po of six. It all fits together.",
          [{fade: 'win'}, {fade: 'w3'}, {draw: [{rect: [[0.03, 0.2], 0.94, 0.9], fill: true, color: 'yellow', id: 'h1'}, {rect: [[1.03, 0.2], 0.94, 0.9], fill: true, color: 'blue', id: 'h2'},
            {label: [0.5, 0.65], text: R`$\text{Po}(3)$`, id: 'h1l'}, {label: [1.5, 0.65], text: R`$\text{Po}(3)$`, id: 'h2l'}, {label: [1, 1.6], text: R`$\text{Po}(3) + \text{Po}(3) = \text{Po}(6)$`, id: 'h6'}]}]),
        b("So, back to the question. Exactly four calls in two hours. Scale first. Three per hour for two hours gives lambda equals six.",
          [{clear: 'board'}, {math: R`X \sim \text{Po}(3 \times 2) = \text{Po}(6)`}], {t: R`$X \sim \text{Po}(6)$`}),
        b("Then P of X equals four is e to the minus six, times six to the four, over four factorial.",
          [{math: R`P(X = 4) = \dfrac{e^{-6}\,6^4}{4!}`}]),
        b("That's nought point one three three nine.",
          [{math: R`= 0.1339`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Find the probability of at least two calls in a twenty minute spell.",
          [{try: 'Pause the video and try: at least $2$ calls in $20$ minutes.', seconds: 30}, ...['h1', 'h2', 'h1l', 'h2l', 'h6'].map((id) => ({fade: id}))]),
        b("Twenty minutes is a third of an hour, so lambda is one. At least two is one minus P of X up to one, which is one minus two e to the minus one. That's nought point two six four two.",
          [{answer: R`$\lambda = 1$: $\ 1 - P(X \le 1) = 1 - 2e^{-1} = 0.2642$`}, {math: R`1 - 2e^{-1} = 0.2642`}, {draw: [{rect: [[0, 0.2], 1 / 3, 0.9], fill: true, color: 'yellow', id: 'tw'}, {label: [0.17, 1.6], text: R`$20$ min: $\lambda = 1$`, anchor: 'e', id: 'twl'}]}], {pause: 1.4}),
        b("Now one the other way round. The probability of no calls in t minutes is one half. Find t.",
          [{clear: 'board'}, {text: R`$P(\text{no calls in } t \text{ minutes}) = 0.5$. Find $t$.`}, {fade: 'twl'}, {animate: {id: 'tw', to: {rect: [[0, 0.2], 0.5, 0.9]}, dur: 1.2}}, {draw: {label: [0.25, 1.6], text: '$t$ minutes?', anchor: 'e', id: 'tq'}}]),
        b("Three an hour is nought point nought five a minute. So in t minutes, lambda is nought point nought five t.",
          [{math: R`\lambda = \tfrac{3}{60}t = 0.05t`}], {t: R`$\lambda = 0.05t$`}),
        b("No calls has probability e to the minus lambda. Set that equal to a half, and take logs: lambda is the natural log of two.",
          [{math: R`e^{-0.05t} = 0.5 \;\Rightarrow\; 0.05t = \ln 2`}]),
        b("So t is the natural log of two over nought point nought five, which is about thirteen point nine minutes.",
          [{math: R`t = \dfrac{\ln 2}{0.05} = 13.9 \text{ minutes}`, id: 'a2'}, {box: 'a2'}, {fade: 'tq'}, {animate: {id: 'tw', to: {rect: [[0, 0.2], 0.2310, 0.9]}, dur: 1.2}}, {draw: {label: [0.12, 1.6], text: '$13.9$ minutes', anchor: 'e', id: 'ta'}}], {pause: 1.4}),
        b("Here's the slip. Using lambda equals three for the two hour question. That gives nought point one six eight, which is the answer to a different question.",
          [{clear: 'board'}, {math: R`P(X = 4) = \dfrac{e^{-3}3^4}{4!} = 0.168`, id: 'm'}, {strike: 'm'}, {fade: 'tw'}, {fade: 'ta'}, {draw: [{rect: [[0, 0.2], 1, 0.9], color: 'pink', id: 'mw'}, {rect: [[0, 0.2], 2, 0.9], color: 'muted', dashed: true, id: 'mw2'}, {label: [1, 1.6], text: R`$\lambda = 3$ covers only $1$ h`, color: 'pink', id: 'mwl'}]}]),
        b("So the takeaway. Scale lambda to the interval in the question, before you calculate anything.",
          [{text: R`Scale $\lambda$ to the interval first.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Adding Poisson variables', k: [5], layout: 'split',
      figure: {view: [-2, 10.5, -1, 5], axes: false},
      beats: [
        b("Now suppose two shops each get customers at random. Shop A averages one point two an hour, and shop B nought point eight an hour. What can we say about the total?",
          [{title: 'Adding Poisson variables'}, {math: R`A \sim \text{Po}(1.2), \quad B \sim \text{Po}(0.8)`}], {t: R`$A \sim \text{Po}(1.2)$ and $B \sim \text{Po}(0.8)$ per hour.`}),
        b("Here are the two streams of customers, one above the other.",
          [{draw: [{seg: [[0, 4], [10, 4]], color: 'muted'}, {label: [-0.3, 4], text: 'A', anchor: 'w'}, ...dots(A, 4, 'blue', 'a'),
            {seg: [[0, 2.6], [10, 2.6]], color: 'muted'}, {label: [-0.3, 2.6], text: 'B', anchor: 'w'}, ...dots(Bt, 2.6, 'pink', 'b')]}]),
        b("Watch what happens when we drop both streams onto one timeline.",
          [{draw: [{seg: [[0, 0.5], [10, 0.5]], color: 'muted', id: 'ab'}, {label: [-0.3, 0.5], text: 'A + B', anchor: 'w', id: 'abl'}]},
            ...A.map((t, i) => ({animate: {id: 'a' + i, to: {point: [t, 0.5]}, dur: 1.6}, at: 1})), ...Bt.map((t, i) => ({animate: {id: 'b' + i, to: {point: [t, 0.5]}, dur: 1.6}, at: 1}))]),
        b("The combined stream still has customers arriving singly, independently, and at a constant rate. The rate is just one point two plus nought point eight, which is two an hour. So the total is Po of two.", [{math: R`1.2 + 0.8 = 2 \;\Rightarrow\; A + B \sim \text{Po}(2)`}, {draw: {label: [5, -0.4], text: R`$\text{Po}(2)$: $2$ an hour`, id: 'p2'}}], {pause: 1}),
        b("Here's the result. If X is Po of lambda and Y is Po of mu, and they're independent, then X plus Y is Po of lambda plus mu.",
          [{math: R`X \sim \text{Po}(\lambda),\ Y \sim \text{Po}(\mu) \text{ independent} \;\Rightarrow\; X + Y \sim \text{Po}(\lambda + \mu)`, id: 'res'}, {box: 'res'}], {pause: 1.4}),
        b("Let's check it in the simplest case. The total is nought only if both are nought. That's e to the minus lambda, times e to the minus mu, which is e to the minus lambda plus mu. Exactly the Poisson answer.",
          [{clear: 'board'}, {math: R`P(X + Y = 0) = e^{-\lambda}e^{-\mu} = e^{-(\lambda + \mu)}`}]),
        b("And the total is one if one count is one and the other is nought, either way round. Add the two cases, and you get lambda plus mu, times e to the minus lambda plus mu. Poisson again.",
          [{math: R`P(X + Y = 1) = \lambda e^{-\lambda}e^{-\mu} + e^{-\lambda}\mu e^{-\mu} = (\lambda + \mu)e^{-(\lambda + \mu)}`, id: 'one'}, {highlight: 'one'}], {pause: 1}),
        b("The general case works the same way, using the binomial theorem, and it drops out in one line from generating functions later. But the idea is already clear. Rates add.",
          [{math: R`\text{rates add: } \lambda + \mu`, id: 'ra'}, {box: 'ra'}]),
        b("Let's use it. Find the probability that the two shops get at least five customers between them in a two hour period.",
          [{clear: 'board'}, {text: 'Find the probability of at least $5$ customers in total in $2$ hours.'}, {highlight: 'ab'}]),
        b("Scale each rate to two hours first. Shop A has lambda two point four, and shop B has one point six.",
          [{math: R`A \sim \text{Po}(2.4), \quad B \sim \text{Po}(1.6)`}]),
        b("They're independent, so the total T is Po of four.",
          [{math: R`T = A + B \sim \text{Po}(4)`}], {t: R`$T \sim \text{Po}(4)$`}),
        b("At least five is one minus P of T up to four. That's one minus nought point six two eight eight, which is nought point three seven one two.",
          [{math: R`P(T \ge 5) = 1 - P(T \le 4) = 1 - 0.6288 = 0.3712`, id: 'a1'}, {box: 'a1'}], {pause: 1.4}),
        b("Your turn. Find the probability that the two shops get exactly three customers between them in two hours.",
          [{try: R`Pause the video and try: $P(T = 3)$ for $T \sim \text{Po}(4)$.`, seconds: 25}]),
        b("It's e to the minus four, times four cubed, over three factorial. That's nought point one nine five four.",
          [{answer: R`$\dfrac{e^{-4}4^3}{3!} = 0.1954$`}], {pause: 1.4}),
        b("Now here's a subtle trap. Two X is not Poisson. If X is Po of two, then two X has mean four, but its variance is four times two, which is eight. The mean and the variance differ, so it can't be Poisson.",
          [{clear: 'board'}, {math: R`2X \sim \text{Po}(4)`, id: 'm'}, {strike: 'm'}, {math: R`E(2X) = 4, \quad \operatorname{Var}(2X) = 2^2 \times 2 = 8`}]),
        b("And two X only takes even values, which no Poisson count does. X plus Y works because it's two separate counts. Two X is one count, doubled.",
          [{clear: 'figure'}, {draw: [{seg: [[0, 3.2], [10, 3.2]], color: 'muted'}, ...[0, 2, 4, 6, 8, 10].map((x) => ({point: [x, 3.2], color: 'pink'})),
            {label: [-0.2, 3.9], text: '$2X$: even values only', color: 'pink', anchor: 'e'},
            {seg: [[0, 1], [10, 1]], color: 'muted'}, ...[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((x) => ({point: [x, 1], color: 'blue'})),
            {label: [-0.2, 1.7], text: '$X + Y$: every whole number', color: 'blue', anchor: 'e'}]}], {pause: 1}),
        b("One more condition. The counts must be independent. If both shops share a car park that fills up, they aren't, and the result fails.",
          [{math: R`A, B \text{ independent}`, id: 'ind'}, {box: 'ind'}]),
        b("So the takeaway. Independent Poisson counts add, and so do their rates.",
          [{math: R`\text{Po}(\lambda) + \text{Po}(\mu) = \text{Po}(\lambda + \mu)\ \text{ if independent}`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Approximating the binomial', k: [6], layout: 'split',
      figure: {view: [-0.8, 10.8, -0.03, 0.3], axes: false},
      beats: [
        b("Last part. A factory makes four hundred chips, and each one is faulty with probability nought point nought nought five. The number faulty is binomial, four hundred, nought point nought nought five.",
          [{title: 'Approximating the binomial'}, {math: R`X \sim B(400, 0.005)`}], {t: R`$X \sim B(400, 0.005)$`}),
        b("Working that out exactly means huge numbers and tiny powers. Is there a shortcut? There is, and it's Poisson.",
          [{math: R`\binom{400}{x}\,0.005^x\,0.995^{400 - x}`}]),
        b("Here's B of ten, nought point three, in blue. Its mean is three. Next to it, in yellow, is Po of three.",
          [{draw: [{bars: {values: N(11, (x) => bi(10, 0.3, x)), labels: L11, x0: -0.18, width: 0.34}, id: 'bb'}, {bars: {values: poB(3), x0: 0.18, width: 0.34}, color: 'yellow', id: 'pp'},
            {label: [8, 0.26], text: R`$B(10, 0.3)$`, color: 'blue', id: 'n1'}, {label: [8, 0.22], text: R`$\text{Po}(3)$`, color: 'yellow', id: 'np'}]}],
          {t: R`$B(10, 0.3)$ in blue, $\text{Po}(3)$ in yellow.`}),
        b("They're similar, but not the same. Now keep the mean at three, but make n bigger and p smaller. Here's thirty and nought point one.",
          [{animate: {id: 'bb', to: {bars: {values: N(11, (x) => bi(30, 0.1, x))}}, dur: 1.6}}, {fade: 'n1'}, {draw: {label: [8, 0.26], text: R`$B(30, 0.1)$`, color: 'blue', id: 'n2'}}]),
        b("And here's a hundred and nought point nought three. The blue and the yellow bars are almost identical.",
          [{animate: {id: 'bb', to: {bars: {values: N(11, (x) => bi(100, 0.03, x))}}, dur: 1.6}}, {fade: 'n2'}, {draw: {label: [8, 0.26], text: R`$B(100, 0.03)$`, color: 'blue', id: 'n3'}}], {pause: 1}),
        b("So here's the rule. When n is large and p is small, B of n and p is approximately Po of n p.",
          [{math: R`B(n, p) \approx \text{Po}(np) \quad n \text{ large},\ p \text{ small}`, id: 'rule'}, {box: 'rule'}], {pause: 1.4}),
        b("So why does it work? The binomial has mean n p and variance n p times one minus p. When p is tiny, one minus p is almost one. So the variance is almost the mean, just like a Poisson.",
          [{clear: 'board'}, {math: R`\operatorname{Var}(X) = np(1 - p) \approx np = E(X)`}]),
        b("There's a deeper reason too. Chop an hour into n tiny pieces, each with a small chance of an event. Counting the pieces with an event is binomial. As the pieces shrink, you get events arriving singly, independently, at a constant rate. That's exactly the Poisson setting.",
          [{math: R`n \text{ pieces, each } p = \tfrac{\lambda}{n}`}, {highlight: 'bb'}, {highlight: 'pp'}]),
        b("If you like algebra, put p equal to lambda over n. As n grows, one minus lambda over n, to the power n, tends to e to the minus lambda. And the rest tends to lambda to the x over x factorial.",
          [{math: R`\binom{n}{x}\left(\frac{\lambda}{n}\right)^x\left(1 - \frac{\lambda}{n}\right)^{n - x} \to \dfrac{e^{-\lambda}\lambda^x}{x!}`}], {pause: 1.2}),
        b("Back to the chips. Estimate the probability that at most three are faulty.",
          [{clear: 'board'}, {text: R`$X \sim B(400, 0.005)$. Estimate $P(X \le 3)$.`}, {fade: 'n3'}, {fade: 'np'},
            {animate: {id: 'bb', to: {bars: {values: N(11, (x) => bi(400, 0.005, x))}}, dur: 1.5}}, {animate: {id: 'pp', to: {bars: {values: poB(2)}}, dur: 1.5}},
            {draw: [{label: [8, 0.26], text: R`$B(400, 0.005)$`, color: 'blue', id: 'n4'}, {label: [8, 0.22], text: R`$\text{Po}(2)$`, color: 'yellow', id: 'np2'}]}]),
        b("n is large and p is small, so use Po of n p. Four hundred times nought point nought nought five is two.",
          [{math: R`np = 2, \text{ so } X \approx \text{Po}(2)`}], {t: R`$np = 2$, so $X \approx \text{Po}(2)$.`}),
        b("P of X up to three, from the calculator, is nought point eight five seven one.",
          [{math: R`P(X \le 3) \approx 0.8571`, id: 'a1'}, {box: 'a1'}], {pause: 1.2}),
        b("The exact binomial answer is nought point eight five seven six. So the approximation is excellent.",
          [{math: R`\text{exact: } 0.8576 \quad \text{Poisson: } 0.8571`}, {highlight: 'bb'}]),
        b("Your turn. Each of a hundred and fifty letters has a two percent chance of going astray, independently. Estimate the probability that none go astray.",
          [{try: R`Pause the video and try: $X \sim B(150, 0.02)$. Estimate $P(X = 0)$.`, seconds: 25}, {fade: 'n4'}, {fade: 'np2'},
            {animate: {id: 'bb', to: {bars: {values: N(11, (x) => bi(150, 0.02, x))}}, dur: 1.5}}, {animate: {id: 'pp', to: {bars: {values: poB(3)}}, dur: 1.5}},
            {draw: [{label: [8, 0.26], text: R`$B(150, 0.02)$`, color: 'blue', id: 'n5'}, {label: [8, 0.22], text: R`$\text{Po}(3)$`, color: 'yellow', id: 'np3'}]}]),
        b("n p is three, so use Po of three. P of nought is e to the minus three, which is nought point nought four nine eight.",
          [{answer: R`$X \approx \text{Po}(3)$: $\ P(X = 0) \approx e^{-3} = 0.0498$`}], {pause: 1.4}),
        b("But don't use it when p isn't small. For B of twenty and nought point four, P of X equals eight is nought point one eight zero. Po of eight gives nought point one four zero. That's way off.",
          [{clear: 'board'}, {math: R`B(20, 0.4) \approx \text{Po}(8)`, id: 'm'}, {strike: 'm'}, {text: R`$0.180$ exact, but $0.140$ from $\text{Po}(8)$`, tone: 'muted'}, {fade: 'n5'}, {fade: 'np3'},
            {animate: {id: 'bb', to: {bars: {values: N(11, (x) => bi(20, 0.4, x))}}, dur: 1.5}}, {animate: {id: 'pp', to: {bars: {values: poB(8)}}, dur: 1.5}},
            {draw: [{label: [2, 0.26], text: R`$B(20, 0.4)$`, color: 'blue', id: 'n6'}, {label: [2, 0.22], text: R`$\text{Po}(8)$`, color: 'yellow', id: 'np4'}]}]),
        b("And in the exam, say why you're allowed: n is large and p is small. That sentence earns a mark.",
          [{math: R`n \text{ large},\ p \text{ small}`, id: 'why'}, {box: 'why'}]),
        b("So the takeaway. A binomial with large n and small p is close to Po of n p.",
          [{text: R`Large $n$, small $p$: $\ B(n, p) \approx \text{Po}(np)$.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]}
  ]};
})();
