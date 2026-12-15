/* Elements lecture: Geometric and negative binomial distributions (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-geom",
 "viz": [
  "bars",
  {
   "f": "0.3*0.7^(n-1)",
   "n": 10,
   "l": [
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
   "yl": "Geo(0.3)"
  }
 ],
 "hook": "So today, we're going to answer a really simple question: how long do you have to wait? We'll start by rolling a dice until a six turns up. And by the end, you'll be able to find the chance that the wait is any length, for the first success or the fifth, and the average wait too. Think about a board game where you need a six to start. Some people get it straight away. Others are still rolling ten turns later. Both distributions in this lesson come from one idea: a string of failures, then a success.",
 "ideas": [
  "First, when do these models work? You need a run of independent trials, each with just two outcomes, success or failure. And the probability of success, p, must stay the same every time. X counts the trials up to and including the success, so X starts at one, not zero. If the chance changes, say a player gets better with practice, the model breaks.",
  "So what's the chance that the first success comes on trial x? Well, the first x minus one trials must all fail, and then trial x succeeds. That's one minus p, to the power x minus one, times p. The mean wait is one over p, which feels pretty reasonable: if p is a sixth, you expect to wait six rolls. And the variance is one minus p, over p squared.",
  "Now here's a shortcut that saves a lot of adding up. The chance that you need more than x trials is one minus p, to the power x. Why? Needing more than x trials just means the first x trials all failed. So the chance of more than ten rolls to get a six is five sixths to the power ten. And for at most x trials, take that away from one.",
  "What about waiting for the r th success? Here's the key. The last trial must be a success, because that's when you stop. The other r minus one successes can be anywhere in the first x minus one trials. So the probability is x minus one choose r minus one, times p to the r, times one minus p to the power x minus r. The mean is r over p, and the variance is r times one minus p, over p squared.",
  "So how do the two fit together? A negative binomial with r equal to one is just the geometric distribution. And waiting for r successes is like r separate geometric waits, one after another, all independent. That's why the mean and the variance are both r times the geometric ones. So if you ever forget a formula, that picture brings it straight back."
 ],
 "examples": [
  {
   "q": "A dice is rolled until a six appears. Find the probability that this takes exactly $4$ rolls, and the expected number of rolls.",
   "steps": [
    "X \\sim \\text{Geo}\\left(\\tfrac16\\right)",
    "P(X = 4) = \\left(\\tfrac56\\right)^3 \\tfrac16 = 0.0965",
    "E(X) = \\tfrac{1}{1/6} = 6"
   ],
   "a": "0.0965,\\ 6"
  },
  {
   "q": "For the same dice, find the probability that more than $10$ rolls are needed.",
   "steps": [
    "P(X > 10) = \\left(\\tfrac56\\right)^{10}",
    "= 0.1615"
   ],
   "a": "0.1615"
  },
  {
   "q": "A basketball player scores with probability $0.4$ each shot. Find the probability that her third basket comes on her sixth shot.",
   "steps": [
    "\\binom{5}{2}(0.4)^3(0.6)^3",
    "= 10 \\times 0.064 \\times 0.216 = 0.1382"
   ],
   "a": "0.1382"
  },
  {
   "q": "The basketball player scores with probability $0.4$ on each shot. Find the mean and the standard deviation of the number of shots she needs to score $3$ baskets.",
   "steps": [
    "X \\sim \\text{negative binomial with } r = 3,\\ p = 0.4",
    "E(X) = \\tfrac{3}{0.4} = 7.5",
    "\\operatorname{Var}(X) = \\dfrac{3(0.6)}{0.4^2} = 11.25,\\quad \\sigma = \\sqrt{11.25} = 3.35"
   ],
   "a": "7.5,\\ 3.35",
   "say": [
    "We're waiting for the third success, so it's a negative binomial with r equal to three and p equal to nought point four.",
    "The mean is r over p, three over nought point four, which is seven and a half shots.",
    "The variance is three times nought point six, over nought point four squared, which is eleven point two five, so the standard deviation is its square root, three point three five."
   ]
  }
 ]
});
