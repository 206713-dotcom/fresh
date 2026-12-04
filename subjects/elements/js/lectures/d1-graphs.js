/* Elements lecture: Graphs and networks (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-graphs",
 "viz": [
  "net",
  {
   "n": [
    [
     0.1,
     0.5,
     "A"
    ],
    [
     0.4,
     0.1,
     "B"
    ],
    [
     0.4,
     0.9,
     "C"
    ],
    [
     0.75,
     0.5,
     "D"
    ],
    [
     1,
     0.1,
     "E"
    ]
   ],
   "e": [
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
    ],
    [
     3,
     4
    ],
    [
     1,
     4
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "net",
   {
    "n": [
     [
      0.5,
      0,
      "A"
     ],
     [
      0.98,
      0.35,
      "B"
     ],
     [
      0.8,
      0.95,
      "C"
     ],
     [
      0.2,
      0.95,
      "D"
     ],
     [
      0.02,
      0.35,
      "E"
     ]
    ],
    "e": [
     [
      0,
      1
     ],
     [
      0,
      2
     ],
     [
      0,
      3
     ],
     [
      0,
      4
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
      1,
      4
     ],
     [
      2,
      3
     ],
     [
      2,
      4
     ],
     [
      3,
      4
     ]
    ]
   }
  ],
  "3": [
   "table",
   {
    "h": [
     "",
     "A",
     "B",
     "C",
     "D"
    ],
    "r": [
     [
      "A",
      "0",
      "1",
      "1",
      "0"
     ],
     [
      "B",
      "1",
      "0",
      "1",
      "1"
     ],
     [
      "C",
      "1",
      "1",
      "0",
      "1"
     ],
     [
      "D",
      "0",
      "1",
      "1",
      "0"
     ]
    ],
    "side": true
   }
  ]
 },
 "hook": "Graphs, in this sense, are dots joined by lines: towns and roads, computers and cables, people and friendships. This lecture sets out the vocabulary that every later Decision topic depends on.",
 "ideas": [
  "A graph is a set of vertices joined by edges. When the edges carry numbers, such as distances or costs, it is called a network, and the numbers are weights.",
  "The degree of a vertex is the number of edges meeting there. Each edge has two ends, so the degrees always add up to twice the number of edges, and the number of odd vertices is always even.",
  "A path never repeats a vertex; a cycle is a closed path. A tree is connected and has no cycles. K n, the complete graph on n vertices, has every pair joined, with a half n times n minus one edges.",
  "A graph can be stored as a table: an adjacency matrix records which vertices are joined, and a distance matrix records the weights.",
  "A planar graph can be drawn with no edges crossing. The planarity algorithm tests this using a Hamiltonian cycle."
 ],
 "examples": [
  {
   "q": "A graph has vertices of degrees $3, 3, 2, 2, 4$. How many edges does it have?",
   "steps": [
    "\\text{sum of degrees} = 14",
    "\\text{edges} = 14 \\div 2 = 7"
   ],
   "a": "7"
  },
  {
   "q": "How many edges does the complete graph $K_7$ have?",
   "steps": [
    "\\tfrac12 n(n - 1) = \\tfrac12(7)(6)",
    "= 21"
   ],
   "a": "21"
  },
  {
   "q": "Explain why no graph can have exactly three odd vertices.",
   "steps": [
    "\\text{The degrees add up to twice the number of edges, an even number}",
    "\\text{Three odd degrees would make the total odd}",
    "\\text{So the number of odd vertices is always even}"
   ],
   "a": "\\text{the total degree is even}"
  }
 ]
});
