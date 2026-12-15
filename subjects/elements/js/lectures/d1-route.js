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
 "hook": "So today, we're going to plan a route that travels along every single road in a network. Think of a postman, a gritter lorry, or someone painting the lines on every street. And by the end, you'll be able to find the shortest such route, even when some roads have to be travelled twice. It's often called the Chinese postman problem, because the mathematician Kwan Mei-Ko published it in China in 1962. And it grows straight out of Euler's bridges.",
 "ideas": [
  "So when can you travel every edge exactly once and get back to where you started? Here's Euler's answer. It works exactly when every vertex has even degree. Why? Every time you arrive at a vertex, you have to leave it again, so the edges there come in pairs. A graph like that is called Eulerian, and no edge needs repeating at all.",
  "What if exactly two vertices are odd? Then the graph is semi-Eulerian. You can still use every edge exactly once, but you can't end where you began. You have to start at one of the odd vertices and finish at the other. That feels pretty reasonable: those two are the only places where the pairs of edges don't match up.",
  "Now the route inspection algorithm, for when you must return to the start. List the odd vertices. Each one needs an extra visit, so you pair them up, and repeat the shortest route between each pair. With four odd vertices there are exactly three ways to pair them. Write down all three, find the total for each, and choose the smallest. Show all three in the exam, because that's where the marks are.",
  "And the length of the route? It's the total weight of every edge in the network, plus the repeated routes you just chose. Have a look at the network: the highlighted arc is one that gets travelled twice. So the answer is always more than or equal to the total of the edges, and equal only for an Eulerian graph.",
  "But here's a twist examiners love. What if the route can start and finish at different vertices? Then two of the odd vertices can be the start and the finish, and they don't need pairing. So with four odd vertices, you only repeat one route. Choose the shortest route between any two odd vertices to repeat, and start and finish at the other two."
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
  },
  {
   "q": "In the network with odd vertices $A, B, C, D$ and shortest distances $AB = 7$, $CD = 5$, $AC = 4$, $BD = 6$, $AD = 9$, $BC = 8$, the edges total $86$. The route may now start and finish at different vertices. Find the shortest route length and where it starts and finishes.",
   "steps": [
    "\\text{Repeat only one route: the shortest is } AC = 4",
    "\\text{Start and finish at the other two odd vertices, } B \\text{ and } D",
    "86 + 4 = 90"
   ],
   "a": "90,\\ \\text{from } B \\text{ to } D",
   "say": [
    "Only one route needs repeating now, so pick the shortest of all six: A C, which is four.",
    "The other two odd vertices, B and D, become the start and the finish.",
    "So the length is eighty six plus four, which is ninety."
   ]
  }
 ]
});
