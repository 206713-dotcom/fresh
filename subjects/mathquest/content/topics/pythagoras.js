// Pythagoras' theorem (0580 C6.1/C6.2, 0607 C7.1/C7.2): finding the hypotenuse or a shorter side, the
// converse, and 2D problems (ladders, diagonals, journeys, grid distances, chords). 3D Pythagoras is
// Extended only (E6.6), so it is not used here.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [9, 40, 41]];
const UNITS = ['cm', 'cm', 'm', 'mm'];
const sq = n => tex.num(roundTo(n * n, 6));
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** x rounded as an answer spec asks, with trailing zeros kept (9.20, 14.3, 92). */
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : spec.dp === 0 ? 'the nearest whole number' : `${spec.dp} decimal place${spec.dp === 1 ? '' : 's'}`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : spec.dp === 0 ? 'nearest whole number' : `${spec.dp} d.p.`);
const isSquare = n => Number.isInteger(Math.sqrt(n));

/**
 * Practice-card figure of a right-angled triangle, right angle at the bottom corner. Legs w (across) and h (up)
 * are drawn to scale, at most 6 units across and 4 up (so tall triangles do not make a tall card), neither
 * under 1.6. Side labels are TeX ('' for none); `mirror` puts the right angle on the right; `names` =
 * [right-angle corner, end of the base, top] vertex letters; the label equal to `unknown` is drawn in pink.
 */
function rightTriangle({w, h, across = '', up = '', hyp = '', mirror = false, names = null, unknown = ''}) {
  const k = Math.min(6 / w, 4 / h);
  const W = Math.max(1.6, w * k), H = Math.max(1.6, h * k), s = mirror ? -1 : 1;
  const O = [0, 0], P = [s * W, 0], Q = [0, H];
  const items = [{poly: [O, P, Q], color: 'blue', fill: true}, {angle: [P, O, Q], right: true, color: 'muted'}];
  const lab = (at, text, anchor) => text && items.push({label: at, text, anchor, color: text === unknown ? 'pink' : 'white'});
  lab([s * W / 2, 0], across, 's');
  lab([0, H / 2], up, mirror ? 'e' : 'w');
  lab([s * W / 2, H / 2], hyp, mirror ? 'nw' : 'ne');
  if (names) {
    items.push({point: O, label: `$${names[0]}$`, anchor: mirror ? 'se' : 'sw', color: 'white'},
      {point: P, label: `$${names[1]}$`, anchor: mirror ? 'sw' : 'se', color: 'white'},
      {point: Q, label: `$${names[2]}$`, anchor: 'n', color: 'white'});
  }
  const x0 = Math.min(0, s * W), x1 = Math.max(0, s * W);
  return {view: [x0 - 1.7, x1 + 1.7, -1.1, H + 0.9], equal: true, items};
}

/** A ladder of length L leaning on a wall, foot d from the wall (to scale). */
function ladderFigure(L, d, {ladder, foot, height}) {
  const k = 4.8 / L, D = d * k, H = Math.sqrt(L * L - d * d) * k;
  return {view: [-2.4, Math.max(D + 2.4, 3.6), -0.9, H + 0.9], equal: true, items: [
    {seg: [[0, 0], [0, H + 0.5]], color: 'white'}, {seg: [[-0.6, 0], [D + 1.4, 0]], color: 'white'},
    {seg: [[D, 0], [0, H]], color: 'orange', label: ladder, anchor: 'ne'},
    {angle: [[D, 0], [0, 0], [0, H]], right: true, color: 'muted'},
    ...(foot ? [{label: [D / 2, 0], text: foot, anchor: 's'}] : []),
    ...(height ? [{label: [0, H / 2], text: height, anchor: 'w', color: 'pink'}] : [])
  ]};
}

/** Triangles ABC (right angle at B) and ACD (right angle at C): AB = p up, BC = q across, CD = r. */
function twoTriangles(p, q, r, {ab, bc, cd}) {
  const k = Math.min(5 / q, 4.5 / p), P = p * k, Q = q * k, R = r * k;
  const len = Math.hypot(P, Q), D = [Q + R * P / len, R * Q / len];
  const A = [0, P], B = [0, 0], C = [Q, 0];
  const xs = [0, Q, D[0]], ys = [0, P, D[1]];
  return {view: [-1.6, Math.max(...xs) + 1.3, -1.1, Math.max(...ys) + 0.9], equal: true, items: [
    {poly: [A, B, C], color: 'blue', fill: true}, {poly: [A, C, D], color: 'green', fill: true},
    {seg: [A, D], color: 'pink', dashed: true},
    {angle: [A, B, C], right: true, color: 'muted'}, {angle: [A, C, D], right: true, color: 'muted'},
    {point: A, label: '$A$', anchor: 'n', color: 'white'}, {point: B, label: '$B$', anchor: 'sw', color: 'white'},
    {point: C, label: '$C$', anchor: 'se', color: 'white'}, {point: D, label: '$D$', anchor: 'e', color: 'white'},
    {label: [0, P / 2], text: ab, anchor: 'w'}, {label: [Q / 2, 0], text: bc, anchor: 's'},
    {label: [(Q + D[0]) / 2, D[1] / 2], text: cd, anchor: 'se'}
  ]};
}

