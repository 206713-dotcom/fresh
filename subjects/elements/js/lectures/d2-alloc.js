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
 "hook": "Allocating workers to tasks, one each, at the least total cost is a matching problem. The Hungarian algorithm solves it by reducing the cost table until a set of zeros shows the best allocation.",
 "ideas": [
  "Subtract the smallest entry in each row from every entry in that row, then do the same for each column. The best allocation is unchanged, but now there are zeros to work with.",
  "Cover all the zeros with as few horizontal and vertical lines as possible. If the number of lines equals the size of the table, an allocation using only zeros exists.",
  "If not, find the smallest uncovered number. Subtract it from every uncovered entry and add it to every entry covered twice, then cover the zeros again.",
  "To maximise instead, subtract every entry from the largest entry first. If the table is not square, add a dummy row or column of zeros."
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
  }
 ]
});
