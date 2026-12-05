// Number bases (Vertex contest tier): place value in base b, converting both ways by repeated division,
// grouping binary digits into base 8, arithmetic and carrying in base b, finding an unknown base, numerals
// that are squares in every base (121_b = (b + 1)^2), the digit-sum test for b − 1 and the alternating test
// for b + 1, trailing zeros in base b, binary as sums of distinct powers of 2, numbers using only the digits
// 0 and 1, palindromes in two bases and counting numerals with digit conditions. Contest style, no calculator.

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const toB = (n, b) => n.toString(b);           // bases up to 10 here, so digits are 0–9
const sub = (s, b) => `${s}_{${b}}`;
/** A polynomial in b from non-negative coefficients [c_k, …, c_0], e.g. [2, 0, 3] → 2b^2 + 3. */
const pb = cs => cs.map((c, i) => [c, cs.length - 1 - i]).filter(([c]) => c)
  .map(([c, e]) => (e === 0 ? `${c}` : `${c === 1 ? '' : c}${e === 1 ? 'b' : `b^{${e}}`}`)).join(' + ') || '0';
/** Place-value expansion of a base-b numeral, e.g. 2 \times 125 + 3 \times 25 + 0 \times 5 + 1. */
const expand = (s, b, skipZero = false) => s.split('').map((d, i) => [d, b ** (s.length - 1 - i)])
  .filter(([d]) => !(skipZero && d === '0'))
  .map(([d, p]) => (p === 1 ? d : d === '1' && skipZero ? `${p}` : `${d} \\times ${p}`)).join(' + ');
/** Repeated division of n by b: [[n, q, r], …] until the quotient is 0. */
function divChain(n, b) {
  const out = [];
  for (let x = n; x > 0; x = Math.floor(x / b)) out.push([x, Math.floor(x / b), x % b]);
  return out;
}
const chainTex = (n, b) => divChain(n, b).map(([x, q, r]) => `${x} \\div ${b} = ${q} \\text{ r } ${r}`).join(', \\; ');
const binom = (n, k) => { let c = 1; for (let i = 1; i <= k; i++) c = c * (n - k + i) / i; return Math.round(c); };
/** Exponent of prime p in N! (Legendre). */
const legendre = (N, p) => { let s = 0; for (let q = p; q <= N; q *= p) s += Math.floor(N / q); return s; };
const legendreTex = (N, p) => { const t = []; for (let q = p; q <= N; q *= p) t.push(`\\lfloor ${N}/${q} \\rfloor`); return t.join(' + '); };
function factorise(n) {
  const out = [];
  for (let p = 2; p <= n; p++) { let e = 0; while (n % p === 0) { n /= p; e++; } if (e) out.push([p, e]); }
  return out;
}
const pf = fs => fs.map(([p, e]) => (e === 1 ? `${p}` : `${p}^{${e}}`)).join(' \\cdot ');
const th = n => (n % 100 >= 11 && n % 100 <= 13 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const word = n => ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] ?? String(n);

