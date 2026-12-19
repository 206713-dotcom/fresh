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
/* The video, written by hand: short parts, one point of the specification each, in its order. */
(function () {
  /* a directed network: N maps a vertex to [x, y, anchor of its name]; arcs are drawn short of the vertices, with an
     arrow, and their numbers sit beside the middle of the arc (side 1 or -1 picks which side) */
  const net = N => {
    const P = k => N[k].slice(0, 2);
    const ends = (a, b, g = 0.28) => { const [x0, y0] = P(a), [x1, y1] = P(b), d = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / d, uy = (y1 - y0) / d;
      return [[x0 + g * ux, y0 + g * uy], [x1 - g * ux, y1 - g * uy]]; };
    return {
      nodes: ks => ks.map(k => ({point: P(k), id: 'n' + k, label: '$' + k.replace(/(\d)/, '_$1') + '$', anchor: N[k][2] || 'n', color: 'white'})),
      arc: (a, b, o = {}) => ({seg: ends(a, b), arrow: true, id: o.id || a + b, color: o.color || 'muted', ...(o.dashed ? {dashed: true} : {})}),
      ends,
      lab: (a, b, text, side = 1, o = {}) => { const [x0, y0] = P(a), [x1, y1] = P(b), d = Math.hypot(x1 - x0, y1 - y0), f = o.at || 0.5, off = o.off || 0.32;
        return {label: [x0 + f * (x1 - x0) - side * off * (y1 - y0) / d, y0 + f * (y1 - y0) + side * off * (x1 - x0) / d], text: '$' + text + '$', id: o.id, color: o.color || 'white'}; }
    };
  };

  /* the network of Parts 1 to 4: lower and upper capacities on every arc */
  const G = net({S: [0, 2, 'w'], A: [3, 3.5, 'n'], B: [3, 0.5, 's'], T: [6, 2, 'e']});
  const ARCS = [['S', 'A', 0, 9, 1], ['S', 'B', 0, 8, -1], ['B', 'A', 3, 5, 1], ['A', 'T', 1, 7, 1], ['B', 'T', 0, 10, -1]];
  const base = () => [{draw: G.nodes(['S', 'A', 'B', 'T'])}, {draw: ARCS.map(([a, b]) => G.arc(a, b))},
    {draw: ARCS.map(([a, b, l, u, s]) => G.lab(a, b, l + ',\\,' + u, s, {id: 'c' + a + b}))}];
  /* a flow: its numbers in yellow, on the other side of each arc from the capacities */
  const flow = (vals, tag, color = 'yellow') => ARCS.map(([a, b, , , s], i) => G.lab(a, b, vals[i], -s, {id: tag + a + b, color, off: 0.42}));
  const FIG = {view: [-0.7, 6.7, -0.5, 4.3], axes: false, grid: false, equal: true};
  /* the cut separating S and A from B and T */
  const CUT = [{seg: [[-0.5, 0.7], [5.0, 2.0], [5.0, 4.25]], dashed: true, color: 'pink', id: 'cut'}, {label: [5.0, 4.1], text: '$C_1$', anchor: 'e', color: 'pink', id: 'cutl'}];

  const scenes = [];

  /* ---------- Part 1: lower capacities ---------- */
  scenes.push({
    part: 'Lower capacities', k: [0], layout: 'split', figure: FIG,
    beats: [
      {say: "So today, we're going to make flow networks more realistic. Some pipes must always carry a minimum amount. Some networks have several sources. And some junctions can only handle so much. And by the end, you'll be able to model all three, and still find the maximum flow.",
        do: [{title: 'Flows in networks 2'}, {text: 'Pearson Edexcel 9FM0 · Decision Mathematics 2', tone: 'muted'},
          Object.assign({draw: [{seg: [[-0.3, 2], [1.5, 2]], arrow: true, color: 'green', id: 'm1'}, {label: [0.6, 2.3], text: '$\\ge l$', anchor: 'n', color: 'green', id: 'm1l'}]}, {at: 0.25}),
          Object.assign({draw: [{point: [2.2, 3], id: 'm2a', label: '$S_1$', anchor: 'w'}, {point: [2.2, 1], id: 'm2b', label: '$S_2$', anchor: 'w'}, {point: [3.8, 2], id: 'm2c'},
            {seg: [[2.4, 2.88], [3.6, 2.12]], arrow: true, color: 'muted', id: 'm2d'}, {seg: [[2.4, 1.12], [3.6, 1.88]], arrow: true, color: 'muted', id: 'm2e'}]}, {at: 0.45}),
          Object.assign({draw: [{seg: [[4.4, 2], [5.15, 2]], arrow: true, color: 'muted', id: 'm3a'}, {circle: [[5.6, 2], 0.4], color: 'orange', id: 'm3'}, {seg: [[6.05, 2], [6.6, 2]], arrow: true, color: 'muted', id: 'm3b'},
            {label: [5.6, 2.5], text: '$\\le 9$', anchor: 'n', color: 'orange', id: 'm3l'}]}, {at: 0.7})]},
      {say: "Think of a cooling system in a factory. If water stops flowing through a pipe, something overheats. So that pipe needs at least some flow, all the time.",
        do: [{text: 'A pipe that must never run dry.', tone: 'accent'}, ...['m2a', 'm2b', 'm2c', 'm2d', 'm2e', 'm3a', 'm3', 'm3b', 'm3l'].map(id => ({fade: id})),
          {highlight: 'm1'}, {draw: {label: [0.6, 1.6], text: 'never $0$', anchor: 's', color: 'pink', id: 'm1n'}}]},
      {say: "Until now, every arc had just one number: its capacity, the most it could carry. And the least it could carry was zero.",
        do: [{fade: 'm1l'}, {fade: 'm1n'}, {draw: {label: [0.6, 2.3], text: '$0 \\le \\text{flow} \\le c$', anchor: 'n', id: 'm1c'}}, {math: '\\text{before: } \\ 0 \\le \\text{flow} \\le c', id: 'old'}]},
      {say: "Now each arc gets two numbers. The lower capacity is the least it must carry. The upper capacity is the most it can carry.", pause: 1,
        do: [{fade: 'm1c'}, {draw: {label: [0.6, 2.3], text: '$l \\le \\text{flow} \\le u$', anchor: 'n', color: 'green', id: 'm1u'}}, {text: 'Now: a lower capacity $l$ and an upper capacity $u$.', id: 'lu', tone: 'good'}, {math: 'l \\le \\text{flow} \\le u', id: 'rng'}, {box: 'rng'}]},
      {say: "Here's a network. Source S on the left, sink T on the right, and vertices A and B in between.",
        do: [{clear: 'all'}, {title: 'Reading the arcs'}, ...base().slice(0, 2)]},
      {say: "On each arc, the first number is the lower capacity, and the second is the upper capacity.",
        do: [base()[2], {text: 'First number: lower capacity. Second: upper capacity.'}]},
      {say: "Look at arc B A. It says three, five. So B A must carry at least three, and at most five. Three, four or five are fine. Zero isn't allowed any more.",
        t: 'Arc $BA$: $3 \\le \\text{flow} \\le 5$.',
        do: [{highlight: 'BA'}, {highlight: 'cBA'}, {math: 'BA\\!: \\ 3 \\le \\text{flow} \\le 5', id: 'ba'}]},
      {say: "Arc A T says one, seven. So at least one unit must reach the sink straight from A.",
        do: [{highlight: 'AT'}, {math: 'AT\\!: \\ 1 \\le \\text{flow} \\le 7', id: 'at'}]},
      {say: "And arcs with a lower capacity of zero, like S A, behave just like before.",
        do: [{highlight: 'SA'}, {text: 'A lower capacity of $0$ is the old kind of arc.', tone: 'muted'}]},
      {say: "So why does this matter? Before, sending nothing at all was always a valid flow. Now it isn't. Arc B A must carry three, so something has to come into B, and go out of A.",
        do: [{clear: 'board'}, {title: 'Why it matters'}, {text: 'Zero flow everywhere is no longer allowed.', id: 'z', tone: 'accent'}, {math: 'BA = 0 < 3', id: 'z0'}, {strike: 'z0'},
          {highlight: 'BA'}, {draw: G.lab('B', 'A', 3, -1, {id: 'z3', color: 'yellow', off: 0.42})},
          Object.assign({highlight: 'SB'}, {at: 0.6}), Object.assign({highlight: 'AT'}, {at: 0.75})]},
      {say: "So even finding a flow that works at all takes some care. That's the next part.",
        do: [{text: 'Even finding one flow that works takes care.', tone: 'muted'},
          {draw: [G.lab('S', 'A', '?', -1, {id: 'zq1', color: 'yellow', off: 0.42}), G.lab('S', 'B', '?', 1, {id: 'zq2', color: 'yellow', off: 0.42}), G.lab('A', 'T', '?', -1, {id: 'zq3', color: 'yellow', off: 0.42}), G.lab('B', 'T', '?', 1, {id: 'zq4', color: 'yellow', off: 0.42})]}]},
      {say: "And if the two numbers are the same, say four and four? Then the flow in that arc is fixed at exactly four.", pause: 1,
        do: [{text: 'Lower $=$ upper: the flow is fixed.'}, {math: '4 \\le \\text{flow} \\le 4 \\;\\Rightarrow\\; \\text{flow} = 4', id: 'fix'}, {box: 'fix'}]},
      {say: "Your turn. An arc is labelled two, six. Which of these flows are allowed: zero, two, five, seven?",
        do: [{clear: 'board'}, {title: 'Your turn'}, ...['z3', 'zq1', 'zq2', 'zq3', 'zq4'].map(id => ({fade: id})), {text: 'An arc is labelled $2,\\,6$. Which flows are allowed: $0$, $2$, $5$, $7$?'}, {try: 'Pause the video and try.', seconds: 15}]},
      {say: "Two and five are allowed. Zero is below the lower capacity, and seven is above the upper one.", pause: 1.4,
        do: [{answer: '2 \\text{ and } 5 \\text{ only}'}]},
      {say: "A slip to watch for: reading the first number as the flow. In this lesson, the arc's two numbers are both capacities. Flows will be shown separately.",
        do: [{text: 'The first number is the flow in the arc.', id: 'bad'}, {strike: 'bad'}, {text: 'Both numbers are capacities: the least and the most.', tone: 'good'}]},
      {say: "So, the takeaway. Every arc's flow must sit between its lower and upper capacities.", pause: 1.6,
        do: [{text: 'Flow in each arc: at least $l$, at most $u$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 2: feasible flows ---------- */
  scenes.push({
    part: 'Is the flow feasible?', k: [1], layout: 'split', figure: FIG,
    beats: [
      {say: "A flow that obeys all the rules is called feasible. So what are the rules? There are two.",
        do: [{title: 'Feasible flows'}, ...base()]},
      {say: "Rule one: every arc's flow is between its lower and upper capacities.",
        do: [{text: '1. Every arc: $l \\le \\text{flow} \\le u$.', id: 'r1'}, ...ARCS.map(([a, b], i) => Object.assign({highlight: 'c' + a + b}, {at: 0.2 + 0.12 * i}))]},
      {say: "Rule two: at every vertex apart from the source and the sink, the flow in equals the flow out. Nothing is stored, and nothing leaks.", pause: 1,
        do: [{text: '2. Every vertex except $S$ and $T$: flow in $=$ flow out.', id: 'r2'}, {box: 'r1'}, {box: 'r2'}]},
      {say: "Here's a flow, in yellow. S A three, S B seven, B A three, A T six, and B T four.",
        t: '$SA = 3$, $SB = 7$, $BA = 3$, $AT = 6$, $BT = 4$.',
        do: [{clear: 'board'}, {title: 'Check this flow'}, {draw: flow([3, 7, 3, 6, 4], 'f')}]},
      {say: "First, the arcs. Three is between zero and nine. Seven is between zero and eight. Three is between three and five. Six is between one and seven. Four is between zero and ten. All fine.",
        do: [{table: [['arc', 'SA', 'SB', 'BA', 'AT', 'BT'], ['flow', '3', '7', '3', '6', '4'], ['range', '0–9', '0–8', '3–5', '1–7', '0–10']]}, {text: 'Every arc is in range.', tone: 'good'}]},
      {say: "Now the vertices. Into A come three from S and three from B, which is six. Out of A goes six to T. Balanced.",
        t: '$A$: in $3 + 3 = 6$, out $6$.',
        do: [{highlight: 'nA'}, {math: 'A\\!: \\ 3 + 3 = 6 = 6', id: 'va'}]},
      {say: "Into B come seven from S. Out of B go three to A and four to T, which is seven. Balanced too. So the flow is feasible.", pause: 1.2,
        t: '$B$: in $7$, out $3 + 4 = 7$. Feasible.',
        do: [{highlight: 'nB'}, {math: 'B\\!: \\ 7 = 3 + 4', id: 'vb'}, {text: 'Feasible.', id: 'ok', tone: 'good'}, {box: 'ok'}]},
      {say: "And its value? That's the total leaving the source: three plus seven, ten. It's also the total reaching the sink, six plus four. It has to be, since nothing is lost on the way.",
        t: 'Value $= 3 + 7 = 6 + 4 = 10$.',
        do: [{math: '\\text{value} = 3 + 7 = 6 + 4 = 10', id: 'val'}]},
      {say: "Now a flow that fails. S A six, S B five, B A two, A T eight, B T three.",
        do: [{clear: 'board'}, {title: 'And this one?'}, {fade: 'fSA'}, {fade: 'fSB'}, {fade: 'fBA'}, {fade: 'fAT'}, {fade: 'fBT'}, {draw: flow([6, 5, 2, 8, 3], 'g', 'orange')}]},
      {say: "The vertices are fine: A has eight in and eight out, and B has five in and five out. But look at the arcs.",
        do: [{math: 'A\\!: \\ 6 + 2 = 8, \\qquad B\\!: \\ 5 = 2 + 3'}]},
      {say: "B A carries two, but its lower capacity is three. And A T carries eight, but its upper capacity is seven. So it's not feasible.", pause: 1.2,
        do: [{highlight: 'gBA'}, {highlight: 'gAT'}, {text: '$BA = 2 < 3$ and $AT = 8 > 7$: not feasible.', id: 'no', tone: 'accent'}]},
      {say: "Your turn. Is this one feasible? S A four, S B eight, B A four, A T seven, B T five.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {fade: 'gSA'}, {fade: 'gSB'}, {fade: 'gBA'}, {fade: 'gAT'}, {fade: 'gBT'}, {draw: flow([4, 8, 4, 7, 5], 'h')},
          {try: 'Pause the video and try: check the arcs, then the vertices.', seconds: 25}]},
      {say: "Every arc is in range. But B has eight coming in and nine going out: four to A and five to T. That's not conserved, so it's not feasible.", pause: 1.4,
        t: '$B$: in $8$, out $4 + 5 = 9$. Not feasible.',
        do: [{answer: 'B\\!: \\ \\text{in } 8, \\ \\text{out } 4 + 5 = 9: \\ \\text{not feasible}'}]},
      {say: "That's the common mistake: checking the arcs and forgetting the vertices. A question that asks why a flow isn't feasible wants the exact arc or vertex, with the numbers.",
        do: [{text: 'All arcs are in range, so it is feasible.', id: 'bad'}, {strike: 'bad'}, {text: 'Check every arc and every vertex.', tone: 'good'}]},
      {say: "So, the takeaway. Feasible means every arc in range, and every inner vertex balanced.", pause: 1.6,
        do: [{text: 'Feasible: arcs in range, inner vertices balanced.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 3: cuts with lower capacities ---------- */
  scenes.push({
    part: 'Cuts with lower capacities', k: [2], layout: 'split', figure: FIG,
    beats: [
      {say: "Remember cuts? A cut splits the vertices into two sets: one holding the source, the other holding the sink. Every unit of flow has to cross it somewhere.",
        do: [{title: 'Cuts'}, ...base()]},
      {say: "Here's a cut, C one. It puts S and A on the source side, and B and T on the sink side.",
        do: [{draw: CUT}, {text: '$C_1$: $\\{S, A\\}$ on one side, $\\{B, T\\}$ on the other.'}]},
      {say: "Which arcs cross it? S B goes from the source side to the sink side. So does A T. Those are forward arcs.",
        do: [{highlight: 'SB'}, {highlight: 'AT'}, {text: 'Forward: $SB$ and $AT$.', id: 'fw'}]},
      {say: "But B A goes the other way, from the sink side back to the source side. It's a backward arc.",
        do: [{highlight: 'BA'}, {text: 'Backward: $BA$.', id: 'bw'}]},
      {say: "Without lower capacities, backward arcs counted zero. Now they don't. Here's the new rule.",
        do: [{clear: 'board'}, {title: 'The capacity of a cut'}, {highlight: 'BA'}, {highlight: 'cBA'}, {math: '\\text{backward } BA\\!: \\ \\text{was } 0, \\ \\text{now } {-}l = -3', id: 'bwas'}]},
      {say: "Add the upper capacities of the forward arcs. Then subtract the lower capacities of the backward arcs.", pause: 1.4,
        do: [{math: '\\text{capacity} = \\sum_{\\text{forward}} u \\; - \\sum_{\\text{backward}} l', id: 'rule'}, {box: 'rule'}]},
      {say: "So for C one, that's eight for S B, plus seven for A T, minus three for B A. Twelve.", pause: 1.2,
        t: '$C_1 = 8 + 7 - 3 = 12$.',
        do: [{math: 'C_1 = 8 + 7 - 3 = 12', id: 'c1'}, {box: 'c1'}]},
      {say: "So why subtract? Think about the units crossing the cut. What really matters is the net flow: what crosses forwards, minus what comes back.",
        do: [{clear: 'board'}, {title: 'Why subtract?'}, {math: '\\text{net flow} = \\text{forward} - \\text{backward}', id: 'nf'}]},
      {say: "Every unit that reaches the sink crosses this cut, net, exactly once. So the value of any flow equals its net flow across any cut.",
        do: [{draw: {seg: [[0.4, 2.02], [2.75, 3.15], [3.25, 3.15], [5.6, 1.98]], arrow: true, color: 'green', id: 'p1'}}, {highlight: 'p1'},
          {text: 'The value of the flow $=$ the net flow across any cut.', tone: 'good'}]},
      {say: "Forward arcs carry at most their upper capacities: eight plus seven, fifteen. And B A must carry at least three back. So the net flow is at most fifteen minus three.",
        t: 'Forward at most $8 + 7 = 15$; backward at least $3$; so net at most $15 - 3 = 12$.',
        do: [{fade: 'p1'}, {highlight: 'SB'}, {highlight: 'AT'}, Object.assign({highlight: 'BA'}, {at: 0.6}), {math: '\\text{net} \\le (8 + 7) - 3 = 12', id: 'w'}, {box: 'w'}]},
      {say: "Those three units that B A forces back have to cross forwards a second time. That's the flow the cut loses.", pause: 1,
        do: [{fade: 'p1'}, {draw: {seg: [[0.4, 1.95], [3.25, 0.85], [3.25, 3.1], [5.6, 2.02]], arrow: true, color: 'orange', id: 'p2'}},
          {math: '+1 \\ (SB) \\; -1 \\ (BA) \\; +1 \\ (AT) = +1', id: 'pp'},
          {text: 'What a backward arc must carry back is lost to the cut.', tone: 'muted'}]},
      {say: "Your turn. Find the capacity of the cut that puts S and B on the source side, and A and T on the sink side.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {fade: 'cut'}, {fade: 'cutl'}, {fade: 'p2'}, {text: 'Cut: $\\{S, B\\}$ and $\\{A, T\\}$.'}, {try: 'Pause the video and try: which arcs cross, and which way?', seconds: 25}]},
      {say: "S A, B A and B T all go forwards: nine, five and ten. Nothing comes back. So the capacity is twenty four.", pause: 1.4,
        t: 'Forward $SA$, $BA$, $BT$: $9 + 5 + 10 = 24$.',
        do: [{answer: '9 + 5 + 10 = 24'}, {draw: {seg: [[-0.5, 2.5], [2, 2.5], [3.7, 1.2], [3.7, -0.3], [2.3, -0.3], [-0.5, 1.4], [-0.5, 2.5]], dashed: true, color: 'pink', id: 'cut2'}}]},
      {say: "Notice B A was backward in the first cut, but it's forward in this one. Its direction depends on the cut, so check each time.",
        do: [{highlight: 'BA'}, {highlight: 'cut2'}, {math: 'C_1\\!: \\ BA \\text{ backward} \\qquad \\text{here: } BA \\text{ forward}'}, {text: '$BA$ was backward for $C_1$, but forward here.', tone: 'muted'}]},
      {say: "The common mistakes, for C one: ignoring the backward arc, which gives fifteen, or subtracting its upper capacity, which gives ten. Both are wrong.",
        do: [{fade: 'cut2'}, {draw: CUT}, {math: 'C_1 = 8 + 7 = 15', id: 'b1'}, {strike: 'b1'}, {math: 'C_1 = 8 + 7 - 5 = 10', id: 'b2'}, {strike: 'b2'}]},
      {say: "So, the takeaway. Forward arcs add their upper capacities. Backward arcs subtract their lower capacities.", pause: 1.6,
        do: [{text: 'Forward: add $u$. Backward: subtract $l$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 4: maximum flow, minimum cut ---------- */
  scenes.push({
    part: 'Maximum flow equals minimum cut', k: [3], layout: 'split', figure: FIG,
    beats: [
      {say: "We showed that any flow is at most the capacity of any cut. So if we find a flow and a cut with the same value, the flow must be the biggest, and the cut the smallest.",
        do: [{title: 'Maximum flow, minimum cut'}, ...base(), {math: '\\text{any flow} \\le \\text{any cut}', id: 'ineq'}]},
      {say: "That's the maximum flow, minimum cut theorem. It still holds with lower capacities, as long as you work out cuts the new way.", pause: 1.2,
        do: [{text: 'Maximum flow $=$ minimum cut, with backward arcs subtracting $l$.', id: 'thm', tone: 'good'}, {box: 'thm'}]},
      {say: "Let's find the maximum flow here. Start from the feasible flow we checked: value ten.",
        do: [{clear: 'board'}, {title: 'Find the maximum'}, {draw: flow([3, 7, 3, 6, 4], 'f')}, {math: '\\text{value} = 10', id: 'v'}]},
      {say: "Where did that first flow come from? By inspection. A good start is to put every arc at its lower capacity, then add flow where a vertex doesn't balance, until every vertex does.",
        do: [{highlight: 'cBA'}, {highlight: 'cAT'}, {math: '\\text{start at } l\\!: \\ BA = 3, \\ AT = 1', id: 'st1'},
          Object.assign({math: '\\text{balance } A, B \\;\\to\\; 3, 7, 3, 6, 4', id: 'st2'}, {at: 0.55}), {text: 'A first flow: lower capacities first, then balance each vertex.', tone: 'muted'}]},
      {say: "Now look for routes with room to spare. Forwards along an arc, the spare is the upper capacity minus the flow.",
        do: [{math: '\\text{forward spare} = u - \\text{flow}', id: 'fs'}]},
      {say: "And backwards? You can only take flow out of an arc down to its lower capacity. So the backward spare is the flow minus the lower capacity, not the whole flow.", pause: 1.2,
        do: [{math: '\\text{backward spare} = \\text{flow} - l', id: 'bs'}, {box: 'bs'}]},
      {say: "Route S B T. S B has one spare, and B T has six. So one more unit can go. The flow is now eleven.",
        t: '$SBT$: spare $\\min(8 - 7, 10 - 4) = 1$. Value $11$.',
        do: [{draw: {seg: [[0.25, 1.75], [2.8, 0.7], [5.75, 1.8]], color: 'green', id: 'r1'}}, {math: 'SBT\\!: \\ \\min(1, 6) = 1 \\Rightarrow 11', id: 'a1'},
          {fade: 'fSB'}, {fade: 'fBT'}, {draw: [G.lab('S', 'B', 8, 1, {id: 'f2SB', color: 'green', off: 0.42}), G.lab('B', 'T', 5, 1, {id: 'f2BT', color: 'green', off: 0.42})]}]},
      {say: "Route S A T. S A has six spare, but A T has only one. So one more. The flow is twelve.",
        t: '$SAT$: spare $\\min(9 - 3, 7 - 6) = 1$. Value $12$.',
        do: [{fade: 'r1'}, {draw: {seg: [[0.25, 2.2], [2.8, 3.3], [5.75, 2.2]], color: 'green', id: 'r2'}}, {math: 'SAT\\!: \\ \\min(6, 1) = 1 \\Rightarrow 12', id: 'a2'},
          {fade: 'fSA'}, {fade: 'fAT'}, {draw: [G.lab('S', 'A', 4, -1, {id: 'f2SA', color: 'green', off: 0.42}), G.lab('A', 'T', 7, -1, {id: 'f2AT', color: 'green', off: 0.42})]}]},
      {say: "Any more? S B is full, and A T is full. The only other way through is S A, then backwards along B A, then B T. But B A carries three, its lower capacity. There's nothing to take out.",
        do: [{fade: 'r2'}, {highlight: 'BA'}, {math: 'BA\\!: \\ \\text{flow} - l = 3 - 3 = 0', id: 'ba0'}]},
      {say: "So no route can carry more. We think twelve is the maximum. Now prove it.",
        do: [{highlight: 'f2SB'}, {highlight: 'f2AT'}, {math: '\\text{flow} = 12', id: 'v12'}, {box: 'v12'}, {text: 'No more routes. Is $12$ the maximum?', tone: 'accent'}]},
      {say: "Your turn. Find a cut with capacity twelve.",
        do: [{try: 'Pause the video and try: a cut with capacity $12$.', seconds: 20}]},
      {say: "It's our cut C one: eight plus seven minus three, twelve. The flow equals the cut, so twelve is the maximum flow, and C one is a minimum cut.", pause: 1.6,
        t: '$C_1 = 8 + 7 - 3 = 12 =$ flow, so the flow is maximal.',
        do: [{answer: 'C_1 = 8 + 7 - 3 = 12'}, {draw: CUT}]},
      {say: "Look at what the cut tells you. Its forward arcs are full: S B at eight, and A T at seven. And its backward arc is as low as it can go: B A at three.",
        do: [{clear: 'board'}, {title: 'What the cut shows'}, {highlight: 'f2SB'}, {highlight: 'f2AT'}, {math: '\\text{forward: } SB = 8 = u, \\ \\ AT = 7 = u', id: 'cf'},
          Object.assign({highlight: 'fBA'}, {at: 0.65}), Object.assign({highlight: 'BA'}, {at: 0.65}), Object.assign({math: '\\text{backward: } BA = 3 = l', id: 'cb'}, {at: 0.65})]},
      {say: "That's always the pattern at a minimum cut. It's a handy check on your answer.", pause: 1,
        do: [{text: 'At a minimum cut: forward arcs at $u$, backward arcs at $l$.', id: 'pat', tone: 'good'}, {box: 'pat'}, {highlight: 'cut'}]},
      {say: "The usual slip: labelling the backward arrow with the whole flow, three, as if it could all be removed. That would suggest a route that doesn't exist.",
        do: [{math: 'BA \\text{ backward spare} = 3', id: 'bad'}, {strike: 'bad'}, {math: 'BA \\text{ backward spare} = 3 - 3 = 0', id: 'good'}]},
      {say: "So, the takeaway. Push flow until no route has spare, then prove it with a cut of the same value.", pause: 1.6,
        do: [{text: 'Flow $=$ cut proves both are optimal.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 5: supersource and supersink ---------- */
  {
    const H = net({S1: [0, 3.6, 'n'], S2: [0, 0.4, 's'], A: [2.2, 3.6, 'n'], B: [2.2, 0.4, 's'], T1: [4.4, 3.6, 'n'], T2: [4.4, 0.4, 's'], S: [-1.3, 2, 'w'], T: [5.7, 2, 'e']});
    const E = [['S1', 'A', 8, 1], ['S1', 'B', 6, 1], ['S2', 'B', 9, -1], ['A', 'T1', 7, 1], ['B', 'T2', 12, -1]];
    const F = [7, 3, 9, 7, 12];
    scenes.push({
      part: 'Several sources and sinks', k: [4], layout: 'split',
      figure: {view: [-1.9, 6.3, -0.4, 4.4], axes: false, grid: false, equal: true},
      beats: [
        {say: "Real networks often have more than one source. Two reservoirs feeding a town, or two warehouses sending stock. And often more than one sink, too.",
          do: [{title: 'Several sources and sinks'}, {draw: H.nodes(['S1', 'S2', 'A', 'B', 'T1', 'T2'])}, {draw: E.map(([a, b]) => H.arc(a, b))},
            {draw: E.map(([a, b, c, s]) => H.lab(a, b, c, s))}]},
        {say: "Here, sources S one and S two feed sinks T one and T two. S one can supply at most ten, and S two at most nine. T one can take eight, and T two can take thirteen.",
          t: '$S_1$ supplies at most 10, $S_2$ at most 9. $T_1$ takes at most 8, $T_2$ at most 13.',
          do: [{table: [['', '$S_1$', '$S_2$', '$T_1$', '$T_2$'], ['limit', '10', '9', '8', '13']]}]},
        {say: "But everything we know, the labelling and the theorem, works with one source and one sink. So what do we do?",
          do: [{text: 'Our methods need one source and one sink.', tone: 'accent'}, {highlight: 'nS1'}, {highlight: 'nS2'}, Object.assign({highlight: 'nT1'}, {at: 0.3}), Object.assign({highlight: 'nT2'}, {at: 0.3}),
          {draw: [{label: [-1.3, 2], text: '$?$', color: 'pink', id: 'q1'}, {label: [5.7, 2], text: '$?$', color: 'pink', id: 'q2'}]}]},
        {say: "We invent a new vertex, a supersource S, with an arc to each real source.",
          do: [{fade: 'q1'}, {draw: H.nodes(['S'])}, {draw: [H.arc('S', 'S1', {color: 'green'}), H.arc('S', 'S2', {color: 'green'})]}]},
        {say: "And what capacity does each new arc get? Exactly what that source can supply. Ten to S one, and nine to S two.",
          do: [{draw: [H.lab('S', 'S1', 10, 1, {color: 'green'}), H.lab('S', 'S2', 9, -1, {color: 'green'})]}, {clear: 'board'}, {title: 'The supersource'},
            {text: 'An arc from $S$ to each source, with capacity $=$ what it can supply.', id: 'ss', tone: 'good'}]},
        {say: "So why does that work? All the flow now starts at S. And the arc into S one stops S one sending out more than ten, which is exactly its limit.",
          do: [{highlight: 'nS'}, Object.assign({highlight: 'SS1'}, {at: 0.4}), Object.assign({math: '\\text{out of } S_1 \\le SS_1 = 10', id: 'lim'}, {at: 0.4}), {text: 'The new arc is what enforces the limit.'}]},
        {say: "The same at the other end. A supersink T, with an arc from each real sink. Eight from T one, and thirteen from T two.",
          do: [{fade: 'q2'}, {draw: H.nodes(['T'])}, {draw: [H.arc('T1', 'T', {color: 'green'}), H.arc('T2', 'T', {color: 'green'})]},
            {draw: [H.lab('T1', 'T', 8, 1, {color: 'green'}), H.lab('T2', 'T', 13, -1, {color: 'green'})]},
            {text: 'An arc from each sink to $T$, with capacity $=$ what it can take.', id: 'st', tone: 'good'}]},
        {say: "Now there's one source and one sink, and everything works as before.", pause: 1.2,
          do: [{text: 'One source, one sink: solve as usual.', id: 'one', tone: 'accent'}, {box: 'one'}]},
        {say: "Here's a flow of nineteen. S one sends seven to A and three to B. S two sends nine to B. A sends seven on to T one, and B sends twelve on to T two.",
          do: [{draw: E.map(([a, b, , s], i) => H.lab(a, b, F[i], -s, {color: 'yellow', off: 0.42}))},
            {draw: [H.lab('S', 'S1', 10, -1, {color: 'yellow', off: 0.42}), H.lab('S', 'S2', 9, 1, {color: 'yellow', off: 0.42}), H.lab('T1', 'T', 7, -1, {color: 'yellow', off: 0.42}), H.lab('T2', 'T', 12, 1, {color: 'yellow', off: 0.42})]}]},
        {say: "Check the middle. A takes in seven and sends out seven. B takes in three plus nine, twelve, and sends out twelve. And T one gets seven, inside its limit of eight.",
          t: '$A$: $7 = 7$. $B$: $3 + 9 = 12$. $T_1$: $7 \\le 8$.',
          do: [{clear: 'board'}, {title: 'Check it'}, {math: 'A\\!: \\ 7 = 7, \\qquad B\\!: \\ 3 + 9 = 12'}]},
        {say: "Is it the maximum? The cut right round S crosses just the two new arcs: ten plus nine, nineteen. The flow equals the cut, so yes. The two sources simply can't supply any more.", pause: 1.4,
          t: 'Cut $\\{S\\}$: $10 + 9 = 19 =$ flow.',
          do: [{draw: {circle: [[-1.3, 2], 0.6], dashed: true, color: 'pink'}}, {math: '\\text{cut} = 10 + 9 = 19 = \\text{flow}', id: 'mx'}, {box: 'mx'}]},
        {say: "And what if a question doesn't say how much a source can supply? Then give its new arc the total capacity of the arcs leaving that source. That can never get in the way.",
          do: [{text: 'No limit given? Use the total capacity of the arcs out of that source.', tone: 'muted'}, {highlight: 'S2B'}, {highlight: 'SS2'}, {math: '\\text{e.g. } SS_2 = 9 \\ (\\text{only } S_2B)', id: 'eg'}]},
        {say: "Your turn. If no limit were given for S one, what capacity should the arc from S to S one have?",
          do: [{clear: 'board'}, {title: 'Your turn'}, {try: 'Pause the video and try: the arcs out of $S_1$ have capacities $8$ and $6$.', seconds: 15}]},
        {say: "Eight plus six. Fourteen.", pause: 1.4,
          do: [{answer: '8 + 6 = 14'}, {highlight: 'S1A'}, {highlight: 'S1B'}]},
        {say: "A slip to avoid: drawing the arcs at the sink end the wrong way. They go from each sink into the supersink, because that's where the flow has to end.",
          do: [{text: 'Arcs from $T$ to $T_1$ and $T_2$.', id: 'bad'}, {strike: 'bad'}, {text: 'Arcs from $T_1$ and $T_2$ into $T$.', tone: 'good'}, {highlight: 'T1T'}, {highlight: 'T2T'}]},
        {say: "So, the takeaway. Several sources or sinks? Join them to a supersource and a supersink, with capacities equal to their limits.", pause: 1.6,
          do: [{text: 'Supersource and supersink, with arcs as big as each limit.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 6: vertex capacities ---------- */
  {
    const N = {S: [0, 2, 'w'], A: [2.5, 3.8, 'n'], B: [2.5, 0.2, 's'], C: [5, 1.8, 's'], T: [7.5, 2.8, 'e'], C1: [4.3, 1.8, 's'], C2: [5.7, 1.8, 's']};
    const K = net(N);
    const E = [['S', 'A', 10, 1], ['S', 'B', 8, -1], ['A', 'C', 6, -1], ['B', 'C', 7, -1], ['A', 'T', 5, 1], ['C', 'T', 14, -1]];
    scenes.push({
      part: 'Vertices with a capacity', k: [5], layout: 'split',
      figure: {view: [-0.7, 8.2, -0.5, 4.5], axes: false, grid: false, equal: true},
      beats: [
        {say: "Last trick. Sometimes the limit isn't on a pipe, but on a junction. A pumping station that can only handle nine units, however much arrives.",
          do: [{title: 'Vertices with a capacity'}, {draw: K.nodes(['S', 'A', 'B', 'T'])}, {draw: {point: N.C.slice(0, 2), id: 'nC', label: '$C$', anchor: 'n'}},
            {draw: E.map(([a, b]) => K.arc(a, b))}, {draw: E.map(([a, b, c, s]) => K.lab(a, b, c, s))}]},
        {say: "Here, C is that station. Without any limit on C, the maximum flow is seventeen. You could check that with the cut around S and B: ten plus seven.",
          t: 'Without a limit on $C$: maximum flow $17$, cut $SA + BC = 10 + 7$.',
          do: [{text: 'No limit on $C$: maximum flow $= 17$.', tone: 'muted'},
          Object.assign({draw: {seg: [[-0.6, 2.6], [1.0, 2.6], [3.3, 0.9], [3.3, -0.4], [2.0, -0.4], [-0.6, 1.4], [-0.6, 2.6]], dashed: true, color: 'pink', id: 'c17'}}, {at: 0.55}),
          Object.assign({highlight: 'SA'}, {at: 0.75}), Object.assign({highlight: 'BC'}, {at: 0.75}), Object.assign({math: 'SA + BC = 10 + 7 = 17', id: 'm17'}, {at: 0.75})]},
        {say: "Now say C can handle at most nine. The trouble is, only arcs have capacities in our methods. Vertices don't.",
          do: [{fade: 'c17'}, {highlight: 'nC'}, {text: '$C$ can handle at most $9$. But only arcs carry capacities.', id: 'q', tone: 'accent'}]},
        {say: "So here's the trick. Split C into two vertices, C one and C two, joined by a single arc whose capacity is the limit, nine.",
          do: [{animate: {id: 'nC', to: {point: N.C1.slice(0, 2)}, dur: 1.2}}, {draw: [{point: N.C1.slice(0, 2), id: 'nC1', label: '$C_1$', anchor: 'ne'}, {point: N.C2.slice(0, 2), id: 'nC2', label: '$C_2$', anchor: 's'}]},
            {fade: 'nC'}, {draw: [K.arc('C1', 'C2', {color: 'green', id: 'cc'}), {label: [4.65, 1.42], text: '$9$', color: 'green'}]}]},
        {say: "Every arc that came into C now goes into C one. So A C and B C end at C one.",
          do: [{animate: {id: 'AC', to: {seg: K.ends('A', 'C1')}}}, {animate: {id: 'BC', to: {seg: K.ends('B', 'C1')}}}]},
        {say: "And every arc that left C now leaves from C two. So C T starts at C two.",
          do: [{animate: {id: 'CT', to: {seg: K.ends('C2', 'T')}}}]},
        {say: "Now all the flow through C has to squeeze along that one arc. So it can never be more than nine. The vertex's limit has become an arc's capacity.", pause: 1.2,
          do: [{clear: 'board'}, {title: 'Split the vertex'}, {math: 'C \\;\\to\\; C_1 \\xrightarrow{\\ 9\\ } C_2', id: 'split'}, {text: 'In-arcs go to $C_1$; out-arcs leave $C_2$.', id: 'rule', tone: 'good'}, {box: 'rule'}]},
        {say: "Your turn. With C limited to nine, find the maximum flow, and prove it with a cut.",
          do: [{try: 'Pause the video and try: a flow, then a cut with the same value.', seconds: 40}]},
        {say: "A can send five straight to T, and five to C. B can send four to C. That fills C with nine. The flow is five plus nine, fourteen.",
          t: '$AT = 5$, $AC = 5$, $BC = 4$, $C_1C_2 = 9$: flow $5 + 9 = 14$.',
          do: [{answer: '\\text{flow} = 5 + 9 = 14'}, {draw: [K.lab('A', 'C1', 5, 1, {id: 'yAC', color: 'yellow', off: 0.4}),
          K.lab('B', 'C1', 4, 1, {id: 'yBC', color: 'yellow', off: 0.4}), K.lab('C2', 'T', 9, 1, {id: 'yCT', color: 'yellow', off: 0.4})]}]},
        {say: "And the cut that leaves only C two and T on the sink side crosses A T, five, and C one C two, nine. Fourteen again, so fourteen is the maximum.", pause: 1.4,
          t: 'Cut: $AT + C_1C_2 = 5 + 9 = 14$.',
          do: [{draw: {seg: [[3.6, 4.4], [5.2, 2.85], [5.2, -0.4]], dashed: true, color: 'pink'}}, {math: 'AT + C_1C_2 = 5 + 9 = 14', id: 'cut'}, {box: 'cut'}]},
        {say: "So the station's limit cost us three units, from seventeen down to fourteen.",
          do: [{math: '17 - 14 = 3', id: 'lost'}, {box: 'lost'}, {highlight: 'cc'}, {text: 'The limit on $C$ cut the maximum from $17$ to $14$.', tone: 'muted'}]},
        {say: "The slip to watch for: leaving an arc attached to the wrong half. If C T left from C one, flow could skip the new arc altogether, and the limit would do nothing.",
          do: [{draw: K.arc('C1', 'T', {color: 'pink', dashed: true, id: 'wr'})}, {text: '$CT$ leaves from $C_1$.', id: 'bad'}, Object.assign({fade: 'wr'}, {at: 0.65}), Object.assign({highlight: 'CT'}, {at: 0.7}), {strike: 'bad'}, {text: 'Arcs in go to $C_1$; arcs out leave from $C_2$.', tone: 'good'}]},
        {say: "So, the takeaway. A limit on a vertex? Split it in two, joined by an arc with that capacity.", pause: 1.6,
          do: [{text: 'Vertex capacity: split it into two, joined by an arc of that capacity.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  EL.lec.specs['d2-flows2'].video = {asks: 2, scenes};
})();
