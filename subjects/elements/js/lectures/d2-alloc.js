/* Elements lecture: Allocation problems (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-alloc",
 "viz": [
  "table",
  {
   "h": [
    "",
    "task 1",
    "task 2",
    "task 3"
   ],
   "r": [
    [
     "A",
     "9",
     "6",
     "8"
    ],
    [
     "B",
     "4",
     "7",
     "5"
    ],
    [
     "C",
     "6",
     "3",
     "9"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     3
    ],
    [
     1,
     1
    ],
    [
     2,
     2
    ]
   ]
  }
 ],
 "hook": "So today, we're going to give each person exactly one job, so that the total cost, or the total time, is as small as possible. Think of a manager deciding which of four runners should swim, cycle, run or kayak in a relay. And by the end, you'll be able to solve problems like that with the Hungarian algorithm, even when you want the biggest profit, or some pairings aren't allowed. It's called Hungarian because Harold Kuhn based it, in 1955, on the work of two Hungarian mathematicians, Konig and Egervary.",
 "ideas": [
  "So how does it start? Reduce the rows first. Find the smallest entry in each row, and subtract it from every entry in that row. Then do the same for each column. Why doesn't this change the answer? Taking the same amount off a whole row lowers every allocation by the same amount, so the best one stays the best. And now there are zeros to work with.",
  "Next, cover all the zeros with as few straight lines as possible, horizontal or vertical. Have a look at the table. If the number of lines equals the size of the table, say three lines for a three by three, then there's an allocation using only zeros, and it's optimal. If you need fewer lines, you're not there yet.",
  "So what do you do then? Find the smallest number that isn't covered by any line. Subtract it from every uncovered entry, and add it to every entry that's covered twice, where two lines cross. Entries covered once stay the same. Then cover the zeros again, and repeat until the lines match the size of the table.",
  "What if there are four workers but only three tasks? The table has to be square, so add a dummy column, a pretend task. Fill it with equal numbers, usually zeros. Whoever ends up with the dummy task simply doesn't get a real one. Questions often ask you to say what that means in context.",
  "Now the twist: what if the numbers are profits, and you want the biggest total? The algorithm only minimises. So subtract every entry from the largest entry in the original table. Big profits become small numbers, and you minimise those as usual. But here's the trap: when you add up the answer, use the original profits, not the reduced numbers.",
  "Sometimes the data are incomplete. Maybe one worker can't do one task at all. Then put a very large number in that cell, much bigger than anything else. The algorithm will never choose it. That feels pretty reasonable: an enormous cost is the same as not allowed.",
  "Finally, you can write an allocation problem as a linear program. Let x i j be one if worker i does task j, and zero if not. Minimise the total cost, the sum of each cost times its x i j. Each worker does exactly one task, so each row of x's adds up to one. And each task is done by exactly one worker, so each column adds up to one too."
 ],
 "examples": [
  {
   "q": "Reduce the cost matrix with rows $(9, 6, 8)$, $(4, 7, 5)$ and $(6, 3, 9)$.",
   "steps": [
    "\\text{rows minus } 6,\\ 4,\\ 3: \\ (3, 0, 2),\\ (0, 3, 1),\\ (3, 0, 6)",
    "\\text{column 3 minus } 1: \\ (3, 0, 1),\\ (0, 3, 0),\\ (3, 0, 5)"
   ],
   "a": "(3, 0, 1),\\ (0, 3, 0),\\ (3, 0, 5)"
  },
  {
   "q": "The zeros in that reduced matrix can be covered by $2$ lines. Can an allocation be made yet?",
   "steps": [
    "\\text{A } 3 \\times 3 \\text{ problem needs } 3 \\text{ lines}",
    "\\text{Not yet: adjust the matrix by the smallest uncovered value}"
   ],
   "a": "\\text{no}"
  },
  {
   "q": "Complete the allocation and find the minimum cost.",
   "steps": [
    "\\text{smallest uncovered value } 1: \\ (2, 0, 0),\\ (0, 4, 0),\\ (2, 0, 4)",
    "C \\to 2,\\quad A \\to 3,\\quad B \\to 1",
    "\\text{cost} = 8 + 4 + 3 = 15"
   ],
   "a": "15"
  },
  {
   "q": "Workers $A$ and $B$ earn profits of $5$ and $8$ ($A$ on tasks $1$ and $2$) and $7$ and $6$ ($B$ on tasks $1$ and $2$). Find the allocation that maximises the profit.",
   "steps": [
    "\\text{largest entry } 8: \\ (8 - 5,\\ 8 - 8) = (3, 0),\\quad (8 - 7,\\ 8 - 6) = (1, 2)",
    "\\text{reduce rows: } (3, 0),\\ (0, 1)",
    "A \\to 2,\\quad B \\to 1:\\ \\text{profit} = 8 + 7 = 15"
   ],
   "a": "A \\to 2,\\ B \\to 1,\\ 15",
   "say": [
    "Subtract every profit from the largest, eight. Row A becomes three and nought, and row B becomes one and two.",
    "Reduce the rows: row B loses one, giving nought and one.",
    "The zeros give A to task two and B to task one. Add the original profits: eight plus seven, which is fifteen."
   ]
  },
  {
   "q": "Write a $3 \\times 3$ allocation problem with costs $c_{ij}$ as a linear programming problem.",
   "steps": [
    "x_{ij} = 1 \\text{ if worker } i \\text{ does task } j \\text{, otherwise } 0",
    "\\text{Minimise } C = \\sum_{i=1}^{3}\\sum_{j=1}^{3} c_{ij}x_{ij}",
    "\\sum_{j} x_{ij} = 1 \\text{ for each } i,\\quad \\sum_{i} x_{ij} = 1 \\text{ for each } j"
   ],
   "a": "\\text{minimise } \\sum c_{ij}x_{ij}",
   "say": [
    "Each variable is one if that worker does that task, and zero otherwise.",
    "The objective is to minimise the total cost: every cost times its variable, added up.",
    "Each worker does exactly one task, and each task gets exactly one worker, so every row and every column of variables adds up to one."
   ]
  }
 ]
});

/* The video, written by hand: one part per syllabus point. The cost tables are drawn as grids in the figure, their
   numbers changed in place as the algorithm runs. Checked by brute force: the 4 by 4 table's least cost is 42
   (A2, B1, C3, D4, unique); the dummy example's is 15 (P4, Q2, R3; job 1 left); with P unable to do job 4 it is 16;
   the profit table's greatest profit is 42 (A3, B2, C1). */
