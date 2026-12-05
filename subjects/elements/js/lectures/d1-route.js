/* Elements lecture: Route inspection (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-route",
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
     7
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
    3
   ]
  }
 ],
 "hook": "A postman, a road gritter and a street cleaner must travel along every road. The route inspection problem finds the shortest route that covers every edge and returns to the start.",
 "ideas": [
  "If every vertex has even degree, the graph is Eulerian: there is a closed route that uses every edge exactly once, so no edge needs to be repeated.",
  "If exactly two vertices are odd, the graph is semi-Eulerian. There is a route using every edge once, but it must start at one odd vertex and finish at the other.",
  "Otherwise, pair up the odd vertices and repeat the shortest route between each pair. List every possible pairing, and choose the one with the smallest total.",
  "The length of the inspection route is the total weight of all the edges, plus the repeated routes."
 ],
 "examples": [
  {
   "q": "A network has odd vertices $A, B, C, D$, with shortest distances $AB = 7$, $CD = 5$, $AC = 4$, $BD = 6$, $AD = 9$, $BC = 8$. Which pairing should be repeated?",
   "steps": [
    "AB + CD = 12",
    "AC + BD = 10",
    "AD + BC = 17",
    "\\text{Repeat } AC \\text{ and } BD \\text{: an extra } 10"
   ],
   "a": "AC + BD = 10"
  },
  {
   "q": "The roads in a network total $86$ km, and the best pairing of the odd vertices adds $10$ km. Find the length of the shortest inspection route.",
   "steps": [
    "86 + 10",
    "= 96 \\text{ km}"
   ],
   "a": "96\\text{ km}"
  },
  {
   "q": "A graph has exactly two odd vertices, $P$ and $Q$. Where must a route that uses every edge exactly once start and finish?",
   "steps": [
    "\\text{The graph is semi-Eulerian}",
    "\\text{Start at } P \\text{ and finish at } Q \\text{, or the other way round}"
   ],
   "a": "P \\text{ and } Q"
  }
 ]
});
