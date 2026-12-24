// Number theory with sequences (Vertex advanced tier): sequences modulo m are periodic (pigeonhole on pairs of
// consecutive terms), Pisano periods of the Fibonacci numbers, last digits of recursive sequences, which
// Fibonacci numbers are divisible by 2, 3, 5, the Euclidean algorithm and gcd(F_m, F_n) = F_gcd(m, n), the gcd of
// neighbouring terms of n^2 + k, power sums a^n + b^n modulo m, iterated digit sums (digital roots), and the
// fixed divisors of n^k − n from Fermat's little theorem. Contest style, no calculator.
import {gcd, lcm} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const mod = (a, m) => ((a % m) + m) % m;
function powMod(b, e, m) {
  let r = 1 % m, x = mod(b, m), k = e;
  while (k > 0) { if (k & 1) r = (r * x) % m; x = (x * x) % m; k = Math.floor(k / 2); }
  return r;
}
/** Fibonacci number F_n (F_1 = F_2 = 1), exact for n ≤ 78. */
const fib = n => { let a = 0, b = 1; for (let i = 0; i < n; i++) [a, b] = [b, a + b]; return a; };
/** Terms x_1, x_2, … of x_{n+2} = (x_{n+1} + x_n) mod m, and the period of the pair (x_1, x_2). */
function pairCycle(x1, x2, m) {
  const out = [x1, x2];
  for (let i = 0; i < 400; i++) {
    out.push((out[out.length - 1] + out[out.length - 2]) % m);
    const L = out.length - 2;
    if (out[L] === x1 && out[L + 1] === x2) return {terms: out.slice(0, L), L};
  }
  return {terms: out, L: null};
}
const pisano = m => pairCycle(1 % m, 1 % m, m).L;
/** Position 1..L in a cycle of length L that index n lands on. */
const posIn = (n, L) => ((n - 1) % L) + 1;
/** TeX for reducing an index N by a period L (a multiple of L lands on the last position, L). */
const idx = (N, L) => (N % L === 0 ? `$${N} = ${L} \\times ${N / L}$ is a whole number of periods`
  : `$${N} = ${L} \\times ${Math.floor(N / L)} + ${N % L}$`);
