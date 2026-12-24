/* Elements lecture: The travelling salesman problem (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-tsp",
 "viz": [
  "net",
  {
   "n": [
    [
     0.08,
     0.12,
     "A"
    ],
    [
     0.92,
     0.12,
     "B"
    ],
    [
     0.26,
     0.88,
     "C"
    ],
    [
     0.74,
     0.88,
     "D"
    ]
   ],
   "e": [
    [
     0,
     1,
     10
    ],
    [
     0,
     2,
     15
    ],
    [
     0,
     3,
     20
    ],
    [
     1,
     2,
     35
    ],
    [
     1,
     3,
     25
    ],
    [
     2,
     3,
     30
    ]
   ],
   "hl": [
    0,
    4,
    5,
    1
   ]
  }
 ],
 "hook": "So today, we're going to tackle one of the most famous problems in mathematics. A salesman has to visit every town on a list and get back home, travelling as short a distance as possible. Delivery vans and circuit-board drills face the same problem every day. And here's the catch: nobody knows a fast method that always finds the best tour. So by the end, you'll be able to trap the answer instead, between a lower bound and an upper bound, and sometimes squeeze it exactly.",
 "ideas": [
  "First, there are two versions of the problem. In the classical problem, you visit every vertex exactly once, then return home. In the practical problem, you visit every vertex at least once, so you're allowed to pass through a town twice if that's quicker. Real deliveries are practical problems, but the methods work on classical ones.",
  "The classical problem works on a complete network, where every pair of vertices is joined, that satisfies the triangle inequality. That means the longest side of any triangle is no more than the sum of the other two. In plain words, going direct is never longer than going via somewhere else. If a network breaks that rule, the direct road isn't the shortest way.",
  "So how do you turn a practical problem into a classical one? Replace every distance with the shortest distance between those two vertices, even if that shortest route goes through other towns. That gives a table of least distances. Now it's complete, it satisfies the triangle inequality, and you can use the classical methods. Just remember to translate the tour back into real roads at the end.",
  "Here's one way to get an upper bound. Find a minimum spanning tree, and double its weight. Why does that work? Walking round the tree, along every arc and back, visits every vertex and returns home. But it visits some vertices more than once. So look for short cuts: skip a repeated vertex by going straight to the next new one. By the triangle inequality, each short cut can only make the tour shorter, so the upper bound improves.",
  "Another upper bound comes from the nearest neighbour algorithm. From your start, go to the nearest vertex you haven't visited yet. Keep doing that until you've been everywhere, then return home. Have a look at the tour on the network. It's quick, but greedy, so it isn't always the best. Try different starting vertices, and keep the shortest tour you find.",
  "Now the lower bound. Delete one vertex and its arcs. Find a minimum spanning tree of what's left. Then add back the two shortest arcs from the deleted vertex. Why is that a lower bound? Any tour, with one vertex removed, is a path through the rest, which can't be shorter than the minimum spanning tree. And the tour has to use two arcs at the deleted vertex.",
  "So where does the best tour lie? Somewhere between the bounds. Keep the largest lower bound, because it's the most useful, and the smallest upper bound. Then the optimal tour is at least the lower one and at most the upper one. And here's the satisfying part: if the two bounds are equal, you've found the optimal tour."
 ],
 "examples": [
  {
   "q": "Distances: $AB\\,10$, $AC\\,15$, $AD\\,20$, $BC\\,35$, $BD\\,25$, $CD\\,30$. Use the nearest neighbour algorithm from $A$ to find an upper bound.",
   "steps": [
    "A \\to B\\ (10) \\to D\\ (25) \\to C\\ (30) \\to A\\ (15)",
    "\\text{upper bound} = 80"
   ],
   "a": "80"
  },
  {
   "q": "For the same network, find a lower bound by deleting $A$.",
   "steps": [
    "\\text{Minimum spanning tree of } B, C, D: \\ BD\\ 25 + CD\\ 30 = 55",
    "\\text{Two shortest arcs from } A: \\ 10 + 15",
    "\\text{lower bound} = 80 \\text{, equal to the upper bound, so } 80 \\text{ is optimal}"
   ],
   "a": "80"
  },
  {
   "q": "The best upper bound is $94$ and the best lower bound is $81$. What can you say about the optimal tour?",
   "steps": [
    "81 \\le \\text{optimal tour} \\le 94"
   ],
   "a": "81 \\le L \\le 94"
  },
  {
   "q": "A minimum spanning tree for a network has weight $37$. In the tour made by walking round it, a short cut replaces $B \\to A \\to C$ ($8 + 9$) with the direct arc $BC = 12$. Find the upper bounds.",
   "steps": [
    "\\text{initial upper bound} = 2 \\times 37 = 74",
    "\\text{short cut saves } 8 + 9 - 12 = 5",
    "\\text{improved upper bound} = 74 - 5 = 69"
   ],
   "a": "69",
   "say": [
    "Doubling the minimum spanning tree gives an upper bound of seventy four.",
    "The short cut replaces eight plus nine, seventeen, with twelve, so it saves five.",
    "So the improved upper bound is sixty nine."
   ]
  }
 ]
});

/* The video, written by hand: one part per syllabus point. The main network (A to E) is checked: triangle inequality
   holds; minimum spanning tree 21; nearest neighbour 31 (from A or E), 33 (B, C), 34 (D); deleting A, B, C, D, E gives
   lower bounds 28, 27, 27, 28, 30; the optimal tour, by checking all 12, is AEBCDA, 31. */
