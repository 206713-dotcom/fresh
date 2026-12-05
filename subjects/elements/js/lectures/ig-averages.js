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
    "hl": 2
   }
  ]
 },
 "hook": "A list of numbers is hard to take in at a glance. Averages describe a typical value and measures of spread describe how much the values vary, and together they let you compare whole data sets.",
 "ideas": [
  "Discrete data are counted, like the number of pets. Continuous data are measured, like height or time, and can take any value in a range.",
  "The mean is the total divided by how many values there are. From a frequency table, multiply each value by its frequency, add, and divide by the total frequency. For grouped data, use the midpoint of each class, so the answer is an estimate.",
  "The median is the middle value once the data are in order. The mode is the most common value, and for grouped data you give the modal class.",
  "The interquartile range is the upper quartile minus the lower quartile: the spread of the middle half of the data. Unlike the range, extreme values do not affect it.",
  "To compare two distributions, compare an average and a measure of spread, and say what each means in the context of the question."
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
  }
 ]
});
