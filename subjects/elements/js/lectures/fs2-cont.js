/* Elements lecture: Continuous distributions (Pearson Edexcel 9FM0, Further Statistics 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs2-cont",
 "viz": [
  "plot",
  {
   "f": [
    "3*x^2/8"
   ],
   "x": [
    -0.2,
    2.3
   ],
   "y": [
    -0.1,
    1.7
   ],
   "sx": 0.5,
   "sy": 0.25,
   "shade": [
    0,
    0,
    1.587
   ],
   "vl": [
    1.587
   ],
   "pts": [
    [
     1.587,
     0.945,
     "median"
    ]
   ]
  }
 ],
 "hook": "A continuous random variable can take any value in a range, so probabilities come from areas under a curve, the probability density function. Integration replaces summation everywhere.",
 "ideas": [
  "A probability density function is never negative, and its total area is one. The probability that X lies between a and b is the area under the curve between them.",
  "The cumulative distribution function F of x is the area up to x. The median is the value where F equals a half, and other percentiles work the same way.",
  "The mean is the integral of x f of x. The variance is the integral of x squared f of x, minus the mean squared.",
  "The mode is the value where the density is highest. Find it by differentiating, or from a sketch when the maximum is at an end point.",
  "The continuous uniform distribution on a to b has a flat density. Its mean is the midpoint, a plus b over two, and its variance is b minus a, squared, over twelve."
 ],
 "examples": [
  {
   "q": "$f(x) = kx^2$ for $0 \\le x \\le 2$, and $0$ otherwise. Find $k$ and $P(X < 1)$.",
   "steps": [
    "\\int_0^2 kx^2\\,dx = \\tfrac{8k}{3} = 1 \\Rightarrow k = \\tfrac38",
    "P(X < 1) = \\int_0^1 \\tfrac38x^2\\,dx = \\tfrac18"
   ],
   "a": "k = \\tfrac38,\\ \\tfrac18"
  },
  {
   "q": "For the same $X$, find the median and $E(X)$.",
   "steps": [
    "F(x) = \\tfrac{x^3}{8} = 0.5 \\Rightarrow m = \\sqrt[3]4 = 1.587",
    "E(X) = \\int_0^2 \\tfrac38x^3\\,dx = \\tfrac38 \\times 4 = 1.5"
   ],
   "a": "1.587,\\ 1.5"
  },
  {
   "q": "$X$ is uniformly distributed on $[2, 8]$. Find its mean and variance.",
   "steps": [
    "\\text{mean} = \\tfrac{2 + 8}{2} = 5",
    "\\text{variance} = \\tfrac{(8 - 2)^2}{12} = 3"
   ],
   "a": "5,\\ 3"
  }
 ]
});
