// Vectors in two dimensions (0606 section 13): i, j and column notation, magnitude, unit vectors, position vectors,
// AB = b - a, points dividing a line in a ratio, equating like vectors / parallel vectors, constant-velocity motion
// (position = start + t x velocity), resolving a speed on a bearing, composing velocities, and collisions.
// Not covered: vector proofs in terms of a and b only (see vector-methods), or relative velocity of moving frames.
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const n = tex.num;
const nn = v => (typeof v === 'number' ? n(v) : v);
const col = (x, y) => `\\begin{pmatrix} ${nn(x)} \\\\ ${nn(y)} \\end{pmatrix}`;
const ij = (x, y) => (x === 0 ? tex.coef(y, '\\mathbf{j}', true) : `${tex.coef(x, '\\mathbf{i}', true)}${tex.coef(y, '\\mathbf{j}', false)}`);
const par = v => (v < 0 ? `(${n(v)})` : n(v));
const sq = v => n(v * v);
const T3 = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];
/** Reduced fraction as TeX (integer if it divides out). */
function frac(p, q) {
  const g = gcd(Math.abs(p), Math.abs(q)) || 1;
  p /= g; q /= g;
  return q === 1 ? n(p) : `${p < 0 ? '-' : ''}\\dfrac{${Math.abs(p)}}{${q}}`;
}
/** Reduced fraction in answer syntax ('-8/17', or '3' when it divides out). */
const plainFrac = (p, q) => { const g = gcd(Math.abs(p), Math.abs(q)) || 1; return q / g === 1 ? String(p / g) : `${p / g}/${q / g}`; };
const tr = (x, d = 3) => `${(Math.trunc(x * 10 ** d + Math.sign(x) * 1e-7) / 10 ** d).toFixed(d)}\\ldots`;
const shown3 = x => Number(x.toPrecision(3)).toPrecision(3);
/** x-component + t x y-component written as a linear expression in t, e.g. 1 + 3t, 13 - t, -4 + 3t. */
const lin = (c0, c1) => (c0 === 0 ? tex.term(c1, 't', 1, true) : `${n(c0)}${tex.term(c1, 't', 1, false)}`);

/** Axes figure for coordinate questions. */
const axesFig = (view, ticks, items) => ({view, axes: true, grid: true, ticks, axisLabels: ['x', 'y'], equal: true, items});

