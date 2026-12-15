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
 "hook": "So today, we're going to solve the two classic network problems. First, how do you connect every town to a network as cheaply as possible? Second, what's the shortest route from one place to another? Every sat nav solves that second one millions of times a day. And by the end, you'll be able to use four algorithms to do it: Kruskal's, Prim's, Dijkstra's and Floyd's. Here's the surprising part. Each one is greedy, grabbing the best option at every step, and yet each one is guaranteed to give the best answer.",
 "ideas": [
  "Let's start with Kruskal's algorithm, which builds a minimum spanning tree: the cheapest set of arcs that connects every vertex. List the arcs in order of weight. Then add them one at a time, shortest first, but reject any arc that would make a cycle. Keep going until every vertex is connected. For n vertices, you'll always end with exactly n minus one arcs.",
  "Prim's algorithm grows the tree from a single vertex instead. At each step, add the shortest arc that reaches a vertex not yet in the tree. It gives a minimum spanning tree too. And here's why examiners love it: it works neatly on a distance matrix. Delete the row of each vertex you add, and number its column. Then look down the numbered columns for the smallest entry that isn't deleted. Its row is the next vertex.",
  "Dijkstra's algorithm finds the shortest route from one start vertex to every other one. Give the start a permanent label of zero. Then update the working values of its neighbours, and make the smallest working value permanent. Keep going. Have a look at the network: the labels spread out from A in order of distance. To find the actual route, trace back from the end, using arcs whose weight exactly equals the difference between the labels at its ends.",
  "What if you want the shortest route between every pair of vertices? That's Floyd's algorithm. Start with a distance table and a route table. In the first iteration, ask for every pair: is it shorter to go via the first vertex? If it is, replace the distance, and write that vertex's letter in the route table for that pair. Then do the same via the second vertex, then the third, in order. When every vertex has had its turn, the tables give every shortest distance and route."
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
  },
  {
   "q": "The distances are $AB = 5$, $AC = 8$, $AD = 3$, $BC = 4$, $BD = 6$ and $CD = 7$. Use Prim's algorithm on the distance matrix, starting from $A$, to find a minimum spanning tree.",
   "steps": [
    "\\text{Start at } A \\text{: least entry in column } A \\text{ is } AD = 3",
    "\\text{Columns } A, D \\text{: least undeleted entry } AB = 5",
    "\\text{Columns } A, D, B \\text{: least undeleted entry } BC = 4",
    "\\text{Arcs } AD,\\ AB,\\ BC \\text{, total weight } 12"
   ],
   "a": "12",
   "say": [
    "Start at A: delete row A and number column A. The smallest entry in that column is A D, three, so add D.",
    "Now look down columns A and D, ignoring deleted rows. The smallest is A B, five, so add B.",
    "Now columns A, D and B. The smallest undeleted entry is B C, four, so add C.",
    "So the tree is A D, A B and B C, with total weight twelve."
   ]
  },
  {
   "q": "In a network, $AB = 4$, $AC = 9$ and $BC = 3$. In Floyd's algorithm, what happens to the entry for $AC$ in the iteration via $B$?",
   "steps": [
    "d(A, B) + d(B, C) = 4 + 3 = 7",
    "7 < 9 \\text{, so replace } d(A, C) \\text{ by } 7 \\text{ and update the route table}"
   ],
   "a": "d(A, C) = 7",
   "say": [
    "Going via B gives four plus three, which is seven.",
    "Seven is less than nine, so the distance from A to C becomes seven, and the route table records the change."
   ]
  }
 ]
});
