// Quadratic functions and the discriminant (0606 Additional Maths 2.1–2.3): the maximum or minimum value of
// ax² + bx + c by completing the square, the range of a quadratic on a restricted domain, and the conditions on
// the discriminant b² − 4ac for two, equal or no real roots, including parameter problems and a line that
// intersects, touches (tangent) or misses a curve. Solving quadratics, the formula and inequalities in k
// beyond simple linear conditions are left to quadratics / quad-inequalities.
import {tex, plain, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** s(x − h)² + k as TeX, e.g. -2(x + 3)^2 - 5. */
const vertexForm = (s, h, k) => {
  const inner = `x${tex.signed(-h)}`;
  const lead = s === 1 ? '' : s === -1 ? '-' : `${s}`;
  return `${lead}(${inner})^{2}${tex.signed(k)}`;
};
/** Coefficients of s(x − h)² + k expanded. */
const expand = (s, h, k) => [s, -2 * s * h, s * h * h + k];
const quadTex = ([a, b, c]) => tex.poly([a, b, c]);
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/** Spaced operator and magnitude, e.g. op(-12) gives '- 12'. */
const op = n => `${n < 0 ? '-' : '+'} ${tex.num(Math.abs(n))}`;
const rootWord = n => (n === 2 ? 'there are two distinct real roots' : n === 1 ? 'there is one repeated real root' : 'there are no real roots');

export default {
  id: 'quad-parameters',
  title: 'Quadratic functions and the discriminant',
  unit: 'quadratic',
  tier: 'additional',
  requires: ['quadratics', 'function-range'],
  syllabus: {'0606': ['2.1', '2.2', '2.3']},
  summary: 'Find the highest or lowest point of a quadratic, work out its range, and use the discriminant to find unknown values when a graph touches or misses a line.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'The greatest profit, the smallest cost, the largest area you can fence: all of them are the turning point of a quadratic. And whether a path of a ball ever reaches a wall comes down to one number, the discriminant.',
    sections: [
      {
        title: 'The turning point by completing the square',
        body: [
          'Write the quadratic as $a(x + p)^2 + q$. A squared bracket is never negative, so $(x + p)^2$ is smallest, exactly $0$, when $x = -p$. At that point $y = q$.',
          'So the **turning point** is $(-p, q)$. If $a > 0$ the curve is a U shape and $q$ is the **minimum** value; if $a < 0$ it is an upside-down U and $q$ is the **maximum** value.',
          'For $x^2 - 6x + 11$: half of $-6$ is $-3$, so $x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$. The minimum value is $2$, at $x = 3$.'
        ],
        formula: 'a(x + p)^2 + q \\;\\Rightarrow\\; \\text{turning point } (-p,\\, q)',
        tip: 'The sign inside the bracket flips: $(x - 3)^2$ has its turning point at $x = +3$. Check by asking which $x$ makes the bracket zero.'
      },
      {
        title: 'Range on a restricted domain',
        body: [
          'If the question limits $x$ (for example $0 \\le x \\le 5$), the curve is only drawn between those values. The turning point counts only if its $x$-value is **inside** the domain.',
          'Work out $f(x)$ at both ends of the domain as well. The least and greatest values of $f$ are the smallest and largest of: the turning point (if inside) and the two end values.'
        ],
        tip: 'Sketch the curve and mark the domain. If the turning point is outside, the curve only goes up (or only down) across your piece, so the answer is at the ends.'
      },
      {
        title: 'The discriminant: how many roots?',
        body: [
          'The roots of $ax^2 + bx + c = 0$ come from the formula $x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$. The part under the root, $D = b^2 - 4ac$, is the **discriminant**: it tells you what the root will do.',
          '$D > 0$: two different real roots (the curve crosses the $x$-axis twice). $D = 0$: one repeated root (the curve just touches the axis). $D < 0$: no real roots, because you cannot take the square root of a negative number (the curve misses the axis).',
          'Parameter problems: if an equation contains an unknown such as $k$, write $D$ in terms of $k$ and use the condition that the question gives you.'
        ],
        formula: 'D = b^2 - 4ac',
        tip: 'Write down $a$, $b$ and $c$ (with their signs) before you substitute. A negative $b$ goes in brackets: $b^2 = (-6)^2 = 36$.'
      },
      {
        title: 'A line and a curve',
        body: [
          'To find where a line meets a curve, set their $y$-values equal. Move everything to one side to get a quadratic equal to $0$.',
          'Then use the discriminant of **that** quadratic: $D > 0$ means the line cuts the curve twice, $D = 0$ means it **touches** it at one point (it is a **tangent**), and $D < 0$ means it misses the curve completely.'
        ],
        tip: 'Always collect all terms on one side before reading $a$, $b$, $c$. The line contributes to $b$ and $c$.'
      }
    ],
    keyFacts: [
      {label: 'Turning point', tex: 'y = a(x + p)^2 + q \\;\\Rightarrow\\; (-p,\\, q)'},
      {label: 'Minimum or maximum', tex: 'a > 0:\\ \\text{minimum } q;\\quad a < 0:\\ \\text{maximum } q'},
      {label: 'Discriminant', tex: 'D = b^2 - 4ac'},
      {label: 'Number of real roots', tex: 'D > 0:\\ 2;\\quad D = 0:\\ 1 \\text{ (repeated)};\\quad D < 0:\\ 0'},
      {label: 'Line meets curve', tex: 'D > 0 \\text{ cuts};\\ D = 0 \\text{ tangent};\\ D < 0 \\text{ misses}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Turning point and range',
      level: 1,
      question: 'Express $f(x) = -x^2 + 4x + 1$ in the form $a(x + p)^2 + q$. Hence find the greatest value of $f(x)$ and the range of $f$ for $0 \\le x \\le 5$.',
      steps: [
        {text: 'Take out the $-1$ from the $x$ terms so that the squared term has coefficient $1$ inside the bracket.', tex: 'f(x) = -(x^2 - 4x) + 1'},
        {text: 'Complete the square inside the bracket: half of $-4$ is $-2$, so add and subtract $(-2)^2 = 4$.', tex: 'f(x) = -\\left[(x - 2)^2 - 4\\right] + 1'},
        {text: 'The minus sign multiplies the whole bracket, including the $-4$, which becomes $+4$.', tex: 'f(x) = -(x - 2)^2 + 5'},
        {text: '$a = -1$ is negative, so the curve is an upside-down U: the turning point is a maximum at $(2, 5)$. The greatest value is $5$.'},
        {text: '$x = 2$ is inside $0 \\le x \\le 5$, so the greatest value is $5$. For the least value, check both ends, as the curve goes down on either side of the peak.', tex: 'f(0) = 1,\\quad f(5) = -25 + 20 + 1 = -4'},
        {text: 'The lower of the two end values is the least value of $f$.', tex: '-4 \\le f(x) \\le 5'}
      ],
      answer: '$f(x) = -(x - 2)^2 + 5$, greatest value $5$, range $-4 \\le f(x) \\le 5$'
    },
    {
      title: 'Finding an unknown with the discriminant',
      level: 2,
      question: 'Find the values of $k$ for which the equation $kx^2 - 6x + 3 = 0$ has two distinct real roots.',
      steps: [
        {text: 'Identify the coefficients, keeping signs. The equation is a quadratic only if $k \\ne 0$.', tex: 'a = k,\\quad b = -6,\\quad c = 3'},
        {text: 'Two distinct real roots means the discriminant is positive.', tex: 'b^2 - 4ac > 0'},
        {text: 'Substitute, putting the negative $b$ in brackets.', tex: '(-6)^2 - 4(k)(3) > 0'},
        {text: 'Simplify, then rearrange as a linear inequality.', tex: '36 - 12k > 0 \\;\\Rightarrow\\; 36 > 12k'},
        {text: 'Divide by the positive number $12$, so the inequality sign stays the same. Do not forget that $k = 0$ is not allowed.', tex: 'k < 3,\\ k \\ne 0'}
      ],
      answer: '$k < 3$ and $k \\ne 0$'
    },
    {
      title: 'A tangent to a curve',
      level: 3,
      question: 'The line $y = 2x + k$ is a tangent to the curve $y = x^2 - 2x + 3$. Find the value of $k$ and the coordinates of the point where the line touches the curve.',
      steps: [
        {text: 'At a point where they meet, the $y$-values are equal, so set the two expressions equal.', tex: 'x^2 - 2x + 3 = 2x + k'},
        {text: 'Move everything to one side so that the quadratic equals $0$. Now the line has changed $b$ and $c$.', tex: 'x^2 - 4x + (3 - k) = 0'},
        {text: 'A tangent touches the curve at exactly one point, so this equation has a repeated root: $D = 0$.', tex: '(-4)^2 - 4(1)(3 - k) = 0'},
        {text: 'Expand the bracket carefully: $-4 \\times (-k)$ is $+4k$.', tex: '16 - 12 + 4k = 0 \\;\\Rightarrow\\; 4 + 4k = 0'},
        {text: 'Solve for $k$.', tex: 'k = -1'},
        {text: 'For the point of contact, solve the repeated root. With $a = 1$, $b = -4$ the root is $x = -b/(2a) = 2$. Then use the line to find $y$.', tex: 'x = 2,\\quad y = 2(2) - 1 = 3'},
        {text: 'Check in the curve: $2^2 - 2(2) + 3 = 3$. Both agree, so the point is $(2, 3)$.'}
      ],
      answer: '$k = -1$, point of contact $(2, 3)$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$x^2 + 6x + 1 = (x + 3)^2 + 1$, so the minimum is at $(3, 1)$.',
      right: '$x^2 + 6x + 1 = (x + 3)^2 - 9 + 1 = (x + 3)^2 - 8$, so the turning point is $(-3, -8)$.',
      why: 'Expanding $(x + 3)^2$ gives $x^2 + 6x + 9$, which has an extra $9$: you must subtract it. And the bracket $(x + 3)$ is zero when $x = -3$, not $3$. Test it: at $x = -3$, $9 - 18 + 1 = -8$.'
    },
    {
      wrong: 'Least value of $x^2 - 4x + 1$ for $3 \\le x \\le 6$: $(x - 2)^2 - 3$, so the least value is $-3$.',
      right: '$x = 2$ is outside the domain. $f(3) = -2$ and $f(6) = 13$, so the least value is $-2$.',
      why: 'The minimum of the whole curve only counts if its $x$-value is in the domain. On $3 \\le x \\le 6$ the curve is only rising, so the least value is at the left end.'
    },
    {
      wrong: 'Tangent to $y = x^2 - 4x + 3$: $y = 2x + k$. "$b = -4$, $c = 3$, so $16 - 12 = 0$." (no $k$ at all)',
      right: '$x^2 - 4x + 3 = 2x + k \\Rightarrow x^2 - 6x + (3 - k) = 0$, so $36 - 4(3 - k) = 0$ and $k = -6$.',
      why: 'The discriminant must come from the equation with everything on one side. Using the curve alone ignores the line, so the unknown $k$ never appears.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'Write down the minimum value of $y = (x - 2)^2 + 5$.',
      answer: {type: 'number', value: 5},
      hint: 'A squared bracket is never negative. What is the smallest it can be?',
      solution: ['$(x - 2)^2 \\ge 0$, with equality when $x = 2$.', 'So the minimum of $y$ is $0 + 5 = 5$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Write down the coordinates of the turning point of $y = (x + 3)^2 - 7$.',
      answer: {type: 'point', value: [-3, -7]},
      hint: 'Which value of $x$ makes the bracket equal to zero?',
      solution: ['The bracket $(x + 3)$ is zero when $x = -3$.', 'Then $y = 0 - 7 = -7$, so the turning point is $(-3, -7)$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'Calculate the value of the discriminant $b^2 - 4ac$ for $2x^2 - 3x - 4 = 0$.',
      answer: {type: 'number', value: 41},
      hint: 'Here $a = 2$, $b = -3$ and $c = -4$. Be careful with the signs.',
      solution: ['$b^2 - 4ac = (-3)^2 - 4(2)(-4)$', '$= 9 + 32 = 41$']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'How many real roots does $x^2 + 4x + 9 = 0$ have?',
      answer: {type: 'mcq', choices: ['Two distinct real roots', 'One repeated root', 'No real roots'], correct: 2,
        why: {0: 'Check the discriminant: $16 - 36 = -20$. It is negative, so there are not two roots.',
              1: 'A repeated root needs $D = 0$, but $D = 4^2 - 4(1)(9) = -20$.'}},
      hint: 'Work out $b^2 - 4ac$ and look at its sign.',
      solution: ['$D = 4^2 - 4(1)(9) = 16 - 36 = -20$.', '$D < 0$, so there are no real roots.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'Given that $x^2 - 6x + 5 = (x - 3)^2 + q$, find the value of $q$.',
      answer: {type: 'number', value: -4},
      hint: 'Expand $(x - 3)^2$ and compare the constant terms.',
      solution: ['$(x - 3)^2 = x^2 - 6x + 9$.', 'So $x^2 - 6x + 5 = (x - 3)^2 - 9 + 5 = (x - 3)^2 - 4$, giving $q = -4$.']},

    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'The equation $x^2 + 8x + k = 0$ has equal roots. Find the value of $k$.',
      answer: {type: 'number', value: 16},
      hint: 'Equal roots means the discriminant is zero. Here $a = 1$ and $b = 8$.',
      solution: ['$b^2 - 4ac = 64 - 4k = 0$', '$4k = 64$, so $k = 16$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'The function is $f(x) = x^2 - 4x + 1$ for $0 \\le x \\le 5$. Find the least and greatest values of $f(x)$.',
      answer: {type: 'set', values: [-3, 6]},
      hint: 'Complete the square for the turning point, then check whether it is inside the domain and evaluate both ends.',
      solution: ['$f(x) = (x - 2)^2 - 3$, so the minimum is $-3$ at $x = 2$, inside the domain.', '$f(0) = 1$ and $f(5) = 25 - 20 + 1 = 6$.', 'Least value $-3$, greatest value $6$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Find the coordinates of the maximum point of $y = 3 + 4x - x^2$.',
      answer: {type: 'point', value: [2, 7]},
      hint: 'Write $y = -(x^2 - 4x) + 3$, then complete the square inside the bracket.',
      solution: ['$y = -(x^2 - 4x) + 3 = -[(x - 2)^2 - 4] + 3$', '$= -(x - 2)^2 + 7$', 'The maximum is at $(2, 7)$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Find the values of $k$ for which $x^2 - 6x + k = 0$ has two distinct real roots.',
      answer: {type: 'mcq', choices: ['$k < 9$', '$k > 9$', '$k = 9$', '$k < -9$'], correct: 0,
        why: {1: 'That is the condition for no real roots. Two roots needs $D > 0$, i.e. $36 - 4k > 0$.',
              2: 'That gives $D = 0$: one repeated root, not two distinct roots.',
              3: 'A minus sign has crept in. $b^2 = (-6)^2 = 36$ is positive, so $36 - 4k > 0$ gives $k < 9$, not a negative bound.'}},
      hint: 'Two distinct real roots means $b^2 - 4ac > 0$.',
      solution: ['$D = (-6)^2 - 4(1)(k) = 36 - 4k$.', '$36 - 4k > 0$, so $4k < 36$ and $k < 9$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'The equation $kx^2 + 6x + 3 = 0$ has equal roots. Find the value of $k$.',
      answer: {type: 'number', value: 3},
      hint: 'Here $a = k$, $b = 6$, $c = 3$. Set the discriminant equal to zero.',
      solution: ['$b^2 - 4ac = 36 - 12k = 0$', '$k = 3$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'How many times does the line $y = 2x - 5$ meet the curve $y = x^2 - 2x$? (Give $0$, $1$ or $2$.)',
      figure: grid([-2, 6, -3, 8], [{fn: 'x^2-2x', color: 'blue', label: '$y = x^2 - 2x$'}, {fn: '2x-5', color: 'orange', label: '$y = 2x - 5$'}]),
      answer: {type: 'number', value: 0},
      hint: 'Set the two $y$ expressions equal, collect on one side and look at the discriminant.',
      solution: ['$x^2 - 2x = 2x - 5 \\Rightarrow x^2 - 4x + 5 = 0$.', '$D = (-4)^2 - 4(1)(5) = 16 - 20 = -4 < 0$.', 'No real roots: the line never meets the curve, so $0$ times.']},

    // ---- Level 3
    {id: 'q12', level: 3, calc: false,
      prompt: 'The line $y = 2x + k$ is a tangent to the curve $y = x^2 - 2x + 3$. Find the value of $k$.',
      answer: {type: 'number', value: -1},
      hint: 'Set the expressions equal, put everything on one side and make the discriminant zero.',
      solution: ['$x^2 - 2x + 3 = 2x + k \\Rightarrow x^2 - 4x + (3 - k) = 0$.', '$D = 16 - 4(3 - k) = 4 + 4k = 0$.', '$k = -1$.']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'The equation $x^2 + 2kx + (k + 6) = 0$ has no real roots. Which of these gives the possible values of $k$?',
      answer: {type: 'mcq', choices: ['$-2 < k < 3$', '$k < -2$ or $k > 3$', '$-3 < k < 2$', '$k < 3$'], correct: 0,
        why: {1: 'That is the "outside" region, where $D > 0$. No real roots needs $D < 0$, which is the "between" region of the quadratic in $k$.',
              2: 'The roots of $k^2 - k - 6 = 0$ are $3$ and $-2$, not $-3$ and $2$. Check: $(k - 3)(k + 2) = k^2 - k - 6$.',
              3: 'This ignores the other boundary. $k = -3$ gives $D = 4(9) - 4(3) = 24 > 0$, so there are real roots.'}},
      hint: 'Here $a = 1$, $b = 2k$, $c = k + 6$. You need $D < 0$, which gives a quadratic inequality in $k$.',
      solution: ['$D = (2k)^2 - 4(1)(k + 6) = 4k^2 - 4k - 24$.', '$D < 0 \\Rightarrow k^2 - k - 6 < 0 \\Rightarrow (k - 3)(k + 2) < 0$.', 'The expression is negative between the roots, so $-2 < k < 3$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'Given that $f(x) = 3 + 4x - x^2$, find the least and greatest values of $f(x)$ for $3 \\le x \\le 6$.',
      answer: {type: 'set', values: [-9, 6]},
      hint: 'The coefficient of $x^2$ is negative. Complete the square, then decide whether the turning point is inside the domain.',
      solution: ['$f(x) = -(x - 2)^2 + 7$: a maximum of $7$ at $x = 2$, which is outside $3 \\le x \\le 6$, so ignore it.', '$f(3) = 3 + 12 - 9 = 6$ and $f(6) = 3 + 24 - 36 = -9$.', 'The curve only falls across the domain: least value $-9$, greatest value $6$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'The curve $y = x^2 + kx + 9$ touches the $x$-axis, and $k > 0$. Find the value of $k$.',
      answer: {type: 'number', value: 6},
      hint: 'Touching the axis means one repeated root, so $D = 0$. Then use $k > 0$ to choose between the two values.',
      solution: ['$D = k^2 - 4(1)(9) = k^2 - 36 = 0$, so $k = 6$ or $k = -6$.', 'Since $k > 0$, $k = 6$.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'A rectangular pen is made from $40$ m of fencing along all four sides. Its width is $x$ m, so its area is $A = x(20 - x)$ m². Find the greatest possible area.',
      answer: {type: 'number', value: 100, unit: 'm²'},
      hint: 'Expand $x(20 - x)$ and complete the square, remembering the minus sign in front of $x^2$.',
      solution: ['$A = 20x - x^2 = -(x^2 - 20x) = -[(x - 10)^2 - 100]$', '$A = 100 - (x - 10)^2$, which is greatest when $x = 10$.', 'Greatest area $= 100$ m².']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Turning point of a(x − h)² + k read straight from the bracket
      id: 'g-turning', level: 1,
      make(r) {
        const s = r.pick([1, 1, 2, -1, -2, 3]);
        const h = r.nonzero(-7, 7), k = r.nonzero(-9, 9);
        const form = vertexForm(s, h, k), type = s > 0 ? 'minimum' : 'maximum';
        const letter = r.pick(['y', 'f(x)', 'y']);
        const lhs = letter === 'f(x)' ? 'f(x)' : 'y';
        return {
          level: 1, calc: false,
          prompt: `The curve $${lhs} = ${form}$ has a ${type} point. Write down its coordinates.`,
          answer: {type: 'point', value: [h, k]},
          hint: 'Which value of $x$ makes the bracket zero? Then work out $y$ at that point.',
          solution: [`The bracket $(x${tex.signed(-h)})$ is zero when $x = ${tex.num(h)}$.`, `Then the squared term is $0$, so $y = ${tex.num(k)}$.`, `The ${type} point is $${pt(h, k)}$.`]
        };
      }
    },
    {
      // Evaluating the discriminant
      id: 'g-disc', level: 1,
      make(r) {
        const a = r.pick([1, 1, 2, 3, 4]), b = r.nonzero(-9, 9), c = r.nonzero(-6, 6);
        const D = b * b - 4 * a * c;
        const poly = tex.poly([a, b, c]);
        return {
          level: 1, calc: false,
          prompt: `Calculate the value of the discriminant $b^2 - 4ac$ for the equation $${poly} = 0$.`,
          answer: {type: 'number', value: D},
          hint: `Write down $a$, $b$ and $c$ with their signs first: $a = ${a}$, $b = ${tex.num(b)}$, $c = ${tex.num(c)}$.`,
          solution: [`$b^2 - 4ac = ${par(b)}^2 - 4(${a})(${tex.num(c)})$`, `$= ${b * b} ${op(-4 * a * c)} = ${D}$`]
        };
      }
    },
    {
      // How many real roots? (sign of the discriminant)
      id: 'g-count', level: 1,
      make(r) {
        const want = r.pick([0, 1, 2]);
        let a, b, c;
        if (want === 1) {
          a = r.pick([1, 1, 2, 3]); const m = r.nonzero(-6, 6);
          b = 2 * a * m; c = a * m * m;
        } else {
          do { a = r.pick([1, 1, 2, 3]); b = r.nonzero(-9, 9); c = r.nonzero(-9, 9); } while (Math.sign(b * b - 4 * a * c) !== (want === 2 ? 1 : -1));
        }
        const D = b * b - 4 * a * c;
        const poly = tex.poly([a, b, c]);
        return {
          level: 1, calc: false,
          prompt: `How many real roots does $${poly} = 0$ have? (Give $0$, $1$ or $2$.)`,
          answer: {type: 'number', value: want},
          hint: 'Work out $b^2 - 4ac$. A positive value gives two roots, zero gives one, a negative value gives none.',
          solution: [`$D = ${par(b)}^2 - 4(${a})(${tex.num(c)}) = ${D}$`, `$D ${D > 0 ? '> 0' : D === 0 ? '= 0' : '< 0'}$, so ${rootWord(want)}: ${want}.`]
        };
      }
    },
    {
      // Greatest or least value of an expanded quadratic by completing the square
      id: 'g-extreme', level: 2,
      make(r) {
        let s, h, k, c, c2;
        do {
          s = r.pick([1, 1, -1]); h = r.nonzero(-6, 6); k = r.nonzero(-9, 9);
          c = s * h * h + k;
          c2 = k - h * h;
        } while (c === 0 || c2 === 0);
        const coefs = expand(s, h, k), poly = quadTex(coefs), p = -h;
        const type = s > 0 ? 'minimum' : 'maximum';
        const sol = s > 0
          ? [`$f(x) = (x${tex.signed(p)})^{2} ${op(-p * p)} ${op(c)}$`, `$f(x) = (x${tex.signed(p)})^{2} ${op(k)}$`]
          : [`$f(x) = -(x^{2} ${op(-2 * h)}x) ${op(c2)}$`, `$f(x) = -\\left[(x${tex.signed(p)})^{2} ${op(-h * h)}\\right] ${op(c2)} = -(x${tex.signed(p)})^{2} ${op(k)}$`];
        return {
          level: 2, calc: false,
          prompt: `Find the ${type} value of $f(x) = ${poly}$ by completing the square.`,
          answer: {type: 'number', value: k},
          hint: s > 0 ? 'Half of the coefficient of $x$ goes in the bracket; subtract its square to compensate.' : 'Take a factor of $-1$ out of the $x^2$ and $x$ terms first, then complete the square inside the bracket.',
          solution: [...sol, `The ${type} value is $${tex.num(k)}$ (at $x = ${tex.num(h)}$).`]
        };
      }
    },
    {
      // Unknown coefficient from "equal roots"
      id: 'g-equal', level: 2,
      make(r) {
        const v = r.pick(['A', 'B', 'C']);
        if (v === 'A') {
          const m = r.nonzero(-6, 6), b = 2 * m;
          return {
            level: 2, calc: false,
            prompt: `The equation $x^2 ${op(b)}x + k = 0$ has equal roots. Find the value of $k$.`,
            answer: {type: 'number', value: m * m},
            hint: 'Equal roots means the discriminant is zero.',
            solution: [`$b^2 - 4ac = ${par(b)}^2 - 4(1)(k) = ${b * b} - 4k = 0$`, `$4k = ${b * b}$, so $k = ${m * m}$.`]
          };
        }
        if (v === 'B') {
          const c = r.int(1, 4), t = r.int(1, 3), b = r.pick([1, -1]) * 2 * c * t, k = c * t * t;
          return {
            level: 2, calc: false,
            prompt: `The equation $kx^2 ${op(b)}x + ${c} = 0$ has equal roots. Find the value of $k$.`,
            answer: {type: 'number', value: k},
            hint: 'Equal roots means the discriminant is zero. Here $a = k$.',
            solution: [`$b^2 - 4ac = ${par(b)}^2 - 4(k)(${c}) = ${b * b} - ${4 * c}k = 0$`, `$${4 * c}k = ${b * b}$, so $k = ${k}$.`]
          };
        }
        const m = r.int(1, 6), c = m * m;
        return {
          level: 2, calc: false,
          prompt: `The equation $x^2 + kx + ${c} = 0$ has equal roots. Find the two possible values of $k$.`,
          answer: {type: 'set', values: [2 * m, -2 * m]},
          hint: 'Set the discriminant to zero. You will get $k^2 = $ a number, which has two square roots.',
          solution: [`$b^2 - 4ac = k^2 - 4(1)(${c}) = k^2 - ${4 * c} = 0$`, `$k^2 = ${4 * c}$, so $k = ${2 * m}$ or $k = ${-2 * m}$.`]
        };
      }
    },
    {
      // Least and greatest values on a restricted domain
      id: 'g-range', level: 2,
      make(r) {
        let s, h, k, c, c2, p, q;
        do {
          s = r.pick([1, 1, -1]); h = r.nonzero(-5, 5); k = r.nonzero(-8, 8);
          c = s * h * h + k; c2 = k - h * h;
          p = r.int(h - 5, h + 3); q = p + r.int(3, 7);
        } while (c === 0 || c2 === 0);
        const f = x => s * (x - h) * (x - h) + k;
        const inside = p <= h && h <= q;
        const vals = [f(p), f(q), ...(inside ? [k] : [])];
        const lo = Math.min(...vals), hi = Math.max(...vals);
        const coefs = expand(s, h, k), poly = quadTex(coefs);
        return {
          level: 2, calc: false,
          prompt: `The function $f(x) = ${poly}$ is defined for $${p} \\le x \\le ${q}$. Find the least and greatest values of $f(x)$.`,
          answer: {type: 'set', values: [lo, hi]},
          hint: 'Complete the square to find the turning point, decide whether its $x$-value is inside the domain, then work out $f$ at both ends.',
          solution: [
            `$f(x) = ${vertexForm(s, h, k)}$, so the turning point is $${pt(h, k)}$, a ${s > 0 ? 'minimum' : 'maximum'}.`,
            inside ? `$x = ${tex.num(h)}$ is inside the domain, so the turning point counts.` : `$x = ${tex.num(h)}$ is outside $${p} \\le x \\le ${q}$, so ignore it and use the ends.`,
            `$f(${p}) = ${tex.num(f(p))}$ and $f(${q}) = ${tex.num(f(q))}$.`,
            `Least value $${tex.num(lo)}$, greatest value $${tex.num(hi)}$.`
          ]
        };
      }
    },
    {
      // Line tangent to a curve: find k
      id: 'g-tangent', level: 3,
      make(r) {
        let b, m, c;
        do { b = 2 * r.nonzero(-4, 4); m = 2 * r.nonzero(-3, 3); c = r.nonzero(-6, 8); } while (b === m);
        const d = b - m;
        const k = c - (d * d) / 4;
        const curve = tex.poly([1, b, c]), line = `${tex.coef(m, 'x', true)} + k`;
        return {
          level: 3, calc: false,
          prompt: `The line $y = ${line}$ is a tangent to the curve $y = ${curve}$. Find the value of $k$.`,
          answer: {type: 'number', value: k},
          hint: 'Set the two expressions equal and collect all terms on one side. A tangent means the discriminant is zero.',
          solution: [
            `$${curve} = ${line} \\Rightarrow x^{2} ${d < 0 ? '-' : '+'} ${tex.coef(Math.abs(d), 'x', true)} ${op(c)} - k = 0$`,
            `$D = ${par(d)}^2 - 4(1)(${tex.num(c)} - k) = 0$`,
            `$4k = 4(${tex.num(c)}) - ${par(d)}^2 = ${4 * c - d * d}$`,
            `$k = ${tex.num(k)}$`
          ]
        };
      }
    },
    {
      // Smallest integer k for no real roots
      id: 'g-noroots', level: 3,
      make(r) {
        const a = r.pick([1, 2, 3]), b = r.pick([1, -1]) * r.int(3, 9);
        const num = b * b, den = 4 * a, bound = num / den;
        const ans = Math.floor(bound) + 1;
        const lead = a === 1 ? '' : `${a}`;
        return {
          level: 3, calc: false,
          prompt: `Find the smallest integer value of $k$ for which the equation $${lead}x^2 ${op(b)}x + k = 0$ has no real roots.`,
          answer: {type: 'number', value: ans},
          hint: 'No real roots means $b^2 - 4ac < 0$. Solve the inequality for $k$, then take the next whole number above the boundary.',
          solution: [
            `$D = ${par(b)}^2 - 4(${a})(k) = ${num} - ${den}k < 0$`,
            `$k > \\dfrac{${num}}{${den}} ${Number.isInteger(bound * 100) ? '=' : '\\approx'} ${roundTo(bound, 4)}$`,
            Number.isInteger(bound) ? `If $k = ${bound}$ then $D = 0$ (a repeated root), which is not allowed, so the smallest integer is $${ans}$.` : `The smallest integer greater than $${roundTo(bound, 4)}$ is $${ans}$.`
          ]
        };
      }
    },
    {
      // Greatest area by completing the square
      id: 'g-area', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const t = r.int(3, 15), P = 4 * t;
          return {
            level: 3, calc: false,
            prompt: `A rectangular pen is made from $${P}$ m of fencing along all four sides. Its width is $x$ m, so its area is $A = x(${2 * t} - x)$ m². Find the greatest possible area.`,
            answer: {type: 'number', value: t * t, unit: 'm²'},
            hint: 'Expand the bracket and complete the square, taking care with the minus sign in front of $x^2$.',
            solution: [`$A = ${2 * t}x - x^2 = -(x^2 - ${2 * t}x) = -\\left[(x - ${t})^2 - ${t * t}\\right]$`, `$A = ${t * t} - (x - ${t})^2$, which is greatest when $x = ${t}$.`, `Greatest area $= ${t * t}$ m².`]
          };
        }
        const t = r.int(1, 9), L = 8 * t;
        return {
          level: 3, calc: false,
          prompt: `A farmer uses a wall as one side of a rectangular field and $${L}$ m of fencing for the other three sides. The two sides at right angles to the wall are $x$ m long, so the area is $A = x(${L} - 2x)$ m². Find the greatest possible area.`,
          answer: {type: 'number', value: 8 * t * t, unit: 'm²'},
          hint: 'Expand, take out the factor $-2$ and complete the square.',
          solution: [`$A = ${L}x - 2x^2 = -2(x^2 - ${4 * t}x) = -2\\left[(x - ${2 * t})^2 - ${4 * t * t}\\right]$`, `$A = ${8 * t * t} - 2(x - ${2 * t})^2$, greatest when $x = ${2 * t}$.`, `Greatest area $= ${8 * t * t}$ m².`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running example: y = x² − 6x + 11 = (x − 3)² + 2, turning point (3, 2). Curve blue, turning point pink,
  // lines orange/yellow.
  video: {
    scenes: [
      {
        chapter: 'Why it matters',
        layout: 'split',
        figure: {view: [-1, 8, -2, 12], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'The profit of a shop, the height of a ball, the area of a pen. Each follows a quadratic, and we want its highest or lowest value.',
            do: [{title: 'Turning points and roots'}, {draw: {fn: 'x^2-6x+11', id: 'curve', color: 'blue', label: '$y = x^2 - 6x + 11$'}}]},
          {say: 'That value sits at the turning point. On this curve, it is the lowest point.',
            do: [{draw: {point: [3, 2], id: 'tp', color: 'pink', label: '$(3, 2)$', anchor: 'n'}}]},
          {say: 'Today we find that point exactly, and then count the roots using the discriminant.',
            do: [{list: ['Find the turning point', 'Find a range', 'Count the roots']}]}
        ]
      },
      {
        chapter: 'Completing the square',
        layout: 'split',
        figure: {view: [-1, 8, -8, 12], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Take y equals x squared minus six x plus eleven. Complete the square: halve the six to get three.',
            do: [{title: 'Completing the square'}, {math: 'y = x^2 - 6x + 11', id: 'q'}, {math: '= (x - 3)^2 - 9 + 11', id: 's1', note: 'take away the $9$ we added'},
              {draw: {fn: 'a(x-3)^2+2', params: {a: 1}, id: 'curve', color: 'blue'}}]},
          {say: 'Tidy up. That is x minus three, all squared, plus two.',
            do: [{math: '= (x - 3)^2 + 2', id: 'ans'}]},
          {say: 'A square is never negative, so it is smallest when it is zero. That happens when x is three.',
            do: [{text: '$(x - 3)^2 \\ge 0$, zero when $x = 3$', id: 't1'}]},
          {say: 'So the lowest y is two, at the point three, two. The bracket gives you x; the number on the end is y.',
            do: [{draw: {point: [3, 2], id: 'tp', color: 'pink', label: '$(3, 2)$', anchor: 'n'}}, {math: '\\text{minimum } (3,\\ 2)', id: 'min'}, {box: 'min'}]},
          {say: 'Put a minus sign in front of the bracket and the curve flips over. Now two is the highest point: a maximum.',
            do: [{animate: {id: 'curve', to: {params: {a: -1}}, dur: 2}}, {fade: 'min'}, {text: '$a < 0$: a maximum', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Range on a domain',
        layout: 'split',
        figure: {view: [-1, 8, -2, 20], axes: true, grid: true, ticks: [1, 4], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now restrict x. Let f of x be x squared minus six x plus eleven, for x from nought to five.',
            do: [{title: 'Range on a domain'}, {math: 'f(x) = x^2 - 6x + 11', id: 'f'}, {math: '0 \\le x \\le 5', id: 'dom'},
              {draw: {fn: 'x^2-6x+11', domain: [0, 5], id: 'c1', color: 'blue'}}]},
          {say: 'The turning point, at x equals three, is inside the domain. So the least value is two.',
            do: [{draw: {point: [3, 2], id: 'tp', color: 'pink', label: '$(3, 2)$', anchor: 'n'}}, {text: 'turning point inside: least value $2$', tone: 'good'}]},
          {say: 'The curve is highest at an end. At nought it is eleven; at five it is six. So the greatest value is eleven.',
            do: [{draw: [{point: [0, 11], id: 'e1', color: 'yellow', label: '$11$', anchor: 'e'}, {point: [5, 6], id: 'e2', color: 'yellow', label: '$6$', anchor: 'e'}]}]},
          {say: 'The range is f of x from two up to eleven.',
            do: [{math: '2 \\le f(x) \\le 11', id: 'r1'}, {box: 'r1'}]},
          {say: 'Now try x from four to seven. The turning point, at three, is outside the domain.',
            do: [{clear: 'all'}, {title: 'Turning point outside'}, {math: '4 \\le x \\le 7', id: 'dom2'},
              {draw: [{fn: 'x^2-6x+11', domain: [4, 7], id: 'c2', color: 'blue'}, {point: [4, 3], id: 'a', color: 'yellow', label: '$3$', anchor: 'w'}, {point: [7, 18], id: 'b', color: 'yellow', label: '$18$', anchor: 'w'}]}]},
          {say: 'Here the curve only climbs. The least value is at four, which is three. The greatest is at seven, which is eighteen.',
            do: [{math: 'f(4) = 3,\\quad f(7) = 18', id: 'ends'}, {math: '3 \\le f(x) \\le 18', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'The discriminant',
        layout: 'split',
        figure: {view: [-1, 6, -3, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Where does a curve cross the x axis? Where a x squared plus b x plus c equals zero.',
            do: [{title: 'The discriminant'}, {math: 'ax^2 + bx + c = 0', id: 'eq'}, {draw: {fn: 'x^2-4x+k', params: {k: 3}, id: 'cv', color: 'blue'}}]},
          {say: 'Look under the square root in the quadratic formula. That part, b squared minus four a c, is the discriminant.',
            do: [{math: 'x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}', id: 'form'}, {math: 'D = b^2 - 4ac', id: 'D'}, {box: 'D'}]},
          {say: 'When D is positive, the square root has a real value, so there are two different roots. The curve crosses the axis twice.',
            do: [{draw: [{point: [1, 0], id: 'p1', color: 'pink'}, {point: [3, 0], id: 'p2', color: 'pink'}]}, {text: '$D > 0$: two roots', tone: 'good'}]},
          {say: 'Slide the curve up until it just touches the axis. Now D is zero, and there is one repeated root.',
            do: [{animate: {id: 'cv', to: {params: {k: 4}}, dur: 2}}, {animate: {id: 'p1', to: {point: [2, 0]}, dur: 2}}, {animate: {id: 'p2', to: {point: [2, 0]}, dur: 2}},
              {text: '$D = 0$: one repeated root', tone: 'accent'}]},
          {say: 'Lift it higher still. It floats above the axis. D is negative, and you cannot take the square root of a negative. No real roots.',
            do: [{fade: 'p1'}, {fade: 'p2'}, {animate: {id: 'cv', to: {params: {k: 7}}, dur: 2}}, {text: '$D < 0$: no real roots', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Finding k',
        layout: 'board',
        beats: [
          {say: 'For what values of k does two x squared plus four x plus k equal zero have no real roots?',
            do: [{title: 'Parameter problems'}, {math: '2x^2 + 4x + k = 0', id: 'q'}]},
          {say: 'No real roots means D is less than zero. Here a is two, b is four, and c is k.',
            do: [{math: 'b^2 - 4ac < 0', id: 'c1'}, {math: '4^2 - 4(2)(k) < 0', id: 'c2'}]},
          {say: 'That is sixteen minus eight k, less than zero. So sixteen is less than eight k.',
            do: [{math: '16 - 8k < 0', id: 'c3'}, {math: '16 < 8k', id: 'c4'}]},
          {say: 'Divide by eight, a positive number, so the sign stays. k is greater than two.',
            do: [{math: 'k > 2', id: 'ans', note: 'dividing by a positive: sign unchanged'}, {box: 'ans'}]},
          {say: 'Your turn. For what value of k does x squared plus ten x plus k equal zero have a repeated root?',
            do: [{clear: 'board'}, {math: 'x^2 + 10x + k = 0', id: 'tq'}, {try: 'Find $k$ so that $x^2 + 10x + k = 0$ has a repeated root.', seconds: 8}]},
          {say: 'Repeated root means D is zero. A hundred minus four k is zero, so k is twenty five.',
            do: [{answer: '$100 - 4k = 0$, so $k = 25$'}]}
        ]
      },
      {
        chapter: 'A line and a curve',
        layout: 'split',
        figure: {view: [-2, 5, -5, 12], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam question. The line y equals two x plus k is a tangent to the curve y equals x squared minus two x plus three. Find k.',
            do: [{title: 'Tangent to a curve'}, {draw: [{fn: 'x^2-2x+3', id: 'curve', color: 'blue'}, {fn: '2x+c', params: {c: 3}, id: 'line', color: 'orange'}]}]},
          {say: 'Where they meet, the y values are equal. So set the two expressions equal.',
            do: [{math: 'x^2 - 2x + 3 = 2x + k', id: 'e1'}]},
          {say: 'Collect everything on one side. x squared minus four x, plus three minus k, equals zero.',
            do: [{math: 'x^2 - 4x + (3 - k) = 0', id: 'e2'}]},
          {say: 'Watch the line slide down. First it cuts twice, then it just touches.',
            do: [{animate: {id: 'line', to: {params: {c: -1}}, dur: 2.2}}, {draw: {point: [2, 3], id: 'tc', color: 'pink', label: '$(2, 3)$', anchor: 'e'}}]},
          {say: 'Touching means one repeated root, so D is zero. Sixteen, minus four times three minus k, equals zero.',
            do: [{math: '(-4)^2 - 4(1)(3 - k) = 0', id: 'e3'}]},
          {say: 'That is four plus four k equals zero. So k is minus one.',
            do: [{math: '4 + 4k = 0', id: 'e4'}, {math: 'k = -1', id: 'ans'}, {box: 'ans'}]},
          {say: 'The line touches where x is two, and there y is three. The point of contact is two, three.',
            do: [{text: 'Contact at $x = 2$: $y = 2(2) - 1 = 3$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'A common mistake',
        layout: 'board',
        beats: [
          {say: 'A classic slip. Find the least value of x squared minus four x plus one, for x from three to six.',
            do: [{title: 'Check the domain'}, {math: 'f(x) = x^2 - 4x + 1 = (x - 2)^2 - 3', id: 'q'}, {math: '3 \\le x \\le 6', id: 'dom'}]},
          {say: 'Do not just say minus three. That is the lowest point of the whole curve, at x equals two, outside the domain.',
            do: [{math: '\\text{least value} = -3', id: 'w', note: 'wrong: $x = 2$ is outside the domain'}, {strike: 'w'}]},
          {say: 'Work out f at each end instead. At three it is minus two. At six it is thirteen.',
            do: [{math: 'f(3) = 9 - 12 + 1 = -2', id: 'a'}, {math: 'f(6) = 36 - 24 + 1 = 13', id: 'b'}]},
          {say: 'The least value is minus two, and the greatest is thirteen.',
            do: [{math: '-2 \\le f(x) \\le 13', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1, 8, -2, 12], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Complete the square. A bracket squared plus q has its turning point at minus p, q.',
            do: [{title: 'Recap'}, {draw: [{fn: '(x-3)^2+2', id: 'curve', color: 'blue'}, {point: [3, 2], id: 'tp', color: 'pink', label: '$(3, 2)$', anchor: 'n'}]},
              {math: 'a(x + p)^2 + q \\to (-p,\\ q)', id: 'r1'}]},
          {say: 'For a range, check whether the turning point is inside the domain. If not, use the ends.',
            do: [{math: '\\text{domain? turning point and ends}', id: 'r2'}]},
          {say: 'The discriminant: positive, two roots. Zero, one repeated root, or a tangent. Negative, no real roots.',
            do: [{math: 'D > 0,\\ D = 0,\\ D < 0 \\to 2,\\ 1,\\ 0', id: 'r3'}]}
        ]
      }
    ]
  }
};
