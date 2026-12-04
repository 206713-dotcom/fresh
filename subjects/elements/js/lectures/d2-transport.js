/* Elements lecture: Transportation problems (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-transport",
 "viz": [
  "table",
  {
   "h": [
    "",
    "P",
    "Q",
    "R",
    "supply"
   ],
   "r": [
    [
     "X",
     "25",
     "5",
     "",
     "30"
    ],
    [
     "Y",
     "",
     "15",
     "5",
     "20"
    ],
    [
     "Z",
     "",
     "",
     "25",
     "25"
    ],
    [
     "demand",
     "25",
     "20",
     "30",
     "75"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     1
    ],
    [
     0,
     2
    ],
    [
     1,
     2
    ],
    [
     1,
     3
    ],
    [
     2,
     3
    ]
   ]
  }
 ],
 "hook": "Goods must travel from factories to shops at the least total cost. The transportation algorithm starts with any sensible plan and improves it step by step until no cheaper plan exists.",
 "ideas": [
  "Total supply must equal total demand. If it does not, add a dummy source or destination with zero costs to take up the difference.",
  "The north-west corner method gives a first solution: fill the top-left cell as fully as possible, then move right or down. A non-degenerate solution uses exactly m plus n minus one cells.",
  "For each used cell, the cost equals a row shadow cost plus a column shadow cost. Then for each empty cell, the improvement index is its cost minus its two shadow costs.",
  "A negative index means using that cell would reduce the cost. Bring it in round a stepping-stone cycle, moving as much as possible, and repeat until no index is negative."
 ],
 "examples": [
  {
   "q": "Use the north-west corner method with supplies $X\\,30$, $Y\\,20$, $Z\\,25$ and demands $P\\,25$, $Q\\,20$, $R\\,30$.",
   "steps": [
    "XP = 25,\\quad XQ = 5",
    "YQ = 15,\\quad YR = 5",
    "ZR = 25: \\ 5 \\text{ cells} = m + n - 1"
   ],
   "a": "5\\text{ cells used}"
  },
  {
   "q": "Total supply is $75$ and total demand is $70$. What must you do before starting?",
   "steps": [
    "\\text{The problem is unbalanced}",
    "\\text{Add a dummy destination with demand } 5 \\text{ and zero costs}"
   ],
   "a": "\\text{add a dummy}"
  },
  {
   "q": "Find the improvement index of the empty cell $ZP$, with cost $9$, given shadow costs $R_Z = -1$ and $K_P = 5$.",
   "steps": [
    "I_{ZP} = C_{ZP} - R_Z - K_P",
    "= 9 - (-1) - 5 = 5",
    "\\text{Positive, so using } ZP \\text{ would not reduce the cost}"
   ],
   "a": "5"
  }
 ]
});
