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
 "hook": "So today, we're going to work with random variables that can take any value in a range, like a time, a length or a mass. And by the end, you'll be able to find probabilities, the median, the mean and the variance, and describe the shape of the distribution. Think about a histogram of the times people take to finish a race. Make the bars thinner and thinner, and the tops smooth out into a curve. That curve is the probability density function. And here's the big change: integration takes over from adding up.",
 "ideas": [
  "So what is a probability density function? It's a curve that never goes below zero, and the total area under it is one. The probability that X lies between a and b is the area under the curve between them, just like the area of bars in a histogram. And here's the surprising part. The chance of any single exact value is zero, so less than and less than or equal to give the same answer.",
  "Next, the cumulative distribution function, capital F. F of x is the probability that X is at most x: all the area up to x. Find it by integrating f from the bottom of the range up to x. Always write it in full. It's zero below the range, your expression inside the range, and one above it.",
  "And it works backwards too. If you're given F, differentiate it to get f. That feels pretty reasonable, since integrating and differentiating undo each other. If F is in pieces, differentiate each piece separately. A quick check: F should rise smoothly from zero to one, with no jumps.",
  "So how do you find the median? It's the value m where F of m equals a half: half the area on each side. The lower quartile solves F equals nought point two five, and the upper quartile F equals nought point seven five. Any percentile works the same way. Just make sure your answer lies inside the range of the variable.",
  "For the mean, integrate x times f of x over the whole range. For the variance, integrate x squared times f of x, then take away the mean squared. It's exactly the same idea as the discrete case. The only change is that the sums have become integrals.",
  "In fact, the expectation of any function of X works this way: integrate g of x times f of x. So E of X squared is just the case where g is x squared. And the rules you already know still hold. E of a X plus b is a E of X plus b, and the variance of a X plus b is a squared times the variance of X.",
  "The mode is where the density is highest. So how do you find it? If the curve has a turning point inside the range, differentiate f and set it to zero. But if f is increasing all the way, the mode is at the right-hand end of the range. A quick sketch stops you missing that.",
  "Now the shape. Compare the mean, the median and the mode. If the mean is less than the median, which is less than the mode, the distribution has negative skew: a long tail to the left. If it's the other way round, it's positive skew. And if all three are equal, there's no skew. Always justify your answer with the three values, or with the shape of the curve.",
  "Finally, the simplest one of all: the continuous uniform distribution on a to b. Its density is flat, at one over b minus a. Its cumulative distribution function is x minus a, over b minus a. The mean is the midpoint, a plus b over two, and the variance is b minus a, squared, over twelve. You need to be able to derive all of these by integration."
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
  },
  {
   "q": "$F(x) = 0$ for $x < 0$, $F(x) = \\dfrac{x^2}{9}$ for $0 \\le x \\le 3$, and $F(x) = 1$ for $x > 3$. Find $f(x)$ and $P(1 < X < 2)$.",
   "steps": [
    "f(x) = \\dfrac{d}{dx}\\left(\\dfrac{x^2}{9}\\right) = \\dfrac{2x}{9} \\text{ for } 0 \\le x \\le 3 \\text{, and } 0 \\text{ otherwise}",
    "P(1 < X < 2) = F(2) - F(1) = \\tfrac49 - \\tfrac19 = \\tfrac13"
   ],
   "a": "f(x) = \\tfrac{2x}{9},\\ \\tfrac13",
   "say": [
    "Differentiate x squared over nine to get two x over nine, inside the range, and zero everywhere else.",
    "For the probability, use F twice: F of two minus F of one, four ninths minus one ninth, which is a third."
   ]
  },
  {
   "q": "For $f(x) = \\tfrac38x^2$ on $0 \\le x \\le 2$, the mean is $1.5$ and the median is $1.587$. Find the mode, and describe the skewness.",
   "steps": [
    "f \\text{ is increasing on } [0, 2] \\text{, so the mode is } 2",
    "\\text{mean } 1.5 < \\text{median } 1.587 < \\text{mode } 2",
    "\\text{negative skew}"
   ],
   "a": "\\text{mode } 2,\\ \\text{negative skew}",
   "say": [
    "The density keeps rising across the whole range, so it's highest at the right-hand end: the mode is two.",
    "Now compare: the mean, one point five, is less than the median, one point five eight seven, which is less than the mode, two.",
    "So the distribution has negative skew."
   ]
  },
  {
   "q": "For the same $X$, find $\\operatorname{Var}(X)$ and $\\operatorname{Var}(2X + 1)$.",
   "steps": [
    "E(X^2) = \\int_0^2 \\tfrac38x^4\\,dx = \\tfrac38 \\times \\tfrac{32}{5} = 2.4",
    "\\operatorname{Var}(X) = 2.4 - 1.5^2 = 0.15",
    "\\operatorname{Var}(2X + 1) = 4 \\times 0.15 = 0.6"
   ],
   "a": "0.15,\\ 0.6",
   "say": [
    "E of X squared is the integral of x squared times the density: three eighths times thirty two fifths, which is two point four.",
    "Take away the mean squared, two point two five, to get nought point one five.",
    "For two X plus one, the one disappears and the two gets squared: four times nought point one five is nought point six."
   ]
  },
  {
   "q": "Show that the mean of the uniform distribution on $[a, b]$ is $\\dfrac{a + b}{2}$.",
   "steps": [
    "E(X) = \\int_a^b \\dfrac{x}{b - a}\\,dx = \\dfrac{b^2 - a^2}{2(b - a)}",
    "= \\dfrac{(b - a)(b + a)}{2(b - a)} = \\dfrac{a + b}{2}"
   ],
   "a": "\\tfrac{a + b}{2}",
   "say": [
    "Integrate x times one over b minus a, from a to b, to get b squared minus a squared, over two times b minus a.",
    "Factorise the top as a difference of two squares, cancel b minus a, and you're left with a plus b over two."
   ]
  }
 ]
});
