// Square and cube number patterns (0580/0607 Core C2.7.3b–c, also E2.7): spotting square, cube and triangular
// numbers inside a sequence, and finding and using the nth term of SIMPLE quadratic and cubic sequences
// (n² + c, n³ + c, kn², kn³, (n + a)², n(n + 1)/2) by comparing the terms with n² or n³. Linear nth terms are in
// `sequences`; the general an² + bn + c by the difference method is Extended (`nonlinear-sequences`). No inequalities.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r2 = v => Math.round(v * 1000) / 1000;
/** "+ 3" or "- 3", for joining a constant onto n² or n³ (c ≠ 0). */
const pm = c => (c < 0 ? `- ${tex.num(-c)}` : `+ ${tex.num(c)}`);
/** A list of terms as TeX: 2, 5, 10, 17, … */
const list = ts => `${ts.map(tex.num).join(', ')}, \\ldots`;
/** Ordinal suffix: 1 → st, 12 → th, 22 → nd. */
const suf = k => (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({1: 'st', 2: 'nd', 3: 'rd'}[k % 10] || 'th'));
/** "$12$th" style ordinal, as rich text. */
const ordT = k => `$${k}$${suf(k)}`;
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh'];

// Simple rules: {t: 'sq', c} n² + c · {t: 'cu', c} n³ + c · {t: 'ksq', k} kn² · {t: 'kcu', k} kn³ · {t: 'sh', a} (n + a)²
const val = (R, n) => {
  switch (R.t) {
    case 'sq': return n * n + R.c;
    case 'cu': return n ** 3 + R.c;
    case 'ksq': return R.k * n * n;
    case 'kcu': return R.k * n ** 3;
    default: return (n + R.a) ** 2;
  }
};
const ruleTex = R => {
  switch (R.t) {
    case 'sq': return `n^2 ${pm(R.c)}`;
    case 'cu': return `n^3 ${pm(R.c)}`;
    case 'ksq': return `${R.k}n^2`;
    case 'kcu': return `${R.k}n^3`;
    default: return `(n + ${R.a})^2`;
  }
};
const rulePlain = R => {
  switch (R.t) {
    case 'sq': return `n^2${R.c < 0 ? '-' : '+'}${Math.abs(R.c)}`;
    case 'cu': return `n^3${R.c < 0 ? '-' : '+'}${Math.abs(R.c)}`;
    case 'ksq': return `${R.k}n^2`;
    case 'kcu': return `${R.k}n^3`;
    default: return `(n+${R.a})^2`;
  }
};
/** Substitution worked to the value, e.g. 7^2 + 3 = 49 + 3 = 52 or 3 × 4^2 = 3 × 16 = 48. */
const subTex = (R, n) => {
  const v = tex.num(val(R, n));
  switch (R.t) {
    case 'sq': return `${n}^2 ${pm(R.c)} = ${tex.num(n * n)} ${pm(R.c)} = ${v}`;
    case 'cu': return `${n}^3 ${pm(R.c)} = ${tex.num(n ** 3)} ${pm(R.c)} = ${v}`;
    case 'ksq': return `${R.k} \\times ${n}^2 = ${R.k} \\times ${tex.num(n * n)} = ${v}`;
    case 'kcu': return `${R.k} \\times ${n}^3 = ${R.k} \\times ${tex.num(n ** 3)} = ${v}`;
    default: return `(${n} + ${R.a})^2 = ${n + R.a}^2 = ${v}`;
  }
};
const isCube = R => R.t === 'cu' || R.t === 'kcu';
const POWS = {sq: [1, 4, 9, 16, 25], cu: [1, 8, 27, 64, 125]};
/** Solution lines: how comparing with n² or n³ gives the rule. */
const compareLines = R => {
  const ts = [1, 2, 3].map(n => tex.num(val(R, n)));
  const fam = isCube(R) ? 'cube' : 'square', p = isCube(R) ? POWS.cu : POWS.sq;
  if (R.t === 'sh') {
    return [`Every term is a square number: $${ts[0]} = ${1 + R.a}^2$, $${ts[1]} = ${2 + R.a}^2$, $${ts[2]} = ${3 + R.a}^2$, and so on.`,
      `The number being squared is always $${R.a}$ more than $n$.`,
      `So the $n$th term is $(n + ${R.a})^2$.`];
  }
  if (R.t === 'ksq' || R.t === 'kcu') {
    return [`Compare with the ${fam} numbers $${p.slice(0, 4).join(', ')}, \\ldots$`,
      `Each term is $${R.k}$ times its ${fam} number: $${R.k} \\times 1 = ${ts[0]}$, $${R.k} \\times ${p[1]} = ${ts[1]}$, and so on.`,
      `So the $n$th term is $${ruleTex(R)}$.`];
  }
  return [`Compare with the ${fam} numbers $${p.slice(0, 4).join(', ')}, \\ldots$`,
    `Each term is $${Math.abs(R.c)}$ ${R.c > 0 ? 'more' : 'less'} than its ${fam} number: $${ts[0]} = 1 ${pm(R.c)}$, $${ts[1]} = ${p[1]} ${pm(R.c)}$, and so on.`,
    `So the $n$th term is $${ruleTex(R)}$.`];
};
/** What to do first when substituting into each kind of rule. */
const howTo = R => ({
  sq: `Square first, then ${R.c > 0 ? 'add' : 'subtract'} $${Math.abs(R.c)}$.`,
  cu: `Cube first, then ${R.c > 0 ? 'add' : 'subtract'} $${Math.abs(R.c)}$.`,
  ksq: `Square first, then multiply by $${R.k}$.`,
  kcu: `Cube first, then multiply by $${R.k}$.`,
  sh: 'Work out the bracket first, then square the result.'
})[R.t];

// ---- Tile figures ----------------------------------------------------------------------------------
/** A c × r block of square tiles at (x, y), tile side s: one filled rect plus the inner grid lines as zigzag polylines. */
const block = (x, y, c, r, color, s = 1) => {
  const out = [{rect: [[r2(x), r2(y)], r2(c * s), r2(r * s)], color, fill: true}];
  if (c > 1) {
    const pts = [];
    for (let i = 1; i < c; i++) {
      const [ya, yb] = i % 2 ? [y, y + r * s] : [y + r * s, y];
      pts.push([r2(x + i * s), r2(ya)], [r2(x + i * s), r2(yb)]);
    }
    out.push({poly: pts, open: true, color});
  }
  if (r > 1) {
    const pts = [];
    for (let j = 1; j < r; j++) {
      const [xa, xb] = j % 2 ? [x, x + c * s] : [x + c * s, x];
      pts.push([r2(xa), r2(y + j * s)], [r2(xb), r2(y + j * s)]);
    }
    out.push({poly: pts, open: true, color});
  }
  return out;
};
/** Pattern n: an n × n square of blue tiles above a row of c extra tiles, with a caption underneath. */
const tilePattern = (n, c, x, extra, text) => {
  const w = Math.max(n, c);
  return [...block(x + (w - n) / 2, 1.2, n, n, 'blue'), ...block(x + (w - c) / 2, 0, c, 1, extra),
    {label: [r2(x + w / 2), -0.25], text, anchor: 's'}];
};
/** Practice-card figure: Patterns 1…count of the sequence n² + c. */
const tilePatterns = (c, count = 3) => {
  const items = [];
  let x = 0;
  for (let n = 1; n <= count; n++) {
    items.push(...tilePattern(n, c, x, 'yellow', `Pattern $${n}$`));
    x += Math.max(n, c) + 1.3;
  }
  const W = x - 1.3, H = 1.2 + count;
  return {view: [-0.5, r2(W + 0.5), -1.2, r2(H + 0.5)], equal: true, aspect: r2(Math.max(1.2, (W + 1) / (H + 1.7))), items};
};

