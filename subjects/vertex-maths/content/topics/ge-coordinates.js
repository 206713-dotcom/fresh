// Coordinate geometry: distance and midpoint, gradient, parallel and perpendicular lines, equations of lines,
// intersections, lattice points on segments (gcd), reflections and shortest paths, areas from coordinates, and
// circles x² + y² = r² with their lattice points.
import {tex, plain, gcd, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const P2 = p => `(${tex.num(p[0])}, ${tex.num(p[1])})`;
const grid = (view, items = [], ticks = 1) => ({view, axes: true, grid: true, ticks, equal: true, items});
const dot = (p, label, anchor, color = 'yellow') => ({point: p, label, anchor, color});
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [6, 8, 10], [7, 24, 25], [9, 12, 15], [12, 16, 20]];

/** y = (num/den)x + c as TeX and as a plain expression in x. */
function lineTex(num, den, c) {
  const [a, b] = simplify(num, den);
  const slope = a === 0 ? '' : b === 1 ? (a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`) : `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}x`;
  if (!slope) return tex.num(c);
  return c === 0 ? slope : `${slope} ${c < 0 ? '-' : '+'} ${tex.num(Math.abs(c))}`;
}
function linePlain(num, den, c) {
  const [a, b] = simplify(num, den);
  const s = b === 1 ? `${a}*x` : `${a}*x/${b}`;
  return c === 0 ? s : `${s} + (${plain.num(c)})`;
}
/** ax + by = c in TeX. */
const stdTex = (a, b, c) => `${tex.term(a, 'x', 1)}${tex.term(b, 'y', 1, false)} = ${tex.num(c)}`;
/** All integer solutions of x² + y² = n. */
function circlePts(n) {
  const out = [], m = Math.floor(Math.sqrt(n));
  for (let x = -m; x <= m; x++) { const y2 = n - x * x, y = Math.round(Math.sqrt(y2)); if (y * y === y2) { out.push([x, y]); if (y) out.push([x, -y]); } }
  return out;
}
/** Representations n = a² + b² with 0 ≤ a ≤ b. */
function sumsOfSquares(n) {
  const out = [];
  for (let a = 0; 2 * a * a <= n; a++) { const b2 = n - a * a, b = Math.round(Math.sqrt(b2)); if (b * b === b2) out.push([a, b]); }
  return out;
}

// Video coordinates
const V1 = {A: [-2, -1], B: [4, 7]};
const PB = {A: [1, 4], B: [13, 1], B2: [13, -1]};

export default {
  id: 'ge-coordinates',
  title: 'Coordinate geometry',
  unit: 'geometry',
  tier: 'contest',
  requires: ['ge-similarity'],
  contests: ['UKMT Intermediate', 'AMC 10', 'Euclid', 'AMC 12'],
  summary: 'Put geometry on a grid: distances, midpoints and gradients, perpendicular lines, intersections, reflections, lattice points and circles.',

  learn: {
    intro: 'Coordinates turn geometry into algebra. A distance is Pythagoras, a midpoint is an average, perpendicular lines have gradients multiplying to $-1$, and counting lattice points becomes number theory. Contest problems mix all of these, so a quick sketch of the axes is always the first step.',
    sections: [
      {
        title: 'Distance and midpoint',
        body: [
          'The distance from $(x_1, y_1)$ to $(x_2, y_2)$ is the hypotenuse of a right triangle with legs $|x_2 - x_1|$ across and $|y_2 - y_1|$ up, so it is $\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$. Look for Pythagorean triples among the differences.',
          'The midpoint is the average of the coordinates: $\\left(\\frac{x_1 + x_2}{2}, \\frac{y_1 + y_2}{2}\\right)$. Run it backwards to find the other end: if $M$ is the midpoint of $AB$, then $B = 2M - A$.'
        ],
        formula: 'd = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}, \\quad M = \\left(\\tfrac{x_1 + x_2}{2}, \\tfrac{y_1 + y_2}{2}\\right)'
      },
      {
        title: 'Gradient and the equation of a line',
        body: [
          'The gradient is rise over run: $m = \\frac{y_2 - y_1}{x_2 - x_1}$. A line with gradient $m$ through $(x_1, y_1)$ is $y - y_1 = m(x - x_1)$, which tidies to $y = mx + c$ with $y$-intercept $c$.',
          'Three points are collinear exactly when the gradients between them agree. Two lines meet where both equations hold, so solve them simultaneously.'
        ],
        formula: 'm = \\frac{y_2 - y_1}{x_2 - x_1}, \\quad y - y_1 = m(x - x_1)'
      },
      {
        title: 'Parallel and perpendicular',
        body: [
          'Parallel lines have equal gradients. Perpendicular lines have gradients $m_1$ and $m_2$ with $m_1 m_2 = -1$: turning a line through $90^\\circ$ swaps rise and run and changes one sign, so $\\frac{2}{3}$ becomes $-\\frac{3}{2}$.',
          'The **perpendicular bisector** of $AB$ passes through the midpoint of $AB$ with gradient $-\\frac{1}{m_{AB}}$; every point on it is equally far from $A$ and $B$. The foot of the perpendicular from a point to a line is where the perpendicular through the point meets the line.'
        ],
        formula: 'm_1 m_2 = -1',
        tip: 'The negative reciprocal of $-\\frac{1}{4}$ is $4$, and of $3$ is $-\\frac{1}{3}$. Flip the fraction and change the sign.'
      },
      {
        title: 'Lattice points and reflections',
        body: [
          'A **lattice point** has whole-number coordinates. The segment from $(x_1, y_1)$ to $(x_2, y_2)$ passes through $\\gcd(|\\Delta x|, |\\Delta y|) + 1$ of them, ends included: the step from one to the next is $\\left(\\frac{\\Delta x}{g}, \\frac{\\Delta y}{g}\\right)$.',
          'Reflection in the $x$-axis sends $(x, y)$ to $(x, -y)$; in the line $y = x$ it swaps the coordinates to $(y, x)$; in $x = k$ it sends $x$ to $2k - x$.',
          '**Shortest paths.** To go from $A$ to a line and then to $B$ (both on the same side), reflect $B$ in the line. Any path $A \\to P \\to B$ has the same length as $A \\to P \\to B\'$, which is shortest when it is straight, so the answer is $AB\'$.'
        ],
        formula: '\\#\\text{ lattice points} = \\gcd(|\\Delta x|, |\\Delta y|) + 1'
      },
      {
        title: 'Areas and circles',
        body: [
          'The area of a triangle from its vertices: box it in a rectangle and subtract right triangles, or use the shoelace formula $\\frac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|$.',
          'The circle with centre $(0, 0)$ and radius $r$ is $x^2 + y^2 = r^2$; with centre $(a, b)$ it is $(x - a)^2 + (y - b)^2 = r^2$.',
          'Lattice points on $x^2 + y^2 = n$ come from writing $n$ as a sum of two squares, then allowing every order and sign. $25 = 0^2 + 5^2 = 3^2 + 4^2$ gives $4 + 8 = 12$ points.'
        ],
        formula: 'x^2 + y^2 = r^2'
      }
    ],
    keyFacts: [
      {label: 'Distance', tex: '\\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}'},
      {label: 'Midpoint', tex: '\\left(\\tfrac{x_1 + x_2}{2}, \\tfrac{y_1 + y_2}{2}\\right)'},
      {label: 'Line through a point', tex: 'y - y_1 = m(x - x_1)'},
      {label: 'Perpendicular gradients', tex: 'm_1 m_2 = -1'},
      {label: 'Lattice points on a segment', tex: '\\gcd(|\\Delta x|, |\\Delta y|) + 1'},
      {label: 'Circle', tex: '(x - a)^2 + (y - b)^2 = r^2'}
    ]
  },

  examples: [
    {
      title: 'Distance and midpoint',
      level: 1,
      question: 'Find the distance between $A(-2, 3)$ and $B(6, -3)$, and the midpoint of $AB$.',
      steps: [
        {text: 'The differences are $\\Delta x = 8$ and $\\Delta y = -6$. These are the legs of a right triangle with hypotenuse $AB$, and $(6, 8, 10)$ is a triple.', tex: 'AB = \\sqrt{8^2 + 6^2} = 10'},
        {text: 'The midpoint is the average of the coordinates.', tex: 'M = \\left(\\tfrac{-2 + 6}{2}, \\tfrac{3 + (-3)}{2}\\right) = (2, 0)'}
      ],
      answer: '$AB = 10$, midpoint $(2, 0)$'
    },
    {
      title: 'A perpendicular bisector',
      level: 2,
      question: 'Find the equation of the perpendicular bisector of $A(1, 2)$ and $B(7, 6)$.',
      steps: [
        {text: 'The bisector passes through the midpoint of $AB$.', tex: 'M = (4, 4)'},
        {text: 'Its gradient is the negative reciprocal of the gradient of $AB$, because the two lines are perpendicular.', tex: 'm_{AB} = \\tfrac{6 - 2}{7 - 1} = \\tfrac{2}{3} \\;\\Rightarrow\\; m = -\\tfrac{3}{2}'},
        {text: 'Use the point-gradient form through $M$ and tidy up.', tex: 'y - 4 = -\\tfrac{3}{2}(x - 4) \\;\\Rightarrow\\; y = -\\tfrac{3}{2}x + 10'},
        {text: 'Check: $(4, 4)$ fits, and the point $(2, 7)$ on the line is $\\sqrt{1 + 25}$ from $A$ and $\\sqrt{25 + 1}$ from $B$, equally far.'}
      ],
      answer: '$y = -\\tfrac{3}{2}x + 10$'
    },
    {
      title: 'The shortest path via a reflection',
      level: 2,
      question: 'An ant walks from $A(1, 3)$ to some point $P$ on the $x$-axis and then to $B(7, 5)$. What is the shortest possible length of its walk?',
      steps: [
        {text: 'Reflect $B$ in the $x$-axis to $B\'(7, -5)$. For every $P$ on the axis, $PB = PB\'$, because the axis is the perpendicular bisector of $BB\'$.'},
        {text: 'So the walk has the same length as $A \\to P \\to B\'$, which crosses the axis. That is shortest when it is a straight line.'},
        {text: 'The straight line from $A$ to $B\'$ has $\\Delta x = 6$ and $\\Delta y = 8$.', tex: 'AB\' = \\sqrt{6^2 + 8^2} = 10'}
      ],
      answer: '$10$'
    },
    {
      title: 'Lattice points on a circle',
      level: 3,
      question: 'How many points with integer coordinates lie on the circle $x^2 + y^2 = 65$?',
      steps: [
        {text: 'We need $65$ as a sum of two squares. Try each square below $65$: $65 - 1 = 64 = 8^2$ and $65 - 16 = 49 = 7^2$; no other works.', tex: '65 = 1^2 + 8^2 = 4^2 + 7^2'},
        {text: 'Each pair $(a, b)$ with $a \\ne b$, both non-zero, gives $8$ points: two orders, and a sign for each coordinate.', tex: '(\\pm 1, \\pm 8), (\\pm 8, \\pm 1), (\\pm 4, \\pm 7), (\\pm 7, \\pm 4)'},
        {text: 'Two pairs, so $2 \\times 8 = 16$ points.'}
      ],
      answer: '$16$'
    }
  ],

  mistakes: [
    {
      wrong: 'The gradient of the line through $(1, 2)$ and $(4, 11)$ is $\\frac{4 - 1}{11 - 2} = \\frac{1}{3}$.',
      right: 'Gradient is rise over run: $\\frac{11 - 2}{4 - 1} = 3$.',
      why: 'The change in $y$ goes on top. A steep line has a big gradient, and this line rises $9$ while running $3$.'
    },
    {
      wrong: 'A line perpendicular to $y = 2x + 1$ has gradient $-2$.',
      right: 'Its gradient is $-\\frac{1}{2}$, so that $2 \\times \\left(-\\frac{1}{2}\\right) = -1$.',
      why: 'Changing only the sign gives a reflected line, not a perpendicular one. Turning through $90^\\circ$ swaps rise and run as well.'
    },
    {
      wrong: 'The segment from $(0, 0)$ to $(6, 9)$ passes through $\\gcd(6, 9) = 3$ lattice points.',
      right: 'It passes through $3 + 1 = 4$: $(0, 0), (2, 3), (4, 6), (6, 9)$.',
      why: 'The gcd counts the steps between lattice points. There is one more point than steps, because both ends count.'
    },
    {
      wrong: 'The midpoint of $(2, 5)$ and $(8, -1)$ is $\\left(\\frac{8 - 2}{2}, \\frac{-1 - 5}{2}\\right) = (3, -3)$.',
      right: 'Average the coordinates: $\\left(\\frac{2 + 8}{2}, \\frac{5 + (-1)}{2}\\right) = (5, 2)$.',
      why: 'Half the difference is how far the midpoint is from each end, not where it is. Add it to the first point, or just average.'
    }
  ],

  questions: [
    {
      id: 'q-dist', level: 1, calc: false,
      prompt: 'Find the distance between the points $(-3, 5)$ and $(9, 0)$.',
      answer: {type: 'number', value: 13},
      hint: 'Find the differences in $x$ and in $y$, then look for a Pythagorean triple.',
      solution: ['$\\Delta x = 12$ and $\\Delta y = -5$.', 'The distance is $\\sqrt{12^2 + 5^2} = \\sqrt{169} = 13$.']
    },
    {
      id: 'q-mid', level: 1, calc: false,
      prompt: 'Find the midpoint of the segment joining $(-4, 7)$ and $(10, -1)$.',
      answer: {type: 'point', value: [3, 3]},
      hint: 'Average the $x$-coordinates and average the $y$-coordinates.',
      solution: ['$x = \\frac{-4 + 10}{2} = 3$ and $y = \\frac{7 + (-1)}{2} = 3$.', 'The midpoint is $(3, 3)$.']
    },
    {
      id: 'q-gradient', level: 1, calc: false,
      prompt: 'Find the gradient of the line through $(2, -1)$ and $(6, 11)$.',
      answer: {type: 'number', value: 3},
      hint: 'Rise over run.',
      solution: ['Rise $= 11 - (-1) = 12$; run $= 6 - 2 = 4$.', 'Gradient $= \\frac{12}{4} = 3$.']
    },
    {
      id: 'q-intercepts', level: 1, calc: false,
      prompt: 'The line $3x + 4y = 24$ meets the $x$-axis at $A$ and the $y$-axis at $B$. Find the length of $AB$.',
      figure: grid([-1.5, 9.5, -1.5, 7.5], [{line: [[0, 6], [8, 0]], color: 'blue'}, dot([8, 0], '$A$', 'n'), dot([0, 6], '$B$', 'e')]),
      answer: {type: 'number', value: 10},
      hint: 'Put $y = 0$ to find $A$ and $x = 0$ to find $B$.',
      solution: ['With $y = 0$: $x = 8$, so $A = (8, 0)$. With $x = 0$: $y = 6$, so $B = (0, 6)$.', '$AB = \\sqrt{8^2 + 6^2} = 10$.']
    },
    {
      id: 'q-reflect', level: 1, calc: false,
      prompt: 'The point $(5, -2)$ is reflected in the line $y = x$. Where does it land?',
      answer: {type: 'point', value: [-2, 5]},
      hint: 'Reflection in $y = x$ swaps the two coordinates.',
      solution: ['Reflecting in $y = x$ swaps $x$ and $y$.', 'So $(5, -2)$ goes to $(-2, 5)$.']
    },
    {
      id: 'q-endpoint', level: 1, calc: false,
      prompt: '$M(3, -1)$ is the midpoint of $AB$, and $A = (-2, 4)$. Find $B$.',
      answer: {type: 'point', value: [8, -6]},
      hint: 'Going from $A$ to $M$ is half the journey. Do the same step again.',
      solution: ['From $A$ to $M$ the step is $(+5, -5)$.', 'Repeating it from $M$: $B = (3 + 5, -1 - 5) = (8, -6)$. Equivalently $B = 2M - A$.']
    },
    {
      id: 'q-perp', level: 2, calc: false,
      prompt: 'Find the equation of the line through $(2, 3)$ that is perpendicular to $y = 2x - 5$. Give it as $y = \\ldots$',
      answer: {type: 'expr', value: '-x/2 + 4', vars: ['x']},
      hint: 'A perpendicular gradient is the negative reciprocal.',
      solution: ['The given line has gradient $2$, so the perpendicular has gradient $-\\frac{1}{2}$.', '$y - 3 = -\\frac{1}{2}(x - 2)$, so $y = -\\frac{1}{2}x + 4$.']
    },
    {
      id: 'q-intersect', level: 2, calc: false,
      prompt: 'Where do the lines $y = 2x + 1$ and $x + 3y = 17$ meet?',
      figure: grid([-1.5, 8.5, -1.5, 7.5], [{line: [[0, 1], [3, 7]], color: 'blue', label: '$y = 2x + 1$'}, {line: [[2, 5], [8, 3]], color: 'green', label: '$x + 3y = 17$'}]),
      answer: {type: 'point', value: [2, 5]},
      hint: 'Substitute the first equation into the second.',
      solution: ['Substitute $y = 2x + 1$: $x + 3(2x + 1) = 17$, so $7x = 14$ and $x = 2$.', 'Then $y = 2(2) + 1 = 5$. The lines meet at $(2, 5)$.']
    },
    {
      id: 'q-tri-area', level: 2, calc: false,
      prompt: 'Find the area of the triangle with vertices $(0, 0)$, $(8, 2)$ and $(3, 7)$.',
      figure: grid([-1, 9, -1, 8], [{poly: [[0, 0], [8, 2], [3, 7]], color: 'blue', fill: true}]),
      answer: {type: 'number', value: 25},
      hint: 'With one vertex at the origin, the area is $\\frac{1}{2}|x_1 y_2 - x_2 y_1|$.',
      solution: ['With a vertex at the origin and the others at $(x_1, y_1)$, $(x_2, y_2)$, the shoelace formula reduces to $\\frac{1}{2}|x_1 y_2 - x_2 y_1|$.',
        'Area $= \\frac{1}{2}|8 \\times 7 - 3 \\times 2| = \\frac{1}{2} \\times 50 = 25$.']
    },
    {
      id: 'q-lattice-seg', level: 2, calc: false,
      prompt: 'How many points with integer coordinates lie on the segment from $(3, 4)$ to $(63, 94)$, including the endpoints?',
      answer: {type: 'number', value: 31},
      hint: 'Find $\\gcd(\\Delta x, \\Delta y)$: that is the number of equal steps between lattice points.',
      solution: ['$\\Delta x = 60$ and $\\Delta y = 90$, with $\\gcd(60, 90) = 30$.', 'So the segment splits into $30$ steps of $(2, 3)$, passing through $30 + 1 = 31$ lattice points.']
    },
    {
      id: 'q-collinear', level: 2, calc: false,
      prompt: 'The points $(1, 2)$, $(4, 8)$ and $(k, 20)$ lie on a straight line. Find $k$.',
      answer: {type: 'number', value: 10},
      hint: 'The gradient between any two of the points must be the same.',
      solution: ['The gradient from $(1, 2)$ to $(4, 8)$ is $\\frac{6}{3} = 2$.', 'From $(1, 2)$ to $(k, 20)$: $\\frac{18}{k - 1} = 2$, so $k - 1 = 9$ and $k = 10$.']
    },
    {
      id: 'q-river', level: 2, calc: false,
      prompt: 'A walker goes from $A(1, 4)$ to a point on the $x$-axis and then on to $B(13, 1)$. What is the shortest possible total distance?',
      figure: grid([-1, 14, -2.5, 5.5], [dot(PB.A, '$A$', 'n'), dot(PB.B, '$B$', 'n'), dot(PB.B2, '$B\'$', 's', 'muted'),
        {seg: [PB.A, PB.B2], color: 'muted', dashed: true}, {seg: [PB.A, [r3(1 + 12 * 4 / 5), 0]], color: 'blue'}, {seg: [[r3(1 + 12 * 4 / 5), 0], PB.B], color: 'blue'}]),
      answer: {type: 'number', value: 13},
      hint: 'Reflect $B$ in the $x$-axis.',
      solution: ['Reflect $B$ to $B\'(13, -1)$. Every path $A \\to P \\to B$ via the axis has the same length as $A \\to P \\to B\'$.', 'The shortest is the straight line $AB\'$, with $\\Delta x = 12$ and $\\Delta y = 5$, so the distance is $13$.']
    },
    {
      id: 'q-circle25', level: 2, calc: false,
      prompt: 'How many points with integer coordinates lie on the circle $x^2 + y^2 = 25$?',
      figure: grid([-6, 6, -6, 6], [{circle: [[0, 0], 5], color: 'blue'}, ...circlePts(25).map(p => ({point: p, color: 'yellow'}))]),
      answer: {type: 'number', value: 12},
      hint: 'Write $25$ as a sum of two squares in every possible way, then count orders and signs.',
      solution: ['$25 = 0^2 + 5^2 = 3^2 + 4^2$.', '$(0, \\pm 5)$ and $(\\pm 5, 0)$ give $4$ points; $(\\pm 3, \\pm 4)$ and $(\\pm 4, \\pm 3)$ give $8$.', 'Total $12$.']
    },
    {
      id: 'q-foot', level: 2, calc: false,
      prompt: 'Find the foot of the perpendicular from the point $(7, 1)$ to the line $y = x + 2$.',
      figure: grid([-1, 9, -1, 9], [{line: [[0, 2], [6, 8]], color: 'blue'}, dot([7, 1], '$P$', 'e'), {seg: [[7, 1], [3, 5]], color: 'pink', dashed: true}]),
      answer: {type: 'point', value: [3, 5]},
      hint: 'Write down the line through $(7, 1)$ perpendicular to $y = x + 2$, then intersect.',
      solution: ['The perpendicular has gradient $-1$: $y - 1 = -(x - 7)$, so $y = -x + 8$.', 'Intersect with $y = x + 2$: $x + 2 = -x + 8$, so $x = 3$, $y = 5$. The foot is $(3, 5)$.']
    },
    {
      id: 'q-square', level: 3, calc: false,
      prompt: 'A square has opposite vertices $A(1, 2)$ and $C(7, 6)$. Find the other vertex that has the larger $y$-coordinate.',
      figure: grid([-1, 9, -1, 8.5], [{poly: [[1, 2], [6, 1], [7, 6], [2, 7]], color: 'blue', fill: true, dashed: true}, dot([1, 2], '$A$', 'sw'), dot([7, 6], '$C$', 'ne'), {seg: [[1, 2], [7, 6]], color: 'muted'}]),
      answer: {type: 'point', value: [2, 7]},
      hint: 'The diagonals of a square bisect each other at right angles and are equal. Start from the centre.',
      solution: ['The centre is the midpoint of $AC$: $(4, 4)$. From the centre to $C$ is the vector $(3, 2)$.',
        'The other diagonal is perpendicular and equal in length, so from the centre the other vertices are at $\\pm(-2, 3)$.',
        'They are $(2, 7)$ and $(6, 1)$; the one with the larger $y$-coordinate is $(2, 7)$.']
    },
    {
      id: 'q-diamond', level: 3, calc: false,
      prompt: 'Find the area of the region of points $(x, y)$ with $|x| + |2y| \\le 6$.',
      figure: grid([-7, 7, -4.5, 4.5], [{poly: [[6, 0], [0, 3], [-6, 0], [0, -3]], color: 'blue', fill: true}]),
      answer: {type: 'number', value: 36},
      hint: 'Find where the boundary meets the axes. The region is a rhombus.',
      solution: ['In the first quadrant the boundary is $x + 2y = 6$, from $(6, 0)$ to $(0, 3)$; by symmetry the region is a rhombus with vertices $(\\pm 6, 0)$ and $(0, \\pm 3)$.',
        'Its diagonals are $12$ and $6$, so its area is $\\frac{1}{2} \\times 12 \\times 6 = 36$.']
    },
    {
      id: 'q-reflect-line', level: 3, calc: false,
      prompt: 'The point $(5, 0)$ is reflected in the line $y = 2x$. Find its image.',
      figure: grid([-4.5, 6, -1.5, 6], [{line: [[0, 0], [2, 4]], color: 'blue', label: '$y = 2x$'}, dot([5, 0], '$P$', 'n'), {seg: [[5, 0], [-3, 4]], color: 'pink', dashed: true}]),
      answer: {type: 'point', value: [-3, 4]},
      hint: 'The image lies on the perpendicular to $y = 2x$ through $(5, 0)$, the same distance beyond the line.',
      solution: ['The perpendicular through $(5, 0)$ has gradient $-\\frac{1}{2}$: $y = -\\frac{1}{2}(x - 5)$.',
        'It meets $y = 2x$ where $2x = -\\frac{1}{2}x + \\frac{5}{2}$, so $x = 1$: the foot is $(1, 2)$.', 'The image is as far beyond the foot as $P$ is before it: $2(1, 2) - (5, 0) = (-3, 4)$.']
    },
    {
      id: 'q-circle325', level: 3, calc: false,
      prompt: 'How many points with integer coordinates lie on the circle $x^2 + y^2 = 325$?',
      answer: {type: 'number', value: 24},
      hint: 'Write $325$ as a sum of two squares in every way you can; there are three.',
      solution: ['Testing squares: $325 = 1^2 + 18^2 = 6^2 + 17^2 = 10^2 + 15^2$, and no other pair works.',
        'Each pair has two different non-zero numbers, so gives $8$ points (orders and signs).', 'Total $3 \\times 8 = 24$.']
    }
  ],

  generators: [
    {
      // Distance, midpoint or the missing endpoint
      id: 'g-dist-mid', level: 1,
      make(r) {
        const kind = r.pick(['dist', 'mid', 'end']);
        const A = [r.int(-8, 8), r.int(-8, 8)];
        if (kind === 'dist') {
          const [a, b, c] = r.pick(TRIPLES), [dx, dy] = r.shuffle([a * r.sign(), b * r.sign()]);
          const B = [A[0] + dx, A[1] + dy];
          return {calc: false, prompt: `Find the distance between $${P2(A)}$ and $${P2(B)}$.`, answer: {type: 'number', value: c},
            hint: 'Find $\\Delta x$ and $\\Delta y$ and look for a Pythagorean triple.',
            solution: [`$\\Delta x = ${dx}$ and $\\Delta y = ${dy}$.`, `Distance $= \\sqrt{${dx * dx} + ${dy * dy}} = \\sqrt{${c * c}} = ${c}$.`]};
        }
        const B = [A[0] + 2 * r.nonzero(-6, 6), A[1] + 2 * r.nonzero(-6, 6)];
        const M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2];
        if (kind === 'mid') return {calc: false, prompt: `Find the midpoint of the segment joining $${P2(A)}$ and $${P2(B)}$.`, answer: {type: 'point', value: M},
          hint: 'Average the coordinates.', solution: [`$\\left(\\frac{${A[0]} + ${B[0] < 0 ? `(${B[0]})` : B[0]}}{2}, \\frac{${A[1]} + ${B[1] < 0 ? `(${B[1]})` : B[1]}}{2}\\right) = ${P2(M)}$`]};
        return {calc: false, prompt: `$M${P2(M)}$ is the midpoint of $AB$, where $A = ${P2(A)}$. Find $B$.`, answer: {type: 'point', value: B},
          hint: 'Take the step from $A$ to $M$ once more.', solution: [`From $A$ to $M$ the step is $(${M[0] - A[0]}, ${M[1] - A[1]})$.`, `$B = 2M - A = ${P2(B)}$.`]};
      }
    },
    {
      // Gradient between two points, or a missing coordinate from a gradient
      id: 'g-gradient', level: 1,
      make(r) {
        const A = [r.int(-6, 6), r.int(-6, 6)];
        let run = r.nonzero(-6, 6), rise = r.nonzero(-9, 9);
        const B = [A[0] + run, A[1] + rise];
        const kind = r.pick(['grad', 'grad', 'k']);
        if (kind === 'grad') return {calc: false, prompt: `Find the gradient of the line through $${P2(A)}$ and $${P2(B)}$.`,
          answer: {type: 'number', value: rise / run, exact: true},
          hint: 'Change in $y$ divided by change in $x$.',
          solution: [`Rise $= ${B[1]} - ${A[1] < 0 ? `(${A[1]})` : A[1]} = ${rise}$, run $= ${B[0]} - ${A[0] < 0 ? `(${A[0]})` : A[0]} = ${run}$.`, `Gradient $= ${tex.frac(rise, run)}$.`]};
        const m = r.nonzero(-4, 4), t = r.nonzero(-5, 5);
        const C = [A[0] + t, A[1] + m * t];
        return {calc: false, prompt: `The line through $${P2(A)}$ and $(k, ${C[1]})$ has gradient $${m}$. Find $k$.`,
          answer: {type: 'number', value: C[0]},
          hint: 'Write the gradient as rise over run and solve for $k$.',
          solution: [`$\\frac{${C[1]} - ${A[1] < 0 ? `(${A[1]})` : A[1]}}{k - ${A[0] < 0 ? `(${A[0]})` : A[0]}} = ${m}$, so $k - ${A[0] < 0 ? `(${A[0]})` : A[0]} = \\frac{${m * t}}{${m}} = ${t}$.`, `$k = ${C[0]}$.`]};
      }
    },
    {
      // Perpendicular (or parallel) line through a point
      id: 'g-perp', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 1], [1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2], [3, 4], [4, 3], [1, 4]]);
        const s = r.sign(), c = r.int(-6, 6), t = r.int(-3, 3), y0 = r.int(-6, 6);
        const perp = r.chance(0.7), x0 = (perp ? p : q) * t;
        const [nm, dm] = perp ? [-s * q, p] : [s * p, q];                 // new gradient nm / dm
        const c2 = y0 - (nm * x0) / dm;
        return {calc: false,
          prompt: `Find the equation of the line through $${P2([x0, y0])}$ that is ${perp ? 'perpendicular' : 'parallel'} to $y = ${lineTex(s * p, q, c)}$. Give it as $y = \\ldots$`,
          answer: {type: 'expr', value: linePlain(nm, dm, c2), vars: ['x']},
          hint: perp ? 'Use the negative reciprocal of the gradient.' : 'Parallel lines have the same gradient.',
          solution: [perp ? `The given gradient is $${tex.frac(s * p, q)}$, so the perpendicular gradient is $${tex.frac(nm, dm)}$ (their product is $-1$).` : `The gradient is $${tex.frac(nm, dm)}$.`,
            `$y - ${y0 < 0 ? `(${y0})` : y0} = ${tex.frac(nm, dm)}(x - ${x0 < 0 ? `(${x0})` : x0})$ tidies to $y = ${lineTex(nm, dm, c2)}$.`]};
      }
    },
    {
      // Intersection of two lines with an integer crossing point
      id: 'g-intersect', level: 2,
      make(r) {
        const X = r.int(-6, 6), Y = r.int(-6, 6);
        let a1 = r.nonzero(-4, 4), b1 = r.nonzero(-4, 4), a2 = r.nonzero(-4, 4), b2 = r.nonzero(-4, 4);
        if (a1 * b2 - a2 * b1 === 0) a2 += a2 > 0 ? 1 : -1;
        if (a1 * b2 - a2 * b1 === 0) b2 += 1;
        const norm = (a, b) => { const g = gcd(a, b) * (a < 0 ? -1 : 1); return [a / g, b / g]; };
        [a1, b1] = norm(a1, b1); [a2, b2] = norm(a2, b2);
        const c1 = a1 * X + b1 * Y, c2 = a2 * X + b2 * Y;
        const slopeForm = r.chance(0.4);
        const m0 = r.nonzero(-4, 4), m = m0 * b2 === -a2 ? -m0 : m0, k = Y - m * X;   // never the same line as the second
        const L1 = slopeForm ? `y = ${lineTex(m, 1, k)}` : stdTex(a1, b1, c1);
        return {calc: false,
          prompt: `Find the point where the lines $${L1}$ and $${stdTex(a2, b2, c2)}$ meet.`,
          answer: {type: 'point', value: [X, Y]},
          hint: slopeForm ? 'Substitute the first equation into the second.' : 'Eliminate one variable: scale the equations so that the $x$ (or $y$) coefficients match.',
          solution: [slopeForm ? `Substitute $y = ${lineTex(m, 1, k)}$ into the second equation and solve for $x$: $x = ${X}$.` : `Multiply the first equation by $${b2}$ and the second by $${b1}$, then subtract to eliminate $y$: $${tex.term(a1 * b2 - a2 * b1, 'x', 1)} = ${c1 * b2 - c2 * b1}$, so $x = ${X}$.`,
            `Then $y = ${Y}$, so the lines meet at $${P2([X, Y])}$. Check in both equations.`]};
      }
    },
    {
      // Lattice points on a segment
      id: 'g-lattice-seg', level: 2,
      make(r) {
        let u = r.int(1, 7), v = r.int(-7, 7);
        if (v === 0) v = 1;
        const g0 = gcd(u, v); u /= g0; v /= g0;
        const g = r.int(2, 40), A = [r.int(-10, 10), r.int(-10, 10)], B = [A[0] + g * u, A[1] + g * v];
        const strict = r.chance(0.4);
        return {calc: false,
          prompt: `How many points with integer coordinates lie on the segment from $${P2(A)}$ to $${P2(B)}$, ${strict ? 'not counting the two endpoints' : 'including both endpoints'}?`,
          answer: {type: 'number', value: strict ? g - 1 : g + 1},
          hint: 'The number of equal steps between lattice points is $\\gcd(|\\Delta x|, |\\Delta y|)$.',
          solution: [`$\\Delta x = ${g * u}$, $\\Delta y = ${g * v}$, and $\\gcd(${g * u}, ${Math.abs(g * v)}) = ${g}$, so there are $${g}$ steps of $(${u}, ${v})$.`,
            strict ? `That gives $${g} + 1$ points in all, and $${g - 1}$ without the ends.` : `So there are $${g} + 1 = ${g + 1}$ lattice points.`]};
      }
    },
    {
      // Reflections, and the shortest path via a reflection
      id: 'g-reflect', level: 2,
      make(r) {
        const kind = r.pick(['line', 'line', 'path']);
        if (kind === 'line') {
          const P = [r.int(-9, 9), r.int(-9, 9)], k = r.nonzero(-5, 5);
          const L = r.pick([
            ['the $x$-axis', p => [p[0], -p[1]], 'The $x$-coordinate stays; the $y$-coordinate changes sign.'],
            ['the $y$-axis', p => [-p[0], p[1]], 'The $y$-coordinate stays; the $x$-coordinate changes sign.'],
            ['the line $y = x$', p => [p[1], p[0]], 'Reflection in $y = x$ swaps the coordinates.'],
            ['the line $y = -x$', p => [-p[1], -p[0]], 'Reflection in $y = -x$ swaps the coordinates and changes both signs.'],
            [`the line $x = ${k}$`, p => [2 * k - p[0], p[1]], `The image is as far beyond $x = ${k}$ as the point is before it: $x \\mapsto 2(${k}) - x$.`],
            [`the line $y = ${k}$`, p => [p[0], 2 * k - p[1]], `The image is as far beyond $y = ${k}$ as the point is before it: $y \\mapsto 2(${k}) - y$.`]]);
          const Q = L[1](P);
          return {calc: false, prompt: `Reflect the point $${P2(P)}$ in ${L[0]}.`, answer: {type: 'point', value: Q},
            hint: 'The mirror line is the perpendicular bisector of a point and its image.', solution: [L[2], `The image is $${P2(Q)}$.`]};
        }
        const [a, b, c] = r.pick(TRIPLES), k = r.int(1, 2);
        const [dx, sy] = r.shuffle([a * k, b * k]);
        const ya = r.int(1, sy - 1), yb = sy - ya, xa = r.int(-5, 5);
        const A = [xa, ya], B = [xa + dx, yb];
        return {calc: false,
          prompt: `A runner starts at $A${P2(A)}$, runs to a point on the $x$-axis, and then to $B${P2(B)}$. What is the shortest possible total distance?`,
          answer: {type: 'number', value: c * k},
          hint: 'Reflect one of the points in the $x$-axis, then join with a straight line.',
          solution: [`Reflect $B$ to $B'(${B[0]}, ${-B[1]})$. Any route via the axis is as long as the matching route to $B'$.`,
            `The shortest is the straight line $AB'$: $\\Delta x = ${dx}$, $\\Delta y = ${sy}$, so the distance is $\\sqrt{${dx * dx} + ${sy * sy}} = ${c * k}$.`]};
      }
    },
    {
      // Areas of triangles cut off by lines
      id: 'g-line-area', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          const p = r.int(2, 12), q = r.int(2, 12), g = gcd(p, q);
          const [A, B, C] = [q / g, p / g, (p * q) / g];
          return {calc: false,
            prompt: `Find the area of the triangle enclosed by the line $${stdTex(A, B, C)}$ and the two coordinate axes.`,
            answer: {type: 'number', value: p * q / 2, exact: true},
            hint: 'Find where the line crosses each axis.',
            solution: [`$y = 0$ gives $x = ${p}$; $x = 0$ gives $y = ${q}$.`, `The triangle has legs $${p}$ and $${q}$, so its area is $\\frac{1}{2} \\times ${p} \\times ${q} = ${tex.frac(p * q, 2)}$.`]};
        }
        const y0 = r.pick([2, 3, 4, 6, 8, 12]), ds = [1, 2, 3, 4, 6, 8, 12].filter(d => y0 % d === 0);
        const d1 = r.pick(ds), d2 = r.pick(ds), x0 = r.int(-4, 4);
        const m1 = y0 / d1, m2 = -y0 / d2, k1 = y0 - m1 * x0, k2 = y0 - m2 * x0;
        return {calc: false,
          prompt: `Find the area of the triangle formed by the lines $y = ${lineTex(m1, 1, k1)}$, $y = ${lineTex(m2, 1, k2)}$ and the $x$-axis.`,
          answer: {type: 'number', value: (d1 + d2) * y0 / 2, exact: true},
          hint: 'Find where the two lines meet (the height) and where each crosses the $x$-axis (the base).',
          solution: [`The lines meet at $${P2([x0, y0])}$, so the height above the $x$-axis is $${y0}$.`,
            `They cross the $x$-axis at $x = ${x0 - d1}$ and $x = ${x0 + d2}$, so the base is $${d1 + d2}$.`, `Area $= \\frac{1}{2} \\times ${d1 + d2} \\times ${y0} = ${tex.frac((d1 + d2) * y0, 2)}$.`]};
      }
    },
    {
      // Lattice points on the circle x² + y² = n
      id: 'g-circle-lattice', level: 3,
      make(r) {
        const n = r.pick([5, 10, 13, 25, 29, 34, 41, 50, 65, 85, 100, 125, 130, 145, 169, 170, 185, 200, 221, 225, 250, 289, 325]);
        const reps = sumsOfSquares(n), count = circlePts(n).length;
        const weight = ([a, b]) => (a === 0 ? 4 : a === b ? 4 : 8);
        return {calc: false,
          prompt: r.chance(0.5) ? `How many points with integer coordinates lie on the circle $x^2 + y^2 = ${n}$?` : `How many ordered pairs of integers $(x, y)$ satisfy $x^2 + y^2 = ${n}$?`,
          answer: {type: 'number', value: count},
          hint: `Write $${n}$ as a sum of two squares in every possible way, then count orders and signs.`,
          solution: [`$${n} = ${reps.map(([a, b]) => `${a}^2 + ${b}^2`).join(' = ')}$, and no other pair of squares works.`,
            `${reps.map(([a, b]) => `$(${a}, ${b})$ gives $${weight([a, b])}$ points`).join('; ')} (allowing both orders and both signs).`,
            `Total: $${count}$.`]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Distance is Pythagoras',
        layout: 'split',
        figure: grid([-3.5, 6.5, -2.5, 8.5]),
        beats: [
          {say: 'Every distance on a grid is the hypotenuse of a right triangle. Take A at minus two, minus one, and B at four, seven.',
            do: [{title: 'Coordinate geometry'}, {draw: [dot(V1.A, '$A$', 'sw'), dot(V1.B, '$B$', 'ne'), {seg: [V1.A, V1.B], color: 'blue'}]}]},
          {say: 'Go across, then up. Across is six, up is eight.',
            do: [{draw: [{seg: [V1.A, [4, -1]], color: 'green', label: '$6$', anchor: 's'}, {seg: [[4, -1], V1.B], color: 'pink', label: '$8$', anchor: 'e'}, {angle: [V1.A, [4, -1], V1.B], right: true, color: 'muted'}]},
              {math: '\\Delta x = 6, \\quad \\Delta y = 8', id: 'd1'}]},
          {say: 'Six, eight, ten is a Pythagorean triple, so A B is ten.',
            do: [{math: 'AB = \\sqrt{6^2 + 8^2} = 10', id: 'd2'}, {box: 'd2'}]},
          {say: 'In general the distance is the square root of the change in x squared plus the change in y squared. The signs of the changes do not matter, because they are squared.',
            do: [{math: 'd = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}', id: 'd4'}]},
          {say: 'The midpoint is just the average. Halfway across and halfway up gives one, three.',
            do: [{draw: dot([1, 3], '$M$', 'nw', 'orange')}, {math: 'M = \\left(\\tfrac{-2 + 4}{2}, \\tfrac{-1 + 7}{2}\\right) = (1, 3)', id: 'd3'}]}
        ]
      },
      {
        chapter: 'Gradients',
        layout: 'split',
        figure: grid([-4.5, 4.5, -4.5, 4.5]),
        beats: [
          {say: 'The gradient measures steepness: rise over run. This line rises two for every three across, so its gradient is two thirds.',
            do: [{title: 'Gradients'},
              {draw: [{line: [[-3, -2], [3, 2]], id: 'l1', color: 'blue'}, {seg: [[0, 0], [3, 0]], id: 'run', color: 'green', label: '$3$', anchor: 's'}, {seg: [[3, 0], [3, 2]], id: 'rise', color: 'pink', label: '$2$', anchor: 'e'}]},
              {math: 'm = \\frac{\\text{rise}}{\\text{run}} = \\frac{2}{3}', id: 'g1'}]},
          {say: 'Now turn the whole picture through ninety degrees. The run becomes a rise, and the rise becomes a run going backwards.',
            do: [{animate: {id: 'l1', to: {line: [[2, -3], [-2, 3]]}, dur: 1.8}, at: 0}, {animate: {id: 'run', to: {seg: [[0, 0], [0, 3]]}, dur: 1.8}, at: 0},
              {animate: {id: 'rise', to: {seg: [[0, 3], [-2, 3]]}, dur: 1.8}, at: 0}]},
          {say: 'So the new gradient is three over minus two. Perpendicular gradients multiply to minus one.',
            do: [{draw: {line: [[-3, -2], [3, 2]], color: 'muted', dashed: true}}, {math: 'm_2 = -\\frac{3}{2}, \\quad m_1 m_2 = -1', id: 'g2'}, {box: 'g2'}]},
          {say: 'Parallel lines have equal gradients. And the line with gradient m through a point x one, y one is y minus y one equals m times x minus x one.',
            do: [{math: 'y - y_1 = m(x - x_1)', id: 'g4'}]},
          {say: 'Example. The perpendicular bisector of A one two and B seven six goes through the midpoint four four, with gradient minus three halves.',
            do: [{math: 'y - 4 = -\\tfrac{3}{2}(x - 4) \\;\\Rightarrow\\; y = -\\tfrac{3}{2}x + 10', id: 'g3'}]}
        ]
      },
      {
        chapter: 'Lattice points on a segment',
        layout: 'split',
        figure: grid([-0.8, 9.8, -0.8, 6.8]),
        beats: [
          {say: 'How many lattice points, points with whole number coordinates, lie on the segment from zero zero to nine six?',
            do: [{title: 'Lattice points'}, {draw: [{seg: [[0, 0], [9, 6]], color: 'blue'}, dot([0, 0], '', 'sw'), dot([9, 6], '', 'ne')]}]},
          {say: 'The highest common factor of nine and six is three. So the segment splits into three equal steps of three across and two up.',
            do: [{draw: [dot([3, 2], '', 'se', 'pink'), dot([6, 4], '', 'se', 'pink')]}, {math: '\\gcd(9, 6) = 3: \\text{ steps of } (3, 2)', id: 'p1'}]},
          {say: 'Three steps means four points, because both ends count. In general, the count is the highest common factor plus one.',
            do: [{math: '\\#\\text{points} = \\gcd(|\\Delta x|, |\\Delta y|) + 1 = 4', id: 'p2'}, {box: 'p2'}]},
          {say: 'A bigger one: from three four to sixty three ninety four. The changes are sixty and ninety, with highest common factor thirty, so there are thirty one lattice points.',
            do: [{math: '\\gcd(60, 90) + 1 = 31', id: 'p3'}]}
        ]
      },
      {
        chapter: 'Reflections and shortest paths',
        layout: 'split',
        figure: grid([-0.5, 14, -2.5, 5.5]),
        beats: [
          {say: 'A walker goes from A to the river, which is the x axis, and then to B. Where should she touch the river to make the walk shortest?',
            do: [{title: 'Shortest paths'},
              {draw: [dot(PB.A, '$A$', 'n'), dot(PB.B, '$B$', 'n'), {seg: [PB.A, [4, 0]], id: 'w1', color: 'blue'}, {seg: [[4, 0], PB.B], id: 'w2', color: 'blue'}, {point: [4, 0], id: 'P', color: 'pink'}]}]},
          {say: 'Slide the touching point along. The walk gets shorter, then longer again.',
            do: [{animate: {id: 'P', to: {point: [11, 0]}, dur: 1.6}, at: 0}, {animate: {id: 'w1', to: {seg: [PB.A, [11, 0]]}, dur: 1.6}, at: 0}, {animate: {id: 'w2', to: {seg: [[11, 0], PB.B]}, dur: 1.6}, at: 0}]},
          {say: 'First, reflections. In the x axis, y changes sign. In the line y equals x, the two coordinates swap.',
            do: [{math: '(x, y) \\mapsto (x, -y), \\quad (x, y) \\mapsto (y, x)', id: 'r0'}]},
          {say: 'Reflect B in the river to B dash. The distance from any river point to B equals the distance to B dash.',
            do: [{draw: [dot(PB.B2, '$B\'$', 's', 'muted'), {seg: [PB.B, PB.B2], color: 'muted', dashed: true}]}, {text: 'From the river, $PB = PB\'$.'}]},
          {say: 'So the shortest walk is the straight line from A to B dash. Across twelve, down five: the distance is thirteen.',
            do: [{animate: {id: 'P', to: {point: [10.6, 0]}, dur: 1}, at: 0}, {animate: {id: 'w1', to: {seg: [PB.A, [10.6, 0]]}, dur: 1}, at: 0}, {animate: {id: 'w2', to: {seg: [[10.6, 0], PB.B]}, dur: 1}, at: 0},
              {draw: {seg: [[10.6, 0], PB.B2], color: 'pink', dashed: true}}, {math: 'AB\' = \\sqrt{12^2 + 5^2} = 13', id: 'r1'}, {box: 'r1'}]}
        ]
      },
      {
        chapter: 'Areas from coordinates',
        layout: 'split',
        figure: grid([-1, 9, -1, 8]),
        beats: [
          {say: 'To find the area of a triangle from its corners, box it in. Here the corners are zero zero, eight two and three seven.',
            do: [{title: 'Areas from coordinates'}, {draw: [{poly: [[0, 0], [8, 2], [3, 7]], color: 'blue', fill: true}, {poly: [[0, 0], [8, 0], [8, 7], [0, 7]], color: 'muted', dashed: true}]}]},
          {say: 'The box is fifty six. Cut off three right triangles, of areas eight, twelve and a half, and ten and a half. That leaves twenty five.',
            do: [{math: '56 - 8 - 12.5 - 10.5 = 25', id: 'b1'}]},
          {say: 'With one corner at the origin there is a shortcut: half of x one y two minus x two y one.',
            do: [{math: '\\tfrac{1}{2}|8 \\times 7 - 3 \\times 2| = 25', id: 'b2'}, {box: 'b2'}]},
          {say: 'For any triangle, the shoelace formula does the same job: multiply each x by the difference of the other two ys, cycling round, add, and halve.',
            do: [{math: '\\tfrac{1}{2}|x_1(y_2 - y_3) + x_2(y_3 - y_1) + x_3(y_1 - y_2)|', id: 'b3'}]}
        ]
      },
      {
        chapter: 'Circles and lattice points',
        layout: 'split',
        figure: grid([-6, 6, -6, 6]),
        beats: [
          {say: 'The circle with centre the origin and radius r is x squared plus y squared equals r squared, by Pythagoras.',
            do: [{title: 'Circles'}, {draw: {circle: [[0, 0], 5], color: 'blue'}}, {math: 'x^2 + y^2 = 25', id: 'c1'}]},
          {say: 'Which lattice points are on it? Write twenty five as a sum of two squares: zero plus twenty five, and nine plus sixteen.',
            do: [{math: '25 = 0^2 + 5^2 = 3^2 + 4^2', id: 'c2'}]},
          {say: 'Allow both orders and both signs. That gives four points from the first and eight from the second: twelve.',
            do: [{draw: circlePts(25).map(p => ({point: p, color: 'yellow'}))}, {math: '4 + 8 = 12 \\text{ points}', id: 'c3'}, {box: 'c3'}]},
          {say: 'Your turn. How many lattice points are on the circle x squared plus y squared equals sixty five?',
            do: [{try: 'Count the lattice points on $x^2 + y^2 = 65$.', seconds: 9}]},
          {say: 'Sixty five is one plus sixty four, and also sixteen plus forty nine. Each gives eight points, so sixteen in all.',
            do: [{answer: '$65 = 1^2 + 8^2 = 4^2 + 7^2$: $16$ points'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. Gradient is rise over run, not run over rise. Perpendicular means negative reciprocal, not just a sign change. And a segment has one more lattice point than its number of steps.',
            do: [{title: 'Traps'}, {list: ['$m = \\frac{\\Delta y}{\\Delta x}$', 'Perpendicular: $-\\frac{1}{m}$', 'Lattice points: $\\gcd + 1$']}]},
          {say: 'To recap. Distance is Pythagoras and the midpoint is an average. Lines through a point use y minus y one equals m times x minus x one.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$d = \\sqrt{\\Delta x^2 + \\Delta y^2}$, $M = $ average', '$y - y_1 = m(x - x_1)$, $m_1 m_2 = -1$']}]},
          {say: 'Reflect to straighten a broken path, and count lattice points on circles with sums of two squares. Now try the practice questions.',
            do: [{list: ['Shortest path: reflect, then join', '$x^2 + y^2 = n$: sums of two squares']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
