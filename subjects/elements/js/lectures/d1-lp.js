/* Elements lecture: Linear programming (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-lp",
 "viz": [
  "plot",
  {
   "f": [
    "8-x",
    "12-2x",
    "(20-3x)/2"
   ],
   "x": [
    0,
    9
   ],
   "y": [
    0,
    13
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#64d2ff",
    "rgba(255,214,10,.8)"
   ],
   "region": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     4,
     4
    ],
    [
     0,
     8
    ]
   ],
   "pts": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     4,
     4,
     "optimum (4, 4)"
    ],
    [
     0,
     8
    ]
   ]
  }
 ],
 "hook": "Linear programming finds the best way to use limited resources: the most profit, the least cost. With two variables you can see the answer on a graph, at a corner of the feasible region.",
 "ideas": [
  "First define the decision variables in words, such as x is the number of chairs made. Then write the objective function to maximise or minimise, and every constraint as an inequality.",
  "Draw the line for each constraint and work out which side is allowed. The region where every constraint holds is the feasible region.",
  "The optimum always lies at a vertex of the feasible region. Slide a line of constant objective across the region, or simply evaluate the objective at every vertex.",
  "If the variables must be whole numbers, test the integer points close to the optimal vertex and inside the region, and choose the best."
 ],
 "examples": [
  {
   "q": "A firm makes $x$ chairs and $y$ tables. Each takes $1$ hour of assembly, with at most $8$ hours available; chairs take $2$ hours and tables $1$ hour of finishing, with at most $12$ hours. Profit is $3$ per chair and $2$ per table. Formulate the problem.",
   "steps": [
    "\\text{Maximise } P = 3x + 2y",
    "\\text{subject to } x + y \\le 8,\\quad 2x + y \\le 12,\\quad x, y \\ge 0"
   ],
   "a": "P = 3x + 2y"
  },
  {
   "q": "For that problem, find the optimal vertex.",
   "steps": [
    "\\text{vertices } (0, 0),\\ (6, 0),\\ (4, 4),\\ (0, 8)",
    "P = 0,\\ 18,\\ 20,\\ 16",
    "\\text{maximum } P = 20 \\text{ at } (4, 4)"
   ],
   "a": "20 \\text{ at } (4, 4)"
  },
  {
   "q": "If the optimal vertex were $(3.5, 4.2)$ and $x$ and $y$ had to be integers, what would you do?",
   "steps": [
    "\\text{Test the nearby integer points inside the region}",
    "\\text{such as } (3, 4),\\ (4, 4) \\text{ and } (3, 5) \\text{, and choose the best feasible one}"
   ],
   "a": "\\text{test nearby integer points}"
  }
 ]
});
