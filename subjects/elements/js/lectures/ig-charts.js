/* Elements lecture: Charts, diagrams and scatter graphs (Cambridge IGCSE 0580, E9.4–E9.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-charts",
 "viz": [
  "pie",
  {
   "v": [
    12,
    8,
    5,
    5
   ],
   "l": [
    "Bus",
    "Car",
    "Walk",
    "Cycle"
   ]
  }
 ],
 "iv": {
  "1": [
   "table",
   {
    "h": [
     "stem",
     "leaves"
    ],
    "r": [
     [
      "2",
      "5 8"
     ],
     [
      "3",
      "1 4 4 8"
     ],
     [
      "4",
      "0 2 6"
     ],
     [
      "5",
      "3"
     ]
    ],
    "side": true
   }
  ],
  "2": [
   "scatter",
   {
    "r": 0.85,
    "line": true,
    "xl": "height",
    "yl": "shoe size"
   }
  ],
  "3": [
   "scatter",
   {
    "r": -0.75,
    "line": true,
    "mean": true
   }
  ]
 },
 "hook": "A good chart shows the shape of data at a glance. This lecture builds pie charts and stem-and-leaf diagrams, then uses scatter graphs to see whether two quantities are related.",
 "ideas": [
  "In a pie chart the whole circle, three hundred and sixty degrees, stands for the total. Each angle is that category’s fraction of the total, times three hundred and sixty.",
  "A stem-and-leaf diagram keeps every value while showing the shape. The stem holds the tens, the leaves the units, in order, and the key tells the reader how to read it.",
  "Positive correlation means both quantities increase together. Negative means one goes up as the other goes down. Correlation alone never proves that one causes the other.",
  "A line of best fit goes through the middle of the points, with roughly as many above as below. Use it to estimate inside the range of the data, never far beyond it."
 ],
 "examples": [
  {
   "q": "Of $30$ students, $12$ come by bus, $8$ by car, $5$ walk and $5$ cycle. Find the pie chart angle for bus.",
   "steps": [
    "\\dfrac{12}{30} \\times 360^\\circ",
    "= 144^\\circ"
   ],
   "a": "144^\\circ"
  },
  {
   "q": "In a stem-and-leaf diagram, the stem $3$ has leaves $1, 4, 4, 8$, and the key says $3$ | $1$ means $31$. List the values.",
   "steps": [
    "\\text{Each leaf joins the stem}",
    "31,\\ 34,\\ 34,\\ 38"
   ],
   "a": "31,\\ 34,\\ 34,\\ 38"
  },
  {
   "q": "A scatter graph shows that taller people tend to have larger shoe sizes. Describe the correlation, and say whether height causes shoe size.",
   "steps": [
    "\\text{As height increases, shoe size tends to increase: positive correlation}",
    "\\text{Correlation alone does not show that one causes the other}"
   ],
   "a": "\\text{positive correlation}"
  },
  {
   "q": "A pie chart shows how $72$ people travel to work. The train sector has an angle of $110^\\circ$. How many people travel by train?",
   "steps": [
    "360^\\circ \\text{ stands for } 72 \\text{ people, so each person is } 5^\\circ",
    "110 \\div 5 = 22"
   ],
   "a": "22"
  },
  {
   "q": "A stem-and-leaf diagram shows $15$ values. Which value is the median?",
   "steps": [
    "\\text{The diagram already puts the values in order}",
    "\\text{median} = \\left(\\tfrac{15 + 1}{2}\\right)\\text{th} = 8\\text{th value}"
   ],
   "a": "\\text{the } 8\\text{th value}"
  },
  {
   "q": "A line of best fit passes through $(20, 35)$ and $(60, 75)$. Estimate $y$ when $x = 45$, and explain why an estimate at $x = 150$ would be unreliable.",
   "steps": [
    "\\text{gradient} = \\dfrac{75 - 35}{60 - 20} = 1, \\text{ so } y = x + 15",
    "x = 45: \\ y = 60",
    "x = 150 \\text{ is far outside the data, and extrapolation is unreliable}"
   ],
   "a": "60"
  }
 ]
});
