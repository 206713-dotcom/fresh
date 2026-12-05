/* Elements lecture: Dynamic programming (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-dp",
 "viz": [
  "net",
  {
   "n": [
    [
     0.02,
     0.5,
     "S"
    ],
    [
     0.33,
     0.1,
     "A"
    ],
    [
     0.33,
     0.9,
     "B"
    ],
    [
     0.68,
     0.22,
     "C"
    ],
    [
     0.68,
     0.78,
     "D"
    ],
    [
     0.98,
     0.5,
     "T"
    ]
   ],
   "e": [
    [
     0,
     1,
     5
    ],
    [
     0,
     2,
     3
    ],
    [
     1,
     3,
     4
    ],
    [
     1,
     4,
     6
    ],
    [
     2,
     3,
     7
    ],
    [
     2,
     4,
     5
    ],
    [
     3,
     5,
     3
    ],
    [
     4,
     5,
     5
    ]
   ],
   "dir": true,
   "hl": [
    0,
    2,
    6
   ]
  }
 ],
 "hook": "Dynamic programming solves a big decision by breaking it into stages and working backwards. Its power comes from one simple principle: the best route never contains a bad section.",
 "ideas": [
  "Bellman’s principle of optimality: any part of an optimal route is itself optimal. So the best way on from each state can be worked out once and reused.",
  "Start at the end and work back, stage by stage. For each state, record the best value you can get from there to the end, and the action that achieves it.",
  "Not every problem is a shortest route. Minimax minimises the largest arc used, and maximin maximises the smallest, useful for bottlenecks and capacities.",
  "Lay out the working as a table with columns for stage, state, action, value and the best value, so that the route can be read off at the end."
 ],
 "examples": [
  {
   "q": "In a staged network, $SA\\,5$, $SB\\,3$, $AC\\,4$, $AD\\,6$, $BC\\,7$, $BD\\,5$, $CT\\,3$, $DT\\,5$. Find the shortest route by working backwards.",
   "steps": [
    "C: 3,\\quad D: 5",
    "A: \\min(4 + 3,\\ 6 + 5) = 7,\\quad B: \\min(7 + 3,\\ 5 + 5) = 10",
    "S: \\min(5 + 7,\\ 3 + 10) = 12 \\text{, via } SACT"
   ],
   "a": "12,\\ SACT"
  },
  {
   "q": "For the same network, find the maximin route, the one whose smallest arc is as large as possible.",
   "steps": [
    "C: 3,\\quad D: 5",
    "A: \\max(\\min(4, 3),\\ \\min(6, 5)) = 5,\\quad B: \\max(\\min(7, 3),\\ \\min(5, 5)) = 5",
    "S: \\max(\\min(5, 5),\\ \\min(3, 5)) = 5 \\text{, via } SADT"
   ],
   "a": "5,\\ SADT"
  },
  {
   "q": "State Bellman’s principle of optimality.",
   "steps": [
    "\\text{Any part of an optimal route is itself optimal}",
    "\\text{so the best route from each state can be found once and reused}"
   ],
   "a": "\\text{every part of an optimal route is optimal}"
  }
 ]
});
