// Reflections, rotations and translations (0580 C7.1 items 1, 2 and 4; 0607 C8.1): reflect in a vertical or
// horizontal line, rotate through multiples of 90 degrees about the origin, a vertex or an edge midpoint,
// translate by a column vector, and describe each one. Enlargement is its own topic ("enlarge"); combinations
// of transformations and oblique mirror lines are Extended only, so they are not used here.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const n = tex.num;
const par = v => (v < 0 ? `(${n(v)})` : n(v));
const pt = (x, y) => `(${n(x)},\\ ${n(y)})`;
const vec = (a, b) => `\\begin{pmatrix} ${n(a)} \\\\ ${n(b)} \\end{pmatrix}`;
/** Image of (x, y) under a rotation about the origin: 'cw' and 'acw' are quarter turns, 'half' is 180 degrees. */
const rot = (x, y, k) => (k === 'cw' ? [y, -x] : k === 'acw' ? [-y, x] : [-x, -y]);
const RULE = {cw: '(x,\\ y) \\to (y,\\ -x)', acw: '(x,\\ y) \\to (-y,\\ x)', half: '(x,\\ y) \\to (-x,\\ -y)'};
const TURN = {cw: '$90^\\circ$ clockwise', acw: '$90^\\circ$ anticlockwise', half: '$180^\\circ$'};

/** A coordinate-grid figure whose view contains the origin and every point in `pts` (with a margin). */
function gridFig(items, pts, pad = 1.5) {
  const xs = [0, ...pts.map(p => p[0])], ys = [0, ...pts.map(p => p[1])];
  const x0 = Math.floor(Math.min(...xs) - pad), x1 = Math.ceil(Math.max(...xs) + pad);
  const y0 = Math.floor(Math.min(...ys) - pad), y1 = Math.ceil(Math.max(...ys) + pad);
  return {view: [x0, x1, y0, y1], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], items};
}
const collinear = ([A, B, C]) => (B[0] - A[0]) * (C[1] - A[1]) === (B[1] - A[1]) * (C[0] - A[0]);
const dot = (p, name, anchor = 'ne', color = 'yellow') => ({point: p, label: `$${name}$`, anchor, color});
const tri = (pts, color = 'blue', label) => ({poly: pts, color, fill: true, ...(label ? {label: `$${label}$`} : {})});
/** A dashed mirror line x = k or y = k spanning the view. */
const mirror = (axis, k, [x0, x1, y0, y1]) => (axis === 'x'
  ? [{seg: [[k, y0 + 0.4], [k, y1 - 0.4]], color: 'orange', dashed: true}, {label: [k, y1 - 0.4], text: `$x = ${n(k)}$`, anchor: 'n', color: 'orange'}]
  : [{seg: [[x0 + 0.4, k], [x1 - 0.4, k]], color: 'orange', dashed: true}, {label: [x1 - 0.4, k], text: `$y = ${n(k)}$`, anchor: 'w', color: 'orange'}]);

