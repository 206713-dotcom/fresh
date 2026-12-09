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
 "hook": "A list of numbers is hard to take in at a glance. This lecture organises data in tally and two-way tables, then sums it up with the mean, median, mode and range, and uses them to compare two sets of data.",
 "ideas": [
  "Raw data are easier to use once they are organised. A tally table counts in groups of five: four lines with a fifth line across them. A two-way table sorts the data by two things at once, such as year group and how students travel, with a total for each row and each column.",
  "The mean is the total of all the values divided by how many values there are. From a frequency table, multiply each value by its frequency, add these up, then divide by the total frequency, not by the number of columns.",
  "The median is the middle value once the data are in order. For n values it is in position n plus one over two, so with eight values it is halfway between the fourth and fifth. The mode is the most common value, and the range is the largest value take away the smallest.",
  "Each average has its own job. The mode suits the most popular choice, even when the data are not numbers. The median is not pulled about by one very large or very small value. The mean uses every value, so one extreme value can make it unrepresentative.",
  "To compare two sets of data, compare an average and the range, and say what each means in the context: on average class B did better, and their marks were less spread out. Be careful with conclusions: a small sample, or one that is not representative, cannot tell you about everyone."
 ],
 "examples": [
  {
   "q": "Find the mean, median, mode and range of $3, 7, 7, 8, 10$.",
   "steps": [
    "\\text{mean} = \\dfrac{35}{5} = 7",
    "\\text{median: the 3rd value} = 7, \\quad \\text{mode} = 7",
    "\\text{range} = 10 - 3 = 7"
   ],
   "a": "7,\\ 7,\\ 7,\\ 7"
  },
  {
   "q": "Find the median of $9, 3, 6, 7, 4, 7, 5, 7$.",
   "steps": [
    "\\text{in order: } 3,\\ 4,\\ 5,\\ 6,\\ 7,\\ 7,\\ 7,\\ 9",
    "\\text{halfway between the 4th and 5th: } \\dfrac{6 + 7}{2} = 6.5"
   ],
   "a": "6.5"
  },
  {
   "q": "In $20$ matches a team scored $0$ goals $4$ times, $1$ goal $7$ times, $2$ goals $5$ times, $3$ goals $3$ times and $4$ goals once. Calculate the mean.",
   "steps": [
    "0 \\times 4 + 1 \\times 7 + 2 \\times 5 + 3 \\times 3 + 4 \\times 1 = 30",
    "\\text{mean} = \\dfrac{30}{20} = 1.5"
   ],
   "a": "1.5"
  },
  {
   "q": "In the same $20$ matches, find the median number of goals.",
   "steps": [
    "\\text{halfway between the 10th and 11th values}",
    "\\text{running totals: } 4,\\ 11,\\ 16,\\ 19,\\ 20",
    "\\text{the 10th and 11th values are both } 1"
   ],
   "a": "1"
  },
  {
   "q": "The mean of five numbers is $8$. Four of them are $5$, $9$, $6$ and $11$. Find the fifth number.",
   "steps": [
    "\\text{total of all five} = 5 \\times 8 = 40",
    "5 + 9 + 6 + 11 = 31",
    "40 - 31 = 9"
   ],
   "a": "9"
  },
  {
   "q": "The weekly wages, in hundreds of dollars, of $7$ people are $18, 19, 21, 21, 23, 25, 83$. Which average better shows a typical wage?",
   "steps": [
    "\\text{mean} = \\dfrac{210}{7} = 30, \\quad \\text{median} = 21",
    "\\text{The mean is pulled up by the one wage of 83}"
   ],
   "a": "\\text{the median}"
  }
 ]
});
