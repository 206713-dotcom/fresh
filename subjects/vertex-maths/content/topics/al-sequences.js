// Sequences and series for contests: arithmetic sequences (nth term, counting terms, Gauss pairing), geometric
// sequences and finite sums (the S − rS trick), infinite geometric series, telescoping sums such as
// 1/(n(n+1)), recursively defined sequences and periodicity, and the sums of the first n squares and cubes.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** 1 → '1st', 22 → '22nd', 13 → '13th' (rich text; wrap in $…$ yourself if needed). */
const nth = n => {
  const t = n % 100, u = n % 10;
  return `${n}${t >= 11 && t <= 13 ? 'th' : u === 1 ? 'st' : u === 2 ? 'nd' : u === 3 ? 'rd' : 'th'}`;
};
/** Lowest-terms fraction p/q as 'p/q' for an `exact` answer. */
const fr = (p, q) => { const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `${a}/${b}`; };
/** A list of terms for TeX: [3, 7, 11] → '3, 7, 11'. */
const terms = arr => arr.map(x => tex.num(x)).join(', ');
const sumSq = n => n * (n + 1) * (2 * n + 1) / 6;
const sumCube = n => (n * (n + 1) / 2) ** 2;

/** L-shaped layers of an n × n square: layer k holds the k-th odd number of unit squares. */
const oddLayers = (n, x0 = 0, y0 = 0, s = 1) => Array.from({length: n}, (_, i) => {
  const k = i + 1, color = i % 2 ? 'green' : 'blue';
  const P = (x, y) => [x0 + x * s, y0 + y * s];
  return k === 1 ? {rect: [P(0, 0), s, s], color, fill: true, id: `L${k}`}
    : {poly: [P(k - 1, 0), P(k, 0), P(k, k), P(0, k), P(0, k - 1), P(k - 1, k - 1)], color, fill: true, id: `L${k}`};
});
/** Pattern k of the "three arms" dot sequence 3k + 1, centred at (cx, 0). */
const arms = (k, cx, s = 0.42) => {
  const out = [{point: [cx, 0], color: 'yellow'}];
  for (let i = 1; i <= k; i++) out.push({point: [cx - i * s, 0], color: 'blue'}, {point: [cx + i * s, 0], color: 'blue'}, {point: [cx, i * s], color: 'blue'});
  return out;
};

