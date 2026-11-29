// Fractional indices and surds (0580 E1.7, E1.18, E2.4; 0607 E1.7, E1.17, E2.4): zero, negative and fractional
// indices of numbers; equations like 9^x = 27 solved by matching bases; simplifying and collecting surds,
// brackets with surds, and rationalising denominators (a single surd, or two terms with the conjugate).
// Index laws with letters (3x^4 × 2x^-2 …) belong to `algebra-indices`; logarithms are not needed (E2.4 note).
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const ROOT_WORD = {2: 'square root', 3: 'cube root', 4: 'fourth root', 5: 'fifth root'};
/** The n-th root of N as TeX (a plain √ for square roots). */
const root = (N, n = 2) => (n === 2 ? `\\sqrt{${N}}` : `\\sqrt[${n}]{${N}}`);
/** k√m as TeX, hiding k = 1 (√5) and the root when m = 1 (a whole number). */
const ks = (k, m) => (m === 1 ? `${k}` : `${k === 1 ? '' : k}\\sqrt{${m}}`);
/** p + q√m as TeX: 3 - 2\sqrt{5}, -1 + \sqrt{5}. */
const pq = (p, q, m) => `${p ? `${tex.num(p)} ${q < 0 ? '-' : '+'} ` : q < 0 ? '-' : ''}${ks(Math.abs(q), m)}`;
/** An index as TeX: -\frac{2}{3}, \frac{1}{2}. */
const idx = (neg, m, n) => `${neg ? '-' : ''}\\frac{${m}}{${n}}`;
/** H = k²·r with r square-free, as [k, r]. */
function sqfree(H) {
  for (let k = Math.floor(Math.sqrt(H)); k > 1; k--) if (H % (k * k) === 0) return [k, H / (k * k)];
  return [1, H];
}
/** A number answer for the fraction p/q: exact when it is not whole. */
const fracAnswer = (p, q, extra = {}) => {
  const g = gcd(p, q) || 1;
  return q / g === 1 ? {type: 'number', value: p / g, ...extra} : {type: 'number', value: p / q, exact: plain.frac(p, q), ...extra};
};
const SQUARE_FREE = [2, 3, 5, 6, 7, 10, 11];

/** Legs [c, s] meaning c√s (s = 1: a whole number), and every ordered pair of different legs, at least one a
 *  surd, whose hypotenuse is a whole number or simplifies to k√r with k > 1 (76 pairs). */
const LEGS = [[1, 2], [1, 3], [1, 5], [1, 6], [1, 7], [2, 2], [2, 3], [3, 2], [2, 5], [1, 10], [3, 3], [2, 6], [2, 1], [3, 1], [4, 1]];
const TRI_PAIRS = LEGS.flatMap(a => LEGS.filter(b => {
  if (a === b || (a[1] === 1 && b[1] === 1)) return false;
  const [k, rr] = sqfree(a[0] * a[0] * a[1] + b[0] * b[0] * b[1]);
  return rr === 1 || k > 1;
}).map(b => [a, b]));

/** Practice-card rectangle w × h (drawing units) with a label under it and one to its right. */
const rectFigure = (w, h, bottom, side) => ({
  view: [-0.5, w + 3.6, -1.3, h + 0.5], equal: true,
  items: [{rect: [[0, 0], w, h], color: 'blue', fill: true}, {label: [w / 2, 0], text: bottom, anchor: 's'},
    {label: [w, h / 2], text: side, anchor: 'e'}]
});

/** Practice-card right-angled triangle, legs w across and h up drawn to scale (at most 6 by 4); hyp label in pink. */
function triFigure(w, h, across, up, hyp) {
  const k = Math.min(6 / w, 4 / h), g = Math.max(1, 1.6 / Math.min(w * k, h * k)), W = w * k * g, H = h * k * g;
  return {view: [-2.4, W + 2.2, -1.1, H + 0.9], equal: true, aspect: 1.5, items: [
    {poly: [[0, 0], [W, 0], [0, H]], color: 'blue', fill: true}, {angle: [[W, 0], [0, 0], [0, H]], right: true, color: 'muted'},
    {label: [W / 2, 0], text: across, anchor: 's'}, {label: [0, H / 2], text: up, anchor: 'w'},
    {label: [W / 2, H / 2], text: hyp, anchor: 'ne', color: 'pink'}]};
}

// Video figures -------------------------------------------------------------------------------------
/** One bar of the 2^n chart at x, with its power below and its value on top. */
const bar = (x, v, power, value, id) => [{bars: {values: [v], labels: [power], x0: x}, id, color: 'blue'},
  {label: [x, v], text: value, anchor: 'n'}];
/** A cube drawn in oblique view: front face s × s at (x, y), depth offset (dx, dy). */
const cube = (x, y, s, dx, dy, color) => [
  {poly: [[x, y + s], [x + s, y + s], [x + s + dx, y + s + dy], [x + dx, y + s + dy]], color, fill: true},
  {poly: [[x + s, y], [x + s + dx, y + dy], [x + s + dx, y + s + dy], [x + s, y + s]], color, fill: true},
  {rect: [[x, y], s, s], color, fill: true}];