// Video: the hook patterns (n² + 2), the four squares 2²…5², and the triangular staircase.
const HX = [0, 3.6, 7.2, 11.8], HW = [2, 2, 3, 4];
const hook = n => tilePattern(n, 2, HX[n - 1], 'pink', `$${n * n + 2}$`);
const SQS = [{x: 0.6, y: 4.2, n: 2}, {x: 3.9, y: 4.2, n: 3}, {x: 0, y: 0, n: 4}, {x: 3.4, y: 0, n: 5}];
const square = q => [...block(q.x, q.y, q.n, q.n, 'blue', 0.6),
  {label: [r2(q.x + q.n * 0.3), r2(q.y - 0.1)], text: `$${q.n * q.n}$`, anchor: 's'}];
const side = q => ({label: [r2(q.x - 0.1), r2(q.y + q.n * 0.3)], text: `$${q.n}$`, anchor: 'w', color: 'pink'});
const stairBlue = [0, 1, 2, 3].flatMap(i => block(i, 0, 1, i + 1, 'blue'));
const stairPink = [0, 1, 2, 3].flatMap(i => block(i, i + 1, 1, 4 - i, 'pink'));

// Board tables for the video.
const PH = ['1', '4', '9', '16', '25'].map(s => `\\phantom{${s}}`).join(' & ');
const PH3 = ['1', '8', '27', '64', '125'].map(s => `\\phantom{${s}}`).join(' & ');
const SQ_ROW = [1, 4, 9, 16, 25].map(s => `\\cblue{${s}}`).join(' & ');
const CU_ROW = [1, 8, 27, 64, 125].map(s => `\\cpink{${s}}`).join(' & ');
const FAM = (sq, cu) => `\\begin{array}{r|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline n^2 & ${sq} \\\\ n^3 & ${cu} \\end{array}`;
const CMP = diff => `\\begin{array}{r|ccccc} \\text{term} & 2 & 5 & 10 & 17 & 26 \\\\ n^2 & ${SQ_ROW} \\\\ \\hline \\text{difference} & ${diff} \\end{array}`;

// Contexts for g-triangular.
const STACKS = [
  {things: 'tins', text: k => `Tins are stacked against a wall: $1$ tin in the top row, $2$ in the row below, $3$ in the next row, and so on. The stack has $${k}$ rows. How many tins are in the stack?`},
  {things: 'balls', text: k => `Balls are set out in a triangle: $1$ ball in the front row, $2$ in the next row, $3$ in the next, and so on. A giant triangle has $${k}$ rows. How many balls does it use?`},
  {things: 'pots', text: k => `A display of plant pots has $1$ pot in the top row, $2$ pots in the next row, $3$ in the next, and so on, down to $${k}$ pots in the bottom row. How many pots are in the display?`},
  {things: 'cups', text: k => `Paper cups are stacked in a pyramid: $1$ cup on top, $2$ cups in the row below, $3$ in the next, and so on. The pyramid has $${k}$ rows. How many cups does it use?`}
];

