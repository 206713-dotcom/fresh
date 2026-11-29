// Quadratic inequalities and substitution (0606 2.5, 2.4): solve quadratic inequalities (factorise, find the roots,
// sketch, read the "between" or "outside" region, write -a < x < b or x < a or x > b) and solve equations that are
// quadratics in disguise (x^4 - 5x^2 + 4 = 0, x - 5 sqrt(x) + 6 = 0) by substitution, rejecting impossible values.
// Left to other topics: modulus inequalities (`modulus`), the discriminant in depth (`quad-parameters`),
// systems with a line and a curve (`add-systems`). There is no inequality answer type, so typed questions ask for
// the critical values, a count of integers, or the real solutions; the full "range" form is tested with mcq.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const sq = n => n * n;
/** x² + bx + c as TeX (zero terms dropped). */
const qt = (b, c) => tex.poly([1, b, c]);
/** (x − p) as TeX: x - 3, x + 2. */
const lin = p => tex.poly([1, -p]);
/** The product (x − p)(x − q) in TeX. */
const fac = (p, q) => [p, q].map(v => (v === 0 ? 'x' : `(${lin(v)})`)).join('');
/** Axes figure for a practice card. */
const grid = (view, items, labels = ['x', 'y']) => ({view, axes: true, grid: true, axisLabels: labels, ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
const SYM = {'<': '<', '>': '>', '<=': '\\le', '>=': '\\ge'};
/** The solution of (x − p)(x − q) op 0, with p < q, in the form Cambridge expects. */
function region(op, p, q) {
  const s = SYM[op];
  return op === '<' || op === '<=' ? `${tex.num(p)} ${s} x ${s} ${tex.num(q)}` : `x ${op === '>' ? '<' : '\\le'} ${tex.num(p)} \\text{ or } x ${s} ${tex.num(q)}`;
}

export default {
  id: 'quad-inequalities',
  title: 'Quadratic inequalities and substitution',
  unit: 'equations',
  tier: 'additional',
  requires: ['quadratics', 'inequalities'],
  syllabus: {'0606': ['2.3', '2.4', '2.5', '4.3']},
  summary: 'Sketch a quadratic to read where it is positive or negative, and solve disguised quadratics by substitution, checking every root.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'How long is a ball higher than 15 metres? When must a profit stay positive? Questions like these are not asking when an expression equals zero, but when it is positive or negative, and a quick sketch answers them.',
    sections: [
      {
        title: 'Read the sign from a sketch',
        body: [
          'The graph of $y = x^2 - x - 6$ crosses the $x$-axis at $x = -2$ and $x = 3$. Between those **roots** the curve is below the axis, so the expression is negative. Outside them the curve is above the axis, so it is positive.',
          'That is why the answer depends on the shape. A quadratic with a positive $x^2$ term is a smile: below the axis **between** the roots, above it **outside** them. You do not need an accurate graph, only the roots and the shape.',
          'So $x^2 - x - 6 < 0$ gives $-2 < x < 3$ (one statement), and $x^2 - x - 6 > 0$ gives $x < -2$ or $x > 3$ (two pieces, joined by "or", never written as one chain).'
        ],
        tip: 'Test a number from each region before you finish. For $x^2 - x - 6 < 0$, try $x = 0$: $-6 < 0$ is true, and $0$ lies between $-2$ and $3$.'
      },
      {
        title: 'The method in four steps',
        body: [
          '**1.** Move everything to one side so the other side is $0$, keeping the $x^2$ term positive. **2.** Factorise (or use the formula) and find the roots. **3.** Sketch the smile and mark the roots. **4.** Choose the region: below the axis for $< 0$, above for $> 0$.',
          'With $\\le$ or $\\ge$ the roots themselves are included, because the expression equals zero there. With $<$ or $>$ they are not.',
          'Never divide both sides by an expression containing $x$ (like $x$ or $x - 2$): it could be negative and flip the inequality. Subtract instead, and factorise.'
        ],
        formula: '(x - p)(x - q) < 0 \\iff p < x < q \\quad (p < q)',
        tip: 'Writing $x^2 > 4$ as $x > 2$ loses half the answer. The curve $y = x^2$ is above $y = 4$ on both sides of the $y$-axis.'
      },
      {
        title: 'Quadratics in disguise',
        body: [
          'Some equations are quadratics wearing a costume. In $x^4 - 5x^2 + 4 = 0$ the $x^4$ is $(x^2)^2$, so let $u = x^2$. Then $u^2 - 5u + 4 = 0$, which factorises as $(u - 1)(u - 4) = 0$.',
          'Now go back to $x$: $x^2 = 1$ gives $x = \\pm 1$ and $x^2 = 4$ gives $x = \\pm 2$. Each positive $u$ gives **two** values of $x$.',
          'A square is never negative, so if $u$ comes out negative (say $x^2 = -4$) there is no real $x$ and that value is rejected. The same idea works for $x - 5\\sqrt{x} + 6 = 0$: let $u = \\sqrt{x}$, and remember $u \\ge 0$.'
        ],
        tip: 'Substituting for the repeated part is the whole trick. Always finish by writing the answer in terms of $x$, not $u$.'
      }
    ],
    keyFacts: [
      {label: 'Smile quadratic, below the axis', tex: '(x - p)(x - q) < 0 \\iff p < x < q'},
      {label: 'Smile quadratic, above the axis', tex: '(x - p)(x - q) > 0 \\iff x < p \\text{ or } x > q'},
      {label: 'Disguised quadratic', tex: 'x^4 + bx^2 + c = 0:\\ \\text{let } u = x^2'},
      {label: 'Rejecting values', tex: 'x^2 = u \\text{ has real solutions only if } u \\ge 0'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Between the roots',
      level: 1,
      question: 'Solve $x^2 - x - 6 < 0$.',
      steps: [
        {text: 'The right-hand side is already $0$. Factorise to find where the expression is exactly zero.', tex: '(x + 2)(x - 3) < 0'},
        {text: 'The roots are where each bracket is zero. These are the boundaries of the answer.', tex: 'x = -2 \\quad \\text{or} \\quad x = 3'},
        {text: 'The $x^2$ term is positive, so the graph is a smile: it dips below the axis between the roots. We want $< 0$, which means below the axis.'},
        {text: 'Between the roots is one region, so one statement. The roots are not included because the inequality is strict.', tex: '-2 < x < 3'},
        {text: 'Check with $x = 0$: $0 - 0 - 6 = -6$, which is less than $0$, and $0$ is between $-2$ and $3$. $\\checkmark$'}
      ],
      answer: '$-2 < x < 3$'
    },
    {
      title: 'A disguised quadratic',
      level: 2,
      question: 'Solve $x^4 - 5x^2 - 36 = 0$ for real $x$.',
      steps: [
        {text: '$x^4$ is $(x^2)^2$, so the equation only contains $x^2$. Let $u = x^2$ to turn it into an ordinary quadratic.', tex: 'u^2 - 5u - 36 = 0'},
        {text: 'Factorise: we need two numbers that multiply to $-36$ and add to $-5$. These are $-9$ and $4$.', tex: '(u - 9)(u + 4) = 0'},
        {text: 'So $u$ could be either of these.', tex: 'u = 9 \\quad \\text{or} \\quad u = -4'},
        {text: 'Go back to $x$. $u = 9$ means $x^2 = 9$, and a positive square has two roots.', tex: 'x = 3 \\quad \\text{or} \\quad x = -3'},
        {text: '$u = -4$ means $x^2 = -4$. No real number squares to a negative, so this value gives nothing.'},
        {text: 'Check $x = 3$: $81 - 45 - 36 = 0$. $\\checkmark$ (and $x = -3$ gives the same, since the powers are even).'}
      ],
      answer: '$x = 3$ or $x = -3$'
    },
    {
      title: 'How long above 15 metres?',
      level: 3,
      question: 'The height of a ball is $h = 20t - 5t^2$ metres, $t$ seconds after it is thrown. For how many seconds is the ball more than $15$ m above the ground?',
      steps: [
        {text: '"More than 15 m" turns the words into an inequality.', tex: '20t - 5t^2 > 15'},
        {text: 'Move every term to the side that keeps the $t^2$ term positive. Add $5t^2$ and subtract $20t$ from both sides so the $t^2$ term is positive. The $15$ stays on the right, and the inequality now reads "less than" when written with the quadratic on the left.', tex: '0 > 5t^2 - 20t + 15'},
        {text: 'Divide by $5$ (a positive number, so the sign does not flip) to make the numbers small.', tex: 't^2 - 4t + 3 < 0'},
        {text: 'Factorise and find the roots.', tex: '(t - 1)(t - 3) < 0 \\Rightarrow t = 1 \\text{ or } t = 3'},
        {text: 'A smile is below the axis between the roots.', tex: '1 < t < 3'},
        {text: 'The question asks how long, so subtract the two times.', tex: '3 - 1 = 2 \\text{ seconds}'}
      ],
      answer: '$2$ seconds'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Solving $x^2 > 4$ by "square-rooting" to get $x > 2$.',
      right: '$x < -2$ or $x > 2$. Rearrange to $x^2 - 4 > 0$, factorise $(x - 2)(x + 2) > 0$ and read the regions outside the roots.',
      why: 'Test $x = -3$: $(-3)^2 = 9 > 4$ is true, yet $-3 > 2$ is false. Negative numbers can have large squares too, so the answer has a negative piece as well.'
    },
    {
      wrong: 'Writing the answer to $x^2 - x - 6 > 0$ as $3 < x < -2$ (or $-2 > x > 3$).',
      right: '$x < -2$ or $x > 3$.',
      why: 'A chain such as $3 < x < -2$ would need $x$ to be bigger than $3$ and smaller than $-2$ at once: impossible. Two separate regions need two statements joined by "or".'
    },
    {
      wrong: 'Solving $x^4 - 5x^2 + 4 = 0$ and stopping at $u = 1$ or $u = 4$, or writing $x = 1$ or $x = 4$.',
      right: '$u = x^2$, so $x^2 = 1$ or $x^2 = 4$, giving $x = \\pm 1$ or $x = \\pm 2$.',
      why: 'The substitution was $u = x^2$, not $u = x$. Always return to $x$, and remember every positive square has two roots. Check $x = 4$: $256 - 80 + 4 \\ne 0$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'To solve $(x - 2)(x + 5) < 0$, first find the two critical values: the values of $x$ where $(x - 2)(x + 5) = 0$. Give both.',
      answer: {type: 'set', values: [-5, 2]},
      hint: 'A product is zero when one of its brackets is zero.',
      solution: ['$x - 2 = 0$ gives $x = 2$.', '$x + 5 = 0$ gives $x = -5$.', 'The critical values are $-5$ and $2$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Solve $x^2 - 9 \\le 0$.',
      answer: {type: 'mcq', choices: ['$-3 \\le x \\le 3$', '$x \\le -3$ or $x \\ge 3$', '$x \\le 3$', '$-9 \\le x \\le 9$'], correct: 0,
        why: {1: 'That is the region where $x^2 - 9 \\ge 0$ (above the axis, outside the roots). We want below the axis, between the roots.',
          2: 'This only uses the root $x = 3$. The root $x = -3$ matters too: $x = -10$ gives $100 - 9 > 0$, so it fails.',
          3: 'The roots of $x^2 = 9$ are $\\pm 3$, not $\\pm 9$. Square-root the $9$.'}},
      hint: 'Factorise $x^2 - 9$ as a difference of two squares, then ask whether the smile is below or above the axis.',
      solution: ['$(x - 3)(x + 3) \\le 0$, so the roots are $-3$ and $3$.', 'A smile is below or on the axis between the roots (the roots are included because of $\\le$).', '$-3 \\le x \\le 3$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Solve $x^4 - 5x^2 + 4 = 0$ for real $x$. Give all the solutions.',
      answer: {type: 'set', values: [-2, -1, 1, 2]},
      hint: 'Let $u = x^2$ and solve the quadratic in $u$. Then go back to $x$.',
      solution: ['$u^2 - 5u + 4 = 0$, so $(u - 1)(u - 4) = 0$ and $u = 1$ or $u = 4$.', '$x^2 = 1$ gives $x = \\pm 1$; $x^2 = 4$ gives $x = \\pm 2$.', '$x = -2, -1, 1, 2$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the largest integer value of $x$ that satisfies $x^2 - x - 6 < 0$.',
      figure: grid([-4, 5, -8, 6], [{fn: 'x^2-x-6', color: 'blue', label: '$y = x^2 - x - 6$'}]),
      answer: {type: 'number', value: 2},
      hint: 'Read the graph: where is the curve below the $x$-axis? The ends of that region are not included.',
      solution: ['The curve is below the axis for $-2 < x < 3$.', 'The integers in that range are $-1, 0, 1, 2$.', 'The largest is $2$ (not $3$, because $3$ is a root and the inequality is strict).']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve $x(x - 5) > 0$.',
      answer: {type: 'mcq', choices: ['$x < 0$ or $x > 5$', '$0 < x < 5$', '$x > 5$', '$x \\le 0$ or $x \\ge 5$'], correct: 0,
        why: {1: 'That is where the expression is negative ($x = 1$ gives $1 \\times (-4) = -4$). We want positive, so outside the roots.',
          2: 'This misses the left piece: $x = -1$ gives $(-1)(-6) = 6 > 0$, so negative values work too.',
          3: 'The inequality is strict ($>$), so the roots $0$ and $5$ are not included: the product is zero there, not positive.'}},
      hint: 'The roots are $0$ and $5$. The smile is above the axis outside the roots.',
      solution: ['The roots are $x = 0$ and $x = 5$.', 'We want $> 0$: above the axis, outside the roots, and not including them.', '$x < 0$ or $x > 5$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'How many integer values of $x$ satisfy $x^2 - 4x - 5 \\le 0$?',
      answer: {type: 'number', value: 7},
      hint: 'Factorise to find the two roots, remember that $\\le$ includes them, and count the integers between.',
      solution: ['$(x - 5)(x + 1) \\le 0$, so the roots are $-1$ and $5$.', 'Between the roots, and including them: $-1 \\le x \\le 5$.', 'The integers are $-1, 0, 1, 2, 3, 4, 5$: that is $7$ values.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve $2x^2 + x - 6 \\ge 0$. Give the two critical values of $x$ (the boundaries of the solution), as decimals if needed.',
      answer: {type: 'set', values: [-2, 1.5]},
      hint: 'Factorise $2x^2 + x - 6$ into two brackets, then set each bracket to zero.',
      solution: ['$2x^2 + x - 6 = (2x - 3)(x + 2)$.', '$2x - 3 = 0$ gives $x = 1.5$; $x + 2 = 0$ gives $x = -2$.', 'The solution is $x \\le -2$ or $x \\ge 1.5$, so the critical values are $-2$ and $1.5$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve $x^4 - 13x^2 + 36 = 0$ for real $x$. Give all the solutions.',
      answer: {type: 'set', values: [-3, -2, 2, 3]},
      hint: 'Let $u = x^2$. You need two numbers that multiply to $36$ and add to $-13$.',
      solution: ['$u^2 - 13u + 36 = 0$, so $(u - 4)(u - 9) = 0$.', '$x^2 = 4$ gives $x = \\pm 2$; $x^2 = 9$ gives $x = \\pm 3$.', '$x = -3, -2, 2, 3$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the greatest integer value of $x$ for which $x^2 + 2x - 15 < 0$.',
      answer: {type: 'number', value: 2},
      hint: 'Find the two roots first. The solution lies between them.',
      solution: ['$(x + 5)(x - 3) < 0$, so the roots are $-5$ and $3$.', 'The solution is $-5 < x < 3$.', 'The greatest integer is $2$, because $3$ itself is not included.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Solve $x^2 > 4$.',
      answer: {type: 'mcq', choices: ['$x < -2$ or $x > 2$', '$x > 2$', '$-2 < x < 2$', '$x > 4$'], correct: 0,
        why: {1: 'This forgets the negative side. Test $x = -3$: $(-3)^2 = 9 > 4$, so $-3$ is a solution too.',
          2: 'That is the region where $x^2 < 4$ (below the axis, between the roots).',
          3: 'The number $4$ is the value of $x^2$, not of $x$. Rearrange to $x^2 - 4 > 0$ and use the roots $\\pm 2$.'}},
      hint: 'Rearrange to $x^2 - 4 > 0$, factorise, and sketch.',
      solution: ['$x^2 - 4 > 0$, so $(x - 2)(x + 2) > 0$ with roots $\\pm 2$.', 'Above the axis means outside the roots.', '$x < -2$ or $x > 2$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Use the substitution $u = \\sqrt{x}$ to solve $x - 5\\sqrt{x} + 6 = 0$. Give all the solutions for $x$.',
      answer: {type: 'set', values: [4, 9]},
      hint: 'Since $u = \\sqrt{x}$, we have $x = u^2$. Solve for $u$ first, then square to get $x$.',
      solution: ['$u^2 - 5u + 6 = 0$, so $(u - 2)(u - 3) = 0$ and $u = 2$ or $u = 3$.', 'Both are positive, so both are allowed.', '$x = u^2$, so $x = 4$ or $x = 9$. Check $x = 4$: $4 - 5(2) + 6 = 0$. $\\checkmark$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The equation $x^2 + kx + 9 = 0$ has no real roots. The set of possible values of $k$ is $a < k < b$. Find $a$ and $b$ (give the two boundary values of $k$).',
      answer: {type: 'set', values: [-6, 6]},
      hint: 'No real roots means the discriminant $k^2 - 4 \\times 1 \\times 9$ is negative. That is a quadratic inequality in $k$.',
      solution: ['No real roots: $k^2 - 36 < 0$.', '$(k - 6)(k + 6) < 0$, with roots $\\pm 6$.', 'A smile is below the axis between the roots: $-6 < k < 6$, so $a = -6$ and $b = 6$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Solve $x^4 - 3x^2 - 4 = 0$ for real $x$. Give all the real solutions.',
      answer: {type: 'set', values: [-2, 2]},
      hint: 'Let $u = x^2$. One of the values of $u$ may not give any real $x$.',
      solution: ['$u^2 - 3u - 4 = 0$, so $(u - 4)(u + 1) = 0$ and $u = 4$ or $u = -1$.', '$x^2 = 4$ gives $x = \\pm 2$.', '$x^2 = -1$ has no real solution, since a square cannot be negative.', '$x = -2$ or $x = 2$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A ball is thrown upwards. Its height is $h = 20t - 5t^2$ metres, $t$ seconds after it is thrown. For how many seconds is the ball more than $15$ m above the ground?',
      figure: {view: [-0.5, 5, -3, 24], axes: true, grid: true, ticks: [1, 5], axisLabels: ['t', 'h'], items: [{fn: '20x-5x^2', domain: [0, 4], color: 'blue'}, {fn: '15', color: 'orange', label: '$h = 15$', labelAt: 4.4}]},
      answer: {type: 'number', value: 2, unit: 's'},
      hint: 'Write $20t - 5t^2 > 15$, then move everything to one side and divide by $5$.',
      solution: ['$20t - 5t^2 > 15$, so $5t^2 - 20t + 15 < 0$ and $t^2 - 4t + 3 < 0$.', '$(t - 1)(t - 3) < 0$, so $1 < t < 3$.', 'The time is $3 - 1 = 2$ seconds.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Solve $(x + 1)(x - 4) \\ge 6$. Give the two critical values of $x$.',
      answer: {type: 'set', values: [-2, 5]},
      hint: 'Do not set each bracket equal to $6$. Expand, move the $6$ across, then factorise.',
      solution: ['$x^2 - 3x - 4 \\ge 6$, so $x^2 - 3x - 10 \\ge 0$.', '$(x - 5)(x + 2) \\ge 0$, with roots $-2$ and $5$.', 'The solution is $x \\le -2$ or $x \\ge 5$, so the critical values are $-2$ and $5$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the least positive integer $x$ that satisfies $(x + 1)(x - 4) > 6$.',
      answer: {type: 'number', value: 6},
      hint: 'First solve the inequality: expand, move the $6$ across and factorise. Then test the integers either side of the boundary.',
      solution: ['$x^2 - 3x - 10 > 0$, so $(x - 5)(x + 2) > 0$, giving $x < -2$ or $x > 5$.', 'Positive integers need $x > 5$.', '$x = 5$ gives $6 \\times 1 = 6$, which is not greater than $6$, so $5$ fails. The least is $6$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Critical values of a quadratic inequality given in expanded form (level 1)
      id: 'g-crit', level: 1,
      make(r) {
        let p = r.nonzero(-7, 7), q = r.nonzero(-7, 7);
        while (p === q) q = r.nonzero(-7, 7);
        if (p > q) [p, q] = [q, p];
        const op = r.pick(['<', '>', '<=', '>=']);
        const s = SYM[op];
        return {
          level: 1, calc: false,
          prompt: `To solve $${qt(-(p + q), p * q)} ${s} 0$, first find the two critical values: the values of $x$ where $${qt(-(p + q), p * q)} = 0$. Give both.`,
          answer: {type: 'set', values: [p, q]},
          hint: 'Factorise into two brackets: look for two numbers that multiply to the constant term and add to the coefficient of $x$.',
          solution: [`$${qt(-(p + q), p * q)} = ${fac(p, q)}$`, `The brackets are zero at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$.`, `These are the critical values. The solution is $${region(op, p, q)}$.`]
        };
      }
    },
    {
      // Count the integers in a between-the-roots solution (level 2)
      id: 'g-count', level: 2,
      make(r) {
        const p = r.int(-5, 2), q = p + r.int(3, 8);
        const strict = r.chance(0.5);
        const n = strict ? q - p - 1 : q - p + 1;
        const s = strict ? '<' : '\\le';
        const first = strict ? p + 1 : p, last = strict ? q - 1 : q;
        return {
          level: 2, calc: false,
          prompt: `How many integer values of $x$ satisfy $${qt(-(p + q), p * q)} ${s} 0$?`,
          answer: {type: 'number', value: n},
          hint: 'Factorise to find the two roots. The solution lies between them; decide whether the roots themselves are included.',
          solution: [`$${fac(p, q)} ${s} 0$, so the roots are $${tex.num(p)}$ and $${tex.num(q)}$.`, `Below the axis, between the roots: $${tex.num(p)} ${s} x ${s} ${tex.num(q)}$.`, `The integers run from $${tex.num(first)}$ to $${tex.num(last)}$: that is $${n}$ values.`]
        };
      }
    },
    {
      // Rearrange first, then find the critical values (level 2)
      id: 'g-rearrange', level: 2,
      make(r) {
        let p = r.nonzero(-6, 6), q = r.nonzero(-6, 6);
        while (p === q || p + q === 0) q = r.nonzero(-6, 6);
        if (p > q) [p, q] = [q, p];
        const op = r.pick(['<', '>', '<=', '>=']);
        const s = SYM[op];
        const S = p + q, T = -p * q;
        return {
          level: 2, calc: false,
          prompt: `Solve $${qt(-S, 0)} ${s} ${tex.num(T)}$. Give the two critical values of $x$ (the boundaries of the solution).`,
          answer: {type: 'set', values: [p, q]},
          hint: 'Move every term to one side so the other side is $0$, then factorise.',
          solution: [`Move everything to one side: $${qt(-S, -T)} ${s} 0$`,`$${fac(p, q)} ${s} 0$, with roots $${tex.num(p)}$ and $${tex.num(q)}$.`, `The solution is $${region(op, p, q)}$, so the critical values are $${tex.num(p)}$ and $${tex.num(q)}$.`]
        };
      }
    },
    {
      // Disguised quadratic with two positive values of u (level 2)
      id: 'g-disguise', level: 2,
      make(r) {
        const m = r.int(1, 5), n = r.int(m + 1, 7);
        const b = sq(m) + sq(n), c = sq(m) * sq(n);
        const given = r.chance(0.5);
        return {
          level: 2, calc: false,
          prompt: `Solve $x^{4} - ${b}x^{2} + ${c} = 0$ for real $x$.${given ? ' Use the substitution $u = x^2$.' : ''} Give all the solutions.`,
          answer: {type: 'set', values: [-n, -m, m, n]},
          hint: `Let $u = x^2$. You need two numbers that multiply to $${c}$ and add to $${b}$ (use $-${b}$ for the middle term).`,
          solution: [`$u^2 - ${b}u + ${c} = 0$, so $(u - ${sq(m)})(u - ${sq(n)}) = 0$ and $u = ${sq(m)}$ or $u = ${sq(n)}$.`, `$x^2 = ${sq(m)}$ gives $x = \\pm ${m}$; $x^2 = ${sq(n)}$ gives $x = \\pm ${n}$.`, `$x = ${-n}, ${-m}, ${m}, ${n}$`]
        };
      }
    },
    {
      // Disguised quadratic where one value of u is negative and rejected (level 3)
      id: 'g-reject', level: 3,
      make(r) {
        const m = r.int(1, 6);
        let n = r.int(1, 6);
        while (n === m) n = r.int(1, 6);
        const d = sq(n) - sq(m);
        const mid = d > 0 ? `+ ${d}x^{2}` : `- ${-d}x^{2}`;
        return {
          level: 3, calc: false,
          prompt: `Solve $x^{4} ${mid} - ${sq(m) * sq(n)} = 0$ for real $x$. Give all the real solutions.`,
          answer: {type: 'set', values: [-m, m]},
          hint: 'Let $u = x^2$ and factorise. One of the values of $u$ is negative, and a real number cannot square to a negative.',
          solution: [`$u^2 ${d > 0 ? '+' : '-'} ${Math.abs(d)}u - ${sq(m) * sq(n)} = 0$, so $(u - ${sq(m)})(u + ${sq(n)}) = 0$.`, `$u = ${sq(m)}$ or $u = -${sq(n)}$.`, `$x^2 = ${sq(m)}$ gives $x = \\pm ${m}$. $x^2 = -${sq(n)}$ has no real solution.`, `$x = ${-m}$ or $x = ${m}$`]
        };
      }
    },
    {
      // Time above a height for a projectile (level 3)
      id: 'g-height', level: 3,
      make(r) {
        const t1 = r.int(1, 4), t2 = t1 + r.int(2, 5);
        const u = 5 * (t1 + t2), H = 5 * t1 * t2;
        const thing = r.pick(['A ball is thrown upwards', 'A stone is thrown upwards', 'A water rocket is launched upwards']);
        const S = t1 + t2, P = t1 * t2;
        return {
          level: 3, calc: false,
          prompt: `${thing}. Its height is $h = ${u}t - 5t^2$ metres, $t$ seconds after the start. For how many seconds is its height more than $${H}$ m?`,
          answer: {type: 'number', value: t2 - t1, unit: 's'},
          hint: `Write $${u}t - 5t^2 > ${H}$, move everything to one side and divide by $5$.`,
          solution: [`$${u}t - 5t^2 > ${H}$, so $5t^2 - ${u}t + ${H} < 0$ and $t^2 - ${S}t + ${P} < 0$.`, `$(t - ${t1})(t - ${t2}) < 0$, so $${t1} < t < ${t2}$.`, `The time is $${t2} - ${t1} = ${t2 - t1}$ seconds.`]
        };
      }
    },
    {
      // Values of k for which a quadratic has no real roots (level 3)
      id: 'g-k', level: 3,
      make(r) {
        const a0 = r.int(1, 4), m = r.int(1, 6);
        const neg = r.chance(0.5);
        const c = a0 * sq(m), K = 2 * a0 * m, D = 4 * a0 * c;
        const lead = a0 === 1 ? '' : String(a0);
        return {
          level: 3, calc: false,
          prompt: `The equation $${lead}x^2 ${neg ? '-' : '+'} kx + ${c} = 0$ has no real roots. The set of possible values of $k$ is $a < k < b$. Find $a$ and $b$ (give the two boundary values of $k$).`,
          answer: {type: 'set', values: [-K, K]},
          hint: `No real roots means the discriminant $b^2 - 4ac$ is negative. Here that gives an inequality in $k$.`,
          solution: [`No real roots: $k^2 - 4(${a0})(${c}) < 0$, so $k^2 - ${D} < 0$.`, `$(k - ${K})(k + ${K}) < 0$, with roots $\\pm ${K}$.`, `Between the roots: $-${K} < k < ${K}$, so $a = -${K}$ and $b = ${K}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running picture: y = x² − x − 6 (roots −2 and 3), green shading for the region that answers the question.
  video: {
    scenes: [
      {
        chapter: 'Read the sign',
        layout: 'split',
        figure: {view: [-4, 5, -8, 6], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'How long is a ball higher than fifteen metres? That asks when an expression is positive or negative, not just zero. A sketch answers it.',
            do: [{title: 'Quadratic inequalities'}, {draw: {fn: 'x^2-x-6', id: 'c', color: 'blue', label: '$y = x^2 - x - 6$'}}]},
          {say: 'Here is the curve. It crosses the axis at minus two and at three. Those are the roots.',
            do: [{draw: [{point: [-2, 0], id: 'p1', color: 'pink', label: '$-2$', anchor: 'ne'}, {point: [3, 0], id: 'p2', color: 'pink', label: '$3$', anchor: 'nw'}]}, {math: 'x^2 - x - 6 = 0', id: 'e'}]},
          {say: 'Between the roots, the curve is below the axis. So the expression is negative there.',
            do: [{draw: {shade: {fn: 'x^2-x-6', from: -2, to: 3}, color: 'green'}}, {math: '-2 < x < 3 \\ \\Rightarrow\\ x^2 - x - 6 < 0', id: 'neg'}]},
          {say: 'Outside the roots, the curve is above the axis, so the expression is positive. The picture is the whole method.',
            do: [{text: 'Between the roots: negative', tone: 'good'}, {text: 'Outside the roots: positive', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'The method',
        layout: 'board',
        beats: [
          {say: 'Four steps. First, get zero on one side, keeping the x squared positive. Subtract, never divide by something with x in it.',
            do: [{title: 'Four steps'}, {list: ['Zero on one side, $x^2$ positive']}]},
          {say: 'Second, factorise, or use the formula, to find the roots. These are the boundaries of the answer.',
            do: [{list: ['Factorise: find the roots']}]},
          {say: 'Third, sketch the smile and mark the roots. You only need the shape, not an accurate graph.',
            do: [{list: ['Sketch the smile, mark the roots']}]},
          {say: 'Fourth, pick the region. Below the axis for less than, above the axis for greater than. Include the roots only for less than or equal, or greater than or equal.',
            do: [{list: ['Choose the region: below or above the axis']}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-3, 6, -8, 14], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Solve x squared minus three x is greater than four. Zero on one side first: take four away from both sides.',
            do: [{title: 'Outside the roots'}, {math: 'x^2 - 3x > 4', id: 'q'}, {math: 'x^2 - 3x - 4 > 0', id: 'z'}]},
          {say: 'Factorise: x plus one, times x minus four. The roots are minus one and four.',
            do: [{math: '(x + 1)(x - 4) > 0', id: 'f'}, {math: 'x = -1 \\ \\text{or}\\ x = 4', id: 'r'}, {draw: [{point: [-1, 0], id: 'a', color: 'pink'}, {point: [4, 0], id: 'b', color: 'pink'}]}]},
          {say: 'The x squared term is positive, so the curve is a smile, dipping below the axis between the roots.',
            do: [{draw: {fn: 'x^2-3x-4', id: 'c', color: 'blue'}}]},
          {say: 'We want greater than zero: above the axis. That is left of minus one, and right of four.',
            do: [{draw: [{shade: {fn: 'x^2-3x-4', from: -3, to: -1}, color: 'green'}, {shade: {fn: 'x^2-3x-4', from: 4, to: 6}, color: 'green'}]}]},
          {say: 'Two separate pieces, so two statements joined by or. Never one chain.',
            do: [{math: 'x < -1 \\ \\text{or}\\ x > 4', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Solve x squared minus two x minus eight is less than zero.',
            do: [{clear: 'all'}, {math: 'x^2 - 2x - 8 < 0'}, {try: 'Solve $x^2 - 2x - 8 < 0$.', seconds: 8}]},
          {say: 'Roots minus two and four. Less than means below the axis: between the roots. Minus two less than x less than four.',
            do: [{answer: '$(x + 2)(x - 4) < 0$, so $-2 < x < 4$'}]}
        ]
      },
      {
        chapter: 'A classic slip',
        layout: 'split',
        figure: {view: [-4, 4, -1, 10], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now the classic slip. Take x squared greater than four. Many students just write x greater than two.',
            do: [{title: 'Squares are tricky'}, {math: 'x^2 > 4', id: 'q'}, {math: 'x > 2', id: 'w', note: 'wrong: loses half the answer'}, {strike: 'w'}]},
          {say: 'The picture shows why. The curve is above the line on both sides. Minus three works too, because minus three squared is nine.',
            do: [{draw: [{fn: 'x^2', id: 'c', color: 'blue'}, {fn: '4', id: 'l', color: 'yellow', label: '$y = 4$', labelAt: 3}]}, {draw: [{point: [-2, 4], color: 'pink'}, {point: [2, 4], color: 'pink'}]}]},
          {say: 'So x squared greater than four means x less than minus two, or x greater than two.',
            do: [{draw: [{shade: {fn: 'x^2', from: -4, to: -2, to2: '4'}, color: 'green'}, {shade: {fn: 'x^2', from: 2, to: 4, to2: '4'}, color: 'green'}]}, {math: 'x < -2 \\ \\text{or}\\ x > 2', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Quadratics in disguise',
        layout: 'split',
        figure: {view: [-3.2, 3.2, -3, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Some equations are quadratics in disguise. In x to the fourth, minus five x squared, plus four, the x to the fourth is x squared, squared.',
            do: [{title: 'Substitution'}, {math: 'x^4 - 5x^2 + 4 = 0', id: 'q'}, {draw: {fn: 'x^4-5x^2+4', id: 'c', color: 'blue'}}]},
          {say: 'So let u be x squared. Now it is an ordinary quadratic in u.',
            do: [{math: 'u = x^2', id: 'u'}, {math: 'u^2 - 5u + 4 = 0', id: 'uq'}]},
          {say: 'Factorise: u minus one, times u minus four. So u is one, or four.',
            do: [{math: '(u - 1)(u - 4) = 0', id: 'uf'}, {math: 'u = 1 \\ \\text{or}\\ u = 4', id: 'uv'}]},
          {say: 'But we want x. If x squared is one, x is plus or minus one. If x squared is four, x is plus or minus two.',
            do: [{clear: 'board'}, {math: 'x^2 = 1 \\Rightarrow x = \\pm 1', id: 'x1'}, {math: 'x^2 = 4 \\Rightarrow x = \\pm 2', id: 'x2'}]},
          {say: 'The graph agrees. It crosses the axis four times, at those four values.',
            do: [{draw: [{point: [-2, 0], color: 'pink'}, {point: [-1, 0], color: 'pink'}, {point: [1, 0], color: 'pink'}, {point: [2, 0], color: 'pink'}]}]},
          {say: 'One warning. If u comes out negative, say x squared equals minus four, there is no real x. Throw that value away.',
            do: [{clear: 'all'}, {math: 'x^2 = -4', id: 'neg'}, {text: 'No real $x$: a square is never negative.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Exam-style problem',
        layout: 'split',
        figure: {view: [-0.5, 5, -3, 24], axes: true, grid: true, ticks: [1, 5], axisLabels: ['t', 'h']},
        beats: [
          {say: 'Exam style. A ball has height twenty t minus five t squared metres. For how long is it higher than fifteen metres?',
            do: [{title: 'Time above a height'}, {math: 'h = 20t - 5t^2', id: 'h'}, {draw: {fn: '20x-5x^2', domain: [0, 4], id: 'c', color: 'blue'}}]},
          {say: 'Higher than fifteen. Draw the line at fifteen, and write the inequality.',
            do: [{draw: {fn: '15', id: 'l', color: 'yellow', label: '$h = 15$', labelAt: 4.4}}, {math: '20t - 5t^2 > 15', id: 'i'}]},
          {say: 'Everything to one side, with t squared positive. The sign now says less than. Divide by five.',
            do: [{math: '5t^2 - 20t + 15 < 0', id: 'm'}, {math: 't^2 - 4t + 3 < 0', id: 'd'}]},
          {say: 'Factorise: t minus one, times t minus three. The roots are one and three.',
            do: [{math: '(t - 1)(t - 3) < 0', id: 'f'}, {draw: [{point: [1, 15], color: 'pink'}, {point: [3, 15], color: 'pink'}]}]},
          {say: 'Between the roots. The ball is higher than fifteen metres from one second to three seconds.',
            do: [{draw: {seg: [[1, 15], [3, 15]], id: 'dur', color: 'green', label: '$2$ s', anchor: 'n'}}, {math: '1 < t < 3', id: 'ans'}, {box: 'ans'}]},
          {say: 'The question asks how long, so subtract: two seconds. Always answer the question asked.',
            do: [{text: '$3 - 1 = 2$ seconds', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-4, 5, -8, 6], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Recap. Zero on one side, factorise, find the roots, and sketch the smile.',
            do: [{title: 'Recap'}, {draw: [{fn: 'x^2-x-6', color: 'blue'}, {point: [-2, 0], color: 'pink'}, {point: [3, 0], color: 'pink'}]}]},
          {say: 'Less than zero means between the roots: one statement.',
            do: [{draw: {shade: {fn: 'x^2-x-6', from: -2, to: 3}, color: 'green'}}, {math: '< 0:\\ -2 < x < 3', id: 'a'}]},
          {say: 'Greater than zero means outside the roots: two statements joined by or.',
            do: [{math: '> 0:\\ x < -2 \\ \\text{or}\\ x > 3', id: 'b'}]},
          {say: 'And for a disguised quadratic: substitute, solve, then square root, rejecting any negative value.',
            do: [{text: 'Let $u = x^2$. Solve for $u$, then $x = \\pm\\sqrt{u}$ (only if $u \\ge 0$).', tone: 'accent'}]}
        ]
      }
    ]
  }
};