export default {
  id: 'number-indices',
  title: 'Fractional indices and surds',
  unit: 'number',
  tier: 'extended',
  requires: ['powers'],
  syllabus: {'0580': ['E1.7', 'E1.18', 'E2.4'], '0607': ['E1.7', 'E1.17', 'E2.4']},
  summary: 'Use zero, negative and fractional indices, simplify surds and rationalise denominators.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Indices and surds let you write numbers exactly: $\\sqrt{2}$ instead of $1.414\\ldots$, and $8^{-\\frac{2}{3}}$ as $\\frac{1}{4}$. Non-calculator papers ask for exact values all the time, and you will need them again for Pythagoras, trigonometry and A Level.',
    sections: [
      {
        title: 'Zero and negative indices',
        body: [
          'The **index** (or power) says how many times a number is multiplied by itself: $2^3 = 2 \\times 2 \\times 2 = 8$. Each time the index goes down by $1$, you divide by the base once more: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$, $2^{-2} = \\frac{1}{4}$.',
          'So any non-zero number to the power $0$ is $1$, and a negative index means "one over" the positive power: $7^{-2} = \\frac{1}{7^2} = \\frac{1}{49}$. The index laws agree: $2^{-3} \\times 2^4 = 2^{-3 + 4} = 2^1 = 2$.',
          'A negative index turns a fraction upside down: $\\left(\\frac{2}{3}\\right)^{-2} = \\left(\\frac{3}{2}\\right)^2 = \\frac{9}{4}$.'
        ],
        formula: 'a^0 = 1 \\qquad a^{-n} = \\dfrac{1}{a^n}',
        tip: 'A negative index never makes the answer negative: $5^{-2} = \\frac{1}{25}$, not $-25$.'
      },
      {
        title: 'Fractional indices',
        body: [
          'By the index laws, $9^{\\frac{1}{2}} \\times 9^{\\frac{1}{2}} = 9^{\\frac{1}{2} + \\frac{1}{2}} = 9^1 = 9$. So $9^{\\frac{1}{2}}$ is the number that multiplies by itself to make $9$: the square root, $3$. Picture a square of area $9$: its side is $9^{\\frac{1}{2}}$.',
          'In the same way $8^{\\frac{1}{3}} = \\sqrt[3]{8} = 2$ (a cube of volume $8$ has edges of $2$), and $16^{\\frac{1}{4}} = \\sqrt[4]{16} = 2$. The denominator of the index tells you which root.',
          'When the numerator is not $1$, the denominator is the root and the numerator is the power: $27^{\\frac{2}{3}} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9$. A minus sign as well means one over: $16^{-\\frac{3}{4}} = \\frac{1}{2^3} = \\frac{1}{8}$.',
          'To solve an equation such as $9^x = 27$, write both sides as powers of the same number: $3^{2x} = 3^3$. The bases match, so the indices are equal: $2x = 3$, so $x = \\frac{3}{2}$.'
        ],
        formula: 'a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m',
        tip: 'Take the root first, then the power: $\\left(\\sqrt[3]{27}\\right)^2 = 3^2$ is far easier than $\\sqrt[3]{27^2} = \\sqrt[3]{729}$, though both give $9$.'
      },
      {
        title: 'Surds: simplifying and collecting',
        body: [
          'A **surd** is a root that is not a whole number, such as $\\sqrt{2} = 1.41421\\ldots$ Its decimals never end or repeat, so writing $\\sqrt{2}$ is the only way to keep the value exact.',
          'Roots split over multiplication: $\\sqrt{ab} = \\sqrt{a} \\times \\sqrt{b}$. To simplify, find the biggest square number that divides into the number under the root: $\\sqrt{72} = \\sqrt{36 \\times 2} = 6\\sqrt{2}$. A picture shows why $\\sqrt{8} = 2\\sqrt{2}$: the diagonal of a $2$ by $2$ square is made of the diagonals of two $1$ by $1$ squares.',
          'Like surds collect like algebra: $\\sqrt{200} - \\sqrt{32} = 10\\sqrt{2} - 4\\sqrt{2} = 6\\sqrt{2}$, just as $10x - 4x = 6x$. Unlike surds do not combine: $\\sqrt{2} + \\sqrt{3}$ stays as it is.',
          'Brackets expand as usual, using $\\sqrt{a} \\times \\sqrt{a} = a$: $(2 + \\sqrt{3})^2 = 4 + 2\\sqrt{3} + 2\\sqrt{3} + 3 = 7 + 4\\sqrt{3}$, and $(3 + \\sqrt{2})(3 - \\sqrt{2}) = 9 - 2 = 7$.'
        ],
        formula: '\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}',
        tip: 'Roots do not split over a plus sign: $\\sqrt{9 + 16} = \\sqrt{25} = 5$, but $\\sqrt{9} + \\sqrt{16} = 7$.'
      },
      {
        title: 'Rationalising the denominator',
        body: [
          'An exact answer should not have a surd in its denominator. To remove one, multiply the top and the bottom by that surd. This is multiplying by $1$, so the value does not change: $\\dfrac{10}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}$.',
          'If the denominator has two terms, such as $\\sqrt{3} - 1$, multiply the top and bottom by the same terms with the opposite sign, $\\sqrt{3} + 1$. The bottom becomes a difference of two squares, so the surds cancel: $(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 3 - 1 = 2$. So $\\dfrac{1}{\\sqrt{3} - 1} = \\dfrac{\\sqrt{3} + 1}{2}$.'
        ],
        formula: '\\dfrac{a}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}',
        tip: 'Change the sign in the middle. Multiplying by $\\sqrt{3} - 1$ again gives $(\\sqrt{3} - 1)^2 = 4 - 2\\sqrt{3}$ on the bottom: still a surd.'
      }
    ],
    keyFacts: [
      {label: 'Zero and negative indices', tex: 'a^0 = 1, \\quad a^{-n} = \\dfrac{1}{a^n}'},
      {label: 'Fractional indices: root, then power', tex: 'a^{\\frac{1}{n}} = \\sqrt[n]{a}, \\quad a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m'},
      {label: 'Index laws', tex: 'a^m \\times a^n = a^{m + n}, \\quad a^m \\div a^n = a^{m - n}, \\quad (a^m)^n = a^{mn}'},
      {label: 'Multiplying and dividing surds', tex: '\\sqrt{ab} = \\sqrt{a}\\,\\sqrt{b}, \\quad \\sqrt{\\dfrac{a}{b}} = \\dfrac{\\sqrt{a}}{\\sqrt{b}}'},
      {label: 'Rationalising a single surd', tex: '\\dfrac{a}{\\sqrt{b}} = \\dfrac{a\\sqrt{b}}{b}'},
      {label: 'Rationalising with the opposite sign', tex: '\\dfrac{1}{a + \\sqrt{b}} = \\dfrac{a - \\sqrt{b}}{a^2 - b}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A negative fractional index',
      level: 2,
      question: 'Find the value of $27^{-\\frac{2}{3}}$.',
      steps: [
        {text: 'Deal with the three parts of the index one at a time. The denominator, $3$, says which root to take: the cube root.', tex: '\\sqrt[3]{27} = 3 \\quad \\text{because } 3^3 = 27'},
        {text: 'The numerator, $2$, is the power. Taking the root first keeps the numbers small.', tex: '3^2 = 9'},
        {text: 'The minus sign means "one over": a negative index gives a reciprocal, not a negative number.', tex: '27^{-\\frac{2}{3}} = \\dfrac{1}{27^{\\frac{2}{3}}} = \\dfrac{1}{9}'},
        {text: 'Check with the index laws: $27^{-\\frac{2}{3}} \\times 27^{\\frac{2}{3}} = 27^0 = 1$, and $\\frac{1}{9} \\times 9 = 1$ $\\checkmark$'}
      ],
      answer: '$\\dfrac{1}{9}$'
    },
    {
      title: 'Rationalising a two-term denominator',
      level: 2,
      question: 'Rationalise the denominator of $\\dfrac{4}{3 - \\sqrt{5}}$.',
      steps: [
        {text: 'The bottom has two terms, so multiplying by $\\sqrt{5}$ alone will not clear the surd. Multiply the top and bottom by $3 + \\sqrt{5}$: the same terms with the opposite sign. That is multiplying by $1$, so the value is unchanged.', tex: '\\dfrac{4}{3 - \\sqrt{5}} \\times \\dfrac{3 + \\sqrt{5}}{3 + \\sqrt{5}}'},
        {text: 'The bottom is a difference of two squares, $(a - b)(a + b) = a^2 - b^2$, so the surd terms cancel.', tex: '(3 - \\sqrt{5})(3 + \\sqrt{5}) = 9 + 3\\sqrt{5} - 3\\sqrt{5} - 5 = 4'},
        {text: 'The top is $4(3 + \\sqrt{5})$. Divide by the new denominator.', tex: '\\dfrac{4(3 + \\sqrt{5})}{4} = 3 + \\sqrt{5}'},
        {text: 'Sense check: $3 - \\sqrt{5} \\approx 0.76$ and $4 \\div 0.76 \\approx 5.2$, while $3 + \\sqrt{5} \\approx 5.24$ $\\checkmark$'}
      ],
      answer: '$3 + \\sqrt{5}$'
    },
    {
      title: 'Exam-style: a rectangle with surd sides',
      level: 3,
      question: 'A rectangle measures $(4 + \\sqrt{2})$ cm by $(4 - \\sqrt{2})$ cm. (a) Find the exact area of the rectangle. (b) Show that the diagonal of the rectangle is exactly $6$ cm.',
      steps: [
        {text: 'Area is length times width. Expand the brackets: four products. The two surd terms are opposites, so they cancel.', tex: '(4 + \\sqrt{2})(4 - \\sqrt{2}) = 16 - 4\\sqrt{2} + 4\\sqrt{2} - 2 = 14'},
        {text: 'So the area is a whole number, even though both sides are irrational.', tex: '\\text{Area} = 14 \\text{ cm}^2'},
        {text: 'The diagonal is the hypotenuse of a right-angled triangle whose shorter sides are the length and the width. Square each side, using $(\\sqrt{2})^2 = 2$.', tex: '(4 + \\sqrt{2})^2 = 16 + 8\\sqrt{2} + 2 = 18 + 8\\sqrt{2}'},
        {text: 'The width is the same with a minus sign, so its square has $-8\\sqrt{2}$.', tex: '(4 - \\sqrt{2})^2 = 16 - 8\\sqrt{2} + 2 = 18 - 8\\sqrt{2}'},
        {text: 'Add the two squares (Pythagoras). The surd terms cancel again, leaving a perfect square.', tex: 'd^2 = 18 + 8\\sqrt{2} + 18 - 8\\sqrt{2} = 36, \\quad d = \\sqrt{36} = 6'}
      ],
      answer: '(a) $14$ cm² (b) $d^2 = 36$, so the diagonal is $6$ cm, as required.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Making a negative index negative: $25^{-\\frac{1}{2}} = -5$.',
      right: '$25^{-\\frac{1}{2}} = \\dfrac{1}{25^{\\frac{1}{2}}} = \\dfrac{1}{5}$.',
      why: 'A negative index means "one over", not "minus". The pattern $2^1 = 2$, $2^0 = 1$, $2^{-1} = \\frac{1}{2}$, $2^{-2} = \\frac{1}{4}$ halves every time and never drops below zero.'
    },
    {
      wrong: 'Splitting a root over a plus sign: $\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 7$.',
      right: 'Add first, then take the root: $\\sqrt{9 + 16} = \\sqrt{25} = 5$.',
      why: 'Roots split over multiplication, $\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$, but not over addition. In a $3, 4, 5$ triangle the hypotenuse $\\sqrt{3^2 + 4^2} = 5$ is shorter than $3 + 4 = 7$. For the same reason $\\sqrt{2} + \\sqrt{3} \\ne \\sqrt{5}$.'
    },
    {
      wrong: 'Rationalising $\\dfrac{1}{\\sqrt{3} - 1}$ by multiplying the top and bottom by $\\sqrt{3} - 1$.',
      right: 'Change the sign: multiply by $\\dfrac{\\sqrt{3} + 1}{\\sqrt{3} + 1}$, so the bottom is $3 - 1 = 2$.',
      why: '$(\\sqrt{3} - 1)^2 = 4 - 2\\sqrt{3}$ still contains a surd. Only the opposite sign makes a difference of two squares, where the surd terms cancel.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the value of $7^{-2}$.',
      answer: {type: 'number', value: 1 / 49, exact: '1/49'},
      hint: 'A negative index means "one over" the same positive power.',
      solution: ['$7^{-2} = \\dfrac{1}{7^2}$', '$= \\dfrac{1}{49}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find the value of $81^{\\frac{1}{2}}$.',
      answer: {type: 'number', value: 9},
      hint: 'A power of one half means the square root.',
      solution: ['$81^{\\frac{1}{2}} = \\sqrt{81}$', '$= 9$, because $9 \\times 9 = 81$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the value of $64^{\\frac{1}{3}}$.',
      answer: {type: 'number', value: 4},
      hint: 'A power of one third means the cube root: which number, cubed, makes $64$?',
      solution: ['$64^{\\frac{1}{3}} = \\sqrt[3]{64}$', '$= 4$, because $4 \\times 4 \\times 4 = 64$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the value of $25^{-\\frac{1}{2}}$.',
      answer: {type: 'mcq', choices: ['$\\dfrac{1}{5}$', '$-5$', '$5$', '$-\\dfrac{25}{2}$'], correct: 0,
        why: {1: 'A negative index does not make the answer negative. It means "one over": $25^{-\\frac{1}{2}} = \\dfrac{1}{25^{\\frac{1}{2}}}$.',
          2: 'You found the square root but lost the minus sign in the index. It means one over: $\\dfrac{1}{5}$.',
          3: 'An index is not a multiplier: $25^{-\\frac{1}{2}}$ does not mean $25 \\times \\left(-\\frac{1}{2}\\right)$.'}},
      hint: 'Deal with the $\\frac{1}{2}$ first (which root?), then the minus sign.',
      solution: ['$25^{\\frac{1}{2}} = \\sqrt{25} = 5$', 'The minus sign means one over: $25^{-\\frac{1}{2}} = \\dfrac{1}{5}$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write $\\sqrt{20}$ in the form $k\\sqrt{5}$, where $k$ is an integer. Find $k$.',
      answer: {type: 'number', value: 2},
      hint: 'Which square number divides into $20$?',
      solution: ['$20 = 4 \\times 5$, and $4$ is a square number.', '$\\sqrt{20} = \\sqrt{4} \\times \\sqrt{5} = 2\\sqrt{5}$', 'So $k = 2$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Which of these is $\\sqrt{50}$ in its simplest form?',
      answer: {type: 'mcq', choices: ['$5\\sqrt{2}$', '$25\\sqrt{2}$', '$10$', '$2\\sqrt{5}$'], correct: 0,
        why: {1: 'You took out the square factor, $25$, but not its root. $\\sqrt{25} = 5$ comes outside.',
          2: '$\\sqrt{50}$ is not $\\sqrt{25} + \\sqrt{25}$: roots do not split over a plus sign. $\\sqrt{50}$ is about $7.07$.',
          3: 'The numbers are the wrong way round. $50 = 25 \\times 2$: the $\\sqrt{25} = 5$ goes outside and the $2$ stays under the root.'}},
      hint: 'Find the biggest square number that divides into $50$, and take its root outside.',
      solution: ['$50 = 25 \\times 2$, and $25$ is the biggest square factor.', '$\\sqrt{50} = \\sqrt{25} \\times \\sqrt{2} = 5\\sqrt{2}$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the value of $27^{\\frac{2}{3}}$.',
      answer: {type: 'number', value: 9},
      hint: 'The denominator of the index is the root and the numerator is the power. Take the root first.',
      solution: ['Cube root: $\\sqrt[3]{27} = 3$', 'Then square: $3^2 = 9$', 'So $27^{\\frac{2}{3}} = 9$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the value of $8^{-\\frac{2}{3}}$.',
      answer: {type: 'number', value: 0.25, exact: '1/4'},
      hint: 'Three parts: the $3$ is a root, the $2$ is a power, and the minus sign means one over.',
      solution: ['Cube root: $\\sqrt[3]{8} = 2$', 'Square: $2^2 = 4$', 'One over: $8^{-\\frac{2}{3}} = \\dfrac{1}{4}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the value of $4^{\\frac{3}{2}} \\div 4^{-\\frac{1}{2}}$.',
      answer: {type: 'number', value: 16},
      hint: 'Dividing powers of the same number: subtract the indices. Careful with the minus sign.',
      solution: ['$4^{\\frac{3}{2}} \\div 4^{-\\frac{1}{2}} = 4^{\\frac{3}{2} - \\left(-\\frac{1}{2}\\right)} = 4^{2}$', '$4^2 = 16$', 'Check: $4^{\\frac{3}{2}} = 2^3 = 8$ and $4^{-\\frac{1}{2}} = \\frac{1}{2}$, and $8 \\div \\frac{1}{2} = 16$ $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Write $\\sqrt{200} - \\sqrt{32}$ in the form $k\\sqrt{2}$. Find $k$.',
      answer: {type: 'number', value: 6},
      hint: 'Simplify each surd first, using the biggest square factor. Then collect them like $x$ terms.',
      solution: ['$\\sqrt{200} = \\sqrt{100 \\times 2} = 10\\sqrt{2}$', '$\\sqrt{32} = \\sqrt{16 \\times 2} = 4\\sqrt{2}$', '$10\\sqrt{2} - 4\\sqrt{2} = 6\\sqrt{2}$, so $k = 6$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Rationalise the denominator of $\\dfrac{10}{\\sqrt{5}}$, giving your answer in the form $k\\sqrt{5}$. Find $k$.',
      answer: {type: 'number', value: 2},
      hint: 'Multiply the top and the bottom by $\\sqrt{5}$. What is $\\sqrt{5} \\times \\sqrt{5}$?',
      solution: ['$\\dfrac{10}{\\sqrt{5}} \\times \\dfrac{\\sqrt{5}}{\\sqrt{5}} = \\dfrac{10\\sqrt{5}}{5}$', '$= 2\\sqrt{5}$, so $k = 2$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Expand and simplify $(3 + \\sqrt{2})(3 - \\sqrt{2})$.',
      answer: {type: 'number', value: 7},
      hint: 'Four products, as with any two brackets. What happens to the two surd terms?',
      solution: ['$(3 + \\sqrt{2})(3 - \\sqrt{2}) = 9 - 3\\sqrt{2} + 3\\sqrt{2} - 2$', 'The surd terms cancel: $9 - 2 = 7$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Expand and simplify $(2 + \\sqrt{3})^2$.',
      answer: {type: 'mcq', choices: ['$7 + 4\\sqrt{3}$', '$7$', '$7 + 2\\sqrt{3}$', '$4 + 4\\sqrt{3}$'], correct: 0,
        why: {1: 'Squaring each term misses the middle terms. $(2 + \\sqrt{3})^2$ means $(2 + \\sqrt{3})(2 + \\sqrt{3})$: four products.',
          2: 'There are two middle products, $2\\sqrt{3}$ and $2\\sqrt{3}$, so the surd term is $4\\sqrt{3}$.',
          3: '$\\sqrt{3} \\times \\sqrt{3} = 3$ is a number, so it joins the $4$: $4 + 3 = 7$.'}},
      hint: 'Write the bracket twice and find all four products. Remember $\\sqrt{3} \\times \\sqrt{3} = 3$.',
      solution: ['$(2 + \\sqrt{3})(2 + \\sqrt{3}) = 4 + 2\\sqrt{3} + 2\\sqrt{3} + 3$', '$= 7 + 4\\sqrt{3}$']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Solve $9^x = 27$.',
      answer: {type: 'number', value: 1.5, exact: '3/2'},
      hint: 'Write $9$ and $27$ as powers of the same number.',
      solution: ['$9 = 3^2$ and $27 = 3^3$, so $3^{2x} = 3^3$.', 'The bases are the same, so the indices are equal: $2x = 3$.', '$x = \\dfrac{3}{2}$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Rationalise the denominator of $\\dfrac{1}{\\sqrt{3} - 1}$. Write the answer in the form $\\dfrac{a + \\sqrt{b}}{c}$, where $a$, $b$ and $c$ are positive integers and the fraction is in its simplest form. Find $a + b + c$.',
      answer: {type: 'number', value: 6},
      hint: 'Multiply the top and bottom by the same two terms with the opposite sign between them.',
      solution: ['$\\dfrac{1}{\\sqrt{3} - 1} \\times \\dfrac{\\sqrt{3} + 1}{\\sqrt{3} + 1}$', 'Bottom: $(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 3 - 1 = 2$', 'So the answer is $\\dfrac{1 + \\sqrt{3}}{2}$, with $a = 1$, $b = 3$, $c = 2$.', '$a + b + c = 1 + 3 + 2 = 6$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the value of $\\left(\\dfrac{8}{27}\\right)^{-\\frac{2}{3}}$. Give your answer as a fraction.',
      answer: {type: 'number', value: 2.25, exact: '9/4'},
      hint: 'A negative index turns the fraction upside down. Then apply the root and the power to the top and the bottom.',
      solution: ['The minus sign flips the fraction: $\\left(\\dfrac{8}{27}\\right)^{-\\frac{2}{3}} = \\left(\\dfrac{27}{8}\\right)^{\\frac{2}{3}}$', 'Cube root: $\\sqrt[3]{\\dfrac{27}{8}} = \\dfrac{3}{2}$', 'Square: $\\left(\\dfrac{3}{2}\\right)^2 = \\dfrac{9}{4}$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Solve $5^{x + 1} = 25^x$.',
      answer: {type: 'number', value: 1},
      hint: 'Write $25$ as a power of $5$. Then the two indices must be equal.',
      solution: ['$25 = 5^2$, so $25^x = (5^2)^x = 5^{2x}$.', '$5^{x + 1} = 5^{2x}$, so $x + 1 = 2x$.', '$x = 1$. Check: $5^2 = 25 = 25^1$ $\\checkmark$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A rectangle has length $(5 + \\sqrt{3})$ cm and width $(5 - \\sqrt{3})$ cm. Find its area.',
      figure: rectFigure(6, 2.9, '$(5 + \\sqrt{3})$ cm', '$(5 - \\sqrt{3})$ cm'),
      answer: {type: 'number', value: 22, unit: 'cm²'},
      hint: 'Area is length times width. Expand the brackets and watch the surd terms.',
      solution: ['Area $= (5 + \\sqrt{3})(5 - \\sqrt{3})$', '$= 25 - 5\\sqrt{3} + 5\\sqrt{3} - 3$', '$= 22$ cm²']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'A right-angled triangle has shorter sides of $2\\sqrt{3}$ cm and $\\sqrt{6}$ cm. Its hypotenuse is $k\\sqrt{2}$ cm. Find $k$.',
      figure: triFigure(2 * Math.sqrt(3), Math.sqrt(6), '$2\\sqrt{3}$ cm', '$\\sqrt{6}$ cm', '$k\\sqrt{2}$'),
      answer: {type: 'number', value: 3},
      hint: 'Use Pythagoras. Square each side first: $(2\\sqrt{3})^2 = 4 \\times 3$.',
      solution: ['$(2\\sqrt{3})^2 = 4 \\times 3 = 12$ and $(\\sqrt{6})^2 = 6$', 'Hypotenuse$^2 = 12 + 6 = 18$', 'Hypotenuse $= \\sqrt{18} = \\sqrt{9 \\times 2} = 3\\sqrt{2}$ cm, so $k = 3$.']
    },
    {
      id: 'q20', level: 3, calc: false,
      prompt: 'Find the value of $(\\sqrt{8} + \\sqrt{18})^2$.',
      answer: {type: 'number', value: 50},
      hint: 'Simplify $\\sqrt{8}$ and $\\sqrt{18}$ first: they are like surds, so they collect into one.',
      solution: ['$\\sqrt{8} = 2\\sqrt{2}$ and $\\sqrt{18} = 3\\sqrt{2}$', '$\\sqrt{8} + \\sqrt{18} = 5\\sqrt{2}$', '$(5\\sqrt{2})^2 = 25 \\times 2 = 50$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // a^{-n}, N^{1/n}, N^{-1/n}, a^0 + b^{-1}
      id: 'g-index-eval', level: 1,
      make(r) {
        const kind = r.pick(['neg', 'neg', 'root', 'negroot', 'zero']);
        if (kind === 'neg') {
          const a = r.int(2, 12), n = a <= 3 ? r.int(1, 4) : a <= 5 ? r.int(1, 3) : r.int(1, 2), v = a ** n;
          return {
            level: 1, calc: false,
            prompt: `Find the value of $${a}^{-${n}}$.`,
            answer: {type: 'number', value: 1 / v, exact: `1/${v}`},
            hint: 'A negative index means "one over" the same positive power.',
            solution: n === 1 ? [`A negative index means one over: $${a}^{-1} = \\dfrac{1}{${a}}$`]
              : [`$${a}^{-${n}} = \\dfrac{1}{${a}^{${n}}}$`, `$${a}^{${n}} = ${v}$, so $${a}^{-${n}} = \\dfrac{1}{${v}}$`]
          };
        }
        if (kind === 'zero') {
          const a = r.int(2, 12), b = r.int(2, 9), times = r.chance(0.4);
          return {
            level: 1, calc: false,
            prompt: `Find the value of $${a}^0 ${times ? '\\times' : '+'} ${b}^{-${times ? 2 : 1}}$.`,
            answer: times ? {type: 'number', value: 1 / (b * b), exact: `1/${b * b}`} : fracAnswer(b + 1, b),
            hint: 'Any non-zero number to the power $0$ is $1$. A negative index means one over.',
            solution: [`$${a}^0 = 1$`, times ? `$${b}^{-2} = \\dfrac{1}{${b}^2} = \\dfrac{1}{${b * b}}$` : `$${b}^{-1} = \\dfrac{1}{${b}}$`,
              times ? `$1 \\times \\dfrac{1}{${b * b}} = \\dfrac{1}{${b * b}}$` : `$1 + \\dfrac{1}{${b}} = ${tex.frac(b + 1, b)}$`]
          };
        }
        const n = r.pick([2, 2, 3, 3, 4, 5]);
        const b = r.pick({2: [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15], 3: [2, 3, 4, 5, 6, 10], 4: [2, 3, 4], 5: [2, 3]}[n]), N = b ** n;
        const neg = kind === 'negroot';
        return {
          level: 1, calc: false,
          prompt: `Find the value of $${N}^{${idx(neg, 1, n)}}$.`,
          answer: neg ? {type: 'number', value: 1 / b, exact: `1/${b}`} : {type: 'number', value: b},
          hint: `A power of $\\frac{1}{${n}}$ means the ${ROOT_WORD[n]}.${neg ? ' Then deal with the minus sign.' : ''}`,
          solution: [`$${N}^{\\frac{1}{${n}}} = ${root(N, n)} = ${b}$, because $${b}^{${n}} = ${N}$.`,
            ...(neg ? [`The minus sign means one over: $${N}^{-\\frac{1}{${n}}} = \\dfrac{1}{${b}}$`] : [])]
        };
      }
    },
    {
      // √(k²m) = k√m (find k), or k√m = √N (find N)
      id: 'g-surd-simplify', level: 1,
      make(r) {
        const m = r.pick(SQUARE_FREE), k = r.int(2, Math.min(10, Math.floor(Math.sqrt(300 / m)))), N = k * k * m;
        if (r.chance(0.3)) {
          return {
            level: 1, calc: false,
            prompt: `Write $${k}\\sqrt{${m}}$ as the square root of a single whole number, $\\sqrt{N}$. Find $N$.`,
            answer: {type: 'number', value: N},
            hint: `Write $${k}$ as a square root first, then put the two roots together.`,
            solution: [`$${k} = \\sqrt{${k * k}}$`, `$${k}\\sqrt{${m}} = \\sqrt{${k * k}} \\times \\sqrt{${m}} = \\sqrt{${k * k} \\times ${m}} = \\sqrt{${N}}$`, `So $N = ${N}$.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `Write $\\sqrt{${N}}$ in the form $k\\sqrt{${m}}$, where $k$ is an integer. Find $k$.`,
          answer: {type: 'number', value: k},
          hint: `Find the biggest square number that divides into $${N}$.`,
          solution: [`$${N} = ${k * k} \\times ${m}$, and $${k * k}$ is a square number.`, `$\\sqrt{${N}} = \\sqrt{${k * k}} \\times \\sqrt{${m}} = ${k}\\sqrt{${m}}$`, `So $k = ${k}$.`]
        };
      }
    },
    {
      // N^{±m/n} with a whole-number or a fraction base
      id: 'g-frac-power', level: 2,
      make(r) {
        const neg = r.chance(0.5);
        if (r.chance(0.3)) {
          const n = r.pick([2, 3]);
          const [p, q] = r.pick(n === 2 ? [[1, 2], [2, 3], [3, 4], [2, 5], [4, 5], [3, 2], [5, 3], [7, 2]] : [[1, 2], [2, 3], [3, 4], [2, 5], [3, 2], [4, 3]]);
          const m = n === 2 ? r.pick([1, 3]) : r.pick([1, 2]), P = p ** n, Q = q ** n;
          const sign = neg || m === 1;   // m = 1 with no minus sign would be a plain root
          const [tp, tq] = sign ? [q, p] : [p, q];
          return {
            level: 2, calc: false,
            prompt: `Find the value of $\\left(\\dfrac{${P}}{${Q}}\\right)^{${idx(sign, m, n)}}$. Give your answer as a fraction.`,
            answer: fracAnswer(tp ** m, tq ** m),
            hint: `${sign ? 'A negative index turns the fraction upside down. Then take' : 'Take'} the ${ROOT_WORD[n]} of the top and of the bottom${m > 1 ? `, and raise to the power $${m}$` : ''}.`,
            solution: [...(sign ? [`The minus sign flips the fraction: $\\left(\\dfrac{${tp ** n}}{${tq ** n}}\\right)^{\\frac{${m}}{${n}}}$`] : []),
              `${ROOT_WORD[n][0].toUpperCase()}${ROOT_WORD[n].slice(1)}: $${root(`\\dfrac{${tp ** n}}{${tq ** n}}`, n)} = \\dfrac{${tp}}{${tq}}$`,
              ...(m > 1 ? [`Power $${m}$: $\\left(\\dfrac{${tp}}{${tq}}\\right)^{${m}} = ${tex.frac(tp ** m, tq ** m)}$`] : [])]
          };
        }
        const n = r.pick([2, 2, 3, 3, 4, 5]);
        const b = r.pick({2: [2, 3, 4, 5, 6, 7, 8, 9, 10], 3: [2, 3, 4, 5, 10], 4: [2, 3], 5: [2]}[n]), N = b ** n;
        const m = r.pick([2, 3, 4, 5].filter(k => gcd(k, n) === 1 && b ** k <= 1000));
        const v = b ** m;
        return {
          level: 2, calc: false,
          prompt: `Find the value of $${N}^{${idx(neg, m, n)}}$.`,
          answer: neg ? {type: 'number', value: 1 / v, exact: `1/${v}`} : {type: 'number', value: v},
          hint: `The denominator of the index is the root and the numerator is the power.${neg ? ' The minus sign means one over.' : ''}`,
          solution: [`Root: the denominator $${n}$ means the ${ROOT_WORD[n]}, and $${root(N, n)} = ${b}$.`,
            `Power: the numerator is $${m}$, and $${b}^{${m}} = ${v}$.`,
            neg ? `The minus sign means one over: $${N}^{${idx(true, m, n)}} = \\dfrac{1}{${v}}$` : `So $${N}^{${idx(false, m, n)}} = ${v}$.`]
        };
      }
    },
    {
      // A√(p²m) ± B√(q²m) = k√m
      id: 'g-surd-collect', level: 2,
      make(r) {
        const m = r.pick([2, 3, 5, 6, 7]), lim = Math.min(10, Math.floor(Math.sqrt(300 / m)));
        const p = r.int(2, lim);
        let q = r.int(1, lim);
        if (q === p) q = p > 2 ? p - 1 : 3;
        let t1 = [r.pick([1, 1, 1, 2, 3]), p], t2 = [r.pick([1, 1, 2]), q];
        let minus = r.chance(0.5);
        if (minus && t1[0] * t1[1] < t2[0] * t2[1]) [t1, t2] = [t2, t1];
        if (t1[0] * t1[1] === t2[0] * t2[1]) minus = false;
        const term = ([A, s]) => (s === 1 ? ks(A, m) : `${A === 1 ? '' : A}\\sqrt{${s * s * m}}`);
        const c1 = t1[0] * t1[1], c2 = t2[0] * t2[1], k = minus ? c1 - c2 : c1 + c2, op = minus ? '-' : '+';
        const simp = ([A, s]) => `$\\sqrt{${s * s * m}} = \\sqrt{${s * s} \\times ${m}} = ${s}\\sqrt{${m}}$${A > 1 ? `, so $${A}\\sqrt{${s * s * m}} = ${A * s}\\sqrt{${m}}$` : ''}`;
        const expr = `${term(t1)} ${op} ${term(t2)}`;
        return {
          level: 2, calc: false,
          prompt: `Write $${expr}$ in the form $k\\sqrt{${m}}$. Find $k$.`,
          answer: {type: 'number', value: k},
          hint: 'Simplify each surd first, using the biggest square factor of the number under the root. Then collect like surds.',
          solution: [...[t1, t2].filter(t => t[1] > 1).map(simp),
            `$${expr} = ${ks(c1, m)} ${op} ${ks(c2, m)}$`,
            `These are like surds, so combine them like $x$ terms: $${ks(k, m)}$. So $k = ${k}$.`]
        };
      }
    },
    {
      // c/√m or c/(b√m) = k√m
      id: 'g-rationalise', level: 2,
      make(r) {
        const m = r.pick([2, 3, 5, 6, 7, 10]), b = r.chance(0.35) ? r.int(2, 4) : 1;
        let c = r.int(b === 1 ? 1 : 2, 12);
        if (c === b) c += 1;   // c/(c√m) would cancel to 1/√m before any rationalising
        const den = b * m;
        const kt = tex.frac(c, den), bot = `${b === 1 ? '' : b}\\sqrt{${m}}`;
        return {
          level: 2, calc: false,
          prompt: `Rationalise the denominator of $\\dfrac{${c}}{${bot}}$, giving your answer in the form $k\\sqrt{${m}}$. Find $k$.`,
          answer: fracAnswer(c, den),
          hint: `Multiply the top and the bottom by $\\sqrt{${m}}$: that is multiplying by $1$, so the value does not change.`,
          solution: [`$\\dfrac{${c}}{${bot}} \\times \\dfrac{\\sqrt{${m}}}{\\sqrt{${m}}} = \\dfrac{${c === 1 ? '' : c}\\sqrt{${m}}}{${den}}$, because $\\sqrt{${m}} \\times \\sqrt{${m}} = ${m}$.`,
            `$\\dfrac{${c === 1 ? '' : c}\\sqrt{${m}}}{${den}} = ${kt === '1' ? '' : kt}\\sqrt{${m}}$, so $k = ${kt}$.`]
        };
      }
    },
    {
      // c/(a ± √m) or c/(√m − a), multiplying by the conjugate; answer p + q√m
      id: 'g-conjugate', level: 3,
      make(r) {
        let a = r.int(1, 5), m = r.pick(SQUARE_FREE), kind = r.pick(['plus', 'minus', 'rootminus']);
        for (let t = 0; t < 20 && (a * a === m || Math.abs(a * a - m) > 12); t++) { a = a % 5 + 1; m = SQUARE_FREE[(SQUARE_FREE.indexOf(m) + t) % 7]; }
        if (kind === 'rootminus' && a * a > m) kind = 'minus';
        const d = kind === 'rootminus' ? m - a * a : a * a - m;
        const c = Math.abs(d) * (Math.abs(d) === 1 ? r.int(2, 6) : r.int(1, 3));
        const D = kind === 'plus' ? `${a} + \\sqrt{${m}}` : kind === 'minus' ? `${a} - \\sqrt{${m}}` : `\\sqrt{${m}} - ${a}`;
        const C = kind === 'plus' ? `${a} - \\sqrt{${m}}` : kind === 'minus' ? `${a} + \\sqrt{${m}}` : `\\sqrt{${m}} + ${a}`;
        const sq = kind === 'rootminus' ? `${m} - ${a * a}` : `${a * a} - ${m}`;
        const top = kind === 'plus' ? [c * a, -c] : [c * a, c];
        const P = top[0] / d, Q = top[1] / d;
        return {
          level: 3, calc: false,
          prompt: `Rationalise the denominator of $\\dfrac{${c}}{${D}}$. Write the answer in the form $p + q\\sqrt{${m}}$, where $p$ and $q$ are integers. Find $p + q$.`,
          answer: {type: 'number', value: P + Q},
          hint: `Multiply the top and the bottom by $${C}$: the same two terms with the opposite sign between them.`,
          solution: [`$\\dfrac{${c}}{${D}} \\times \\dfrac{${C}}{${C}}$`,
            `Bottom: $(${D})(${C}) = ${sq} = ${d}$, because the surd terms cancel.`,
            `Top: $${c}(${C}) = ${pq(top[0], top[1], m)}$`,
            `$\\dfrac{${pq(top[0], top[1], m)}}{${d}} = ${pq(P, Q, m)}$, so $p = ${P}$ and $q = ${Q}$.`, `$p + q = ${P + Q}$`]
        };
      }
    },
    {
      // A^x = B or 1/B, and A^(x + p) = B^x, with A and B powers of the same base
      id: 'g-index-equation', level: 3,
      make(r) {
        const g = r.pick([2, 2, 3, 5]), top = {2: 5, 3: 4, 5: 3}[g];
        let al = r.int(1, top), be = r.int(1, top);
        if (be === al) be = al === top ? 1 : al + 1;
        const A = g ** al, B = g ** be, pw = e => (e === 1 ? `${g}` : `${g}^{${e}}`);
        if (r.chance(0.55)) {
          if (al === 1) [al, be] = [be, al];   // a base that is itself a power of g
          const A1 = g ** al, B1 = g ** be, neg = r.chance(0.45), num = neg ? -be : be;
          return {
            level: 3, calc: false,
            prompt: `Solve $${A1}^x = ${neg ? `\\dfrac{1}{${B1}}` : B1}$.`,
            answer: fracAnswer(num, al),
            hint: `Write both sides as powers of $${g}$.${neg ? ' A fraction one over a power has a negative index.' : ''}`,
            solution: [`$${A1} = ${pw(al)}$ and $${neg ? `\\dfrac{1}{${B1}}` : B1} = ${g}^{${num}}$`, `So $${g}^{${al}x} = ${g}^{${num}}$.`,
              `The bases are the same, so the indices are equal: $${al}x = ${num}$, so $x = ${tex.frac(num, al)}$.`]
          };
        }
        const p = r.pick([1, 1, 2, 3, -1, -2]), sx = `x ${p > 0 ? '+' : '-'} ${Math.abs(p)}`;
        const lhs = al === 1 ? sx : `${al}(${sx})`, num = al * p, den = be - al, rhs = be === 1 ? 'x' : `${be}x`;
        const known = [al > 1 ? `$${A} = ${pw(al)}$` : '', be > 1 ? `$${B} = ${pw(be)}$` : ''].filter(Boolean).join(' and ');
        return {
          level: 3, calc: false,
          prompt: `Solve $${A}^{${sx}} = ${B}^{x}$.`,
          answer: fracAnswer(num, den),
          hint: `Write both sides as powers of $${g}$. Then the indices must be equal.`,
          solution: [`${known}, so $${g}^{${lhs}} = ${g}^{${rhs}}$.`,
            `The bases are the same, so the indices are equal: $${lhs} = ${rhs}$`,
            al === 1 ? `Subtract $x$ from both sides: $${tex.num(num)} = ${tex.coef(den, 'x', true)}$`
              : `Expand the bracket: $${al}x ${num < 0 ? '-' : '+'} ${Math.abs(num)} = ${rhs}$, so $${tex.num(num)} = ${tex.coef(den, 'x', true)}$`,
            `$x = ${tex.frac(num, den)}$`]
        };
      }
    },
    {
      // Surds and indices in shapes: rectangle (a + √m)(a − √m), square side from its area, cube faces, surd triangle
      id: 'g-surd-shapes', level: 3,
      make(r) {
        const kind = r.pick(['rect', 'square', 'cube', 'tri', 'tri']);
        if (kind === 'rect') {
          const a = r.int(2, 6), m = r.pick(SQUARE_FREE.filter(s => s < a * a)), w = 6, h = Math.max(1.6, Math.min(3.6, 6 * (a - Math.sqrt(m)) / (a + Math.sqrt(m))));
          const u = r.pick(['cm', 'm']);
          return {
            level: 3, calc: false,
            prompt: `A rectangle has length $(${a} + \\sqrt{${m}})$ ${u} and width $(${a} - \\sqrt{${m}})$ ${u}. Find its area.`,
            figure: rectFigure(w, h, `$(${a} + \\sqrt{${m}})$ ${u}`, `$(${a} - \\sqrt{${m}})$ ${u}`),
            answer: {type: 'number', value: a * a - m, unit: `${u}²`},
            hint: 'Area is length times width. Expand the brackets: what happens to the two surd terms?',
            solution: [`Area $= (${a} + \\sqrt{${m}})(${a} - \\sqrt{${m}})$`, `$= ${a * a} - ${a}\\sqrt{${m}} + ${a}\\sqrt{${m}} - ${m}$`, `$= ${a * a - m}$ ${u}²`]
          };
        }
        if (kind === 'square') {
          const m = r.pick([2, 3, 5, 6, 7]), k = r.int(2, 6), N = k * k * m;
          return {
            level: 3, calc: false,
            prompt: `A square has an area of $${N}$ cm². The length of its side is $k\\sqrt{${m}}$ cm. Find $k$.`,
            answer: {type: 'number', value: k},
            hint: 'The side is the square root of the area. Simplify that surd.',
            solution: [`Side $= \\sqrt{${N}}$ cm`, `$${N} = ${k * k} \\times ${m}$, so $\\sqrt{${N}} = \\sqrt{${k * k}} \\times \\sqrt{${m}} = ${k}\\sqrt{${m}}$`, `So $k = ${k}$.`]
          };
        }
        if (kind === 'cube') {
          const b = r.int(2, 6), V = b ** 3, F = b * b;
          if (r.chance(0.5)) {
            return {
              level: 3, calc: false,
              prompt: `A cube has a volume of $${V}$ cm³. Find the area of one face. (This is $${V}^{\\frac{2}{3}}$.)`,
              answer: {type: 'number', value: F, unit: 'cm²'},
              hint: 'First find the length of one edge: which number, cubed, gives the volume?',
              solution: [`Edge $= \\sqrt[3]{${V}} = ${V}^{\\frac{1}{3}} = ${b}$ cm`, `One face is a square: area $= ${b}^2 = ${F}$ cm²`, `So $${V}^{\\frac{2}{3}} = ${F}$.`]
            };
          }
          return {
            level: 3, calc: false,
            prompt: `Each face of a cube has an area of $${F}$ cm². Find the volume of the cube. (This is $${F}^{\\frac{3}{2}}$.)`,
            answer: {type: 'number', value: V, unit: 'cm³'},
            hint: 'First find the length of one edge from the area of a face.',
            solution: [`Edge $= \\sqrt{${F}} = ${F}^{\\frac{1}{2}} = ${b}$ cm`, `Volume $= ${b}^3 = ${V}$ cm³`, `So $${F}^{\\frac{3}{2}} = ${V}$.`]
          };
        }
        const [s1, s2] = r.pick(TRI_PAIRS), H = s1[0] * s1[0] * s1[1] + s2[0] * s2[0] * s2[1], [k, rr] = sqfree(H);
        const L =([c, s]) => ks(c, s), v = ([c, s]) => c * Math.sqrt(s), sqv = ([c, s]) => c * c * s;
        const sqLine = ([c, s]) => (s === 1 ? `${c}^2 = ${c * c}` : c === 1 ? `(\\sqrt{${s}})^2 = ${s}` : `(${c}\\sqrt{${s}})^2 = ${c * c} \\times ${s} = ${c * c * s}`);
        const whole = rr === 1;
        return {
          level: 3, calc: false,
          prompt: `A right-angled triangle has shorter sides of $${L(s1)}$ cm and $${L(s2)}$ cm. ${whole ? 'Find the length of the hypotenuse.' : `Its hypotenuse is $k\\sqrt{${rr}}$ cm. Find $k$.`}`,
          figure: triFigure(v(s1), v(s2), `$${L(s1)}$ cm`, `$${L(s2)}$ cm`, whole ? '$h$' : `$k\\sqrt{${rr}}$`),
          answer: whole ? {type: 'number', value: k, unit: 'cm'} : {type: 'number', value: k},
          hint: 'Use Pythagoras: square each shorter side, add, then take the square root. Simplify the surd at the end.',
          solution: [`$${sqLine(s1)}$ and $${sqLine(s2)}$`, `Hypotenuse$^2 = ${sqv(s1)} + ${sqv(s2)} = ${H}$`,
            whole ? `Hypotenuse $= \\sqrt{${H}} = ${k}$ cm` : `Hypotenuse $= \\sqrt{${H}} = \\sqrt{${k * k} \\times ${rr}} = ${k}\\sqrt{${rr}}$ cm, so $k = ${k}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colours: powers and bars blue; roots and unknown sides pink; the cube's face area and like surds yellow.
  // The surd scene uses a unit of 2.2: the 1 by 1 square is 2.2 wide, the 2 by 2 square 4.4.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'figure',
        figure: {view: [-0.3, 6.3, -1.4, 9.6]},
        beats: [
          {say: 'Two cubed is eight. Two squared is four. Two to the power one is two.',
            do: [{title: 'Indices and surds'},
              {draw: [...bar(0.5, 8, '$2^3$', '$8$', 'b3'), ...bar(1.5, 4, '$2^2$', '$4$', 'b2'), ...bar(2.5, 2, '$2^1$', '$2$', 'b1')]},
              {math: '2^3 = 8 \\qquad 2^2 = 4 \\qquad 2^1 = 2', id: 'm1'}]},
          {say: 'Each time the power drops by one, the value halves. So two to the power zero is one.',
            do: [{draw: bar(3.5, 1, '$2^0$', '$1$', 'b0')}, {math: '2^0 = 1', id: 'm0', note: 'the power drops by one: divide by $2$'}]},
          {say: 'Keep halving. Two to the minus one is a half, and two to the minus two is a quarter.',
            do: [{draw: [...bar(4.5, 0.5, '$2^{-1}$', '$\\tfrac{1}{2}$', 'n1'), ...bar(5.5, 0.25, '$2^{-2}$', '$\\tfrac{1}{4}$', 'n2')]},
              {math: '2^{-1} = \\tfrac{1}{2} \\qquad 2^{-2} = \\tfrac{1}{4}', id: 'mn'}]},
          {say: 'So a negative power means one over. The bars shrink, but never below zero: never negative.',
            do: [{highlight: 'n1'}, {highlight: 'n2'}, {math: 'a^{-n} = \\tfrac{1}{a^n}', id: 'rule', note: 'small, but never negative'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Fractional indices',
        layout: 'split',
        figure: {view: [-0.9, 5.6, -1.1, 7.3], equal: true},
        beats: [
          {say: 'What could a power of one half mean? Start with a square of area nine.',
            do: [{title: 'Fractional indices'},
              {draw: [{rect: [[0, 3.8], 3, 3], color: 'blue', fill: true}, {seg: [[1, 3.8], [1, 6.8]], color: 'muted', dashed: true},
                {seg: [[2, 3.8], [2, 6.8]], color: 'muted', dashed: true}, {seg: [[0, 4.8], [3, 4.8]], color: 'muted', dashed: true},
                {seg: [[0, 5.8], [3, 5.8]], color: 'muted', dashed: true}, {label: [3.2, 5.3], text: 'area $9$', anchor: 'e'}]}]},
          {say: 'Its side times itself makes nine. In powers: nine to the half, times nine to the half, is nine.',
            do: [{draw: {label: [1.5, 3.8], text: '$9^{\\frac{1}{2}}$', anchor: 's', color: 'pink'}},
              {math: '9^{\\frac12} \\times 9^{\\frac12} = 9^{\\frac12 + \\frac12} = 9^1', id: 'law'}]},
          {say: 'So nine to the half is the side: the square root of nine, three.',
            do: [{math: '9^{\\frac12} = \\sqrt{9} = 3', id: 'r2'}, {box: 'r2'}, {draw: {label: [0, 5.3], text: '$3$', anchor: 'w', color: 'pink'}}]},
          {say: 'Likewise, a cube of volume eight has edges of eight to the power one third: the cube root, two.',
            do: [{draw: [...cube(0.4, 0, 2, 0.9, 0.7, 'green'), {label: [3.5, 1.35], text: 'volume $8$', anchor: 'e'}]},
              {draw: {label: [1.4, 0], text: '$8^{\\frac{1}{3}} = 2$', anchor: 's', color: 'pink'}},
              {math: '8^{\\frac13} = \\sqrt[3]{8} = 2', id: 'r3'}]},
          {say: 'So the denominator of the power tells you which root to take.',
            do: [{math: 'a^{\\frac{1}{n}} = \\sqrt[n]{a}', id: 'rule', note: 'the denominator says which root'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Root, then power',
        layout: 'split',
        figure: {view: [-1.2, 5.4, -1.3, 5.3], equal: true},
        beats: [
          {say: 'Now twenty seven to the two thirds. Here the power has two jobs.',
            do: [{title: 'Root, then power'}, {math: '27^{\\frac{2}{3}}', id: 'q'},
              {draw: [...cube(0, 0, 3, 1.2, 1, 'green'), {label: [2.1, 4], text: 'volume $27$', anchor: 'n'}]}]},
          {say: 'The three on the bottom means cube root. A cube of volume twenty seven has edges of three.',
            do: [{math: '\\sqrt[3]{27} = 3', id: 's1', note: 'bottom: the root'}, {draw: {label: [1.5, 0], text: '$3$', anchor: 's', color: 'pink'}}]},
          {say: 'The two on top means square it. Three squared is nine, the area of one face.',
            do: [{draw: [{rect: [[0, 0], 3, 3], id: 'face', color: 'yellow', fill: true}, {seg: [[1, 0], [1, 3]], color: 'muted', dashed: true},
              {seg: [[2, 0], [2, 3]], color: 'muted', dashed: true}, {seg: [[0, 1], [3, 1]], color: 'muted', dashed: true}, {seg: [[0, 2], [3, 2]], color: 'muted', dashed: true},
              {label: [1.5, 1.5], text: '$9$'}]},
            {math: '27^{\\frac23} = 3^2 = 9', id: 'ans', note: 'top: the power'}, {box: 'ans'}]},
          {say: 'Root first keeps the numbers small. And if the power is negative, finish with one over.',
            do: [{math: '27^{-\\frac23} = \\dfrac{1}{9}', id: 'neg', note: 'minus: one over'}]},
          {say: 'Your turn. Find the value of sixteen to the minus three quarters.',
            do: [{clear: 'all'}, {math: '16^{-\\frac{3}{4}}', id: 'tq'}, {try: 'Find the value of $16^{-\\frac{3}{4}}$.', seconds: 7}]},
          {say: 'The fourth root of sixteen is two. Two cubed is eight. The minus sign gives one eighth.',
            do: [{answer: '$\\sqrt[4]{16} = 2$ and $2^3 = 8$, so $16^{-\\frac{3}{4}} = \\dfrac{1}{8}$'}]}
        ]
      },
      {
        chapter: 'Surds',
        layout: 'split',
        figure: {view: [-1, 5.4, -1, 5.3], equal: true},
        beats: [
          {say: 'By Pythagoras, a square with sides of one has a diagonal of root two.',
            do: [{title: 'Surds'},
              {draw: [{rect: [[0, 0], 2.2, 2.2], color: 'blue', fill: true}, {label: [1.1, 0], text: '$1$', anchor: 's'}, {label: [0, 1.1], text: '$1$', anchor: 'w'},
                {seg: [[0, 0], [2.2, 2.2]], id: 'd1', color: 'pink', label: '$\\sqrt{2}$', anchor: 'se'}]},
              {math: 'd^2 = 1^2 + 1^2 = 2', id: 'p1'}]},
          {say: 'Root two is one point four one four, and so on, never repeating. So we leave it exact, as a surd.',
            do: [{math: 'd = \\sqrt{2} = 1.4142\\ldots', id: 'p2'}, {text: 'A **surd** is a root left exact, like $\\sqrt{2}$.', tone: 'accent'}]},
          {say: 'A square with sides of two has a diagonal of root eight.',
            do: [{draw: [{rect: [[0, 0], 4.4, 4.4], color: 'white'}, {seg: [[2.2, 0], [2.2, 4.4]], color: 'muted', dashed: true}, {seg: [[0, 2.2], [4.4, 2.2]], color: 'muted', dashed: true},
              {label: [2.2, 4.4], text: '$2$', anchor: 'n'}, {label: [4.4, 2.2], text: '$2$', anchor: 'e'}]},
            {draw: {seg: [[0, 0], [4.4, 4.4]], id: 'd2', color: 'yellow', label: '$\\sqrt{8}$', labelAt: 0.75, anchor: 'nw'}},
            {math: 'd^2 = 2^2 + 2^2 = 8', id: 'p3'}]},
          {say: 'But the long diagonal is just two short ones, end to end. So root eight equals two root two.',
            do: [{draw: [{seg: [[0, 0], [2.2, 2.2]], color: 'pink'}, {seg: [[2.2, 2.2], [4.4, 4.4]], id: 'h2', color: 'pink', label: '$\\sqrt{2}$', anchor: 'se'}]},
              {math: '\\sqrt{8} = 2\\sqrt{2}', id: 'res'}, {box: 'res'}]}
        ]
      },
      {
        chapter: 'Simplifying surds',
        layout: 'board',
        beats: [
          {say: 'To simplify a surd, find its biggest square factor. For root seventy two, that is thirty six.',
            do: [{title: 'Simplifying surds'}, {math: '\\sqrt{72} = \\sqrt{36 \\times 2}', id: 's1', note: '$36$ is the biggest square factor'}]},
          {say: 'Split the root: root thirty six is six, so root seventy two is six root two.',
            do: [{math: '= \\sqrt{36} \\times \\sqrt{2} = 6\\sqrt{2}', id: 's2', note: '$\\sqrt{ab} = \\sqrt{a}\\sqrt{b}$'}, {box: 's2'}]},
          {say: 'Surds collect like algebra. Root two hundred is ten root two, and root thirty two is four root two.',
            do: [{math: '\\sqrt{200} - \\sqrt{32}', id: 'a1'}, {math: '= 10\\sqrt{2} - 4\\sqrt{2}', id: 'a2', note: '$\\sqrt{100 \\times 2}$ and $\\sqrt{16 \\times 2}$'}]},
          {say: 'These are like surds, so subtract, just like ten x minus four x. Six root two.',
            do: [{math: '= 6\\sqrt{2}', id: 'a3', note: 'like $10x - 4x = 6x$'}, {box: 'a3'}]},
          {say: 'Your turn. Simplify root fifty plus root eighteen.',
            do: [{clear: 'board'}, {math: '\\sqrt{50} + \\sqrt{18}', id: 'tq'}, {try: 'Simplify $\\sqrt{50} + \\sqrt{18}$.', seconds: 7}]},
          {say: 'Five root two, plus three root two, makes eight root two.',
            do: [{answer: '$5\\sqrt{2} + 3\\sqrt{2} = 8\\sqrt{2}$'}]}
        ]
      },
      {
        chapter: 'Rationalising',
        layout: 'board',
        beats: [
          {say: 'Exact answers should not have a surd on the bottom. Take ten over root five.',
            do: [{title: 'Rationalising the denominator'}, {math: '\\dfrac{10}{\\sqrt{5}}', id: 'q'}]},
          {say: 'Multiply the top and bottom by root five. That is multiplying by one, so the value is unchanged.',
            do: [{math: '= \\dfrac{10}{\\sqrt{5}} \\times \\dfrac{\\sqrt{5}}{\\sqrt{5}}', id: 'm', note: '$\\dfrac{\\sqrt{5}}{\\sqrt{5}} = 1$'}]},
          {say: 'Root five times root five is five. Ten root five over five is two root five.',
            do: [{math: '= \\dfrac{10\\sqrt{5}}{5} = 2\\sqrt{5}', id: 'a'}, {box: 'a'}]},
          {say: 'For one over root three minus one, multiply by root three plus one: the opposite sign.',
            do: [{clear: 'board'}, {math: '\\dfrac{1}{\\sqrt{3} - 1} \\times \\dfrac{\\sqrt{3} + 1}{\\sqrt{3} + 1}', id: 'c1', note: 'change the sign'}]},
          {say: 'On the bottom, the root three terms cancel, leaving three minus one, which is two.',
            do: [{math: '(\\sqrt{3} - 1)(\\sqrt{3} + 1) = 3 - 1 = 2', id: 'c2', note: 'difference of two squares'}]},
          {say: 'So the answer is root three plus one, over two. No surd on the bottom.',
            do: [{math: '= \\dfrac{\\sqrt{3} + 1}{2}', id: 'c3'}, {box: 'c3'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 7.6, -1.2, 3.2], equal: true},
        beats: [
          {say: 'Exam style. A rectangle measures four plus root two, by four minus root two centimetres. Find its area and diagonal.',
            do: [{title: 'Exam-style'},
              {draw: [{rect: [[0, 0], 5.414, 2.586], color: 'blue', fill: true}, {label: [2.707, 0], text: '$(4 + \\sqrt{2})$ cm', anchor: 's'},
                {label: [5.414, 1.293], text: '$(4 - \\sqrt{2})$ cm', anchor: 'e'}]},
              {text: 'Find the exact area and the diagonal.'}]},
          {say: 'Area is length times width. The root two terms cancel: sixteen minus two, fourteen square centimetres.',
            do: [{math: '(4 + \\sqrt{2})(4 - \\sqrt{2}) = 16 - 2', id: 'a1'}, {math: '\\text{Area} = 14 \\text{ cm}^2', id: 'a2'}, {box: 'a2'}]},
          {say: 'For the diagonal, use Pythagoras. Four plus root two, squared, is eighteen plus eight root two.',
            do: [{draw: {seg: [[0, 0], [5.414, 2.586]], id: 'dg', color: 'pink', dashed: true, label: '$d$', anchor: 'nw'}},
              {math: '(4 + \\sqrt{2})^2 = 18 + 8\\sqrt{2}', id: 'd1'}]},
          {say: 'And four minus root two, squared, is eighteen minus eight root two.',
            do: [{math: '(4 - \\sqrt{2})^2 = 18 - 8\\sqrt{2}', id: 'd2'}]},
          {say: 'Add them: the surds cancel again. d squared is thirty six, so the diagonal is exactly six centimetres.',
            do: [{math: 'd^2 = 36, \\quad d = 6 \\text{ cm}', id: 'd3'}, {box: 'd3'}, {fade: 'dg'},
              {draw: {seg: [[0, 0], [5.414, 2.586]], color: 'pink', label: '$6$ cm', anchor: 'nw'}}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-1.0, 6.5, -2.0, 3.2], equal: true},
        beats: [
          {say: 'A common mistake: splitting a root over a plus. Is root nine plus sixteen equal to root nine plus root sixteen?',
            do: [{title: 'Common mistake'}, {math: '\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} \\quad ?', id: 'w'},
              {draw: [{poly: [[0, 0], [3.4, 0], [0, 2.55]], color: 'blue', fill: true}, {angle: [[3.4, 0], [0, 0], [0, 2.55]], right: true, color: 'white'},
                {label: [1.7, 0], text: '$4$', anchor: 's'}, {label: [0, 1.275], text: '$3$', anchor: 'w'}]}]},
          {say: 'In a three, four, five triangle, the hypotenuse is root nine plus sixteen: five. But three plus four, end to end, is seven.',
            do: [{draw: [{seg: [[3.4, 0], [0, 2.55]], color: 'orange', label: '$\\sqrt{9 + 16} = 5$', anchor: 'ne'},
              {seg: [[0, -1.3], [5.95, -1.3]], color: 'yellow', label: '$3 + 4 = 7$', anchor: 's'}]},
              {math: '\\sqrt{9} + \\sqrt{16} = 7 \\ne 5', id: 'n'}, {strike: 'w'}]},
          {say: 'So roots split over times, but never over plus. Root two plus root three is not root five.',
            do: [{math: '\\sqrt{ab} = \\sqrt{a}\\sqrt{b}', id: 'ok', note: 'times: yes'}, {math: '\\sqrt{a + b} \\ne \\sqrt{a} + \\sqrt{b}', id: 'no', note: 'plus: no'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1.4, 5.4, -1.2, 4.6], equal: true},
        beats: [
          {say: 'To recap: a square of area nine has side nine to the half, three, and diagonal root eighteen, three root two.',
            do: [{title: 'Recap'},
              {draw: [{rect: [[0, 0], 3.9, 3.9], color: 'blue', fill: true}, {label: [2.95, 0.95], text: 'area $9$'},
                {label: [1.95, 0], text: '$9^{\\frac{1}{2}} = 3$', anchor: 's', color: 'pink'},
                {seg: [[0, 0], [3.9, 3.9]], color: 'yellow', label: '$3\\sqrt{2}$', anchor: 'nw'}]},
              {math: '9^{\\frac12} = 3 \\qquad \\sqrt{18} = 3\\sqrt{2}', id: 'k'}]},
          {say: 'Negative power: one over. Fractional power: the bottom is the root, the top is the power.',
            do: [{list: ['$a^{-n} = \\dfrac{1}{a^n}$: never negative', '$a^{\\frac{m}{n}} = \\left(\\sqrt[n]{a}\\right)^m$: root, then power']}]},
          {say: 'For surds: take out square factors, collect like surds, and rationalise the denominator. Now try the practice questions.',
            do: [{list: ['Surds: take out the biggest square factor', 'Collect like surds: $10\\sqrt{2} - 4\\sqrt{2} = 6\\sqrt{2}$', 'Rationalise: multiply the top and bottom']},
              {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
