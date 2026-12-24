// Exponents, surds and logarithms for contests: index laws and solving by matching bases, comparing huge
// powers through a common exponent, simplifying and rationalising surds (and telescoping with conjugates),
// denesting √(a + 2√b), the laws of logarithms, change of base and telescoping products of logs, log
// equations with a domain check, and counting digits with log₁₀ or by pairing 2s with 5s.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Lowest-terms 'p/q' for an `exact` answer. */
const fr = (p, q) => { const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `${a}/${b}`; };
/** Families of bases that are powers of one prime: [prime, [[base, exponent], …]]. */
const FAMILIES = [[2, [[2, 1], [4, 2], [8, 3], [16, 4], [32, 5]]], [3, [[3, 1], [9, 2], [27, 3], [81, 4]]], [5, [[5, 1], [25, 2], [125, 3]]]];
/** A linear exponent like 2x + 3 in TeX. */
const lin = (m, q) => tex.poly([m, q]);
/** Number of digits of a positive BigInt. */
const digits = n => String(n).length;
/** A coefficient that hides 1. */
const k1 = k => (k === 1 ? '' : k);
const NUMBER_LINE = {view: [-0.5, 10.5, -1.6, 1.6], items: []};

export default {
  id: 'al-exponents',
  title: 'Exponents, surds & logarithms',
  unit: 'algebra',
  tier: 'contest',
  requires: ['al-equations'],
  contests: ['AMC 10', 'AMC 12', 'UKMT Intermediate', 'UKMT Senior'],
  summary: 'Rewrite powers with a common base or a common exponent, rationalise and denest surds, and use the laws of logarithms and change of base to solve equations, compare huge numbers and count digits without a calculator.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Contest problems love numbers far too big for a calculator: is $2^{300}$ bigger than $3^{200}$? How many digits does $2^{100}$ have? What is $\\log_2 3 \\cdot \\log_3 4 \\cdots \\log_{63} 64$? Each one gives way to a single idea: **rewrite** the expression so that bases match, exponents match, surds cancel or logs telescope. This topic collects those rewrites.',
    sections: [
      {
        title: 'Index laws and matching bases',
        body: [
          'For a positive base $a$: $a^m \\cdot a^n = a^{m+n}$, $\\dfrac{a^m}{a^n} = a^{m-n}$ and $(a^m)^n = a^{mn}$. They force $a^0 = 1$, $a^{-n} = \\dfrac{1}{a^n}$ and $a^{1/n} = \\sqrt[n]{a}$, so $8^{2/3} = (\\sqrt[3]{8})^2 = 4$.',
          'To solve an exponential equation, write both sides as powers of the **same prime**. $4^{x+1} = 8^{x-1}$ becomes $2^{2x+2} = 2^{3x-3}$; powers of $2$ are equal only when the exponents are equal, so $2x + 2 = 3x - 3$ and $x = 5$.',
          'If the equation mixes $a^{2x}$ and $a^x$, substitute $t = a^x$: $4^x - 6 \\cdot 2^x + 8 = 0$ is $t^2 - 6t + 8 = 0$, so $t = 2$ or $4$ and $x = 1$ or $2$. Remember $t = a^x$ is always **positive**, so a negative value of $t$ gives no solution.'
        ],
        formula: 'a^m a^n = a^{m+n}, \\qquad (a^m)^n = a^{mn}, \\qquad a^{-n} = \\frac{1}{a^n}'
      },
      {
        title: 'Comparing huge powers',
        body: [
          'Make the **exponents** equal and compare the bases. $2^{300} = (2^3)^{100} = 8^{100}$ and $3^{200} = (3^2)^{100} = 9^{100}$, so $3^{200}$ is larger. For a list like $2^{600}, 3^{400}, 5^{300}, 7^{200}$ use the exponent $100$: $64^{100}, 81^{100}, 125^{100}, 49^{100}$.',
          'Or make the **bases** equal and compare the exponents: $32^{10} = 2^{50}$ and $16^{13} = 2^{52}$.',
          'The same idea counts solutions: $n^{200} < 5^{300}$ exactly when $(n^2)^{100} < (5^3)^{100}$, that is $n^2 < 125$, so $n = 1, 2, \\dots, 11$.'
        ],
        tip: 'Find the gcd of the exponents. Taking that root of everything keeps the order, because $x \\mapsto x^k$ is increasing for positive $x$.'
      },
      {
        title: 'Surds',
        body: [
          'Simplify by taking out square factors: $\\sqrt{72} = \\sqrt{36}\\sqrt{2} = 6\\sqrt2$, so $\\sqrt{50} + \\sqrt{18} = 5\\sqrt2 + 3\\sqrt2 = 8\\sqrt2$. Only **like** surds add.',
          'To **rationalise** a denominator $\\sqrt a - \\sqrt b$, multiply top and bottom by its conjugate $\\sqrt a + \\sqrt b$: the bottom becomes $a - b$. So $\\dfrac{1}{\\sqrt{k+1} + \\sqrt k} = \\sqrt{k+1} - \\sqrt k$, and sums of such terms **telescope**.',
          'To **denest** $\\sqrt{a + 2\\sqrt b}$, look for $\\sqrt m + \\sqrt n$. Squaring gives $m + n + 2\\sqrt{mn}$, so you need $m + n = a$ and $mn = b$. For $\\sqrt{8 + 2\\sqrt{15}}$: $m + n = 8$, $mn = 15$, so $\\sqrt{8 + 2\\sqrt{15}} = \\sqrt5 + \\sqrt3$. For $\\sqrt{7 + 4\\sqrt3}$, first write $4\\sqrt3 = 2\\sqrt{12}$: $m + n = 7$, $mn = 12$ gives $2 + \\sqrt3$.'
        ],
        formula: '\\sqrt{a + 2\\sqrt b} = \\sqrt m + \\sqrt n \\quad\\text{when}\\quad m + n = a,\\ mn = b',
        tip: 'With a minus sign, $\\sqrt{a - 2\\sqrt b} = \\sqrt m - \\sqrt n$ with $m > n$, so that the answer is positive.'
      },
      {
        title: 'Logarithms',
        body: [
          '$\\log_b x$ is the power you raise $b$ to in order to get $x$: $\\log_2 8 = 3$ because $2^3 = 8$, and $\\log_3 \\tfrac19 = -2$. It is defined only for $x > 0$ (and $b > 0$, $b \\neq 1$).',
          'The index laws become the **log laws**: $\\log_b(xy) = \\log_b x + \\log_b y$, $\\log_b \\dfrac{x}{y} = \\log_b x - \\log_b y$ and $\\log_b x^k = k \\log_b x$. So if $\\log_{10} 2 = a$ and $\\log_{10} 3 = b$ then $\\log_{10} 72 = \\log_{10}(2^3 \\cdot 3^2) = 3a + 2b$.',
          '**Change of base**: $\\log_a b = \\dfrac{\\log b}{\\log a}$ in any base. Hence $\\log_a b \\cdot \\log_b c = \\log_a c$, so chains telescope: $\\log_2 3 \\cdot \\log_3 4 \\cdots \\log_{63} 64 = \\log_2 64 = 6$. Also $\\dfrac{1}{\\log_a N} = \\log_N a$, so $\\dfrac{1}{\\log_2 N} + \\dfrac{1}{\\log_3 N} = \\log_N 6$.',
          'To solve a **log equation**, combine into one log, undo it, and then **check** each answer in the original equation: $\\log_3 x + \\log_3(x - 8) = 2$ gives $x(x - 8) = 9$, so $x = 9$ or $x = -1$, but $\\log_3(-1)$ does not exist. Only $x = 9$ survives.'
        ],
        formula: '\\log_a b = \\frac{\\log b}{\\log a}, \\qquad \\log_a b \\cdot \\log_b c = \\log_a c'
      },
      {
        title: 'Counting digits',
        body: [
          'A positive integer $N$ with $d$ digits satisfies $10^{d-1} \\le N < 10^d$, so $d = \\lfloor \\log_{10} N \\rfloor + 1$. With $\\log_{10} 2 \\approx 0.30103$, $\\log_{10} 2^{100} \\approx 30.103$, so $2^{100}$ has $31$ digits.',
          'When the number is built from $2$s and $5$s you need no logs at all: pair each $2$ with a $5$ to make a $10$. $4^{20} \\cdot 5^{38} = 2^{40} \\cdot 5^{38} = 2^2 \\cdot 10^{38} = 4 \\times 10^{38}$, which has $39$ digits.'
        ],
        formula: '\\text{digits of } N = \\lfloor \\log_{10} N \\rfloor + 1'
      }
    ],
    keyFacts: [
      {label: 'Index laws', tex: 'a^m a^n = a^{m+n}, \\quad (a^m)^n = a^{mn}, \\quad a^{-n} = \\tfrac{1}{a^n}'},
      {label: 'Compare with a common exponent', tex: '2^{300} = 8^{100} < 9^{100} = 3^{200}'},
      {label: 'Rationalise with the conjugate', tex: '\\frac{1}{\\sqrt a - \\sqrt b} = \\frac{\\sqrt a + \\sqrt b}{a - b}'},
      {label: 'Denesting', tex: '\\sqrt{a + 2\\sqrt b} = \\sqrt m + \\sqrt n, \\ \\ m + n = a,\\ mn = b'},
      {label: 'Log laws', tex: '\\log(xy) = \\log x + \\log y, \\quad \\log x^k = k\\log x'},
      {label: 'Change of base and chains', tex: '\\log_a b = \\tfrac{\\log b}{\\log a}, \\quad \\log_a b \\cdot \\log_b c = \\log_a c'},
      {label: 'Number of digits', tex: '\\lfloor \\log_{10} N \\rfloor + 1'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Matching bases',
      level: 1,
      question: 'Solve $4^{x+1} = 8^{x-1}$.',
      steps: [
        {text: '$4$ and $8$ are both powers of $2$, so rewrite each side as a single power of $2$ using $(a^m)^n = a^{mn}$.', tex: '(2^2)^{x+1} = (2^3)^{x-1} \\;\\Rightarrow\\; 2^{2x+2} = 2^{3x-3}'},
        {text: 'Different powers of $2$ are different numbers, so equal powers of $2$ must have equal exponents.', tex: '2x + 2 = 3x - 3'},
        {text: 'Solve the linear equation, and check: $4^6 = 4096$ and $8^4 = 4096$.', tex: 'x = 5'}
      ],
      answer: '$x = 5$'
    },
    {
      title: 'Which power is largest?',
      level: 2,
      question: 'Which is the largest of $2^{600}$, $3^{400}$, $5^{300}$ and $7^{200}$?',
      steps: [
        {text: 'The bases have nothing in common, but every exponent is a multiple of $100$. Write each number as something to the power $100$.', tex: '2^{600} = 64^{100},\\ \\ 3^{400} = 81^{100},\\ \\ 5^{300} = 125^{100},\\ \\ 7^{200} = 49^{100}'},
        {text: 'For positive numbers, raising to the power $100$ keeps the order, so the largest base gives the largest number.', tex: '49 < 64 < 81 < 125'},
        {text: 'So the order is $7^{200} < 2^{600} < 3^{400} < 5^{300}$.'}
      ],
      answer: '$5^{300}$'
    },
    {
      title: 'Denesting a radical',
      level: 2,
      question: 'Write $\\sqrt{8 + 2\\sqrt{15}}$ without a nested square root.',
      steps: [
        {text: 'Guess the form $\\sqrt m + \\sqrt n$ and square it, because squaring is what produces a term like $2\\sqrt{15}$.', tex: '(\\sqrt m + \\sqrt n)^2 = m + n + 2\\sqrt{mn}'},
        {text: 'Match the rational parts and the surd parts.', tex: 'm + n = 8, \\qquad mn = 15'},
        {text: 'Two numbers with sum $8$ and product $15$ are $5$ and $3$. Both $\\sqrt5 + \\sqrt3$ and the original are positive, so the square root is exactly this.', tex: '\\sqrt{8 + 2\\sqrt{15}} = \\sqrt5 + \\sqrt3'}
      ],
      answer: '$\\sqrt5 + \\sqrt3$'
    },
    {
      title: 'A telescoping chain of logs',
      level: 2,
      question: 'Evaluate $\\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 5 \\cdots \\log_{63} 64$.',
      steps: [
        {text: 'Change every log to a common base (say base $10$) with $\\log_a b = \\dfrac{\\log b}{\\log a}$, because then the factors become fractions that can cancel.', tex: '\\frac{\\log 3}{\\log 2} \\cdot \\frac{\\log 4}{\\log 3} \\cdot \\frac{\\log 5}{\\log 4} \\cdots \\frac{\\log 64}{\\log 63}'},
        {text: 'Each numerator cancels the next denominator, so only the first denominator and the last numerator survive.', tex: '= \\frac{\\log 64}{\\log 2} = \\log_2 64'},
        {text: 'Since $2^6 = 64$, the product is $6$.', tex: '\\log_2 64 = 6'}
      ],
      answer: '$6$'
    },
    {
      title: 'A log equation with a trap',
      level: 3,
      question: 'Solve $\\log_2 x + \\log_2 (x - 2) = 3$.',
      steps: [
        {text: 'Combine the two logs into one with $\\log x + \\log y = \\log(xy)$, so that the equation has a single log to undo.', tex: '\\log_2 \\big(x(x - 2)\\big) = 3'},
        {text: 'Undo the log: $\\log_2 y = 3$ means $y = 2^3$.', tex: 'x^2 - 2x = 8 \\;\\Rightarrow\\; (x - 4)(x + 2) = 0'},
        {text: 'Combining the logs allowed $x$ and $x - 2$ to be negative together, so check the domain: the original needs $x > 0$ and $x - 2 > 0$. $x = -2$ fails; $x = 4$ works since $\\log_2 4 + \\log_2 2 = 2 + 1 = 3$.', tex: 'x = 4'}
      ],
      answer: '$x = 4$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$2^3 \\cdot 3^2 = 6^5$.',
      right: '$2^3 \\cdot 3^2 = 8 \\cdot 9 = 72$.',
      why: 'Exponents add only when the **bases** are the same: $a^m a^n = a^{m+n}$. With equal exponents, the bases multiply: $2^3 \\cdot 3^3 = 6^3$.'
    },
    {
      wrong: '$\\sqrt{9 + 16} = \\sqrt9 + \\sqrt{16} = 7$.',
      right: '$\\sqrt{9 + 16} = \\sqrt{25} = 5$.',
      why: 'A square root does not split over a sum. It does split over a product: $\\sqrt{ab} = \\sqrt a \\sqrt b$.'
    },
    {
      wrong: '$\\log(a + b) = \\log a + \\log b$.',
      right: '$\\log(ab) = \\log a + \\log b$; there is no rule for $\\log(a + b)$.',
      why: 'Logs turn **products** into sums, mirroring $10^m \\cdot 10^n = 10^{m+n}$.'
    },
    {
      wrong: '$2^{3^2} = (2^3)^2 = 64$.',
      right: '$2^{3^2} = 2^9 = 512$, while $(2^3)^2 = 2^6 = 64$.',
      why: 'A tower of exponents is read from the top down: $a^{b^c} = a^{(b^c)}$.'
    },
    {
      wrong: 'Solving $\\log_2 x + \\log_2(x - 2) = 3$ and keeping both $x = 4$ and $x = -2$.',
      right: 'Only $x = 4$: the logs in the original equation need $x > 0$ and $x - 2 > 0$.',
      why: 'Combining into $\\log_2(x(x - 2))$ widens the domain, so it can create false solutions. Always substitute back.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Evaluate $\\dfrac{2^{10} \\times 4^{5}}{8^{6}}$.',
      answer: {type: 'number', value: 4},
      hint: 'Write every number as a power of $2$.',
      solution: ['$4^5 = 2^{10}$ and $8^6 = 2^{18}$.', 'So the fraction is $2^{10 + 10 - 18} = 2^2 = 4$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Solve $3^{x+2} = 9^{x-1}$.',
      answer: {type: 'number', value: 4},
      hint: 'Write $9$ as a power of $3$.',
      solution: ['$9^{x-1} = 3^{2x - 2}$.', 'So $x + 2 = 2x - 2$, giving $x = 4$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Simplify $\\sqrt{50} + \\sqrt{18}$.',
      answer: {type: 'expr', value: '8sqrt(2)'},
      hint: 'Take the largest square factor out of each root.',
      solution: ['$\\sqrt{50} = \\sqrt{25}\\sqrt2 = 5\\sqrt2$ and $\\sqrt{18} = \\sqrt9\\sqrt2 = 3\\sqrt2$.', 'Like surds add: $5\\sqrt2 + 3\\sqrt2 = 8\\sqrt2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Evaluate $\\log_2 32 + \\log_3 \\dfrac{1}{9}$.',
      answer: {type: 'number', value: 3},
      hint: 'To what power must you raise $2$ to get $32$? And $3$ to get $\\tfrac19$?',
      solution: ['$2^5 = 32$, so $\\log_2 32 = 5$.', '$3^{-2} = \\tfrac19$, so $\\log_3 \\tfrac19 = -2$.', 'The sum is $5 - 2 = 3$.']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: 'Which of these numbers is the largest?',
      answer: {type: 'mcq', choices: ['$2^{500}$', '$3^{300}$', '$5^{200}$', '$6^{200}$'], correct: 3,
        why: {0: '$2^{500} = 32^{100}$, which is less than $6^{200} = 36^{100}$.', 1: '$3^{300} = 27^{100}$, which is less than $36^{100}$.', 2: '$5^{200} = 25^{100}$, the smallest of the four.'}},
      hint: 'Write each number as something to the power $100$.',
      solution: ['$2^{500} = 32^{100}$, $3^{300} = 27^{100}$, $5^{200} = 25^{100}$ and $6^{200} = 36^{100}$.', 'The largest base is $36$, so $6^{200}$ is the largest.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'How many positive integers $n$ satisfy $n^{200} < 5^{300}$?',
      answer: {type: 'number', value: 11},
      hint: 'Both sides are hundredth powers. Compare what is inside.',
      solution: ['$n^{200} = (n^2)^{100}$ and $5^{300} = (5^3)^{100} = 125^{100}$.', 'For positive numbers the hundredth power keeps the order, so we need $n^2 < 125$.', '$11^2 = 121 < 125 < 144 = 12^2$, so $n = 1, 2, \\dots, 11$: $11$ integers.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Evaluate $\\sqrt{7 + 4\\sqrt3} + \\sqrt{7 - 4\\sqrt3}$.',
      answer: {type: 'number', value: 4},
      hint: 'Try to write $7 + 4\\sqrt3$ as $(a + b\\sqrt3)^2$.',
      solution: ['$(2 + \\sqrt3)^2 = 4 + 4\\sqrt3 + 3 = 7 + 4\\sqrt3$ and $(2 - \\sqrt3)^2 = 7 - 4\\sqrt3$.', 'Both $2 + \\sqrt3$ and $2 - \\sqrt3$ are positive, so the roots are exactly these.', 'The sum is $(2 + \\sqrt3) + (2 - \\sqrt3) = 4$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve $\\log_3 x + \\log_3 (x - 8) = 2$.',
      answer: {type: 'number', value: 9},
      hint: 'Combine the logs into one, undo it, and check your answers in the original equation.',
      solution: ['$\\log_3\\big(x(x - 8)\\big) = 2$, so $x^2 - 8x = 9$ and $(x - 9)(x + 1) = 0$.', 'The original needs $x > 8$, so $x = -1$ is rejected.', 'The only solution is $x = 9$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'How many digits does the number $2^{20} \\times 5^{25}$ have?',
      answer: {type: 'number', value: 24},
      hint: 'Pair each $2$ with a $5$ to make a $10$.',
      solution: ['$2^{20} \\times 5^{25} = (2 \\times 5)^{20} \\times 5^5 = 3125 \\times 10^{20}$.', 'That is $3125$ followed by $20$ zeros: $4 + 20 = 24$ digits.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Evaluate $\\log_2 3 \\cdot \\log_3 4 \\cdot \\log_4 5 \\cdots \\log_{1023} 1024$.',
      answer: {type: 'number', value: 10},
      hint: 'Change every factor to the same base. What cancels?',
      solution: ['$\\log_k (k + 1) = \\dfrac{\\log(k + 1)}{\\log k}$, so the product telescopes to $\\dfrac{\\log 1024}{\\log 2}$.', 'That is $\\log_2 1024 = 10$, since $2^{10} = 1024$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Real numbers $a$ and $b$ satisfy $4^a = 5$ and $5^b = 64$. Find $ab$.',
      answer: {type: 'number', value: 3},
      hint: 'Substitute the first equation into the second.',
      solution: ['$5^b = (4^a)^b = 4^{ab}$.', 'So $4^{ab} = 64 = 4^3$, and $ab = 3$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Let $\\log_{10} 2 = a$ and $\\log_{10} 3 = b$. Write $\\log_{10} 72$ in terms of $a$ and $b$.',
      answer: {type: 'expr', value: '3a+2b', vars: ['a', 'b']},
      hint: 'Factorise $72$ into primes.',
      solution: ['$72 = 2^3 \\times 3^2$.', '$\\log_{10} 72 = 3\\log_{10} 2 + 2\\log_{10} 3 = 3a + 2b$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Find all real $x$ with $4^x - 6 \\cdot 2^x + 8 = 0$.',
      answer: {type: 'set', values: [1, 2]},
      hint: 'Let $t = 2^x$. What is $4^x$ in terms of $t$?',
      solution: ['$4^x = (2^x)^2 = t^2$, so $t^2 - 6t + 8 = 0$ and $(t - 2)(t - 4) = 0$.', '$2^x = 2$ gives $x = 1$; $2^x = 4$ gives $x = 2$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Evaluate $\\dfrac{1}{\\sqrt1 + \\sqrt2} + \\dfrac{1}{\\sqrt2 + \\sqrt3} + \\dfrac{1}{\\sqrt3 + \\sqrt4} + \\dots + \\dfrac{1}{\\sqrt{99} + \\sqrt{100}}$.',
      answer: {type: 'number', value: 9},
      hint: 'Rationalise one term, $\\dfrac{1}{\\sqrt k + \\sqrt{k + 1}}$.',
      solution: ['Multiply top and bottom by $\\sqrt{k + 1} - \\sqrt k$: the bottom becomes $(k + 1) - k = 1$, so the term is $\\sqrt{k + 1} - \\sqrt k$.', 'The sum telescopes: $(\\sqrt2 - \\sqrt1) + (\\sqrt3 - \\sqrt2) + \\dots + (\\sqrt{100} - \\sqrt{99}) = \\sqrt{100} - \\sqrt1$.', 'That is $10 - 1 = 9$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The positive number $N$ satisfies $\\dfrac{1}{\\log_2 N} + \\dfrac{1}{\\log_3 N} + \\dfrac{1}{\\log_5 N} = \\dfrac12$. Find $N$.',
      answer: {type: 'number', value: 900},
      hint: 'Change of base shows $\\dfrac{1}{\\log_a N} = \\log_N a$.',
      solution: ['$\\dfrac{1}{\\log_a N} = \\dfrac{\\log a}{\\log N} = \\log_N a$, so the left side is $\\log_N 2 + \\log_N 3 + \\log_N 5 = \\log_N 30$.', '$\\log_N 30 = \\tfrac12$ means $N^{1/2} = 30$.', 'So $N = 900$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the product of all positive real numbers $x$ that satisfy $x^{\\log_2 x} = 8x^2$.',
      answer: {type: 'number', value: 4},
      hint: 'Take $\\log_2$ of both sides and let $t = \\log_2 x$.',
      solution: ['Taking $\\log_2$: $(\\log_2 x)^2 = 3 + 2\\log_2 x$. With $t = \\log_2 x$: $t^2 - 2t - 3 = 0$, so $t = 3$ or $t = -1$.', 'So $x = 8$ or $x = \\tfrac12$ (both check: $8^3 = 512 = 8 \\cdot 64$ and $(\\tfrac12)^{-1} = 2 = 8 \\cdot \\tfrac14$).', 'The product is $8 \\times \\tfrac12 = 4$. (Faster: the product is $2^{t_1 + t_2} = 2^2$ by Vieta.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Given that $\\log_{10} 2 \\approx 0.30103$, how many digits does $2^{100}$ have?',
      answer: {type: 'number', value: 31},
      hint: 'A number $N$ has $\\lfloor \\log_{10} N \\rfloor + 1$ digits.',
      solution: ['$\\log_{10} 2^{100} = 100 \\log_{10} 2 \\approx 30.103$.', 'So $10^{30} < 2^{100} < 10^{31}$, and $2^{100}$ has $30 + 1 = 31$ digits.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Positive real numbers $x$, $y$, $z$ satisfy $2^x = 3^y = 6^z = k$ for some $k > 1$. Find the value of $\\dfrac{z(x + y)}{xy}$.',
      answer: {type: 'number', value: 1},
      hint: 'Write $x$, $y$ and $z$ as logs of $k$, and look at their reciprocals.',
      solution: ['$x = \\log_2 k$, so $\\dfrac1x = \\log_k 2$. Likewise $\\dfrac1y = \\log_k 3$ and $\\dfrac1z = \\log_k 6$.', 'So $\\dfrac1x + \\dfrac1y = \\log_k 6 = \\dfrac1z$, that is $\\dfrac{x + y}{xy} = \\dfrac1z$.', 'Hence $\\dfrac{z(x + y)}{xy} = 1$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Evaluate a quotient of powers of one prime
      id: 'g-index', level: 1,
      make(r) {
        const [p, fam] = r.pick(FAMILIES.slice(0, 2));
        const maxE = p === 2 ? 6 : 4;
        let A, B, C, a, b, c, e;
        do {
          [A, B, C] = [r.pick(fam), r.pick(fam), r.pick(fam)];
          a = r.int(2, 12); b = r.int(2, 12); e = r.int(1, maxE);
          c = (A[1] * a + B[1] * b - e) / C[1];
        } while (!Number.isInteger(c) || c < 2 || A[0] === B[0] || C[0] === A[0] || C[0] === B[0]);
        const val = p ** e;
        return {
          calc: false,
          prompt: `Evaluate $\\dfrac{${A[0]}^{${a}} \\times ${B[0]}^{${b}}}{${C[0]}^{${c}}}$.`,
          answer: {type: 'number', value: val},
          hint: `Write every number as a power of $${p}$.`,
          solution: [`In powers of $${p}$: ${[[A, a], [B, b], [C, c]].filter(([X]) => X[1] > 1).map(([X, k]) => `$${X[0]}^{${k}} = ${p}^{${X[1] * k}}$`).join(', ')}.`,
            `So the value is $${p}^{${A[1] * a} + ${B[1] * b} - ${C[1] * c}} = ${p}^{${e}} = ${val}$.`]
        };
      }
    },
    {
      // Solve B1^(mx + q) = B2^(nx + s) by matching bases
      id: 'g-match', level: 1,
      make(r) {
        const [p, fam] = r.pick(FAMILIES);
        let B1, B2, m, q, n, s, x;
        do {
          [B1, B2] = r.pickN(fam.slice(0, 4).filter(f => f[0] <= 81), 2);
          m = r.int(1, 3); n = r.int(1, 3); q = r.int(-6, 6); x = r.int(-4, 9);
          s = (B1[1] * (m * x + q)) / B2[1] - n * x;
        } while (!Number.isInteger(s) || Math.abs(s) > 9 || B1[1] * m === B2[1] * n);
        const L = B1[1] * (m * x + q);
        return {
          calc: false,
          prompt: `Solve $${B1[0]}^{${lin(m, q)}} = ${B2[0]}^{${lin(n, s)}}$.`,
          answer: {type: 'number', value: x},
          hint: `Write both sides as powers of $${p}$, then compare exponents.`,
          solution: [`$${B1[0]} = ${p}^{${B1[1]}}$ and $${B2[0]} = ${p}^{${B2[1]}}$, so the equation is $${p}^{${tex.poly([B1[1] * m, B1[1] * q])}} = ${p}^{${tex.poly([B2[1] * n, B2[1] * s])}}$.`,
            `Equal powers of $${p}$ have equal exponents: $${tex.poly([B1[1] * m, B1[1] * q])} = ${tex.poly([B2[1] * n, B2[1] * s])}$.`,
            `So $x = ${x}$ (both sides equal $${p}^{${L}}$).`]
        };
      }
    },
    {
      // Count n with n^(kA) < m^(kB), or the smallest n with n^(kA) > m^(kB)
      id: 'g-compare', level: 2,
      make(r) {
        let A, B, m, M;
        do { A = r.int(1, 3); B = r.int(A + 1, 6); m = r.int(2, 9); M = m ** B; } while (M > 5000 || M ** (1 / A) < 3 || M ** (1 / A) > 150 || gcd(A, B) !== 1);
        const k = r.pick([25, 50, 100, 200]);
        let count = 0;
        while ((count + 1) ** A < M) count++;
        const smallest = (() => { let n = 1; while (n ** A <= M) n++; return n; })();
        const askCount = r.chance(0.5);
        const lhs = A === 1 ? 'n' : `n^{${A}}`;
        return {
          calc: false,
          prompt: askCount ? `How many positive integers $n$ satisfy $n^{${k * A}} < ${m}^{${k * B}}$?` : `What is the smallest positive integer $n$ for which $n^{${k * A}} > ${m}^{${k * B}}$?`,
          answer: {type: 'number', value: askCount ? count : smallest},
          hint: `Both sides are powers with exponent a multiple of $${k}$. Take the ${k}th root.`,
          solution: [`${A === 1 ? '' : `$n^{${k * A}} = (${lhs})^{${k}}$ and `}$${m}^{${k * B}} = (${m}^{${B}})^{${k}} = ${M}^{${k}}$.`,
            `For positive numbers, the ${k}th power keeps the order, so compare $${lhs}$ with $${M}$.`,
            askCount ? `$${lhs} < ${M}$ holds for $n = 1, \\dots, ${count}$ (since $${A === 1 ? count + 1 : `${count + 1}^{${A}} = ${(count + 1) ** A}`} \\ge ${M}$), so there are $${count}$ integers.`
              : `$${smallest - 1}^{${A}} = ${(smallest - 1) ** A} \\le ${M}$ but $${smallest}^{${A}} = ${smallest ** A} > ${M}$, so the smallest $n$ is $${smallest}$.`]
        };
      }
    },
    {
      // Surds: denest p + q√d, find the larger of √m + √n, or a telescoping conjugate sum
      id: 'g-surd', level: 2,
      make(r) {
        const kind = r.pick(['pq', 'mn', 'tele']);
        if (kind === 'pq') {
          const p = r.int(1, 7), q = r.int(1, 4), d = r.pick([2, 3, 5, 6, 7]);
          const A = p * p + q * q * d, B = 2 * p * q;
          return {
            calc: false,
            prompt: `There are positive integers $p$ and $q$ with $\\sqrt{${A} + ${B}\\sqrt{${d}}} = p + q\\sqrt{${d}}$. Find $p + q$.`,
            answer: {type: 'number', value: p + q},
            hint: 'Square both sides and match the whole-number parts and the surd parts.',
            solution: [`$(p + q\\sqrt{${d}})^2 = p^2 + ${d}q^2 + 2pq\\sqrt{${d}}$, so $p^2 + ${d}q^2 = ${A}$ and $pq = ${B / 2}$.`,
              `Trying the factor pairs of $${B / 2}$: $p = ${p}$, $q = ${q}$ works, since $${p * p} + ${d * q * q} = ${A}$.`, `So $p + q = ${p + q}$.`]
          };
        }
        if (kind === 'mn') {
          let m, n;
          do { m = r.int(2, 14); n = r.int(1, m - 1); } while (Number.isInteger(Math.sqrt(m * n)) || (Number.isInteger(Math.sqrt(m)) && Number.isInteger(Math.sqrt(n))));
          const sign = r.pick(['+', '-']);
          return {
            calc: false,
            prompt: `There are positive integers $m > n$ with $\\sqrt{${m + n} ${sign} 2\\sqrt{${m * n}}} = \\sqrt m ${sign} \\sqrt n$. Find $m$.`,
            answer: {type: 'number', value: m},
            hint: 'Square the right-hand side. Which two numbers have the right sum and product?',
            solution: [`$(\\sqrt m ${sign} \\sqrt n)^2 = m + n ${sign} 2\\sqrt{mn}$, so $m + n = ${m + n}$ and $mn = ${m * n}$.`,
              `$m$ and $n$ are the roots of $t^2 - ${m + n}t + ${m * n} = 0$, which are $${m}$ and $${n}$.`, `The larger is $m = ${m}$.`]
          };
        }
        let a, b;
        do { a = r.int(1, 8); b = r.int(a + 2, 20); } while (b - a < 2);
        const lo = a * a, hi = b * b;   // Σ from k = lo to hi − 1 of 1/(√k + √(k+1)) = b − a
        return {
          calc: false,
          prompt: `Evaluate $\\dfrac{1}{\\sqrt{${lo}} + \\sqrt{${lo + 1}}} + \\dfrac{1}{\\sqrt{${lo + 1}} + \\sqrt{${lo + 2}}} + \\dots + \\dfrac{1}{\\sqrt{${hi - 1}} + \\sqrt{${hi}}}$.`,
          answer: {type: 'number', value: b - a},
          hint: 'Rationalise one term $\\dfrac{1}{\\sqrt k + \\sqrt{k + 1}}$.',
          solution: ['Multiplying by the conjugate, $\\dfrac{1}{\\sqrt k + \\sqrt{k + 1}} = \\sqrt{k + 1} - \\sqrt k$.',
            `The sum telescopes to $\\sqrt{${hi}} - \\sqrt{${lo}} = ${b} - ${a} = ${b - a}$.`]
        };
      }
    },
    {
      // Evaluate logs: powers of a prime, sums that combine, or b^(log_b N) forms
      id: 'g-log-eval', level: 2,
      make(r) {
        const kind = r.pick(['pow', 'sum', 'undo']);
        if (kind === 'pow') {
          let p, u, v;
          do { p = r.pick([2, 3, 5]); u = r.int(1, 4); v = r.int(-3, 8); } while (u === v || v === 0 || p ** u > 625 || p ** Math.abs(v) > 3125 || u === 1 && v > 0);
          const arg = v > 0 ? `${p ** v}` : `\\tfrac{1}{${p ** -v}}`;
          return {
            calc: false,
            prompt: `Evaluate $\\log_{${p ** u}} ${arg}$.`,
            answer: {type: 'number', value: v / u, exact: fr(v, u)},
            hint: `Write both numbers as powers of $${p}$.`,
            solution: [`$${p ** u} = ${p}^{${u}}$ and $${arg} = ${p}^{${v}}$.`, `$(${p}^{${u}})^{y} = ${p}^{${v}}$ when $${u}y = ${v}$, so the log is $${tex.frac(v, u)}$.`]
          };
        }
        if (kind === 'sum') {
          const c = r.pick([6, 10, 12, 14, 15, 18, 20, 21]), k = r.int(2, 3), N = c ** k;
          const divs = [];
          for (let d = 2; d < N; d++) if (N % d === 0 && d * d !== N && d < N / d && d > 1) divs.push(d);
          const X = r.pick(divs), Y = N / X;
          const minus = r.chance(0.4);
          if (minus) {
            // log_c (X·c^j) − log_c X = j
            const j = r.int(1, 3), Z = X * c ** j;
            return {
              calc: false,
              prompt: `Evaluate $\\log_{${c}} ${tex.num(Z)} - \\log_{${c}} ${X}$.`,
              answer: {type: 'number', value: j},
              hint: 'Combine into one log: $\\log a - \\log b = \\log \\tfrac ab$.',
              solution: [`$\\log_{${c}} ${tex.num(Z)} - \\log_{${c}} ${X} = \\log_{${c}} \\dfrac{${tex.num(Z)}}{${X}} = \\log_{${c}} ${tex.num(c ** j)}$.`, `$${c}^{${j}} = ${tex.num(c ** j)}$, so the value is $${j}$.`]
            };
          }
          return {
            calc: false,
            prompt: `Evaluate $\\log_{${c}} ${X} + \\log_{${c}} ${tex.num(Y)}$.`,
            answer: {type: 'number', value: k},
            hint: 'Combine into one log: $\\log a + \\log b = \\log(ab)$.',
            solution: [`$\\log_{${c}} ${X} + \\log_{${c}} ${tex.num(Y)} = \\log_{${c}} (${X} \\times ${tex.num(Y)}) = \\log_{${c}} ${tex.num(N)}$.`, `$${c}^{${k}} = ${tex.num(N)}$, so the value is $${k}$.`]
          };
        }
        const b = r.pick([2, 3, 5, 7]), N = r.int(2, 12), e = r.pick([2, 3]);
        const B = b ** e;
        return {
          calc: false,
          prompt: `Evaluate $${B}^{\\log_{${b}} ${N}}$.`,
          answer: {type: 'number', value: N ** e},
          hint: `Write $${B}$ as a power of $${b}$.`,
          solution: [`$${B}^{\\log_{${b}} ${N}} = (${b}^{${e}})^{\\log_{${b}} ${N}} = \\left(${b}^{\\log_{${b}} ${N}}\\right)^{${e}}$.`, `$${b}^{\\log_{${b}} ${N}} = ${N}$ by definition, so the value is $${N}^{${e}} = ${N ** e}$.`]
        };
      }
    },
    {
      // Log equations: log_b x + log_b (x − d) = k (reject the negative root), or nested logs
      id: 'g-log-eq', level: 2,
      make(r) {
        if (r.chance(0.65)) {
          let b, k, N, x0, d;
          do {
            b = r.pick([2, 3, 5, 6, 10]); k = r.int(1, 4); N = b ** k;
            const big = [];
            for (let t = 1; t <= N; t++) if (N % t === 0 && t * t > N) big.push(t);
            x0 = big.length ? r.pick(big) : 0; d = x0 - N / x0;
          } while (!x0 || d <= 0 || N > 1000);
          const neg = -N / x0;
          return {
            calc: false,
            prompt: `Solve $\\log_{${b}} x + \\log_{${b}} (x - ${d}) = ${k}$.`,
            answer: {type: 'number', value: x0},
            hint: 'Combine into one log, undo it, and check each answer in the original equation.',
            solution: [`$\\log_{${b}} \\big(x(x - ${d})\\big) = ${k}$, so $x^2 - ${d === 1 ? '' : d}x = ${N}$.`,
              `$x^2 - ${d === 1 ? '' : d}x - ${N} = (x - ${x0})(x + ${-neg}) = 0$, so $x = ${x0}$ or $x = ${neg}$.`,
              `The logs need $x > ${d}$, so $x = ${neg}$ is rejected: $x = ${x0}$.`]
          };
        }
        let a, k, b, inner, x;
        do { a = r.pick([2, 3]); k = r.int(1, 2); b = r.pick([2, 3, 4, 5, 7, 10]); inner = a ** k; x = b ** inner; } while (x > 1e6);
        return {
          calc: false,
          prompt: `Solve $\\log_{${a}} \\big(\\log_{${b}} x\\big) = ${k}$.`,
          answer: {type: 'number', value: x},
          hint: 'Undo the outer log first, then the inner one.',
          solution: [`$\\log_{${a}} \\big(\\log_{${b}} x\\big) = ${k}$ means $\\log_{${b}} x = ${a}^{${k}} = ${inner}$.`, `So $x = ${b}^{${inner}} = ${tex.num(x)}$.`]
        };
      }
    },
    {
      // Number of digits of a product of powers of 2 and 5
      id: 'g-digits', level: 2,
      make(r) {
        const forms = [[2, 1, 5, 1], [4, 2, 5, 1], [2, 1, 25, 2], [8, 3, 5, 1], [4, 2, 25, 2], [16, 4, 5, 1], [8, 3, 125, 3]];
        let F, a, b, P2, P5;
        do {
          F = r.pick(forms); a = r.int(3, 30); b = r.int(3, 30);
          P2 = F[1] * a; P5 = F[3] * b;
        } while (P2 === P5 || P2 - P5 > 16 || P5 - P2 > 8 || Math.min(P2, P5) < 6);
        const N = BigInt(F[0]) ** BigInt(a) * BigInt(F[2]) ** BigInt(b);
        const tens = Math.min(P2, P5), left = P2 > P5 ? 2 ** (P2 - P5) : 5 ** (P5 - P2);
        const d = digits(N);
        return {
          calc: false,
          prompt: `How many digits does the number $${F[0]}^{${a}} \\times ${F[2]}^{${b}}$ have?`,
          answer: {type: 'number', value: d},
          hint: 'Write it as a power of $2$ times a power of $5$, then pair the $2$s with the $5$s to make $10$s.',
          solution: [`$${F[0]}^{${a}} \\times ${F[2]}^{${b}} = 2^{${P2}} \\times 5^{${P5}}$.`,
            `$= ${P2 > P5 ? `2^{${P2 - P5}}` : `5^{${P5 - P2}}`} \\times 10^{${tens}} = ${tex.num(left)} \\times 10^{${tens}}$.`,
            `That is $${tex.num(left)}$ (${String(left).length} digit${String(left).length > 1 ? 's' : ''}) followed by $${tens}$ zeros: $${d}$ digits.`]
        };
      }
    },
    {
      // Telescoping chains of logs and sums of logs
      id: 'g-log-chain', level: 3,
      make(r) {
        const kind = r.pick(['chain', 'sum', 'pair']);
        if (kind === 'chain') {
          let a, k;
          do { a = r.int(2, 10); k = r.int(2, 4); } while (a ** k > 10000 || a ** k < 16);
          const N = a ** k;
          return {
            calc: false,
            prompt: `Evaluate $\\log_{${a}} ${a + 1} \\cdot \\log_{${a + 1}} ${a + 2} \\cdot \\log_{${a + 2}} ${a + 3} \\cdots \\log_{${N - 1}} ${N}$.`,
            answer: {type: 'number', value: k},
            hint: 'Change every log to a common base. What cancels?',
            solution: ['By change of base, each factor is $\\dfrac{\\log(m + 1)}{\\log m}$, and each numerator cancels the next denominator.', `The product is $\\dfrac{\\log ${N}}{\\log ${a}} = \\log_{${a}} ${N}$.`, `$${a}^{${k}} = ${N}$, so the product is $${k}$.`]
          };
        }
        if (kind === 'sum') {
          let b, m;
          do { b = r.pick([2, 3, 4, 5, 10]); m = r.int(2, 5); } while (b ** m > 10000 || b ** m < 8);
          const n = b ** m - 1;
          return {
            calc: false,
            prompt: `For which positive integer $n$ is $\\log_{${b}}\\left(1 + \\tfrac11\\right) + \\log_{${b}}\\left(1 + \\tfrac12\\right) + \\dots + \\log_{${b}}\\left(1 + \\tfrac1n\\right) = ${m}$?`,
            answer: {type: 'number', value: n},
            hint: 'Write $1 + \\tfrac1j = \\tfrac{j + 1}{j}$ and add the logs as one log of a product.',
            solution: ['$1 + \\tfrac1j = \\tfrac{j + 1}{j}$, so the sum is $\\log_{' + b + '}\\left(\\tfrac21 \\cdot \\tfrac32 \\cdots \\tfrac{n + 1}{n}\\right) = \\log_{' + b + '}(n + 1)$.', `So $n + 1 = ${b}^{${m}} = ${n + 1}$ and $n = ${n}$.`]
          };
        }
        let p, q, a, b, c, d;
        do {
          [p, q] = r.pickN([2, 3, 5], 2);
          a = r.int(1, 4); b = r.int(1, 5); c = r.int(1, 4); d = r.int(1, 5);
        } while (p ** a > 125 || q ** b > 625 || q ** c > 125 || p ** d > 625 || (a === 1 && c === 1) || b * d === a * c);
        return {
          calc: false,
          prompt: `Evaluate $\\log_{${p ** a}} ${q ** b} \\cdot \\log_{${q ** c}} ${p ** d}$.`,
          answer: {type: 'number', value: (b * d) / (a * c), exact: fr(b * d, a * c)},
          hint: `Write every number as a power of $${p}$ or $${q}$, then use change of base.`,
          solution: [`$\\log_{${p ** a}} ${q ** b} = \\dfrac{${k1(b)}\\log ${q}}{${k1(a)}\\log ${p}}$ and $\\log_{${q ** c}} ${p ** d} = \\dfrac{${k1(d)}\\log ${p}}{${k1(c)}\\log ${q}}$.`,
            `Multiplying, the logs cancel: $\\dfrac{${b} \\times ${d}}{${a} \\times ${c}} = ${tex.frac(b * d, a * c)}$.`]
        };
      }
    },
    {
      // Exponential equations that become quadratics in t = m^x (sometimes one root is impossible)
      id: 'g-substitute', level: 3,
      make(r) {
        const m = r.pick([2, 3]);
        const maxU = m === 2 ? 5 : 3;
        let u = r.int(0, maxU), v = r.int(0, maxU);
        const oneNeg = r.chance(0.35);
        let t1 = m ** u, t2;
        if (oneNeg) t2 = -r.int(1, 9);
        else { while (v === u) v = r.int(0, maxU); t2 = m ** v; }
        const S = t1 + t2, P = t1 * t2;
        const sols = oneNeg ? [u] : [u, v];
        const eq = `${m * m}^x ${S < 0 ? '+' : '-'} ${Math.abs(S) === 1 ? '' : Math.abs(S) + ' \\cdot '}${m}^x ${P < 0 ? '-' : '+'} ${Math.abs(P)} = 0`;
        if (S === 0) return this.make(r);
        return {
          calc: false,
          prompt: `Find all real $x$ with $${eq}$.`,
          answer: {type: 'set', values: sols},
          hint: `Let $t = ${m}^x$, so that $${m * m}^x = t^2$. Remember that $t > 0$.`,
          solution: [`With $t = ${m}^x$ the equation is $${tex.poly([1, -S, P], 't')} = 0$, that is $(t ${t1 < 0 ? '+' : '-'} ${Math.abs(t1)})(t ${t2 < 0 ? '+' : '-'} ${Math.abs(t2)}) = 0$.`,
            oneNeg ? `$t = ${t2}$ is impossible because $${m}^x > 0$. So $${m}^x = ${t1}$ and $x = ${u}$.`
              : `$${m}^x = ${t1}$ gives $x = ${u}$, and $${m}^x = ${t2}$ gives $x = ${v}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'Which is bigger: two to the power 300, or three to the power 200? No calculator can help, and you do not need one.',
            do: [{title: 'Huge powers'}, {math: '2^{300} \\quad \\text{or} \\quad 3^{200}\\,?', id: 'q'}]},
          {say: 'Both exponents are multiples of 100. So write each number as something to the power 100.',
            do: [{math: '2^{300} = (2^3)^{100} = 8^{100}', id: 'a'}, {math: '3^{200} = (3^2)^{100} = 9^{100}', id: 'b'}]},
          {say: 'Eight to the 100 is smaller than nine to the 100. So three to the 200 wins, and we never computed either number.',
            do: [{math: '8^{100} < 9^{100} \\;\\Rightarrow\\; 2^{300} < 3^{200}', id: 'c'}, {box: 'c'}]},
          {say: 'That is the whole topic: rewrite until the answer is obvious. We will do it with powers, with surds and with logarithms.',
            do: [{clear: 'board'}, {title: 'Three kinds of rewriting'}, {list: ['Powers: match the bases or the exponents', 'Surds: rationalise and denest', 'Logs: laws, change of base, digits']}]}
        ]
      },
      {
        chapter: 'Index laws',
        layout: 'board',
        beats: [
          {say: 'Three laws do most of the work. Multiplying powers of the same base adds the exponents, dividing subtracts them, and a power of a power multiplies them.',
            do: [{title: 'Index laws'}, {math: 'a^m a^n = a^{m+n}, \\quad \\frac{a^m}{a^n} = a^{m-n}, \\quad (a^m)^n = a^{mn}', id: 'l'}]},
          {say: 'So a to the zero is one, a to the minus n is one over a to the n, and a to the one over n is an n-th root.',
            do: [{math: 'a^0 = 1, \\quad a^{-n} = \\frac{1}{a^n}, \\quad a^{1/n} = \\sqrt[n]{a}', id: 'm'}]},
          {say: 'Solve four to the x plus one equals eight to the x minus one. Write both sides as powers of two.',
            do: [{clear: 'board'}, {title: 'Matching bases'}, {math: '4^{x+1} = 8^{x-1}', id: 'e'}, {math: '2^{2x+2} = 2^{3x-3}', id: 'f'}]},
          {say: 'Equal powers of two have equal exponents. So two x plus two equals three x minus three, and x is five.',
            do: [{math: '2x + 2 = 3x - 3 \\;\\Rightarrow\\; x = 5', id: 'g'}, {box: 'g'}]},
          {say: 'Your turn. Solve nine to the x equals twenty seven to the x minus two.',
            do: [{clear: 'board'}, {math: '9^x = 27^{x-2}', id: 't'}, {try: 'Write both sides as powers of 3.', seconds: 7}]},
          {say: 'As powers of three, two x equals three x minus six. So x is six.',
            do: [{answer: '$3^{2x} = 3^{3x - 6}$, so $x = 6$'}]}
        ]
      },
      {
        chapter: 'Comparing powers',
        layout: 'board',
        beats: [
          {say: 'Now order two to the 600, three to the 400, five to the 300 and seven to the 200. Make every exponent 100.',
            do: [{title: 'A common exponent'}, {table: [['$2^{600}$', '$3^{400}$', '$5^{300}$', '$7^{200}$'], ['$64^{100}$', '$81^{100}$', '$125^{100}$', '$49^{100}$']]}]},
          {say: 'Then compare the bases. Five to the 300 is the largest, and seven to the 200 the smallest.',
            do: [{math: '7^{200} < 2^{600} < 3^{400} < 5^{300}', id: 'o'}, {box: 'o'}]},
          {say: 'Or match the bases. Thirty two to the ten is two to the 50, which is less than sixteen to the 13, two to the 52.',
            do: [{clear: 'board'}, {title: 'A common base'}, {math: '32^{10} = 2^{50} < 2^{52} = 16^{13}', id: 'c'}]},
          {say: 'The same move counts. n to the 200 is below five to the 300 exactly when n squared is below 125. That gives eleven values of n.',
            do: [{math: 'n^{200} < 5^{300} \\iff n^2 < 125', id: 'n'}, {math: 'n = 1, 2, \\dots, 11', id: 'n2'}, {box: 'n2'}]}
        ]
      },
      {
        chapter: 'Surds',
        layout: 'board',
        beats: [
          {say: 'Simplify surds by pulling out square factors. Root 72 is root 36 times root two, which is six root two.',
            do: [{title: 'Surds'}, {math: '\\sqrt{72} = \\sqrt{36}\\,\\sqrt{2} = 6\\sqrt2', id: 's'}]},
          {say: 'To rationalise one over root three minus root two, multiply by the conjugate. The bottom becomes three minus two, which is one.',
            do: [{math: '\\frac{1}{\\sqrt3 - \\sqrt2} \\cdot \\frac{\\sqrt3 + \\sqrt2}{\\sqrt3 + \\sqrt2} = \\sqrt3 + \\sqrt2', id: 'r'}, {box: 'r'}]},
          {say: 'So one over root k plus root k plus one is root k plus one minus root k, and these sums telescope. From one to 99, only root 100 minus root one survives: nine.',
            do: [{clear: 'board'}, {title: 'Telescoping'}, {math: '\\frac{1}{\\sqrt k + \\sqrt{k+1}} = \\sqrt{k+1} - \\sqrt k', id: 't'}, {math: '\\sum_{k=1}^{99} \\frac{1}{\\sqrt k + \\sqrt{k+1}} = \\sqrt{100} - \\sqrt1 = 9', id: 't2'}, {box: 't2'}]},
          {say: 'To denest the root of eight plus two root fifteen, try root m plus root n. Its square is m plus n, plus two root m n.',
            do: [{clear: 'board'}, {title: 'Denesting'}, {math: '\\sqrt{8 + 2\\sqrt{15}} = \\sqrt m + \\sqrt n\\,?', id: 'd'}, {math: '(\\sqrt m + \\sqrt n)^2 = m + n + 2\\sqrt{mn}', id: 'd2'}]},
          {say: 'So m plus n is eight and m times n is fifteen. They are five and three.',
            do: [{math: 'm + n = 8,\\ mn = 15 \\;\\Rightarrow\\; \\sqrt5 + \\sqrt3', id: 'd3'}, {box: 'd3'}]}
        ]
      },
      {
        chapter: 'Logarithms',
        layout: 'split',
        figure: {view: [-2.5, 6.5, -2.5, 6.5], axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A logarithm asks: what power? Log base two of eight is three, because two cubed is eight.',
            do: [{title: 'Logarithms'}, {math: '\\log_2 8 = 3 \\iff 2^3 = 8', id: 'def'}, {draw: {fn: '2^x', id: 'exp', color: 'blue', label: '$y = 2^x$', labelAt: 2.3, anchor: 'w'}}]},
          {say: 'Its graph is two to the x reflected in the line y equals x. Logs only take positive inputs.',
            do: [{draw: [{line: [[0, 0], [1, 1]], id: 'yx', color: 'muted', dashed: true}, {fn: 'log(x, 2)', id: 'lg', color: 'pink', domain: [0.02, 6.5], label: '$y = \\log_2 x$', labelAt: 5, anchor: 's'}]}]},
          {say: 'The log laws are the index laws in disguise. Products become sums, quotients become differences, and powers come down in front.',
            do: [{math: '\\log(xy) = \\log x + \\log y', id: 'l1'}, {math: '\\log \\tfrac{x}{y} = \\log x - \\log y, \\quad \\log x^k = k\\log x', id: 'l2'}]},
          {say: 'Solve log three of x, plus log three of x minus eight, equals two. Combining, x times x minus eight is nine, so x is nine or minus one.',
            do: [{clear: 'board'}, {title: 'A log equation'}, {math: '\\log_3 x + \\log_3(x - 8) = 2', id: 'e'}, {math: 'x(x - 8) = 9 \\;\\Rightarrow\\; x = 9 \\text{ or } x = -1', id: 'e2'}]},
          {say: 'But there is no log of a negative number, so only nine survives. Always check the domain.',
            do: [{strike: 'e2'}, {math: 'x = 9', id: 'e3'}, {box: 'e3'}]}
        ]
      },
      {
        chapter: 'Change of base',
        layout: 'board',
        beats: [
          {say: 'Change of base: log base a of b is log b over log a, in any base you like.',
            do: [{title: 'Change of base'}, {math: '\\log_a b = \\frac{\\log b}{\\log a}', id: 'c'}, {box: 'c'}]},
          {say: 'So in log base a of b, times log base b of c, the log b cancels. That leaves log base a of c.',
            do: [{math: '\\log_a b \\cdot \\log_b c = \\frac{\\log b}{\\log a} \\cdot \\frac{\\log c}{\\log b} = \\log_a c', id: 'ch'}]},
          {say: 'A long chain collapses. Log two of three, times log three of four, up to log sixty three of sixty four, is log two of sixty four: six.',
            do: [{math: '\\log_2 3 \\cdot \\log_3 4 \\cdots \\log_{63} 64 = \\log_2 64 = 6', id: 't'}, {box: 't'}]},
          {say: 'Your turn. Four to the a is five, and five to the b is sixty four. Find a times b.',
            do: [{clear: 'board'}, {math: '4^a = 5, \\quad 5^b = 64, \\quad ab = \\,?', id: 'y'}, {try: 'Raise the first equation to the power b.', seconds: 7}]},
          {say: 'Four to the a b is five to the b, which is sixty four, or four cubed. So a b is three.',
            do: [{answer: '$4^{ab} = 5^b = 64 = 4^3$, so $ab = 3$'}]}
        ]
      },
      {
        chapter: 'Counting digits',
        layout: 'split',
        figure: NUMBER_LINE,
        beats: [
          {say: 'How many digits does two to the 100 have? A number with d digits lies between ten to the d minus one and ten to the d.',
            do: [{title: 'Counting digits'}, {math: '10^{d-1} \\le N < 10^d', id: 'b'},
              {draw: [{seg: [[0, 0], [10, 0]], id: 'nl', color: 'muted'}, {point: [2, 0], id: 'p29', color: 'white', label: '$10^{29}$', anchor: 's'}, {point: [5, 0], id: 'p30', color: 'white', label: '$10^{30}$', anchor: 's'}, {point: [8, 0], id: 'p31', color: 'white', label: '$10^{31}$', anchor: 's'}]}]},
          {say: 'So the digit count is the floor of log ten of N, plus one. Here, log ten of two to the 100 is about 30.103.',
            do: [{math: 'd = \\lfloor \\log_{10} N \\rfloor + 1', id: 'd'}, {math: '\\log_{10} 2^{100} \\approx 30.103', id: 'l'}, {draw: {point: [5.31, 0], id: 'N', color: 'pink', label: '$2^{100}$', anchor: 'n'}}]},
          {say: 'So two to the 100 sits just past ten to the 30. It has 31 digits.',
            do: [{highlight: 'N'}, {math: '2^{100} \\text{ has } 31 \\text{ digits}', id: 'a'}, {box: 'a'}]},
          {say: 'Often you need no logs. Four to the 20 times five to the 38 is two to the 40 times five to the 38. Pair each two with a five to make a ten.',
            do: [{clear: 'board'}, {title: 'Pair 2s with 5s'}, {math: '4^{20} \\cdot 5^{38} = 2^{40} \\cdot 5^{38} = 2^2 \\cdot 10^{38}', id: 'p'}]},
          {say: 'That is four followed by 38 zeros: 39 digits.',
            do: [{math: '= 4 \\times 10^{38} \\;\\Rightarrow\\; 39 \\text{ digits}', id: 'p2'}, {box: 'p2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Three traps. Two cubed times three squared is not six to the fifth, and neither roots nor logs split over a sum.',
            do: [{title: 'Watch out'}, {list: ['$2^3 \\cdot 3^2 \\neq 6^5$', '$\\sqrt{a + b} \\neq \\sqrt a + \\sqrt b$', '$\\log(a + b) \\neq \\log a + \\log b$']}]},
          {say: 'To recap. Match the bases to solve, and match the exponents to compare.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Match bases to solve; match exponents to compare']}]},
          {say: 'Rationalise with the conjugate, and denest using a sum and a product.',
            do: [{list: ['Conjugates rationalise and telescope', '$\\sqrt{a + 2\\sqrt b} = \\sqrt m + \\sqrt n$, $m + n = a$, $mn = b$']}]},
          {say: 'Change of base makes chains collapse, and the floor of log ten, plus one, counts digits. Check log equations for impossible answers. Now try the practice questions.',
            do: [{list: ['Change of base: chains telescope', 'Digits: $\\lfloor \\log_{10} N \\rfloor + 1$']}, {text: 'Now try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
