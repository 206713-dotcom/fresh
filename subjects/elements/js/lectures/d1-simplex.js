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
 "hook": "So today, we're going to solve linear programs that have too many variables to draw. Once you've got three or four products, there's no graph to look at. So by the end, you'll be able to use the simplex algorithm: a table that walks from corner to corner of the feasible region, improving the answer at every step. It was invented by George Dantzig in 1947, and it's been called one of the most important algorithms of the twentieth century. You'll also handle greater than constraints, with two clever extensions.",
 "ideas": [
  "So how do you get started? The simplex method needs equations, not inequalities. So add a slack variable to each less than or equal to constraint. Three x plus two y at most twenty becomes three x plus two y plus s one equals twenty. And s one has a real meaning: it's the amount of that resource left unused. It can't be negative.",
  "Now choose the pivot. Have a look at the tableau. The pivot column is the one with the most negative number in the objective row, because that variable increases the profit fastest. Then, for each row, divide the value by the entry in the pivot column, but only where that entry is positive. That's theta. The row with the smallest theta is the pivot row, because it's the constraint that runs out first.",
  "Next, the row operations. Divide the whole pivot row by the pivot, so the pivot becomes one. Then add or subtract multiples of that new row to make every other entry in the pivot column zero, including the objective row. Write down the row operations you used. Examiners give marks for them.",
  "When do you stop? When the objective row has no negative entries left, nothing can increase the profit any further, so the solution is optimal. Read each basic variable from the value column, in its own row. And every variable that isn't basic is zero. Always check your answer in the original constraints.",
  "What if you want to minimise instead? Here's the neat trick. Minimising C is the same as maximising minus C. So let P equal minus C, maximise P with the usual method, then change the sign of the answer at the end. That feels pretty reasonable: the smallest cost is the biggest negative cost.",
  "Now the harder case: greater than or equal to constraints. Here you subtract a surplus variable instead, for the amount over the minimum. But here's the problem. At the origin, the surplus would be negative, so there's no easy starting point. So we add an artificial variable as well, just to get started. X plus y at least five becomes x plus y minus s three plus t one equals five.",
  "The first way to get rid of artificial variables is the two-stage simplex method. In stage one, ignore the real objective, and maximise I, which is minus the sum of the artificial variables. If I reaches zero, every artificial variable is zero, so you've found a genuine feasible point. Then delete the artificial columns, and in stage two carry on with the real objective. If I can't reach zero, the problem has no feasible solution.",
  "The second way is the big M method. Give each artificial variable a huge penalty, M, in the objective: P equals three x plus two y, minus M t one. The simplex then works hard to drive t one to zero. But here's the trap. Before you start, rewrite the objective row without t one, by substituting from its constraint. So the objective row ends up with M in several entries. Treat M as bigger than any number when you compare them."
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
  },
  {
   "q": "Write $x + y \\ge 5$ and $2x + y \\le 12$ as equations for the simplex method.",
   "steps": [
    "x + y - s_1 + t_1 = 5 \\quad (s_1 \\text{ surplus}, t_1 \\text{ artificial})",
    "2x + y + s_2 = 12 \\quad (s_2 \\text{ slack})"
   ],
   "a": "x + y - s_1 + t_1 = 5,\\ 2x + y + s_2 = 12",
   "say": [
    "The greater than constraint needs a surplus variable taken away and an artificial variable added: x plus y minus s one plus t one equals five.",
    "The less than constraint just needs a slack variable: two x plus y plus s two equals twelve."
   ]
  },
  {
   "q": "For the constraint $x + y - s_1 + t_1 = 5$, write the stage-one objective row of the two-stage simplex method.",
   "steps": [
    "I = -t_1 \\text{ and } t_1 = 5 - x - y + s_1",
    "I = x + y - s_1 - 5",
    "I - x - y + s_1 = -5"
   ],
   "a": "I - x - y + s_1 = -5",
   "say": [
    "In stage one we maximise I, minus t one. Rearranging the constraint, t one is five minus x minus y plus s one.",
    "So I is x plus y minus s one minus five.",
    "In tableau form, that's I minus x minus y plus s one equals minus five."
   ]
  },
  {
   "q": "Maximise $P = 3x + 2y$ subject to $x + y \\ge 5$ (and other constraints), using the big-M method. Write the objective row.",
   "steps": [
    "P = 3x + 2y - Mt_1,\\quad t_1 = 5 - x - y + s_1",
    "P = (3 + M)x + (2 + M)y - Ms_1 - 5M",
    "P - (3 + M)x - (2 + M)y + Ms_1 = -5M"
   ],
   "a": "P - (3 + M)x - (2 + M)y + Ms_1 = -5M",
   "say": [
    "Subtract M times t one from the profit, and use the constraint to write t one as five minus x minus y plus s one.",
    "Substitute and collect: three plus M, times x, plus two plus M, times y, minus M s one, minus five M.",
    "So the objective row is P minus, three plus M, x, minus, two plus M, y, plus M s one, equals minus five M."
   ]
  },
  {
   "q": "How do you use the simplex method to minimise $C = x - 2y$?",
   "steps": [
    "\\text{Let } P = -C = -x + 2y \\text{ and maximise } P",
    "\\text{objective row: } P + x - 2y = 0",
    "\\text{minimum } C = -(\\text{maximum } P)"
   ],
   "a": "\\text{maximise } P = -C",
   "say": [
    "Minimising C is the same as maximising its negative, so let P be minus x plus two y.",
    "The objective row is P plus x minus two y equals zero.",
    "At the end, the minimum value of C is minus the maximum value of P."
   ]
  }
 ]
});
