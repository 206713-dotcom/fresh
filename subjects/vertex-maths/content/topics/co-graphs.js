// Graph theory (Vertex Senior): vertices, edges and degrees, the handshake lemma (the sum of the degrees is
// twice the number of edges, so the odd vertices come in pairs), complete graphs and counting paths and
// cycles in them, trees (E = V − 1, counting leaves), Euler paths and circuits (odd vertices, the least number
// of strokes), bipartite graphs and 2-colouring (no odd cycle), planar graphs and Euler’s formula
// V − E + F = 2 for polyhedra (with E ≤ 3V − 6), and the Ramsey fact R(3, 3) = 6. Figures draw graphs with
// point + seg items and labelled vertices.

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const C2 = n => (n * (n - 1)) / 2;
const C3 = n => (n * (n - 1) * (n - 2)) / 6;
const seg = (P, Q, color = 'white', id) => ({seg: [P, Q], color, ...(id ? {id} : {})});
/** Vertices of a regular k-gon of radius rad, the first at angle a0 (degrees), anticlockwise. */
const ngon = (k, rad = 2, a0 = 90) => Array.from({length: k}, (_, i) => {
  const t = (a0 + (360 * i) / k) * Math.PI / 180;
  return [Math.round(rad * Math.cos(t) * 1000) / 1000, Math.round(rad * Math.sin(t) * 1000) / 1000];
});

// The house: square ABCD-style corners, one diagonal and a roof.
const HOUSE = {A: [0, 0], B: [3, 0], C: [3, 2], D: [0, 2], E: [1.5, 3.4]};
const HOUSE_EDGES = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C'], ['D', 'E'], ['E', 'C']];
const HOUSE_ANCHOR = {A: 'sw', B: 'se', C: 'e', D: 'w', E: 'n'};
const houseItems = (ids = false) => [
  ...HOUSE_EDGES.map(([p, q]) => seg(HOUSE[p], HOUSE[q], 'blue', ids ? `e${p}${q}` : undefined)),
  ...Object.keys(HOUSE).map(k => ({point: HOUSE[k], label: `$${k}$`, anchor: HOUSE_ANCHOR[k], color: 'yellow', ...(ids ? {id: `v${k}`} : {})}))
];

/** An m × n grid of unit squares, optionally with every bottom-left to top-right diagonal: edges and degrees. */
function gridGraph(m, n, diag) {
  const deg = new Map();
  const edges = [];
  const add = (P, Q) => {
    edges.push([P, Q]);
    for (const X of [P, Q]) deg.set(X + '', (deg.get(X + '') || 0) + 1);
  };
  for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
    if (i < m) add([i, j], [i + 1, j]);
    if (j < n) add([i, j], [i, j + 1]);
    if (diag && i < m && j < n) add([i, j], [i + 1, j + 1]);
  }
  const odd = [...deg.values()].filter(d => d % 2).length;
  return {edges, odd, V: deg.size};
}

/** Number of simple paths with exactly k edges from vertex 0 to vertex 1 in K_n, by brute force. */
function kPaths(n, k) {
  let c = 0;
  const used = new Set([0]);
  const rec = (v, len) => {
    if (len === k) { if (v === 1) c++; return; }
    for (let u = 0; u < n; u++) {
      if (used.has(u)) continue;
      if (u === 1 && len + 1 !== k) continue;
      used.add(u); rec(u, len + 1); used.delete(u);
    }
  };
  rec(0, 0);
  return c;
}
/** Number of cycles of length k in K_n (as sets of edges), by brute force over sequences. */
function kCycles(n, k) {
  let c = 0;
  const seq = [];
  const used = new Set();
  const rec = () => {
    if (seq.length === k) { c++; return; }
    for (let u = 0; u < n; u++) {
      if (used.has(u)) continue;
      if (seq.length && u < seq[0]) continue;   // smallest vertex first
      used.add(u); seq.push(u); rec(); seq.pop(); used.delete(u);
    }
  };
  rec();
  return c / 2;   // each cycle is found once in each direction from its smallest vertex
}

