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
  "4": [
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
 "hook": "So today, we're going to learn the language of graphs. Not graphs with axes: dots joined by lines. Towns and roads, computers and cables, people and friendships. And by the end, you'll be able to describe any graph precisely, store it as a table, and test whether it can be drawn flat with no crossings. Here's where it started. In 1736, Leonhard Euler was asked whether you could walk around the city of Koenigsberg crossing each of its seven bridges exactly once. To answer it, he turned the map into dots and lines, and graph theory was born.",
 "ideas": [
  "So what exactly is a graph? It's a set of vertices, the dots, joined by edges, the lines. When the edges carry numbers, like distances, times or costs, it's called a network, and the numbers are weights. And if the edges have arrows, so you can only travel one way, it's a directed graph, or digraph. Think of one-way streets.",
  "The degree of a vertex is the number of edges meeting there. Here's a lovely fact. Every edge has two ends, so the degrees always add up to twice the number of edges. And that means something surprising: the number of odd vertices is always even. You'll never find a graph with exactly three odd vertices.",
  "Now some words you need to use precisely. A walk is any route along edges. A path is a walk that never repeats a vertex, and a cycle is a closed path. A tree is connected with no cycles at all. K n, the complete graph, joins every pair of its n vertices, so it has a half n times n minus one edges. And a bipartite graph splits its vertices into two sets, with edges only between the sets. K m n joins every vertex in one set to every vertex in the other.",
  "When are two graphs really the same? Two graphs are isomorphic if you can match up their vertices so that the edges match up too. They might look completely different on the page. So how can you check quickly? They must have the same number of vertices, the same number of edges, and the same degrees. If any of those differ, they can't be isomorphic. But if they all match, you still need to find the actual matching.",
  "A graph can be stored as a table. Have a look at this one: an adjacency matrix puts a one where two vertices are joined, and a zero where they're not. A distance matrix puts the weights in instead. You'll need to go both ways: write the matrix for a network, and draw a network from its matrix. And for an undirected graph, the matrix is symmetric about its leading diagonal.",
  "A Hamiltonian cycle visits every vertex exactly once, and comes back to the start. Notice the difference from Euler's question. Euler cared about edges. Hamilton cares about vertices. You'll need Hamiltonian cycles for the planarity algorithm, and again later for the travelling salesman.",
  "A planar graph can be drawn with no edges crossing. So how do you test it? Here's the planarity algorithm. Draw a Hamiltonian cycle as a big polygon. List the other edges, and put the first one inside. Then go through the rest: any edge that would cross one already inside must go outside, and the other way round. If you ever need an edge to be both inside and outside, the graph isn't planar. If every edge finds a side, it is."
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
  },
  {
   "q": "A graph has the Hamiltonian cycle $ABCDEFA$ and the other edges $AC$, $AD$, $CE$ and $DF$. Use the planarity algorithm to show that it is planar.",
   "steps": [
    "AC \\text{ inside}",
    "AD \\text{ does not cross } AC \\text{: inside}",
    "CE \\text{ crosses } AD \\text{: outside}",
    "DF \\text{ crosses } CE \\text{: inside; it crosses neither } AC \\text{ nor } AD",
    "\\text{Every edge has a side, so the graph is planar}"
   ],
   "a": "\\text{planar}",
   "say": [
    "Draw the hexagon A B C D E F, and put the first edge, A C, inside.",
    "A D shares the vertex A with A C, so they don't cross: A D goes inside too.",
    "C E would cross A D, so it has to go outside.",
    "D F would cross C E, so it goes inside, and it doesn't cross A C or A D.",
    "Every edge has found a side with no clashes, so the graph is planar."
   ]
  },
  {
   "q": "Two graphs each have $5$ vertices and $6$ edges. Their degrees are $3, 3, 2, 2, 2$ and $3, 3, 3, 2, 1$. Can they be isomorphic?",
   "steps": [
    "\\text{Isomorphic graphs must have the same degrees}",
    "\\text{The degrees differ, so they are not isomorphic}"
   ],
   "a": "\\text{no}",
   "say": [
    "Isomorphic graphs have to match vertex for vertex, so their degrees must be the same.",
    "Here one graph has a vertex of degree one and the other doesn't, so they can't be isomorphic."
   ]
  }
 ]
});
