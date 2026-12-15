/* Elements lecture: Allocation problems (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-alloc",
 "viz": [
  "table",
  {
   "h": [
    "",
    "task 1",
    "task 2",
    "task 3"
   ],
   "r": [
    [
     "A",
     "9",
     "6",
     "8"
    ],
    [
     "B",
     "4",
     "7",
     "5"
    ],
    [
     "C",
     "6",
     "3",
     "9"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     3
    ],
    [
     1,
     1
    ],
    [
     2,
     2
    ]
   ]
  }
 ],
 "hook": "So today, we're going to give each person exactly one job, so that the total cost, or the total time, is as small as possible. Think of a manager deciding which of four runners should swim, cycle, run or kayak in a relay. And by the end, you'll be able to solve problems like that with the Hungarian algorithm, even when you want the biggest profit, or some pairings aren't allowed. It's called Hungarian because Harold Kuhn based it, in 1955, on the work of two Hungarian mathematicians, Konig and Egervary.",
 "ideas": [
  "So how does it start? Reduce the rows first. Find the smallest entry in each row, and subtract it from every entry in that row. Then do the same for each column. Why doesn't this change the answer? Taking the same amount off a whole row lowers every allocation by the same amount, so the best one stays the best. And now there are zeros to work with.",
  "Next, cover all the zeros with as few straight lines as possible, horizontal or vertical. Have a look at the table. If the number of lines equals the size of the table, say three lines for a three by three, then there's an allocation using only zeros, and it's optimal. If you need fewer lines, you're not there yet.",
  "So what do you do then? Find the smallest number that isn't covered by any line. Subtract it from every uncovered entry, and add it to every entry that's covered twice, where two lines cross. Entries covered once stay the same. Then cover the zeros again, and repeat until the lines match the size of the table.",
  "What if there are four workers but only three tasks? The table has to be square, so add a dummy column, a pretend task. Fill it with equal numbers, usually zeros. Whoever ends up with the dummy task simply doesn't get a real one. Questions often ask you to say what that means in context.",
  "Now the twist: what if the numbers are profits, and you want the biggest total? The algorithm only minimises. So subtract every entry from the largest entry in the original table. Big profits become small numbers, and you minimise those as usual. But here's the trap: when you add up the answer, use the original profits, not the reduced numbers.",
  "Sometimes the data are incomplete. Maybe one worker can't do one task at all. Then put a very large number in that cell, much bigger than anything else. The algorithm will never choose it. That feels pretty reasonable: an enormous cost is the same as not allowed.",
  "Finally, you can write an allocation problem as a linear program. Let x i j be one if worker i does task j, and zero if not. Minimise the total cost, the sum of each cost times its x i j. Each worker does exactly one task, so each row of x's adds up to one. And each task is done by exactly one worker, so each column adds up to one too."
 ],
 "examples": [
  {
   "q": "Reduce the cost matrix with rows $(9, 6, 8)$, $(4, 7, 5)$ and $(6, 3, 9)$.",
   "steps": [
    "\\text{rows minus } 6,\\ 4,\\ 3: \\ (3, 0, 2),\\ (0, 3, 1),\\ (3, 0, 6)",
    "\\text{column 3 minus } 1: \\ (3, 0, 1),\\ (0, 3, 0),\\ (3, 0, 5)"
   ],
   "a": "(3, 0, 1),\\ (0, 3, 0),\\ (3, 0, 5)"
  },
  {
   "q": "The zeros in that reduced matrix can be covered by $2$ lines. Can an allocation be made yet?",
   "steps": [
    "\\text{A } 3 \\times 3 \\text{ problem needs } 3 \\text{ lines}",
    "\\text{Not yet: adjust the matrix by the smallest uncovered value}"
   ],
   "a": "\\text{no}"
  },
  {
   "q": "Complete the allocation and find the minimum cost.",
   "steps": [
    "\\text{smallest uncovered value } 1: \\ (2, 0, 0),\\ (0, 4, 0),\\ (2, 0, 4)",
    "C \\to 2,\\quad A \\to 3,\\quad B \\to 1",
    "\\text{cost} = 8 + 4 + 3 = 15"
   ],
   "a": "15"
  },
  {
   "q": "Workers $A$ and $B$ earn profits of $5$ and $8$ ($A$ on tasks $1$ and $2$) and $7$ and $6$ ($B$ on tasks $1$ and $2$). Find the allocation that maximises the profit.",
   "steps": [
    "\\text{largest entry } 8: \\ (8 - 5,\\ 8 - 8) = (3, 0),\\quad (8 - 7,\\ 8 - 6) = (1, 2)",
    "\\text{reduce rows: } (3, 0),\\ (0, 1)",
    "A \\to 2,\\quad B \\to 1:\\ \\text{profit} = 8 + 7 = 15"
   ],
   "a": "A \\to 2,\\ B \\to 1,\\ 15",
   "say": [
    "Subtract every profit from the largest, eight. Row A becomes three and nought, and row B becomes one and two.",
    "Reduce the rows: row B loses one, giving nought and one.",
    "The zeros give A to task two and B to task one. Add the original profits: eight plus seven, which is fifteen."
   ]
  },
  {
   "q": "Write a $3 \\times 3$ allocation problem with costs $c_{ij}$ as a linear programming problem.",
   "steps": [
    "x_{ij} = 1 \\text{ if worker } i \\text{ does task } j \\text{, otherwise } 0",
    "\\text{Minimise } C = \\sum_{i=1}^{3}\\sum_{j=1}^{3} c_{ij}x_{ij}",
    "\\sum_{j} x_{ij} = 1 \\text{ for each } i,\\quad \\sum_{i} x_{ij} = 1 \\text{ for each } j"
   ],
   "a": "\\text{minimise } \\sum c_{ij}x_{ij}",
   "say": [
    "Each variable is one if that worker does that task, and zero otherwise.",
    "The objective is to minimise the total cost: every cost times its variable, added up.",
    "Each worker does exactly one task, and each task gets exactly one worker, so every row and every column of variables adds up to one."
   ]
  }
 ]
});
