// Complex numbers (9709 Paper 3, 3.9): i and Cartesian form x + iy, Re/Im, equality of complex numbers, the four
// operations, conjugates, conjugate-pair roots of real polynomials, Argand diagrams, modulus and (principal)
// argument, polar and exponential form with multiplication/division, square roots in exact Cartesian form,
// geometric effects (conjugate = reflection, + w = translation, × w = stretch and turn) and the loci
// |z − a| = k (and inequalities), |z − a| = |z − b| and arg(z − a) = α. Nothing beyond 3.9 (no de Moivre proofs,
// no nth roots, no 2D transformations as matrices).
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const ab = Math.abs;
/** −0 → 0. */
const z0 = n => (n === 0 ? 0 : n);
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** a + bi in TeX: 3 - 2i, -i, 4, 5i. */
const cx = (a, b) => {
  a = z0(a); b = z0(b);
  if (b === 0) return tex.num(a);
  const im = `${ab(b) === 1 ? '' : tex.num(ab(b))}i`;
  if (a === 0) return b < 0 ? `-${im}` : im;
  return `${tex.num(a)} ${b < 0 ? '-' : '+'} ${im}`;
};
/** a + bi in parser syntax (the answer value). */
const cxp = (a, b) => {
  a = z0(a); b = z0(b);
  if (b === 0) return String(a);
  const im = `${ab(b) === 1 ? '' : ab(b)}i`;
  if (a === 0) return b < 0 ? `-${im}` : im;
  return `${a}${b < 0 ? '-' : '+'}${im}`;
};
const bcx = (a, b) => `(${cx(a, b)})`;
/** TeX terms from [coefficient, suffix] pairs, zeros dropped: [[2, ''], [-2, 'i'], [-3, 'i^2']] → 2 - 2i - 3i^2. */
const terms = list => list.filter(([c]) => c !== 0).map(([c, s], k) => {
  const m = ab(c) === 1 && s ? s : `${tex.num(ab(c))}${s}`;
  return k === 0 ? (c < 0 ? `-${m}` : m) : ` ${c < 0 ? '-' : '+'} ${m}`;
}).join('') || '0';
/** The three lines of (a + bi)(c + di): four products, i² replaced, collected. */
const expand = (a, b, c, d) => [
  terms([[a * c, ''], [a * d, 'i'], [b * c, 'i'], [b * d, 'i^2']]),
  terms([[a * c, ''], [a * d + b * c, 'i'], [-b * d, '']]),
  cx(a * c - b * d, a * d + b * c)];
/** z − (a + bi) written out: z - 3 + 2i. */
const zMinus = (a, b) => `z${a ? ` ${a > 0 ? '-' : '+'} ${tex.num(ab(a))}` : ''}${b ? ` ${b > 0 ? '-' : '+'} ${ab(b) === 1 ? '' : tex.num(ab(b))}i` : ''}`;

/** Angles are whole numbers of units of π/12. */
const red = k => { const g = gcd(ab(k), 12); return [k / g, 12 / g]; };
const angTex = k => {
  if (k === 0) return '0';
  const [p, q] = red(k);
  if (q === 1) return p === 1 ? '\\pi' : p === -1 ? '-\\pi' : `${p}\\pi`;
  return `${p < 0 ? '-' : ''}\\frac{${ab(p) === 1 ? '' : ab(p)}\\pi}{${q}}`;
};
const angPlain = k => {
  if (k === 0) return '0';
  const [p, q] = red(k);
  if (q === 1) return p === 1 ? 'pi' : p === -1 ? '-pi' : `${p}pi`;
  return `${p < 0 ? '-' : ''}${ab(p) === 1 ? '' : ab(p)}pi/${q}`;
};
/** An angle inside cos/sin or after +: negatives in brackets. */
const angPar = k => (k < 0 ? `\\left(${angTex(k)}\\right)` : angTex(k));
/** e^{iθ} exponent: 2\pi i/3, -\pi i/4, \pi i. */
const expTex = k => {
  const [p, q] = red(k);
  const num = `${p < 0 ? '-' : ''}${ab(p) === 1 ? '' : ab(p)}\\pi i`;
  return `e^{${num}${q === 1 ? '' : `/${q}`}}`;
};
const polarTex = (r, k, style) => (style === 'exp'
  ? `${r === 1 ? '' : r}${expTex(k)}`
  : r === 1 ? `\\cos ${angPar(k)} + i\\sin ${angPar(k)}` : `${r}\\left(\\cos ${angPar(k)} + i\\sin ${angPar(k)}\\right)`);
/** Exact cos and sin for k units of π/12, each as [coefficient, surd]: value = coefficient × √surd. */
const TRIG = {0: [[1, 1], [0, 1]], 2: [[0.5, 3], [0.5, 1]], 3: [[0.5, 2], [0.5, 2]], 4: [[0.5, 1], [0.5, 3]], 6: [[0, 1], [1, 1]],
  8: [[-0.5, 1], [0.5, 3]], 9: [[-0.5, 2], [0.5, 2]], 10: [[-0.5, 3], [0.5, 1]], 12: [[-1, 1], [0, 1]]};
const trig = k => { const [c, s] = TRIG[ab(k)]; return k < 0 ? [c, [-s[0], s[1]]] : [c, s]; };
/** An exact cos/sin value in TeX: \frac{\sqrt{3}}{2}, -\frac{1}{2}, 0, 1. */
const trigTex = ([c, s]) => {
  if (c === 0) return '0';
  if (ab(c) === 1) return c < 0 ? '-1' : '1';
  return `${c < 0 ? '-' : ''}\\frac{${s === 1 ? '1' : `\\sqrt{${s}}`}}{2}`;
};
/** n√s in TeX and plain (n a whole number). */
const srd = (n, s) => (s === 1 || n === 0 ? tex.num(n) : `${n < 0 ? '-' : ''}${ab(n) === 1 ? '' : tex.num(ab(n))}\\sqrt{${s}}`);
/** (rn√rs) + (in√is)i in TeX and plain. */
const cxsTex = (rn, rs, inn, ins) => {
  const im = inn === 0 ? '' : `${ab(inn) === 1 ? '' : tex.num(ab(inn))}${ins === 1 ? '' : `\\sqrt{${ins}}\\,`}i`;
  if (rn === 0) return inn === 0 ? '0' : `${inn < 0 ? '-' : ''}${im}`;
  return `${srd(rn, rs)}${inn === 0 ? '' : ` ${inn < 0 ? '-' : '+'} ${im}`}`;
};
const cxsPlain = (rn, rs, inn, ins) => {
  const re = rn === 0 ? '' : rs === 1 ? `${rn}` : `${rn < 0 ? '-' : ''}${ab(rn) === 1 ? '' : ab(rn)}sqrt(${rs})`;
  const im = inn === 0 ? '' : `${inn < 0 ? '-' : re ? '+' : ''}${ab(inn) === 1 ? '' : ab(inn)}${ins === 1 ? '' : `sqrt(${ins})`}i`;
  return re + im || '0';
};

/** Argand-diagram figure for a practice card. */
const argand = (view, items) => ({view, axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['\\text{Re}', '\\text{Im}'], items});
/** Argand-diagram figure settings for a video scene. */
const ARG = view => ({view, axes: true, grid: true, ticks: 1, equal: true, axisLabels: ['\\text{Re}', '\\text{Im}']});

const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [7, 24, 25], [9, 12, 15], [12, 16, 20]];
const QUAD = ['first', 'second', 'third', 'fourth'];

