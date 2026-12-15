/* Elements lecture: Data, averages and spread (Cambridge IGCSE 0580, E9.1–E9.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-averages",
 "viz": [
  "box",
  {
   "v": [
    12,
    18,
    23,
    29,
    41
   ],
   "ax": [
    10,
    45,
    5
   ]
  }
 ],
 "iv": {
  "1": [
   "table",
   {
    "h": [
     "",
     "Walk",
     "Bus",
     "Total"
    ],
    "r": [
     [
      "Boys",
      "12",
      "8",
      "20"
     ],
     [
      "Girls",
      "9",
      "11",
      "20"
     ],
     [
      "Total",
      "21",
      "19",
      "40"
     ]
    ],
    "side": true
   }
  ],
  "2": [
   "bars",
   {
    "v": [
     4,
     9,
     12,
     7,
     3
    ],
    "l": [
     "0–10",
     "10–20",
     "20–30",
     "30–40",
     "40–50"
    ],
    "show": true
   }
  ],
  "3": [
   "bars",
   {
    "v": [
     4,
     9,
     12,
     7,
     3
    ],
    "l": [
     "0–10",
     "10–20",
     "20–30",
     "30–40",
     "40–50"
    ],
    "hl": 2
   }
  ]
 },
 "hook": "So today, we're going to summarise data with averages and measures of spread. And by the end, you'll be able to compare two whole sets of data in a couple of sentences, the way an exam answer needs. Here's a classic puzzle. In a small company, nine people earn thirty thousand dollars a year and the boss earns a million. The mean salary is over a hundred and twenty thousand, which describes nobody. The median, thirty thousand, describes almost everyone.",
 "ideas": [
  "Let's start by sorting out what kind of data we have. Discrete data are counted, like the number of pets, so they come in separate steps. Continuous data are measured, like height or time, and can take any value in a range. This matters, because it changes how you group the data and which charts you draw. Shoe size is a nice puzzle: it's measured, but it only comes in set sizes, so it's treated as discrete.",
  "How do you organise raw data? A tally table counts as you go, in bundles of five, and then you turn the tallies into frequencies. A two-way table splits the data two ways at once, like boys and girls against how they travel to school. Have a look at the table on the board. Every row and every column has a total, and the grand total in the corner must match both ways. That's a great check, and it lets you fill in any missing cells.",
  "The mean is the total of all the values divided by how many there are. From a frequency table, multiply each value by its frequency, add those up, and divide by the total frequency. For grouped data you don't know the exact values. So use the midpoint of each class instead, and your answer is only an estimate. Say so in your answer.",
  "The median is the middle value once the data are in order. With n values, it's in position n plus one, divided by two, so with fifteen values it's the eighth. The mode is the most common value. And for grouped data, you give the modal class, the class with the highest frequency, like the tallest bar on the board.",
  "The range is just the largest value minus the smallest, a quick measure of spread. So which average should you use? The mode is the only one that works for words, like favourite colours. The median is best when there are extreme values, because one huge salary doesn't move it. The mean uses every single value, which is great, unless an outlier drags it away.",
  "The interquartile range measures the spread of the middle half of the data. Put the data in order first. The lower quartile is a quarter of the way through, the median of the lower half, and the upper quartile is three quarters of the way through. Subtract them, upper quartile minus lower quartile. Unlike the range, extreme values don't affect it, which is why it's often the better measure.",
  "To compare two sets of data, you need two things: an average and a measure of spread. Then say what each comparison means in the context of the question. For example, on average class A scored higher, because its median was bigger. And class B's scores were more consistent, because its interquartile range was smaller. Just quoting the numbers, without that context, won't get the marks.",
  "Before you trust a conclusion, ask where the data came from. A small sample, or one that isn't random, might not represent everyone. Asking ten people at a gym about exercise won't tell you about the whole town. And remember that averages from grouped data are only estimates. Good statistics says what it can't conclude, as well as what it can."
 ],
 "examples": [
  {
   "q": "Find the mean and the median of $3, 7, 7, 8, 10$.",
   "steps": [
    "\\text{mean} = \\dfrac{35}{5} = 7",
    "\\text{median: the middle, third, value} = 7"
   ],
   "a": "\\text{mean } 7,\\ \\text{median } 7"
  },
  {
   "q": "Estimate the mean: the class $0$–$10$ has frequency $4$, $10$–$20$ has $9$, and $20$–$30$ has $7$.",
   "steps": [
    "\\text{midpoints } 5,\\ 15,\\ 25",
    "\\sum fx = 4(5) + 9(15) + 7(25) = 330",
    "\\text{mean} \\approx \\dfrac{330}{20} = 16.5"
   ],
   "a": "16.5"
  },
  {
   "q": "For $2, 4, 5, 7, 9, 12, 15$, find the interquartile range.",
   "steps": [
    "Q_1 = 4 \\text{ (2nd value)},\\quad Q_3 = 12 \\text{ (6th value)}",
    "\\text{IQR} = 12 - 4 = 8"
   ],
   "a": "8"
  },
  {
   "q": "Of $40$ students, $20$ are boys and $21$ walk to school. $8$ boys come by bus, and everyone else walks. How many girls walk to school?",
   "steps": [
    "\\text{boys who walk} = 20 - 8 = 12",
    "\\text{girls who walk} = 21 - 12 = 9"
   ],
   "a": "9",
   "say": [
    "In a two-way table, the boys' row adds up to twenty, so twelve boys walk.",
    "The walk column adds up to twenty one, so nine girls walk."
   ]
  },
  {
   "q": "Seven salaries, in thousands of dollars, are $22, 24, 25, 25, 27, 30, 140$. Which average best represents them? Give a reason.",
   "steps": [
    "\\text{mean} = \\dfrac{293}{7} = 41.9",
    "\\text{median} = 4\\text{th value} = 25",
    "140 \\text{ is an extreme value, so use the median}"
   ],
   "a": "\\text{the median, } 25 \\text{ thousand}",
   "say": [
    "The total is two hundred and ninety three, so the mean is about forty one point nine.",
    "The median is the fourth value in order, twenty five.",
    "The mean is pulled up by the extreme value, one hundred and forty, so the median represents these salaries better."
   ]
  }
 ]
});
