// Digits, place value and divisibility rules (Vertex foundation): place-value algebra (10a + b), digit
// reversals, why the tests for 3, 9, 11, 4 and 8 work, combining coprime tests, palindromes, counting numbers
// with digit conditions, and last digits of powers as repeating patterns. Contest style, no calculator.
import {gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const digits = n => String(n).split('').map(Number);
const digitSum = n => digits(n).reduce((a, b) => a + b, 0);
/** Last digit of b^n (n ≥ 1). */
const lastDigit = (b, n) => { let x = 1; for (let i = 0; i < n % 4 + 4; i++) x = (x * b) % 10; return x; };
/** The cycle of last digits of b, b², b³, … until it repeats. */
function cycle(b) {
  const out = [], seen = new Set();
  let x = b % 10;
  while (!seen.has(x)) { seen.add(x); out.push(x); x = (x * b) % 10; }
  return out;
}
/** Position in a cycle of length L that b^n lands on (1-based). */
const pos = (n, L) => ((n - 1) % L) + 1;
const isPal = n => { const s = String(n); return s === [...s].reverse().join(''); };
/** TeX for a number with one digit replaced by a box. */
const boxed = (ds, k) => ds.map((d, i) => (i === k ? '\\square' : String(d))).join('');

// Digit-slot figure for counting.
const slot = (x, txt, id, color = 'blue') => [{rect: [[x, 1], 1.6, 2], color, id}, {label: [x + 0.8, 2], text: txt, color: 'white'}];

// Last-digit cycle of 2 drawn round a circle.
const C2 = [[0, 2], [2, 0], [0, -2], [-2, 0]];
const CYCLE_ITEMS = [2, 4, 8, 6].map((d, i) => ({point: C2[i], color: 'yellow', label: `$${d}$`, anchor: ['n', 'e', 's', 'w'][i], id: `c${d}`}));

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-digits',
  title: 'Digits, place value & divisibility rules',
  unit: 'number',
  tier: 'foundation',
  requires: ['nt-factors'],
  contests: ['UKMT Junior', 'AMC 8', 'Kangaroo', 'UKMT Intermediate', 'AMC 10'],
  summary: 'Treat digits as algebra: write numbers as 10a + b, see why the tests for 3, 9, 11, 4 and 8 work, count numbers with digit rules, and spot the repeating last digits of powers.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A number is a code for a sum of powers of ten: $4752 = 4 \\cdot 1000 + 7 \\cdot 100 + 5 \\cdot 10 + 2$. Writing that code as algebra explains every digit trick you have met, from reversing a number to the rule for $11$, and it turns digit puzzles into short equations.',
    sections: [
      {
        title: 'Place value as algebra',
        body: [
          'The two-digit number with tens digit $a$ and units digit $b$ is $\\overline{ab} = 10a + b$, not $ab$. Three digits give $\\overline{abc} = 100a + 10b + c$. Remember the ranges: $a$ runs from $1$ to $9$ (a leading digit is never $0$) and the other digits from $0$ to $9$.',
          'Reversing is now algebra: $\\overline{ab} - \\overline{ba} = 9(a - b)$ and $\\overline{ab} + \\overline{ba} = 11(a + b)$; for three digits $\\overline{abc} - \\overline{cba} = 99(a - c)$.',
          'A puzzle such as “a two-digit number is $7$ times the sum of its digits” becomes $10a + b = 7(a + b)$, so $3a = 6b$ and $a = 2b$: the numbers are $21, 42, 63, 84$.'
        ],
        formula: '\\overline{abc} = 100a + 10b + c',
        tip: 'Each digit has a small range, so after the algebra you can usually just list the possibilities.'
      },
      {
        title: 'Why the digit-sum tests work',
        body: [
          'Every power of ten is one more than a multiple of $9$: $10 = 9 + 1$, $100 = 99 + 1$, $1000 = 999 + 1$. So $4752 = 4 \\cdot 999 + 7 \\cdot 99 + 5 \\cdot 9 + (4 + 7 + 5 + 2)$.',
          'The first part is a multiple of $9$, so a number and its digit sum leave the **same remainder** on division by $9$, and also by $3$. $4752$ has digit sum $18$, so it is divisible by $9$.',
          'For $11$, use $10 = 11 - 1$: powers of ten are alternately $1$ more and $1$ less than a multiple of $11$. So the **alternating sum** of digits, from the units digit, decides divisibility by $11$. For $71\\,412$: $2 - 1 + 4 - 1 + 7 = 11$, so $11$ divides it.'
        ],
        tip: 'Every four-digit palindrome $\\overline{abba} = 1001a + 110b = 11(91a + 10b)$ is a multiple of $11$.'
      },
      {
        title: 'Last-digit tests and combining tests',
        body: [
          '$100$ is a multiple of $4$, so only the **last two digits** matter for divisibility by $4$ (and by $25$). $1000$ is a multiple of $8$, so only the **last three** matter for $8$ (and $125$).',
          'To test a composite divisor, split it into **coprime** parts and test each: $36 = 4 \\times 9$, $72 = 8 \\times 9$, $99 = 9 \\times 11$. The parts must be coprime: $12$ divides $24$ but $4 \\times 6 = 24$ does not divide $12$, even though $4$ and $6$ both do.'
        ]
      },
      {
        title: 'Counting numbers by their digits',
        body: [
          'Treat a number as a row of digit slots and fill them one at a time, multiplying the choices. Three-digit numbers with every digit odd: $5 \\times 5 \\times 5 = 125$.',
          'Fill the most restricted slot first. Four-digit numbers with all digits different: the first slot has $9$ choices (not $0$), then $9, 8, 7$, giving $4536$.',
          'When “at least one” appears, count the complement. Three-digit numbers with at least one $7$: $900 - 8 \\times 9 \\times 9 = 252$.'
        ]
      },
      {
        title: 'Last digits of powers repeat',
        body: [
          'The last digit of a product depends only on the last digits of the factors, so the last digits of $2, 2^2, 2^3, \\dots$ follow a pattern: $2, 4, 8, 6, 2, 4, 8, 6, \\dots$ Every digit repeats with a cycle of length $1$, $2$ or $4$.',
          'So the last digit of $2^{2026}$ depends on where $2026$ falls in the cycle. $2026 = 4 \\times 506 + 2$, the second place in the cycle: the last digit is $4$. (In the next topic this becomes arithmetic modulo $10$.)'
        ],
        formula: '2, 4, 8, 6 \\qquad 3, 9, 7, 1 \\qquad 7, 9, 3, 1 \\qquad 8, 4, 2, 6 \\qquad 4, 6 \\qquad 9, 1',
        tip: 'A remainder of $0$ on division by $4$ means the **last** place in the cycle, not the first: $2^{100}$ ends in $6$.'
      }
    ],
    keyFacts: [
      {label: 'Two-digit number with digits $a, b$', tex: '\\overline{ab} = 10a + b'},
      {label: 'Reversing', tex: '\\overline{ab} - \\overline{ba} = 9(a - b), \\quad \\overline{ab} + \\overline{ba} = 11(a + b)'},
      {label: '$3$ and $9$', tex: 'n \\equiv \\text{digit sum of } n \\pmod 9'},
      {label: '$11$', tex: '\\text{alternating digit sum} \\equiv 0 \\pmod{11}'},
      {label: '$4$ and $8$', tex: '\\text{last two digits (for 4)}, \\text{ last three digits (for 8)}'},
      {label: 'Last digits of powers', tex: '\\text{repeat with period } 1, 2 \\text{ or } 4'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Seven times the digit sum',
      level: 1,
      question: 'A two-digit number is $7$ times the sum of its digits. When its digits are reversed, the new number is $k$ times the sum of the digits. Find $k$.',
      steps: [
        {text: 'Name the digits so the number is algebra: tens digit $a$, units digit $b$.', tex: '10a + b = 7(a + b)'},
        {text: 'Collect terms. This shows how the digits are linked, without guessing.', tex: '3a = 6b \\;\\Rightarrow\\; a = 2b'},
        {text: 'Write the reversed number in terms of $b$ alone, and the digit sum too.', tex: '\\overline{ba} = 10b + a = 12b, \\qquad a + b = 3b'},
        {text: 'Divide. The answer does not depend on which of $21, 42, 63, 84$ it was.', tex: 'k = \\dfrac{12b}{3b} = 4'}
      ],
      answer: '$k = 4$'
    },
    {
      title: 'Divisible by 36',
      level: 2,
      question: 'The four-digit number $\\overline{5a6b}$ is divisible by $36$. Find every possibility.',
      steps: [
        {text: 'Split $36$ into coprime parts we can test: $36 = 4 \\times 9$ and $\\gcd(4, 9) = 1$.'},
        {text: 'For $4$ only the last two digits matter, because $100$ is a multiple of $4$. Which of $60, 61, \\dots, 69$ are multiples of $4$?', tex: '60, 64, 68 \\;\\Rightarrow\\; b \\in \\{0, 4, 8\\}'},
        {text: 'For $9$ the digit sum $5 + a + 6 + b = 11 + a + b$ must be a multiple of $9$. With digits, $a + b$ is $7$ or $16$.', tex: 'a + b \\in \\{7, 16\\}'},
        {text: 'Pair each $b$ with an $a$ from $0$ to $9$: $b = 0$ needs $a = 7$; $b = 4$ needs $a = 3$; $b = 8$ needs $a = 8$.', tex: '5760, \\quad 5364, \\quad 5868'}
      ],
      answer: '$5364$, $5760$ and $5868$'
    },
    {
      title: 'Palindromes divisible by 3',
      level: 2,
      question: 'How many four-digit palindromes are divisible by $3$?',
      steps: [
        {text: 'A four-digit palindrome reads $\\overline{abba}$ with $a$ from $1$ to $9$ and $b$ from $0$ to $9$: $90$ of them.'},
        {text: 'Divisibility by $3$ depends only on the digit sum.', tex: 'a + b + b + a = 2(a + b)'},
        {text: '$3$ divides $2(a + b)$ exactly when it divides $a + b$, since $\\gcd(2, 3) = 1$. So sort the digits by remainder: $b$ has $4$ values $\\{0, 3, 6, 9\\}$ with remainder $0$, and $3$ values with remainder $1$ or $2$.'},
        {text: 'For each $a$ count the matching $b$: $a \\in \\{3, 6, 9\\}$ needs $b \\in \\{0, 3, 6, 9\\}$; $a \\in \\{1, 4, 7\\}$ needs $b \\in \\{2, 5, 8\\}$; $a \\in \\{2, 5, 8\\}$ needs $b \\in \\{1, 4, 7\\}$.', tex: '3 \\cdot 4 + 3 \\cdot 3 + 3 \\cdot 3 = 30'}
      ],
      answer: '$30$'
    },
    {
      title: 'Last digit of a big sum',
      level: 3,
      question: 'What is the last digit of $7^{2026} + 3^{2026}$?',
      steps: [
        {text: 'Only last digits affect the last digit of a product, so list the pattern for each base.', tex: '7: \\; 7, 9, 3, 1, \\dots \\qquad 3: \\; 3, 9, 7, 1, \\dots'},
        {text: 'Both cycles have length $4$, so find where $2026$ falls: divide by $4$.', tex: '2026 = 4 \\times 506 + 2'},
        {text: 'A remainder of $2$ means the second entry of each cycle.', tex: '7^{2026} \\to 9, \\qquad 3^{2026} \\to 9'},
        {text: 'Add the last digits and keep the last digit of the result.', tex: '9 + 9 = 18 \\;\\Rightarrow\\; 8'}
      ],
      answer: '$8$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Writing the two-digit number with digits $a$ and $b$ as $ab$, so “the number is $3$ times the product of its digits” becomes $ab = 3ab$.',
      right: 'The number is $10a + b$, so the equation is $10a + b = 3ab$ (solutions $15$ and $24$).',
      why: 'In algebra $ab$ means $a \\times b$. Place value multiplies the tens digit by $10$.'
    },
    {
      wrong: '“$4$ divides it and $6$ divides it, so $24$ divides it.”',
      right: 'Combine only coprime tests: $3$ and $8$ for $24$. $12$ is divisible by $4$ and by $6$ but not by $24$.',
      why: '$4$ and $6$ share the factor $2$, so passing both tests only guarantees $\\operatorname{lcm}(4, 6) = 12$.'
    },
    {
      wrong: 'Using the digit sum to test for $4$: $1234$ has digit sum $10$, “not a multiple of $4$, so …”.',
      right: 'For $4$ test the last two digits: $34$ is not a multiple of $4$, so $1234$ is not.',
      why: 'The digit sum works for $3$ and $9$ because $10 = 9 + 1$. Nothing similar is true for $4$; it is $100$ being a multiple of $4$ that gives the last-two-digits test.'
    },
    {
      wrong: 'Last digit of $3^{100}$: $100 \\div 4$ leaves remainder $0$, so take the “zeroth” term and answer $1$ by luck, or $3$ by mistake.',
      right: 'Remainder $0$ means the fourth (last) term of $3, 9, 7, 1$: the last digit is $1$.',
      why: '$3^4, 3^8, \\dots, 3^{100}$ are the exponents that are multiples of $4$, and each of them ends in $1$.'
    },
    {
      wrong: 'Counting three-digit numbers with all digits different as $10 \\times 9 \\times 8 = 720$.',
      right: 'The first digit cannot be $0$: $9 \\times 9 \\times 8 = 648$.',
      why: '$10 \\times 9 \\times 8$ includes strings like $012$, which are not three-digit numbers.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A two-digit number with no zero digit is added to the number made by reversing its digits. The total is $121$. How many such two-digit numbers are there?',
      answer: {type: 'number', value: 8},
      hint: 'Write $\\overline{ab} + \\overline{ba}$ as an expression in $a$ and $b$.',
      solution: ['$(10a + b) + (10b + a) = 11(a + b) = 121$, so $a + b = 11$.', 'With digits from $1$ to $9$: $a = 2, 3, \\dots, 9$ and $b = 11 - a$.', 'That gives $8$ numbers: $29, 38, 47, 56, 65, 74, 83, 92$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The four-digit number $3\\square57$ is divisible by $9$. Which digit is in the box?',
      answer: {type: 'number', value: 3},
      hint: 'A number is divisible by $9$ exactly when its digit sum is.',
      solution: ['The digit sum is $3 + d + 5 + 7 = 15 + d$.', 'The only multiple of $9$ between $15$ and $24$ is $18$, so $d = 3$.', 'Check: $3357 = 9 \\times 373$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'What is the last digit of $3^{2025}$?',
      answer: {type: 'number', value: 3},
      hint: 'Write out the last digits of $3, 3^2, 3^3, 3^4, 3^5$ and look for the cycle.',
      solution: ['The last digits of the powers of $3$ cycle $3, 9, 7, 1$.', '$2025 = 4 \\times 506 + 1$, so $3^{2025}$ is in the first place of the cycle.', 'Its last digit is $3$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'How many three-digit numbers have every digit odd?',
      answer: {type: 'number', value: 125},
      hint: 'Each of the three digit slots can be filled independently from the odd digits.',
      solution: ['Each digit is one of $1, 3, 5, 7, 9$: $5$ choices.', 'None of these is $0$, so the first digit is fine too.', '$5 \\times 5 \\times 5 = 125$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'What is the remainder when the ten-digit number $1234512345$ is divided by $9$?',
      answer: {type: 'number', value: 3},
      hint: 'A number and its digit sum leave the same remainder on division by $9$.',
      solution: ['The digit sum is $2 \\times (1 + 2 + 3 + 4 + 5) = 30$.', '$30 = 3 \\times 9 + 3$.', 'So the remainder is $3$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A two-digit number is equal to $3$ times the product of its digits. Find the sum of all such two-digit numbers.',
      answer: {type: 'number', value: 39},
      hint: 'Solve $10a + b = 3ab$. Make $b$ the subject and try each $a$.',
      solution: ['$10a + b = 3ab$ gives $b(3a - 1) = 10a$, so $b = \\dfrac{10a}{3a - 1}$.', '$a = 1$: $b = 5$, giving $15 = 3 \\times 5$. $a = 2$: $b = 4$, giving $24 = 3 \\times 8$. For $a \\ge 3$, $b$ is not a whole number from $0$ to $9$ ($a = 3$ gives $\\tfrac{30}{8}$, and $b < 4$ from then on).', 'The sum is $15 + 24 = 39$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The five-digit number $\\overline{7a24b}$ is divisible by $72$. What is the largest possible value of $\\overline{7a24b}$?',
      answer: {type: 'number', value: 76248},
      hint: '$72 = 8 \\times 9$ with $8$ and $9$ coprime. Use the last three digits for $8$ and the digit sum for $9$.',
      solution: ['For $8$: the last three digits $\\overline{24b}$ must be a multiple of $8$, so $b = 0$ ($240$) or $b = 8$ ($248$).', 'For $9$: $7 + a + 2 + 4 + b = 13 + a + b$ must be a multiple of $9$. $b = 0$ gives $a = 5$; $b = 8$ gives $a + 8 = 14$, so $a = 6$.', 'The numbers are $75\\,240$ and $76\\,248$; the larger is $76\\,248 = 72 \\times 1059$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A palindrome reads the same forwards and backwards. How many five-digit palindromes are divisible by $5$?',
      answer: {type: 'number', value: 100},
      hint: 'The last digit of a palindrome is its first digit. What must the last digit of a multiple of $5$ be?',
      solution: ['A five-digit palindrome is $\\overline{abcba}$, with last digit equal to the first digit $a$.', 'A multiple of $5$ ends in $0$ or $5$, and $a \\ne 0$, so $a = 5$.', '$b$ and $c$ are free: $10 \\times 10 = 100$ palindromes.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'What is the sum of the digits of $10^{20} - 20$?',
      answer: {type: 'number', value: 170},
      hint: 'Work out $10^4 - 20$ and $10^5 - 20$ to see the pattern.',
      solution: ['$10^4 - 20 = 9980$ and $10^5 - 20 = 99\\,980$: a row of $9$s, then $8$, then $0$.', '$10^{20}$ has $21$ digits, so $10^{20} - 20$ has $20$ digits: eighteen $9$s, then $8$, then $0$.', 'Digit sum $= 18 \\times 9 + 8 = 170$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'What is the last digit of $2^{2026} + 3^{2026} + 4^{2026}$?',
      answer: {type: 'number', value: 9},
      hint: 'Find the cycle of last digits for each base, and where $2026$ falls in it.',
      solution: ['$2026 = 4 \\times 506 + 2$, so take the second entry of each length-$4$ cycle.', '$2$: $2, 4, 8, 6$ gives $4$. $3$: $3, 9, 7, 1$ gives $9$. $4$: $4, 6$ (length $2$, and $2026$ is even) gives $6$.', '$4 + 9 + 6 = 19$, so the last digit is $9$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The same digit $d$ goes in both boxes of $7\\square 4 \\square 2$, and the five-digit number is divisible by $11$. Find $d$.',
      answer: {type: 'number', value: 1},
      hint: 'Use the alternating digit sum.',
      solution: ['Alternating sum from the units: $2 - d + 4 - d + 7 = 13 - 2d$.', 'This must be a multiple of $11$. For a digit $d$, $13 - 2d$ is between $-5$ and $13$, so it must be $11$: $d = 1$.', 'Check: $71\\,412 = 11 \\times 6492$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'How many three-digit numbers $\\overline{abc}$ with $c \\neq 0$ satisfy $\\overline{abc} - \\overline{cba} = 594$?',
      answer: {type: 'number', value: 30},
      hint: 'Expand both numbers by place value. The middle digit cancels.',
      solution: ['$(100a + 10b + c) - (100c + 10b + a) = 99(a - c) = 594$, so $a - c = 6$.', 'With $1 \\le c$ and $a \\le 9$: $(a, c) = (7, 1), (8, 2), (9, 3)$.', '$b$ is any of $10$ digits, so there are $3 \\times 10 = 30$ numbers.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'How many positive integers less than $1000$ have digit sum $10$?',
      answer: {type: 'number', value: 63},
      hint: 'Write each number with three digits, using leading zeros ($037$ for $37$). Count solutions of $x + y + z = 10$ with each digit at most $9$.',
      solution: ['Write each number as $\\overline{xyz}$ with leading zeros allowed; then $x + y + z = 10$ with $0 \\le x, y, z \\le 9$.', 'Without the upper limit, stars and bars gives $\\binom{12}{2} = 66$ solutions.', 'Remove the $3$ solutions where one digit is $10$ (such as $10 + 0 + 0$): $66 - 3 = 63$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'What is the smallest positive multiple of $36$ whose digits are all $0$s and $4$s?',
      answer: {type: 'number', value: 444444444},
      hint: 'Use $36 = 4 \\times 9$. What does the test for $9$ say about the number of $4$s?',
      solution: ['For $9$: the digit sum is $4 \\times (\\text{number of } 4\\text{s})$, a multiple of $9$ only when there are at least nine $4$s.', 'With nine $4$s and no $0$s, $444\\,444\\,444$ is the smallest such number, since fewer digits is impossible and any $0$ would add a digit.', 'For $4$: it ends in $44 = 4 \\times 11$, so it is divisible by $4$ as well, hence by $36$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'What is the last digit of $1^1 + 2^2 + 3^3 + \\dots + 10^{10}$?',
      answer: {type: 'number', value: 7},
      hint: 'Find the last digit of each term separately using the cycles.',
      solution: ['Last digits: $1^1 \\to 1$, $2^2 \\to 4$, $3^3 \\to 7$, $4^4 \\to 6$, $5^5 \\to 5$, $6^6 \\to 6$.', '$7^7 \\to 3$ (third place of $7, 9, 3, 1$), $8^8 \\to 6$ (fourth place of $8, 4, 2, 6$), $9^9 \\to 9$ (odd power), $10^{10} \\to 0$.', '$1 + 4 + 7 + 6 + 5 + 6 + 3 + 6 + 9 + 0 = 47$, so the last digit is $7$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'How many four-digit numbers have digits that strictly increase from left to right, such as $1359$?',
      answer: {type: 'number', value: 126},
      hint: 'Once you choose which four digits appear, the order is forced.',
      solution: ['A strictly increasing number is fixed by its set of four digits.', '$0$ cannot appear: it would have to come first. So choose $4$ of the digits $1$ to $9$.', '$\\binom{9}{4} = 126$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Missing digit for divisibility by 9 or 3
      id: 'g-missing-digit-9', level: 1,
      make(r) {
        const m = r.pick([9, 9, 3]);
        const len = r.int(4, 6);
        const ds = [r.int(1, 9), ...Array.from({length: len - 1}, () => r.int(0, 9))];
        const k = r.int(1, len - 1);
        const rest = ds.reduce((s, d, i) => s + (i === k ? 0 : d), 0);
        const ans = [];
        for (let d = 0; d <= 9; d++) if ((rest + d) % m === 0) ans.push(d);
        const one = ans.length === 1;
        return {calc: false,
          prompt: `The number $${boxed(ds, k)}$ is divisible by $${m}$. Which digit${one ? '' : 's'} could go in the box?${one ? '' : ' Give every possibility.'}`,
          answer: {type: 'set', values: ans, var: null},
          hint: `A number is divisible by $${m}$ exactly when its digit sum is.`,
          solution: [`The other digits add up to $${rest}$, so the digit sum is $${rest} + d$.`,
            `We need $${rest} + d$ to be a multiple of $${m}$ with $0 \\le d \\le 9$.`,
            `So $d = ${ans.join('$ or $d = ')}$.`]};
      }
    },
    {
      // Last digit of b^n from the cycle
      id: 'g-last-digit', level: 1,
      make(r) {
        const b = r.pick([2, 3, 4, 7, 8, 9, 12, 13, 17, 18, 19, 22, 23, 27, 33, 37]);
        const n = r.int(20, 3000);
        const cyc = cycle(b), L = cyc.length, p = pos(n, L), ans = lastDigit(b, n);
        return {calc: false,
          prompt: r.chance(0.5) ? `What is the last digit of $${b}^{${n}}$?` : `What is the units digit of $${b}^{${n}}$ when it is written out in full?`,
          answer: {type: 'number', value: ans},
          hint: 'Only the last digit of the base matters. List the last digits of the first few powers until they repeat.',
          solution: [`The last digits of the powers of $${b}$ cycle: $${cyc.join(', ')}$ (length $${L}$).`,
            `$${n} = ${L} \\times ${Math.floor(n / L)} + ${n % L}$${n % L === 0 ? ': a remainder of $0$ means a whole number of laps, so it is the last place of the cycle' : `, so it is place $${p}$ of the cycle`}.`,
            `The last digit is $${ans}$.`]};
      }
    },
    {
      // Missing digit for divisibility by 11
      id: 'g-div11', level: 2,
      make(r) {
        let ds, k, d;
        do {
          const len = r.int(5, 7);
          ds = [r.int(1, 9), ...Array.from({length: len - 1}, () => r.int(0, 9))];
          k = r.int(1, len - 1);
          const alt = ds.reduce((s, x, i) => s + (i === k ? 0 : x) * ((len - 1 - i) % 2 ? -1 : 1), 0);
          const sk = (len - 1 - k) % 2 ? -1 : 1;
          d = [...Array(10).keys()].find(x => ((alt + sk * x) % 11 + 11) % 11 === 0);
        } while (d === undefined);
        const full = Number(ds.map((x, i) => (i === k ? d : x)).join(''));
        const terms = [...digits(full)].reverse().map((x, i) => (i % 2 ? `- ${x}` : `+ ${x}`)).join(' ').replace(/^\+ /, '');
        return {calc: false,
          prompt: `The number $${boxed(ds, k)}$ is a multiple of $11$. Which digit is in the box?`,
          answer: {type: 'number', value: d},
          hint: 'Take the alternating sum of the digits, starting from the units digit. It must be a multiple of $11$.',
          solution: [`With $d = ${d}$ the alternating sum from the units digit is $${terms} = ${digits(full).reverse().reduce((s, x, i) => s + (i % 2 ? -x : x), 0)}$, a multiple of $11$.`,
            'Changing the boxed digit by any amount from $1$ to $9$ changes the alternating sum by less than $11$, so no other digit works.',
            `So the digit is $${d}$, and $${full} = 11 \\times ${full / 11}$.`]};
      }
    },
    {
      // Reversal sums and differences
      id: 'g-reversal', level: 2,
      make(r) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const s = r.int(3, 17), S = 11 * s;
          let c = 0; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (a + b === s) c++;
          return {calc: false, prompt: `A two-digit number with no zero digit is added to its reversal, and the total is $${S}$. How many such two-digit numbers are there?`,
            answer: {type: 'number', value: c}, hint: 'Write $\\overline{ab} + \\overline{ba}$ in terms of $a$ and $b$.',
            solution: [`$(10a + b) + (10b + a) = 11(a + b) = ${S}$, so $a + b = ${s}$.`, `Count pairs of digits from $1$ to $9$ adding to $${s}$: there are $${c}$.`]};
        }
        if (kind === 1) {
          const t = r.int(1, 8), D = 9 * t;
          let c = 0; for (let a = 1; a <= 9; a++) for (let b = 1; b <= 9; b++) if (a - b === t) c++;
          return {calc: false, prompt: `When the digits of a two-digit number (no zero digit) are reversed, the number decreases by $${D}$. How many such two-digit numbers are there?`,
            answer: {type: 'number', value: c}, hint: 'Write $\\overline{ab} - \\overline{ba}$ in terms of $a$ and $b$.',
            solution: [`$(10a + b) - (10b + a) = 9(a - b) = ${D}$, so $a - b = ${t}$.`, `$b$ runs from $1$ to $${9 - t}$, giving $${c}$ numbers.`]};
        }
        const t = r.int(1, 8), D = 99 * t;
        let c = 0; for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) for (let e = 1; e <= 9; e++) if (a - e === t) c++;
        return {calc: false, prompt: `How many three-digit numbers $\\overline{abc}$ with $c \\neq 0$ satisfy $\\overline{abc} - \\overline{cba} = ${D}$?`,
          answer: {type: 'number', value: c}, hint: 'Expand by place value; the tens digits cancel.',
          solution: [`$99(a - c) = ${D}$, so $a - c = ${t}$.`, `$c$ runs from $1$ to $${9 - t}$: $${9 - t}$ choices, and $b$ is free: $10$ choices.`, `$${9 - t} \\times 10 = ${c}$.`]};
      }
    },
    {
      // Counting numbers with a digit condition (computed by brute force)
      id: 'g-digit-count', level: 2,
      make(r) {
        const len = r.pick([3, 4]);
        const lo = 10 ** (len - 1), hi = 10 ** len;
        const conds = [
          {text: 'have every digit even', test: ds => ds.every(d => d % 2 === 0), how: `The first digit is $2, 4, 6$ or $8$ ($4$ choices); every other digit has $5$ choices.`},
          {text: 'have no digit equal to $7$', test: ds => !ds.includes(7), how: 'The first digit avoids $0$ and $7$ ($8$ choices); every other digit avoids $7$ ($9$ choices).'},
          {text: 'have all their digits different', test: ds => new Set(ds).size === ds.length, how: 'The first digit avoids $0$ ($9$ choices); then $9, 8, \\dots$ choices for the rest, as each digit avoids those already used.'},
          {text: 'contain at least one digit $5$', test: ds => ds.includes(5), how: 'Count the complement: numbers with no $5$ have $8$ choices for the first digit and $9$ for each other digit. Subtract from the total.'},
          {text: 'have every digit odd and all digits different', test: ds => ds.every(d => d % 2) && new Set(ds).size === ds.length, how: 'Choose from the odd digits $1, 3, 5, 7, 9$ without repeats: $5, 4, 3, \\dots$ choices.'},
          {text: 'have digits that are all at least $6$', test: ds => ds.every(d => d >= 6), how: 'Every digit is one of $6, 7, 8, 9$: $4$ choices each.'}
        ];
        const C = r.pick(conds);
        let c = 0; for (let n = lo; n < hi; n++) if (C.test(digits(n))) c++;
        return {calc: false, prompt: `How many ${len === 3 ? 'three' : 'four'}-digit numbers ${C.text}?`,
          answer: {type: 'number', value: c},
          hint: 'Fill the digit slots one at a time, starting with the most restricted one. The first digit is never $0$.',
          solution: [C.how, `There are $${c}$ such numbers.`]};
      }
    },
    {
      // 10a + b = k(a + b)
      id: 'g-digit-multiple', level: 2,
      make(r) {
        let k, c, sols;
        do {
          k = r.int(2, 9); c = r.chance(0.4) ? 0 : r.int(1, 12);
          sols = [];
          for (let a = 1; a <= 9; a++) for (let b = 0; b <= 9; b++) if (10 * a + b === k * (a + b) + c) sols.push(10 * a + b);
        } while (!sols.length);
        const askSum = r.chance(0.5) && sols.length > 1;
        const g = gcd(gcd(10 - k, k - 1), c), p = (10 - k) / g, q = (k - 1) / g;
        const cond = c ? `$${c}$ more than $${k}$ times the sum of their digits` : `equal to $${k}$ times the sum of their digits`;
        const rhs = (qq, cc) => `${qq === 1 ? '' : qq}b${cc ? ` + ${cc}` : ''}`;
        return {calc: false,
          prompt: askSum ? `Find the sum of all two-digit numbers that are ${cond}.` : `How many two-digit numbers are ${cond}?`,
          answer: {type: 'number', value: askSum ? sols.reduce((x, y) => x + y, 0) : sols.length},
          hint: 'Write the number as $10a + b$ and the condition as an equation; collect the $a$ terms and the $b$ terms.',
          solution: [`$10a + b = ${k}(a + b)${c ? ` + ${c}` : ''}$ gives $${10 - k === 1 ? '' : 10 - k}a = ${rhs(k - 1, c)}$${g === 1 ? '' : `, so $${p === 1 ? '' : p}a = ${rhs(q, c / g)}$`}.`,
            sols.length === 1 ? `With $1 \\le a \\le 9$ and $0 \\le b \\le 9$ the only solution is $${sols[0]}$.` : `With $1 \\le a \\le 9$ and $0 \\le b \\le 9$ the solutions are $${sols.join(', ')}$.`,
            askSum ? `Their sum is $${sols.reduce((x, y) => x + y, 0)}$.` : `There ${sols.length === 1 ? 'is $1$ such number' : `are $${sols.length}$ such numbers`}.`]};
      }
    },
    {
      // Last digit of a sum or product of two powers
      id: 'g-last-digit-sum', level: 3,
      make(r) {
        const [a, b] = r.pickN([2, 3, 4, 7, 8, 9], 2);
        const m = r.int(50, 2500), n = r.int(50, 2500), op = r.pick(['+', '\\times', '-']);
        const A = lastDigit(a, m), B = lastDigit(b, n);
        const big = op === '-' ? (BigInt(a) ** BigInt(m) > BigInt(b) ** BigInt(n)) : true;
        const [x, y, X, Y, mx, ny] = big ? [a, b, A, B, m, n] : [b, a, B, A, n, m];
        const ans = op === '+' ? (X + Y) % 10 : op === '\\times' ? (X * Y) % 10 : ((X - Y) % 10 + 10) % 10;
        return {calc: false,
          prompt: `What is the last digit of $${x}^{${mx}} ${op} ${y}^{${ny}}$?`,
          answer: {type: 'number', value: ans},
          hint: 'Work out the last digit of each power from its cycle, then combine the last digits.',
          solution: [`$${x}$: cycle $${cycle(x).join(', ')}$, and $${mx}$ is in place $${pos(mx, cycle(x).length)}$, so $${x}^{${mx}}$ ends in $${X}$.`,
            `$${y}$: cycle $${cycle(y).join(', ')}$, and $${ny}$ is in place $${pos(ny, cycle(y).length)}$, so $${y}^{${ny}}$ ends in $${Y}$.`,
            op === '-' ? `The first power is the larger, so the difference ends in the last digit of $${X} - ${Y}${X < Y ? ' + 10' : ''} = ${ans}$.` : `$${X} ${op} ${Y} = ${op === '+' ? X + Y : X * Y}$, so the last digit is $${ans}$.`]};
      }
    },
    {
      // Palindromes with a divisibility condition (brute force)
      id: 'g-palindromes', level: 3,
      make(r) {
        const len = r.pick([3, 4, 5]), m = r.pick(len === 4 ? [3, 4, 5, 6, 9, 12] : [3, 4, 5, 6, 9, 11, 12]);
        let c = 0, total = 0;
        const perA = Array(10).fill(0);
        for (let n = 10 ** (len - 1); n < 10 ** len; n++) if (isPal(n)) { total++; if (n % m === 0) { c++; perA[Math.floor(n / 10 ** (len - 1))]++; } }
        const byA = perA.slice(1).map((k, i) => `${k}`).join(', ');
        const word = {3: 'three', 4: 'four', 5: 'five'}[len];
        const shape = {3: '\\overline{aba}', 4: '\\overline{abba}', 5: '\\overline{abcba}'}[len];
        const why = {3: `The digit sum decides it: test $${{3: '2a + b', 4: '2a + 2b', 5: '2a + 2b + c'}[len]}$.`, 9: 'The digit sum decides it: test the digit sum.',
          4: 'Only the last two digits matter: $\\overline{ba}$ must be a multiple of $4$, so $a$ is even.', 5: 'The last digit is $a$, which cannot be $0$, so $a = 5$.',
          6: 'It must be even (so $a$ is even) and have digit sum a multiple of $3$.', 11: 'Use the alternating digit sum.', 12: 'Test $4$ on the last two digits and $3$ on the digit sum.'}[m];
        return {calc: false,
          prompt: `A palindrome reads the same forwards and backwards. How many ${word}-digit palindromes are divisible by $${m}$?`,
          answer: {type: 'number', value: c},
          hint: `Write the palindrome as $${shape}$ with $a \\neq 0$, and turn the test for $${m}$ into a condition on the digits.`,
          solution: [`There are $${total}$ ${word}-digit palindromes $${shape}$, with $a$ from $1$ to $9$.`, why,
            `Go through $a = 1, 2, \\dots, 9$ in turn: the numbers of ways to choose the other digits are $${byA}$.`, `Altogether $${c}$ palindromes.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Digits are algebra',
        layout: 'board',
        beats: [
          {say: 'Seventy two is not seven times two. It is seven tens and two ones. With letters, the number with digits a and b is ten a plus b.',
            do: [{title: 'Place value as algebra'}, {math: '72 = 7 \\times 10 + 2', id: 'a'}, {math: '\\overline{ab} = 10a + b', id: 'b'}, {box: 'b'}]},
          {say: 'Now reversing a number is algebra. Ten a plus b, minus ten b plus a, is nine a minus nine b. So the difference is always a multiple of nine.',
            do: [{math: '\\overline{ab} - \\overline{ba} = 9(a - b)', id: 'c'}, {math: '72 - 27 = 45 = 9 \\times 5', id: 'd'}]},
          {say: 'A contest puzzle. A two-digit number is seven times the sum of its digits. Turn the words into an equation.',
            do: [{clear: 'board'}, {math: '10a + b = 7(a + b)', id: 'e'}]},
          {say: 'Collect terms: three a equals six b, so a is twice b. The numbers are 21, 42, 63 and 84.',
            do: [{math: '3a = 6b \\;\\Rightarrow\\; a = 2b', id: 'f'}, {math: '21, \\; 42, \\; 63, \\; 84', id: 'g'}]},
          {say: 'Your turn. Reverse any of them. How many times the digit sum is the reversed number?',
            do: [{try: 'Reverse the digits. How many times the digit sum is the new number?', seconds: 7}]},
          {say: 'The reversed number is ten b plus a, which is twelve b. The digit sum is three b. So it is always four times.',
            do: [{answer: '$10b + a = 12b = 4 \\times 3b$: four times'}]}
        ]
      },
      {
        chapter: 'Why digit sums work',
        layout: 'board',
        beats: [
          {say: 'Why does the digit sum test for nine work? Because every power of ten is one more than a string of nines.',
            do: [{title: 'Tests for 3 and 9'}, {math: '10 = 9 + 1, \\quad 100 = 99 + 1, \\quad 1000 = 999 + 1', id: 'a'}]},
          {say: 'So 4752 is four lots of 999, seven lots of 99, five lots of 9, plus the digit sum. The first part is a multiple of nine.',
            do: [{math: '4752 = (4 \\cdot 999 + 7 \\cdot 99 + 5 \\cdot 9) + (4 + 7 + 5 + 2)', id: 'b'}]},
          {say: 'That means a number and its digit sum leave the same remainder when you divide by nine, or by three. Here the digit sum is 18, so 4752 is a multiple of nine.',
            do: [{math: '4 + 7 + 5 + 2 = 18 \\;\\Rightarrow\\; 9 \\mid 4752', id: 'c'}, {box: 'c'}]},
          {say: 'For four and eight, use the end of the number instead. A hundred is a multiple of four, so only the last two digits matter. A thousand is a multiple of eight, so for eight look at the last three.',
            do: [{clear: 'board'}, {list: ['$4$: last two digits', '$8$: last three digits', '$3$, $9$: digit sum']}]}
        ]
      },
      {
        chapter: 'Elevens and palindromes',
        layout: 'board',
        beats: [
          {say: 'For eleven, ten is one less than eleven. So powers of ten are alternately one less and one more than multiples of eleven.',
            do: [{title: 'The test for 11'}, {math: '10 = 11 - 1, \\quad 100 = 99 + 1, \\quad 1000 = 1001 - 1', id: 'a'}]},
          {say: 'So take the digits with alternating signs, starting from the units. For 71412 that is two minus one plus four minus one plus seven, which is eleven. So eleven divides it.',
            do: [{math: '71\\,412: \\; 2 - 1 + 4 - 1 + 7 = 11', id: 'b'}, {box: 'b'}]},
          {say: 'A neat consequence. Every four-digit palindrome, like 3553, is a multiple of eleven, because a b b a is 1001 a plus 110 b.',
            do: [{math: '\\overline{abba} = 1001a + 110b = 11(91a + 10b)', id: 'c'}]},
          {say: 'To test a big divisor, split it into coprime parts. Thirty six is four times nine. Seventy two is eight times nine. Ninety nine is nine times eleven.',
            do: [{clear: 'board'}, {math: '36 = 4 \\times 9, \\quad 72 = 8 \\times 9, \\quad 99 = 9 \\times 11', id: 'd'}, {text: 'The parts must be coprime.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Counting with digit slots',
        layout: 'split',
        figure: {view: [0, 7.6, 0, 4.6], equal: true},
        beats: [
          {say: 'How many three-digit numbers have all their digits different? Draw three slots and fill them one at a time.',
            do: [{title: 'Digit slots'}, {draw: [...slot(0.6, '$?$', 's1'), ...slot(3, '$?$', 's2'), ...slot(5.4, '$?$', 's3')]}]},
          {say: 'Start with the most restricted slot. The first digit cannot be zero, so it has nine choices.',
            do: [{draw: slot(0.6, '$9$', 's1b', 'yellow')}, {text: 'First digit: $1$ to $9$'}]},
          {say: 'The second digit can be zero, but not the digit already used. Nine choices again. The third avoids both: eight choices.',
            do: [{draw: [...slot(3, '$9$', 's2b', 'yellow'), ...slot(5.4, '$8$', 's3b', 'yellow')]}, {math: '9 \\times 9 \\times 8 = 648', id: 'a'}, {box: 'a'}]},
          {say: 'For at least one of something, count the opposite. Three-digit numbers with at least one seven: 900 in total, minus those with no seven.',
            do: [{clear: 'board'}, {math: '900 - 8 \\times 9 \\times 9 = 252', id: 'b'}]}
        ]
      },
      {
        chapter: 'Last digits repeat',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -3.2, 3.2], equal: true},
        beats: [
          {say: 'The last digit of a product only depends on the last digits you multiply. So the last digits of the powers of two must settle into a pattern.',
            do: [{title: 'Cycles of last digits'}, {math: '2, \\; 4, \\; 8, \\; 16, \\; 32, \\; 64, \\; 128, \\; \\ldots', id: 'a'}]},
          {say: 'Two, four, eight, six, then two again. A cycle of length four. Picture it as a loop.',
            do: [{draw: [{circle: [[0, 0], 2], color: 'muted', id: 'loop'}, ...CYCLE_ITEMS]}, {math: '2 \\to 4 \\to 8 \\to 6 \\to 2', id: 'b'}]},
          {say: 'To find the last digit of two to the power 2026, divide 2026 by four. The remainder is two, so go two steps round the loop. The last digit is four.',
            do: [{math: '2026 = 4 \\times 506 + 2', id: 'c'}, {highlight: 'c4'}, {math: '2^{2026} \\text{ ends in } 4', id: 'd'}, {box: 'd'}]},
          {say: 'Careful with a remainder of zero. That means a full lap, which lands on the last place of the loop. So two to the power 100 ends in six.',
            do: [{highlight: 'c6'}, {text: 'Remainder $0$: the **last** place. $2^{100}$ ends in $6$.', tone: 'accent'}]},
          {say: 'Your turn. What is the last digit of eight to the power 2026?',
            do: [{clear: 'board'}, {try: 'Last digit of $8^{2026}$?', seconds: 7}]},
          {say: 'Eight cycles eight, four, two, six. The remainder is two, so the second place: four.',
            do: [{answer: '$8, 4, 2, 6$: place $2$, so the last digit is $4$'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, the two-digit number with digits a and b is ten a plus b. Writing a b means a times b.',
            do: [{title: 'Watch out'}, {math: '\\overline{ab} \\neq ab', id: 'a'}]},
          {say: 'Second, only combine coprime tests. Twelve passes the tests for four and for six, but it is not a multiple of 24.',
            do: [{math: '4 \\mid 12, \\; 6 \\mid 12, \\; \\text{but } 24 \\nmid 12', id: 'b'}]},
          {say: 'Third, the first digit of a number is never zero. Count it separately from the others.',
            do: [{text: 'Leading digit: $1$ to $9$ only.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Write numbers with place value, ten a plus b, and solve the equation. Reversals give multiples of nine and eleven.',
            do: [{title: 'Recap'}, {list: ['$\\overline{ab} = 10a + b$', 'Reverse: $9(a - b)$ and $11(a + b)$']}]},
          {say: 'Digit sums test three and nine. Alternating sums test eleven. The last two or three digits test four and eight. Split big divisors into coprime parts.',
            do: [{list: ['$3, 9$: digit sum; $11$: alternating sum', '$4, 8$: last two or three digits', 'Combine coprime tests only']}]},
          {say: 'And last digits of powers go round in cycles of length one, two or four. Now try the practice questions.',
            do: [{text: 'Last digits of powers repeat. Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
