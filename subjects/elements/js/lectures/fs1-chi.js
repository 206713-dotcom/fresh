/* Elements lecture: Chi-squared tests (Pearson Edexcel 9FM0, Further Statistics 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fs1-chi",
 "viz": [
  "table",
  {
   "h": [
    "",
    "1",
    "2",
    "3",
    "4",
    "5",
    "6"
   ],
   "r": [
    [
     "O",
     "8",
     "12",
     "9",
     "11",
     "6",
     "14"
    ],
    [
     "E",
     "10",
     "10",
     "10",
     "10",
     "10",
     "10"
    ]
   ],
   "side": true
  }
 ],
 "iv": {
  "5": [
   "table",
   {
    "h": [
     "",
     "A",
     "B",
     "total"
    ],
    "r": [
     [
      "X",
      "18",
      "22",
      "40"
     ],
     [
      "Y",
      "12",
      "68",
      "80"
     ],
     [
      "total",
      "30",
      "90",
      "120"
     ]
    ],
    "side": true,
    "hl": [
     [
      0,
      1
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to test whether a model really fits some data. Is a dice fair? Is choice of subject linked to year group? And by the end, you'll be able to carry out a full chi-squared test, for a distribution or for a table. The statistic we'll use was introduced by Karl Pearson in 1900, and the idea is simple. Compare what you observed with what the model expects, and ask whether the gaps are too big to be chance.",
 "ideas": [
  "So what are we actually testing? The null hypothesis says the model fits: the dice is fair, or the data follow a Poisson distribution. For a table, it says the two factors are independent. The alternative just says they don't. Write them in words, in context. There's no parameter here, so don't write a Greek letter.",
  "Here's the test statistic. For every class, take observed minus expected, square it, and divide by expected. Then add them all up. Small values mean a good fit, and big values mean the model's struggling. If your value is bigger than the chi-squared critical value, reject the null hypothesis. Or get the p-value from your calculator, and reject if it's below the significance level.",
  "So where do the expected frequencies come from? Multiply the total frequency by the model's probability for each class. For a fair dice, every face gets a sixth. For a binomial, a Poisson or a geometric, use their formulas. But here's the trap. The last class is often open, like four or more. It must take all the remaining probability, so the expected frequencies add up to the total.",
  "Every expected frequency must be at least five. Why? The chi-squared distribution is only an approximation, and it breaks down when expected values are small. So if a class has an expected value under five, combine it with a neighbouring class. Combine the observed values in the same way, and do it before you calculate.",
  "Now the degrees of freedom. Start with the number of classes, after combining. Take away one, because the totals have to match. Then take away one more for each parameter you estimated from the data. So if you estimated lambda from the sample mean to fit a Poisson, that's another one gone. Questions check this carefully, so say which parameters you estimated.",
  "For a contingency table, the expected frequency in each cell is the row total times the column total, over the grand total. Have a look at the table: each cell's expected value comes straight from its row and its column. The degrees of freedom are the number of rows minus one, times the number of columns minus one. And the null hypothesis is that the two factors are independent."
 ],
 "examples": [
  {
   "q": "A dice is rolled $60$ times, giving $8, 12, 9, 11, 6, 14$. Find $X^2$ and test at the $5\\%$ level whether the dice is fair.",
   "steps": [
    "E = 10 \\text{ for each face}",
    "X^2 = \\tfrac{4 + 4 + 1 + 1 + 16 + 16}{10} = 4.2",
    "\\nu = 5,\\ \\chi^2_5(5\\%) = 11.07: \\ 4.2 < 11.07 \\text{, no evidence of bias}"
   ],
   "a": "4.2"
  },
  {
   "q": "How many degrees of freedom does a $3 \\times 4$ contingency table have?",
   "steps": [
    "\\nu = (r - 1)(c - 1)",
    "= 2 \\times 3 = 6"
   ],
   "a": "6"
  },
  {
   "q": "A cell has row total $40$ and column total $30$, and the grand total is $120$. Find its expected frequency.",
   "steps": [
    "E = \\dfrac{40 \\times 30}{120}",
    "= 10"
   ],
   "a": "10"
  },
  {
   "q": "A geometric model $\\text{Geo}(0.5)$ is fitted to $80$ observations, with classes $1$, $2$, $3$ and $x \\ge 4$. Find the expected frequencies.",
   "steps": [
    "P(1) = 0.5,\\quad P(2) = 0.25,\\quad P(3) = 0.125",
    "P(X \\ge 4) = 0.5^3 = 0.125",
    "E = 40,\\ 20,\\ 10,\\ 10"
   ],
   "a": "40,\\ 20,\\ 10,\\ 10",
   "say": [
    "The first three probabilities are a half, a quarter and an eighth.",
    "The open class takes the rest: four or more means the first three trials failed, so it's a half cubed, an eighth.",
    "Multiply each by eighty to get forty, twenty, ten and ten. Notice they add up to eighty."
   ]
  },
  {
   "q": "A Poisson model, with $\\lambda = 1.2$ estimated from $100$ observations, gives expected frequencies $30.12$, $36.14$, $21.69$, $8.67$ and $3.38$ for $x = 0, 1, 2, 3$ and $x \\ge 4$. How many degrees of freedom does the test have?",
   "steps": [
    "3.38 < 5 \\text{, so combine } x = 3 \\text{ and } x \\ge 4: \\ 12.05",
    "4 \\text{ classes remain}",
    "\\nu = 4 - 1 - 1 = 2 \\quad (\\lambda \\text{ was estimated})"
   ],
   "a": "2",
   "say": [
    "The last expected frequency is under five, so combine it with the one before, giving twelve point nought five.",
    "That leaves four classes.",
    "Take one for the total and one more because lambda was estimated from the data, so there are two degrees of freedom."
   ]
  }
 ]
});
