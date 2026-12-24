/* Elements lecture: The simplex algorithm (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-simplex",
 "viz": [
  "table",
  {
   "h": [
    "basic",
    "x",
    "y",
    "s",
    "t",
    "value"
   ],
   "r": [
    [
     "s",
     "1",
     "1",
     "1",
     "0",
     "8"
    ],
    [
     "t",
     "2",
     "1",
     "0",
     "1",
     "12"
    ],
    [
     "P",
     "−3",
     "−2",
     "0",
     "0",
     "0"
    ]
   ],
   "side": true,
   "hl": [
    [
     1,
     1
    ]
   ]
  }
 ],
 "hook": "So today, we're going to solve linear programs that have too many variables to draw. Once you've got three or four products, there's no graph to look at. So by the end, you'll be able to use the simplex algorithm: a table that walks from corner to corner of the feasible region, improving the answer at every step. It was invented by George Dantzig in 1947, and it's been called one of the most important algorithms of the twentieth century. You'll also handle greater than constraints, with two clever extensions.",
 "ideas": [
  "So how do you get started? The simplex method needs equations, not inequalities. So add a slack variable to each less than or equal to constraint. Three x plus two y at most twenty becomes three x plus two y plus s one equals twenty. And s one has a real meaning: it's the amount of that resource left unused. It can't be negative.",
  "Now choose the pivot. Have a look at the tableau. The pivot column is the one with the most negative number in the objective row, because that variable increases the profit fastest. Then, for each row, divide the value by the entry in the pivot column, but only where that entry is positive. That's theta. The row with the smallest theta is the pivot row, because it's the constraint that runs out first.",
  "Next, the row operations. Divide the whole pivot row by the pivot, so the pivot becomes one. Then add or subtract multiples of that new row to make every other entry in the pivot column zero, including the objective row. Write down the row operations you used. Examiners give marks for them.",
  "When do you stop? When the objective row has no negative entries left, nothing can increase the profit any further, so the solution is optimal. Read each basic variable from the value column, in its own row. And every variable that isn't basic is zero. Always check your answer in the original constraints.",
  "What if you want to minimise instead? Here's the neat trick. Minimising C is the same as maximising minus C. So let P equal minus C, maximise P with the usual method, then change the sign of the answer at the end. That feels pretty reasonable: the smallest cost is the biggest negative cost.",
  "Now the harder case: greater than or equal to constraints. Here you subtract a surplus variable instead, for the amount over the minimum. But here's the problem. At the origin, the surplus would be negative, so there's no easy starting point. So we add an artificial variable as well, just to get started. X plus y at least five becomes x plus y minus s three plus t one equals five.",
  "The first way to get rid of artificial variables is the two-stage simplex method. In stage one, ignore the real objective, and maximise I, which is minus the sum of the artificial variables. If I reaches zero, every artificial variable is zero, so you've found a genuine feasible point. Then delete the artificial columns, and in stage two carry on with the real objective. If I can't reach zero, the problem has no feasible solution.",
  "The second way is the big M method. Give each artificial variable a huge penalty, M, in the objective: P equals three x plus two y, minus M t one. The simplex then works hard to drive t one to zero. But here's the trap. Before you start, rewrite the objective row without t one, by substituting from its constraint. So the objective row ends up with M in several entries. Treat M as bigger than any number when you compare them."
 ],
 "examples": [
  {
   "q": "Set up the initial tableau for: maximise $P = 3x + 2y$ subject to $x + y \\le 8$ and $2x + y \\le 12$.",
   "steps": [
    "x + y + s = 8,\\quad 2x + y + t = 12",
    "P - 3x - 2y = 0",
    "\\text{basic variables } s = 8,\\ t = 12,\\ P = 0"
   ],
   "a": "\\text{the initial tableau}"
  },
  {
   "q": "Choose the pivot for the first iteration.",
   "steps": [
    "\\text{most negative in the objective row: } -3 \\text{, the } x \\text{ column}",
    "\\theta = \\tfrac81 = 8,\\quad \\tfrac{12}{2} = 6",
    "\\text{pivot: the } 2 \\text{ in the } t \\text{ row}"
   ],
   "a": "\\text{the } 2 \\text{ in the } t \\text{ row}"
  },
  {
   "q": "After the first iteration, what are $x$ and $P$?",
   "steps": [
    "\\text{Divide the } t \\text{ row by } 2: \\ x + \\tfrac12y + \\tfrac12t = 6",
    "P = 3 \\times 6 = 18"
   ],
   "a": "x = 6,\\ P = 18"
  },
  {
   "q": "Write $x + y \\ge 5$ and $2x + y \\le 12$ as equations for the simplex method.",
   "steps": [
    "x + y - s_1 + t_1 = 5 \\quad (s_1 \\text{ surplus}, t_1 \\text{ artificial})",
    "2x + y + s_2 = 12 \\quad (s_2 \\text{ slack})"
   ],
   "a": "x + y - s_1 + t_1 = 5,\\ 2x + y + s_2 = 12",
   "say": [
    "The greater than constraint needs a surplus variable taken away and an artificial variable added: x plus y minus s one plus t one equals five.",
    "The less than constraint just needs a slack variable: two x plus y plus s two equals twelve."
   ]
  },
  {
   "q": "For the constraint $x + y - s_1 + t_1 = 5$, write the stage-one objective row of the two-stage simplex method.",
   "steps": [
    "I = -t_1 \\text{ and } t_1 = 5 - x - y + s_1",
    "I = x + y - s_1 - 5",
    "I - x - y + s_1 = -5"
   ],
   "a": "I - x - y + s_1 = -5",
   "say": [
    "In stage one we maximise I, minus t one. Rearranging the constraint, t one is five minus x minus y plus s one.",
    "So I is x plus y minus s one minus five.",
    "In tableau form, that's I minus x minus y plus s one equals minus five."
   ]
  },
  {
   "q": "Maximise $P = 3x + 2y$ subject to $x + y \\ge 5$ (and other constraints), using the big-M method. Write the objective row.",
   "steps": [
    "P = 3x + 2y - Mt_1,\\quad t_1 = 5 - x - y + s_1",
    "P = (3 + M)x + (2 + M)y - Ms_1 - 5M",
    "P - (3 + M)x - (2 + M)y + Ms_1 = -5M"
   ],
   "a": "P - (3 + M)x - (2 + M)y + Ms_1 = -5M",
   "say": [
    "Subtract M times t one from the profit, and use the constraint to write t one as five minus x minus y plus s one.",
    "Substitute and collect: three plus M, times x, plus two plus M, times y, minus M s one, minus five M.",
    "So the objective row is P minus, three plus M, x, minus, two plus M, y, plus M s one, equals minus five M."
   ]
  },
  {
   "q": "How do you use the simplex method to minimise $C = x - 2y$?",
   "steps": [
    "\\text{Let } P = -C = -x + 2y \\text{ and maximise } P",
    "\\text{objective row: } P + x - 2y = 0",
    "\\text{minimum } C = -(\\text{maximum } P)"
   ],
   "a": "\\text{maximise } P = -C",
   "say": [
    "Minimising C is the same as maximising its negative, so let P be minus x plus two y.",
    "The objective row is P plus x minus two y equals zero.",
    "At the end, the minimum value of C is minus the maximum value of P."
   ]
  }
 ]
});

/* The video, written by hand: one part per syllabus point. Checked with exact fractions: maximise 4x + 3y with
   2x + y <= 10, x + 3y <= 15 gives P = 24 at (3, 4) in two pivots; minimise 2x - 5y with x + 2y <= 8, 3x + y <= 9
   gives C = -20 at (0, 4); maximise 2x + 3y with x + y <= 8, x >= 2 gives P = 22 at (2, 6) by two-stage simplex and
   by big-M (the same pivots). */
