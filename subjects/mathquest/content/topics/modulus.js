// Modulus equations, inequalities and graphs (0606 Additional Mathematics 4.1, 4.2): |ax+b| = c, |ax+b| = cx+d,
// |ax+b| = |cx+d|, |ax²+bx+c| = d and the matching inequalities, algebraically and from the V-shaped graph.
// Quadratic substitution (4.3) and the polynomial/modulus work of A Level Paper 3 belong to other topics.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** ax + b in TeX. */
const lin = (a, b, v = 'x') => tex.poly([a, b], v);
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Axes figure for a practice card. */
const grid = (view, items, ticks = 1) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks, items});

/** Find |ax + b| = k with two integer solutions: {a, b, k, lo, hi}. */
function twoRoots(r, aList, bLo, bHi, kLo, kHi) {
  for (let t = 0; t < 500; t++) {
    const a = r.pick(aList), b = r.int(bLo, bHi), k = r.int(kLo, kHi);
    if ((k - b) % a === 0 && (-k - b) % a === 0) return {a, b, k, hi: (k - b) / a, lo: (-k - b) / a};
  }
  return {a: 2, b: -3, k: 7, hi: 5, lo: -2};
}

/** (x − r1)(x − r2) in TeX, with a lone x when a root is 0. */
const f1 = q => (q === 0 ? 'x' : `(x${tex.signed(-q)})`);
const fac = (p, q) => `${f1(p)}${f1(q)}`;

/** Pairs of root sets: x² + Bx + C = d has roots p, and x² + Bx + C = −d has roots q (all integers). */
const QUADS = (() => {
  const out = [];
  for (let s = -7; s <= 7; s++) {
    for (let p1 = -6; p1 <= 6; p1++) {
      const p2 = s - p1;
      if (p2 <= p1 || Math.abs(p2) > 6) continue;
      for (let q1 = -6; q1 <= 6; q1++) {
        const q2 = s - q1;
        if (q2 <= q1 || Math.abs(q2) > 6) continue;
        const P = p1 * p2, Q = q1 * q2;
        if (Q <= P || (Q - P) % 2) continue;
        const d = (Q - P) / 2, C = (P + Q) / 2;
        if (d > 20 || Math.abs(C) > 20) continue;
        out.push({B: -s, C, d, p: [p1, p2], q: [q1, q2]});
      }
    }
  }
  return out;
})();

