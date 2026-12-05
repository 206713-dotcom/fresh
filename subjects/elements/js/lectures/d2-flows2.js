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
 "hook": "Real networks have complications: arcs that must carry a minimum flow, several sources and sinks, and junctions with limited capacity. Small modelling tricks turn each one back into the standard problem.",
 "ideas": [
  "An arc with a lower capacity must carry at least that much flow, and at most its upper capacity.",
  "When you find the capacity of a cut, forward arcs count their upper capacities, and an arc crossing backwards subtracts its lower capacity, because that flow must come back.",
  "With several sources or sinks, add a supersource joined to every source, or a supersink joined from every sink, by arcs whose capacities match what each can supply or take.",
  "If a vertex itself has a capacity, split it into two vertices joined by a single arc with that capacity."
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
  }
 ]
});
