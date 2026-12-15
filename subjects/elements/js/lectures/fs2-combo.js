/* Elements lecture: Combinations of random variables (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-combo",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": 0,
   "ml": "X − Y",
   "sl": "σ"
  }
 ],
 "hook": "So today, we're going to combine random quantities. Think about the total mass of four bags of flour, or the gap between two runners' times. Each one varies, so how much does the combination vary? And by the end, you'll be able to find the mean, the variance and the distribution of any sum or difference of independent normal variables. There's one result in here that surprises almost everyone, so keep an eye out for it.",
 "ideas": [
  "Let's start with the easy part. Expectations combine just as you'd expect. The expectation of a X plus b Y is a times E of X, plus b times E of Y. And for a difference, it's a minus. That feels pretty reasonable: on average, the total of two things is the total of their averages.",
  "Now here's the surprising part. For independent variables, the variance of a X plus or minus b Y is a squared times the variance of X, plus b squared times the variance of Y. Plus, even for a difference. So why do the variances add when you subtract? Because subtracting a random quantity still adds uncertainty, it doesn't cancel it. Two wobbly numbers make a wobblier gap, never a steadier one.",
  "And there's a lovely fact about normal variables. Any linear combination of independent normal variables is itself normal. So once you've got the mean and the variance, you know the whole distribution. Have a look at the curve: that's the combination, ready to standardise.",
  "This is where most marks are lost. Three separate observations, X one plus X two plus X three, are not the same as three times one observation. So why not? Three separate bags each wobble on their own, and some of the wobbles cancel out. The variance is three sigma squared. But three X is one bag's wobble tripled, so its variance is nine sigma squared. Read the question carefully: is it three different items, or one item scaled?",
  "So how do you answer a question like, what's the chance that X is bigger than Y? Rewrite it as a single variable. X bigger than Y is the same as X minus Y bigger than zero. Now find the mean and the variance of X minus Y, remembering the variances add. Then standardise, and read off the probability."
 ],
 "examples": [
  {
   "q": "$X \\sim N(30, 9)$ and $Y \\sim N(20, 16)$ are independent. Find the distribution of $X - Y$ and $P(X > Y)$.",
   "steps": [
    "X - Y \\sim N(10, 9 + 16) = N(10, 25)",
    "P(X - Y > 0) = P\\left(Z > \\tfrac{0 - 10}{5}\\right) = P(Z > -2)",
    "= 0.9772"
   ],
   "a": "0.9772"
  },
  {
   "q": "Bags of flour have masses $N(1000, 25)$ in grams. Find the distribution of the total mass of $4$ bags.",
   "steps": [
    "\\text{Four separate bags: } X_1 + X_2 + X_3 + X_4",
    "\\sim N(4000, 4 \\times 25) = N(4000, 100)"
   ],
   "a": "N(4000, 100)"
  },
  {
   "q": "Compare the variance of $X_1 + X_2 + X_3$ with that of $3X$, where $\\operatorname{Var}(X) = \\sigma^2$.",
   "steps": [
    "\\operatorname{Var}(X_1 + X_2 + X_3) = 3\\sigma^2",
    "\\operatorname{Var}(3X) = 9\\sigma^2"
   ],
   "a": "3\\sigma^2 \\text{ and } 9\\sigma^2"
  },
  {
   "q": "$X \\sim N(40, 9)$ and $Y \\sim N(25, 4)$ are independent. Find $P(2X - 3Y > 10)$.",
   "steps": [
    "E(2X - 3Y) = 2(40) - 3(25) = 5",
    "\\operatorname{Var}(2X - 3Y) = 4(9) + 9(4) = 72",
    "P(2X - 3Y > 10) = P\\left(Z > \\dfrac{10 - 5}{\\sqrt{72}}\\right) = P(Z > 0.589) = 0.278"
   ],
   "a": "0.278",
   "say": [
    "The mean is two times forty, minus three times twenty five, which is five.",
    "For the variance, square the multipliers and add: four times nine plus nine times four, which is seventy two. Notice it's plus, even though it's a difference.",
    "Standardise: ten minus five, over root seventy two, is nought point five eight nine, so the probability is nought point two seven eight."
   ]
  }
 ]
});
