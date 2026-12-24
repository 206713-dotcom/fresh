/* Elements lecture: Graphs and networks (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-graphs",
 "viz": [
  "net",
  {
   "n": [
    [
     0.1,
     0.5,
     "A"
    ],
    [
     0.4,
     0.1,
     "B"
    ],
    [
     0.4,
     0.9,
     "C"
    ],
    [
     0.75,
     0.5,
     "D"
    ],
    [
     1,
     0.1,
     "E"
    ]
   ],
   "e": [
    [
     0,
     1
    ],
    [
     0,
     2
    ],
    [
     1,
     2
    ],
    [
     1,
     3
    ],
    [
     2,
     3
    ],
    [
     3,
     4
    ],
    [
     1,
     4
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "net",
   {
    "n": [
     [
      0.5,
      0,
      "A"
     ],
     [
      0.98,
      0.35,
      "B"
     ],
     [
      0.8,
      0.95,
      "C"
     ],
     [
      0.2,
      0.95,
      "D"
     ],
     [
      0.02,
      0.35,
      "E"
     ]
    ],
    "e": [
     [
      0,
      1
     ],
     [
      0,
      2
     ],
     [
      0,
      3
     ],
     [
      0,
      4
     ],
     [
      1,
      2
     ],
     [
      1,
      3
     ],
     [
      1,
      4
     ],
     [
      2,
      3
     ],
     [
      2,
      4
     ],
     [
      3,
      4
     ]
    ]
   }
  ],
  "4": [
   "table",
   {
    "h": [
     "",
     "A",
     "B",
     "C",
     "D"
    ],
    "r": [
     [
      "A",
      "0",
      "1",
      "1",
      "0"
     ],
     [
      "B",
      "1",
      "0",
      "1",
      "1"
     ],
     [
      "C",
      "1",
      "1",
      "0",
      "1"
     ],
     [
      "D",
      "0",
      "1",
      "1",
      "0"
     ]
    ],
    "side": true
   }
  ]
 },
 "hook": "So today, we're going to learn the language of graphs. Not graphs with axes: dots joined by lines. Towns and roads, computers and cables, people and friendships. And by the end, you'll be able to describe any graph precisely, store it as a table, and test whether it can be drawn flat with no crossings. Here's where it started. In 1736, Leonhard Euler was asked whether you could walk around the city of Koenigsberg crossing each of its seven bridges exactly once. To answer it, he turned the map into dots and lines, and graph theory was born.",
 "ideas": [
  "So what exactly is a graph? It's a set of vertices, the dots, joined by edges, the lines. When the edges carry numbers, like distances, times or costs, it's called a network, and the numbers are weights. And if the edges have arrows, so you can only travel one way, it's a directed graph, or digraph. Think of one-way streets.",
  "The degree of a vertex is the number of edges meeting there. Here's a lovely fact. Every edge has two ends, so the degrees always add up to twice the number of edges. And that means something surprising: the number of odd vertices is always even. You'll never find a graph with exactly three odd vertices.",
  "Now some words you need to use precisely. A walk is any route along edges. A path is a walk that never repeats a vertex, and a cycle is a closed path. A tree is connected with no cycles at all. K n, the complete graph, joins every pair of its n vertices, so it has a half n times n minus one edges. And a bipartite graph splits its vertices into two sets, with edges only between the sets. K m n joins every vertex in one set to every vertex in the other.",
  "When are two graphs really the same? Two graphs are isomorphic if you can match up their vertices so that the edges match up too. They might look completely different on the page. So how can you check quickly? They must have the same number of vertices, the same number of edges, and the same degrees. If any of those differ, they can't be isomorphic. But if they all match, you still need to find the actual matching.",
  "A graph can be stored as a table. Have a look at this one: an adjacency matrix puts a one where two vertices are joined, and a zero where they're not. A distance matrix puts the weights in instead. You'll need to go both ways: write the matrix for a network, and draw a network from its matrix. And for an undirected graph, the matrix is symmetric about its leading diagonal.",
  "A Hamiltonian cycle visits every vertex exactly once, and comes back to the start. Notice the difference from Euler's question. Euler cared about edges. Hamilton cares about vertices. You'll need Hamiltonian cycles for the planarity algorithm, and again later for the travelling salesman.",
  "A planar graph can be drawn with no edges crossing. So how do you test it? Here's the planarity algorithm. Draw a Hamiltonian cycle as a big polygon. List the other edges, and put the first one inside. Then go through the rest: any edge that would cross one already inside must go outside, and the other way round. If you ever need an edge to be both inside and outside, the graph isn't planar. If every edge finds a side, it is."
 ],
 "examples": [
  {
   "q": "A graph has vertices of degrees $3, 3, 2, 2, 4$. How many edges does it have?",
   "steps": [
    "\\text{sum of degrees} = 14",
    "\\text{edges} = 14 \\div 2 = 7"
   ],
   "a": "7"
  },
  {
   "q": "How many edges does the complete graph $K_7$ have?",
   "steps": [
    "\\tfrac12 n(n - 1) = \\tfrac12(7)(6)",
    "= 21"
   ],
   "a": "21"
  },
  {
   "q": "Explain why no graph can have exactly three odd vertices.",
   "steps": [
    "\\text{The degrees add up to twice the number of edges, an even number}",
    "\\text{Three odd degrees would make the total odd}",
    "\\text{So the number of odd vertices is always even}"
   ],
   "a": "\\text{the total degree is even}"
  },
  {
   "q": "A graph has the Hamiltonian cycle $ABCDEFA$ and the other edges $AC$, $AD$, $CE$ and $DF$. Use the planarity algorithm to show that it is planar.",
   "steps": [
    "AC \\text{ inside}",
    "AD \\text{ does not cross } AC \\text{: inside}",
    "CE \\text{ crosses } AD \\text{: outside}",
    "DF \\text{ crosses } CE \\text{: inside; it crosses neither } AC \\text{ nor } AD",
    "\\text{Every edge has a side, so the graph is planar}"
   ],
   "a": "\\text{planar}",
   "say": [
    "Draw the hexagon A B C D E F, and put the first edge, A C, inside.",
    "A D shares the vertex A with A C, so they don't cross: A D goes inside too.",
    "C E would cross A D, so it has to go outside.",
    "D F would cross C E, so it goes inside, and it doesn't cross A C or A D.",
    "Every edge has found a side with no clashes, so the graph is planar."
   ]
  },
  {
   "q": "Two graphs each have $5$ vertices and $6$ edges. Their degrees are $3, 3, 2, 2, 2$ and $3, 3, 3, 2, 1$. Can they be isomorphic?",
   "steps": [
    "\\text{Isomorphic graphs must have the same degrees}",
    "\\text{The degrees differ, so they are not isomorphic}"
   ],
   "a": "\\text{no}",
   "say": [
    "Isomorphic graphs have to match vertex for vertex, so their degrees must be the same.",
    "Here one graph has a vertex of degree one and the other doesn't, so they can't be isomorphic."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each, in specification order (js/vx/build.js plays them). */
