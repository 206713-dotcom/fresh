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
  "2": [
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
  ]
 },
 "hook": "An inequality describes a whole range of values rather than one answer. This lecture solves inequalities, draws them on number lines and graphs, and lists the whole numbers that fit.",
 "ideas": [
  "Solve an inequality just like an equation, with one exception. If you multiply or divide both sides by a negative number, the inequality sign turns round.",
  "On a number line, a filled circle means the end value is included, for less than or equal to, and greater than or equal to. An open circle means it is not included.",
  "On a graph, each boundary is a line. Draw it solid if the boundary is included and broken if it is not, then shade the region the question asks for.",
  "When a question asks for integers, list every whole number in the range, checking carefully which ends are included."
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
  }
 ]
});
