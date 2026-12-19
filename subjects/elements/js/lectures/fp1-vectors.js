/* Elements lecture: Vectors (Pearson Edexcel 9FM0, Further Pure 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-vectors",
 "viz": [
  "vec",
  {
   "v": [
    [
     3,
     1,
     "a"
    ],
    [
     1,
     2.5,
     "b"
    ]
   ],
   "sum": true,
   "rl": "a + b"
  }
 ],
 "iv": {
  "3": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "4": [
   "vec",
   {
    "v": [
     [
      1,
      1,
      "a"
     ],
     [
      3,
      1.5,
      "r − a"
     ]
    ],
    "rl": "r"
   }
  ],
  "6": [
   "solid",
   {
    "kind": "cuboid"
   }
  ]
 },
 "hook": "So today, we're going to meet a second way to multiply two vectors, and this time the answer is another vector. And by the end, you'll be able to find areas of triangles and volumes of solids in three dimensions in a couple of lines. Think about tightening a bolt with a spanner. You push sideways on the handle, but the bolt moves along its own axis, at right angles to both the handle and your push. That's the vector product at work. Physicists use it for turning forces, and we'll use it for geometry.",
 "ideas": [
  "So what is a cross b? It's a vector at right angles to both a and b. Its length is the length of a, times the length of b, times sine theta. And which way does it point? Use the right-hand rule: curl your fingers from a towards b, and your thumb points along a cross b. Here's the twist. b cross a points the opposite way, so swapping the order changes the sign.",
  "So how do you work it out? Write it like a three by three determinant, with i, j and k along the top row, then a, then b. The first component is a two b three minus a three b two. The second is a three b one minus a one b three. And the third is a one b two minus a two b one. Then check your answer: its scalar product with a, and with b, should both be zero.",
  "Why is it useful? Its length, the length of a times the length of b times sine theta, is exactly the area of the parallelogram with sides a and b. That's base times perpendicular height. So the area of a triangle is half the length of a cross b. Two quick facts: parallel vectors have a zero cross product, and i cross j is k.",
  "Now combine both products. The scalar triple product, a dot, b cross c, is the volume of the parallelepiped built on the three vectors: a slanted box. Take the modulus, because the answer can come out negative. A tetrahedron on the same three edges has one sixth of that volume. And if the triple product is zero, the three vectors are coplanar, so the box is flat.",
  "Here's another way to write a line. If r is on the line through a with direction b, then r minus a is parallel to b. And parallel vectors have a zero cross product. So the line is r minus a, cross b, equals the zero vector. It's especially handy for checking whether a point lies on a line.",
  "Next, some vocabulary. The direction ratios of a line are just the components of its direction: l, m and n. Divide each one by the length of the direction vector, and you get the direction cosines. They're the cosines of the angles the line makes with the x, y and z axes. And here's a neat check: their squares always add up to one.",
  "The vector product makes some old problems quicker. For a plane through a with directions b and c, the normal is b cross c, since it's perpendicular to both. And for two skew lines, b cross d is perpendicular to both directions. So the shortest distance is the part of any joining vector that lies along b cross d. Take the scalar product of the joining vector with b cross d, take the modulus, and divide by the length of b cross d."
 ],
 "trap": "The vector product isn't commutative: b cross a is minus a cross b. Keep the order exactly as the question gives it.",
 "examples": [
  {
   "q": "A tetrahedron has edges $(1, 0, 0)$, $(0, 2, 0)$ and $(1, 1, 3)$ from one vertex. Find its volume.",
   "steps": [
    "\\mathbf b \\times \\mathbf c = (0, 2, 0) \\times (1, 1, 3) = (6, 0, -2)",
    "\\mathbf a \\cdot (\\mathbf b \\times \\mathbf c) = 6",
    "\\text{Volume} = \\tfrac16 \\times 6 = 1"
   ],
   "a": "1"
  },
  {
   "q": "Find a Cartesian equation of the plane through $A(1, 0, 1)$, $B(2, 1, 0)$ and $C(0, 2, 3)$.",
   "steps": [
    "\\overrightarrow{AB} = \\begin{pmatrix} 1 \\\\ 1 \\\\ -1 \\end{pmatrix},\\quad \\overrightarrow{AC} = \\begin{pmatrix} -1 \\\\ 2 \\\\ 2 \\end{pmatrix}",
    "\\overrightarrow{AB} \\times \\overrightarrow{AC} = \\begin{pmatrix} 2 + 2 \\\\ 1 - 2 \\\\ 2 + 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -1 \\\\ 3 \\end{pmatrix}",
    "4x - y + 3z = 4(1) - 0 + 3(1) = 7"
   ],
   "a": "4x - y + 3z = 7",
   "say": [
    "Find two directions in the plane: A B and A C.",
    "Their cross product is a normal: four, minus one, three.",
    "Use point A to find the constant: seven. Check it with B and C."
   ]
  },
  {
   "q": "Find the shortest distance between the skew lines $\\mathbf r = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix} + \\mu\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$.",
   "steps": [
    "\\mathbf b \\times \\mathbf d = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix} \\times \\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ -1 \\\\ 1 \\end{pmatrix}",
    "\\mathbf c - \\mathbf a = \\begin{pmatrix} -1 \\\\ -1 \\\\ 2 \\end{pmatrix},\\quad (\\mathbf c - \\mathbf a) \\cdot (\\mathbf b \\times \\mathbf d) = 1 + 1 + 2 = 4",
    "\\text{distance} = \\dfrac{4}{\\sqrt3} = 2.31"
   ],
   "a": "\\tfrac{4}{\\sqrt3} \\approx 2.31",
   "say": [
    "The cross product of the two directions is perpendicular to both lines: minus one, minus one, one.",
    "Join a point on each line, and take its scalar product with that normal: four.",
    "Divide by the length of the normal, root three: about two point three one."
   ]
  },
  {
   "q": "Write the line through $(1, 2, 3)$ with direction $\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}$ in the form $(\\mathbf r - \\mathbf a) \\times \\mathbf b = \\mathbf 0$, and show that $(5, 0, 5)$ lies on it.",
   "steps": [
    "\\left(\\mathbf r - \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}\\right) \\times \\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix} = \\mathbf 0",
    "\\begin{pmatrix} 5 \\\\ 0 \\\\ 5 \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -2 \\\\ 2 \\end{pmatrix} = 2\\begin{pmatrix} 2 \\\\ -1 \\\\ 1 \\end{pmatrix}",
    "\\text{Parallel to } \\mathbf b, \\text{ so the cross product is } \\mathbf 0"
   ],
   "a": "(5, 0, 5) \\text{ is on the line}",
   "say": [
    "Write the line as r minus a, cross b, equals the zero vector.",
    "Take the point away from a: four, minus two, two, which is twice b.",
    "Parallel vectors have a zero cross product, so the point is on the line."
   ]
  },
  {
   "q": "Find the direction cosines of the line with direction $\\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$, and the angle it makes with the $x$-axis.",
   "steps": [
    "|\\mathbf b| = \\sqrt{4 + 1 + 4} = 3",
    "\\cos\\alpha = \\tfrac23,\\quad \\cos\\beta = -\\tfrac13,\\quad \\cos\\gamma = \\tfrac23",
    "\\alpha = \\arccos\\tfrac23 = 48.2^\\circ"
   ],
   "a": "\\tfrac23,\\ -\\tfrac13,\\ \\tfrac23;\\ 48.2^\\circ",
   "say": [
    "The direction has length three.",
    "Divide each component by three. Check: four ninths plus a ninth plus four ninths is one.",
    "The angle with the x axis has cos two thirds: forty eight point two degrees."
   ]
  },
  {
   "q": "Find $\\mathbf a \\times \\mathbf b$ for $\\mathbf a = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} 4 \\\\ 5 \\\\ 6 \\end{pmatrix}$.",
   "steps": [
    "\\begin{pmatrix} 2 \\cdot 6 - 3 \\cdot 5 \\\\ 3 \\cdot 4 - 1 \\cdot 6 \\\\ 1 \\cdot 5 - 2 \\cdot 4 \\end{pmatrix}",
    "= \\begin{pmatrix} -3 \\\\ 6 \\\\ -3 \\end{pmatrix}"
   ],
   "a": "\\begin{pmatrix} -3 \\\\ 6 \\\\ -3 \\end{pmatrix}"
  },
  {
   "q": "Find the area of the triangle with vertices $A(1, 0, 0)$, $B(0, 2, 0)$ and $C(0, 0, 3)$.",
   "steps": [
    "\\overrightarrow{AB} = (-1, 2, 0),\\quad \\overrightarrow{AC} = (-1, 0, 3)",
    "\\overrightarrow{AB} \\times \\overrightarrow{AC} = (6, 3, 2)",
    "\\text{Area} = \\tfrac12\\sqrt{36 + 9 + 4} = \\tfrac72"
   ],
   "a": "3.5"
  }
 ]
});
/* The video, by hand: short parts, one syllabus point each */
(function () {
  const R = String.raw;
  /* three dimensions drawn flat: x comes out towards you (down and to the left), y goes right, z goes up */
  const P = (v) => [+(v[1] - 0.5 * v[0]).toFixed(3), +(v[2] - 0.35 * v[0]).toFixed(3)];
  const add = (...vs) => vs.reduce((s, v) => [s[0] + v[0], s[1] + v[1], s[2] + v[2]], [0, 0, 0]);
  const axes3 = (n, pre) => [
    {seg: [P([0, 0, 0]), P([n, 0, 0])], id: pre + 'x', color: 'muted'}, {seg: [P([0, 0, 0]), P([0, n, 0])], id: pre + 'y', color: 'muted'}, {seg: [P([0, 0, 0]), P([0, 0, n])], id: pre + 'z', color: 'muted'},
    {label: P([n + 0.3, 0, 0]), text: '$x$', id: pre + 'lx'}, {label: P([0, n + 0.3, 0]), text: '$y$', id: pre + 'ly'}, {label: P([0, 0, n + 0.3]), text: '$z$', id: pre + 'lz'}];
  /* the vector product picture: a along x, b in the floor at angle th to a, a x b straight up, and the parallelogram */
  const A1 = [2, 0, 0], bAt = (deg) => { const t = deg * Math.PI / 180; return [1.5 * Math.cos(t), 1.5 * Math.sin(t), 0]; };
  const cr = (u, v) => [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
  const pgram = (b) => [P([0, 0, 0]), P(A1), P(add(A1, b)), P(b)];
  const turnTo = (deg, dur) => { const b = bAt(deg); return [{animate: {id: 'b', to: {vector: [P([0, 0, 0]), P(b)]}, dur}, at: 0.3}, {animate: {id: 'n', to: {vector: [P([0, 0, 0]), P(cr(A1, b))]}, dur}, at: 0.3}, {animate: {id: 'pg', to: {poly: pgram(b)}, dur}, at: 0.3}]; };
  /* a slanted box on edges a (up), b and c */
  const box = (a, b, c) => { const O = [0, 0, 0], V = [O, b, c, add(b, c)], T = V.map((v) => add(v, a)), E = [];
    [[0, 1], [0, 2], [1, 3], [2, 3]].forEach(([i, j], k) => { E.push([V[i], V[j], 'base' + k]); E.push([T[i], T[j], 'top' + k]); });
    V.forEach((v, k) => E.push([v, T[k], 'up' + k]));
    return E; };
  const boxItems = (a, b, c) => box(a, b, c).map(([p, q, id]) => ({seg: [P(p), P(q)], id, color: /base/.test(id) ? 'blue' : /up/.test(id) ? 'yellow' : 'white'}));
  const boxTo = (a, b, c, dur) => box(a, b, c).map(([p, q, id]) => ({animate: {id, to: {seg: [P(p), P(q)]}, dur}, at: 0.3}));
  const B0 = [2, 0, 0], C0 = [0, 3, 0], Aa = [0.4, 0.6, 2], Ab = [1.2, -0.6, 2];
  /* Part 2: vectors as rows of cells; column k has its centre at cx(k) */
  const cx = (k) => 1.75 + 1.3 * k;
  const cell = (k, y, s, color, id) => ({rect: [[cx(k) - 0.55, y - 0.33], 1.1, 0.66], label: s, color, id});
  const row = (vals, y, color, pre, name) => vals.map((v, k) => cell(k, y, '$' + v + '$', color, pre + k))
    .concat(name ? [{label: [0.5, y], text: name, color, id: pre + 'n'}] : []);
  /* the cross-multiplication for one component, a_j b_k - a_k b_j: an X between the rows at heights ya and yb */
  const X = (j, k, ya, yb, pre) => [{seg: [[cx(j), ya - 0.33], [cx(k), yb + 0.33]], color: 'green', id: pre + 'p'}, {seg: [[cx(k), ya - 0.33], [cx(j), yb + 0.33]], color: 'pink', id: pre + 'm'}];
  const fadeX = (pre, at) => [{fade: pre + 'p', at}, {fade: pre + 'm', at}];
  /* a grey cover over column k, between heights y0 and y1 */
  const covP = (k, y0, y1) => [[cx(k) - 0.62, y0], [cx(k) + 0.62, y0], [cx(k) + 0.62, y1], [cx(k) - 0.62, y1]];
  /* the nine products: row r is a's term, column c is b's term */
  const uc = {i: 'blue', j: 'green', k: 'orange'}, prod = [['0', 'k', '-j'], ['-k', '0', 'i'], ['j', '-i', '0']];
  const ty = (r) => 3.5 - 0.9 * r;
  const pcell = (r, c) => { const p = prod[r][c], u = p.slice(-1);
    return p === '0' ? cell(c, ty(r), '$\\mathbf 0$', 'muted', 'p' + r + c) : cell(c, ty(r), '$' + (p[0] === '-' ? '-' : '') + 'a_' + (r + 1) + 'b_' + (c + 1) + '\\mathbf ' + u + '$', uc[u], 'p' + r + c); };
  const table0 = [...[0, 1, 2].map((c) => ({label: [cx(c), 4.4], text: '$b_' + (c + 1) + '\\mathbf ' + 'ijk'[c] + '$', color: 'green'})),
    ...[0, 1, 2].map((r) => ({label: [0.5, ty(r)], text: '$a_' + (r + 1) + '\\mathbf ' + 'ijk'[r] + '$', color: 'blue'})),
    ...[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => cell(c, ty(r), '', 'muted', 'e' + r + c)))];
  const fill = (cells, at) => cells.flatMap(([r, c], i) => [{fade: 'e' + r + c, at: at + 0.5 * i}, {draw: pcell(r, c), at: at + 0.5 * i}]);
  const sym = (pre, y, color, name, l) => row([l + '_1', l + '_2', l + '_3'], y, color, pre, name);
  /* Part 4: the example box */
  /* Part 3: the example triangle, drawn as a flat sketch with its normal from the middle */
  const T3 = {P: [1.2, 0.4], Q: [4.6, 0.6], R: [2, 2.9], G: [2.6, 1.3]};
  /* Part 7: the example plane, drawn larger */
  const P7 = (v) => { const p = P(v); return [+(1.6 * p[0] - 0.2).toFixed(3), +(1.6 * p[1] + 0.9).toFixed(3)]; };
  const Ea = [2, 1, 0], Eb = [0, 3, 1], Ec = [1, 0, 2];
  /* Part 6: flat axes of our own */
  const ax6 = (pre) => [{seg: [[-0.3, 0], [4, 0]], color: 'muted', id: pre + 'x'}, {seg: [[0, -0.3], [0, 4.4]], color: 'muted', id: pre + 'y'},
    {label: [3.95, -0.3], text: '$x$', color: 'muted', id: pre + 'lx'}, {label: [-0.35, 4.25], text: '$y$', color: 'muted', id: pre + 'ly'}];

  EL.lec.specs['fp1-vectors'].video = { asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    { part: 'The vector product', k: [0], layout: 'split',
      figure: { view: [-2.4, 3, -3.3, 3.3], axes: false, equal: true },
      beats: [
        { say: "So today, we're going to meet a second way to multiply two vectors, and this time the answer is a vector. And by the end, you'll be able to find areas, volumes, and distances in three dimensions in a couple of lines.",
          do: [{title: 'The vector product'}, {draw: axes3(2.6, 'q')}] },
        { say: "Think of a spanner on a bolt. You pull the handle sideways, but the bolt moves along its own axis, at right angles to the handle and to your pull. That's the vector product, at work in every toolbox.",
          do: [{draw: [{circle: [[0, 0], 0.22], id: 'nut', color: 'muted'}, {seg: [[0, 0], [2.2, 0]], id: 'sh', color: 'white', label: 'handle'}, {vector: [[2.2, 0], P([-1, 2.2, 0])], id: 'pull', color: 'green', label: 'pull'}]},
            {draw: {vector: [[0, 0], [0, 2.2]], id: 'bolt', color: 'orange', label: 'the bolt moves'}, at: 3.5}] },
        { say: "Here's a, along the x axis, and b, lying in the floor at an angle theta to it.",
          do: [{fade: 'nut', at: 0}, {fade: 'sh', at: 0}, {fade: 'pull', at: 0}, {fade: 'bolt', at: 0},
            {draw: [{vector: [P([0, 0, 0]), P(A1)], id: 'a', color: 'blue', label: R`$\mathbf a$`}, {vector: [P([0, 0, 0]), P(bAt(30))], id: 'b', color: 'green', label: R`$\mathbf b$`, anchor: 'se'}], at: 0.3}] },
        { say: "The vector product, a cross b, is a vector at right angles to both of them. Here, that means straight up.",
          t: R`$\mathbf a \times \mathbf b$ is perpendicular to both $\mathbf a$ and $\mathbf b$.`,
          do: [{draw: {vector: [P([0, 0, 0]), P(cr(A1, bAt(30)))], id: 'n', color: 'orange', label: R`$\mathbf a \times \mathbf b$`}}, {math: R`\mathbf a \times \mathbf b \perp \mathbf a, \ \mathbf b`, id: 'p1'}] },
        { say: "And its length is the length of a, times the length of b, times sine theta.",
          t: R`$|\mathbf a \times \mathbf b| = |\mathbf a||\mathbf b|\sin\theta$`,
          do: [{math: R`|\mathbf a \times \mathbf b| = |\mathbf a|\,|\mathbf b|\sin\theta`, id: 'p2'}] },
        { say: "Watch it change as b turns. At thirty degrees, sine theta is a half. Open it up to ninety, and the cross product is as long as it gets.",
          do: [{draw: {poly: pgram(bAt(30)), id: 'pg', fill: true, color: 'blue'}}, ...turnTo(90, 2.2)], pause: 0.8 },
        { say: "Keep going to a hundred and fifty, and it shrinks back. And when a and b are parallel, sine theta is zero, so the cross product is the zero vector.",
          do: turnTo(150, 2.2), pause: 0.8 },
        { say: "Notice the shaded parallelogram. Its area grows and shrinks in exactly the same way. Hold on to that. It's the whole of part three.", do: [{highlight: 'p2'}] },
        { say: "So which way is up? Use your right hand. Curl your fingers from a towards b, and your thumb points along a cross b.",
          do: [...turnTo(90, 1.2), {draw: {arc: [[0, 0], 0.75, 215, 360], id: 'curl', color: 'white', label: 'curl', anchor: 's'}, at: 1.6}, {text: 'Right hand: fingers from $\\mathbf a$ to $\\mathbf b$, thumb along $\\mathbf a \\times \\mathbf b$', tone: 'muted'}] },
        { say: "Put it all together, with n hat a unit vector at right angles to both, by the right hand rule.",
          t: R`$\mathbf a \times \mathbf b = |\mathbf a||\mathbf b|\sin\theta\,\hat{\mathbf n}$`,
          do: [{clear: 'board'}, {math: R`\mathbf a \times \mathbf b = |\mathbf a|\,|\mathbf b|\sin\theta\;\hat{\mathbf n}`, id: 'def'}, {box: 'def'}], pause: 1.4 },
        { say: "Now swap the order. Curl your fingers from b to a instead, and your thumb flips over. So b cross a points straight down.",
          do: [{draw: {vector: [P([0, 0, 0]), P([0, 0, -3])], id: 'ba', color: 'pink', label: R`$\mathbf b \times \mathbf a$`}}] },
        { say: "Same length, opposite direction. So b cross a is minus a cross b. Order matters.",
          t: R`$\mathbf b \times \mathbf a = -\,\mathbf a \times \mathbf b$`,
          do: [{math: R`\mathbf b \times \mathbf a = -\,\mathbf a \times \mathbf b`, id: 'anti'}, {box: 'anti'}], pause: 1.2 },
        { say: "Let's try the unit vectors. i cross j: they're at right angles, both of length one, and the right hand rule points up the z axis. So i cross j is k.",
          t: R`$\mathbf i \times \mathbf j = \mathbf k$`,
          do: [{clear: 'figure'}, {draw: [...axes3(2.6, 'u'), {vector: [P([0, 0, 0]), P([1.6, 0, 0])], id: 'ui', color: 'blue', label: R`$\mathbf i$`}, {vector: [P([0, 0, 0]), P([0, 1.6, 0])], id: 'uj', color: 'green', label: R`$\mathbf j$`}]},
            {draw: [{arc: [[0, 0], 0.6, 215, 360], id: 'uc', color: 'white'}, {vector: [P([0, 0, 0]), P([0, 0, 1.6])], id: 'uk', color: 'orange', label: R`$\mathbf i \times \mathbf j = \mathbf k$`}], at: 4},
            {math: R`\mathbf i \times \mathbf j = \mathbf k, \quad \mathbf j \times \mathbf k = \mathbf i, \quad \mathbf k \times \mathbf i = \mathbf j`, id: 'ijk'}] },
        { say: "Going round in the order i, j, k, each pair gives the next. Going backwards gives a minus sign: j cross i is minus k.",
          t: R`Backwards: $\mathbf j \times \mathbf i = -\mathbf k$.`,
          do: [{draw: [{label: [1.9, -1.6], text: R`$\mathbf i$`, color: 'blue', id: 'ci'}, {label: [2.51, -2.65], text: R`$\mathbf j$`, color: 'green', id: 'cj'}, {label: [1.29, -2.65], text: R`$\mathbf k$`, color: 'orange', id: 'ck'},
              {vector: [[2.03, -1.82], [2.38, -2.43]], id: 'c1', color: 'white'}, {vector: [[2.26, -2.65], [1.54, -2.65]], id: 'c2', color: 'white'}, {vector: [[1.42, -2.43], [1.77, -1.82]], id: 'c3', color: 'white'}]},
            {draw: {vector: [P([0, 0, 0]), P([0, 0, -1.6])], id: 'umk', color: 'pink', label: R`$\mathbf j \times \mathbf i = -\mathbf k$`, anchor: 'e', labelAt: 0.8}, at: 3.5},
            {math: R`\mathbf j \times \mathbf i = -\mathbf k`, id: 'ji'}] },
        { say: "And any vector crossed with itself is zero, since the angle is zero. So i cross i is the zero vector.", do: [{math: R`\mathbf a \times \mathbf a = \mathbf 0`, id: 'aa'}] },
        { say: "An example. a has length three and b has length four, with thirty degrees between them. How long is a cross b?",
          t: R`$|\mathbf a| = 3$, $|\mathbf b| = 4$, $\theta = 30^\circ$. Find $|\mathbf a \times \mathbf b|$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {text: R`$|\mathbf a| = 3$, $|\mathbf b| = 4$, $\theta = 30^\circ$: find $|\mathbf a \times \mathbf b|$`, id: 'q'},
            {clear: 'figure'}, {draw: [{poly: [[-2.2, -0.7], [0.05, -0.7], [2.65, 0.8], [0.4, 0.8]], id: 'ep', fill: true, color: 'blue'}, {vector: [[-2.2, -0.7], [0.05, -0.7]], id: 'ea', color: 'blue', label: R`$|\mathbf a| = 3$`, anchor: 's', labelAt: 0.6},
              {vector: [[-2.2, -0.7], [0.4, 0.8]], id: 'eb', color: 'green', label: R`$|\mathbf b| = 4$`, anchor: 'nw', labelAt: 0.5}, {angle: [[0.05, -0.7], [-2.2, -0.7], [0.4, 0.8]], id: 'e30', label: R`$30^\circ$`}]}] },
        { say: "Three times four times sine thirty. Sine thirty is a half, so it's six.",
          t: R`$3 \times 4 \times \sin 30^\circ = 6$`,
          do: [{draw: {seg: [[0.4, 0.8], [0.4, -0.7]], id: 'eh', color: 'yellow', dashed: true, label: R`$4\sin 30^\circ = 2$`}},
            {math: R`|\mathbf a \times \mathbf b| = 3 \times 4 \times \tfrac12 = 6`, id: 'e1'}, {box: 'e1'}, {draw: {label: [-0.9, -1.5], text: R`area $= 3 \times 2 = 6$`, color: 'orange', id: 'e6'}, at: 3}], pause: 1.2 },
        { say: "Your turn. Work out k cross j, and j cross j.", t: R`Your turn: $\mathbf k \times \mathbf j$ and $\mathbf j \times \mathbf j$.`,
          do: [{clear: 'figure'}, {draw: [...axes3(2.6, 't'), {vector: [P([0, 0, 0]), P([0, 0, 1.6])], id: 'tk', color: 'orange', label: R`$\mathbf k$`}, {vector: [P([0, 0, 0]), P([0, 1.6, 0])], id: 'tj', color: 'green', label: R`$\mathbf j$`}]},
            {try: R`Pause the video and try: $\mathbf k \times \mathbf j$ and $\mathbf j \times \mathbf j$.`, seconds: 20}] },
        { say: "j cross k is i, and k cross j goes backwards, so it's minus i. And j cross j is the zero vector.",
          t: R`$\mathbf k \times \mathbf j = -\mathbf i$; $\mathbf j \times \mathbf j = \mathbf 0$.`,
          do: [{draw: [{arc: [[0, 0], 0.6, 0, 90], id: 'tc', color: 'white'}, {vector: [P([0, 0, 0]), P([-1.6, 0, 0])], id: 'ti', color: 'pink', label: R`$\mathbf k \times \mathbf j = -\mathbf i$`, anchor: 'n', labelAt: 1}]},
            {answer: R`$\mathbf k \times \mathbf j = -\mathbf i$, $\ \mathbf j \times \mathbf j = \mathbf 0$`}], pause: 1.4 },
        { say: "The usual slip is treating it like ordinary multiplication, where order doesn't matter. Here it does.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\mathbf b \times \mathbf a = \mathbf a \times \mathbf b`, id: 'bad'}, {strike: 'bad'},
            {clear: 'figure'}, {draw: [{vector: [P([0, 0, 0]), P(A1)], id: 'wa', color: 'blue', label: R`$\mathbf a$`}, {vector: [P([0, 0, 0]), P(bAt(90))], id: 'wb', color: 'green', label: R`$\mathbf b$`},
              {vector: [P([0, 0, 0]), P([0, 0, 2.6])], id: 'wn', color: 'orange', label: R`$\mathbf a \times \mathbf b$`}, {vector: [P([0, 0, 0]), P([0, 0, -2.6])], id: 'wm', color: 'pink', label: R`$\mathbf b \times \mathbf a$`}]}] },
        { say: "So the line to keep. a cross b is perpendicular to both, with length a b sine theta, by the right hand rule. And b cross a is minus a cross b.",
          do: [{text: R`$\mathbf a \times \mathbf b \perp$ both, length $|\mathbf a||\mathbf b|\sin\theta$; $\ \mathbf b \times \mathbf a = -\mathbf a \times \mathbf b$`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 2 */
    { part: 'Working it out in components', k: [1], layout: 'split',
      figure: { view: [-0.2, 5.6, -0.1, 5.1], axes: false, equal: true },
      beats: [
        { say: "Lengths and angles are fine in theory, but in a question you're given components. So how do we find a cross b from them?",
          do: [{title: 'The vector product in components'}, {draw: [...sym('ra', 4.2, 'blue', R`$\mathbf a$`, 'a'), ...sym('rb', 3.2, 'green', R`$\mathbf b$`, 'b')]},
            {draw: {label: [3.05, 1.9], text: R`$\mathbf a \times \mathbf b = \ ?$`, color: 'orange', id: 'r0'}, at: 3}] },
        { say: "Write a as a one i plus a two j plus a three k, and b the same way. Then multiply out the brackets, like any product.",
          t: R`$(a_1\mathbf i + a_2\mathbf j + a_3\mathbf k) \times (b_1\mathbf i + b_2\mathbf j + b_3\mathbf k)$`,
          do: [{math: R`(a_1\mathbf i + a_2\mathbf j + a_3\mathbf k) \times (b_1\mathbf i + b_2\mathbf j + b_3\mathbf k)`, id: 'x0'}, {clear: 'figure'}, {draw: table0, at: 1}] },
        { say: "That's nine products. But three of them are i cross i, j cross j and k cross k, and those are zero.",
          do: [{text: R`$\mathbf i \times \mathbf i = \mathbf j \times \mathbf j = \mathbf k \times \mathbf k = \mathbf 0$`, tone: 'muted'}, ...fill([[0, 0], [1, 1], [2, 2]], 2.5)] },
        { say: "The k terms come from i cross j, which is k, and j cross i, which is minus k. So the k component is a one b two minus a two b one.",
          t: R`$a_1b_2\,\mathbf i \times \mathbf j + a_2b_1\,\mathbf j \times \mathbf i = (a_1b_2 - a_2b_1)\mathbf k$`,
          do: [...fill([[0, 1]], 1.5), ...fill([[1, 0]], 4), {math: R`a_1b_2\,\mathbf k - a_2b_1\,\mathbf k = (a_1b_2 - a_2b_1)\,\mathbf k`, id: 'x1', at: 6}] },
        { say: "The other two come out the same way. Here's the full result.",
          do: [...fill([[1, 2], [2, 1], [0, 2], [2, 0]], 0), {math: R`\mathbf a \times \mathbf b = \begin{pmatrix} a_2b_3 - a_3b_2 \\ a_3b_1 - a_1b_3 \\ a_1b_2 - a_2b_1 \end{pmatrix}`, id: 'full', at: 1.5}, {box: 'full', at: 2.2}], pause: 1.4 },
        { say: "There's a pattern. For the first component, cover the first row, and cross multiply the two and three entries. For the second, start at three and go round to one. For the third, one and two.",
          do: [{highlight: 'full'}, {clear: 'figure'}, {draw: [...sym('ra', 4.2, 'blue', R`$\mathbf a$`, 'a'), ...sym('rb', 3.2, 'green', R`$\mathbf b$`, 'b')]},
            {draw: [{poly: covP(0, 2.8, 4.6), id: 'cov', fill: true, color: 'muted'}, ...X(1, 2, 4.2, 3.2, 'x1'), {label: [3.05, 2.2], text: R`1st: $a_2b_3 - a_3b_2$`, id: 'f1'}], at: 1.2},
            ...fadeX('x1', 6.4), {animate: {id: 'cov', to: {poly: covP(1, 2.8, 4.6)}, dur: 0.6}, at: 6.4}, {draw: [...X(2, 0, 4.2, 3.2, 'x2'), {label: [3.05, 1.5], text: R`2nd: $a_3b_1 - a_1b_3$`, id: 'f2'}], at: 6.8},
            ...fadeX('x2', 10.2), {animate: {id: 'cov', to: {poly: covP(2, 2.8, 4.6)}, dur: 0.6}, at: 10.2}, {draw: [...X(0, 1, 4.2, 3.2, 'x3'), {label: [3.05, 0.8], text: R`3rd: $a_1b_2 - a_2b_1$`, id: 'f3'}], at: 10.6}] },
        { say: "Another way to remember it: write it as a determinant, with i, j and k across the top, then a, then b. Expand along the top row.",
          do: [{clear: 'board'}, {math: R`\mathbf a \times \mathbf b = \begin{vmatrix} \mathbf i & \mathbf j & \mathbf k \\ a_1 & a_2 & a_3 \\ b_1 & b_2 & b_3 \end{vmatrix}`, id: 'det'},
            {clear: 'figure'}, {draw: [...row([R`\mathbf i`, R`\mathbf j`, R`\mathbf k`], 4.2, 'orange', 'rh'), ...sym('ra', 3.2, 'blue', R`$\mathbf a$`, 'a'), ...sym('rb', 2.2, 'green', R`$\mathbf b$`, 'b')]}] },
        { say: "Careful with the middle term. A determinant expansion puts a minus sign on it, and that's what gives a three b one minus a one b three.",
          do: [{text: 'The middle term carries a minus sign', tone: 'muted'}, {draw: [{label: [cx(0), 4.85], text: '$+$', color: 'muted', id: 'sg0'}, {label: [cx(1), 4.85], text: '$-$', color: 'pink', id: 'sg1'}, {label: [cx(2), 4.85], text: '$+$', color: 'muted', id: 'sg2'}]},
            {draw: [{poly: covP(1, 1.8, 3.6), id: 'cvm', fill: true, color: 'muted'}, ...X(0, 2, 3.2, 2.2, 'xm'), {label: [3.05, 1.1], text: R`$-(a_1b_3 - a_3b_1) = a_3b_1 - a_1b_3$`, id: 'fm'}], at: 3}] },
        { say: "Let's do one. a is one, two, three and b is four, five, six.", t: R`$\mathbf a = (1, 2, 3)$, $\mathbf b = (4, 5, 6)$`,
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`\mathbf a = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}, \ \mathbf b = \begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}`, id: 'q'},
            {clear: 'figure'}, {draw: [...row([1, 2, 3], 4.2, 'blue', 'na', R`$\mathbf a$`), ...row([4, 5, 6], 3.2, 'green', 'nb', R`$\mathbf b$`)]}] },
        { say: "First component: two times six, minus three times five. Twelve minus fifteen, minus three.", t: R`$2 \times 6 - 3 \times 5 = -3$`,
          do: [{draw: [{poly: covP(0, 2.8, 4.6), id: 'ncv', fill: true, color: 'muted'}, ...X(1, 2, 4.2, 3.2, 'n1')]}, {math: R`2(6) - 3(5) = -3`, id: 'c1'},
            {draw: [cell(0, 1.8, '$-3$', 'orange', 'nr0'), {label: [0.5, 1.8], text: R`$\mathbf a \times \mathbf b$`, color: 'orange', id: 'nrn'}], at: 3.5}] },
        { say: "Second: three times four, minus one times six. Twelve minus six, six.", t: R`$3 \times 4 - 1 \times 6 = 6$`,           do: [...fadeX('n1', 0), {animate: {id: 'ncv', to: {poly: covP(1, 2.8, 4.6)}, dur: 0.5}, at: 0}, {draw: X(2, 0, 4.2, 3.2, 'n2'), at: 0.4}, {math: R`3(4) - 1(6) = 6`, id: 'c2'}, {draw: cell(1, 1.8, '$6$', 'orange', 'nr1'), at: 3.5}] },
        { say: "Third: one times five, minus two times four. Five minus eight, minus three.", t: R`$1 \times 5 - 2 \times 4 = -3$`,           do: [...fadeX('n2', 0), {animate: {id: 'ncv', to: {poly: covP(2, 2.8, 4.6)}, dur: 0.5}, at: 0}, {draw: X(0, 1, 4.2, 3.2, 'n3'), at: 0.4}, {math: R`1(5) - 2(4) = -3`, id: 'c3'}, {draw: cell(2, 1.8, '$-3$', 'orange', 'nr2'), at: 3.5}] },
        { say: "So a cross b is minus three, six, minus three.",           do: [...fadeX('n3', 0), {fade: 'ncv', at: 0}, {math: R`\mathbf a \times \mathbf b = \begin{pmatrix} -3 \\ 6 \\ -3 \end{pmatrix}`, id: 'ans'}, {box: 'ans'},
            {draw: {rect: [[cx(0) - 0.7, 1.35], 4.0, 0.9], id: 'nbox', color: 'yellow'}, at: 0.8}], pause: 1.2 },
        { say: "Now always check it. It should be perpendicular to both, so its dot product with each should be zero. With a: minus three plus twelve minus nine, zero. With b: minus twelve plus thirty minus eighteen, zero. Good.",
          t: R`Check: $(-3, 6, -3) \cdot (1, 2, 3) = 0$ and $(-3, 6, -3) \cdot (4, 5, 6) = 0$.`,
          do: [{text: R`Check: $-3 + 12 - 9 = 0$, $\ -12 + 30 - 18 = 0$ ✓`, tone: 'good'},
            {draw: {label: [3.05, 0.8], text: R`with $\mathbf a$: $-3 + 12 - 9 = 0$`, color: 'green', id: 'ck1'}, at: 3},
            {draw: {label: [3.05, 0.2], text: R`with $\mathbf b$: $-12 + 30 - 18 = 0$`, color: 'green', id: 'ck2'}, at: 8}] },
        { say: "That check takes ten seconds, and it catches nearly every slip.",
          do: [{highlight: 'ck1'}, {highlight: 'ck2'}, {text: R`Perpendicular to both ✓`, tone: 'good'}] },
        { say: "Your turn. Find two, minus one, nought, cross one, three, two. Then check it.",
          t: R`Your turn: $(2, -1, 0) \times (1, 3, 2)$.`,
          do: [{clear: 'board'}, {clear: 'figure'}, {draw: [...row([2, -1, 0], 4.2, 'blue', 'ya', R`$\mathbf a$`), ...row([1, 3, 2], 3.2, 'green', 'yb', R`$\mathbf b$`),
              ...[0, 1, 2].map((k) => cell(k, 1.8, '$?$', 'muted', 'yq' + k)), {label: [0.5, 1.8], text: R`$\mathbf a \times \mathbf b$`, color: 'orange', id: 'yn'}]},
            {try: R`Pause the video and try: $\begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix} \times \begin{pmatrix} 1 \\ 3 \\ 2 \end{pmatrix}$, then check it.`, seconds: 40}] },
        { say: "Minus one times two, minus nought, is minus two. Nought times one, minus two times two, is minus four. Two times three, minus minus one times one, is seven. So minus two, minus four, seven. And both dot products come to zero.",
          t: R`$(-2, -4, 7)$; check: $-4 + 4 + 0 = 0$ and $-2 - 12 + 14 = 0$.`,
          do: [{answer: R`$\begin{pmatrix} -2 \\ -4 \\ 7 \end{pmatrix}$`},
            {fade: 'yq0', at: 0}, {draw: cell(0, 1.8, '$-2$', 'orange', 'yr0'), at: 0.2}, {fade: 'yq1', at: 4}, {draw: cell(1, 1.8, '$-4$', 'orange', 'yr1'), at: 4.2},
            {fade: 'yq2', at: 7.5}, {draw: cell(2, 1.8, '$7$', 'orange', 'yr2'), at: 7.7},
            {draw: [{label: [3.05, 0.8], text: R`with $\mathbf a$: $-4 + 4 + 0 = 0$`, color: 'green', id: 'yk1'}, {label: [3.05, 0.2], text: R`with $\mathbf b$: $-2 - 12 + 14 = 0$`, color: 'green', id: 'yk2'}], at: 13}], pause: 1.4 },
        { say: "Where it goes wrong: the middle component. Writing a one b three minus a three b one flips its sign.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`a_1b_3 - a_3b_1`, id: 'bad'}, {strike: 'bad'}, {math: R`a_3b_1 - a_1b_3`, id: 'ok'}, {highlight: 'ok'},
            {clear: 'figure'}, {draw: [...sym('wa', 4.2, 'blue', R`$\mathbf a$`, 'a'), ...sym('wb', 3.2, 'green', R`$\mathbf b$`, 'b'), {poly: covP(1, 2.8, 4.6), id: 'wcv', fill: true, color: 'muted'}, ...X(2, 0, 4.2, 3.2, 'wx'),
              {label: [3.05, 1.9], text: R`not $a_1b_3 - a_3b_1$`, color: 'pink', id: 'wbad'}, {label: [3.05, 1.2], text: R`middle: $a_3b_1 - a_1b_3$`, color: 'green', id: 'wok'}]}] },
        { say: "So the line to keep. Cross multiply in the cyclic order two three, three one, one two, and check your answer is perpendicular to both vectors.",
          do: [{text: R`$(a_2b_3 - a_3b_2,\ a_3b_1 - a_1b_3,\ a_1b_2 - a_2b_1)$, then check both dot products are $0$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 3 */
    { part: 'Areas of parallelograms and triangles', k: [2], layout: 'split',
      figure: { view: [-0.6, 6.4, -0.8, 3.6], axes: false, equal: true },
      beats: [
        { say: "Back to that shaded parallelogram from part one. Why does its area match the length of a cross b?",
          do: [{title: 'Areas'}, {draw: [{poly: [[0, 0], [4, 0], [5.5, 2.5], [1.5, 2.5]], id: 'pg', fill: true, color: 'blue'}, {vector: [[0, 0], [4, 0]], id: 'a', color: 'blue', label: R`$\mathbf a$`}, {vector: [[0, 0], [1.5, 2.5]], id: 'b', color: 'green', label: R`$\mathbf b$`, anchor: 'w'}]}] },
        { say: "The area of a parallelogram is its base times its perpendicular height. The base is the length of a.",
          do: [{math: R`\text{Area} = \text{base} \times \text{height}`, id: 'r1'}] },
        { say: "And the height? Drop a perpendicular from the end of b. In this right angled triangle, the height is the length of b times sine theta.",
          t: R`The height is $|\mathbf b|\sin\theta$.`,
          do: [{draw: [{seg: [[1.5, 2.5], [1.5, 0]], id: 'h', color: 'yellow', dashed: true, label: R`$|\mathbf b|\sin\theta$`}, {angle: [[4, 0], [0, 0], [1.5, 2.5]], id: 'th', label: R`$\theta$`}]}] },
        { say: "So the area is the length of a times the length of b times sine theta. And that's exactly the length of a cross b.",
          t: R`Area $= |\mathbf a||\mathbf b|\sin\theta = |\mathbf a \times \mathbf b|$`,
          do: [{replace: 'r1', math: R`\text{Area} = |\mathbf a|\,|\mathbf b|\sin\theta = |\mathbf a \times \mathbf b|`}, {box: 'r1'}], pause: 1.4 },
        { say: "Now cut the parallelogram along a diagonal. You get two identical triangles. So a triangle with sides a and b has half the area.",
          do: [{draw: {poly: [[0, 0], [4, 0], [1.5, 2.5]], id: 'tri', fill: true, color: 'orange'}}, {math: R`\text{Triangle} = \tfrac12|\mathbf a \times \mathbf b|`, id: 'r2'}, {box: 'r2'}], pause: 1.2 },
        { say: "One catch. a and b must be two sides from the same corner. If you're given three points, P, Q and R, find P Q and P R first.",
          t: R`Given points $P$, $Q$, $R$: use $\overrightarrow{PQ}$ and $\overrightarrow{PR}$.`,
          do: [{fade: 'a', at: 0}, {fade: 'b', at: 0}, {fade: 'h', at: 0}, {fade: 'th', at: 0},
            {draw: [{point: [0, 0], id: 'P', label: '$P$', anchor: 'sw'}, {point: [4, 0], id: 'Q', label: '$Q$', anchor: 'se'}, {point: [1.5, 2.5], id: 'R', label: '$R$', anchor: 'n'}], at: 0.3},
            {draw: [{vector: [[0, 0], [4, 0]], id: 'PQ', color: 'blue', label: R`$\overrightarrow{PQ}$`}, {vector: [[0, 0], [1.5, 2.5]], id: 'PR', color: 'green', label: R`$\overrightarrow{PR}$`}], at: 5},
            {text: R`From points: use $\overrightarrow{PQ}$ and $\overrightarrow{PR}$, two sides from one corner`, tone: 'muted'}] },
        { say: "Let's do one. Find the area of the triangle with vertices P, one, one, nought; Q, three, one, one; and R, one, four, two.",
          t: R`Find the area of the triangle $P(1, 1, 0)$, $Q(3, 1, 1)$, $R(1, 4, 2)$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {text: R`Area of triangle $P(1, 1, 0)$, $Q(3, 1, 1)$, $R(1, 4, 2)$`, id: 'q'},
            {clear: 'figure'}, {draw: [{poly: [T3.P, T3.Q, T3.R], id: 'et', color: 'white'}, {point: T3.P, id: 'eP', label: '$P(1, 1, 0)$', anchor: 'sw'},
              {point: T3.Q, id: 'eQ', label: '$Q(3, 1, 1)$', anchor: 'se'}, {point: T3.R, id: 'eR', label: '$R(1, 4, 2)$', anchor: 'nw'}]}] },
        { say: "P Q is Q minus P: two, nought, one. And P R is nought, three, two.", t: R`$\overrightarrow{PQ} = (2, 0, 1)$, $\overrightarrow{PR} = (0, 3, 2)$`,
          do: [{draw: {vector: [T3.P, T3.Q], id: 'ePQ', color: 'blue', label: '$(2, 0, 1)$', anchor: 's', labelAt: 0.5}}, {draw: {vector: [T3.P, T3.R], id: 'ePR', color: 'green', label: '$(0, 3, 2)$', anchor: 'w', labelAt: 0.5}, at: 2.5},
            {math: R`\overrightarrow{PQ} = \begin{pmatrix} 2 \\ 0 \\ 1 \end{pmatrix}, \ \overrightarrow{PR} = \begin{pmatrix} 0 \\ 3 \\ 2 \end{pmatrix}`, id: 's1'}] },
        { say: "Cross them. Nought times two minus one times three, minus three. One times nought minus two times two, minus four. Two times three minus nought, six.",
          t: R`$\overrightarrow{PQ} \times \overrightarrow{PR} = (-3, -4, 6)$`,
          do: [{math: R`\overrightarrow{PQ} \times \overrightarrow{PR} = \begin{pmatrix} -3 \\ -4 \\ 6 \end{pmatrix}`, id: 's2'},
            {draw: {vector: [T3.G, [2.6, 3.4]], id: 'eN', color: 'orange', label: '$(-3, -4, 6)$', anchor: 'e', labelAt: 1}, at: 1}] },
        { say: "Its length is the root of nine plus sixteen plus thirty six, root sixty one.", t: R`$\sqrt{9 + 16 + 36} = \sqrt{61}$`,
          do: [{math: R`\left|\overrightarrow{PQ} \times \overrightarrow{PR}\right| = \sqrt{61}`, id: 's3'}, {draw: {label: [3.95, 2.95], text: R`length $\sqrt{61}$`, color: 'orange', id: 'eL'}, at: 1.5}] },
        { say: "And the triangle is half of that: root sixty one over two, about three point nine one.", t: R`Area $= \frac{\sqrt{61}}{2} \approx 3.91$`,
          do: [{draw: {poly: [T3.P, T3.Q, T3.R], id: 'etf', fill: true, color: 'orange'}}, {draw: {label: [4.75, 1.9], text: R`area $\approx 3.91$`, color: 'orange', id: 'eA'}, at: 1.5},
            {math: R`\text{Area} = \tfrac12\sqrt{61} \approx 3.91`, id: 's4'}, {box: 's4'}], pause: 1.4 },
        { say: "Your turn. Find the area of the parallelogram with sides one, one, nought and nought, one, one.",
          t: R`Your turn: the area of the parallelogram with sides $(1, 1, 0)$ and $(0, 1, 1)$.`,
          do: [{clear: 'board'}, {clear: 'figure'}, {draw: [{poly: [[1.5, 0.5], [4, 0.2], [5.1, 2.3], [2.6, 2.6]], id: 'yp', color: 'white'},
              {vector: [[1.5, 0.5], [4, 0.2]], id: 'yu', color: 'blue', label: '$(1, 1, 0)$', anchor: 's'}, {vector: [[1.5, 0.5], [2.6, 2.6]], id: 'yv', color: 'green', label: '$(0, 1, 1)$', anchor: 'w'}]},
            {try: R`Pause the video and try: the area of the parallelogram with sides $\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ and $\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$.`, seconds: 35}] },
        { say: "The cross product is one, minus one, one. Its length is root three, and for a parallelogram there's no half. So the area is root three.",
          t: R`$(1, -1, 1)$, so the area is $\sqrt3$.`,
          do: [{draw: {vector: [[3.3, 1.4], [3.3, 3.4]], id: 'yn', color: 'orange', label: '$(1, -1, 1)$', anchor: 'e', labelAt: 1}}, {draw: [{poly: [[1.5, 0.5], [4, 0.2], [5.1, 2.3], [2.6, 2.6]], id: 'ypf', fill: true, color: 'blue'}, {label: [4.0, 1.0], text: R`area $\sqrt3$`, id: 'ypl'}], at: 3},
            {answer: R`$\sqrt3 \approx 1.73$`}], pause: 1.4 },
        { say: "Two slips to watch. Forgetting the half for a triangle, or putting it in for a parallelogram. And crossing the position vectors of the points, instead of the sides.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\tfrac12|\mathbf p \times \mathbf q|`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac12\left|\overrightarrow{PQ} \times \overrightarrow{PR}\right|`, id: 'ok'}, {highlight: 'ok'},
            {clear: 'figure'}, {draw: [{poly: [[2.5, 0.4], [5.6, 0.9], [3.6, 3.0]], id: 'wt', fill: true, color: 'orange'}, {point: [0, 0], id: 'wO', label: '$O$', anchor: 'sw'},
              {vector: [[0, 0], [2.5, 0.4]], id: 'wp', color: 'pink', dashed: true, label: R`$\mathbf p$`}, {vector: [[0, 0], [5.6, 0.9]], id: 'wq', color: 'pink', dashed: true, label: R`$\mathbf q$`},
              {vector: [[2.5, 0.4], [5.6, 0.9]], id: 'wPQ', color: 'green', label: R`$\overrightarrow{PQ}$`}, {vector: [[2.5, 0.4], [3.6, 3.0]], id: 'wPR', color: 'green', label: R`$\overrightarrow{PR}$`}]}] },
        { say: "So the line to keep. The parallelogram on a and b has area equal to the length of a cross b, and the triangle has half of it.",
          do: [{text: R`Parallelogram $|\mathbf a \times \mathbf b|$, triangle $\tfrac12|\mathbf a \times \mathbf b|$, with $\mathbf a$, $\mathbf b$ two sides from one corner.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 4 */
    { part: 'The scalar triple product and volume', k: [3], layout: 'split',
      figure: { view: [-2.6, 4, -1.2, 3.4], axes: false, equal: true },
      beats: [
        { say: "Areas come from the cross product. So what about volumes? Let's build a slanted box, called a parallelepiped, on three edges, a, b and c.",
          do: [{title: 'The scalar triple product'}, {draw: boxItems(Aa, B0, C0)}] },
        { say: "The base is the parallelogram on b and c, in blue. Its area is the length of b cross c.", t: R`Base area $= |\mathbf b \times \mathbf c|$`,
          do: [{draw: {poly: [P([0, 0, 0]), P(B0), P(add(B0, C0)), P(C0)], id: 'bf', fill: true, color: 'blue'}}, {math: R`\text{base} = |\mathbf b \times \mathbf c|`, id: 'v1'}] },
        { say: "And b cross c points straight out of the base, at right angles to it.",
          do: [{draw: {vector: [P(B0), P([2, 0, 3.4])], id: 'nrm', color: 'orange', label: R`$\mathbf b \times \mathbf c$`}}] },
        { say: "The volume is the base times the perpendicular height. And the height is how far a reaches in the direction of b cross c.",
          do: [{draw: {seg: [P(Aa), P([Aa[0], Aa[1], 0])], id: 'ht', color: 'pink', dashed: true, label: 'height'}}] },
        { say: "Here's a nice way to see it. Slide the top of the box sideways. The base and the height don't change, so the volume doesn't either.",
          do: [...boxTo(Ab, B0, C0, 2.5), {animate: {id: 'ht', to: {seg: [P(Ab), P([Ab[0], Ab[1], 0])]}, dur: 2.5}, at: 0.3}], pause: 1 },
        { say: "So only the part of a along b cross c counts. That's the length of a, times the cosine of the angle between a and b cross c.",
          do: [...boxTo(Aa, B0, C0, 1.5), {animate: {id: 'ht', to: {seg: [P(Aa), P([Aa[0], Aa[1], 0])]}, dur: 1.5}, at: 0.3},
            {draw: [{seg: [P([0, 0, 0]), P([0, 0, 2.3])], id: 'up', color: 'orange', dashed: true}, {angle: [P([0, 0, 2.3]), P([0, 0, 0]), P(Aa)], id: 'phi', color: 'orange', label: R`$\phi$`}], at: 2.2}] },
        { say: "Put it together. Volume equals the length of b cross c, times the length of a, times cos phi. And that's just the dot product of a with b cross c.",
          t: R`$V = |\mathbf b \times \mathbf c|\,|\mathbf a|\cos\phi = \mathbf a \cdot (\mathbf b \times \mathbf c)$`,
          do: [{math: R`V = |\mathbf a|\,|\mathbf b \times \mathbf c|\cos\phi = \left|\mathbf a \cdot (\mathbf b \times \mathbf c)\right|`, id: 'v2'}, {box: 'v2'}], pause: 1.4 },
        { say: "It's called the scalar triple product. Take the modulus, because if a points to the other side of the base, the dot product comes out negative.", do: [{highlight: 'v2'}] },
        { say: "A tetrahedron on the same three edges, a pyramid with a triangle for its base, has a sixth of the volume. Half from the triangle, and a third from the pyramid.",
          t: R`Tetrahedron: $V = \frac16|\mathbf a \cdot (\mathbf b \times \mathbf c)|$, since $\frac12 \times \frac13 = \frac16$.`,
          do: [{math: R`V_{\text{tet}} = \tfrac16\left|\mathbf a \cdot (\mathbf b \times \mathbf c)\right|`, id: 'v3'}, {box: 'v3'}], pause: 1.2 },
        { say: "And if the triple product is zero? Then the box is flat. The three vectors lie in one plane: they're coplanar.",
          do: [{fade: 'phi', at: 0}, {fade: 'up', at: 0}, ...boxTo([1, 1.5, 0], B0, C0, 2), {animate: {id: 'ht', to: {seg: [P([1, 1.5, 0]), P([1, 1.5, 0])]}, dur: 2}, at: 0.3},
            {text: R`$\mathbf a \cdot (\mathbf b \times \mathbf c) = 0$: coplanar`, tone: 'muted'}] },
        { say: "Example. Find the volume of the parallelepiped on a, two, one, nought; b, nought, three, one; and c, one, nought, two.",
          t: R`Volume on $\mathbf a = (2, 1, 0)$, $\mathbf b = (0, 3, 1)$, $\mathbf c = (1, 0, 2)$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {text: R`$\mathbf a = (2, 1, 0)$, $\mathbf b = (0, 3, 1)$, $\mathbf c = (1, 0, 2)$`, id: 'q'},
            {clear: 'figure'}, {draw: [...boxItems(Ea, Eb, Ec), {label: [0.3, -0.4], text: R`$\mathbf a$`, color: 'yellow', id: 'la'}, {label: [3.35, 0.85], text: R`$\mathbf b$`, color: 'blue', id: 'lb'}, {label: [-0.85, 1.6], text: R`$\mathbf c$`, color: 'blue', id: 'lc'}]}] },
        { say: "b cross c first. Three times two minus one times nought, six. One times one minus nought times two, one. Nought minus three times one, minus three.",
          t: R`$\mathbf b \times \mathbf c = (6, 1, -3)$`,
          do: [{math: R`\mathbf b \times \mathbf c = \begin{pmatrix} 6 \\ 1 \\ -3 \end{pmatrix}`, id: 'e1'}, {draw: {vector: [P([0, 0, 0]), P([1.2, 0.2, -0.6])], id: 'en', color: 'orange', label: '$(6, 1, -3)$'}, at: 1}] },
        { say: "Then dot with a. Two times six, plus one times one, plus nought. Thirteen.", t: R`$\mathbf a \cdot (6, 1, -3) = 12 + 1 + 0 = 13$`,
          do: [{highlight: 'up0'}, {highlight: 'en'}, {math: R`\mathbf a \cdot (\mathbf b \times \mathbf c) = 12 + 1 + 0 = 13`, id: 'e2'}] },
        { say: "So the volume is thirteen. And a tetrahedron on the same edges would have thirteen sixths.",           do: [{draw: {label: [3.0, -0.45], text: R`$V = 13$`, color: 'yellow', id: 'eV'}}, {math: R`V = 13, \quad V_{\text{tet}} = \tfrac{13}{6}`, id: 'e3'}, {box: 'e3'},
            {draw: [{poly: [P(Ea), P(Eb), P(Ec)], id: 'eT', fill: true, color: 'orange'}, {label: [3.0, -1.0], text: R`tetrahedron $\tfrac{13}{6}$`, color: 'orange', id: 'eTl'}], at: 2.5}], pause: 1.4 },
        { say: "By the way, the triple product is also the determinant with rows a, b and c. Same thirteen. Use whichever you find quicker.",
          do: [{math: R`\begin{vmatrix} 2 & 1 & 0 \\ 0 & 3 & 1 \\ 1 & 0 & 2 \end{vmatrix} = 13`, id: 'e4'}] },
        { say: "Your turn. A tetrahedron has vertices A, one, nought, one; B, two, one, one; C, one, two, two; and D, three, nought, four. Find its volume.",
          t: R`Your turn: the volume of the tetrahedron $A(1, 0, 1)$, $B(2, 1, 1)$, $C(1, 2, 2)$, $D(3, 0, 4)$.`,
          do: [{clear: 'board'}, {clear: 'figure'}, {draw: [
              {seg: [[0.4, 0.28], [1, -0.14]], id: 'tAB', color: 'white'}, {seg: [[0.4, 0.28], [2.8, 1.48]], id: 'tAC', color: 'white'}, {seg: [[0.4, 0.28], [-0.8, 3.04]], id: 'tAD', color: 'white'},
              {seg: [[1, -0.14], [2.8, 1.48]], id: 'tBC', color: 'white'}, {seg: [[1, -0.14], [-0.8, 3.04]], id: 'tBD', color: 'white'}, {seg: [[2.8, 1.48], [-0.8, 3.04]], id: 'tCD', color: 'white'},
              {label: [0.1, 0.2], text: '$A$', id: 'tA'}, {label: [1.2, -0.42], text: '$B$', id: 'tB'}, {label: [3.1, 1.5], text: '$C$', id: 'tC'}, {label: [-1.05, 3.15], text: '$D$', id: 'tD'}]},
            {try: R`Pause the video and try: the volume of the tetrahedron $A(1, 0, 1)$, $B(2, 1, 1)$, $C(1, 2, 2)$, $D(3, 0, 4)$.`, seconds: 50}] },
        { say: "The edges from A are one, one, nought; nought, two, one; and two, nought, three. A C cross A D is six, two, minus four, and A B dotted with that is eight. So the volume is eight sixths, four thirds.",
          t: R`$\overrightarrow{AC} \times \overrightarrow{AD} = (6, 2, -4)$, $\overrightarrow{AB} \cdot (6, 2, -4) = 8$, $V = \frac86 = \frac43$.`,
          do: [{draw: [{vector: [[0.4, 0.28], [1, -0.14]], id: 'aAB', color: 'blue'}, {vector: [[0.4, 0.28], [2.8, 1.48]], id: 'aAC', color: 'green'}, {vector: [[0.4, 0.28], [-0.8, 3.04]], id: 'aAD', color: 'yellow'}]},
            {draw: {label: [3.0, 0.25], text: R`$V = \tfrac16 \times 8 = \tfrac43$`, color: 'orange', id: 'aV'}, at: 9}, {answer: R`$\tfrac16 \times 8 = \tfrac43$`}], pause: 1.4 },
        { say: "Slips to avoid: forgetting the modulus, so you give a negative volume. And forgetting the sixth for a tetrahedron.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`V_{\text{tet}} = \mathbf a \cdot (\mathbf b \times \mathbf c)`, id: 'bad'}, {strike: 'bad'},
            {clear: 'figure'}, {draw: [...boxItems(Aa, B0, C0).map((s) => Object.assign(s, {color: 'muted'})), {poly: [P(B0), P(C0), P(Aa)], id: 'wT', fill: true, color: 'orange'},
              {label: [1.0, -1.0], text: R`tetrahedron $= \tfrac16$ of the box`, color: 'orange', id: 'wTl'}]}] },
        { say: "So the line to keep. The parallelepiped's volume is the modulus of a dot b cross c, the tetrahedron's is a sixth of that, and zero means the vectors are coplanar.",
          do: [{text: R`$V = |\mathbf a \cdot (\mathbf b \times \mathbf c)|$; tetrahedron $\tfrac16$ of it; $0$ means coplanar.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 5 */
    { part: 'A line as a vector product', k: [4], layout: 'split',
      figure: { view: [-0.5, 7, -0.6, 4.6], axes: false, equal: true },
      beats: [
        { say: "You know lines as r equals a plus lambda b. The cross product gives another way to write them, with no parameter at all.",
          t: R`You know $\mathbf r = \mathbf a + \lambda\mathbf b$.`,
          do: [{title: 'A line as a vector product'}, {draw: [{line: [[1, 1], [3, 2]], id: 'L', color: 'blue'}, {point: [1, 1], id: 'A', label: '$A$'}, {vector: [[1, 1], [3, 2]], id: 'b', color: 'green', label: R`$\mathbf b$`}]}] },
        { say: "Take a point R anywhere. The vector from A to R is r minus a.", t: R`$\overrightarrow{AR} = \mathbf r - \mathbf a$`,
          do: [{draw: [{point: [2, 3.5], id: 'R', label: '$R$'}, {vector: [[1, 1], [2, 3.5]], id: 'ra', color: 'orange', label: R`$\mathbf r - \mathbf a$`}]}] },
        { say: "Here's the parallelogram on r minus a and b. Its area is the length of r minus a, cross b.",
          t: R`Its area is $|(\mathbf r - \mathbf a) \times \mathbf b|$.`,
          do: [{draw: {poly: [[1, 1], [2, 3.5], [4, 4.5], [3, 2]], id: 'pg', fill: true, color: 'blue'}}, {math: R`\text{area} = |(\mathbf r - \mathbf a) \times \mathbf b|`, id: 'l1'}] },
        { say: "Now slide R towards the line, and watch the parallelogram.",
          do: [{animate: {id: 'R', to: {point: [5, 3]}, dur: 3}, at: 0.3}, {animate: {id: 'ra', to: {vector: [[1, 1], [5, 3]]}, dur: 3}, at: 0.3}, {animate: {id: 'pg', to: {poly: [[1, 1], [5, 3], [7, 4], [3, 2]]}, dur: 3}, at: 0.3}], pause: 1 },
        { say: "When R is on the line, r minus a is parallel to b, and the parallelogram squashes flat. Its area is zero.", do: [{highlight: 'l1'}] },
        { say: "So R is on the line exactly when r minus a, cross b, is the zero vector.", t: R`$(\mathbf r - \mathbf a) \times \mathbf b = \mathbf 0$`,
          do: [{math: R`(\mathbf r - \mathbf a) \times \mathbf b = \mathbf 0`, id: 'l2'}, {box: 'l2'}], pause: 1.4 },
        { say: "Expand the bracket, and you get the other common form: r cross b equals a cross b. The right hand side is just a fixed vector.",
          t: R`Equivalently $\mathbf r \times \mathbf b = \mathbf a \times \mathbf b$.`,
          do: [{math: R`\mathbf r \times \mathbf b = \mathbf a \times \mathbf b`, id: 'l3'}] },
        { say: "Example. Write the line through A, two, nought, minus one, with direction one, three, minus two, in the form r cross b equals a vector. Then check whether four, six, minus five is on it.",
          t: R`Line through $A(2, 0, -1)$, direction $(1, 3, -2)$. Is $(4, 6, -5)$ on it?`,
          do: [{clear: 'board'}, {title: 'Example'}, {text: R`Through $(2, 0, -1)$, direction $(1, 3, -2)$. Is $(4, 6, -5)$ on it?`, id: 'q'},
            {clear: 'figure'}, {draw: [{line: [[2, 0.8], [3.2, 1.4]], id: 'L5', color: 'blue'}, {point: [2, 0.8], id: 'A5', label: '$A(2, 0, -1)$', anchor: 'nw'},
              {vector: [[2, 0.8], [3.2, 1.4]], id: 'b5', color: 'green', label: R`$\mathbf b = (1, 3, -2)$`, anchor: 's'}]},
            {draw: {point: [4.4, 2.0], id: 'R5', color: 'yellow', label: '$(4, 6, -5)\\,?$', anchor: 'nw'}, at: 7}] },
        { say: "a cross b is nought times minus two, minus minus one times three, which is three. Then minus one times one, minus two times minus two, three. Then two times three minus nought, six.",
          t: R`$\mathbf a \times \mathbf b = (3, 3, 6)$`,
          do: [{math: R`\mathbf r \times \begin{pmatrix} 1 \\ 3 \\ -2 \end{pmatrix} = \begin{pmatrix} 3 \\ 3 \\ 6 \end{pmatrix}`, id: 'e1'}, {box: 'e1'}], pause: 1.2 },
        { say: "Now the point. r minus a is two, six, minus four. That's exactly twice b, so the cross product is zero, and the point is on the line.",
          t: R`$\mathbf r - \mathbf a = (2, 6, -4) = 2\mathbf b$, so $(\mathbf r - \mathbf a) \times \mathbf b = \mathbf 0$.`,
          do: [{draw: {vector: [[2.134, 0.532], [4.534, 1.732]], id: 'ra5', color: 'orange', label: R`$\mathbf r - \mathbf a = 2\mathbf b$`, anchor: 'se', labelAt: 0.75}}, {highlight: 'R5'},
            {math: R`\mathbf r - \mathbf a = \begin{pmatrix} 2 \\ 6 \\ -4 \end{pmatrix} = 2\mathbf b \ \Rightarrow \text{ on the line}`, id: 'e2'}] },
        { say: "Your turn. Is the point three, two, nought on the same line?", t: R`Your turn: is $(3, 2, 0)$ on it?`,
          do: [{clear: 'board'}, {fade: 'ra5', at: 0}, {fade: 'R5', at: 0}, {draw: {point: [3.2, 2.8], id: 'S5', color: 'yellow', label: '$(3, 2, 0)\\,?$', anchor: 'n'}, at: 0.3},
            {try: R`Pause the video and try: is $(3, 2, 0)$ on the line $\left(\mathbf r - (2, 0, -1)\right) \times (1, 3, -2) = \mathbf 0$?`, seconds: 35}] },
        { say: "r minus a is one, two, one. Crossed with b, that's minus seven, three, one. Not zero, so the point is not on the line.",
          t: R`$(1, 2, 1) \times (1, 3, -2) = (-7, 3, 1) \ne \mathbf 0$: not on the line.`,
          do: [{draw: {vector: [[2, 0.8], [3.2, 2.8]], id: 'sa5', color: 'orange', label: '$(1, 2, 1)$', anchor: 'w'}},
            {draw: {poly: [[2, 0.8], [3.2, 2.8], [4.4, 3.4], [3.2, 1.4]], id: 'sp5', fill: true, color: 'pink', label: R`$\neq \mathbf 0$`}, at: 2.5}, {answer: R`$(-7, 3, 1) \ne \mathbf 0$: not on the line`}], pause: 1.4 },
        { say: "Here's the trap. r minus a, dot b, equals zero is not a line. It says r minus a is perpendicular to b. That's a plane.",
          t: R`$(\mathbf r - \mathbf a) \cdot \mathbf b = 0$ is a plane, not a line.`,
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`(\mathbf r - \mathbf a) \cdot \mathbf b = 0 \ \text{(a line)}`, id: 'bad'}, {strike: 'bad'}, {text: 'Dot gives a plane; cross gives a line', tone: 'good'},
            {clear: 'figure'}, {draw: [{line: [[3, 1.5], [4.6, 2.3]], id: 'wl', color: 'blue', dashed: true, label: 'the line', labelAt: 0.85}, {vector: [[3, 1.5], [4.6, 2.3]], id: 'wb', color: 'green', label: R`$\mathbf b$`, anchor: 'se'},
              {point: [3, 1.5], id: 'wA', label: '$A$', anchor: 'w'}, {line: [[3, 1.5], [2.2, 3.1]], id: 'wpl', color: 'pink'}, {label: [5.3, 0.95], text: R`$(\mathbf r - \mathbf a) \cdot \mathbf b = 0$`, color: 'pink', id: 'wpt'}, {label: [5.3, 0.45], text: 'is a plane', color: 'pink', id: 'wpt2'},
              {angle: [[4.6, 2.3], [3, 1.5], [2.2, 3.1]], id: 'wr', right: true}]}] },
        { say: "So the line to keep. A point is on the line through a with direction b exactly when r minus a, cross b, is the zero vector.",
          do: [{text: R`Line: $(\mathbf r - \mathbf a) \times \mathbf b = \mathbf 0$, as $\mathbf r - \mathbf a$ is parallel to $\mathbf b$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 6 */
    { part: 'Direction ratios and direction cosines', k: [5], layout: 'split',
      figure: { view: [-0.6, 4.2, -0.6, 4.6], axes: false, equal: true },
      beats: [
        { say: "Next, two bits of vocabulary that turn up in questions. Direction ratios, and direction cosines.",
          do: [{title: 'Direction ratios and cosines'}, {draw: [...ax6('o'), {line: [[0, 0], [3, 4]], id: 'L6', color: 'muted', dashed: true}]}] },
        { say: "The direction ratios of a line are just the components of its direction vector. If the direction is l, m, n, the ratios are l to m to n.",
          t: R`Direction $(l, m, n)$: direction ratios $l : m : n$.`,
          do: [{draw: {vector: [[0, 0], [1.2, 1.6]], id: 'v1', color: 'green', label: R`$\mathbf b$`, anchor: 'e', labelAt: 0.6}}, {math: R`\mathbf b = \begin{pmatrix} l \\ m \\ n \end{pmatrix}: \quad l : m : n`, id: 'd1'}] },
        { say: "Ratios, because any multiple of the direction gives the same line. Two to minus one to two is the same as four to minus two to four.",
          do: [{draw: {vector: [[0, 0], [2.4, 3.2]], id: 'v2', color: 'blue', label: R`$2\mathbf b$, the same line`, anchor: 'e', labelAt: 0.85}}, {text: R`$2 : -1 : 2$ and $4 : -2 : 4$ give the same line`, tone: 'muted'}] },
        { say: "Now the cosines. Let's see the idea flat first. Here's the vector three, four, with length five.",
          do: [{fade: 'v1', at: 0}, {fade: 'v2', at: 0}, {fade: 'L6', at: 0}, {draw: {vector: [[0, 0], [3, 4]], id: 'v', color: 'orange', label: R`$\binom34$`}, at: 0.3}] },
        { say: "It makes an angle alpha with the x axis. Drop a perpendicular, and the cosine of alpha is adjacent over hypotenuse: three over five.",
          t: R`$\cos\alpha = \frac35$`,
          do: [{draw: [{seg: [[3, 4], [3, 0]], id: 'dx', color: 'muted', dashed: true}, {arc: [[0, 0], 0.9, 0, 53.13], id: 'al', color: 'yellow', label: R`$\alpha$`}]}, {math: R`\cos\alpha = \tfrac35`, id: 'c1'}] },
        { say: "And with the y axis, the angle beta has cosine four over five.", t: R`$\cos\beta = \frac45$`,
          do: [{draw: {arc: [[0, 0], 1.3, 53.13, 90], id: 'be', color: 'green', label: R`$\beta$`}}, {math: R`\cos\beta = \tfrac45`, id: 'c2'}] },
        { say: "So each cosine is a component divided by the length. In three dimensions, that gives three direction cosines.",
          t: R`$\cos\alpha = \frac{l}{|\mathbf b|}$, $\cos\beta = \frac{m}{|\mathbf b|}$, $\cos\gamma = \frac{n}{|\mathbf b|}$`,
          do: [{clear: 'board'}, {math: R`\cos\alpha = \frac{l}{|\mathbf b|}, \ \cos\beta = \frac{m}{|\mathbf b|}, \ \cos\gamma = \frac{n}{|\mathbf b|}`, id: 'c3'}, {box: 'c3'}], pause: 1.4 },
        { say: "Why is that right? The angle with the x axis comes from the dot product with i. b dot i is l, and both lengths multiply to the length of b, since i has length one.",
          t: R`$\cos\alpha = \dfrac{\mathbf b \cdot \mathbf i}{|\mathbf b||\mathbf i|} = \dfrac{l}{|\mathbf b|}$`,
          do: [{math: R`\cos\alpha = \frac{\mathbf b \cdot \mathbf i}{|\mathbf b|\,|\mathbf i|} = \frac{l}{|\mathbf b|}`, id: 'c4'}] },
        { say: "And here's a neat fact. Their squares add to one. Because l squared plus m squared plus n squared is the length of b, squared.",
          t: R`$\cos^2\alpha + \cos^2\beta + \cos^2\gamma = \dfrac{l^2 + m^2 + n^2}{|\mathbf b|^2} = 1$`,
          do: [{math: R`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = \frac{l^2 + m^2 + n^2}{|\mathbf b|^2} = 1`, id: 'c5'}, {box: 'c5'}], pause: 1.2 },
        { say: "Flat, that's nine twenty fifths plus sixteen twenty fifths, which is one.",
          do: [{highlight: 'al'}, {highlight: 'be'}, {math: R`\left(\tfrac35\right)^2 + \left(\tfrac45\right)^2 = \tfrac{9}{25} + \tfrac{16}{25} = 1`, id: 'c6'}] },
        { say: "Example. Find the direction cosines of a line with direction three, four, twelve, and the angle it makes with the z axis.",
          t: R`Direction $(3, 4, 12)$: find the direction cosines and the angle with the $z$-axis.`,
          do: [{clear: 'board'}, {title: 'Example'}, {text: R`Direction $(3, 4, 12)$: cosines, and the angle with the $z$-axis`, id: 'q'},
            {clear: 'figure'}, {draw: [{seg: [[-0.3, 0], [3.2, 0]], id: 'zh', color: 'muted'}, {seg: [[0, -0.3], [0, 4.4]], id: 'zv', color: 'muted'}, {label: [-0.35, 4.25], text: '$z$', color: 'muted', id: 'zl'},
              {vector: [[0, 0], [1.5, 3.6]], id: 'zb', color: 'orange', label: '$(3, 4, 12)$', anchor: 'e', labelAt: 1}, {seg: [[1.5, 3.6], [0, 3.6]], id: 'zd', color: 'muted', dashed: true}]}] },
        { say: "The length is the root of nine plus sixteen plus a hundred and forty four. That's root a hundred and sixty nine, thirteen.",
          t: R`$|\mathbf b| = \sqrt{169} = 13$`, do: [{math: R`|\mathbf b| = \sqrt{9 + 16 + 144} = 13`, id: 'e1'}, {draw: {label: [1.1, 1.6], text: '$13$', color: 'orange', id: 'z13'}, at: 1.5}] },
        { say: "So the direction cosines are three thirteenths, four thirteenths and twelve thirteenths.", do: [{math: R`\tfrac{3}{13}, \ \tfrac{4}{13}, \ \tfrac{12}{13}`, id: 'e2'}] },
        { say: "And the angle with the z axis has cosine twelve thirteenths. That's about twenty two point six degrees.",
          t: R`$\gamma = \cos^{-1}\frac{12}{13} \approx 22.6^\circ$`,
          do: [{draw: [{arc: [[0, 0], 1.1, 67.38, 90], id: 'zg', color: 'yellow', label: R`$\gamma$`}, {label: [-0.3, 1.8], text: '$12$', id: 'z12'}]}, {math: R`\gamma = \cos^{-1}\tfrac{12}{13} \approx 22.6^\circ`, id: 'e3'}, {box: 'e3'}], pause: 1.2 },
        { say: "Your turn. Find the direction cosines of the direction one, minus two, two, and the angle the line makes with the y axis.",
          t: R`Your turn: direction $(1, -2, 2)$. Direction cosines, and the angle with the $y$-axis.`,
          do: [{clear: 'board'}, {clear: 'figure'}, {draw: [{vector: [[-0.4, 0.6], [4.0, 0.6]], id: 'yax', color: 'muted'}, {label: [3.95, 0.3], text: '$y$', color: 'muted', id: 'yl'},
              {vector: [[2.6, 0.6], [0.6, 2.836]], id: 'tv', color: 'orange', label: '$(1, -2, 2)$', anchor: 'n', labelAt: 1}]},
            {try: R`Pause the video and try: the direction cosines of $(1, -2, 2)$, and the angle with the $y$-axis.`, seconds: 35}] },
        { say: "The length is three, so the cosines are a third, minus two thirds and two thirds. The angle with the y axis is the inverse cosine of minus two thirds, about a hundred and thirty one point eight degrees.",
          t: R`$\frac13, -\frac23, \frac23$; $\beta = \cos^{-1}\left(-\frac23\right) \approx 131.8^\circ$.`,
          do: [{draw: {seg: [[0.6, 2.836], [0.6, 0.6]], id: 'td', color: 'muted', dashed: true}}, {draw: {arc: [[2.6, 0.6], 0.7, 0, 131.81], id: 'tb', color: 'green', label: R`$\beta \approx 131.8^\circ$`, anchor: 'ne'}, at: 6},
            {answer: R`$\tfrac13, -\tfrac23, \tfrac23$; $\ \beta \approx 131.8^\circ$`}], pause: 1.4 },
        { say: "The slip: giving the ratios when the cosines are asked for. Divide by the length.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\text{cosines } 1, -2, 2`, id: 'bad'}, {strike: 'bad'},
            {clear: 'figure'}, {draw: [...ax6('w'), {vector: [[0, 0], [3, 4]], id: 'wv', color: 'muted', label: R`$(3, 4)$, length $5$`, anchor: 'e', labelAt: 0.75},
              {vector: [[0, 0], [0.6, 0.8]], id: 'wu', color: 'green', label: R`$\left(\tfrac35, \tfrac45\right)$, length $1$`, anchor: 'e', labelAt: 1}]}] },
        { say: "So the line to keep. Direction ratios are the components. Direction cosines are the components over the length, the cosines of the angles with the axes, and their squares add to one.",
          do: [{text: R`Ratios $l : m : n$; cosines $\frac{l}{|\mathbf b|}, \frac{m}{|\mathbf b|}, \frac{n}{|\mathbf b|}$, squares add to $1$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 7 */
    { part: 'Normals to planes, and skew lines', k: [6], layout: 'split',
      figure: { view: [-2.8, 4.2, -1.6, 3.6], axes: false, equal: true },
      beats: [
        { say: "Last part. The cross product makes two old problems much quicker: the equation of a plane, and the distance between skew lines.",
          do: [{title: 'Planes and skew lines'}, {draw: {poly: [P([0, 0, 0]), P([2.4, 0, 0]), P([2.4, 3, 0]), P([0, 3, 0])], id: 'pl', fill: true, color: 'blue'}, at: 3},
            {draw: [{seg: [[1.4, 3.3], [3.9, 2.3]], id: 'k1', color: 'blue'}, {seg: [[1.6, 1.3], [4.0, 1.9]], id: 'k2', color: 'green'}, {seg: [[2.65, 2.88], [2.81, 1.6]], id: 'k3', color: 'orange', dashed: true}], at: 5.5}] },
        { say: "A plane r equals a plus lambda b plus mu c is spread out by b and c. A normal has to be perpendicular to both. And that's exactly what b cross c is.",
          t: R`For $\mathbf r = \mathbf a + \lambda\mathbf b + \mu\mathbf c$, the normal is $\mathbf b \times \mathbf c$.`,
          do: [{fade: 'k1', at: 0}, {fade: 'k2', at: 0}, {fade: 'k3', at: 0}, {draw: [{vector: [P([0, 0, 0]), P([2.4, 0, 0])], id: 'pb', color: 'green', label: R`$\mathbf b$`}, {vector: [P([0, 0, 0]), P([0, 3, 0])], id: 'pc', color: 'yellow', label: R`$\mathbf c$`}, {vector: [P([0, 0, 0]), P([0, 0, 2.6])], id: 'pn', color: 'orange', label: R`$\mathbf b \times \mathbf c$`}]},
            {math: R`\mathbf n = \mathbf b \times \mathbf c`, id: 'n1'}] },
        { say: "Then the plane is r dot n equals a dot n.", t: R`$\mathbf r \cdot \mathbf n = \mathbf a \cdot \mathbf n$`, do: [{math: R`\mathbf r \cdot \mathbf n = \mathbf a \cdot \mathbf n`, id: 'n2'}, {box: 'n2'}], pause: 1.2 },
        { say: "Example. Find a Cartesian equation of the plane r equals one, one, nought, plus lambda times one, nought, two, plus mu times nought, one, minus one.",
          t: R`Cartesian equation of $\mathbf r = (1, 1, 0) + \lambda(1, 0, 2) + \mu(0, 1, -1)$.`,
          do: [{clear: 'board'}, {text: R`$\mathbf r = (1, 1, 0) + \lambda(1, 0, 2) + \mu(0, 1, -1)$`, id: 'q1'},
            {clear: 'figure'}, {draw: [{poly: [P7([1, 1, 0]), P7([2, 1, 2]), P7([2, 2, 1]), P7([1, 2, -1])], id: 'ep', fill: true, color: 'blue'}, {point: P7([1, 1, 0]), id: 'eA', label: '$(1, 1, 0)$', anchor: 'w'},
              {vector: [P7([1, 1, 0]), P7([2, 1, 2])], id: 'eb', color: 'green', label: '$(1, 0, 2)$', anchor: 'w'}, {vector: [P7([1, 1, 0]), P7([1, 2, -1])], id: 'ec', color: 'yellow', label: '$(0, 1, -1)$', anchor: 'e'}]}] },
        { say: "The normal is one, nought, two, cross nought, one, minus one. That's minus two, one, one.", t: R`$\mathbf n = (-2, 1, 1)$`,
          do: [{draw: {vector: [P7([1, 1, 0]), P7([-0.4, 1.7, 0.7])], id: 'en', color: 'orange', label: R`$\mathbf n = (-2, 1, 1)$`, anchor: 'n', labelAt: 1}, at: 1}, {math: R`\mathbf n = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix} \times \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix} = \begin{pmatrix} -2 \\ 1 \\ 1 \end{pmatrix}`, id: 'p1'}] },
        { say: "a dot n is minus two plus one plus nought, minus one. So minus two x plus y plus z equals minus one, or two x minus y minus z equals one.",
          t: R`$-2x + y + z = -1$, or $2x - y - z = 1$.`,
          do: [{math: R`2x - y - z = 1`, id: 'p2'}, {box: 'p2'}, {draw: {label: [-1.5, -0.7], text: R`$2x - y - z = 1$`, color: 'blue', id: 'eq'}, at: 1}] },
        { say: "Check with another point on the plane. Lambda equals one gives two, one, two. Four minus one minus two is one. Good.", t: R`Check $(2, 1, 2)$: $4 - 1 - 2 = 1$.`,
          do: [{draw: {point: P7([2, 1, 2]), id: 'eC', color: 'green', label: '$(2, 1, 2)$', anchor: 'nw'}}, {text: R`Check $(2, 1, 2)$: $4 - 1 - 2 = 1$ ✓`, tone: 'good'}], pause: 1.2 },
        { say: "Now skew lines. They aren't parallel, and they never meet. So how far apart are they?",
          do: [{clear: 'all'}, {draw: [{line: [P([0, -1, 0]), P([0, 3, 0])], id: 'L1', color: 'blue', label: R`$\mathbf b$`}, {line: [P([-2, 1, 2]), P([3, 1, 2])], id: 'L2', color: 'green', label: R`$\mathbf d$`}]}] },
        { say: "The shortest distance is along a line at right angles to both of them. Its direction is perpendicular to b and to d, so it's along b cross d.",
          do: [{draw: {seg: [P([0, 1, 0]), P([0, 1, 2])], id: 'cp', color: 'orange', dashed: true, label: R`$\mathbf b \times \mathbf d$`}}, {math: R`\text{common perpendicular} \parallel \mathbf b \times \mathbf d`, id: 's1'}] },
        { say: "Now take any vector joining the lines, from a on the first to c on the second. It's c minus a.",
          do: [{draw: [{point: P([0, -0.5, 0]), id: 'pa', label: '$A$'}, {point: P([1.6, 1, 2]), id: 'pc2', label: '$C$'}, {vector: [P([0, -0.5, 0]), P([1.6, 1, 2])], id: 'j', color: 'yellow', label: R`$\mathbf c - \mathbf a$`, anchor: 'e', labelAt: 0.35}]}] },
        { say: "Only the part of c minus a along b cross d counts. That part is the dot product with the unit vector in that direction.",
          do: [{draw: [{seg: [P([1.6, 1, 2]), P([0, -0.5, 2])], id: 'drop', color: 'muted', dashed: true}, {seg: [P([0, -0.5, 0]), P([0, -0.5, 2])], id: 'comp', color: 'orange', label: R`along $\mathbf b \times \mathbf d$`, anchor: 'w'}]},
            {math: R`(\mathbf c - \mathbf a) \cdot \frac{\mathbf b \times \mathbf d}{|\mathbf b \times \mathbf d|}`, id: 's15'}] },
        { say: "So the distance is the modulus of c minus a, dot b cross d, all over the length of b cross d.",
          t: R`$d = \dfrac{|(\mathbf c - \mathbf a) \cdot (\mathbf b \times \mathbf d)|}{|\mathbf b \times \mathbf d|}$`,
          do: [{math: R`\text{distance} = \frac{\left|(\mathbf c - \mathbf a) \cdot (\mathbf b \times \mathbf d)\right|}{|\mathbf b \times \mathbf d|}`, id: 's2'}, {box: 's2'}], pause: 1.4 },
        { say: "Example. The lines are one, nought, two plus lambda times one, one, nought, and nought, three, one plus mu times nought, one, two.",
          t: R`$\mathbf r = (1, 0, 2) + \lambda(1, 1, 0)$ and $\mathbf r = (0, 3, 1) + \mu(0, 1, 2)$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {text: R`$\mathbf r = (1, 0, 2) + \lambda(1, 1, 0)$, $\ \mathbf r = (0, 3, 1) + \mu(0, 1, 2)$`, id: 'q2'},
            {clear: 'figure'}, {draw: [{line: [P([1, 0, 2]), P([2, 1, 2])], id: 'M1', color: 'blue', label: R`$\lambda(1, 1, 0)$`}, {point: P([1, 0, 2]), id: 'Ma', label: '$(1, 0, 2)$', anchor: 'n'}]},
            {draw: [{line: [P([0, 3, 1]), P([0, 4, 3])], id: 'M2', color: 'green', label: R`$\mu(0, 1, 2)$`}, {point: P([0, 3, 1]), id: 'Mc', label: '$(0, 3, 1)$', anchor: 'e'}], at: 4}] },
        { say: "b cross d is two, minus two, one, with length three.", t: R`$\mathbf b \times \mathbf d = (2, -2, 1)$, $|\mathbf b \times \mathbf d| = 3$`,
          do: [{draw: {vector: [[-0.8, -1.0], [-2.3, -0.85]], id: 'Mn', color: 'orange', label: R`$\mathbf b \times \mathbf d$`, anchor: 'n'}}, {math: R`\mathbf b \times \mathbf d = \begin{pmatrix} 2 \\ -2 \\ 1 \end{pmatrix}, \ |\mathbf b \times \mathbf d| = 3`, id: 'k1'}] },
        { say: "c minus a is minus one, three, minus one. Dotted with two, minus two, one, that's minus two minus six minus one, minus nine.",
          t: R`$(\mathbf c - \mathbf a) \cdot (\mathbf b \times \mathbf d) = (-1, 3, -1) \cdot (2, -2, 1) = -9$`,
          do: [{draw: {vector: [P([1, 0, 2]), P([0, 3, 1])], id: 'Mj', color: 'yellow', label: R`$\mathbf c - \mathbf a$`}}, {math: R`(-1, 3, -1) \cdot (2, -2, 1) = -9`, id: 'k2'}] },
        { say: "Take the modulus and divide by three. The lines are three units apart.",
          do: [{fade: 'Mj', at: 0}, {draw: {seg: [P([2, 1, 2]), P([0, 3, 1])], id: 'Md', color: 'orange', dashed: true, label: '$3$', anchor: 's'}, at: 0.3}, {math: R`\text{distance} = \tfrac{9}{3} = 3`, id: 'k3'}, {box: 'k3'}], pause: 1.4 },
        { say: "Your turn. Find the shortest distance between one, nought, nought plus lambda times nought, one, one, and nought, nought, one plus mu times one, nought, one.",
          t: R`Your turn: $\mathbf r = (1, 0, 0) + \lambda(0, 1, 1)$ and $\mathbf r = (0, 0, 1) + \mu(1, 0, 1)$.`,
          do: [{clear: 'board'}, {clear: 'figure'}, {draw: [{line: [P([1, 0, 0]), P([1, 1, 1])], id: 'T1', color: 'blue', label: R`$\lambda(0, 1, 1)$`}, {point: P([1, 0, 0]), id: 'Ta', label: '$(1, 0, 0)$', anchor: 'e'},
              {line: [P([0, 0, 1]), P([1, 0, 2])], id: 'T2', color: 'green', label: R`$\mu(1, 0, 1)$`}, {point: P([0, 0, 1]), id: 'Tc', label: '$(0, 0, 1)$', anchor: 'e'}]},
            {try: R`Pause the video and try: the shortest distance between $\mathbf r = (1, 0, 0) + \lambda(0, 1, 1)$ and $\mathbf r = (0, 0, 1) + \mu(1, 0, 1)$.`, seconds: 50}] },
        { say: "b cross d is one, one, minus one, with length root three. c minus a is minus one, nought, one, and the dot product is minus two. So the distance is two over root three, about one point one five.",
          t: R`$(1, 1, -1)$, $(-1, 0, 1) \cdot (1, 1, -1) = -2$, so $\frac{2}{\sqrt3} \approx 1.15$.`,
          do: [{draw: {seg: [[0.167, 0.317], [-0.167, 1.217]], id: 'Td', color: 'orange', dashed: true, label: R`$\tfrac{2}{\sqrt3} \approx 1.15$`, anchor: 'w'}}, {answer: R`$\dfrac{2}{\sqrt3} = \dfrac{2\sqrt3}{3} \approx 1.15$`}], pause: 1.4 },
        { say: "The slip: dividing by the length of c minus a instead of b cross d. Or leaving the answer negative.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\frac{(\mathbf c - \mathbf a) \cdot (\mathbf b \times \mathbf d)}{|\mathbf c - \mathbf a|}`, id: 'bad'}, {strike: 'bad'},
            {clear: 'figure'}, {draw: [{line: [P([0, -1, 0]), P([0, 3, 0])], id: 'W1', color: 'blue'}, {line: [P([-2, 1, 2]), P([3, 1, 2])], id: 'W2', color: 'green'},
              {seg: [P([0, -0.5, 0]), P([1.6, 1, 2])], id: 'Wj', color: 'pink', label: R`not $|\mathbf c - \mathbf a|$`, anchor: 'w', labelAt: 0.6}, {seg: [P([0, 1, 0]), P([0, 1, 2])], id: 'Wp', color: 'orange', dashed: true, label: R`divide by $|\mathbf b \times \mathbf d|$`, anchor: 'e'}]}] },
        { say: "So the line to keep. b cross c is a normal to the plane they span, and b cross d gives the direction of the shortest distance between skew lines.",
          do: [{text: R`Normal $\mathbf b \times \mathbf c$. Skew lines: $\dfrac{|(\mathbf c - \mathbf a) \cdot (\mathbf b \times \mathbf d)|}{|\mathbf b \times \mathbf d|}$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] }
  ] };
})();
