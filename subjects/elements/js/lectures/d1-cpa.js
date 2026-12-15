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
 "iv": {
  "7": [
   "bars",
   {
    "v": [
     2,
     2,
     2,
     2,
     2,
     1,
     1,
     1,
     1
    ],
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8,
     9
    ],
    "show": true,
    "yl": "workers each day, every activity as early as possible"
   }
  ]
 },
 "hook": "So today, we're going to plan a big project, like building a house or putting on a school show. Lots of jobs, some of which can't start until others are finished. You can't paint walls before they're built. And by the end, you'll be able to find the shortest possible time for the whole project, which jobs can't slip without delaying everything, and how many workers you need. Critical path analysis was developed in the late 1950s, and it's still how big building projects are planned.",
 "ideas": [
  "So how do we draw a project? In an activity network, each activity is an arc, an arrow, and each node is an event, a moment when activities finish and others can start. The information comes from a precedence table, which lists each activity's immediate predecessors: the jobs that must be finished just before it. You'll need to go both ways: draw the network from the table, and write the table from the network.",
  "Sometimes you need a dummy. It's a dotted arc with zero duration, and it carries a dependence, not a job. So when do you need one? When two activities share some predecessors but not all of them. Say C depends on A, but D depends on A and B. A dummy from the end of A to the start of D does it. Dummies are also used so that no two activities start and end at the same pair of events.",
  "Now the forward pass. Start at time zero and work from left to right. The early time of each event is the latest of the times at which the activities leading into it can finish. So take each arrow coming in, add its duration to the early time at its start, and pick the biggest. That feels backwards at first, but an event can't happen until every activity into it is done.",
  "Then the backward pass. Start at the end, where the late time equals the early time, and work from right to left. The late time of each event is the earliest of the times at which the activities leaving it must start. So for each arrow going out, take its duration away from the late time at its end, and pick the smallest. Have a look at the chart: the early and late times give every activity its window.",
  "From the event times you get four times for every activity. Its earliest start is the early time at its start event. Its latest finish is the late time at its end event. Then add the duration to the earliest start for the earliest finish. And take the duration away from the latest finish for the latest start. These are exactly the numbers you need for floats and charts.",
  "The total float of an activity is its latest finish, minus its earliest start, minus its duration. It's how long the activity can be delayed without delaying the whole project. Critical activities have zero float. Join them up and you get the critical path, the longest route through the network. And here's the surprising part: there can be more than one critical path.",
  "A Gantt chart, also called a cascade chart, draws the plan against time. Each activity is a bar starting at its earliest start, and its float is shown as a dotted box after it. Critical activities have no float, so they run in a line along the top. Have a look: you can see at a glance which jobs have room to move.",
  "Now workers. A resource histogram shows how many workers are needed in each time unit, if every activity starts as early as possible. Have a look at this one: it's busy at the start and quiet at the end. Resource levelling uses the floats to slide activities later, to smooth out the peaks. You can only move an activity within its float, or you'll delay the whole project.",
  "So how many workers do you need? A lower bound is the total of all the activity times, divided by the length of the critical path, rounded up. But it isn't always achievable, because of the order the jobs must come in. To build a schedule, whenever a worker is free, give them the available activity with the smallest latest finish time, since that's the most urgent. Then check that the project still finishes on time."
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
  },
  {
   "q": "In the same project, with event times as found, activity $D$ (duration $3$) runs from an event with early time $2$ to an event with late time $7$. Find its earliest finish and its latest start.",
   "steps": [
    "\\text{earliest start} = 2,\\quad \\text{earliest finish} = 2 + 3 = 5",
    "\\text{latest finish} = 7,\\quad \\text{latest start} = 7 - 3 = 4"
   ],
   "a": "5,\\ 4",
   "say": [
    "D can start at two at the earliest, so it can finish at five at the earliest.",
    "It must finish by seven, so it must start by four at the latest."
   ]
  },
  {
   "q": "Activity $C$ depends on $A$ only, and activity $D$ depends on both $A$ and $B$. Explain why the network needs a dummy.",
   "steps": [
    "C \\text{ and } D \\text{ share the predecessor } A \\text{, but only } D \\text{ needs } B",
    "D \\text{ starts at the end event of } B \\text{; a dummy from the end of } A \\text{ to that event}",
    "\\text{so } D \\text{ waits for } A \\text{ and } B \\text{, while } C \\text{ waits for } A \\text{ only}"
   ],
   "a": "\\text{a dummy from the end of } A \\text{ to the end of } B",
   "say": [
    "C and D share the predecessor A, but only D needs B as well.",
    "So D starts from the event at the end of B, and a dummy runs from the end of A into that event.",
    "Now D waits for both A and B, while C waits for A alone."
   ]
  }
 ]
});
