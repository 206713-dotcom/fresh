/* Elements lecture: Data, averages and range (Cambridge IGCSE 0580 Core, C9.1–C9.3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-averages",
 "viz": [
  "bars",
  {
   "v": [
    4,
    7,
    5,
    3,
    1
   ],
   "l": [
    0,
    1,
    2,
    3,
    4
   ],
   "show": true,
   "yl": "goals: frequency"
  }
 ],
 "iv": {
  "0": [
   "table",
   {
    "h": [
     "",
     "Walk",
     "Bus",
     "Car",
     "Total"
    ],
    "r": [
     [
      "Year 10",
      "12",
      "15",
      "8",
      "35"
     ],
     [
      "Year 11",
      "9",
      "10",
      "6",
      "25"
     ],
     [
      "Total",
      "21",
      "25",
      "14",
      "60"
     ]
    ],
    "side": true,
    "hl": [
     [
      2,
      4
     ]
    ]
   }
  ],
  "1": [
   "bars",
   {
    "v": [
     4,
     7,
     5,
     3,
     1
    ],
    "l": [
     0,
     1,
     2,
     3,
     4
    ],
    "show": true,
    "yl": "goals: frequency"
   }
  ],
  "2": [
   "line",
   {
    "a": 2,
    "b": 10,
    "step": 1,
    "m": [
     [
      "3",
      ""
     ],
     [
      "4",
      ""
     ],
     [
      "5",
      ""
     ],
     [
      "6",
      ""
     ],
     [
      "6.5",
      "median"
     ],
     [
      "7",
      "mode"
     ],
     [
      "9",
      ""
     ]
    ]
   }
  ],
  "3": [
   "bars",
   {
    "v": [
     18,
     19,
     21,
     21,
     23,
     25,
     83
    ],
    "l": [
     "",
     "",
     "",
     "",
     "",
     "",
     ""
    ],
    "show": true,
    "hl": 6,
    "yl": "weekly wages"
   }
  ],
  "4": [
   "table",
   {
    "h": [
     "",
     "Mean",
     "Range"
    ],
    "r": [
     [
      "Class A",
      "62",
      "35"
     ],
     [
      "Class B",
      "64",
      "31"
     ]
    ],
    "side": true,
    "hl": [
     [
      1,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to sort data into tables and sum it up with one number: an average. And by the end, you'll be able to find the mean, median, mode and range from a list or a frequency table, and choose the average that tells the truth. Picture a small company where six people earn about two thousand dollars a month, and the boss earns twenty thousand. The mean salary sounds great. But is it typical? That's the question this lesson answers.",
 "ideas": [
  "So how do you organise raw data? A tally table counts it in groups of five, four lines and then one across, so it's quick to add up. Have a look at the table. A two way table sorts the data by two things at once, like year group and favourite sport. Each row and each column gets a total. And the grand total in the corner must match both ways, which is a handy check.",
  "How do you find the mean? Add up all the values, then divide by how many there are. From a frequency table, multiply each value by its frequency first. Have a look at the bars: four matches with no goals, seven with one, and so on. Value times frequency adds up to thirty goals. Then divide by the total frequency, twenty matches, not by the number of columns, so the mean is one point five goals.",
  "And the median and mode? The median is the middle value once the data are in order. For n values, it's the n plus one over two th value, so for eight values it's halfway between the fourth and fifth. Have a look at the line. The mode is the most common value, and the range is the largest minus the smallest. The range measures spread, so it isn't an average at all.",
  "So which average should you use? The mode suits the most popular choice, like the most common shoe size. The median isn't pulled about by one extreme value. Have a look at the bars: one huge value drags the mean right up, but the median stays put. The mean uses every single value, so it's best when there are no extremes. That's why the median is the better typical salary at our company.",
  "How do you compare two sets of data? Compare an average and compare the range, and say what each one means in context. For example, class A did better on average, because its median was higher, and its scores were more consistent, because its range was smaller. Have a look at the table. But be careful what you conclude. A small sample, or one that isn't representative, can't tell you about everyone."
 ],
 "examples": [
  {
   "q": "Find the mean, median, mode and range of $3, 7, 7, 8, 10$.",
   "steps": [
    "\\text{mean} = \\dfrac{35}{5} = 7",
    "\\text{median: the 3rd value} = 7, \\quad \\text{mode} = 7",
    "\\text{range} = 10 - 3 = 7"
   ],
   "a": "7,\\ 7,\\ 7,\\ 7",
   "say": [
    "Add the values to get thirty five, and divide by five: the mean is seven.",
    "The middle value is the third one, seven, and seven also appears most, so the median and mode are both seven.",
    "The range is ten minus three, which is seven."
   ]
  },
  {
   "q": "Find the median of $9, 3, 6, 7, 4, 7, 5, 7$.",
   "steps": [
    "\\text{in order: } 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 7,\\ 7,\\ 9",
    "\\text{halfway between the 4th and 5th: } \\dfrac{6 + 7}{2} = 6.5"
   ],
   "a": "6.5",
   "say": [
    "Put the values in order first: three, four, five, six, seven, seven, seven, nine.",
    "There are eight values, so the median is halfway between the fourth and fifth: six point five."
   ]
  },
  {
   "q": "In $20$ matches a team scored $0$ goals $4$ times, $1$ goal $7$ times, $2$ goals $5$ times, $3$ goals $3$ times and $4$ goals once. Calculate the mean.",
   "steps": [
    "0 \\times 4 + 1 \\times 7 + 2 \\times 5 + 3 \\times 3 + 4 \\times 1 = 30",
    "\\text{mean} = \\dfrac{30}{20} = 1.5"
   ],
   "a": "1.5",
   "say": [
    "Multiply each number of goals by its frequency and add: thirty goals in total.",
    "Divide by the twenty matches: the mean is one point five."
   ]
  },
  {
   "q": "In the same $20$ matches, find the median number of goals.",
   "steps": [
    "\\text{halfway between the 10th and 11th values}",
    "\\text{running totals: } 4,\\ 11,\\ 16,\\ 19,\\ 20",
    "\\text{the 10th and 11th values are both } 1"
   ],
   "a": "1",
   "say": [
    "With twenty values, the median is halfway between the tenth and eleventh.",
    "Keep a running total of the frequencies: four, eleven, sixteen, nineteen, twenty.",
    "The tenth and eleventh values both fall in the one goal group, so the median is one."
   ]
  },
  {
   "q": "The mean of five numbers is $8$. Four of them are $5$, $9$, $6$ and $11$. Find the fifth number.",
   "steps": [
    "\\text{total of all five} = 5 \\times 8 = 40",
    "5 + 9 + 6 + 11 = 31",
    "40 - 31 = 9"
   ],
   "a": "9",
   "say": [
    "If the mean of five numbers is eight, their total is five times eight, forty.",
    "The four you know add up to thirty one.",
    "So the fifth number is forty minus thirty one, which is nine."
   ]
  },
  {
   "q": "The weekly wages, in hundreds of dollars, of $7$ people are $18, 19, 21, 21, 23, 25, 83$. Which average better shows a typical wage?",
   "steps": [
    "\\text{mean} = \\dfrac{210}{7} = 30, \\quad \\text{median} = 21",
    "\\text{The mean is pulled up by the one wage of 83}"
   ],
   "a": "\\text{the median}",
   "say": [
    "The mean is thirty, but the median is twenty one.",
    "The one wage of eighty three pulls the mean up, so the median shows a typical wage better."
   ]
  }
 ]
});
