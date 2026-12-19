/* Elements lecture: Linear transformations (Pearson Edexcel 9FM0, Core Pure 1 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-lintrans",
 "viz": [
  "grid",
  {
   "M": [
    [
     0,
     -1
    ],
    [
     1,
     0
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "grid",
   {
    "M": [
     [
      2,
      1
     ],
     [
      0,
      1
     ]
    ]
   }
  ],
  "1": [
   "grid",
   {
    "M": [
     [
      0,
      1
     ],
     [
      1,
      0
     ]
    ]
   }
  ],
  "3": [
   "grid",
   {
    "M": [
     [
      2,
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
   "grid",
   {
    "M": [
     [
      1,
      1
     ],
     [
      0,
      -1.5
     ]
    ]
   }
  ],
  "6": [
   "solid",
   {
    "kind": "cuboid"
   }
  ],
  "7": [
   "grid",
   {
    "M": [
     [
      1,
      0.8
     ],
     [
      0,
      1
     ]
    ]
   }
  ],
  "8": [
   "grid",
   {
    "M": [
     [
      2,
      1
     ],
     [
      1,
      2
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to see every matrix as a movement of the plane. And by the end, you'll be able to write down the matrix for a reflection, rotation, stretch or enlargement in seconds, and find the lines a transformation leaves in place. Have a look at this grid. When a matrix acts on it, the gridlines stay straight and evenly spaced, and the origin doesn't move. That's what makes a transformation linear. So everything about it is decided by where just two arrows end up.",
 "ideas": [
  "So how do you find the matrix for a transformation? Well, follow the unit vectors. The image of i, the arrow one unit along, is the first column. The image of j, the arrow one unit up, is the second column. In three dimensions, the image of k is the third column. That's it: draw where those arrows go, and read off the matrix.",
  "Let's use that on reflections. Reflect in the x axis, and i stays put while j flips to minus j. So the matrix is one, nought, nought, minus one. Reflect in the line y equals x, and i and j swap places, giving nought, one, one, nought. For y equals minus x, they swap and change sign as well. You don't need to memorise these; just follow i and j.",
  "What about a rotation? Turn i anticlockwise by theta, and it lands at cos theta, sine theta. That's the first column. Turn j by the same angle, and it lands at minus sine theta, cos theta. So the matrix has cos theta, minus sine theta on top, and sine theta, cos theta below. Watch the direction: a clockwise turn means using minus theta.",
  "Enlargements and stretches are even simpler. An enlargement about the origin, scale factor k, multiplies everything by k, so it's k times the identity. A stretch parallel to the x axis only scales the x coordinate, so the matrix is a, nought, nought, one. A stretch parallel to the y axis scales y instead. And a negative k is still an enlargement; it just sends points through the origin to the other side.",
  "So what does the determinant mean here? It's the area scale factor. Have a look at the yellow square: its area gets multiplied by the determinant. A determinant of three triples every area. And if the determinant is negative, the shape has also been flipped over, so its orientation is reversed. Take the size of the determinant for the area, and its sign for the flip.",
  "Now, combining transformations. If you apply N first and then M, the single matrix is M times N. That feels backwards at first. But the vector sits on the right, so N touches it first: M times N times x is M acting on N x. So read a product from right to left.",
  "In three dimensions, the exam keeps it simple. Reflections are in one of the planes x equals nought, y equals nought or z equals nought, and each one just changes the sign of one coordinate. Rotations are about one of the axes, and that axis's coordinate stays the same. So a rotation about the z axis is the two by two rotation, with a one added in the corner. Careful with the y axis: there the minus sign moves to the bottom left. And a three by three determinant is the volume scale factor.",
  "Which points don't move at all? An invariant point satisfies M times x equals x. Write that out as two equations and solve them. Often you get a whole line of invariant points, because both equations turn out to be the same. And here's a difference worth knowing: an invariant line maps onto itself, but its points can slide along it.",
  "So how do you find invariant lines? Take a general point on y equals m x plus c, that's x, m x plus c. Apply the matrix to get its image. For the line to be invariant, the image must lie on the same line, for every x. So compare the coefficients of x and the constants, and solve for m and c. Lines through the origin are the ones with c equal to zero."
 ],
 "trap": "In M N, the transformation N happens first. Read a product of matrices from right to left.",
 "examples": [
  {
   "q": "Find the matrix for a rotation of $90^\\circ$ anticlockwise about the origin, and the image of $(3, 1)$.",
   "steps": [
    "\\begin{pmatrix} \\cos 90^\\circ & -\\sin 90^\\circ \\\\ \\sin 90^\\circ & \\cos 90^\\circ \\end{pmatrix} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}",
    "\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix}"
   ],
   "a": "(-1, 3)"
  },
  {
   "q": "$S$ is a reflection in $y = x$ and $R$ is a rotation of $90^\\circ$ anticlockwise about $O$. Find the matrix for $S$ followed by $R$, and describe it as a single transformation.",
   "steps": [
    "S \\text{ first, so the matrix is } RS",
    "\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix} = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}",
    "\\text{A reflection in the } y\\text{-axis}"
   ],
   "a": "\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}",
   "say": [
    "S happens first, so it goes on the right: the matrix is R times S.",
    "Multiply rows by columns: minus one, nought, nought, one.",
    "That sends i to minus i and keeps j, so it's a reflection in the y axis."
   ]
  },
  {
   "q": "Find the image of $(2, 1, 3)$ under a rotation of $90^\\circ$ about the $z$-axis, anticlockwise when viewed from above.",
   "steps": [
    "\\begin{pmatrix} \\cos 90^\\circ & -\\sin 90^\\circ & 0 \\\\ \\sin 90^\\circ & \\cos 90^\\circ & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} = \\begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}",
    "\\begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 2 \\\\ 3 \\end{pmatrix}"
   ],
   "a": "(-1, 2, 3)",
   "say": [
    "Put ninety degrees into the rotation about the z axis. The z coordinate is left alone.",
    "Multiply: the point goes to minus one, two, three. Its height hasn't changed."
   ]
  },
  {
   "q": "Find the line of invariant points of $\\begin{pmatrix} 3 & -2 \\\\ 1 & 0 \\end{pmatrix}$.",
   "steps": [
    "3x - 2y = x \\text{ and } x = y",
    "\\text{Both give } y = x",
    "\\text{Every point on } y = x \\text{ is invariant}"
   ],
   "a": "y = x"
  },
  {
   "q": "Find the invariant lines of the transformation with matrix $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$.",
   "steps": [
    "\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}\\begin{pmatrix} x \\\\ mx + c \\end{pmatrix} = \\begin{pmatrix} (2 + m)x + c \\\\ (1 + 2m)x + 2c \\end{pmatrix}",
    "(1 + 2m)x + 2c = m\\left[(2 + m)x + c\\right] + c",
    "x: \\ 1 + 2m = 2m + m^2 \\Rightarrow m = \\pm 1",
    "\\text{constants: } 2c = mc + c \\Rightarrow c(1 - m) = 0",
    "m = 1: \\text{ any } c;\\quad m = -1: \\ c = 0"
   ],
   "a": "y = x + c \\text{ for every } c, \\text{ and } y = -x",
   "say": [
    "Map a general point on y equals m x plus c.",
    "The image must lie on the same line, so its y coordinate is m times its x coordinate, plus c.",
    "Compare the x terms: m squared is one, so m is one or minus one.",
    "Compare the constants: c times one minus m is zero.",
    "So when m is one, any c works, and when m is minus one, c must be zero."
   ]
  },
  {
   "q": "A triangle of area $5$ is transformed by $\\begin{pmatrix} 3 & 1 \\\\ -2 & 4 \\end{pmatrix}$. Find the area of the image.",
   "steps": [
    "\\det = 12 + 2 = 14",
    "\\text{area} = 14 \\times 5 = 70"
   ],
   "a": "70"
  }
 ]
});

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  const map = (M, p) => [M[0][0] * p[0] + M[0][1] * p[1], M[1][0] * p[0] + M[1][1] * p[1]];
  /* grid lines from -1 to 2 as segments, and actions that push them through a matrix */
  const grid = [], pushes = M => grid.map(g => ({animate: {id: g.id, to: {seg: g.seg.map(p => map(M, p))}, dur: 2}, at: 0}));
  for (let a = -1; a <= 2; a++) {
    grid.push({seg: [[a, -1], [a, 2]], color: 'muted', id: 'gv' + a});
    grid.push({seg: [[-1, a], [2, a]], color: 'muted', id: 'gh' + a});
  }
  const F = [[0.4, 0.3], [0.4, 2.3], [1.6, 2.3], [1.6, 1.9], [0.8, 1.9], [0.8, 1.5], [1.4, 1.5], [1.4, 1.1], [0.8, 1.1], [0.8, 0.3]];
  const swap = F.map(([x, y]) => [y, x]), flipX = F.map(([x, y]) => [x, -y]);
  const c50 = Math.cos(50 * Math.PI / 180), s50 = Math.sin(50 * Math.PI / 180);
  const SQ = [[0, 0], [1, 0], [1, 1], [0, 1]];
  const flipY = F.map(([x, y]) => [-x, y]), negSwap = F.map(([x, y]) => [-y, -x]);
  /* a simple oblique picture of 3D: x towards the viewer, y to the right, z up */
  const P3 = ([x, y, z]) => [y - 0.5 * x, z - 0.35 * x];
  const axes3 = [{seg: [[0, 0], P3([3.6, 0, 0])], arrow: true, color: 'muted'}, {seg: [[0, 0], P3([0, 3.4, 0])], arrow: true, color: 'muted'}, {seg: [[0, 0], P3([0, 0, 3.1])], arrow: true, color: 'muted'},
    {label: P3([3.6, 0, 0]), text: '$x$', anchor: 'sw', color: 'muted'}, {label: P3([0, 3.4, 0]), text: '$y$', anchor: 'se', color: 'muted'}, {label: P3([0, 0, 3.1]), text: '$z$', anchor: 'e', color: 'muted'}];
  EL.lec.specs['fm-lintrans'].video = {asks: 2, scenes: [
    {part: 'The columns are the images of i and j', k: [0], layout: 'split', figure: {view: [-4.5, 8, -2.5, 4.5], axes: true, grid: false, equal: true}, beats: [
      B("So today, we're going to see every matrix as a movement of the plane. And by the end, you'll be able to write down the matrix for a reflection, rotation, stretch or enlargement in seconds, combine them, and find the points and lines a transformation leaves in place.", [{title: 'Matrices move the plane'}, {math: R`\begin{pmatrix} a & b \\ c & d \end{pmatrix}`, note: 'four numbers'}]),
      B("Here's the big question. A matrix acts on every single point of the plane. So how can just four numbers say where infinitely many points go?", [{draw: grid}]),
      B("Here are the two unit vectors. i is one along, and j is one up.", [{draw: [{vector: [[0, 0], [1, 0]], color: 'yellow', id: 'i', label: R`$\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [0, 1]], color: 'pink', id: 'j', label: R`$\mathbf j$`, labelAt: 0.9}]}]),
      B("Now watch the matrix two, minus one, one, one act on the whole grid. The lines stay straight, they stay evenly spaced, and the origin stays put. That's what makes a transformation linear.", [...pushes([[2, -1], [1, 1]]), {animate: {id: 'i', to: {vector: [[0, 0], [2, 1]]}, dur: 2}, at: 0}, {animate: {id: 'j', to: {vector: [[0, 0], [-1, 1]]}, dur: 2}, at: 0}, {math: R`\begin{pmatrix} 2 & -1 \\ 1 & 1 \end{pmatrix}`, id: 'M'}]),
      B("Look where i landed: at two, one. That's the first column. And j landed at minus one, one. That's the second column.", [{highlight: 'M'}]),
      B("So here's the rule. The first column of the matrix is the image of i, and the second is the image of j. In three dimensions, the third column is the image of k.", [{math: R`M = \Big(\, M\mathbf i \;\Big|\; M\mathbf j \,\Big)`, id: 'res'}, {box: 'res'}], {t: R`The columns of $M$ are the images of $\mathbf i$ and $\mathbf j$ (and $\mathbf k$).`, pause: 1.4}),
      B("Why does that decide everything? Because any point x, y is x lots of i plus y lots of j. A linear map keeps that recipe. So the image is x lots of the new i, plus y lots of the new j.", [{math: R`M\begin{pmatrix} x \\ y \end{pmatrix} = x\,M\mathbf i + y\,M\mathbf j`, id: 'why'}], {t: R`$M\binom xy = x\,M\mathbf i + y\,M\mathbf j$.`}),
      B("Let's use it. A transformation sends i to three, one, and j to minus one, two. Find its matrix, and the image of the point two, minus one.", [{clear: 'all'}, {title: 'Example'}, {text: R`$\mathbf i \to \binom31$, $\ \mathbf j \to \binom{-1}2$. Image of $(2, -1)$?`, id: 'q'},
        {draw: [{vector: [[0, 0], [3, 1]], color: 'yellow', label: R`$M\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [-1, 2]], color: 'pink', label: R`$M\mathbf j$`, labelAt: 0.9}, {point: [2, -1], color: 'muted', label: '$(2, -1)$', anchor: 's'}]}]),
      B("Just write the images as columns.", [{math: R`M = \begin{pmatrix} 3 & -1 \\ 1 & 2 \end{pmatrix}`, id: 'e1'}, {highlight: 'e1'}]),
      B("Then multiply. Six plus one is seven, and two minus two is nought. So the image is seven, nought.", [{math: R`M\begin{pmatrix} 2 \\ -1 \end{pmatrix} = \begin{pmatrix} 6 + 1 \\ 2 - 2 \end{pmatrix} = \begin{pmatrix} 7 \\ 0 \end{pmatrix}`, id: 'e2'}, {box: 'e2'},
        {draw: [{vector: [[0, 0], [6, 2]], color: 'yellow', dashed: true, label: R`$2M\mathbf i$`, labelAt: 0.75}, {vector: [[6, 2], [7, 0]], color: 'pink', dashed: true, label: R`$-M\mathbf j$`, labelAt: 0.5}, {point: [7, 0], color: 'green', label: '$(7, 0)$', anchor: 's'}]}], {pause: 1.2}),
      B("Your turn. A transformation sends i to nought, two, and j to minus one, nought. Pause the video. Write its matrix, and find the image of three, one.", [{clear: 'figure'}, {try: R`Pause the video and try: $\mathbf i \to \binom02$, $\mathbf j \to \binom{-1}0$. Find $M$ and the image of $(3, 1)$.`, seconds: 25}], {t: R`Your turn: $\mathbf i \to \binom02$, $\mathbf j \to \binom{-1}0$. Find $M$ and the image of $(3, 1)$.`}),
      B("The matrix is nought, minus one, two, nought. And the image is nought minus one, six plus nought: minus one, six.", [{answer: R`\begin{pmatrix} 0 & -1 \\ 2 & 0 \end{pmatrix},\ (-1, 6)`}, {draw: [{vector: [[0, 0], [0, 2]], color: 'yellow', label: R`$M\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [-1, 0]], color: 'pink', label: R`$M\mathbf j$`, labelAt: 0.9}]}], {pause: 1.4}),
      B("The mistake is writing the images as rows instead of columns. That gives a different matrix, and a different transformation.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} 3 & 1 \\ -1 & 2 \end{pmatrix}`, id: 'bad', note: 'images as rows'}, {strike: 'bad'}]),
      B("So here's the takeaway. To find any matrix, ask where i and j go, and stand those images up as columns.", [{text: R`Columns = images of $\mathbf i$, $\mathbf j$ (and $\mathbf k$).`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Reflections', k: [1], layout: 'split', figure: {view: [-3.6, 3.6, -3.2, 3.2], axes: true, grid: true, equal: true}, beats: [
      B("Now let's use that idea to build matrices, starting with reflections. You don't need to memorise any of them. You only need to follow i and j.", [{title: 'Reflections'}, {draw: [{vector: [[0, 0], [1, 0]], color: 'yellow', label: R`$\mathbf i$`, labelAt: 0.9, id: 'ri'}, {vector: [[0, 0], [0, 1]], color: 'pink', label: R`$\mathbf j$`, labelAt: 0.9, id: 'rj'}]}]),
      B("Here's an F shape. We'll reflect it in the line y equals x.", [{draw: [{line: [[0, 0], [1, 1]], dashed: true, color: 'yellow'}, {label: [2.4, 2.75], text: R`$y = x$`, anchor: 'w', color: 'yellow'}, {poly: F, color: 'muted', id: 'f0'}, {poly: F, fill: true, color: 'blue', id: 'f'}]}]),
      B("Watch it flip over the mirror line. Every point x, y lands at y, x.", [{animate: {id: 'f', to: {poly: swap}, dur: 2}}]),
      B("So where do i and j go? i, the point one, nought, lands on nought, one. And j lands on one, nought. They swap.", [{math: R`\mathbf i \to \begin{pmatrix} 0 \\ 1 \end{pmatrix}, \quad \mathbf j \to \begin{pmatrix} 1 \\ 0 \end{pmatrix}`, id: 'ij'}, {animate: {id: 'ri', to: {vector: [[0, 0], [0, 1]]}, dur: 1.6}}, {animate: {id: 'rj', to: {vector: [[0, 0], [1, 0]]}, dur: 1.6}, at: 0}]),
      B("Stand them up as columns, and that's the matrix: nought, one, one, nought.", [{math: R`\text{reflection in } y = x: \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}`, id: 'yx'}, {box: 'yx'}], {pause: 1.2}),
      B("The axes are even easier. Reflect in the x axis, and i stays put while j flips to minus j. Reflect in the y axis, and i flips instead.", [{clear: 'all'}, {math: R`x\text{-axis}: \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}, \qquad y\text{-axis}: \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}`, id: 'ax'},
        {draw: [{poly: F, fill: true, color: 'blue'}, {poly: flipX, fill: true, color: 'green'}, {label: [1.0, -2.4], text: R`in $x$-axis`, anchor: 's', color: 'green'}, {poly: flipY, fill: true, color: 'pink'}, {label: [-1.0, 2.4], text: R`in $y$-axis`, anchor: 'n', color: 'pink'}]}]),
      B("And for y equals minus x? i lands on nought, minus one, and j lands on minus one, nought. They swap and change sign.", [{math: R`y = -x: \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}`, id: 'ymx'}, {box: 'ymx'},
        {clear: 'figure'}, {draw: [{line: [[0, 0], [1, -1]], dashed: true, color: 'yellow'}, {label: [-2.4, 2.75], text: R`$y = -x$`, anchor: 'e', color: 'yellow'}, {poly: F, color: 'muted'}, {poly: negSwap, fill: true, color: 'blue', id: 'fm'}]}], {pause: 1.2}),
      B("Here's a nice check. Reflect twice in the same mirror, and you're back where you started. So each of these matrices, squared, gives the identity.", [{math: R`M^2 = I`, note: 'a reflection undoes itself'}, {animate: {id: 'fm', to: {poly: F}, dur: 2}}]),
      B("Let's use one. Find the image of the point three, minus two, after a reflection in the y axis.", [{clear: 'all'}, {draw: [{line: [[0, 0], [0, 1]], color: 'yellow'}, {point: [3, -2], color: 'blue', label: '$(3, -2)$', anchor: 'n'}, {seg: [[3, -2], [-3, -2]], arrow: true, dashed: true, color: 'muted'}, {point: [-3, -2], color: 'green', label: '$(-3, -2)$', anchor: 'n'}]}, {title: 'Example'}, {math: R`\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 3 \\ -2 \end{pmatrix} = \begin{pmatrix} -3 \\ -2 \end{pmatrix}`, id: 'e1'}, {box: 'e1'}], {t: R`Reflection in the $y$-axis: $(3, -2) \to (-3, -2)$.`, pause: 1.2}),
      B("That makes sense: the mirror is the y axis, so the x coordinate changes sign, and y stays the same.", [{highlight: 'e1'}, {draw: [{label: [1.6, -2.8], text: R`$x \to -x$, $\ y$ stays`, anchor: 'c', color: 'green'}]}]),
      B("Now let's check the claim that a reflection undoes itself. Square the matrix for y equals x.", [{clear: 'figure'}, {draw: [{line: [[0, 0], [1, 1]], dashed: true, color: 'yellow'}, {label: [2.4, 2.75], text: R`$y = x$`, anchor: 'w', color: 'yellow'}, {poly: F, color: 'muted'}, {poly: F, fill: true, color: 'blue', id: 'f2'}]}, {math: R`\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}^2 = \begin{pmatrix} 0 + 1 & 0 + 0 \\ 0 + 0 & 1 + 0 \end{pmatrix} = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}`, id: 'e2'}]),
      B("Rows by columns: nought times nought plus one times one is one, and so on. We get the identity. Flip twice, and you're back where you began.", [{box: 'e2'}, {animate: {id: 'f2', to: {poly: swap}, dur: 1.6}}, {animate: {id: 'f2', to: {poly: F}, dur: 1.6}, at: 2.2}], {pause: 1.2}),
      B("And the determinant of a reflection? For y equals x, it's nought minus one, minus one. The area stays the same, but the minus sign says the shape is flipped over. Every reflection has determinant minus one.", [{math: R`\det\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = -1`, id: 'e3'}], {t: R`$\det\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix} = -1$: same area, flipped over.`}),
      B("Your turn. Pause the video. Write down the matrix for a reflection in y equals minus x, and find the image of two, five.", [{clear: 'figure'}, {try: R`Pause the video and try: the reflection in $y = -x$, and the image of $(2, 5)$.`, seconds: 25}], {t: R`Your turn: the matrix for a reflection in $y = -x$, and the image of $(2, 5)$.`}),
      B("The matrix is nought, minus one, minus one, nought. And the image is minus five, minus two.", [{answer: R`\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix},\ (-5, -2)`}], {pause: 1.4}),
      B("The mistake is mixing up the axes. A reflection in the x axis changes the sign of y, not x. The points on the mirror don't move, and those are the points with y equal to nought.", [{title: 'The common mistake'}, {math: R`x\text{-axis}: \begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}`, id: 'bad'}, {strike: 'bad'}, {math: R`x\text{-axis}: \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`},
        {draw: [{line: [[0, 0], [1, 0]], color: 'yellow'}, {poly: F, fill: true, color: 'blue'}, {poly: flipX, fill: true, color: 'green'}, {label: [2.5, -1.8], text: R`$y \to -y$`, color: 'green'}]}]),
      B("So here's the takeaway. For any reflection, find the images of i and j, and the points on the mirror stay put.", [{text: R`Follow $\mathbf i$ and $\mathbf j$; points on the mirror stay put.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Rotations', k: [2], layout: 'split', figure: {view: [-2.2, 2.2, -1.2, 2.1], axes: true, grid: false, equal: true}, beats: [
      B("Rotations next. This one has cos and sine in it, and people often try to memorise it. But you can build it from scratch in ten seconds.", [{title: 'Rotations'}, {math: R`\begin{pmatrix} \cos\theta & ? \\ ? & \cos\theta \end{pmatrix}`}]),
      B("Here's a circle of radius one, with i and j.", [{draw: [{circle: [[0, 0], 1], color: 'muted'}, {vector: [[0, 0], [1, 0]], color: 'yellow', id: 'i', label: R`$\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [0, 1]], color: 'pink', id: 'j', label: R`$\mathbf j$`, labelAt: 0.9}]}]),
      B("Turn everything anticlockwise by an angle theta. Watch i and j swing round together, staying at right angles.", [{animate: {id: 'i', to: {vector: [[0, 0], [c50, s50]]}, dur: 2}}, {animate: {id: 'j', to: {vector: [[0, 0], [-s50, c50]]}, dur: 2}, at: 0}]),
      B("Where does i land? It's on the unit circle at angle theta, so it's at cos theta, sine theta. That's the first column.", [{draw: [{seg: [[c50, 0], [c50, s50]], dashed: true, color: 'yellow', id: 'di'}, {angle: [[1, 0], [0, 0], [c50, s50]], label: R`$\theta$`, id: 'ang'}]}, {math: R`\mathbf i \to \begin{pmatrix} \cos\theta \\ \sin\theta \end{pmatrix}`, id: 'ci'}]),
      B("And j? It started at ninety degrees, so it's now at ninety plus theta. That's minus sine theta along, and cos theta up.", [{draw: {seg: [[-s50, 0], [-s50, c50]], dashed: true, color: 'pink', id: 'dj'}}, {math: R`\mathbf j \to \begin{pmatrix} -\sin\theta \\ \cos\theta \end{pmatrix}`, id: 'cj'}]),
      B("So the rotation matrix is cos theta, minus sine theta, on top, and sine theta, cos theta, underneath.", [{math: R`\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}`, id: 'res'}, {box: 'res'}], {t: R`Anticlockwise by $\theta$: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.`, pause: 1.4}),
      B("For a clockwise turn, use minus theta. Cos doesn't change, but both sines change sign.", [{math: R`\text{clockwise: } \begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix}`, note: 'use minus theta'}, {fade: 'di'}, {fade: 'dj'}, {fade: 'ang'},
        {animate: {id: 'i', to: {vector: [[0, 0], [c50, -s50]]}, dur: 2}}, {animate: {id: 'j', to: {vector: [[0, 0], [s50, c50]]}, dur: 2}, at: 0.35}]),
      B("Let's use it. Find the matrix for a rotation of sixty degrees anticlockwise about the origin, and the image of two, nought.", [{clear: 'all'}, {draw: [{arc: [[0, 0], 2, -15, 100], color: 'muted'}, {point: [2, 0], color: 'muted', label: '$(2, 0)$', anchor: 's'}, {vector: [[0, 0], [2, 0]], color: 'blue', id: 'v2'}]}, {title: 'Example'}, {math: R`\begin{pmatrix} \cos 60^\circ & -\sin 60^\circ \\ \sin 60^\circ & \cos 60^\circ \end{pmatrix} = \begin{pmatrix} \frac12 & -\frac{\sqrt3}2 \\ \frac{\sqrt3}2 & \frac12 \end{pmatrix}`, id: 'e1'}]),
      B("Cos sixty is a half, and sine sixty is root three over two. Exact values, please, not decimals.", [{highlight: 'e1'}, {draw: [{seg: [[0.5, 0], [0.5, 0.866]], dashed: true, color: 'yellow'}, {seg: [[0, 0], [0.5, 0.866]], color: 'yellow'}, {label: [0.5, -0.05], text: R`$\tfrac12$`, anchor: 's', color: 'yellow'}, {label: [0.55, 0.45], text: R`$\tfrac{\sqrt3}{2}$`, anchor: 'e', color: 'yellow'}]}]),
      B("Now multiply by two, nought. Only the first column matters, doubled. So the image is one, root three.", [{animate: {id: 'v2', to: {vector: [[0, 0], [1, 1.732]]}, dur: 1.8}}, {draw: [{angle: [[2, 0], [0, 0], [1, 1.732]]}, {point: [1, 1.732], color: 'green', label: R`$(1, \sqrt3)$`, anchor: 'e'}], at: 2}, {math: R`\begin{pmatrix} \frac12 & -\frac{\sqrt3}2 \\ \frac{\sqrt3}2 & \frac12 \end{pmatrix}\begin{pmatrix} 2 \\ 0 \end{pmatrix} = \begin{pmatrix} 1 \\ \sqrt3 \end{pmatrix}`, id: 'e2'}, {box: 'e2'}], {t: R`The image of $(2, 0)$ is $(1, \sqrt3)$.`, pause: 1.2}),
      B("Now the other way round. Which transformation is root three over two, a half, minus a half, root three over two?", [{clear: 'all'}, {draw: [{circle: [[0, 0], 1], color: 'muted'}, {vector: [[0, 0], [0.866, -0.5]], color: 'yellow', label: R`$M\mathbf i$`, labelAt: 0.95}, {vector: [[0, 0], [0.5, 0.866]], color: 'pink', label: R`$M\mathbf j$`, labelAt: 0.95}]}, {title: 'Example 2'}, {math: R`\begin{pmatrix} \frac{\sqrt3}2 & \frac12 \\ -\frac12 & \frac{\sqrt3}2 \end{pmatrix}`, id: 'f1'}]),
      B("Match it with the pattern. The first column is cos theta, sine theta. So cos theta is root three over two, and sine theta is minus a half.", [{math: R`\cos\theta = \tfrac{\sqrt3}2, \quad \sin\theta = -\tfrac12`, id: 'f2'}, {draw: [{seg: [[0.866, 0], [0.866, -0.5]], dashed: true, color: 'yellow'}, {label: [0.9, -0.3], text: R`$-\tfrac12$`, anchor: 'e', color: 'yellow'}]}]),
      B("Cos is positive and sine is negative, so theta is in the fourth quadrant. Theta is minus thirty degrees: a rotation of thirty degrees clockwise about the origin.", [{math: R`\theta = -30^\circ: \ 30^\circ \text{ clockwise about } O`, id: 'f3'}, {box: 'f3'}, {draw: {arc: [[0, 0], 0.45, -30, 0], color: 'green', label: R`$30^\circ$`, anchor: 'e'}}], {pause: 1.2}),
      B("And notice the determinant of any rotation: cos squared plus sine squared, which is one. A rotation never changes area, and never flips a shape over.", [{math: R`\det = \cos^2\theta + \sin^2\theta = 1`, id: 'f4'}]),
      B("Your turn. Pause the video. Which transformation does the matrix nought, one, minus one, nought represent?", [{clear: 'all'}, {try: R`Pause the video and try: describe $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$.`, seconds: 20}], {t: R`Your turn: describe $\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$.`}),
      B("i goes to nought, minus one, straight down. So it's a rotation of ninety degrees clockwise about the origin. That's cos of minus ninety, nought, and sine of minus ninety, minus one.", [{answer: R`\text{rotation } 90^\circ \text{ clockwise about } O`}, {draw: [{circle: [[0, 0], 1], color: 'muted'}, {vector: [[0, 0], [0, -1]], color: 'yellow', label: R`$M\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [1, 0]], color: 'pink', label: R`$M\mathbf j$`, labelAt: 0.9}, {arc: [[0, 0], 0.4, -90, 0], color: 'green'}]}], {pause: 1.4}),
      B("The mistake is putting the minus sign in the wrong place. For an anticlockwise turn, the minus sine is in the top right, not the bottom left.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{pmatrix}`, id: 'bad', note: 'this turns clockwise'}, {strike: 'bad'}]),
      B("So here's the takeaway. Don't memorise it, rebuild it: i goes to cos theta, sine theta, and j goes to minus sine theta, cos theta.", [{text: R`$\mathbf i \to (\cos\theta, \sin\theta)$, $\ \mathbf j \to (-\sin\theta, \cos\theta)$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Enlargements, stretches and the determinant', k: [3, 4], layout: 'split', figure: {view: [-1.6, 5.4, -1.6, 3.4], axes: true, grid: true, equal: true}, beats: [
      B("Enlargements and stretches are the simplest of all. And they lead straight to a really useful fact about determinants.", [{title: 'Enlargements, stretches and area'}, {math: R`\det M \;\leftrightarrow\; \text{area}`}]),
      B("Here's the unit square, with i and j.", [{draw: [{poly: SQ, fill: true, color: 'green', id: 'sq'}, {vector: [[0, 0], [1, 0]], color: 'yellow', id: 'i', label: R`$\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [0, 1]], color: 'pink', id: 'j', label: R`$\mathbf j$`, labelAt: 0.9}]}]),
      B("A stretch parallel to the x axis, scale factor three, pulls i out to three, nought, and leaves j alone. So the matrix is three, nought, nought, one.", [{animate: {id: 'sq', to: {poly: [[0, 0], [3, 0], [3, 1], [0, 1]]}, dur: 1.8}}, {animate: {id: 'i', to: {vector: [[0, 0], [3, 0]]}, dur: 1.8}, at: 0}, {math: R`\text{stretch } \parallel x\text{-axis, factor } a: \begin{pmatrix} a & 0 \\ 0 & 1 \end{pmatrix}`, id: 'sx'}]),
      B("A stretch parallel to the y axis scales j instead. And an enlargement, centre the origin, scale factor k, scales both, so it's k times the identity.", [{math: R`\parallel y\text{-axis: } \begin{pmatrix} 1 & 0 \\ 0 & b \end{pmatrix}, \quad \text{enlargement: } \begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}`, id: 'en'}, {box: 'en'}, {animate: {id: 'sq', to: {poly: [[0, 0], [2, 0], [2, 2], [0, 2]]}, dur: 1.8}, at: 2.5}, {animate: {id: 'i', to: {vector: [[0, 0], [2, 0]]}, dur: 1.8}, at: 2.5}, {animate: {id: 'j', to: {vector: [[0, 0], [0, 2]]}, dur: 1.8}, at: 2.5}, {draw: {label: [1, 2.1], text: '$k = 2$', anchor: 's', id: 'k2'}, at: 4.4}], {pause: 1.2}),
      B("A negative k is still an enlargement. It just sends every point through the origin to the other side.", [{text: R`$k < 0$: through $O$ to the other side.`, tone: 'muted'}, {fade: 'k2'}, {animate: {id: 'sq', to: {poly: [[0, 0], [-1, 0], [-1, -1], [0, -1]]}, dur: 1.8}}, {animate: {id: 'i', to: {vector: [[0, 0], [-1, 0]]}, dur: 1.8}, at: 0}, {animate: {id: 'j', to: {vector: [[0, 0], [0, -1]]}, dur: 1.8}, at: 0}, {draw: {label: [-0.5, -1.05], text: '$k = -1$', anchor: 's', id: 'km'}, at: 2}]),
      B("Now look at the area. The stretch made the square three times bigger. And the determinant of three, nought, nought, one is three. That's no coincidence.", [{math: R`\det\begin{pmatrix} 3 & 0 \\ 0 & 1 \end{pmatrix} = 3`, id: 'd3'}, {fade: 'km'}, {animate: {id: 'sq', to: {poly: [[0, 0], [3, 0], [3, 1], [0, 1]]}, dur: 1.8}}, {animate: {id: 'i', to: {vector: [[0, 0], [3, 0]]}, dur: 1.8}, at: 0}, {animate: {id: 'j', to: {vector: [[0, 0], [0, 1]]}, dur: 1.8}, at: 0},
        {draw: [{seg: [[1, 0], [1, 1]], dashed: true, color: 'green', id: 'g1'}, {seg: [[2, 0], [2, 1]], dashed: true, color: 'green', id: 'g2'}, {label: [1.5, 1.05], text: R`area $3$`, anchor: 'n', color: 'green', id: 'a3'}], at: 2}]),
      B("Try a less obvious one: two, one, one, two. The square becomes a parallelogram, and its area is four minus one, three. The determinant again.", [{clear: 'board'}, {fade: 'g1'}, {fade: 'g2'}, {fade: 'a3'}, {animate: {id: 'sq', to: {poly: [[0, 0], [2, 1], [3, 3], [1, 2]]}, dur: 1.8}}, {animate: {id: 'i', to: {vector: [[0, 0], [2, 1]]}, dur: 1.8}, at: 0}, {animate: {id: 'j', to: {vector: [[0, 0], [1, 2]]}, dur: 1.8}, at: 0}, {math: R`\det\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix} = 3`, id: 'd4'}]),
      B("Why should the square tell us about every shape? Because any shape can be filled with tiny squares, and each one is scaled by the same factor. So every area is multiplied by the determinant.", [{math: R`\text{area of image} = |\det M| \times \text{area of object}`, id: 'res'}, {box: 'res'}], {pause: 1.4}),
      B("Now swap the columns: one, two, two, one. Same parallelogram. But watch i and j: they've changed sides. The shape has been flipped over.", [{animate: {id: 'i', to: {vector: [[0, 0], [1, 2]]}, dur: 1.8}}, {animate: {id: 'j', to: {vector: [[0, 0], [2, 1]]}, dur: 1.8}, at: 0}, {math: R`\det\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix} = -3`, id: 'd5'}]),
      B("And the determinant is minus three. A negative determinant means the orientation is reversed, like a reflection. The size of the determinant still gives the area factor.", [{text: R`$\det M < 0$: orientation reversed.`, tone: 'accent', id: 'neg'}, {box: 'neg'}], {pause: 1.2}),
      B("Let's use it. A triangle of area six is transformed by three, two, one, minus one. Find the area of the image.", [{clear: 'all'}, {draw: [{poly: SQ, fill: true, color: 'muted', id: 'sq2'}, {vector: [[0, 0], [1, 0]], color: 'yellow', id: 'i2', label: R`$\mathbf i$`, labelAt: 0.9}, {vector: [[0, 0], [0, 1]], color: 'pink', id: 'j2', label: R`$\mathbf j$`, labelAt: 0.9}]},
        {animate: {id: 'sq2', to: {poly: [[0, 0], [3, 1], [5, 0], [2, -1]]}, dur: 2}, at: 1.5}, {animate: {id: 'i2', to: {vector: [[0, 0], [3, 1]]}, dur: 2}, at: 1.5}, {animate: {id: 'j2', to: {vector: [[0, 0], [2, -1]]}, dur: 2}, at: 1.5}, {title: 'Example'}, {math: R`\det\begin{pmatrix} 3 & 2 \\ 1 & -1 \end{pmatrix} = -3 - 2 = -5`, id: 'e1'}]),
      B("The determinant is minus five. Take its size: the area is multiplied by five, so the image has area thirty. And the minus tells us the triangle has been flipped.", [{math: R`\text{area} = 5 \times 6 = 30`, id: 'e2'}, {box: 'e2'}, {draw: [{label: [2.5, 1.6], text: R`area $\times 5$, flipped`, anchor: 'c', color: 'green'}]}], {pause: 1.2}),
      B("Your turn. A shape of area two and a half is transformed by four, one, two, three. Pause the video, and find the area of its image.", [{clear: 'figure'}, {try: R`Pause the video and try: area $2.5$, matrix $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$.`, seconds: 20}], {t: R`Your turn: a shape of area $2.5$ is transformed by $\begin{pmatrix} 4 & 1 \\ 2 & 3 \end{pmatrix}$. Find the area of its image.`}),
      B("The determinant is twelve minus two, ten. So the area is twenty-five.", [{answer: R`10 \times 2.5 = 25`}], {pause: 1.4}),
      B("The mistake is giving a negative area. Minus thirty isn't an area. Use the size of the determinant, and say that the orientation is reversed.", [{title: 'The common mistake'}, {math: R`\text{area} = -5 \times 6 = -30`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. The size of the determinant is the area scale factor, and its sign tells you whether the shape was flipped.", [{text: R`$|\det M|$ = area factor; negative $\det$ = flipped.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Successive transformations', k: [5], layout: 'split', figure: {view: [-2.8, 2.8, -2.8, 2.8], axes: true, grid: true, equal: true}, beats: [
      B("What happens when you do one transformation, then another? Is there a single matrix for both? There is, but the order catches everyone out.", [{title: 'One after another'}, {math: R`N \text{ then } M = \ ?`}]),
      B("Let's reflect our F in the x axis, and then rotate it ninety degrees anticlockwise about the origin.", [{draw: [{poly: F, color: 'muted'}, {poly: F, fill: true, color: 'blue', id: 'f'}]}]),
      B("First, the reflection. The F flips down below the x axis.", [{animate: {id: 'f', to: {poly: flipX}, dur: 1.8}}]),
      B("Then the rotation, a quarter turn anticlockwise.", [{animate: {id: 'f', to: {poly: swap}, dur: 1.8}}]),
      B("Now look where it ended up. It's exactly the reflection of the original in the line y equals x. So the two steps together are one reflection.", [{draw: [{line: [[0, 0], [1, 1]], dashed: true, color: 'yellow'}, {label: [2.2, 2.6], text: R`$y = x$`, anchor: 'w', color: 'yellow'}]}]),
      B("So which product gives that? Call the reflection N and the rotation M. A point x goes to N x first. Then M acts on that, giving M times N x.", [{math: R`M(N\mathbf x) = (MN)\mathbf x`, id: 'mn'}], {t: R`$M(N\mathbf x) = (MN)\mathbf x$.`}),
      B("So N first, then M, is the matrix M N. The one you do first sits on the right, next to x. Read a product from right to left.", [{math: R`N \text{ then } M: \ MN`, id: 'res'}, {box: 'res'}], {t: R`$N$ first, then $M$: the matrix $MN$.`, pause: 1.4}),
      B("Let's check with numbers. M is the rotation, nought, minus one, one, nought. N is the reflection, one, nought, nought, minus one.", [{clear: 'board'}, {title: 'Example'}, {math: R`MN = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}`, id: 'e1'}]),
      B("Rows by columns: nought, one, one, nought. That's the reflection in y equals x, just as the picture showed.", [{math: R`= \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("And if you multiply them the other way round, N M, you get nought, minus one, minus one, nought. That's a reflection in y equals minus x. A completely different answer.", [{math: R`NM = \begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}`, id: 'e3', note: 'the wrong order'}, {draw: [{line: [[0, 0], [1, -1]], dashed: true, color: 'pink'}, {poly: negSwap, fill: true, color: 'pink'}, {label: [-1.3, -2.5], text: '$NM$', anchor: 'c', color: 'pink'}, {label: [1.4, -0.4], text: '$MN$', anchor: 'c', color: 'blue'}]}]),
      B("You can always check a product with a single point. Take one, two. Reflect it in the x axis: one, minus two. Rotate it a quarter turn: two, one. And the matrix nought, one, one, nought sends one, two straight to two, one. It agrees.", [{text: R`Check: $(1, 2) \to (1, -2) \to (2, 1)$, and $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\binom12 = \binom21$.`, tone: 'good'},
        {clear: 'figure'}, {draw: [{point: [1, 2], color: 'blue', label: '$(1, 2)$', anchor: 'w'}, {seg: [[1, 1.85], [1, -1.85]], arrow: true, dashed: true, color: 'muted'}, {point: [1, -2], color: 'yellow', label: '$(1, -2)$', anchor: 'w'},
          {arc: [[0, 0], 2.236, -63.4, 26.6], color: 'muted', dashed: true}, {point: [2, 1], color: 'green', label: '$(2, 1)$', anchor: 'e'}, {seg: [[1.1, 1.9], [1.9, 1.1]], arrow: true, color: 'green'}]}]),
      B("With three transformations, the same rule holds. If P, Q and R happen in that order, the single matrix is R Q P. The first one is always nearest the vector.", [{math: R`P \text{ then } Q \text{ then } R: \ RQP`, id: 'e4'}], {t: R`$P$ then $Q$ then $R$: the matrix $RQP$.`}),
      B("Your turn. A stretch parallel to the x axis, scale factor two, is followed by a reflection in y equals x. Pause the video, and find the single matrix.", [{clear: 'all'}, {try: R`Pause the video and try: a stretch $\parallel x$-axis, factor $2$, then a reflection in $y = x$.`, seconds: 25}], {t: R`Your turn: a stretch parallel to the $x$-axis, factor $2$, then a reflection in $y = x$. Find the single matrix.`}),
      B("The stretch is first, so it goes on the right. Nought, one, one, nought, times two, nought, nought, one, gives nought, one, two, nought.", [{answer: R`\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 2 & 0 \end{pmatrix}`}], {pause: 1.4}),
      B("The mistake is writing them in the order you read them: first the stretch, then the reflection, so stretch times reflection. That gives nought, two, one, nought, which is wrong.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} 2 & 0 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. In M N, N happens first. The first transformation sits next to the vector, on the right.", [{text: R`$MN$: $N$ first, then $M$. Read right to left.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Transformations in three dimensions', k: [6], layout: 'split', figure: {view: [-4, 3.6, -2.6, 3.4], axes: false, grid: false, equal: true}, beats: [
      B("Now three dimensions. It sounds hard, but the exam keeps it simple: reflections in the three coordinate planes, and rotations about the three axes.", [{title: 'Three dimensions'}, {draw: axes3}]),
      B("Reflections first. A reflection in the plane z equals nought is a mirror lying flat. Points above it go below, so z changes sign, and x and y stay.", [{math: R`\text{reflection in } z = 0: \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & -1 \end{pmatrix}`, id: 'rz'},
        {draw: [{poly: [P3([2, -2, 0]), P3([2, 2, 0]), P3([-2, 2, 0]), P3([-2, -2, 0])], fill: true, color: 'blue'}, {label: P3([-2, -2, 0]), text: '$z = 0$', anchor: 'nw', color: 'blue'}, {point: P3([1, 2, 1.2]), color: 'yellow', label: '$(x, y, z)$', anchor: 'n', id: 'rp'}]},
        {draw: [{seg: [P3([1, 2, 1.2]), P3([1, 2, -1.2])], dashed: true, color: 'muted'}, {point: P3([1, 2, -1.2]), color: 'green', label: '$(x, y, -z)$', anchor: 'e'}], at: 2.5}], {t: R`A reflection in $z = 0$ changes the sign of $z$.`}),
      B("In the same way, a reflection in x equals nought changes the sign of x, and in y equals nought, the sign of y. One minus sign on the diagonal.", [{math: R`x = 0: \begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}, \quad y = 0: \begin{pmatrix} 1 & 0 & 0 \\ 0 & -1 & 0 \\ 0 & 0 & 1 \end{pmatrix}`, id: 'rxy'}]),
      B("Now rotations. Picture a rotation about the z axis. Look straight down the z axis, from above. You just see a two-dimensional rotation of the x y plane.", [{clear: 'figure'}, {draw: [{seg: [[-3.6, 0], [3.4, 0]], arrow: true, color: 'muted'}, {seg: [[0, -2.4], [0, 3.3]], arrow: true, color: 'muted'}, {label: [3.4, 0], text: '$x$', anchor: 's', color: 'muted'}, {label: [0, 3.3], text: '$y$', anchor: 'e', color: 'muted'},
        {label: [-3.8, 3], text: R`$z$ points at you`, anchor: 'e', color: 'muted'}, {point: [3, -1], id: 'P', label: R`$(3, -1)$`, anchor: 's'}, {vector: [[0, 0], [3, -1]], color: 'blue', id: 'v'}]}]),
      B("Turn it ninety degrees anticlockwise. The point three, minus one swings round to one, three. And its height, z, doesn't change at all.", [{animate: {id: 'v', to: {vector: [[0, 0], [1, 3]]}, dur: 2}}, {fade: 'P', at: 0}, {draw: {arc: [[0, 0], 1.2, -18.4, 71.6], color: 'green', label: R`$90^\circ$`}, at: 0.4}, {draw: {point: [1, 3], color: 'yellow', label: R`$(1, 3)$`, anchor: 'e'}, at: 2.2}]),
      B("So the matrix is the two by two rotation in the top corner, with a one added for z.", [{clear: 'board'}, {math: R`\text{about the } z\text{-axis}: \begin{pmatrix} \cos\theta & -\sin\theta & 0 \\ \sin\theta & \cos\theta & 0 \\ 0 & 0 & 1 \end{pmatrix}`, id: 'Rz'}, {box: 'Rz'}], {pause: 1.2}),
      B("About the x axis, x stays the same, and y and z rotate. About the y axis, it's the same idea, but careful: the minus sign moves to the bottom left.", [{math: R`\text{about } y: \begin{pmatrix} \cos\theta & 0 & \sin\theta \\ 0 & 1 & 0 \\ -\sin\theta & 0 & \cos\theta \end{pmatrix}`, id: 'Ry'}]),
      B("Why does the y axis flip the sign? Going round the axes in order, x, y, z, then back to x, the pair for the y axis is z and x, not x and z. Writing them in x, z order swaps the sign.", [{highlight: 'Ry'}]),
      B("And just as a two by two determinant scales area, a three by three determinant is the volume scale factor.", [{text: R`$|\det M|$ = volume scale factor.`, tone: 'accent', id: 'vol'}, {box: 'vol'}], {pause: 1.2}),
      B("Let's do one. Find the image of three, minus one, two after a rotation of ninety degrees about the x axis.", [{clear: 'all'}, {title: 'Example'}, {math: R`\begin{pmatrix} 1 & 0 & 0 \\ 0 & 0 & -1 \\ 0 & 1 & 0 \end{pmatrix}\begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix}`, id: 'e1'},
        {draw: axes3}, {draw: [{seg: [[0, 0], P3([3, 0, 0])], color: 'yellow'}, {point: P3([3, -1, 2]), color: 'blue', label: '$(3, -1, 2)$', anchor: 'n'}, {seg: [P3([3, 0, 0]), P3([3, -1, 2])], dashed: true, color: 'blue'}]}]),
      B("x stays three. The new y is nought, minus two: minus two. The new z is minus one, plus nought: minus one.", [{math: R`= \begin{pmatrix} 3 \\ -2 \\ -1 \end{pmatrix}`, id: 'e2'}, {box: 'e2'}, {draw: [{seg: [P3([3, 0, 0]), P3([3, -2, -1])], dashed: true, color: 'green'}, {point: P3([3, -2, -1]), color: 'green', label: '$(3, -2, -1)$', anchor: 'se'}, {label: P3([3, 0, 0]), text: R`$x$ stays $3$`, anchor: 'e', color: 'yellow'}]}], {pause: 1.2}),
      B("Your turn. Pause the video. Write down the matrix for a rotation of ninety degrees about the y axis, and find the image of one, two, three.", [{clear: 'figure'}, {try: R`Pause the video and try: rotation of $90^\circ$ about the $y$-axis; the image of $(1, 2, 3)$.`, seconds: 30}], {t: R`Your turn: the rotation of $90^\circ$ about the $y$-axis, and the image of $(1, 2, 3)$.`}),
      B("Cos ninety is nought and sine ninety is one. So the matrix is nought, nought, one; nought, one, nought; minus one, nought, nought. The image is three, two, minus one.", [{answer: R`\begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix},\ (3, 2, -1)`}], {pause: 1.4}),
      B("The mistake is copying the z axis pattern for the y axis, with the minus sign top right. For the y axis, the minus sine goes bottom left.", [{title: 'The common mistake'}, {math: R`\begin{pmatrix} \cos\theta & 0 & -\sin\theta \\ 0 & 1 & 0 \\ \sin\theta & 0 & \cos\theta \end{pmatrix}`, id: 'bad', note: 'about the y-axis'}, {strike: 'bad'}]),
      B("So here's the takeaway. A reflection in a coordinate plane changes one sign. A rotation about an axis keeps that coordinate, and turns the other two.", [{text: 'Reflection: one sign changes. Rotation about an axis: that coordinate stays.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Invariant points', k: [7], layout: 'split', figure: {view: [-3.2, 3.2, -1.6, 2.4], axes: true, grid: true, equal: true}, beats: [
      B("Some points don't move at all under a transformation. Finding them tells you a lot about what the transformation really does.", [{title: 'Invariant points'}, {math: R`M\mathbf x = \mathbf x\ ?`}]),
      B("Here's a shear, one, two, nought, one. It slides every point sideways, by twice its height.", [{draw: [{point: [-1, 1], id: 'A', label: R`$A$`}, {point: [-2, 2], id: 'Bp', label: R`$B$`}, {point: [1.5, 0], id: 'C', label: R`$C$`}]}, {math: R`\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}`, id: 'S'}]),
      B("Watch. Points higher up slide further. Points below the axis slide the other way. But C, on the x axis, doesn't move at all.", [{animate: {id: 'A', to: {point: [1, 1]}, dur: 2}}, {animate: {id: 'Bp', to: {point: [2, 2]}, dur: 2}, at: 0}]),
      B("C is an invariant point: the transformation sends it to itself. In fact, every point on the x axis is invariant. The x axis is a line of invariant points.", [{draw: [{line: [[0, 0], [1, 0]], color: 'green'}, {label: [-2.2, 0.05], text: 'invariant points', anchor: 'n', color: 'green'}]}]),
      B("And here's a subtle difference. The line y equals one maps onto itself too: A slid along it, but stayed on it. That's an invariant line, but its points aren't invariant.", [{draw: [{line: [[0, 1], [1, 1]], dashed: true, color: 'yellow'}, {label: [-2.2, 1.05], text: 'invariant line', anchor: 'n', color: 'yellow'}]}]),
      B("So to find invariant points, we want M times x to equal x.", [{clear: 'board'}, {math: R`M\mathbf x = \mathbf x`, id: 'res'}, {box: 'res'}, {highlight: 'res'}], {t: R`Invariant points satisfy $M\mathbf x = \mathbf x$.`, pause: 1.4}),
      B("Let's find them for four, minus three, one, nought. Multiply out, and set each row equal to the matching coordinate.", [{clear: 'all'}, {draw: [{point: [1, 1], color: 'yellow', id: 'p1'}, {point: [-1, -1], color: 'yellow', id: 'p2'}, {point: [0.2, -0.3], color: 'blue', id: 'q', label: '$Q$', anchor: 'w'}]}, {title: 'Example'}, {math: R`\begin{pmatrix} 4 & -3 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} x \\ y \end{pmatrix}`, id: 'e0'}]),
      B("The top row says four x minus three y equals x, so three x equals three y, and y equals x.", [{math: R`4x - 3y = x \Rightarrow y = x`, id: 'e1'}, {animate: {id: 'q', to: {point: [1.7, 0.2]}, dur: 1.8}}]),
      B("The bottom row says x equals y. The same equation again. So we don't get one point. We get a whole line: every point on y equals x is invariant.", [{math: R`x = y`, id: 'e2'}, {math: R`\text{line of invariant points: } y = x`, id: 'e3'}, {box: 'e3'}, {draw: [{line: [[0, 0], [1, 1]], color: 'green'}, {label: [2.3, 2.3], text: '$y = x$', anchor: 'se', color: 'green'}]}], {pause: 1.2}),
      B("Check one: one, one goes to four minus three, one. That's one, one. It hasn't moved.", [{text: R`Check: $(1, 1) \to (4 - 3, 1) = (1, 1)$.`, tone: 'good'}, {draw: {label: [1, 1], text: R`$(1, 1)$ stays`, anchor: 'nw', color: 'yellow'}}]),
      B("But it doesn't always give a line. Try two, one, one, one. The top row says two x plus y equals x, so y equals minus x.", [{clear: 'all'}, {title: 'Example 2'}, {math: R`\begin{pmatrix} 2 & 1 \\ 1 & 1 \end{pmatrix}: \ 2x + y = x \Rightarrow y = -x`, id: 'g1'},
        {draw: [{point: [1, -1], color: 'blue', id: 'r1'}, {point: [-1, 1], color: 'blue', id: 'r2'}, {line: [[0, 0], [1, -1]], dashed: true, color: 'muted'}], at: 0.5}, {animate: {id: 'r1', to: {point: [1, 0]}, dur: 1.6}, at: 2}, {animate: {id: 'r2', to: {point: [-1, 0]}, dur: 1.6}, at: 2}]),
      B("The bottom row says x plus y equals y, so x is nought. Then y is nought too. The two equations are different, so they meet at a single point.", [{math: R`x + y = y \Rightarrow x = 0`, id: 'g2'}, {draw: [{line: [[0, 0], [0, 1]], dashed: true, color: 'muted'}]}]),
      B("So the only invariant point is the origin. And the origin is always invariant under a matrix transformation, because M times the zero vector is zero.", [{math: R`\text{only } (0, 0)`, id: 'g3'}, {box: 'g3'}, {draw: {point: [0, 0], color: 'green', label: '$O$', anchor: 'sw'}}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the invariant points of three, two, minus one, nought.", [{clear: 'figure'}, {try: R`Pause the video and try: the invariant points of $\begin{pmatrix} 3 & 2 \\ -1 & 0 \end{pmatrix}$.`, seconds: 25}], {t: R`Your turn: the invariant points of $\begin{pmatrix} 3 & 2 \\ -1 & 0 \end{pmatrix}$.`}),
      B("The top row gives three x plus two y equals x, so y equals minus x. The bottom gives minus x equals y, the same. So it's the line y equals minus x.", [{answer: R`y = -x`}, {draw: [{line: [[0, 0], [1, -1]], color: 'green'}, {label: [-2.2, 2.2], text: '$y = -x$', anchor: 'e', color: 'green'}]}], {pause: 1.4}),
      B("The mistake is mixing up the two ideas. On an invariant line, points may slide along it. Only on a line of invariant points does every point stay put.", [{title: 'The common mistake'}, {text: 'Invariant line = line of invariant points', id: 'bad'}, {strike: 'bad'},
        {clear: 'figure'}, {draw: [{line: [[0, 0], [1, 0]], color: 'green'}, {label: [-2.2, 0.05], text: 'invariant points', anchor: 'n', color: 'green'}, {line: [[0, 1], [1, 1]], dashed: true, color: 'yellow'}, {label: [-2.2, 1.05], text: 'invariant line', anchor: 'n', color: 'yellow'}, {point: [-1, 1], color: 'yellow', id: 'sl'}]},
        {animate: {id: 'sl', to: {point: [1, 1]}, dur: 2}, at: 2.5}]),
      B("So here's the takeaway. Solve M x equals x. Repeated equations mean a whole line of invariant points.", [{text: R`Solve $M\mathbf x = \mathbf x$; the same equation twice gives a line of invariant points.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Invariant lines', k: [7, 8], layout: 'split', figure: {view: [-2.4, 4, -3.4, 2.6], axes: true, grid: true, equal: true}, beats: [
      B("Last, invariant lines: lines that map onto themselves, even if their points slide. How do we find them all?", [{title: 'Invariant lines'}, {math: R`M(\text{line}) = \text{the same line}`}]),
      B("Here's the matrix three, one, minus two, nought, and a point P at one, nought, on the line y equals minus x plus one.", [{draw: [{line: [[0, 1], [1, 0]], color: 'yellow', id: 'L'}, {label: [0.6, 1.6], text: R`$y = -x + 1$`, anchor: 'e', color: 'yellow'}, {point: [1, 0], id: 'P', label: R`$P$`, anchor: 'sw'}]}, {math: R`M = \begin{pmatrix} 3 & 1 \\ -2 & 0 \end{pmatrix}`, id: 'M'}]),
      B("M sends P to three, minus two. Watch: it slides along the line, and lands on it again. That's a hint the line is invariant.", [{animate: {id: 'P', to: {point: [3, -2]}, dur: 2}}]),
      B("So here's the method. Take a general point on y equals m x plus c. That's x, m x plus c. Apply the matrix.", [{clear: 'board'}, {math: R`\begin{pmatrix} 3 & 1 \\ -2 & 0 \end{pmatrix}\begin{pmatrix} x \\ mx + c \end{pmatrix} = \begin{pmatrix} 3x + mx + c \\ -2x \end{pmatrix}`, id: 'm1'}]),
      B("For the line to be invariant, the image must be on the same line. So its y must equal m times its x, plus c. And that has to hold for every x.", [{math: R`-2x = m(3x + mx + c) + c`, id: 'm2'}], {t: R`$y' = mx' + c$: $\ -2x = m(3x + mx + c) + c$ for every $x$.`}),
      B("Why for every x? Because every point of the line must land on the line. So we can compare coefficients, like an identity.", [{math: R`x:\ -2 = 3m + m^2, \qquad \text{const}:\ 0 = mc + c`, id: 'm3'}]),
      B("The x terms give m squared plus three m plus two equals zero. So m is minus one or minus two.", [{math: R`(m + 1)(m + 2) = 0`, id: 'm4'}]),
      B("Now the constants: c times m plus one is zero. If m is minus one, that's true for every c. So every line y equals minus x plus c is invariant, a whole family of parallel lines.", [{math: R`m = -1: \ y = -x + c \text{ for every } c`, id: 'm5'}, {draw: [{line: [[0, 2], [1, 1]], dashed: true, color: 'muted'}, {line: [[0, -1], [1, -2]], dashed: true, color: 'muted'}]}]),
      B("If m is minus two, then c must be zero. So y equals minus two x is invariant too, through the origin.", [{math: R`m = -2: \ c = 0, \ y = -2x`, id: 'm6'}, {box: 'm6'}, {draw: [{line: [[0, 0], [1, -2]], color: 'pink'}, {label: [1.55, -3.1], text: R`$y = -2x$`, anchor: 'w', color: 'pink'}]}], {pause: 1.4}),
      B("And here's the general rule we just used. An invariant line y equals m x plus c: map the point x, m x plus c, demand the image is on the same line for all x, and compare coefficients.", [{clear: 'board'}, {text: R`Map $(x, mx + c)$; require $y' = mx' + c$ for all $x$; compare coefficients.`, id: 'res'}, {box: 'res'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the invariant lines of one, two, two, one.", [{clear: 'figure'}, {try: R`Pause the video and try: the invariant lines of $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.`, seconds: 45}], {t: R`Your turn: the invariant lines of $\begin{pmatrix} 1 & 2 \\ 2 & 1 \end{pmatrix}$.`}),
      B("The image is x plus two m x plus two c, and two x plus m x plus c. Comparing x terms gives m squared equals one, so m is one or minus one. The constants give two m c equals zero, so c is zero. The invariant lines are y equals x and y equals minus x.", [{answer: R`y = x \text{ and } y = -x`}, {draw: [{line: [[0, 0], [1, 1]], color: 'green'}, {line: [[0, 0], [1, -1]], color: 'green'}]}], {pause: 1.4}),
      B("The mistake is stopping at the x terms and forgetting the constants. Without them, you can't tell a family of lines from a single line through the origin.", [{title: 'The common mistake'}, {text: R`Only $m = -1$ or $-2$, any $c$`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Map a general point of y equals m x plus c, make the image satisfy the same equation, then compare the x terms and the constants.", [{text: 'Compare the $x$ terms for $m$, then the constants for $c$.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]}
  ]};
})();