/** Multiplicative order-style cycle of a mod m: a, a², … until it repeats (a coprime to m). */
function powCycle(a, m) {
  const out = [];
  let x = mod(a, m);
  for (let i = 0; i < 200; i++) { out.push(x); x = (x * a) % m; if (x === mod(a, m)) break; }
  return out;
}
const digitalRoot = n => (n % 9 === 0 ? 9 : n % 9);
const th = n => (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const SUP = {2: 'two', 3: 'three', 4: 'four', 5: 'five', 6: 'six', 7: 'seven', 8: 'eight', 9: 'nine', 10: 'ten', 11: 'eleven'};

// The Fibonacci remainders mod 3 round a circle (period 8).
const RING = [1, 1, 2, 0, 2, 2, 1, 0];
const ANCH = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
const ringAt = (i, R = 2.3) => { const a = (90 - 45 * i) * Math.PI / 180; return [Math.round(R * Math.cos(a) * 100) / 100, Math.round(R * Math.sin(a) * 100) / 100]; };
const RING_ITEMS = RING.map((v, i) => ({point: ringAt(i), color: i < 2 ? 'yellow' : 'white', label: `$${v}$`, anchor: ANCH[i], id: `f${i + 1}`}));
const ringHop = (i, j, color = 'blue', id) => {
  const A = ringAt(i, 2.3), B = ringAt(j, 2.3), dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), k = 0.22 / L;
  return {vector: [[A[0] + dx * k, A[1] + dy * k], [B[0] - dx * k, B[1] - dy * k]], color, id};
};

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-sequences',
  title: 'Number theory with sequences',
  unit: 'number',
  tier: 'advanced',
  requires: ['nt-modular'],
  contests: ['AIME', 'AMC 12', 'UKMT Senior'],
  summary: 'Sequences taken modulo m repeat, so far-off terms are found from the period; Fibonacci gcds follow Euclid; neighbouring terms share only small factors; and Fermat explains why n^k − n has fixed divisors.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A sequence defined by a rule, such as the Fibonacci numbers, grows far too fast to write down its $2025$th term. But number theory questions rarely want the term itself: they want its last digit, its remainder, or its common factors with another term. Those questions have short answers, because remainders of a recursive sequence must eventually go round in a cycle, and because the Euclidean algorithm interacts beautifully with recursions.',
    sections: [
      {
        title: 'Remainders must repeat',
        body: [
          'If each term depends only on the previous two, then modulo $m$ the sequence is controlled by the **pair** of remainders $(x_n, x_{n+1})$. There are only $m^2$ possible pairs, so by the pigeonhole principle some pair repeats, and from then on the whole sequence repeats.',
          'When the rule can also be run backwards (as for $x_{n+2} = x_{n+1} + x_n$, where $x_n = x_{n+2} - x_{n+1}$), the very first pair comes back, so the sequence is periodic from the start.',
          'Modulo $3$ the Fibonacci numbers $F_1 = F_2 = 1$, $F_{n+2} = F_{n+1} + F_n$ go $1, 1, 2, 0, 2, 2, 1, 0$ and then repeat: period $8$. So $F_{2026} \\equiv F_2 = 1 \\pmod 3$, because $2026 = 8 \\times 253 + 2$.'
        ],
        formula: 'x_{n+L} \\equiv x_n \\pmod m \\;\\Rightarrow\\; x_N \\equiv x_{N \\bmod L}',
        tip: 'If $N$ is a multiple of $L$, the term is the **last** one in the cycle, $x_L$, not $x_0$ or $x_1$. Using positions $1$ to $L$ avoids the slip.'
      },
      {
        title: 'Pisano periods and divisibility of Fibonacci numbers',
        body: [
          'The period of the Fibonacci numbers modulo $m$ is the **Pisano period**: $3$ mod $2$, $8$ mod $3$, $6$ mod $4$, $20$ mod $5$, $16$ mod $7$, $12$ mod $8$, and $60$ mod $10$. So the last digits of the Fibonacci numbers repeat every $60$ terms, not every $10$.',
          'Zeros appear evenly: $F_n$ is even exactly when $3 \\mid n$, divisible by $3$ exactly when $4 \\mid n$, and divisible by $5$ exactly when $5 \\mid n$. More generally, $F_d \\mid F_n$ whenever $d \\mid n$.',
          'Counting multiples within a sequence is then a counting-residues problem. Among $F_1, \\dots, F_{100}$, those divisible by $15$ need $4 \\mid n$ and $5 \\mid n$, so $20 \\mid n$: five of them.'
        ],
        formula: '2 \\mid F_n \\iff 3 \\mid n, \\quad 3 \\mid F_n \\iff 4 \\mid n, \\quad 5 \\mid F_n \\iff 5 \\mid n'
      },
      {
        title: 'The Euclidean algorithm and gcds of terms',
        body: [
          'Euclid: $\\gcd(a, b) = \\gcd(b, a - qb)$ for any integer $q$, so you may subtract multiples of one number from the other. Repeat until one is $0$.',
          'Consecutive Fibonacci numbers are coprime (a common factor of $F_{n+1}$ and $F_n$ would divide $F_{n-1}$, and so on down to $F_1 = 1$). The stronger rule is $\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$, which mirrors Euclid on the indices. Likewise $\\gcd(2^m - 1, 2^n - 1) = 2^{\\gcd(m, n)} - 1$.',
          'For neighbouring terms of a polynomial sequence, **eliminate $n$**. If $d$ divides $n^2 + k$ and $(n + 1)^2 + k$, it divides their difference $2n + 1$, hence also $4(n^2 + k) - (2n + 1)(2n - 1) = 4k + 1$. So the gcd is at most $4k + 1$, and $n = 2k$ shows it can equal $4k + 1$.'
        ],
        formula: '\\gcd(F_m, F_n) = F_{\\gcd(m, n)}, \\qquad \\gcd(2^m - 1, 2^n - 1) = 2^{\\gcd(m, n)} - 1'
      },
      {
        title: 'Power sums and digit sums',
        body: [
          'For $a^n + b^n \\pmod m$, each power cycles, so the sum cycles with period the lcm of the two cycle lengths. Mod $5$: $1^n + 2^n + 3^n + 4^n \\equiv 0$ unless $4 \\mid n$, when it is $4$.',
          'A quick test: $a + b$ divides $a^n + b^n$ whenever $n$ is **odd**, because $a \\equiv -b \\pmod{a + b}$. So $5^{2025} + 7^{2025}$ is a multiple of $12$.',
          'Since $10 \\equiv 1 \\pmod 9$, a number and its digit sum are congruent mod $9$. Repeating the digit sum until one digit remains gives the **digital root**: the remainder mod $9$, with $9$ in place of $0$. Powers of $7$ mod $9$ go $7, 4, 1$, so $7^{2025}$ has digital root $1$.'
        ],
        formula: 'n \\text{ odd} \\Rightarrow (a + b) \\mid a^n + b^n, \\qquad N \\equiv S(N) \\pmod 9'
      },
      {
        title: 'Fixed divisors of n^k − n',
        body: [
          '**Fermat’s little theorem**: for a prime $p$, $n^p \\equiv n \\pmod p$ for every integer $n$. So $6 \\mid n^3 - n$ (it is $(n - 1)n(n + 1)$) and $30 \\mid n^5 - n$.',
          'In general a prime $p$ divides $n^k - n$ for every $n$ exactly when $p - 1$ divides $k - 1$, since then $n^k = n \\cdot (n^{p-1})^{(k-1)/(p-1)} \\equiv n$. For $k = 13$ the primes are $2, 3, 5, 7, 13$, so $2730 \\mid n^{13} - n$.',
          'To show nothing larger works, test small $n$: $n = 2$ gives $2^5 - 2 = 30$, so the largest integer dividing every $n^5 - n$ is exactly $30$.'
        ],
        formula: 'p \\text{ prime} \\Rightarrow p \\mid n^p - n',
        tip: 'Prime squares never divide $n^k - n$ for all $n$: take $n = p$, and $p^k - p = p(p^{k-1} - 1)$ has only one factor $p$.'
      }
    ],
    keyFacts: [
      {label: 'Recursive sequences mod $m$ are periodic', tex: 'x_N \\equiv x_{N \\bmod L} \\pmod m'},
      {label: 'Pisano periods', tex: '\\pi(2) = 3, \\; \\pi(3) = 8, \\; \\pi(5) = 20, \\; \\pi(10) = 60'},
      {label: 'Euclid', tex: '\\gcd(a, b) = \\gcd(b, a - qb)'},
      {label: 'Fibonacci gcds', tex: '\\gcd(F_m, F_n) = F_{\\gcd(m, n)}'},
      {label: 'Neighbours of $n^2 + k$', tex: '\\gcd(n^2 + k, (n + 1)^2 + k) \\mid 4k + 1'},
      {label: 'Odd powers', tex: 'n \\text{ odd} \\Rightarrow (a + b) \\mid a^n + b^n'},
      {label: 'Digital root', tex: 'N \\equiv S(N) \\pmod 9'},
      {label: 'Fermat', tex: 'p \\mid n^p - n'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A Fibonacci remainder',
      level: 1,
      question: 'The Fibonacci numbers are $F_1 = F_2 = 1$ and $F_{n+2} = F_{n+1} + F_n$. What is the remainder when $F_{100}$ is divided by $7$?',
      steps: [
        {text: 'Only remainders matter, and each remainder is the sum of the previous two (reduced mod $7$). Write them out until the starting pair $1, 1$ appears again.', tex: '1, 1, 2, 3, 5, 1, 6, 0, 6, 6, 5, 4, 2, 6, 1, 0, \\; 1, 1, \\ldots'},
        {text: 'The pair $1, 1$ returns at positions $17, 18$, so the remainders repeat with period $16$. Whole cycles do not change the remainder, so reduce the index modulo $16$.', tex: '100 = 16 \\times 6 + 4'},
        {text: 'So $F_{100}$ has the same remainder as $F_4 = 3$.', tex: 'F_{100} \\equiv F_4 = 3 \\pmod 7'}
      ],
      answer: '$3$'
    },
    {
      title: 'Euclid on the indices',
      level: 2,
      question: 'Find $\\gcd(F_{60}, F_{84})$.',
      steps: [
        {text: 'Run Euclid’s algorithm on the indices, subtracting the smaller from the larger. The rule $\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$ says the Fibonacci gcd follows the same steps.', tex: '\\gcd(84, 60) = \\gcd(60, 24) = \\gcd(24, 12) = \\gcd(12, 0) = 12'},
        {text: 'Why it works: $F_{m+n} = F_{m+1}F_n + F_m F_{n-1}$, so any common factor of $F_{m+n}$ and $F_n$ divides $F_m F_{n-1}$, and $F_{n-1}$ is coprime to $F_n$. Hence $\\gcd(F_{m+n}, F_n) = \\gcd(F_m, F_n)$, exactly a Euclid step.', tex: '\\gcd(F_{84}, F_{60}) = \\gcd(F_{24}, F_{60}) = \\cdots = F_{12}'},
        {text: 'The twelfth Fibonacci number is $144$.', tex: 'F_{12} = 144'}
      ],
      answer: '$144$'
    },
    {
      title: 'A power sum in cycles',
      level: 2,
      question: 'For how many integers $n$ with $1 \\le n \\le 100$ is $1^n + 2^n + 3^n + 4^n$ divisible by $5$?',
      steps: [
        {text: 'Each of $2^n, 3^n, 4^n$ modulo $5$ repeats with period dividing $4$ (Fermat: $a^4 \\equiv 1$). So the whole sum repeats every $4$ values of $n$; work out one cycle.', tex: 'n = 1, 2, 3, 4: \\quad 10, \\; 30, \\; 100, \\; 354'},
        {text: 'The first three are multiples of $5$; the last is $354 \\equiv 4$. So $5$ divides the sum exactly when $4 \\nmid n$.', tex: '5 \\mid S_n \\iff 4 \\nmid n'},
        {text: 'From $1$ to $100$, there are $25$ multiples of $4$ to exclude.', tex: '100 - 25 = 75'}
      ],
      answer: '$75$'
    },
    {
      title: 'Common factors of neighbouring terms',
      level: 3,
      question: 'Let $a_n = n^2 + 30$ and $d_n = \\gcd(a_n, a_{n+1})$. What is the largest value of $d_n$ over all positive integers $n$?',
      steps: [
        {text: 'A common divisor of two numbers divides their difference. The difference of neighbouring terms is linear in $n$, which is progress.', tex: 'd_n \\mid (n + 1)^2 + 30 - (n^2 + 30) = 2n + 1'},
        {text: 'Now eliminate $n$ completely. $d_n$ divides $4a_n$ and $(2n + 1)(2n - 1)$, so it divides their difference, which is a constant.', tex: '4(n^2 + 30) - (4n^2 - 1) = 121'},
        {text: 'So $d_n \\le 121$. Equality needs $121 \\mid 2n + 1$; try $n = 60$: $a_{60} = 3630 = 121 \\times 30$ and $a_{61} = 3751 = 121 \\times 31$.', tex: 'd_{60} = 121'}
      ],
      answer: '$121$'
    },
    {
      title: 'The fixed divisor of n⁵ − n',
      level: 3,
      question: 'What is the largest integer that divides $n^5 - n$ for every integer $n$?',
      steps: [
        {text: 'Fermat’s little theorem gives $n^5 \\equiv n \\pmod 5$. Modulo $3$, $n^3 \\equiv n$, so $n^5 = n^3 \\cdot n^2 \\equiv n^3 \\equiv n$. Modulo $2$, $n^2 \\equiv n$, so all powers of $n$ are $\\equiv n$.', tex: '2, \\; 3, \\; 5 \\mid n^5 - n'},
        {text: 'These primes are distinct, so their product divides $n^5 - n$ for every $n$.', tex: '30 \\mid n^5 - n'},
        {text: 'Nothing larger can work, because the answer must divide the value at $n = 2$.', tex: '2^5 - 2 = 30'}
      ],
      answer: '$30$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'The last digits of the Fibonacci numbers repeat every $10$ terms, so $F_{2025}$ ends in the same digit as $F_5 = 5$.',
      right: 'The period mod $10$ is $60$. $2025 \\equiv 45 \\pmod{60}$, and $F_{45}$ is divisible by $F_{15} = 610$, so $F_{2025}$ ends in $0$.',
      why: 'Nothing forces a period of $10$: the cycle length is the Pisano period, found by waiting for the pair $1, 1$ to return.'
    },
    {
      wrong: '$\\gcd(F_{60}, F_{84}) = \\gcd(60, 84) = 12$.',
      right: '$\\gcd(F_{60}, F_{84}) = F_{\\gcd(60, 84)} = F_{12} = 144$.',
      why: 'The gcd of the indices tells you **which** Fibonacci number is the answer; the answer is that Fibonacci number, not the index.'
    },
    {
      wrong: 'Mod $3$ the Fibonacci period is $8$ and $2024 = 8 \\times 253$, so $F_{2024} \\equiv F_0$, which is undefined, or $F_1 = 1$.',
      right: 'A remainder of $0$ means the **end** of a cycle: $F_{2024} \\equiv F_8 = 21 \\equiv 0 \\pmod 3$. (Indeed $4 \\mid 2024$, so $3 \\mid F_{2024}$.)',
      why: 'Label the positions in a cycle $1$ to $L$. An index that is a multiple of $L$ lands on position $L$.'
    },
    {
      wrong: 'For $2^n + 3^n \\pmod 7$, reduce the exponent mod $7$: $2^{10} + 3^{10} \\equiv 2^3 + 3^3 = 35 \\equiv 0$.',
      right: 'Reduce the exponent by the cycle lengths: $2^n$ has period $3$ and $3^n$ period $6$ mod $7$, so use $10 \\equiv 4 \\pmod 6$: $2^4 + 3^4 = 97 \\equiv 6$.',
      why: 'Exponents count repeated multiplications; they repeat with the order of the base, not with the modulus.'
    },
    {
      wrong: '$2025^{10}$ is a multiple of $9$, so its digital root is $0$.',
      right: 'A digital root is never $0$ for a positive number: multiples of $9$ have digital root $9$.',
      why: 'Repeated digit sums of a positive number stay positive, and the one-digit positive multiple of $9$ is $9$ itself.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'How many of the first $100$ Fibonacci numbers $F_1, F_2, \\dots, F_{100}$ are even? ($F_1 = F_2 = 1$ and each later term is the sum of the two before.)',
      answer: {type: 'number', value: 33},
      hint: 'Look at the pattern of odd and even: odd, odd, even, …',
      solution: ['Odd + odd is even, odd + even is odd, even + odd is odd, so the parities go odd, odd, even and repeat.', 'So $F_n$ is even exactly when $3 \\mid n$.', 'There are $\\lfloor 100/3 \\rfloor = 33$ multiples of $3$ up to $100$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'How many of the first $2025$ terms of the sequence $4, 7, 10, 13, \\dots$ are multiples of $5$?',
      answer: {type: 'number', value: 405},
      hint: 'The $n$th term is $3n + 1$. Which $n$ make it a multiple of $5$?',
      solution: ['The $n$th term is $3n + 1$, and the remainders mod $5$ repeat every $5$ terms.', '$3n + 1 \\equiv 0 \\pmod 5$ when $n \\equiv 3 \\pmod 5$: $n = 3, 8, 13, \\dots, 2023$.', 'That is $(2023 - 3)/5 + 1 = 405$ terms.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A sequence starts $1, 3$, and each later term is the units digit of the sum of the two terms before it. What is the $2025$th term?',
      answer: {type: 'number', value: 6},
      hint: 'Write out terms until the pair $1, 3$ comes back.',
      solution: ['The terms are $1, 3, 4, 7, 1, 8, 9, 7, 6, 3, 9, 2$, then $1, 3$ again.', 'So the sequence repeats with period $12$, and $2025 = 12 \\times 168 + 9$.', 'The $2025$th term equals the $9$th, which is $6$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Start with $2^{30}$ and repeatedly replace the number by the sum of its digits until a single digit remains. What is that digit?',
      answer: {type: 'number', value: 1},
      hint: 'A number and its digit sum leave the same remainder on division by $9$.',
      solution: ['The final digit is the remainder of $2^{30}$ mod $9$ (with $9$ in place of $0$).', 'Mod $9$: $2^3 = 8 \\equiv -1$, so $2^6 \\equiv 1$ and $2^{30} = (2^6)^5 \\equiv 1$.', 'The digit is $1$. (Indeed $2^{30} = 1\\,073\\,741\\,824$, digit sum $37$, then $10$, then $1$.)']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'What is the remainder when the Fibonacci number $F_{2026}$ is divided by $3$? ($F_1 = F_2 = 1$.)',
      answer: {type: 'number', value: 1},
      hint: 'Write the Fibonacci numbers mod $3$ until $1, 1$ appears again.',
      solution: ['Mod $3$: $1, 1, 2, 0, 2, 2, 1, 0$, and then $1, 1$ again, so the period is $8$.', '$2026 = 8 \\times 253 + 2$.', 'So $F_{2026} \\equiv F_2 = 1 \\pmod 3$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'What is the units digit of the Fibonacci number $F_{2025}$?',
      answer: {type: 'number', value: 0},
      hint: 'The last digits of the Fibonacci numbers repeat every $60$ terms. Or ask whether $F_{2025}$ is divisible by $2$ and by $5$.',
      solution: ['$F_n$ is even exactly when $3 \\mid n$, and divisible by $5$ exactly when $5 \\mid n$.', '$2025$ is divisible by both $3$ and $5$, so $F_{2025}$ is divisible by $10$.', 'Its units digit is $0$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find $\\gcd(F_{30}, F_{45})$, where $F_n$ is the $n$th Fibonacci number.',
      answer: {type: 'number', value: 610},
      hint: 'Use $\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$.',
      solution: ['$\\gcd(30, 45) = 15$.', 'So $\\gcd(F_{30}, F_{45}) = F_{15}$.', 'Counting on from $F_{12} = 144$: $F_{13} = 233$, $F_{14} = 377$, $F_{15} = 610$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find $\\gcd(2^{60} - 1, \\, 2^{84} - 1)$.',
      answer: {type: 'number', value: 4095},
      hint: 'Euclid: $2^{84} - 1 - 2^{24}(2^{60} - 1) = 2^{24} - 1$.',
      solution: ['$2^{84} - 1 = 2^{24}(2^{60} - 1) + (2^{24} - 1)$, so the gcd equals $\\gcd(2^{60} - 1, 2^{24} - 1)$: the exponents follow Euclid.', 'Continuing, $\\gcd(60, 24) = \\gcd(24, 12) = 12$, so the gcd is $2^{12} - 1$.', '$2^{12} - 1 = 4095$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'How many of the Fibonacci numbers $F_1, F_2, \\dots, F_{100}$ are divisible by $15$?',
      answer: {type: 'number', value: 5},
      hint: 'When is $F_n$ divisible by $3$? By $5$?',
      solution: ['$3 \\mid F_n$ exactly when $4 \\mid n$ (period $8$ mod $3$ with zeros at positions $4$ and $8$), and $5 \\mid F_n$ exactly when $5 \\mid n$.', 'So $15 \\mid F_n$ exactly when $20 \\mid n$.', 'Up to $100$: $n = 20, 40, 60, 80, 100$, five values.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'For how many integers $n$ with $1 \\le n \\le 100$ is $n^3 - n$ divisible by $24$?',
      answer: {type: 'number', value: 62},
      hint: '$n^3 - n = (n - 1)n(n + 1)$ is always divisible by $3$. When is it divisible by $8$?',
      solution: ['$n^3 - n = (n - 1)n(n + 1)$ contains a multiple of $3$, so we only need $8 \\mid n^3 - n$.', 'If $n$ is odd, $n - 1$ and $n + 1$ are consecutive even numbers, one a multiple of $4$, so $8$ divides their product: all $50$ odd $n$ work.', 'If $n$ is even, $n \\pm 1$ are odd, so we need $8 \\mid n$: $12$ more values. Total $62$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'What is the remainder when $5^{2025} + 7^{2025}$ is divided by $12$?',
      answer: {type: 'number', value: 0},
      hint: '$7 \\equiv -5 \\pmod{12}$, and the exponent is odd.',
      solution: ['$7 \\equiv -5 \\pmod{12}$, so $7^{2025} \\equiv (-5)^{2025} = -5^{2025}$ because $2025$ is odd.', 'So $5^{2025} + 7^{2025} \\equiv 0 \\pmod{12}$.', 'The remainder is $0$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Start with $7^{2025}$ and repeatedly replace the number by the sum of its digits until one digit remains. What is that digit?',
      answer: {type: 'number', value: 1},
      hint: 'Find $7^{2025}$ modulo $9$ using the cycle of powers of $7$.',
      solution: ['Each digit sum keeps the remainder mod $9$, so the answer is $7^{2025} \\bmod 9$ (with $9$ for $0$).', 'Mod $9$ the powers of $7$ are $7, 4, 1, 7, 4, 1, \\dots$, period $3$.', '$2025$ is a multiple of $3$, so $7^{2025} \\equiv 1$ and the digit is $1$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'A sequence has $a_1 = 2025$, $a_2 = 2026$ and $a_{n+2} = a_{n+1} - a_n$ for $n \\ge 1$. What is the sum of the first $2025$ terms?',
      answer: {type: 'number', value: 4052},
      hint: 'Write the first eight terms in terms of $a_1 = x$ and $a_2 = y$.',
      solution: ['With $a_1 = x$, $a_2 = y$ the terms are $x, y, y - x, -x, -y, x - y$, and then $x, y$ again: period $6$.', 'Six consecutive terms add to $0$. Since $2025 = 6 \\times 337 + 3$, the sum is $a_1 + a_2 + a_3 = x + y + (y - x) = 2y$.', 'So the sum is $2 \\times 2026 = 4052$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'For how many integers $n$ with $1 \\le n \\le 100$ is $2^n + 3^n$ divisible by $7$?',
      answer: {type: 'number', value: 17},
      hint: 'Mod $7$, $2^n$ has period $3$ and $3^n$ has period $6$. Check $n = 1, \\dots, 6$.',
      solution: ['Mod $7$: $2^n$ runs $2, 4, 1$ and $3^n$ runs $3, 2, 6, 4, 5, 1$, so the sum has period $6$.', 'For $n = 1, \\dots, 6$ the sums are $2 + 3$, $4 + 2$, $1 + 6$, $2 + 4$, $4 + 5$, $1 + 1$, that is $5, 6, 0, 6, 2, 2$ mod $7$. Only $n = 3$ gives $0$, so $7 \\mid 2^n + 3^n$ exactly when $n \\equiv 3 \\pmod 6$.', 'The values $3, 9, \\dots, 99$ number $17$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Let $a_n = n^2 + 45$ for positive integers $n$, and let $d_n = \\gcd(a_n, a_{n+1})$. What is the largest possible value of $d_n$?',
      answer: {type: 'number', value: 181},
      hint: '$d_n$ divides $a_{n+1} - a_n = 2n + 1$. Now eliminate $n$.',
      solution: ['$d_n$ divides $a_{n+1} - a_n = 2n + 1$, so it divides $(2n + 1)(2n - 1) = 4n^2 - 1$.', 'It also divides $4a_n = 4n^2 + 180$, hence the difference $181$. So $d_n \\le 181$.', 'At $n = 90$: $a_{90} = 8145 = 181 \\times 45$ and $a_{91} = 8326 = 181 \\times 46$. So the maximum is $181$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'What is the largest integer that divides $n^7 - n$ for every integer $n$?',
      answer: {type: 'number', value: 42},
      hint: 'Which primes $p$ have $p - 1$ dividing $6$? Then test $n = 2$ and $n = 3$.',
      solution: ['A prime $p$ divides $n^7 - n$ for all $n$ when $p - 1 \\mid 6$: $p = 2, 3, 7$ (Fermat), so $42 \\mid n^7 - n$.', '$n = 2$ gives $126 = 2 \\cdot 3^2 \\cdot 7$ and $n = 3$ gives $2184 = 2^3 \\cdot 3 \\cdot 7 \\cdot 13$.', 'Their gcd is $42$, so nothing larger divides every value. The answer is $42$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'For how many integers $n$ with $1 \\le n \\le 1000$ does the Fibonacci number $F_n$ share a common factor greater than $1$ with $F_{12} = 144$?',
      answer: {type: 'number', value: 500},
      hint: '$\\gcd(F_n, F_{12}) = F_{\\gcd(n, 12)}$. Which divisors $d$ of $12$ have $F_d > 1$?',
      solution: ['$\\gcd(F_n, F_{12}) = F_{\\gcd(n, 12)}$, and the divisors of $12$ give $F_1 = F_2 = 1$, $F_3 = 2$, $F_4 = 3$, $F_6 = 8$, $F_{12} = 144$.', 'So the gcd exceeds $1$ exactly when $\\gcd(n, 12) \\ge 3$, that is when $3 \\mid n$ or $4 \\mid n$.', 'By inclusion–exclusion: $333 + 250 - 83 = 500$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Let $a_1 = 7$ and $a_{n+1} = 7^{a_n}$ for $n \\ge 1$. What are the last two digits of $a_{2025}$? Give them as a number from $0$ to $99$.',
      answer: {type: 'number', value: 43},
      hint: '$7^4 = 2401 \\equiv 1 \\pmod{100}$, so you only need the exponent modulo $4$.',
      solution: ['$7^4 = 2401 \\equiv 1 \\pmod{100}$, so $7^e \\bmod 100$ depends only on $e \\bmod 4$.', 'Every $a_n$ is an odd power of $7$, and $7 \\equiv -1 \\pmod 4$, so $a_n \\equiv -1 \\equiv 3 \\pmod 4$ for all $n$.', 'Hence $a_{2025} = 7^{a_{2024}} \\equiv 7^3 = 343 \\equiv 43 \\pmod{100}$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // n-th term of x_{n+2} = (x_{n+1} + x_n) mod m from its period
      id: 'g-sum-seq', level: 1,
      make(r) {
        for (let tries = 0; tries < 300; tries++) {
          const m = r.pick([3, 4, 5, 6, 7, 8, 9, 10]), x1 = r.int(0, m - 1), x2 = r.int(1, m - 1);
          const {terms, L} = pairCycle(x1, x2, m);
          if (!L || L < 3 || L > 24) continue;
          const N = r.int(100, 3000), p = posIn(N, L), ans = terms[p - 1];
          const rule = m === 10 ? 'the units digit of the sum of the two terms before it' : `the remainder when the sum of the two terms before it is divided by $${m}$`;
          return {calc: false,
            prompt: `A sequence starts $${x1}, ${x2}$, and each later term is ${rule}. What is the $${N}$${th(N)} term?`,
            answer: {type: 'number', value: ans},
            hint: `Each term depends only on the two before it, so write terms until the pair $${x1}, ${x2}$ comes back.`,
            solution: [`The terms are $${terms.join(', ')}$, and then $${x1}, ${x2}$ again, so the period is $${L}$.`,
              `${idx(N, L)}, so the $${N}$${th(N)} term equals term number $${p}$ of the cycle.`,
              `That term is $${ans}$.`]};
        }
        return {calc: false, prompt: 'A sequence starts $1, 3$, and each later term is the units digit of the sum of the two terms before it. What is the $2025$th term?',
          answer: {type: 'number', value: 6}, hint: 'Find the period.', solution: ['The period is $12$ and $2025 \\equiv 9$, so the term is $6$.']};
      }
    },
    {
      // Counting multiples of m among the first N terms of an arithmetic sequence
      id: 'g-count-ap', level: 1,
      make(r) {
        let a, d, m;
        do { a = r.int(1, 20); d = r.int(2, 11); m = r.pick([3, 4, 5, 6, 7, 8, 9, 11, 13]); } while (gcd(d, m) !== 1);
        const N = r.int(100, 2025);
        let n0 = 1; while ((a + d * (n0 - 1)) % m !== 0) n0++;
        const count = n0 > N ? 0 : Math.floor((N - n0) / m) + 1, last = n0 + m * (count - 1);
        const first4 = [0, 1, 2, 3].map(i => a + d * i);
        return {calc: false,
          prompt: `How many of the first $${N}$ terms of the sequence $${first4.join(', ')}, \\dots$ are multiples of $${m}$?`,
          answer: {type: 'number', value: count},
          hint: `The $n$th term is $${d}n ${a - d >= 0 ? '+' : '-'} ${Math.abs(a - d)}$. Its remainders mod $${m}$ repeat every $${m}$ terms.`,
          solution: [`The $n$th term is $${d}n ${a - d >= 0 ? '+' : '-'} ${Math.abs(a - d)}$; since $\\gcd(${d}, ${m}) = 1$, exactly one $n$ in each block of $${m}$ consecutive values gives a multiple of $${m}$.`,
            `The first is $n = ${n0}$ (term $${a + d * (n0 - 1)}$), so the good $n$ are $${n0}, ${n0 + m}, ${n0 + 2 * m}, \\dots, ${last}$.`,
            `That is $(${last} - ${n0})/${m} + 1 = ${count}$ terms.`]};
      }
    },
    {
      // F_n mod m by the Pisano period
      id: 'g-fib-mod', level: 2,
      make(r) {
        const m = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 10, 11]), L = pisano(m), N = r.int(100, 5000), p = posIn(N, L);
        const cyc = pairCycle(1 % m, 1 % m, m).terms, ans = cyc[p - 1];
        const first = m === 10 ? `The last digits of the Fibonacci numbers repeat with period $60$ (the pair $1, 1$ first returns at $F_{61}, F_{62}$).`
          : `Mod $${m}$ the Fibonacci numbers go $${cyc.join(', ')}$, and then $1, 1$ again, so the period is $${L}$.`;
        return {calc: false,
          prompt: m === 10 ? `What is the units digit of the Fibonacci number $F_{${N}}$? ($F_1 = F_2 = 1$.)` : `What is the remainder when the Fibonacci number $F_{${N}}$ is divided by $${m}$? ($F_1 = F_2 = 1$.)`,
          answer: {type: 'number', value: ans},
          hint: m === 10 ? 'The last digits repeat every $60$ terms.' : `Write the Fibonacci numbers mod $${m}$ until $1, 1$ appears again.`,
          solution: [first, `${idx(N, L)}, so $F_{${N}} \\equiv F_{${p}} \\pmod{${m}}$.`,
            `$F_{${p}} = ${fib(p)}$${fib(p) >= m ? ` $\\equiv ${ans}$` : ''}, so the answer is $${ans}$.`]};
      }
    },
    {
      // gcd(F_a, F_b) or gcd(2^a − 1, 2^b − 1)
      id: 'g-gcd-terms', level: 2,
      make(r) {
        const two = r.chance(0.5);
        let a, b, g;
        do {
          g = two ? r.int(2, 16) : r.int(3, 20);
          const lim = two ? 300 : 70;
          a = g * r.int(2, Math.floor(lim / g)); b = g * r.int(2, Math.floor(lim / g));
        } while (a === b || gcd(a, b) !== g);
        if (a > b) [a, b] = [b, a];
        const steps = [];
        for (let x = b, y = a; y; [x, y] = [y, x % y]) steps.push(`\\gcd(${x}, ${y})`);
        steps.push(`${g}`);
        if (two) return {calc: false,
          prompt: `Find $\\gcd(2^{${a}} - 1, \\, 2^{${b}} - 1)$.`,
          answer: {type: 'number', value: 2 ** g - 1},
          hint: '$\\gcd(2^m - 1, 2^n - 1) = 2^{\\gcd(m, n)} - 1$, because Euclid’s algorithm on these numbers mirrors Euclid on the exponents.',
          solution: [`$2^{${b}} - 1 = 2^{${b - a}}(2^{${a}} - 1) + (2^{${b - a}} - 1)$, so subtracting multiples replaces the exponent $${b}$ by $${b - a}$: the exponents follow Euclid’s algorithm.`,
            `$${steps.join(' = ')}$.`, `So the gcd is $2^{${g}} - 1 = ${2 ** g - 1}$.`]};
        return {calc: false,
          prompt: `Find $\\gcd(F_{${a}}, F_{${b}})$, where $F_n$ is the $n$th Fibonacci number ($F_1 = F_2 = 1$).`,
          answer: {type: 'number', value: fib(g)},
          hint: 'Use $\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$.',
          solution: [`$\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$, so work on the indices: $${steps.join(' = ')}$.`,
            `So the answer is $F_{${g}}$.`, `$F_{${g}} = ${fib(g)}$.`]};
      }
    },
    {
      // Digital root of a^n
      id: 'g-digital-root', level: 2,
      make(r) {
        const a = r.int(2, 99), n = r.int(20, 3000);
        const res = powMod(a, n, 9), ans = res === 0 ? 9 : res;
        const a9 = a % 9;
        const prompt = r.chance(0.5) ? `Start with $${a}^{${n}}$ and repeatedly replace the number by the sum of its digits until a single digit remains. What is that digit?`
          : `The digital root of a positive integer is found by adding its digits, then adding the digits of the result, and so on until one digit is left. What is the digital root of $${a}^{${n}}$?`;
        if (a9 % 3 === 0) return {calc: false, prompt, answer: {type: 'number', value: ans},
          hint: 'A number and its digit sum leave the same remainder on division by $9$.',
          solution: [`Each digit sum keeps the remainder mod $9$, so the answer is $${a}^{${n}} \\bmod 9$, with $9$ in place of $0$.`,
            `$${a}$ is a multiple of $3$, so $${a}^{${n}}$ is a multiple of $9$.`, 'A positive multiple of $9$ has digital root $9$.']};
        const cyc = powCycle(a9, 9), L = cyc.length, p = posIn(n, L);
        return {calc: false, prompt, answer: {type: 'number', value: ans},
          hint: 'A number and its digit sum leave the same remainder on division by $9$.',
          solution: [`Each digit sum keeps the remainder mod $9$, so the answer is $${a}^{${n}} \\bmod 9$.`,
            `${a === a9 ? '' : `$${a} \\equiv ${a9} \\pmod 9$. `}The powers mod $9$ go $${cyc.join(', ')}$ and repeat with period $${L}$; ${idx(n, L)}, giving $${cyc[p - 1]}$.`,
            `So the digit is $${ans}$.`]};
      }
    },
    {
      // Periodic sequence a_{n+2} = a_{n+1} − a_n: a term or a sum
      id: 'g-period-six', level: 2,
      make(r) {
        const x = r.int(1, 2030), y = r.int(1, 2030), N = r.int(100, 3000), wantSum = r.chance(0.6);
        const six = [x, y, y - x, -x, -y, x - y], p = posIn(N, 6);
        const ans = wantSum ? six.slice(0, N % 6).reduce((s, v) => s + v, 0) : six[p - 1];
        return {calc: false,
          prompt: `A sequence has $a_1 = ${x}$, $a_2 = ${y}$ and $a_{n+2} = a_{n+1} - a_n$ for $n \\ge 1$. ${wantSum ? `What is the sum of the first $${N}$ terms?` : `What is $a_{${N}}$?`}`,
          answer: {type: 'number', value: ans},
          hint: 'Write the first eight terms in terms of $a_1 = x$ and $a_2 = y$.',
          solution: ['With $a_1 = x$, $a_2 = y$ the terms are $x, \\; y, \\; y - x, \\; -x, \\; -y, \\; x - y$, then $x, y$ again: period $6$.',
            wantSum ? `Each block of six terms adds to $0$, and $${N} = 6 \\times ${Math.floor(N / 6)} + ${N % 6}$, so ${N % 6 === 0 ? 'every block is complete' : N % 6 === 1 ? 'only the first term of the last block counts' : `only the first $${N % 6}$ terms of the last block count`}.`
              : `${idx(N, 6)}, so $a_{${N}} = a_{${p}}$.`,
            wantSum ? `Their sum is ${N % 6 > 1 ? `$${six.slice(0, N % 6).map((v, i) => (i && v >= 0 ? `+ ${v}` : i ? `- ${-v}` : `${v}`)).join(' ')} = ${ans}$` : N % 6 === 1 ? `$${ans}$` : '$0$'}.`
              : `$a_{${p}} = ${['x', 'y', 'y - x', '-x', '-y', 'x - y'][p - 1]} = ${ans}$.`]};
      }
    },
    {
      // Count n ≤ N with m | a^n + b^n
      id: 'g-power-sum', level: 3,
      make(r) {
        for (let tries = 0; tries < 400; tries++) {
          const m = r.pick([5, 7, 11, 13]), a = r.int(2, 20), b = r.int(2, 20);
          if (a === b || a % m === 0 || b % m === 0) continue;
          const ca = powCycle(a, m), cb = powCycle(b, m), L = lcm(ca.length, cb.length);
          if (L > 12) continue;
          const good = [];
          for (let n = 1; n <= L; n++) if ((powMod(a, n, m) + powMod(b, n, m)) % m === 0) good.push(n);
          if (!good.length) continue;
          const N = r.int(50, 300);
          let count = 0; for (let n = 1; n <= N; n++) if ((powMod(a, n, m) + powMod(b, n, m)) % m === 0) count++;
          return {calc: false,
            prompt: `For how many integers $n$ with $1 \\le n \\le ${N}$ is $${a}^n + ${b}^n$ divisible by $${m}$?`,
            answer: {type: 'number', value: count},
            hint: `Find the cycles of $${a}^n$ and $${b}^n$ modulo $${m}$; the sum repeats with the lcm of their lengths.`,
            solution: [`Mod $${m}$: $${a}^n$ runs $${ca.join(', ')}$ (period $${ca.length}$) and $${b}^n$ runs $${cb.join(', ')}$ (period $${cb.length}$), so the sum has period $${L}$.`,
              `Checking $n = 1, \\dots, ${L}$, the sum is $\\equiv 0$ only for $n = ${good.join(', ')}$, so we need $n \\equiv ${good.map(g => g % L).join(', ')} \\pmod{${L}}$.`,
              `Counting such $n$ from $1$ to $${N}$ gives $${count}$.`]};
        }
        return {calc: false, prompt: 'For how many integers $n$ with $1 \\le n \\le 100$ is $2^n + 3^n$ divisible by $7$?', answer: {type: 'number', value: 17},
          hint: 'The sum has period $6$ mod $7$.', solution: ['Only $n \\equiv 3 \\pmod 6$ works, which gives $17$ values.']};
      }
    },
    {
      // Max gcd of neighbouring terms of n^2 + k
      id: 'g-max-gcd', level: 3,
      make(r) {
        const k = r.int(2, 150), D = 4 * k + 1;
        let best = 0, at = 0;
        for (let n = 1; n <= D; n++) { const g = gcd(n * n + k, (n + 1) ** 2 + k); if (g > best) { best = g; at = n; } }
        const story = r.int(0, 1);
        return {calc: false,
          prompt: story ? `Let $a_n = n^2 + ${k}$ for positive integers $n$, and let $d_n = \\gcd(a_n, a_{n+1})$. What is the largest possible value of $d_n$?`
            : `For each positive integer $n$, let $d_n$ be the greatest common divisor of $n^2 + ${k}$ and $(n + 1)^2 + ${k}$. Find the maximum value of $d_n$.`,
          answer: {type: 'number', value: best},
          hint: 'A common divisor divides the difference $2n + 1$. Use that to eliminate $n$.',
          solution: [`$d_n$ divides $(n + 1)^2 + ${k} - (n^2 + ${k}) = 2n + 1$, so it divides $(2n + 1)(2n - 1) = 4n^2 - 1$.`,
            `It also divides $4(n^2 + ${k}) = 4n^2 + ${4 * k}$, so it divides the difference $${D}$.`,
            `At $n = ${at}$: $a_{${at}} = ${at * at + k} = ${D} \\times ${(at * at + k) / D}$ and $a_{${at + 1}} = ${(at + 1) ** 2 + k} = ${D} \\times ${((at + 1) ** 2 + k) / D}$, so the maximum is $${best}$.`]};
      }
    },
    {
      // Largest fixed divisor of n^k − n
      id: 'g-fermat', level: 3,
      make(r) {
        const k = r.pick([3, 5, 7, 9, 11, 13]);
        const ps = [2, 3, 5, 7, 11, 13].filter(p => (k - 1) % (p - 1) === 0), D = ps.reduce((x, y) => x * y, 1);
        const v2 = 2 ** k - 2, v3 = 3 ** k - 3;
        const story = r.int(0, 2);
        const prompt = story === 0 ? `What is the largest integer that divides $n^{${k}} - n$ for every integer $n$?`
          : story === 1 ? `Find the largest positive integer $d$ such that $d$ divides $n^{${k}} - n$ for all integers $n$.`
            : `The number $n^{${k}} - n$ is computed for every positive integer $n$. What is the greatest common divisor of all these numbers?`;
        return {calc: false, prompt, answer: {type: 'number', value: D},
          hint: `By Fermat, a prime $p$ divides $n^{${k}} - n$ for all $n$ when $p - 1$ divides $${k - 1}$. Then test $n = 2$ and $n = 3$.`,
          solution: [`For a prime $p$ with $p - 1 \\mid ${k - 1}$, Fermat gives $n^{${k}} = n \\cdot (n^{p-1})^{${k - 1}/(p-1)} \\equiv n \\pmod p$ (and trivially when $p \\mid n$). Such primes: $${ps.join(', ')}$.`,
            `So $${ps.join(' \\cdot ')} = ${D}$ divides every $n^{${k}} - n$.`,
            `$n = 2$ and $n = 3$ give $${v2}$ and $${v3}$, whose gcd is $${D}$, so nothing larger divides them all. The answer is $${D}$.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Remainders must repeat',
        layout: 'split',
        figure: {view: [-3.6, 3.6, -3.4, 3.4], equal: true},
        beats: [
          {say: 'Take the Fibonacci numbers: one, one, two, three, five, eight, and so on. Keep only their remainders on division by three.',
            do: [{title: 'Fibonacci mod 3'}, {math: 'F_n: \\; 1, 1, 2, 3, 5, 8, 13, 21, \\ldots', id: 'a'}, {math: 'F_n \\bmod 3: \\; 1, 1, 2, 0, 2, 2, 1, 0, \\ldots', id: 'b'}]},
          {say: 'Each remainder depends only on the two before it, and there are only nine possible pairs. So some pair must come back, and then everything after it repeats.',
            do: [{draw: [{circle: [[0, 0], 2.3], color: 'muted', id: 'ring'}, ...RING_ITEMS]}, {math: '3 \\times 3 = 9 \\text{ possible pairs}', id: 'c'}]},
          {say: 'Here the starting pair, one and one, returns after eight steps. So the remainders have period eight.',
            do: [{draw: [ringHop(7, 0, 'yellow', 'back')]}, {highlight: 'f1'}, {math: 'F_{n+8} \\equiv F_n \\pmod 3', id: 'd'}, {box: 'd'}]},
          {say: 'The rule can be run backwards, since each term is the next minus the one after. That is why the cycle starts right at the beginning.',
            do: [{text: 'Reversible rule: periodic from the very first term.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Using the period',
        layout: 'board',
        beats: [
          {say: 'What is the last digit of F 2025? Last digits are remainders mod ten, and modulo ten the Fibonacci period is sixty, the Pisano period.',
            do: [{title: 'Last digit of a far term'}, {math: 'F_n \\bmod 10: \\text{ period } 60', id: 'a'}]},
          {say: '2025 is sixty times 33, plus 45. So F 2025 ends in the same digit as F 45.',
            do: [{math: '2025 = 60 \\times 33 + 45 \\;\\Rightarrow\\; F_{2025} \\equiv F_{45}', id: 'b'}]},
          {say: 'Quicker: F n is even when three divides n, and a multiple of five when five divides n. 45 is a multiple of fifteen, so the last digit is zero.',
            do: [{math: '2 \\mid F_n \\iff 3 \\mid n, \\qquad 5 \\mid F_n \\iff 5 \\mid n', id: 'c'}, {math: 'F_{2025} \\equiv 0 \\pmod{10}', id: 'd'}, {box: 'd'}]},
          {say: 'Your turn. What is the remainder when F 100 is divided by three?',
            do: [{clear: 'board'}, {try: 'Find $F_{100} \\bmod 3$.', seconds: 7}]},
          {say: 'The period is eight, and 100 is eight times twelve, plus four. F 4 is three, so the remainder is zero.',
            do: [{answer: '$100 = 8 \\times 12 + 4$, so $F_{100} \\equiv F_4 = 3 \\equiv 0$'}]}
        ]
      },
      {
        chapter: 'Euclid and Fibonacci',
        layout: 'board',
        beats: [
          {say: 'Euclid’s algorithm: the gcd of two numbers does not change if you subtract a multiple of one from the other. Keep going until one number is zero.',
            do: [{title: 'Euclid’s algorithm'}, {math: '\\gcd(84, 60) = \\gcd(60, 24) = \\gcd(24, 12) = 12', id: 'a'}]},
          {say: 'Fibonacci numbers copy this exactly. Neighbouring Fibonacci numbers share no factor, and the gcd of F m and F n is the Fibonacci number at the gcd of m and n.',
            do: [{math: '\\gcd(F_m, F_n) = F_{\\gcd(m, n)}', id: 'b'}, {box: 'b'}]},
          {say: 'So the gcd of F 60 and F 84 is F 12, which is 144. Not twelve: twelve only tells us which Fibonacci number.',
            do: [{math: '\\gcd(F_{60}, F_{84}) = F_{12} = 144', id: 'c'}]},
          {say: 'Numbers of the form two to the n, minus one, behave the same way. Their gcd is two to the gcd, minus one.',
            do: [{math: '\\gcd(2^{60} - 1, 2^{84} - 1) = 2^{12} - 1 = 4095', id: 'd'}]}
        ]
      },
      {
        chapter: 'Neighbours share little',
        layout: 'board',
        beats: [
          {say: 'Let a n be n squared plus 30. How large can the gcd of two neighbouring terms be?',
            do: [{title: 'Eliminate n'}, {math: 'a_n = n^2 + 30, \\qquad d = \\gcd(a_n, a_{n+1})', id: 'a'}]},
          {say: 'A common divisor divides the difference, and the difference is just two n plus one.',
            do: [{math: 'd \\mid (n + 1)^2 - n^2 = 2n + 1', id: 'b'}]},
          {say: 'Now get rid of n. Four times a n, minus two n plus one times two n minus one, leaves exactly 121. So d divides 121.',
            do: [{math: '4(n^2 + 30) - (2n + 1)(2n - 1) = 121', id: 'c'}]},
          {say: 'Can d be 121? Try n equals 60, where two n plus one is 121. Then a 60 is 121 times 30, and a 61 is 121 times 31. Yes.',
            do: [{math: 'a_{60} = 121 \\times 30, \\quad a_{61} = 121 \\times 31', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Power sums',
        layout: 'board',
        beats: [
          {say: 'When is one to the n, plus two to the n, plus three to the n, plus four to the n, a multiple of five? Mod five, each power repeats with period dividing four.',
            do: [{title: 'Powers in cycles'}, {math: 'S_n = 1^n + 2^n + 3^n + 4^n', id: 'a'}]},
          {say: 'So check n from one to four. The sums are 10, 30, 100 and 354. Mod five, that is zero, zero, zero and four.',
            do: [{table: [['$n$', '$1$', '$2$', '$3$', '$4$'], ['$S_n$', '$10$', '$30$', '$100$', '$354$'], ['mod $5$', '$0$', '$0$', '$0$', '$4$']]}]},
          {say: 'So five divides the sum unless four divides n. From one to 100, that is 100 minus 25, which is 75 values.',
            do: [{math: '100 - 25 = 75', id: 'b'}, {box: 'b'}]},
          {say: 'Odd powers have a shortcut. a plus b divides a to the n plus b to the n whenever n is odd, because a is minus b, modulo a plus b.',
            do: [{clear: 'board'}, {math: 'n \\text{ odd}: \\; (a + b) \\mid a^n + b^n', id: 'c'}, {math: '12 \\mid 5^{2025} + 7^{2025}', id: 'd'}]},
          {say: 'Your turn. What is the remainder when three to the 2025, plus four to the 2025, is divided by seven?',
            do: [{try: 'Find $(3^{2025} + 4^{2025}) \\bmod 7$.', seconds: 7}]},
          {say: 'Three plus four is seven, and the exponent is odd. So the remainder is zero.',
            do: [{answer: '$3 + 4 = 7$ and $2025$ is odd, so the remainder is $0$'}]}
        ]
      },
      {
        chapter: 'Digit sums',
        layout: 'board',
        beats: [
          {say: 'Add the digits of a number, then the digits of that, until one digit is left. Because ten is one mod nine, every step keeps the remainder mod nine.',
            do: [{title: 'Digital roots'}, {math: 'N \\equiv S(N) \\pmod 9', id: 'a'}]},
          {say: 'So the final digit is the remainder mod nine, with nine in place of zero. For seven to the 2025: powers of seven mod nine go seven, four, one, and repeat.',
            do: [{math: '7^n \\bmod 9: \\; 7, 4, 1, 7, 4, 1, \\ldots', id: 'b'}]},
          {say: '2025 is a multiple of three, so seven to the 2025 is one mod nine. Its digital root is one.',
            do: [{math: '7^{2025} \\equiv 1 \\pmod 9', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'Fermat and n to the k minus n',
        layout: 'board',
        beats: [
          {say: 'Fermat’s little theorem: for a prime p, p divides n to the p, minus n, for every whole number n.',
            do: [{title: 'Fixed divisors'}, {math: 'p \\mid n^p - n', id: 'a'}, {box: 'a'}]},
          {say: 'Take n to the five, minus n. Five divides it, by Fermat. Mod three and mod two, powers of n also come back to n. So two, three and five all divide it.',
            do: [{math: '2, \\; 3, \\; 5 \\mid n^5 - n \\;\\Rightarrow\\; 30 \\mid n^5 - n', id: 'b'}]},
          {say: 'Is thirty the largest? Put n equal to two: two to the five, minus two, is exactly thirty. So nothing bigger can divide every value.',
            do: [{math: '2^5 - 2 = 30', id: 'c'}, {box: 'c'}]},
          {say: 'In general, a prime p divides n to the k, minus n, for every n exactly when p minus one divides k minus one.',
            do: [{math: 'p \\mid n^k - n \\;\\; \\forall n \\iff (p - 1) \\mid (k - 1)', id: 'd'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Two traps. First, a period is found, not guessed. Fibonacci last digits repeat every sixty terms, not every ten.',
            do: [{title: 'Watch out'}, {math: 'F_n \\bmod 10: \\text{ period } 60, \\text{ not } 10', id: 'a'}]},
          {say: 'Second, when the index is a multiple of the period, you land on the last term of the cycle. Number the positions one to L, not zero to L minus one.',
            do: [{math: 'F_{2024} \\equiv F_8 \\pmod 3, \\text{ not } F_0', id: 'b'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Recursive sequences repeat modulo m, so reduce the index by the period. Pisano periods: three for two, eight for three, sixty for ten.',
            do: [{title: 'Recap'}, {list: ['$x_N \\equiv x_{N \\bmod L}$', 'Pisano: $3, 8, 60$ for $2, 3, 10$']}]},
          {say: 'Fibonacci gcds follow Euclid on the indices. For neighbouring terms, divide the difference and eliminate n.',
            do: [{list: ['$\\gcd(F_m, F_n) = F_{\\gcd(m, n)}$', 'Neighbours: eliminate $n$']}]},
          {say: 'Power sums cycle, digit sums keep the remainder mod nine, and Fermat gives the fixed divisors of n to the k, minus n. Now try the practice questions.',
            do: [{list: ['$a + b \\mid a^n + b^n$, $n$ odd', '$N \\equiv S(N) \\pmod 9$', '$p \\mid n^p - n$']}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
