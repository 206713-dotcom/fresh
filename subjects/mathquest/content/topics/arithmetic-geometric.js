// Arithmetic and geometric series (0606 Additional Mathematics 12.3-12.5): recognise APs and GPs, use the nth term and
// the sum of n terms, and use the convergence condition |r| < 1 with the sum to infinity. The binomial expansion
// (12.1-12.2) is a separate topic. Sigma notation and "find n so that the sum exceeds a value" (needs logarithms)
// are left out; problems stay solvable with the formulas given on the 0606 list of formulas.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied: -3 -> (-3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Ordinal in words: 1st, 2nd, 3rd, 11th, 21st. */
const ord = n => {
  const v = n % 100, s = ['th', 'st', 'nd', 'rd'];
  return `${n}${s[(v - 20) % 10] || s[v] || s[0]}`;
};
/** Comma-separated terms ending in \ldots. */
const seq = xs => `${xs.map(x => tex.num(x)).join(',\\ ')},\\ \\ldots`;
/** A series with signs between the terms: 16 - 8 + 4 - ... */
const series = xs => `${xs.map((t, i) => (i === 0 ? tex.num(t) : t < 0 ? `- ${tex.num(-t)}` : `+ ${tex.num(t)}`)).join(' ')} + \\ldots`;
/** Fraction p/q (p may be negative) as TeX. */
const frac = (p, q) => (q === 1 ? `${p}` : p < 0 ? `-\\frac{${-p}}{${q}}` : `\\frac{${p}}{${q}}`);
const apTerm = (a, d, n) => a + (n - 1) * d;
const apSum = (a, d, n) => (n * (2 * a + (n - 1) * d)) / 2;

/** Bars for the staircase pictures: heights hs, column i starts at height y0(i). */
const bars = (hs, colour, base = () => 0, prefix = 'b') =>
  hs.map((h, i) => ({rect: [[i, base(i)], 1, h], id: `${prefix}${i}`, color: colour, fill: true, label: `$${h}$`}));

/** Staircase picture for an AP (blue) with the upside-down copy (pink) on top, used on practice cards. */
const staircase = (hs, total) => ({
  view: [-0.5, hs.length + 0.5, -0.6, total + 1.6],
  items: [...bars(hs, 'blue'), ...bars(hs.map(h => total - h), 'pink', i => hs[i], 't')]
});

// Contexts for g-ap-context: a total over n steps of an arithmetic progression.
const CONTEXTS = [
  {text: (a, d, n) => `Anya starts a savings plan by saving £${a} in the first week. Each week she saves £${d} more than the week before. How much has she saved altogether after ${n} weeks? Give your answer in pounds.`, unit: ''},
  {text: (a, d, n) => `The front row of a theatre has ${a} seats and each row behind it has ${d} more seats than the row in front. There are ${n} rows. How many seats are there altogether?`, unit: ''},
  {text: (a, d, n) => `A runner trains for ${n} days. On the first day she runs ${a} km, and each day she runs ${d} km further than the day before. How far does she run altogether?`, unit: 'km'},
  {text: (a, d, n) => `A shop is building a display of tins in ${n} rows. The bottom row has ${a} tins and each row above has ${-d === 1 ? 'one fewer tin' : `${-d} fewer tins`} than the row below it. How many tins are in the display?`, unit: '', down: true}
];