(function () {
  /* a graph drawn from vertex positions P: vertices, edges (with weights), routes along it */
  /* vertex labels sit outside the drawing, away from its centre (vertices near the centre place their own) */
  const OCT = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
  const G = P => {
    const ks = Object.keys(P), cx = ks.reduce((a, k) => a + P[k][0], 0) / ks.length, cy = ks.reduce((a, k) => a + P[k][1], 0) / ks.length;
    const side = n => { const dx = P[n][0] - cx, dy = P[n][1] - cy; return Math.hypot(dx, dy) < 1.5 ? {} : {anchor: OCT[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]}; };
    return {
    v: (names, o) => [...names].map(n => Object.assign({point: P[n], label: '$' + n + '$', color: 'yellow', id: 'v' + n}, side(n), o || {})),
    e: (list, o) => list.map(ab => Object.assign({seg: [P[ab[0]], P[ab[1]]], color: 'white', id: 'e' + ab}, o || {})),
    w: (list, o) => list.map(([ab, wt]) => Object.assign({seg: [P[ab[0]], P[ab[1]]], color: 'white', id: 'e' + ab, label: '$' + wt + '$'}, o || {})),
    route: (s, o) => Object.assign({seg: [...s].map(c => P[c]), color: 'pink'}, o || {})
  }; };
  /* move a drawn graph's vertices (and their edges) to new places Q */
  const morph = (P, Q, names, edges, dur, at) => [...names].map(n => ({animate: {id: 'v' + n, to: {point: Q[n]}, dur}, at}))
    .concat(edges.map(ab => ({animate: {id: 'e' + ab, to: {seg: [Q[ab[0]], Q[ab[1]]]}, dur}, at})));
  /* a matrix with row and column names, '-' for no edge */
  const mat = (names, rows) => '\\begin{array}{c|' + 'c'.repeat(names.length) + '} & ' + [...names].join(' & ') + ' \\\\ \\hline ' +
    rows.map((r, i) => names[i] + ' & ' + r.map(x => (x === '-' ? '\\text{–}' : x)).join(' & ')).join(' \\\\ ') + ' \\end{array}';

  /* Part 1: a bus network, and a one-way system */
  const B = {S: [1, 3], M: [4, 8], H: [6.5, 3], P: [9.5, 6.5]}, gB = G(B);
  const T = {A: [1.5, 7.5], B: [7.5, 8.5], C: [5, 4], D: [9, 1.5]}, gT = G(T);
  const R = {A: [1, 2], B: [4, 8.5], C: [8.5, 7.5], D: [9, 2], E: [5, 4.2]}, gR = G(R);
  /* Part 2 */
  const D2 = {A: [1, 8], B: [5, 9.3], C: [9, 7.5], D: [8, 1.5], E: [2.5, 1.5], F: [5, 5]}, gD = G(D2);
  const D2E = ['AB', 'BC', 'CD', 'DE', 'EA', 'AF', 'BF', 'CF', 'DF'];
  /* Part 3 */
  const W = {A: [1, 7], B: [4, 9.3], C: [8.5, 8.5], D: [9.3, 4], E: [5, 1.5], F: [1.5, 3]}, gW = G(W);
  const K5 = {}; 'ABCDE'.split('').forEach((n, i) => { const a = Math.PI / 2 + i * 2 * Math.PI / 5; K5[n] = [5 + 4 * Math.cos(a), 5 + 4 * Math.sin(a)]; });
  const gK = G(K5), K5E = ['AB', 'AC', 'AD', 'AE', 'BC', 'BD', 'BE', 'CD', 'CE', 'DE'];
  const K33 = {A: [2, 8.5], B: [2, 5], C: [2, 1.5], X: [8, 8.5], Y: [8, 5], Z: [8, 1.5]}, gB3 = G(K33);
  const K33E = ['AX', 'AY', 'AZ', 'BX', 'BY', 'BZ', 'CX', 'CY', 'CZ'];
  /* Part 4: G, and H drawn tangled; H's vertices moved to G's shape show the matching */
  const IG = {A: [3, 8.3], B: [5.3, 6.3], C: [4.4, 3], D: [1.6, 3], E: [0.7, 6.3]}, gG = G(IG), GE = ['AB', 'BC', 'CD', 'DE', 'EA', 'AC'];
  const IH = {P: [9.4, 8.6], Q: [11.4, 5.8], R: [7.2, 6], S: [10.8, 2.2], T: [7.8, 2.6]}, gH = G(IH), HE = ['TQ', 'QP', 'PS', 'SR', 'RT', 'TP'];
  const IH2 = {T: [9.5, 8.3], Q: [11.8, 6.3], P: [10.9, 3], S: [8.1, 3], R: [7.2, 6.3]};
  const C6 = {}; 'ABCDEF'.split('').forEach((n, i) => { const a = Math.PI / 2 + i * Math.PI / 3; C6[n] = [3 + 2.4 * Math.cos(a), 5 + 2.4 * Math.sin(a)]; });
  const TT = {P: [7, 8], Q: [11, 8], R: [9, 5.6], S: [7, 4.2], T: [11, 4.2], U: [9, 1.8]};
  /* Part 5 */
  const M = {A: [1, 8], B: [8.5, 9], C: [9, 1.5], D: [1.5, 2]}, gM = G(M);
  const N = {P: [1, 7], Q: [6.5, 9], R: [4, 3], S: [9.3, 4]}, gN = G(N);
  /* Part 6 */
  const H6 = {A: [1.5, 8], B: [6, 9.3], C: [9.3, 6], D: [7.5, 1.5], E: [2.5, 1.5], F: [5.3, 5]}, gH6 = G(H6);
  const K23 = {A: [2.5, 7], B: [2.5, 3], X: [8, 8.5], Y: [8, 5], Z: [8, 1.5]}, gK23 = G(K23);
  const Y6 = {P: [1, 5], Q: [4, 9], R: [8.5, 8.5], S: [9.3, 3.5], T: [5, 1], U: [5, 5.3]}, gY6 = G(Y6);
  /* Part 7: polygons for the planarity algorithm */
  const ring = (names, r) => { const o = {}; [...names].forEach((n, i) => { const a = Math.PI / 2 + i * 2 * Math.PI / names.length; o[n] = [5 + r * Math.cos(a), 5 + r * Math.sin(a)]; }); return o; };
  const Q4 = {A: [2, 8], B: [8, 8], C: [8, 2], D: [2, 2]}, gQ = G(Q4);
  const HX = ring('ABCDEF', 3.1), gX = G(HX);
  /* an edge drawn outside the polygon: out from one end, round at radius R2, and back in (dir 1 anticlockwise, -1 clockwise) */
  const outside = (P, ab, R2, dir, o) => {
    const p = P[ab[0]], q = P[ab[1]], r0 = Math.hypot(p[0] - 5, p[1] - 5), a = Math.atan2(p[1] - 5, p[0] - 5);
    let d = Math.atan2(q[1] - 5, q[0] - 5) - a; while (d <= -Math.PI) d += 2 * Math.PI; while (d > Math.PI) d -= 2 * Math.PI;
    if (dir && Math.sign(d) !== dir) d -= Math.sign(d) * 2 * Math.PI;
    const pts = []; for (let k = 0; k <= 30; k++) { const t = k / 30, r = r0 + (R2 - r0) * Math.pow(Math.sin(Math.PI * t), 0.35); pts.push([5 + r * Math.cos(a + d * t), 5 + r * Math.sin(a + d * t)]); }
    return Object.assign({seg: pts, color: 'pink', id: 'o' + ab}, o || {});
  };

  /* K10 as one polyline that runs along every edge (out and back), and the dodecahedron (Hamilton's puzzle) as rings and spokes */
  const K10 = (() => { const p = i => [5 + 4.4 * Math.cos(Math.PI / 2 + i * Math.PI / 5), 5.15 + 4.4 * Math.sin(Math.PI / 2 + i * Math.PI / 5)], pts = [p(0)];
    for (let i = 0; i < 10; i++) { for (let j = i + 2; j < 10; j++) pts.push(p(j), p(i)); if (i < 9) pts.push(p(i + 1)); } pts.push(p(0)); return pts; })();
  const DOD = (() => { const at = (r, deg) => [5 + r * Math.cos(deg * Math.PI / 180), 5.15 + r * Math.sin(deg * Math.PI / 180)];
    const O = [0, 1, 2, 3, 4].map(i => at(4.6, 90 + 72 * i)), Mi = Array.from({length: 10}, (_, j) => at(3.1, 90 + 36 * j)), I = [0, 1, 2, 3, 4].map(i => at(1.6, 126 + 72 * i));
    return [{seg: O.concat([O[0]]), color: 'blue'}, {seg: Mi.concat([Mi[0]]), color: 'blue'}, {seg: I.concat([I[0]]), color: 'blue'}]
      .concat(O.map((q, i) => ({seg: [q, Mi[2 * i]], color: 'blue'})), I.map((q, i) => ({seg: [Mi[2 * i + 1], q], color: 'blue'}))); })();

  EL.lec.specs['d1-graphs'].video = { asks: 2, scenes: [
    /* ---------------- Part 1: graphs, networks and digraphs ---------------- */
    { part: 'Graphs, networks and digraphs', k: [0], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "So today, we're going to learn the language of graphs. Not graphs with axes, but dots joined by lines. And by the end, you'll be able to model a real situation as a graph, describe it in exactly the right words, store it as a matrix, and test whether it can be drawn with no crossings.",
          do: [{title: 'Graphs, networks and digraphs'}, {draw: gR.v('ABCDE', {label: undefined})}, {draw: gR.e(['AB', 'BC', 'CD', 'DE', 'EA', 'BE', 'CE'], {color: 'blue'})}] },
        { say: "Here's a puzzle. The London Underground map is famously wrong. The distances are off, and the lines bend where the real tunnels don't. So why is it one of the most useful maps ever drawn?",
          do: [{clear: 'figure'}, {draw: [{seg: [[0.5, 6], [3.5, 6], [5.5, 8], [9.5, 8]], color: 'pink'}, {seg: [[3.5, 1], [3.5, 6], [3.5, 9.5]], color: 'blue'}, {seg: [[1, 2.5], [6.5, 2.5], [8.5, 4.5], [8.5, 8]], color: 'green'},
            {point: [3.5, 6], color: 'white', id: 'x1'}, {point: [8.5, 8], color: 'white', id: 'x2'}, {point: [3.5, 2.5], color: 'white', id: 'x3'}, {point: [5.5, 8], color: 'white'}, {point: [6.5, 2.5], color: 'white'}]}] },
        { say: "Because to plan a journey, you only need to know which stations connect to which. Everything else is clutter. Keeping only the connections is exactly what a graph does.",
          do: [{text: 'Keep only **what is connected to what**.', id: 'idea'}, {highlight: 'x1', at: 2.5}, {highlight: 'x2', at: 3}, {highlight: 'x3', at: 3.5}] },
        { say: "So let's build one. Each place becomes a dot, called a vertex.",
          do: [{clear: 'figure'}, {draw: gR.v('ABCDE')}] },
        { say: "Each direct connection becomes a line between two vertices, called an edge.",
          do: [{draw: gR.e(['AB', 'BC', 'CD', 'DE', 'EA', 'BE', 'CE'])}] },
        { say: "And here's the key thing. Where the dots sit doesn't matter. Watch, I'll drag vertex E right across. Its edges come with it, and nothing about the graph has changed.",
          do: morph(R, Object.assign({}, R, {E: [6.3, 6.2]}), 'E', ['DE', 'EA', 'BE', 'CE'], 2, 2.5) },
        { say: "So a graph is a set of vertices joined by edges. Only the connections carry information, not the lengths or the angles of the drawing.",
          do: [{text: 'A **graph** is a set of vertices joined by edges.', id: 'g', tone: 'accent'}, {box: 'g'}], pause: 1.2 },
        { say: "Now put a number on each edge, like a distance, a time or a cost. Then it's called a network, and the numbers are called weights.",
          do: [{clear: 'figure'}, {text: 'A **network**: the edges have weights.', id: 'n'}, {draw: [{point: [2, 5], color: 'yellow'}, {point: [8, 5], color: 'yellow'}, {seg: [[2, 5], [8, 5]], color: 'white', label: '$12$ min', anchor: 'n'}]}] },
        { say: "Here's a bus network. From the station, S, the bus to the market, M, takes twelve minutes. Market to hospital, H, takes seven. Station straight to the hospital takes fifteen. And hospital to the park, P, takes nine.",
          do: [{clear: 'figure'}, {draw: gB.v('SMHP')}, {draw: gB.w([['SM', 12], ['MH', 7], ['SH', 15], ['HP', 9]])}] },
        { say: "So what's the quickest way from the station to the park? Straight to the hospital and on to the park is fifteen plus nine, twenty four minutes.",
          t: 'Station to hospital to park: $15 + 9 = 24$ minutes.',
          do: [{draw: gB.route('SHP', {id: 'r1', color: 'green'})}, {math: 'S \\to H \\to P: \\ 15 + 9 = 24', id: 'r1t'}] },
        { say: "Through the market, it's twelve plus seven plus nine, which is twenty eight. So the direct bus to the hospital wins, at twenty four minutes.",
          t: 'Through the market: $12 + 7 + 9 = 28$. So $24$ minutes.',
          do: [{math: 'S \\to M \\to H \\to P: \\ 12 + 7 + 9 = 28', id: 'r2t'}, {draw: gB.route('SMHP', {id: 'r2', color: 'orange', dashed: true})}, {box: 'r1t'}], pause: 1.2 },
        { say: "And sometimes you can only travel one way along an edge, like a one-way street. Then each edge gets an arrow. It's called a directed graph, or digraph, and its edges are often called arcs.",
          do: [{clear: 'all'}, {title: 'Three kinds'}, {list: ['**Graph**: vertices joined by edges.', '**Network**: the edges have weights.', '**Digraph**: the edges have directions.']},
            {draw: [{seg: [[2, 8], [8, 8]], color: 'white', id: 'kg'}, {label: [5, 8.6], text: 'graph', anchor: 'n', color: 'muted'}, {seg: [[2, 5], [8, 5]], color: 'white', id: 'kn', label: '$7$', anchor: 's'}, {label: [5, 5.6], text: 'network', anchor: 'n', color: 'muted'},
              {vector: [[2, 2], [8, 2]], color: 'yellow', id: 'kd'}, {label: [5, 2.6], text: 'digraph', anchor: 'n', color: 'muted'}]}] },
        { say: "Which one you use depends on the question. If lengths or costs matter, use a network. If direction matters, use a digraph.",
          do: [{highlight: 'kn', at: 2.5}, {highlight: 'kd', at: 5}] },
        { say: "Your turn. In a one-way system, you can drive from A to B and from A to C, from B to C, from C back to A, and from C to D. Draw the digraph. Once you reach D, where can you go next?",
          do: [{clear: 'figure'}, {draw: gT.v('ABCD')}, {try: 'Pause the video and try: arcs $A \\to B$, $A \\to C$, $B \\to C$, $C \\to A$, $C \\to D$. Draw the digraph. Where can you go from $D$?', seconds: 35}] },
        { say: "Here's the digraph. A and C are joined by two arcs, one each way. And from D, you can go nowhere. Every arc at D points into it.",
          do: [{draw: [{vector: [[2.1, 7.6], [6.9, 8.4]]}, {vector: [[2.05, 7.35], [4.75, 4.65]]}, {vector: [[4.55, 4.05], [1.85, 6.75]]}, {vector: [[7.2, 8.0], [5.45, 4.55]]}, {vector: [[5.55, 3.65], [8.45, 1.85]], id: 'aCD'}]}, {highlight: 'vD', at: 5}, {answer: 'From $D$: nowhere. Every arc at $D$ points into it.'}], pause: 1.4 },
        { say: "Here's the usual slip. Treating a digraph like an ordinary graph, and travelling back along an arc the wrong way.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'D \\to C \\to A', id: 'bad'}, {strike: 'bad'}, {highlight: 'aCD'}, {text: 'Arcs go one way only. $D$ has no arcs out.', tone: 'good'}] },
        { say: "So the takeaway: a graph keeps only the connections. Weights make it a network, and arrows make it a digraph.",
          do: [{text: 'Graph: connections only. Weights make a network. Arrows make a digraph.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 2: degree ---------------- */
    { part: 'Degree and the handshaking lemma', k: [1], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "At a party, people shake hands. Afterwards, everyone says how many hands they shook. Could exactly three people have shaken an odd number of hands? Hold that thought.",
          do: [{title: 'Degree'}, {draw: [0, 1, 2, 3, 4].map(i => ({point: [5 + 3.5 * Math.cos(Math.PI / 2 + i * 1.2566), 5 + 3.5 * Math.sin(Math.PI / 2 + i * 1.2566)], color: 'yellow'}))},
            {draw: [[0, 1], [1, 2], [0, 3], [2, 4]].map(([a, b]) => ({seg: [[5 + 3.5 * Math.cos(Math.PI / 2 + a * 1.2566), 5 + 3.5 * Math.sin(Math.PI / 2 + a * 1.2566)], [5 + 3.5 * Math.cos(Math.PI / 2 + b * 1.2566), 5 + 3.5 * Math.sin(Math.PI / 2 + b * 1.2566)]], color: 'blue'}))}, {draw: {label: [5, 0.5], text: 'people and handshakes', anchor: 'c', color: 'muted'}}] },
        { say: "Here's a graph with six vertices and nine edges.",
          do: [{clear: 'figure'}, {draw: gD.v('ABCDEF')}, {draw: gD.e(D2E)}] },
        { say: "The degree of a vertex is the number of edges that meet there. F has four edges, so its degree is four.",
          do: [{text: 'The **degree** of a vertex: the number of edges at it.', id: 'd'}, {draw: gD.e(['AF', 'BF', 'CF', 'DF'], {color: 'green', id: undefined})}] },
        { say: "A, B, C and D each have degree three, and E has degree two.",
          do: [{table: [['Vertex', '$A$', '$B$', '$C$', '$D$', '$E$', '$F$'], ['Degree', '3', '3', '3', '3', '2', '4']]}] },
        { say: "Now add them up. Three, three, three, three, two and four make eighteen. And there are nine edges. Eighteen is exactly twice nine. Coincidence?",
          t: '$3 + 3 + 3 + 3 + 2 + 4 = 18 = 2 \\times 9$.',
          do: [{math: '3 + 3 + 3 + 3 + 2 + 4 = 18 = 2 \\times 9', id: 's'}] },
        { say: "Not at all. Look at one edge, from A to B. It adds one to the degree of A, and one to the degree of B. Every edge has two ends.",
          do: [{draw: gD.e(['AB'], {color: 'pink', id: 'hAB'})}, {highlight: 'hAB'}] },
        { say: "So when you add up all the degrees, you count every edge exactly twice. That's the handshaking lemma.",
          do: [{math: '\\text{sum of degrees} = 2 \\times \\text{number of edges}', id: 'hl'}, {box: 'hl'}], pause: 1.4 },
        { say: "And here's the surprise it leads to. The sum of the degrees is always even. The even degrees add to something even, so the odd degrees must add to something even as well.",
          do: [{clear: 'board'}, {title: 'Odd vertices'}, {text: 'The sum of the degrees is even, so the odd degrees add to an even number.', id: 'o1'}, {math: '\\underbrace{18}_{\\text{even}} = \\underbrace{2 + 4}_{\\text{even degrees}} + \\underbrace{3 + 3 + 3 + 3}_{\\text{odd degrees}}', id: 'o1m'}] },
        { say: "But odd numbers only add to an even total when there's an even number of them. So the number of odd vertices is always even.",
          do: [{text: 'The number of **odd vertices** is always **even**.', id: 'o2', tone: 'accent'}, {box: 'o2'}], pause: 1.4 },
        { say: "Here, A, B, C and D are odd. That's four of them, an even number, just as promised.",
          do: [{draw: gD.v('ABCD', {color: 'pink', id: undefined, label: undefined})}] },
        { say: "So back at the party: exactly three people with an odd number of handshakes is impossible. People are vertices, and handshakes are edges.",
          do: [{math: '3 \\text{ odd vertices: impossible}', id: 'party'}, {box: 'party'}] },
        { say: "Let's use it. A graph has vertices of degrees one, two, two, three, three, four and five. How many edges does it have?",
          t: 'Degrees $1, 2, 2, 3, 3, 4, 5$. How many edges?',
          do: [{clear: 'all'}, {title: 'Examples'}, {text: 'Degrees $1, 2, 2, 3, 3, 4, 5$. How many edges?', id: 'q1'}, {draw: {bars: {values: [1, 2, 2, 3, 3, 4, 5], x0: 1, width: 1.1, showValues: true}, color: 'blue', id: 'dg'}}, {draw: {label: [5, 9.4], text: 'the degrees', anchor: 'c', color: 'muted'}}] },
        { say: "The degrees add up to twenty. Each edge is counted twice, so there are ten edges.",
          t: 'The degrees add to $20$, so there are $20 \\div 2 = 10$ edges.',
          do: [{math: '1 + 2 + 2 + 3 + 3 + 4 + 5 = 20', id: 'a0'}, {math: '20 \\div 2 = 10 \\text{ edges}', id: 'a1'}, {box: 'a1'}], pause: 1.2 },
        { say: "Could a graph have degrees two, three, three, four and five? They add to seventeen, which is odd. So no. You can also see it has three odd vertices.",
          t: 'Degrees $2, 3, 3, 4, 5$ add to $17$, which is odd. Impossible.',
          do: [{text: 'Degrees $2, 3, 3, 4, 5$?', id: 'q2'}, {animate: {id: 'dg', to: {bars: {values: [2, 3, 3, 4, 5, 0, 0]}}, dur: 1.2}}, {math: '\\text{sum} = 17 \\text{, odd: impossible}', id: 'a2'}] },
        { say: "Your turn. Seven vertices each have degree four. How many edges are there? And could five vertices each have degree three?",
          do: [{animate: {id: 'dg', to: {bars: {values: [4, 4, 4, 4, 4, 4, 4]}}, dur: 1.2}}, {try: 'Pause the video and try: seven vertices, each of degree $4$: how many edges? Could five vertices each have degree $3$?', seconds: 25}] },
        { say: "Seven fours make twenty eight, so fourteen edges. Five threes make fifteen, which is odd, so no graph like that exists.",
          t: '$7 \\times 4 = 28$, so $14$ edges. $5 \\times 3 = 15$ is odd, so no.',
          do: [{answer: '$28 \\div 2 = 14$ edges. $5 \\times 3 = 15$ is odd, so no.'}], pause: 1.4 },
        { say: "Here's the usual slip. Adding the degrees and forgetting to halve. Eighteen is the sum of the degrees, not the number of edges.",
          do: [{text: 'The usual slip', tone: 'accent'}, {clear: 'figure'}, {draw: gD.v('ABCDEF')}, {draw: gD.e(D2E)}, {math: '\\text{edges} = 18', id: 'bad'}, {strike: 'bad'}, {math: '\\text{edges} = 18 \\div 2 = 9', id: 'good'}] },
        { say: "So the takeaway: the degrees add up to twice the number of edges, so the number of odd vertices is always even.",
          do: [{text: 'Sum of degrees $= 2 \\times$ edges, so there is always an even number of odd vertices.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 3: the words for routes and graphs ---------------- */
    { part: 'Walks, paths, cycles, trees and special graphs', k: [2], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "In everyday speech, route, path and loop all mean much the same. In graph theory, each word means something exact, and exam questions check that you use the right one.",
          do: [{title: 'Walks, paths and cycles'}, {draw: [{seg: [[1, 7], [3.5, 9], [6, 7.5], [8.5, 9]], color: 'pink', arrow: true}, {label: [5, 6.4], text: 'a route', anchor: 'c', color: 'muted'}, {poly: [[2.5, 2], [5, 4.5], [7.5, 2]], color: 'green'}, {label: [5, 1.2], text: 'a loop', anchor: 'c', color: 'muted'}]}] },
        { say: "Here's a graph to walk around.",
          do: [{clear: 'figure'}, {draw: gW.v('ABCDEF')}, {draw: gW.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA', 'BE'])}] },
        { say: "A walk is any route along edges, from vertex to vertex. Anything goes: you can repeat vertices and edges. A, B, E, B, C is a walk.",
          do: [{draw: gW.route('ABEBC', {id: 'w1'})}, {text: '**Walk**: any route along edges.', id: 'l1'}] },
        { say: "A trail is a walk that never uses the same edge twice. B, A, F, E, B, C is a trail. It visits B twice, but every edge only once.",
          do: [{fade: 'w1'}, {draw: gW.route('BAFEBC', {id: 'w2', color: 'orange'})}, {text: '**Trail**: no edge used twice.', id: 'l2'}] },
        { say: "A path is stricter still: no vertex is visited twice. A, B, C, D is a path.",
          do: [{fade: 'w2'}, {draw: gW.route('ABCD', {id: 'w3', color: 'blue'})}, {text: '**Path**: no vertex visited twice.', id: 'l3'}] },
        { say: "And a cycle is a closed route. It ends where it started, and no other vertex is visited twice. B, C, D, E, back to B, is a cycle.",
          do: [{fade: 'w3'}, {draw: gW.route('BCDEB', {id: 'w4', color: 'green'})}, {text: '**Cycle**: a closed path, back to the start.', id: 'l4'}], pause: 1.2 },
        { say: "A graph is connected if there's a path between every pair of vertices. This one is. Pick any two vertices, and you can get from one to the other.",
          do: [{fade: 'w4'}, {text: '**Connected**: a path joins every pair of vertices.', id: 'l5'}, {draw: gW.route('AFED', {id: 'w5', color: 'yellow'}), at: 3}, {highlight: 'vA', at: 3}, {highlight: 'vD', at: 3}] },
        { say: "Now remove the edges from F to A and from C to D. What's left is still connected, but it has no cycles at all. That's a tree.",
          do: [{clear: 'board'}, {title: 'Trees'}, {fade: 'w5'}, {fade: 'eFA'}, {fade: 'eCD'}, {draw: gW.e(['AB', 'BC', 'BE', 'DE', 'EF'], {color: 'green', id: undefined}), at: 3}, {text: 'A **tree** is a connected graph with no cycles.', id: 't1', tone: 'accent'}], pause: 1.2 },
        { say: "Six vertices, and five edges. Is that a coincidence? No. Start from one vertex, and add edges one at a time. Each edge has to bring in one new vertex. If it joined two vertices you already had, it would close a cycle.",
          do: [{text: 'Each edge brings in exactly one new vertex.', id: 't2'}, {math: '6 \\text{ vertices}, \\ 5 \\text{ edges}', id: 't2m'}, ...['vB', 'vA', 'vC', 'vE', 'vD', 'vF'].map((v, i) => ({highlight: v, at: 6 + 1.2 * i}))] },
        { say: "So a tree on n vertices always has n minus one edges.",
          t: 'A tree on $n$ vertices has $n - 1$ edges.',
          do: [{math: '\\text{tree on } n \\text{ vertices: } n - 1 \\text{ edges}', id: 't3'}, {box: 't3'}], pause: 1.2 },
        { say: "One more word. A simple graph has no loops, which are edges from a vertex back to itself, and never two edges joining the same pair of vertices.",
          do: [{text: '**Simple**: no loops, and at most one edge between any pair.', id: 't4'}, {draw: [{circle: [[9, 9.25], 0.9], color: 'pink', dashed: true}, {seg: [[9.3, 4], [7.55, 2.06], [5, 1.5]], color: 'pink', dashed: true}], at: 2}] },
        { say: "Now two special families. A complete graph joins every pair of vertices. With five vertices, it's called K five.",
          do: [{clear: 'all'}, {title: 'Complete graphs'}, {draw: gK.v('ABCDE', {label: undefined})}, {draw: gK.e(K5E)}] },
        { say: "So how many edges does K n have? Each vertex is joined to the other n minus one, so the degrees add up to n times n minus one. Every edge has two ends, so halve it.",
          t: 'In $K_n$ each degree is $n - 1$, so the degrees add to $n(n - 1)$. Halve it.',
          do: [{math: 'K_n: \\ \\tfrac12 n(n - 1) \\text{ edges}', id: 'kn'}, {box: 'kn'}], pause: 1.2 },
        { say: "For K five, that's a half times five times four, which is ten. Count them, and you'll find ten.",
          t: '$K_5$: $\\frac12 (5)(4) = 10$ edges.',
          do: [{math: 'K_5: \\ \\tfrac12 (5)(4) = 10', id: 'k5'}] },
        { say: "A bipartite graph splits its vertices into two sets, with edges only between the sets, never inside one.",
          do: [{clear: 'all'}, {title: 'Bipartite graphs'}, {draw: gB3.v('ABCXYZ')}, {text: '**Bipartite**: two sets, and edges only go between them.', id: 'bp'}] },
        { say: "If every vertex in one set joins every vertex in the other, it's the complete bipartite graph K m n. Here's K three three. Three times three, so nine edges.",
          t: 'Every vertex joined to every vertex of the other set: $K_{m,n}$, with $mn$ edges. $K_{3,3}$ has $9$.',
          do: [{draw: gB3.e(K33E)}, {math: 'K_{m,n}: \\ mn \\text{ edges}', id: 'kmn'}, {box: 'kmn'}], pause: 1.2 },
        { say: "So K eight has a half times eight times seven, twenty eight edges. And K four five has four times five, twenty.",
          t: '$K_8$: $\\frac12(8)(7) = 28$. $K_{4,5}$: $4 \\times 5 = 20$.',
          do: [{math: 'K_8: 28 \\qquad K_{4,5}: 20', id: 'ex'}] },
        { say: "Your turn. The complete graph K n has forty five edges. Find n.",
          t: 'Your turn: $K_n$ has $45$ edges. Find $n$.',
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $K_n$ has $45$ edges. Find $n$.', seconds: 25}] },
        { say: "A half n times n minus one is forty five, so n times n minus one is ninety. Ten times nine is ninety, so n is ten.",
          t: '$n(n - 1) = 90 = 10 \\times 9$, so $n = 10$.',
          do: [{answer: '$n(n - 1) = 90$, so $n = 10$.'}, {draw: {seg: K10, color: 'blue'}, at: 3}, {draw: {label: [5, 0.25], text: '$K_{10}$: $45$ edges', anchor: 'c', color: 'muted'}, at: 3}], pause: 1.4 },
        { say: "Here are the usual slips. Forgetting the half in K n. And calling a route a path when it repeats a vertex.",
          do: [{clear: 'board'}, {text: 'The usual slips', tone: 'accent'}, {math: 'K_8: \\ 8 \\times 7 = 56', id: 'b1'}, {strike: 'b1'}, {math: 'A, B, E, B, C \\text{ is a path}', id: 'b2'}, {strike: 'b2'}] },
        { say: "So the takeaway: a walk goes anywhere, a trail never repeats an edge, a path never repeats a vertex, and a cycle is a closed path. A tree is connected with no cycles.",
          do: [{text: 'Walk, trail, path, cycle: each stricter than the last. A tree: connected, no cycles.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 4: isomorphic graphs ---------------- */
    { part: 'Isomorphic graphs', k: [3], layout: 'split',
      figure: { view: [0, 12.3, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "Two people draw the same road network. One drawing is neat, and the other is a tangle. They look nothing alike. So how could you prove they show the same thing?",
          do: [{title: 'Isomorphic graphs'}, {draw: [{poly: [[1, 3], [5, 3], [5, 7], [1, 7]], color: 'green'}, {seg: [[7, 3], [11, 7], [11, 3], [7, 7], [7, 3]], color: 'pink'}, {label: [6, 5], text: '$=$ ?', anchor: 'c', color: 'muted'}]}] },
        { say: "Here's graph G, with five vertices and six edges.",
          do: [{clear: 'figure'}, {draw: gG.v('ABCDE')}, {draw: gG.e(GE)}, {draw: {label: [3, 0.6], text: '$G$', color: 'muted'}}] },
        { say: "And here's graph H. Also five vertices and six edges, but drawn as a tangle.",
          do: [{draw: gH.v('PQRST', {color: 'pink'})}, {draw: gH.e(HE)}, {draw: {label: [9.4, 0.6], text: '$H$', color: 'muted'}}] },
        { say: "Two graphs are isomorphic if you can match their vertices, one to one, so that every edge of one matches an edge of the other. Same structure, different drawing.",
          do: [{text: '**Isomorphic**: the vertices can be matched so that the edges match.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.2 },
        { say: "First, some quick checks. Isomorphic graphs must have the same number of vertices, the same number of edges, and the same degrees. Here, both have five vertices and six edges.",
          do: [{list: ['Same number of vertices', 'Same number of edges', 'Same degrees']}, {math: '5 = 5 \\text{ vertices}, \\quad 6 = 6 \\text{ edges}', id: 'cnt'}] },
        { say: "In G, A and C have degree three, and the rest have degree two. In H, P and T have degree three, and the rest two. So the degrees match too.",
          do: [{clear: 'board'}, {title: 'Find the matching'}, {table: [['$G$', '$A$', '$B$', '$C$', '$D$', '$E$'], ['degree', '3', '2', '3', '2', '2'], ['$H$', '$T$', '$Q$', '$P$', '$S$', '$R$'], ['degree', '3', '2', '3', '2', '2']]}] },
        { say: "Now the matching. Degrees must match, so A and C go to P and T in some order. Let's try A to T, and C to P.",
          do: [{math: 'A \\to T, \\quad C \\to P', id: 'm1'}] },
        { say: "B has degree two and is joined to both A and C. In H, the degree two vertex joined to both T and P is Q. So B goes to Q.",
          do: [{math: 'B \\to Q', id: 'm2'}] },
        { say: "D is joined to C, so it must go to P's other neighbour, S. And E goes to R, the one left.",
          do: [{math: 'D \\to S, \\quad E \\to R', id: 'm3'}] },
        { say: "Now check every edge. A B becomes T Q. B C becomes Q P. C D becomes P S. D E becomes S R. E A becomes R T. And A C becomes T P. All six are edges of H.",
          t: '$AB \\to TQ$, $BC \\to QP$, $CD \\to PS$, $DE \\to SR$, $EA \\to RT$, $AC \\to TP$: all edges of $H$.',
          do: [{math: 'AB, BC, CD, DE, EA, AC \\to TQ, QP, PS, SR, RT, TP', id: 'chk'}, {box: 'chk'}], pause: 1.2 },
        { say: "And here's the proof you can see. Slide each vertex of H into the place of its partner in G. The tangle unravels into exactly the same shape.",
          do: morph(IH, IH2, 'PQRST', HE, 2.5, 0.5) },
        { say: "But careful. Matching numbers of vertices, edges and degrees isn't enough on its own. Look at these two.",
          do: [{clear: 'all'}, {title: 'The checks are not enough'}, {draw: G(C6).v('ABCDEF', {label: undefined})}, {draw: G(C6).e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA'])}, {draw: G(TT).v('PQRSTU', {label: undefined, color: 'pink'})}, {draw: G(TT).e(['PQ', 'QR', 'RP', 'ST', 'TU', 'US'])}] },
        { say: "Both have six vertices and six edges, and every degree is two. But one is a single loop, and the other is two separate triangles. They can't be isomorphic.",
          do: [{text: 'Same counts and degrees, but one is connected and the other is not.', id: 'c6'}, {draw: [{label: [3, 1.8], text: 'one loop', anchor: 'c', color: 'muted'}, {label: [9, 0.7], text: 'two triangles', anchor: 'c', color: 'pink'}], at: 4}] },
        { say: "So the checks can only prove two graphs are different. To prove they're the same, you have to give the matching.",
          do: [{text: 'To show isomorphic, **give the matching**.', id: 'gm', tone: 'accent'}, {box: 'gm'}], pause: 1.2 },
        { say: "Your turn. Graph X has six vertices and eight edges, with degrees four, three, three, two, two, two. Graph Y has six vertices and eight edges too, with degrees three, three, three, three, two, two. Could they be isomorphic?",
          do: [{clear: 'figure'}, {draw: [{bars: {values: [4, 3, 3, 2, 2, 2], x0: 0.6, width: 0.8, showValues: true}, color: 'blue', id: 'bx'}, {bars: {values: [3, 3, 3, 3, 2, 2], x0: 6.9, width: 0.8, showValues: true}, color: 'green', id: 'by'}, {label: [2.6, 6.2], text: '$X$', anchor: 'c', color: 'blue'}, {label: [8.9, 6.2], text: '$Y$', anchor: 'c', color: 'green'}]},
            {try: 'Pause the video and try: $X$ has degrees $4, 3, 3, 2, 2, 2$; $Y$ has $3, 3, 3, 3, 2, 2$. Both have $6$ vertices and $8$ edges. Isomorphic?', seconds: 20}] },
        { say: "No. X has a vertex of degree four, and Y doesn't, so no matching can work.",
          do: [{answer: 'No: $X$ has a vertex of degree $4$ and $Y$ does not.'}, {draw: {rect: [[0.45, 0], 1.1, 4.9], color: 'pink', dashed: true}, at: 1.5}], pause: 1.4 },
        { say: "So here's the usual slip: saying two graphs are isomorphic just because the counts and degrees agree.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Same degrees, so isomorphic.', id: 'bad'}, {strike: 'bad'}] },
        { say: "The takeaway: different counts or degrees prove graphs are different. To prove they're isomorphic, match the vertices and check every edge.",
          do: [{text: 'Isomorphic: match the vertices so that every edge matches.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 5: matrices ---------------- */
    { part: 'Adjacency and distance matrices', k: [4], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "A computer can't look at a picture. So how does a route planner store a network? As a table of numbers, called a matrix.",
          do: [{title: 'Matrices for graphs'}, {draw: [{point: [1.5, 7.5], color: 'yellow', label: '$A$', anchor: 'w'}, {point: [4.5, 7.5], color: 'yellow', label: '$B$', anchor: 'e'}, {seg: [[1.5, 7.5], [4.5, 7.5]], color: 'white', label: '$7$', anchor: 'n'},
            {label: [5, 3.8], text: '$\\begin{array}{c|cc} & A & B \\\\ \\hline A & \\text{–} & 7 \\\\ B & 7 & \\text{–} \\end{array}$', anchor: 'c', color: 'white'}]}] },
        { say: "Here's a network with four vertices and five edges.",
          do: [{clear: 'figure'}, {draw: gM.v('ABCD')}, {draw: gM.w([['AB', 7], ['AD', 5], ['BC', 4], ['BD', 9], ['CD', 6]])}] },
        { say: "Ignore the weights for a moment. An adjacency matrix has a row and a column for each vertex. Put a one where two vertices are joined by an edge, and a zero where they're not.",
          do: [{text: '**Adjacency matrix**: $1$ if joined, $0$ if not.', id: 'def'}, {math: mat('ABCD', [[' ', ' ', ' ', ' '], [' ', ' ', ' ', ' '], [' ', ' ', ' ', ' '], [' ', ' ', ' ', ' ']]), id: 'am'}] },
        { say: "A is joined to B and to D, but not to C, and not to itself. So row A is zero, one, zero, one.",
          do: [{replace: 'am', math: mat('ABCD', [[0, 1, 0, 1], [' ', ' ', ' ', ' '], [' ', ' ', ' ', ' '], [' ', ' ', ' ', ' ']])}, {draw: gM.e(['AB', 'AD'], {color: 'green', id: undefined})}] },
        { say: "B is joined to A, C and D. So row B is one, zero, one, one.",
          do: [{replace: 'am', math: mat('ABCD', [[0, 1, 0, 1], [1, 0, 1, 1], [' ', ' ', ' ', ' '], [' ', ' ', ' ', ' ']])}] },
        { say: "C is joined to B and D. And D is joined to all three of the others.",
          do: [{replace: 'am', math: mat('ABCD', [[0, 1, 0, 1], [1, 0, 1, 1], [0, 1, 0, 1], [1, 1, 1, 0]])}] },
        { say: "Notice two things. The matrix is symmetric about its leading diagonal, because an edge from A to B is also an edge from B to A. And each row adds up to the degree of its vertex.",
          do: [{highlight: 'am'}, {text: 'Symmetric, and each row adds up to the degree.', id: 'sym'}], pause: 1.2 },
        { say: "A distance matrix holds the weights instead. Where there's no direct edge, write a dash.",
          do: [{clear: 'board'}, {title: 'Distance matrix'}, {math: mat('ABCD', [['-', 7, '-', 5], [7, '-', 4, 9], ['-', 4, '-', 6], [5, 9, 6, '-']]), id: 'dm'}, {box: 'dm'}], pause: 1.2 },
        { say: "So why a dash and not a zero? Because a zero would say the two places are no distance apart, which is the opposite of the truth.",
          do: [{text: 'No edge: a dash, never $0$.', id: 'dash', tone: 'accent'}, {math: 'd(A, C) = \\text{–}, \\ \\text{not } 0', id: 'dAC'}, {draw: {seg: [M.A, M.C], color: 'pink', dashed: true, id: 'nAC'}}] },
        { say: "For a digraph, read each row as from, and each column as to. Then the matrix needn't be symmetric, because a one-way arc appears only once.",
          do: [{fade: 'nAC'}, {text: 'Digraph: row = from, column = to.', id: 'dig', tone: 'muted'}, {draw: {vector: [M.A, [7.9, 8.92]], color: 'yellow', id: 'dAB'}}, {math: 'A \\to B \\text{ only: } \\ \\text{row } A, \\text{ column } B', id: 'dg2'}] },
        { say: "Exams also go the other way: draw the network from its matrix. Here's one for P, Q, R and S.",
          do: [{clear: 'all'}, {title: 'From a matrix'}, {math: mat('PQRS', [['-', 8, 3, '-'], [8, '-', 2, 6], [3, 2, '-', 10], ['-', 6, 10, '-']]), id: 'm2'}, {draw: gN.v('PQRS')}] },
        { say: "Row P says: eight to Q, three to R, and nothing to S.",
          do: [{draw: gN.w([['PQ', 8], ['PR', 3]])}] },
        { say: "Row Q adds two to R and six to S. And row R adds ten to S. Row S has nothing new, since the matrix is symmetric.",
          do: [{draw: gN.w([['QR', 2], ['QS', 6], ['RS', 10]])}] },
        { say: "Your turn. Use the network to find the shortest route from P to S.",
          do: [{try: 'Pause the video and try: find the shortest route from $P$ to $S$.', seconds: 25}] },
        { say: "P to Q to S is fourteen, and P to R to S is thirteen. But P to R to Q to S is three plus two plus six, which is eleven. The shortest route is eleven.",
          t: '$PQS = 14$, $PRS = 13$, $PRQS = 3 + 2 + 6 = 11$. Shortest: $11$.',
          do: [{draw: gN.route('PRQS', {color: 'green'})}, {answer: '$P \\to R \\to Q \\to S$: $3 + 2 + 6 = 11$'}], pause: 1.4 },
        { say: "Here's the usual slip: writing a zero in a distance matrix where there's no edge.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'd(P, S) = 0', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: a row and a column for each vertex. Ones and zeros for an adjacency matrix, weights and dashes for a distance matrix.",
          do: [{text: 'Adjacency matrix: $1$ or $0$. Distance matrix: the weight, or a dash.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 6: Hamiltonian cycles ---------------- */
    { part: 'Hamiltonian cycles', k: [5], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "In the eighteen fifties, the Irish mathematician William Rowan Hamilton invented a puzzle. Travel along the edges of a dodecahedron, visiting every corner exactly once, and get back to where you started.",
          do: [{title: 'Hamiltonian cycles'}, {draw: DOD}] },
        { say: "Here's a smaller version of the same question. Can we visit every vertex of this graph exactly once, and come back to the start?",
          do: [{clear: 'figure'}, {draw: gH6.v('ABCDEF')}, {draw: gH6.e(['AB', 'BC', 'CD', 'DE', 'EA', 'AF', 'CF', 'DF'])}] },
        { say: "A route like that is a Hamiltonian cycle. It visits every vertex exactly once, and returns to the start.",
          do: [{text: 'A **Hamiltonian cycle** visits every vertex exactly once and returns to the start.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.2 },
        { say: "Notice the difference from the bridges of Koenigsberg. Euler's question was about edges. Hamilton's is about vertices. You may skip edges, but never a vertex.",
          do: [{text: 'Every vertex once. Edges may be skipped.', id: 'n1'}, ...['vA', 'vB', 'vC', 'vD', 'vE', 'vF'].map((v, i) => ({highlight: v, at: 4.5 + 0.5 * i}))] },
        { say: "So let's look. The outside loop, A, B, C, D, E and back to A, is a cycle. But it misses F completely. So it's not Hamiltonian.",
          do: [{draw: G(H6).route('ABCDEA', {id: 'c1'})}, {draw: {point: H6.F, color: 'pink', id: 'pF'}}, {highlight: 'pF'}, {math: 'ABCDEA \\text{ misses } F', id: 'm1'}] },
        { say: "We have to work F in. F is joined to A, C and D. So go A, B, C, then into F, out to D, then on to E, and back to A.",
          do: [{fade: 'c1'}, {draw: G(H6).route('ABCFDEA', {id: 'c2', color: 'green'})}] },
        { say: "Every vertex exactly once, and back to the start. That's a Hamiltonian cycle.",
          do: [{math: 'A \\, B \\, C \\, F \\, D \\, E \\, A', id: 'hc'}, {box: 'hc'}], pause: 1.4 },
        { say: "Not every graph has one. Here's K two three, the complete bipartite graph with two vertices on the left and three on the right.",
          do: [{clear: 'all'}, {title: 'When there is none'}, {draw: gK23.v('ABXYZ')}, {draw: gK23.e(['AX', 'AY', 'AZ', 'BX', 'BY', 'BZ'])}] },
        { say: "So why can't it have a Hamiltonian cycle? Every edge goes from one side to the other. So any cycle has to alternate: left, right, left, right. That means it uses the same number of vertices from each side.",
          do: [{text: 'A cycle alternates sides, so it uses equally many vertices from each side.', id: 'w1'}, {draw: gK23.route('AXBYA', {color: 'pink', id: 'alt'}), at: 5}] },
        { say: "But there are two on the left and three on the right. A cycle through all five would need equal numbers. So none exists.",
          do: [{math: '2 \\ne 3 \\Rightarrow \\text{no Hamiltonian cycle}', id: 'w2'}, {box: 'w2'}], pause: 1.2 },
        { say: "And a quicker warning sign: a vertex of degree one can never be on any cycle. A cycle has to arrive and leave by different edges.",
          do: [{fade: 'alt'}, {text: 'A vertex of degree $1$ is on no cycle.', id: 'w3', tone: 'muted'}, {draw: [{seg: [[5.2, 9.7], K23.X], color: 'pink'}, {point: [5.2, 9.7], color: 'pink', label: 'degree $1$', anchor: 'w'}]}] },
        { say: "Your turn. Find a Hamiltonian cycle in this graph.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: gY6.v('PQRSTU')}, {draw: gY6.e(['PQ', 'QR', 'RS', 'ST', 'TP', 'PU', 'QU', 'SU'])}, {try: 'Pause the video and try: find a Hamiltonian cycle.', seconds: 30}] },
        { say: "The outside loop misses U. So go in to U and out again: P, U, Q, R, S, T, and back to P.",
          do: [{draw: gY6.route('PUQRSTP', {color: 'green'})}, {answer: '$P \\, U \\, Q \\, R \\, S \\, T \\, P$'}], pause: 1.4 },
        { say: "Here's the usual slip: writing the route without returning to the start. That's not a cycle.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'P \\, U \\, Q \\, R \\, S \\, T', id: 'bad', note: 'not closed'}, {strike: 'bad'}] },
        { say: "So the takeaway: a Hamiltonian cycle goes through every vertex exactly once, and finishes where it started.",
          do: [{text: 'Every vertex exactly once, then back to the start.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 7: planarity ---------------- */
    { part: 'Planar graphs and the planarity algorithm', k: [6], layout: 'split',
      figure: { view: [-0.3, 10.3, -0.3, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "On a circuit board, wires can't cross, or they'd short circuit. So which networks can be drawn flat, with no edges crossing?",
          do: [{title: 'Planar graphs'}, {draw: [{seg: [[1, 2], [9, 8]], color: 'blue'}, {seg: [[1, 8], [9, 2]], color: 'green'}, {point: [5, 5], color: 'pink', label: 'short circuit', anchor: 'n'}]}] },
        { say: "Here's K four, drawn as a square with both diagonals. The diagonals cross in the middle.",
          do: [{clear: 'figure'}, {draw: gQ.v('ABCD')}, {draw: gQ.e(['AB', 'BC', 'CD', 'DA', 'AC', 'BD'])}] },
        { say: "But that crossing isn't forced. Take the diagonal from B to D and route it round the outside instead. Now nothing crosses.",
          do: [{fade: 'eBD'}, {draw: outside(Q4, 'BD', 4.85, 1)}] },
        { say: "A graph is planar if it can be drawn with no edges crossing. So K four is planar, even though the first drawing had a crossing.",
          do: [{text: 'A **planar** graph can be drawn with no edges crossing.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.2 },
        { say: "For bigger graphs, trial and error is hopeless. So here's an algorithm. It starts from a Hamiltonian cycle.",
          do: [{clear: 'all'}, {title: 'The planarity algorithm'}, {draw: gX.v('ABCDEF')}, {draw: gX.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA'], {color: 'muted'})}, {list: ['Draw a Hamiltonian cycle as a polygon.', 'List the other edges. Put the first one inside.', 'An edge that crosses an inside edge goes outside, and the other way round.', 'If an edge must be both, the graph is not planar.']}] },
        { say: "So why does that work? In any flat drawing, the Hamiltonian cycle is a closed loop, and every other edge lies either inside it or outside it.",
          do: [{draw: [{label: [3.6, 4.2], text: 'inside', anchor: 'c', color: 'green'}, {label: [9.4, 9.6], text: 'outside', anchor: 'c', color: 'pink'}], at: 3}, {draw: gX.e(['AD'], {color: 'green', id: 'iAD'}), at: 5}, {draw: outside(HX, 'BF', 4.2, -1, {id: 'oBF0'}), at: 6}] },
        { say: "And two edges on the same side whose ends alternate round the loop must cross. So edges that cross have to go on opposite sides. If no choice of sides works, no flat drawing exists.",
          do: [{fade: 'oBF0'}, {draw: gX.e(['BE'], {color: 'pink', id: 'iBE'})}, {highlight: 'iAD', at: 1}, {highlight: 'iBE', at: 1}, {text: 'Same side, ends alternating round the polygon: they cross.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "Let's try it. The Hamiltonian cycle is A, B, C, D, E, F. The other edges are A C, A D, B F, C E and D F.",
          t: 'Hamiltonian cycle $ABCDEFA$; other edges $AC$, $AD$, $BF$, $CE$, $DF$.',
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Cycle $ABCDEFA$. Other edges: $AC, AD, BF, CE, DF$.', id: 'q'}, {draw: gX.v('ABCDEF')}, {draw: gX.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA'], {color: 'muted'})}] },
        { say: "Put the first edge, A C, inside.",
          do: [{draw: gX.e(['AC'], {color: 'green'})}, {math: 'AC: \\text{ inside}', id: 's1'}] },
        { say: "A D shares the vertex A with A C, so they can't cross. A D goes inside too.",
          do: [{draw: gX.e(['AD'], {color: 'green'})}, {math: 'AD: \\text{ inside}', id: 's2'}] },
        { say: "B F crosses A C, because B lies between A and C round the polygon, and F doesn't. So B F goes outside.",
          do: [{draw: outside(HX, 'BF', 4.2, -1)}, {math: 'BF \\text{ crosses } AC: \\text{ outside}', id: 's3'}] },
        { say: "C E crosses A D, which is inside, so C E goes outside. Does it clash with B F out there? No. Their ends don't alternate.",
          do: [{draw: outside(HX, 'CE', 4.2, 1)}, {math: 'CE \\text{ crosses } AD: \\text{ outside}', id: 's4'}] },
        { say: "Finally, D F crosses C E, which is outside, so D F goes inside. And inside, it doesn't cross A C or A D. Every edge has a side, so the graph is planar.",
          do: [{draw: gX.e(['DF'], {color: 'green'})}, {math: 'DF \\text{ crosses } CE: \\text{ inside. Planar}', id: 's5'}, {box: 's5'}], pause: 1.4 },
        { say: "Now a famous one: K three three, sometimes called the three utilities graph. Its Hamiltonian cycle is the hexagon, and the other edges are A D, B E and C F.",
          do: [{clear: 'all'}, {title: 'Not planar'}, {draw: gX.v('ABCDEF')}, {draw: gX.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA'], {color: 'muted'})}, {draw: gX.e(['AD'], {color: 'green'})}, {math: 'AD: \\text{ inside}', id: 'n1'}] },
        { say: "B E crosses A D, so it goes outside.",
          do: [{draw: outside(HX, 'BE', 4.1, -1)}, {math: 'BE: \\text{ outside}', id: 'n2'}] },
        { say: "C F crosses A D, so it must go outside. But out there it crosses B E, so it must go inside. It can't be both. So K three three is not planar.",
          do: [{draw: outside(HX, 'CF', 4.75, -1, {color: 'orange'})}, {math: 'CF: \\text{ outside and inside! Not planar}', id: 'n3'}, {box: 'n3'}], pause: 1.4 },
        { say: "Your turn. A graph has the Hamiltonian cycle A, B, C, D, E, and the other edges A C, A D, B D and B E. Use the planarity algorithm to decide whether it's planar.",
          t: 'Your turn: cycle $ABCDEA$, other edges $AC$, $AD$, $BD$, $BE$. Planar?',
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: G(ring('ABCDE', 3.1)).v('ABCDE')}, {draw: G(ring('ABCDE', 3.1)).e(['AB', 'BC', 'CD', 'DE', 'EA'], {color: 'muted'})}, {draw: G(ring('ABCDE', 3.1)).e(['AC', 'AD', 'BD', 'BE'])}, {try: 'Pause the video and try: cycle $ABCDEA$, other edges $AC, AD, BD, BE$. Is it planar?', seconds: 40}] },
        { say: "A C inside. A D shares A, so inside. B D crosses A C, so outside. B E crosses A C and A D, so outside, and it shares B with B D, so no clash. Planar.",
          t: '$AC$ in, $AD$ in, $BD$ out, $BE$ out: no clash, so planar.',
          do: [{answer: '$AC$ in, $AD$ in, $BD$ out, $BE$ out. Planar.'}, {fade: 'eBD'}, {fade: 'eBE'}, {draw: G(ring('ABCDE', 3.1)).e(['AC', 'AD'], {color: 'green', id: undefined})}, {draw: [outside(ring('ABCDE', 3.1), 'BD', 4.2, 1), outside(ring('ABCDE', 3.1), 'BE', 4.2, -1)]}], pause: 1.4 },
        { say: "Here's the usual slip. Putting an edge outside, and forgetting to check it against the edges already outside.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'CF \\text{ crosses } AD \\Rightarrow \\text{outside, done}', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: gX.v('ABCDEF')}, {draw: gX.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA'], {color: 'muted'})},
            {draw: gX.e(['AD'], {color: 'green'})}, {draw: [outside(HX, 'BE', 4.1, -1), outside(HX, 'CF', 4.75, -1, {color: 'orange'})]}, {highlight: 'oCF'}, {highlight: 'oBE'}] },
        { say: "So the takeaway: draw a Hamiltonian cycle, then give every other edge a side, so that edges that cross are on opposite sides. If one can't have a side, the graph isn't planar.",
          do: [{text: 'Crossing edges go on opposite sides. If an edge fits neither side, not planar.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