export default {
  id: 'al-p3-complex',
  title: 'Complex numbers and Argand diagrams',
  unit: 'al-p3',
  tier: 'pure3',
  requires: ['al-p3-algebra', 'al-p3-trig'],
  syllabus: {'9709': ['3.9']},
  summary: 'Calculate with complex numbers in Cartesian and polar form, find square roots and conjugate-pair roots, and draw loci on an Argand diagram.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'With complex numbers every polynomial equation has solutions, even $x^2 = -1$. Engineers use them for anything that rotates or oscillates, from alternating current to sound waves, because multiplying by a complex number is a stretch and a turn.',
    sections: [
      {
        title: 'Cartesian form: $x + iy$',
        body: [
          'The number $i$ is defined by $i^2 = -1$. A **complex number** is $z = x + iy$ with $x$ and $y$ real: $x$ is the real part, $\\text{Re}\\,z$, and $y$ is the imaginary part, $\\text{Im}\\,z$. The imaginary part is a real number: for $3 - 2i$ it is $-2$, not $-2i$.',
          'Two complex numbers are equal only when their real parts are equal **and** their imaginary parts are equal. So one complex equation gives two real equations, which is how you find two unknowns.',
          'Add and subtract part by part. Multiply by expanding the brackets and then replacing $i^2$ with $-1$: $(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 5 + i$.',
          'To find a **square root** of $w$, write $(x + iy)^2 = w$ and compare parts: $x^2 - y^2 = \\text{Re}\\,w$ and $2xy = \\text{Im}\\,w$. The moduli give a third, easier equation: $x^2 + y^2 = |w|$. There are always two roots, $\\pm(x + iy)$.'
        ],
        tip: 'In a square root, the sign of $2xy$ decides whether $x$ and $y$ have the same sign or opposite signs. Check by squaring your answer.'
      },
      {
        title: 'Conjugates, division and polynomial roots',
        body: [
          'The **conjugate** of $z = x + iy$ is $z^* = x - iy$. Their product is always real: $zz^* = x^2 - (iy)^2 = x^2 + y^2$.',
          'That is the key to division: multiply the top and bottom by the conjugate of the bottom. The bottom becomes a real number, so the answer splits into a real part and an imaginary part.',
          'If a polynomial equation has **real** coefficients, its non-real roots come in conjugate pairs: if $1 + 2i$ is a root, so is $1 - 2i$. Together they give a real quadratic factor, $(x - 1 - 2i)(x - 1 + 2i) = (x - 1)^2 + 4 = x^2 - 2x + 5$, and dividing by it finds the remaining roots.'
        ],
        formula: '\\frac{z}{w} = \\frac{z\\,w^*}{w\\,w^*}',
        tip: 'Check a division by multiplying back: if $\\frac{3 + 4i}{1 - 2i} = -1 + 2i$, then $(-1 + 2i)(1 - 2i)$ must be $3 + 4i$.'
      },
      {
        title: 'The Argand diagram and polar form',
        body: [
          'On an **Argand diagram**, $x + iy$ is the point $(x, y)$: real part across, imaginary part up. Complex numbers add like vectors, so adding $w$ translates every point by $w$. Taking the conjugate reflects a point in the real axis.',
          'The **modulus** $|z| = \\sqrt{x^2 + y^2}$ is the distance from the origin. The **argument** $\\arg z$ is the angle from the positive real axis, anticlockwise positive. The principal argument satisfies $-\\pi < \\arg z \\le \\pi$ (some questions use $0 \\le \\arg z < 2\\pi$ instead).',
          'Sketch the point before you find its argument: $\\tan^{-1}\\frac{y}{x}$ only gives angles between $-\\frac{\\pi}{2}$ and $\\frac{\\pi}{2}$. Find the angle $\\alpha$ with the real axis from the sizes of $x$ and $y$, then use the quadrant.',
          'With $r = |z|$ and $\\theta = \\arg z$, the **polar form** is $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$. Multiplying multiplies the moduli and adds the arguments; dividing divides the moduli and subtracts the arguments. So multiplying by $w$ stretches by $|w|$ and turns through $\\arg w$: multiplying by $i$ is a quarter turn anticlockwise.'
        ],
        formula: '|z_1z_2| = |z_1|\\,|z_2|, \\quad \\arg(z_1z_2) = \\arg z_1 + \\arg z_2',
        tip: 'If adding arguments takes you outside $-\\pi < \\theta \\le \\pi$, add or subtract $2\\pi$ to get back to the principal argument.'
      },
      {
        title: 'Loci in the Argand diagram',
        body: [
          '$|z - a|$ is the distance from $z$ to the point $a$. So $|z - a| = k$ is a circle with centre $a$ and radius $k$. The inequality $|z - a| < k$ is the inside (drawn with a dashed circle), and $|z - a| \\le k$ includes the circle itself.',
          '$|z - a| = |z - b|$ says that $z$ is the same distance from $a$ as from $b$: it is the **perpendicular bisector** of the line joining $a$ and $b$.',
          '$\\arg(z - a) = \\alpha$ says that the direction from $a$ to $z$ makes the angle $\\alpha$ with the positive real axis: a **half-line** starting at $a$. The point $a$ itself is not included, because $\\arg 0$ is undefined.',
          'Greatest and least values come from the picture. For $z$ on a circle with centre $c$ and radius $k$, the line from the origin through the centre meets the circle at its nearest and farthest points: $|z|$ goes from $|c| - k$ to $|c| + k$ (when the origin is outside the circle).'
        ],
        tip: 'Rewrite the modulus as $|z - (\\ldots)|$ to read the centre: $|z + 2 - i| = |z - (-2 + i)|$, so the centre is $-2 + i$.'
      }
    ],
    keyFacts: [
      {label: 'The imaginary unit', tex: 'i^2 = -1'},
      {label: 'Conjugate of $z = x + iy$; the product is real', tex: 'z^* = x - iy, \\quad zz^* = x^2 + y^2 = |z|^2'},
      {label: 'Modulus and principal argument', tex: '|z| = \\sqrt{x^2 + y^2}, \\quad -\\pi < \\arg z \\le \\pi'},
      {label: 'Polar and exponential form', tex: 'z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}'},
      {label: 'Multiplying (divide moduli and subtract arguments for division)', tex: '|z_1z_2| = |z_1|\\,|z_2|, \\quad \\arg(z_1z_2) = \\arg z_1 + \\arg z_2'},
      {label: 'Loci: circle, perpendicular bisector, half-line', tex: '|z - a| = k, \\quad |z - a| = |z - b|, \\quad \\arg(z - a) = \\alpha'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Dividing in Cartesian form',
      level: 1,
      question: 'Express $\\dfrac{8 - i}{1 - 2i}$ in the form $x + iy$.',
      steps: [
        {text: 'You cannot split a fraction over a complex bottom, but a number times its conjugate is real. So multiply the top and bottom by $1 + 2i$, the conjugate of the bottom.', tex: '\\frac{8 - i}{1 - 2i} \\times \\frac{1 + 2i}{1 + 2i}'},
        {text: 'Expand the top, then use $i^2 = -1$: the term $-2i^2$ becomes $+2$.', tex: '(8 - i)(1 + 2i) = 8 + 16i - i - 2i^2 = 10 + 15i'},
        {text: 'The bottom is $x^2 + y^2$ for $1 - 2i$, a real number.', tex: '(1 - 2i)(1 + 2i) = 1 + 4 = 5'},
        {text: 'Now divide each part by $5$.', tex: '\\frac{10 + 15i}{5} = 2 + 3i'},
        {text: 'Check by multiplying back: $(2 + 3i)(1 - 2i) = 2 - 4i + 3i - 6i^2 = 8 - i$ $\\checkmark$'}
      ],
      answer: '$2 + 3i$'
    },
    {
      title: 'Modulus, argument and polar form',
      level: 2,
      question: 'For $z = -1 + i\\sqrt{3}$, find $|z|$ and $\\arg z$. Hence write $z$ in the form $re^{i\\theta}$ and find $z^3$.',
      steps: [
        {text: 'Sketch first: the real part is negative and the imaginary part is positive, so $z$ is in the second quadrant.'},
        {text: 'The modulus is the distance from the origin, by Pythagoras.', tex: '|z| = \\sqrt{(-1)^2 + (\\sqrt{3})^2} = \\sqrt{4} = 2'},
        {text: 'Find the angle $\\alpha$ between $z$ and the negative real axis from the sizes of the parts.', tex: '\\alpha = \\tan^{-1}\\frac{\\sqrt{3}}{1} = \\frac{\\pi}{3}'},
        {text: 'In the second quadrant the argument is $\\pi$ minus that angle.', tex: '\\arg z = \\pi - \\frac{\\pi}{3} = \\frac{2\\pi}{3}'},
        {text: 'Multiplying multiplies moduli and adds arguments, so cubing cubes the modulus and triples the argument. An argument of $2\\pi$ is a full turn, back to the positive real axis.', tex: 'z = 2e^{2\\pi i/3}, \\quad z^3 = 2^3 e^{2\\pi i} = 8'},
        {text: 'Check in Cartesian form: $(-1 + i\\sqrt{3})^2 = 1 - 2i\\sqrt{3} - 3 = -2 - 2i\\sqrt{3}$, and $(-2 - 2i\\sqrt{3})(-1 + i\\sqrt{3}) = 2 + 6 = 8$ $\\checkmark$'}
      ],
      answer: '$|z| = 2$, $\\arg z = \\frac{2\\pi}{3}$, $z = 2e^{2\\pi i/3}$ and $z^3 = 8$'
    },
    {
      title: 'Exam-style: a cubic with a complex root',
      level: 3,
      question: 'The polynomial $p(x) = x^3 - x^2 + 3x + 5$ has real coefficients. Show that $1 + 2i$ is a root of $p(x) = 0$, and find the other two roots.',
      steps: [
        {text: 'Work out the powers first: square, then multiply by $1 + 2i$ once more.', tex: '(1 + 2i)^2 = -3 + 4i, \\quad (1 + 2i)^3 = (-3 + 4i)(1 + 2i) = -11 - 2i'},
        {text: 'Substitute, then collect real parts ($-11 + 3 + 3 + 5 = 0$) and imaginary parts ($-2 - 4 + 6 = 0$). Both are zero, so $1 + 2i$ is a root.', tex: '(-11 - 2i) - (-3 + 4i) + 3(1 + 2i) + 5 = 0'},
        {text: 'The coefficients are real, so the conjugate $1 - 2i$ is a root too. The pair gives a real quadratic factor.', tex: '(x - 1 - 2i)(x - 1 + 2i) = (x - 1)^2 + 4 = x^2 - 2x + 5'},
        {text: 'Find the other factor by comparing coefficients: $x^3$ needs $x$, and the constant $5$ needs $+1$.', tex: 'x^3 - x^2 + 3x + 5 = (x^2 - 2x + 5)(x + 1)'},
        {text: 'Check the middle terms: $x^2 - 2x^2 = -x^2$ and $-2x + 5x = 3x$ $\\checkmark$. The last root comes from $x + 1 = 0$.'}
      ],
      answer: 'The other roots are $1 - 2i$ and $-1$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Finding $\\arg(-2 + 2i)$ as $\\tan^{-1}\\left(\\frac{2}{-2}\\right) = -\\frac{\\pi}{4}$.',
      right: 'Sketch it: $-2 + 2i$ is in the second quadrant, $\\frac{\\pi}{4}$ short of the negative real axis, so $\\arg z = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}$.',
      why: 'The calculator only returns angles between $-\\frac{\\pi}{2}$ and $\\frac{\\pi}{2}$. The numbers $-2 + 2i$ and $2 - 2i$ have the same $\\frac{y}{x}$, but they point in opposite directions.'
    },
    {
      wrong: '$(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2 = 2 + i - 3 = -1 + i$',
      right: '$-3i^2 = -3 \\times (-1) = +3$, so the product is $2 + i + 3 = 5 + i$.',
      why: 'The minus sign in front of $3i^2$ and the minus sign in $i^2 = -1$ combine to make a plus. A quick check: moduli multiply, and $|2 + 3i|\\,|1 - i| = \\sqrt{13}\\sqrt{2} = \\sqrt{26} = |5 + i|$, but $|-1 + i| = \\sqrt{2}$.'
    },
    {
      wrong: 'Reading $|z + 2 - i| = 3$ as a circle with centre $2 - i$.',
      right: 'Write it as $|z - (-2 + i)| = 3$: a circle with centre $-2 + i$ and radius $3$.',
      why: '$|z - a|$ is the distance from $a$, so the centre is the number **subtracted** from $z$. A plus sign inside the modulus means a negative coordinate.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Express $(3 + 2i)(1 - 4i)$ in the form $x + iy$.',
      answer: {type: 'expr', value: '11-10i', vars: ['i']},
      hint: 'Expand the brackets (four products), then replace $i^2$ with $-1$.',
      solution: ['$(3 + 2i)(1 - 4i) = 3 - 12i + 2i - 8i^2$', '$= 3 - 10i + 8$, because $-8i^2 = +8$', '$= 11 - 10i$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find the modulus of $5 - 12i$.',
      answer: {type: 'number', value: 13},
      hint: 'The modulus is the distance from the origin to the point $(5, -12)$: use Pythagoras.',
      solution: ['$|5 - 12i| = \\sqrt{5^2 + (-12)^2} = \\sqrt{25 + 144}$', '$= \\sqrt{169} = 13$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Given that $z = 2 - 3i$, find the value of $zz^*$.',
      answer: {type: 'number', value: 13},
      hint: 'Write down the conjugate by changing the sign of the imaginary part, then multiply. The $i$ terms cancel.',
      solution: ['$z^* = 2 + 3i$', '$zz^* = (2 - 3i)(2 + 3i) = 4 + 6i - 6i - 9i^2$', '$= 4 + 9 = 13$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Given that $z = 4 - i$ and $w = -1 + 3i$, express $2z - w$ in the form $x + iy$.',
      answer: {type: 'expr', value: '9-5i', vars: ['i']},
      hint: 'Double $z$ first, then subtract real part from real part and imaginary part from imaginary part.',
      solution: ['$2z = 8 - 2i$', '$2z - w = (8 - (-1)) + (-2 - 3)i$', '$= 9 - 5i$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The point on the Argand diagram represents $z = 2 + 3i$. Which complex number is $z^*$?',
      figure: argand([-4, 4, -4, 4], [{point: [2, 3], color: 'blue', label: '$z$', anchor: 'ne'}]),
      answer: {type: 'mcq', choices: ['$2 - 3i$', '$-2 + 3i$', '$-2 - 3i$', '$3 + 2i$'], correct: 0,
        why: {1: 'That reflects $z$ in the imaginary axis. The conjugate keeps the real part and changes the sign of the imaginary part: a reflection in the real axis.',
          2: 'That is $-z$, a half turn about the origin. Only the imaginary part changes sign in $z^*$.',
          3: 'That swaps the real and imaginary parts. The conjugate keeps the real part, $2$.'}},
      hint: 'The conjugate changes the sign of the imaginary part only. Where does that move the point?',
      solution: ['$z^* = 2 - 3i$: the same real part, the opposite imaginary part.', 'On the diagram it is the reflection of $z$ in the real axis, at $(2, -3)$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Express $\\dfrac{7 + i}{1 + i}$ in the form $x + iy$, showing your working.',
      answer: {type: 'expr', value: '4-3i', vars: ['i']},
      hint: 'Multiply the top and bottom by the conjugate of the bottom, so that the bottom becomes real.',
      solution: ['$\\dfrac{7 + i}{1 + i} \\times \\dfrac{1 - i}{1 - i}$', 'Top: $(7 + i)(1 - i) = 7 - 7i + i - i^2 = 8 - 6i$', 'Bottom: $(1 + i)(1 - i) = 1 + 1 = 2$', '$\\dfrac{8 - 6i}{2} = 4 - 3i$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the exact value of $\\arg(-\\sqrt{3} + i)$, where $-\\pi < \\arg z \\le \\pi$. Give your answer in terms of $\\pi$.',
      answer: {type: 'expr', value: '5pi/6', vars: []},
      hint: 'Sketch the point and decide which quadrant it is in.',
      solution: ['The point $(-\\sqrt{3}, 1)$ is in the second quadrant.', 'Angle with the negative real axis: $\\alpha = \\tan^{-1}\\dfrac{1}{\\sqrt{3}} = \\dfrac{\\pi}{6}$', '$\\arg z = \\pi - \\dfrac{\\pi}{6} = \\dfrac{5\\pi}{6}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'What is the principal argument of $-1 - i$?',
      answer: {type: 'mcq', choices: ['$-\\frac{3\\pi}{4}$', '$\\frac{\\pi}{4}$', '$\\frac{3\\pi}{4}$', '$\\frac{5\\pi}{4}$'], correct: 0,
        why: {1: '$\\tan^{-1}\\frac{-1}{-1} = \\tan^{-1} 1 = \\frac{\\pi}{4}$ points into the first quadrant, but $-1 - i$ is in the third quadrant.',
          2: '$\\frac{3\\pi}{4}$ points into the second quadrant, to $-1 + i$. Below the real axis the principal argument is negative.',
          3: '$\\frac{5\\pi}{4}$ is the right direction, but the principal argument must lie in $-\\pi < \\theta \\le \\pi$: subtract $2\\pi$.'}},
      hint: 'Sketch the point first. Which quadrant is it in, and is the principal argument positive or negative there?',
      solution: ['$-1 - i$ is in the third quadrant, $\\frac{\\pi}{4}$ below the negative real axis.', 'Measured clockwise from the positive real axis: $\\arg z = -\\left(\\pi - \\frac{\\pi}{4}\\right) = -\\frac{3\\pi}{4}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The equation $x^2 + bx + c = 0$, where $b$ and $c$ are real, has a root $1 - 3i$. Find the quadratic $x^2 + bx + c$.',
      answer: {type: 'expr', value: 'x^2-2x+10', vars: ['x']},
      hint: 'The coefficients are real, so the conjugate is the other root. Multiply the two factors $(x - \\text{root})$.',
      solution: ['The other root is the conjugate, $1 + 3i$.', '$(x - 1 + 3i)(x - 1 - 3i) = (x - 1)^2 - (3i)^2$', '$= x^2 - 2x + 1 + 9 = x^2 - 2x + 10$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Given that $z = 4e^{\\pi i/3}$ and $w = 2e^{-\\pi i/6}$, find $zw$ in the form $x + iy$, giving exact values.',
      answer: {type: 'expr', value: '4sqrt(3)+4i', vars: ['i']},
      hint: 'Multiply the moduli and add the arguments. Then use the exact values of cos and sin.',
      solution: ['Modulus: $4 \\times 2 = 8$. Argument: $\\frac{\\pi}{3} + \\left(-\\frac{\\pi}{6}\\right) = \\frac{\\pi}{6}$', '$zw = 8\\left(\\cos\\frac{\\pi}{6} + i\\sin\\frac{\\pi}{6}\\right) = 8\\left(\\frac{\\sqrt{3}}{2} + \\frac{1}{2}i\\right)$', '$= 4\\sqrt{3} + 4i$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Find the exact value of $|(3 + 4i)(1 - i)|$.',
      answer: {type: 'expr', value: '5sqrt(2)', vars: []},
      hint: 'You do not need to multiply out: the modulus of a product is the product of the moduli.',
      solution: ['$|3 + 4i| = \\sqrt{9 + 16} = 5$ and $|1 - i| = \\sqrt{1 + 1} = \\sqrt{2}$', '$|(3 + 4i)(1 - i)| = 5\\sqrt{2}$', 'Check: $(3 + 4i)(1 - i) = 7 + i$, and $|7 + i| = \\sqrt{50} = 5\\sqrt{2}$ $\\checkmark$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The complex number $z$ satisfies $z + 2z^* = 9 - 4i$. Find $z$ in the form $x + iy$.',
      answer: {type: 'expr', value: '3+4i', vars: ['i']},
      hint: 'Write $z = x + iy$ and $z^* = x - iy$. Then equate the real parts and the imaginary parts.',
      solution: ['$(x + iy) + 2(x - iy) = 3x - iy$', 'Real parts: $3x = 9$, so $x = 3$. Imaginary parts: $-y = -4$, so $y = 4$.', '$z = 3 + 4i$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Find the square roots of $-15 + 8i$ in exact Cartesian form. Type the root with positive real part.',
      answer: {type: 'expr', value: '1+4i', vars: ['i']},
      hint: 'Let $(x + iy)^2 = -15 + 8i$ and compare parts. The moduli give a third equation: $x^2 + y^2 = |-15 + 8i|$.',
      solution: ['$x^2 - y^2 = -15$ and $2xy = 8$, so $xy = 4$.', '$x^2 + y^2 = \\sqrt{225 + 64} = \\sqrt{289} = 17$', 'Adding: $2x^2 = 2$, so $x = \\pm 1$, and then $y = \\frac{4}{x} = \\pm 4$.', 'The roots are $1 + 4i$ and $-1 - 4i$; the one with positive real part is $1 + 4i$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Given that $2 + i$ is a root of the equation $2x^3 - 5x^2 - 2x + 15 = 0$, find the real root.',
      answer: {type: 'number', value: -1.5, exact: '-3/2'},
      hint: 'The coefficients are real, so the conjugate is a root too. Find the quadratic factor these two roots give, then the linear factor.',
      solution: ['$2 - i$ is also a root, so $(x - 2 - i)(x - 2 + i) = (x - 2)^2 + 1 = x^2 - 4x + 5$ is a factor.', 'Compare coefficients: $2x^3 - 5x^2 - 2x + 15 = (x^2 - 4x + 5)(2x + 3)$', 'Check: $-8x^2 + 3x^2 = -5x^2$ and $10x - 12x = -2x$ $\\checkmark$', 'So $2x + 3 = 0$: the real root is $x = -\\frac{3}{2}$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The complex number $z$ satisfies $|z - 3 - 4i| = 2$. Find the greatest possible value of $|z|$.',
      answer: {type: 'number', value: 7},
      hint: 'The locus is a circle. The farthest point from the origin lies on the line from the origin through the centre.',
      solution: ['The locus is a circle with centre $3 + 4i$ and radius $2$.', 'The centre is $|3 + 4i| = 5$ from the origin.', 'The farthest point is beyond the centre on the same line: $5 + 2 = 7$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The locus of $z$ satisfying $|z - 2| = |z - 4i|$ is a straight line. Writing $z = x + iy$, find its equation in the form $y = mx + c$.',
      answer: {type: 'expr', value: 'x/2+3/2', vars: ['x']},
      hint: 'The line is the perpendicular bisector of the points $(2, 0)$ and $(0, 4)$. Find their midpoint and the gradient between them.',
      solution: ['It is the perpendicular bisector of $(2, 0)$ and $(0, 4)$.', 'Midpoint: $(1, 2)$. Gradient of the join: $\\frac{4 - 0}{0 - 2} = -2$, so the bisector has gradient $\\frac{1}{2}$.', '$y - 2 = \\frac{1}{2}(x - 1)$, so $y = \\frac{1}{2}x + \\frac{3}{2}$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The shaded region, including its boundary, is shown on the Argand diagram. The circle has centre $-1 + 2i$ and radius $2$. Which inequality describes the region?',
      figure: argand([-3.8, 1.8, -0.8, 4.8], [{circle: [[-1, 2], 2], color: 'blue', fill: true}, {point: [-1, 2], color: 'blue'}]),
      answer: {type: 'mcq', choices: ['$|z + 1 - 2i| \\le 2$', '$|z - 1 + 2i| \\le 2$', '$|z + 1 - 2i| \\ge 2$', '$|z + 1 - 2i| \\le 4$'], correct: 0,
        why: {1: 'That circle has centre $1 - 2i$. The centre is the number subtracted from $z$: $|z - (-1 + 2i)| = |z + 1 - 2i|$.',
          2: '$\\ge 2$ means at least $2$ from the centre: the outside of the circle, not the inside.',
          3: 'The $4$ is $r^2$ from the Cartesian equation $(x + 1)^2 + (y - 2)^2 = 4$. A modulus is a distance, so it is compared with the radius, $2$.'}},
      hint: '$|z - a|$ is the distance from $z$ to $a$. Which point is the centre, and are the points closer or farther than the radius?',
      solution: ['Points in the region are at most $2$ from the centre $-1 + 2i$.', 'So $|z - (-1 + 2i)| \\le 2$, which is $|z + 1 - 2i| \\le 2$. The boundary is included, so $\\le$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'The point $z$ lies on the half-line $\\arg(z - 4) = \\frac{3\\pi}{4}$. Find the exact least value of $|z|$.',
      answer: {type: 'expr', value: '2sqrt(2)', vars: []},
      hint: 'Sketch the half-line from $4$ at an angle of $\\frac{3\\pi}{4}$. Where is it closest to the origin?',
      solution: ['The half-line starts at $(4, 0)$ and goes up and to the left at $45^\\circ$ to the real axis: points $(4 - t, t)$ with $t > 0$.', 'The perpendicular from the origin meets it at $(2, 2)$, which is on the half-line.', 'Least $|z| = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Products, squares and combinations in Cartesian form
      id: 'g-arith', level: 1,
      make(r) {
        const a = r.nonzero(-5, 5), b = r.nonzero(-5, 5), c = r.nonzero(-5, 5), d = r.nonzero(-5, 5);
        const [u, v] = r.pick([['z', 'w'], ['u', 'v'], ['p', 'q']]);
        const mode = r.pick(['mul', 'mul', 'sq', 'lin']);
        if (mode === 'lin') {
          const p = r.pick([2, 3, 4]), q = r.pick([-1, -2, -3, 2, 3]);
          const qc = q === 1 ? '' : q === -1 ? '-' : `${q}`;
          return {
            level: 1, calc: false,
            prompt: `Given that $${u} = ${cx(a, b)}$ and $${v} = ${cx(c, d)}$, express $${p}${u} ${q < 0 ? '-' : '+'} ${ab(q) === 1 ? '' : ab(q)}${v}$ in the form $x + iy$.`,
            answer: {type: 'expr', value: cxp(p * a + q * c, p * b + q * d), vars: ['i']},
            hint: 'Multiply each number by its coefficient, then add the real parts and the imaginary parts separately.',
            solution: [`$${p}${u} = ${cx(p * a, p * b)}$ and $${qc}${v} = ${cx(q * c, q * d)}$`,
              `Real parts: $${tex.num(p * a)} + ${par(q * c)} = ${tex.num(p * a + q * c)}$. Imaginary parts: $${tex.num(p * b)} + ${par(q * d)} = ${tex.num(p * b + q * d)}$.`,
              `$${cx(p * a + q * c, p * b + q * d)}$`]
          };
        }
        if (mode === 'sq') {
          return {
            level: 1, calc: false,
            prompt: `Express $${bcx(a, b)}^2$ in the form $x + iy$.`,
            answer: {type: 'expr', value: cxp(a * a - b * b, 2 * a * b), vars: ['i']},
            hint: 'Write it as two equal brackets multiplied together, expand, then replace $i^2$ with $-1$.',
            solution: [`$${bcx(a, b)}${bcx(a, b)} = ${terms([[a * a, ''], [2 * a * b, 'i'], [b * b, 'i^2']])}$`,
              `$= ${terms([[a * a, ''], [2 * a * b, 'i'], [-b * b, '']])}$, because $i^2 = -1$`, `$= ${cx(a * a - b * b, 2 * a * b)}$`]
          };
        }
        const [l1, l2, l3] = expand(a, b, c, d), direct = r.chance(0.5);
        return {
          level: 1, calc: false,
          prompt: direct ? `Express $${bcx(a, b)}${bcx(c, d)}$ in the form $x + iy$.`
            : `Given that $${u} = ${cx(a, b)}$ and $${v} = ${cx(c, d)}$, express $${u}${v}$ in the form $x + iy$.`,
          answer: {type: 'expr', value: cxp(a * c - b * d, a * d + b * c), vars: ['i']},
          hint: 'Expand the brackets (four products), then replace $i^2$ with $-1$.',
          solution: [`$${bcx(a, b)}${bcx(c, d)} = ${l1}$`, `$= ${l2}$, because $i^2 = -1$`, `$= ${l3}$`]
        };
      }
    },
    {
      // Modulus, z z*, and |zw| = |z||w|
      id: 'g-modulus', level: 1,
      make(r) {
        const mode = r.pick(['mod', 'mod', 'zz', 'prod']);
        const tri = list => { const [p, q, h] = r.pick(list); const [x, y] = r.chance(0.5) ? [p, q] : [q, p]; return [x * r.sign(), y * r.sign(), h]; };
        if (mode === 'zz') {
          const a = r.nonzero(-9, 9), b = r.nonzero(-9, 9), s = a * a + b * b;
          return {
            level: 1, calc: false,
            prompt: `Given that $z = ${cx(a, b)}$, find the value of $zz^*$.`,
            answer: {type: 'number', value: s},
            hint: 'Write down the conjugate by changing the sign of the imaginary part, then multiply. The $i$ terms cancel.',
            solution: [`$z^* = ${cx(a, -b)}$`, `$zz^* = ${bcx(a, b)}${bcx(a, -b)} = ${terms([[a * a, ''], [-b * b, 'i^2']])}$`, `$= ${a * a} + ${b * b} = ${s}$`]
          };
        }
        if (mode === 'prod') {
          const small = TRIPLES.slice(0, 4);
          const [a, b, h] = tri(small), [c, d, k] = tri(small);
          return {
            level: 1, calc: false,
            prompt: `Given that $z = ${cx(a, b)}$ and $w = ${cx(c, d)}$, find $|zw|$.`,
            answer: {type: 'number', value: h * k},
            hint: 'You do not need to multiply out: the modulus of a product is the product of the moduli.',
            solution: [`$|z| = \\sqrt{${a * a} + ${b * b}} = ${h}$ and $|w| = \\sqrt{${c * c} + ${d * d}} = ${k}$`, `$|zw| = |z|\\,|w| = ${h} \\times ${k} = ${h * k}$`]
          };
        }
        const [a, b, h] = tri(TRIPLES);
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Find the modulus of $${cx(a, b)}$.` : `Given that $z = ${cx(a, b)}$, find $|z|$.`,
          answer: {type: 'number', value: h},
          hint: `The modulus is the distance from the origin to the point $(${tex.num(a)}, ${tex.num(b)})$: use Pythagoras.`,
          solution: [`$|z| = \\sqrt{${par(a)}^2 + ${par(b)}^2} = \\sqrt{${a * a} + ${b * b}}$`, `$= \\sqrt{${h * h}} = ${h}$`]
        };
      }
    },
    {
      // Division by a complex number (multiply by the conjugate)
      id: 'g-divide', level: 2,
      make(r) {
        let c, d, e, f, n1, n2;
        do {
          c = r.nonzero(-4, 4); d = r.nonzero(-4, 4); e = r.nonzero(-5, 5); f = r.nonzero(-5, 5);
          n1 = e * c - f * d; n2 = e * d + f * c;
        } while (c * c + d * d > 20 || n1 === 0 || n2 === 0);
        const D = c * c + d * d, asEq = r.chance(0.4);
        const top = `${terms([[n1 * c, ''], [-n1 * d, 'i'], [n2 * c, 'i'], [-n2 * d, 'i^2']])} = ${terms([[n1 * c, ''], [n2 * c - n1 * d, 'i'], [n2 * d, '']])} = ${cx(e * D, f * D)}`;
        return {
          level: 2, calc: false,
          prompt: asEq ? `Find the complex number $z$ such that $${bcx(c, d)}z = ${cx(n1, n2)}$. Give your answer in the form $x + iy$.`
            : `Express $\\dfrac{${cx(n1, n2)}}{${cx(c, d)}}$ in the form $x + iy$, showing your working.`,
          answer: {type: 'expr', value: cxp(e, f), vars: ['i']},
          hint: asEq ? 'Write $z$ as the right-hand side divided by the bracket, then multiply the top and bottom by the conjugate of the bottom so that the bottom becomes real.'
            : 'Multiply the top and bottom by the conjugate of the bottom, so that the bottom becomes real.',
          solution: [`$${asEq ? 'z = ' : ''}\\dfrac{${cx(n1, n2)}}{${cx(c, d)}} \\times \\dfrac{${cx(c, -d)}}{${cx(c, -d)}}$`,
            `Top: $${bcx(n1, n2)}${bcx(c, -d)} = ${top}$`, `Bottom: $${bcx(c, d)}${bcx(c, -d)} = ${c * c} + ${d * d} = ${D}$`,
            `$${asEq ? 'z = ' : ''}\\dfrac{${cx(e * D, f * D)}}{${D}} = ${cx(e, f)}$`]
        };
      }
    },
    {
      // Exact principal argument, with the quadrant check
      id: 'g-argument', level: 2,
      make(r) {
        const base = r.pick([2, 3, 4]), k = r.int(1, base === 3 ? 4 : 3), sx = r.sign(), sy = r.sign();
        // base angle π/6: (k√3, k); π/4: (k, k); π/3: (k, k√3)
        const X = base === 2 ? srd(k, 3) : srd(k, 1), Y = base === 4 ? srd(k, 3) : srd(k, 1);
        const Yi = base === 4 ? `${k === 1 ? '' : k}i\\sqrt{3}` : `${k === 1 ? '' : k}i`;
        const z = `${sx < 0 ? '-' : ''}${X} ${sy < 0 ? '-' : '+'} ${Yi}`;
        const q = sx > 0 ? (sy > 0 ? 1 : 4) : (sy > 0 ? 2 : 3);
        const arg = q === 1 ? base : q === 2 ? 12 - base : q === 3 ? -(12 - base) : -base;
        const last = q === 1 ? `$\\arg z = ${angTex(base)}$`
          : q === 2 ? `Above the negative real axis: $\\arg z = \\pi - ${angTex(base)} = ${angTex(arg)}$`
            : q === 3 ? `Below the negative real axis, so the argument is negative: $\\arg z = -\\left(\\pi - ${angTex(base)}\\right) = ${angTex(arg)}$`
              : `Below the positive real axis: $\\arg z = ${angTex(arg)}$`;
        const style = r.int(0, 2);
        return {
          level: 2, calc: false,
          prompt: [`Find the principal argument of $${z}$, giving your answer exactly in terms of $\\pi$.`,
            `Given that $z = ${z}$, find the exact value of $\\arg z$, where $-\\pi < \\arg z \\le \\pi$.`,
            `The complex number $${z}$ is written in the form $r(\\cos\\theta + i\\sin\\theta)$, where $-\\pi < \\theta \\le \\pi$. Find the exact value of $\\theta$.`][style],
          answer: {type: 'expr', value: angPlain(arg), vars: []},
          hint: 'Sketch the point first to see which quadrant it is in. Find the angle it makes with the real axis from the sizes of the parts, then adjust for the quadrant.',
          solution: [`The real part is ${sx < 0 ? 'negative' : 'positive'} and the imaginary part is ${sy < 0 ? 'negative' : 'positive'}, so the point is in the ${QUAD[q - 1]} quadrant.`,
            `Angle with the real axis: $\\alpha = \\tan^{-1}\\dfrac{${Y}}{${X}} = ${angTex(base)}$`, last]
        };
      }
    },
    {
      // Multiply or divide in polar/exponential form, answer in exact Cartesian form
      id: 'g-polar', level: 2,
      make(r) {
        const phi = r.pick([2, 3, 4, 6, 8, 9, 10, -2, -3, -4, -6, -8, -9, -10]), R = r.pick([2, 4, 6, 8]);
        const div = r.chance(0.4), style = r.pick(['exp', 'trig']);
        let t1, t2, tries = 0;
        do {
          t1 = r.nonzero(-9, 9);
          t2 = div ? t1 - phi : phi - t1;
          tries++;
        } while ((t2 === 0 || t2 < -11 || t2 > 12 || t2 === t1) && tries < 50);
        if (t2 === 0 || t2 < -11 || t2 > 12 || t2 === t1) { t1 = phi > 0 ? -2 : 2; t2 = div ? t1 - phi : phi - t1; }
        const PAIRS = {2: [[1, 2], [2, 1]], 4: [[2, 2], [1, 4], [4, 1]], 6: [[2, 3], [3, 2]], 8: [[2, 4], [4, 2]]};
        let r1, r2;
        if (div) { r2 = r.pick([1, 2, 3]); r1 = R * r2; } else [r1, r2] = r.pick(PAIRS[R]);
        const [co, si] = trig(phi);
        const ansTex = cxsTex(R * co[0], co[1], R * si[0], si[1]);
        const op = div ? '\\dfrac{z}{w}' : 'zw';
        return {
          level: 2, calc: false,
          prompt: `Given that $z = ${polarTex(r1, t1, style)}$ and $w = ${polarTex(r2, t2, style)}$, find $${op}$ in the form $x + iy$, giving exact values.`,
          answer: {type: 'expr', value: cxsPlain(R * co[0], co[1], R * si[0], si[1]), vars: ['i']},
          hint: div ? 'Divide the moduli and subtract the arguments. Then use the exact values of cos and sin.'
            : 'Multiply the moduli and add the arguments. Then use the exact values of cos and sin.',
          solution: [div ? `Modulus: $\\dfrac{${r1}}{${r2}} = ${R}$. Argument: $${angTex(t1)} - ${angPar(t2)} = ${angTex(phi)}$`
            : `Modulus: $${r1} \\times ${r2} = ${R}$. Argument: $${angTex(t1)} + ${angPar(t2)} = ${angTex(phi)}$`,
          `$${op} = ${R}\\left(\\cos ${angPar(phi)} + i\\sin ${angPar(phi)}\\right)$`,
          `$\\cos ${angPar(phi)} = ${trigTex(co)}$ and $\\sin ${angPar(phi)} = ${trigTex(si)}$, so $${op} = ${ansTex}$`]
        };
      }
    },
    {
      // Square roots of a complex number in exact Cartesian form
      id: 'g-sqrt', level: 3,
      make(r) {
        const a = r.int(1, 5);
        let b = r.nonzero(-5, 5);
        if (a === ab(b)) b = b > 0 ? b + 1 : b - 1;
        const A = a * a - b * b, B = 2 * a * b, M = a * a + b * b;
        const mode = r.pick(['pos', 'pos', 'neg', 'solve']);
        const ans = mode === 'pos' ? [a, b] : mode === 'neg' ? [-a, -b] : (b > 0 ? [a, b] : [-a, -b]);
        const w = cx(A, B);
        return {
          level: 3, calc: false,
          prompt: mode === 'solve' ? `Solve the equation $z^2 = ${w}$. Give the root with positive imaginary part, in the form $x + iy$.`
            : `Find the square roots of $${w}$ in exact Cartesian form. Type the root with ${mode === 'pos' ? 'positive' : 'negative'} real part.`,
          answer: {type: 'expr', value: cxp(...ans), vars: ['i']},
          hint: 'Let $(x + iy)^2$ equal the number and compare real and imaginary parts. The moduli give a third equation: $x^2 + y^2 = |w|$.',
          solution: [`Let $(x + iy)^2 = ${w}$. Then $x^2 - y^2 = ${tex.num(A)}$ and $2xy = ${tex.num(B)}$.`,
            `Moduli: $x^2 + y^2 = \\sqrt{${par(A)}^2 + ${par(B)}^2} = \\sqrt{${A * A + B * B}} = ${M}$`,
            `Adding: $2x^2 = ${2 * a * a}$, so $x^2 = ${a * a}$ and $x = \\pm ${a}$. Then $y = \\dfrac{${tex.num(a * b)}}{x}$.`,
            `The roots are $${cx(a, b)}$ and $${cx(-a, -b)}$. The one asked for is $${cx(...ans)}$.`]
        };
      }
    },
    {
      // A real cubic with a given complex root: the real root or the quadratic factor
      id: 'g-conj-root', level: 3,
      make(r) {
        const p = r.int(-3, 3), q = r.int(1, 4), B = -2 * p, C = p * p + q * q;
        const frac = r.chance(0.3), k = frac ? 2 : 1, m = frac ? r.pick([-5, -3, -1, 1, 3, 5]) : r.nonzero(-4, 4);
        const cubic = tex.poly([k, k * B - m, k * C - m * B, -m * C]);
        const quad = tex.poly([1, B, C]), root = cx(p, q), askFactor = r.chance(0.35);
        const sq = p === 0 ? 'x^2' : `(x ${p < 0 ? '+' : '-'} ${ab(p)})^2`;
        const steps = [`The coefficients are real, so the conjugate $${cx(p, -q)}$ is also a root.`,
          `$(x - (${root}))(x - (${cx(p, -q)})) = ${sq} + ${q * q} = ${quad}$`];
        if (askFactor) {
          return {
            level: 3, calc: false,
            prompt: `The equation $${cubic} = 0$ has a root $${root}$. Find the quadratic factor of $${cubic}$ of the form $x^2 + bx + c$, where $b$ and $c$ are real.`,
            answer: {type: 'expr', value: `x^2${B < 0 ? '-' : '+'}${ab(B)}x+${C}`.replace(/[+-]0x/, ''), vars: ['x']},
            hint: 'The coefficients are real, so the conjugate is a root too. Multiply the two factors $(x - \\text{root})$ together.',
            solution: [...steps, `Check: $${cubic} = (${quad})(${tex.poly([k, -m])})$ $\\checkmark$`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: r.chance(0.5) ? `Given that $${root}$ is a root of the equation $${cubic} = 0$, find the real root.`
            : `The polynomial $p(x) = ${cubic}$ has real coefficients, and $p(${root}) = 0$. Find the real root of $p(x) = 0$.`,
          answer: frac ? {type: 'number', value: m / k, exact: `${m}/${k}`} : {type: 'number', value: m},
          hint: 'The coefficients are real, so the conjugate is a root too. Find the quadratic factor these two roots give, then the linear factor.',
          solution: [...steps, `Compare coefficients: $${cubic} = (${quad})(${tex.poly([k, -m])})$`, `So the real root is $x = ${frac ? tex.frac(m, k) : tex.num(m)}$.`]
        };
      }
    },
    {
      // Loci: greatest/least modulus on a circle, or where a half-line meets the imaginary axis
      id: 'g-locus', level: 3,
      make(r) {
        if (r.chance(0.6)) {
          const [p, q, M] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13]]);
          const [x, y] = r.chance(0.5) ? [p, q] : [q, p];
          const a = x * r.sign(), b = y * r.sign(), rad = r.int(1, Math.min(4, M - 1)), most = r.chance(0.5);
          const lhs = r.chance(0.5) ? `|${zMinus(a, b)}|` : `|z - (${cx(a, b)})|`;
          const region = r.chance(0.4);
          return {
            level: 3, calc: false,
            prompt: region ? `The point $z$ lies in the region $${lhs} \\le ${rad}$. Find the ${most ? 'greatest' : 'least'} possible value of $|z|$.`
              : `The complex number $z$ satisfies $${lhs} = ${rad}$. Find the ${most ? 'greatest' : 'least'} possible value of $|z|$.`,
            answer: {type: 'number', value: most ? M + rad : M - rad},
            hint: `The ${region ? 'boundary' : 'locus'} is a circle. The ${most ? 'farthest' : 'nearest'} point from the origin lies on the line from the origin through the centre.`,
            solution: [`${region ? 'The region is the inside of' : 'The locus is'} a circle with centre $${cx(a, b)}$ and radius $${rad}$.`,
              `The centre is $\\sqrt{${a * a} + ${b * b}} = ${M}$ from the origin.`,
              most ? `The farthest point is beyond the centre on the same line: $${M} + ${rad} = ${M + rad}$.` : `The nearest point is between the origin and the centre on that line: $${M} - ${rad} = ${M - rad}$.`]
          };
        }
        let a, b, kk;
        do { a = r.nonzero(-4, 4); b = r.int(-3, 3); kk = b + (r.chance(0.5) ? 1 : -1) * ab(a); } while (kk === 0);
        const up = kk > b;
        // From a, head towards the imaginary axis at 45°: up or down.
        const alpha = a < 0 ? (up ? 3 : -3) : (up ? 9 : -9);
        return {
          level: 3, calc: false,
          prompt: `The half-line $\\arg(${zMinus(a, b)}) = ${angTex(alpha)}$ meets the imaginary axis at the point representing $ki$. Find $k$.`,
          answer: {type: 'number', value: kk},
          hint: 'Sketch the half-line from its starting point. At this angle it moves the same distance up (or down) as it moves across.',
          solution: [`The half-line starts at $${cx(a, b)}$ (not included) and makes an angle of $${angTex(alpha)}$ with the positive real axis.`,
            `It moves $${ab(a)}$ ${a < 0 ? 'right' : 'left'} to reach the imaginary axis, and at $45^\\circ$ it moves $${ab(a)}$ ${up ? 'up' : 'down'} at the same time.`,
            `$k = ${tex.num(b)} ${up ? '+' : '-'} ${ab(a)} = ${tex.num(kk)}$`]
        };
      }
    },
    {
      // Perpendicular bisector locus |z − a| = |z − b| as y = mx + c
      id: 'g-bisector', level: 3,
      make(r) {
        let a1, a2, b1, b2;
        do { a1 = r.int(-4, 4); a2 = r.int(-4, 4); b1 = r.int(-4, 4); b2 = r.int(-4, 4); } while (a1 === b1 || a2 === b2);
        // gradient of the bisector −(b1 − a1)/(b2 − a2); through the midpoint
        let mn = -(b1 - a1), md = b2 - a2;
        if (md < 0) { mn = -mn; md = -md; }
        const g1 = gcd(ab(mn), md); mn /= g1; md /= g1;
        let kn = (a2 + b2) * md - mn * (a1 + b1), kd = 2 * md;
        const g2 = gcd(ab(kn), kd) || 1; kn /= g2; kd /= g2;
        const mPlain = `${mn === 1 ? '' : mn === -1 ? '-' : mn}x${md === 1 ? '' : `/${md}`}`;
        const kPlain = kn === 0 ? '' : `${kn < 0 ? '-' : '+'}${kd === 1 ? ab(kn) : `${ab(kn)}/${kd}`}`;
        const mTex = md === 1 ? (mn === 1 ? '' : mn === -1 ? '-' : `${mn}`) : tex.frac(mn, md);
        const kTex = kn === 0 ? '' : ` ${kn < 0 ? '-' : '+'} ${tex.frac(ab(kn), kd)}`;
        const gradAB = tex.frac(b2 - a2, b1 - a1), mC = mn === md ? '' : mn === -md ? '-' : tex.frac(mn, md);
        // v − (s/2), written without "- -": y + \frac{3}{2}
        const sub = (v, s) => (s === 0 ? v : `${v} ${s < 0 ? '+' : '-'} ${tex.frac(ab(s), 2)}`);
        const pointSlope = `${sub('y', a2 + b2)} = ${a1 + b1 === 0 ? `${mC}x` : `${mC}\\left(${sub('x', a1 + b1)}\\right)`}`;
        return {
          level: 3, calc: false,
          prompt: `The locus of $z$ satisfying $|${zMinus(a1, a2)}| = |${zMinus(b1, b2)}|$ is a straight line. Writing $z = x + iy$, find its equation in the form $y = mx + c$.`,
          answer: {type: 'expr', value: `${mPlain}${kPlain}`, vars: ['x']},
          hint: `The line is the perpendicular bisector of the points $(${a1}, ${a2})$ and $(${b1}, ${b2})$. Find their midpoint and the gradient between them.`,
          solution: [`It is the perpendicular bisector of $(${a1}, ${a2})$ and $(${b1}, ${b2})$.`,
            `Midpoint: $\\left(${tex.frac(a1 + b1, 2)}, ${tex.frac(a2 + b2, 2)}\\right)$. Gradient of the join: $${gradAB}$, so the bisector has gradient $${tex.frac(mn, md)}$.`,
            `$${pointSlope}$, so $y = ${mTex}x${kTex}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running examples: 3 + 2i and its conjugate; (3 + 4i)/(1 − 2i) = −1 + 2i; −2 + 2i (modulus 2√2, argument 3π/4);
  // z = 2 + i turned by i and by 1 + i; square roots of 5 + 12i; the circle |z − 2 − i| = 2.
  // Colours: z blue, conjugate / products pink and green, angles yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: ARG([-1.5, 4.5, -3.2, 3.2]),
        beats: [
          {say: 'No real number squares to minus one. So we invent one: i, whose square is minus one.',
            do: [{title: 'Complex numbers'}, {math: 'i^2 = -1', id: 'i2', note: 'a new number'}]},
          {say: 'Three plus two i has real part three and imaginary part two.',
            do: [{math: 'z = \\cblue{3} + \\cpink{2}i', id: 'z'}, {math: '\\text{Re}\\,z = 3, \\quad \\text{Im}\\,z = 2', id: 'reim'}]},
          {say: 'An Argand diagram shows it as a point: real part across, imaginary part up.',
            do: [{draw: [{seg: [[3, 0], [3, 2]], color: 'pink', dashed: true}, {seg: [[0, 2], [3, 2]], color: 'muted', dashed: true},
              {point: [3, 2], id: 'P', color: 'blue', label: '$z = 3 + 2i$', anchor: 'n'}]}]},
          {say: 'Its conjugate, three minus two i, is the reflection in the real axis.',
            do: [{draw: [{seg: [[3, 0], [3, -2]], color: 'muted', dashed: true}, {point: [3, -2], id: 'Q', color: 'pink', label: '$z^* = 3 - 2i$', anchor: 's'}]},
              {math: 'z^* = 3 - 2i', id: 'zs', note: 'reflect in the real axis'}]}
        ]
      },
      {
        chapter: 'Arithmetic',
        layout: 'board',
        beats: [
          {say: 'Add and subtract part by part: real with real, imaginary with imaginary.',
            do: [{title: 'Cartesian arithmetic'}, {math: '(3 + 2i) + (1 - 4i) = 4 - 2i', id: 'add'}]},
          {say: 'To multiply, expand as usual: two plus three i, times one minus i, is two minus two i plus three i minus three i squared.',
            do: [{math: '(2 + 3i)(1 - i) = 2 - 2i + 3i - 3i^2', id: 'm1'}]},
          {say: 'Since i squared is minus one, minus three i squared is plus three. The product is five plus i.',
            do: [{math: '= 2 + i + 3 = 5 + i', id: 'm2', note: 'because $i^2 = -1$'}, {box: 'm2'}]},
          {say: 'To divide, multiply top and bottom by the conjugate of the bottom. A number times its conjugate is always real.',
            do: [{clear: 'board'}, {math: '\\frac{3 + 4i}{1 - 2i} = \\frac{(3 + 4i)(1 + 2i)}{(1 - 2i)(1 + 2i)}', id: 'd1'}]},
          {say: 'The top is minus five plus ten i. The bottom is one plus four, which is five.',
            do: [{math: '= \\frac{3 + 6i + 4i + 8i^2}{1 + 4} = \\frac{-5 + 10i}{5}', id: 'd2'}]},
          {say: 'Divide each part by five: minus one plus two i.',
            do: [{math: '= -1 + 2i', id: 'd3'}, {box: 'd3'}]},
          {say: 'If a real polynomial has a root one plus two i, its conjugate is a root too. Together they make a real quadratic factor.',
            do: [{clear: 'board'}, {text: 'Real coefficients: non-real roots come in conjugate pairs.', tone: 'accent'},
              {math: '(x - 1 - 2i)(x - 1 + 2i) = (x - 1)^2 + 4', id: 'c1'}, {math: '= x^2 - 2x + 5', id: 'c2'}]}
        ]
      },
      {
        chapter: 'Modulus and argument',
        layout: 'split',
        figure: ARG([-3, 3, -2.6, 2.8]),
        beats: [
          {say: 'Polar form uses distance and angle. Take z equals minus two plus two i.',
            do: [{title: 'Modulus and argument'},
              {draw: [{vector: [[0, 0], [-2, 2]], id: 'v', color: 'blue'}, {point: [-2, 2], color: 'blue', label: '$z = -2 + 2i$', anchor: 'n'}]}]},
          {say: 'Its modulus is its distance from the origin. By Pythagoras, root of four plus four: two root two.',
            do: [{draw: [{seg: [[-2, 0], [-2, 2]], color: 'muted', dashed: true, label: '$2$', anchor: 'w'}, {label: [-1, 1], text: '$2\\sqrt{2}$', anchor: 'ne', color: 'blue'}]},
              {math: '|z| = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}', id: 'mod'}]},
          {say: 'Its argument is the angle from the positive real axis, between minus pi and pi.',
            do: [{draw: {arc: [[0, 0], 0.55, 0, 135], id: 'th', color: 'yellow', label: '$\\theta$'}}, {math: '-\\pi < \\arg z \\le \\pi', id: 'rng'}]},
          {say: 'The trap: inverse tan of two over minus two gives minus pi over four. That points into the wrong quadrant.',
            do: [{math: '\\tan^{-1}\\left(\\frac{2}{-2}\\right) = -\\frac{\\pi}{4}', id: 'w', note: 'wrong quadrant'},
              {draw: {vector: [[0, 0], [1.8, -1.8]], id: 'wr', color: 'orange', dashed: true}}, {strike: 'w'}, {fade: 'th'}]},
          {say: 'So sketch first. z is pi over four short of the negative real axis: its argument is three pi over four.',
            do: [{fade: 'wr'}, {draw: {arc: [[0, 0], 1.3, 135, 180], color: 'green', label: '$\\frac{\\pi}{4}$', anchor: 'nw'}},
              {math: '\\arg z = \\pi - \\frac{\\pi}{4} = \\frac{3\\pi}{4}', id: 'arg'}, {box: 'arg'}]},
          {say: 'In polar form, z is r times cos theta plus i sine theta, or r e to the i theta.',
            do: [{fade: 'w'}, {math: 'z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}', id: 'pol'}, {math: 'z = 2\\sqrt{2}\\,e^{3\\pi i/4}', id: 'ex'}]}
        ]
      },
      {
        chapter: 'Scale and rotate',
        layout: 'split',
        figure: ARG([-2, 3, -0.8, 3.6]),
        beats: [
          {say: 'In polar form, multiplying is simple: multiply the moduli and add the arguments.',
            do: [{title: 'Multiplying: stretch and turn'}, {math: '|zw| = |z|\\,|w|', id: 'r1'}, {math: '\\arg(zw) = \\arg z + \\arg w', id: 'r2'}]},
          {say: 'Take z equals two plus i. Multiplying by i gives two i plus i squared: minus one plus two i.',
            do: [{draw: {vector: [[0, 0], [2, 1]], id: 'z', color: 'blue', label: '$z$', labelAt: 0.9, anchor: 'se'}}, {math: 'i(2 + i) = 2i + i^2 = -1 + 2i', id: 'iz1'},
              {draw: {vector: [[0, 0], [-1, 2]], id: 'iz', color: 'pink', label: '$iz$', labelAt: 0.9, anchor: 'w'}}]},
          {say: 'i has modulus one and argument pi over two: it keeps the length and turns z a quarter turn.',
            do: [{draw: {arc: [[0, 0], 0.7, 26.57, 116.57], id: 'rot', color: 'yellow', label: '$\\frac{\\pi}{2}$'}},
              {math: '|i| = 1, \\quad \\arg i = \\frac{\\pi}{2}', id: 'ii', note: 'a quarter turn'}]},
          {say: 'Multiplying by one plus i instead stretches by root two and turns by pi over four: one plus three i.',
            do: [{fade: 'iz'}, {fade: 'rot'},
              {draw: [{vector: [[0, 0], [1, 3]], id: 'wz', color: 'green', label: '$(1 + i)z$'}, {arc: [[0, 0], 1.1, 26.57, 71.57], color: 'yellow', label: '$\\frac{\\pi}{4}$'}]},
              {math: '(1 + i)(2 + i) = 1 + 3i', id: 'wz1'}]},
          {say: 'Check: root five times root two is root ten, the length of one plus three i.',
            do: [{math: '|1 + 3i| = \\sqrt{10} = \\sqrt{5} \\times \\sqrt{2}', id: 'chk', note: '$\\checkmark$'}]},
          {say: 'Division undoes this: divide the moduli and subtract the arguments.',
            do: [{replace: 'r1', math: '|z \\div w| = |z| \\div |w|'}, {replace: 'r2', math: '\\arg(z \\div w) = \\arg z - \\arg w'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: ARG([-4.2, 1.2, -4, 1.2]),
        beats: [
          {say: 'Your turn. Here is z equals minus three minus three i, in the third quadrant.',
            do: [{title: 'Your turn'}, {draw: [{vector: [[0, 0], [-3, -3]], color: 'blue'}, {point: [-3, -3], color: 'blue', label: '$z = -3 - 3i$', anchor: 's'}]},
              ]},
          {say: 'Find its modulus and its principal argument.',
            do: [{try: 'Find $|z|$ and $\\arg z$ for $z = -3 - 3i$.', seconds: 8}]},
          {say: 'Modulus: root eighteen, three root two. It is pi over four below the negative real axis, so the argument is minus three pi over four.',
            do: [{answer: '$|z| = \\sqrt{18} = 3\\sqrt{2}$, $\\arg z = -\\frac{3\\pi}{4}$'},
              {draw: [{arc: [[0, 0], 0.6, -135, 0], color: 'yellow', label: '$-\\frac{3\\pi}{4}$', anchor: 'se'}, {arc: [[0, 0], 1.4, 180, 225], color: 'green', label: '$\\frac{\\pi}{4}$', anchor: 'nw'}]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Find the square roots of five plus twelve i, in exact Cartesian form.',
            do: [{title: 'Exam-style: square roots'}, {text: 'Find the square roots of $5 + 12i$ in exact Cartesian form.'}]},
          {say: 'Let x plus i y be a root. Squaring gives x squared minus y squared, plus two x y i.',
            do: [{math: '(x + iy)^2 = x^2 - y^2 + 2xyi = 5 + 12i', id: 's1'}]},
          {say: 'Compare parts: x squared minus y squared is five, and x y is six.',
            do: [{math: 'x^2 - y^2 = 5, \\quad xy = 6', id: 's2', note: 'compare real and imaginary parts'}]},
          {say: 'The moduli match too, so x squared plus y squared is thirteen.',
            do: [{math: 'x^2 + y^2 = |5 + 12i| = 13', id: 's3', note: 'moduli match'}]},
          {say: 'Adding, two x squared is eighteen: x is plus or minus three, and y is six over x.',
            do: [{math: '2x^2 = 18 \\quad\\Rightarrow\\quad x = \\pm 3, \\quad y = \\frac{6}{x} = \\pm 2', id: 's4'}]},
          {say: 'The roots are three plus two i, and minus three minus two i.',
            do: [{math: 'z = 3 + 2i \\quad\\text{or}\\quad z = -3 - 2i', id: 'ans', note: 'check: $9 - 4 + 12i$'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Loci',
        layout: 'split',
        figure: ARG([-4.4, 5, -2.4, 4.6]),
        beats: [
          {say: 'The modulus of z minus a is the distance from z to a.',
            do: [{title: 'Loci'}, {math: '|z - a| = \\text{distance from } z \\text{ to } a', id: 'l0'}]},
          {say: 'So the modulus of z minus two minus i equals two is a circle, centre two plus i, radius two.',
            do: [{draw: [{circle: [[2, 1], 2], id: 'C', color: 'blue'}, {point: [2, 1], id: 'c0', color: 'yellow', label: '$2 + i$', anchor: 'nw'}]},
              {math: '|z - 2 - i| = 2', id: 'ceq'}]},
          {say: 'Less than or equal to two fills in the inside of the circle as well.',
            do: [{draw: {circle: [[2, 1], 2], id: 'disc', color: 'blue', fill: true}}, {replace: 'ceq', math: '|z - 2 - i| \\le 2'}]},
          {say: 'Careful with signs: the modulus of z plus one minus i equals three has centre minus one plus i.',
            do: [{clear: 'figure'}, {fade: 'ceq'},
              {draw: [{circle: [[-1, 1], 3], id: 'C2', color: 'orange'}, {point: [-1, 1], id: 'c2', color: 'yellow', label: '$-1 + i$', anchor: 'n'}]},
              {math: '|z + 1 - i| = 3', id: 'slip', note: 'centre $-1 + i$, not $1 - i$'}]},
          {say: 'Back to the first disc. The greatest modulus is at the far end of the line from the origin through its centre: root five plus two.',
            do: [{clear: 'figure'}, {fade: 'slip'},
              {draw: [{circle: [[2, 1], 2], color: 'blue', fill: true}, {point: [2, 1], color: 'yellow', label: '$2 + i$', anchor: 'nw'}, {seg: [[0, 0], [3.789, 1.894]], color: 'pink', dashed: true}, {point: [3.789, 1.894], color: 'pink'}]},
              {math: '|z|_{\\max} = \\sqrt{5} + 2', id: 'max'}]},
          {say: 'Equal distances from two points give the perpendicular bisector of the line joining them.',
            do: [{clear: 'figure'},
              {draw: [{seg: [[1, 1], [3, 3]], color: 'muted', dashed: true}, {point: [1, 1], color: 'blue', label: '$1 + i$', anchor: 'se'},
                {point: [3, 3], color: 'blue', label: '$3 + 3i$', anchor: 'e'}, {line: [[2, 2], [3, 1]], id: 'bis', color: 'green'}]},
              {math: '|z - 1 - i| = |z - 3 - 3i|', id: 'bq', note: 'perpendicular bisector'}]},
          {say: 'An argument gives a half-line. Arg of z plus one equals pi over four starts at minus one, which is excluded.',
            do: [{clear: 'figure'},
              {draw: [{seg: [[-0.915, 0.085], [3.4, 4.4]], color: 'green'}, {circle: [[-1, 0], 0.12], color: 'green'},
                {arc: [[-1, 0], 0.7, 0, 45], color: 'yellow', label: '$\\frac{\\pi}{4}$', anchor: 'e'}]},
              {math: '\\arg(z + 1) = \\frac{\\pi}{4}', id: 'hl', note: 'half-line from $-1$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: ARG([-2, 3, -0.8, 3.6]),
        beats: [
          {say: 'To recap. In Cartesian form, replace i squared with minus one, and divide using the conjugate.',
            do: [{title: 'Recap'}, {text: 'Cartesian: $i^2 = -1$; divide using the conjugate.'},
              {draw: {vector: [[0, 0], [2, 1]], color: 'blue', label: '$z$', labelAt: 0.9, anchor: 'se'}}]},
          {say: 'Sketch before finding an argument. In polar form, multiply the moduli and add the arguments.',
            do: [{text: 'Sketch first. Polar: multiply moduli, add arguments.'},
              {draw: [{vector: [[0, 0], [-1, 2]], color: 'pink', label: '$iz$', labelAt: 0.9, anchor: 'w'}, {arc: [[0, 0], 0.7, 26.57, 116.57], color: 'yellow', label: '$\\frac{\\pi}{2}$'}]}]},
          {say: 'Read loci as distances and directions. Now try the practice questions.',
            do: [{text: 'Loci: $|z - a|$ is a distance, $\\arg(z - a)$ a direction.'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
