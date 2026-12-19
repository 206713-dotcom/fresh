/* Elements lecture: Probability generating functions (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-pgf",
 "viz": [
  "bars",
  {
   "v": [
    0.0625,
    0.25,
    0.375,
    0.25,
    0.0625
   ],
   "l": [
    0,
    1,
    2,
    3,
    4
   ],
   "show": true,
   "yl": "coefficients of G(t) = ((1 + t)/2)⁴"
  }
 ],
 "hook": "So today, we're going to pack a whole probability distribution into a single function. We'll start with a simple list of probabilities. And by the end, you'll be able to find the mean and the variance by differentiating, and add random variables by multiplying. It sounds like a trick, and in a way it is. The variable t doesn't mean anything on its own. It's just a peg to hang the probabilities on, one power of t for each value.",
 "ideas": [
  "So what is a probability generating function? It's the expectation of t to the power X. In practice, you take each probability and multiply it by t to the power of its value, then add them up. So the probability of X equals three sits in front of t cubed. And here's a quick check that always works. Put t equal to one, and every power of t becomes one, so you just add the probabilities. That's why G of one is always one.",
  "Where do the standard ones come from? You derive them from the definition by summing a series. Have a look at the Poisson. Each term is e to the minus lambda, times lambda t to the power x, over x factorial. Take e to the minus lambda outside, and what's left is the series for e to the lambda t. So the answer is e to the power lambda times t minus one. Proofs like this can come up, so practise them.",
  "Learn the standard ones. Poisson lambda: e to the power lambda times t minus one. Binomial: one minus p, plus p t, all to the power n. Geometric: p t, over one minus, one minus p times t. And here's the nice part. The negative binomial is just the geometric one raised to the power r, which makes sense, because it's r geometric waits added together.",
  "So how do we get the mean? Differentiate and put t equal to one: the mean is G dash of one. The variance is G double dash of one, plus G dash of one, minus G dash of one squared. That plus G dash of one is the bit people forget. With these, you can prove the standard results, like the mean of a geometric being one over p.",
  "And here's the real power. For independent variables, the generating function of the sum is the product of their generating functions. So adding variables just means multiplying functions. Try it with two Poissons: the exponents add, and you get a Poisson with lambda plus mu straight away. That's the proof we skipped earlier, done in one line."
 ],
 "examples": [
  {
   "q": "$G_X(t) = \\frac18(1 + t)^3$. Find $E(X)$.",
   "steps": [
    "G'(t) = \\tfrac38(1 + t)^2",
    "E(X) = G'(1) = \\tfrac38 \\times 4 = 1.5"
   ],
   "a": "1.5"
  },
  {
   "q": "For the same $X$, find $\\operatorname{Var}(X)$.",
   "steps": [
    "G''(t) = \\tfrac68(1 + t) \\Rightarrow G''(1) = 1.5",
    "\\operatorname{Var}(X) = 1.5 + 1.5 - 1.5^2 = 0.75"
   ],
   "a": "0.75"
  },
  {
   "q": "$X \\sim \\text{Po}(2)$ and $Y \\sim \\text{Po}(3)$ are independent. Use generating functions to find the distribution of $X + Y$.",
   "steps": [
    "G_{X+Y}(t) = e^{2(t - 1)}e^{3(t - 1)}",
    "= e^{5(t - 1)}",
    "X + Y \\sim \\text{Po}(5)"
   ],
   "a": "\\text{Po}(5)"
  },
  {
   "q": "Show that $X \\sim \\text{Po}(\\lambda)$ has $G_X(t) = e^{\\lambda(t - 1)}$.",
   "steps": [
    "G_X(t) = \\sum_{x=0}^{\\infty} \\dfrac{e^{-\\lambda}\\lambda^x}{x!}t^x = e^{-\\lambda}\\sum_{x=0}^{\\infty} \\dfrac{(\\lambda t)^x}{x!}",
    "= e^{-\\lambda}e^{\\lambda t}",
    "= e^{\\lambda(t - 1)}"
   ],
   "a": "G_X(t) = e^{\\lambda(t - 1)}",
   "say": [
    "Write out the definition: each probability times t to the x. Take e to the minus lambda outside, leaving lambda t to the x over x factorial.",
    "That sum is the series for e to the lambda t.",
    "Combine the powers of e to get e to the power lambda times t minus one."
   ]
  },
  {
   "q": "Use $G_X(t) = \\dfrac{pt}{1 - (1 - p)t}$ to prove that $\\text{Geo}(p)$ has mean $\\frac{1}{p}$.",
   "steps": [
    "G'(t) = \\dfrac{p\\,(1 - (1 - p)t) + pt(1 - p)}{(1 - (1 - p)t)^2} = \\dfrac{p}{(1 - (1 - p)t)^2}",
    "G'(1) = \\dfrac{p}{(1 - (1 - p))^2} = \\dfrac{p}{p^2}",
    "E(X) = \\dfrac1p"
   ],
   "a": "E(X) = \\tfrac1p",
   "say": [
    "Differentiate with the quotient rule. The top simplifies to just p, over one minus, one minus p times t, all squared.",
    "Put t equal to one. The bottom becomes p squared, so we get p over p squared.",
    "So the mean is one over p, exactly as promised."
   ]
  }
 ]
});

/* The video, written by hand in short parts, one syllabus point each (js/vx/build.js uses it in place of the lecture's own scenes). */
(function () {
  const R = String.raw;
  const one = [0, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0].map(v => +(v / 6).toFixed(4));
  const two = [0, 0, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1].map(v => +(v / 36).toFixed(4));
  const ch = (n, k) => { let c = 1; for (let i = 0; i < k; i++) c = c * (n - i) / (i + 1); return c; };
  const bin = (n, p) => Array.from({length: 13}, (_, k) => (k <= n ? +(ch(n, k) * Math.pow(p, k) * Math.pow(1 - p, n - k)).toFixed(4) : 0));
  EL.lec.specs['fs1-pgf'].video = { asks: 2, scenes: [

    { part: 'A distribution in one function', k: [0], layout: 'split',
      figure: { view: [-0.25, 1.45, -0.1, 1.6], axes: true, ticks: [0.5, 0.5], axisLabels: ['t', 'G(t)'] },
      beats: [
        { say: "So today, we're going to pack a whole probability distribution into a single function. And by the end, you'll be able to build these generating functions, read means and variances straight off them, and find the distribution of a sum of independent variables in one line.",
          do: [{title: 'A distribution in one function'}, {draw: {id: 'pv', fn: '0.2 + 0.5*x + 0.3*x^2', domain: [-0.25, 1.45], color: 'muted'}}] },
        { say: "Here's a small distribution. X is nought, one or two, with probabilities nought point two, nought point five and nought point three.",
          do: [{table: [['$x$', '0', '1', '2'], ['$P(X = x)$', '0.2', '0.5', '0.3']]}] },
        { say: "Now here's the idea. Put each probability in front of its own power of a new letter, t. Nought point two times t to the nought, plus nought point five t, plus nought point three t squared.", t: R`$G(t) = 0.2 + 0.5t + 0.3t^2$`,
          do: [{math: R`G(t) = 0.2\,t^0 + 0.5\,t^1 + 0.3\,t^2`, id: 'g'}] },
        { say: "The power is the value, and the coefficient is its probability. So the polynomial is a filing cabinet: everything about X is stored inside it.", t: R`The power of $t$ is the value; its coefficient is the probability.`,
          do: [{math: R`t^{\,\text{value}} \text{ has coefficient } P(X = \text{value})`}, {highlight: 'g'}] },
        { say: "Let's draw it. It's just a curve. But a couple of points on it are special.",
          do: [{fade: 'pv'}, {draw: {id: 'c', fn: '0.2 + 0.5*x + 0.3*x^2', domain: [-0.25, 1.45], color: 'blue'}}] },
        { say: "At t equals nought, every term with a t vanishes, leaving P of X equals nought, which is nought point two.", t: R`$G(0) = P(X = 0) = 0.2$`,
          do: [{draw: {id: 'p0', point: [0, 0.2], label: '$G(0) = 0.2$', anchor: 'e'}}] },
        { say: "And at t equals one, every power of t becomes one, so we just add up all the probabilities. That's always exactly one.", t: R`$G(1) = 0.2 + 0.5 + 0.3 = 1$`,
          do: [{draw: {id: 'p1', point: [1, 1], label: '$G(1) = 1$', color: 'green'}}, {math: R`G(1) = 0.2 + 0.5 + 0.3 = 1`, id: 'g1'}], pause: 1.2 },
        { say: "Keep an eye on the slope of the curve at t equals one. It's going to turn out to be the mean. We'll see why in part four.",
          do: [{draw: {id: 'tan', fn: '1 + 1.1*(x - 1)', domain: [0.55, 1.4], color: 'yellow', dashed: true}}, {draw: {id: 'tanl', label: [1.08, 0.62], text: 'slope $1.1$', color: 'yellow', anchor: 'e'}}] },
        { say: "So here's the definition. The probability generating function of X is G of t, the sum of P of X equals x, times t to the x.", t: R`$G_X(t) = \sum P(X = x)\,t^x$`,
          do: [{clear: 'board'}, {math: R`G_X(t) = \sum P(X = x)\,t^x = E\left(t^X\right)`, id: 'def'}, {box: 'def'}], pause: 1.4 },
        { say: "And notice the second form: E of t to the X. Why is that the same? Because the expected value of a function is that function of each value, times its probability. Here the function is t to the x.", t: R`$E(t^X) = \sum t^x P(X = x)$, the expectation of the function $t^x$.`,
          do: [{math: R`E\left(t^X\right) = \sum t^x\,P(X = x)`}] },
        { say: "Let's try one. G of t equals k times one plus two t, all squared. Find k, and P of X equals two.", t: R`$G(t) = k(1 + 2t)^2$. Find $k$ and $P(X = 2)$.`,
          do: [{clear: 'all'}, {math: R`G(t) = k(1 + 2t)^2`, id: 'q'}] },
        { say: "Use G of one equals one. One plus two, squared, is nine, so nine k is one, and k is one ninth.", t: R`$G(1) = 9k = 1$, so $k = \frac19$.`,
          do: [{math: R`G(1) = 9k = 1 \;\Rightarrow\; k = \tfrac19`, id: 'w1'}, {draw: [{id: 'c2', fn: '(1 + 2*x)^2/9', domain: [-0.25, 1.4], color: 'blue'}, {id: 'q1', point: [1, 1], color: 'green', label: '$G(1) = 9k = 1$', anchor: 'w'}]}] },
        { say: "Now expand: one plus four t plus four t squared, all over nine. The coefficient of t squared is P of X equals two: four ninths.", t: R`$G(t) = \frac{1 + 4t + 4t^2}{9}$, so $P(X = 2) = \frac49$.`,
          do: [{math: R`G(t) = \tfrac19 + \tfrac49 t + \tfrac49 t^2 \;\Rightarrow\; P(X = 2) = \tfrac49`, id: 'w2'}, {box: 'w2'}, {draw: {id: 'q0', point: [0, 0.111], label: '$\\frac19$', anchor: 'e'}}], pause: 1.4 },
        { say: "Your turn. G of t is one quarter, plus a half t, plus one quarter t cubed. What values can X take, and what's P of X equals three?", t: R`$G(t) = \frac14 + \frac12t + \frac14t^3$. Values? $P(X = 3)$?`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $G(t) = \\frac14 + \\frac12t + \\frac14t^3$. Values of $X$? $P(X = 3)$?', seconds: 20}, {draw: {id: 'c3', fn: '0.25 + 0.5*x + 0.25*x^3', domain: [-0.25, 1.45], color: 'blue'}}] },
        { say: "The powers are nought, one and three, so X is nought, one or three. Never two. And P of X equals three is the coefficient of t cubed: a quarter.", t: R`$X \in \{0, 1, 3\}$ and $P(X = 3) = \frac14$.`,
          do: [{answer: R`$X$ is $0$, $1$ or $3$; $P(X = 3) = \frac14$`}], pause: 1.4 },
        { say: "The slip: forgetting the constant term. It's P of X equals nought, and it's part of the function. Lose it, and G of one won't be one.",
          do: [{math: R`G(t) = 0.5t + 0.3t^2`, id: 'bad'}, {strike: 'bad'}, {fade: 'c3'}, {draw: [{id: 'c', fn: '0.2 + 0.5*x + 0.3*x^2', domain: [-0.25, 1.45], color: 'blue'}, {id: 'w', fn: '0.5*x + 0.3*x^2', domain: [-0.25, 1.45], color: 'pink', dashed: true}, {id: 'p1', point: [1, 1], color: 'green', label: '$G(1) = 1$', anchor: 'w'}, {id: 'pw', point: [1, 0.8], color: 'pink', label: '$0.8$', anchor: 'e'}]}] },
        { say: "So a generating function stores each probability as the coefficient of t to its value, and G of one is always one.",
          do: [{text: R`$G(t) = E(t^X) = \sum P(X = x)t^x$, and $G(1) = 1$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The Poisson generating function', k: [1, 2], layout: 'split',
      figure: { view: [-0.1, 1.45, -0.1, 2.4], axes: true, ticks: [0.5, 0.5], axisLabels: ['t', 'G(t)'] },
      beats: [
        { say: "For the standard distributions, we don't want an infinite list of terms. We want a neat closed form. And the way to get one is to sum the series.",
          do: [{title: 'The Poisson generating function'}, {draw: {id: 'pv', fn: 'exp(x - 1)', domain: [-0.1, 1.45], color: 'muted'}}] },
        { say: "Take X following Poisson lambda. Start from the definition: the sum, from x equals nought to infinity, of e to the minus lambda, lambda to the x, over x factorial, times t to the x.", t: R`$G(t) = \sum_{x=0}^\infty \frac{e^{-\lambda}\lambda^x}{x!}t^x$`,
          do: [{math: R`G(t) = \sum_{x = 0}^{\infty} \frac{e^{-\lambda}\lambda^x}{x!}\,t^x`, id: 's1'}] },
        { say: "e to the minus lambda doesn't depend on x, so take it outside. And lambda to the x times t to the x is lambda t, to the x.", t: R`$= e^{-\lambda}\sum \frac{(\lambda t)^x}{x!}$`,
          do: [{math: R`= e^{-\lambda}\sum_{x = 0}^{\infty} \frac{(\lambda t)^x}{x!}`, id: 's2'}] },
        { say: "Now, does that sum look familiar? It's the series for e to the power something: one plus y, plus y squared over two factorial, and so on. Here y is lambda t.", t: R`$\sum \frac{y^x}{x!} = e^y$ with $y = \lambda t$.`,
          do: [{math: R`\sum_{x = 0}^{\infty}\frac{y^x}{x!} = e^y`, id: 'exp', note: 'with $y = \\lambda t$'}] },
        { say: "So the sum is e to the lambda t. Times e to the minus lambda, that's e to the lambda t minus lambda: e to the lambda times t minus one.", t: R`$G(t) = e^{-\lambda}e^{\lambda t} = e^{\lambda(t - 1)}$`,
          do: [{math: R`G(t) = e^{-\lambda}e^{\lambda t} = e^{\lambda(t - 1)}`, id: 's3'}, {box: 's3'}], pause: 1.4 },
        { say: "Here it is for lambda equals one. And check: at t equals one, it's e to the nought, which is one. As it must be.", t: R`At $t = 1$: $e^0 = 1$.`,
          do: [{fade: 'pv'}, {draw: [{id: 'g', fn: 'exp(l*(x - 1))', params: {l: 1}, domain: [-0.1, 1.45], color: 'blue'}, {id: 'p1', point: [1, 1], color: 'green', label: '$(1, 1)$', anchor: 'w'}]}] },
        { say: "Turn lambda up to three. The curve changes shape, it gets steeper at t equals one. But it still goes through one, one. Every generating function does.",
          do: [{animate: {id: 'g', to: {params: {l: 3}}, dur: 2.5}}] },
        { say: "And notice the height at t equals nought: e to the minus lambda, the chance of no events at all. It shrinks as lambda grows.", t: R`$G(0) = e^{-\lambda} = P(X = 0)$`,
          do: [{math: R`G(0) = e^{-\lambda} = P(X = 0)`}, {draw: {id: 'p0', point: [0, 0.0498], label: '$e^{-3}$', anchor: 'e'}}] },
        { say: "Your turn. Without the formula, write down the generating function of Poisson two, and use it to find P of X equals nought.", t: R`Write down $G(t)$ for $\text{Po}(2)$, and $P(X = 0)$.`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $G(t)$ for $\\text{Po}(2)$, and $P(X = 0)$ from it.', seconds: 20}] },
        { say: "G of t is e to the two times t minus one. Put t equals nought: e to the minus two, about nought point one three five.", t: R`$G(t) = e^{2(t - 1)}$; $G(0) = e^{-2} \approx 0.135$.`,
          do: [{answer: R`$G(t) = e^{2(t - 1)}$, $\;P(X = 0) = G(0) = e^{-2} \approx 0.135$`}, {draw: [{id: 'g2', fn: 'exp(2*(x - 1))', domain: [-0.1, 1.45], color: 'blue'}, {id: 'q0', point: [0, 0.135], label: '$0.135$', anchor: 'e'}, {id: 'p1', point: [1, 1], color: 'green', label: '$(1, 1)$', anchor: 'w'}]}], pause: 1.4 },
        { say: "Where people slip: writing e to the lambda t, and forgetting the e to the minus lambda. Then G of one is e to the lambda, not one. Always check G of one.",
          do: [{math: R`G(t) = e^{\lambda t}`, id: 'bad'}, {strike: 'bad'}, {draw: [{id: 'w', fn: 'exp(2*x)', domain: [-0.1, 0.43], color: 'pink', dashed: true}, {id: 'wl', label: [0.47, 2.25], text: '$e^{2t}$: $G(1) = e^2$', color: 'pink', anchor: 'e'}]}] },
        { say: "So to derive a generating function, write out the sum and spot a series you know. For a Poisson, it's the exponential series.",
          do: [{text: R`$\text{Po}(\lambda)$: $G(t) = e^{\lambda(t - 1)}$, from the series for $e^y$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Binomial, geometric and negative binomial', k: [1, 2], layout: 'split',
      figure: { view: [-0.1, 1.45, -0.1, 2.4], axes: true, ticks: [0.5, 0.5], axisLabels: ['t', 'G(t)'] },
      beats: [
        { say: "Same trick, different series. For each distribution, write out the sum, and look for a series you already know.",
          do: [{title: 'Binomial, geometric and negative binomial'}, {draw: {id: 'pv', fn: '(0.5 + 0.5*x)^2', domain: [-0.1, 1.45], color: 'muted'}}] },
        { say: "Binomial first. The terms are n choose x, p to the x, one minus p to the n minus x, times t to the x. Pair the p with the t: p t, to the x.", t: R`$G(t) = \sum \binom nx (pt)^x (1 - p)^{n - x}$`,
          do: [{math: R`G(t) = \sum_{x = 0}^{n}\binom{n}{x}(pt)^x(1 - p)^{n - x}`, id: 'b1'}] },
        { say: "That's exactly the binomial expansion of one minus p, plus p t, all to the power n.", t: R`$= (1 - p + pt)^n$`,
          do: [{math: R`= (1 - p + pt)^n`, id: 'b2'}, {box: 'b2'}], pause: 1.4 },
        { say: "Geometric next. X starts at one. The terms are one minus p, to the x minus one, times p, times t to the x.", t: R`$G(t) = \sum_{x=1}^\infty (1 - p)^{x - 1}p\,t^x$`,
          do: [{math: R`G(t) = \sum_{x = 1}^{\infty}(1 - p)^{x - 1}p\,t^x`, id: 'g1'}] },
        { say: "Take out p t. What's left is the sum of one minus p times t, to the x minus one. That's a geometric series: first term one, common ratio one minus p, times t.", t: R`$= pt\sum_{x=1}^\infty\big((1 - p)t\big)^{x - 1}$`,
          do: [{math: R`= pt\sum_{x = 1}^{\infty}\big((1 - p)t\big)^{x - 1}`, id: 'g2'}] },
        { say: "And a geometric series sums to the first term over one minus the ratio. So G of t is p t, over one minus, one minus p times t.", t: R`$G(t) = \frac{pt}{1 - (1 - p)t}$`,
          do: [{math: R`G(t) = \frac{pt}{1 - (1 - p)t}`, id: 'g3'}, {box: 'g3'}], pause: 1.4 },
        { say: "That only works while the ratio is less than one in size, so for t less than one over one minus p. That's fine: we only need t near one.", t: R`Valid for $|t| < \frac{1}{1 - p}$.`,
          do: [{math: R`|(1 - p)t| < 1 \;\Leftrightarrow\; |t| < \frac{1}{1 - p}`}] },
        { say: "Here are three of them together: B of two and a half in blue, Poisson two in pink, and geometric nought point three in orange. Three very different curves, and they all meet at one, one.",
          do: [{fade: 'pv'}, {draw: [{id: 'b', fn: '(0.5 + 0.5*x)^2', domain: [-0.1, 1.45], color: 'blue'}, {id: 'po', fn: 'exp(2*(x - 1))', domain: [-0.1, 1.45], color: 'pink'}, {id: 'ge', fn: '0.3*x/(1 - 0.7*x)', domain: [-0.1, 1.3], color: 'orange'}, {id: 'p1', point: [1, 1], color: 'green'},
            {label: [0.1, 2.0], text: '$B(2, 0.5)$', color: 'blue', anchor: 'e'}, {label: [0.1, 1.75], text: '$\\text{Po}(2)$', color: 'pink', anchor: 'e'}, {label: [0.1, 1.5], text: '$\\text{Geo}(0.3)$', color: 'orange', anchor: 'e'}]}] },
        { say: "Look at how steeply each one leaves the point one, one. The binomial gently, the geometric steeply. Hold on to that: in the next part, that slope turns out to be the mean.",
          do: [{draw: [{id: 'tb1', fn: 'x', domain: [0.7, 1.35], color: 'blue', dashed: true}, {id: 'tp1', fn: '1 + 2*(x - 1)', domain: [0.75, 1.3], color: 'pink', dashed: true}, {id: 'tg1', fn: '1 + 3.333*(x - 1)', domain: [0.82, 1.2], color: 'orange', dashed: true}]}, {highlight: 'p1'}] },
        { say: "And the negative binomial, waiting for the r th success? It's the geometric one, raised to the power r. We'll see exactly why in part five.", t: R`Negative binomial: $\left(\frac{pt}{1 - (1 - p)t}\right)^r$.`,
          do: [{clear: 'board'}, {table: [['distribution', '$G(t)$'], ['$B(n, p)$', '$(1 - p + pt)^n$'], ['$\\text{Po}(\\lambda)$', '$e^{\\lambda(t - 1)}$'], ['$\\text{Geo}(p)$', '$\\frac{pt}{1 - (1 - p)t}$'], ['negative binomial', '$\\left(\\frac{pt}{1 - (1 - p)t}\\right)^r$']], id: 'tb'}], pause: 1.4 },
        { say: "Your turn. X is equally likely to be nought, one, two or three. Write G of t as a sum, then use the geometric series to write it as a single fraction.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: $X$ uniform on $0, 1, 2, 3$. Find $G(t)$ as one fraction.', seconds: 30}] },
        { say: "G of t is a quarter of one plus t plus t squared plus t cubed. That's four terms of a geometric series with ratio t, so it's one minus t to the four, over one minus t, all over four.", t: R`$G(t) = \frac14(1 + t + t^2 + t^3) = \frac{1 - t^4}{4(1 - t)}$`,
          do: [{answer: R`$G(t) = \frac14(1 + t + t^2 + t^3) = \frac{1 - t^4}{4(1 - t)}$`}, {draw: [{id: 'u', fn: '(1 + x + x^2 + x^3)/4', domain: [-0.1, 1.45], color: 'blue'}, {id: 'u0', point: [0, 0.25], label: '$\\frac14$', anchor: 'e'}, {id: 'p1', point: [1, 1], color: 'green', label: '$(1, 1)$', anchor: 'w'}]}], pause: 1.4 },
        { say: "Watch the geometric distribution's starting point. X starts at one, not nought, which is where the extra t on top comes from. Leave it out and you've got the wrong distribution.",
          do: [{math: R`G(t) = \frac{p}{1 - (1 - p)t}`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
            {draw: [{id: 'ge', fn: '0.3*x/(1 - 0.7*x)', domain: [-0.1, 1.3], color: 'orange'}, {id: 'gw', fn: '0.3/(1 - 0.7*x)', domain: [-0.1, 1.3], color: 'pink', dashed: true}, {id: 'g0', point: [0, 0.3], color: 'pink'}, {id: 'g0l', label: [0.05, 0.85], text: '$P(X = 0) = 0.3$?', color: 'pink', anchor: 'e'}, {id: 'gl', label: [0.15, 1.9], text: '$\\text{Geo}(0.3)$', color: 'orange', anchor: 'e'}]}] },
        { say: "So each standard generating function comes from a series you know: the binomial expansion, the exponential series, or a geometric series.",
          do: [{text: 'Binomial expansion, exponential series, geometric series: one for each distribution.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Mean and variance from G', k: [3], layout: 'split',
      figure: { view: [-0.1, 1.45, -0.2, 2.6], axes: true, ticks: [0.5, 0.5], axisLabels: ['t', 'G(t)'] },
      beats: [
        { say: "Back to that slope at t equals one. Why should it be the mean? Let's differentiate.",
          do: [{title: 'Mean and variance from $G$'}, {math: R`\text{slope at } t = 1 \;\overset{?}{=}\; E(X)`}] },
        { say: "G of t is the sum of P times t to the x. Differentiate term by term: each t to the x becomes x t to the x minus one.", t: R`$G'(t) = \sum x\,P(X = x)\,t^{x - 1}$`,
          do: [{math: R`G'(t) = \sum x\,P(X = x)\,t^{x - 1}`, id: 'd1'}] },
        { say: "Now put t equal to one. All the powers of t become one, and what's left is the sum of x times P. That's E of X.", t: R`$G'(1) = \sum xP(X = x) = E(X)$`,
          do: [{math: R`G'(1) = \sum x\,P(X = x) = E(X)`, id: 'd2'}, {box: 'd2'}], pause: 1.4 },
        { say: "Here's the Poisson curve with lambda equals one, and its tangent at one, one. The slope is one, the mean.",
          do: [{draw: [{id: 'g', fn: 'exp(l*(x - 1))', params: {l: 1}, domain: [-0.1, 1.45], color: 'blue'}, {id: 'tg', fn: '1 + l*(x - 1)', params: {l: 1}, domain: [0.4, 1.45], color: 'yellow', dashed: true}, {id: 'p1', point: [1, 1], color: 'green'}]}] },
        { say: "Turn lambda up to two and a half. The tangent steepens with it. Slope two and a half, mean two and a half.",
          do: [{animate: {id: 'g', to: {params: {l: 2.5}}, dur: 2.5}}, {animate: {id: 'tg', to: {params: {l: 2.5}}, dur: 2.5}}] },
        { say: "Differentiate again. Each term becomes x times x minus one, times t to the x minus two. At t equals one, that's E of X times X minus one, which is E of X squared minus E of X.", t: R`$G''(1) = \sum x(x - 1)P(X = x) = E(X^2) - E(X)$`,
          do: [{clear: 'board'}, {math: R`G''(1) = \sum x(x - 1)P(X = x) = E(X^2) - E(X)`, id: 'd3'}] },
        { say: "So E of X squared is G double dash of one, plus G dash of one. Take away the mean squared, and there's the variance.", t: R`$\operatorname{Var}(X) = G''(1) + G'(1) - [G'(1)]^2$`,
          do: [{math: R`\operatorname{Var}(X) = G''(1) + G'(1) - [G'(1)]^2`, id: 'v'}, {box: 'v'}], pause: 1.4 },
        { say: "Now we can prove the Poisson results. G is e to the lambda times t minus one. Differentiate: lambda times the same. Again: lambda squared times the same. At t equals one, those are lambda and lambda squared.", t: R`$G'(1) = \lambda$, $G''(1) = \lambda^2$.`,
          do: [{clear: 'board'}, {math: R`G'(t) = \lambda e^{\lambda(t - 1)}, \quad G''(t) = \lambda^2 e^{\lambda(t - 1)}`, id: 'p1m'}] },
        { say: "So the mean is lambda. And the variance is lambda squared, plus lambda, minus lambda squared. Just lambda. That's why a Poisson has equal mean and variance.", t: R`$E(X) = \lambda$, $\operatorname{Var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda$.`,
          do: [{math: R`E(X) = \lambda, \quad \operatorname{Var}(X) = \lambda^2 + \lambda - \lambda^2 = \lambda`, id: 'p2'}, {box: 'p2'}], pause: 1.4 },
        { say: "And the same works for a distribution that isn't standard. G of t is two t plus t cubed, over three. Find the mean and the variance.", t: R`$G(t) = \frac{2t + t^3}{3}$. Find $E(X)$ and $\operatorname{Var}(X)$.`,
          do: [{clear: 'all'}, {math: R`G(t) = \frac{2t + t^3}{3}`, id: 'q'}, {draw: [{id: 'h', fn: '(2*x + x^3)/3', domain: [-0.1, 1.45], color: 'blue'}, {id: 'p1', point: [1, 1], color: 'green'}]}] },
        { say: "G dash of t is two plus three t squared, over three. At one, that's five thirds. So the mean is five thirds.", t: R`$G'(t) = \frac{2 + 3t^2}{3}$, $G'(1) = \frac53$.`,
          do: [{math: R`G'(t) = \frac{2 + 3t^2}{3} \;\Rightarrow\; G'(1) = \tfrac53`, id: 'w1'}, {draw: {id: 'ht', fn: '1 + 5/3*(x - 1)', domain: [0.5, 1.45], color: 'yellow', dashed: true}}, {draw: {id: 'htl', label: [1.08, 0.6], text: 'slope $\\frac53$', color: 'yellow', anchor: 'e'}}] },
        { say: "G double dash of t is two t. At one, that's two.", t: R`$G''(t) = 2t$, $G''(1) = 2$.`,
          do: [{math: R`G''(t) = 2t \;\Rightarrow\; G''(1) = 2`, id: 'w2'}] },
        { say: "So the variance is two, plus five thirds, minus twenty five ninths. Over nine, that's eighteen plus fifteen minus twenty five: eight ninths.", t: R`$\operatorname{Var}(X) = 2 + \frac53 - \frac{25}{9} = \frac89$`,
          do: [{math: R`\operatorname{Var}(X) = 2 + \tfrac53 - \tfrac{25}{9} = \tfrac89`, id: 'w3'}, {box: 'w3'}], pause: 1.4 },
        { say: "Your turn. G of t is nought point three plus nought point seven t, all to the power five. Find the mean and the variance from G.", t: R`$G(t) = (0.3 + 0.7t)^5$. Find $E(X)$ and $\operatorname{Var}(X)$.`,
          do: [{clear: 'all'}, {try: 'Pause the video and try: $G(t) = (0.3 + 0.7t)^5$. Find $E(X)$ and $\\operatorname{Var}(X)$.', seconds: 30}, {draw: [{id: 'y', fn: '(0.3 + 0.7*x)^5', domain: [-0.1, 1.45], color: 'blue'}, {id: 'p1', point: [1, 1], color: 'green'}]}] },
        { say: "G dash of one is five times nought point seven, three point five. G double dash of one is twenty times nought point four nine, nine point eight. So the variance is nine point eight plus three point five minus twelve point two five: one point oh five. Which matches n p times one minus p.", t: R`$G'(1) = 3.5$, $G''(1) = 9.8$, $\operatorname{Var} = 9.8 + 3.5 - 12.25 = 1.05$.`,
          do: [{answer: R`$E(X) = 3.5$, $\operatorname{Var}(X) = 9.8 + 3.5 - 3.5^2 = 1.05$`}, {draw: {id: 'yt', fn: '1 + 3.5*(x - 1)', domain: [0.75, 1.4], color: 'yellow', dashed: true}}, {draw: {id: 'ytl', label: [1.12, 0.5], text: 'slope $3.5$', color: 'yellow', anchor: 'e'}}], pause: 1.4 },
        { say: "The usual slip: forgetting the plus G dash of one in the middle. G double dash of one is not E of X squared on its own.",
          do: [{math: R`\operatorname{Var}(X) = G''(1) - [G'(1)]^2`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the mean is G dash of one, and the variance is G double dash of one, plus G dash of one, minus G dash of one squared.",
          do: [{text: R`$E(X) = G'(1)$; $\operatorname{Var}(X) = G''(1) + G'(1) - [G'(1)]^2$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Sums of independent variables', k: [4, 2], layout: 'split',
      figure: { view: [-0.8, 12.8, -0.015, 0.3], axes: 'x', ticks: 1 },
      beats: [
        { say: "Here's where generating functions really earn their keep. Roll two dice and add them. What's the distribution of the total?",
          do: [{title: 'Sums of independent variables'}, {draw: {id: 'b', bars: {values: one, x0: 0, width: 0.6}}}] },
        { say: "One dice has G of t equal to a sixth of t plus t squared, all the way to t to the six.", t: R`One dice: $G(t) = \frac16(t + t^2 + \dots + t^6)$.`,
          do: [{math: R`G(t) = \tfrac16\left(t + t^2 + t^3 + t^4 + t^5 + t^6\right)`, id: 'd'}, {draw: {id: 'l1', label: [3.5, 0.2], text: '$\\frac16$ each'}}] },
        { say: "So why should the generating function of a sum be simple? Look at t to the X plus Y. By the laws of indices, it's t to the X times t to the Y.", t: R`$t^{X + Y} = t^X \cdot t^Y$`,
          do: [{math: R`G_{X + Y}(t) = E\left(t^{X + Y}\right) = E\left(t^X\,t^Y\right)`, id: 's1'}] },
        { say: "And if X and Y are independent, the expectation of a product is the product of the expectations. So G of X plus Y is G of X times G of Y.", t: R`For independent $X$ and $Y$: $G_{X+Y}(t) = G_X(t)\,G_Y(t)$.`,
          do: [{math: R`= E\left(t^X\right)E\left(t^Y\right) = G_X(t)\,G_Y(t)`, id: 's2'}, {box: 's2'}], pause: 1.4 },
        { say: "So the total of two dice has G equal to one thirty-sixth of t plus up to t to the six, squared. Multiply it out, and the coefficients count the ways to make each total.",
          do: [{clear: 'board'}, {math: R`G_{X + Y}(t) = \tfrac{1}{36}\left(t + \dots + t^6\right)^2`, id: 'sq'}, {fade: 'l1'}, {animate: {id: 'b', to: {bars: {values: two}}, dur: 2.5}}] },
        { say: "For example, t to the four comes from t times t cubed, t squared times t squared, and t cubed times t. Three ways, so P of a total of four is three thirty-sixths.", t: R`$t^4$: three ways, so $P(X + Y = 4) = \frac{3}{36}$.`,
          do: [{math: R`P(X + Y = 4) = \tfrac{3}{36} = \tfrac{1}{12}`, id: 'f'}, {draw: [{id: 'h4', bars: {values: two.map((v, i) => (i === 4 ? v : 0)), x0: 0, width: 0.6}, color: 'pink'}, {id: 'l4', label: [4, 0.12], text: '$\\frac{3}{36}$', color: 'pink'}]}], pause: 1.2 },
        { say: "The flat shape became a triangle. Multiplying the generating functions did all the counting for us.", do: [{fade: 'h4'}, {fade: 'l4'}, {highlight: 'b'}] },
        { say: "It also identifies distributions. X follows B of three and a half, and Y follows B of five and a half, independently. Multiply: nought point five plus nought point five t, to the three, times the same to the five. That's to the eight. So X plus Y is B of eight and a half.", t: R`$(0.5 + 0.5t)^3(0.5 + 0.5t)^5 = (0.5 + 0.5t)^8$, so $X + Y \sim B(8, 0.5)$.`,
          do: [{clear: 'board'}, {math: R`(0.5 + 0.5t)^3(0.5 + 0.5t)^5 = (0.5 + 0.5t)^8`, id: 'bn'}, {text: R`So $X + Y \sim B(8, 0.5)$.`, tone: 'good'}, {animate: {id: 'b', to: {bars: {values: bin(8, 0.5)}}, dur: 2}}, {draw: {id: 'lb', label: [10, 0.2], text: '$B(8, 0.5)$', color: 'blue'}}] },
        { say: "And here's the negative binomial, as promised. It's r independent geometric waits added up. So its generating function is the geometric one multiplied by itself r times.", t: R`$r$ geometric waits: $G(t) = \left(\frac{pt}{1 - (1 - p)t}\right)^r$.`,
          do: [{math: R`G(t) = \left(\frac{pt}{1 - (1 - p)t}\right)^r`, id: 'nb'}, {box: 'nb'}], pause: 1.4 },
        { say: "Your turn. X follows B of four and nought point three, and Y follows B of six and nought point three, independently. Use generating functions to find the distribution of X plus Y.",
          do: [{clear: 'board'}, {try: 'Pause the video and try: $X \\sim B(4, 0.3)$, $Y \\sim B(6, 0.3)$, independent. Distribution of $X + Y$?', seconds: 25}, {fade: 'lb'}, {fade: 'b'}] },
        { say: "Nought point seven plus nought point three t, to the four, times the same to the six, is the same to the ten. So X plus Y is B of ten and nought point three.", t: R`$(0.7 + 0.3t)^{10}$, so $X + Y \sim B(10, 0.3)$.`,
          do: [{answer: R`$(0.7 + 0.3t)^4(0.7 + 0.3t)^6 = (0.7 + 0.3t)^{10}$: $B(10, 0.3)$`}, {draw: [{id: 'b10', bars: {values: bin(10, 0.3), x0: 0, width: 0.6}}, {id: 'l10', label: [9, 0.2], text: '$B(10, 0.3)$', color: 'blue'}]}], pause: 1.4 },
        { say: "Two traps. Adding the generating functions instead of multiplying. And forgetting the p's must match: B of three and a half plus B of five and nought point four is not binomial, because the brackets are different.",
          do: [{math: R`G_{X + Y}(t) = G_X(t) + G_Y(t)`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So for independent variables, the generating function of the sum is the product of their generating functions.",
          do: [{text: R`Independent: $G_{X + Y}(t) = G_X(t)\,G_Y(t)$.`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
