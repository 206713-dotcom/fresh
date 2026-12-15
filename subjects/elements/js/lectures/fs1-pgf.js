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
