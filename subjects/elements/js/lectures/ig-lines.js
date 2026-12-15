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
 "hook": "So today, we're going to turn geometry into arithmetic using coordinates. And by the end, you'll be able to find the gradient, the midpoint and the length of any line segment from just two points. Here's a real situation. A map on your phone knows your position as two numbers, and the café's position as two more. Over a short distance, the straight-line gap between you comes from Pythagoras, exactly as you're about to see.",
 "ideas": [
  "How steep is a line? The gradient tells you: it's the change in y divided by the change in x, or rise over run. A line going up from left to right has a positive gradient, and a line going down has a negative one. Have a look at A, one, one, and B, four, seven, on the board. Y goes up by six while x goes up by three, so the gradient is two. Just subtract the coordinates in the same order, top and bottom.",
  "Where's the point exactly halfway between two points? It's the average of their coordinates. Add the two x values and halve, then add the two y values and halve. For A and B, that's five over two and eight over two, so the midpoint is two point five, four. As a quick check, it should sit between the two points on the board.",
  "How far apart are the two points? Draw the right-angled triangle underneath the line. The horizontal gap and the vertical gap are the two shorter sides, and the distance is the hypotenuse. So Pythagoras gives it: the square root of the x gap squared plus the y gap squared. For A and B, that's the square root of nine plus thirty six, which is about six point seven one.",
  "To draw a straight line like y equals two x minus one, make a table with three or more x values. Work out each y, plot the points, and join them with a ruler. Three points are better than two, because if one is wrong, it won't line up. Or start at the y intercept, minus one, and step out the gradient: one along, two up.",
  "What if the equation looks like three x plus two y equals six? The quickest way is to find where it crosses the axes. Put x equals zero, and two y is six, so y is three. Put y equals zero, and three x is six, so x is two. Plot nought, three, and two, nought, join them with a ruler, and extend the line across the grid."
 ],
 "examples": [
  {
   "q": "Find the gradient, the midpoint and the length of $AB$, where $A$ is $(1, 1)$ and $B$ is $(4, 7)$.",
   "steps": [
    "m = \\dfrac{7 - 1}{4 - 1} = 2",
    "\\text{midpoint} = \\left(\\dfrac{1 + 4}{2}, \\dfrac{1 + 7}{2}\\right) = (2.5, 4)",
    "\\text{length} = \\sqrt{3^2 + 6^2} = \\sqrt{45} = 6.71"
   ],
   "a": "m = 2,\\ (2.5, 4),\\ 6.71"
  },
  {
   "q": "$P$ is $(-2, 5)$ and $Q$ is $(4, -1)$. Find the gradient of $PQ$.",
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
  },
  {
   "q": "Find where the line $5x + 4y = 20$ crosses the axes.",
   "steps": [
    "x = 0:\\ \\ 4y = 20,\\ \\ y = 5",
    "y = 0:\\ \\ 5x = 20,\\ \\ x = 4"
   ],
   "a": "(0, 5) \\text{ and } (4, 0)",
   "say": [
    "On the y axis, x is zero, so four y is twenty and y is five.",
    "On the x axis, y is zero, so five x is twenty and x is four."
   ]
  }
 ]
});
