/* Elements lecture: The travelling salesman problem (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-tsp",
 "viz": [
  "net",
  {
   "n": [
    [
     0.08,
     0.12,
     "A"
    ],
    [
     0.92,
     0.12,
     "B"
    ],
    [
     0.26,
     0.88,
     "C"
    ],
    [
     0.74,
     0.88,
     "D"
    ]
   ],
   "e": [
    [
     0,
     1,
     10
    ],
    [
     0,
     2,
     15
    ],
    [
     0,
     3,
     20
    ],
    [
     1,
     2,
     35
    ],
    [
     1,
     3,
     25
    ],
    [
     2,
     3,
     30
    ]
   ],
   "hl": [
    0,
    4,
    5,
    1
   ]
  }
 ],
 "hook": "A salesman must visit every town and return home, as cheaply as possible. No quick algorithm is known that always finds the best tour, so instead we trap the answer between an upper bound and a lower bound.",
 "ideas": [
  "In the practical problem, a town may be visited more than once. Replace each distance by the shortest distance between the towns, and the problem becomes the classical one, where each town is visited exactly once.",
  "The nearest neighbour algorithm gives an upper bound: from each town, go to the nearest one not yet visited, then return home. Try different starting towns and keep the shortest tour.",
  "For a lower bound, delete one vertex, find the minimum spanning tree of what is left, and add the two shortest arcs from the deleted vertex. Repeat for other vertices and keep the largest.",
  "The best tour lies between the largest lower bound and the smallest upper bound. If they are equal, you have found the optimal tour."
 ],
 "examples": [
  {
   "q": "Distances: $AB\\,10$, $AC\\,15$, $AD\\,20$, $BC\\,35$, $BD\\,25$, $CD\\,30$. Use the nearest neighbour algorithm from $A$ to find an upper bound.",
   "steps": [
    "A \\to B\\ (10) \\to D\\ (25) \\to C\\ (30) \\to A\\ (15)",
    "\\text{upper bound} = 80"
   ],
   "a": "80"
  },
  {
   "q": "For the same network, find a lower bound by deleting $A$.",
   "steps": [
    "\\text{Minimum spanning tree of } B, C, D: \\ BD\\ 25 + CD\\ 30 = 55",
    "\\text{Two shortest arcs from } A: \\ 10 + 15",
    "\\text{lower bound} = 80 \\text{, equal to the upper bound, so } 80 \\text{ is optimal}"
   ],
   "a": "80"
  },
  {
   "q": "The best upper bound is $94$ and the best lower bound is $81$. What can you say about the optimal tour?",
   "steps": [
    "81 \\le \\text{optimal tour} \\le 94"
   ],
   "a": "81 \\le L \\le 94"
  }
 ]
});