(function () {
  const H = ['basic', '$x$', '$y$', '$s_1$', '$s_2$', 'value'];
  const tab = (...rows) => [H, ...rows.map(r => [r[0], ...r.slice(1).map(c => '$' + c + '$')])];
  const T0 = tab(['$s_1$', '\\boxed{2}', '1', '1', '0', '10'], ['$s_2$', '1', '3', '0', '1', '15'], ['$P$', '-4', '-3', '0', '0', '0']);
  const T0p = tab(['$s_1$', '2', '1', '1', '0', '10'], ['$s_2$', '1', '3', '0', '1', '15'], ['$P$', '-4', '-3', '0', '0', '0']);
  const T1 = tab(['$x$', '1', '\\tfrac12', '\\tfrac12', '0', '5'], ['$s_2$', '0', '\\tfrac52', '-\\tfrac12', '1', '10'], ['$P$', '0', '-1', '2', '0', '20']);
  const T1p = tab(['$x$', '1', '\\tfrac12', '\\tfrac12', '0', '5'], ['$s_2$', '0', '\\boxed{\\tfrac52}', '-\\tfrac12', '1', '10'], ['$P$', '0', '-1', '2', '0', '20']);
  const T2 = tab(['$x$', '1', '0', '\\tfrac35', '-\\tfrac15', '3'], ['$y$', '0', '1', '-\\tfrac15', '\\tfrac25', '4'], ['$P$', '0', '0', '\\tfrac95', '\\tfrac25', '24']);
  /* the feasible region of the main example */
  const reg = {view: [-1, 10, -1, 10.6], axes: true, grid: false, equal: true};
  const region = [{poly: [[0, 0], [5, 0], [3, 4], [0, 5]], fill: true, color: 'blue', id: 'R'},
    {fn: '10-2*x', domain: [0, 5.05], color: 'white', id: 'l1', label: '$2x + y = 10$'}, {fn: '(15-x)/3', domain: [0, 10], color: 'white', id: 'l2', label: '$x + 3y = 15$'}];
  /* the region for the >= examples */
  const reg2 = {view: [-1, 9.5, -1, 9.2], axes: true, grid: false, equal: true};
  const region2 = [{poly: [[2, 0], [8, 0], [2, 6]], fill: true, color: 'blue', id: 'R2'}, {fn: '8-x', domain: [0, 8.5], color: 'white', id: 'm1', label: '$x + y = 8$'},
    {seg: [[2, -0.6], [2, 8.6]], color: 'white', id: 'm2', label: '$x = 2$', anchor: 'e'}];
  const H2 = ['basic', '$x$', '$y$', '$s_1$', '$s_2$', '$t_1$', 'value'];
  const tab2 = (...rows) => [H2, ...rows.map(r => [r[0], ...r.slice(1).map(c => '$' + c + '$')])];

  EL.lec.specs['d1-simplex'].video = { asks: 2, scenes: [

  { part: 'Slack variables', k: [0], layout: 'split', figure: reg, beats: [
    { say: "So today, we're going to solve linear programs without drawing them. And by the end, you'll be able to run the simplex algorithm, minimise as well as maximise, and handle greater than or equal to constraints in two different ways.",
      do: [{title: 'Slack variables'}, {draw: [{point: [0, 0], color: 'yellow'}, {point: [5, 0], color: 'yellow'}, {point: [3, 4], color: 'green'}, {seg: [[0, 0], [5, 0], [3, 4]], color: 'green', dashed: true, arrow: true, id: 'hp'}]}] },
    { say: "Here's why. With two variables, you can draw the feasible region and look for the best corner. With three, you'd need a 3D picture. With ten, there's no picture at all. We need algebra that walks from corner to corner for us.",
      do: [{text: 'Two variables: draw it. Ten variables: no picture. We need algebra.', id: 'why'}, {highlight: 'hp', at: 8}] },
    { say: "Let's use a small example, so we can still check against the picture. Maximise P equals four x plus three y, with two x plus y at most ten, and x plus three y at most fifteen.",
      t: "Maximise $P = 4x + 3y$ subject to $2x + y \\le 10$, $x + 3y \\le 15$, $x, y \\ge 0$.",
      do: [{math: '\\max P = 4x + 3y', id: 'obj'}, {math: '2x + y \\le 10, \\quad x + 3y \\le 15, \\quad x, y \\ge 0', id: 'con'}, {draw: region}] },
    { say: "The algebra needs equations, not inequalities. So how do we turn two x plus y at most ten into an equation? Think of ten as ten hours of machine time. Two x plus y is the time you use.",
      do: [{fade: 'hp'}, {text: 'Think of $10$ as hours available, and $2x + y$ as hours used.', id: 'hrs'}, {math: '\\underbrace{2x + y}_{\\text{hours used}} \\le \\underbrace{10}_{\\text{available}}', id: 'hrm'}, {highlight: 'l1', at: 3}] },
    { say: "Whatever's left over, we call it s one, the slack. Hours used plus hours left equals ten. And the slack can't be negative: you can't have minus three hours left.",
      t: "Call what is left over $s_1$: $2x + y + s_1 = 10$, with $s_1 \\ge 0$.",
      do: [{clear: 'board'}, {math: '2x + y + s_1 = 10, \\quad s_1 \\ge 0', id: 'e1'}, {math: 'x + 3y + s_2 = 15, \\quad s_2 \\ge 0', id: 'e2'}, {box: 'e1'}, {box: 'e2'}], pause: 1.2 },
    { say: "Let's see that in the picture. Take the point two, two. Two x plus y is six, so the slack s one is four. And x plus three y is eight, so s two is seven.",
      t: "At $(2, 2)$: $s_1 = 10 - 6 = 4$ and $s_2 = 15 - 8 = 7$.",
      do: [{draw: {point: [2, 2], color: 'yellow', id: 'pt'}}, {math: '(2, 2):\\quad s_1 = 4, \\quad s_2 = 7', id: 'p1'}] },
    { say: "Now slide the point towards the corner three, four. Both slacks shrink, and at the corner, both are zero. Both resources are used up exactly.",
      t: "At the corner $(3, 4)$: $s_1 = 0$ and $s_2 = 0$.",
      do: [{animate: {id: 'pt', to: {point: [3, 4]}, dur: 2}}, {replace: 'p1', math: '(3, 4):\\quad s_1 = 0, \\quad s_2 = 0', at: 2}] },
    { say: "Here's the big idea. Each edge of the region is where one variable is zero. And each corner is where two of them are zero. At the origin, x and y are zero. At three, four, the two slacks are zero.",
      do: [{text: 'Each edge: one variable is $0$. Each corner: two variables are $0$.', id: 'big'}, {box: 'big'}, {animate: {id: 'pt', to: {point: [0, 0]}, dur: 1.5}, at: 3}], pause: 1.4 },
    { say: "That's what the simplex method uses. It hops from corner to corner by choosing which variables are zero.",
      do: [{text: 'Simplex: hop from corner to corner.', tone: 'accent', id: 'hop'}, {animate: {id: 'pt', to: {point: [5, 0]}, dur: 1.4}, at: 2}, {animate: {id: 'pt', to: {point: [3, 4]}, dur: 1.4}, at: 3.6}] },
    { say: "Your turn. Pause the video and write three x plus two y plus z at most twenty four as an equation.",
      t: "Your turn: write $3x + 2y + z \\le 24$ as an equation.",
      do: [{try: 'Pause the video and try: write $3x + 2y + z \\le 24$ as an equation.', seconds: 15}] },
    { say: "Add a slack variable: three x plus two y plus z plus s equals twenty four, with s at least zero.",
      t: "$3x + 2y + z + s = 24$, $s \\ge 0$.",
      do: [{answer: '$3x + 2y + z + s = 24, \\ s \\ge 0$'}], pause: 1.4 },
    { say: "A common mistake is forgetting that the slack must be at least zero. Without that, the equation says nothing at all: any x and y would fit, with a negative s.",
      do: [{clear: 'board'}, {text: '$2x + y + s_1 = 10$, any $s_1$', id: 'm'}, {strike: 'm', at: 2.5}, {text: '$2x + y + s_1 = 10$, with $s_1 \\ge 0$', tone: 'good', id: 'ok', at: 4}] },
    { say: "So the takeaway: a slack variable is the unused amount. Add one to each less than or equal to constraint to make it an equation, and keep it non-negative.",
      do: [{text: 'Slack: the unused amount. $\\le$ constraint $+$ slack $=$ limit, slack $\\ge 0$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'The tableau and the pivot', k: [1], layout: 'split', figure: reg, beats: [
    { say: "Now we put everything in a table, the simplex tableau. One row for each constraint, and one for the objective.",
      do: [{title: 'The tableau and the pivot'}, {draw: region}] },
    { say: "First, rewrite the objective. P equals four x plus three y becomes P minus four x minus three y equals zero. That's the bottom row.",
      t: "$P = 4x + 3y$ becomes $P - 4x - 3y = 0$.",
      do: [{math: 'P - 4x - 3y = 0', id: 'pr'}] },
    { say: "Here's the tableau. Each row is an equation. The basic variables are on the left: s one, s two and P. Their values are in the last column.",
      do: [{clear: 'board'}, {table: T0p, id: 't'}] },
    { say: "So where are we? The variables not on the left, x and y, are zero. That's the origin, where s one is ten, s two is fifteen, and P is zero. We start at the origin.",
      do: [{text: 'Start: $x = y = 0$, so $s_1 = 10$, $s_2 = 15$, $P = 0$.', id: 'st'}, {draw: {point: [0, 0], color: 'yellow', id: 'pt'}}] },
    { say: "Now, which variable should we increase? Look at the objective row. Each unit of x adds four to P, and each unit of y adds three. x is faster. So choose the column with the most negative entry, minus four. That's the pivot column.",
      do: [{text: 'Pivot column: the most negative entry in the objective row, $-4$ ($x$).', id: 'pc'}, {draw: {vector: [[0, 0], [2.2, 0]], color: 'green', id: 'vx', label: '$+4$', anchor: 's'}, at: 3}, {draw: {vector: [[0, 0], [0, 2.2]], color: 'muted', id: 'vy', label: '$+3$', anchor: 'w'}, at: 5}], pause: 1.2 },
    { say: "How far can x go? Picture it. We slide along the x axis, with y still zero. We hit the first line at x equals five.",
      do: [{fade: 'vx'}, {fade: 'vy'}, {animate: {id: 'pt', to: {point: [5, 0]}, dur: 2.5}}, {highlight: 'l1', at: 2.5}] },
    { say: "The tableau finds that by itself. For each row, divide the value by the entry in the pivot column. Ten over two is five. Fifteen over one is fifteen. These are called theta.",
      t: "$\\theta$: value $\\div$ pivot column entry: $\\tfrac{10}{2} = 5$, $\\tfrac{15}{1} = 15$.",
      do: [{math: '\\theta:\\quad \\tfrac{10}{2} = 5, \\qquad \\tfrac{15}{1} = 15', id: 'th'}] },
    { say: "Each theta says how far x can grow before that row's slack hits zero. The smallest one runs out first, so it's the limit. Five, in the s one row. That's the pivot row.",
      do: [{text: 'Pivot row: the smallest non-negative $\\theta$. That constraint runs out first.', id: 'prow'}, {box: 'prow'}], pause: 1.2 },
    { say: "So the pivot is the two, where the pivot column meets the pivot row.",
      do: [{clear: 'board'}, {table: T0, id: 't2'}, {text: 'Pivot: the $2$ in the $s_1$ row, $x$ column.', tone: 'good', id: 'pv'}], pause: 1.2 },
    { say: "Now, a trap. What if a column entry is zero or negative? Then increasing that variable never uses up that row's resource. That row puts no limit on it, so we ignore it in the ratio test.",
      do: [{text: 'Zero or negative entries: that row sets no limit. Ignore them.', tone: 'accent', id: 'neg'}, {math: '\\theta = \\frac{\\text{value}}{\\text{entry}} \\ \\text{ only when the entry} > 0', id: 'negm'}] },
    { say: "Your turn. A pivot column has entries three, minus two and four, and the values are twelve, six and twenty. Pause the video. Which row is the pivot row?",
      t: "Your turn: column entries $3, -2, 4$; values $12, 6, 20$. Which is the pivot row?",
      do: [{try: 'Pause the video and try: entries $3, -2, 4$; values $12, 6, 20$. The pivot row?', seconds: 20}] },
    { say: "Twelve over three is four. Ignore the minus two. Twenty over four is five. The smallest is four, so the first row.",
      t: "$\\tfrac{12}{3} = 4$; ignore $-2$; $\\tfrac{20}{4} = 5$. The first row.",
      do: [{answer: '$\\tfrac{12}{3} = 4$, ignore $-2$, $\\tfrac{20}{4} = 5$: row $1$'}], pause: 1.4 },
    { say: "The mistake is to take six over minus two, minus three, and call it the smallest. A negative theta isn't a limit at all. Only non-negative ratios with a positive entry count.",
      do: [{clear: 'board'}, {text: '$\\theta = \\tfrac{6}{-2} = -3$ is the smallest', id: 'm'}, {strike: 'm', at: 2.5}] },
    { say: "So the takeaway: the pivot column has the most negative objective entry, and the pivot row has the smallest theta, using only positive entries.",
      do: [{text: 'Column: most negative in the objective row. Row: smallest $\\theta$ from positive entries.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Row operations', k: [2], layout: 'split', figure: reg, beats: [
    { say: "We've chosen the pivot. Now we update the tableau, so that x joins the basic variables and s one leaves. Here's the tableau with the pivot boxed.",
      do: [{title: 'Row operations'}, {draw: region}, {draw: {point: [0, 0], color: 'yellow', id: 'pt'}}, {table: T0, id: 't'}] },
    { say: "Step one: divide the pivot row by the pivot, so the pivot becomes one. Two, one, one, zero, ten, all divided by two.",
      t: "Divide the pivot row by $2$.",
      do: [{math: 'R_1 \\div 2:\\quad (1,\\ \\tfrac12,\\ \\tfrac12,\\ 0 \\mid 5)', id: 'r1', note: 'the new x row'}] },
    { say: "Why make it one? Because that row now reads x plus a half y plus a half s one equals five. It tells us x directly.",
      t: "That row now reads $x + \\tfrac12 y + \\tfrac12 s_1 = 5$.",
      do: [{math: 'x + \\tfrac12 y + \\tfrac12 s_1 = 5', id: 'w1', note: 'it gives $x$'}, {draw: [{point: [5, 0], color: 'green', id: 'x5'}, {label: [7.2, 1.2], text: '$x = 5$', color: 'green', id: 'x5l'}], at: 4}] },
    { say: "Step two: make every other entry in the pivot column zero, using the new row. The s two row has a one there, so take away the new row.",
      t: "$R_2 - R_1$: the $s_2$ row has $1$ in the $x$ column.",
      do: [{math: 'R_2 - R_1:\\quad (0,\\ \\tfrac52,\\ -\\tfrac12,\\ 1 \\mid 10)', id: 'r2'}] },
    { say: "Why zeros? Because then x appears in only one row. Every other row stays a clean equation for its own basic variable.",
      do: [{math: 'x \\text{ column: } \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix}', id: 'w2', note: '$x$ appears in one row only'}] },
    { say: "Your turn. The objective row has minus four in the x column. Pause the video. What row operation clears it, and what's the new objective row?",
      do: [{try: 'Pause the video and try: the row operation and the new objective row.', seconds: 25}] },
    { say: "Add four lots of the new row. Minus four plus four is zero. Minus three plus two is minus one. Zero plus two is two. And zero plus twenty is twenty.",
      t: "$R_3 + 4R_1$: $(0, -1, 2, 0 \\mid 20)$.",
      do: [{answer: '$R_3 + 4R_1: \\ (0, -1, 2, 0 \\mid 20)$'}], pause: 1.4 },
    { say: "So here's the new tableau. Always write the row operations beside it. The examiners give marks for them.",
      do: [{clear: 'board'}, {table: T1, id: 't1'}, {math: 'R_1 \\div 2, \\quad R_2 - R_1, \\quad R_3 + 4R_1', id: 'ops'}] },
    { say: "Now read it. x is five, s two is ten, and P is twenty. y and s one are zero. Where's that? At the corner five, zero. And four times five is twenty. It checks.",
      t: "$x = 5$, $s_2 = 10$, $P = 20$; $y = s_1 = 0$: the corner $(5, 0)$, where $4(5) = 20$.",
      do: [{fade: 'x5'}, {fade: 'x5l'}, {animate: {id: 'pt', to: {point: [5, 0]}, dur: 1.5}}, {text: 'Now at $(5, 0)$ with $P = 20$.', tone: 'good', id: 'now'}], pause: 1.2 },
    { say: "Here's a classic error: using the old pivot row in step two. R two minus the old R one gives minus one in the x column, not zero. Always use the new row.",
      t: "A classic error: $R_2 - R_1^{\\text{old}}$ gives $-1$ in the $x$ column. Use the new row.",
      do: [{text: '$R_2 - $ old $R_1$: $(-1, 2, -1, 1 \\mid 5)$', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Use the new pivot row', tone: 'good', id: 'ok', at: 4}] },
    { say: "So the takeaway: divide the pivot row by the pivot, then use it to make every other entry in the pivot column zero, including the objective row.",
      do: [{text: 'Pivot row $\\div$ pivot; then clear the rest of the pivot column, objective row included.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'When to stop, and reading the answer', k: [3], layout: 'split', figure: reg, beats: [
    { say: "We're at five, zero with P equals twenty. Is that the best? Look at the objective row. There's still a minus one, under y.",
      do: [{title: 'When to stop, and reading the answer'}, {draw: region}, {draw: {point: [5, 0], color: 'yellow', id: 'pt'}}, {table: T1p, id: 't'}] },
    { say: "That minus one means P minus y appears in the equation. So increasing y would still raise P. We're not done. So y is the new pivot column.",
      do: [{text: '$-1$ under $y$: increasing $y$ still raises $P$.', id: 'neg'}, {draw: {vector: [[5, 0], [3.9, 2.2]], color: 'green', dashed: true, id: 'dir', label: '$y$ up', anchor: 'e'}, at: 3}] },
    { say: "Ratios: five over a half is ten. Ten over five halves is four. Four is smaller, so the pivot is five halves, in the s two row.",
      t: "$\\theta$: $5 \\div \\tfrac12 = 10$, $10 \\div \\tfrac52 = 4$. Pivot: $\\tfrac52$.",
      do: [{math: '\\theta:\\quad 5 \\div \\tfrac12 = 10, \\qquad 10 \\div \\tfrac52 = 4', id: 'th'}] },
    { say: "Divide that row by five halves. Then take half of it from the x row, and add it to the objective row. Here's the result.",
      t: "$R_2 \\div \\tfrac52$, then $R_1 - \\tfrac12 R_2$ and $R_3 + R_2$.",
      do: [{clear: 'board'}, {fade: 'dir'}, {table: T2, id: 't2'}, {math: 'R_2 \\div \\tfrac52, \\quad R_1 - \\tfrac12 R_2, \\quad R_3 + R_2', id: 'ops'}, {animate: {id: 'pt', to: {point: [3, 4]}, dur: 2}}] },
    { say: "Now look at the objective row: zero, zero, nine fifths, two fifths. No negatives. So we stop. But why does that prove it's the best?",
      do: [{text: 'No negative entries in the objective row: stop. But why?', tone: 'accent', id: 'q'}, {draw: {line: [[6, 0], [0, 8]], color: 'orange', dashed: true, id: 'ob'}, at: 3}, {highlight: 'pt', at: 3}] },
    { say: "Read the bottom row as an equation. P plus nine fifths s one, plus two fifths s two, equals twenty four. So P is twenty four, minus nine fifths s one, minus two fifths s two.",
      t: "The bottom row says $P + \\tfrac95 s_1 + \\tfrac25 s_2 = 24$, so $P = 24 - \\tfrac95 s_1 - \\tfrac25 s_2$.",
      do: [{clear: 'board'}, {math: 'P = 24 - \\tfrac95 s_1 - \\tfrac25 s_2', id: 'pe'}] },
    { say: "The slacks can't be negative. So anything you do can only take P down from twenty four. Twenty four is the maximum. That's why no negatives means optimal.",
      do: [{text: '$s_1, s_2 \\ge 0$, so $P \\le 24$: optimal.', id: 'opt'}, {box: 'opt'}], pause: 1.4 },
    { say: "Your turn. Pause the video. Read off the solution from the final tableau: the values of x, y, both slacks, and P.",
      do: [{table: T2, id: 't3'}, {try: 'Pause the video and try: read off $x$, $y$, $s_1$, $s_2$ and $P$.', seconds: 20}] },
    { say: "The basic variables come from the value column, each in its own row: x is three, y is four, and P is twenty four. The slacks aren't basic, so they're zero. Both resources are used up.",
      t: "$x = 3$, $y = 4$, $P = 24$; $s_1 = s_2 = 0$.",
      do: [{answer: '$x = 3, \\ y = 4, \\ s_1 = s_2 = 0, \\ P = 24$'}], pause: 1.4 },
    { say: "Always check in the original constraints. Two times three plus four is ten. Three plus three times four is fifteen. And P is twelve plus twelve, twenty four. It all fits the corner in the picture.",
      t: "Check: $2(3) + 4 = 10$, $3 + 3(4) = 15$, $P = 4(3) + 3(4) = 24$.",
      do: [{clear: 'board'}, {math: '2(3) + 4 = 10, \\quad 3 + 3(4) = 15, \\quad 4(3) + 3(4) = 24', id: 'chk'}] },
    { say: "Here's a mistake to avoid. Reading values from the columns, like saying s one is nine fifths because that's under s one in the bottom row. Those are not values. Non-basic variables are zero.",
      do: [{text: '$s_1 = \\tfrac95$', id: 'm'}, {strike: 'm', at: 2}, {text: '$s_1$ is not basic, so $s_1 = 0$', tone: 'good', id: 'ok', at: 3.5}] },
    { say: "So the takeaway: stop when the objective row has no negatives. Basic variables come from the value column, and the rest are zero.",
      do: [{text: 'No negatives in the objective row: optimal. Basic variables from the value column; the rest are $0$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Minimising', k: [4], layout: 'split', figure: {view: [-27, 25, -2.8, 2.8], axes: false, grid: false}, beats: [
    { say: "The simplex method maximises. So what if you need to minimise a cost? Here's a neat trick, with no new algorithm at all.",
      do: [{title: 'Minimising'}, {draw: {label: [0, 0], text: '$\\min C \\ = \\ -\\max(-C)$', anchor: 'c', color: 'orange', id: 'trick'}, at: 3}] },
    { say: "Minimise C equals two x minus five y, with x plus two y at most eight, and three x plus y at most nine. The corners give C values zero, six, minus eleven and minus twenty.",
      t: "Minimise $C = 2x - 5y$ with $x + 2y \\le 8$, $3x + y \\le 9$. At the corners, $C = 0, 6, -11, -20$.",
      do: [{fade: 'trick'}, {math: '\\min C = 2x - 5y', id: 'obj'}, {draw: [{seg: [[-22, 1], [23, 1]], color: 'muted', id: 'axC'}, {label: [-25, 1], text: '$C$', color: 'orange', id: 'nC'}, ...[0, 6, -11, -20].map((c, i) => ({point: [c, 1], color: 'orange', id: 'c' + i})), ...[0, 6, -11, -20].map((c, i) => ({label: [c, 1.7], text: '$' + c + '$', color: 'orange', id: 'cl' + i}))]}] },
    { say: "Now flip every value: multiply by minus one. Watch each point reflect onto a new line. The smallest C, minus twenty, becomes the biggest P, twenty.",
      t: "Multiply every value by $-1$: $P = -C$ takes the values $0, -6, 11, 20$.",
      do: [{draw: [{seg: [[-22, -1], [23, -1]], color: 'muted', id: 'axP'}, {label: [-25, -1], text: '$P$', color: 'green', id: 'nP'}, ...[0, 6, -11, -20].map((c, i) => ({point: [c, 1], color: 'green', id: 'p' + i}))]}, ...[0, 6, -11, -20].map((c, i) => ({animate: {id: 'p' + i, to: {point: [-c, -1]}, dur: 2}, at: 1})), {draw: [0, 6, -11, -20].map((c, i) => ({label: [-c, -1.7], text: '$' + (-c) + '$', color: 'green', id: 'nl' + i})), at: 3.1}, {highlight: 'c3', at: 3.6}, {highlight: 'p3', at: 3.6}] },
    { say: "So minimising C is the same as maximising P equals minus C. Maximise P with the usual method. Then change the sign of the answer at the end.",
      do: [{text: 'Minimise $C$ $=$ maximise $P = -C$, then change the sign.', id: 'rule'}, {box: 'rule'}], pause: 1.4 },
    { say: "So P is minus two x plus five y. The objective row is P plus two x minus five y equals zero.",
      t: "$P = -2x + 5y$, so the objective row is $P + 2x - 5y = 0$.",
      do: [{clear: 'board'}, {math: 'P = -C = -2x + 5y \\quad\\Rightarrow\\quad P + 2x - 5y = 0', id: 'pr'}, {table: tab(['$s_1$', '1', '\\boxed{2}', '1', '0', '8'], ['$s_2$', '3', '1', '0', '1', '9'], ['$P$', '2', '-5', '0', '0', '0']), id: 't0'}] },
    { say: "The most negative entry is minus five, under y. Ratios: eight over two is four, nine over one is nine. So the pivot is the two.",
      t: "Pivot column $y$ ($-5$); $\\theta = 4$ and $9$; pivot $2$.",
      do: [{math: '\\theta:\\quad \\tfrac82 = 4, \\qquad \\tfrac91 = 9', id: 'th'}] },
    { say: "One pivot later, the tableau looks like this. No negatives in the objective row, so it's optimal: P is twenty, with y equals four and x equals zero.",
      t: "After one pivot: $P = 20$, $y = 4$, $x = 0$.",
      do: [{clear: 'board'}, {table: tab(['$y$', '\\tfrac12', '1', '\\tfrac12', '0', '4'], ['$s_2$', '\\tfrac52', '0', '-\\tfrac12', '1', '5'], ['$P$', '\\tfrac92', '0', '\\tfrac52', '0', '20']), id: 't1'}] },
    { say: "Your turn. Pause the video. What's the minimum value of C, and where is it?",
      do: [{try: 'Pause the video and try: the minimum value of $C$, and where it is.', seconds: 15}] },
    { say: "C is minus P, so the minimum C is minus twenty, at x equals zero, y equals four. Check: two times zero minus five times four is minus twenty.",
      t: "$C_{\\min} = -20$ at $(0, 4)$. Check: $2(0) - 5(4) = -20$.",
      do: [{answer: '$C_{\\min} = -P_{\\max} = -20$ at $(0, 4)$'}], pause: 1.4 },
    { say: "And setting up is easy to get wrong. For minimise C equals x minus three y plus two z, P is minus x plus three y minus two z. So the objective row has plus one, minus three and plus two.",
      t: "For $C = x - 3y + 2z$: $P = -x + 3y - 2z$, so the row is $P + x - 3y + 2z = 0$.",
      do: [{math: 'C = x - 3y + 2z \\quad\\Rightarrow\\quad P + x - 3y + 2z = 0', id: 'ex2'}] },
    { say: "The mistake everybody makes at least once: forgetting to change the sign back. The answer isn't C equals twenty. It's minus twenty.",
      do: [{clear: 'board'}, {text: '$C_{\\min} = 20$', id: 'm'}, {strike: 'm', at: 2}, {text: '$C_{\\min} = -20$: change the sign back', tone: 'good', id: 'ok', at: 3.5}] },
    { say: "So the takeaway: to minimise C, maximise P equals minus C, and change the sign of the answer at the end.",
      do: [{text: 'Minimise $C$: maximise $P = -C$, then $C_{\\min} = -P_{\\max}$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Surplus and artificial variables', k: [5], layout: 'split', figure: reg2, beats: [
    { say: "So far every constraint was at most. Now a new kind. Maximise P equals two x plus three y, with x plus y at most eight, and x at least two.",
      t: "Maximise $P = 2x + 3y$ subject to $x + y \\le 8$ and $x \\ge 2$.",
      do: [{title: 'Surplus and artificial variables'}, {draw: region2}, {math: '\\max P = 2x + 3y, \\quad x + y \\le 8, \\quad x \\ge 2', id: 'pb'}] },
    { say: "A greater than or equal to constraint sets a minimum. So instead of slack, there's a surplus: how much you go over the minimum. We subtract it.",
      t: "For $x \\ge 2$, subtract a surplus: $x - s_2 = 2$, $s_2 \\ge 0$.",
      do: [{math: 'x - s_2 = 2, \\quad s_2 \\ge 0', id: 'sur', note: 'surplus: the amount over the minimum'}] },
    { say: "But here's the problem. The simplex method starts at the origin. There, x is zero, so the surplus would be minus two. That's not allowed. The origin isn't even in the feasible region.",
      t: "At the origin, $s_2 = -2$: not allowed. The origin is not feasible.",
      do: [{draw: {point: [0, 0], color: 'pink', id: 'o', label: '$\\text{not feasible}$'}}, {highlight: 'R2', at: 2}, {text: 'At the origin $s_2 = -2$: the usual start fails.', tone: 'accent', id: 'prob'}] },
    { say: "So we add an artificial variable, t one, just to get started. It's not a real quantity. It's scaffolding.",
      t: "Add an artificial variable $t_1$: $x - s_2 + t_1 = 2$.",
      do: [{clear: 'board'}, {math: 'x - s_2 + t_1 = 2', id: 'art'}, {box: 'art'}, {text: 'Artificial variable $t_1 \\ge 0$: scaffolding to get started.', id: 'sc'}], pause: 1.2 },
    { say: "Now at the origin, x and s two are zero, and t one is two. Every variable is non-negative, so the tableau has a valid starting point. It's just not a real point of the region.",
      t: "At the start $x = s_2 = 0$ and $t_1 = 2$: every variable is non-negative.",
      do: [{math: 'x = 0, \\ s_2 = 0 \\quad\\Rightarrow\\quad t_1 = 2 \\ge 0', id: 'ok0'}] },
    { say: "Why does this work? As long as t one isn't zero, we're not really satisfying x at least two. But once the algorithm drives t one down to zero, the equation becomes x minus s two equals two again, and we're genuinely feasible.",
      do: [{text: 'Once $t_1 = 0$, the real constraint holds again.', id: 'why'}, {box: 'why'}], pause: 1.4 },
    { say: "So every greater than or equal to constraint gets two new variables: minus a surplus, plus an artificial. For example, x plus y at least five becomes x plus y minus s three plus t one equals five.",
      t: "Every $\\ge$ constraint: $-$ surplus $+$ artificial. E.g. $x + y \\ge 5 \\Rightarrow x + y - s_3 + t_1 = 5$.",
      do: [{math: 'x + y \\ge 5 \\quad\\Rightarrow\\quad x + y - s_3 + t_1 = 5', id: 'gen'}] },
    { say: "Your turn. Pause the video. Write three x plus two y at least twelve as an equation, ready for the simplex method.",
      do: [{try: 'Pause the video and try: write $3x + 2y \\ge 12$ as an equation.', seconds: 20}] },
    { say: "Three x plus two y minus s plus t equals twelve. The surplus is subtracted, the artificial is added, and both are at least zero.",
      t: "$3x + 2y - s + t = 12$, with $s, t \\ge 0$.",
      do: [{answer: '$3x + 2y - s + t = 12$'}], pause: 1.4 },
    { say: "Two mistakes here. Adding the surplus, as if it were a slack, gets the inequality the wrong way round. And forgetting the artificial leaves you with no starting point.",
      do: [{clear: 'board'}, {text: '$3x + 2y + s = 12$', id: 'm1'}, {strike: 'm1', at: 2}, {text: '$3x + 2y - s = 12$', id: 'm2', at: 3}, {strike: 'm2', at: 5}, {text: '$3x + 2y - s + t = 12$', tone: 'good', id: 'ok', at: 6}] },
    { say: "So the takeaway: a greater than or equal to constraint takes away a surplus variable and adds an artificial variable, which must be driven to zero.",
      do: [{text: '$\\ge$: subtract a surplus, add an artificial; the artificial must reach $0$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'The two-stage simplex method', k: [6], layout: 'split', figure: reg2, beats: [
    { say: "So how do we drive t one to zero? The first way is the two-stage simplex method. In stage one, we forget P for a moment, and make the artificial variables as small as possible.",
      do: [{title: 'The two-stage simplex method'}, {draw: region2}, {draw: {point: [0, 0], color: 'pink', id: 'pt'}}] },
    { say: "We maximise I, which is minus the sum of the artificial variables. Here, I equals minus t one. Since t one can't be negative, I is at most zero.",
      t: "Stage 1: maximise $I = -t_1$. Since $t_1 \\ge 0$, $I \\le 0$.",
      do: [{math: '\\text{stage 1: maximise } I = -(t_1 + t_2 + \\dots)', id: 'I'}, {box: 'I'}], pause: 1.2 },
    { say: "If I reaches zero, every artificial is zero, and we're at a real feasible point. If I can't reach zero, there's no feasible solution at all.",
      do: [{list: ['$I = 0$: a genuine feasible point', '$I \\lt 0$ at the best: no feasible solution']}, {highlight: 'R2', at: 2}, {highlight: 'pt', at: 5.5}] },
    { say: "One step before the tableau. t one is basic, so the I row must be written without it. From the constraint, t one is two minus x plus s two. So I is minus two plus x minus s two.",
      t: "$t_1 = 2 - x + s_2$, so $I = -2 + x - s_2$, giving the row $I - x + s_2 = -2$.",
      do: [{clear: 'board'}, {math: 'I = -t_1 = -2 + x - s_2 \\quad\\Rightarrow\\quad I - x + s_2 = -2', id: 'Ir'}] },
    { say: "Here's the tableau, with both objective rows. In stage one, we choose pivots from the I row. Its most negative entry is minus one, under x. Ratios: eight and two. So the pivot is in the t one row.",
      t: "Pivot from the $I$ row: $x$ column; $\\theta = 8$ and $2$; pivot in the $t_1$ row.",
      do: [{table: tab2(['$s_1$', '1', '1', '1', '0', '0', '8'], ['$t_1$', '\\boxed{1}', '0', '0', '-1', '1', '2'], ['$P$', '-2', '-3', '0', '0', '0', '0'], ['$I$', '-1', '0', '0', '1', '0', '-2']), id: 't0'}] },
    { say: "After that pivot, I is zero. Stage one is done. We've reached the corner two, zero, a real point of the region.",
      do: [{clear: 'board'}, {table: tab2(['$s_1$', '0', '1', '1', '1', '-1', '6'], ['$x$', '1', '0', '0', '-1', '1', '2'], ['$P$', '0', '-3', '0', '-2', '2', '4'], ['$I$', '0', '0', '0', '0', '1', '0']), id: 't1'}, {animate: {id: 'pt', to: {point: [2, 0]}, dur: 2}}], pause: 1.2 },
    { say: "Stage two. Delete the t one column and the I row. They've done their job. Then carry on with the real objective, P, as usual.",
      do: [{text: 'Stage 2: delete the artificial columns and the $I$ row; carry on with $P$.', id: 's2'}, {box: 's2'}], pause: 1.2 },
    { say: "Your turn. Here's what's left. Pause the video. Do the next pivot and find the optimal solution.",
      do: [{clear: 'board'}, {table: tab(['$s_1$', '0', '1', '1', '1', '6'], ['$x$', '1', '0', '0', '-1', '2'], ['$P$', '0', '-3', '0', '-2', '4']), id: 't2'}, {try: 'Pause the video and try: the next pivot, and the optimal solution.', seconds: 40}] },
    { say: "The pivot column is y, with minus three. Only the s one row has a positive entry there, so it's the pivot row: theta six. Adding three times that row to P gives zero, zero, three, one, twenty two. No negatives.",
      t: "Pivot: $y$ column, $s_1$ row ($\\theta = 6$). $R_3 + 3R_1$ gives $(0, 0, 3, 1 \\mid 22)$.",
      do: [{answer: '$P = 22$ at $x = 2, \\ y = 6$'}, {animate: {id: 'pt', to: {point: [2, 6]}, dur: 2}}], pause: 1.4 },
    { say: "So P is twenty two, at x equals two, y equals six. Check: two plus six is eight, and x is two, so both constraints hold. And four plus eighteen is twenty two.",
      t: "Check: $2 + 6 = 8$, $x = 2$; $P = 2(2) + 3(6) = 22$.",
      do: [{math: '2 + 6 = 8, \\quad x = 2, \\quad P = 4 + 18 = 22', id: 'chk'}] },
    { say: "The usual mistake is choosing the stage one pivot from the P row. In stage one, only I matters. P just comes along for the ride, updated by the row operations.",
      do: [{text: 'Stage 1: pivot from the $P$ row', id: 'm'}, {strike: 'm', at: 2.5}, {text: 'Stage 1: pivot from the $I$ row; update $P$ too', tone: 'good', id: 'ok', at: 4}] },
    { say: "So the takeaway: in stage one, maximise I, minus the sum of the artificials. When I is zero, delete them, and finish with the real objective.",
      do: [{text: 'Stage 1: maximise $I = -\\sum t_i$ to $0$. Stage 2: delete them, optimise $P$.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'The big-M method', k: [7], layout: 'split', figure: reg2, beats: [
    { say: "The second way is the big M method. It does it all in one go. Instead of a separate stage, we put a huge penalty on the artificial variable inside P itself.",
      do: [{title: 'The big-M method'}, {draw: region2}, {draw: {point: [0, 0], color: 'pink', id: 'pt'}}] },
    { say: "Let M be a very large number, bigger than anything else in the problem. Then the objective becomes P equals two x plus three y, minus M t one.",
      t: "$P = 2x + 3y - Mt_1$, with $M$ very large.",
      do: [{math: 'P = 2x + 3y - Mt_1', id: 'P'}, {box: 'P'}], pause: 1.2 },
    { say: "Why does that work? Every unit of t one costs a fortune. So the best way to make P large is to get t one down to zero as fast as possible. The method drives the artificial out by itself.",
      do: [{text: 'Each unit of $t_1$ costs $M$: maximising $P$ drives $t_1$ to $0$.', id: 'why'}, {math: 't_1 = 1 \\ \\Rightarrow\\ P \\text{ loses } M', id: 'whym'}, {highlight: 'pt', at: 6}, {highlight: 'R2', at: 9}] },
    { say: "Now the trap. t one is a basic variable at the start, so it must not appear in the objective row. We remove it using its constraint: t one is two minus x plus s two.",
      t: "$t_1$ is basic, so remove it from the objective row using $t_1 = 2 - x + s_2$.",
      do: [{clear: 'board'}, {math: 't_1 = 2 - x + s_2', id: 't1'}] },
    { say: "Substitute. P equals two x plus three y, minus two M, plus M x, minus M s two. Collect the x terms.",
      t: "$P = 2x + 3y - M(2 - x + s_2) = (2 + M)x + 3y - Ms_2 - 2M$.",
      do: [{math: 'P = 2x + 3y - M(2 - x + s_2)', id: 's1'}, {replace: 's1', math: 'P = (2 + M)x + 3y - Ms_2 - 2M', at: 3}] },
    { say: "So the objective row is: P minus two plus M times x, minus three y, plus M s two, equals minus two M.",
      t: "Objective row: $P - (2 + M)x - 3y + Ms_2 = -2M$.",
      do: [{math: 'P - (2 + M)x - 3y + Ms_2 = -2M', id: 'row'}, {box: 'row'}], pause: 1.2 },
    { say: "Here's the tableau. Which entry is most negative? Minus two plus M, or minus three? M is huge, so minus two plus M is far more negative. So x is the pivot column, and the ratios eight and two pick the t one row, just like before.",
      t: "$-(2 + M) \\lt -3$ because $M$ is huge, so the pivot column is $x$.",
      do: [{clear: 'board'}, {table: tab2(['$s_1$', '1', '1', '1', '0', '0', '8'], ['$t_1$', '\\boxed{1}', '0', '0', '-1', '1', '2'], ['$P$', '-(2 + M)', '-3', '0', 'M', '0', '-2M']), id: 't0'}] },
    { say: "Your turn. Pause the video. Add two plus M times the new x row to the objective row. What's the new objective row?",
      t: "Your turn: $R_P + (2 + M)R_x$, where $R_x = (1, 0, 0, -1, 1 \\mid 2)$.",
      do: [{try: 'Pause the video and try: the objective row after $+ (2 + M) \\times$ the $x$ row $(1, 0, 0, -1, 1 \\mid 2)$.', seconds: 35}] },
    { say: "Under x, zero. Under y, minus three. Under s two, M minus two minus M, which is minus two. Under t one, two plus M. And the value: minus two M plus four plus two M, which is four. All the M's under the real variables have gone.",
      t: "$(0, -3, 0, -2, 2 + M \\mid 4)$.",
      do: [{answer: '$(0, -3, 0, -2, 2 + M \\mid 4)$'}, {animate: {id: 'pt', to: {point: [2, 0]}, dur: 2}}], pause: 1.4 },
    { say: "That's exactly the row we had in the two-stage method, with t one now out of the basis. One more pivot on y, and we reach the same answer: P equals twenty two, at two, six.",
      do: [{text: 'Same as two-stage from here: $P = 22$ at $(2, 6)$.', tone: 'good', id: 'same'}, {animate: {id: 'pt', to: {point: [2, 6]}, dur: 2}, at: 1}], pause: 1.2 },
    { say: "The mistake that costs the most marks: writing the objective row as minus two, minus three, zero, zero, plus M, without removing t one. Then the tableau claims P is zero at the start, which is false. Always eliminate the artificial variables first.",
      do: [{clear: 'board'}, {text: 'Objective row $(-2, -3, 0, 0, M \\mid 0)$', id: 'm'}, {strike: 'm', at: 3}, {text: 'Eliminate $t_1$ first: $(-(2 + M), -3, 0, M, 0 \\mid -2M)$', tone: 'good', id: 'ok', at: 5}] },
    { say: "So the takeaway: subtract M times each artificial variable in the objective, eliminate the artificials from the objective row, and treat M as bigger than any number.",
      do: [{text: 'Big-M: $P - M\\sum t_i$; eliminate each $t_i$ from the objective row; $M$ beats any number.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]}
  ]};
})();
