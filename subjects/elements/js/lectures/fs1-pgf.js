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
 "hook": "A probability generating function packs a whole distribution into one function of t. Differentiating it gives the mean and the variance, and multiplying generating functions adds random variables.",
 "ideas": [
  "The probability generating function G of t is the expectation of t to the X: the sum of each probability times t to the power of its value. Because the probabilities add to one, G of one is always one.",
  "The mean is G dash of one. The variance is G double dash of one, plus G dash of one, minus G dash of one squared.",
  "Learn the standard ones. Poisson lambda: e to the lambda, t minus one. Binomial: one minus p plus p t, to the n. Geometric: p t over one minus, one minus p, t.",
  "For independent variables, the generating function of the sum is the product of their generating functions. That shows at once that adding Poissons gives a Poisson."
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
  }
 ]
});
