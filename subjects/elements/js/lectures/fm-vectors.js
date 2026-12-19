/* Elements lecture: Vectors (Pearson Edexcel 9FM0, Core Pure 1 · Ch 9). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-vectors",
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
     2,
     2,
     "λb"
    ]
   ],
   "sum": true,
   "rl": "r = a + λb"
  }
 ],
 "iv": {
  "3": [
   "vec",
   {
    "v": [
     [
      3,
      1,
      "a"
     ],
     [
      -1,
      3,
      "b"
     ]
    ]
   }
  ],
  "9": [
   "solid",
   {
    "kind": "cuboid"
   }
  ]
 },
 "hook": "So today, we're going to describe lines and planes in three dimensions, and measure the angles and distances between them. And by the end, you'll be able to find exactly where a line pierces a plane, and how far a point is from it. Picture an aircraft climbing away from a runway. Its path is a straight line, and the ground is a plane. Where the line meets the plane, and at what angle, are just the questions we're going to answer.",
 "ideas": [
  "So how do you write a line in three dimensions? Well, start at a point with position vector a, and walk along a direction b. Every point on the line is a plus lambda b, for some number lambda. A plane is different: it's fixed by one point, a, and a normal vector, n, sticking straight out of it. Every point r on the plane gives r dot n equals a dot n. That works because the vector from a to r lies in the plane, so it's perpendicular to n.",
  "There's a second way to write a line, the Cartesian form. Write out the three components of a plus lambda b, and make lambda the subject of each one. Then set them equal: x minus a one, over b one, equals y minus a two, over b two, equals z minus a three, over b three. So the numbers underneath are the direction, and the numbers being taken away give a point. Watch the signs: x plus two on top means the point has x coordinate minus two.",
  "A plane has other forms too. You can walk from a point in two different directions, so r equals a plus lambda b plus mu c. Or you can write it in Cartesian form, a x plus b y plus c z equals d. Here's the nice part: the coefficients a, b and c are the normal vector. So you can read a normal straight off the equation.",
  "Now the scalar product. Multiply matching components and add them up. It also equals the two lengths multiplied together, times cos theta, where theta is the angle between the vectors. So the scalar product gives you angles. And if it's zero, the vectors are perpendicular. That's the quickest perpendicular check there is.",
  "So what's the angle between two lines? It's just the angle between their direction vectors. And the angle between two planes is the angle between their normals. Think about it: tilt one plane, and its normal tilts by the same amount. If a question wants the acute angle, take the modulus of the scalar product. That keeps cos theta positive.",
  "The angle between a line and a plane is the odd one out. The normal sticks straight out of the plane. So if the line makes an angle with the normal, its angle with the plane is ninety degrees minus that. That's why the formula uses sine instead of cos. It's easy to forget, so draw a quick sketch every time.",
  "In two dimensions, two lines either meet or they're parallel. But in three dimensions there's a third option. Think of a road crossing over a railway on a bridge. They aren't parallel, but they never meet. Lines like that are called skew.",
  "So how do you test whether two lines meet? Set their position vectors equal, using lambda for one and mu for the other. That gives three equations in two unknowns. Solve two of them for lambda and mu, then check the third. If it works, the lines meet, and you can find the point. If not, and they aren't parallel, they're skew.",
  "Where does a line hit a plane? Write a general point on the line in terms of lambda. Put it into the plane's equation. That gives one equation in lambda, so solve it, then put lambda back into the line to get the point. If lambda disappears and you're left with something impossible, the line is parallel to the plane and never meets it.",
  "Distances in three dimensions always mean the shortest distance. And the shortest route always meets at a right angle. So there are three standard cases: a point to a plane, a point to a line, and the distance between two lines. Each one uses that perpendicular idea.",
  "For a point and a plane, there's a formula in the formula book. Write the plane as n one x plus n two y plus n three z plus d equals zero. Substitute the point's coordinates into the left-hand side, and take the modulus. Then divide by the length of the normal. Make sure the plane has zero on the right first, or d will have the wrong sign.",
  "For a point and a line, take a general point F on the line. The distance is shortest when the vector from the point to F is perpendicular to the line's direction. So set that scalar product to zero, solve for lambda, and find the length. Two skew lines work the same way, but now the joining vector must be perpendicular to both directions. That gives two equations, one for lambda and one for mu."
 ],
 "trap": "The angle between a line and a plane uses sine with the normal. It's ninety degrees minus the angle between the line and the normal.",
 "examples": [
  {
   "q": "Find where the line $\\mathbf r = \\begin{pmatrix} 1 \\\\ 2 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}$ meets the plane $x + y + z = 7$, and the acute angle between the line and the plane.",
   "steps": [
    "(1 + \\lambda) + (2 - \\lambda) + 2\\lambda = 7 \\Rightarrow \\lambda = 2",
    "\\text{Point: } (3, 0, 4)",
    "\\sin\\theta = \\dfrac{|\\mathbf b \\cdot \\mathbf n|}{|\\mathbf b||\\mathbf n|} = \\dfrac{2}{\\sqrt6\\sqrt3}",
    "\\theta = 28.1^\\circ"
   ],
   "a": "(3, 0, 4),\\ 28.1^\\circ",
   "say": [
    "Put the general point of the line into the plane: three plus two lambda equals seven, so lambda is two.",
    "That gives the point three, nought, four.",
    "For the angle, the scalar product of the direction and the normal is two. Use sine, because it's a line and a plane.",
    "So the angle is twenty eight point one degrees."
   ]
  },
  {
   "q": "Show that the lines $\\mathbf r = \\begin{pmatrix} 1 \\\\ 0 \\\\ 2 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix} 2 \\\\ 3 \\\\ 4 \\end{pmatrix} + \\mu\\begin{pmatrix} 0 \\\\ 1 \\\\ 1 \\end{pmatrix}$ meet, and find the point where they meet.",
   "steps": [
    "x: \\ 1 + \\lambda = 2 \\Rightarrow \\lambda = 1",
    "y: \\ \\lambda = 3 + \\mu \\Rightarrow \\mu = -2",
    "z: \\ 2 = 4 + \\mu = 2 \\text{, which agrees}",
    "\\text{Point: } (2, 1, 2)"
   ],
   "a": "(2, 1, 2)",
   "say": [
    "Match the x components: lambda is one.",
    "Match the y components: mu is minus two.",
    "Now check the z components: two, and four plus minus two, which is also two. They agree, so the lines meet.",
    "Put lambda equals one into the first line: two, one, two."
   ]
  },
  {
   "q": "Find the shortest distance from $P(1, 2, 4)$ to the line $\\mathbf r = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix}$.",
   "steps": [
    "\\overrightarrow{PF} = \\begin{pmatrix} 1 + \\lambda \\\\ \\lambda \\\\ \\lambda \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ 2 \\\\ 4 \\end{pmatrix} = \\begin{pmatrix} \\lambda \\\\ \\lambda - 2 \\\\ \\lambda - 4 \\end{pmatrix}",
    "\\overrightarrow{PF} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 1 \\end{pmatrix} = 3\\lambda - 6 = 0 \\Rightarrow \\lambda = 2",
    "\\overrightarrow{PF} = \\begin{pmatrix} 2 \\\\ 0 \\\\ -2 \\end{pmatrix},\\quad |\\overrightarrow{PF}| = \\sqrt8 = 2\\sqrt2"
   ],
   "a": "2\\sqrt2",
   "say": [
    "Take a general point F on the line, and the vector from P to F.",
    "It must be perpendicular to the direction, so the scalar product is zero, and lambda is two.",
    "Then the vector is two, nought, minus two, with length root eight, which is two root two."
   ]
  },
  {
   "q": "Find the shortest distance between the lines $\\mathbf r = \\begin{pmatrix} 1 \\\\ 0 \\\\ 0 \\end{pmatrix} + \\lambda\\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}$ and $\\mathbf r = \\begin{pmatrix} 0 \\\\ 0 \\\\ 3 \\end{pmatrix} + \\mu\\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\end{pmatrix}$.",
   "steps": [
    "\\overrightarrow{PQ} = \\begin{pmatrix} \\mu - \\lambda - 1 \\\\ -\\mu - \\lambda \\\\ 3 \\end{pmatrix}",
    "\\overrightarrow{PQ} \\cdot \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix} = -2\\lambda - 1 = 0 \\Rightarrow \\lambda = -\\tfrac12",
    "\\overrightarrow{PQ} \\cdot \\begin{pmatrix} 1 \\\\ -1 \\\\ 0 \\end{pmatrix} = 2\\mu - 1 = 0 \\Rightarrow \\mu = \\tfrac12",
    "\\overrightarrow{PQ} = \\begin{pmatrix} 0 \\\\ 0 \\\\ 3 \\end{pmatrix},\\quad \\text{distance } 3"
   ],
   "a": "3",
   "say": [
    "Join a general point on each line.",
    "Make it perpendicular to the first direction: lambda is minus a half.",
    "And to the second direction: mu is a half.",
    "Then the joining vector is nought, nought, three, so the shortest distance is three."
   ]
  },
  {
   "q": "Find the acute angle between the planes $2x - y + z = 3$ and $x + y + 2z = 1$.",
   "steps": [
    "\\mathbf n_1 \\cdot \\mathbf n_2 = 2 - 1 + 2 = 3",
    "|\\mathbf n_1| = \\sqrt6,\\quad |\\mathbf n_2| = \\sqrt6",
    "\\cos\\theta = \\tfrac36 = \\tfrac12 \\Rightarrow \\theta = 60^\\circ"
   ],
   "a": "60^\\circ",
   "say": [
    "Read the normals off the equations and take their scalar product: three.",
    "Both normals have length root six.",
    "So cos theta is a half, and the angle is sixty degrees."
   ]
  },
  {
   "q": "Write the line $\\mathbf r = \\begin{pmatrix} 2 \\\\ -1 \\\\ 3 \\end{pmatrix} + \\lambda\\begin{pmatrix} 4 \\\\ 1 \\\\ -2 \\end{pmatrix}$ in Cartesian form.",
   "steps": [
    "x = 2 + 4\\lambda,\\quad y = -1 + \\lambda,\\quad z = 3 - 2\\lambda",
    "\\lambda = \\dfrac{x - 2}{4} = \\dfrac{y + 1}{1} = \\dfrac{z - 3}{-2}"
   ],
   "a": "\\dfrac{x - 2}{4} = y + 1 = \\dfrac{z - 3}{-2}",
   "say": [
    "Write out the three components.",
    "Make lambda the subject of each, and set them equal."
   ]
  },
  {
   "q": "Find the angle between $\\mathbf a = \\begin{pmatrix} 1 \\\\ 2 \\\\ 2 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} 2 \\\\ -1 \\\\ 2 \\end{pmatrix}$.",
   "steps": [
    "\\mathbf a \\cdot \\mathbf b = 2 - 2 + 4 = 4",
    "|\\mathbf a| = 3,\\quad |\\mathbf b| = 3",
    "\\cos\\theta = \\tfrac49 \\Rightarrow \\theta = 63.6^\\circ"
   ],
   "a": "63.6^\\circ",
   "say": [
    "The scalar product, a dot b, is two minus two plus four: four.",
    "Both vectors have length three.",
    "So cos theta is four ninths, and theta is sixty three point six degrees."
   ]
  },
  {
   "q": "Find the equation of the plane through $(1, 2, 3)$ with normal $\\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix}$, in the form $\\mathbf r \\cdot \\mathbf n = d$.",
   "steps": [
    "d = \\begin{pmatrix} 1 \\\\ 2 \\\\ 3 \\end{pmatrix} \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 2 - 2 + 12 = 12",
    "\\mathbf r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 12"
   ],
   "a": "\\mathbf r \\cdot \\begin{pmatrix} 2 \\\\ -1 \\\\ 4 \\end{pmatrix} = 12",
   "say": [
    "Find the constant by taking the scalar product of the point with the normal: two minus two plus twelve, which is twelve.",
    "So the plane is r dot two, minus one, four, equals twelve."
   ]
  },
  {
   "q": "Find the perpendicular distance from $(1, 1, 1)$ to the plane $2x - y + 2z = 10$.",
   "steps": [
    "\\dfrac{|2(1) - 1 + 2(1) - 10|}{\\sqrt{4 + 1 + 4}}",
    "= \\dfrac{|-7|}{3} = \\tfrac73"
   ],
   "a": "\\tfrac73",
   "say": [
    "Write the plane with zero on the right, put in the point, and divide by the length of the normal.",
    "The top is the modulus of minus seven, and the bottom is three, so the distance is seven thirds."
   ]
  }
 ]
});

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  const deg = d => d * Math.PI / 180, dir = (d, r) => [+(r * Math.cos(deg(d))).toFixed(3), +(r * Math.sin(deg(d))).toFixed(3)];
  EL.lec.specs['fm-vectors'].video = {asks: 2, scenes: [
    {part: 'The equation of a line', k: [0, 1], layout: 'split', figure: {view: [-0.8, 6.2, -0.8, 4.2], axes: true, grid: true, equal: true}, beats: [
      B("So today, we're going to describe lines and planes in three dimensions, and measure the angles and distances between them. And by the end, you'll be able to find where a line pierces a plane, whether two lines meet, and how far a point is from a line or a plane.", [{title: 'Lines in three dimensions'}, {draw: [{line: [[1, 1], [3, 2]], color: 'muted', id: 'pl'}, {point: [1, 1], color: 'muted', id: 'p0'}]}]),
      B("Here's the first puzzle. In two dimensions, a line is y equals m x plus c. But in three dimensions there's no single gradient. So how do we describe a line?", [{math: R`y = mx + c`, id: 'ymx'}, {draw: [{seg: [[1, 1], [3, 1], [3, 2]], dashed: true, color: 'pink', id: 'gt'}, {label: [3.2, 1.5], text: R`$m = \tfrac12$`, anchor: 'e', color: 'pink', id: 'gm'}]}]),
      B("Think of giving directions. Start at a point, A. Then say which way to walk. Every point on the line is where you get to after walking some amount in that direction.", [{fade: 'gt'}, {fade: 'gm'}, {fade: 'p0'}, {draw: [{point: [1, 1], label: R`$A$`}, {vector: [[0, 0], [1, 1]], color: 'blue', label: R`$\mathbf a$`}]}]),
      B("The direction is a vector, b. Walk lambda lots of b from A. As lambda changes, you slide along the line, forwards for positive lambda, and backwards for negative.", [{draw: [{vector: [[1, 1], [3, 2]], color: 'yellow', id: 'lb', label: R`$\lambda\mathbf b$`}, {point: [3, 2], id: 'R', label: R`$R$`}]}, {animate: {id: 'lb', to: {vector: [[1, 1], [5, 3]]}, dur: 2}, at: 1}, {animate: {id: 'R', to: {point: [5, 3]}, dur: 2}, at: 1}]),
      B("So the position vector of any point on the line is a plus lambda b. That works in three dimensions just as well as two.", [{math: R`\mathbf r = \mathbf a + \lambda\mathbf b`, id: 'res'}, {box: 'res'}], {t: R`$\mathbf r = \mathbf a + \lambda\mathbf b$.`, pause: 1.4}),
      B("There's a second way to write it. Write out the three components, and make lambda the subject of each one.", [{math: R`x = a_1 + \lambda b_1 \ \Rightarrow\ \lambda = \frac{x - a_1}{b_1}`, id: 'c1'}]),
      B("Every component gives the same lambda, so set them all equal. That's the Cartesian form. The numbers underneath are the direction, and the numbers being taken away give a point.", [{math: R`\frac{x - a_1}{b_1} = \frac{y - a_2}{b_2} = \frac{z - a_3}{b_3}`, id: 'cart'}, {box: 'cart'}], {pause: 1.4}),
      B("Let's find the line through A, two, minus one, three, and B, four, nought, one. The direction is B minus A: two, one, minus two.", [{clear: 'board'}, {title: 'Example'}, {math: R`\mathbf b = \overrightarrow{AB} = \begin{pmatrix} 4 - 2 \\ 0 + 1 \\ 1 - 3 \end{pmatrix} = \begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}`, id: 'e1'}]),
      B("Start at A, and walk along that direction.", [{math: R`\mathbf r = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("In Cartesian form, take away the point on top and put the direction underneath. Careful: y minus minus one is y plus one.", [{math: R`\frac{x - 2}{2} = \frac{y + 1}{1} = \frac{z - 3}{-2}`, id: 'e3'}]),
      B("Does the point eight, two, minus three lie on this line? From x, two plus two lambda equals eight, so lambda is three. Then y is minus one plus three, two. And z is three minus six, minus three. All three agree, so yes.", [{math: R`\lambda = 3: \ (2 + 6,\ -1 + 3,\ 3 - 6) = (8, 2, -3)`, id: 'e4'}], {t: R`$\lambda = 3$ gives $(8, 2, -3)$: on the line.`}),
      B("Your turn. Pause the video, and write the line x plus one over three equals y minus four over minus two equals z over five in vector form.", [{clear: 'board'}, {try: R`Pause the video and try: write $\dfrac{x + 1}{3} = \dfrac{y - 4}{-2} = \dfrac z5$ in vector form.`, seconds: 25}], {t: R`Your turn: write $\frac{x + 1}{3} = \frac{y - 4}{-2} = \frac z5$ in vector form.`}),
      B("The point is minus one, four, nought: x plus one means x minus minus one, and z on its own means z minus nought. The direction is three, minus two, five.", [{answer: R`\mathbf r = \begin{pmatrix} -1 \\ 4 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 3 \\ -2 \\ 5 \end{pmatrix}`}], {pause: 1.4}),
      B("The mistake is reading the point with the wrong signs. x plus one on top gives an x coordinate of minus one, not plus one.", [{title: 'The common mistake'}, {math: R`\text{point } (1, -4, 0)`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{point } (-1, 4, 0)`, id: 'good'}]),
      B("So here's the takeaway. A line is a point plus lambda times a direction. In Cartesian form, the direction sits underneath, and the point is what's taken away.", [{text: R`$\mathbf r = \mathbf a + \lambda\mathbf b$; Cartesian: $\frac{x - a_1}{b_1} = \frac{y - a_2}{b_2} = \frac{z - a_3}{b_3}$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The scalar product and the angle between lines', k: [3, 4], layout: 'split', figure: {view: [-2.4, 3.6, -0.6, 3.2], axes: false, grid: false, equal: true}, beats: [
      B("Before planes, we need one tool: the scalar product. It turns two vectors into a single number, and that number tells you the angle between them.", [{title: 'The scalar product'}, {draw: [{vector: [[0, 0], [3, 0]], color: 'blue', label: R`$\mathbf a$`, id: 'va'}, {vector: [[0, 0], dir(40, 2.5)], color: 'yellow', id: 'b', label: R`$\mathbf b$`}]}]),
      B("Here's the definition. Multiply matching components, and add them up.", [{math: R`\mathbf a \cdot \mathbf b = a_1b_1 + a_2b_2 + a_3b_3`, id: 'def'}], {t: R`$\mathbf a \cdot \mathbf b = a_1b_1 + a_2b_2 + a_3b_3$.`}),
      B("And here's the surprise: it also equals the two lengths, times cos of the angle between them.", [{math: R`\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta`, id: 'res'}, {box: 'res'}], {t: R`$\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta$.`, pause: 1.4}),
      B("Watch what that means. Keep a fixed, and turn b. While the angle is acute, cos is positive, so the scalar product is positive.", [{highlight: 'b'}, {draw: {label: [-1.3, 2.7], text: R`$\mathbf a \cdot \mathbf b > 0$`, id: 's1'}}]),
      B("At ninety degrees, cos is zero, so the scalar product is zero. Past ninety, it turns negative.", [{animate: {id: 'b', to: {vector: [[0, 0], dir(90, 2.5)]}, dur: 1.6}}, {fade: 's1', at: 0.2}, {draw: {label: [-1.3, 2.7], text: R`$\mathbf a \cdot \mathbf b = 0$`, id: 's2'}, at: 1.6}, {animate: {id: 'b', to: {vector: [[0, 0], dir(135, 2.5)]}, dur: 1.6}, at: 2.6}, {fade: 's2', at: 2.8}, {draw: {label: [1.3, 2.7], text: R`$\mathbf a \cdot \mathbf b < 0$`, id: 's3'}, at: 4.2}]),
      B("So here's the quickest test there is. Two vectors are perpendicular exactly when their scalar product is zero.", [{math: R`\mathbf a \perp \mathbf b \iff \mathbf a \cdot \mathbf b = 0`, id: 'perp'}, {box: 'perp'}], {t: R`Perpendicular exactly when $\mathbf a \cdot \mathbf b = 0$.`, pause: 1.2}),
      B("Why do the two formulas agree? Use the cosine rule on the triangle made by a, b and a minus b. The side opposite theta has length a minus b.", [{clear: 'board'}, {title: 'Why it is true'}, {math: R`|\mathbf a - \mathbf b|^2 = |\mathbf a|^2 + |\mathbf b|^2 - 2|\mathbf a||\mathbf b|\cos\theta`, id: 'w1'}, {fade: 's3'}, {animate: {id: 'b', to: {vector: [[0, 0], dir(55, 2.5)]}, dur: 1.2}}, {draw: [{seg: [dir(55, 2.5), [3, 0]], color: 'pink', dashed: true, id: 'amb', label: R`$\mathbf a - \mathbf b$`}, {angle: [[3, 0], [0, 0], dir(55, 2.5)], label: R`$\theta$`, id: 'th'}]}]),
      B("Now expand the left side in components. a one minus b one, squared, and so on, gives the lengths squared, minus twice the sum of the products a one b one and so on.", [{math: R`\sum (a_i - b_i)^2 = |\mathbf a|^2 + |\mathbf b|^2 - 2\sum a_ib_i`, id: 'w2'}]),
      B("Compare the two. The sum of the products must equal the lengths times cos theta. So the two definitions are the same number.", [{math: R`\sum a_ib_i = |\mathbf a||\mathbf b|\cos\theta`, id: 'w3'}, {box: 'w3'}], {pause: 1.2}),
      B("The angle between two lines is the angle between their direction vectors. Find the angle between the lines with directions two, minus one, two, and one, one, four.", [{clear: 'board'}, {title: 'Example'}, {math: R`\begin{pmatrix} 2 \\ -1 \\ 2 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 1 \\ 4 \end{pmatrix} = 2 - 1 + 8 = 9`, id: 'e1'}, {fade: 'amb'}, {fade: 'th'}]),
      B("The lengths: root of four plus one plus four is three. Root of one plus one plus sixteen is root eighteen, three root two.", [{math: R`|\mathbf b_1| = 3, \quad |\mathbf b_2| = \sqrt{18} = 3\sqrt2`, id: 'e2'}]),
      B("So cos theta is nine over nine root two, which is one over root two. The angle is forty-five degrees.", [{math: R`\cos\theta = \frac{9}{9\sqrt2} = \frac1{\sqrt2} \Rightarrow \theta = 45^\circ`, id: 'e3'}, {box: 'e3'}, {animate: {id: 'b', to: {vector: [[0, 0], dir(45, 2.5)]}, dur: 1.2}}, {draw: {angle: [[3, 0], [0, 0], dir(45, 2.5)], label: R`$45^\circ$`, id: 'a45'}, at: 1.4}], {pause: 1.2}),
      B("And for the acute angle between lines, take the modulus of the scalar product, so cos theta is never negative.", [{math: R`\cos\theta = \frac{|\mathbf b_1 \cdot \mathbf b_2|}{|\mathbf b_1||\mathbf b_2|}`, id: 'ac'}]),
      B("Your turn. Pause the video. Show that three, minus two, one is perpendicular to one, two, one. Then find the angle between one, nought, one and nought, one, one.", [{clear: 'board'}, {try: R`Pause the video and try: is $\begin{pmatrix} 3 \\ -2 \\ 1 \end{pmatrix} \perp \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}$? Find the angle between $\begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ and $\begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$.`, seconds: 30}], {t: R`Your turn: show $(3, -2, 1) \perp (1, 2, 1)$, and find the angle between $(1, 0, 1)$ and $(0, 1, 1)$.`}),
      B("Three minus four plus one is zero, so they're perpendicular. For the second, the scalar product is one, and both lengths are root two. So cos theta is a half, and the angle is sixty degrees.", [{answer: R`3 - 4 + 1 = 0;\ \cos\theta = \tfrac12,\ \theta = 60^\circ`}, {fade: 'a45'}, {animate: {id: 'b', to: {vector: [[0, 0], dir(60, 2.5)]}, dur: 1.2}}, {draw: {angle: [[3, 0], [0, 0], dir(60, 2.5)], label: R`$60^\circ$`}, at: 1.4}], {pause: 1.4}),
      B("The mistake is using the position vectors of points on the lines. The angle between lines comes from their directions only.", [{title: 'The common mistake'}, {text: R`Angle between $\mathbf r = \mathbf a_1 + \lambda\mathbf b_1$ and $\mathbf r = \mathbf a_2 + \mu\mathbf b_2$ from $\mathbf a_1 \cdot \mathbf a_2$`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. The scalar product is the lengths times cos theta. It gives angles, and zero means perpendicular.", [{text: R`$\mathbf a \cdot \mathbf b = |\mathbf a||\mathbf b|\cos\theta$; zero means perpendicular.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The equation of a plane', k: [0, 2, 4], layout: 'split', figure: {view: [-3.2, 3.2, -0.8, 2.8], axes: false, grid: false, equal: true}, beats: [
      B("Now planes. A line needs a point and a direction. What fixes a plane? It can't be one direction, because a plane spreads out in many directions at once.", [{title: 'Planes'}, {draw: {poly: [[-2.8, 0.2], [1.6, 0.2], [2.8, 1.4], [-1.6, 1.4]], fill: true, color: 'green', id: 'pp'}}]),
      B("Here's the trick. Look at a plane edge-on, so it looks like a line. There's one direction that sticks straight out of it. That's the normal, n.", [{animate: {id: 'pp', to: {poly: [[-3, 0], [3, 0], [3, 0.01], [-3, 0.01]]}, dur: 1.4}}, {fade: 'pp', at: 1.6}, {draw: [{line: [[-3, 0], [3, 0]], color: 'green', label: 'plane', labelAt: 0.1}, {point: [-0.6, 0], label: R`$A$`}, {vector: [[-0.6, 0], [-0.6, 2]], color: 'yellow', label: R`$\mathbf n$`}], at: 1.6}]),
      B("Now take any point R on the plane. The vector from A to R lies flat in the plane. So it's perpendicular to n, wherever R is.", [{draw: [{vector: [[-0.6, 0], [1.6, 0]], color: 'pink', id: 'AR', label: R`$\mathbf r - \mathbf a$`}, {point: [1.6, 0], id: 'R', label: R`$R$`}]}, {animate: {id: 'AR', to: {vector: [[-0.6, 0], [2.6, 0]]}, dur: 1.6}, at: 1}, {animate: {id: 'R', to: {point: [2.6, 0]}, dur: 1.6}, at: 1}]),
      B("Perpendicular means the scalar product is zero. So r minus a, dot n, is zero. Multiply out, and r dot n equals a dot n.", [{math: R`(\mathbf r - \mathbf a) \cdot \mathbf n = 0 \ \Rightarrow\ \mathbf r \cdot \mathbf n = \mathbf a \cdot \mathbf n`, id: 'res'}, {box: 'res'}], {t: R`$(\mathbf r - \mathbf a) \cdot \mathbf n = 0$, so $\mathbf r \cdot \mathbf n = \mathbf a \cdot \mathbf n$.`, pause: 1.4}),
      B("Write r as x, y, z, and n as a, b, c. Then the left side is a x plus b y plus c z. So the Cartesian equation is a x plus b y plus c z equals d, and the coefficients are a normal. You can read it straight off.", [{math: R`ax + by + cz = d, \quad \mathbf n = \begin{pmatrix} a \\ b \\ c \end{pmatrix}`, id: 'cart'}]),
      B("There's also a parametric form. From a point, you can walk in two different directions in the plane, b and c. So r equals a plus lambda b plus mu c.", [{math: R`\mathbf r = \mathbf a + \lambda\mathbf b + \mu\mathbf c`, id: 'par'}], {t: R`$\mathbf r = \mathbf a + \lambda\mathbf b + \mu\mathbf c$.`}),
      B("Let's find the plane through one, two, minus one, with normal three, minus one, two. The right side is a dot n: three minus two minus two, minus one.", [{clear: 'board'}, {title: 'Example 1'}, {math: R`\mathbf r \cdot \begin{pmatrix} 3 \\ -1 \\ 2 \end{pmatrix} = 3 - 2 - 2 = -1`, id: 'e1'}]),
      B("So in Cartesian form, it's three x minus y plus two z equals minus one.", [{math: R`3x - y + 2z = -1`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("Now the other way. Turn r equals one, nought, two, plus lambda one, one, nought, plus mu nought, one, minus one, into Cartesian form. We need a normal: a vector perpendicular to both directions.", [{clear: 'all'}, {title: 'Example 2'}, {math: R`\mathbf n \cdot \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix} = 0, \quad \mathbf n \cdot \begin{pmatrix} 0 \\ 1 \\ -1 \end{pmatrix} = 0`, id: 'f1'}, {draw: [{poly: [[-2.8, 0], [1.4, 0], [2.8, 1.3], [-1.4, 1.3]], fill: true, color: 'green'}, {vector: [[-0.6, 0.55], [1.2, 0.55]], color: 'blue', label: R`$\mathbf b$`}, {vector: [[-0.6, 0.55], [0.3, 1.15]], color: 'pink', label: R`$\mathbf c$`}]}]),
      B("Call the normal p, q, r. Then p plus q is zero, and q minus r is zero. Choose q equals minus one: then p is one and r is minus one.", [{math: R`\mathbf n = \begin{pmatrix} 1 \\ -1 \\ -1 \end{pmatrix}`, id: 'f2'}, {draw: {vector: [[-0.6, 0.55], [-0.6, 2.6]], color: 'yellow', label: R`$\mathbf n$`}}]),
      B("Then d is the point dotted with the normal: one, minus nought, minus two. Minus one. So the plane is x minus y minus z equals minus one.", [{math: R`x - y - z = -1`, id: 'f3'}, {box: 'f3'}], {pause: 1.2}),
      B("And the angle between two planes? Tilt one plane, and its normal tilts by the same amount. So it's the angle between the normals.", [{clear: 'all'}, {title: 'The angle between planes'}, {math: R`\cos\theta = \frac{|\mathbf n_1 \cdot \mathbf n_2|}{|\mathbf n_1||\mathbf n_2|}`, id: 'ang'}, {box: 'ang'}, {draw: [{seg: [[-2.8, 0.6], [2.8, 0.6]], color: 'green'}, {vector: [[0, 0.6], [0, 2.4]], color: 'yellow', label: R`$\mathbf n_1$`, anchor: 'e'}, {seg: [[-1.8, 0.6], [1.8, 0.6]], color: 'blue', id: 'P2'}, {vector: [[0, 0.6], [0, 2.4]], color: 'pink', id: 'N2'}]}, {animate: {id: 'P2', to: {seg: [[-1.8, -0.66], [1.8, 1.86]]}, dur: 1.6}, at: 2}, {animate: {id: 'N2', to: {vector: [[0, 0.6], [-1.03, 2.07]]}, dur: 1.6}, at: 2}, {draw: [{angle: [[1.6, 0.6], [0, 0.6], [1.31, 1.52]], label: R`$\theta$`}, {angle: [[0, 1.8], [0, 0.6], [-0.69, 1.58]], label: R`$\theta$`, color: 'pink'}], at: 3.8}], {pause: 1.2}),
      B("For two x plus y minus z equals four, and x minus y plus two z equals one, the normals have scalar product two minus one minus two, minus one. Both have length root six.", [{math: R`\cos\theta = \frac{|-1|}{\sqrt6\sqrt6} = \frac16 \Rightarrow \theta = 80.4^\circ`, id: 'g1'}, {box: 'g1'}], {t: R`$\cos\theta = \frac16$, so $\theta = 80.4^\circ$.`, pause: 1.2}),
      B("Your turn. Pause the video, and find the acute angle between the planes x plus y equals three, and y plus z equals one.", [{clear: 'board'}, {try: R`Pause the video and try: the acute angle between $x + y = 3$ and $y + z = 1$.`, seconds: 25}], {t: R`Your turn: the acute angle between $x + y = 3$ and $y + z = 1$.`}),
      B("The normals are one, one, nought and nought, one, one. Their scalar product is one, and each has length root two. So cos theta is a half, and the angle is sixty degrees.", [{answer: R`\cos\theta = \tfrac12,\ \theta = 60^\circ`}], {pause: 1.4}),
      B("The mistake is reading the normal from the wrong numbers, like using the right-hand side. The normal is the coefficients of x, y and z, and d plays no part in the angle.", [{title: 'The common mistake'}, {text: R`$x + y = 3$: normal $\begin{pmatrix} 1 \\ 1 \\ 3 \end{pmatrix}$`, id: 'bad'}, {strike: 'bad'}, {text: R`normal $\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$`, id: 'good'}]),
      B("So here's the takeaway. A plane is fixed by a point and a normal: r dot n equals a dot n. The coefficients are the normal, and angles between planes come from the normals.", [{text: R`$\mathbf r \cdot \mathbf n = \mathbf a \cdot \mathbf n$; the coefficients of $ax + by + cz = d$ are a normal.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The angle between a line and a plane', k: [5], layout: 'split', figure: {view: [-3, 3, -0.6, 3], axes: false, grid: false, equal: true}, beats: [
      B("The angle between a line and a plane is the odd one out. It uses sine, not cos. Let's see why, so you never have to memorise it.", [{title: 'A line and a plane'}, {draw: [{poly: [[-2.8, 0.2], [1.6, 0.2], [2.8, 1.3], [-1.6, 1.3]], fill: true, color: 'green', id: 'pp'}, {seg: [[-1.6, 2.8], [0, 0.75]], color: 'blue', id: 'pl'}, {point: [0, 0.75], id: 'pt'}]}]),
      B("Look at the plane edge-on, with its normal standing straight up. A line comes in, slanting, and meets the plane.", [{fade: 'pp'}, {fade: 'pl'}, {fade: 'pt'}, {draw: [{line: [[-3, 0], [3, 0]], color: 'green', label: 'plane', labelAt: 0.1}, {vector: [[0, 0], [0, 2.6]], color: 'yellow', label: R`$\mathbf n$`}, {seg: [[0, 0], dir(35, 3)], color: 'blue', id: 'L', label: 'line'}]}]),
      B("The angle we want is between the line and the plane: theta, down at the bottom.", [{draw: {angle: [[2, 0], [0, 0], dir(35, 2)], label: R`$\theta$`, id: 'th'}}]),
      B("But the scalar product gives the angle between the line and the normal. Call it phi. Since the normal is at ninety degrees to the plane, phi is ninety minus theta.", [{draw: {angle: [dir(35, 2), [0, 0], [0, 2]], label: R`$\phi$`, color: 'pink', id: 'ph'}}, {math: R`\phi = 90^\circ - \theta`, id: 'phi'}], {t: R`$\phi = 90^\circ - \theta$.`}),
      B("And cos of ninety minus theta is sine theta. So the scalar product of the line's direction with the normal gives sine theta, not cos.", [{math: R`\sin\theta = \frac{|\mathbf b \cdot \mathbf n|}{|\mathbf b||\mathbf n|}`, id: 'res'}, {box: 'res'}], {t: R`$\sin\theta = \dfrac{|\mathbf b \cdot \mathbf n|}{|\mathbf b||\mathbf n|}$.`, pause: 1.4}),
      B("Here's a check. If the line lies flat in the plane, it's perpendicular to the normal. The scalar product is zero, so sine theta is zero, and theta is zero. Exactly right.", [{fade: 'th'}, {fade: 'ph'}, {animate: {id: 'L', to: {seg: [[0, 0], [3, 0]]}, dur: 1.6}}]),
      B("And why the modulus? A line has two directions, b and minus b. One gives a positive scalar product and the other a negative one. Taking the size makes the answer the same either way, and keeps theta between nought and ninety degrees.", [{animate: {id: 'L', to: {seg: [[0, 0], dir(35, 3)]}, dur: 1.2}}, {draw: [{vector: [[0, 0], dir(35, 1.6)], color: 'white', label: R`$\mathbf b$`, id: 'vb'}, {vector: [[0, 0], dir(215, 0.85)], color: 'pink', label: R`$-\mathbf b$`, anchor: 'w', id: 'vmb'}], at: 1.3}, {text: R`$|\mathbf b \cdot \mathbf n|$: either direction gives the same $\theta$.`, tone: 'muted'}]),
      B("Let's find the angle between a line with direction one, nought, one, and the plane x plus two y plus two z equals five.", [{clear: 'board'}, {title: 'Example'}, {math: R`\mathbf b \cdot \mathbf n = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix} \cdot \begin{pmatrix} 1 \\ 2 \\ 2 \end{pmatrix} = 1 + 0 + 2 = 3`, id: 'e1'}]),
      B("The lengths are root two and three.", [{math: R`|\mathbf b| = \sqrt2, \quad |\mathbf n| = 3`, id: 'e2'}]),
      B("So sine theta is three over three root two, which is one over root two. The angle is forty-five degrees.", [{math: R`\sin\theta = \frac{3}{3\sqrt2} = \frac1{\sqrt2} \Rightarrow \theta = 45^\circ`, id: 'e3'}, {box: 'e3'}, {fade: 'vb'}, {fade: 'vmb'}, {animate: {id: 'L', to: {seg: [[0, 0], dir(45, 3)]}, dur: 1.2}}, {draw: {angle: [[2, 0], [0, 0], dir(45, 2)], label: R`$45^\circ$`}, at: 1.4}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the angle between a line with direction two, one, minus two, and the plane z equals nought.", [{clear: 'board'}, {try: R`Pause the video and try: direction $\begin{pmatrix} 2 \\ 1 \\ -2 \end{pmatrix}$, plane $z = 0$.`, seconds: 25}], {t: R`Your turn: the angle between direction $(2, 1, -2)$ and the plane $z = 0$.`}),
      B("The normal to z equals nought is nought, nought, one. The scalar product is minus two, so take its size, two. The direction has length three. Sine theta is two thirds, so theta is forty-one point eight degrees.", [{answer: R`\sin\theta = \tfrac23,\ \theta = 41.8^\circ`}], {pause: 1.4}),
      B("The mistake is using cos, which gives forty-eight point two degrees. That's the angle with the normal, not with the plane.", [{title: 'The common mistake'}, {math: R`\cos\theta = \tfrac23 \Rightarrow \theta = 48.2^\circ`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Line and plane: the scalar product with the normal gives sine, because the normal is at ninety degrees to the plane.", [{text: R`Line and plane: $\sin\theta = \frac{|\mathbf b \cdot \mathbf n|}{|\mathbf b||\mathbf n|}$. Sketch it every time.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Do two lines meet? Skew lines', k: [6, 7], layout: 'split', figure: {view: [-3, 3, -2.4, 2.4], axes: false, grid: false, equal: true}, beats: [
      B("In two dimensions, two lines either meet, or they're parallel. In three dimensions, there's a third possibility.", [{title: 'Do two lines meet?'}, {draw: [{seg: [[-2.8, -1.2], [-0.6, 0.8]], color: 'muted', id: 'q1'}, {seg: [[-2.8, 0.8], [-0.6, -1.2]], color: 'muted', id: 'q2'}, {label: [-1.7, 1.3], text: 'meet', id: 'q3'}, {seg: [[0.6, -1.2], [2.8, 0.2]], color: 'muted', id: 'q4'}, {seg: [[0.6, -0.4], [2.8, 1]], color: 'muted', id: 'q5'}, {label: [1.7, 1.6], text: 'parallel', id: 'q6'}]}]),
      B("Think of a road crossing over a railway on a bridge. From above, they seem to cross.", [{fade: 'q1'}, {fade: 'q2'}, {fade: 'q3'}, {fade: 'q4'}, {fade: 'q5'}, {fade: 'q6'}, {draw: [{line: [[-2, -1.6], [2, 1.6]], color: 'blue', label: 'road'}, {line: [[-2, 1.4], [2, -1.4]], color: 'yellow', label: 'railway'}]}]),
      B("But they never actually meet, because the road is higher up. And they aren't parallel either. Lines like that are called skew.", [{draw: {label: [0, -0.6], text: 'road above, railway below', id: 'ab'}}, {text: 'Skew: not parallel, and never meet.', tone: 'accent', id: 'sk'}, {box: 'sk'}], {pause: 1.2}),
      B("So how do we test two lines? Set their position vectors equal, using lambda on one and mu on the other. That gives three equations, one for each component, but only two unknowns.", [{math: R`\mathbf a_1 + \lambda\mathbf b_1 = \mathbf a_2 + \mu\mathbf b_2`, id: 'm1'}]),
      B("Solve two of the equations for lambda and mu. Then check the third. If it works, the lines meet. If it doesn't, and the directions aren't parallel, they're skew.", [{list: [R`Solve two components for $\lambda$, $\mu$`, 'Check the third', 'Works: they meet. Fails: skew (or parallel)']}, {highlight: 'm1'}]),
      B("Why check the third? Two equations in two unknowns can almost always be solved. The third one is the real test: it's the height that tells you if the road and the railway are at the same level.", [{highlight: 'ab'}, {draw: [{point: [0, 0], color: 'pink'}, {label: [0.25, 0.35], text: R`$z$ differs`, anchor: 'e', color: 'pink'}]}]),
      B("Let's test these two lines. One, two, nought, plus lambda one, minus one, one. And three, minus two, minus two, plus mu nought, one, two.", [{clear: 'all'}, {title: 'Example'}, {math: R`\begin{pmatrix} 1 + \lambda \\ 2 - \lambda \\ \lambda \end{pmatrix} = \begin{pmatrix} 3 \\ -2 + \mu \\ -2 + 2\mu \end{pmatrix}`, id: 'e1'}, {draw: [{line: [[-2.4, -1.2], [2.4, 1.2]], color: 'blue', label: R`$\lambda$`}, {line: [[-1.6, 1.8], [1.6, -1.8]], color: 'yellow', label: R`$\mu$`}]}]),
      B("The x components give one plus lambda equals three, so lambda is two. Then the y components: two minus two is nought, so minus two plus mu is nought, and mu is two.", [{math: R`\lambda = 2, \quad \mu = 2`, id: 'e2'}]),
      B("Now the check. The z components: lambda is two, and minus two plus two mu is two. They agree, so the lines meet.", [{math: R`z: \ 2 = -2 + 4 \ \checkmark`, id: 'e3'}]),
      B("Put lambda equals two into the first line to get the point: three, nought, two.", [{math: R`(3, 0, 2)`, id: 'e4'}, {box: 'e4'}, {draw: {point: [0, 0], label: R`$(3, 0, 2)$`, anchor: 'e'}}], {pause: 1.2}),
      B("Your turn. Pause the video. Show that the first line, and the line nought, one, five, plus mu one, one, nought, are skew.", [{clear: 'all'}, {try: R`Pause the video and try: show $\mathbf r = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 1 \\ -1 \\ 1 \end{pmatrix}$ and $\mathbf r = \begin{pmatrix} 0 \\ 1 \\ 5 \end{pmatrix} + \mu\begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$ are skew.`, seconds: 40}], {t: R`Your turn: show the lines through $(1, 2, 0)$ with direction $(1, -1, 1)$ and through $(0, 1, 5)$ with direction $(1, 1, 0)$ are skew.`}),
      B("From x and y, one plus lambda equals mu, and two minus lambda equals one plus mu. So lambda is nought and mu is one. But z gives nought on one side and five on the other. They don't meet. And the directions aren't multiples of each other, so they're skew.", [{answer: R`\lambda = 0,\ \mu = 1;\ z: 0 \ne 5;\ \text{not parallel, so skew}`}], {pause: 1.4}),
      B("The mistake is to stop after solving two equations, and announce that the lines meet. Without the third check, any two lines would seem to meet.", [{title: 'The common mistake'}, {text: R`Found $\lambda$ and $\mu$, so the lines meet.`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Set the lines equal, solve two components, and always check the third. Not parallel and no solution means skew.", [{text: 'Solve two components, check the third. No solution and not parallel: skew.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Where a line meets a plane', k: [8], layout: 'split', figure: {view: [-3, 3, -1.6, 2.6], axes: false, grid: false, equal: true}, beats: [
      B("Where does a line pierce a plane? Think of an arrow flying at a wall. Where does it hit?", [{title: 'A line meets a plane'}, {draw: [{seg: [[1.6, -1.4], [1.6, 2.4]], color: 'green', id: 'wl', label: 'wall'}, {vector: [[-2.6, 0.2], [1.55, 0.7]], color: 'blue', id: 'ar'}]}]),
      B("Here's the plane edge-on, and a line coming down through it. A point slides along the line as lambda changes.", [{fade: 'wl'}, {fade: 'ar'}, {draw: [{line: [[-3, 0], [3, 0]], color: 'green', label: 'plane', labelAt: 0.1}, {line: [[-1.6, 2.2], [1.2, -1.3]], color: 'blue', id: 'ln'}, {point: [-1.6, 2.2], id: 'P', label: R`$\lambda$`}]}]),
      B("Only one value of lambda puts the point on the plane. So here's the method: write a general point of the line in terms of lambda, and put it into the plane's equation.", [{animate: {id: 'P', to: {point: [0.16, 0]}, dur: 2}}, {math: R`\mathbf r = \mathbf a + \lambda\mathbf b \text{ into the plane}`, id: 'res'}, {box: 'res'}], {t: R`Substitute $\mathbf r = \mathbf a + \lambda\mathbf b$ into the plane's equation.`, pause: 1.2}),
      B("That gives one equation in lambda. Solve it, then put lambda back into the line to get the point.", [{math: R`\lambda = \ldots \ \Rightarrow\ \text{point } \mathbf a + \lambda\mathbf b`, id: 'st'}, {highlight: 'P'}]),
      B("Let's do it. The line two, one, minus one, plus lambda one, two, three, and the plane x minus y plus two z equals nine.", [{clear: 'board'}, {title: 'Example'}, {math: R`(2 + \lambda) - (1 + 2\lambda) + 2(-1 + 3\lambda) = 9`, id: 'e1'}]),
      B("Collect it up. The constants make minus one, and the lambdas make five lambda. So minus one plus five lambda is nine, and lambda is two.", [{math: R`-1 + 5\lambda = 9 \Rightarrow \lambda = 2`, id: 'e2'}]),
      B("Put lambda equals two back into the line: four, five, five.", [{math: R`(2 + 2,\ 1 + 4,\ -1 + 6) = (4, 5, 5)`, id: 'e3'}, {box: 'e3'}, {draw: {label: [0.35, 0.3], text: R`$(4, 5, 5)$`, anchor: 'e'}}], {pause: 1.2}),
      B("Check it in the plane: four minus five plus ten is nine. Good.", [{math: R`4 - 5 + 2(5) = 9 \ \checkmark`, id: 'ck'}]),
      B("But what if lambda disappears? Try the line through the origin with direction one, one, nought, and the same plane. Substituting gives lambda minus lambda, plus nought, equals nine. That's nought equals nine.", [{clear: 'all'}, {math: R`\lambda - \lambda + 0 = 9 \ \Rightarrow\ 0 = 9`, id: 'p1'}, {draw: [{line: [[-3, 0], [3, 0]], color: 'green', label: 'plane', labelAt: 0.1}, {line: [[-3, 1.4], [3, 1.4]], color: 'blue', label: R`$\mathbf b \cdot \mathbf n = 0$`, labelAt: 0.75}, {vector: [[1.6, 0], [1.6, 1]], color: 'yellow', label: R`$\mathbf n$`}]}]),
      B("That's impossible, so there's no intersection. The direction is perpendicular to the normal, so the line runs parallel to the plane. If you got nought equals nought instead, the whole line would lie in the plane.", [{text: R`$\mathbf b \cdot \mathbf n = 0$: parallel to the plane (or lying in it).`, tone: 'accent', id: 'p2'}, {box: 'p2'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find where the line one, nought, two, plus lambda two, minus one, one, meets the plane three x plus y minus z equals nine.", [{clear: 'all'}, {try: R`Pause the video and try: where $\mathbf r = \begin{pmatrix} 1 \\ 0 \\ 2 \end{pmatrix} + \lambda\begin{pmatrix} 2 \\ -1 \\ 1 \end{pmatrix}$ meets $3x + y - z = 9$.`, seconds: 30}], {t: R`Your turn: where the line through $(1, 0, 2)$ with direction $(2, -1, 1)$ meets $3x + y - z = 9$.`}),
      B("Substituting gives one plus four lambda equals nine, so lambda is two. The point is five, minus two, four.", [{answer: R`\lambda = 2:\ (5, -2, 4)`}], {pause: 1.4}),
      B("The mistake is stopping at lambda equals two. Lambda isn't the answer. The question wants the point, so put it back into the line.", [{title: 'The common mistake'}, {text: R`Answer: $\lambda = 2$`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Substitute the general point into the plane, solve for lambda, and put it back. If lambda vanishes, the line is parallel to the plane.", [{text: R`Substitute, solve for $\lambda$, put it back. $\lambda$ vanishes: parallel.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The distance from a point to a plane', k: [9, 10], layout: 'split', figure: {view: [-3, 3, -0.8, 2.8], axes: false, grid: false, equal: true}, beats: [
      B("How far is a point from a plane? There are lots of routes from the point to the plane, so which distance do we mean?", [{title: 'Point to plane'}, {draw: [{line: [[-3, 0], [3, 0]], color: 'green', label: 'plane', labelAt: 0.1}, {point: [0, 2], label: R`$P$`}, {seg: [[0, 2], [-2.2, 0]], color: 'muted', dashed: true, id: 'r1'}, {seg: [[0, 2], [1.1, 0]], color: 'muted', dashed: true, id: 'r2'}, {seg: [[0, 2], [2.4, 0]], color: 'muted', dashed: true, id: 'r3'}]}]),
      B("Here's a point P above a plane. Watch the line from P to a point Q on the plane, as Q slides along.", [{fade: 'r1'}, {fade: 'r2'}, {fade: 'r3'}, {draw: [{seg: [[0, 2], [-2.4, 0]], color: 'pink', id: 'PQ'}, {point: [-2.4, 0], id: 'Q', label: R`$Q$`}]}, {animate: {id: 'PQ', to: {seg: [[0, 2], [0, 0]]}, dur: 2}, at: 0.8}, {animate: {id: 'Q', to: {point: [0, 0]}, dur: 2}, at: 0.8}]),
      B("It's shortest when Q is straight below P, so P Q is perpendicular to the plane. That's always what distance means: the shortest one, which meets at a right angle.", [{draw: {angle: [[1, 0], [0, 0], [0, 1]], right: true, id: 'ra'}}]),
      B("That's the idea behind all three distance problems: a point to a plane, a point to a line, and between two lines. Each uses a perpendicular.", [{list: ['point to plane', 'point to line', 'between two lines']}, {highlight: 'ra'}, {highlight: 'PQ'}]),
      B("For a point and a plane, there's a formula. Write the plane as n one x plus n two y plus n three z plus d equals nought. Put the point's coordinates into the left side, take the modulus, and divide by the length of the normal.", [{clear: 'board'}, {math: R`\frac{|n_1\alpha + n_2\beta + n_3\gamma + d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}`, id: 'res'}, {box: 'res'}], {t: R`Distance from $(\alpha, \beta, \gamma)$ to $n_1x + n_2y + n_3z + d = 0$ is $\dfrac{|n_1\alpha + n_2\beta + n_3\gamma + d|}{\sqrt{n_1^2 + n_2^2 + n_3^2}}$.`, pause: 1.4}),
      B("Why? Walk from P along the normal: P plus t n. The foot is where that hits the plane. Substitute: n dot P, plus t times the length of n squared, plus d, equals nought.", [{math: R`\mathbf n \cdot \mathbf p + t|\mathbf n|^2 + d = 0`, id: 'w1'}, {highlight: 'PQ'}, {draw: {label: [0.2, 1.1], text: R`$t\mathbf n$`, anchor: 'e', id: 'tn'}}]),
      B("So t is minus n dot P plus d, over the length of n squared. And the distance walked is t times the length of n. One length of n cancels, leaving the formula.", [{math: R`\text{distance} = |t||\mathbf n| = \frac{|\mathbf n \cdot \mathbf p + d|}{|\mathbf n|}`, id: 'w2'}, {box: 'w2'}], {pause: 1.2}),
      B("Let's find the distance from two, minus one, three to the plane two x minus two y plus z equals four. First, move the four across: two x minus two y plus z minus four equals nought.", [{clear: 'board'}, {title: 'Example'}, {math: R`2x - 2y + z - 4 = 0`, id: 'e1'}]),
      B("Substitute the point: four plus two plus three minus four. That's five. The normal has length root of four plus four plus one, which is three.", [{math: R`\frac{|4 + 2 + 3 - 4|}{\sqrt{4 + 4 + 1}} = \frac53`, id: 'e2'}, {box: 'e2'}, {fade: 'tn'}, {draw: {label: [-0.2, 1.1], text: R`$\tfrac53$`, anchor: 'w'}}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the distance from one, one, two to the plane x plus two y minus two z plus three equals nought.", [{clear: 'board'}, {try: R`Pause the video and try: the distance from $(1, 1, 2)$ to $x + 2y - 2z + 3 = 0$.`, seconds: 25}], {t: R`Your turn: the distance from $(1, 1, 2)$ to $x + 2y - 2z + 3 = 0$.`}),
      B("One plus two minus four plus three is two. The normal has length three. So the distance is two thirds.", [{answer: R`\frac{|1 + 2 - 4 + 3|}{3} = \frac23`}], {pause: 1.4}),
      B("The mistake is not moving d across first. Using plus four instead of minus four gives thirteen thirds, which is wrong.", [{title: 'The common mistake'}, {math: R`\frac{|4 + 2 + 3 + 4|}{3} = \frac{13}3`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Get nought on the right, substitute the point, take the modulus, and divide by the length of the normal.", [{text: 'Zero on the right, substitute, modulus, divide by $|\\mathbf n|$.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Distances from a point to a line, and between lines', k: [9, 11], layout: 'split', figure: {view: [-0.6, 5.4, -0.6, 3.6], axes: false, grid: false, equal: true}, beats: [
      B("Now a point and a line. There's no formula to learn here, just the perpendicular idea, used carefully.", [{title: 'Point to line, line to line'}, {draw: [{line: [[0, 0.4], [5, 1.9]], color: 'blue'}, {point: [2, 3], label: R`$P$`}]}]),
      B("Here's a line and a point P. Let F be a general point on the line, depending on lambda. Watch the distance P F as F slides.", [{draw: [{seg: [[2, 3], [0.3, 0.49]], color: 'pink', id: 'PF'}, {point: [0.3, 0.49], id: 'F', label: R`$F$`}]}, {animate: {id: 'PF', to: {seg: [[2, 3], [2.55, 1.165]]}, dur: 2}, at: 0.8}, {animate: {id: 'F', to: {point: [2.55, 1.165]}, dur: 2}, at: 0.8}]),
      B("It's shortest when P F is perpendicular to the line's direction. And perpendicular means the scalar product is zero. That gives an equation for lambda.", [{math: R`\overrightarrow{PF} \cdot \mathbf b = 0`, id: 'res'}, {box: 'res'}, {draw: {angle: [[2, 3], [2.55, 1.165], [4, 1.6]], right: true}}], {t: R`$\overrightarrow{PF} \cdot \mathbf b = 0$.`, pause: 1.2}),
      B("Let's find the distance from P, minus one, eight, one, to the line one, nought, minus one, plus lambda one, two, two. A general point F is one plus lambda, two lambda, minus one plus two lambda.", [{clear: 'board'}, {title: 'Example 1'}, {math: R`\overrightarrow{PF} = \begin{pmatrix} 2 + \lambda \\ 2\lambda - 8 \\ 2\lambda - 2 \end{pmatrix}`, id: 'e1'}]),
      B("Dot it with the direction one, two, two, and set it to zero. Two plus lambda, plus four lambda minus sixteen, plus four lambda minus four. That's nine lambda minus eighteen, so lambda is two.", [{math: R`(2 + \lambda) + 2(2\lambda - 8) + 2(2\lambda - 2) = 9\lambda - 18 = 0`, id: 'e2'}]),
      B("Then P F is four, minus four, two. Its length is root of sixteen plus sixteen plus four, root thirty-six, which is six.", [{math: R`\lambda = 2: \ \overrightarrow{PF} = \begin{pmatrix} 4 \\ -4 \\ 2 \end{pmatrix}, \ |\overrightarrow{PF}| = 6`, id: 'e3'}, {box: 'e3'}, {draw: {label: [2.45, 2.15], text: R`$6$`, anchor: 'e'}}], {pause: 1.2}),
      B("Two skew lines work the same way, with two moving points. The joining vector must be perpendicular to both directions. That gives two equations, one for lambda and one for mu.", [{clear: 'all'}, {title: 'Example 2'}, {math: R`\overrightarrow{PQ} \cdot \mathbf b_1 = 0, \quad \overrightarrow{PQ} \cdot \mathbf b_2 = 0`, id: 'f0'}, {draw: [{seg: [[0, 0.6], [5, 0.6]], color: 'blue', label: R`$\mathbf b_1$`, labelAt: 0.92}, {seg: [[0, 3], [5, 2.2]], color: 'yellow', label: R`$\mathbf b_2$`, labelAt: 0.92}]}]),
      B("Take nought, one, two, plus lambda one, one, nought, and three, minus one, three, plus mu nought, one, one. The vector from one general point to the other is three minus lambda, minus two plus mu minus lambda, one plus mu.", [{math: R`\overrightarrow{PQ} = \begin{pmatrix} 3 - \lambda \\ -2 + \mu - \lambda \\ 1 + \mu \end{pmatrix}`, id: 'f1'}, {draw: [{seg: [[1, 0.6], [3.8, 2.392]], color: 'pink', id: 'PQ'}, {point: [1, 0.6], id: 'P', label: R`$P$`, anchor: 's'}, {point: [3.8, 2.392], id: 'Q', label: R`$Q$`, anchor: 'n'}]}]),
      B("Dot with one, one, nought: one minus two lambda plus mu equals nought. Dot with nought, one, one: minus one minus lambda plus two mu equals nought.", [{math: R`1 - 2\lambda + \mu = 0, \quad -1 - \lambda + 2\mu = 0`, id: 'f2'}, {animate: {id: 'PQ', to: {seg: [[2.5, 0.6], [2.5, 2.6]]}, dur: 1.8}}, {animate: {id: 'P', to: {point: [2.5, 0.6]}, dur: 1.8}, at: 0}, {animate: {id: 'Q', to: {point: [2.5, 2.6]}, dur: 1.8}, at: 0}]),
      B("Solve them together: lambda is one, and mu is one. Then P Q is two, minus two, two, with length root twelve, which is two root three.", [{math: R`\lambda = \mu = 1: \ \overrightarrow{PQ} = \begin{pmatrix} 2 \\ -2 \\ 2 \end{pmatrix}, \ |\overrightarrow{PQ}| = 2\sqrt3`, id: 'f3'}, {box: 'f3'}, {draw: {label: [2.65, 1.6], text: R`$2\sqrt3$`, anchor: 'e'}}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the shortest distance from the point five, five, three to the line three, minus one, nought, plus lambda nought, two, one.", [{clear: 'all'}, {try: R`Pause the video and try: the distance from $(5, 5, 3)$ to $\mathbf r = \begin{pmatrix} 3 \\ -1 \\ 0 \end{pmatrix} + \lambda\begin{pmatrix} 0 \\ 2 \\ 1 \end{pmatrix}$.`, seconds: 40}, {draw: [{line: [[0, 0.4], [5, 1.9]], color: 'blue'}, {point: [2, 3], label: R`$(5, 5, 3)$`, anchor: 'e'}, {seg: [[2, 3], [2.55, 1.165]], color: 'pink', dashed: true}]}], {t: R`Your turn: the distance from $(5, 5, 3)$ to the line through $(3, -1, 0)$ with direction $(0, 2, 1)$.`}),
      B("P F is minus two, two lambda minus six, lambda minus three. Dotting with the direction gives five lambda minus fifteen, so lambda is three. Then P F is minus two, nought, nought, and the distance is two.", [{answer: R`\lambda = 3,\ \overrightarrow{PF} = \begin{pmatrix} -2 \\ 0 \\ 0 \end{pmatrix},\ \text{distance } 2`}], {pause: 1.4}),
      B("The mistake is dotting with the wrong vector, like the position vector of a point, instead of the direction of the line. The right angle is with the direction.", [{title: 'The common mistake'}, {math: R`\overrightarrow{PF} \cdot \mathbf a = 0`, id: 'bad'}, {strike: 'bad'}, {math: R`\overrightarrow{PF} \cdot \mathbf b = 0`, id: 'good'}]),
      B("So here's the takeaway. Shortest means perpendicular. Make the joining vector perpendicular to each line's direction, solve, and find its length.", [{text: 'Shortest means perpendicular: dot the joining vector with each direction, set to $0$.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]}
  ]};
})();
