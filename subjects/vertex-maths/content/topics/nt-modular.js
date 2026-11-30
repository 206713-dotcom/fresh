// Modular arithmetic (Vertex contest tier): congruences, reducing before multiplying, negative residues,
// cycles of powers, last two digits, modular inverses and linear congruences, the Chinese remainder theorem
// for small cases, and squares mod 3, 4 and 8 to rule equations out. Contest style, no calculator.
import {gcd, lcm} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const mod = (a, m) => ((a % m) + m) % m;
/** b^e mod m for safe integers (repeated multiplication with reduction). */
function powMod(b, e, m) {
  let r = 1 % m, x = mod(b, m), k = e;
  while (k > 0) { if (k & 1) r = (r * x) % m; x = (x * x) % m; k = Math.floor(k / 2); }
  return r;
}
/** Powers b, b², … mod m until the first repeat of 1 (b coprime to m): the cycle. */
function cycleMod(b, m) {
  const out = [];
  let x = mod(b, m);
  for (let i = 0; i < 200; i++) { out.push(x); if (x === 1) break; x = (x * b) % m; }
  return out;
}
const inverse = (a, m) => { for (let x = 1; x < m; x++) if ((a * x) % m === 1) return x; return null; };
const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

// Clock faces for the video.
const r2 = x => Math.round(x * 100) / 100;
function clockItems(n, R = 3, {labelR = 3.65, color = 'muted', ids = 'k'} = {}) {
  const out = [{circle: [[0, 0], R], color, id: `${ids}face`}];
  for (let h = 0; h < n; h++) {
    const a = (90 - (360 / n) * h) * Math.PI / 180;
    out.push({point: [r2(R * Math.cos(a)), r2(R * Math.sin(a))], color: 'white', id: `${ids}${h}`});
    out.push({label: [r2(labelR * Math.cos(a)), r2(labelR * Math.sin(a))], text: `$${n === 12 && h === 0 ? 12 : h}$`, color: 'white'});
  }
  return out;
}
const at = (n, h, R = 3) => { const a = (90 - (360 / n) * h) * Math.PI / 180; return [r2(R * Math.cos(a)), r2(R * Math.sin(a))]; };
/** A chord arrow from residue h1 to h2 on an n-clock, trimmed off the dots. */
function hop(n, h1, h2, color = 'yellow', id) {
  const A = at(n, h1, 2.7), B = at(n, h2, 2.7);
  const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), k = 0.25 / L;
  return {vector: [[r2(A[0] + dx * k), r2(A[1] + dy * k)], [r2(B[0] - dx * k), r2(B[1] - dy * k)]], color, id};
}

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-modular',
  title: 'Modular arithmetic',
  unit: 'number',
  tier: 'contest',
  requires: ['nt-factors', 'nt-digits'],
  contests: ['UKMT Intermediate', 'AMC 10', 'AMC 12', 'UKMT Senior', 'AIME'],
  summary: 'Work with remainders directly: reduce before you multiply, find the cycle of a power, get last two digits, divide by inverses, glue congruences together, and use squares mod 4 to prove that something is impossible.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Clock arithmetic is the arithmetic of remainders: $9$ o’clock plus $5$ hours is $2$ o’clock because only the remainder on division by $12$ matters. Modular arithmetic makes this precise, and it lets you answer questions about numbers far too big to write down, like the last two digits of $7^{2026}$, in a few lines.',
    sections: [
      {
        title: 'Congruence and reducing first',
        body: [
          '$a \\equiv b \\pmod m$ (“$a$ is congruent to $b$ modulo $m$”) means $m$ divides $a - b$: $a$ and $b$ leave the same remainder on division by $m$. So $2026 \\equiv 3 \\pmod 7$, since $2026 - 3 = 7 \\times 289$.',
          'Congruences can be **added, subtracted and multiplied**: if $a \\equiv a\'$ and $b \\equiv b\'$ then $a + b \\equiv a\' + b\'$ and $ab \\equiv a\'b\'$. So reduce every number first, then compute: $2024 \\times 2025 \\times 2026 \\equiv 1 \\times 2 \\times 3 = 6 \\pmod 7$.',
          'Negative residues save work: $99 \\equiv -1 \\pmod{100}$, so $99^{99} \\equiv (-1)^{99} = -1 \\equiv 99$.'
        ],
        formula: 'a \\equiv b \\pmod m \\iff m \\mid a - b',
        tip: 'A remainder is always between $0$ and $m - 1$: $-3 \\equiv 4 \\pmod 7$, so the remainder is $4$.'
      },
      {
        title: 'Powers go round in cycles',
        body: [
          'There are only $m$ possible remainders, so the powers $a, a^2, a^3, \\dots$ modulo $m$ must eventually repeat. Compute them until you reach $1$ (or a repeat), and then the exponent only matters modulo the cycle length.',
          'Mod $7$: $2, 4, 1, 2, 4, 1, \\dots$ has length $3$. Since $100 = 3 \\times 33 + 1$, $2^{100} = (2^3)^{33} \\cdot 2 \\equiv 2$.',
          'The **last two digits** are the remainder mod $100$. $7^4 = 2401 \\equiv 1 \\pmod{100}$, so $7^{2026} = (7^4)^{506} \\cdot 7^2 \\equiv 49$. When the base shares a factor with $100$ (like $2$), split $100 = 4 \\times 25$ and use the next idea.'
        ],
        tip: 'Never reduce the exponent modulo $m$. Reduce it modulo the cycle length.'
      },
      {
        title: 'Division: inverses and linear congruences',
        body: [
          'You can divide by $a$ modulo $m$ exactly when $\\gcd(a, m) = 1$. Then $a$ has an **inverse** $a^{-1}$ with $a \\cdot a^{-1} \\equiv 1$; find it by trying small multiples, or by running Euclid’s algorithm backwards. Mod $12$, $7 \\times 7 = 49 \\equiv 1$, so $7^{-1} \\equiv 7$.',
          'To solve $7x \\equiv 5 \\pmod{12}$, multiply both sides by $7^{-1}$: $x \\equiv 35 \\equiv 11$. The solutions are $x = 11, 23, 35, \\dots$',
          'If $\\gcd(a, m) = g > 1$, then $ax \\equiv b$ has solutions only when $g \\mid b$, and you must divide the modulus too: $6x \\equiv 6 \\pmod 9$ becomes $2x \\equiv 2 \\pmod 3$, so $x \\equiv 1 \\pmod 3$, which includes $x = 4$ and $x = 7$.'
        ],
        formula: 'ax \\equiv b \\pmod m, \\; \\gcd(a, m) = 1 \\;\\Rightarrow\\; x \\equiv a^{-1} b'
      },
      {
        title: 'The Chinese remainder theorem',
        body: [
          'If $m$ and $n$ are coprime, the pair of conditions $x \\equiv a \\pmod m$ and $x \\equiv b \\pmod n$ has exactly one solution modulo $mn$. With three or more pairwise coprime moduli it works the same way.',
          'In practice use a **sieve**: list the numbers satisfying the condition with the largest modulus, and test them against the others. For $x \\equiv 2 \\pmod 3$, $x \\equiv 3 \\pmod 5$, $x \\equiv 2 \\pmod 7$: the first and last say $x \\equiv 2 \\pmod{21}$, so try $2, 23, 44, \\dots$; $23 \\equiv 3 \\pmod 5$, so $x \\equiv 23 \\pmod{105}$.',
          'Look for a shortcut first. Remainders $2, 3, 4$ on division by $3, 4, 5$ all say $x \\equiv -1$, so $x \\equiv -1 \\pmod{60}$ and $x = 59$.'
        ],
        tip: 'Coprime is essential: $x \\equiv 1 \\pmod 4$ and $x \\equiv 2 \\pmod 6$ have no common solution, because the first makes $x$ odd and the second makes it even.'
      },
      {
        title: 'Squares modulo 3, 4 and 8',
        body: [
          'Squaring each residue gives: mod $3$, squares are $0$ or $1$; mod $4$, squares are $0$ or $1$; mod $8$, squares are $0$, $1$ or $4$, and every odd square is $\\equiv 1 \\pmod 8$.',
          'This rules equations out at once. A sum of two squares is $0 + 0$, $0 + 1$ or $1 + 1 \\pmod 4$, never $3$, so $x^2 + y^2 = 2027$ has no integer solutions. A sum of three squares is never $7 \\pmod 8$.'
        ],
        formula: 'n^2 \\equiv 0, 1 \\pmod 4, \\qquad n^2 \\equiv 0, 1, 4 \\pmod 8'
      }
    ],
    keyFacts: [
      {label: 'Definition', tex: 'a \\equiv b \\pmod m \\iff m \\mid a - b'},
      {label: 'Reduce before you add or multiply', tex: 'a \\equiv a\', \\; b \\equiv b\' \\;\\Rightarrow\\; ab \\equiv a\'b\''},
      {label: 'Powers: cut the exponent by the cycle length $L$', tex: 'a^L \\equiv 1 \\;\\Rightarrow\\; a^n \\equiv a^{n \\bmod L}'},
      {label: 'Inverse exists', tex: '\\gcd(a, m) = 1 \\iff a x \\equiv 1 \\pmod m \\text{ is solvable}'},
      {label: 'Chinese remainder theorem', tex: '\\gcd(m, n) = 1: \\text{ one solution mod } mn'},
      {label: 'Squares', tex: 'n^2 \\equiv 0, 1 \\;(\\bmod 3, 4); \\quad 0, 1, 4 \\;(\\bmod 8)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Reduce, then multiply',
      level: 1,
      question: 'What is the remainder when $2024 \\times 2025 \\times 2026$ is divided by $7$?',
      steps: [
        {text: 'Multiplying first would give a ten-digit number. Congruences can be multiplied, so reduce each factor instead. $2023 = 7 \\times 289$ is a handy multiple of $7$.', tex: '2024 \\equiv 1, \\quad 2025 \\equiv 2, \\quad 2026 \\equiv 3 \\pmod 7'},
        {text: 'Multiply the small residues.', tex: '1 \\times 2 \\times 3 = 6'},
        {text: '$6$ is already between $0$ and $6$, so it is the remainder.', tex: '2024 \\times 2025 \\times 2026 \\equiv 6 \\pmod 7'}
      ],
      answer: '$6$'
    },
    {
      title: 'Last two digits of a big power',
      level: 2,
      question: 'What are the last two digits of $7^{2026}$?',
      steps: [
        {text: 'The last two digits are the remainder mod $100$. Compute small powers of $7$ mod $100$ until something simple appears.', tex: '7, \\; 49, \\; 343 \\equiv 43, \\; 43 \\times 7 = 301 \\equiv 1'},
        {text: 'So $7^4 \\equiv 1 \\pmod{100}$: the cycle has length $4$. Divide the exponent by $4$, since whole blocks of $7^4$ contribute $1$.', tex: '2026 = 4 \\times 506 + 2'},
        {text: 'Use the rule for powers of powers and replace $7^4$ by $1$.', tex: '7^{2026} = (7^4)^{506} \\cdot 7^2 \\equiv 1 \\cdot 49 \\pmod{100}'}
      ],
      answer: '$49$'
    },
    {
      title: 'Solving a linear congruence',
      level: 2,
      question: 'Find the smallest positive integer $x$ with $7x \\equiv 5 \\pmod{12}$.',
      steps: [
        {text: '$\\gcd(7, 12) = 1$, so $7$ has an inverse mod $12$ and we can “divide by $7$”. Try multiples of $7$ until one is $1$ more than a multiple of $12$.', tex: '7 \\times 7 = 49 = 48 + 1 \\;\\Rightarrow\\; 7^{-1} \\equiv 7'},
        {text: 'Multiply both sides by $7$: the left side becomes $49x \\equiv x$.', tex: 'x \\equiv 7 \\times 5 = 35 \\equiv 11 \\pmod{12}'},
        {text: 'Check: $7 \\times 11 = 77 = 72 + 5$. The smallest positive solution is $11$.'}
      ],
      answer: '$x = 11$'
    },
    {
      title: 'A remainder puzzle (CRT)',
      level: 3,
      question: 'Find the smallest positive integer that leaves remainder $2$ on division by $3$, remainder $3$ on division by $5$, and remainder $2$ on division by $7$.',
      steps: [
        {text: 'Two conditions share the remainder $2$: $3 \\mid n - 2$ and $7 \\mid n - 2$. Since $3$ and $7$ are coprime, $21 \\mid n - 2$.', tex: 'n \\equiv 2 \\pmod{21}'},
        {text: 'Sieve: list numbers $\\equiv 2 \\pmod{21}$ and test the last condition. Only five need testing, as the remainders mod $5$ cycle.', tex: '2, \\; 23, \\; 44, \\; 65, \\; 86'},
        {text: '$23 = 4 \\times 5 + 3$ passes. By the Chinese remainder theorem every solution is $23$ plus a multiple of $105$.', tex: 'n \\equiv 23 \\pmod{105}'}
      ],
      answer: '$23$'
    },
    {
      title: 'Proving “no solutions” with squares mod 4',
      level: 3,
      question: 'How many pairs of integers $(x, y)$ satisfy $x^2 + y^2 = 2027$?',
      steps: [
        {text: 'Try a small modulus where squares are restricted. Mod $4$: even numbers square to $0$ and odd numbers square to $1$, because $(2k + 1)^2 = 4k^2 + 4k + 1$.', tex: 'x^2 \\equiv 0 \\text{ or } 1 \\pmod 4'},
        {text: 'So a sum of two squares can only be $0$, $1$ or $2$ modulo $4$.', tex: 'x^2 + y^2 \\equiv 0, 1, 2 \\pmod 4'},
        {text: 'But $2027 = 4 \\times 506 + 3$. The two sides can never match.', tex: '2027 \\equiv 3 \\pmod 4'}
      ],
      answer: '$0$ pairs'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$6x \\equiv 6 \\pmod 9$, so dividing by $6$ gives $x \\equiv 1 \\pmod 9$.',
      right: 'Divide the modulus by $\\gcd(6, 9) = 3$ as well: $2x \\equiv 2 \\pmod 3$, so $x \\equiv 1 \\pmod 3$, giving $x \\equiv 1, 4, 7 \\pmod 9$.',
      why: 'You may only cancel a factor that is coprime to the modulus. $6 \\times 4 = 24 \\equiv 6 \\pmod 9$ shows $x = 4$ works too.'
    },
    {
      wrong: '$2^{10} \\bmod 7$: reduce the exponent, $10 \\equiv 3 \\pmod 7$, so $2^{10} \\equiv 2^3 \\equiv 1$.',
      right: 'The powers of $2$ mod $7$ cycle with length $3$, so reduce the exponent mod $3$: $10 \\equiv 1$, giving $2^{10} \\equiv 2$.',
      why: 'Exponents count multiplications, not remainders. Check: $2^{10} = 1024 = 7 \\times 146 + 2$.'
    },
    {
      wrong: 'Using a cycle of last digits (mod $10$) to find the last **two** digits.',
      right: 'Last two digits means mod $100$, and the cycle there is usually longer: $3$ has cycle length $4$ mod $10$ but $20$ mod $100$.',
      why: 'Knowing $3^{2026}$ ends in $9$ only fixes the units digit; the tens digit needs the full mod-$100$ calculation ($3^{2026} \\equiv 29$).'
    },
    {
      wrong: 'Assuming any two remainder conditions can be combined: $x \\equiv 1 \\pmod 4$ and $x \\equiv 2 \\pmod 6$.',
      right: 'The Chinese remainder theorem needs coprime moduli. Here $x$ would be odd and even at once, so there is no solution.',
      why: 'With moduli sharing a factor $g$, the two conditions must agree modulo $g$; here they disagree mod $2$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Today is a Wednesday. What day of the week will it be in $1000$ days’ time?',
      answer: {type: 'text', accept: ['Tuesday', 'Tue', 'Tues']},
      hint: 'Days of the week repeat every $7$ days. Find $1000 \\bmod 7$.',
      solution: ['$1000 = 7 \\times 142 + 6$, so $1000$ days is $142$ whole weeks and $6$ days.', 'Six days after a Wednesday is a Tuesday.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the remainder when $1001 \\times 1002 \\times 1003$ is divided by $9$?',
      answer: {type: 'number', value: 6},
      hint: 'Each factor is congruent to its digit sum mod $9$. Reduce before multiplying.',
      solution: ['$1001 \\equiv 2$, $1002 \\equiv 3$, $1003 \\equiv 4 \\pmod 9$ (digit sums).', '$2 \\times 3 \\times 4 = 24 \\equiv 6 \\pmod 9$.', 'The remainder is $6$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'What is the remainder when $2^{100}$ is divided by $7$?',
      answer: {type: 'number', value: 2},
      hint: 'Write out $2, 4, 8, 16, \\dots$ modulo $7$ until you reach $1$.',
      solution: ['Mod $7$: $2^1 \\equiv 2$, $2^2 \\equiv 4$, $2^3 = 8 \\equiv 1$.', '$100 = 3 \\times 33 + 1$, so $2^{100} = (2^3)^{33} \\cdot 2 \\equiv 2$.', 'The remainder is $2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'What is the remainder when $99^{99}$ is divided by $100$?',
      answer: {type: 'number', value: 99},
      hint: '$99$ is very close to $100$. Use a negative residue.',
      solution: ['$99 \\equiv -1 \\pmod{100}$.', '$99^{99} \\equiv (-1)^{99} = -1 \\pmod{100}$.', 'The remainder is $100 - 1 = 99$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A clock with hours $1$ to $12$ shows $9$ o’clock. What hour will it show $100$ hours later?',
      figure: {view: [-4.4, 4.4, -4.2, 4.2], equal: true, items: clockItems(12)},
      answer: {type: 'number', value: 1},
      hint: 'Every $12$ hours the hand returns to where it started.',
      solution: ['$100 = 12 \\times 8 + 4$, so the hand makes $8$ full turns and then moves $4$ hours.', '$9 + 4 = 13 \\equiv 1 \\pmod{12}$.', 'The clock shows $1$ o’clock.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'What are the last two digits of $3^{2026}$? Give them as a two-digit number.',
      answer: {type: 'number', value: 29},
      hint: 'Find a power of $3$ that is $\\equiv 1 \\pmod{100}$. Try $3^{10} = 59\\,049$ first.',
      solution: ['$3^{10} = 59\\,049 \\equiv 49$, so $3^{20} \\equiv 49^2 = 2401 \\equiv 1 \\pmod{100}$.', '$2026 = 20 \\times 101 + 6$, so $3^{2026} \\equiv 3^6 = 729 \\pmod{100}$.', 'The last two digits are $29$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the smallest positive integer $x$ such that $5x \\equiv 7 \\pmod{13}$.',
      answer: {type: 'number', value: 4},
      hint: 'Find the inverse of $5$ modulo $13$: which multiple of $5$ is one more than a multiple of $13$?',
      solution: ['$5 \\times 8 = 40 = 39 + 1$, so $5^{-1} \\equiv 8 \\pmod{13}$.', '$x \\equiv 8 \\times 7 = 56 \\equiv 4 \\pmod{13}$.', 'Check: $5 \\times 4 = 20 = 13 + 7$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'What is the remainder when $7^{2026}$ is divided by $9$?',
      answer: {type: 'number', value: 7},
      hint: 'Find the cycle of powers of $7$ modulo $9$.',
      solution: ['Mod $9$: $7^1 \\equiv 7$, $7^2 = 49 \\equiv 4$, $7^3 \\equiv 28 \\equiv 1$.', '$2026 = 3 \\times 675 + 1$, so $7^{2026} \\equiv 7^1$.', 'The remainder is $7$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Eggs in a basket are counted out. In threes there is $1$ left over, in fours there are $2$ left over, and in fives there are $3$ left over. What is the smallest possible number of eggs?',
      answer: {type: 'number', value: 58},
      hint: 'Start with the fours condition, then sieve with the others. Or notice that each remainder is $2$ less than the divisor.',
      solution: ['Each remainder is $2$ less than the divisor: $n \\equiv -2$ modulo $3$, $4$ and $5$.', 'So $n + 2$ is a multiple of $\\operatorname{lcm}(3, 4, 5) = 60$, and the smallest positive $n$ is $58$.', 'Check: $58 = 19 \\times 3 + 1 = 14 \\times 4 + 2 = 11 \\times 5 + 3$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'For how many integers $n$ with $1 \\le n \\le 100$ is $n^2 - 1$ divisible by $8$?',
      answer: {type: 'number', value: 50},
      hint: 'Consider odd $n$ and even $n$ separately. What are the squares mod $8$?',
      solution: ['If $n = 2k + 1$ is odd, $n^2 - 1 = 4k(k + 1)$, and $k(k + 1)$ is even, so $8 \\mid n^2 - 1$.', 'If $n$ is even, $n^2 - 1$ is odd, so $8$ does not divide it.', 'So exactly the $50$ odd values work.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'What is the remainder when $2^{2026}$ is divided by $11$?',
      answer: {type: 'number', value: 9},
      hint: '$2^5 = 32 \\equiv -1 \\pmod{11}$. What is $2^{10}$?',
      solution: ['$2^5 = 32 \\equiv -1 \\pmod{11}$, so $2^{10} \\equiv 1$.', '$2026 = 10 \\times 202 + 6$, so $2^{2026} \\equiv 2^6 = 64 \\pmod{11}$.', '$64 = 55 + 9$, so the remainder is $9$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'When $n$ is divided by $3, 4, 5, 6$ and $7$, the remainders are $2, 3, 4, 5$ and $6$ respectively. What is the smallest positive value of $n$?',
      answer: {type: 'number', value: 419},
      hint: 'Every remainder is one less than its divisor. What does that say about $n + 1$?',
      solution: ['In each case $n \\equiv -1$, so $n + 1$ is divisible by $3, 4, 5, 6$ and $7$.', '$\\operatorname{lcm}(3, 4, 5, 6, 7) = 2^2 \\cdot 3 \\cdot 5 \\cdot 7 = 420$.', 'The smallest positive $n$ is $420 - 1 = 419$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'What are the last two digits of $2^{2026}$?',
      answer: {type: 'number', value: 64},
      hint: '$2$ is not coprime to $100$. Work modulo $4$ and modulo $25$ separately, then combine.',
      solution: ['Mod $4$: $2^{2026} \\equiv 0$.', 'Mod $25$: $2^{10} = 1024 \\equiv -1$, so $2^{20} \\equiv 1$ and $2^{2026} \\equiv 2^6 = 64 \\equiv 14 \\pmod{25}$.', 'Numbers $\\equiv 14 \\pmod{25}$ below $100$: $14, 39, 64, 89$. Only $64$ is a multiple of $4$, so the last two digits are $64$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'What is the remainder when $1 + 2 + 2^2 + 2^3 + \\dots + 2^{2025}$ is divided by $7$?',
      answer: {type: 'number', value: 1},
      hint: 'Either sum the geometric series first, or group the terms in blocks of three.',
      solution: ['The sum is $2^{2026} - 1$ (a geometric series).', 'Mod $7$, $2^3 \\equiv 1$ and $2026 = 3 \\times 675 + 1$, so $2^{2026} \\equiv 2$.', 'So the sum is $\\equiv 2 - 1 = 1 \\pmod 7$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Find the integer $x$ with $1 \\le x \\le 99$ such that $17x \\equiv 1 \\pmod{100}$.',
      answer: {type: 'number', value: 53},
      hint: 'Run Euclid’s algorithm on $100$ and $17$, then work backwards; or look at the last digit first: $17x$ must end in $1$.',
      solution: ['$17x$ ends in $1$ only if $x$ ends in $3$ (since $7 \\times 3 = 21$).', 'Try $x = 3, 13, 23, \\dots$: $17 \\times 53 = 901 \\equiv 1 \\pmod{100}$, and the smaller ones give $51, 221, 391, 561, 731$.', 'So $x = 53$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Positive integers $a, b, c$ satisfy $a^2 + b^2 = c^2$. What is the largest integer that must divide $abc$ for every such triple?',
      answer: {type: 'number', value: 60},
      hint: 'Look at squares mod $3$, mod $4$ (or $8$) and mod $5$. The triple $(3, 4, 5)$ gives an upper bound.',
      solution: ['$(3, 4, 5)$ gives $abc = 60$, so the answer is a divisor of $60 = 4 \\cdot 3 \\cdot 5$.',
        'Mod $3$ squares are $0$ or $1$: if $3 \\nmid a$ and $3 \\nmid b$ then $c^2 \\equiv 1 + 1 = 2$, which is not a square. Mod $5$ squares are $0, 1, 4$: if $5$ divides none of $a, b, c$ then $a^2 + b^2$ is $1 + 1$, $1 + 4$ or $4 + 4$, that is $2, 0, 3 \\pmod 5$, and none of these is a non-zero square. So $3 \\mid abc$ and $5 \\mid abc$.',
        'If $a$ and $b$ are both even, $4 \\mid ab$. Both odd is impossible ($c^2 \\equiv 2 \\pmod 4$). Otherwise say $a, c$ are odd: $b^2 = (c - a)(c + a)$ with both factors even and their sum $2c \\equiv 2 \\pmod 4$, so one factor is a multiple of $4$ and $8 \\mid b^2$, forcing $4 \\mid b$. Hence $60$ always divides $abc$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Remainder of a product of three nearby numbers
      id: 'g-product-mod', level: 1,
      make(r) {
        const m = r.pick([7, 9, 11, 13]);
        const start = r.int(100, 2100), gap = r.pick([1, 1, 2]);
        const xs = [start, start + gap, start + 2 * gap];
        const res = xs.map(x => x % m), prod = res.reduce((a, b) => a * b, 1), ans = prod % m;
        return {calc: false,
          prompt: `What is the remainder when $${xs.join(' \\times ')}$ is divided by $${m}$?`,
          answer: {type: 'number', value: ans},
          hint: 'Replace each factor by its remainder first; congruences can be multiplied.',
          solution: [`Mod $${m}$: ${xs.map((x, i) => `$${x} \\equiv ${res[i]}$`).join(', ')}.`,
            `$${res.join(' \\times ')} = ${prod}$${prod >= m ? ` $\\equiv ${ans} \\pmod{${m}}$` : ''}.`,
            `The remainder is $${ans}$.`]};
      }
    },
    {
      // Day of the week after (or before) N days
      id: 'g-day-of-week', level: 1,
      make(r) {
        const d0 = r.int(0, 6), N = r.int(40, 5000), back = r.chance(0.3);
        const shift = N % 7, d1 = mod(d0 + (back ? -shift : shift), 7);
        return {calc: false,
          prompt: back ? `Today is a ${DAYS[d0]}. What day of the week was it $${N}$ days ago?` : `Today is a ${DAYS[d0]}. What day of the week will it be in $${N}$ days’ time?`,
          answer: {type: 'text', accept: [DAYS[d1], DAYS[d1].slice(0, 3)]},
          hint: 'Whole weeks do not change the day. Find the remainder on division by $7$.',
          solution: [`$${N} = 7 \\times ${Math.floor(N / 7)} + ${shift}$.`, shift === 0 ? 'A whole number of weeks, so the day is the same.' : `${back ? 'Count back' : 'Count on'} $${shift}$ day${shift === 1 ? '' : 's'} from ${DAYS[d0]}.`, `It ${back ? 'was' : 'will be'} a ${DAYS[d1]}.`]};
      }
    },
    {
      // a^n mod m via the cycle of powers
      id: 'g-power-mod', level: 2,
      make(r) {
        const m = r.pick([5, 7, 9, 11, 13, 17]);
        let a;
        do { a = r.int(2, 30); } while (gcd(a, m) !== 1 || a % m === 1);
        const n = r.int(30, 3000), cyc = cycleMod(a, m), L = cyc.length, ans = powMod(a, n, m);
        const red = a % m === a ? '' : ` ($${a} \\equiv ${a % m}$)`;
        return {calc: false,
          prompt: `What is the remainder when $${a}^{${n}}$ is divided by $${m}$?`,
          answer: {type: 'number', value: ans},
          hint: 'Compute the first few powers modulo the divisor until you reach $1$.',
          solution: [`Powers of $${a}$ mod $${m}$${red}: $${cyc.join(', ')}$, so $${a}^{${L}} \\equiv 1$ and the cycle has length $${L}$.`,
            n % L ? `$${n} = ${L} \\times ${Math.floor(n / L)} + ${n % L}$, so $${a}^{${n}} \\equiv ${a}^{${n % L}}$.` : `$${n} = ${L} \\times ${n / L}$ is a whole number of cycles, so $${a}^{${n}} \\equiv 1$.`,
            `The remainder is $${ans}$.`]};
      }
    },
    {
      // Linear congruence ax ≡ b (mod m) with gcd(a, m) = 1
      id: 'g-linear-congruence', level: 2,
      make(r) {
        let a, m, b;
        do { m = r.pick([7, 9, 10, 11, 12, 13, 14, 15, 16, 17, 19, 20, 23]); a = r.int(2, m - 1); b = r.int(1, m - 1); } while (gcd(a, m) !== 1);
        const inv = inverse(a, m), x = (inv * b) % m || m;
        const story = r.int(0, 2);
        const prompt = story === 0 ? `Find the smallest positive integer $x$ such that $${a}x \\equiv ${b} \\pmod{${m}}$.`
          : story === 1 ? `Find the smallest positive integer $x$ for which $${a}x$ leaves remainder $${b}$ when divided by $${m}$.`
            : `Boxes hold $${a}$ pens each. Some boxes are emptied and the pens shared into bundles of $${m}$, leaving $${b}$ pens over. What is the smallest possible number of boxes?`;
        return {calc: false, prompt, answer: {type: 'number', value: x},
          hint: `$\\gcd(${a}, ${m}) = 1$, so $${a}$ has an inverse mod $${m}$. Find the multiple of $${a}$ that is $1$ more than a multiple of $${m}$.`,
          solution: [`${story === 2 ? `We need $${a}x \\equiv ${b} \\pmod{${m}}$. ` : ''}$${a} \\times ${inv} = ${a * inv} \\equiv 1 \\pmod{${m}}$, so $${a}^{-1} \\equiv ${inv}$.`,
            `Multiply both sides by $${inv}$: $x \\equiv ${inv} \\times ${b} = ${inv * b} \\equiv ${x % m} \\pmod{${m}}$.`,
            `The smallest positive solution is $${x}$; check: $${a} \\times ${x} = ${a * x} = ${m} \\times ${Math.floor(a * x / m)} + ${b}$.`]};
      }
    },
    {
      // Last two digits of a^n, gcd(a, 10) = 1
      id: 'g-last-two-digits', level: 2,
      make(r) {
        let a;
        do { a = r.int(3, 99); } while (gcd(a, 10) !== 1 || a % 100 === 1);
        const cyc = cycleMod(a, 100), L = cyc.length, k = r.int(1, 3);
        const n = L * r.int(Math.ceil(50 / L), Math.floor(3000 / L)) + k, ans = powMod(a, n, 100);
        const chain = [2, 4, 5, 10, 20].filter(e => e <= L);   // L ≤ 6 lists the cycle; otherwise L is 10 or 20
        const show = L <= 6 ? `Powers of $${a}$ mod $100$: $${cyc.join(', ')}$`
          : `Mod $100$: ${chain.map(e => `$${a}^{${e}} \\equiv ${powMod(a, e, 100)}$`).join(', ')}${chain.includes(L) ? '' : `, and $${a}^{${L}} \\equiv 1$`}`;
        const two = ans < 10 ? `0${ans}` : `${ans}`;
        return {calc: false,
          prompt: `What are the last two digits of $${a}^{${n}}$? Give them as a number from $0$ to $99$.`,
          answer: {type: 'number', value: ans},
          hint: 'Work mod $100$ and look for a power of the base that is $\\equiv 1$.',
          solution: [`${show}, so the cycle has length $${L}$.`, `$${n} = ${L} \\times ${Math.floor(n / L)} + ${k}$, so $${a}^{${n}} \\equiv ${a}^{${k}} \\pmod{100}$.`,
            `$${a}^{${k}} = ${a ** k}$${a ** k >= 100 ? ` $\\equiv ${ans}$` : ''}, so the last two digits are $${two}$.`]};
      }
    },
    {
      // Chinese remainder theorem with two or three coprime moduli
      id: 'g-crt', level: 3,
      make(r) {
        let ms;
        do { ms = r.pickN([3, 4, 5, 7, 8, 9, 11], r.chance(0.5) ? 2 : 3); } while (!ms.every((x, i) => ms.every((y, j) => i === j || gcd(x, y) === 1)));
        ms.sort((x, y) => x - y);
        const M = ms.reduce((x, y) => x * y, 1);
        const n = r.int(ms[ms.length - 1] + 1, M - 1), rs = ms.map(x => n % x);
        const story = r.int(0, 2);
        const conds = ms.map((x, i) => `$n \\equiv ${rs[i]} \\pmod{${x}}$`).join(', ');
        const prompt = story === 0 ? `Find the smallest positive integer $n$ with ${conds}.`
          : story === 1 ? `A marching band lines up in rows. ${ms.map((x, i) => `In rows of $${x}$ there ${rs[i] === 1 ? 'is $1$ player' : `are $${rs[i]}$ players`} left over`).join('. ')}. What is the smallest possible size of the band?`
            : `A number leaves remainder ${ms.map((x, i) => `$${rs[i]}$ on division by $${x}$`).join(', ')}. What is the smallest such positive number?`;
        const big = ms[ms.length - 1], list = [];
        for (let x = rs[ms.length - 1] || big; x <= n; x += big) list.push(x);
        return {calc: false, prompt, answer: {type: 'number', value: n || M},
          hint: 'List the numbers that satisfy the condition with the largest divisor, then test them against the others.',
          solution: [`The numbers that leave remainder $${rs[ms.length - 1]}$ on division by $${big}$ are $${list.slice(0, 8).join(', ')}${list.length > 8 ? ', \\dots' : ''}$.`,
            `Test each against the other condition${ms.length > 2 ? 's' : ''}: the first to pass is $${n}$.`,
            `The moduli are coprime, so by the Chinese remainder theorem the solutions are $${n} + ${M}k$; the smallest positive is $${n}$.`]};
      }
    },
    {
      // Remainders all k less than the divisors: n ≡ −k (mod lcm)
      id: 'g-minus-k', level: 3,
      make(r) {
        const sets = [[2, 3, 4, 5, 6], [3, 4, 5, 6], [4, 5, 6], [2, 3, 4, 5, 6, 7], [3, 5, 7], [4, 6, 9], [5, 6, 8], [6, 8, 10], [7, 8, 9], [5, 7, 9]];
        const ds = r.pick(sets), k = r.int(1, Math.min(...ds) - 1);
        const L = ds.reduce((a, b) => lcm(a, b), 1);
        const over = r.chance(0.4) ? r.int(1, 3) * 1000 : 0;
        const q = Math.floor((over + k) / L) + 1, n = q * L - k;
        return {calc: false,
          prompt: `When a positive integer $n$ is divided by ${ds.map(d => `$${d}$`).join(', ')}, the remainders are ${ds.map(d => `$${d - k}$`).join(', ')} respectively. What is the smallest ${over ? `such $n$ greater than $${over}$` : 'possible value of $n$'}?`,
          answer: {type: 'number', value: n},
          hint: `Each remainder is $${k}$ less than its divisor. What can you say about $n + ${k}$?`,
          solution: [`In every case $n \\equiv -${k}$, so $n + ${k}$ is divisible by each of ${ds.map(d => `$${d}$`).join(', ')}.`,
            `$\\operatorname{lcm} = ${L}$, so $n = ${L}m - ${k}$ for a positive integer $m$.`,
            over ? `The smallest such $n$ above $${over}$ is $${L} \\times ${q} - ${k} = ${n}$.` : `The smallest is $${L} - ${k} = ${n}$.`]};
      }
    },
    {
      // Counting n with a square condition modulo 3, 4, 5 or 8
      id: 'g-squares-mod', level: 2,
      make(r) {
        const m = r.pick([3, 4, 5, 8]), c = r.int(1, m - 1), N = r.pick([50, 60, 80, 100, 120, 200]);
        const sq = [...Array(m).keys()].map(x => (x * x) % m);
        const good = [...Array(m).keys()].filter(x => (x * x + c) % m === 0);
        let count = 0; for (let n = 1; n <= N; n++) if ((n * n + c) % m === 0) count++;
        return {calc: false,
          prompt: `For how many integers $n$ with $1 \\le n \\le ${N}$ is $n^2 + ${c}$ divisible by $${m}$?`,
          answer: {type: 'number', value: count},
          hint: `Work out $n^2 \\bmod ${m}$ for each possible remainder of $n$.`,
          solution: [`For $n \\equiv ${[...Array(m).keys()].join(', ')} \\pmod{${m}}$ the squares are $${sq.join(', ')}$.`,
            good.length ? `$n^2 + ${c} \\equiv 0$ needs $n^2 \\equiv ${mod(-c, m)}$, which happens for $n \\equiv ${good.join(', ')} \\pmod{${m}}$.` : `$n^2 + ${c} \\equiv 0$ needs $n^2 \\equiv ${mod(-c, m)}$, which never happens.`,
            good.length ? `Counting those $n$ from $1$ to $${N}$ gives $${count}$.` : 'So the answer is $0$.']};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Clock arithmetic',
        layout: 'split',
        figure: {view: [-4.4, 4.4, -4.2, 4.2], equal: true},
        beats: [
          {say: 'A clock already does modular arithmetic. Nine o’clock plus five hours is two o’clock, because only the remainder after dividing by twelve matters.',
            do: [{title: 'Arithmetic of remainders'}, {draw: clockItems(12)}, {math: '9 + 5 = 14 \\equiv 2 \\pmod{12}', id: 'a'}, {highlight: 'k2'}]},
          {say: 'What about 100 hours after nine o’clock? 100 hours is eight full turns, which change nothing, plus four hours.',
            do: [{math: '100 = 12 \\times 8 + 4', id: 'b'}, {draw: hop(12, 9, 1, 'yellow', 'h1')}]},
          {say: 'So the clock shows nine plus four, thirteen, which is one o’clock.',
            do: [{math: '9 + 100 \\equiv 9 + 4 = 13 \\equiv 1', id: 'c'}, {highlight: 'k1'}, {box: 'c'}]},
          {say: 'We write a is congruent to b modulo m when m divides a minus b. Then a and b leave the same remainder.',
            do: [{clear: 'board'}, {math: 'a \\equiv b \\pmod m \\iff m \\mid a - b', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Reduce first',
        layout: 'board',
        beats: [
          {say: 'Congruences can be added and multiplied. So reduce every number before you do anything else. Here is a product of three years, divided by seven.',
            do: [{title: 'Reduce, then multiply'}, {math: '2024 \\times 2025 \\times 2026 \\bmod 7', id: 'a'}]},
          {say: '2023 is seven times 289, so the three years are one, two and three more than a multiple of seven.',
            do: [{math: '2024 \\equiv 1, \\quad 2025 \\equiv 2, \\quad 2026 \\equiv 3', id: 'b'}]},
          {say: 'Multiply the small numbers. One times two times three is six. The remainder is six, with no big multiplication at all.',
            do: [{math: '1 \\times 2 \\times 3 = 6', id: 'c'}, {box: 'c'}]},
          {say: 'Negative remainders help too. 99 is minus one, modulo 100. So 99 to the power 99 is minus one, which is 99.',
            do: [{clear: 'board'}, {math: '99 \\equiv -1 \\pmod{100}', id: 'd'}, {math: '99^{99} \\equiv (-1)^{99} = -1 \\equiv 99', id: 'e'}]}
        ]
      },
      {
        chapter: 'Cycles of powers',
        layout: 'split',
        figure: {view: [-4.4, 4.4, -4.2, 4.2], equal: true},
        beats: [
          {say: 'Now powers. Here is a clock with seven positions, zero to six. Start at two and keep multiplying by two.',
            do: [{title: 'Powers modulo 7'}, {draw: clockItems(7)}, {highlight: 'k2'}]},
          {say: 'Two times two is four. Four times two is eight, which is one. Then back to two. The powers of two go round a loop of length three.',
            do: [{draw: [hop(7, 2, 4, 'yellow', 'h1'), hop(7, 4, 1, 'yellow', 'h2'), hop(7, 1, 2, 'yellow', 'h3')]}, {math: '2 \\to 4 \\to 1 \\to 2 \\to \\cdots', id: 'a'}]},
          {say: 'So two cubed is one, and any block of three twos does nothing. For two to the power 100, divide 100 by three. The remainder is one, so the answer is two.',
            do: [{math: '100 = 3 \\times 33 + 1', id: 'b'}, {math: '2^{100} = (2^3)^{33} \\cdot 2 \\equiv 2', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. What is the remainder when two to the power fifty is divided by seven?',
            do: [{clear: 'board'}, {try: 'Find $2^{50} \\bmod 7$.', seconds: 7}]},
          {say: 'Fifty is three times sixteen, plus two. So it is two squared, which is four.',
            do: [{answer: '$50 = 3 \\times 16 + 2$, so $2^{50} \\equiv 2^2 = 4$'}]}
        ]
      },
      {
        chapter: 'Last two digits',
        layout: 'board',
        beats: [
          {say: 'The last two digits of a number are its remainder modulo 100. Find the last two digits of seven to the power 2026.',
            do: [{title: 'Working mod 100'}, {math: '7^{2026} \\bmod 100', id: 'a'}]},
          {say: 'Compute powers of seven, keeping only two digits. Seven, 49, 343 which is 43, and 43 times seven is 301, which is one.',
            do: [{math: '7, \\; 49, \\; 43, \\; 01', id: 'b'}]},
          {say: 'So seven to the four is one, mod 100. 2026 is four times 506, plus two. The answer is seven squared: 49.',
            do: [{math: '7^{2026} = (7^4)^{506} \\cdot 7^2 \\equiv 49', id: 'c'}, {box: 'c'}]},
          {say: 'Your turn. What are the last two digits of seven to the power 99?',
            do: [{clear: 'board'}, {try: 'Last two digits of $7^{99}$?', seconds: 7}]},
          {say: '99 is four times 24, plus three. So it is seven cubed, 343. The last two digits are 43.',
            do: [{answer: '$7^{99} \\equiv 7^3 = 343$, so $43$'}]}
        ]
      },
      {
        chapter: 'Dividing with inverses',
        layout: 'board',
        beats: [
          {say: 'Solve seven x is congruent to five, modulo twelve. We cannot just divide by seven. Instead, find a number that undoes seven.',
            do: [{title: 'Inverses'}, {math: '7x \\equiv 5 \\pmod{12}', id: 'a'}]},
          {say: 'Seven times seven is 49, which is one more than 48. So multiplying by seven undoes multiplying by seven. Seven is its own inverse here.',
            do: [{math: '7 \\times 7 = 49 \\equiv 1 \\pmod{12}', id: 'b'}]},
          {say: 'Multiply both sides by seven. The left becomes x. The right is 35, which is eleven. Check: seven times eleven is 77, five more than 72.',
            do: [{math: 'x \\equiv 35 \\equiv 11 \\pmod{12}', id: 'c'}, {box: 'c'}]},
          {say: 'An inverse exists only when the number and the modulus are coprime. Six x congruent to six, mod nine, has three solutions mod nine: one, four and seven.',
            do: [{clear: 'board'}, {math: '6x \\equiv 6 \\pmod 9 \\;\\Rightarrow\\; x \\equiv 1 \\pmod 3', id: 'd'}, {text: 'Divide the modulus by the common factor too.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Chinese remainder theorem',
        layout: 'split',
        figure: {view: [-4, 92, -3, 4]},
        beats: [
          {say: 'Find the smallest number that leaves remainder two on division by three, three on division by five, and two on division by seven.',
            do: [{title: 'Gluing congruences'}, {math: 'n \\equiv 2 \\;(3), \\quad n \\equiv 3 \\;(5), \\quad n \\equiv 2 \\;(7)', id: 'a'}]},
          {say: 'Two of the conditions share the remainder two. Three and seven both divide n minus two, so 21 does.',
            do: [{math: 'n \\equiv 2 \\pmod{21}', id: 'b'}, {draw: [{seg: [[0, 0], [90, 0]], color: 'muted'}, ...[2, 23, 44, 65, 86].map(x => ({point: [x, 0], color: 'white', label: `$${x}$`, anchor: 's', id: `n${x}`}))]}]},
          {say: 'Now sieve. Two leaves remainder two on division by five. 23 leaves remainder three. That is the one.',
            do: [{draw: {point: [23, 0], color: 'yellow', id: 'win'}}, {highlight: 'n23'}, {math: '23 = 4 \\times 5 + 3', id: 'c'}]},
          {say: 'Because three, five and seven are coprime, the solution repeats every 105. The smallest positive answer is 23.',
            do: [{math: 'n \\equiv 23 \\pmod{105}', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Squares rule things out',
        layout: 'board',
        beats: [
          {say: 'Squares are fussy about remainders. An even number squared is a multiple of four. An odd number squared is one more than a multiple of four.',
            do: [{title: 'Squares mod 4'}, {math: '(2k)^2 = 4k^2, \\qquad (2k + 1)^2 = 4(k^2 + k) + 1', id: 'a'}]},
          {say: 'So a sum of two squares can only be zero, one or two, modulo four. Never three.',
            do: [{math: 'x^2 + y^2 \\equiv 0, 1, 2 \\pmod 4', id: 'b'}]},
          {say: 'Can x squared plus y squared equal 2027? 2027 is three, modulo four. So there are no solutions at all, and we did not need to try a single pair.',
            do: [{math: '2027 \\equiv 3 \\pmod 4 \\;\\Rightarrow\\; \\text{no solutions}', id: 'c'}, {box: 'c'}]},
          {say: 'Modulo eight, odd squares are always one, so squares are zero, one or four. Three squares can never add to seven, modulo eight.',
            do: [{math: 'n^2 \\equiv 0, 1, 4 \\pmod 8', id: 'd'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Two traps. First, never reduce an exponent by the modulus. Reduce it by the cycle length. Two to the ten, mod seven, is two, not one.',
            do: [{title: 'Watch out'}, {math: '2^{10} \\not\\equiv 2^{10 \\bmod 7}', id: 'a'}, {math: '2^{10} \\equiv 2^{10 \\bmod 3} = 2 \\pmod 7', id: 'b'}]},
          {say: 'Second, the Chinese remainder theorem needs coprime moduli. One mod four and two mod six cannot both hold: the first says odd, the second says even.',
            do: [{math: 'x \\equiv 1 \\;(4), \\; x \\equiv 2 \\;(6): \\text{ impossible}', id: 'c'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Reduce first, then add or multiply. Use negative residues like minus one when they help.',
            do: [{title: 'Recap'}, {list: ['Reduce, then compute', '$99 \\equiv -1 \\pmod{100}$']}]},
          {say: 'Powers go round in cycles: find the power that gives one, and reduce the exponent by the cycle length. Last two digits means modulo 100.',
            do: [{list: ['$a^L \\equiv 1 \\Rightarrow a^n \\equiv a^{n \\bmod L}$', 'Last two digits: mod $100$']}]},
          {say: 'Divide using inverses, glue coprime conditions with the Chinese remainder theorem, and use squares mod four or eight to rule equations out. Now try the practice questions.',
            do: [{list: ['Inverse when $\\gcd(a, m) = 1$', 'CRT for coprime moduli', 'Squares: $0, 1 \\pmod 4$']}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
