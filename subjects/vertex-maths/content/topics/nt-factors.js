// Primes, factors and divisibility (Vertex foundation): prime factorisation, HCF and LCM from exponents,
// HCF × LCM = ab, the number and sum of divisors from the exponents, perfect squares and cubes, and the
// trailing zeros of n! (Legendre's formula). Contest style, no calculator.
import {gcd, lcm, factors, primeFactors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** [[p, e], …] for n > 1, primes ascending. */
const fact = n => {
  const m = new Map();
  for (const p of primeFactors(n)) m.set(p, (m.get(p) || 0) + 1);
  return [...m];
};
/** TeX prime factorisation: 360 → 2^{3} \times 3^{2} \times 5. */
const ftex = n => fact(n).map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\times ');
/** Number of divisors from the exponents. */
const tau = n => fact(n).reduce((m, [, e]) => m * (e + 1), 1);
/** "(3+1)(2+1)" style product for the divisor count. */
const tauTex = n => fact(n).map(([, e]) => `(${e} + 1)`).join('');
/** Exponent of p in n!. */
const legendre = (n, p) => { let c = 0; for (let q = p; q <= n; q *= p) c += Math.floor(n / q); return c; };
/** The terms ⌊n/p⌋ + ⌊n/p²⌋ + … as TeX and their values. */
const legendreTex = (n, p) => {
  const parts = [], vals = [];
  for (let q = p; q <= n; q *= p) { parts.push(`\\left\\lfloor \\tfrac{${n}}{${q}} \\right\\rfloor`); vals.push(Math.floor(n / q)); }
  return `${parts.join(' + ')} = ${vals.join(' + ')} = ${vals.reduce((a, b) => a + b, 0)}`;
};
/** A number built from the primes 2, 3, 5, 7 with random small exponents. */
function build(r, maxE = [3, 2, 1, 1]) {
  let n = 1;
  [2, 3, 5, 7].forEach((p, i) => { n *= p ** r.int(0, maxE[i]); });
  return n;
}
const r2 = x => Math.round(x * 100) / 100;

// Factor-tree pieces for the video.
const node = (v, at, color = 'white') => ({label: at, text: `$${v}$`, color});
function twig(a, b, gap = 0.45) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  return {seg: [[r2(a[0] + ux * gap), r2(a[1] + uy * gap)], [r2(b[0] - ux * gap), r2(b[1] - uy * gap)]], color: 'muted'};
}
const T = {top: [5, 7.2], a: [3, 5.4], b: [7.4, 5.4], aa: [1.9, 3.6], ab: [4.1, 3.6], ba: [6.6, 3.6], bb: [8.2, 3.6],
  aaa: [1.3, 1.8], aab: [2.5, 1.8], aba: [3.5, 1.8], abb: [4.7, 1.8]};

