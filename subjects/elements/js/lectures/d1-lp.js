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
 "hook": "So today, we're going to find the best way to use limited resources. A firm has only so many hours of labour and so much material. How many of each product should it make for the biggest profit? And by the end, you'll be able to write a problem like that as a linear program, draw it, and find the best answer on a graph. Linear programming was developed in the 1940s, when George Dantzig worked on planning problems for the US Air Force, and it's still used everywhere, from airlines to farms.",
 "ideas": [
  "So where do you start? Define the decision variables in words, and be precise: x is the number of chairs made each day, not just chairs. Then write the objective function, the thing to maximise or minimise, like profit equals three x plus two y. Then write every constraint as an inequality. And don't forget the non-negativity constraints: x and y can't be negative.",
  "Turning words into inequalities is where most marks are lost. At least means greater than or equal to. At most, or no more than, means less than or equal to. And here's the tricky one. At least twice as many chairs as tables means x is at least two y. A quick check: try x equals ten and y equals five. Ten chairs is twice five tables, so it should just work, and it does.",
  "Now draw it. Draw the line for each constraint, then work out which side is allowed, by testing a point like the origin. The feasible region is where every constraint holds at once. Have a look at the graph: it's the shaded shape with straight edges. Always label it R, and read the question to see whether you shade the region you want or the parts you don't.",
  "So where's the best point? Here's the key result: the optimum is always at a vertex of the feasible region. There are two methods. For the objective line method, draw a line of constant profit and slide it parallel across the region. For a maximum, the last point it touches wins. For a minimum, the first. For the vertex method, find every vertex, solving simultaneous equations where lines cross, and test the objective at each one.",
  "But what if you can't make half a chair? If the variables must be whole numbers, the optimal vertex might not be allowed. So test the integer points close to the optimal vertex that lie inside the feasible region. Check each one against every constraint, then choose the best. And here's the surprising part: the best integer point isn't always the one nearest to the vertex."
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
  },
  {
   "q": "A firm makes $x$ chairs and $y$ tables. It must make at least twice as many chairs as tables, and at least $3$ tables. Write these as constraints.",
   "steps": [
    "\\text{at least twice as many chairs as tables: } x \\ge 2y",
    "\\text{at least } 3 \\text{ tables: } y \\ge 3"
   ],
   "a": "x \\ge 2y,\\ y \\ge 3",
   "say": [
    "The number of chairs has to be at least two times the number of tables, so x is greater than or equal to two y.",
    "At least three tables means y is greater than or equal to three."
   ]
  }
 ]
});
