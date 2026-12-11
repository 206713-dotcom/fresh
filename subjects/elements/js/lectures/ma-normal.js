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
  "1": [
   "normal",
   {
    "m": 0,
    "s": 1,
    "b": 1.5,
    "ml": "0",
    "sl": ""
   }
  ],
  "3": [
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
 "hook": "Heights, measurement errors and exam marks all follow the same bell-shaped curve. The normal distribution is the most important distribution in statistics, and this lecture learns to calculate with it.",
 "ideas": [
  "The normal curve is symmetrical about its mean, mu. About sixty eight percent of values lie within one standard deviation of the mean, ninety five percent within two, and almost all, ninety nine point seven percent, within three.",
  "Any normal variable can be standardised: subtract the mean and divide by the standard deviation. The result, Z, follows the standard normal distribution with mean zero and standard deviation one.",
  "To find an unknown mean or standard deviation, turn each given probability into a z value with the inverse normal, write an equation for each, and solve them together.",
  "For large n with p near a half, the binomial is close to normal, with mean n p and variance n p times one minus p. Use a continuity correction, such as treating at most forty five as less than forty five and a half.",
  "The mean of a sample of size n is also normal, with the same mean but variance sigma squared over n. That smaller spread is the basis of hypothesis tests for a population mean."
 ],
 "examples": [
  {
   "q": "$X \\sim N(50, 16)$. Find $P(X < 56)$.",
   "steps": [
    "\\sigma = 4,\\quad z = \\dfrac{56 - 50}{4} = 1.5",
    "P(Z < 1.5) = 0.9332"
   ],
   "a": "0.9332"
  },
  {
   "q": "$X \\sim N(\\mu, \\sigma^2)$, with $P(X < 30) = 0.2$ and $P(X > 50) = 0.1$. Find $\\mu$ and $\\sigma$.",
   "steps": [
    "\\dfrac{30 - \\mu}{\\sigma} = -0.8416,\\quad \\dfrac{50 - \\mu}{\\sigma} = 1.2816",
    "\\text{Subtract: } 20 = 2.1232\\sigma \\Rightarrow \\sigma = 9.42",
    "\\mu = 30 + 0.8416 \\times 9.42 = 37.9"
   ],
   "a": "\\mu = 37.9,\\ \\sigma = 9.42"
  },
  {
   "q": "$X \\sim B(100, 0.5)$. Use a normal approximation to estimate $P(X \\le 45)$.",
   "steps": [
    "Y \\sim N(50, 25)",
    "P(X \\le 45) \\approx P(Y < 45.5)",
    "= P\\left(Z < \\dfrac{45.5 - 50}{5}\\right) = P(Z < -0.9) = 0.1841"
   ],
   "a": "0.1841"
  }
 ]
});
