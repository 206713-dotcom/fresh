// Triangles: trigonometry, the sine and cosine rules. Exact values for 30°, 45°, 60°, area ½ab sin C, the sine rule
// and the circumradius, the cosine rule, Heron's formula, the angle bisector theorem, Stewart's theorem and medians.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const mid = (A, B) => [r3((A[0] + B[0]) / 2), r3((A[1] + B[1]) / 2)];
const lerp = (A, B, t) => [r3(A[0] + t * (B[0] - A[0])), r3(A[1] + t * (B[1] - A[1]))];
const SIN = {30: 0.5, 45: Math.SQRT1_2, 60: Math.sqrt(3) / 2, 90: 1, 120: Math.sqrt(3) / 2, 135: Math.SQRT1_2, 150: 0.5};
const SIN_TEX = {30: '\\tfrac{1}{2}', 45: '\\tfrac{\\sqrt{2}}{2}', 60: '\\tfrac{\\sqrt{3}}{2}', 90: '1', 120: '\\tfrac{\\sqrt{3}}{2}', 135: '\\tfrac{\\sqrt{2}}{2}', 150: '\\tfrac{1}{2}'};

/** x as (p/q)·√m with m in {1, 2, 3, 6} and q ≤ 48: {tex, plain}, or null. */
function exactForm(x) {
  for (const m of [1, 2, 3, 6]) {
    const y = x / Math.sqrt(m);
    for (let q = 1; q <= 48; q++) {
      const p = Math.round(y * q);
      if (p !== 0 && Math.abs(y * q - p) < 1e-9) {
        const g = gcd(p, q), P = p / g, Q = q / g, s = P < 0 ? '-' : '', A = Math.abs(P);
        if (m === 1) return {tex: tex.frac(P, Q), plain: Q === 1 ? `${P}` : `${P}/${Q}`};
        const root = `\\sqrt{${m}}`;
        return {tex: Q === 1 ? `${s}${A === 1 ? '' : A}${root}` : `${s}\\frac{${A === 1 ? '' : A}${root}}{${Q}}`,
          plain: `${P}sqrt(${m})${Q === 1 ? '' : `/${Q}`}`};
      }
    }
  }
  return null;
}
/** √n simplified: {tex, plain}. */
function root(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  return m === 1 ? {tex: `${k}`, plain: `${k}`} : {tex: `${k === 1 ? '' : k}\\sqrt{${m}}`, plain: `${k === 1 ? '' : k}sqrt(${m})`};
}
/** √n / 2 simplified. */
function rootHalf(n) {
  let k = 1, m = n;
  for (let d = 2; d * d <= m; d++) while (m % (d * d) === 0) { m /= d * d; k *= d; }
  if (m === 1) return {tex: tex.frac(k, 2), plain: k % 2 ? `${k}/2` : `${k / 2}`};
  if (k % 2 === 0) return {tex: `${k / 2 === 1 ? '' : k / 2}\\sqrt{${m}}`, plain: `${k / 2 === 1 ? '' : k / 2}sqrt(${m})`};
  return {tex: `\\frac{${k === 1 ? '' : k}\\sqrt{${m}}}{2}`, plain: `${k === 1 ? '' : k}sqrt(${m})/2`};
}

// Integer triangles with a 60° or 120° angle opposite c, and Heronian triangles (integer area)
const EIS = [];
for (let a = 1; a <= 24; a++) for (let b = a + 1; b <= 24; b++) {
  for (const [ang, sg] of [[60, -1], [120, 1]]) {
    const c2 = a * a + b * b + sg * a * b, c = Math.round(Math.sqrt(c2));
    if (c * c === c2 && gcd(gcd(a, b), c) === 1) EIS.push([a, b, c, ang]);
  }
}
const HERON = [];
for (let a = 3; a <= 26; a++) for (let b = a; b <= 26; b++) for (let c = b; c < a + b && c <= 26; c++) {
  const p = a + b + c;
  if (p % 2) continue;
  const s = p / 2, K2 = s * (s - a) * (s - b) * (s - c), K = Math.round(Math.sqrt(K2));
  if (K * K === K2 && K > 0) HERON.push([a, b, c, K]);
}

/** Triangle with BC = a on the x-axis from B = (0, 0), AB = c, AC = b: [A, B, C] scaled to width w. */
function triSides(a, b, c, w = 5.4) {
  const x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x)), k = w / Math.max(a, Math.abs(x) + 0.01, Math.abs(a - x));
  return [[r3(x * k), r3(y * k)], [0, 0], [r3(a * k), 0]];
}
function triFig(V, labels, names = ['A', 'B', 'C'], extra = []) {
  const [A, B, C] = V;
  const xs = V.map(p => p[0]), ys = V.map(p => p[1]);
  const items = [{poly: V, color: 'blue', fill: true}, ...extra];
  const sides = [[B, C, 's'], [C, A, 'ne'], [A, B, 'nw']];
  labels.forEach((t, i) => { if (t) items.push({label: mid(sides[i][0], sides[i][1]), text: t, anchor: sides[i][2], color: t === '$x$' ? 'pink' : 'white'}); });
  items.push(pt(names[0], A, 'n'), pt(names[1], B, 'sw'), pt(names[2], C, 'se'));
  return {view: [r3(Math.min(...xs) - 1.2), r3(Math.max(...xs) + 1.2), r3(Math.min(...ys) - 0.9), r3(Math.max(...ys) + 0.9)], equal: true, items};
}

// Video coordinates
const SQ = {view: [-4, 4, -4, 4], equal: true};
const AR = {C: [-2.5, -2], B: [2.5, -2]};
const apex = th => [r3(AR.C[0] + 3.4 * Math.cos(rad(th))), r3(AR.C[1] + 3.4 * Math.sin(rad(th)))];
const Pc = deg => [r3(3 * Math.cos(rad(deg))), r3(3 * Math.sin(rad(deg)))];
const BIS = triSides(10, 9, 6, 6).map(([x, y]) => [r3(x - 3), r3(y - 2)]);
const BIS_D = lerp(BIS[1], BIS[2], 0.4);

