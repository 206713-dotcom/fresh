/* Elements lecture: Linear programming (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-lp",
 "viz": [
  "plot",
  {
   "f": [
    "8-x",
    "12-2x",
    "(20-3x)/2"
   ],
   "x": [
    0,
    9
   ],
   "y": [
    0,
    13
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#64d2ff",
    "rgba(255,214,10,.8)"
   ],
   "region": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     4,
     4
    ],
    [
     0,
     8
    ]
   ],
   "pts": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     4,
     4,
     "optimum (4, 4)"
    ],
    [
     0,
     8
    ]
   ]
  }
 ],
 "hook": "So today, we're going to find the best way to use limited resources. A firm has only so many hours of labour and so much material. How many of each product should it make for the biggest profit? And by the end, you'll be able to write a problem like that as a linear program, draw it, and find the best answer on a graph. Linear programming was developed in the 1940s, when George Dantzig worked on planning problems for the US Air Force, and it's still used everywhere, from airlines to farms.",
 "ideas": [
  "So where do you start? Define the decision variables in words, and be precise: x is the number of chairs made each day, not just chairs. Then write the objective function, the thing to maximise or minimise, like profit equals three x plus two y. Then write every constraint as an inequality. And don't forget the non-negativity constraints: x and y can't be negative.",
  "Turning words into inequalities is where most marks are lost. At least means greater than or equal to. At most, or no more than, means less than or equal to. And here's the tricky one. At least twice as many chairs as tables means x is at least two y. A quick check: try x equals ten and y equals five. Ten chairs is twice five tables, so it should just work, and it does.",
  "Now draw it. Draw the line for each constraint, then work out which side is allowed, by testing a point like the origin. The feasible region is where every constraint holds at once. Have a look at the graph: it's the shaded shape with straight edges. Always label it R, and read the question to see whether you shade the region you want or the parts you don't.",
  "So where's the best point? Here's the key result: the optimum is always at a vertex of the feasible region. There are two methods. For the objective line method, draw a line of constant profit and slide it parallel across the region. For a maximum, the last point it touches wins. For a minimum, the first. For the vertex method, find every vertex, solving simultaneous equations where lines cross, and test the objective at each one.",
  "But what if you can't make half a chair? If the variables must be whole numbers, the optimal vertex might not be allowed. So test the integer points close to the optimal vertex that lie inside the feasible region. Check each one against every constraint, then choose the best. And here's the surprising part: the best integer point isn't always the one nearest to the vertex."
 ],
 "examples": [
  {
   "q": "A firm makes $x$ chairs and $y$ tables. Each takes $1$ hour of assembly, with at most $8$ hours available; chairs take $2$ hours and tables $1$ hour of finishing, with at most $12$ hours. Profit is $3$ per chair and $2$ per table. Formulate the problem.",
   "steps": [
    "\\text{Maximise } P = 3x + 2y",
    "\\text{subject to } x + y \\le 8,\\quad 2x + y \\le 12,\\quad x, y \\ge 0"
   ],
   "a": "P = 3x + 2y"
  },
  {
   "q": "For that problem, find the optimal vertex.",
   "steps": [
    "\\text{vertices } (0, 0),\\ (6, 0),\\ (4, 4),\\ (0, 8)",
    "P = 0,\\ 18,\\ 20,\\ 16",
    "\\text{maximum } P = 20 \\text{ at } (4, 4)"
   ],
   "a": "20 \\text{ at } (4, 4)"
  },
  {
   "q": "If the optimal vertex were $(3.5, 4.2)$ and $x$ and $y$ had to be integers, what would you do?",
   "steps": [
    "\\text{Test the nearby integer points inside the region}",
    "\\text{such as } (3, 4),\\ (4, 4) \\text{ and } (3, 5) \\text{, and choose the best feasible one}"
   ],
   "a": "\\text{test nearby integer points}"
  },
  {
   "q": "A firm makes $x$ chairs and $y$ tables. It must make at least twice as many chairs as tables, and at least $3$ tables. Write these as constraints.",
   "steps": [
    "\\text{at least twice as many chairs as tables: } x \\ge 2y",
    "\\text{at least } 3 \\text{ tables: } y \\ge 3"
   ],
   "a": "x \\ge 2y,\\ y \\ge 3",
   "say": [
    "The number of chairs has to be at least two times the number of tables, so x is greater than or equal to two y.",
    "At least three tables means y is greater than or equal to three."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each, in specification order (js/vx/build.js plays them). */