export default {
  id: 'arithmetic-geometric',
  title: 'Arithmetic and geometric series',
  unit: 'series',
  tier: 'additional',
  requires: ['nonlinear-sequences'],
  syllabus: {'0606': ['12.3', '12.4', '12.5']},
  summary: 'Find terms and sums of arithmetic and geometric progressions, including the sum to infinity when it exists.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Savings that grow by the same amount each month, a ball that bounces to a fraction of its last height, a loan repaid in steps: all follow one of two patterns. Knowing the formulas lets you add up hundreds of terms, or infinitely many, in one line.',
    sections: [
      {
        title: 'Arithmetic progressions: add the same amount',
        body: [
          'In an **arithmetic progression** (AP) each term is the previous term plus a fixed **common difference** $d$. For $3, 7, 11, 15, \\ldots$ we have $a = 3$ and $d = 4$. To find $d$, **subtract** a term from the next one.',
          'The second term is $a + d$, the third is $a + 2d$: the $n$th term has had $d$ added **$n - 1$ times**, because the first term has had none added. So $u_n = a + (n - 1)d$.',
          'To add the terms, write the sum forwards and backwards and add column by column. Every column adds to the same number, first term plus last term $a + l$, and there are $n$ columns. That counts every term twice, so halve it: $S_n = \\frac{n}{2}(a + l)$. Replacing $l$ by $a + (n - 1)d$ gives the other form.'
        ],
        formula: 'u_n = a + (n - 1)d \\qquad S_n = \\frac{n}{2}\\,[\\,2a + (n - 1)d\\,] = \\frac{n}{2}(a + l)',
        tip: 'Use $\\frac{n}{2}(a + l)$ when you know the last term, and $\\frac{n}{2}[2a + (n-1)d]$ when you do not. Sense check: the sum is about the number of terms times the average of the first and last.'
      },
      {
        title: 'Geometric progressions: multiply by the same number',
        body: [
          'In a **geometric progression** (GP) each term is the previous term times a fixed **common ratio** $r$. For $2, 6, 18, 54, \\ldots$ we have $a = 2$ and $r = 3$. To find $r$, **divide** a term by the one before it. (Subtracting would give $4, 12, 36$, which is not constant: that is how you tell a GP from an AP.)',
          'The second term is $ar$, the third is $ar^2$: the $n$th term is $u_n = ar^{n-1}$. Only $r$ is raised to the power: $2 \\times 3^4 = 162$, not $6^4$.',
          'To add the terms, write $S_n = a + ar + \\cdots + ar^{n-1}$ and multiply by $r$. Every term slides one place along. Subtracting, nearly everything cancels and leaves $S_n - rS_n = a - ar^n$. Factorising and dividing by $1 - r$ gives the formula.'
        ],
        formula: 'u_n = ar^{n-1} \\qquad S_n = \\frac{a(1 - r^n)}{1 - r} = \\frac{a(r^n - 1)}{r - 1}\\quad (r \\ne 1)',
        tip: 'Both forms of the geometric sum are equal. Pick the one with a positive denominator, so $r > 1$ uses $\\frac{a(r^n - 1)}{r - 1}$: fewer sign errors.'
      },
      {
        title: 'When does a geometric series stop growing?',
        body: [
          'Add $1 + \\frac12 + \\frac14 + \\frac18 + \\cdots$. Each piece is half of the last, so the total creeps towards $2$ and never passes it. We say the series **converges** and its **sum to infinity** is $2$.',
          'In $S_n = \\frac{a(1 - r^n)}{1 - r}$, when $-1 < r < 1$ the power $r^n$ shrinks towards zero as $n$ grows, so $S_\\infty = \\frac{a}{1 - r}$. This needs $|r| < 1$. If $|r| \\ge 1$ the terms do not shrink, so there is no sum to infinity. Be ready to **explain** this: "$r = 2$, which is greater than $1$, so the series does not converge".'
        ],
        formula: 'S_\\infty = \\frac{a}{1 - r} \\quad\\text{only when } |r| < 1',
        tip: 'Check $|r| < 1$ first and write it down. A negative ratio such as $r = -\\frac12$ is fine: the terms alternate in sign but still shrink.'
      },
      {
        title: 'Finding a, d or r from information',
        body: [
          'Exam questions give two facts and ask for the rest. For an AP, two terms give two equations in $a$ and $d$: **subtract** them to get $d$ first. For a GP, **divide** two terms: the $a$ cancels and you are left with a power of $r$. For example, $\\frac{u_5}{u_2} = \\frac{ar^4}{ar} = r^3$.',
          'Find $a$ by substituting back, then use the sum formula. For a series with a known sum $S_n$, remember $u_n = S_n - S_{n-1}$.'
        ],
        tip: 'Underline what is asked. "Find the sum of the first 8 terms" needs $a$ and $r$ first; "find the 8th term" only needs $u_n$.'
      }
    ],
    keyFacts: [
      {label: 'AP: nth term', tex: 'u_n = a + (n - 1)d'},
      {label: 'AP: sum of n terms', tex: 'S_n = \\frac{n}{2}\\,[\\,2a + (n - 1)d\\,] = \\frac{n}{2}(a + l)'},
      {label: 'GP: nth term', tex: 'u_n = ar^{n-1}'},
      {label: 'GP: sum of n terms', tex: 'S_n = \\frac{a(1 - r^n)}{1 - r}, \\quad r \\ne 1'},
      {label: 'GP: sum to infinity', tex: 'S_\\infty = \\frac{a}{1 - r}, \\quad |r| < 1'},
      {label: 'Term from a sum', tex: 'u_n = S_n - S_{n-1}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Seats in a theatre',
      level: 1,
      question: 'The first row of a theatre has $18$ seats and each row has $2$ more seats than the row in front. There are $25$ rows. Find the number of seats in the last row and the total number of seats.',
      steps: [
        {text: 'Each row adds the same number of seats, so this is an arithmetic progression with $a = 18$, $d = 2$ and $n = 25$.'},
        {text: 'The last row is the $25$th term. The first row has had nothing added, so the last has had $d$ added $24$ times, not $25$.', tex: 'u_{25} = 18 + 24 \\times 2 = 66'},
        {text: 'We now know the first and last terms, so the sum is $n$ over two times (first plus last).', tex: 'S_{25} = \\frac{25}{2}(18 + 66) = \\frac{25}{2} \\times 84 = 1050'},
        {text: 'Sense check: the average row has $\\frac{18 + 66}{2} = 42$ seats, and $25 \\times 42 = 1050$.'}
      ],
      answer: 'The last row has $66$ seats and there are $1050$ seats altogether.'
    },
    {
      title: 'Finding a and r from two terms',
      level: 2,
      question: 'A geometric progression has third term $18$ and sixth term $486$. Find the common ratio, the first term and the sum of the first $6$ terms.',
      steps: [
        {text: 'Write each term using $u_n = ar^{n-1}$.', tex: 'ar^2 = 18, \\qquad ar^5 = 486'},
        {text: 'Divide the second equation by the first. The $a$ cancels, and $r^5 \\div r^2 = r^3$.', tex: 'r^3 = \\frac{486}{18} = 27'},
        {text: 'Take the cube root.', tex: 'r = 3'},
        {text: 'Put $r = 3$ back into the first equation to find $a$.', tex: 'a \\times 3^2 = 18 \\;\\Rightarrow\\; 9a = 18 \\;\\Rightarrow\\; a = 2'},
        {text: '$r > 1$, so use the form with a positive denominator.', tex: 'S_6 = \\frac{2(3^6 - 1)}{3 - 1} = \\frac{2 \\times 728}{2} = 728'},
        {text: 'Check: the terms are $2, 6, 18, 54, 162, 486$, and $2 + 6 + 18 + 54 + 162 + 486 = 728$.'}
      ],
      answer: '$r = 3$, $a = 2$ and $S_6 = 728$.'
    },
    {
      title: 'Using the sum to infinity',
      level: 3,
      question: 'The first term of a geometric progression is $20$ and its sum to infinity is $50$. Find the common ratio, and hence the sum of the first $3$ terms.',
      steps: [
        {text: 'A sum to infinity exists, so the series converges and $|r| < 1$. Write the formula with the numbers we know.', tex: '\\frac{20}{1 - r} = 50'},
        {text: 'Multiply both sides by $1 - r$, then divide by $50$.', tex: '20 = 50(1 - r) \\;\\Rightarrow\\; 1 - r = \\frac{2}{5}'},
        {text: 'So $r = \\frac35$. This satisfies $|r| < 1$, so the answer is consistent.', tex: 'r = \\frac{3}{5}'},
        {text: 'For the first three terms use $S_n$ with $a = 20$, $r = 0.6$, $n = 3$.', tex: 'S_3 = \\frac{20(1 - 0.6^3)}{1 - 0.6} = \\frac{20 \\times 0.784}{0.4} = 39.2'},
        {text: 'Check by adding the terms: $20 + 12 + 7.2 = 39.2$.'}
      ],
      answer: '$r = \\frac35$ and $S_3 = 39.2$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Finding the $20$th term of $5, 9, 13, \\ldots$ as $u_{20} = 5 + 20 \\times 4 = 85$.',
      right: '$u_{20} = 5 + 19 \\times 4 = 81$. The first term has had no $d$ added, so the $n$th term has $n - 1$ of them.',
      why: 'Test with $u_1$: the formula must give $a$. With $n$ it gives $5 + 4 = 9$, which is the second term. With $n - 1$ it gives $5 + 0 = 5$.'
    },
    {
      wrong: 'Writing the $5$th term of $2, 6, 18, \\ldots$ as $(2 \\times 3)^4 = 1296$.',
      right: '$u_5 = 2 \\times 3^4 = 2 \\times 81 = 162$. Only $r$ is raised to the power.',
      why: 'The first term $a$ is multiplied by $r$ four times, so it is $a \\times r^4$. Powers come before multiplying, and $(ar)^4$ would multiply $a$ by itself four times too.'
    },
    {
      wrong: 'Using $S_\\infty = \\frac{a}{1 - r}$ on $1 + 2 + 4 + 8 + \\cdots$ to get $\\frac{1}{1 - 2} = -1$.',
      right: 'Here $r = 2$, so $|r| > 1$ and the terms keep growing: there is **no** sum to infinity.',
      why: 'A sum of positive numbers cannot be $-1$. The formula only works because $r^n \\to 0$, and that happens only when $-1 < r < 1$. Always check $|r| < 1$ first.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'An arithmetic progression begins $5, 9, 13, 17, \\ldots$. Find the $20$th term.',
      answer: {type: 'number', value: 81},
      hint: 'Work out $d$ first. The $20$th term has had $d$ added one fewer time than $20$.',
      solution: ['$a = 5$ and $d = 9 - 5 = 4$.', '$u_{20} = a + 19d = 5 + 19 \\times 4 = 5 + 76 = 81$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A geometric progression begins $3, 6, 12, 24, \\ldots$. Find the $8$th term.',
      answer: {type: 'number', value: 384},
      hint: 'Divide a term by the one before to find $r$. The $8$th term has had $r$ multiplied in seven times.',
      solution: ['$a = 3$ and $r = 6 \\div 3 = 2$.', '$u_8 = ar^7 = 3 \\times 2^7 = 3 \\times 128 = 384$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which statement describes the sequence $4, 12, 36, 108, \\ldots$?',
      answer: {
        type: 'mcq',
        choices: [
          'Arithmetic, with common difference $8$',
          'Geometric, with common ratio $3$',
          'Geometric, with common ratio $8$',
          'Geometric, with common ratio $4$'
        ],
        correct: 1,
        why: {
          0: '$12 - 4 = 8$ but $36 - 12 = 24$. The difference is not constant, so it is not arithmetic.',
          2: '$8$ is the difference between the first two terms. For a ratio you divide: $12 \\div 4 = 3$.',
          3: 'The ratio is a term divided by the one before it, $12 \\div 4 = 3$. It is not the first term.'
        }
      },
      hint: 'Check differences and ratios between consecutive terms: which one stays the same?',
      solution: ['Differences: $8, 24, 72$, which are not constant.', 'Ratios: $12 \\div 4 = 3$, $36 \\div 12 = 3$, $108 \\div 36 = 3$. It is a GP with $r = 3$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the sum of the first $10$ terms of the arithmetic progression $3, 7, 11, \\ldots$.',
      answer: {type: 'number', value: 210},
      hint: 'You know $a$ and $d$ but not the last term, so use the form with $2a + (n-1)d$.',
      solution: ['$a = 3$, $d = 4$, $n = 10$.', '$S_{10} = \\frac{10}{2}[2 \\times 3 + 9 \\times 4] = 5 \\times 42 = 210$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the sum of the first $6$ terms of the geometric progression $2, 4, 8, \\ldots$.',
      answer: {type: 'number', value: 126},
      hint: 'Here $r = 2$, which is greater than $1$, so $\\frac{a(r^n - 1)}{r - 1}$ is the tidier form.',
      solution: ['$a = 2$, $r = 2$, $n = 6$.', '$S_6 = \\frac{2(2^6 - 1)}{2 - 1} = 2 \\times 63 = 126$.', 'Check: $2 + 4 + 8 + 16 + 32 + 64 = 126$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find the sum to infinity of the geometric progression $12 + 4 + \\frac43 + \\cdots$.',
      answer: {type: 'number', value: 18},
      hint: 'First find $r$, and check that it is between $-1$ and $1$.',
      solution: ['$r = 4 \\div 12 = \\frac13$, so $|r| < 1$ and the sum exists.', '$S_\\infty = \\frac{a}{1 - r} = \\frac{12}{\\frac23} = 12 \\times \\frac32 = 18$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The $5$th term of an arithmetic progression is $17$ and the $12$th term is $45$. Find the first term.',
      answer: {type: 'number', value: 1},
      hint: 'Subtract the equations for the two terms to find $d$ first.',
      solution: ['$a + 4d = 17$ and $a + 11d = 45$.', 'Subtracting: $7d = 28$, so $d = 4$.', '$a = 17 - 4 \\times 4 = 1$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A geometric progression has second term $6$ and fifth term $162$. Find the common ratio.',
      answer: {type: 'number', value: 3},
      hint: 'Divide the fifth term by the second so that $a$ cancels. Which power of $r$ is left?',
      solution: ['$ar = 6$ and $ar^4 = 162$.', 'Dividing: $r^3 = \\frac{162}{6} = 27$.', '$r = \\sqrt[3]{27} = 3$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the sum to infinity of $8 - 4 + 2 - 1 + \\cdots$. Give your answer as a fraction.',
      answer: {type: 'number', value: 16 / 3, exact: '16/3'},
      hint: 'The terms alternate in sign, so $r$ is negative. Does that stop the series converging?',
      solution: ['$r = -4 \\div 8 = -\\frac12$, so $|r| < 1$.', '$S_\\infty = \\frac{8}{1 - (-\\frac12)} = \\frac{8}{\\frac32} = 8 \\times \\frac23 = \\frac{16}{3}$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which of these geometric series has a sum to infinity?',
      answer: {
        type: 'mcq',
        choices: [
          '$2 + 3 + 4.5 + 6.75 + \\cdots$',
          '$6 - 12 + 24 - 48 + \\cdots$',
          '$16 - 8 + 4 - 2 + \\cdots$',
          '$5 + 5 + 5 + 5 + \\cdots$'
        ],
        correct: 2,
        why: {
          0: 'Here $r = 1.5$, which is greater than $1$: the terms grow, so the sum does not settle.',
          1: 'The signs alternate but $r = -2$, so the terms get larger. A negative ratio only works if $|r| < 1$.',
          3: 'Here $r = 1$, so the terms never shrink and the total keeps growing by $5$ each time.'
        }
      },
      hint: 'Find $r$ for each series. The condition is about its size, ignoring any minus sign.',
      solution: ['$r = 1.5$, $-2$, $-\\frac12$ and $1$ respectively.', 'Only $r = -\\frac12$ has $|r| < 1$, so only $16 - 8 + 4 - 2 + \\cdots$ converges (to $\\frac{32}{3}$).']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'How many terms are there in the arithmetic progression $7, 11, 15, \\ldots, 95$?',
      answer: {type: 'number', value: 23},
      hint: 'Set the $n$th term equal to $95$ and solve for $n$.',
      solution: ['$a = 7$, $d = 4$, so $7 + (n - 1) \\times 4 = 95$.', '$(n - 1) \\times 4 = 88$, so $n - 1 = 22$.', '$n = 23$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A geometric progression has first term $10$ and sum to infinity $40$. Find the common ratio.',
      answer: {type: 'number', value: 0.75, exact: '3/4'},
      hint: 'Put the numbers into $S_\\infty = \\frac{a}{1 - r}$ and solve for $r$.',
      solution: ['$\\frac{10}{1 - r} = 40$, so $10 = 40(1 - r)$.', '$1 - r = \\frac14$, so $r = \\frac34$.', 'Check: $|r| < 1$, so the sum to infinity does exist.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'A company pays a starting salary of £24 000 in the first year. Each year the salary rises by £1500. Find the total salary paid over the first $12$ years, in pounds.',
      answer: {type: 'number', value: 387000},
      hint: 'The yearly salaries form an arithmetic progression. Which of the two sum formulas fits, given you know $a$ and $d$?',
      solution: ['$a = 24000$, $d = 1500$, $n = 12$.', '$S_{12} = \\frac{12}{2}[2 \\times 24000 + 11 \\times 1500] = 6 \\times 64500$.', 'Total $= £387\\,000$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A geometric progression has second term $12$ and fifth term $96$. Find the sum of the first $8$ terms.',
      answer: {type: 'number', value: 1530},
      hint: 'Find $r$ by dividing the terms, then $a$, then use the sum formula with $n = 8$.',
      solution: ['$ar = 12$, $ar^4 = 96$, so $r^3 = 8$ and $r = 2$.', '$a = 12 \\div 2 = 6$.', '$S_8 = \\frac{6(2^8 - 1)}{2 - 1} = 6 \\times 255 = 1530$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The first term of a geometric progression is $27$ and its sum to infinity is $40.5$. Find the third term.',
      answer: {type: 'number', value: 3},
      hint: 'Find $r$ from the sum to infinity first. The third term is $ar^2$.',
      solution: ['$\\frac{27}{1 - r} = 40.5$, so $1 - r = \\frac{27}{40.5} = \\frac23$ and $r = \\frac13$.', '$u_3 = ar^2 = 27 \\times \\frac19 = 3$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The sum of the first $n$ terms of an arithmetic progression is $S_n = 3n^2 + 2n$. Find the $10$th term.',
      answer: {type: 'number', value: 59},
      hint: 'The $10$th term is what the first $10$ terms add up to, minus what the first $9$ add up to.',
      solution: ['$S_{10} = 3 \\times 100 + 20 = 320$ and $S_9 = 3 \\times 81 + 18 = 261$.', '$u_{10} = S_{10} - S_9 = 320 - 261 = 59$.', 'Check: $a = S_1 = 5$ and $d = 6$, so $u_{10} = 5 + 9 \\times 6 = 59$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the sum of all the multiples of $3$ between $1$ and $100$.',
      answer: {type: 'number', value: 1683},
      hint: 'The multiples $3, 6, 9, \\ldots$ form an arithmetic progression. The largest multiple below $100$ is $99$. How many terms is that?',
      solution: ['$a = 3$, $d = 3$, $l = 99$: $3 + (n - 1) \\times 3 = 99$ gives $n = 33$.', '$S_{33} = \\frac{33}{2}(3 + 99) = \\frac{33}{2} \\times 102 = 33 \\times 51 = 1683$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A ball is dropped from a height of $10$ m. After each bounce it rises to $\\frac35$ of the height it fell from. Find the total distance the ball travels before it comes to rest, in metres.',
      answer: {type: 'number', value: 40, unit: 'm'},
      hint: 'After the first drop, each rebound height is travelled twice: up, then down again. The rebounds form a GP.',
      solution: ['Rebound heights: $6, 3.6, 2.16, \\ldots$ with $a = 6$, $r = \\frac35$. Each is travelled up and down.', 'Sum of rebound heights $= \\frac{6}{1 - \\frac35} = 15$, so up and down is $2 \\times 15 = 30$.', 'Total $= 10 + 30 = 40$ m.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // nth term of an arithmetic progression
      id: 'g-ap-term', level: 1,
      make(r) {
        const a = r.int(-6, 14), d = r.nonzero(-6, 8), n = r.int(8, 30);
        const v = apTerm(a, d, n);
        const given = r.chance(0.6)
          ? `An arithmetic progression begins $${seq([a, a + d, a + 2 * d, a + 3 * d])}$ Find the ${ord(n)} term.`
          : `An arithmetic progression has first term $${a}$ and common difference $${d}$. Find the ${ord(n)} term.`;
        return {
          level: 1, calc: false,
          prompt: given,
          answer: {type: 'number', value: v},
          hint: `The ${ord(n)} term has had $d$ added ${n - 1} times, since the first term has had none.`,
          solution: [`$a = ${a}$ and $d = ${d}$.`, `$u_{${n}} = a + ${n - 1}d = ${a} + ${n - 1} \\times ${par(d)}$`, `$u_{${n}} = ${v}$`]
        };
      }
    },
    {
      // nth term of a geometric progression with integer ratio
      id: 'g-gp-term', level: 1,
      make(r) {
        const a = r.int(1, 6), rr = r.pick([2, 2, 3, -2, -3, 4, 5]);
        const n = Math.abs(rr) >= 4 ? r.int(4, 6) : r.int(5, 8);
        const v = a * rr ** (n - 1);
        const given = r.chance(0.6)
          ? `A geometric progression begins $${seq([a, a * rr, a * rr * rr, a * rr ** 3])}$ Find the ${ord(n)} term.`
          : `A geometric progression has first term $${a}$ and common ratio $${rr}$. Find the ${ord(n)} term.`;
        return {
          level: 1, calc: false,
          prompt: given,
          answer: {type: 'number', value: v},
          hint: `The ${ord(n)} term has had $r$ multiplied in ${n - 1} times. Only $r$ is raised to a power.`,
          solution: [`$a = ${a}$ and $r = ${rr}$.`, `$u_{${n}} = ar^{${n - 1}} = ${a} \\times ${par(rr)}^{${n - 1}}$`, `$u_{${n}} = ${a} \\times ${tex.num(rr ** (n - 1))} = ${tex.num(v)}$`]
        };
      }
    },
    {
      // sum of an arithmetic progression, either from a and d, or from a and the last term
      id: 'g-ap-sum', level: 2,
      make(r) {
        const a = r.int(1, 12), d = r.nonzero(-3, 7), n = r.int(8, 24);
        const l = apTerm(a, d, n), S = apSum(a, d, n);
        if (r.chance(0.5)) {
          return {
            level: 2, calc: false,
            prompt: `Find the sum of the first $${n}$ terms of the arithmetic progression $${seq([a, a + d, a + 2 * d])}$`,
            answer: {type: 'number', value: S},
            hint: 'Find $d$ first. You are not told the last term, so use the form of the formula with $2a + (n - 1)d$.',
            solution: [`$a = ${a}$, $d = ${d}$, $n = ${n}$.`, `$S_{${n}} = \\frac{${n}}{2}[2 \\times ${a} + ${n - 1} \\times ${par(d)}] = ${n / 2 === Math.floor(n / 2) ? n / 2 : `\\frac{${n}}{2}`} \\times ${par(2 * a + (n - 1) * d)}$`, `$S_{${n}} = ${tex.num(S)}$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `An arithmetic progression has $${n}$ terms. The first term is $${a}$ and the last term is $${l}$. Find the sum of all the terms.`,
          answer: {type: 'number', value: S},
          hint: 'You know the first and last terms and how many there are: use $\\frac{n}{2}(a + l)$.',
          solution: [`$S_{${n}} = \\frac{${n}}{2}(a + l) = \\frac{${n}}{2}(${a} + ${par(l)})$`, `$S_{${n}} = \\frac{${n}}{2} \\times ${a + l} = ${tex.num(S)}$`]
        };
      }
    },
    {
      // sum to infinity with a fractional ratio (integer answer by construction)
      id: 'g-inf', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 2], [-1, 2], [1, 3], [2, 3], [-1, 3], [3, 4], [1, 4], [-2, 3], [2, 5], [1, 5]]);
        const dd = q - p;
        let k = 1;
        while ((q * q * k * q) % dd !== 0) k++;
        let a = q * q * k;
        if (a * 2 <= 150 && r.chance(0.5)) a *= 2;
        const S = (a * q) / dd;
        const t = [a, (a * p) / q, (a * p * p) / (q * q)];
        return {
          level: 2, calc: false,
          prompt: `Find the sum to infinity of the geometric progression $${series(t)}$`,
          answer: {type: 'number', value: S},
          hint: 'Divide the second term by the first to find $r$. Check that $|r| < 1$ before using the formula.',
          solution: [`$r = ${tex.num(t[1])} \\div ${tex.num(a)} = ${frac(p, q)}$, so $|r| < 1$ and the sum exists.`,
            `$S_\\infty = \\frac{a}{1 - r} = \\frac{${a}}{1 - ${p < 0 ? `(${frac(p, q)})` : frac(p, q)}} = \\frac{${a}}{${frac(dd, q)}}$`,
            `$S_\\infty = ${a} \\times ${frac(q, dd)} = ${S}$`]
        };
      }
    },
    {
      // find the first term or common difference of an AP from two terms
      id: 'g-ap-find', level: 2,
      make(r) {
        let a = r.int(-4, 12); const d = r.nonzero(-5, 7), p = r.int(3, 6), q = p + r.int(3, 7);
        while (apTerm(a, d, p) === 0) a++;
        const up = apTerm(a, d, p), uq = apTerm(a, d, q);
        const wantD = r.chance(0.5);
        const base = [`$a + ${p - 1}d = ${up}$ and $a + ${q - 1}d = ${uq}$.`, `Subtracting: $${q - p}d = ${uq} - ${par(up)} = ${uq - up}$, so $d = ${d}$.`];
        return {
          level: 2, calc: false,
          prompt: `The ${ord(p)} term of an arithmetic progression is $${up}$ and the ${ord(q)} term is $${uq}$. Find the ${wantD ? 'common difference' : 'first term'}.`,
          answer: {type: 'number', value: wantD ? d : a},
          hint: 'Write one equation for each term using $u_n = a + (n - 1)d$, then subtract to remove $a$.',
          solution: wantD ? base : [...base, `$a = ${up} - ${p - 1} \\times ${par(d)} = ${a}$.`]
        };
      }
    },
    {
      // number of terms in an AP
      id: 'g-ap-n', level: 2,
      make(r) {
        const a = r.int(2, 15), d = r.pick([2, 3, 4, 5, -2, -3, -4]), n = r.int(12, 40);
        const l = apTerm(a, d, n);
        return {
          level: 2, calc: false,
          prompt: `How many terms are there in the arithmetic progression $${a}, ${a + d}, ${a + 2 * d}, \\ldots, ${l}$?`,
          answer: {type: 'number', value: n},
          hint: 'Set $a + (n - 1)d$ equal to the last term and solve for $n$.',
          solution: [`$a = ${a}$, $d = ${d}$: $${a} + (n - 1) \\times ${par(d)} = ${l}$.`, `$(n - 1) \\times ${par(d)} = ${l - a}$, so $n - 1 = ${n - 1}$.`, `$n = ${n}$.`]
        };
      }
    },
    {
      // GP from two terms three places apart, then a sum
      id: 'g-gp-find', level: 3,
      make(r) {
        const rr = r.pick([2, 2, 3, -2]), a = r.int(1, 5), k = r.int(2, 4), n = r.int(5, 7);
        const uk = a * rr ** (k - 1), uj = a * rr ** (k + 2), r3 = rr ** 3;
        const S = (a * (rr ** n - 1)) / (rr - 1);
        const form = rr > 0 ? `\\frac{${a}(${rr}^{${n}} - 1)}{${rr} - 1}` : `\\frac{${a}((${rr})^{${n}} - 1)}{${rr} - 1}`;
        return {
          level: 3, calc: false,
          prompt: `A geometric progression has ${ord(k)} term $${uk}$ and ${ord(k + 3)} term $${uj}$. Find the sum of the first $${n}$ terms.`,
          answer: {type: 'number', value: S},
          hint: 'Divide the later term by the earlier one: the $a$ cancels and leaves $r^3$. Find $r$, then $a$, then use the sum formula.',
          solution: [`$a${k - 1 === 1 ? 'r' : `r^{${k - 1}}`} = ${uk}$ and $ar^{${k + 2}} = ${uj}$. Dividing: $r^3 = \\frac{${uj}}{${par(uk)}} = ${r3}$, so $r = ${rr}$.`,
            `$a \\times ${k - 1 === 1 ? par(rr) : `${par(rr)}^{${k - 1}}`} = ${uk}$, so $a = ${a}$.`,
            `$S_{${n}} = ${form} = ${tex.num(S)}$`]
        };
      }
    },
    {
      // bouncing ball: total distance (an infinite GP in context)
      id: 'g-bounce', level: 3,
      make(r) {
        const [p, q] = r.pick([[1, 2], [1, 3], [3, 5], [2, 3], [3, 4], [4, 5]]);
        const dd = q - p, H = dd * r.int(2, 10);
        const thing = r.pick(['A ball is dropped', 'A rubber ball is dropped', 'A bouncy ball is dropped']);
        const up = (H * p) / dd, tot = H + 2 * up;
        return {
          level: 3, calc: false,
          prompt: `${thing} from a height of $${H}$ m. After each bounce it rises to $${frac(p, q)}$ of the height it fell from. Find the total distance the ball travels before it comes to rest, in metres.`,
          answer: {type: 'number', value: tot, unit: 'm'},
          hint: 'After the first drop, each rebound height is travelled twice: up, then down. The rebound heights form a geometric progression.',
          solution: [`The first rebound is $a = ${H} \\times ${frac(p, q)}$ m, and each rebound is $r = ${frac(p, q)}$ of the one before.`,
            `Sum of all the rebounds $= \\frac{a}{1 - r} = \\frac{${H} \\times ${p}}{${dd}} = ${tex.num(up)}$ m.`,
            `Up and down: $2 \\times ${tex.num(up)} = ${tex.num(2 * up)}$. Total $= ${H} + ${tex.num(2 * up)} = ${tex.num(tot)}$ m.`]
        };
      }
    },
    {
      // totals in context for an AP
      id: 'g-ap-context', level: 3,
      make(r) {
        const c = r.pick(CONTEXTS);
        const n = r.int(10, 20);
        let a, d;
        if (c.down) { d = -r.int(1, 2); a = r.int(1, 3) + (n - 1) * -d; } else { a = r.int(2, 20); d = r.int(2, 6); }
        const l = apTerm(a, d, n), S = apSum(a, d, n);
        return {
          level: 3, calc: false,
          prompt: c.text(a, c.down ? d : d, n),
          answer: c.unit ? {type: 'number', value: S, unit: c.unit} : {type: 'number', value: S},
          hint: `This is an arithmetic progression with $n = ${n}$. Decide which sum formula fits what you know.`,
          solution: [`$a = ${a}$, $d = ${d}$, $n = ${n}$.`, `$S_{${n}} = \\frac{${n}}{2}[2 \\times ${a} + ${n - 1} \\times ${par(d)}] = \\frac{${n}}{2} \\times ${par(2 * a + (n - 1) * d)}$`, `$S_{${n}} = ${tex.num(S)}$${c.unit ? ` ${c.unit}` : ''}`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'A famous trick',
        layout: 'board',
        beats: [
          {say: 'How quickly can you add the whole numbers from one to one hundred?',
            do: [{title: 'Adding one to one hundred'}, {math: 'S = 1 + 2 + 3 + \\dots + 98 + 99 + 100', id: 's'}]},
          {say: 'Here is a trick. Write the same sum again underneath, backwards.',
            do: [{math: 'S = 100 + 99 + 98 + \\dots + 3 + 2 + 1', id: 'r'}]},
          {say: 'Add straight down. One plus one hundred is one hundred and one. Two plus ninety nine is one hundred and one again.',
            do: [{math: '1 + 100 = 101, \\quad 2 + 99 = 101', id: 'p'}]},
          {say: 'Every column gives one hundred and one, and there are one hundred columns.',
            do: [{math: '2S = 100 \\times 101 = 10100', id: 't'}]},
          {say: 'That counted everything twice, so halve it: five thousand and fifty. That idea drives every arithmetic sum.',
            do: [{math: 'S = 5050', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Arithmetic progressions',
        layout: 'split',
        figure: {view: [-0.8, 6.2, -0.8, 16.2]},
        beats: [
          {say: 'An arithmetic progression adds the same amount each time. Three, five, seven, nine, eleven. The common difference, d, is two.',
            do: [{title: 'Arithmetic progression'}, {math: '3, 5, 7, 9, 11', id: 'ap'}, {draw: bars([3, 5, 7, 9, 11], 'blue')}]},
          {say: 'Copy it upside down and fit the copy on top.',
            do: [{draw: bars([11, 9, 7, 5, 3], 'pink', i => [3, 5, 7, 9, 11][i], 't')}]},
          {say: 'Every column is now the same height: the first term plus the last. Three plus eleven is fourteen.',
            do: [{math: 'a + l = 3 + 11 = 14', id: 'al'}, {draw: {label: [2.5, 15], text: '$14$ in every column'}}]},
          {say: 'Five columns of fourteen make seventy. That is two copies of the sum, so the sum itself is half: thirty five.',
            do: [{math: 'S_5 = \\tfrac{5}{2}(3 + 11) = 35', id: 'sum'}, {box: 'sum'}]},
          {say: 'In general, the last term is a plus n minus one lots of d.',
            do: [{clear: 'board'}, {math: 'u_n = a + (n - 1)d', id: 'u'}, {box: 'u'}]},
          {say: 'Put that into n over two times a plus l for the other form. Use whichever suits the facts you have.',
            do: [{math: 'S_n = \\frac{n}{2}(a + l)', id: 's1'}, {math: 'S_n = \\frac{n}{2}[\\,2a + (n - 1)d\\,]', id: 's2'}, {box: 's2'}]},
          {say: 'Your turn. First term four, common difference three. Find the sum of the first ten terms.',
            do: [{clear: 'all'}, {math: 'a = 4, \\quad d = 3, \\quad n = 10', id: 'g'}, {try: 'Find $S_{10}$.', seconds: 10}]},
          {say: 'Ten over two, times, eight plus nine threes. Five times thirty five is one hundred and seventy five.',
            do: [{answer: '$S_{10} = 5(8 + 27) = 175$'}]}
        ]
      },
      {
        chapter: 'Geometric progressions',
        layout: 'split',
        figure: {view: [-0.8, 6.2, -0.8, 17.4]},
        beats: [
          {say: 'A geometric progression multiplies by the same number each time. One, two, four, eight, sixteen. The common ratio, r, is two.',
            do: [{title: 'Geometric progression'}, {math: '1, 2, 4, 8, 16', id: 'gp'}, {draw: bars([1, 2, 4, 8, 16], 'green')}]},
          {say: 'To find r, divide a term by the one before it. Sixteen over eight is two. For an arithmetic one, you subtract.',
            do: [{math: 'r = 16 \\div 8 = 2', id: 'r'}]},
          {say: 'The third term has had r multiplied in twice. So the nth term has r to the power n minus one.',
            do: [{math: 'u_n = ar^{n-1}', id: 'u'}, {box: 'u'}]},
          {say: 'Check the fifth term: one times two to the four is sixteen.',
            do: [{math: 'u_5 = 1 \\times 2^4 = 16', id: 'u5'}]}
        ]
      },
      {
        chapter: 'Adding a GP',
        layout: 'board',
        beats: [
          {say: 'To add a geometric progression, use a shifting trick. Write the sum.',
            do: [{title: 'Sum of a GP'}, {math: 'S_n = a + ar + ar^2 + \\dots + ar^{n-1}', id: 's'}]},
          {say: 'Multiply everything by r. Each term slides one place along.',
            do: [{math: 'rS_n = ar + ar^2 + \\dots + ar^{n-1} + ar^n', id: 'rs'}]},
          {say: 'Subtract. Nearly everything cancels, leaving a minus a r to the n.',
            do: [{math: 'S_n - rS_n = a - ar^n', id: 'sub'}]},
          {say: 'Factorise both sides, then divide by one minus r.',
            do: [{math: '(1 - r)S_n = a(1 - r^n)', id: 'f'}]},
          {say: 'That is the formula for n terms. It works for any r except one.',
            do: [{math: 'S_n = \\frac{a(1 - r^n)}{1 - r}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Going on forever',
        layout: 'figure',
        figure: {view: [-0.1, 2.2, -0.2, 1.4], equal: true},
        beats: [
          {say: 'What if a geometric progression never stops? Start with one, then a half.',
            do: [{title: 'Sum to infinity'}, {draw: [{rect: [[0, 0], 1, 0.9], id: 'p1', color: 'blue', fill: true, label: '$1$'}, {rect: [[1, 0], 0.5, 0.9], id: 'p2', color: 'green', fill: true, label: '$\\frac12$'}]}]},
          {say: 'Then a quarter, an eighth, a sixteenth, and on and on. Each piece is half of the last.',
            do: [{draw: [{rect: [[1.5, 0], 0.25, 0.9], id: 'p3', color: 'pink', fill: true, label: '$\\frac14$'}, {rect: [[1.75, 0], 0.125, 0.9], id: 'p4', color: 'yellow', fill: true, label: '$\\frac18$'}, {rect: [[1.875, 0], 0.0625, 0.9], id: 'p5', color: 'orange', fill: true}]}]},
          {say: 'The pieces creep towards two but never pass it. The total, the sum to infinity, is two.',
            do: [{draw: [{seg: [[2, -0.1], [2, 1.0]], color: 'white', dashed: true}, {label: [2, 1.18], text: '$2$'}]}, {math: '1 + \\tfrac12 + \\tfrac14 + \\dots = 2', id: 'two'}]},
          {say: 'When r is between minus one and one, r to the n shrinks to nothing, leaving a over one minus r.',
            do: [{math: 'S_\\infty = \\frac{a}{1 - r}, \\quad |r| < 1', id: 'inf'}, {box: 'inf'}]},
          {say: 'If r is bigger than one, or less than minus one, the terms do not shrink. Then there is no sum to infinity.',
            do: [{math: '|r| \\ge 1: \\text{ no sum to infinity}', id: 'no'}]}
        ]
      },
      {
        chapter: 'Exam style',
        layout: 'board',
        beats: [
          {say: 'Exam style. A geometric progression has second term twelve and fifth term ninety six. Find the sum of the first eight terms.',
            do: [{title: 'Exam style'}, {math: 'u_2 = 12, \\quad u_5 = 96', id: 'q'}]},
          {say: 'Divide the fifth term by the second. The a cancels, and one r, leaving r cubed.',
            do: [{math: '\\frac{ar^4}{ar} = r^3 = \\frac{96}{12} = 8', id: 'd'}]},
          {say: 'So r is two. The second term is a times two, so a is six.',
            do: [{math: 'r = 2, \\quad a = 6', id: 'ra'}]},
          {say: 'Now the sum formula with n equal to eight.',
            do: [{math: 'S_8 = \\frac{6(2^8 - 1)}{2 - 1}', id: 's8'}]},
          {say: 'Two to the eight is two hundred and fifty six. Six times two hundred and fifty five is one thousand, five hundred and thirty.',
            do: [{math: '= 6 \\times 255 = 1530', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Find the sum to infinity of twenty four, plus twelve, plus six, and so on.',
            do: [{clear: 'board'}, {math: '24 + 12 + 6 + \\dots', id: 'tq'}, {try: 'Find $S_\\infty$.', seconds: 10}]},
          {say: 'The ratio is a half, so it converges. Twenty four over a half is forty eight.',
            do: [{answer: '$r = \\tfrac12$, so $S_\\infty = \\dfrac{24}{1 - \\frac12} = 48$'}]}
        ]
      },
      {
        chapter: 'Slips and recap',
        layout: 'board',
        beats: [
          {say: 'Three slips to avoid. First, the twentieth term needs nineteen lots of d, not twenty.',
            do: [{title: 'Common slips'}, {math: 'u_{20} = a + 20d', id: 'w1', note: 'wrong: only $19$ steps'}, {strike: 'w1'}, {math: 'u_{20} = a + 19d', id: 'r1'}]},
          {say: 'Second, only r is raised to the power. Two times three to the four is not six to the four.',
            do: [{math: '2 \\times 3^4 \\ne 6^4', id: 'w2', note: 'only $r$ gets the power'}]},
          {say: 'Third, never use a over one minus r unless r is between minus one and one.',
            do: [{math: '1 + 2 + 4 + \\dots \\ne \\frac{1}{1-2}', id: 'w3', note: '$r = 2$ is too big'}]},
          {say: 'Recap. Arithmetic progressions add d. The nth term is a plus n minus one lots of d, and the sum is n over two times a plus l.',
            do: [{clear: 'board'}, {math: 'u_n = a + (n-1)d', id: 'a1'}, {math: 'S_n = \\frac{n}{2}(a + l)', id: 'a2'}]},
          {say: 'Geometric progressions multiply by r. The nth term is a r to the n minus one.',
            do: [{math: 'u_n = ar^{n-1}', id: 'g1'}, {math: 'S_n = \\frac{a(1 - r^n)}{1 - r}', id: 'g2'}]},
          {say: 'And when r is between minus one and one, the sum to infinity is a over one minus r.',
            do: [{math: 'S_\\infty = \\frac{a}{1 - r}', id: 'g3'}, {box: 'g3'}]}
        ]
      }
    ]
  }
};
