/* Elements lecture: Continuous distributions (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-cont",
 "viz": [
  "plot",
  {
   "f": [
    "3*x^2/8"
   ],
   "x": [
    -0.2,
    2.3
   ],
   "y": [
    -0.1,
    1.7
   ],
   "sx": 0.5,
   "sy": 0.25,
   "shade": [
    0,
    0,
    1.587
   ],
   "vl": [
    1.587
   ],
   "pts": [
    [
     1.587,
     0.945,
     "median"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to work with random variables that can take any value in a range, like a time, a length or a mass. And by the end, you'll be able to find probabilities, the median, the mean and the variance, and describe the shape of the distribution. Think about a histogram of the times people take to finish a race. Make the bars thinner and thinner, and the tops smooth out into a curve. That curve is the probability density function. And here's the big change: integration takes over from adding up.",
 "ideas": [
  "So what is a probability density function? It's a curve that never goes below zero, and the total area under it is one. The probability that X lies between a and b is the area under the curve between them, just like the area of bars in a histogram. And here's the surprising part. The chance of any single exact value is zero, so less than and less than or equal to give the same answer.",
  "Next, the cumulative distribution function, capital F. F of x is the probability that X is at most x: all the area up to x. Find it by integrating f from the bottom of the range up to x. Always write it in full. It's zero below the range, your expression inside the range, and one above it.",
  "And it works backwards too. If you're given F, differentiate it to get f. That feels pretty reasonable, since integrating and differentiating undo each other. If F is in pieces, differentiate each piece separately. A quick check: F should rise smoothly from zero to one, with no jumps.",
  "So how do you find the median? It's the value m where F of m equals a half: half the area on each side. The lower quartile solves F equals nought point two five, and the upper quartile F equals nought point seven five. Any percentile works the same way. Just make sure your answer lies inside the range of the variable.",
  "For the mean, integrate x times f of x over the whole range. For the variance, integrate x squared times f of x, then take away the mean squared. It's exactly the same idea as the discrete case. The only change is that the sums have become integrals.",
  "In fact, the expectation of any function of X works this way: integrate g of x times f of x. So E of X squared is just the case where g is x squared. And the rules you already know still hold. E of a X plus b is a E of X plus b, and the variance of a X plus b is a squared times the variance of X.",
  "The mode is where the density is highest. So how do you find it? If the curve has a turning point inside the range, differentiate f and set it to zero. But if f is increasing all the way, the mode is at the right-hand end of the range. A quick sketch stops you missing that.",
  "Now the shape. Compare the mean, the median and the mode. If the mean is less than the median, which is less than the mode, the distribution has negative skew: a long tail to the left. If it's the other way round, it's positive skew. And if all three are equal, there's no skew. Always justify your answer with the three values, or with the shape of the curve.",
  "Finally, the simplest one of all: the continuous uniform distribution on a to b. Its density is flat, at one over b minus a. Its cumulative distribution function is x minus a, over b minus a. The mean is the midpoint, a plus b over two, and the variance is b minus a, squared, over twelve. You need to be able to derive all of these by integration."
 ],
 "examples": [
  {
   "q": "$f(x) = kx^2$ for $0 \\le x \\le 2$, and $0$ otherwise. Find $k$ and $P(X < 1)$.",
   "steps": [
    "\\int_0^2 kx^2\\,dx = \\tfrac{8k}{3} = 1 \\Rightarrow k = \\tfrac38",
    "P(X < 1) = \\int_0^1 \\tfrac38x^2\\,dx = \\tfrac18"
   ],
   "a": "k = \\tfrac38,\\ \\tfrac18"
  },
  {
   "q": "For the same $X$, find the median and $E(X)$.",
   "steps": [
    "F(x) = \\tfrac{x^3}{8} = 0.5 \\Rightarrow m = \\sqrt[3]4 = 1.587",
    "E(X) = \\int_0^2 \\tfrac38x^3\\,dx = \\tfrac38 \\times 4 = 1.5"
   ],
   "a": "1.587,\\ 1.5"
  },
  {
   "q": "$X$ is uniformly distributed on $[2, 8]$. Find its mean and variance.",
   "steps": [
    "\\text{mean} = \\tfrac{2 + 8}{2} = 5",
    "\\text{variance} = \\tfrac{(8 - 2)^2}{12} = 3"
   ],
   "a": "5,\\ 3"
  },
  {
   "q": "$F(x) = 0$ for $x < 0$, $F(x) = \\dfrac{x^2}{9}$ for $0 \\le x \\le 3$, and $F(x) = 1$ for $x > 3$. Find $f(x)$ and $P(1 < X < 2)$.",
   "steps": [
    "f(x) = \\dfrac{d}{dx}\\left(\\dfrac{x^2}{9}\\right) = \\dfrac{2x}{9} \\text{ for } 0 \\le x \\le 3 \\text{, and } 0 \\text{ otherwise}",
    "P(1 < X < 2) = F(2) - F(1) = \\tfrac49 - \\tfrac19 = \\tfrac13"
   ],
   "a": "f(x) = \\tfrac{2x}{9},\\ \\tfrac13",
   "say": [
    "Differentiate x squared over nine to get two x over nine, inside the range, and zero everywhere else.",
    "For the probability, use F twice: F of two minus F of one, four ninths minus one ninth, which is a third."
   ]
  },
  {
   "q": "For $f(x) = \\tfrac38x^2$ on $0 \\le x \\le 2$, the mean is $1.5$ and the median is $1.587$. Find the mode, and describe the skewness.",
   "steps": [
    "f \\text{ is increasing on } [0, 2] \\text{, so the mode is } 2",
    "\\text{mean } 1.5 < \\text{median } 1.587 < \\text{mode } 2",
    "\\text{negative skew}"
   ],
   "a": "\\text{mode } 2,\\ \\text{negative skew}",
   "say": [
    "The density keeps rising across the whole range, so it's highest at the right-hand end: the mode is two.",
    "Now compare: the mean, one point five, is less than the median, one point five eight seven, which is less than the mode, two.",
    "So the distribution has negative skew."
   ]
  },
  {
   "q": "For the same $X$, find $\\operatorname{Var}(X)$ and $\\operatorname{Var}(2X + 1)$.",
   "steps": [
    "E(X^2) = \\int_0^2 \\tfrac38x^4\\,dx = \\tfrac38 \\times \\tfrac{32}{5} = 2.4",
    "\\operatorname{Var}(X) = 2.4 - 1.5^2 = 0.15",
    "\\operatorname{Var}(2X + 1) = 4 \\times 0.15 = 0.6"
   ],
   "a": "0.15,\\ 0.6",
   "say": [
    "E of X squared is the integral of x squared times the density: three eighths times thirty two fifths, which is two point four.",
    "Take away the mean squared, two point two five, to get nought point one five.",
    "For two X plus one, the one disappears and the two gets squared: four times nought point one five is nought point six."
   ]
  },
  {
   "q": "Show that the mean of the uniform distribution on $[a, b]$ is $\\dfrac{a + b}{2}$.",
   "steps": [
    "E(X) = \\int_a^b \\dfrac{x}{b - a}\\,dx = \\dfrac{b^2 - a^2}{2(b - a)}",
    "= \\dfrac{(b - a)(b + a)}{2(b - a)} = \\dfrac{a + b}{2}"
   ],
   "a": "\\tfrac{a + b}{2}",
   "say": [
    "Integrate x times one over b minus a, from a to b, to get b squared minus a squared, over two times b minus a.",
    "Factorise the top as a difference of two squares, cancel b minus a, and you're left with a plus b over two."
   ]
  }
 ]
});

/* The lesson's video, part by part (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  const b = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  const r4 = (v) => +v.toFixed(4);
  /* the density used through the lesson, f(x) = 3/16 (4 - x^2) on [0, 2], and its cumulative distribution function */
  const f = '3/16*(4-x^2)', F = (x) => (12 * x - x * x * x) / 16;
  /* a histogram of it with n bars, as one step outline drawn at 16 sub-bars, so that every histogram has the same
     corners and one can turn smoothly into the next */
  const hist = (n) => {
    const pts = [], w = 2 / n, edge = (x) => Math.abs(x / w - Math.round(x / w)) < 1e-9;
    for (let i = 0; i < 16; i++) {
      const x0 = i / 8, x1 = (i + 1) / 8, k = Math.floor(x0 / w + 1e-9), h = r4((F((k + 1) * w) - F(k * w)) / w);
      /* down to the axis at the edge of each bar, so the bars show */
      pts.push([x0, edge(x0) ? 0 : h], [x0, h], [x1, h], [x1, edge(x1) ? 0 : h]);
    }
    return pts;
  };
  /* the second density, 4/27 x^2 (3 - x) on [0, 3] */
  const f2 = '4/27*x^2*(3-x)';

  EL.lec.specs['fs2-cont'].video = {asks: 2, scenes: [
    {part: 'Probability is area', k: [0], layout: 'split',
      figure: {view: [-0.3, 2.4, -0.06, 0.95], axes: true, ticks: [0.5, 0.25]},
      beats: [
        b("So today, we're going to work with random variables that can take any value in a range, like a time, a length or a mass. And by the end, you'll be able to find probabilities, the cumulative distribution function, the median and percentiles, the mean, the variance and the mode, and describe the shape of a distribution.",
          [{title: 'Continuous random variables'}, {draw: [{fn: f, domain: [0, 2], color: 'yellow', dashed: true, id: 'pf'}, {shade: {fn: f, to2: '0', from: 0.5, to: 1.2}, color: 'green', id: 'ps'}]}]),
        b("Here's a puzzle. Pick a random time between nought and two seconds. What's the probability that it's exactly one second? Not one point nought nought one. Exactly one.",
          [{fade: 'pf'}, {fade: 'ps'}, {draw: [{seg: [[0, 0.06], [2, 0.06]], color: 'muted', id: 'tl'}, {point: [1, 0.06], color: 'pink', id: 'p1', label: R`$X = 1$?`, anchor: 'n'}]}]),
        b("There are infinitely many possible times, so the answer has to be nought. Then how can we talk about probability at all? Well, we talk about ranges instead.", [{math: R`P(X = 1) = 0`, id: 'z'}, {draw: [{rect: [[0.8, 0.03], 0.4, 0.06], fill: true, color: 'green', id: 'rg'}, {label: [1.25, 0.06], text: 'a range', color: 'green', anchor: 'e', id: 'rgl'}], at: 1.5}], {pause: 1}),
        b("Here's a histogram of some times, with just two bars. The area of each bar is the probability of landing in it.",
          [{fade: 'tl'}, {fade: 'p1'}, {fade: 'rg'}, {fade: 'rgl'}, {draw: {poly: hist(2), fill: true, color: 'blue', id: 'h'}}]),
        b("Now make the bars narrower. Four bars. Eight bars. Sixteen. The tops get smoother and smoother.",
          [{animate: {id: 'h', to: {poly: hist(4)}, dur: 1.2}, at: 1.2}, {animate: {id: 'h', to: {poly: hist(8)}, dur: 1.2}, at: 2.8}, {animate: {id: 'h', to: {poly: hist(16)}, dur: 1.2}, at: 4.2}]),
        b("In the limit, the tops become a smooth curve. That curve is the probability density function, f of x.",
          [{draw: {fn: f, domain: [0, 2], color: 'yellow', id: 'f', label: R`$f(x)$`}}], {pause: 1}),
        b("So probability is area under the curve. The probability that X lies between a and b is the integral of f, from a to b.",
          [{math: R`P(a < X \le b) = \int_a^b f(x)\,dx`, id: 'r'}, {box: 'r'}, {fade: 'h', at: 3}], {t: R`$P(a < X \le b) = \int_a^b f(x)\,dx$`, pause: 1.4}),
        b("Two rules follow. f can never be negative, because areas can't be. And the total area must be one, because X has to land somewhere.",
          [{math: R`f(x) \ge 0, \qquad \int f(x)\,dx = 1`}]),
        b("And now the puzzle makes sense. The area above a single point has no width, so P of X equals a is nought. That means less than, and less than or equal to, give the same answer.",
          [{math: R`P(X = a) = 0`}], {pause: 1}),
        b("Let's do one. f of x is k times four minus x squared, for x between nought and two, and nought otherwise. Find k.",
          [{clear: 'board'}, {text: R`$f(x) = k(4 - x^2)$ for $0 \le x \le 2$, and $0$ otherwise. Find $k$.`}, {highlight: 'f'}]),
        b("The total area must be one. So integrate four minus x squared from nought to two. That's four x minus x cubed over three, which gives eight minus eight thirds. That's sixteen thirds.",
          [{math: R`\int_0^2 (4 - x^2)\,dx = \left[4x - \tfrac{x^3}{3}\right]_0^2 = \tfrac{16}{3}`}, {draw: {shade: {fn: f, to2: '0', from: 0, to: 2}, color: 'green', id: 'all', label: R`$1$`}}]),
        b("So k times sixteen thirds equals one, and k is three sixteenths.",
          [{math: R`k \cdot \tfrac{16}{3} = 1 \;\Rightarrow\; k = \tfrac{3}{16}`, id: 'k'}, {box: 'k'}], {pause: 1.4}),
        b("Now find P of X less than one. That's the area from nought to one.",
          [{fade: 'all'}, {draw: {shade: {fn: f, to2: '0', from: 0, to: 1}, color: 'green', id: 's1'}}, {math: R`P(X < 1) = \tfrac{3}{16}\int_0^1 (4 - x^2)\,dx = \tfrac{3}{16}\left(4 - \tfrac13\right)`}]),
        b("That's eleven sixteenths, which is nought point six eight seven five.",
          [{math: R`= \tfrac{11}{16} = 0.6875`, id: 'a1'}, {box: 'a1'}, {highlight: 's1'}], {pause: 1.4}),
        b("Your turn. Find P of X greater than one point five.",
          [{fade: 's1'}, {try: R`Pause the video and try: $P(X > 1.5)$.`, seconds: 35}, {draw: {seg: [[1.5, 0], [1.5, 0.6]], color: 'muted', dashed: true}}]),
        b("It's three sixteenths times the integral from one point five to two. The integral is eleven twenty fourths, so the answer is eleven over one hundred and twenty eight, about nought point zero eight six.",
          [{answer: R`$\tfrac{3}{16} \times \tfrac{11}{24} = \tfrac{11}{128} = 0.0859$`}, {draw: {shade: {fn: f, to2: '0', from: 1.5, to: 2}, color: 'green'}}], {pause: 1.4}),
        b("And here's the slip. Thinking f of one is the probability that X equals one. f of one is nine sixteenths, but that's a height, not a probability. P of X equals one is nought.",
          [{clear: 'board'}, {math: R`P(X = 1) = f(1) = \tfrac{9}{16}`, id: 'm'}, {strike: 'm'}, {math: R`P(X = 1) = 0`}, {clear: 'figure'},
            {draw: [{fn: f, domain: [0, 2], color: 'yellow', label: R`$f$`}, {seg: [[1, 0], [1, 0.5625]], color: 'pink', id: 'ht', label: R`height $\tfrac{9}{16}$`, anchor: 'w', labelAt: 0.5}, {point: [1, 0.5625], color: 'pink'}]}]),
        b("So the takeaway. For a continuous variable, probability is area under the density.",
          [{text: 'Probability is area under $f$. Total area $1$.', id: 'tk'}, {box: 'tk'}, {clear: 'figure'}, {draw: [{fn: f, domain: [0, 2], color: 'yellow'}, {shade: {fn: f, to2: '0', from: 0, to: 2}, color: 'green', label: R`area $1$`}]}], {pause: 1.6})
      ]},

    {part: 'The cumulative distribution function', k: [1], layout: 'split',
      figure: {view: [-0.5, 2.6, -0.08, 1.12], axes: true, ticks: [0.5, 0.25]},
      beats: [
        b("Very often we want the probability that X is up to some value. That's so useful, it gets its own function. The cumulative distribution function, capital F.",
          [{title: 'The cumulative distribution function'}, {draw: [{param: ['t', '(12*t-t^3)/16'], t: [0, 2], color: 'blue', dashed: true, id: 'pF'}, {seg: [[2, 1], [2.6, 1]], color: 'blue', dashed: true, id: 'pF2'}]}]),
        b("F of x is the probability that X is less than or equal to x. It's the area under f, from the far left, up to x.",
          [{math: R`F(x) = P(X \le x) = \int_{-\infty}^{x} f(t)\,dt`, id: 'd'}, {box: 'd'}, {fade: 'pF'}, {fade: 'pF2'},
            {draw: [{fn: f, domain: [0, 2], color: 'yellow', label: R`$f$`, id: 'fy'}, {shade: {fn: f, to2: '0', from: 0, to: 1}, color: 'green', id: 'sh1', label: R`$F(1)$`}, {seg: [[1, 0], [1, 0.95]], color: 'muted', dashed: true, id: 'x1', label: R`$x$`, anchor: 'n', labelAt: 1}]}], {t: R`$F(x) = P(X \le x) = \int_{-\infty}^x f(t)\,dt$`, pause: 1.2}),
        b("Picture it like this. Sweep a line from left to right across the density. F of x is the area swept so far. Watch F grow as the line moves.",
          [{fade: 'sh1'}, {fade: 'x1'}, {draw: [{shade: {fn: f, to2: '0', from: 0, to: 0.01}, color: 'green', id: 'sw'}, {param: ['t', '(12*t-t^3)/16'], t: [0, 0.01], color: 'blue', id: 'F'}]},
            {animate: {id: 'sw', to: {shade: {to: 2}}, dur: 4}, at: 1}, {animate: {id: 'F', to: {t: [0, 2]}, dur: 4}, at: 1},
            {draw: [{seg: [[-0.5, 0], [0, 0]], color: 'blue', id: 'F0'}, {seg: [[2, 1], [2.6, 1]], color: 'blue', id: 'F1'}, {label: [2.3, 1.07], text: R`$F$`, color: 'blue'}], at: 5}]),
        b("So F starts at nought, climbs while there's area to collect, and ends at one. It never goes down, because area can't be negative.",
          [{draw: [{point: [0, 0], color: 'blue', label: R`$0$`, anchor: 'nw'}, {point: [2, 1], color: 'blue', label: R`$1$`, anchor: 'nw', id: 'o1'}]}, {highlight: 'F', at: 1.5}]),
        b("Notice that F is steepest where f is highest. The faster the area piles up, the faster F climbs. Hold on to that. It's the next part.", [{fade: 'sw'}, {draw: [{point: [0, 0.75], color: 'yellow', id: 'top'}, {line: [[0, 0], [1, 0.75]], color: 'pink', id: 'tg'}]}, {highlight: 'top'}], {pause: 1}),
        b("Let's find F for our density, three sixteenths times four minus x squared.",
          [{clear: 'board'}, {math: R`f(x) = \tfrac{3}{16}(4 - x^2), \quad 0 \le x \le 2`}, {fade: 'tg'}, {fade: 'top'}, {highlight: 'fy'}]),
        b("For x between nought and two, integrate from nought up to x. Use t as the letter inside, so it doesn't clash with x.",
          [{math: R`F(x) = \int_0^x \tfrac{3}{16}(4 - t^2)\,dt = \tfrac{3}{16}\left(4x - \tfrac{x^3}{3}\right)`}]),
        b("Tidy it up: twelve x minus x cubed, all over sixteen.",
          [{math: R`F(x) = \dfrac{12x - x^3}{16}`}]),
        b("Check it. At x equals two, that's twenty four minus eight, over sixteen, which is one. Good.",
          [{math: R`F(2) = \tfrac{24 - 8}{16} = 1 \ \checkmark`}, {highlight: 'o1'}]),
        b("Now write F in full. Below nought, no area has been collected, so F is nought. Above two, all of it has, so F is one.",
          [{math: R`F(x) = \begin{cases} 0 & x < 0 \\ \dfrac{12x - x^3}{16} & 0 \le x \le 2 \\ 1 & x > 2 \end{cases}`, id: 'Ff'}, {box: 'Ff'}, {highlight: 'F0'}, {highlight: 'F1'}], {pause: 1.4}),
        b("Why bother with the outside pieces? Because F is defined for every x, and mark schemes give marks for them.",
          [{highlight: 'F0'}, {highlight: 'F1'}, {highlight: 'Ff'}]),
        b("With F, probabilities are quick. P of X between a half and one is F of one, minus F of a half. That's nought point six eight seven five minus nought point three six seven two, which is nought point three two zero three.",
          [{clear: 'board'}, {math: R`P(0.5 < X \le 1) = F(1) - F(0.5) = 0.6875 - 0.3672 = 0.3203`, id: 'a1'}, {box: 'a1'},
            {draw: [{shade: {fn: f, to2: '0', from: 0.5, to: 1}, color: 'green', id: 'sh2'}, {seg: [[0.5, 0.3672], [1, 0.3672]], color: 'muted', dashed: true, id: 'h1'}, {seg: [[1, 0.3672], [1, 0.6875]], color: 'pink', id: 'rise', label: R`$0.3203$`, anchor: 'e'}]}], {pause: 1.2}),
        b("Your turn. Use F to find P of X greater than one and a half.",
          [{try: R`Pause the video and try: $P(X > 1.5) = 1 - F(1.5)$.`, seconds: 30}, {fade: 'sh2'}, {fade: 'h1'}, {fade: 'rise'}, {draw: {seg: [[1.5, 0], [1.5, 1.05]], color: 'muted', dashed: true}}]),
        b("F of one point five is eighteen minus three point three seven five, over sixteen, which is nought point nine one four. So the answer is nought point zero eight six. The same as before, as it should be.",
          [{answer: R`$1 - F(1.5) = 1 - 0.9141 = 0.0859$`}, {draw: [{shade: {fn: f, to2: '0', from: 1.5, to: 2}, color: 'green'}, {seg: [[1.5, 0.9141], [1.5, 1]], color: 'pink', label: R`$0.0859$`, anchor: 'w'}]}], {pause: 1.4}),
        b("If f comes in pieces, so does F. Integrate the first piece. Then start the second piece from where the first one ended. Say f is x over two up to one, then a half up to two point five.",
          [{math: R`f(x) = \tfrac{x}{2} \ (0 \le x \le 1), \quad f(x) = \tfrac12 \ (1 < x \le 2.5)`}, {clear: 'figure'},
            {draw: {seg: [[0, 0], [1, 0.5], [2.5, 0.5], [2.5, 0]], color: 'yellow', id: 'fp', label: R`$f$`, labelAt: 0.55}}]),
        b("The first piece gives x squared over four, which reaches a quarter at x equals one. So the second piece is a quarter, plus a half times x minus one. That's two x minus one, over four.",
          [{math: R`F(x) = \tfrac{x^2}{4} \ (0 \le x \le 1), \quad F(x) = \tfrac14 + \tfrac12(x - 1) = \tfrac{2x - 1}{4} \ (1 < x \le 2.5)`},
            {draw: [{fn: 'x^2/4', domain: [0, 1], color: 'blue', id: 'q1'}, {point: [1, 0.25], color: 'green', id: 'jn', label: R`$\tfrac14$`, anchor: 'se'}, {fn: '(2*x-1)/4', domain: [1, 2.5], color: 'blue', id: 'q2', label: R`$F$`, labelAt: 2}]}]),
        b("Here's the slip. Starting the second piece from nought, as if no area came before it. That gives a half times x minus one, which jumps down at the join.",
          [{math: R`F(x) = \tfrac12(x - 1)`, id: 'm'}, {strike: 'm'}, {draw: {fn: '(x-1)/2', domain: [1, 2.5], color: 'pink', dashed: true, id: 'wr', label: 'jumps down', labelAt: 2.2}}]),
        b("So the takeaway. F of x is the area up to x. Write it in full, from nought to one, and join the pieces up.",
          [{text: R`$F(x)$ is the area up to $x$. Write it in full: $0$, the pieces joined up, then $1$.`, id: 'tk'}, {box: 'tk'}, {fade: 'wr'}, {highlight: 'jn'}, {highlight: 'q1'}, {highlight: 'q2'}], {pause: 1.6})
      ]},

    {part: 'From F back to f', k: [2], layout: 'split',
      figure: {view: [-0.4, 3, -0.08, 1.12], axes: true, ticks: [0.5, 0.25]},
      beats: [
        b("Now the other way round. If you're given F, how do you get back to f?",
          [{title: 'From F back to f'}, {draw: [{fn: 'x^2/4', domain: [0, 1], color: 'blue', dashed: true, id: 'p1'}, {fn: '(2*x-1)/4', domain: [1, 2.5], color: 'blue', dashed: true, id: 'p2'}]}]),
        b("We saw that F climbs steeply where f is high. In fact, f is exactly the gradient of F. F is the integral of f, and differentiating undoes integrating.",
          [{math: R`f(x) = \dfrac{d}{dx}F(x)`, id: 'r'}, {box: 'r'}, {draw: {line: [[0.8, 0.16], [1.3, 0.36]], color: 'pink', id: 't0', label: R`gradient $= f$`, anchor: 'w'}}], {t: R`$f(x) = \frac{d}{dx}F(x)$`, pause: 1.4}),
        b("Here's the F we built at the end of the last part. Nought, then x squared over four, then two x minus one over four, then one.",
          [{math: R`F(x) = \begin{cases} 0 & x < 0 \\ \frac{x^2}{4} & 0 \le x \le 1 \\ \frac{2x - 1}{4} & 1 < x \le 2.5 \\ 1 & x > 2.5 \end{cases}`},
            {fade: 't0'}, {fade: 'p1'}, {fade: 'p2'},
            {draw: [{seg: [[-0.4, 0], [0, 0]], color: 'blue'}, {fn: 'x^2/4', domain: [0, 1], color: 'blue'}, {fn: '(2*x-1)/4', domain: [1, 2.5], color: 'blue'}, {seg: [[2.5, 1], [3, 1]], color: 'blue'}, {label: [2.8, 1.07], text: R`$F$`, color: 'blue'}]}]),
        b("Slide a tangent along F. Its gradient is f. On the curved piece, the tangent gets steeper. On the straight piece, it stays the same.",
          [{draw: {line: [[0.3, 0.0225], [1.3, 0.1725]], color: 'pink', id: 'tg'}}, {animate: {id: 'tg', to: {line: [[0.9, 0.2025], [1.9, 0.6525]]}, dur: 1.8}, at: 1.5},
            {animate: {id: 'tg', to: {line: [[1.8, 0.65], [2.8, 1.15]]}, dur: 1.8}, at: 3.6}]),
        b("So differentiate each piece separately. x squared over four gives x over two. Two x minus one, over four, gives a half.",
          [{clear: 'board'}, {math: R`\frac{d}{dx}\left(\frac{x^2}{4}\right) = \frac{x}{2}, \qquad \frac{d}{dx}\left(\frac{2x - 1}{4}\right) = \frac12`}]),
        b("Outside the range, F is constant, so its gradient is nought. So f is nought there.",
          [{math: R`f(x) = \begin{cases} \frac{x}{2} & 0 \le x \le 1 \\ \frac12 & 1 < x \le 2.5 \\ 0 & \text{otherwise} \end{cases}`, id: 'fa'}, {box: 'fa'}], {pause: 1.2}),
        b("Here's f. A ramp, then a flat top. Exactly the density we started from.",
          [{fade: 'tg'}, {draw: [{seg: [[0, 0], [1, 0.5], [2.5, 0.5], [2.5, 0]], color: 'yellow', id: 'fy'}, {label: [1.7, 0.58], text: R`$f$`, color: 'yellow'}]}]),
        b("Check the area is one. A quarter under the ramp, and one and a half times a half under the flat part. A quarter plus three quarters is one.", [{math: R`\tfrac12 \times 1 \times \tfrac12 + 1.5 \times \tfrac12 = \tfrac14 + \tfrac34 = 1`},
            {draw: [{poly: [[0, 0], [1, 0.5], [1, 0]], fill: true, color: 'green', label: R`$\tfrac14$`, anchor: 'c'}, {rect: [[1, 0], 1.5, 0.5], fill: true, color: 'green', label: R`$\tfrac34$`}]}], {pause: 1}),
        b("Let's do one. F of x is x squared minus one, over eight, for x between one and three. Find f of x, and P of X between one and a half and two and a half.",
          [{clear: 'all'}, {text: R`$F(x) = \dfrac{x^2 - 1}{8}$ for $1 \le x \le 3$ ($0$ below, $1$ above). Find $f(x)$ and $P(1.5 < X < 2.5)$.`},
            {draw: [{seg: [[-0.4, 0], [1, 0]], color: 'blue'}, {fn: '(x^2-1)/8', domain: [1, 3], color: 'blue', label: R`$F$`}]}]),
        b("Differentiate. Two x over eight is x over four, for x between one and three, and nought otherwise.",
          [{math: R`f(x) = \dfrac{x}{4} \ (1 \le x \le 3), \quad 0 \text{ otherwise}`}, {draw: {fn: 'x/4', domain: [1, 3], color: 'yellow', label: R`$f$`}}]),
        b("For the probability, use F directly. F of two point five minus F of one point five. That's five point two five over eight, minus one point two five over eight, which is four eighths, a half.",
          [{math: R`F(2.5) - F(1.5) = \tfrac{5.25}{8} - \tfrac{1.25}{8} = \tfrac12`, id: 'a1'}, {box: 'a1'},
            {draw: [{shade: {fn: 'x/4', to2: '0', from: 1.5, to: 2.5}, color: 'green', label: R`$\tfrac12$`}, {seg: [[1.5, 0.15625], [2.5, 0.15625]], color: 'muted', dashed: true}, {seg: [[2.5, 0.15625], [2.5, 0.65625]], color: 'pink', label: R`$\tfrac12$`, anchor: 'e'}]}], {pause: 1.4}),
        b("Your turn. F of x is x cubed over twenty seven, for x between nought and three. Find f of x, and P of X greater than two.",
          [{try: R`Pause the video and try: $F(x) = \dfrac{x^3}{27}$, $0 \le x \le 3$. Find $f(x)$ and $P(X > 2)$.`, seconds: 35}, {clear: 'figure'},
            {draw: [{seg: [[-0.4, 0], [0, 0]], color: 'blue'}, {fn: 'x^3/27', domain: [0, 3], color: 'blue', label: R`$F$`, labelAt: 2.4}]}]),
        b("f of x is three x squared over twenty seven, which is x squared over nine, between nought and three, and nought otherwise. And P of X greater than two is one minus eight over twenty seven, which is nineteen over twenty seven.",
          [{answer: R`$f(x) = \tfrac{x^2}{9}$ on $[0, 3]$; $\ P(X > 2) = 1 - \tfrac{8}{27} = \tfrac{19}{27}$`},
            {draw: [{fn: 'x^2/9', domain: [0, 3], color: 'yellow', label: R`$f$`, labelAt: 2.9}, {shade: {fn: 'x^2/9', to2: '0', from: 2, to: 3}, color: 'green'}]}], {pause: 1.4}),
        b("Here's the slip. Writing f as just the formula, with no range. Without the range, and nought otherwise, the answer isn't complete.",
          [{clear: 'board'}, {math: R`f(x) = \tfrac{x}{4}`, id: 'm'}, {strike: 'm'}, {math: R`f(x) = \tfrac{x}{4} \ (1 \le x \le 3), \ 0 \text{ otherwise}`}, {clear: 'figure'},
            {draw: [{fn: 'x/4', domain: [-0.4, 3], color: 'pink', dashed: true, id: 'wr'}, {seg: [[-0.4, 0], [1, 0]], color: 'yellow'}, {fn: 'x/4', domain: [1, 3], color: 'yellow', label: R`$f$`, labelAt: 2.2}, {seg: [[1, 0], [1, 0.25]], color: 'yellow', dashed: true}]}]),
        b("So the takeaway. Differentiate F, piece by piece, and give every piece its range.",
          [{text: R`$f = \dfrac{dF}{dx}$, piece by piece, each with its range.`, id: 'tk'}, {box: 'tk'}, {fade: 'wr'}], {pause: 1.6})
      ]},

    {part: 'Median, quartiles and percentiles', k: [3], layout: 'split',
      figure: {view: [-0.3, 2.9, -0.08, 1.12], axes: true, ticks: [0.5, 0.25]},
      beats: [
        b("The median is the middle value. Half the probability lies below it, and half above. So for a continuous variable, it's where F equals a half.",
          [{title: 'Median and percentiles'}, {math: R`F(m) = 0.5`, id: 'r'}, {box: 'r'},
            {draw: [{seg: [[-0.3, 0], [0, 0]], color: 'blue'}, {fn: 'x^2/4', domain: [0, 1], color: 'blue', id: 'f1'}, {fn: '(2*x-1)/4', domain: [1, 2.5], color: 'blue', id: 'f2'}, {seg: [[2.5, 1], [2.9, 1]], color: 'blue'}, {label: [2.7, 1.07], text: R`$F$`, color: 'blue'}, {seg: [[0, 0.5], [2.9, 0.5]], color: 'yellow', dashed: true, id: 'hh'}]}], {pause: 1.2}),
        b("The quartiles work the same way, where F is a quarter and three quarters. And any percentile: the ninetieth percentile is where F is nought point nine.",
          [{list: [R`lower quartile: $F(q_1) = 0.25$`, R`upper quartile: $F(q_3) = 0.75$`, R`90th percentile: $F(x) = 0.9$`]},
            {draw: [{seg: [[0, 0.25], [2.9, 0.25]], color: 'green', dashed: true, id: 'h1'}, {seg: [[0, 0.75], [2.9, 0.75]], color: 'green', dashed: true, id: 'h3'}, {seg: [[0, 0.9], [2.9, 0.9]], color: 'pink', dashed: true, id: 'h9'}]}]),
        b("On a graph of F, read across from a half to the curve, then straight down. That's the median.",
          [{fade: 'h1'}, {fade: 'h3'}, {fade: 'h9'}, {fade: 'hh'},
            {draw: {seg: [[0, 0.5], [1.5, 0.5], [1.5, 0]], color: 'yellow', dashed: true, arrow: true, id: 'md'}, at: 1.2}]),
        b("Let's work it out for this F: x squared over four up to one, then two x minus one, over four, up to two point five. First, which piece? At the join, x equals one, F is a quarter. A half is more than a quarter, so the median is in the second piece.",
          [{clear: 'board'}, {math: R`F(1) = \tfrac14 < \tfrac12 \;\Rightarrow\; \text{second piece}`}, {draw: {point: [1, 0.25], color: 'green', id: 'jn', label: R`$F(1) = \tfrac14$`, anchor: 'nw'}}, {highlight: 'f2', at: 4}]),
        b("Two m minus one, over four, equals a half. So two m minus one is two, and m is one and a half.",
          [{math: R`\dfrac{2m - 1}{4} = \dfrac12 \;\Rightarrow\; m = 1.5`, id: 'a1'}, {box: 'a1'}, {highlight: 'md'}], {pause: 1.4}),
        b("The lower quartile is where F is a quarter. That's exactly at the join, so the lower quartile is one.",
          [{math: R`F(q_1) = \tfrac14 \;\Rightarrow\; q_1 = 1`}, {draw: {seg: [[0, 0.25], [1, 0.25], [1, 0]], color: 'green', dashed: true, arrow: true}}]),
        b("Now the tenth percentile. F is nought point one, which is below a quarter, so use the first piece. x squared over four is nought point one, so x is root nought point four, which is nought point six three two.",
          [{math: R`\dfrac{x^2}{4} = 0.1 \;\Rightarrow\; x = \sqrt{0.4} = 0.632`}, {draw: {seg: [[0, 0.1], [0.632, 0.1], [0.632, 0]], color: 'pink', dashed: true, arrow: true}}]),
        b("Here's the trap. Solving for the median in the wrong piece. m squared over four equals a half gives root two, about one point four one. But the first piece only runs up to one, so that answer isn't valid.",
          [{math: R`\dfrac{m^2}{4} = \dfrac12 \Rightarrow m = \sqrt2`, id: 'm'}, {strike: 'm'},
            {draw: [{fn: 'x^2/4', domain: [1, 1.4142], color: 'pink', dashed: true, id: 'wr'}, {point: [1.4142, 0.5], color: 'pink', id: 'wp', label: R`$\sqrt2$?`, anchor: 'n'}]}]),
        b("So always check that your answer lies in the range of the piece you used.", [{draw: {seg: [[1, 0], [1, 1.05]], color: 'muted', dashed: true, id: 'vj', label: R`$x \le 1$ ends here`, anchor: 'e', labelAt: 0.95}}, {highlight: 'f1'}], {pause: 1}),
        b("Your turn. Find the upper quartile, and the ninetieth percentile.",
          [{try: R`Pause the video and try: solve $F(x) = 0.75$ and $F(x) = 0.9$.`, seconds: 35}, {fade: 'wr'}, {fade: 'wp'}, {fade: 'vj'},
            {draw: [{seg: [[0, 0.75], [2, 0.75]], color: 'green', dashed: true}, {seg: [[0, 0.9], [2.3, 0.9]], color: 'pink', dashed: true}]}]),
        b("Both are in the second piece. Two x minus one, over four, equals three quarters, gives x equals two. And equal to nought point nine gives x equals two point three.",
          [{answer: R`$q_3 = 2$; $\ $ 90th percentile $= 2.3$`}, {draw: [{seg: [[2, 0.75], [2, 0]], color: 'green', dashed: true, arrow: true}, {seg: [[2.3, 0.9], [2.3, 0]], color: 'pink', dashed: true, arrow: true}]}], {pause: 1.4}),
        b("Sometimes the equation isn't so friendly. For our first density, F is twelve x minus x cubed, over sixteen. Setting that to a half gives m cubed, minus twelve m, plus eight, equals nought.",
          [{clear: 'all'}, {math: R`\dfrac{12m - m^3}{16} = \dfrac12 \;\Rightarrow\; m^3 - 12m + 8 = 0`}, {draw: [{seg: [[-0.3, 0], [0, 0]], color: 'blue'}, {fn: '(12*x-x^3)/16', domain: [0, 2], color: 'blue', label: R`$F$`}, {seg: [[0, 0.5], [0.695, 0.5], [0.695, 0]], color: 'yellow', dashed: true, arrow: true}]}]),
        b("It doesn't factorise. So either solve it on your calculator, or show the median lies between two values by a change of sign. F of nought point six nine is just under a half, and F of nought point seven is just over.",
          [{math: R`F(0.69) = 0.4970, \quad F(0.70) = 0.5036`}, {draw: [{point: [0.69, 0.497], color: 'pink'}, {point: [0.7, 0.5036], color: 'green'}, {label: [0.8, 0.42], text: R`$0.69 < m < 0.70$`, color: 'yellow', anchor: 'e'}]}]),
        b("So the median is nought point six nine five, to three significant figures.",
          [{math: R`m = 0.695`, id: 'a2'}, {box: 'a2'}], {pause: 1.4}),
        b("So the takeaway. Set F equal to the fraction you want, in the right piece, and check your answer is in that piece's range.",
          [{text: R`Median: $F(m) = 0.5$, in the right piece. Check the range.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Mean and variance', k: [4, 5], layout: 'split',
      figure: {view: [-0.3, 2.4, -0.18, 0.95], axes: true, ticks: [0.5, 0.25]},
      beats: [
        b("How do we find the mean of a continuous variable? For a discrete one, we multiplied each value by its probability, and added up.",
          [{title: 'Mean and variance'}, {math: R`\text{discrete: } E(X) = \sum x\,P(X = x)`}, {draw: {bars: {values: [0.3, 0.5, 0.2], x0: 0.2, width: 0.12}, color: 'pink', id: 'db'}}]),
        b("For a continuous one, chop the range into thin strips. A strip at x, of width d x, has probability of about f of x, d x. Multiply by x, and add up all the strips. In the limit, the sum becomes an integral.",
          [{fade: 'db'}, {draw: [{fn: f, domain: [0, 2], color: 'yellow', label: R`$f$`}, {rect: [[0.2, 0], 0.1, 0.7383], fill: true, color: 'green', id: 'st'}]},
            {animate: {id: 'st', to: {rect: [[1.6, 0], 0.1, 0.2395]}, dur: 3}, at: 1.5},
            {math: R`E(X) = \int x\,f(x)\,dx`, id: 'r', at: 2}, {box: 'r', at: 4}], {t: R`$E(X) = \int x f(x)\,dx$`, pause: 1.2}),
        b("Here's a nice way to picture the mean. Cut the shape of f out of card. It would balance on the mean.",
          [{fade: 'st'}, {draw: {poly: [[0.75, 0], [0.66, -0.14], [0.84, -0.14]], fill: true, color: 'white', id: 'pv'}}]),
        b("The variance works just as before. It's the mean of x squared, minus the mean squared.",
          [{math: R`\operatorname{Var}(X) = \int x^2 f(x)\,dx - \mu^2`, id: 'v'}, {box: 'v'}, {draw: {seg: [[0.263, 0.08], [1.237, 0.08]], color: 'pink', id: 'sd', label: R`$\pm\sigma$`, anchor: 'n'}}], {pause: 1.2}),
        b("Let's use our density, three sixteenths times four minus x squared. First the mean: three sixteenths times the integral of four x minus x cubed. That's two x squared minus x to the four over four, from nought to two, which is eight minus four.",
          [{clear: 'board'}, {math: R`E(X) = \tfrac{3}{16}\int_0^2 (4x - x^3)\,dx = \tfrac{3}{16}\left[2x^2 - \tfrac{x^4}{4}\right]_0^2 = \tfrac{3}{16} \times 4`}]),
        b("So the mean is three quarters. And look, that's exactly where the card balances.",
          [{math: R`E(X) = 0.75`, id: 'a1'}, {box: 'a1'}, {highlight: 'pv'}, {draw: {seg: [[0.75, 0], [0.75, 0.64]], color: 'white', dashed: true, label: R`$0.75$`, anchor: 'n', labelAt: 1}}], {pause: 1.2}),
        b("Now E of X squared. Three sixteenths times the integral of four x squared minus x to the four. That's three sixteenths times thirty two thirds minus thirty two fifths, which is four fifths.",
          [{math: R`E(X^2) = \tfrac{3}{16}\int_0^2 (4x^2 - x^4)\,dx = \tfrac{3}{16}\left(\tfrac{32}{3} - \tfrac{32}{5}\right) = 0.8`},
            {draw: [{fn: '3/16*x^2*(4-x^2)', domain: [0, 2], color: 'blue', id: 'x2f', label: R`$x^2 f(x)$`, labelAt: 1.75}, {shade: {fn: '3/16*x^2*(4-x^2)', to2: '0', from: 0, to: 2}, color: 'blue', id: 'x2s'}]}]),
        b("So the variance is nought point eight, minus nought point seven five squared. That's nought point two three seven five.",
          [{math: R`\operatorname{Var}(X) = 0.8 - 0.75^2 = 0.2375`, id: 'a2'}, {box: 'a2'}, {highlight: 'sd'}], {pause: 1.4}),
        b("This works for any function of X. The expected value of g of X is the integral of g of x, times f of x.",
          [{clear: 'board'}, {math: R`E\big(g(X)\big) = \int g(x)\,f(x)\,dx`, id: 'g'}, {box: 'g'}], {pause: 1.2}),
        b("For example, say X is the side of a square tile, in centimetres. Its expected area is E of X squared, which is nought point eight. That's not the mean side squared, which is only nought point five six two five.",
          [{math: R`E(X^2) = 0.8 \ne [E(X)]^2 = 0.5625`}, {highlight: 'x2s'}]),
        b("And the rules for a X plus b carry straight over. E of a X plus b is a E of X, plus b. And the variance of a X plus b is a squared times the variance.",
          [{math: R`E(aX + b) = aE(X) + b, \quad \operatorname{Var}(aX + b) = a^2\operatorname{Var}(X)`}, {fade: 'x2f'}, {fade: 'x2s'}]),
        b("So why does the b vanish from the variance? Adding b slides the whole distribution along, without changing its spread. And multiplying by a stretches every distance from the mean by a, so the squared distances grow by a squared.",
          [{draw: {fn: '3/16*(4-(x-c)^2)', params: {c: 0}, domain: [0, 2], color: 'green', dashed: true, id: 'fc'}},
            {animate: {id: 'fc', to: {params: {c: 0.35}, domain: [0.35, 2.35]}, dur: 2}, at: 1},
            {animate: {id: 'sd', to: {seg: [[0.613, 0.08], [1.587, 0.08]]}, dur: 2}, at: 1}, {highlight: 'sd', at: 3.2}]),
        b("So for four X minus one, the mean is four times nought point seven five, minus one, which is two. The variance is sixteen times nought point two three seven five, which is three point eight.",
          [{math: R`E(4X - 1) = 2, \quad \operatorname{Var}(4X - 1) = 16 \times 0.2375 = 3.8`}, {fade: 'fc'}, {animate: {id: 'sd', to: {seg: [[0.263, 0.08], [1.237, 0.08]]}, dur: 1}}]),
        b("Your turn. Find the mean and the variance of two X plus three.",
          [{try: R`Pause the video and try: $E(2X + 3)$ and $\operatorname{Var}(2X + 3)$.`, seconds: 25}]),
        b("The mean is two times nought point seven five, plus three, which is four point five. The variance is four times nought point two three seven five, which is nought point nine five.",
          [{answer: R`$E = 4.5$, $\ \operatorname{Var} = 0.95$`}], {pause: 1.4}),
        b("Here's the slip. Taking E of X squared to be the mean, squared. They're different, and their difference is exactly the variance.",
          [{clear: 'board'}, {math: R`E(X^2) = [E(X)]^2`, id: 'm'}, {strike: 'm'}, {math: R`E(X^2) - [E(X)]^2 = \operatorname{Var}(X)`}, {highlight: 'sd'}]),
        b("So the takeaway. Integrate x times f for the mean, and x squared times f for the variance, then take off the mean squared.",
          [{text: R`Mean: $\int xf\,dx$. Variance: $\int x^2f\,dx - \mu^2$.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'Mode and skewness', k: [6, 7], layout: 'split',
      figure: {view: [-0.3, 3.3, -0.06, 0.84], axes: true, ticks: [0.5, 0.25]},
      beats: [
        b("The mode of a continuous distribution is the value where the density is highest. It's the peak of f.",
          [{title: 'Mode and skewness'}, {text: 'Mode: where $f$ is greatest.', id: 'r'}, {box: 'r'},
            {draw: [{fn: f2, domain: [0, 3], color: 'yellow', dashed: true, id: 'pv'}, {point: [2, 0.5926], color: 'pink', id: 'pk', label: 'peak', anchor: 'n'}]}]),
        b("If the peak is inside the range, find it by differentiating f and setting it to nought. If f just keeps rising, or keeps falling, the mode is at one end of the range.",
          [{math: R`f'(x) = 0 \ \text{at the peak}`}, {draw: {seg: [[1.4, 0.5926], [2.6, 0.5926]], color: 'pink', id: 'tg', label: R`gradient $0$`, anchor: 'w', labelAt: 0}}]),
        b("Here's a new density. f of x is four over twenty seven, times x squared, times three minus x, for x between nought and three.",
          [{math: R`f(x) = \tfrac{4}{27}x^2(3 - x), \quad 0 \le x \le 3`}, {fade: 'pv'}, {fade: 'pk'}, {fade: 'tg'}, {draw: {fn: f2, domain: [0, 3], color: 'yellow', label: R`$f$`, id: 'f2', labelAt: 2.7}}]),
        b("Differentiate. Four over twenty seven, times six x minus three x squared. That's nought when x is nought, or x is two.",
          [{math: R`f'(x) = \tfrac{4}{27}(6x - 3x^2) = 0 \;\Rightarrow\; x = 0 \text{ or } 2`}, {draw: [{point: [0, 0], color: 'pink', id: 'z0'}, {point: [2, 0.5926], color: 'pink', id: 'z2'}]}]),
        b("f is nought at x equals nought, so x equals two is the peak. The mode is two.",
          [{math: R`\text{mode} = 2`, id: 'a1'}, {box: 'a1'}, {draw: [{seg: [[2, 0], [2, 0.5926]], color: 'pink', dashed: true, id: 'mo'}, {label: [2.15, 0.66], text: 'mode', color: 'pink', id: 'mol'}]}], {pause: 1.2}),
        b("Our first density, three sixteenths times four minus x squared, just falls from the start. So its mode is at the left end, nought.",
          [{draw: [{fn: f, domain: [0, 2], color: 'blue', dashed: true, id: 'f1'}, {point: [0, 0.75], color: 'blue', id: 'p0', label: 'mode 0', anchor: 'e'}]}]),
        b("Now the shape. Compare the mean, the median and the mode. A long tail to the right drags the mean to the right. So mode, then median, then mean, means positive skew.",
          [{clear: 'board'}, {table: [['Order', 'Skew'], [R`mode $<$ median $<$ mean`, 'positive'], [R`mean $<$ median $<$ mode`, 'negative'], ['all equal', 'none']]},
            {fade: 'f1'}, {fade: 'p0'}, {fade: 'f2'}, {fade: 'mo'}, {fade: 'mol'}, {fade: 'z0'}, {fade: 'z2'},
            {draw: [{fn: '4/27*x*(3-x)^2', domain: [0, 3], color: 'pink', id: 'pos', label: R`tail $\to$`, labelAt: 2.3}, {seg: [[1, 0], [1, 0.5926]], color: 'muted', dashed: true, id: 'pm1'}, {seg: [[1.2, 0], [1.2, 0.576]], color: 'green', dashed: true, id: 'pm2'}]}]),
        b("A long tail to the left drags the mean left, so mean, then median, then mode, means negative skew. And if all three are equal, there's no skew.", [{fade: 'pos'}, {fade: 'pm1'}, {fade: 'pm2'}, {draw: [{fn: f2, domain: [0, 3], color: 'yellow', id: 'f2b', label: R`$\leftarrow$ tail`, labelAt: 0.7}, {seg: [[2, 0], [2, 0.5926]], color: 'pink', dashed: true}, {label: [2.15, 0.66], text: 'mode', color: 'pink'}]}], {pause: 1}),
        b("Let's do it for our new density. The mean is four over twenty seven, times the integral of three x cubed minus x to the four. That's four over twenty seven, times two hundred and forty three over twenty, which is one point eight.",
          [{math: R`E(X) = \tfrac{4}{27}\int_0^3 (3x^3 - x^4)\,dx = \tfrac{4}{27} \times \tfrac{243}{20} = 1.8`}, {draw: [{seg: [[1.8, 0], [1.8, 0.576]], color: 'green', dashed: true}, {label: [1.55, 0.62], text: 'mean', color: 'green'}]}]),
        b("For the median, rather than solve a quartic, check two values. F of one point eight is nought point four seven five, below a half. F of two is nought point five nine three, above a half. So the median is between one point eight and two.",
          [{math: R`F(x) = \tfrac{4}{27}\left(x^3 - \tfrac{x^4}{4}\right): \quad F(1.8) = 0.475, \ F(2) = 0.593`}, {draw: {rect: [[1.8, 0], 0.2, 0.68], fill: true, color: 'blue', id: 'mb', label: 'median', anchor: 'n'}}]),
        b("So the mean is less than the median, which is less than the mode. That's negative skew. And the picture agrees: the long tail is on the left.",
          [{math: R`1.8 < \text{median} < 2 \;\Rightarrow\; \text{negative skew}`, id: 'a2'}, {box: 'a2'}, {highlight: 'f2b'}], {pause: 1.4}),
        b("Your turn. For our first density, the mode is nought, the median is nought point six nine five, and the mean is nought point seven five. Describe the skew.",
          [{try: 'Pause the video and try: mode $0$, median $0.695$, mean $0.75$. Describe the skew.', seconds: 20}, {clear: 'figure'}, {draw: {fn: f, domain: [0, 2], color: 'blue', id: 'f1c'}}]),
        b("Mode, then median, then mean. That's positive skew. The tail stretches out to the right.",
          [{answer: R`$0 < 0.695 < 0.75$: positive skew`}, {draw: [{seg: [[0.695, 0], [0.695, 0.66]], color: 'blue', dashed: true}, {seg: [[0.75, 0], [0.75, 0.64]], color: 'green', dashed: true, label: 'mean', anchor: 'ne', labelAt: 1}, {label: [1.75, 0.3], text: R`tail $\to$`, color: 'blue'}]}], {pause: 1.4}),
        b("Here's the slip. Just writing negative skew with no reason. The mark is for the justification: the three values in order, or the shape of f.",
          [{clear: 'board'}, {text: 'negative skew', id: 'm'}, {strike: 'm'}, {text: R`mean $1.8 <$ median $<$ mode $2$, so negative skew`, tone: 'good'}, {clear: 'figure'},
            {draw: [{fn: f2, domain: [0, 3], color: 'yellow'}, {seg: [[1.8, 0], [1.8, 0.576]], color: 'green', dashed: true, label: 'mean', anchor: 'nw', labelAt: 1}, {seg: [[2, 0], [2, 0.5926]], color: 'pink', dashed: true, label: 'mode', anchor: 'ne', labelAt: 1}]}]),
        b("So the takeaway. The mode is the peak of f. Order the mean, median and mode to describe the skew.",
          [{text: R`Mode: the peak of $f$. Skew: put mean, median and mode in order.`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]},

    {part: 'The continuous uniform distribution', k: [8], layout: 'split',
      figure: {view: [-1, 13, -0.03, 0.17], axes: 'x', ticks: [2, 0.05]},
      beats: [
        b("Last part. The simplest continuous distribution of all, where every value in a range is equally likely.",
          [{title: 'The continuous uniform distribution'}, {draw: {rect: [[0, 0], 12, 0.0833], color: 'blue', dashed: true, id: 'pv'}}]),
        b("A bus comes every twelve minutes, and you turn up at a random time. Your wait is anywhere from nought to twelve minutes, with no value more likely than another.",
          [{fade: 'pv'}, {draw: [{seg: [[0, 0.13], [12, 0.13]], color: 'green', arrow: true, id: 'wl', label: 'your wait', anchor: 'n'}, {point: [2.3, 0.13], color: 'muted', id: 'w1'}, {point: [7.1, 0.13], color: 'muted', id: 'w2'}, {point: [10.4, 0.13], color: 'muted', id: 'w3'}]}]),
        b("So f is flat. And the total area is one, so the height must be one over twelve.",
          [{fade: 'wl'}, {fade: 'w1'}, {fade: 'w2'}, {fade: 'w3'}, {draw: [{rect: [[0, 0], 12, 0.0833], fill: true, color: 'blue', id: 'u'}, {label: [6, 0.11], text: R`$f = \tfrac{1}{12}$`, id: 'ul'}]}]),
        b("In general, if X is uniform on the interval from a to b, f is one over b minus a, between a and b.",
          [{math: R`f(x) = \dfrac{1}{b - a}, \quad a \le x \le b`, id: 'f'}, {box: 'f'}], {pause: 1.2}),
        b("And F is a straight line, climbing from nought at a to one at b.",
          [{math: R`F(x) = \dfrac{x - a}{b - a}`}, {draw: {rect: [[0, 0], 0.05, 0.0833], fill: true, color: 'green', id: 'Fr'}}, {animate: {id: 'Fr', to: {rect: [[0, 0], 12, 0.0833]}, dur: 3}, at: 0.8}]),
        b("So the chance of waiting more than eight minutes is the area from eight to twelve. That's four twelfths, a third.",
          [{fade: 'Fr'}, {draw: {rect: [[8, 0], 4, 0.0833], fill: true, color: 'green', id: 'p8', label: R`$\tfrac{4}{12}$`}}, {math: R`P(W > 8) = \tfrac{4}{12} = \tfrac13`}]),
        b("By symmetry, the mean is right in the middle, a plus b over two. But let's prove it by integration.",
          [{clear: 'board'}, {fade: 'p8'}, {math: R`E(X) = \int_a^b \dfrac{x}{b - a}\,dx = \dfrac{b^2 - a^2}{2(b - a)} = \dfrac{a + b}{2}`, id: 'm'}, {box: 'm'}, {fade: 'ul'}, {draw: {seg: [[6, 0], [6, 0.14]], color: 'pink', dashed: true, id: 'mu', label: 'mean', anchor: 'e', labelAt: 1}}], {pause: 1.2}),
        b("Now E of X squared. It's b cubed minus a cubed, over three times b minus a, which simplifies to a squared plus a b plus b squared, over three.",
          [{math: R`E(X^2) = \int_a^b \dfrac{x^2}{b - a}\,dx = \dfrac{b^3 - a^3}{3(b - a)} = \dfrac{a^2 + ab + b^2}{3}`}]),
        b("Take away the mean squared. Over twelve, the first part is four a squared plus four a b plus four b squared, and the second is three a squared plus six a b plus three b squared.",
          [{math: R`\operatorname{Var}(X) = \dfrac{4a^2 + 4ab + 4b^2}{12} - \dfrac{3a^2 + 6ab + 3b^2}{12}`}]),
        b("Subtract, and you get a squared minus two a b plus b squared, which is b minus a, all squared. So the variance is b minus a, squared, over twelve.",
          [{math: R`\operatorname{Var}(X) = \dfrac{(b - a)^2}{12}`, id: 'v'}, {box: 'v'}], {pause: 1.4}),
        b("Notice the variance only depends on the width, b minus a. Sliding the interval along doesn't change the spread.",
          [{fade: 'ul'}, {fade: 'mu'}, {draw: {seg: [[0, 0.11], [12, 0.11]], color: 'yellow', id: 'wd', label: R`$b - a$`, anchor: 'n'}},
            {animate: {id: 'u', to: {rect: [[1, 0], 12, 0.0833]}, dur: 1.6}, at: 1.2}, {animate: {id: 'wd', to: {seg: [[1, 0.11], [13, 0.11]]}, dur: 1.6}, at: 1.2},
            {animate: {id: 'u', to: {rect: [[0, 0], 12, 0.0833]}, dur: 1.6}, at: 3.2}, {animate: {id: 'wd', to: {seg: [[0, 0.11], [12, 0.11]]}, dur: 1.6}, at: 3.2}]),
        b("For the bus, the mean wait is six minutes, and the variance is one hundred and forty four over twelve, which is twelve.",
          [{math: R`E(W) = 6, \quad \operatorname{Var}(W) = \tfrac{144}{12} = 12`}, {fade: 'wd'}, {draw: {seg: [[6, 0], [6, 0.14]], color: 'pink', dashed: true, id: 'mu2', label: R`$6$`, anchor: 'n', labelAt: 1}}]),
        b("Your turn. X is uniform on the interval from three to eleven. Find its mean, its variance, and P of X less than five.",
          [{clear: 'board'}, {fade: 'mu2'}, {animate: {id: 'u', to: {rect: [[3, 0], 8, 0.125]}, dur: 1.6}},
            {try: R`Pause the video and try: $X$ is uniform on $[3, 11]$. Find $E(X)$, $\operatorname{Var}(X)$ and $P(X < 5)$.`, seconds: 35}]),
        b("The mean is seven. The variance is eight squared over twelve, which is sixteen thirds, about five point three three. And P of X less than five is two eighths, a quarter.",
          [{answer: R`$7$, $\ \tfrac{64}{12} = \tfrac{16}{3}$, $\ \tfrac{2}{8} = 0.25$`}, {draw: [{rect: [[3, 0], 2, 0.125], fill: true, color: 'green'}, {seg: [[7, 0], [7, 0.15]], color: 'pink', dashed: true, label: R`$7$`, anchor: 'n', labelAt: 1, id: 'm7'}]}], {pause: 1.4}),
        b("Here's the slip. Forgetting to square: writing the variance as b minus a over twelve. Or using b plus a. It's the width, squared, over twelve.",
          [{math: R`\operatorname{Var}(X) = \dfrac{b - a}{12}`, id: 'm1'}, {strike: 'm1'}, {math: R`\operatorname{Var}(X) = \dfrac{(b - a)^2}{12}`}, {fade: 'm7'}, {draw: {seg: [[3, 0.145], [11, 0.145]], color: 'yellow', label: R`$(b - a)^2 = 8^2$`, anchor: 'n'}}]),
        b("So the takeaway. Uniform on a to b: height one over b minus a, mean a plus b over two, variance b minus a squared over twelve.",
          [{math: R`f = \tfrac{1}{b - a}, \quad \mu = \tfrac{a + b}{2}, \quad \sigma^2 = \tfrac{(b - a)^2}{12}`, id: 'tk'}, {box: 'tk'}], {pause: 1.6})
      ]}
  ]};
})();
