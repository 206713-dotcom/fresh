// Fermat, orders and olympiad number theory (Vertex olympiad tier): Fermat's little theorem, Euler's theorem
// and φ, the order of an element (and decimal periods), Wilson's theorem, p-adic valuations with Legendre's
// formula in its digit-sum form, and an infinite-descent sketch. Typed answers ask for the value a proof
// establishes; the solutions carry the argument.
import {gcd, factors, primeFactors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const mod = (a, m) => ((a % m) + m) % m;
function powMod(b, e, m) {
  let r = 1 % m, x = mod(b, m), k = e;
  while (k > 0) { if (k & 1) r = (r * x) % m; x = (x * x) % m; k = Math.floor(k / 2); }
  return r;
}
const isPrime = n => n > 1 && primeFactors(n).length === 1;
const PRIMES = [5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97];
/** Smallest k ≥ 1 with a^k ≡ 1 (mod m), gcd(a, m) = 1. */
function order(a, m) { let x = mod(a, m); for (let k = 1; k <= m; k++) { if (x === 1) return k; x = (x * a) % m; } return null; }
/** [[p, e], …]. */
const fact = n => { const mp = new Map(); for (const p of primeFactors(n)) mp.set(p, (mp.get(p) || 0) + 1); return [...mp]; };
const ftex = n => fact(n).map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\cdot ');
const phi = n => fact(n).reduce((acc, [p, e]) => acc * (p - 1) * p ** (e - 1), 1);
/** Exponent of p in n!. */
const legendre = (n, p) => { let c = 0; for (let q = p; q <= n; q *= p) c += Math.floor(n / q); return c; };
/** Base-p digits of n, most significant first. */
const baseDigits = (n, p) => { const d = []; while (n > 0) { d.unshift(n % p); n = Math.floor(n / p); } return d; };
const inverse = (a, m) => { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return null; };

// Clock faces for the video (residues round a circle).
const r2 = x => Math.round(x * 100) / 100;
const at = (n, h, R = 3) => { const a = (90 - (360 / n) * h) * Math.PI / 180; return [r2(R * Math.cos(a)), r2(R * Math.sin(a))]; };
function clockItems(n, ids = 'k') {
  const out = [{circle: [[0, 0], 3], color: 'muted', id: `${ids}face`}];
  for (let h = 0; h < n; h++) {
    out.push({point: at(n, h), color: h === 0 ? 'muted' : 'white', id: `${ids}${h}`});
    out.push({label: at(n, h, 3.65), text: `$${h}$`, color: h === 0 ? 'muted' : 'white'});
  }
  return out;
}
function hop(n, h1, h2, color = 'yellow', id, arrow = true) {
  const A = at(n, h1, 2.75), B = at(n, h2, 2.75);
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), k = 0.22 / L;
  const pts = [[r2(A[0] + dx * k), r2(A[1] + dy * k)], [r2(B[0] - dx * k), r2(B[1] - dy * k)]];
  return arrow ? {vector: pts, color, id} : {seg: pts, color, id};
}
const CLOCK_VIEW = {view: [-4.4, 4.4, -4.2, 4.2], equal: true};

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-olympiad',
  title: 'Fermat, orders & olympiad number theory',
  unit: 'number',
  tier: 'olympiad',
  requires: ['nt-diophantine'],
  contests: ['AIME', 'BMO1', 'BMO2', 'USAMO', 'IMO'],
  summary: 'Prove and use Fermat’s little theorem, Euler’s theorem, orders and Wilson’s theorem, count prime factors of factorials and binomials, and meet infinite descent.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Olympiad number theory runs on a handful of theorems about primes and remainders. Each has a short, beautiful proof, and each turns an impossible-looking computation (the remainder of $2025!$ on division by $2027$, the length of the repeating block of $\\tfrac{1}{41}$, the largest power of $2$ dividing $\\binom{100}{50}$) into a line or two. Learn the proofs as well as the statements: olympiad problems are usually the proof ideas in disguise.',
    sections: [
      {
        title: 'Fermat’s little theorem',
        body: [
          'If $p$ is prime and $p \\nmid a$, then $a^{p - 1} \\equiv 1 \\pmod p$. Equivalently $a^p \\equiv a \\pmod p$ for every integer $a$.',
          '**Proof.** The numbers $a, 2a, 3a, \\dots, (p - 1)a$ are non-zero mod $p$ and distinct (if $ia \\equiv ja$ then $p \\mid (i - j)a$, so $i = j$). So they are $1, 2, \\dots, p - 1$ in some order, and multiplying them all gives $a^{p - 1}(p - 1)! \\equiv (p - 1)!$. Cancel $(p - 1)!$, which is coprime to $p$.',
          'Use it to cut exponents: mod $13$, $3^{12} \\equiv 1$, so $3^{2026} \\equiv 3^{2026 \\bmod 12} = 3^{10}$.'
        ],
        formula: 'p \\text{ prime}, \\; p \\nmid a \\;\\Rightarrow\\; a^{p-1} \\equiv 1 \\pmod p'
      },
      {
        title: 'Euler’s theorem and φ',
        body: [
          '**Euler’s totient** $\\varphi(n)$ counts the integers from $1$ to $n$ coprime to $n$. From the factorisation: $\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\tfrac1p\\right)$, so $\\varphi(100) = 100 \\cdot \\tfrac12 \\cdot \\tfrac45 = 40$. It is multiplicative: $\\varphi(mn) = \\varphi(m)\\varphi(n)$ when $\\gcd(m, n) = 1$.',
          '**Euler’s theorem**: if $\\gcd(a, n) = 1$ then $a^{\\varphi(n)} \\equiv 1 \\pmod n$. The proof is Fermat’s, using the $\\varphi(n)$ residues coprime to $n$ instead of $1, \\dots, p - 1$.',
          'For towers, reduce the exponent mod $\\varphi(n)$ (or mod the order): $7^{7^7} \\bmod 100$ needs $7^7 \\bmod 4$, since $7^4 \\equiv 1 \\pmod{100}$.'
        ],
        formula: '\\gcd(a, n) = 1 \\;\\Rightarrow\\; a^{\\varphi(n)} \\equiv 1 \\pmod n'
      },
      {
        title: 'The order of an element',
        body: [
          'The **order** of $a$ mod $n$, $\\operatorname{ord}_n(a)$, is the smallest $d \\ge 1$ with $a^d \\equiv 1$. **Key lemma**: $a^k \\equiv 1$ if and only if $d \\mid k$. (Write $k = qd + r$ with $0 \\le r < d$; then $a^r \\equiv 1$, so $r = 0$ by minimality.)',
          'So the order divides $\\varphi(n)$, and for a prime it divides $p - 1$. To find it, test only the divisors of $p - 1$; to show the order is exactly $p - 1$, it is enough to check that $a^{(p - 1)/q} \\not\\equiv 1$ for each prime $q \\mid p - 1$.',
          'The decimal of $\\tfrac1p$ repeats in blocks of length $\\operatorname{ord}_p(10)$: $\\tfrac{1}{41} = 0.\\overline{02439}$, since $10^5 - 1 = 99\\,999 = 41 \\times 2439$.'
        ],
        formula: 'a^k \\equiv 1 \\pmod n \\iff \\operatorname{ord}_n(a) \\mid k'
      },
      {
        title: 'Wilson’s theorem',
        body: [
          'For a prime $p$, $(p - 1)! \\equiv -1 \\pmod p$. **Proof.** Pair each of $1, \\dots, p - 1$ with its inverse. Only $1$ and $p - 1$ are their own inverses (since $x^2 \\equiv 1$ means $p \\mid (x - 1)(x + 1)$), so the product is $1 \\cdot (p - 1) \\equiv -1$.',
          'Peel factors off the end: $(p - 2)! \\equiv 1$ because $(p - 1)! = (p - 2)! \\cdot (p - 1)$ and $p - 1 \\equiv -1$. For a composite $n > 4$, $(n - 1)! \\equiv 0 \\pmod n$, so Wilson’s congruence is a primality test.'
        ],
        formula: 'p \\text{ prime} \\iff (p - 1)! \\equiv -1 \\pmod p'
      },
      {
        title: 'Valuations and infinite descent',
        body: [
          '$v_p(n)$ is the exponent of $p$ in $n$, and $v_p(ab) = v_p(a) + v_p(b)$. Legendre’s formula $v_p(n!) = \\sum_k \\lfloor n/p^k \\rfloor$ has a digit form: $v_p(n!) = \\dfrac{n - s_p(n)}{p - 1}$, where $s_p(n)$ is the digit sum of $n$ in base $p$. Since $100 = 1100100_2$, $v_2(100!) = 100 - 3 = 97$.',
          'For binomials, $v_p\\binom{m + n}{m}$ is the number of **carries** when adding $m$ and $n$ in base $p$ (Kummer). $50 + 50$ in binary has $3$ carries, so $2^3 \\,\\|\\, \\binom{100}{50}$.',
          '**Infinite descent** (Fermat): to show $x^2 + y^2 = 3z^2$ has no positive solutions, take one with $z$ smallest. Mod $3$ forces $3 \\mid x$ and $3 \\mid y$, then $3 \\mid z$, and $(\\tfrac x3, \\tfrac y3, \\tfrac z3)$ is a smaller solution: a contradiction.'
        ],
        formula: 'v_p(n!) = \\sum_{k \\ge 1} \\left\\lfloor \\frac{n}{p^k} \\right\\rfloor = \\frac{n - s_p(n)}{p - 1}'
      }
    ],
    keyFacts: [
      {label: 'Fermat', tex: 'a^{p-1} \\equiv 1 \\pmod p \\quad (p \\nmid a)'},
      {label: 'Euler', tex: 'a^{\\varphi(n)} \\equiv 1 \\pmod n, \\quad \\varphi(n) = n \\textstyle\\prod_{p \\mid n} (1 - \\tfrac1p)'},
      {label: 'Order', tex: 'a^k \\equiv 1 \\iff \\operatorname{ord}_n(a) \\mid k; \\quad \\operatorname{ord}_p(a) \\mid p - 1'},
      {label: 'Wilson', tex: '(p - 1)! \\equiv -1 \\pmod p'},
      {label: 'Legendre (digit form)', tex: 'v_p(n!) = \\dfrac{n - s_p(n)}{p - 1}'},
      {label: 'Decimal period of $\\tfrac1p$', tex: '\\operatorname{ord}_p(10) \\quad (p \\ne 2, 5)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Fermat, then the order',
      level: 1,
      question: 'Find the remainder when $3^{2026}$ is divided by $13$.',
      steps: [
        {text: '$13$ is prime and does not divide $3$, so Fermat gives $3^{12} \\equiv 1$. Reduce the exponent mod $12$.', tex: '2026 = 12 \\times 168 + 10 \\;\\Rightarrow\\; 3^{2026} \\equiv 3^{10}'},
        {text: 'The order of $3$ divides $12$, and it may be smaller. Indeed $3^3 = 27 = 26 + 1$, so the order is $3$: an even shorter cycle.', tex: '3^3 \\equiv 1 \\pmod{13}'},
        {text: 'Reduce the exponent mod $3$ instead.', tex: '3^{10} = (3^3)^3 \\cdot 3 \\equiv 3'}
      ],
      answer: '$3$'
    },
    {
      title: 'Euler’s theorem for last two digits',
      level: 2,
      question: 'What are the last two digits of $13^{2026}$?',
      steps: [
        {text: '$\\gcd(13, 100) = 1$ and $\\varphi(100) = 100 \\cdot \\tfrac12 \\cdot \\tfrac45 = 40$, so $13^{40} \\equiv 1 \\pmod{100}$.', tex: '2026 = 40 \\times 50 + 26 \\;\\Rightarrow\\; 13^{2026} \\equiv 13^{26}'},
        {text: 'Compute $13^{26}$ by repeated squaring, keeping two digits each time.', tex: '13^2 \\equiv 69, \\; 13^4 \\equiv 61, \\; 13^8 \\equiv 21, \\; 13^{16} \\equiv 41'},
        {text: '$26 = 16 + 8 + 2$, so multiply those three.', tex: '13^{26} \\equiv 41 \\cdot 21 \\cdot 69 \\equiv 61 \\cdot 69 = 4209 \\equiv 9'}
      ],
      answer: '$09$'
    },
    {
      title: 'Wilson’s theorem',
      level: 2,
      question: '$2027$ is prime. Find the remainder when $2025!$ is divided by $2027$.',
      steps: [
        {text: 'Wilson: $(p - 1)! \\equiv -1 \\pmod p$, so $2026! \\equiv -1 \\pmod{2027}$.'},
        {text: 'Peel off the last factor: $2026! = 2025! \\times 2026$, and $2026 \\equiv -1$.', tex: '2025! \\cdot (-1) \\equiv -1'},
        {text: 'Multiply both sides by $-1$.', tex: '2025! \\equiv 1 \\pmod{2027}'}
      ],
      answer: '$1$'
    },
    {
      title: 'The period of 1/41',
      level: 3,
      question: 'The decimal expansion of $\\tfrac{1}{41}$ repeats in blocks of $n$ digits. Find the smallest such $n$.',
      steps: [
        {text: 'A block of length $n$ means $10^n \\cdot \\tfrac{1}{41} - \\tfrac{1}{41}$ is an integer, that is $41 \\mid 10^n - 1$. So $n = \\operatorname{ord}_{41}(10)$.'},
        {text: 'The order divides $41 - 1 = 40$, so test the divisors of $40$ in increasing order.', tex: '1, 2, 4, 5, 8, 10, 20, 40'},
        {text: '$10 \\equiv 10$, $10^2 \\equiv 18$, $10^4 \\equiv 18^2 = 324 \\equiv 37$, and $10^5 \\equiv 370 \\equiv 1$.', tex: '10^5 = 99\\,999 + 1, \\quad 99\\,999 = 41 \\times 2439'},
        {text: 'So the order is $5$: $\\tfrac{1}{41} = 0.\\overline{02439}$.'}
      ],
      answer: '$5$'
    },
    {
      title: 'Infinite descent',
      level: 3,
      question: 'How many triples of positive integers satisfy $x^2 + y^2 = 3z^2$?',
      steps: [
        {text: 'Suppose there is a solution, and choose one with $z$ as small as possible. Work mod $3$: squares are $0$ or $1$, so $x^2 + y^2 \\equiv 0$ forces both $x^2, y^2 \\equiv 0$.', tex: '3 \\mid x, \\quad 3 \\mid y'},
        {text: 'Write $x = 3a$, $y = 3b$. Then $9(a^2 + b^2) = 3z^2$, so $3 \\mid z^2$ and $3 \\mid z$; write $z = 3c$.', tex: 'a^2 + b^2 = 3c^2'},
        {text: '$(a, b, c)$ is another positive solution with $c < z$, contradicting the choice of $z$. So no solution exists.'}
      ],
      answer: '$0$ triples'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '“By Fermat, $14^6 \\equiv 1 \\pmod 7$.”',
      right: '$7 \\mid 14$, so $14^6 \\equiv 0 \\pmod 7$. Fermat’s $a^{p-1} \\equiv 1$ needs $p \\nmid a$; the version $a^p \\equiv a$ holds for all $a$.',
      why: 'The proof cancels by $a$, which is impossible when $a \\equiv 0$.'
    },
    {
      wrong: 'Using $a^{n-1} \\equiv 1 \\pmod n$ for composite $n$: “$2^8 \\equiv 1 \\pmod 9$”.',
      right: 'For composite $n$ use Euler with $\\varphi(n)$: $\\varphi(9) = 6$ and $2^6 = 64 \\equiv 1$, while $2^8 \\equiv 4 \\pmod 9$.',
      why: 'Fermat’s theorem is about primes. The exponent that always works is $\\varphi(n)$, which is $n - 1$ only when $n$ is prime.'
    },
    {
      wrong: 'Assuming the order of $a$ mod $p$ is $p - 1$, so “$2^n \\equiv 1 \\pmod 7$ first when $n = 6$”.',
      right: 'The order divides $p - 1$ but can be smaller: $2^3 = 8 \\equiv 1 \\pmod 7$, so the order is $3$.',
      why: 'Fermat only says $a^{p-1} \\equiv 1$; a smaller power might already be $1$. Always test the divisors of $p - 1$.'
    },
    {
      wrong: '$\\varphi(12) = \\varphi(2) \\cdot \\varphi(6) = 1 \\cdot 2 = 2$.',
      right: 'Split into coprime parts: $\\varphi(12) = \\varphi(4)\\varphi(3) = 2 \\cdot 2 = 4$ (the numbers $1, 5, 7, 11$).',
      why: '$\\varphi$ is multiplicative only over coprime factors, and $\\gcd(2, 6) = 2$.'
    },
    {
      wrong: 'Using Wilson for a composite modulus: “$5! \\equiv -1 \\pmod 6$”.',
      right: '$5! = 120 \\equiv 0 \\pmod 6$. For composite $n > 4$, $(n - 1)! \\equiv 0 \\pmod n$.',
      why: 'Wilson’s proof pairs every residue with an inverse, which fails when residues share a factor with $n$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$101$ is prime. What is the remainder when $2^{100}$ is divided by $101$?',
      answer: {type: 'number', value: 1},
      hint: 'This is exactly the situation of Fermat’s little theorem.',
      solution: ['$101$ is prime and $101 \\nmid 2$.', 'By Fermat, $2^{101 - 1} = 2^{100} \\equiv 1 \\pmod{101}$.', 'The remainder is $1$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the remainder when $5^{2026}$ is divided by $7$?',
      answer: {type: 'number', value: 2},
      hint: 'Fermat gives $5^6 \\equiv 1 \\pmod 7$. Reduce the exponent mod $6$.',
      solution: ['$5^6 \\equiv 1 \\pmod 7$, and $2026 = 6 \\times 337 + 4$.', '$5^{2026} \\equiv 5^4 = 625 \\pmod 7$.', '$625 = 7 \\times 89 + 2$, so the remainder is $2$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'How many of the integers $1, 2, \\dots, 100$ are coprime to $100$?',
      answer: {type: 'number', value: 40},
      hint: 'This is $\\varphi(100)$. Remove the multiples of $2$ and of $5$.',
      solution: ['$100 = 2^2 \\cdot 5^2$, so a number is coprime to $100$ when it is divisible by neither $2$ nor $5$.', '$\\varphi(100) = 100 \\left(1 - \\tfrac12\\right)\\left(1 - \\tfrac15\\right) = 40$.', '(Inclusion–exclusion agrees: $100 - 50 - 20 + 10 = 40$.)']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'What is the remainder when $10!$ is divided by $11$?',
      answer: {type: 'number', value: 10},
      hint: '$11$ is prime: Wilson’s theorem.',
      solution: ['By Wilson, $(11 - 1)! \\equiv -1 \\pmod{11}$.', '$-1 \\equiv 10$, so the remainder is $10$.', '(Check: $10! = 3\\,628\\,800 = 11 \\times 329\\,890 + 10$.)']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'How many fractions $\\tfrac{k}{60}$ with $1 \\le k \\le 60$ are already in lowest terms?',
      answer: {type: 'number', value: 16},
      hint: '$\\tfrac{k}{60}$ is in lowest terms exactly when $\\gcd(k, 60) = 1$.',
      solution: ['We need $\\varphi(60)$.', '$60 = 2^2 \\cdot 3 \\cdot 5$, so $\\varphi(60) = 60 \\cdot \\tfrac12 \\cdot \\tfrac23 \\cdot \\tfrac45 = 16$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'What are the last two digits of $7^{7^7}$, where the exponent is $7^7$?',
      answer: {type: 'number', value: 43},
      hint: 'Find the order of $7$ modulo $100$; then you only need the exponent $7^7$ modulo that order.',
      solution: ['$7^2 = 49$, $7^4 = 2401 \\equiv 1 \\pmod{100}$, so the order of $7$ is $4$.', 'So we need $7^7 \\bmod 4$: $7 \\equiv -1$, so $7^7 \\equiv -1 \\equiv 3 \\pmod 4$.', '$7^{7^7} \\equiv 7^3 = 343$, so the last two digits are $43$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'What is the smallest positive integer $n$ for which $3^n - 1$ is divisible by $31$?',
      answer: {type: 'number', value: 30},
      hint: 'The order of $3$ mod $31$ divides $30$. It is enough to test $30/2$, $30/3$ and $30/5$.',
      solution: ['The order divides $30$; if it were less than $30$ it would divide $15$, $10$ or $6$.', '$3^5 = 243 \\equiv -5$, so $3^{10} \\equiv 25 \\equiv -6$ and $3^{15} \\equiv (-6)(-5) = 30 \\equiv -1$; also $3^6 = 729 \\equiv 16$. None is $1$.', 'So the order is $30$, and $n = 30$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'What is the remainder when $1^6 + 2^6 + 3^6 + \\dots + 100^6$ is divided by $7$?',
      answer: {type: 'number', value: 2},
      hint: 'By Fermat, $k^6 \\equiv 1 \\pmod 7$ unless $7 \\mid k$.',
      solution: ['For $7 \\nmid k$, $k^6 \\equiv 1$; for $7 \\mid k$, $k^6 \\equiv 0$.', 'Among $1$ to $100$ there are $14$ multiples of $7$, so the sum is $\\equiv 100 - 14 = 86$.', '$86 = 7 \\times 12 + 2$, so the remainder is $2$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The decimal expansion of $\\tfrac{1}{37}$ repeats in blocks of $n$ digits. What is the smallest such $n$?',
      answer: {type: 'number', value: 3},
      hint: 'You need the smallest $n$ with $37 \\mid 10^n - 1$.',
      solution: ['The block length is $\\operatorname{ord}_{37}(10)$.', '$10 - 1 = 9$ and $10^2 - 1 = 99$ are not multiples of $37$, but $999 = 27 \\times 37$.', 'So $n = 3$, and indeed $\\tfrac{1}{37} = 0.\\overline{027}$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'What is the remainder when $2026^{2026}$ is divided by $11$?',
      answer: {type: 'number', value: 9},
      hint: 'Reduce the base mod $11$ and the exponent mod $10$.',
      solution: ['$2026 = 11 \\times 184 + 2$, so the base is $\\equiv 2$.', 'By Fermat $2^{10} \\equiv 1$, and $2026 \\equiv 6 \\pmod{10}$, so $2026^{2026} \\equiv 2^6 = 64$.', '$64 = 55 + 9$: the remainder is $9$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'What is the largest integer $k$ such that $2^k$ divides $50!$?',
      answer: {type: 'number', value: 47},
      hint: 'Use Legendre’s formula, or its digit form with $50$ written in binary.',
      solution: ['$\\lfloor 50/2 \\rfloor + \\lfloor 50/4 \\rfloor + \\lfloor 50/8 \\rfloor + \\lfloor 50/16 \\rfloor + \\lfloor 50/32 \\rfloor = 25 + 12 + 6 + 3 + 1 = 47$.', 'Check with the digit form: $50 = 110010_2$ has digit sum $3$, and $50 - 3 = 47$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'For how many integers $n$ with $1 \\le n \\le 100$ is $2^n - 1$ divisible by $7$?',
      answer: {type: 'number', value: 33},
      hint: 'Find the order of $2$ modulo $7$, then use $a^n \\equiv 1 \\iff \\operatorname{ord} \\mid n$.',
      solution: ['$2^3 = 8 \\equiv 1 \\pmod 7$ and $2^1, 2^2 \\not\\equiv 1$, so $\\operatorname{ord}_7(2) = 3$.', '$7 \\mid 2^n - 1$ exactly when $3 \\mid n$.', 'There are $\\lfloor 100/3 \\rfloor = 33$ such $n$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$97$ is prime. What is the remainder when $94!$ is divided by $97$?',
      answer: {type: 'number', value: 48},
      hint: 'Start from Wilson, $96! \\equiv -1$, and peel off the factors $96$ and $95$.',
      solution: ['$96! = 94! \\cdot 95 \\cdot 96 \\equiv 94! \\cdot (-2)(-1) = 2 \\cdot 94! \\pmod{97}$.', 'Wilson gives $2 \\cdot 94! \\equiv -1 \\equiv 96$, so $94! \\equiv 48$ (as $2 \\times 48 = 96$).', 'The remainder is $48$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Find the sum of all primes $p$ for which $p$ divides $2^p + 1$.',
      answer: {type: 'number', value: 3},
      hint: 'Fermat in the form $2^p \\equiv 2 \\pmod p$.',
      solution: ['For every prime $p$, $2^p \\equiv 2 \\pmod p$, so $2^p + 1 \\equiv 3 \\pmod p$.', 'So $p \\mid 2^p + 1$ exactly when $p \\mid 3$, that is $p = 3$; indeed $2^3 + 1 = 9$.', 'The sum is $3$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'What is the largest integer $k$ such that $2^k$ divides $\\dbinom{100}{50}$?',
      answer: {type: 'number', value: 3},
      hint: '$v_2\\binom{100}{50} = v_2(100!) - 2v_2(50!)$. Use the digit form of Legendre’s formula.',
      solution: ['$v_2(n!) = n - s_2(n)$. In binary $100 = 1100100_2$ and $50 = 110010_2$, both with digit sum $3$.', '$v_2\\binom{100}{50} = (100 - 3) - 2(50 - 3) = 97 - 94 = 3$.', 'Equivalently, adding $50 + 50$ in binary produces $3$ carries (Kummer’s theorem).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'How many triples of positive integers $(x, y, z)$ with $x, y, z \\le 100$ satisfy $x^2 + y^2 = 3z^2$?',
      answer: {type: 'number', value: 0},
      hint: 'Look at the equation mod $3$, and then think about the smallest solution.',
      solution: ['Squares mod $3$ are $0$ or $1$, so $x^2 + y^2 \\equiv 0$ forces $3 \\mid x$ and $3 \\mid y$. Then $9 \\mid 3z^2$, so $3 \\mid z$.', 'Dividing by $3$ gives a smaller positive solution $(\\tfrac x3, \\tfrac y3, \\tfrac z3)$; repeating this forever is impossible (infinite descent).', 'So there are no positive solutions at all, and the answer is $0$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The number $11\\ldots1$ consists of $n$ ones. What is the smallest $n$ for which it is divisible by $91$?',
      answer: {type: 'number', value: 6},
      hint: 'The number is $\\tfrac{10^n - 1}{9}$, and $91 = 7 \\times 13$ is coprime to $9$.',
      solution: ['Since $\\gcd(9, 91) = 1$, $91 \\mid \\tfrac{10^n - 1}{9}$ exactly when $91 \\mid 10^n - 1$, that is when both $\\operatorname{ord}_7(10)$ and $\\operatorname{ord}_{13}(10)$ divide $n$.', 'Mod $7$: $10 \\equiv 3$ has order $6$. Mod $13$: $10^3 = 1000 \\equiv -1$, so $10$ has order $6$.', 'So $n = \\operatorname{lcm}(6, 6) = 6$: $111\\,111 = 91 \\times 1221$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'What is the largest integer $k$ such that $6^k$ divides $100!$?',
      answer: {type: 'number', value: 48},
      hint: '$6^k = 2^k 3^k$. Which prime is scarcer in $100!$?',
      solution: ['$v_3(100!) = 33 + 11 + 3 + 1 = 48$ (or: $100 = 10201_3$ has digit sum $4$, and $\\tfrac{100 - 4}{2} = 48$).', '$v_2(100!) = 97$, which is larger.', 'So $k = \\min(97, 48) = 48$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Fermat: a^n mod p
      id: 'g-fermat', level: 1,
      make(r) {
        const p = r.pick(PRIMES.slice(0, 12));
        let a;
        do { a = r.int(2, 60); } while (a % p === 0);
        const e = r.int(1, 3), n = (p - 1) * r.int(Math.ceil(100 / (p - 1)), Math.floor(5000 / (p - 1))) + e, ans = powMod(a, n, p);
        const base = a % p;
        return {calc: false,
          prompt: `What is the remainder when $${a}^{${n}}$ is divided by $${p}$?`,
          answer: {type: 'number', value: ans},
          hint: `$${p}$ is prime. Fermat’s little theorem lets you reduce the exponent modulo $${p - 1}$.`,
          solution: [`$${p} \\nmid ${a}$, so $${a}^{${p - 1}} \\equiv 1 \\pmod{${p}}$${base !== a ? `, and $${a} \\equiv ${base}$` : ''}.`,
            e ? `$${n} = ${p - 1} \\times ${Math.floor(n / (p - 1))} + ${e}$, so $${a}^{${n}} \\equiv ${base}^{${e}} \\pmod{${p}}$.` : `$${n}$ is a multiple of $${p - 1}$, so $${a}^{${n}} \\equiv 1$.`,
            e ? `$${base}^{${e}} = ${base ** e}${base ** e >= p ? ` \\equiv ${ans}` : ''} \\pmod{${p}}$, so the remainder is $${ans}$.` : 'So the remainder is $1$.']};
      }
    },
    {
      // Euler's φ
      id: 'g-phi', level: 1,
      make(r) {
        let n;
        do { n = [2, 3, 5, 7, 11, 13].reduce((acc, p) => acc * (r.chance(0.45) ? p ** r.int(1, p < 5 ? 3 : 1) : 1), 1); } while (n < 20 || n > 3000 || fact(n).length < 2);
        const f = phi(n), kind = r.int(0, 2);
        const prompt = kind === 0 ? `Find $\\varphi(${n})$, the number of integers from $1$ to $${n}$ that are coprime to $${n}$.`
          : kind === 1 ? `How many of the fractions $\\tfrac{1}{${n}}, \\tfrac{2}{${n}}, \\dots, \\tfrac{${n}}{${n}}$ are in lowest terms?`
            : `How many integers $k$ with $1 \\le k \\le ${n}$ have $\\gcd(k, ${n}) = 1$?`;
        return {calc: false, prompt, answer: {type: 'number', value: f},
          hint: 'Factorise, then multiply $n$ by $\\left(1 - \\tfrac1p\\right)$ for each prime $p$ dividing $n$.',
          solution: [`$${n} = ${ftex(n)}$.`, `$\\varphi(${n}) = ${n} ${fact(n).map(([p]) => `\\left(1 - \\tfrac1{${p}}\\right)`).join('')} = ${fact(n).map(([p, e]) => `${p ** (e - 1) * (p - 1)}`).join(' \\cdot ')}$.`, `$= ${f}$.`]};
      }
    },
    {
      // Towers: a^(b^c) mod p
      id: 'g-tower', level: 2,
      make(r) {
        const p = r.pick([7, 11, 13, 17, 19]);
        let a;
        do { a = r.int(2, 12); } while (a % p === 0 || a % p === 1);
        const b = r.int(2, 9), c = r.int(2, 9);
        const d = order(a, p), e = powMod(b, c, d), ans = powMod(a, e, p);
        return {calc: false,
          prompt: `What is the remainder when $${a}^{${b}^{${c}}}$ is divided by $${p}$? (The exponent is $${b}^{${c}}$.)`,
          answer: {type: 'number', value: ans},
          hint: `Find the order of $${a}$ mod $${p}$ (it divides $${p - 1}$), then reduce the exponent $${b}^{${c}}$ modulo that order.`,
          solution: [`The powers of $${a}$ mod $${p}$ first return to $1$ at exponent $${d}$, so $\\operatorname{ord}_{${p}}(${a}) = ${d}$${d === p - 1 ? '' : `, a divisor of $${p - 1}$`}.`,
            d === 1 ? 'So every power is $1$.' : `So only $${b}^{${c}} \\bmod ${d}$ matters, and $${b}^{${c}} \\equiv ${e} \\pmod{${d}}$.`,
            `$${a}^{${e}} \\equiv ${ans} \\pmod{${p}}$, so the remainder is $${ans}$.`]};
      }
    },
    {
      // Wilson: (p − k)! mod p
      id: 'g-wilson', level: 2,
      make(r) {
        const p = r.pick(PRIMES.slice(2)), k = r.pick([1, 2, 2, 3, 3, 4]);
        let f = 1; for (let i = 2; i <= p - k; i++) f = (f * i) % p;
        const tail = Array.from({length: k - 1}, (_, i) => p - k + 1 + i);
        const tailMod = tail.reduce((acc, x) => (acc * x) % p, 1);
        const signTex = tail.map(x => `(${x - p})`).join('');
        return {calc: false,
          prompt: `$${p}$ is prime. What is the remainder when $${p - k}!$ is divided by $${p}$?`,
          answer: {type: 'number', value: f},
          hint: k === 1 ? 'Wilson’s theorem.' : `Wilson gives $${p - 1}! \\equiv -1$. Write $${p - 1}!$ as $${p - k}!$ times the last few factors, and replace each by a small negative number.`,
          solution: k === 1 ? [`By Wilson, $${p - 1}! \\equiv -1 \\pmod{${p}}$.`, `So the remainder is $${p - 1}$.`]
            : [`$${p - 1}! = ${p - k}! \\cdot ${tail.join(' \\cdot ')} \\equiv ${p - k}! \\cdot ${signTex}${k > 2 ? ` \\equiv ${p - k}! \\cdot ${tailMod}` : ''} \\pmod{${p}}$.`,
              `Wilson: $${p - k}! \\cdot ${tailMod} \\equiv -1 \\equiv ${p - 1}$.`,
              tailMod === 1 ? `So $${p - k}! \\equiv ${p - 1}$.` : `The inverse of $${tailMod}$ mod $${p}$ is $${inverse(tailMod, p)}$, so $${p - k}! \\equiv ${p - 1} \\times ${inverse(tailMod, p)} \\equiv ${f}$.`]};
      }
    },
    {
      // Order of a mod p
      id: 'g-order', level: 2,
      make(r) {
        const p = r.pick(PRIMES.slice(1, 9));
        let a;
        do { a = r.int(2, p - 2); } while (order(a, p) === p - 1 && r.chance(0.4));
        const d = order(a, p);
        const divs = factors(p - 1);
        const qs = [...new Set(primeFactors(p - 1))];
        return {calc: false,
          prompt: r.chance(0.5) ? `What is the smallest positive integer $n$ such that $${a}^n \\equiv 1 \\pmod{${p}}$?` : `What is the smallest positive integer $n$ for which $${p}$ divides $${a}^n - 1$?`,
          answer: {type: 'number', value: d},
          hint: `The order of $${a}$ divides $${p} - 1 = ${p - 1}$. Test only the divisors of $${p - 1}$.`,
          solution: [`By Fermat $${a}^{${p - 1}} \\equiv 1$, so the order divides $${p - 1}$: it is one of $${divs.join(', ')}$.`,
            d === p - 1 ? `Checking the largest proper candidates $${qs.map(q => (p - 1) / q).join(', ')}$ gives $${qs.map(q => `${a}^{${(p - 1) / q}} \\equiv ${powMod(a, (p - 1) / q, p)}`).join(', \\; ')}$, none equal to $1$.`
              : `Testing them in order, $${divs.filter(x => x < d).map(x => `${a}^{${x}} \\equiv ${powMod(a, x, p)}`).join(', \\; ')}$, and $${a}^{${d}} \\equiv 1$.`,
            `So the order is $${d}$.`]};
      }
    },
    {
      // Valuations of factorials (digit form) and of central binomials
      id: 'g-valuation', level: 3,
      make(r) {
        const kind = r.int(0, 2);
        if (kind < 2) {
          const p = r.pick([2, 2, 3, 5]), n = r.int(30, 600);
          const ds = baseDigits(n, p), s = ds.reduce((x, y) => x + y, 0), v = (n - s) / (p - 1);
          return {calc: false,
            prompt: kind === 0 ? `What is the largest integer $k$ such that $${p}^k$ divides $${n}!$?` : `How many factors of $${p}$ are there in the prime factorisation of $${n}!$?`,
            answer: {type: 'number', value: v},
            hint: `Use Legendre’s formula, or its digit form $v_p(n!) = \\tfrac{n - s_p(n)}{p - 1}$ with $n$ written in base $${p}$.`,
            solution: [`In base $${p}$, $${n} = ${ds.join('')}_{${p}}$, with digit sum $${s}$.`, `$v_{${p}}(${n}!) = \\dfrac{${n} - ${s}}{${p - 1}} = ${v}$.`, `(Legendre’s sum agrees: $${(() => { const t = []; for (let q = p; q <= n; q *= p) t.push(Math.floor(n / q)); return t.join(' + '); })()} = ${legendre(n, p)}$.)`]};
        }
        const n = r.int(10, 400), ds = baseDigits(n, 2), s = ds.reduce((x, y) => x + y, 0);
        return {calc: false,
          prompt: `What is the largest integer $k$ such that $2^k$ divides $\\dbinom{${2 * n}}{${n}}$?`,
          answer: {type: 'number', value: s},
          hint: '$v_2\\binom{2n}{n} = v_2((2n)!) - 2v_2(n!)$, and $v_2(m!) = m - s_2(m)$.',
          solution: [`$v_2(m!) = m - s_2(m)$, and doubling a number does not change its binary digit sum: $s_2(${2 * n}) = s_2(${n}) = ${s}$ (as $${n} = ${ds.join('')}_2$).`,
            `$v_2\\binom{${2 * n}}{${n}} = (${2 * n} - ${s}) - 2(${n} - ${s}) = ${s}$.`, `So $k = ${s}$ (the number of carries when adding $${n} + ${n}$ in binary).`]};
      }
    },
    {
      // Decimal period of 1/p = ord_p(10)
      id: 'g-period', level: 3,
      make(r) {
        const p = r.pick([7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89, 97, 101]);
        const d = order(10, p), q = r.chance(0.5);
        const divs = factors(p - 1);
        return {calc: false,
          prompt: q ? `The decimal expansion of $\\tfrac{1}{${p}}$ is eventually a repeating block of digits. How long is the shortest repeating block?`
            : `What is the smallest positive integer $n$ such that the number $99\\ldots9$ made of $n$ nines is divisible by $${p}$?`,
          answer: {type: 'number', value: d},
          hint: `Both questions ask for the smallest $n$ with $${p} \\mid 10^n - 1$, the order of $10$ mod $${p}$. It divides $${p - 1}$.`,
          solution: [`${q ? `A block of length $n$ means $${p} \\mid 10^n - 1$, so` : '$99\\ldots9 = 10^n - 1$, so'} we need $\\operatorname{ord}_{${p}}(10)$, a divisor of $${p - 1}$: one of $${divs.join(', ')}$.`,
            `Testing: ${divs.filter(x => x <= d).slice(-4).map(x => `$10^{${x}} \\equiv ${powMod(10, x, p)}$`).join(', ')}.`,
            `So the answer is $${d}$.`]};
      }
    },
    {
      // Sums of powers mod p via Fermat
      id: 'g-power-sum', level: 2,
      make(r) {
        const p = r.pick([5, 7, 11, 13]), N = r.int(30, 300), pFirst = r.chance(0.5);
        let ans, sol;
        if (pFirst) {
          const m = Math.floor(N / p);
          ans = mod(N - m, p);
          sol = [`For $${p} \\nmid k$, Fermat gives $k^{${p - 1}} \\equiv 1$; multiples of $${p}$ give $0$.`, `There are $${m}$ multiples of $${p}$ up to $${N}$, so the sum is $\\equiv ${N} - ${m} = ${N - m}$.`, `$${N - m} \\equiv ${ans} \\pmod{${p}}$.`];
        } else {
          const S = N * (N + 1) / 2;
          ans = S % p;
          sol = [`Fermat in the form $k^{${p}} \\equiv k \\pmod{${p}}$ holds for every $k$.`, `So the sum is $\\equiv 1 + 2 + \\dots + ${N} = \\tfrac{${N} \\cdot ${N + 1}}{2} = ${S}$.`, `$${S} \\equiv ${ans} \\pmod{${p}}$.`];
        }
        const e = pFirst ? p - 1 : p;
        return {calc: false,
          prompt: `What is the remainder when $1^{${e}} + 2^{${e}} + 3^{${e}} + \\dots + ${N}^{${e}}$ is divided by $${p}$?`,
          answer: {type: 'number', value: ans},
          hint: `Use Fermat’s little theorem for the prime $${p}$ on each term.`,
          solution: sol};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'A shuffle that proves Fermat',
        layout: 'split',
        figure: CLOCK_VIEW,
        beats: [
          {say: 'Here are the remainders modulo seven, round a clock. Multiply each non-zero one by three, and watch where it goes.',
            do: [{title: 'Fermat’s little theorem'}, {draw: clockItems(7)}]},
          {say: 'One goes to three. Two goes to six. Three goes to two, four to five, five to one, and six to four.',
            do: [{draw: [hop(7, 1, 3, 'yellow', 'a1'), hop(7, 2, 6, 'yellow', 'a2'), hop(7, 3, 2, 'yellow', 'a3'), hop(7, 4, 5, 'yellow', 'a4'), hop(7, 5, 1, 'yellow', 'a5'), hop(7, 6, 4, 'yellow', 'a6')]},
              {math: '3, 6, 2, 5, 1, 4', id: 'a'}]},
          {say: 'Every remainder is hit exactly once. Multiplying by three just shuffles one to six. So the product of all of them is unchanged.',
            do: [{math: '(3 \\cdot 1)(3 \\cdot 2) \\cdots (3 \\cdot 6) \\equiv 1 \\cdot 2 \\cdots 6', id: 'b'}]},
          {say: 'The left side is three to the six, times six factorial. Cancel six factorial, which is coprime to seven, and three to the six is one.',
            do: [{math: '3^6 \\cdot 6! \\equiv 6! \\;\\Rightarrow\\; 3^6 \\equiv 1 \\pmod 7', id: 'c'}, {box: 'c'}]},
          {say: 'The same shuffle works for any prime p and any a not divisible by p. That is Fermat’s little theorem.',
            do: [{clear: 'board'}, {math: 'a^{p - 1} \\equiv 1 \\pmod p \\quad (p \\nmid a)', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Fermat at work',
        layout: 'board',
        beats: [
          {say: 'Find three to the 2026, modulo thirteen. Fermat says three to the twelve is one, so cut the exponent by twelve. 2026 leaves ten.',
            do: [{title: 'Cutting exponents'}, {math: '3^{12} \\equiv 1, \\quad 2026 = 12 \\times 168 + 10', id: 'a'}]},
          {say: 'But look closer. Three cubed is 27, which is one more than 26. So three already returns to one after three steps.',
            do: [{math: '3^3 = 27 \\equiv 1 \\pmod{13}', id: 'b'}]},
          {say: 'That smallest exponent is called the order. Here it is three, and 2026 leaves one when divided by three. So the answer is three.',
            do: [{math: '3^{2026} = (3^3)^{675} \\cdot 3 \\equiv 3', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'Euler and last digits',
        layout: 'board',
        beats: [
          {say: 'For a modulus that is not prime, use Euler’s phi function: how many numbers up to n are coprime to n. For a hundred, remove the multiples of two and of five, leaving forty.',
            do: [{title: 'Euler’s theorem'}, {math: '\\varphi(100) = 100 \\cdot \\tfrac12 \\cdot \\tfrac45 = 40', id: 'a'}]},
          {say: 'Euler’s theorem: if a is coprime to n, then a to the phi of n is one. So thirteen to the forty is one, modulo 100.',
            do: [{math: '13^{40} \\equiv 1 \\pmod{100}', id: 'b'}]},
          {say: 'For thirteen to the 2026, cut the exponent by forty, leaving 26. Then square repeatedly, keeping two digits each time.',
            do: [{clear: 'board'}, {math: '13^{2026} \\equiv 13^{26}', id: 'c'}, {math: '13^2 \\equiv 69, \\; 13^4 \\equiv 61, \\; 13^8 \\equiv 21, \\; 13^{16} \\equiv 41', id: 'd'}]},
          {say: 'Twenty six is sixteen plus eight plus two. Multiply 41, 21 and 69, keeping two digits. The last two digits are zero nine.',
            do: [{math: '41 \\cdot 21 \\cdot 69 \\equiv 9 \\pmod{100}', id: 'e'}, {box: 'e'}]}
        ]
      },
      {
        chapter: 'Orders and decimals',
        layout: 'board',
        beats: [
          {say: 'The order of a is the first power that gives one. The key fact: a to the k is one exactly when the order divides k. So the order always divides p minus one.',
            do: [{title: 'The order'}, {math: 'a^k \\equiv 1 \\iff \\operatorname{ord}(a) \\mid k', id: 'a'}]},
          {say: 'Why does one over 41 repeat every five digits? A block of length n means 41 divides ten to the n, minus one. So we want the order of ten.',
            do: [{math: '\\tfrac{1}{41} = 0.\\overline{02439}', id: 'b'}]},
          {say: 'The order divides forty, so only test one, two, four, five and so on. Ten to the five is 100000, which is 41 times 2439, plus one. So the order is five.',
            do: [{math: '10^5 - 1 = 99\\,999 = 41 \\times 2439', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. What is the smallest n with two to the n congruent to one, modulo 31?',
            do: [{clear: 'board'}, {try: 'Smallest $n$ with $2^n \\equiv 1 \\pmod{31}$?', seconds: 7}]},
          {say: 'Two to the five is 32, which is one more than 31. And the order divides thirty, so check one, two, three first: none work. The answer is five.',
            do: [{answer: '$2^5 = 32 \\equiv 1$, so $n = 5$'}]}
        ]
      },
      {
        chapter: 'Wilson’s theorem',
        layout: 'split',
        figure: CLOCK_VIEW,
        beats: [
          {say: 'Now multiply all the non-zero remainders modulo eleven: ten factorial. Pair each number with its inverse, the number it multiplies to one.',
            do: [{title: 'Pairing inverses'}, {draw: clockItems(11)}, {math: '10! \\bmod 11', id: 'a'}]},
          {say: 'Two pairs with six, since twelve is one. Three with four. Five with nine. Seven with eight.',
            do: [{draw: [hop(11, 2, 6, 'yellow', 'w1', false), hop(11, 3, 4, 'green', 'w2', false), hop(11, 5, 9, 'pink', 'w3', false), hop(11, 7, 8, 'orange', 'w4', false)]},
              {math: '2 \\cdot 6 \\equiv 3 \\cdot 4 \\equiv 5 \\cdot 9 \\equiv 7 \\cdot 8 \\equiv 1', id: 'b'}]},
          {say: 'Only one and ten are left, because they are their own inverses. So ten factorial is just one times ten, which is minus one.',
            do: [{highlight: 'k1'}, {highlight: 'k10'}, {math: '10! \\equiv 1 \\cdot 10 \\equiv -1 \\pmod{11}', id: 'c'}, {box: 'c'}]},
          {say: 'For any prime, p minus one factorial is minus one. So 2027 being prime, 2026 factorial is minus one, and peeling off the factor 2026, which is minus one, leaves 2025 factorial equal to one.',
            do: [{clear: 'board'}, {math: '(p - 1)! \\equiv -1 \\pmod p', id: 'd'}, {math: '2025! \\cdot (-1) \\equiv -1 \\;\\Rightarrow\\; 2025! \\equiv 1 \\pmod{2027}', id: 'e'}]}
        ]
      },
      {
        chapter: 'Counting prime factors',
        layout: 'board',
        beats: [
          {say: 'How many factors of two are in 100 factorial? Legendre’s formula adds 100 over two, over four, over eight and so on.',
            do: [{title: 'Valuations'}, {math: '50 + 25 + 12 + 6 + 3 + 1 = 97', id: 'a'}]},
          {say: 'There is a slicker way. Write 100 in binary. It has three ones. Then the count is 100 minus three, which is 97.',
            do: [{math: '100 = 1100100_2, \\quad v_2(100!) = 100 - 3 = 97', id: 'b'}, {box: 'b'}]},
          {say: 'In general, for a prime p, take n minus its digit sum in base p, and divide by p minus one.',
            do: [{math: 'v_p(n!) = \\dfrac{n - s_p(n)}{p - 1}', id: 'c'}]},
          {say: 'Your turn. How many factors of three are in 100 factorial? In base three, 100 is one, zero, two, zero, one.',
            do: [{clear: 'board'}, {math: '100 = 10201_3', id: 'd'}, {try: 'Find $v_3(100!)$.', seconds: 7}]},
          {say: 'The digit sum is four. So it is 100 minus four, over two, which is 48.',
            do: [{answer: '$\\tfrac{100 - 4}{2} = 48$'}]}
        ]
      },
      {
        chapter: 'Infinite descent',
        layout: 'board',
        beats: [
          {say: 'Can x squared plus y squared equal three z squared in positive integers? Suppose so, and pick the solution with the smallest z.',
            do: [{title: 'Fermat’s infinite descent'}, {math: 'x^2 + y^2 = 3z^2', id: 'a'}]},
          {say: 'Modulo three, squares are zero or one. For the sum to be zero, both must be zero, so three divides x and three divides y.',
            do: [{math: 'x^2 + y^2 \\equiv 0 \\pmod 3 \\;\\Rightarrow\\; 3 \\mid x, \\; 3 \\mid y', id: 'b'}]},
          {say: 'Then nine divides three z squared, so three divides z. Dividing everything by three gives a solution with a smaller z. That contradicts our choice, so there are no solutions.',
            do: [{math: '\\left(\\tfrac x3, \\tfrac y3, \\tfrac z3\\right) \\text{ is a smaller solution}', id: 'c'}, {text: 'Contradiction: no positive solutions.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, Fermat needs p not dividing a. Fourteen to the six is zero modulo seven, not one.',
            do: [{title: 'Watch out'}, {math: '14^6 \\equiv 0 \\pmod 7', id: 'a'}]},
          {say: 'Second, for a composite modulus the exponent is phi of n, not n minus one. Two to the eight is four modulo nine, but two to the six is one.',
            do: [{math: '2^8 \\equiv 4, \\quad 2^{\\varphi(9)} = 2^6 \\equiv 1 \\pmod 9', id: 'b'}]},
          {say: 'Third, the order divides p minus one but can be smaller. Always test the divisors.',
            do: [{math: '\\operatorname{ord}_7(2) = 3, \\text{ not } 6', id: 'c'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Fermat: a to the p minus one is one, modulo a prime. Euler: a to the phi of n is one, when a is coprime to n.',
            do: [{title: 'Recap'}, {list: ['$a^{p-1} \\equiv 1 \\pmod p$', '$a^{\\varphi(n)} \\equiv 1 \\pmod n$']}]},
          {say: 'The order is the first power giving one, and it divides p minus one. Wilson: p minus one factorial is minus one.',
            do: [{list: ['$\\operatorname{ord}_p(a) \\mid p - 1$', '$(p - 1)! \\equiv -1 \\pmod p$']}]},
          {say: 'Count prime factors of factorials with Legendre, and use descent to rule out solutions. Now try the practice questions.',
            do: [{list: ['$v_p(n!) = \\tfrac{n - s_p(n)}{p - 1}$', 'Smallest solution, then a smaller one']}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
