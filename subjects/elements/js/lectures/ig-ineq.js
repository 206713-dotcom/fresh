/* Elements lecture: Inequalities (Cambridge IGCSE 0580, E2.6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-ineq",
 "viz": [
  "line",
  {
   "a": -5,
   "b": 5,
   "seg": [
    -3,
    2,
    false,
    true
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "2x+1"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -4,
     6
    ],
    "sx": 1,
    "sy": 1,
    "shade": [
     0,
     -3,
     3
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "2x"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -1,
     7
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     3
    ],
    "hl": [
     1
    ],
    "region": [
     [
      0.5,
      1
     ],
     [
      3,
      1
     ],
     [
      3,
      6
     ]
    ],
    "pts": [
     [
      2,
      2,
      "(2, 2)"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to work with inequalities, which describe a whole range of answers instead of just one. And by the end, you'll be able to solve them, show them on a number line, and describe regions on a graph. Think about a ride at a theme park with a sign saying you must be at least one point two metres tall. That isn't one height. It's every height from one point two metres upwards, and that's exactly what an inequality captures.",
 "ideas": [
  "So how is solving an inequality different from solving an equation? It's almost the same, with one exception. If you multiply or divide both sides by a negative number, the inequality sign turns round. Why? Think about two and three. Two is less than three, but minus two is greater than minus three. So minus two x less than six becomes x greater than minus three.",
  "Some inequalities have three parts, like minus three is at most three x minus two, which is less than seven. Don't split it up. Do the same thing to all three parts at once. Add two everywhere, to get minus one, three x, and nine. Then divide everything by three. So x is at least minus one third, and less than three.",
  "Have a look at the number line on the board. A filled circle means the end value is included, for less than or equal to, and greater than or equal to. An open circle means it isn't included, for strict inequalities. Then draw a line along all the values that work. The board shows x greater than minus three but at most two, so there's an open circle at minus three and a filled one at two.",
  "On a graph, each boundary is a straight line. Draw it solid if the boundary is included, and broken if it isn't. Now here's the convention to remember. Unless the question tells you otherwise, shade the region you don't want, so the region you do want is left clear. To decide which side is which, test a point, like the origin, in the inequality.",
  "Sometimes the question goes the other way: here's a region, so write down its inequalities. First find the equation of each boundary line. Then pick a point clearly inside the region and test it, to choose the right sign for each one. For a triangle bounded by y equals two x, x equals three and y equals one, the point two, two is inside. So the region is y at most two x, x at most three, and y at least one, as long as the lines are solid.",
  "When a question asks for integers, list every whole number in the range. Check carefully which ends are included. For minus two less than x, at most three, minus two isn't included but three is. So the integers are minus one, zero, one, two and three. Don't forget zero, and don't forget the negative ones."
 ],
 "examples": [
  {
   "q": "Solve $5 - 2x < 11$.",
   "steps": [
    "-2x < 6",
    "\\text{Divide by } -2 \\text{ and reverse the sign}",
    "x > -3"
   ],
   "a": "x > -3"
  },
  {
   "q": "Find the integers $n$ with $-7 \\le 3n - 1 < 8$.",
   "steps": [
    "-6 \\le 3n < 9",
    "-2 \\le n < 3",
    "n = -2, -1, 0, 1, 2"
   ],
   "a": "-2, -1, 0, 1, 2"
  },
  {
   "q": "Show $-1 < x \\le 4$ on a number line.",
   "steps": [
    "\\text{At } -1 \\text{, an open circle: } -1 \\text{ is not included}",
    "\\text{At } 4 \\text{, a filled circle: } 4 \\text{ is included}",
    "\\text{Join the two circles with a line}"
   ],
   "a": "-1 < x \\le 4"
  },
  {
   "q": "Solve $-5 < 2x + 1 \\le 9$.",
   "steps": [
    "-5 - 1 < 2x \\le 9 - 1",
    "-6 < 2x \\le 8",
    "-3 < x \\le 4"
   ],
   "a": "-3 < x \\le 4",
   "say": [
    "Take one from all three parts.",
    "That leaves minus six, two x, and eight.",
    "Divide all three parts by two: x is more than minus three and at most four."
   ]
  },
  {
   "q": "A region is bounded by the solid lines $x = 1$, $y = 2$ and $x + y = 6$, and contains the point $(2, 3)$. Write down the three inequalities that define it.",
   "steps": [
    "x = 2 > 1:\\ \\ x \\ge 1",
    "y = 3 > 2:\\ \\ y \\ge 2",
    "x + y = 5 < 6:\\ \\ x + y \\le 6"
   ],
   "a": "x \\ge 1,\\ \\ y \\ge 2,\\ \\ x + y \\le 6",
   "say": [
    "At the point two, three, x is two, which is more than one, so the region is x at least one.",
    "y is three, more than two, so y is at least two.",
    "x plus y is five, less than six, so x plus y is at most six. The lines are solid, so each sign includes the boundary."
   ]
  }
 ]
});
