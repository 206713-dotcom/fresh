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
  "2": [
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
  "5": [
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
  "6": [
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
  "7": [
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
 "hook": "So today, we're going to sketch curves fast, without plotting a single table of values. We'll do cubics, quartics and reciprocal graphs, and then move them around. And by the end, you'll be able to look at y equals f of x plus two, and know exactly where the graph goes, and why it's the opposite way to what you'd guess. Have a look at this cubic. It crosses the axis at minus two, one and three, and you can read every one of those from its factors. So let's see how.",
 "ideas": [
  "So how do you sketch a cubic from its factors? Well, each bracket gives a root: x minus a is zero when x is a. So y equals x plus two, times x minus one, times x minus three crosses at minus two, one and three. If the x cubed term is positive, the curve starts low on the left and ends high on the right. And if a factor is squared, that root is repeated, and the curve just touches the axis there and turns back.",
  "Quartics work the same way, with one more factor. With a positive x to the four term, both ends of the graph point upwards. Take y equals x squared, times two x minus one, all squared. Both roots are repeated, so it touches the axis at nought and at a half, and never goes below. That feels pretty reasonable: it's a square times a square, so it can't be negative.",
  "Now the reciprocal graphs, y equals k over x and y equals k over x squared. Have a look at the board. Neither one ever touches the axes: those are the asymptotes, x equals zero and y equals zero. But here's the difference. k over x has two branches in opposite corners, while k over x squared stays on one side, because x squared is never negative.",
  "Why do we care where two graphs cross? Because at a crossing point, both y-values are the same, so f of x equals g of x. That means you can solve a hard equation just by counting crossings on a sketch. If the curves meet three times, the equation has three real solutions. And you don't need to find them to know how many there are.",
  "What does proportional mean on a graph? Well, y proportional to x means y equals k x, so it's a straight line through the origin, and k is the gradient. Double x, and y doubles. Inversely proportional is y equals k over x, the reciprocal graph: double x, and y halves. Use one pair of values to find k, then the equation does the rest.",
  "Now let's move graphs. Adding a outside the function, f of x plus a, moves the graph up by a. That feels pretty reasonable. But here's the surprising part. f of x plus a, with the a inside the bracket, moves the graph left by a, not right. Why? Because the new graph reaches the old value a units sooner. Have a look at x squared and x plus two, all squared: the new one sits two to the left.",
  "Stretches work the same way. a times f of x multiplies every y-value by a, so it's a vertical stretch by scale factor a. But f of a x is inside again, so it does the opposite of what you'd expect: it's a horizontal stretch by scale factor one over a. On the board, two sine x is twice as tall, while sine two x is squashed to half the width. That feels backwards at first, but think of it this way: sine two x gets to each value twice as fast.",
  "And reflections. Minus f of x flips every y-value, so the graph reflects in the x-axis. f of minus x flips every x-value, so it reflects in the y-axis. Have a look at e to the x and its two reflections. When you combine transformations, do them one at a time and track what happens to a key point, like a maximum or an asymptote."
 ],
 "examples": [
  {
   "q": "Sketch $y = x(x - 2)^2$, showing where it meets the axes.",
   "steps": [
    "\\text{Roots } x = 0 \\text{ and } x = 2 \\text{ (repeated)}",
    "\\text{It crosses the axis at } 0 \\text{ and touches it at } 2",
    "\\text{A positive cubic: low on the left, high on the right}"
   ],
   "a": "(0, 0) \\text{ and } (2, 0)",
   "say": [
    "The factors give roots at nought, and at two, which is repeated.",
    "So it crosses the axis at nought, and touches it at two.",
    "It's a positive cubic, so it comes up from the bottom left and goes off to the top right."
   ]
  },
  {
   "q": "The curve $y = f(x)$ has a maximum at $(2, 5)$. Find the maximum of $y = f(x - 3)$ and of $y = 2\\,f(x)$.",
   "steps": [
    "f(x - 3): \\text{ right by } 3 \\to (5, 5)",
    "2f(x): \\text{ vertical stretch by } 2 \\to (2, 10)"
   ],
   "a": "(5, 5) \\text{ and } (2, 10)",
   "say": [
    "f of x minus three is a horizontal translation, three to the right, so the maximum moves to five, five.",
    "Two f of x stretches vertically by two, so the maximum moves to two, ten."
   ]
  },
  {
   "q": "Describe the transformation that maps $y = x^2$ onto $y = (x + 1)^2 - 4$.",
   "steps": [
    "\\text{Left by } 1",
    "\\text{Down by } 4",
    "\\text{A translation by } \\begin{pmatrix} -1 \\\\ -4 \\end{pmatrix}"
   ],
   "a": "\\text{translation by } \\begin{pmatrix} -1 \\\\ -4 \\end{pmatrix}",
   "say": [
    "The plus one is inside the bracket, so the graph moves left by one.",
    "The minus four is outside, so it moves down by four.",
    "Together that's one translation, by the vector minus one, minus four."
   ]
  },
  {
   "q": "Sketch $y = x^2 \\times (2x - 1)^2$, showing where it meets the axes.",
   "steps": [
    "\\text{Roots } x = 0 \\text{ and } x = \\tfrac12, \\text{ both repeated}",
    "\\text{The } x^4 \\text{ term is } 4x^4 > 0: \\text{ both ends go up}",
    "\\text{It touches the axis at } (0, 0) \\text{ and } \\left(\\tfrac12, 0\\right) \\text{ and never goes below it}"
   ],
   "a": "(0, 0) \\text{ and } \\left(\\tfrac12, 0\\right)",
   "say": [
    "Each factor is squared, so both roots, nought and a half, are repeated.",
    "Multiply out the leading terms: x squared times four x squared is four x to the four, which is positive, so both ends point up.",
    "So it touches the axis at nought and at a half, and stays above it everywhere else."
   ]
  },
  {
   "q": "Sketch $y = \\dfrac{2}{x + 3} + 1$, giving its asymptotes and where it meets the axes.",
   "steps": [
    "y = \\tfrac2x \\text{ moved left } 3 \\text{ and up } 1",
    "\\text{Asymptotes } x = -3 \\text{ and } y = 1",
    "x = 0: \\ y = \\tfrac23 + 1 = \\tfrac53; \\quad y = 0: \\ \\tfrac{2}{x + 3} = -1 \\Rightarrow x = -5"
   ],
   "a": "x = -3,\\ y = 1;\\ \\left(0, \\tfrac53\\right),\\ (-5, 0)",
   "say": [
    "Start with two over x: the plus three inside moves it left three, and the plus one outside moves it up one.",
    "So the asymptotes move too: x equals minus three, and y equals one.",
    "Put x equals nought to get the y-intercept, five thirds, and put y equals nought to find it crosses the x-axis at minus five."
   ]
  },
  {
   "q": "By sketching $y = x(x - 3)$ and $y = \\dfrac{2}{x}$, find the number of real solutions of $x^2 \\times (x - 3) = 2$.",
   "steps": [
    "x(x - 3) = \\tfrac2x \\iff x^2(x - 3) = 2",
    "x < 0: \\ x(x - 3) > 0 \\text{ but } \\tfrac2x < 0, \\text{ so no crossing}",
    "x > 0: \\ \\text{they cross once, for } x > 3"
   ],
   "a": "1",
   "say": [
    "Multiply the crossing condition by x, and it's exactly our equation, so we count crossings.",
    "For negative x, the parabola is above the axis and two over x is below it, so they can't meet.",
    "For positive x, the parabola climbs from below the axis after three and meets the reciprocal curve once, so there's one real solution."
   ]
  },
  {
   "q": "$y$ is inversely proportional to $x$, and $y = 6$ when $x = 2$. Find $y$ when $x = 3$.",
   "steps": [
    "y = \\tfrac kx: \\ 6 = \\tfrac k2 \\Rightarrow k = 12",
    "y = \\tfrac{12}{x}",
    "x = 3: \\ y = 4"
   ],
   "a": "4",
   "say": [
    "Inversely proportional means y equals k over x, and the pair six and two gives k equals twelve.",
    "So the equation is y equals twelve over x.",
    "When x is three, y is four."
   ]
  }
 ]
});
