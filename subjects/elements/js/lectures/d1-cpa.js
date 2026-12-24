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

/* The video, written by hand: short parts, one syllabus point each, in specification order (js/vx/build.js plays them). */
(function () {
  /* the project: A - 4, B - 6, C A 3, D A 5, E B,C 4, F C 6, G E 3, H D,F 5 (a dummy from event 3 to event 4) */
  const N = {1: [0.6, 5], 2: [2.8, 8.4], 3: [5, 5.8], 4: [4.2, 1.8], 5: [7.4, 1.8], 6: [7.6, 8.4], 7: [9.6, 5]};
  const RAD = 0.42;
  const node = (n, P, o) => [Object.assign({circle: [P[n], RAD], color: 'white', id: 'n' + n}, o || {}), {label: P[n], text: '$' + n + '$', anchor: 'c', color: 'white'}];
  const nodes = (list, P) => [].concat(...[...list].map(n => node(n, P || N)));
  /* an activity: an arrow between the circles, labelled like A(4); a dummy is dashed */
  const arc = (i, j, lab, o, P) => { P = P || N; const p = P[i], q = P[j], L = Math.hypot(q[0] - p[0], q[1] - p[1]), u = [(q[0] - p[0]) / L, (q[1] - p[1]) / L];
    return Object.assign({vector: [[p[0] + u[0] * RAD, p[1] + u[1] * RAD], [q[0] - u[0] * RAD, q[1] - u[1] * RAD]], color: 'blue', id: 'a' + i + j}, lab ? {label: lab} : {}, o || {}); };
  const ACTS = [[1, 2, 'A(4)'], [1, 4, 'B(6)'], [2, 3, 'C(3)'], [2, 6, 'D(5)'], [4, 5, 'E(4)'], [3, 6, 'F(6)'], [5, 7, 'G(3)'], [6, 7, 'H(5)']];
  /* where each activity's name sits, clear of the other arcs and the event times */
  const LBL = {A: [1.2, 7.05], B: [2.0, 2.95], C: [3.45, 6.7], D: [5.2, 8.9], E: [5.8, 2.3], F: [6.8, 6.65], G: [8.7, 2.75], H: [9.3, 7.2]};
  const act = a => { const [i, j, l] = ACTS.find(x => x[2][0] === a); return [arc(i, j), {label: LBL[a], text: '$' + a + '\\,(' + l.slice(2, -1) + ')$', anchor: 'c', color: 'blue', id: 'L' + a}]; };
  const network = () => nodes('1234567').concat(...'ABCDEFGH'.split('').map(act), [arc(3, 4, '', {dashed: true, color: 'muted'})]);
  /* event times in two boxes by each node: early | late */
  const TP = {1: [0.6, 6.05], 2: [2.8, 9.45], 3: [6.35, 4.95], 4: [4.2, 0.75], 5: [7.4, 0.75], 6: [7.6, 9.45], 7: [9.75, 3.95]};
  /* the early time on the left, the late time (drawn in the backward pass) on the right */
  const times = (n, e, l) => l == null ? {label: [TP[n][0] - 0.5, TP[n][1]], text: '$\\boxed{' + e + '}$', anchor: 'c', color: 'yellow', id: 'e' + n}
    : {label: [TP[n][0] + 0.5, TP[n][1]], text: '$\\boxed{' + l + '}$', anchor: 'c', color: 'orange', id: 'l' + n};
  const E = {1: 0, 2: 4, 3: 7, 4: 7, 5: 11, 6: 13, 7: 18}, L = {1: 0, 2: 4, 3: 7, 4: 11, 5: 15, 6: 13, 7: 18};
  /* Gantt chart rows: [activity, start, duration, float, row] */
  const GANTT = [['A', 0, 4, 0, 5], ['C', 4, 3, 0, 5], ['F', 7, 6, 0, 5], ['H', 13, 5, 0, 5], ['B', 0, 6, 5, 4], ['D', 4, 5, 4, 3], ['E', 7, 4, 4, 2], ['G', 11, 3, 4, 1]];
  const bar = ([a, s, d, f, r], col) => [{rect: [[s, r - 0.35], d, 0.7], fill: true, color: col || (f ? 'blue' : 'green'), label: '$' + a + '$', id: 'g' + a}]
    .concat(f ? [{rect: [[s + d, r - 0.35], f, 0.7], color: 'muted', dashed: true, id: 'f' + a}] : []);
  /* the resource histogram, one worker per activity: workers in each unit of time */
  const HES = [2, 2, 2, 2, 3, 3, 2, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1], HLEV = Array(18).fill(2);
  /* the two workers' schedule: [activity, start, duration, worker] */
  const SCHED = [['A', 0, 4, 1], ['B', 0, 6, 2], ['C', 4, 3, 1], ['D', 6, 5, 2], ['F', 7, 6, 1], ['E', 11, 4, 2], ['H', 13, 5, 1], ['G', 15, 3, 2]];
  const job = ([a, s, d, w], col) => ({rect: [[s, (w === 1 ? 2 : 1) - 0.35], d, 0.7], fill: true, color: col || 'blue', label: '$' + a + '$', id: 'w' + a});
  /* a small network for the dummy parts */
  const M = {1: [0.8, 5], 2: [4, 8.2], 3: [4, 1.8], 4: [8, 5]};

  EL.lec.specs['d1-cpa'].video = { asks: 2, scenes: [
    /* ---------------- Part 1: activity networks ---------------- */
    { part: 'Activity networks', k: [0], layout: 'split',
      figure: { view: [0, 10.4, 0, 10.2], axes: false, grid: false, equal: true },
      beats: [
        { say: "So today, we're going to plan a project made of many jobs, where some jobs can't start until others are finished. And by the end, you'll be able to draw the project as a network, find the shortest time it can take, see which jobs can't be delayed, and decide how many workers you need.",
          do: [{title: 'Activity networks'}, {draw: network()}] },
        { say: "Think about building a shed. You can't put the roof on before the walls are up. But you could paint the door while the base is setting. Which jobs depend on which? That's what a precedence table records.",
          do: [{text: 'You cannot roof the shed before the walls are up.', id: 'h'}, {clear: 'figure'},
            {draw: [{rect: [[0.3, 6.5], 2.6, 1], color: 'white', label: 'Base'}, {seg: [[2.9, 7], [3.9, 7]], arrow: true, color: 'muted'}, {rect: [[3.9, 6.5], 2.6, 1], color: 'white', label: 'Walls'}, {seg: [[6.5, 7], [7.5, 7]], arrow: true, color: 'muted'}, {rect: [[7.5, 6.5], 2.6, 1], color: 'white', label: 'Roof'},
              {seg: [[1.6, 6.5], [1.6, 4.4], [3.9, 4.4]], arrow: true, color: 'muted'}, {rect: [[3.9, 3.9], 4, 1], color: 'green', label: 'Paint the door'}, {label: [5.9, 3.2], text: 'can run at the same time as Walls', anchor: 'c', color: 'muted'}]}] },
        { say: "Here's our project. Eight activities, A to H, with how long each takes in days, and their immediate predecessors: the activities that must be finished just before each one starts.",
          do: [{clear: 'all'}, {title: 'The precedence table'}, {table: [['Activity', 'Immediately preceded by', 'Days'], ['$A$', '–', '4'], ['$B$', '–', '6'], ['$C$', '$A$', '3'], ['$D$', '$A$', '5'], ['$E$', '$B, C$', '4'], ['$F$', '$C$', '6'], ['$G$', '$E$', '3'], ['$H$', '$D, F$', '5']]}] },
        { say: "We draw it as an activity on arc network. Each activity is an arrow, called an arc. Each node is an event: the moment some activities have all finished, and others can begin.",
          do: [{clear: 'board'}, {title: 'Activity on arc'}, {list: ['Each **activity** is an arc.', 'Each **event** is a node.', 'An activity starts at the event where all its predecessors end.']},
            {draw: nodes('12', {1: [2, 5], 2: [8, 5]}).concat([arc(1, 2, '', {id: 'demo'}, {1: [2, 5], 2: [8, 5]}), {label: [5, 5.4], text: 'activity $A\\,(4)$', anchor: 'n', color: 'blue'}, {label: [2, 4.4], text: 'event', anchor: 's', color: 'muted'}, {label: [8, 4.4], text: 'event', anchor: 's', color: 'muted'}])}] },
        { say: "Event one is the start. A and B have no predecessors, so both leave event one.",
          do: [{clear: 'figure'}, {draw: nodes('124')}, {draw: [].concat(act('A'), act('B'))}] },
        { say: "C and D both follow A, so both leave event two, the end of A.",
          do: [{draw: nodes('36')}, {draw: [].concat(act('C'), act('D'))}] },
        { say: "F follows C only, so it leaves event three. E needs both B and C, so it leaves event four, where B ends. We'll see how C gets to event four in the next part.",
          do: [{draw: nodes('5')}, {draw: [].concat(act('F'), act('E'))}] },
        { say: "H needs D and F. Both end at event six, so H leaves event six. G follows E, from event five. And G and H both end at event seven, the finish.",
          do: [{draw: nodes('7')}, {draw: [].concat(act('H'), act('G'))}] },
        { say: "So why do the arrows run between events rather than activities? Because an event is a single moment that every later activity can point to. One node can say: everything coming in is done, so everything going out may begin.",
          do: [{text: 'An event: everything arriving has finished, so everything leaving may start.', id: 'why'}, {box: 'why'}, {highlight: 'n6'}, {highlight: 'a26', at: 3}, {highlight: 'a36', at: 3}, {highlight: 'a67', at: 6}], pause: 1.2 },
        { say: "Exams also go backwards: write the precedence table from a network. For each arc, look at the arcs coming into its start node. Those are its immediate predecessors.",
          do: [{text: 'Network to table: the arcs into an activity\'s start node are its predecessors.', id: 'back', tone: 'accent'}, {highlight: 'a67'}, {highlight: 'a26', at: 4}, {highlight: 'a36', at: 4}, {math: 'H \\text{ starts at event } 6: \\ \\text{preceded by } D, F', id: 'egH', at: 4}] },
        { say: "Your turn. In a network, P goes from event one to two, Q from one to three, R from two to three, S from two to four, and T from three to four. Write the precedence table.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: nodes('1234', M)}, {draw: [arc(1, 2, '$P$', {}, M), arc(1, 3, '$Q$', {}, M), arc(2, 3, '$R$', {}, M), arc(2, 4, '$S$', {}, M), arc(3, 4, '$T$', {}, M)]}, {try: 'Pause the video and try: write the precedence table for this network.', seconds: 30}] },
        { say: "P and Q start at event one, so they have no predecessors. R and S start at event two, where P ends. T starts at event three, where Q and R end.",
          do: [{answer: '$P$: –, $Q$: –, $R$: $P$, $S$: $P$, $T$: $Q, R$'}], pause: 1.4 },
        { say: "Here's the usual slip: listing every activity that comes earlier, rather than the immediate ones. T comes after P, but only through R. So P is not an immediate predecessor of T.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'T: \\ P, Q, R', id: 'bad'}, {strike: 'bad'}, {highlight: 'a34'}, {highlight: 'a13', at: 3}, {highlight: 'a23', at: 3}, {math: 'T: \\ Q, R', id: 'good'}] },
        { say: "So the takeaway: activities are arcs, events are nodes, and each activity leaves the event where all its immediate predecessors end.",
          do: [{text: 'Activities are arcs; events are nodes. Each activity leaves the event where its predecessors end.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 2: dummies ---------------- */
    { part: 'Dummy activities', k: [1], layout: 'split',
      figure: { view: [0, 10.4, 0, 10.2], axes: false, grid: false, equal: true },
      beats: [
        { say: "Back to our project. E needs both B and C. F needs only C. That's awkward. If C ended where B ends, F would have to wait for B too, which isn't true.",
          do: [{title: 'Dummy activities'}, {draw: network().filter(x => x.id !== 'a34')}] },
        { say: "So C ends at event three, where F starts. And we draw a dotted arrow from event three to event four. It's called a dummy.",
          do: [{draw: arc(3, 4, '', {dashed: true, color: 'orange', id: 'dm'})}, {highlight: 'dm'}] },
        { say: "A dummy isn't a real job. It takes no time and uses no workers. It only carries a dependence: event four can't happen until event three has.",
          do: [{text: 'A **dummy**: zero duration. It only shows a dependence.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.2 },
        { say: "So now E, leaving event four, waits for B directly and for C through the dummy. But F, leaving event three, waits only for C. Exactly what the table says.",
          do: [{list: ['$E$ waits for $B$, and for $C$ through the dummy.', '$F$ waits only for $C$.']}, {highlight: 'a45'}, {highlight: 'a14', at: 1.5}, {highlight: 'dm', at: 2.5}, {highlight: 'a36', at: 5}] },
        { say: "So when do you need a dummy like this? When two activities share some of their predecessors, but not all of them. E and F share C, but only E needs B.",
          do: [{text: 'Shared **some** but not **all** predecessors: use a dummy.', id: 'r1'}, {math: 'E: \\ B, C \\qquad F: \\ C', id: 'r1m', note: 'they share $C$; only $E$ needs $B$'}, {highlight: 'a23'}] },
        { say: "There's a second reason for dummies. Every activity must be named by its start and end events. Two arcs from the same event to the same event would be indistinguishable.",
          do: [{clear: 'all'}, {title: 'The second reason'}, {draw: nodes('124', M)}, {draw: [{seg: [[1.25, 5.2], [3.6, 7.95]], color: 'blue', arrow: true, label: '$S$'}, Object.assign({seg: (() => { const pts = []; for (let k = 0; k <= 12; k++) { const t = k / 12; pts.push([4.4 + 3.2 * t, 8.2 - 3.2 * t + 1.2 * Math.sin(Math.PI * t)]); } return pts; })()}, {color: 'blue', arrow: true, id: 'pp'}), {label: [6.5, 8.3], text: '$P$', anchor: 'c', color: 'blue'}, {seg: [[4.4, 7.9], [7.6, 5.3]], color: 'blue', arrow: true, id: 'qq'}, {label: [5.55, 6.25], text: '$Q$', anchor: 'c', color: 'blue', id: 'qL'}]}] },
        { say: "Say P and Q both follow S, and both must finish before the end. Drawn like this, both are activity two to four. There's no way to tell them apart.",
          do: [{text: '$P$ and $Q$ would both be activity $(2, 4)$.', id: 'clash'}, {highlight: 'qq'}] },
        { say: "So give Q its own end event, three, and add a dummy from three to four. Now P is two to four, Q is two to three, and every activity has its own pair of events.",
          do: [{fade: 'qq'}, {fade: 'qL'}, {draw: [node(3, M)[0], node(3, M)[1], arc(2, 3, '$Q$', {}, M), arc(3, 4, '', {dashed: true, color: 'orange'}, M)]}, {text: 'Each activity has its own start and end events.', id: 'r2', tone: 'accent'}, {box: 'r2'}], pause: 1.2 },
        { say: "Your turn. Draw the network for this table. A has no predecessors, B has none, C follows A and B, and D follows B only.",
          t: 'Your turn: $A$ –, $B$ –, $C$ follows $A$ and $B$, $D$ follows $B$ only.',
          do: [{clear: 'all'}, {title: 'Your turn'}, {table: [['Activity', 'Preceded by'], ['$A$', '–'], ['$B$', '–'], ['$C$', '$A, B$'], ['$D$', '$B$']]}, {try: 'Pause the video and try: draw the activity network. Where is the dummy?', seconds: 40}] },
        { say: "C and D share B, but only C needs A. So A ends at event two, B at event three, and a dummy runs from three to two. C leaves event two, and D leaves event three.",
          do: [{draw: nodes('1234', M)}, {draw: [arc(1, 2, '$A$', {}, M), arc(1, 3, '$B$', {}, M), arc(3, 2, '', {dashed: true, color: 'orange'}, M), arc(2, 4, '$C$', {}, M), arc(3, 4, '$D$', {}, M)]}, {answer: 'A dummy from event $3$ to event $2$.'}], pause: 1.4 },
        { say: "Here's the usual slip: giving a dummy a duration, or putting a worker on it. A dummy carries a dependence and nothing else.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: '\\text{dummy} = 2 \\text{ days}', id: 'bad'}, {strike: 'bad'}, {math: '\\text{dummy} = 0', id: 'good', note: 'no time, no workers'}] },
        { say: "So the takeaway: use a dummy when activities share some but not all predecessors, or when two activities would have the same start and end events. Dummies have zero duration.",
          do: [{text: 'Dummies: zero duration, only dependences. Use them for shared-but-not-all predecessors, and for unique arcs.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 3: early and late event times ---------------- */
    { part: 'Early and late event times', k: [2, 3], layout: 'split',
      figure: { view: [0, 10.4, 0, 10.2], axes: false, grid: false, equal: true },
      beats: [
        { say: "How long will the whole project take? Not the total of all the durations, because some jobs run at the same time. Let's find out with two passes through the network.",
          do: [{title: 'The forward pass'}, {draw: network()}] },
        { say: "Each event gets an early time: the earliest it can happen. Event one, the start, is at zero.",
          do: [{text: 'Early time: the earliest the event can happen.', id: 'd1', tone: 'accent'}, {draw: times(1, 0)}] },
        { say: "Event two happens when A finishes: zero plus four, day four. Event three is when C finishes: four plus three, seven.",
          t: 'Event 2: $0 + 4 = 4$. Event 3: $4 + 3 = 7$.',
          do: [{draw: [times(2, 4), times(3, 7)]}] },
        { say: "Event four needs both B and the dummy. B gets there at zero plus six, day six. The dummy gets there at seven plus zero, day seven. Event four can't happen until both have, so we take the larger: seven.",
          t: 'Event 4: $\\max(0 + 6, \\ 7 + 0) = 7$.',
          do: [{math: 'e_4 = \\max(0 + 6,\\ 7 + 0) = 7', id: 'f4'}, {draw: times(4, 7)}, {highlight: 'f4'}], pause: 1.2 },
        { say: "That's the rule of the forward pass. The early time of an event is the largest of early time plus duration, over all the activities coming into it.",
          do: [{math: 'e_j = \\max\\,(e_i + d)', id: 'rule', note: 'over arcs into $j$'}, {box: 'rule'}], pause: 1.2 },
        { say: "Event five is seven plus four, eleven. Event six needs D and F: four plus five is nine, but seven plus six is thirteen. Thirteen. And event seven: eleven plus three is fourteen, thirteen plus five is eighteen. So eighteen.",
          t: '$e_5 = 11$, $e_6 = \\max(9, 13) = 13$, $e_7 = \\max(14, 18) = 18$.',
          do: [{draw: [times(5, 11), times(6, 13), times(7, 18)]}, {math: 'e_6 = \\max(9, 13) = 13, \\quad e_7 = \\max(14, 18) = 18', id: 'f7'}] },
        { say: "So the whole project takes at least eighteen days, however hard everyone works. Now the backward pass.",
          do: [{clear: 'board'}, {title: 'The backward pass'}, {math: '\\text{minimum project time} = 18', id: 'm'}, {box: 'm'}], pause: 1.2 },
        { say: "Each event also gets a late time: the latest it can happen without delaying the finish. We start at the end. Event seven's late time is eighteen too.",
          do: [{text: 'Late time: the latest the event can happen without delaying the project.', id: 'd2', tone: 'accent'}, {draw: times(7, 18, 18)}] },
        { say: "Now work backwards. Event six must leave time for H, five days, so its late time is eighteen minus five, thirteen. Event five must leave time for G: eighteen minus three, fifteen.",
          t: '$l_6 = 18 - 5 = 13$, $l_5 = 18 - 3 = 15$.',
          do: [{draw: [times(6, 13, 13), times(5, 11, 15)]}] },
        { say: "Event four must leave time for E: fifteen minus four, eleven.",
          t: '$l_4 = 15 - 4 = 11$.',
          do: [{draw: times(4, 7, 11)}] },
        { say: "Event three has two arcs leaving it: F and the dummy. F needs it by thirteen minus six, seven. The dummy needs it by eleven minus zero, eleven. It has to satisfy both, so we take the smaller: seven.",
          t: '$l_3 = \\min(13 - 6, \\ 11 - 0) = 7$.',
          do: [{math: 'l_3 = \\min(13 - 6,\\ 11 - 0) = 7', id: 'b3'}, {draw: times(3, 7, 7)}, {highlight: 'b3'}], pause: 1.2 },
        { say: "That's the rule of the backward pass. The late time of an event is the smallest of late time minus duration, over all the activities leaving it.",
          do: [{math: 'l_i = \\min\\,(l_j - d)', id: 'rule2', note: 'over arcs out of $i$'}, {box: 'rule2'}], pause: 1.2 },
        { say: "Event two: C needs seven minus three, four, and D needs thirteen minus five, eight. Smaller: four. Event one: A needs four minus four, zero, and B needs eleven minus six, five. Zero, as it should be.",
          t: '$l_2 = \\min(4, 8) = 4$, $l_1 = \\min(0, 5) = 0$.',
          do: [{draw: [times(2, 4, 4), times(1, 0, 0)]}, {math: 'l_2 = \\min(4, 8) = 4, \\quad l_1 = \\min(0, 5) = 0', id: 'b1'}] },
        { say: "Why the largest going forwards, and the smallest going back? Going forwards, an event waits for its slowest incoming activity. Going back, an event must be early enough for its most urgent outgoing one.",
          do: [{text: 'Forwards: wait for the slowest. Backwards: be ready for the most urgent.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "And a good check: the backward pass must come back to zero at the start. If it doesn't, there's a slip somewhere.",
          do: [{math: 'l_1 = 0 \\ \\checkmark', id: 'chk', note: 'the backward pass returns to $0$'}, {highlight: 'l1'}] },
        { say: "Your turn. Suppose F took eight days instead of six. What would the early time of event six, and the minimum project time, become?",
          do: [{try: 'Pause the video and try: if $F$ took $8$ days, find $e_6$ and the minimum project time.', seconds: 30}] },
        { say: "Event six would be the larger of four plus five and seven plus eight. That's fifteen. Then event seven is the larger of eleven plus three and fifteen plus five, which is twenty. So twenty days.",
          t: '$e_6 = \\max(9, 15) = 15$, $e_7 = \\max(14, 20) = 20$.',
          do: [{answer: '$e_6 = 15$; project time $20$ days.'}], pause: 1.4 },
        { say: "Here's the usual slip: taking the smaller value in the forward pass. At event four, B arrives at six, but the dummy at seven. Event four can't happen at six, because E would start before C is done.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'e_4 = \\min(6, 7) = 6', id: 'bad'}, {strike: 'bad'}, {highlight: 'n4'}, {highlight: 'a14', at: 2}, {highlight: 'a34', at: 3.5}] },
        { say: "So the takeaway: forward pass, take the largest. Backward pass, take the smallest.",
          do: [{text: 'Forward pass: the **largest** $e_i + d$. Backward pass: the **smallest** $l_j - d$.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 4: float and the critical path ---------------- */
    { part: 'Float and the critical path', k: [4, 5], layout: 'split',
      figure: { view: [0, 10.4, 0, 10.2], axes: false, grid: false, equal: true },
      beats: [
        { say: "Which activities can afford to slip, and which can't slip at all without delaying the whole project? The event times tell us.",
          do: [{title: 'Float'}, {draw: network()}, {draw: [].concat(...Object.keys(E).map(n => [times(n, E[n]), times(n, E[n], L[n])]))}] },
        { say: "Take an activity from event i to event j, with duration d. It can start as soon as event i happens. So its earliest start is the early time of i.",
          t: 'Activity $(i, j)$, duration $d$. Earliest start $=$ early time of $i$.',
          do: [{math: '\\text{earliest start} = e_i', id: 'r1'}] },
        { say: "And it must be finished by the latest time of event j. So its latest finish is the late time of j.",
          do: [{math: '\\text{latest finish} = l_j', id: 'r2'}] },
        { say: "From those, the earliest finish is the earliest start plus d, and the latest start is the latest finish minus d.",
          do: [{math: '\\text{earliest finish} = e_i + d, \\quad \\text{latest start} = l_j - d', id: 'r3'}] },
        { say: "The activity has a window from its earliest start to its latest finish. If the window is longer than the activity, there's room to spare. That spare time is the total float.",
          do: [{math: '\\text{total float} = l_j - e_i - d', id: 'fl'}, {box: 'fl'}], pause: 1.4 },
        { say: "Let's do B, from event one to event four, six days. Its window runs from zero to eleven. That's eleven days for a six day job. So B has five days of float.",
          t: '$B$: $11 - 0 - 6 = 5$.',
          do: [{clear: 'board'}, {title: 'Float for each activity'}, {math: 'B: \\ 11 - 0 - 6 = 5', id: 'fB'}, {draw: arc(1, 4, '', {color: 'orange', id: 'hB'})}, {highlight: 'hB'}] },
        { say: "D, from two to six, five days: thirteen minus four minus five, four. E: fifteen minus seven minus four, four. G: eighteen minus eleven minus three, four.",
          t: '$D$: $13 - 4 - 5 = 4$. $E$: $15 - 7 - 4 = 4$. $G$: $18 - 11 - 3 = 4$.',
          do: [{fade: 'hB'}, {math: 'D: 4, \\quad E: 4, \\quad G: 4', id: 'fD'}] },
        { say: "And A, C, F and H? A: four minus zero minus four, zero. C: seven minus four minus three, zero. F: thirteen minus seven minus six, zero. H: eighteen minus thirteen minus five, zero.",
          do: [{math: 'A, C, F, H: \\ 0', id: 'f0'}, {box: 'f0'}] },
        { say: "Activities with zero float are critical. Any delay to them delays the whole project. Together they make the critical path: A, C, F, H, which adds up to four plus three plus six plus five, eighteen days. The project time.",
          t: 'Critical: $A, C, F, H$: $4 + 3 + 6 + 5 = 18$.',
          do: [{draw: [arc(1, 2, '', {color: 'pink', id: 'c1'}), arc(2, 3, '', {color: 'pink', id: 'c2'}), arc(3, 6, '', {color: 'pink', id: 'c3'}), arc(6, 7, '', {color: 'pink', id: 'c4'})]}, {text: '**Critical**: zero float. The critical path $A\\,C\\,F\\,H$ takes $18$ days.', id: 'crit', tone: 'accent'}, {box: 'crit'}], pause: 1.4 },
        { say: "So why must the critical path be the longest path through the network? Because every activity on it starts the moment it can, and finishes just in time. There's no slack anywhere along it. Any longer path would make the project longer.",
          do: [{text: 'The critical path is the longest route from start to finish.', id: 'why'}, {math: 'ACFH = 18; \\ \\ ADH = 14, \\ ACEG = 14, \\ BEG = 13', id: 'paths', note: 'every other path is shorter'}, {highlight: 'c1'}, {highlight: 'c2'}, {highlight: 'c3'}, {highlight: 'c4'}] },
        { say: "A quick check for critical events: their early and late times are equal. But careful: an activity between two critical events isn't always critical. Check its float.",
          do: [{clear: 'board'}, {title: 'Critical events'}, {math: 'e = l \\text{ at events } 1, 2, 3, 6, 7', id: 'ce'}, ...['n1', 'n2', 'n3', 'n6', 'n7'].map((n, i) => ({highlight: n, at: 1 + 0.4 * i})), {math: 'D: \\ 2 \\to 6, \\text{ float } 4', id: 'dnc', note: 'between critical events, but not critical', at: 6}, {highlight: 'a26', at: 6}] },
        { say: "Your turn. Find the earliest finish and the latest start of activity D.",
          do: [{highlight: 'a26'}, {try: 'Pause the video and try: the earliest finish and latest start of $D$.', seconds: 25}] },
        { say: "D starts at event two, early time four, and takes five days, so its earliest finish is nine. Its latest finish is thirteen, so its latest start is eight.",
          t: 'Earliest finish $4 + 5 = 9$. Latest start $13 - 5 = 8$.',
          do: [{answer: 'Earliest finish $9$, latest start $8$.'}], pause: 1.4 },
        { say: "Here's the usual slip: using the early time of the end event instead of the late time. For D, that gives thirteen minus four minus five, which happens to work here. But for E, it would give eleven minus seven minus four, zero. Wrong: E has four days of float.",
          do: [{text: 'The usual slip', tone: 'accent'}, {highlight: 'a45'}, {math: 'E: \\ e_5 - e_4 - 4 = 0', id: 'bad'}, {strike: 'bad'}, {math: 'E: \\ l_5 - e_4 - 4 = 15 - 7 - 4 = 4', id: 'good'}] },
        { say: "So the takeaway: total float is the latest finish minus the earliest start minus the duration. Zero float means critical.",
          do: [{text: 'Float $= l_j - e_i - d$. Zero float: critical.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 5: Gantt charts ---------------- */
    { part: 'Gantt charts', k: [6], layout: 'split',
      figure: { view: [-0.5, 18.8, -0.4, 6.2], axes: 'x', grid: false },
      beats: [
        { say: "Numbers in boxes are hard to read at a glance. A Gantt chart, also called a cascade chart, shows the whole plan against time.",
          do: [{title: 'Gantt charts'}, {draw: [{rect: [[0, 4.65], 4, 0.7], fill: true, color: 'green', label: 'a job'}, {rect: [[4, 3.65], 6, 0.7], fill: true, color: 'blue', label: 'the next'}, {label: [9, 1.2], text: 'time $\\to$', anchor: 'c', color: 'muted'}]}] },
        { say: "Each activity is a bar that starts at its earliest start time. The critical activities run along the top, one after another, with no gaps: A, C, F, H.",
          do: [{clear: 'figure'}, {draw: [].concat(...GANTT.slice(0, 4).map(r => bar(r)))}, {text: 'Critical activities along the top row.', id: 'r1'}] },
        { say: "Then the others, each on its own row. B from zero to six, followed by its float, five days, shown as a dotted box.",
          do: [{draw: bar(GANTT[4])}] },
        { say: "D from four to nine, then four days of float. E from seven to eleven, then four. And G from eleven to fourteen, then four.",
          do: [{draw: [].concat(bar(GANTT[5]), bar(GANTT[6]), bar(GANTT[7]))}] },
        { say: "So each activity can slide to the right within its dotted box without delaying the project. The end of the dotted box is its latest finish.",
          do: [{text: 'A bar may slide within its dotted float box.', id: 'r2', tone: 'accent'}, {box: 'r2'}], pause: 1.2 },
        { say: "But the floats aren't independent. If E slides right, G has to start later too, because G follows E. They share the same four days.",
          do: [{animate: {id: 'gE', to: {rect: [[9, 1.65], 4, 0.7]}, dur: 1.5}}, {animate: {id: 'gG', to: {rect: [[13, 0.65], 3, 0.7]}, dur: 1.5}, at: 1.5}, {text: '$E$ slides, so $G$ must slide too.', id: 'r3'}] },
        { say: "So why is a Gantt chart useful? You can read off, at any moment, which activities must be happening, and which may be happening. Draw a vertical line at that time and see which bars it crosses.",
          do: [{animate: {id: 'gE', to: {rect: [[7, 1.65], 4, 0.7]}, dur: 1}}, {animate: {id: 'gG', to: {rect: [[11, 0.65], 3, 0.7]}, dur: 1}}, {draw: {seg: [[8.5, -0.3], [8.5, 5.8]], color: 'orange', dashed: true, id: 'vt'}, at: 1.2}] },
        { say: "At time eight and a half, F must be happening, since it's critical. What about D? Its latest start is eight and its earliest finish is nine. However it's scheduled, it's running between eight and nine. So D must be happening too.",
          t: 'At $8.5$: $F$ is critical. $D$: latest start $8$, earliest finish $9$, so it must be running.',
          do: [{math: 'D: \\ \\text{latest start } 8 \\le 8.5 \\le 9 \\ \\text{earliest finish}', id: 'r4'}] },
        { say: "B and E may be happening, but they needn't be. B could have finished at six, and E could start as late as eleven.",
          do: [{text: 'At $t = 8.5$: $F$ and $D$ **must** be happening; $B$ and $E$ **may** be.', id: 'r5'}, {highlight: 'fB', at: 1}, {highlight: 'gE', at: 3.5}] },
        { say: "That's the rule. An activity must be happening at a time if that time lies between its latest start and its earliest finish.",
          do: [{text: '**Must** be happening at $t$: latest start $\\le t \\le$ earliest finish.', id: 'rule', tone: 'accent'}, {box: 'rule'}], pause: 1.2 },
        { say: "Your turn. Which activities must be happening at time five and a half? Must, not may.",
          do: [{fade: 'vt'}, {draw: {seg: [[5.5, -0.3], [5.5, 5.8]], color: 'orange', dashed: true}}, {try: 'Pause the video and try: which activities **must** be happening at $t = 5.5$?', seconds: 30}] },
        { say: "C must, because it's critical. B too: its latest start is five and its earliest finish is six, so it's running at five and a half whatever we do. D's latest start is eight, so it needn't have started.",
          t: '$C$ is critical. $B$: latest start $5$, earliest finish $6$. $D$ can start as late as $8$.',
          do: [{answer: '$B$ and $C$.'}], pause: 1.4 },
        { say: "Here's the usual slip: drawing a bar from its latest start, or putting the float before the bar. The bar starts at the earliest start, and the float comes after.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Float drawn before the bar.', id: 'bad'}, {strike: 'bad'}, {highlight: 'gB', at: 3}, {highlight: 'fB', at: 4.5}] },
        { say: "So the takeaway: in a Gantt chart, each bar starts at its earliest start, its float follows it, and the critical activities run along the top.",
          do: [{text: 'Bars from the earliest start, then the float. Critical activities along the top.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 6: resource histograms ---------------- */
    { part: 'Resource histograms and levelling', k: [7], layout: 'split',
      figure: { view: [-0.5, 18.8, -0.4, 4.2], axes: true, grid: false, axisLabels: ['t', '\\text{workers}'] },
      beats: [
        { say: "Every activity needs people. Suppose each one needs one worker. How many workers do we need each day? A resource histogram shows it.",
          do: [{title: 'Resource histograms'}, {draw: {bars: {values: [1, 2, 2, 3, 1], x0: 6.5, width: 1}, color: 'muted'}}, {draw: {label: [9, 3.7], text: 'workers busy each day', anchor: 'c', color: 'muted'}}] },
        { say: "If every activity starts at its earliest start, count how many are running in each day. From zero to four, A and B: two workers.",
          do: [{clear: 'figure'}, {draw: {bars: {values: HES.slice(0, 4).concat(Array(14).fill(0)), x0: 0.5, width: 1}, color: 'blue', id: 'hist'}}] },
        { say: "From four to six, B, C and D: three. Then two, then D, E and F make three again. Then two for a while, and just H at the end: one.",
          do: [{animate: {id: 'hist', to: {bars: {values: HES}}, dur: 2}}, {math: '2, 2, 2, 2, 3, 3, 2, 3, 3, 2, 2, 2, 2, 2, 1, 1, 1, 1', id: 'h1'}] },
        { say: "So we'd need three workers, but on most days only two are busy, and at the end only one. Can we smooth out the peaks?",
          do: [{text: 'Peaks of $3$, but often only $2$ or $1$ busy.', id: 'p'}, {draw: {seg: [[-0.3, 3], [18.4, 3]], color: 'pink', dashed: true, id: 'pk'}}, {draw: {label: [6.5, 3.55], text: 'peaks of $3$', anchor: 'c', color: 'pink', id: 'pkl'}}] },
        { say: "That's resource levelling: use the float to move activities later, so the histogram becomes flatter, without delaying the project.",
          do: [{text: '**Resource levelling**: use float to move activities and smooth the peaks.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.2 },
        { say: "Move D to start at six instead of four. Its latest start is eight, so that's allowed. Move E to start at eleven, its latest start. And G then starts at fifteen, its latest start too.",
          t: 'Start $D$ at $6$ (latest start $8$), $E$ at $11$, $G$ at $15$.',
          do: [{clear: 'board'}, {title: 'Levelling'}, {list: ['$D$: start at $6$ (latest start $8$)', '$E$: start at $11$ (latest start $11$)', '$G$: start at $15$ (latest start $15$)']},
            {animate: {id: 'hist', to: {bars: {values: [2, 2, 2, 2, 2, 2, 2, 3, 3, 3, 3, 2, 2, 2, 1, 1, 1, 1]}}, dur: 1.5}, at: 1}, {animate: {id: 'hist', to: {bars: {values: HLEV}}, dur: 1.5}, at: 6.5}] },
        { say: "Now look. Two workers every single day, and the project still finishes at eighteen.",
          do: [{animate: {id: 'hist', to: {bars: {values: HLEV}}, dur: 2.5}}, {fade: 'pk'}, {fade: 'pkl'}, {draw: {seg: [[-0.3, 2], [18.4, 2]], color: 'green', dashed: true, id: 'lv2'}}, {math: '2 \\text{ workers every day}', id: 'lv'}, {box: 'lv'}], pause: 1.4 },
        { say: "But notice the cost. E and G now start at their latest times, so they've used up all their float. If either slips now, the project is late.",
          do: [{text: 'Using float removes the safety margin: $E$ and $G$ are now effectively critical.', tone: 'muted'}, {math: 'E: 11 = \\text{latest start}, \\quad G: 15 = \\text{latest start}', id: 'eg', note: 'no float left'}] },
        { say: "Why is two the best we could hope for? We'll see in the next part. The total work is thirty six worker days, in eighteen days.",
          do: [{math: '\\tfrac{36}{18} = 2', id: 'hint'}] },
        { say: "Your turn. In the first histogram, every activity at its earliest start, how many worker days are there from day four to day nine?",
          t: 'Your turn: worker days from $t = 4$ to $t = 9$, at earliest starts.',
          do: [{fade: 'lv2'}, {animate: {id: 'hist', to: {bars: {values: HES}}, dur: 1.5}}, {draw: {rect: [[4, 0], 5, 3.3], color: 'yellow', dashed: true}, at: 1.6}, {try: 'Pause the video and try: at earliest starts, how many worker days from $t = 4$ to $t = 9$?', seconds: 25}] },
        { say: "Three, three, two, three, three. That's fourteen worker days.",
          t: '$3 + 3 + 2 + 3 + 3 = 14$.',
          do: [{answer: '$3 + 3 + 2 + 3 + 3 = 14$'}], pause: 1.4 },
        { say: "Here's the usual slip: moving an activity beyond its float, or moving it before an activity it depends on has finished. Levelling must never break the precedence, or delay the end.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Start $G$ at $12$, before $E$ has finished.', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: a resource histogram counts the workers needed each day, and levelling uses float to flatten it.",
          do: [{text: 'Histogram: workers each day. Levelling: use float to flatten the peaks.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 7: workers and scheduling ---------------- */
    { part: 'How many workers, and scheduling', k: [8], layout: 'split',
      figure: { view: [-2, 18.8, -0.2, 3.2], axes: 'x', grid: false },
      beats: [
        { say: "Last question. What's the smallest number of workers that could finish this project in eighteen days? And how do we tell them what to do?",
          do: [{title: 'How many workers?'}, {draw: [{rect: [[0, 1.65], 18, 0.7], color: 'muted', dashed: true}, {rect: [[0, 0.65], 18, 0.7], color: 'muted', dashed: true}, {label: [-0.3, 2], text: '$W_1$', anchor: 'w', color: 'muted'}, {label: [-0.3, 1], text: '$W_2$', anchor: 'w', color: 'muted'}, {label: [9, 2.85], text: '$18$ days', anchor: 'c', color: 'muted'}]}] },
        { say: "Add up all the activity times: four, six, three, five, four, six, three and five. That's thirty six worker days of work.",
          t: '$4 + 6 + 3 + 5 + 4 + 6 + 3 + 5 = 36$.',
          do: [{math: '\\text{total activity time} = 36', id: 't'}] },
        { say: "And the project lasts eighteen days. So even if nobody is ever idle, we need thirty six over eighteen, two workers. That's a lower bound.",
          t: 'Lower bound $= \\lceil 36 \\div 18 \\rceil = 2$.',
          do: [{math: '\\left\\lceil \\tfrac{36}{18} \\right\\rceil = 2', id: 'lb', note: 'lower bound'}, {box: 'lb'}], pause: 1.4 },
        { say: "If the division doesn't come out exactly, round up. Thirty seven days of work in eighteen would need two point oh six, so three workers. And like bin packing, the bound might not be achievable.",
          do: [{math: '\\left\\lceil \\tfrac{37}{18} \\right\\rceil = \\lceil 2.06 \\rceil = 3', id: 'up', note: 'round up; the bound may not be achievable'}] },
        { say: "Now the scheduling rule. Whenever a worker is free, give them the available activity with the smallest latest finish time. That's the most urgent one.",
          do: [{clear: 'board'}, {title: 'Scheduling'}, {text: 'A free worker takes the available activity with the **smallest latest finish time**.', id: 'rule', tone: 'accent'}, {box: 'rule'},
            {table: [['', '$A$', '$B$', '$C$', '$D$'], ['Latest finish', '4', '11', '7', '13'], ['', '$E$', '$F$', '$G$', '$H$'], ['Latest finish', '15', '13', '18', '18']]}], pause: 1.2 },
        { say: "At time zero, A and B are available. Both workers are free. Worker one takes A, latest finish four, and worker two takes B.",
          do: [{draw: [job(SCHED[0], 'green'), job(SCHED[1])]}] },
        { say: "At four, worker one is free. C and D are available. C's latest finish is seven, D's is thirteen. So C.",
          do: [{draw: job(SCHED[2], 'green')}] },
        { say: "At six, worker two finishes B. What's available? E needs C, which isn't done until seven. So only D. Worker two takes D.",
          do: [{draw: job(SCHED[3])}] },
        { say: "At seven, worker one is free. E and F are available. F's latest finish is thirteen, E's is fifteen. So F first.",
          do: [{draw: job(SCHED[4], 'green')}] },
        { say: "At eleven, worker two finishes D and takes E. At thirteen, worker one takes H. And at fifteen, worker two takes G.",
          do: [{draw: [job(SCHED[5]), job(SCHED[6], 'green'), job(SCHED[7])]}] },
        { say: "Both workers finish at eighteen. Two workers, eighteen days. The lower bound is achieved, so this is the best possible.",
          do: [{math: '2 \\text{ workers, } 18 \\text{ days}', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "Why the smallest latest finish? It's the activity with the least room to wait. Doing the most urgent job first keeps the critical activities on time.",
          do: [{text: 'Most urgent first: the least room to wait.', id: 'why'}, ...['wA', 'wC', 'wF', 'wH'].map((w, i) => ({highlight: w, at: 2 + 0.5 * i}))] },
        { say: "Your turn. A project has activities totalling fifty worker hours, and its critical path is twelve hours. Find the lower bound for the number of workers.",
          t: 'Your turn: total $50$ hours, critical path $12$ hours. Lower bound?',
          do: [{clear: 'figure'}, {draw: [{rect: [[0, 2.45], 12, 0.5], fill: true, color: 'pink', label: 'critical path: $12$ h'}, {label: [15.5, 2.7], text: 'work: $50$ h', anchor: 'c', color: 'white'}]}, {try: 'Pause the video and try: total activity time $50$, critical path $12$. Lower bound for the workers?', seconds: 20}] },
        { say: "Fifty over twelve is four point one seven. Round up: five workers.",
          t: '$\\frac{50}{12} \\approx 4.17$, so $5$.',
          do: [{answer: '$\\lceil 4.17 \\rceil = 5$'}, {clear: 'figure'}, {draw: [0, 1, 2, 3, 4].map(k => ({rect: [[0, 0.05 + 0.5 * k], 12, 0.36], fill: true, color: k === 4 ? 'yellow' : 'blue', id: 'wr' + k})), at: 1}, {draw: {label: [6, 2.85], text: '$5 \\times 12 = 60 \\ge 50$', anchor: 'c', color: 'green', id: 'ok5'}, at: 2.5}], pause: 1.4 },
        { say: "Here's the usual slip: rounding the lower bound down. Four workers would manage only forty eight hours in twelve.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: '\\tfrac{50}{12} = 4.17 \\Rightarrow 4', id: 'bad'}, {strike: 'bad'}, {fade: 'wr4'}, {fade: 'ok5'}, {draw: {label: [6, 2.85], text: '$4 \\times 12 = 48 < 50$', anchor: 'c', color: 'pink'}}] },
        { say: "So the takeaway: the lower bound is the total activity time over the critical path length, rounded up. To schedule, give each free worker the available activity with the smallest latest finish time.",
          do: [{math: '\\left\\lceil \\tfrac{\\text{total activity time}}{\\text{critical path length}} \\right\\rceil', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
