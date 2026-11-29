// Index laws in algebra (0580/0607 Core C2.4): positive, zero and negative
// whole-number indices on letters; multiplying, dividing and raising terms with numbers and several letters to a power;
// finding an unknown index (2^x = 32, x^5 × x^n = x^12). Fractional indices and equations such as 5^(x+1) = 25^x are
// Extended (E2.4) and live in `number-indices`; the index laws for numbers alone are in `powers`.
import {tex, plain, factors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be raised or combined: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** A letter to a power in TeX: index 1 is hidden. */
const pw = (v, k) => (k === 1 ? v : `${v}^{${k}}`);
/** A term c·v^k·w^j… in TeX from [[letter, index], …]; index 0 drops the letter, 1 and −1 coefficients hide. */
const mono = (c, parts) => {
  const lets = parts.filter(([, k]) => k !== 0).map(([v, k]) => pw(v, k)).join('');
  if (!lets) return tex.num(c);
  return (c === 1 ? '' : c === -1 ? '-' : tex.num(c)) + lets;
};
/** The same term in parser syntax for answer values, e.g. 3a^(-2)b^(5). */
const monoPlain = (c, parts) => {
  const lets = parts.filter(([, k]) => k !== 0).map(([v, k]) => (k === 1 ? v : `${v}^(${k})`)).join('');
  if (!lets) return plain.num(c);
  return (c === 1 ? '' : c === -1 ? '-' : plain.num(c)) + lets;
};
/** The term with negative indices moved underneath: 3a^{-2}b → \dfrac{3b}{a^2}. */
const fracForm = (c, parts) => {
  const top = parts.filter(([, k]) => k > 0), bot = parts.filter(([, k]) => k < 0).map(([v, k]) => [v, -k]);
  if (!bot.length) return mono(c, parts);
  const num = top.length ? mono(Math.abs(c), top) : tex.num(Math.abs(c));
  return `${c < 0 ? '-' : ''}\\dfrac{${num}}{${mono(1, bot)}}`;
};
const hasNeg = parts => parts.some(([, k]) => k < 0);
/** "Its fraction form" line for a solution, only when the answer has a negative index. */
const alsoFrac = (c, parts) => (hasNeg(parts) ? [`This can also be written as $${fracForm(c, parts)}$.`] : []);

const LETTER_PAIRS = [['x', 'y'], ['a', 'b'], ['p', 'q'], ['m', 'n']];

// Practice-card figures ------------------------------------------------------------------------------
/** A shaded rectangle (drawing units, not to scale) with a label under it and one to its right. */
const rectFigure = (w, h, bottom, side, inside) => ({
  view: [-0.5, w + 3.6, -1.3, h + 0.5], equal: true,
  items: [
    {rect: [[0, 0], w, h], color: 'blue', fill: true, ...(inside ? {label: inside} : {})},
    {label: [w / 2, -0.15], text: bottom, anchor: 's'},
    {label: [w + 0.2, h / 2], text: side, anchor: 'e'}
  ]
});
/** A cuboid in oblique projection, front face w × h, depth d, with labels on three edges. */
const cuboidFigure = (w, h, d, along, up, back) => ({
  view: [-1.2, w + d + 2.6, -1.1, h + d + 0.4], equal: true,
  items: [
    {poly: [[0, 0], [w, 0], [w, h], [0, h]], color: 'blue', fill: true},
    {poly: [[0, h], [w, h], [w + d, h + d], [d, h + d]], color: 'blue', fill: true},
    {poly: [[w, 0], [w + d, d], [w + d, h + d], [w, h]], color: 'blue', fill: true},
    {label: [w / 2, -0.1], text: along, anchor: 's'},
    ...(up ? [{label: [-0.15, h / 2], text: up, anchor: 'w'}] : []),
    ...(back ? [{label: [w + d / 2 + 0.2, d / 2], text: back, anchor: 'se'}] : [])
  ]
});

// Video helpers --------------------------------------------------------------------------------------
/** A square tile with a label in it (an x, an a, or a number), the label set a little larger than normal. */
const tile = (x, y, text, color, s, id) => ({rect: [[x, y], s, s], color, fill: true, label: text.replace(/^\$/, '$\\large '), ...(id ? {id} : {})});
/** A row of tiles from x0, `step` apart: list of [text, colour]. */
const tileRow = (x0, y, list, step, s, idp) => list.map(([t, c], i) => tile(x0 + i * step, y, t, c, s, idp ? `${idp}${i}` : undefined));
/** n letter tiles in one colour. */
const lettersRow = (x0, y, n, v, color, step, s, idp) => tileRow(x0, y, Array.from({length: n}, () => [`$${v}$`, color]), step, s, idp);
/** A cancelling slash across a tile at (x, y). */
const slash = (x, y, s) => ({seg: [[x + 0.1 * s, y + 0.1 * s], [x + 0.9 * s, y + 0.9 * s]], color: 'yellow'});
/** Slashes across tiles at the given x positions in one row. */
const slashes = (xs, y, s) => xs.map(x => slash(x, y, s));
/** Bars for the "unknown index" scene: [label TeX, value TeX, height] at x = 1 + 2i. */
const powerBars = (list, from, idp) => list.slice(from).flatMap(([lab, val, h], j) => {
  const i = from + j, cx = 1 + 2 * i;
  return [{rect: [[cx - 0.6, 0], 1.2, h], id: `${idp}${i}`, color: 'blue', fill: true},
    {label: [cx, -0.05], text: lab, anchor: 's'}, {label: [cx, h + 0.05], text: val, anchor: 'n', color: 'yellow'}];
});
const TWOS = [['$2^1$', '$2$', 0.2], ['$2^2$', '$4$', 0.4], ['$2^3$', '$8$', 0.8], ['$2^4$', '$16$', 1.6], ['$2^5$', '$32$', 3.2]];
const THREES = [['$3^2$', '$9$', 3.2], ['$3^1$', '$3$', 2.1], ['$3^0$', '$1$', 1.4], ['$3^{-1}$', '$\\tfrac{1}{3}$', 0.9], ['$3^{-2}$', '$\\tfrac{1}{9}$', 0.55]];
/** "÷3" labels between consecutive THREES bars (heights are schematic, not to scale). */
const divThree = idp => [0, 1, 2, 3].map(i => ({label: [2 + 2 * i, 3.55], text: '$\\div 3$', color: 'yellow', id: `${idp}d${i}`}));

// Generator data -------------------------------------------------------------------------------------
/** Whole-number index ranges with friendly values b^t for "find the index" generators. */
const SOLVE_RANGE = {2: [-5, 9], 3: [-4, 6], 5: [-3, 4], 10: [-3, 5]};
/** b^t as TeX: a whole number, or 1 over one for a negative t. */
const powVal = (b, t) => (t >= 0 ? tex.num(b ** t) : `\\dfrac{1}{${tex.num(b ** -t)}}`);

export default {
  id: 'algebra-indices',
  title: 'Index laws in algebra',
  unit: 'algebra',
  tier: 'core',
  requires: ['powers', 'expressions'],
  syllabus: {'0580': ['C2.4'], '0607': ['C2.4']},
  summary: 'Simplify products, quotients and powers of algebraic terms with the index laws, including zero and negative indices, and find an unknown index.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Index laws turn long products such as $x \\times x \\times x \\times x \\times x$ into $x^5$, and tidy $\\dfrac{12a^5}{3a^2}$ into $4a^3$ in one line. You need them whenever you simplify a formula for an area or a volume, solve an equation such as $2^x = 32$, and later all through A Level algebra and calculus.',
    sections: [
      {
        title: 'Multiplying and dividing terms',
        body: [
          'An index counts how many copies of a letter are multiplied together: $x^3 = x \\times x \\times x$. So $x^3 \\times x^4$ is three $x$s times four more $x$s, which is seven $x$s: $x^3 \\times x^4 = x^{3 + 4} = x^7$. When you **multiply** powers of the same letter, **add** the indices.',
          'With numbers in front, remember that multiplying can be done in any order. Multiply the numbers, then add the indices of each letter: $3x^2 \\times 4x^5 = (3 \\times 4) \\times x^{2 + 5} = 12x^7$. Different letters are dealt with separately, and a letter on its own has index $1$: $2a^3b \\times 5ab^4 = 10a^4b^5$.',
          'Dividing is cancelling. In $\\dfrac{12a^5}{3a^2}$, the two $a$s on the bottom cancel two of the five on top, leaving $a^3$, and $12 \\div 3 = 4$. So $12a^5 \\div 3a^2 = 4a^3$: **divide** the numbers and **subtract** the indices.'
        ],
        formula: 'x^m \\times x^n = x^{m + n} \\qquad x^m \\div x^n = x^{m - n}',
        tip: 'The laws only work for the same letter, and only when multiplying or dividing. $x^2 \\times y^3$ stays as $x^2y^3$, and $x^2 + x^3$ cannot be simplified at all.'
      },
      {
        title: 'Zero and negative indices',
        body: [
          'What if everything cancels? $\\dfrac{x^3}{x^3} = 1$, but subtracting the indices gives $x^{3 - 3} = x^0$. So $x^0 = 1$ for any $x$ except $0$. In $7x^0$ only the $x$ has the index, so $7x^0 = 7 \\times 1 = 7$.',
          'What if there are more on the bottom? $\\dfrac{x^2}{x^5}$ cancels to $\\dfrac{1}{x^3}$, and subtracting gives $x^{2 - 5} = x^{-3}$. So a **negative index** means "one over": $x^{-3} = \\dfrac{1}{x^3}$. It makes a reciprocal, never a negative number: $2^{-3} = \\dfrac{1}{8}$.',
          'An index belongs only to the thing it touches. $5x^{-2} = \\dfrac{5}{x^2}$, because only the $x$ is raised to the power $-2$. But $(5x)^{-2} = \\dfrac{1}{(5x)^2} = \\dfrac{1}{25x^2}$.',
          'The laws work in the same way with negative indices, as long as you take care with the signs: $12a^5 \\div 3a^{-2} = 4a^{5 - (-2)} = 4a^7$.'
        ],
        formula: 'x^0 = 1 \\qquad x^{-n} = \\dfrac{1}{x^n}',
        tip: 'Subtracting a negative index adds: $5 - (-2) = 7$. Write the subtraction out in full, brackets and all, before you work it out.'
      },
      {
        title: 'Powers of brackets',
        body: [
          '$(x^3)^2$ means $x^3 \\times x^3 = x^6$: two lots of three $x$s. A **power of a power** multiplies the indices: $(x^m)^n = x^{mn}$.',
          'When the bracket holds a number and letters, **everything** inside is raised to the power: $(5x^3)^2 = 5x^3 \\times 5x^3 = 25x^6$. Square the $5$ as well as multiplying the index.',
          'Negative numbers need care: an odd power of a negative number is negative, and an even power is positive. So $(-2x^2y)^3 = (-2)^3x^6y^3 = -8x^6y^3$, but $(-3x)^2 = 9x^2$.'
        ],
        formula: '(ax^m)^n = a^n x^{mn}',
        tip: 'Deal with the number first: in $(3x^2)^3$ the $3$ becomes $3^3 = 27$, not $3$ and not $9$.'
      },
      {
        title: 'Finding an unknown index',
        body: [
          'To solve $2^x = 32$, write $32$ as a power of $2$: $2, 4, 8, 16, 32$ is five $2$s multiplied, so $32 = 2^5$ and $x = 5$.',
          'A fraction gives a negative index: $3^x = \\dfrac{1}{9}$ means $3^x = \\dfrac{1}{3^2} = 3^{-2}$, so $x = -2$. And $5^x = 1$ gives $x = 0$.',
          'With letters, use the laws to write one side as a single power, then match the indices. If $x^5 \\times x^n = x^{12}$, then $5 + n = 12$, so $n = 7$.'
        ],
        formula: 'a^p = a^q \\quad\\Rightarrow\\quad p = q',
        tip: 'Know the first few powers of $2$, $3$, $5$ and $10$ by heart: they come up again and again.'
      }
    ],
    keyFacts: [
      {label: 'Multiplying terms: multiply the numbers, add the indices', tex: 'ax^m \\times bx^n = abx^{m + n}'},
      {label: 'Dividing terms: divide the numbers, subtract the indices', tex: 'ax^m \\div bx^n = \\dfrac{a}{b}x^{m - n}'},
      {label: 'A power of a power', tex: '(x^m)^n = x^{mn}'},
      {label: 'A power of a bracket: every factor is raised', tex: '(ax^m)^n = a^n x^{mn}'},
      {label: 'Zero and negative indices', tex: 'x^0 = 1, \\quad x^{-n} = \\dfrac{1}{x^n}'},
      {label: 'An index belongs only to its own base', tex: '5x^{-2} = \\dfrac{5}{x^2}, \\quad (5x)^{-2} = \\dfrac{1}{25x^2}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Multiplying terms',
      level: 1,
      question: 'Simplify $2a^3b \\times 5ab^4$.',
      steps: [
        {text: 'Multiplication can be done in any order, so group the numbers together and each letter together.', tex: '2a^3b \\times 5ab^4 = (2 \\times 5) \\times (a^3 \\times a) \\times (b \\times b^4)'},
        {text: 'The numbers multiply as usual.', tex: '2 \\times 5 = 10'},
        {text: 'Same letter, multiplying: add the indices. A letter on its own has index $1$, so $a = a^1$ and $b = b^1$.', tex: 'a^{3 + 1} = a^4, \\qquad b^{1 + 4} = b^5'},
        {text: 'Put the pieces back together. Count to check: there are four $a$s and five $b$s in the question, and the same in the answer.', tex: '2a^3b \\times 5ab^4 = 10a^4b^5'}
      ],
      answer: '$10a^4b^5$'
    },
    {
      title: 'Dividing with a negative index',
      level: 2,
      question: 'Simplify $12a^5 \\div 3a^{-2}$.',
      steps: [
        {text: 'Write the division as a fraction, so the numbers and the letters can be dealt with separately.', tex: '12a^5 \\div 3a^{-2} = \\dfrac{12a^5}{3a^{-2}}'},
        {text: 'Divide the numbers.', tex: '12 \\div 3 = 4'},
        {text: 'Same letter, dividing: subtract the indices. Subtracting $-2$ is the same as adding $2$.', tex: 'a^{5 - (-2)} = a^{5 + 2} = a^7'},
        {text: 'Check another way: $a^{-2} = \\dfrac{1}{a^2}$, and dividing by $\\dfrac{1}{a^2}$ is the same as multiplying by $a^2$. Then $a^5 \\times a^2 = a^7$ too.', tex: '12a^5 \\div 3a^{-2} = 4a^7'}
      ],
      answer: '$4a^7$'
    },
    {
      title: 'Exam-style: simplify, then solve',
      level: 3,
      question: '(a) Simplify $\\dfrac{(2x^3)^4}{8x^5}$. (b) Find the value of $p$ when $2^p = \\dfrac{1}{8}$.',
      steps: [
        {text: '(a) Work out the top first. The power $4$ applies to everything in the bracket: the $2$ and the $x^3$.', tex: '(2x^3)^4 = 2^4 \\times x^{3 \\times 4} = 16x^{12}'},
        {text: 'Now divide: divide the numbers and subtract the indices.', tex: '\\dfrac{16x^{12}}{8x^5} = 2x^{12 - 5} = 2x^7'},
        {text: 'Check with $x = 2$: the top is $(2 \\times 8)^4 = 16^4 = 65\\,536$ and the bottom is $8 \\times 32 = 256$. Then $65\\,536 \\div 256 = 256$, and $2 \\times 2^7 = 256$ as well.'},
        {text: '(b) A fraction with $1$ on top means a negative index. Write $8$ as a power of $2$.', tex: '\\dfrac{1}{8} = \\dfrac{1}{2^3} = 2^{-3}'},
        {text: 'The bases are the same, so the indices must be equal.', tex: '2^p = 2^{-3} \\quad\\Rightarrow\\quad p = -3'}
      ],
      answer: '(a) $2x^7$ (b) $p = -3$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Multiplying the indices when multiplying terms: $x^3 \\times x^4 = x^{12}$.',
      right: 'Add the indices: $x^3 \\times x^4 = x^{3 + 4} = x^7$.',
      why: '$x^3 \\times x^4$ is three $x$s times four $x$s: seven $x$s, not twelve. Test with $x = 2$: $2^3 \\times 2^4 = 8 \\times 16 = 128 = 2^7$, but $2^{12} = 4096$. Multiply the indices only for a power of a power, such as $(x^3)^4 = x^{12}$.'
    },
    {
      wrong: 'Forgetting to raise the number in a bracket: $(3x^2)^3 = 3x^6$.',
      right: 'Every factor in the bracket is cubed: $(3x^2)^3 = 3^3x^6 = 27x^6$.',
      why: '$(3x^2)^3$ means $3x^2 \\times 3x^2 \\times 3x^2$, so the $3$ is multiplied three times too. Test with $x = 1$: $(3 \\times 1)^3 = 27$, not $3$.'
    },
    {
      wrong: 'Treating a negative index as a negative number, or putting the wrong part underneath: $x^{-2} = -x^2$, or $5x^{-2} = \\dfrac{1}{5x^2}$.',
      right: 'A negative index means "one over", and it belongs only to its own base: $x^{-2} = \\dfrac{1}{x^2}$ and $5x^{-2} = \\dfrac{5}{x^2}$.',
      why: 'Test with $x = 3$: $3^{-2} = \\dfrac{1}{9}$, not $-9$. In $5x^{-2}$ only the $x$ is raised to the power $-2$, so the $5$ stays on top.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Simplify $x^4 \\times x^5$.',
      answer: {type: 'expr', value: 'x^9', vars: ['x']},
      hint: 'Same letter, multiplying: how many $x$s are multiplied together altogether?',
      solution: ['$x^4 \\times x^5$ is four $x$s times five more $x$s.', 'Same letter, multiplying: add the indices. $x^{4 + 5} = x^9$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Simplify $y^8 \\div y^3$.',
      answer: {type: 'expr', value: 'y^5', vars: ['y']},
      hint: 'Write it as a fraction: the three $y$s on the bottom cancel three of the $y$s on top.',
      solution: ['Same letter, dividing: subtract the indices.', '$y^8 \\div y^3 = y^{8 - 3} = y^5$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Simplify $(m^3)^4$.',
      answer: {type: 'expr', value: 'm^12', vars: ['m']},
      hint: '$(m^3)^4$ means $m^3 \\times m^3 \\times m^3 \\times m^3$.',
      solution: ['$(m^3)^4 = m^3 \\times m^3 \\times m^3 \\times m^3 = m^{3 + 3 + 3 + 3}$', 'A power of a power: multiply the indices. $m^{3 \\times 4} = m^{12}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Simplify $4a^3 \\times 5a^2$.',
      answer: {type: 'expr', value: '20a^5', vars: ['a']},
      hint: 'Multiply the numbers first. Then deal with the $a$s: same letter, multiplying.',
      solution: ['Numbers: $4 \\times 5 = 20$.', 'Letters: $a^3 \\times a^2 = a^{3 + 2} = a^5$.', 'So $4a^3 \\times 5a^2 = 20a^5$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Which of these simplifies to $x^5$?',
      answer: {type: 'mcq', choices: ['$x^2 \\times x^3$', '$x^2 + x^3$', '$x^{10} \\div x^2$', '$(x^2)^3$'], correct: 0,
        why: {1: 'The index laws are for multiplying and dividing. $x^2 + x^3$ is an $x^2$ term plus an $x^3$ term: it cannot be simplified.',
          2: 'Dividing subtracts the indices: $x^{10} \\div x^2 = x^{10 - 2} = x^8$. The indices are not divided.',
          3: 'A power of a power multiplies the indices: $(x^2)^3 = x^{2 \\times 3} = x^6$.'}},
      hint: 'Work each one out: multiplying adds the indices, dividing subtracts them, and adding terms does not combine them at all.',
      solution: ['$x^2 \\times x^3 = x^{2 + 3} = x^5$', 'The others: $x^2 + x^3$ cannot be simplified, $x^{10} \\div x^2 = x^8$ and $(x^2)^3 = x^6$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Simplify $7x^0$, where $x \\neq 0$.',
      answer: {type: 'mcq', choices: ['$7$', '$0$', '$1$', '$7x$'], correct: 0,
        why: {1: 'Any non-zero number to the power zero is $1$, not $0$. So $x^0 = 1$ and $7x^0 = 7 \\times 1$.',
          2: 'The index $0$ belongs to the $x$ only. $x^0 = 1$, but the $7$ is still there: $7 \\times 1 = 7$.',
          3: '$x^0$ is not $x$. It is $x^1$ that equals $x$; $x^0 = 1$.'}},
      hint: 'Which part does the index $0$ belong to? And what is $x^3 \\div x^3$?',
      solution: ['$x^0 = 1$ for any $x \\neq 0$: for example $x^3 \\div x^3 = x^0$, and anything divided by itself is $1$.', '$7x^0 = 7 \\times 1 = 7$']
    },
    {
      id: 'q7', level: 1, calc: false,
      prompt: 'Which of these is equal to $x^{-3}$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{1}{x^3}$', '$-x^3$', '$-3x$', '$\\dfrac{1}{3x}$'], correct: 0,
        why: {1: 'A negative index does not make the answer negative. It means "one over": with $x = 2$, $2^{-3} = \\frac{1}{8}$, not $-8$.',
          2: 'An index is not a multiplier: $x^{-3}$ is not $-3 \\times x$.',
          3: '"One over" is right, but $x^3$ means $x \\times x \\times x$, not $3x$.'}},
      hint: 'A negative index means "one over". Try it with a number: $2^{-1} = \\frac{1}{2}$.',
      solution: ['A negative index means the reciprocal ("one over").', '$x^{-3} = \\dfrac{1}{x^3}$; for example $2^{-3} = \\dfrac{1}{2^3} = \\dfrac{1}{8}$.']
    },
    {
      id: 'q8', level: 1, calc: false,
      prompt: 'Find the value of $x$ when $2^x = 32$.',
      answer: {type: 'number', value: 5},
      hint: 'Keep doubling from $2$: $2, 4, 8, \\ldots$ How many $2$s multiply to make $32$?',
      solution: ['$2^1 = 2, \\quad 2^2 = 4, \\quad 2^3 = 8, \\quad 2^4 = 16, \\quad 2^5 = 32$', 'So $2^5 = 32$ and $x = 5$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Simplify $(5x^3)^2$.',
      answer: {type: 'expr', value: '25x^6', vars: ['x']},
      hint: 'Everything inside the bracket is squared: the $5$ as well as the $x^3$.',
      solution: ['$(5x^3)^2 = 5x^3 \\times 5x^3$', 'Number: $5^2 = 25$. Letter: $(x^3)^2 = x^{3 \\times 2} = x^6$.', 'So $(5x^3)^2 = 25x^6$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Simplify $12a^5 \\div 3a^{-2}$.',
      answer: {type: 'expr', value: '4a^7', vars: ['a']},
      hint: 'Divide the numbers, then subtract the indices. Take care: you are subtracting a negative number.',
      solution: ['Numbers: $12 \\div 3 = 4$.', 'Letters: $a^{5 - (-2)} = a^{5 + 2} = a^7$.', 'So $12a^5 \\div 3a^{-2} = 4a^7$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Simplify $6x^7y^4 \\times 5x^{-5}y$.',
      answer: {type: 'expr', value: '30x^2y^5', vars: ['x', 'y']},
      hint: 'Multiply the numbers, then add the indices of each letter separately. A $y$ on its own is $y^1$.',
      solution: ['Numbers: $6 \\times 5 = 30$.', '$x$: $x^{7 + (-5)} = x^2$. $\\quad y$: $y^{4 + 1} = y^5$.', 'So $6x^7y^4 \\times 5x^{-5}y = 30x^2y^5$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Simplify $(-2x^2y)^3$.',
      answer: {type: 'mcq', choices: ['$-8x^6y^3$', '$8x^6y^3$', '$-2x^6y^3$', '$-8x^5y^3$'], correct: 0,
        why: {1: 'Three negatives multiplied give a negative: $(-2)^3 = (-2) \\times (-2) \\times (-2) = -8$.',
          2: 'The $-2$ is inside the bracket, so it is cubed too: $(-2)^3 = -8$.',
          3: 'A power of a power multiplies the indices: $(x^2)^3 = x^{2 \\times 3} = x^6$, not $x^{2 + 3}$.'}},
      hint: 'Cube every factor inside the bracket: the $-2$, the $x^2$ and the $y$.',
      solution: ['$(-2)^3 = -8, \\quad (x^2)^3 = x^6, \\quad y^3 = y^3$', 'So $(-2x^2y)^3 = -8x^6y^3$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Which of these is equal to $5x^{-2}$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{5}{x^2}$', '$\\dfrac{1}{5x^2}$', '$\\dfrac{1}{25x^2}$', '$-5x^2$'], correct: 0,
        why: {1: 'The index $-2$ belongs to the $x$ only, so only $x^2$ goes underneath. $\\dfrac{1}{5x^2}$ would need the $5$ to have a negative index too.',
          2: 'That is $(5x)^{-2}$: the bracket would make the $5$ part of the power as well.',
          3: 'A negative index means "one over", not a negative number.'}},
      hint: 'Which part of $5x^{-2}$ does the index belong to: the $5$, the $x$, or both?',
      solution: ['The index $-2$ belongs only to $x$: $x^{-2} = \\dfrac{1}{x^2}$.', '$5x^{-2} = 5 \\times \\dfrac{1}{x^2} = \\dfrac{5}{x^2}$']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Find the value of $n$ when $\\dfrac{x^5 \\times x^n}{x^2} = x^{10}$.',
      answer: {type: 'number', value: 7},
      hint: 'Write the left-hand side as a single power of $x$, with $n$ in its index. Then match the indices.',
      solution: ['Left-hand side: $x^{5 + n - 2} = x^{n + 3}$.', 'Match the indices: $n + 3 = 10$, so $n = 7$.', 'Check: $x^5 \\times x^7 = x^{12}$, and $x^{12} \\div x^2 = x^{10}$ $\\checkmark$']
    },
    {
      id: 'q15', level: 2, calc: false,
      prompt: 'Find the value of $x$ when $3^x = \\dfrac{1}{9}$.',
      answer: {type: 'number', value: -2},
      hint: 'Write $9$ as a power of $3$. Which kind of index turns a power into "one over" it?',
      solution: ['$9 = 3^2$, so $\\dfrac{1}{9} = \\dfrac{1}{3^2} = 3^{-2}$.', 'So $3^x = 3^{-2}$ and $x = -2$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Simplify fully $\\dfrac{(3x^2y)^3}{9x^4y}$.',
      answer: {type: 'expr', value: '3x^2y^2', vars: ['x', 'y']},
      hint: 'Work out the top first: cube every factor in the bracket. Then divide the numbers and subtract the indices of each letter.',
      solution: ['Top: $(3x^2y)^3 = 27x^6y^3$', 'Numbers: $27 \\div 9 = 3$.', '$x$: $x^{6 - 4} = x^2$. $\\quad y$: $y^{3 - 1} = y^2$.', 'So the answer is $3x^2y^2$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Simplify $\\dfrac{6a^4 \\times 2a^{-1}}{4a^5}$.',
      answer: {type: 'expr', value: '3a^(-2)', vars: ['a']},
      hint: 'Simplify the top as a single term first, then divide. Your answer may have a negative index.',
      solution: ['Top: $6a^4 \\times 2a^{-1} = 12a^{4 + (-1)} = 12a^3$.', 'Divide: $12 \\div 4 = 3$ and $a^{3 - 5} = a^{-2}$.', 'So the answer is $3a^{-2}$, which can also be written as $\\dfrac{3}{a^2}$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A cube has edges of length $3x^2$ cm. Its volume is $V$ cm³. Find an expression for $V$ in terms of $x$.',
      figure: cuboidFigure(3, 3, 1.3, '$3x^2$ cm'),
      answer: {type: 'expr', value: '27x^6', vars: ['x']},
      hint: 'Volume of a cube = edge × edge × edge, so cube the whole edge length: the number and the letter.',
      solution: ['$V = (3x^2)^3 = 3x^2 \\times 3x^2 \\times 3x^2$', 'Number: $3^3 = 27$. Letter: $x^{2 \\times 3} = x^6$.', 'So $V = 27x^6$.']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'A rectangle has area $24x^5y^3$ cm² and width $4x^2y$ cm. Its length is $L$ cm. Find an expression for $L$.',
      figure: rectFigure(6, 2.8, '$L$ cm', '$4x^2y$ cm', '$24x^5y^3$ cm²'),
      answer: {type: 'expr', value: '6x^3y^2', vars: ['x', 'y']},
      hint: 'Area = length × width, so length = area ÷ width. Divide the numbers and subtract the indices.',
      solution: ['$L = 24x^5y^3 \\div 4x^2y$', 'Numbers: $24 \\div 4 = 6$. $\\quad x$: $x^{5 - 2} = x^3$. $\\quad y$: $y^{3 - 1} = y^2$.', 'So $L = 6x^3y^2$.', 'Check: $6x^3y^2 \\times 4x^2y = 24x^5y^3$ $\\checkmark$']
    },
    {
      id: 'q20', level: 3, calc: false,
      prompt: 'Find the value of $x$ when $2^x \\times 4 = 128$.',
      answer: {type: 'number', value: 5},
      hint: 'Write $4$ and $128$ as powers of $2$. Then use the rule for multiplying powers of the same number.',
      solution: ['$4 = 2^2$ and $128 = 2^7$.', 'So $2^x \\times 2^2 = 2^7$, which means $2^{x + 2} = 2^7$.', '$x + 2 = 7$, so $x = 5$.', 'Check: $2^5 \\times 4 = 32 \\times 4 = 128$ $\\checkmark$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // ax^m × bx^n or ax^m ÷ bx^n with positive indices (coefficients optional)
      id: 'g-mult-div', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'a', 'm', 'p', 't']);
        const coefs = r.chance(0.75);
        if (r.chance(0.5)) {
          const a = coefs ? r.int(2, 9) : 1, b = coefs ? r.int(2, 9) : 1;
          const m = r.int(1, 8), n = r.int(2, 9);
          const A = mono(a, [[v, m]]), B = mono(b, [[v, n]]), ans = [[v, m + n]];
          return {
            level: 1, calc: false,
            prompt: `Simplify $${A} \\times ${B}$.`,
            answer: {type: 'expr', value: monoPlain(a * b, ans), vars: [v]},
            hint: coefs ? `Multiply the numbers. Then the $${v}$s: same letter, multiplying, so add the indices.`
              : `Same letter, multiplying: count how many $${v}$s are multiplied together altogether.`,
            solution: [
              ...(coefs ? [`Numbers: $${a} \\times ${b} = ${a * b}$.`] : []),
              `${m === 1 ? `$${v}$ on its own has index $1$. ` : ''}Same letter, multiplying: add the indices. $${pw(v, m)} \\times ${pw(v, n)} = ${v}^{${m} + ${n}} = ${pw(v, m + n)}$`,
              `So $${A} \\times ${B} = ${mono(a * b, ans)}$.`
            ]
          };
        }
        const b = coefs ? r.int(2, 6) : 1, q = coefs ? r.int(2, 7) : 1, a = b * q;
        const m = r.int(4, 11), n = r.int(1, m - 1);
        const A = mono(a, [[v, m]]), B = mono(b, [[v, n]]), ans = [[v, m - n]];
        const shown = r.chance(0.5) ? `${A} \\div ${B}` : `\\dfrac{${A}}{${B}}`;
        return {
          level: 1, calc: false,
          prompt: `Simplify $${shown}$.`,
          answer: {type: 'expr', value: monoPlain(q, ans), vars: [v]},
          hint: coefs ? `Divide the numbers. Then the $${v}$s: same letter, dividing, so subtract the indices.`
            : `Same letter, dividing: the $${v}$s on the bottom cancel some of the $${v}$s on top.`,
          solution: [
            ...(coefs ? [`Numbers: $${a} \\div ${b} = ${q}$.`] : []),
            `${n === 1 ? `$${v}$ on its own has index $1$. ` : ''}Same letter, dividing: subtract the indices. $${pw(v, m)} \\div ${pw(v, n)} = ${v}^{${m} - ${n}} = ${pw(v, m - n)}$`,
            `So $${shown} = ${mono(q, ans)}$.`
          ]
        };
      }
    },
    {
      // b^x = N with a whole-number index (sometimes 0): write N as a power of b
      id: 'g-solve-power', level: 1,
      make(r) {
        const RANGE = {2: [2, 7], 3: [2, 5], 4: [2, 4], 5: [2, 4], 10: [2, 6]};
        const b = r.pick([2, 2, 3, 3, 4, 5, 10]);
        const u = r.pick(['x', 'x', 'n', 'k', 'p']);
        const zero = r.chance(0.12);
        const t = zero ? 0 : r.int(...RANGE[b]);
        const N = b ** t;
        const eq = `${b}^{${u}} = ${tex.num(N)}`;
        const prompt = r.pick([`Find the value of $${u}$ when $${eq}$.`, `Solve $${eq}$.`, `$${eq}$. Find the value of $${u}$.`]);
        if (zero) {
          return {
            level: 1, calc: false, prompt,
            answer: {type: 'number', value: 0},
            hint: `What is $${b}^2 \\div ${b}^2$? Which index does that give?`,
            solution: [`$${b}^2 \\div ${b}^2 = 1$, and subtracting the indices gives $${b}^{2 - 2} = ${b}^0$. So $${b}^0 = 1$.`, `So $${u} = 0$.`]
          };
        }
        const chain = Array.from({length: t}, (_, i) => `${b}^{${i + 1}} = ${tex.num(b ** (i + 1))}`).join(', \\quad ');
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: t},
          hint: `Keep multiplying by $${b}$, starting from $${b}$. How many $${b}$s multiply together to make $${tex.num(N)}$?`,
          solution: [`$${chain}$`, `So $${b}^{${t}} = ${tex.num(N)}$ and $${u} = ${t}$.`]
        };
      }
    },
    {
      // (a x^m y^n)^k: every factor in the bracket raised to the power, including a negative number
      id: 'g-power-bracket', level: 2,
      make(r) {
        const k = r.pick([2, 2, 3, 3, 4]);
        const a = r.pick(k === 2 ? [2, 3, 4, 5, 6, -2, -3, -5, 1] : k === 3 ? [2, 3, 4, 5, -2, -3, 1] : [2, 3, -2, 1]);
        const [v, w] = r.pick(LETTER_PAIRS);
        const m = r.chance(0.2) ? -r.int(1, 3) : r.int(1, 5);
        const parts = r.chance(0.5) ? [[v, m], [w, r.int(1, 4)]] : [[v, m]];
        const inner = mono(a, parts), out = parts.map(([l, e]) => [l, e * k]), ak = a ** k;
        const sign = a < 0 ? (k % 2 ? ' An odd power of a negative number is negative.' : ' An even power of a negative number is positive.') : '';
        return {
          level: 2, calc: false,
          prompt: r.chance(0.6) ? `Simplify $(${inner})^{${k}}$.` : `Write $(${inner})^{${k}}$ without brackets.`,
          answer: {type: 'expr', value: monoPlain(ak, out), vars: parts.map(([l]) => l)},
          hint: `Raise every factor in the bracket to the power $${k}$: the number as well as each letter.${sign}`,
          solution: [
            `The power $${k}$ applies to everything inside the bracket.`,
            ...(a !== 1 ? [`Number: $${par(a)}^{${k}} = ${tex.num(ak)}$.`] : []),
            `Letters: multiply each index by $${k}$. ${parts.map(([l, e]) => `$${l}^{${par(e)} \\times ${k}} = ${pw(l, e * k)}$`).join(' and ')}.`,
            `So $(${inner})^{${k}} = ${mono(ak, out)}$.`
          ]
        };
      }
    },
    {
      // Products and quotients with negative indices, one or two letters (6x^7y^4 × 5x^-5y, 12a^5 ÷ 3a^-2)
      id: 'g-negative-index', level: 2,
      make(r) {
        const [v, w] = r.pick(LETTER_PAIRS);
        const two = r.chance(0.5);
        if (r.chance(0.5)) {
          const a = r.int(2, 8), b = r.int(2, 7);
          let m = r.int(2, 9), n = -r.int(1, 8);
          if (m + n === 0) n -= 1;
          if (r.chance(0.5)) [m, n] = [n, m];
          const p = r.int(1, 5);
          let q = r.pick([-3, -2, -1, 1, 2, 3]);
          if (p + q === 0) q = 1;
          const A = two ? [[v, m], [w, p]] : [[v, m]], B = two ? [[v, n], [w, q]] : [[v, n]];
          const res = two ? [[v, m + n], [w, p + q]] : [[v, m + n]];
          const lhs = `${mono(a, A)} \\times ${mono(b, B)}`;
          return {
            level: 2, calc: false,
            prompt: `Simplify $${lhs}$.`,
            answer: {type: 'expr', value: monoPlain(a * b, res), vars: two ? [v, w] : [v]},
            hint: `Multiply the numbers, then add the indices of each letter separately. Take care with the negative ${two ? 'indices' : 'index'}.`,
            solution: [
              `Numbers: $${a} \\times ${b} = ${a * b}$.`,
              `$${v}$: $${v}^{${m} + ${par(n)}} = ${pw(v, m + n)}$.${two ? ` $\\quad ${w}$: $${w}^{${p} + ${par(q)}} = ${pw(w, p + q)}$.` : ''}`,
              `So $${lhs} = ${mono(a * b, res)}$.`,
              ...alsoFrac(a * b, res)
            ]
          };
        }
        const b = r.int(2, 6), c = r.int(2, 7), a = b * c;
        const style = r.pick(['top', 'bottom', 'both']);
        let m, n;
        if (style === 'top') { m = -r.int(1, 4); n = r.int(1, 5); }
        else if (style === 'bottom') { m = r.int(2, 9); n = -r.int(1, 6); }
        else { m = -r.int(1, 3); n = -r.int(4, 7); }
        const p = r.int(2, 6);
        let q = r.pick([-2, -1, 1, 3]);
        if (p === q) q = -1;
        const A = two ? [[v, m], [w, p]] : [[v, m]], B = two ? [[v, n], [w, q]] : [[v, n]];
        const res = two ? [[v, m - n], [w, p - q]] : [[v, m - n]];
        const lhs = `${mono(a, A)} \\div ${mono(b, B)}`;
        return {
          level: 2, calc: false,
          prompt: `Simplify $${lhs}$.`,
          answer: {type: 'expr', value: monoPlain(c, res), vars: two ? [v, w] : [v]},
          hint: 'Divide the numbers, then subtract the indices of each letter. Write each subtraction out with brackets round any negative index.',
          solution: [
            `Numbers: $${a} \\div ${b} = ${c}$.`,
            `$${v}$: $${v}^{${m} - ${par(n)}} = ${pw(v, m - n)}$.${two ? ` $\\quad ${w}$: $${w}^{${p} - ${par(q)}} = ${pw(w, p - q)}$.` : ''}`,
            `So $${lhs} = ${mono(c, res)}$.`,
            ...alsoFrac(c, res)
          ]
        };
      }
    },
    {
      // Find an unknown index: x^n × x^a = x^b, x^a ÷ x^n = x^b, (x^n)^a = x^b
      id: 'g-find-index', level: 2,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'a', 'p', 't']);
        const u = r.pick(['n', 'n', 'k', 'm']);
        const kind = r.pick(['mul', 'div', 'pow']);
        let eq, n, sol, hint;
        if (kind === 'mul') {
          const a = r.int(2, 9);
          n = r.nonzero(-6, 9);
          if (n + a === 0) n += 1;
          const b = n + a;
          eq = `${r.chance(0.5) ? `${v}^{${u}} \\times ${pw(v, a)}` : `${pw(v, a)} \\times ${v}^{${u}}`} = ${pw(v, b)}`;
          hint = 'Multiplying powers of the same letter adds the indices. Write an equation for the indices and solve it.';
          sol = [`Multiplying adds the indices, so $${u} + ${a} = ${b}$.`, `$${u} = ${b} - ${a} = ${n}$`];
        } else if (kind === 'div') {
          const a = r.int(3, 12);
          n = r.nonzero(-5, 10);
          if (a - n === 0) n -= 1;
          const b = a - n;
          eq = `${r.chance(0.5) ? `${pw(v, a)} \\div ${v}^{${u}}` : `\\dfrac{${pw(v, a)}}{${v}^{${u}}}`} = ${pw(v, b)}`;
          hint = 'Dividing powers of the same letter subtracts the indices. Write an equation for the indices and solve it.';
          sol = [`Dividing subtracts the indices, so $${a} - ${u} = ${b}$.`, `$${u} = ${a} - ${par(b)} = ${n}$`];
        } else {
          const a = r.int(2, 5);
          n = r.pick([-4, -3, -2, -1, 2, 3, 4, 5, 6]);
          const b = n * a;
          eq = `(${v}^{${u}})^{${a}} = ${pw(v, b)}`;
          hint = 'A power of a power multiplies the indices. Write an equation for the indices and solve it.';
          sol = [`A power of a power multiplies the indices, so $${a}${u} = ${b}$.`, `$${u} = ${b} \\div ${a} = ${n}$`];
        }
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `Find the value of $${u}$ when $${eq}$.` : `$${eq}$. Find the value of $${u}$.`,
          answer: {type: 'number', value: n},
          hint,
          solution: sol
        };
      }
    },
    {
      // A fraction to simplify: (a x^m y^p)^k ÷ c x^s y^t, or (a x^m × b x^n y^p) ÷ c x^s y^t
      id: 'g-fraction-simplify', level: 3,
      make(r) {
        const [v, w] = r.pick(LETTER_PAIRS);
        const two = r.chance(0.5);
        const vars = two ? [v, w] : [v];
        if (r.chance(0.5)) {
          const k = r.pick([2, 2, 3]);
          const a = k === 2 ? r.pick([2, 3, 4, 5, -3]) : r.pick([2, 3, -2]);
          const ak = a ** k;
          const c = r.pick(factors(ak).filter(d => d > 1));
          const m = r.int(1, 4), p = r.int(1, 3);
          let s = r.int(1, m * k + 2);
          if (s === m * k) s += 1;
          let t = r.int(1, p * k);
          if (t === p * k) t -= 1;
          const inner = two ? [[v, m], [w, p]] : [[v, m]];
          const top = inner.map(([l, e]) => [l, e * k]);
          const bot = two ? [[v, s], [w, t]] : [[v, s]];
          const res = two ? [[v, m * k - s], [w, p * k - t]] : [[v, m * k - s]];
          const shown = `\\dfrac{(${mono(a, inner)})^{${k}}}{${mono(c, bot)}}`;
          return {
            level: 3, calc: false,
            prompt: `Simplify $${shown}$.`,
            answer: {type: 'expr', value: monoPlain(ak / c, res), vars},
            hint: `Work out the top first: raise every factor in the bracket to the power $${k}$. Then divide the numbers and subtract the indices.`,
            solution: [
              `Top: $(${mono(a, inner)})^{${k}} = ${mono(ak, top)}$.`,
              `Numbers: $${tex.num(ak)} \\div ${c} = ${tex.num(ak / c)}$.`,
              `$${v}$: $${v}^{${m * k} - ${s}} = ${pw(v, m * k - s)}$.${two ? ` $\\quad ${w}$: $${w}^{${p * k} - ${t}} = ${pw(w, p * k - t)}$.` : ''}`,
              `So the answer is $${mono(ak / c, res)}$.`,
              ...alsoFrac(ak / c, res)
            ]
          };
        }
        const a = r.int(2, 9), b = r.int(2, 6), ab = a * b;
        const c = r.pick(factors(ab).filter(d => d > 1 && d < ab));
        const m = r.int(2, 8), n = r.nonzero(-3, 6);
        let s = r.int(1, 9);
        if (m + n - s === 0) s += 1;
        const p = r.int(2, 5);
        let t = r.int(1, 6);
        if (t === p) t += 1;
        const A = two ? [[v, m], [w, p]] : [[v, m]], B = [[v, n]], C = two ? [[v, s], [w, t]] : [[v, s]];
        const topRes = two ? [[v, m + n], [w, p]] : [[v, m + n]];
        const res = two ? [[v, m + n - s], [w, p - t]] : [[v, m + n - s]];
        const shown = `\\dfrac{${mono(a, A)} \\times ${mono(b, B)}}{${mono(c, C)}}`;
        return {
          level: 3, calc: false,
          prompt: `Simplify $${shown}$.`,
          answer: {type: 'expr', value: monoPlain(ab / c, res), vars},
          hint: 'Simplify the top as a single term first: multiply the numbers and add the indices. Then divide by the bottom.',
          solution: [
            `Top: $${mono(a, A)} \\times ${mono(b, B)} = ${mono(ab, topRes)}$, because $${a} \\times ${b} = ${ab}$ and $${m} + ${par(n)} = ${m + n}$.`,
            `Numbers: $${ab} \\div ${c} = ${ab / c}$.`,
            `$${v}$: $${v}^{${m + n} - ${s}} = ${pw(v, m + n - s)}$.${two ? ` $\\quad ${w}$: $${w}^{${p} - ${t}} = ${pw(w, p - t)}$.` : ''}`,
            `So the answer is $${mono(ab / c, res)}$.`,
            ...alsoFrac(ab / c, res)
          ]
        };
      }
    },
    {
      // Area and volume in context: cube, square, cuboid, or a rectangle's length from its area and width
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['cube', 'square', 'cuboid', 'length', 'length']);
        const u = r.pick(['cm', 'cm', 'm']);
        if (kind === 'cube') {
          const a = r.int(2, 5), m = r.int(1, 4), edge = mono(a, [[`x`, m]]), res = [['x', 3 * m]];
          return {
            level: 3, calc: false,
            prompt: `A cube has edges of length $${edge}$ ${u}. Its volume is $V$ ${u}³. Find an expression for $V$ in terms of $x$.`,
            figure: cuboidFigure(3, 3, 1.3, `$${edge}$ ${u}`),
            answer: {type: 'expr', value: monoPlain(a ** 3, res), vars: ['x']},
            hint: 'Volume of a cube = edge × edge × edge, so cube the whole edge length: the number and the letter.',
            solution: [`$V = (${edge})^3 = ${edge} \\times ${edge} \\times ${edge}$`, `Number: $${a}^3 = ${a ** 3}$. Letter: $x^{${m} \\times 3} = ${pw('x', 3 * m)}$.`, `So $V = ${mono(a ** 3, res)}$.`]
          };
        }
        if (kind === 'square') {
          const a = r.int(2, 9), m = r.int(1, 4), n = r.int(1, 3);
          const side = mono(a, [['x', m], ['y', n]]), res = [['x', 2 * m], ['y', 2 * n]];
          return {
            level: 3, calc: false,
            prompt: `A square has sides of length $${side}$ ${u}. Its area is $A$ ${u}². Find an expression for $A$.`,
            figure: rectFigure(3.4, 3.4, `$${side}$ ${u}`, `$${side}$ ${u}`),
            answer: {type: 'expr', value: monoPlain(a * a, res), vars: ['x', 'y']},
            hint: 'The area of a square is side × side, so square the whole side length: the number and each letter.',
            solution: [`$A = (${side})^2 = ${side} \\times ${side}$`, `Number: $${a}^2 = ${a * a}$. Letters: $x^{${m} \\times 2} = ${pw('x', 2 * m)}$ and $y^{${n} \\times 2} = ${pw('y', 2 * n)}$.`, `So $A = ${mono(a * a, res)}$.`]
          };
        }
        if (kind === 'cuboid') {
          const a = r.int(2, 5), b = r.int(2, 4), c = r.int(2, 5);
          const [m, n, s] = r.shuffle([1, 2, r.int(1, 4)]);
          const e1 = mono(a, [['x', m]]), e2 = mono(b, [['x', n]]), e3 = mono(c, [['x', s]]), res = [['x', m + n + s]];
          return {
            level: 3, calc: false,
            prompt: `A cuboid measures $${e1}$ ${u} by $${e2}$ ${u} by $${e3}$ ${u}. Its volume is $V$ ${u}³. Find an expression for $V$.`,
            figure: cuboidFigure(4.2, 2.4, 1.4, `$${e1}$ ${u}`, `$${e2}$ ${u}`, `$${e3}$ ${u}`),
            answer: {type: 'expr', value: monoPlain(a * b * c, res), vars: ['x']},
            hint: 'Volume of a cuboid = length × width × height. Multiply the numbers, then add the indices of $x$.',
            solution: [`$V = ${e1} \\times ${e2} \\times ${e3}$`, `Numbers: $${a} \\times ${b} \\times ${c} = ${a * b * c}$. $\\quad x$: $x^{${m} + ${n} + ${s}} = ${pw('x', m + n + s)}$.`, `So $V = ${mono(a * b * c, res)}$.`]
          };
        }
        const q = r.int(2, 9), b = r.int(2, 6);
        const sx = r.int(1, 5), sy = r.int(1, 3), wx = r.int(1, 4), wy = r.int(1, 2);
        const len = [['x', sx], ['y', sy]], wid = [['x', wx], ['y', wy]], area = [['x', sx + wx], ['y', sy + wy]];
        const A = mono(q * b, area), W = mono(b, wid);
        return {
          level: 3, calc: false,
          prompt: `A rectangle has area $${A}$ ${u}² and width $${W}$ ${u}. Its length is $L$ ${u}. Find an expression for $L$.`,
          figure: rectFigure(6, 2.8, `$L$ ${u}`, `$${W}$ ${u}`, `$${A}$ ${u}²`),
          answer: {type: 'expr', value: monoPlain(q, len), vars: ['x', 'y']},
          hint: 'Area = length × width, so length = area ÷ width. Divide the numbers and subtract the indices.',
          solution: [`$L = ${A} \\div ${W}$`, `Numbers: $${q * b} \\div ${b} = ${q}$. $\\quad x$: $x^{${sx + wx} - ${wx}} = ${pw('x', sx)}$. $\\quad y$: $y^{${sy + wy} - ${wy}} = ${pw('y', sy)}$.`, `So $L = ${mono(q, len)}$.`, `Check: $${mono(q, len)} \\times ${W} = ${A}$ $\\checkmark$`]
        };
      }
    },
    {
      // Equations with numbers: b^x × N = M, b^x ÷ N = M, (b^x)^k = M, where M may be a fraction
      id: 'g-solve-laws', level: 3,
      make(r) {
        const b = r.pick([2, 2, 3, 3, 5, 10]);
        const u = r.pick(['x', 'x', 'n', 'k']);
        const [lo, hi] = SOLVE_RANGE[b];
        const kind = r.pick(['mul', 'mul', 'div', 'div', 'pow']);
        let eq, x, sol;
        if (kind === 'pow') {
          const k = r.pick([2, 3]);
          const opts = [];
          for (let s = -4; s <= 4; s++) if (s !== 0 && k * s >= lo && k * s <= hi) opts.push(s);
          x = r.pick(opts);
          const t = k * x;
          eq = `(${b}^{${u}})^{${k}} = ${powVal(b, t)}`;
          sol = [`$${powVal(b, t)} = ${b}^{${t}}$`, `A power of a power multiplies the indices: $(${b}^{${u}})^{${k}} = ${b}^{${k}${u}}$.`, `So $${k}${u} = ${t}$ and $${u} = ${x}$.`];
        } else {
          const a = r.int(1, b <= 3 ? 3 : 2);
          const t = r.int(lo, hi);
          const N = tex.num(b ** a);
          if (kind === 'mul') {
            x = t - a;
            eq = `${b}^{${u}} \\times ${N} = ${powVal(b, t)}`;
            sol = [`$${N} = ${b}^{${a}}$ and $${powVal(b, t)} = ${b}^{${t}}$.`, `So $${b}^{${u}} \\times ${b}^{${a}} = ${b}^{${t}}$, which means $${b}^{${u} + ${a}} = ${b}^{${t}}$.`, `$${u} + ${a} = ${t}$, so $${u} = ${x}$.`];
          } else {
            x = t + a;
            eq = r.chance(0.5) ? `${b}^{${u}} \\div ${N} = ${powVal(b, t)}` : `\\dfrac{${b}^{${u}}}{${N}} = ${powVal(b, t)}`;
            sol = [`$${N} = ${b}^{${a}}$ and $${powVal(b, t)} = ${b}^{${t}}$.`, `So $${b}^{${u}} \\div ${b}^{${a}} = ${b}^{${t}}$, which means $${b}^{${u} - ${a}} = ${b}^{${t}}$.`, `$${u} - ${a} = ${t}$, so $${u} = ${x}$.`];
          }
        }
        return {
          level: 3, calc: false,
          prompt: r.chance(0.5) ? `Find the value of $${u}$ when $${eq}$.` : `Solve $${eq}$.`,
          answer: {type: 'number', value: x},
          hint: `Write every number as a power of $${b}$. Then use the index laws to make each side a single power of $${b}$, and match the indices.`,
          solution: sol
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Tile colour code used throughout: letters blue (a second letter, or a second group of x's, pink), numbers orange,
  // cancelling slashes yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-0.6, 9.65, -1.5, 2.0], equal: true},
        beats: [
          {say: 'What does x cubed mean? Three x\'s multiplied together. The index counts how many.',
            do: [{title: 'Index laws in algebra'},
              {draw: [...lettersRow(0, 0, 3, 'x', 'blue', 1.15, 1), {label: [1.65, 1.1], text: '$x^3$', anchor: 'n', color: 'blue'}]},
              {math: 'x^3 = x \\times x \\times x', id: 'm'}]},
          {say: 'Times x to the four: four more x\'s.',
            do: [{draw: [{label: [3.95, 0.5], text: '$\\times$'}, ...lettersRow(4.6, 0, 4, 'x', 'pink', 1.15, 1),
              {label: [6.825, 1.1], text: '$x^4$', anchor: 'n', color: 'pink'}]},
            {replace: 'm', math: '\\cblue{x^3} \\times \\cpink{x^4}'}]},
          {say: 'Three plus four makes seven x\'s. So x cubed times x to the four is x to the seven.',
            do: [{draw: {seg: [[0, -0.3], [9.05, -0.3]], color: 'yellow', label: 'seven $x$s multiplied: $x^7$', anchor: 's'}},
              {replace: 'm', math: '\\cblue{x^3} \\times \\cpink{x^4} = x^{3 + 4} = x^7'}]},
          {say: 'That is the first index law. Multiplying powers of the same letter? Add the indices.',
            do: [{replace: 'm', math: 'x^m \\times x^n = x^{m + n}'}]}
        ]
      },
      {
        chapter: 'Numbers and letters',
        layout: 'split',
        figure: {view: [-0.5, 8.4, 0.9, 4.4], equal: true},
        beats: [
          {say: 'Now with numbers in front: three x squared, times four x to the five.',
            do: [{title: 'Numbers and letters'}, {math: '3x^2 \\times 4x^5', id: 'q'},
              {draw: [...tileRow(0, 3, [['$3$', 'orange']], 1, 0.85), ...lettersRow(1.2, 3, 2, 'x', 'blue', 0.95, 0.85),
                ...tileRow(0, 1.9, [['$4$', 'orange']], 1, 0.85), ...lettersRow(1.2, 1.9, 5, 'x', 'blue', 0.95, 0.85),
                {label: [3.25, 3.425], text: '$3x^2$', anchor: 'e'}, {label: [6.1, 2.325], text: '$4x^5$', anchor: 'e'}]}]},
          {say: 'You can multiply in any order, so group the numbers, and group the x\'s.',
            do: [{draw: [{rect: [[-0.12, 1.78], 1.09, 2.19], color: 'yellow', dashed: true}, {rect: [[1.08, 1.78], 4.89, 2.19], color: 'yellow', dashed: true}]},
              {math: '= (3 \\times 4) \\times (x^2 \\times x^5)', id: 'g'}]},
          {say: 'The numbers multiply: three times four is twelve. The indices add: two plus five is seven.',
            do: [{draw: [{label: [0.425, 1.7], text: '$12$', anchor: 's', color: 'yellow'}, {label: [3.525, 1.7], text: 'seven $x$s: $x^7$', anchor: 's', color: 'yellow'}]},
              {math: '= 12x^7', id: 'ans'}, {box: 'ans'}]},
          {say: 'Don\'t add the three and the four: seven x to the seven is wrong.',
            do: [{math: '7x^7', id: 'w', note: 'wrong: the numbers **multiply**'}, {strike: 'w'}]},
          {say: 'Two different letters? Deal with each letter on its own. Two a cubed b, times five a b to the four.',
            do: [{clear: 'all'}, {math: '2a^3b \\times 5ab^4', id: 'q2'},
              {draw: [...tileRow(0, 3, [['$2$', 'orange']], 1, 0.85), ...lettersRow(1.2, 3, 3, 'a', 'blue', 0.95, 0.85), ...lettersRow(4.5, 3, 1, 'b', 'pink', 0.95, 0.85),
                ...tileRow(0, 1.9, [['$5$', 'orange']], 1, 0.85), ...lettersRow(1.2, 1.9, 1, 'a', 'blue', 0.95, 0.85), ...lettersRow(4.5, 1.9, 4, 'b', 'pink', 0.95, 0.85)]}]},
          {say: 'Two times five is ten. A lone a is a to the one, so the a\'s make three plus one, four. The b\'s make five.',
            do: [{draw: [{label: [0.425, 1.7], text: '$10$', anchor: 's', color: 'yellow'}, {label: [2.6, 1.7], text: '$a^{3 + 1}$', anchor: 's', color: 'yellow'},
              {label: [6.35, 1.7], text: '$b^{1 + 4}$', anchor: 's', color: 'yellow'}]},
            {math: '= 10\\cblue{a^4}\\cpink{b^5}', id: 'ans2'}, {box: 'ans2'}]}
        ]
      },
      {
        chapter: 'Dividing',
        layout: 'split',
        figure: {view: [-0.5, 6.5, 0.6, 4.2], equal: true},
        beats: [
          {say: 'Dividing means cancelling. Twelve a to the five, over three a squared.',
            do: [{title: 'Dividing'}, {math: '12a^5 \\div 3a^2 = \\dfrac{12a^5}{3a^2}', id: 'q'},
              {draw: [...tileRow(0, 2.6, [['$12$', 'orange']], 1, 0.9), ...lettersRow(1, 2.6, 5, 'a', 'blue', 1, 0.9, 'n'),
                {seg: [[-0.15, 2.42], [6.05, 2.42]], color: 'white'},
                ...tileRow(0, 1.35, [['$3$', 'orange']], 1, 0.9), ...lettersRow(1, 1.35, 2, 'a', 'blue', 1, 0.9)]}]},
          {say: 'Each a on the bottom cancels one a on the top. Two pairs cancel, leaving three a\'s: five minus two.',
            do: [{draw: [...slashes([1, 2], 2.6, 0.9), ...slashes([1, 2], 1.35, 0.9)]},
              {draw: {label: [4.45, 3.55], text: 'three $a$s left', anchor: 'n', color: 'yellow'}},
              {math: 'a^{5 - 2} = a^3', id: 'idx', note: 'subtract the indices'}]},
          {say: 'And twelve over three is four. So it is four a cubed: divide the numbers, and subtract the indices.',
            do: [{draw: {label: [3.1, 1.8], text: '$12 \\div 3 = 4$', anchor: 'e', color: 'yellow'}},
              {math: '12a^5 \\div 3a^2 = 4a^3', id: 'ans'}, {box: 'ans'},
              {math: 'x^m \\div x^n = x^{m - n}', id: 'law', note: 'same letter: **subtract** the indices'}]}
        ]
      },
      {
        chapter: 'Zero and negative indices',
        layout: 'split',
        figure: {view: [-0.5, 7.4, 0.6, 4.2], equal: true},
        beats: [
          {say: 'What if everything cancels? x cubed over x cubed. Every x cancels, so the answer is one.',
            do: [{title: 'Zero and negative indices'},
              {draw: [...lettersRow(0, 2.6, 3, 'x', 'blue', 1, 0.9), {seg: [[-0.15, 2.42], [3.05, 2.42]], color: 'white'}, ...lettersRow(0, 1.35, 3, 'x', 'blue', 1, 0.9)]},
              {draw: [...slashes([0, 1, 2], 2.6, 0.9), ...slashes([0, 1, 2], 1.35, 0.9), {label: [3.4, 2.42], text: '$= 1$', anchor: 'e', color: 'yellow'}], at: 1.6},
              {math: '\\dfrac{x^3}{x^3} = 1', id: 'one'}]},
          {say: 'But subtracting the indices gives x to the zero. So x to the zero is one.',
            do: [{math: '\\dfrac{x^3}{x^3} = x^{3 - 3} = x^0', id: 'zero'}, {math: 'x^0 = 1', id: 'z', note: 'for any $x \\neq 0$'}, {box: 'z'}]},
          {say: 'Now more on the bottom: x squared over x to the five. Two pairs cancel, leaving one over x cubed.',
            do: [{clear: 'all'},
              {draw: [...lettersRow(0, 2.6, 2, 'x', 'blue', 1, 0.9), {seg: [[-0.15, 2.42], [5.05, 2.42]], color: 'white'}, ...lettersRow(0, 1.35, 5, 'x', 'blue', 1, 0.9)]},
              {draw: [...slashes([0, 1], 2.6, 0.9), ...slashes([0, 1], 1.35, 0.9), {label: [5.4, 2.42], text: '$= \\dfrac{1}{x^3}$', anchor: 'e', color: 'yellow'}], at: 1.6},
              {math: '\\dfrac{x^2}{x^5} = \\dfrac{1}{x^3}', id: 'f'}]},
          {say: 'Subtracting gives x to the minus three. So a negative index means one over: x to the minus three is one over x cubed.',
            do: [{math: '\\dfrac{x^2}{x^5} = x^{2 - 5} = x^{-3}', id: 'neg'}, {math: 'x^{-3} = \\dfrac{1}{x^3}', id: 'n', note: 'one over, **not** negative'}, {box: 'n'}]},
          {say: 'Careful: in five x to the minus two, the index belongs only to the x. It is five over x squared.',
            do: [{math: '5x^{-2} = \\dfrac{5}{x^2}', id: 'five', note: 'the index belongs to $x$ only'}]}
        ]
      },
      {
        chapter: 'Powers of brackets',
        layout: 'split',
        figure: {view: [-0.6, 6.2, 0.2, 4.0], equal: true},
        beats: [
          {say: 'A power of a bracket. Two x cubed, all squared, means two x cubed times two x cubed.',
            do: [{title: 'Powers of brackets'}, {math: '(2x^3)^2 = 2x^3 \\times 2x^3', id: 'q'},
              {draw: [...tileRow(0, 2.5, [['$2$', 'orange']], 1, 1, 'n'), ...lettersRow(1.4, 2.5, 3, 'x', 'blue', 1.1, 1), {label: [4.75, 3], text: '$2x^3$', anchor: 'e'},
                ...tileRow(0, 1.3, [['$2$', 'orange']], 1, 1, 'm'), ...lettersRow(1.4, 1.3, 3, 'x', 'blue', 1.1, 1), {label: [4.75, 1.8], text: '$2x^3$', anchor: 'e'}]}]},
          {say: 'The numbers: two times two is four. That is two squared.',
            do: [{draw: {label: [0.5, 1.15], text: '$2^2 = 4$', anchor: 's', color: 'yellow'}}, {highlight: 'n0'}, {highlight: 'm0'}, {math: '2 \\times 2 = 2^2 = 4', id: 'num'}]},
          {say: 'The x\'s make two rows of three: six x\'s, so the indices multiply. The answer is four x to the six.',
            do: [{draw: {label: [3.05, 1.15], text: 'six $x$s: $x^6$', anchor: 's', color: 'yellow'}},
              {math: '(2x^3)^2 = 4x^{3 \\times 2} = 4x^6', id: 'ans'}, {box: 'ans'}]},
          {say: 'Everything in the bracket gets the power. Two x to the six is wrong: it forgets to square the two.',
            do: [{math: '2x^6', id: 'w', note: 'wrong: the $2$ is squared too'}, {strike: 'w'}]},
          {say: 'Watch the sign of a negative number. Minus two x squared y, all cubed, is minus eight x to the six y cubed.',
            do: [{math: '(-2x^2y)^3 = -8x^6y^3', id: 'neg', note: '$(-2)^3 = -8$'}, {box: 'neg'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Let\'s use the laws together. Simplify six x to the seven y to the four, times five x to the minus five y.',
            do: [{title: 'Worked example'}, {math: '6x^7y^4 \\times 5x^{-5}y', id: 'q'}]},
          {say: 'Numbers first: six times five is thirty.',
            do: [{math: '6 \\times 5 = 30', id: 'n'}]},
          {say: 'For x, add the indices: seven plus minus five is two.',
            do: [{math: 'x^{7 + (-5)} = x^2', id: 'x'}]},
          {say: 'For y, four plus one is five. A y on its own is y to the one.',
            do: [{math: 'y^{4 + 1} = y^5', id: 'y', note: '$y = y^1$'}]},
          {say: 'Put it together: thirty x squared y to the five.',
            do: [{math: '6x^7y^4 \\times 5x^{-5}y = 30x^2y^5', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Simplify twelve a to the five, divided by three a to the minus two.',
            do: [{clear: 'board'}, {math: '12a^5 \\div 3a^{-2}', id: 'tq'}, {try: 'Simplify $12a^5 \\div 3a^{-2}$.', seconds: 8}]},
          {say: 'Twelve over three is four. Five minus minus two is seven. So it is four a to the seven.',
            do: [{answer: '$12 \\div 3 = 4$ and $a^{5 - (-2)} = a^7$, so $4a^7$'}]}
        ]
      },
      {
        chapter: 'Finding an unknown index',
        layout: 'figure',
        figure: {view: [-0.3, 8.3, -0.9, 4.0], equal: true},
        beats: [
          {say: 'Indices also solve equations. Two to the x equals thirty two. Which power of two is thirty two?',
            do: [{title: 'Finding an unknown index'}, {math: '2^x = 32', id: 'e'}, {draw: powerBars(TWOS.slice(0, 3), 0, 'b')}]},
          {say: 'Keep doubling: sixteen, then thirty two. That is five twos multiplied.',
            do: [{draw: powerBars(TWOS, 3, 'b')}, {highlight: 'b4'}]},
          {say: 'So two to the five is thirty two, and x equals five.',
            do: [{replace: 'e', math: '2^x = 32 = 2^5 \\quad\\Rightarrow\\quad x = 5'}]},
          {say: 'Now three to the x equals one ninth. Going down, each step divides by three.',
            do: [{clear: 'all'}, {math: '3^x = \\dfrac{1}{9}', id: 'e2'}, {draw: powerBars(THREES, 0, 'c')}, {draw: divThree('c')}]},
          {say: 'One ninth is one over three squared, which is three to the minus two. So x equals minus two.',
            do: [{highlight: 'c4'}, {replace: 'e2', math: '\\dfrac{1}{9} = \\dfrac{1}{3^2} = 3^{-2} \\quad\\Rightarrow\\quad x = -2'}]},
          {say: 'Your turn. Solve five to the x equals one.',
            do: [{replace: 'e2', math: '5^x = 1'}, {try: 'Solve $5^x = 1$.', seconds: 6}]},
          {say: 'Any non-zero number to the power zero is one, so x equals zero.',
            do: [{answer: '$5^0 = 1$, so $x = 0$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Simplify two x cubed, all to the power four, divided by eight x to the five.',
            do: [{title: 'Exam-style'}, {math: '\\dfrac{(2x^3)^4}{8x^5}', id: 'q'}]},
          {say: 'Start with the top. Two to the four is sixteen, and three times four is twelve.',
            do: [{math: '(2x^3)^4 = 16x^{12}', id: 'top', note: '$2^4 = 16$, not $8$'}]},
          {say: 'Now divide: sixteen over eight is two, and twelve minus five is seven.',
            do: [{math: '\\dfrac{16x^{12}}{8x^5} = 2x^{12 - 5} = 2x^7', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.4, 7.2, 0.2, 7.7], equal: true},
        beats: [
          {say: 'To recap. Multiplying: multiply the numbers, and add the indices.',
            do: [{title: 'Recap'}, {math: 'x^m \\times x^n = x^{m + n}', id: 'a', note: 'numbers multiply, indices **add**'},
              {draw: [...lettersRow(0, 6.6, 3, 'x', 'blue', 0.8, 0.7), ...lettersRow(2.6, 6.6, 4, 'x', 'pink', 0.8, 0.7), {label: [5.6, 6.95], text: '$= x^7$', anchor: 'e'}]}]},
          {say: 'Dividing: divide the numbers, and subtract the indices. A zero index gives one, and a negative index means one over.',
            do: [{math: 'x^m \\div x^n = x^{m - n}', id: 'b', note: 'numbers divide, indices **subtract**'}, {math: 'x^0 = 1, \\quad x^{-n} = \\dfrac{1}{x^n}', id: 'c'},
              {draw: [...lettersRow(0, 1.5, 2, 'x', 'blue', 0.8, 0.7), {seg: [[-0.1, 1.35], [4.0, 1.35]], color: 'white'}, ...lettersRow(0, 0.5, 5, 'x', 'blue', 0.8, 0.7),
                ...slashes([0, 0.8], 1.5, 0.7), ...slashes([0, 0.8], 0.5, 0.7), {label: [4.3, 1.35], text: '$= x^{-3}$', anchor: 'e'}]}]},
          {say: 'A power of a bracket raises every factor inside, and multiplies the indices. Now try the practice questions.',
            do: [{math: '(ax^m)^n = a^n x^{mn}', id: 'd', note: 'everything in the bracket'},
              {draw: [...tileRow(0, 4.3, [['$2$', 'orange']], 1, 0.7), ...lettersRow(1, 4.3, 3, 'x', 'blue', 0.8, 0.7),
                ...tileRow(0, 3.5, [['$2$', 'orange']], 1, 0.7), ...lettersRow(1, 3.5, 3, 'x', 'blue', 0.8, 0.7), {label: [3.7, 4.25], text: '$= 4x^6$', anchor: 'e'}]},
              {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