export default {
  id: 'ge-trig',
  title: 'Triangles: trigonometry, the sine and cosine rules',
  unit: 'geometry',
  tier: 'advanced',
  requires: ['ge-similarity'],
  contests: ['UKMT Senior', 'AMC 12', 'AIME', 'Euclid'],
  summary: 'Solve triangles exactly: the special angles, ½ab sin C, the sine and cosine rules, Heron\'s formula, angle bisectors and medians.',

  learn: {
    intro: 'Contest trigonometry is exact trigonometry. Without a calculator you live on the angles $30^\\circ$, $45^\\circ$, $60^\\circ$ and their partners, and on rules that relate sides to sides: the cosine rule, Heron\'s formula, the angle bisector theorem and Stewart\'s theorem. Answers come out as integers, fractions and surds such as $4\\sqrt{3}$.',
    sections: [
      {
        title: 'Exact values',
        body: [
          'Two triangles give every exact value. Half a square: a $45^\\circ$-$45^\\circ$-$90^\\circ$ triangle with sides $1 : 1 : \\sqrt{2}$. Half an equilateral triangle: a $30^\\circ$-$60^\\circ$-$90^\\circ$ triangle with sides $1 : \\sqrt{3} : 2$.',
          'So $\\sin 30^\\circ = \\frac{1}{2}$, $\\sin 45^\\circ = \\frac{\\sqrt{2}}{2}$, $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$, with the cosines in the reverse order, and $\\tan 30^\\circ = \\frac{1}{\\sqrt{3}}$, $\\tan 45^\\circ = 1$, $\\tan 60^\\circ = \\sqrt{3}$.',
          'For obtuse angles, $\\sin(180^\\circ - \\theta) = \\sin\\theta$ and $\\cos(180^\\circ - \\theta) = -\\cos\\theta$. So $\\sin 150^\\circ = \\frac{1}{2}$ and $\\cos 120^\\circ = -\\frac{1}{2}$.'
        ],
        formula: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\sin 45^\\circ = \\tfrac{\\sqrt{2}}{2}, \\quad \\sin 60^\\circ = \\tfrac{\\sqrt{3}}{2}'
      },
      {
        title: 'Area and the sine rule',
        body: [
          'With sides $a$, $b$ and the angle $C$ between them, the height onto $a$ is $b \\sin C$, so the area is $\\frac{1}{2}ab\\sin C$. The same area written three ways gives $\\frac{\\sin A}{a} = \\frac{\\sin B}{b} = \\frac{\\sin C}{c}$.',
          'The common ratio has a meaning: $\\frac{a}{\\sin A} = 2R$, where $R$ is the circumradius. Slide $A$ round the circle (the angle does not change) until $BA$ is a diameter; then the triangle is right-angled and $a = 2R\\sin A$.',
          'Combining the two: area $= \\frac{abc}{4R}$, which finds $R$ from the sides once you know the area.'
        ],
        formula: '\\text{area} = \\tfrac{1}{2}ab\\sin C, \\quad \\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C} = 2R'
      },
      {
        title: 'The cosine rule',
        body: [
          'For any triangle, $c^2 = a^2 + b^2 - 2ab\\cos C$. With $C = 90^\\circ$ it is Pythagoras; the correction term says how far the angle is from a right angle.',
          'Two special cases come up constantly: with $C = 60^\\circ$, $c^2 = a^2 + b^2 - ab$, and with $C = 120^\\circ$, $c^2 = a^2 + b^2 + ab$. Triangles such as $(3, 5, 7)$ and $(5, 7, 8)$ have whole-number sides and a $120^\\circ$ or $60^\\circ$ angle.',
          'Run it backwards to find an angle from three sides: $\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$. The largest angle is obtuse exactly when $c^2 > a^2 + b^2$.'
        ],
        formula: 'c^2 = a^2 + b^2 - 2ab\\cos C'
      },
      {
        title: 'Heron\'s formula',
        body: [
          'With semiperimeter $s = \\frac{a + b + c}{2}$, the area is $\\sqrt{s(s - a)(s - b)(s - c)}$. It needs no angles at all.',
          'The favourite contest triangle is $13, 14, 15$: $s = 21$ and the area is $\\sqrt{21 \\cdot 8 \\cdot 7 \\cdot 6} = 84$. From the area you get the altitudes ($12$ onto the side $14$), the inradius $r = \\frac{\\text{area}}{s} = 4$ and the circumradius $R = \\frac{abc}{4 \\times \\text{area}} = \\frac{65}{8}$.'
        ],
        formula: '\\text{area} = \\sqrt{s(s - a)(s - b)(s - c)}'
      },
      {
        title: 'Angle bisectors, Stewart and medians',
        body: [
          '**Angle bisector theorem.** If the bisector of angle $A$ meets $BC$ at $D$, then $\\frac{BD}{DC} = \\frac{AB}{AC}$. The two triangles $ABD$ and $ACD$ have the same height from $A$ and the same angle at $A$, so comparing their areas gives the ratio.',
          '**Stewart\'s theorem.** For a cevian $AD = d$ with $BD = m$, $DC = n$ and $BC = a = m + n$: $b^2 m + c^2 n = a(d^2 + mn)$. It follows from the cosine rule at $D$ in the two small triangles, since the angles at $D$ are supplementary.',
          'Two special cases: the **median** has $m_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}$ (Apollonius), and the **angle bisector** has $d^2 = bc - mn$.'
        ],
        formula: '\\frac{BD}{DC} = \\frac{AB}{AC}, \\quad b^2 m + c^2 n = a(d^2 + mn)'
      }
    ],
    keyFacts: [
      {label: 'Special triangles', tex: '1 : 1 : \\sqrt{2}, \\quad 1 : \\sqrt{3} : 2'},
      {label: 'Area', tex: '\\tfrac{1}{2}ab\\sin C = \\tfrac{abc}{4R}'},
      {label: 'Sine rule', tex: '\\frac{a}{\\sin A} = 2R'},
      {label: 'Cosine rule', tex: 'c^2 = a^2 + b^2 - 2ab\\cos C'},
      {label: 'Heron', tex: '\\sqrt{s(s - a)(s - b)(s - c)}'},
      {label: 'Angle bisector', tex: '\\frac{BD}{DC} = \\frac{AB}{AC}'},
      {label: 'Median', tex: 'm_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}'}
    ]
  },

  examples: [
    {
      title: 'Area from two sides and an angle',
      level: 1,
      question: 'Find the area of a triangle with sides $6$ and $8$ and an angle of $150^\\circ$ between them.',
      steps: [
        {text: 'The two given sides enclose the given angle, so the formula $\\frac{1}{2}ab\\sin C$ applies directly.'},
        {text: '$\\sin 150^\\circ = \\sin 30^\\circ = \\frac{1}{2}$, because supplementary angles have equal sines.', tex: '\\tfrac{1}{2} \\times 6 \\times 8 \\times \\tfrac{1}{2} = 12'}
      ],
      answer: '$12$'
    },
    {
      title: 'The cosine rule at 60°',
      level: 2,
      question: 'Two sides of a triangle are $5$ and $8$, and the angle between them is $60^\\circ$. Find the third side.',
      steps: [
        {text: 'Two sides and the included angle: the cosine rule gives the side opposite the angle.', tex: 'c^2 = 5^2 + 8^2 - 2 \\times 5 \\times 8 \\cos 60^\\circ'},
        {text: '$\\cos 60^\\circ = \\frac{1}{2}$, so the correction term is just $5 \\times 8$.', tex: 'c^2 = 25 + 64 - 40 = 49'},
        {text: 'Take the positive square root.', tex: 'c = 7'}
      ],
      answer: '$7$'
    },
    {
      title: 'Heron and friends',
      level: 2,
      question: 'A triangle has sides $13$, $14$ and $15$. Find its area, the altitude to the side $14$, and its circumradius.',
      steps: [
        {text: 'The semiperimeter is $s = 21$. Heron needs $s$ and the three differences $8$, $7$, $6$.', tex: '\\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056} = 84'},
        {text: 'Area is half base times height, with base $14$.', tex: 'h = \\frac{2 \\times 84}{14} = 12'},
        {text: 'Area also equals $\\frac{abc}{4R}$ (combine $\\frac{1}{2}ab \\sin C$ with $c = 2R\\sin C$).', tex: 'R = \\frac{13 \\times 14 \\times 15}{4 \\times 84} = \\frac{65}{8}'}
      ],
      answer: 'Area $84$, altitude $12$, $R = \\tfrac{65}{8}$'
    },
    {
      title: 'Bisector and Stewart',
      level: 3,
      question: 'In triangle $ABC$, $AB = 6$, $AC = 9$ and $BC = 10$. The bisector of angle $A$ meets $BC$ at $D$. Find $BD$ and $AD$.',
      steps: [
        {text: 'The angle bisector theorem splits $BC$ in the ratio of the adjacent sides.', tex: '\\frac{BD}{DC} = \\frac{6}{9} = \\frac{2}{3} \\;\\Rightarrow\\; BD = 4, \\; DC = 6'},
        {text: 'Stewart\'s theorem with $b = 9$, $c = 6$, $m = BD = 4$, $n = DC = 6$.', tex: '81 \\times 4 + 36 \\times 6 = 10(AD^2 + 24)'},
        {text: 'So $540 = 10AD^2 + 240$. Check with the bisector shortcut $AD^2 = bc - mn = 54 - 24$.', tex: 'AD^2 = 30, \\quad AD = \\sqrt{30}'}
      ],
      answer: '$BD = 4$, $AD = \\sqrt{30}$'
    }
  ],

  mistakes: [
    {
      wrong: 'With sides $3$, $5$ and an angle of $120^\\circ$ between them, $c^2 = 9 + 25 - 15 = 19$.',
      right: '$\\cos 120^\\circ = -\\frac{1}{2}$, so $c^2 = 9 + 25 + 15 = 49$ and $c = 7$.',
      why: 'An obtuse angle has a negative cosine, so the correction term is added: the side opposite an obtuse angle is longer than Pythagoras would give.'
    },
    {
      wrong: 'Area $= \\frac{1}{2} \\times AB \\times BC \\times \\sin A$.',
      right: 'Use the angle between the two sides: $\\frac{1}{2} \\times AB \\times BC \\times \\sin B$.',
      why: 'The height onto $BC$ is $AB \\sin B$. The angle must be the one the two sides enclose.'
    },
    {
      wrong: 'The bisector from $A$ meets $BC$ at $D$, so $\\frac{BD}{DC} = \\frac{AC}{AB}$.',
      right: '$\\frac{BD}{DC} = \\frac{AB}{AC}$: each piece goes with the side next to it.',
      why: 'Test it: the longer side $AB$ makes the larger triangle $ABD$, so $BD$ is the longer piece.'
    },
    {
      wrong: 'For sides $5$, $6$, $7$: $s = 18$ in Heron\'s formula.',
      right: '$s$ is the **semi**perimeter, $9$, so the area is $\\sqrt{9 \\times 4 \\times 3 \\times 2} = 6\\sqrt{6}$.',
      why: 'With the full perimeter the factors $s - a$ are far too big, and the answer is not even close.'
    }
  ],

  questions: [
    {
      id: 'q-exact', level: 1, calc: false,
      prompt: 'Find the exact value of $\\sin 60^\\circ \\cos 30^\\circ + \\sin^2 45^\\circ$.',
      answer: {type: 'number', value: 1.25, exact: '5/4'},
      hint: 'Write each value as a fraction or surd first.',
      solution: ['$\\sin 60^\\circ = \\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$, so their product is $\\frac{3}{4}$.', '$\\sin^2 45^\\circ = \\left(\\frac{\\sqrt{2}}{2}\\right)^2 = \\frac{1}{2}$.', 'Total: $\\frac{3}{4} + \\frac{1}{2} = \\frac{5}{4}$.']
    },
    {
      id: 'q-306090', level: 1, calc: false,
      prompt: 'A right-angled triangle has a $30^\\circ$ angle and hypotenuse $10$. Find the side opposite the $60^\\circ$ angle.',
      figure: {view: [-1.2, 6.3, -0.9, 3.7], equal: true, items: [{poly: [[0, 0], [5.196, 0], [0, 3]], color: 'blue', fill: true}, {angle: [[5.196, 0], [0, 0], [0, 3]], right: true, color: 'muted'},
        {angle: [[0, 3], [5.196, 0], [0, 0]], label: '$30^\\circ$', color: 'yellow'}, {angle: [[0, 0], [0, 3], [5.196, 0]], label: '$60^\\circ$', color: 'yellow'},
        {label: [2.6, 1.5], text: '$10$', anchor: 'ne'}, {label: [2.6, 0], text: '$x$', anchor: 's', color: 'pink'}]},
      answer: {type: 'expr', value: '5sqrt(3)', vars: []},
      hint: 'A $30$-$60$-$90$ triangle has sides in the ratio $1 : \\sqrt{3} : 2$.',
      solution: ['The sides are in the ratio $1 : \\sqrt{3} : 2$ (short leg opposite $30^\\circ$, long leg opposite $60^\\circ$).', 'The hypotenuse is $10 = 2 \\times 5$, so the long leg is $5\\sqrt{3}$.']
    },
    {
      id: 'q-area-sin', level: 1, calc: false,
      prompt: 'Find the area of a triangle with sides $8$ and $9$ and an angle of $150^\\circ$ between them.',
      answer: {type: 'number', value: 18},
      hint: '$\\sin 150^\\circ = \\sin 30^\\circ$.',
      solution: ['Area $= \\frac{1}{2} \\times 8 \\times 9 \\times \\sin 150^\\circ$.', '$\\sin 150^\\circ = \\frac{1}{2}$, so the area is $\\frac{1}{2} \\times 72 \\times \\frac{1}{2} = 18$.']
    },
    {
      id: 'q-sine-R', level: 1, calc: false,
      prompt: 'In triangle $ABC$, $BC = 9$ and $\\angle A = 30^\\circ$. Find the radius of the circle through $A$, $B$ and $C$.',
      answer: {type: 'number', value: 9},
      hint: 'The extended sine rule: $\\frac{a}{\\sin A} = 2R$.',
      solution: ['$2R = \\frac{BC}{\\sin A} = \\frac{9}{1/2} = 18$.', 'So $R = 9$.']
    },
    {
      id: 'q-cos60', level: 1, calc: false,
      prompt: 'Two sides of a triangle are $3$ and $8$, and the angle between them is $60^\\circ$. Find the third side.',
      figure: (() => { const V = [[r3(3 * 0.6 * Math.cos(rad(60))), r3(3 * 0.6 * Math.sin(rad(60)))], [0, 0], [4.8, 0]]; return triFig(V, ['$8$', '$x$', '$3$'], ['A', 'B', 'C'], [{angle: [[4.8, 0], [0, 0], V[0]], label: '$60^\\circ$', color: 'yellow'}]); })(),
      answer: {type: 'number', value: 7},
      hint: 'Cosine rule, with $\\cos 60^\\circ = \\frac{1}{2}$.',
      solution: ['$x^2 = 3^2 + 8^2 - 2 \\times 3 \\times 8 \\times \\frac{1}{2} = 9 + 64 - 24 = 49$.', '$x = 7$.']
    },
    {
      id: 'q-cos120', level: 2, calc: false,
      prompt: 'Two sides of a triangle are $3$ and $5$, and the angle between them is $120^\\circ$. Find the third side.',
      answer: {type: 'number', value: 7},
      hint: '$\\cos 120^\\circ$ is negative.',
      solution: ['$c^2 = 3^2 + 5^2 - 2 \\times 3 \\times 5 \\times \\cos 120^\\circ$, and $\\cos 120^\\circ = -\\frac{1}{2}$.', '$c^2 = 9 + 25 + 15 = 49$, so $c = 7$.']
    },
    {
      id: 'q-heron', level: 2, calc: false,
      prompt: 'Find the area of a triangle with sides $9$, $10$ and $17$.',
      answer: {type: 'number', value: 36},
      hint: 'Heron\'s formula. The semiperimeter is a whole number.',
      solution: ['$s = \\frac{9 + 10 + 17}{2} = 18$, and $s - a$, $s - b$, $s - c$ are $9$, $8$, $1$.', 'Area $= \\sqrt{18 \\times 9 \\times 8 \\times 1} = \\sqrt{1296} = 36$.']
    },
    {
      id: 'q-angle-sides', level: 2, calc: false,
      prompt: 'A triangle has sides $5$, $7$ and $8$. Find, in degrees, the angle opposite the side of length $7$.',
      answer: {type: 'number', value: 60, unit: '°'},
      hint: 'Rearrange the cosine rule to find $\\cos$ of the angle.',
      solution: ['$\\cos\\theta = \\frac{5^2 + 8^2 - 7^2}{2 \\times 5 \\times 8} = \\frac{40}{80} = \\frac{1}{2}$.', 'So $\\theta = 60^\\circ$.']
    },
    {
      id: 'q-bisector', level: 2, calc: false,
      prompt: 'In triangle $ABC$, $AB = 12$, $AC = 8$ and $BC = 15$. The bisector of angle $A$ meets $BC$ at $D$. Find $BD$.',
      figure: (() => { const V = triSides(15, 8, 12); const D = lerp(V[1], V[2], 9 / 15); return triFig(V, ['', '$8$', '$12$'], ['A', 'B', 'C'], [{seg: [V[0], D], color: 'orange'}, pt('D', D, 's')]); })(),
      answer: {type: 'number', value: 9},
      hint: 'The bisector splits $BC$ in the ratio $AB : AC$.',
      solution: ['$BD : DC = AB : AC = 12 : 8 = 3 : 2$.', '$BD = \\frac{3}{5} \\times 15 = 9$.']
    },
    {
      id: 'q-median', level: 2, calc: false,
      prompt: 'In triangle $ABC$, $AB = 7$, $AC = 9$ and $BC = 8$. Find the length of the median from $A$.',
      answer: {type: 'number', value: 7},
      hint: 'Apollonius: $m_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}$.',
      solution: ['$m_a^2 = \\frac{2 \\times 81 + 2 \\times 49 - 64}{4} = \\frac{196}{4} = 49$.', 'So the median is $7$.']
    },
    {
      id: 'q-sine-rule', level: 2, calc: false,
      prompt: 'In triangle $ABC$, $\\angle A = 45^\\circ$, $\\angle B = 60^\\circ$ and $BC = 4\\sqrt{2}$. Find $AC$.',
      answer: {type: 'expr', value: '4sqrt(3)', vars: []},
      hint: '$AC$ is opposite $B$ and $BC$ is opposite $A$.',
      solution: ['Sine rule: $\\frac{AC}{\\sin 60^\\circ} = \\frac{BC}{\\sin 45^\\circ}$.', '$AC = 4\\sqrt{2} \\times \\frac{\\sqrt{3}/2}{\\sqrt{2}/2} = 4\\sqrt{3}$.']
    },
    {
      id: 'q-obtuse', level: 2, calc: false,
      prompt: 'A triangle has sides $5$, $12$ and $c$, where $c$ is a whole number. For how many values of $c$ is the triangle obtuse?',
      answer: {type: 'number', value: 6},
      hint: 'The triangle is obtuse when the square of the longest side is more than the sum of the other two squares. Either $12$ or $c$ could be longest.',
      solution: ['The triangle inequality needs $7 < c < 17$.', 'If $c$ is longest, obtuse means $c^2 > 25 + 144 = 169$, so $c = 14, 15, 16$.',
        'If $12$ is longest, obtuse means $144 > 25 + c^2$, so $c^2 < 119$: $c = 8, 9, 10$. That makes $6$ values ($c = 13$ gives a right angle).']
    },
    {
      id: 'q-R-isos', level: 2, calc: false,
      prompt: 'Find the circumradius of a triangle with sides $5$, $5$ and $6$.',
      answer: {type: 'number', value: 25 / 8, exact: '25/8'},
      hint: 'Find the area first, then use area $= \\frac{abc}{4R}$.',
      solution: ['The height onto the side $6$ is $\\sqrt{25 - 9} = 4$, so the area is $12$.', '$R = \\frac{abc}{4 \\times \\text{area}} = \\frac{5 \\times 5 \\times 6}{48} = \\frac{25}{8}$.']
    },
    {
      id: 'q-inradius', level: 3, calc: false,
      prompt: 'Find the radius of the circle inscribed in a triangle with sides $13$, $14$ and $15$.',
      answer: {type: 'number', value: 4},
      hint: 'Area $= rs$.',
      solution: ['Heron: $s = 21$ and the area is $\\sqrt{21 \\times 8 \\times 7 \\times 6} = 84$.', 'The incentre splits the triangle into three triangles of height $r$, so area $= rs$: $r = \\frac{84}{21} = 4$.']
    },
    {
      id: 'q-bisector-len', level: 3, calc: false,
      prompt: 'In triangle $ABC$, $AB = 4$, $AC = 6$ and $BC = 5$. The bisector of angle $A$ meets $BC$ at $D$. Find $AD$.',
      figure: (() => { const V = triSides(5, 6, 4); const D = lerp(V[1], V[2], 0.4); return triFig(V, ['$5$', '$6$', '$4$'], ['A', 'B', 'C'], [{seg: [V[0], D], color: 'orange'}, pt('D', D, 's')]); })(),
      answer: {type: 'expr', value: '3sqrt(2)', vars: []},
      hint: 'Find $BD$ and $DC$, then use Stewart\'s theorem (or $AD^2 = bc - mn$).',
      solution: ['$BD : DC = 4 : 6$, so $BD = 2$ and $DC = 3$.', 'Stewart: $6^2 \\times 2 + 4^2 \\times 3 = 5(AD^2 + 6)$, so $120 = 5AD^2 + 30$ and $AD^2 = 18$.', '$AD = 3\\sqrt{2}$.']
    },
    {
      id: 'q-double-angle', level: 3, calc: false,
      prompt: 'A triangle has sides $4$, $5$ and $6$. Its largest angle is how many times its smallest angle?',
      answer: {type: 'number', value: 2},
      hint: 'Find the cosines of both angles with the cosine rule, then try $\\cos 2\\theta = 2\\cos^2\\theta - 1$.',
      solution: ['Smallest angle (opposite $4$): $\\cos\\alpha = \\frac{25 + 36 - 16}{60} = \\frac{3}{4}$.', 'Largest angle (opposite $6$): $\\cos\\gamma = \\frac{16 + 25 - 36}{40} = \\frac{1}{8}$.',
        '$\\cos 2\\alpha = 2 \\times \\frac{9}{16} - 1 = \\frac{1}{8} = \\cos\\gamma$, and both angles are acute, so $\\gamma = 2\\alpha$.']
    },
    {
      id: 'q-R-60', level: 3, calc: false,
      prompt: 'In triangle $ABC$, $\\angle A = 60^\\circ$, $AB = 8$ and $AC = 5$. Find the radius of its circumcircle.',
      answer: {type: 'expr', value: '7sqrt(3)/3', vars: []},
      hint: 'First find $BC$ with the cosine rule.',
      solution: ['$BC^2 = 64 + 25 - 2 \\times 8 \\times 5 \\times \\frac{1}{2} = 49$, so $BC = 7$.', '$2R = \\frac{BC}{\\sin 60^\\circ} = \\frac{7}{\\sqrt{3}/2} = \\frac{14}{\\sqrt{3}}$.', '$R = \\frac{7}{\\sqrt{3}} = \\frac{7\\sqrt{3}}{3}$.']
    }
  ],

  generators: [
    {
      // Exact values of the special angles
      id: 'g-exact', level: 1,
      make(r) {
        const T = {sin: {30: 0.5, 45: Math.SQRT1_2, 60: Math.sqrt(3) / 2}, cos: {30: Math.sqrt(3) / 2, 45: Math.SQRT1_2, 60: 0.5}, tan: {30: 1 / Math.sqrt(3), 45: 1, 60: Math.sqrt(3)}};
        const fns = ['sin', 'cos', 'tan'], angs = [30, 45, 60];
        const f1 = r.pick(fns), a1 = r.pick(angs), f2 = r.pick(fns), a2 = r.pick(angs);
        const kind = r.pick(['prod', 'sq', 'sqsum', 'ratio']);
        let val, expr;
        if (kind === 'prod') { val = T[f1][a1] * T[f2][a2]; expr = `\\${f1} ${a1}^\\circ \\${f2} ${a2}^\\circ`; }
        else if (kind === 'sq') { val = T[f1][a1] ** 2 + T[f2][a2] ** 2; expr = `\\${f1}^2 ${a1}^\\circ + \\${f2}^2 ${a2}^\\circ`; }
        else if (kind === 'sqsum') { const k = r.int(2, 4); val = k * T[f1][a1] ** 2 - T[f2][a2] ** 2; expr = `${k}\\${f1}^2 ${a1}^\\circ - \\${f2}^2 ${a2}^\\circ`; }
        else { val = T[f1][a1] / T[f2][a2]; expr = `\\dfrac{\\${f1} ${a1}^\\circ}{\\${f2} ${a2}^\\circ}`; }
        const e = exactForm(val) || {tex: '0', plain: '0'};
        const show = (f, a) => ({sin: {30: '\\tfrac{1}{2}', 45: '\\tfrac{\\sqrt{2}}{2}', 60: '\\tfrac{\\sqrt{3}}{2}'}, cos: {30: '\\tfrac{\\sqrt{3}}{2}', 45: '\\tfrac{\\sqrt{2}}{2}', 60: '\\tfrac{1}{2}'}, tan: {30: '\\tfrac{\\sqrt{3}}{3}', 45: '1', 60: '\\sqrt{3}'}})[f][a];
        return {calc: false,
          prompt: `Find the exact value of $${expr}$.`,
          answer: {type: 'expr', value: e.plain, vars: []},
          hint: 'Use the $1 : 1 : \\sqrt{2}$ and $1 : \\sqrt{3} : 2$ triangles to write each value exactly.',
          solution: [`$\\${f1} ${a1}^\\circ = ${show(f1, a1)}$ and $\\${f2} ${a2}^\\circ = ${show(f2, a2)}$.`, `So the value is $${e.tex}$.`]};
      }
    },
    {
      // Area ½ab sin C, exact
      id: 'g-area', level: 1,
      make(r) {
        const C = r.pick([30, 45, 60, 90, 120, 135, 150]);
        const a = r.int(2, 14), b = r.int(2, 14);
        const e = exactForm(0.5 * a * b * SIN[C]);
        const ask = r.pick(['area', 'area', 'side']);
        if (ask === 'side' && (C === 30 || C === 150 || C === 90)) {
          const K = 0.5 * a * b * SIN[C];
          return {calc: false,
            prompt: `A triangle has area $${exactForm(K).tex}$. Two of its sides are $${a}$ and $x$, and the angle between them is $${C}^\\circ$. Find $x$.`,
            answer: {type: 'number', value: b},
            hint: 'Write the area as $\\frac{1}{2}ab\\sin C$ and solve for the unknown side.',
            solution: [`$\\frac{1}{2} \\times ${a} \\times x \\times \\sin ${C}^\\circ = ${exactForm(K).tex}$, with $\\sin ${C}^\\circ = ${SIN_TEX[C]}$.`, `So $x = ${b}$.`]};
        }
        return {calc: false,
          prompt: `Find the exact area of a triangle with sides $${a}$ and $${b}$ and an angle of $${C}^\\circ$ between them.`,
          answer: {type: 'expr', value: e.plain, vars: []},
          hint: 'Area $= \\frac{1}{2}ab\\sin C$. Supplementary angles have equal sines.',
          solution: [`$\\sin ${C}^\\circ = ${SIN_TEX[C]}$.`, `Area $= \\frac{1}{2} \\times ${a} \\times ${b} \\times ${SIN_TEX[C]} = ${e.tex}$.`]};
      }
    },
    {
      // Cosine rule with 60° or 120°: third side, or the angle from three sides
      id: 'g-cosine', level: 2,
      make(r) {
        const [a0, b0, c0, ang] = r.pick(EIS);
        const k = r.int(1, Math.max(1, Math.floor(30 / c0)));
        const [a, b, c] = [a0 * k, b0 * k, c0 * k];
        const [p, q] = r.shuffle([a, b]);
        if (r.chance(0.55)) return {calc: false,
          prompt: `Two sides of a triangle are $${p}$ and $${q}$, and the angle between them is $${ang}^\\circ$. Find the third side.`,
          answer: {type: 'number', value: c},
          hint: `Cosine rule, with $\\cos ${ang}^\\circ = ${ang === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}'}$.`,
          solution: [`$c^2 = ${p}^2 + ${q}^2 ${ang === 60 ? '-' : '+'} ${p} \\times ${q} = ${p * p} + ${q * q} ${ang === 60 ? '-' : '+'} ${p * q} = ${c * c}$.`, `So $c = ${c}$.`]};
        const sides = r.shuffle([a, b, c]);
        return {calc: false,
          prompt: `A triangle has sides $${sides[0]}$, $${sides[1]}$ and $${sides[2]}$. Find, in degrees, the angle opposite the side of length $${c}$.`,
          answer: {type: 'number', value: ang, unit: '°'},
          hint: 'Rearrange the cosine rule: $\\cos C = \\frac{a^2 + b^2 - c^2}{2ab}$.',
          solution: [`$\\cos\\theta = \\frac{${a * a} + ${b * b} - ${c * c}}{2 \\times ${a} \\times ${b}} = \\frac{${a * a + b * b - c * c}}{${2 * a * b}} = ${ang === 60 ? '\\frac{1}{2}' : '-\\frac{1}{2}'}$.`, `So $\\theta = ${ang}^\\circ$.`]};
      }
    },
    {
      // Heron's formula and what follows from the area
      id: 'g-heron', level: 2,
      make(r) {
        const [a, b, c, K] = r.pick(HERON);
        const s = (a + b + c) / 2;
        const kind = r.pick(['area', 'area', 'r', 'h', 'R']);
        const sides = `$${a}$, $${b}$ and $${c}$`;
        const base = [`$s = ${s}$, so area $= \\sqrt{${s} \\times ${s - a} \\times ${s - b} \\times ${s - c}} = \\sqrt{${K * K}} = ${K}$.`];
        if (kind === 'area') return {calc: false, prompt: `Find the area of a triangle with sides ${sides}.`, answer: {type: 'number', value: K},
          hint: 'Heron\'s formula, with the semiperimeter $s$.', solution: base};
        if (kind === 'r') return {calc: false, prompt: `Find the inradius of a triangle with sides ${sides}.`, answer: {type: 'number', value: K / s, exact: true},
          hint: 'Find the area with Heron, then use area $= rs$.', solution: [...base, `$r = \\frac{\\text{area}}{s} = ${tex.frac(K, s)}$.`]};
        if (kind === 'h') return {calc: false, prompt: `A triangle has sides ${sides}. Find the length of the altitude onto the side of length $${c}$.`, answer: {type: 'number', value: 2 * K / c, exact: true},
          hint: 'Find the area, then use area $= \\frac{1}{2} \\times \\text{base} \\times \\text{height}$.', solution: [...base, `$h = \\frac{2 \\times ${K}}{${c}} = ${tex.frac(2 * K, c)}$.`]};
        return {calc: false, prompt: `Find the circumradius of a triangle with sides ${sides}.`, answer: {type: 'number', value: (a * b * c) / (4 * K), exact: true},
          hint: 'Area $= \\frac{abc}{4R}$.', solution: [...base, `$R = \\frac{${a} \\times ${b} \\times ${c}}{4 \\times ${K}} = ${tex.frac(a * b * c, 4 * K)}$.`]};
      }
    },
    {
      // Sine rule and circumradius with special angles
      id: 'g-sine', level: 2,
      make(r) {
        const pairs = [];
        for (const A of [30, 45, 60, 90, 120, 135, 150]) for (const B of [30, 45, 60, 90, 120, 135]) if (A !== B && A + B < 180) pairs.push([A, B]);
        const [A, B] = r.pick(pairs);
        const a = r.int(2, 12);
        if (r.chance(0.35)) {
          const e = exactForm(a / (2 * SIN[A]));
          return {calc: false, prompt: `In triangle $ABC$, $BC = ${a}$ and $\\angle A = ${A}^\\circ$. Find the circumradius.`,
            answer: {type: 'expr', value: e.plain, vars: []},
            hint: '$\\frac{a}{\\sin A} = 2R$.', solution: [`$2R = \\frac{${a}}{\\sin ${A}^\\circ} = \\frac{${a}}{${SIN_TEX[A]}}$.`, `$R = ${e.tex}$.`]};
        }
        const e = exactForm((a * SIN[B]) / SIN[A]);
        return {calc: false,
          prompt: `In triangle $ABC$, $\\angle A = ${A}^\\circ$, $\\angle B = ${B}^\\circ$ and $BC = ${a}$. Find $AC$.`,
          answer: {type: 'expr', value: e.plain, vars: []},
          hint: '$BC$ is opposite $A$ and $AC$ is opposite $B$. Use the sine rule.',
          solution: [`$\\frac{AC}{\\sin ${B}^\\circ} = \\frac{${a}}{\\sin ${A}^\\circ}$.`, `$AC = ${a} \\times \\frac{${SIN_TEX[B]}}{${SIN_TEX[A]}} = ${e.tex}$.`]};
      }
    },
    {
      // Angle bisector theorem
      id: 'g-bisector', level: 2,
      make(r) {
        let b, c, a;
        for (let i = 0; i < 50; i++) {
          b = r.int(3, 15); c = r.int(3, 15);
          if (b === c) continue;
          const unit = (b + c) / gcd(b, c);
          const k = r.int(1, 3); a = unit * k;
          if (a < b + c && a > Math.abs(b - c)) break;
        }
        if (!(a < b + c && a > Math.abs(b - c)) || b === c) { b = 8; c = 12; a = 15; }
        const BD = (a * c) / (b + c), DC = a - BD;
        const ask = r.pick(['BD', 'DC']);
        const V = triSides(a, b, c), D = lerp(V[1], V[2], BD / a);
        return {calc: false,
          prompt: `In triangle $ABC$, $AB = ${c}$, $AC = ${b}$ and $BC = ${a}$. The bisector of angle $A$ meets $BC$ at $D$. Find $${ask}$.`,
          figure: triFig(V, [`$${a}$`, `$${b}$`, `$${c}$`], ['A', 'B', 'C'], [{seg: [V[0], D], color: 'orange'}, pt('D', D, 's')]),
          answer: {type: 'number', value: ask === 'BD' ? BD : DC},
          hint: 'The bisector cuts $BC$ in the ratio $AB : AC$.',
          solution: [`$BD : DC = AB : AC = ${c} : ${b}$.`, `$${ask} = \\frac{${ask === 'BD' ? c : b}}{${b + c}} \\times ${a} = ${ask === 'BD' ? BD : DC}$.`]};
      }
    },
    {
      // Medians by Apollonius' theorem
      id: 'g-median', level: 3,
      make(r) {
        let a, b, c, N;
        for (let i = 0; i < 80; i++) {
          a = r.int(4, 16); b = r.int(4, 16); c = r.int(4, 16);
          N = 2 * b * b + 2 * c * c - a * a;
          if (a < b + c && b < a + c && c < a + b && N > 0) break;
        }
        const m = rootHalf(N);
        return {calc: false,
          prompt: `In triangle $ABC$, $AB = ${c}$, $AC = ${b}$ and $BC = ${a}$. Find the length of the median from $A$ to the midpoint of $BC$.`,
          answer: {type: 'expr', value: m.plain, vars: []},
          hint: 'Apollonius: $m_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}$.',
          solution: [`$m_a^2 = \\frac{2 \\times ${b * b} + 2 \\times ${c * c} - ${a * a}}{4} = \\frac{${N}}{4}$.`, `$m_a = \\frac{\\sqrt{${N}}}{2} = ${m.tex}$.`]};
      }
    },
    {
      // Length of an angle bisector by Stewart's theorem: d² = bc − mn
      id: 'g-bisector-len', level: 3,
      make(r) {
        let b, c, a, m, n, d2;
        for (let i = 0; i < 80; i++) {
          b = r.int(3, 12); c = r.int(3, 12);
          const u = (b + c) / gcd(b, c); a = u * r.int(1, 2);
          m = (a * c) / (b + c); n = a - m; d2 = b * c - m * n;
          if (b !== c && a < b + c && a > Math.abs(b - c) && Number.isInteger(d2)) break;
        }
        if (!(b !== c && a < b + c && a > Math.abs(b - c) && Number.isInteger(d2))) { b = 6; c = 4; a = 5; m = 2; n = 3; d2 = 18; }
        const d = root(d2);
        return {calc: false,
          prompt: `In triangle $ABC$, $AB = ${c}$, $AC = ${b}$ and $BC = ${a}$. The bisector of angle $A$ meets $BC$ at $D$. Find $AD$.`,
          answer: {type: 'expr', value: d.plain, vars: []},
          hint: 'Find $BD$ and $DC$ with the angle bisector theorem, then use Stewart\'s theorem.',
          solution: [`$BD : DC = ${c} : ${b}$, so $BD = ${m}$ and $DC = ${n}$.`, `Stewart: $${b}^2 \\times ${m} + ${c}^2 \\times ${n} = ${a}(AD^2 + ${m * n})$, which simplifies to $AD^2 = bc - mn = ${b * c} - ${m * n} = ${d2}$.`,
            `$AD = ${d.tex}$.`]};
      }
    },
    {
      // How many whole-number third sides make the triangle obtuse (or acute)?
      id: 'g-obtuse', level: 3,
      make(r) {
        let a = r.int(3, 15), b = r.int(a + 1, 24);
        const want = r.pick(['obtuse', 'acute']);
        const list = [];
        for (let c = b - a + 1; c < a + b; c++) {
          const [x, y, z] = [a, b, c].sort((u, v) => u - v);
          const d = z * z - x * x - y * y;
          if ((want === 'obtuse' && d > 0) || (want === 'acute' && d < 0)) list.push(c);
        }
        const hi = a * a + b * b, lo = b * b - a * a;
        return {calc: false,
          prompt: `A triangle has sides $${a}$, $${b}$ and $c$, where $c$ is a whole number. For how many values of $c$ is the triangle ${want}?`,
          answer: {type: 'number', value: list.length},
          hint: 'The triangle inequality limits $c$. Then compare the square of the longest side with the sum of the other two squares; either $' + b + '$ or $c$ may be the longest.',
          solution: [`The triangle inequality gives $${b - a} < c < ${a + b}$.`,
            `If $c$ is the longest side, the triangle is obtuse when $c^2 > ${hi}$; if $${b}$ is the longest, it is obtuse when $c^2 < ${lo}$. It is acute when neither holds and it is not right-angled.`,
            `The ${want} values are $c = ${list.join(', ') || '\\text{none}'}$: there ${list.length === 1 ? 'is' : 'are'} $${list.length}$.`]};
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Exact values',
        layout: 'split',
        figure: {view: [-0.8, 7.4, -0.8, 4.2], equal: true},
        beats: [
          {say: 'Without a calculator, two triangles give you every exact value. First, half a square: a right isosceles triangle with sides one, one and root two.',
            do: [{title: 'Triangles and trigonometry'},
              {draw: [{poly: [[0, 0], [2.5, 0], [0, 2.5]], color: 'blue', fill: true}, {angle: [[2.5, 0], [0, 0], [0, 2.5]], right: true, color: 'muted'},
                {angle: [[0, 2.5], [2.5, 0], [0, 0]], label: '$45^\\circ$', color: 'yellow'}, {label: [1.25, 0], text: '$1$', anchor: 's'}, {label: [0, 1.25], text: '$1$', anchor: 'w'}, {label: [1.25, 1.25], text: '$\\sqrt{2}$', anchor: 'ne'}]},
              {math: '\\sin 45^\\circ = \\cos 45^\\circ = \\tfrac{\\sqrt{2}}{2}', id: 'e1'}]},
          {say: 'Second, half an equilateral triangle: sides one, root three and two, with angles thirty, sixty and ninety.',
            do: [{draw: [{poly: [[3.6, 0], [6.6, 0], [3.6, 3.464]], color: 'green', fill: true}, {angle: [[6.6, 0], [3.6, 0], [3.6, 3.464]], right: true, color: 'muted'},
              {angle: [[3.6, 3.464], [6.6, 0], [3.6, 0]], label: '$60^\\circ$', color: 'yellow'}, {angle: [[3.6, 0], [3.6, 3.464], [6.6, 0]], label: '$30^\\circ$', color: 'yellow'},
              {label: [5.1, 0], text: '$1$', anchor: 's'}, {label: [3.6, 1.73], text: '$\\sqrt{3}$', anchor: 'w'}, {label: [5.1, 1.73], text: '$2$', anchor: 'ne'}]},
              {math: '\\sin 30^\\circ = \\tfrac{1}{2}, \\quad \\sin 60^\\circ = \\tfrac{\\sqrt{3}}{2}', id: 'e2'}]},
          {say: 'For obtuse angles, the sine of one hundred and eighty minus theta equals the sine of theta, and the cosine changes sign. So the sine of one hundred and fifty is a half, and the cosine of one hundred and twenty is minus a half.',
            do: [{math: '\\sin 150^\\circ = \\tfrac{1}{2}, \\quad \\cos 120^\\circ = -\\tfrac{1}{2}', id: 'e3'}, {box: 'e3'}]}
        ]
      },
      {
        chapter: 'Area',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Take sides a and b with the angle C between them. The height onto a is b times the sine of C.',
            do: [{title: 'Half a b sine C'},
              {draw: [{poly: [AR.C, AR.B, apex(50)], id: 'tri', color: 'blue', fill: true}, {seg: [apex(50), [apex(50)[0], -2]], id: 'ht', color: 'pink', dashed: true},
                {angle: [AR.B, AR.C, apex(50)], id: 'ang', label: '$C$', color: 'yellow'}, pt('C', AR.C, 'sw'), {label: [0, -2], text: '$a$', anchor: 's'}]},
              {math: 'h = b\\sin C, \\quad \\text{area} = \\tfrac{1}{2}ab\\sin C', id: 'a1'}, {box: 'a1'}]},
          {say: 'Open the angle. The area grows until C is a right angle, then shrinks again, and the area at one hundred and fifty degrees equals the area at thirty.',
            do: [...[90, 150].map((th, i) => [{animate: {id: 'tri', to: {poly: [AR.C, AR.B, apex(th)]}, dur: 1.3}, at: 1.4 * i},
              {animate: {id: 'ht', to: {seg: [apex(th), [apex(th)[0], -2]]}, dur: 1.3}, at: 1.4 * i}, {animate: {id: 'ang', to: {angle: [AR.B, AR.C, apex(th)]}, dur: 1.3}, at: 1.4 * i}]).flat()]},
          {say: 'Example. Sides six and eight with one hundred and fifty degrees between them: half of forty eight times a half, which is twelve.',
            do: [{math: '\\tfrac{1}{2} \\times 6 \\times 8 \\times \\sin 150^\\circ = 12', id: 'a2'}]}
        ]
      },
      {
        chapter: 'The sine rule',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Write the area three ways and divide by half a b c. You get the sine rule: each side over the sine of its opposite angle is the same.',
            do: [{title: 'The sine rule'}, {math: '\\frac{a}{\\sin A} = \\frac{b}{\\sin B} = \\frac{c}{\\sin C}', id: 's1'}]},
          {say: 'That common value is the diameter of the circumcircle. Here is a triangle in its circle. Slide A round the arc: angle A does not change.',
            do: [{draw: [{circle: [[0, 0], 3], color: 'white'}, {seg: [Pc(220), Pc(320)], color: 'orange'}, pt('B', Pc(220), 'sw'), pt('C', Pc(320), 'se'),
              {poly: [Pc(220), Pc(110), Pc(320)], open: true, id: 'arms', color: 'blue'}, {point: Pc(110), id: 'A', color: 'white', label: '$A$', anchor: 'n'},
              {angle: [Pc(220), Pc(110), Pc(320)], id: 'aA', color: 'yellow'}]},
              {animate: {id: 'arms', to: {poly: [Pc(220), Pc(40), Pc(320)]}, dur: 1.6}, at: 1.2}, {animate: {id: 'A', to: {point: Pc(40)}, dur: 1.6}, at: 1.2},
              {animate: {id: 'aA', to: {angle: [Pc(220), Pc(40), Pc(320)]}, dur: 1.6}, at: 1.2}]},
          {say: 'Stop when B A is a diameter. Now the angle at C is ninety degrees, so B C is the diameter times the sine of A.',
            do: [{draw: [{seg: [Pc(220), Pc(40)], color: 'pink'}, {angle: [Pc(220), Pc(320), Pc(40)], right: true, color: 'muted'}, {point: [0, 0], color: 'white'}]},
              {math: 'a = 2R\\sin A \\;\\Rightarrow\\; \\frac{a}{\\sin A} = 2R', id: 's2'}, {box: 's2'}]},
          {say: 'So if B C is nine and angle A is thirty degrees, two R is nine divided by a half, eighteen, and R is nine.',
            do: [{math: '2R = \\frac{9}{\\sin 30^\\circ} = 18 \\Rightarrow R = 9', id: 's3'}]}
        ]
      },
      {
        chapter: 'The cosine rule',
        layout: 'board',
        beats: [
          {say: 'The cosine rule extends Pythagoras to any triangle: c squared equals a squared plus b squared, minus two a b cos C.',
            do: [{title: 'The cosine rule'}, {math: 'c^2 = a^2 + b^2 - 2ab\\cos C', id: 'c1'}, {box: 'c1'}]},
          {say: 'At sixty degrees the cosine is a half, so the correction is just a b. Sides five and eight at sixty degrees give twenty five plus sixty four minus forty: forty nine. The third side is seven.',
            do: [{math: '60^\\circ: \\; c^2 = 25 + 64 - 40 = 49, \\; c = 7', id: 'c2'}]},
          {say: 'At one hundred and twenty degrees the cosine is minus a half, so you add a b instead. Three and five give nine plus twenty five plus fifteen, which is forty nine again.',
            do: [{math: '120^\\circ: \\; c^2 = 9 + 25 + 15 = 49, \\; c = 7', id: 'c3'}]},
          {say: 'Backwards, it finds an angle from three sides. For sides five, seven and eight, the angle opposite seven has cosine forty over eighty, a half. So it is sixty degrees.',
            do: [{math: '\\cos\\theta = \\frac{25 + 64 - 49}{80} = \\frac{1}{2} \\Rightarrow \\theta = 60^\\circ', id: 'c4'}]},
          {say: 'And the largest angle is obtuse exactly when the longest side squared is more than the sum of the other two squares.',
            do: [{text: 'Obtuse $\\iff c^2 > a^2 + b^2$ for the longest side $c$.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Heron\'s formula',
        layout: 'board',
        beats: [
          {say: 'Heron\'s formula finds the area from the three sides alone. Let s be half the perimeter.',
            do: [{title: 'Heron\'s formula'}, {math: '\\text{area} = \\sqrt{s(s - a)(s - b)(s - c)}', id: 'h1'}, {box: 'h1'}]},
          {say: 'The contest favourite is thirteen, fourteen, fifteen. Then s is twenty one, and the area is the square root of twenty one times eight times seven times six: eighty four.',
            do: [{math: '\\sqrt{21 \\times 8 \\times 7 \\times 6} = \\sqrt{7056} = 84', id: 'h2'}]},
          {say: 'From the area you get everything else. The inradius is area over s, four. The circumradius is a b c over four times the area, sixty five eighths.',
            do: [{math: 'r = \\frac{84}{21} = 4, \\qquad R = \\frac{13 \\cdot 14 \\cdot 15}{4 \\cdot 84} = \\frac{65}{8}', id: 'h3'}]},
          {say: 'Your turn. Find the area of the triangle with sides nine, ten and seventeen.',
            do: [{try: 'Area of the triangle with sides $9$, $10$, $17$.', seconds: 9}]},
          {say: 'Here s is eighteen, and the differences are nine, eight and one. Eighteen times nine times eight is twelve hundred and ninety six, which is thirty six squared.',
            do: [{answer: '$\\sqrt{18 \\times 9 \\times 8 \\times 1} = 36$'}]}
        ]
      },
      {
        chapter: 'Bisectors and medians',
        layout: 'split',
        figure: {view: [-3.6, 3.6, -2.8, 3.6], equal: true},
        beats: [
          {say: 'Triangle A B C has A B six, A C nine and B C ten. The bisector of angle A meets B C at D.',
            do: [{title: 'Angle bisectors and Stewart'},
              {draw: [{poly: BIS, color: 'blue', fill: true}, pt('A', BIS[0], 'n'), pt('B', BIS[1], 'sw'), pt('C', BIS[2], 'se'),
                {label: mid(BIS[0], BIS[1]), text: '$6$', anchor: 'nw'}, {label: mid(BIS[0], BIS[2]), text: '$9$', anchor: 'ne'}, {seg: [BIS[0], BIS_D], color: 'orange'}, pt('D', BIS_D, 's')]}]},
          {say: 'The angle bisector theorem: D splits B C in the ratio of the neighbouring sides, six to nine. So B D is four and D C is six.',
            do: [{draw: [{label: mid(BIS[1], BIS_D), text: '$4$', anchor: 's'}, {label: mid(BIS_D, BIS[2]), text: '$6$', anchor: 's'}]},
              {math: '\\frac{BD}{DC} = \\frac{AB}{AC} = \\frac{2}{3}', id: 'b1'}]},
          {say: 'For the length of A D, use Stewart\'s theorem: b squared m plus c squared n equals a times d squared plus m n.',
            do: [{math: '81 \\cdot 4 + 36 \\cdot 6 = 10(AD^2 + 24)', id: 'b2'}]},
          {say: 'Five hundred and forty equals ten A D squared plus two hundred and forty, so A D squared is thirty, and A D is root thirty.',
            do: [{math: 'AD^2 = 30, \\quad AD = \\sqrt{30}', id: 'b3'}, {box: 'b3'}]},
          {say: 'For a median, Stewart gives Apollonius\' theorem: the median squared is two b squared plus two c squared minus a squared, all over four.',
            do: [{math: 'm_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}', id: 'b4'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. At one hundred and twenty degrees the cosine is negative, so the correction term is added, not subtracted.',
            do: [{title: 'Traps'}, {math: 'c^2 = 9 + 25 - 15 = 19', id: 'x1'}, {strike: 'x1'}, {math: 'c^2 = 9 + 25 + 15 = 49', id: 'x2'}]},
          {say: 'In half a b sine C, the angle must be the one between the two sides you use.',
            do: [{text: 'Area: the angle **between** the two sides.'}]},
          {say: 'And the bisector splits the opposite side in the ratio of the neighbouring sides: B D over D C equals A B over A C, not the other way round.',
            do: [{math: '\\frac{BD}{DC} = \\frac{AB}{AC}', id: 'x3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Exact values come from the one one root two and the one root three two triangles. Area is half a b sine C.',
            do: [{title: 'Recap'}, {list: ['$1 : 1 : \\sqrt{2}$ and $1 : \\sqrt{3} : 2$', 'Area $= \\frac{1}{2}ab\\sin C$']}]},
          {say: 'The sine rule says a over sine A is two R. The cosine rule is Pythagoras with a correction, and Heron needs only the sides.',
            do: [{list: ['$\\frac{a}{\\sin A} = 2R$; $c^2 = a^2 + b^2 - 2ab\\cos C$', 'Heron: $\\sqrt{s(s - a)(s - b)(s - c)}$']}]},
          {say: 'Bisectors split sides in the ratio of the neighbours, and Stewart finds cevian lengths. Now try the practice questions.',
            do: [{list: ['$\\frac{BD}{DC} = \\frac{AB}{AC}$; Stewart and Apollonius']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
