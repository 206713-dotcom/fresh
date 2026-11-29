// Vectors (0580 E7.2-E7.4, 0607 E8.2-E8.3): column vectors, translation, AB = b - a, add/subtract/scalar multiple,
// magnitude, position vectors, parallel and collinear, simple geometric reasoning (midpoints, ratios) in terms of a and b.
// Unit vectors, vector lines and motion are left to the Additional Mathematics topic (add-vectors).
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const n = tex.num;
const nn = v => (typeof v === 'number' ? n(v) : v);
const col = (x, y) => `\\begin{pmatrix} ${nn(x)} \\\\ ${nn(y)} \\end{pmatrix}`;
const par = v => (v < 0 ? `(${n(v)})` : n(v));
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [6, 8, 10], [9, 12, 15], [12, 16, 20], [10, 24, 26], [15, 20, 25], [9, 40, 41], [12, 35, 37]];
const isSquare = k => Number.isInteger(Math.sqrt(k));
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal place${spec.dp === 1 ? '' : 's'}`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
const FORM = 'Give your answer as a column vector, typed as $(x, y)$.';

/** Axes figure for coordinate questions. */
const axesFig = (view, items) => ({view, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true, items});

export default {
  id: 'vector-methods',
  title: 'Vectors: arithmetic and geometry',
  unit: 'vectors',
  tier: 'extended',
  requires: ['transform', 'pythagoras'],
  syllabus: {'0580': ['E7.2', 'E7.3', 'E7.4'], '0607': ['E8.2', 'E8.3']},
  summary: 'Use column vectors to describe movements, add and scale them, find their length, and prove that lines are parallel or points collinear.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A vector describes a movement: how far across and how far up. Pilots, sailors and games programmers use vectors to combine movements, such as a ship’s own course plus the push of the current, into a single result.',
    sections: [
      {
        title: 'Column vectors',
        body: [
          'A **vector** has a size and a direction, and nothing else: where it starts does not matter. We write it as a column. The top number is the move across (right is positive) and the bottom number is the move up (down is negative).',
          'The vector $\\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$ means 4 right and 2 down. A translation of a shape by this vector moves every point of the shape the same way.',
          'To get from point $A$ to point $B$, subtract: $\\overrightarrow{AB} = B - A$ (end minus start). Going the other way reverses both signs: $\\overrightarrow{BA} = -\\overrightarrow{AB}$.'
        ],
        formula: '\\overrightarrow{AB} = \\begin{pmatrix} x_B - x_A \\\\ y_B - y_A \\end{pmatrix}',
        tip: 'Write "end minus start" before you subtract. Mixing the order gives the vector for the way back.'
      },
      {
        title: 'Adding, subtracting and scaling',
        body: [
          'To add vectors, join them tip to tail: the single arrow from the start of the first to the end of the last is the sum. In numbers, add the tops and add the bottoms.',
          'To subtract, subtract the tops and bottoms (or add the reverse vector). To multiply by a number, called a **scalar**, multiply both entries: $3\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -3 \\end{pmatrix}$. The arrow is 3 times as long and points the same way; a negative scalar turns it round.',
          'Two vectors are **parallel** when one is a scalar multiple of the other, such as $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\begin{pmatrix} -6 \\\\ -9 \\end{pmatrix}$ (multiply by $-3$).'
        ],
        formula: '\\begin{pmatrix} a \\\\ b \\end{pmatrix} + \\begin{pmatrix} c \\\\ d \\end{pmatrix} = \\begin{pmatrix} a + c \\\\ b + d \\end{pmatrix} \\qquad k\\begin{pmatrix} a \\\\ b \\end{pmatrix} = \\begin{pmatrix} ka \\\\ kb \\end{pmatrix}',
        tip: 'Bracket negative numbers when you subtract: $\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} - \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$ has top $3 - (-2) = 5$.'
      },
      {
        title: 'Magnitude',
        body: [
          'The **magnitude** (length) of a vector is written $|\\mathbf{v}|$. The across and up parts are the two shorter sides of a right-angled triangle, so Pythagoras gives the length: square both entries, add, square-root.',
          'For $\\begin{pmatrix} -5 \\\\ 12 \\end{pmatrix}$: $\\sqrt{(-5)^2 + 12^2} = \\sqrt{169} = 13$. Squaring removes minus signs, so a negative entry never makes a negative length.',
          'Careful: $|\\mathbf{a} + \\mathbf{b}|$ is **not** $|\\mathbf{a}| + |\\mathbf{b}|$. Add the vectors first, then find the length.'
        ],
        formula: '\\left|\\begin{pmatrix} x \\\\ y \\end{pmatrix}\\right| = \\sqrt{x^2 + y^2}'
      },
      {
        title: 'Position vectors and vector geometry',
        body: [
          'The **position vector** of a point $A$ is $\\overrightarrow{OA}$, the move from the origin $O$ to $A$. If $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$, then going from $A$ back to $O$ and on to $B$ gives $\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$.',
          'To find any vector in a diagram, choose a route along known vectors and add them, reversing the sign when you travel against an arrow. If $M$ is the midpoint of $AB$, then $\\overrightarrow{AM} = \\tfrac{1}{2}\\overrightarrow{AB}$.',
          'To show that three points $P$, $Q$, $R$ are **collinear** (on one straight line), show that $\\overrightarrow{PR}$ is a multiple of $\\overrightarrow{PQ}$. They are parallel and share the point $P$, so they lie along the same line.'
        ],
        tip: 'Parallel alone is not enough for a line: two parallel lines never meet. You need the shared point as well.'
      }
    ],
    keyFacts: [
      {label: 'Vector between two points', tex: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}'},
      {label: 'Reverse vector', tex: '\\overrightarrow{BA} = -\\overrightarrow{AB}'},
      {label: 'Magnitude of a column vector', tex: '\\left|\\begin{pmatrix} x \\\\ y \\end{pmatrix}\\right| = \\sqrt{x^2 + y^2}'},
      {label: 'Parallel vectors', tex: '\\mathbf{u} = k\\mathbf{v} \\ (k \\neq 0)'},
      {label: 'Midpoint of $AB$', tex: '\\overrightarrow{OM} = \\tfrac{1}{2}(\\mathbf{a} + \\mathbf{b})'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Vector between points, then its length',
      level: 1,
      question: '$A$ is the point $(1, 2)$ and $B$ is the point $(5, 5)$. Find $\\overrightarrow{AB}$ and its magnitude.',
      steps: [
        {text: 'A vector from $A$ to $B$ is "end minus start": subtract $A$’s coordinates from $B$’s.', tex: '\\overrightarrow{AB} = \\begin{pmatrix} 5 - 1 \\\\ 5 - 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}'},
        {text: 'The 4 across and 3 up are the shorter sides of a right-angled triangle, so use Pythagoras.', tex: '|\\overrightarrow{AB}| = \\sqrt{4^2 + 3^2}'},
        {text: 'Square, add, then take the square root.', tex: '= \\sqrt{16 + 9} = \\sqrt{25} = 5'},
        {text: 'Sense check: $5$ is longer than each of $4$ and $3$ but shorter than $4 + 3$, as the hypotenuse should be.'}
      ],
      answer: '$\\overrightarrow{AB} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$, $|\\overrightarrow{AB}| = 5$'
    },
    {
      title: 'Combining vectors',
      level: 2,
      question: '$\\mathbf{p} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$ and $\\mathbf{q} = \\begin{pmatrix} -1 \\\\ 4 \\end{pmatrix}$. Find $2\\mathbf{p} - \\mathbf{q}$ and its magnitude, correct to 3 significant figures.',
      steps: [
        {text: 'Do the scalar multiple first: it multiplies both entries of $\\mathbf{p}$.', tex: '2\\mathbf{p} = \\begin{pmatrix} 6 \\\\ -4 \\end{pmatrix}'},
        {text: 'Subtract $\\mathbf{q}$ entry by entry. Minus a negative adds, so the top becomes $6 + 1$.', tex: '2\\mathbf{p} - \\mathbf{q} = \\begin{pmatrix} 6 - (-1) \\\\ -4 - 4 \\end{pmatrix} = \\begin{pmatrix} 7 \\\\ -8 \\end{pmatrix}'},
        {text: 'Now the magnitude: square both entries (the minus sign disappears), add, square-root.', tex: '\\sqrt{7^2 + (-8)^2} = \\sqrt{49 + 64} = \\sqrt{113} = 10.630\\ldots'},
        {text: 'Round at the end, to 3 significant figures.', tex: '10.6'}
      ],
      answer: '$\\begin{pmatrix} 7 \\\\ -8 \\end{pmatrix}$, magnitude $10.6$'
    },
    {
      title: 'Exam-style: vectors in terms of a and b',
      level: 3,
      question: '$OAB$ is a triangle with $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$. The point $P$ lies on $AB$ so that $AP : PB = 1 : 2$. (a) Find $\\overrightarrow{AB}$. (b) Find $\\overrightarrow{OP}$, in its simplest form.',
      steps: [
        {text: 'To go from $A$ to $B$, travel back along $\\mathbf{a}$ to $O$ and then forward along $\\mathbf{b}$.', tex: '\\overrightarrow{AB} = -\\mathbf{a} + \\mathbf{b} = \\mathbf{b} - \\mathbf{a}'},
        {text: 'For part (b), choose a route to $P$ that uses known vectors: from $O$ to $A$, then along $AB$ as far as $P$.', tex: '\\overrightarrow{OP} = \\overrightarrow{OA} + \\overrightarrow{AP}'},
        {text: '$AP : PB = 1 : 2$ means the whole of $AB$ is 3 equal parts and $AP$ is one of them, so $AP$ is one third of $AB$.', tex: '\\overrightarrow{AP} = \\tfrac{1}{3}(\\mathbf{b} - \\mathbf{a})'},
        {text: 'Substitute, then collect the $\\mathbf{a}$ terms and the $\\mathbf{b}$ terms.', tex: '\\overrightarrow{OP} = \\mathbf{a} + \\tfrac{1}{3}\\mathbf{b} - \\tfrac{1}{3}\\mathbf{a} = \\tfrac{2}{3}\\mathbf{a} + \\tfrac{1}{3}\\mathbf{b}'},
        {text: 'Check: $P$ is nearer $A$ than $B$, and the larger share, $\\tfrac{2}{3}$, is on $\\mathbf{a}$. That fits.'}
      ],
      answer: '(a) $\\mathbf{b} - \\mathbf{a}$ (b) $\\tfrac{1}{3}(2\\mathbf{a} + \\mathbf{b})$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Subtracting the wrong way round: $A = (2, -1)$, $B = (-3, 7)$, so $\\overrightarrow{AB} = \\begin{pmatrix} 5 \\\\ -8 \\end{pmatrix}$.',
      right: '$\\overrightarrow{AB} = B - A = \\begin{pmatrix} -3 - 2 \\\\ 7 - (-1) \\end{pmatrix} = \\begin{pmatrix} -5 \\\\ 8 \\end{pmatrix}$.',
      why: 'A vector from $A$ to $B$ is "end minus start". Start minus end gives $\\overrightarrow{BA}$, the way back. Test with a picture: $B$ is to the left of $A$, so the top entry must be negative.'
    },
    {
      wrong: 'Adding magnitudes: $\\left|\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} + \\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}\\right| = 5 + 13 = 18$.',
      right: 'Add the vectors first: $\\begin{pmatrix} 8 \\\\ 16 \\end{pmatrix}$, so the magnitude is $\\sqrt{64 + 256} = \\sqrt{320} \\approx 17.9$.',
      why: 'Lengths only add when the arrows point the same way. Here they do not, so the direct route is shorter than going along both: two sides of a triangle are longer than the third.'
    },
    {
      wrong: 'Claiming collinear because the vectors are parallel: $\\overrightarrow{AB}$ and $\\overrightarrow{CD}$ are both $2\\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$, so $A, B, C, D$ are on one line.',
      right: 'Parallel vectors give parallel lines. For collinear points you need vectors that **share a point**, such as $\\overrightarrow{AB}$ and $\\overrightarrow{AC}$.',
      why: 'Two railway tracks are parallel but never the same line. The shared point is what joins them into one line.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$A$ is the point $(2, -1)$ and $B$ is the point $(-3, 7)$. Find $\\overrightarrow{AB}$. ' + FORM,
      answer: {type: 'point', value: [-5, 8]},
      hint: 'End minus start: subtract the coordinates of $A$ from those of $B$, top first, then bottom.',
      solution: ['$\\overrightarrow{AB} = B - A$', '$= \\begin{pmatrix} -3 - 2 \\\\ 7 - (-1) \\end{pmatrix} = \\begin{pmatrix} -5 \\\\ 8 \\end{pmatrix}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: '$\\mathbf{a} = \\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} -5 \\\\ 6 \\end{pmatrix}$. Work out $\\mathbf{a} + \\mathbf{b}$. ' + FORM,
      answer: {type: 'point', value: [-2, 4]},
      hint: 'Add the top entries together, then the bottom entries together.',
      solution: ['$\\mathbf{a} + \\mathbf{b} = \\begin{pmatrix} 3 + (-5) \\\\ -2 + 6 \\end{pmatrix} = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Work out $3\\begin{pmatrix} 2 \\\\ -5 \\end{pmatrix}$. ' + FORM,
      answer: {type: 'point', value: [6, -15]},
      hint: 'Multiply both entries by $3$.',
      solution: ['$3\\begin{pmatrix} 2 \\\\ -5 \\end{pmatrix} = \\begin{pmatrix} 3 \\times 2 \\\\ 3 \\times (-5) \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -15 \\end{pmatrix}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Triangle $T$ is translated to triangle $T\'$. Write down the translation vector. ' + FORM,
      figure: axesFig([-1, 9, -1, 6.5], [
        {poly: [[1, 3], [3, 3], [1, 5]], color: 'blue', fill: true, label: '$T$'},
        {poly: [[5, 1], [7, 1], [5, 3]], color: 'orange', fill: true, label: "$T'$"}]),
      answer: {type: 'point', value: [4, -2]},
      hint: 'Follow one corner: the top corner moves from $(1, 5)$ to $(5, 3)$. How far across, and how far up or down?',
      solution: ['The corner $(1, 5)$ moves to $(5, 3)$.', 'Across: $5 - 1 = 4$ right. Up: $3 - 5 = -2$, so $2$ down.', 'The translation is $\\begin{pmatrix} 4 \\\\ -2 \\end{pmatrix}$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: '$\\overrightarrow{AB} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$. Which is $\\overrightarrow{BA}$?',
      answer: {type: 'mcq', choices: ['$\\begin{pmatrix} -3 \\\\ -4 \\end{pmatrix}$', '$\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$', '$\\begin{pmatrix} -3 \\\\ 4 \\end{pmatrix}$', '$\\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}$'], correct: 0,
        why: {1: 'That is $\\overrightarrow{AB}$ again. Going the other way round is the opposite movement.',
          2: 'You reversed only one entry. Going back reverses **both** the across and the up.',
          3: 'You swapped the entries. Reversing keeps each entry in its place but changes its sign.'}},
      hint: 'To go from $B$ back to $A$, undo every part of the movement.',
      solution: ['$\\overrightarrow{BA} = -\\overrightarrow{AB}$', '$= \\begin{pmatrix} -3 \\\\ -4 \\end{pmatrix}$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: '$\\mathbf{a} = \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$. Work out $2\\mathbf{a} - \\mathbf{b}$. ' + FORM,
      answer: {type: 'point', value: [8, -2]},
      hint: 'Double $\\mathbf{a}$ first. Then subtract $\\mathbf{b}$, and take care with the minus of a negative.',
      solution: ['$2\\mathbf{a} = \\begin{pmatrix} 6 \\\\ 2 \\end{pmatrix}$', '$2\\mathbf{a} - \\mathbf{b} = \\begin{pmatrix} 6 - (-2) \\\\ 2 - 4 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ -2 \\end{pmatrix}$']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'Find the magnitude of the vector $\\begin{pmatrix} -4 \\\\ 7 \\end{pmatrix}$, correct to 1 decimal place.',
      answer: {type: 'number', value: Math.sqrt(65), dp: 1},
      hint: 'Square both entries (the minus sign disappears), add, then take the square root.',
      solution: ['$\\sqrt{(-4)^2 + 7^2} = \\sqrt{16 + 49} = \\sqrt{65}$', '$= 8.062\\ldots = 8.1$ (1 d.p.)']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$A$ is the point $(-2, 5)$ and $B$ is the point $(4, -3)$. Find the length $|\\overrightarrow{AB}|$.',
      answer: {type: 'number', value: 10},
      hint: 'Find $\\overrightarrow{AB}$ as a column first, then find its magnitude.',
      solution: ['$\\overrightarrow{AB} = \\begin{pmatrix} 4 - (-2) \\\\ -3 - 5 \\end{pmatrix} = \\begin{pmatrix} 6 \\\\ -8 \\end{pmatrix}$', '$|\\overrightarrow{AB}| = \\sqrt{6^2 + (-8)^2} = \\sqrt{100} = 10$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The vector $\\begin{pmatrix} x \\\\ 6 \\end{pmatrix}$ is parallel to $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$. Find the value of $x$.',
      answer: {type: 'number', value: 4},
      hint: 'Parallel means one is a multiple of the other. Find the number you multiply the bottom entry by, then apply it to the top.',
      solution: ['$\\begin{pmatrix} x \\\\ 6 \\end{pmatrix} = k\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$, so $3k = 6$ and $k = 2$.', '$x = 2 \\times 2 = 4$']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: '$\\mathbf{a} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix}$ and $\\mathbf{b} = \\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}$. Find $|\\mathbf{a} + \\mathbf{b}|$, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(320), sf: 3},
      hint: 'Do not add the two lengths. Add the vectors first, then find the length of the result.',
      solution: ['$\\mathbf{a} + \\mathbf{b} = \\begin{pmatrix} 8 \\\\ 16 \\end{pmatrix}$', '$|\\mathbf{a} + \\mathbf{b}| = \\sqrt{64 + 256} = \\sqrt{320} = 17.88\\ldots = 17.9$ (3 s.f.)']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: '$O$ is the origin, $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$. Write $\\overrightarrow{AB}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.',
      figure: {view: [-1, 8, -1, 5.5], equal: true, items: [
        {vector: [[0, 0], [6, 0.8]], color: 'blue', label: '$\\mathbf{a}$', anchor: 's'}, {vector: [[0, 0], [2, 4]], color: 'green', label: '$\\mathbf{b}$', anchor: 'w'},
        {seg: [[6, 0.8], [2, 4]], color: 'orange'},
        {point: [0, 0], label: '$O$', anchor: 'sw', color: 'white'}, {point: [6, 0.8], label: '$A$', anchor: 'se', color: 'white'}, {point: [2, 4], label: '$B$', anchor: 'n', color: 'white'}]},
      answer: {type: 'expr', value: 'b-a', vars: ['a', 'b']},
      hint: 'Route from $A$ to $B$ through $O$: first back to $O$, then out to $B$.',
      solution: ['$\\overrightarrow{AB} = \\overrightarrow{AO} + \\overrightarrow{OB}$', '$= -\\mathbf{a} + \\mathbf{b} = \\mathbf{b} - \\mathbf{a}$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: '$A$ is the point $(1, 2)$ and $B$ is the point $(9, -4)$. Find the position vector of $M$, the midpoint of $AB$. ' + FORM,
      answer: {type: 'point', value: [5, -1]},
      hint: 'Find $\\overrightarrow{AB}$, halve it, then add it to $\\overrightarrow{OA}$. Or average the coordinates.',
      solution: ['$\\overrightarrow{AB} = \\begin{pmatrix} 8 \\\\ -6 \\end{pmatrix}$, so $\\overrightarrow{AM} = \\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$.', '$\\overrightarrow{OM} = \\overrightarrow{OA} + \\overrightarrow{AM} = \\begin{pmatrix} 1 + 4 \\\\ 2 - 3 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ -1 \\end{pmatrix}$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$OABC$ is a parallelogram. $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OC} = \\mathbf{c}$. $M$ is the midpoint of $AB$. Find $\\overrightarrow{OM}$ in terms of $\\mathbf{a}$ and $\\mathbf{c}$, in its simplest form.',
      figure: {view: [-1, 9, -1, 4.8], equal: true, items: [
        {poly: [[0, 0], [5, 0], [7, 3], [2, 3]], color: 'blue', fill: true},
        {vector: [[0, 0], [5, 0]], color: 'white', label: '$\\mathbf{a}$', anchor: 's'}, {vector: [[0, 0], [2, 3]], color: 'green', label: '$\\mathbf{c}$', anchor: 'nw'},
        {point: [0, 0], label: '$O$', anchor: 'sw', color: 'white'}, {point: [5, 0], label: '$A$', anchor: 'se', color: 'white'},
        {point: [7, 3], label: '$B$', anchor: 'ne', color: 'white'}, {point: [2, 3], label: '$C$', anchor: 'nw', color: 'white'},
        {point: [6, 1.5], label: '$M$', anchor: 'e', color: 'yellow'}]},
      answer: {type: 'expr', value: 'a+c/2', vars: ['a', 'c']},
      hint: 'Go from $O$ to $A$, then half of the way from $A$ to $B$. In a parallelogram, $AB$ is the same vector as $OC$.',
      solution: ['In a parallelogram, opposite sides are equal and parallel, so $\\overrightarrow{AB} = \\overrightarrow{OC} = \\mathbf{c}$.', '$M$ is the midpoint, so $\\overrightarrow{AM} = \\tfrac{1}{2}\\mathbf{c}$.', '$\\overrightarrow{OM} = \\overrightarrow{OA} + \\overrightarrow{AM} = \\mathbf{a} + \\tfrac{1}{2}\\mathbf{c}$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$P$ is the point $(1, 3)$, $Q$ is $(4, 9)$ and $R$ is $(7, 15)$. $\\overrightarrow{PR} = k\\overrightarrow{PQ}$. Find $k$. What does this tell you about $P$, $Q$ and $R$?',
      answer: {type: 'mcq', choices: ['$k = 2$: they are collinear', '$k = 2$: $PR$ and $PQ$ are parallel, but the points need not be in a line', '$k = 3$: they are collinear', '$k = \\tfrac{1}{2}$: they are collinear'], correct: 0,
        why: {1: 'Because both vectors start at $P$, parallel means the points are on one straight line, so they must be collinear.',
          2: 'Check: $\\overrightarrow{PQ} = \\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix}$ and $\\overrightarrow{PR} = \\begin{pmatrix} 6 \\\\ 12 \\end{pmatrix}$ is twice as long, not three times.',
          3: 'That is $PQ$ in terms of $PR$. Here $PR$ is the longer vector, so $k$ is bigger than $1$.'}},
      hint: 'Find $\\overrightarrow{PQ}$ and $\\overrightarrow{PR}$ as columns, then compare them.',
      solution: ['$\\overrightarrow{PQ} = \\begin{pmatrix} 3 \\\\ 6 \\end{pmatrix}$ and $\\overrightarrow{PR} = \\begin{pmatrix} 6 \\\\ 12 \\end{pmatrix}$.', '$\\overrightarrow{PR} = 2\\overrightarrow{PQ}$, so $k = 2$.', 'The vectors are parallel and both start at $P$, so $P$, $Q$, $R$ are collinear.']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'A drone flies $12$ km east and $5$ km north, then $3$ km west and $9$ km north. How far is it from its starting point? Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(277), sf: 3, unit: 'km'},
      hint: 'Write each leg as a column vector (west and south are negative), add them, then find the magnitude.',
      solution: ['Total movement: $\\begin{pmatrix} 12 \\\\ 5 \\end{pmatrix} + \\begin{pmatrix} -3 \\\\ 9 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 14 \\end{pmatrix}$.', 'Distance $= \\sqrt{9^2 + 14^2} = \\sqrt{277} = 16.64\\ldots$', '$16.6$ km (3 s.f.)']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: '$OAB$ is a triangle with $\\overrightarrow{OA} = \\mathbf{a}$ and $\\overrightarrow{OB} = \\mathbf{b}$. $P$ is on $AB$ with $AP : PB = 1 : 2$. Find $\\overrightarrow{OP}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$, in its simplest form.',
      figure: {view: [-1, 8, -1, 5.5], equal: true, items: [
        {poly: [[0, 0], [6, 0], [2, 4]], color: 'blue', fill: true},
        {vector: [[0, 0], [6, 0]], color: 'white', label: '$\\mathbf{a}$', anchor: 's'}, {vector: [[0, 0], [2, 4]], color: 'green', label: '$\\mathbf{b}$', anchor: 'w'},
        {point: [0, 0], label: '$O$', anchor: 'sw', color: 'white'}, {point: [6, 0], label: '$A$', anchor: 'se', color: 'white'},
        {point: [2, 4], label: '$B$', anchor: 'n', color: 'white'}, {point: [4.667, 1.333], label: '$P$', anchor: 'ne', color: 'yellow'}]},
      answer: {type: 'expr', value: '(2a+b)/3', vars: ['a', 'b']},
      hint: 'Route: $O$ to $A$, then one third of the way along $AB$. Start by writing $\\overrightarrow{AB}$ in terms of $\\mathbf{a}$ and $\\mathbf{b}$.',
      solution: ['$\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}$ and $AP$ is one of three equal parts of $AB$, so $\\overrightarrow{AP} = \\tfrac{1}{3}(\\mathbf{b} - \\mathbf{a})$.', '$\\overrightarrow{OP} = \\mathbf{a} + \\tfrac{1}{3}(\\mathbf{b} - \\mathbf{a}) = \\tfrac{2}{3}\\mathbf{a} + \\tfrac{1}{3}\\mathbf{b}$', '$\\overrightarrow{OP} = \\tfrac{1}{3}(2\\mathbf{a} + \\mathbf{b})$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Add or subtract two column vectors
      id: 'g-addsub', level: 1,
      make(r) {
        const a = [r.int(-7, 7), r.int(-7, 7)], b = [r.int(-7, 7), r.int(-7, 7)];
        const [u, v] = r.pick([['a', 'b'], ['p', 'q'], ['u', 'v']]);
        const plus = r.chance(0.5), res = plus ? [a[0] + b[0], a[1] + b[1]] : [a[0] - b[0], a[1] - b[1]];
        const op = plus ? '+' : '-';
        return {
          level: 1, calc: false,
          prompt: `$\\mathbf{${u}} = ${col(...a)}$ and $\\mathbf{${v}} = ${col(...b)}$. Work out $\\mathbf{${u}} ${op} \\mathbf{${v}}$. ${FORM}`,
          answer: {type: 'point', value: res},
          hint: `${plus ? 'Add' : 'Subtract'} the top entries, then the bottom entries.${plus ? '' : ' Bracket negative entries as you subtract.'}`,
          solution: [`$\\mathbf{${u}} ${op} \\mathbf{${v}} = ${col(`${n(a[0])} ${op} ${par(b[0])}`, `${n(a[1])} ${op} ${par(b[1])}`)}$`, `$= ${col(...res)}$`]
        };
      }
    },
    {
      // Scalar multiple of a column vector
      id: 'g-scalar', level: 1,
      make(r) {
        const k = r.pick([2, 3, 4, 5, -2, -3]), a = [r.nonzero(-6, 6), r.nonzero(-6, 6)];
        const res = [k * a[0], k * a[1]];
        return {
          level: 1, calc: false,
          prompt: `Work out $${n(k)}${col(...a)}$. ${FORM}`,
          answer: {type: 'point', value: res},
          hint: `Multiply both entries by $${n(k)}$.${k < 0 ? ' A negative multiplier turns the arrow round: watch the signs.' : ''}`,
          solution: [`$${n(k)}${col(...a)} = ${col(`${n(k)} \\times ${par(a[0])}`, `${n(k)} \\times ${par(a[1])}`)} = ${col(...res)}$`]
        };
      }
    },
    {
      // Magnitude from a Pythagorean triple
      id: 'g-mag-exact', level: 1,
      make(r) {
        const [p, q, c] = r.pick(TRIPLES);
        const [x, y] = r.shuffle([p, q]).map(v => v * r.sign());
        return {
          level: 1, calc: false,
          prompt: `Find the magnitude of the vector $${col(x, y)}$.`,
          answer: {type: 'number', value: c},
          hint: 'Square both entries (negatives become positive), add, then square-root.',
          solution: [`$\\sqrt{${par(x)}^2 + ${par(y)}^2} = \\sqrt{${x * x} + ${y * y}} = \\sqrt{${c * c}}$`, `$= ${c}$`]
        };
      }
    },
    {
      // Vector between two points, AB or BA
      id: 'g-ab', level: 2,
      make(r) {
        const A = [r.int(-6, 7), r.int(-6, 7)];
        let B = [r.int(-6, 7), r.int(-6, 7)];
        while (B[0] === A[0] || B[1] === A[1]) B = [r.int(-6, 7), r.int(-6, 7)];
        const back = r.chance(0.4), [S, E, sn, en] = back ? [B, A, 'B', 'A'] : [A, B, 'A', 'B'];
        const res = [E[0] - S[0], E[1] - S[1]];
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5)
            ? `$A$ is the point $(${n(A[0])}, ${n(A[1])})$ and $B$ is the point $(${n(B[0])}, ${n(B[1])})$. Find $\\overrightarrow{${sn}${en}}$. ${FORM}`
            : `The position vector of $A$ is $${col(...A)}$ and the position vector of $B$ is $${col(...B)}$. Find $\\overrightarrow{${sn}${en}}$. ${FORM}`,
          answer: {type: 'point', value: res},
          hint: `The vector from ${sn} to ${en} is end minus start: ${en} minus ${sn}.`,
          solution: [`$\\overrightarrow{${sn}${en}} = ${en} - ${sn} = ${col(`${n(E[0])} - ${par(S[0])}`, `${n(E[1])} - ${par(S[1])}`)}$`, `$= ${col(...res)}$`]
        };
      }
    },
    {
      // Magnitude that needs rounding
      id: 'g-mag-round', level: 2,
      make(r) {
        let x = r.nonzero(-12, 12), y = r.nonzero(-12, 12);
        while (isSquare(x * x + y * y) || Number.isInteger(roundTo(Math.sqrt(x * x + y * y), 1))) { x = r.nonzero(-12, 12); y = r.nonzero(-12, 12); }
        const s = x * x + y * y, c = Math.sqrt(s), spec = r.chance(0.5) ? {dp: 1} : {sf: 3};
        return {
          level: 2, calc: true,
          prompt: `Find $|\\mathbf{v}|$ when $\\mathbf{v} = ${col(x, y)}$. Give your answer correct to ${howRound(spec)}.`,
          answer: {type: 'number', value: c, ...spec},
          hint: 'Square both entries, add, then square-root. Round only at the very end.',
          solution: [`$|\\mathbf{v}| = \\sqrt{${par(x)}^2 + ${par(y)}^2} = \\sqrt{${x * x} + ${y * y}} = \\sqrt{${s}}$`, `$= ${calc(c)}$`, `$|\\mathbf{v}| = ${shown(c, spec)}$ (${shortRound(spec)})`]
        };
      }
    },
    {
      // m a + n b
      id: 'g-combo', level: 2,
      make(r) {
        const a = [r.int(-5, 5), r.int(-5, 5)], b = [r.int(-5, 5), r.int(-5, 5)];
        const m = r.int(2, 4), k = r.pick([2, 3, -2, -3]), ak = Math.abs(k);
        const res = [m * a[0] + k * b[0], m * a[1] + k * b[1]], op = k > 0 ? '+' : '-';
        return {
          level: 2, calc: false,
          prompt: `$\\mathbf{a} = ${col(...a)}$ and $\\mathbf{b} = ${col(...b)}$. Work out $${m}\\mathbf{a} ${op} ${ak}\\mathbf{b}$. ${FORM}`,
          answer: {type: 'point', value: res},
          hint: `Find $${m}\\mathbf{a}$ and $${ak}\\mathbf{b}$ separately first, then ${k > 0 ? 'add' : 'subtract'} them.`,
          solution: [`$${m}\\mathbf{a} = ${col(m * a[0], m * a[1])}$ and $${ak}\\mathbf{b} = ${col(ak * b[0], ak * b[1])}$`,
            `$${m}\\mathbf{a} ${op} ${ak}\\mathbf{b} = ${col(`${n(m * a[0])} ${op} ${par(ak * b[0])}`, `${n(m * a[1])} ${op} ${par(ak * b[1])}`)} = ${col(...res)}$`]
        };
      }
    },
    {
      // Missing entry of a parallel vector
      id: 'g-parallel', level: 2,
      make(r) {
        const a = r.nonzero(-5, 5), b = r.nonzero(-5, 5), k = r.pick([2, 3, 4, -1, -2, -3]);
        const top = r.chance(0.5), letter = r.pick(['x', 'p', 'k']), kk = '\\lambda';
        const ans = top ? k * a : k * b;
        const vec = top ? col(letter, k * b) : col(k * a, letter);
        return {
          level: 2, calc: false,
          prompt: `The vector $${vec}$ is parallel to $${col(a, b)}$. Find the value of $${letter}$.`,
          answer: {type: 'number', value: ans},
          hint: 'Parallel vectors are scalar multiples of each other. Use the entry you know to find the multiplier.',
          solution: [`$${vec} = ${kk}${col(a, b)}$`, top ? `$${b}${kk} = ${n(k * b)}$, so $${kk} = ${k}$` : `$${a}${kk} = ${n(k * a)}$, so $${kk} = ${k}$`,
            `$${letter} = ${k} \\times ${par(top ? a : b)} = ${ans}$`]
        };
      }
    },
    {
      // Journey of three legs: resultant and distance (rounded)
      id: 'g-journey', level: 3,
      make(r) {
        let legs, E, N;
        do {
          legs = [0, 1, 2].slice(0, r.pick([2, 3])).map(() => [r.nonzero(-9, 9), r.nonzero(-9, 9)]);
          E = legs.reduce((s, l) => s + l[0], 0); N = legs.reduce((s, l) => s + l[1], 0);
        } while (E === 0 || N === 0 || isSquare(E * E + N * N) || Math.abs(E) > 15 || Math.abs(N) > 15);
        const who = r.pick([['A drone flies', 'it'], ['A hiker walks', 'she'], ['A ship sails', 'it']]), unit = who[0].startsWith('A hiker') ? 'km' : r.pick(['km', 'km', 'm']);
        const txt = ([dx, dy]) => `$${Math.abs(dx)}$ ${unit} ${dx > 0 ? 'east' : 'west'} and $${Math.abs(dy)}$ ${unit} ${dy > 0 ? 'north' : 'south'}`;
        const s = E * E + N * N, c = Math.sqrt(s);
        const sum = legs.map(l => col(...l)).join(' + ');
        return {
          level: 3, calc: true,
          prompt: `${who[0]} ${legs.map(txt).join(', then ')}. How far is ${who[1]} from the start? Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: c, sf: 3, unit},
          hint: 'Write each leg as a column vector (west and south are negative), add them, then find the magnitude.',
          solution: [`Total: $${sum} = ${col(E, N)}$`, `Distance $= \\sqrt{${par(E)}^2 + ${par(N)}^2} = \\sqrt{${s}} = ${calc(c)}$`, `$${shown(c, {sf: 3})}$ ${unit} (3 s.f.)`]
        };
      }
    },
    {
      // Collinear points: find a missing coordinate
      id: 'g-collinear', level: 3,
      make(r) {
        const P = [r.int(-4, 4), r.int(-4, 4)], d = [r.nonzero(-3, 3), r.nonzero(-3, 3)], k = r.pick([2, 3, -1, -2]);
        const Q = [P[0] + d[0], P[1] + d[1]], Rx = P[0] + k * d[0], Ry = P[1] + k * d[1];
        const [N1, N2, N3] = r.pick([['P', 'Q', 'R'], ['A', 'B', 'C'], ['X', 'Y', 'Z']]);
        const yMinus = P[1] === 0 ? 'y' : P[1] > 0 ? `y - ${P[1]}` : `y + ${-P[1]}`;
        const pt = (nm, x, y) => `$${nm}(${x}, ${y})$`;
        return {
          level: 3, calc: false,
          prompt: `The points ${pt(N1, n(P[0]), n(P[1]))}, ${pt(N2, n(Q[0]), n(Q[1]))} and ${pt(N3, n(Rx), 'y')} lie on a straight line. Find the value of $y$.`,
          answer: {type: 'number', value: Ry},
          hint: `Collinear means $\\overrightarrow{${N1}${N3}}$ is a multiple of $\\overrightarrow{${N1}${N2}}$. Compare the top entries to find the multiplier.`,
          solution: [`$\\overrightarrow{${N1}${N2}} = ${col(d[0], d[1])}$ and $\\overrightarrow{${N1}${N3}} = ${col(P[0] === 0 ? n(Rx) : `${n(Rx)} - ${par(P[0])}`, yMinus)} = ${col(k * d[0], yMinus)}$`,
            `Top entries: $${k * d[0]} = k \\times ${par(d[0])}$, so $k = ${k}$.`,
            `Bottom: $${yMinus} = ${k} \\times ${par(d[1])} = ${k * d[1]}$, so $y = ${Ry}$.`]
        };
      }
    },
    {
      // Point dividing AB in a ratio
      id: 'g-ratio', level: 3,
      make(r) {
        const [m, q] = r.pick([[1, 2], [2, 1], [1, 3], [3, 1], [2, 3], [3, 2]]), t = m + q;
        const A = [r.int(-5, 5), r.int(-5, 5)], u = [r.nonzero(-3, 3), r.nonzero(-3, 3)];
        const B = [A[0] + t * u[0], A[1] + t * u[1]], res = [A[0] + m * u[0], A[1] + m * u[1]];
        return {
          level: 3, calc: false,
          prompt: `$A$ is the point $(${n(A[0])}, ${n(A[1])})$ and $B$ is the point $(${n(B[0])}, ${n(B[1])})$. The point $P$ lies on $AB$ so that $AP : PB = ${m} : ${q}$. Find the position vector of $P$. ${FORM}`,
          answer: {type: 'point', value: res},
          hint: `$AB$ is split into ${t} equal parts and $AP$ takes ${m} of them. Find $\\overrightarrow{AB}$ first.`,
          solution: [`$\\overrightarrow{AB} = ${col(B[0] - A[0], B[1] - A[1])}$, so $\\overrightarrow{AP} = \\tfrac{${m}}{${t}}\\overrightarrow{AB} = ${col(m * u[0], m * u[1])}$.`,
            `$\\overrightarrow{OP} = \\overrightarrow{OA} + \\overrightarrow{AP} = ${col(`${n(A[0])} + ${par(m * u[0])}`, `${n(A[1])} + ${par(m * u[1])}`)} = ${col(...res)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'A movement as an arrow',
        layout: 'split',
        figure: {view: [-1, 7, -1, 5], axes: true, grid: true, ticks: 1, equal: true},
        beats: [
          {say: 'A drone takes off and flies four metres east, then three metres north. That whole journey can be drawn as one arrow.',
            do: [{title: 'Vectors'}, {draw: [{point: [0, 0], label: '$O$', anchor: 'sw', color: 'white'}, {vector: [[0, 0], [4, 3]], id: 'v', color: 'orange'}]}]},
          {say: 'An arrow like this is a vector. It records a size and a direction, and nothing more.',
            do: [{text: 'A **vector** has size and direction.'}, {highlight: 'v'}]},
          {say: 'We write it as a column. The top number is how far across, the bottom number is how far up.',
            do: [{math: '\\mathbf{v} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}', id: 'col'},
              {draw: [{seg: [[0, 0], [4, 0]], color: 'green', dashed: true, label: '$4$', anchor: 's'}, {seg: [[4, 0], [4, 3]], color: 'pink', dashed: true, label: '$3$', anchor: 'e'}]}]},
          {say: 'Left or down is negative. This second arrow goes two left and one up, so it is minus two, one.',
            do: [{draw: {vector: [[6.8, 1.2], [4.8, 2.2]], id: 'w', color: 'blue', label: '$\\mathbf{w}$', anchor: 'n'}}, {math: '\\mathbf{w} = \\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix}', id: 'colw'}]}
        ]
      },
      {
        chapter: 'From A to B',
        layout: 'split',
        figure: {view: [-1, 8.5, -1.5, 6], axes: true, grid: true, ticks: 1, equal: true},
        beats: [
          {say: 'Now two points: A at one, one, and B at five, four. How do we get from A to B?',
            do: [{title: 'Vector between points'}, {draw: [{point: [1, 1], label: '$A$', anchor: 'sw', color: 'white'}, {point: [5, 4], label: '$B$', anchor: 'ne', color: 'white'}]}]},
          {say: 'Four across and three up. So the vector A B is four, three.',
            do: [{draw: [{vector: [[1, 1], [5, 4]], id: 'ab', color: 'orange'}, {seg: [[1, 1], [5, 1]], color: 'green', dashed: true}, {seg: [[5, 1], [5, 4]], color: 'pink', dashed: true}]},
              {math: '\\overrightarrow{AB} = \\begin{pmatrix} 4 \\\\ 3 \\end{pmatrix}', id: 'abm'}]},
          {say: 'The rule is end minus start. Take A’s coordinates away from B’s.',
            do: [{math: '\\overrightarrow{AB} = B - A = \\begin{pmatrix} 5 - 1 \\\\ 4 - 1 \\end{pmatrix}', id: 'rule'}, {box: 'rule'}]},
          {say: 'Going back from B to A reverses everything. Both signs flip. And a vector can be drawn anywhere: only size and direction count.',
            do: [{draw: {vector: [[8, 3], [4, 0]], id: 'ba', color: 'pink'}}, {math: '\\overrightarrow{BA} = \\begin{pmatrix} -4 \\\\ -3 \\end{pmatrix}', id: 'bam'}]}
        ]
      },
      {
        chapter: 'Adding and scaling',
        layout: 'split',
        figure: {view: [-0.5, 8, -0.5, 7], axes: true, grid: true, ticks: 1, equal: true},
        beats: [
          {say: 'To add vectors, follow one after another. First a: three across, one up.',
            do: [{title: 'Adding vectors'}, {draw: {vector: [[0, 0], [3, 1]], id: 'a', color: 'blue', label: '$\\mathbf{a}$', anchor: 's'}}]},
          {say: 'Then b, starting where a finished: two across, two up.',
            do: [{draw: {vector: [[3, 1], [5, 3]], id: 'b', color: 'green', label: '$\\mathbf{b}$', anchor: 'se'}}]},
          {say: 'The arrow from the very start to the very end is the sum.',
            do: [{draw: {vector: [[0, 0], [5, 3]], id: 's', color: 'orange', label: '$\\mathbf{a}+\\mathbf{b}$', anchor: 'nw'}}, {highlight: 's'}]},
          {say: 'In numbers, add the tops and add the bottoms.',
            do: [{math: '\\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 5 \\\\ 3 \\end{pmatrix}', id: 'sum'}, {box: 'sum'}]},
          {say: 'Multiplying by a number stretches the arrow. Two a is twice as long, pointing the same way, so it is parallel to a.',
            do: [{draw: {vector: [[1, 4.5], [7, 6.5]], id: 'a2', color: 'blue', label: '$2\\mathbf{a}$', anchor: 'n'}}, {math: '2\\mathbf{a} = \\begin{pmatrix} 6 \\\\ 2 \\end{pmatrix}', id: 'two'}]}
        ]
      },
      {
        chapter: 'Magnitude',
        layout: 'split',
        figure: {view: [-1, 6.5, -1, 5], equal: true},
        beats: [
          {say: 'How long is the arrow four, three? The column already gives us a right-angled triangle.',
            do: [{title: 'Magnitude'}, {draw: [{poly: [[0, 0], [4, 0], [4, 3]], color: 'blue', fill: true}, {angle: [[0, 0], [4, 0], [4, 3]], right: true, color: 'white'},
              {label: [2, 0], text: '$4$', anchor: 's'}, {label: [4, 1.5], text: '$3$', anchor: 'e'}, {seg: [[0, 0], [4, 3]], id: 'h', color: 'orange'}]}]},
          {say: 'Across and up are the two shorter sides, so Pythagoras gives the length. Square, add, square root.',
            do: [{math: '|\\mathbf{v}| = \\sqrt{4^2 + 3^2}', id: 'm1'}, {highlight: 'h'}]},
          {say: 'Sixteen plus nine is twenty five, and the root is five. The bars mean magnitude: the length.',
            do: [{math: '= \\sqrt{25} = 5', id: 'm2'}, {box: 'm2'}]},
          {say: 'Your turn. Find the magnitude of five, twelve.',
            do: [{clear: 'board'}, {clear: 'figure'}, {math: '\\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}', id: 'tq'}, {try: 'Find the magnitude of $\\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}$.', seconds: 7}]},
          {say: 'Twenty five plus a hundred and forty four is a hundred and sixty nine. The root is thirteen. Minus signs would vanish when squared.',
            do: [{answer: '$\\sqrt{25 + 144} = \\sqrt{169} = 13$'}]}
        ]
      },
      {
        chapter: 'Exam-style: vector geometry',
        layout: 'split',
        figure: {view: [-1, 8, -1, 5.5], equal: true},
        beats: [
          {say: 'Exam style. O A is a, O B is b, and M is the midpoint of A B. Find O M in terms of a and b.',
            do: [{title: 'Midpoint'}, {draw: [{poly: [[0, 0], [6, 0], [2, 4]], color: 'blue', fill: true}, {vector: [[0, 0], [6, 0]], color: 'white', label: '$\\mathbf{a}$', anchor: 's'},
              {vector: [[0, 0], [2, 4]], color: 'green', label: '$\\mathbf{b}$', anchor: 'w'}]},
              {draw: [{point: [0, 0], label: '$O$', anchor: 'sw', color: 'white'}, {point: [6, 0], label: '$A$', anchor: 'se', color: 'white'}, {point: [2, 4], label: '$B$', anchor: 'n', color: 'white'}, {point: [4, 2], label: '$M$', anchor: 'ne', color: 'yellow'}]}]},
          {say: 'Choose a route: from O to A, then from A to M.',
            do: [{math: '\\overrightarrow{OM} = \\overrightarrow{OA} + \\overrightarrow{AM}', id: 'r1'}]},
          {say: 'First, A B. Go back along a, then forward along b. That is b minus a.',
            do: [{draw: {seg: [[6, 0], [2, 4]], id: 'abs', color: 'orange'}}, {math: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}', id: 'r2'}]},
          {say: 'M is halfway, so A M is half of A B.',
            do: [{math: '\\overrightarrow{AM} = \\tfrac{1}{2}(\\mathbf{b} - \\mathbf{a})', id: 'r3'}]},
          {say: 'Put it together: a plus half of b minus a. That tidies to half a plus half b.',
            do: [{math: '\\overrightarrow{OM} = \\mathbf{a} + \\tfrac{1}{2}(\\mathbf{b} - \\mathbf{a})', id: 'r4'}, {math: '= \\tfrac{1}{2}\\mathbf{a} + \\tfrac{1}{2}\\mathbf{b}', id: 'r5'}, {box: 'r5'}]},
          {say: 'A good check: the midpoint is the average of the two ends.',
            do: [{text: 'The midpoint is the **average** of the ends.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Collinear points',
        layout: 'split',
        figure: {view: [-1, 8, -1, 5], axes: true, grid: true, ticks: 1, equal: true},
        beats: [
          {say: 'Do the points P at one, one, Q at three, two and R at five, three lie on one line?',
            do: [{title: 'Parallel and collinear'}, {draw: [{point: [1, 1], label: '$P$', anchor: 'nw', color: 'white'}, {point: [3, 2], label: '$Q$', anchor: 'nw', color: 'white'}, {point: [5, 3], label: '$R$', anchor: 'nw', color: 'white'}]}]},
          {say: 'Find P Q: two, one. Then P R: four, two.',
            do: [{math: '\\overrightarrow{PQ} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}', id: 'c1'}, {math: '\\overrightarrow{PR} = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}', id: 'c2'}]},
          {say: 'P R is exactly twice P Q, so they are parallel. And both start at P.',
            do: [{math: '\\overrightarrow{PR} = 2\\overrightarrow{PQ}', id: 'c3'}, {draw: [{vector: [[1, 1], [3, 2]], color: 'green'}, {vector: [[1, 1], [5, 3]], color: 'orange'}]}]},
          {say: 'Parallel, with a shared point, means one straight line. So P, Q and R are collinear.',
            do: [{text: 'Parallel **and** a shared point: collinear.', tone: 'good'}, {box: 'c3'}]}
        ]
      },
      {
        chapter: 'A common mistake',
        layout: 'board',
        beats: [
          {say: 'A classic slip. Find the magnitude of three, four plus five, twelve. Many students add the two lengths: five plus thirteen.',
            do: [{title: 'Adding lengths'}, {math: '\\left|\\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} + \\begin{pmatrix} 5 \\\\ 12 \\end{pmatrix}\\right|', id: 'q'}, {math: '= 5 + 13 = 18', id: 'w', note: 'wrong: lengths do not add'}, {strike: 'w'}]},
          {say: 'The arrows point in different directions, so the lengths do not just add. Add the vectors first: eight, sixteen.',
            do: [{math: '= \\left|\\begin{pmatrix} 8 \\\\ 16 \\end{pmatrix}\\right|', id: 'f1'}]},
          {say: 'Then the magnitude: the root of sixty four plus two hundred and fifty six. About seventeen point nine.',
            do: [{math: '= \\sqrt{64 + 256} = \\sqrt{320} \\approx 17.9', id: 'f2'}, {box: 'f2'}]},
          {say: 'Shorter than eighteen, because the direct route cuts the corner.',
            do: [{text: 'The direct route is **shorter** than the two legs added.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. End minus start gives the vector between two points. Add and scale entry by entry.',
            do: [{clear: 'board'}, {title: 'Remember'}, {math: '\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}', id: 'k1'}, {math: 'k\\begin{pmatrix} a \\\\ b \\end{pmatrix} = \\begin{pmatrix} ka \\\\ kb \\end{pmatrix}', id: 'k2'}]},
          {say: 'The magnitude comes from Pythagoras. Multiples are parallel, and parallel plus a shared point means collinear.',
            do: [{math: '|\\mathbf{v}| = \\sqrt{x^2 + y^2}', id: 'k3'}, {math: '\\overrightarrow{PR} = k\\overrightarrow{PQ} \\Rightarrow \\text{collinear}', id: 'k4'}, {box: 'k4'}]},
          {say: 'And in a geometry question, choose a route along known vectors, reversing the sign whenever you travel against an arrow.',
            do: [{text: 'Pick a **route** along known vectors. Going backwards flips the sign.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
