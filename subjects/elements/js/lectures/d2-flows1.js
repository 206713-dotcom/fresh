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
 "hook": "So today, we're going to find the most that can flow through a network. Think of water through pipes, traffic through a city, or data through cables. Every arc has a capacity, and the question is how much can get from the start to the end. And by the end, you'll be able to find the maximum flow, and prove it's the maximum. The key result, the max-flow min-cut theorem, was proved by Ford and Fulkerson in 1956, and it's beautifully simple.",
 "ideas": [
  "So what are the rules? The flow along an arc can't be more than its capacity. And at every vertex except the source and the sink, the flow in equals the flow out, because nothing gets stored or lost on the way. Have a look at the network: arrows show which way each arc can carry flow.",
  "A cut is a line that splits the vertices into two groups: one containing the source, and one containing the sink. Its capacity adds up the capacities of the arcs going from the source side to the sink side. And here's the surprising part. Arcs going the other way, from the sink side back to the source side, count zero. They can't help carry flow across.",
  "So how do we start? Find an initial flow by inspection, just by sending sensible amounts along routes from source to sink. Check it obeys both rules. An arc whose flow equals its capacity is called saturated: it's full. Saturated arcs are often where the bottlenecks are.",
  "Now the labelling procedure. On every arc, write two numbers with arrows. The arrow in the same direction as the arc shows the spare capacity: how much more the arc could carry. The arrow in the opposite direction shows the current flow: how much could be taken away. These labels are what you search for improvements.",
  "A flow-augmenting route goes from the source to the sink using the labels. Along an arc going forwards, you use spare capacity. Along an arc going backwards, you reduce its flow, which redirects flow elsewhere. The extra flow is the smallest label along the route. Send it, update every label on the route, and look for another route. Keep going until there aren't any.",
  "So how do you know you're finished? Here's the max-flow min-cut theorem. The maximum flow equals the capacity of the minimum cut. That feels pretty reasonable, because no flow can be bigger than any cut it has to cross. So to prove your flow is maximal, find a cut with exactly the same capacity. Then neither can be improved."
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
  },
  {
   "q": "Arc $SA$ has capacity $10$ and flow $6$; arc $AT$ has capacity $8$ and flow $6$. Write the labels on each arc, and find the most the flow along $SAT$ can increase.",
   "steps": [
    "SA: \\text{ forward } 10 - 6 = 4,\\ \\text{backward } 6",
    "AT: \\text{ forward } 8 - 6 = 2,\\ \\text{backward } 6",
    "\\text{increase} = \\min(4, 2) = 2"
   ],
   "a": "2",
   "say": [
    "On S A, the spare capacity is ten minus six, which is four, going forwards, and the flow, six, going backwards.",
    "On A T, the spare capacity is two forwards, and six backwards.",
    "The route can only carry the smallest spare capacity along it, so the flow increases by two."
   ]
  },
  {
   "q": "A route $S \\to B \\to A \\to T$ uses arc $AB$ backwards. $SB$ has spare capacity $4$, $AB$ carries a flow of $3$, and $AT$ has spare capacity $5$. Find the extra flow along the route.",
   "steps": [
    "\\text{backwards along } AB \\text{: reduce its flow by up to } 3",
    "\\text{extra flow} = \\min(4, 3, 5) = 3",
    "SB \\text{ and } AT \\text{ rise by } 3,\\ AB \\text{ falls by } 3"
   ],
   "a": "3",
   "say": [
    "Going from B to A means using arc A B backwards, so we can reduce its flow by up to three.",
    "The extra flow is the smallest value along the route: four, three and five give three.",
    "So S B and A T each carry three more, and A B carries three less. The flow is redirected, not lost."
   ]
  }
 ]
});
