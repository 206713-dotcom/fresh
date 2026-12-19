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

/* The video, written by hand: one part per syllabus point, on one network (S, A, B, C, D, T) drawn as it is explained.
   Checked: maximum flow 11 (cuts {S,B} and {S,A,B,D} are both 11). */
(function () {
  const P = {S: [0, 2], A: [2, 3.5], B: [2, 0.5], C: [4.5, 3.5], D: [4.5, 0.5], T: [6.5, 2]};
  const R = 0.3, cap = {SA: 7, SB: 6, AC: 4, AD: 5, BD: 4, CT: 6, DT: 7};
  const LP = {SA: [0.65, 3.05], SB: [0.65, 0.95], AC: [3.25, 3.88], AD: [3.62, 2.3], BD: [3.25, 0.12], CT: [5.85, 3.05], DT: [5.85, 0.95]};
  const ends = (u, v) => { const [x0, y0] = P[u], [x1, y1] = P[v], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; return [[x0 + ux * R, y0 + uy * R], [x1 - ux * (R + 0.04), y1 - uy * (R + 0.04)]]; };
  const lab = (e, text, color, id) => ({label: LP[e], text: '$' + text + '$', anchor: 'c', color, id});
  const net = () => ({draw: [...Object.keys(P).flatMap(v => [{circle: [P[v], R], color: 'white', id: 'n' + v}, {label: P[v], text: '$' + v + '$', anchor: 'c', id: 'v' + v}]),
    ...Object.keys(cap).map(e => ({seg: ends(e[0], e[1]), arrow: true, color: 'muted', id: e}))]});
  const fig = {view: [-0.6, 7.1, -0.45, 4.45], axes: false, grid: false, equal: true};
  const F9 = {SA: 7, SB: 2, AC: 2, AD: 5, BD: 2, CT: 2, DT: 7}, F11 = {SA: 7, SB: 4, AC: 4, AD: 3, BD: 4, CT: 4, DT: 7};
  /* labels on the arcs: capacities, then flow over capacity, each changed in place */
  const board = () => {
    const cur = {}; let n = 0;
    return {
      caps: () => { Object.keys(cap).forEach(e => { cur[e] = 'c' + e; }); return {draw: Object.keys(cap).map(e => lab(e, cap[e], 'muted', 'c' + e))}; },
      flows: f => ({draw: Object.keys(cap).map(e => { const id = 'f' + e + (++n); cur[e] = id; return lab(e, f[e] + '/' + cap[e], 'yellow', id); })}),
      id: e => cur[e],
      set: (e, v) => { const a = cur[e] ? [{fade: cur[e]}] : []; const id = 'f' + e + (++n); cur[e] = id; return a.concat({draw: lab(e, v + '/' + cap[e], 'yellow', id)}); }
    };
  };
  /* a unit of flow travelling along a route */
  const travel = (id, route, t0 = 0.6, step = 1) => [{draw: {point: P[route[0]], color: 'yellow', id}}, ...route.slice(1).map((v, i) => ({animate: {id, to: {point: P[v]}, dur: step * 0.9}, at: t0 + i * step}))];
  const cutLine = (id, pts) => ({draw: {seg: pts, dashed: true, color: 'pink', id}});
  const CUT_S = [[1.0, 4.3], [1.1, 2.0], [0.95, -0.35]];
  const CUT_SBD = [[0.9, 4.4], [1.6, 2.0], [5.3, 2.0], [5.6, -0.4]];
  const CUT_SA = [[-0.5, 1.2], [2.4, 2.4], [2.75, 4.4]];
  const CUT_SB = [[0.6, 4.3], [1.2, 2.2], [2.9, 1.6], [2.9, -0.35]];
  const CUT_SABD = [[3.4, 4.4], [3.6, 2.4], [5.0, 2.4], [6.0, -0.35]];

  const b1 = board(), b2 = board(), b3 = board(), b4 = board(), b5 = board(), b6 = board();
  EL.lec.specs['d2-flows1'].video = { asks: 2, scenes: [

  { part: 'Flows and capacities', k: [0], layout: 'split', figure: fig, beats: [
    { say: "So today, we're going to look at flows through networks: water through pipes, cars along roads, data through cables. And by the end, you'll be able to find the biggest flow a network can carry, and prove that nothing can beat it.",
      do: [{title: 'Flows and capacities'}, net()] },
    { say: "Here's our network. Everything starts at S, the source, and ends at T, the sink. Each arc is a one-way pipe, and the arrow shows which way things flow.",
      t: "Everything starts at the source $S$ and ends at the sink $T$. Each arc is a one-way pipe.",
      do: [{highlight: 'nS'}, {highlight: 'nT'}, {text: 'Source $S$, sink $T$, one-way arcs', id: 'st'}] },
    { say: "Each pipe has a capacity: the most it can carry. So S A can carry seven units, and B D only four.",
      t: "Each arc has a capacity: the most it can carry. $SA$ can carry $7$, and $BD$ only $4$.",
      do: [b1.caps(), {text: 'Capacity: the most an arc can carry', id: 'cp'}, {highlight: 'SA', at: 1.6}, {highlight: 'BD', at: 2.4}] },
    { say: "So here's the question for this whole lesson. How much can get from S to T altogether? And once you've got an answer, how could you ever be sure there isn't a cleverer way to send more?",
      do: [{text: 'How much can get from $S$ to $T$? And how can we be sure?', tone: 'accent', id: 'q'}, {highlight: 'nS'}, {highlight: 'nT'}, {draw: {label: [1.1, 2], text: '$?$', anchor: 'c', color: 'yellow', id: 'qm'}, at: 1}], pause: 1 },
    { say: "Let's watch one unit travel. It leaves S, goes along S A, then A D, then D T, and arrives at the sink.",
      t: "Watch one unit travel: $S \\to A \\to D \\to T$.",
      do: [{fade: 'qm'}, ...travel('u', ['S', 'A', 'D', 'T'])] },
    { say: "Now think about what happens at A. Whatever comes into A has to leave A. A junction in a pipe can't store water, and it can't make any either.",
      do: [{fade: 'u'}, {highlight: 'nA'}, {highlight: 'SA'}, {highlight: 'AC'}, {highlight: 'AD'}] },
    { say: "That's called conservation of flow. And it holds at every vertex except two: the source, where flow starts, and the sink, where it ends.",
      do: [{text: 'Conservation of flow: nothing is stored or made at a vertex', id: 'cons'}, {math: '\\text{flow into } A = \\text{flow out of } A', id: 'consm'}, {highlight: 'nS', at: 3}, {highlight: 'nT', at: 4}] },
    { say: "So here are the two rules, stated properly. First, the flow in each arc is between zero and its capacity. Second, at every vertex other than S and T, the flow in equals the flow out.",
      t: "The two rules: $0 \\le$ flow $\\le$ capacity on every arc, and flow in $=$ flow out at every vertex other than $S$ and $T$.",
      do: [{clear: 'board'}, {text: 'The rules for a flow', tone: 'accent'}, {math: '0 \\le \\text{flow in an arc} \\le \\text{capacity}', id: 'r1'}, {math: '\\text{flow in} = \\text{flow out} \\quad (\\text{every vertex except } S, T)', id: 'r2'}], pause: 1.4 },
    { say: "And here's why that gives a sensible total. If nothing piles up anywhere in the middle, everything that leaves S must arrive at T. So the value of the flow is the total out of S, and it's also the total into T.",
      t: "If nothing piles up in the middle, everything that leaves $S$ arrives at $T$: the value of the flow is the total out of $S$, which is also the total into $T$.",
      do: [{math: '\\text{value of the flow} = \\text{total out of } S = \\text{total into } T', id: 'val'}, {box: 'val'}], pause: 1.2 },
    { say: "Let's try one. Suppose S A carries five, S B carries four, and A C carries two. What do the other arcs carry?",
      t: "Suppose $SA$ carries $5$, $SB$ carries $4$ and $AC$ carries $2$. What do the other arcs carry?",
      do: [{clear: 'board'}, {title: 'Example'}, {text: '$SA = 5$, $SB = 4$, $AC = 2$. Find the other flows.', id: 'ex'}, ...b1.set('SA', 5), ...b1.set('SB', 4), ...b1.set('AC', 2)] },
    { say: "Start at A. Five comes in along S A, and two leaves along A C. Conservation says the rest, three, must leave along A D.",
      t: "At $A$: $5$ comes in and $2$ leaves along $AC$, so $3$ must leave along $AD$.",
      do: [{math: 'A:\\ 5 = 2 + AD \\;\\Rightarrow\\; AD = 3', id: 'e1'}, {highlight: 'nA'}, ...b1.set('AD', 3)] },
    { say: "Next, B. Four comes in from S, and the only way out is B D. So B D carries four. That's exactly its capacity, which is allowed.",
      t: "At $B$: $4$ comes in, and the only way out is $BD$, so $BD = 4$, exactly its capacity.",
      do: [{math: 'B:\\ BD = 4 \\le 4', id: 'e2'}, {highlight: 'nB'}, ...b1.set('BD', 4)] },
    { say: "Now D. Three arrives from A and four from B, so seven must leave along D T. And D T's capacity is seven, so it just fits.",
      t: "At $D$: $3 + 4 = 7$ arrives, so $DT = 7$, which just fits.",
      do: [{math: 'D:\\ 3 + 4 = 7 = DT', id: 'e3'}, {highlight: 'nD'}, ...b1.set('DT', 7)] },
    { say: "Your turn. Pause the video and find the flow in C T, and the value of the whole flow.",
      t: "Your turn: find the flow in $CT$, and the value of the flow.",
      do: [{try: 'Pause the video and try: find the flow in $CT$ and the value of the flow.', seconds: 20}] },
    { say: "C T carries two, because two arrives at C. And the value is nine: five plus four out of S, which matches two plus seven into T.",
      t: "$CT = 2$, because $2$ arrives at $C$. The value is $5 + 4 = 9$ out of $S$, matching $2 + 7 = 9$ into $T$.",
      do: [{answer: '$CT = 2; \\ \\text{value} = 5 + 4 = 9 = 2 + 7$'}, ...b1.set('CT', 2)], pause: 1.4 },
    { say: "Here's a common slip. Someone says the flow out of S is thirteen, because S A and S B have capacities seven and six. But capacity is only the most an arc could carry. The flow is what it actually carries.",
      t: "A common slip: the flow out of $S$ is $7 + 6 = 13$. No: those are capacities, the most the arcs could carry.",
      do: [{clear: 'board'}, {text: 'Flow out of $S$ $= 7 + 6 = 13$', id: 'm1'}, {highlight: 'SA', at: 0.5}, {highlight: 'SB', at: 0.5}, {strike: 'm1', at: 2.5}] },
    { say: "So add up flows, not capacities, when you find the value. Here, five plus four is nine.",
      t: "Add flows, not capacities: $5 + 4 = 9$.",
      do: [{text: 'Value $= 5 + 4 = 9$: add flows, not capacities', tone: 'good', id: 'g1'}, {highlight: b1.id('SA')}, {highlight: b1.id('SB')}] },
    { say: "So, in one line: each arc carries at most its capacity, and whatever goes into a vertex comes out again.",
      do: [{text: 'Flow $\\le$ capacity on every arc; flow in $=$ flow out at every vertex except $S$ and $T$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Cuts', k: [1], layout: 'split', figure: fig, beats: [
    { say: "We found a flow of nine. Could we send more? Before we chase a bigger flow, let's find a ceiling: a number the flow can never beat.",
      do: [{title: 'Cuts'}, net(), b2.caps()] },
    { say: "Imagine drawing a line across the network that separates S from T. Every unit that gets from S to T has to cross that line somewhere.",
      t: "Draw a line that separates $S$ from $T$. Every unit that gets from $S$ to $T$ has to cross it.",
      do: [cutLine('k1', CUT_S), {text: 'Every unit must cross the line', id: 'l1'}] },
    { say: "A line like this is called a cut. It splits the vertices into two sets: the source side, with S in it, and the sink side, with T in it.",
      t: "A cut splits the vertices into two sets: the source side, containing $S$, and the sink side, containing $T$.",
      do: [{text: 'A cut: the vertices split in two, $S$ on one side, $T$ on the other', id: 'def0'}, {highlight: 'nS', at: 1.5}, ...['A', 'B', 'C', 'D', 'T'].map(v => ({highlight: 'n' + v, at: 3.5}))] },
    { say: "This cut crosses S A and S B. Their capacities are seven and six. So the flow can't be more than thirteen.",
      t: "This cut crosses $SA$ and $SB$, with capacities $7$ and $6$, so the flow cannot be more than $13$.",
      do: [{highlight: 'SA'}, {highlight: 'SB'}, {math: '\\{S\\} \\mid \\{A, B, C, D, T\\}:\\quad 7 + 6 = 13', id: 'c1'}], pause: 1 },
    { say: "Here's another cut. This time S, B and D are on the source side, and A, C and T are on the sink side.",
      t: "Another cut: $S$, $B$, $D$ on the source side, and $A$, $C$, $T$ on the sink side.",
      do: [{fade: 'k1'}, cutLine('k2', CUT_SBD), {math: '\\{S, B, D\\} \\mid \\{A, C, T\\}', id: 'c2'}] },
    { say: "Which arcs cross it? S A goes from the source side to the sink side. So does D T. But look at A D. It goes from A, on the sink side, back to D, on the source side.",
      t: "$SA$ and $DT$ cross from the source side to the sink side. But $AD$ crosses back, from $A$ on the sink side to $D$ on the source side.",
      do: [{highlight: 'SA'}, {highlight: 'DT', at: 1.5}, {highlight: 'AD', at: 4.5}] },
    { say: "So what does an arc going backwards count? Well, anything in A D is heading away from the sink side. It can't help anything reach T across this line. So it counts zero.",
      t: "An arc crossing backwards carries flow away from the sink side, so it counts zero.",
      do: [{text: '$AD$ crosses back: it counts $0$', tone: 'muted', id: 'ad0'}, {highlight: 'AD'}, {math: 'AD:\\ \\text{sink side} \\to \\text{source side} \\ \\Rightarrow\\ 0', id: 'ad0m'}] },
    { say: "So the capacity of this cut is seven plus seven, which is fourteen. A D adds nothing.",
      t: "The capacity of this cut is $7 + 7 = 14$. $AD$ adds nothing.",
      do: [{replace: 'c2', math: '\\{S, B, D\\} \\mid \\{A, C, T\\}:\\quad 7 + 7 = 14'}], pause: 1.2 },
    { say: "So here's the definition. The capacity of a cut is the total capacity of the arcs crossing it from the source side to the sink side. Arcs crossing the other way count zero.",
      do: [{clear: 'board'}, {text: 'Capacity of a cut $=$ total capacity of the arcs crossing from the source side to the sink side', id: 'def'}, {box: 'def'}], pause: 1.4 },
    { say: "Now, why is every cut a ceiling for every flow? Every unit starts on the source side and ends on the sink side. So at some point it must cross on a forward arc. And the forward arcs together can't carry more than their capacities.",
      do: [{math: '\\text{any flow} \\le \\text{capacity of any cut}', id: 'ineq'}] },
    { say: "A unit could even wander back over the line and then cross again. But that only uses up more forward capacity, never less. So the flow is at most the cut, every single time.",
      do: [{highlight: 'ineq'}, {box: 'ineq', at: 3}], pause: 1.2 },
    { say: "Your turn. Pause the video and find the capacity of the cut with S and A on the source side.",
      t: "Your turn: find the capacity of the cut $\\{S, A\\} \\mid \\{B, C, D, T\\}$.",
      do: [{fade: 'k2'}, cutLine('k3', CUT_SA), {try: 'Pause the video and try: the capacity of the cut $\\{S, A\\} \\mid \\{B, C, D, T\\}$.', seconds: 25}] },
    { say: "The arcs leaving the source side are S B, A C and A D. That's six plus four plus five, which is fifteen. Nothing crosses back on this one.",
      t: "The arcs leaving the source side are $SB$, $AC$ and $AD$: $6 + 4 + 5 = 15$.",
      do: [{answer: '$SB + AC + AD = 6 + 4 + 5 = 15$'}, {highlight: 'SB'}, {highlight: 'AC'}, {highlight: 'AD'}], pause: 1.4 },
    { say: "Now the classic mistake. In the cut with S, B and D on the source side, someone adds A D as well, and gets nineteen. That's wrong, because A D points back towards the source side.",
      t: "The classic mistake: for $\\{S, B, D\\} \\mid \\{A, C, T\\}$, adding $AD$ too and getting $19$.",
      do: [{clear: 'board'}, {fade: 'k3'}, cutLine('k2b', CUT_SBD), {text: '$\\{S, B, D\\} \\mid \\{A, C, T\\}$: $7 + 5 + 7 = 19$', id: 'm'}, {highlight: 'AD', at: 1.5}, {strike: 'm', at: 3}] },
    { say: "Only the forward arcs count. Seven plus seven is fourteen.",
      t: "Only the forward arcs count: $7 + 7 = 14$.",
      do: [{text: '$7 + 7 = 14$: only arcs from the source side to the sink side', tone: 'good', id: 'ok'}, {highlight: 'SA'}, {highlight: 'DT'}] },
    { say: "And notice that a cut doesn't care about the flow at all. It only uses capacities. It's a fact about the pipes, not about what's in them.",
      do: [{text: 'A cut uses capacities only, never the flow.', tone: 'muted', id: 'nb'}, ...Object.keys(cap).map(e => ({highlight: 'c' + e}))] },
    { say: "So the takeaway: every flow is at most every cut, and a cut counts only the arcs crossing from the source side to the sink side.",
      do: [{text: 'Every flow $\\le$ every cut. Count only arcs from the source side to the sink side.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'An initial flow', k: [2], layout: 'split', figure: fig, beats: [
    { say: "Now let's actually build a flow, from nothing. In an exam, the first step is usually to find an initial flow by inspection. That just means: look at the network, and push flow along routes you can see.",
      do: [{title: 'An initial flow'}, net(), b3.caps()] },
    { say: "Start with a route from S to T. Let's take S, A, D, T. How much can it carry? Its arcs have capacities seven, five and seven.",
      t: "Take the route $SADT$. Its arcs have capacities $7$, $5$ and $7$.",
      do: [{highlight: 'SA'}, {highlight: 'AD'}, {highlight: 'DT'}, {math: 'SADT:\\ \\min(7, 5, 7) = 5', id: 'r1'}] },
    { say: "So why the smallest? Well, a route is only as strong as its weakest arc. If A D can only take five, then five is all that can get through.",
      do: travel('u', ['S', 'A', 'D', 'T']) },
    { say: "So S A now carries five, A D carries five, and D T carries five.",
      t: "$SA$, $AD$ and $DT$ now each carry $5$.",
      do: [{fade: 'u'}, ...b3.set('SA', 5), ...b3.set('AD', 5), ...b3.set('DT', 5)] },
    { say: "Look at A D. Its flow equals its capacity. It's full. We call an arc like that saturated.",
      t: "$AD$ is full: its flow equals its capacity. It is saturated.",
      do: [{highlight: 'AD'}, {text: 'Saturated arc: flow $=$ capacity', tone: 'accent', id: 'sat'}], pause: 1.2 },
    { say: "Next route: S, B, D, T. S B has room for six and B D for four, but D T has only two left, because five of its seven are already used.",
      t: "Next, $SBDT$: $SB$ has $6$, $BD$ has $4$, but $DT$ has only $7 - 5 = 2$ left.",
      do: [{highlight: 'SB'}, {highlight: 'BD'}, {highlight: 'DT'}, {math: 'SBDT:\\ \\min(6, 4, 7 - 5) = 2', id: 'r2'}] },
    { say: "So we send two more. Now D T is saturated too.",
      do: [...b3.set('SB', 2), ...b3.set('BD', 2), ...b3.set('DT', 7)] },
    { say: "One more: S, A, C, T. S A has two left, A C has four, and C T has six. So that's two.",
      t: "Then $SACT$: $SA$ has $2$ left, $AC$ has $4$, $CT$ has $6$, so $2$.",
      do: [{math: 'SACT:\\ \\min(7 - 5, 4, 6) = 2', id: 'r3'}, ...b3.set('SA', 7), ...b3.set('AC', 2), ...b3.set('CT', 2)] },
    { say: "Your turn. Pause the video. Which arcs are saturated now, and what's the value of the flow?",
      do: [{try: 'Pause the video and try: which arcs are saturated, and what is the value of the flow?', seconds: 20}] },
    { say: "S A, A D and D T are saturated. And the value is nine: seven out along S A, and two along S B.",
      t: "$SA$, $AD$ and $DT$ are saturated. The value is $7 + 2 = 9$.",
      do: [{answer: 'Saturated: $SA$, $AD$, $DT$. Value $7 + 2 = 9$.'}, {highlight: 'SA'}, {highlight: 'AD'}, {highlight: 'DT'}], pause: 1.4 },
    { say: "Now here's a puzzle. Try to find one more route from S to T with spare room in every arc.",
      do: [{clear: 'board'}, {text: 'Is there another route with room in every arc?', tone: 'accent', id: 'pz'}, {highlight: 'nS'}, {highlight: 'nT', at: 1.5}] },
    { say: "From S, S A is full, so we have to go to B. From B, B D has room, so we reach D. But D T is full. We're stuck.",
      t: "$SA$ is full, so go to $B$; $BD$ has room, so reach $D$; but $DT$ is full. Stuck.",
      do: [{highlight: 'SB'}, {highlight: 'BD', at: 1.8}, {highlight: 'DT', at: 3.6}] },
    { say: "So is nine the biggest flow? It certainly feels like it. But it isn't. This network can carry eleven.",
      t: "Is $9$ the biggest flow? No: this network can carry $11$.",
      do: [{text: 'Is $9$ the maximum? No: the maximum is $11$.', id: 'no'}, {math: '9 \\lt 11 = \\text{maximum flow}', id: 'no2'}], pause: 1 },
    { say: "That's the mistake to avoid. Having no route with spare room in every arc does not mean the flow is maximal. The order we picked our routes in has trapped us.",
      do: [{text: 'No route has room in every arc, so $9$ is maximal.', id: 'm'}, {strike: 'm', at: 2.5}] },
    { say: "The trouble is A D. It's carrying five units that would be better sent another way. So we need a way to undo flow. That's the labelling procedure, and it's next.",
      do: [{highlight: 'AD'}, {text: 'We need a way to undo flow: the labelling procedure.', tone: 'muted', id: 'nx'}] },
    { say: "So the takeaway: find an initial flow by pushing flow along routes you can see, each carrying its smallest spare capacity. An arc that's full is saturated.",
      do: [{text: 'Initial flow: push along routes by inspection, each carrying its smallest spare capacity. Full arcs are saturated.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'The labelling procedure', k: [3], layout: 'split', figure: fig, beats: [
    { say: "So we're stuck at nine, and we need a way to undo flow. Here's the clever idea: reducing the flow in an arc is just like sending flow backwards along it.",
      do: [{title: 'The labelling procedure'}, net(), b4.flows(F9), {text: 'Less flow forwards $=$ some flow sent backwards', tone: 'accent', id: 'idea'}] },
    { say: "Think about B D. It carries two, and its capacity is four. So we could send two more forwards. Or we could send up to two backwards, which really means cancelling flow that's already there.",
      t: "$BD$ carries $2$ out of $4$: we could send $2$ more forwards, or up to $2$ backwards, cancelling flow already there.",
      do: [{highlight: 'BD'}] },
    { say: "So every arc gets two labels. The forward arrow shows the spare capacity. The backward arrow shows the current flow: the amount we could take away.",
      do: [{fade: b4.id('BD')}, {draw: [{vector: [[2.75, 0.85], [3.75, 0.85]], color: 'green', id: 'fw', label: '$2$', anchor: 'n'}, {vector: [[3.75, 0.15], [2.75, 0.15]], color: 'orange', id: 'bw', label: '$2$', anchor: 's'}]},
        {math: '\\text{forward} = \\text{capacity} - \\text{flow}', id: 'd1', note: 'spare capacity'}, {math: '\\text{backward} = \\text{flow}', id: 'd2', note: 'flow that could be cancelled'}], pause: 1.2 },
    { say: "Why is cancelling allowed at all? Because the flow in an arc can be anything from zero up to its capacity. So we can push it up by the spare, or pull it down by the flow, and either way it stays legal.",
      t: "The flow can be anything from $0$ to the capacity: push it up by the spare, or down by the flow, and it stays legal.",
      do: [{math: '0 \\le \\text{flow} \\le \\text{capacity}', id: 'rng'}, {highlight: 'rng'}] },
    { say: "So let's label B D properly. Capacity four, flow two. Forwards: four take away two, which is two. Backwards: two.",
      t: "$BD$: capacity $4$, flow $2$. Forward $4 - 2 = 2$, backward $2$.",
      do: [{clear: 'board'}, {math: 'BD:\\ \\text{forward } 4 - 2 = 2, \\quad \\text{backward } 2', id: 'e1'}, {highlight: 'fw'}, {highlight: 'bw'}] },
    { say: "Now A D. Capacity five, flow five. Forwards: zero. There's no room. Backwards: five. So A D can't take any more, but we could pull back all five.",
      t: "$AD$: capacity $5$, flow $5$. Forward $0$, backward $5$.",
      do: [{math: 'AD:\\ \\text{forward } 5 - 5 = 0, \\quad \\text{backward } 5', id: 'e2'}, {highlight: 'AD'}] },
    { say: "And S B: capacity six, flow two. So forwards four, backwards two.",
      t: "$SB$: capacity $6$, flow $2$. Forward $4$, backward $2$.",
      do: [{math: 'SB:\\ \\text{forward } 6 - 2 = 4, \\quad \\text{backward } 2', id: 'e3'}, {highlight: 'SB'}] },
    { say: "Your turn. Pause the video and write the forward and backward labels for the other four arcs: S A, A C, C T and D T.",
      t: "Your turn: the forward and backward labels on $SA$, $AC$, $CT$ and $DT$.",
      do: [{try: 'Pause the video and try: the labels on $SA$, $AC$, $CT$ and $DT$.', seconds: 30}] },
    { say: "Here they are. S A: zero and seven. A C: two and two. C T: four and two. And D T: zero and seven. Notice that a forward label of zero always means a saturated arc.",
      t: "$SA$: $0$ and $7$. $AC$: $2$ and $2$. $CT$: $4$ and $2$. $DT$: $0$ and $7$. A forward label of $0$ means a saturated arc.",
      do: [{answer: '$SA$: $0, 7$; $AC$: $2, 2$; $CT$: $4, 2$; $DT$: $0, 7$'}, {clear: 'board', at: 3}, {table: [['arc', '$SA$', '$SB$', '$AC$', '$AD$', '$BD$', '$CT$', '$DT$'], ['forward', '$0$', '$4$', '$2$', '$0$', '$2$', '$4$', '$0$'], ['backward', '$7$', '$2$', '$2$', '$5$', '$2$', '$2$', '$7$']], id: 'tab', at: 3.3}], pause: 1.4 },
    { say: "Here's a quick check that catches slips. On every arc, the forward label plus the backward label gives back the capacity.",
      do: [{math: '\\text{forward} + \\text{backward} = \\text{capacity}', id: 'chk'}, {box: 'chk'}], pause: 1 },
    { say: "Now the common mistake. People write the capacity as the forward label, forgetting the flow that's already there. For S B, that gives six. But two of those six are in use, so it should be four.",
      t: "The common mistake: $SB$ forward $= 6$. Two of the six are in use, so it is $6 - 2 = 4$.",
      do: [{text: '$SB$ forward $= 6$', id: 'm'}, {strike: 'm', at: 2.5}, {text: '$SB$ forward $= 6 - 2 = 4$', tone: 'good', id: 'ok', at: 5}] },
    { say: "So the takeaway: the forward label is the spare capacity, and the backward label is the flow you could cancel.",
      do: [{text: 'Forward label: spare capacity. Backward label: the flow you could cancel.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Flow-augmenting routes', k: [4], layout: 'split', figure: fig, beats: [
    { say: "Now we can escape the trap. A flow-augmenting route goes from S to T, and it's allowed to use arcs in either direction.",
      do: [{title: 'Flow-augmenting routes'}, net(), b5.flows(F9)] },
    { say: "Going forwards along an arc, you need spare capacity. Going backwards against an arc, you need flow that can be cancelled.",
      do: [{list: ['Forwards along an arc: uses its spare capacity', 'Backwards against an arc: cancels some of its flow']}, {highlight: 'SB', at: 0.5}, {highlight: 'AD', at: 3}] },
    { say: "Let's look for one. From S, take S B forwards, with four spare. Then B D forwards, with two spare. That gets us to D, but D T is full.",
      t: "From $S$: $SB$ forwards ($4$ spare), then $BD$ forwards ($2$ spare). $DT$ is full.",
      do: [{highlight: 'SB'}, {highlight: 'BD', at: 2.5}, {highlight: 'DT', at: 5}] },
    { say: "But D has another arc: A D, coming in from A. We can travel along it backwards, from D to A, because it carries five that we could cancel.",
      t: "$AD$ comes into $D$: travel along it backwards, from $D$ to $A$, cancelling up to $5$.",
      do: [{highlight: 'AD'}] },
    { say: "From A, go forwards along A C, with two spare. Then C T, with four spare. And we've reached T.",
      t: "Then $AC$ forwards ($2$ spare) and $CT$ forwards ($4$ spare), reaching $T$.",
      do: [{highlight: 'AC'}, {highlight: 'CT', at: 1.8}, {math: 'S \\to B \\to D \\to A \\to C \\to T', id: 'rt'}] },
    { say: "How much extra can it carry? The smallest label along it. Four, two, five, two and four. So two.",
      t: "The extra flow is the smallest label along the route: $\\min(4, 2, 5, 2, 4) = 2$.",
      do: [{math: '\\min(4, 2, 5, 2, 4) = 2', id: 'mn'}, {box: 'mn'}], pause: 1.4 },
    { say: "So what does this actually do to the pipes? Watch. Two more units go from S to B, and on to D.",
      do: travel('u', ['S', 'B', 'D']) },
    { say: "At D, they take the place of two units that used to come from A. So A D now carries two less: three instead of five.",
      t: "At $D$ they replace two units that came from $A$, so $AD$ carries $5 - 2 = 3$.",
      do: [{fade: 'u'}, ...b5.set('AD', 3), {highlight: 'AD'}] },
    { say: "And those two units at A, no longer needed by D, head off along A C, and on to T.",
      do: travel('w', ['A', 'C', 'T']) },
    { say: "So S B goes up to four, B D to four, A D down to three, A C up to four, and C T up to four.",
      t: "$SB = 4$, $BD = 4$, $AD = 3$, $AC = 4$, $CT = 4$.",
      do: [{fade: 'w'}, ...b5.set('SB', 4), ...b5.set('BD', 4), ...b5.set('AC', 4), ...b5.set('CT', 4)] },
    { say: "Check the vertices. At A: seven in, and four plus three out. At D: three plus four in, and seven out. Everything balances. The flow is now eleven.",
      t: "At $A$: $7 = 4 + 3$. At $D$: $3 + 4 = 7$. The flow is now $7 + 4 = 11$.",
      do: [{clear: 'board'}, {math: 'A:\\ 7 = 4 + 3, \\qquad D:\\ 3 + 4 = 7', id: 'bal'}, {math: '\\text{value} = 7 + 4 = 11', id: 'v11'}, {box: 'v11'}], pause: 1.4 },
    { say: "Why is this always legal? Forward arcs rise by no more than their spare. The backward arc falls by no more than its flow. And at each vertex on the route, what's added and what's taken away cancel out.",
      do: [{text: 'Each vertex on the route: what is added and what is removed cancel out.', id: 'why'}, {highlight: 'SB'}, {highlight: 'BD'}, {highlight: 'AD', at: 3}, {highlight: 'nB', at: 6}, {highlight: 'nD', at: 6.5}, {highlight: 'nA', at: 7}, {highlight: 'nC', at: 7.5}] },
    { say: "Then update the labels on the route. On forward arcs, the forward label goes down by two and the backward label goes up by two. On the backward arc, it's the other way round.",
      do: [{text: 'Update the labels: forward arcs $-2$ spare, $+2$ flow; the backward arc the other way.', tone: 'muted', id: 'upd'}, {math: 'SB:\\ (4, 2) \\to (2, 4), \\qquad AD:\\ (0, 5) \\to (2, 3)', id: 'updm', note: '(forward, backward)'}, {highlight: 'SB'}, {highlight: 'AD', at: 4}] },
    { say: "Your turn. Pause the video. With the new flow, can you find another flow-augmenting route?",
      do: [{try: 'Pause the video and try: is there another flow-augmenting route?', seconds: 25}] },
    { say: "No. From S, S A is full, so we go to B. B D is now full, and nothing flows into B that could be cancelled. So we can't get past B.",
      t: "No. $SA$ is full, so go to $B$; $BD$ is full, and nothing flows into $B$ to cancel. We cannot get past $B$.",
      do: [{answer: 'No: from $S$ we can only reach $B$.'}, {highlight: 'SA'}, {highlight: 'BD'}], pause: 1.4 },
    { say: "Watch out for this one. When the route runs backwards along A D, the flow in A D goes down, not up. Writing A D as seven is wrong, and it's over the capacity anyway.",
      t: "When the route runs backwards along $AD$, its flow goes down: $5 - 2 = 3$, not $5 + 2 = 7$.",
      do: [{clear: 'board'}, {text: '$AD = 5 + 2 = 7$', id: 'm'}, {highlight: 'AD'}, {strike: 'm', at: 2.5}, {text: '$AD = 5 - 2 = 3$: a backward step cancels flow', tone: 'good', id: 'ok', at: 4.5}, {highlight: b5.id('AD'), at: 4.5}] },
    { say: "So the takeaway: a flow-augmenting route can use spare capacity forwards and cancel flow backwards, and it carries the smallest label along it.",
      do: [{text: 'An augmenting route uses spare capacity forwards and cancels flow backwards; it carries its smallest label.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Maximum flow, minimum cut', k: [5], layout: 'split', figure: fig, beats: [
    { say: "We've got a flow of eleven, and we couldn't find another route. But in an exam, I couldn't find one isn't a proof. So how do we prove that eleven is the maximum?",
      t: "We have a flow of $11$ and no augmenting route. How do we prove $11$ is the maximum?",
      do: [{title: 'Maximum flow, minimum cut'}, net(), b6.flows(F11), {text: 'Flow $= 11$. Is it the maximum?', tone: 'accent', id: 'q'}] },
    { say: "Remember from part two: every flow is at most every cut. So if we can find a cut of eleven, then no flow can ever beat eleven.",
      t: "Every flow $\\le$ every cut. So a cut of $11$ would mean no flow can beat $11$.",
      do: [{math: '\\text{any flow} \\le \\text{any cut}', id: 'ineq'}] },
    { say: "Here's how to find the right cut. When the labelling gets stuck, look at the vertices you could still reach from S. Here, that's just S and B.",
      t: "When the labelling gets stuck, take the vertices you can still reach from $S$: here, $S$ and $B$.",
      do: [{highlight: 'nS'}, {highlight: 'nB'}] },
    { say: "Draw the cut around them. It crosses S A and B D.",
      t: "The cut around $S$ and $B$ crosses $SA$ and $BD$.",
      do: [cutLine('k', CUT_SB), {highlight: 'SA', at: 1.2}, {highlight: 'BD', at: 1.2}] },
    { say: "Its capacity is seven plus four, which is eleven. Exactly our flow.",
      t: "Its capacity is $7 + 4 = 11$: exactly the flow.",
      do: [{math: '\\{S, B\\} \\mid \\{A, C, D, T\\}:\\quad 7 + 4 = 11', id: 'c'}], pause: 1.2 },
    { say: "So the flow is eleven, and no flow can be more than eleven. That proves it. Eleven is the maximum flow.",
      do: [{text: 'Flow $11$ $=$ cut $11$, so $11$ is the maximum flow.', tone: 'good', id: 'pr'}, {box: 'pr'}], pause: 1.4 },
    { say: "This is the maximum flow minimum cut theorem. The largest flow through a network equals the smallest capacity of any cut.",
      do: [{clear: 'board'}, {math: '\\text{maximum flow} = \\text{minimum cut}', id: 'mfmc'}, {box: 'mfmc'}], pause: 1.6 },
    { say: "But why does a matching cut always turn up? Think about the vertices you can reach when you're stuck. Any forward arc leaving that set must be full, or you could reach further.",
      do: [{list: ['Arcs leaving the reachable set: all saturated', 'Arcs coming back into it: all empty']}, {highlight: 'nS'}, {highlight: 'nB'}, {highlight: 'SA', at: 3}, {highlight: 'BD', at: 3}] },
    { say: "And any arc coming back into the set must be empty, or you could cancel along it and reach further that way. So everything crossing the cut goes forwards at full capacity, and the flow equals the cut.",
      do: [{math: '\\text{flow} = \\text{capacity of that cut}', id: 'eq'}, {highlight: 'eq'}], pause: 1.2 },
    { say: "Check it here. S A and B D are both saturated, and no arc comes back into S or B at all.",
      t: "Here $SA$ and $BD$ are both saturated, and no arc comes back into $\\{S, B\\}$.",
      do: [{highlight: 'SA'}, {highlight: 'BD'}] },
    { say: "Your turn. Pause the video. Find the capacity of the cut with S, A, B and D on the source side. Is it a minimum cut too?",
      t: "Your turn: the capacity of the cut $\\{S, A, B, D\\} \\mid \\{C, T\\}$. Is it a minimum cut too?",
      do: [{try: 'Pause the video and try: the cut $\\{S, A, B, D\\} \\mid \\{C, T\\}$. Is it a minimum cut?', seconds: 25}] },
    { say: "It crosses A C and D T: four plus seven, which is eleven. So yes, it's another minimum cut. A network can have more than one.",
      t: "It crosses $AC$ and $DT$: $4 + 7 = 11$. Yes, another minimum cut.",
      do: [{answer: '$AC + DT = 4 + 7 = 11$'}, {fade: 'k'}, cutLine('k2', CUT_SABD), {highlight: 'AC', at: 1.5}, {highlight: 'DT', at: 1.5}], pause: 1.4 },
    { say: "Here's a trap. Finding a cut of thirteen, like the one around S, proves nothing about a flow of eleven. Thirteen is a ceiling, but there's a gap. You need a cut that equals the flow.",
      t: "A trap: a cut of $13$ does not prove a flow of $11$ is maximal. You need a cut equal to the flow.",
      do: [{clear: 'board'}, {fade: 'k2'}, cutLine('k4', CUT_S), {text: 'Cut $13 \\ge$ flow $11$, so $11$ is maximal.', id: 'm'}, {strike: 'm', at: 3}] },
    { say: "In an exam, write it like this. The flow has value eleven. The cut through S A and B D has capacity eleven. So by the maximum flow minimum cut theorem, the flow is maximal.",
      t: "Write: the flow has value $11$; the cut through $SA$ and $BD$ has capacity $11$; so by the maximum flow–minimum cut theorem the flow is maximal.",
      do: [{fade: 'k4'}, cutLine('k5', CUT_SB), {text: 'Flow $= 11$; cut through $SA$, $BD$ $= 11$; so by max flow–min cut, the flow is maximal.', tone: 'good', id: 'ex'}, {highlight: 'SA', at: 2}, {highlight: 'BD', at: 2}] },
    { say: "So the takeaway: to prove a flow is maximal, find a cut with the same value.",
      do: [{text: 'To prove a flow is maximal, find a cut with the same value.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]}
  ]};
})();