export default {
  id: 'add-vectors',
  title: 'Vectors: unit vectors, ratios and motion',
  unit: 'add-vectors',
  tier: 'additional',
  requires: ['vector-methods', 'right-trig'],
  syllabus: {'0606': ['13.1', '13.2', '13.3', '13.4']},
  summary: 'Find unit vectors, divide lines in a ratio, and use vectors to describe velocity, position and collisions.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Air-traffic controllers, games programmers and sailors all describe movement with vectors: one object holds the direction, the size and the position of a moving thing. This topic turns the arithmetic of vectors into tools for finding directions, dividing lines and predicting where moving objects will be.',
    sections: [
      {
        title: 'Size and direction',
        body: [
          'A vector can be written as a column $\\begin{pmatrix} x \\\\ y \\end{pmatrix}$ or as $x\\mathbf{i} + y\\mathbf{j}$, where $\\mathbf{i}$ is a step of $1$ across and $\\mathbf{j}$ a step of $1$ up. They mean exactly the same thing, so you can move freely between the two.',
          'The **magnitude** $|\\mathbf{a}|$ is the length of the arrow. Across $x$ and up $y$ make a right-angled triangle, so Pythagoras gives the length. A negative component only changes the direction: squaring removes the sign.',
          'To describe direction alone, shrink the vector to length $1$. Dividing every component by the length does that, and the result is called a **unit vector**. It points the same way as $\\mathbf{a}$ because every component has been scaled by the same positive number.'
        ],
        formula: '|x\\mathbf{i} + y\\mathbf{j}| = \\sqrt{x^2 + y^2} \\qquad \\hat{\\mathbf{a}} = \\dfrac{\\mathbf{a}}{|\\mathbf{a}|}',
        tip: 'Check a unit vector by squaring and adding its components: you must get exactly $1$.'
      },
      {
        title: 'Vectors between points',
        body: [
          'A **position vector** $\\overrightarrow{OA}=\\mathbf{a}$ goes from the origin to the point $A$. To travel from $A$ to $B$, go back along $\\mathbf{a}$ to the origin and then out along $\\mathbf{b}$. So $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$: **end minus start**.',
          'If $P$ lies on $AB$ with $AP : PB = m : n$, the line is cut into $m + n$ equal parts and $P$ is $m$ of them from $A$. So $P$ is the fraction $\\dfrac{m}{m+n}$ of the way along, and **not** $\\dfrac{m}{n}$.',
          'Two vectors are **parallel** when one is a scalar multiple of the other. If $\\mathbf{a}$ and $\\mathbf{b}$ are not parallel, an equation like $p\\mathbf{a} + q\\mathbf{b} = r\\mathbf{a} + s\\mathbf{b}$ forces $p = r$ and $q = s$: you can equate the $\\mathbf{i}$ parts and the $\\mathbf{j}$ parts separately. Three points are collinear when $\\overrightarrow{AB}$ is parallel to $\\overrightarrow{AC}$.'
        ],
        formula: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} \\qquad \\mathbf{p} = \\mathbf{a} + \\dfrac{m}{m+n}(\\mathbf{b} - \\mathbf{a})',
        tip: 'Always say the order out loud: "to get from A to B, end minus start".'
      },
      {
        title: 'Vectors in motion',
        body: [
          'An object moving with **constant velocity** $\\mathbf{v}$ covers the displacement $t\\mathbf{v}$ in $t$ seconds. If it starts at $\\mathbf{r}_0$, its position at time $t$ is $\\mathbf{r} = \\mathbf{r}_0 + t\\mathbf{v}$, which is why its path is a straight line. The **speed** is the size of the velocity, $|\\mathbf{v}|$, a number with no direction.',
          'A speed on a **bearing** (measured clockwise from north) must be **resolved** into components. With $\\mathbf{i}$ east and $\\mathbf{j}$ north, a speed $s$ on bearing $\\theta$ has an east part $s\\sin\\theta$ and a north part $s\\cos\\theta$: the bearing is measured from the north line, so the north part is the one next to the angle.',
          'Velocities **compose** by adding components, for example a boat\'s velocity plus the current. Two objects **collide** when their positions are equal at the same time, so equate the $\\mathbf{i}$ parts to find $t$, then check that the $\\mathbf{j}$ parts agree at that $t$.'
        ],
        formula: '\\mathbf{r} = \\mathbf{r}_0 + t\\mathbf{v} \\qquad \\mathbf{v} = \\begin{pmatrix} s\\sin\\theta \\\\ s\\cos\\theta \\end{pmatrix}',
        tip: 'A collision needs one time $t$ that works for both components. If the two components give different times, the paths cross but the objects miss.'
      }
    ],
    keyFacts: [
      {label: 'Magnitude', tex: '|x\\mathbf{i} + y\\mathbf{j}| = \\sqrt{x^2 + y^2}'},
      {label: 'Unit vector in the direction of a', tex: '\\hat{\\mathbf{a}} = \\dfrac{\\mathbf{a}}{|\\mathbf{a}|}'},
      {label: 'Vector from A to B', tex: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}'},
      {label: 'Point dividing AB in the ratio m : n', tex: '\\mathbf{p} = \\mathbf{a} + \\dfrac{m}{m+n}(\\mathbf{b} - \\mathbf{a})'},
      {label: 'Position at constant velocity', tex: '\\mathbf{r} = \\mathbf{r}_0 + t\\mathbf{v}'},
      {label: 'Speed s on bearing θ (i east, j north)', tex: '\\mathbf{v} = \\begin{pmatrix} s\\sin\\theta \\\\ s\\cos\\theta \\end{pmatrix}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A unit vector',
      level: 1,
      question: 'Find the magnitude of $\\mathbf{p} = 5\\mathbf{i} - 12\\mathbf{j}$ and write down a unit vector in the direction of $\\mathbf{p}$.',
      steps: [
        {text: 'The magnitude is the length of the arrow. The components are the two shorter sides of a right-angled triangle, so use Pythagoras. The minus sign disappears when we square.', tex: '|\\mathbf{p}| = \\sqrt{5^2 + (-12)^2} = \\sqrt{25 + 144} = \\sqrt{169} = 13'},
        {text: 'A unit vector has length $1$. Dividing both components by $13$ shrinks the arrow to a thirteenth of its length without turning it.', tex: '\\hat{\\mathbf{p}} = \\dfrac{1}{13}(5\\mathbf{i} - 12\\mathbf{j}) = \\dfrac{5}{13}\\mathbf{i} - \\dfrac{12}{13}\\mathbf{j}'},
        {text: 'Check: the squares of the components must add to $1$.', tex: '\\left(\\dfrac{5}{13}\\right)^2 + \\left(\\dfrac{12}{13}\\right)^2 = \\dfrac{25 + 144}{169} = 1'}
      ],
      answer: '$|\\mathbf{p}| = 13$ and $\\hat{\\mathbf{p}} = \\dfrac{5}{13}\\mathbf{i} - \\dfrac{12}{13}\\mathbf{j}$'
    },
    {
      title: 'Dividing a line in a ratio',
      level: 2,
      question: 'The position vectors of $A$ and $B$ are $\\begin{pmatrix} 1 \\\\ -3 \\end{pmatrix}$ and $\\begin{pmatrix} 9 \\\\ 5 \\end{pmatrix}$. The point $P$ lies on $AB$ with $AP : PB = 3 : 1$. Find the position vector of $P$.',
      steps: [
        {text: 'To get from $A$ to $B$ we go along $\\mathbf{b}$ minus $\\mathbf{a}$: end minus start.', tex: '\\overrightarrow{AB} = \\begin{pmatrix} 9 \\\\ 5 \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ -3 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 8 \\end{pmatrix}'},
        {text: 'The ratio $3 : 1$ cuts $AB$ into $3 + 1 = 4$ equal parts, and $P$ is $3$ parts from $A$. So $AP$ is $\\frac{3}{4}$ of $AB$ (not $\\frac{3}{1}$, and not $\\frac13$).', tex: '\\overrightarrow{AP} = \\dfrac{3}{4}\\begin{pmatrix} 8 \\\\ 8 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ 6 \\end{pmatrix}'},
        {text: 'A position vector starts at the origin. Go to $A$ first, then along $AP$.', tex: '\\overrightarrow{OP} = \\mathbf{a} + \\overrightarrow{AP} = \\begin{pmatrix} 1 \\\\ -3 \\end{pmatrix} + \\begin{pmatrix} 6 \\\\ 6 \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ 3 \\end{pmatrix}'},
        {text: 'Sense check: $P$ should be close to $B$, since it is three quarters of the way, and $(7, 3)$ is only $(2, 2)$ away from $B$.'}
      ],
      answer: '$\\overrightarrow{OP} = \\begin{pmatrix} 7 \\\\ 3 \\end{pmatrix}$'
    },
    {
      title: 'Do the two particles collide?',
      level: 3,
      question: 'Relative to an origin $O$, particle $P$ starts at $(-3, 1)$ and moves with velocity $\\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix}$ m/s. Particle $Q$ starts at $(9, -3)$ and moves with velocity $\\begin{pmatrix} -2 \\\\ 3 \\end{pmatrix}$ m/s. Show that they collide, and find the position vector of the collision.',
      steps: [
        {text: 'Position is the start plus $t$ lots of the velocity. Write each as one column in terms of $t$.', tex: '\\mathbf{r}_P = \\begin{pmatrix} -3 \\\\ 1 \\end{pmatrix} + t\\begin{pmatrix} 4 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -3 + 4t \\\\ 1 + t \\end{pmatrix}'},
        {text: 'Do the same for $Q$, using its own start and velocity.', tex: '\\mathbf{r}_Q = \\begin{pmatrix} 9 \\\\ -3 \\end{pmatrix} + t\\begin{pmatrix} -2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 9 - 2t \\\\ -3 + 3t \\end{pmatrix}'},
        {text: 'To collide they must be in the same place at the same time. Equate the $\\mathbf{i}$ parts to find the only time that could work.', tex: '-3 + 4t = 9 - 2t \\;\\Rightarrow\\; 6t = 12 \\;\\Rightarrow\\; t = 2'},
        {text: 'Now check the $\\mathbf{j}$ parts at $t = 2$. If they differ, the paths cross but the particles miss each other.', tex: '1 + 2 = 3 \\quad \\text{and} \\quad -3 + 3(2) = 3 \\quad \\checkmark'},
        {text: 'Both components agree, so they collide when $t = 2$. Substitute back to find where.', tex: '\\mathbf{r} = \\begin{pmatrix} -3 + 4(2) \\\\ 1 + 2 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}'}
      ],
      answer: 'They collide at $t = 2$ s, at the position $\\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}$ (that is, the point $(5, 3)$).'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\mathbf{a} = 6\\mathbf{i} + 8\\mathbf{j}$, so $\\hat{\\mathbf{a}} = \\dfrac{1}{100}(6\\mathbf{i} + 8\\mathbf{j})$ (or dividing by $14$).',
      right: '$|\\mathbf{a}| = \\sqrt{36 + 64} = 10$, so $\\hat{\\mathbf{a}} = \\dfrac{1}{10}(6\\mathbf{i} + 8\\mathbf{j}) = \\dfrac{3}{5}\\mathbf{i} + \\dfrac{4}{5}\\mathbf{j}$.',
      why: 'You divide by the length, which needs the square root. Dividing by $100$ (the length squared) or $14$ (the sum of the components) does not give length $1$: with $14$ the squares add to $\\frac{100}{196}$, not $1$.'
    },
    {
      wrong: '$A = (1, 2)$ and $B = (4, 6)$, so $\\overrightarrow{AB} = \\mathbf{a} - \\mathbf{b} = \\begin{pmatrix} -3 \\\\ -4 \\end{pmatrix}$.',
      right: '$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$.',
      why: 'Going from $A$ to $B$ means moving right and up, so both components are positive. The vector is always end minus start; $\\mathbf{a} - \\mathbf{b}$ is the vector $\\overrightarrow{BA}$, which points the opposite way.'
    },
    {
      wrong: '$AP : PB = 1 : 3$, so $P$ is $\\dfrac{1}{3}$ of the way from $A$ to $B$.',
      right: 'The line has $1 + 3 = 4$ equal parts, so $P$ is $\\dfrac{1}{4}$ of the way: $\\mathbf{p} = \\mathbf{a} + \\dfrac{1}{4}(\\mathbf{b} - \\mathbf{a})$.',
      why: 'The ratio compares the two parts, $AP$ and $PB$, with each other. The fraction of the whole line is the part divided by the total. Test with $1 : 1$: $P$ is the midpoint, which is $\\frac12$ of the way, not $\\frac11$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'Find the magnitude of the vector $\\mathbf{a} = 7\\mathbf{i} + 24\\mathbf{j}$.',
      answer: {type: 'number', value: 25},
      hint: 'Square each component, add, then take the square root.',
      solution: ['$|\\mathbf{a}| = \\sqrt{7^2 + 24^2}$', '$= \\sqrt{49 + 576} = \\sqrt{625} = 25$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Find the unit vector in the direction of $\\begin{pmatrix} -4 \\\\ 3 \\end{pmatrix}$. Give your answer as a column, typed as $(x, y)$, using fractions.',
      answer: {type: 'point', value: ['-4/5', '3/5']},
      hint: 'Find the length of the vector first, then divide both components by it.',
      solution: ['$\\left|\\begin{pmatrix} -4 \\\\ 3 \\end{pmatrix}\\right| = \\sqrt{16 + 9} = 5$', '$\\hat{\\mathbf{a}} = \\dfrac{1}{5}\\begin{pmatrix} -4 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} -\\frac{4}{5} \\\\ \\frac{3}{5} \\end{pmatrix}$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'The point $A$ has position vector $\\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix}$ and the point $B$ has position vector $\\begin{pmatrix} 8 \\\\ 13 \\end{pmatrix}$. Find $\\overrightarrow{AB}$, typed as $(x, y)$.',
      answer: {type: 'point', value: [6, 8]},
      hint: 'To go from $A$ to $B$ the vector is end minus start.',
      solution: ['$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = \\begin{pmatrix} 8 \\\\ 13 \\end{pmatrix} - \\begin{pmatrix} 2 \\\\ 5 \\end{pmatrix}$', '$= \\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Which of these is the unit vector in the direction of $\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix}$?',
      answer: {type: 'mcq',
        choices: ['$\\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$', '$\\begin{pmatrix} \\frac{6}{14} \\\\ \\frac{8}{14} \\end{pmatrix}$', '$\\begin{pmatrix} \\frac{6}{100} \\\\ \\frac{8}{100} \\end{pmatrix}$', '$\\begin{pmatrix} \\frac{4}{5} \\\\ \\frac{3}{5} \\end{pmatrix}$'],
        correct: 0,
        why: {1: 'You divided by the sum $6 + 8 = 14$. The length is $\\sqrt{6^2 + 8^2} = 10$, so divide by $10$.',
          2: 'You divided by the length squared, $100$. Divide by the length itself, $\\sqrt{100} = 10$.',
          3: 'These numbers have length $1$, but the components are swapped, so the vector points in a different direction.'}},
      hint: 'Divide by the length of the vector, $\\sqrt{6^2 + 8^2}$.',
      solution: ['$\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$', '$\\dfrac{1}{10}\\begin{pmatrix} 6 \\\\ 8 \\end{pmatrix} = \\begin{pmatrix} \\frac{3}{5} \\\\ \\frac{4}{5} \\end{pmatrix}$']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'Given $\\mathbf{a} = 2\\mathbf{i} + 3\\mathbf{j}$ and $\\mathbf{b} = \\mathbf{i} - 4\\mathbf{j}$, write $3\\mathbf{a} - 2\\mathbf{b}$ in the form $x\\mathbf{i} + y\\mathbf{j}$. Type $i$ and $j$ for the unit vectors.',
      answer: {type: 'expr', value: '4i+17j', vars: ['i', 'j']},
      hint: 'Multiply each vector by its scalar first, then collect the $\\mathbf{i}$ terms and the $\\mathbf{j}$ terms. Take care subtracting a negative.',
      solution: ['$3\\mathbf{a} = 6\\mathbf{i} + 9\\mathbf{j}$ and $2\\mathbf{b} = 2\\mathbf{i} - 8\\mathbf{j}$', '$3\\mathbf{a} - 2\\mathbf{b} = (6 - 2)\\mathbf{i} + (9 - (-8))\\mathbf{j} = 4\\mathbf{i} + 17\\mathbf{j}$']},

    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'Find the unit vector in the direction of $-8\\mathbf{i} + 15\\mathbf{j}$. Give your answer in the form $(a\\mathbf{i} + b\\mathbf{j}) / k$, typing $i$ and $j$.',
      answer: {type: 'expr', value: '(-8i+15j)/17', vars: ['i', 'j']},
      hint: 'The length is the square root of the sum of the squares of $-8$ and $15$. It is a whole number.',
      solution: ['$|{-8}\\mathbf{i} + 15\\mathbf{j}| = \\sqrt{64 + 225} = \\sqrt{289} = 17$', '$\\hat{\\mathbf{a}} = \\dfrac{1}{17}(-8\\mathbf{i} + 15\\mathbf{j}) = -\\dfrac{8}{17}\\mathbf{i} + \\dfrac{15}{17}\\mathbf{j}$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'The points $A(1, -2)$ and $B(9, 10)$ are shown. The point $P$ lies on $AB$ with $AP : PB = 1 : 3$. Find the coordinates of $P$, typed as $(x, y)$.',
      figure: axesFig([-1, 10.5, -3.5, 11.5], 2, [{seg: [[1, -2], [9, 10]], color: 'orange'}, {point: [1, -2], label: '$A$', anchor: 'se', color: 'white'}, {point: [9, 10], label: '$B$', anchor: 'se', color: 'white'}]),
      answer: {type: 'point', value: [3, 1]},
      hint: 'The line is split into $1 + 3$ equal parts. $P$ is a fraction of the way along from $A$: find $\\overrightarrow{AB}$ first.',
      solution: ['$\\overrightarrow{AB} = \\begin{pmatrix} 9 \\\\ 10 \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 12 \\end{pmatrix}$', '$P$ is $\\frac{1}{4}$ of the way: $\\overrightarrow{AP} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$', '$\\overrightarrow{OP} = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$, so $P = (3, 1)$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'The vector $(2k + 1)\\mathbf{i} + 6\\mathbf{j}$ is parallel to $3\\mathbf{i} + 2\\mathbf{j}$. Find the value of $k$.',
      answer: {type: 'number', value: 4},
      hint: 'Parallel vectors are scalar multiples of each other. The $\\mathbf{j}$ parts tell you what the scalar is.',
      solution: ['The $\\mathbf{j}$ parts: $6 = 3 \\times 2$, so the scalar is $3$', 'Then $2k + 1 = 3 \\times 3 = 9$, so $2k = 8$ and $k = 4$']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A particle starts at the point with position vector $\\begin{pmatrix} -2 \\\\ 5 \\end{pmatrix}$ m and moves with constant velocity $\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ m/s. Find its position vector after $4$ seconds, typed as $(x, y)$.',
      answer: {type: 'point', value: [10, 1]},
      hint: 'Position = start + time $\\times$ velocity.',
      solution: ['$\\mathbf{r} = \\begin{pmatrix} -2 \\\\ 5 \\end{pmatrix} + 4\\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$', '$= \\begin{pmatrix} -2 + 12 \\\\ 5 - 4 \\end{pmatrix} = \\begin{pmatrix} 10 \\\\ 1 \\end{pmatrix}$']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A boat has velocity $6\\mathbf{i} - 8\\mathbf{j}$ m/s. Find its speed.',
      answer: {type: 'number', value: 10, unit: 'm/s'},
      hint: 'Speed is the size of the velocity, with no direction.',
      solution: ['Speed $= |6\\mathbf{i} - 8\\mathbf{j}| = \\sqrt{6^2 + (-8)^2}$', '$= \\sqrt{36 + 64} = \\sqrt{100} = 10$ m/s']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'The point $P$ lies on $AB$ with $AP : PB = 2 : 3$. Which expression gives the position vector of $P$?',
      answer: {type: 'mcq',
        choices: ['$\\mathbf{a} + \\frac{2}{5}(\\mathbf{b} - \\mathbf{a})$', '$\\mathbf{a} + \\frac{2}{3}(\\mathbf{b} - \\mathbf{a})$', '$\\mathbf{a} + \\frac{2}{5}(\\mathbf{a} - \\mathbf{b})$', '$\\mathbf{b} + \\frac{2}{5}(\\mathbf{b} - \\mathbf{a})$'],
        correct: 0,
        why: {1: 'The ratio $2 : 3$ means $2$ parts out of $2 + 3 = 5$, so the fraction is $\\frac{2}{5}$, not $\\frac{2}{3}$.',
          2: 'This vector is $\\overrightarrow{AB}$ reversed: it moves from $A$ away from $B$. $\\overrightarrow{AB}$ is $\\mathbf{b} - \\mathbf{a}$.',
          3: 'Position vectors must start from the origin and reach $P$. Starting at $\\mathbf{b}$ and moving further along $AB$ goes beyond $B$.'}},
      hint: 'How many equal parts is the line split into, and how many of them are between $A$ and $P$?',
      solution: ['$AB$ is split into $2 + 3 = 5$ equal parts, and $AP$ is $2$ of them', '$\\overrightarrow{AP} = \\frac{2}{5}\\overrightarrow{AB} = \\frac{2}{5}(\\mathbf{b} - \\mathbf{a})$, so $\\mathbf{p} = \\mathbf{a} + \\frac{2}{5}(\\mathbf{b} - \\mathbf{a})$']},

    // ---- Level 3
    {id: 'q12', level: 3, calc: true,
      prompt: 'The points $A$ and $B$ have position vectors $\\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$ and $\\begin{pmatrix} 9 \\\\ -1 \\end{pmatrix}$. The point $P$ lies on $AB$ with $AP : PB = 2 : 3$. Find the length $AP$, correct to $3$ significant figures.',
      answer: {type: 'number', value: Math.sqrt(20), sf: 3},
      hint: 'Find $\\overrightarrow{AB}$, then take the fraction of it that $AP$ is, and finally find the length of that vector.',
      solution: ['$\\overrightarrow{AB} = \\begin{pmatrix} 9 \\\\ -1 \\end{pmatrix} - \\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix} = \\begin{pmatrix} 10 \\\\ -5 \\end{pmatrix}$', '$\\overrightarrow{AP} = \\frac{2}{5}\\begin{pmatrix} 10 \\\\ -5 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$', '$AP = \\sqrt{4^2 + (-2)^2} = \\sqrt{20} = 4.472\\ldots = 4.47$ (3 s.f.)']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'Particle $P$ starts at the point $(0, 6)$ and moves with velocity $\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ m/s. Particle $Q$ starts at $(12, -6)$ and moves with velocity $\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$ m/s. The particles collide. Find the time, in seconds, at which they collide.',
      figure: axesFig([-1, 14, -8, 8], 2, [{point: [0, 6], label: '$P$', anchor: 'ne', color: 'pink'}, {point: [12, -6], label: '$Q$', anchor: 'ne', color: 'green'}]),
      answer: {type: 'number', value: 4, unit: 's'},
      hint: 'Write both positions in terms of $t$, then equate the $\\mathbf{i}$ components.',
      solution: ['$\\mathbf{r}_P = \\begin{pmatrix} 2t \\\\ 6 - t \\end{pmatrix}$ and $\\mathbf{r}_Q = \\begin{pmatrix} 12 - t \\\\ -6 + 2t \\end{pmatrix}$', '$\\mathbf{i}$ parts: $2t = 12 - t$, so $3t = 12$ and $t = 4$', 'Check the $\\mathbf{j}$ parts: $6 - 4 = 2$ and $-6 + 8 = 2$, so they do meet: $t = 4$ s']},
    {id: 'q14', level: 3, calc: true,
      prompt: 'A boat travels at $10$ m/s on a bearing of $060^\\circ$ through still water. A current has velocity $(2\\mathbf{i} - \\mathbf{j})$ m/s, where $\\mathbf{i}$ is a unit vector east and $\\mathbf{j}$ a unit vector north. Find the speed of the boat over the ground, correct to $3$ significant figures.',
      answer: {type: 'number', value: Math.hypot(10 * Math.sin(Math.PI / 3) + 2, 10 * Math.cos(Math.PI / 3) - 1), sf: 3, unit: 'm/s'},
      hint: 'Resolve the boat\'s speed into east and north parts using the bearing from north, then add the current\'s components.',
      solution: ['East: $10\\sin 60^\\circ = 8.660\\ldots$ and north: $10\\cos 60^\\circ = 5$', 'Resultant $= (8.660\\ldots + 2)\\mathbf{i} + (5 - 1)\\mathbf{j} = 10.660\\ldots\\mathbf{i} + 4\\mathbf{j}$', 'Speed $= \\sqrt{10.660\\ldots^2 + 4^2} = \\sqrt{129.63\\ldots} = 11.38\\ldots = 11.4$ m/s (3 s.f.)']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'The points $A(1, 2)$, $B(4, 6)$ and $C(7, k)$ lie on a straight line. Find the value of $k$.',
      answer: {type: 'number', value: 10},
      hint: 'If $A$, $B$ and $C$ are collinear, $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$ are parallel.',
      solution: ['$\\overrightarrow{AB} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ and $\\overrightarrow{AC} = \\begin{pmatrix} 6 \\\\ k - 2 \\end{pmatrix}$', 'The $\\mathbf{i}$ part of $\\overrightarrow{AC}$ is $2 \\times 3$, so $\\overrightarrow{AC} = 2\\overrightarrow{AB}$', '$k - 2 = 2 \\times 4 = 8$, so $k = 10$']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'Particle $P$ starts at $(-5, 1)$ with velocity $\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$ m/s, and particle $Q$ starts at $(7, -2)$ with velocity $\\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix}$ m/s. They collide. Find the position vector of the point of collision, typed as $(x, y)$.',
      answer: {type: 'point', value: [4, 7]},
      hint: 'Equate the $\\mathbf{i}$ parts to find the time of collision, then substitute it into either position.',
      solution: ['$\\mathbf{r}_P = \\begin{pmatrix} -5 + 3t \\\\ 1 + 2t \\end{pmatrix}$ and $\\mathbf{r}_Q = \\begin{pmatrix} 7 - t \\\\ -2 + 3t \\end{pmatrix}$', '$\\mathbf{i}$ parts: $-5 + 3t = 7 - t$, so $4t = 12$ and $t = 3$ (the $\\mathbf{j}$ parts agree: $1 + 6 = 7 = -2 + 9$)', '$\\mathbf{r} = \\begin{pmatrix} -5 + 9 \\\\ 1 + 6 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 7 \\end{pmatrix}$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Magnitude of a vector or a speed, Pythagorean-triple components
      id: 'g-mag', level: 1,
      make(r) {
        let [a, b, h] = r.pick(T3);
        const k = h > 20 ? 1 : r.pick([1, 1, 2]);
        let x = a * k, y = b * k;
        const H = h * k;
        if (r.chance(0.5)) [x, y] = [y, x];
        x *= r.sign(); y *= r.sign();
        const form = r.pick(['col', 'ij', 'speed']);
        const given = form === 'col' ? `$\\mathbf{a} = ${col(x, y)}$` : form === 'ij' ? `$\\mathbf{a} = ${ij(x, y)}$` : `$${ij(x, y)}$ m/s`;
        const prompt = form === 'speed' ? `A drone has velocity ${given}. Find its speed.` : `Find the magnitude $|\\mathbf{a}|$ of the vector ${given}.`;
        return {
          level: 1, calc: false, prompt,
          answer: form === 'speed' ? {type: 'number', value: H, unit: 'm/s'} : {type: 'number', value: H},
          hint: 'Square each component (a negative becomes positive), add, then take the square root.',
          solution: [`$\\sqrt{${par(x)}^2 + ${par(y)}^2} = \\sqrt{${sq(x)} + ${sq(y)}}$`, `$= \\sqrt{${sq(H)}} = ${H}$${form === 'speed' ? ' m/s' : ''}`]
        };
      }
    },
    {
      // Unit vector in the direction of a given vector
      id: 'g-unit', level: 2,
      make(r) {
        const [a, b, h] = r.pick(T3);
        const k = h > 20 ? 1 : r.pick([1, 1, 2, 3]);
        let x = a * k, y = b * k;
        const H = h * k;
        if (r.chance(0.5)) [x, y] = [y, x];
        x *= r.sign(); y *= r.sign();
        const form = r.chance(0.5);
        const v = form ? col(x, y) : ij(x, y);
        const ctx = r.pick([`Find the unit vector in the direction of $${v}$.`, `A ship moves in the direction of $${v}$. Find the unit vector in the direction of its motion.`, `Write down the vector of length $1$ that points in the same direction as $${v}$.`]);
        const ans = `$${col(frac(x, H), frac(y, H))}$`;
        return {
          level: 2, calc: false,
          prompt: `${ctx} Give your answer as a column, typed as $(x, y)$, using fractions.`,
          answer: {type: 'point', value: [plainFrac(x, H), plainFrac(y, H)]},
          hint: 'Find the length of the vector first. Then divide each component by that length.',
          solution: [`$\\sqrt{${par(x)}^2 + ${par(y)}^2} = \\sqrt{${sq(x)} + ${sq(y)}} = \\sqrt{${sq(H)}} = ${H}$`, `Unit vector $= \\dfrac{1}{${H}}${col(x, y)} = ${ans.slice(1, -1)}$`]
        };
      }
    },
    {
      // Point dividing a line in a ratio
      id: 'g-ratio', level: 2,
      make(r) {
        const [m, nn2] = r.pick([[1, 2], [1, 3], [2, 3], [3, 2], [1, 4], [3, 1], [2, 1], [3, 4]]);
        const s = m + nn2;
        const dx = s * r.nonzero(-3, 3), dy = s * r.nonzero(-3, 3);
        const ax = r.int(-6, 6), ay = r.int(-6, 6);
        const bx = ax + dx, by = ay + dy;
        const px = ax + (m * dx) / s, py = ay + (m * dy) / s;
        const pts = r.chance(0.5);
        const A = pts ? `$A(${n(ax)}, ${n(ay)})$` : `$A$ has position vector $${col(ax, ay)}$`;
        const B = pts ? `$B(${n(bx)}, ${n(by)})$` : `$B$ has position vector $${col(bx, by)}$`;
        const prompt = pts
          ? `The points ${A} and ${B} are given. The point $P$ lies on $AB$ with $AP : PB = ${m} : ${nn2}$. Find the coordinates of $P$, typed as $(x, y)$.`
          : `${A} and ${B}. The point $P$ lies on $AB$ with $AP : PB = ${m} : ${nn2}$. Find the position vector of $P$, typed as $(x, y)$.`;
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'point', value: [px, py]},
          hint: `The ratio splits $AB$ into ${s} equal parts. Work out which fraction of $AB$ the part $AP$ is, then add it to $\\mathbf{a}$.`,
          solution: [`$\\overrightarrow{AB} = ${col(bx, by)} - ${col(ax, ay)} = ${col(dx, dy)}$`,
            `$AP$ is $\\dfrac{${m}}{${s}}$ of $AB$: $\\overrightarrow{AP} = \\dfrac{${m}}{${s}}${col(dx, dy)} = ${col((m * dx) / s, (m * dy) / s)}$`,
            `$\\overrightarrow{OP} = ${col(ax, ay)} + ${col((m * dx) / s, (m * dy) / s)} = ${col(px, py)}$`]
        };
      }
    },
    {
      // Equate like vectors: p u + q w = target
      id: 'g-equate', level: 2,
      make(r) {
        let u1, u2, w1, w2, p, q;
        do {
          u1 = r.nonzero(-3, 4); u2 = r.nonzero(-3, 4); w1 = r.nonzero(-3, 4); w2 = r.nonzero(-3, 4);
          p = r.nonzero(-4, 5); q = r.nonzero(-4, 5);
        } while (u1 * w2 - u2 * w1 === 0);
        const t1 = p * u1 + q * w1, t2 = p * u2 + q * w2;
        return {
          level: 2, calc: false,
          prompt: `Find the constants $p$ and $q$ such that $p${col(u1, u2)} + q${col(w1, w2)} = ${col(t1, t2)}$. Give your answer as $(p, q)$.`,
          answer: {type: 'point', value: [p, q]},
          hint: 'Equate the top rows to make one equation in $p$ and $q$, and the bottom rows to make another. Then solve them together.',
          solution: [`Top row: $${tex.coef(u1, 'p', true)}${tex.coef(w1, 'q', false)} = ${n(t1)}$. Bottom row: $${tex.coef(u2, 'p', true)}${tex.coef(w2, 'q', false)} = ${n(t2)}$`,
            `Solving these simultaneously gives $p = ${n(p)}$ and $q = ${n(q)}$`,
            `Check in the top row: $${n(u1)}(${n(p)}) + ${par(w1)}(${n(q)}) = ${n(t1)}$ ✓`]
        };
      }
    },
    {
      // Position after t seconds at constant velocity
      id: 'g-position', level: 2,
      make(r) {
        const x0 = r.int(-7, 7), y0 = r.int(-7, 7), vx = r.nonzero(-4, 5), vy = r.nonzero(-4, 5), t = r.int(2, 6);
        const ctx = r.pick([
          `A drone is at the point with position vector $${col(x0, y0)}$ m at time $t = 0$ and flies with constant velocity $${col(vx, vy)}$ m/s. Find its position vector when $t = ${t}$ s.`,
          `A ball is at the point $(${n(x0)}, ${n(y0)})$ on a flat table at time $t = 0$ and rolls with constant velocity $${ij(vx, vy)}$ m/s. Find its position vector after ${t} seconds.`,
          `At time $t = 0$ a skater has position vector $${ij(x0, y0)}$ m. She glides with constant velocity $${col(vx, vy)}$ m/s. Find her position vector when $t = ${t}$ s.`
        ]);
        return {
          level: 2, calc: false,
          prompt: `${ctx} Type your answer as $(x, y)$.`,
          answer: {type: 'point', value: [x0 + t * vx, y0 + t * vy]},
          hint: 'Position = starting position + time $\\times$ velocity.',
          solution: [`$\\mathbf{r} = ${col(x0, y0)} + ${t}${col(vx, vy)}$`, `$= ${col(`${n(x0)} + ${par(t * vx)}`, `${n(y0)} + ${par(t * vy)}`)} = ${col(x0 + t * vx, y0 + t * vy)}$`]
        };
      }
    },
    {
      // Two particles collide: time or position
      id: 'g-meet', level: 3,
      make(r) {
        let vpx, vpy, vqx, vqy;
        do {
          vpx = r.nonzero(-4, 4); vpy = r.nonzero(-4, 4); vqx = r.nonzero(-4, 4); vqy = r.nonzero(-4, 4);
        } while (vpx === vqx || vpy === vqy);
        const T = r.int(2, 5), mx = r.int(-6, 9), my = r.int(-6, 9);
        const p0 = [mx - T * vpx, my - T * vpy], q0 = [mx - T * vqx, my - T * vqy];
        const askTime = r.chance(0.5);
        const [nA, nB] = r.pick([['P', 'Q'], ['A', 'B'], ['R', 'S']]);
        const unitT = 's';
        const head = `At time $t = 0$ s, particle $${nA}$ is at the point $(${n(p0[0])}, ${n(p0[1])})$ and moves with constant velocity $${col(vpx, vpy)}$ m/s. Particle $${nB}$ is at $(${n(q0[0])}, ${n(q0[1])})$ and moves with constant velocity $${col(vqx, vqy)}$ m/s. The particles collide.`;
        const prompt = askTime ? `${head} Find the time at which they collide, in seconds.` : `${head} Find the position vector of the point of collision, typed as $(x, y)$.`;
        const sol = [
          `$\\mathbf{r}_${nA} = ${col(lin(p0[0], vpx), lin(p0[1], vpy))}$ and $\\mathbf{r}_${nB} = ${col(lin(q0[0], vqx), lin(q0[1], vqy))}$`,
          `$\\mathbf{i}$ parts equal: $${lin(p0[0], vpx)} = ${lin(q0[0], vqx)}$, so $${tex.coef(vpx - vqx, 't', true)} = ${n(q0[0] - p0[0])}$${Math.abs(vpx - vqx) === 1 ? '' : ` and $t = ${T}$`}`,
          `Check the $\\mathbf{j}$ parts at $t = ${T}$: $${n(p0[1] + T * vpy)}$ and $${n(q0[1] + T * vqy)}$ agree`
        ];
        if (!askTime) sol.push(`Position: $${col(`${n(p0[0])} + ${par(T * vpx)}`, `${n(p0[1])} + ${par(T * vpy)}`)} = ${col(mx, my)}$`);
        else sol.push(`They collide at $t = ${T}$ s`);
        return {
          level: 3, calc: false, prompt,
          answer: askTime ? {type: 'number', value: T, unit: unitT} : {type: 'point', value: [mx, my]},
          hint: 'Write both positions in terms of $t$. They are in the same place at the same time: equate the $\\mathbf{i}$ components to find $t$.',
          solution: sol
        };
      }
    },
    {
      // Resolve a speed on a bearing and add a current: speed over the ground
      id: 'g-resolve', level: 3,
      make(r) {
        const s = r.pick([8, 10, 12, 15, 20]), th = r.pick([20, 30, 40, 50, 60, 70]);
        const c1 = r.nonzero(-3, 3), c2 = r.nonzero(-3, 3);
        const rad = th * Math.PI / 180;
        const E = s * Math.sin(rad), N = s * Math.cos(rad);
        const RE = E + c1, RN = N + c2, sp = Math.hypot(RE, RN);
        const bearing = String(th).padStart(3, '0');
        const what = r.pick(['boat', 'small plane']);
        const medium = what === 'boat' ? 'through still water' : 'through still air';
        const flow = what === 'boat' ? 'A current' : 'The wind';
        return {
          level: 3, calc: true,
          prompt: `A ${what} travels at $${s}$ m/s on a bearing of $${bearing}^\\circ$ ${medium}. ${flow} has velocity $(${ij(c1, c2)})$ m/s, where $\\mathbf{i}$ is a unit vector east and $\\mathbf{j}$ a unit vector north. Find the speed of the ${what} over the ground, correct to $3$ significant figures.`,
          answer: {type: 'number', value: sp, sf: 3, unit: 'm/s'},
          hint: 'Resolve the speed into east and north parts (the bearing is measured from north), add the components of the wind or current, then find the length of the resultant.',
          solution: [`East: $${s}\\sin ${th}^\\circ = ${tr(E)}$. North: $${s}\\cos ${th}^\\circ = ${tr(N)}$`,
            `Resultant: $(${tr(E)} ${tex.signed(c1)})\\mathbf{i} + (${tr(N)} ${tex.signed(c2)})\\mathbf{j} = ${tr(RE)}\\mathbf{i} ${RN < 0 ? '-' : '+'} ${tr(Math.abs(RN))}\\mathbf{j}$`,
            `Speed $= \\sqrt{(${tr(RE)})^2 + (${tr(RN)})^2} = ${tr(sp)}$`, `Speed $= ${shown3(sp)}$ m/s (3 s.f.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Where is it going?',
        layout: 'split',
        figure: {view: [-1, 12.5, -1, 8.5], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'A drone starts at the point two, one. Every second it moves three metres east and two north. Where will it be, and how fast is it flying?',
            do: [{title: 'Vectors in motion'}, {text: 'Start $(2, 1)$. Velocity $\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$ m/s.'},
              {draw: {point: [2, 1], id: 'P0', color: 'yellow', label: '$\\text{start}$', anchor: 'se'}}]},
          {say: 'After one second it has moved by the vector three, two. So it is at five, three.',
            do: [{draw: [{vector: [[2, 1], [5, 3]], id: 'v1', color: 'orange'}, {point: [5, 3], color: 'yellow'}]}, {math: '(2, 1) + 1\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix} = (5, 3)', id: 'r1'}]},
          {say: 'After two seconds, two lots of the velocity. After three seconds, three lots. The positions fall on a straight line.',
            do: [{draw: [{seg: [[2, 1], [11, 7]], color: 'muted', dashed: true}, {point: [8, 5], color: 'yellow'}, {point: [11, 7], color: 'yellow'}]}]},
          {say: 'This video gives you three tools: unit vectors for direction, ratios for dividing lines, and position equations for motion.',
            do: [{text: '**Direction**: unit vectors', tone: 'accent'}, {text: '**Dividing lines**: ratios', tone: 'accent'}, {text: '**Motion**: position equations', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Size and direction',
        layout: 'split',
        figure: {view: [-1, 5.5, -1, 5.5], equal: true, axes: true, grid: true, ticks: 1},
        beats: [
          {say: 'Here is the vector three, four: three across and four up.',
            do: [{title: 'Magnitude and unit vectors'},
              {draw: [{vector: [[0, 0], [3, 4]], id: 'a', color: 'blue'}, {seg: [[0, 0], [3, 0]], color: 'muted', dashed: true, label: '$3$', anchor: 'n'}, {seg: [[3, 0], [3, 4]], color: 'muted', dashed: true, label: '$4$', anchor: 'e'}]}]},
          {say: 'Pythagoras gives its length. Three squared plus four squared is twenty five, and the square root is five.',
            do: [{math: '|\\mathbf{a}| = \\sqrt{3^2 + 4^2}', id: 'm1'}, {math: '= \\sqrt{25} = 5', id: 'm2'}, {box: 'm2'}]},
          {say: 'To keep the direction but make the length one, divide every component by the length. The result is a unit vector.',
            do: [{draw: {vector: [[0, 0], [0.6, 0.8]], id: 'u', color: 'yellow'}}, {math: '\\hat{\\mathbf{a}} = \\dfrac{\\mathbf{a}}{|\\mathbf{a}|} = \\dfrac{1}{5}\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}', id: 'u1'}, {highlight: 'u'}]},
          {say: 'Check it. Nine twenty fifths plus sixteen twenty fifths is one. The yellow arrow really has length one.',
            do: [{math: '\\left(\\tfrac{3}{5}\\right)^2 + \\left(\\tfrac{4}{5}\\right)^2 = \\tfrac{9}{25} + \\tfrac{16}{25} = 1', id: 'u2', note: 'length $1$'}]},
          {say: 'A common slip is dividing by twenty five, or by seven. Only the length, five, works.',
            do: [{text: 'Divide by the **length**, not by $25$ or $7$.', tone: 'warn'}]},
          {say: 'Your turn. Find the unit vector in the direction five, twelve.',
            do: [{clear: 'board'}, {math: '\\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}', id: 'tq'}, {try: 'Find the unit vector in the direction $(5, 12)$.', seconds: 8}]},
          {say: 'The length is thirteen, so the unit vector is five thirteenths, twelve thirteenths.',
            do: [{answer: '$|\\mathbf{v}| = 13$, so $\\left(\\tfrac{5}{13}, \\tfrac{12}{13}\\right)$'}]}
        ]
      },
      {
        chapter: 'Dividing a line',
        layout: 'split',
        figure: {view: [-1, 10.5, -1, 11], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'The points A and B have position vectors a and b, drawn from the origin.',
            do: [{title: 'Vectors between points'},
              {draw: [{vector: [[0, 0], [2, 1]], id: 'a', color: 'blue', label: '$\\mathbf{a}$', anchor: 'nw'}, {vector: [[0, 0], [10, 9]], id: 'b', color: 'green', label: '$\\mathbf{b}$', anchor: 'nw'},
                {point: [2, 1], label: '$A$', anchor: 'se', color: 'white'}, {point: [10, 9], label: '$B$', anchor: 'se', color: 'white'}]}]},
          {say: 'To travel from A to B, go back along a, then out along b. So A B is b minus a: end minus start.',
            do: [{draw: {vector: [[2, 1], [10, 9]], id: 'ab', color: 'orange'}}, {math: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a} = \\begin{pmatrix} 8 \\\\ 8 \\end{pmatrix}', id: 'ab1'}]},
          {say: 'Now P lies on A B, with A P to P B in the ratio one to three. That makes four equal parts, and P is one part along.',
            do: [{draw: {point: [4, 3], id: 'P', color: 'yellow', label: '$P$', anchor: 'se'}}, {text: '$AP : PB = 1 : 3$'}]},
          {say: 'So P is one quarter of the way. Start at a, and add a quarter of A B.',
            do: [{math: '\\mathbf{p} = \\mathbf{a} + \\tfrac{1}{4}\\overrightarrow{AB}', id: 'p1'}, {math: '= (2, 1) + (2, 2) = (4, 3)', id: 'p2'}, {box: 'p2'}]},
          {say: 'Beware: one to three does not mean one third. The parts add up to four, so the fraction is a quarter.',
            do: [{clear: 'board'}, {math: '\\mathbf{p} = \\mathbf{a} + \\tfrac{1}{3}\\overrightarrow{AB}', id: 'w', note: 'wrong: $1 + 3 = 4$ parts'}, {strike: 'w'}]},
          {say: 'In general, for the ratio m to n, add m over m plus n of A B to a.',
            do: [{math: '\\mathbf{p} = \\mathbf{a} + \\dfrac{m}{m + n}(\\mathbf{b} - \\mathbf{a})', id: 'gen'}, {box: 'gen'}]}
        ]
      },
      {
        chapter: 'Constant velocity',
        layout: 'split',
        figure: {view: [-1, 15, -1, 10.5], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'Back to the drone. After t seconds, its position is the start plus t lots of the velocity.',
            do: [{title: 'Position and speed'}, {draw: [{seg: [[2, 1], [14, 9]], color: 'muted', dashed: true}, {point: [2, 1], id: 'D', color: 'yellow'}]},
              {math: '\\mathbf{r} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + t\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}', id: 'r'}]},
          {say: 'At four seconds: two plus twelve is fourteen, and one plus eight is nine.',
            do: [{animate: {id: 'D', to: {point: [14, 9]}, dur: 2.2}}, {math: '\\mathbf{r}(4) = (2 + 12,\\ 1 + 8) = (14, 9)', id: 'r4'}]},
          {say: 'Speed is the size of the velocity. Root of three squared plus two squared is root thirteen, about three point six metres per second.',
            do: [{math: '\\text{speed} = \\sqrt{3^2 + 2^2} = \\sqrt{13}', id: 'sp'}, {math: '\\approx 3.61 \\text{ m/s}', id: 'sp2'}, {box: 'sp2'}]}
        ]
      },
      {
        chapter: 'Speed on a bearing',
        layout: 'split',
        figure: {view: [-1.5, 12, -1.2, 7.8], equal: true},
        beats: [
          {say: 'A boat sails at ten metres per second on a bearing of zero six zero. Bearings are measured clockwise from north.',
            do: [{title: 'Resolving a velocity'},
              {draw: [{seg: [[0, 0], [0, 7]], color: 'muted', dashed: true}, {label: [0, 7.4], text: '$N$'}, {vector: [[0, 0], [8.66, 5]], id: 'v', color: 'orange', label: '$10$', anchor: 'nw'}, {angle: [[0, 7], [0, 0], [8.66, 5]], label: '$60^\\circ$', color: 'yellow'}]}]},
          {say: 'Drop lines to make a right-angled triangle. The north part is next to the sixty degree angle, so it uses cosine.',
            do: [{draw: [{seg: [[0, 0], [0, 5]], color: 'pink', dashed: true}, {seg: [[0, 5], [8.66, 5]], color: 'green', dashed: true}]}, {math: '\\text{north} = 10\\cos 60^\\circ = 5', id: 'n'}]},
          {say: 'The east part is opposite the angle, so it uses sine: ten sine sixty, eight point six six.',
            do: [{draw: [{label: [0, 2.5], text: '$5$', anchor: 'w', color: 'pink'}, {label: [4.33, 5], text: '$8.66$', anchor: 'n', color: 'green'}]}, {math: '\\text{east} = 10\\sin 60^\\circ = 8.66', id: 'e'}]},
          {say: 'From north, cosine goes north and sine goes east. The velocity is the vector eight point six six, five.',
            do: [{math: '\\mathbf{v} = \\begin{pmatrix} 8.66 \\\\ 5 \\end{pmatrix}', id: 'vv'}, {box: 'vv'}]},
          {say: 'Now add a current of two east and one south. Velocities compose by adding components: ten point six six, four.',
            do: [{clear: 'board'}, {draw: [{vector: [[8.66, 5], [10.66, 4]], color: 'pink', label: '$2\\mathbf{i} - \\mathbf{j}$', anchor: 'ne'}, {vector: [[0, 0], [10.66, 4]], id: 'res', color: 'white', label: '$\\mathbf{v}_{\\text{ground}}$', anchor: 'nw'}]}, {math: '\\begin{pmatrix} 8.66 \\\\ 5 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 10.66 \\\\ 4 \\end{pmatrix}', id: 'sum'}]},
          {say: 'Its speed over the ground is the length of that vector: about eleven point four metres per second.',
            do: [{math: '\\sqrt{10.66^2 + 4^2} \\approx 11.4 \\text{ m/s}', id: 'sp'}, {box: 'sp'}]}
        ]
      },
      {
        chapter: 'Do they collide?',
        layout: 'split',
        figure: {view: [-1, 15, -5.5, 7.5], equal: true, axes: true, grid: true, ticks: 2},
        beats: [
          {say: 'Exam style. Particle P starts at one, two with velocity three, one. Particle Q starts at thirteen, minus four, with velocity minus one, three. Do they collide?',
            do: [{title: 'Do they collide?'}, {math: 'P:\\ (1, 2),\\ \\mathbf{v} = (3, 1)', id: 'p0'}, {math: 'Q:\\ (13, -4),\\ \\mathbf{v} = (-1, 3)', id: 'q0'},
              {draw: [{point: [1, 2], color: 'pink', label: '$P$', anchor: 'ne'}, {point: [13, -4], color: 'green', label: '$Q$', anchor: 'ne'}]}]},
          {say: 'Write each position after t seconds: start plus t lots of the velocity.',
            do: [{clear: 'board'}, {math: '\\mathbf{r}_P = \\begin{pmatrix} 1 + 3t \\\\ 2 + t \\end{pmatrix}', id: 'rp'}, {math: '\\mathbf{r}_Q = \\begin{pmatrix} 13 - t \\\\ -4 + 3t \\end{pmatrix}', id: 'rq'}]},
          {say: 'To collide, they must be in the same place at the same time. Start with the i parts: one plus three t equals thirteen minus t.',
            do: [{math: '1 + 3t = 13 - t', id: 'i1'}, {math: '4t = 12 \\;\\Rightarrow\\; t = 3', id: 'i2'}]},
          {say: 'The vital check: do the j parts agree at t equals three? P gives two plus three, which is five. Q gives minus four plus nine, also five.',
            do: [{math: '2 + 3 = 5 \\quad -4 + 9 = 5 \\quad \\checkmark', id: 'j1', note: '$\\mathbf{j}$ parts agree'}]},
          {say: 'They match, so the particles collide when t equals three, at the point ten, five.',
            do: [{draw: [{seg: [[1, 2], [10, 5]], color: 'pink'}, {seg: [[13, -4], [10, 5]], color: 'green'}, {point: [10, 5], color: 'yellow', label: '$(10, 5)$', anchor: 'ne'}]}, {math: '\\text{collide at } (10, 5) \\text{ when } t = 3', id: 'ans'}, {box: 'ans'}]},
          {say: 'If the j parts had not matched, the paths would cross at different times, and the particles would miss each other.',
            do: [{text: 'Same place **and** same time.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. For direction, divide a vector by its length to get a unit vector.',
            do: [{title: 'Recap'}, {math: '\\hat{\\mathbf{a}} = \\dfrac{\\mathbf{a}}{|\\mathbf{a}|}', id: 'k1'}]},
          {say: 'For a point on a line in the ratio m to n, start at A and add m over m plus n of A B.',
            do: [{math: '\\mathbf{p} = \\mathbf{a} + \\dfrac{m}{m + n}(\\mathbf{b} - \\mathbf{a})', id: 'k2'}]},
          {say: 'For motion, position is start plus t times velocity. To collide, every component must match at the same time.',
            do: [{math: '\\mathbf{r} = \\mathbf{r}_0 + t\\mathbf{v}', id: 'k3'}, {box: 'k3'}]}
        ]
      }
    ]
  }
};
