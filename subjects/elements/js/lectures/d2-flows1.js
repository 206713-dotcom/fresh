/* Elements lecture: Flows in networks 1 (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-flows1",
 "viz": [
  "net",
  {
   "n": [
    [
     0.05,
     0.5,
     "S"
    ],
    [
     0.45,
     0.1,
     "A"
    ],
    [
     0.45,
     0.9,
     "B"
    ],
    [
     0.95,
     0.5,
     "T"
    ]
   ],
   "e": [
    [
     0,
     1,
     8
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
     5
    ],
    [
     2,
     3,
     9
    ]
   ],
   "dir": true,
   "hl": [
    1,
    2,
    3
   ]
  }
 ],
 "hook": "How much water can a network of pipes carry, or how many cars can a road network handle? The maximum flow–minimum cut theorem answers with an elegant equality.",
 "ideas": [
  "The flow along an arc cannot exceed its capacity. And at every vertex except the source and the sink, the flow in equals the flow out.",
  "A cut splits the vertices into a source side and a sink side. Its capacity adds the capacities of the arcs going from the source side to the sink side; arcs going the other way count zero.",
  "A flow-augmenting route sends extra flow from source to sink, using spare capacity forwards, or reducing the flow in an arc that runs backwards along the route.",
  "The maximum flow equals the capacity of the minimum cut. To prove a flow is maximal, find a cut with the same capacity."
 ],
 "examples": [
  {
   "q": "Arcs: $SA\\,8$, $SB\\,6$, $AB\\,3$, $AT\\,5$, $BT\\,9$. Find the capacity of the cut separating $\\{S, A\\}$ from $\\{B, T\\}$.",
   "steps": [
    "\\text{arcs from the source side to the sink side: } SB,\\ AB,\\ AT",
    "6 + 3 + 5 = 14"
   ],
   "a": "14"
  },
  {
   "q": "Find the maximum flow in the same network.",
   "steps": [
    "\\text{flow: } SA\\ 8 \\ (AT\\ 5,\\ AB\\ 3),\\quad SB\\ 6,\\quad BT\\ 9",
    "\\text{total flow} = 14",
    "\\text{a cut of capacity } 14 \\text{ exists, so } 14 \\text{ is the maximum}"
   ],
   "a": "14"
  },
  {
   "q": "Why does an arc crossing a cut from the sink side to the source side add nothing to its capacity?",
   "steps": [
    "\\text{Flow in that arc goes back towards the source}",
    "\\text{It cannot help carry flow across the cut}"
   ],
   "a": "\\text{it points the wrong way}"
  }
 ]
});
