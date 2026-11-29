// Quadratic, cubic and geometric sequences (0580/0607 Extended E2.7): the difference method for quadratic
// (an² + bn + c) and cubic (an³ + …) nth terms, geometric (exponential) sequences ar^(n−1), and simple combinations
// such as 2^n + 1. Linear nth terms are in `sequences`; sums of series are left to `arithmetic-geometric`.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied or divided: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Terms as TeX: 5, 8, 11 */
const nums = ts => ts.map(tex.num).join(', ');
/** Terms as a sequence in TeX: 5, 8, 11, … */
const list = ts => `${nums(ts)}, \\ldots`;
/** Rich text "$6$, $11$, $18$ and $27$". */
const andList = ts => `${ts.slice(0, -1).map(t => `$${tex.num(t)}$`).join(', ')} and $${tex.num(ts[ts.length - 1])}$`;
/** Differences between neighbouring terms. */
const diffs = ts => ts.slice(1).map((t, i) => t - ts[i]);
/** Ordinal suffix: 1 → st, 12 → th, 22 → nd. */
const suf = k => (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({1: 'st', 2: 'nd', 3: 'rd'}[k % 10] || 'th'));
/** "the $12$th" style ordinal, as rich text. */
const ordT = k => `$${k}$${suf(k)}`;
const N5 = [1, 2, 3, 4, 5];

/** The linear part bn + c left after subtracting the n² (or n³) part, explained from its terms. */
const linearPart = (b, c, rem) => (b === 0
  ? `What is left is $${nums(rem)}$: the constant $${tex.num(c)}$.`
  : `What is left, $${nums(rem)}$, is linear with difference $${tex.num(b)}$, so it is $${tex.poly([b, c], 'n')}$ (check: $n = 1$ gives $${tex.num(b + c)}$).`);

/** The ratio p/q as TeX: 2, −3, \tfrac{1}{2}, −\tfrac{1}{2}. */
const ratioTex = (p, q) => (q === 1 ? tex.num(p) : `${p < 0 ? '-' : ''}\\tfrac{${Math.abs(p)}}{${q}}`);
/** The ratio as a factor or a base: 2, (−3), \left(\tfrac{1}{2}\right). */
const ratioPar = (p, q) => (q === 1 ? par(p) : `\\left(${ratioTex(p, q)}\\right)`);
/** The ratio as a factor after ×: 2, (−3), \tfrac{1}{2}, \left(−\tfrac{1}{2}\right). */
const ratioFac = (p, q) => (q > 1 && p > 0 ? ratioTex(p, q) : ratioPar(p, q));
/** The value of (p/q)^e as a factor: 32, (−243), \tfrac{1}{32}, \left(−\tfrac{1}{8}\right). */
const powVal = (p, q, e) => {
  const P = p ** e, Q = q ** e;
  if (Q === 1) return par(P);
  return P < 0 ? `\\left(${ratioTex(P, Q)}\\right)` : ratioTex(P, Q);
};

// ---- Figure helpers ----
/** The k-th L shape of the growing-squares picture: the tiles with max(i, j) = k − 1, and its tile count. */
const lShape = (k, color) => {
  const out = [];
  for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) if (Math.max(i, j) === k - 1) out.push({rect: [[i, j], 1, 1], color, fill: true});
  out.push({label: [k - 0.5, k - 0.5], text: `$${2 * k - 1}$`, color: 'white'});
  return out;
};
const L_COLORS = ['blue', 'green', 'yellow', 'pink'];
const allLs = () => L_COLORS.flatMap((c, i) => lShape(i + 1, c));

/** Diagram n of the n(n + 2) dot pattern: an n × n square of blue dots plus two green columns, bottom row at y0. */
const dotDiagram = (n, y0, s = 0.75) => {
  const out = [];
  for (let row = 0; row < n; row++) for (let col = 0; col < n + 2; col++) out.push({point: [col * s, y0 + row * s], color: col < n ? 'blue' : 'green'});
  return out;
};

/** Patterns 1–3 of an n × (n + k) rectangle of square tiles, side by side, for a practice card. */
const tilePatterns = k => {
  const items = [];
  let x = 0;
  [1, 2, 3].forEach(n => {
    for (let i = 0; i < n + k; i++) for (let j = 0; j < n; j++) items.push({rect: [[x + i, j], 1, 1], color: 'blue', fill: true});
    items.push({label: [x + (n + k) / 2, -0.2], text: `Pattern ${n}`, anchor: 's'});
    x += n + k + 1.5;
  });
  return {view: [-0.5, x - 1, -1.4, 3.5], equal: true, aspect: (x - 0.5) / 4.9, items};
};

// ---- Video maths helpers ----
const ph = s => `\\phantom{${s}}`;
/** A difference table: rows[0] the terms, rows[i] the i-th differences, each row shifted half a column, labels on the left. */
const diffTab = (rows, labels) => {
  const cols = 2 * rows[0].length - 1;
  const line = (row, i) => {
    const cells = Array(cols).fill('');
    row.forEach((v, j) => { cells[i + 2 * j] = v; });
    return [labels[i], ...cells].join(' & ');
  };
  return `\\begin{array}{l${'c'.repeat(cols)}} ${rows.map(line).join(' \\\\ ')} \\end{array}`;
};
/** A row whose entries after `upto` are invisible placeholders (so the table keeps its size). */
const part = (vals, upto, wrap = v => v) => vals.map((v, i) => (i < upto ? wrap(String(v)) : ph(String(v))));
const muted = s => `\\cmuted{${s}}`;

// Growing squares: terms appear with the L shapes; differences coloured like their L shapes.
const SQ_COL = ['\\cgreen', '\\cyellow', '\\cpink'];
const sqTab = s => diffTab([
  part([1, 4, 9, 16], Math.min(s, 4)),
  [3, 5, 7].map((v, i) => (i < s - 1 ? `${SQ_COL[i]}{${v}}` : ph(v))),
  part([2, 2], s >= 5 ? 2 : 0, v => `\\corange{${v}}`)
], [muted('n^2'), muted('\\text{1st}'), muted('\\text{2nd}')]);

// Worked example 4, 13, 26, 43, 64 = 2n² + 3n − 1.
const exTab = s => diffTab([
  ['4', '13', '26', '43', '64'],
  part([9, 13, 17, 21], s >= 1 ? 4 : 0),
  part([4, 4, 4], s >= 2 ? 3 : 0, v => `\\corange{${v}}`)
], [muted('u_n'), muted('\\text{1st}'), muted('\\text{2nd}')]);
const subTab = s => `\\begin{array}{r|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline u_n & 4 & 13 & 26 & 43 & 64 \\\\ 2n^2 & 2 & 8 & 18 & 32 & 50 \\\\ \\hline u_n - 2n^2 & ${part([2, 5, 8, 11, 14], s >= 2 ? 5 : 0, v => `\\cgreen{${v}}`).join(' & ')} \\end{array}`;

// Cube numbers.
const cubeTab = s => diffTab([
  ['1', '8', '27', '64', '125'],
  part([7, 19, 37, 61], s >= 1 ? 4 : 0),
  part([12, 18, 24], s >= 2 ? 3 : 0),
  part([6, 6], s >= 3 ? 2 : 0, v => `\\corange{${v}}`)
], [muted('n^3'), muted('\\text{1st}'), muted('\\text{2nd}'), muted('\\text{3rd}')]);

// Contexts for g-pattern.
const PATTERNS = [
  {thing: 'tiles', shape: 'Pattern', intro: ts => `Patterns $1$ to $4$ in a sequence of tile patterns use ${andList(ts)} tiles.`},
  {thing: 'dots', shape: 'Diagram', intro: ts => `The first four diagrams in a dot pattern have ${andList(ts)} dots.`},
  {thing: 'counters', shape: 'Pattern', intro: ts => `A sequence of patterns is made from counters. Patterns $1$ to $4$ use ${andList(ts)} counters.`},
  {thing: 'small squares', shape: 'Shape', intro: ts => `The first four shapes in a sequence are made of ${andList(ts)} small squares.`}
];

