/* Elements lecture: Flows in networks 2 (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-flows2",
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
     "2–8"
    ],
    [
     0,
     2,
     "0–6"
    ],
    [
     2,
     1,
     "1–4"
    ],
    [
     1,
     3,
     "3–7"
    ],
    [
     2,
     3,
     "0–9"
    ]
   ],
   "dir": true
  }
 ],
 "hook": "So today, we're going to deal with real networks, which are messier than the ones so far. Some pipes must always carry a minimum flow. Some networks have several reservoirs and several towns. And some junctions can only handle so much. And by the end, you'll be able to handle all three, using small modelling tricks that turn each one back into the standard problem you already know how to solve.",
 "ideas": [
  "First, lower capacities. Some arcs must carry at least a certain flow, as well as at most their capacity. Have a look at the network: each arc is labelled with two numbers, like two to eight. That means its flow must be at least two and at most eight. Zero isn't allowed any more on that arc.",
  "So how do you check that a flow is possible? It's feasible when every arc's flow is between its lower and upper capacities, and the flow in equals the flow out at every vertex except the source and the sink. Check both, arc by arc and vertex by vertex. A question might give you a flow and ask you to say why it's not feasible.",
  "Now cuts change too. Arcs crossing from the source side to the sink side add their upper capacities, as before. But here's the surprising part. An arc crossing backwards, from the sink side to the source side, subtracts its lower capacity. Why? That arc must carry at least its lower value back across the cut, so that much flow has to cross forwards twice over.",
  "And the big theorem still holds. The maximum flow equals the capacity of the minimum cut, as long as you work out the cut capacities in this new way. So to prove a flow is maximal, find a cut with the same capacity, remembering to subtract the lower capacities of backward arcs. It's the same theorem as before, just with a more careful way of counting.",
  "What if there are several sources or sinks? Add a supersource, a new vertex joined to every source. Each new arc gets a capacity equal to what that source can supply. In the same way, add a supersink, joined from every sink, with capacities equal to what each sink can take. Now there's one source and one sink, and everything works as before.",
  "And if a vertex itself has a limit, like a junction that can only handle twelve units? Here's the trick. Split the vertex into two vertices joined by a single arc, with capacity equal to the vertex's limit. Arcs that came into the vertex go into the first half, and arcs that went out leave from the second half. So all the flow through the vertex has to squeeze through that one arc."
 ],
 "examples": [
  {
   "q": "An arc has lower capacity $2$ and upper capacity $8$. What flows are allowed in it?",
   "steps": [
    "2 \\le \\text{flow} \\le 8"
   ],
   "a": "2 \\text{ to } 8"
  },
  {
   "q": "A cut has forward arcs with upper capacities $10$ and $7$, and a backward arc with lower capacity $3$. Find its capacity.",
   "steps": [
    "\\text{forward arcs: upper capacities}",
    "\\text{backward arc: subtract its lower capacity}",
    "10 + 7 - 3 = 14"
   ],
   "a": "14"
  },
  {
   "q": "Sources $S_1$ and $S_2$ can supply $15$ and $20$. How do you turn this into a single-source problem?",
   "steps": [
    "\\text{Add a supersource } S",
    "\\text{joined to } S_1 \\text{ by an arc of capacity } 15 \\text{ and to } S_2 \\text{ by one of capacity } 20"
   ],
   "a": "\\text{a supersource}"
  },
  {
   "q": "Vertex $B$ can handle at most $12$ units. Arcs $AB$ and $SB$ go into $B$, and arc $BT$ leaves it. How do you model this?",
   "steps": [
    "\\text{Split } B \\text{ into } B_1 \\text{ and } B_2 \\text{, joined by the arc } B_1B_2 \\text{ of capacity } 12",
    "AB \\text{ and } SB \\text{ go into } B_1;\\quad BT \\text{ leaves from } B_2"
   ],
   "a": "B_1B_2 \\text{ with capacity } 12",
   "say": [
    "Split B into two vertices, B one and B two, joined by one arc with capacity twelve.",
    "The arcs into B now go into B one, and the arc out of B now leaves from B two, so all the flow through B passes along that arc."
   ]
  },
  {
   "q": "Sinks $T_1$ and $T_2$ can take at most $10$ and $25$. How do you turn this into a single-sink problem?",
   "steps": [
    "\\text{Add a supersink } T",
    "T_1T \\text{ with capacity } 10,\\quad T_2T \\text{ with capacity } 25"
   ],
   "a": "\\text{a supersink}",
   "say": [
    "Add a new supersink, T.",
    "Join T one to it with an arc of capacity ten, and T two with an arc of capacity twenty five."
   ]
  }
 ]
});
