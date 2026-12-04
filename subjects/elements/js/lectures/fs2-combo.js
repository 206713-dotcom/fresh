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
 "hook": "Real problems combine several random quantities: the total mass of four bags, the difference between two times. This lecture finds the mean and variance of combinations, and the distribution when the quantities are normal.",
 "ideas": [
  "Expectations combine just as you would expect: the expectation of a X plus or minus b Y is a times E of X plus or minus b times E of Y.",
  "For independent variables, the variance of a X plus or minus b Y is a squared times the variance of X, plus b squared times the variance of Y. The variances add even for a difference, because subtracting a random quantity adds uncertainty.",
  "Any linear combination of independent normal variables is itself normal, so once you have the mean and the variance you can calculate any probability.",
  "Three separate observations, X one plus X two plus X three, are not the same as three times one observation. Their variances are three sigma squared and nine sigma squared."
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
  }
 ]
});