export default {
  id: 'pythagoras',
  title: 'Pythagoras’ theorem',
  unit: 'trigonometry',
  tier: 'core',
  requires: ['powers'],
  syllabus: {'0580': ['C6.1', 'C6.2', 'E6.1', 'E6.2'], '0607': ['C7.1', 'C7.2', 'E7.1', 'E7.2']},
  summary: 'Use $a^2 + b^2 = c^2$ to find a missing side of a right-angled triangle, and to test whether a triangle has a right angle.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'In every right-angled triangle, the three sides are linked by one rule. It lets you work out a length you cannot measure directly (how high a ladder reaches, the distance across a field, the diagonal of a screen) from two lengths you can.',
    sections: [
      {
        title: 'The hypotenuse and the theorem',
        body: [
          'The longest side of a right-angled triangle is the **hypotenuse**. It is always opposite the right angle: it is the one side that does not touch the little square.',
          'Pythagoras’ theorem says that the square drawn on the hypotenuse has the same area as the squares on the other two sides added together.',
          'If the two shorter sides are $a$ and $b$ and the hypotenuse is $c$, then $a^2 + b^2 = c^2$. For a triangle with sides $3$, $4$ and $5$: $9 + 16 = 25$.'
        ],
        formula: 'a^2 + b^2 = c^2',
        tip: 'Find the hypotenuse first, every time: it is opposite the right angle, and it is the longest side.'
      },
      {
        title: 'Finding the hypotenuse',
        body: [
          'Square the two shorter sides, **add**, then take the square root.',
          'For shorter sides $6$ and $8$: $c^2 = 36 + 64 = 100$, so $c = \\sqrt{100} = 10$.',
          'Most answers are not whole numbers. If $c^2 = 52$, then $c = \\sqrt{52} = 7.211\\ldots$, and you round as the question asks: $7.2$ to 1 decimal place. Keep the full value on your calculator until the end.'
        ],
        formula: 'c = \\sqrt{a^2 + b^2}',
        tip: 'Sense check: the hypotenuse must be longer than each of the other two sides, but shorter than the two added together.'
      },
      {
        title: 'Finding a shorter side',
        body: [
          'If you know the hypotenuse, rearrange the rule: $a^2 = c^2 - b^2$. Square the two sides you know, **subtract**, then take the square root.',
          'Hypotenuse $13$ and one side $5$: $a^2 = 169 - 25 = 144$, so $a = 12$.'
        ],
        formula: 'a = \\sqrt{c^2 - b^2}',
        tip: 'If you add when you should subtract, your "shorter side" comes out longer than the hypotenuse, which is impossible. That is a quick way to catch the mistake.'
      },
      {
        title: 'Using it in problems',
        body: [
          'Look for the right angle hiding in the situation: a ladder against a wall, the diagonal of a rectangle, a journey north then east, two points on a grid.',
          'Sketch the triangle, mark the right angle and label the hypotenuse. Then decide: finding the hypotenuse means add; finding a shorter side means subtract.',
          'It also works backwards (the **converse**). If the two shorter sides squared add up to the longest side squared, the triangle has a right angle. If they do not, it does not.'
        ],
        tip: 'For two points on a grid, the horizontal and vertical distances are the shorter sides. From $(1, 2)$ to $(4, 6)$ they are $3$ and $4$, so the distance is $5$.'
      }
    ],
    keyFacts: [
      {label: 'Pythagoras’ theorem ($c$ is the hypotenuse)', tex: 'a^2 + b^2 = c^2'},
      {label: 'Finding the hypotenuse', tex: 'c = \\sqrt{a^2 + b^2}'},
      {label: 'Finding a shorter side', tex: 'a = \\sqrt{c^2 - b^2}'},
      {label: 'Converse: a right angle exactly when', tex: 'a^2 + b^2 = c^2 \\text{ for the longest side } c'},
      {label: 'Whole-number right-angled triangles', tex: '3,4,5 \\quad 5,12,13 \\quad 8,15,17 \\quad 7,24,25'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Finding the hypotenuse',
      level: 1,
      question: 'A right-angled triangle has shorter sides of $5$ cm and $12$ cm. Find the length of the hypotenuse.',
      steps: [
        {text: 'Both given sides are the shorter sides, so the unknown is the hypotenuse: we **add** the squares.', tex: 'c^2 = 5^2 + 12^2'},
        {text: 'Square each side first, then add.', tex: 'c^2 = 25 + 144 = 169'},
        {text: 'This is $c^2$, the area of the square on the hypotenuse. Take the square root to get the length.', tex: 'c = \\sqrt{169} = 13'},
        {text: 'Sense check: $13$ is longer than both $5$ and $12$, as the hypotenuse must be.'}
      ],
      answer: '$13$ cm'
    },
    {
      title: 'Finding a shorter side',
      level: 2,
      question: 'A right-angled triangle has hypotenuse $9$ cm and one other side $4$ cm. Find the third side, correct to 1 decimal place.',
      steps: [
        {text: 'The hypotenuse is given, so the missing side is a shorter side: we **subtract**, hypotenuse squared first.', tex: 'a^2 = 9^2 - 4^2'},
        {text: 'Square, then subtract.', tex: 'a^2 = 81 - 16 = 65'},
        {text: 'Take the square root, keeping the full calculator value for now.', tex: 'a = \\sqrt{65} = 8.062\\ldots'},
        {text: 'Round only at the end, then check: $8.1$ is shorter than the hypotenuse, $9$.', tex: 'a \\approx 8.1 \\text{ cm}'}
      ],
      answer: '$8.1$ cm (1 d.p.)'
    },
    {
      title: 'Exam-style: the sliding ladder',
      level: 3,
      question: 'A ladder $6.5$ m long leans against a vertical wall, with its foot on horizontal ground $2.5$ m from the wall. (a) How far up the wall does the ladder reach? (b) The foot of the ladder slides $1.4$ m further away from the wall. How far does the top of the ladder slide down the wall?',
      steps: [
        {text: 'The wall and the ground meet at a right angle, so the ladder is the hypotenuse. We want a shorter side (the height), so subtract.', tex: 'h^2 = 6.5^2 - 2.5^2 = 42.25 - 6.25 = 36'},
        {text: 'Square-root to find the height for part (a).', tex: 'h = \\sqrt{36} = 6 \\text{ m}'},
        {text: 'After sliding, the foot is $2.5 + 1.4 = 3.9$ m from the wall. The ladder is still the hypotenuse.', tex: 'h^2 = 6.5^2 - 3.9^2 = 42.25 - 15.21 = 27.04'},
        {text: 'Find the new height.', tex: 'h = \\sqrt{27.04} = 5.2 \\text{ m}'},
        {text: 'The question asks how far the top slides **down**, so subtract the two heights.', tex: '6 - 5.2 = 0.8 \\text{ m}'}
      ],
      answer: '(a) $6$ m (b) $0.8$ m'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Adding the squares when the hypotenuse is already known: $\\sqrt{13^2 + 5^2} \\approx 13.9$ for the shorter side.',
      right: 'The hypotenuse is given, so subtract: $\\sqrt{13^2 - 5^2} = \\sqrt{144} = 12$.',
      why: 'A shorter side must come out shorter than the hypotenuse. If your answer is longer than the hypotenuse, you added instead of subtracting.'
    },
    {
      wrong: 'Adding the lengths instead of their squares: hypotenuse $= 3 + 4 = 7$.',
      right: 'Square first, then add, then square-root: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$.',
      why: 'The theorem is about the **areas** of the squares on the sides, not the lengths. And $\\sqrt{9 + 16}$ is not $3 + 4$.'
    },
    {
      wrong: 'Stopping at $c^2$: giving the hypotenuse of a $3, 4$ triangle as $25$.',
      right: '$c^2 = 25$, so $c = \\sqrt{25} = 5$.',
      why: '$25$ is the area of the square on the hypotenuse. The length is its square root.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the length $x$.',
      figure: rightTriangle({w: 8, h: 6, across: '$8$ cm', up: '$6$ cm', hyp: '$x$', unknown: '$x$'}),
      answer: {type: 'number', value: 10, unit: 'cm'},
      hint: '$x$ is opposite the right angle, so it is the hypotenuse. Square the other two sides and add.',
      solution: ['$x^2 = 6^2 + 8^2 = 36 + 64 = 100$', '$x = \\sqrt{100} = 10$ cm']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Triangle $PQR$ has a right angle at $Q$. Which side is the hypotenuse?',
      figure: {view: [-0.9, 6.8, -0.8, 3.9], equal: true, items: [
        {poly: [[0, 0], [4, 3], [5.8, 0.6]], color: 'blue', fill: true}, {angle: [[0, 0], [4, 3], [5.8, 0.6]], right: true, color: 'muted'},
        {point: [0, 0], label: '$P$', anchor: 'w', color: 'white'}, {point: [4, 3], label: '$Q$', anchor: 'n', color: 'white'},
        {point: [5.8, 0.6], label: '$R$', anchor: 'e', color: 'white'}]},
      answer: {type: 'mcq', choices: ['$PR$', '$PQ$', '$QR$'], correct: 0,
        why: {1: '$PQ$ touches the right angle at $Q$. The hypotenuse is the side opposite the right angle.',
          2: '$QR$ touches the right angle at $Q$. The hypotenuse is the side opposite the right angle.'}},
      hint: 'Find the right angle. The hypotenuse is the side that does not touch it.',
      solution: ['The right angle is at $Q$.', 'The side opposite $Q$, which does not touch it, is $PR$. It is also the longest side.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A right-angled triangle has shorter sides of $5$ cm and $12$ cm. Find the length of the hypotenuse.',
      answer: {type: 'number', value: 13, unit: 'cm'},
      hint: 'You know both shorter sides, so you are finding the longest side: square, add, then square-root.',
      solution: ['$c^2 = 5^2 + 12^2 = 25 + 144 = 169$', '$c = \\sqrt{169} = 13$ cm']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the length $y$.',
      figure: rightTriangle({w: 8, h: 6, across: '$y$', up: '$6$ cm', hyp: '$10$ cm', mirror: true, unknown: '$y$'}),
      answer: {type: 'number', value: 8, unit: 'cm'},
      hint: 'This time the hypotenuse is given, so $y$ is a shorter side. Do you add or subtract?',
      solution: ['$y^2 = 10^2 - 6^2 = 100 - 36 = 64$', '$y = \\sqrt{64} = 8$ cm']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A right-angled triangle has shorter sides of $3$ cm and $4$ cm. How long is the hypotenuse?',
      answer: {type: 'mcq', choices: ['$5$ cm', '$7$ cm', '$25$ cm', '$\\sqrt{7}$ cm'], correct: 0,
        why: {1: 'You added the lengths. Square them first: $3^2 + 4^2 = 25$.',
          2: '$25$ is $c^2$, the area of the square on the hypotenuse. Take its square root.',
          3: 'Square the sides before adding: $\\sqrt{3^2 + 4^2}$, not $\\sqrt{3 + 4}$.'}},
      hint: 'Square, add, square-root: in that order.',
      solution: ['$c^2 = 3^2 + 4^2 = 9 + 16 = 25$', '$c = \\sqrt{25} = 5$ cm']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'Find $x$. Give your answer correct to 1 decimal place.',
      figure: rightTriangle({w: 7, h: 4, across: '$7$ cm', up: '$4$ cm', hyp: '$x$', unknown: '$x$'}),
      answer: {type: 'number', value: Math.sqrt(65), dp: 1, unit: 'cm'},
      hint: '$x$ is the hypotenuse. Keep the full calculator value until you round at the very end.',
      solution: ['$x^2 = 7^2 + 4^2 = 49 + 16 = 65$', '$x = \\sqrt{65} = 8.062\\ldots$', '$x = 8.1$ cm (1 d.p.)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'A right-angled triangle has hypotenuse $11$ cm and another side of $6$ cm. Find the third side, correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(85), sf: 3, unit: 'cm'},
      hint: 'The hypotenuse is known, so the third side is shorter than it: subtract the squares.',
      solution: ['$a^2 = 11^2 - 6^2 = 121 - 36 = 85$', '$a = \\sqrt{85} = 9.219\\ldots$', '$a = 9.22$ cm (3 s.f.)']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'A television screen is a rectangle $80$ cm wide and $45$ cm high. Screens are sold by the length of their diagonal. Find the diagonal of this screen, to the nearest centimetre.',
      figure: {view: [-1.2, 9.4, -1.1, 5.4], equal: true, items: [
        {rect: [[0, 0], 8, 4.5], color: 'blue', fill: true}, {seg: [[0, 0], [8, 4.5]], color: 'orange'},
        {angle: [[8, 4.5], [8, 0], [0, 0]], right: true, color: 'muted'},
        {label: [4, 0], text: '$80$ cm', anchor: 's'}, {label: [8, 2.25], text: '$45$ cm', anchor: 'e'}]},
      answer: {type: 'number', value: Math.sqrt(8425), dp: 0, unit: 'cm'},
      hint: 'The diagonal cuts the rectangle into two right-angled triangles. Which side of those triangles is the diagonal?',
      solution: ['The diagonal is the hypotenuse of a right-angled triangle with sides $80$ and $45$.', '$d^2 = 80^2 + 45^2 = 6400 + 2025 = 8425$', '$d = \\sqrt{8425} = 91.78\\ldots$, so $92$ cm to the nearest centimetre.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Is a triangle with sides $5$ cm, $12$ cm and $14$ cm right-angled?',
      answer: {type: 'mcq', choices: ['No: $5^2 + 12^2 = 169$, but $14^2 = 196$.', 'Yes: $5 + 12$ is more than $14$.', 'No: $5 + 12$ does not equal $14$.'], correct: 0,
        why: {1: 'That only shows the triangle can be drawn. For a right angle, the squares of the two shorter sides must add up to the square of the longest side.',
          2: 'Compare the squares, not the lengths: even the right-angled $3, 4, 5$ triangle has $3 + 4 \\ne 5$.'}},
      hint: 'Use the theorem backwards: square the two shorter sides, add, and compare with the square of the longest side.',
      solution: ['$5^2 + 12^2 = 25 + 144 = 169$', '$14^2 = 196$', '$169 \\ne 196$, so the triangle is **not** right-angled.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find the distance between the points $A(1, 2)$ and $B(7, 10)$.',
      figure: {view: [-1, 9, -1, 11.5], axes: true, grid: true, ticks: 2, axisLabels: ['x', 'y'], items: [
        {seg: [[1, 2], [7, 10]], color: 'orange'}, {seg: [[1, 2], [7, 2]], color: 'muted', dashed: true}, {seg: [[7, 2], [7, 10]], color: 'muted', dashed: true},
        {point: [1, 2], label: '$A$', anchor: 'nw'}, {point: [7, 10], label: '$B$', anchor: 'nw'}]},
      answer: {type: 'number', value: 10},
      hint: 'Make a right-angled triangle. How far across, and how far up, is it from $A$ to $B$?',
      solution: ['Across: $7 - 1 = 6$. Up: $10 - 2 = 8$.', '$AB^2 = 6^2 + 8^2 = 36 + 64 = 100$', '$AB = \\sqrt{100} = 10$ units']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'An isosceles triangle has two sides of $10$ cm and a base of $12$ cm. Find its area.',
      figure: {view: [-1.4, 7.4, -1, 5.1], equal: true, items: [
        {poly: [[0, 0], [6, 0], [3, 4]], color: 'blue', fill: true}, {seg: [[3, 0], [3, 4]], color: 'pink', dashed: true, label: '$h$', anchor: 'e', labelAt: 0.4},
        {angle: [[6, 0], [3, 0], [3, 4]], right: true, color: 'muted'},
        {label: [1.5, 2], text: '$10$ cm', anchor: 'nw'}, {label: [4.5, 2], text: '$10$ cm', anchor: 'ne'}, {label: [3, -0.05], text: '$12$ cm', anchor: 's'}]},
      answer: {type: 'number', value: 48, unit: 'cm²'},
      hint: 'The height cuts the triangle into two right-angled triangles, and cuts the base in half. Find the height first.',
      solution: ['The height cuts the base into two halves of $6$ cm.', '$h^2 = 10^2 - 6^2 = 100 - 36 = 64$, so $h = 8$ cm.', 'Area $= \\frac{1}{2} \\times 12 \\times 8 = 48$ cm²']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'A ladder $5$ m long leans against a vertical wall. Its foot is on horizontal ground, $1.4$ m from the wall. How far up the wall does the ladder reach?',
      figure: ladderFigure(5, 1.4, {ladder: '$5$ m', foot: '$1.4$ m', height: '$h$'}),
      answer: {type: 'number', value: 4.8, unit: 'm'},
      hint: 'The wall and the ground make a right angle. Which length is the hypotenuse?',
      solution: ['The ladder is the hypotenuse, so subtract.', '$h^2 = 5^2 - 1.4^2 = 25 - 1.96 = 23.04$', '$h = \\sqrt{23.04} = 4.8$ m']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A ship sails $12$ km due north, then $7$ km due east, then a further $5$ km due north. How far is it from its starting point? Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.sqrt(338), sf: 3, unit: 'km'},
      hint: 'Work out the total distance north first. Then the whole journey makes one right-angled triangle.',
      solution: ['North: $12 + 5 = 17$ km. East: $7$ km.', '$d^2 = 17^2 + 7^2 = 289 + 49 = 338$', '$d = \\sqrt{338} = 18.38\\ldots$, so $18.4$ km (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'Angle $ABC = 90^\\circ$ and angle $ACD = 90^\\circ$. $AB = 6$ cm, $BC = 8$ cm and $CD = 5$ cm. Find $AD$, correct to 1 decimal place.',
      figure: twoTriangles(6, 8, 5, {ab: '$6$', bc: '$8$', cd: '$5$'}),
      answer: {type: 'number', value: Math.sqrt(125), dp: 1, unit: 'cm'},
      hint: 'You need $AC$ before you can use triangle $ACD$. Find it from triangle $ABC$.',
      solution: ['$AC^2 = 6^2 + 8^2 = 100$, so $AC = 10$ cm.', 'In triangle $ACD$, $AD$ is the hypotenuse: $AD^2 = 10^2 + 5^2 = 125$.', '$AD = \\sqrt{125} = 11.18\\ldots = 11.2$ cm (1 d.p.)']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A circle has centre $O$ and radius $13$ cm. A chord $AB$ is $24$ cm long, and $M$ is its midpoint. Find the distance $OM$ from the centre to the chord.',
      figure: {view: [-15.5, 15.5, -15, 15], equal: true, items: [
        {circle: [[0, 0], 13], color: 'muted'}, {seg: [[-12, -5], [12, -5]], color: 'blue'},
        {seg: [[0, 0], [12, -5]], color: 'orange', label: '$13$', anchor: 'ne'}, {seg: [[0, 0], [0, -5]], color: 'pink', dashed: true},
        {angle: [[12, -5], [0, -5], [0, 0]], right: true, color: 'muted'},
        {point: [0, 0], label: '$O$', anchor: 'n', color: 'white'}, {point: [-12, -5], label: '$A$', anchor: 'w', color: 'white'},
        {point: [12, -5], label: '$B$', anchor: 'e', color: 'white'}, {point: [0, -5], label: '$M$', anchor: 's', color: 'white'}]},
      answer: {type: 'number', value: 5, unit: 'cm'},
      hint: 'The line from the centre to the midpoint of a chord meets the chord at a right angle. Which side of triangle $OMB$ is the radius?',
      solution: ['$M$ is the midpoint, so $MB = 12$ cm, and angle $OMB = 90^\\circ$.', '$OB$ is a radius, so $OB = 13$ cm: the hypotenuse.', '$OM^2 = 13^2 - 12^2 = 169 - 144 = 25$', '$OM = 5$ cm']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Hypotenuse from a Pythagorean triple (whole-number answer, no calculator)
      id: 'g-hyp-triple', level: 1,
      make(r) {
        const [a0, b0, c0] = r.pick(TRIPLES.slice(0, 4));
        const k = c0 > 20 ? 1 : r.int(1, c0 > 10 ? 2 : 4);
        const [a, b, c] = r.shuffle([a0 * k, b0 * k]).concat(c0 * k);
        const u = r.pick(UNITS);
        return {
          level: 1, calc: false,
          prompt: `In this right-angled triangle, two sides are $${a}$ ${u} and $${b}$ ${u}. Find the length $x$.`,
          figure: rightTriangle({w: a, h: b, across: `$${a}$ ${u}`, up: `$${b}$ ${u}`, hyp: '$x$', mirror: r.chance(0.4), unknown: '$x$'}),
          answer: {type: 'number', value: c, unit: u},
          hint: '$x$ is opposite the right angle, so it is the hypotenuse. Square the other two sides and add.',
          solution: [`$x^2 = ${a}^2 + ${b}^2 = ${sq(a)} + ${sq(b)} = ${sq(c)}$`, `$x = \\sqrt{${sq(c)}} = ${c}$ ${u}`]
        };
      }
    },
    {
      // Shorter side from a triple
      id: 'g-leg-triple', level: 1,
      make(r) {
        const [a0, b0, c0] = r.pick(TRIPLES.slice(0, 4));
        const k = c0 > 20 ? 1 : r.int(1, c0 > 10 ? 2 : 4);
        const [known, want] = r.shuffle([a0 * k, b0 * k]), c = c0 * k;
        const u = r.pick(UNITS), across = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: `In this right-angled triangle, two sides are $${c}$ ${u} and $${known}$ ${u}. Find the length $y$.`,
          figure: rightTriangle({w: across ? want : known, h: across ? known : want, across: across ? '$y$' : `$${known}$ ${u}`, up: across ? `$${known}$ ${u}` : '$y$',
            hyp: `$${c}$ ${u}`, mirror: r.chance(0.5), unknown: '$y$'}),
          answer: {type: 'number', value: want, unit: u},
          hint: 'The hypotenuse is given, so $y$ is a shorter side. Do you add the squares or subtract them?',
          solution: [`$y^2 = ${c}^2 - ${known}^2 = ${sq(c)} - ${sq(known)} = ${sq(want)}$`, `$y = \\sqrt{${sq(want)}} = ${want}$ ${u}`]
        };
      }
    },
    {
      // Hypotenuse that needs rounding
      id: 'g-hyp-round', level: 2,
      make(r) {
        const a = r.int(2, 15);
        let b = r.int(2, 15);
        while (isSquare(a * a + b * b)) b++;
        const u = r.pick(UNITS), c2 = a * a + b * b, c = Math.sqrt(c2);
        const spec = r.chance(0.5) ? {dp: 1} : {sf: 3};
        const words = r.chance(0.5);
        return {
          level: 2, calc: true,
          prompt: words ? `A right-angled triangle has shorter sides of $${a}$ ${u} and $${b}$ ${u}. Find the length of the hypotenuse, correct to ${howRound(spec)}.`
            : `In this right-angled triangle, two sides are $${a}$ ${u} and $${b}$ ${u}. Find $x$, correct to ${howRound(spec)}.`,
          ...(words ? {} : {figure: rightTriangle({w: a, h: b, across: `$${a}$ ${u}`, up: `$${b}$ ${u}`, hyp: '$x$', mirror: r.chance(0.4), unknown: '$x$'})}),
          answer: {type: 'number', value: c, ...spec, unit: u},
          hint: 'You are finding the hypotenuse, so add the squares. Keep the full calculator value until you round at the end.',
          solution: [`$${words ? 'c' : 'x'}^2 = ${a}^2 + ${b}^2 = ${sq(a)} + ${sq(b)} = ${c2}$`, `$${words ? 'c' : 'x'} = \\sqrt{${c2}} = ${calc(c)}$`,
            `$${words ? 'c' : 'x'} = ${shown(c, spec)}$ ${u} (${shortRound(spec)})`]
        };
      }
    },
    {
      // Shorter side that needs rounding
      id: 'g-leg-round', level: 2,
      make(r) {
        const c = r.int(6, 20);
        let a = r.int(2, c - 2);
        while (isSquare(c * c - a * a)) a = a > 2 ? a - 1 : c - 2;
        const u = r.pick(UNITS), b2 = c * c - a * a, b = Math.sqrt(b2);
        const spec = r.chance(0.5) ? {dp: 1} : {sf: 3};
        return {
          level: 2, calc: true,
          prompt: `A right-angled triangle has hypotenuse $${c}$ ${u} and one other side $${a}$ ${u}. Find the length of the third side, correct to ${howRound(spec)}.`,
          answer: {type: 'number', value: b, ...spec, unit: u},
          hint: 'The hypotenuse is given, so the third side must be shorter than it. Subtract the squares.',
          solution: [`$b^2 = ${c}^2 - ${a}^2 = ${sq(c)} - ${sq(a)} = ${b2}$`, `$b = \\sqrt{${b2}} = ${calc(b)}$`, `$b = ${shown(b, spec)}$ ${u} (${shortRound(spec)})`]
        };
      }
    },
    {
      // Distance between two grid points
      id: 'g-grid', level: 2,
      make(r) {
        // Both points inside x −5…6, y −4…7, at least 2 apart each way, so the grid stays readable.
        const x1 = r.int(-5, 6), y1 = r.int(-4, 7);
        let x2 = r.int(-5, 6), y2 = r.int(-4, 7);
        if (Math.abs(x2 - x1) < 2) x2 = x1 <= 0 ? x1 + r.int(2, 6) : x1 - r.int(2, 6);
        if (Math.abs(y2 - y1) < 2) y2 = y1 <= 1 ? y1 + r.int(2, 6) : y1 - r.int(2, 6);
        const dx = x2 - x1, dy = y2 - y1, d2 = dx * dx + dy * dy, d = Math.sqrt(d2);
        const exact = isSquare(d2);
        const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
        const lo = [Math.min(x1, x2), Math.min(y1, y2)], hi = [Math.max(x1, x2), Math.max(y1, y2)];
        return {
          level: 2, calc: !exact,
          prompt: `Find the distance between $A${pt(x1, y1)}$ and $B${pt(x2, y2)}$.${exact ? '' : ' Give your answer correct to 1 decimal place.'}`,
          figure: {view: [Math.min(lo[0], 0) - 1, Math.max(hi[0], 0) + 1, Math.min(lo[1], 0) - 1, Math.max(hi[1], 0) + 1.5], axes: true, grid: true,
            ticks: hi[1] - Math.min(lo[1], 0) > 8 ? [1, 2] : 1, axisLabels: ['x', 'y'], items: [
            {seg: [[x1, y1], [x2, y2]], color: 'orange'}, {seg: [[x1, y1], [x2, y1]], color: 'muted', dashed: true}, {seg: [[x2, y1], [x2, y2]], color: 'muted', dashed: true},
            {point: [x1, y1], label: '$A$'}, {point: [x2, y2], label: '$B$'}]},
          answer: exact ? {type: 'number', value: d} : {type: 'number', value: d, dp: 1},
          hint: 'Make a right-angled triangle: how far across and how far up (or down) is it from $A$ to $B$?',
          solution: [`Across: $${tex.num(x2)} - ${x1 < 0 ? `(${x1})` : x1} = ${tex.num(dx)}$, so $${Math.abs(dx)}$ units. Up or down: $${tex.num(y2)} - ${y1 < 0 ? `(${y1})` : y1} = ${tex.num(dy)}$, so $${Math.abs(dy)}$ units.`,
            `$AB^2 = ${Math.abs(dx)}^2 + ${Math.abs(dy)}^2 = ${dx * dx} + ${dy * dy} = ${d2}$`,
            exact ? `$AB = \\sqrt{${d2}} = ${d}$` : `$AB = \\sqrt{${d2}} = ${calc(d)} = ${shown(d, {dp: 1})}$ (1 d.p.)`]
        };
      }
    },
    {
      // Problems in context: ladder (shorter side), field diagonal (difference), ship (hypotenuse after adding legs)
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['ladder', 'field', 'ship']);
        if (kind === 'ladder') {
          const L = r.pick([4, 5, 6, 6.5, 7, 8]);
          let d = r.float(0.8, L / 3, 1);
          while (Number.isInteger(roundTo(Math.sqrt(L * L - d * d) * 100, 6))) d = roundTo(d + 0.1, 1);
          const h2 = roundTo(L * L - d * d, 6), h = Math.sqrt(h2);
          return {
            level: 3, calc: true,
            prompt: `A ladder $${tex.num(L)}$ m long leans against a vertical wall. Its foot is on horizontal ground, $${tex.num(d)}$ m from the wall. How far up the wall does the ladder reach? Give your answer correct to 3 significant figures.`,
            figure: ladderFigure(L, d, {ladder: `$${tex.num(L)}$ m`, foot: `$${tex.num(d)}$ m`, height: '$h$'}),
            answer: {type: 'number', value: h, sf: 3, unit: 'm'},
            hint: 'The wall and the ground meet at a right angle. Which length is the hypotenuse, and are you adding or subtracting?',
            solution: ['The ladder is the hypotenuse, so subtract.', `$h^2 = ${tex.num(L)}^2 - ${tex.num(d)}^2 = ${sq(L)} - ${sq(d)} = ${tex.num(h2)}$`,
              `$h = \\sqrt{${tex.num(h2)}} = ${calc(h)} = ${shown(h, {sf: 3})}$ m (3 s.f.)`]
          };
        }
        if (kind === 'field') {
          const w = r.int(5, 12) * 10;
          let h = r.int(3, w / 10 - 1) * 10;
          while (isSquare(w * w + h * h)) h += 10;
          const dg = Math.sqrt(w * w + h * h), save = w + h - dg;
          return {
            level: 3, calc: true,
            prompt: `A rectangular field is $${w}$ m long and $${h}$ m wide. Sam walks from one corner to the opposite corner along two edges. Ali walks straight across the diagonal. How much shorter is Ali’s walk? Give your answer correct to 1 decimal place.`,
            answer: {type: 'number', value: save, dp: 1, unit: 'm'},
            hint: 'Sam walks the length plus the width. Ali’s diagonal is the hypotenuse of a right-angled triangle.',
            solution: [`Sam: $${w} + ${h} = ${w + h}$ m.`, `Ali: $d^2 = ${w}^2 + ${h}^2 = ${tex.num(w * w)} + ${tex.num(h * h)} = ${tex.num(w * w + h * h)}$, so $d = ${calc(dg)}$ m.`,
              `Difference: $${w + h} - ${calc(dg)} = ${calc(save)}$, so $${shown(save, {dp: 1})}$ m (1 d.p.)`]
          };
        }
        const n1 = r.int(3, 12), e = r.int(4, 12);
        let n2 = r.int(2, 9);
        while (isSquare((n1 + n2) ** 2 + e * e)) n2++;
        const N = n1 + n2, d2 = N * N + e * e, d = Math.sqrt(d2);
        return {
          level: 3, calc: true,
          prompt: `A ship sails $${n1}$ km due north, then $${e}$ km due east, then a further $${n2}$ km due north. How far is it from its starting point? Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: d, sf: 3, unit: 'km'},
          hint: 'Find the total distance north first. Then the start, the turn and the finish make one right-angled triangle.',
          solution: [`North: $${n1} + ${n2} = ${N}$ km. East: $${e}$ km.`, `$d^2 = ${N}^2 + ${e}^2 = ${sq(N)} + ${sq(e)} = ${d2}$`, `$d = \\sqrt{${d2}} = ${calc(d)} = ${shown(d, {sf: 3})}$ km (3 s.f.)`]
        };
      }
    },
    {
      // Two triangles sharing a side: AC from ABC, then AD from ACD
      id: 'g-two-step', level: 3,
      make(r) {
        const [a0, b0, c0] = r.pick(TRIPLES.slice(0, 3));
        const k = r.int(1, c0 > 10 ? 1 : 2);
        const [p, q] = r.shuffle([a0 * k, b0 * k]), ac = c0 * k;
        const cd = r.int(3, 12);
        const ad2 = ac * ac + cd * cd, ad = Math.sqrt(ad2), exact = isSquare(ad2);
        return {
          level: 3, calc: true,
          prompt: `Angle $ABC = 90^\\circ$ and angle $ACD = 90^\\circ$. $AB = ${p}$ cm, $BC = ${q}$ cm and $CD = ${cd}$ cm. Find $AD$${exact ? '' : ', correct to 1 decimal place'}.`,
          figure: twoTriangles(p, q, cd, {ab: `$${p}$`, bc: `$${q}$`, cd: `$${cd}$`}),
          answer: exact ? {type: 'number', value: ad, unit: 'cm'} : {type: 'number', value: ad, dp: 1, unit: 'cm'},
          hint: 'You need $AC$ before you can use triangle $ACD$. Find it from triangle $ABC$ first.',
          solution: [`$AC^2 = ${p}^2 + ${q}^2 = ${sq(p)} + ${sq(q)} = ${sq(ac)}$, so $AC = ${ac}$ cm.`,
            `In triangle $ACD$, $AD$ is the hypotenuse: $AD^2 = ${ac}^2 + ${cd}^2 = ${sq(ac)} + ${sq(cd)} = ${ad2}$.`,
            exact ? `$AD = \\sqrt{${ad2}} = ${ad}$ cm` : `$AD = \\sqrt{${ad2}} = ${calc(ad)} = ${shown(ad, {dp: 1})}$ cm (1 d.p.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: the hypotenuse and the ladder orange; a² pink, b² green, c² yellow; triangles blue.
  // Proof scene: four 3-4-5 triangles in a 7 × 7 square. T4 moves by (4, −3), T1 by (0, 4), T3 by (−3, 0),
  // leaving squares of side 4 (bottom left) and 3 (top right). Moves are ordered so no two triangles overlap.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1.6, 6, -0.8, 7.4], equal: true},
        beats: [
          {say: 'A thirteen metre ladder leans against a wall, with its foot five metres from the wall. How high up the wall does it reach?',
            do: [{title: 'Pythagoras’ theorem'}, {text: 'A $13$ m ladder stands $5$ m from a wall. How high up the wall does it reach?'},
              {draw: [{seg: [[0, 0], [0, 7]], color: 'white'}, {seg: [[-0.8, 0], [5.4, 0]], color: 'white'}]},
              {draw: [{seg: [[2.5, 0], [0, 6]], id: 'ladder', color: 'orange', label: '$13$ m', anchor: 'ne'}, {label: [1.25, 0], text: '$5$ m', anchor: 's'},
                {label: [0, 3], text: '$?$', anchor: 'w', color: 'pink'}]}]},
          {say: 'You could not easily measure it. But the wall and the ground meet at a right angle, so the ladder, wall and ground make a right-angled triangle.',
            do: [{draw: {angle: [[2.5, 0], [0, 0], [0, 6]], id: 'ra', right: true, color: 'yellow'}}, {highlight: 'ra'}]},
          {say: 'In every right-angled triangle, the three sides are linked by one rule. By the end of this video, you will answer this in one line.',
            do: [{text: 'One rule links the three sides of **every** right-angled triangle.', tone: 'accent'}, {highlight: 'ladder'}]}
        ]
      },
      {
        chapter: 'Squares on the sides',
        layout: 'split',
        figure: {view: [-3.8, 7.6, -4.6, 7.6], equal: true},
        beats: [
          {say: 'Here is a right-angled triangle with sides three, four and five.',
            do: [{title: 'Squares on the sides'},
              {draw: [{poly: [[0, 0], [4, 0], [0, 3]], color: 'blue', fill: true}, {angle: [[4, 0], [0, 0], [0, 3]], right: true, color: 'white'},
                {label: [0, 1.5], text: '$3$', anchor: 'e'}, {label: [2, 0], text: '$4$', anchor: 'n'}, {label: [2, 1.5], text: '$5$', anchor: 'ne'}]}]},
          {say: 'The longest side, opposite the right angle, is called the hypotenuse.',
            do: [{draw: {seg: [[4, 0], [0, 3]], id: 'hyp', color: 'orange'}}, {highlight: 'hyp'},
              {text: 'The **hypotenuse** is opposite the right angle. It is the longest side.'}]},
          {say: 'Now build a square on each side. The square on the side of three has area three times three, which is nine.',
            do: [{draw: {poly: [[0, 0], [0, 3], [-3, 3], [-3, 0]], color: 'pink', fill: true, label: '$9$'}}, {math: '\\cpink{3^2 = 9}', id: 'a2'}]},
          {say: 'The square on the side of four has area sixteen.',
            do: [{draw: {poly: [[0, 0], [4, 0], [4, -4], [0, -4]], color: 'green', fill: true, label: '$16$'}}, {math: '\\cgreen{4^2 = 16}', id: 'b2'}]},
          {say: 'And the square on the hypotenuse has area twenty five.',
            do: [{draw: {poly: [[4, 0], [7, 4], [3, 7], [0, 3]], color: 'yellow', fill: true, label: '$25$'}}, {math: '\\cyellow{5^2 = 25}', id: 'c2'}]},
          {say: 'Look: nine plus sixteen is twenty five. The two smaller squares add up exactly to the biggest one.',
            do: [{math: '\\cpink{9} + \\cgreen{16} = \\cyellow{25}', id: 'sum'}, {box: 'sum'}]},
          {say: 'That is Pythagoras’ theorem. Call the shorter sides a and b, and the hypotenuse c. Then a squared plus b squared equals c squared.',
            do: [{math: '\\cpink{a^2} + \\cgreen{b^2} = \\cyellow{c^2}', id: 'thm'}, {box: 'thm'}]}
        ]
      },
      {
        chapter: 'Why it works',
        layout: 'split',
        figure: {view: [-0.6, 8.1, -0.9, 7.6], equal: true},
        beats: [
          {say: 'Why is it always true? Take four copies of the triangle, and fit them into a big square whose sides are a plus b.',
            do: [{title: 'Why it works'},
              {draw: [{rect: [[0, 0], 7, 7], color: 'white'}, {label: [2, 0], text: '$b$', anchor: 's'}, {label: [5.5, 0], text: '$a$', anchor: 's'},
                {label: [7, 2], text: '$b$', anchor: 'e'}, {label: [7, 5.5], text: '$a$', anchor: 'e'}]},
              {draw: [{poly: [[0, 0], [4, 0], [0, 3]], id: 't1', color: 'blue', fill: true}, {poly: [[4, 0], [7, 0], [7, 4]], id: 't2', color: 'blue', fill: true},
                {poly: [[7, 4], [7, 7], [3, 7]], id: 't3', color: 'blue', fill: true}, {poly: [[3, 7], [0, 7], [0, 3]], id: 't4', color: 'blue', fill: true}]}]},
          {say: 'The gap in the middle is a square on the hypotenuse, so its area is c squared.',
            do: [{draw: {poly: [[4, 0], [7, 4], [3, 7], [0, 3]], id: 'cs', color: 'yellow', fill: true, label: '$c^2$'}},
              {math: '\\text{big square} = 4\\text{ triangles} + \\cyellow{c^2}', id: 'one'}]},
          {say: 'Now slide three of the triangles to new places, inside the same big square.',
            do: [{fade: 'cs'}, {animate: {id: 't4', to: {poly: [[7, 4], [4, 4], [4, 0]]}, dur: 1.4}, at: 0.3},
              {animate: {id: 't1', to: {poly: [[0, 4], [4, 4], [0, 7]]}, dur: 1.4}, at: 1.9},
              {animate: {id: 't3', to: {poly: [[4, 4], [4, 7], [0, 7]]}, dur: 1.4}, at: 3.5}]},
          {say: 'The gaps are now two squares: one is a squared, and the other is b squared.',
            do: [{draw: [{poly: [[4, 4], [7, 4], [7, 7], [4, 7]], color: 'pink', fill: true, label: '$a^2$'}, {poly: [[0, 0], [4, 0], [4, 4], [0, 4]], color: 'green', fill: true, label: '$b^2$'}]},
              {math: '\\text{big square} = 4\\text{ triangles} + \\cpink{a^2} + \\cgreen{b^2}', id: 'two'}]},
          {say: 'Same big square, same four triangles. So the gaps must have the same area: a squared plus b squared equals c squared.',
            do: [{math: '\\cpink{a^2} + \\cgreen{b^2} = \\cyellow{c^2}', id: 'thm'}, {box: 'thm'}]}
        ]
      },
      {
        chapter: 'Finding the hypotenuse',
        layout: 'split',
        figure: {view: [-1.6, 7.4, -1.1, 5], equal: true},
        beats: [
          {say: 'Let’s use it. This triangle has shorter sides of six and nine centimetres. Find x.',
            do: [{title: 'Finding the hypotenuse'},
              {draw: [{poly: [[0, 0], [5.85, 0], [0, 3.9]], color: 'blue', fill: true}, {angle: [[5.85, 0], [0, 0], [0, 3.9]], right: true, color: 'white'},
                {label: [2.925, 0], text: '$9$ cm', anchor: 's'}, {label: [0, 1.95], text: '$6$ cm', anchor: 'w'}]},
              {draw: {seg: [[5.85, 0], [0, 3.9]], id: 'hyp', color: 'orange', label: '$x$', anchor: 'ne'}}]},
          {say: 'Step one: spot the hypotenuse. x is opposite the right angle, so x is the hypotenuse, and we add.',
            do: [{highlight: 'hyp'}, {text: '$x$ is opposite the right angle: it is the hypotenuse.'}]},
          {say: 'Step two: square the shorter sides and add. Thirty six plus eighty one is one hundred and seventeen.',
            do: [{math: 'x^2 = 6^2 + 9^2', id: 's1'}, {math: '= 36 + 81 = 117', id: 's2'}]},
          {say: 'Step three: square root. The square root of one hundred and seventeen is ten point eight one six, and so on.',
            do: [{math: 'x = \\sqrt{117} = 10.816\\ldots', id: 's3'}]},
          {say: 'Round only at the very end: ten point eight centimetres, to one decimal place.',
            do: [{math: 'x \\approx 10.8 \\text{ cm}', id: 'ans', note: '1 d.p.'}, {box: 'ans'}]},
          {say: 'Sense check: the hypotenuse is the longest side, and ten point eight is longer than nine. It works.',
            do: [{text: 'Check: $10.8 > 9$, so it is the longest side.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Finding a shorter side',
        layout: 'split',
        figure: {view: [-1.6, 6, -0.8, 7.4], equal: true},
        beats: [
          {say: 'Back to the ladder. This time the hypotenuse is known: it is the ladder itself, thirteen metres long.',
            do: [{title: 'Finding a shorter side'},
              {draw: [{seg: [[0, 0], [0, 7]], color: 'white'}, {seg: [[-0.8, 0], [5.4, 0]], color: 'white'}, {angle: [[2.5, 0], [0, 0], [0, 6]], right: true, color: 'white'},
                {label: [1.25, 0], text: '$5$ m', anchor: 's'}, {label: [0, 3], text: '$h$', anchor: 'w', id: 'h', color: 'pink'}]},
              {draw: {seg: [[2.5, 0], [0, 6]], id: 'ladder', color: 'orange', label: '$13$ m', anchor: 'ne'}}, {highlight: 'ladder'}]},
          {say: 'The height is a shorter side, so we subtract: h squared is thirteen squared minus five squared.',
            do: [{math: 'h^2 = 13^2 - 5^2', id: 's1'}]},
          {say: 'One hundred and sixty nine minus twenty five is one hundred and forty four. Its square root is twelve. The ladder reaches twelve metres up the wall.',
            do: [{math: '= 169 - 25 = 144', id: 's2'}, {math: 'h = \\sqrt{144} = 12 \\text{ m}', id: 'ans'}, {fade: 'h'},
              {draw: {label: [0, 3], text: '$12$ m', anchor: 'w', color: 'pink'}}]},
          {say: 'Watch out. If you add instead, you get about thirteen point nine metres: longer than the ladder itself. That is impossible.',
            do: [{math: '\\sqrt{13^2 + 5^2} \\approx 13.9', id: 'wrong', note: 'longer than the ladder!'}, {strike: 'wrong'}]},
          {say: 'So: finding the hypotenuse, add the squares. Finding a shorter side, subtract.',
            do: [{text: 'Hypotenuse: **add** the squares. Shorter side: **subtract**.', tone: 'accent'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.6, 7.4, -1.1, 4.3], equal: true},
        beats: [
          {say: 'Your turn. This triangle has a hypotenuse of seventeen centimetres, and one side of eight centimetres.',
            do: [{title: 'Your turn'}, {text: 'Hypotenuse $17$ cm, one side $8$ cm. The third side is $y$.'},
              {draw: [{poly: [[0, 0], [5.7, 0], [0, 3.04]], color: 'blue', fill: true}, {angle: [[5.7, 0], [0, 0], [0, 3.04]], right: true, color: 'white'},
                {label: [2.85, 0], text: '$y$', anchor: 's', color: 'pink'}, {label: [0, 1.52], text: '$8$ cm', anchor: 'w'}, {label: [2.85, 1.52], text: '$17$ cm', anchor: 'ne'}]}]},
          {say: 'Find the missing side, y. First decide: do you add the squares, or subtract them?',
            do: [{try: 'Find $y$.', seconds: 8}]},
          {say: 'Seventeen is the hypotenuse, so subtract. Two hundred and eighty nine minus sixty four is two hundred and twenty five, and its square root is fifteen.',
            do: [{answer: '$y^2 = 17^2 - 8^2 = 289 - 64 = 225$, so $y = 15$ cm'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.6, 6.8, -1.1, 7.1], equal: true},
        beats: [
          {say: 'Exam style. Triangles A B C and A C D both have a right angle. Find A D, correct to three significant figures.',
            do: [{title: 'Exam-style'},
              {draw: [{poly: [[0, 6], [0, 0], [2.5, 0]], color: 'blue', fill: true}, {poly: [[0, 6], [2.5, 0], [5.269, 1.154]], color: 'green', fill: true},
                {angle: [[0, 6], [0, 0], [2.5, 0]], right: true, color: 'white'}, {angle: [[0, 6], [2.5, 0], [5.269, 1.154]], right: true, color: 'white'},
                {label: [0, 3], text: '$12$ cm', anchor: 'w'}, {label: [1.25, 0], text: '$5$ cm', anchor: 's'}, {label: [3.885, 0.577], text: '$6$ cm', anchor: 'se'}]},
              {draw: [{point: [0, 6], label: '$A$', anchor: 'n', color: 'white'}, {point: [0, 0], label: '$B$', anchor: 'sw', color: 'white'},
                {point: [2.5, 0], label: '$C$', anchor: 'se', color: 'white'}, {point: [5.269, 1.154], label: '$D$', anchor: 'e', color: 'white'}]},
              {text: 'Find $AD$ to 3 significant figures.'}]},
          {say: 'A D is in triangle A C D, but we do not know A C yet. So start with triangle A B C, where A C is the hypotenuse.',
            do: [{draw: {seg: [[0, 6], [2.5, 0]], id: 'ac', color: 'orange'}}, {highlight: 'ac'}, {math: 'AC^2 = 12^2 + 5^2 = 169', id: 's1'}]},
          {say: 'So A C is thirteen. Now A C is a shorter side of triangle A C D.',
            do: [{math: 'AC = 13', id: 's2'}, {draw: {label: [1.25, 3], text: '$13$', anchor: 'ne', color: 'orange'}}]},
          {say: 'A D is the hypotenuse there. A D squared is thirteen squared plus six squared, which is two hundred and five.',
            do: [{draw: {seg: [[0, 6], [5.269, 1.154]], id: 'ad', color: 'pink'}}, {highlight: 'ad'}, {math: 'AD^2 = 13^2 + 6^2 = 205', id: 's3'}]},
          {say: 'So A D is the square root of two hundred and five: fourteen point three centimetres, to three significant figures.',
            do: [{math: 'AD = \\sqrt{205} = 14.31\\ldots \\approx 14.3 \\text{ cm}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3.8, 7.6, -4.6, 7.6], equal: true},
        beats: [
          {say: 'To recap. The hypotenuse is opposite the right angle, and a squared plus b squared equals c squared.',
            do: [{title: 'Recap'}, {math: '\\cpink{a^2} + \\cgreen{b^2} = \\cyellow{c^2}', id: 'thm', note: '$c$ is the hypotenuse'}, {box: 'thm'},
              {draw: [{poly: [[0, 0], [4, 0], [0, 3]], color: 'blue', fill: true}, {angle: [[4, 0], [0, 0], [0, 3]], right: true, color: 'white'},
                {poly: [[0, 0], [0, 3], [-3, 3], [-3, 0]], color: 'pink', fill: true, label: '$a^2$'},
                {poly: [[0, 0], [4, 0], [4, -4], [0, -4]], color: 'green', fill: true, label: '$b^2$'},
                {poly: [[4, 0], [7, 4], [3, 7], [0, 3]], color: 'yellow', fill: true, label: '$c^2$'}]}]},
          {say: 'Finding the hypotenuse? Square, add, square root. Finding a shorter side? Square, subtract, square root. And check the hypotenuse is the longest side.',
            do: [{list: ['Hypotenuse: square, **add**, root', 'Shorter side: square, **subtract**, root', 'The hypotenuse is always the longest side']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
