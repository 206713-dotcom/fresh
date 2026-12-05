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
 "hook": "The Poisson distribution counts random events in a fixed interval: calls to a helpline in an hour, flaws in a metre of cloth, cars passing a point in a minute. One number, the average rate, describes it completely.",
 "ideas": [
  "If X follows a Poisson distribution with parameter lambda, the probability of x events is e to the minus lambda, times lambda to the x, over x factorial. Its mean and its variance are both lambda.",
  "It is a good model when events happen singly, independently of each other, and at a constant average rate.",
  "The rate scales with the interval. Three calls an hour means a mean of six in two hours, and one and a half in half an hour. Scale lambda before you calculate anything.",
  "The sum of two independent Poisson variables is Poisson, with the two parameters added together.",
  "When n is large and p is small, the binomial B n p is close to a Poisson distribution with mean n p, which is much easier to calculate with."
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
  }
 ]
});