export default {
  id: 'nonlinear-sequences',
  title: 'Quadratic, cubic and geometric sequences',
  unit: 'algebra',
  tier: 'extended',
  requires: ['sequences', 'algebra-indices'],
  syllabus: {'0580': ['E2.7'], '0607': ['E2.7']},
  summary: 'Use differences to find the nth term of quadratic and cubic sequences, and the common ratio to find the nth term of geometric sequences.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Not every pattern grows by the same amount each time. Growing squares of tiles, handshakes in a crowd and a colony of bacteria that doubles every hour all grow faster and faster. Differences and ratios tell you which kind of growth you are looking at, and lead you to a formula for any term.',
    sections: [
      {
        title: 'Quadratic sequences: the second difference',
        body: [
          'In a linear sequence the **first differences** (the gaps between neighbouring terms) are constant. In $3, 6, 11, 18, 27, \\ldots$ they are $3, 5, 7, 9$: not constant, but they go up by $2$ every time. The differences of the differences are the **second differences**.',
          'A sequence with a constant second difference is **quadratic**: its nth term has the form $an^2 + bn + c$. The square numbers show why. Build the squares from tiles and each new square adds an L shape of $3$ tiles, then $5$, then $7$. Each L is $2$ tiles longer than the one before, so $n^2$ has a second difference of $2$.',
          'So $an^2$ has a second difference of $2a$. The $bn + c$ part adds the same amount to every first difference, so it does not change the second differences at all. That gives the key fact: **the second difference is $2a$**.'
        ],
        formula: 'u_n = an^2 + bn + c \\quad\\Rightarrow\\quad \\text{second difference} = 2a',
        tip: 'Halve the second difference to get the number in front of $n^2$. A second difference of $6$ means $3n^2$, not $6n^2$.'
      },
      {
        title: 'Finding the rest of the nth term',
        body: [
          'Once you know $a$, subtract $an^2$ from each term. What is left is the linear part $bn + c$, and you already know how to find the nth term of a linear sequence.',
          'For $2, 5, 10, 17, 26, \\ldots$ the second difference is $2$, so $a = 1$. Subtracting $n^2$ ($1, 4, 9, 16, 25$) leaves $1, 1, 1, 1, 1$, so the nth term is $n^2 + 1$.',
          'For $4, 13, 26, 43, 64, \\ldots$ the second difference is $4$, so $a = 2$. Subtracting $2n^2$ ($2, 8, 18, 32, 50$) leaves $2, 5, 8, 11, 14$, which is $3n - 1$. The nth term is $2n^2 + 3n - 1$.'
        ],
        tip: 'Check your nth term by substituting $n = 1$ and $n = 3$: you should get back the terms you started with.'
      },
      {
        title: 'Cubic sequences: the third difference',
        body: [
          'If the second differences are not constant either, find the **third differences**. For the cube numbers $1, 8, 27, 64, 125$ the first differences are $7, 19, 37, 61$, the second differences are $12, 18, 24$ and the third differences are $6, 6$.',
          'A constant third difference means a **cubic** sequence, $an^3 + \\ldots$, and the third difference is $6a$. Find $a$, subtract $an^3$ from each term, and deal with what is left as before. For $3, 10, 29, 66, 127, \\ldots$ the third difference is $6$, so $a = 1$. Subtracting $n^3$ leaves $2$ every time, so the nth term is $n^3 + 2$.'
        ],
        formula: '\\text{third difference} = 6a',
        tip: 'Know the first few squares, cubes and powers of $2$ by heart. Many sequences are one of these shifted or multiplied, like $n^2 + 3$, $2n^3$ or $2^n - 1$, and spotting that is quicker than any table.'
      },
      {
        title: 'Geometric sequences: the common ratio',
        body: [
          'In a **geometric** sequence each term is the one before multiplied by the same number, the **common ratio** $r$. Find it by dividing any term by the term before it. In $3, 6, 12, 24, \\ldots$ the ratio is $r = 6 \\div 3 = 2$.',
          'To reach the nth term from the first term $a$ you multiply by $r$ exactly $n - 1$ times (the first term has not been multiplied at all), so the nth term is $ar^{n-1}$. For $3, 6, 12, 24, \\ldots$ that is $3 \\times 2^{n-1}$.',
          'A ratio between $0$ and $1$ makes the terms shrink: $81, 27, 9, 3, \\ldots$ has $r = \\tfrac{1}{3}$. A negative ratio makes the signs alternate: $2, -6, 18, -54, \\ldots$ has $r = -3$. Sequences can also combine patterns: $3, 5, 9, 17, 33, \\ldots$ is one more than the powers of $2$, so its nth term is $2^n + 1$.'
        ],
        formula: 'u_n = ar^{n-1}',
        tip: 'Test your nth term with $n = 1$: it must give the first term. $3 \\times 2^n$ gives $6$, which is why the power has to be $n - 1$.'
      }
    ],
    keyFacts: [
      {label: 'Quadratic sequence', tex: 'an^2 + bn + c:\\quad \\text{second difference} = 2a'},
      {label: 'Cubic sequence', tex: 'an^3 + \\ldots:\\quad \\text{third difference} = 6a'},
      {label: 'Geometric sequence (first term a, common ratio r)', tex: 'u_n = ar^{n-1}'},
      {label: 'Common ratio', tex: 'r = \\dfrac{u_{n+1}}{u_n}'},
      {label: 'Squares, cubes and powers of 2', tex: '1, 4, 9, 16, \\ldots \\quad 1, 8, 27, 64, \\ldots \\quad 2, 4, 8, 16, \\ldots'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A geometric sequence',
      level: 1,
      question: 'The sequence $5, 15, 45, 135, \\ldots$ is geometric. Find the common ratio, the next term and an expression for the nth term.',
      steps: [
        {text: 'Each term is the one before multiplied by the same number. Divide a term by the one before to find it, and check with another pair.', tex: 'r = 15 \\div 5 = 3 \\qquad 45 \\div 15 = 3 \\ \\checkmark'},
        {text: 'Multiply the last term given by the ratio to get the next one.', tex: '135 \\times 3 = 405'},
        {text: 'To reach term $n$ from the first term you multiply by $3$ exactly $n - 1$ times: the first term has not been multiplied at all.', tex: 'u_n = 5 \\times 3^{n-1}'},
        {text: 'Check with $n = 4$: the formula should give the fourth term.', tex: '5 \\times 3^3 = 5 \\times 27 = 135 \\ \\checkmark'}
      ],
      answer: '$r = 3$, the next term is $405$ and the nth term is $5 \\times 3^{n-1}$.'
    },
    {
      title: 'The nth term of a quadratic sequence',
      level: 2,
      question: 'Find an expression for the nth term of the sequence $4, 13, 26, 43, 64, \\ldots$',
      steps: [
        {text: 'Find the first differences. They are not constant, so the sequence is not linear.', tex: '9, \\quad 13, \\quad 17, \\quad 21'},
        {text: 'Find the differences of the differences. A constant second difference means the nth term is quadratic, $an^2 + bn + c$.', tex: '\\text{second differences: } 4, \\quad 4, \\quad 4'},
        {text: 'The sequence $n^2$ has second difference $2$, so $an^2$ has second difference $2a$. Halve the $4$.', tex: '2a = 4 \\quad\\Rightarrow\\quad a = 2'},
        {text: 'Subtract $2n^2$ ($2, 8, 18, 32, 50$) from each term. What remains is the $bn + c$ part.', tex: '4 - 2,\\ 13 - 8,\\ 26 - 18,\\ 43 - 32,\\ 64 - 50 \\;=\\; 2,\\ 5,\\ 8,\\ 11,\\ 14'},
        {text: 'That is linear: it goes up by $3$, and $3 \\times 1 - 1 = 2$, so it is $3n - 1$.', tex: 'bn + c = 3n - 1'},
        {text: 'Put the two parts together, then check with a term: $n = 3$ should give $26$.', tex: 'u_n = 2n^2 + 3n - 1, \\qquad u_3 = 18 + 9 - 1 = 26 \\ \\checkmark'}
      ],
      answer: '$2n^2 + 3n - 1$'
    },
    {
      title: 'Exam-style: a dot pattern',
      level: 3,
      question: 'The first four diagrams in a pattern contain $3, 8, 15$ and $24$ dots. (a) Find an expression for the number of dots in Diagram $n$. (b) Which diagram contains $143$ dots?',
      steps: [
        {text: 'The differences are $5, 7, 9$, so the second difference is $2$. Halve it: $a = 1$, so the nth term starts with $n^2$.', tex: '2a = 2 \\quad\\Rightarrow\\quad a = 1'},
        {text: 'Subtract $n^2$ ($1, 4, 9, 16$) to leave $2, 4, 6, 8$, which is $2n$.', tex: 'u_n = n^2 + 2n'},
        {text: 'Sense check: $n^2 + 2n = n(n + 2)$, so Diagram $n$ could be $n$ rows of $n + 2$ dots: $1 \\times 3$, $2 \\times 4$, $3 \\times 5$. That matches.', tex: 'n(n + 2) = n^2 + 2n'},
        {text: 'For (b), set the expression equal to $143$ and rearrange so that one side is zero.', tex: 'n^2 + 2n - 143 = 0'},
        {text: 'Factorise: the two numbers that multiply to $-143$ and add to $2$ are $13$ and $-11$.', tex: '(n + 13)(n - 11) = 0'},
        {text: 'A diagram number must be a positive whole number, so reject $n = -13$. Check: $11 \\times 13 = 143$.', tex: 'n = 11'}
      ],
      answer: '(a) $n^2 + 2n$ (b) Diagram $11$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Using the second difference as the number in front of $n^2$: second difference $4$, so the nth term starts $4n^2$.',
      right: 'Halve the second difference: second difference $4$ means $2n^2$.',
      why: '$n^2$ by itself already has a second difference of $2$ ($1, 4, 9, 16$ has differences $3, 5, 7$), so $an^2$ has second difference $2a$. Check: $4n^2$ gives $4, 16, 36, 64$, whose second difference is $8$, not $4$.'
    },
    {
      wrong: 'Using $n$ as the power in a geometric nth term: $3, 6, 12, 24, \\ldots$ has nth term $3 \\times 2^n$.',
      right: 'The power is $n - 1$: the nth term is $3 \\times 2^{n-1}$.',
      why: 'The first term has not been multiplied by the ratio at all. Test with $n = 1$: $3 \\times 2^1 = 6$, but the first term is $3$.'
    },
    {
      wrong: 'Multiplying the first term by the ratio before using the power: $3 \\times 2^{n-1} = 6^{n-1}$.',
      right: 'Leave it as $3 \\times 2^{n-1}$: only the $2$ is raised to the power.',
      why: 'Powers come before multiplication. Test with $n = 3$: $3 \\times 2^2 = 12$, but $6^2 = 36$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write down the next two terms of the sequence $3, 6, 11, 18, 27, \\ldots$',
      answer: {type: 'set', values: [38, 51]},
      hint: 'Find the differences between neighbouring terms. How are the differences changing?',
      solution: ['Differences: $3, 5, 7, 9$. They go up by $2$ each time.', 'The next two differences are $11$ and $13$.', '$27 + 11 = 38$ and $38 + 13 = 51$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A quadratic sequence has a constant second difference of $6$. Its nth term is $an^2 + bn + c$. What is the value of $a$?',
      answer: {type: 'mcq', choices: ['$3$', '$6$', '$12$', '$1$'], correct: 0,
        why: {1: 'The second difference is $2a$, not $a$: $n^2$ alone already has a second difference of $2$. Halve the $6$.',
          2: 'Halve the second difference; do not double it. $12n^2$ would have a second difference of $24$.',
          3: '$n^2$ has a second difference of $2$, but this sequence has $6$, so it needs three lots of $n^2$.'}},
      hint: 'Work out the second differences of $n^2$: $1, 4, 9, 16, \\ldots$ How do they compare with $a$?',
      solution: ['The second differences of $an^2 + bn + c$ are always $2a$.', '$2a = 6$, so $a = 3$: the nth term starts $3n^2$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the common ratio of the geometric sequence $81, 27, 9, 3, \\ldots$',
      answer: {type: 'number', value: 1 / 3, exact: '1/3'},
      hint: 'Divide a term by the term before it. The terms are getting smaller, so the ratio is between $0$ and $1$.',
      solution: ['$27 \\div 81 = \\dfrac{27}{81} = \\dfrac{1}{3}$', 'Check: $9 \\div 27 = \\dfrac{1}{3}$ too, so $r = \\dfrac{1}{3}$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The first term of a geometric sequence is $2$ and the common ratio is $3$. Find the $5$th term.',
      answer: {type: 'number', value: 162},
      hint: 'From the first term to the fifth there are four multiplications by the ratio.',
      solution: ['$u_5 = 2 \\times 3^4$', '$= 2 \\times 81 = 162$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find an expression for the nth term of the sequence $2, 5, 10, 17, 26, \\ldots$',
      answer: {type: 'expr', value: 'n^2+1', vars: ['n']},
      hint: 'Compare each term with the square numbers $1, 4, 9, 16, 25$.',
      solution: ['Differences: $3, 5, 7, 9$. The second difference is $2$, so the nth term starts $n^2$.', 'Subtract $n^2$: $2 - 1, 5 - 4, 10 - 9, \\ldots$ gives $1, 1, 1, 1, 1$.', 'nth term $= n^2 + 1$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Which of these sequences is geometric?',
      answer: {type: 'mcq', choices: ['$3, 6, 12, 24, \\ldots$', '$3, 6, 9, 12, \\ldots$', '$1, 4, 9, 16, \\ldots$', '$2, 4, 7, 11, \\ldots$'], correct: 0,
        why: {1: 'This adds $3$ each time. A constant **difference** makes it linear, not geometric.',
          2: 'These are the square numbers. $4 \\div 1 = 4$ but $9 \\div 4 = 2.25$, so there is no common ratio.',
          3: 'The differences are $2, 3, 4$, which go up by $1$: this is a quadratic sequence, not a geometric one.'}},
      hint: 'In a geometric sequence you **multiply** by the same number each time. Divide each term by the one before.',
      solution: ['$6 \\div 3 = 2$, $12 \\div 6 = 2$ and $24 \\div 12 = 2$: a common ratio of $2$.', 'So $3, 6, 12, 24, \\ldots$ is geometric.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find an expression for the nth term of the sequence $5, 12, 23, 38, 57, \\ldots$',
      answer: {type: 'expr', value: '2n^2+n+2', vars: ['n']},
      hint: 'Find the second difference first, and halve it to get the number in front of $n^2$.',
      solution: ['Differences: $7, 11, 15, 19$. Second differences: $4$, so $2a = 4$ and $a = 2$.', 'Subtract $2n^2$ ($2, 8, 18, 32, 50$): $3, 4, 5, 6, 7$.', 'That goes up by $1$ and starts at $3$, so it is $n + 2$.', 'nth term $= 2n^2 + n + 2$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find an expression for the nth term of the sequence $3, 5, 9, 15, 23, \\ldots$',
      answer: {type: 'expr', value: 'n^2-n+3', vars: ['n']},
      hint: 'The second difference tells you how many lots of $n^2$ there are. Subtract them, and look at what is left: it may go down.',
      solution: ['Differences: $2, 4, 6, 8$. The second difference is $2$, so the nth term starts $n^2$.', 'Subtract $n^2$ ($1, 4, 9, 16, 25$): $2, 1, 0, -1, -2$.', 'That goes down by $1$ each time, so it is $-n + 3$.', 'nth term $= n^2 - n + 3$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find an expression for the nth term of the geometric sequence $5, 10, 20, 40, \\ldots$',
      answer: {type: 'expr', value: '5*2^(n-1)', vars: ['n']},
      hint: 'Find the common ratio. How many times has the first term been multiplied by it to give the nth term?',
      solution: ['$r = 10 \\div 5 = 2$ and the first term is $5$.', 'Term $n$ is the first term multiplied by $2$ exactly $n - 1$ times.', 'nth term $= 5 \\times 2^{n-1}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The nth term of a sequence is $n^2 + 3n$. Which term of the sequence is equal to $180$?',
      answer: {type: 'number', value: 12},
      hint: 'Set the nth term equal to $180$, rearrange so one side is zero, and solve the quadratic equation.',
      solution: ['$n^2 + 3n = 180$, so $n^2 + 3n - 180 = 0$.', '$(n + 15)(n - 12) = 0$, so $n = 12$ or $n = -15$.', 'A term number must be positive, so it is the $12$th term. Check: $144 + 36 = 180$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the nth term of the sequence $3, 6, 12, 24, \\ldots$',
      answer: {type: 'mcq', choices: ['$3 \\times 2^{n-1}$', '$3 \\times 2^{n}$', '$6^{n-1}$', '$3n$'], correct: 0,
        why: {1: 'Test $n = 1$: $3 \\times 2^1 = 6$, but the first term is $3$. The first term has not been doubled at all, so the power is $n - 1$.',
          2: 'Only the $2$ is raised to the power, so $3 \\times 2^{n-1}$ is not $6^{n-1}$. Test $n = 3$: $6^2 = 36$, not $12$.',
          3: '$3n$ gives $3, 6, 9, \\ldots$: it adds $3$ each time, but this sequence doubles.'}},
      hint: 'Find the common ratio, then test your formula with $n = 1$.',
      solution: ['$r = 6 \\div 3 = 2$ and the first term is $3$.', 'nth term $= 3 \\times 2^{n-1}$. Check: $n = 1$ gives $3 \\times 2^0 = 3$ $\\checkmark$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find the $6$th term of the geometric sequence $2, -6, 18, -54, \\ldots$',
      answer: {type: 'number', value: -486},
      hint: 'Divide a term by the one before to find the ratio, and watch the sign.',
      solution: ['$r = -6 \\div 2 = -3$', '$u_6 = 2 \\times (-3)^5 = 2 \\times (-243) = -486$', 'Or keep multiplying: $-54 \\times (-3) = 162$, then $162 \\times (-3) = -486$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Find an expression for the nth term of the sequence $3, 10, 29, 66, 127, \\ldots$',
      answer: {type: 'expr', value: 'n^3+2', vars: ['n']},
      hint: 'The second differences are not constant. Go one row further, or compare the terms with the cube numbers.',
      solution: ['Differences: $7, 19, 37, 61$. Second differences: $12, 18, 24$. Third differences: $6, 6$.', 'A constant third difference means a cubic: $6a = 6$, so $a = 1$ and the nth term starts $n^3$.', 'Subtract $n^3$ ($1, 8, 27, 64, 125$): $2, 2, 2, 2, 2$.', 'nth term $= n^3 + 2$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The diagram shows the first three patterns in a sequence made from square tiles, using $5$, $12$ and $21$ tiles. Pattern $4$ (not drawn) uses $32$ tiles. Find the number of the pattern that uses exactly $192$ tiles.',
      figure: tilePatterns(4),
      answer: {type: 'number', value: 12},
      hint: 'First find an expression for the number of tiles in Pattern $n$. Then set it equal to $192$ and solve.',
      solution: ['Differences: $7, 9, 11$. The second difference is $2$, so the nth term starts $n^2$.', 'Subtract $n^2$: $4, 8, 12, 16$, which is $4n$. Pattern $n$ uses $n^2 + 4n$ tiles.', '$n^2 + 4n = 192$, so $n^2 + 4n - 192 = 0$.', '$(n + 16)(n - 12) = 0$, so $n = 12$ (a pattern number cannot be negative).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A ball is dropped from a height of $243$ cm. After each bounce it rises to $\\tfrac{2}{3}$ of the height it fell from. Find the height it reaches after the $5$th bounce.',
      answer: {type: 'number', value: 32, unit: 'cm'},
      hint: 'The heights after each bounce form a geometric sequence. How many times has $243$ been multiplied by the ratio after five bounces?',
      solution: ['After the first bounce: $243 \\times \\tfrac{2}{3} = 162$ cm, then $108$ cm, $72$ cm, …', 'After the $5$th bounce the height has been multiplied by $\\tfrac{2}{3}$ five times.', '$243 \\times \\left(\\tfrac{2}{3}\\right)^5 = 243 \\times \\dfrac{32}{243} = 32$ cm']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The nth term of a sequence is $an^2 + bn$. The first term is $5$ and the second term is $14$. Find the $10$th term of the sequence.',
      answer: {type: 'number', value: 230},
      hint: 'Substitute $n = 1$ and $n = 2$ to get two equations in $a$ and $b$, and solve them simultaneously.',
      solution: ['$n = 1$: $a + b = 5$. $\\quad n = 2$: $4a + 2b = 14$, so $2a + b = 7$.', 'Subtract the equations: $a = 2$, and then $b = 3$.', 'nth term $= 2n^2 + 3n$, so the $10$th term is $2 \\times 100 + 3 \\times 10 = 230$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find an expression for the nth term of the sequence $3, 5, 9, 17, 33, \\ldots$',
      answer: {type: 'expr', value: '2^n+1', vars: ['n']},
      hint: 'Look at the differences. Which familiar sequence do they make, and how do the terms compare with it?',
      solution: ['Differences: $2, 4, 8, 16$. They double, so compare with the powers of $2$.', 'Powers of $2$: $2, 4, 8, 16, 32$. Each term is one more.', 'nth term $= 2^n + 1$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Find an expression for the nth term of the sequence $0, 6, 24, 60, 120, \\ldots$',
      answer: {type: 'expr', value: 'n^3-n', vars: ['n']},
      hint: 'Keep finding differences until a row is constant. Which power of $n$ does that tell you to start with?',
      solution: ['Differences: $6, 18, 36, 60$. Second: $12, 18, 24$. Third: $6, 6$.', 'The third difference is constant, so the sequence is cubic: $6a = 6$ gives $a = 1$.', 'Subtract $n^3$ ($1, 8, 27, 64, 125$): $-1, -2, -3, -4, -5$, which is $-n$.', 'nth term $= n^3 - n$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Next term(s) of a quadratic sequence from the differences, or the n² coefficient from the second difference
      id: 'g-quad-next', level: 1,
      make(r) {
        const a = r.pick([1, 1, 2, 3]), b = r.int(-4, 5), c = r.int(-5, 6);
        const ts = N5.map(n => a * n * n + b * n + c), d1 = diffs(ts), d2 = diffs(d1);
        const kind = r.pick(['next', 'two', 'coef']);
        const start = [`First differences: $${nums(d1)}$.`, `Second differences: $${nums(d2)}$, always $${2 * a}$.`];
        if (kind === 'coef') {
          return {
            level: 1, calc: false,
            prompt: `The sequence $${list(ts)}$ is quadratic, with nth term $an^2 + bn + c$. Find the value of $a$.`,
            answer: {type: 'number', value: a},
            hint: 'Find the second differences. How does the second difference of $an^2$ compare with $a$?',
            solution: [...start, `The second difference is $2a$, so $2a = ${2 * a}$ and $a = ${a}$.`]
          };
        }
        const e6 = d1[3] + 2 * a, t6 = ts[4] + e6, e7 = e6 + 2 * a, t7 = t6 + e7;
        const next = [`So the next first difference is $${tex.num(d1[3])} + ${2 * a} = ${tex.num(e6)}$, and the next term is $${tex.num(ts[4])} ${e6 < 0 ? '-' : '+'} ${Math.abs(e6)} = ${tex.num(t6)}$.`];
        if (kind === 'next') {
          return {
            level: 1, calc: false,
            prompt: `Find the next term of the sequence $${list(ts)}$`,
            answer: {type: 'number', value: t6},
            hint: 'The first differences are not constant. Look at how the differences themselves change.',
            solution: [...start, ...next]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `Write down the next two terms of the sequence $${list(ts)}$`,
          answer: {type: 'set', values: [t6, t7]},
          hint: 'Find the differences between neighbouring terms, then the differences of those differences.',
          solution: [...start, ...next, `The difference after that is $${tex.num(e7)}$, so the term after is $${tex.num(t6)} ${e7 < 0 ? '-' : '+'} ${Math.abs(e7)} = ${tex.num(t7)}$.`]
        };
      }
    },
    {
      // Geometric basics: the common ratio, the next term, or the kth term from a·r^(k−1)
      id: 'g-geo-basics', level: 1,
      make(r) {
        const {p, q} = r.pick([{p: 2, q: 1}, {p: 3, q: 1}, {p: 4, q: 1}, {p: 5, q: 1}, {p: -2, q: 1}, {p: -3, q: 1}, {p: 1, q: 2}, {p: 1, q: 3}, {p: -1, q: 2}]);
        const kind = r.pick(['ratio', 'next', 'term', 'term']);
        const ap = Math.abs(p);
        const k = kind !== 'term' ? 5 : ap >= 4 || q === 3 || ap === 3 ? 6 : r.pick([6, 7, 8]);
        const a0 = q === 1 ? r.pick(ap >= 4 ? [1, 2, 3] : [1, 2, 3, 4, 5, 7]) * (r.chance(0.2) ? -1 : 1)
          : r.pick(q === 3 ? [1, 2] : [1, 3, 5]) * q ** (k - 1);
        const u = n => (a0 * p ** (n - 1)) / q ** (n - 1);
        const ts = [1, 2, 3, 4].map(u), rT = ratioTex(p, q);
        const rLine = `$r = ${tex.num(ts[1])} \\div ${par(ts[0])} = ${rT}$`;
        if (kind === 'ratio') {
          return {
            level: 1, calc: false,
            prompt: `Find the common ratio of the geometric sequence $${list(ts)}$`,
            answer: q === 1 ? {type: 'number', value: p} : {type: 'number', value: p / q, exact: `${p}/${q}`},
            hint: `Divide any term by the term before it.${q > 1 ? ' The terms are getting closer to zero, so the ratio is a fraction.' : ''}`,
            solution: [`Divide a term by the one before: ${rLine}.`, `Check with the next pair: $${tex.num(ts[2])} \\div ${par(ts[1])} = ${rT}$ too.`]
          };
        }
        if (kind === 'next') {
          return {
            level: 1, calc: false,
            prompt: `The sequence $${list(ts)}$ is geometric. Find the next term.`,
            answer: {type: 'number', value: u(5)},
            hint: 'Find what each term is multiplied by to give the next one.',
            solution: [`Common ratio: ${rLine}.`, `Next term: $${tex.num(ts[3])} \\times ${ratioFac(p, q)} = ${tex.num(u(5))}$`]
          };
        }
        const given = r.chance(0.4);
        return {
          level: 1, calc: false,
          prompt: given ? `A geometric sequence has first term $${tex.num(a0)}$ and common ratio $${rT}$. Find the ${ordT(k)} term.`
            : `Find the ${ordT(k)} term of the geometric sequence $${list(ts)}$`,
          answer: {type: 'number', value: u(k)},
          hint: `${given ? '' : 'Find the common ratio first. '}How many times do you multiply by the ratio to get from the first term to the ${ordT(k)}?`,
          solution: [...(given ? [] : [`Common ratio: ${rLine}.`]),
            `From the first term to the ${ordT(k)} there are $${k - 1}$ multiplications by $r$, so $u_{${k}} = ${tex.num(a0)} \\times ${ratioPar(p, q)}^{${k - 1}}$.`,
            `$u_{${k}} = ${tex.num(a0)} \\times ${powVal(p, q, k - 1)} = ${tex.num(u(k))}$`]
        };
      }
    },
    {
      // The nth term an² + bn + c of a quadratic sequence by the difference method
      id: 'g-quad-nth', level: 2,
      make(r) {
        const a = r.pick([1, 1, 2, 2, 3, -1]);
        const b = r.int(-5, 6);
        let c = r.int(-6, 8);
        if (b === 0 && c === 0) c = 3;
        const ts = N5.map(n => a * n * n + b * n + c), d1 = diffs(ts), d2 = diffs(d1);
        const sq = N5.map(n => a * n * n), rem = N5.map(n => b * n + c);
        const lead = tex.term(a, 'n', 2, true);
        const style = r.pick(['list', 'list', 'five', 'table']);
        const prompt = style === 'table'
          ? `The table shows the first five terms of a sequence. Find an expression for the nth term. $$\\begin{array}{c|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline u_n & ${ts.map(tex.num).join(' & ')} \\end{array}$$`
          : style === 'five' ? `The first five terms of a quadratic sequence are $${nums(ts)}$. Find an expression for the nth term.`
            : `Find an expression for the nth term of the sequence $${list(ts)}$`;
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'expr', value: plain.poly([a, b, c], 'n'), vars: ['n']},
          hint: 'Find the second difference and halve it: that is the number in front of $n^2$. Then subtract that many $n^2$ from each term.',
          solution: [
            `First differences: $${nums(d1)}$. Second differences: $${nums(d2)}$.`,
            `The second difference is $2a = ${tex.num(2 * a)}$, so $a = ${tex.num(a)}$ and the nth term starts $${lead}$.`,
            a > 0 ? `Subtract $${lead}$ ($${nums(sq)}$) from each term: $${nums(rem)}$.`
              : `Subtract $${lead}$ ($${nums(sq)}$), which means adding $n^2$ to each term: $${nums(rem)}$.`,
            linearPart(b, c, rem),
            `nth term $= ${tex.poly([a, b, c], 'n')}$`
          ]
        };
      }
    },
    {
      // The nth term a·r^(n−1) of a geometric sequence (positive ratios, so the answer is a real expression)
      id: 'g-geo-nth', level: 2,
      make(r) {
        const {p, q} = r.pick([{p: 2, q: 1}, {p: 3, q: 1}, {p: 4, q: 1}, {p: 5, q: 1}, {p: 10, q: 1}, {p: 1, q: 2}, {p: 1, q: 3}, {p: 1, q: 4}, {p: 3, q: 2}]);
        let a0;
        if (q === 1) {
          a0 = r.pick([2, 3, 4, 5, 6, 7, 8, 9]);
          if (a0 === p) a0++;
          if (r.chance(0.15)) a0 = -a0;
        } else if (q === 2) a0 = r.pick([1, 2, 3, 4, 5, 6, 7]) * 16;
        else if (q === 3) a0 = r.pick([1, 2, 3]) * 81;
        else a0 = r.pick([1, 2, 3]) * 64;
        const u = n => (a0 * p ** (n - 1)) / q ** (n - 1);
        const ts = [1, 2, 3, 4].map(u), rT = ratioTex(p, q);
        const base = q === 1 ? `${p}` : `\\left(${rT}\\right)`;
        const form = `${a0 === 1 ? '' : `${tex.num(a0)} \\times `}${base}^{n-1}`;
        const value = q === 1 ? `${a0}*${p}^(n-1)` : `${a0}*(${p}/${q})^(n-1)`;
        const kind = r.pick(['list', 'list', 'given', 'two']);
        const answer = {type: 'expr', value, vars: ['n']};
        if (kind === 'given') {
          return {
            level: 2, calc: false,
            prompt: `A geometric sequence has first term $${tex.num(a0)}$ and common ratio $${rT}$. Write down an expression for the nth term.`,
            answer,
            hint: 'The nth term is the first term multiplied by the ratio $n - 1$ times.',
            solution: ['To reach term $n$ you multiply the first term by $r$ exactly $n - 1$ times.', `nth term $= ${form}$`]
          };
        }
        if (kind === 'two') {
          return {
            level: 2, calc: false,
            prompt: `The second term of a geometric sequence is $${tex.num(ts[1])}$ and the third term is $${tex.num(ts[2])}$. Find an expression for the nth term.`,
            answer,
            hint: 'Divide the third term by the second to find the ratio, then work back to the first term.',
            solution: [`$r = ${tex.num(ts[2])} \\div ${par(ts[1])} = ${rT}$`, `First term $= ${tex.num(ts[1])} \\div ${ratioPar(p, q)} = ${tex.num(a0)}$`, `nth term $= ${form}$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `Find an expression for the nth term of the geometric sequence $${list(ts)}$`,
          answer,
          hint: 'Find the common ratio. The first term has been multiplied by it no times at all.',
          solution: [`Common ratio: $r = ${tex.num(ts[1])} \\div ${par(ts[0])} = ${rT}$, and the first term is $${tex.num(a0)}$.`,
            'Term $n$ is the first term multiplied by $r$ exactly $n - 1$ times.', `nth term $= ${form}$`]
        };
      }
    },
    {
      // The nth term an³ + bn + c of a cubic sequence: third differences, then subtract an³
      id: 'g-cubic-nth', level: 3,
      make(r) {
        const a = r.pick([1, 1, 2]), b = r.pick([0, 0, -2, -1, 1, 2, 3]);
        let c = r.int(-5, 6);
        if (b === 0 && c === 0) c = 1;
        const ts = N5.map(n => a * n ** 3 + b * n + c), d1 = diffs(ts), d2 = diffs(d1), d3 = diffs(d2);
        const cubes = N5.map(n => a * n ** 3), rem = N5.map(n => b * n + c);
        const lead = tex.term(a, 'n', 3, true);
        const style = r.pick(['list', 'cubic', 'table']);
        const prompt = style === 'table'
          ? `The table shows the first five terms of a sequence. Find an expression for the nth term. $$\\begin{array}{c|ccccc} n & 1 & 2 & 3 & 4 & 5 \\\\ \\hline u_n & ${ts.map(tex.num).join(' & ')} \\end{array}$$`
          : style === 'cubic' ? `The sequence $${list(ts)}$ is cubic. Find an expression for its nth term.`
            : `Find an expression for the nth term of the sequence $${list(ts)}$`;
        return {
          level: 3, calc: false, prompt,
          answer: {type: 'expr', value: plain.poly([a, 0, b, c], 'n'), vars: ['n']},
          hint: 'Keep finding differences until a row is constant. For a cubic, the third difference is $6a$.',
          solution: [
            `Differences: $${nums(d1)}$. Second: $${nums(d2)}$. Third: $${nums(d3)}$.`,
            `The third difference is constant, so the sequence is cubic: $6a = ${6 * a}$, so $a = ${a}$ and the nth term starts $${lead}$.`,
            `Subtract $${lead}$ ($${nums(cubes)}$) from each term: $${nums(rem)}$.`,
            linearPart(b, c, rem),
            `nth term $= ${tex.poly([a, 0, b, c], 'n')}$`
          ]
        };
      }
    },
    {
      // Exam-style pattern: find the nth term n² + bn + c, then which pattern has V items, or how many in pattern k
      id: 'g-pattern', level: 3,
      make(r) {
        const ctx = r.pick(PATTERNS);
        const b = r.int(0, 5);
        let c = r.int(0, 4);
        if (b === 0 && c === 0) c = 2;
        const u = n => n * n + b * n + c;
        const ts = [1, 2, 3, 4].map(u), d1 = diffs(ts), rem = [1, 2, 3, 4].map(n => b * n + c);
        const expr = tex.poly([1, b, c], 'n'), low = ctx.shape.toLowerCase();
        const findNth = [`Differences: $${nums(d1)}$. The second difference is $2$, so the nth term starts $n^2$.`,
          `Subtract $n^2$ ($1, 4, 9, 16$). ${linearPart(b, c, rem)} ${ctx.shape} $n$ has $${expr}$ ${ctx.thing}.`];
        if (r.chance(0.6)) {
          const m = r.int(8, 15), V = u(m);
          return {
            level: 3, calc: false,
            prompt: `${ctx.intro(ts)} Find the number of the ${low} that has exactly $${V}$ ${ctx.thing}.`,
            answer: {type: 'number', value: m},
            hint: `First find an expression for the number of ${ctx.thing} in ${ctx.shape} $n$. Then set it equal to $${V}$ and solve the quadratic equation.`,
            solution: [...findNth,
              `$${expr} = ${V}$, so $${tex.poly([1, b, c - V], 'n')} = 0$.`,
              `$(n - ${m})(n + ${m + b}) = 0$, so $n = ${m}$ or $n = ${-(m + b)}$.`,
              `A ${low} number cannot be negative, so it is ${ctx.shape} $${m}$.`]
          };
        }
        const k = r.pick([20, 25, 30, 40, 50]);
        const subst = `${k}^2${b ? ` + ${b} \\times ${k}` : ''}${c ? ` + ${c}` : ''}`;
        const vals = `${k * k}${b ? ` + ${b * k}` : ''}${c ? ` + ${c}` : ''}`;
        return {
          level: 3, calc: false,
          prompt: `${ctx.intro(ts)} How many ${ctx.thing} are in ${ctx.shape} $${k}$?`,
          answer: {type: 'number', value: u(k)},
          hint: `Find an expression for the number of ${ctx.thing} in ${ctx.shape} $n$, then substitute $n = ${k}$.`,
          solution: [...findNth, `${ctx.shape} $${k}$: $${subst} = ${vals} = ${tex.num(u(k))}$ ${ctx.thing}.`]
        };
      }
    },
    {
      // Geometric growth and decay in context: bouncing ball, doubling bacteria, folded paper
      id: 'g-geo-context', level: 3,
      make(r) {
        const kind = r.pick(['bounce', 'bounce', 'bacteria', 'exceed', 'fold']);
        if (kind === 'bounce') {
          const {p, q, ks, ms} = r.pick([{p: 1, q: 2, ks: [4, 5, 6], ms: [5, 10, 15]}, {p: 3, q: 4, ks: [3, 4], ms: [1, 2, 3]},
            {p: 2, q: 3, ks: [3, 4, 5], ms: [1, 2]}, {p: 3, q: 5, ks: [3, 4], ms: [1, 2]}, {p: 4, q: 5, ks: [3], ms: [2, 4]}]);
          const k = r.pick(ks), m = r.pick(ms), H = m * q ** k, h1 = (H * p) / q, ans = m * p ** k;
          const f = `\\tfrac{${p}}{${q}}`;
          return {
            level: 3, calc: false,
            prompt: `A ball is dropped from a height of $${H}$ cm. After each bounce it rises to $${f}$ of the height it fell from. Find the height it reaches after the ${ordT(k)} bounce.`,
            answer: {type: 'number', value: ans, unit: 'cm'},
            hint: `The heights after each bounce form a geometric sequence. How many times has $${H}$ been multiplied by the ratio after the ${ordT(k)} bounce?`,
            solution: [`After the first bounce: $${H} \\times ${f} = ${h1}$ cm. Each bounce multiplies the height by $${f}$ again.`,
              `After the ${ordT(k)} bounce: $${H} \\times \\left(${f}\\right)^{${k}} = ${H} \\times \\dfrac{${p ** k}}{${q ** k}} = ${ans}$ cm`]
          };
        }
        if (kind === 'fold') {
          const t = r.pick([0.1, 0.2, 0.05]), k = r.int(5, 8), ans = Math.round(t * 2 ** k * 1e6) / 1e6;
          return {
            level: 3, calc: true,
            prompt: `A sheet of paper is $${tex.num(t)}$ mm thick. Each time it is folded in half, its thickness doubles. How thick is it after $${k}$ folds?`,
            answer: {type: 'number', value: ans, unit: 'mm'},
            hint: 'Each fold multiplies the thickness by $2$. How many times has it been multiplied?',
            solution: [`After $1$ fold: $${tex.num(t)} \\times 2 = ${tex.num(t * 2)}$ mm. After $n$ folds the thickness is $${tex.num(t)} \\times 2^n$ mm.`,
              `After $${k}$ folds: $${tex.num(t)} \\times 2^{${k}} = ${tex.num(t)} \\times ${2 ** k} = ${tex.num(ans)}$ mm`]
          };
        }
        const N0 = r.pick([20, 25, 40, 50, 60, 100, 150, 200]), f = r.pick([2, 2, 3]);
        const verb = f === 2 ? 'doubles' : 'triples';
        const intro = `A colony of bacteria has $${N0}$ bacteria at the start of an experiment. The number ${verb} every hour.`;
        const rule = `After $1$ hour there are $${N0} \\times ${f} = ${N0 * f}$, so after $n$ hours there are $${N0} \\times ${f}^n$: the start is hour $0$, not hour $1$.`;
        if (kind === 'bacteria') {
          const h = f === 2 ? r.int(4, 8) : r.int(3, 5), ans = N0 * f ** h;
          return {
            level: 3, calc: true,
            prompt: `${intro} How many bacteria are there after $${h}$ hours?`,
            answer: {type: 'number', value: ans},
            hint: 'Each hour multiplies the number by the same amount. How many multiplications happen in the time given?',
            solution: [rule, `After $${h}$ hours: $${N0} \\times ${f}^{${h}} = ${N0} \\times ${f ** h} = ${tex.num(ans)}$`]
          };
        }
        const targets = [1000, 2000, 5000, 10000, 20000, 50000].filter(X => X > N0 * f * f && X < N0 * f ** 9 && ![...Array(12).keys()].some(n => N0 * f ** n === X));
        const X = r.pick(targets);
        let h = 0;
        while (N0 * f ** h <= X) h++;
        return {
          level: 3, calc: true,
          prompt: `${intro} After how many complete hours will there first be more than $${tex.num(X)}$ bacteria?`,
          answer: {type: 'number', value: h, unit: 'hours'},
          hint: `Work out the number after $1, 2, 3, \\ldots$ hours by multiplying each time, until you pass $${tex.num(X)}$.`,
          solution: [rule,
            `After $${h - 1}$ hours: $${N0} \\times ${f}^{${h - 1}} = ${tex.num(N0 * f ** (h - 1))}$, which is not more than $${tex.num(X)}$.`,
            `After $${h}$ hours: $${N0} \\times ${f}^{${h}} = ${tex.num(N0 * f ** h)}$, which is more than $${tex.num(X)}$. So the answer is $${h}$ hours.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: square-number L shapes blue, green, yellow, pink (their sizes 3, 5, 7 coloured to match);
  // second and third differences orange. Dot pattern: the n² square blue, the 2n extra columns green.
  video: {
    scenes: [
      {
        chapter: 'Growing squares',
        layout: 'split',
        figure: {view: [-0.5, 4.5, -0.5, 4.5], equal: true},
        beats: [
          {say: 'Square numbers don\'t go up by a fixed amount. Picture them as growing squares: one tile to start.',
            do: [{title: 'Growing squares'}, {math: sqTab(1), id: 'tab'}, {draw: lShape(1, 'blue')}]},
          {say: 'Add an L shape of three tiles to make a two by two square. That\'s four.',
            do: [{draw: lShape(2, 'green')}, {replace: 'tab', math: sqTab(2)}]},
          {say: 'The next L has five tiles, making nine. Then seven more make sixteen.',
            do: [{draw: lShape(3, 'yellow')}, {replace: 'tab', math: sqTab(3)}, {draw: lShape(4, 'pink'), at: 2.4}, {replace: 'tab', math: sqTab(4), at: 2.6}]},
          {say: 'The differences are three, five, seven: each L is two tiles bigger than the last. So the second difference is two.',
            do: [{replace: 'tab', math: sqTab(5)}]},
          {say: 'A constant second difference means a quadratic sequence, with an n squared term.',
            do: [{text: 'Constant second difference: **quadratic**, with an $n^2$ term.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'The method',
        layout: 'board',
        beats: [
          {say: 'Now the method. Find the nth term of four, thirteen, twenty six, forty three, sixty four.',
            do: [{title: 'Finding the nth term'}, {math: exTab(0), id: 'tab'}]},
          {say: 'First differences: nine, thirteen, seventeen, twenty one. Second differences: four every time, so it\'s quadratic.',
            do: [{replace: 'tab', math: exTab(1)}, {replace: 'tab', math: exTab(2), at: 2.8}]},
          {say: 'Halve the second difference to get the number in front of n squared: half of four is two.',
            do: [{math: '2a = 4 \\quad\\Rightarrow\\quad a = 2', id: 'a'}, {text: 'Halve the second difference: start with $2n^2$.', tone: 'accent'}]},
          {say: 'Subtract two n squared from every term. Two n squared gives two, eight, eighteen, thirty two, fifty.',
            do: [{clear: 'board'}, {math: subTab(1), id: 'sub'}]},
          {say: 'What\'s left is two, five, eight, eleven, fourteen: going up in threes, so three n minus one.',
            do: [{replace: 'sub', math: subTab(2)}, {math: 'u_n - 2n^2 = 3n - 1', id: 'lin'}]},
          {say: 'Put the two parts together: two n squared plus three n minus one.',
            do: [{math: 'u_n = 2n^2 + 3n - 1', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check with n equals three: eighteen plus nine minus one is twenty six.',
            do: [{math: 'n = 3:\\quad 18 + 9 - 1 = 26 \\ \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. Find the nth term of six, eleven, eighteen, twenty seven, thirty eight.',
            do: [{title: 'Your turn'}, {math: '6,\\ 11,\\ 18,\\ 27,\\ 38,\\ \\ldots', id: 'tq'}, {try: 'Find the nth term of $6, 11, 18, 27, 38, \\ldots$', seconds: 10}]},
          {say: 'The second difference is two, so start with n squared. Subtracting it leaves five, seven, nine, eleven, thirteen: two n plus three.',
            do: [{answer: 'Second difference $2$, so start with $n^2$. What is left, $5, 7, 9, 11, 13$, is $2n + 3$.'}]},
          {say: 'So it\'s n squared plus two n plus three. Check: n equals five gives thirty eight.',
            do: [{math: 'u_n = n^2 + 2n + 3', id: 'ans'}, {box: 'ans'}, {math: 'n = 5:\\quad 25 + 10 + 3 = 38 \\ \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-2.0, 3.5, -0.9, 4.2], equal: true},
        beats: [
          {say: 'Exam style. Diagrams one, two and three of a pattern have three, eight and fifteen dots.',
            do: [{title: 'Exam-style'},
              {draw: [...dotDiagram(1, 3.6), ...dotDiagram(2, 2.1), ...dotDiagram(3, 0),
                {label: [-0.5, 3.6], text: 'Diagram 1', anchor: 'w'}, {label: [-0.5, 2.475], text: 'Diagram 2', anchor: 'w'}, {label: [-0.5, 0.75], text: 'Diagram 3', anchor: 'w'}]}]},
          {say: 'Diagram four has twenty four. Find an expression for the number of dots in diagram n.',
            do: [{text: 'Dots: $3, 8, 15, 24, \\ldots$ Find an expression for the number in Diagram $n$.', id: 'task'}]},
          {say: 'The differences are five, seven, nine, so the second difference is two. Start with n squared.',
            do: [{math: '5,\\ 7,\\ 9 \\quad\\Rightarrow\\quad \\text{2nd difference } 2', id: 'd', note: 'start with $n^2$'}]},
          {say: 'Take away n squared: two, four, six, eight is two n. So diagram n has n squared plus two n dots.',
            do: [{math: 'u_n = \\cblue{n^2} + \\cgreen{2n}', id: 'ans'}, {box: 'ans'}]},
          {say: 'The picture agrees: a blue square of n squared dots, plus two green columns of n dots.',
            do: [{draw: [{label: [0.75, -0.35], text: '$n^2$', color: 'blue', anchor: 's'}, {label: [2.625, -0.35], text: '$2n$', color: 'green', anchor: 's'}]}]},
          {say: 'Which diagram has one hundred and forty three dots? Set the expression equal to that, and rearrange.',
            do: [{clear: 'board'}, {math: 'n^2 + 2n = 143', id: 'e1'}, {math: 'n^2 + 2n - 143 = 0', id: 'e2'}]},
          {say: 'Factorise: n plus thirteen, times n minus eleven. A diagram number can\'t be negative, so it\'s diagram eleven.',
            do: [{math: '(n + 13)(n - 11) = 0', id: 'e3'}, {math: 'n = 11', id: 'e4', note: 'check: $11 \\times 13 = 143$'}, {box: 'e4'}]}
        ]
      },
      {
        chapter: 'Cubic sequences',
        layout: 'board',
        beats: [
          {say: 'When the second differences aren\'t constant, go one row further. Here are the cube numbers.',
            do: [{title: 'Cubic sequences'}, {math: cubeTab(0), id: 'tab'}]},
          {say: 'Differences, then second differences, then third differences: six and six. Constant at last.',
            do: [{replace: 'tab', math: cubeTab(1)}, {replace: 'tab', math: cubeTab(2), at: 1.6}, {replace: 'tab', math: cubeTab(3), at: 3.2}]},
          {say: 'A cubic sequence has a constant third difference: six times the number in front of n cubed.',
            do: [{math: '\\text{third difference} = 6a', id: 'six'}, {text: 'This is for a cubic $an^3 + \\ldots$', tone: 'accent'}]},
          {say: 'Try three, ten, twenty nine, sixty six, one hundred and twenty seven. Third difference six again: start with n cubed.',
            do: [{clear: 'board'},
              {math: diffTab([['3', '10', '29', '66', '127'], ['7', '19', '37', '61'], ['12', '18', '24'], ['\\corange{6}', '\\corange{6}']],
                [muted('u_n'), muted('\\text{1st}'), muted('\\text{2nd}'), muted('\\text{3rd}')]), id: 'c1'},
              {math: '6a = 6 \\quad\\Rightarrow\\quad a = 1', id: 'a1', note: 'start with $n^3$'}]},
          {say: 'Subtract n cubed, and two is left every time: n cubed plus two.',
            do: [{math: 'u_n - n^3 = 2,\\ 2,\\ 2,\\ 2,\\ 2 \\quad\\Rightarrow\\quad u_n = n^3 + 2', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Geometric sequences',
        layout: 'split',
        figure: {view: [-0.3, 5.3, -7, 56]},
        beats: [
          {say: 'Now a different pattern: three, six, twelve, twenty four, forty eight. Each term doubles.',
            do: [{title: 'Geometric sequences'},
              {draw: {bars: {values: [3, 6, 12, 24, 48], labels: ['$u_1$', '$u_2$', '$u_3$', '$u_4$', '$u_5$'], showValues: true}, id: 'bars', color: 'blue'}},
              {math: '3 \\xrightarrow{\\times 2} 6 \\xrightarrow{\\times 2} 12 \\xrightarrow{\\times 2} 24', id: 'chain'}]},
          {say: 'It\'s geometric. Divide a term by the one before to get the common ratio: six divided by three, two.',
            do: [{math: 'r = 6 \\div 3 = 2', id: 'r', note: 'the common ratio'}]},
          {say: 'The first term is three. The second is three times two, and the third is three times two squared.',
            do: [{math: 'u_1 = 3,\\quad u_2 = 3 \\times 2,\\quad u_3 = 3 \\times 2^2', id: 'pat'}]},
          {say: 'Term n has n minus one twos, so it\'s three times two to the power n minus one.',
            do: [{math: 'u_n = 3 \\times 2^{n-1}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Read the bars backwards and the ratio is one half: forty eight, twenty four, twelve, six. The terms shrink.',
            do: [{math: '48,\\ 24,\\ 12,\\ 6 \\quad r = \\tfrac{1}{2}', id: 'half'}]},
          {say: 'A negative ratio makes the signs alternate. Two, minus six, eighteen, minus fifty four has ratio minus three.',
            do: [{math: '2,\\ -6,\\ 18,\\ -54 \\quad r = -3', id: 'neg'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Watch out for these mistakes. A second difference of four does not mean four n squared.',
            do: [{title: 'Common mistakes'}, {math: '\\text{2nd difference } 4 \\quad\\Rightarrow\\quad 4n^2', id: 'w1'}, {text: 'Wrong.', tone: 'accent'}]},
          {say: 'Four n squared has a second difference of eight. Always halve: two n squared.',
            do: [{strike: 'w1'}, {math: '\\text{2nd difference } 4 \\quad\\Rightarrow\\quad 2n^2', id: 'r1'}, {text: 'Halve it.', tone: 'accent'}]},
          {say: 'For three, six, twelve, is the nth term three times two to the n? Test n equals one: six, not three.',
            do: [{math: '3 \\times 2^{n}', id: 'w2', note: '$n = 1$ gives $6$, not $3$'}, {strike: 'w2'}]},
          {say: 'The first term has no doublings, so the power is n minus one. And it isn\'t six to the n minus one: only the two is powered.',
            do: [{math: '3 \\times 2^{n-1} \\ne 6^{n-1}', id: 'r2', note: 'only the $2$ is raised to the power'}]},
          {say: 'Your turn. Find the nth term of five, twenty, eighty, three hundred and twenty.',
            do: [{clear: 'board'}, {math: '5,\\ 20,\\ 80,\\ 320,\\ \\ldots', id: 'tq'}, {try: 'Find the nth term of $5, 20, 80, 320, \\ldots$', seconds: 8}]},
          {say: 'The ratio is four, so the nth term is five times four to the power n minus one.',
            do: [{answer: '$r = 20 \\div 5 = 4$, so $u_n = 5 \\times 4^{n-1}$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.5, 4.5, -0.5, 4.5], equal: true},
        beats: [
          {say: 'To recap: halve a constant second difference for the n squared coefficient; for a cubic, divide the third difference by six. Then subtract that part.',
            do: [{title: 'Recap'}, {draw: allLs()},
              {list: ['$an^2 + \\ldots$: 2nd difference $= 2a$', '$an^3 + \\ldots$: 3rd difference $= 6a$', 'Subtract that part, then find what is left']}]},
          {say: 'If every term is multiplied by the same number, it\'s geometric: first term times r to the power n minus one.',
            do: [{math: 'u_n = \\text{first term} \\times r^{n-1}', id: 'geo'}, {box: 'geo'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