export default {
  id: 'modulus',
  title: 'Modulus equations, inequalities and graphs',
  unit: 'equations',
  tier: 'additional',
  requires: ['inequalities', 'curve-graphs'],
  syllabus: {'0606': ['4.1', '4.2']},
  summary: 'Treat the modulus as a distance: solve |ax + b| equations and inequalities with two cases, check answers, and read solutions from V-shaped graphs.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'The modulus tells you how far a number is from zero, which is exactly the language of errors and tolerances: "within 0.3 cm of the target length" is a modulus statement. It also gives equations with two solutions and graphs with a sharp corner.',
    sections: [
      {
        title: 'Modulus means distance',
        body: [
          'The **modulus** of a number, written $|x|$, is its distance from zero, so it is never negative: $|5| = 5$ and $|-5| = 5$. The bars throw away the sign.',
          'More generally, $|x - a|$ is the distance from $x$ to $a$ on the number line. So $|x - 3| = 2$ asks: which numbers are $2$ away from $3$? There are two, $1$ and $5$, one on each side.',
          'Because a distance cannot be negative, an equation like $|x + 2| = -3$ has no solutions at all.'
        ],
        formula: '|u| = \\begin{cases} u & \\text{if } u \\ge 0 \\\\ -u & \\text{if } u < 0 \\end{cases}',
        tip: 'The bars do not "make everything positive" blindly: $|x - 3|$ is not $x + 3$. Work out the number inside first, then take its distance from zero.'
      },
      {
        title: 'Solving equations with two cases',
        body: [
          'If $|u| = k$ with $k > 0$, then $u$ is $k$ steps from zero in either direction: $u = k$ **or** $u = -k$. Solve both. For $|2x - 3| = 7$: $2x - 3 = 7$ gives $x = 5$, and $2x - 3 = -7$ gives $x = -2$.',
          'When $x$ appears on the right too, as in $|ax + b| = cx + d$, use the same two cases: $ax + b = cx + d$ or $ax + b = -(cx + d)$. Now **check each answer**: the right-hand side is equal to a modulus, so it must not be negative. An answer that makes $cx + d$ negative is rejected.',
          'For $|ax + b| = |cx + d|$ the two numbers are equal or opposite: $ax + b = cx + d$ or $ax + b = -(cx + d)$. Both answers are always valid here.',
          'For $|x^2 + bx + c| = d$ solve the quadratics $x^2 + bx + c = d$ and $x^2 + bx + c = -d$. Each may give two, one or no roots, and together they give all the solutions.'
        ],
        formula: '|u| = k \\;\\Rightarrow\\; u = k \\ \\text{or}\\ u = -k \\quad (k \\ge 0)',
        tip: 'Substitute every answer back into the original equation. It takes ten seconds and catches the rejected roots that cost marks.'
      },
      {
        title: 'The V-shaped graph',
        body: [
          'To sketch $y = |f(x)|$, draw $y = f(x)$ first, then flip any part that lies **below** the $x$-axis up into the positive half. The result never goes below the axis and has a sharp corner (a cusp) where the graph touches the axis.',
          'For $y = |2x - 3|$ the line $y = 2x - 3$ crosses the axis at $x = 1.5$. To the left it is negative, so that arm is reflected: the graph is a V with its corner at $(1.5, 0)$.',
          'This makes equations visual. The solutions of $|2x - 3| = 5$ are the $x$-values where the horizontal line $y = 5$ meets the V, and a line $y = cx + d$ meeting the V shows exactly which of your algebraic answers are real.'
        ],
        tip: 'Always mark the corner on the $x$-axis and the $y$-intercept: the intercept is $|b|$ for $y = |ax + b|$, not $b$.'
      },
      {
        title: 'Modulus inequalities',
        body: [
          '"Less than" means close to the centre: $|u| < k$ means $-k < u < k$, one connected stretch. "Greater than" means far from the centre: $|u| > k$ means $u < -k$ or $u > k$, two pieces joined by **or**.',
          'To solve $|x - 4| < 3$: $-3 < x - 4 < 3$, so $1 < x < 7$. To solve $|2x - 5| \\ge 3$: $2x - 5 \\ge 3$ or $2x - 5 \\le -3$, so $x \\ge 4$ or $x \\le 1$.',
          'For $|ax + b| \\le cx + d$ you can write $-(cx + d) \\le ax + b \\le cx + d$, or find where the V meets the line and read off where the V is below it. Sketching a quick graph is the best way to see which side of the crossings you want. The same ideas handle $|ax + b| \\le |cx + d|$ (find where the two Vs cross, then read off where one is below the other) and $|ax^2 + bx + c| > d$ (split into two quadratic inequalities joined by **or**).'
        ],
        formula: '|u| < k \\iff -k < u < k \\qquad |u| > k \\iff u < -k \\ \\text{or}\\ u > k',
        tip: 'Test one value in your answer. If the claimed solution is $1 < x < 7$ for $|x - 4| < 3$, then $x = 4$ gives $0 < 3$, which is true, and $x = 0$ gives $4 < 3$, which is false.'
      }
    ],
    keyFacts: [
      {label: 'Definition of modulus', tex: '|u| = u \\text{ if } u \\ge 0, \\quad |u| = -u \\text{ if } u < 0'},
      {label: 'Modulus equation', tex: '|u| = k \\Rightarrow u = k \\text{ or } u = -k \\quad (k \\ge 0)'},
      {label: 'Two moduli equal', tex: '|u| = |v| \\Rightarrow u = v \\text{ or } u = -v'},
      {label: 'Modulus less than k', tex: '|u| < k \\iff -k < u < k'},
      {label: 'Modulus greater than k', tex: '|u| > k \\iff u < -k \\text{ or } u > k'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The basic two cases',
      level: 1,
      question: 'Solve $|2x - 3| = 7$.',
      steps: [
        {text: 'The modulus is $7$, so the number inside is $7$ away from zero: it is either $7$ or $-7$. We solve both cases.', tex: '2x - 3 = 7 \\quad\\text{or}\\quad 2x - 3 = -7'},
        {text: 'Case one: add $3$ to both sides to undo the subtraction, then divide by $2$.', tex: '2x = 10 \\;\\Rightarrow\\; x = 5'},
        {text: 'Case two: the same steps with $-7$ on the right.', tex: '2x = -4 \\;\\Rightarrow\\; x = -2'},
        {text: 'Check both in the original equation, because the sign of the inside is easy to lose.', tex: '|2(5) - 3| = |7| = 7 \\qquad |2(-2) - 3| = |-7| = 7'}
      ],
      answer: '$x = 5$ or $x = -2$'
    },
    {
      title: 'x on both sides: check for rejected roots',
      level: 2,
      question: 'Solve $|x - 2| = 3x + 6$.',
      steps: [
        {text: 'The same two cases apply: the inside equals the right-hand side, or it equals minus the right-hand side.', tex: 'x - 2 = 3x + 6 \\quad\\text{or}\\quad x - 2 = -(3x + 6)'},
        {text: 'Case one: collect the $x$ terms on one side. Subtracting $3x$ and adding $2$ leaves $-2x = 8$.', tex: '-2x = 8 \\;\\Rightarrow\\; x = -4'},
        {text: 'Case two: expand the bracket first, then collect: $x - 2 = -3x - 6$ gives $4x = -4$.', tex: 'x = -1'},
        {text: 'Now check. A modulus cannot be negative, so the right-hand side $3x + 6$ must be at least $0$. For $x = -4$ it is $-6$: reject.', tex: '3(-4) + 6 = -6 < 0'},
        {text: 'For $x = -1$ the right-hand side is $3$, and the left-hand side is $|-1 - 2| = |-3| = 3$. This one is genuine.', tex: '3(-1) + 6 = 3 \\quad\\checkmark'}
      ],
      answer: '$x = -1$ only ($x = -4$ is rejected)'
    },
    {
      title: 'A modulus inequality',
      level: 3,
      question: 'Find the set of values of $x$ for which $|2x - 5| \\ge 3$.',
      steps: [
        {text: '"Greater than or equal to" means far from zero, so the inside is at least $3$ or at most $-3$. Two separate pieces, joined by "or".', tex: '2x - 5 \\ge 3 \\quad\\text{or}\\quad 2x - 5 \\le -3'},
        {text: 'Solve the first: add $5$, then divide by $2$. Dividing by a positive number keeps the inequality sign.', tex: '2x \\ge 8 \\;\\Rightarrow\\; x \\ge 4'},
        {text: 'Solve the second in the same way. Notice the sign flipped to $\\le$ when we wrote $-3$, not in the dividing.', tex: '2x \\le 2 \\;\\Rightarrow\\; x \\le 1'},
        {text: 'Test a value in the gap, $x = 2$: $|4 - 5| = 1$, which is not at least $3$, so the gap is correctly excluded. Test $x = 0$: $|-5| = 5 \\ge 3$, which is inside the solution.', tex: 'x \\le 1 \\quad\\text{or}\\quad x \\ge 4'}
      ],
      answer: '$x \\le 1$ or $x \\ge 4$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$|x - 3| = 5$, so $x - 3 = 5$ and $x = 8$.',
      right: '$x - 3 = 5$ or $x - 3 = -5$, so $x = 8$ or $x = -2$.',
      why: 'Distance has two directions: $5$ to the right of $3$ and $5$ to the left. Test $x = -2$: $|-2 - 3| = |-5| = 5$, so it is a solution you would have lost.'
    },
    {
      wrong: '$|x - 2| = 3x + 6$ gives $x = -4$ and $x = -1$, so both are solutions.',
      right: 'Check each answer. $x = -4$ makes $3x + 6 = -6$, which a modulus cannot equal, so only $x = -1$ is a solution.',
      why: 'Solving the two cases ignores the fact that a modulus cannot be negative, so it can produce false roots whenever $x$ is on the right. The right-hand side must be at least $0$, and substituting back is the check.'
    },
    {
      wrong: '$|x + 1| > 2$ gives $-3 < x < 1$.',
      right: '$|x + 1| > 2$ gives $x < -3$ or $x > 1$.',
      why: 'Greater than means far from the centre, not close to it. Test $x = 0$: $|1| = 1$, which is not greater than $2$, so $0$ cannot be in the solution, but $-3 < x < 1$ contains it.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'Solve $|x - 3| = 5$.',
      answer: {type: 'set', values: [-2, 8]},
      hint: 'The inside is $5$ away from zero in either direction, so there are two equations to solve.',
      solution: ['$x - 3 = 5$ gives $x = 8$', '$x - 3 = -5$ gives $x = -2$', '$x = 8$ or $x = -2$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Solve $|2x + 1| = 9$.',
      answer: {type: 'set', values: [4, -5]},
      hint: 'Write the two cases first, then solve each as an ordinary linear equation.',
      solution: ['$2x + 1 = 9$ gives $2x = 8$, so $x = 4$', '$2x + 1 = -9$ gives $2x = -10$, so $x = -5$', '$x = 4$ or $x = -5$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Work out the value of $|3 - 10| - |-2|$.',
      answer: {type: 'number', value: 5},
      hint: 'Work out the number inside each pair of bars first, then take its distance from zero.',
      solution: ['$|3 - 10| = |-7| = 7$', '$|-2| = 2$', '$7 - 2 = 5$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'How many real solutions does the equation $|x + 2| = -3$ have?',
      answer: {type: 'number', value: 0},
      hint: 'Think about whether a distance can ever be negative.',
      solution: ['$|x + 2|$ is a distance, so it is never negative.', 'It cannot equal $-3$, so there are $0$ solutions.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'The graph of $y = |2x - 6|$ is shown. Write down the coordinates of the point where the graph touches the $x$-axis.',
      figure: grid([-2, 8, -1, 9], [{fn: 'abs(2x-6)', color: 'blue', label: '$y = |2x - 6|$'}]),
      answer: {type: 'point', value: [3, 0]},
      hint: 'The modulus is zero only when the number inside is zero. Solve that for $x$.',
      solution: ['$|2x - 6| = 0$ only when $2x - 6 = 0$', '$x = 3$, so the corner is at $(3, 0)$']},
    {id: 'q6', level: 1, calc: false,
      prompt: 'Which pair of equations should you solve to find the solutions of $|3x - 2| = 7$?',
      answer: {type: 'mcq', choices: ['$3x - 2 = 7$ and $3x - 2 = -7$', '$3x - 2 = 7$ only', '$3x - 2 = 7$ and $-3x - 2 = 7$', '$3x - 2 = 7$ and $3x + 2 = -7$'], correct: 0,
        why: {1: 'A distance can be measured in either direction, so you lose the solution where the inside is negative.',
          2: 'You changed the sign of only the $3x$ term. The whole inside, $3x - 2$, must equal $-7$.',
          3: 'You changed the sign of only the $2$. Put the whole inside equal to $-7$: $3x - 2 = -7$.'}},
      hint: 'The number inside the bars could be positive or negative, but its distance from zero is $7$.',
      solution: ['The inside, $3x - 2$, is $7$ or $-7$.', 'So solve $3x - 2 = 7$ and $3x - 2 = -7$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'Solve $|3x - 2| = x + 4$.',
      answer: {type: 'set', values: [3, -0.5]},
      hint: 'Two cases: the inside equals $x + 4$, or the inside equals $-(x + 4)$. Then check each answer.',
      solution: ['$3x - 2 = x + 4$ gives $2x = 6$, so $x = 3$', '$3x - 2 = -(x + 4) = -x - 4$ gives $4x = -2$, so $x = -0.5$', 'Check: $x = 3$ gives right side $7$, and $|9 - 2| = 7$. $x = -0.5$ gives $3.5$, and $|-1.5 - 2| = 3.5$.', '$x = 3$ or $x = -0.5$']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Solve $|2x - 1| = |x + 4|$.',
      answer: {type: 'set', values: [5, -1]},
      hint: 'Two numbers with the same modulus are either equal or opposites of each other.',
      solution: ['$2x - 1 = x + 4$ gives $x = 5$', '$2x - 1 = -(x + 4)$ gives $3x = -3$, so $x = -1$', 'Check: $|9| = |9|$ and $|-3| = |3|$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Solve $|x - 5| = 2x - 1$.',
      answer: {type: 'set', values: [2]},
      hint: 'Solve both cases, then test each answer in $2x - 1$: the right-hand side of a modulus equation cannot be negative.',
      solution: ['$x - 5 = 2x - 1$ gives $x = -4$', '$x - 5 = -(2x - 1)$ gives $3x = 6$, so $x = 2$', 'Check $x = -4$: $2x - 1 = -9 < 0$, so reject it.', 'Check $x = 2$: right side $3$, and $|2 - 5| = 3$. So $x = 2$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'List all the integer values of $x$ that satisfy $|x - 4| < 3$.',
      answer: {type: 'set', values: [2, 3, 4, 5, 6], var: null},
      hint: 'Write $-3 < x - 4 < 3$ and add $4$ to every part. The inequality is strict.',
      solution: ['$-3 < x - 4 < 3$', 'Add $4$ to every part: $1 < x < 7$', 'The integers strictly between $1$ and $7$ are $2, 3, 4, 5, 6$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'The solution of $|2x + 3| \\ge 7$ has the form $x \\le p$ or $x \\ge q$. Find the values of $p$ and $q$.',
      answer: {type: 'set', values: [-5, 2], var: null},
      hint: 'Greater than means far from zero: the inside is at least $7$ or at most $-7$.',
      solution: ['$2x + 3 \\ge 7$ gives $2x \\ge 4$, so $x \\ge 2$', '$2x + 3 \\le -7$ gives $2x \\le -10$, so $x \\le -5$', '$p = -5$ and $q = 2$']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'Solve the inequality $|x + 2| > 4$.',
      answer: {type: 'mcq', choices: ['$x < -6$ or $x > 2$', '$-6 < x < 2$', '$x < -4$ or $x > 4$', '$x > 2$'], correct: 0,
        why: {1: 'That is the solution of $|x + 2| < 4$. "Greater than" means far from the centre: two outside pieces.',
          2: 'You forgot that the inside is $x + 2$. Add the $+2$ to the boundaries: $x + 2 > 4$ gives $x > 2$.',
          3: 'You only used the case $x + 2 > 4$. The case $x + 2 < -4$ gives the other piece, $x < -6$.'}},
      hint: 'Write the two pieces with $x + 2$ in the middle of each one.',
      solution: ['$x + 2 > 4$ gives $x > 2$', '$x + 2 < -4$ gives $x < -6$', '$x < -6$ or $x > 2$']},
    {id: 'q13', level: 2, calc: true,
      prompt: 'A machine cuts rods to length $L$ cm. A rod is accepted if $|L - 12.5| \\le 0.3$. Find the shortest length that is accepted.',
      answer: {type: 'number', value: 12.2, unit: 'cm'},
      hint: 'Rewrite the modulus inequality as a pair of inequalities for $L$ with no bars.',
      solution: ['$|L - 12.5| \\le 0.3$ means $-0.3 \\le L - 12.5 \\le 0.3$', 'Add $12.5$: $12.2 \\le L \\le 12.8$', 'The shortest accepted length is $12.2$ cm.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'Solve $|x^2 - 5x| = 6$. The graphs of $y = |x^2 - 5x|$ and $y = 6$ are shown.',
      figure: grid([-3, 8, -1, 14], [{fn: 'abs(x^2-5x)', color: 'blue', label: '$y = |x^2 - 5x|$'}, {fn: '6', color: 'orange', label: '$y = 6$', labelAt: 6.5}], [1, 2]),
      answer: {type: 'set', values: [-1, 2, 3, 6]},
      hint: 'Solve $x^2 - 5x = 6$ and $x^2 - 5x = -6$ separately. The graph shows how many solutions to expect.',
      solution: ['$x^2 - 5x = 6$: $x^2 - 5x - 6 = 0$, $(x - 6)(x + 1) = 0$, so $x = 6$ or $x = -1$', '$x^2 - 5x = -6$: $x^2 - 5x + 6 = 0$, $(x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$', 'The line meets the graph four times, matching four solutions.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'The graphs of $y = |2x - 3|$ and $y = x + 6$ are shown. Solve the equation $|2x - 3| = x + 6$, and check each answer.',
      figure: grid([-3, 11, -1, 16], [{fn: 'abs(2x-3)', color: 'blue', label: '$y = |2x - 3|$'}, {fn: 'x+6', color: 'orange', label: '$y = x + 6$'}], [1, 2]),
      answer: {type: 'set', values: [9, -1]},
      hint: 'Two cases: the inside equals $x + 6$, or the inside equals $-(x + 6)$. The right-hand side must not be negative.',
      solution: ['$2x - 3 = x + 6$ gives $x = 9$', '$2x - 3 = -(x + 6)$ gives $3x = -3$, so $x = -1$', 'Check: $x = 9$ gives $15$ on both sides. $x = -1$ gives $x + 6 = 5$ and $|-5| = 5$.', 'The graph shows the line crossing the V at both of these.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'Find the set of values of $x$ for which $|2x - 1| \\le x + 4$. The solution has the form $a \\le x \\le b$; give $a$ and $b$.',
      answer: {type: 'set', values: [-1, 5], var: null},
      hint: 'Write $-(x + 4) \\le 2x - 1 \\le x + 4$ and solve the two inequalities one at a time.',
      solution: ['$2x - 1 \\le x + 4$ gives $x \\le 5$', '$-(x + 4) \\le 2x - 1$ gives $-x - 4 \\le 2x - 1$, so $-3 \\le 3x$ and $x \\ge -1$', '$-1 \\le x \\le 5$, so $a = -1$ and $b = 5$']},
    {id: 'q17', level: 3, calc: false,
      prompt: 'Solve the equation $|3x + 4| = |x - 8|$.',
      answer: {type: 'set', values: [-6, 1]},
      hint: 'If two numbers have equal modulus, they are equal or they are negatives of each other.',
      solution: ['$3x + 4 = x - 8$ gives $2x = -12$, so $x = -6$', '$3x + 4 = -(x - 8) = -x + 8$ gives $4x = 4$, so $x = 1$', 'Check: $x = -6$ gives $|-14| = |-14|$. $x = 1$ gives $|7| = |-7|$.']},
    {id: 'q18', level: 3, calc: false,
      prompt: 'How many integers $x$ satisfy $|x^2 - 2x - 3| < 5$?',
      answer: {type: 'number', value: 5},
      hint: 'Write $-5 < x^2 - 2x - 3 < 5$. One of the two inequalities is true for every $x$: check its discriminant.',
      solution: ['$x^2 - 2x - 3 < 5$ gives $x^2 - 2x - 8 < 0$, so $(x - 4)(x + 2) < 0$ and $-2 < x < 4$', '$x^2 - 2x - 3 > -5$ gives $x^2 - 2x + 2 > 0$: the discriminant is $4 - 8 < 0$, so this is always true.', 'The integers are $-1, 0, 1, 2, 3$: that is $5$ integers.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // |ax + b| = k with two integer solutions
      id: 'g-two-cases', level: 1,
      make(r) {
        const {a, b, k, lo, hi} = twoRoots(r, [1, 1, 2, 2, 3, 4], -8, 8, 2, 14);
        const v = r.pick(['x', 'x', 'y']);
        const u = lin(a, b, v);
        const lines = [`$${u} = ${k}$ or $${u} = -${k}$`];
        if (a !== 1) lines.push(`$${tex.poly([a, 0], v)} = ${tex.num(k - b)}$ or $${tex.poly([a, 0], v)} = ${tex.num(-k - b)}$`);
        lines.push(`$${v} = ${hi}$ or $${v} = ${lo}$`);
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Solve $|${u}| = ${k}$.` : `Find the two values of $${v}$ for which $|${u}| = ${k}$.`,
          answer: {type: 'set', values: [lo, hi], var: v},
          hint: 'The number inside the bars is the given distance from zero in either direction: write two equations and solve each.',
          solution: lines
        };
      }
    },
    {
      // Basic modulus facts: evaluate, vertex of a V, y-intercept
      id: 'g-facts', level: 1,
      make(r) {
        const kind = r.pick(['eval', 'vertex', 'yint']);
        if (kind === 'eval') {
          const p = r.int(1, 9);
          let s = r.int(1, 12), t = r.int(1, 12);
          while (s === t) t = r.int(1, 12);
          const plus = r.chance(0.5), d = s - t, ad = Math.abs(d);
          const val = plus ? p + ad : p - ad;
          return {
            level: 1, calc: false,
            prompt: `Work out the value of $|-${p}| ${plus ? '+' : '-'} |${s} - ${t}|$.`,
            answer: {type: 'number', value: val},
            hint: 'Find the number inside each pair of bars, then take its distance from zero before adding or subtracting.',
            solution: [`$|-${p}| = ${p}$`, `$|${s} - ${t}| = |${tex.num(d)}| = ${ad}$`, `$${p} ${plus ? '+' : '-'} ${ad} = ${tex.num(val)}$`]
          };
        }
        const a = r.int(2, 5);
        if (kind === 'vertex') {
          const k = r.nonzero(-5, 5), b = -a * k, u = lin(a, b);
          return {
            level: 1, calc: false,
            prompt: `The graph of $y = |${u}|$ is a V shape with its corner on the $x$-axis. Write down the coordinates of the corner.`,
            answer: {type: 'point', value: [k, 0]},
            hint: 'The modulus is zero only when the number inside is zero.',
            solution: [`The corner is where $${u} = 0$.`, `$${tex.poly([a, 0])} = ${tex.num(-b)}$, so $x = ${k}$`, `The corner is $(${tex.num(k)}, 0)$.`]
          };
        }
        const b = r.pick([-1, 1]) * r.int(1, 9), u = lin(a, b);
        return {
          level: 1, calc: false,
          prompt: `Find the $y$-coordinate of the point where the graph of $y = |${u}|$ crosses the $y$-axis.`,
          answer: {type: 'number', value: Math.abs(b)},
          hint: 'On the $y$-axis $x = 0$. Substitute, then take the modulus.',
          solution: [`When $x = 0$: $y = |${a} \\times 0 ${tex.signed(b)}| = |${tex.num(b)}|$`, `$y = ${Math.abs(b)}$`]
        };
      }
    },
    {
      // |ax + b| = cx + d: two cases, then reject any answer that makes the right side negative
      id: 'g-x-both-sides', level: 2,
      make(r) {
        const wantReject = r.chance(0.5);
        let best = null;
        for (let t = 0; t < 700; t++) {
          const a = r.int(1, 4), b = r.int(-7, 7), c = r.int(1, 3), d = r.nonzero(-8, 9);
          if (a === c) continue;
          const n1 = d - b, m1 = a - c, n2 = -d - b, m2 = a + c;
          if (n1 % m1 || n2 % m2) continue;
          const x1 = n1 / m1, x2 = n2 / m2;
          if (x1 === x2) continue;
          const v1 = c * x1 + d, v2 = c * x2 + d;
          if (v1 === 0 || v2 === 0 || (v1 < 0 && v2 < 0)) continue;
          const cand = {a, b, c, d, x1, x2, v1, v2};
          if (!best) best = cand;
          if (((v1 < 0) || (v2 < 0)) === wantReject) { best = cand; break; }
        }
        const {a, b, c, d, x1, x2, v1, v2} = best || {a: 1, b: -5, c: 2, d: -1, x1: -4, x2: 2, v1: -9, v2: 3};
        const u = lin(a, b), rhs = lin(c, d);
        const ok = [[x1, v1], [x2, v2]].filter(p => p[1] > 0).map(p => p[0]);
        const checkLine = (x, v) => `Check $x = ${tex.num(x)}$: the right-hand side is $${c === 1 ? '' : `${c} \\times `}${par(x)} ${tex.signed(d).replace(/^([+-])(.*)$/, '$1 $2')} = ${tex.num(v)}$${v > 0 ? `, so it is accepted (the left side is $|${tex.num(a * x + b)}| = ${v}$).` : ', which is negative and a modulus cannot equal a negative number, so reject it.'}`;
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `Solve $|${u}| = ${rhs}$.` : `Solve $${rhs} = |${u}|$.`,
          answer: {type: 'set', values: ok},
          hint: 'Two cases: the inside equals the right-hand side, or it equals minus the right-hand side. Then test each answer: the right-hand side must not be negative.',
          solution: [
            `Case 1: $${u} = ${rhs}$ gives ${a - c === 1 ? '' : `$${tex.poly([a - c, 0])} = ${tex.num(d - b)}$, so `}$x = ${tex.num(x1)}$.`,
            `Case 2: $${u} = -(${rhs})$ gives ${a + c === 1 ? '' : `$${tex.poly([a + c, 0])} = ${tex.num(-d - b)}$, so `}$x = ${tex.num(x2)}$.`,
            checkLine(x1, v1),
            checkLine(x2, v2),
            `So $x = ${ok.map(tex.num).join('$ or $x = ')}$.`
          ]
        };
      }
    },
    {
      // |ax + b| = |cx + d|
      id: 'g-two-moduli', level: 2,
      make(r) {
        let best = null;
        for (let t = 0; t < 700 && !best; t++) {
          const a = r.int(1, 4), c = r.int(1, 4), b = r.nonzero(-8, 8), d = r.nonzero(-8, 8);
          if (a === c) continue;
          const n1 = d - b, n2 = -d - b;
          if (n1 % (a - c) || n2 % (a + c)) continue;
          const x1 = n1 / (a - c), x2 = n2 / (a + c);
          if (x1 !== x2) best = {a, b, c, d, x1, x2};
        }
        const {a, b, c, d, x1, x2} = best || {a: 2, b: -1, c: 1, d: 4, x1: 5, x2: -1};
        const u = lin(a, b), w = lin(c, d);
        return {
          level: 2, calc: false,
          prompt: `Solve $|${u}| = |${w}|$.`,
          answer: {type: 'set', values: [x1, x2]},
          hint: 'Two numbers with the same modulus are either equal or negatives of each other. Solve both equations.',
          solution: [
            `$${u} = ${w}$ gives $${tex.poly([a - c, 0])} = ${tex.num(d - b)}$, so $x = ${tex.num(x1)}$.`,
            `$${u} = -(${w})$ gives $${tex.poly([a + c, 0])} = ${tex.num(-d - b)}$, so $x = ${tex.num(x2)}$.`,
            `Check $x = ${tex.num(x1)}$: both sides are $${Math.abs(a * x1 + b)}$. Check $x = ${tex.num(x2)}$: both sides are $${Math.abs(a * x2 + b)}$.`
          ]
        };
      }
    },
    {
      // |ax + b| < k, <= k, > k, >= k: boundaries, or how many integers
      id: 'g-inequality', level: 2,
      make(r) {
        const {a, b, k, lo, hi} = twoRoots(r, [1, 2, 2, 3, 4], -8, 8, 2, 14);
        const u = lin(a, b);
        const kind = r.pick(['lt', 'le', 'gt', 'ge', 'count']);
        const inner = kind === 'count' ? r.pick(['lt', 'le']) : kind;
        const sym = {lt: '<', le: '\\le', gt: '>', ge: '\\ge'}[inner];
        const between = inner === 'lt' || inner === 'le';
        const strict = inner === 'lt' || inner === 'gt';
        const lines = [];
        if (between) {
          lines.push(`$|${u}| ${sym} ${k}$ means $-${k} ${sym} ${u} ${sym} ${k}$.`);
          if (a !== 1) lines.push(`$${tex.num(-k - b)} ${sym} ${tex.poly([a, 0])} ${sym} ${tex.num(k - b)}$`);
          lines.push(`$${tex.num(lo)} ${sym} x ${sym} ${tex.num(hi)}$`);
        } else {
          const rev = strict ? '<' : '\\le', fwd = strict ? '>' : '\\ge';
          lines.push(`$|${u}| ${sym} ${k}$ means $${u} ${rev} -${k}$ or $${u} ${fwd} ${k}$.`);
          if (a !== 1) lines.push(`$${tex.poly([a, 0])} ${rev} ${tex.num(-k - b)}$ or $${tex.poly([a, 0])} ${fwd} ${tex.num(k - b)}$`);
          lines.push(`$x ${rev} ${tex.num(lo)}$ or $x ${fwd} ${tex.num(hi)}$`);
        }
        if (kind === 'count') {
          const n = strict ? hi - lo - 1 : hi - lo + 1;
          lines.push(`The integers from ${strict ? `$${tex.num(lo + 1)}$ to $${tex.num(hi - 1)}$` : `$${tex.num(lo)}$ to $${tex.num(hi)}$`} number $${n}$.`);
          return {
            level: 2, calc: false,
            prompt: `How many integers $x$ satisfy $|${u}| ${sym} ${k}$?`,
            answer: {type: 'number', value: n},
            hint: 'Remove the bars to get a double inequality for $x$, then count the whole numbers it allows. Check whether the ends are included.',
            solution: lines
          };
        }
        return {
          level: 2, calc: false,
          prompt: between
            ? `Solve $|${u}| ${sym} ${k}$. Write the solution as $p ${sym} x ${sym} q$ and give the values of $p$ and $q$.`
            : `Solve $|${u}| ${sym} ${k}$. The solution has the form $x ${strict ? '<' : '\\le'} p$ or $x ${strict ? '>' : '\\ge'} q$. Give the values of $p$ and $q$.`,
          answer: {type: 'set', values: [lo, hi], var: null},
          hint: between ? 'Less than means close to zero: one double inequality with the inside in the middle.' : 'Greater than means far from zero: the inside is below the negative or above the positive, two separate pieces.',
          solution: lines
        };
      }
    },
    {
      // |ax + b| <= cx + d: both boundaries, with the graph shown
      id: 'g-line-above-v', level: 3,
      make(r) {
        let best = null;
        for (let t = 0; t < 800 && !best; t++) {
          const a = r.int(2, 5), c = r.int(1, a - 1), b = r.int(-6, 6), d = r.int(1, 10);
          const n1 = d - b, n2 = -d - b;
          if (n1 % (a - c) || n2 % (a + c)) continue;
          const x1 = n1 / (a - c), x2 = n2 / (a + c);
          if (x2 < x1 && x1 - x2 <= 12) best = {a, b, c, d, x1, x2};
        }
        const {a, b, c, d, x1, x2} = best || {a: 2, b: -1, c: 1, d: 4, x1: 5, x2: -1};
        const u = lin(a, b), v = lin(c, d);
        const xlo = Math.floor(Math.min(x2, -b / a)) - 2, xhi = Math.ceil(Math.max(x1, -b / a)) + 2;
        const top = Math.ceil(Math.max(c * x1 + d, c * x2 + d)) + 4;
        const bot = Math.min(-1, Math.floor(c * xlo + d) - 1);
        const fig = grid([xlo, xhi, bot, top], [{fn: `abs(${plain.poly([a, b])})`, color: 'blue'}, {fn: plain.poly([c, d]), color: 'orange'}], top - bot > 12 ? [1, 2] : 1);
        const lines = [
          `$|${u}| \\le ${v}$ means $-(${v}) \\le ${u} \\le ${v}$.`,
          `Right-hand inequality: $${u} \\le ${v}$ gives $${tex.poly([a - c, 0])} \\le ${tex.num(d - b)}$${a - c === 1 ? '' : `, so $x \\le ${tex.num(x1)}$`}.`,
          `Left-hand inequality: $-(${v}) \\le ${u}$ gives $${tex.num(-b - d)} \\le ${tex.poly([a + c, 0])}$, so $x \\ge ${tex.num(x2)}$.`
        ];
        if (r.chance(0.5)) {
          lines.push(`So $${tex.num(x2)} \\le x \\le ${tex.num(x1)}$, which has $${x1 - x2 + 1}$ integers.`);
          return {
            level: 3, calc: false, figure: fig,
            prompt: `The graphs of $y = |${u}|$ and $y = ${v}$ are shown. How many integers $x$ satisfy $|${u}| \\le ${v}$?`,
            answer: {type: 'number', value: x1 - x2 + 1},
            hint: 'The V is below or on the line between the two crossing points. Find those two $x$-values from the double inequality, then count the integers.',
            solution: lines
          };
        }
        lines.push(`So $${tex.num(x2)} \\le x \\le ${tex.num(x1)}$.`);
        return {
          level: 3, calc: false, figure: fig,
          prompt: `The graphs of $y = |${u}|$ and $y = ${v}$ are shown. The solution of $|${u}| \\le ${v}$ has the form $p \\le x \\le q$. Find $p$ and $q$.`,
          answer: {type: 'set', values: [x2, x1], var: null},
          hint: 'The V is below or on the line between the two crossing points. Solve the two inequalities you get from $-(\\text{right side}) \\le \\text{inside} \\le \\text{right side}$.',
          solution: lines
        };
      }
    },
    {
      // |x² + Bx + C| = d: two quadratics, each factorises
      id: 'g-quad-modulus', level: 3,
      make(r) {
        const q = r.pick(QUADS);
        const {B, C, d, p, q: qq} = q;
        const f = tex.poly([1, B, C]);
        const roots = [...p, ...qq].sort((m, n) => m - n);
        const h = -B / 2, fv = h * h + B * h + C;
        const xlo = roots[0] - 1.5, xhi = roots[roots.length - 1] + 1.5;
        const top = Math.ceil(Math.max(d, Math.abs(fv))) + 3;
        const fig = grid([Math.floor(xlo), Math.ceil(xhi), -1, top], [{fn: `abs(${plain.poly([1, B, C])})`, color: 'blue'}, {fn: String(d), color: 'orange'}], top > 12 ? [1, 2] : 1);
        return {
          level: 3, calc: false, figure: fig,
          prompt: `The graphs of $y = |${f}|$ and $y = ${d}$ are shown. Solve $|${f}| = ${d}$.`,
          answer: {type: 'set', values: roots},
          hint: 'Solve two quadratic equations: the expression equal to the positive value, and the expression equal to the negative value. Each should factorise.',
          solution: [
            `Case 1: $${f} = ${d}$, so $${tex.poly([1, B, C - d])} = 0$, which factorises as $${fac(p[0], p[1])} = 0$. So $x = ${tex.num(p[0])}$ or $x = ${tex.num(p[1])}$.`,
            `Case 2: $${f} = -${d}$, so $${tex.poly([1, B, C + d])} = 0$, which factorises as $${fac(qq[0], qq[1])} = 0$. So $x = ${tex.num(qq[0])}$ or $x = ${tex.num(qq[1])}$.`,
            `The four solutions are $x = ${roots.map(tex.num).join(', ')}$.`
          ]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Distance from zero',
        layout: 'figure',
        figure: {view: [-6.5, 8, -1.2, 2.2], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'The modulus of a number is its distance from zero. Minus four is four steps away, and so is four.',
            do: [{title: 'Modulus is distance'},
              {draw: [{seg: [[-4, 0.6], [0, 0.6]], color: 'pink', label: '$4$', anchor: 'n'}, {seg: [[0, 0.6], [4, 0.6]], color: 'green', label: '$4$', anchor: 'n'}, {point: [-4, 0], color: 'pink'}, {point: [4, 0], color: 'green'}]}]},
          {say: 'So the bars throw away the sign, and a modulus is never negative.',
            do: [{math: '|-4| = 4 \\qquad |4| = 4', id: 'm1'}]},
          {say: 'Now shift the centre. The modulus of x minus three is the distance from x to three.',
            do: [{clear: 'figure'}, {draw: {point: [3, 0], id: 'c3', color: 'yellow', label: '$3$', anchor: 's'}}, {replace: 'm1', math: '|x - 3| = \\text{distance from } x \\text{ to } 3'}]},
          {say: 'If that distance is two, x can be two steps to the left, or two steps to the right.',
            do: [{draw: [{seg: [[3, 0.6], [1, 0.6]], color: 'pink', label: '$2$', anchor: 'n'}, {seg: [[3, 0.6], [5, 0.6]], color: 'green', label: '$2$', anchor: 'n'}, {point: [1, 0], color: 'pink', label: '$1$', anchor: 's'}, {point: [5, 0], color: 'green', label: '$5$', anchor: 's'}]}]},
          {say: 'Two answers: x is one or five. Distance has two directions.',
            do: [{replace: 'm1', math: '|x - 3| = 2 \\;\\Rightarrow\\; x = 1 \\ \\text{or}\\ x = 5'}, {box: 'm1'}]}
        ]
      },
      {
        chapter: 'The graph',
        layout: 'split',
        figure: {view: [-3, 5, -2, 8], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1},
        beats: [
          {say: 'Here is the line y equals two x minus three. Left of one and a half, it dips below the axis.',
            do: [{title: 'Graph of a modulus'}, {draw: {fn: '2x-3', id: 'line', color: 'blue', label: '$y = 2x - 3$'}}, {math: 'y = 2x - 3', id: 'g1'}]},
          {say: 'The modulus makes every output positive. So the part below the axis flips upwards.',
            do: [{draw: {fn: 'abs(2x-3)', id: 'V', color: 'yellow', label: '$y = |2x - 3|$'}}, {replace: 'g1', math: 'y = |2x - 3|'}]},
          {say: 'The result is a V, with its corner on the axis where the inside is zero: at one and a half.',
            do: [{draw: {point: [1.5, 0], id: 'corner', color: 'pink'}}, {math: '2x - 3 = 0 \\;\\Rightarrow\\; x = 1.5', id: 'g2'}]}
        ]
      },
      {
        chapter: 'Two cases',
        layout: 'split',
        figure: {view: [-3, 5, -2, 8], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1},
        beats: [
          {say: 'To solve modulus of two x minus three equals five, draw the horizontal line y equals five.',
            do: [{title: 'Solving |2x − 3| = 5'}, {draw: [{fn: 'abs(2x-3)', color: 'yellow'}, {fn: '5', id: 'k5', color: 'blue', label: '$y = 5$', labelAt: -2.2}]}, {math: '|2x - 3| = 5', id: 'e0'}]},
          {say: 'It meets the V twice, at x equals minus one and x equals four.',
            do: [{draw: [{point: [-1, 5], color: 'pink', label: '$-1$', anchor: 's'}, {point: [4, 5], color: 'pink', label: '$4$', anchor: 's'}]}]},
          {say: 'Algebra gives the same two answers. The inside is five, or the inside is minus five.',
            do: [{math: '2x - 3 = 5 \\quad\\text{or}\\quad 2x - 3 = -5', id: 'e1'}]},
          {say: 'Two x equals eight, so x is four. Or two x equals minus two, so x is minus one.',
            do: [{math: 'x = 4 \\quad\\text{or}\\quad x = -1', id: 'e2'}, {box: 'e2'}]},
          {say: 'Your turn. Solve modulus of x minus two equals three.',
            do: [{clear: 'all'}, {draw: [{fn: 'abs(x-2)', color: 'yellow', label: '$y = |x - 2|$'}, {fn: '3', color: 'blue', label: '$y = 3$', labelAt: -2.2}]}, {title: 'Your turn: |x − 2| = 3'}, {try: 'Solve $|x - 2| = 3$.', seconds: 7}]},
          {say: 'The inside is three or minus three, so x is five or minus one.',
            do: [{draw: [{point: [-1, 3], color: 'pink', label: '$-1$', anchor: 's'}, {point: [5, 3], color: 'pink', label: '$5$', anchor: 's'}]}, {answer: '$x - 2 = 3$ gives $x = 5$; $x - 2 = -3$ gives $x = -1$'}]}
        ]
      },
      {
        chapter: 'x on both sides',
        layout: 'split',
        figure: {view: [-5, 4, -8, 12], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, 2]},
        beats: [
          {say: 'Now a harder one: modulus of x minus two equals three x plus six. Both sides are graphs.',
            do: [{title: 'Unknown on both sides'}, {draw: [{fn: 'abs(x-2)', id: 'V', color: 'yellow', label: '$y = |x - 2|$'}, {fn: '3x+6', id: 'L', color: 'blue', label: '$y = 3x + 6$'}]}, {math: '|x - 2| = 3x + 6', id: 'h0'}]},
          {say: 'Case one: x minus two equals three x plus six. That gives x equals minus four.',
            do: [{math: 'x - 2 = 3x + 6 \\;\\Rightarrow\\; x = -4', id: 'h1'}]},
          {say: 'Case two: x minus two equals minus, three x plus six. That gives x equals minus one.',
            do: [{math: 'x - 2 = -(3x + 6) \\;\\Rightarrow\\; x = -1', id: 'h2'}]},
          {say: 'But a modulus is never negative. At minus four the right side is minus six. Impossible.',
            do: [{draw: {point: [-4, -6], id: 'bad', color: 'pink', label: '$-6$', anchor: 'e'}}, {strike: 'h1'}, {math: 'x = -4: \\ 3x + 6 = -6 < 0', id: 'h3', note: 'reject'}]},
          {say: 'At minus one the right side is three, and the modulus of minus three is three. That one is real.',
            do: [{draw: {point: [-1, 3], id: 'good', color: 'green', label: '$(-1,\\,3)$', anchor: 'e'}}, {math: 'x = -1 \\ \\checkmark', id: 'h4'}, {box: 'h4'}]},
          {say: 'The graph agrees: the line meets the V once. Always check each answer in the original equation.',
            do: [{highlight: 'good'}]}
        ]
      },
      {
        chapter: 'Inequalities',
        layout: 'split',
        figure: {view: [-1, 9, -1.5, 6], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1},
        beats: [
          {say: 'Now inequalities. Solve modulus of x minus four is less than three. Draw the V, and the line y equals three.',
            do: [{title: 'Inequalities'}, {draw: [{fn: 'abs(x-4)', color: 'yellow', label: '$y = |x - 4|$'}, {fn: '3', color: 'blue', label: '$y = 3$', labelAt: 7.8}]}, {math: '|x - 4| < 3', id: 'i0'}]},
          {say: 'They cross at x equals one and x equals seven.',
            do: [{draw: [{point: [1, 3], color: 'pink'}, {point: [7, 3], color: 'pink'}]}]},
          {say: 'Less than three means the V is below the line. That is the stretch between the crossings.',
            do: [{draw: {seg: [[1, 0], [7, 0]], color: 'green', id: 'mid'}}, {highlight: 'mid'}]},
          {say: 'In algebra, one sandwich: minus three is less than x minus four, which is less than three. Add four to every part.',
            do: [{math: '-3 < x - 4 < 3', id: 'i1'}, {math: '1 < x < 7', id: 'i2'}, {box: 'i2'}]},
          {say: 'Greater than three is the opposite. The V is above the line, outside the crossings.',
            do: [{clear: 'all'}, {draw: [{fn: 'abs(x-4)', color: 'yellow', label: '$y = |x - 4|$'}, {fn: '3', color: 'blue', label: '$y = 3$', labelAt: 7.8}, {point: [1, 3], color: 'pink'}, {point: [7, 3], color: 'pink'}, {seg: [[-1, 0], [1, 0]], color: 'pink'}, {seg: [[7, 0], [9, 0]], color: 'pink'}]}, {math: '|x - 4| > 3', id: 'j0'}]},
          {say: 'Two pieces, joined by or: x less than one, or x greater than seven.',
            do: [{math: 'x < 1 \\quad\\text{or}\\quad x > 7', id: 'j1'}, {box: 'j1'}]}
        ]
      },
      {
        chapter: 'A common mistake',
        layout: 'board',
        beats: [
          {say: 'A common slip: solving modulus of x plus one is greater than two, as a single sandwich.',
            do: [{title: 'Greater than is not a sandwich'}, {math: '|x + 1| > 2', id: 'w0'}, {math: '-3 < x < 1', id: 'w1', note: 'wrong'}, {strike: 'w1'}]},
          {say: 'Test x equals zero. The modulus of one is one, which is not greater than two. So that sandwich is wrong.',
            do: [{math: 'x = 0: \\ |0 + 1| = 1 \\not> 2', id: 'w2'}]},
          {say: 'Greater than means far from the centre: x less than minus three, or x greater than one.',
            do: [{math: 'x < -3 \\quad\\text{or}\\quad x > 1', id: 'w3'}, {box: 'w3'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-3, 8, -1, 13], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, 2]},
        beats: [
          {say: 'Exam style. Solve modulus of two x minus one is at most x plus four. Sketch both sides.',
            do: [{title: 'Exam-style'}, {draw: [{fn: 'abs(2x-1)', color: 'yellow', label: '$y = |2x - 1|$'}, {fn: 'x+4', color: 'blue', label: '$y = x + 4$'}]}, {math: '|2x - 1| \\le x + 4', id: 'x0'}]},
          {say: 'The V is below the line between the crossings, so we need the two crossing points.',
            do: [{draw: [{point: [-1, 3], color: 'pink'}, {point: [5, 9], color: 'pink'}]}]},
          {say: 'Inside equals right side: two x minus one equals x plus four, so x is five.',
            do: [{math: '2x - 1 = x + 4 \\;\\Rightarrow\\; x = 5', id: 'x1'}]},
          {say: 'Inside equals minus the right side: two x minus one equals minus x minus four, so x is minus one.',
            do: [{math: '2x - 1 = -(x + 4) \\;\\Rightarrow\\; x = -1', id: 'x2'}]},
          {say: 'Below the line means between: x is at least minus one, and at most five.',
            do: [{math: '-1 \\le x \\le 5', id: 'x3'}, {box: 'x3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. A modulus is a distance, so an equation gives two cases: the inside equals plus or minus the value.',
            do: [{title: 'Recap'}, {list: ['$|u| = k$: solve $u = k$ **or** $u = -k$', 'x on both sides: **check** every answer', '$|u| < k$: between. $|u| > k$: outside, with "or"']}]},
          {say: 'With x on both sides, check every answer. With inequalities, less than is between, and greater than is outside.',
            do: [{math: '|u| < k \\iff -k < u < k', id: 'r1'}, {math: '|u| > k \\iff u < -k \\ \\text{or}\\ u > k', id: 'r2'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
