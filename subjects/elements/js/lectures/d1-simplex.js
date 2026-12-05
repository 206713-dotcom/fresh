/* Elements lecture: The simplex algorithm (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-simplex",
 "viz": [
  "table",
  {
   "h": [
    "basic",
    "x",
    "y",
    "s",
    "t",
    "value"
   ],
   "r": [
    [
     "s",
     "1",
     "1",
     "1",
     "0",
     "8"
    ],
    [
     "t",
     "2",
     "1",
     "0",
     "1",
     "12"
    ],
    [
     "P",
     "−3",
     "−2",
     "0",
     "0",
     "0"
    ]
   ],
   "side": true,
   "hl": [
    [
     1,
     1
    ]
   ]
  }
 ],
 "hook": "With more than two variables you cannot draw the feasible region, so the simplex algorithm walks from vertex to vertex in a table, improving the objective at every step until it can improve no further.",
 "ideas": [
  "Add a slack variable to each less-than-or-equal constraint to turn it into an equation. The slack is the unused amount of that resource.",
  "Choose the pivot column with the most negative number in the objective row. Then divide each value by the positive entry in that column, and pick the row with the smallest ratio, theta.",
  "Divide the pivot row by the pivot, then use row operations to make every other entry in the pivot column zero.",
  "Repeat until the objective row has no negative entries. Then the solution is optimal: read the basic variables from the value column.",
  "Greater-than-or-equal constraints need surplus variables and artificial variables, handled by the two-stage simplex method or the big M method."
 ],
 "examples": [
  {
   "q": "Set up the initial tableau for: maximise $P = 3x + 2y$ subject to $x + y \\le 8$ and $2x + y \\le 12$.",
   "steps": [
    "x + y + s = 8,\\quad 2x + y + t = 12",
    "P - 3x - 2y = 0",
    "\\text{basic variables } s = 8,\\ t = 12,\\ P = 0"
   ],
   "a": "\\text{the initial tableau}"
  },
  {
   "q": "Choose the pivot for the first iteration.",
   "steps": [
    "\\text{most negative in the objective row: } -3 \\text{, the } x \\text{ column}",
    "\\theta = \\tfrac81 = 8,\\quad \\tfrac{12}{2} = 6",
    "\\text{pivot: the } 2 \\text{ in the } t \\text{ row}"
   ],
   "a": "\\text{the } 2 \\text{ in the } t \\text{ row}"
  },
  {
   "q": "After the first iteration, what are $x$ and $P$?",
   "steps": [
    "\\text{Divide the } t \\text{ row by } 2: \\ x + \\tfrac12y + \\tfrac12t = 6",
    "P = 3 \\times 6 = 18"
   ],
   "a": "x = 6,\\ P = 18"
  }
 ]
});
