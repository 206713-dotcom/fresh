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
  "3": [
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
 "hook": "Does a dice really behave fairly? Is a model a good fit for real data? The chi-squared test compares observed frequencies with the ones a model expects, and decides whether the differences are too big to be chance.",
 "ideas": [
  "The test statistic adds up observed minus expected, squared, over expected, for every class. Small values mean a good fit. Compare it with the chi-squared critical value with the right degrees of freedom.",
  "Every expected frequency must be at least five. If one is smaller, combine it with a neighbouring class before you calculate.",
  "The degrees of freedom are the number of classes, minus one, minus one more for each parameter you estimated from the data.",
  "For a contingency table, the expected frequency in each cell is the row total times the column total, over the grand total. The degrees of freedom are rows minus one, times columns minus one."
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
  }
 ]
});