(function () {
  /* a table drawn as a grid: rows named down the left, columns along the top, its numbers changed in place */
  const grid = (rows, cols, M, X0 = 1) => {
    const n = rows.length, m = cols.length, cur = {}, at = (i, j) => [X0 + j + 0.5, n - i - 0.5];
    let k = 0;
    const num = (i, j, v, color) => { const id = 'c' + i + j + '_' + (++k); cur[i + ',' + j] = id; return {label: at(i, j), text: '$' + v + '$', anchor: 'c', color, id}; };
    const g = {
      M: M.map(r => r.slice()),
      draw: () => ({draw: [{rect: [[X0, 0], m, n], color: 'muted', id: 'box'},
        ...rows.map((r, i) => ({label: [X0 - 0.5, n - i - 0.5], text: r, anchor: 'c', color: 'blue', id: 'r' + i})),
        ...cols.map((c, j) => ({label: [X0 + j + 0.5, n + 0.4], text: c, anchor: 'c', color: 'blue', id: 'k' + j})),
        ...M.flatMap((r, i) => r.map((v, j) => num(i, j, v, 'white')))]}),
      /* change to a new table: only the cells that change are redrawn, in yellow */
      to: (M2, t0 = 0.2) => { const f = [], d = []; M2.forEach((r, i) => r.forEach((v, j) => { if (v !== g.M[i][j]) { f.push({fade: cur[i + ',' + j], at: t0}); d.push(num(i, j, v, 'yellow')); } })); g.M = M2.map(r => r.slice()); return d.length ? [...f, {draw: d, at: t0 + 0.1}] : []; },
      side: (vals, sign, tag) => ({draw: vals.map((v, i) => ({label: [X0 + m + 0.55, n - i - 0.5], text: '$' + sign + v + '$', anchor: 'c', color: 'pink', id: tag + i}))}),
      top: (vals, sign, tag) => ({draw: vals.map((v, j) => ({label: [X0 + j + 0.5, -0.4], text: '$' + sign + v + '$', anchor: 'c', color: 'pink', id: tag + j}))}),
      row: (i, id) => ({draw: {seg: [[X0 - 0.2, n - i - 0.5], [X0 + m + 0.2, n - i - 0.5]], color: 'yellow', id}}),
      col: (j, id) => ({draw: {seg: [[X0 + j + 0.5, -0.2], [X0 + j + 0.5, n + 0.15]], color: 'yellow', id}}),
      ring: (i, j, id) => ({draw: {circle: [at(i, j), 0.34], color: 'green', id}}),
      id: (i, j) => cur[i + ',' + j]
    };
    return g;
  };
  const W = ['$A$', '$B$', '$C$', '$D$'], J = ['$1$', '$2$', '$3$', '$4$'];
  const C0 = [[18, 11, 9, 11], [13, 11, 19, 14], [16, 18, 8, 11], [14, 14, 13, 10]];
  const C1 = [[9, 2, 0, 2], [2, 0, 8, 3], [8, 10, 0, 3], [4, 4, 3, 0]];
  const C2 = [[7, 2, 0, 2], [0, 0, 8, 3], [6, 10, 0, 3], [2, 4, 3, 0]];
  const C3 = [[5, 0, 0, 2], [0, 0, 10, 5], [4, 8, 0, 3], [0, 2, 3, 0]];
  const fig4 = {view: [-0.2, 6.3, -0.9, 5.0], axes: false, grid: false, equal: true};
  const g1 = grid(W, J, C0), g2 = grid(W, J, C2), g3 = grid(W, J, C2), g6 = grid(W, J, C0);
  const PQ = ['$P$', '$Q$', '$R$', '$\\text{dummy}$'], D0 = [[7, 5, 8, 6], [6, 4, 7, 9], [9, 6, 5, 8], [0, 0, 0, 0]];
  const g4 = grid(PQ, J, D0, 1.5);
  const g2b = grid(['$X$', '$Y$', '$Z$'], ['$1$', '$2$', '$3$'], [[0, 4, 0], [3, 0, 5], [0, 2, 6]]);
  const g4b = grid(PQ, J, [[7, 5, 8, '\\times'], [6, 4, 7, 9], [9, 6, 5, 8], [0, 0, 0, 0]], 1.5);
  const tint = (a, color, at) => Object.assign(a, {at}, {draw: Object.assign(a.draw, {color})});
  const PR = [[12, 9, 15], [10, 14, 11], [13, 8, 9]], g5 = grid(['$A$', '$B$', '$C$'], ['$1$', '$2$', '$3$'], PR);

  EL.lec.specs['d2-alloc'].video = { asks: 2, scenes: [

  { part: 'Reducing the table', k: [0], layout: 'split', figure: fig4, beats: [
    { say: "So today, we're going to share out jobs: four workers, four tasks, one each, as cheaply as possible. And by the end, you'll be able to use the Hungarian algorithm, handle tables that aren't square, maximise profit instead of cost, and write the whole thing as a linear program.",
      do: [{title: 'Reducing the table'}, g1.draw()] },
    { say: "Here's the table. The rows are workers, A to D. The columns are tasks, one to four. Each number is what it costs for that worker to do that task.",
      do: [{text: 'Rows: workers. Columns: tasks. Entries: costs.', id: 'key'}, ...[0, 1, 2, 3].map(i => ({highlight: 'r' + i})), ...[0, 1, 2, 3].map(j => ({highlight: 'k' + j, at: 1.6})), Object.assign(g1.ring(0, 0, 'e18'), {at: 3.2}), {draw: {label: [3, -0.45], text: '$A$ does task $1$: cost $18$', anchor: 'c', color: 'green', id: 'e18t'}, at: 3.4}] },
    { say: "Why not just try every allocation? With four workers there are twenty-four. With ten, there are over three and a half million. We need something cleverer.",
      t: "Four workers: $4! = 24$ allocations. Ten workers: $10! = 3\\,628\\,800$.",
      do: [{fade: 'e18'}, {fade: 'e18t'}, {math: '4! = 24, \\qquad 10! = 3\\,628\\,800', id: 'fact'}] },
    { say: "Here's the key insight. Every allocation uses exactly one cell from each row. So what happens if we take nine off every cost in row A?",
      do: [{text: 'Every allocation uses exactly one cell from each row.', tone: 'accent', id: 'ins'}, {highlight: 'r0'}] },
    { say: "Every single allocation gets exactly nine cheaper. So they all keep the same order, and the best one is still the best. The same goes for any row, and any column.",
      do: [{text: 'Take $9$ off row $A$: every allocation costs exactly $9$ less, so the best stays the best.', id: 'why'}, {box: 'why'}], pause: 1.4 },
    { say: "So we can subtract freely to make zeros. And a zero is a task that costs a worker nothing extra. If we can find an allocation using only zeros, it must be the best.",
      do: [{text: 'An allocation using only zeros costs nothing extra: it is optimal.', id: 'zero'}, {math: '\\text{entries} \\ge 0 \\ \\Rightarrow\\ \\text{an all-zero allocation is cheapest}', id: 'zm'}] },
    { say: "Step one: reduce the rows. Subtract each row's smallest entry from that row. Row A's smallest is nine, B's is eleven, C's is eight, and D's is ten.",
      t: "Reduce rows: subtract $9$, $11$, $8$ and $10$.",
      do: [{clear: 'board'}, {text: 'Step 1: subtract each row’s least entry from the row.', id: 's1'}, g1.side([9, 11, 8, 10], '-', 'rm')] },
    { say: "Here's the result. Every row now has at least one zero.",
      do: [...g1.to(C1), {fade: 'rm0', at: 2}, {fade: 'rm1', at: 2}, {fade: 'rm2', at: 2}, {fade: 'rm3', at: 2}] },
    { say: "Step two: reduce the columns of the new table. Look down each column for its smallest entry. Column one's is two. Columns two, three and four already have a zero.",
      t: "Reduce columns: column $1$'s least entry is $2$; the others already have a zero.",
      do: [{text: 'Step 2: subtract each column’s least entry from the column.', id: 's2'}, {draw: [{label: [1.5, -0.4], text: '$-2$', anchor: 'c', color: 'pink', id: 'cm0'}, ...[1, 2, 3].map(j => ({label: [1.5 + j, -0.4], text: '$\\checkmark$', anchor: 'c', color: 'green', id: 'cm' + j}))]}, {highlight: g1.id(1, 1), at: 1.5}, {highlight: g1.id(0, 2), at: 1.5}, {highlight: g1.id(3, 3), at: 1.5}] },
    { say: "Your turn. Pause the video and write down the new column one, after taking off two.",
      do: [{try: 'Pause the video and try: column $1$ after subtracting $2$.', seconds: 15}] },
    { say: "Nine, two, eight and four become seven, zero, six and two. Now every row and every column has a zero.",
      t: "$9, 2, 8, 4$ become $7, 0, 6, 2$.",
      do: [{answer: '$9, 2, 8, 4 \\quad\\to\\quad 7, 0, 6, 2$'}, ...g1.to(C2), ...[0, 1, 2, 3].map(j => ({fade: 'cm' + j, at: 2}))], pause: 1.4 },
    { say: "A common mistake is to take the column minimum from the original table. Column one's smallest there is thirteen, which would make negative numbers. Always reduce the columns of the row reduced table.",
      t: "A common mistake: using the original table's column minimum, $13$. Use the row-reduced table.",
      do: [{clear: 'board'}, {text: 'Column $1$: subtract $13$, the least in the original table', id: 'm'}, {strike: 'm', at: 3}, {text: 'Column $1$: subtract $2$, the least after reducing rows', tone: 'good', id: 'ok', at: 5}] },
    { say: "So the takeaway: subtracting from a whole row or column never changes the best allocation, so reduce the rows, then the columns, to make zeros.",
      do: [{text: 'Reduce rows, then columns: it never changes the best allocation, and it makes zeros.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Covering the zeros', k: [1], layout: 'split', figure: fig4, beats: [
    { say: "Here's our reduced table. Can we give each worker a zero, with every task used exactly once? Let's see.",
      do: [{title: 'Covering the zeros'}, g2.draw()] },
    { say: "Look at tasks three. Both A and C have their only zero, or nearly, in column three. A's zeros are only in column three, and C's only zero is in column three too. They can't both have it.",
      t: "$A$ and $C$ both have their only zero in column $3$. They cannot both have it.",
      do: [{draw: [{circle: [[3.5, 3.5], 0.34], color: 'pink', id: 'x1'}, {circle: [[3.5, 1.5], 0.34], color: 'pink', id: 'x2'}]}, {highlight: 'r0', at: 1}, {highlight: 'r2', at: 1}, {text: '$A$ and $C$ both need task $3$: no allocation of zeros yet.', id: 'clash'}] },
    { say: "Checking by eye gets hard in bigger tables. So here's the test the algorithm uses. Cover every zero with straight lines, rows or columns, using as few lines as possible.",
      do: [{fade: 'x1'}, {fade: 'x2'}, {text: 'Test: cover all the zeros with the fewest lines (rows or columns).', id: 'test'}, {box: 'test'}], pause: 1.2 },
    { say: "Row B has two zeros, so a line through row B is a good start. Column three has two more. And the zero in D needs one more line: column four.",
      t: "Row $B$ (two zeros), column $3$ (two zeros), column $4$ (the zero in $D$).",
      do: [g2.row(1, 'LB'), Object.assign(g2.col(2, 'L3'), {at: 1.8}), Object.assign(g2.col(3, 'L4'), {at: 3.6})] },
    { say: "Three lines cover every zero. And here's the rule. If the fewest lines is n, the size of the table, an allocation is possible. If it's fewer than n, it isn't, yet.",
      do: [{clear: 'board'}, {math: '\\text{fewest lines} = n \\quad\\Rightarrow\\quad \\text{an allocation is possible}', id: 'rule'}, {box: 'rule'}, {math: '3 \\lt 4 \\quad\\Rightarrow\\quad \\text{not yet}', id: 'here'}], pause: 1.4 },
    { say: "So why does counting lines tell you that? Imagine you had four zeros, one in each row and each column. No row or column holds two of them, so each would need its own line. That's four lines.",
      do: [{text: 'Four zeros in different rows and columns need four separate lines.', id: 'why1'}, {math: '4 \\text{ zeros, no two in a line} \\ \\Rightarrow\\ \\ge 4 \\text{ lines}', id: 'why1m'}] },
    { say: "So if three lines are enough to cover all the zeros, there can't be four independent zeros. The line count is the most zeros you can pick with no two sharing a row or a column.",
      do: [g2.ring(0, 2, 'i1'), g2.ring(1, 0, 'i2'), g2.ring(3, 3, 'i3'), {text: 'Fewest lines $=$ the most zeros with no two in a row or column.', id: 'why2'}, {box: 'why2'}], pause: 1.4 },
    { say: "Your turn. Here's a three by three reduced table. Pause the video. What's the fewest number of lines that covers every zero, and is an allocation possible?",
      t: "Your turn: a reduced table with rows $0, 4, 0$; $3, 0, 5$; $0, 2, 6$. The fewest lines? Is an allocation possible?",
      do: [{clear: 'all'}, g2b.draw(), {try: 'Pause the video and try: the fewest lines, and is an allocation possible?', seconds: 25}] },
    { say: "Three lines are needed: for example column one, row X and row Y. Three equals the size of the table, so yes. Z takes task one, its only zero. Then X takes task three, and Y task two.",
      t: "Three lines (column $1$, row $X$, row $Y$). $3 = n$, so yes: $Z$–$1$, $X$–$3$, $Y$–$2$.",
      do: [{answer: '$3$ lines $= n$: $Z$–$1$, $X$–$3$, $Y$–$2$'}, g2b.col(0, 'M1'), g2b.row(0, 'M2'), g2b.row(1, 'M3'), {math: '3 \\text{ lines} = n = 3', id: 'n3'}], pause: 1.4 },
    { say: "Notice the trick for reading off the allocation: start with a row or column that has only one zero. That choice is forced, and it makes the rest fall into place.",
      do: [{fade: 'M1'}, {fade: 'M2'}, {fade: 'M3'}, {text: 'Allocate: start where a row or column has only one zero.', tone: 'accent', id: 'tip'}, g2b.ring(2, 0, 'z1'), {highlight: 'r2'}, Object.assign(g2b.ring(0, 2, 'z2'), {at: 2.6}), Object.assign(g2b.ring(1, 1, 'z3'), {at: 3.4})] },
    { say: "Here's the mistake. Drawing lines carelessly, say one through every zero separately, and then counting too many. If you can cover them with fewer lines, the fewer is what counts.",
      do: [{clear: 'figure'}, g2.draw(), {text: 'Five zeros, five lines, so $5 \\ge 4$: allocate now', id: 'm'},
        tint(g2.row(0, 'p1'), 'pink', 1), tint(g2.row(2, 'p2'), 'pink', 1.2), tint(g2.row(3, 'p3'), 'pink', 1.4), tint(g2.col(0, 'p4'), 'pink', 1.6), tint(g2.col(1, 'p5'), 'pink', 1.8),
        {strike: 'm', at: 2.5}, ...['p1', 'p2', 'p3', 'p4', 'p5'].map(id => ({fade: id, at: 4.2})),
        {text: 'They can be covered by $3$ lines, and $3 \\lt 4$: not yet', tone: 'good', id: 'ok', at: 4.5}, tint(g2.row(1, 'q1'), 'yellow', 4.6), tint(g2.col(2, 'q2'), 'yellow', 4.8), tint(g2.col(3, 'q3'), 'yellow', 5)] },
    { say: "So the takeaway: cover the zeros with as few lines as you can. If that takes n lines, allocate. If fewer, the table needs adjusting.",
      do: [{text: 'Fewest lines $= n$: allocate. Fewer than $n$: adjust the table.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Adjusting the table', k: [2], layout: 'split', figure: fig4, beats: [
    { say: "We had three lines on a four by four table, so we can't allocate yet. We need to make a new zero, without spoiling anything. Here's how.",
      do: [{title: 'Adjusting the table'}, g3.draw(), g3.row(1, 'LB'), g3.col(2, 'L3'), g3.col(3, 'L4')] },
    { say: "Find the smallest number not covered by any line. The uncovered numbers are seven, two, six, ten, two and four. The smallest is two.",
      t: "Uncovered: $7, 2, 6, 10, 2, 4$. The least is $2$.",
      do: [{math: '\\text{least uncovered} = 2', id: 'm2'}, {highlight: g3.id(0, 1)}, {highlight: g3.id(3, 0)}] },
    { say: "Subtract two from every uncovered number. Add two to every number covered twice, where two lines cross. Leave everything covered once alone.",
      do: [{list: ['Uncovered: subtract $2$', 'Covered twice: add $2$', 'Covered once: no change']},
        {draw: [[0, 0], [0, 1], [2, 0], [2, 1], [3, 0], [3, 1]].map(([i, j], k) => ({rect: [[1.06 + j, 3.06 - i], 0.88, 0.88], fill: true, color: 'pink', id: 'u' + k}))},
        {draw: [{rect: [[3.06, 2.06], 0.88, 0.88], fill: true, color: 'green', id: 'w0'}, {rect: [[4.06, 2.06], 0.88, 0.88], fill: true, color: 'green', id: 'w1'}], at: 2.4}] },
    { say: "Here it goes. The uncovered numbers drop by two, and the two crossing points, eight and three in row B, go up to ten and five.",
      t: "Uncovered numbers drop by $2$; the crossings in row $B$, $8$ and $3$, become $10$ and $5$.",
      do: [...g3.to(C3), ...[0, 1, 2, 3, 4, 5].map(k => ({fade: 'u' + k, at: 2.5})), {fade: 'w0', at: 2.5}, {fade: 'w1', at: 2.5}], pause: 1 },
    { say: "Why is that allowed? It's exactly the same as subtracting two from every uncovered row, A, C and D, and adding two to every covered column, three and four. Check a crossing: it was in a covered row and a covered column, so it only gets the plus two.",
      do: [{clear: 'board'}, {text: 'Same as: $-2$ on each uncovered row, $+2$ on each covered column.', id: 'eq'}, {box: 'eq'},
        {draw: [0, 2, 3].map(i => ({label: [5.55, 3.5 - i], text: '$-2$', anchor: 'c', color: 'pink', id: 'sr' + i}))},
        {draw: [2, 3].map(j => ({label: [1.5 + j, -0.4], text: '$+2$', anchor: 'c', color: 'green', id: 'sc' + j})), at: 1.6}], pause: 1.2 },
    { say: "And row and column changes never change the best allocation, as we saw. Because two was the smallest uncovered number, nothing goes negative, and we get at least one new zero.",
      do: [{text: 'So the best allocation is unchanged, nothing goes negative, and a new zero appears.', id: 'why'}, ...['sr0', 'sr2', 'sr3', 'sc2', 'sc3'].map(id => ({fade: id})),
        g3.ring(0, 1, 'nz1'), g3.ring(3, 0, 'nz2')] },
    { say: "Now cover again. This time it takes four lines. Four is n, so we can allocate.",
      do: [{text: 'Now $4$ lines are needed $= n$: allocate.', tone: 'good', id: 'four'}, {fade: 'LB'}, {fade: 'L3'}, {fade: 'L4'}, {fade: 'nz1'}, {fade: 'nz2'},
        Object.assign(g3.row(0, 'N1'), {at: 1}), Object.assign(g3.row(1, 'N2'), {at: 1.4}), Object.assign(g3.row(3, 'N3'), {at: 1.8}), Object.assign(g3.col(2, 'N4'), {at: 2.2})] },
    { say: "Start with a row that has only one zero. Row C's only zero is in task three. So C does task three.",
      t: "Row $C$ has one zero, in task $3$: $C$ does task $3$.",
      do: [{fade: 'N1'}, {fade: 'N2'}, {fade: 'N3'}, {fade: 'N4'}, g3.ring(2, 2, 'a1'), {math: 'C \\to 3', id: 'al'}] },
    { say: "Your turn. Pause the video. Finish the allocation, and find its total cost.",
      do: [{try: 'Pause the video and try: finish the allocation and find its cost.', seconds: 30}] },
    { say: "Task three is taken, so A takes its other zero, task two. Then B has task one left, and D task four. The costs come from the original table: eleven, thirteen, eight and ten. Forty-two.",
      t: "$A \\to 2$, $B \\to 1$, $D \\to 4$. Cost from the original table: $11 + 13 + 8 + 10 = 42$.",
      do: [{answer: '$A2,\\ B1,\\ C3,\\ D4: \\ 11 + 13 + 8 + 10 = 42$'}, g3.ring(0, 1, 'a2'), g3.ring(1, 0, 'a3'), g3.ring(3, 3, 'a4')], pause: 1.4 },
    { say: "Now the most common slip of all. Reading the cost from the reduced table gives zero, which is obviously not what it costs. Zeros tell you who does what. The original table tells you the cost.",
      do: [{clear: 'board'}, {text: 'Cost $= 0 + 0 + 0 + 0 = 0$', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Cost from the original table: $42$', tone: 'good', id: 'ok', at: 4.5}] },
    { say: "So the takeaway: subtract the least uncovered number from the uncovered cells, add it where lines cross, and repeat until n lines are needed.",
      do: [{text: 'Least uncovered: subtract from uncovered, add where lines cross. Repeat until $n$ lines.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Dummies and impossible cells', k: [3, 5], layout: 'split', figure: {view: [-0.2, 6.8, -0.9, 5.0], axes: false, grid: false, equal: true}, beats: [
    { say: "Real problems are messier. What if there are three workers but four jobs? The Hungarian algorithm needs a square table.",
      do: [{title: 'Dummies and impossible cells'}, g4.draw(), {fade: 'r3'}, ...[0, 1, 2, 3].map(j => ({fade: g4.id(3, j)}))] },
    { say: "The fix is to invent a dummy worker. Whatever job the dummy gets is the job that doesn't get done. So the dummy's costs are all the same, usually zero.",
      do: [{draw: [{label: [1.38, 0.5], text: '$\\text{dummy}$', anchor: 'w', color: 'pink', id: 'dm'}, ...[0, 1, 2, 3].map(j => ({label: [1.5 + j + 0.5, 0.5], text: '$0$', anchor: 'c', color: 'pink', id: 'dz' + j}))]},
        {text: 'Dummy row: the job it gets is the job left undone. All its entries equal (usually $0$).', id: 'dum'}, {box: 'dum'}], pause: 1.2 },
    { say: "Why must they all be equal? Because the dummy isn't real. If its entries differed, the algorithm would prefer leaving some jobs undone over others, for no reason at all.",
      do: [{text: 'Unequal dummy entries would bias which job is left out.', tone: 'muted', id: 'why'}, ...[0, 1, 2, 3].map(j => ({highlight: 'dz' + j}))] },
    { say: "Now just run the algorithm. Reduce the rows: take five, four and five off rows P, Q and R. The dummy row's smallest is zero. The columns already have zeros, thanks to the dummy.",
      t: "Reduce rows by $5$, $4$, $5$ and $0$; the columns already contain zeros.",
      do: [{clear: 'board'}, ...g4.to([[2, 0, 3, 1], [2, 0, 3, 5], [4, 1, 0, 3], [0, 0, 0, 0]])] },
    { say: "Three lines cover the zeros: the dummy row, and columns two and three. So adjust. The least uncovered number is one.",
      t: "Three lines (dummy row, columns $2$ and $3$); least uncovered $1$.",
      do: [g4.row(3, 'L1'), g4.col(1, 'L2'), g4.col(2, 'L3'), {math: '3 \\lt 4, \\quad \\text{least uncovered} = 1', id: 'ln'}] },
    { say: "After adjusting, four lines are needed. Q's only zero is task two, and R's is task three. So P does task four, and the dummy gets task one.",
      t: "After adjusting: $Q \\to 2$, $R \\to 3$, $P \\to 4$, dummy $\\to 1$.",
      do: [{fade: 'L1'}, {fade: 'L2'}, {fade: 'L3'}, {fade: 'dz1'}, {fade: 'dz2'}, ...g4.to([[1, 0, 3, 0], [1, 0, 3, 4], [3, 1, 0, 2], [0, 1, 1, 0]]), {math: 'P4,\\ Q2,\\ R3; \\ \\text{job } 1 \\text{ not done}', id: 'al'}] },
    { say: "From the original table, that's six plus four plus five, fifteen. And job one is the one left undone.",
      t: "Cost: $6 + 4 + 5 = 15$. Job $1$ is left undone.",
      do: [g4.ring(0, 3, 'a1'), g4.ring(1, 1, 'a2'), g4.ring(2, 2, 'a3'), g4.ring(3, 0, 'a4'), {math: '6 + 4 + 5 = 15', id: 'c15'}, {box: 'c15'}], pause: 1.4 },
    { say: "Now, incomplete data. Suppose P can't do job four at all, maybe they're not trained for it. That cell has no cost. What do we put there?",
      do: [{clear: 'all'}, g4b.draw(), {fade: 'r3'}, {draw: {label: [1.38, 0.5], text: '$\\text{dummy}$', anchor: 'w', color: 'pink', id: 'dm'}}, {text: 'Incomplete data: $P$ cannot do job $4$.', tone: 'accent', id: 'inc'}, {draw: {circle: [[5, 3.5], 0.34], color: 'pink', id: 'imp'}, at: 1.5}] },
    { say: "Your turn. Pause the video. What would you put in that cell, so the algorithm never chooses it? And do you think the job left undone changes?",
      do: [{try: 'Pause the video and try: what goes in the cell for $P$ and job $4$?', seconds: 20}] },
    { say: "Put in a very large number, much bigger than any real cost, like a thousand. Then that cell can never be part of the cheapest allocation. Here the best cost becomes sixteen, and now it's job four that's left undone.",
      t: "A very large number (e.g. $1000$), so the cell is never chosen. The least cost becomes $16$, with job $4$ left undone.",
      do: [{answer: '$\\text{a very large number, e.g. } 1000$'}, ...g4b.to([[7, 5, 8, '\\scriptstyle 1000'], [6, 4, 7, 9], [9, 6, 5, 8], [0, 0, 0, 0]]), {fade: 'imp'}, {text: 'Least cost now $16$: job $4$ is left undone.', id: 'r16', at: 2.5}, Object.assign(g4b.ring(3, 3, 'd4'), {at: 3})], pause: 1.4 },
    { say: "The mistake here is to put a zero in the impossible cell, or leave it blank. A zero says the job is free, so the algorithm would love it. That's the opposite of what you want.",
      do: [{text: 'Impossible cell: write $0$', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Impossible cell: a very large number', tone: 'good', id: 'ok', at: 4.5}] },
    { say: "So the takeaway: a dummy row or column of equal entries makes the table square, and a very large number keeps out an impossible pairing.",
      do: [{text: 'Not square: add a dummy of equal entries. Impossible pairing: a very large number.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Maximising profit', k: [4], layout: 'split', figure: {view: [-0.2, 5.3, -0.9, 3.9], axes: false, grid: false, equal: true}, beats: [
    { say: "Sometimes the table holds profits, and you want the biggest total, not the smallest. But the Hungarian algorithm only minimises. So how do we turn a maximum into a minimum?",
      do: [{title: 'Maximising profit'}, g5.draw(), {text: 'Profits: we want the largest total.', tone: 'accent', id: 'h'}] },
    { say: "The trick: subtract every entry from the largest entry in the table. Here the largest is fifteen.",
      t: "Subtract every entry from the largest, $15$.",
      do: [{text: 'Subtract every entry from the largest entry, $15$.', id: 'rule'}, {box: 'rule'}, {highlight: g5.id(0, 2)}], pause: 1.2 },
    { say: "So twelve becomes three, nine becomes six, and fifteen becomes zero. The biggest profit has become the smallest number.",
      do: [...g5.to([[3, 6, 0], [5, 1, 4], [2, 7, 6]])] },
    { say: "But why does that give the right answer? Every allocation uses three cells. So its new total is three lots of fifteen, take away its profit.",
      t: "Every allocation uses three cells, so its new total is $3 \\times 15 -$ its profit.",
      do: [{clear: 'board'}, {math: '\\text{new total} = 45 - \\text{profit}', id: 'eq'}] },
    { say: "So the smallest new total belongs to the allocation with the biggest profit. Minimising one is the same as maximising the other.",
      do: [{text: 'Smallest new total $\\iff$ largest profit.', id: 'iff'}, {box: 'iff'}], pause: 1.4 },
    { say: "Your turn. Pause the video. Finish it: reduce the rows, check the lines, allocate, and find the greatest profit.",
      do: [{try: 'Pause the video and try: reduce, allocate, and find the greatest profit.', seconds: 40}] },
    { say: "Take zero, one and two off the rows. Every column now has a zero, and it takes three lines to cover them. So allocate: A does task three, B task two, C task one.",
      t: "Subtract $0$, $1$, $2$ from the rows; three lines are needed. $A \\to 3$, $B \\to 2$, $C \\to 1$.",
      do: [...g5.to([[3, 6, 0], [4, 0, 3], [0, 5, 4]]), g5.ring(0, 2, 'a1'), g5.ring(1, 1, 'a2'), g5.ring(2, 0, 'a3')] },
    { say: "The profit comes from the original table: fifteen plus fourteen plus thirteen, which is forty-two.",
      t: "Profit from the original table: $15 + 14 + 13 = 42$.",
      do: [{answer: '$A3,\\ B2,\\ C1: \\ 15 + 14 + 13 = 42$'}], pause: 1.4 },
    { say: "And check it with the formula: the new total was three, and forty-five take away three is forty-two. It matches.",
      t: "Check: new total $0 + 1 + 2 = 3$, and $45 - 3 = 42$.",
      do: [{math: '45 - 3 = 42 \\ \\checkmark', id: 'chk'}] },
    { say: "Two mistakes to avoid. Running the algorithm on the profits as they are finds the smallest profit, not the biggest. And reporting three as the answer: that's not a profit at all. Go back to the original table.",
      do: [{clear: 'board'}, {text: 'Minimise the profits as they are', id: 'm1'}, {strike: 'm1', at: 2.5}, {text: 'Greatest profit $= 3$', id: 'm2', at: 4}, {strike: 'm2', at: 6}, {text: 'Greatest profit $= 42$, from the original table', tone: 'good', id: 'ok', at: 7.5}] },
    { say: "So the takeaway: to maximise, subtract every entry from the largest, minimise, then read the profit from the original table.",
      do: [{text: 'Maximise: subtract every entry from the largest, then minimise. Read the profit from the original.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'As a linear program', k: [6], layout: 'split', figure: fig4, beats: [
    { say: "Finally, allocation problems can be written as linear programs, so a computer can solve huge ones. You need to be able to formulate one.",
      do: [{title: 'As a linear program'}, g6.draw()] },
    { say: "First, the decision variables. For each worker and each task, let x be one if that worker does that task, and zero if they don't. So x A two equals one means A does task two.",
      t: "$x_{ij} = 1$ if worker $i$ does task $j$, and $0$ otherwise. $x_{A2} = 1$ means $A$ does task $2$.",
      do: [{math: 'x_{ij} = \\begin{cases} 1 & \\text{if worker } i \\text{ does task } j \\\\ 0 & \\text{otherwise} \\end{cases}', id: 'dv'}, {highlight: g6.id(0, 1)}] },
    { say: "Sixteen cells, so sixteen variables. Think of each one as a switch on a cell of the table.",
      do: [{text: 'One variable per cell: $16$ switches.', tone: 'muted', id: 'sw'}, g6.ring(0, 1, 's1'), g6.ring(1, 0, 's2'), g6.ring(2, 2, 's3'), g6.ring(3, 3, 's4'),
        {draw: {label: [3, -0.5], text: '$\\bigcirc$: $x_{ij} = 1$, the rest $0$', anchor: 'c', color: 'green', id: 'swl'}, at: 1.8}] },
    { say: "The objective: the total cost is each cost times its switch, added up. Only the switched on cells count. So minimise eighteen x A one, plus eleven x A two, and so on, through all sixteen cells.",
      t: "Minimise $C = 18x_{A1} + 11x_{A2} + 9x_{A3} + \\dots + 10x_{D4}$.",
      do: [{math: '\\text{minimise } C = 18x_{A1} + 11x_{A2} + 9x_{A3} + \\dots + 10x_{D4}', id: 'obj'}, {math: 'C = \\sum c_{ij}\\,x_{ij}', id: 'objs'},
        {fade: 'swl', at: 3}, {draw: {label: [3, -0.5], text: '$C = 11 + 13 + 8 + 10 = 42$', anchor: 'c', color: 'green', id: 'swc'}, at: 3.2}], pause: 1.2 },
    { say: "Now the constraints. Each worker does exactly one task. So the four switches in row A add up to one.",
      t: "Each worker does exactly one task: $x_{A1} + x_{A2} + x_{A3} + x_{A4} = 1$.",
      do: [{clear: 'board'}, {fade: 'swc'}, {math: 'x_{A1} + x_{A2} + x_{A3} + x_{A4} = 1', id: 'cw', note: 'worker A does one task'}, {draw: {rect: [[0.95, 2.95], 4.1, 1.1], color: 'green', id: 'hr'}}] },
    { say: "And each task is done by exactly one worker. So the four switches in column one add up to one.",
      t: "Each task is done by exactly one worker: $x_{A1} + x_{B1} + x_{C1} + x_{D1} = 1$.",
      do: [{math: 'x_{A1} + x_{B1} + x_{C1} + x_{D1} = 1', id: 'ct', note: 'task 1 is done once'}, {fade: 'hr'}, {draw: {rect: [[0.95, -0.05], 1.1, 4.1], color: 'orange', id: 'hc'}}] },
    { say: "That's one constraint for every row and every column: eight in all. Plus every x is zero or one.",
      do: [{math: '\\sum_j x_{ij} = 1 \\ (\\text{each } i), \\quad \\sum_i x_{ij} = 1 \\ (\\text{each } j), \\quad x_{ij} \\in \\{0, 1\\}', id: 'all'}, {box: 'all'}], pause: 1.4 },
    { say: "Your turn. Pause the video. Write the constraint that says task three is done exactly once, and the one that says worker D does exactly one task.",
      do: [{fade: 'hc'}, {try: 'Pause the video and try: the constraints for task $3$ and for worker $D$.', seconds: 25}] },
    { say: "Task three: x A three plus x B three plus x C three plus x D three equals one. Worker D: x D one plus x D two plus x D three plus x D four equals one.",
      t: "$x_{A3} + x_{B3} + x_{C3} + x_{D3} = 1$ and $x_{D1} + x_{D2} + x_{D3} + x_{D4} = 1$.",
      do: [{answer: '$x_{A3} + x_{B3} + x_{C3} + x_{D3} = 1$ and $x_{D1} + x_{D2} + x_{D3} + x_{D4} = 1$'}, {draw: [{rect: [[2.95, -0.05], 1.1, 4.1], color: 'orange', id: 'h3'}, {rect: [[0.95, -0.05], 4.1, 1.1], color: 'green', id: 'hD'}]}], pause: 1.4 },
    { say: "Why equals, and not at most one? Here's the trap. If you write at most one and minimise cost, the cheapest answer is to switch everything off. Nobody does anything, and the cost is zero.",
      do: [{clear: 'board'}, {fade: 'h3'}, {fade: 'hD'}, {text: 'Each worker: $x_{A1} + x_{A2} + x_{A3} + x_{A4} \\le 1$', id: 'm'}, ...['s1', 's2', 's3', 's4'].map(id => ({fade: id, at: 2.5})),
        {draw: {label: [3, -0.5], text: '$\\text{all } x_{ij} = 0: \\ C = 0$', anchor: 'c', color: 'pink', id: 'c0'}, at: 3}, {strike: 'm', at: 4}, {text: 'With $\\le$, minimising gives every $x = 0$: nothing gets done.', tone: 'muted', id: 'why', at: 4}] },
    { say: "For a maximum profit problem, the same set-up works: just maximise the total profit instead of minimising the cost.",
      do: [{fade: 'c0'}, {math: '\\text{maximise } P = \\sum p_{ij}\\,x_{ij}', id: 'max', note: 'same constraints'}] },
    { say: "So the takeaway: one zero-one variable per cell, minimise the total cost, and each row and each column adds up to exactly one.",
      do: [{text: '$x_{ij} \\in \\{0, 1\\}$; minimise $\\sum c_{ij}x_{ij}$; every row and every column sums to exactly $1$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]}
  ]};
})();
