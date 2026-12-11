// Complex numbers and roots of unity for contests: arithmetic with i and its powers, division by the conjugate,
// the Argand plane (modulus, conjugate, |zw| = |z||w|), multiplication as rotate-and-scale and De Moivre’s
// theorem ((1 + i)ⁿ and friends), the n-th roots of unity as a regular polygon (sum zero, xⁿ − 1 = ∏(x − ζᵏ)),
// the cube root ω with 1 + ω + ω² = 0, the roots-of-unity filter for sums of binomial coefficients, and
// conjugate pairs of roots of real polynomials. Complex answers are typed as a + bi (an expression in i).
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Lowest-terms 'p/q' for an `exact` answer. */
const fr = (p, q) => { const g = gcd(p, q) || 1; let a = p / g, b = q / g; if (b < 0) { a = -a; b = -b; } return b === 1 ? `${a}` : `${a}/${b}`; };
/** The imaginary part as a term: 1 → 'i', −1 → '-i', 3 → '3i'. */
const imTerm = b => (b === 1 ? 'i' : b === -1 ? '-i' : `${b}i`);
/** a + bi as a plain string for an `expr` answer (variable i). */
const cs = ([a, b]) => (b === 0 ? `${a}` : a === 0 ? imTerm(b) : `${a}${b > 0 ? '+' : ''}${imTerm(b)}`);
/** a + bi in TeX. */
const ct = ([a, b]) => (b === 0 ? `${a}` : a === 0 ? imTerm(b) : `${a} ${b > 0 ? '+' : '-'} ${imTerm(Math.abs(b))}`);
/** a + bi in TeX, bracketed when it has two terms or a minus sign. */
const cb = z => (z[0] !== 0 && z[1] !== 0) || z[0] < 0 || z[1] < 0 ? `(${ct(z)})` : ct(z);
/** s times z in TeX, e.g. i(4 + 3i) or i · 3. */
const iTimes = (s, z) => (cb(z).startsWith('(') ? `${s}${cb(z)}` : `${s} \\cdot ${ct(z)}`);
const cmul = ([a, b], [c, d]) => [a * c - b * d, a * d + b * c];
const cpow = (z, n) => { let w = [1, 0]; for (let k = 0; k < n; k++) w = cmul(w, z); return w; };
/** An expr answer for a complex number. */
const cAns = z => ({type: 'expr', value: cs(z), vars: ['i']});
/** i^k for k = 0, 1, 2, 3. */
const IPOW = [[1, 0], [0, 1], [-1, 0], [0, -1]];
const ARGAND = (view, items, ticks = 1) => ({view, axes: true, grid: true, ticks, equal: true, axisLabels: ['\\mathrm{Re}', '\\mathrm{Im}'], items});
const binom = (n, k) => { let v = 1; for (let j = 1; j <= k; j++) v = v * (n - k + j) / j; return Math.round(v); };
/** Unit-circle figure pieces: muted axes and the circle. */
const UNIT = [{seg: [[-1.45, 0], [1.45, 0]], id: 'ax', color: 'muted'}, {seg: [[0, -1.35], [0, 1.35]], id: 'ay', color: 'muted'}, {circle: [[0, 0], 1], id: 'uc', color: 'green'}];
const at = deg => [+Math.cos(deg * Math.PI / 180).toFixed(4), +Math.sin(deg * Math.PI / 180).toFixed(4)];
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [6, 8, 10], [9, 12, 15], [12, 16, 20]];

