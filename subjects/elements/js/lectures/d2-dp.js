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

/* The video, written by hand: one part per syllabus point, on one staged network drawn as it is explained.
   Checked: shortest S-B-E-T 14, longest S-A-D-T 20, minimax S-C-E-T 6, maximin S-A-D-T 5; walking table minimax H-K-M-Z 15. */
(function () {
  const P = {S: [0, 2.4], A: [2, 4.6], B: [2, 2.4], C: [2, 0.2], D: [4, 3.5], E: [4, 1.3], T: [6, 2.4]};
  const R = 0.3, w = {SA: 6, SB: 3, SC: 6, AD: 5, AE: 8, BD: 7, BE: 7, CD: 2, CE: 6, DT: 9, ET: 4};
  /* where each arc's value sits: a fraction along it, and a push to its left (negative: to its right) */
  const WL = {SA: [0.5, 0.27], SB: [0.5, 0.22], SC: [0.5, -0.27], AD: [0.35, 0.27], AE: [0.32, -0.27], BD: [0.32, 0.27], BE: [0.32, -0.27], CD: [0.3, 0.27], CE: [0.34, -0.27], DT: [0.5, 0.27], ET: [0.5, -0.27]};
  const VP = {S: [-0.1, 3.0], A: [2, 5.2], B: [1.55, 2.9], C: [2, -0.4], D: [4, 4.1], E: [4, 0.7], T: [6, 3.0]};
  const dir = e => { const [x0, y0] = P[e[0]], [x1, y1] = P[e[1]], L = Math.hypot(x1 - x0, y1 - y0); return [x0, y0, x1, y1, (x1 - x0) / L, (y1 - y0) / L]; };
  const ends = e => { const [x0, y0, x1, y1, ux, uy] = dir(e); return [[x0 + ux * R, y0 + uy * R], [x1 - ux * (R + 0.04), y1 - uy * (R + 0.04)]]; };
  const wpos = e => { const [x0, y0, x1, y1, ux, uy] = dir(e), [t, o] = WL[e]; return [x0 + t * (x1 - x0) - uy * o, y0 + t * (y1 - y0) + ux * o]; };
  const net = (vals) => ({draw: [...Object.keys(P).flatMap(v => [{circle: [P[v], R], color: 'white', id: 'n' + v}, {label: P[v], text: '$' + v + '$', anchor: 'c', id: 'v' + v}]),
    ...Object.keys(w).map(e => ({seg: ends(e), arrow: true, color: 'muted', id: e})),
    ...Object.keys(w).map(e => ({label: wpos(e), text: '$' + w[e] + '$', anchor: 'c', color: 'white', id: 'w' + e}))]});
  const val = (v, x, tag) => ({draw: {label: VP[v], text: '$' + x + '$', anchor: 'c', color: 'yellow', id: tag + v}});
  const pick = (e, tag) => ({draw: {seg: ends(e), arrow: true, color: 'yellow', id: tag + e}});
  const route = (r, tag) => ({draw: r.slice(1).map((v, i) => ({seg: ends(r[i] + v), arrow: true, color: 'green', id: tag + r[i] + v}))});
  const fig = {view: [-0.6, 6.6, -0.9, 5.5], axes: false, grid: false, equal: true};
  /* a second network, for the walker (its weights placed a fraction along each arc, pushed to the arc's left) */
  const gnet = (Q, W, F) => {
    const d = e => { const [x0, y0] = Q[e[0]], [x1, y1] = Q[e[1]], L = Math.hypot(x1 - x0, y1 - y0); return [x0, y0, x1, y1, (x1 - x0) / L, (y1 - y0) / L]; };
    const en = e => { const [x0, y0, x1, y1, ux, uy] = d(e); return [[x0 + ux * R, y0 + uy * R], [x1 - ux * (R + 0.04), y1 - uy * (R + 0.04)]]; };
    const wp = e => { const [x0, y0, x1, y1, ux, uy] = d(e), [t, o] = F[e]; return [x0 + t * (x1 - x0) - uy * o, y0 + t * (y1 - y0) + ux * o]; };
    return {ends: en, draw: {draw: [...Object.keys(Q).flatMap(v => [{circle: [Q[v], R], color: 'white', id: 'n' + v}, {label: Q[v], text: '$' + v + '$', anchor: 'c', id: 'v' + v}]),
      ...Object.keys(W).map(e => ({seg: en(e), arrow: true, color: 'muted', id: e})),
      ...Object.keys(W).map(e => ({label: wp(e), text: '$' + W[e] + '$', anchor: 'c', color: 'white', id: 'w' + e}))]}};
  };
  const QW = {H: [0, 2.4], J: [2, 4.2], K: [2, 0.6], L: [4, 4.2], M: [4, 0.6], Z: [6, 2.4]};
  const WW = {HJ: 18, HK: 14, JL: 12, JM: 16, KL: 20, KM: 15, LZ: 17, MZ: 13};
  const GW = gnet(QW, WW, {HJ: [0.5, 0.3], HK: [0.5, -0.3], JL: [0.5, 0.27], JM: [0.22, 0.3], KL: [0.22, -0.3], KM: [0.5, -0.27], LZ: [0.5, 0.3], MZ: [0.5, -0.3]});
  const VW = {H: [-0.1, 3.0], J: [2, 4.8], K: [2, 0.0], L: [4, 4.8], M: [4, 0.0]};
  const wval = (v, x) => ({draw: {label: VW[v], text: '$' + x + '$', anchor: 'c', color: 'yellow', id: 'u' + v}});
  const wpick = (e, color = 'yellow', tag = 'q') => ({draw: {seg: GW.ends(e), arrow: true, color, id: tag + e}});

  EL.lec.specs['d2-dp'].video = { asks: 2, scenes: [

  { part: "Bellman's principle", k: [0], layout: 'split', figure: fig, beats: [
    { say: "So today, we're going to solve big decision problems by breaking them into lots of small ones. And by the end, you'll be able to find shortest, longest, minimax and maximin routes by working backwards from the end, and lay it all out in a dynamic programming table.",
      do: [{title: "Bellman's principle"}, net()] },
    { say: "Here's a network. You start at S and finish at T, and each arc has a value, say a distance. How many routes are there from S to T? Let's count. Three first steps, then two more choices each time. That's six already.",
      t: "From $S$ to $T$: $3$ first steps, then $2$ choices each, so $6$ routes already.",
      do: [{text: 'Routes from $S$ to $T$: $3 \\times 2 = 6$', id: 'n6'}, {highlight: 'SA'}, {highlight: 'SB'}, {highlight: 'SC'}, {highlight: 'AD', at: 3.5}, {highlight: 'AE', at: 3.5}] },
    { say: "Add a few more stages and the number of routes explodes. A sat-nav can't possibly check them all. So how does it find the best one? With one beautifully simple idea.",
      do: [{text: 'More stages: far too many routes to check one by one.', tone: 'muted', id: 'many'}, {math: '3 \\text{ choices at each of } 10 \\text{ stages: } 3^{10} = 59\\,049 \\text{ routes}', id: 'big'}] },
    { say: "Suppose the shortest route from S to T is S, B, E, T. It goes through B. Now here's the question. Is the part from B to T the shortest route from B to T?",
      t: "Suppose the shortest route from $S$ to $T$ is $SBET$. Is its part from $B$ to $T$ the shortest route from $B$ to $T$?",
      do: [route(['S', 'B', 'E', 'T'], 'r'), {text: 'Is the part from $B$ to $T$ the best from $B$?', tone: 'accent', id: 'q'}] },
    { say: "Let's suppose it isn't. Then there's some shorter way from B to T. Picture it as this dashed route.",
      do: [{draw: {seg: [[2.3, 2.5], [4, 2.45], [5.7, 2.4]], dashed: true, color: 'pink', id: 'alt'}}] },
    { say: "But then you could keep S to B, and swap in that shorter piece. That gives a route from S to T that's shorter than the shortest one. That's impossible.",
      do: [{highlight: 'alt'}, {highlight: 'rSB'}, {text: 'Swap it in: shorter than the shortest. Impossible!', id: 'contra'}] },
    { say: "So the piece from B to T must be the best from B. And that's Bellman's principle of optimality: any part of an optimal route is itself optimal.",
      do: [{fade: 'alt'}, {clear: 'board'}, {text: "Bellman's principle: any part of an optimal route is itself optimal.", id: 'bp'}, {box: 'bp'}], pause: 1.6 },
    { say: "Why does that help? Because it means you never need the whole route at once. To find the best from S, you only need the best from each place S can go next.",
      do: [{text: 'Best from $S$ $=$ best first arc $+$ best from where it leads', id: 'use'}, {highlight: 'nS'}, {highlight: 'SA', at: 2}, {highlight: 'SB', at: 2}, {highlight: 'SC', at: 2}, {highlight: 'nA', at: 3.5}, {highlight: 'nB', at: 3.5}, {highlight: 'nC', at: 3.5}] },
    { say: "And to know those, you need the best from the places after them. So the natural way in is to start at the end and work backwards. Richard Bellman called this dynamic programming, in the nineteen fifties.",
      do: [{text: 'So start at the end, and work backwards.', tone: 'accent', id: 'back'}, {draw: {seg: [[6, 5.3], [0, 5.3]], arrow: true, color: 'yellow', id: 'bk'}}, {highlight: 'nT'}, {highlight: 'nD', at: 1.5}, {highlight: 'nE', at: 1.5}], pause: 1 },
    { say: "Let's use the principle. The shortest route from S to T is S, B, E, T, with length fourteen. What's the shortest route from B to T, and how long is it?",
      t: "The shortest route from $S$ to $T$ is $SBET$, length $14$. What is the shortest route from $B$ to $T$?",
      do: [{clear: 'board'}, {fade: 'bk'}, {title: 'Example'}, {text: 'Shortest $S$ to $T$: $SBET$, length $14$. Shortest $B$ to $T$?', id: 'ex'}, {highlight: 'rSB'}, {highlight: 'rBE'}, {highlight: 'rET'}, {highlight: 'nB', at: 3}] },
    { say: "By the principle, it's the part of that route after B: B, E, T. And its length is fourteen take away three for S B, which is eleven.",
      t: "By the principle it is $BET$, with length $14 - 3 = 11$.",
      do: [{math: 'BET:\\quad 14 - 3 = 11', id: 'a1'}, {box: 'a1'}], pause: 1.2 },
    { say: "Your turn. The shortest route from P to Q is P, X, Y, Z, Q, with length twenty. The part P, X, Y has length eight. Pause the video. What's the shortest route from Y to Q, and its length?",
      t: "Your turn: the shortest route from $P$ to $Q$ is $PXYZQ$, length $20$, and $PXY$ has length $8$. The shortest route from $Y$ to $Q$?",
      do: [{clear: 'figure'}, {draw: [...['P', 'X', 'Y', 'Z', 'Q'].flatMap((v, i) => [{circle: [[i * 1.5, 2.4], R], color: 'white', id: 'c' + v}, {label: [i * 1.5, 2.4], text: '$' + v + '$', anchor: 'c', id: 'k' + v}]),
          ...[0, 1, 2, 3].map(i => ({seg: [[i * 1.5 + R, 2.4], [i * 1.5 + 1.5 - R - 0.04, 2.4]], arrow: true, color: 'muted', id: 'e' + i})),
          {seg: [[0, 3.0], [3, 3.0]], color: 'blue', id: 'b8'}, {label: [1.5, 3.0], text: '$8$', anchor: 'n', color: 'blue', id: 'l8'},
          {seg: [[0, 1.6], [6, 1.6]], color: 'muted', id: 'b20'}, {label: [3, 1.6], text: '$20$', anchor: 's', color: 'muted', id: 'l20'}]},
        {try: 'Pause the video and try: shortest $P$ to $Q$ is $PXYZQ$ ($20$); $PXY$ is $8$. Shortest $Y$ to $Q$?', seconds: 20}] },
    { say: "It's Y, Z, Q, with length twenty take away eight, which is twelve. If anything from Y were shorter, the whole route could be beaten.",
      t: "$YZQ$, with length $20 - 8 = 12$.",
      do: [{answer: '$YZQ, \\quad 20 - 8 = 12$'}, {draw: [{seg: [[3 + R, 2.4], [4.5 - R - 0.04, 2.4]], arrow: true, color: 'green', id: 'g2'}, {seg: [[4.5 + R, 2.4], [6 - R - 0.04, 2.4]], arrow: true, color: 'green', id: 'g3'},
          {seg: [[3, 3.0], [6, 3.0]], color: 'green', id: 'b12'}, {label: [4.5, 3.0], text: '$12$', anchor: 'n', color: 'green', id: 'l12'}]}], pause: 1.4 },
    { say: "Now a common misreading. Bellman's principle does not say take the shortest arc at each step. From A, the shortest arc is A D, five. But then D T is nine, fourteen in all.",
      t: "The principle does not say take the shortest arc each time. From $A$: $AD = 5$, then $DT = 9$, total $14$.",
      do: [{clear: 'all'}, net(), {text: 'From $A$, take the shortest arc: $AD$, then $DT$: $5 + 9 = 14$', id: 'm'}, {draw: [{seg: ends('AD'), arrow: true, color: 'pink', id: 'mAD'}, {seg: ends('DT'), arrow: true, color: 'pink', id: 'mDT'}], at: 1.5}, {strike: 'm', at: 4}] },
    { say: "Going A, E, T instead is eight plus four, which is twelve. Better. A short first step can lead somewhere bad, so you need the best from where each arc leads.",
      t: "$AET$ is $8 + 4 = 12$: better. You need the best from where each arc leads.",
      do: [{fade: 'mAD'}, {fade: 'mDT'}, {draw: [{seg: ends('AE'), arrow: true, color: 'green', id: 'oAE'}, {seg: ends('ET'), arrow: true, color: 'green', id: 'oET'}]}, {text: '$AET$: $8 + 4 = 12$. Better.', tone: 'good', id: 'ok'}] },
    { say: "So the takeaway: every part of an optimal route is optimal, so build the answer backwards from the end.",
      do: [{text: 'Every part of an optimal route is optimal: build the answer backwards from the end.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Stages, states and actions', k: [1], layout: 'split', figure: fig, beats: [
    { say: "To work backwards neatly, we need some words. Dynamic programming has its own vocabulary, and the exam expects you to use it. There are four: stage, state, action and value.",
      do: [{title: 'Stages, states and actions'}, net(), {list: ['stage', 'state', 'action', 'value']}] },
    { say: "First, the stage. The stage is how many steps are left to the end. D and E are one step from T, so they're at stage one.",
      t: "Stage: how many steps are left. $D$ and $E$ are one step from $T$: stage $1$.",
      do: [{clear: 'board'}, {text: 'Stage: the number of steps left to the end', id: 'st'}, {draw: {label: [4, -0.6], text: '$\\text{stage } 1$', color: 'blue', id: 'l1'}}, {highlight: 'nD'}, {highlight: 'nE'}, {highlight: 'DT', at: 2.5}, {highlight: 'ET', at: 2.5}] },
    { say: "A, B and C are two steps from the end. So they're at stage two. And S is at stage three.",
      t: "$A$, $B$, $C$ are at stage $2$, and $S$ at stage $3$.",
      do: [{draw: {label: [2, -0.6], text: '$\\text{stage } 2$', color: 'blue', id: 'l2'}}, {highlight: 'nA'}, {highlight: 'nB'}, {highlight: 'nC'}, {draw: {label: [0, -0.6], text: '$\\text{stage } 3$', color: 'blue', id: 'l3'}, at: 2.5}, {highlight: 'nS', at: 2.5}] },
    { say: "Why count from the end, rather than the start? Because that's the order we'll work in. Stage one gets solved first.",
      do: [{text: 'We count from the end because we solve from the end.', tone: 'muted', id: 'why'}, {draw: {seg: [[5.6, -0.25], [0.4, -0.25]], arrow: true, color: 'yellow', id: 'ord'}}, {highlight: 'l1', at: 2}, {fade: 'ord', at: 4.5}] },
    { say: "Next, the state. The state is where you are at that stage. At stage two, the states are A, B and C. In a network, the states are just the vertices.",
      t: "State: where you are at that stage. At stage $2$ the states are $A$, $B$, $C$.",
      do: [{text: 'State: where you are at that stage (a vertex)', id: 'sta'}, {highlight: 'nA'}, {highlight: 'nB'}, {highlight: 'nC'}] },
    { say: "Then the action. An action is a choice you make from a state. From A, there are two actions: go along A D, or go along A E.",
      t: "Action: a choice made from a state. From $A$: $AD$ or $AE$.",
      do: [{text: 'Action: the choice made from a state (an arc)', id: 'act'}, {highlight: 'AD'}, {highlight: 'AE'}] },
    { say: "And finally, the value. The value of a state is the best total you can get from that state to the end. For D, there's only one way: D T, nine. So the value of D is nine.",
      t: "Value: the best total from that state to the end. From $D$ the only way is $DT$, so its value is $9$.",
      do: [{text: 'Value: the best total from that state to the end', id: 'vl'}, val('D', 9, 'x'), {highlight: 'DT'}] },
    { say: "So every line of working says: at this stage, in this state, I take this action, and this is the value it gives.",
      do: [{clear: 'board'}, {math: '\\text{stage} \\to \\text{state} \\to \\text{action} \\to \\text{value}', id: 'chain'}, {box: 'chain'}], pause: 1.4 },
    { say: "Your turn. Pause the video. What stage is C in? What actions are there from C, and which state does each lead to?",
      t: "Your turn: what stage is $C$? What actions are there from $C$, and where does each lead?",
      do: [{try: 'Pause the video and try: the stage of $C$, its actions, and where each leads.', seconds: 20}] },
    { say: "C is at stage two. It has two actions: C D, which leads to state D, and C E, which leads to state E. Both of those are at stage one.",
      t: "$C$ is at stage $2$. Actions $CD$ (to $D$) and $CE$ (to $E$), both at stage $1$.",
      do: [{answer: '$\\text{stage } 2; \\ CD \\to D, \\ CE \\to E$'}, {highlight: 'CD'}, {highlight: 'CE'}], pause: 1.4 },
    { say: "A common slip is to number the stages from the start, calling S stage one. In this course the stage counts the steps that remain, so S is stage three.",
      t: "A common slip: calling $S$ stage $1$. The stage counts the steps that remain, so $S$ is stage $3$.",
      do: [{text: '$S$ is stage $1$', id: 'm'}, {strike: 'm', at: 2}, {text: '$S$ is stage $3$: three steps remain', tone: 'good', id: 'ok', at: 4}, {highlight: 'l3', at: 4}, {highlight: 'SB', at: 4.5}, {highlight: 'BE', at: 5}, {highlight: 'ET', at: 5.5}] },
    { say: "So the takeaway: the stage is steps left, the state is where you are, the action is what you choose, and the value is the best from there to the end.",
      do: [{text: 'Stage: steps left. State: where you are. Action: your choice. Value: the best from there.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Working backwards: the shortest route', k: [2, 3], layout: 'split', figure: fig, beats: [
    { say: "Now let's find the shortest route from S to T, working backwards, one stage at a time.",
      do: [{title: 'Working backwards: the shortest route'}, net()] },
    { say: "Stage one. From D, the only action is D T, so the value of D is nine. From E, it's E T, so the value of E is four.",
      t: "Stage $1$: $V(D) = 9$ and $V(E) = 4$.",
      do: [{math: 'V(D) = 9, \\qquad V(E) = 4', id: 's1'}, val('D', 9, 'x'), val('E', 4, 'x')] },
    { say: "Stage two, state A. If A goes to D, the total is the arc, five, plus the best from D, nine. That's fourteen. If A goes to E, it's eight plus four, twelve.",
      t: "Stage $2$, state $A$: via $D$, $5 + 9 = 14$; via $E$, $8 + 4 = 12$.",
      do: [{math: 'A:\\ \\ 5 + 9 = 14, \\quad 8 + 4 = 12', id: 'sA'}, {highlight: 'AD'}, {highlight: 'AE', at: 3}] },
    { say: "So the shortest from A is twelve, by going to E. We keep twelve, and we write down the action, A E. That's the bit people forget.",
      t: "Keep $V(A) = 12$, and record the action $AE$.",
      do: [{replace: 'sA', math: 'A:\\ \\ \\min(14, 12) = 12 \\ \\ (AE)'}, val('A', 12, 'x'), pick('AE', 'p')], pause: 1.2 },
    { say: "State B. To D: seven plus nine, sixteen. To E: seven plus four, eleven. So the value of B is eleven, by B E.",
      t: "$B$: $7 + 9 = 16$ or $7 + 4 = 11$, so $V(B) = 11$ by $BE$.",
      do: [{math: 'B:\\ \\ \\min(16, 11) = 11 \\ \\ (BE)', id: 'sB'}, val('B', 11, 'x'), pick('BE', 'p')] },
    { say: "Your turn. Pause the video and find the value of C, and its best action.",
      t: "Your turn: find $V(C)$ and its best action.",
      do: [{try: 'Pause the video and try: the value of $C$ and its best action.', seconds: 20}] },
    { say: "To D: two plus nine, eleven. To E: six plus four, ten. So the value of C is ten, by C E. Notice C D is the shorter arc, but it leads somewhere worse.",
      t: "$C$: $2 + 9 = 11$ or $6 + 4 = 10$, so $V(C) = 10$ by $CE$.",
      do: [{answer: '$C:\\ \\min(2 + 9, \\ 6 + 4) = 10 \\ (CE)$'}, val('C', 10, 'x'), pick('CE', 'p')], pause: 1.4 },
    { say: "Stage three, state S. Three choices: six plus twelve is eighteen, three plus eleven is fourteen, six plus ten is sixteen. The smallest is fourteen, by S B.",
      t: "Stage $3$, $S$: $6 + 12 = 18$, $3 + 11 = 14$, $6 + 10 = 16$. So $V(S) = 14$ by $SB$.",
      do: [{clear: 'board'}, {math: 'S:\\ \\ \\min(6 + 12, \\ 3 + 11, \\ 6 + 10) = 14 \\ \\ (SB)', id: 'sS'}, val('S', 14, 'x'), pick('SB', 'p')], pause: 1.2 },
    { say: "Now read the route forwards. From S, the recorded action is S B. From B, it's B E. From E, it's E T. So the shortest route is S, B, E, T, with length fourteen.",
      t: "Read forwards: $SB$, then $BE$, then $ET$. The shortest route is $SBET$, length $14$.",
      do: [route(['S', 'B', 'E', 'T'], 'g'), {math: 'SBET, \\quad 3 + 7 + 4 = 14', id: 'ans'}, {box: 'ans'}], pause: 1.6 },
    { say: "That's why we record the actions. The values tell you how long. The actions tell you which way.",
      do: [{text: 'Values say how long; recorded actions say which way.', tone: 'muted', id: 'nb'}, {highlight: 'xS'}, {highlight: 'gSB', at: 2}, {highlight: 'gBE', at: 2}, {highlight: 'gET', at: 2}] },
    { say: "So why is this right? At every state, we compared every action, each using the best already found from where it leads. By Bellman's principle, that's all an optimal route can be made of.",
      do: [{math: 'V(\\text{state}) = \\min_{\\text{actions}} \\big( \\text{arc} + V(\\text{next state}) \\big)', id: 'rec'}, {box: 'rec'}], pause: 1.4 },
    { say: "And look how little work that was. We added along eleven arcs once each, instead of adding up every route in full. In a bigger network, that saving is huge.",
      do: [{text: 'Each arc is used once, not once per route.', tone: 'muted', id: 'eff'}, {math: '11 \\text{ arcs, each added once}', id: 'eff2'}, ...Object.keys(w).map((e, i) => ({highlight: e, at: 0.3 * i}))] },
    { say: "A mistake to avoid: reading the route backwards from T by picking the smallest values. Always start at S and follow the recorded actions.",
      do: [{text: 'Read the route from $T$, using the smallest values', id: 'm'}, {highlight: 'xE'}, {strike: 'm', at: 2.5}, {text: 'Start at $S$ and follow the recorded actions', tone: 'good', id: 'ok', at: 4}, {highlight: 'pSB', at: 4}, {highlight: 'pBE', at: 4.5}] },
    { say: "So the takeaway: at each state, add each arc to the best value where it leads, keep the smallest, and record the action.",
      do: [{text: 'At each state: arc $+$ value where it leads; keep the best, record the action.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Longest routes', k: [3], layout: 'split', figure: fig, beats: [
    { say: "Sometimes you want the biggest total, not the smallest. Say each arc is the points you score on a stage of a game, or the profit from a decision. Then you want the longest route.",
      do: [{title: 'Longest routes'}, net(), {text: 'Arcs as points or profits: now we want the largest total.', tone: 'accent', id: 'h'}] },
    { say: "Good news: nothing new to learn. Bellman's principle works just the same. Any part of a longest route is the longest from where it starts. So we work backwards, and keep the maximum.",
      do: [{math: 'V(\\text{state}) = \\max_{\\text{actions}} \\big( \\text{arc} + V(\\text{next state}) \\big)', id: 'rec'}, {box: 'rec'}], pause: 1.2 },
    { say: "Why does it still work? Suppose the longest route from S passes through A. If the part from A to T weren't the longest from A, you could swap in a longer piece, and beat the longest route. It's the same swap argument, just turned round.",
      do: [{text: 'Same swap argument: a longer piece from $A$ would beat the longest route.', id: 'why'}, {highlight: 'SA'}, {highlight: 'nA', at: 1}, {draw: {seg: [[2.3, 4.7], [4, 4.6], [5.75, 2.6]], dashed: true, color: 'pink', id: 'alt2'}, at: 3}] },
    { say: "There's one condition hiding in there. The network has to move forwards, stage by stage, with no loops. With a loop, you could go round and round, and the longest route wouldn't even exist. Staged networks never have that problem.",
      do: [{fade: 'alt2'}, {text: 'Needs no loops: a staged network always moves forwards.', tone: 'muted', id: 'loop'}, {draw: {seg: [[3.6, 1.2], [2.85, 1.5], [2.15, 1.98]], arrow: true, dashed: true, color: 'pink', id: 'lp'}, at: 1.5}, {highlight: 'BE', at: 2.5}, {fade: 'lp', at: 6}], pause: 1 },
    { say: "Stage one is the same as before: D is nine and E is four.",
      t: "Stage $1$: $V(D) = 9$, $V(E) = 4$.",
      do: [{clear: 'board'}, {math: 'V(D) = 9, \\qquad V(E) = 4', id: 's1'}, val('D', 9, 'x'), val('E', 4, 'x')] },
    { say: "State A. Fourteen through D, or twelve through E. Now we want the larger, so A is fourteen, by A D.",
      t: "$A$: $\\max(5 + 9, \\ 8 + 4) = 14$ by $AD$.",
      do: [{math: 'A:\\ \\ \\max(14, 12) = 14 \\ \\ (AD)', id: 'sA'}, val('A', 14, 'x'), pick('AD', 'p')] },
    { say: "State B. Sixteen through D, eleven through E. So B is sixteen, by B D.",
      t: "$B$: $\\max(16, 11) = 16$ by $BD$.",
      do: [{math: 'B:\\ \\ \\max(16, 11) = 16 \\ \\ (BD)', id: 'sB'}, val('B', 16, 'x'), pick('BD', 'p')] },
    { say: "State C. Eleven through D, ten through E. So C is eleven, by C D.",
      t: "$C$: $\\max(11, 10) = 11$ by $CD$.",
      do: [{math: 'C:\\ \\ \\max(11, 10) = 11 \\ \\ (CD)', id: 'sC'}, val('C', 11, 'x'), pick('CD', 'p')] },
    { say: "Your turn. Pause the video. Finish it: find the value of S, and the longest route from S to T.",
      do: [{try: 'Pause the video and try: the value of $S$ and the longest route.', seconds: 25}] },
    { say: "Six plus fourteen is twenty. Three plus sixteen is nineteen. Six plus eleven is seventeen. So the value of S is twenty, by S A. Then A D, then D T. The longest route is S, A, D, T, with length twenty.",
      t: "$S$: $\\max(6 + 14, \\ 3 + 16, \\ 6 + 11) = 20$ by $SA$. The longest route is $SADT$, length $20$.",
      do: [{answer: '$\\max(20, 19, 17) = 20; \\ SADT$'}, val('S', 20, 'x'), pick('SA', 'p'), route(['S', 'A', 'D', 'T'], 'g')], pause: 1.4 },
    { say: "Always check the answer by adding the route up directly. S A is six, A D is five, and D T is nine. Six plus five plus nine is twenty. It matches.",
      t: "Check: $SA + AD + DT = 6 + 5 + 9 = 20$.",
      do: [{math: '6 + 5 + 9 = 20 \\ \\checkmark', id: 'chk'}] },
    { say: "Notice something. S B with B D gives nineteen, and B had the biggest value at stage two. But the best route doesn't go through B at all. It's the sum that matters.",
      t: "$B$ had the largest value at stage $2$, yet the longest route avoids it: $3 + 16 = 19 \\lt 20$.",
      do: [{clear: 'board'}, {math: 'SB + V(B) = 3 + 16 = 19 \\lt 20', id: 'nb'}, {highlight: 'SB'}, {highlight: 'xB'}] },
    { say: "The classic slip here is switching to max at the end but forgetting at an earlier stage. Use the same rule at every single state. Writing twelve for A would be a shortest route habit creeping in.",
      t: "The classic slip: keeping the minimum at one state, such as $V(A) = 12$. Use max at every state: $V(A) = 14$.",
      do: [{text: 'Longest: $V(A) = 12$', id: 'm'}, {highlight: 'AE'}, {strike: 'm', at: 2.5}, {text: 'Longest: $V(A) = 14$, max at every state', tone: 'good', id: 'ok', at: 4.5}, {highlight: 'xA', at: 4.5}] },
    { say: "So the takeaway: for a longest route, work backwards in exactly the same way, but keep the maximum at every state.",
      do: [{text: 'Longest route: the same backwards method, keeping the maximum at every state.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Minimax and maximin', k: [4], layout: 'split', figure: fig, beats: [
    { say: "Now a different kind of question. Imagine a cyclist, and each arc is the steepest climb on that road. They don't care about the total. They want the worst climb on the whole ride to be as gentle as possible.",
      do: [{title: 'Minimax and maximin'}, net(), {text: 'Arcs: the steepest climb on each road. Make the worst climb as small as possible.', tone: 'accent', id: 'h'}] },
    { say: "So the value of a route isn't its total any more. It's its largest arc. And we want to make that largest arc as small as possible. That's called a minimax route.",
      do: [{text: 'Minimax: minimise the largest arc used', id: 'mm'}, {box: 'mm'}], pause: 1.2 },
    { say: "And the opposite: a lorry, where each arc is the height of the lowest bridge on that road. The lorry wants the lowest bridge on its route to be as high as possible. That's maximin: maximise the smallest arc.",
      do: [{text: 'Maximin: maximise the smallest arc used', id: 'mx'}, {box: 'mx'}], pause: 1.2 },
    { say: "So how do we change the method? When you go along an arc and then on from the next state, the worst so far is the bigger of the arc and that state's value. So we combine with max, instead of adding.",
      do: [{clear: 'board'}, {math: 'V(\\text{state}) = \\min_{\\text{actions}} \\max\\big( \\text{arc}, \\ V(\\text{next state}) \\big)', id: 'rec'}, {box: 'rec'}], pause: 1.4 },
    { say: "Let's do the minimax route. At stage one, the only arcs are D T and E T, so D is nine and E is four.",
      t: "Stage $1$: $V(D) = 9$, $V(E) = 4$.",
      do: [{math: 'V(D) = 9, \\qquad V(E) = 4', id: 's1'}, val('D', 9, 'x'), val('E', 4, 'x')] },
    { say: "State A. Via D: the bigger of five and nine is nine. Via E: the bigger of eight and four is eight. The smaller of those is eight, by A E.",
      t: "$A$: $\\max(5, 9) = 9$, $\\max(8, 4) = 8$, so $V(A) = 8$ by $AE$.",
      do: [{math: 'A:\\ \\min\\big(\\max(5, 9), \\ \\max(8, 4)\\big) = 8 \\ (AE)', id: 'sA'}, val('A', 8, 'x'), pick('AE', 'p')] },
    { say: "State B: the bigger of seven and nine is nine, or of seven and four is seven. So B is seven. And C: nine, or the bigger of six and four, which is six. So C is six.",
      t: "$B$: $\\min(9, 7) = 7$ by $BE$. $C$: $\\min(9, 6) = 6$ by $CE$.",
      do: [{math: 'B:\\ \\min(9, 7) = 7 \\ (BE), \\quad C:\\ \\min(9, 6) = 6 \\ (CE)', id: 'sBC'}, val('B', 7, 'x'), val('C', 6, 'x'), pick('BE', 'p'), pick('CE', 'p')] },
    { say: "State S: through A, the bigger of six and eight is eight. Through B, three and seven gives seven. Through C, six and six gives six. The smallest is six, through C.",
      t: "$S$: $\\max(6, 8) = 8$, $\\max(3, 7) = 7$, $\\max(6, 6) = 6$, so $V(S) = 6$ by $SC$.",
      do: [{math: 'S:\\ \\min(8, 7, 6) = 6 \\ (SC)', id: 'sS'}, val('S', 6, 'x'), pick('SC', 'p'), route(['S', 'C', 'E', 'T'], 'g')], pause: 1.2 },
    { say: "So the minimax route is S, C, E, T. Its arcs are six, six and four, so its worst arc is six. Compare the shortest route, S B E T: its worst arc is seven. Different question, different answer.",
      t: "The minimax route is $SCET$ (arcs $6, 6, 4$; largest $6$). The shortest route $SBET$ has a largest arc of $7$.",
      do: [{clear: 'board'}, {math: 'SCET:\\ \\max(6, 6, 4) = 6', id: 'ans'}, {box: 'ans'}, {math: 'SBET:\\ \\max(3, 7, 4) = 7', id: 'cmp'}], pause: 1.4 },
    { say: "Your turn. Pause the video and find the maximin route: the route whose smallest arc is as large as possible. Combine with min, and keep the max.",
      do: [{try: 'Pause the video and try: the maximin route. Combine with min, keep the max.', seconds: 35}] },
    { say: "D is nine and E is four. A is the larger of five and four: five, by A D. B: seven or four, so seven. C: two or four, so four. And S: the smaller of six and five is five, of three and seven is three, of six and four is four. So S is five. The maximin route is S, A, D, T, and its smallest arc is five.",
      t: "$V(A) = \\max(5, 4) = 5$, $V(B) = 7$, $V(C) = 4$; $V(S) = \\max(\\min(6, 5), \\min(3, 7), \\min(6, 4)) = 5$. Maximin route $SADT$, smallest arc $5$.",
      do: [{answer: '$SADT, \\text{ smallest arc } 5$'}, ...['gSC', 'gCE', 'gET', 'pAE', 'pBE', 'pCE', 'pSC', 'xA', 'xB', 'xC', 'xS'].map(id => ({fade: id})),
        val('A', 5, 'y'), val('B', 7, 'y'), val('C', 4, 'y'), val('S', 5, 'y'), pick('BD', 'p'), pick('CE', 'p'), route(['S', 'A', 'D', 'T'], 'h')], pause: 1.4 },
    { say: "The most common mistake: adding the arcs, out of habit. In a minimax problem, the value of a route is its worst arc, never its total.",
      do: [...['hSA', 'hAD', 'hDT', 'yA', 'yB', 'yC', 'yS', 'pBD', 'pCE'].map(id => ({fade: id})), route(['S', 'C', 'E', 'T'], 'k'), {text: 'Minimax value of $SCET$ $= 6 + 6 + 4 = 16$', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Minimax value of $SCET$ $= \\max(6, 6, 4) = 6$', tone: 'good', id: 'ok', at: 4}, {highlight: 'wSC', at: 4}, {highlight: 'wCE', at: 4}] },
    { say: "So the takeaway: for minimax, combine with max and keep the smallest. For maximin, combine with min and keep the largest.",
      do: [{text: 'Minimax: combine with max, keep the min. Maximin: combine with min, keep the max.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Dynamic programming in a table', k: [5], layout: 'split', figure: fig, beats: [
    { say: "In the exam, you'll usually set dynamic programming out in a table. It keeps everything tidy, and it's where the method marks are. The columns are stage, state, action, destination, value and optimal value.",
      do: [{title: 'Dynamic programming in a table'}, net(), {list: ['Stage and state: where you are', 'Action and destination: the arc and where it leads', 'Value: arc combined with the value at the destination', 'Optimal value: the best, with its action marked']},
        {highlight: 'nA', at: 2}, {highlight: 'AD', at: 4}, {highlight: 'nD', at: 4}, {highlight: 'DT', at: 6}] },
    { say: "Here's the start of the shortest route table for our network. Stage one: from D, the action D T leads to T, with value nine. From E, E T, value four.",
      t: "Stage $1$: from $D$, action $DT$ to $T$, value $9$; from $E$, action $ET$ to $T$, value $4$.",
      do: [{clear: 'board'}, {math: '\\begin{array}{c|c|c|c|c|c} \\text{stage} & \\text{state} & \\text{action} & \\text{dest.} & \\text{value} & \\text{optimal} \\\\ \\hline 1 & D & DT & T & 9 & 9 \\\\ & E & ET & T & 4 & 4 \\end{array}', id: 't1'}, pick('DT', 'p'), val('D', 9, 'x'), Object.assign(pick('ET', 'p'), {at: 2.5}), Object.assign(val('E', 4, 'x'), {at: 2.5})] },
    { say: "Stage two, state A. Each action gets its own row. A D leads to D, value five plus nine, fourteen. A E leads to E, eight plus four, twelve. The optimal value is twelve, and we mark A E.",
      t: "Stage $2$, state $A$: $AD$ gives $5 + 9 = 14$, $AE$ gives $8 + 4 = 12$. Optimal $12$, by $AE$.",
      do: [{clear: 'board'}, {math: '\\begin{array}{c|c|c|c|c|c} \\text{stage} & \\text{state} & \\text{action} & \\text{dest.} & \\text{value} & \\text{optimal} \\\\ \\hline 2 & A & AD & D & 5 + 9 = 14 & \\\\ & & AE & E & 8 + 4 = 12 & 12^{*} \\\\ & B & BD & D & 7 + 9 = 16 & \\\\ & & BE & E & 7 + 4 = 11 & 11^{*} \\end{array}', id: 't2'}, {highlight: 'AD', at: 2}, {highlight: 'AE', at: 4}, val('A', 12, 'x'), pick('AE', 'p')] },
    { say: "B works the same way: sixteen or eleven, so eleven by B E. Each state's best is the number the next stage will use.",
      do: [{highlight: 't2'}, {highlight: 'BD'}, {highlight: 'BE', at: 1}, val('B', 11, 'x'), pick('BE', 'p')] },
    { say: "Why the destination column? Because the value in each row needs the optimal value at the destination, from the stage before. The destination tells you which row to look up.",
      do: [{text: 'The destination says which optimal value to look up.', tone: 'muted', id: 'why'}, {highlight: 'pAE', at: 1}, {highlight: 'nE', at: 2.5}, {highlight: 'xE', at: 3.5}] },
    { say: "And at the end, read the solution forwards from the start: the optimal action from S, then the optimal action from where that leads, and so on to T.",
      do: [{text: 'Read the solution forwards from the start, following the marked actions.', tone: 'accent', id: 'fw'}, val('S', 14, 'x'), route(['S', 'B', 'E', 'T'], 'g')], pause: 1 },
    { say: "Now, sometimes the problem doesn't come as a network at all. It comes as a table. Here's one. A walker spends three days walking from home, H, to the finish, Z, staying overnight in a town each night.",
      t: "A walker takes three days from home $H$ to the finish $Z$, staying in a town each night.",
      do: [{clear: 'all'}, GW.draw, {title: 'A problem given as a table'}, {table: [['day', 'from', 'to', 'km'], ['$1$', '$H$', '$J$ or $K$', '$18$ or $14$'], ['$2$', '$J$', '$L$ or $M$', '$12$ or $16$'], ['$2$', '$K$', '$L$ or $M$', '$20$ or $15$'], ['$3$', '$L$, $M$', '$Z$', '$17$, $13$']], id: 'wt'}] },
    { say: "The walker wants the longest single day to be as short as possible. That's a minimax problem. The towns are the states, the days give the stages, and each option is an action.",
      do: [{text: 'Minimise the longest day: minimax.', tone: 'accent', id: 'mm'}, {math: 'V = \\min \\max(\\text{day}, \\ V(\\text{next town}))', id: 'mmr'}, {highlight: 'nJ', at: 3}, {highlight: 'nK', at: 3}, {highlight: 'nL', at: 3}, {highlight: 'nM', at: 3}] },
    { say: "Your turn. Pause the video. Work backwards: stage one is the last day. Find the minimax route, and the length of its longest day.",
      do: [{try: 'Pause the video and try: the minimax route from $H$ to $Z$, and its longest day.', seconds: 45}] },
    { say: "Stage one: L is seventeen and M is thirteen. Stage two: from J, the bigger of twelve and seventeen is seventeen, or of sixteen and thirteen is sixteen, so J is sixteen, to M. From K, twenty or fifteen, so K is fifteen, to M.",
      t: "Stage $1$: $V(L) = 17$, $V(M) = 13$. Stage $2$: $V(J) = \\min(17, 16) = 16$ (to $M$), $V(K) = \\min(20, 15) = 15$ (to $M$).",
      do: [{clear: 'board'}, wval('L', 17), wval('M', 13), wpick('JM'), wpick('KM'), Object.assign(wval('J', 16), {at: 3}), Object.assign(wval('K', 15), {at: 4}), {math: 'V(L) = 17, \\quad V(M) = 13', id: 'w1'}, {math: 'J:\\ \\min\\big(\\max(12, 17), \\max(16, 13)\\big) = 16 \\ (M)', id: 'w2'}, {math: 'K:\\ \\min\\big(\\max(20, 17), \\max(15, 13)\\big) = 15 \\ (M)', id: 'w3'}] },
    { say: "Stage three: from H, the bigger of eighteen and sixteen is eighteen, or of fourteen and fifteen is fifteen. So H is fifteen, by going to K. Reading forwards: H, K, M, Z, and the longest day is fifteen kilometres.",
      t: "$H$: $\\min(\\max(18, 16), \\max(14, 15)) = 15$ (to $K$). Route $HKMZ$; longest day $15$ km.",
      do: [{math: 'H:\\ \\min(18, 15) = 15 \\ (K)', id: 'w4'}, wval('H', 15), {answer: '$HKMZ; \\ \\text{longest day } 15 \\text{ km}$'}, ...['HK', 'KM', 'MZ'].map((e, i) => Object.assign(wpick(e, 'green', 'r'), {at: 2 + 0.5 * i}))], pause: 1.4 },
    { say: "Watch out for one thing in tables: an optimal value with no action marked beside it. You'll lose the route when you read forwards. Always mark the action that gave the optimum.",
      do: [{text: 'Optimal value written, action not marked', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Mark the action that gives each optimal value', tone: 'good', id: 'ok', at: 4}] },
    { say: "So the takeaway: one row per action, the optimal value for each state with its action marked, and read the answer forwards from the start.",
      do: [{text: 'One row per action; mark each optimal value and its action; read forwards from the start.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]}
  ]};
})();