(function () {
  const P = {A: [0, 0.5], B: [4.6, 0], C: [6.4, 3.2], D: [2.4, 5.2], E: [3, 2.3]};
  const w = {AB: 9, AC: 11, AD: 7, AE: 6, BC: 6, BD: 10, BE: 4, CD: 8, CE: 5, DE: 6};
  const WP = {AB: [2.72, -0.14], AC: [2.69, 1.27], AD: [1.02, 3.24], AE: [1.93, 2.05], BC: [5.8, 1.43], BD: [3.59, 3.25], BE: [3.52, 0.96], CD: [4.95, 4.3], CE: [4.61, 3.08], DE: [2.46, 3.25]};
  const R = 0.3, key = (u, v) => (w[u + v] != null ? u + v : v + u);
  const ends = (u, v, P0 = P) => { const [x0, y0] = P0[u], [x1, y1] = P0[v], L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L; return [[x0 + ux * R, y0 + uy * R], [x1 - ux * R, y1 - uy * R]]; };
  const nodes = (P0, tag = '') => Object.keys(P0).flatMap(v => [{circle: [P0[v], R], color: 'white', id: tag + 'n' + v}, {label: P0[v], text: '$' + v + '$', anchor: 'c', id: tag + 'v' + v}]);
  const net = () => ({draw: [...nodes(P), ...Object.keys(w).map(e => ({seg: ends(e[0], e[1]), color: 'muted', id: e})), ...Object.keys(w).map(e => ({label: WP[e], text: '$' + w[e] + '$', anchor: 'c', color: 'white', id: 'w' + e}))]});
  const edge = (u, v, color, tag) => ({draw: {seg: ends(u, v), color, id: tag + key(u, v)}});
  const tour = (r, color, tag) => r.slice(1).map((v, i) => edge(r[i], v, color, tag));
  const travel = (id, route, t0 = 0.5, step = 0.9, P0 = P) => [{draw: {point: P0[route[0]], color: 'yellow', id}}, ...route.slice(1).map((v, i) => ({animate: {id, to: {point: P0[v]}, dur: step * 0.85}, at: t0 + i * step}))];
  const fig = {view: [-0.6, 7.0, -0.7, 5.8], axes: false, grid: false, equal: true};

  /* part 1: a star (the practical problem) and a winding road (the triangle inequality) */
  const H = {H: [3, 2.4], X: [0.6, 4.6], Y: [5.4, 4.6], Z: [3, 0]};
  const star = {draw: [...nodes(H, 's'), {seg: ends('H', 'X', H), color: 'muted', id: 'HX'}, {seg: ends('H', 'Y', H), color: 'muted', id: 'HY'}, {seg: ends('H', 'Z', H), color: 'muted', id: 'HZ'},
    {label: [1.55, 3.75], text: '$3$', id: 'wHX'}, {label: [4.45, 3.75], text: '$4$', id: 'wHY'}, {label: [3.35, 1.2], text: '$5$', id: 'wHZ'}]};
  const T3 = {P: [0.4, 0.6], Q: [5.6, 0.6], R: [3.6, 3.6]};
  const wind = []; for (let k = 0; k <= 40; k++) { const x = 0.7 + 4.6 * k / 40; wind.push([x, 0.6 - 0.55 * Math.sin(Math.PI * k / 40) * (1 + 0.6 * Math.sin(6 * Math.PI * k / 40))]); }
  /* part 2: a network that is not complete */
  const Q4 = {P: [0, 0.6], Q: [2.2, 4.2], R: [5, 4.2], S: [6, 0.6]};
  const q4 = {draw: [...nodes(Q4, 'q'), ...[['P', 'Q', 4, [0.75, 2.6]], ['Q', 'R', 3, [3.6, 4.55]], ['R', 'S', 2, [5.85, 2.5]], ['P', 'S', 11, [3, 0.2]], ['Q', 'S', 8, [4.3, 2.15]]].flatMap(([u, v, x, lp]) => [{seg: ends(u, v, Q4), color: 'muted', id: u + v}, {label: lp, text: '$' + x + '$', id: 'w' + u + v}])]};
  /* part 6: bounds on a number line */
  const line = {view: [25.6, 35.4, -2.2, 2.6], axes: false, grid: false};
  const tick = (x, y, color, id, below) => [{point: [x, 0], color, id}, {label: [x, below ? -0.55 : 0.55], text: '$' + y + '$', anchor: 'c', color, id: id + 'l'}];

  EL.lec.specs['d1-tsp'].video = { asks: 2, scenes: [

  { part: 'Classical and practical problems', k: [0, 1], layout: 'split', figure: {view: [-0.5, 6.5, -0.8, 5.3], axes: false, grid: false, equal: true}, beats: [
    { say: "So today, we're going to plan the shortest round trip through a set of places. And by the end, you'll be able to squeeze the best tour between a lower bound and an upper bound, without checking every possible tour.",
      do: [{title: 'Classical and practical problems'}, {draw: nodes(P, 'p')}, ...tour(['A', 'E', 'B', 'C', 'D', 'A'], 'yellow', 'p').map((a, i) => Object.assign(a, {at: 2 + 0.8 * i}))] },
    { say: "Here's why we can't just check every tour. With five towns there are twelve tours. With ten towns, there are over one hundred and eighty thousand. With twenty, more than a hundred thousand million million. No computer can check them all.",
      t: "Five towns: $12$ tours. Ten towns: over $180\\,000$. Twenty towns: about $6 \\times 10^{16}$.",
      do: [{table: [['towns', 'tours to check'], ['$5$', '$12$'], ['$10$', '$181\\,440$'], ['$20$', '$6 \\times 10^{16}$']], id: 'grow'}], pause: 1 },
    { say: "So we'll find bounds instead. But first we need to be clear about what problem we're solving, because there are two versions.",
      do: [{text: 'Two versions of the problem', tone: 'accent', id: 'two'}, {math: '\\text{at least once} \\quad \\text{or} \\quad \\text{exactly once}', id: 'two2'}] },
    { say: "Look at this network. A depot H, and three shops, X, Y and Z, each on its own road from H. Can you visit every vertex exactly once and get back to H?",
      t: "A depot $H$ and shops $X$, $Y$, $Z$. Can you visit every vertex exactly once and return?",
      do: [{clear: 'all'}, star, {text: 'Visit every vertex exactly once and return?', id: 'q1'}] },
    { say: "No. From X, the only road leads back to H. So you're forced to pass through H again and again. Watch.",
      do: travel('u', ['H', 'X', 'H', 'Y', 'H', 'Z', 'H'], 0.5, 0.8, H) },
    { say: "In real life, that's fine. A driver can go through H as often as they like. So here's the practical problem: visit every vertex at least once, and return to the start.",
      do: [{fade: 'u'}, {text: 'Practical problem: visit every vertex at least once, and return.', id: 'prac'}, {box: 'prac'}], pause: 1.2 },
    { say: "And the classical problem is stricter: visit every vertex exactly once, and return. A tour like that is a Hamiltonian cycle.",
      do: [{text: 'Classical problem: visit every vertex exactly once, and return.', id: 'clas'}, {box: 'clas'}], pause: 1.2 },
    { say: "The classical problem only makes sense in a complete network, where every pair of vertices is joined. Otherwise, like here, there may be no such tour at all.",
      do: [{text: 'Classical: needs a complete network (every pair joined).', tone: 'muted', id: 'cmp'}, {draw: [{seg: ends('X', 'Y', H), color: 'orange', dashed: true, id: 'mXY'}, {seg: ends('X', 'Z', H), color: 'orange', dashed: true, id: 'mXZ'}, {seg: ends('Y', 'Z', H), color: 'orange', dashed: true, id: 'mYZ'}], at: 3}] },
    { say: "And it needs one more thing. Look at this. The direct road from P to Q is nine kilometres, because it winds round a hill. But P to R to Q is three plus four, just seven.",
      t: "The direct road $PQ$ is $9$ km, winding round a hill. But $P \\to R \\to Q$ is $3 + 4 = 7$.",
      do: [{clear: 'all'}, {draw: [...nodes(T3, 't'), {seg: wind, color: 'muted', id: 'PQ'}, {seg: ends('P', 'R', T3), color: 'muted', id: 'PR'}, {seg: ends('R', 'Q', T3), color: 'muted', id: 'RQ'},
        {label: [3, -0.35], text: '$9$', id: 'w9'}, {label: [1.75, 2.45], text: '$3$', id: 'w3'}, {label: [4.85, 2.35], text: '$4$', id: 'w4'}]}, {highlight: 'PQ', at: 3}] },
    { say: "So the direct arc isn't the shortest way between P and Q. In a classical problem, that breaks things: you'd be forced along the nine, when a detour would save two.",
      do: [{math: 'PQ = 9 \\gt PR + RQ = 7', id: 'bad'}] },
    { say: "So classical problems assume the triangle inequality. In any triangle, the longest side is no more than the sum of the other two. In other words, the direct way is never longer than a detour.",
      do: [{text: 'Triangle inequality: the longest side $\\le$ the sum of the other two.', id: 'ti'}, {box: 'ti'}], pause: 1.4 },
    { say: "Why does that matter so much? Because then skipping a vertex you've already visited can never make a tour longer. We'll use that again and again.",
      do: [{text: 'Then skipping a vertex already visited never makes a route longer.', tone: 'muted', id: 'why'}, {highlight: 'PR', at: 2}, {highlight: 'RQ', at: 2}, {draw: {seg: [ends('P', 'Q', T3)[0], ends('P', 'Q', T3)[1]], color: 'green', dashed: true, id: 'skip'}, at: 4}] },
    { say: "Let's check one. A triangle has sides five, seven and thirteen. Does it satisfy the triangle inequality? The longest side is thirteen, and the other two add to twelve. Thirteen is more than twelve, so no.",
      t: "Sides $5$, $7$, $13$: the longest is $13$, and $5 + 7 = 12 \\lt 13$, so no.",
      do: [{clear: 'board'}, {math: '13 \\gt 5 + 7 = 12 \\;\\Rightarrow\\; \\text{not satisfied}', id: 'e1'}] },
    { say: "Your turn. Pause the video. Does a triangle with sides six, eight and fourteen satisfy the triangle inequality?",
      t: "Your turn: sides $6$, $8$, $14$?",
      do: [{try: 'Pause the video and try: does a triangle with sides $6$, $8$, $14$ satisfy it?', seconds: 15}] },
    { say: "Yes, just. Six plus eight is fourteen, and the rule says no more than, so equal is fine. The detour is exactly as long as the direct way.",
      t: "Yes: $6 + 8 = 14$, and the rule is $\\le$, so equality is allowed.",
      do: [{answer: '$14 \\le 6 + 8 = 14 \\;\\Rightarrow\\; \\text{yes}$'}], pause: 1.4 },
    { say: "A common slip is to test the wrong side. Five is less than seven plus thirteen, but that tells you nothing. The short sides always pass. Always test the longest side.",
      t: "A common slip: testing a short side, $5 \\le 7 + 13$. Always test the longest side.",
      do: [{text: '$5 \\le 7 + 13$, so it is satisfied', id: 'm'}, {strike: 'm', at: 2}, {text: 'Test the longest side: $13 \\gt 12$', tone: 'good', id: 'ok', at: 4}] },
    { say: "So the takeaway: practical means at least once, classical means exactly once, and the classical problem needs a complete network with the triangle inequality.",
      do: [{text: 'Practical: at least once. Classical: exactly once, on a complete network with the triangle inequality.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'A table of least distances', k: [2], layout: 'split', figure: {view: [-0.6, 6.6, -0.4, 5.0], axes: false, grid: false, equal: true}, beats: [
    { say: "Most real networks aren't complete, and many break the triangle inequality. So how do we turn a practical problem into a classical one? With a table of least distances.",
      do: [{title: 'A table of least distances'}, q4] },
    { say: "Here's a network with four towns. There's no direct road from P to R. And the direct road from P to S is eleven, which is long.",
      t: "No road from $P$ to $R$, and the direct road $PS$ is $11$.",
      do: [{highlight: 'PS'}, {text: 'Not complete, and $PS = 11$ looks long.', id: 'q'}] },
    { say: "The idea: replace every distance by the shortest distance between those two towns, going any way you like. Then every pair has a distance, and the network is complete.",
      do: [{text: 'Replace each distance by the shortest distance between the two vertices.', id: 'idea'}, {box: 'idea'}], pause: 1.2 },
    { say: "P to R. There's no direct road, but P, Q, R is four plus three, seven.",
      t: "$P$ to $R$: $PQR = 4 + 3 = 7$.",
      do: [{math: 'PR:\\ 4 + 3 = 7 \\ (PQR)', id: 'd1'}, {highlight: 'PQ'}, {highlight: 'QR'}] },
    { say: "P to S. Direct is eleven. P, Q, S is four plus eight, twelve. But P, Q, R, S is four plus three plus two, only nine. So the least distance is nine.",
      t: "$P$ to $S$: direct $11$; $PQS = 12$; $PQRS = 4 + 3 + 2 = 9$. Least: $9$.",
      do: [{math: 'PS:\\ \\min(11, \\ 12, \\ 9) = 9 \\ (PQRS)', id: 'd2'}, {highlight: 'PQ'}, {highlight: 'QR'}, {highlight: 'RS'}] },
    { say: "Your turn. Pause the video and find the least distance from Q to S.",
      t: "Your turn: the least distance from $Q$ to $S$.",
      do: [{try: 'Pause the video and try: the least distance from $Q$ to $S$.', seconds: 15}] },
    { say: "Direct is eight, but Q, R, S is three plus two, five. So it's five.",
      t: "$QRS = 3 + 2 = 5 \\lt 8$.",
      do: [{answer: '$QS = \\min(8, \\ 3 + 2) = 5$'}, {highlight: 'QR'}, {highlight: 'RS'}], pause: 1.4 },
    { say: "Here's the full table. Every pair now has a distance, so it's a complete network.",
      do: [{clear: 'board'}, {table: [['', '$P$', '$Q$', '$R$', '$S$'], ['$P$', '$-$', '$4$', '$7$', '$9$'], ['$Q$', '$4$', '$-$', '$3$', '$5$'], ['$R$', '$7$', '$3$', '$-$', '$2$'], ['$S$', '$9$', '$5$', '$2$', '$-$']], id: 'tab'}], pause: 1.2 },
    { say: "And here's the clever part. Why does the table always satisfy the triangle inequality? Because if a detour through some other town were shorter, the least distance would already have used that detour.",
      do: [{text: 'Least distances always satisfy the triangle inequality: a shorter detour would already be used.', id: 'why'}, {box: 'why'}], pause: 1.4 },
    { say: "Now solve the classical problem on the table. The tour P, Q, R, S, P is four plus three plus two plus nine, eighteen.",
      t: "On the table: $PQRSP = 4 + 3 + 2 + 9 = 18$.",
      do: [{math: 'PQRSP:\\ 4 + 3 + 2 + 9 = 18', id: 't1'}] },
    { say: "But what does that last step, S to P, mean on the real roads? It's the least distance, nine, so it really means S, R, Q, P. The real route is P, Q, R, S, R, Q, P.",
      t: "$S \\to P$ ($9$) really means $SRQP$, so the real route is $PQRSRQP$.",
      do: [{math: 'P\\,Q\\,R\\,S\\,R\\,Q\\,P', id: 't2', note: 'Q and R visited twice: fine for the practical problem'}, ...travel('u', ['P', 'Q', 'R', 'S', 'R', 'Q', 'P'], 0.5, 0.8, Q4)] },
    { say: "Q and R get visited twice, and that's fine, because the real problem was the practical one. So always translate the tour back to real roads at the end.",
      do: [{fade: 'u'}, {text: 'Translate the tour back into real roads at the end.', tone: 'accent', id: 'back'}, {math: 'S \\to P \\;=\\; S\\,R\\,Q\\,P', id: 'bk2'}, {highlight: 'RS', at: 2}, {highlight: 'QR', at: 2}, {highlight: 'PQ', at: 2}] },
    { say: "The mistake to watch for: copying the direct road into the table. P to S isn't eleven in the table. It's nine.",
      t: "The mistake: writing $11$ for $PS$ in the table. It is $9$.",
      do: [{clear: 'board'}, {text: 'Table entry $PS = 11$', id: 'm'}, {strike: 'm', at: 2}, {text: 'Table entry $PS = 9$, the least distance', tone: 'good', id: 'ok', at: 3.5}] },
    { say: "So the takeaway: replace each distance by the least distance, solve the classical problem, then turn the tour back into real roads.",
      do: [{text: 'Table of least distances: complete, with the triangle inequality. Translate the tour back at the end.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'An upper bound from a spanning tree', k: [3], layout: 'split', figure: fig, beats: [
    { say: "Now for our main network: five towns, A to E, every pair joined, and the triangle inequality holds. We want the shortest tour. Let's start by trapping it from above.",
      do: [{title: 'An upper bound from a spanning tree'}, net()] },
    { say: "An upper bound is a number the optimal tour can't be longer than. And here's a lovely fact: any actual tour you find is an upper bound. The best tour is at most as long as it.",
      do: [{text: 'Upper bound: the optimal tour is no longer than this.', id: 'ub'}, {text: 'Any actual tour gives an upper bound.', tone: 'accent', id: 'any'}, ...tour(['A', 'B', 'C', 'E', 'D', 'A'], 'orange', 'x').map(a => Object.assign(a, {at: 5})), {math: 'ABCEDA = 33 \\;\\Rightarrow\\; \\text{optimal} \\le 33', id: 'ub33', at: 6}] },
    { say: "So where do we get a tour? Start with the minimum spanning tree: the cheapest way to connect every town. Using Kruskal's algorithm: B E four, C E five, A E six, D E six.",
      t: "Minimum spanning tree by Kruskal: $BE = 4$, $CE = 5$, $AE = 6$, $DE = 6$.",
      do: [{clear: 'board'}, ...['xAB', 'xBC', 'xCE', 'xDE', 'xAD'].map(id => ({fade: id})), ...['BE', 'CE', 'AE', 'DE'].map((e, i) => Object.assign(edge(e[0], e[1], 'green', 't'), {at: 0.6 + 1.2 * i})), {math: 'BE + CE + AE + DE = 4 + 5 + 6 + 6 = 21', id: 'mst'}] },
    { say: "Its weight is twenty-one. B C would also be six, but it would make a cycle with B E and C E, so we skip it.",
      do: [{highlight: 'mst'}] },
    { say: "Now walk all the way round the tree, like tracing round it with your finger. You go along every branch and back again.",
      do: travel('u', ['A', 'E', 'B', 'E', 'C', 'E', 'D', 'E', 'A'], 0.4, 0.75) },
    { say: "That walk visits every town and gets home. It uses every edge of the tree twice, so it's twice twenty-one: forty-two. So the optimal tour is at most forty-two.",
      t: "The walk uses every edge twice: $2 \\times 21 = 42$. So the optimal tour $\\le 42$.",
      do: [{fade: 'u'}, {math: '\\text{upper bound} = 2 \\times 21 = 42', id: 'ub42'}, {box: 'ub42'}], pause: 1.2 },
    { say: "But that walk goes through E again and again. Can we do better? Yes, with shortcuts. After A, E, B, instead of going back through E to C, go straight from B to C.",
      t: "Shortcut: instead of $B \\to E \\to C$ ($4 + 5 = 9$), go $B \\to C$ ($6$).",
      do: [edge('B', 'C', 'yellow', 's'), {math: 'B \\to E \\to C = 9 \\quad \\text{becomes} \\quad BC = 6', id: 's1'}] },
    { say: "Why is a shortcut never worse? The triangle inequality. B C can't be longer than going round through E. Here it saves three.",
      do: [{text: 'Triangle inequality: a shortcut is never longer. Here it saves $3$.', tone: 'muted', id: 'why'}, {highlight: 'tBE', at: 2.5}, {highlight: 'tCE', at: 2.5}, {highlight: 'sBC', at: 4.5}] },
    { say: "Your turn. Pause the video. Keep going: C, E, D can be cut to C D, and D, E, A to D A. How much does each save, and what's the new upper bound?",
      t: "Your turn: shortcut $C \\to E \\to D$ to $CD$ and $D \\to E \\to A$ to $DA$. The savings, and the new upper bound?",
      do: [{try: 'Pause the video and try: the savings from $CD$ and $DA$, and the new upper bound.', seconds: 30}] },
    { say: "C, E, D is five plus six, eleven, and C D is eight: a saving of three. D, E, A is six plus six, twelve, and D A is seven: a saving of five. So forty-two take away three, three and five is thirty-one.",
      t: "$11 - 8 = 3$ and $12 - 7 = 5$, so $42 - 3 - 3 - 5 = 31$.",
      do: [{answer: '$42 - 3 - 3 - 5 = 31$'}, edge('C', 'D', 'yellow', 's'), edge('D', 'A', 'yellow', 's'), edge('A', 'E', 'yellow', 's'), edge('E', 'B', 'yellow', 's')], pause: 1.4 },
    { say: "So the improved upper bound is thirty-one, from the tour A, E, B, C, D, A. Six plus four plus six plus eight plus seven. Check it adds up: thirty-one.",
      t: "Improved upper bound: $AEBCDA = 6 + 4 + 6 + 8 + 7 = 31$.",
      do: [{clear: 'board'}, {math: 'AEBCDA:\\ 6 + 4 + 6 + 8 + 7 = 31', id: 'ub31'}, {box: 'ub31'}], pause: 1.2 },
    { say: "Here's a mistake people make. They say the upper bound is twenty-one, the weight of the tree. But the tree isn't a tour. You can't get home along it without going back over its edges.",
      do: [{text: 'Upper bound $= 21$', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Upper bound $= 2 \\times 21 = 42$, then shortcut', tone: 'good', id: 'ok', at: 4.5}] },
    { say: "So the takeaway: twice the minimum spanning tree is an upper bound, and shortcuts past vertices you've already visited make it smaller.",
      do: [{text: 'Upper bound: $2 \\times$ the minimum spanning tree, improved with shortcuts.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'The nearest neighbour algorithm', k: [4], layout: 'split', figure: fig, beats: [
    { say: "Here's a quicker way to get an upper bound, and it's how most people would plan a trip without thinking: always go to the nearest town you haven't visited yet.",
      do: [{title: 'The nearest neighbour algorithm'}, net()] },
    { say: "That's the nearest neighbour algorithm. Start somewhere. Go to the nearest unvisited vertex. Repeat until you've visited them all, then go back to the start.",
      do: [{list: ['Choose a start vertex', 'Go to the nearest unvisited vertex', 'When all are visited, return to the start']}, {highlight: 'nA', at: 2}, {highlight: 'AE', at: 4}] },
    { say: "Let's start at A. From A, the distances are nine, eleven, seven and six. The nearest is E, six.",
      t: "From $A$: $AB = 9$, $AC = 11$, $AD = 7$, $AE = 6$. Nearest: $E$.",
      do: [{clear: 'board'}, {highlight: 'AB'}, {highlight: 'AC'}, {highlight: 'AD'}, {highlight: 'AE'}, edge('A', 'E', 'green', 'g'), {math: 'A \\xrightarrow{6} E', id: 'n1'}] },
    { say: "From E, ignore A, because we've been there. E B is four, E C is five, E D is six. So go to B.",
      t: "From $E$: $EB = 4$, $EC = 5$, $ED = 6$. Go to $B$.",
      do: [edge('E', 'B', 'green', 'g'), {replace: 'n1', math: 'A \\xrightarrow{6} E \\xrightarrow{4} B'}] },
    { say: "From B, only C and D are left: six and ten. So C. Then from C, only D is left: eight.",
      t: "From $B$: $BC = 6$, $BD = 10$, so $C$; then $CD = 8$.",
      do: [edge('B', 'C', 'green', 'g'), edge('C', 'D', 'green', 'g'), {replace: 'n1', math: 'A \\xrightarrow{6} E \\xrightarrow{4} B \\xrightarrow{6} C \\xrightarrow{8} D'}] },
    { say: "Every town is visited, so go home: D A, seven. The tour is A, E, B, C, D, A, with length thirty-one.",
      t: "Return $DA = 7$. Tour $AEBCDA$, length $6 + 4 + 6 + 8 + 7 = 31$.",
      do: [edge('D', 'A', 'green', 'g'), {math: '6 + 4 + 6 + 8 + 7 = 31', id: 'n31'}, {box: 'n31'}], pause: 1.2 },
    { say: "Why is it only a bound, and not the answer? Because it's greedy. Each step grabs what's cheapest right now, and the last step home is forced, however long it is.",
      do: [{text: 'Greedy: each step is cheapest now, but the last step home is forced.', tone: 'muted', id: 'why'}, {highlight: 'gAE', at: 4}, {highlight: 'gBE', at: 4}, {highlight: 'gAD', at: 7}] },
    { say: "Watch what happens if we start at D instead. D E is six, the nearest. Then E B, four. Then B C, six. Then C A: eleven, because A is all that's left. And A D home, seven.",
      t: "From $D$: $DE = 6$, $EB = 4$, $BC = 6$, then $CA = 11$ (forced), $AD = 7$.",
      do: [{clear: 'board'}, ...['gAE', 'gBE', 'gBC', 'gCD', 'gAD'].map(id => ({fade: id})), edge('D', 'E', 'orange', 'h'), edge('E', 'B', 'orange', 'h'), edge('B', 'C', 'orange', 'h'), edge('C', 'A', 'orange', 'h'), edge('A', 'D', 'orange', 'h'),
        {math: 'DEBCAD:\\ 6 + 4 + 6 + 11 + 7 = 34', id: 'n34'}, {highlight: 'hAC', at: 4}] },
    { say: "Thirty-four. Worse, because the greedy path left the long road from C to A until last. That's why you try different starting vertices, and keep the shortest tour.",
      do: [{text: 'Try different start vertices; keep the shortest tour.', id: 'rule'}, {box: 'rule'}], pause: 1.4 },
    { say: "Your turn. Pause the video. Use the nearest neighbour algorithm starting from B.",
      do: [{try: 'Pause the video and try: nearest neighbour from $B$.', seconds: 30}] },
    { say: "From B, the nearest is E, four. From E, C is five. From C, D is eight, since A is eleven. From D, A is seven. And home, A B is nine. That's thirty-three.",
      t: "$B \\xrightarrow{4} E \\xrightarrow{5} C \\xrightarrow{8} D \\xrightarrow{7} A \\xrightarrow{9} B$: $33$.",
      do: [{answer: '$BECDAB:\\ 4 + 5 + 8 + 7 + 9 = 33$'}, ...['hDE', 'hBE', 'hBC', 'hAC', 'hAD'].map(id => ({fade: id})), ...tour(['B', 'E', 'C', 'D', 'A', 'B'], 'pink', 'k')], pause: 1.4 },
    { say: "So from A we got thirty-one, from D thirty-four, and from B thirty-three. The best upper bound so far is thirty-one, the smallest.",
      do: [{clear: 'board'}, {table: [['start', '$A$', '$B$', '$D$'], ['tour', '$31$', '$33$', '$34$']], id: 'cmp'}, {text: 'Best upper bound: the smallest, $31$', tone: 'good', id: 'best'}] },
    { say: "A common mistake is forgetting the last arc back to the start. Without it, you've got a path, not a tour. From A, that would give twenty-four, which is far too small to be a tour at all.",
      t: "A common mistake: forgetting the return arc. $6 + 4 + 6 + 8 = 24$ is a path, not a tour.",
      do: [{text: 'Tour from $A$ $= 6 + 4 + 6 + 8 = 24$', id: 'm'}, {strike: 'm', at: 3}] },
    { say: "So the takeaway: nearest neighbour gives a quick upper bound. Try several starts, include the trip home, and keep the smallest.",
      do: [{text: 'Nearest neighbour: an upper bound. Include the return arc; try several starts; keep the smallest.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'A lower bound by deleting a vertex', k: [5], layout: 'split', figure: fig, beats: [
    { say: "We know the best tour is at most thirty-one. But could it be much shorter? To know, we need a lower bound: a number the optimal tour can't be shorter than.",
      do: [{title: 'A lower bound by deleting a vertex'}, net(), {text: 'Lower bound: the optimal tour is no shorter than this.', id: 'lb'}] },
    { say: "Here's the method. Delete a vertex, say A, and every arc that touches it. Find a minimum spanning tree of what's left. Then add back the two shortest arcs from A.",
      do: [{list: ['Delete a vertex and its arcs', 'Find a minimum spanning tree of the rest', 'Add the two shortest arcs to the deleted vertex']}, {highlight: 'nA'}, {highlight: 'BE', at: 6}, {highlight: 'CE', at: 6}, {highlight: 'DE', at: 6}, ...['AB', 'AC', 'AD', 'AE'].map(e => ({fade: e})), ...['AB', 'AC', 'AD', 'AE'].map(e => ({fade: 'w' + e}))] },
    { say: "Why does that work? Take any tour at all, and rub out A. What's left is a path through B, C, D and E.",
      t: "Take any tour and remove $A$: what is left is a path through $B$, $C$, $D$, $E$.",
      do: [{clear: 'board'}, ...tour(['A', 'E', 'B', 'C', 'D', 'A'], 'yellow', 'y'), {fade: 'yAE', at: 2.5}, {fade: 'yAD', at: 2.5}] },
    { say: "A path that reaches every vertex is a spanning tree. So it can't be lighter than the minimum spanning tree. That part of the tour is at least the tree's weight.",
      do: [{text: 'The rest of the tour is a spanning tree, so it is at least the minimum spanning tree.', id: 'w1'}, {highlight: 'yBE'}, {highlight: 'yBC'}, {highlight: 'yCD'}] },
    { say: "And the tour uses exactly two arcs at A. They can't be shorter than the two shortest arcs from A. Put those together, and no tour can be shorter than the total.",
      do: [{text: 'The two arcs at $A$ are at least the two shortest arcs from $A$.', id: 'w2'}, {math: '\\text{tour} \\ge \\text{MST of the rest} + \\text{two shortest arcs}', id: 'w3'}, {box: 'w3'}], pause: 1.4 },
    { say: "Now the numbers. Without A, the minimum spanning tree is B E four, C E five and D E six: fifteen.",
      t: "Without $A$: $BE + CE + DE = 4 + 5 + 6 = 15$.",
      do: [{clear: 'board'}, ...['yBE', 'yBC', 'yCD'].map(id => ({fade: id})), ...['BE', 'CE', 'DE'].map(e => edge(e[0], e[1], 'green', 't')), {math: '\\text{MST without } A = 4 + 5 + 6 = 15', id: 'l1'}] },
    { say: "The arcs from A are nine, eleven, seven and six. The two shortest are six and seven.",
      t: "The arcs from $A$ are $9$, $11$, $7$, $6$; the two shortest are $6$ and $7$.",
      do: [edge('A', 'E', 'blue', 'b'), edge('A', 'D', 'blue', 'b'), {math: '\\text{lower bound} = 15 + 6 + 7 = 28', id: 'l2'}, {box: 'l2'}], pause: 1.4 },
    { say: "So the optimal tour is at least twenty-eight. Deleting a different vertex gives a different bound, so it's worth trying several.",
      do: [{text: 'Different deleted vertices give different bounds.', tone: 'muted', id: 'diff'}, {highlight: 'l2'}, {highlight: 'nA', at: 3}, {highlight: 'nE', at: 4}] },
    { say: "Your turn. Pause the video and find the lower bound by deleting E.",
      do: [{try: 'Pause the video and try: the lower bound by deleting $E$.', seconds: 35}] },
    { say: "Without E, the minimum spanning tree is B C six, A D seven and C D eight: twenty-one. The two shortest arcs from E are four and five. So the lower bound is twenty-one plus nine, which is thirty.",
      t: "Without $E$: $BC + AD + CD = 6 + 7 + 8 = 21$. Shortest arcs from $E$: $4$ and $5$. Lower bound $21 + 4 + 5 = 30$.",
      do: [{answer: '$21 + 4 + 5 = 30$'}, ...['tBE', 'tCE', 'tDE', 'bAE', 'bAD'].map(id => ({fade: id})), ...['BC', 'AD', 'CD'].map(e => edge(e[0], e[1], 'green', 'u')), edge('E', 'B', 'blue', 'c'), edge('E', 'C', 'blue', 'c')], pause: 1.4 },
    { say: "Here's a bonus. If the tree plus the two arcs happens to form a tour, that tour is optimal, because it's an upper bound and a lower bound at once. Here, C has three arcs, so it isn't a tour.",
      do: [{text: 'If the lower bound network is itself a tour, that tour is optimal.', tone: 'accent', id: 'bonus'}, {highlight: 'uBC'}, {highlight: 'uCD'}, {highlight: 'cBE'}] },
    { say: "The mistake to avoid: adding only one arc back, or the two arcs that happen to be in the tree. It must be the two shortest arcs to the deleted vertex, because a tour uses two arcs there.",
      do: [{text: 'Lower bound $= 21 + 4 = 25$', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Two arcs at the deleted vertex: $21 + 4 + 5 = 30$', tone: 'good', id: 'ok', at: 4.5}] },
    { say: "So the takeaway: delete a vertex, take the minimum spanning tree of the rest, and add the two shortest arcs to the deleted vertex.",
      do: [{text: 'Lower bound: MST of the rest $+$ the two shortest arcs to the deleted vertex.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Pinning down the optimal tour', k: [6], layout: 'split', figure: line, beats: [
    { say: "Now let's put the bounds together. Every lower bound says the best tour is at least this. Every upper bound says it's at most this. So the answer is trapped in between.",
      do: [{title: 'Pinning down the optimal tour'}, {draw: [{seg: [[26, 0], [35, 0]], color: 'muted', id: 'ax'}, ...[26, 28, 30, 32, 34].map(x => ({seg: [[x, -0.12], [x, 0.12]], color: 'muted', id: 'tk' + x}))]}] },
    { say: "Here are our lower bounds, by deleting each vertex in turn: twenty-eight, twenty-seven, twenty-seven, twenty-eight and thirty.",
      t: "Lower bounds from deleting $A$ to $E$: $28$, $27$, $27$, $28$, $30$.",
      do: [{draw: [...tick(27, 27, 'blue', 'l27', true), ...tick(28, 28, 'blue', 'l28', true), ...tick(30, 30, 'blue', 'l30', true)]}, {table: [['deleted', '$A$', '$B$', '$C$', '$D$', '$E$'], ['lower bound', '$28$', '$27$', '$27$', '$28$', '$30$']], id: 'lbs'}] },
    { say: "And our upper bounds: forty-two from twice the tree, and thirty-one, thirty-three and thirty-four from nearest neighbour and the shortcuts.",
      t: "Upper bounds: $42$, $31$, $33$, $34$.",
      do: [{draw: [...tick(31, 31, 'orange', 'u31'), ...tick(33, 33, 'orange', 'u33'), ...tick(34, 34, 'orange', 'u34'), {label: [34.9, 1.25], text: '$42 \\to$', anchor: 'c', color: 'orange', id: 'u42'}]}, {text: 'Upper bounds: $42$, $31$, $33$, $34$', id: 'ubs'}, {draw: {rect: [[27, -0.4], 7, 0.8], color: 'green', id: 'band'}, at: 3}] },
    { say: "Which do we keep? Think about what each one promises. Every lower bound is true, so the optimum is at least thirty. The biggest lower bound is the strongest promise.",
      do: [{highlight: 'l30'}, {text: 'Keep the largest lower bound: $30$', tone: 'accent', id: 'k1'}] },
    { say: "And every upper bound is true, so the optimum is at most thirty-one. The smallest upper bound is the strongest.",
      do: [{highlight: 'u31'}, {text: 'Keep the smallest upper bound: $31$', tone: 'accent', id: 'k2'}] },
    { say: "So the optimal tour is between thirty and thirty-one. That's a tight squeeze, from just a few minutes of work.",
      do: [{clear: 'board'}, {math: '30 \\le \\text{optimal tour} \\le 31', id: 'iv'}, {box: 'iv'}, {animate: {id: 'band', to: {rect: [[30, -0.4], 1, 0.8]}, dur: 2}}], pause: 1.6 },
    { say: "In fact, tours have whole-number lengths here, so it's thirty or thirty-one. Checking all twelve tours by computer gives thirty-one. So the nearest neighbour tour from A was optimal after all.",
      do: [{text: 'Checking all $12$ tours: the optimum is $31$, the tour $AEBCDA$.', tone: 'muted', id: 'true'}, {highlight: 'u31', at: 4}] },
    { say: "So why do the two kinds of bound come from such different places? An upper bound is a real tour, so you could actually drive it. A lower bound comes from an easier problem, a tree plus two arcs, which no tour can beat.",
      do: [{list: ['Upper bound: a real tour, so the best is no longer', 'Lower bound: an easier problem, which no tour can beat']}, {highlight: 'u31', at: 4}, {highlight: 'l30', at: 8}] },
    { say: "And if the gap is too wide for you, you know what to do. Delete other vertices to push the lower bound up. Try other start vertices and shortcuts to pull the upper bound down.",
      do: [{text: 'Wide gap? Delete other vertices; try other starts and shortcuts.', tone: 'muted', id: 'gap'}, {draw: {vector: [[27, -1.4], [29.7, -1.4]], color: 'blue', id: 'pu'}, at: 3}, {draw: {vector: [[34, -1.4], [31.3, -1.4]], color: 'orange', id: 'pd'}, at: 6}] },
    { say: "And if a lower bound ever equals an upper bound, you've found the optimum, and you can prove it, without checking anything else.",
      do: [{text: 'If the best lower bound $=$ the best upper bound, that tour is optimal.', id: 'eq'}, {box: 'eq'}], pause: 1.2 },
    { say: "In an exam, write the conclusion in full, with the bounds you used. For example: the best lower bound is thirty, from deleting E, and the best upper bound is thirty-one, from nearest neighbour starting at A. So the optimal tour length is between thirty and thirty-one.",
      do: [{clear: 'board'}, {fade: 'pu'}, {fade: 'pd'}, {text: 'Best lower bound $30$ (delete $E$); best upper bound $31$ (nearest neighbour from $A$). So $30 \\le$ optimal $\\le 31$.', tone: 'good', id: 'ex'}, {highlight: 'l30', at: 3}, {highlight: 'u31', at: 7}, {highlight: 'band', at: 11}], pause: 1.2 },
    { say: "Your turn. Pause the video. A network has lower bounds sixty-three, fifty-eight and sixty-one, and upper bounds seventy, sixty-six and seventy-five. What can you say about the optimal tour?",
      t: "Your turn: lower bounds $63$, $58$, $61$; upper bounds $70$, $66$, $75$. What can you say about the optimal tour?",
      do: [{try: 'Pause the video and try: lower bounds $63, 58, 61$; upper bounds $70, 66, 75$.', seconds: 20}] },
    { say: "Keep the largest lower bound, sixty-three, and the smallest upper bound, sixty-six. So the optimal tour is between sixty-three and sixty-six.",
      t: "$63 \\le$ optimal $\\le 66$.",
      do: [{answer: '$63 \\le \\text{optimal} \\le 66$'}], pause: 1.4 },
    { say: "Here's the classic mix-up: keeping the smallest lower bound and the largest upper bound. That gives fifty-eight to seventy-five, which is true but nearly useless. You want the tightest interval.",
      t: "The classic mix-up: $58 \\le$ optimal $\\le 75$. True, but not the tightest.",
      do: [{text: '$58 \\le$ optimal $\\le 75$', id: 'm'}, {strike: 'm', at: 3}, {text: 'Largest lower, smallest upper: $63 \\le$ optimal $\\le 66$', tone: 'good', id: 'ok', at: 5}] },
    { say: "So the takeaway: keep the largest lower bound and the smallest upper bound, and the optimal tour lies between them.",
      do: [{text: 'Largest lower bound $\\le$ optimal $\\le$ smallest upper bound.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]}
  ]};
})();
