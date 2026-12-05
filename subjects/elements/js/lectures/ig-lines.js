/* Elements lecture: Coordinates, gradient, length and midpoint (Cambridge IGCSE 0580, E3.1–E3.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-lines",
 "viz": [
  "plot",
  {
   "f": [
    "2x-1"
   ],
   "x": [
    -1,
    6
   ],
   "y": [
    -2,
    9
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     1,
     1,
     "A(1, 1)"
    ],
    [
     4,
     7,
     "B(4, 7)"
    ],
    [
     2.5,
     4,
     "M"
    ]
   ]
  }
 ],
 "hook": "Coordinates turn geometry into arithmetic. With two points you can find the steepness of the line between them, the point halfway along, and the distance from one to the other.",
 "ideas": [
  "The gradient is rise over run: the change in y divided by the change in x. A line going up from left to right has a positive gradient; going down, a negative one.",
  "The midpoint is the average of the coordinates: add the two x values and halve, then add the two y values and halve.",
  "The distance between two points comes from Pythagoras. The horizontal and vertical gaps are the two shorter sides of a right-angled triangle, and the distance is the hypotenuse.",
  "To draw a straight line, make a table of three or more values and join the points with a ruler. Or plot the y intercept and step out the gradient from there."
 ],
 "examples": [
  {
   "q": "Find the gradient, the midpoint and the length of $AB$, where $A(1, 1)$ and $B(4, 7)$.",
   "steps": [
    "m = \\dfrac{7 - 1}{4 - 1} = 2",
    "\\text{midpoint} = \\left(\\dfrac{1 + 4}{2}, \\dfrac{1 + 7}{2}\\right) = (2.5, 4)",
    "\\text{length} = \\sqrt{3^2 + 6^2} = \\sqrt{45} = 6.71"
   ],
   "a": "m = 2,\\ (2.5, 4),\\ 6.71"
  },
  {
   "q": "$P(-2, 5)$ and $Q(4, -1)$. Find the gradient of $PQ$.",
   "steps": [
    "m = \\dfrac{-1 - 5}{4 - (-2)}",
    "= \\dfrac{-6}{6} = -1"
   ],
   "a": "-1"
  },
  {
   "q": "Complete a table of values for $y = 2x - 1$ from $x = -1$ to $x = 3$.",
   "steps": [
    "x: \\ -1,\\ 0,\\ 1,\\ 2,\\ 3",
    "y: \\ -3,\\ -1,\\ 1,\\ 3,\\ 5",
    "\\text{Plot the points and join them with a ruler}"
   ],
   "a": "(-1, -3) \\text{ to } (3, 5)"
  }
 ]
});
