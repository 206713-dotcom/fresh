/* Elements lecture: Graphs and transformations (Pearson Edexcel 9MA0, Pure Year 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-graphs",
 "viz": [
  "plot",
  {
   "f": [
    "(x+2)*(x-1)*(x-3)"
   ],
   "x": [
    -3,
    4
   ],
   "y": [
    -12,
    12
   ],
   "sx": 1,
   "sy": 4,
   "pts": [
    [
     -2,
     0,
     "−2"
    ],
    [
     1,
     0,
     "1"
    ],
    [
     3,
     0,
     "3"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1/x",
     "1/x^2"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -4,
     4
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "x^2",
     "(x+2)^2",
     "x^2+2"
    ],
    "x": [
     -4,
     3
    ],
    "y": [
     -1,
     8
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "sin(x)",
     "2*sin(x)",
     "sin(2*x)"
    ],
    "x": [
     -4,
     4
    ],
    "y": [
     -2.5,
     2.5
    ],
    "sx": 1,
    "sy": 1
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "e^x",
     "-e^x",
     "e^(-x)"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -5,
     5
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "Knowing the shape of a graph is half of solving a problem about it. This lecture sketches cubics, quartics and reciprocal graphs, then moves, stretches and flips them with a few simple rules.",
 "ideas": [
  "A cubic in factorised form crosses the x axis at each root. A repeated root means the graph touches the axis and turns back. The sign of the x cubed term tells you which way it starts.",
  "The graphs of k over x and k over x squared never touch the axes. Those axes are asymptotes: lines the curve gets closer and closer to without reaching.",
  "Adding outside the function moves the graph up. Changing the input to x plus a moves it left by a, which feels backwards, so check with one point.",
  "Multiplying the function by a stretches it vertically by a. Replacing x with a x squashes it horizontally, by a factor of one over a.",
  "A minus sign outside reflects the graph in the x axis; a minus sign on the x inside reflects it in the y axis."
 ],
 "examples": [
  {
   "q": "Sketch $y = x(x - 2)^2$, showing where it meets the axes.",
   "steps": [
    "\\text{Roots } x = 0 \\text{ and } x = 2 \\text{ (repeated)}",
    "\\text{It crosses the axis at } 0 \\text{ and touches it at } 2",
    "\\text{A positive cubic: low on the left, high on the right}"
   ],
   "a": "(0, 0) \\text{ and } (2, 0)"
  },
  {
   "q": "The curve $y = f(x)$ has a maximum at $(2, 5)$. Find the maximum of $y = f(x - 3)$ and of $y = 2f(x)$.",
   "steps": [
    "f(x - 3): \\text{ right by } 3 \\to (5, 5)",
    "2f(x): \\text{ vertical stretch by } 2 \\to (2, 10)"
   ],
   "a": "(5, 5) \\text{ and } (2, 10)"
  },
  {
   "q": "Describe the transformation that maps $y = x^2$ onto $y = (x + 1)^2 - 4$.",
   "steps": [
    "\\text{Left by } 1",
    "\\text{Down by } 4",
    "\\text{A translation by } \\begin{pmatrix} -1 \\\\ -4 \\end{pmatrix}"
   ],
   "a": "\\text{translation by } \\begin{pmatrix} -1 \\\\ -4 \\end{pmatrix}"
  }
 ]
});
