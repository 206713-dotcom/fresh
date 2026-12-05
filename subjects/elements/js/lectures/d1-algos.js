/* Elements lecture: Algorithms on graphs (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-algos",
 "viz": [
  "net",
  {
   "n": [
    [
     0.05,
     0.5,
     "A"
    ],
    [
     0.35,
     0.1,
     "B"
    ],
    [
     0.35,
     0.9,
     "C"
    ],
    [
     0.7,
     0.5,
     "D"
    ],
    [
     1,
     0.9,
     "E"
    ]
   ],
   "e": [
    [
     0,
     1,
     4
    ],
    [
     0,
     2,
     6
    ],
    [
     1,
     2,
     3
    ],
    [
     1,
     3,
     8
    ],
    [
     2,
     3,
     5
    ],
    [
     2,
     4,
     8
    ],
    [
     3,
     4,
     2
    ]
   ],
   "hl": [
    6,
    2,
    0,
    4
   ]
  }
 ],
 "iv": {
  "2": [
   "net",
   {
    "n": [
     [
      0.05,
      0.5,
      "A"
     ],
     [
      0.35,
      0.1,
      "B"
     ],
     [
      0.35,
      0.9,
      "C"
     ],
     [
      0.7,
      0.5,
      "D"
     ],
     [
      1,
      0.9,
      "E"
     ]
    ],
    "e": [
     [
      0,
      1,
      4
     ],
     [
      0,
      2,
      6
     ],
     [
      1,
      2,
      3
     ],
     [
      1,
      3,
      8
     ],
     [
      2,
      3,
      5
     ],
     [
      2,
      4,
      8
     ],
     [
      3,
      4,
      2
     ]
    ],
    "hl": [
     1,
     4,
     6
    ]
   }
  ]
 },
 "hook": "Four algorithms solve the classic network problems: connecting every vertex as cheaply as possible, and finding shortest routes. Each one is greedy, taking the best option at every step, yet each is guaranteed to give the best answer.",
 "ideas": [
  "Kruskal’s algorithm builds a minimum spanning tree. List the arcs in order of weight and add the shortest one that does not make a cycle, until every vertex is connected.",
  "Prim’s algorithm grows the tree from one vertex, always adding the shortest arc that reaches a new vertex. It works neatly on a distance matrix, one column at a time.",
  "Dijkstra’s algorithm finds the shortest routes from one start vertex. Give each vertex a working value, and make the smallest one permanent at each step, updating its neighbours. Trace the route back from the end.",
  "Floyd’s algorithm finds the shortest route between every pair of vertices, by allowing each vertex in turn as a stopping point and updating a distance table and a route table."
 ],
 "examples": [
  {
   "q": "Use Kruskal’s algorithm on the arcs $AB\\,4$, $AC\\,6$, $BC\\,3$, $BD\\,8$, $CD\\,5$, $CE\\,8$, $DE\\,2$. Find the weight of the minimum spanning tree.",
   "steps": [
    "DE\\ 2,\\ BC\\ 3,\\ AB\\ 4,\\ CD\\ 5 \\text{ accepted}",
    "AC,\\ BD,\\ CE \\text{ rejected: each would make a cycle}",
    "\\text{total weight} = 2 + 3 + 4 + 5 = 14"
   ],
   "a": "14"
  },
  {
   "q": "In the same network, use Dijkstra’s algorithm to find the shortest route from $A$ to $E$.",
   "steps": [
    "\\text{Permanent labels: } A\\ 0,\\ B\\ 4,\\ C\\ 6,\\ D\\ 11,\\ E\\ 13",
    "\\text{Trace back from } E: \\ E,\\ D,\\ C,\\ A",
    "\\text{shortest route } ACDE \\text{, length } 13"
   ],
   "a": "13"
  },
  {
   "q": "Why is Prim’s algorithm well suited to a distance matrix?",
   "steps": [
    "\\text{Each step looks along the rows of the vertices already in the tree}",
    "\\text{and picks the smallest entry in a new column, which is quick to do in a table}"
   ],
   "a": "\\text{it works row by row}"
  }
 ]
});
