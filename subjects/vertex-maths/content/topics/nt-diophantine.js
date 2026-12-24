// Integer equations (Vertex advanced): linear Diophantine equations ax + by = c (Bézout, the general solution,
// counting positive solutions, the Frobenius coin problem), Simon's favourite factoring trick, difference of
// squares x² − y² = n, reciprocal equations, bounding arguments and using a modulus to show there are no
// solutions. Contest style, no calculator.
import {gcd, factors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** All [x, y] with x, y ≥ lo and ax + by = c (a, b > 0). */
function linSols(a, b, c, lo = 0) {
  const out = [];
  for (let x = lo; a * x <= c - b * lo; x++) if ((c - a * x) % b === 0) out.push([x, (c - a * x) / b]);
  return out;
}
/** Positive solutions of x² − y² = n. */
function diffSq(n) {
  const out = [];
  for (const d of factors(n)) {
    const e = n / d;
    if (d < e && (d + e) % 2 === 0) out.push([(d + e) / 2, (e - d) / 2]);
  }
  return out;
}
/** Amounts that cannot be made from non-negative combinations of the coins. */
function unmakeable(coins, limit = 400) {
  const ok = [true], bad = [];
  for (let n = 1; n <= limit; n++) { ok[n] = coins.some(c => n >= c && ok[n - c]); if (!ok[n]) bad.push(n); }
  return bad;
}
const tau = n => factors(n).length;
const pairList = ps => ps.map(([x, y]) => `(${x}, ${y})`).join(', ');

// Lattice figure for the video: the line 2x + 3y = 12.
const LATTICE = {view: [-1, 8, -1, 6], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1, equal: true};

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-diophantine',
  title: 'Integer equations',
  unit: 'number',
  tier: 'advanced',
  requires: ['nt-modular'],
  contests: ['AMC 10', 'AMC 12', 'UKMT Senior', 'AIME', 'BMO1'],
  summary: 'Solve equations in whole numbers: find and count solutions of ax + by = c, factorise with Simon’s trick and difference of squares, bound the variables, and use a modulus to prove there are none.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'An equation like $7x + 11y = 500$ has infinitely many real solutions, but only a handful in positive integers, and contest questions love to ask how many. Equations in integers are called **Diophantine**, after Diophantus of Alexandria. A small toolkit handles most of them: a gcd test, a general solution, a factorisation, a bound, or a modulus.',
    sections: [
      {
        title: 'Linear equations: Bézout',
        body: [
          '**Bézout’s identity**: the integers of the form $ax + by$ are exactly the multiples of $g = \\gcd(a, b)$. So $ax + by = c$ has integer solutions if and only if $g \\mid c$. $6x + 9y = 20$ has none, since every $6x + 9y$ is a multiple of $3$.',
          'To find one solution, work modulo the smaller coefficient. For $7x + 11y = 500$: mod $7$, $11y \\equiv 500$, that is $4y \\equiv 3$, so $y \\equiv 6 \\pmod 7$. Then $y = 6$ gives $7x = 434$ and $x = 62$. (Euclid’s algorithm run backwards also works, and is the systematic method.)'
        ],
        formula: 'ax + by = c \\text{ solvable in integers} \\iff \\gcd(a, b) \\mid c'
      },
      {
        title: 'The general solution and counting',
        body: [
          'From one solution $(x_0, y_0)$, every other solution is found by trading: adding $\\tfrac{b}{g}$ to $x$ and taking $\\tfrac{a}{g}$ from $y$ keeps $ax + by$ the same. So the solutions are $x = x_0 + \\tfrac{b}{g}t$, $y = y_0 - \\tfrac{a}{g}t$ for integers $t$, and there are no others.',
          'To **count** positive solutions, write the conditions $x > 0$ and $y > 0$ as inequalities on $t$. For $7x + 11y = 500$: $x = 62 - 11t > 0$ and $y = 6 + 7t > 0$ give $0 \\le t \\le 5$: six solutions.',
          'With coins of coprime values $a$ and $b$, every amount above $ab - a - b$ can be paid and $ab - a - b$ cannot (the **Frobenius** or “Chicken McNugget” theorem); exactly $\\tfrac{(a - 1)(b - 1)}{2}$ amounts are impossible.'
        ],
        formula: 'x = x_0 + \\tfrac{b}{g}t, \\quad y = y_0 - \\tfrac{a}{g}t',
        tip: 'Consecutive solutions differ by $\\tfrac{b}{g}$ in $x$. If you find two solutions closer than that, you have made an arithmetic slip.'
      },
      {
        title: 'Factoring tricks',
        body: [
          'An equation with an $xy$ term and linear terms can often be turned into a product equal to a constant: this is **Simon’s favourite factoring trick**. $xy + ax + by = c$ becomes $(x + b)(y + a) = c + ab$, and then each solution is a factor pair of $c + ab$.',
          'Reciprocal equations work the same way: $\\tfrac1x + \\tfrac1y = \\tfrac1n$ clears to $xy - nx - ny = 0$, that is $(x - n)(y - n) = n^2$. In positive integers both brackets must be positive, so there are $d(n^2)$ ordered solutions.',
          'When counting, remember the **negative** factor pairs, and then check them against any positivity conditions.'
        ],
        formula: 'xy + ax + by = c \\iff (x + b)(y + a) = c + ab'
      },
      {
        title: 'Difference of squares',
        body: [
          '$x^2 - y^2 = n$ factorises as $(x - y)(x + y) = n$. Write $n = de$ with $d \\le e$; then $x = \\tfrac{d + e}{2}$ and $y = \\tfrac{e - d}{2}$, so $d$ and $e$ must have the **same parity**.',
          'If $n$ is odd, every factor pair works. If $n \\equiv 2 \\pmod 4$, no pair works (one factor would be odd and the other even). If $4 \\mid n$, use pairs of even factors. So the numbers that are a difference of two squares are exactly those not $\\equiv 2 \\pmod 4$.'
        ],
        formula: 'x^2 - y^2 = (x - y)(x + y)'
      },
      {
        title: 'Bounding and ruling out',
        body: [
          'Order the variables and bound the smallest. For $\\tfrac1a + \\tfrac1b + \\tfrac1c = 1$ with $a \\le b \\le c$: $\\tfrac1a$ is the largest term, so $\\tfrac3a \\ge 1$ and $a \\le 3$. Each case leaves a two-variable equation that factorises, giving $(3, 3, 3)$, $(2, 4, 4)$, $(2, 3, 6)$.',
          'A modulus can show there are **no** solutions at all. $x^2 - 5y^2 = 2027$ would need $x^2 \\equiv 2 \\pmod 5$, but squares mod $5$ are only $0, 1, 4$.'
        ],
        tip: 'Choose the modulus that kills a term: mod $5$ removes $5y^2$, mod $4$ suits sums of squares, mod $3$ or $9$ suits cubes.'
      }
    ],
    keyFacts: [
      {label: 'Bézout', tex: 'ax + by = c \\text{ solvable} \\iff \\gcd(a, b) \\mid c'},
      {label: 'General solution, $g = \\gcd(a, b)$', tex: '(x_0 + \\tfrac{b}{g}t, \\; y_0 - \\tfrac{a}{g}t)'},
      {label: 'Frobenius (coprime $a, b$)', tex: '\\text{largest impossible amount} = ab - a - b'},
      {label: 'Simon’s favourite factoring trick', tex: 'xy + ax + by + ab = (x + b)(y + a)'},
      {label: 'Reciprocals', tex: '\\tfrac1x + \\tfrac1y = \\tfrac1n \\iff (x - n)(y - n) = n^2'},
      {label: 'Difference of two squares', tex: 'n = x^2 - y^2 \\text{ possible} \\iff n \\not\\equiv 2 \\pmod 4'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Making 100p from 5p and 7p stamps',
      level: 1,
      question: 'In how many ways can you pay exactly $100$p using only $5$p and $7$p stamps?',
      steps: [
        {text: 'Let $x$ be the number of $5$p stamps and $y$ the number of $7$p stamps, both $\\ge 0$.', tex: '5x + 7y = 100'},
        {text: '$5x$ and $100$ are multiples of $5$, so $7y$ must be too; since $\\gcd(5, 7) = 1$, $y$ is a multiple of $5$.', tex: 'y \\in \\{0, 5, 10\\} \\quad (7y \\le 100)'},
        {text: 'Each $y$ gives one $x$.', tex: '(20, 0), \\; (13, 5), \\; (6, 10)'}
      ],
      answer: '$3$ ways'
    },
    {
      title: 'Counting positive solutions',
      level: 2,
      question: 'How many pairs of positive integers $(x, y)$ satisfy $7x + 11y = 500$?',
      steps: [
        {text: '$\\gcd(7, 11) = 1$ divides $500$, so solutions exist. Find one by working mod $7$, where $7x$ disappears.', tex: '11y \\equiv 500 \\pmod 7 \\;\\Rightarrow\\; 4y \\equiv 3 \\;\\Rightarrow\\; y \\equiv 6'},
        {text: 'Use $y = 6$ to find $x$.', tex: '7x = 500 - 66 = 434 \\;\\Rightarrow\\; x = 62'},
        {text: 'Trading $11$ of $x$ for $7$ of $y$ keeps $7x + 11y$ fixed ($7 \\times 11 = 11 \\times 7$), and gives every solution.', tex: 'x = 62 - 11t, \\quad y = 6 + 7t'},
        {text: 'Positivity: $62 - 11t > 0$ gives $t \\le 5$, and $6 + 7t > 0$ gives $t \\ge 0$.', tex: 't = 0, 1, 2, 3, 4, 5'}
      ],
      answer: '$6$ pairs'
    },
    {
      title: 'Simon’s favourite factoring trick',
      level: 2,
      question: 'Find the number of pairs of positive integers $(x, y)$ with $xy = 3x + 4y$.',
      steps: [
        {text: 'Move everything to one side. The terms $xy - 3x - 4y$ are the start of a product of two brackets.', tex: 'xy - 3x - 4y = 0'},
        {text: 'Since $(x - 4)(y - 3) = xy - 3x - 4y + 12$, add $12$ to both sides.', tex: '(x - 4)(y - 3) = 12'},
        {text: 'Could both brackets be negative? Then $x \\ge 1$ and $y \\ge 1$ give $x - 4 \\ge -3$ and $y - 3 \\ge -2$, so their product would be at most $3 \\times 2 = 6 < 12$. So both brackets are positive.'},
        {text: 'Each positive factor pair of $12$ gives one solution.', tex: '(5, 15), (6, 9), (7, 7), (8, 6), (10, 5), (16, 4)'}
      ],
      answer: '$6$ pairs'
    },
    {
      title: 'A difference of squares',
      level: 3,
      question: 'How many pairs of positive integers $(x, y)$ satisfy $x^2 - y^2 = 2025$?',
      steps: [
        {text: 'Factorise the left side; the two brackets multiply to $2025$.', tex: '(x - y)(x + y) = 2025 = 3^4 \\cdot 5^2'},
        {text: 'Put $d = x - y$ and $e = x + y$. Then $x = \\tfrac{d + e}{2}$ and $y = \\tfrac{e - d}{2}$, so we need $d < e$ (for $y > 0$) and $d, e$ of the same parity. $2025$ is odd, so all its divisors are odd and parity is automatic.'},
        {text: '$2025$ has $(4 + 1)(2 + 1) = 15$ divisors. One of them is $45 = \\sqrt{2025}$, which gives $d = e$ and $y = 0$. The other $14$ split into $7$ pairs with $d < e$.', tex: '\\tfrac{15 - 1}{2} = 7'}
      ],
      answer: '$7$ pairs'
    },
    {
      title: 'Unit fractions',
      level: 3,
      question: 'How many ordered pairs of positive integers $(x, y)$ satisfy $\\dfrac1x + \\dfrac1y = \\dfrac1{12}$?',
      steps: [
        {text: 'Clear the fractions by multiplying by $12xy$.', tex: '12y + 12x = xy \\;\\Rightarrow\\; xy - 12x - 12y = 0'},
        {text: 'Complete the product, Simon-style.', tex: '(x - 12)(y - 12) = 144'},
        {text: 'Both $x, y > 12$, because $\\tfrac1x < \\tfrac1{12}$. So both brackets are positive and every positive divisor $d$ of $144$ gives exactly one pair $x = 12 + d$, $y = 12 + \\tfrac{144}{d}$.', tex: '144 = 2^4 \\cdot 3^2, \\quad d(144) = 5 \\times 3 = 15'}
      ],
      answer: '$15$ pairs'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Hunting for a solution of $6x + 9y = 20$ in integers.',
      right: 'Check the gcd first: $\\gcd(6, 9) = 3 \\nmid 20$, so there are none.',
      why: 'Every value of $6x + 9y$ is a multiple of $3$ (Bézout), and $20$ is not.'
    },
    {
      wrong: 'General solution of $6x + 9y = 30$ from $(5, 0)$: $x = 5 + 9t$, $y = -6t$.',
      right: 'Divide by $g = 3$ first: $2x + 3y = 10$, so $x = 5 + 3t$, $y = -2t$.',
      why: 'Steps of $9$ and $6$ skip solutions such as $(2, 2)$. The step sizes are $\\tfrac{b}{g}$ and $\\tfrac{a}{g}$.'
    },
    {
      wrong: '$xy + 2x + 3y = 10$, so $(x + 3)(y + 2) = 10$.',
      right: '$(x + 3)(y + 2) = xy + 2x + 3y + 6$, so the right side is $10 + 6 = 16$.',
      why: 'The trick adds a constant to complete the product; it must be added to both sides.'
    },
    {
      wrong: 'Counting solutions of $x^2 - y^2 = 30$ from the factor pairs $1 \\cdot 30, 2 \\cdot 15, 3 \\cdot 10, 5 \\cdot 6$: four solutions.',
      right: 'Every pair has mixed parity, so $x = \\tfrac{d + e}{2}$ is never an integer. There are no solutions, as $30 \\equiv 2 \\pmod 4$.',
      why: '$x - y$ and $x + y$ differ by $2y$, an even number, so they always have the same parity.'
    },
    {
      wrong: 'Integer solutions of $(x - 1)(y + 2) = 6$: only the four positive factor pairs.',
      right: 'For integers, also use $(-1)(-6), (-2)(-3), (-3)(-2), (-6)(-1)$: eight solutions.',
      why: 'A product of two negative numbers is positive. Only a positivity condition on $x$ and $y$ lets you discard them.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'At a cinema, child tickets cost £$3$ and adult tickets cost £$5$. A group bought at least one of each and paid £$61$ altogether. How many different combinations of tickets are possible?',
      answer: {type: 'number', value: 4},
      hint: 'Write $3c + 5a = 61$. Which values of $a$ make $61 - 5a$ a multiple of $3$?',
      solution: ['$3c + 5a = 61$ with $a, c \\ge 1$. Mod $3$: $5a \\equiv 61$, that is $2a \\equiv 1$, so $a \\equiv 2 \\pmod 3$.', '$a = 2, 5, 8, 11$ give $c = 17, 12, 7, 2$ ($a = 14$ would need $c < 0$).', 'So there are $4$ combinations.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A café sells biscuits only in packets of $4$ and packets of $9$. What is the largest number of biscuits that cannot be bought exactly?',
      answer: {type: 'number', value: 23},
      hint: 'For coprime packet sizes $a$ and $b$ the answer is $ab - a - b$. Can you see why $23$ fails and $24, 25, 26, 27$ work?',
      solution: ['$24 = 6 \\times 4$, $25 = 4 \\times 4 + 9$, $26 = 2 \\times 4 + 2 \\times 9$, $27 = 3 \\times 9$: four consecutive amounts, so adding $4$s makes every larger amount.', '$23$: using $0, 1, 2$ packets of $9$ leaves $23, 14, 5$, none a multiple of $4$.', 'So the largest impossible amount is $23 = 4 \\cdot 9 - 4 - 9$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which of these equations has a solution in integers $x$ and $y$?',
      answer: {type: 'mcq', choices: ['$14x + 35y = 63$', '$12x + 18y = 50$', '$15x + 21y = 40$', '$10x + 25y = 12$'], correct: 0,
        why: {1: '$\\gcd(12, 18) = 6$, which does not divide $50$.', 2: '$\\gcd(15, 21) = 3$, which does not divide $40$.', 3: '$\\gcd(10, 25) = 5$, which does not divide $12$.'}},
      hint: 'By Bézout, $ax + by = c$ is solvable exactly when $\\gcd(a, b)$ divides $c$.',
      solution: ['$\\gcd(14, 35) = 7$ and $7 \\mid 63$, so it is solvable: $14 \\times 2 + 35 \\times 1 = 63$.', 'In each other equation the gcd of the coefficients does not divide the right-hand side.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Positive integers $x$ and $y$ satisfy $x^2 - y^2 = 45$. What is the largest possible value of $x$?',
      answer: {type: 'number', value: 23},
      hint: 'Factorise: $(x - y)(x + y) = 45$. To make $x$ large, make the factors far apart.',
      solution: ['$(x - y)(x + y) = 45$ with $x - y < x + y$.', 'The pairs are $1 \\times 45$, $3 \\times 15$, $5 \\times 9$, giving $x = 23, 9, 7$.', 'The largest is $x = 23$ (with $y = 22$).']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Positive integers $x$ and $y$ satisfy $xy + x + y = 34$. Find $x + y$.',
      answer: {type: 'number', value: 10},
      hint: 'Add $1$ to both sides and factorise the left side.',
      solution: ['$xy + x + y + 1 = (x + 1)(y + 1) = 35$.', 'Both brackets are at least $2$, so they are $5$ and $7$ in some order.', 'So $\\{x, y\\} = \\{4, 6\\}$ and $x + y = 10$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'How many pairs of positive integers $(x, y)$ satisfy $3x + 5y = 101$?',
      answer: {type: 'number', value: 7},
      hint: 'Find one solution, then step $x$ by $5$ and $y$ by $3$.',
      solution: ['Mod $3$: $5y \\equiv 101$, so $2y \\equiv 2$ and $y \\equiv 1 \\pmod 3$.', '$y = 1, 4, 7, \\dots, 19$ (need $5y < 101$), giving $x = 32, 27, \\dots, 2$.', 'That is $y = 1 + 3t$ for $t = 0, \\dots, 6$: $7$ pairs.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'How many of the integers $1, 2, 3, \\dots, 100$ can be written as the difference of the squares of two non-negative integers?',
      answer: {type: 'number', value: 75},
      hint: 'Which remainders mod $4$ can $x^2 - y^2$ have?',
      solution: ['Odd $n = 2k + 1 = (k + 1)^2 - k^2$ always works, and $n = 4k = (k + 1)^2 - (k - 1)^2$ always works.', 'If $n \\equiv 2 \\pmod 4$ then $x - y$ and $x + y$ have the same parity, so their product is odd or a multiple of $4$: impossible.', 'There are $25$ numbers $\\equiv 2 \\pmod 4$ in $1$ to $100$, so $100 - 25 = 75$ work.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'How many ordered pairs of positive integers $(x, y)$ satisfy $\\dfrac1x + \\dfrac1y = \\dfrac16$?',
      answer: {type: 'number', value: 9},
      hint: 'Clear the fractions and complete a product: $(x - 6)(y - 6) = ?$',
      solution: ['$6x + 6y = xy$, so $(x - 6)(y - 6) = 36$.', 'Both $x, y > 6$, so both factors are positive divisors of $36$.', '$36 = 2^2 \\cdot 3^2$ has $3 \\times 3 = 9$ divisors, giving $9$ ordered pairs.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'How many pairs of positive integers $(x, y)$ satisfy $xy - 2x - 5y = 11$?',
      answer: {type: 'number', value: 4},
      hint: 'Find the constant that completes $(x - 5)(y - 2)$.',
      solution: ['$(x - 5)(y - 2) = xy - 2x - 5y + 10 = 21$.', 'Negative pairs fail: $y - 2 \\ge -1$ forces $y - 2 = -1$ and $x - 5 = -21$, so $x < 0$.', 'Positive pairs $1 \\cdot 21, 3 \\cdot 7, 7 \\cdot 3, 21 \\cdot 1$ give $(6, 23), (8, 9), (12, 5), (26, 3)$: $4$ pairs.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Positive integers $x$ and $y$ satisfy $17x + 12y = 1000$. What is the smallest possible value of $x + y$?',
      answer: {type: 'number', value: 60},
      hint: 'Find all the solutions; how does $x + y$ change from one to the next?',
      solution: ['Mod $12$: $17x \\equiv 5x \\equiv 1000 \\equiv 4$, and $5^{-1} \\equiv 5$, so $x \\equiv 20 \\equiv 8 \\pmod{12}$.', 'The solutions are $(8, 72), (20, 55), (32, 38), (44, 21), (56, 4)$: each step adds $12$ to $x$ and takes $17$ from $y$, lowering $x + y$ by $5$.', 'So the smallest is $56 + 4 = 60$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'How many triples of positive integers $(a, b, c)$ with $a \\le b \\le c$ satisfy $\\dfrac1a + \\dfrac1b + \\dfrac1c = 1$?',
      answer: {type: 'number', value: 3},
      hint: 'The largest of the three fractions is $\\tfrac1a$, so $\\tfrac3a \\ge 1$. Try each possible $a$.',
      solution: ['$a = 1$ is impossible, and $\\tfrac3a \\ge 1$ gives $a \\le 3$.', '$a = 3$: $\\tfrac1b + \\tfrac1c = \\tfrac23$ with $3 \\le b \\le c$ forces $b = c = 3$. $a = 2$: $\\tfrac1b + \\tfrac1c = \\tfrac12$ gives $(b - 2)(c - 2) = 4$, so $(b, c) = (3, 6)$ or $(4, 4)$.', 'The triples are $(3, 3, 3)$, $(2, 4, 4)$, $(2, 3, 6)$: $3$ triples.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'How many pairs of positive integers $(x, y)$ satisfy $x^2 - y^2 = 2024$?',
      answer: {type: 'number', value: 4},
      hint: '$2024 = 2^3 \\cdot 11 \\cdot 23$. The two factors $x - y$ and $x + y$ must both be even.',
      solution: ['$(x - y)(x + y) = 2024$, and both factors have the same parity; their product is even, so both are even: $x - y = 2d$, $x + y = 2e$ with $de = 506$.', '$506 = 2 \\cdot 11 \\cdot 23$ has $8$ divisors, and is not a square, so there are $4$ pairs with $d < e$.', 'They give $(x, y) = (507, 505), (255, 251), (57, 35), (45, 1)$: $4$ pairs.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Positive integers $m$ and $n$ satisfy $2^m + 1 = n^2$. Find $m + n$.',
      answer: {type: 'number', value: 6},
      hint: 'Write $2^m = n^2 - 1 = (n - 1)(n + 1)$. Two powers of $2$ that differ by $2$…',
      solution: ['$(n - 1)(n + 1) = 2^m$, so both factors are powers of $2$.', 'They differ by $2$, and the only powers of $2$ that differ by $2$ are $2$ and $4$.', 'So $n = 3$, $2^m = 8$, $m = 3$, and $m + n = 6$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Postage can be paid only with $7$p and $11$p stamps. How many whole-number amounts of pence cannot be paid exactly?',
      answer: {type: 'number', value: 30},
      hint: 'For coprime $a$ and $b$, exactly half of the numbers $0, 1, \\dots, ab - a - b$ can be made.',
      solution: ['The largest impossible amount is $7 \\cdot 11 - 7 - 11 = 59$.', 'For $0 \\le n \\le 59$, exactly one of $n$ and $59 - n$ can be made (the Frobenius symmetry), so half of these $60$ numbers are impossible.', 'That is $\\tfrac{(7 - 1)(11 - 1)}{2} = 30$ amounts.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'How many pairs of integers $(x, y)$ satisfy $x^2 = y^2 + 2y + 13$?',
      answer: {type: 'number', value: 4},
      hint: 'Complete the square in $y$, then use a difference of squares. Negative values are allowed.',
      solution: ['$x^2 = (y + 1)^2 + 12$, so $(x - y - 1)(x + y + 1) = 12$.', 'The factors have the same parity and multiply to $12$, so both are even: $(2, 6), (6, 2), (-2, -6), (-6, -2)$.', 'These give $(x, y) = (4, 1), (4, -3), (-4, -3), (-4, 1)$: $4$ pairs.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'How many ordered triples of positive integers $(x, y, z)$ satisfy $x + y + z = xyz$?',
      answer: {type: 'number', value: 6},
      hint: 'Assume $x \\le y \\le z$. Then $xyz = x + y + z \\le 3z$. What does that say about $xy$?',
      solution: ['With $x \\le y \\le z$: $xyz \\le 3z$, so $xy \\le 3$, giving $(x, y) = (1, 1), (1, 2), (1, 3)$.', '$(1, 1)$: $2 + z = z$, impossible. $(1, 2)$: $3 + z = 2z$, so $z = 3$. $(1, 3)$: $4 + z = 3z$, so $z = 2 < y$, already counted.', 'The only sorted triple is $(1, 2, 3)$, and its $3! = 6$ orderings all work.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'How many pairs of integers $(x, y)$ satisfy $x^2 - 5y^2 = 2027$?',
      answer: {type: 'number', value: 0},
      hint: 'Pick a modulus that makes the $5y^2$ term disappear.',
      solution: ['Mod $5$ the equation says $x^2 \\equiv 2027 \\equiv 2$.', 'Squares mod $5$ are $0^2, 1^2, 2^2, 3^2, 4^2 \\equiv 0, 1, 4, 4, 1$: never $2$.', 'So there are no solutions: the answer is $0$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // ax + by = c: count non-negative or positive solutions (stamps, tickets, legs)
      id: 'g-coin-count', level: 1,
      make(r) {
        let a, b, c, sols, story;
        do {
          story = r.int(0, 2);
          if (story === 2) { a = 2; b = 4; } else { [a, b] = r.pickN([2, 3, 4, 5, 6, 7, 8, 9], 2).sort((x, y) => x - y); }
          c = r.int(25, 90);
          sols = linSols(a, b, c, story === 0 ? 0 : 1);
        } while (sols.length < 2 || sols.length > 9 || (story !== 2 && gcd(a, b) !== 1));
        const prompt = story === 0 ? `In how many ways can exactly $${c}$p be paid using only $${a}$p and $${b}$p stamps? (Using no stamps of one kind is allowed.)`
          : story === 1 ? `Pencils cost $${a}$p and pens cost $${b}$p. Sam spends exactly $${c}$p and buys at least one of each. How many different combinations could Sam have bought?`
            : `A farmyard has some hens and some sheep, at least one of each, with $${c}$ legs between them. How many different numbers of hens are possible?`;
        const vars = story === 2 ? ['h', 's'] : ['x', 'y'];
        return {calc: false, prompt, answer: {type: 'number', value: sols.length},
          hint: story === 2 ? 'Hens have $2$ legs and sheep have $4$. Write an equation and count the possibilities.' : `Write $${a}x + ${b}y = ${c}$ and look at which values of $y$ make $${c} - ${b}y$ a multiple of $${a}$.`,
          solution: [`$${a}${vars[0]} + ${b}${vars[1]} = ${c}$ with ${story === 0 ? '$x, y \\ge 0$' : 'both at least $1$'}.`,
            `The solutions $(${vars[0]}, ${vars[1]})$ are $${pairList(sols)}$; consecutive ones differ by $${b / gcd(a, b)}$ in $${vars[0]}$ and $${a / gcd(a, b)}$ in $${vars[1]}$.`,
            `So there are $${sols.length}$.`]};
      }
    },
    {
      // Bézout: the smallest positive value of ax + by is gcd(a, b)
      id: 'g-bezout', level: 1,
      make(r) {
        let a, b;
        do { a = r.int(6, 60); b = r.int(6, 60); } while (a === b || gcd(a, b) === 1 || a % b === 0 || b % a === 0);
        const g = gcd(a, b), jugs = r.chance(0.5);
        return {calc: false,
          prompt: jugs ? `A lab has two measuring flasks holding exactly $${a}$ ml and $${b}$ ml, and an unlimited water supply. By filling and emptying the flasks, what is the smallest positive volume of water, in ml, that can be measured out exactly?`
            : `As $x$ and $y$ range over all integers, what is the smallest positive value of $${a}x + ${b}y$?`,
          answer: {type: 'number', value: g},
          hint: 'Every value of $ax + by$ is a multiple of $\\gcd(a, b)$, and Bézout says that every multiple is reached.',
          solution: [`Every value is a multiple of $\\gcd(${a}, ${b}) = ${g}$.`, `Euclid’s algorithm run backwards writes $${g}$ itself as $${a}x + ${b}y$ for some integers $x, y$.`, `So the smallest positive value is $${g}$.`]};
      }
    },
    {
      // Simon's favourite factoring trick: xy + px + qy = c
      id: 'g-sfft', level: 2,
      make(r) {
        let p, q, N, sols;
        do {
          p = r.nonzero(-6, 6); q = r.nonzero(-6, 6); N = r.pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 60]);
          sols = [];
          for (const d of factors(N)) for (const s of [1, -1]) { const x = s * d - q, y = s * (N / d) - p; if (x > 0 && y > 0) sols.push([x, y]); }
        } while (sols.length < 2 || N - p * q === 0);
        const c = N - p * q;
        const askMax = r.chance(0.4);
        const lhs = `xy ${p < 0 ? '-' : '+'} ${Math.abs(p) === 1 ? '' : Math.abs(p)}x ${q < 0 ? '-' : '+'} ${Math.abs(q) === 1 ? '' : Math.abs(q)}y`;
        const br = (v, k) => `(${v} ${k < 0 ? '-' : '+'} ${Math.abs(k)})`;
        const best = Math.max(...sols.map(([x, y]) => x + y));
        sols.sort((u, v) => u[0] - v[0]);
        return {calc: false,
          prompt: askMax ? `Positive integers $x$ and $y$ satisfy $${lhs} = ${c}$. What is the largest possible value of $x + y$?` : `How many pairs of positive integers $(x, y)$ satisfy $${lhs} = ${c}$?`,
          answer: {type: 'number', value: askMax ? best : sols.length},
          hint: `Add a constant to both sides so that the left side factorises as $${br('x', q)}${br('y', p)}$.`,
          solution: [`$${br('x', q)}${br('y', p)} = ${lhs} ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)}$, so $${br('x', q)}${br('y', p)} = ${c} ${p * q < 0 ? '-' : '+'} ${Math.abs(p * q)} = ${N}$.`,
            `Try every factor pair of $${N}$, positive and negative, and keep those with $x, y > 0$: $${pairList(sols)}$.`,
            askMax ? `The largest value of $x + y$ is $${best}$.` : `So there are $${sols.length}$ pairs.`]};
      }
    },
    {
      // x² − y² = n: count positive solutions
      id: 'g-diff-squares', level: 2,
      make(r) {
        let n, sols;
        do { n = r.chance(0.5) ? 2 * r.int(20, 300) + 1 : 4 * r.int(10, 250); sols = diffSq(n); } while (sols.length < 2);
        const askMax = r.chance(0.35);
        return {calc: false,
          prompt: askMax ? `Positive integers $x$ and $y$ satisfy $x^2 - y^2 = ${n}$. What is the smallest possible value of $x$?` : `How many pairs of positive integers $(x, y)$ satisfy $x^2 - y^2 = ${n}$?`,
          answer: {type: 'number', value: askMax ? Math.min(...sols.map(s => s[0])) : sols.length},
          hint: 'Factorise as $(x - y)(x + y)$. The two factors must have the same parity, with $x - y < x + y$.',
          solution: [`$(x - y)(x + y) = ${n}$; ${n % 2 ? 'every factor of an odd number is odd, so any pair works' : 'the product is even, so both factors must be even'}.`,
            `The usable factor pairs give $(x, y) = ${pairList(sols)}$.`,
            askMax ? `The smallest $x$ comes from the closest pair of factors: $x = ${Math.min(...sols.map(s => s[0]))}$.` : `So there are $${sols.length}$ pairs.`]};
      }
    },
    {
      // Frobenius: largest impossible amount, or how many amounts are impossible
      id: 'g-frobenius', level: 2,
      make(r) {
        let a, b;
        do { a = r.int(3, 12); b = r.int(a + 1, 17); } while (gcd(a, b) !== 1);
        const bad = unmakeable([a, b], a * b), askCount = r.chance(0.45);
        const item = r.pick([['boxes of', 'eggs'], ['packs of', 'cards'], ['bags of', 'sweets']]);
        return {calc: false,
          prompt: askCount ? `A shop sells ${item[1]} only in ${item[0]} $${a}$ and ${item[0]} $${b}$. How many positive whole numbers of ${item[1]} cannot be bought exactly?`
            : `A shop sells ${item[1]} only in ${item[0]} $${a}$ and ${item[0]} $${b}$. What is the largest number of ${item[1]} that cannot be bought exactly?`,
          answer: {type: 'number', value: askCount ? bad.length : bad[bad.length - 1]},
          hint: `$${a}$ and $${b}$ are coprime. Use the Frobenius results: the largest impossible amount is $ab - a - b$, and $\\tfrac{(a - 1)(b - 1)}{2}$ amounts are impossible.`,
          solution: [`$\\gcd(${a}, ${b}) = 1$, so every large enough amount can be bought.`,
            `The largest impossible amount is $${a} \\cdot ${b} - ${a} - ${b} = ${a * b - a - b}$: once $${a}$ consecutive amounts can be made, adding packs of $${a}$ makes all larger ones.`,
            askCount ? `The number of impossible amounts is $\\tfrac{(${a} - 1)(${b} - 1)}{2} = ${bad.length}$.` : `So the answer is $${a * b - a - b}$.`]};
      }
    },
    {
      // 1/x + 1/y = 1/n: d(n²) ordered positive solutions
      id: 'g-reciprocal', level: 2,
      make(r) {
        const n = r.int(2, 40), N = n * n, d = tau(N), unordered = r.chance(0.35);
        const ans = unordered ? (d + 1) / 2 : d;
        return {calc: false,
          prompt: unordered ? `How many pairs of positive integers $(x, y)$ with $x \\le y$ satisfy $\\dfrac1x + \\dfrac1y = \\dfrac1{${n}}$?` : `How many ordered pairs of positive integers $(x, y)$ satisfy $\\dfrac1x + \\dfrac1y = \\dfrac1{${n}}$?`,
          answer: {type: 'number', value: ans},
          hint: `Clear the fractions and complete the product $(x - ${n})(y - ${n})$.`,
          solution: [`$${n}x + ${n}y = xy$, so $(x - ${n})(y - ${n}) = ${N}$.`, `$x, y > ${n}$, so both factors are positive: each divisor of $${N}$ gives one ordered pair, and $${N}$ has $${d}$ divisors.`,
            unordered ? `Pairs with $x \\le y$: the divisor $${n}$ gives $x = y$, and the rest pair up, so $\\tfrac{${d} + 1}{2} = ${ans}$.` : `So there are $${d}$ ordered pairs.`]};
      }
    },
    {
      // ax + by = c with larger numbers: count positive solutions, or the extreme of x + y
      id: 'g-positive-solutions', level: 3,
      make(r) {
        let a, b, c, sols;
        do { a = r.int(5, 23); b = r.int(5, 23); c = r.int(300, 1500); sols = linSols(a, b, c, 1); } while (a === b || gcd(a, b) !== 1 || sols.length < 3 || sols.length > 15);
        const kind = r.int(0, 2), s = sols.map(([x, y]) => x + y);
        const [x0, y0] = sols[0], [x1, y1] = sols[sols.length - 1];
        const ans = kind === 0 ? sols.length : kind === 1 ? Math.min(...s) : Math.max(...s);
        return {calc: false,
          prompt: kind === 0 ? `How many pairs of positive integers $(x, y)$ satisfy $${a}x + ${b}y = ${c}$?`
            : `Positive integers $x$ and $y$ satisfy $${a}x + ${b}y = ${c}$. What is the ${kind === 1 ? 'smallest' : 'largest'} possible value of $x + y$?`,
          answer: {type: 'number', value: ans},
          hint: `Find one solution by working modulo $${Math.min(a, b)}$, then write the general solution.`,
          solution: [`Mod $${b}$: $${a}x \\equiv ${c}$, that is $${a % b === 1 ? '' : a % b}x \\equiv ${c % b}$, so $x \\equiv ${x0 % b} \\pmod{${b}}$. The smallest positive solution is $(${x0}, ${y0})$, and the general solution is $x = ${x0} + ${b}t$, $y = ${y0} - ${a}t$.`,
            `$y > 0$ needs $t \\le ${sols.length - 1}$, so $t = 0, 1, ${sols.length > 3 ? '\\dots, ' : ''}${sols.length - 1}$, ending at $(${x1}, ${y1})$.`,
            kind === 0 ? `That is $${sols.length}$ pairs.` : `Each step changes $x + y$ by $${b} - ${a} = ${b - a}$, so the ${kind === 1 ? 'smallest' : 'largest'} value is at an end: $${ans}$.`]};
      }
    },
    {
      // n² + k = m²: sum (or number) of positive n
      id: 'g-square-shift', level: 3,
      make(r) {
        let k, ns;
        do { k = r.int(15, 400); ns = diffSq(k).map(([m, n]) => n); } while (ns.length < 2);
        const sum = ns.reduce((u, v) => u + v, 0), askSum = r.chance(0.6);
        return {calc: false,
          prompt: askSum ? `Find the sum of all positive integers $n$ for which $n^2 + ${k}$ is a perfect square.` : `For how many positive integers $n$ is $n^2 + ${k}$ a perfect square?`,
          answer: {type: 'number', value: askSum ? sum : ns.length},
          hint: `Set $n^2 + ${k} = m^2$ and factorise $m^2 - n^2$.`,
          solution: [`$m^2 - n^2 = (m - n)(m + n) = ${k}$, with both factors of the same parity and $m - n < m + n$.`,
            `Each such factor pair $d \\cdot e$ gives $n = \\tfrac{e - d}{2}$: the values are $n = ${ns.sort((u, v) => u - v).join(', ')}$.`,
            askSum ? `Their sum is $${sum}$.` : `So there are $${ns.length}$ values.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Lattice points on a line',
        layout: 'split',
        figure: LATTICE,
        beats: [
          {say: 'The equation two x plus three y equals twelve is a straight line. It has infinitely many points, but how many of them have whole-number coordinates?',
            do: [{title: 'Integer equations'}, {math: '2x + 3y = 12', id: 'a'}, {draw: {fn: '(12-2*x)/3', domain: [-0.5, 7.5], color: 'blue', id: 'L'}}]},
          {say: 'Only three, with x and y at least zero: zero, four; three, two; and six, zero. These are the lattice points on the line.',
            do: [{draw: [{point: [0, 4], color: 'yellow', label: '$(0, 4)$', id: 'p1'}, {point: [3, 2], color: 'yellow', label: '$(3, 2)$', id: 'p2'}, {point: [6, 0], color: 'yellow', label: '$(6, 0)$', id: 'p3'}]}]},
          {say: 'Notice the even spacing. Each step adds three to x and takes two from y. That keeps two x plus three y the same, because two times three equals three times two.',
            do: [{math: '(x, y) \\to (x + 3, \\; y - 2)', id: 'b'}, {highlight: 'p2'}]},
          {say: 'Equations to be solved in integers are called Diophantine. This topic is a toolkit for them.',
            do: [{list: ['Linear: gcd test and general solution', 'Factorise: Simon’s trick, difference of squares', 'Bound, or rule out with a modulus']}]}
        ]
      },
      {
        chapter: 'When are there solutions?',
        layout: 'board',
        beats: [
          {say: 'Can six x plus nine y equal twenty? Whatever integers you choose, six x plus nine y is a multiple of three. Twenty is not. So no solutions.',
            do: [{title: 'Bézout’s identity'}, {math: '6x + 9y = 3(2x + 3y) \\ne 20', id: 'a'}]},
          {say: 'Bézout’s identity says this is the only obstacle. The values of a x plus b y are exactly the multiples of the greatest common divisor of a and b.',
            do: [{math: 'ax + by = c \\text{ solvable} \\iff \\gcd(a, b) \\mid c', id: 'b'}, {box: 'b'}]},
          {say: 'To find a solution of seven x plus eleven y equals 500, work modulo seven. The seven x vanishes, and eleven is four, so four y is congruent to three.',
            do: [{clear: 'board'}, {math: '7x + 11y = 500', id: 'c'}, {math: '4y \\equiv 3 \\pmod 7 \\;\\Rightarrow\\; y \\equiv 6', id: 'd'}]},
          {say: 'Take y equal to six. Then seven x is 500 minus 66, which is 434, so x is 62.',
            do: [{math: 'y = 6: \\quad 7x = 434, \\; x = 62', id: 'e'}, {box: 'e'}]}
        ]
      },
      {
        chapter: 'Counting positive solutions',
        layout: 'board',
        beats: [
          {say: 'From one solution, get them all by trading. Take eleven from x and give seven to y. Seven times eleven is eleven times seven, so the total stays 500.',
            do: [{title: 'The general solution'}, {math: 'x = 62 - 11t, \\qquad y = 6 + 7t', id: 'a'}]},
          {say: 'For positive solutions, x must stay above zero, so t is at most five. And y must stay positive, so t is at least zero.',
            do: [{math: '62 - 11t > 0 \\Rightarrow t \\le 5, \\qquad 6 + 7t > 0 \\Rightarrow t \\ge 0', id: 'b'}]},
          {say: 'So t is zero, one, two, three, four or five. Six positive solutions.',
            do: [{math: 't = 0, 1, \\dots, 5: \\; 6 \\text{ solutions}', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. How many positive solutions does three x plus five y equals 101 have?',
            do: [{clear: 'board'}, {math: '3x + 5y = 101', id: 'd'}, {try: 'How many positive solutions?', seconds: 8}]},
          {say: 'y must be one more than a multiple of three: one, four, up to nineteen. That is seven solutions.',
            do: [{answer: '$y = 1, 4, 7, \\dots, 19$: $7$ solutions'}]}
        ]
      },
      {
        chapter: 'Simon’s factoring trick',
        layout: 'board',
        beats: [
          {say: 'Now an equation with a product. Find the positive solutions of x y equals three x plus four y.',
            do: [{title: 'Simon’s favourite factoring trick'}, {math: 'xy - 3x - 4y = 0', id: 'a'}]},
          {say: 'The left side is almost x minus four, times y minus three. Expanding that gives an extra twelve. So add twelve to both sides.',
            do: [{math: '(x - 4)(y - 3) = xy - 3x - 4y + 12', id: 'b'}, {math: '(x - 4)(y - 3) = 12', id: 'c'}, {box: 'c'}]},
          {say: 'Now each factor pair of twelve gives a solution. One times twelve gives five and fifteen. Two times six gives six and nine, and so on.',
            do: [{math: '(5, 15), (6, 9), (7, 7), (8, 6), (10, 5), (16, 4)', id: 'd'}]},
          {say: 'Negative pairs fail here because x minus four and y minus three cannot be very negative. So there are exactly six solutions.',
            do: [{text: '$6$ solutions. Always check the negative factor pairs too.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Difference of squares',
        layout: 'board',
        beats: [
          {say: 'Equations like x squared minus y squared equals 45 factorise at once: x minus y, times x plus y.',
            do: [{title: 'Difference of squares'}, {math: '(x - y)(x + y) = 45', id: 'a'}]},
          {say: 'The two factors differ by two y, so they have the same parity. Forty five is odd, so all its factor pairs are odd, and all of them work.',
            do: [{math: '1 \\cdot 45, \\; 3 \\cdot 15, \\; 5 \\cdot 9 \\;\\Rightarrow\\; (23, 22), (9, 6), (7, 2)', id: 'b'}]},
          {say: 'A number that is two more than a multiple of four can never be a difference of squares: one factor would be odd and the other even.',
            do: [{math: 'n \\equiv 2 \\pmod 4 \\;\\Rightarrow\\; \\text{no solutions}', id: 'c'}]},
          {say: 'Your turn. How many positive solutions does x squared minus y squared equals 32 have?',
            do: [{clear: 'board'}, {try: 'Positive solutions of $x^2 - y^2 = 32$?', seconds: 8}]},
          {say: 'Both factors must be even: two times sixteen, or four times eight. That gives nine, seven and six, two. Two solutions.',
            do: [{answer: '$2 \\cdot 16$ and $4 \\cdot 8$ give $(9, 7)$ and $(6, 2)$: $2$ solutions'}]}
        ]
      },
      {
        chapter: 'Bounding',
        layout: 'board',
        beats: [
          {say: 'Find all positive a, b, c with a at most b at most c, and one over a plus one over b plus one over c equal to one.',
            do: [{title: 'Bound the smallest variable'}, {math: '\\tfrac1a + \\tfrac1b + \\tfrac1c = 1, \\quad a \\le b \\le c', id: 'a'}]},
          {say: 'One over a is the biggest of the three terms, so three over a is at least one. That means a is two or three.',
            do: [{math: '1 \\le \\tfrac3a \\;\\Rightarrow\\; a \\le 3', id: 'b'}]},
          {say: 'Each case leaves a two-variable equation. With a equal to two, b minus two times c minus two equals four. With a equal to three, b and c must both be three.',
            do: [{math: '(3, 3, 3), \\quad (2, 4, 4), \\quad (2, 3, 6)', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'Proving there are none',
        layout: 'board',
        beats: [
          {say: 'Sometimes the answer is no solutions at all. Look at x squared minus five y squared equals 2027.',
            do: [{title: 'Rule it out with a modulus'}, {math: 'x^2 - 5y^2 = 2027', id: 'a'}]},
          {say: 'Work modulo five, which wipes out the five y squared. We would need x squared to be two, modulo five.',
            do: [{math: 'x^2 \\equiv 2027 \\equiv 2 \\pmod 5', id: 'b'}]},
          {say: 'But squares modulo five are only zero, one and four. So no pair of integers works, and the proof is three lines long.',
            do: [{math: '0^2, 1^2, 2^2, 3^2, 4^2 \\equiv 0, 1, 4, 4, 1', id: 'c'}, {text: 'No solutions.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, divide by the gcd before writing the general solution. For six x plus nine y equals thirty, the steps are three and two, not nine and six.',
            do: [{title: 'Watch out'}, {math: '6x + 9y = 30 \\to 2x + 3y = 10: \\; x = 5 + 3t, \\; y = -2t', id: 'a'}]},
          {say: 'Second, the factoring trick adds a constant to both sides. x y plus two x plus three y equals ten becomes x plus three, times y plus two, equals sixteen.',
            do: [{math: '(x + 3)(y + 2) = 16', id: 'b'}]},
          {say: 'Third, for integer solutions, count the negative factor pairs as well.',
            do: [{text: 'Integers: use $(-d)(-e)$ too.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. A x plus b y equals c is solvable exactly when the gcd divides c. Find one solution, then step by b over g and a over g, and turn positivity into bounds.',
            do: [{title: 'Recap'}, {list: ['$\\gcd(a, b) \\mid c$', '$x_0 + \\tfrac{b}{g}t, \\; y_0 - \\tfrac{a}{g}t$', 'Positivity gives a range of $t$']}]},
          {say: 'Factorise when you can: Simon’s trick, and the difference of two squares with its parity condition. Bound the smallest variable, and use a modulus to rule things out. Now try the practice questions.',
            do: [{list: ['$(x + b)(y + a) = c + ab$', '$(x - y)(x + y) = n$, same parity', 'Bound, or reduce mod $m$']}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