export default {
  id: 'al-complex',
  title: 'Complex numbers & roots of unity',
  unit: 'algebra',
  tier: 'advanced',
  requires: ['al-polynomials'],
  contests: ['AIME', 'AMC 12', 'Euclid'],
  summary: 'Calculate with i, read complex numbers as points and arrows in the Argand plane, multiply by rotating and scaling (De Moivre), and use the roots of unity to factorise xⁿ − 1, evaluate products and filter binomial sums.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Complex numbers start with one new number, $i$, whose square is $-1$. That one rule makes every polynomial factorise completely, and it turns geometry into algebra: complex numbers are points in a plane, and multiplying them **rotates and scales**. Contest problems use this to compute huge powers like $(1 + i)^{20}$ in one line, to evaluate products over the vertices of a regular polygon, and even to count subsets.',
    sections: [
      {
        title: 'Arithmetic with $i$',
        body: [
          'A complex number is $z = a + bi$ with $a$, $b$ real: its **real part** is $a$ and its **imaginary part** is $b$. Add and multiply as in ordinary algebra, then replace $i^2$ by $-1$: $(2 + 3i)(4 - i) = 8 - 2i + 12i - 3i^2 = 11 + 10i$.',
          'The powers of $i$ repeat with period $4$: $i, -1, -i, 1, i, -1, \\dots$ So $i^n$ depends only on the remainder of $n$ on division by $4$: $i^{2026} = i^2 = -1$. Any four consecutive powers add up to $0$.',
          'The **conjugate** of $z = a + bi$ is $\\bar z = a - bi$, and $z\\bar z = a^2 + b^2$ is real. To divide, multiply top and bottom by the conjugate of the bottom: $\\dfrac{5 + 5i}{1 + 2i} = \\dfrac{(5 + 5i)(1 - 2i)}{1 + 4} = \\dfrac{15 - 5i}{5} = 3 - i$.'
        ],
        formula: 'i^2 = -1, \\qquad \\frac{1}{a + bi} = \\frac{a - bi}{a^2 + b^2}'
      },
      {
        title: 'The Argand plane: modulus and conjugate',
        body: [
          'Draw $a + bi$ as the point $(a, b)$ (or the arrow from $0$ to it). The **modulus** $|z| = \\sqrt{a^2 + b^2}$ is its distance from $0$, so $|3 + 4i| = 5$, and $|z - w|$ is the distance between the points $z$ and $w$.',
          'The conjugate $\\bar z$ is the reflection of $z$ in the real axis, and $z\\bar z = |z|^2$. Moduli multiply and divide: $|zw| = |z|\\,|w|$ and $|z^n| = |z|^n$, so $|(3 + 4i)^3 (1 - i)^4| = 5^3 \\cdot (\\sqrt2)^4 = 500$ without expanding anything.',
          'Adding complex numbers adds their arrows, like vectors. So if $0$, $z$ and $w$ are three corners of a parallelogram, the fourth is $z + w$.'
        ],
        formula: '|z| = \\sqrt{a^2 + b^2}, \\qquad z\\bar z = |z|^2, \\qquad |zw| = |z|\\,|w|'
      },
      {
        title: 'Multiplying rotates and scales: De Moivre',
        body: [
          'Write $z = r(\\cos\\theta + i\\sin\\theta)$, where $r = |z|$ and $\\theta$ is the angle from the positive real axis (the **argument**). The addition formulas for $\\cos$ and $\\sin$ show that to multiply two complex numbers you **multiply the moduli and add the angles**.',
          'So multiplying by $i$ (modulus $1$, angle $90^\\circ$) rotates a quarter turn anticlockwise about $0$: $i(3 + i) = -1 + 3i$. Rotating $z$ by $90^\\circ$ about the point $w$ gives $w + i(z - w)$.',
          'Repeating gives **De Moivre’s theorem**: $\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta)$. With $1 + i = \\sqrt2(\\cos 45^\\circ + i\\sin 45^\\circ)$, $(1 + i)^{20}$ has modulus $2^{10}$ and angle $900^\\circ = 180^\\circ + 2 \\times 360^\\circ$, so it is $-1024$. The shortcut $(1 + i)^2 = 2i$ gives the same: $(2i)^{10} = 1024\\,i^{10} = -1024$.'
        ],
        formula: '\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta)',
        tip: 'Learn the small powers: $(1 + i)^2 = 2i$, $(1 - i)^2 = -2i$, $(1 + i\\sqrt3)^3 = -8$, $(\\sqrt3 + i)^3 = 8i$.'
      },
      {
        title: 'Roots of unity',
        body: [
          'The solutions of $z^n = 1$ have modulus $1$ and angles $\\dfrac{360^\\circ k}{n}$ for $k = 0, 1, \\dots, n - 1$: they are the vertices of a **regular $n$-gon** on the unit circle. Writing $\\zeta = \\cos\\frac{360^\\circ}{n} + i\\sin\\frac{360^\\circ}{n}$, they are $1, \\zeta, \\zeta^2, \\dots, \\zeta^{n-1}$.',
          'They are exactly the roots of $z^n - 1$, so $z^n - 1 = (z - 1)(z - \\zeta)\\cdots(z - \\zeta^{n-1})$. Comparing the $z^{n-1}$ coefficients (Vieta), the roots **add up to $0$**. Dividing by $z - 1$: $(z - \\zeta)(z - \\zeta^2)\\cdots(z - \\zeta^{n-1}) = 1 + z + \\dots + z^{n-1}$, so for instance $\\prod_{k=1}^{6}(2 - \\zeta^k) = 2^7 - 1 = 127$ when $n = 7$.',
          'The cube roots of unity are $1, \\omega, \\omega^2$ with $\\omega = -\\tfrac12 + \\tfrac{\\sqrt3}{2}i$. Remember $\\omega^3 = 1$, $1 + \\omega + \\omega^2 = 0$ and $\\bar\\omega = \\omega^2$. So $(2 - \\omega)(2 - \\omega^2) = 4 - 2(\\omega + \\omega^2) + \\omega^3 = 4 + 2 + 1 = 7$.'
        ],
        formula: 'z^n - 1 = \\prod_{k=0}^{n-1}(z - \\zeta^k), \\qquad 1 + \\omega + \\omega^2 = 0'
      },
      {
        title: 'Filtering coefficients and conjugate pairs',
        body: [
          'To add every third coefficient of a polynomial $P(x)$, average $P(1)$, $P(\\omega)$ and $P(\\omega^2)$: a power $x^k$ contributes $3$ when $3 \\mid k$ and $1 + \\omega + \\omega^2 = 0$ otherwise. So $\\binom n0 + \\binom n3 + \\binom n6 + \\dots = \\dfrac{2^n + (1 + \\omega)^n + (1 + \\omega^2)^n}{3}$, and since $1 + \\omega = -\\omega^2$ these powers are easy. With $i$ instead of $\\omega$ the same trick picks out every fourth coefficient. This is the **roots-of-unity filter**.',
          'If a polynomial has **real** coefficients, conjugating $P(z) = 0$ gives $P(\\bar z) = 0$: non-real roots come in **conjugate pairs**. A real cubic with roots $3$ and $2 + i$ also has the root $2 - i$, so it is $(x - 3)\\big((x - 2)^2 + 1\\big) = x^3 - 7x^2 + 17x - 15$.'
        ],
        tip: 'Contest answers are usually real even when the working is complex: expect $i$ to cancel by the end.'
      }
    ],
    keyFacts: [
      {label: 'Powers of $i$ repeat every $4$', tex: 'i, \\ -1, \\ -i, \\ 1, \\ i, \\dots'},
      {label: 'Divide with the conjugate', tex: 'z\\bar z = |z|^2 = a^2 + b^2'},
      {label: 'Moduli multiply', tex: '|zw| = |z|\\,|w|, \\quad |z^n| = |z|^n'},
      {label: 'Multiplying: moduli multiply, angles add', tex: 'iz = z \\text{ rotated } 90^\\circ'},
      {label: 'De Moivre', tex: '(\\cos\\theta + i\\sin\\theta)^n = \\cos n\\theta + i\\sin n\\theta'},
      {label: 'Useful small powers', tex: '(1 + i)^2 = 2i, \\quad (1 + i\\sqrt3)^3 = -8'},
      {label: 'Roots of unity add to $0$ and factorise $z^n - 1$', tex: 'z^n - 1 = \\textstyle\\prod_{k=0}^{n-1} (z - \\zeta^k)'},
      {label: 'Cube roots of unity', tex: '\\omega^3 = 1, \\quad 1 + \\omega + \\omega^2 = 0'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Multiplying and dividing',
      level: 1,
      question: 'Write $(2 + 3i)(4 - i)$ and $\\dfrac{5 + 5i}{1 + 2i}$ in the form $a + bi$.',
      steps: [
        {text: 'Expand the product like any pair of brackets, then use $i^2 = -1$ to remove the square.', tex: '(2 + 3i)(4 - i) = 8 - 2i + 12i - 3i^2 = 8 + 10i + 3 = 11 + 10i'},
        {text: 'For the quotient, multiply top and bottom by the conjugate $1 - 2i$, because $(1 + 2i)(1 - 2i) = 1 + 4$ is real.', tex: '\\frac{(5 + 5i)(1 - 2i)}{(1 + 2i)(1 - 2i)} = \\frac{5 - 10i + 5i + 10}{5}'},
        {text: 'Now the denominator is an ordinary number, so divide each part by it.', tex: '\\frac{15 - 5i}{5} = 3 - i'}
      ],
      answer: '$11 + 10i$ and $3 - i$'
    },
    {
      title: 'A long sum of powers of $i$',
      level: 1,
      question: 'Find $i + i^2 + i^3 + \\dots + i^{2026}$.',
      steps: [
        {text: 'The powers of $i$ cycle $i, -1, -i, 1$, and one full cycle adds to $0$. So group the terms in blocks of four.', tex: 'i + i^2 + i^3 + i^4 = i - 1 - i + 1 = 0'},
        {text: 'Since $2026 = 4 \\times 506 + 2$, the first $2024$ terms form $506$ complete blocks, which contribute nothing.'},
        {text: 'Only the last two terms remain, and they behave like $i^1$ and $i^2$.', tex: 'i^{2025} + i^{2026} = i + i^2 = -1 + i'}
      ],
      answer: '$-1 + i$'
    },
    {
      title: 'A big power by De Moivre',
      level: 2,
      question: 'Find $(1 + i)^{20}$.',
      steps: [
        {text: 'Expanding twenty brackets is hopeless, so find a small power that is simple. Squaring gives a pure imaginary number.', tex: '(1 + i)^2 = 1 + 2i + i^2 = 2i'},
        {text: 'Now $20 = 2 \\times 10$, so use $(a^2)^{10} = a^{20}$.', tex: '(1 + i)^{20} = (2i)^{10} = 2^{10}\\, i^{10}'},
        {text: '$i^{10} = i^2 = -1$ because $10$ leaves remainder $2$ on division by $4$. (Geometrically: modulus $(\\sqrt2)^{20} = 1024$ and angle $20 \\times 45^\\circ = 900^\\circ$, which points along the negative real axis.)', tex: '(1 + i)^{20} = -1024'}
      ],
      answer: '$-1024$'
    },
    {
      title: 'Simplifying with $\\omega$',
      level: 2,
      question: 'Let $\\omega \\neq 1$ satisfy $\\omega^3 = 1$. Find $(1 - \\omega + \\omega^2)(1 + \\omega - \\omega^2)$.',
      steps: [
        {text: 'The key fact is $1 + \\omega + \\omega^2 = 0$ (the cube roots of unity add to zero, or factorise $\\omega^3 - 1 = (\\omega - 1)(\\omega^2 + \\omega + 1)$ and use $\\omega \\neq 1$).', tex: '1 + \\omega + \\omega^2 = 0'},
        {text: 'Use it to collapse each bracket: subtract $2\\omega$ from the full sum in the first, and $2\\omega^2$ in the second.', tex: '1 - \\omega + \\omega^2 = -2\\omega, \\qquad 1 + \\omega - \\omega^2 = -2\\omega^2'},
        {text: 'Multiply, and use $\\omega^3 = 1$.', tex: '(-2\\omega)(-2\\omega^2) = 4\\omega^3 = 4'}
      ],
      answer: '$4$'
    },
    {
      title: 'The roots-of-unity filter',
      level: 3,
      question: 'Find $\\dbinom90 + \\dbinom93 + \\dbinom96 + \\dbinom99$.',
      steps: [
        {text: 'These are the coefficients of $x^0, x^3, x^6, x^9$ in $P(x) = (1 + x)^9$. Evaluate $P$ at $1$, $\\omega$ and $\\omega^2$ and add: a term $x^k$ gives $1 + \\omega^k + \\omega^{2k}$, which is $3$ if $3 \\mid k$ and $0$ otherwise.', tex: 'P(1) + P(\\omega) + P(\\omega^2) = 3\\left[\\tbinom90 + \\tbinom93 + \\tbinom96 + \\tbinom99\\right]'},
        {text: 'Simplify $1 + \\omega = -\\omega^2$ and $1 + \\omega^2 = -\\omega$ using $1 + \\omega + \\omega^2 = 0$, then use $\\omega^3 = 1$.', tex: '(1 + \\omega)^9 = (-\\omega^2)^9 = -\\omega^{18} = -1, \\qquad (1 + \\omega^2)^9 = -\\omega^9 = -1'},
        {text: 'Divide by $3$. (Check: $1 + 84 + 84 + 1 = 170$.)', tex: '\\frac{2^9 - 1 - 1}{3} = \\frac{510}{3} = 170'}
      ],
      answer: '$170$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\sqrt{-4} \\cdot \\sqrt{-9} = \\sqrt{36} = 6$.',
      right: '$\\sqrt{-4} \\cdot \\sqrt{-9} = 2i \\cdot 3i = 6i^2 = -6$.',
      why: 'The rule $\\sqrt a \\sqrt b = \\sqrt{ab}$ holds only for $a, b \\ge 0$. Write square roots of negatives as multiples of $i$ first.'
    },
    {
      wrong: '$|3 + 4i| = 3 + 4 = 7$.',
      right: '$|3 + 4i| = \\sqrt{3^2 + 4^2} = 5$.',
      why: 'The modulus is a distance in the plane, found by Pythagoras, not by adding the parts.'
    },
    {
      wrong: '$\\dfrac{1}{2 + i} = \\dfrac12 + \\dfrac1i$.',
      right: '$\\dfrac{1}{2 + i} = \\dfrac{2 - i}{5} = \\dfrac25 - \\dfrac15 i$.',
      why: 'A fraction does not split over a sum in the denominator. Multiply top and bottom by the conjugate $2 - i$.'
    },
    {
      wrong: '$(1 + i)^2 = 1 + i^2 = 0$.',
      right: '$(1 + i)^2 = 1 + 2i + i^2 = 2i$.',
      why: 'Squaring a sum produces a cross term $2ab$, with complex numbers just as with real ones.'
    },
    {
      wrong: 'The only solution of $z^3 = 8$ is $z = 2$.',
      right: '$z = 2$, $2\\omega$ and $2\\omega^2$: three solutions, the corners of an equilateral triangle.',
      why: 'A polynomial of degree $n$ has $n$ complex roots. Here $z^3 - 8 = (z - 2)(z^2 + 2z + 4)$, and the quadratic has two non-real roots.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the value of $i^{2026}$.',
      answer: {type: 'number', value: -1},
      hint: 'The powers of $i$ repeat every $4$. What is the remainder when $2026$ is divided by $4$?',
      solution: ['$i^4 = 1$, so $i^{2026} = i^{4 \\times 506 + 2} = (i^4)^{506} \\cdot i^2$.', 'That is $1 \\cdot i^2 = -1$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find $(3 + 2i)(3 - 2i)$.',
      answer: {type: 'number', value: 13},
      hint: 'This is a difference of two squares.',
      solution: ['$(3 + 2i)(3 - 2i) = 9 - (2i)^2 = 9 - 4i^2$.', '$= 9 + 4 = 13$. (A number times its conjugate is $a^2 + b^2$.)']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Write $(2 + i)^2$ in the form $a + bi$.',
      answer: cAns([3, 4]),
      hint: 'Expand the bracket and replace $i^2$ by $-1$.',
      solution: ['$(2 + i)^2 = 4 + 4i + i^2$.', '$= 4 + 4i - 1 = 3 + 4i$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find $|6 - 8i|$.',
      figure: ARGAND([-1.5, 8, -9, 1.5], [{vector: [[0, 0], [6, -8]], color: 'orange'}, {point: [6, -8], color: 'yellow', label: '$6 - 8i$', anchor: 'e'}], 2),
      answer: {type: 'number', value: 10},
      hint: 'The modulus is the distance from $0$ to the point $(6, -8)$.',
      solution: ['$|6 - 8i| = \\sqrt{6^2 + 8^2} = \\sqrt{100}$.', 'That is $10$.']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: 'Write $\\dfrac{11 + 3i}{1 - i}$ in the form $a + bi$.',
      answer: cAns([4, 7]),
      hint: 'Multiply the top and the bottom by $1 + i$.',
      solution: ['The bottom becomes $(1 - i)(1 + i) = 2$.', 'The top becomes $(11 + 3i)(1 + i) = 11 + 11i + 3i - 3 = 8 + 14i$.', 'So the quotient is $\\dfrac{8 + 14i}{2} = 4 + 7i$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Write $i + 2i^2 + 3i^3 + 4i^4 + 5i^5 + 6i^6 + 7i^7 + 8i^8$ in the form $a + bi$.',
      answer: cAns([4, -4]),
      hint: 'Replace each power of $i$ by one of $i, -1, -i, 1$, then collect the real and the imaginary terms.',
      solution: ['The terms are $i, -2, -3i, 4, 5i, -6, -7i, 8$.', 'Real parts: $-2 + 4 - 6 + 8 = 4$. Imaginary parts: $1 - 3 + 5 - 7 = -4$.', 'So the sum is $4 - 4i$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find $(1 + i)^{12}$.',
      answer: {type: 'number', value: -64},
      hint: 'Start from $(1 + i)^2$.',
      solution: ['$(1 + i)^2 = 1 + 2i - 1 = 2i$.', '$(1 + i)^{12} = (2i)^6 = 64\\, i^6 = 64 \\cdot (-1) = -64$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The complex number $z$ satisfies $z + |z| = 1 + 3i$. Write $z$ in the form $a + bi$.',
      answer: cAns([-4, 3]),
      hint: '$|z|$ is real, so it does not change the imaginary part.',
      solution: ['$|z|$ is real, so the imaginary part of $z$ is $3$: write $z = a + 3i$.', 'Then $a + \\sqrt{a^2 + 9} = 1$, so $\\sqrt{a^2 + 9} = 1 - a$ and $a^2 + 9 = 1 - 2a + a^2$, giving $a = -4$.', 'Check: $|-4 + 3i| = 5$ and $-4 + 3i + 5 = 1 + 3i$. So $z = -4 + 3i$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A square $OABC$ in the Argand plane has its vertices in anticlockwise order, with $O = 0$ and $A = 3 + i$. Find the vertex $B$, opposite $O$.',
      figure: ARGAND([-2, 5, -1.5, 5], [{point: [0, 0], color: 'yellow', label: '$O$', anchor: 'nw'}, {point: [3, 1], color: 'yellow', label: '$A$', anchor: 'se'}, {seg: [[0, 0], [3, 1]], color: 'blue'}]),
      answer: cAns([2, 4]),
      hint: 'Multiplying by $i$ rotates by $90^\\circ$ anticlockwise about $0$. Where is $C$?',
      solution: ['$C$ is $A$ rotated by $90^\\circ$ anticlockwise about $O$: $C = i(3 + i) = -1 + 3i$.', 'A square is a parallelogram, so $B = A + C = (3 + i) + (-1 + 3i) = 2 + 4i$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The six solutions of $z^6 = 64$ are the vertices of a hexagon in the Argand plane. Find the area of the hexagon.',
      answer: {type: 'expr', value: '6sqrt(3)'},
      hint: 'All the solutions have the same modulus. What is it, and what shape do they make?',
      solution: ['Each solution has $|z|^6 = 64$, so $|z| = 2$, and the angles are multiples of $60^\\circ$: a regular hexagon of radius $2$.', 'It splits into $6$ equilateral triangles of side $2$, each of area $\\tfrac{\\sqrt3}{4} \\times 4 = \\sqrt3$.', 'So the area is $6\\sqrt3$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Let $\\omega$ be a non-real complex number with $\\omega^3 = 1$. Find $(2 + \\omega)(2 + \\omega^2)$.',
      answer: {type: 'number', value: 3},
      hint: 'Expand, and use $1 + \\omega + \\omega^2 = 0$.',
      solution: ['$(2 + \\omega)(2 + \\omega^2) = 4 + 2(\\omega + \\omega^2) + \\omega^3$.', '$\\omega + \\omega^2 = -1$ and $\\omega^3 = 1$, so this is $4 - 2 + 1 = 3$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find $\\left|(3 + 4i)^3 (1 - i)^4\\right|$.',
      answer: {type: 'number', value: 500},
      hint: 'Do not expand. How do moduli behave under multiplication?',
      solution: ['$|zw| = |z|\\,|w|$, so the modulus is $|3 + 4i|^3 \\cdot |1 - i|^4$.', '$|3 + 4i| = 5$ and $|1 - i| = \\sqrt2$, so this is $125 \\times 4 = 500$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'For how many integers $n$ with $1 \\le n \\le 100$ is $(1 + i)^n$ a real number?',
      answer: {type: 'number', value: 25},
      hint: 'What is the angle of $(1 + i)^n$?',
      solution: ['$1 + i$ has angle $45^\\circ$, so $(1 + i)^n$ has angle $45n^\\circ$ (and non-zero modulus).', 'It is real when $45n$ is a multiple of $180$, that is when $4 \\mid n$.', 'There are $25$ multiples of $4$ from $1$ to $100$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'The complex number $z = a + bi$ has $a > 0$ and $z^2 = -5 + 12i$. Write $z$ in the form $a + bi$.',
      answer: cAns([2, 3]),
      hint: 'Expand $(a + bi)^2$ and match real and imaginary parts. The modulus gives a third equation.',
      solution: ['$(a + bi)^2 = a^2 - b^2 + 2abi$, so $a^2 - b^2 = -5$ and $ab = 6$.', 'Also $|z|^2 = |z^2| = \\sqrt{25 + 144} = 13$, so $a^2 + b^2 = 13$. Adding: $a^2 = 4$, so $a = 2$ and $b = 3$.', 'So $z = 2 + 3i$ (check: $4 - 9 + 12i = -5 + 12i$).']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Find $\\dbinom{12}{0} + \\dbinom{12}{4} + \\dbinom{12}{8} + \\dbinom{12}{12}$.',
      answer: {type: 'number', value: 992},
      hint: 'Use the fourth roots of unity $1, i, -1, -i$ in $(1 + x)^{12}$.',
      solution: ['Adding $(1 + x)^{12}$ at $x = 1, i, -1, -i$ keeps $4$ times each coefficient of $x^{4k}$ and cancels the rest, because $1 + i^k + (-1)^k + (-i)^k = 0$ unless $4 \\mid k$.', '$(1 + i)^{12} = (2i)^6 = -64$, $(1 - i)^{12} = (-2i)^6 = -64$ and $(1 - 1)^{12} = 0$.', 'So the sum is $\\dfrac{4096 + 0 - 64 - 64}{4} = 992$ (check: $1 + 495 + 495 + 1$).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The polynomial $x^3 + ax^2 + bx + c$ has real coefficients, and two of its roots are $3$ and $2 + i$. Find $a + b + c$.',
      answer: {type: 'number', value: -5},
      hint: 'A real polynomial’s non-real roots come in conjugate pairs. And $a + b + c = P(1) - 1$.',
      solution: ['The third root is the conjugate $2 - i$, so $P(x) = (x - 3)(x - 2 - i)(x - 2 + i) = (x - 3)\\big((x - 2)^2 + 1\\big)$.', '$a + b + c = P(1) - 1$, and $P(1) = (-2)(1 + 1) = -4$.', 'So $a + b + c = -5$. (Indeed $P(x) = x^3 - 7x^2 + 17x - 15$.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Let $\\zeta = \\cos\\dfrac{2\\pi}{7} + i\\sin\\dfrac{2\\pi}{7}$. Find $(2 - \\zeta)(2 - \\zeta^2)(2 - \\zeta^3)(2 - \\zeta^4)(2 - \\zeta^5)(2 - \\zeta^6)$.',
      answer: {type: 'number', value: 127},
      hint: 'The numbers $1, \\zeta, \\dots, \\zeta^6$ are the roots of $x^7 - 1$.',
      solution: ['$x^7 - 1 = (x - 1)(x - \\zeta)\\cdots(x - \\zeta^6)$, so $(x - \\zeta)\\cdots(x - \\zeta^6) = \\dfrac{x^7 - 1}{x - 1} = x^6 + x^5 + \\dots + 1$.', 'Put $x = 2$: the product is $2^6 + 2^5 + \\dots + 1 = 2^7 - 1 = 127$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Let $\\zeta = \\cos\\dfrac{2\\pi}{5} + i\\sin\\dfrac{2\\pi}{5}$. Find $\\dfrac{1}{1 - \\zeta} + \\dfrac{1}{1 - \\zeta^2} + \\dfrac{1}{1 - \\zeta^3} + \\dfrac{1}{1 - \\zeta^4}$.',
      answer: {type: 'number', value: 2},
      hint: 'Pair $\\zeta^k$ with $\\zeta^{5 - k} = \\dfrac{1}{\\zeta^k}$.',
      solution: ['For $w = \\zeta^k$, the partner term is $\\dfrac{1}{1 - 1/w} = \\dfrac{w}{w - 1} = -\\dfrac{w}{1 - w}$.', 'So each pair adds to $\\dfrac{1 - w}{1 - w} = 1$.', 'There are two pairs, $(\\zeta, \\zeta^4)$ and $(\\zeta^2, \\zeta^3)$, so the sum is $2$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Powers of i: a single power, a sum of powers, or a product of powers
      id: 'g-power-i', level: 1,
      make(r) {
        const kind = r.pick(['pow', 'sum', 'prod']);
        if (kind === 'pow') {
          const n = r.int(10, 3000), z = IPOW[n % 4];
          return {
            calc: false,
            prompt: `Simplify $i^{${n}}$.`,
            answer: cAns(z),
            hint: `The powers of $i$ repeat every $4$. Find the remainder when $${n}$ is divided by $4$.`,
            solution: [`$${n} = 4 \\times ${Math.floor(n / 4)} + ${n % 4}$ and $i^4 = 1$, so $i^{${n}} = i^{${n % 4}}$.`, `$i^{${n % 4}} = ${ct(z)}$.`]
          };
        }
        if (kind === 'sum') {
          const n = r.int(10, 2030), m = n % 4;
          const z = [[0, 0], [0, 1], [-1, 1], [-1, 0]][m];
          return {
            calc: false,
            prompt: `Write $i + i^2 + i^3 + \\dots + i^{${n}}$ in the form $a + bi$.`,
            answer: cAns(z),
            hint: 'Group the terms in blocks of four consecutive powers.',
            solution: ['Each block $i^{k+1} + i^{k+2} + i^{k+3} + i^{k+4}$ is $i^k(i - 1 - i + 1) = 0$.', `$${n} = 4 \\times ${Math.floor(n / 4)} + ${m}$, so ${m === 0 ? 'every term is in a complete block' : `only the last $${m}$ term${m > 1 ? 's' : ''} survive${m > 1 ? '' : 's'}, and they act like ${['', '$i$', '$i + i^2$', '$i + i^2 + i^3$'][m]}`}.`, `The sum is $${ct(z)}$.`]
          };
        }
        const n = r.int(5, 60), e = n * (n + 1) / 2, z = IPOW[e % 4];
        return {
          calc: false,
          prompt: `Simplify $i \\cdot i^2 \\cdot i^3 \\cdots i^{${n}}$.`,
          answer: cAns(z),
          hint: 'Multiplying powers adds the exponents.',
          solution: [`The exponent is $1 + 2 + \\dots + ${n} = \\tfrac{${n} \\times ${n + 1}}{2} = ${e}$.`, `$${e} = 4 \\times ${Math.floor(e / 4)} + ${e % 4}$, so the product is $i^{${e % 4}} = ${ct(z)}$.`]
        };
      }
    },
    {
      // Products and squares of complex numbers
      id: 'g-arith', level: 1,
      make(r) {
        const kind = r.pick(['mul', 'mul', 'sq', 'conj']);
        const z = [r.nonzero(-6, 6), r.nonzero(-6, 6)];
        if (kind === 'conj') {
          const zb = [z[0], -z[1]];
          return {
            calc: false,
            prompt: `Find $${cb(z)}${cb(zb)}$.`,
            answer: {type: 'number', value: z[0] ** 2 + z[1] ** 2},
            hint: 'The two brackets are conjugates: use a difference of two squares.',
            solution: [`$${cb(z)}${cb(zb)} = ${z[0] ** 2} - (${imTerm(z[1])})^2 = ${z[0] ** 2} - ${z[1] ** 2 === 1 ? '' : z[1] ** 2}i^2$.`, `$= ${z[0] ** 2} + ${z[1] ** 2} = ${z[0] ** 2 + z[1] ** 2}$.`]
          };
        }
        if (kind === 'sq') {
          const v = cmul(z, z);
          return {
            calc: false,
            prompt: `Write $${cb(z)}^2$ in the form $a + bi$.`,
            answer: cAns(v),
            hint: 'Expand the square, then replace $i^2$ by $-1$.',
            solution: [`$${cb(z)}^2 = ${z[0] ** 2} ${z[0] * z[1] < 0 ? '-' : '+'} ${Math.abs(2 * z[0] * z[1])}i + ${z[1] ** 2 === 1 ? '' : z[1] ** 2}i^2$.`, `$= ${z[0] ** 2} - ${z[1] ** 2} ${z[0] * z[1] < 0 ? '-' : '+'} ${Math.abs(2 * z[0] * z[1])}i = ${ct(v)}$.`]
          };
        }
        let w;
        do { w = [r.nonzero(-6, 6), r.nonzero(-6, 6)]; } while (w[0] === z[0] && w[1] === -z[1]);
        const v = cmul(z, w);
        return {
          calc: false,
          prompt: `Write $${cb(z)}${cb(w)}$ in the form $a + bi$.`,
          answer: cAns(v),
          hint: 'Expand the brackets and replace $i^2$ by $-1$.',
          solution: [`Real part: $${z[0]} \\times ${w[0] < 0 ? `(${w[0]})` : w[0]} - ${z[1] < 0 ? `(${z[1]})` : z[1]} \\times ${w[1] < 0 ? `(${w[1]})` : w[1]} = ${v[0]}$ (the $i^2$ term changes sign).`,
            `Imaginary part: $${z[0]} \\times ${w[1] < 0 ? `(${w[1]})` : w[1]} + ${z[1] < 0 ? `(${z[1]})` : z[1]} \\times ${w[0] < 0 ? `(${w[0]})` : w[0]} = ${v[1]}$.`, `So the product is $${ct(v)}$.`]
        };
      }
    },
    {
      // Moduli of numbers, products, powers and quotients
      id: 'g-modulus', level: 1,
      make(r) {
        const pickZ = () => {
          const [a, b, m] = r.pick(TRIPLES);
          const s1 = r.sign(), s2 = r.sign(), swap = r.chance(0.5);
          return {z: swap ? [s1 * b, s2 * a] : [s1 * a, s2 * b], m};
        };
        const kind = r.pick(['one', 'prod', 'pow', 'quot']);
        const A = pickZ();
        if (kind === 'one') {
          return {
            calc: false,
            prompt: `Find $|${ct(A.z)}|$.`,
            answer: {type: 'number', value: A.m},
            hint: 'The modulus of $a + bi$ is $\\sqrt{a^2 + b^2}$.',
            solution: [`$|${ct(A.z)}| = \\sqrt{${A.z[0] ** 2} + ${A.z[1] ** 2}} = \\sqrt{${A.m ** 2}} = ${A.m}$.`]
          };
        }
        if (kind === 'pow') {
          let n, B;
          do { B = pickZ(); n = r.int(2, 4); } while (B.m ** n > 100000);
          return {
            calc: false,
            prompt: `Find $\\left|${cb(B.z)}^{${n}}\\right|$.`,
            answer: {type: 'number', value: B.m ** n},
            hint: 'Do not expand: $|z^n| = |z|^n$.',
            solution: [`$|${ct(B.z)}| = \\sqrt{${B.z[0] ** 2} + ${B.z[1] ** 2}} = ${B.m}$.`, `So the modulus is $${B.m}^{${n}} = ${B.m ** n}$.`]
          };
        }
        let B;
        do { B = pickZ(); } while (B.m === A.m);
        if (kind === 'prod') {
          return {
            calc: false,
            prompt: `Find $\\left|${cb(A.z)}${cb(B.z)}\\right|$.`,
            answer: {type: 'number', value: A.m * B.m},
            hint: 'Do not expand: $|zw| = |z|\\,|w|$.',
            solution: [`$|${ct(A.z)}| = ${A.m}$ and $|${ct(B.z)}| = ${B.m}$.`, `So the modulus of the product is $${A.m} \\times ${B.m} = ${A.m * B.m}$.`]
          };
        }
        return {
          calc: false,
          prompt: `Find $\\left|\\dfrac{${ct(A.z)}}{${ct(B.z)}}\\right|$.`,
          answer: {type: 'number', value: A.m / B.m, exact: fr(A.m, B.m)},
          hint: 'Do not divide out: $\\left|\\dfrac zw\\right| = \\dfrac{|z|}{|w|}$.',
          solution: [`$|${ct(A.z)}| = ${A.m}$ and $|${ct(B.z)}| = ${B.m}$.`, `So the modulus of the quotient is $${tex.frac(A.m, B.m)}$.`]
        };
      }
    },
    {
      // Division by the conjugate (answer, or just its real or imaginary part)
      id: 'g-divide', level: 2,
      make(r) {
        let w, q;
        do { w = [r.nonzero(-4, 4), r.nonzero(-4, 4)]; q = [r.int(-6, 6), r.int(-6, 6)]; } while (q[0] === 0 && q[1] === 0 || q[1] === 0);
        const z = cmul(w, q), wb = [w[0], -w[1]], N = w[0] ** 2 + w[1] ** 2, top = cmul(z, wb);
        const ask = r.pick(['full', 'full', 're', 'im']);
        return {
          calc: false,
          prompt: ask === 'full' ? `Write $\\dfrac{${ct(z)}}{${ct(w)}}$ in the form $a + bi$.` : `Find the ${ask === 're' ? 'real' : 'imaginary'} part of $\\dfrac{${ct(z)}}{${ct(w)}}$.`,
          answer: ask === 'full' ? cAns(q) : {type: 'number', value: ask === 're' ? q[0] : q[1]},
          hint: `Multiply the top and the bottom by the conjugate $${ct(wb)}$.`,
          solution: [`The bottom becomes $${cb(w)}${cb(wb)} = ${w[0] ** 2} + ${w[1] ** 2} = ${N}$.`, `The top becomes $${cb(z)}${cb(wb)} = ${ct(top)}$.`,
            `So the quotient is $\\dfrac{${ct(top)}}{${N}} = ${ct(q)}$${ask === 'full' ? '' : `, whose ${ask === 're' ? 'real' : 'imaginary'} part is $${ask === 're' ? q[0] : q[1]}$`}.`]
        };
      }
    },
    {
      // Big powers via a small power that is real or purely imaginary
      id: 'g-demoivre', level: 2,
      make(r) {
        const BASES = [
          {t: '1 + i', k: 2, B: [0, 2], polar: '\\sqrt2,\\ 45^\\circ'},
          {t: '1 - i', k: 2, B: [0, -2], polar: '\\sqrt2,\\ -45^\\circ'},
          {t: '-1 + i', k: 2, B: [0, -2], polar: '\\sqrt2,\\ 135^\\circ'},
          {t: '1 + i\\sqrt3', k: 3, B: [-8, 0], polar: '2,\\ 60^\\circ'},
          {t: '1 - i\\sqrt3', k: 3, B: [-8, 0], polar: '2,\\ -60^\\circ'},
          {t: '\\sqrt3 + i', k: 3, B: [0, 8], polar: '2,\\ 30^\\circ'},
          {t: '\\sqrt3 - i', k: 3, B: [0, -8], polar: '2,\\ -30^\\circ'}
        ];
        const b = r.pick(BASES);
        const maxM = b.k === 2 ? 12 : 5;
        const m = r.int(2, maxM), n = b.k * m;
        const v = cpow(b.B, m);
        const small = `(${b.t})^${b.k} = ${ct(b.B)}`;
        return {
          calc: false,
          prompt: `Write $(${b.t})^{${n}}$ in the form $a + bi$.`,
          answer: cAns(v),
          hint: `Find $(${b.t})^{${b.k}}$ first.`,
          solution: [`$${b.t}$ has modulus and angle $${b.polar}$, so its ${b.k === 2 ? 'square' : 'cube'} lies on an axis: $${small}$.`,
            `$(${b.t})^{${n}} = \\big(${ct(b.B)}\\big)^{${m}} = ${ct(v)}$.`]
        };
      }
    },
    {
      // Cube roots of unity and products over n-th roots of unity
      id: 'g-unity', level: 2,
      make(r) {
        const kind = r.pick(['pq', 'abc', 'prod']);
        const W = 'Let $\\omega$ be a non-real complex number with $\\omega^3 = 1$.';
        if (kind === 'pq') {
          const p = r.int(2, 15), sgn = r.pick([1, -1]);
          // (p − sω)(p − sω²) = p² − sp(ω + ω²) + ω³ = p² + sp + 1
          const val = p * p + sgn * p + 1;
          const s = sgn === 1 ? '-' : '+';
          return {
            calc: false,
            prompt: `${W} Find $(${p} ${s} \\omega)(${p} ${s} \\omega^2)$.`,
            answer: {type: 'number', value: val},
            hint: 'Expand, then use $\\omega + \\omega^2 = -1$ and $\\omega^3 = 1$.',
            solution: [`$(${p} ${s} \\omega)(${p} ${s} \\omega^2) = ${p * p} ${s} ${p}(\\omega + \\omega^2) + \\omega^3$.`, `$\\omega + \\omega^2 = -1$ and $\\omega^3 = 1$, so this is $${p * p} ${sgn === 1 ? '+' : '-'} ${p} + 1 = ${val}$.`]
          };
        }
        if (kind === 'abc') {
          let a, b, c;
          do { a = r.int(1, 9); b = r.int(0, 9); c = r.int(0, 9); } while (a === b && b === c);
          const val = a * a + b * b + c * c - a * b - b * c - c * a;
          const e1 = `${a}${b ? ` + ${b === 1 ? '' : b}\\omega` : ''}${c ? ` + ${c === 1 ? '' : c}\\omega^2` : ''}`;
          const e2 = `${a}${b ? ` + ${b === 1 ? '' : b}\\omega^2` : ''}${c ? ` + ${c === 1 ? '' : c}\\omega` : ''}`;
          return {
            calc: false,
            prompt: `${W} Find $(${e1})(${e2})$.`,
            answer: {type: 'number', value: val},
            hint: 'Expand fully; collect the terms in $1$, $\\omega$ and $\\omega^2$ using $\\omega^3 = 1$.',
            solution: [`Expanding and using $\\omega^3 = 1$, $\\omega^4 = \\omega$: the constant terms give $${a * a} + ${b * b} + ${c * c} = ${a * a + b * b + c * c}$, and $\\omega$ and $\\omega^2$ each get the coefficient $${a * b + b * c + c * a}$.`,
              `So the product is $${a * a + b * b + c * c} + ${a * b + b * c + c * a}(\\omega + \\omega^2) = ${a * a + b * b + c * c} - ${a * b + b * c + c * a} = ${val}$.`]
          };
        }
        let n, p;
        do { n = r.int(3, 9); p = r.int(2, 5); } while (p ** n > 200000);
        const val = (p ** n - 1) / (p - 1);
        const fac = k => `(${p} - \\zeta${k === 1 ? '' : `^{${k}}`})`;
        const prod = n <= 4 ? Array.from({length: n - 1}, (_, j) => fac(j + 1)).join('') : `${fac(1)}${fac(2)}\\cdots${fac(n - 1)}`;
        return {
          calc: false,
          prompt: `Let $\\zeta = \\cos\\dfrac{2\\pi}{${n}} + i\\sin\\dfrac{2\\pi}{${n}}$. Find $${prod}$.`,
          answer: {type: 'number', value: val},
          hint: `The numbers $1, \\zeta, \\dots, \\zeta^{${n - 1}}$ are the roots of $x^{${n}} - 1$.`,
          solution: [`$x^{${n}} - 1 = (x - 1)(x - \\zeta)\\cdots(x - \\zeta^{${n - 1}})$, so $(x - \\zeta)\\cdots(x - \\zeta^{${n - 1}}) = 1 + x + \\dots + x^{${n - 1}}$.`,
            `Put $x = ${p}$: the product is $\\dfrac{${p}^{${n}} - 1}{${p} - 1} = ${tex.num(val)}$.`]
        };
      }
    },
    {
      // Roots-of-unity filter: every third or fourth binomial coefficient
      id: 'g-filter', level: 3,
      make(r) {
        const mod = r.pick([3, 3, 4]);
        const n = r.int(mod === 3 ? 6 : 8, mod === 3 ? 20 : 22);
        let S = 0;
        for (let k = 0; k <= n; k += mod) S += binom(n, k);
        const terms = [];
        for (let k = 0; k <= n && terms.length < 3; k += mod) terms.push(`\\dbinom{${n}}{${k}}`);
        const last = n - (n % mod);
        const sum = last < mod * terms.length ? terms.join(' + ') : `${terms.join(' + ')} + \\dots + \\dbinom{${n}}{${last}}`;
        const story = r.chance(0.4);
        const prompt = story
          ? `How many subsets of a set with $${n}$ elements have a number of elements that is a multiple of $${mod}$ (counting the empty set)?`
          : `Find $${sum}$.`;
        let sol;
        if (mod === 3) {
          const v = [2, 1, -1, -2, -1, 1][n % 6];
          sol = ['Average $(1 + x)^{' + n + '}$ over $x = 1, \\omega, \\omega^2$: powers $x^k$ with $3 \\mid k$ survive, the others cancel because $1 + \\omega^k + \\omega^{2k} = 0$.',
            `$1 + \\omega = -\\omega^2$ has modulus $1$ and angle $60^\\circ$, so $(1 + \\omega)^{${n}} + (1 + \\omega^2)^{${n}} = 2\\cos(${60 * n}^\\circ) = ${v}$.`,
            `So the answer is $\\dfrac{2^{${n}} ${v < 0 ? '-' : '+'} ${Math.abs(v)}}{3} = ${tex.num(S)}$.`];
        } else {
          const w = 2 * cpow([1, 1], n)[0];
          sol = ['Average $(1 + x)^{' + n + '}$ over $x = 1, i, -1, -i$: powers $x^k$ with $4 \\mid k$ survive, the others cancel.',
            `$(1 - 1)^{${n}} = 0$, and $(1 + i)^{${n}} + (1 - i)^{${n}}$ is twice the real part of $(1 + i)^{${n}}$ (the two are conjugates). Using $(1 + i)^2 = 2i$, this sum is $${tex.num(w)}$.`,
            `So the answer is $\\dfrac{2^{${n}} ${w < 0 ? '-' : '+'} ${tex.num(Math.abs(w))}}{4} = ${tex.num(S)}$.`];
        }
        return {
          calc: false,
          prompt,
          answer: {type: 'number', value: S},
          hint: mod === 3 ? 'Evaluate $(1 + x)^n$ at $x = 1, \\omega, \\omega^2$ and add.' : 'Evaluate $(1 + x)^n$ at $x = 1, i, -1, -i$ and add.',
          solution: story ? [`The number of subsets of size $k$ is $\\binom{${n}}{k}$, so we need $${sum}$.`, ...sol] : sol
        };
      }
    },
    {
      // Real polynomials: non-real roots in conjugate pairs
      id: 'g-conjugate', level: 2,
      make(r) {
        const a = r.int(-4, 4), b = r.int(1, 4);
        const q = a * a + b * b;   // (x − a)² + b²
        if (r.chance(0.4)) {
          const ask = r.pick(['q', 'pq']);
          return {
            calc: false,
            prompt: `The quadratic $x^2 + px + q$ has real coefficients, and one of its roots is $${ct([a, b])}$. Find ${ask === 'q' ? '$q$' : '$p + q$'}.`,
            answer: {type: 'number', value: ask === 'q' ? q : -2 * a + q},
            hint: 'The other root is the conjugate. Use the sum and product of the roots.',
            solution: [`The other root is $${ct([a, -b])}$. Their sum is $${2 * a}$ and their product is $${a * a} + ${b * b} = ${q}$.`, `So $p = ${-2 * a}$ and $q = ${q}$${ask === 'q' ? '' : `, giving $p + q = ${-2 * a + q}$`}.`]
          };
        }
        let rr;
        do { rr = r.int(-5, 5); } while (rr === 0);
        const c2 = -(2 * a + rr), c1 = q + 2 * a * rr, c0 = -rr * q;
        const ask = r.pick(['c0', 'c1', 'c2', 'sum']);
        const name = {c0: 'c', c1: 'b', c2: 'a', sum: 'a + b + c'}[ask];
        const value = {c0, c1, c2, sum: c0 + c1 + c2}[ask];
        return {
          calc: false,
          prompt: `The polynomial $x^3 + ax^2 + bx + c$ has real coefficients, and two of its roots are $${rr}$ and $${ct([a, b])}$. Find $${name}$.`,
          answer: {type: 'number', value},
          hint: 'Real polynomials have their non-real roots in conjugate pairs.',
          solution: [`The third root is $${ct([a, -b])}$, so $P(x) = (x ${rr < 0 ? '+' : '-'} ${Math.abs(rr)})\\big(${tex.poly([1, -2 * a, q])}\\big)$, since $(x - ${cb([a, b])})(x - ${cb([a, -b])}) = (x ${a < 0 ? '+' : '-'} ${Math.abs(a)})^2 + ${b * b}$.`.replace('(x - 0)^2', 'x^2').replace('(x + 0)^2', 'x^2'),
            `Expanding: $P(x) = ${tex.poly([1, c2, c1, c0])}$.`, `So $${name} = ${value}$.`]
        };
      }
    },
    {
      // Rotations by 90° in the Argand plane: about a point, or completing a square
      id: 'g-rotate', level: 2,
      make(r) {
        let P, Q;
        do { P = [r.int(-4, 4), r.int(-4, 4)]; Q = [r.int(-3, 3), r.int(-3, 3)]; } while (P[0] === Q[0] && P[1] === Q[1]);
        const d = [P[0] - Q[0], P[1] - Q[1]];
        const pts = [];
        const view = list => {
          const xs = list.map(p => p[0]), ys = list.map(p => p[1]);
          return [Math.min(...xs, 0) - 1.5, Math.max(...xs, 0) + 1.5, Math.min(...ys, 0) - 1.5, Math.max(...ys, 0) + 1.5];
        };
        if (r.chance(0.5)) {
          const anti = r.chance(0.6);
          const rot = anti ? [-d[1], d[0]] : [d[1], -d[0]];   // ±i·d
          const v = [Q[0] + rot[0], Q[1] + rot[1]];
          pts.push(P, Q, v);
          return {
            calc: false,
            prompt: `In the Argand plane, the point $P = ${ct(P)}$ is rotated by $90^\\circ$ ${anti ? 'anticlockwise' : 'clockwise'} about the point $Q = ${ct(Q)}$. Which complex number does it move to? Give your answer in the form $a + bi$.`,
            figure: ARGAND(view(pts), [{point: P, color: 'yellow', label: '$P$'}, {point: Q, color: 'pink', label: '$Q$'}]),
            answer: cAns(v),
            hint: `Rotating by $90^\\circ$ ${anti ? 'anticlockwise' : 'clockwise'} about $0$ is multiplying by $${anti ? 'i' : '-i'}$. Move $Q$ to $0$ first.`,
            solution: [`Relative to $Q$, the point $P$ is $P - Q = ${ct(d)}$.`, `Multiply by $${anti ? 'i' : '-i'}$: $${iTimes(anti ? 'i' : '-i', d)} = ${ct(rot)}$.`, `Move back: $${ct(Q)} + ${cb(rot)} = ${ct(v)}$.`]
          };
        }
        // Square ABCD anticlockwise with A = Q, B = P: C = B + i(B − A), D = A + i(B − A)
        const id = [-d[1], d[0]];
        const C = [P[0] + id[0], P[1] + id[1]], D = [Q[0] + id[0], Q[1] + id[1]];
        const askC = r.chance(0.5), v = askC ? C : D;
        pts.push(P, Q, C, D);
        return {
          calc: false,
          prompt: `$ABCD$ is a square in the Argand plane, with its vertices in anticlockwise order. $A = ${ct(Q)}$ and $B = ${ct(P)}$. Find the vertex $${askC ? 'C' : 'D'}$ in the form $a + bi$.`,
          figure: ARGAND(view(pts), [{point: Q, color: 'yellow', label: '$A$'}, {point: P, color: 'yellow', label: '$B$'}, {seg: [Q, P], color: 'blue'}]),
          answer: cAns(v),
          hint: 'The side $AB$ turned through $90^\\circ$ anticlockwise gives the side from $B$ to $C$ (and from $A$ to $D$).',
          solution: [`$B - A = ${ct(d)}$. Turning it $90^\\circ$ anticlockwise multiplies it by $i$: $${iTimes('i', d)} = ${ct(id)}$.`,
            askC ? `So $C = B + ${cb(id)} = ${ct(C)}$.` : `So $D = A + ${cb(id)} = ${ct(D)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'A new number',
        layout: 'board',
        beats: [
          {say: 'The equation x squared equals minus one has no real solution. So we invent one, called i, whose square is minus one.',
            do: [{title: 'The number $i$'}, {math: 'i^2 = -1', id: 'i'}, {box: 'i'}]},
          {say: 'Complex numbers are a plus b i. Multiply them like ordinary brackets, and replace i squared by minus one.',
            do: [{math: '(2 + 3i)(4 - i) = 8 + 10i - 3i^2 = 11 + 10i', id: 'm'}]},
          {say: 'Powers of i repeat every four steps: i, minus one, minus i, one. For i to the 2026, the remainder on dividing by four is two, so the answer is minus one.',
            do: [{table: [['$i^1$', '$i^2$', '$i^3$', '$i^4$'], ['$i$', '$-1$', '$-i$', '$1$']]}, {math: 'i^{2026} = i^{2} = -1', id: 'p'}]},
          {say: 'To divide, multiply top and bottom by the conjugate, which flips the sign of i. The bottom becomes an ordinary number.',
            do: [{clear: 'board'}, {title: 'Dividing'}, {math: '\\frac{5 + 5i}{1 + 2i} \\cdot \\frac{1 - 2i}{1 - 2i} = \\frac{15 - 5i}{5} = 3 - i', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'The Argand plane',
        layout: 'split',
        figure: ARGAND([-6, 6, -6, 6], [], 2),
        beats: [
          {say: 'Picture a plus b i as the point a, b. The real part goes across and the imaginary part goes up. This is the Argand plane.',
            do: [{title: 'The Argand plane'}, {draw: [{vector: [[0, 0], [3, 4]], id: 'v', color: 'orange'}, {point: [3, 4], id: 'z', color: 'yellow', label: '$3 + 4i$', anchor: 'ne'}]}]},
          {say: 'The modulus is the distance from zero. By Pythagoras, the modulus of three plus four i is five, so it lies on the circle of radius five.',
            do: [{math: '|3 + 4i| = \\sqrt{3^2 + 4^2} = 5', id: 'm'}, {draw: {circle: [[0, 0], 5], id: 'c', color: 'green'}}]},
          {say: 'The conjugate, three minus four i, is the reflection in the real axis. A number times its conjugate is its modulus squared.',
            do: [{draw: {point: [3, -4], id: 'zb', color: 'pink', label: '$3 - 4i$', anchor: 'se'}}, {math: 'z\\bar z = |z|^2 = 25', id: 'c2'}]},
          {say: 'And moduli multiply. The modulus of z w is the modulus of z times the modulus of w, so you never need to expand a product to find its size.',
            do: [{math: '|zw| = |z|\\,|w|', id: 'mw'}, {box: 'mw'}]}
        ]
      },
      {
        chapter: 'Rotate and scale',
        layout: 'split',
        figure: ARGAND([-3.5, 5, -1.2, 5.2], []),
        beats: [
          {say: 'Multiplying by i turns every point a quarter turn anticlockwise about zero. Three plus i becomes minus one plus three i.',
            do: [{title: 'Multiplying by $i$'}, {math: 'i(3 + i) = 3i + i^2 = -1 + 3i', id: 'r'},
              {draw: [{vector: [[0, 0], [3, 1]], id: 'z', color: 'orange'}, {point: [3, 1], id: 'Z', color: 'yellow', label: '$3 + i$', anchor: 'e'}, {vector: [[0, 0], [-1, 3]], id: 'iz', color: 'pink'}, {point: [-1, 3], id: 'IZ', color: 'yellow', label: '$-1 + 3i$', anchor: 'w'}, {angle: [[3, 1], [0, 0], [-1, 3]], id: 'ra', right: true, color: 'white'}]}]},
          {say: 'So zero, z, and i z are three corners of a square. The fourth corner is z plus i z, which is two plus four i.',
            do: [{draw: [{poly: [[0, 0], [3, 1], [2, 4], [-1, 3]], id: 'sq', color: 'blue'}, {point: [2, 4], id: 'B', color: 'green', label: '$2 + 4i$', anchor: 'n'}]}, {math: 'z + iz = 2 + 4i', id: 'b'}]},
          {say: 'In general, a complex number has a modulus r and an angle theta. When you multiply, the moduli multiply and the angles add.',
            do: [{clear: 'all'}, {title: 'Moduli multiply, angles add'}, {math: 'z = r(\\cos\\theta + i\\sin\\theta)', id: 'p'}, {math: '(r_1, \\theta_1) \\times (r_2, \\theta_2) = (r_1 r_2,\\ \\theta_1 + \\theta_2)', id: 'p2'}]},
          {say: 'One plus i has modulus root two and angle 45 degrees. So its square has modulus two and angle 90 degrees. It is two i.',
            do: [{draw: [{vector: [[0, 0], [1, 1]], id: 'w', color: 'orange'}, {point: [1, 1], id: 'W', color: 'yellow', label: '$1 + i$', anchor: 'e'}, {vector: [[0, 0], [0, 2]], id: 'w2', color: 'pink'}, {point: [0, 2], id: 'W2', color: 'yellow', label: '$2i$', anchor: 'e'}]}, {math: '(1 + i)^2 = 2i', id: 's'}, {box: 's'}]}
        ]
      },
      {
        chapter: 'De Moivre',
        layout: 'board',
        beats: [
          {say: 'Repeat that, and you get De Moivre’s theorem. The n-th power raises the modulus to the n, and multiplies the angle by n.',
            do: [{title: 'De Moivre’s theorem'}, {math: '\\big(r(\\cos\\theta + i\\sin\\theta)\\big)^n = r^n(\\cos n\\theta + i\\sin n\\theta)', id: 'd'}, {box: 'd'}]},
          {say: 'So one plus i, to the 20. One plus i squared is two i, and two i to the tenth is 1024 times i to the tenth, which is minus 1024.',
            do: [{math: '(1 + i)^{20} = (2i)^{10} = 1024\\, i^{10} = -1024', id: 'e'}, {box: 'e'}]},
          {say: 'Your turn. Find one plus i root three, all to the power nine.',
            do: [{clear: 'board'}, {math: '(1 + i\\sqrt3)^9 = \\,?', id: 't'}, {try: 'Modulus 2, angle 60°.', seconds: 8}]},
          {say: 'The modulus is two and the angle is 60 degrees. Nine times 60 is 540 degrees, which points along the negative real axis. So the answer is minus 512.',
            do: [{answer: '$2^9(\\cos 540^\\circ + i\\sin 540^\\circ) = -512$'}]}
        ]
      },
      {
        chapter: 'Roots of unity',
        layout: 'split',
        figure: {view: [-1.9, 1.9, -1.5, 1.5], equal: true},
        beats: [
          {say: 'Which numbers satisfy z to the sixth equals one? Each has modulus one, and six times its angle must be a whole number of turns.',
            do: [{title: 'Roots of unity'}, {math: 'z^6 = 1 \\Rightarrow |z| = 1,\\ \\ 6\\theta = 360^\\circ k', id: 'e'}, {draw: UNIT}]},
          {say: 'So the angles are multiples of 60 degrees, and the six roots sit at the corners of a regular hexagon. Call the first one zeta.',
            do: [{draw: [{poly: [0, 60, 120, 180, 240, 300].map(at), id: 'hex', color: 'blue'},
              {point: at(0), id: 'r0', color: 'yellow', label: '$1$', anchor: 'ne'}, {point: at(60), id: 'r1', color: 'yellow', label: '$\\zeta$', anchor: 'ne'}, {point: at(120), id: 'r2', color: 'yellow', label: '$\\zeta^2$', anchor: 'nw'},
              {point: at(180), id: 'r3', color: 'yellow', label: '$\\zeta^3$', anchor: 'nw'}, {point: at(240), id: 'r4', color: 'yellow', label: '$\\zeta^4$', anchor: 'sw'}, {point: at(300), id: 'r5', color: 'yellow', label: '$\\zeta^5$', anchor: 'se'}]}]},
          {say: 'By symmetry, the six roots add up to zero: the hexagon balances about its centre.',
            do: [{math: '1 + \\zeta + \\zeta^2 + \\dots + \\zeta^5 = 0', id: 's'}, {box: 's'}]},
          {say: 'They are exactly the roots of z to the sixth minus one, so that polynomial splits into six linear factors.',
            do: [{clear: 'board'}, {title: 'Factorising'}, {math: 'z^6 - 1 = (z - 1)(z - \\zeta)(z - \\zeta^2)\\cdots(z - \\zeta^5)', id: 'f'}]},
          {say: 'Divide by z minus one and put z equal to two. The product of two minus zeta to the k is one plus two plus four, up to 32. That is 63.',
            do: [{math: '\\prod_{k=1}^{5} (2 - \\zeta^k) = 1 + 2 + 4 + \\dots + 32 = 63', id: 'p'}, {box: 'p'}]}
        ]
      },
      {
        chapter: 'Cube roots of unity',
        layout: 'split',
        figure: {view: [-1.9, 1.9, -1.5, 1.5], equal: true},
        beats: [
          {say: 'The cube roots of one are one, omega and omega squared, at the corners of an equilateral triangle. Omega cubed is one, and the three roots add to zero.',
            do: [{title: 'Omega'}, {draw: [...UNIT, {poly: [at(0), at(120), at(240)], id: 'tri', color: 'blue'}, {point: at(0), id: 'o0', color: 'yellow', label: '$1$', anchor: 'ne'}, {point: at(120), id: 'o1', color: 'yellow', label: '$\\omega$', anchor: 'nw'}, {point: at(240), id: 'o2', color: 'yellow', label: '$\\omega^2$', anchor: 'sw'}]},
              {math: '\\omega^3 = 1, \\quad 1 + \\omega + \\omega^2 = 0', id: 'w'}, {box: 'w'}]},
          {say: 'That makes expressions in omega easy. Expand two minus omega, times two minus omega squared.',
            do: [{math: '(2 - \\omega)(2 - \\omega^2) = 4 - 2(\\omega + \\omega^2) + \\omega^3', id: 'e'}]},
          {say: 'Omega plus omega squared is minus one, and omega cubed is one. So the product is four plus two plus one: seven.',
            do: [{math: '= 4 + 2 + 1 = 7', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Counting with omega',
        layout: 'board',
        beats: [
          {say: 'Roots of unity can even count. Expand one plus x to the ninth, and add the coefficients of x to the zero, three, six and nine.',
            do: [{title: 'The roots-of-unity filter'}, {math: '\\tbinom90 + \\tbinom93 + \\tbinom96 + \\tbinom99 = \\,?', id: 'q'}]},
          {say: 'Put x equal to one, omega and omega squared, and add. A power divisible by three gives three each time. Any other power gives one plus omega plus omega squared, which is zero.',
            do: [{math: '\\frac{(1 + 1)^9 + (1 + \\omega)^9 + (1 + \\omega^2)^9}{3}', id: 'f'}]},
          {say: 'One plus omega is minus omega squared, so its ninth power is minus one, and the same for the other. The answer is 512 minus two, over three: 170.',
            do: [{math: '= \\frac{512 - 1 - 1}{3} = 170', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Two traps. Root minus four times root minus nine is not six: it is two i times three i, which is minus six. And z cubed equals eight has three roots, not one.',
            do: [{title: 'Watch out'}, {list: ['$\\sqrt{-4}\\sqrt{-9} = 2i \\cdot 3i = -6$', '$z^3 = 8$: $z = 2,\\ 2\\omega,\\ 2\\omega^2$']}]},
          {say: 'To recap. i squared is minus one, powers of i repeat every four, and you divide using the conjugate.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$i^2 = -1$; powers of $i$ repeat every $4$', 'Divide with the conjugate']}]},
          {say: 'Multiplying multiplies moduli and adds angles, which gives De Moivre. The n-th roots of unity form a regular polygon, add to zero, and factorise z to the n minus one.',
            do: [{list: ['Moduli multiply, angles add', 'Roots of unity: polygon, sum $0$, factorise $z^n - 1$']}]},
          {say: 'And real polynomials have their non-real roots in conjugate pairs. Now try the practice questions.',
            do: [{list: ['Real polynomials: conjugate pairs']}, {text: 'Now try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
