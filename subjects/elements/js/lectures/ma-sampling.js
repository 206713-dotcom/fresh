/* Elements lecture: Data collection (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-sampling",
 "viz": [
  "table",
  {
   "h": [
    "group",
    "size",
    "sample of 30"
   ],
   "r": [
    [
     "Year 12",
     "120",
     "15"
    ],
    [
     "Year 13",
     "80",
     "10"
    ],
    [
     "Staff",
     "40",
     "5"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     2
    ],
    [
     1,
     2
    ],
    [
     2,
     2
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "scatter",
   {
    "r": 0,
    "n": 40,
    "seed": 3
   }
  ],
  "3": [
   "bars",
   {
    "v": [
     7,
     12,
     9,
     4
    ],
    "l": [
     "red",
     "blue",
     "green",
     "other"
    ],
    "show": true
   }
  ]
 },
 "hook": "Statistics starts before any calculation, with the question of where the data come from. A badly chosen sample gives a confident wrong answer, so this lecture compares the ways of collecting data and the types of data you collect.",
 "ideas": [
  "A census asks the whole population, so it is accurate but slow and expensive. A sample asks only some of them, which is quicker and cheaper, but only useful if it represents the population.",
  "Random methods give every member a fair chance: simple random sampling, systematic sampling, which takes every k th item, and stratified sampling. Quota and opportunity sampling are not random, so they risk bias.",
  "A stratified sample takes each group in proportion to its size. Divide the group size by the population size, then multiply by the sample size.",
  "Qualitative data are words, like colours. Quantitative data are numbers, and numbers are either discrete, counted, or continuous, measured.",
  "Edexcel expects you to know its large data set: the weather stations, the variables, their units, and what the data can and cannot tell you."
 ],
 "examples": [
  {
   "q": "A college has $120$ Year 12 students, $80$ Year 13 students and $40$ staff. Find the numbers in a stratified sample of $30$.",
   "steps": [
    "\\text{total} = 240",
    "\\text{Year 12: } \\tfrac{120}{240} \\times 30 = 15",
    "\\text{Year 13: } \\tfrac{80}{240} \\times 30 = 10,\\quad \\text{staff: } \\tfrac{40}{240} \\times 30 = 5"
   ],
   "a": "15,\\ 10,\\ 5"
  },
  {
   "q": "Describe how to take a systematic sample of $20$ from a list of $400$ names.",
   "steps": [
    "400 \\div 20 = 20",
    "\\text{Choose a random start between 1 and 20}",
    "\\text{Then take every 20th name after it}"
   ],
   "a": "\\text{every 20th name from a random start}"
  },
  {
   "q": "Give one advantage and one disadvantage of opportunity sampling.",
   "steps": [
    "\\text{Advantage: quick, easy and cheap}",
    "\\text{Disadvantage: not random, so likely to be unrepresentative}"
   ],
   "a": "\\text{quick, but likely to be biased}"
  }
 ]
});
