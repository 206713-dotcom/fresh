// 1.6 Series (9709 Paper 1, section 1.6): the binomial expansion of (a + b)^n for positive integer n (nCr and n!
// notation), arithmetic and geometric progressions (nth term, sum of n terms, "in AP: 2b = a + c", "in GP: b^2 = ac",
// problems with two progressions), and the sum to infinity of a convergent GP (|r| < 1). The greatest term and
// properties of the coefficients are not required; expansions with rational n belong to Paper 3.
import {tex, plain, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** 1 → 1st, 22 → 22nd, 13 → 13th. */
const ord = n => {
  const t = n % 100, u = n % 10;
  return `${n}${t >= 11 && t <= 13 ? 'th' : u === 1 ? 'st' : u === 2 ? 'nd' : u === 3 ? 'rd' : 'th'}`;
};
const ORDW = {3: 'third', 4: 'fourth', 5: 'fifth', 6: 'sixth', 7: 'seventh', 8: 'eighth', 9: 'ninth'};
/** nCr as a whole number. */
const choose = (n, r) => { let c = 1; for (let i = 1; i <= r; i++) c = c * (n - r + i) / i; return Math.round(c); };
/** \binom{n}{r} for TeX. */
const bin = (n, r) => `\\binom{${n}}{${r}}`;
/** x, x^{2}, … */
const xp = (k, v = 'x') => (k === 1 ? v : `${v}^{${k}}`);
/** base^{e}, but plain base when e = 1. */
const pw = (base, e) => (e === 1 ? `${base}` : `${base}^{${e}}`);
/** A number times a power of x, written as a product: 1 → x, −1 → (−x), −27 → (−27)x^{3}. */
const cx = (c, v) => (c === 1 ? v : c === -1 ? `(-${v})` : `${par(c)}${v}`);
/** {exact: 'p/q'} for a non-integer fraction, {} for a whole number. */
const exactOf = (p, q) => { const [x, y] = simplify(p, q); return y === 1 ? {} : {exact: `${x}/${y}`}; };
/** A list of terms for TeX: 2, 6, 18, … */
const seq = list => `${list.map(tex.num).join(',\\ ')},\\ \\ldots`;

// Video pictures -------------------------------------------------------------------------------------
// AP 3, 5, 7, 9, 11 as columns (height = value / 2), and the upside-down copy that completes a 5 × 14 rectangle.
const COLS = [3, 5, 7, 9, 11];
const apCols = COLS.map((v, i) => ({rect: [[i * 1.2, 0], 1, v / 2], color: 'blue', fill: true, label: `$${v}$`}));
const apCopy = COLS.map((v, i) => ({rect: [[i * 1.2, v / 2], 1, 7 - v / 2], color: 'pink', fill: true, label: `$${COLS[4 - i]}$`}));
// GP sum: S = a + ar + ar² + ar³ and rS shifted one place along.
const gpBox = (x, y, t, color) => ({rect: [[x, y], 1.2, 1.1], color, fill: true, label: t});
const gpRowS = [['$a$', 'blue'], ['$ar$', 'green'], ['$ar^2$', 'green'], ['$ar^3$', 'green']].map(([t, c], i) => gpBox(i * 1.5, 2.5, t, c));
const gpRowR = [['$ar$', 'green'], ['$ar^2$', 'green'], ['$ar^3$', 'green'], ['$ar^4$', 'pink']].map(([t, c], i) => gpBox(1.5 + i * 1.5, 0.9, t, c));
// Pascal's triangle, row k centred, row 0 at the top: each number on a filled disc.
const pascalRow = (k, color) => [...Array(k + 1)].flatMap((_, j) => {
  const at = [(j - k / 2) * 1.3, (4 - k) * 1.1 + 0.3];
  return [{circle: [at, 0.42], color, fill: true}, {label: at, text: `$${choose(k, j)}$`, color: color === 'blue' ? 'white' : color}];
});

// g-two-progressions: an AP whose 1st, m-th and k-th terms form a GP. d = −a(2m − k − 1)/(m − 1)², so a is a multiple of D.
// FAMILIES have a common ratio with |r| < 1 (so the sum to infinity exists); DIVERGING are used only for d and the AP sum.
const FAMILIES = [{m: 3, k: 4, D: 4}, {m: 4, k: 5, D: 9}, {m: 4, k: 6, D: 9}, {m: 5, k: 7, D: 8}, {m: 5, k: 8, D: 16}, {m: 5, k: 6, D: 16}];
const DIVERGING = [{m: 3, k: 6, D: 4}, {m: 3, k: 7, D: 4}, {m: 4, k: 8, D: 9}];
// g-binomial-independent: (c1 x^al + c2 / x^be)^n, with n chosen so that the power of x can be zero.
const SHAPES = [[1, 1, [4, 6, 8]], [2, 1, [3, 6, 9]], [1, 2, [3, 6]], [3, 1, [4, 8]], [1, 3, [4, 8]]];

export default {
  id: 'al-p1-series',
  title: '1.6 Series',
  unit: 'al-p1',
  tier: 'pure1',
  requires: [],
  syllabus: {'9709': ['1.6']},
  summary: 'Find terms and sums of arithmetic and geometric progressions, sums to infinity, and terms and coefficients in binomial expansions.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Savings that grow by the same amount each month, a loan whose interest compounds, a ball that bounces a little lower each time: all are **series**. This topic gives you formulas for their terms and totals (even totals that go on for ever) and the binomial expansion, which multiplies out $(a + b)^n$ without the hard work.',
    sections: [
      {
        title: 'Arithmetic progressions',
        body: [
          'An **arithmetic progression** (AP) adds the same number, the **common difference** $d$, each time: $5, 9, 13, 17, \\ldots$ has first term $a = 5$ and $d = 4$. To reach the $n$th term you take $n - 1$ steps from the first term, so $u_n = a + (n - 1)d$.',
          'To add the first $n$ terms, write the sum forwards and then backwards underneath, and add the two lines. Each pair (first with last, second with second-last, …) has the same total $a + l$, where $l$ is the last term. There are $n$ pairs, so $2S_n = n(a + l)$.',
          'Writing the last term as $l = a + (n - 1)d$ gives the second form of the formula. Three numbers $a, b, c$ are in arithmetic progression exactly when $b - a = c - b$, that is when $2b = a + c$.'
        ],
        formula: 'S_n = \\tfrac{n}{2}(a + l) = \\tfrac{n}{2}\\left[2a + (n - 1)d\\right]',
        tip: 'Count the steps: from the 3rd term to the 8th term is $5$ steps of $d$, and from the 1st term to the 10th is $9$ steps.'
      },
      {
        title: 'Geometric progressions',
        body: [
          'A **geometric progression** (GP) multiplies by the same number, the **common ratio** $r$, each time: $2, 6, 18, 54, \\ldots$ has $a = 2$ and $r = 3$. The $n$th term uses the ratio $n - 1$ times, so $u_n = ar^{n-1}$.',
          'For the sum, write $S_n = a + ar + \\cdots + ar^{n-1}$ and multiply it by $r$: $rS_n = ar + ar^2 + \\cdots + ar^n$. Every term shifts along one place, so when you subtract, all but the first and last cancel: $S_n - rS_n = a - ar^n$. Factorise and divide by $1 - r$.',
          'Three numbers $a, b, c$ are in geometric progression exactly when $\\frac{b}{a} = \\frac{c}{b}$, that is when $b^2 = ac$.'
        ],
        formula: 'u_n = ar^{n-1}, \\qquad S_n = \\dfrac{a(1 - r^n)}{1 - r} \\quad (r \\neq 1)',
        tip: 'When $r > 1$ the equal form $\\dfrac{a(r^n - 1)}{r - 1}$ avoids negatives. Keep a negative ratio in brackets: $(-2)^5 = -32$.'
      },
      {
        title: 'Sum to infinity',
        body: [
          'If $-1 < r < 1$, the powers $r^n$ shrink towards $0$ as $n$ grows, so $S_n = \\dfrac{a(1 - r^n)}{1 - r}$ gets closer and closer to $\\dfrac{a}{1 - r}$. This limit is the **sum to infinity**, $S_\\infty$.',
          'A picture: shade half of a square of area $1$, then a quarter, then an eighth, and so on. The pieces never leave the square and the gap left shrinks to nothing, so $\\frac{1}{2} + \\frac{1}{4} + \\frac{1}{8} + \\cdots = 1$. The formula agrees: $\\dfrac{1/2}{1 - 1/2} = 1$.',
          'The progression is **convergent** only when $|r| < 1$. If $r \\geq 1$ or $r \\leq -1$ the terms do not shrink, and there is no sum to infinity.'
        ],
        formula: 'S_\\infty = \\dfrac{a}{1 - r} \\quad \\text{for } |r| < 1',
        tip: 'State $|r| < 1$ before you use the formula. A negative ratio such as $r = -\\frac{1}{2}$ is fine: the terms alternate in sign but still shrink.'
      },
      {
        title: 'The binomial expansion',
        body: [
          'Expanding $(a + b)^n$ means multiplying $n$ brackets $(a + b)$ together. Each term of the answer takes either $a$ or $b$ from every bracket. Taking $b$ from $r$ of the brackets and $a$ from the other $n - r$ gives $a^{n-r}b^r$.',
          'The number of ways to choose those $r$ brackets is $\\binom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}$, which is also entry $r$ in row $n$ of **Pascal\'s triangle**. For $n = 4$ the row is $1, 4, 6, 4, 1$, so $(a + b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4$.',
          'So the term containing $b^r$ is $\\binom{n}{r}a^{n-r}b^r$. When $b$ is something like $-3x$, put it in brackets: $(-3x)^3 = -27x^3$, because the number and the sign are raised to the power too.'
        ],
        formula: '(a + b)^n = a^n + \\binom{n}{1}a^{n-1}b + \\binom{n}{2}a^{n-2}b^2 + \\cdots + b^n',
        tip: 'To find one coefficient, write down only the term you need: decide $r$ first, from the power of $x$ you want.'
      }
    ],
    keyFacts: [
      {label: 'Arithmetic progression, nth term', tex: 'u_n = a + (n - 1)d'},
      {label: 'Arithmetic progression, sum of n terms', tex: 'S_n = \\tfrac{n}{2}\\left[2a + (n - 1)d\\right] = \\tfrac{n}{2}(a + l)'},
      {label: 'Geometric progression, nth term', tex: 'u_n = ar^{n-1}'},
      {label: 'Geometric progression, sum of n terms', tex: 'S_n = \\dfrac{a(1 - r^n)}{1 - r}, \\quad r \\neq 1'},
      {label: 'Sum to infinity of a geometric progression', tex: 'S_\\infty = \\dfrac{a}{1 - r}, \\quad |r| < 1'},
      {label: 'Binomial expansion: the term in b to the power r', tex: '\\binom{n}{r}a^{n-r}b^{r}, \\quad \\binom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Term and sum of an arithmetic progression',
      level: 1,
      question: 'An arithmetic progression begins $5, 9, 13, \\ldots$. Find the 20th term and the sum of the first $20$ terms.',
      steps: [
        {text: 'Read off the first term and the common difference: each term is $4$ more than the one before.', tex: 'a = 5, \\quad d = 9 - 5 = 4'},
        {text: 'The 20th term is $19$ steps after the first, not $20$, so add $d$ nineteen times.', tex: 'u_{20} = 5 + 19 \\times 4 = 81'},
        {text: 'Now that the first and last terms are known, $\\frac{n}{2}(a + l)$ is quickest: twenty terms make ten pairs, each worth $5 + 81$.', tex: 'S_{20} = \\tfrac{20}{2}(5 + 81) = 10 \\times 86 = 860'},
        {text: 'Check with the other form of the formula.', tex: '\\tfrac{20}{2}\\left[2(5) + 19(4)\\right] = 10 \\times 86 = 860 \\quad \\checkmark'}
      ],
      answer: '$u_{20} = 81$ and $S_{20} = 860$.'
    },
    {
      title: 'A coefficient in a binomial expansion',
      level: 2,
      question: 'Find the coefficient of $x^3$ in the expansion of $(2 - 3x)^5$.',
      steps: [
        {text: 'Match the bracket to $(a + b)^n$. The minus sign belongs to $b$.', tex: 'a = 2, \\quad b = -3x, \\quad n = 5'},
        {text: 'We want $x^3$, which comes from $b^3$, so $r = 3$ and $a$ is raised to the power $5 - 3 = 2$.', tex: '\\binom{5}{3}(2)^{2}(-3x)^{3}'},
        {text: 'Work out each part. The bracket makes sure the $-3$ is cubed along with the $x$.', tex: '\\binom{5}{3} = 10, \\quad 2^2 = 4, \\quad (-3x)^3 = -27x^3'},
        {text: 'Multiply the numbers. The result is negative because an odd power of $-3$ is negative.', tex: '10 \\times 4 \\times (-27) = -1080'}
      ],
      answer: 'The coefficient of $x^3$ is $-1080$.'
    },
    {
      title: 'Exam-style: two progressions',
      level: 3,
      question: 'The first term of an arithmetic progression is $16$ and the common difference is $d$, where $d \\neq 0$. The first, third and fourth terms of the arithmetic progression are the first three terms of a geometric progression. (a) Find $d$. (b) Find the sum to infinity of the geometric progression. (c) Find the sum of the first $20$ terms of the arithmetic progression.',
      steps: [
        {text: 'Write the three AP terms using $d$: the third term is two steps on from the first, the fourth is three.', tex: 'u_1 = 16, \\quad u_3 = 16 + 2d, \\quad u_4 = 16 + 3d'},
        {text: 'They are in geometric progression, so the middle one squared equals the product of the other two ($b^2 = ac$).', tex: '(16 + 2d)^2 = 16(16 + 3d)'},
        {text: 'Expand both sides. The $256$s cancel, leaving a quadratic with no constant term, which factorises.', tex: '256 + 64d + 4d^2 = 256 + 48d \\quad\\Rightarrow\\quad 4d(d + 4) = 0'},
        {text: 'As $d \\neq 0$, $d = -4$. The GP is then $16, 8, 4, \\ldots$ with $r = \\frac{1}{2}$. Since $|r| < 1$, the sum to infinity exists.', tex: 'S_\\infty = \\dfrac{16}{1 - \\frac{1}{2}} = 32'},
        {text: 'For part (c) use the AP sum formula with $a = 16$, $d = -4$ and $n = 20$.', tex: 'S_{20} = \\tfrac{20}{2}\\left[2(16) + 19(-4)\\right] = 10(32 - 76) = -440'}
      ],
      answer: '(a) $d = -4$ (b) $S_\\infty = 32$ (c) $S_{20} = -440$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Taking $n$ steps instead of $n - 1$: the 10th term of $7, 4, 1, \\ldots$ is $7 + 10(-3) = -23$.',
      right: 'The 10th term is $9$ steps after the first: $u_{10} = 7 + 9(-3) = -20$.',
      why: 'The first term is already there before any step of $d$ is taken. Test with $n = 1$: $a + 1 \\times d$ does not give the first term back, but $a + (1 - 1)d = a$ does.'
    },
    {
      wrong: 'Raising only the $x$ to the power: the term in $x^3$ in $(2 - 3x)^5$ is $\\binom{5}{3}(2)^2(-3x^3) = -120x^3$.',
      right: 'Bracket the whole of $b$: $(-3x)^3 = -27x^3$, so the term is $10 \\times 4 \\times (-27x^3) = -1080x^3$.',
      why: 'In $\\binom{n}{r}a^{n-r}b^r$ the power applies to all of $b$, number and sign included. Try $x = 1$: $(-3 \\times 1)^3 = -27$, not $-3$.'
    },
    {
      wrong: 'Using the sum to infinity when $|r| \\geq 1$: $1 + 2 + 4 + 8 + \\cdots = \\dfrac{1}{1 - 2} = -1$.',
      right: 'Here $r = 2$, so the terms grow and the series has no sum to infinity. $\\dfrac{a}{1 - r}$ works only when $-1 < r < 1$.',
      why: 'The formula comes from $r^n \\to 0$, which is true only for $|r| < 1$. A sum of positive numbers cannot be negative, which shows something has gone wrong.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'An arithmetic progression begins $4, 11, 18, \\ldots$. Find the 20th term.',
      answer: {type: 'number', value: 137},
      hint: 'Find the common difference first. How many steps of $d$ take you from the 1st term to the 20th?',
      solution: ['$a = 4$ and $d = 11 - 4 = 7$.', 'The 20th term is $19$ steps after the first: $u_{20} = 4 + 19 \\times 7$.', '$u_{20} = 4 + 133 = 137$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A geometric progression begins $5, 15, 45, \\ldots$. Find the 6th term.',
      answer: {type: 'number', value: 1215},
      hint: 'Divide a term by the one before it to find the common ratio. How many times is the ratio used to reach the 6th term?',
      solution: ['$a = 5$ and $r = 15 \\div 5 = 3$.', '$u_6 = ar^5 = 5 \\times 3^5 = 5 \\times 243 = 1215$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the sum of the first $14$ terms of the arithmetic progression $-5, -2, 1, \\ldots$',
      answer: {type: 'number', value: 203},
      hint: 'Use $S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$ with $a = -5$. What is $d$?',
      solution: ['$a = -5$ and $d = -2 - (-5) = 3$.', '$S_{14} = \\frac{14}{2}\\left[2(-5) + 13(3)\\right]$', '$= 7(-10 + 39) = 7 \\times 29 = 203$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A geometric progression has a first term that is not zero. Which common ratio gives it a sum to infinity?',
      answer: {type: 'mcq', choices: ['$r = -\\frac{3}{4}$', '$r = -\\frac{4}{3}$', '$r = 1$', '$r = -1$'], correct: 0,
        why: {1: '$\\left|-\\frac{4}{3}\\right| > 1$, so the terms get bigger in size every time and the sum never settles.',
          2: 'With $r = 1$ every term equals $a$, so $n$ terms add to $na$, which grows without limit. ($\\frac{a}{1 - r}$ would divide by zero.)',
          3: 'With $r = -1$ the terms go $a, -a, a, -a, \\ldots$: the totals jump between $a$ and $0$ for ever and never settle. You need $-1 < r < 1$ strictly.'}},
      hint: 'For each ratio, what happens to $r^n$ when $n$ gets very large?',
      solution: ['A sum to infinity exists only when $|r| < 1$, so that $r^n \\to 0$.', 'Only $r = -\\frac{3}{4}$ has $|r| < 1$. Its terms alternate in sign but still shrink.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the coefficient of $x^2$ in the expansion of $(1 + x)^7$.',
      answer: {type: 'number', value: 21},
      hint: 'The $x^2$ term takes $x$ from two of the seven brackets. How many ways can you choose two brackets out of seven?',
      solution: ['The term in $x^2$ is $\\binom{7}{2}(1)^5x^2$.', '$\\binom{7}{2} = \\dfrac{7 \\times 6}{2 \\times 1} = 21$, so the coefficient is $21$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Find the sum to infinity of the geometric progression $24, 12, 6, \\ldots$',
      answer: {type: 'number', value: 48},
      hint: 'Find $r$ and check that $|r| < 1$, then use $S_\\infty = \\dfrac{a}{1 - r}$.',
      solution: ['$r = 12 \\div 24 = \\frac{1}{2}$, and $|r| < 1$, so the sum to infinity exists.', '$S_\\infty = \\dfrac{24}{1 - \\frac{1}{2}} = \\dfrac{24}{\\frac{1}{2}} = 48$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the coefficient of $x^3$ in the expansion of $(2 - x)^5$.',
      answer: {type: 'number', value: -40},
      hint: 'Here $b = -x$. Choose $r$ from the power of $x$ you want, and keep the minus sign inside the bracket.',
      solution: ['The term in $x^3$ has $r = 3$: $\\binom{5}{3}(2)^2(-x)^3$.', '$= 10 \\times 4 \\times (-x^3) = -40x^3$', 'The coefficient is $-40$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Which is the term in $x^3$ in the expansion of $(1 - 2x)^6$?',
      answer: {type: 'mcq', choices: ['$-160x^3$', '$160x^3$', '$-40x^3$', '$-48x^3$'], correct: 0,
        why: {1: 'The sign has been lost: $(-2x)^3 = -8x^3$, because an odd power of a negative number is negative.',
          2: 'Only the $x$ was cubed. The power applies to all of $b$: $(-2x)^3 = -8x^3$, not $-2x^3$.',
          3: 'The coefficient is $\\binom{6}{3} = 20$, not $6$: it counts the ways to choose $3$ of the $6$ brackets.'}},
      hint: 'Write the term as $\\binom{6}{3}(1)^3(-2x)^3$ and work out each part separately.',
      solution: ['$\\binom{6}{3}(1)^3(-2x)^3 = 20 \\times 1 \\times (-8x^3)$', '$= -160x^3$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Expand $(1 + 2x)^5$ in ascending powers of $x$, up to and including the term in $x^3$.',
      answer: {type: 'expr', value: '1+10x+40x^2+80x^3', vars: ['x'], form: 'expanded'},
      hint: 'Use $\\binom{5}{r}(1)^{5-r}(2x)^r$ for $r = 0, 1, 2, 3$. Keep the bracket: $(2x)^2$ is $4x^2$.',
      solution: ['$r = 0$: $1$', '$r = 1$: $\\binom{5}{1}(2x) = 10x$', '$r = 2$: $\\binom{5}{2}(2x)^2 = 10 \\times 4x^2 = 40x^2$', '$r = 3$: $\\binom{5}{3}(2x)^3 = 10 \\times 8x^3 = 80x^3$', 'So $(1 + 2x)^5 = 1 + 10x + 40x^2 + 80x^3 + \\cdots$']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'The second term of a geometric progression is $12$ and the fifth term is $96$. Find the sum of the first $8$ terms.',
      answer: {type: 'number', value: 1530},
      hint: 'Write the two terms as $ar$ and $ar^4$. Dividing one by the other removes $a$.',
      solution: ['$ar = 12$ and $ar^4 = 96$.', 'Divide: $r^3 = 8$, so $r = 2$ and $a = 6$.', '$S_8 = \\dfrac{6(2^8 - 1)}{2 - 1} = 6 \\times 255 = 1530$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The 4th term of an arithmetic progression is $17$ and the 10th term is $41$. Find the sum of the first $25$ terms.',
      answer: {type: 'number', value: 1325},
      hint: 'Write both terms using $a$ and $d$, then subtract to find $d$.',
      solution: ['$a + 3d = 17$ and $a + 9d = 41$.', 'Subtract: $6d = 24$, so $d = 4$ and $a = 17 - 12 = 5$.', '$S_{25} = \\frac{25}{2}\\left[2(5) + 24(4)\\right] = \\frac{25}{2} \\times 106 = 1325$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A geometric progression has first term $8$ and sum to infinity $24$. Find the common ratio, as a fraction.',
      answer: {type: 'number', value: 2 / 3, exact: '2/3'},
      hint: 'Put $a = 8$ into $S_\\infty = \\dfrac{a}{1 - r}$ and solve for $r$.',
      solution: ['$\\dfrac{8}{1 - r} = 24$', '$1 - r = \\dfrac{8}{24} = \\dfrac{1}{3}$, so $r = \\dfrac{2}{3}$.', 'Check: $|r| < 1$, so the sum to infinity does exist. $\\checkmark$']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'The numbers $k + 1$, $3k - 1$ and $4k$ are consecutive terms of an arithmetic progression. Find $k$.',
      answer: {type: 'number', value: 3},
      hint: 'In an arithmetic progression the middle term is the mean of its neighbours, so $2b = a + c$.',
      solution: ['$2(3k - 1) = (k + 1) + 4k$', '$6k - 2 = 5k + 1$, so $k = 3$.', 'Check: the terms are $4, 8, 12$, with common difference $4$. $\\checkmark$']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Find the sum of the first $6$ terms of the geometric progression $64, -32, 16, \\ldots$',
      answer: {type: 'number', value: 42},
      hint: 'The ratio is negative. Keep it in brackets when you raise it to a power.',
      solution: ['$a = 64$ and $r = -32 \\div 64 = -\\frac{1}{2}$.', '$S_6 = \\dfrac{64\\left(1 - \\left(-\\frac{1}{2}\\right)^6\\right)}{1 - \\left(-\\frac{1}{2}\\right)} = \\dfrac{64\\left(1 - \\frac{1}{64}\\right)}{\\frac{3}{2}}$', '$= \\dfrac{63}{\\frac{3}{2}} = 42$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A geometric progression has a sum to infinity of $16$. The sum of its first two terms is $12$. Find the possible values of the common ratio.',
      answer: {type: 'set', values: [-0.5, 0.5], var: 'r'},
      hint: 'Write two equations in $a$ and $r$. Use the sum to infinity to write $a$ in terms of $r$, then substitute.',
      solution: ['$\\dfrac{a}{1 - r} = 16$, so $a = 16(1 - r)$; and $a + ar = a(1 + r) = 12$.', '$16(1 - r)(1 + r) = 12$, so $1 - r^2 = \\frac{3}{4}$.', '$r^2 = \\frac{1}{4}$, so $r = \\frac{1}{2}$ or $r = -\\frac{1}{2}$.', 'Both have $|r| < 1$, so both are valid (with $a = 8$ and $a = 24$).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Find the term independent of $x$ in the expansion of $\\left(x^2 - \\dfrac{2}{x}\\right)^6$.',
      answer: {type: 'number', value: 240},
      hint: 'Write the general term and collect the powers of $x$ in it. Independent of $x$ means the total power is $0$.',
      solution: ['General term: $\\binom{6}{r}(x^2)^{6-r}\\left(-\\dfrac{2}{x}\\right)^r = \\binom{6}{r}(-2)^r x^{12 - 3r}$', '$12 - 3r = 0$ gives $r = 4$.', 'Term: $\\binom{6}{4}(-2)^4 = 15 \\times 16 = 240$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the coefficient of $x^2$ in the expansion of $(1 + 3x)(2 - x)^5$.',
      answer: {type: 'number', value: -160},
      hint: 'Find the first three terms of $(2 - x)^5$. An $x^2$ term in the product comes from $1 \\times$ (its $x^2$ term) and from $3x \\times$ (its $x$ term).',
      solution: ['$(2 - x)^5 = 32 + \\binom{5}{1}2^4(-x) + \\binom{5}{2}2^3(-x)^2 + \\cdots = 32 - 80x + 80x^2 - \\cdots$', '$x^2$ terms in the product: $1 \\times 80x^2 = 80x^2$ and $3x \\times (-80x) = -240x^2$.', 'Coefficient of $x^2$: $80 - 240 = -160$']
    },
    {
      id: 'q18', level: 3, calc: true,
      prompt: 'Ali runs $3$ km on the first day of his training. Each day after that he runs $0.5$ km more than the day before. On which day does the total distance he has run first exceed $100$ km?',
      answer: {type: 'number', value: 16},
      hint: 'The daily distances form an arithmetic progression. Solve $S_n > 100$, remembering that $n$ must be a whole number.',
      solution: ['$a = 3$, $d = 0.5$: $S_n = \\frac{n}{2}\\left[6 + 0.5(n - 1)\\right] = \\frac{n(n + 11)}{4}$', '$\\frac{n(n + 11)}{4} > 100 \\Rightarrow n^2 + 11n - 400 > 0$', 'The positive root is $n = \\frac{-11 + \\sqrt{1721}}{2} = 15.24\\ldots$, so the first whole number that works is $n = 16$.', 'Check: $S_{15} = 97.5$ and $S_{16} = 108$. He first passes $100$ km on day $16$.']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'A ball is dropped from a height of $8$ m. After each bounce it rises to $\\frac{3}{4}$ of the height it last fell from. Find the total distance the ball travels before it comes to rest.',
      answer: {type: 'number', value: 56, unit: 'm'},
      hint: 'After the first drop, every rise is followed by an equal fall. The rises form a geometric progression.',
      solution: ['First drop: $8$ m. The rises are $6, 4.5, 3.375, \\ldots$ m: a GP with $a = 6$ and $r = \\frac{3}{4}$.', 'Total of the rises: $S_\\infty = \\dfrac{6}{1 - \\frac{3}{4}} = 24$ m, and the falls after them also total $24$ m.', 'Total distance $= 8 + 2 \\times 24 = 56$ m']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // nth term or sum of an AP given its first terms (or a and d)
      id: 'g-ap-basics', level: 1,
      make(r) {
        let a, d, n;
        do { a = r.nonzero(-12, 20); d = r.nonzero(-7, 9); n = r.int(12, 40); } while (Math.abs(2 * a + (n - 1) * d) < 10);
        const listed = r.chance(0.6), askSum = r.chance(0.5);
        const u = a + (n - 1) * d, inner = 2 * a + (n - 1) * d, S = n * inner / 2;
        const intro = listed ? `An arithmetic progression begins $${seq([a, a + d, a + 2 * d])}$.`
          : `An arithmetic progression has first term $${tex.num(a)}$ and common difference $${tex.num(d)}$.`;
        const first = listed ? [`$a = ${tex.num(a)}$ and $d = ${tex.num(a + d)} - ${par(a)} = ${tex.num(d)}$`] : [];
        if (!askSum) {
          return {
            level: 1, calc: false,
            prompt: `${intro} Find the ${ord(n)} term.`,
            answer: {type: 'number', value: u},
            hint: `Count the steps: how many times is $d$ added on the way from the 1st term to the ${ord(n)}?`,
            solution: [...first, `The ${ord(n)} term is $${n - 1}$ steps after the first: $u_{${n}} = ${tex.num(a)} + ${n - 1} \\times ${par(d)}$`, `$u_{${n}} = ${tex.num(u)}$`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `${intro} Find the sum of the first $${n}$ terms.`,
          answer: {type: 'number', value: S},
          hint: 'Use $S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$, with any negative numbers in brackets.',
          solution: [...first, `$S_{${n}} = \\frac{${n}}{2}\\left[2 \\times ${par(a)} + ${n - 1} \\times ${par(d)}\\right]$`, `$= \\frac{${n}}{2} \\times ${par(inner)} = ${tex.num(S)}$`]
        };
      }
    },
    {
      // nth term of a GP with a whole-number ratio, or the sum to infinity of a GP with a fractional ratio
      id: 'g-gp-basics', level: 1,
      make(r) {
        if (r.chance(0.5)) {
          const a = r.int(1, 6) * r.pick([1, 1, -1]), q = r.pick([2, 3, -2, -3, 2, 4]);
          const n = r.int(5, q === 4 ? 6 : Math.abs(q) === 3 ? 7 : 10), u = a * q ** (n - 1);
          return {
            level: 1, calc: true,
            prompt: `A geometric progression begins $${seq([a, a * q, a * q * q])}$. Find the ${ord(n)} term.`,
            answer: {type: 'number', value: u},
            hint: 'Divide a term by the one before it to find the common ratio. The $n$th term uses the ratio $n - 1$ times.',
            solution: [`$a = ${tex.num(a)}$ and $r = ${tex.num(a * q)} \\div ${par(a)} = ${tex.num(q)}$`,
              `$u_{${n}} = ar^{${n - 1}} = ${tex.num(a)} \\times ${par(q)}^{${n - 1}}$`, `$u_{${n}} = ${tex.num(u)}$`]
          };
        }
        const [p, q] = r.pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3], [1, 4], [3, 4], [-3, 4], [2, 5], [3, 5]]);
        const a = r.int(1, q <= 3 ? 4 : 2) * q * q, N = a * q, D = q - p;
        const rr = p < 0 ? `\\left(${tex.frac(p, q)}\\right)` : tex.frac(p, q);
        return {
          level: 1, calc: false,
          prompt: `Find the sum to infinity of the geometric progression $${seq([a, a * p / q, a * p * p / (q * q)])}$`,
          answer: {type: 'number', value: N / D, ...exactOf(N, D)},
          hint: 'Find the common ratio first, and check that it lies between $-1$ and $1$.',
          solution: [`$r = ${tex.num(a * p / q)} \\div ${a} = ${tex.frac(p, q)}$, and $|r| < 1$, so the sum to infinity exists.`,
            `$S_\\infty = \\dfrac{a}{1 - r} = \\dfrac{${a}}{1 - ${rr}} = \\dfrac{${a}}{${tex.frac(q - p, q)}}$`, `$S_\\infty = ${tex.frac(N, D)}$`]
        };
      }
    },
    {
      // coefficient of x^k in (p + qx)^n
      id: 'g-binomial-coef', level: 2,
      make(r) {
        let n, k, p, q, c;
        do {
          n = r.int(4, 8); k = r.int(2, Math.min(4, n - 1)); p = r.pick([1, 1, 2, 3]); q = r.pick([2, 3, -2, -3, -1, 1, 4, -4]);
          c = choose(n, k) * p ** (n - k) * q ** k;
        } while (Math.abs(c) > 9999 || (p === 1 && Math.abs(q) === 1));
        const v = r.pick(['x', 'x', 'x', 'y']), bt = tex.coef(q, v, true);
        const bracket = r.chance(0.7) ? `(${p}${tex.coef(q, v)})` : `(${bt}${tex.signed(p)})`;
        return {
          level: 2, calc: true,
          prompt: `Find the coefficient of $${xp(k, v)}$ in the expansion of $${bracket}^{${n}}$.`,
          answer: {type: 'number', value: c},
          hint: `You need the $${bt}$ part to the power $${k}$, so the other part is to the power $${n - k}$.${q === 1 ? '' : ` Raise the whole of $${bt}$ to the power, sign included.`}`,
          solution: [`The term in $${xp(k, v)}$ is $${bin(n, k)}${pw(`(${p})`, n - k)}${q === 1 ? xp(k, v) : `(${bt})^{${k}}`}$`,
            `$= ${choose(n, k)} \\times ${p ** (n - k)} \\times ${cx(q ** k, xp(k, v))}$`,
            `$= ${tex.term(c, v, k)}$, so the coefficient is $${tex.num(c)}$.`]
        };
      }
    },
    {
      // AP from two given terms: find a later term or a sum
      id: 'g-ap-two-terms', level: 2,
      make(r) {
        const a = r.int(-10, 15), d = r.nonzero(-5, 7), m = r.int(2, 6), k = m + r.int(3, 8), n = r.int(12, 30);
        const um = a + (m - 1) * d, uk = a + (k - 1) * d, inner = 2 * a + (n - 1) * d, S = n * inner / 2, u = a + (n - 1) * d;
        const askTerm = r.chance(0.35), md = j => (j === 1 ? 'd' : `${j}d`);
        return {
          level: 2, calc: false,
          prompt: `The ${ord(m)} term of an arithmetic progression is $${tex.num(um)}$ and the ${ord(k)} term is $${tex.num(uk)}$. Find ${askTerm ? `the ${ord(n)} term` : `the sum of the first $${n}$ terms`}.`,
          answer: {type: 'number', value: askTerm ? u : S},
          hint: 'Write both terms using $a$ and $d$, then subtract to find $d$.',
          solution: [`$a + ${md(m - 1)} = ${tex.num(um)}$ and $a + ${md(k - 1)} = ${tex.num(uk)}$`,
            `Subtract: $${k - m}d = ${tex.num(uk - um)}$, so $d = ${tex.num(d)}$.`,
            `$a = ${tex.num(um)} - ${m - 1} \\times ${par(d)} = ${tex.num(a)}$`,
            askTerm ? `$u_{${n}} = ${tex.num(a)} + ${n - 1} \\times ${par(d)} = ${tex.num(u)}$`
              : `$S_{${n}} = \\frac{${n}}{2}\\left[2 \\times ${par(a)} + ${n - 1} \\times ${par(d)}\\right] = \\frac{${n}}{2} \\times ${par(inner)} = ${tex.num(S)}$`]
        };
      }
    },
    {
      // sum of the first n terms of a GP: whole-number ratio, fractional ratio, or found from two terms
      id: 'g-gp-sum', level: 2,
      make(r) {
        const kind = r.pick(['int', 'frac', 'two']);
        if (kind === 'frac') {
          const [p, q] = r.pick([[1, 2], [-1, 2], [1, 3], [-1, 3], [2, 3], [-2, 3]]);
          const n = q === 2 ? r.int(4, 7) : r.int(4, 5), m = q === 2 ? r.int(1, 3) : 1;
          const a = m * q ** (n - 1), S = m * (q ** n - p ** n) / (q - p);
          const rr = p < 0 ? `\\left(${tex.frac(p, q)}\\right)` : tex.frac(p, q);
          return {
            level: 2, calc: true,
            prompt: `Find the sum of the first $${n}$ terms of the geometric progression $${seq([a, a * p / q, a * p * p / (q * q)])}$`,
            answer: {type: 'number', value: S},
            hint: 'Find $r$ first. Keep a fractional or negative ratio in brackets when you raise it to a power.',
            solution: [`$a = ${a}$ and $r = ${tex.num(a * p / q)} \\div ${a} = ${tex.frac(p, q)}$`,
              `$S_{${n}} = \\dfrac{${a}\\left(1 - \\left(${tex.frac(p, q)}\\right)^{${n}}\\right)}{1 - ${rr}}$`,
              `$= \\dfrac{${a} \\times ${tex.frac(q ** n - p ** n, q ** n)}}{${tex.frac(q - p, q)}} = ${tex.num(S)}$`]
          };
        }
        const a = r.int(1, kind === 'two' ? 5 : 6), R = kind === 'two' ? r.pick([2, 3, -2]) : r.pick([2, 3, -2, -3]);
        const n = kind === 'two' ? r.int(6, R === 3 ? 7 : 9) : r.int(5, Math.abs(R) === 3 ? 7 : 9);
        const S = a * (1 - R ** n) / (1 - R);
        const sum = [`$S_{${n}} = \\dfrac{${a}\\left(1 - ${par(R)}^{${n}}\\right)}{1 - ${par(R)}} = \\dfrac{${a}(${tex.num(1 - R ** n)})}{${tex.num(1 - R)}}$`, `$S_{${n}} = ${tex.num(S)}$`];
        if (kind === 'two') {
          return {
            level: 2, calc: true,
            prompt: `The second term of a geometric progression is $${tex.num(a * R)}$ and the fifth term is $${tex.num(a * R ** 4)}$. Find the sum of the first $${n}$ terms.`,
            answer: {type: 'number', value: S},
            hint: 'Write the two terms as $ar$ and $ar^4$, then divide to remove $a$.',
            solution: [`$ar = ${tex.num(a * R)}$ and $ar^4 = ${tex.num(a * R ** 4)}$`, `Divide: $r^3 = ${tex.num(R ** 3)}$, so $r = ${tex.num(R)}$ and $a = ${a}$.`, ...sum]
          };
        }
        return {
          level: 2, calc: true,
          prompt: `Find the sum of the first $${n}$ terms of the geometric progression $${seq([a, a * R, a * R * R])}$`,
          answer: {type: 'number', value: S},
          hint: 'Find $r$ first. Keep a negative ratio in brackets when you raise it to a power.',
          solution: [`$a = ${a}$ and $r = ${tex.num(a * R)} \\div ${a} = ${tex.num(R)}$`, ...sum]
        };
      }
    },
    {
      // first terms of (p + qx)^n in ascending powers of x
      id: 'g-binomial-expand', level: 2,
      make(r) {
        let n, p, q, top, cs;
        do {
          n = r.int(4, 8); p = r.pick([1, 1, 2, 3]); q = r.pick([1, 2, 3, -1, -2, -3]); top = r.chance(0.6) ? 2 : 3;
          cs = [...Array(top + 1)].map((_, k) => choose(n, k) * p ** (n - k) * q ** k);
        } while (cs.some(c => Math.abs(c) > 5000) || (p === 1 && Math.abs(q) === 1));
        const bt = tex.coef(q, 'x', true), inside = `${p}${tex.coef(q, 'x')}`;
        const lines = cs.map((c, k) => (k === 0 ? `$(${p})^{${n}} = ${tex.num(c)}$`
          : `$${bin(n, k)}${pw(`(${p})`, n - k)}${pw(`(${bt})`, k)} = ${tex.term(c, 'x', k)}$`));
        return {
          level: 2, calc: false,
          prompt: `Expand $(${inside})^{${n}}$ in ascending powers of $x$, up to and including the term in $x^{${top}}$.`,
          answer: {type: 'expr', value: plain.poly([...cs].reverse()), vars: ['x'], form: 'expanded'},
          hint: `Use $\\binom{${n}}{r}a^{${n} - r}b^{r}$ for $r = 0, 1, 2, \\ldots$ with $b = ${bt}$. The bracket round $b$ means its number and sign are raised to the power too.`,
          solution: [...lines, `So $(${inside})^{${n}} = ${cs.map((c, k) => tex.term(c, 'x', k, k === 0)).join('')} + \\cdots$`]
        };
      }
    },
    {
      // an AP whose 1st, m-th and k-th terms form a GP: find d, the GP's sum to infinity or an AP sum
      id: 'g-two-progressions', level: 3,
      make(r) {
        const ask = r.pick(['inf', 'inf', 'ap', 'd']);
        const F = r.pick(ask === 'inf' ? FAMILIES : [...FAMILIES, ...DIVERGING]), {m, k} = F;
        const a = F.D * r.int(1, F.D >= 16 ? 4 : F.D === 9 ? 5 : 7);
        const A = (m - 1) ** 2, B = a * (2 * m - k - 1), d = -B / A, g2 = a + (m - 1) * d, g3 = a + (k - 1) * d;
        const N = r.int(10, 30), S = N * (2 * a + (N - 1) * d) / 2;
        const task = ask === 'inf' ? 'Find the sum to infinity of the geometric progression.'
          : ask === 'ap' ? `Find the sum of the first $${N}$ terms of the arithmetic progression.` : 'Find the value of $d$.';
        const value = ask === 'inf' ? a * a / (a - g2) : ask === 'ap' ? S : d;
        const tail = ask === 'inf' ? [`The GP is $${seq([a, g2, g3])}$ with $r = ${tex.frac(g2, a)}$, and $|r| < 1$.`, `$S_\\infty = \\dfrac{${a}}{1 - ${tex.frac(g2, a)}} = ${tex.frac(a * a, a - g2)}$`]
          : ask === 'ap' ? [`$S_{${N}} = \\frac{${N}}{2}\\left[2 \\times ${a} + ${N - 1} \\times ${par(d)}\\right] = ${tex.num(S)}$`] : [];
        return {
          level: 3, calc: false,
          prompt: `The first term of an arithmetic progression is $${a}$ and the common difference is $d$, where $d \\neq 0$. The first, ${ORDW[m]} and ${ORDW[k]} terms of the arithmetic progression are the first three terms of a geometric progression. ${task}`,
          answer: ask === 'inf' ? {type: 'number', value, ...exactOf(a * a, a - g2)} : {type: 'number', value},
          hint: 'Write the three terms using $d$. For three terms in geometric progression, the middle one squared equals the product of the other two.',
          solution: [`The terms are $${a}$, $${a} + ${m - 1}d$ and $${a} + ${k - 1}d$, so $(${a} + ${m - 1}d)^2 = ${a}(${a} + ${k - 1}d)$.`,
            `$${tex.num(a * a)} + ${2 * a * (m - 1)}d + ${A}d^2 = ${tex.num(a * a)} + ${a * (k - 1)}d$`,
            `$${A}d^2 ${tex.signed(B)}d = 0$, so $${A}d(d ${tex.signed(-d)}) = 0$. As $d \\neq 0$, $d = ${tex.num(d)}$.`, ...tail]
        };
      }
    },
    {
      // term independent of x in (c1 x^al ± c2 / x^be)^n
      id: 'g-binomial-independent', level: 3,
      make(r) {
        let al, be, ns, n, c1, c2, k, val;
        do {
          [al, be, ns] = r.pick(SHAPES); n = r.pick(ns); c1 = r.pick([1, 1, 2, 3]); c2 = r.pick([1, 2, 3, -1, -2, -3]);
          k = al * n / (al + be); val = choose(n, k) * c1 ** (n - k) * c2 ** k;
        } while (Math.abs(val) > 9999 || (c1 === 1 && Math.abs(c2) === 1));
        const first = `${c1 === 1 ? '' : c1}${xp(al)}`, second = `\\dfrac{${Math.abs(c2)}}{${xp(be)}}`;
        const word = r.chance(0.6) ? 'the term independent of $x$' : 'the constant term';
        return {
          level: 3, calc: true,
          prompt: `Find ${word} in the expansion of $\\left(${first} ${c2 < 0 ? '-' : '+'} ${second}\\right)^{${n}}$.`,
          answer: {type: 'number', value: val},
          hint: 'Write the general term and collect the powers of $x$ in it. The term you want has total power $0$.',
          solution: [`General term: $${bin(n, 'r')}(${first})^{${n} - r}\\left(${c2 < 0 ? '-' : ''}${second}\\right)^{r}$`,
            `Power of $x$: $${al === 1 ? '' : al}(${n} - r) - ${be === 1 ? '' : be}r = 0$, so $r = ${k}$.`,
            `Term: $${bin(n, k)} \\times ${pw(c1, n - k)} \\times ${pw(par(c2), k)} = ${choose(n, k)} \\times ${c1 ** (n - k)} \\times ${par(c2 ** k)} = ${tex.num(val)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colours: AP columns blue with the pink upside-down copy; GP boxes green with a (blue) and ar⁴ (pink) left over;
  // the square's pieces change colour; Pascal's row 4 in yellow (matching \cyellow on the board).
  video: {
    scenes: [
      {
        chapter: 'Arithmetic progressions',
        layout: 'split',
        figure: {view: [-0.8, 6.6, -1.2, 8.2], equal: true},
        beats: [
          {say: 'Save three pounds, then two more each week: three, five, seven, nine, eleven. Adding the same amount each time makes an arithmetic progression.',
            do: [{title: 'Arithmetic progressions'}, {math: '3,\\ 5,\\ 7,\\ 9,\\ 11,\\ \\ldots', id: 'seq', note: 'add $d = 2$ each time'}, {draw: apCols}]},
          {say: 'Call the common difference d. Five terms take four steps, so the nth term is a, plus n minus one lots of d.',
            do: [{draw: [{seg: [[0.5, 1.5], [5.3, 5.5]], id: 'slope', color: 'yellow', dashed: true}, {label: [1.6, 4.6], text: '$4$ steps of $+2$', id: 'steps', color: 'yellow'}]},
              {math: 'u_n = a + (n - 1)d', id: 'un', note: '$n - 1$ steps of $d$'}]},
          {say: 'For the sum, stack an upside-down copy on top.',
            do: [{fade: 'slope'}, {fade: 'steps'}, {draw: apCopy}]},
          {say: 'Every column is now first plus last: three plus eleven, fourteen. And there are five columns.',
            do: [{draw: [{label: [2.9, 7.55], text: 'every column: $3 + 11 = 14$'}, {label: [2.9, -0.6], text: '$5$ columns'}]}]},
          {say: 'So twice the sum is five fourteens, seventy, and the sum is thirty five.',
            do: [{math: '2S = 5 \\times 14 = 70', id: 'two'}, {math: 'S = 35', id: 's35'}, {box: 's35'}]},
          {say: 'In general: n over two, times first plus last. Writing the last term with a and d gives the second form.',
            do: [{math: 'S_n = \\tfrac{n}{2}(a + l)', id: 'sn1'}, {math: '= \\tfrac{n}{2}\\left[2a + (n - 1)d\\right]', id: 'sn2'}, {box: 'sn2'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'An arithmetic progression has third term eleven and eighth term thirty one. Find the sum of the first twenty terms.',
            do: [{title: 'Using two terms'}, {text: 'The 3rd term is $11$ and the 8th term is $31$. Find $S_{20}$.', id: 'q'}]},
          {say: 'So a plus two d is eleven, and a plus seven d is thirty one.',
            do: [{math: 'a + 2d = 11', id: 'e1'}, {math: 'a + 7d = 31', id: 'e2'}]},
          {say: 'Subtract: five d is twenty, so d is four, and a is three.',
            do: [{math: '5d = 20 \\quad\\Rightarrow\\quad d = 4', id: 'd', note: 'subtract'}, {math: 'a = 11 - 2(4) = 3', id: 'a'}]},
          {say: 'S twenty is ten, times six plus seventy six: eight hundred and twenty.',
            do: [{math: 'S_{20} = \\tfrac{20}{2}\\left[2(3) + 19(4)\\right]', id: 's'}, {math: '= 10(6 + 76) = 820', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Find the tenth term of seven, four, one, and so on.',
            do: [{clear: 'board'}, {math: '7,\\ 4,\\ 1,\\ \\ldots', id: 'tq'}, {try: 'Find the 10th term of the arithmetic progression $7, 4, 1, \\ldots$', seconds: 7}]},
          {say: 'Nine steps of minus three, not ten: seven minus twenty seven, minus twenty.',
            do: [{answer: '$u_{10} = 7 + 9(-3) = -20$'}]}
        ]
      },
      {
        chapter: 'Geometric progressions',
        layout: 'split',
        figure: {view: [-1.3, 7.5, 0.4, 4.6], equal: true},
        beats: [
          {say: 'A geometric progression multiplies by the same number each time: the common ratio, r. Two, six, eighteen: r is three. In letters: a, a r, a r squared.',
            do: [{title: 'Geometric progressions'}, {math: '2,\\ 6,\\ 18,\\ 54,\\ \\ldots', id: 'seq', note: 'multiply by $r = 3$'}, {draw: gpRowS}]},
          {say: 'The fourth term uses r three times, so the nth term is a, times r to the n minus one.',
            do: [{math: 'u_n = ar^{n-1}', id: 'un', note: '$r$ is used $n - 1$ times'}]},
          {say: 'Call their sum S. Multiply by r, and every term shifts one place along.',
            do: [{draw: [{label: [-0.15, 3.05], text: '$S$', anchor: 'w'}, ...gpRowR, {label: [1.2, 1.45], text: '$rS$', anchor: 'w'}]},
              {math: '\\begin{array}{rl} S = & a + ar + ar^2 + ar^3 \\\\ rS = & \\phantom{a + {}} ar + ar^2 + ar^3 + ar^4 \\end{array}', id: 'arr'}]},
          {say: 'Subtract, and the middle cancels. Only a, minus a r to the fourth, is left.',
            do: [{draw: [{rect: [[1.35, 0.75], 4.5, 3], id: 'same', color: 'yellow', dashed: true}, {label: [3.6, 4.2], text: 'these cancel', color: 'yellow'}]},
              {math: 'S - rS = a - ar^4', id: 'sub'}]},
          {say: 'With n terms, that leaves a minus a r to the n. Divide by one minus r for the sum formula.',
            do: [{math: 'S_n = \\dfrac{a(1 - r^n)}{1 - r}', id: 'sn'}, {box: 'sn'}]}
        ]
      },
      {
        chapter: 'Sum to infinity',
        layout: 'split',
        figure: {view: [-0.4, 4.4, -0.8, 4.4], equal: true},
        beats: [
          {say: 'Can an endless sum be finite? Shade half of a square of area one.',
            do: [{title: 'Sum to infinity'}, {draw: [{rect: [[0, 0], 4, 4], color: 'white'}, {rect: [[0, 0], 2, 4], color: 'blue', fill: true, label: '$\\dfrac{1}{2}$'}]}, {math: '\\tfrac{1}{2}', id: 'sum'}]},
          {say: 'Then a quarter, an eighth, a sixteenth, and so on: each piece is half the one before.',
            do: [{draw: [{rect: [[2, 2], 2, 2], color: 'green', fill: true, label: '$\\dfrac{1}{4}$'}, {rect: [[2, 0], 1, 2], color: 'pink', fill: true, label: '$\\dfrac{1}{8}$'},
              {rect: [[3, 1], 1, 1], color: 'yellow', fill: true, label: '$\\dfrac{1}{16}$'}, {rect: [[3, 0], 0.5, 1], color: 'orange', fill: true},
              {rect: [[3.5, 0.5], 0.5, 0.5], color: 'blue', fill: true}, {rect: [[3.5, 0], 0.25, 0.5], color: 'green', fill: true}, {label: [3.2, -0.25], text: '$\\ldots$ and so on', color: 'yellow'}]},
              {replace: 'sum', math: '\\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\tfrac{1}{16} + \\cdots'}]},
          {say: 'The pieces never spill out, and the gap shrinks to nothing. So the sum is exactly one.',
            do: [{replace: 'sum', math: '\\tfrac{1}{2} + \\tfrac{1}{4} + \\tfrac{1}{8} + \\tfrac{1}{16} + \\cdots = 1'}, {box: 'sum'}]},
          {say: 'Why? If r is between minus one and one, r to the n tends to zero, so the sum tends to a over one minus r.',
            do: [{math: 'r^n \\to 0 \\ \\text{ if } -1 < r < 1', id: 'rn'}, {math: 'S_\\infty = \\dfrac{a}{1 - r}', id: 'sinf'}, {box: 'sinf'}]},
          {say: 'Check: a half, over one minus a half, is one.',
            do: [{math: '\\dfrac{\\frac{1}{2}}{1 - \\frac{1}{2}} = 1 \\quad \\checkmark', id: 'chk'}]},
          {say: 'Only then, though. For one, two, four, eight, it gives minus one: nonsense, as the sum keeps growing.',
            do: [{math: '1 + 2 + 4 + \\cdots', id: 'bad', note: '$r = 2$: no sum to infinity'}, {math: 'S_\\infty = 1 \\div (1 - 2) = -1', id: 'bad2'}, {strike: 'bad2'}]}
        ]
      },
      {
        chapter: 'The binomial expansion',
        layout: 'split',
        figure: {view: [-3.3, 3.3, -0.4, 5.3], equal: true},
        beats: [
          {say: 'Now the binomial expansion. In Pascal\'s triangle, each number is the sum of the two above it.',
            do: [{title: 'The binomial expansion'}, {draw: [...pascalRow(0, 'blue'), ...pascalRow(1, 'blue'), ...pascalRow(2, 'blue'), ...pascalRow(3, 'blue')]}]},
          {say: 'So row four is one, four, six, four, one. Six is three plus three.',
            do: [{draw: [...pascalRow(4, 'yellow'), {seg: [[-0.5, 1.0], [-0.22, 0.74]], color: 'yellow', arrow: true}, {seg: [[0.5, 1.0], [0.22, 0.74]], color: 'yellow', arrow: true}]},
              {math: '1,\\ 4,\\ 6,\\ 4,\\ 1', id: 'row', note: 'row $4$'}]},
          {say: 'These are the coefficients of a plus b, to the fourth. Powers of a fall as powers of b rise.',
            do: [{math: '(a + b)^4 = a^4 + \\cyellow{4}a^3b + \\cyellow{6}a^2b^2 + \\cyellow{4}ab^3 + b^4', id: 'exp'}]},
          {say: 'Why six? Each term takes a or b from every bracket. Choosing two of the four brackets for b: six ways.',
            do: [{math: '\\binom{4}{2} = \\dfrac{4!}{2!\\,2!} = 6', id: 'c', note: 'choose $2$ of the $4$ brackets'}]},
          {say: 'In general, the b to the r term is n choose r, times a to the n minus r, times b to the r.',
            do: [{math: '\\binom{n}{r}a^{n-r}b^{r}', id: 'gen'}, {math: '\\binom{n}{r} = \\dfrac{n!}{r!\\,(n - r)!}', id: 'nf'}, {box: 'gen'}]}
        ]
      },
      {
        chapter: 'Finding a coefficient',
        layout: 'board',
        beats: [
          {say: 'Find the coefficient of x cubed in two minus three x, to the fifth.',
            do: [{title: 'Finding a coefficient'}, {math: '(2 - 3x)^5', id: 'q', note: 'coefficient of $x^3$?'}]},
          {say: 'Here a is two and b is minus three x. We want b cubed, so r is three.',
            do: [{math: 'a = 2, \\quad b = -3x, \\quad n = 5, \\quad r = 3', id: 'ab'}]},
          {say: 'The term is five choose three, times two squared, times minus three x, cubed.',
            do: [{math: '\\binom{5}{3}(2)^2(-3x)^3', id: 't'}]},
          {say: 'Cube all of minus three x, number and sign. Minus three x cubed is the classic slip.',
            do: [{math: '(-3x)^3 = -27x^3', id: 'cube', note: 'not $-3x^3$'}]},
          {say: 'Ten times four times minus twenty seven: minus one thousand and eighty.',
            do: [{math: '10 \\times 4 \\times (-27) = -1080', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn: the coefficient of x squared in one plus two x, to the sixth.',
            do: [{clear: 'board'}, {math: '(1 + 2x)^6', id: 'tq', note: 'coefficient of $x^2$?'}, {try: 'Find the coefficient of $x^2$ in the expansion of $(1 + 2x)^6$.', seconds: 7}]},
          {say: 'Six choose two is fifteen, and two x, squared, is four x squared. So it is sixty.',
            do: [{answer: '$\\binom{6}{2}(2x)^2 = 15 \\times 4x^2 = 60x^2$, so the coefficient is $60$.'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. An arithmetic progression starts at sixteen, with difference d, not zero. Its first, third and fourth terms form a geometric progression. Find d, the sum to infinity, and S twenty.',
            do: [{title: 'Exam-style: two progressions'}, {text: 'An AP has first term $16$ and common difference $d \\neq 0$. Its 1st, 3rd and 4th terms are the first three terms of a GP. Find $d$, $S_\\infty$ of the GP, and $S_{20}$ of the AP.', id: 'q'}]},
          {say: 'The terms are sixteen, sixteen plus two d, sixteen plus three d. Middle squared equals outer times outer.',
            do: [{math: '(16 + 2d)^2 = 16(16 + 3d)', id: 'e', note: '$b^2 = ac$ for $a, b, c$ in a GP'}]},
          {say: 'Expand. Two hundred and fifty six cancels, leaving four d squared plus sixteen d equals zero.',
            do: [{math: '256 + 64d + 4d^2 = 256 + 48d', id: 'x'}, {math: '4d^2 + 16d = 0 \\quad\\Rightarrow\\quad 4d(d + 4) = 0', id: 'f'}]},
          {say: 'As d is not zero, d is minus four. The terms are sixteen, eight, four, so r is a half.',
            do: [{math: 'd = -4: \\quad 16,\\ 8,\\ 4 \\quad\\Rightarrow\\quad r = \\tfrac{1}{2}', id: 'd'}]},
          {say: 'So the sum to infinity exists: sixteen over one minus a half, which is thirty two.',
            do: [{math: 'S_\\infty = \\dfrac{16}{1 - \\frac{1}{2}} = 32', id: 'ans'}, {box: 'ans'}]},
          {say: 'Finally S twenty: ten, times thirty two minus seventy six, is minus four forty.',
            do: [{math: 'S_{20} = 10\\left[2(16) + 19(-4)\\right] = -440', id: 's20'}, {box: 's20'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap: arithmetic progressions add d, and geometric ones multiply by r.',
            do: [{title: 'Recap'}, {list: ['AP: $u_n = a + (n - 1)d$, $\\quad S_n = \\frac{n}{2}\\left[2a + (n - 1)d\\right]$', 'GP: $u_n = ar^{n-1}$, $\\quad S_n = \\dfrac{a(1 - r^n)}{1 - r}$'], id: 'l1'}]},
          {say: 'Sum to infinity needs r between minus one and one. In a binomial term, raise all of b to the power.',
            do: [{list: ['Sum to infinity: $\\dfrac{a}{1 - r}$, only when $|r| < 1$', 'Binomial term: $\\binom{n}{r}a^{n-r}b^r$, with brackets round $b$'], id: 'l2'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
