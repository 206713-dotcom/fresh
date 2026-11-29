// Sequences and nth terms (0580/0607 Core C2.7): continuing sequences, term-to-term rules, recognising square,
// cube and triangular numbers, and finding and using the nth term of LINEAR sequences (patterns in context,
// "which term is…", "is x a term?"). The nth terms of quadratic and cubic sequences (C2.7.3b–c) are left to
// power-patterns (Core) and nonlinear-sequences (Extended); inequalities are avoided (solving them is Extended).
import {tex, plain} from '../../js/gen.js';

// ---- Helpers ----
/** A number ready to be subtracted or multiplied: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** The nth term dn + c in TeX, written c − dn when d < 0 < c (e.g. 23-3n). */
const nth = (d, c) => {
  const dn = x => (x === 1 ? 'n' : x === -1 ? '-n' : `${x}n`);
  if (d < 0 && c > 0) return `${tex.num(c)} - ${dn(-d)}`;
  return c === 0 ? dn(d) : `${dn(d)} ${c < 0 ? '-' : '+'} ${tex.num(Math.abs(c))}`;
};
/** The same in parser syntax, for answer values. */
const nthPlain = (d, c) => (d < 0 && c > 0 ? `${c}${plain.coef(d, 'n')}` : plain.poly([d, c], 'n'));
/** Terms dn + c for n = 1…count. */
const termsOf = (d, c, count = 4) => Array.from({length: count}, (_, i) => d * (i + 1) + c);
/** A list of terms as TeX: 5, 8, 11, 14, … */
const list = ts => `${ts.map(tex.num).join(', ')}, \\ldots`;
/** Ordinal suffix: 1 → st, 12 → th, 22 → nd. */
const suf = k => (k % 100 >= 11 && k % 100 <= 13 ? 'th' : ({1: 'st', 2: 'nd', 3: 'rd'}[k % 10] || 'th'));
/** "the $12$th term" style ordinal, as rich text. */
const ordT = k => `$${k}$${suf(k)}`;
const ORD = ['', 'first', 'second', 'third', 'fourth', 'fifth', 'sixth', 'seventh', 'eighth', 'ninth'];
const cap = s => s[0].toUpperCase() + s.slice(1);

/** Substitution n = k into the nth term, worked to the value: 3 × 20 + 2 = 60 + 2 = 62, or 50 − 3 × 17 = 50 − 51 = −1. */
const subWork = (d, c, k) => {
  const v = d * k + c;
  if (d < 0 && c > 0) return `${tex.num(c)} - ${-d} \\times ${k} = ${tex.num(c)} - ${tex.num(-d * k)} = ${tex.num(v)}`;
  const first = `${tex.num(d)} \\times ${k}`;
  if (c === 0) return `${first} = ${tex.num(v)}`;
  return `${first} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${tex.num(d * k)} ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${tex.num(v)}`;
};
/** Step back from the first term to the zero term: 5 − 3 = 2, or 20 + 3 = 23. */
const zeroWork = (t1, d) => `${tex.num(t1)} ${d > 0 ? '-' : '+'} ${Math.abs(d)} = ${tex.num(t1 - d)}`;
/** q and remainder r of a ÷ b as a mixed number in TeX: 32\frac{2}{3} (or just 32). */
const mixed = (a, b) => {
  const q = Math.floor(a / b), rem = a - q * b;
  return rem === 0 ? `${q}` : `${q}${tex.frac(rem, b)}`;
};

// ---- Figure helpers: matchstick, tile and table patterns, dot patterns, and "times table + constant" bars ----
/** One matchstick from p to q, shortened a little at both ends so the sticks read as separate matches. */
const stick = (p, q, color = 'orange') => {
  const g = 0.07, dx = q[0] - p[0], dy = q[1] - p[1];
  return {seg: [[p[0] + g * dx, p[1] + g * dy], [q[0] - g * dx, q[1] - g * dy]], color};
};
/** k squares in a row from matchsticks, bottom-left (x, y), side s. coded: first stick yellow, the 3 added per square blue. */
const squareSticks = (x, y, k, s, coded = false) => {
  const out = [stick([x, y], [x, y + s], coded ? 'yellow' : 'orange')];
  for (let i = 0; i < k; i++) {
    const x0 = x + i * s, x1 = x0 + s, col = coded ? 'blue' : 'orange';
    out.push(stick([x0, y + s], [x1, y + s], col), stick([x0, y], [x1, y], col), stick([x1, y], [x1, y + s], col));
  }
  return out;
};
/** k triangles in a row (alternately up and down), 2k + 1 matchsticks. */
const triangleSticks = (x, y, k, s = 1.1) => {
  const h = s * 0.866, B = j => [x + j * s, y], T = j => [x + s / 2 + j * s, y + h];
  const out = [stick(B(0), B(1)), stick(B(0), T(0)), stick(B(1), T(0))];
  for (let i = 1; i < k; i++) {
    if (i % 2) { const a = (i - 1) / 2; out.push(stick(T(a), T(a + 1)), stick(B(a + 1), T(a + 1))); }
    else { const m = i / 2; out.push(stick(B(m), B(m + 1)), stick(B(m + 1), T(m))); }
  }
  return out;
};
/** k houses in a row (square + roof), 5k + 1 matchsticks. */
const houseSticks = (x, y, k, s = 0.9) => {
  const roof = 0.5, out = [stick([x, y], [x, y + s])];
  for (let i = 0; i < k; i++) {
    const x0 = x + i * s, x1 = x0 + s, apex = [x0 + s / 2, y + s + roof];
    out.push(stick([x0, y], [x1, y]), stick([x0, y + s], [x1, y + s]), stick([x1, y], [x1, y + s]),
      stick([x0, y + s], apex), stick(apex, [x1, y + s]));
  }
  return out;
};
/** k tables in a row seating 4k + 2: tables orange, seats blue. Bounding box [x, x + 0.8 + 1.1k] × [y, y + 1.5]. */
const tableRow = (x, y, k) => {
  const w = 1.1, out = [];
  for (let i = 0; i < k; i++) {
    const x0 = x + 0.4 + i * w;
    out.push({rect: [[x0, y + 0.45], w, 0.6], color: 'orange', fill: true});
    for (const dx of [0.3, 0.8]) out.push({circle: [[x0 + dx, y + 1.33], 0.15], color: 'blue', fill: true}, {circle: [[x0 + dx, y + 0.17], 0.15], color: 'blue', fill: true});
  }
  out.push({circle: [[x + 0.17, y + 0.75], 0.15], color: 'blue', fill: true}, {circle: [[x + 0.63 + k * w, y + 0.75], 0.15], color: 'blue', fill: true});
  return out;
};
/** k orange tiles in a row with a border of blue tiles: 2k + 6 blue tiles. */
const tileRow = (x, y, k, t = 0.45) => {
  const out = [];
  for (let i = 0; i < k + 2; i++) {
    for (let j = 0; j < 3; j++) {
      const inner = j === 1 && i > 0 && i <= k;
      out.push({rect: [[x + i * t, y + j * t], t, t], color: inner ? 'orange' : 'blue', fill: true});
    }
  }
  return out;
};

// Growing patterns for questions and generators: d per new piece, c = zero term (Pattern n uses dn + c).
const PAT = {
  squares: {d: 3, c: 1, piece: 'square', thing: 'matchsticks', uses: 'uses', zero: 'the first matchstick on the left',
    intro: 'Here are the first three patterns in a sequence of squares made from matchsticks.',
    draw: (x, k) => squareSticks(x, 0, k, 1), w: k => k, h: 1},
  triangles: {d: 2, c: 1, piece: 'triangle', thing: 'matchsticks', uses: 'uses', zero: 'the first sloping matchstick',
    intro: 'Here are the first three patterns in a sequence of triangles made from matchsticks.',
    draw: (x, k) => triangleSticks(x, 0, k), w: k => 0.55 * (k + 1), h: 0.95},
  houses: {d: 5, c: 1, piece: 'house', thing: 'matchsticks', uses: 'uses', zero: 'the left-hand wall',
    intro: 'The diagram shows the first three patterns in a sequence of houses made from matchsticks.',
    draw: (x, k) => houseSticks(x, 0, k), w: k => 0.9 * k, h: 1.4},
  tiles: {d: 2, c: 6, piece: 'orange tile', thing: 'blue tiles', uses: 'has', zero: 'the two end columns of $3$',
    intro: 'Each pattern is a row of orange tiles with a border of blue tiles all the way round.',
    draw: (x, k) => tileRow(x, 0, k), w: k => 0.45 * (k + 2), h: 1.35},
  tables: {d: 4, c: 2, piece: 'table', thing: 'people', uses: 'seats', zero: 'the two end seats',
    intro: 'Tables are pushed together in a row, with seats all the way round.',
    draw: (x, k) => tableRow(x, 0, k), w: k => 0.8 + 1.1 * k, h: 1.5}
};

