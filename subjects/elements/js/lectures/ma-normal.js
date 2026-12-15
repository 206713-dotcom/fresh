/* Elements lecture: The normal distribution (Pearson Edexcel 9MA0, Statistics Year 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-normal",
 "viz": [
  "normal",
  {
   "m": 0,
   "s": 1,
   "a": -1,
   "b": 1,
   "move": true
  }
 ],
 "iv": {
  "2": [
   "normal",
   {
    "m": 0,
    "s": 1,
    "b": 1.5,
    "ml": "0",
    "sl": ""
   }
  ],
  "4": [
   "bars",
   {
    "v": [
     0.0046,
     0.0148,
     0.037,
     0.0739,
     0.1201,
     0.1602,
     0.1762,
     0.1602,
     0.1201,
     0.0739,
     0.037,
     0.0148,
     0.0046
    ],
    "l": [
     4,
     5,
     6,
     7,
     8,
     9,
     10,
     11,
     12,
     13,
     14,
     15,
     16
    ],
    "yl": "B(20, 0.5) is close to normal"
   }
  ]
 },
 "hook": "So today, we're going to meet the most famous curve in statistics: the bell-shaped normal distribution. And by the end, you'll be able to find probabilities with it, work backwards to find a mean or a standard deviation, and even test whether a population mean has changed. Heights, exam marks, the weights of crisp packets: they all pile up in this same shape. The curve first appeared in 1733, when Abraham de Moivre used it to approximate binomial probabilities that were far too long to work out by hand.",
 "ideas": [
  "So what does the normal curve look like? Have a look at the board. It's a symmetrical bell, centred on the mean, mu. About sixty-eight percent of the values lie within one standard deviation of the mean, about ninety-five percent within two, and about ninety-nine point seven percent within three. That's why a value three standard deviations away is so rare.",
  "Here's something that surprises people. For a continuous variable, probability is the area under the curve. So the probability of exactly one value is zero, because a single line has no area. That means less than and less than or equal to give the same answer. And the curve bends the other way at mu plus sigma and mu minus sigma. Those are its points of inflection. And if a histogram of your data is roughly symmetrical and bell-shaped, a normal model may well fit.",
  "How do we compare different normal distributions? We standardise. Z equals x minus mu, all over sigma, tells you how many standard deviations x is from the mean. And Z follows the standard normal distribution, with mean zero and standard deviation one.",
  "What if the mean or the standard deviation is unknown? Use the inverse normal to turn each probability you're given into a z value. Each one gives you an equation, x minus mu over sigma equals z. Two conditions give two equations, so solve them simultaneously.",
  "Now the link back to the binomial. When n is large and p is close to a half, B n p looks just like a normal curve. So we approximate it by a normal with mean n p and variance n p times one minus p. But the binomial only takes whole numbers, so we use a continuity correction: P of X at most forty-five becomes P of Y less than forty-five point five.",
  "So which model should you choose? The binomial counts successes in a fixed number of independent trials, each with the same probability. The normal suits a continuous variable that's symmetrical and bell-shaped. And be ready to say why a model doesn't fit, like data that are clearly skewed, or a normal model that would give negative values to something that can't be negative.",
  "Here's a powerful fact. If X is normal, the mean of a sample of size n is normal too, with the same mean mu, but variance sigma squared over n. So sample means are much less spread out than single values. That's what lets us test a population mean.",
  "So how does the test go? Write the hypotheses about mu. Assume H nought, so X bar follows a normal distribution with mean mu and variance sigma squared over n. Then either find the probability of a sample mean as extreme as yours, or standardise it and compare z with the critical value. And as always, conclude in context."
 ],
 "examples": [
  {
   "q": "$X \\sim N(50, 16)$. Find $P(X < 56)$.",
   "steps": [
    "\\sigma = 4,\\quad z = \\dfrac{56 - 50}{4} = 1.5",
    "P(Z < 1.5) = 0.9332"
   ],
   "a": "0.9332",
   "say": [
    "The variance is sixteen, so sigma is four, and fifty-six is six above the mean: z is six over four, which is one point five.",
    "So the probability is P of Z less than one point five, which is nought point nine three three two."
   ]
  },
  {
   "q": "$X \\sim N(\\mu, \\sigma^2)$, with $P(X < 30) = 0.2$ and $P(X > 50) = 0.1$. Find $\\mu$ and $\\sigma$.",
   "steps": [
    "\\dfrac{30 - \\mu}{\\sigma} = -0.8416,\\quad \\dfrac{50 - \\mu}{\\sigma} = 1.2816",
    "\\text{Subtract: } 20 = 2.1232\\sigma \\Rightarrow \\sigma = 9.42",
    "\\mu = 30 + 0.8416 \\times 9.42 = 37.9"
   ],
   "a": "\\mu = 37.9,\\ \\sigma = 9.42",
   "say": [
    "Twenty percent are below thirty, so that's z equals minus nought point eight four one six. Ten percent are above fifty, so that's z equals one point two eight one six.",
    "Subtract the equations: twenty equals two point one two three two sigma, so sigma is about nine point four two.",
    "Then mu is thirty plus nought point eight four one six times sigma, which is about thirty-seven point nine."
   ]
  },
  {
   "q": "$X \\sim B(100, 0.5)$. Use a normal approximation to estimate $P(X \\le 45)$.",
   "steps": [
    "Y \\sim N(50, 25)",
    "P(X \\le 45) \\approx P(Y < 45.5)",
    "= P\\left(Z < \\dfrac{45.5 - 50}{5}\\right) = P(Z < -0.9) = 0.1841"
   ],
   "a": "0.1841",
   "say": [
    "n p is fifty and n p q is twenty-five, so we use a normal with mean fifty and variance twenty-five.",
    "At most forty-five includes forty-five, so with the continuity correction it becomes less than forty-five point five.",
    "Standardise: minus four point five over five is minus nought point nine, which gives nought point one eight four one."
   ]
  },
  {
   "q": "$X \\sim N(20, 9)$. Where are the points of inflection of its curve, and what is $P(X = 20)$?",
   "steps": [
    "\\sigma = \\sqrt9 = 3",
    "\\mu \\pm \\sigma = 17 \\text{ and } 23",
    "P(X = 20) = 0 \\text{, since a single value has no area}"
   ],
   "a": "x = 17,\\ x = 23;\\ 0",
   "say": [
    "The variance is nine, so the standard deviation is three.",
    "The points of inflection are one standard deviation either side of the mean: seventeen and twenty-three.",
    "And the probability of exactly twenty is zero, because a single value has no area under the curve."
   ]
  },
  {
   "q": "A machine fills bags with weights $N(500, 4^2)$ grams. After a service, a random sample of $16$ bags has mean $498.2$ g. Test at the $5\\%$ level whether the mean weight has decreased, assuming the standard deviation is unchanged.",
   "steps": [
    "H_0: \\mu = 500,\\quad H_1: \\mu < 500",
    "\\bar X \\sim N\\left(500, \\tfrac{16}{16}\\right) = N(500, 1)",
    "P(\\bar X < 498.2) = P(Z < -1.8) = 0.0359",
    "0.0359 < 0.05:\\ \\text{reject } H_0 \\text{; evidence the mean weight has decreased}"
   ],
   "a": "\\text{reject } H_0",
   "say": [
    "We suspect a decrease, so H nought is mu equals five hundred, and H one is mu less than five hundred.",
    "Under H nought, the sample mean is normal with mean five hundred and variance sixteen over sixteen, which is one.",
    "So the chance of a mean of four nine eight point two or less is P of Z less than minus one point eight, which is nought point nought three five nine.",
    "That's below five percent, so we reject H nought. There's evidence the mean weight has decreased."
   ]
  },
  {
   "q": "Explain why a normal distribution may not be a suitable model for the number of goals scored by a football team in a match.",
   "steps": [
    "\\text{Goals are discrete, not continuous}",
    "\\text{The values are small and the distribution is skewed, not symmetric}",
    "\\text{A normal model would give probability to negative values}"
   ],
   "a": "\\text{discrete, skewed, cannot be negative}",
   "say": [
    "Goals are counted, so they're discrete, but the normal is for continuous data.",
    "Most matches have zero, one or two goals, so the distribution is skewed, not a symmetrical bell.",
    "And a normal curve would give some probability to a negative number of goals, which is impossible."
   ]
  }
 ]
});