export default {
  id: 'al-sequences',
  title: 'Sequences & series',
  unit: 'algebra',
  tier: 'contest',
  requires: ['al-equations'],
  contests: ['UKMT Intermediate', 'AMC 10', 'AMC 12', 'AIME'],
  summary: 'Find any term of an arithmetic or geometric sequence, count terms without the off-by-one slip, add series by pairing, by S − rS or by telescoping, and spot when a recursive sequence repeats.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Sequences reward anyone who refuses to add things up the long way. The young Gauss is said to have added $1 + 2 + \\dots + 100$ in seconds by pairing the ends; contest problems are full of the same tricks: multiply a geometric series by its ratio and subtract, split fractions so that nearly everything cancels, or list a few terms of a strange recursion until it repeats.',
    sections: [
      {
        title: 'Arithmetic sequences',
        body: [
          'An **arithmetic** sequence adds the same **common difference** $d$ each time: $7, 11, 15, 19, \\dots$ has $d = 4$. From the first term to the $n$th there are $n - 1$ steps, so the $n$th term is $a + (n - 1)d$. The $50$th term here is $7 + 49 \\times 4 = 203$.',
          'To **count the terms** in $13, 17, 21, \\dots, 201$, count the steps and add one: $\\dfrac{201 - 13}{4} + 1 = 48$. Forgetting the $+1$ is the fencepost error: $10$ fence panels need $11$ posts.',
          'If you know two terms, the difference is the change divided by the number of steps between them: $a_5 = 23$ and $a_{12} = 51$ give $d = \\dfrac{51 - 23}{7} = 4$.'
        ],
        formula: 'a_n = a + (n - 1)d, \\qquad \\#\\text{terms} = \\frac{L - a}{d} + 1',
        tip: 'Sanity-check a formula on the first term: $n = 1$ must give $a$.'
      },
      {
        title: 'Adding an arithmetic series: pairing',
        body: [
          'Write the sum forwards and backwards and add: every pair adds to first $+$ last. So the sum is the **number of terms times the average of the first and last**. $1 + 2 + \\dots + 100 = 100 \\times \\dfrac{1 + 100}{2} = 5050$.',
          'Two special cases are worth knowing by heart: $1 + 2 + \\dots + n = \\dfrac{n(n + 1)}{2}$ (the triangular numbers), and $1 + 3 + 5 + \\dots + (2n - 1) = n^2$, because each odd number adds an L-shaped layer to a square.',
          'If $S_n$ is the sum of the first $n$ terms, then the $n$th term is $a_n = S_n - S_{n - 1}$.'
        ],
        formula: 'S = n \\times \\frac{a + L}{2}'
      },
      {
        title: 'Geometric sequences and series',
        body: [
          'A **geometric** sequence multiplies by the same **common ratio** $r$ each time: $a, ar, ar^2, \\dots$, so the $n$th term is $ar^{n - 1}$.',
          'To add $S = a + ar + \\dots + ar^{n - 1}$, multiply by $r$ and subtract: almost every term cancels, leaving $rS - S = ar^n - a$. So $S = \\dfrac{a(r^n - 1)}{r - 1}$. For example $1 + 2 + 4 + \\dots + 512 = 1023$.',
          'If $-1 < r < 1$ the terms shrink towards $0$ and the **infinite** sum has a finite value $\\dfrac{a}{1 - r}$: $12 + 4 + \\tfrac43 + \\dots = \\dfrac{12}{1 - \\frac13} = 18$. If $|r| \\ge 1$ there is no finite sum.'
        ],
        formula: 'S_n = \\frac{a(r^n - 1)}{r - 1}, \\qquad S_\\infty = \\frac{a}{1 - r} \\;\\; (|r| < 1)'
      },
      {
        title: 'Telescoping sums',
        body: [
          'Split each term into a **difference** of two pieces so that neighbouring terms cancel, like the sections of a collapsing telescope. The key identity is $\\dfrac{1}{n(n + 1)} = \\dfrac{1}{n} - \\dfrac{1}{n + 1}$.',
          'Then $\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dots + \\dfrac{1}{49 \\cdot 50} = \\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\dots + \\left(\\tfrac{1}{49} - \\tfrac{1}{50}\\right) = 1 - \\dfrac{1}{50}$: only the first and last pieces survive.',
          'When the factors differ by $2$, a half appears: $\\dfrac{1}{k(k + 2)} = \\dfrac12\\left(\\dfrac1k - \\dfrac{1}{k + 2}\\right)$. Always check a split by putting the two fractions back together.'
        ],
        formula: '\\frac{1}{n(n + 1)} = \\frac{1}{n} - \\frac{1}{n + 1}'
      },
      {
        title: 'Recursions, cycles and power sums',
        body: [
          'A **recursive** sequence defines each term from earlier ones, such as $x_{n + 2} = x_{n + 1} - x_n$. When a contest asks for the $2026$th term, compute the first few terms by hand: very often they **repeat**. Here $3, 5, 2, -3, -5, -2, 3, 5, \\dots$ has period $6$, so $x_n$ depends only on the remainder of $n$ when divided by $6$.',
          'With period $p$, the term $x_n$ equals $x_k$ where $k$ is the remainder of $n \\div p$ (and a remainder of $0$ means the **last** term of the cycle, $x_p$). Sums over whole cycles can be added in one go.',
          'The sums of the first $n$ squares and cubes have closed forms. The cube sum is the square of the triangular number, a beautiful fact: $1^3 + 2^3 + 3^3 = 36 = 6^2$.'
        ],
        formula: '\\sum_{k=1}^{n} k^2 = \\frac{n(n + 1)(2n + 1)}{6}, \\qquad \\sum_{k=1}^{n} k^3 = \\left(\\frac{n(n + 1)}{2}\\right)^2'
      }
    ],
    keyFacts: [
      {label: '$n$th term of an arithmetic sequence', tex: 'a_n = a + (n - 1)d'},
      {label: 'Number of terms from $a$ to $L$ in steps of $d$', tex: '\\frac{L - a}{d} + 1'},
      {label: 'Arithmetic series', tex: 'S = n \\times \\frac{a + L}{2}'},
      {label: 'Geometric series', tex: 'S_n = \\frac{a(r^n - 1)}{r - 1}, \\quad S_\\infty = \\frac{a}{1 - r}'},
      {label: 'Telescoping', tex: '\\frac{1}{n(n + 1)} = \\frac{1}{n} - \\frac{1}{n + 1}'},
      {label: 'Squares and cubes', tex: '\\sum k^2 = \\tfrac{n(n + 1)(2n + 1)}{6}, \\quad \\sum k^3 = \\left(\\tfrac{n(n + 1)}{2}\\right)^2'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Count, then pair',
      level: 1,
      question: 'Find the sum $7 + 11 + 15 + \\dots + 203$.',
      steps: [
        {text: 'This is arithmetic with $d = 4$. First count the terms: the number of steps from $7$ to $203$, plus one for the starting term.', tex: '\\frac{203 - 7}{4} + 1 = 49 + 1 = 50'},
        {text: 'Pair the first and last, the second and second-last, and so on: every pair adds to $7 + 203 = 210$. So the average term is $105$.', tex: '\\frac{7 + 203}{2} = 105'},
        {text: 'The sum is the number of terms times the average term.', tex: '50 \\times 105 = 5250'}
      ],
      answer: '$5250$'
    },
    {
      title: 'Multiply by the ratio and subtract',
      level: 2,
      question: 'Find $1 + 3 + 9 + 27 + \\dots + 3^7$.',
      steps: [
        {text: 'Call the sum $S$. Multiplying by the ratio $3$ shifts every term one place along, so the two lists share almost every term.', tex: '3S = 3 + 9 + \\dots + 3^7 + 3^8'},
        {text: 'Subtract $S$ from $3S$: everything cancels except the last term of $3S$ and the first term of $S$.', tex: '3S - S = 3^8 - 1'},
        {text: 'Now divide by $2$. Since $3^8 = 6561$, the arithmetic is short.', tex: 'S = \\frac{6561 - 1}{2} = 3280'}
      ],
      answer: '$3280$'
    },
    {
      title: 'A telescoping sum',
      level: 2,
      question: 'Evaluate $\\dfrac{1}{1 \\cdot 2} + \\dfrac{1}{2 \\cdot 3} + \\dfrac{1}{3 \\cdot 4} + \\dots + \\dfrac{1}{99 \\cdot 100}$.',
      steps: [
        {text: 'Adding $99$ fractions directly is hopeless, so split each one into a difference. Check on the first term: $1 - \\tfrac12 = \\tfrac12$.', tex: '\\frac{1}{k(k + 1)} = \\frac{1}{k} - \\frac{1}{k + 1}'},
        {text: 'Write out the sum in split form. The $-\\tfrac12$ from the first bracket cancels the $+\\tfrac12$ from the second, and so on all the way along.', tex: '\\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\dots + \\left(\\tfrac{1}{99} - \\tfrac{1}{100}\\right)'},
        {text: 'Only the very first and very last pieces survive.', tex: '1 - \\frac{1}{100} = \\frac{99}{100}'}
      ],
      answer: '$\\dfrac{99}{100}$'
    },
    {
      title: 'A recursion that repeats',
      level: 3,
      question: 'A sequence has $a_1 = 3$, $a_2 = 7$ and $a_{n + 2} = a_{n + 1} - a_n$ for $n \\ge 1$. Find $a_{100}$ and the sum of the first $100$ terms.',
      steps: [
        {text: 'Nothing obvious is happening, so list terms until something repeats. Each new term is the previous one minus the one before it.', tex: '3,\\ 7,\\ 4,\\ -3,\\ -7,\\ -4,\\ 3,\\ 7,\\ \\dots'},
        {text: 'Once two consecutive terms repeat, the whole sequence repeats, because each term depends only on the two before it. The period is $6$.', tex: 'a_{n + 6} = a_n'},
        {text: '$100 = 6 \\times 16 + 4$, so $a_{100}$ is the $4$th term of the cycle.', tex: 'a_{100} = a_4 = -3'},
        {text: 'One full cycle adds to $3 + 7 + 4 - 3 - 7 - 4 = 0$. So the first $96$ terms add to $0$, and the sum is just the first $4$ terms.', tex: '3 + 7 + 4 - 3 = 11'}
      ],
      answer: '$a_{100} = -3$; the sum is $11$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'The number of terms in $13, 17, \\dots, 201$ is $\\dfrac{201 - 13}{4} = 47$.',
      right: '$\\dfrac{201 - 13}{4} + 1 = 48$.',
      why: 'The division counts the **gaps** between terms. There is always one more term than gaps, just as $10$ fence panels need $11$ posts. Test on a tiny list: $1, 2, 3$ has $2$ gaps and $3$ terms.'
    },
    {
      wrong: 'The $n$th term of $7, 11, 15, \\dots$ is $7 + 4n$.',
      right: 'It is $7 + 4(n - 1) = 4n + 3$.',
      why: 'From the $1$st term to the $n$th there are $n - 1$ steps. Check $n = 1$: $7 + 4 = 11$ is the second term, not the first.'
    },
    {
      wrong: '$1 + 2 + 4 + 8 + \\dots = \\dfrac{1}{1 - 2} = -1$.',
      right: 'There is no finite sum: the formula $\\dfrac{a}{1 - r}$ needs $-1 < r < 1$.',
      why: 'When $|r| \\ge 1$ the terms do not shrink, so the partial sums grow without limit. A sum of positive numbers can never be negative.'
    },
    {
      wrong: '$\\dfrac{1}{k(k + 2)} = \\dfrac1k - \\dfrac{1}{k + 2}$.',
      right: '$\\dfrac{1}{k(k + 2)} = \\dfrac12\\left(\\dfrac1k - \\dfrac{1}{k + 2}\\right)$.',
      why: 'Recombine to check: $\\dfrac1k - \\dfrac{1}{k + 2} = \\dfrac{2}{k(k + 2)}$, which is twice too big.'
    },
    {
      wrong: 'A sequence has period $6$ and $2028 = 6 \\times 338$ leaves remainder $0$, so $a_{2028} = a_0$.',
      right: 'A remainder of $0$ means the **last** term of a cycle: $a_{2028} = a_6$.',
      why: 'The cycle is $a_1, \\dots, a_6$; the multiples of $6$ are the ends of cycles. There may be no $a_0$ at all.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'What is the $50$th term of the arithmetic sequence $7, 11, 15, 19, \\dots$?',
      answer: {type: 'number', value: 203},
      hint: 'How many steps of $4$ are there from the $1$st term to the $50$th?',
      solution: ['There are $49$ steps of $4$.', 'The $50$th term is $7 + 49 \\times 4 = 203$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'How many numbers are in the list $13, 17, 21, 25, \\dots, 197, 201$?',
      answer: {type: 'number', value: 48},
      hint: 'Count the gaps of $4$ from $13$ to $201$, then remember the fencepost.',
      solution: ['From $13$ to $201$ is $188$, which is $47$ gaps of $4$.', 'There is one more number than gaps: $48$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find $1 + 3 + 5 + 7 + \\dots + 99$, the sum of the first fifty odd numbers.',
      figure: {view: [-0.3, 5.3, -0.3, 5.3], equal: true, items: oddLayers(5)},
      answer: {type: 'number', value: 2500},
      hint: 'The picture shows $1 + 3 + 5 + 7 + 9$. What shape do the layers make?',
      solution: ['Each odd number adds an L-shaped layer to a square, so the first $n$ odd numbers add to $n^2$.', 'There are $50$ odd numbers from $1$ to $99$, so the sum is $50^2 = 2500$.', '(Or pair: $50$ terms with average $\\tfrac{1 + 99}{2} = 50$.)']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The first three terms of a geometric sequence are $3, 6, 12$. What is the $8$th term?',
      answer: {type: 'number', value: 384},
      hint: 'The ratio is $2$. How many times do you multiply by $2$ to get from the $1$st term to the $8$th?',
      solution: ['The ratio is $2$, and there are $7$ steps from the $1$st term to the $8$th.', '$3 \\times 2^7 = 3 \\times 128 = 384$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A sequence starts $2, 5$, and from then on each term is the sum of the two terms before it. What is the $7$th term?',
      answer: {type: 'number', value: 50},
      hint: 'Just write the terms out.',
      solution: ['$2, 5, 7, 12, 19, 31, 50$.', 'The $7$th term is $50$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'What is the sum of all the multiples of $7$ between $100$ and $300$?',
      answer: {type: 'number', value: 5586},
      hint: 'Find the first and last multiples, count them, then pair.',
      solution: ['The first is $105 = 7 \\times 15$ and the last is $294 = 7 \\times 42$, so there are $42 - 15 + 1 = 28$ of them.', 'Their average is $\\tfrac{105 + 294}{2} = \\tfrac{399}{2}$.', 'Sum $= 28 \\times \\tfrac{399}{2} = 14 \\times 399 = 5586$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The $5$th term of an arithmetic sequence is $23$ and the $12$th term is $51$. What is the $20$th term?',
      answer: {type: 'number', value: 83},
      hint: 'From the $5$th term to the $12$th there are $7$ steps.',
      solution: ['$7d = 51 - 23 = 28$, so $d = 4$.', 'From the $12$th term to the $20$th there are $8$ more steps: $51 + 8 \\times 4 = 83$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the sum of the infinite geometric series $12 + 4 + \\dfrac43 + \\dfrac49 + \\dots$.',
      answer: {type: 'number', value: 18},
      hint: 'What is the common ratio? Is it between $-1$ and $1$?',
      solution: ['$a = 12$ and $r = \\tfrac13$, so the infinite sum exists.', '$S = \\dfrac{12}{1 - \\frac13} = \\dfrac{12}{\\frac23} = 18$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Evaluate $\\dfrac{1}{1 \\times 2} + \\dfrac{1}{2 \\times 3} + \\dfrac{1}{3 \\times 4} + \\dots + \\dfrac{1}{49 \\times 50}$.',
      answer: {type: 'number', value: 49 / 50, exact: '49/50'},
      hint: 'Write each term as $\\dfrac1k - \\dfrac{1}{k + 1}$.',
      solution: ['$\\dfrac{1}{k(k + 1)} = \\dfrac1k - \\dfrac{1}{k + 1}$.', 'The sum telescopes: $\\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\dots + \\left(\\tfrac{1}{49} - \\tfrac{1}{50}\\right)$.', 'Only $1 - \\tfrac{1}{50} = \\tfrac{49}{50}$ survives.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A sequence has $a_1 = 2$ and $a_{n + 1} = \\dfrac{1}{1 - a_n}$ for $n \\ge 1$. Find $a_{2026}$.',
      answer: {type: 'number', value: 2},
      hint: 'Work out $a_2$, $a_3$ and $a_4$.',
      solution: ['$a_2 = \\dfrac{1}{1 - 2} = -1$, $a_3 = \\dfrac{1}{1 - (-1)} = \\dfrac12$, $a_4 = \\dfrac{1}{1 - \\frac12} = 2$.', 'So the sequence repeats with period $3$: $2, -1, \\tfrac12, 2, \\dots$', '$2026 = 3 \\times 675 + 1$, so $a_{2026} = a_1 = 2$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find $11^2 + 12^2 + 13^2 + \\dots + 20^2$.',
      answer: {type: 'number', value: 2485},
      hint: 'Take the sum of the first $20$ squares and remove the first $10$.',
      solution: ['$1^2 + \\dots + 20^2 = \\dfrac{20 \\times 21 \\times 41}{6} = 2870$.', '$1^2 + \\dots + 10^2 = \\dfrac{10 \\times 11 \\times 21}{6} = 385$.', 'The answer is $2870 - 385 = 2485$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'In a geometric sequence of positive numbers, the $2$nd term is $6$ and the $5$th term is $162$. Find the sum of the first $6$ terms.',
      answer: {type: 'number', value: 728},
      hint: 'From the $2$nd term to the $5$th you multiply by $r$ three times.',
      solution: ['$r^3 = \\tfrac{162}{6} = 27$, so $r = 3$ and the first term is $2$.', 'Sum $= \\dfrac{2(3^6 - 1)}{3 - 1} = 3^6 - 1 = 728$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Evaluate $\\dfrac{1}{1 \\times 3} + \\dfrac{1}{3 \\times 5} + \\dfrac{1}{5 \\times 7} + \\dots + \\dfrac{1}{99 \\times 101}$.',
      answer: {type: 'number', value: 50 / 101, exact: '50/101'},
      hint: 'The factors differ by $2$, so $\\dfrac1k - \\dfrac{1}{k + 2}$ is twice each term.',
      solution: ['$\\dfrac{1}{k(k + 2)} = \\dfrac12\\left(\\dfrac1k - \\dfrac{1}{k + 2}\\right)$.', 'Summing over $k = 1, 3, \\dots, 99$, everything cancels except $\\dfrac12\\left(1 - \\dfrac{1}{101}\\right)$.', 'That is $\\dfrac12 \\times \\dfrac{100}{101} = \\dfrac{50}{101}$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'What is the smallest positive integer $n$ for which $1^3 + 2^3 + 3^3 + \\dots + n^3 > 10\\,000$?',
      answer: {type: 'number', value: 14},
      hint: 'The sum of the first $n$ cubes is the square of $1 + 2 + \\dots + n$.',
      solution: ['$1^3 + \\dots + n^3 = \\left(\\dfrac{n(n + 1)}{2}\\right)^2 > 10\\,000$ means $\\dfrac{n(n + 1)}{2} > 100$, so $n(n + 1) > 200$.', '$13 \\times 14 = 182$ is too small and $14 \\times 15 = 210$ works.', 'So $n = 14$ (the sum is $105^2 = 11\\,025$).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'For every positive integer $n$, the sum of the first $n$ terms of a sequence is $3n^2 + 2n$. What is the $10$th term of the sequence?',
      answer: {type: 'number', value: 59},
      hint: 'The $10$th term is the sum of the first $10$ terms minus the sum of the first $9$.',
      solution: ['$S_{10} = 300 + 20 = 320$ and $S_9 = 243 + 18 = 261$.', '$a_{10} = S_{10} - S_9 = 59$. (In fact $a_n = 6n - 1$.)']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'A sequence has $x_1 = 3$, $x_2 = 5$ and $x_{n + 2} = x_{n + 1} - x_n$ for $n \\ge 1$. What is the sum of the first $2026$ terms?',
      answer: {type: 'number', value: 7},
      hint: 'List terms until the pattern repeats, and add up one full cycle.',
      solution: ['The terms are $3, 5, 2, -3, -5, -2, 3, 5, \\dots$ with period $6$, and each cycle sums to $0$.', '$2026 = 6 \\times 337 + 4$, so the sum is the sum of the first $4$ terms.', '$3 + 5 + 2 - 3 = 7$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the sum of the infinite series $\\dfrac12 + \\dfrac24 + \\dfrac38 + \\dfrac{4}{16} + \\dots$, where the $n$th term is $\\dfrac{n}{2^n}$.',
      answer: {type: 'number', value: 2},
      hint: 'Call the sum $S$ and look at $S - \\tfrac12 S$, just as for a geometric series.',
      solution: ['$S = \\tfrac12 + \\tfrac24 + \\tfrac38 + \\dots$ and $\\tfrac12 S = \\tfrac14 + \\tfrac28 + \\tfrac{3}{16} + \\dots$', 'Subtracting term by term: $\\tfrac12 S = \\tfrac12 + \\tfrac14 + \\tfrac18 + \\dots = 1$.', 'So $S = 2$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // nth term of an arithmetic sequence
      id: 'g-nth', level: 1,
      make(r) {
        const a = r.int(-20, 40), d = r.nonzero(-9, 12), n = r.int(15, 150);
        const T = a + (n - 1) * d;
        return {
          calc: false,
          prompt: `The arithmetic sequence $${terms([a, a + d, a + 2 * d, a + 3 * d])}, \\dots$ continues in the same way. What is its ${nth(n)} term?`,
          answer: {type: 'number', value: T},
          hint: `There are $${n - 1}$ steps from the first term to the ${nth(n)}.`,
          solution: [`The common difference is $${d}$.`, `${nth(n)} term $= ${a} + ${n - 1} \\times ${d < 0 ? `(${d})` : d} = ${T}$.`]
        };
      }
    },
    {
      // Counting terms of a list, or integers with a given remainder in a range
      id: 'g-count', level: 1,
      make(r) {
        if (r.chance(0.55)) {
          const a = r.int(-30, 60), d = r.nonzero(-9, 9) || 3, N = r.int(12, 140);
          const L = a + (N - 1) * d;
          return {
            calc: false,
            prompt: `How many numbers are in the list $${terms([a, a + d, a + 2 * d])}, \\dots, ${tex.num(L - d)}, ${tex.num(L)}$?`,
            answer: {type: 'number', value: N},
            hint: 'Count the steps from the first number to the last, then add one.',
            solution: [`The step is $${d}$, and from $${a}$ to $${L}$ there are $\\dfrac{${L} - ${a < 0 ? `(${a})` : a}}{${d}} = ${N - 1}$ steps.`, `So there are $${N - 1} + 1 = ${N}$ numbers.`]
          };
        }
        const k = r.int(3, 13), rem = r.int(0, k - 1), A = r.int(10, 200), B = A + r.int(100, 900);
        let first = A; while (first % k !== rem) first++;
        let last = B; while (last % k !== rem) last--;
        const N = (last - first) / k + 1;
        return {
          calc: false,
          prompt: rem === 0
            ? `How many multiples of $${k}$ are there from $${A}$ to $${B}$ inclusive?`
            : `How many integers from $${A}$ to $${B}$ inclusive leave a remainder of $${rem}$ when divided by $${k}$?`,
          answer: {type: 'number', value: N},
          hint: 'Find the first and last such numbers. They form an arithmetic sequence.',
          solution: [`The first is $${first}$ and the last is $${last}$, going up in steps of $${k}$.`, `Number of terms $= \\dfrac{${last} - ${first}}{${k}} + 1 = ${N}$.`]
        };
      }
    },
    {
      // Sum of an arithmetic series by pairing
      id: 'g-sum-ap', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          const a = r.int(1, 30), d = r.int(2, 9), N = r.int(10, 60);
          const L = a + (N - 1) * d, S = N * (a + L) / 2;
          return {
            calc: false,
            prompt: `Find the sum $${terms([a, a + d, a + 2 * d])} + \\dots + ${L}$.`.replace(/, /g, ' + '),
            answer: {type: 'number', value: S},
            hint: 'Count the terms, then use number of terms times the average of the first and last.',
            solution: [`There are $\\dfrac{${L} - ${a}}{${d}} + 1 = ${N}$ terms.`, `The average term is $\\dfrac{${a} + ${L}}{2} = ${tex.num((a + L) / 2)}$.`, `Sum $= ${N} \\times ${tex.num((a + L) / 2)} = ${tex.num(S)}$.`]
          };
        }
        let k, A, B;
        do { k = r.int(3, 12); A = r.int(10, 100); B = A + r.int(60, 300); } while (A % k === 0 || B % k === 0);
        const first = Math.ceil(A / k) * k, last = Math.floor(B / k) * k, N = (last - first) / k + 1, S = N * (first + last) / 2;
        return {
          calc: false,
          prompt: `What is the sum of all the multiples of $${k}$ between $${A}$ and $${B}$?`,
          answer: {type: 'number', value: S},
          hint: 'Find the first and last multiples and count them, then pair the ends.',
          solution: [`The multiples run from $${first}$ to $${last}$: $\\dfrac{${last} - ${first}}{${k}} + 1 = ${N}$ of them.`, `Their average is $\\dfrac{${first} + ${last}}{2} = ${tex.num((first + last) / 2)}$.`, `Sum $= ${N} \\times ${tex.num((first + last) / 2)} = ${tex.num(S)}$.`]
        };
      }
    },
    {
      // Two terms of an arithmetic sequence give a third
      id: 'g-two-terms', level: 2,
      make(r) {
        let a, d, p, q, s;
        do { a = r.int(-20, 30); d = r.nonzero(-7, 9); p = r.int(2, 15); q = p + r.int(2, 12); s = r.int(1, 60); } while (s === p || s === q);
        const t = n => a + (n - 1) * d;
        return {
          calc: false,
          prompt: `In an arithmetic sequence the ${nth(p)} term is $${t(p)}$ and the ${nth(q)} term is $${t(q)}$. What is the ${nth(s)} term?`,
          answer: {type: 'number', value: t(s)},
          hint: `From the ${nth(p)} term to the ${nth(q)} there are $${q - p}$ steps.`,
          solution: [`$${q - p}d = ${t(q)} - ${t(p) < 0 ? `(${t(p)})` : t(p)} = ${t(q) - t(p)}$, so $d = ${d}$.`,
            s > q ? `From the ${nth(q)} term on to the ${nth(s)} is $${s - q}$ more steps: $${t(q)} + ${s - q} \\times ${d < 0 ? `(${d})` : d} = ${t(s)}$.`
              : `Going back from the ${nth(q)} term to the ${nth(s)} is $${q - s}$ step${q - s === 1 ? '' : 's'}: $${t(q)} - ${q - s} \\times ${d < 0 ? `(${d})` : d} = ${t(s)}$.`]
        };
      }
    },
    {
      // Geometric: a term, or a finite sum
      id: 'g-geometric', level: 2,
      make(r) {
        const a = r.int(1, 5), rr = r.pick([2, 3, -2, -3, 4, 5]), n = r.int(4, rr === 2 || rr === -2 ? 9 : 6);
        const T = a * rr ** (n - 1), S = a * (rr ** n - 1) / (rr - 1);
        const seq = terms([a, a * rr, a * rr * rr]);
        if (r.chance(0.5)) {
          return {
            calc: false,
            prompt: `The geometric sequence $${seq}, \\dots$ continues in the same way. What is its ${nth(n)} term?`,
            answer: {type: 'number', value: T},
            hint: `The ratio is $${rr}$; count the multiplications from the first term.`,
            solution: [`The ratio is $${rr}$ and there are $${n - 1}$ steps.`, `${nth(n)} term $= ${a} \\times ${rr < 0 ? `(${rr})` : rr}^{${n - 1}} = ${T}$.`]
          };
        }
        return {
          calc: false,
          prompt: `Find the sum of the first $${n}$ terms of the geometric sequence $${seq}, \\dots$.`,
          answer: {type: 'number', value: S},
          hint: 'Use $S = \\dfrac{a(r^n - 1)}{r - 1}$, which comes from subtracting $S$ from $rS$.',
          solution: [`$a = ${a}$, $r = ${rr}$, $n = ${n}$.`, `$S = \\dfrac{${a}(${rr < 0 ? `(${rr})` : rr}^{${n}} - 1)}{${rr} - 1} = \\dfrac{${a * (rr ** n - 1)}}{${rr - 1}} = ${S}$.`]
        };
      }
    },
    {
      // Infinite geometric series: find the sum, or the ratio from the sum
      id: 'g-infinite', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [3, 4], [-1, 2], [-1, 3], [-1, 4], [2, 5], [3, 5]]);
        // a = S(1 - p/q) must be a whole number: take S a multiple of q.
        const S = q * r.int(2, 12), a = S * (q - p) / q;
        const t2 = [a * p, q], t3 = [a * p * p, q * q];
        const showT = ([n, d]) => tex.frac(n, d);
        if (r.chance(0.6)) {
          return {
            calc: false,
            prompt: `Find the sum of the infinite geometric series $${a} ${p < 0 ? '-' : '+'} ${showT([Math.abs(t2[0]), t2[1]])} + ${showT(t3)} ${p < 0 ? '-' : '+'} \\dots$.`,
            answer: {type: 'number', value: S},
            hint: 'Find the common ratio; it lies between $-1$ and $1$, so use $\\dfrac{a}{1 - r}$.',
            solution: [`$a = ${a}$ and $r = ${tex.frac(p, q)}$.`, `$S = \\dfrac{${a}}{1 - ${p < 0 ? `\\left(${tex.frac(p, q)}\\right)` : tex.frac(p, q)}} = \\dfrac{${a}}{${tex.frac(q - p, q)}} = ${S}$.`]
          };
        }
        return {
          calc: false,
          prompt: `An infinite geometric series has first term $${a}$ and sum $${S}$. What is its common ratio?`,
          answer: {type: 'number', value: p / q, exact: fr(p, q)},
          hint: 'Solve $\\dfrac{a}{1 - r} = S$ for $r$.',
          solution: [`$\\dfrac{${a}}{1 - r} = ${S}$, so $1 - r = ${tex.frac(a, S)}$.`, `$r = 1 - ${tex.frac(a, S)} = ${tex.frac(p, q)}$.`]
        };
      }
    },
    {
      // Telescoping 1/(k(k+1)) from m to n, or 1/(k(k+2)) over odd k
      id: 'g-telescope', level: 3,
      make(r) {
        if (r.chance(0.6)) {
          const m = r.int(1, 12), n = m + r.int(8, 120);
          const num = n + 1 - m, den = m * (n + 1);
          return {
            calc: false,
            prompt: `Evaluate $\\dfrac{1}{${m} \\times ${m + 1}} + \\dfrac{1}{${m + 1} \\times ${m + 2}} + \\dfrac{1}{${m + 2} \\times ${m + 3}} + \\dots + \\dfrac{1}{${n} \\times ${n + 1}}$.`,
            answer: {type: 'number', value: num / den, exact: fr(num, den)},
            hint: 'Write each term as $\\dfrac1k - \\dfrac{1}{k + 1}$.',
            solution: ['$\\dfrac{1}{k(k + 1)} = \\dfrac1k - \\dfrac{1}{k + 1}$, so the sum telescopes.', `Only the first and last pieces survive: $\\dfrac{1}{${m}} - \\dfrac{1}{${n + 1}}$.`, `$= \\dfrac{${n + 1} - ${m}}{${den}} = ${tex.frac(num, den)}$.`]
          };
        }
        const N = r.int(5, 60), last = 2 * N - 1;
        return {
          calc: false,
          prompt: `Evaluate $\\dfrac{1}{1 \\times 3} + \\dfrac{1}{3 \\times 5} + \\dfrac{1}{5 \\times 7} + \\dots + \\dfrac{1}{${last} \\times ${last + 2}}$.`,
          answer: {type: 'number', value: N / (2 * N + 1), exact: fr(N, 2 * N + 1)},
          hint: 'The factors differ by $2$: $\\dfrac{1}{k(k + 2)} = \\dfrac12\\left(\\dfrac1k - \\dfrac{1}{k + 2}\\right)$.',
          solution: ['$\\dfrac{1}{k(k + 2)} = \\dfrac12\\left(\\dfrac1k - \\dfrac{1}{k + 2}\\right)$.', `Summing over $k = 1, 3, \\dots, ${last}$ leaves $\\dfrac12\\left(1 - \\dfrac{1}{${last + 2}}\\right)$.`, `$= \\dfrac12 \\times \\dfrac{${last + 1}}{${last + 2}} = ${tex.frac(N, 2 * N + 1)}$.`]
        };
      }
    },
    {
      // A recursion with a cycle: x_{n+2} = x_{n+1} − x_n (period 6) or a_{n+1} = 1/(1 − a_n) (period 3)
      id: 'g-periodic', level: 3,
      make(r) {
        if (r.chance(0.6)) {
          let x1, x2;
          do { x1 = r.nonzero(-9, 9); x2 = r.nonzero(-9, 9); } while (x1 === x2 || x2 - x1 === 0);
          const cyc = [x1, x2, x2 - x1, -x1, -x2, x1 - x2];
          const N = r.int(40, 2030);
          const k = N % 6 === 0 ? 6 : N % 6;
          const askSum = r.chance(0.5);
          const part = cyc.slice(0, N % 6).reduce((s, v) => s + v, 0);
          return {
            calc: false,
            prompt: `A sequence has $x_1 = ${x1}$, $x_2 = ${x2}$ and $x_{n + 2} = x_{n + 1} - x_n$ for $n \\ge 1$. ${askSum ? `What is the sum of the first $${N}$ terms?` : `What is $x_{${N}}$?`}`,
            answer: {type: 'number', value: askSum ? part : cyc[k - 1]},
            hint: 'Write out terms until two consecutive terms repeat.',
            solution: [`The terms go $${terms(cyc)}, ${terms([x1, x2])}, \\dots$: period $6$${askSum ? ', and each cycle adds to $0$' : ''}.`,
              `$${N} = 6 \\times ${Math.floor(N / 6)} + ${N % 6}$.`,
              askSum ? (N % 6 === 0 ? 'So the terms make whole cycles only, and the sum is $0$.' : `So the sum is the sum of the first $${N % 6}$ terms: $${part}$.`) : `So $x_{${N}} = x_{${k}} = ${cyc[k - 1]}$.`]
          };
        }
        const a = r.pick([2, 3, 4, 5, -1, -2, -3]), N = r.int(20, 2030);
        const vals = [[a, 1], [1, 1 - a], [a - 1, a]];
        const idx = (N - 1) % 3, [pn, pd] = vals[idx];
        const show = ([p, q]) => tex.frac(p, q);
        return {
          calc: false,
          prompt: `A sequence has $a_1 = ${a}$ and $a_{n + 1} = \\dfrac{1}{1 - a_n}$ for $n \\ge 1$. Find $a_{${N}}$.`,
          answer: {type: 'number', value: pn / pd, exact: fr(pn, pd)},
          hint: 'Work out the next few terms.',
          solution: [`$a_2 = ${show(vals[1])}$, $a_3 = ${show(vals[2])}$ and $a_4 = ${a}$, so the period is $3$.`, `$${N} = 3 \\times ${Math.floor((N - 1) / 3)} + ${idx + 1}$.`, `So $a_{${N}} = a_{${idx + 1}} = ${show([pn, pd])}$.`]
        };
      }
    },
    {
      // Sums of squares and cubes
      id: 'g-power-sums', level: 2,
      make(r) {
        const mode = r.pick(['squares', 'cubes', 'cubes-bound']);
        if (mode === 'squares') {
          const p = r.int(2, 15), q = p + r.int(4, 15);
          const S = sumSq(q) - sumSq(p - 1);
          return {
            calc: false,
            prompt: `Find $${p}^2 + ${p + 1}^2 + ${p + 2}^2 + \\dots + ${q}^2$.`,
            answer: {type: 'number', value: S},
            hint: `Take the sum of the first $${q}$ squares and remove the first $${p - 1}$.`,
            solution: [`$1^2 + \\dots + ${q}^2 = \\dfrac{${q} \\times ${q + 1} \\times ${2 * q + 1}}{6} = ${sumSq(q)}$.`, `$1^2 + \\dots + ${p - 1}^2 = ${sumSq(p - 1)}$.`, `The answer is $${sumSq(q)} - ${sumSq(p - 1)} = ${S}$.`]
          };
        }
        if (mode === 'cubes') {
          const n = r.int(5, 25);
          return {
            calc: false,
            prompt: `Find $1^3 + 2^3 + 3^3 + \\dots + ${n}^3$.`,
            answer: {type: 'number', value: sumCube(n)},
            hint: 'The sum of the first $n$ cubes is the square of $1 + 2 + \\dots + n$.',
            solution: [`$1 + 2 + \\dots + ${n} = \\dfrac{${n} \\times ${n + 1}}{2} = ${n * (n + 1) / 2}$.`, `So the sum of cubes is $${n * (n + 1) / 2}^2 = ${sumCube(n)}$.`]
          };
        }
        const M = r.pick([500, 1000, 2000, 5000, 10000, 20000, 50000, 100000]);
        let n = 1; while (sumCube(n) <= M) n++;
        return {
          calc: false,
          prompt: `What is the smallest positive integer $n$ for which $1^3 + 2^3 + \\dots + n^3 > ${tex.num(M)}$?`,
          answer: {type: 'number', value: n},
          hint: 'Use $1^3 + \\dots + n^3 = \\left(\\dfrac{n(n + 1)}{2}\\right)^2$.',
          solution: [`We need $\\left(\\dfrac{n(n + 1)}{2}\\right)^2 > ${tex.num(M)}$.`, `$n = ${n - 1}$ gives $${(n - 1) * n / 2}^2 = ${tex.num(sumCube(n - 1))}$, too small; $n = ${n}$ gives $${n * (n + 1) / 2}^2 = ${tex.num(sumCube(n))}$.`, `So $n = ${n}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Pairing the ends',
        layout: 'split',
        figure: {view: [-0.4, 6.2, -0.8, 6.6], equal: true},
        beats: [
          {say: 'Here is the most famous trick with sequences. Add up one plus two plus three, all the way to one hundred. Do not add them one by one.',
            do: [{title: 'Pairing the ends'}, {math: '1 + 2 + 3 + \\dots + 100', id: 's'}]},
          {say: 'Look at a small case first. One plus two plus three plus four plus five makes a staircase.',
            do: [{draw: [1, 2, 3, 4, 5].map(i => ({rect: [[i - 0.9, 0], 0.8, i], color: 'blue', fill: true}))}, {math: '1 + 2 + 3 + 4 + 5', id: 'small'}]},
          {say: 'Now flip a copy of the staircase upside down and put it on top. The two staircases make a rectangle, five wide and six tall.',
            do: [{draw: [1, 2, 3, 4, 5].map(i => ({rect: [[i - 0.9, i], 0.8, 6 - i], color: 'pink', fill: true}))}, {math: '2 \\times \\text{sum} = 5 \\times 6', id: 'rect'}]},
          {say: 'So the sum is half of thirty, which is fifteen. Each column is a pair from opposite ends, and every pair adds to six.',
            do: [{math: '\\text{sum} = 15', id: 'fifteen'}, {box: 'fifteen'}]},
          {say: 'For one to one hundred, there are fifty pairs, and each pair adds to 101. So the sum is 5050.',
            do: [{clear: 'board'}, {math: '(1 + 100) + (2 + 99) + \\dots + (50 + 51)', id: 'pairs'}, {math: '50 \\times 101 = 5050', id: 'g'}, {box: 'g'}]}
        ]
      },
      {
        chapter: 'Arithmetic sequences',
        layout: 'split',
        figure: {view: [-0.3, 9.2, -1.3, 1.8], equal: true},
        beats: [
          {say: 'Here is a pattern of dots. Four, then seven, then ten. Each pattern grows by three dots, one on each arm.',
            do: [{title: 'Arithmetic sequences'}, {draw: [...arms(1, 0.8), {label: [0.8, -0.7], text: '$4$'}]}, {draw: [...arms(2, 3.4), {label: [3.4, -0.7], text: '$7$'}]}, {draw: [...arms(3, 7.2), {label: [7.2, -0.7], text: '$10$'}]}]},
          {say: 'Adding the same amount each time makes an arithmetic sequence. Three is the common difference.',
            do: [{math: '4,\\ 7,\\ 10,\\ 13,\\ \\dots \\qquad d = 3', id: 'seq'}]},
          {say: 'To reach pattern n, start at four and take n minus one steps of three. So pattern n has three n plus one dots: a centre, and three arms of n.',
            do: [{math: 'a_n = 4 + 3(n - 1) = 3n + 1', id: 'nth'}, {box: 'nth'}]},
          {say: 'Counting terms needs care. How many numbers are in thirteen, seventeen, twenty one, up to 201?',
            do: [{clear: 'board'}, {math: '13,\\ 17,\\ 21,\\ \\dots,\\ 201', id: 'list'}]},
          {say: 'The gap from 13 to 201 is 188, which is 47 steps of four. But there is one more term than steps, so there are 48 terms. That plus one is the fencepost rule.',
            do: [{math: '\\frac{201 - 13}{4} + 1 = 47 + 1 = 48', id: 'cnt'}, {box: 'cnt'}]}
        ]
      },
      {
        chapter: 'Arithmetic series',
        layout: 'split',
        figure: {view: [-0.4, 5.4, -0.4, 5.4], equal: true},
        beats: [
          {say: 'Pairing works for any arithmetic series. The sum is the number of terms times the average of the first and last term.',
            do: [{title: 'Arithmetic series'}, {math: 'S = n \\times \\frac{a + L}{2}', id: 'f'}]},
          {say: 'For seven plus eleven plus fifteen, up to 203, there are 50 terms. The average of the ends is 105, so the sum is 5250.',
            do: [{math: '50 \\times \\frac{7 + 203}{2} = 5250', id: 'ex'}]},
          {say: 'A lovely special case. Add the odd numbers: one, then three, then five. Each odd number wraps an L shaped layer around a square.',
            do: [{clear: 'board'}, {math: '1 + 3 + 5 + 7 + 9', id: 'odd'}, {draw: oddLayers(5)}]},
          {say: 'So the first n odd numbers always add up to n squared. One plus three, up to 99, is fifty squared, which is 2500.',
            do: [{math: '1 + 3 + \\dots + (2n - 1) = n^2', id: 'sq'}, {box: 'sq'}, {highlight: 'L5'}]}
        ]
      },
      {
        chapter: 'Geometric series',
        layout: 'board',
        beats: [
          {say: 'A geometric sequence multiplies by the same ratio each time. One, two, four, eight, and so on, doubling. The nth term is a times r to the power n minus one.',
            do: [{title: 'Geometric series'}, {math: '1,\\ 2,\\ 4,\\ 8,\\ \\dots \\qquad a_n = ar^{n - 1}', id: 'g'}]},
          {say: 'To add one plus two plus four, up to 512, call the sum S. Then double it. Doubling shifts every term one place along.',
            do: [{math: 'S = 1 + 2 + 4 + \\dots + 512', id: 's1'}, {math: '2S = \\phantom{1 + {}} 2 + 4 + \\dots + 512 + 1024', id: 's2'}]},
          {say: 'Subtract. Almost everything cancels. Two S minus S is 1024 minus one, so S is 1023.',
            do: [{math: '2S - S = 1024 - 1 \\;\\Rightarrow\\; S = 1023', id: 's3'}, {box: 's3'}]},
          {say: 'The same subtraction works for any ratio, and gives this formula. Multiply by r, subtract, and divide by r minus one.',
            do: [{clear: 'board'}, {math: 'S_n = \\frac{a(r^n - 1)}{r - 1}', id: 'gf'}, {box: 'gf'}]}
        ]
      },
      {
        chapter: 'Infinite series',
        layout: 'split',
        figure: {view: [-0.3, 4.3, -0.3, 4.3], equal: true},
        beats: [
          {say: 'Can infinitely many numbers add up to something finite? Take a square of area one. Shade a half of it.',
            do: [{title: 'Infinite geometric series'}, {draw: [{rect: [[0, 0], 4, 4], color: 'white'}, {rect: [[0, 0], 2, 4], color: 'blue', fill: true, label: '$\\tfrac12$'}]}]},
          {say: 'Then a quarter, then an eighth, then a sixteenth. Each piece is half of what is left.',
            do: [{draw: [{rect: [[2, 0], 2, 2], color: 'green', fill: true, label: '$\\tfrac14$'}, {rect: [[2, 2], 1, 2], color: 'pink', fill: true, label: '$\\tfrac18$'}, {rect: [[3, 2], 1, 1], color: 'orange', fill: true}, {rect: [[3, 3], 0.5, 1], color: 'yellow', fill: true}, {rect: [[3.5, 3], 0.5, 0.5], color: 'blue', fill: true}]},
              {math: '\\tfrac12 + \\tfrac14 + \\tfrac18 + \\tfrac{1}{16} + \\dots', id: 'h'}]},
          {say: 'The pieces never leave the square, and they fill more and more of it. The infinite sum is exactly one.',
            do: [{math: '\\tfrac12 + \\tfrac14 + \\tfrac18 + \\dots = 1', id: 'one'}, {box: 'one'}]},
          {say: 'In general, when the ratio is between minus one and one, the infinite sum is a over one minus r. Here, one half over one half is one.',
            do: [{clear: 'board'}, {math: 'S_\\infty = \\frac{a}{1 - r} \\qquad (-1 < r < 1)', id: 'inf'}]},
          {say: 'Try twelve plus four plus four thirds, and so on. The ratio is one third, so the sum is twelve over two thirds, which is eighteen.',
            do: [{math: '12 + 4 + \\tfrac43 + \\dots = \\frac{12}{1 - \\frac13} = 18', id: 'ex'}, {box: 'ex'}]}
        ]
      },
      {
        chapter: 'Telescoping',
        layout: 'board',
        beats: [
          {say: 'Now a sum that collapses like a telescope. One over one times two, plus one over two times three, and so on, up to one over 99 times 100.',
            do: [{title: 'Telescoping sums'}, {math: '\\frac{1}{1 \\cdot 2} + \\frac{1}{2 \\cdot 3} + \\dots + \\frac{1}{99 \\cdot 100}', id: 's'}]},
          {say: 'The key is to split each fraction into a difference. One over n times n plus one equals one over n, minus one over n plus one.',
            do: [{math: '\\frac{1}{n(n + 1)} = \\frac{1}{n} - \\frac{1}{n + 1}', id: 'k'}, {box: 'k'}]},
          {say: 'Write the sum that way. The minus a half cancels the plus a half. The minus a third cancels the plus a third. And so on, all the way along.',
            do: [{clear: 'board'}, {math: '\\left(1 - \\cancel{\\tfrac12}\\right) + \\left(\\cancel{\\tfrac12} - \\cancel{\\tfrac13}\\right) + \\dots + \\left(\\cancel{\\tfrac{1}{99}} - \\tfrac{1}{100}\\right)', id: 'c'}]},
          {say: 'Only the first and the last pieces survive. The answer is one minus one hundredth, which is 99 over 100.',
            do: [{math: '1 - \\frac{1}{100} = \\frac{99}{100}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Find the same sum, but stopping at one over 49 times 50.',
            do: [{clear: 'board'}, {math: '\\frac{1}{1 \\cdot 2} + \\dots + \\frac{1}{49 \\cdot 50}', id: 't'}, {try: 'What survives after the cancelling?', seconds: 7}]},
          {say: 'Everything cancels except one and minus one fiftieth. So the sum is 49 over 50.',
            do: [{answer: '$1 - \\tfrac{1}{50} = \\tfrac{49}{50}$'}]}
        ]
      },
      {
        chapter: 'Recursions and cycles',
        layout: 'board',
        beats: [
          {say: 'A recursive sequence builds each term from earlier ones. Start with three and five. Each new term is the last term minus the one before.',
            do: [{title: 'Look for a cycle'}, {math: 'x_1 = 3,\\ x_2 = 5,\\ x_{n + 2} = x_{n + 1} - x_n', id: 'r'}]},
          {say: 'Just compute. Five minus three is two. Two minus five is minus three. Then minus five, minus two, and then three and five again.',
            do: [{math: '3,\\ 5,\\ 2,\\ -3,\\ -5,\\ -2,\\ \\cblue{3},\\ \\cblue{5},\\ \\dots', id: 'l'}]},
          {say: 'Once two terms in a row repeat, everything repeats. The period is six. So the 2026th term depends only on the remainder when 2026 is divided by six, which is four.',
            do: [{math: '2026 = 6 \\times 337 + 4 \\;\\Rightarrow\\; x_{2026} = x_4 = -3', id: 'p'}, {box: 'p'}]},
          {say: 'A remainder of zero means the last term of a cycle, not a term zero. And each full cycle here adds up to zero, which makes long sums easy.',
            do: [{text: 'Remainder $0$ $\\Rightarrow$ the **last** term of the cycle', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Power sums and recap',
        layout: 'board',
        beats: [
          {say: 'Two more formulas to know. The sum of the first n squares, and the sum of the first n cubes.',
            do: [{title: 'Squares and cubes'}, {math: '1^2 + \\dots + n^2 = \\frac{n(n + 1)(2n + 1)}{6}', id: 'sq'}, {math: '1^3 + \\dots + n^3 = \\left(\\frac{n(n + 1)}{2}\\right)^2', id: 'cu'}]},
          {say: 'The cube sum is the triangular number squared. One cubed plus two cubed plus three cubed is 36, which is six squared.',
            do: [{math: '1 + 8 + 27 = 36 = 6^2', id: 'c'}, {box: 'c'}]},
          {say: 'To recap. Arithmetic: a plus n minus one times d, and count terms with the plus one. Add by pairing the ends.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Arithmetic: $a + (n - 1)d$; count with **+1**; pair the ends']}]},
          {say: 'Geometric: multiply by r and subtract, and use a over one minus r for an infinite sum. Split fractions to telescope, and list terms to find a cycle. Now try the practice questions.',
            do: [{list: ['Geometric: $rS - S$; $\\dfrac{a}{1 - r}$ when $|r| < 1$', 'Telescope: split into differences', 'Recursion: list terms, find the period']}]}
        ]
      }
    ]
  }
};
