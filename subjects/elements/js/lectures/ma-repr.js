/* Elements lecture: Representations of data (Pearson Edexcel 9MA0, Statistics Year 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-repr",
 "viz": [
  "box",
  {
   "v": [
    12,
    20,
    26,
    33,
    45
   ],
   "ax": [
    10,
    60,
    5
   ],
   "out": [
    58
   ]
  }
 ],
 "iv": {
  "2": [
   "hist",
   {
    "h": [
     [
      0,
      10,
      0.8
     ],
     [
      10,
      15,
      2.4
     ],
     [
      15,
      20,
      3
     ],
     [
      20,
      30,
      1.2
     ],
     [
      30,
      50,
      0.3
     ]
    ],
    "ax": [
     0,
     50,
     10
    ]
   }
  ]
 },
 "hook": "Diagrams show the shape of data. This lecture draws box plots, spots outliers, reads histograms correctly, and turns diagrams into a clear comparison of two data sets.",
 "ideas": [
  "An outlier is a value that is unusually far from the rest. A common rule is more than one and a half times the interquartile range beyond a quartile, but always use the rule the question gives.",
  "A box plot shows five numbers: the smallest and largest values that are not outliers, the two quartiles and the median. Outliers are marked separately with a cross.",
  "In a histogram the area of a bar represents the frequency. The height is the frequency density, the frequency divided by the class width.",
  "To compare data sets, compare a measure of location, like the median, and a measure of spread, like the IQR, and say what each comparison means in the context."
 ],
 "examples": [
  {
   "q": "A data set has $Q_1 = 20$, median $26$ and $Q_3 = 33$. Is the value $55$ an outlier, using the $1.5 \\times$ IQR rule?",
   "steps": [
    "\\text{IQR} = 33 - 20 = 13",
    "\\text{upper limit} = 33 + 1.5 \\times 13 = 52.5",
    "55 > 52.5 \\text{, so } 55 \\text{ is an outlier}"
   ],
   "a": "\\text{yes}"
  },
  {
   "q": "In a histogram, the class $20 \\le x < 25$ has frequency $15$ and is drawn $3$ cm tall. How tall is the bar for $25 \\le x < 35$, frequency $12$?",
   "steps": [
    "\\text{f.d.} = \\tfrac{15}{5} = 3 \\text{ is drawn } 3 \\text{ cm tall: } 1 \\text{ cm per unit}",
    "\\text{f.d.} = \\tfrac{12}{10} = 1.2",
    "\\text{height} = 1.2 \\text{ cm}"
   ],
   "a": "1.2\\text{ cm}"
  },
  {
   "q": "Boys: median $54$, IQR $12$. Girls: median $61$, IQR $8$. Compare their scores.",
   "steps": [
    "\\text{The median for the girls is higher, so they scored better on average}",
    "\\text{Their IQR is smaller, so their scores were more consistent}"
   ],
   "a": "\\text{girls higher and more consistent}"
  }
 ]
});
