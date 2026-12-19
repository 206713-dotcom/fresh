/* Elements lecture: Groups (Pearson Edexcel 9FM0, Further Pure 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-groups",
 "viz": [
  "table",
  {
   "h": [
    "+₄",
    "0",
    "1",
    "2",
    "3"
   ],
   "r": [
    [
     "0",
     "0",
     "1",
     "2",
     "3"
    ],
    [
     "1",
     "1",
     "2",
     "3",
     "0"
    ],
    [
     "2",
     "2",
     "3",
     "0",
     "1"
    ],
    [
     "3",
     "3",
     "0",
     "1",
     "2"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     1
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
     3,
     2
    ]
   ]
  }
 ],
 "iv": {
  "6": [
   "argand",
   {
    "roots": 4,
    "rr": 2.4
   }
  ]
 },
 "hook": "So today, we're going to find the structure hiding inside lots of different bits of maths. And by the end, you'll be able to tell when two sets that look completely different actually behave in exactly the same way. Think about rotating a square, adding hours on a clock, and multiplying by i. They seem unrelated, but they follow the same rules. A young French mathematician, Évariste Galois, used this idea around 1830 to explain why some equations can't be solved with a formula. He was killed in a duel at just twenty.",
 "ideas": [
  "So what makes a set a group? Four things. Closure: combining any two elements gives another element of the set. Associativity: brackets don't matter, so a b, then c, is a, then b c. An identity: an element that changes nothing. And inverses: every element has a partner that combines with it to give the identity.",
  "First, what's a binary operation? It's just a rule that takes two elements and gives you one back, like adding or multiplying. A Cayley table shows every possible result. Have a look at the table for adding mod four. Every element appears exactly once in each row, and once in each column. That's always true for a group, and it's called a Latin square. If a row has a repeat, it isn't a group.",
  "Groups turn up everywhere. The symmetries of a shape form a group, where you combine them by doing one after another. Non-singular matrices form a group under multiplication. Integers mod n form a group under addition. If p is prime, the numbers one up to p minus one form a group under multiplication, mod p. And permutations, ways of shuffling things, form a group under composition.",
  "Now a couple of words. The order of a group is just how many elements it has. The order of an element g is the smallest number of times you combine g with itself to get back to the identity. For example, in adding mod six, two has order three, because two plus two plus two is six, which is nought. Here's a twist: the identity always has order one.",
  "So what's a subgroup? It's a smaller group sitting inside a bigger one, using the same operation. To check, you don't need everything again. Associativity comes for free from the big group. So just check closure, that the identity is in there, and that each element's inverse is in there too.",
  "Here's a powerful result, Lagrange's theorem. The order of a subgroup always divides the order of the group. So a group of order ten can only have subgroups of order one, two, five or ten. And since each element generates a subgroup, the order of any element divides the order of the group too. It rules out lots of possibilities straight away.",
  "A cyclic group is one where a single element generates everything. Keep combining that element with itself, and you visit every element of the group. Have a look at the fourth roots of unity: i, then i squared, i cubed, i to the four. You go all the way round and back to one. So i generates the group, and so does minus i.",
  "So when are two groups the same? When they're isomorphic. That means there's a one-to-one matching between their elements that keeps the operation. Combine two elements and then match, or match and then combine: you get the same answer. The labels are different, but the Cayley tables have exactly the same pattern.",
  "And how do you show two groups aren't isomorphic? You only need one difference. Isomorphisms keep the order of every element. So count how many elements of each order there are in each group. If one group has an element of order four, and the other doesn't, they can't be isomorphic."
 ],
 "trap": "Lagrange's theorem works one way only. The order of a subgroup must divide the order of the group, but a divisor doesn't guarantee a subgroup of that order.",
 "examples": [
  {
   "q": "Show that $\\{1, 2, 3, 4\\}$ under multiplication modulo $5$ is a cyclic group, and find a generator.",
   "steps": [
    "\\text{Cayley table rows: } 1, 2, 3, 4;\\ \\ 2, 4, 1, 3;\\ \\ 3, 1, 4, 2;\\ \\ 4, 3, 2, 1",
    "\\text{Closed; identity } 1;\\ 2 \\text{ and } 3 \\text{ are inverses},\\ 4 \\text{ is self-inverse; associative}",
    "2^1 = 2,\\ 2^2 = 4,\\ 2^3 \\equiv 3,\\ 2^4 \\equiv 1",
    "2 \\text{ generates the group (so does } 3)"
   ],
   "a": "\\text{cyclic, generated by } 2",
   "say": [
    "Write out the Cayley table. Every product is in the set.",
    "One is the identity, two and three are inverses, and four is its own inverse. Multiplication is associative.",
    "Now take powers of two: two, four, three, one.",
    "Two visits every element, so it generates the group. Three does too."
   ]
  },
  {
   "q": "$G$ is $\\{1, 2, 3, 4\\}$ under multiplication modulo $5$, and $H$ is $\\{1, 3, 5, 7\\}$ under multiplication modulo $8$. Show that $G$ and $H$ are not isomorphic.",
   "steps": [
    "\\text{In } H: \\ 3^2 = 9 \\equiv 1,\\ 5^2 = 25 \\equiv 1,\\ 7^2 = 49 \\equiv 1",
    "\\text{Every element of } H \\text{ except } 1 \\text{ has order } 2",
    "\\text{In } G, \\ 2 \\text{ has order } 4",
    "\\text{Isomorphisms keep orders, so } G \\not\\cong H"
   ],
   "a": "\\text{not isomorphic}",
   "say": [
    "Square each element of H, mod eight: they all give one.",
    "So every element of H, apart from the identity, has order two.",
    "But in G, two has order four.",
    "An isomorphism keeps the order of each element, so they can't be isomorphic."
   ]
  },
  {
   "q": "Find all the subgroups of $\\{0, 1, 2, 3, 4, 5\\}$ under addition modulo $6$.",
   "steps": [
    "\\text{Lagrange: orders } 1,\\ 2,\\ 3 \\text{ or } 6",
    "\\{0\\},\\quad \\{0, 3\\},\\quad \\{0, 2, 4\\},\\quad \\text{the whole group}"
   ],
   "a": "\\{0\\},\\ \\{0, 3\\},\\ \\{0, 2, 4\\},\\ \\text{the group}",
   "say": [
    "By Lagrange, a subgroup has order one, two, three or six.",
    "Three has order two, and two has order three. That gives the two proper subgroups, along with the trivial one and the whole group."
   ]
  },
  {
   "q": "Find the order of the permutation $p = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 2 & 3 & 4 & 1 \\end{pmatrix}$.",
   "steps": [
    "p^2 = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 3 & 4 & 1 & 2 \\end{pmatrix}",
    "p^3 = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 4 & 1 & 2 & 3 \\end{pmatrix}",
    "p^4 = \\begin{pmatrix} 1 & 2 & 3 & 4 \\\\ 1 & 2 & 3 & 4 \\end{pmatrix} = e"
   ],
   "a": "4",
   "say": [
    "Apply p twice: one goes to two, then to three.",
    "Three times: one goes to four.",
    "Four times, everything is back where it started. So p has order four."
   ]
  },
  {
   "q": "Show that $\\{1, -1, i, -i\\}$ is a group under multiplication.",
   "steps": [
    "\\text{Closure: every product of two elements is in the set}",
    "\\text{Identity } 1;\\ 1 \\text{ and } -1 \\text{ are self-inverse, and } i \\text{ and } -i \\text{ are inverses}",
    "\\text{Multiplication of complex numbers is associative}"
   ],
   "a": "\\text{a group of order } 4"
  },
  {
   "q": "Find the order of each element of $\\{0, 1, 2, 3, 4, 5\\}$ under addition modulo $6$.",
   "steps": [
    "0 \\text{ has order } 1",
    "1 \\text{ and } 5 \\text{ have order } 6;\\quad 2 \\text{ and } 4 \\text{ have order } 3",
    "3 \\text{ has order } 2"
   ],
   "a": "1,\\ 6,\\ 3,\\ 2,\\ 3,\\ 6"
  },
  {
   "q": "A group has order $10$. What orders can its subgroups have?",
   "steps": [
    "\\text{Lagrange: the order of a subgroup divides } 10",
    "1,\\ 2,\\ 5 \\text{ or } 10"
   ],
   "a": "1,\\ 2,\\ 5,\\ 10"
  }
 ]
});
/* The video, by hand: short parts, one syllabus point each */
(function () {
  const R = String.raw;
  const pt = (deg, r) => { const t = deg * Math.PI / 180; return [+(r * Math.cos(t)).toFixed(3), +(r * Math.sin(t)).toFixed(3)]; };
  /* a ring of n numbers, 0 at the top, going clockwise */
  const at = (n, k, r) => pt(90 - 360 * k / n, r);
  const ring = (n, pre, col) => [{circle: [[0, 0], 3], id: pre + 'c', color: 'muted'}].concat(
    Array.from({length: n}, (_, k) => ({point: at(n, k, 3), id: pre + k, color: col ? col(k) : 'yellow'})),
    Array.from({length: n}, (_, k) => ({label: at(n, k, 3.7), text: '$' + k + '$', id: pre + 'l' + k})));
  const hop = (n, j, k, id, color) => ({seg: [at(n, j, 2.85), at(n, k, 2.85)], arrow: true, id, color});
  /* the equilateral triangle, turned by deg: its outline and its corner labels */
  const tri = (deg) => [90, 210, 330].map((a) => pt(a + deg, 2));
  const turn = (from, to) => { const out = [], steps = 4; for (let s = 1; s <= steps; s++) { const d = from + (to - from) * s / steps, P = tri(d), t0 = 0.3 + (s - 1) * 0.55;
    out.push({animate: {id: 'T', to: {poly: P}, dur: 0.55}, at: t0}); ['A', 'B', 'C'].forEach((v, i) => out.push({animate: {id: 'L' + v, to: {label: pt([90, 210, 330][i] + d, 2.55)}, dur: 0.55}, at: t0})); }
    return out; };
  const COS = ['blue', 'yellow', 'pink', 'green'];
  /* permutation diagrams: three rows of 1, 2, 3 (start, middle, end), arrows between rows */
  const PX = [-1.4, 0, 1.4], PY = [1.9, 0, -1.9];
  const prow = (r, pre) => [1, 2, 3].map((v, i) => ({point: [PX[i], PY[r]], id: pre + r + v, color: 'white', label: r === 1 ? undefined : '$' + v + '$', anchor: r === 0 ? 'n' : 's'}));
  const parr = (r, map, pre, color) => [1, 2, 3].map((v, i) => ({seg: [[PX[i], PY[r] - 0.12], [PX[map[v] - 1], PY[r + 1] + 0.12]], arrow: true, id: pre + v, color}));
  const ppath = (v, m1, m2, id, color = 'orange') => ({seg: [[PX[v - 1], PY[0]], [PX[m1 - 1], PY[1]], [PX[m2 - 1], PY[2]]], id, color});
  const SIG = {1: 2, 2: 3, 3: 1}, TAU = {1: 1, 2: 3, 3: 2};
  /* a unit square at O, pushed by a matrix */
  const O = [-1.2, -1.4], sqImg = (a, b, c, d, s = 1.2) => [[0, 0], [s, 0], [s, s], [0, s]].map(([x, y]) => [+(O[0] + a * x + b * y).toFixed(3), +(O[1] + c * x + d * y).toFixed(3)]);
  /* a ring of the given labels (any n), first at the top, clockwise, radius r */
  const ringL = (labs, r, pre, color = 'yellow', cx = 0, cy = 0, lr = r + 0.6) => {
    const n = labs.length, P = (k, rr) => { const p = at(n, k, rr); return [+(p[0] + cx).toFixed(3), +(p[1] + cy).toFixed(3)]; };
    return [{circle: [[cx, cy], r], id: pre + 'c', color: 'muted'}].concat(
      labs.map((_, k) => ({point: P(k, r), id: pre + k, color})),
      labs.map((s, k) => ({label: P(k, lr), text: '$' + s + '$', id: pre + 'l' + k})));
  };
  const ringP = (n, k, r, cx = 0, cy = 0) => { const p = at(n, k, r); return [+(p[0] + cx).toFixed(3), +(p[1] + cy).toFixed(3)]; };
  /* an arrow from position j to position k on a ring of n */
  const hopR = (n, j, k, r, id, color, cx = 0, cy = 0) => ({seg: [ringP(n, j, r - 0.15, cx, cy), ringP(n, k, r - 0.15, cx, cy)], arrow: true, id, color});
  /* a Cayley table drawn in the figure: header row and column, body; cell (r, c) centred at CX(c), CY(r) */
  const CX = (c) => +(0.55 + 0.9 * c).toFixed(3), CY = (r) => +(4.45 - 0.9 * r).toFixed(3);
  const frame = (pre, op, heads) => [{draw: [{seg: [[0.1, CY(0) - 0.45], [4.6, CY(0) - 0.45]], id: pre + 'h', color: 'muted'}, {seg: [[CX(0) + 0.45, 4.9], [CX(0) + 0.45, CY(4) - 0.45]], id: pre + 'v', color: 'muted'}], at: 0.2},
    {draw: [{label: [CX(0), CY(0)], text: op, id: pre + 'op', color: 'muted'}].concat(heads.map((h, c) => ({label: [CX(c + 1), CY(0)], text: '$' + h + '$', id: pre + 'c' + c, color: 'blue'})),
      heads.map((h, r) => ({label: [CX(0), CY(r + 1)], text: '$' + h + '$', id: pre + 'r' + r, color: 'blue'}))), at: 0.5}];
  const fill = (pre, body, t0 = 1.6) => body.map((row, r) => ({draw: row.map((v, c) => ({label: [CX(c + 1), CY(r + 1)], text: '$' + v + '$', id: pre + r + c})), at: t0 + 0.8 * r}));
  const cayley = (pre, op, heads, body) => [...frame(pre, op, heads), ...fill(pre, body)];
  /* a filled cell behind body cell (r, c) (0-based within the body) */
  const cellR = (r, c, id, color = 'yellow', w = 1, h = 1) => ({rect: [[CX(c + 1) - 0.42, CY(r + h) - 0.42], 0.9 * (w - 1) + 0.84, 0.9 * (h - 1) + 0.84], fill: true, id, color});

  EL.lec.specs['fp2-groups'].video = { asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    { part: 'Binary operations and the group axioms', k: [0, 1], layout: 'split',
      figure: { view: [0, 5, -0.4, 5], axes: false, equal: true },
      beats: [
        { say: "So today, we're going to find what clock arithmetic, the symmetries of a triangle and matrix multiplication have in common. And by the end, you'll be able to check whether something is a group, find the orders of its elements and subgroups, and tell when two groups are really the same.",
          do: [{title: 'What is a group?'}, {draw: ringL(['0', '1', '2', '3'], 1.5, 'k', 'yellow', 2.5, 2.4, 2.05)}] },
        { say: "Start with a binary operation. It's a rule that takes two elements and gives back one. Adding numbers, multiplying matrices, doing one rotation after another.",
          t: R`A binary operation $*$ combines two elements to give one: $a * b$.`, do: [{math: R`a * b`, id: 'op'}, {draw: [{seg: [ringP(4, 1, 1.35, 2.5, 2.4), ringP(4, 3, 1.35, 2.5, 2.4)], arrow: true, id: 'kh', color: 'orange'}, {label: [2.5, 3.0], text: '$1 + 2 = 3$', id: 'kt', color: 'orange'}]}] },
        { say: "A Cayley table shows every result. Here's adding mod four, on nought, one, two, three. Row a, column b holds a plus b, mod four.",
          do: [{clear: 'figure'}, {math: R`\text{row } a, \text{ column } b: \ a + b \pmod 4`, id: 'rc'}, ...cayley('A', '$+_4$', [0, 1, 2, 3], [[0, 1, 2, 3], [1, 2, 3, 0], [2, 3, 0, 1], [3, 0, 1, 2]])] },
        { say: "Look at the pattern. Every element appears exactly once in each row, and once in each column. That's called a Latin square, and every group's table is one.", do: [{draw: [cellR(1, 0, 'rw', 'yellow', 4, 1), cellR(0, 2, 'cl', 'pink', 1, 4)]}, {text: 'Each element once in every row and every column: a Latin square', tone: 'good', id: 'ls'}] },
        { say: "So what makes a set with an operation a group? Four things. First, closure: combining any two elements gives an element of the set.",
          do: [{clear: 'board'}, {title: 'The four axioms'}, {math: R`\text{Closure: } a * b \in G`, id: 'a1'}, {fade: 'rw'}, {fade: 'cl'}, {draw: {rect: [[CX(1) - 0.45, CY(4) - 0.45], 3.6, 3.6], id: 'body', color: 'green'}}] },
        { say: "Second, associativity. Brackets don't matter: a star b, then star c, equals a star, b star c.", t: R`$(a * b) * c = a * (b * c)$`,
          do: [{math: R`\text{Associative: } (a * b) * c = a * (b * c)`, id: 'a2'}, {fade: 'body'}] },
        { say: "Third, an identity e, which changes nothing, from either side.", t: R`$e * a = a * e = a$`, do: [{math: R`\text{Identity: } e * a = a * e = a`, id: 'a3'}, {draw: [cellR(0, 0, 'idr', 'blue', 4, 1), cellR(0, 0, 'idc', 'blue', 1, 4)]}] },
        { say: "And fourth, every element has an inverse, which combines with it to give the identity.", t: R`$a * a^{-1} = a^{-1} * a = e$`,
          do: [{math: R`\text{Inverse: } a * a^{-1} = a^{-1} * a = e`, id: 'a4'}, {fade: 'idr'}, {fade: 'idc'}, {draw: [[0, 0], [1, 3], [2, 2], [3, 1]].map(([r, c], i) => cellR(r, c, 'z' + i, 'green'))}] },
        { say: "Now, why must the table be a Latin square? Suppose a row had a repeat: a star x equals a star y. Combine both sides with a inverse on the left, and x equals y. So no repeats.",
          t: R`If $a * x = a * y$, then $a^{-1} * a * x = a^{-1} * a * y$, so $x = y$.`,
          do: [{clear: 'board'}, {math: R`a * x = a * y \;\Rightarrow\; a^{-1}*a*x = a^{-1}*a*y \;\Rightarrow\; x = y`, id: 'w1'}, {box: 'w1'}, {draw: cellR(2, 0, 'row2', 'yellow', 4, 1)}], pause: 1.2 },
        { say: "Example. Is the set one, three, five, seven a group under multiplication mod eight? Build the table.",
          t: R`Is $\{1, 3, 5, 7\}$ a group under multiplication mod $8$?`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`\{1, 3, 5, 7\} \text{ under } \times_8`, id: 'ex'}, ...cayley('B', '$\\times_8$', [1, 3, 5, 7], [[1, 3, 5, 7], [3, 1, 7, 5], [5, 7, 1, 3], [7, 5, 3, 1]])] },
        { say: "Three times five is fifteen, which is seven. Five times seven is thirty five, which is three. Every entry is in the set, so it's closed.",
          do: [{draw: cellR(1, 2, 'p1', 'orange')}, {math: R`3 \times 5 = 15 \equiv 7`, id: 'm1'}, {draw: cellR(2, 3, 'p2', 'orange'), at: 2.6}, {math: R`5 \times 7 = 35 \equiv 3`, id: 'm2', at: 2.6}] },
        { say: "Multiplication of numbers is associative, and reducing mod eight doesn't change that. The identity is one. And down the diagonal, every element times itself is one, so each is its own inverse. It's a group.",
          do: [{fade: 'p1'}, {fade: 'p2'}, {draw: [0, 1, 2, 3].map((i) => cellR(i, i, 'd' + i, 'green'))}, {text: 'Closed, associative, identity $1$, each element its own inverse: a group', tone: 'good', id: 'g'}, {box: 'g'}], pause: 1.4 },
        { say: "Your turn. Is the set one, two, three, four a group under multiplication mod five? If so, give each inverse.",
          t: R`Your turn: is $\{1, 2, 3, 4\}$ a group under multiplication mod $5$? Give each inverse.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: is $\{1, 2, 3, 4\}$ a group under multiplication mod $5$? Find each inverse.`, seconds: 45}, ...frame('C', '$\\times_5$', [1, 2, 3, 4])] },
        { say: "Yes. It's closed, since five is prime and no product is a multiple of five. The identity is one. Two times three is six, which is one, so two and three are inverses. Four times four is sixteen, which is one. And one is its own inverse.",
          t: R`Yes: $1^{-1} = 1$, $2^{-1} = 3$, $3^{-1} = 2$, $4^{-1} = 4$.`,
          do: [...fill('C', [[1, 2, 3, 4], [2, 4, 1, 3], [3, 1, 4, 2], [4, 3, 2, 1]], 0.2), {draw: [[0, 0], [1, 2], [2, 1], [3, 3]].map(([r, c], i) => cellR(r, c, 'e' + i, 'green')), at: 3.6}, {answer: R`A group: $1^{-1} = 1,\ 2^{-1} = 3,\ 3^{-1} = 2,\ 4^{-1} = 4$`}], pause: 1.4 },
        { say: "The usual slip is checking an axiom from only one side. The integers under subtraction: nought looks like an identity, since a minus nought is a. But nought minus a isn't a. And subtraction isn't associative either. Not a group.",
          t: R`$a - 0 = a$ but $0 - a \ne a$; and $(a - b) - c \ne a - (b - c)$.`,
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`(\mathbb Z, -) \text{ is a group}`, id: 'bad'}, {strike: 'bad'}, {math: R`0 - a \ne a, \quad (a - b) - c \ne a - (b - c)`, id: 'ok'},
            {draw: [{seg: [[0.3, 2.4], [4.7, 2.4]], id: 'nl', color: 'muted'}, {point: [2.5, 2.4], id: 'n0', color: 'white', label: '$0$', anchor: 's'}, {point: [4, 2.4], id: 'na', color: 'green', label: '$a - 0 = a$', anchor: 'n'}]},
            {draw: {point: [1, 2.4], id: 'nm', color: 'pink', label: '$0 - a = -a$', anchor: 's'}, at: 4.5}] },
        { say: "So the line to keep. A group needs closure, associativity, an identity and inverses, and its Cayley table is a Latin square.",
          do: [{text: 'Group: closure, associativity, identity, inverses. The table is a Latin square.', id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 2 */
    { part: 'Examples of groups', k: [2], layout: 'split',
      figure: { view: [-3, 3, -2.8, 3], axes: false, equal: true },
      beats: [
        { say: "Groups turn up all over maths. Let's meet the main families, starting with the symmetries of a shape.",
          do: [{title: 'Examples of groups'}, {draw: [{poly: tri(0), id: 'T', fill: true, color: 'blue'}, {label: pt(90, 2.55), text: '$A$', id: 'LA'}, {label: pt(210, 2.55), text: '$B$', id: 'LB'}, {label: pt(330, 2.55), text: '$C$', id: 'LC'}]}] },
        { say: "Here's an equilateral triangle. A symmetry is a move that puts it back in its own outline. Turn it a third of a turn, a hundred and twenty degrees.",
          do: turn(0, 120), pause: 0.6 },
        { say: "It fits. Turn again, another hundred and twenty, and once more, and you're back where you started.",
          do: [...turn(120, 240), ...turn(240, 360).map((a) => ({...a, at: a.at + 2.6}))], pause: 0.6 },
        { say: "So there are three rotations, counting the do nothing move. And there are three reflections, one in each line through a corner and the middle of the opposite side. Here's the one through A.",
          do: [{draw: {seg: [pt(270, 1.6), pt(90, 2.2)], id: 'm', color: 'muted', dashed: true}}, {animate: {id: 'LB', to: {label: pt(330, 2.55)}, dur: 1.5}, at: 0.9}, {animate: {id: 'LC', to: {label: pt(210, 2.55)}, dur: 1.5}, at: 0.9}] },
        { say: "Six symmetries, and combining them means doing one after another. Do two symmetries, and you get a symmetry: closure. Doing nothing is the identity. And every move can be undone.",
          do: [{draw: [{seg: [pt(30, 1.6), pt(210, 2.2)], id: 'm2', color: 'muted', dashed: true}, {seg: [pt(150, 1.6), pt(330, 2.2)], id: 'm3', color: 'muted', dashed: true}]}, {draw: {arc: [[0, 0], 0.7, 100, 330], id: 'rot', color: 'orange'}}, {text: 'Symmetries of a shape, under doing one then another', id: 'e1', tone: 'good'}] },
        { say: "Next, matrices. The two by two matrices with non-zero determinant form a group under multiplication. The identity is I, the inverse is the inverse matrix, and the determinant of a product is the product of the determinants, so it's never zero.",
          t: R`Non-singular matrices: $\det(AB) = \det A\det B \ne 0$.`,
          do: [{clear: 'figure'}, {text: R`Non-singular matrices, under multiplication: $\det(AB) = \det A \det B \ne 0$`, id: 'e2', tone: 'good'},
            {draw: [{line: [O, [O[0] + 1, O[1]]], id: 'ax', color: 'muted'}, {line: [O, [O[0], O[1] + 1]], id: 'ay', color: 'muted'}, {poly: sqImg(1, 0, 0, 1), fill: true, id: 'sq', color: 'blue'}]},
            {animate: {id: 'sq', to: {poly: sqImg(1.5, 0.5, 0.5, 1.5)}, dur: 1.6}, at: 2.4}, {draw: {label: [0.2, -2.3], text: '$\\det = 2 \\ne 0$', id: 'dl', color: 'blue'}, at: 4}] },
        { say: "Then the integers mod n, under addition. And, if p is prime, the numbers one to p minus one under multiplication mod p. Prime matters: then every one has an inverse, by Bézout.",
          t: R`$\{0, \ldots, n - 1\}$ under $+_n$; $\{1, \ldots, p - 1\}$ under $\times_p$ for prime $p$.`,
          do: [{clear: 'figure'}, {text: R`$\{0, \ldots, n - 1\}$ under $+_n$; $\ \{1, \ldots, p - 1\}$ under $\times_p$, $p$ prime`, id: 'e3', tone: 'good'},
            {draw: ringL(['0', '1', '2', '3', '4'], 1.9, 'q', 'yellow', 0, 0.1, 2.45)}, {draw: [hopR(5, 0, 1, 1.9, 'q01', 'green', 0, 0.1), hopR(5, 1, 2, 1.9, 'q12', 'green', 0, 0.1), hopR(5, 2, 3, 1.9, 'q23', 'green', 0, 0.1), hopR(5, 3, 4, 1.9, 'q34', 'green', 0, 0.1), hopR(5, 4, 0, 1.9, 'q40', 'green', 0, 0.1)], at: 2.5}] },
        { say: "And last, permutations: ways of shuffling a list. We write one as two rows. The top row is where each thing starts, and below it is where it goes.",
          do: [{clear: 'all'}, {text: 'Permutations, under composition', tone: 'good'}, {math: R`\sigma = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 3 & 1 \end{pmatrix}, \quad \tau = \begin{pmatrix} 1 & 2 & 3 \\ 1 & 3 & 2 \end{pmatrix}`, id: 'p1'},
            {draw: [...prow(0, 'P'), ...prow(1, 'P'), ...prow(2, 'P')]}, {draw: [...parr(0, TAU, 'T', 'green'), {label: [-2.4, 0.95], text: '$\\tau$', id: 'tl', color: 'green'}], at: 3.5}, {draw: [...parr(1, SIG, 'S', 'pink'), {label: [-2.4, -0.95], text: '$\\sigma$', id: 'sl', color: 'pink'}], at: 5.5}] },
        { say: "Combine them like functions. Sigma tau means do tau first, then sigma. Check the convention in your question, though, because some books read left to right.",
          t: R`$\sigma\tau$: first $\tau$, then $\sigma$.`, do: [{text: R`$\sigma\tau$: do $\tau$ first, then $\sigma$`, tone: 'muted'}, {highlight: 'T1'}, {highlight: 'T2'}, {highlight: 'T3'}, {highlight: 'S1', at: 2.2}, {highlight: 'S2', at: 2.2}, {highlight: 'S3', at: 2.2}] },
        { say: "Follow one. Tau sends one to one, then sigma sends one to two. So sigma tau sends one to two.", t: R`$1 \xrightarrow{\tau} 1 \xrightarrow{\sigma} 2$`,
          do: [{math: R`1 \xrightarrow{\tau} 1 \xrightarrow{\sigma} 2`, id: 'f1'}, {draw: ppath(1, 1, 2, 'q1')}] },
        { say: "Tau sends two to three, and sigma sends three to one. And three goes to two, then to three. So sigma tau is one, two, three going to two, one, three.",
          t: R`$2 \to 3 \to 1$ and $3 \to 2 \to 3$, so $\sigma\tau = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \end{pmatrix}$.`,
          do: [{draw: ppath(2, 3, 1, 'q2', 'yellow')}, {draw: ppath(3, 2, 3, 'q3', 'blue'), at: 3}, {math: R`\sigma\tau = \begin{pmatrix} 1 & 2 & 3 \\ 2 & 1 & 3 \end{pmatrix}`, id: 'f2', at: 6}, {box: 'f2', at: 6.5}], pause: 1.2 },
        { say: "Your turn. Work out tau sigma, with sigma first.", t: R`Your turn: find $\tau\sigma$.`,
          do: [{clear: 'figure'}, {try: R`Pause the video and try: find $\tau\sigma$ (do $\sigma$ first).`, seconds: 35},
            {draw: [...prow(0, 'Q'), ...prow(1, 'Q'), ...prow(2, 'Q')], at: 0.7}, {draw: [...parr(0, SIG, 'U', 'pink'), {label: [-2.4, 0.95], text: '$\\sigma$', id: 'ul', color: 'pink'}], at: 0.7}, {draw: [...parr(1, TAU, 'V', 'green'), {label: [-2.4, -0.95], text: '$\\tau$', id: 'vl', color: 'green'}], at: 0.7}] },
        { say: "One goes to two under sigma, then to three under tau. Two goes to three, then to two. Three goes to one, then stays at one. So tau sigma sends one, two, three to three, two, one.",
          t: R`$\tau\sigma = \begin{pmatrix} 1 & 2 & 3 \\ 3 & 2 & 1 \end{pmatrix}$`,
          do: [{draw: ppath(1, 2, 3, 'w1')}, {draw: ppath(2, 3, 2, 'w2', 'yellow'), at: 3}, {draw: ppath(3, 1, 1, 'w3', 'blue'), at: 5.5}, {answer: R`$\tau\sigma = \begin{pmatrix} 1 & 2 & 3 \\ 3 & 2 & 1 \end{pmatrix}$`}], pause: 1.4 },
        { say: "Notice that's different from sigma tau. Groups don't have to be commutative. When every pair does commute, the group is called abelian.",
          do: [{clear: 'board'}, {math: R`\sigma\tau \ne \tau\sigma`, id: 'nc'}, {text: 'If $ab = ba$ for all pairs, the group is abelian', tone: 'muted'}] },
        { say: "The trap: the matrices must be non-singular. All two by two matrices under multiplication isn't a group, because the zero matrix has no inverse.",
          do: [{clear: 'figure'}, {math: R`\text{all } 2 \times 2 \text{ matrices under } \times`, id: 'bad'}, {strike: 'bad'},
            {draw: [{line: [O, [O[0] + 1, O[1]]], id: 'bx', color: 'muted'}, {line: [O, [O[0], O[1] + 1]], id: 'by', color: 'muted'}, {poly: sqImg(1, 0, 0, 1), fill: true, id: 'z', color: 'pink'}]},
            {animate: {id: 'z', to: {poly: sqImg(0, 0, 0, 0)}, dur: 1.4}, at: 3}, {draw: {label: [-0.95, 0.9], text: '$\\text{zero matrix: no way back}$', id: 'zl', color: 'pink', anchor: 'e'}, at: 4.5}] },
        { say: "So the line to keep. Symmetries, non-singular matrices, integers mod n under addition, one to p minus one under multiplication mod a prime, and permutations, are all groups.",
          do: [{text: 'Symmetries; non-singular matrices; $+_n$; $\\times_p$ for prime $p$; permutations.', id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 3 */
    { part: 'The order of a group and of an element', k: [3], layout: 'split',
      figure: { view: [-4.3, 4.3, -4.3, 4.3], axes: false, equal: true },
      beats: [
        { say: "Two words share a name here, so let's be careful. The order of a group is just how many elements it has.",
          do: [{title: 'Order'}, {text: R`Order of a group $|G|$: the number of elements`, id: 'o1'}, {draw: ring(6, 'r')}] },
        { say: "The order of an element g is the smallest number of times you combine g with itself to get back to the identity.",
          t: R`The order of $g$ is the least $n \ge 1$ with $g^n = e$.`, do: [{math: R`\text{order of } g: \text{ least } n \ge 1 \text{ with } g^n = e`, id: 'o2'}, {box: 'o2'}], pause: 1.2 },
        { say: "In adding mod six, start at nought and keep adding two. Two, four, then six, which is nought. Three steps, so two has order three.",
          do: [{draw: [hop(6, 0, 2, 'h1', 'green'), hop(6, 2, 4, 'h2', 'green'), hop(6, 4, 0, 'h3', 'green')]}, {math: R`2 + 2 + 2 \equiv 0: \ \text{order } 3`, id: 'o3'}] },
        { say: "And keep adding one? You visit every number before getting back, so one has order six, the same as the group.",
          do: [{draw: [0, 1, 2, 3, 4, 5].map((k) => hop(6, k, (k + 1) % 6, 'g' + k, 'orange'))}, {math: R`1: \text{ order } 6`, id: 'o4'}] },
        { say: "Here g to the n means g combined with itself n times. In an additive group, that's n lots of g, so you're looking for when n g is a multiple of six.",
          do: [...[0, 1, 2, 3, 4, 5].map((k) => ({fade: 'g' + k})), {highlight: 'h1', at: 0.6}, {highlight: 'h2', at: 0.6}, {highlight: 'h3', at: 0.6}, {draw: {label: [0, -2.2], text: '$3 \\times 2 = 6 \\equiv 0$', id: 'ng', color: 'green'}, at: 1.2}] },
        { say: "The identity always has order one, since it's already there. And in a finite group every element has an order, because its powers can't keep giving new elements forever.",
          do: [{fade: 'ng'}, {highlight: 'r0'}, {text: 'The identity has order 1', tone: 'muted'}] },
        { say: "Example. Find the order of each element of one to six under multiplication mod seven.", t: R`Orders in $\{1, \ldots, 6\}$ under $\times_7$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {text: R`Orders in $\{1, 2, 3, 4, 5, 6\}$ under $\times_7$`, id: 'q'}, {draw: ringL(['1', '2', '3', '4', '5', '6'], 3, 'm')}] },
        { say: "Powers of two: two, four, eight which is one. Order three. Powers of three: three, two, six, four, five, one. Order six.",
          t: R`$2, 4, 1$: order $3$. $\ 3, 2, 6, 4, 5, 1$: order $6$.`,
          do: [{math: R`2: 2, 4, 1 \quad 3: 3, 2, 6, 4, 5, 1`, id: 'x1'}, {draw: [hopR(6, 0, 1, 3, 'a0', 'green'), hopR(6, 1, 3, 3, 'a1', 'green'), hopR(6, 3, 0, 3, 'a2', 'green')]}, {fade: 'a0', at: 4}, {fade: 'a1', at: 4}, {fade: 'a2', at: 4}, {draw: [hopR(6, 0, 2, 3, 'b0', 'orange'), hopR(6, 2, 1, 3, 'b1', 'orange'), hopR(6, 1, 5, 3, 'b2', 'orange'), hopR(6, 5, 3, 3, 'b3', 'orange'), hopR(6, 3, 4, 3, 'b4', 'orange'), hopR(6, 4, 0, 3, 'b5', 'orange')], at: 4.2}] },
        { say: "Four goes four, two, one: order three. Five goes five, four, six, two, three, one: order six. And six squared is thirty six, which is one: order two.",
          do: [{math: R`4: 4, 2, 1 \quad 5: 5, 4, 6, 2, 3, 1 \quad 6: 6, 1`, id: 'x2'}, ...[0, 1, 2, 3, 4, 5].map((k) => ({fade: 'b' + k})), {draw: [hopR(6, 0, 3, 3, 'c0', 'pink'), hopR(6, 3, 1, 3, 'c1', 'pink'), hopR(6, 1, 0, 3, 'c2', 'pink')]},
            ...[0, 1, 2].map((k) => ({fade: 'c' + k, at: 3})), {draw: [hopR(6, 0, 4, 3, 'd0', 'blue'), hopR(6, 4, 3, 3, 'd1', 'blue'), hopR(6, 3, 5, 3, 'd2', 'blue'), hopR(6, 5, 1, 3, 'd3', 'blue'), hopR(6, 1, 2, 3, 'd4', 'blue'), hopR(6, 2, 0, 3, 'd5', 'blue')], at: 3.2},
            ...[0, 1, 2, 3, 4, 5].map((k) => ({fade: 'd' + k, at: 7.4})), {draw: [{seg: [ringP(6, 0, 2.85), ringP(6, 5, 2.85)], id: 'e6', color: 'yellow'}, {label: [0, 0], text: '$6^2 = 36 \\equiv 1$', id: 'e6l', color: 'yellow'}], at: 7.6}] },
        { say: "So the orders of one to six are one, three, six, three, six and two.",
          do: [{fade: 'e6'}, {fade: 'e6l'}, {table: [['$g$', '1', '2', '3', '4', '5', '6'], ['order', '1', '3', '6', '3', '6', '2']], id: 'ot'}], pause: 1.4 },
        { say: "Notice every order divides six, the order of the group. That's no accident, as we'll see in the next part.",
          do: [{highlight: 'ot'}, {draw: {label: [0, 0], text: '$1, 2, 3, 6 \\text{ all divide } 6$', id: 'dv', color: 'green'}}] },
        { say: "Your turn. Find the order of three under multiplication mod eleven.", t: R`Your turn: the order of $3$ under $\times_{11}$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: the order of $3$ in $\{1, \ldots, 10\}$ under multiplication mod $11$.`, seconds: 30}, ...[0, 1, 2].map((h) => ({draw: ringL(['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'], 3, 'y').filter((_, j) => j % 3 === h), at: 0.7}))] },
        { say: "Three, nine, twenty seven which is five, fifteen which is four, twelve which is one. Five steps, so the order is five.",
          t: R`$3, 9, 5, 4, 1$: order $5$.`, do: [{draw: [hopR(10, 0, 2, 3, 'f0', 'orange'), hopR(10, 2, 8, 3, 'f1', 'orange'), hopR(10, 8, 4, 3, 'f2', 'orange'), hopR(10, 4, 3, 3, 'f3', 'orange'), hopR(10, 3, 0, 3, 'f4', 'orange')]}, {answer: R`$3, 9, 5, 4, 1$: order $5$`}], pause: 1.4 },
        { say: "The slip: stopping at the first repeat that isn't the identity, or counting the identity's step as one too many. You stop exactly when you reach e, and count how many factors of g you used.",
          do: [{highlight: 'y0'}, ...[0, 1, 2, 3, 4].map((k) => ({highlight: 'f' + k, at: 1 + 0.5 * k})), {text: 'Stop when you first reach $e$; count the factors of $g$', tone: 'accent'}] },
        { say: "So the line to keep. The order of a group is its number of elements. The order of an element is the least n with g to the n equal to the identity.",
          do: [{text: R`$|G|$ = number of elements; order of $g$ = least $n$ with $g^n = e$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 4 */
    { part: "Subgroups and Lagrange's theorem", k: [4, 5], layout: 'split',
      figure: { view: [-4.3, 4.3, -4.3, 4.3], axes: false, equal: true },
      beats: [
        { say: "A subgroup is a smaller group living inside a bigger one, with the same operation. In adding mod twelve, the multiples of four, nought, four and eight, form one.",
          t: R`In $+_{12}$, $H = \{0, 4, 8\}$ is a subgroup.`,
          do: [{title: 'Subgroups'}, {draw: ring(12, 's')}, {math: R`H = \{0, 4, 8\}`, id: 'H'}] },
        { say: "To check a subset is a subgroup, you don't need all four axioms again. Associativity comes free from the big group. So check closure, that the identity is in it, and that inverses are in it.",
          do: [{list: ['closure', 'the identity is in it', 'each inverse is in it']}, {draw: [{point: at(12, 0, 3), id: 'H0', color: 'blue'}, {point: at(12, 4, 3), id: 'H4', color: 'blue'}, {point: at(12, 8, 3), id: 'H8', color: 'blue'}]}] },
        { say: "Four plus eight is twelve, which is nought. Four plus four is eight. It's closed. Nought is there, and four and eight are each other's inverses.",
          do: [{math: R`4 + 8 \equiv 0, \quad 4 + 4 = 8`, id: 'hc'}, {draw: [hopR(12, 0, 4, 3, 'k0', 'blue'), hopR(12, 4, 8, 3, 'k1', 'blue'), hopR(12, 8, 0, 3, 'k2', 'blue')]}] },
        { say: "Now shift the whole subgroup along by one: one, five, nine. That's called a coset. Shift by two: two, six, ten. And by three: three, seven, eleven.",
          do: [{fade: 'k0'}, {fade: 'k1'}, {fade: 'k2'}, ...[1, 2, 3].map((c, i) => ({draw: [c, c + 4, c + 8].map((k) => ({point: at(12, k, 3), id: 'C' + k, color: COS[c]})), at: 0.8 + 2.2 * i}))] },
        { say: "Look at that. The twelve elements split into four cosets, each the same size as H, with no overlaps. So three times four is twelve, and three divides twelve.",
          t: R`$4$ cosets of size $3$: $3 \times 4 = 12$.`, do: [{math: R`|H| \times 4 = 3 \times 4 = 12`, id: 'cs'}] },
        { say: "That's Lagrange's theorem. The order of a subgroup always divides the order of the group.",
          do: [{clear: 'board'}, {title: "Lagrange's theorem"}, {math: R`|H| \text{ divides } |G|`, id: 'L'}, {box: 'L'}], pause: 1.4 },
        { say: "So why does it always work? Every coset has exactly as many elements as H, because combining with a fixed element never sends two elements to the same place. And two cosets either match exactly or don't overlap at all. So the cosets chop G into equal pieces.",
          do: [{text: 'Cosets: all the same size as $H$, and they never overlap', tone: 'muted'}, {draw: [0, 1, 2, 3].map((c) => ({poly: [c, c + 4, c + 8].map((k) => at(12, k, 2.95)), id: 'Q' + c, color: COS[c]}))}] },
        { say: "And a bonus. Each element generates a subgroup, made of its powers, with as many elements as its order. So the order of every element divides the order of the group too.",
          do: [{math: R`\text{order of } g \text{ divides } |G|`, id: 'L2'}, {box: 'L2'}], pause: 1.2 },
        { say: "Example. Can a group of order fifteen have an element of order four? No. Four doesn't divide fifteen.", t: R`$|G| = 15$: an element of order $4$? No, $4 \nmid 15$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`|G| = 15: \ \text{order } 4? \ 4 \nmid 15`, id: 'x1'},
            {draw: Array.from({length: 15}, (_, i) => ({point: [+(-3.85 + 0.55 * i).toFixed(2), 1.4], id: 'd' + i, color: 'yellow'})), at: 0.4},
            {draw: [0, 1, 2].map((j) => ({rect: [[-4.1 + 2.2 * j, 0.95], 2.15, 0.9], id: 'gb' + j, color: 'green'})), at: 4.5},
            {draw: [{rect: [[2.5, 0.95], 1.6, 0.9], id: 'gl', color: 'pink', dashed: true}, {label: [3.3, 0.6], text: '$3 \\text{ left over}$', id: 'gll', color: 'pink', anchor: 's'}], at: 5.4}] },
        { say: "And which orders could the subgroups of a group of order twelve have? Only the factors of twelve: one, two, three, four, six and twelve.",
          do: [{math: R`|G| = 12: \ |H| \in \{1, 2, 3, 4, 6, 12\}`, id: 'x2'},
            {draw: Array.from({length: 12}, (_, i) => ({point: [+(-3.3 + 0.6 * i).toFixed(2), -1.6], id: 'e' + i, color: 'blue'}))},
            {draw: [0, 1, 2, 3].map((j) => ({rect: [[-3.55 + 1.8 * j, -2.05], 1.7, 0.9], id: 'eb' + j, color: 'green'})), at: 3}] },
        { say: "Your turn. The set one, two, four, five, seven, eight is a group under multiplication mod nine. Show that one, four, seven is a subgroup, and check its order against Lagrange.",
          t: R`Your turn: show $\{1, 4, 7\}$ is a subgroup of $\{1, 2, 4, 5, 7, 8\}$ under $\times_9$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: show that $\{1, 4, 7\}$ is a subgroup of $\{1, 2, 4, 5, 7, 8\}$ under multiplication mod $9$.`, seconds: 45}, {draw: ringL(['1', '2', '4', '5', '7', '8'], 3, 'n')}] },
        { say: "Four times four is sixteen, which is seven. Four times seven is twenty eight, which is one. Seven times seven is forty nine, which is four. So it's closed. One is the identity, and four and seven are inverses. Order three, which divides six.",
          t: R`$4 \times 4 \equiv 7$, $4 \times 7 \equiv 1$, $7 \times 7 \equiv 4$; identity $1$; $4^{-1} = 7$. $3 \mid 6$.`,
          do: [{draw: [{point: ringP(6, 0, 3), id: 'n1', color: 'blue'}, {point: ringP(6, 2, 3), id: 'n4', color: 'blue'}, {point: ringP(6, 4, 3), id: 'n7', color: 'blue'}]}, {draw: [hopR(6, 0, 2, 3, 'j0', 'blue'), hopR(6, 2, 4, 3, 'j1', 'blue'), hopR(6, 4, 0, 3, 'j2', 'blue')], at: 1}, {answer: R`Closed, contains $1$, $4^{-1} = 7$: a subgroup of order $3$, and $3 \mid 6$`}], pause: 1.4 },
        { say: "The trap: Lagrange only works one way. A factor of the order doesn't promise a subgroup of that size. Use it to rule things out, not to prove they exist.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`d \mid |G| \Rightarrow \text{a subgroup of order } d`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. Check closure, identity and inverses for a subgroup. Its order divides the order of the group, and so does the order of every element.",
          do: [{text: R`Subgroup: closure, identity, inverses. Lagrange: $|H|$ and every element's order divide $|G|$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 5 */
    { part: 'Cyclic groups', k: [6], layout: 'split',
      figure: { view: [-4.3, 4.3, -4.3, 4.3], axes: false, equal: true },
      beats: [
        { say: "Some groups can be built from just one element. Keep combining it with itself, and you reach everything. Those are cyclic groups.",
          do: [{title: 'Cyclic groups'}, {draw: ring(6, 'c')}] },
        { say: "In adding mod six, keep adding one: one, two, three, four, five, nought. Every element. So one generates the group.",
          do: [{draw: [0, 1, 2, 3, 4, 5].map((k) => hop(6, k, (k + 1) % 6, 'u' + k, 'green'))}, {math: R`\langle 1 \rangle = \{1, 2, 3, 4, 5, 0\}`, id: 'g1'}] },
        { say: "So does five: five, four, three, two, one, nought, going the other way round. But two only reaches nought, two and four.",
          t: R`$\langle 5 \rangle$ is the whole group; $\langle 2 \rangle = \{2, 4, 0\}$.`,
          do: [{draw: [hop(6, 0, 2, 'v0', 'pink'), hop(6, 2, 4, 'v1', 'pink'), hop(6, 4, 0, 'v2', 'pink')]}, {math: R`\langle 5 \rangle = G, \quad \langle 2 \rangle = \{2, 4, 0\}`, id: 'g2'}] },
        { say: "So a group of order n is cyclic exactly when it has an element of order n. That element is a generator.",
          t: R`$G$ is cyclic $\iff$ it has an element of order $|G|$.`,
          do: [{math: R`G \text{ cyclic} \iff \text{some } g \text{ has order } |G|`, id: 'g3'}, {box: 'g3'}], pause: 1.4 },
        { say: "Cyclic groups are always abelian. Why? Any two elements are powers of the generator, g to the a and g to the b, and either way round they combine to g to the a plus b.",
          t: R`$g^a g^b = g^{a + b} = g^b g^a$`, do: [{math: R`g^a g^b = g^{a + b} = g^b g^a`, id: 'g4'}] },
        { say: "And here's a lovely consequence of Lagrange. If a group has prime order p, any element except the identity has an order dividing p, so its order is p. So every group of prime order is cyclic.",
          do: [{text: 'Prime order $\\Rightarrow$ cyclic', tone: 'good', id: 'g5'}, {box: 'g5'}], pause: 1.2 },
        { say: "Example. Show that one, two, four, five, seven, eight under multiplication mod nine is cyclic.", t: R`Show $\{1, 2, 4, 5, 7, 8\}$ under $\times_9$ is cyclic.`,
          do: [{clear: 'all'}, {title: 'Example'}, {text: R`$\{1, 2, 4, 5, 7, 8\}$ under $\times_9$`, id: 'q'}, {draw: ringL(['1', '2', '4', '8', '7', '5'], 3, 'p')}] },
        { say: "Try two. Two, four, eight, sixteen which is seven, fourteen which is five, ten which is one. Six different elements.",
          t: R`$2, 4, 8, 7, 5, 1$`, do: [{math: R`2^1, \ldots, 2^6: \ 2, 4, 8, 7, 5, 1`, id: 'x1'}, ...[0, 1, 2, 3, 4, 5].map((k) => ({draw: hopR(6, k, (k + 1) % 6, 3, 'w' + k, 'green'), at: 0.6 + 1.1 * k}))] },
        { say: "So two has order six, the order of the group, and generates it. The group is cyclic.", do: [{math: R`\langle 2 \rangle = G: \text{ cyclic}`, id: 'x2'}, {box: 'x2'}], pause: 1.4 },
        { say: "A group that isn't cyclic: one, three, five, seven under multiplication mod eight. Every element squares to one, so nothing has order four.",
          do: [{clear: 'figure'}, {text: R`$\{1, 3, 5, 7\}$ under $\times_8$: every $g^2 = 1$, so not cyclic`, tone: 'muted'}, {draw: ringL(['1', '3', '5', '7'], 3, 's')}, {draw: [hopR(4, 1, 0, 3, 'sq0', 'pink'), hopR(4, 2, 0, 3, 'sq1', 'pink'), hopR(4, 3, 0, 3, 'sq2', 'pink')], at: 2.5}] },
        { say: "Your turn. Find all the generators of nought to seven under addition mod eight.", t: R`Your turn: all generators of $\{0, \ldots, 7\}$ under $+_8$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: find all the generators of $\{0, 1, \ldots, 7\}$ under addition mod $8$.`, seconds: 35}, {draw: ringL(['0', '1', '2', '3', '4', '5', '6', '7'], 3, 'z')}] },
        { say: "An element generates when its multiples reach everything, which happens when it shares no factor with eight. So one, three, five and seven.",
          t: R`The $g$ with $\gcd(g, 8) = 1$: $1, 3, 5, 7$.`, do: [{draw: [1, 3, 5, 7].map((k) => ({point: ringP(8, k, 3), id: 'gz' + k, color: 'green'}))}, {draw: [hopR(8, 0, 3, 3, 'st0', 'orange'), hopR(8, 3, 6, 3, 'st1', 'orange'), hopR(8, 6, 1, 3, 'st2', 'orange'), hopR(8, 1, 4, 3, 'st3', 'orange'), hopR(8, 4, 7, 3, 'st4', 'orange'), hopR(8, 7, 2, 3, 'st5', 'orange'), hopR(8, 2, 5, 3, 'st6', 'orange'), hopR(8, 5, 0, 3, 'st7', 'orange')], at: 1.5}, {answer: R`$1, 3, 5, 7$`}], pause: 1.4 },
        { say: "The slip: finding one element that isn't a generator, and deciding the group isn't cyclic. You need to show no element at all has order n.",
          do: [{clear: 'board'}, {title: 'Watch out'}, ...[0, 1, 2, 3, 4, 5, 6, 7].map((k) => ({fade: 'st' + k})), {draw: [hopR(8, 0, 2, 3, 'tw0', 'pink'), hopR(8, 2, 4, 3, 'tw1', 'pink'), hopR(8, 4, 6, 3, 'tw2', 'pink'), hopR(8, 6, 0, 3, 'tw3', 'pink')]}, {math: R`\langle 2 \rangle \ne G \Rightarrow G \text{ not cyclic}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. A cyclic group is generated by one element, an element whose order equals the order of the group. Every group of prime order is cyclic.",
          do: [{text: R`Cyclic: $G = \langle g \rangle$, with $g$ of order $|G|$. Prime order $\Rightarrow$ cyclic.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 6 */
    { part: 'Isomorphism', k: [7, 8], layout: 'split',
      figure: { view: [-2, 2, -2, 2], axes: false, equal: true },
      beats: [
        { say: "Here are two groups that look completely different. Adding mod four, on nought, one, two, three. And multiplying the numbers one, i, minus one and minus i.",
          t: R`$\{0, 1, 2, 3\}$ under $+_4$, and $\{1, i, -1, -i\}$ under $\times$.`,
          do: [{title: 'Isomorphism'}, {draw: [{seg: [[-1.6, 0], [1.6, 0]], id: 'ox', color: 'muted'}, {seg: [[0, -1.6], [0, 1.6]], id: 'oy', color: 'muted'}, {circle: [[0, 0], 1], id: 'uc', color: 'muted'}, {point: [1, 0], id: 'z0', label: '$1$', anchor: 'se'}, {point: [0, 1], id: 'z1', label: '$i$', anchor: 'ne'}, {point: [-1, 0], id: 'z2', label: '$-1$', anchor: 'sw'}, {point: [0, -1], id: 'z3', label: '$-i$', anchor: 'se'}]}] },
        { say: "Multiplying by i turns a point a quarter turn round the circle. Do it four times, and you're back at one.",
          do: [{draw: {vector: [[0, 0], [1, 0]], id: 'rv', color: 'orange'}}, {animate: {id: 'rv', to: {vector: [[0, 0], [0.707, 0.707]]}, dur: 0.6}, at: 0.6}, {animate: {id: 'rv', to: {vector: [[0, 0], [0, 1]]}, dur: 0.6}, at: 1.2},
            {animate: {id: 'rv', to: {vector: [[0, 0], [-0.707, 0.707]]}, dur: 0.6}, at: 1.8}, {animate: {id: 'rv', to: {vector: [[0, 0], [-1, 0]]}, dur: 0.6}, at: 2.4}] },
        { say: "And adding one mod four steps round nought, one, two, three, and back. Same pattern! Match k with i to the k.",
          t: R`Match $k \leftrightarrow i^k$.`, do: [{fade: 'rv'}, {draw: [[0.62, 0.2], [0.2, 0.62], [-0.62, 0.2], [-0.2, -0.62]].map((q, k) => ({label: q, text: '$' + k + '$', id: 'kk' + k, color: 'green'}))}, {math: R`0 \leftrightarrow 1, \ 1 \leftrightarrow i, \ 2 \leftrightarrow -1, \ 3 \leftrightarrow -i`, id: 'mt'}] },
        { say: "Under this matching, adding exponents is multiplying powers: i to the a times i to the b is i to the a plus b. So combine then match, or match then combine, and you land in the same place.",
          t: R`$i^a \times i^b = i^{a + b}$`, do: [{math: R`\phi(a +_4 b) = i^{a + b} = i^a \times i^b = \phi(a)\phi(b)`, id: 'hom'}, {box: 'hom'}], pause: 1.2 },
        { say: "That's an isomorphism: a one to one matching between the elements that keeps the operation. The two Cayley tables have the same pattern, just with new labels.",
          do: [{clear: 'board'}, {math: R`\phi: G \to H \text{ a bijection with } \phi(ab) = \phi(a)\phi(b)`, id: 'def'}, {box: 'def'}], pause: 1.4 },
        { say: "If such a matching exists, we say the groups are isomorphic. As groups, they're the same thing.",
          do: [{math: R`\{0, 1, 2, 3\}, +_4 \;\cong\; \{1, i, -1, -i\}, \times`, id: 'iso'}, ...[0, 1, 2, 3].map((k) => ({highlight: 'kk' + k, at: 0.8}))] },
        { say: "So how do you show two groups aren't isomorphic? You only need one difference in structure. An isomorphism keeps orders, so count the elements of each order.",
          do: [{text: 'Not isomorphic: find a property that differs, such as the number of elements of each order', tone: 'good', id: 'n1'}, ...[0, 1, 2, 3].map((k) => ({fade: 'kk' + k, at: 2})),
            {draw: [[0.62, 0.2], [0.2, 0.62], [-0.62, 0.2], [-0.2, -0.62]].map((q, k) => ({label: q, text: '$' + [1, 4, 2, 4][k] + '$', id: 'od' + k, color: 'orange'})).concat({label: [-1.3, 1.6], text: '$\\text{orders}$', id: 'odl', color: 'orange'}), at: 2.4}] },
        { say: "Compare adding mod four with one, three, five, seven under multiplication mod eight. Both have order four.", t: R`$+_4$ against $\{1, 3, 5, 7\}$ under $\times_8$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {table: [['order', '1', '2', '4'], ['$+_4$', '1', '1', '2'], ['$\\times_8$', '1', '3', '0']]},
            {draw: ringL(['0', '1', '2', '3'], 0.55, 'L', 'yellow', -1.1, 0, 0.8).concat({label: [-1.1, 1.3], text: '$+_4$', id: 'Lt', color: 'muted'})},
            {draw: ringL(['1', '3', '5', '7'], 0.55, 'M', 'yellow', 1.1, 0, 0.8).concat({label: [1.1, 1.3], text: '$\\times_8$', id: 'Mt', color: 'muted'}), at: 1.5}] },
        { say: "In adding mod four, one and three have order four. In the other group, every element except the identity has order two. Nothing has order four.",
          do: [{draw: [hopR(4, 0, 1, 0.55, 'Lh0', 'orange', -1.1, 0), hopR(4, 1, 2, 0.55, 'Lh1', 'orange', -1.1, 0), hopR(4, 2, 3, 0.55, 'Lh2', 'orange', -1.1, 0), hopR(4, 3, 0, 0.55, 'Lh3', 'orange', -1.1, 0)]}, {draw: [{label: [-1.1, -1.3], text: '$\\text{order } 4$', id: 'Lo', color: 'orange'}], at: 1.6},
            {draw: [hopR(4, 1, 0, 0.55, 'Mh0', 'pink', 1.1, 0), hopR(4, 2, 0, 0.55, 'Mh1', 'pink', 1.1, 0), hopR(4, 3, 0, 0.55, 'Mh2', 'pink', 1.1, 0)], at: 4.5}, {draw: [{label: [1.1, -1.3], text: '$\\text{all order } 2$', id: 'Mo', color: 'pink'}], at: 5.6}] },
        { say: "So they can't be isomorphic. An isomorphism would have to send an element of order four to another element of order four, and there isn't one.",
          do: [{text: 'One has elements of order 4, the other does not: not isomorphic', id: 'x', tone: 'good'}, {box: 'x'}], pause: 1.4 },
        { say: "Your turn. The symmetries of an equilateral triangle form a group of order six. Is it isomorphic to adding mod six?",
          t: R`Your turn: is the symmetry group of an equilateral triangle isomorphic to $+_6$?`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: are the triangle's six symmetries isomorphic to $\{0, \ldots, 5\}$ under $+_6$?`, seconds: 40},
            {draw: [{poly: [90, 210, 330].map((a) => { const q = pt(a, 0.62); return [+(q[0] - 1).toFixed(3), q[1]]; }), id: 'tr', fill: true, color: 'blue'}]},
            {draw: ringL(['0', '1', '2', '3', '4', '5'], 0.55, 'S', 'yellow', 1, 0, 0.85)}] },
        { say: "No. In adding mod six, one has order six. But the triangle's symmetries have orders one, two or three: the turns have order three, and the reflections order two. Also, adding is commutative and the symmetries aren't.",
          do: [{draw: [hopR(6, 0, 1, 0.55, 'Sh0', 'orange', 1, 0), hopR(6, 1, 2, 0.55, 'Sh1', 'orange', 1, 0), hopR(6, 2, 3, 0.55, 'Sh2', 'orange', 1, 0), hopR(6, 3, 4, 0.55, 'Sh3', 'orange', 1, 0), hopR(6, 4, 5, 0.55, 'Sh4', 'orange', 1, 0), hopR(6, 5, 0, 0.55, 'Sh5', 'orange', 1, 0)]}, {draw: {label: [1, -1.35], text: '$\\text{order } 6$', id: 'So', color: 'orange'}, at: 1.8},
            {draw: [{arc: [[-1, 0], 0.95, 60, 330], id: 'ta', color: 'green'}, {seg: [[-1, -0.6], [-1, 0.9]], id: 'tm', color: 'pink', dashed: true}], at: 4}, {draw: {label: [-1, -1.35], text: '$\\text{orders } 3, 2$', id: 'To', color: 'green'}, at: 5},
            {answer: 'No: $+_6$ has an element of order $6$; the symmetries have orders $1, 2, 3$ only'}], pause: 1.4 },
        { say: "The trap: thinking two groups of the same order must be isomorphic. Same size isn't enough. And a matching of elements must keep the operation, not just pair them off.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`|G| = |H| \Rightarrow G \cong H`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. Isomorphic groups have a one to one matching that keeps the operation. To show they're not, find a difference, like the number of elements of each order.",
          do: [{text: R`$G \cong H$: a bijection with $\phi(ab) = \phi(a)\phi(b)$. Not isomorphic: count the elements of each order.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] }
  ] };
})();
