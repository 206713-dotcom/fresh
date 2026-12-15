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
 "hook": "So today, we're going to count random events: calls to a helpline, flaws in a roll of cloth, goals in a match. And by the end, you'll be able to model them, add them together, and use them in place of a messy binomial. Here's a nice bit of history. In 1898, a statistician called Ladislaus Bortkiewicz counted the soldiers in the Prussian army who were killed by kicks from their horses, year by year. Those strange counts fitted this distribution almost perfectly. And just one number, the average rate, describes the whole thing.",
 "ideas": [
  "So what does the formula say? If X is Poisson with parameter lambda, the probability of exactly x events is e to the minus lambda, times lambda to the power x, over x factorial. Have a look at the bars: they rise to a peak near lambda, then tail off. And here's the neat part. The mean is lambda, and the variance is lambda too. One number gives you both.",
  "In the exam you'll mostly use your calculator, and that means cumulative probabilities. The calculator gives P of X less than or equal to k. So for at least k, take one minus P of X up to k minus one. For a range from a to b, take P of X up to b, minus P of X up to a minus one. Watch the ends of the range, because that's where the marks go.",
  "So when is a Poisson model the right one? Events must happen singly, so two can't happen at exactly the same moment. They must happen independently of each other. And they must happen at a constant average rate. In an exam, always say these in context: calls arrive one at a time, independently, at a constant rate per hour.",
  "You'll often be asked to comment critically on a model. Here's a quick test. A Poisson distribution has its mean equal to its variance, so work out both for the data. If they're close, the model looks reasonable. If the variance is much bigger, the events probably come in clusters. That means they're not independent, or the rate isn't constant.",
  "The rate scales with the interval. Three calls an hour means a mean of six in two hours, and one and a half in half an hour. That feels pretty reasonable. But it's the most common slip in the whole topic: people use the hourly rate for a two hour question. So scale lambda first, before you calculate anything.",
  "What happens if you add two Poisson variables? If X is Poisson lambda, and Y is Poisson mu, and they're independent, then X plus Y is Poisson with parameter lambda plus mu. So calls on line one plus calls on line two is just one bigger Poisson. Notice the word independent: without it, the result doesn't hold. You don't need to prove it, though it drops out neatly from generating functions later.",
  "Finally, a handy shortcut. When n is large and p is small, the binomial B of n and p is very close to a Poisson with mean n p. So why does that work? The binomial's variance is n p times one minus p. When p is tiny, one minus p is nearly one, so the mean and the variance are almost equal, just like a Poisson. When you use it, say why: n is large and p is small."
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
  },
  {
   "q": "$X \\sim \\text{Po}(4.5)$. Find $P(3 \\le X \\le 7)$.",
   "steps": [
    "P(3 \\le X \\le 7) = P(X \\le 7) - P(X \\le 2)",
    "= 0.9134 - 0.1736 = 0.7398"
   ],
   "a": "0.7398",
   "say": [
    "Three to seven inclusive is everything up to seven, take away everything up to two. Notice it's two, not three, because three is included.",
    "From the calculator, that's nought point nine one three four minus nought point one seven three six, which gives nought point seven three nine eight."
   ]
  }
 ]
});
