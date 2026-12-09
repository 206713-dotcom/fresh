/* Elements lecture: Scatter diagrams (Cambridge IGCSE 0580 Core, C9.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ic-scatter",
 "viz": [
  "scatter",
  {
   "r": 0.85,
   "line": true,
   "xl": "hours revising",
   "yl": "test mark"
  }
 ],
 "iv": {
  "0": [
   "scatter",
   {
    "r": 0.85,
    "xl": "height",
    "yl": "shoe size"
   }
  ],
  "1": [
   "scatter",
   {
    "r": -0.8,
    "xl": "temperature",
    "yl": "coats sold",
    "seed": 7
   }
  ],
  "2": [
   "scatter",
   {
    "r": 0.85,
    "line": true,
    "xl": "hours revising",
    "yl": "test mark"
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "4x-20"
    ],
    "x": [
     10,
     30
    ],
    "y": [
     0,
     120
    ],
    "sx": 5,
    "sy": 20,
    "xl": "temperature",
    "yl": "ice creams",
    "pts": [
     [
      25,
      80,
      "estimate 80"
     ]
    ]
   }
  ],
  "4": [
   "scatter",
   {
    "r": 0,
    "xl": "house number",
    "yl": "mass",
    "seed": 5
   }
  ]
 },
 "hook": "Are taller people heavier? Do hotter days sell more ice cream? A scatter diagram shows whether two quantities are related, and a line of best fit lets you estimate one from the other.",
 "ideas": [
  "A scatter diagram shows whether two quantities are related. Each pair of values, such as the hours one student revised and that student’s mark, is one point, marked with a small cross.",
  "If the points go up from left to right, there is positive correlation: as one value increases, the other tends to increase. If they go down, there is negative correlation. If there is no pattern at all, there is zero correlation.",
  "A line of best fit is one straight line, drawn with a ruler by eye, through the middle of the points. It should go across the whole set of data, with roughly as many points on each side. It does not have to pass through any of the points, and it should not be forced through the origin.",
  "To estimate a value, go from the given value on one axis to the line, then across to the other axis. Estimates inside the range of the data are reliable. Far outside it, the trend may not continue, so the estimate is not reliable.",
  "Correlation shows a pattern, but it does not prove that one thing causes the other. Ice cream sales and sunburn rise together because sunny weather drives both of them."
 ],
 "examples": [
  {
   "q": "What type of correlation would you expect between the outside temperature and the number of coats sold?",
   "steps": [
    "\\text{as the temperature goes up, fewer coats are sold}",
    "\\text{one increases while the other decreases}"
   ],
   "a": "\\text{negative correlation}"
  },
  {
   "q": "The line of best fit for some data, with $x$ from $5$ to $25$, is $y = 2x + 30$. Estimate $y$ when $x = 12$.",
   "steps": [
    "y = 2 \\times 12 + 30",
    "= 54"
   ],
   "a": "54"
  },
  {
   "q": "The line of best fit for temperature, $x$ $^\\circ$C, and ice creams sold, $y$, is $y = 4x - 20$. Estimate the temperature on a day when $60$ ice creams are sold.",
   "steps": [
    "4x - 20 = 60",
    "4x = 80",
    "x = 20"
   ],
   "a": "20\\ ^\\circ\\text{C}"
  },
  {
   "q": "Points on a scatter diagram are $(2, 77)$, $(3, 68)$, $(4, 66)$, $(5, 58)$, $(6, 30)$, $(7, 52)$ and $(8, 43)$. Which point does not follow the trend?",
   "steps": [
    "\\text{the values of } y \\text{ fall by about 5 each time } x \\text{ goes up by 1}",
    "(6, 30) \\text{ is far below this trend}"
   ],
   "a": "(6, 30)"
  },
  {
   "q": "The same line, $y = 4x - 20$, was drawn for temperatures from $10$ to $30$ $^\\circ$C. Why should it not be used for $0$ $^\\circ$C?",
   "steps": [
    "0 \\text{ is outside the range of the data}",
    "\\text{it would even give } 4 \\times 0 - 20 = -20 \\text{ ice creams}"
   ],
   "a": "\\text{extrapolation is unreliable}"
  }
 ]
});