export default {
  id: 'power-patterns',
  title: 'Square and cube number patterns',
  unit: 'algebra',
  tier: 'core',
  requires: ['sequences', 'powers'],
  syllabus: {'0580': ['C2.7', 'E2.7'], '0607': ['C2.7', 'E2.7']},
  summary: 'Spot square, cube and triangular numbers inside a sequence, and find and use the nth term of simple quadratic and cubic sequences.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Square and cube numbers appear whenever something grows in two or three directions at once: tiles in a square patio, boxes in a cube-shaped stack, cans in a triangular display. Spotting them lets you jump straight to the $50$th pattern without drawing the $49$ before it.',
    sections: [
      {
        title: 'Square, cube and triangular numbers',
        body: [
          'The **square numbers** $1, 4, 9, 16, 25, \\ldots$ are $1^2, 2^2, 3^2, \\ldots$: the number of tiles in squares of side $1, 2, 3, \\ldots$ The $n$th square number is $n^2 = n \\times n$.',
          'The **cube numbers** $1, 8, 27, 64, 125, \\ldots$ are $1^3, 2^3, 3^3, \\ldots$: the number of small cubes in a bigger cube. The $n$th cube number is $n^3 = n \\times n \\times n$. They grow much faster than the squares.',
          'A quick test for squares: the gaps between square numbers are the odd numbers $3, 5, 7, 9, \\ldots$ So if the gaps in a sequence go up by $2$ each time, compare its terms with $n^2$. If the terms shoot up very fast, try $n^3$.'
        ],
        formula: 'n^2 = n \\times n \\qquad n^3 = n \\times n \\times n',
        tip: '$n^2$ is **not** $2n$. When $n = 5$, $n^2 = 25$ but $2n = 10$.'
      },
      {
        title: 'Comparing with $n^2$ or $n^3$',
        body: [
          'To find the $n$th term of a **simple quadratic** or **simple cubic** sequence, write the square numbers (or the cube numbers) under the terms and compare them.',
          'If every term is the same amount **more or less** than its square number, add or subtract that amount. $2, 5, 10, 17, \\ldots$ is $1$ more than $1, 4, 9, 16, \\ldots$, so its $n$th term is $n^2 + 1$.',
          'If every term is the same number of **times** its square number, multiply. $2, 8, 18, 32, \\ldots$ is double $1, 4, 9, 16, \\ldots$, so its $n$th term is $2n^2$. Square first, then multiply: the $10$th term is $2 \\times 100 = 200$.',
          'If the terms are square numbers that start further along, the number being squared is shifted. $4, 9, 16, 25, \\ldots$ is $2^2, 3^2, 4^2, 5^2, \\ldots$, so its $n$th term is $(n + 1)^2$.'
        ],
        tip: 'Test your rule on **every** term you are given. $n^2 + 3$ fits the first term of $4, 9, 16, 25$, but it gives $7$ for the second term, not $9$.'
      },
      {
        title: 'Triangular numbers',
        body: [
          'The **triangular numbers** $1, 3, 6, 10, 15, \\ldots$ count tiles in a staircase: $1$, then $1 + 2$, then $1 + 2 + 3$, and so on. The gaps go up by $1$ each time.',
          'Two copies of a staircase, one turned upside down, fit together into a rectangle $n$ wide and $n + 1$ tall. The rectangle has $n(n + 1)$ tiles, so one staircase has half of that.'
        ],
        formula: 'n\\text{th triangular number} = \\dfrac{n(n + 1)}{2}',
        tip: 'Check with $n = 4$: $\\dfrac{4 \\times 5}{2} = 10$, and $1 + 2 + 3 + 4 = 10$ too.'
      },
      {
        title: 'Using the $n$th term',
        body: [
          'To find a term, substitute. The $20$th term of $n^2 - 6$ is $20^2 - 6 = 400 - 6 = 394$. Work out the power before you add, subtract or multiply.',
          'To find **which term** is equal to a number, form an equation and undo it in reverse order: $n^2 - 6 = 219$ gives $n^2 = 225$, so $n = 15$. It is the $15$th term.',
          'If the square root (or cube root) is not a whole number, the number is **not** a term of the sequence: there is no $7.5$th term.'
        ],
        tip: 'To find the first term bigger than a number, try values of $n$ close to the answer, and check the one just before it as well.'
      }
    ],
    keyFacts: [
      {label: 'Square numbers', tex: 'n^2:\\ 1,\\ 4,\\ 9,\\ 16,\\ 25,\\ 36,\\ \\ldots'},
      {label: 'Cube numbers', tex: 'n^3:\\ 1,\\ 8,\\ 27,\\ 64,\\ 125,\\ \\ldots'},
      {label: 'Triangular numbers', tex: '\\dfrac{n(n + 1)}{2}:\\ 1,\\ 3,\\ 6,\\ 10,\\ 15,\\ \\ldots'},
      {label: 'Each term 1 more than a square number', tex: '2,\\ 5,\\ 10,\\ 17,\\ \\ldots \\quad\\Rightarrow\\quad n^2 + 1'},
      {label: 'Each term double a square number', tex: '2,\\ 8,\\ 18,\\ 32,\\ \\ldots \\quad\\Rightarrow\\quad 2n^2'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Compare with the square numbers',
      level: 1,
      question: 'Find an expression for the $n$th term of the sequence $6, 9, 14, 21, 30, \\ldots$ Use it to find the $10$th term.',
      steps: [
        {text: 'Look at the gaps first. They are $3, 5, 7, 9$: not equal, so the sequence is not linear. Gaps that are odd numbers are the sign of square numbers.', tex: '6 \\xrightarrow{+3} 9 \\xrightarrow{+5} 14 \\xrightarrow{+7} 21 \\xrightarrow{+9} 30'},
        {text: 'Write the square numbers under the terms and subtract. Every term is exactly $5$ more than its square number.', tex: '\\begin{array}{r|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline \\text{term} & 6 & 9 & 14 & 21 & 30 \\\\ n^2 & 1 & 4 & 9 & 16 & 25 \\\\ \\hline \\text{difference} & 5 & 5 & 5 & 5 & 5 \\end{array}'},
        {text: 'The difference is the same every time, so add it to $n^2$.', tex: 'n\\text{th term} = n^2 + 5'},
        {text: 'Substitute $n = 10$. Square first, then add.', tex: '10^2 + 5 = 100 + 5 = 105'}
      ],
      answer: 'The $n$th term is $n^2 + 5$, and the $10$th term is $105$.'
    },
    {
      title: 'A multiple of the square numbers',
      level: 2,
      question: 'Find an expression for the $n$th term of the sequence $3, 12, 27, 48, 75, \\ldots$',
      steps: [
        {text: 'Compare with the square numbers $1, 4, 9, 16, 25$. Subtracting gives $2, 8, 18, 32, 50$: not the same each time, so the rule is not $n^2 + c$.', tex: '\\text{term} - n^2:\\ 2,\\ 8,\\ 18,\\ 32,\\ 50'},
        {text: 'Try dividing instead. Each term is exactly $3$ times its square number.', tex: '3 = 3 \\times 1,\\quad 12 = 3 \\times 4,\\quad 27 = 3 \\times 9,\\quad 48 = 3 \\times 16'},
        {text: 'So multiply $n^2$ by $3$. The power acts on $n$ only, so this is $3n^2$, not $(3n)^2$.', tex: 'n\\text{th term} = 3n^2'},
        {text: 'Check with the $5$th term: square first, then multiply.', tex: '3 \\times 5^2 = 3 \\times 25 = 75 \\quad \\checkmark'}
      ],
      answer: '$3n^2$'
    },
    {
      title: 'Exam-style: a cubic sequence',
      level: 3,
      question: 'The first four terms of a sequence are $0, 7, 26, 63$. (a) Find an expression for the $n$th term. (b) Which term of the sequence is equal to $999$? (c) Show that $500$ is not a term of the sequence.',
      steps: [
        {text: '(a) The terms grow very quickly, so compare them with the cube numbers $1, 8, 27, 64$. Each term is $1$ less than its cube number.', tex: 'n\\text{th term} = n^3 - 1'},
        {text: '(b) Set the $n$th term equal to $999$ and undo the steps in reverse order: add $1$, then take the cube root.', tex: 'n^3 - 1 = 999 \\quad\\Rightarrow\\quad n^3 = 1000 \\quad\\Rightarrow\\quad n = 10'},
        {text: 'So $999$ is the $10$th term. Check: $10^3 - 1 = 1000 - 1 = 999$.'},
        {text: '(c) If $500$ were a term, $n^3$ would be $501$. But $501$ lies between two cube numbers, so no whole number $n$ works.', tex: '7^3 = 343 < 501 < 512 = 8^3'}
      ],
      answer: '(a) $n^3 - 1$ (b) the $10$th term (c) $n^3 = 501$ has no whole-number solution, so $500$ is not a term.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading $n^2$ as $2n$: "the $5$th term of $n^2 + 1$ is $2 \\times 5 + 1 = 11$".',
      right: '$n^2$ means $n \\times n$, so the $5$th term is $5^2 + 1 = 25 + 1 = 26$.',
      why: 'Squaring multiplies a number by itself; doubling multiplies it by $2$. They only agree when $n = 2$. Check with the sequence itself: $n^2 + 1$ starts $2, 5, 10, 17, 26$.'
    },
    {
      wrong: 'A rule that fits the first term only: "$4, 9, 16, 25, \\ldots$ has $n$th term $n^2 + 3$, because $4 = 1 + 3$".',
      right: 'The terms are $2^2, 3^2, 4^2, 5^2$: the number squared is $1$ more than $n$, so the $n$th term is $(n + 1)^2$.',
      why: 'A rule must fit **every** term. Test the second term: $2^2 + 3 = 7$, not $9$.'
    },
    {
      wrong: 'Using the linear method on a sequence with unequal gaps: "$2, 5, 10, 17, \\ldots$ goes up by $3$ first, so the $n$th term is $3n - 1$".',
      right: 'The gaps are $3, 5, 7$, not constant, so compare with the square numbers: each term is $1$ more, so the $n$th term is $n^2 + 1$.',
      why: '$3n - 1$ gives $2, 5, 8, \\ldots$, which goes wrong at the third term. The "times table" method only works when the gap is the same every time.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The $n$th term of a sequence is $n^2 + 4$. Find the $6$th term.',
      answer: {type: 'number', value: 40},
      hint: 'Replace $n$ with $6$. Remember that $n^2$ means $n \\times n$.',
      solution: ['Substitute $n = 6$: square first, then add $4$.', '$6^2 + 4 = 36 + 4 = 40$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write down the first three terms of the sequence with $n$th term $n^3 - 1$.',
      answer: {type: 'set', values: [0, 7, 26]},
      hint: 'Substitute $n = 1$, then $n = 2$, then $n = 3$. Cube first, then subtract $1$.',
      solution: ['$1^3 - 1 = 1 - 1 = 0$', '$2^3 - 1 = 8 - 1 = 7$', '$3^3 - 1 = 27 - 1 = 26$', 'The first three terms are $0, 7, 26$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which expression gives the $n$th term of the sequence $2, 5, 10, 17, \\ldots$?',
      answer: {type: 'mcq', choices: ['$n^2 + 1$', '$3n - 1$', '$n^2 - 1$', '$n^3 + 1$'], correct: 0,
        why: {1: '$3n - 1$ gives $2, 5, 8, \\ldots$: it only fits the first two terms. The gaps $3, 5, 7$ are not equal, so the sequence is not linear.',
          2: 'Each term is $1$ **more** than a square number, so add $1$. $n^2 - 1$ gives $0, 3, 8, \\ldots$',
          3: '$n^3 + 1$ gives $2, 9, 28, \\ldots$: it only fits the first term. Compare with the square numbers, not the cubes.'}},
      hint: 'Write the square numbers $1, 4, 9, 16$ under the terms.',
      solution: ['Square numbers: $1, 4, 9, 16$. Each term is $1$ more.', 'So the $n$th term is $n^2 + 1$. Check: $4^2 + 1 = 17$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The $n$th term of a sequence is $2n^2$. Find the $10$th term.',
      answer: {type: 'number', value: 200},
      hint: '$2n^2$ means $2 \\times n^2$: square $10$ first, then multiply by $2$.',
      solution: ['$2 \\times 10^2 = 2 \\times 100 = 200$', 'Not $(2 \\times 10)^2 = 400$: only the $n$ is squared.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the next two terms of the sequence $2, 9, 28, 65, \\ldots$',
      answer: {type: 'set', values: [126, 217]},
      hint: 'The terms grow fast. Compare them with the cube numbers $1, 8, 27, 64$.',
      solution: ['Each term is $1$ more than a cube number: $1 + 1$, $8 + 1$, $27 + 1$, $64 + 1$.', 'Next: $5^3 + 1 = 125 + 1 = 126$ and $6^3 + 1 = 216 + 1 = 217$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find an expression for the $n$th term of the sequence $0, 3, 8, 15, 24, \\ldots$',
      answer: {type: 'expr', value: 'n^2-1', vars: ['n']},
      hint: 'The gaps are $3, 5, 7, 9$: odd numbers. Compare the terms with the square numbers.',
      solution: ['Square numbers: $1, 4, 9, 16, 25$.', 'Each term is $1$ less than its square number.', 'So the $n$th term is $n^2 - 1$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the $n$th term of the sequence $3, 10, 29, 66, 127, \\ldots$',
      answer: {type: 'expr', value: 'n^3+2', vars: ['n']},
      hint: 'The terms grow very quickly. Compare them with the cube numbers.',
      solution: ['Cube numbers: $1, 8, 27, 64, 125$.', 'Each term is $2$ more than its cube number.', 'So the $n$th term is $n^3 + 2$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find an expression for the $n$th term of the sequence $4, 9, 16, 25, 36, \\ldots$',
      answer: {type: 'expr', value: '(n+1)^2', vars: ['n']},
      hint: 'Every term is a square number, but the first term is not $1^2$. Which number is squared to give the $1$st term?',
      solution: ['$4 = 2^2$, $9 = 3^2$, $16 = 4^2$, and so on.', 'The number being squared is always $1$ more than $n$.', 'So the $n$th term is $(n + 1)^2$. (Not $n^2 + 3$: that gives $2^2 + 3 = 7$ for the second term.)']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the $n$th term of the sequence $2, 8, 18, 32, 50, \\ldots$',
      answer: {type: 'expr', value: '2n^2', vars: ['n']},
      hint: 'Compare each term with the square numbers. Is it a fixed amount more, or a fixed number of times bigger?',
      solution: ['Square numbers: $1, 4, 9, 16, 25$.', 'Each term is double its square number: $2 \\times 1, 2 \\times 4, 2 \\times 9, \\ldots$', 'So the $n$th term is $2n^2$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which expression gives the $n$th term of the sequence $5, 12, 31, 68, \\ldots$?',
      answer: {type: 'mcq', choices: ['$n^3 + 4$', '$n^2 + 4$', '$7n - 2$', '$(n + 4)^3$'], correct: 0,
        why: {1: '$n^2 + 4$ gives $5, 8, 13, \\ldots$: it only fits the first term. Test every term.',
          2: '$7n - 2$ gives $5, 12, 19, \\ldots$: it only fits the first two terms. The gaps $7, 19, 37$ are not equal, so the sequence is not linear.',
          3: '$(n + 4)^3$ adds $4$ before cubing, so its first term is $5^3 = 125$. Cube first, then add $4$: $n^3 + 4$.'}},
      hint: 'Test each expression on all four terms, not just the first.',
      solution: ['Cube numbers: $1, 8, 27, 64$. Each term is $4$ more.', 'So the $n$th term is $n^3 + 4$. Check: $3^3 + 4 = 31$ and $4^3 + 4 = 68$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The $n$th triangular number is $\\dfrac{n(n + 1)}{2}$. Find the $12$th triangular number.',
      answer: {type: 'number', value: 78},
      hint: 'Substitute $n = 12$: multiply $12$ by the next whole number, then halve.',
      solution: ['$\\dfrac{12 \\times 13}{2} = \\dfrac{156}{2} = 78$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The $n$th term of a sequence is $n^2 - 6$. Which term of the sequence is equal to $219$?',
      answer: {type: 'number', value: 15},
      hint: 'Form an equation: $n^2 - 6 = 219$. Undo the subtraction first, then the square.',
      solution: ['$n^2 - 6 = 219$', '$n^2 = 219 + 6 = 225$', '$n = \\sqrt{225} = 15$', 'So $219$ is the $15$th term.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The diagram shows the first three patterns in a sequence made from square tiles. Pattern $1$ uses $5$ tiles, Pattern $2$ uses $8$ tiles and Pattern $3$ uses $13$ tiles. Lucy has $500$ tiles. What is the number of the largest pattern in this sequence that she can make?',
      figure: tilePatterns(4, 3),
      answer: {type: 'number', value: 22},
      hint: 'First find an expression for the number of tiles in Pattern $n$: compare $5, 8, 13$ with the square numbers.',
      solution: ['Each pattern is a square of $n$ by $n$ tiles plus $4$ more, so Pattern $n$ uses $n^2 + 4$ tiles.', 'With $500$ tiles, the square can use at most $500 - 4 = 496$ tiles.', '$22^2 = 484$ fits, but $23^2 = 529$ is too many.', 'The largest is Pattern $22$ (it uses $484 + 4 = 488$ tiles).']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The $n$th term of a sequence is $n^3 + 3$. Find the first term of the sequence that is greater than $200$.',
      answer: {type: 'number', value: 219},
      hint: 'Try values of $n$. Which cube numbers are close to $200$?',
      solution: ['$n = 5$: $5^3 + 3 = 125 + 3 = 128$, which is less than $200$.', '$n = 6$: $6^3 + 3 = 216 + 3 = 219$, which is greater than $200$.', 'So the first term greater than $200$ is $219$ (the $6$th term).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Find the $20$th term of the sequence $3, 12, 27, 48, 75, \\ldots$',
      answer: {type: 'number', value: 1200},
      hint: 'Find the $n$th term first: how does each term compare with the square numbers?',
      solution: ['Each term is $3$ times a square number: $3 \\times 1, 3 \\times 4, 3 \\times 9, \\ldots$', 'So the $n$th term is $3n^2$.', '$20$th term $= 3 \\times 20^2 = 3 \\times 400 = 1200$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Cans are stacked in rows. The top row has $1$ can, the next row has $2$ cans, the next has $3$, and so on. A stack with $n$ rows holds $\\dfrac{n(n + 1)}{2}$ cans. A stack uses $91$ cans. How many rows does it have?',
      answer: {type: 'number', value: 13},
      hint: 'Form an equation and double both sides: $n(n + 1) = 182$. Which two consecutive whole numbers multiply to make $182$?',
      solution: ['$\\dfrac{n(n + 1)}{2} = 91$, so $n(n + 1) = 182$.', 'Try numbers near $\\sqrt{182} \\approx 13.5$: $13 \\times 14 = 182$.', 'So $n = 13$: the stack has $13$ rows.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Substitute into n² + c, n³ + c, kn² or (n + a)²: one term, or the first three
      id: 'g-use-nth', level: 1,
      make(r) {
        const t = r.pick(['sq', 'sq', 'cu', 'ksq', 'sh']);
        const R = t === 'sq' ? {t, c: r.nonzero(-9, 12)} : t === 'cu' ? {t, c: r.nonzero(-6, 9)} : t === 'ksq' ? {t, k: r.int(2, 5)} : {t, a: r.int(1, 4)};
        const T = ruleTex(R);
        if (r.chance(0.3)) {
          return {
            level: 1, calc: false,
            prompt: r.pick([`Write down the first three terms of the sequence with $n$th term $${T}$.`,
              `The $n$th term of a sequence is $${T}$. Find the first three terms.`]),
            answer: {type: 'set', values: [1, 2, 3].map(n => val(R, n))},
            hint: `Substitute $n = 1$, then $n = 2$, then $n = 3$. ${howTo(R)}`,
            solution: [1, 2, 3].map(n => `$n = ${n}$: $\\ ${subTex(R, n)}$`)
          };
        }
        const k = t === 'cu' ? r.int(4, 10) : r.int(6, 15);
        return {
          level: 1, calc: false,
          prompt: r.pick([`The $n$th term of a sequence is $${T}$. Find the ${ordT(k)} term.`,
            `A sequence has $n$th term $${T}$. Work out the ${ordT(k)} term.`,
            `Find the ${ordT(k)} term of the sequence whose $n$th term is $${T}$.`]),
          answer: {type: 'number', value: val(R, k)},
          hint: `Replace $n$ with $${k}$. ${howTo(R)}`,
          solution: [`Substitute $n = ${k}$. ${howTo(R)}`, `$${subTex(R, k)}$`]
        };
      }
    },
    {
      // Continue a sequence of the form n² + c, n³ + c or kn²: the next term, or the next two
      id: 'g-next', level: 1,
      make(r) {
        const t = r.pick(['sq', 'sq', 'cu', 'ksq']);
        const R = t === 'sq' ? {t, c: r.nonzero(-9, 15)} : t === 'cu' ? {t, c: r.nonzero(-9, 12)} : {t, k: r.int(2, 7)};
        const shown = t === 'cu' ? 4 : 5;
        const ts = Array.from({length: shown}, (_, i) => val(R, i + 1));
        const two = r.chance(0.4), m = shown + 1;
        const lines = compareLines(R);
        const sol = [lines[0], lines[1], `The ${ORD[m]} term is $${subTex(R, m)}$.`];
        if (two) sol.push(`The ${ORD[m + 1]} term is $${subTex(R, m + 1)}$.`);
        if (t === 'sq') sol.push(`Check with the gaps: they are $3, 5, 7, 9$, so the next gap is $11$, and $${tex.num(ts[4])} + 11 = ${tex.num(val(R, 6))}$.`);
        return {
          level: 1, calc: false,
          prompt: two ? r.pick([`Write down the next two terms of the sequence $${list(ts)}$`, `Find the next two terms in the sequence $${list(ts)}$`])
            : r.pick([`Find the next term in the sequence $${list(ts)}$`, `Write down the next term of the sequence $${list(ts)}$`, `What is the next term of the sequence $${list(ts)}$?`]),
          answer: two ? {type: 'set', values: [val(R, m), val(R, m + 1)]} : {type: 'number', value: val(R, m)},
          hint: isCube(R) ? 'The terms grow fast. Compare them with the cube numbers $1, 8, 27, 64$.' : 'Compare the terms with the square numbers $1, 4, 9, 16, 25$.',
          solution: sol
        };
      }
    },
    {
      // Find the nth term of a simple quadratic or cubic sequence by comparing with n² or n³
      id: 'g-find-nth', level: 2,
      make(r) {
        const t = r.pick(['sq', 'sq', 'cu', 'cu', 'ksq', 'kcu', 'sh']);
        const R = t === 'sq' ? {t, c: r.nonzero(-9, 15)} : t === 'cu' ? {t, c: r.nonzero(-9, 12)}
          : t === 'ksq' ? {t, k: r.int(2, 8)} : t === 'kcu' ? {t, k: r.int(2, 5)} : {t, a: r.int(1, 4)};
        const count = isCube(R) ? 4 : 5;
        const ts = Array.from({length: count}, (_, i) => val(R, i + 1));
        const hint = t === 'sh' ? 'Every term is a square number. Which number is squared to give the first term, and how does it compare with $n = 1$?'
          : isCube(R) ? 'The terms grow very fast. Write the cube numbers $1, 8, 27, 64$ underneath: is each term a fixed amount more or less, or a fixed number of times bigger?'
            : 'The gaps are not equal, so the sequence is not linear. Write the square numbers $1, 4, 9, 16, 25$ underneath: is each term a fixed amount more or less, or a fixed number of times bigger?';
        return {
          level: 2, calc: false,
          prompt: r.pick([`Find an expression for the $n$th term of the sequence $${list(ts)}$`,
            `Find the $n$th term of the sequence $${list(ts)}$`,
            `The first ${count === 4 ? 'four' : 'five'} terms of a sequence are $${ts.map(tex.num).join(', ')}$. Write down an expression, in terms of $n$, for the $n$th term.`]),
          answer: {type: 'expr', value: rulePlain(R), vars: ['n']},
          hint,
          solution: [...compareLines(R), `Check the ${ORD[count]} term: $${subTex(R, count)}$, which matches.`]
        };
      }
    },
    {
      // Triangular numbers with n(n + 1)/2: a stated term, a sum 1 + 2 + … + k, or a stacking context
      id: 'g-triangular', level: 2,
      make(r) {
        const kind = r.pick(['formula', 'sum', 'context', 'context']);
        const k = kind === 'sum' ? r.pick([10, 12, 15, 20, 25, 30, 40, 50, 60, 100]) : kind === 'formula' ? r.int(8, 60) : r.int(6, 40);
        const T = k * (k + 1) / 2;
        const work = `$\\dfrac{${k} \\times ${k + 1}}{2} = \\dfrac{${tex.num(k * (k + 1))}}{2} = ${tex.num(T)}$`;
        if (kind === 'context') {
          const ctx = r.pick(STACKS);
          return {
            level: 2, calc: k > 20,
            prompt: ctx.text(k),
            answer: {type: 'number', value: T},
            hint: `The total is $1 + 2 + 3 + \\ldots + ${k}$, the ${ordT(k)} triangular number. Use $\\dfrac{n(n + 1)}{2}$.`,
            solution: [`The total is $1 + 2 + 3 + \\ldots + ${k}$, the ${ordT(k)} triangular number.`, work, `There are $${tex.num(T)}$ ${ctx.things}.`]
          };
        }
        if (kind === 'sum') {
          return {
            level: 2, calc: false,
            prompt: `The $n$th triangular number is $\\dfrac{n(n + 1)}{2}$. Use it to work out $1 + 2 + 3 + \\ldots + ${k}$.`,
            answer: {type: 'number', value: T},
            hint: `Adding $1 + 2 + 3 + \\ldots$ up to $${k}$ gives the ${ordT(k)} triangular number.`,
            solution: [`$1 + 2 + 3 + \\ldots + ${k}$ is the ${ordT(k)} triangular number, so use $n = ${k}$.`, work]
          };
        }
        return {
          level: 2, calc: k > 20,
          prompt: r.pick([`The $n$th triangular number is $\\dfrac{n(n + 1)}{2}$. Find the ${ordT(k)} triangular number.`,
            `The triangular numbers begin $1, 3, 6, 10, 15, \\ldots$ and the $n$th triangular number is $\\dfrac{n(n + 1)}{2}$. Work out the ${ordT(k)} triangular number.`]),
          answer: {type: 'number', value: T},
          hint: `Substitute $n = ${k}$: multiply $${k}$ by the next whole number, then halve.`,
          solution: [work]
        };
      }
    },
    {
      // Which term equals X, from the nth term or from the terms; or the first term greater than X
      id: 'g-which-term', level: 3,
      make(r) {
        const t = r.pick(['sq', 'sq', 'cu', 'ksq']);
        const R = t === 'sq' ? {t, c: r.nonzero(-9, 15)} : t === 'cu' ? {t, c: r.nonzero(-8, 9)} : {t, k: r.int(2, 5)};
        const k = t === 'sq' ? r.int(11, 30) : t === 'cu' ? r.int(5, 12) : r.int(6, 20);
        const calc = t === 'cu' ? k > 10 : k > 15;
        const T = ruleTex(R), X = val(R, k);
        const mode = r.pick(['given', 'given', 'terms', 'first']);
        if (mode === 'first') {
          const lo = val(R, k - 1), hi = X;
          let Y = Math.round((lo + hi) / 20) * 10;
          if (Y < lo || Y >= hi) Y = lo + Math.floor((hi - lo) / 2);
          return {
            level: 3, calc,
            prompt: `The $n$th term of a sequence is $${T}$. Find the first term of the sequence that is greater than $${tex.num(Y)}$.`,
            answer: {type: 'number', value: X},
            hint: t === 'ksq' ? `Divide $${tex.num(Y)}$ by $${R.k}$, then think about which square numbers are close to the result.`
              : `Try values of $n$. Which ${t === 'cu' ? 'cube' : 'square'} numbers are close to $${tex.num(Y)}$?`,
            solution: [`$n = ${k - 1}$: $\\ ${subTex(R, k - 1)}$, which is not greater than $${tex.num(Y)}$.`,
              `$n = ${k}$: $\\ ${subTex(R, k)}$, which is greater than $${tex.num(Y)}$.`,
              `So the first term greater than $${tex.num(Y)}$ is $${tex.num(X)}$ (the ${ordT(k)} term).`]
          };
        }
        const undo = t === 'sq' ? [`$${T} = ${tex.num(X)}$`, `$n^2 = ${tex.num(X)} ${R.c > 0 ? '-' : '+'} ${Math.abs(R.c)} = ${tex.num(k * k)}$`, `$n = \\sqrt{${tex.num(k * k)}} = ${k}$`]
          : t === 'cu' ? [`$${T} = ${tex.num(X)}$`, `$n^3 = ${tex.num(X)} ${R.c > 0 ? '-' : '+'} ${Math.abs(R.c)} = ${tex.num(k ** 3)}$`, `$n = \\sqrt[3]{${tex.num(k ** 3)}} = ${k}$`]
            : [`$${T} = ${tex.num(X)}$`, `$n^2 = ${tex.num(X)} \\div ${R.k} = ${tex.num(k * k)}$`, `$n = \\sqrt{${tex.num(k * k)}} = ${k}$`];
        const tail = `So $${tex.num(X)}$ is the ${ordT(k)} term.`;
        if (mode === 'terms') {
          const count = t === 'cu' ? 4 : 5;
          const ts = Array.from({length: count}, (_, i) => val(R, i + 1));
          return {
            level: 3, calc,
            prompt: `The sequence $${list(ts)}$ continues in the same way. Which term of the sequence is equal to $${tex.num(X)}$?`,
            answer: {type: 'number', value: k},
            hint: `First find the $n$th term by comparing with the ${t === 'cu' ? 'cube' : 'square'} numbers. Then set it equal to $${tex.num(X)}$ and undo each step.`,
            solution: [compareLines(R)[1], compareLines(R)[2], ...undo, tail]
          };
        }
        return {
          level: 3, calc,
          prompt: r.pick([`The $n$th term of a sequence is $${T}$. Which term of the sequence is equal to $${tex.num(X)}$?`,
            `A sequence has $n$th term $${T}$. Find the value of $n$ for which the $n$th term is $${tex.num(X)}$.`]),
          answer: {type: 'number', value: k},
          hint: `Form an equation: set $${T}$ equal to $${tex.num(X)}$. Then undo each step in reverse order.`,
          solution: [...undo, tail]
        };
      }
    },
    {
      // Tile patterns n² + c (with the diagram): tiles in Pattern k, the largest pattern from N tiles, or which pattern uses N
      id: 'g-tiles', level: 3,
      make(r) {
        const c = r.int(2, 6);
        const [a, b, d] = [1, 2, 3].map(n => n * n + c);
        const what = r.pick([{w: 'tiles', made: 'square tiles'}, {w: 'paving slabs', made: 'square paving slabs'}]);
        const who = r.pick(['Lucy', 'Omar', 'Priya', 'Chen', 'Ana', 'Tomas']);
        const pre = `The diagram shows the first three patterns in a sequence made from ${what.made}. Pattern $1$ uses $${a}$ ${what.w}, Pattern $2$ uses $${b}$ and Pattern $3$ uses $${d}$.`;
        const rule = `Each pattern is a square of $n$ by $n$ ${what.w} plus $${c}$ more, so Pattern $n$ uses $n^2 + ${c}$ ${what.w}.`;
        const hint = `Compare $${a}, ${b}, ${d}$ with the square numbers $1, 4, 9$ to find an expression for Pattern $n$.`;
        const mode = r.pick(['count', 'largest', 'largest', 'exact']);
        const base = {level: 3, figure: tilePatterns(c, 3), hint};
        if (mode === 'count') {
          const k = r.int(10, 30);
          return {...base, calc: k > 15,
            prompt: `${pre} How many ${what.w} are needed for Pattern $${k}$?`,
            answer: {type: 'number', value: k * k + c},
            solution: [rule, `Pattern $${k}$: $${k}^2 + ${c} = ${k * k} + ${c} = ${k * k + c}$ ${what.w}.`]};
        }
        if (mode === 'largest') {
          const k = r.int(8, 25), N = k * k + c + r.int(1, 2 * k);
          return {...base, calc: k > 15,
            prompt: `${pre} ${who} has $${N}$ ${what.w}. What is the number of the largest pattern ${who} can make?`,
            answer: {type: 'number', value: k},
            solution: [rule, `The square part can use at most $${N} - ${c} = ${N - c}$ ${what.w}.`,
              `$${k}^2 = ${k * k}$ fits, but $${k + 1}^2 = ${(k + 1) ** 2}$ is too many.`,
              `The largest is Pattern $${k}$ (it uses $${k * k} + ${c} = ${k * k + c}$ ${what.w}).`]};
        }
        const k = r.int(8, 30), N = k * k + c;
        return {...base, calc: k > 15,
          prompt: `${pre} Which pattern uses exactly $${N}$ ${what.w}?`,
          answer: {type: 'number', value: k},
          solution: [rule, `$n^2 + ${c} = ${N}$, so $n^2 = ${N} - ${c} = ${k * k}$.`, `$n = \\sqrt{${k * k}} = ${k}$, so it is Pattern $${k}$.`]};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-0.6, 16.4, -1.1, 6.1], equal: true},
        beats: [
          {say: 'Four patterns made of tiles. They use three, six, eleven and eighteen tiles. How many would pattern fifty need?',
            do: [{title: 'Patterns that grow faster'}, {draw: [...hook(1), ...hook(2)]}, {draw: hook(3), at: 2.8}, {draw: hook(4), at: 4.4}]},
          {say: 'The gaps are three, five and seven. They are not equal, so this sequence is not linear.',
            do: [{math: '3 \\xrightarrow{+3} 6 \\xrightarrow{+5} 11 \\xrightarrow{+7} 18', id: 'strip'}]},
          {say: 'Look at the shapes instead. Each pattern is a blue square, plus two pink tiles.',
            do: [{draw: [1, 2, 3, 4].map(n => ({label: [r2(HX[n - 1] + HW[n - 1] / 2), r2(1.35 + n)], text: `$${n}^2 + 2$`, anchor: 'n'}))},
              {replace: 'strip', math: '\\text{tiles} = \\cblue{\\text{a square}} + \\cpink{2}'}]},
          {say: 'Pattern n has an n by n square, so it uses n squared plus two tiles. Pattern fifty needs two thousand five hundred and two.',
            do: [{replace: 'strip', math: '\\text{pattern } n\\text{: } n^2 + 2 \\qquad \\text{pattern } 50\\text{: } 50^2 + 2 = 2502'}, {box: 'strip'}]}
        ]
      },
      {
        chapter: 'Squares and cubes',
        layout: 'board',
        beats: [
          {say: 'Patterns like this are built on square numbers or cube numbers, so know both families by sight.',
            do: [{title: 'Two families to know'}, {math: FAM(PH, PH3), id: 'fam'}]},
          {say: 'Square numbers: one, four, nine, sixteen, twenty five. Each is a whole number times itself.',
            do: [{replace: 'fam', math: FAM(SQ_ROW, PH3)}]},
          {say: 'Cube numbers: one, eight, twenty seven, sixty four, one hundred and twenty five. Each is a number times itself, times itself again.',
            do: [{replace: 'fam', math: FAM(SQ_ROW, CU_ROW)}]},
          {say: 'A clue for squares: the gaps between them are the odd numbers, three, five, seven and nine.',
            do: [{math: '1 \\xrightarrow{+3} 4 \\xrightarrow{+5} 9 \\xrightarrow{+7} 16 \\xrightarrow{+9} 25', id: 'gaps', note: 'odd gaps: compare with $n^2$'}]},
          {say: 'Careful: n squared means n times n, not two times n. When n is five, n squared is twenty five, not ten.',
            do: [{math: 'n^2 = n \\times n', id: 'nn'}, {math: '5^2 = 25, \\text{ not } 10', id: 'not', note: '$n^2$ is not $2n$'}]}
        ]
      },
      {
        chapter: 'The method',
        layout: 'board',
        beats: [
          {say: 'Here\'s the method. Find the nth term of two, five, ten, seventeen, twenty six.',
            do: [{title: 'Compare with the squares'}, {math: '2,\\ 5,\\ 10,\\ 17,\\ 26,\\ \\ldots', id: 'q'}]},
          {say: 'The gaps are three, five, seven, nine: odd numbers. So compare with the square numbers.',
            do: [{replace: 'q', math: '2 \\xrightarrow{+3} 5 \\xrightarrow{+5} 10 \\xrightarrow{+7} 17 \\xrightarrow{+9} 26'}]},
          {say: 'Write the square numbers underneath: one, four, nine, sixteen, twenty five.',
            do: [{math: CMP(PH), id: 'cmp'}]},
          {say: 'Subtract. Every term is exactly one more than its square number, so the nth term is n squared plus one.',
            do: [{replace: 'cmp', math: CMP([1, 1, 1, 1, 1].map(() => '\\cpink{+1}').join(' & '))}, {math: 'n\\text{th term} = n^2 + 1', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check the fifth term: five squared plus one is twenty six. It matches.',
            do: [{math: '5^2 + 1 = 26 \\quad \\checkmark', id: 'chk', note: 'the fifth term'}]},
          {say: 'Your turn. Find the nth term of zero, three, eight, fifteen, twenty four.',
            do: [{clear: 'board'}, {math: '0,\\ 3,\\ 8,\\ 15,\\ 24,\\ \\ldots', id: 'tq'}, {try: 'Find the $n$th term of $0, 3, 8, 15, 24, \\ldots$', seconds: 8}]},
          {say: 'Each term is one less than a square number, so the nth term is n squared minus one.',
            do: [{answer: 'Each term is $1$ less than $1, 4, 9, 16, 25$: the $n$th term is $n^2 - 1$.'}]}
        ]
      },
      {
        chapter: 'Cubes and multiples',
        layout: 'board',
        beats: [
          {say: 'Now cubes. Find the nth term of three, ten, twenty nine, sixty six.',
            do: [{title: 'Cubes, and multiples'}, {math: '3,\\ 10,\\ 29,\\ 66,\\ \\ldots', id: 'q'}]},
          {say: 'Write the cube numbers underneath: one, eight, twenty seven, sixty four. Each term is two more.',
            do: [{math: '\\begin{array}{r|cccc} \\text{term} & 3 & 10 & 29 & 66 \\\\ n^3 & \\cpink{1} & \\cpink{8} & \\cpink{27} & \\cpink{64} \\\\ \\hline \\text{difference} & +2 & +2 & +2 & +2 \\end{array}', id: 'tab'}]},
          {say: 'So the nth term is n cubed plus two. The next term is five cubed plus two: one hundred and twenty seven.',
            do: [{math: 'n\\text{th term} = n^3 + 2', id: 'ans'}, {box: 'ans'}, {math: '5^3 + 2 = 125 + 2 = 127', id: 'nx', note: 'the next term'}]},
          {say: 'Sometimes you multiply instead. Two, eight, eighteen, thirty two are double the square numbers.',
            do: [{clear: 'board'}, {math: '2,\\ 8,\\ 18,\\ 32,\\ \\ldots', id: 'q2'}, {math: '2 \\times \\cblue{1},\\ \\ 2 \\times \\cblue{4},\\ \\ 2 \\times \\cblue{9},\\ \\ 2 \\times \\cblue{16}', id: 'dbl'}]},
          {say: 'So the nth term is two n squared. Square first, then double: the tenth term is two hundred, not four hundred.',
            do: [{math: 'n\\text{th term} = 2n^2', id: 'k2'}, {box: 'k2'}, {math: '2 \\times 10^2 = 200', id: 't10', note: 'not $(2 \\times 10)^2 = 400$'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-0.9, 6.8, -0.9, 6.5], equal: true},
        beats: [
          {say: 'Now a trap. Find the nth term of four, nine, sixteen, twenty five.',
            do: [{title: 'A rule must fit every term'}, {math: '4,\\ 9,\\ 16,\\ 25,\\ \\ldots', id: 'q'},
              {draw: [...square(SQS[0]), ...square(SQS[1])]}, {draw: [...square(SQS[2]), ...square(SQS[3])], at: 2.2}]},
          {say: 'Four is one plus three. So is the rule n squared plus three?',
            do: [{math: 'n^2 + 3\\ ?', id: 'w', note: 'because $4 = 1 + 3$'}]},
          {say: 'Test the second term: two squared plus three is seven, not nine. That rule only fits the first term.',
            do: [{math: '2^2 + 3 = 7 \\ne 9', id: 't2'}, {strike: 'w'}]},
          {say: 'Look at the squares. Their sides are two, three, four and five: always one more than n.',
            do: [{draw: SQS.map(side)}, {math: '4 = 2^2,\\ \\ 9 = 3^2,\\ \\ 16 = 4^2,\\ \\ 25 = 5^2', id: 'sq'}]},
          {say: 'So the nth term is n plus one, all squared. Check: when n is one, two squared is four.',
            do: [{math: 'n\\text{th term} = (n + 1)^2', id: 'ans'}, {box: 'ans'}, {math: '(1 + 1)^2 = 4 \\quad \\checkmark', id: 'chk', note: 'check $n = 1$'}]}
        ]
      },
      {
        chapter: 'Triangular numbers',
        layout: 'split',
        figure: {view: [-0.8, 5.2, -0.9, 5.5], equal: true},
        beats: [
          {say: 'The triangular numbers are one, three, six, ten, fifteen. Here\'s the fourth one: a staircase of tiles.',
            do: [{title: 'Triangular numbers'}, {math: '1,\\ 3,\\ 6,\\ 10,\\ 15,\\ \\ldots', id: 'q'}, {draw: stairBlue}]},
          {say: 'Its columns hold one, two, three and four tiles: ten altogether.',
            do: [{draw: [1, 2, 3, 4].map(i => ({label: [i - 0.5, -0.15], text: `$${i}$`, anchor: 's', color: 'blue'}))}, {math: '1 + 2 + 3 + 4 = 10', id: 'sum'}]},
          {say: 'Make a copy, turn it upside down, and fit it on top. Together they make a rectangle, four wide and five tall.',
            do: [{draw: [...stairPink, {label: [2, -0.7], text: '$4$', anchor: 's'}, {label: [4.15, 2.5], text: '$5$', anchor: 'e'}]}]},
          {say: 'The rectangle has four times five, twenty tiles. The staircase is half of it: ten.',
            do: [{math: '\\dfrac{4 \\times 5}{2} = \\dfrac{20}{2} = 10', id: 'half'}]},
          {say: 'That works for any n. The nth triangular number is n times n plus one, divided by two.',
            do: [{math: 'n\\text{th term} = \\dfrac{n(n + 1)}{2}', id: 'tn'}, {box: 'tn'}]},
          {say: 'Your turn. Find the twentieth triangular number.',
            do: [{clear: 'board'}, {math: 'n\\text{th term} = \\dfrac{n(n + 1)}{2}', id: 'tn2'}, {try: 'Find the $20$th triangular number.', seconds: 7}]},
          {say: 'Twenty times twenty one is four hundred and twenty. Half of that is two hundred and ten.',
            do: [{answer: '$\\dfrac{20 \\times 21}{2} = \\dfrac{420}{2} = 210$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. The first five terms of a sequence are four, seven, twelve, nineteen and twenty eight.',
            do: [{title: 'Exam-style'}, {math: '4,\\ 7,\\ 12,\\ 19,\\ 28,\\ \\ldots', id: 'task', note: 'the first five terms'}]},
          {say: 'Part a: find the nth term. Each term is three more than a square number, so it is n squared plus three.',
            do: [{math: '\\text{(a)}\\quad n\\text{th term} = n^2 + 3', id: 'a', note: 'each term is $3$ more than $n^2$'}, {box: 'a'}]},
          {say: 'Part b: which term of the sequence is equal to four hundred and three?',
            do: [{text: '(b) Which term is equal to $403$?', id: 'bq'}]},
          {say: 'Set n squared plus three equal to four hundred and three. Take away three: n squared is four hundred.',
            do: [{math: 'n^2 + 3 = 403 \\quad\\Rightarrow\\quad n^2 = 400', id: 'e1', note: 'take $3$ from both sides'}]},
          {say: 'The square root of four hundred is twenty, so it is the twentieth term. Check: twenty squared plus three is four hundred and three.',
            do: [{math: 'n = \\sqrt{400} = 20', id: 'n', note: 'the $20$th term'}, {box: 'n'}, {math: '20^2 + 3 = 400 + 3 = 403 \\quad \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.9, 4.6, -0.7, 5.0], equal: true},
        beats: [
          {say: 'To recap: write the square or cube numbers under the terms, then add, subtract or multiply to match.',
            do: [{title: 'Recap'}, {list: ['Write $n^2$ or $n^3$ under the terms', 'Add, subtract or multiply to match']},
              {draw: [...block(0, 1.2, 3, 3, 'blue'), ...block(0.5, 0, 2, 1, 'pink'),
                {label: [1.5, 4.3], text: '$n$', anchor: 'n'}, {label: [-0.1, 2.7], text: '$n$', anchor: 'w'},
                {label: [3.15, 2.7], text: '$n^2$', anchor: 'e', color: 'blue'}, {label: [2.65, 0.5], text: '$+\\,2$', anchor: 'e', color: 'pink'}]}]},
          {say: 'Test your rule on every term, not just the first. And the nth triangular number is n times n plus one, over two.',
            do: [{text: 'Test your rule on **every** term.', tone: 'warn'}, {math: '\\text{triangular: } \\dfrac{n(n + 1)}{2}', id: 'tri'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