// Polyhedron families: [name, V, E, F] for a base n-gon.
const GON = {3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon'};
const gon = n => GON[n] ?? `${n}-gon`;
const FAMILIES = [
  ['prism', n => [2 * n, 3 * n, n + 2], n => `a prism whose two ends are ${gon(n)}s`],
  ['pyramid', n => [n + 1, 2 * n, n + 1], n => `a pyramid on a ${gon(n)} base`],
  ['bipyramid', n => [n + 2, 3 * n, 2 * n], n => `two pyramids on a ${gon(n)} base, glued base to base`],
  ['antiprism', n => [2 * n, 4 * n, 2 * n + 2], n => `an antiprism: two ${gon(n)} ends joined by a band of triangles`]
];

const NAMES = ['Ana', 'Ben', 'Cai', 'Dara', 'Eli', 'Fay', 'Gus'];

export default {
  id: 'co-graphs',
  title: 'Graph theory',
  unit: 'combinatorics',
  tier: 'advanced',
  requires: ['co-counting'],
  contests: ['UKMT Senior', 'BMO1', 'AMC 12'],
  summary: 'Dots and lines: count edges with the handshake lemma, trees with E = V − 1, one-stroke drawings with odd vertices, and polyhedra with V − E + F = 2.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A **graph** is a set of points, called **vertices**, some pairs of which are joined by lines, called **edges**. Friendships, road maps, molecules, tournaments and the skeleton of a polyhedron are all graphs. Contest problems about them rarely need heavy machinery: a few simple counting facts (the handshake lemma, $E = V - 1$ for trees, the parity of degrees, Euler’s formula) settle a surprising number of questions, and the pigeonhole principle settles most of the rest.',
    sections: [
      {
        title: 'Degrees and the handshake lemma',
        body: [
          'The **degree** of a vertex is the number of edges that meet it. Graphs here are **simple**: no edge joins a vertex to itself and no two edges join the same pair.',
          '**Handshake lemma.** Adding up all the degrees counts every edge exactly twice, once from each end, so the sum of the degrees is $2E$. At a party, the total number of hands shaken is twice the number of handshakes.',
          'Two consequences are used again and again. First, if every vertex has degree $d$, then $E = \\tfrac{Vd}{2}$: an icosahedron has $12$ vertices of degree $5$, so $E = 30$. Second, the sum of the degrees is even, so **the number of vertices of odd degree is even**. Nine people cannot each have exactly three friends among themselves, since $9 \\times 3 = 27$ is odd.'
        ],
        formula: '\\sum \\deg(v) = 2E',
        tip: 'Whenever a problem fixes degrees, add them up and halve. An odd total means the situation is impossible.'
      },
      {
        title: 'Complete graphs and counting',
        body: [
          'In the **complete graph** $K_n$ every pair of the $n$ vertices is joined. Each vertex has degree $n - 1$, so $K_n$ has $\\tfrac{n(n - 1)}{2} = \\binom{n}{2}$ edges: a round robin of $10$ teams has $45$ matches.',
          'Counting inside $K_n$ is ordinary counting. Every three vertices form a triangle, so there are $\\binom{n}{3}$ triangles. A path from $A$ to $B$ with $k$ edges passes through $k - 1$ other vertices in order: $(n - 2)(n - 3) \\cdots (n - k)$ paths. A cycle through $k$ chosen vertices can be arranged in $\\tfrac{(k - 1)!}{2}$ ways, ignoring start and direction.',
          'In the **complete bipartite graph** $K_{a,b}$, each of $a$ vertices on one side is joined to each of $b$ on the other: $ab$ edges.'
        ],
        formula: 'E(K_n) = \\binom{n}{2} = \\frac{n(n-1)}{2}'
      },
      {
        title: 'Trees',
        body: [
          'A **tree** is a connected graph with no cycles. Every tree with at least $2$ vertices has a **leaf** (a vertex of degree $1$): walk as far as you can without repeating a vertex, and you must stop at one.',
          'Removing a leaf and its edge leaves a smaller tree, so by peeling off leaves one at a time, **every tree has $E = V - 1$**. Conversely, a connected graph with $V$ vertices and $E$ edges contains a spanning tree, and you must delete exactly $E - V + 1$ edges to reach one. A forest (a graph with no cycles) with $c$ components has $V - c$ edges.',
          'Counting leaves: if a tree has $L$ leaves and other vertices of degrees $d_1, d_2, \\dots$, the handshake lemma gives $\\sum \\deg = 2(V - 1)$, which simplifies to $L = 2 + \\sum (d_i - 2)$. A tree with four vertices of degree $3$ and the rest leaves has $2 + 4 = 6$ leaves.',
          '**Cayley’s formula** (a famous result to know): there are $n^{n-2}$ different trees on $n$ labelled vertices, for example $5^3 = 125$ when $n = 5$.'
        ],
        formula: 'E = V - 1, \\qquad L = 2 + \\sum (d_i - 2)'
      },
      {
        title: 'Euler paths and circuits',
        body: [
          'Can a figure be drawn in one stroke, using every edge exactly once? Each time the pen passes **through** a vertex it uses two edges, one in and one out. So every vertex except the start and the finish has even degree.',
          '**Euler’s theorem.** A connected graph has a closed route using every edge once (an **Euler circuit**) exactly when every degree is even, and an open route (an **Euler path**) exactly when exactly two vertices have odd degree; the route must start at one odd vertex and end at the other.',
          'If a connected graph has $2k$ odd vertices with $k \\ge 1$, it can be drawn in $k$ strokes and no fewer: each stroke has only two ends. Euler’s original problem, the seven bridges of Königsberg, has four odd vertices, so no walk crosses every bridge once.'
        ],
        tip: 'Count the odd vertices first. $0$: a circuit. $2$: a path between them. $2k$: $k$ strokes.'
      },
      {
        title: 'Colouring, planarity and Ramsey',
        body: [
          'A graph is **bipartite** if its vertices can be coloured with two colours so that every edge joins different colours. This is possible exactly when the graph has **no odd cycle**: walk around an odd cycle and the colours would have to alternate an odd number of times. Trees, even cycles, grids and the cube are bipartite; a triangle is not.',
          'A graph is **planar** if it can be drawn without crossings. A connected plane drawing cuts the plane into $F$ faces (counting the outside), and **Euler’s formula** says $V - E + F = 2$. For a convex polyhedron, $V$, $E$ and $F$ are its vertices, edges and faces: the cube has $8 - 12 + 6 = 2$.',
          'Each face of a simple planar graph (with $V \\ge 3$) has at least $3$ edges and each edge borders at most $2$ faces, so $3F \\le 2E$, and Euler’s formula gives $E \\le 3V - 6$. So $K_5$, with $10 > 9$ edges, is not planar. Without triangles, $E \\le 2V - 4$, so $K_{3,3}$ ($9 > 8$) is not planar either.',
          '**Ramsey.** Colour every edge of $K_6$ red or blue: there is always a triangle of one colour. A vertex has $5$ edges, so (pigeonhole) $3$ have the same colour, say red, to $B$, $C$, $D$. Any red edge among $B, C, D$ makes a red triangle; if there is none, $BCD$ is blue. A red pentagon with blue diagonals shows $K_5$ is not enough, so $R(3, 3) = 6$.'
        ],
        formula: 'V - E + F = 2'
      }
    ],
    keyFacts: [
      {label: 'Handshake lemma', tex: '\\sum \\deg(v) = 2E'},
      {label: 'Odd-degree vertices', tex: '\\#\\{v : \\deg v \\text{ odd}\\} \\text{ is even}'},
      {label: 'Edges of $K_n$', tex: '\\binom{n}{2} = \\frac{n(n-1)}{2}'},
      {label: 'Trees', tex: 'E = V - 1'},
      {label: 'One stroke (connected graph)', tex: '0 \\text{ or } 2 \\text{ odd vertices}; \\ 2k \\text{ odd} \\Rightarrow k \\text{ strokes}'},
      {label: 'Euler’s formula', tex: 'V - E + F = 2'},
      {label: 'Planar graphs', tex: 'E \\le 3V - 6'},
      {label: 'Ramsey number', tex: 'R(3, 3) = 6'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Counting edges by degrees',
      level: 1,
      question: 'A convex polyhedron has $12$ vertices, and exactly $5$ edges meet at every vertex. How many edges does it have?',
      steps: [
        {text: 'Treat the vertices and edges as a graph. Adding the degrees counts each edge once from each of its two ends.', tex: '\\sum \\deg = 12 \\times 5 = 60'},
        {text: 'By the handshake lemma this total is $2E$, so halve it.', tex: 'E = \\tfrac{60}{2} = 30'},
        {text: 'Check with Euler’s formula: $F = 2 - V + E = 20$, and indeed this is the icosahedron with $20$ triangular faces ($20 \\times 3 = 60 = 2E$).'}
      ],
      answer: '$30$ edges'
    },
    {
      title: 'How many leaves?',
      level: 2,
      question: 'A tree has $4$ vertices of degree $3$, $2$ vertices of degree $4$, and every other vertex has degree $1$. How many vertices of degree $1$ does it have?',
      steps: [
        {text: 'Let there be $L$ leaves. Then $V = 6 + L$, and because it is a tree, $E = V - 1 = 5 + L$.'},
        {text: 'The handshake lemma says the degrees add up to $2E$. Add them in two parts: the six named vertices, then the leaves.', tex: '4 \\times 3 + 2 \\times 4 + L = 2(5 + L)'},
        {text: 'Solve the linear equation.', tex: '20 + L = 10 + 2L \\;\\Rightarrow\\; L = 10'},
        {text: 'Shortcut: $L = 2 + \\sum (d - 2) = 2 + 4 \\times 1 + 2 \\times 2 = 10$. Each vertex of degree $d$ adds $d - 2$ leaves to the $2$ that a path has.'}
      ],
      answer: '$10$ leaves'
    },
    {
      title: 'One stroke or more?',
      level: 2,
      question: 'A $2 \\times 2$ grid of unit squares is drawn (so $9$ vertices and $12$ edges). What is the least number of strokes of the pen needed to draw it, if no edge may be drawn twice?',
      steps: [
        {text: 'Find the degrees. The $4$ corners have degree $2$, the centre has degree $4$, and the $4$ midpoints of the outer sides have degree $3$.'},
        {text: 'So there are $4$ odd vertices. In any stroke, every vertex except the two ends uses its edges in pairs, so each odd vertex must be the end of some stroke.'},
        {text: 'One stroke has only $2$ ends, so one stroke is impossible: at least $\\tfrac{4}{2} = 2$ strokes are needed.'},
        {text: 'Two strokes do suffice: draw the middle horizontal line alone, and the rest is a connected graph with exactly two odd vertices (the top and bottom midpoints), which has an Euler path.'}
      ],
      answer: '$2$ strokes'
    },
    {
      title: 'Euler’s formula for a football',
      level: 2,
      question: 'A football is a convex polyhedron with $12$ pentagonal faces and $20$ hexagonal faces. How many vertices does it have?',
      steps: [
        {text: 'Count edges by faces. Each pentagon has $5$ edges and each hexagon $6$, and every edge borders exactly $2$ faces.', tex: 'E = \\tfrac{12 \\times 5 + 20 \\times 6}{2} = \\tfrac{180}{2} = 90'},
        {text: 'The number of faces is $F = 12 + 20 = 32$. Euler’s formula links the three counts.', tex: 'V - E + F = 2 \\;\\Rightarrow\\; V = 2 + 90 - 32 = 60'},
        {text: 'Check by degrees: each vertex meets $3$ edges, and $60 \\times 3 = 180 = 2E$.'}
      ],
      answer: '$60$ vertices'
    },
    {
      title: 'Friends and strangers',
      level: 3,
      question: 'What is the least $n$ such that in any group of $n$ people there are always $3$ who are all friends with each other or $3$ who are all strangers to each other?',
      steps: [
        {text: 'Make a graph: people are vertices of $K_n$, and each edge is red (friends) or blue (strangers). We want a triangle of one colour.'},
        {text: '$n = 6$ works. Pick a person $A$. Of $A$’s $5$ edges, at least $\\lceil 5/2 \\rceil = 3$ have the same colour, say red, to $B$, $C$ and $D$ (pigeonhole).'},
        {text: 'If any of $BC$, $CD$, $BD$ is red, it forms a red triangle with $A$. If none is red, then $B$, $C$, $D$ form a blue triangle. Either way we win.'},
        {text: '$n = 5$ fails: seat five people round a table, friends with their two neighbours only. The friendships form a pentagon and the strangers form the pentagram of diagonals; neither contains a triangle.'}
      ],
      answer: '$n = 6$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$15$ people each shake $4$ hands, so there are $15 \\times 4 = 60$ handshakes.',
      right: 'There are $\\tfrac{15 \\times 4}{2} = 30$ handshakes.',
      why: 'Adding degrees counts each handshake twice, once for each person in it. Always halve the degree sum.'
    },
    {
      wrong: 'A figure can be drawn in one stroke only if every vertex has even degree.',
      right: 'It can also be drawn in one stroke if exactly two vertices are odd, starting at one and finishing at the other.',
      why: 'The “in and out” argument only applies to vertices you pass through. The start and the finish are allowed to be odd; even degrees everywhere are needed only for a closed route.'
    },
    {
      wrong: 'A tree with $20$ vertices has $20$ edges, one for each vertex.',
      right: 'It has $19$ edges.',
      why: 'Build the tree by adding leaves: the first vertex comes with no edge, and each of the other $19$ brings exactly one. One edge per vertex would create a cycle.'
    },
    {
      wrong: 'A plane drawing of a cube has $8$ vertices, $12$ edges and $5$ faces, so Euler’s formula gives $1$.',
      right: 'There are $6$ faces: $8 - 12 + 6 = 2$.',
      why: 'The outside region counts as a face. In a flat drawing of a polyhedron, one face of the solid becomes the outer region.'
    },
    {
      wrong: 'A graph with no triangles can always be coloured with two colours so that every edge joins different colours.',
      right: 'A pentagon has no triangle but cannot be 2-coloured.',
      why: 'The test is no **odd** cycle of any length, not just no triangle. Around a $5$-cycle the colours would have to alternate an odd number of times and clash.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'p1', level: 1, calc: false,
      prompt: 'In a football league of $10$ teams, every team plays every other team exactly once. How many matches are played?',
      answer: {type: 'number', value: 45},
      hint: 'This is the number of edges of $K_{10}$. Count the ends of edges, then halve.',
      solution: ['Each team plays $9$ matches, so the degrees add up to $10 \\times 9 = 90$.', 'Each match is counted twice (once for each team), so there are $\\tfrac{90}{2} = 45$ matches.', 'Equivalently, $\\binom{10}{2} = 45$.']
    },
    {
      id: 'p2', level: 1, calc: false,
      prompt: 'A network has $15$ computers, and every computer is directly cabled to exactly $4$ others. How many cables are there?',
      answer: {type: 'number', value: 30},
      hint: 'Add up the degrees. How many times is each cable counted?',
      solution: ['The degrees add up to $15 \\times 4 = 60$.', 'Each cable has two ends, so it is counted twice.', 'So there are $\\tfrac{60}{2} = 30$ cables.']
    },
    {
      id: 'p3', level: 1, calc: false,
      prompt: '$25$ villages are joined by roads so that you can travel between any two villages, but there is no circular route. How many roads are there?',
      answer: {type: 'number', value: 24},
      hint: 'The road map is a tree.',
      solution: ['Connected with no cycles means the road map is a tree.', 'A tree with $V$ vertices has $V - 1$ edges: build it by adding one village and one road at a time.', 'So there are $25 - 1 = 24$ roads.']
    },
    {
      id: 'p4', level: 1, calc: false,
      prompt: 'The “house” below has $5$ vertices and $7$ edges. How many of its vertices have odd degree?',
      figure: {view: [-0.8, 3.8, -0.7, 4], equal: true, items: houseItems()},
      answer: {type: 'number', value: 2},
      hint: 'Count the edges at each of $A$, $B$, $C$, $D$, $E$.',
      solution: ['The degrees are $A: 3$, $B: 2$, $C: 4$, $D: 3$, $E: 2$.', 'So exactly $2$ vertices, $A$ and $D$, are odd. (Check: $3 + 2 + 4 + 3 + 2 = 14 = 2 \\times 7$.)', 'With two odd vertices, the house can be drawn in one stroke from $A$ to $D$.']
    },
    {
      id: 'p5', level: 1, calc: false,
      prompt: 'A convex polyhedron has $9$ vertices and $16$ edges. How many faces does it have?',
      answer: {type: 'number', value: 9},
      hint: 'Use Euler’s formula $V - E + F = 2$.',
      solution: ['Euler’s formula for a convex polyhedron is $V - E + F = 2$.', 'So $F = 2 - 9 + 16 = 9$.', '(A cube with a square pyramid on top is such a polyhedron.)']
    },
    {
      id: 'p6', level: 2, calc: false,
      prompt: 'Each of the $11$ members of a chess club says, “I have exactly $5$ friends in this club.” Friendship is mutual. Which statement is correct?',
      answer: {type: 'mcq', choices: ['At least one member is not telling the truth', 'This is possible, with $55$ friendships', 'This is possible, with $27$ or $28$ friendships', 'This is possible only if some member has no friends'], correct: 0,
        why: {1: '$55$ is the sum of the degrees, which must be twice the number of friendships, and $55$ is odd.',
          2: 'The number of friendships would be $\\tfrac{55}{2}$, which is not a whole number.',
          3: 'Every member claims $5$ friends, so nobody has none; and the total is impossible anyway.'}},
      hint: 'Add up the claimed degrees.',
      solution: ['The claimed degrees add up to $11 \\times 5 = 55$.', 'By the handshake lemma this total is twice the number of friendships, so it must be even.', 'Since $55$ is odd, at least one member is wrong.']
    },
    {
      id: 'p7', level: 2, calc: false,
      prompt: 'A tree has $3$ vertices of degree $4$, $5$ vertices of degree $3$, $2$ vertices of degree $2$, and all its other vertices have degree $1$. How many vertices of degree $1$ does it have?',
      answer: {type: 'number', value: 13},
      hint: 'Let there be $L$ leaves. Write $V$ and $E = V - 1$ in terms of $L$, then use the handshake lemma.',
      solution: ['With $L$ leaves, $V = 10 + L$ and $E = 9 + L$.', 'The degrees add up to $2E$: $3 \\times 4 + 5 \\times 3 + 2 \\times 2 + L = 2(9 + L)$, so $31 + L = 18 + 2L$.', 'So $L = 13$. (Shortcut: $2 + 3 \\times 2 + 5 \\times 1 + 2 \\times 0 = 13$.)']
    },
    {
      id: 'p8', level: 2, calc: false,
      prompt: 'A $3 \\times 3$ grid of unit squares is drawn: $16$ vertices and $24$ unit edges. What is the least number of pen strokes needed to draw it, if no edge may be drawn twice?',
      figure: {view: [-0.5, 3.5, -0.5, 3.5], equal: true, items: [
        ...[0, 1, 2, 3].map(i => seg([i, 0], [i, 3], 'blue')), ...[0, 1, 2, 3].map(j => seg([0, j], [3, j], 'blue')),
        ...[0, 1, 2, 3].flatMap(i => [0, 1, 2, 3].map(j => ({point: [i, j], color: (i === 0 || i === 3) !== (j === 0 || j === 3) ? 'pink' : 'yellow'})))
      ]},
      answer: {type: 'number', value: 4},
      hint: 'Count the vertices of odd degree. Each stroke has two ends.',
      solution: ['The corners have degree $2$ and the $4$ inner vertices degree $4$. The $8$ other boundary vertices (shown in pink) have degree $3$.', 'Each odd vertex must be an end of a stroke, and a stroke has $2$ ends, so at least $\\tfrac{8}{2} = 4$ strokes are needed.', 'Four suffice. Pair up the $8$ odd vertices and add $3$ imaginary edges joining three of the pairs: now only $2$ vertices are odd, so the enlarged figure has an Euler path. Lifting the pen at the $3$ imaginary edges cuts that path into $4$ strokes. So the answer is $4$.']
    },
    {
      id: 'p9', level: 2, calc: false,
      prompt: 'A convex polyhedron has $8$ faces that are equilateral triangles and $6$ faces that are squares. How many vertices does it have?',
      answer: {type: 'number', value: 12},
      hint: 'Count edges through the faces first, remembering that each edge borders two faces.',
      solution: ['Edges: $\\tfrac{8 \\times 3 + 6 \\times 4}{2} = \\tfrac{48}{2} = 24$.', 'Faces: $F = 14$.', 'Euler: $V = 2 + E - F = 2 + 24 - 14 = 12$.']
    },
    {
      id: 'p10', level: 2, calc: false,
      prompt: 'A connected graph has $12$ vertices and $20$ edges. What is the least number of edges that must be removed so that what remains is a tree with the same $12$ vertices?',
      answer: {type: 'number', value: 9},
      hint: 'How many edges does a tree with $12$ vertices have?',
      solution: ['A tree on $12$ vertices has $11$ edges.', 'Removing an edge from a cycle keeps the graph connected, so we can keep removing cycle edges until a spanning tree remains.', 'So exactly $20 - 11 = 9$ edges must go.']
    },
    {
      id: 'p11', level: 2, calc: false,
      prompt: 'Which of these graphs can **not** have its vertices coloured with two colours so that every edge joins vertices of different colours?',
      answer: {type: 'mcq', choices: ['A cycle with $7$ vertices', 'A cycle with $6$ vertices', 'The edges and corners of a cube', 'Any tree'], correct: 0,
        why: {1: 'Colour the six vertices alternately: an even cycle works.',
          2: 'Colour each corner by the parity of $x + y + z$ for coordinates $0$ or $1$: every edge changes the parity.',
          3: 'Colour by the parity of the distance from any fixed vertex; a tree has no cycles to cause a clash.'}},
      hint: 'A graph is 2-colourable exactly when it has no odd cycle.',
      solution: ['Going round a cycle, the colours must alternate.', 'After $7$ steps we return to the start having changed colour $7$ times, an odd number, so the start would differ from itself.', 'So the $7$-cycle is not 2-colourable, while even cycles, the cube and trees are.']
    },
    {
      id: 'p12', level: 2, calc: false,
      prompt: 'A simple graph with $10$ vertices can be drawn in the plane with no crossing edges. What is the largest number of edges it can have?',
      answer: {type: 'number', value: 24},
      hint: 'Each face has at least $3$ edges and each edge borders at most $2$ faces. Combine with Euler’s formula.',
      solution: ['Every face has at least $3$ edges and each edge borders at most $2$ faces, so $3F \\le 2E$.', 'With $V - E + F = 2$ this gives $E \\le 3V - 6 = 24$.', 'This is achieved when every face is a triangle, for example by an $8$-cycle with one extra vertex inside and one outside, each joined to all $8$ cycle vertices: $8 + 16 = 24$ edges. So the answer is $24$.']
    },
    {
      id: 'p13', level: 2, calc: false,
      prompt: 'In the complete graph $K_6$, $A$ and $B$ are two of the vertices. How many paths from $A$ to $B$ use exactly $3$ edges (with no vertex visited twice)?',
      answer: {type: 'number', value: 12},
      hint: 'Such a path is $A \\to X \\to Y \\to B$. How many choices for $X$, then $Y$?',
      solution: ['The path is $A, X, Y, B$ with $X$ and $Y$ different vertices other than $A$ and $B$.', 'There are $4$ choices for $X$ and then $3$ for $Y$, and every pair is joined in $K_6$.', 'So there are $4 \\times 3 = 12$ paths.']
    },
    {
      id: 'p14', level: 3, calc: false,
      prompt: 'Every edge of the complete graph $K_n$ is coloured red or blue. What is the least $n$ for which there must be a triangle with all three edges the same colour?',
      answer: {type: 'number', value: 6},
      hint: 'Look at the edges at one vertex. Then find a colouring of $K_5$ with no one-colour triangle.',
      solution: ['For $n = 6$: a vertex $A$ has $5$ edges, so $3$ share a colour, say red, to $B, C, D$. A red edge among $B, C, D$ gives a red triangle with $A$; otherwise $BCD$ is blue.', 'For $n = 5$: colour the sides of a regular pentagon red and the five diagonals blue. Both colour classes are $5$-cycles, with no triangle.', 'So the least $n$ is $6$: the Ramsey number $R(3, 3)$.']
    },
    {
      id: 'p15', level: 3, calc: false,
      prompt: 'Every edge of $K_6$ is coloured red or blue. What is the least possible number of triangles whose three edges all have the same colour?',
      answer: {type: 'number', value: 2},
      hint: 'Count the “two-coloured corners”: pairs of differently coloured edges at a vertex. A two-coloured triangle has exactly two such corners.',
      solution: ['At a vertex with $r$ red and $5 - r$ blue edges there are $r(5 - r) \\le 6$ two-coloured corners, so at most $6 \\times 6 = 36$ in all.', 'Each triangle that is not one colour has exactly $2$ two-coloured corners; one-colour triangles have none. So at most $18$ of the $\\binom{6}{3} = 20$ triangles are two-coloured, and at least $2$ are one colour.', 'Two is possible: colour two disjoint triangles red and all $9$ edges between them blue. The red triangles are the only one-colour triangles. So the answer is $2$.']
    },
    {
      id: 'p16', level: 3, calc: false,
      prompt: 'A simple graph has $10$ vertices and contains no triangle. What is the largest possible number of edges?',
      answer: {type: 'number', value: 25},
      hint: 'Try $K_{5,5}$. For the bound, take an edge $uv$: no other vertex is joined to both $u$ and $v$.',
      solution: ['$K_{5,5}$ (two groups of $5$, every cross pair joined) has $25$ edges and no triangle, because any triangle would need two vertices in the same group.', 'Upper bound (Mantel): for each edge $uv$, $\\deg u + \\deg v \\le 10$. Summing over edges gives $\\sum \\deg(v)^2 \\le 10E$, and by Cauchy–Schwarz $\\sum \\deg^2 \\ge \\tfrac{(2E)^2}{10}$. So $\\tfrac{4E^2}{10} \\le 10E$, i.e. $E \\le 25$.', 'So the maximum is $25 = \\tfrac{10^2}{4}$.']
    },
    {
      id: 'p17', level: 3, calc: false,
      prompt: 'Five towns, labelled $1$ to $5$, are to be joined by exactly $4$ roads so that every town can be reached from every other. How many different road networks are possible? (Each road joins two towns.)',
      answer: {type: 'number', value: 125},
      hint: 'The networks are the trees on $5$ labelled vertices. Sort them by shape: a path, a star, or a “T”.',
      solution: ['Four edges connecting five vertices form a tree. There are three shapes: a path, a star (one vertex of degree $4$), and a vertex of degree $3$ with one longer arm.', 'Paths: $\\tfrac{5!}{2} = 60$. Stars: $5$ (choose the centre). The third shape: choose the degree-$3$ vertex ($5$), the vertex on the long arm next to it ($4$), the end of that arm ($3$): $60$.', 'Total $60 + 5 + 60 = 125 = 5^3$, as Cayley’s formula $n^{n-2}$ predicts.']
    },
    {
      id: 'p18', level: 3, calc: false,
      prompt: 'A simple graph has $8$ vertices and is **not** connected. What is the largest number of edges it can have?',
      answer: {type: 'number', value: 21},
      hint: 'Split the vertices into two groups with no edges between them. Which split allows the most edges?',
      solution: ['If the graph is not connected, its vertices split into two non-empty groups of sizes $a$ and $8 - a$ with no edge between them, so $E \\le \\binom{a}{2} + \\binom{8 - a}{2}$.', 'This is largest when the split is as uneven as possible: $a = 1$ gives $\\binom{7}{2} = 21$, while $a = 2, 3, 4$ give $16, 13, 12$.', 'A complete $K_7$ plus one isolated vertex has $21$ edges, so the answer is $21$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Handshake lemma: E = Vd/2, or V from E and d
      id: 'g-handshake', level: 1,
      make(r) {
        let V = r.int(6, 30);
        const d = r.int(2, Math.min(9, V - 1));
        if ((V * d) % 2) V += 1;
        const E = (V * d) / 2;
        const story = r.pick(['party', 'network', 'chess', 'reverse']);
        if (story === 'reverse') return {
          calc: false,
          prompt: `A graph has $${E}$ edges, and every vertex has degree $${d}$. How many vertices does it have?`,
          answer: {type: 'number', value: V},
          hint: 'The degrees add up to twice the number of edges.',
          solution: [`The degrees add up to $2E = ${2 * E}$.`, `Every vertex contributes $${d}$, so $${d}V = ${2 * E}$.`, `So $V = ${V}$.`]
        };
        const prompt = {
          party: `At a party of $${V}$ guests, every guest shakes hands with exactly $${d}$ others. How many handshakes take place?`,
          network: `In a network of $${V}$ computers, each computer is cabled directly to exactly $${d}$ others. How many cables are there?`,
          chess: `In a chess tournament with $${V}$ players, each player plays exactly $${d}$ games, each against a different opponent. How many games are played?`
        }[story];
        return {
          calc: false, prompt,
          answer: {type: 'number', value: E},
          hint: 'Add up the degrees, then remember each edge has two ends.',
          solution: [`The degrees add up to $${V} \\times ${d} = ${V * d}$.`, 'Each edge is counted once at each of its two ends.', `So there are $\\tfrac{${V * d}}{2} = ${E}$.`]
        };
      }
    },
    {
      // Complete graphs: round robins, double round robins, diagonals, and the reverse
      id: 'g-complete', level: 1,
      make(r) {
        const n = r.int(5, 24);
        let pairs = 0;
        for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) pairs++;
        const kind = r.pick(['single', 'double', 'diag', 'reverse']);
        if (kind === 'reverse') return {
          calc: false,
          prompt: `In a round-robin tournament every team plays every other team exactly once, and $${pairs}$ matches are played in total. How many teams are there?`,
          answer: {type: 'number', value: n},
          hint: 'With $n$ teams there are $\\tfrac{n(n - 1)}{2}$ matches.',
          solution: [`With $n$ teams there are $\\tfrac{n(n - 1)}{2}$ matches, so $n(n - 1) = ${2 * pairs}$.`, `Look for two consecutive whole numbers with product $${2 * pairs}$: $${n} \\times ${n - 1}$.`, `So there are $${n}$ teams.`]
        };
        if (kind === 'diag') return {
          calc: false,
          prompt: `How many diagonals does a convex polygon with $${n}$ sides have?`,
          answer: {type: 'number', value: pairs - n},
          hint: 'Join every pair of vertices, then remove the sides.',
          solution: [`Joining every pair of the $${n}$ vertices gives the $\\binom{${n}}{2} = ${pairs}$ edges of $K_{${n}}$.`, `Of these, $${n}$ are sides of the polygon.`, `So there are $${pairs} - ${n} = ${pairs - n}$ diagonals.`]
        };
        const twice = kind === 'double';
        return {
          calc: false,
          prompt: `In a league of $${n}$ teams, every team plays every other team ${twice ? 'twice (home and away)' : 'exactly once'}. How many matches are played?`,
          answer: {type: 'number', value: twice ? 2 * pairs : pairs},
          hint: 'Each team plays $n - 1$ opponents. How many times is each match counted that way?',
          solution: [`Each team has $${n - 1}$ opponents, so counting by teams gives $${n} \\times ${n - 1} = ${n * (n - 1)}$.`, `Each pairing is counted twice, so there are $\\binom{${n}}{2} = ${pairs}$ pairings.`, twice ? `Each pairing plays twice: $${2 * pairs}$ matches.` : `So there are $${pairs}$ matches.`]
        };
      }
    },
    {
      // Trees: count leaves from the other degrees, or the number of vertices
      id: 'g-leaves', level: 2,
      make(r) {
        const degs = [3, 4, 5, 6];
        const counts = degs.map(() => (r.chance(0.6) ? r.int(1, 5) : 0));
        if (counts.every(c => c === 0)) counts[0] = r.int(2, 5);
        const c2 = r.chance(0.4) ? r.int(1, 4) : 0;
        const L = 2 + degs.reduce((s, d, i) => s + (d - 2) * counts[i], 0);
        const named = degs.map((d, i) => [d, counts[i]]).filter(([, c]) => c > 0);
        if (c2) named.push([2, c2]);
        const desc = named.map(([d, c]) => `$${c}$ ${c > 1 ? 'vertices' : 'vertex'} of degree $${d}$`);
        const list = desc.length > 1 ? `${desc.slice(0, -1).join(', ')} and ${desc[desc.length - 1]}` : desc[0];
        const K = named.reduce((s, [, c]) => s + c, 0);
        const S = named.reduce((s, [d, c]) => s + d * c, 0);
        const askV = r.chance(0.35);
        return {
          calc: false,
          prompt: `A tree has ${list}, and every other vertex has degree $1$. How many ${askV ? 'vertices does the tree have altogether' : 'vertices of degree $1$ does it have'}?`,
          answer: {type: 'number', value: askV ? K + L : L},
          hint: 'Let there be $L$ leaves. Use $E = V - 1$ and the handshake lemma.',
          solution: [`With $L$ leaves, $V = ${K} + L$ and, as it is a tree, $E = ${K - 1} + L$.`,
            `The degrees add up to $2E$: $${S} + L = 2(${K - 1} + L) = ${2 * (K - 1)} + 2L$, so $L = ${S - 2 * (K - 1)}$.`,
            askV ? `So the tree has $${K} + ${L} = ${K + L}$ vertices.` : `So there are $${L}$ leaves (check: $2 + \\sum (d - 2) = ${L}$).`]
        };
      }
    },
    {
      // Euler's formula with real polyhedra (prisms, pyramids, bipyramids, antiprisms)
      id: 'g-poly', level: 2,
      make(r) {
        const [name, vef, words] = r.pick(FAMILIES);
        const n = r.int(name === 'bipyramid' ? 4 : 3, 15);
        const [V, E, F] = vef(n);
        const ask = r.pick(['V', 'E', 'F']);
        const given = {V: `$${V}$ vertices`, E: `$${E}$ edges`, F: `$${F}$ faces`};
        const shown = ['V', 'E', 'F'].filter(x => x !== ask).map(x => given[x]).join(' and ');
        const what = {V: 'vertices', E: 'edges', F: 'faces'}[ask];
        const val = {V, E, F}[ask];
        return {
          calc: false,
          prompt: `A convex polyhedron (${words(n)}) has ${shown}. How many ${what} does it have?`,
          answer: {type: 'number', value: val},
          hint: 'Euler’s formula: $V - E + F = 2$.',
          solution: ['For any convex polyhedron, $V - E + F = 2$.',
            ask === 'V' ? `So $V = 2 + E - F = 2 + ${E} - ${F} = ${V}$.` : ask === 'E' ? `So $E = V + F - 2 = ${V} + ${F} - 2 = ${E}$.` : `So $F = 2 - V + E = 2 - ${V} + ${E} = ${F}$.`,
            `Check by counting directly: this solid has $${V}$ vertices, $${E}$ edges and $${F}$ faces.`]
        };
      }
    },
    {
      // Least number of strokes for a grid (optionally with diagonals), degrees computed by brute force
      id: 'g-strokes', level: 2,
      make(r) {
        const m = r.int(1, 5), n = r.int(1, 4), diag = r.chance(0.4);
        const {edges, odd, V} = gridGraph(m, n, diag);
        const strokes = Math.max(1, odd / 2);
        return {
          calc: false,
          prompt: `A grid of $${m} \\times ${n}$ unit squares is drawn${diag ? ', and in every square the diagonal from bottom left to top right is drawn too' : ''}. The figure has $${V}$ vertices and $${edges.length}$ edges. What is the least number of pen strokes needed to draw it, if no edge may be drawn twice?`,
          figure: {view: [-0.5, m + 0.5, -0.5, n + 0.5], equal: true, items: edges.map(([P, Q]) => seg(P, Q, 'blue'))},
          answer: {type: 'number', value: strokes},
          hint: 'Count the vertices of odd degree. Every odd vertex must be the end of a stroke.',
          solution: odd === 0
            ? ['Checking each vertex, every degree is even.', 'The figure is connected with no odd vertices, so it has an Euler circuit.', 'So one stroke draws it: the answer is $1$.']
            : odd === 2
              ? ['Checking each vertex, exactly $2$ have odd degree.', 'A connected figure with exactly two odd vertices has an Euler path from one odd vertex to the other.', 'So one stroke draws it: the answer is $1$.']
              : [`Checking each vertex, exactly $${odd}$ have odd degree.`, `Each odd vertex must be an end of a stroke and a stroke has $2$ ends, so at least $\\tfrac{${odd}}{2} = ${odd / 2}$ strokes are needed.`,
                `They suffice: add $${odd / 2 - 1}$ imaginary edges pairing up all but two odd vertices, draw the Euler path, and lift the pen at each imaginary edge. So the answer is $${strokes}$.`]
        };
      }
    },
    {
      // Spanning trees and forests: E − V + 1 edges to delete, V − c edges in a forest
      id: 'g-forest', level: 2,
      make(r) {
        const kind = r.pick(['delete', 'forest', 'components']);
        const V = r.int(8, 40);
        if (kind === 'delete') {
          const E = r.int(V, Math.min(C2(V), 3 * V));
          return {
            calc: false,
            prompt: `A connected graph has $${V}$ vertices and $${E}$ edges. What is the least number of edges that must be deleted to leave a tree on the same $${V}$ vertices?`,
            answer: {type: 'number', value: E - V + 1},
            hint: 'How many edges does a tree on these vertices have?',
            solution: [`A tree on $${V}$ vertices has $${V - 1}$ edges.`, 'While a cycle remains, deleting one of its edges keeps the graph connected, so we can reach a spanning tree.', `So $${E} - ${V - 1} = ${E - V + 1}$ edges must be deleted.`]
          };
        }
        const c = r.int(2, Math.min(9, V - 2));
        if (kind === 'forest') return {
          calc: false,
          prompt: `A graph with $${V}$ vertices has no cycles and consists of exactly $${c}$ separate connected pieces. How many edges does it have?`,
          answer: {type: 'number', value: V - c},
          hint: 'Each piece is a tree.',
          solution: [`Each piece is a tree, with one edge fewer than its number of vertices.`, `Adding over the $${c}$ pieces: $E = V - ${c}$.`, `So $E = ${V} - ${c} = ${V - c}$.`]
        };
        return {
          calc: false,
          prompt: `A forest (a graph with no cycles) has $${V}$ vertices and $${V - c}$ edges. How many connected pieces does it have?`,
          answer: {type: 'number', value: c},
          hint: 'Each piece is a tree, with one edge fewer than vertices.',
          solution: ['Each piece is a tree, so it has one fewer edge than vertices.', 'So $E = V - (\\text{number of pieces})$.', `The number of pieces is $${V} - ${V - c} = ${c}$.`]
        };
      }
    },
    {
      // Extremal counts: planar, triangle-free (Mantel), disconnected, triangle-free planar
      id: 'g-extremal', level: 3,
      make(r) {
        const kind = r.pick(['planar', 'mantel', 'disconnected', 'planar-bip']);
        const n = r.int(6, 30);
        if (kind === 'planar') return {
          calc: false,
          prompt: `A simple graph with $${n}$ vertices can be drawn in the plane without crossings. What is the largest number of edges it can have?`,
          answer: {type: 'number', value: 3 * n - 6},
          hint: 'Each face has at least $3$ edges and each edge borders at most $2$ faces.',
          solution: ['Counting edge–face incidences, $3F \\le 2E$.', `With Euler’s formula $F = 2 - V + E$: $3(2 - ${n} + E) \\le 2E$, so $E \\le 3 \\times ${n} - 6 = ${3 * n - 6}$.`, `Equality holds for a triangulation (every face a triangle), which exists for every $n \\ge 3$. So the answer is $${3 * n - 6}$.`]
        };
        if (kind === 'planar-bip') return {
          calc: false,
          prompt: `A simple graph with $${n}$ vertices contains no triangle and can be drawn in the plane without crossings. What is the largest number of edges it can have?`,
          answer: {type: 'number', value: 2 * n - 4},
          hint: 'With no triangles, every face has at least $4$ edges.',
          solution: ['Every face now has at least $4$ edges, so $4F \\le 2E$.', `With $F = 2 - V + E$: $2(2 - ${n} + E) \\le E$, so $E \\le 2 \\times ${n} - 4 = ${2 * n - 4}$.`, `$K_{2, ${n - 2}}$ is planar, triangle-free and has $2 \\times ${n - 2} = ${2 * n - 4}$ edges. So the answer is $${2 * n - 4}$.`]
        };
        if (kind === 'disconnected') {
          const sizes = Array.from({length: n - 1}, (_, a) => C2(a + 1) + C2(n - a - 1));
          const best = Math.max(...sizes);
          return {
            calc: false,
            prompt: `A simple graph has $${n}$ vertices and is not connected. What is the largest number of edges it can have?`,
            answer: {type: 'number', value: best},
            hint: 'The vertices split into two groups with no edges between them. Which split allows the most edges?',
            solution: [`The vertices split into groups of sizes $a$ and $${n} - a$ with no edges between, so $E \\le \\binom{a}{2} + \\binom{${n} - a}{2}$.`,
              `This is largest for the most uneven split, $a = 1$: $\\binom{${n - 1}}{2} = ${best}$.`, `$K_{${n - 1}}$ plus an isolated vertex achieves it, so the answer is $${best}$.`]
          };
        }
        const a = Math.floor(n / 2), b = n - a;
        return {
          calc: false,
          prompt: `A simple graph with $${n}$ vertices contains no triangle. What is the largest number of edges it can have?`,
          answer: {type: 'number', value: a * b},
          hint: 'Split the vertices into two nearly equal groups and join every cross pair. Why can you not do better?',
          solution: [`$K_{${a}, ${b}}$ has $${a} \\times ${b} = ${a * b}$ edges and no triangle.`,
            `Mantel’s theorem: for each edge $uv$, $\\deg u + \\deg v \\le ${n}$ (no vertex is joined to both). Summing over edges and using Cauchy–Schwarz gives $E \\le \\tfrac{${n}^2}{4}$.`,
            `So the maximum is $\\lfloor \\tfrac{${n * n}}{4} \\rfloor = ${a * b}$.`]
        };
      }
    },
    {
      // Counting in K_n by brute force: paths of length k between two vertices, cycles of length k, triangles
      id: 'g-kn-count', level: 3,
      make(r) {
        const kind = r.pick(['paths', 'cycles', 'triangles']);
        const n = r.int(kind === 'triangles' ? 6 : 5, kind === 'triangles' ? 15 : 8);
        if (kind === 'paths') {
          const k = r.int(2, Math.min(5, n - 1));
          const val = kPaths(n, k);
          const factors = Array.from({length: k - 1}, (_, i) => n - 2 - i);
          return {
            calc: false,
            prompt: `$A$ and $B$ are two vertices of the complete graph $K_{${n}}$. How many paths from $A$ to $B$ use exactly $${k}$ edges, never visiting a vertex twice?`,
            answer: {type: 'number', value: val},
            hint: `The path visits $${k - 1}$ other vertices in order.`,
            solution: [`The path is $A$, then $${k - 1}$ different vertices from the other $${n - 2}$, in order, then $B$.`, 'In $K_n$ every consecutive pair is joined, so every such order works.', `So there are $${factors.join(' \\times ')} = ${val}$ paths.`]
          };
        }
        if (kind === 'cycles') {
          const k = r.int(4, Math.min(6, n));
          const val = kCycles(n, k);
          let sets = 1;
          for (let i = 0; i < k; i++) sets = (sets * (n - i)) / (i + 1);
          const per = val / sets;
          return {
            calc: false,
            prompt: `How many different cycles of length $${k}$ are there in the complete graph $K_{${n}}$? (Two cycles are the same if they use the same edges.)`,
            answer: {type: 'number', value: val},
            hint: `Choose the $${k}$ vertices, then count the ways to go round them, ignoring the start and the direction.`,
            solution: [`Choose the vertex set: $\\binom{${n}}{${k}} = ${sets}$ ways.`, `Arrange $${k}$ vertices in a cycle: $${k}!$ orders, but each cycle is counted $${k}$ times for the start and $2$ for the direction: $\\tfrac{${k}!}{${2 * k}} = ${per}$.`, `So there are $${sets} \\times ${per} = ${val}$ cycles.`]
          };
        }
        const val = C3(n);
        return {
          calc: false,
          prompt: `$${n}$ points are placed on a circle and every pair is joined by a chord. How many triangles have all three corners at these points?`,
          answer: {type: 'number', value: val},
          hint: 'Each triangle is determined by its three corners.',
          solution: ['In $K_n$ every three vertices are pairwise joined, so they form a triangle.', `So the number of triangles is the number of ways to choose $3$ of the $${n}$ points.`, `$\\binom{${n}}{3} = ${val}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'What is a graph?',
        layout: 'split',
        figure: {view: [-1, 5, -0.9, 4], equal: true},
        beats: [
          {say: 'A graph is a set of dots, called vertices, some of them joined by lines, called edges. Friendships, road maps and tournaments are all graphs.',
            do: [{title: 'Graphs'}, {draw: [{point: [0, 2], id: 'A', label: '$A$', anchor: 'w'}, {point: [2, 3.2], id: 'B', label: '$B$', anchor: 'n'}, {point: [4, 2], id: 'C', label: '$C$', anchor: 'e'}, {point: [3, 0], id: 'D', label: '$D$', anchor: 'se'}, {point: [1, 0], id: 'E', label: '$E$', anchor: 'sw'}]}]},
          {say: 'Here are six edges. The degree of a vertex is the number of edges that meet it.',
            do: [{draw: [seg([0, 2], [2, 3.2], 'blue', 'eAB'), seg([2, 3.2], [4, 2], 'blue', 'eBC'), seg([4, 2], [3, 0], 'blue', 'eCD'), seg([3, 0], [1, 0], 'blue', 'eDE'), seg([1, 0], [0, 2], 'blue', 'eEA'), seg([2, 3.2], [1, 0], 'blue', 'eBE')]}]},
          {say: 'B and E each have three edges. The others have two.',
            do: [{highlight: 'B'}, {highlight: 'E'}, {table: [['$A$', '$B$', '$C$', '$D$', '$E$'], ['$2$', '$3$', '$2$', '$2$', '$3$']], id: 'deg'}]},
          {say: 'Add the degrees: twelve. That is exactly twice the number of edges. Coincidence? Not at all.',
            do: [{math: '2 + 3 + 2 + 2 + 3 = 12 = 2 \\times 6', id: 'sum'}]}
        ]
      },
      {
        chapter: 'The handshake lemma',
        layout: 'board',
        beats: [
          {say: 'Every edge has two ends, so it adds exactly two to the total of the degrees. This is the handshake lemma.',
            do: [{title: 'The handshake lemma'}, {math: '\\sum \\deg(v) = 2E', id: 'hs'}, {box: 'hs'}]},
          {say: 'One consequence: the total is even, so the number of vertices with odd degree is always even.',
            do: [{text: 'Odd vertices come in **pairs**.', tone: 'accent'}]},
          {say: 'Your turn. Can nine people each have exactly three friends among themselves?',
            do: [{try: 'Nine people, each with exactly $3$ friends in the group: possible?', seconds: 7}]},
          {say: 'No. The degrees would add up to twenty seven, which is odd. But the total must be twice the number of friendships.',
            do: [{answer: 'No: $9 \\times 3 = 27$ is odd'}]},
          {say: 'Used the other way, it counts edges. An icosahedron has twelve vertices, each meeting five edges. That is sixty ends, so thirty edges.',
            do: [{math: 'E = \\tfrac{12 \\times 5}{2} = 30', id: 'ico'}]}
        ]
      },
      {
        chapter: 'Complete graphs',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -2.4, 2.6], equal: true},
        beats: [
          {say: 'Join every pair of n vertices and you get the complete graph, K n. Here is K five.',
            do: [{title: 'Complete graphs'}, {draw: [...ngon(5).map((P, i) => ({point: P, id: `k${i}`, color: 'yellow'})),
              ...ngon(5).flatMap((P, i) => ngon(5).slice(i + 1).map((Q, j) => seg(P, Q, 'blue', `kk${i}${j}`)))]}]},
          {say: 'Every vertex has degree n minus one, so the handshake lemma gives n times n minus one, over two edges. For K five, that is ten.',
            do: [{math: 'E(K_n) = \\frac{n(n-1)}{2}, \\quad E(K_5) = 10', id: 'kn'}]},
          {say: 'Any three vertices form a triangle, so K n has n choose three triangles. And a path from A to B with three edges picks two middle vertices in order.',
            do: [{math: '\\#\\triangle = \\tbinom{n}{3}, \\quad K_6: \\ A \\to X \\to Y \\to B: \\ 4 \\times 3 = 12', id: 'tri'}]}
        ]
      },
      {
        chapter: 'Trees',
        layout: 'split',
        figure: {view: [-0.6, 4.6, -0.9, 3.9], equal: true},
        beats: [
          {say: 'A tree is a connected graph with no cycles. Family trees and river systems look like this.',
            do: [{title: 'Trees'}, {draw: [seg([0, 1.5], [2, 2.6], 'green', 't1'), seg([0, 1.5], [2, 0.4], 'green', 't2'), seg([2, 2.6], [4, 3.3], 'green', 't3'), seg([2, 2.6], [4, 2], 'green', 't4'), seg([2, 0.4], [4, 1], 'green', 't5'), seg([2, 0.4], [4, -0.3], 'green', 't6'),
              ...[[0, 1.5], [2, 2.6], [2, 0.4], [4, 3.3], [4, 2], [4, 1], [4, -0.3]].map((P, i) => ({point: P, id: `n${i}`, color: 'yellow'}))]}]},
          {say: 'Grow it one vertex at a time. The first vertex needs no edge, and every new vertex brings exactly one. So a tree always has one edge fewer than vertices.',
            do: [{math: 'E = V - 1', id: 'ev'}, {box: 'ev'}, {text: 'Here: $7$ vertices, $6$ edges.'}]},
          {say: 'Combine with the handshake lemma to count leaves, the vertices of degree one. Each vertex of degree d adds d minus two leaves to the two that every path has.',
            do: [...[3, 4, 5, 6].map(i => ({highlight: `n${i}`})), {math: 'L = 2 + \\sum (d - 2)', id: 'lv'}]},
          {say: 'Your turn. A tree has four vertices of degree three, and all the rest are leaves. How many leaves?',
            do: [{try: 'Four vertices of degree $3$, the rest leaves: how many leaves?', seconds: 7}]},
          {say: 'Two plus four times one: six leaves.',
            do: [{answer: '$L = 2 + 4 \\times 1 = 6$'}]}
        ]
      },
      {
        chapter: 'One stroke',
        layout: 'split',
        figure: {view: [-0.9, 3.9, -0.7, 4], equal: true},
        beats: [
          {say: 'Can you draw this house without lifting your pen, and without going over any line twice?',
            do: [{title: 'Euler paths'}, {draw: houseItems(true)}]},
          {say: 'Each time the pen passes through a vertex, it uses two edges: one in, one out. So every vertex in the middle of the route has even degree.',
            do: [{text: 'Passing through uses edges **in pairs**.'}]},
          {say: 'Only the start and the finish may be odd. All even: you can draw a closed circuit. Exactly two odd: a path from one to the other. More than two: impossible in one stroke.',
            do: [{list: ['$0$ odd: closed circuit', '$2$ odd: path between them', '$2k$ odd: $k$ strokes']}]},
          {say: 'In the house, A and D have degree three, and the rest are even. So start at A and finish at D.',
            do: [{highlight: 'vA'}, {highlight: 'vD'}, {math: '\\deg A = \\deg D = 3', id: 'ad'}]}
        ]
      },
      {
        chapter: 'Euler’s formula',
        layout: 'board',
        beats: [
          {say: 'Draw a connected graph with no crossings. It cuts the plane into faces, and the outside counts too. Then vertices minus edges plus faces is always two.',
            do: [{title: 'Euler’s formula'}, {math: 'V - E + F = 2', id: 'euler'}, {box: 'euler'}]},
          {say: 'The edges and corners of a convex polyhedron form such a graph. Check the cube, tetrahedron and octahedron.',
            do: [{table: [['', '$V$', '$E$', '$F$'], ['cube', '$8$', '$12$', '$6$'], ['tetra', '$4$', '$6$', '$4$'], ['octa', '$6$', '$12$', '$8$']], id: 'tab'}]},
          {say: 'Your turn. A football has twelve pentagons and twenty hexagons. How many vertices does it have?',
            do: [{try: '$12$ pentagons, $20$ hexagons: how many vertices?', seconds: 8}]},
          {say: 'Count edges by faces: sixty plus one hundred and twenty sides, each shared by two faces, gives ninety edges. Then V is two plus ninety minus thirty two: sixty.',
            do: [{answer: '$E = 90$, $V = 2 + 90 - 32 = 60$'}]},
          {say: 'One more consequence. Every face has at least three edges, so a planar graph has at most three V minus six edges. K five has ten, more than nine, so it cannot be drawn without crossings.',
            do: [{clear: 'board'}, {math: 'E \\le 3V - 6', id: 'bd'}, {math: 'K_5: \\ 10 > 9', id: 'k5', note: 'not planar'}]}
        ]
      },
      {
        chapter: 'Two colours and Ramsey',
        layout: 'split',
        figure: {view: [-2.8, 2.8, -2.5, 2.5], equal: true},
        beats: [
          {say: 'A graph is bipartite if two colours can be given to its vertices so that every edge joins different colours. A hexagon works: alternate the colours.',
            do: [{title: 'Colouring and Ramsey'}, {draw: [...ngon(6, 2, 180).map((P, i) => seg(P, ngon(6, 2, 180)[(i + 1) % 6], 'muted', `h${i}`)),
              ...ngon(6, 2, 180).map((P, i) => ({point: P, id: `V${i}`, color: i % 2 ? 'green' : 'yellow', label: `$${'ABCDEF'[i]}$`, anchor: ['w', 'sw', 'se', 'e', 'ne', 'nw'][i]}))]}]},
          {say: 'An odd cycle can never be coloured like this: the colours would clash on the way round. In fact, no odd cycle is exactly the test.',
            do: [{text: 'Bipartite $\\iff$ no odd cycle.', tone: 'accent'}]},
          {say: 'Now a famous fact. Colour every edge between six points red or blue. There is always a triangle of one colour. Look at A: it has five edges.',
            do: [...[0, 1, 2, 3, 4, 5].map(i => ({fade: `h${i}`})), {draw: [seg([-2, 0], ngon(6, 2, 180)[1], 'pink', 'r1'), seg([-2, 0], ngon(6, 2, 180)[2], 'pink', 'r2'), seg([-2, 0], ngon(6, 2, 180)[3], 'pink', 'r3'), seg([-2, 0], ngon(6, 2, 180)[4], 'blue', 'b4'), seg([-2, 0], ngon(6, 2, 180)[5], 'blue', 'b5')]}]},
          {say: 'Five edges, two colours: three of them share a colour. Say A is joined in red to B, C and D.',
            do: [{highlight: 'r1'}, {highlight: 'r2'}, {highlight: 'r3'}]},
          {say: 'If any edge among B, C and D is red, it makes a red triangle with A. If none is, then B, C and D form a blue triangle. Either way, we win.',
            do: [{draw: [seg(ngon(6, 2, 180)[1], ngon(6, 2, 180)[2], 'blue', 'x1'), seg(ngon(6, 2, 180)[2], ngon(6, 2, 180)[3], 'blue', 'x2'), seg(ngon(6, 2, 180)[1], ngon(6, 2, 180)[3], 'blue', 'x3')]}, {math: 'R(3, 3) = 6', id: 'ram'}, {box: 'ram'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. Adding degrees counts every edge twice, so always halve.',
            do: [{title: 'Watch out'}, {math: 'E = \\tfrac{1}{2}\\sum \\deg', id: 'w1'}]},
          {say: 'A tree has one edge fewer than vertices, not the same number.',
            do: [{math: 'E = V - 1', id: 'w2'}]},
          {say: 'And in Euler’s formula, the outside region is a face. Forget it and the cube gives one, not two.',
            do: [{math: '8 - 12 + 6 = 2', id: 'w3', note: 'count the outside'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. The degrees add up to twice the edges, so odd vertices come in pairs. Trees have one edge fewer than vertices.',
            do: [{title: 'Recap'}, {list: ['$\\sum \\deg = 2E$; odd vertices come in pairs', 'Trees: $E = V - 1$', 'One stroke: $0$ or $2$ odd vertices']}]},
          {say: 'One stroke needs nought or two odd vertices. Planar graphs obey V minus E plus F equals two. And six points always hide a one colour triangle.',
            do: [{list: ['$V - E + F = 2$, $E \\le 3V - 6$', '$R(3, 3) = 6$']}]}
        ]
      }
    ]
  }
};
