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
 "hook": "So today, we're going to tackle one of the most famous problems in mathematics. A salesman has to visit every town on a list and get back home, travelling as short a distance as possible. Delivery vans and circuit-board drills face the same problem every day. And here's the catch: nobody knows a fast method that always finds the best tour. So by the end, you'll be able to trap the answer instead, between a lower bound and an upper bound, and sometimes squeeze it exactly.",
 "ideas": [
  "First, there are two versions of the problem. In the classical problem, you visit every vertex exactly once, then return home. In the practical problem, you visit every vertex at least once, so you're allowed to pass through a town twice if that's quicker. Real deliveries are practical problems, but the methods work on classical ones.",
  "The classical problem works on a complete network, where every pair of vertices is joined, that satisfies the triangle inequality. That means the longest side of any triangle is no more than the sum of the other two. In plain words, going direct is never longer than going via somewhere else. If a network breaks that rule, the direct road isn't the shortest way.",
  "So how do you turn a practical problem into a classical one? Replace every distance with the shortest distance between those two vertices, even if that shortest route goes through other towns. That gives a table of least distances. Now it's complete, it satisfies the triangle inequality, and you can use the classical methods. Just remember to translate the tour back into real roads at the end.",
  "Here's one way to get an upper bound. Find a minimum spanning tree, and double its weight. Why does that work? Walking round the tree, along every arc and back, visits every vertex and returns home. But it visits some vertices more than once. So look for short cuts: skip a repeated vertex by going straight to the next new one. By the triangle inequality, each short cut can only make the tour shorter, so the upper bound improves.",
  "Another upper bound comes from the nearest neighbour algorithm. From your start, go to the nearest vertex you haven't visited yet. Keep doing that until you've been everywhere, then return home. Have a look at the tour on the network. It's quick, but greedy, so it isn't always the best. Try different starting vertices, and keep the shortest tour you find.",
  "Now the lower bound. Delete one vertex and its arcs. Find a minimum spanning tree of what's left. Then add back the two shortest arcs from the deleted vertex. Why is that a lower bound? Any tour, with one vertex removed, is a path through the rest, which can't be shorter than the minimum spanning tree. And the tour has to use two arcs at the deleted vertex.",
  "So where does the best tour lie? Somewhere between the bounds. Keep the largest lower bound, because it's the most useful, and the smallest upper bound. Then the optimal tour is at least the lower one and at most the upper one. And here's the satisfying part: if the two bounds are equal, you've found the optimal tour."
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
  },
  {
   "q": "A minimum spanning tree for a network has weight $37$. In the tour made by walking round it, a short cut replaces $B \\to A \\to C$ ($8 + 9$) with the direct arc $BC = 12$. Find the upper bounds.",
   "steps": [
    "\\text{initial upper bound} = 2 \\times 37 = 74",
    "\\text{short cut saves } 8 + 9 - 12 = 5",
    "\\text{improved upper bound} = 74 - 5 = 69"
   ],
   "a": "69",
   "say": [
    "Doubling the minimum spanning tree gives an upper bound of seventy four.",
    "The short cut replaces eight plus nine, seventeen, with twelve, so it saves five.",
    "So the improved upper bound is sixty nine."
   ]
  }
 ]
});
