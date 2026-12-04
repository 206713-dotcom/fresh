/* Elements lecture: Cumulative frequency (Cambridge IGCSE 0580, E9.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-cumfreq",
 "viz": [
  "plot",
  {
   "x": [
    0,
    55
   ],
   "y": [
    0,
    40
   ],
   "sx": 10,
   "sy": 5,
   "xl": "x",
   "yl": "cf",
   "pts": [
    [
     0,
     0
    ],
    [
     10,
     4
    ],
    [
     20,
     13
    ],
    [
     30,
     25
    ],
    [
     40,
     32
    ],
    [
     50,
     35
    ]
   ],
   "spline": true,
   "hl": [
    17.5
   ]
  }
 ],
 "hook": "A cumulative frequency graph adds the data up as it goes along. Its S-shaped curve makes medians, quartiles and percentiles easy to read, even for large grouped data sets.",
 "ideas": [
  "Add up the frequencies as you go to get cumulative frequencies. Plot each one at the upper end of its class, because by then all of that class has been counted, and join the points with a smooth curve.",
  "For n values, read across from n over two for the median, n over four for the lower quartile and three n over four for the upper quartile, then down to the horizontal axis.",
  "Percentiles work the same way: the ninetieth percentile is read across from nine tenths of n.",
  "To find how many values are more than a number, read the cumulative frequency at that number, which counts the values below it, and subtract it from the total."
 ],
 "examples": [
  {
   "q": "A cumulative frequency graph shows $80$ values. Where do you read the median and the quartiles?",
   "steps": [
    "\\text{median at } \\tfrac{80}{2} = 40",
    "Q_1 \\text{ at } 20,\\quad Q_3 \\text{ at } 60",
    "\\text{Read across to the curve, then down to the value axis}"
   ],
   "a": "40\\text{th},\\ 20\\text{th and } 60\\text{th values}"
  },
  {
   "q": "From a graph of $80$ values, the cumulative frequency at $40$ is $52$. How many values are more than $40$?",
   "steps": [
    "\\text{values up to } 40 = 52",
    "80 - 52 = 28"
   ],
   "a": "28"
  },
  {
   "q": "For $40$ runners: up to $20$ min $6$, up to $25$ min $17$, up to $30$ min $31$, up to $35$ min $40$. Which points do you plot?",
   "steps": [
    "(20, 6),\\ (25, 17),\\ (30, 31),\\ (35, 40)",
    "\\text{Each cumulative frequency goes at the upper end of its class}"
   ],
   "a": "(20, 6),\\ (25, 17),\\ (30, 31),\\ (35, 40)"
  },
  {
   "q": "A cumulative frequency graph shows $60$ values. At which cumulative frequencies do you read the median and the 90th percentile?",
   "steps": [
    "\\text{median at } \\tfrac{60}{2} = 30",
    "\\text{90th percentile at } 0.9 \\times 60 = 54"
   ],
   "a": "30 \\text{ and } 54"
  },
  {
   "q": "A graph of $120$ exam marks gives $Q_1 = 34$ and $Q_3 = 61$. Find the interquartile range and say what it measures.",
   "steps": [
    "\\text{IQR} = 61 - 34 = 27",
    "\\text{The middle half of the marks are spread over } 27 \\text{ marks}"
   ],
   "a": "27"
  }
 ]
});
