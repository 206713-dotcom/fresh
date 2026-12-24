/* Elements lecture: Route inspection (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-route",
 "viz": [
  "net",
  {
   "n": [
    [
     0.05,
     0.5,
     "A"
    ],
    [
     0.35,
     0.1,
     "B"
    ],
    [
     0.35,
     0.9,
     "C"
    ],
    [
     0.7,
     0.5,
     "D"
    ],
    [
     1,
     0.9,
     "E"
    ]
   ],
   "e": [
    [
     0,
     1,
     4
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
     7
    ],
    [
     2,
     3,
     5
    ],
    [
     2,
     4,
     8
    ],
    [
     3,
     4,
     2
    ]
   ],
   "hl": [
    3
   ]
  }
 ],
 "hook": "So today, we're going to plan a route that travels along every single road in a network. Think of a postman, a gritter lorry, or someone painting the lines on every street. And by the end, you'll be able to find the shortest such route, even when some roads have to be travelled twice. It's often called the Chinese postman problem, because the mathematician Kwan Mei-Ko published it in China in 1962. And it grows straight out of Euler's bridges.",
 "ideas": [
  "So when can you travel every edge exactly once and get back to where you started? Here's Euler's answer. It works exactly when every vertex has even degree. Why? Every time you arrive at a vertex, you have to leave it again, so the edges there come in pairs. A graph like that is called Eulerian, and no edge needs repeating at all.",
  "What if exactly two vertices are odd? Then the graph is semi-Eulerian. You can still use every edge exactly once, but you can't end where you began. You have to start at one of the odd vertices and finish at the other. That feels pretty reasonable: those two are the only places where the pairs of edges don't match up.",
  "Now the route inspection algorithm, for when you must return to the start. List the odd vertices. Each one needs an extra visit, so you pair them up, and repeat the shortest route between each pair. With four odd vertices there are exactly three ways to pair them. Write down all three, find the total for each, and choose the smallest. Show all three in the exam, because that's where the marks are.",
  "And the length of the route? It's the total weight of every edge in the network, plus the repeated routes you just chose. Have a look at the network: the highlighted arc is one that gets travelled twice. So the answer is always more than or equal to the total of the edges, and equal only for an Eulerian graph.",
  "But here's a twist examiners love. What if the route can start and finish at different vertices? Then two of the odd vertices can be the start and the finish, and they don't need pairing. So with four odd vertices, you only repeat one route. Choose the shortest route between any two odd vertices to repeat, and start and finish at the other two."
 ],
 "examples": [
  {
   "q": "A network has odd vertices $A, B, C, D$, with shortest distances $AB = 7$, $CD = 5$, $AC = 4$, $BD = 6$, $AD = 9$, $BC = 8$. Which pairing should be repeated?",
   "steps": [
    "AB + CD = 12",
    "AC + BD = 10",
    "AD + BC = 17",
    "\\text{Repeat } AC \\text{ and } BD \\text{: an extra } 10"
   ],
   "a": "AC + BD = 10"
  },
  {
   "q": "The roads in a network total $86$ km, and the best pairing of the odd vertices adds $10$ km. Find the length of the shortest inspection route.",
   "steps": [
    "86 + 10",
    "= 96 \\text{ km}"
   ],
   "a": "96\\text{ km}"
  },
  {
   "q": "A graph has exactly two odd vertices, $P$ and $Q$. Where must a route that uses every edge exactly once start and finish?",
   "steps": [
    "\\text{The graph is semi-Eulerian}",
    "\\text{Start at } P \\text{ and finish at } Q \\text{, or the other way round}"
   ],
   "a": "P \\text{ and } Q"
  },
  {
   "q": "In the network with odd vertices $A, B, C, D$ and shortest distances $AB = 7$, $CD = 5$, $AC = 4$, $BD = 6$, $AD = 9$, $BC = 8$, the edges total $86$. The route may now start and finish at different vertices. Find the shortest route length and where it starts and finishes.",
   "steps": [
    "\\text{Repeat only one route: the shortest is } AC = 4",
    "\\text{Start and finish at the other two odd vertices, } B \\text{ and } D",
    "86 + 4 = 90"
   ],
   "a": "90,\\ \\text{from } B \\text{ to } D",
   "say": [
    "Only one route needs repeating now, so pick the shortest of all six: A C, which is four.",
    "The other two odd vertices, B and D, become the start and the finish.",
    "So the length is eighty six plus four, which is ninety."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each, in specification order (js/vx/build.js plays them). */