(function () {
  /* the bakery: 3x + 2y <= 24 (oven hours), x + 2y <= 14 (staff hours), y <= 2x; profit P = 50x + 40y */
  const FIG = { view: [-0.6, 10.5, -0.6, 12.5], axes: true, grid: false, axisLabels: ['x', 'y'] };
  const L1 = {line: [[0, 12], [8, 0]], color: 'blue', id: 'l1', label: '$3x + 2y = 24$', labelAt: 0.33};
  const L2 = {line: [[0, 7], [14, 0]], color: 'yellow', id: 'l2', label: '$x + 2y = 14$', labelAt: 0.78};
  const L3 = {line: [[0, 0], [6, 12]], color: 'pink', id: 'l3', label: '$y = 2x$', labelAt: 0.88};
  /* the sides we do not want, shaded out */
  const S1 = [{shade: {fn: '(24-3*x)/2', to2: '12.5', from: 0, to: 8}, color: 'muted', id: 's1'}, {shade: {fn: '0', to2: '12.5', from: 8, to: 10.5}, color: 'muted', id: 's1b'}];
  const S2 = {shade: {fn: '(14-x)/2', to2: '12.5', from: 0, to: 10.5}, color: 'muted', id: 's2'};
  const S3 = {shade: {fn: '2*x', to2: '12.5', from: 0, to: 6.25}, color: 'muted', id: 's3'};
  const R = {poly: [[0, 0], [8, 0], [5, 4.5], [2.8, 5.6]], fill: true, color: 'green', id: 'R'};
  const VX = [{point: [0, 0], label: '$O$', id: 'pO'}, {point: [8, 0], label: '$A$', id: 'pA'}, {point: [5, 4.5], label: '$B$', id: 'pB'}, {point: [2.8, 5.6], label: '$C$', id: 'pC'}];
  const all = () => [L1, L2, L3, R].concat(VX);
  /* the objective line 50x + 40y = P, through its intercepts */
  const obj = P => ({line: [[P / 50, 0], [0, P / 40]]});

  /* Part 1: the day's oven and staff hours as two containers (0.4 units an hour), filled by a sample plan of 4 bread and 3 cakes */
  const F1 = { view: [0, 12, 0, 12.5], axes: false, grid: false };
  const tanks = () => [{rect: [[1, 1], 2.5, 9.6], color: 'muted', id: 'ov'}, {label: [2.25, 0.45], text: 'Oven: $24$ h', anchor: 'c', color: 'muted'},
    {rect: [[5, 1], 2.5, 5.6], color: 'muted', id: 'st'}, {label: [6.25, 0.45], text: 'Staff: $14$ h', anchor: 'c', color: 'muted'},
    {rect: [[8.8, 10.6], 2.6, 0.9], fill: true, color: 'yellow', label: 'Bread', id: 'ib'}, {rect: [[8.8, 9.2], 2.6, 0.9], fill: true, color: 'pink', label: 'Cakes', id: 'ic'}];
  /* chairs (x) and tables (y) as bars, half a unit each, with the line at twice the tables */
  const ct = (x, y) => [{rect: [[2.5, 1], 2, x * 0.5], fill: true, color: 'blue', id: 'bx'}, {label: [3.5, 0.45], text: 'chairs $x = ' + x + '$', anchor: 'c', color: 'blue'},
    {rect: [[7, 1], 2, y * 0.5], fill: true, color: 'yellow', id: 'by'}, {label: [8, 0.45], text: 'tables $y = ' + y + '$', anchor: 'c', color: 'yellow'},
    {seg: [[1.5, 1 + y], [10.5, 1 + y]], color: 'pink', dashed: true, id: 'tw'}, {label: [10.5, 1.4 + y], text: '$2y$', anchor: 'w', color: 'pink'}];

  EL.lec.specs['d1-lp'].video = { asks: 2, scenes: [
    /* ---------------- Part 1: formulating ---------------- */
    { part: 'Formulating a linear programme', k: [0, 1], layout: 'split', figure: F1,
      beats: [
        { say: "So today, we're going to find the best way to use limited resources: the most profit, or the least cost, when time and materials run out. And by the end, you'll be able to turn a problem in words into a linear programme, draw it, and find the best answer, including when the answer must be a whole number.",
          do: [{title: 'Formulating a linear programme'}, {draw: [L1, L2, L3].map(l => Object.assign({}, l, {label: undefined})).concat([R])}] },
        { say: "Here's the problem we'll follow all lesson. A bakery makes batches of bread and batches of cakes. A batch of bread needs three hours of oven time and one hour of staff time. A batch of cakes needs two hours of oven time and two hours of staff time.",
          do: [{table: [['', 'Oven (h)', 'Staff (h)', 'Profit (£)'], ['Bread, per batch', '3', '1', '50'], ['Cakes, per batch', '2', '2', '40'], ['Available each day', '24', '14', '']]}, {clear: 'figure'}, {draw: tanks()}] },
        { say: "Each day there are twenty four hours of oven time and fourteen hours of staff time. The bakery never makes more than twice as many batches of cakes as of bread. A batch of bread makes fifty pounds profit, and a batch of cakes forty. What should it make?",
          do: [{text: 'At most twice as many batches of cakes as of bread.', id: 'w'}, {highlight: 'ov'}, {highlight: 'st', at: 2.5}, {draw: [{label: [8.6, 11.05], text: '£$50$', anchor: 'w', color: 'yellow', id: 'pb'}, {label: [8.6, 9.65], text: '£$40$', anchor: 'w', color: 'pink', id: 'pc'}], at: 11}] },
        { say: "Step one: define the decision variables, the things the bakery decides. Say exactly what they mean, with units.",
          do: [{clear: 'board'}, {title: 'Step 1: the decision variables'}, {draw: [{label: [10.1, 8.75], text: '$x$ a day', anchor: 's', color: 'yellow', id: 'xd'}, {label: [10.1, 7.35], text: '$y$ a day', anchor: 's', color: 'pink', id: 'yd'}], at: 3}, {text: 'Let $x$ = the number of batches of bread made each day, and $y$ = the number of batches of cakes made each day.', id: 'v', tone: 'accent'}, {box: 'v'}], pause: 1.2 },
        { say: "Not just x is bread. The number of batches of bread made each day. Examiners look for that.",
          do: [{text: '$x$ = bread', id: 'vbad'}, {strike: 'vbad'}] },
        { say: "Step two: the objective function, the thing we want to make as big, or as small, as possible. Profit is fifty for each batch of bread and forty for each batch of cakes.",
          t: 'Step 2: the objective function. Maximise $P = 50x + 40y$.',
          do: [{clear: 'board'}, {title: 'Step 2: the objective'}, {math: '\\text{Maximise } P = 50x + 40y', id: 'P'}, {box: 'P'}], pause: 1.2 },
        { say: "Step three: the constraints. Oven time: three hours for each batch of bread, two for each batch of cakes, and no more than twenty four in total.",
          t: 'Step 3: the constraints. Oven: $3x + 2y \\le 24$.',
          do: [{clear: 'board'}, {title: 'Step 3: the constraints'}, {math: '3x + 2y \\le 24', id: 'c1', note: 'oven'},
            {draw: [{rect: [[1.1, 1.05], 2.3, 4.7], fill: true, color: 'yellow', label: '$4 \\times 3$'}, {rect: [[1.1, 5.85], 2.3, 2.3], fill: true, color: 'pink', label: '$3 \\times 2$'}, {label: [2.25, 10.95], text: '$18 \\le 24$', anchor: 'c', color: 'green'}], at: 3}] },
        { say: "Staff time: one hour for bread, two for cakes, and no more than fourteen.",
          t: 'Staff: $x + 2y \\le 14$.',
          do: [{math: 'x + 2y \\le 14', id: 'c2', note: 'staff'}, {draw: [{rect: [[5.1, 1.05], 2.3, 1.5], fill: true, color: 'yellow'}, {rect: [[5.1, 2.65], 2.3, 2.3], fill: true, color: 'pink'}, {label: [6.25, 7.1], text: '$10 \\le 14$', anchor: 'c', color: 'green'}]}] },
        { say: "And at most twice as many batches of cakes as of bread. Cakes, y, are at most two times bread, x. So y is less than or equal to two x.",
          t: 'Cakes at most twice bread: $y \\le 2x$.',
          do: [{math: 'y \\le 2x', id: 'c3', note: 'cakes at most twice bread'}, {fade: 'ib'}, {fade: 'ic'}, {fade: 'pb'}, {fade: 'pc'}, {fade: 'xd'}, {fade: 'yd'},
            {draw: [{rect: [[8.5, 1], 1.2, 2], fill: true, color: 'yellow'}, {label: [9.1, 0.45], text: '$x$', anchor: 'c', color: 'yellow'}, {rect: [[10.3, 1], 1.2, 1.5], fill: true, color: 'pink'}, {label: [10.9, 0.45], text: '$y$', anchor: 'c', color: 'pink'}, {seg: [[8.3, 5], [11.7, 5]], color: 'green', dashed: true}, {label: [10, 5.4], text: '$2x$', anchor: 'n', color: 'green'}], at: 2}] },
        { say: "And you can't make a negative number of batches, so x and y are both at least zero. Don't forget these. They're constraints too.",
          t: 'And $x \\ge 0$, $y \\ge 0$.',
          do: [{math: 'x \\ge 0, \\ y \\ge 0', id: 'c4', note: 'non-negative'}] },
        { say: "Every one of these is linear: just numbers times x and y, with no squares or products. That's why it's called a linear programme.",
          do: [{math: '3x + 2y, \\quad x + 2y, \\quad 50x + 40y', id: 'lin', note: 'no $x^2$, no $xy$: linear'}] },
        { say: "Turning words into inequalities is where most marks are lost. So here's a guide. At least means greater than or equal to. At most, or no more than, means less than or equal to.",
          do: [{clear: 'all'}, {title: 'Words to inequalities'}, {draw: [{seg: [[0.8, 8], [11.2, 8]], color: 'muted'}, {point: [6, 8], color: 'green', label: '$10$', anchor: 's'}, {vector: [[6, 8], [11, 8]], color: 'green', label: 'at least', anchor: 'n'},
            {seg: [[0.8, 4], [11.2, 4]], color: 'muted'}, {point: [6, 4], color: 'pink', label: '$10$', anchor: 's'}, {vector: [[6, 4], [1, 4]], color: 'pink', label: 'at most', anchor: 'n'}]}, {table: [['Words', 'Inequality'], ['at least $10$ chairs', '$x \\ge 10$'], ['at most $10$ chairs', '$x \\le 10$'], ['chairs at least twice tables', '$x \\ge 2y$'], ['more chairs than tables', '$x > y$']]}] },
        { say: "The tricky one is at least twice as many chairs as tables. Test it with numbers. Ten chairs and five tables is exactly twice as many. So x is ten, y is five, and x equals two y. More chairs makes x bigger. So x is greater than or equal to two y.",
          t: 'Test: $10$ chairs and $5$ tables is exactly twice, and $x = 2y$. More chairs: $x \\ge 2y$.',
          do: [{clear: 'figure'}, {draw: ct(10, 5)}, {math: 'x = 10,\\ y = 5: \\ x = 2y \\ \\Rightarrow \\ x \\ge 2y', id: 'test'}, {animate: {id: 'bx', to: {rect: [[2.5, 1], 2, 7]}, dur: 1.5}, at: 11}, {box: 'test'}], pause: 1.2 },
        { say: "Your turn. A florist makes x small and y large bouquets each day. A small one uses three roses, a large one five, and there are sixty roses. At least four large bouquets are made, and at least twice as many small as large. Profit is two pounds on a small one and three on a large. Write the linear programme.",
          do: [{clear: 'figure'}, {draw: [{rect: [[1.5, 1], 3, 3], fill: true, color: 'pink', label: '$3$'}, {label: [3, 0.45], text: 'small', anchor: 'c', color: 'pink'}, {rect: [[6.5, 1], 4, 5], fill: true, color: 'yellow', label: '$5$'}, {label: [8.5, 0.45], text: 'large', anchor: 'c', color: 'yellow'}, {label: [6, 8.5], text: '$60$ roses a day', anchor: 'c', color: 'muted'}]}, {try: 'Pause the video and try: write the linear programme for the florist.', seconds: 50}] },
        { say: "Maximise P equals two x plus three y, subject to three x plus five y at most sixty, y at least four, x at least two y, and x and y not negative.",
          t: 'Maximise $P = 2x + 3y$ subject to $3x + 5y \\le 60$, $y \\ge 4$, $x \\ge 2y$, $x, y \\ge 0$.',
          do: [{answer: 'Maximise $P = 2x + 3y$ subject to $3x + 5y \\le 60$, $y \\ge 4$, $x \\ge 2y$, $x \\ge 0$, $y \\ge 0$.'}], pause: 1.4 },
        { say: "Here's the usual slip: writing at least twice as many chairs as tables as two x greater than or equal to y. It looks natural, because the two is next to the chairs. But it's the wrong way round.",
          do: [{clear: 'all'}, {text: 'The usual slip', tone: 'accent'}, {math: '2x \\ge y', id: 'bad', note: 'for "at least twice as many chairs as tables"'}, {strike: 'bad'}] },
        { say: "Test it with two chairs and three tables, which is fewer chairs than tables. Two x greater than or equal to y says four is at least three, so it lets it through. That's wrong. The right version, x at least two y, says two is at least six, which is false. Always test with numbers.",
          t: 'Two chairs, three tables: $2x \\ge y$ gives $4 \\ge 3$, true, which is wrong. $x \\ge 2y$ gives $2 \\ge 6$, false.',
          do: [{draw: ct(2, 3)}, {math: 'x = 2,\\ y = 3: \\quad 2x \\ge y \\text{ true}, \\quad x \\ge 2y \\text{ false}', id: 'chk'}] },
        { say: "So the takeaway: define the variables in words, write the objective, then turn every condition into an inequality, and test the tricky ones with numbers.",
          do: [{text: 'Variables in words, the objective, every constraint. Test the tricky ones with numbers.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 2: the feasible region ---------------- */
    { part: 'Drawing the feasible region', k: [2], layout: 'split', figure: FIG,
      beats: [
        { say: "Now we draw it. Every pair of numbers x and y is a point on a graph. The constraints cut away the points we can't have. What's left is called the feasible region.",
          do: [{title: 'The feasible region'}, {text: 'Each constraint keeps one side of a line.', id: 'i'}, {draw: [{point: [2, 3], color: 'white', id: 'q1'}, {point: [6, 4], color: 'white', id: 'q2'}, {point: [4, 8], color: 'white', id: 'q3', label: 'a plan $(x, y)$', anchor: 'e'}]}] },
        { say: "Start with the oven constraint, three x plus two y at most twenty four. Its boundary is the line three x plus two y equals twenty four. Find where it crosses the axes. When x is zero, y is twelve. When y is zero, x is eight.",
          t: 'Boundary $3x + 2y = 24$: $(0, 12)$ and $(8, 0)$.',
          do: [{fade: 'q1'}, {fade: 'q2'}, {fade: 'q3'}, {math: '3x + 2y = 24: \\ (0, 12),\\ (8, 0)', id: 'b1'}, {draw: [{point: [0, 12], color: 'blue'}, {point: [8, 0], color: 'blue'}], at: 6}, {draw: L1, at: 8}] },
        { say: "Which side do we keep? Test a point that isn't on the line, like the origin. Three times zero plus two times zero is zero, which is at most twenty four. So the origin's side is feasible. Shade out the other side.",
          t: 'Test $(0, 0)$: $0 \\le 24$, true. Keep the origin side.',
          do: [{math: '(0, 0): \\ 0 \\le 24 \\ \\checkmark', id: 't1'}, {draw: S1}] },
        { say: "Next, staff time: x plus two y equals fourteen crosses the axes at zero, seven, and fourteen, zero. The origin gives zero, at most fourteen, so again keep the origin's side.",
          t: '$x + 2y = 14$: $(0, 7)$ and $(14, 0)$. Origin side kept.',
          do: [{math: 'x + 2y = 14: \\ (0, 7),\\ (14, 0)', id: 'b2'}, {draw: L2}, {draw: S2, at: 3}] },
        { say: "Now y at most two x. The line y equals two x goes through the origin, with gradient two. So we can't test the origin. It's on the line. Test one, zero instead. Is zero at most two? Yes. So keep the side below the line.",
          t: '$y = 2x$ passes through the origin, so test $(1, 0)$: $0 \\le 2$, true.',
          do: [{math: 'y = 2x: \\ \\text{test } (1, 0): \\ 0 \\le 2 \\ \\checkmark', id: 'b3'}, {draw: L3}, {draw: S3, at: 3}] },
        { say: "And x and y at least zero keep us in the first quadrant, on the axes or above and right of them.",
          do: [{text: '$x \\ge 0$, $y \\ge 0$: the first quadrant.', id: 'q'}, {draw: {seg: [[0, 12.2], [0, 0], [10.3, 0]], color: 'green', id: 'qd'}}, {highlight: 'qd'}] },
        { say: "What's left unshaded is the feasible region, R. Every point in it, including its edges, is a plan the bakery could actually carry out.",
          do: [{fade: 'qd'}, {draw: {label: [3.3, 2], text: '$R$', color: 'green', id: 'Rl'}}, {draw: R}, {highlight: 'R'}], pause: 1.2 },
        { say: "Its corners are called vertices: the origin, eight on the x axis, and two more where lines cross. We'll name them O, A, B and C.",
          do: [{draw: VX}] },
        { say: "In exams, it's usual to shade out the sides you don't want, so the feasible region stays clear, and to label it R. Read the question to see which it asks for.",
          do: [{clear: 'board'}, {title: 'Shading'}, {text: 'Shade out what is **not** wanted. Label the clear region $R$.', id: 'sh', tone: 'accent'}, {box: 'sh'}], pause: 1.2 },
        { say: "Why does a single line do this? Because a linear expression like three x plus two y grows steadily in one direction. On one side of the line it's bigger than twenty four, and on the other side smaller. So one test point tells you the whole side.",
          do: [{text: 'A linear expression is bigger on one side of its line and smaller on the other, so one test point decides.', id: 'why'}, {highlight: 'l1'},
            {draw: [{vector: [[7, 1.5], [8.6, 2.57]], color: 'pink', id: 'gu', label: '$> 24$', anchor: 'e'}, {vector: [[7, 1.5], [5.6, 0.57]], color: 'green', id: 'gd', label: '$< 24$', anchor: 'w'}], at: 4}] },
        { say: "Your turn. Is the plan six batches of bread and four of cakes in the feasible region? Check each constraint.",
          t: 'Your turn: is $(6, 4)$ in $R$?',
          do: [{fade: 'gu'}, {fade: 'gd'}, {draw: {point: [6, 4], color: 'orange', id: 'p64', label: '$(6, 4)$', anchor: 'se'}}, {try: 'Pause the video and try: is $(6, 4)$ in the feasible region? Check each constraint.', seconds: 25}] },
        { say: "Oven: eighteen plus eight is twenty six, which is more than twenty four. So no. It breaks the oven constraint, even though it passes the others.",
          t: 'Oven: $18 + 8 = 26 > 24$. Not feasible.',
          do: [{answer: 'No: $3(6) + 2(4) = 26 > 24$.'}], pause: 1.4 },
        { say: "Here's the usual slip: testing the origin on a line that passes through it. For y equals two x, the origin is on the line, so it can't tell you which side to keep.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'y \\le 2x: \\ \\text{test } (0, 0)', id: 'bad'}, {strike: 'bad'}, {fade: 'p64'}, {highlight: 'l3'}, {highlight: 'pO'}] },
        { say: "So the takeaway: draw each boundary line, test a point off the line to choose the side, and the region left is R.",
          do: [{text: 'Draw each line, test a point off it, shade out the wrong side. What is left is $R$.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 3: the objective line ---------------- */
    { part: 'The objective line method', k: [3], layout: 'split', figure: FIG,
      beats: [
        { say: "So which point in R gives the most profit? There are infinitely many points. We can't test them all. Here's a beautiful trick.",
          do: [{title: 'The objective line'}, {draw: [L1, L2, L3, R].concat(VX)}] },
        { say: "Pick any profit, say two hundred pounds. The plans that make exactly two hundred lie on the line fifty x plus forty y equals two hundred. It crosses the axes at four and at five.",
          t: 'Profit $200$: the line $50x + 40y = 200$, through $(4, 0)$ and $(0, 5)$.',
          do: [{draw: Object.assign(obj(200), {color: 'orange', dashed: true, id: 'obj'})}, {math: '50x + 40y = 200', id: 'o1'}] },
        { say: "Now raise the profit. Three hundred gives a parallel line, further out. A bigger profit just slides the line further from the origin, keeping its slope.",
          do: [{animate: {id: 'obj', to: obj(300), dur: 2}}, {replace: 'o1', math: '50x + 40y = 300'}] },
        { say: "So keep sliding, as far as you can while the line still touches R. The last point of R it touches is the best plan.",
          do: [{animate: {id: 'obj', to: obj(430), dur: 3}}, {highlight: 'pB'}, {replace: 'o1', math: '50x + 40y = 430'}] },
        { say: "It leaves R at the vertex B. And that's no accident. A straight line sliding across a region with straight edges always leaves it at a corner, or along a whole edge if they're parallel.",
          do: [{text: 'The optimum is at a **vertex** of $R$.', id: 'v', tone: 'accent'}, {box: 'v'}], pause: 1.4 },
        { say: "So where exactly is B? Don't read it off the graph. Solve the two equations of the lines that cross there.",
          t: '$B$ is where $3x + 2y = 24$ meets $x + 2y = 14$.',
          do: [{clear: 'board'}, {title: 'Find $B$ exactly'}, {math: '3x + 2y = 24, \\quad x + 2y = 14', id: 'e1'}] },
        { say: "Subtract the second from the first. The two y's cancel, leaving two x equals ten. So x is five.",
          t: 'Subtract: $2x = 10$, so $x = 5$.',
          do: [{math: '2x = 10 \\Rightarrow x = 5', id: 'e2'}] },
        { say: "Then five plus two y equals fourteen, so two y is nine, and y is four and a half.",
          t: '$5 + 2y = 14$, so $y = 4.5$.',
          do: [{math: '5 + 2y = 14 \\Rightarrow y = 4.5', id: 'e3'}] },
        { say: "So B is five, four and a half, and the profit there is two hundred and fifty plus one hundred and eighty, four hundred and thirty pounds.",
          t: '$B = (5, 4.5)$, $P = 250 + 180 = 430$.',
          do: [{math: 'P = 50(5) + 40(4.5) = 430', id: 'e4'}, {box: 'e4'}], pause: 1.4 },
        { say: "And to minimise instead, say a cost, you'd slide the line in from the origin side and take the first point of R it touches.",
          do: [{text: 'Maximum: the **last** point touched. Minimum: the **first**.', id: 'mm', tone: 'accent'}, {animate: {id: 'obj', to: obj(20), dur: 2.5}, at: 2}, {highlight: 'pO', at: 4.5}] },
        { say: "Your turn. Suppose a batch of cakes only makes twenty pounds, so P is fifty x plus twenty y. The objective line is now steeper. Which vertex is best now?",
          t: 'Your turn: with $P = 50x + 20y$, which vertex is optimal?',
          do: [{clear: 'board'}, {title: 'Your turn'}, {fade: 'obj'}, {try: 'Pause the video and try: with $P = 50x + 20y$, which vertex is optimal, and what is $P$?', seconds: 30}] },
        { say: "The steeper line leaves R at A, eight on the x axis. So make eight batches of bread and no cakes, for a profit of four hundred pounds.",
          t: 'The line leaves $R$ at $A(8, 0)$: $P = 400$.',
          do: [{draw: {line: [[8, 0], [0, 20]], color: 'orange', dashed: true}}, {answer: '$A(8, 0)$: $P = 400$'}], pause: 1.4 },
        { say: "Here's the usual slip: reading a vertex off the graph by eye, like calling B five, four. Always solve the simultaneous equations.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'B \\approx (5, 4) \\text{ from the graph}', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: draw a line of constant profit, slide it parallel, and the last point of R it touches is the maximum.",
          do: [{text: 'Slide the objective line: the last point of $R$ it touches is the maximum.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 4: the vertex method ---------------- */
    { part: 'The vertex method', k: [3], layout: 'split', figure: FIG,
      beats: [
        { say: "We just saw that the best plan is always at a vertex. So here's another way. Skip the sliding line, and just test every vertex.",
          do: [{title: 'The vertex method'}, {draw: [L1, L2, L3, R].concat(VX)}] },
        { say: "First, find every vertex exactly. O is the origin, and A is eight, zero, where the oven line meets the x axis. B we found: five, four and a half.",
          do: [{math: 'O(0, 0), \\quad A(8, 0), \\quad B(5, 4.5)', id: 'v1'}] },
        { say: "C is where y equals two x meets x plus two y equals fourteen. Put two x in place of y: x plus four x is fourteen, so x is two point eight, and y is five point six.",
          t: '$C$: $x + 2(2x) = 14$, so $x = 2.8$, $y = 5.6$.',
          do: [{math: 'x + 4x = 14 \\Rightarrow C(2.8, 5.6)', id: 'v2'}] },
        { say: "Now work out the profit at each one.",
          do: [{table: [['Vertex', '$O$', '$A$', '$B$', '$C$'], ['$(x, y)$', '$(0, 0)$', '$(8, 0)$', '$(5, 4.5)$', '$(2.8, 5.6)$'], ['$P = 50x + 40y$', '$0$', '$400$', '$\\mathbf{430}$', '$364$']]}, {highlight: 'R'}] },
        { say: "At O it's zero. At A, fifty times eight, four hundred. At B, two hundred and fifty plus one hundred and eighty, four hundred and thirty. At C, one hundred and forty plus two hundred and twenty four, three hundred and sixty four.",
          do: [{highlight: 'pO'}, {highlight: 'pA', at: 2}, {highlight: 'pB', at: 5}, {highlight: 'pC', at: 11}] },
        { say: "The biggest is four hundred and thirty, at B. The same answer as the objective line, as it must be.",
          do: [{math: '\\max P = 430 \\text{ at } B(5, 4.5)', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "So why does testing the vertices work? Because the optimum is always at a vertex, and there are only a few of them. Check them all and the biggest one wins.",
          do: [{text: 'The optimum is at a vertex, and there are only a few to check.', id: 'why'}, ...['pO', 'pA', 'pB', 'pC'].map((p, i) => ({highlight: p, at: 4 + 0.6 * i}))] },
        { say: "And if two neighbouring vertices tie for the best value, every point on the edge between them is optimal too. That's the case where the objective line lies along an edge.",
          do: [{text: 'A tie between neighbouring vertices: the whole edge between them is optimal.', tone: 'muted'}, {draw: {seg: [[8, 0], [5, 4.5]], color: 'orange', id: 'edgeAB'}, at: 2}, {highlight: 'edgeAB', at: 2}] },
        { say: "Which method should you use? The objective line is quick with a ruler. The vertex method is safer when vertices are close together, or when the question asks you to show your values.",
          do: [{table: [['Objective line', 'Vertex method'], ['quick, needs an accurate graph', 'needs every vertex exactly'], ['shows which vertex', 'shows every value']]}] },
        { say: "Your turn, and this time a minimum. Minimise C equals two x plus three y, subject to x plus y at least six, x plus three y at least nine, and x and y not negative. Use the vertex method.",
          t: 'Your turn: minimise $C = 2x + 3y$ subject to $x + y \\ge 6$, $x + 3y \\ge 9$, $x, y \\ge 0$.',
          do: [{clear: 'all'}, {title: 'Your turn'}, {draw: [{line: [[0, 6], [6, 0]], color: 'blue', label: '$x + y = 6$', labelAt: 0.4}, {line: [[0, 3], [9, 0]], color: 'yellow', label: '$x + 3y = 9$', labelAt: 0.82}, {shade: {fn: '6-x', to2: '0', from: 0, to: 6}, color: 'muted'}, {shade: {fn: '(9-x)/3', to2: '0', from: 0, to: 9}, color: 'muted'}]},
            {try: 'Pause the video and try: minimise $C = 2x + 3y$ subject to $x + y \\ge 6$, $x + 3y \\ge 9$, $x, y \\ge 0$.', seconds: 45}] },
        { say: "The region is above both lines, and it goes on for ever, but its vertices are zero, six, then four and a half, one and a half where the lines cross, then nine, zero. C is eighteen, thirteen and a half, and eighteen. So the minimum is thirteen and a half, at four and a half, one and a half.",
          t: 'Vertices $(0, 6)$, $(4.5, 1.5)$, $(9, 0)$: $C = 18$, $13.5$, $18$. Minimum $13.5$ at $(4.5, 1.5)$.',
          do: [{draw: [{point: [0, 6]}, {point: [4.5, 1.5], color: 'green', label: '$(4.5, 1.5)$'}, {point: [9, 0]}]}, {answer: 'Minimum $C = 13.5$ at $(4.5, 1.5)$'}], pause: 1.4 },
        { say: "Here's the usual slip: missing a vertex. The corners on the axes count too. Leave one out, and the best answer might be the one you skipped.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Testing only where two sloping lines cross.', id: 'bad'}, {strike: 'bad'}, {draw: [{point: [0, 6], color: 'pink', id: 'ax1'}, {point: [9, 0], color: 'pink', id: 'ax2'}]}, {highlight: 'ax1'}, {highlight: 'ax2'}] },
        { say: "So the takeaway: find every vertex exactly, work out the objective at each, and choose the best.",
          do: [{text: 'Every vertex, exactly. The objective at each. Choose the best.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 5: integer solutions ---------------- */
    { part: 'Integer solutions', k: [4], layout: 'split',
      figure: { view: [2.6, 8.4, 0.4, 6.6], axes: true, grid: true, axisLabels: ['x', 'y'] },
      beats: [
        { say: "Our best plan was five batches of bread and four and a half batches of cakes. But the bakery can't make half a batch. So what's the best whole number plan?",
          do: [{title: 'Integer solutions'}, {draw: {point: [5, 4.5], color: 'yellow', label: '$(5, 4.5)$', anchor: 'ne', id: 'pB0'}}, {draw: {label: [5, 2], text: 'half a batch?', anchor: 'c', color: 'pink'}, at: 4}] },
        { say: "Let's zoom in around B, with a grid. The dots are the whole number points.",
          do: [{clear: 'figure'}, {draw: [L1, L2, L3].map(l => Object.assign({}, l, {label: undefined})).concat([{poly: [[2.5, 0], [8, 0], [5, 4.5], [2.8, 5.6], [2.5, 5]], fill: true, color: 'green', id: 'R'}, {point: [5, 4.5], label: '$B$', id: 'pB', anchor: 'ne'}])}] },
        { say: "You might think: just round B. Round up to five, five? Check the oven: fifteen plus ten is twenty five. Too much. Five, five isn't even feasible.",
          t: 'Round up to $(5, 5)$: oven $15 + 10 = 25 > 24$. Not feasible.',
          do: [{draw: {point: [5, 5], color: 'pink', id: 'p55'}}, {math: '(5, 5): \\ 3(5) + 2(5) = 25 > 24 \\ \\times', id: 'r1'}] },
        { say: "Round down to five, four? That's feasible, and it makes two hundred and fifty plus one hundred and sixty, four hundred and ten pounds. But is it the best?",
          t: '$(5, 4)$ is feasible: $P = 250 + 160 = 410$.',
          do: [{draw: {point: [5, 4], color: 'yellow', id: 'p54', label: '$410$', anchor: 'w'}}, {math: '(5, 4): \\ P = 410', id: 'r2'}] },
        { say: "Here's the thing. The best whole number point isn't always the nearest one to B. So test all the whole number points in R close to the optimal vertex.",
          do: [{text: 'Test **every** integer point in $R$ near the optimal vertex.', id: 'rule', tone: 'accent'}, {box: 'rule'}], pause: 1.2 },
        { say: "Four, five: oven twelve plus ten, staff four plus ten, and five is at most eight. All fine. Profit two hundred plus two hundred, four hundred.",
          t: '$(4, 5)$: $22 \\le 24$, $14 \\le 14$, $5 \\le 8$. $P = 400$.',
          do: [{draw: {point: [4, 5], color: 'yellow', label: '$400$', anchor: 'w'}}, {math: '(4, 5): \\ P = 400', id: 'r3'}] },
        { say: "Six, three: oven eighteen plus six is twenty four, exactly on the limit. Staff six plus six is twelve. Fine. Profit three hundred plus one hundred and twenty, four hundred and twenty!",
          t: '$(6, 3)$: $24 \\le 24$, $12 \\le 14$. $P = 300 + 120 = 420$.',
          do: [{draw: {point: [6, 3], color: 'green', id: 'p63', label: '$420$', anchor: 'w'}}, {math: '(6, 3): \\ P = 420', id: 'r4'}, {highlight: 'p63'}] },
        { say: "And six, four? Oven eighteen plus eight, twenty six. Too much. Seven, two? Twenty one plus four, twenty five. Too much. Seven, one gives only three hundred and ninety.",
          t: '$(6, 4)$: $26 > 24$. $(7, 2)$: $25 > 24$. $(7, 1)$: $P = 390$.',
          do: [{draw: [{point: [6, 4], color: 'pink'}, {point: [7, 2], color: 'pink'}, {point: [7, 1], color: 'yellow', label: '$390$', anchor: 'w'}]}, {math: '(6, 4),\\ (7, 2) \\ \\times; \\quad (7, 1): \\ 390', id: 'r5'}] },
        { say: "So the best whole number plan is six batches of bread and three of cakes, for four hundred and twenty pounds. Not five, four, even though that's closer to B.",
          do: [{clear: 'board'}, {title: 'The best integer plan'}, {math: 'x = 6,\\ y = 3: \\ P = 420', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "Why can a point further away win? Because what matters is how far each point is behind the objective line, not how close it is to B. Six, three sits right on the oven line, close behind the best profit line.",
          do: [{draw: {line: [[8.4, 0], [0, 10.5]], color: 'orange', dashed: true}}, {text: 'What counts is the distance behind the objective line, not from $B$.', id: 'why'}] },
        { say: "Your turn. Suppose the profit were thirty pounds on bread and forty on cakes. The best vertex is still B. Find the best whole number plan.",
          t: 'Your turn: with $P = 30x + 40y$, find the best integer plan.',
          do: [{try: 'Pause the video and try: with $P = 30x + 40y$, find the best integer plan.', seconds: 40}] },
        { say: "Five, four gives three hundred and ten. Six, three gives three hundred. Four, five gives one hundred and twenty plus two hundred, three hundred and twenty. That's the best: four batches of bread and five of cakes.",
          t: '$(5, 4)$: $310$. $(6, 3)$: $300$. $(4, 5)$: $320$. Best: $(4, 5)$.',
          do: [{answer: '$(4, 5)$: $P = 320$'}], pause: 1.4 },
        { say: "Here's the usual slip: rounding the optimal vertex and stopping, or rounding up to a point outside R.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'B(5, 4.5) \\to (5, 5)', id: 'bad'}, {strike: 'bad'}] },
        { say: "So the takeaway: when the answer must be whole numbers, check that each nearby point is feasible, work out the objective at each, and pick the best.",
          do: [{text: 'Test the feasible integer points near the optimal vertex, and pick the best.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