// Place-value boxes for the video: headers above, digits inside, contributions below.
const pvBox = (x, txt, id, color = 'blue', fill = false) => ({rect: [[x, 1.7], 1.9, 1.9], color, fill, ...(txt ? {label: txt} : {}), id});
const PV_X = [0.5, 2.85, 5.2, 7.55];
const pvHead = (vals, y = 4.3) => vals.map((v, i) => ({label: [PV_X[i] + 0.95, y], text: `$${v}$`, color: 'muted'}));
// Six binary places for 45 = 101101_2.
const BX = [0.2, 1.85, 3.5, 5.15, 6.8, 8.45];
const bitBox = (i, bit, id) => ({rect: [[BX[i], 2], 1.35, 1.35], color: bit ? 'yellow' : 'muted', fill: !!bit, label: `$${bit}$`, id});
// Digit slots for counting.
const slot = (x, txt, id, color = 'blue') => ({rect: [[x, 1.4], 1.8, 1.8], color, label: txt, id});

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'nt-bases',
  title: 'Number bases',
  unit: 'number',
  tier: 'contest',
  requires: ['nt-digits'],
  contests: ['AMC 10', 'AMC 12', 'UKMT Intermediate', 'AIME'],
  summary: 'Write numbers in any base: convert both ways, carry in base b, find an unknown base, test divisibility by b − 1 and b + 1, and count numerals with digit conditions.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Base ten is an accident of having ten fingers. In base $b$ each place is worth $b$ times the place to its right, and the digits run from $0$ to $b - 1$. Contest problems use other bases to hide simple algebra: $121_{b}$ is a perfect square in every base, a base-$7$ number is divisible by $6$ exactly when its digit sum is, and the numbers that use only $0$s and $1$s in base $3$ line up with the binary numbers.',
    sections: [
      {
        title: 'Place value in base b',
        body: [
          'The numeral $\\overline{d_k \\ldots d_1 d_0}_{b}$ means $d_k b^k + \\dots + d_1 b + d_0$, where every digit satisfies $0 \\le d_i \\le b - 1$. For example $2301_{5} = 2 \\times 125 + 3 \\times 25 + 0 \\times 5 + 1 = 326$.',
          'A $k$-digit numeral in base $b$ lies between $b^{k-1}$ and $b^k - 1$. So the largest four-digit number in base $6$ is $5555_{6} = 6^4 - 1 = 1295$, and a number $N$ has exactly three digits in base $b$ when $b^2 \\le N < b^3$.',
          'Subscripts name the base. A numeral with no subscript is in base ten, and a digit that is not smaller than the base (like the $5$ in “$25_{4}$”) means the numeral is not allowed.'
        ],
        formula: '\\overline{d_k \\ldots d_1 d_0}_{b} = d_k b^k + \\dots + d_1 b + d_0',
        tip: 'In an unknown-base problem the base must be larger than every digit you see. Write that condition down first.'
      },
      {
        title: 'Converting into base b',
        body: [
          'Divide by $b$ again and again. The remainders are the digits, **last digit first**, so read them from the bottom up. For $326$ in base $7$: $326 = 7 \\times 46 + 4$, $46 = 7 \\times 6 + 4$, $6 = 7 \\times 0 + 6$, so $326 = 644_{7}$.',
          'Or work from the top: find the largest power of $b$ that fits and see how many times it goes. $326 = 6 \\times 49 + 32$ and $32 = 4 \\times 7 + 4$, giving $644_{7}$ again.',
          'Bases that are powers of each other convert by **grouping**: since $8 = 2^3$, split a binary numeral into blocks of three from the right. $1\\,011\\,011_{2} = 133_{8}$, because $011_{2} = 3$ and $001_{2} = 1$.'
        ],
        tip: 'Check a conversion by expanding the answer back into base ten. It takes ten seconds and catches reversed digits.'
      },
      {
        title: 'Arithmetic and unknown bases',
        body: [
          'Column arithmetic works in any base, but you carry when a column reaches $b$. In base $8$: $57_{8} + 26_{8}$ has units $7 + 6 = 13 = 8 + 5$, so write $5$ and carry $1$; then $5 + 2 + 1 = 8$, so write $0$ and carry $1$. The answer is $105_{8}$.',
          'To find an unknown base, turn every numeral into a polynomial in $b$ and solve. $25_{b} + 36_{b} = 63_{b}$ becomes $5b + 11 = 6b + 3$, so $b = 8$, which is allowed because every digit is below $8$.',
          'Some numerals are special in every base: $121_{b} = b^2 + 2b + 1 = (b + 1)^2$ is always a square, $1331_{b} = (b + 1)^3$ is always a cube, and $144_{b} = (b + 2)^2$.'
        ],
        formula: '121_{b} = (b + 1)^2, \\qquad 1331_{b} = (b + 1)^3'
      },
      {
        title: 'Divisibility tests in base b',
        body: [
          'Since $b \\equiv 1 \\pmod{b - 1}$, every power of $b$ is $\\equiv 1$, so a base-$b$ number is congruent to its **digit sum** modulo $b - 1$. This is the base-$b$ version of the test for $9$: in base $7$ the digit sum tests for $6$, and so also for $2$ and $3$.',
          'Since $b \\equiv -1 \\pmod{b + 1}$, the powers of $b$ alternate $1, -1, 1, \\dots$, so the **alternating digit sum** (from the right) tests for $b + 1$. In base $6$, $3432_{6}$ gives $2 - 3 + 4 - 3 = 0$, so it is divisible by $7$.',
          'The last digit is the remainder on division by $b$, and $N$ ends in exactly $k$ zeros in base $b$ when $b^k \\mid N$ but $b^{k+1} \\nmid N$. For $n!$ in base $12 = 2^2 \\cdot 3$, count the pairs of $2$s and the $3$s and take the smaller.'
        ],
        formula: 'N \\equiv \\text{digit sum} \\pmod{b - 1}, \\qquad N \\equiv \\text{alternating sum} \\pmod{b + 1}'
      },
      {
        title: 'Binary, and counting numerals',
        body: [
          'In base $2$ every digit is $0$ or $1$, so writing $N$ in binary means writing it as a sum of **distinct powers of $2$**, and that can be done in exactly one way: $45 = 32 + 8 + 4 + 1 = 101101_{2}$.',
          'The numbers whose base-$3$ digits are all $0$ or $1$ (the sums of distinct powers of $3$) come in the same order as the binary numerals $1, 10, 11, 100, \\dots$ So the $n$th of them is $n$ written in binary, then read in base $3$.',
          'Count numerals with **digit slots**, as in base ten: there are $(b - 1)\\,b^{k-1}$ numerals with $k$ digits in base $b$ (the first digit cannot be $0$), and there are $\\binom{m}{k}$ numbers below $2^m$ with exactly $k$ ones in binary.'
        ],
        tip: 'A palindrome in two bases is found by listing the palindromes in the larger base (there are fewer) and testing each in the smaller one.'
      }
    ],
    keyFacts: [
      {label: 'Place value', tex: '\\overline{d_k \\ldots d_0}_{b} = d_k b^k + \\dots + d_1 b + d_0, \\; 0 \\le d_i < b'},
      {label: 'Into base $b$: remainders, read bottom up', tex: '326 = 644_{7}'},
      {label: 'Squares and cubes in every base', tex: '121_{b} = (b + 1)^2, \\quad 1331_{b} = (b + 1)^3'},
      {label: 'Test for $b - 1$: digit sum', tex: 'b \\equiv 1 \\pmod{b - 1}'},
      {label: 'Test for $b + 1$: alternating sum', tex: 'b \\equiv -1 \\pmod{b + 1}'},
      {label: 'Numerals with $k$ digits in base $b$', tex: '(b - 1)\\,b^{k-1}'},
      {label: 'Binary to base $8$: groups of three', tex: '1\\,011\\,011_{2} = 133_{8}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'From base five to base seven',
      level: 1,
      question: 'Write $2301_{5}$ in base $7$.',
      steps: [
        {text: 'Going between two bases that are not powers of each other, pass through base ten. Expand by place value: the places in base $5$ are worth $125, 25, 5, 1$.', tex: '2301_{5} = 2 \\times 125 + 3 \\times 25 + 0 \\times 5 + 1 = 326'},
        {text: 'Now divide by $7$ repeatedly. Each remainder is the next digit, starting from the units, because $326 = 7q + r$ means $r$ is what is left after the sevens are taken out.', tex: '326 = 7 \\times 46 + 4, \\quad 46 = 7 \\times 6 + 4, \\quad 6 = 7 \\times 0 + 6'},
        {text: 'Read the remainders from the bottom up, since the last division gives the highest place. Check: $6 \\times 49 + 4 \\times 7 + 4 = 294 + 28 + 4 = 326$.', tex: '326 = 644_{7}'}
      ],
      answer: '$644_{7}$'
    },
    {
      title: 'An unknown base',
      level: 1,
      question: 'In which base $b$ is $25_{b} + 36_{b} = 63_{b}$?',
      steps: [
        {text: 'The digit $6$ appears, so whatever the base is, it must be at least $7$. Write down that condition before solving.', tex: 'b \\ge 7'},
        {text: 'Turn each numeral into an expression in $b$ by place value: a two-digit numeral $\\overline{xy}_{b}$ is $xb + y$.', tex: '(2b + 5) + (3b + 6) = 6b + 3'},
        {text: 'Collect terms: $5b + 11 = 6b + 3$, so $b = 8$. This satisfies $b \\ge 7$, so it is allowed. Check in base $8$: $5 + 6 = 11 = 8 + 3$, write $3$ carry $1$, and $2 + 3 + 1 = 6$.', tex: 'b = 8'}
      ],
      answer: '$b = 8$'
    },
    {
      title: 'A square in every base',
      level: 2,
      question: 'For some base $b$, the numeral $169_{b}$ equals $2025$. Find $b$.',
      steps: [
        {text: 'Expand by place value. The digits $1, 6, 9$ are the coefficients of the perfect square $(b + 3)^2 = b^2 + 6b + 9$, just as $169 = 13^2$ in base ten.', tex: '169_{b} = b^2 + 6b + 9 = (b + 3)^2'},
        {text: 'So $(b + 3)^2 = 2025 = 45^2$. Both sides are positive, so take positive square roots.', tex: 'b + 3 = 45'},
        {text: 'Hence $b = 42$, and the base is bigger than the digit $9$, so $169_{42}$ is a valid numeral.', tex: 'b = 42'}
      ],
      answer: '$b = 42$'
    },
    {
      title: 'A missing digit in base seven',
      level: 2,
      question: 'The base-$7$ numeral $3\\square 51_{7}$ is divisible by $6$. What is the missing digit?',
      steps: [
        {text: 'Six is one less than the base. Since $7 \\equiv 1 \\pmod 6$, every power of $7$ is $\\equiv 1$, so the number is congruent to its digit sum modulo $6$.', tex: '3\\square 51_{7} \\equiv 3 + \\square + 5 + 1 = 9 + \\square \\pmod 6'},
        {text: 'We need $9 + \\square$ to be a multiple of $6$. The missing digit is a base-$7$ digit, so it is between $0$ and $6$, and only one value works.', tex: '9 + \\square = 12 \\;\\Rightarrow\\; \\square = 3'},
        {text: 'Check by expanding: $3351_{7} = 3 \\times 343 + 3 \\times 49 + 5 \\times 7 + 1 = 1212 = 6 \\times 202$.', tex: '3351_{7} = 1212 = 6 \\times 202'}
      ],
      answer: '$3$'
    },
    {
      title: 'Sums of distinct powers of three',
      level: 3,
      question: 'The positive integers that are sums of distinct powers of $3$ are listed in increasing order: $1, 3, 4, 9, 10, 12, 13, \\dots$ What is the $100$th number in the list?',
      steps: [
        {text: 'A sum of distinct powers of $3$ is exactly a number whose base-$3$ digits are all $0$ or $1$. The list is $1_{3}, 10_{3}, 11_{3}, 100_{3}, \\dots$', tex: '1, 3, 4, 9, 10, \\ldots = 1_{3}, 10_{3}, 11_{3}, 100_{3}, 101_{3}, \\ldots'},
        {text: 'These $0$–$1$ strings appear in the same order as the binary numerals $1, 10, 11, 100, \\dots$, because comparing two such strings works the same way in base $2$ and base $3$ (longer is bigger; then the first difference decides). So the $n$th term is $n$ in binary, read in base $3$.', tex: '100 = 64 + 32 + 4 = 1100100_{2}'},
        {text: 'Read the same digits in base $3$.', tex: '1100100_{3} = 3^6 + 3^5 + 3^2 = 729 + 243 + 9 = 981'}
      ],
      answer: '$981$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading the remainders from the top: $326 \\div 7$ gives remainders $4, 4, 6$, so $326 = 446_{7}$.',
      right: 'The first remainder is the **units** digit, so read from the bottom up: $326 = 644_{7}$.',
      why: 'Expand to check: $446_{7} = 4 \\times 49 + 4 \\times 7 + 6 = 230$, not $326$.'
    },
    {
      wrong: 'In base $5$, $4 + 3 = 7$, so $34_{5} + 13_{5} = 47_{5}$.',
      right: 'There is no digit $7$ in base $5$. $4 + 3 = 7 = 5 + 2$: write $2$, carry $1$, then $3 + 1 + 1 = 5 = 10_{5}$. So $34_{5} + 13_{5} = 102_{5}$.',
      why: 'Every digit in base $b$ is at most $b - 1$; reaching $b$ in a column means a carry. Check: $19 + 8 = 27 = 102_{5}$.'
    },
    {
      wrong: 'Using the digit-sum test for $9$ in base $7$: “$3351_{7}$ has digit sum $12$, not a multiple of $9$, so it is not divisible by $9$, and it is not divisible by $6$ either.”',
      right: 'In base $b$ the digit sum tests for $b - 1$ (and its factors). In base $7$ it tests for $6$: digit sum $12$ means $3351_{7}$ **is** divisible by $6$.',
      why: 'The test for $9$ in base ten works because $10 \\equiv 1 \\pmod 9$. In base $7$ the useful fact is $7 \\equiv 1 \\pmod 6$.'
    },
    {
      wrong: '$12_{b} + 12_{b} = 24_{b}$ for every base $b$, so the equation has infinitely many solutions including $b = 3$.',
      right: 'The numeral $24_{b}$ needs $b \\ge 5$, so the solutions are $b = 5, 6, 7, \\dots$ only.',
      why: 'A digit must be smaller than the base. Always list the bound “$b >$ largest digit” before solving.'
    },
    {
      wrong: 'There are $6^3 = 216$ three-digit numerals in base $6$.',
      right: 'The first digit cannot be $0$, so there are $5 \\times 6 \\times 6 = 180$. (Equivalently, the numbers from $36$ to $215$.)',
      why: '$6^3$ counts all strings of three base-$6$ digits, including $000$ to $055$, which are really one- and two-digit numbers.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write the binary number $1011011_{2}$ in base ten.',
      answer: {type: 'number', value: 91},
      hint: 'The places are worth $64, 32, 16, 8, 4, 2, 1$. Add the places that hold a $1$.',
      solution: ['The ones sit in the $64$, $16$, $8$, $2$ and $1$ places.', '$64 + 16 + 8 + 2 + 1 = 91$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write $100$ in base $3$. Type the digits as a single number.',
      answer: {type: 'number', value: 10201},
      hint: 'Divide by $3$ repeatedly and read the remainders from the bottom up, or use the powers $81, 27, 9, 3, 1$.',
      solution: ['$100 = 81 + 19$, and $19 = 2 \\times 9 + 1$.', 'So $100 = 1 \\times 81 + 0 \\times 27 + 2 \\times 9 + 0 \\times 3 + 1$.', 'In base $3$ this is $10201_{3}$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Write $2025$ in base $5$. Type the digits as a single number.',
      answer: {type: 'number', value: 31100},
      hint: 'The places in base $5$ are worth $625, 125, 25, 5, 1$.',
      solution: ['$2025 = 3 \\times 625 + 150$, and $150 = 1 \\times 125 + 25 = 1 \\times 125 + 1 \\times 25$.', 'So $2025 = 3 \\times 625 + 1 \\times 125 + 1 \\times 25 + 0 \\times 5 + 0$.', 'In base $5$ this is $31100_{5}$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'What is the largest number that can be written with four digits in base $6$? Give your answer in base ten.',
      answer: {type: 'number', value: 1295},
      hint: 'Every digit should be as large as possible. What is one more than $5555_{6}$?',
      solution: ['The largest four-digit numeral is $5555_{6}$.', 'Adding $1$ gives $10000_{6} = 6^4 = 1296$.', 'So $5555_{6} = 1296 - 1 = 1295$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'In some base $b$, the numeral $34_{b}$ stands for the number twenty-five. What is $b$?',
      answer: {type: 'number', value: 7},
      hint: '$34_{b} = 3b + 4$.',
      solution: ['By place value $34_{b} = 3b + 4$.', '$3b + 4 = 25$ gives $b = 7$, which is larger than both digits, so it is allowed.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Work out $57_{8} + 26_{8}$, giving your answer in base $8$. Type the digits as a single number.',
      answer: {type: 'number', value: 105},
      hint: 'Add column by column and carry whenever a column reaches $8$.',
      solution: ['Units: $7 + 6 = 13 = 8 + 5$. Write $5$, carry $1$.', 'Eights: $5 + 2 + 1 = 8 = 8 + 0$. Write $0$, carry $1$.', 'The answer is $105_{8}$. Check: $47 + 22 = 69 = 64 + 5$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'In which base $b$ is $13_{b} \\times 15_{b} = 243_{b}$?',
      answer: {type: 'number', value: 6},
      hint: 'Write both sides as polynomials in $b$. The base must be bigger than $5$.',
      solution: ['$(b + 3)(b + 5) = b^2 + 8b + 15$, and $243_{b} = 2b^2 + 4b + 3$.', 'Setting them equal: $b^2 - 4b - 12 = 0$, that is $(b - 6)(b + 2) = 0$.', 'So $b = 6$, which is bigger than every digit. Check: $9 \\times 11 = 99 = 2 \\times 36 + 4 \\times 6 + 3$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'When $20!$ is written in base $6$, how many zeros does it end with?',
      answer: {type: 'number', value: 8},
      hint: 'Each final zero in base $6$ is a factor $6 = 2 \\times 3$. Which prime runs out first?',
      solution: ['The number of final zeros is the largest $k$ with $6^k \\mid 20!$, so count the factors $2$ and $3$.', 'Threes: $\\lfloor 20/3 \\rfloor + \\lfloor 20/9 \\rfloor = 6 + 2 = 8$. Twos: $10 + 5 + 2 + 1 = 18$.', 'There are only $8$ threes to pair with twos, so $20!$ ends in $8$ zeros.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The base-$6$ numeral $34\\square 2_{6}$ is divisible by $7$. What is the missing digit?',
      answer: {type: 'number', value: 3},
      hint: '$6 \\equiv -1 \\pmod 7$. Use the alternating digit sum.',
      solution: ['Since $6 \\equiv -1 \\pmod 7$, the places are worth $-1, 1, -1, 1$ from the left (reading $6^3, 6^2, 6, 1$).', 'So $34\\square 2_{6} \\equiv 2 - \\square + 4 - 3 = 3 - \\square \\pmod 7$.', 'The digit is between $0$ and $5$, so $\\square = 3$. Check: $3432_{6} = 812 = 7 \\times 116$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'What is the smallest base $b$ in which $2025$ is written with exactly three digits?',
      answer: {type: 'number', value: 13},
      hint: 'A number has three digits in base $b$ when $b^2 \\le N < b^3$.',
      solution: ['We need $2025 < b^3$ (and $b^2 \\le 2025$).', '$12^3 = 1728 < 2025$ but $13^3 = 2197 > 2025$.', 'And $13^2 = 169 \\le 2025$, so the smallest base is $13$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'How many positive integers less than $256$ have exactly three $1$s when written in binary?',
      answer: {type: 'number', value: 56},
      hint: 'Numbers below $256 = 2^8$ fit in eight binary places (with leading zeros).',
      solution: ['Every positive integer below $2^8$ is a string of $8$ binary digits, allowing leading zeros.', 'Choosing which $3$ of the $8$ places hold a $1$ gives exactly one number each time.', 'So there are $\\binom{8}{3} = 56$ such numbers.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'For some base $b$, the numeral $1331_{b}$ equals $1728$. Find $b$.',
      answer: {type: 'number', value: 11},
      hint: 'The digits $1, 3, 3, 1$ are the coefficients of a cube.',
      solution: ['$1331_{b} = b^3 + 3b^2 + 3b + 1 = (b + 1)^3$.', '$1728 = 12^3$, so $b + 1 = 12$.', 'Hence $b = 11$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'What is the smallest integer greater than $10$ that is a palindrome both in base $2$ and in base $5$?',
      answer: {type: 'number', value: 31},
      hint: 'There are fewer palindromes in base $5$. List them in order and test each in binary.',
      solution: ['Base-$5$ palindromes above $10$: $22_{5} = 12$, $33_{5} = 18$, $44_{5} = 24$, $101_{5} = 26$, $111_{5} = 31$, …', 'In binary: $12 = 1100_{2}$, $18 = 10010_{2}$, $24 = 11000_{2}$, $26 = 11010_{2}$, none of them palindromes.', '$31 = 11111_{2}$ is a palindrome, so the answer is $31$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'For how many integers $b$ with $3 \\le b \\le 2025$ is the base-$b$ numeral $2112_{b}$ divisible by $b - 1$?',
      answer: {type: 'number', value: 3},
      hint: 'Modulo $b - 1$, a base-$b$ number is congruent to its digit sum.',
      solution: ['$b \\equiv 1 \\pmod{b - 1}$, so $2112_{b} \\equiv 2 + 1 + 1 + 2 = 6 \\pmod{b - 1}$.', 'So we need $b - 1 \\mid 6$, with $b - 1 \\ge 2$: $b - 1 = 2, 3$ or $6$.', 'That gives $b = 3, 4, 7$: three bases.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A positive integer $N$ is written $\\overline{abc}_{7}$ in base $7$ and $\\overline{cba}_{9}$ in base $9$, with the same three digits reversed. Find $N$ in base ten.',
      answer: {type: 'number', value: 248},
      hint: 'Set $49a + 7b + c = 81c + 9b + a$. The digits are at most $6$ and $a, c \\ge 1$.',
      solution: ['Equating place values: $49a + 7b + c = 81c + 9b + a$, so $48a = 2b + 80c$, that is $24a = b + 40c$.', '$b = 24a - 40c$ must be a digit from $0$ to $6$, and $24a - 40c = 8(3a - 5c)$ is a multiple of $8$, so $b = 0$ and $3a = 5c$.', 'With digits at most $6$: $a = 5$, $c = 3$. So $N = 503_{7} = 245 + 3 = 248$, and indeed $305_{9} = 243 + 5 = 248$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The number $2^{2025} - 1$ is written in base $4$. What is the sum of its digits (in base ten)?',
      answer: {type: 'number', value: 3037},
      hint: 'In binary it is $2025$ ones. Base $4$ groups binary digits in pairs.',
      solution: ['$2^{2025} - 1$ in binary is a string of $2025$ ones.', 'Since $4 = 2^2$, group them in pairs from the right: $1012$ pairs $11_{2} = 3$, plus a single $1$ at the front.', 'So the base-$4$ numeral is $1$ followed by $1012$ threes, with digit sum $1 + 3 \\times 1012 = 3037$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The positive integers that can be written as a sum of distinct powers of $3$ are listed in increasing order: $1, 3, 4, 9, 10, 12, \\dots$ What is the $60$th number in the list?',
      answer: {type: 'number', value: 360},
      hint: 'These numbers have only $0$s and $1$s in base $3$. They come in the same order as the binary numerals.',
      solution: ['The $n$th such number is $n$ written in binary, then read in base $3$.', '$60 = 32 + 16 + 8 + 4 = 111100_{2}$.', '$111100_{3} = 243 + 81 + 27 + 9 = 360$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'When $30!$ is written in base $12$, how many zeros does it end with?',
      answer: {type: 'number', value: 13},
      hint: '$12 = 2^2 \\times 3$. Count the factors $2$ in pairs.',
      solution: ['A final zero in base $12$ needs a factor $12 = 2^2 \\cdot 3$, so count twos (in pairs) and threes.', 'Twos: $15 + 7 + 3 + 1 = 26$, which makes $13$ pairs. Threes: $10 + 3 + 1 = 14$.', 'The pairs of twos run out first, so $30!$ ends in $\\min(13, 14) = 13$ zeros.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Base-b numeral to base ten
      id: 'g-to-ten', level: 1,
      make(r) {
        const b = r.int(2, 9);
        const n = r.int(b * b, Math.min(b ** 5 - 1, 3000)), s = toB(n, b);
        const story = r.int(0, 2);
        const prompt = story === 0 ? `Write $${sub(s, b)}$ in base ten.`
          : story === 1 ? `A counter that works in base $${b}$ shows the digits $${s}$. What number is that in base ten?`
            : `What is the base-ten value of the base-$${b}$ numeral $${sub(s, b)}$?`;
        return {calc: false, prompt, answer: {type: 'number', value: n},
          hint: `The places in base $${b}$ are worth ${Array.from({length: s.length}, (_, i) => `$${b ** (s.length - 1 - i)}$`).join(', ')}.`,
          solution: [`Multiply each digit by its place value: $${sub(s, b)} = ${expand(s, b)}$.`, `Adding gives $${n}$.`]};
      }
    },
    {
      // Base ten into base b by repeated division
      id: 'g-from-ten', level: 1,
      make(r) {
        const b = r.pick([2, 3, 4, 5, 6, 7, 8, 9]);
        const n = b === 2 ? r.int(20, 250) : r.int(30, 999), s = toB(n, b);
        return {calc: false,
          prompt: r.chance(0.5) ? `Write $${n}$ in base $${b}$. Type the digits as a single number.` : `Convert $${n}$ to base $${b}$, typing the digits as a single number.`,
          answer: {type: 'number', value: Number(s)},
          hint: `Divide by $${b}$ again and again; the remainders are the digits, read from the bottom up.`,
          solution: [`Repeated division: $${chainTex(n, b)}$.`, `Reading the remainders from the last to the first gives $${sub(s, b)}$.`,
            `Check: $${expand(s, b)} = ${n}$.`]};
      }
    },
    {
      // Column addition in base b
      id: 'g-add-base', level: 1,
      make(r) {
        const b = r.int(3, 9);
        let x, y, xs, ys, carries;
        do {
          x = r.int(b * b, b ** 3 - 1); y = r.int(b, b ** 3 - 1);
          xs = toB(x, b); ys = toB(y, b);
          carries = 0; let c = 0;
          for (let i = 0; i < 3; i++) { const s = Math.floor(x / b ** i) % b + Math.floor(y / b ** i) % b + c; c = s >= b ? 1 : 0; carries += c; }
        } while (carries === 0);
        const zs = toB(x + y, b);
        const cols = [], names = ['units', `$${b}$s`, `$${b * b}$s`];
        let c = 0;
        for (let i = 0; i < 3; i++) {
          const dx = Math.floor(x / b ** i) % b, dy = Math.floor(y / b ** i) % b, s = dx + dy + c;
          if (i >= Math.max(xs.length, ys.length)) break;
          cols.push(`${names[i]}: $${dx} + ${dy}${c ? ' + 1' : ''} = ${s}${s >= b ? ` = ${b} + ${s - b}$, write $${s - b}$ and carry $1$` : `$, write $${s}$`}`);
          c = s >= b ? 1 : 0;
        }
        if (c) cols.push(`the carried $1$ becomes the next digit`);
        return {calc: false,
          prompt: `Work out $${sub(xs, b)} + ${sub(ys, b)}$, giving your answer in base $${b}$. Type the digits as a single number.`,
          answer: {type: 'number', value: Number(zs)},
          hint: `Add column by column, and carry $1$ whenever a column reaches $${b}$.`,
          solution: [`Column by column: ${cols.join('; ')}.`, `So the sum is $${sub(zs, b)}$.`,
            `Check in base ten: $${x} + ${y} = ${x + y}$ and $${expand(zs, b)} = ${x + y}$.`]};
      }
    },
    {
      // Find an unknown base from an equation
      id: 'g-unknown-base', level: 2,
      make(r) {
        const form = r.int(0, 2);
        const val = (s, B) => s.split('').reduce((acc, d) => acc * B + Number(d), 0);
        const maxD = s => Math.max(...s.split('').map(Number));
        for (let tries = 0; tries < 400; tries++) {
          const b = r.int(5, 9);
          if (form === 0) {
            const p = r.int(1, b - 1), q = r.int(1, b - 1), rr = r.int(1, b - 1), s = r.int(1, b - 1);
            if (q + s < b || p + rr + 1 >= b) continue;
            const L = `${p}${q}`, M = `${rr}${s}`, T = toB(val(L, b) + val(M, b), b);
            let count = 0;
            for (let B = Math.max(maxD(L + M + T) + 1, 2); B <= 60; B++) if (val(L, B) + val(M, B) === val(T, B)) count++;
            if (count !== 1) continue;
            const t1 = Number(T[0]), t0 = Number(T[1]);
            return {calc: false,
              prompt: `In which base $b$ is $${sub(L, 'b')} + ${sub(M, 'b')} = ${sub(T, 'b')}$?`,
              answer: {type: 'number', value: b},
              hint: 'Write each numeral as an expression in $b$. The base must be bigger than every digit.',
              solution: [`The largest digit is $${maxD(L + M + T)}$, so $b \\ge ${maxD(L + M + T) + 1}$.`,
                `$(${pb([p, q])}) + (${pb([rr, s])}) = ${pb([t1, t0])}$, that is $${pb([p + rr, q + s])} = ${pb([t1, t0])}$.`,
                `So $b = ${q + s} - ${t0} = ${b}$, which is allowed.`]};
          }
          if (form === 1) {
            const p = r.int(1, 3), q = r.int(1, b - 1), rr = r.int(1, 3), s = r.int(1, b - 1);
            const L = `${p}${q}`, M = `${rr}${s}`, T = toB(val(L, b) * val(M, b), b);
            if (T.length !== 3) continue;
            let count = 0;
            for (let B = maxD(L + M + T) + 1; B <= 60; B++) if (val(L, B) * val(M, B) === val(T, B)) count++;
            if (count !== 1) continue;
            const [u2, u1, u0] = T.split('').map(Number);
            const A = u2 - p * rr, Bc = u1 - (p * s + q * rr), C = u0 - q * s;   // A b² + B b + C = 0
            if (A === 0) continue;
            const other = C / (A * b);
            const fmt = (k, v, lead) => (k === 0 ? '' : `${k < 0 ? ' - ' : lead ? '' : ' + '}${Math.abs(k) === 1 && v ? '' : Math.abs(k)}${v}`);
            const poly = (fmt(A, 'b^2', true) + fmt(Bc, 'b', false) + fmt(C, '', false)).replace(/^ \+ /, '');
            return {calc: false,
              prompt: `In which base $b$ is $${sub(L, 'b')} \\times ${sub(M, 'b')} = ${sub(T, 'b')}$?`,
              answer: {type: 'number', value: b},
              hint: 'Expand both sides as polynomials in $b$ and solve. The base must be bigger than every digit.',
              solution: [`$(${p === 1 ? '' : p}b + ${q})(${rr === 1 ? '' : rr}b + ${s}) = ${p * rr === 1 ? '' : p * rr}b^2 + ${p * s + q * rr}b + ${q * s}$ and $${sub(T, 'b')} = ${u2 === 1 ? '' : u2}b^2 + ${u1}b + ${u0}$.`,
                `Subtracting: $${poly} = 0$, whose roots are $b = ${b}$ and $b = ${Number.isInteger(other) ? other : `${other.toFixed(2)}\\ldots`}$.`,
                `Only $b = ${b}$ is a whole number bigger than every digit. Check: $${val(L, b)} \\times ${val(M, b)} = ${val(L, b) * val(M, b)} = ${expand(T, b)}$.`]};
          }
          const N = r.int(b * b, b ** 3 - 1), T = toB(N, b);
          if (T.length !== 3 || Number(T[0]) < 2) continue;
          return {calc: false,
            prompt: `For some base $b$, the numeral $${sub(T, 'b')}$ stands for $${N}$. Find $b$.`,
            answer: {type: 'number', value: b},
            hint: `$${sub(T, 'b')} = ${T[0]}b^2 + ${T[1]}b + ${T[2]}$ grows as $b$ grows, so there is at most one answer. Estimate $b$ from the leading term.`,
            solution: [`$${sub(T, 'b')} = ${T[0]}b^2 + ${T[1]}b + ${T[2]}$, which increases with $b$.`,
              `$${T[0]}b^2 \\le ${N}$ gives $b^2 \\le ${Math.floor(N / Number(T[0]))}$, so $b \\le ${Math.floor(Math.sqrt(N / Number(T[0])))}$; try the largest values first.`,
              `$b = ${b}$: $${expand(T, b)} = ${N}$. ✓ So $b = ${b}$.`]};
        }
        return {calc: false, prompt: 'In which base $b$ is $25_{b} + 36_{b} = 63_{b}$?', answer: {type: 'number', value: 8},
          hint: 'Write each numeral as an expression in $b$.', solution: ['$5b + 11 = 6b + 3$, so $b = 8$.']};
      }
    },
    {
      // Missing digit: divisibility by b − 1 (digit sum) or b + 1 (alternating sum)
      id: 'g-missing-digit', level: 2,
      make(r) {
        for (let tries = 0; tries < 400; tries++) {
          const b = r.int(5, 9), plus = r.chance(0.5), m = plus ? b + 1 : b - 1;
          const ds = [r.int(1, b - 1), r.int(0, b - 1), r.int(0, b - 1), r.int(0, b - 1)], k = r.int(0, 3);
          const ok = [];
          for (let a = k === 0 ? 1 : 0; a < b; a++) {
            const e = ds.map((d, i) => (i === k ? a : d));
            if (e.reduce((acc, d) => acc * b + d, 0) % m === 0) ok.push(a);
          }
          if (ok.length !== 1) continue;
          const a = ok[0], full = ds.map((d, i) => (i === k ? a : d)), N = full.reduce((acc, d) => acc * b + d, 0);
          const shown = ds.map((d, i) => (i === k ? '\\square ' : String(d))).join('');
          const sym = ds.map((d, i) => (i === k ? '\\square' : String(d)));
          const rule = plus
            ? `Since $${b} \\equiv -1 \\pmod{${m}}$, the place values alternate $-1, 1, -1, 1$ from the left, so the number is $\\equiv ${sym[3]} - ${sym[2]} + ${sym[1]} - ${sym[0]} \\pmod{${m}}$ (alternating sum from the right).`
            : `Since $${b} \\equiv 1 \\pmod{${m}}$, every place value is $\\equiv 1$, so the number is $\\equiv ${sym.join(' + ')} \\pmod{${m}}$ (its digit sum).`;
          return {calc: false,
            prompt: `The base-$${b}$ numeral $${shown}_{${b}}$ is divisible by $${m}$. What is the missing digit?`,
            answer: {type: 'number', value: a},
            hint: plus ? `$${b} \\equiv -1 \\pmod{${m}}$. Use an alternating digit sum.` : `$${b} \\equiv 1 \\pmod{${m}}$. Use the digit sum.`,
            solution: [rule, `The missing digit is between $${k === 0 ? 1 : 0}$ and $${b - 1}$, and only $${a}$ makes this a multiple of $${m}$.`,
              `Check: $${sub(full.join(''), b)} = ${N} = ${m} \\times ${N / m}$.`]};
        }
        return {calc: false, prompt: 'The base-$7$ numeral $3\\square 51_{7}$ is divisible by $6$. What is the missing digit?', answer: {type: 'number', value: 3},
          hint: 'Use the digit sum.', solution: ['$9 + \\square$ must be a multiple of $6$, so $\\square = 3$.']};
      }
    },
    {
      // Square (or cube, fourth power) patterns: 121_b, 144_b, 169_b, 1331_b, 14641_b
      id: 'g-square-base', level: 2,
      make(r) {
        const pats = [{d: '121', k: 2, c: 1}, {d: '144', k: 2, c: 2}, {d: '169', k: 2, c: 3}, {d: '1331', k: 3, c: 1}, {d: '14641', k: 4, c: 1}];
        const P = r.pick(pats), lo = Math.max(...P.d.split('').map(Number)) + 1;
        const b = r.int(lo, P.k === 2 ? 60 : P.k === 3 ? 25 : 12), N = (b + P.c) ** P.k;
        const poly = P.k === 2 ? `b^2 + ${2 * P.c}b + ${P.c * P.c}` : P.k === 3 ? 'b^3 + 3b^2 + 3b + 1' : 'b^4 + 4b^3 + 6b^2 + 4b + 1';
        const power = P.k === 2 ? 'square' : P.k === 3 ? 'cube' : 'fourth power';
        const pw = P.k === 2 ? '^2' : `^{${P.k}}`;
        return {calc: false,
          prompt: r.chance(0.5) ? `For some base $b$, the numeral $${sub(P.d, 'b')}$ equals $${N}$. Find $b$.` : `In base $b$, the number $${N}$ is written $${P.d}$. What is $b$?`,
          answer: {type: 'number', value: b},
          hint: `The digits of $${P.d}$ are the coefficients of a perfect ${power}.`,
          solution: [`$${sub(P.d, 'b')} = ${poly} = (b + ${P.c})${pw}$.`, `$${N} = ${b + P.c}${pw}$, so $b + ${P.c} = ${b + P.c}$.`,
            `Hence $b = ${b}$, which is bigger than every digit.`]};
      }
    },
    {
      // Counting numerals with digit conditions
      id: 'g-count-numerals', level: 2,
      make(r) {
        const form = r.int(0, 3);
        if (form === 0) {
          const m = r.int(5, 11), k = r.int(2, m - 2);
          return {calc: false,
            prompt: `How many positive integers less than $${2 ** m}$ have exactly ${word(k)} $1$s when written in binary?`,
            answer: {type: 'number', value: binom(m, k)},
            hint: `$${2 ** m} = 2^{${m}}$, so every smaller number fits in $${m}$ binary places (allowing leading zeros).`,
            solution: [`Each positive integer below $2^{${m}}$ is a string of $${m}$ binary digits.`, `Choose which $${k}$ places hold a $1$: each choice gives one number.`,
              `So there are $\\binom{${m}}{${k}} = ${binom(m, k)}$.`]};
        }
        const b = r.int(4, 9), k = r.int(2, 4);
        if (form === 1) return {calc: false,
          prompt: `How many ${word(k)}-digit numerals are there in base $${b}$?`,
          answer: {type: 'number', value: (b - 1) * b ** (k - 1)},
          hint: 'The first digit cannot be $0$.',
          solution: [`The first digit has $${b - 1}$ choices ($1$ to $${b - 1}$) and each of the other $${k - 1}$ digits has $${b}$.`,
            `So there are $${b - 1} \\times ${b}^{${k - 1}} = ${(b - 1) * b ** (k - 1)}$.`, `(These are the numbers from $${b ** (k - 1)}$ to $${b ** k - 1}$.)`]};
        if (form === 2) return {calc: false,
          prompt: `How many three-digit numerals in base $${b}$ have three different digits?`,
          answer: {type: 'number', value: (b - 1) * (b - 1) * (b - 2)},
          hint: 'Fill the most restricted slot, the first digit, first.',
          solution: [`The first digit is $1$ to $${b - 1}$: $${b - 1}$ choices.`, `The second can be $0$ but not the first digit: $${b - 1}$ choices. The third avoids both: $${b - 2}$.`,
            `So there are $${b - 1} \\times ${b - 1} \\times ${b - 2} = ${(b - 1) * (b - 1) * (b - 2)}$.`]};
        return {calc: false,
          prompt: `How many ${word(k)}-digit numerals in base $${b}$ contain no digit $0$?`,
          answer: {type: 'number', value: (b - 1) ** k},
          hint: 'Each digit is chosen from $1$ to $b - 1$.',
          solution: [`Each of the $${k}$ digits is one of $1, \\dots, ${b - 1}$: $${b - 1}$ choices each.`, `So there are $${b - 1}^{${k}} = ${(b - 1) ** k}$.`]};
      }
    },
    {
      // The n-th number whose base-b digits are all 0 or 1
      id: 'g-nth-01', level: 3,
      make(r) {
        const b = r.pick([3, 4, 5]), n = r.int(20, 150), bin = n.toString(2), v = parseInt(bin, b);
        const first = [1, 2, 3, 4, 5, 6].map(i => parseInt(i.toString(2), b));
        const story = r.chance(0.5);
        return {calc: false,
          prompt: story ? `The positive integers that are sums of distinct powers of $${b}$ are listed in increasing order: $${first.join(', ')}, \\dots$ What is the $${n}$${th(n)} number in the list?`
            : `List, in increasing order, the positive integers whose base-$${b}$ digits are all $0$ or $1$: $${first.join(', ')}, \\dots$ What is the $${n}$${th(n)} of them (in base ten)?`,
          answer: {type: 'number', value: v},
          hint: 'These numbers come in the same order as the binary numerals $1, 10, 11, 100, \\dots$',
          solution: [`The numbers in the list are exactly the $0$–$1$ numerals in base $${b}$, and they come in the same order as the binary numerals, so the $n$th is $n$ in binary read in base $${b}$.`,
            `$${n} = ${expand(bin, 2, true)} = ${sub(bin, 2)}$.`,
            `$${sub(bin, b)} = ${bin.split('').map((d, i) => [d, b ** (bin.length - 1 - i)]).filter(([d]) => d === '1').map(([, p]) => p).join(' + ')} = ${v}$.`]};
      }
    },
    {
      // Trailing zeros of N! in base b
      id: 'g-trailing-zeros', level: 3,
      make(r) {
        const b = r.pick([6, 10, 12, 14, 15, 18, 20, 24, 28, 36, 45, 50]), N = r.int(12, 60);
        const fs = factorise(b);
        const parts = fs.map(([p, e]) => ({p, e, v: legendre(N, p), k: Math.floor(legendre(N, p) / e)}));
        const ans = Math.min(...parts.map(x => x.k));
        return {calc: false,
          prompt: `When $${N}!$ is written in base $${b}$, how many zeros does it end with?`,
          answer: {type: 'number', value: ans},
          hint: `Each final zero is a factor $${b} = ${pf(fs)}$. Count each prime in $${N}!$ and see which runs out first.`,
          solution: [`The number of final zeros is the largest $k$ with $${b}^k \\mid ${N}!$, and $${b} = ${pf(fs)}$.`,
            parts.map(x => `Factors $${x.p}$ in $${N}!$: $${legendreTex(N, x.p)} = ${x.v}$${x.e > 1 ? `, which make $\\lfloor ${x.v}/${x.e} \\rfloor = ${x.k}$ copies of $${x.p}^{${x.e}}$` : ''}`).join('. ') + '.',
            `The smallest count wins, so $${N}!$ ends in $${ans}$ zeros in base $${b}$.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Place value in any base',
        layout: 'split',
        figure: {view: [0, 10, 0, 5.4], equal: true},
        beats: [
          {say: 'In base five, each place is worth five times the place to its right: ones, fives, twenty-fives, and one hundred and twenty-fives.',
            do: [{title: 'Base five'}, {draw: [...pvHead([125, 25, 5, 1]), ...PV_X.map((x, i) => pvBox(x, '', `e${i}`, 'muted'))]}]},
          {say: 'Take the number two, three, zero, one in base five. It has two one hundred and twenty-fives, three twenty-fives, no fives and a single one.',
            do: [{math: '2301_{5}', id: 'a'}, {fade: 'e0'}, {fade: 'e1'}, {fade: 'e2'}, {fade: 'e3'},
              {draw: ['2', '3', '0', '1'].map((d, i) => pvBox(PV_X[i], `$${d}$`, `d${i}`, 'yellow'))}]},
          {say: 'Multiply and add: 250, plus 75, plus nothing, plus one. That makes 326 in base ten.',
            do: [{draw: [250, 75, 0, 1].map((v, i) => ({label: [PV_X[i] + 0.95, 1.05], text: `$${v}$`, color: 'green'}))},
              {math: '2301_{5} = 2 \\times 125 + 3 \\times 25 + 0 \\times 5 + 1 = 326', id: 'b'}, {box: 'b'}]},
          {say: 'In base b the digits run from zero to b minus one. Base five has no digit five; five ones are carried into the fives place.',
            do: [{clear: 'board'}, {math: '0 \\le \\text{digit} \\le b - 1', id: 'c'}, {text: 'A numeral like $25_{4}$ is not allowed.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Converting with remainders',
        layout: 'board',
        beats: [
          {say: 'To go the other way, divide by the base again and again. The remainders are the digits. Let us write 326 in base seven.',
            do: [{title: 'Into base seven'}, {math: '326 \\div 7 = 46 \\text{ r } \\cblue{4}', id: 'a'}]},
          {say: '46 divided by seven is six, remainder four. Six divided by seven is zero, remainder six. We stop when the quotient is zero.',
            do: [{math: '46 \\div 7 = 6 \\text{ r } \\cblue{4}', id: 'b'}, {math: '6 \\div 7 = 0 \\text{ r } \\cblue{6}', id: 'c'}]},
          {say: 'The first remainder is the units digit, so read them from the bottom up: six, four, four. Check: six forty-nines, plus four sevens, plus four, is 326.',
            do: [{math: '326 = 644_{7}', id: 'd'}, {box: 'd'}]},
          {say: 'Your turn. Write 100 in base three.',
            do: [{clear: 'board'}, {try: 'Write $100$ in base $3$.', seconds: 7}]},
          {say: '100 is 81, plus two nines, plus one. So the digits are one, zero, two, zero, one.',
            do: [{answer: '$100 = 81 + 2 \\times 9 + 1 = 10201_{3}$'}]},
          {say: 'Binary has a shortcut. Eight is two cubed, so group binary digits in threes from the right, and each group becomes one base eight digit.',
            do: [{math: '1\\,011\\,011_{2} = 133_{8} = 91', id: 'e'}]}
        ]
      },
      {
        chapter: 'Arithmetic and unknown bases',
        layout: 'board',
        beats: [
          {say: 'Adding works just as in base ten, but you carry when a column reaches the base. In base eight, seven plus six is thirteen, which is one eight and five.',
            do: [{title: 'Carrying in base eight'}, {math: '57_{8} + 26_{8}', id: 'a'}, {math: '7 + 6 = 13 = 8 + 5', id: 'b'}]},
          {say: 'Write five and carry one. Then five plus two plus one is eight: write zero, carry one. The answer is one zero five in base eight.',
            do: [{math: '57_{8} + 26_{8} = 105_{8}', id: 'c'}, {box: 'c'}]},
          {say: 'Now a puzzle. In which base is two five plus three six equal to six three? Turn every numeral into an expression in b.',
            do: [{clear: 'board'}, {math: '25_{b} + 36_{b} = 63_{b}', id: 'd'}, {math: '(2b + 5) + (3b + 6) = 6b + 3', id: 'e'}]},
          {say: 'So five b plus eleven equals six b plus three, and b is eight. Every digit is less than eight, so base eight is allowed.',
            do: [{math: '5b + 11 = 6b + 3 \\;\\Rightarrow\\; b = 8', id: 'f'}, {box: 'f'}]},
          {say: 'Some numerals are squares in every base. One two one in base b is b squared, plus two b, plus one, which is b plus one, all squared.',
            do: [{clear: 'board'}, {math: '121_{b} = b^2 + 2b + 1 = (b + 1)^2', id: 'g'}]},
          {say: 'Your turn. One four four in base b equals 2025. Find b.',
            do: [{try: '$144_{b} = 2025$. Find $b$.', seconds: 7}]},
          {say: 'One four four in base b is b plus two, all squared. 2025 is 45 squared, so b is 43.',
            do: [{answer: '$(b + 2)^2 = 45^2$, so $b = 43$'}]}
        ]
      },
      {
        chapter: 'Divisibility in base b',
        layout: 'board',
        beats: [
          {say: 'In base ten, the digit sum test for nine works because ten is one more than nine. In base b, the base is one more than b minus one.',
            do: [{title: 'Tests in base b'}, {math: 'b \\equiv 1 \\pmod{b - 1}', id: 'a'}]},
          {say: 'So every power of b is one, modulo b minus one, and a base b number leaves the same remainder as its digit sum.',
            do: [{math: '\\overline{d_k \\ldots d_1 d_0}_{b} \\equiv d_k + \\dots + d_1 + d_0 \\pmod{b - 1}', id: 'b'}]},
          {say: 'Example. Three, box, five, one in base seven is divisible by six. Its digit sum, nine plus the box, must be a multiple of six, so the box is three.',
            do: [{math: '3\\square 51_{7}: \\; 9 + \\square \\equiv 0 \\pmod 6 \\;\\Rightarrow\\; \\square = 3', id: 'c'}, {box: 'c'}]},
          {say: 'Also, b is minus one, modulo b plus one. The powers of b alternate between one and minus one, so an alternating digit sum tests for b plus one.',
            do: [{clear: 'board'}, {math: 'b \\equiv -1 \\pmod{b + 1}', id: 'd'}, {math: '3432_{6} \\equiv 2 - 3 + 4 - 3 = 0 \\pmod 7', id: 'e'}]},
          {say: 'A number ends in k zeros in base b when b to the power k divides it. Ten factorial has eight twos and four threes: four zeros in base twelve.',
            do: [{math: '10! = 2^8 \\cdot 3^4 \\cdot 5^2 \\cdot 7', id: 'f'}, {math: '12 = 2^2 \\cdot 3: \\; \\min(8 \\div 2, \\, 4) = 4', id: 'g'}]}
        ]
      },
      {
        chapter: 'Binary and powers of two',
        layout: 'split',
        figure: {view: [0, 10, 0, 5], equal: true},
        beats: [
          {say: 'Base two uses only zeros and ones. Each place is a power of two, so writing a number in binary means writing it as a sum of different powers of two.',
            do: [{title: 'Binary'}, {draw: [32, 16, 8, 4, 2, 1].map((v, i) => ({label: [BX[i] + 0.675, 3.95], text: `$${v}$`, color: 'muted'}))}]},
          {say: 'Forty-five is 32, plus 8, plus 4, plus 1. Light up those places, and read off one, zero, one, one, zero, one.',
            do: [{draw: [1, 0, 1, 1, 0, 1].map((bit, i) => bitBox(i, bit, `bit${i}`))}, {math: '45 = 32 + 8 + 4 + 1 = 101101_{2}', id: 'a'}, {box: 'a'}]},
          {say: 'Here is a trick. The numbers that use only zeros and ones in base three come in the same order as the binary numbers: one, one zero, one one, and so on.',
            do: [{clear: 'board'},{math: '1, \\; 3, \\; 4, \\; 9, \\; 10, \\; 12, \\; 13, \\; \\ldots', id: 'b'}, {math: '1_{3}, \\; 10_{3}, \\; 11_{3}, \\; 100_{3}, \\; \\ldots', id: 'c'}]},
          {say: 'So the hundredth one has the digits of 100 in binary, read in base three. That is 729, plus 243, plus 9, which is 981.',
            do: [{math: '100 = 1100100_{2}', id: 'd'}, {math: '1100100_{3} = 729 + 243 + 9 = 981', id: 'e'}, {box: 'e'}]}
        ]
      },
      {
        chapter: 'Counting numerals',
        layout: 'split',
        figure: {view: [0, 7.6, 0, 4.6], equal: true},
        beats: [
          {say: 'How many three-digit numerals are there in base six? Draw three digit slots and fill them one at a time.',
            do: [{title: 'Digit slots'}, {draw: [slot(0.5, '$?$', 's1'), slot(2.9, '$?$', 's2'), slot(5.3, '$?$', 's3')]}]},
          {say: 'The first digit cannot be zero, so it has five choices, one to five. The other two slots have six choices each.',
            do: [{fade: 's1'}, {fade: 's2'}, {fade: 's3'}, {draw: [slot(0.5, '$5$', 't1', 'yellow'), slot(2.9, '$6$', 't2', 'yellow'), slot(5.3, '$6$', 't3', 'yellow')]},
              {math: '5 \\times 6 \\times 6 = 180', id: 'a'}, {box: 'a'}]},
          {say: 'In general, there are b minus one, times b to the power k minus one, numerals with k digits in base b.',
            do: [{math: '(b - 1)\\, b^{k - 1}', id: 'b'}]},
          {say: 'Your turn. How many three-digit numerals in base six have three different digits?',
            do: [{clear: 'board'}, {try: 'Three-digit numerals in base $6$ with all digits different?', seconds: 7}]},
          {say: 'Five choices for the first digit, five for the second, because zero is now allowed, and four for the third. That is one hundred.',
            do: [{answer: '$5 \\times 5 \\times 4 = 100$'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, the remainders come out units first. Reading them top down turns 644 into 446, which is a different number.',
            do: [{title: 'Watch out'}, {math: '326 = 644_{7} \\ne 446_{7} = 230', id: 'a'}]},
          {say: 'Second, every digit is smaller than the base, so write the bound on b first. Third, in base seven the digit sum tests for six, not for nine.',
            do: [{math: '63_{b} \\;\\Rightarrow\\; b \\ge 7', id: 'b'}, {math: '\\text{base } 7: \\text{ digit sum tests } 6, 3, 2', id: 'c'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Place values in base b are powers of b. Convert into base b by repeated division, reading the remainders from the bottom up.',
            do: [{title: 'Recap'}, {list: ['Places: $1, b, b^2, b^3, \\dots$', 'Into base $b$: remainders, bottom up']}]},
          {say: 'For an unknown base, write each numeral as a polynomial in b. One two one in base b is always a square.',
            do: [{list: ['$\\overline{xy}_{b} = xb + y$', '$121_{b} = (b + 1)^2$']}]},
          {say: 'Digit sums test for b minus one, alternating sums for b plus one, and binary means sums of distinct powers of two. Now try the practice questions.',
            do: [{list: ['Digit sum: $b - 1$', 'Alternating sum: $b + 1$', 'Binary: distinct powers of $2$']}, {text: 'Next: the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