/** Patterns 1–3 of a PAT kind side by side, each captioned underneath (a practice-card figure). */
const patternFigure = kind => {
  const P = PAT[kind], gap = 1.4, items = [];
  let x = 0;
  for (let k = 1; k <= 3; k++) {
    items.push(...P.draw(x, k));
    const cap1 = kind === 'tables' ? `$${k}$ table${k > 1 ? 's' : ''}` : `Pattern $${k}$`;
    items.push({label: [x + P.w(k) / 2, -0.12], text: cap1, anchor: 's'});
    x += P.w(k) + gap;
  }
  const W = x - gap, view = [-0.4, W + 0.4, -0.95, P.h + 0.3];
  return {view, equal: true, aspect: Math.min(3.2, (view[1] - view[0]) / (view[3] - view[2])), items};
};

/** Dot squares (k × k) with their bottom-left dot at (x0, y0). */
const squareDots = (x0, y0, k, gap, color) => {
  const out = [];
  for (let i = 0; i < k; i++) for (let j = 0; j < k; j++) out.push({point: [x0 + i * gap, y0 + j * gap], color});
  return out;
};
/** Dot triangle with k rows (1, 2, …, k dots), centred on cx, bottom row at y0. */
const triDots = (cx, y0, k, gap, color) => {
  const out = [];
  for (let r = 1; r <= k; r++) {
    for (let i = 0; i < r; i++) out.push({point: [cx + (i - (r - 1) / 2) * gap, y0 + (k - r) * gap * 0.87], color});
  }
  return out;
};
// Dot groups for patterns 1–4: left edge of each square group, and the centre of each group.
const DOT_GAP = 0.55, DOT_X = [0, 1.4, 3.35, 5.85], DOT_CX = DOT_X.map((x, i) => x + i * DOT_GAP / 2);
const TRI = [1, 3, 6, 10];

/** Bars for the terms dn + c, n = 1…4: white outlines with the value on top and the position underneath. */
const barOutlines = (d, c) => [1, 2, 3, 4].flatMap(n => [
  {rect: [[n - 0.3, 0], 0.6, d * n + c], color: 'white'},
  {label: [n, d * n + c], text: `$${d * n + c}$`, anchor: 'n'},
  {label: [n, 0], text: `$${n}$`, anchor: 's', color: 'muted'}
]);
/** The d-times-table part of each bar, one blue block of height d per step. */
const barBlocks = d => [1, 2, 3, 4].flatMap(n => Array.from({length: n}, (_, j) => ({rect: [[n - 0.3, j * d], 0.6, d], color: 'blue', fill: true})));
/** The constant on top of each bar, in pink. */
const barTops = (d, c) => [1, 2, 3, 4].map(n => ({rect: [[n - 0.3, d * n], 0.6, c], color: 'pink', fill: true, label: `$${c}$`}));

// Video pictures: the hook's row of patterns, the exam scene's stacked patterns, and the two board tables.
const hookPattern = (x, k) => [...squareSticks(x, 0, k, 1.5), {label: [x + 0.75 * k, -0.2], text: `Pattern $${k}$`, anchor: 's'},
  {label: [x + 0.75 * k, 1.75], text: `$${3 * k + 1}$ matches`, anchor: 'n', color: 'yellow'}];
const stack = coded => [1, 2, 3].flatMap(k => squareSticks(0, 7.5 - 2.5 * k, k, 1.1, coded));
const tab3n = row => `\\begin{array}{r|cccc} n & 1 & 2 & 3 & 4 \\\\ \\hline \\cblue{3n} & \\cblue{3} & \\cblue{6} & \\cblue{9} & \\cblue{12} \\\\ ${row} \\end{array}`;
const tab7 = (n0, t0) => `\\begin{array}{r|c|cccc} n & ${n0} & 1 & 2 & 3 & 4 \\\\ \\hline \\text{term} & ${t0} & 2 & 9 & 16 & 23 \\end{array}`;

const NAMES = ['Amir', 'Bella', 'Chen', 'Dina', 'Femi', 'Grace', 'Hana', 'Ravi'];

