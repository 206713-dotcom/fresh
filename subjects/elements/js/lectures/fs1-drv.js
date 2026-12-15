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
 "hook": "So today, we're going to measure two things about a random variable: its average and its spread. We'll start with a simple table of values and probabilities. And by the end, you'll be able to find the mean and the variance of any discrete distribution, and of anything built from it. Picture a stall at a school fair. You pay to roll a dice, and the prize depends on the number. Will the stall make money in the long run? That's exactly the question the expectation answers.",
 "ideas": [
  "So what does the expectation actually mean? Well, it's the long-run average. If you repeated the experiment thousands of times, it's the mean you'd get. To find it, multiply each value by its probability, and add them all up. Have a look at the bar chart: the expectation is the balance point, where the bars would balance on a ruler. And here's the nice part. The expectation of any function of X, like X squared or one over X, works the same way. Multiply each value of the function by its probability, and add.",
  "Next, the spread. The variance is the expectation of X squared, minus the square of the expectation. So find E of X squared first, using the squares of the values, then take away the mean squared. A really common slip is to square the probabilities as well. Don't: only the values get squared. And the standard deviation is just the square root of the variance.",
  "What happens if you scale and shift X? E of a X plus b is a times E of X, plus b. That feels pretty reasonable. But here's the surprising part. The variance of a X plus b is a squared times the variance of X, and the b disappears completely. Why? Adding b slides every value along by the same amount, so the spread doesn't change. Multiplying by a stretches every gap by a, and variance measures squared gaps, so it goes up by a squared.",
  "For a binomial, B of n and p, you don't need a table at all. The mean is n p, and the variance is n p times one minus p. Have a look at B of ten and nought point three: the mean is three, right where the bars peak. You don't need to derive these here. But you do need them instantly, because they save a long calculation.",
  "So how do you know if a model is any good? Well, work out what the model predicts, its mean and its variance, and compare them with the data. If the model says the mean should be two, and the data's mean is five, the model's wrong. Exam questions often say, comment on the suitability of the model. Quote both numbers, say whether they're close, and say what that means in context."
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
  },
  {
   "q": "For the same $X$, with values $1, 2, 3, 4$ and probabilities $0.1, 0.3, 0.4, 0.2$, find $E\\left(\\frac{1}{X}\\right)$.",
   "steps": [
    "E\\left(\\tfrac1X\\right) = \\tfrac11(0.1) + \\tfrac12(0.3) + \\tfrac13(0.4) + \\tfrac14(0.2)",
    "= 0.1 + 0.15 + 0.1333 + 0.05 = 0.4333"
   ],
   "a": "0.433",
   "say": [
    "Multiply one over each value by its probability: one times nought point one, a half times nought point three, a third times nought point four, a quarter times nought point two.",
    "Add them up to get nought point four three three, to three significant figures."
   ]
  },
  {
   "q": "A model says that the number of heads $X$ when $4$ coins are tossed is $\\text{B}(4, 0.5)$. Over $100$ sets of tosses the mean of $X$ is $2.1$ and the variance is $2.9$. Comment on the model.",
   "steps": [
    "\\text{model: } E(X) = 4(0.5) = 2,\\quad \\operatorname{Var}(X) = 4(0.5)(0.5) = 1",
    "\\text{data: mean } 2.1 \\approx 2 \\text{, but variance } 2.9 \\text{ is far from } 1",
    "\\text{The model is not suitable: the coins may not be fair or independent}"
   ],
   "a": "\\text{not suitable}",
   "say": [
    "The model's mean is four times a half, which is two, and its variance is four times a half times a half, which is one.",
    "The data's mean is close to two, but its variance, two point nine, is nearly three times the model's.",
    "So the binomial model isn't suitable. Perhaps the coins aren't fair, or the tosses aren't independent."
   ]
  }
 ]
});
