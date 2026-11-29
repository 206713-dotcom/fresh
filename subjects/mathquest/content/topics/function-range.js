// Mappings, domains and ranges (0606 1.1, 1.2): function / one-one / many-one, the vertical line test, domain and
// range of linear, quadratic (completing the square, with and without a restricted domain), square-root and
// reciprocal functions, and how a domain is restricted so an inverse exists (domain and range of f^-1).
// Function notation and building inverses/composites from scratch are in `functions`; composite domains are not
// covered here beyond the idea "range of the first must fit the domain of the second".
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Axes figure for a practice card. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/** Plain-text TeX for "x + 3" style sums: x plus a signed constant (no constant when zero). */
const xs = (n, v = 'x') => `${v}${n ? tex.signed(n) : ''}`;

export default {
  id: 'function-range',
  title: 'Mappings, domains and ranges',
  unit: 'functions',
  tier: 'additional',
  requires: ['functions', 'quadratics'],
  syllabus: {'0606': ['1.1', '1.2']},
  summary: 'Decide whether a rule is a function, then find its domain and range, including restricted domains and the domain and range of an inverse.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Satnavs, spreadsheets and calculators all rely on rules that give one clear answer for each input, and on knowing which inputs are allowed. Domain and range describe exactly that: what you can put in, and what can come out.',
    sections: [
      {
        title: 'Mappings: which are functions?',
        body: [
          'A **mapping** sends each input to an output. A mapping is a **function** if every allowed input is sent to **exactly one** output.',
          'Two inputs may share an output: $x \\mapsto x^2$ sends both $2$ and $-2$ to $4$. This is a **many-one** function. If every output comes from exactly one input, such as $x \\mapsto 2x + 1$, it is a **one-one** function. One input going to two outputs (a **one-many** mapping) is not a function.',
          'On a graph, use the **vertical line test**: if any vertical line meets the graph more than once, one $x$ has two $y$ values, so it is not a function. A curve like $x = y^2$ (a parabola lying on its side) fails; $y = x^2$ passes.'
        ],
        tip: 'Always ask: "if I put in one value, could I get two answers?" If yes, it is not a function.'
      },
      {
        title: 'Domain and range',
        body: [
          'The **domain** is the set of inputs that are allowed: the $x$ values. The **range** (also called the image set) is the set of outputs the function actually produces: the $y$ values, written like $f(x) \\ge 3$.',
          'If no domain is given, take every real number that makes sense. Two things stop a value making sense: **dividing by zero** (so $\\dfrac{1}{x - 3}$ needs $x \\neq 3$) and the **square root of a negative** (so $\\sqrt{x - 4}$ needs $x \\ge 4$).',
          'A question can also **restrict** the domain on purpose, such as $f(x) = x^2 - 4x + 3$ for $0 \\le x \\le 5$. Then you only look at that part of the graph.'
        ],
        tip: 'Domain is read along the $x$-axis, range is read up the $y$-axis. Look at the graph and ask "which $x$ values?" then "which $y$ values?"'
      },
      {
        title: 'Finding a range',
        body: [
          'For a **straight line** on a restricted domain, the least and greatest values are at the two ends. Work out $f$ at each end and put the smaller first.',
          'For a **quadratic**, complete the square: $x^2 - 4x + 3 = (x - 2)^2 - 1$. A square is never negative, so the least value is $-1$, at $x = 2$. For $f(x) = (x - 2)^2 - 1$ with every real $x$, the range is $f(x) \\ge -1$. For $-(x-2)^2 + 5$ the greatest value is $5$, so the range is $f(x) \\le 5$.',
          'On a **restricted domain**, work out $f$ at both ends **and** at the turning point if its $x$ value lies inside the domain. The least and greatest of these values give the range.',
          'Other ranges to know: $\\sqrt{x}$ is never negative, $e^x$ is always positive ($f(x) > 0$), and $\\ln x$ needs $x > 0$.'
        ],
        formula: 'f(x) = a(x + p)^2 + q \\;\\Rightarrow\\; \\text{turning point } (-p,\\, q)',
        tip: 'The turning point is $(-p, q)$: the **$y$-coordinate $q$** gives the range, not the $x$-coordinate.'
      },
      {
        title: 'Restricting the domain so an inverse exists',
        body: [
          'A function has an **inverse** $f^{-1}$ only if it is one-one. $y = x^2$ is many-one on all real numbers, so we restrict the domain, for example to $x \\ge 0$, to keep just one branch.',
          'The inverse swaps inputs and outputs, so **the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$**. The graph of $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in the line $y = x$.',
          'To find $f^{-1}$, write $y = f(x)$, make $x$ the subject, then swap the letters. When you take a square root, the domain of $f$ tells you which sign to take: $x \\ge -3$ means $x + 3 \\ge 0$, so take the positive root.'
        ],
        tip: 'Before inverting a quadratic, check the domain. If it is not restricted to one side of the turning point, the inverse does not exist.'
      }
    ],
    keyFacts: [
      {label: 'Function: every input has exactly one output (vertical line test)', tex: '\\text{one } x \\mapsto \\text{one } y'},
      {label: 'Domain of $\\sqrt{g(x)}$: the part under the root must not be negative', tex: 'g(x) \\ge 0'},
      {label: 'Domain of $\\dfrac{1}{g(x)}$: never divide by zero', tex: 'g(x) \\neq 0'},
      {label: 'Turning point and range of a quadratic', tex: '(x + p)^2 + q \\;\\Rightarrow\\; f(x) \\ge q'},
      {label: 'Domain and range of an inverse function', tex: '\\text{domain of } f^{-1} = \\text{range of } f,\\ \\text{range of } f^{-1} = \\text{domain of } f'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Range of a linear function on a restricted domain',
      level: 1,
      question: 'The function $f$ is defined by $f(x) = 2x + 1$ for $-1 \\le x \\le 3$. Find the range of $f$.',
      steps: [
        {text: 'The gradient is positive, so $f$ keeps increasing: the least value comes from the smallest $x$ and the greatest from the largest $x$. We only need the two ends.'},
        {text: 'Substitute the left end of the domain, putting the negative in brackets.', tex: 'f(-1) = 2(-1) + 1 = -1'},
        {text: 'Substitute the right end.', tex: 'f(3) = 2(3) + 1 = 7'},
        {text: 'A straight line takes every value between its end values, so the range runs from the least to the greatest output.', tex: '-1 \\le f(x) \\le 7'}
      ],
      answer: '$-1 \\le f(x) \\le 7$'
    },
    {
      title: 'Range of a quadratic, with and without a restricted domain',
      level: 2,
      question: '$f(x) = x^2 - 4x + 3$. Find the range of $f$ (a) for all real $x$, (b) for $0 \\le x \\le 5$.',
      steps: [
        {text: 'Complete the square to find the turning point, because that is where the least value happens.', tex: 'x^2 - 4x + 3 = (x - 2)^2 - 1'},
        {text: '(a) A square is never negative, so $(x - 2)^2 \\ge 0$, with equality at $x = 2$. The graph is U-shaped and has no top, so there is a least value but no greatest.', tex: 'f(x) \\ge -1'},
        {text: '(b) The turning point has $x = 2$, which is inside $0 \\le x \\le 5$, so $-1$ is still the least value. The greatest value must be at one of the ends, so evaluate both.', tex: 'f(0) = 3, \\quad f(5) = 25 - 20 + 3 = 8'},
        {text: 'The greatest is $8$. Using only the ends would give $3$ to $8$ and miss the dip to $-1$, so the turning point matters.', tex: '-1 \\le f(x) \\le 8'}
      ],
      answer: '(a) $f(x) \\ge -1$; (b) $-1 \\le f(x) \\le 8$'
    },
    {
      title: 'Exam-style: range, inverse and the domain of the inverse',
      level: 3,
      question: 'The function $f$ is defined by $f(x) = x^2 + 6x + 2$ for $x \\ge -3$. (a) Find the range of $f$. (b) Find $f^{-1}(x)$. (c) Write down the domain and range of $f^{-1}$.',
      steps: [
        {text: 'Complete the square. The turning point will show both the least value and where the domain starts.', tex: 'f(x) = (x + 3)^2 - 7'},
        {text: '(a) The domain starts exactly at the turning point $x = -3$ and goes right, so the graph is one rising branch, starting at $y = -7$.', tex: 'f(x) \\ge -7'},
        {text: '(b) Put $y = f(x)$ and make $x$ the subject: add $7$ to both sides, then take a square root.', tex: 'y + 7 = (x + 3)^2'},
        {text: 'Since $x \\ge -3$, the number $x + 3$ is not negative, so we take the **positive** root.', tex: 'x + 3 = \\sqrt{y + 7} \\;\\Rightarrow\\; x = -3 + \\sqrt{y + 7}'},
        {text: 'Swap $x$ and $y$ to write the inverse as a function of $x$.', tex: 'f^{-1}(x) = -3 + \\sqrt{x + 7}'},
        {text: '(c) Inputs and outputs swap, so the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$.', tex: 'x \\ge -7, \\qquad f^{-1}(x) \\ge -3'},
        {text: 'Sense check: $\\sqrt{x + 7}$ needs $x + 7 \\ge 0$, which is $x \\ge -7$, and the root is never negative, so $f^{-1}(x) \\ge -3$. It agrees.'}
      ],
      answer: '(a) $f(x) \\ge -7$; (b) $f^{-1}(x) = -3 + \\sqrt{x + 7}$; (c) domain $x \\ge -7$, range $f^{-1}(x) \\ge -3$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Giving the range of $f(x) = (x + 4)^2 - 7$ as $f(x) \\ge -4$ (or $\\ge 4$): reading the numbers from the bracket.',
      right: 'The turning point is $(-4, -7)$. The range is about outputs, so it uses the **$y$-coordinate**: $f(x) \\ge -7$.',
      why: 'The $-4$ is the $x$ value where the least output happens (a domain fact). The least output itself is $-7$. Test it: $f(-4) = 0 - 7 = -7$, and no input gives less.'
    },
    {
      wrong: 'On a restricted domain, using only the end values: for $x^2 - 4x + 3$ with $0 \\le x \\le 5$, writing $3 \\le f(x) \\le 8$.',
      right: 'The turning point $x = 2$ lies inside the domain, so check $f(2) = -1$ too: $-1 \\le f(x) \\le 8$.',
      why: 'A curve can go lower (or higher) in the middle than at either end. The least and greatest values are at the ends **or** at a turning point inside the domain.'
    },
    {
      wrong: 'Saying the domain of $f^{-1}$ is the same as the domain of $f$: for $f(x) = x^2 + 6x + 2$, $x \\ge -3$, giving $f^{-1}(x) = -3 + \\sqrt{x + 7}$ for $x \\ge -3$.',
      right: 'The domain of $f^{-1}$ is the **range** of $f$: $x \\ge -7$.',
      why: 'An inverse swaps inputs and outputs. Test $x = -5$: $\\sqrt{-5 + 7} = \\sqrt{2}$ works, but $x = -7.5$ gives $\\sqrt{-0.5}$, which is not real, so the domain must start at $-7$, not $-3$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Which of these relations is **not** a function of $x$?',
      answer: {type: 'mcq', choices: ['$y = 2x - 1$', '$y = x^2$', '$y = \\dfrac{1}{x}$ for $x \\neq 0$', '$x = y^2$'], correct: 3,
        why: {0: 'Each $x$ gives exactly one $y$, so this is a function (and it is one-one).',
          1: 'Two different $x$ values (like $2$ and $-2$) can share a $y$, but each $x$ still gives only one $y$. It is a many-one function.',
          2: 'Each allowed $x$ gives exactly one $y$, so it is a function.'}},
      hint: 'Try $x = 4$ in each one. Does any relation give two different $y$ values?',
      solution: ['For $x = y^2$ with $x = 4$, both $y = 2$ and $y = -2$ work.', 'One input gives two outputs, so it is not a function. The others give one $y$ per $x$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = 3x - 4$ for $-2 \\le x \\le 5$. Find the greatest value of $f(x)$.',
      answer: {type: 'number', value: 11},
      hint: 'The gradient is positive, so the greatest output comes from the largest input.',
      solution: ['$f$ increases as $x$ increases, so the greatest value is at $x = 5$.', '$f(5) = 3(5) - 4 = 15 - 4 = 11$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = x^2 + 5$ for all real $x$. Find the least value of $f(x)$.',
      answer: {type: 'number', value: 5},
      hint: 'What is the smallest value $x^2$ can take?',
      solution: ['$x^2 \\ge 0$, and $x^2 = 0$ when $x = 0$.', 'So the least value of $x^2 + 5$ is $0 + 5 = 5$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The real function $f(x) = \\sqrt{x - 6}$ has largest possible domain $x \\ge k$. Find $k$.',
      answer: {type: 'number', value: 6},
      hint: 'The expression under a square root must not be negative: solve $x - 6 \\ge 0$.',
      solution: ['We need $x - 6 \\ge 0$.', 'So $x \\ge 6$, and the smallest $x$ in the domain is $6$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The function $g(x) = \\dfrac{8}{x - 3}$ is defined for all real $x$ except one value. Find that value.',
      answer: {type: 'number', value: 3},
      hint: 'Which $x$ makes the bottom of the fraction zero?',
      solution: ['We cannot divide by zero, so $x - 3 \\neq 0$.', 'Therefore $x \\neq 3$: the excluded value is $3$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The graph of $y = f(x)$ for $-3 \\le x \\le 2$ is shown. Write down the greatest value of $f(x)$.',
      figure: grid([-4, 3, -1, 10], [{fn: '9-x^2', domain: [-3, 2], color: 'blue'}, {point: [-3, 0], color: 'blue'}, {point: [2, 5], color: 'blue'}]),
      answer: {type: 'number', value: 9},
      hint: 'Range is about the $y$ values: find the highest point of the curve and read across to the $y$-axis.',
      solution: ['The highest point of the curve is at $x = 0$.', 'Reading across to the $y$-axis, the greatest value of $f(x)$ is $9$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = x^2 - 6x + 4$ for all real $x$. By completing the square, find the least value of $f(x)$.',
      answer: {type: 'number', value: -5},
      hint: 'Write $x^2 - 6x + 4$ as $(x - 3)^2 + \\ldots$ and see what is left over.',
      solution: ['$x^2 - 6x + 4 = (x - 3)^2 - 9 + 4 = (x - 3)^2 - 5$', '$(x - 3)^2 \\ge 0$, so the least value of $f(x)$ is $-5$ (when $x = 3$).']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = (x + 4)^2 - 7$ for all real $x$. Which statement gives the range of $f$?',
      answer: {type: 'mcq', choices: ['$f(x) \\ge -7$', '$f(x) \\ge -4$', '$f(x) \\ge 7$', '$f(x) \\le -7$'], correct: 0,
        why: {1: 'The $-4$ is the $x$ value at the turning point. The range is about outputs: use the $y$-coordinate, $-7$.',
          2: 'The $7$ has a minus sign in front: the least output is $-7$, not $7$.',
          3: 'The graph is U-shaped (the $x^2$ is positive) so it goes up forever from $-7$; it does not stop at $-7$.'}},
      hint: 'The turning point is $(-4, -7)$ and the curve is U-shaped. Which $y$ values does it reach?',
      solution: ['$(x + 4)^2 \\ge 0$, with equality when $x = -4$.', 'So the least output is $0 - 7 = -7$ and the range is $f(x) \\ge -7$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = x^2 - 4x + 3$ for $0 \\le x \\le 5$. Find the least and the greatest values of $f(x)$.',
      answer: {type: 'set', values: [-1, 8]},
      hint: 'Complete the square to find the turning point, check it lies in the domain, then evaluate $f$ at both ends.',
      solution: ['$f(x) = (x - 2)^2 - 1$, so the turning point is $(2, -1)$ and $x = 2$ is in the domain: least value $-1$.', '$f(0) = 3$ and $f(5) = 25 - 20 + 3 = 8$, so the greatest value is $8$.', 'Least $-1$, greatest $8$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The range of $f(x) = 5 - (x - 1)^2$ for all real $x$ is $f(x) \\le k$. Find $k$.',
      answer: {type: 'number', value: 5},
      hint: 'The bracket is squared and then taken away from a number. How big can $5 - (\\ldots)^2$ get?',
      solution: ['$(x - 1)^2 \\ge 0$, so $5 - (x - 1)^2 \\le 5$.', 'The greatest value is $5$, when $x = 1$, so $k = 5$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The function $h(x) = \\dfrac{5}{x^2 - 9}$ is defined for all real $x$ except two values. Find the two values.',
      answer: {type: 'set', values: [-3, 3]},
      hint: 'Set the denominator equal to zero and solve. Remember a square equation can have two solutions.',
      solution: ['The denominator must not be zero: $x^2 - 9 \\neq 0$.', '$x^2 = 9$ gives $x = 3$ or $x = -3$.', 'So $x \\neq 3$ and $x \\neq -3$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = x^2 + 6x + 2$ for $x \\ge -3$. Find $f^{-1}(x)$.',
      answer: {type: 'expr', value: '-3+sqrt(x+7)', vars: ['x']},
      hint: 'Complete the square, put $y = f(x)$, and make $x$ the subject. The domain tells you which square root to take.',
      solution: ['$f(x) = (x + 3)^2 - 7$, so $y + 7 = (x + 3)^2$.', 'Since $x \\ge -3$, $x + 3 \\ge 0$, so $x + 3 = \\sqrt{y + 7}$ and $x = -3 + \\sqrt{y + 7}$.', 'Swap the letters: $f^{-1}(x) = -3 + \\sqrt{x + 7}$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = x^2 + 6x + 2$ for $x \\ge -3$. The inverse function $f^{-1}$ has domain $x \\ge k$. Find $k$.',
      answer: {type: 'number', value: -7},
      hint: 'The domain of an inverse is the range of the original function.',
      solution: ['$f(x) = (x + 3)^2 - 7$ and the domain starts at the turning point $x = -3$.', 'So the range of $f$ is $f(x) \\ge -7$.', 'The domain of $f^{-1}$ is the range of $f$, so $x \\ge -7$ and $k = -7$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The function $f(x) = x^2 - 8x + 5$ is defined for $x \\ge k$. Find the least value of $k$ for which $f$ has an inverse.',
      answer: {type: 'number', value: 4},
      hint: 'A function has an inverse only if it is one-one. Where is the turning point?',
      solution: ['$f(x) = (x - 4)^2 - 11$, so the turning point is at $x = 4$.', 'Starting at $k = 4$ gives one rising branch, which is one-one. Starting any earlier includes both sides of the turning point, which is many-one.', 'The least value of $k$ is $4$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = 2x^2 - 8x + 3$ for $0 \\le x \\le 5$. Find the least and the greatest values of $f(x)$.',
      answer: {type: 'set', values: [-5, 13]},
      hint: 'Write $f$ in the form $a(x - p)^2 + q$. Is the turning point inside the domain? Then check both ends.',
      solution: ['$f(x) = 2(x^2 - 4x) + 3 = 2(x - 2)^2 - 8 + 3 = 2(x - 2)^2 - 5$.', 'The turning point is $(2, -5)$ and $2$ is in the domain, so the least value is $-5$.', '$f(0) = 3$ and $f(5) = 50 - 40 + 3 = 13$, so the greatest value is $13$.', 'Range: $-5 \\le f(x) \\le 13$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The function $g$ is defined by $g(x) = 2 + \\sqrt{x - 5}$ for $x \\ge 5$. The inverse function $g^{-1}$ has domain $x \\ge k$. Find $k$.',
      answer: {type: 'number', value: 2},
      hint: 'The domain of $g^{-1}$ is the range of $g$. What is the least value of $2 + \\sqrt{x - 5}$?',
      solution: ['$\\sqrt{x - 5} \\ge 0$, and it equals $0$ when $x = 5$.', 'So the range of $g$ is $g(x) \\ge 2$.', 'The domain of $g^{-1}$ is the range of $g$, so $k = 2$ (not $5$, which is the domain of $g$).']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'A stone is thrown upwards. Its height above the ground is $h = 40t - 5t^2$ metres, $t$ seconds after it is thrown, for $0 \\le t \\le 8$. Find the greatest height the stone reaches.',
      answer: {type: 'number', value: 80, unit: 'm'},
      hint: 'Complete the square for $h$, and check that the turning point is inside $0 \\le t \\le 8$.',
      solution: ['$h = -5(t^2 - 8t) = -5(t - 4)^2 + 80$.', 'The turning point is at $t = 4$, which lies in $0 \\le t \\le 8$, and the $-5(t - 4)^2$ is never positive.', 'The greatest height is $80$ m.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Least or greatest value of a linear function on a closed interval (sign of the gradient decides which end)
      id: 'g-linear-ends', level: 1,
      make(r) {
        const m = r.nonzero(-4, 4), c = r.int(-6, 6), a = r.int(-4, 1), b = a + r.int(3, 6);
        const name = r.pick(['f', 'g', 'h']);
        const wantMax = r.chance(0.5);
        const useX = wantMax === (m > 0) ? b : a;     // the end where the extreme value occurs
        const val = m * useX + c;
        const eq = tex.poly([m, c]);
        const sub = `${tex.num(m)} \\times ${useX < 0 ? `(${useX})` : useX}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}`;
        return {
          level: 1, calc: false,
          prompt: `The function $${name}$ is defined by $${name}(x) = ${eq}$ for $${a} \\le x \\le ${b}$. Find the ${wantMax ? 'greatest' : 'least'} value of $${name}(x)$.`,
          answer: {type: 'number', value: val},
          hint: m > 0 ? `The gradient is positive, so the function increases as $x$ increases: which end of the domain gives the ${wantMax ? 'greatest' : 'least'} output?`
            : `The gradient is negative, so the function decreases as $x$ increases: which end of the domain gives the ${wantMax ? 'greatest' : 'least'} output?`,
          solution: [`The gradient is ${m > 0 ? 'positive' : 'negative'}, so the ${wantMax ? 'greatest' : 'least'} value is at $x = ${useX}$.`, `$${name}(${useX}) = ${sub} = ${tex.num(val)}$`]
        };
      }
    },
    {
      // A value to leave out of the domain, or the start of a square-root domain
      id: 'g-domain-rule', level: 1,
      make(r) {
        const kind = r.pick(['frac-minus', 'frac-plus', 'root', 'frac-2x']);
        const name = r.pick(['f', 'g', 'h']);
        const k = r.int(2, 9), a = r.int(1, 8);
        if (kind === 'root') {
          return {
            level: 1, calc: false,
            prompt: `The real function $${name}(x) = \\sqrt{x - ${a}}$ has largest possible domain $x \\ge k$. Find $k$.`,
            answer: {type: 'number', value: a},
            hint: 'The expression under a square root must not be negative. Solve for $x$.',
            solution: [`We need $x - ${a} \\ge 0$.`, `So $x \\ge ${a}$, and the smallest $x$ in the domain is $${a}$.`]
          };
        }
        const bot = kind === 'frac-minus' ? `x - ${a}` : kind === 'frac-plus' ? `x + ${a}` : `2x - ${2 * a}`;
        const ex = kind === 'frac-plus' ? -a : a;
        return {
          level: 1, calc: false,
          prompt: `The function $${name}(x) = \\dfrac{${k}}{${bot}}$ is defined for all real $x$ except one value. Find that value.`,
          answer: {type: 'number', value: ex},
          hint: 'Which $x$ makes the bottom of the fraction zero?',
          solution: [`We cannot divide by zero, so $${bot} \\neq 0$.`, kind === 'frac-2x' ? `$2x \\neq ${2 * a}$, so $x \\neq ${a}$.` : `So $x \\neq ${tex.num(ex)}$.`, `The excluded value is $${tex.num(ex)}$.`]
        };
      }
    },
    {
      // Least (or greatest) value of a quadratic over all real x, by completing the square
      id: 'g-quad-extreme', level: 2,
      make(r) {
        const down = r.chance(0.3);
        const h = r.nonzero(-5, 5), b = 2 * h * (down ? -1 : 1), c = r.int(-8, 8);
        // up:  x^2 + 2hx + c = (x + h)^2 + (c - h^2);   down (b = -2h): -x^2 - 2hx + c = -(x + h)^2 + (c + h^2)
        const k = down ? c + h * h : c - h * h;
        if (k === 0) return this.make(r);
        const name = r.pick(['f', 'g', 'h']);
        return {
          level: 2, calc: false,
          prompt: `The function $${name}(x) = ${tex.poly([down ? -1 : 1, b, c])}$ is defined for all real $x$. By completing the square, find the ${down ? 'greatest' : 'least'} value of $${name}(x)$.`,
          answer: {type: 'number', value: k},
          hint: down ? 'Take out $-1$ from the first two terms, complete the square inside the bracket, and see what is left over.' : 'Write the expression as $(x + \\ldots)^2 + \\ldots$ and see what is left over.',
          solution: down
            ? [`$${tex.poly([-1, b, c])} = -(x^2 ${tex.signed(2 * h).replace(/^([+-])/, '$1 ')}x)${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = -(${xs(h)})^2 ${tex.signed(k).replace(/^([+-])/, '$1 ')}$`,
              `$-(${xs(h)})^2 \\le 0$, so the greatest value is $${tex.num(k)}$ (when $x = ${tex.num(-h)}$).`]
            : [`$${tex.poly([1, b, c])} = (${xs(h)})^2 ${tex.signed(k).replace(/^([+-])/, '$1 ')}$`, `$(${xs(h)})^2 \\ge 0$, so the least value is $${tex.num(k)}$ (when $x = ${tex.num(-h)}$).`]
        };
      }
    },
    {
      // Range of (x − p)² + q on a restricted domain that contains the turning point (a picture is given)
      id: 'g-quad-restricted', level: 2,
      make(r) {
        const p = r.nonzero(-3, 3), q = r.int(-4, 4);
        const r1 = r.int(1, 3);
        let r2 = r.int(1, 4);
        if (r2 === r1) r2 = r1 + 1;
        const a = p - r1, b = p + r2, big = Math.max(r1, r2) ** 2 + q;
        const eq = tex.poly([1, -2 * p, p * p + q]);
        const fa = r1 * r1 + q, fb = r2 * r2 + q;
        const view = [Math.min(a - 1, -1), Math.max(b + 1, 1), Math.floor(Math.min(q, 0)) - 1, Math.ceil(Math.max(big, 0)) + 1];
        return {
          level: 2, calc: false,
          prompt: `The function $f$ is defined by $f(x) = ${eq}$ for $${a} \\le x \\le ${b}$. Find the least and the greatest values of $f(x)$.`,
          figure: grid(view, [{fn: plain.poly([1, -2 * p, p * p + q]), domain: [a, b], color: 'blue'}, {point: [a, fa], color: 'blue'}, {point: [b, fb], color: 'blue'}]),
          answer: {type: 'set', values: [q, big]},
          hint: 'Complete the square to find the turning point, check that its $x$ value is in the domain, then evaluate $f$ at both ends of the domain.',
          solution: [`$f(x) = (${xs(-p)})^2${q ? ` ${tex.signed(q).replace(/^([+-])/, '$1 ')}` : ''}$, so the turning point is $(${tex.num(p)}, ${tex.num(q)})$, and $x = ${tex.num(p)}$ is inside the domain: least value $${tex.num(q)}$.`,
            `$f(${a}) = ${tex.num(fa)}$ and $f(${b}) = ${tex.num(fb)}$.`, `The greatest value is $${tex.num(big)}$. Least $${tex.num(q)}$, greatest $${tex.num(big)}$.`]
        };
      }
    },
    {
      // Inverse of a restricted quadratic: the domain picks the sign of the root
      id: 'g-inverse', level: 3,
      make(r) {
        const p = r.int(1, 5);
        let q = r.nonzero(-8, 8);
        const right = r.chance(0.65);              // domain x ≥ −p (positive root) or x ≤ −p (negative root)
        const c = p * p + q;
        const name = r.pick(['f', 'g']);
        const root = `\\sqrt{x ${tex.signed(-q).replace(/^([+-])/, '$1 ')}}`;
        const sign = right ? '+' : '-';
        return {
          level: 3, calc: false,
          prompt: `The function $${name}$ is defined by $${name}(x) = ${tex.poly([1, 2 * p, c])}$ for $x ${right ? '\\ge' : '\\le'} ${-p}$. Find $${name}^{-1}(x)$.`,
          answer: {type: 'expr', value: `-${p}${sign}sqrt(x-(${q}))`, vars: ['x']},
          hint: `Complete the square, put $y = ${name}(x)$ and make $x$ the subject. Does the domain tell you whether $x + ${p}$ is positive or negative?`,
          solution: [`$${name}(x) = (x + ${p})^2 ${tex.signed(q).replace(/^([+-])/, '$1 ')}$, so $y ${tex.signed(-q).replace(/^([+-])/, '$1 ')} = (x + ${p})^2$.`,
            `Since $x ${right ? '\\ge' : '\\le'} ${-p}$, $x + ${p}$ is ${right ? 'not negative, so take the positive root' : 'not positive, so take the negative root'}: $x + ${p} = ${right ? '' : '-'}\\sqrt{y ${tex.signed(-q).replace(/^([+-])/, '$1 ')}}$.`,
            `Swap the letters: $${name}^{-1}(x) = -${p} ${sign} ${root}$.`]
        };
      }
    },
    {
      // Domain of an inverse = range of the original
      id: 'g-inverse-domain', level: 3,
      make(r) {
        const name = r.pick(['f', 'g', 'h']);
        if (r.chance(0.5)) {
          const p = r.int(1, 6), q = r.nonzero(-9, 9), c = p * p + q;
          return {
            level: 3, calc: false,
            prompt: `The function $${name}$ is defined by $${name}(x) = ${tex.poly([1, -2 * p, c])}$ for $x \\ge ${p}$. The inverse function $${name}^{-1}$ has domain $x \\ge k$. Find $k$.`,
            answer: {type: 'number', value: q},
            hint: 'The domain of an inverse is the range of the original function. Complete the square to find the range.',
            solution: [`$${name}(x) = (x - ${p})^2 ${tex.signed(q).replace(/^([+-])/, '$1 ')}$ and the domain starts at the turning point $x = ${p}$.`, `So the range of $${name}$ is $${name}(x) \\ge ${tex.num(q)}$.`, `The domain of $${name}^{-1}$ is the range of $${name}$, so $k = ${tex.num(q)}$.`]
          };
        }
        const a = r.nonzero(-6, 6), b = r.nonzero(-5, 8);
        return {
          level: 3, calc: false,
          prompt: `The function $${name}$ is defined by $${name}(x) = ${a} + \\sqrt{x ${tex.signed(-b).replace(/^([+-])/, '$1 ')}}$ for $x \\ge ${b}$. The inverse function $${name}^{-1}$ has domain $x \\ge k$. Find $k$.`,
          answer: {type: 'number', value: a},
          hint: `The domain of $${name}^{-1}$ is the range of $${name}$. What is the least value of the square root part?`,
          solution: [`The square root is never negative, and it is $0$ when $x = ${b}$.`, `So the range of $${name}$ is $${name}(x) \\ge ${tex.num(a)}$.`, `The domain of $${name}^{-1}$ is the range of $${name}$, so $k = ${tex.num(a)}$ (not ${b}, which is the domain of $${name}$).`]
        };
      }
    },
    {
      // A thrown object: greatest height of h = vt − 5t² over its flight
      id: 'g-height', level: 3,
      make(r) {
        const v = r.pick([10, 20, 30, 40, 50, 60]), s = r.pick([0, 0, 2, 3, 4, 6, 10]);
        const T = v / 5, k0 = v * v / 20, k = k0 + s, t0 = v / 10;
        const [subject, verb, start] = r.pick([['A ball is', 'thrown', 'from a balcony'], ['A stone is', 'thrown', 'from a bridge'], ['A water rocket is', 'launched', 'from a platform'], ['A tennis ball is', 'hit', 'from a raised stand']]);
        const eq = s ? `${s} + ${v}t - 5t^2` : `${v}t - 5t^2`;
        return {
          level: 3, calc: false,
          prompt: `${subject} ${verb} upwards${s ? ` ${start}` : ''}. Its height above the ground is $h = ${eq}$ metres, $t$ seconds after it is ${verb}, for $0 \\le t \\le ${T}$. Find the greatest height it reaches.`,
          answer: {type: 'number', value: k, unit: 'm'},
          hint: 'Complete the square for $h$, then check the turning point is inside the time interval.',
          solution: [s ? `$h = ${s} - 5(t^2 - ${v / 5}t) = ${s} - 5(t - ${t0})^2 + ${k0} = -5(t - ${t0})^2 + ${k}$.` : `$h = -5(t^2 - ${v / 5}t) = -5(t - ${t0})^2 + ${k0}$.`, `The turning point is at $t = ${t0}$, which is inside $0 \\le t \\le ${T}$, and $-5(t - ${t0})^2$ is never positive.`, `The greatest height is $${k}$ m.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Video: mapping diagrams (many-one is a function, one-many is not); a restricted quadratic with the dip below
  // the end values; square-root and reciprocal domains; a try on (x+4)^2 - 7; the exam-style inverse with its
  // reflection in y = x. Colours: curves blue, domain green, range pink, the inverse orange.
  video: {
    scenes: [
      {
        chapter: 'What is a function?',
        layout: 'split',
        figure: {view: [-0.4, 8.4, -0.2, 5.9]},
        beats: [
          {say: 'A function is a rule that gives exactly one output for each input. Two questions matter: which inputs are allowed, and which outputs can come out?',
            do: [{title: 'Functions, domain and range'}, {text: 'Inputs allowed: **domain**. Outputs produced: **range**.'},
              {draw: [{param: ['1.6+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], id: 'ovL', color: 'muted'},
                {param: ['6.4+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], id: 'ovR', color: 'muted'},
                {label: [1.6, 5.45], text: '$x$'}, {label: [6.4, 5.45], text: '$x^2$'}]}]},
          {say: 'Here is x squared. Minus two goes to four, two goes to four, minus one and one both go to one.',
            do: [{draw: [{label: [1.6, 4.2], text: '$-2$'}, {label: [1.6, 3.2], text: '$2$'}, {label: [1.6, 2.0], text: '$-1$'}, {label: [1.6, 1.0], text: '$1$'},
              {label: [6.4, 3.7], text: '$4$'}, {label: [6.4, 1.5], text: '$1$'}]},
              {draw: [{seg: [[2.2, 4.2], [5.8, 3.8]], arrow: true, color: 'blue'}, {seg: [[2.2, 3.2], [5.8, 3.6]], arrow: true, color: 'blue'},
                {seg: [[2.2, 2.0], [5.8, 1.6]], arrow: true, color: 'blue'}, {seg: [[2.2, 1.0], [5.8, 1.4]], arrow: true, color: 'blue'}]}]},
          {say: 'Different inputs can share an output. That is many-one, and it is still a function, because every input has just one arrow.',
            do: [{text: 'many-one: still a function', tone: 'good'}]},
          {say: 'If every output also comes from just one input, as with double and add one, the function is one-one.',
            do: [{clear: 'figure'}, {text: 'one-one: each output has just one input', tone: 'accent'},
              {draw: [{param: ['1.6+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['6.4+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], color: 'muted'},
                {label: [1.6, 5.45], text: '$x$'}, {label: [6.4, 5.45], text: '$2x + 1$'},
                {label: [1.6, 4.2], text: '$1$'}, {label: [1.6, 2.6], text: '$2$'}, {label: [1.6, 1.0], text: '$3$'},
                {label: [6.4, 4.2], text: '$3$'}, {label: [6.4, 2.6], text: '$5$'}, {label: [6.4, 1.0], text: '$7$'}]},
              {draw: [{seg: [[2.2, 4.2], [5.8, 4.2]], arrow: true, color: 'blue'}, {seg: [[2.2, 2.6], [5.8, 2.6]], arrow: true, color: 'blue'},
                {seg: [[2.2, 1.0], [5.8, 1.0]], arrow: true, color: 'blue'}]}]},
          {say: 'Now run it backwards. The input four would go to two and to minus two: one input, two outputs.',
            do: [{clear: 'figure'}, {draw: [{param: ['1.6+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['6.4+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], color: 'muted'},
              {label: [1.6, 2.6], text: '$4$'}, {label: [6.4, 3.6], text: '$2$'}, {label: [6.4, 1.6], text: '$-2$'}]},
              {draw: [{seg: [[2.2, 2.7], [5.8, 3.5]], arrow: true, color: 'orange'}, {seg: [[2.2, 2.5], [5.8, 1.7]], arrow: true, color: 'orange'}]}]},
          {say: 'One-many is not a function. On a graph, a vertical line that hits the curve twice gives the same warning.',
            do: [{text: 'one-many: **not** a function', tone: 'warn'}, {text: 'Graph test: a vertical line meets it only once.'}]}
        ]
      },
      {
        chapter: 'Domain and range from a graph',
        layout: 'split',
        figure: {view: [-1.6, 6.4, -2.6, 9.4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Here is f of x equals x squared minus four x plus three, but only for x from zero to five.',
            do: [{title: 'Domain and range'}, {math: 'f(x) = x^2 - 4x + 3', id: 'f'}, {math: '0 \\le x \\le 5', id: 'dom', note: 'the domain'},
              {draw: {fn: 'x^2-4x+3', domain: [0, 5], id: 'c', color: 'blue'}}]},
          {say: 'The domain is the set of inputs, the x values we allow. Along the x axis, that is zero to five.',
            do: [{draw: {seg: [[0, -1.6], [5, -1.6]], id: 'dseg', color: 'green', label: 'domain', anchor: 's'}}, {highlight: 'dom'}]},
          {say: 'The range is the set of outputs, the y values the curve reaches. The two ends give three and eight. So is the range three to eight?',
            do: [{draw: [{point: [0, 3], color: 'yellow', label: '$3$', anchor: 'w'}, {point: [5, 8], color: 'yellow', label: '$8$', anchor: 'w'}]}]},
          {say: 'Not quite. The curve dips below three in the middle. Completing the square gives x minus two, squared, minus one.',
            do: [{math: '= (x - 2)^2 - 1', id: 'cs'}, {draw: {point: [2, -1], id: 'tp', color: 'pink'}}]},
          {say: 'The lowest point is minus one, at x equals two, which is inside the domain. So the outputs run from minus one up to eight.',
            do: [{draw: [{seg: [[-0.8, -1], [-0.8, 8]], id: 'rseg', color: 'pink', label: 'range', labelAt: 0.8, anchor: 'w'}]},
              {math: '-1 \\le f(x) \\le 8', id: 'ans'}, {box: 'ans'}]},
          {say: 'For a straight line there is no turning point, so the least and greatest values are simply at the two ends.',
            do: [{text: 'Straight line: the **ends** give the range.', tone: 'muted'},
              {draw: {fn: '2x+1', domain: [0, 4], id: 'ln', color: 'orange', dashed: true}}, {text: 'e.g. $f(x) = 2x + 1$: no turning point.'}]},
          {say: 'So for a curve, check both ends, and check any turning point that falls inside the domain.',
            do: [{text: 'Ends **and** any turning point inside the domain.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Rules that break',
        layout: 'split',
        figure: {view: [-1, 11, -3, 5], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Some inputs are not allowed. The square root of a negative number is not real, so for root of x minus four, x minus four must be at least zero.',
            do: [{title: 'Natural domains'}, {math: 'f(x) = \\sqrt{x - 4}', id: 'f'}, {math: 'x - 4 \\ge 0 \\;\\Rightarrow\\; x \\ge 4', id: 'd'},
              {draw: [{fn: 'sqrt(x-4)', domain: [4, 11], id: 'c', color: 'blue'}, {point: [4, 0], color: 'pink'}]}]},
          {say: 'The graph starts at four, and a square root is never negative, so the range starts at zero.',
            do: [{math: 'f(x) \\ge 0', id: 'r', note: 'the range'}, {highlight: 'c'}]},
          {say: 'The other danger is dividing by zero. Two over x minus three cannot have x equal to three.',
            do: [{clear: 'all'}, {math: 'g(x) = \\dfrac{2}{x - 3}', id: 'g'}, {math: 'x \\neq 3', id: 'dg', note: 'the domain'},
              {draw: [{fn: '2/(x-3)', color: 'blue'}, {seg: [[3, -3], [3, 5]], dashed: true, color: 'muted', label: '$x = 3$', labelAt: 0.7, anchor: 'w'}]}]},
          {say: 'The curve gets close to that dashed line and never touches it. There is a gap in the domain.',
            do: [{highlight: 'dg'}]},
          {say: 'Two more to remember. The exponential, e to the x, is always positive. And the natural log of x needs x above zero.',
            do: [{clear: 'all'}, {list: ['$e^x$: range $f(x) > 0$', '$\\ln x$: domain $x > 0$']},
              {draw: [{fn: 'exp(x)', domain: [-1, 1.6], id: 'ex', color: 'blue', label: '$e^x$', anchor: 'e'}, {fn: 'ln(x)', domain: [0.05, 11], id: 'lx', color: 'orange', label: '$\\ln x$', labelAt: 0.9, anchor: 's'}]}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-9.5, 1.5, -8, 9], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Your turn. The function f of x equals x plus four, squared, minus seven, for all real x.',
            do: [{title: 'Your turn'}, {math: 'f(x) = (x + 4)^2 - 7', id: 'q'}, {draw: {fn: '(x+4)^2-7', color: 'blue'}}]},
          {say: 'Find its range.',
            do: [{try: 'Find the range of $f(x) = (x + 4)^2 - 7$.', seconds: 7}]},
          {say: 'The lowest point is at minus four, minus seven. The range reads the y value, so f of x is at least minus seven. Not minus four.',
            do: [{answer: '$f(x) \\ge -7$'}, {draw: {point: [-4, -7], color: 'pink', label: '$(-4, -7)$', anchor: 's'}}]}
        ]
      },
      {
        chapter: 'Exam-style: the inverse',
        layout: 'split',
        figure: {view: [-8, 8, -8, 8], equal: true, axes: true, grid: true, ticks: 2, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam style. f of x equals x squared plus six x plus two, for x at least minus three. Find the range and the inverse.',
            do: [{title: 'Range and inverse'}, {math: 'f(x) = x^2 + 6x + 2, \\quad x \\ge -3', id: 'f'},
              {draw: {fn: 'x^2+6x+2', domain: [-3, 1.2], id: 'c', color: 'blue'}}]},
          {say: 'Complete the square: x plus three, squared, minus seven.',
            do: [{math: '= (x + 3)^2 - 7', id: 'cs'}]},
          {say: 'The graph starts at its turning point, minus three, minus seven, and only rises. So the range is f of x at least minus seven.',
            do: [{draw: {point: [-3, -7], color: 'pink', label: '$(-3, -7)$', anchor: 'sw'}}, {math: 'f(x) \\ge -7', id: 'r'}, {box: 'r'}]},
          {say: 'Why the restriction? Without it, the left branch would give each output twice, and there would be no inverse.',
            do: [{draw: {fn: '(x+3)^2-7', domain: [-7.2, -3], color: 'muted', dashed: true}}, {text: 'Left branch: many-one, so no inverse.', tone: 'warn'}]},
          {say: 'For the inverse, write y for f of x, and make x the subject. Add seven to both sides.',
            do: [{clear: 'board'}, {math: 'y + 7 = (x + 3)^2', id: 'a'}]},
          {say: 'Take the square root. Since x is at least minus three, x plus three is not negative, so we take the positive root.',
            do: [{math: 'x + 3 = \\sqrt{y + 7}', id: 'b', note: 'positive root'}]},
          {say: 'So x is minus three plus the root of y plus seven. Swap the letters: f inverse of x is minus three plus root of x plus seven.',
            do: [{math: 'f^{-1}(x) = -3 + \\sqrt{x + 7}', id: 'inv'}, {box: 'inv'}]},
          {say: 'Its graph is the reflection of f in the line y equals x.',
            do: [{draw: [{seg: [[-7.8, -7.8], [7.8, 7.8]], dashed: true, color: 'muted', label: '$y = x$', labelAt: 0.92, anchor: 'se'},
              {fn: '-3+sqrt(x+7)', domain: [-7, 7.8], id: 'ic', color: 'orange'}]}]},
          {say: 'Inputs and outputs swap. So the domain of the inverse is the range of f: x at least minus seven. Its range is the domain of f: at least minus three.',
            do: [{math: 'x \\ge -7', id: 'dd', note: 'domain of $f^{-1}$ = range of $f$'}, {math: 'f^{-1}(x) \\ge -3', id: 'rr', note: 'range of $f^{-1}$ = domain of $f$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. A function gives one output for each input. The domain is the inputs, along the x axis. The range is the outputs, up the y axis.',
            do: [{title: 'Recap'}, {list: ['Function: one output for each input', 'Domain: the $x$ values allowed', 'Range: the $y$ values reached']}]},
          {say: 'Complete the square to find the least or greatest value. Check the ends of any restricted domain, and never divide by zero or root a negative.',
            do: [{list: ['Complete the square: turning point $(-p, q)$', 'Restricted domain: ends **and** turning point', 'Avoid $\\div 0$ and $\\sqrt{\\text{negative}}$']}]},
          {say: 'An inverse swaps domain and range. Now try the practice questions.',
            do: [{text: 'Domain of $f^{-1}$ = range of $f$. Range of $f^{-1}$ = domain of $f$.', tone: 'good'}]}
        ]
      }
    ]
  }
};
