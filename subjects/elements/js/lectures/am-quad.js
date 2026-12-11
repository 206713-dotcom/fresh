/* Elements lecture: am-quad (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-quad",
 "viz": [
  "plot",
  {
   "f": [
    "x^2-x-6"
   ],
   "x": [
    -4,
    5
   ],
   "y": [
    -8,
    10
   ],
   "sx": 1,
   "sy": 2,
   "pts": [
    [
     -2,
     0,
     "−2"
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
  "0": [
   "plot",
   {
    "f": [
     "2*(x-3)^2-13"
    ],
    "x": [
     -1,
     7
    ],
    "y": [
     -14,
     10
    ],
    "sx": 1,
    "sy": 2,
    "pts": [
     [
      3,
      -13,
      "(3, −13)"
     ]
    ]
   }
  ]
 },
 "hook": "Every quadratic graph is the same U shape, moved and stretched. Completing the square tells you exactly where it has been moved to, and that one fact answers questions about its lowest point, its range, and its inequalities.",
 "ideas": [
  "Completing the square rewrites a quadratic as a times x plus p, all squared, plus q. For two x squared minus twelve x plus five, take out the two, halve the minus six to get minus three, and you reach two times x minus three squared, minus thirteen.",
  "In that form you can read the turning point straight off: x plus p squared is never negative, so the vertex is at minus p, q. It is a minimum when a is positive and a maximum when a is negative.",
  "To solve a quadratic inequality, never work blind. Find the roots, sketch the U, and read the answer from the picture. For x squared minus x minus six greater than zero, the roots are minus two and three, and the curve is above the axis outside them.",
  "When the inequality asks where the curve is below the axis, the answer is the single interval between the roots, minus two up to three, including the ends when the sign is less than or equal to."
 ]
});
