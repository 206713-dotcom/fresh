// Inequalities for contests: squares are non-negative, AM–GM for two and n terms with equality cases,
// optimisation with a fixed sum or product (and splitting terms so the product is fixed), Cauchy–Schwarz
// and its Engel (Titu) form, the QM–AM–GM–HM chain, and the rearrangement idea. Typed answers are the
// extreme value or the point where equality holds.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Pythagorean pairs (p, q, √(p² + q²)). */
const TRIPLES = [[3, 4, 5], [4, 3, 5], [5, 12, 13], [12, 5, 13], [6, 8, 10], [8, 6, 10], [8, 15, 17]];
const VAR = ['x', 'y', 'z'];

export default {
  id: 'al-inequalities',
  title: 'Inequalities: AM–GM and friends',
  unit: 'algebra',
  tier: 'advanced',
  requires: ['al-quadratics'],
  contests: ['AMC 12', 'UKMT Senior', 'BMO1', 'Euclid', 'AIME'],
  summary: 'Find the largest or smallest value of an expression with AM–GM and Cauchy–Schwarz, and say exactly when equality holds.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Many contest problems ask for the least or greatest value of something, with no calculus allowed. Almost every one is solved the same way: find an inequality that bounds the expression by a constant, then show the constant is actually reached. Both halves matter, and the second (the equality case) is where most marks are lost.',
    sections: [
      {
        title: 'Squares are never negative',
        body: [
          'Every real square is at least $0$. That single fact proves a surprising amount. Expanding $(a - b)^2 \\ge 0$ gives $a^2 + b^2 \\ge 2ab$, with equality exactly when $a = b$.',
          'Completing the square finds the minimum of a quadratic: $x^2 - 6x + 13 = (x - 3)^2 + 4 \\ge 4$, with equality at $x = 3$. The same trick works with several variables: $x^2 + y^2 - 2x + 4y + 7 = (x - 1)^2 + (y + 2)^2 + 2 \\ge 2$.'
        ],
        formula: '(a - b)^2 \\ge 0 \\;\\Longleftrightarrow\\; a^2 + b^2 \\ge 2ab'
      },
      {
        title: 'AM–GM for two numbers',
        body: [
          'For **positive** $a$ and $b$, the arithmetic mean is at least the geometric mean: $\\dfrac{a + b}{2} \\ge \\sqrt{ab}$, with equality exactly when $a = b$. (Put $a = u^2$, $b = v^2$ in $(u - v)^2 \\ge 0$.)',
          'There is a picture. Four $a \\times b$ rectangles fit inside a square of side $a + b$, leaving a small square hole of side $a - b$. So $(a + b)^2 = 4ab + (a - b)^2 \\ge 4ab$, and the hole vanishes only when $a = b$.',
          'Read it two ways. With a **fixed product**, the sum is smallest when the numbers are equal: $x + \\tfrac{9}{x} \\ge 2\\sqrt{9} = 6$ for $x > 0$. With a **fixed sum**, the product is largest when they are equal: of all rectangles with perimeter $36$, the $9 \\times 9$ square has the largest area.'
        ],
        formula: '\\frac{a + b}{2} \\ge \\sqrt{ab} \\quad (a, b > 0)',
        tip: 'Before using AM–GM, check two things: every term is positive, and the product (or the sum) really is a constant.'
      },
      {
        title: 'AM–GM for $n$ numbers, and splitting terms',
        body: [
          'For positive $a_1, \\dots, a_n$: $\\dfrac{a_1 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 a_2 \\cdots a_n}$, with equality exactly when all the $a_i$ are equal.',
          'If the product is not constant, **split** a term so that it is. For $x^2 + \\tfrac{16}{x}$ with $x > 0$, write it as $x^2 + \\tfrac{8}{x} + \\tfrac{8}{x}$. The product of the three terms is $64$, so the sum is at least $3\\sqrt[3]{64} = 12$, with equality when $x^2 = \\tfrac{8}{x}$, that is $x = 2$.',
          'Choose the split so that the terms can be equal at the same moment; that is what makes the bound reachable.'
        ],
        formula: '\\frac{a_1 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 \\cdots a_n}'
      },
      {
        title: 'Cauchy–Schwarz and the Engel form',
        body: [
          '**Cauchy–Schwarz**: $(a_1^2 + \\dots + a_n^2)(b_1^2 + \\dots + b_n^2) \\ge (a_1 b_1 + \\dots + a_n b_n)^2$, with equality when the two lists are proportional. It bounds a linear expression by a sum of squares: if $x^2 + y^2 = 1$ then $3x + 4y \\le \\sqrt{3^2 + 4^2} = 5$.',
          'Its **Engel form** (also called Titu’s lemma) handles sums of fractions with squares on top: for positive $b_i$, $\\dfrac{a_1^2}{b_1} + \\dots + \\dfrac{a_n^2}{b_n} \\ge \\dfrac{(a_1 + \\dots + a_n)^2}{b_1 + \\dots + b_n}$, with equality when $\\tfrac{a_1}{b_1} = \\dots = \\tfrac{a_n}{b_n}$.',
          'So if $a + b + c = 6$, then $\\tfrac1a + \\tfrac4b + \\tfrac9c = \\tfrac{1^2}{a} + \\tfrac{2^2}{b} + \\tfrac{3^2}{c} \\ge \\tfrac{(1 + 2 + 3)^2}{6} = 6$, reached at $a, b, c = 1, 2, 3$.'
        ],
        formula: '\\frac{a_1^2}{b_1} + \\dots + \\frac{a_n^2}{b_n} \\ge \\frac{(a_1 + \\dots + a_n)^2}{b_1 + \\dots + b_n}'
      },
      {
        title: 'The mean chain and rearrangement',
        body: [
          'For positive numbers the four classical means come in a fixed order: quadratic mean $\\ge$ arithmetic mean $\\ge$ geometric mean $\\ge$ harmonic mean, all equal only when the numbers are equal. For $1$ and $9$: $\\sqrt{41} \\ge 5 \\ge 3 \\ge \\tfrac95$.',
          'The harmonic mean is the right average for rates. Driving out at $60$ km/h and back at $40$ km/h, the average speed is $\\tfrac{2}{1/60 + 1/40} = 48$ km/h, less than $50$.',
          'The **rearrangement inequality**: if $a_1 \\le \\dots \\le a_n$ and $b_1 \\le \\dots \\le b_n$, the sum of products $a_1 b_{\\sigma(1)} + \\dots$ is largest when the lists are paired in the same order and smallest in opposite order. It explains why $a^2 + b^2 + c^2 \\ge ab + bc + ca$.'
        ],
        formula: '\\sqrt{\\tfrac{a^2 + b^2}{2}} \\ge \\tfrac{a + b}{2} \\ge \\sqrt{ab} \\ge \\tfrac{2}{1/a + 1/b}'
      }
    ],
    keyFacts: [
      {label: 'Squares', tex: 'a^2 + b^2 \\ge 2ab'},
      {label: 'AM–GM, two positive numbers', tex: 'a + b \\ge 2\\sqrt{ab}, \\text{ equality iff } a = b'},
      {label: 'AM–GM, $n$ positive numbers', tex: 'a_1 + \\dots + a_n \\ge n\\sqrt[n]{a_1 \\cdots a_n}'},
      {label: 'Engel form of Cauchy–Schwarz', tex: '\\sum \\frac{a_i^2}{b_i} \\ge \\frac{(\\sum a_i)^2}{\\sum b_i}'},
      {label: 'Cauchy–Schwarz', tex: '(a^2 + b^2)(x^2 + y^2) \\ge (ax + by)^2'},
      {label: 'Mean chain', tex: '\\text{QM} \\ge \\text{AM} \\ge \\text{GM} \\ge \\text{HM}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A fixed product',
      level: 1,
      question: 'Find the least value of $x + \\dfrac{9}{x}$ for $x > 0$, and the value of $x$ where it occurs.',
      steps: [
        {text: 'Both terms are positive and their product is $x \\cdot \\tfrac9x = 9$, a constant. That is the situation AM–GM is made for.', tex: 'x + \\frac9x \\ge 2\\sqrt{x \\cdot \\frac9x} = 2\\sqrt9 = 6'},
        {text: 'A bound is only the minimum if it is reached. AM–GM gives equality when the two terms are equal.', tex: 'x = \\frac9x \\;\\Rightarrow\\; x^2 = 9 \\;\\Rightarrow\\; x = 3'},
        {text: 'Check: $3 + \\tfrac93 = 6$. So $6$ is achieved, and nothing smaller is possible.'}
      ],
      answer: 'The minimum is $6$, at $x = 3$.'
    },
    {
      title: 'A fence against a wall',
      level: 1,
      question: 'A farmer has $60$ m of fencing to make a rectangular pen against a long straight wall, so only three sides need fencing. Find the largest possible area.',
      steps: [
        {text: 'Let the two sides at right angles to the wall be $x$ and the side parallel to it be $y$. The fencing gives the constraint.', tex: '2x + y = 60, \\qquad \\text{area} = xy'},
        {text: 'The sum $2x + y$ is fixed, so apply AM–GM to the two terms $2x$ and $y$ (not to $x$ and $y$, whose sum is not fixed).', tex: '2x \\cdot y \\le \\left(\\frac{2x + y}{2}\\right)^2 = 900'},
        {text: 'So $xy \\le 450$. Equality needs $2x = y$, so $y = 30$ and $x = 15$, which fits the fencing.', tex: 'xy \\le 450'}
      ],
      answer: 'The largest area is $450$ m$^2$ (a $15 \\times 30$ pen).'
    },
    {
      title: 'Splitting a term',
      level: 2,
      question: 'Find the least value of $x^2 + \\dfrac{16}{x}$ for $x > 0$.',
      steps: [
        {text: 'AM–GM on the two terms as they stand gives $2\\sqrt{16x}$, which is not a constant, so it proves nothing. Split $\\tfrac{16}{x}$ into two equal halves so the $x$’s cancel in the product.', tex: 'x^2 + \\frac{8}{x} + \\frac{8}{x}'},
        {text: 'Now three positive terms have product $x^2 \\cdot \\tfrac8x \\cdot \\tfrac8x = 64$, a constant.', tex: 'x^2 + \\frac{8}{x} + \\frac{8}{x} \\ge 3\\sqrt[3]{64} = 12'},
        {text: 'Equality needs all three terms equal: $x^2 = \\tfrac8x$, so $x^3 = 8$ and $x = 2$. Check: $4 + 8 = 12$.'}
      ],
      answer: 'The minimum is $12$, at $x = 2$.'
    },
    {
      title: 'The Engel form',
      level: 2,
      question: 'Positive reals $a, b, c$ satisfy $a + b + c = 6$. Find the least value of $\\dfrac1a + \\dfrac4b + \\dfrac9c$.',
      steps: [
        {text: 'The numerators $1, 4, 9$ are squares, so this is the shape of the Engel form of Cauchy–Schwarz, with the fixed sum in the denominator.', tex: '\\frac{1^2}{a} + \\frac{2^2}{b} + \\frac{3^2}{c} \\ge \\frac{(1 + 2 + 3)^2}{a + b + c}'},
        {text: 'Put in $a + b + c = 6$.', tex: '\\frac{36}{6} = 6'},
        {text: 'Equality needs $\\tfrac1a = \\tfrac2b = \\tfrac3c$, so $a : b : c = 1 : 2 : 3$, giving $a = 1, b = 2, c = 3$. Check: $1 + 2 + 3 = 6$.'}
      ],
      answer: 'The minimum is $6$.'
    },
    {
      title: 'Cauchy–Schwarz on a circle',
      level: 3,
      question: 'Real numbers $x$ and $y$ satisfy $x^2 + y^2 = 25$. Find the greatest value of $3x + 4y$.',
      steps: [
        {text: 'Pair the coefficients $(3, 4)$ with the variables $(x, y)$ in Cauchy–Schwarz.', tex: '(3x + 4y)^2 \\le (3^2 + 4^2)(x^2 + y^2) = 25 \\times 25'},
        {text: 'Take square roots: $3x + 4y \\le 25$.'},
        {text: 'Equality needs $(x, y)$ proportional to $(3, 4)$, so try $(x, y) = (3, 4)$: it lies on the circle because $3^2 + 4^2 = 25$, and it gives the value $25$.', tex: '3(3) + 4(4) = 25'}
      ],
      answer: 'The greatest value is $25$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$x^2 + \\dfrac1x \\ge 2\\sqrt{x}$, so the minimum is $2$.',
      right: 'AM–GM only gives a constant bound when the product is constant. Split: $x^2 + \\tfrac{1}{2x} + \\tfrac{1}{2x} \\ge 3\\sqrt[3]{\\tfrac14}$.',
      why: 'The bound $2\\sqrt{x}$ changes with $x$, so it says nothing about the least value. A constant bound needs the variables to cancel in the product.'
    },
    {
      wrong: 'For $x \\ge 3$, $x + \\dfrac1x \\ge 2$, so the minimum is $2$.',
      right: 'Equality in AM–GM needs $x = 1$, which is not allowed. The expression increases for $x \\ge 1$, so the minimum is at $x = 3$: $\\tfrac{10}{3}$.',
      why: 'A lower bound is only the minimum if it is actually reached. Always check that the equality case is allowed.'
    },
    {
      wrong: '$x + \\dfrac1x \\ge 2$ for every $x \\ne 0$.',
      right: 'Only for $x > 0$. At $x = -1$ the expression is $-2$.',
      why: 'AM–GM is about positive numbers: the geometric mean of a negative number is meaningless.'
    },
    {
      wrong: 'Using the Engel form on $\\dfrac1a + \\dfrac2b$ as $\\dfrac{(1 + 2)^2}{a + b}$.',
      right: 'The numerators must be squares: $\\dfrac{1^2}{a} + \\dfrac{(\\sqrt2)^2}{b} \\ge \\dfrac{(1 + \\sqrt2)^2}{a + b}$.',
      why: 'In the Engel form each numerator is $a_i^2$, and the bound uses the sum of the $a_i$, not of the numerators.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the least value of $x + \\dfrac{16}{x}$ for $x > 0$.',
      answer: {type: 'number', value: 8},
      hint: 'The product of the two terms is constant.',
      solution: ['By AM–GM, $x + \\tfrac{16}{x} \\ge 2\\sqrt{16} = 8$.', 'Equality when $x = \\tfrac{16}{x}$, that is $x = 4$, so $8$ is reached.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Two positive numbers add up to $20$. What is the largest possible value of their product?',
      answer: {type: 'number', value: 100},
      hint: 'With a fixed sum, the product is greatest when the numbers are equal.',
      solution: ['By AM–GM, $\\sqrt{ab} \\le \\tfrac{a + b}{2} = 10$, so $ab \\le 100$.', 'Equality at $a = b = 10$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which statement is true for **all** real numbers $a$ and $b$?',
      answer: {type: 'mcq', choices: ['$a^2 + b^2 \\ge 2ab$', '$a + b \\ge 2\\sqrt{ab}$', '$a^2 + b^2 \\ge (a + b)^2$', '$a + \\dfrac{1}{a} \\ge 2$ whenever $a \\ne 0$'], correct: 0,
        why: {1: 'For negative numbers $\\sqrt{ab}$ may not exist, and $a = b = -1$ gives $-2 \\ge 2$, which is false.', 2: '$(a + b)^2 = a^2 + b^2 + 2ab$, which is bigger when $ab > 0$: try $a = b = 1$.', 3: 'At $a = -1$ the left side is $-2$.'}},
      hint: 'Look for the one that comes from a square being non-negative.',
      solution: ['$a^2 + b^2 - 2ab = (a - b)^2 \\ge 0$ for all real $a, b$.', 'The others fail for negative numbers or for $a = b = 1$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A rectangle has perimeter $36$ cm. What is the largest area it can have, in cm$^2$?',
      answer: {type: 'number', value: 81},
      hint: 'The two side lengths have a fixed sum.',
      solution: ['The sides satisfy $a + b = 18$.', 'By AM–GM, $ab \\le \\left(\\tfrac{18}{2}\\right)^2 = 81$, with equality for the $9 \\times 9$ square.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the least value of $4x + \\dfrac{9}{x}$ for $x > 0$.',
      answer: {type: 'number', value: 12},
      hint: 'Multiply the two terms together: is the product constant?',
      solution: ['$4x \\cdot \\tfrac9x = 36$, so by AM–GM $4x + \\tfrac9x \\ge 2\\sqrt{36} = 12$.', 'Equality when $4x = \\tfrac9x$, so $x = \\tfrac32$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'For $x > 0$, the expression $x + \\dfrac{25}{x}$ takes its least value at $x = a$. Find $a$.',
      answer: {type: 'number', value: 5},
      hint: 'AM–GM becomes an equality when the two terms are equal.',
      solution: ['$x + \\tfrac{25}{x} \\ge 2\\sqrt{25} = 10$.', 'Equality when $x = \\tfrac{25}{x}$, so $x^2 = 25$ and $a = 5$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the least value of $x + \\dfrac{4}{x^2}$ for $x > 0$.',
      answer: {type: 'number', value: 3},
      hint: 'Split $x$ into two equal halves so that the product of three terms is constant.',
      solution: ['$x + \\tfrac4{x^2} = \\tfrac{x}{2} + \\tfrac{x}{2} + \\tfrac{4}{x^2}$, and the product of these three is $1$.', 'By AM–GM the sum is at least $3\\sqrt[3]{1} = 3$.', 'Equality when $\\tfrac{x}{2} = \\tfrac{4}{x^2}$, so $x^3 = 8$ and $x = 2$: $2 + 1 = 3$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Positive reals $a, b, c$ satisfy $abc = 8$. Find the least possible value of $(a + b)(b + c)(c + a)$.',
      answer: {type: 'number', value: 64},
      hint: 'Use AM–GM on each bracket separately, then multiply.',
      solution: ['$a + b \\ge 2\\sqrt{ab}$, $b + c \\ge 2\\sqrt{bc}$, $c + a \\ge 2\\sqrt{ca}$.', 'Multiplying, $(a + b)(b + c)(c + a) \\ge 8\\sqrt{a^2 b^2 c^2} = 8abc = 64$.', 'Equality when $a = b = c = 2$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Positive reals $a$ and $b$ satisfy $a + b = 5$. Find the least value of $\\dfrac4a + \\dfrac9b$.',
      answer: {type: 'number', value: 5},
      hint: 'The numerators are squares: use the Engel form of Cauchy–Schwarz.',
      solution: ['$\\dfrac{2^2}{a} + \\dfrac{3^2}{b} \\ge \\dfrac{(2 + 3)^2}{a + b} = \\dfrac{25}{5} = 5$.', 'Equality when $\\tfrac2a = \\tfrac3b$, so $a = 2$, $b = 3$: $2 + 3 = 5$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The length, width and height of a cuboid add up to $12$ cm. What is the largest volume it can have, in cm$^3$?',
      answer: {type: 'number', value: 64},
      hint: 'Three positive numbers with a fixed sum: when is their product largest?',
      solution: ['By AM–GM for three numbers, $\\sqrt[3]{abc} \\le \\tfrac{a + b + c}{3} = 4$.', 'So $abc \\le 64$, with equality for the $4 \\times 4 \\times 4$ cube.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Real numbers $x$ and $y$ satisfy $x^2 + y^2 = 1$. Find the greatest value of $3x + 4y$.',
      answer: {type: 'number', value: 5},
      hint: 'Cauchy–Schwarz pairs $(3, 4)$ with $(x, y)$.',
      solution: ['$(3x + 4y)^2 \\le (3^2 + 4^2)(x^2 + y^2) = 25$, so $3x + 4y \\le 5$.', 'Equality at $(x, y) = \\left(\\tfrac35, \\tfrac45\\right)$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find the least value of $\\dfrac{x^2 + 2x + 9}{x}$ for $x > 0$.',
      answer: {type: 'number', value: 8},
      hint: 'Divide each term of the numerator by $x$ first.',
      solution: ['$\\dfrac{x^2 + 2x + 9}{x} = x + \\dfrac9x + 2$.', '$x + \\tfrac9x \\ge 6$ by AM–GM, so the expression is at least $8$, with equality at $x = 3$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Alex cycles to a lake at $30$ km/h and back along the same road at $20$ km/h. What is the average speed for the whole trip, in km/h?',
      answer: {type: 'number', value: 24},
      hint: 'Average speed is total distance over total time; the answer is a harmonic mean, not $25$.',
      solution: ['Let the distance each way be $d$. The time is $\\tfrac{d}{30} + \\tfrac{d}{20} = \\tfrac{d}{12}$.', 'Average speed $= \\dfrac{2d}{d/12} = 24$ km/h, the harmonic mean of $30$ and $20$.', 'As the mean chain predicts, it is less than the arithmetic mean $25$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Real numbers $a, b, c$ satisfy $a + 2b + 3c = 14$. Find the least value of $a^2 + b^2 + c^2$.',
      answer: {type: 'number', value: 14},
      hint: 'Cauchy–Schwarz with the coefficient list $(1, 2, 3)$.',
      solution: ['$(a + 2b + 3c)^2 \\le (1 + 4 + 9)(a^2 + b^2 + c^2)$, so $196 \\le 14(a^2 + b^2 + c^2)$.', 'So $a^2 + b^2 + c^2 \\ge 14$.', 'Equality when $(a, b, c)$ is proportional to $(1, 2, 3)$: $(1, 2, 3)$ itself works.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Positive reals $x$ and $y$ satisfy $x + y = 1$. Find the least value of $\\left(1 + \\dfrac1x\\right)\\left(1 + \\dfrac1y\\right)$.',
      answer: {type: 'number', value: 9},
      hint: 'Expand and use $x + y = 1$; everything comes down to $xy$.',
      solution: ['Expanding: $1 + \\tfrac1x + \\tfrac1y + \\tfrac{1}{xy} = 1 + \\tfrac{x + y}{xy} + \\tfrac1{xy} = 1 + \\tfrac{2}{xy}$.', 'By AM–GM, $xy \\le \\left(\\tfrac{x + y}{2}\\right)^2 = \\tfrac14$, so $\\tfrac{2}{xy} \\ge 8$.', 'The least value is $9$, at $x = y = \\tfrac12$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the least value of $x + \\dfrac1x$ for $x \\ge 3$.',
      answer: {type: 'number', value: 10 / 3},
      hint: 'AM–GM gives $2$, but can equality happen here?',
      solution: ['AM–GM gives $x + \\tfrac1x \\ge 2$ only with equality at $x = 1$, which is not allowed.', 'For $y > x \\ge 1$: $\\left(y + \\tfrac1y\\right) - \\left(x + \\tfrac1x\\right) = (y - x)\\left(1 - \\tfrac{1}{xy}\\right) > 0$, so the expression increases.', 'The least value is at $x = 3$: $3 + \\tfrac13 = \\tfrac{10}{3}$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Positive reals $a, b, c$ satisfy $a + b + c = 3$. Find the greatest value of $ab + bc + ca$.',
      answer: {type: 'number', value: 3},
      hint: 'Compare $(a + b + c)^2$ with $3(ab + bc + ca)$, using $a^2 + b^2 + c^2 \\ge ab + bc + ca$.',
      solution: ['Adding $a^2 + b^2 \\ge 2ab$ and its two partners gives $a^2 + b^2 + c^2 \\ge ab + bc + ca$.', 'So $9 = (a + b + c)^2 = a^2 + b^2 + c^2 + 2(ab + bc + ca) \\ge 3(ab + bc + ca)$.', 'Hence $ab + bc + ca \\le 3$, with equality at $a = b = c = 1$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Positive reals $x$ and $y$ satisfy $x + y = 3$. Find the greatest value of $x^2 y$.',
      answer: {type: 'number', value: 4},
      hint: 'Write $x + y$ as $\\tfrac{x}{2} + \\tfrac{x}{2} + y$, so the product of the three parts is a multiple of $x^2 y$.',
      solution: ['$3 = \\tfrac{x}{2} + \\tfrac{x}{2} + y \\ge 3\\sqrt[3]{\\tfrac{x^2 y}{4}}$ by AM–GM.', 'So $\\tfrac{x^2 y}{4} \\le 1$ and $x^2 y \\le 4$.', 'Equality when $\\tfrac{x}{2} = y$, so $x = 2$, $y = 1$: $4 \\times 1 = 4$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // AM–GM with two terms: ax + b/x, asking for the minimum or where it occurs
      id: 'g-amgm2', level: 1,
      make(r) {
        const x0 = r.int(1, 6), a = r.int(1, 5), b = a * x0 * x0, c = r.pick([0, 0, r.int(1, 9)]);
        const min = 2 * a * x0 + c;
        const whereQ = r.chance(0.35);
        const expr = `${a === 1 ? '' : a}x + \\dfrac{${b}}{x}${c ? ` + ${c}` : ''}`;
        return {
          calc: false,
          prompt: whereQ ? `For $x > 0$ the expression $${expr}$ takes its least value at $x = k$. Find $k$.` : `Find the least value of $${expr}$ for $x > 0$.`,
          answer: {type: 'number', value: whereQ ? x0 : min},
          hint: 'The two terms with $x$ have a constant product, so AM–GM applies.',
          solution: [`$${a === 1 ? '' : a}x \\cdot \\dfrac{${b}}{x} = ${a * b}$, so $${a === 1 ? '' : a}x + \\dfrac{${b}}{x} \\ge 2\\sqrt{${a * b}} = ${2 * a * x0}$.`,
            `Equality when $${a === 1 ? '' : a}x = \\dfrac{${b}}{x}$, so $x^2 = ${x0 * x0}$ and $x = ${x0}$.`,
            whereQ ? `So $k = ${x0}$.` : `The least value is $${2 * a * x0}${c ? ` + ${c} = ${min}` : ''}$.`]
        };
      }
    },
    {
      // A fixed sum: largest product or area
      id: 'g-fixed-sum', level: 1,
      make(r) {
        const kind = r.pick(['numbers', 'rect', 'wall']);
        if (kind === 'numbers') {
          const S = 2 * r.int(3, 25);
          return {
            calc: false, prompt: `Two positive numbers add up to $${S}$. What is the largest possible value of their product?`,
            answer: {type: 'number', value: (S / 2) ** 2},
            hint: 'For a fixed sum, the product is largest when the two numbers are equal.',
            solution: [`By AM–GM, $\\sqrt{ab} \\le \\tfrac{a + b}{2} = ${S / 2}$.`, `So $ab \\le ${(S / 2) ** 2}$, with equality at $a = b = ${S / 2}$.`]
          };
        }
        if (kind === 'rect') {
          const P = 4 * r.int(3, 20);
          return {
            calc: false, prompt: `A rectangle has perimeter $${P}$ m. What is the largest area it can have, in m$^2$?`,
            answer: {type: 'number', value: (P / 4) ** 2},
            hint: 'The length and width have a fixed sum. When is their product largest?',
            solution: [`The sides satisfy $a + b = ${P / 2}$.`, `By AM–GM, $ab \\le \\left(\\tfrac{${P / 2}}{2}\\right)^2 = ${(P / 4) ** 2}$, with equality for the $${P / 4} \\times ${P / 4}$ square.`]
          };
        }
        const L = 4 * r.int(5, 30);
        return {
          calc: false, prompt: `A rectangular pen is built against a long wall using $${L}$ m of fencing for the other three sides. What is the largest area it can enclose, in m$^2$?`,
          answer: {type: 'number', value: L * L / 8},
          hint: 'If the sides at right angles to the wall are $x$ and the other is $y$, then $2x + y$ is fixed. Apply AM–GM to $2x$ and $y$.',
          solution: [`$2x + y = ${L}$ and the area is $xy = \\tfrac12 (2x)(y)$.`, `By AM–GM, $(2x)\\,y \\le \\left(\\tfrac{${L}}{2}\\right)^2 = ${L * L / 4}$, so $xy \\le ${L * L / 8}$.`, `Equality when $2x = y = ${L / 2}$, so $x = ${L / 4}$.`]
        };
      }
    },
    {
      // (x² + bx + c²)/x = x + c²/x + b
      id: 'g-rational-min', level: 2,
      make(r) {
        const c = r.int(1, 7), b = r.int(-3, 8);
        const num = tex.poly([1, b, c * c]);
        return {
          calc: false,
          prompt: `Find the least value of $\\dfrac{${num}}{x}$ for $x > 0$.`,
          answer: {type: 'number', value: 2 * c + b},
          hint: 'Divide every term of the numerator by $x$.',
          solution: [`$\\dfrac{${num}}{x} = x + \\dfrac{${c * c}}{x}${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}$.`,
            `By AM–GM, $x + \\dfrac{${c * c}}{x} \\ge 2\\sqrt{${c * c}} = ${2 * c}$, with equality at $x = ${c}$.`,
            `So the least value is $${tex.num(2 * c + b)}$.`]
        };
      }
    },
    {
      // Engel form: p²/a + q²/b (+ w²/c) with a fixed sum
      id: 'g-titu', level: 2,
      make(r) {
        const three = r.chance(0.4);
        const ws = three ? r.pickN([1, 2, 3, 4, 5], 3).sort((u, v) => u - v) : r.pickN([1, 2, 3, 4, 5, 6], 2).sort((u, v) => u - v);
        const k = r.int(1, 3), T = ws.reduce((s, w) => s + w, 0), S = k * T;
        const vars = three ? ['a', 'b', 'c'] : ['a', 'b'];
        const expr = ws.map((w, i) => `\\dfrac{${w * w}}{${vars[i]}}`).join(' + ');
        const squares = ws.map((w, i) => `\\dfrac{${w}^2}{${vars[i]}}`).join(' + ');
        return {
          calc: false,
          prompt: `Positive reals ${vars.map(v => `$${v}$`).join(three ? ', ' : ' and ').replace(/, (\$c\$)$/, ' and $1')} satisfy $${vars.join(' + ')} = ${S}$. Find the least value of $${expr}$.`,
          answer: {type: 'number', value: T * T / S},
          hint: 'Every numerator is a perfect square. That is the shape of the Engel form of Cauchy–Schwarz.',
          solution: [`$${squares} \\ge \\dfrac{(${ws.join(' + ')})^2}{${vars.join(' + ')}} = \\dfrac{${T * T}}{${S}} = ${tex.frac(T * T, S)}$.`,
            `Equality when $${ws.map((w, i) => `\\tfrac{${w}}{${vars[i]}}`).join(' = ')}$, that is $${vars.map((v, i) => `${v} = ${k * ws[i]}`).join(', ')}$, which add up to $${S}$.`]
        };
      }
    },
    {
      // AM–GM for three numbers: fixed product or fixed sum
      id: 'g-amgm3', level: 2,
      make(r) {
        const k = r.int(2, 9);
        const kind = r.pick(['minsum', 'maxprod', 'box']);
        if (kind === 'minsum') {
          return {
            calc: false, prompt: `Positive reals $x, y, z$ satisfy $xyz = ${k ** 3}$. Find the least possible value of $x + y + z$.`,
            answer: {type: 'number', value: 3 * k},
            hint: 'AM–GM for three numbers turns a fixed product into a lower bound for the sum.',
            solution: [`$\\dfrac{x + y + z}{3} \\ge \\sqrt[3]{xyz} = \\sqrt[3]{${k ** 3}} = ${k}$.`, `So $x + y + z \\ge ${3 * k}$, with equality at $x = y = z = ${k}$.`]
          };
        }
        if (kind === 'maxprod') {
          return {
            calc: false, prompt: `Positive reals $x, y, z$ satisfy $x + y + z = ${3 * k}$. Find the greatest possible value of $xyz$.`,
            answer: {type: 'number', value: k ** 3},
            hint: 'AM–GM for three numbers turns a fixed sum into an upper bound for the product.',
            solution: [`$\\sqrt[3]{xyz} \\le \\dfrac{x + y + z}{3} = ${k}$.`, `So $xyz \\le ${k ** 3}$, with equality at $x = y = z = ${k}$.`]
          };
        }
        return {
          calc: false, prompt: `An open-air sculpture is a cuboid whose length, width and height add up to $${3 * k}$ m. What is the largest volume it can have, in m$^3$?`,
          answer: {type: 'number', value: k ** 3},
          hint: 'Three lengths with a fixed sum: when is their product largest?',
          solution: [`By AM–GM, $\\sqrt[3]{abc} \\le \\dfrac{a + b + c}{3} = ${k}$.`, `So the volume is at most $${k}^3 = ${k ** 3}$, reached by the $${k} \\times ${k} \\times ${k}$ cube.`]
        };
      }
    },
    {
      // Cauchy–Schwarz: max of px + qy on a circle, or min of a sum of squares on a plane
      id: 'g-cauchy', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const [p, q, h] = r.pick(TRIPLES), R = r.int(1, 6);
          return {
            calc: false, prompt: `Real numbers $x$ and $y$ satisfy $x^2 + y^2 = ${R * R}$. Find the greatest value of $${p}x + ${q}y$.`,
            answer: {type: 'number', value: R * h},
            hint: `Cauchy–Schwarz pairs $(${p}, ${q})$ with $(x, y)$.`,
            solution: [`$(${p}x + ${q}y)^2 \\le (${p}^2 + ${q}^2)(x^2 + y^2) = ${h * h} \\times ${R * R}$.`,
              `So $${p}x + ${q}y \\le ${h} \\times ${R} = ${R * h}$.`,
              `Equality when $(x, y)$ is proportional to $(${p}, ${q})$: $(x, y) = \\left(${tex.frac(p * R, h)}, ${tex.frac(q * R, h)}\\right)$.`]
          };
        }
        const n = r.pick([2, 3]);
        const cs = Array.from({length: n}, () => r.int(1, 4));
        const Q = cs.reduce((s, c) => s + c * c, 0), C = r.int(2, 12);
        const lhs = cs.map((c, i) => `${c === 1 ? '' : c}${VAR[i]}`).join(' + ');
        const sq = VAR.slice(0, n).map(v => `${v}^2`).join(' + ');
        return {
          calc: false, prompt: `Real numbers ${VAR.slice(0, n).map(v => `$${v}$`).join(n === 3 ? ', ' : ' and ')} satisfy $${lhs} = ${C}$. Find the least value of $${sq}$.`,
          answer: {type: 'number', value: C * C / Q},
          hint: `Cauchy–Schwarz with the coefficient list $(${cs.join(', ')})$.`,
          solution: [`$(${lhs})^2 \\le (${cs.map(c => `${c}^2`).join(' + ')})(${sq})$, so $${C * C} \\le ${Q}(${sq})$.`,
            `So $${sq} \\ge ${tex.frac(C * C, Q)}$.`,
            `Equality when the variables are proportional to $(${cs.join(', ')})$, namely $(${VAR.slice(0, n).join(', ')}) = \\left(${cs.map(c => tex.frac(c * C, Q)).join(', ')}\\right)$.`]
        };
      }
    },
    {
      // Splitting terms so that AM–GM has a constant product
      id: 'g-split', level: 3,
      make(r) {
        const form = r.pick(['sq', 'lin', 'cube']);
        if (form === 'sq') {
          const k = r.int(1, 5), m = 2 * k ** 3;
          return {
            calc: false, prompt: `Find the least value of $x^2 + \\dfrac{${m}}{x}$ for $x > 0$.`,
            answer: {type: 'number', value: 3 * k * k},
            hint: `Split $\\dfrac{${m}}{x}$ into two equal halves so that the product of three terms is constant.`,
            solution: [`$x^2 + \\dfrac{${k ** 3}}{x} + \\dfrac{${k ** 3}}{x}$ has product $${k ** 6}$.`,
              `By AM–GM the sum is at least $3\\sqrt[3]{${k ** 6}} = ${3 * k * k}$.`,
              `Equality when $x^2 = \\dfrac{${k ** 3}}{x}$, so $x = ${k}$.`]
          };
        }
        if (form === 'lin') {
          const k = r.int(1, 5), m = 4 * k ** 3;
          return {
            calc: false, prompt: `Find the least value of $x + \\dfrac{${m}}{x^2}$ for $x > 0$.`,
            answer: {type: 'number', value: 3 * k},
            hint: 'Split $x$ into two equal halves so that the product of three terms is constant.',
            solution: [`$\\dfrac{x}{2} + \\dfrac{x}{2} + \\dfrac{${m}}{x^2}$ has product $${k ** 3}$.`,
              `By AM–GM the sum is at least $3\\sqrt[3]{${k ** 3}} = ${3 * k}$.`,
              `Equality when $\\dfrac{x}{2} = \\dfrac{${m}}{x^2}$, so $x^3 = ${8 * k ** 3}$ and $x = ${2 * k}$.`]
          };
        }
        const k = r.int(1, 3), m = 3 * k ** 4;
        return {
          calc: false, prompt: `Find the least value of $x^3 + \\dfrac{${m}}{x}$ for $x > 0$.`,
          answer: {type: 'number', value: 4 * k ** 3},
          hint: `Split $\\dfrac{${m}}{x}$ into three equal parts and use AM–GM on four terms.`,
          solution: [`$x^3 + \\dfrac{${k ** 4}}{x} + \\dfrac{${k ** 4}}{x} + \\dfrac{${k ** 4}}{x}$ has product $${k ** 12}$.`,
            `By AM–GM the sum is at least $4\\sqrt[4]{${k ** 12}} = ${4 * k ** 3}$.`,
            `Equality when $x^3 = \\dfrac{${k ** 4}}{x}$, so $x^4 = ${k ** 4}$ and $x = ${k}$.`]
        };
      }
    },
    {
      // Equality not allowed: x + k²/x on x ≥ c with c > k
      id: 'g-restricted', level: 3,
      make(r) {
        const k = r.int(1, 4), c = r.int(k + 1, k + 5);
        const val = c + (k * k) / c;
        return {
          calc: false,
          prompt: `Find the least value of $x + \\dfrac{${k * k}}{x}$ for $x \\ge ${c}$.`,
          answer: {type: 'number', value: val},
          hint: 'AM–GM gives a bound, but is its equality case allowed here?',
          solution: [`AM–GM gives $x + \\dfrac{${k * k}}{x} \\ge ${2 * k}$, but only with equality at $x = ${k}$, which is not allowed.`,
            `For $y > x \\ge ${k}$: $\\left(y + \\tfrac{${k * k}}{y}\\right) - \\left(x + \\tfrac{${k * k}}{x}\\right) = (y - x)\\left(1 - \\tfrac{${k * k}}{xy}\\right) > 0$, so the expression increases on $x \\ge ${c}$.`,
            `The least value is at $x = ${c}$: $${c} + ${tex.frac(k * k, c)} = ${tex.frac(c * c + k * k, c)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Squares are never negative',
        layout: 'board',
        beats: [
          {say: 'Contest problems love to ask for the smallest or largest value of something. With no calculus, we need inequalities.',
            do: [{title: 'Bounds and equality'}, {text: 'Prove a bound, then show it is **reached**', tone: 'accent'}]},
          {say: 'Everything starts from one fact: a real square is never negative. Expand a minus b, all squared, and you get a squared plus b squared is at least two a b.',
            do: [{math: '(a - b)^2 \\ge 0', id: 'a'}, {math: 'a^2 + b^2 \\ge 2ab', id: 'b'}, {box: 'b'}]},
          {say: 'Equality happens only when the square is zero, that is when a equals b. Keep track of equality every time.',
            do: [{text: 'Equality $\\iff a = b$', tone: 'good'}]},
          {say: 'Completing the square finds minimums too. x squared minus six x plus thirteen is x minus three, squared, plus four. So the least value is four, at x equals three.',
            do: [{clear: 'board'}, {math: 'x^2 - 6x + 13 = (x - 3)^2 + 4 \\ge 4', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'AM–GM: the picture',
        layout: 'split',
        figure: {view: [-0.5, 8.5, -0.5, 8.5], equal: true},
        beats: [
          {say: 'Here is why the arithmetic mean beats the geometric mean. Take four rectangles, each five by three.',
            do: [{title: 'AM–GM'}, {draw: [{rect: [[0, 0], 5, 3], id: 'R1', color: 'blue', fill: true, label: '$ab$'}, {rect: [[5, 0], 3, 5], id: 'R2', color: 'blue', fill: true, label: '$ab$'},
              {rect: [[3, 5], 5, 3], id: 'R3', color: 'blue', fill: true, label: '$ab$'}, {rect: [[0, 3], 3, 5], id: 'R4', color: 'blue', fill: true, label: '$ab$'}]}]},
          {say: 'They fit inside a square of side a plus b, which is eight. But they leave a small square hole in the middle, of side a minus b.',
            do: [{draw: [{rect: [[3, 3], 2, 2], id: 'hole', color: 'pink', fill: true}, {label: [4, -0.35], text: '$a + b$', color: 'yellow'}]},
              {math: '(a + b)^2 = 4ab + (a - b)^2', id: 'a'}]},
          {say: 'The hole has area at least zero. So a plus b, squared, is at least four a b. Take square roots and halve.',
            do: [{highlight: 'hole'}, {math: '(a + b)^2 \\ge 4ab', id: 'b'}, {math: '\\frac{a + b}{2} \\ge \\sqrt{ab}', id: 'c'}, {box: 'c'}]},
          {say: 'The hole disappears only when a equals b, when the four rectangles become squares. That is the equality case.',
            do: [{fade: 'hole'}, {text: 'Equality $\\iff a = b$', tone: 'good'}]},
          {say: 'This only works for positive numbers. A side length cannot be negative, and nor can the numbers in AM–GM.',
            do: [{text: 'Only for **positive** $a, b$', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Fixed product, fixed sum',
        layout: 'board',
        beats: [
          {say: 'Find the least value of x plus nine over x, for positive x. The product of the two terms is nine, a constant. Perfect for AM–GM.',
            do: [{title: 'A fixed product'}, {math: 'x + \\frac9x \\ge 2\\sqrt{x \\cdot \\tfrac9x} = 6', id: 'a'}]},
          {say: 'Is six actually reached? Equality needs x equal to nine over x, so x is three. And three plus three is six. So the minimum is six.',
            do: [{math: 'x = \\tfrac9x \\;\\Rightarrow\\; x = 3', id: 'b'}, {box: 'a'}]},
          {say: 'Now a fixed sum. Sixty metres of fence makes three sides of a pen against a wall. Two sides of x, one side of y.',
            do: [{clear: 'board'}, {title: 'A fixed sum'}, {math: '2x + y = 60, \\quad \\text{area} = xy', id: 'c'}]},
          {say: 'The fixed sum is of two x and y, so apply AM–GM to those two. Their product is at most thirty squared, nine hundred, so the area is at most four hundred and fifty.',
            do: [{math: '2x \\cdot y \\le 30^2 = 900', id: 'd'}, {math: 'xy \\le 450', id: 'e'}, {box: 'e'}]},
          {say: 'Equality when two x equals y, so y is thirty and x is fifteen.',
            do: [{text: 'Pen $15 \\times 30$: area $450$ m$^2$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'More terms',
        layout: 'board',
        beats: [
          {say: 'AM–GM works for any number of positive terms. The average is at least the n th root of the product.',
            do: [{title: 'AM–GM for $n$ terms'}, {math: '\\frac{a_1 + \\dots + a_n}{n} \\ge \\sqrt[n]{a_1 \\cdots a_n}', id: 'a'}]},
          {say: 'Find the least value of x squared plus sixteen over x. Two terms give a product of sixteen x. Not constant, so useless.',
            do: [{clear: 'board'}, {math: 'x^2 + \\frac{16}{x}', id: 'b'}, {math: '2\\sqrt{16x}\\; ?', id: 'c'}, {strike: 'c'}]},
          {say: 'The trick: split sixteen over x into two halves. Now three terms, whose product is x squared times eight over x times eight over x. That is sixty four.',
            do: [{math: 'x^2 + \\frac{8}{x} + \\frac{8}{x}', id: 'd'}]},
          {say: 'Your turn. Use AM–GM on the three terms. What is the least value, and where?',
            do: [{try: 'Find the minimum of $x^2 + \\frac8x + \\frac8x$.', seconds: 7}]},
          {say: 'Three times the cube root of sixty four is twelve. Equality when x squared equals eight over x, so x is two. Four plus eight is twelve.',
            do: [{answer: '$\\ge 3\\sqrt[3]{64} = 12$, at $x = 2$'}]}
        ]
      },
      {
        chapter: 'Cauchy–Schwarz',
        layout: 'board',
        beats: [
          {say: 'The next big tool is Cauchy–Schwarz. A sum of squares times a sum of squares is at least the square of the dot product.',
            do: [{title: 'Cauchy–Schwarz'}, {math: '(a^2 + b^2)(x^2 + y^2) \\ge (ax + by)^2', id: 'a'}]},
          {say: 'If x squared plus y squared is twenty five, how big can three x plus four y be? At most five times five, which is twenty five.',
            do: [{math: '(3x + 4y)^2 \\le 25 \\times 25', id: 'b'}, {math: '3x + 4y \\le 25', id: 'c'}, {box: 'c'}]},
          {say: 'A version for fractions is called the Engel form, or Titu’s lemma. When the numerators are squares, add the square roots on top and the denominators below.',
            do: [{clear: 'board'}, {math: '\\frac{a_1^2}{b_1} + \\frac{a_2^2}{b_2} + \\frac{a_3^2}{b_3} \\ge \\frac{(a_1 + a_2 + a_3)^2}{b_1 + b_2 + b_3}', id: 'd'}]},
          {say: 'If a plus b plus c is six, then one over a, plus four over b, plus nine over c, is at least one plus two plus three, squared, over six. That is six.',
            do: [{math: '\\frac1a + \\frac4b + \\frac9c \\ge \\frac{(1 + 2 + 3)^2}{6} = 6', id: 'e'}, {box: 'e'}]},
          {say: 'Equality when a, b and c are in the ratio one to two to three. So a is one, b is two, c is three.',
            do: [{text: 'Equality at $(a, b, c) = (1, 2, 3)$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'The mean chain',
        layout: 'split',
        figure: {view: [0, 4, 0, 7.5], axes: 'x'},
        beats: [
          {say: 'Take the numbers one and nine. Here are four different averages of them.',
            do: [{title: 'Four means of $1$ and $9$'}, {draw: {bars: {values: [6.4, 5, 3, 1.8], labels: ['QM', 'AM', 'GM', 'HM']}, id: 'B', color: 'blue'}}]},
          {say: 'The quadratic mean is the root of the average square, about six point four. The arithmetic mean is five. The geometric mean is three.',
            do: [{math: '\\sqrt{\\tfrac{1 + 81}{2}} \\approx 6.4, \\quad 5, \\quad 3', id: 'a'}]},
          {say: 'The harmonic mean, two over the sum of the reciprocals, is nine fifths. They always come in this order, and they are equal only when the numbers are equal.',
            do: [{math: '\\frac{2}{1 + \\tfrac19} = \\frac95', id: 'b'}, {math: '\\text{QM} \\ge \\text{AM} \\ge \\text{GM} \\ge \\text{HM}', id: 'c'}, {box: 'c'}]},
          {say: 'The harmonic mean is the right average for speeds. Out at sixty, back at forty, and the average speed is forty eight, not fifty.',
            do: [{clear: 'board'}, {math: '\\frac{2}{\\tfrac1{60} + \\tfrac1{40}} = 48', id: 'd'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Trap one: the bound must be a constant. Saying x squared plus one over x is at least two root x tells you nothing.',
            do: [{title: 'Common traps'}, {math: 'x^2 + \\frac1x \\ge 2\\sqrt{x}', id: 'a'}, {strike: 'a'}]},
          {say: 'Trap two: equality must be allowed. For x at least three, x plus one over x is at least two, but two needs x equal to one. The true minimum is at three: ten thirds.',
            do: [{math: 'x \\ge 3: \\quad x + \\frac1x \\ge 3 + \\frac13 = \\frac{10}{3}', id: 'b'}, {box: 'b'}]},
          {say: 'Trap three: negatives. At x equal to minus one, x plus one over x is minus two. AM–GM needs positive terms.',
            do: [{text: 'Check every term is **positive**', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Squares are never negative. AM–GM turns a fixed product into a lower bound for a sum, and a fixed sum into an upper bound for a product.',
            do: [{title: 'Recap'}, {list: ['$(a - b)^2 \\ge 0$', 'AM–GM: fix the product or the sum', 'Split terms so the product is constant', 'Engel form for fractions with square tops', 'Always find the equality case']}]},
          {say: 'Split terms to make the product constant, use Cauchy–Schwarz for squares and fractions, and always check the equality case is reachable.',
            do: [{math: '\\text{bound} + \\text{equality} = \\text{answer}', id: 'z'}, {box: 'z'}]}
        ]
      }
    ]
  }
};
