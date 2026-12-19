/* Elements lecture: Algorithms on graphs (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-algos",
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
     8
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
    6,
    2,
    0,
    4
   ]
  }
 ],
 "iv": {
  "2": [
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
      8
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
     1,
     4,
     6
    ]
   }
  ]
 },
 "hook": "So today, we're going to solve the two classic network problems. First, how do you connect every town to a network as cheaply as possible? Second, what's the shortest route from one place to another? Every sat nav solves that second one millions of times a day. And by the end, you'll be able to use four algorithms to do it: Kruskal's, Prim's, Dijkstra's and Floyd's. Here's the surprising part. Each one is greedy, grabbing the best option at every step, and yet each one is guaranteed to give the best answer.",
 "ideas": [
  "Let's start with Kruskal's algorithm, which builds a minimum spanning tree: the cheapest set of arcs that connects every vertex. List the arcs in order of weight. Then add them one at a time, shortest first, but reject any arc that would make a cycle. Keep going until every vertex is connected. For n vertices, you'll always end with exactly n minus one arcs.",
  "Prim's algorithm grows the tree from a single vertex instead. At each step, add the shortest arc that reaches a vertex not yet in the tree. It gives a minimum spanning tree too. And here's why examiners love it: it works neatly on a distance matrix. Delete the row of each vertex you add, and number its column. Then look down the numbered columns for the smallest entry that isn't deleted. Its row is the next vertex.",
  "Dijkstra's algorithm finds the shortest route from one start vertex to every other one. Give the start a permanent label of zero. Then update the working values of its neighbours, and make the smallest working value permanent. Keep going. Have a look at the network: the labels spread out from A in order of distance. To find the actual route, trace back from the end, using arcs whose weight exactly equals the difference between the labels at its ends.",
  "What if you want the shortest route between every pair of vertices? That's Floyd's algorithm. Start with a distance table and a route table. In the first iteration, ask for every pair: is it shorter to go via the first vertex? If it is, replace the distance, and write that vertex's letter in the route table for that pair. Then do the same via the second vertex, then the third, in order. When every vertex has had its turn, the tables give every shortest distance and route."
 ],
 "examples": [
  {
   "q": "Use Kruskal’s algorithm on the arcs $AB\\,4$, $AC\\,6$, $BC\\,3$, $BD\\,8$, $CD\\,5$, $CE\\,8$, $DE\\,2$. Find the weight of the minimum spanning tree.",
   "steps": [
    "DE\\ 2,\\ BC\\ 3,\\ AB\\ 4,\\ CD\\ 5 \\text{ accepted}",
    "AC,\\ BD,\\ CE \\text{ rejected: each would make a cycle}",
    "\\text{total weight} = 2 + 3 + 4 + 5 = 14"
   ],
   "a": "14"
  },
  {
   "q": "In the same network, use Dijkstra’s algorithm to find the shortest route from $A$ to $E$.",
   "steps": [
    "\\text{Permanent labels: } A\\ 0,\\ B\\ 4,\\ C\\ 6,\\ D\\ 11,\\ E\\ 13",
    "\\text{Trace back from } E: \\ E,\\ D,\\ C,\\ A",
    "\\text{shortest route } ACDE \\text{, length } 13"
   ],
   "a": "13"
  },
  {
   "q": "Why is Prim’s algorithm well suited to a distance matrix?",
   "steps": [
    "\\text{Each step looks along the rows of the vertices already in the tree}",
    "\\text{and picks the smallest entry in a new column, which is quick to do in a table}"
   ],
   "a": "\\text{it works row by row}"
  },
  {
   "q": "The distances are $AB = 5$, $AC = 8$, $AD = 3$, $BC = 4$, $BD = 6$ and $CD = 7$. Use Prim's algorithm on the distance matrix, starting from $A$, to find a minimum spanning tree.",
   "steps": [
    "\\text{Start at } A \\text{: least entry in column } A \\text{ is } AD = 3",
    "\\text{Columns } A, D \\text{: least undeleted entry } AB = 5",
    "\\text{Columns } A, D, B \\text{: least undeleted entry } BC = 4",
    "\\text{Arcs } AD,\\ AB,\\ BC \\text{, total weight } 12"
   ],
   "a": "12",
   "say": [
    "Start at A: delete row A and number column A. The smallest entry in that column is A D, three, so add D.",
    "Now look down columns A and D, ignoring deleted rows. The smallest is A B, five, so add B.",
    "Now columns A, D and B. The smallest undeleted entry is B C, four, so add C.",
    "So the tree is A D, A B and B C, with total weight twelve."
   ]
  },
  {
   "q": "In a network, $AB = 4$, $AC = 9$ and $BC = 3$. In Floyd's algorithm, what happens to the entry for $AC$ in the iteration via $B$?",
   "steps": [
    "d(A, B) + d(B, C) = 4 + 3 = 7",
    "7 < 9 \\text{, so replace } d(A, C) \\text{ by } 7 \\text{ and update the route table}"
   ],
   "a": "d(A, C) = 7",
   "say": [
    "Going via B gives four plus three, which is seven.",
    "Seven is less than nine, so the distance from A to C becomes seven, and the route table records the change."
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
      w: (list, o) => list.map(([ab, wt]) => Object.assign({seg: [P[ab[0]], P[ab[1]]], color: 'muted', id: 'e' + ab, label: '$' + wt + '$'}, o || {})),
      on: (ab, o) => Object.assign({seg: [P[ab[0]], P[ab[1]]], color: 'green', id: 't' + ab}, o || {}),
      no: ab => ({seg: [P[ab[0]], P[ab[1]]], color: 'pink', dashed: true, id: 'x' + ab}),
      dot: (n, c) => ({point: P[n], color: c || 'green', id: 'p' + n}),
      route: (s, o) => Object.assign({seg: [...s].map(c => P[c]), color: 'green'}, o || {})
    };
  };
  /* the villages network (Parts 1 and 2) and a smaller one for the student */
  const V = {A: [1, 7], B: [4.6, 9.3], C: [9, 8.6], D: [9.3, 3.3], E: [5, 0.8], F: [1.2, 2.4], G: [5.2, 5.2]}, gV = G(V);
  const VE = [['AB', 8], ['BC', 13], ['CD', 9], ['DE', 11], ['EF', 4], ['FA', 5], ['AG', 7], ['BG', 3], ['CG', 12], ['DG', 6], ['EG', 10], ['FG', 14]];
  const Y = {P: [1, 8], Q: [6, 9.2], R: [3.5, 4.8], S: [9, 5.5], T: [6, 1]}, gY = G(Y);
  const YE = [['PQ', 5], ['PR', 3], ['QR', 4], ['QS', 6], ['RS', 7], ['RT', 8], ['ST', 2], ['QT', 9]];
  /* Part 3: Prim on a distance matrix; the tree drawn on a pentagon as it grows */
  const PN = 'PQRST', PM = [['-', 6, 4, 9, 7], [6, '-', 5, 8, 3], [4, 5, '-', 7, 6], [9, 8, 7, '-', 5], [7, 3, 6, 5, '-']];
  const pent = {}; [...'PRQTS'].forEach((n, i) => { const a = Math.PI / 2 + i * 2 * Math.PI / 5; pent[n] = [5 + 3.6 * Math.cos(a), 5 + 3.6 * Math.sin(a)]; }); const gP = G(pent);
  /* the matrix with deleted rows greyed, numbered columns, and the chosen entries boxed ([row, col] pairs) */
  const pm = (del, num, box) => '\\begin{array}{c|ccccc} & ' + [...PN].map(c => (num[c] ? '\\overset{' + num[c] + '}{' + c + '}' : c)).join(' & ') + ' \\\\ \\hline ' +
    [...PN].map((r, i) => {
      const cells = PM[i].map((x, j) => { const v = x === '-' ? '\\text{–}' : String(x); return box.some(([a, b]) => a === r && b === PN[j]) ? '\\boxed{' + v + '}' : v; });
      const row = r + ' & ' + cells.join(' & ');
      return del.includes(r) ? row.split(' & ').map(c => '\\color{gray}{' + c + '}').join(' & ') : row;
    }).join(' \\\\ ') + ' \\end{array}';
  /* Part 4: Dijkstra */
  const D = {S: [0.6, 5], A: [3.3, 8.8], B: [3.3, 1.2], C: [5.2, 5], D: [7.2, 8.8], E: [7.2, 1.2], T: [9.6, 5]}, gD = G(D);
  const DE = [['SA', 6], ['SB', 4], ['SC', 9], ['AC', 2], ['BC', 3], ['AD', 7], ['CD', 4], ['CE', 6], ['BE', 10], ['DT', 5], ['ET', 2]];
  /* the labels table: [order, final, working] for S A B C D E T */
  const dj = rows => '\\begin{array}{c|ccccccc} & S & A & B & C & D & E & T \\\\ \\hline \\text{order} & ' + rows.map(r => r[0] || '').join(' & ') +
    ' \\\\ \\text{final} & ' + rows.map(r => (r[1] != null ? '\\mathbf{' + r[1] + '}' : '')).join(' & ') + ' \\\\ \\text{working} & ' + rows.map(r => r[2] || '').join(' & ') + ' \\end{array}';
  const x = (a, b) => '\\cancel{' + a + '}\\,' + b;
  const D0 = [[1, 0], [], [], [], [], [], []];
  const D1 = [[1, 0], [, , '6'], [, , '4'], [, , '9'], [], [], []];
  const D2 = [[1, 0], [, , '6'], [2, 4, '4'], [, , '9'], [], [], []];
  const D3 = [[1, 0], [, , '6'], [2, 4, '4'], [, , x(9, 7)], [], [, , '14'], []];
  const D4 = [[1, 0], [3, 6, '6'], [2, 4, '4'], [, , x(9, 7)], [, , '13'], [, , '14'], []];
  const D5 = [[1, 0], [3, 6, '6'], [2, 4, '4'], [4, 7, x(9, 7)], [, , x(13, 11)], [, , x(14, 13)], []];
  const D6 = [[1, 0], [3, 6, '6'], [2, 4, '4'], [4, 7, x(9, 7)], [5, 11, x(13, 11)], [, , x(14, 13)], [, , '16']];
  const D7 = [[1, 0], [3, 6, '6'], [2, 4, '4'], [4, 7, x(9, 7)], [5, 11, x(13, 11)], [6, 13, x(14, 13)], [, , x(16, 15)]];
  const D8 = [[1, 0], [3, 6, '6'], [2, 4, '4'], [4, 7, x(9, 7)], [5, 11, x(13, 11)], [6, 13, x(14, 13)], [7, 15, x(16, 15)]];
  /* Part 5: Floyd on a square; distance and route tables side by side, changed entries boxed */
  const F = {A: [1.5, 8], B: [8.5, 8], C: [1.5, 2], D: [8.5, 2]}, gF = G(F);
  const ft = (d, r) => { const t = (m, name) => '\\begin{array}{c|cccc} ' + name + ' & A & B & C & D \\\\ \\hline ' + 'ABCD'.split('').map((v, i) => v + ' & ' + m[i].join(' & ')).join(' \\\\ ') + ' \\end{array}';
    return t(d, '\\text{dist}') + ' \\quad ' + t(r, '\\text{route}'); };
  const I = '\\infty', N = '\\text{–}', bx = v => '\\boxed{' + v + '}';
  const F0d = [[N, 4, 2, I], [4, N, I, 5], [2, I, N, 3], [I, 5, 3, N]], F0r = [[N, 'B', 'C', 'D'], ['A', N, 'C', 'D'], ['A', 'B', N, 'D'], ['A', 'B', 'C', N]];
  const F1d = [[N, 4, 2, I], [4, N, bx(6), 5], [2, bx(6), N, 3], [I, 5, 3, N]], F1r = [[N, 'B', 'C', 'D'], ['A', N, bx('A'), 'D'], ['A', bx('A'), N, 'D'], ['A', 'B', 'C', N]];
  const F2d = [[N, 4, 2, bx(9)], [4, N, 6, 5], [2, 6, N, 3], [bx(9), 5, 3, N]], F2r = [[N, 'B', 'C', bx('B')], ['A', N, 'A', 'D'], ['A', 'A', N, 'D'], [bx('B'), 'B', 'C', N]];
  const F3d = [[N, 4, 2, bx(5)], [4, N, 6, 5], [2, 6, N, 3], [bx(5), 5, 3, N]], F3r = [[N, 'B', 'C', bx('C')], ['A', N, 'A', 'D'], ['A', 'A', N, 'D'], [bx('C'), 'B', 'C', N]];
  const F4d = [[N, 4, 2, 5], [4, N, 6, 5], [2, 6, N, 3], [5, 5, 3, N]], F4r = [[N, 'B', 'C', 'C'], ['A', N, 'A', 'D'], ['A', 'A', N, 'D'], ['C', 'B', 'C', N]];

  EL.lec.specs['d1-algos'].video = { asks: 2, scenes: [
    /* ---------------- Part 1: minimum spanning trees and Kruskal ---------------- */
    { part: "Minimum spanning trees and Kruskal's algorithm", k: [0], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "So today, we're going to solve two classic network problems: connecting everything as cheaply as possible, and finding the shortest routes. And by the end, you'll be able to run Kruskal's, Prim's, Dijkstra's and Floyd's algorithms, and explain why each one gives the best answer.",
          do: [{title: 'Minimum spanning trees'}, {draw: gV.v('ABCDEFG')}] },
        { say: "Seven villages need connecting by cable. Each line is a cable we could lay, with its cost in thousands of pounds. What's the cheapest way to connect every village?",
          do: [{draw: gV.w(VE)}] },
        { say: "First, should the cheapest network contain a cycle? No. In a cycle, you could remove any one cable and every village would still be connected. And you'd save money.",
          do: [{text: 'A cycle wastes cable: remove one arc and everything stays connected.', id: 'c'}, {draw: {seg: [V.A, V.B, V.G, V.A], color: 'pink', id: 'cyc'}}, {draw: {seg: [V.A, V.B], color: 'pink', dashed: true, id: 'cut'}, at: 4}, {fade: 'cyc', at: 5}] },
        { say: "So the cheapest network is a tree that reaches every vertex. That's a spanning tree, and the cheapest one is a minimum spanning tree.",
          do: [{fade: 'cut'}, {text: 'A **minimum spanning tree** connects every vertex with the least total weight.', id: 'mst', tone: 'accent'}, {box: 'mst'}], pause: 1.2 },
        { say: "And a tree on seven vertices has six arcs. In general, n minus one.",
          t: 'A tree on $7$ vertices has $6$ arcs; in general $n - 1$.',
          do: [{math: 'n \\text{ vertices} \\Rightarrow n - 1 \\text{ arcs}', id: 'n1'}] },
        { say: "Kruskal's algorithm is beautifully greedy. List the arcs in order of weight. Add them one at a time, shortest first, but reject any arc that would make a cycle. Stop when you have n minus one arcs.",
          do: [{clear: 'board'}, {title: "Kruskal's algorithm"}, {list: ['List the arcs in order of weight.', 'Add the shortest arc that does not make a cycle.', 'Stop at $n - 1$ arcs.']}, {highlight: 'eBG', at: 2}, {highlight: 'eEF', at: 3}, {highlight: 'eFA', at: 4}, {highlight: 'eDG', at: 5}] },
        { say: "The shortest arc is B G, three. Add it.",
          do: [{draw: gV.on('BG')}, {math: 'BG\\ 3 \\ \\checkmark', id: 'k1'}] },
        { say: "Next, E F, four. Add it.",
          do: [{draw: gV.on('EF')}, {replace: 'k1', math: 'BG\\ 3 \\checkmark,\\ EF\\ 4 \\checkmark'}] },
        { say: "Then F A, five. Add it. And D G, six. Add that too. Notice the tree is in two separate pieces for now. With Kruskal, that's fine.",
          do: [{draw: [gV.on('FA'), gV.on('DG')]}, {replace: 'k1', math: 'BG\\ 3 \\checkmark,\\ EF\\ 4 \\checkmark,\\ FA\\ 5 \\checkmark,\\ DG\\ 6 \\checkmark'}] },
        { say: "A G, seven. It joins the two pieces together, so add it.",
          do: [{draw: gV.on('AG')}, {math: 'AG\\ 7 \\checkmark', id: 'k2'}] },
        { say: "A B, eight. But A and B are already joined, through G. Adding it would make the cycle A, B, G. So reject it.",
          do: [{draw: gV.no('AB')}, {highlight: 'xAB'}, {replace: 'k2', math: 'AG\\ 7 \\checkmark,\\ AB\\ 8 \\times'}] },
        { say: "C D, nine. C isn't connected to anything yet, so add it. That's six arcs, so the tree is complete.",
          do: [{fade: 'xAB'}, {draw: gV.on('CD')}, {replace: 'k2', math: 'AG\\ 7 \\checkmark,\\ AB\\ 8 \\times,\\ CD\\ 9 \\checkmark'}] },
        { say: "The total weight is three plus four plus five plus six plus seven plus nine, which is thirty four thousand pounds.",
          t: 'Weight: $3 + 4 + 5 + 6 + 7 + 9 = 34$.',
          do: [{math: '3 + 4 + 5 + 6 + 7 + 9 = 34', id: 'tot'}, {box: 'tot'}], pause: 1.4 },
        { say: "So why is grabbing the cheapest arc always safe? Suppose some best tree left out the cheap arc we chose. Add our arc to that tree, and it makes a cycle.",
          do: [{clear: 'board'}, {title: 'Why greedy works'}, {text: 'Add our cheap arc to any other spanning tree: it makes a cycle.', id: 'w1'}, {highlight: 'tBG'}, {draw: {seg: [V.B, V.A, V.G], color: 'pink', dashed: true, id: 'alt'}, at: 3}] },
        { say: "Somewhere on that cycle is another arc joining the same two pieces, and it can't be cheaper than ours, or Kruskal would have taken it first. Swap it for ours, and the tree costs no more. So the greedy choice never hurts.",
          do: [{math: 'AB\\ 8 \\ \\ge \\ BG\\ 3', id: 'w3', note: 'on the cycle $A, B, G$'}, {highlight: 'eAB'}, {text: 'Swap out a dearer arc on that cycle: the cost can only go down.', id: 'w2'}, {box: 'w2'}], pause: 1.2 },
        { say: "In an exam, write the arcs in the order you consider them, and say which you add and which you reject.",
          do: [{fade: 'alt'}, {math: 'BG\\checkmark\\ EF\\checkmark\\ FA\\checkmark\\ DG\\checkmark\\ AG\\checkmark\\ AB\\times\\ CD\\checkmark', id: 'ordr', note: 'each arc, added or rejected'}] },
        { say: "Your turn. Use Kruskal's algorithm on this network. List the arcs in the order you consider them, and find the weight of the tree.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: gY.v('PQRST')}, {draw: gY.w(YE)}, {try: "Pause the video and try: Kruskal's algorithm on this network. Order of arcs, and the weight.", seconds: 40}] },
        { say: "S T two, add. P R three, add. Q R four, add. P Q five would make the cycle P, Q, R, so reject. Q S six, add. That's four arcs for five vertices, so stop. The weight is fifteen.",
          t: '$ST\\,2$, $PR\\,3$, $QR\\,4$ added; $PQ\\,5$ rejected; $QS\\,6$ added. Weight $15$.',
          do: [{draw: [gY.on('ST'), gY.on('PR'), gY.on('QR'), gY.on('QS')]}, {answer: '$ST, PR, QR$ added; $PQ$ rejected; $QS$ added. Weight $15$.'}], pause: 1.4 },
        { say: "Here's the usual slip. Rejecting an arc just because both its ends are already touched. A G joined two separate pieces, so it was needed. Only reject an arc whose ends are already connected to each other.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: '$AG$: both ends already used, so reject.', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: gV.v('ABCDEFG')}, {draw: gV.w(VE)}, {draw: ['BG', 'EF', 'FA', 'DG'].map(e => gV.on(e))}, {draw: gV.on('AG', {color: 'yellow', id: 'ag'})}, {highlight: 'ag'}, {text: 'Reject only if the ends are already **connected**.', tone: 'good'}] },
        { say: "So the takeaway: Kruskal adds arcs shortest first, skipping any that would close a cycle, until there are n minus one.",
          do: [{text: 'Shortest arc first; skip any that makes a cycle; stop at $n - 1$ arcs.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 2: Prim ---------------- */
    { part: "Prim's algorithm", k: [1], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "Kruskal builds the tree in scattered pieces that join up at the end. Prim's algorithm does it differently. It grows one tree from a single vertex, like a plant putting out shoots.",
          do: [{title: "Prim's algorithm"}, {draw: gV.v('ABCDEFG')}, {draw: gV.w(VE)}] },
        { say: "Start at any vertex. At each step, add the shortest arc that joins a vertex in the tree to a vertex not yet in it.",
          do: [{text: 'Add the shortest arc from the tree to a **new** vertex.', id: 'def', tone: 'accent'}, {box: 'def'}], pause: 1.2 },
        { say: "Let's start at A. The arcs from A are five to F, seven to G and eight to B. The shortest is A F.",
          do: [{draw: gV.dot('A')}, {draw: gV.on('AF')}, {math: 'AF\\ 5', id: 'p1'}] },
        { say: "Now the tree is A and F. The arcs leaving it are A G seven, A B eight, F E four and F G fourteen. The shortest is F E.",
          do: [{draw: gV.on('EF')}, {replace: 'p1', math: 'AF\\ 5,\\ FE\\ 4'}] },
        { say: "From A, F and E, the shortest way out is now A G, seven. Add it.",
          do: [{draw: gV.on('AG')}, {replace: 'p1', math: 'AF\\ 5,\\ FE\\ 4,\\ AG\\ 7'}] },
        { say: "G brings in G B at three. Then G D at six.",
          do: [{draw: [gV.on('BG'), gV.on('DG')]}, {replace: 'p1', math: 'AF\\ 5,\\ FE\\ 4,\\ AG\\ 7,\\ GB\\ 3,\\ GD\\ 6'}] },
        { say: "And finally, the cheapest way to reach C is D C at nine. Every vertex is in, so stop.",
          do: [{draw: gV.on('CD')}, {replace: 'p1', math: 'AF\\ 5,\\ FE\\ 4,\\ AG\\ 7,\\ GB\\ 3,\\ GD\\ 6,\\ DC\\ 9'}, {math: '\\text{weight} = 34', id: 'tot'}, {box: 'tot'}], pause: 1.4 },
        { say: "Same tree as Kruskal, and the same thirty four. But the arcs came in a different order. Exams often ask for that order, so write it down.",
          do: [{math: '\\text{Kruskal: } BG,\\ EF,\\ FA,\\ DG,\\ AG,\\ CD', id: 'ok1'}, {math: '\\text{Prim: } AF,\\ FE,\\ AG,\\ GB,\\ GD,\\ DC', id: 'ok2', note: 'same tree, different order'}] },
        { say: "So why does Prim never need to check for cycles? Every arc it adds goes to a brand new vertex. An arc to a new vertex can never close a loop.",
          do: [{text: 'Each arc reaches a new vertex, so no cycle can form.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "Here's how the two compare.",
          do: [{clear: 'board'}, {title: 'Kruskal or Prim?'}, {table: [['', 'Kruskal', 'Prim'], ['Builds', 'pieces that join', 'one growing tree'], ['Checks for cycles', 'yes', 'no need'], ['Works on a matrix', 'awkwardly', 'neatly']]}] },
        { say: "Your turn. Use Prim's algorithm on this network, starting from T. Write the arcs in the order you add them.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: gY.v('PQRST')}, {draw: gY.w(YE)}, {try: "Pause the video and try: Prim's algorithm from $T$. Give the order of the arcs.", seconds: 35}] },
        { say: "From T, the shortest arc is T S, two. From T and S, it's S Q, six. Then Q R, four. Then R P, three. The weight is fifteen, as Kruskal found.",
          t: '$TS\\,2$, $SQ\\,6$, $QR\\,4$, $RP\\,3$. Weight $15$.',
          do: [{draw: [gY.on('ST'), gY.on('QS'), gY.on('QR'), gY.on('PR')]}, {answer: '$TS, SQ, QR, RP$. Weight $15$.'}], pause: 1.4 },
        { say: "Here's the usual slip: only looking at arcs from the vertex you just added. From S, the shortest arc goes to Q. But you must look at arcs from every vertex in the tree.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Only look at arcs from the newest vertex.', id: 'bad'}, {strike: 'bad'}, {highlight: 'vT'}, {highlight: 'vS'}, {text: 'Look at arcs from **every** vertex in the tree.', tone: 'good'}] },
        { say: "So the takeaway: Prim grows one tree, always adding the shortest arc from anywhere in the tree to a new vertex.",
          do: [{text: 'Grow one tree: the shortest arc from the tree to a new vertex.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 3: Prim on a distance matrix ---------------- */
    { part: "Prim's algorithm on a distance matrix", k: [1], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "Computers don't see pictures. They see tables. And Prim's algorithm runs beautifully on a distance matrix, without drawing anything.",
          do: [{title: 'Prim on a matrix'}, {draw: [{rect: [[2, 2], 6, 6], color: 'muted'}, {seg: [[2, 3.2], [8, 3.2], [8, 4.4], [2, 4.4], [2, 5.6], [8, 5.6], [8, 6.8], [2, 6.8]], color: 'muted'}, {seg: [[3.2, 2], [3.2, 8], [4.4, 8], [4.4, 2], [5.6, 2], [5.6, 8], [6.8, 8], [6.8, 2]], color: 'muted'}]}] },
        { say: "Here's the method. Each step brings one more vertex into the tree.",
          do: [{list: ['Choose a start. Delete its row; number its column.', 'In the numbered columns, find the least entry not deleted.', 'Its row is the new vertex: delete that row, number its column.']},
            {draw: [{rect: [[2, 6.8], 6, 1.2], fill: true, color: 'pink', label: 'delete the row'}, {rect: [[2, 2], 1.2, 6], fill: true, color: 'yellow'}, {label: [2.6, 8.5], text: '$1$', color: 'yellow'}, {rect: [[2.05, 4.45], 1.1, 1.1], color: 'green', label: 'least', anchor: 'w'}], at: 2}] },
        { say: "Here are the distances between five depots, P, Q, R, S and T. Start at P. Cross out row P, and number column P with a one.",
          do: [{clear: 'all'}, {math: pm(['P'], {P: 1}, []), id: 'm'}, {draw: gP.v(PN)}, {draw: gP.dot('P')}] },
        { say: "Now look down column P for the least entry that isn't crossed out. It's four, in row R. So the arc is P R.",
          do: [{replace: 'm', math: pm(['P'], {P: 1}, [['R', 'P']])}, {draw: gP.w([['PR', 4]], {color: 'green'})}] },
        { say: "R joins the tree. Cross out row R, and number column R with a two.",
          do: [{replace: 'm', math: pm(['P', 'R'], {P: 1, R: 2}, [['R', 'P']])}] },
        { say: "Now look in both numbered columns, P and R. The least entry not crossed out is five, in row Q, column R. So add R Q.",
          do: [{replace: 'm', math: pm(['P', 'R'], {P: 1, R: 2}, [['R', 'P'], ['Q', 'R']])}, {draw: gP.w([['RQ', 5]], {color: 'green'})}] },
        { say: "Cross out row Q, and number column Q three. In columns P, R and Q, the least is three, in row T, column Q. Add Q T.",
          do: [{replace: 'm', math: pm(['P', 'R', 'Q'], {P: 1, R: 2, Q: 3}, [['R', 'P'], ['Q', 'R'], ['T', 'Q']])}, {draw: gP.w([['QT', 3]], {color: 'green'})}] },
        { say: "Cross out row T, and number column T four. Only row S is left. Its least entry in the numbered columns is five, in column T. Add T S.",
          do: [{replace: 'm', math: pm(['P', 'R', 'Q', 'T', 'S'], {P: 1, R: 2, Q: 3, T: 4, S: 5}, [['R', 'P'], ['Q', 'R'], ['T', 'Q'], ['S', 'T']])}, {draw: gP.w([['TS', 5]], {color: 'green'})}] },
        { say: "Every row is crossed out, so we're done. The arcs are P R, R Q, Q T and T S, with weight four plus five plus three plus five, seventeen.",
          t: '$PR, RQ, QT, TS$: weight $4 + 5 + 3 + 5 = 17$.',
          do: [{math: 'PR,\\ RQ,\\ QT,\\ TS: \\ 17', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "So why is this just Prim in disguise? The numbered columns are the vertices already in the tree. The rows not crossed out are the vertices still outside. So the least entry in that region is exactly the shortest arc from the tree to a new vertex.",
          do: [{text: 'Numbered columns: in the tree. Rows left: not yet in. So the least entry is the shortest arc out of the tree.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "Your turn. Use Prim's algorithm on the same matrix, starting from S this time. Give the arcs in order.",
          do: [{clear: 'board'}, {title: 'Your turn'}, {math: pm([], {}, []), id: 'm2'}, ...['PR', 'RQ', 'QT', 'TS'].map(e => ({fade: 'e' + e})), {fade: 'pP'}, {draw: gP.dot('S', 'yellow')}, {try: "Pause the video and try: Prim's algorithm on this matrix, starting from $S$.", seconds: 40}] },
        { say: "Column S gives five, to T. Columns S and T give three, T to Q. Then five, Q to R. Then four, R to P. The weight is seventeen again.",
          t: '$ST\\,5$, $TQ\\,3$, $QR\\,5$, $RP\\,4$. Weight $17$.',
          do: [{answer: '$ST, TQ, QR, RP$. Weight $17$.'}, {draw: [['ST', 5], ['TQ', 3], ['QR', 5], ['RP', 4]].map(([ab, w]) => ({seg: [pent[ab[0]], pent[ab[1]]], color: 'green', label: '$' + w + '$', id: 'y' + ab})), at: 2}], pause: 1.4 },
        { say: "Here's the usual slip: picking an entry from a row that's already crossed out. That arc joins two vertices that are both already in the tree.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Taking an entry in a crossed-out row.', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: cross out the row, number the column, and choose the least entry left in the numbered columns.",
          do: [{text: 'Delete the row, number the column, take the least entry left in the numbered columns.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 4: Dijkstra ---------------- */
    { part: "Dijkstra's algorithm", k: [2], layout: 'split',
      figure: { view: [0, 10.2, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "Every sat nav solves shortest route problems, all day long. One of the classic methods was worked out by the Dutch computer scientist Edsger Dijkstra in nineteen fifty six. He said it took him about twenty minutes, sitting at a café.",
          do: [{title: "Dijkstra's algorithm"}, {draw: [{point: [5, 5], color: 'yellow', label: 'start', anchor: 's'}, {circle: [[5, 5], 1.4], color: 'blue'}, {circle: [[5, 5], 2.7], color: 'blue'}, {circle: [[5, 5], 4], color: 'muted'}]}] },
        { say: "Here's a road network. What's the shortest route from S to T?",
          do: [{clear: 'figure'}, {draw: gD.v('SABCDET')}, {draw: gD.w(DE)}] },
        { say: "Here's the idea. Spread out from S like ripples on a pond, settling the nearest vertex first. Once a vertex is settled, its distance is final.",
          do: [{list: ['Label $S$ permanently with $0$.', 'Update the working values next to the newest permanent vertex.', 'Make the smallest working value permanent.', 'Repeat until $T$ is permanent.']},
            {draw: [{arc: [D.S, 2.6, -70, 70], color: 'muted', dashed: true, id: 'rp1'}, {arc: [D.S, 4.4, -60, 60], color: 'muted', dashed: true, id: 'rp2'}], at: 1}] },
        { say: "S gets the permanent label zero. It's first in the order.",
          do: [{clear: 'board'}, {fade: 'rp1'}, {fade: 'rp2'}, {math: dj(D0), id: 'tab'}, {draw: gD.dot('S')}] },
        { say: "From S, A gets a working value of six, B gets four, and C gets nine. These are only working values. They might still come down.",
          do: [{replace: 'tab', math: dj(D1)}, {highlight: 'eSA'}, {highlight: 'eSB'}, {highlight: 'eSC'}] },
        { say: "The smallest working value is B's four. Make it permanent, second in the order.",
          do: [{replace: 'tab', math: dj(D2)}, {draw: gD.dot('B')}] },
        { say: "From B, C could be four plus three, which is seven. That beats nine, so C's working value drops to seven. And E gets four plus ten, fourteen.",
          t: 'From $B$: $C$ is $4 + 3 = 7 < 9$; $E$ is $4 + 10 = 14$.',
          do: [{replace: 'tab', math: dj(D3)}, {highlight: 'eBC'}, {highlight: 'eBE', at: 5}] },
        { say: "The smallest now is A at six. Make it permanent, third. From A, C would be six plus two, eight, which doesn't beat seven. And D gets six plus seven, thirteen.",
          t: '$A$ permanent at $6$. From $A$: $C$ would be $8$, no better; $D$ is $13$.',
          do: [{replace: 'tab', math: dj(D4)}, {draw: gD.dot('A')}] },
        { say: "Next is C at seven, fourth. From C, D could be seven plus four, eleven, beating thirteen. And E could be seven plus six, thirteen, beating fourteen.",
          t: '$C$ permanent at $7$. $D$: $11 < 13$. $E$: $13 < 14$.',
          do: [{replace: 'tab', math: dj(D5)}, {draw: gD.dot('C')}] },
        { say: "D at eleven is fifth. From D, T gets eleven plus five, sixteen.",
          do: [{replace: 'tab', math: dj(D6)}, {draw: gD.dot('D')}] },
        { say: "E at thirteen is sixth. From E, T could be thirteen plus two, fifteen. That beats sixteen.",
          do: [{replace: 'tab', math: dj(D7)}, {draw: gD.dot('E')}] },
        { say: "And T at fifteen becomes permanent, seventh. So the shortest distance from S to T is fifteen.",
          do: [{replace: 'tab', math: dj(D8)}, {draw: gD.dot('T')}, {math: 'S \\to T: \\ 15', id: 'd'}, {box: 'd'}], pause: 1.4 },
        { say: "So why is it safe to make the smallest working value permanent? Any other route to that vertex must leave the settled vertices somewhere else, at a label that's already at least as big. And arcs can't be negative, so that route can only get longer.",
          do: [{text: 'Any other route leaves through a bigger label, and arcs are never negative.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "Now the actual route. Work backwards from T. Use an arc whose weight equals the difference between the final labels at its ends.",
          do: [{clear: 'board'}, {title: 'Tracing the route back'}, {text: 'Use arcs where the weight $=$ the difference of the final labels.', id: 'tb', tone: 'accent'}, {highlight: 'pT'}] },
        { say: "T is fifteen, and E is thirteen. Fifteen minus thirteen is two, and E T is two. So we came from E. D T doesn't fit: fifteen minus eleven is four, not five.",
          t: '$15 - 13 = 2 = ET$. But $15 - 11 = 4 \\ne 5$.',
          do: [{math: 'T: \\ 15 - 13 = 2 = ET', id: 'b1'}, {draw: gD.route('TE', {color: 'yellow', id: 'bk1'})}] },
        { say: "E is thirteen, C is seven, and C E is six. That fits. B E doesn't: thirteen minus four is nine, not ten.",
          t: '$13 - 7 = 6 = CE$. But $13 - 4 = 9 \\ne 10$.',
          do: [{math: 'E: \\ 13 - 7 = 6 = CE', id: 'b2'}, {draw: gD.route('EC', {color: 'yellow', id: 'bk2'})}] },
        { say: "C is seven, B is four, and B C is three. And B is four, straight from S. So the route is S, B, C, E, T.",
          do: [{math: 'C: \\ 7 - 4 = 3 = BC, \\quad B: \\ 4 - 0 = 4 = SB', id: 'b3'}, {fade: 'bk1'}, {fade: 'bk2'}, {draw: gD.route('SBCET', {id: 'rt'})}, {math: 'S \\, B \\, C \\, E \\, T, \\ 15', id: 'rr'}, {box: 'rr'}], pause: 1.4 },
        { say: "And here's a bonus. The labels give the shortest distance from S to every vertex, not just to T.",
          do: [{text: 'The final labels are the shortest distances from $S$ to every vertex.', tone: 'muted'},
            {draw: [['S', 0, 's'], ['A', 6, 'w'], ['B', 4, 'w'], ['C', 7, 's'], ['D', 11, 'e'], ['E', 13, 'e'], ['T', 15, 's']].map(([n, v, a]) => ({label: [D[n][0] + (a === 'w' ? -0.3 : a === 'e' ? 0.3 : 0), D[n][1] + (a === 's' ? -0.45 : 0)], text: '$\\mathbf{' + v + '}$', anchor: a, color: 'green'}))}] },
        { say: "Your turn. Use the final labels to find the shortest route from S to D.",
          do: [{fade: 'rt'}, {try: 'Pause the video and try: use the final labels to find the shortest route from $S$ to $D$.', seconds: 25}] },
        { say: "D is eleven. C is seven, and C D is four, which fits. Then back through B to S as before. So the route is S, B, C, D, length eleven.",
          t: '$11 - 7 = 4 = CD$. Route $SBCD$, length $11$.',
          do: [{draw: gD.route('SBCD')}, {answer: '$S \\, B \\, C \\, D$, length $11$'}], pause: 1.4 },
        { say: "Here's the usual slip: making a working value permanent just because it's been written down. C's first value, nine, wasn't final. It came down to seven.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'C = 9 \\text{ is permanent}', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: always make the smallest working value permanent, then trace the route back from the end using the label differences.",
          do: [{text: 'Smallest working value becomes permanent. Trace back from the end with label differences.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 5: Floyd ---------------- */
    { part: "Floyd's algorithm", k: [3], layout: 'split',
      figure: { view: [0, 10, 0, 10], axes: false, grid: false, equal: true },
      beats: [
        { say: "Dijkstra finds the shortest routes from one start. But a delivery firm might want the shortest distance between every pair of depots. Floyd's algorithm finds them all, in one pair of tables.",
          do: [{title: "Floyd's algorithm"}, {draw: gF.v('ABCD')}] },
        { say: "Here's a small network. A to B is four, A to C is two, B to D is five, and C to D is three.",
          do: [{draw: gF.w([['AB', 4], ['AC', 2], ['BD', 5], ['CD', 3]])}] },
        { say: "Here's the idea. First, allow routes to pass through A. Then through B as well. Then C, then D. Each time, for every pair, ask: is it shorter to go via this vertex?",
          do: [{text: 'Iteration $k$: is it shorter to go via vertex $k$?', id: 'idea'}, {highlight: 'vA', at: 1.5}, {highlight: 'vB', at: 3.5}, {highlight: 'vC', at: 5}, {highlight: 'vD', at: 6}] },
        { say: "If it is, replace the distance, and in the route table, write the letter of the vertex you went through.",
          t: 'If $d(i, k) + d(k, j) < d(i, j)$, replace $d(i, j)$, and write $k$ in the route table.',
          do: [{math: 'd(i, j) \\to \\min\\big(d(i, j),\\ d(i, k) + d(k, j)\\big)', id: 'rule'}, {box: 'rule'}], pause: 1.2 },
        { say: "We start with the direct distances, and infinity where there's no direct arc. The route table just says go straight to the column's vertex.",
          do: [{clear: 'board'}, {title: 'The tables'}, {text: 'Start: the direct distances', id: 'it', tone: 'accent'}, {math: ft(F0d, F0r), id: 'tab'}] },
        { say: "Iteration one, via A. B to C: B to A is four, and A to C is two. Six beats infinity. So B C becomes six, and the route table gets an A.",
          t: 'Via $A$: $B \\to C$ is $4 + 2 = 6 < \\infty$.',
          do: [{replace: 'it', text: 'Iteration 1: via $A$'}, {replace: 'tab', math: ft(F1d, F1r)}, {draw: gF.route('BAC', {id: 'r1'})}] },
        { say: "B to D via A? A to D is infinity, so no. C to D via A? No as well. That's iteration one done.",
          do: [{fade: 'r1'}] },
        { say: "Iteration two, via B. A to D: A to B is four, and B to D is five. Nine beats infinity. So write nine, and B in the route table.",
          t: 'Via $B$: $A \\to D$ is $4 + 5 = 9 < \\infty$.',
          do: [{replace: 'it', text: 'Iteration 2: via $B$'}, {replace: 'tab', math: ft(F2d, F2r)}, {draw: gF.route('ABD', {id: 'r2'})}] },
        { say: "And C to D via B? C to B is now six, plus five is eleven. That's worse than three, so no change.",
          t: '$C \\to D$ via $B$: $6 + 5 = 11 > 3$. No change.',
          do: [{fade: 'r2'}] },
        { say: "Your turn. Pause, and do iteration three, via C, yourself.",
          do: [{try: 'Pause the video and try: iteration 3, via $C$.', seconds: 35}] },
        { say: "A to D via C is two plus three, five. That beats nine, so A D becomes five, and its route entry becomes C. B to D via C is six plus three, nine, worse than five. So that's the only change.",
          t: '$A \\to D$ via $C$: $2 + 3 = 5 < 9$. $B \\to D$ via $C$: $6 + 3 = 9 > 5$.',
          do: [{replace: 'it', text: 'Iteration 3: via $C$'}, {replace: 'tab', math: ft(F3d, F3r)}, {draw: gF.route('ACD', {id: 'r3'})}, {answer: '$AD$: $5$, route entry $C$. Nothing else changes.'}], pause: 1.4 },
        { say: "Iteration four, via D: nothing improves. Every vertex has had its turn, so these are the final tables.",
          do: [{fade: 'r3'}, {replace: 'it', text: 'Iteration 4: via $D$. Final tables.'}, {replace: 'tab', math: ft(F4d, F4r)}, {box: 'tab'}], pause: 1.2 },
        { say: "To read a route, say from A to D: row A, column D of the route table says C. So the route goes via C: A to C, then C to D. Row A, column C says C, so that part is direct. And row C, column D says D, direct too. The route is A, C, D, of length five.",
          do: [{clear: 'board'}, {title: 'Reading a route'}, {math: ft(F4d, F4r), id: 't2'}, {math: 'A \\to D: \\text{ via } C \\Rightarrow A \\, C \\, D, \\ 5', id: 'rd'}, {draw: gF.route('ACD', {id: 'r4'})}] },
        { say: "So why must the iterations go in order? After iteration k, each distance is the shortest route that only passes through the first k vertices. Each iteration lets one more vertex in. After the last one, every route is allowed.",
          do: [{text: 'After iteration $k$: shortest routes through the first $k$ vertices only.', id: 'why'}, {box: 'why'}], pause: 1.2 },
        { say: "And that's why Floyd's algorithm is cubic. For each of the n vertices, it checks every pair of vertices: n times n times n.",
          do: [{math: 'n \\text{ iterations} \\times n^2 \\text{ pairs} = n^3', id: 'cub', note: 'cubic order'}] },
        { say: "Your turn again. Use the final tables to find the shortest route from B to C, and its length.",
          do: [{fade: 'r4'}, {try: 'Pause the video and try: the shortest route from $B$ to $C$, and its length.', seconds: 20}] },
        { say: "Row B, column C says A. So go via A: B to A, then A to C. Both are direct. The route is B, A, C, of length six.",
          do: [{draw: gF.route('BAC')}, {answer: '$B \\, A \\, C$, length $6$'}], pause: 1.4 },
        { say: "Here's the usual slip: improving a distance but forgetting to update the route table. Then you can't find the route at the end.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: '$AD$ becomes $5$, route table left alone.', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: take each vertex in turn, check every pair for a shorter route through it, and update both tables.",
          do: [{text: 'Each vertex in turn: a shorter route via it? Update the distance and the route.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
