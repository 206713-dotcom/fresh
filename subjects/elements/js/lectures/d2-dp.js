/* Elements lecture: Dynamic programming (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-dp",
 "viz": [
  "net",
  {
   "n": [
    [
     0.02,
     0.5,
     "S"
    ],
    [
     0.33,
     0.1,
     "A"
    ],
    [
     0.33,
     0.9,
     "B"
    ],
    [
     0.68,
     0.22,
     "C"
    ],
    [
     0.68,
     0.78,
     "D"
    ],
    [
     0.98,
     0.5,
     "T"
    ]
   ],
   "e": [
    [
     0,
     1,
     5
    ],
    [
     0,
     2,
     3
    ],
    [
     1,
     3,
     4
    ],
    [
     1,
     4,
     6
    ],
    [
     2,
     3,
     7
    ],
    [
     2,
     4,
     5
    ],
    [
     3,
     5,
     3
    ],
    [
     4,
     5,
     5
    ]
   ],
   "dir": true,
   "hl": [
    0,
    2,
    6
   ]
  }
 ],
 "hook": "So today, we're going to solve big decisions by breaking them into small ones. Think of planning a long road trip in stages, or deciding how much to produce each month. And by the end, you'll be able to find shortest, longest, minimax and maximin routes by working backwards from the end. The method is called dynamic programming, and it was invented by Richard Bellman in the 1950s. Its whole power comes from one simple idea.",
 "ideas": [
  "So what's the idea? It's Bellman's principle of optimality: any part of an optimal route is itself optimal. Think about it this way. If the best route from London to Edinburgh passes through York, then the York to Edinburgh part must be the best route from York. Otherwise you could swap in a better one. So the best way on from each point only needs working out once.",
  "Now some words you need to use. The stage is how many steps are left until the end. The state is where you are at that stage. The action is the choice you make from that state, and the destination is where it takes you. And the value is the best total you can get from that state to the end. Examiners expect these words in your table.",
  "So how does it work? Start at the end and work backwards, one stage at a time. For each state, look at every action, and add the value of that action to the best value already found from where it leads. Keep the best, and record the action that gives it. Have a look at the network: the values spread back from T towards S.",
  "Shortest and longest routes work the same way. Add the arc values along the route, and at each state keep either the smallest total or the largest. A longest route sounds odd, but think of a profit you want to maximise. Same method, just maximum instead of minimum.",
  "Not every problem is about totals. Minimax means making the largest arc you use as small as possible. Think of a lorry avoiding the steepest hill on its trip. Maximin means making the smallest arc as large as possible, like the lowest bridge you have to pass under. Here's the change in method: instead of adding along the route, you take the larger or the smaller of the arc and the value beyond it.",
  "Finally, lay it out as a table, with columns for stage, state, action, destination, value and the optimal value. Problems might come as a network, or straight as a table, like deciding how much to make each month when the state is the stock you have left. When the table's done, read the solution forwards from the start, following the best actions you recorded. Lay it out clearly, because the marks are for the working, not just the answer."
 ],
 "examples": [
  {
   "q": "In a staged network, $SA\\,5$, $SB\\,3$, $AC\\,4$, $AD\\,6$, $BC\\,7$, $BD\\,5$, $CT\\,3$, $DT\\,5$. Find the shortest route by working backwards.",
   "steps": [
    "C: 3,\\quad D: 5",
    "A: \\min(4 + 3,\\ 6 + 5) = 7,\\quad B: \\min(7 + 3,\\ 5 + 5) = 10",
    "S: \\min(5 + 7,\\ 3 + 10) = 12 \\text{, via } SACT"
   ],
   "a": "12,\\ SACT"
  },
  {
   "q": "For the same network, find the maximin route, the one whose smallest arc is as large as possible.",
   "steps": [
    "C: 3,\\quad D: 5",
    "A: \\max(\\min(4, 3),\\ \\min(6, 5)) = 5,\\quad B: \\max(\\min(7, 3),\\ \\min(5, 5)) = 5",
    "S: \\max(\\min(5, 5),\\ \\min(3, 5)) = 5 \\text{, via } SADT"
   ],
   "a": "5,\\ SADT"
  },
  {
   "q": "State Bellman’s principle of optimality.",
   "steps": [
    "\\text{Any part of an optimal route is itself optimal}",
    "\\text{so the best route from each state can be found once and reused}"
   ],
   "a": "\\text{every part of an optimal route is optimal}"
  },
  {
   "q": "In the same staged network ($SA\\,5$, $SB\\,3$, $AC\\,4$, $AD\\,6$, $BC\\,7$, $BD\\,5$, $CT\\,3$, $DT\\,5$), find the longest route from $S$ to $T$.",
   "steps": [
    "C: 3,\\quad D: 5",
    "A: \\max(4 + 3,\\ 6 + 5) = 11,\\quad B: \\max(7 + 3,\\ 5 + 5) = 10",
    "S: \\max(5 + 11,\\ 3 + 10) = 16 \\text{, via } SADT"
   ],
   "a": "16,\\ SADT",
   "say": [
    "Start one stage from the end: from C it's three, and from D it's five.",
    "From A, the choice is four plus three, or six plus five, so keep eleven, via D. From B, both choices give ten.",
    "From S, five plus eleven is sixteen, beating three plus ten. So the longest route is S A D T, with length sixteen."
   ]
  }
 ]
});
