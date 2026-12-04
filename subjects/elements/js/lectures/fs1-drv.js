/* Elements lecture: Discrete random variables (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-drv",
 "viz": [
  "bars",
  {
   "v": [
    0.1,
    0.3,
    0.4,
    0.2
   ],
   "l": [
    1,
    2,
    3,
    4
   ],
   "show": true,
   "yl": "P(X = x)"
  }
 ],
 "iv": {
  "3": [
   "bars",
   {
    "v": [
     0.028,
     0.121,
     0.233,
     0.267,
     0.2,
     0.103,
     0.037,
     0.009,
     0.001,
     0,
     0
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
    "yl": "B(10, 0.3): mean 3, variance 2.1"
   }
  ]
 },
 "hook": "A discrete random variable takes separate values, each with a probability. Its expectation is the long-run average, and its variance measures the spread. This lecture calculates both and shows how they change when the variable is scaled.",
 "ideas": [
  "The expectation of X is the sum of each value times its probability: the balance point of the distribution. The expectation of any function of X works the same way, with the function’s values in place of x.",
  "The variance is the expectation of X squared minus the square of the expectation. Find E of X squared first, then subtract.",
  "Scaling and shifting: E of a X plus b is a E of X plus b. But the variance of a X plus b is a squared times the variance of X, because shifting does not change the spread and scaling multiplies it.",
  "The binomial distribution B n p has mean n p and variance n p times one minus p. Learn these; they save a long calculation."
 ],
 "examples": [
  {
   "q": "$X$ takes the values $1, 2, 3, 4$ with probabilities $0.1, 0.3, 0.4, 0.2$. Find $E(X)$ and $\\operatorname{Var}(X)$.",
   "steps": [
    "E(X) = 1(0.1) + 2(0.3) + 3(0.4) + 4(0.2) = 2.7",
    "E(X^2) = 1(0.1) + 4(0.3) + 9(0.4) + 16(0.2) = 8.1",
    "\\operatorname{Var}(X) = 8.1 - 2.7^2 = 0.81"
   ],
   "a": "2.7,\\ 0.81"
  },
  {
   "q": "For the same $X$, find $E(3X - 2)$ and $\\operatorname{Var}(3X - 2)$.",
   "steps": [
    "E(3X - 2) = 3(2.7) - 2 = 6.1",
    "\\operatorname{Var}(3X - 2) = 3^2 \\times 0.81 = 7.29"
   ],
   "a": "6.1,\\ 7.29"
  },
  {
   "q": "$X \\sim B(20, 0.3)$. Find the mean and the standard deviation of $X$.",
   "steps": [
    "E(X) = np = 6",
    "\\operatorname{Var}(X) = np(1 - p) = 4.2",
    "\\sigma = \\sqrt{4.2} = 2.05"
   ],
   "a": "6,\\ 2.05"
  }
 ]
});