(function () {
  /* a graph drawn from vertex positions P; vertex labels sit outside the drawing, away from its centre */
  const OCT = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
  const G = P => {
    const ks = Object.keys(P), cx = ks.reduce((a, k) => a + P[k][0], 0) / ks.length, cy = ks.reduce((a, k) => a + P[k][1], 0) / ks.length;
    const side = n => { const dx = P[n][0] - cx, dy = P[n][1] - cy; return Math.hypot(dx, dy) < 1.5 ? {} : {anchor: OCT[(Math.round(Math.atan2(dy, dx) / (Math.PI / 4)) + 8) % 8]}; };
    return {
      v: (names, o) => [...names].map(n => Object.assign({point: P[n], label: '$' + n + '$', color: 'yellow', id: 'v' + n}, side(n), o || {})),
      e: (list, o) => list.map(ab => Object.assign({seg: [P[ab[0]], P[ab[1]]], color: 'white', id: 'e' + ab}, o || {})),
      w: (list, o) => list.map(([ab, wt]) => Object.assign({seg: [P[ab[0]], P[ab[1]]], color: 'white', id: 'e' + ab, label: '$' + wt + '$'}, o || {})),
      /* a repeated edge: a dashed copy bowed out beside the original */
      again: (ab, off) => Object.assign(bend(P[ab[0]], P[ab[1]], off || 0.45), {color: 'pink', dashed: true, id: 'r' + ab}),
      route: (s, o) => Object.assign({seg: [...s].map(c => P[c]), color: 'green'}, o || {}),
      dot: (n, c) => ({point: P[n], color: c || 'pink', id: 'o' + n})
    };
  };
  /* a curved edge from p to q, bowed sideways by off (for a second bridge or a repeated road) */
  const bend = (p, q, off) => { const m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], L = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [-(q[1] - p[1]) / L, (q[0] - p[0]) / L];
    const c = [m[0] + n[0] * off * 2, m[1] + n[1] * off * 2], pts = [];
    for (let k = 0; k <= 16; k++) { const t = k / 16; pts.push([(1 - t) * (1 - t) * p[0] + 2 * t * (1 - t) * c[0] + t * t * q[0], (1 - t) * (1 - t) * p[1] + 2 * t * (1 - t) * c[1] + t * t * q[1]]); }
    return {seg: pts}; };
  /* Koenigsberg: A the island, B the north bank, C the south bank, D the land to the east */
  const K = {A: [3.4, 5], B: [5, 9], C: [5, 1], D: [8.6, 5]}, gK = G(K);
  const bridges = [bend(K.A, K.B, 0.5), bend(K.A, K.B, -0.5), bend(K.A, K.C, 0.5), bend(K.A, K.C, -0.5), {seg: [K.B, K.D]}, {seg: [K.C, K.D]}, {seg: [K.A, K.D]}].map(b => Object.assign(b, {color: 'white'}));
  /* Part 1: hexagon with a triangle inside, every degree even */
  const H = {}; 'ABCDEF'.split('').forEach((n, i) => { const a = Math.PI / 2 + i * Math.PI / 3; H[n] = [5 + 3.8 * Math.cos(a), 5 + 3.8 * Math.sin(a)]; }); const gH = G(H);
  const K4 = {A: [1.5, 8.5], B: [8.5, 8.5], C: [8.5, 1.5], D: [1.5, 1.5]};
  /* Part 2: the house */
  const Ho = {A: [2, 1.2], B: [8, 1.2], C: [8, 6], D: [5, 9.3], E: [2, 6]}, gHo = G(Ho);
  const K23 = {X: [2.5, 7], Y: [2.5, 3], P: [8, 8.5], Q: [8, 5], R: [8, 1.5]};
  /* Part 3: two odd vertices */
  const N1 = {A: [1, 8], B: [6, 9.3], C: [9.3, 6], D: [8, 1.3], E: [2.3, 1.8]}, g1 = G(N1);
  const N1E = [['AB', 6], ['BC', 5], ['CD', 7], ['DE', 4], ['EA', 8], ['BE', 15]];
  const T1 = {P: [1, 8.5], Q: [8, 9], R: [9.2, 2], S: [1.5, 1.5]}, gT1 = G(T1);
  /* Parts 4 and 5: four odd vertices */
  const N2 = {A: [1, 7.5], B: [5, 9.3], C: [9, 7.5], D: [8, 1.3], E: [2, 1.3], F: [5, 4.8]}, g2 = G(N2);
  const N2E = [['AB', 4], ['BC', 6], ['CD', 5], ['DE', 7], ['EA', 3], ['AF', 5], ['BF', 3], ['CF', 4], ['DF', 6]];
  const T3 = {P: [1.2, 8.5], Q: [8.8, 8.5], R: [8.8, 1.5], S: [1.2, 1.5], T: [5.5, 5]}, gT3 = G(T3);
  const T3E = [['PQ', 9], ['QR', 7], ['RS', 8], ['SP', 5], ['PT', 4], ['QT', 6], ['RT', 3]];

  const pairs = rows => '\\begin{array}{l|c|c} \\text{pairing} & \\text{shortest paths} & \\text{total} \\\\ \\hline ' + rows.join(' \\\\ ') + ' \\end{array}';

  EL.lec.specs['d1-route'].video = { asks: 2, scenes: [
    /* ---------------- Part 1: Eulerian graphs ---------------- */
    { part: 'Eulerian graphs', k: [0], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "So today, we're going to plan routes that travel along every single road in a network, like a postman, a gritter lorry, or a road inspector. And by the end, you'll be able to tell when every edge can be used exactly once, and find the shortest route when some roads have to be travelled twice.",
          do: [{title: 'Eulerian graphs'}, {draw: gH.v('ABCDEF', {label: undefined})}, {draw: gH.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA', 'AC', 'CE', 'EA'], {color: 'muted'})}, {draw: gH.route('ABCDEFACEA', {color: 'green'}), at: 6}] },
        { say: "It all starts with a puzzle. In the seventeen hundreds, the city of Koenigsberg had seven bridges joining an island and the land around it. Could you take a walk that crosses every bridge exactly once, and get back home?",
          do: [{clear: 'figure'}, {draw: gK.v('ABCD')}, {draw: bridges}] },
        { say: "Leonhard Euler saw that the shape of the land doesn't matter. Only which pieces each bridge joins. So each piece of land becomes a vertex, and each bridge becomes an edge.",
          do: [{text: 'Land: a vertex. Bridge: an edge.', id: 'm'}, ...['vA', 'vB', 'vC', 'vD'].map((v, i) => ({highlight: v, at: 6 + 0.5 * i}))] },
        { say: "Now think about passing through a vertex in the middle of your walk. You arrive along one edge, and you leave along another. So each visit uses up two edges.",
          do: [{text: 'Each visit: one edge in, one edge out.', id: 'i1'}, {draw: {vector: [K.B, [K.D[0] - 0.35, K.D[1] + 0.45]], color: 'green', id: 'vin', label: 'in', anchor: 'ne'}, at: 4}, {draw: {vector: [K.D, [K.C[0] + 0.35, K.C[1] + 0.45]], color: 'yellow', id: 'vout', label: 'out', anchor: 'se'}, at: 6}] },
        { say: "And if the walk ends where it started, even the start vertex has its edges used in pairs: the first edge out matches the last edge back in. So every vertex needs an even degree.",
          do: [{text: 'A closed walk uses the edges at every vertex in pairs, so every degree is **even**.', id: 'i2', tone: 'accent'}, {box: 'i2'}], pause: 1.2 },
        { say: "In Koenigsberg, the island has five bridges, and the other three pieces have three each. Every degree is odd. So the walk is impossible.",
          do: [{fade: 'vin'}, {fade: 'vout'}, {table: [['Land', '$A$', '$B$', '$C$', '$D$'], ['Bridges', '5', '3', '3', '3']]}, ...['vA', 'vB', 'vC', 'vD'].map((v, i) => ({highlight: v, at: 2 + 1.2 * i}))] },
        { say: "So a graph is Eulerian if there's a closed route that uses every edge exactly once. A connected graph is Eulerian exactly when every vertex has even degree.",
          do: [{clear: 'board'}, {title: 'Eulerian'}, {text: '**Eulerian**: a closed route through every edge exactly once.', id: 'def'}, {math: '\\text{every degree even} \\iff \\text{Eulerian}', id: 'thm', note: 'connected graphs'}, {box: 'thm'}], pause: 1.4 },
        { say: "And it works the other way too. If every degree is even, then whenever you walk into a vertex there's always an unused edge to walk out on. The only place you can get stuck is back at the start.",
          do: [{text: 'All degrees even: you can only get stuck back at the start.', id: 'conv', tone: 'muted'}, {clear: 'figure'},
            {draw: [{seg: [[2, 8], [5, 5], [8, 2]], color: 'muted'}, {seg: [[2, 2], [5, 5], [8, 8]], color: 'muted'}, {point: [5, 5], color: 'yellow', label: 'degree $4$', anchor: 'e'}]},
            {draw: {vector: [[2, 8], [4.7, 5.3]], color: 'green'}, at: 3}, {draw: {vector: [[5.3, 5.3], [8, 8]], color: 'green'}, at: 4}, {draw: {vector: [[2, 2], [4.7, 4.7]], color: 'yellow'}, at: 5.5}, {draw: {vector: [[5.3, 4.7], [8, 2]], color: 'yellow'}, at: 6.5}] },
        { say: "Here's a graph where every vertex has degree two or four. So it must be Eulerian. Let's find the route.",
          do: [{clear: 'figure'}, {draw: gH.v('ABCDEF')}, {draw: gH.e(['AB', 'BC', 'CD', 'DE', 'EF', 'FA', 'AC', 'CE', 'EA'])}] },
        { say: "Start at A. Go round the outside: A, B, C, D, E, F, and back to A. Then take the inside triangle: A, C, E, and back to A.",
          do: [{draw: gH.route('ABCDEFACEA', {id: 'rt'})}, {math: 'A\\,B\\,C\\,D\\,E\\,F\\,A\\,C\\,E\\,A', id: 'r'}] },
        { say: "Nine edges, each used exactly once, and we finish where we began.",
          do: [{box: 'r'}], pause: 1.2 },
        { say: "Your turn. Which of the complete graphs K four, K five and K six are Eulerian?",
          t: 'Your turn: which of $K_4$, $K_5$, $K_6$ are Eulerian?',
          do: [{clear: 'all'}, {title: 'Your turn'}, {try: 'Pause the video and try: which of $K_4$, $K_5$ and $K_6$ are Eulerian?', seconds: 25}] },
        { say: "In K n, every vertex joins the other n minus one. So the degrees are three, four and five. Only K five has even degrees, so only K five is Eulerian.",
          t: 'In $K_n$ every degree is $n - 1$: $3$, $4$, $5$. Only $K_5$ is Eulerian.',
          do: [{draw: G(K4).v('ABCD', {label: undefined})}, {draw: G(K4).e(['AB', 'BC', 'CD', 'DA', 'AC', 'BD'], {color: 'muted'})}, {answer: 'Only $K_5$: its degrees are all $4$.'}], pause: 1.4 },
        { say: "Here's the usual slip: looking at the number of edges instead of the degrees. An even number of edges tells you nothing.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'It has an even number of edges, so it is Eulerian.', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: a connected graph has a closed route through every edge exactly once when every degree is even.",
          do: [{text: 'Every degree even: Eulerian. A closed route uses every edge once.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 2: semi-Eulerian graphs ---------------- */
    { part: 'Semi-Eulerian graphs', k: [1], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "Here's a puzzle children have drawn for generations. Can you draw this house without lifting your pen, and without going over any line twice?",
          do: [{title: 'Semi-Eulerian graphs'}, {draw: gHo.v('ABCDE')}, {draw: gHo.e(['AB', 'BC', 'CD', 'DE', 'EA', 'CE', 'AC', 'BE'])}] },
        { say: "Count the degrees. A and B have three. C and E have four. D has two. So exactly two vertices are odd.",
          do: [{table: [['Vertex', '$A$', '$B$', '$C$', '$D$', '$E$'], ['Degree', '3', '3', '4', '2', '4']]}, {draw: [gHo.dot('A'), gHo.dot('B')]}] },
        { say: "So there's no closed route. But what if the route starts at one odd vertex and finishes at the other? Then the start has one extra edge, the first one out. And the finish has one extra edge, the last one in. That's exactly what being odd means.",
          do: [{text: 'Start: one edge out, unpaired. Finish: one edge in, unpaired.', id: 'w'}, {highlight: 'oA', at: 5}, {draw: {vector: [Ho.A, [2, 4.2]], color: 'green', id: 'fo', label: 'first out', anchor: 'w'}, at: 7}, {highlight: 'oB', at: 10}, {draw: {vector: [[8, 4.2], Ho.B], color: 'green', id: 'li', label: 'last in', anchor: 'e'}, at: 11}] },
        { say: "So a graph with exactly two odd vertices is semi-Eulerian. There's a route through every edge exactly once, but it must start at one odd vertex and finish at the other.",
          do: [{text: '**Semi-Eulerian**: exactly two odd vertices. Start at one, finish at the other.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.4 },
        { say: "Let's draw the house that way. Start at A: up to E, up to D, down to C, across to E, down to B, up to C, across to A, and finally along to B.",
          do: [{fade: 'fo'}, {fade: 'li'}, {draw: gHo.route('AEDCEBCAB', {id: 'rt'})}, {math: 'A\\,E\\,D\\,C\\,E\\,B\\,C\\,A\\,B', id: 'r'}, {box: 'r'}], pause: 1.2 },
        { say: "Eight lines, each drawn once, starting at A and finishing at B.",
          do: [{fade: 'rt'}] },
        { say: "Now watch what happens if we start at C instead. C, D, E, C, A, E, B, A. And now we're stuck at A, with the line from B to C never drawn.",
          do: [{draw: Object.assign(gHo.route('CDECAEBA'), {color: 'pink', id: 'bad1'})}, {draw: {seg: [Ho.B, Ho.C], color: 'orange', dashed: true, id: 'left'}, at: 4}] },
        { say: "However you try, starting at an even vertex fails. The odd vertices are the only places a route can begin and end.",
          do: [{fade: 'bad1'}, {fade: 'left'}, {text: 'Start and finish at the two odd vertices.', id: 'sf', tone: 'accent'}, {highlight: 'oA', at: 4}, {highlight: 'oB', at: 4}] },
        { say: "So here's the whole picture, by counting the odd vertices.",
          do: [{clear: 'board'}, {title: 'Count the odd vertices'}, {table: [['Odd vertices', 'The graph is', 'Route through every edge once'], ['$0$', 'Eulerian', 'closed: back to the start'], ['$2$', 'semi-Eulerian', 'from one odd vertex to the other'], ['$4$ or more', 'neither', 'impossible']]}] },
        { say: "And remember, the number of odd vertices is always even. So you'll never see one or three.",
          do: [{math: '\\text{odd vertices: } 0, 2, 4, \\dots \\quad \\text{never } 1 \\text{ or } 3', id: 'ev', note: 'always an even number'}] },
        { say: "Your turn. Is K two three Eulerian, semi-Eulerian, or neither? If you can trace every edge once, where must you start?",
          t: 'Your turn: is $K_{2,3}$ Eulerian, semi-Eulerian or neither?',
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: G(K23).v('XYPQR')}, {draw: G(K23).e(['XP', 'XQ', 'XR', 'YP', 'YQ', 'YR'])}, {try: 'Pause the video and try: is $K_{2,3}$ Eulerian, semi-Eulerian or neither? Where must a route start?', seconds: 25}] },
        { say: "X and Y have degree three, and P, Q and R have degree two. Exactly two odd vertices, so it's semi-Eulerian. Start at X and finish at Y, or the other way round.",
          t: '$X$ and $Y$ have degree $3$; $P$, $Q$, $R$ have degree $2$. Semi-Eulerian: from $X$ to $Y$.',
          do: [{draw: G(K23).route('XPYQXRY')}, {answer: 'Semi-Eulerian: e.g. $X\\,P\\,Y\\,Q\\,X\\,R\\,Y$'}], pause: 1.4 },
        { say: "Here's the usual slip: starting the route at an even vertex. In a semi-Eulerian graph, that always leaves you stuck.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Start the house at $C$.', id: 'bad'}, {strike: 'bad'}, {highlight: 'vX'}, {highlight: 'vY'}] },
        { say: "So the takeaway: exactly two odd vertices means semi-Eulerian. Start at one of them, and finish at the other.",
          do: [{text: 'Two odd vertices: start at one, finish at the other.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 3: route inspection with two odd vertices ---------------- */
    { part: 'Route inspection', k: [2, 3], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "A gritter has to drive along every road in a village and come back to its depot. If the network isn't Eulerian, some roads must be driven twice. Which ones, to keep the total as short as possible?",
          do: [{title: 'Route inspection'}, {draw: g1.v('ABCDE')}, {draw: g1.e(['AB', 'BC', 'CD', 'DE', 'EA', 'BE'], {color: 'muted', id: undefined})}, {draw: {label: [2.5, 7.55], text: 'depot', anchor: 's', color: 'green'}}] },
        { say: "This is the route inspection problem. It's also called the Chinese postman problem, after the mathematician Guan Meigu, who studied it in China in the nineteen sixties.",
          do: [{math: '\\text{route inspection} = \\text{Chinese postman}', id: 'cp'}] },
        { say: "Here's the village. The weights are lengths in hundreds of metres.",
          do: [{draw: g1.w(N1E)}] },
        { say: "B and E have degree three, and the rest have degree two. Two odd vertices, so there's no closed route that uses every road once.",
          do: [{draw: [g1.dot('B'), g1.dot('E')]}, {text: 'Odd vertices: $B$ and $E$.', id: 'odd'}] },
        { say: "Driving a road twice is like adding a copy of that edge. So we want to add copies that make every degree even, as cheaply as possible.",
          do: [{text: 'Repeating a road = adding a copy of its edge.', id: 'i1'}, {draw: g1.again('CD', 0.35), at: 3}] },
        { say: "So why repeat a whole path from B to E? Because a path adds one to the degree at each end, making B and E even. Every vertex in the middle gets two more, one in and one out, so it stays even.",
          do: [{fade: 'rCD'}, {draw: g1.route('BAE', {color: 'yellow', id: 'pth'})}, {text: 'A repeated path: $+1$ at each end, $+2$ in the middle. All even.', id: 'i2', tone: 'accent'}, {box: 'i2'},
            {draw: [{label: [7.2, 9.75], text: '$+1$', anchor: 'c', color: 'green', id: 'pB'}, {label: [3.6, 1.15], text: '$+1$', anchor: 'c', color: 'green', id: 'pE'}, {label: [0.5, 6.6], text: '$+2$', anchor: 'c', color: 'yellow', id: 'pA'}], at: 5}], pause: 1.2 },
        { say: "So we repeat the shortest path from B to E. Straight along B E is fifteen. Through C and D, it's five plus seven plus four, sixteen. Through A, it's six plus eight, fourteen.",
          t: '$BE = 15$; $BCDE = 5 + 7 + 4 = 16$; $BAE = 6 + 8 = 14$.',
          do: [{clear: 'board'}, {title: 'The shortest path from $B$ to $E$'}, {table: [['Path', 'Length'], ['$BE$', '$15$'], ['$BCDE$', '$16$'], ['$BAE$', '$\\mathbf{14}$']]}] },
        { say: "So the roads B A and A E are driven twice.",
          do: [{fade: 'pth'}, {fade: 'pB'}, {fade: 'pE'}, {fade: 'pA'}, {draw: [g1.again('BA', 0.35), g1.again('AE', 0.35)]}] },
        { say: "The length of the route is the total of all the edges, plus the repeated path. The edges add up to forty five. Add fourteen, and the route is fifty nine.",
          t: 'Route length $=$ total of all edges $+$ the repeated path $= 45 + 14 = 59$.',
          do: [{math: '\\text{route} = 45 + 14 = 59', id: 'ans', note: 'total + repeats'}, {box: 'ans'}], pause: 1.4 },
        { say: "And an actual route? Now every degree is even, so any Eulerian route on the doubled network works. For example: A, B, C, D, E, A, B, E, A.",
          do: [{math: 'A\\,B\\,C\\,D\\,E\\,A\\,B\\,E\\,A', id: 'rt'}, {draw: g1.route('ABCDEABEA', {id: 'rt9'}), at: 4}] },
        { say: "Your turn. In this network, the odd vertices are Q and S. Find the length of the shortest route that travels every road and returns to the start.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: gT1.v('PQRS')}, {draw: gT1.w([['PQ', 7], ['QR', 4], ['RS', 6], ['SP', 5], ['QS', 11]])}, {try: 'Pause the video and try: the shortest closed route along every road.', seconds: 35}] },
        { say: "Q to S direct is eleven. Through R it's four plus six, ten. Through P it's seven plus five, twelve. So repeat Q R and R S. The edges total thirty three, so the route is forty three.",
          t: '$QS = 11$, $QRS = 10$, $QPS = 12$. Route $= 33 + 10 = 43$.',
          do: [{draw: [gT1.again('QR', 0.35), gT1.again('RS', 0.35)]}, {answer: 'Repeat $QRS$ ($10$): $33 + 10 = 43$'}], pause: 1.4 },
        { say: "Here's the usual slip: repeating the edge that joins the odd vertices directly, without checking for a shorter way round.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: '\\text{repeat } BE: \\ 45 + 15 = 60', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: g1.v('ABCDE')}, {draw: g1.w(N1E)}, {draw: g1.again('BE', 0.35)}, {highlight: 'rBE'}] },
        { say: "So the takeaway: repeat the shortest path between the odd vertices, and add it to the total of all the edges.",
          do: [{math: '\\text{route} = \\text{total of all edges} + \\text{repeated path}', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 4: four odd vertices ---------------- */
    { part: 'Four odd vertices: the three pairings', k: [2, 3], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "What if there are four odd vertices? Then they have to be fixed in two pairs, with a repeated path for each pair. But which pairs?",
          do: [{title: 'Four odd vertices'}, {draw: [[2, 8], [8, 8], [8, 2], [2, 2]].map(p => ({point: p, color: 'pink'}))}, {draw: [{seg: [[2, 8], [8, 8]], color: 'yellow', dashed: true}, {seg: [[2, 2], [8, 2]], color: 'yellow', dashed: true}], at: 6}, {draw: {label: [5, 5], text: 'which pairs?', anchor: 'c', color: 'muted'}, at: 6}] },
        { say: "Here's a network. The edges total forty three.",
          do: [{clear: 'figure'}, {draw: g2.v('ABCDEF')}, {draw: g2.w(N2E)}, {math: '\\text{total} = 43', id: 'tot'}] },
        { say: "A, B, C and D have degree three. E has two and F has four. So four odd vertices.",
          do: [{draw: [g2.dot('A'), g2.dot('B'), g2.dot('C'), g2.dot('D')]}, {text: 'Odd: $A$, $B$, $C$, $D$', id: 'odd'}] },
        { say: "How many ways are there to pair them up? A has to go with one of the other three. Then the last two must go together. So there are exactly three pairings.",
          do: [{list: ['$AB$ and $CD$', '$AC$ and $BD$', '$AD$ and $BC$']},
            ...[['AB', 'CD'], ['AC', 'BD'], ['AD', 'BC']].map((pr, i) => [{draw: pr.map(ab => ({seg: [N2[ab[0]], N2[ab[1]]], color: 'yellow', dashed: true, id: 'q' + i + ab})), at: 3 + 2.5 * i}].concat(i < 2 ? pr.map(ab => ({fade: 'q' + i + ab, at: 5 + 2.5 * i})) : [])).flat()] },
        { say: "For each pairing, add the shortest paths. A B is four, and C D is five. That's nine.",
          t: '$AB + CD = 4 + 5 = 9$.',
          do: [{clear: 'board'}, {fade: 'q2AD'}, {fade: 'q2BC'}, {title: 'The three pairings'}, {math: pairs(['AB + CD & 4 + 5 & 9']), id: 'pt'}, {highlight: 'eAB', at: 3}, {highlight: 'eCD', at: 3.5}] },
        { say: "A to C is shortest through F: five plus four, nine. B to D through F is three plus six, nine. That's eighteen.",
          t: '$AC$: $AFC = 9$. $BD$: $BFD = 9$. Total $18$.',
          do: [{replace: 'pt', math: pairs(['AB + CD & 4 + 5 & 9', 'AC + BD & 9 + 9 & 18'])}, {highlight: 'eAF', at: 1.5}, {highlight: 'eCF', at: 1.5}, {highlight: 'eBF', at: 4}, {highlight: 'eDF', at: 4}] },
        { say: "A to D is shortest through E: three plus seven, ten. And B C is six. That's sixteen.",
          t: '$AD$: $AED = 10$. $BC = 6$. Total $16$.',
          do: [{replace: 'pt', math: pairs(['AB + CD & 4 + 5 & \\boxed{9}', 'AC + BD & 9 + 9 & 18', 'AD + BC & 10 + 6 & 16'])}, {highlight: 'eEA', at: 1.5}, {highlight: 'eDE', at: 1.5}, {highlight: 'eBC', at: 4}] },
        { say: "The smallest is nine. So repeat A B and C D.",
          do: [{draw: [g2.again('AB', 0.3), g2.again('CD', -0.3)]}, {math: '\\text{repeat } AB,\\ CD', id: 'rep'}] },
        { say: "The route is forty three plus nine, which is fifty two.",
          t: 'Route $= 43 + 9 = 52$.',
          do: [{math: '43 + 9 = 52', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "Always show all three pairings in an exam, with their totals. The marks are for the comparison, not just the answer.",
          do: [{text: 'Show all three pairings and their totals.', tone: 'accent'}, {highlight: 'pt'}] },
        { say: "Your turn. In this network, the edges total forty two, and P, Q, R and T are odd. Find the length of the shortest closed route along every edge.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: gT3.v('PQRST')}, {draw: gT3.w(T3E)}, {try: 'Pause the video and try: list the three pairings of $P, Q, R, T$, and find the route length. The edges total $42$.', seconds: 45}] },
        { say: "P Q plus R T is nine plus three, twelve. P R plus Q T: P R is shortest through T, seven, plus six, thirteen. P T plus Q R is four plus seven, eleven. The least is eleven, so the route is forty two plus eleven, fifty three.",
          t: '$PQ + RT = 12$; $PR + QT = 7 + 6 = 13$; $PT + QR = 4 + 7 = 11$. Route $= 42 + 11 = 53$.',
          do: [{draw: [gT3.again('PT', 0.3), gT3.again('QR', 0.3)]}, {answer: '$12$, $13$, $11$: repeat $PT$ and $QR$. Route $53$.'}], pause: 1.4 },
        { say: "Here's the usual slip: grabbing the two shortest paths overall, like R T at three and P T at four. They share T and leave Q out, so they don't pair the four vertices at all.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'RT + PT = 3 + 4', id: 'bad', note: 'not a pairing'}, {strike: 'bad'}, {highlight: 'eRT'}, {highlight: 'ePT'}, {highlight: 'vQ', at: 6}] },
        { say: "So the takeaway: with four odd vertices, list all three pairings, add the shortest paths for each, and repeat the cheapest pairing.",
          do: [{text: 'List all three pairings; repeat the one with the least total.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 5: different start and finish ---------------- */
    { part: 'Starting and finishing in different places', k: [4], layout: 'split',
      figure: { view: [0, 10, 0, 10.3], axes: false, grid: false, equal: true },
      beats: [
        { say: "Now suppose the gritter doesn't have to come back. It can start in one place and finish somewhere else. Can that save distance?",
          do: [{title: 'Different start and finish'}, {draw: g2.v('ABCDEF')}, {draw: g2.w(N2E)}, {draw: [g2.dot('A'), g2.dot('B'), g2.dot('C'), g2.dot('D')]}] },
        { say: "A route that starts and finishes at different vertices is semi-Eulerian. It only needs those two to be odd. So we can leave two of the odd vertices alone, as the start and the finish.",
          do: [{text: 'Two odd vertices may stay odd: they become the start and the finish.', id: 'i1'}, {math: 'A, B, C, D: \\ \\text{fix two, leave two}', id: 'i1m'}, ...['oA', 'oB', 'oC', 'oD'].map((o, i) => ({highlight: o, at: 7 + 0.4 * i}))] },
        { say: "Then only the other two need fixing, with one repeated path between them. So which pair should we fix? The one with the shortest path. Look at all six pairs.",
          do: [{table: [['Pair', '$AB$', '$AC$', '$AD$', '$BC$', '$BD$', '$CD$'], ['Shortest', '$\\mathbf{4}$', '$9$', '$10$', '$6$', '$9$', '$5$']]}] },
        { say: "The shortest is A B, at four. So repeat A B. That leaves C and D odd, so start at one of them and finish at the other.",
          do: [{draw: g2.again('AB', 0.3)}, {text: 'Repeat $AB$. Start at $C$, finish at $D$ (or the reverse).', id: 'sf', tone: 'accent'}] },
        { say: "The route is forty three plus four, which is forty seven. That's five less than the closed route.",
          t: 'Route $= 43 + 4 = 47$, five less than $52$.',
          do: [{math: '43 + 4 = 47', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "Here's an actual route, from C to D: C, B, A, B, F, A, E, D, F, C, D. Every road once, and A B twice.",
          do: [{math: 'C\\,B\\,A\\,B\\,F\\,A\\,E\\,D\\,F\\,C\\,D', id: 'rt'}, {draw: g2.route('CBABFAEDFCD', {id: 'rr'})}] },
        { say: "But read the question carefully. If the gritter must return to its depot, this saving isn't allowed. Only use it when the route may finish somewhere else.",
          do: [{fade: 'rr'}, {text: 'Only when the route may finish somewhere else.', tone: 'muted'}, {math: '\\text{back to the depot: } 52, \\quad \\text{finish elsewhere: } 47', id: 'cmp'}] },
        { say: "So why the shortest of all six? Whichever two vertices we leave as the start and the finish, we must repeat a path joining the other two. So we choose the pair whose path is cheapest to repeat.",
          do: [{text: 'Repeat the shortest path between any two odd vertices; the other two are the start and the finish.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "Your turn. Use the network from before, with the edges totalling forty two. The route may start and finish at different vertices. Where should it start and finish, and how long is it?",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: gT3.v('PQRST')}, {draw: gT3.w(T3E)}, {try: 'Pause the video and try: the route may start and finish at different vertices. Where, and how long? The edges total $42$.', seconds: 35}] },
        { say: "The six shortest paths are P Q nine, P R seven, P T four, Q R seven, Q T six and R T three. The least is R T, three. Repeat it, and start at P and finish at Q. The route is forty two plus three, forty five.",
          t: '$PQ\\,9$, $PR\\,7$, $PT\\,4$, $QR\\,7$, $QT\\,6$, $RT\\,3$. Repeat $RT$; start $P$, finish $Q$: $42 + 3 = 45$.',
          do: [{draw: gT3.again('RT', 0.3)}, {answer: 'Repeat $RT$; start at $P$, finish at $Q$. $42 + 3 = 45$.'}], pause: 1.4 },
        { say: "Here's the usual slip: starting and finishing at the two vertices whose path you repeated. Those two are now even. The start and finish are the other two.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Repeat $AB$, then start at $A$ and finish at $B$.', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: g2.v('ABCDEF')}, {draw: g2.w(N2E)}, {draw: g2.again('AB', 0.3)}, {draw: [g2.dot('C', 'green'), g2.dot('D', 'green')], at: 4}, {highlight: 'oC', at: 4}, {highlight: 'oD', at: 4}] },
        { say: "So the takeaway: repeat only the shortest path between two of the odd vertices, and start and finish at the other two.",
          do: [{text: 'Repeat the shortest path between two odd vertices; start and finish at the other two.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