export default {
  id: 'transform',
  title: 'Reflections, rotations and translations',
  unit: 'vectors',
  tier: 'core',
  requires: ['coordinates'],
  syllabus: {'0580': ['C7.1'], '0607': ['C8.1']},
  summary: 'Reflect, rotate and translate shapes on a coordinate grid, and describe each move fully.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Sat-navs, video games and architects’ plans all move shapes around without changing them: a lorry reversing into a bay is turned, a floor tile is slid along, a building plan is flipped to make its mirror twin. Three exact moves cover all of it.',
    sections: [
      {
        title: 'Translation: a slide',
        body: [
          'A **translation** slides every point of a shape the same distance in the same direction. Nothing turns and nothing flips, so the image has the same size, shape and direction as the original.',
          'We describe it with a **column vector** $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$. The top number is the move to the right ($a$ units; negative means left) and the bottom number is the move up ($b$ units; negative means down).',
          'To translate a point, add the top number to the $x$-coordinate and the bottom number to the $y$-coordinate. Do this for every corner, then join the image corners in the same order.'
        ],
        formula: '(x,\\ y) \\to (x + a,\\ y + b)',
        tip: 'To find the vector, subtract: image minus original. From $(2, 5)$ to $(6, 1)$ is $\\begin{pmatrix} 4 \\\\ -4 \\end{pmatrix}$. Check by adding it back.'
      },
      {
        title: 'Reflection: a flip',
        body: [
          'A **reflection** flips a shape over a **mirror line**. Each point and its image are the same perpendicular distance from the mirror, on opposite sides, so the mirror line is exactly halfway between them.',
          'For a vertical line $x = k$, only the $x$-coordinate changes: count the gap from the point to the line and go the same gap beyond it. For a horizontal line $y = k$, only the $y$-coordinate changes. The $x$-axis is the line $y = 0$ and the $y$-axis is the line $x = 0$.',
          'The image is the same size as the original, but it is back to front: a reflection reverses the order in which the corners go round.'
        ],
        formula: 'x = k:\\ (x,\\ y) \\to (2k - x,\\ y) \\qquad y = k:\\ (x,\\ y) \\to (x,\\ 2k - y)',
        tip: 'Always count the gap to the mirror line, not to the axis. The point $(5, 4)$ in $x = 2$ is $3$ units from the line, so its image is $3$ units on the other side: $x = -1$.'
      },
      {
        title: 'Rotation: a turn',
        body: [
          'A **rotation** turns a shape about a fixed point called the **centre**. To describe one you need three things: the centre, the angle and the direction (clockwise or anticlockwise). At Core level the angle is a multiple of $90^\\circ$, and the centre is the origin, a vertex of the shape or the midpoint of an edge.',
          'Every point stays the same distance from the centre. For a centre at the origin there are quick rules for a quarter turn: anticlockwise sends $(x, y)$ to $(-y, x)$, clockwise sends it to $(y, -x)$, and a half turn sends it to $(-x, -y)$ (clockwise or anticlockwise gives the same result).',
          'If the centre is not the origin, work from the centre: write down the move from the centre to the point, turn that move with the rule, then add it back on to the centre. Tracing paper and a pencil point on the centre will check any answer.'
        ],
        tip: 'Test the direction: turning $(1, 0)$ a quarter turn anticlockwise gives $(0, 1)$, straight up. If your rule does not do that, it is the clockwise one.'
      },
      {
        title: 'Describing a transformation fully',
        body: [
          'Exam questions say "describe fully the **single** transformation". Name the type, then give its details. A translation needs the vector. A reflection needs the equation of the mirror line. A rotation needs the centre, the angle and the direction. Leaving one out loses a mark.',
          'To decide the type, look at the two shapes. Same way round and same direction: a translation. Same way round but turned: a rotation. Back to front: a reflection. All three keep every length and angle, so the image is **congruent** to the original.'
        ],
        tip: 'To find a mirror line, join a corner to its image: the mirror line crosses that join at its midpoint, at right angles.'
      }
    ],
    keyFacts: [
      {label: 'Translation by $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$', tex: '(x,\\ y) \\to (x + a,\\ y + b)'},
      {label: 'Reflection in the line $x = k$', tex: '(x,\\ y) \\to (2k - x,\\ y)'},
      {label: 'Reflection in the line $y = k$', tex: '(x,\\ y) \\to (x,\\ 2k - y)'},
      {label: 'Rotation $90^\\circ$ anticlockwise about the origin', tex: '(x,\\ y) \\to (-y,\\ x)'},
      {label: 'Rotation $90^\\circ$ clockwise about the origin', tex: '(x,\\ y) \\to (y,\\ -x)'},
      {label: 'Rotation $180^\\circ$ about the origin', tex: '(x,\\ y) \\to (-x,\\ -y)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Translating a triangle',
      level: 1,
      question: 'Triangle $PQR$ has vertices $P(2, 1)$, $Q(5, 1)$ and $R(2, 4)$. It is translated by the vector $\\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}$. Write down the coordinates of the image.',
      steps: [
        {text: 'The top number is the move across: $-3$ means $3$ units left. The bottom number is the move up: $2$ units up.', tex: '\\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}: \\text{ 3 left, 2 up}'},
        {text: 'Every vertex moves the same way, so add $-3$ to each $x$-coordinate and $2$ to each $y$-coordinate.', tex: 'P(2,1) \\to P\'(2 - 3,\\ 1 + 2) = P\'(-1,\\ 3)'},
        {text: 'Do the same for $Q$ and $R$.', tex: 'Q(5,1) \\to Q\'(2,\\ 3) \\qquad R(2,4) \\to R\'(-1,\\ 6)'},
        {text: 'Check: $P\'Q\'$ is still $3$ units long and $P\'R\'$ still $3$ units, so the shape has not changed size.'}
      ],
      answer: '$P\'(-1, 3)$, $Q\'(2, 3)$, $R\'(-1, 6)$'
    },
    {
      title: 'Reflecting in a vertical line',
      level: 2,
      question: 'Triangle $ABC$ has vertices $A(3, 2)$, $B(6, 2)$ and $C(3, 4)$. It is reflected in the line $x = 1$. Write down the coordinates of the image of each vertex.',
      steps: [
        {text: 'The mirror line is vertical, so every $y$-coordinate stays the same. Only $x$ changes. Measure each vertex’s distance from the line $x = 1$.', tex: 'A: 3 - 1 = 2 \\qquad B: 6 - 1 = 5 \\qquad C: 3 - 1 = 2'},
        {text: 'Each vertex is to the right of the line, so its image is the same distance to the left of it: subtract the gap from $1$.', tex: 'A\': 1 - 2 = -1 \\qquad B\': 1 - 5 = -4 \\qquad C\': 1 - 2 = -1'},
        {text: 'Keep the $y$-coordinates.', tex: 'A\'(-1,\\ 2) \\qquad B\'(-4,\\ 2) \\qquad C\'(-1,\\ 4)'},
        {text: 'Check with the formula $x \\to 2k - x$ for $B$: $2 \\times 1 - 6 = -4$. It matches, and the line $x = 1$ is halfway between $6$ and $-4$.'}
      ],
      answer: '$A\'(-1, 2)$, $B\'(-4, 2)$, $C\'(-1, 4)$'
    },
    {
      title: 'Rotating about a vertex',
      level: 3,
      question: 'Triangle $ABC$ has vertices $A(3, 1)$, $B(6, 1)$ and $C(3, 3)$. Triangle $ABC$ is rotated through $90^\\circ$ anticlockwise about the vertex $A$. Find the coordinates of the images of $B$ and $C$.',
      steps: [
        {text: 'The centre is $A$, so $A$ does not move: $A\'= A(3, 1)$. For the other vertices, first find the move from the centre to the point.', tex: 'A \\to B: (6 - 3,\\ 1 - 1) = (3,\\ 0) \\qquad A \\to C: (3 - 3,\\ 3 - 1) = (0,\\ 2)'},
        {text: 'Turn each of those moves a quarter turn anticlockwise using $(x, y) \\to (-y, x)$. The distance from the centre does not change.', tex: '(3,\\ 0) \\to (0,\\ 3) \\qquad (0,\\ 2) \\to (-2,\\ 0)'},
        {text: 'Add the turned moves back on to the centre $A(3, 1)$.', tex: 'B\' = (3 + 0,\\ 1 + 3) = (3,\\ 4) \\qquad C\' = (3 - 2,\\ 1 + 0) = (1,\\ 1)'},
        {text: 'Sense check: $AB$ pointed right, and a quarter turn anticlockwise makes it point up, so $B\'$ is directly above $A$. $AC$ pointed up, so $AC\'$ now points left. Both agree.'}
      ],
      answer: '$B\'(3, 4)$ and $C\'(1, 1)$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '"$4$ right and $2$ up" written as $\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$.',
      right: '$\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$: the move across comes first (top), the move up second (bottom).',
      why: 'The vector is written in the same order as $(x, y)$: across, then up. Test with $(0, 0)$: $\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$ takes it to $(2, 4)$, which is only $2$ across.'
    },
    {
      wrong: 'Reflecting $(5, 4)$ in the line $x = 2$ and writing $(-5, 4)$.',
      right: '$(5, 4)$ is $3$ units right of the line, so the image is $3$ units left of it: $(-1, 4)$.',
      why: 'Changing the sign reflects in the $y$-axis ($x = 0$), not in $x = 2$. Count the gap to the mirror line you were given. The mirror must be halfway between the point and its image: halfway between $5$ and $-5$ is $0$, not $2$.'
    },
    {
      wrong: 'Using the rule $(x, y) \\to (-y, x)$ for a clockwise turn, or for a centre that is not the origin.',
      right: 'Anticlockwise is $(-y, x)$ and clockwise is $(y, -x)$. For another centre, turn the move from the centre, then add the centre back.',
      why: 'Test with $(1, 0)$ turning a quarter turn clockwise: it should end up pointing down, at $(0, -1)$. The rule $(-y, x)$ gives $(0, 1)$, which is up. The origin rules only work when the centre is the origin.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Reflect the point $(3, 2)$ in the $x$-axis. Give the coordinates of the image.',
      answer: {type: 'point', value: [3, -2]},
      hint: 'The $x$-axis is the mirror. The point is above it, so the image is the same distance below it.',
      solution: ['$(3, 2)$ is $2$ units above the $x$-axis.', 'Its image is $2$ units below: $(3, -2)$.'],
      figure: gridFig([dot([3, 2], 'P', 'ne'), {seg: [[-1, 0], [6, 0]], color: 'orange', dashed: true}], [[3, 2], [3, -2]])
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The point $(2, 5)$ is translated by the vector $\\begin{pmatrix} 3 \\\\ -4 \\end{pmatrix}$. Find the image.',
      answer: {type: 'point', value: [5, 1]},
      hint: 'Add the top number to the $x$-coordinate and the bottom number to the $y$-coordinate.',
      solution: ['$x$: $2 + 3 = 5$.', '$y$: $5 + (-4) = 1$.', 'The image is $(5, 1)$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The point $(2, 1)$ is rotated through $90^\\circ$ clockwise about the origin. Find the image.',
      answer: {type: 'point', value: [1, -2]},
      hint: 'Clockwise quarter turn: $(x, y)$ becomes $(y, -x)$. Sketch it to check which quadrant it lands in.',
      solution: ['Clockwise quarter turn about the origin: $(x, y) \\to (y, -x)$.', '$(2, 1) \\to (1, -2)$.', 'Check: $(2, 1)$ is in the top right, and a clockwise turn takes it into the bottom right. It is still $\\sqrt{5}$ from the origin.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Triangle $A$ has vertices $(1, 1)$, $(3, 1)$ and $(1, 2)$. Triangle $B$ has vertices $(5, 3)$, $(7, 3)$ and $(5, 4)$. Triangle $B$ is the same way round as $A$. Which single transformation maps $A$ onto $B$?',
      figure: gridFig([tri([[1, 1], [3, 1], [1, 2]], 'blue', 'A'), tri([[5, 3], [7, 3], [5, 4]], 'orange', 'B')], [[1, 1], [7, 4]], 1),
      answer: {
        type: 'mcq',
        choices: ['A translation by $\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$', 'A translation by $\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}$', 'A translation by $\\begin{pmatrix} -4 \\\\ -2 \\end{pmatrix}$', 'A rotation of $90^\\circ$ about the origin'],
        correct: 0,
        why: {
          1: 'You swapped the two numbers. The move across ($4$) goes on top and the move up ($2$) underneath.',
          2: 'That vector takes $B$ back onto $A$. The question asks for $A$ onto $B$, so the signs must be the other way: image minus original.',
          3: 'A rotation turns the shape, but $B$ is the same way round as $A$, so it is a slide, not a turn.'
        }
      },
      hint: 'Compare matching corners: how far does $(1, 1)$ move across and up to reach $(5, 3)$?',
      solution: ['$B$ is the same way round as $A$ and is the same size, so it is a slide: a translation.', '$(1, 1) \\to (5, 3)$: $4$ across and $2$ up. Check $(3, 1) \\to (7, 3)$.', 'The vector is $\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}$.']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: 'Reflect the point $(-3, 4)$ in the line $x = 1$. Give the coordinates of the image.',
      answer: {type: 'point', value: [5, 4]},
      hint: 'The line is vertical, so $y$ stays at $4$. How far is $-3$ from $1$? Go that far past the line.',
      solution: ['$-3$ is $1 - (-3) = 4$ units to the left of the line $x = 1$.', 'The image is $4$ units to the right of it: $1 + 4 = 5$.', 'The $y$-coordinate does not change: $(5, 4)$.'],
      figure: gridFig([dot([-3, 4], 'P', 'nw'), ...mirror('x', 1, [-5, 7, -1, 6])], [[-3, 4], [5, 4]], 1)
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Reflect the point $(2, -5)$ in the line $y = -1$. Give the coordinates of the image.',
      answer: {type: 'point', value: [2, 3]},
      hint: 'The line is horizontal, so $x$ stays at $2$. How far below the line is the point?',
      solution: ['$-5$ is $4$ units below the line $y = -1$.', 'The image is $4$ units above it: $-1 + 4 = 3$.', 'The $x$-coordinate does not change: $(2, 3)$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The point $(-4, 3)$ is rotated through $180^\\circ$ about the origin. Give the coordinates of the image.',
      answer: {type: 'point', value: [4, -3]},
      hint: 'A half turn about the origin sends a point to the opposite side of the origin, the same distance away.',
      solution: ['A half turn about the origin: $(x, y) \\to (-x, -y)$.', '$(-4, 3) \\to (4, -3)$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A translation maps the point $(-2, 4)$ onto the point $(5, 1)$. Write down the translation vector. Type it as $(x, y)$: the move across first, then the move up.',
      answer: {type: 'point', value: [7, -3]},
      hint: 'Image minus original, coordinate by coordinate. A negative answer means left or down.',
      solution: ['Across: $5 - (-2) = 7$.', 'Up: $1 - 4 = -3$ (that is, $3$ down).', 'The vector is $\\begin{pmatrix} 7 \\\\ -3 \\end{pmatrix}$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A reflection maps the point $P(1, 3)$ onto $P\'(7, 3)$. Write down the equation of the mirror line.',
      answer: {type: 'text', accept: ['x=4', 'x = 4']},
      hint: 'The mirror line is halfway between a point and its image. The $y$-coordinates match, so the line is vertical: $x = $ the middle of $1$ and $7$.',
      solution: ['Both points have $y = 3$, so the join is horizontal and the mirror line is vertical: $x = k$.', '$k$ is halfway between $1$ and $7$: $\\dfrac{1 + 7}{2} = 4$.', 'The mirror line is $x = 4$.'],
      figure: gridFig([dot([1, 3], 'P', 'ne'), dot([7, 3], 'P\'', 'ne', 'orange')], [[1, 3], [7, 3]], 1)
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Triangle $T$ is reflected in a mirror line to give triangle $T\'$. Which of these is different for $T\'$ compared with $T$?',
      answer: {
        type: 'mcq',
        choices: ['The length of each side', 'The size of each angle', 'The order of the corners $A, B, C$: clockwise becomes anticlockwise', 'The area'],
        correct: 2,
        why: {
          0: 'A reflection keeps every length, so the image is congruent to the original.',
          1: 'Angles are not changed by a reflection.',
          3: 'The shape is the same size, so the area is the same.'
        }
      },
      hint: 'Think of your reflection in a mirror: is it the same size as you? Which hand is which?',
      solution: ['A reflection keeps all lengths, angles and areas.', 'What changes is the direction round the shape: if $A, B, C$ went clockwise, then $A\', B\', C\'$ go anticlockwise. The image is back to front.']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'Triangle $A$ has vertices $(1, 1)$, $(3, 1)$ and $(3, 2)$. Triangle $B$ has vertices $(-1, 1)$, $(-1, 3)$ and $(-2, 3)$. Describe fully the single transformation that maps $A$ onto $B$.',
      figure: gridFig([tri([[1, 1], [3, 1], [3, 2]], 'blue', 'A'), tri([[-1, 1], [-1, 3], [-2, 3]], 'orange', 'B')], [[-2, 1], [3, 3]], 1.2),
      answer: {
        type: 'mcq',
        choices: ['Rotation, $90^\\circ$ anticlockwise, centre $(0, 0)$', 'Rotation, $90^\\circ$ clockwise, centre $(0, 0)$', 'Rotation, $180^\\circ$, centre $(0, 0)$', 'Reflection in the $y$-axis'],
        correct: 0,
        why: {
          1: 'Test one corner: a clockwise quarter turn sends $(3, 1)$ to $(1, -3)$, not to $(-1, 3)$. The turn is anticlockwise.',
          2: 'A half turn would send $(3, 1)$ to $(-3, -1)$. $B$ is a quarter turn from $A$, not a half turn.',
          3: 'A reflection in the $y$-axis would send $(3, 1)$ to $(-3, 1)$ and keep the triangle flat along the bottom. Here the corner $(3, 1)$ goes to $(-1, 3)$.'
        }
      },
      hint: 'Is B back to front or just turned? Follow the corner at the right angle, then test a quarter-turn rule on $(3, 1)$.',
      solution: ['$A$ and $B$ face different ways but are not back to front, so this is a rotation about the origin.', 'Try $(x, y) \\to (-y, x)$: $(1, 1) \\to (-1, 1)$, $(3, 1) \\to (-1, 3)$, $(3, 2) \\to (-2, 3)$. All three match $B$.', 'Rotation, $90^\\circ$ anticlockwise, centre $(0, 0)$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'Triangle $PQR$ has vertices $P(1, 2)$, $Q(4, 2)$ and $R(4, 5)$. It is reflected in the line $x = 6$. Write down the coordinates of $R\'$, the image of $R$.',
      figure: gridFig([tri([[1, 2], [4, 2], [4, 5]], 'blue', 'PQR'), ...mirror('x', 6, [-1, 10, -1, 7])], [[1, 2], [8, 5]], 1.2),
      answer: {type: 'point', value: [8, 5]},
      hint: 'The mirror is vertical, so $y$ stays the same. How far is $R$ from the line $x = 6$?',
      solution: ['$R(4, 5)$ is $6 - 4 = 2$ units to the left of the line $x = 6$.', 'Its image is $2$ units to the right: $6 + 2 = 8$.', 'The height does not change: $R\'(8, 5)$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The point $A(4, 1)$ is rotated through $90^\\circ$ clockwise about the point $B(2, 1)$. Find the coordinates of the image of $A$.',
      figure: gridFig([dot([2, 1], 'B', 'sw', 'white'), dot([4, 1], 'A', 'ne'), {seg: [[2, 1], [4, 1]], color: 'muted', dashed: true}], [[2, 1], [4, 1], [2, -1]], 1.5),
      answer: {type: 'point', value: [2, -1]},
      hint: 'Start from the centre: write down the move from $B$ to $A$, turn that move with the clockwise rule, then add $B$ back.',
      solution: ['Move from $B$ to $A$: $(4 - 2,\\ 1 - 1) = (2, 0)$.', 'Clockwise quarter turn $(x, y) \\to (y, -x)$: $(2, 0) \\to (0, -2)$.', 'Add the centre back: $(2 + 0,\\ 1 + (-2)) = (2, -1)$.', 'Check: $A$ was $2$ to the right of $B$; after a clockwise turn it is $2$ directly below $B$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Triangle $ABC$ has vertices $A(2, 3)$, $B(6, 3)$ and $C(4, 6)$. It is translated so that $A$ moves to $A\'(-1, 7)$. Find the coordinates of $C\'$, the image of $C$.',
      figure: gridFig([tri([[2, 3], [6, 3], [4, 6]], 'blue', 'ABC'), dot([-1, 7], 'A\'', 'nw', 'orange')], [[-1, 3], [6, 7]], 1.5),
      answer: {type: 'point', value: [1, 10]},
      hint: 'Use $A$ and $A\'$ to find the translation vector first. Then apply it to $C$.',
      solution: ['Vector: $A\' - A = (-1 - 2,\\ 7 - 3) = (-3, 4)$.', 'Every point moves the same way: $C\' = (4 - 3,\\ 6 + 4)$.', '$C\' = (1, 10)$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A shape is reflected in the line $x = k$. The point $(-3, 4)$ has image $(9, 4)$. Find the value of $k$.',
      answer: {type: 'number', value: 3},
      hint: 'The mirror line lies exactly halfway between a point and its image.',
      solution: ['The $y$-coordinates match, so the mirror is vertical, at $x = k$.', '$k$ is the midpoint of $-3$ and $9$: $\\dfrac{-3 + 9}{2} = 3$.', 'Check: $-3$ is $6$ left of $3$ and $9$ is $6$ right of $3$. So $k = 3$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // L1: translate a point by a column vector (three phrasings)
      id: 'g-translate', level: 1,
      make(r) {
        const x = r.nonzero(-5, 5), y = r.nonzero(-5, 5), a = r.nonzero(-6, 6), b = r.nonzero(-6, 6);
        const name = r.pick(['P', 'Q', 'A', 'M']);
        const style = r.int(0, 2);
        const words = `$${Math.abs(a)}$ unit${Math.abs(a) === 1 ? '' : 's'} ${a > 0 ? 'right' : 'left'} and $${Math.abs(b)}$ unit${Math.abs(b) === 1 ? '' : 's'} ${b > 0 ? 'up' : 'down'}`;
        const prompt = style === 0
          ? `The point $${name}(${n(x)}, ${n(y)})$ is translated by the vector $${vec(a, b)}$. Find the coordinates of the image of $${name}$.`
          : style === 1
            ? `A counter is at $(${n(x)}, ${n(y)})$ on a coordinate grid. It is moved ${words}. Where does it end up?`
            : `Translate the point $(${n(x)}, ${n(y)})$ by $${vec(a, b)}$.`;
        return {
          level: 1, calc: false, prompt,
          figure: gridFig([dot([x, y], style === 0 ? name : 'P', 'ne')], [[x, y]], 1.5),
          answer: {type: 'point', value: [x + a, y + b]},
          hint: 'Add the top number to the $x$-coordinate and the bottom number to the $y$-coordinate. Negative means left or down.',
          solution: [`Across: $${n(x)} + ${par(a)} = ${n(x + a)}$.`, `Up: $${n(y)} + ${par(b)} = ${n(y + b)}$.`, `The image is $(${n(x + a)}, ${n(y + b)})$.`]
        };
      }
    },
    {
      // L1: reflect a point in the x-axis or the y-axis
      id: 'g-reflect-axis', level: 1,
      make(r) {
        const x = r.nonzero(-6, 6), y = r.nonzero(-6, 6), onX = r.chance(0.5);
        const axis = onX ? '$x$-axis' : '$y$-axis';
        const img = onX ? [x, -y] : [-x, y];
        const side = onX ? (y > 0 ? 'above' : 'below') : (x > 0 ? 'to the right of' : 'to the left of');
        const gap = Math.abs(onX ? y : x);
        return {
          level: 1, calc: false,
          prompt: `Reflect the point $(${n(x)}, ${n(y)})$ in the ${axis}. Give the coordinates of the image.`,
          figure: gridFig([dot([x, y], 'P', x > 0 ? 'ne' : 'nw')], [[x, y]], 1.5),
          answer: {type: 'point', value: img},
          hint: onX ? 'The $x$-axis is the mirror, so the point stays in the same column. Only the height changes.' : 'The $y$-axis is the mirror, so the point stays in the same row. Only the distance from the axis changes sign.',
          solution: [`The point is $${gap}$ unit${gap === 1 ? '' : 's'} ${side} the ${axis}.`, `Its image is $${gap}$ unit${gap === 1 ? '' : 's'} on the other side, so ${onX ? '$y$ changes sign' : '$x$ changes sign'}.`, `The image is $(${n(img[0])}, ${n(img[1])})$.`]
        };
      }
    },
    {
      // L2: reflect a point in x = k or y = k
      id: 'g-reflect-line', level: 2,
      make(r) {
        const vertical = r.chance(0.5), k = r.nonzero(-3, 4);
        let d = r.nonzero(-5, 5);
        const other = r.nonzero(-5, 5);
        const along = k + d, img = k - d;
        const P = vertical ? [along, other] : [other, along];
        const Q = vertical ? [img, other] : [other, img];
        const line = vertical ? `x = ${n(k)}` : `y = ${n(k)}`;
        const dir = vertical ? (d > 0 ? 'right of' : 'left of') : (d > 0 ? 'above' : 'below');
        const dir2 = vertical ? (d > 0 ? 'left' : 'right') : (d > 0 ? 'below' : 'above');
        const nm = r.pick(['P', 'A', 'T']);
        const fig = gridFig([], [P, [vertical ? k : 0, vertical ? 0 : k], ...(vertical ? [[img, other]] : [[other, img]])], 1.5);
        fig.items = [dot(P, nm, 'ne'), ...mirror(vertical ? 'x' : 'y', k, fig.view)];
        return {
          level: 2, calc: false,
          prompt: `Reflect the point $${nm}(${n(P[0])}, ${n(P[1])})$ in the line $${line}$. Give the coordinates of the image.`,
          figure: fig,
          answer: {type: 'point', value: Q},
          hint: vertical ? 'The mirror is vertical, so $y$ stays the same. Count how far $x$ is from the line, then go that far on the other side.' : 'The mirror is horizontal, so $x$ stays the same. Count how far $y$ is from the line, then go that far on the other side.',
          solution: [`The point is $${Math.abs(d)}$ unit${Math.abs(d) === 1 ? '' : 's'} ${dir} the line $${line}$.`, `The image is $${Math.abs(d)}$ unit${Math.abs(d) === 1 ? '' : 's'} ${dir2} the line: $${n(k)} ${d > 0 ? '-' : '+'} ${Math.abs(d)} = ${n(img)}$.`, `The ${vertical ? '$y$' : '$x$'}-coordinate does not change: $(${n(Q[0])}, ${n(Q[1])})$.`]
        };
      }
    },
    {
      // L2: rotate a point about the origin (quarter turns and half turn)
      id: 'g-rotate-origin', level: 2,
      make(r) {
        const x = r.nonzero(-6, 6), y = r.nonzero(-6, 6), kind = r.pick(['cw', 'acw', 'half']);
        const [ix, iy] = rot(x, y, kind);
        const nm = r.pick(['P', 'Q', 'R']);
        const prompt = kind === 'half'
          ? `The point $${nm}(${n(x)}, ${n(y)})$ is rotated through $180^\\circ$ about the origin. Find the coordinates of its image.`
          : `Rotate the point $${nm}(${n(x)}, ${n(y)})$ through $90^\\circ$ ${kind === 'cw' ? 'clockwise' : 'anticlockwise'} about the origin. Give the coordinates of the image.`;
        return {
          level: 2, calc: false, prompt,
          figure: gridFig([dot([x, y], nm, x > 0 ? 'ne' : 'nw')], [[x, y], [ix, iy]], 1.5),
          answer: {type: 'point', value: [ix, iy]},
          hint: kind === 'half' ? 'A half turn about the origin sends a point to the opposite side, the same distance away: both signs change.' : 'Use the quarter-turn rule for this direction, and check which quadrant the image should be in.',
          solution: [`Rule for ${TURN[kind]} about the origin: $${RULE[kind]}$.`, `$(${n(x)},\\ ${n(y)}) \\to (${n(ix)},\\ ${n(iy)})$.`]
        };
      }
    },
    {
      // L2: find the translation vector that maps one point to another
      id: 'g-find-vector', level: 2,
      make(r) {
        const x = r.nonzero(-5, 5), y = r.nonzero(-5, 5), a = r.nonzero(-6, 6), b = r.nonzero(-6, 6);
        const X = x + a, Y = y + b;
        return {
          level: 2, calc: false,
          prompt: `A translation maps $P(${n(x)}, ${n(y)})$ onto $P\'(${n(X)}, ${n(Y)})$. Write down the translation vector, typed as $(x, y)$: the move across first, then the move up.`,
          figure: gridFig([dot([x, y], 'P', 'sw'), dot([X, Y], 'P\'', 'ne', 'orange'), {seg: [[x, y], [X, y]], color: 'muted', dashed: true}, {seg: [[X, y], [X, Y]], color: 'muted', dashed: true}], [[x, y], [X, Y]], 1.5),
          answer: {type: 'point', value: [a, b]},
          hint: 'Image minus original for each coordinate. A negative answer means a move left or down.',
          solution: [`Across: $${n(X)} - ${par(x)} = ${n(a)}$.`, `Up: $${n(Y)} - ${par(y)} = ${n(b)}$.`, `The vector is $${vec(a, b)}$.`]
        };
      }
    },
    {
      // L2: find the mirror line from a point and its image
      id: 'g-mirror-line', level: 2,
      make(r) {
        const vertical = r.chance(0.5), k = r.nonzero(-4, 5);
        const d = r.int(1, 5) * r.sign();
        const other = r.nonzero(-5, 5);
        const p = k + d, q = k - d;
        const P = vertical ? [p, other] : [other, p], Q = vertical ? [q, other] : [other, q];
        const v = n(k);
        const forms = vertical ? [`x=${k}`, `x = ${k}`, `x=${v}`, `x = ${v}`] : [`y=${k}`, `y = ${k}`, `y=${v}`, `y = ${v}`];
        const sw = s => s.replace(/-/g, '−');
        return {
          level: 2, calc: false,
          prompt: `A reflection maps the point $A(${n(P[0])}, ${n(P[1])})$ onto $A\'(${n(Q[0])}, ${n(Q[1])})$. Write down the equation of the mirror line.`,
          figure: gridFig([dot(P, 'A', 'ne'), dot(Q, 'A\'', 'ne', 'orange')], [P, Q], 1.5),
          answer: {type: 'text', accept: [...forms, ...forms.map(sw)]},
          hint: `The mirror line is halfway between a point and its image. The ${vertical ? '$y$' : '$x$'}-coordinates match, so the line is ${vertical ? 'vertical' : 'horizontal'}: find the middle of the ${vertical ? '$x$' : '$y$'}-coordinates.`,
          solution: [`The ${vertical ? '$y$' : '$x$'}-coordinates are equal, so the line is ${vertical ? 'vertical: $x = k$' : 'horizontal: $y = k$'}.`, `$k = \\dfrac{${p === 0 || q === 0 ? n(p + q) : `${n(p)} + ${par(q)}`}}{2} = ${v}$.`, `The mirror line is $${vertical ? 'x' : 'y'} = ${v}$.`]
        };
      }
    },
    {
      // L3: rotate a point about a centre that is not the origin
      id: 'g-rotate-centre', level: 3,
      make(r) {
        const cx = r.nonzero(-3, 4), cy = r.nonzero(-3, 4);
        const dx = r.nonzero(-4, 4), dy = r.nonzero(-4, 4), kind = r.pick(['cw', 'acw', 'half']);
        const [rx, ry] = rot(dx, dy, kind);
        const P = [cx + dx, cy + dy], I = [cx + rx, cy + ry];
        const turn = kind === 'half' ? '$180^\\circ$' : `$90^\\circ$ ${kind === 'cw' ? 'clockwise' : 'anticlockwise'}`;
        return {
          level: 3, calc: false,
          prompt: `The point $P(${n(P[0])}, ${n(P[1])})$ is rotated through ${turn} about the point $C(${n(cx)}, ${n(cy)})$. Find the coordinates of the image of $P$.`,
          figure: gridFig([dot([cx, cy], 'C', 'sw', 'white'), dot(P, 'P', 'ne'), {seg: [[cx, cy], P], color: 'muted', dashed: true}], [[cx, cy], P, I], 1.5),
          answer: {type: 'point', value: I},
          hint: 'Work from the centre: write the move from $C$ to $P$, turn that move, then add $C$ back on.',
          solution: [`Move from $C$ to $P$: $(${n(P[0])} - ${par(cx)},\\ ${n(P[1])} - ${par(cy)}) = (${n(dx)},\\ ${n(dy)})$.`, `Turn it (${TURN[kind]}), using $${RULE[kind]}$: $(${n(dx)},\\ ${n(dy)}) \\to (${n(rx)},\\ ${n(ry)})$.`, `Add $C$ back: $(${n(cx)} + ${par(rx)},\\ ${n(cy)} + ${par(ry)}) = (${n(I[0])},\\ ${n(I[1])})$.`]
        };
      }
    },
    {
      // L3: a triangle is reflected in a line; find the image of one vertex
      id: 'g-reflect-triangle', level: 3,
      make(r) {
        const vertical = r.chance(0.5), k = r.int(3, 6);
        // vertices sit on one side of the mirror (distances 1..5 from it), spread along the mirror
        const ds = [r.int(1, 5), r.int(1, 5), r.int(1, 5)];
        const along = [r.int(-3, -1), r.int(0, 2), r.int(3, 4)];
        const side = r.sign();
        const V = ds.map((d, i) => (vertical ? [k + side * d, along[i]] : [along[i], k + side * d]));
        if (collinear(V)) ds[1] = ds[1] === 5 ? 4 : ds[1] + 1, V[1] = vertical ? [k + side * ds[1], along[1]] : [along[1], k + side * ds[1]];
        const names = ['A', 'B', 'C'], w = r.int(0, 2);
        const I = vertical ? [k - side * ds[w], along[w]] : [along[w], k - side * ds[w]];
        const line = vertical ? `x = ${k}` : `y = ${k}`;
        const all = [...V, I];
        const fig = gridFig([], all, 1.5);
        fig.items = [tri(V, 'blue', 'ABC'), ...mirror(vertical ? 'x' : 'y', k, fig.view)];
        return {
          level: 3, calc: false,
          prompt: `Triangle $ABC$ has vertices $A(${n(V[0][0])}, ${n(V[0][1])})$, $B(${n(V[1][0])}, ${n(V[1][1])})$ and $C(${n(V[2][0])}, ${n(V[2][1])})$. It is reflected in the line $${line}$. Write down the coordinates of $${names[w]}\'$.`,
          figure: fig,
          answer: {type: 'point', value: I},
          hint: `The mirror line is ${vertical ? 'vertical, so every $y$-coordinate stays the same' : 'horizontal, so every $x$-coordinate stays the same'}. Count the gap from ${names[w]} to the line.`,
          solution: [`${names[w]} is $${Math.abs(ds[w])}$ unit${ds[w] === 1 ? '' : 's'} from the line $${line}$.`, `Its image is the same distance on the other side: $${n(k)} ${side > 0 ? '-' : '+'} ${ds[w]} = ${n(I[vertical ? 0 : 1])}$.`, `${vertical ? 'The height' : 'The $x$-coordinate'} is unchanged: $${names[w]}\'(${n(I[0])}, ${n(I[1])})$.`]
        };
      }
    },
    {
      // L3: translation found from one vertex, applied to another
      id: 'g-translate-two', level: 3,
      make(r) {
        const A = [r.nonzero(-4, 4), r.nonzero(-4, 4)];
        const B = [A[0] + r.int(2, 5), A[1] + r.int(-3, 3)];
        const C = [A[0] + r.int(0, 3), A[1] + r.int(2, 5)];
        if (collinear([A, B, C])) C[0] += 1;
        const a = r.nonzero(-5, 5), b = r.nonzero(-5, 5);
        const A2 = [A[0] + a, A[1] + b];
        const w = r.chance(0.5) ? 'B' : 'C', P = w === 'B' ? B : C;
        const I = [P[0] + a, P[1] + b];
        return {
          level: 3, calc: false,
          prompt: `Triangle $ABC$ has vertices $A(${n(A[0])}, ${n(A[1])})$, $B(${n(B[0])}, ${n(B[1])})$ and $C(${n(C[0])}, ${n(C[1])})$. It is translated so that $A$ moves to $A\'(${n(A2[0])}, ${n(A2[1])})$. Find the coordinates of $${w}\'$, the image of $${w}$.`,
          figure: gridFig([tri([A, B, C], 'blue', 'ABC'), dot(A2, 'A\'', 'ne', 'orange')], [A, B, C, A2], 1.5),
          answer: {type: 'point', value: I},
          hint: 'Use $A$ and $A\'$ to find the translation vector first. Every point moves by the same vector.',
          solution: [`Vector: $(${n(A2[0])} - ${par(A[0])},\\ ${n(A2[1])} - ${par(A[1])}) = (${n(a)},\\ ${n(b)})$.`, `$${w}\' = (${n(P[0])} + ${par(a)},\\ ${n(P[1])} + ${par(b)})$.`, `$${w}\' = (${n(I[0])},\\ ${n(I[1])})$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Moving shapes',
        layout: 'figure',
        figure: {view: [-0.5, 9.2, -0.3, 3.8], equal: true},
        beats: [
          {say: 'You can move a shape three ways: slide it, flip it, or turn it. On a grid, each has an exact name and rule.',
            do: [{title: 'Moving shapes'}, {draw: {poly: [[1, 1], [3, 1], [1, 3]], id: 'T', color: 'blue', fill: true, label: '$A$'}}]},
          {say: 'First, the slide. Every point moves the same distance in the same direction, and nothing turns.',
            do: [{draw: {poly: [[1, 1], [3, 1], [1, 3]], id: 's', color: 'orange', fill: true}}, {animate: {id: 's', to: {poly: [[6, 1], [8, 1], [6, 3]]}, dur: 1.8}}]},
          {say: 'Slides, flips and turns never change size or shape: the new shape is congruent to the old. Let’s take them one at a time.',
            do: [{text: 'Same size, same shape: the image is **congruent**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Translation',
        layout: 'split',
        figure: {view: [-0.6, 9.2, -0.6, 5.6], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'A translation slides a shape without turning it. Here is triangle A.',
            do: [{title: 'Translation'}, {draw: {poly: [[1, 1], [4, 1], [1, 3]], color: 'blue', fill: true, label: '$A$'}}]},
          {say: 'A column vector describes the slide: the top number is how far right, the bottom how far up.',
            do: [{math: '\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}', id: 'v', note: '4 right, 2 up'}]},
          {say: 'Follow the top corner, at one, three. Four to the right, then two up.',
            do: [{draw: [{point: [1, 3], color: 'yellow', label: '$P$', anchor: 'nw'}, {seg: [[1, 3], [5, 3]], color: 'green', dashed: true, label: '$4$', anchor: 's'}, {seg: [[5, 3], [5, 5]], color: 'pink', dashed: true, label: '$2$', anchor: 'e'}]}]},
          {say: 'It lands at five, five. Adding the vector does the same job.',
            do: [{draw: {point: [5, 5], color: 'yellow', label: '$P\'$', anchor: 'n'}}, {math: '(1,\\ 3) \\to (1 + 4,\\ 3 + 2)', id: 'm1'}, {math: '= (5,\\ 5)', id: 'm2'}]},
          {say: 'Move every corner the same way and join up. Triangle B is identical to A, just moved.',
            do: [{draw: [{poly: [[5, 3], [8, 3], [5, 5]], color: 'orange', fill: true}, {label: [6.4, 3.6], text: '$B$', anchor: 'e'}]}]},
          {say: 'Negative means left, or down. Your turn: move minus two, three, by five, minus four.',
            do: [{clear: 'board'}, {text: 'Translate $(-2, 3)$ by $\\begin{pmatrix} 5 \\\\ -4 \\end{pmatrix}$.'}, {try: 'Translate $(-2, 3)$ by $\\begin{pmatrix} 5 \\\\ -4 \\end{pmatrix}$.', seconds: 7}]},
          {say: 'Five right takes minus two to three. Four down takes three to minus one.',
            do: [{answer: '$(-2 + 5,\\ 3 - 4) = (3,\\ -1)$'}]}
        ]
      },
      {
        chapter: 'Reflection',
        layout: 'split',
        figure: {view: [-3, 7, -1.2, 5.2], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'A reflection flips a shape over a mirror line. Here is triangle A, and the mirror line x equals two.',
            do: [{title: 'Reflection'}, {draw: [{poly: [[3, 1], [6, 2], [3, 3]], color: 'blue', fill: true}, {label: [4.5, 1.5], text: '$A$', anchor: 's'}]},
              {draw: [{seg: [[2, -0.8], [2, 4.5]], color: 'orange', dashed: true}, {label: [2, 4.5], text: '$x = 2$', anchor: 'n', color: 'orange'}]}]},
          {say: 'Look at the corner at three, one. It is one unit to the right of the mirror.',
            do: [{draw: [{point: [3, 1], color: 'yellow', label: '$P$', anchor: 'se'}, {seg: [[2, 1], [3, 1]], color: 'green', dashed: true, label: '$1$', anchor: 'n'}]}]},
          {say: 'Its image is one unit left of the mirror, at one, one. The mirror is exactly halfway between them.',
            do: [{draw: [{point: [1, 1], color: 'yellow', label: '$P\'$', anchor: 'sw'}, {seg: [[1, 1], [2, 1]], color: 'green', dashed: true, label: '$1$', anchor: 'n'}]}, {math: '(3,\\ 1) \\to (1,\\ 1)', id: 'r1'}]},
          {say: 'The corner at six, two is four units from the mirror, so its image is four units on the other side: minus two, two.',
            do: [{draw: [{seg: [[2, 2], [6, 2]], color: 'pink', dashed: true, label: '$4$', anchor: 'n'}, {seg: [[-2, 2], [2, 2]], color: 'pink', dashed: true, label: '$4$', anchor: 'n', labelAt: 0.25}]}, {math: '(6,\\ 2) \\to (-2,\\ 2)', id: 'r2'}]},
          {say: 'Join the image corners. Triangle B is the same size as A, but back to front.',
            do: [{draw: [{poly: [[1, 1], [-2, 2], [1, 3]], color: 'orange', fill: true}, {label: [-0.5, 1.5], text: '$B$', anchor: 's'}]}]},
          {say: 'The axes are mirror lines too. The x-axis changes the sign of y; the y-axis changes the sign of x.',
            do: [{math: '\\text{x-axis: } (x,\\ y) \\to (x,\\ -y)', id: 'r3'}, {math: '\\text{y-axis: } (x,\\ y) \\to (-x,\\ y)', id: 'r4'}]},
          {say: 'Your turn. Reflect the point five, four in the line x equals two.',
            do: [{clear: 'board'}, {text: 'Reflect $(5, 4)$ in the line $x = 2$.'}, {try: 'Reflect $(5, 4)$ in the line $x = 2$.', seconds: 7}]},
          {say: 'Five is three right of the mirror, so the image is three left of it: minus one. The height stays four.',
            do: [{answer: '$2 - 3 = -1$, so the image is $(-1,\\ 4)$'}]}
        ]
      },
      {
        chapter: 'Rotation',
        layout: 'split',
        figure: {view: [-3.8, 6, -0.9, 5.8], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'A rotation needs three things: the centre, the angle, and the direction.',
            do: [{title: 'Rotation'}, {text: '**Centre**, **angle**, **direction**'}, {draw: [{poly: [[2, 1], [5, 1], [2, 3]], color: 'blue', fill: true, label: '$A$'}, {point: [0, 0], color: 'white', label: '$O$', anchor: 'sw'}]}]},
          {say: 'Turn triangle A a quarter turn anticlockwise about the origin. Follow the corner at two, one.',
            do: [{draw: [{point: [2, 1], color: 'yellow', label: '$P$', anchor: 'se'}, {seg: [[0, 0], [2, 1]], color: 'muted', dashed: true}, {seg: [[0, 0], [-1, 2]], color: 'muted', dashed: true}, {arc: [[0, 0], 1.2, 26.6, 116.6], color: 'yellow', label: '$90^\\circ$', anchor: 'ne'}]}]},
          {say: 'The line from the centre turns through a right angle, keeping its length. The corner lands at minus one, two.',
            do: [{draw: {point: [-1, 2], color: 'yellow', label: '$P\'$', anchor: 'nw'}}, {math: '(2,\\ 1) \\to (-1,\\ 2)', id: 'r1'}]},
          {say: 'Notice the pattern. The coordinates swap places, and the new first one changes sign.',
            do: [{math: '(x,\\ y) \\to (-y,\\ x)', id: 'r2', note: 'anticlockwise'}, {box: 'r2'}]},
          {say: 'Turn every corner the same way. Triangle B is A, turned a quarter turn about the origin.',
            do: [{draw: [{poly: [[-1, 2], [-1, 5], [-3, 2]], color: 'orange', fill: true}, {label: [-1.4, 3.9], text: '$B$', anchor: 'e'}]}]},
          {say: 'A quarter turn clockwise goes the other way: x, y becomes y, minus x.',
            do: [{math: '(x,\\ y) \\to (y,\\ -x)', id: 'r3', note: 'clockwise'}]},
          {say: 'And a half turn becomes minus x, minus y. Clockwise or anticlockwise makes no difference.',
            do: [{math: '(x,\\ y) \\to (-x,\\ -y)', id: 'r4', note: 'half turn'}]},
          {say: 'Your turn. Rotate the point four, minus one, through ninety degrees clockwise about the origin.',
            do: [{clear: 'board'}, {text: 'Rotate $(4, -1)$ through $90^\\circ$ clockwise about the origin.'}, {try: 'Rotate $(4, -1)$ through $90^\\circ$ clockwise about the origin.', seconds: 8}]},
          {say: 'Clockwise: x, y becomes y, minus x. The answer is minus one, minus four.',
            do: [{answer: '$(4,\\ -1) \\to (-1,\\ -4)$'}]}
        ]
      },
      {
        chapter: 'Describe fully',
        layout: 'split',
        figure: {view: [-6.6, 4.6, -1.2, 4.2], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Exam question: describe fully the single transformation that maps A onto B.',
            do: [{title: 'Describe fully'}, {draw: [{poly: [[1, 1], [4, 1], [1, 3]], color: 'blue', fill: true, label: '$A$'}, {poly: [[-3, 1], [-6, 1], [-3, 3]], color: 'orange', fill: true, label: '$B$'}]}, {text: 'Describe fully the single transformation that maps $A$ onto $B$.'}]},
          {say: 'B is a mirror image of A: not a slide or a turn, so a reflection.',
            do: [{text: '$B$ is back to front: a **reflection**.', tone: 'accent'}]},
          {say: 'Now find the mirror. Matching corners are one, one and minus three, one. The line goes halfway between them.',
            do: [{draw: [{seg: [[1, 1], [-3, 1]], color: 'green', dashed: true}, {point: [-1, 1], color: 'yellow'}]}, {math: 'x = \\dfrac{1 + (-3)}{2} = -1', id: 'k'}]},
          {say: 'Draw it in to check. Every corner of A is as far from the line as its partner in B.',
            do: [{draw: [{seg: [[-1, -0.8], [-1, 3.8]], color: 'orange', dashed: true}, {label: [-1, 3.8], text: '$x = -1$', anchor: 'w', color: 'orange'}]}]},
          {say: 'A full answer names the type and the mirror line: a reflection in the line x equals minus one.',
            do: [{math: '\\text{Reflection in the line } x = -1', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common slips',
        layout: 'board',
        beats: [
          {say: 'Three slips to avoid. First, swapping the vector. Four right, two up is four over two.',
            do: [{title: 'Common slips'}, {math: '\\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix}', id: 'w1', note: 'wrong: right comes first'}, {strike: 'w1'}, {math: '\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}', id: 'w1r', note: 'right, then up'}]},
          {say: 'Second, reflecting in x equals two by changing a sign. Instead, count the gap to the mirror: three units, so go three the other side.',
            do: [{math: '(5,\\ 4) \\to (-5,\\ 4)', id: 'w2', note: 'wrong: that is the y-axis'}, {strike: 'w2'}, {math: '(5,\\ 4) \\to (-1,\\ 4)', id: 'w2r', note: 'three each side of $x = 2$'}]},
          {say: 'Third, mixing up clockwise and anticlockwise. Sketch the turn, or picture the hands of a clock.',
            do: [{text: 'Clockwise: the way the hands of a clock move.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'figure',
        figure: {view: [-4, 8.2, -2.6, 2.8], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Recap with one triangle. Slide it four right: a translation, described by a column vector.',
            do: [{title: 'Recap'}, {draw: [{poly: [[1, 1], [3, 1], [1, 2]], color: 'blue', fill: true, label: '$A$'}, {poly: [[5, 1], [7, 1], [5, 2]], color: 'orange', fill: true, label: 'slide'}]}, {text: '**Translation**: a vector'}]},
          {say: 'Flip it in the y-axis: a reflection, described by its mirror line.',
            do: [{draw: {poly: [[-1, 1], [-3, 1], [-1, 2]], color: 'green', fill: true, label: 'flip'}}, {text: '**Reflection**: a mirror line'}]},
          {say: 'Turn it a half turn about the origin: a rotation, described by centre, angle and direction.',
            do: [{draw: {poly: [[-1, -1], [-3, -1], [-1, -2]], color: 'pink', fill: true, label: 'turn'}}, {text: '**Rotation**: centre, angle, direction'}]},
          {say: 'All three keep size and shape. Changing size is an enlargement, and that is next.',
            do: [{text: 'Same size, same shape: **congruent**.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