// Divisor grid of 72 = 2³ × 3²: column i is 2^i, row j is 3^j.
const gridCell = (i, j) => [r2(2 + 1.7 * i), r2(1.2 + 1.5 * j)];
const DIVISOR_GRID = [];
for (let j = 0; j <= 2; j++) for (let i = 0; i <= 3; i++) DIVISOR_GRID.push({label: gridCell(i, j), text: `$${2 ** i * 3 ** j}$`, color: i + j === 0 ? 'muted' : 'white', id: `d${i}${j}`});

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-factors',
  title: 'Primes, factors & divisibility',
  unit: 'number',
  tier: 'foundation',
  requires: [],
  contests: ['UKMT Junior', 'AMC 8', 'UKMT Intermediate', 'AMC 10', 'Kangaroo'],
  summary: 'Write numbers as products of prime powers and read off HCFs, LCMs, the number of divisors, squares and cubes, and the zeros at the end of n!.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Primes are the atoms of arithmetic: every whole number bigger than $1$ is built from them in exactly one way. Once a number is written as a product of prime powers, a surprising amount of contest work becomes bookkeeping with exponents: common factors, common multiples, how many divisors there are, whether it is a square, and how many zeros sit at the end of $100!$.',
    sections: [
      {
        title: 'Prime factorisation',
        body: [
          'A **prime** has exactly two positive divisors, $1$ and itself, so $1$ is not prime. The **Fundamental Theorem of Arithmetic** says every integer $n > 1$ is a product of primes, and that the product is unique apart from the order: $360 = 2^3 \\times 3^2 \\times 5$ and no other choice of primes works.',
          'To factorise, divide out small primes in turn. To test whether $n$ is prime you only need to try primes up to $\\sqrt{n}$: if $n = ab$ with $a \\le b$ then $a \\le \\sqrt{n}$. For example $391$ is not divisible by $2, 3, 5, 7, 11, 13$, but $391 = 17 \\times 23$; and $397$ survives every prime up to $19$ (since $20^2 = 400$), so it is prime.'
        ],
        tip: 'Spot friendly factorisations: $1001 = 7 \\times 11 \\times 13$, $2024 = 2^3 \\times 11 \\times 23$, $2025 = 3^4 \\times 5^2 = 45^2$, and $a^2 - b^2 = (a - b)(a + b)$ cracks numbers like $391 = 20^2 - 3^2$.'
      },
      {
        title: 'HCF and LCM from exponents',
        body: [
          'Write both numbers with the same primes (use exponent $0$ for a missing prime). The **highest common factor** takes the **smaller** exponent of each prime; the **lowest common multiple** takes the **larger**.',
          '$360 = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7^0$ and $84 = 2^2 \\cdot 3 \\cdot 5^0 \\cdot 7$, so $\\text{HCF} = 2^2 \\cdot 3 = 12$ and $\\text{LCM} = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7 = 2520$.',
          'For two numbers, $\\min(x, y) + \\max(x, y) = x + y$ for every exponent, so $\\text{HCF}(a, b) \\times \\text{LCM}(a, b) = ab$. Check: $12 \\times 2520 = 30\\,240 = 360 \\times 84$.'
        ],
        formula: '\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab',
        tip: 'The identity is for two numbers only. For $2, 4, 8$ the HCF is $2$ and the LCM is $8$, but $2 \\times 4 \\times 8 = 64 \\neq 16$.'
      },
      {
        title: 'Counting and adding divisors',
        body: [
          'If $n = p^a q^b r^c$ then a divisor of $n$ is $p^x q^y r^z$ with $0 \\le x \\le a$, $0 \\le y \\le b$, $0 \\le z \\le c$. There are $a + 1$ choices for $x$, $b + 1$ for $y$ and $c + 1$ for $z$, so $n$ has $(a + 1)(b + 1)(c + 1)$ divisors. For $72 = 2^3 \\times 3^2$ that is $4 \\times 3 = 12$.',
          'Expanding $(1 + p + \\dots + p^a)(1 + q + \\dots + q^b)$ produces every divisor exactly once, so this product is the **sum of the divisors**. For $72$: $(1 + 2 + 4 + 8)(1 + 3 + 9) = 15 \\times 13 = 195$.',
          'Divisors pair up as $d \\leftrightarrow \\tfrac{n}{d}$. The only divisor that can pair with itself is $\\sqrt{n}$, so $n$ has an **odd** number of divisors exactly when $n$ is a perfect square. Pairing also gives the product of all the divisors: $n^{d(n)/2}$.'
        ],
        formula: 'n = p^a q^b r^c \\;\\Rightarrow\\; d(n) = (a+1)(b+1)(c+1)'
      },
      {
        title: 'Squares, cubes and missing factors',
        body: [
          '$n$ is a perfect square exactly when every exponent in its factorisation is even, and a perfect cube when every exponent is a multiple of $3$. $2025 = 3^4 \\times 5^2$ is a square; $540 = 2^2 \\times 3^3 \\times 5$ is neither.',
          'To make $540k$ a cube, top each exponent up to the next multiple of $3$: we need $2^1$ and $5^2$, so the smallest $k$ is $2 \\times 25 = 50$, and $540 \\times 50 = 27\\,000 = 30^3$.'
        ]
      },
      {
        title: 'Zeros at the end of n!',
        body: [
          'A zero at the end of a number is a factor $10 = 2 \\times 5$. In $n! = 1 \\times 2 \\times \\dots \\times n$ there are far more $2$s than $5$s, so the number of trailing zeros is the number of factors of $5$.',
          'Every multiple of $5$ up to $n$ gives one $5$, every multiple of $25$ gives a second, every multiple of $125$ a third, and so on. This is **Legendre’s formula**. For $100!$: $\\lfloor 100/5 \\rfloor + \\lfloor 100/25 \\rfloor = 20 + 4 = 24$ zeros.',
          'The same count works for any prime: the exponent of $3$ in $30!$ is $10 + 3 + 1 = 14$.'
        ],
        formula: 'v_p(n!) = \\left\\lfloor \\frac{n}{p} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^2} \\right\\rfloor + \\left\\lfloor \\frac{n}{p^3} \\right\\rfloor + \\cdots',
        tip: 'The count jumps by $2$ or more at multiples of $25$: $24!$ ends in $4$ zeros but $25!$ ends in $6$, so no factorial ends in exactly $5$ zeros.'
      }
    ],
    keyFacts: [
      {label: 'HCF and LCM', tex: '\\gcd: \\text{smaller exponents}, \\quad \\operatorname{lcm}: \\text{larger exponents}'},
      {label: 'For two numbers', tex: '\\gcd(a, b) \\cdot \\operatorname{lcm}(a, b) = ab'},
      {label: 'Number of divisors of $p^a q^b \\cdots$', tex: 'd(n) = (a+1)(b+1)\\cdots'},
      {label: 'Sum of divisors of $p^a q^b \\cdots$', tex: '\\sigma(n) = (1 + p + \\dots + p^a)(1 + q + \\dots + q^b)\\cdots'},
      {label: 'Perfect square', tex: '\\text{every exponent even} \\iff d(n) \\text{ odd}'},
      {label: 'Legendre: trailing zeros of $n!$', tex: '\\left\\lfloor \\tfrac{n}{5} \\right\\rfloor + \\left\\lfloor \\tfrac{n}{25} \\right\\rfloor + \\left\\lfloor \\tfrac{n}{125} \\right\\rfloor + \\cdots'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'HCF and LCM by exponents',
      level: 1,
      question: 'Find the HCF and the LCM of $360$ and $84$, and check your answers.',
      steps: [
        {text: 'Factorise both numbers first, because HCF and LCM are decided prime by prime.', tex: '360 = 2^3 \\cdot 3^2 \\cdot 5, \\qquad 84 = 2^2 \\cdot 3 \\cdot 7'},
        {text: 'A common factor can use each prime only as often as **both** numbers allow, so take the smaller exponent; $5$ and $7$ are not shared, so they get exponent $0$.', tex: '\\text{HCF} = 2^2 \\cdot 3 = 12'},
        {text: 'A common multiple must contain each number completely, so take the larger exponent of every prime that appears.', tex: '\\text{LCM} = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7 = 2520'},
        {text: 'Check with $\\text{HCF} \\times \\text{LCM} = ab$, which holds because smaller plus larger exponent is the sum of the exponents.', tex: '12 \\times 2520 = 30\\,240 = 360 \\times 84'}
      ],
      answer: 'HCF $= 12$, LCM $= 2520$'
    },
    {
      title: 'How many divisors, and how many are even?',
      level: 2,
      question: 'How many positive divisors does $720$ have? How many of them are even?',
      steps: [
        {text: 'Factorise, because a divisor is chosen exponent by exponent.', tex: '720 = 2^4 \\cdot 3^2 \\cdot 5'},
        {text: 'A divisor is $2^x 3^y 5^z$ with $x \\in \\{0, \\dots, 4\\}$, $y \\in \\{0, 1, 2\\}$, $z \\in \\{0, 1\\}$. The choices are independent, so multiply.', tex: 'd(720) = (4+1)(2+1)(1+1) = 30'},
        {text: 'Count the complement: an odd divisor has $x = 0$, so it is a divisor of $3^2 \\cdot 5 = 45$.', tex: 'd(45) = 3 \\times 2 = 6'},
        {text: 'Every other divisor is even.', tex: '30 - 6 = 24'}
      ],
      answer: '$30$ divisors, of which $24$ are even'
    },
    {
      title: 'Topping up to a cube',
      level: 2,
      question: 'What is the smallest positive integer $k$ for which $540k$ is a perfect cube?',
      steps: [
        {text: 'A cube has every exponent a multiple of $3$, so look at the exponents of $540$.', tex: '540 = 2^2 \\cdot 3^3 \\cdot 5^1'},
        {text: 'Each exponent must rise to the **next** multiple of $3$; going further only makes $k$ bigger. So $2^2$ needs one more $2$, $3^3$ is fine, and $5^1$ needs two more $5$s.', tex: 'k = 2^1 \\cdot 5^2 = 50'},
        {text: 'Check: the product has exponents $3, 3, 3$.', tex: '540 \\times 50 = 2^3 \\cdot 3^3 \\cdot 5^3 = 30^3 = 27\\,000'}
      ],
      answer: '$k = 50$'
    },
    {
      title: 'The smallest number with 12 divisors',
      level: 3,
      question: 'What is the smallest positive integer with exactly $12$ positive divisors?',
      steps: [
        {text: 'If $n = p^a q^b \\cdots$ then $(a+1)(b+1)\\cdots = 12$, so list the ways to write $12$ as a product of factors bigger than $1$.', tex: '12 = 12 = 6 \\times 2 = 4 \\times 3 = 3 \\times 2 \\times 2'},
        {text: 'For each pattern, the smallest $n$ puts the **largest** exponent on the **smallest** prime.', tex: '2^{11} = 2048, \\quad 2^5 \\cdot 3 = 96, \\quad 2^3 \\cdot 3^2 = 72, \\quad 2^2 \\cdot 3 \\cdot 5 = 60'},
        {text: 'Compare the candidates: spreading the exponents over more small primes wins here.', tex: '\\min = 60'},
        {text: 'Check: $60 = 2^2 \\cdot 3 \\cdot 5$ has $3 \\times 2 \\times 2 = 12$ divisors: $1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60$.'}
      ],
      answer: '$60$'
    },
    {
      title: 'Zeros at the end of 125!',
      level: 3,
      question: 'How many zeros are at the end of $125!$?',
      steps: [
        {text: 'Each trailing zero is a factor $10 = 2 \\times 5$. Factors of $2$ are far more common, so count the $5$s.'},
        {text: 'Every multiple of $5$ up to $125$ contributes a $5$.', tex: '\\left\\lfloor \\tfrac{125}{5} \\right\\rfloor = 25'},
        {text: 'Multiples of $25$ contain a second $5$ that has not been counted yet, and $125 = 5^3$ contains a third.', tex: '\\left\\lfloor \\tfrac{125}{25} \\right\\rfloor = 5, \\qquad \\left\\lfloor \\tfrac{125}{125} \\right\\rfloor = 1'},
        {text: 'Add the layers.', tex: '25 + 5 + 1 = 31'}
      ],
      answer: '$31$ zeros'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Counting divisors by multiplying the exponents: $72 = 2^3 \\cdot 3^2$ has $3 \\times 2 = 6$ divisors.',
      right: 'Add one to each exponent first: $d(72) = (3 + 1)(2 + 1) = 12$.',
      why: 'The exponent of $2$ in a divisor can be $0, 1, 2$ or $3$: four choices, not three. Forgetting the exponent $0$ throws away every divisor that leaves that prime out, such as $9$.'
    },
    {
      wrong: 'Trailing zeros of $100!$: $\\lfloor 100/5 \\rfloor = 20$.',
      right: '$\\lfloor 100/5 \\rfloor + \\lfloor 100/25 \\rfloor = 20 + 4 = 24$.',
      why: '$25, 50, 75, 100$ each contain $5^2$, and the first count only took one $5$ from each of them.'
    },
    {
      wrong: 'Using $\\text{HCF} \\times \\text{LCM} = $ product for three numbers.',
      right: 'The identity is for two numbers. For $6, 10, 15$: HCF $= 1$, LCM $= 30$, but $6 \\times 10 \\times 15 = 900$.',
      why: 'With three exponents, the smallest plus the largest is not the total of all three.'
    },
    {
      wrong: 'Making $540k$ a cube by multiplying by the missing primes once each: $k = 2 \\times 5 = 10$.',
      right: '$540 = 2^2 \\cdot 3^3 \\cdot 5$ needs $2^1$ and $5^2$, so $k = 50$.',
      why: 'Each exponent must reach a multiple of $3$. $5^1 \\times 5^1 = 5^2$ is still not a cube.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'When $2016$ is written as $2^a \\times 3^b \\times 7^c$, what is $a + b + c$?',
      answer: {type: 'number', value: 8},
      hint: 'Keep halving until the number is odd, then divide by $3$ as often as you can.',
      solution: ['$2016 = 2 \\times 1008 = 2^2 \\times 504 = \\dots = 2^5 \\times 63$.', '$63 = 3^2 \\times 7$, so $2016 = 2^5 \\times 3^2 \\times 7$.', '$a + b + c = 5 + 2 + 1 = 8$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the largest prime factor of $2024$?',
      answer: {type: 'number', value: 23},
      hint: 'Take out all the factors of $2$ first. What is left is a product of two primes.',
      solution: ['$2024 = 8 \\times 253$.', '$253 = 11 \\times 23$ (try $11$: $11 \\times 23 = 253$).', 'So $2024 = 2^3 \\times 11 \\times 23$ and the largest prime factor is $23$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A red ribbon is $252$ cm long and a blue ribbon is $198$ cm long. Both are cut into pieces that all have the same whole-number length in cm, as long as possible, with nothing left over. How many pieces are there altogether?',
      answer: {type: 'number', value: 25},
      hint: 'The piece length must divide both lengths, and it should be as large as possible.',
      solution: ['$252 = 2^2 \\cdot 3^2 \\cdot 7$ and $198 = 2 \\cdot 3^2 \\cdot 11$, so the HCF is $2 \\cdot 3^2 = 18$.', 'Pieces of $18$ cm: $252 \\div 18 = 14$ red and $198 \\div 18 = 11$ blue.', 'Altogether $14 + 11 = 25$ pieces.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Three bells ring every $6$, $8$ and $15$ minutes. They ring together at noon. How many minutes after noon do they next ring together?',
      answer: {type: 'number', value: 120, unit: 'min'},
      hint: 'You need the smallest number that all three intervals divide.',
      solution: ['$6 = 2 \\cdot 3$, $8 = 2^3$, $15 = 3 \\cdot 5$.', 'The LCM takes the largest power of each prime: $2^3 \\cdot 3 \\cdot 5 = 120$.', 'They next ring together $120$ minutes after noon, at 2 pm.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'How many positive divisors does $72$ have?',
      answer: {type: 'number', value: 12},
      hint: 'Factorise $72$ into prime powers and add one to each exponent.',
      solution: ['$72 = 2^3 \\times 3^2$.', 'A divisor is $2^x 3^y$ with $4$ choices of $x$ and $3$ of $y$.', '$d(72) = 4 \\times 3 = 12$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Two positive integers have HCF $12$ and LCM $360$. One of them is $72$. What is the other?',
      answer: {type: 'number', value: 60},
      hint: 'For two numbers, HCF $\\times$ LCM $=$ the product of the numbers.',
      solution: ['$72 \\times b = 12 \\times 360 = 4320$.', '$b = 4320 \\div 72 = 60$.', 'Check: $\\gcd(72, 60) = 12$ and $\\operatorname{lcm}(72, 60) = 360$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'How many of the positive divisors of $2^4 \\times 3^3$ are perfect squares?',
      answer: {type: 'number', value: 6},
      hint: 'A divisor $2^x 3^y$ is a square when both $x$ and $y$ are even.',
      solution: ['$x$ can be $0, 2$ or $4$: three choices.', '$y$ can be $0$ or $2$: two choices.', 'So there are $3 \\times 2 = 6$ square divisors.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'What is the sum of all the positive divisors of $36$?',
      answer: {type: 'number', value: 91},
      hint: 'Write $36 = 2^2 \\cdot 3^2$ and expand $(1 + 2 + 4)(1 + 3 + 9)$ in your head: every divisor appears once.',
      solution: ['$36 = 2^2 \\cdot 3^2$.', 'Sum of divisors $= (1 + 2 + 4)(1 + 3 + 9) = 7 \\times 13$.', '$= 91$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'What is the smallest positive integer $n$ for which $1350n$ is a perfect square?',
      answer: {type: 'number', value: 6},
      hint: 'Factorise $1350$ and look for odd exponents.',
      solution: ['$1350 = 2 \\cdot 3^3 \\cdot 5^2$.', 'The exponents of $2$ and $3$ are odd, so $n$ needs one more $2$ and one more $3$: $n = 6$.', 'Check: $1350 \\times 6 = 8100 = 90^2$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'How many zeros are at the end of $2026!$?',
      answer: {type: 'number', value: 505},
      hint: 'Count factors of $5$: multiples of $5$, then of $25$, $125$, $625$.',
      solution: ['$\\lfloor 2026/5 \\rfloor = 405$, $\\lfloor 2026/25 \\rfloor = 81$.', '$\\lfloor 2026/125 \\rfloor = 16$, $\\lfloor 2026/625 \\rfloor = 3$.', 'Total $405 + 81 + 16 + 3 = 505$ zeros.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'A school has $99$ lockers numbered $1$ to $99$, all closed. Student $k$ walks past and changes the state (opens if closed, closes if open) of every locker whose number is a multiple of $k$, for $k = 1, 2, \\dots, 99$. How many lockers are open at the end?',
      answer: {type: 'number', value: 9},
      hint: 'Locker $n$ is touched once for each divisor of $n$. Which numbers have an odd number of divisors?',
      solution: ['Locker $n$ ends open exactly when it is changed an odd number of times, that is when $d(n)$ is odd.', 'Divisors pair up as $d \\leftrightarrow n/d$, so $d(n)$ is odd only when $n$ is a perfect square.', 'The squares up to $99$ are $1, 4, 9, \\dots, 81$: $9$ lockers.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'What is the smallest positive integer that has exactly $18$ positive divisors?',
      answer: {type: 'number', value: 180},
      hint: 'Write $18$ as a product of factors greater than $1$, and put the largest exponents on the smallest primes.',
      solution: ['$18 = 18 = 9 \\cdot 2 = 6 \\cdot 3 = 3 \\cdot 3 \\cdot 2$.', 'Candidates: $2^{17}$, $2^8 \\cdot 3 = 768$, $2^5 \\cdot 3^2 = 288$, $2^2 \\cdot 3^2 \\cdot 5 = 180$.', 'The smallest is $180$, with $(2+1)(2+1)(1+1) = 18$ divisors.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'How many unordered pairs $\\{a, b\\}$ of positive integers have $\\gcd(a, b) = 6$ and $\\operatorname{lcm}(a, b) = 180$?',
      answer: {type: 'number', value: 4},
      hint: 'Write $a = 6x$, $b = 6y$ with $\\gcd(x, y) = 1$. What must $xy$ be?',
      solution: ['$a = 6x$, $b = 6y$ with $x, y$ coprime, and $\\operatorname{lcm} = 6xy = 180$, so $xy = 30 = 2 \\cdot 3 \\cdot 5$.', 'Coprime means each of the primes $2, 3, 5$ goes wholly to $x$ or wholly to $y$: $2^3 = 8$ ordered ways, $4$ unordered.', 'The pairs are $\\{6, 180\\}, \\{12, 90\\}, \\{18, 60\\}, \\{30, 36\\}$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'For how many positive integers $n$ does $n!$ end in exactly $5$ zeros?',
      answer: {type: 'number', value: 0},
      hint: 'Work out the number of trailing zeros of $24!$ and of $25!$.',
      solution: ['$24!$ has $\\lfloor 24/5 \\rfloor = 4$ trailing zeros.', '$25!$ has $\\lfloor 25/5 \\rfloor + \\lfloor 25/25 \\rfloor = 5 + 1 = 6$: going from $24!$ to $25!$ multiplies by $25 = 5^2$ and adds two zeros at once.', 'The count never takes the value $5$, so the answer is $0$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The product of all the positive divisors of $6^4$ equals $6^k$. Find $k$.',
      answer: {type: 'number', value: 50},
      hint: 'Pair each divisor $d$ with $6^4/d$. How many divisors are there?',
      solution: ['$6^4 = 2^4 \\cdot 3^4$ has $5 \\times 5 = 25$ divisors.', 'Each pair $d, \\tfrac{6^4}{d}$ multiplies to $6^4$, so the product of all $25$ divisors is $(6^4)^{25/2}$ (the middle divisor $6^2$ pairs with itself).', '$(6^4)^{25/2} = 6^{50}$, so $k = 50$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'What is the largest integer $k$ such that $12^k$ divides $30!$?',
      answer: {type: 'number', value: 13},
      hint: '$12^k = 2^{2k} \\cdot 3^k$. Count the $2$s and the $3$s in $30!$ separately.',
      solution: ['Factors of $2$ in $30!$: $15 + 7 + 3 + 1 = 26$, so $2k \\le 26$ gives $k \\le 13$.', 'Factors of $3$: $10 + 3 + 1 = 14$, so $k \\le 14$.', 'Both must hold, so the largest $k$ is $13$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // HCF or LCM of two numbers built from small primes, with four stories
      id: 'g-hcf-lcm', level: 1,
      make(r) {
        let a, b;
        do { a = build(r); b = build(r); } while (a === b || a < 12 || b < 12 || gcd(a, b) < 2 || a % b === 0 || b % a === 0);
        const g = gcd(a, b), l = lcm(a, b);
        const kind = r.int(0, 3);
        const fac = `$${a} = ${ftex(a)}$ and $${b} = ${ftex(b)}$.`;
        const H = `The HCF takes the smaller exponent of each prime: $${ftex(g)} = ${g}$.`;
        const L = `The LCM takes the larger exponent of each prime: $${ftex(l)} = ${l}$.`;
        if (kind === 0) return {calc: false, prompt: `What is the highest common factor of $${a}$ and $${b}$?`, answer: {type: 'number', value: g},
          hint: 'Factorise both numbers and take each shared prime to its smaller power.', solution: [fac, H]};
        if (kind === 1) return {calc: false, prompt: `What is the lowest common multiple of $${a}$ and $${b}$?`, answer: {type: 'number', value: l},
          hint: 'Factorise both numbers and take every prime to its larger power.', solution: [fac, L]};
        if (kind === 2) return {calc: false, prompt: `Two lighthouses flash every $${a}$ seconds and every $${b}$ seconds. They have just flashed together. How many seconds until they next flash together?`,
          answer: {type: 'number', value: l, unit: 's'}, hint: 'They flash together at common multiples of the two intervals.', solution: [fac, L, `They next flash together after $${l}$ seconds.`]};
        return {calc: false, prompt: `A rectangular floor measuring $${a}$ cm by $${b}$ cm is covered exactly by identical square tiles with whole-number sides, as large as possible. How many tiles are used?`,
          answer: {type: 'number', value: (a / g) * (b / g)}, hint: 'The tile side must divide both lengths, so it is a common factor; make it the largest one.',
          solution: [fac, H, `The floor is $${a / g}$ tiles by $${b / g}$ tiles, so $${a / g} \\times ${b / g} = ${(a / g) * (b / g)}$ tiles.`]};
      }
    },
    {
      // Number of divisors from the exponents (three stories)
      id: 'g-count-divisors', level: 1,
      make(r) {
        let n;
        do { n = build(r, [4, 3, 2, 1]); } while (n < 24 || n > 5000 || fact(n).length < 2);
        const d = tau(n), kind = r.int(0, 2);
        const prompt = kind === 0 ? `How many positive divisors does $${n}$ have?`
          : kind === 1 ? `In how many ways can $${n}$ chairs be set out in a rectangular array of rows and columns, with every row the same length? (One row of $${n}$ is different from $${n}$ rows of one, and both count.)`
            : `How many positive whole numbers divide exactly into $${n}$?`;
        return {calc: false, prompt, answer: {type: 'number', value: d},
          hint: 'Write the number as a product of prime powers, then add one to each exponent and multiply.',
          solution: [`$${n} = ${ftex(n)}$.`, kind === 1 ? 'Each array is a choice of the number of rows, which must be a divisor of the total.' : 'A divisor chooses each prime’s exponent from $0$ up to its exponent in the number.',
            `$d(${n}) = ${tauTex(n)} = ${d}$.`]};
      }
    },
    {
      // HCF × LCM = ab: find the missing number
      id: 'g-hcf-times-lcm', level: 2,
      make(r) {
        let g, x, y;
        do { g = r.int(2, 15); x = r.int(2, 12); y = r.int(2, 12); } while (x === y || gcd(x, y) !== 1);
        const a = g * x, b = g * y, l = g * x * y;
        return {calc: false,
          prompt: r.chance(0.5) ? `Two positive integers have highest common factor $${g}$ and lowest common multiple $${l}$. One of them is $${a}$. What is the other?`
            : `The HCF of $${a}$ and a number $N$ is $${g}$, and their LCM is $${l}$. Find $N$.`,
          answer: {type: 'number', value: b},
          hint: 'For two numbers, HCF $\\times$ LCM is the product of the numbers.',
          solution: [`$${a} \\times N = ${g} \\times ${l} = ${g * l}$.`, `$N = ${g * l} \\div ${a} = ${b}$.`, `Check: $\\gcd(${a}, ${b}) = ${gcd(a, b)}$ and $\\operatorname{lcm}(${a}, ${b}) = ${lcm(a, b)}$.`]};
      }
    },
    {
      // Smallest k with kN (or N/k) a perfect square or cube
      id: 'g-power-multiplier', level: 2,
      make(r) {
        const cube = r.chance(0.45), divide = r.chance(0.35), m = cube ? 3 : 2;
        let n, k;
        do {
          n = build(r, [5, 4, 2, 2]);
          k = fact(n).reduce((acc, [p, e]) => acc * p ** (divide ? e % m : (m - (e % m)) % m), 1);
        } while (n < 50 || n > 20000 || k === 1 || (divide && n / k < 4));
        const word = cube ? 'cube' : 'square';
        const pw = (p, e) => (e === 1 ? `${p}` : `${p}^{${e}}`);
        const top = fact(n).filter(([, e]) => e % m).map(([p, e]) => divide ? `$${pw(p, e)}$ must lose $${pw(p, e % m)}$` : `$${pw(p, e)}$ needs $${pw(p, (m - (e % m)) % m)}$ more`).join(', ');
        const res = divide ? n / k : n * k, root = Math.round(res ** (1 / m));
        return {calc: false,
          prompt: divide ? `What is the smallest positive integer $k$ for which $\\dfrac{${n}}{k}$ is a perfect ${word}?` : `What is the smallest positive integer $k$ for which $${n}k$ is a perfect ${word}?`,
          answer: {type: 'number', value: k},
          hint: `A perfect ${word} has every exponent in its prime factorisation a multiple of $${m}$.`,
          solution: [`$${n} = ${ftex(n)}$.`, `Make each exponent a multiple of $${m}$ as cheaply as possible: ${top}.`, `So $k = ${k}$, and $${divide ? `${n} \\div ${k}` : `${n} \\times ${k}`} = ${res} = ${root}^{${m}}$.`]};
      }
    },
    {
      // Trailing zeros of n!
      id: 'g-trailing-zeros', level: 2,
      make(r) {
        const n = r.chance(0.3) ? 25 * r.int(2, 40) + r.int(0, 4) : r.int(30, 1500);
        const z = legendre(n, 5), kind = r.int(0, 2);
        const prompt = kind === 0 ? `How many zeros are at the end of $${n}!$?`
          : kind === 1 ? `The product $1 \\times 2 \\times 3 \\times \\dots \\times ${n}$ is written out in full. How many zeros does it end with?`
            : `What is the largest integer $k$ such that $10^k$ divides $${n}!$?`;
        return {calc: false, prompt, answer: {type: 'number', value: z},
          hint: 'Each zero needs a $2$ and a $5$, and $5$s are rarer. Count multiples of $5$, $25$, $125$, …',
          solution: ['The number of trailing zeros is the number of factors of $5$ in the product.', `$${legendreTex(n, 5)}$.`, `So $${n}!$ ends in $${z}$ zeros.`]};
      }
    },
    {
      // Largest power of a prime (or of 6, 12, 18) dividing n!
      id: 'g-legendre', level: 3,
      make(r) {
        const base = r.pick([2, 3, 7, 6, 12, 18, 15]), n = r.int(20, 120);
        const fb = fact(base);
        const caps = fb.map(([p, e]) => ({p, e, v: legendre(n, p), cap: Math.floor(legendre(n, p) / e)}));
        const k = Math.min(...caps.map(c => c.cap));
        const sol = caps.map(c => `Factors of $${c.p}$ in $${n}!$: $${legendreTex(n, c.p)}$${c.e > 1 ? `, so $${c.e}k \\le ${c.v}$ and $k \\le ${c.cap}$` : fb.length > 1 ? `, so $k \\le ${c.v}$` : ''}.`);
        return {calc: false,
          prompt: `What is the largest integer $k$ for which $${base}^k$ divides $${n}!$?`,
          answer: {type: 'number', value: k},
          hint: fb.length > 1 || fb[0][1] > 1 ? `Write $${base} = ${ftex(base)}$ and count each prime in $${n}!$ separately with Legendre’s formula.` : 'Use Legendre’s formula: add $\\lfloor n/p \\rfloor + \\lfloor n/p^2 \\rfloor + \\cdots$.',
          solution: fb.length > 1 || fb[0][1] > 1 ? [`$${base}^k = ${fb.map(([p, e]) => `${p}^{${e === 1 ? '' : e}k}`).join(' \\cdot ')}$.`, ...sol, `The tightest limit wins: $k = ${k}$.`] : [...sol, `So $k = ${k}$.`]};
      }
    },
    {
      // Sum of divisors of p^a q^b
      id: 'g-sigma', level: 2,
      make(r) {
        let n;
        do { n = build(r, [4, 3, 1, 1]); } while (n < 20 || n > 2000 || fact(n).length < 2);
        const parts = fact(n).map(([p, e]) => Array.from({length: e + 1}, (_, i) => p ** i));
        const sums = parts.map(a => a.reduce((x, y) => x + y, 0));
        const s = sums.reduce((x, y) => x * y, 1);
        return {calc: false,
          prompt: r.chance(0.5) ? `What is the sum of all the positive divisors of $${n}$?` : `Find the sum of every positive integer that divides $${n}$ exactly (including $1$ and $${n}$).`,
          answer: {type: 'number', value: s},
          hint: 'Factorise, then multiply the sums $1 + p + p^2 + \\cdots$ for each prime: expanding the product lists every divisor once.',
          solution: [`$${n} = ${ftex(n)}$.`, `Sum $= ${parts.map(a => `(${a.join(' + ')})`).join('')} = ${sums.join(' \\times ')}$.`, `$= ${s}$.`]};
      }
    },
    {
      // Divisors with a property: square, cube, even, multiple of 6, odd
      id: 'g-special-divisors', level: 3,
      make(r) {
        let n;
        do { n = 2 ** r.int(2, 6) * 3 ** r.int(1, 5) * 5 ** r.int(0, 3); } while (n > 200000);
        const ds = factors(n), ch = c => `$${c}$ choice${c === 1 ? '' : 's'}`;
        const kinds = [
          {name: 'perfect squares', one: 'a perfect square', test: d => Number.isInteger(Math.sqrt(d)) && Math.round(Math.sqrt(d)) ** 2 === d,
            how: ([p, e]) => `the exponent of $${p}$ is even and at most $${e}$: ${ch(Math.floor(e / 2) + 1)}`},
          {name: 'perfect cubes', one: 'a perfect cube', test: d => Math.round(Math.cbrt(d)) ** 3 === d,
            how: ([p, e]) => `the exponent of $${p}$ is a multiple of $3$ and at most $${e}$: ${ch(Math.floor(e / 3) + 1)}`},
          {name: 'multiples of $6$', one: 'a multiple of $6$', test: d => d % 6 === 0,
            how: ([p, e]) => (p === 2 || p === 3 ? `the exponent of $${p}$ runs from $1$ to $${e}$: ${ch(e)}` : `the exponent of $${p}$ runs from $0$ to $${e}$: ${ch(e + 1)}`)},
          {name: 'odd', one: 'odd', test: d => d % 2 === 1,
            how: ([p, e]) => (p === 2 ? `the exponent of $2$ must be $0$: ${ch(1)}` : `the exponent of $${p}$ runs from $0$ to $${e}$: ${ch(e + 1)}`)}
        ];
        const K = r.pick(kinds), count = ds.filter(K.test).length;
        return {calc: false,
          prompt: `How many positive divisors of $${ftex(n)}$ are ${K.name}?`,
          answer: {type: 'number', value: count},
          hint: 'A divisor is $2^x 3^y 5^z$ with each exponent at most the one in the number. Count the allowed choices for each exponent and multiply.',
          solution: [`A divisor is $${fact(n).map(([p], i) => `${p}^{${'xyz'[i]}}`).join(' ')}$, and the exponents are chosen independently.`, `For the divisor to be ${K.one}, ${fact(n).map(K.how).join('; ')}.`, `Multiply the numbers of choices: $${count}$.`]};
      }
    },
    {
      // Smallest number with exactly k divisors (search)
      id: 'g-smallest-k-divisors', level: 3,
      make(r) {
        const k = r.pick([6, 8, 9, 10, 12, 14, 15, 16, 18, 20, 24]);
        let n = 1;
        while (tau(n) !== k) n++;
        const kind = r.int(0, 2);
        const prompt = kind === 0 ? `What is the smallest positive integer with exactly $${k}$ positive divisors?`
          : kind === 1 ? `A number of counters can be arranged into exactly $${k}$ different rectangular arrays (rows by columns, with $a \\times b$ and $b \\times a$ counted as different). What is the smallest possible number of counters?`
            : `Find the smallest positive integer $n$ for which $d(n) = ${k}$, where $d(n)$ is the number of positive divisors of $n$.`;
        return {calc: false, prompt, answer: {type: 'number', value: n},
          hint: `Write $${k}$ as a product of factors bigger than $1$; each factor is one more than an exponent. Put the largest exponent on the smallest prime.`,
          solution: [kind === 1 ? 'The number of arrays is the number of divisors, because the number of rows can be any divisor.' : `If $n = p^a q^b \\cdots$ then $(a + 1)(b + 1) \\cdots = ${k}$.`,
            'Try each factorisation of the divisor count, giving the biggest exponents to $2$, then $3$, then $5$.',
            `The smallest is $${n} = ${ftex(n)}$, with $${tauTex(n)} = ${k}$ divisors.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Atoms of arithmetic',
        layout: 'split',
        figure: {view: [0, 10, 0.8, 8], equal: true},
        beats: [
          {say: 'Every whole number bigger than one is built from primes, like a molecule is built from atoms. And there is only one way to build it.',
            do: [{title: 'Prime factorisation'}, {draw: [node(360, T.top, 'yellow')]}, {text: 'Every integer $n > 1$ is a product of primes in exactly one way.'}]},
          {say: 'Split 360 into 36 times 10. Then 36 is 4 times 9, and 10 is 2 times 5.',
            do: [{draw: [twig(T.top, T.a), twig(T.top, T.b), node(36, T.a), node(10, T.b), twig(T.a, T.aa), twig(T.a, T.ab), node(4, T.aa), node(9, T.ab),
              twig(T.b, T.ba), twig(T.b, T.bb), node(2, T.ba, 'green'), node(5, T.bb, 'green')]}]},
          {say: 'Keep going until every branch ends in a prime. 4 is 2 times 2, and 9 is 3 times 3.',
            do: [{draw: [twig(T.aa, T.aaa), twig(T.aa, T.aab), twig(T.ab, T.aba), twig(T.ab, T.abb), node(2, T.aaa, 'green'), node(2, T.aab, 'green'), node(3, T.aba, 'green'), node(3, T.abb, 'green')]}]},
          {say: 'Collect the leaves as powers. Three twos, two threes and one five. So 360 is two cubed, times three squared, times five.',
            do: [{math: '360 = 2^3 \\times 3^2 \\times 5', id: 'f360'}, {box: 'f360'}]},
          {say: 'Any tree you draw gives the same leaves. That is why the exponents are worth reading: they are a fingerprint of the number.',
            do: [{text: 'The exponents $3, 2, 1$ tell you almost everything about $360$.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'HCF and LCM',
        layout: 'board',
        beats: [
          {say: 'Put 360 and 84 side by side, with a column for each prime. Write a zero where a prime is missing.',
            do: [{title: 'Exponent tables'}, {table: [['', '$2$', '$3$', '$5$', '$7$'], ['$360$', '$3$', '$2$', '$1$', '$0$'], ['$84$', '$2$', '$1$', '$0$', '$1$']], id: 'tab'}]},
          {say: 'The highest common factor can only use what both numbers have. So take the smaller exponent in each column. That gives 4 times 3, which is 12.',
            do: [{math: '\\text{HCF} = 2^2 \\cdot 3^1 \\cdot 5^0 \\cdot 7^0 = 12', id: 'h'}]},
          {say: 'The lowest common multiple must contain both numbers. So take the larger exponent in each column, which gives 2520.',
            do: [{math: '\\text{LCM} = 2^3 \\cdot 3^2 \\cdot 5 \\cdot 7 = 2520', id: 'l'}]},
          {say: 'In every column, the smaller plus the larger is just the two exponents added. So the H C F times the L C M equals the two numbers multiplied together.',
            do: [{math: '12 \\times 2520 = 360 \\times 84', id: 'id'}, {box: 'id'}]},
          {say: 'That shortcut is for two numbers only. With three numbers the columns hold three exponents, and the smallest plus the largest is not the total.',
            do: [{text: 'Only for two numbers: $\\gcd \\cdot \\operatorname{lcm} = ab$.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Counting divisors',
        layout: 'split',
        figure: {view: [0, 8.4, 0, 5.4], equal: true},
        beats: [
          {say: 'How many divisors does 72 have? 72 is two cubed times three squared. A divisor picks a power of two and a power of three.',
            do: [{title: 'A grid of divisors'}, {math: '72 = 2^3 \\times 3^2', id: 'f'}, {draw: [{label: [2, 5.1], text: '$\\times 2 \\rightarrow$', color: 'muted'}]}]},
          {say: 'Lay them out in a grid. Along the bottom, one, two, four, eight. Each row up multiplies by three.',
            do: [{draw: DIVISOR_GRID}]},
          {say: 'There are four columns, because the power of two can be zero, one, two or three. And three rows. So twelve divisors.',
            do: [{math: 'd(72) = (3 + 1)(2 + 1) = 12', id: 'd'}, {box: 'd'}]},
          {say: 'The grid also adds them up. Each row is a multiple of one plus two plus four plus eight, so the total is fifteen times thirteen, which is 195.',
            do: [{math: '\\sigma(72) = (1 + 2 + 4 + 8)(1 + 3 + 9) = 195', id: 's'}, {highlight: 'd00'}, {highlight: 'd32'}]},
          {say: 'Your turn. How many positive divisors does 200 have?',
            do: [{clear: 'board'}, {math: '200 = 2^3 \\times 5^2', id: 't'}, {try: 'How many divisors does $200$ have?', seconds: 7}]},
          {say: 'Four choices for the power of two, three for the power of five. Twelve divisors.',
            do: [{answer: '$d(200) = (3 + 1)(2 + 1) = 12$'}]}
        ]
      },
      {
        chapter: 'Squares and cubes',
        layout: 'board',
        beats: [
          {say: 'A perfect square has every exponent even. A perfect cube has every exponent a multiple of three. 2025 is three to the four times five squared, so it is a square: 45 squared.',
            do: [{title: 'Reading the exponents'}, {math: '2025 = 3^4 \\times 5^2 = 45^2', id: 'a'}]},
          {say: 'Divisors pair up: d with n over d. Only the square root can pair with itself. So a number has an odd number of divisors exactly when it is a square.',
            do: [{math: '36: \\; 1 \\cdot 36, \\; 2 \\cdot 18, \\; 3 \\cdot 12, \\; 4 \\cdot 9, \\; 6 \\cdot 6', id: 'p'}, {highlight: 'p'}]},
          {say: 'Now a contest favourite. What is the smallest k that makes 540 k a perfect cube? Factorise 540 first.',
            do: [{clear: 'board'}, {math: '540 = 2^2 \\times 3^3 \\times 5^1', id: 'c'}]},
          {say: 'Top each exponent up to the next multiple of three. Two squared needs one more two. Five needs two more fives. So k is 2 times 25, which is 50.',
            do: [{math: 'k = 2^1 \\times 5^2 = 50', id: 'k'}, {math: '540 \\times 50 = 27\\,000 = 30^3', id: 'chk'}, {box: 'k'}]}
        ]
      },
      {
        chapter: 'Zeros at the end of n factorial',
        layout: 'split',
        figure: {view: [-3, 105, -3, 4.5]},
        beats: [
          {say: 'How many zeros are at the end of 100 factorial? Each zero is a factor of ten, a two times a five. Twos are everywhere, so count the fives.',
            do: [{title: 'Legendre’s formula'}, {draw: [{seg: [[0, 0], [102, 0]], color: 'muted'}, {label: [0, -1.6], text: '$0$', color: 'muted'}, {label: [100, -1.6], text: '$100$', color: 'muted'}]}]},
          {say: 'Every multiple of five gives one five. There are twenty of them up to 100.',
            do: [{draw: Array.from({length: 20}, (_, i) => ({point: [5 * (i + 1), 1], color: 'yellow'}))}, {math: '\\lfloor 100/5 \\rfloor = 20', id: 'a'}]},
          {say: 'But 25, 50, 75 and 100 each hide a second five. That is four more.',
            do: [{draw: [25, 50, 75, 100].map(x => ({point: [x, 2.6], color: 'pink', id: `p${x}`}))}, {math: '\\lfloor 100/25 \\rfloor = 4', id: 'b'}]},
          {say: 'So 100 factorial ends in 24 zeros. For bigger numbers, keep going with 125, 625 and so on.',
            do: [{math: '20 + 4 = 24 \\text{ zeros}', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. How many zeros are at the end of 200 factorial?',
            do: [{clear: 'board'}, {try: 'How many zeros end $200!$?', seconds: 7}]},
          {say: 'Forty multiples of five, eight multiples of 25, and one multiple of 125. That is 49 zeros.',
            do: [{answer: '$40 + 8 + 1 = 49$'}]}
        ]
      },
      {
        chapter: 'Smallest with twelve divisors',
        layout: 'board',
        beats: [
          {say: 'A harder one. What is the smallest number with exactly twelve divisors? The exponents plus one must multiply to twelve.',
            do: [{title: 'Working backwards'}, {math: '12 = 12 = 6 \\cdot 2 = 4 \\cdot 3 = 3 \\cdot 2 \\cdot 2', id: 'a'}]},
          {say: 'For each pattern, give the biggest exponent to the smallest prime. That makes 2048, 96, 72 and 60.',
            do: [{math: '2^{11}, \\quad 2^5 \\cdot 3, \\quad 2^3 \\cdot 3^2, \\quad 2^2 \\cdot 3 \\cdot 5', id: 'b'}, {math: '2048, \\quad 96, \\quad 72, \\quad 60', id: 'c'}]},
          {say: 'The smallest is 60. Spreading the exponents over more small primes usually wins, but always compare the candidates.',
            do: [{box: 'c'}, {text: 'Answer: $60$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, the number of divisors adds one to each exponent before multiplying. Seventy two has twelve divisors, not six.',
            do: [{title: 'Watch out'}, {math: 'd(72) = 3 \\times 2 = 6', id: 'w1'}, {strike: 'w1'}, {math: 'd(72) = 4 \\times 3 = 12', id: 'r1'}]},
          {say: 'Second, multiples of 25 give two fives. So the zero count jumps: 24 factorial ends in four zeros, but 25 factorial ends in six. No factorial ends in exactly five.',
            do: [{math: '24! \\to 4 \\text{ zeros}, \\quad 25! \\to 6 \\text{ zeros}', id: 'w2'}]},
          {say: 'Third, to make a cube, an exponent of one needs two more, not one more.',
            do: [{math: '5^1 \\times 5^1 = 5^2 \\text{ is not a cube}', id: 'w3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Factorise into prime powers. The H C F takes smaller exponents, the L C M takes larger ones, and for two numbers their product is a times b.',
            do: [{title: 'Recap'}, {list: ['Factorise: $n = p^a q^b \\cdots$', 'HCF: smaller exponents; LCM: larger', '$\\gcd \\cdot \\operatorname{lcm} = ab$ for two numbers']}]},
          {say: 'The number of divisors is the product of the exponents plus one. Squares have even exponents and an odd number of divisors.',
            do: [{list: ['$d(n) = (a + 1)(b + 1) \\cdots$', 'Square: all exponents even']}]},
          {say: 'And the zeros at the end of n factorial count the fives: n over five, plus n over 25, and so on. Now try the practice questions.',
            do: [{math: '\\lfloor n/5 \\rfloor + \\lfloor n/25 \\rfloor + \\cdots', id: 'z'}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
