/* Elements lecture: Critical path analysis (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-cpa",
 "viz": [
  "gantt",
  {
   "a": [
    [
     "A",
     0,
     3,
     true
    ],
    [
     "B",
     0,
     2,
     false
    ],
    [
     "C",
     3,
     4,
     true
    ],
    [
     "D",
     2,
     3,
     false
    ],
    [
     "E",
     7,
     2,
     true
    ]
   ]
  }
 ],
 "hook": "A big project is many activities, some of which must wait for others. Critical path analysis finds the shortest possible completion time, and which activities cannot slip without delaying everything.",
 "ideas": [
  "In the forward pass, the early time of each event is the latest of the times at which the activities leading into it can finish. Work from the start to the end.",
  "In the backward pass, the late time of each event is the earliest of the times at which the activities leaving it must start. Work from the end back to the start.",
  "The total float of an activity is its late finish minus its early start minus its duration: how much it can be delayed. Critical activities have zero float and form the critical path.",
  "A lower bound for the number of workers is the total of all activity times divided by the project time, rounded up. A Gantt chart helps to schedule them."
 ],
 "examples": [
  {
   "q": "Activities: $A$ ($3$ days), $B$ ($2$), $C$ ($4$, after $A$), $D$ ($3$, after $B$), $E$ ($2$, after $C$ and $D$). Find the minimum project time.",
   "steps": [
    "A: 0 \\to 3,\\quad B: 0 \\to 2",
    "C: 3 \\to 7,\\quad D: 2 \\to 5",
    "E \\text{ starts at } \\max(7, 5) = 7 \\text{ and finishes at } 9"
   ],
   "a": "9"
  },
  {
   "q": "For the same project, find the critical path and the float of $D$.",
   "steps": [
    "\\text{critical path } A,\\ C,\\ E: \\ 3 + 4 + 2 = 9",
    "D: \\text{ latest finish } 7,\\ \\text{early start } 2",
    "\\text{float} = 7 - 2 - 3 = 2"
   ],
   "a": "ACE,\\ 2"
  },
  {
   "q": "Find a lower bound for the number of workers needed to finish in $9$ days.",
   "steps": [
    "\\text{total activity time} = 14",
    "\\left\\lceil \\tfrac{14}{9} \\right\\rceil = 2"
   ],
   "a": "2"
  }
 ]
});
