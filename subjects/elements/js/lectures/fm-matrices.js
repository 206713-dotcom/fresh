/* Elements lecture: Matrices (Pearson Edexcel 9FM0, Core Pure 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-matrices",
 "viz": [
  "grid",
  {
   "M": [
    [
     2,
     1
    ],
    [
     1,
     1
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "grid",
   {
    "M": [
     [
      1,
      0
     ],
     [
      0,
      1
     ]
    ]
   }
  ],
  "4": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "5": [
   "grid",
   {
    "M": [
     [
      1,
      2
     ],
     [
      0.5,
      1
     ]
    ]
   }
  ],
  "9": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "10": [
   "solid",
   {
    "kind": "prism"
   }
  ]
 },
 "hook": "So today, we're going to treat a whole grid of numbers as one single object. And by the end, you'll be able to solve three equations in three unknowns in one go, and say what's happening geometrically when they can't be solved. The word matrix was coined by James Joseph Sylvester in 1850. His friend Arthur Cayley then worked out the rules for multiplying and inverting them. Those rules are what we'll build today.",
 "ideas": [
  "So what can you actually do with a matrix? Well, matrices of the same size add and subtract entry by entry, just as you'd hope. Multiplying by a number, a scalar, multiplies every entry. But multiplying two matrices needs them to fit together. The first must have as many columns as the second has rows; we say they're conformable. So a two by three matrix times a three by one matrix works, and gives a two by one matrix.",
  "So how does matrix multiplication work? Take a row of the first matrix and a column of the second. Multiply them pair by pair, and add up. That single number goes in the matching row and column of the answer. Here's the surprising part. A B is usually not the same as B A. Order really matters, so never swap matrices around without a reason.",
  "Numbers have zero and one, and matrices have them too. The zero matrix, O, is full of zeros, and adding it changes nothing. The identity matrix, I, has ones down the leading diagonal and zeros everywhere else. Multiply any matrix by I, on either side, and you get the same matrix back. Have a look: the identity leaves the grid exactly where it is.",
  "Now the determinant, starting with two by two. For the matrix a, b, c, d, the determinant is a d minus b c. To invert it, swap a and d, change the signs of b and c, and divide by the determinant. Want to check? Multiply the matrix by your inverse, and you should get the identity. That's a quick way to catch a slip in an exam.",
  "So what about a three by three determinant? We break it into two by two ones. Go along the top row. Take the first entry, times the two by two determinant left when you cover its row and column. Then subtract the second entry times its little determinant, and add the third. The signs go plus, minus, plus. That middle minus sign is the one that catches people out.",
  "What if the determinant is zero? Then the matrix is singular, and it has no inverse. Have a look at the grid: the whole plane gets squashed flat onto a line. Once two different points land in the same place, nothing can undo it. If the determinant isn't zero, the matrix is non-singular, and it has exactly one inverse.",
  "Inverting a three by three matrix takes four steps, so let's go slowly. First, find the minor of every entry: the two by two determinant you get by covering its row and column. Second, change the signs in a chessboard pattern, plus, minus, plus, to get the cofactors. Third, transpose, swapping rows and columns; that gives the adjugate. Finally, divide by the determinant. Your calculator can check the answer, but you need to be able to show the method.",
  "What's the inverse of a product? The inverse of A B is B inverse times A inverse. The order flips. Think of putting on socks and then shoes. To undo it, the shoes come off first, then the socks.",
  "Here's where it all pays off. Three equations in x, y and z can be written as one matrix equation: A times the column x, y, z equals the column of right-hand sides, b. If the determinant of A isn't zero, multiply both sides on the left by A inverse. Then x, y and z drop out in one line. Remember it's A inverse times b, in that order. The other way round wouldn't even be conformable.",
  "So what does a solution look like? Each equation in three unknowns is a plane in space. If the three planes meet at a single point, there's one unique solution. That happens exactly when the determinant isn't zero. If the determinant is zero, there's either no solution, or infinitely many.",
  "So how do we tell those apart? Eliminate one variable and compare the equations you get. If they agree, the system is consistent: the three planes share a whole line, like the pages of a book. That's called a sheaf. If they contradict each other, it's inconsistent. Then the planes might form a triangular prism, each pair meeting in a line, but never all three together. Or some of them might be parallel, so they never meet at all."
 ],
 "trap": "The inverse of A B reverses the order: it's B inverse times A inverse. Writing A inverse times B inverse is the classic slip.",
 "examples": [
  {
   "q": "Find the inverse of $\\begin{pmatrix} 3 & 1 \\\\ 5 & 2 \\end{pmatrix}$.",
   "steps": [
    "\\det = 3 \\times 2 - 1 \\times 5 = 1",
    "\\text{inverse} = \\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}"
   ],
   "a": "\\begin{pmatrix} 2 & -1 \\\\ -5 & 3 \\end{pmatrix}"
  },
  {
   "q": "Find the determinant of $\\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 3 & -1 \\\\ 0 & 2 & 4 \\end{pmatrix}$.",
   "steps": [
    "2\\begin{vmatrix} 3 & -1 \\\\ 2 & 4 \\end{vmatrix} - 1\\begin{vmatrix} 1 & -1 \\\\ 0 & 4 \\end{vmatrix} + 0\\begin{vmatrix} 1 & 3 \\\\ 0 & 2 \\end{vmatrix}",
    "= 2(12 + 2) - 1(4 - 0) + 0",
    "= 28 - 4 = 24"
   ],
   "a": "24",
   "say": [
    "Expand along the top row, with signs plus, minus, plus.",
    "The first little determinant is twelve plus two, and the second is four minus nought.",
    "So the determinant is twenty eight minus four, which is twenty four."
   ]
  },
  {
   "q": "Find the inverse of $A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix}$, and hence solve $x + y = 3$, $\\;y + z = 5$, $\\;x + z = 4$.",
   "steps": [
    "\\det A = 1(1 - 0) - 1(0 - 1) + 0 = 2",
    "\\text{minors: } \\begin{pmatrix} 1 & -1 & -1 \\\\ 1 & 1 & -1 \\\\ 1 & 1 & 1 \\end{pmatrix}",
    "\\text{cofactors: } \\begin{pmatrix} 1 & 1 & -1 \\\\ -1 & 1 & 1 \\\\ 1 & -1 & 1 \\end{pmatrix}",
    "A^{-1} = \\tfrac12\\operatorname{adj}A = \\tfrac12\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix}",
    "\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} = A^{-1}\\begin{pmatrix} 3 \\\\ 5 \\\\ 4 \\end{pmatrix} = \\tfrac12\\begin{pmatrix} 2 \\\\ 4 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix}"
   ],
   "a": "A^{-1} = \\tfrac12\\begin{pmatrix} 1 & -1 & 1 \\\\ 1 & 1 & -1 \\\\ -1 & 1 & 1 \\end{pmatrix};\\ x = 1,\\ y = 2,\\ z = 3",
   "say": [
    "Start with the determinant: expanding along the top row gives two.",
    "Next, the minor of each entry: cover its row and column, and work out the two by two determinant that's left.",
    "Change the signs in the chessboard pattern to get the cofactors.",
    "Transpose them to get the adjugate, and divide by the determinant, two.",
    "The equations are A times x, y, z equals three, five, four. Multiply on the left by A inverse: x is one, y is two and z is three."
   ]
  },
  {
   "q": "Show that the planes $x + y + z = 3$, $\\;x - y + 2z = 2$ and $2x + 3z = k$ do not meet at a single point. Describe their arrangement when $k = 5$ and when $k \\ne 5$.",
   "steps": [
    "\\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & -1 & 2 \\\\ 2 & 0 & 3 \\end{pmatrix} = 1(-3) - 1(3 - 4) + 1(2) = 0",
    "\\text{Add the first two: } 2x + 3z = 5",
    "k = 5: \\text{ consistent, a sheaf}",
    "k \\ne 5: \\text{ inconsistent, no normals parallel: a prism}"
   ],
   "a": "k = 5 \\text{: a sheaf; } k \\ne 5 \\text{: a prism}",
   "say": [
    "The determinant is zero, so the planes can't meet at a single point.",
    "Adding the first two equations eliminates y, and gives two x plus three z equals five.",
    "If k is five, the third plane agrees, so the system is consistent, and the planes form a sheaf through a common line.",
    "If k isn't five, it contradicts. No two normals are parallel, so the planes form a triangular prism."
   ]
  },
  {
   "q": "Find the values of $k$ for which $\\begin{pmatrix} k & 4 \\\\ 3 & k + 1 \\end{pmatrix}$ is singular.",
   "steps": [
    "k(k + 1) - 12 = 0",
    "k^2 + k - 12 = 0 \\Rightarrow (k + 4)(k - 3) = 0",
    "k = -4 \\text{ or } k = 3"
   ],
   "a": "k = -4,\\ 3"
  },
  {
   "q": "$A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$. Find $AB$ and $BA$.",
   "steps": [
    "AB = \\begin{pmatrix} 4 & 2 \\\\ 1 & 1 \\end{pmatrix}",
    "BA = \\begin{pmatrix} 2 & 4 \\\\ 1 & 3 \\end{pmatrix}",
    "AB \\ne BA"
   ],
   "a": "AB \\ne BA"
  }
 ]
});

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  const cells = (x0, y0, rows, cols, color) => {
    const out = [];
    for (let i = 0; i < rows; i++) for (let j = 0; j < cols; j++) out.push({rect: [[x0 + j * 0.9, y0 + (rows - 1 - i) * 0.9], 0.8, 0.8], fill: true, color});
    return out;
  };
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]];
  /* 3 by 3 grids: entry (r, c) sits in the cell centred at G(r, c) */
  const G = (r, c) => [0.5 + c, 2.5 - r];
  const grid3 = (m, col) => [{rect: [[0, 0], 3, 3], color: 'muted'}].concat(...m.map((row, r) => row.map((v, c) => ({label: G(r, c), text: '$' + v + '$', anchor: 'c', color: col ? col(r, c) : 'white'}))));
  const coverRow = (r, id) => ({rect: [[0, 2 - r], 3, 1], fill: true, color: 'pink', id});
  const coverCol = (c, id) => ({rect: [[c, 0], 1, 3], fill: true, color: 'pink', id});
  const chess = (r, c) => ((r + c) % 2 ? 'pink' : 'white');
  /* a chain of three steps: nodes along a line, steps forward on top, undoing steps underneath */
  const NX = [0.4, 3, 5.6];
  const fwd = (i, id) => ({seg: [[NX[i] + 0.5, 2.35], [NX[i + 1] - 0.5, 2.35]], arrow: true, color: 'blue', id});
  const back = (i, id) => ({seg: [[NX[i + 1] - 0.5, 1.65], [NX[i] + 0.5, 1.65]], arrow: true, color: 'yellow', id});
  /* points in space, drawn at an angle: the corner of a room, and a cube */
  const P3 = ([x, y, z]) => [-1.8 + x + 0.6 * y, -1.6 + z + 0.45 * y];
  const Q3 = ([x, y, z]) => [0.3 + x + 0.45 * y, 0.2 + z + 0.3 * y];
  const cube = (h) => [
    [[0, 0, 0], [1.6, 0, 0], [1.6, 0, h], [0, 0, h]],
    [[0, 0, h], [1.6, 0, h], [1.6, 1.6, h], [0, 1.6, h]],
    [[1.6, 0, 0], [1.6, 1.6, 0], [1.6, 1.6, h], [1.6, 0, h]]].map((f) => f.map(Q3));
  EL.lec.specs['fm-matrices'].video = {asks: 2, scenes: [
    {part: 'Size, adding and conformable matrices', k: [0], layout: 'split', figure: {view: [-0.4, 6.9, 0, 5], axes: false, grid: false, equal: true}, beats: [
      B("So today, we're going to treat a whole grid of numbers as one object, a matrix. And by the end, you'll be able to multiply and invert matrices, and use them to solve three equations in three unknowns, and say what's going on geometrically when you can't.", [{title: 'Matrices: size and adding'}, {math: R`A = \begin{pmatrix} 3 & -1 \\ 2 & 0 \end{pmatrix}\ \text{ is one object}`, id: 'one'}, {draw: [...cells(2.5, 2.3, 2, 2, 'blue'), {label: [3.35, 2.15], text: '$A$', anchor: 's'}]}]),
      B("Why bother? Well, a matrix packs a lot of information into one symbol. A whole system of equations, or a whole movement of the plane, becomes a single letter you can work with.", [{math: R`\begin{aligned} x + 2z &= 7 \\ 2x + y &= 0 \\ y + z &= 1 \end{aligned} \ \Longrightarrow\ A\mathbf x = \mathbf b`, id: 'sys'}]),
      B("First, size. A matrix with two rows and three columns is called two by three. Rows first, then columns, always.", [{clear: 'figure'}, {draw: [...cells(1.6, 2.3, 2, 3, 'blue'), {label: [1.45, 3.15], text: '2 rows', anchor: 'w'}, {label: [2.9, 4.15], text: '3 columns', anchor: 'n'}]}, {math: R`\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix} \text{ is } 2 \times 3`, id: 'sz'}], {t: R`Two rows and three columns: a $2 \times 3$ matrix.`}),
      B("Adding is the easy part. Matrices of the same size add entry by entry, matching position with matching position. And subtracting works the same way.", [{math: R`\begin{pmatrix} a & b \\ c & d \end{pmatrix} + \begin{pmatrix} p & q \\ r & s \end{pmatrix} = \begin{pmatrix} a + p & b + q \\ c + r & d + s \end{pmatrix}`, id: 'add'}]),
      B("Multiplying by a number, which we call a scalar, multiplies every entry. So three A triples everything in A.", [{math: R`k\begin{pmatrix} a & b \\ c & d \end{pmatrix} = \begin{pmatrix} ka & kb \\ kc & kd \end{pmatrix}`, id: 'sc'}], {t: R`$kA$ multiplies every entry by $k$.`}),
      B("Let's do one. A is three, minus one, two, nought, and B is one, four, minus two, five. Find two A minus B.", [{clear: 'board'}, {title: 'Example'}, {math: R`A = \begin{pmatrix} 3 & -1 \\ 2 & 0 \end{pmatrix}, \ B = \begin{pmatrix} 1 & 4 \\ -2 & 5 \end{pmatrix}`, id: 'e0'}]),
      B("Double every entry of A first, then take away B entry by entry. Six minus one is five. Minus two minus four is minus six. Four minus minus two is six. And nought minus five is minus five.", [{math: R`2A - B = \begin{pmatrix} 6 - 1 & -2 - 4 \\ 4 + 2 & 0 - 5 \end{pmatrix} = \begin{pmatrix} 5 & -6 \\ 6 & -5 \end{pmatrix}`, id: 'e1'}, {box: 'e1'}], {pause: 1.2}),
      B("Now multiplying two matrices. Here's the rule about size. A times B only exists when A has as many columns as B has rows. Then we say they're conformable.", [{clear: 'all'}, {title: 'Conformable'}, {draw: [...cells(0, 2.2, 2, 3, 'blue'), {label: [1.25, 1.6], text: R`$2 \times 3$`}]}]),
      B("Here's a two by three matrix, and a three by one matrix. The three columns of the first meet the three rows of the second, so they fit.", [{draw: [...cells(3.5, 1.3, 3, 1, 'yellow'), {label: [3.9, 0.7], text: R`$3 \times 1$`}]}]),
      B("And the answer takes its size from the outside numbers: two by one. The inner numbers have to match, and then they disappear.", [{draw: [...cells(5.4, 2.2, 2, 1, 'green'), {label: [5.8, 1.6], text: R`$2 \times 1$`}]}, {math: R`(2 \times \underline{3})(\underline{3} \times 1) \to 2 \times 1`, id: 'rule'}, {box: 'rule'}], {t: R`$(2 \times 3)(3 \times 1)$ gives $2 \times 1$: the inner numbers must match.`, pause: 1.4}),
      B("Why must they match? Because each entry of the answer pairs a row of the first with a column of the second, number by number. A row of three needs a column of three.", [{math: R`(a_1\ \ a_2\ \ a_3)\begin{pmatrix} b_1 \\ b_2 \\ b_3 \end{pmatrix} = a_1b_1 + a_2b_2 + a_3b_3`, id: 'rc'}]),
      B("Your turn. P is three by two and Q is two by two. Pause the video. Which of P Q and Q P exist, and what size is it?", [{try: R`Pause the video and try: $P$ is $3 \times 2$, $Q$ is $2 \times 2$. Do $PQ$ and $QP$ exist?`, seconds: 20}], {t: R`Your turn: $P$ is $3 \times 2$ and $Q$ is $2 \times 2$. Which of $PQ$ and $QP$ exist?`}),
      B("P Q is three by two, times two by two. The twos match, so it exists, and it's three by two. Q P is two by two, times three by two. Two and three don't match, so it doesn't exist.", [{answer: R`PQ \text{ is } 3 \times 2;\ QP \text{ does not exist}`}], {pause: 1.4}),
      B("Here's the mistake. People think you can add any two matrices, or that sizes just multiply out. A two by two plus a two by three is simply not defined.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} 1 & 2 \\ 3 & 4 \end{pmatrix} + \begin{pmatrix} 1 & 0 & 2 \\ 0 & 1 & 1 \end{pmatrix}`, id: 'bad'}, {strike: 'bad'}, {text: 'Different sizes: not defined.', tone: 'muted'}]),
      B("So here's the takeaway. Add only the same size. And to multiply, the inner numbers must match, and the outer numbers give the size.", [{text: R`Add: same size. Multiply: $(m \times \underline{n})(\underline{n} \times p) = m \times p$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Multiplying matrices, zero and identity', k: [1, 2], layout: 'split', figure: {view: [-1.7, 1.7, -0.6, 2.4], axes: true, grid: false, equal: true}, beats: [
      B("So how do you actually multiply two matrices? It looks strange at first. But it's built so that matrices can stand for movements of the plane, one after another.", [{title: 'Multiplying matrices'}, {draw: {poly: SQ, color: 'white', id: 'u'}}]),
      B("The rule is rows by columns. Take a row of the first, and a column of the second. Multiply them pair by pair, and add.", [{math: R`\begin{pmatrix} 1 & 2 & 0 \\ 3 & -1 & 4 \end{pmatrix}\begin{pmatrix} 2 \\ 1 \\ -1 \end{pmatrix}`, id: 'm0'}]),
      B("First row with the column: one times two, plus two times one, plus nought. That's four. It goes in row one.", [{math: R`1(2) + 2(1) + 0(-1) = 4`, id: 'm1'}]),
      B("Second row with the column: three times two, minus one times one, plus four times minus one. Six minus one minus four, which is one.", [{math: R`3(2) - 1(1) + 4(-1) = 1`, id: 'm2'}]),
      B("So the answer is the column four, one. Row i of the first, with column j of the second, gives the entry in row i, column j.", [{math: R`= \begin{pmatrix} 4 \\ 1 \end{pmatrix}`, id: 'm3'}, {box: 'm3'}], {pause: 1.2}),
      B("Now here's the surprise. Order matters. Let's multiply two by two matrices both ways round.", [{clear: 'board'}, {math: R`\begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix}\begin{pmatrix} 1 & 4 \\ 2 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 7 \\ 6 & 3 \end{pmatrix}`, id: 'ab'}]),
      B("Swap them, and you get two, eleven, four, one. Completely different. So in general, A B is not B A.", [{math: R`\begin{pmatrix} 1 & 4 \\ 2 & 1 \end{pmatrix}\begin{pmatrix} 2 & -1 \\ 0 & 3 \end{pmatrix} = \begin{pmatrix} 2 & 11 \\ 4 & 1 \end{pmatrix}`, id: 'ba'}, {math: R`AB \ne BA`, id: 'ne'}, {box: 'ne'}], {t: R`In general, $AB \ne BA$.`, pause: 1.4}),
      B("So why should order matter? Think of a matrix as a movement. Here's a unit square. Shear it, then turn it a quarter turn. Or turn it first, then shear it.", [{draw: [{poly: SQ, fill: true, color: 'yellow', id: 'p1'}, {poly: SQ, fill: true, color: 'pink', id: 'p2'}]}]),
      B("Watch where each one ends up. The two orders put the square in different places. So their matrices can't be equal.", [{animate: {id: 'p1', to: {poly: [[0, 0], [1, 1], [0, 1], [-1, 0]]}, dur: 1.8}}, {animate: {id: 'p2', to: {poly: [[0, 0], [0, 1], [-1, 2], [-1, 1]]}, dur: 1.8}, at: 0.4},
        {draw: [{label: [-1.65, 2.25], text: 'shear, then turn', color: 'pink', anchor: 'e', id: 't1'}, {label: [0.95, 1.4], text: 'turn, then shear', color: 'yellow', anchor: 'c', id: 't2'}], at: 2.4}]),
      B("Some things do work like ordinary numbers. The zero matrix, O, is full of zeros. Adding it changes nothing, and multiplying by it gives zero.", [{clear: 'board'}, {fade: 'p1'}, {fade: 'p2'}, {fade: 't1'}, {fade: 't2'}, {title: 'Zero and identity'}, {math: R`O = \begin{pmatrix} 0 & 0 \\ 0 & 0 \end{pmatrix}, \quad A + O = A`, id: 'o'}]),
      B("And the identity matrix, I, has ones down the leading diagonal and zeros everywhere else. It's the matrix version of the number one.", [{math: R`I = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}, \quad AI = IA = A`, id: 'i'}, {box: 'i'}, {draw: {label: [0.08, 1.2], text: '$I$: stays put', anchor: 'ne'}}, {highlight: 'u'}], {t: R`$I$ has 1s on the leading diagonal: $AI = IA = A$.`, pause: 1.4}),
      B("Why does I change nothing? Multiply a row by the first column of I: it picks out the first entry of the row, and nothing else. Each column of I picks out one entry.", [{math: R`(a\ \ b)\begin{pmatrix} 1 \\ 0 \end{pmatrix} = a, \qquad (a\ \ b)\begin{pmatrix} 0 \\ 1 \end{pmatrix} = b`, id: 'pick'}]),
      B("Your turn. Pause the video, and multiply three, one, minus two, four by one, nought, two, minus one.", [{try: R`Pause the video and try: $\begin{pmatrix} 3 & 1 \\ -2 & 4 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$`, seconds: 25}], {t: R`Your turn: $\begin{pmatrix} 3 & 1 \\ -2 & 4 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 2 & -1 \end{pmatrix}$.`}),
      B("Row one with column one: three plus two, five. Row one with column two: nought minus one, minus one. Row two gives minus two plus eight, six, and nought minus four, minus four.", [{answer: R`\begin{pmatrix} 5 & -1 \\ 6 & -4 \end{pmatrix}`}], {pause: 1.4}),
      B("Here's the mistake. Multiplying entry by entry, the way you add. That's not matrix multiplication.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} p & q \\ r & s \end{pmatrix} = \begin{pmatrix} ap & bq \\ cr & ds \end{pmatrix}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Rows by columns, never swap the order, and I is the matrix that changes nothing.", [{text: R`Rows by columns; $AB \ne BA$; $AI = IA = A$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The determinant and inverse of a 2 by 2 matrix', k: [3, 5], layout: 'split', figure: {view: [-0.8, 4.8, -0.8, 3.6], axes: true, grid: true, equal: true}, beats: [
      B("With numbers, you can divide. With matrices, there's no division. Instead, we multiply by an inverse, the matrix that undoes another one. So how do we find it?", [{title: 'Determinant and inverse'}, {math: R`5^{-1} \times 5 = 1 \qquad A^{-1}A = I`, id: 'undo'}]),
      B("First, a number called the determinant. For the matrix a, b, c, d, it's a d minus b c.", [{math: R`\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc`, id: 'det'}, {box: 'det'}], {t: R`$\det\begin{pmatrix} a & b \\ c & d \end{pmatrix} = ad - bc$.`, pause: 1.2}),
      B("What does it mean? Take the matrix three, one, one, two. Its columns are the vectors three, one and one, two. Here they are.", [{draw: [{vector: [[0, 0], [3, 1]], color: 'blue', label: R`$\binom31$`, labelAt: 1, anchor: 'se'}, {vector: [[0, 0], [1, 2]], color: 'yellow', id: 'v2'}, {label: [1, 2], text: R`$\binom12$`, anchor: 'nw', color: 'yellow', id: 'v2l'}]}]),
      B("The matrix moves the unit square to the parallelogram these columns make. Watch.", [{draw: {poly: SQ, fill: true, color: 'green', id: 'pg'}}, {animate: {id: 'pg', to: {poly: [[0, 0], [3, 1], [4, 3], [1, 2]]}, dur: 2}}]),
      B("Its area is three times two, minus one times one. Five. The determinant is the area scale factor: every area gets multiplied by five.", [{math: R`\det = 3(2) - 1(1) = 5`, id: 'd5'}, {draw: {label: [2, 1.5], text: 'area $5$', anchor: 'c', id: 'ar'}}], {t: R`$\det = 3(2) - 1(1) = 5$: areas are multiplied by $5$.`}),
      B("Now the inverse. Swap a and d, change the signs of b and c, and divide by the determinant.", [{clear: 'board'}, {math: R`\begin{pmatrix} a & b \\ c & d \end{pmatrix}^{-1} = \frac{1}{ad - bc}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}`, id: 'inv'}, {box: 'inv'}], {pause: 1.4}),
      B("Why does that work? Multiply the matrix by the swapped one. The top left is a d minus b c. The top right is minus a b plus b a, which is zero. The same happens below.", [{math: R`\begin{pmatrix} a & b \\ c & d \end{pmatrix}\begin{pmatrix} d & -b \\ -c & a \end{pmatrix} = \begin{pmatrix} ad - bc & 0 \\ 0 & ad - bc \end{pmatrix}`, id: 'why'}]),
      B("So we get the determinant times the identity. Divide by the determinant, and we get exactly I. That's what an inverse must do.", [{math: R`= (ad - bc)\,I`, id: 'why2'}, {box: 'why2'}], {t: R`$= (ad - bc)I$, so dividing by $ad - bc$ gives $I$.`, pause: 1.2}),
      B("But what if the determinant is zero? Watch what happens as the second column turns to line up with the first.", [{fade: 'ar'}, {fade: 'v2l'}, {animate: {id: 'v2', to: {vector: [[0, 0], [1.5, 0.5]]}, dur: 2}}, {draw: {label: [1.5, 0.6], text: R`$\binom{1.5}{0.5}$`, anchor: 'nw', color: 'yellow'}, at: 2}, {animate: {id: 'pg', to: {poly: [[0, 0], [3, 1], [4.5, 1.5], [1.5, 0.5]]}, dur: 2}, at: 0}]),
      B("The parallelogram is squashed flat onto a line. Its area is zero. Two different points can now land in the same place, and nothing can undo that. So there's no inverse.", [{math: R`\det = 0 \ \Rightarrow\ \text{singular: no inverse}`, id: 'sing'}, {box: 'sing'}], {t: R`$\det = 0$: the matrix is singular, with no inverse.`, pause: 1.4}),
      B("A matrix with determinant zero is called singular. If the determinant isn't zero, it's non-singular, and it has exactly one inverse.", [{math: R`\det \ne 0 \ \Rightarrow\ \text{non-singular: exactly one inverse}`, id: 'ns'}]),
      B("Let's invert four, three, two, five. The determinant is twenty minus six, fourteen.", [{clear: 'all'}, {title: 'Example'}, {math: R`\det\begin{pmatrix} 4 & 3 \\ 2 & 5 \end{pmatrix} = 20 - 6 = 14`, id: 'e1'}]),
      B("Swap the four and the five. Make the three and the two negative. Then put one over fourteen in front.", [{math: R`\frac1{14}\begin{pmatrix} 5 & -3 \\ -2 & 4 \end{pmatrix}`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("And when is a matrix singular? Take k, three, four, k plus four. Set its determinant to zero: k times k plus four, minus twelve. That's k squared plus four k minus twelve.", [{math: R`k(k + 4) - 12 = k^2 + 4k - 12 = 0`, id: 'e3'}]),
      B("It factorises to k plus six, times k minus two. So the matrix is singular when k is two or minus six.", [{math: R`(k + 6)(k - 2) = 0 \Rightarrow k = 2 \text{ or } -6`, id: 'e4'}, {box: 'e4'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the inverse of five, two, seven, three.", [{clear: 'board'}, {try: R`Pause the video and try: invert $\begin{pmatrix} 5 & 2 \\ 7 & 3 \end{pmatrix}$.`, seconds: 25}], {t: R`Your turn: invert $\begin{pmatrix} 5 & 2 \\ 7 & 3 \end{pmatrix}$.`}),
      B("The determinant is fifteen minus fourteen, one. So the inverse is three, minus two, minus seven, five. Multiply it back to check you get I.", [{answer: R`\begin{pmatrix} 3 & -2 \\ -7 & 5 \end{pmatrix}`}], {pause: 1.4}),
      B("The mistake is swapping the wrong pair. People swap b and c, and change the signs of a and d. It's the other way round.", [{title: 'The common mistake'}, {math: R`\frac{1}{ad - bc}\begin{pmatrix} -a & c \\ b & -d \end{pmatrix}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. The determinant is the area scale factor. If it's zero, the plane is squashed, and there's no inverse. Otherwise, swap, change signs, divide.", [{text: R`$\det$ = area factor. $\det = 0$: singular. Else swap $a, d$, negate $b, c$, divide by $\det$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: '3 by 3 determinants', k: [4, 5], layout: 'split', figure: {view: [-0.5, 3.4, -0.6, 3.4], axes: false, grid: false, equal: true}, beats: [
      B("Now three by three. There's no quick swap trick here, but there is a neat way to break a big determinant into small ones.", [{title: 'The 3 by 3 determinant'}, {draw: grid3([['a', 'b', 'c'], ['d', 'e', 'f'], ['g', 'h', 'i']])}]),
      B("Here's the rule. Go along the top row. Take each entry, times the two by two determinant you get by covering up its row and its column.", [{math: R`\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = a\begin{vmatrix} e & f \\ h & i \end{vmatrix} - b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}`, id: 'r'}, {box: 'r'}, {draw: [coverRow(0, 'r0'), coverCol(0, 'c0'), {rect: [[1, 0], 2, 2], color: 'yellow', id: 'mn'}]}], {pause: 1.4}),
      B("And the signs go plus, minus, plus. They come from a chessboard pattern that starts with plus in the top left corner.", [{math: R`\begin{pmatrix} + & - & + \\ - & + & - \\ + & - & + \end{pmatrix}`, id: 'ch'}, {fade: 'r0'}, {fade: 'c0'}, {fade: 'mn'},
        {draw: [{label: [0.5, 3.2], text: '$+$', anchor: 'c'}, {label: [1.5, 3.2], text: '$-$', anchor: 'c', color: 'pink'}, {label: [2.5, 3.2], text: '$+$', anchor: 'c'}]}]),
      B("So why does that make sense? Look at the two by two case. A d and b c each use exactly one entry from every row and every column. The three by three works the same way: every term picks one entry from each row and each column.", [{math: R`aei,\ \ afh,\ \ bdi,\ \ldots:\ \text{one from each row and column}`, id: 'one'},
        {draw: [{circle: [G(0, 0), 0.36], color: 'green'}, {circle: [G(1, 1), 0.36], color: 'green'}, {circle: [G(2, 2), 0.36], color: 'green'}]}]),
      B("And like the two by two, it measures something: a three by three determinant is the volume scale factor. If it's zero, space is squashed flat, and the matrix is singular.", [{math: R`\det = 0 \ \Rightarrow\ \text{singular, no inverse}`, id: 'vol'}, {clear: 'figure'},
        {draw: [...cube(1.6).map((f, i) => ({poly: f, fill: true, color: ['blue', 'green', 'yellow'][i], id: 'f' + i})), {label: [1.45, 3.15], text: 'volume scale factor', anchor: 'c'}]},
        ...cube(0).map((f, i) => ({animate: {id: 'f' + i, to: {poly: f}, dur: 1.8}, at: 4})),
        {draw: {label: [1.45, -0.3], text: R`$\det = 0$: flat`, anchor: 'c', color: 'pink'}, at: 6}]),
      B("Let's find the determinant of two, one, three; nought, four, minus one; five, two, one.", [{clear: 'all'}, {title: 'Example'}, {math: R`\begin{vmatrix} 2 & 1 & 3 \\ 0 & 4 & -1 \\ 5 & 2 & 1 \end{vmatrix}`, id: 'e0'}, {draw: grid3([[2, 1, 3], [0, 4, -1], [5, 2, 1]])}]),
      B("Cover the row and column of the two. You're left with four, minus one, two, one. Its determinant is four plus two, six.", [{math: R`2\begin{vmatrix} 4 & -1 \\ 2 & 1 \end{vmatrix} = 2(4 + 2) = 12`, id: 'e1'}, {draw: [coverRow(0, 'r0'), coverCol(0, 'k0')]}]),
      B("Now the one, with a minus sign. Cover its row and column: nought, minus one, five, one. That's nought plus five, five.", [{math: R`-1\begin{vmatrix} 0 & -1 \\ 5 & 1 \end{vmatrix} = -1(0 + 5) = -5`, id: 'e2'}, {fade: 'k0'}, {draw: coverCol(1, 'k1')}]),
      B("Then the three, with a plus. Cover: nought, four, five, two. That's nought minus twenty, minus twenty.", [{math: R`+3\begin{vmatrix} 0 & 4 \\ 5 & 2 \end{vmatrix} = 3(0 - 20) = -60`, id: 'e3'}, {fade: 'k1'}, {draw: coverCol(2, 'k2')}]),
      B("Add them up: twelve, minus five, minus sixty. Minus fifty-three.", [{math: R`12 - 5 - 60 = -53`, id: 'e4'}, {box: 'e4'}, {fade: 'k2'}, {fade: 'r0'}], {pause: 1.2}),
      B("Your turn. Pause the video. Find the values of k for which one, two, k; nought, k, one; three, one, two is singular.", [{clear: 'all'}, {try: R`Pause the video and try: for which $k$ is $\begin{pmatrix} 1 & 2 & k \\ 0 & k & 1 \\ 3 & 1 & 2 \end{pmatrix}$ singular?`, seconds: 50}], {t: R`Your turn: for which $k$ is $\begin{pmatrix} 1 & 2 & k \\ 0 & k & 1 \\ 3 & 1 & 2 \end{pmatrix}$ singular?`}),
      B("Expand: one times two k minus one, minus two times nought minus three, plus k times nought minus three k. That's minus three k squared plus two k plus five. Set it to zero: three k squared minus two k minus five is zero, so k is minus one or five thirds.", [{answer: R`-3k^2 + 2k + 5 = 0 \Rightarrow k = -1 \text{ or } \tfrac53`}], {t: R`$(2k - 1) + 6 - 3k^2 = 0$, so $3k^2 - 2k - 5 = 0$: $k = -1$ or $\tfrac53$.`, pause: 1.4}),
      B("The classic mistake is using plus, plus, plus along the top row. The middle term needs a minus.", [{title: 'The common mistake'}, {math: R`a\begin{vmatrix} e & f \\ h & i \end{vmatrix} + b\begin{vmatrix} d & f \\ g & i \end{vmatrix} + c\begin{vmatrix} d & e \\ g & h \end{vmatrix}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Along the top row, signs plus, minus, plus, each entry times the determinant left when you cover its row and column.", [{text: 'Top row, signs $+\\ -\\ +$, each times its covered-up $2 \\times 2$.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Inverting a 3 by 3 matrix', k: [6], layout: 'split', figure: {view: [-0.5, 3.4, -0.6, 3.4], axes: false, grid: false, equal: true}, beats: [
      B("Inverting a three by three matrix takes four steps. It's long, but every step is simple. Let's go slowly, and see why it works.", [{title: 'The 3 by 3 inverse'}, {list: ['1. Minors', '2. Cofactors: the chessboard signs', '3. Transpose: the adjugate', R`4. Divide by $\det A$`]}, {math: R`A^{-1} = \frac{1}{\det A}\,\operatorname{adj}A`, id: 'goal'}]),
      B("Here's our matrix: one, nought, two; two, one, nought; nought, one, one.", [{clear: 'board'}, {math: R`A = \begin{pmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}`, id: 'a'}, {draw: [...grid3([[1, 0, 2], [2, 1, 0], [0, 1, 1]]), {label: [1.5, 3.2], text: '$A$', anchor: 'c'}]}]),
      B("Step one, the minors. The minor of an entry is the two by two determinant left when you cover its row and column. For the top left, cover them, and you get one, nought, one, one. That's one.", [{math: R`\text{minor of } a_{11}: \begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1`, id: 'm1'}, {draw: [coverRow(0), coverCol(0), {rect: [[1, 0], 2, 2], color: 'yellow'}]}], {t: R`The minor of $a_{11}$ is $\begin{vmatrix} 1 & 0 \\ 1 & 1 \end{vmatrix} = 1$.`}),
      B("Do that for all nine entries. It's the slow part, so take care with each one.", [{math: R`\text{minors} = \begin{pmatrix} 1 & 2 & 2 \\ -2 & 1 & 1 \\ -2 & -4 & 1 \end{pmatrix}`, id: 'm2'}, {clear: 'figure'}, {draw: [...grid3([[1, 2, 2], [-2, 1, 1], [-2, -4, 1]]), {label: [1.5, 3.2], text: 'minors', anchor: 'c'}]}]),
      B("Step two. Apply the chessboard of signs: keep the plus places, and change the sign in the minus places. That gives the cofactors.", [{math: R`\text{cofactors} = \begin{pmatrix} 1 & -2 & 2 \\ 2 & 1 & -1 \\ -2 & 4 & 1 \end{pmatrix}`, id: 'c'}, {clear: 'figure'}, {draw: [...grid3([[1, -2, 2], [2, 1, -1], [-2, 4, 1]], chess), {label: [1.5, 3.2], text: 'cofactors: pink signs changed', anchor: 'c'}]}]),
      B("Now a bonus. The top row of A times the top row of cofactors gives the determinant. One times one, plus nought, plus two times two. Five.", [{math: R`\det A = 1(1) + 0(-2) + 2(2) = 5`, id: 'det'}, {draw: {rect: [[0, 2], 3, 1], color: 'yellow'}}], {t: R`$\det A = 1(1) + 0(-2) + 2(2) = 5$.`}),
      B("Step three. Transpose: swap rows and columns, so the first row becomes the first column. That's called the adjugate.", [{clear: 'all'}, {math: R`\operatorname{adj}A = \begin{pmatrix} 1 & 2 & -2 \\ -2 & 1 & 4 \\ 2 & -1 & 1 \end{pmatrix}`, id: 'adj'},
        {draw: [...grid3([[1, 2, -2], [-2, 1, 4], [2, -1, 1]]), {label: [1.5, 3.2], text: 'adjugate: rows become columns', anchor: 'c'}]}]),
      B("Step four. Divide by the determinant.", [{math: R`A^{-1} = \frac15\begin{pmatrix} 1 & 2 & -2 \\ -2 & 1 & 4 \\ 2 & -1 & 1 \end{pmatrix}`, id: 'inv'}, {box: 'inv'}, {draw: {label: [1.5, -0.3], text: R`then $\times\,\frac15$`, anchor: 'c', color: 'yellow'}}], {pause: 1.4}),
      B("So why does this work? Multiply A by its adjugate. A row of A times its own row of cofactors is just the determinant, expanded along that row.", [{clear: 'board'}, {title: 'Why it works'}, {math: R`(1, 0, 2) \cdot (1, -2, 2) = 5`, id: 'w1', note: 'its own cofactors'}]),
      B("But a row times a different row's cofactors gives zero. It's the determinant of a matrix with two equal rows, which squashes everything flat.", [{math: R`(1, 0, 2) \cdot (2, 1, -1) = 0`, id: 'w2', note: "another row's cofactors"}]),
      B("So A times the adjugate is five down the diagonal and zeros elsewhere. That's five times I. Divide by five, and you have the inverse.", [{math: R`A\,\operatorname{adj}A = (\det A)\,I`, id: 'w3'}, {box: 'w3'}], {t: R`$A \operatorname{adj}A = (\det A)I$, so $A^{-1} = \frac{1}{\det A}\operatorname{adj}A$.`, pause: 1.4}),
      B("Your turn. Take your time with this one. Pause the video, and find the inverse of two, one, one; nought, nought, minus one; one, one, minus one.", [{clear: 'all'}, {try: R`Pause the video and try: invert $\begin{pmatrix} 2 & 1 & 1 \\ 0 & 0 & -1 \\ 1 & 1 & -1 \end{pmatrix}$.`, seconds: 60}], {t: R`Your turn: invert $\begin{pmatrix} 2 & 1 & 1 \\ 0 & 0 & -1 \\ 1 & 1 & -1 \end{pmatrix}$.`}),
      B("The determinant is one. The cofactors are one, minus one, nought; two, minus three, minus one; minus one, two, nought. Transpose them, and that's the inverse: one, two, minus one; minus one, minus three, two; nought, minus one, nought.", [{answer: R`\begin{pmatrix} 1 & 2 & -1 \\ -1 & -3 & 2 \\ 0 & -1 & 0 \end{pmatrix}`}], {pause: 1.4}),
      B("The step people forget is the transpose. Dividing the cofactor matrix by the determinant gives the wrong answer, unless the matrix happens to be symmetric.", [{title: 'The common mistake'}, {math: R`A^{-1} = \frac{1}{\det A}(\text{cofactors})`, id: 'bad'}, {strike: 'bad'}, {math: R`A^{-1} = \frac{1}{\det A}(\text{cofactors})^{T}`, id: 'good'}]),
      B("So here's the takeaway. Minors, signs, transpose, divide. And you can always check by multiplying back to get I.", [{text: R`Minors $\to$ cofactors $\to$ transpose $\to \div \det A$. Check: $AA^{-1} = I$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The inverse of a product', k: [7], layout: 'split', figure: {view: [-0.3, 6.3, 0.4, 3.4], axes: false, grid: false}, beats: [
      B("Suppose you know the inverses of A and of B. What's the inverse of A B? Here's a clue from everyday life.", [{title: 'The inverse of a product'}, {math: R`(AB)^{-1} = \ ?`, id: 'q'}]),
      B("In the morning, you put on your socks, then your shoes. To undo that, you don't take your socks off first. The shoes come off first, then the socks.", [{list: ['On: socks, then shoes', 'Off: shoes, then socks']},
        {draw: [{point: [NX[0], 2], id: 'q0'}, {point: [NX[1], 2], id: 'q1'}, {point: [NX[2], 2], id: 'q2'}, fwd(0), fwd(1), back(1), back(0),
          {label: [1.7, 2.45], text: 'socks on', anchor: 'n', id: 'w1'}, {label: [4.3, 2.45], text: 'shoes on', anchor: 'n', id: 'w2'},
          {label: [4.3, 1.55], text: 'shoes off', anchor: 's', id: 'w3', color: 'yellow'}, {label: [1.7, 1.55], text: 'socks off', anchor: 's', id: 'w4', color: 'yellow'}]}]),
      B("Matrices work the same way. In A B x, the matrix B acts on x first, then A. To undo it, undo A first, then B. So the inverse of A B is B inverse, A inverse.", [{math: R`(AB)^{-1} = B^{-1}A^{-1}`, id: 'res'}, {box: 'res'}, ...['q0', 'q1', 'q2', 'w1', 'w2', 'w3', 'w4'].map((id) => ({fade: id})),
        {draw: [{label: [NX[0], 2], text: R`$\mathbf x$`, anchor: 'c'}, {label: [NX[1], 2], text: R`$B\mathbf x$`, anchor: 'c'}, {label: [NX[2], 2], text: R`$AB\mathbf x$`, anchor: 'c'},
          {label: [1.7, 2.45], text: '$B$', anchor: 'n'}, {label: [4.3, 2.45], text: '$A$', anchor: 'n'},
          {label: [4.3, 1.55], text: '$A^{-1}$', anchor: 's', color: 'yellow'}, {label: [1.7, 1.55], text: '$B^{-1}$', anchor: 's', color: 'yellow'}]}], {t: R`$(AB)^{-1} = B^{-1}A^{-1}$.`, pause: 1.4}),
      B("Let's prove it. Multiply A B by B inverse, A inverse. Matrix multiplication lets us regroup the brackets.", [{math: R`(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1}`, id: 'p1'}]),
      B("In the middle, B times B inverse is I. And A times I is A. So we're left with A times A inverse, which is I.", [{math: R`= AIA^{-1} = AA^{-1} = I`, id: 'p2'}, {box: 'p2'}], {pause: 1.2}),
      B("And notice what goes wrong the other way round. A B times A inverse, B inverse has B and A inverse sitting next to each other in the middle, and they don't cancel.", [{math: R`(AB)(A^{-1}B^{-1}) = A\,\underbrace{BA^{-1}}_{\text{no cancelling}}\,B^{-1}`, id: 'no'}]),
      B("Let's check with numbers. A is two, one, one, one, and B is one, two, nought, one. Both have determinant one, so their inverses are easy.", [{clear: 'board'}, {title: 'Example'}, {math: R`A^{-1} = \begin{pmatrix} 1 & -1 \\ -1 & 2 \end{pmatrix}, \quad B^{-1} = \begin{pmatrix} 1 & -2 \\ 0 & 1 \end{pmatrix}`, id: 'e0'}]),
      B("B inverse times A inverse: one plus two is three, minus one minus four is minus five, then minus one, and two.", [{math: R`B^{-1}A^{-1} = \begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}`, id: 'e1'}]),
      B("Now check directly. A B is two, five, one, three, with determinant six minus five, one. Its inverse is three, minus five, minus one, two. The same.", [{math: R`AB = \begin{pmatrix} 2 & 5 \\ 1 & 3 \end{pmatrix}, \ (AB)^{-1} = \begin{pmatrix} 3 & -5 \\ -1 & 2 \end{pmatrix}`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("The same care with order helps you solve matrix equations. If A X equals C, multiply both sides on the left by A inverse. X is A inverse C. If the A is on the right of X, multiply on the right instead.", [{clear: 'board'}, {math: R`AX = C \Rightarrow X = A^{-1}C, \qquad XA = C \Rightarrow X = CA^{-1}`, id: 'eq'}]),
      B("Your turn. A is three, one, five, two, and A B is four, one, seven, two. Pause the video, and find B.", [{try: R`Pause the video and try: $A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$, $AB = \begin{pmatrix} 4 & 1 \\ 7 & 2 \end{pmatrix}$. Find $B$.`, seconds: 35}], {t: R`Your turn: $A = \begin{pmatrix} 3 & 1 \\ 5 & 2 \end{pmatrix}$ and $AB = \begin{pmatrix} 4 & 1 \\ 7 & 2 \end{pmatrix}$. Find $B$.`}),
      B("A inverse is two, minus one, minus five, three. B is A inverse times A B, on the left. That gives one, nought, one, one. Check: A times that really is four, one, seven, two.", [{answer: R`B = A^{-1}(AB) = \begin{pmatrix} 1 & 0 \\ 1 & 1 \end{pmatrix}`}], {pause: 1.4}),
      B("Here's the classic slip: keeping the order. A inverse, B inverse is a different matrix. With our numbers, it's one, minus three, minus one, four, which is wrong.", [{title: 'The common mistake'}, {math: R`(AB)^{-1} = A^{-1}B^{-1}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Shoes before socks: the inverse of a product reverses the order.", [{text: R`$(AB)^{-1} = B^{-1}A^{-1}$: undo the last thing first.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Solving equations with an inverse', k: [8], layout: 'split', figure: {view: [-0.3, 6.3, 0.4, 3.4], axes: false, grid: false}, beats: [
      B("Here's where it all pays off. Three equations in three unknowns. Normally that's a page of elimination. With a matrix, it's one line.", [{title: 'Solving with the inverse'}, {math: R`\begin{aligned} x + 2z &= 7 \\ 2x + y &= 0 \\ y + z &= 1 \end{aligned}`, id: 'sys'}]),
      B("Write the coefficients in a matrix A, the unknowns in a column, and the right-hand sides in a column b. Multiply out A times the unknowns, and you get the left-hand sides back.", [{math: R`\begin{pmatrix} 1 & 0 & 2 \\ 2 & 1 & 0 \\ 0 & 1 & 1 \end{pmatrix}\begin{pmatrix} x \\ y \\ z \end{pmatrix} = \begin{pmatrix} 7 \\ 0 \\ 1 \end{pmatrix}`, id: 'ax'},
        {draw: [{label: [0.6, 2], text: R`$\mathbf x$`, anchor: 'c', id: 'nx'}, {label: [5.4, 2], text: R`$\mathbf b$`, anchor: 'c', id: 'nb'},
          {seg: [[1.2, 2.35], [4.8, 2.35]], arrow: true, color: 'blue'}, {label: [3, 2.45], text: '$A$', anchor: 'n'}]}]),
      B("So the whole system is A x equals b. If the determinant of A isn't zero, A has an inverse. Multiply both sides on the left by it.", [{math: R`A\mathbf x = \mathbf b \ \Rightarrow\ \mathbf x = A^{-1}\mathbf b`, id: 'res'}, {box: 'res'},
        {draw: [{seg: [[4.8, 1.65], [1.2, 1.65]], arrow: true, color: 'yellow'}, {label: [3, 1.55], text: '$A^{-1}$', anchor: 's', color: 'yellow'}]}], {t: R`$A\mathbf x = \mathbf b$, so $\mathbf x = A^{-1}\mathbf b$.`, pause: 1.4}),
      B("Why the left? Because A sits on the left of x. A inverse times A is I, and I times x is x.", [{math: R`A^{-1}A\mathbf x = I\mathbf x = \mathbf x`, id: 'why'}]),
      B("And here's a nice surprise. This A is the matrix we inverted two parts ago. So we already have its inverse.", [{clear: 'board'}, {math: R`A^{-1} = \frac15\begin{pmatrix} 1 & 2 & -2 \\ -2 & 1 & 4 \\ 2 & -1 & 1 \end{pmatrix}`, id: 'inv'}]),
      B("Multiply it by seven, nought, one. Top row: seven, plus nought, minus two, five. Middle: minus fourteen plus four, minus ten. Bottom: fourteen plus one, fifteen.", [{math: R`\frac15\begin{pmatrix} 7 + 0 - 2 \\ -14 + 0 + 4 \\ 14 - 0 + 1 \end{pmatrix} = \frac15\begin{pmatrix} 5 \\ -10 \\ 15 \end{pmatrix}`, id: 's1'}, {fade: 'nb'}, {draw: {label: [5.4, 2], text: R`$\begin{pmatrix} 7 \\ 0 \\ 1 \end{pmatrix}$`, anchor: 'c'}}]),
      B("Divide by five. So x is one, y is minus two, and z is three.", [{math: R`x = 1,\ y = -2,\ z = 3`, id: 's2'}, {box: 's2'}, {fade: 'nx'}, {draw: {label: [0.6, 2], text: R`$\begin{pmatrix} 1 \\ -2 \\ 3 \end{pmatrix}$`, anchor: 'c', color: 'green'}}], {pause: 1.2}),
      B("Always check in one of the equations. The first: one plus two times three is seven. Yes.", [{math: R`\text{Check: } 1 + 2(3) = 7\ \checkmark`, id: 'chk'}]),
      B("Your turn. You're told the inverse of two, one, one; nought, nought, minus one; one, one, minus one, from the last try. Pause the video, and use it to solve the three equations on the board.", [{clear: 'all'}, {math: R`\begin{aligned} 2x + y + z &= 5 \\ -z &= -1 \\ x + y - z &= 2 \end{aligned}`, id: 't'}, {try: R`Pause the video and try: solve using $A^{-1} = \begin{pmatrix} 1 & 2 & -1 \\ -1 & -3 & 2 \\ 0 & -1 & 0 \end{pmatrix}$.`, seconds: 40}]),
      B("Multiply the inverse by five, minus one, two. You get five minus two minus two, one. Then minus five plus three plus four, two. Then one. So x is one, y is two and z is one.", [{answer: R`$x = 1,\ y = 2,\ z = 1$`}], {pause: 1.4}),
      B("The mistake is writing b times A inverse. A column times a three by three isn't even conformable. The inverse has to go on the left.", [{title: 'The common mistake'}, {math: R`\mathbf x = \mathbf b A^{-1}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Write the system as A x equals b. If the determinant isn't zero, x is A inverse b.", [{text: R`$\det A \ne 0$: $\ \mathbf x = A^{-1}\mathbf b$, inverse on the left.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Three planes: one point, a sheaf or a prism', k: [9, 10], layout: 'split', figure: {view: [-3, 3, -2.6, 2.6], axes: false, grid: false, equal: true}, beats: [
      B("What if the determinant is zero? Then there's no inverse. But that doesn't always mean no solution. To see why, we need to picture the equations.", [{title: 'Three planes'}, {math: R`\det A = 0:\ \text{no } A^{-1} \text{, but solutions?}`, id: 'q'}]),
      B("Each equation in x, y and z is a plane in space. So solving three of them means finding the points on all three planes at once.", [{math: R`ax + by + cz = d:\ \text{a plane}`, id: 'plm'}, {draw: {poly: [[-2.6, -1.1], [0.6, -1.1], [2.2, 0.7], [-1, 0.7]], fill: true, color: 'blue', id: 'pl'}}]),
      B("If the determinant isn't zero, the three planes meet at exactly one point, like the floor and two walls in the corner of a room. That's the unique solution.", [{text: R`$\det A \ne 0$: one point.`, tone: 'good'}, {fade: 'pl'},
        {draw: [{poly: [[0, 0, 0], [3, 0, 0], [3, 2.4, 0], [0, 2.4, 0]].map(P3), fill: true, color: 'blue'}, {poly: [[0, 0, 0], [0, 2.4, 0], [0, 2.4, 2.4], [0, 0, 2.4]].map(P3), fill: true, color: 'yellow'},
          {poly: [[0, 2.4, 0], [3, 2.4, 0], [3, 2.4, 2.4], [0, 2.4, 2.4]].map(P3), fill: true, color: 'pink'}, {point: P3([0, 2.4, 0]), color: 'green'}, {label: P3([0, 2.4, 0]), text: 'one point', anchor: 'ne', color: 'green'}]}]),
      B("If the determinant is zero, the planes all run along a common direction. So let's look straight along it. Each plane then looks like a line.", [{clear: 'figure'}, {draw: [{line: [[0, 0], [2, 1]], color: 'blue', id: 'l1'}, {line: [[0, 0], [1, -1.4]], color: 'yellow', id: 'l2'}]}]),
      B("Now the third plane. If it passes through the same line as the other two, all three planes share a whole line, like the pages of a book along its spine. That's a sheaf, with infinitely many solutions.", [{draw: {line: [[0, 0], [-0.4, 2]], color: 'pink', id: 'l3'}}, {draw: {point: [0, 0], id: 'o', label: 'sheaf'}}]),
      B("But slide the third plane across, and watch. Each pair still meets in a line, but there's nowhere all three meet. They form a triangular prism. No solution at all.", [{fade: 'o'}, {animate: {id: 'l3', to: {line: [[1.6, 0], [1.2, 2]]}, dur: 2}}]),
      B("And one more case: two of the planes might be parallel. Then they never meet, so again there's no solution.", [{math: R`\text{two planes parallel} \ \Rightarrow\ \text{no solution}`, id: 'par'}, {fade: 'l1'}, {fade: 'l2'}, {fade: 'l3'},
        {draw: [{line: [[0, 1], [2, 2]], color: 'blue'}, {line: [[0, -1], [2, 0]], color: 'blue'}, {line: [[0.4, 0], [1.4, -1.4]], color: 'yellow'}]}]),
      B("So with determinant zero, how do we tell a sheaf from a prism? Eliminate a variable. If the equations you get agree, they're consistent: a sheaf. If they contradict each other, they're inconsistent: a prism, or parallel planes.", [{math: R`\det A = 0: \text{ consistent} \to \text{sheaf}; \text{ inconsistent} \to \text{prism or parallel}`, id: 'res'}, {box: 'res'}], {pause: 1.4}),
      B("Let's try one. Show that these planes don't meet at a single point, and describe them for each value of k.", [{clear: 'all'}, {title: 'Example'}, {math: R`\begin{aligned} x + 2y - z &= 1 \\ 2x + y + z &= 4 \\ 3x + 3y &= k \end{aligned}`, id: 'e0'}]),
      B("First, the determinant. One times nought minus three, minus two times nought minus three, plus minus one times six minus three. That's minus three, plus six, minus three. Zero. So there's no single point.", [{math: R`1(0 - 3) - 2(0 - 3) - 1(6 - 3) = 0`, id: 'e1'}], {t: R`$\det = 1(0 - 3) - 2(0 - 3) - 1(6 - 3) = 0$.`}),
      B("Now eliminate z. Add the first two equations: three x plus three y equals five.", [{math: R`(1) + (2):\ 3x + 3y = 5`, id: 'e2'}]),
      B("Compare with the third equation, three x plus three y equals k. If k is five, they agree. The system is consistent, and the planes form a sheaf.", [{math: R`k = 5: \text{ consistent, a sheaf}`, id: 'e3'},
        {draw: [{line: [[0, 0], [2, 1]], color: 'blue'}, {line: [[0, 0], [1, -1.4]], color: 'yellow'}, {line: [[0, 0], [-0.4, 2]], color: 'pink', id: 'm3'}, {label: [-2.9, -2], text: '$k = 5$: a sheaf', anchor: 'e', id: 'k5'}]}]),
      B("If k isn't five, they contradict. No two of the normals are parallel, so no two planes are parallel. So the planes form a triangular prism.", [{math: R`k \ne 5: \text{ inconsistent, a prism}`, id: 'e4'}, {box: 'e4'}, {fade: 'k5'}, {animate: {id: 'm3', to: {line: [[1.6, 0], [1.2, 2]]}, dur: 2}},
        {draw: {label: [-2.9, -2], text: R`$k \ne 5$: a prism`, anchor: 'e'}}], {pause: 1.4}),
      B("Your turn. Pause the video. For the planes on the board, show the determinant is zero, find the value of k that gives a sheaf, and describe what happens otherwise.", [{clear: 'all'}, {math: R`\begin{aligned} x - y + 2z &= 3 \\ 2x + y - z &= 1 \\ x + 2y - 3z &= k \end{aligned}`, id: 't'}, {try: 'Pause the video and try: when is it a sheaf?', seconds: 50}]),
      B("The determinant is zero, because the second row minus the first gives the third. Doing that to the right-hand sides, one minus three is minus two. So k equals minus two gives a sheaf. Any other k gives a prism.", [{answer: R`k = -2: \text{ sheaf};\ k \ne -2: \text{ prism}`}], {pause: 1.4}),
      B("The mistake is thinking determinant zero means no solution. It means no unique solution. It could be none, or infinitely many.", [{title: 'The common mistake'}, {math: R`\det A = 0 \Rightarrow \text{no solutions}`, id: 'bad'}, {strike: 'bad'}, {math: R`\det A = 0 \Rightarrow \text{no unique solution}`, id: 'good'}]),
      B("So here's the takeaway. Determinant not zero: one point. Determinant zero: eliminate, and check consistency. Consistent means a sheaf. Inconsistent means a prism, or parallel planes.", [{text: R`$\det \ne 0$: a point. $\det = 0$: consistent $\to$ sheaf; inconsistent $\to$ prism or parallel planes.`, id: 'take'}, {box: 'take'}], {pause: 1.4}),
      B("One last thing. If you're looking for eigenvalues and eigenvectors, they aren't in this lesson. You'll find them in Further Pure 2, in the lesson on matrix algebra.", [{math: R`\text{eigenvalues, eigenvectors} \ \to\ \text{Further Pure 2: Matrix algebra}`, id: 'eig'}], {pause: 1})
    ]}
  ]};
})();