export default {
  id: 'sequences',
  title: 'Sequences and nth terms',
  unit: 'algebra',
  tier: 'core',
  requires: ['expressions'],
  syllabus: {'0580': ['C2.7', 'E2.7'], '0607': ['C2.7', 'E2.7']},
  summary: 'Continue number patterns, recognise special sequences, and find and use the nth term of a linear sequence.',

  // ---------------------------------------------
  learn: {
    intro: 'Sequences turn up whenever something grows in equal steps: seats added row by row in a theatre, a taxi fare going up mile by mile, the matchsticks in a growing pattern. A formula for the $n$th term lets you jump straight to the $100$th term without writing out the $99$ before it.',
    sections: [
      {
        title: 'Terms and term-to-term rules',
        body: [
          'A **sequence** is a list of numbers in a definite order, and each number in it is a **term**. The **term-to-term rule** says how to get from one term to the next: ‘add $4$’, ‘subtract $3$’, ‘multiply by $2$’.',
          'To continue a sequence, find the rule by looking at the **differences** between neighbouring terms, then keep applying it. In $5, 9, 13, 17, \\ldots$ every difference is $4$, so the next two terms are $21$ and $25$.',
          'When the difference is the same every time, the sequence is **linear** and that difference is the **common difference**. A linear sequence can go down: $20, 17, 14, 11, \\ldots$ has a common difference of $-3$, and if you keep going it passes zero: $\\ldots, 5, 2, -1, -4$.'
        ],
        tip: 'Check the rule on **every** pair of terms, not just the first two: $2, 4, \\ldots$ could go on $8, 16$ (multiply by $2$) or $6, 8$ (add $2$).'
      },
      {
        title: 'Sequences to recognise',
        body: [
          'Some sequences are not linear, but you should know them on sight. **Square numbers** $1, 4, 9, 16, 25, \\ldots$ are $1^2, 2^2, 3^2, \\ldots$ and make squares of dots. **Cube numbers** $1, 8, 27, 64, 125, \\ldots$ are $1^3, 2^3, 3^3, \\ldots$',
          '**Triangular numbers** $1, 3, 6, 10, 15, \\ldots$ make triangles of dots. Each new triangle adds a row one dot longer than the last, so the differences go up by one each time: $+2, +3, +4, +5, \\ldots$',
          'Some sequences build each term from the two before it: in $1, 1, 2, 3, 5, 8, \\ldots$ each term is the sum of the previous two. Sequences can also be related to each other: $2, 5, 10, 17, \\ldots$ is one more than each square number.'
        ],
        tip: 'If the differences are not constant, look at how the differences themselves change, or compare the terms with the square and cube numbers.'
      },
      {
        title: 'The nth term of a linear sequence',
        body: [
          'The **$n$th term** is a rule that gives a term from its **position** $n$: $n = 1$ for the first term, $n = 2$ for the second, and so on. Unlike a term-to-term rule, it lets you jump straight to the $50$th term.',
          'Take $5, 8, 11, 14, \\ldots$ It goes up in $3$s, just like the $3$ times table $3, 6, 9, 12, \\ldots$, which is $3n$. Each term is $2$ more than the $3$ times table, so the $n$th term is $3n + 2$.',
          'A quick way to find the number on the end is to step back one term from the first: the term before $5$ would be $5 - 3 = 2$. This **zero term** is the value at $n = 0$, where $3n$ is zero, so it is exactly the number you add.',
          'For a decreasing sequence the difference is negative. $20, 17, 14, 11, \\ldots$ has difference $-3$ and zero term $20 + 3 = 23$, so its $n$th term is $23 - 3n$.'
        ],
        formula: 'n\\text{th term} = dn + c, \\qquad d = \\text{common difference}, \\quad c = \\text{first term} - d',
        tip: 'Always check your $n$th term with a term you know: $3n + 2$ at $n = 2$ gives $3 \\times 2 + 2 = 8$ $\\checkmark$.'
      },
      {
        title: 'Using the nth term',
        body: [
          'To find a term, **substitute** its position: the $40$th term of $3n + 2$ is $3 \\times 40 + 2 = 122$.',
          'To find which term has a given value, set the $n$th term equal to it and **solve**: $3n + 2 = 62$ gives $3n = 60$, so $n = 20$, and $62$ is the $20$th term.',
          'To decide whether a number is in the sequence at all, solve in the same way. A position must be a positive whole number, so if $n$ comes out as a fraction the number is not a term: $3n + 2 = 100$ gives $n = 32\\frac{2}{3}$, so $100$ is not in the sequence.',
          'Growing patterns work the same way. If squares of matchsticks in a row use $4, 7, 10, \\ldots$ matchsticks, each new square adds $3$ to the $1$ you start with, so Pattern $n$ uses $3n + 1$.'
        ],
        tip: 'Never round $n$ to make a number fit. $32\\frac{2}{3}$ does not mean ‘about the $33$rd term’: the $33$rd term is $101$.'
      }
    ],
    keyFacts: [
      {label: 'nth term of a linear sequence (common difference d)', tex: 'n\\text{th term} = dn + c'},
      {label: 'The number on the end is the zero term', tex: 'c = \\text{first term} - d'},
      {label: 'Is x a term? Solve, and check n is a whole number', tex: 'dn + c = x'},
      {label: 'Square numbers', tex: '1,\\ 4,\\ 9,\\ 16,\\ 25,\\ \\ldots \\quad (n^2)'},
      {label: 'Cube numbers', tex: '1,\\ 8,\\ 27,\\ 64,\\ 125,\\ \\ldots \\quad (n^3)'},
      {label: 'Triangular numbers', tex: '1,\\ 3,\\ 6,\\ 10,\\ 15,\\ \\ldots'}
    ]
  },

  // ---------------------------------------------
  examples: [
    {
      title: 'Continue a sequence',
      level: 1,
      question: 'Write down the term-to-term rule for the sequence $13, 9, 5, 1, \\ldots$ and find the next two terms.',
      steps: [
        {text: 'Find the differences between neighbouring terms. Each term is $4$ less than the one before, so the difference is $-4$ every time.', tex: '13 \\xrightarrow{-4} 9 \\xrightarrow{-4} 5 \\xrightarrow{-4} 1'},
        {text: 'The difference is the same each time, so the sequence is linear and the term-to-term rule is ‘subtract $4$’.'},
        {text: 'Keep applying the rule. The sequence does not stop at zero: subtracting $4$ from $1$ takes it below zero.', tex: '1 - 4 = -3, \\qquad -3 - 4 = -7'}
      ],
      answer: 'The rule is ‘subtract $4$’; the next two terms are $-3$ and $-7$.'
    },
    {
      title: 'Find and use the nth term',
      level: 2,
      question: 'Find an expression for the $n$th term of the sequence $8, 14, 20, 26, \\ldots$ Use it to find the $40$th term.',
      steps: [
        {text: 'The difference is $6$ each time, so the sequence goes up like the $6$ times table: the $n$th term starts with $6n$.', tex: 'd = 6 \\quad\\Rightarrow\\quad 6n'},
        {text: 'Step back one term to find the zero term: the term before $8$ would be $8 - 6 = 2$. At $n = 0$ the $6n$ part is zero, so this is the number to add.', tex: '8 - 6 = 2'},
        {text: 'Put the two parts together.', tex: 'n\\text{th term} = 6n + 2'},
        {text: 'Check with a term you know: the second term should be $14$.', tex: '6 \\times 2 + 2 = 14 \\quad \\checkmark'},
        {text: 'The $40$th term has position $n = 40$, so substitute $40$ for $n$.', tex: '6 \\times 40 + 2 = 242'}
      ],
      answer: 'The $n$th term is $6n + 2$, and the $40$th term is $242$.'
    },
    {
      title: 'Exam-style: a matchstick pattern',
      level: 3,
      question: 'The first three patterns in a sequence are made from matchsticks. Pattern $1$ is one square and uses $4$ matchsticks, Pattern $2$ is two squares in a row and uses $7$, and Pattern $3$ uses $10$. (a) Find an expression for the number of matchsticks in Pattern $n$. (b) Find the number of matchsticks in Pattern $20$. (c) Explain why no pattern uses exactly $150$ matchsticks.',
      steps: [
        {text: '(a) The numbers $4, 7, 10$ go up by $3$, because each new square needs $3$ more matchsticks (a top, a bottom and a side). So the expression starts with $3n$.', tex: 'd = 3 \\quad\\Rightarrow\\quad 3n'},
        {text: 'The zero term is $4 - 3 = 1$: the single matchstick on the left that every pattern starts with.', tex: '\\text{matchsticks in Pattern } n = 3n + 1'},
        {text: '(b) Pattern $20$ has position $n = 20$, so substitute.', tex: '3 \\times 20 + 1 = 61'},
        {text: '(c) If a pattern used $150$ matchsticks, then $3n + 1 = 150$ for its pattern number $n$. Solve it.', tex: '3n = 149 \\quad\\Rightarrow\\quad n = 49\\tfrac{2}{3}'},
        {text: 'A pattern number must be a whole number, and $49\\frac{2}{3}$ is not one. Check: Pattern $49$ uses $148$ matchsticks and Pattern $50$ uses $151$, so $150$ is skipped.'}
      ],
      answer: '(a) $3n + 1$ (b) $61$ matchsticks (c) $3n + 1 = 150$ gives $n = 49\\frac{2}{3}$, which is not a whole number, so no pattern uses exactly $150$.'
    }
  ],

  // ---------------------------------------------
  mistakes: [
    {
      wrong: 'The terms go up by $3$, so the $n$th term of $5, 8, 11, 14, \\ldots$ is $n + 3$.',
      right: 'Going up by $3$ each time means $3n$. The zero term is $5 - 3 = 2$, so the $n$th term is $3n + 2$.',
      why: 'The difference belongs in **front** of $n$. $n + 3$ goes up in ones: it gives $4, 5, 6, \\ldots$, and its second term is $5$, not $8$.'
    },
    {
      wrong: 'Using the first term as the number on the end: $5, 8, 11, 14, \\ldots$ has $n$th term $3n + 5$.',
      right: 'The number on the end is the zero term, one step before the first: $5 - 3 = 2$. So the $n$th term is $3n + 2$.',
      why: 'Test $n = 1$: $3 \\times 1 + 5 = 8$, which is the **second** term. Every term comes out one step too late.'
    },
    {
      wrong: 'Ignoring the sign for a decreasing sequence: $20, 17, 14, 11, \\ldots$ has $n$th term $3n + 17$.',
      right: 'The difference is $-3$, so the $n$th term contains $-3n$. The zero term is $20 + 3 = 23$, giving $23 - 3n$.',
      why: '$3n + 17$ gives $20, 23, 26, \\ldots$: a sequence going **up**. Check the right answer at $n = 2$: $23 - 3 \\times 2 = 17$ $\\checkmark$.'
    }
  ],

  // ---------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the next term in the sequence $4, 9, 14, 19, \\ldots$',
      answer: {type: 'number', value: 24},
      hint: 'Work out what is added to get from each term to the next.',
      solution: ['The differences are all $5$: $9 - 4 = 5$, $14 - 9 = 5$, $19 - 14 = 5$.', 'The next term is $19 + 5 = 24$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write down the next two terms of the sequence $30, 26, 22, 18, \\ldots$',
      answer: {type: 'set', values: [14, 10]},
      hint: 'The terms are going down. By how much each time?',
      solution: ['Each term is $4$ less than the one before: the term-to-term rule is ‘subtract $4$’.', '$18 - 4 = 14$ and $14 - 4 = 10$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which number comes next in the sequence $1, 8, 27, 64, \\ldots$?',
      answer: {type: 'mcq', choices: ['$125$', '$101$', '$128$', '$81$'], correct: 0,
        why: {1: 'You added the last difference, $37$, again. The differences $7, 19, 37$ are not the same, so this is not a linear sequence.',
          2: 'Doubling $64$ gives $128$, but the sequence is not doubling: $1 \\times 2$ is $2$, not $8$.',
          3: '$81 = 9^2$ is a square number. These are the cube numbers $1^3, 2^3, 3^3, 4^3$.'}},
      hint: 'Try writing each term as a number multiplied by itself, and then by itself again.',
      solution: ['$1 = 1^3$, $8 = 2^3$, $27 = 3^3$ and $64 = 4^3$: these are the cube numbers.', 'The next one is $5^3 = 5 \\times 5 \\times 5 = 125$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The $n$th term of a sequence is $4n + 3$. Find the $12$th term.',
      answer: {type: 'number', value: 51},
      hint: 'Replace $n$ with the position of the term you want.',
      solution: ['The $12$th term has $n = 12$.', '$4 \\times 12 + 3 = 48 + 3 = 51$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The $n$th term of a sequence is $5n - 2$. Write down the first three terms.',
      answer: {type: 'set', values: [3, 8, 13]},
      hint: 'The first term has $n = 1$, the second has $n = 2$, and so on.',
      solution: ['$n = 1$: $5 \\times 1 - 2 = 3$', '$n = 2$: $5 \\times 2 - 2 = 8$', '$n = 3$: $5 \\times 3 - 2 = 13$', 'The first three terms are $3, 8, 13$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The first term of a sequence is $3$. The term-to-term rule is ‘multiply by $2$, then add $1$’. Find the third term.',
      answer: {type: 'number', value: 15},
      hint: 'Apply the rule to the first term to get the second term, then apply it again.',
      solution: ['Second term: $3 \\times 2 + 1 = 7$', 'Third term: $7 \\times 2 + 1 = 15$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find an expression for the $n$th term of the sequence $3, 10, 17, 24, \\ldots$',
      answer: {type: 'expr', value: '7n-4', vars: ['n']},
      hint: 'The difference tells you the number in front of $n$. Then step back one term from the first.',
      solution: ['The difference is $7$, so the $n$th term starts with $7n$.', 'Zero term: $3 - 7 = -4$.', '$n$th term $= 7n - 4$', 'Check: $n = 2$ gives $7 \\times 2 - 4 = 10$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Which expression gives the $n$th term of the sequence $11, 8, 5, 2, \\ldots$?',
      answer: {type: 'mcq', choices: ['$14 - 3n$', '$11 - 3n$', '$3n + 8$', '$n - 3$'], correct: 0,
        why: {1: 'Check $n = 1$: $11 - 3 = 8$, which is the second term. The number on the end is the zero term, $11 + 3 = 14$.',
          2: 'The terms go down, so the difference is $-3$ and the expression needs $-3n$. $3n + 8$ gives $11, 14, 17, \\ldots$',
          3: 'The difference goes in front of $n$, not on the end: $n - 3$ gives $-2, -1, 0, \\ldots$, which goes up in ones.'}},
      hint: 'The terms decrease by $3$ each time. What does that make the number in front of $n$?',
      solution: ['The difference is $-3$, so the $n$th term contains $-3n$.', 'The zero term, one step before $11$, is $11 + 3 = 14$.', '$n$th term $= 14 - 3n$. Check: $n = 2$ gives $14 - 6 = 8$ $\\checkmark$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the $100$th term of the sequence $6, 10, 14, 18, \\ldots$',
      answer: {type: 'number', value: 402},
      hint: 'Find the $n$th term first, then substitute the position you want.',
      solution: ['The difference is $4$, so the $n$th term starts with $4n$.', 'Zero term: $6 - 4 = 2$, so the $n$th term is $4n + 2$.', '$100$th term: $4 \\times 100 + 2 = 402$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The $n$th term of a sequence is $6n - 11$. Which term of the sequence is equal to $73$?',
      answer: {type: 'number', value: 14},
      hint: 'Set the $n$th term equal to $73$ and solve for $n$.',
      solution: ['$6n - 11 = 73$', '$6n = 84$', '$n = 84 \\div 6 = 14$, so $73$ is the $14$th term.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The diagram shows the first four triangular numbers as patterns of dots. The sequence of triangular numbers begins $1, 3, 6, 10, 15, \\ldots$ Write down the next two terms.',
      figure: {view: [-0.6, 7.3, -0.95, 1.85], equal: true, aspect: 2.8, items: [
        ...[1, 2, 3, 4].flatMap(k => triDots(DOT_CX[k - 1], 0, k, DOT_GAP, 'green')),
        ...TRI.map((t, i) => ({label: [DOT_CX[i], -0.15], text: `$${t}$`, anchor: 's'}))
      ]},
      answer: {type: 'set', values: [21, 28]},
      hint: 'Look at the differences. They are not constant, but they follow a pattern: each new triangle adds a longer row.',
      solution: ['The differences are $2, 3, 4, 5$: each is one more than the last.', 'The next differences are $6$ and $7$.', '$15 + 6 = 21$, then $21 + 7 = 28$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Is $100$ a term of the sequence with $n$th term $3n + 2$?',
      answer: {type: 'mcq', choices: [
        'No: $3n + 2 = 100$ gives $n = 32\\frac{2}{3}$, which is not a whole number',
        'Yes: it is the $33$rd term, because $32\\frac{2}{3}$ rounds to $33$',
        'Yes: it is the $34$th term, because $3n = 102$',
        'No: $100$ is even, and the terms are all odd'], correct: 0,
      why: {1: 'Positions are whole numbers, so you cannot round. The $33$rd term is $3 \\times 33 + 2 = 101$, not $100$.',
        2: 'To undo $+2$ you subtract $2$: $3n = 98$, not $102$. The $34$th term is $104$.',
        3: 'The terms are $5, 8, 11, 14, \\ldots$: odd and even take turns, so being even does not rule $100$ out.'}},
      hint: 'Set $3n + 2 = 100$ and solve. What kind of number must a position be?',
      solution: ['$3n + 2 = 100$', '$3n = 98$, so $n = 98 \\div 3 = 32\\frac{2}{3}$', 'A position must be a whole number, so $100$ is not a term. (The $32$nd term is $98$ and the $33$rd is $101$.)']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Here are the first three patterns in a sequence of triangles made from matchsticks. Pattern $1$ uses $3$ matchsticks, Pattern $2$ uses $5$ and Pattern $3$ uses $7$. Which pattern uses exactly $61$ matchsticks?',
      figure: patternFigure('triangles'),
      answer: {type: 'number', value: 30},
      hint: 'Find a rule for the number of matchsticks in Pattern $n$ first: how many does each new triangle add?',
      solution: ['Each new triangle adds $2$ matchsticks, so the rule starts with $2n$; the zero term is $3 - 2 = 1$.', 'Pattern $n$ uses $2n + 1$ matchsticks.', '$2n + 1 = 61$, so $2n = 60$ and $n = 30$.', 'Pattern $30$ uses exactly $61$ matchsticks.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A café pushes tables together in a row. One table seats $6$ people, two tables seat $10$ and three tables seat $14$. A group of $47$ people arrives. What is the smallest number of tables needed so that everyone has a seat?',
      figure: patternFigure('tables'),
      answer: {type: 'number', value: 12},
      hint: 'Find a rule for the number of seats at $n$ tables. Then think about whether you round up or down.',
      solution: ['Each extra table adds $4$ seats and the zero term is $6 - 4 = 2$, so $n$ tables seat $4n + 2$ people.', '$4n + 2 = 47$ gives $4n = 45$, so $n = 11\\frac{1}{4}$.', '$11$ tables seat only $4 \\times 11 + 2 = 46$ people, which is one too few.', '$12$ tables seat $50$, so $12$ tables are needed.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The $3$rd term of a linear sequence is $17$ and the $7$th term is $37$. Find an expression for the $n$th term.',
      answer: {type: 'expr', value: '5n+2', vars: ['n']},
      hint: 'From the $3$rd term to the $7$th term is $4$ steps. How much does the sequence go up in each step?',
      solution: ['From the $3$rd term to the $7$th is $4$ steps, and the terms go up by $37 - 17 = 20$.', 'Difference: $20 \\div 4 = 5$, so the $n$th term is $5n + c$.', 'Using the $3$rd term: $5 \\times 3 + c = 17$, so $c = 2$.', '$n$th term $= 5n + 2$. Check: $5 \\times 7 + 2 = 37$ $\\checkmark$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Sequence $A$ has $n$th term $7n - 3$ and sequence $B$ has $n$th term $60 - 2n$. For one value of $n$, the $n$th terms of the two sequences are equal. Find this value of $n$.',
      answer: {type: 'number', value: 7},
      hint: 'Set the two expressions equal to each other and solve for $n$.',
      solution: ['$7n - 3 = 60 - 2n$', 'Add $2n$ and $3$ to both sides: $9n = 63$', '$n = 7$', 'Check: $7 \\times 7 - 3 = 46$ and $60 - 2 \\times 7 = 46$ $\\checkmark$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The $n$th term of a sequence is $50 - 3n$. Find the first term of the sequence that is negative.',
      answer: {type: 'number', value: -1},
      hint: 'The terms go down by $3$ each time. Find the position where they would reach zero.',
      solution: ['The terms are $47, 44, 41, \\ldots$, going down by $3$ each time.', '$50 - 3n = 0$ gives $n = 50 \\div 3 = 16\\frac{2}{3}$, so the terms cross zero between the $16$th and $17$th.', 'The $16$th term is $50 - 48 = 2$, still positive.', 'The $17$th term is $50 - 3 \\times 17 = 50 - 51 = -1$: the first negative term.']
    }
  ],

  // ---------------------------------------------
  generators: [
    {
      // Continue a sequence: linear up or down, multiplying, or differences that grow by one
      id: 'g-next', level: 1,
      make(r) {
        const kind = r.pick(['add', 'add', 'add', 'add', 'times', 'grow']), two = r.chance(0.5), I = [0, 1, 2, 3, 4, 5];
        let ts, step, rule;   // ts: six terms (four shown, two to find); step(i): working from term i to term i + 1
        if (kind === 'add') {
          const d = r.chance(0.5) ? r.int(2, 9) : -r.int(2, 8), a = d > 0 ? r.int(-6, 15) : r.int(8, 40), D = Math.abs(d);
          ts = I.map(i => a + i * d);
          step = i => `$${tex.num(ts[i])} ${d > 0 ? '+' : '-'} ${D} = ${tex.num(ts[i + 1])}$`;
          rule = `Each term is $${D}$ ${d > 0 ? 'more' : 'less'} than the one before: the term-to-term rule is ‘${d > 0 ? 'add' : 'subtract'} $${D}$’.`;
        } else if (kind === 'times') {
          const m = r.pick([2, 2, 3]), a = m === 3 ? r.int(1, 2) : r.int(1, 5);
          ts = I.map(i => a * m ** i);
          step = i => `$${tex.num(ts[i])} \\times ${m} = ${tex.num(ts[i + 1])}$`;
          rule = `Each term is $${m}$ times the one before: the term-to-term rule is ‘multiply by $${m}$’.`;
        } else {
          const g = r.int(1, 3);
          let a = r.int(1, 9);
          if (a === 2 && g === 1) a = 3;   // 2, 3, 5, 8 would also fit "add the last two terms" (next 13)
          ts = I.map(i => a + i * g + i * (i - 1) / 2);
          step = i => `Next add $${g + i}$: $${ts[i]} + ${g + i} = ${ts[i + 1]}$`;
          rule = `The differences are $${g}, ${g + 1}, ${g + 2}$: each one is $1$ more than the last.`;
        }
        return {
          level: 1, calc: false,
          prompt: `${r.pick(two ? ['Write down the next two terms of', 'Find the next two terms in'] : ['Find the next term in', 'Write down the next term of'])} the sequence $${list(ts.slice(0, 4))}$`,
          answer: two ? {type: 'set', values: [ts[4], ts[5]]} : {type: 'number', value: ts[4]},
          hint: 'Look at how you get from each term to the next. Is it the same every time, or does it change in a pattern?',
          solution: [rule, step(3), ...(two ? [step(4)] : [])]
        };
      }
    },
    {
      // Term-to-term rules: two-step rules forwards, or a one-step rule worked backwards to the first term
      id: 'g-rule', level: 1,
      make(r) {
        if (r.chance(0.3)) {
          const d = r.int(2, 9) * r.sign(), K = r.int(4, 8), D = Math.abs(d);
          const first = d > 0 ? r.int(-5, 12) : r.int(20, 60), TK = first + (K - 1) * d;
          return {
            level: 1, calc: false,
            prompt: `The term-to-term rule of a sequence is ‘${d > 0 ? 'add' : 'subtract'} $${D}$’. The ${ORD[K]} term is $${tex.num(TK)}$. Find the first term.`,
            answer: {type: 'number', value: first},
            hint: `Work backwards and undo the rule. How many steps are there from the first term to the ${ORD[K]}?`,
            solution: [`From the first term to the ${ORD[K]} is $${K - 1}$ steps of $${tex.num(d)}$: a change of $${tex.num((K - 1) * d)}$.`,
              `Undo it: $${tex.num(TK)} ${d > 0 ? '-' : '+'} ${(K - 1) * D} = ${tex.num(first)}$, so the first term is $${tex.num(first)}$.`]
          };
        }
        const m = r.pick([2, 3]), b = r.int(1, 6), add = r.chance(0.5), mulFirst = r.chance(0.6);
        const K = m === 3 && !mulFirst ? 3 : r.pick([3, 4]);
        let a = r.int(1, 6);
        const f = t => (mulFirst ? m * t + (add ? b : -b) : m * (t + (add ? b : -b)));
        // With "subtract" the rule has a fixed point; start above it so the terms grow instead of sinking below zero.
        const fixed = add ? -Infinity : (mulFirst ? b : m * b) / (m - 1);
        if (a <= fixed) a = Math.floor(fixed) + r.int(1, 3);
        const op = add ? '+' : '-';
        const show = t => (mulFirst ? `${par(t)} \\times ${m} ${op} ${b}` : `(${tex.num(t)} ${op} ${b}) \\times ${m}`);
        const rule = mulFirst ? `multiply by $${m}$, then ${add ? 'add' : 'subtract'} $${b}$` : `${add ? 'add' : 'subtract'} $${b}$, then multiply by $${m}$`;
        const lines = [];
        let t = a;
        for (let i = 2; i <= K; i++) { lines.push(`${cap(ORD[i])} term: $${show(t)} = ${tex.num(f(t))}$`); t = f(t); }
        return {
          level: 1, calc: false,
          prompt: r.pick([`The first term of a sequence is $${a}$. The term-to-term rule is ‘${rule}’. Find the ${ORD[K]} term.`,
            `A sequence starts with $${a}$. To get each new term from the one before, you ${rule}. Work out the ${ORD[K]} term.`]),
          answer: {type: 'number', value: t},
          hint: 'Apply the rule to the first term to get the second term, then keep going. Do the two steps in the order given.',
          solution: lines
        };
      }
    },
    {
      // Use a given nth term: find a term, or write down the first three terms
      id: 'g-use-nth', level: 1,
      make(r) {
        const d = r.chance(0.7) ? r.int(2, 9) : -r.int(2, 6);
        const c = d > 0 ? r.int(-9, 12) : r.int(20, 60);
        const T = nth(d, c);
        if (r.chance(0.3)) {
          const ts = termsOf(d, c, 3);
          return {
            level: 1, calc: false,
            prompt: `Write down the first three terms of the sequence with $n$th term $${T}$.`,
            answer: {type: 'set', values: ts},
            hint: 'The first term has $n = 1$, the second has $n = 2$, and the third has $n = 3$.',
            solution: [1, 2, 3].map(k => `$n = ${k}$: $${subWork(d, c, k)}$`)
          };
        }
        const k = r.int(8, 60);
        return {
          level: 1, calc: false,
          prompt: r.pick([`The $n$th term of a sequence is $${T}$. Find the ${ordT(k)} term.`,
            `A sequence has $n$th term $${T}$. Work out the value of the ${ordT(k)} term.`]),
          answer: {type: 'number', value: d * k + c},
          hint: 'Replace $n$ with the position of the term you want, then work it out.',
          solution: [`The ${ordT(k)} term has $n = ${k}$.`, `$${subWork(d, c, k)}$`]
        };
      }
    },
    {
      // Find the nth term of a linear sequence (going up or down, through negatives)
      id: 'g-find-nth', level: 2,
      make(r) {
        const d = r.chance(0.65) ? r.int(2, 9) : -r.int(2, 9);
        const c = d > 0 ? r.nonzero(-10, 12) : r.int(15, 40);
        const ts = termsOf(d, c);
        return {
          level: 2, calc: false,
          prompt: r.pick([`Find an expression for the $n$th term of the sequence $${list(ts)}$`,
            `Find the $n$th term of the sequence $${list(ts)}$`,
            `Here are the first four terms of a sequence: $${list(ts)}$ Write down an expression for the $n$th term.`]),
          answer: {type: 'expr', value: nthPlain(d, c), vars: ['n']},
          hint: d > 0 ? 'The difference between neighbouring terms is the number in front of $n$. Then step back one term from the first.'
            : 'The terms go down, so the number in front of $n$ is negative. Then step back one term from the first.',
          solution: [`The difference is $${tex.num(d)}$, so the $n$th term contains $${tex.term(d, 'n')}$.`,
            `Zero term (one step before $${tex.num(ts[0])}$): $${zeroWork(ts[0], d)}$`,
            `$n$th term $= ${nth(d, c)}$`,
            `Check: $n = 2$ gives $${subWork(d, c, 2)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Which term has a given value? (nth term given, or found first from the terms)
      id: 'g-which-term', level: 2,
      make(r) {
        const up = r.chance(0.7);
        const d = up ? r.int(2, 9) : -r.int(2, 8);
        const c = up ? r.nonzero(-9, 12) : r.int(40, 120);
        let k = up ? r.int(12, 60) : r.int(10, 40);
        if (d * k + c === 0) k++;   // a target of 0 makes the working read "60 - 0"
        const X = d * k + c, T = nth(d, c), ts = termsOf(d, c);
        const given = r.chance(0.5);
        const solve = up
          ? [`$${T} = ${tex.num(X)}$`, `$${d}n = ${tex.num(X)} ${c < 0 ? '+' : '-'} ${Math.abs(c)} = ${tex.num(X - c)}$`, `$n = ${tex.num(X - c)} \\div ${d} = ${k}$`]
          : [`$${T} = ${tex.num(X)}$`, `$${-d}n = ${c} - ${par(X)} = ${c - X}$`, `$n = ${c - X} \\div ${-d} = ${k}$`];
        return {
          level: 2, calc: false,
          prompt: given ? `The $n$th term of a sequence is $${T}$. Which term of the sequence is equal to $${tex.num(X)}$?`
            : `The sequence $${list(ts)}$ continues in the same way. Which term of the sequence is $${tex.num(X)}$?`,
          answer: {type: 'number', value: k},
          hint: given ? `Set the $n$th term equal to $${tex.num(X)}$ and solve for $n$.` : `Find the $n$th term first. Then set it equal to $${tex.num(X)}$ and solve for $n$.`,
          solution: [
            ...(given ? [] : [`The difference is $${tex.num(d)}$ and the zero term is $${zeroWork(ts[0], d)}$, so the $n$th term is $${T}$.`]),
            ...solve,
            `So $${tex.num(X)}$ is the ${ordT(k)} term.`]
        };
      }
    },
    {
      // Growing patterns in context: count for Pattern k, which pattern uses N, the largest pattern from N, or the formula
      id: 'g-pattern', level: 3,
      make(r) {
        const kind = r.pick(['squares', 'triangles', 'houses', 'tiles', 'tables']);
        const P = PAT[kind], {d, c, thing, piece, uses} = P, [t1, t2, t3] = termsOf(d, c, 3);
        const tables = kind === 'tables';
        const facts = tables ? `One table seats $${t1}$ people, two tables seat $${t2}$ and three tables seat $${t3}$.`
          : `Pattern $1$ ${uses} $${t1}$ ${thing}, Pattern $2$ ${uses} $${t2}$ and Pattern $3$ ${uses} $${t3}$.`;
        const base = tables
          ? [`Each extra table adds $${d}$ seats, so the rule starts with $${d}n$.`, `The zero term is $${t1} - ${d} = ${c}$ (${P.zero}), so $n$ tables seat $${d}n + ${c}$ people.`]
          : [`Each new ${piece} adds $${d}$ ${thing}, so the rule starts with $${d}n$.`, `The zero term is $${t1} - ${d} = ${c}$ (${P.zero}), so Pattern $n$ ${uses} $${d}n + ${c}$ ${thing}.`];
        const ask = r.pick(['count', 'which', 'most', 'formula']);
        const out = {level: 3, calc: false, figure: patternFigure(kind)};
        const pre = `${P.intro} ${facts}`;
        if (ask === 'count') {
          const k = r.int(15, 60), v = d * k + c;
          return {...out,
            prompt: `${pre} ${tables ? `How many people can sit at a row of $${k}$ tables?` : kind === 'tiles' ? `How many blue tiles are there in Pattern $${k}$?` : `How many matchsticks are needed for Pattern $${k}$?`}`,
            answer: {type: 'number', value: v},
            hint: `Find a rule for ${tables ? '$n$ tables' : 'Pattern $n$'} first: how many ${thing} does each new ${piece} add?`,
            solution: [...base, `${tables ? `$${k}$ tables` : `Pattern $${k}$`}: $${d} \\times ${k} + ${c} = ${v}$ ${thing}`]};
        }
        if (ask === 'which') {
          const k = r.int(12, 50), N = d * k + c;
          return {...out,
            prompt: `${pre} ${tables ? `How many tables are needed to seat exactly $${N}$ people?` : kind === 'tiles' ? `Which pattern has exactly $${N}$ blue tiles?` : `Which pattern uses exactly $${N}$ matchsticks?`}`,
            answer: {type: 'number', value: k},
            hint: `Find a rule for ${tables ? '$n$ tables' : 'Pattern $n$'}, set it equal to $${N}$ and solve.`,
            solution: [...base, `$${d}n + ${c} = ${N}$, so $${d}n = ${N - c}$ and $n = ${N - c} \\div ${d} = ${k}$.`,
              tables ? `$${k}$ tables seat exactly $${N}$ people.` : `Pattern $${k}$ ${uses} exactly $${N}$ ${thing}.`]};
        }
        if (ask === 'most') {
          const k = r.int(12, 45), e = r.int(1, d - 1);
          if (tables) {
            const N = d * k + c - e, n = mixed(N - c, d);
            return {...out,
              prompt: `${pre} A group of $${N}$ people arrives. What is the smallest number of tables needed so that everyone has a seat?`,
              answer: {type: 'number', value: k},
              hint: 'Find a rule for the number of seats at $n$ tables. Then decide whether to round up or down.',
              solution: [...base, `$${d}n + ${c} = ${N}$ gives $${d}n = ${N - c}$, so $n = ${n}$: not a whole number.`,
                `$${k - 1}$ tables seat only $${d * (k - 1) + c}$ people, which is too few; $${k}$ tables seat $${d * k + c}$.`,
                `So $${k}$ tables are needed.`]};
          }
          const N = d * k + c + e, name = r.pick(NAMES), n = mixed(N - c, d);
          return {...out,
            prompt: `${pre} ${name} has $${N}$ ${thing}. What is the number of the largest pattern that ${name} can make?`,
            answer: {type: 'number', value: k},
            hint: 'Find a rule for Pattern $n$ and set it equal to the number available. A pattern number must be a whole number.',
            solution: [...base, `$${d}n + ${c} = ${N}$ gives $${d}n = ${N - c}$, so $n = ${n}$: not a whole number.`,
              `Pattern $${k}$ ${uses} $${d * k + c}$ ${thing}, but Pattern $${k + 1}$ would need $${d * (k + 1) + c}$, which is more than $${N}$.`,
              `The largest pattern is Pattern $${k}$.`]};
        }
        return {...out,
          prompt: `${pre} Find an expression, in terms of $n$, for the number of ${thing} ${tables ? 'who can sit at a row of $n$ tables' : 'in Pattern $n$'}.`,
          answer: {type: 'expr', value: nthPlain(d, c), vars: ['n']},
          hint: `How many ${thing} does each new ${piece} add? That is the number in front of $n$.`,
          solution: [...base, `Check: ${tables ? '$3$ tables' : 'Pattern $3$'} gives $${d} \\times 3 + ${c} = ${t3}$ $\\checkmark$`]};
      }
    },
    {
      // Two terms of a linear sequence given: find the nth term, or a later term
      id: 'g-two-terms', level: 3,
      make(r) {
        const d = r.chance(0.65) ? r.int(2, 8) : -r.int(2, 8), p = r.int(2, 6), q = p + r.int(2, 6);
        let c = d > 0 ? r.int(-9, 15) : r.int(20, 60);
        while (d * p + c === 0 || d * q + c === 0) c++;   // neither given term is 0
        const Tp = d * p + c, Tq = d * q + c, steps = q - p, change = Tq - Tp;
        const work = [`From the ${ordT(p)} term to the ${ordT(q)} is $${steps}$ steps, and the terms change by $${tex.num(Tq)} - ${par(Tp)} = ${tex.num(change)}$.`,
          `Difference: $${tex.num(change)} \\div ${steps} = ${tex.num(d)}$, so the $n$th term is $${tex.term(d, 'n')} + c$.`,
          `Using the ${ordT(p)} term: $${tex.num(d)} \\times ${p} + c = ${tex.num(Tp)}$, so $c = ${tex.num(Tp)} - ${par(d * p)} = ${tex.num(c)}$.`,
          `$n$th term $= ${nth(d, c)}$`];
        const pre = `The ${ordT(p)} term of a linear sequence is $${tex.num(Tp)}$ and the ${ordT(q)} term is $${tex.num(Tq)}$.`;
        if (r.chance(0.6)) {
          return {
            level: 3, calc: false,
            prompt: `${pre} Find an expression for the $n$th term.`,
            answer: {type: 'expr', value: nthPlain(d, c), vars: ['n']},
            hint: `How many steps is it from the ${ordT(p)} term to the ${ordT(q)}? Share the change in value equally between them.`,
            solution: work
          };
        }
        const m = r.int(20, 50);
        return {
          level: 3, calc: false,
          prompt: `${pre} Find the ${ordT(m)} term.`,
          answer: {type: 'number', value: d * m + c},
          hint: `Find the common difference first: share the change in value equally between the steps from the ${ordT(p)} term to the ${ordT(q)}.`,
          solution: [...work, `${cap(ordT(m))} term: $${subWork(d, c, m)}$`]
        };
      }
    },
    {
      // First term beyond a target: first term over X (increasing) or the first negative term (decreasing)
      id: 'g-first-beyond', level: 3,
      make(r) {
        const up = r.chance(0.55), fromTerms = r.chance(0.5), d = up ? r.int(3, 9) : -r.int(2, 9);
        let c = up ? r.int(-6, 9) : r.int(30, 120), X = up ? r.int(100, 400) : 0;
        while ((X - c) % d === 0) { if (up) X++; else c++; }   // never land exactly on the target
        // Going down, X = 0: c − |d|n = 0 at n = c ÷ |d|.
        const D = Math.abs(d), gap = up ? X - c : c, q = Math.floor(gap / D), ts = termsOf(d, c), T = nth(d, c);
        const target = up ? `greater than $${X}$` : 'negative';
        return {
          level: 3, calc: false,
          prompt: `${fromTerms ? `A sequence begins $${list(ts)}$ and continues in the same way.` : `The $n$th term of a sequence is $${T}$.`} Find the first term of the sequence that is ${target}.`,
          answer: {type: 'number', value: d * (q + 1) + c},
          hint: `${fromTerms ? 'Find the $n$th term first. Then work' : 'Work'} out the position where it would equal $${X}$. Positions are whole numbers.`,
          solution: [
            ...(fromTerms ? [`The difference is $${d}$ and the zero term is $${zeroWork(ts[0], d)}$, so the $n$th term is $${T}$.`] : []),
            `$${T} = ${X}$ gives $${D}n = ${gap}$, so $n = ${gap} \\div ${D} = ${mixed(gap, D)}$.`,
            `The ${ordT(q)} term is $${subWork(d, c, q)}$, still ${up ? `less than $${X}$` : 'positive'}.`,
            `The ${ordT(q + 1)} term is $${subWork(d, c, q + 1)}$: the first term that is ${target}.`]
        };
      }
    }
  ],

  // ---------------------------------------------
  // Colour code: matches orange (first match yellow, the 3 added per square blue); in the bar picture the
  // d-times-table part is blue and the constant (zero term) pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-0.9, 15.6, -1.5, 2.9], equal: true},
        beats: [
          {say: 'Here\'s a pattern made from matches. Pattern one is a single square of four matches.',
            do: [{title: 'How many matches?'}, {draw: hookPattern(0, 1)}]},
          {say: 'Pattern two adds another square and uses seven matches. Pattern three uses ten.',
            do: [{draw: hookPattern(3, 2)}, {draw: hookPattern(7.5, 3)}]},
          {say: 'How many would pattern one hundred need? Drawing it would take ages: we need a formula.',
            do: [{draw: [{rect: [[12.9, 0], 2.4, 1.5], color: 'pink', dashed: true, label: '$\\ldots$'}, {label: [14.1, 1.75], text: '$?$ matches', anchor: 'n', color: 'pink'},
              {label: [14.1, -0.2], text: 'Pattern $100$', anchor: 's', color: 'pink'}]},
              {text: 'Pattern $100$: how many matches? We need a **formula**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Term-to-term rules',
        layout: 'figure',
        figure: {view: [-0.6, 20.6, -1.2, 2.8], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Write the counts in order: four, seven, ten, thirteen. That\'s a sequence, and each number is a term.',
            do: [{title: 'Term-to-term rules'}, {draw: [4, 7, 10, 13].map(x => ({point: [x, 0], color: 'yellow'}))},
              {math: '4,\\ 7,\\ 10,\\ 13,\\ \\ldots', id: 'seq'}]},
          {say: 'Each jump is three, so the term-to-term rule is add three.',
            do: [{draw: [5.5, 8.5, 11.5].map(x => ({arc: [[x, 0], 1.5, 0, 180], color: 'blue', label: '$+3$', anchor: 'n'}))},
              {replace: 'seq', math: '4 \\xrightarrow{+3} 7 \\xrightarrow{+3} 10 \\xrightarrow{+3} 13'}]},
          {say: 'Follow the rule to continue: thirteen plus three is sixteen, and then nineteen.',
            do: [{draw: [14.5, 17.5].flatMap(x => [{arc: [[x, 0], 1.5, 0, 180], color: 'green', label: '$+3$', anchor: 'n'}, {point: [x + 1.5, 0], color: 'green'}])},
              {replace: 'seq', math: '4 \\xrightarrow{+3} 7 \\xrightarrow{+3} 10 \\xrightarrow{+3} 13 \\xrightarrow{+3} \\cgreen{16} \\xrightarrow{+3} \\cgreen{19}'}]},
          {say: 'The jumps are all the same, so this is a linear sequence with a common difference of three.',
            do: [{replace: 'seq', text: 'Same jump every time: a **linear** sequence with **common difference** $3$.'}]},
          {say: 'Rules can also subtract or multiply: twenty, seventeen, fourteen subtracts three, and three, six, twelve doubles.',
            do: [{replace: 'seq', math: '20,\\ 17,\\ 14,\\ \\ldots \\ \\ (\\text{subtract } 3) \\qquad\\quad 3,\\ 6,\\ 12,\\ \\ldots \\ \\ (\\text{multiply by } 2)'}]}
        ]
      },
      {
        chapter: 'Special sequences',
        layout: 'figure',
        figure: {view: [-3.6, 8.0, -1.1, 5.2], equal: true},
        beats: [
          {say: 'Some sequences aren\'t linear. Square numbers, one, four, nine, sixteen, make squares of dots.',
            do: [{title: 'Sequences to know by sight'},
              {draw: [...[1, 2, 3, 4].flatMap(k => squareDots(DOT_X[k - 1], 3, k, DOT_GAP, 'blue')),
                ...[1, 4, 9, 16].map((t, i) => ({label: [DOT_CX[i], 2.8], text: `$${t}$`, anchor: 's'})),
                {label: [-0.8, 3.8], text: 'square', anchor: 'w', color: 'blue'}]},
              {math: '1,\\ 4,\\ 9,\\ 16,\\ \\ldots \\qquad (1^2,\\ 2^2,\\ 3^2,\\ 4^2)', id: 's'}]},
          {say: 'Triangular numbers, one, three, six, ten, make triangles. Each row is one dot longer, so the differences grow: two, three, four.',
            do: [{draw: [...[1, 2, 3, 4].flatMap(k => triDots(DOT_CX[k - 1], 0, k, DOT_GAP, 'green')),
                ...TRI.map((t, i) => ({label: [DOT_CX[i], -0.2], text: `$${t}$`, anchor: 's'})),
                {label: [-0.8, 0.7], text: 'triangular', anchor: 'w', color: 'green'}]},
              {replace: 's', math: '1 \\xrightarrow{+2} 3 \\xrightarrow{+3} 6 \\xrightarrow{+4} 10 \\xrightarrow{+5} 15'}]},
          {say: 'And the cube numbers: one, eight, twenty seven, sixty four. Learn all three families by sight.',
            do: [{replace: 's', math: '\\text{cubes: } 1,\\ 8,\\ 27,\\ 64,\\ \\ldots \\qquad (1^3,\\ 2^3,\\ 3^3,\\ 4^3)'}]}
        ]
      },
      {
        chapter: 'The nth term',
        layout: 'split',
        figure: {view: [0.25, 4.75, -2.8, 16.2]},
        beats: [
          {say: 'Now a rule for any term. Take five, eight, eleven, fourteen, going up by three each time.',
            do: [{title: 'The nth term'}, {math: '5 \\xrightarrow{+3} 8 \\xrightarrow{+3} 11 \\xrightarrow{+3} 14', id: 'seq'},
              {draw: [...barOutlines(3, 2), {label: [2.5, -2.1], text: 'position $n$', color: 'muted'}]}]},
          {say: 'Going up in threes is like the three times table: three, six, nine, twelve. We write that as three n.',
            do: [{math: tab3n('\\phantom{3n + 2} & \\phantom{5} & \\phantom{8} & \\phantom{11} & \\phantom{14}'), id: 'tab'}, {draw: barBlocks(3)}]},
          {say: 'Every term is two more than the three times table: the pink piece on top of each bar.',
            do: [{replace: 'tab', math: tab3n('\\cblue{3n} + \\cpink{2} & 5 & 8 & 11 & 14')}, {draw: barTops(3, 2)}]},
          {say: 'So the nth term is three n plus two. n is the position: one for the first term, two for the second.',
            do: [{math: 'n\\text{th term} = \\cblue{3n} + \\cpink{2}', id: 'rule'}, {box: 'rule'}]},
          {say: 'Check with the second term: three times two, plus two, is eight. Correct.',
            do: [{math: 'n = 2\\text{:}\\quad 3 \\times 2 + 2 = 8 \\ \\checkmark', id: 'chk'}]},
          {say: 'So the hundredth term is three times one hundred, plus two: three hundred and two. No list needed.',
            do: [{math: 'n = 100\\text{:}\\quad 3 \\times 100 + 2 = 302', id: 'big'}, {box: 'big'}]}
        ]
      },
      {
        chapter: 'The method',
        layout: 'board',
        beats: [
          {say: 'Here\'s the method in three steps. Find the nth term of two, nine, sixteen, twenty three.',
            do: [{title: 'Finding the nth term'}, {math: tab7('\\phantom{0}', '\\phantom{-5}'), id: 'tab'}]},
          {say: 'Step one: find the difference. It\'s seven, so the nth term starts with seven n.',
            do: [{math: 'd = 7 \\quad\\Rightarrow\\quad \\cblue{7n}', id: 'd', note: 'step 1: the difference'}]},
          {say: 'Step two: step back one term from the first. Two minus seven is minus five. That\'s the zero term.',
            do: [{replace: 'tab', math: tab7('\\cpink{0}', '\\cpink{-5}')},
              {math: '2 - 7 = \\cpink{-5}', id: 'z', note: 'step 2: the zero term'}]},
          {say: 'At n equals zero, seven n is zero, so the zero term is the number on the end: seven n minus five.',
            do: [{math: 'n\\text{th term} = \\cblue{7n} \\cpink{- 5}', id: 'rule'}, {box: 'rule'}]},
          {say: 'Step three: check. Seven times three is twenty one, minus five is sixteen: the third term. Correct.',
            do: [{math: '7 \\times 3 - 5 = 16 \\ \\checkmark', id: 'chk', note: 'step 3: check'}]},
          {say: 'Your turn. Find the nth term of six, ten, fourteen, eighteen.',
            do: [{clear: 'board'}, {math: '6,\\ 10,\\ 14,\\ 18,\\ \\ldots', id: 'tq'}, {try: 'Find the $n$th term of $6, 10, 14, 18, \\ldots$', seconds: 7}]},
          {say: 'The difference is four, and the zero term is six minus four, two. So the nth term is four n plus two.',
            do: [{answer: '$d = 4$, zero term $6 - 4 = 2$, so the $n$th term is $4n + 2$.'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Sequences can go down. Twenty, seventeen, fourteen, eleven has a difference of minus three.',
            do: [{title: 'Common mistakes'}, {math: '20 \\xrightarrow{-3} 17 \\xrightarrow{-3} 14 \\xrightarrow{-3} 11', id: 'seq'}]},
          {say: 'A common slip is three n plus seventeen. But that gives twenty, twenty three, twenty six. It goes up!',
            do: [{math: '3n + 17\\text{:}\\quad 20,\\ 23,\\ 26,\\ \\ldots', id: 'w1', note: 'wrong: this goes **up**'}, {strike: 'w1'}]},
          {say: 'Going down in threes means minus three n, and the zero term is twenty plus three: twenty three.',
            do: [{math: '\\cblue{-3n}, \\qquad \\text{zero term} = 20 + 3 = \\cpink{23}', id: 'fix'}]},
          {say: 'So the nth term is twenty three minus three n. Check: twenty three minus six is seventeen.',
            do: [{math: 'n\\text{th term} = 23 - 3n', id: 'rule', note: 'check: $23 - 6 = 17$'}, {box: 'rule'}]},
          {say: 'Two more traps, with five, eight, eleven. n plus three goes up in ones, not threes: four, five, six.',
            do: [{clear: 'board'}, {math: '5,\\ 8,\\ 11,\\ \\ldots', id: 'seq2'},
              {math: 'n + 3\\text{:}\\quad 4,\\ 5,\\ 6,\\ \\ldots', id: 'w2', note: 'wrong: up in **ones**'}, {strike: 'w2'}]},
          {say: 'And three n plus five starts at eight, one term too late. The number on the end is the zero term, two.',
            do: [{math: '3n + 5\\text{:}\\quad 8,\\ 11,\\ 14,\\ \\ldots', id: 'w3', note: 'wrong: one term too late'}, {strike: 'w3'},
              {math: 'n\\text{th term} = 3n + 2', id: 'ok', note: 'zero term $5 - 3 = 2$'}, {box: 'ok'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.5, 4.6, -1.0, 6.4], equal: true},
        beats: [
          {say: 'Exam style. Here are three patterns of matches. Find an expression for the number of matches in pattern n.',
            do: [{title: 'Exam-style'},
              {draw: [...stack(false), ...[1, 2, 3].map(k => ({label: [0, 7.3 - 2.5 * k], text: `Pattern $${k}$`, anchor: 'se'}))]},
              {text: 'Find an expression for the number of matches in Pattern $n$.', id: 'task'}]},
          {say: 'Count them: four, seven, ten. Up by three, so three n, and the zero term is four minus three: one.',
            do: [{draw: [{label: [1.45, 5.55], text: '$\\huge 4$', anchor: 'e', color: 'yellow'}, {label: [2.55, 3.05], text: '$\\huge 7$', anchor: 'e', color: 'yellow'}, {label: [3.65, 0.55], text: '$\\huge 10$', anchor: 'e', color: 'yellow'}]},
              {math: '4,\\ 7,\\ 10 \\quad\\Rightarrow\\quad 3n + 1', id: 'rule', note: 'zero term $4 - 3 = 1$'}, {box: 'rule'}]},
          {say: 'The picture shows why: one yellow match to start, then three blue matches for every square.',
            do: [{draw: stack(true)},
              {math: '\\cblue{3n} + \\cyellow{1}', id: 'why', note: '$3$ per square, plus the first match'}]},
          {say: 'So pattern one hundred, our first question, needs three hundred and one matches.',
            do: [{math: '3 \\times 100 + 1 = 301', id: 'p100'}, {box: 'p100'}]},
          {say: 'Part b: can a pattern use exactly one hundred and fifty matches? Set three n plus one equal to it.',
            do: [{clear: 'board'}, {text: '(b) Can a pattern use exactly $150$ matches?', id: 'b'}, {math: '3n + 1 = 150', id: 'eq'}]},
          {say: 'Then three n is one hundred and forty nine, so n is forty nine point six six six. Not whole, so no.',
            do: [{math: '3n = 149 \\quad\\Rightarrow\\quad n = 49.666\\ldots', id: 'n'}, {text: 'Not a whole number, so **no** pattern uses exactly $150$.', id: 'no', tone: 'warn'}]},
          {say: 'Your turn. Which pattern uses exactly one hundred matches?',
            do: [{clear: 'board'}, {text: 'Pattern $n$ uses $3n + 1$ matches.', id: 'given'}, {try: 'Which pattern uses exactly $100$ matches?', seconds: 7}]},
          {say: 'Three n plus one is one hundred, so three n is ninety nine and n is thirty three: pattern thirty three.',
            do: [{answer: '$3n + 1 = 100$, so $3n = 99$ and $n = 33$: Pattern $33$.'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [0.25, 4.75, -2.2, 16.2]},
        beats: [
          {say: 'To recap: the difference goes in front of n. Step back one term for the zero term, then check.',
            do: [{title: 'Recap'},
              {list: ['The difference $d$ gives the $dn$ part', 'Step back one term: the zero term goes on the end', 'Check with a term you know']},
              {draw: [...barOutlines(3, 2), ...barBlocks(3), ...barTops(3, 2)]}]},
          {say: 'To test a number, set the nth term equal to it and solve: n must be a whole number.',
            do: [{math: '3n + 2 = 100 \\Rightarrow n = 32\\tfrac{2}{3}', id: 't', note: 'not whole: $100$ is not a term'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
