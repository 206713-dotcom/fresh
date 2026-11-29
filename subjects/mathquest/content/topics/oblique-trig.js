// Sine rule, cosine rule and triangle area (0580 E6.5, 0607 E7.5): lengths and angles in any triangle, the
// ambiguous case and obtuse angles, and area = 1/2 ab sin C. Right-angled trigonometry (E6.4) and 3D work
// (E6.6) belong to other topics. Bearings appear only as a way of stating an angle between two directions.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const UNITS = ['cm', 'cm', 'm', 'mm'];
const rad = d => d * Math.PI / 180;
const sinD = d => Math.sin(rad(d));
const cosD = d => Math.cos(rad(d));
const acosD = x => Math.acos(x) * 180 / Math.PI;
const asinD = x => Math.asin(x) * 180 / Math.PI;
/** Calculator display: truncated (not rounded) to d decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.trunc(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal place${spec.dp === 1 ? '' : 's'}`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
const near = x => Math.abs(x - Math.round(x)) < 0.002;

/**
 * Triangle ABC from its side lengths (a opposite A, and so on): B at the origin, C along the x-axis.
 * k scales; mirror / down flip the picture so figures vary.
 */
function geo(a, b, c, {k = 1, mirror = false, down = false} = {}) {
  const x = (a * a + c * c - b * b) / (2 * a), y = Math.sqrt(Math.max(0, c * c - x * x));
  const f = ([px, py]) => [(mirror ? -px : px) * k, (down ? -py : py) * k];
  const P = {B: f([0, 0]), C: f([a, 0]), A: f([x, y])};
  const cen = [(P.A[0] + P.B[0] + P.C[0]) / 3, (P.A[1] + P.B[1] + P.C[1]) / 3];
  const xs = Object.values(P).map(p => p[0]), ys = Object.values(P).map(p => p[1]);
  return {P, cen, a, b, c, view: [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)]};
}
const compass = (dx, dy) => ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'][((Math.round(Math.atan2(dy, dx) * 4 / Math.PI) % 8) + 8) % 8];
const outward = (g, p) => compass(p[0] - g.cen[0], p[1] - g.cen[1]);
const SIDE = {a: ['B', 'C'], b: ['C', 'A'], c: ['A', 'B']};
const mid = (g, s) => { const [u, v] = SIDE[s]; return [(g.P[u][0] + g.P[v][0]) / 2, (g.P[u][1] + g.P[v][1]) / 2]; };
const vert = (g, V, color = 'white') => ({point: g.P[V], label: `$${V}$`, anchor: outward(g, g.P[V]), color});
const sideLab = (g, s, text, color = 'white', extra = {}) => ({label: mid(g, s), text, anchor: outward(g, mid(g, s)), color, ...extra});
const arc = (g, V, text, color = 'yellow', right = false, bare = false) => {
  const [p, q] = ['A', 'B', 'C'].filter(v => v !== V).map(v => g.P[v]), o = g.P[V];
  const cross = (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
  return {angle: cross >= 0 ? [p, o, q] : [q, o, p], ...(right ? {right: true} : bare ? {} : {label: text}), color};
};
/** Side label nudged d units perpendicular to the edge, away from the triangle (for the video figures). */
const sideOff = (g, s, text, color = 'white', d = 0.5) => {
  const [u, v] = SIDE[s], m = mid(g, s), ex = g.P[v][0] - g.P[u][0], ey = g.P[v][1] - g.P[u][1], len = Math.hypot(ex, ey);
  let nx = -ey / len, ny = ex / len;
  if (nx * (m[0] - g.cen[0]) + ny * (m[1] - g.cen[1]) < 0) { nx = -nx; ny = -ny; }
  return {label: [m[0] + nx * d, m[1] + ny * d], text, anchor: compass(nx, ny), color};
};
/** Angle marked without its own label, plus a label r units inside the corner along the bisector. */
const arcIn = (g, V, text, color = 'yellow', r = 2) => {
  const o = g.P[V], [p, q] = ['A', 'B', 'C'].filter(v => v !== V).map(v => g.P[v]);
  const u = [p[0] - o[0], p[1] - o[1]], w = [q[0] - o[0], q[1] - o[1]], lu = Math.hypot(...u), lw = Math.hypot(...w);
  const bx = u[0] / lu + w[0] / lw, by = u[1] / lu + w[1] / lw, lb = Math.hypot(bx, by);
  return [arc(g, V, '', color, false, true), {label: [o[0] + bx / lb * r, o[1] + by / lb * r], text, color}];
};
const body = (g, color = 'blue') => ({poly: [g.P.A, g.P.B, g.P.C], color, fill: true});

/**
 * Practice-card triangle, scaled to at most 6 across and 3.6 up. lab = TeX side labels {a, b, c};
 * ang = TeX angle labels {A, B, C}; the label equal to `unknown` is pink.
 */
function triFig(a, b, c, {lab = {}, ang = {}, unknown = '', mirror = false, down = false} = {}) {
  const g0 = geo(a, b, c), W = g0.view[1] - g0.view[0], H = g0.view[3] - g0.view[2];
  const k = Math.min(6 / W, 3.6 / H);
  const g = geo(a, b, c, {k, mirror, down});
  const col = t => (t === unknown ? 'pink' : 'white');
  const items = [body(g), ...['A', 'B', 'C'].map(V => vert(g, V))];
  for (const s of ['a', 'b', 'c']) if (lab[s]) items.push(sideLab(g, s, lab[s], col(lab[s])));
  for (const V of ['A', 'B', 'C']) if (ang[V]) items.push(arc(g, V, ang[V], ang[V] === unknown ? 'pink' : 'yellow'));
  const [x0, x1, y0, y1] = g.view;
  return {view: [x0 - 1.5, x1 + 1.5, y0 - 1.2, y1 + 1.2], equal: true, items};
}

/** Triangle from two sides and the included angle C (degrees): [a, b, c]. */
const sas = (a, b, C) => [a, b, Math.sqrt(a * a + b * b - 2 * a * b * cosD(C))];
/** Triangle from angles A, B and side a (opposite A): [a, b, c]. */
const asa = (A, B, a) => [a, a * sinD(B) / sinD(A), a * sinD(A + B) / sinD(A)];

const FRACT = (n, d) => `\\dfrac{${n}}{${d}}`;

export default {
  id: 'oblique-trig',
  title: 'Sine rule, cosine rule and triangle area',
  unit: 'trigonometry',
  tier: 'extended',
  requires: ['right-trig', 'trig-curves'],
  syllabus: {'0580': ['E6.5'], '0607': ['E7.5']},
  summary: 'Use the sine rule, the cosine rule and $\\frac{1}{2}ab\\sin C$ to find sides, angles and areas of any triangle, including obtuse ones.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Surveyors cannot measure straight across a lake, and sailors cannot measure straight between two ships. What they can measure is a couple of lengths and an angle, and these rules turn that into the missing distance. They work in every triangle, not just right-angled ones.',
    sections: [
      {
        title: 'Labelling and choosing a rule',
        body: [
          'Name the angles with capital letters $A$, $B$, $C$. Each side gets the small letter of the angle **opposite** it: side $a$ faces angle $A$, side $b$ faces angle $B$, side $c$ faces angle $C$. Opposite means across the triangle, not touching.',
          'Which rule you need depends on what you are given. A side and its opposite angle in the data: **sine rule**. Two sides and the angle between them, or all three sides: **cosine rule**. Two sides and the angle between them also give the **area**.',
          'Check the angle sum too: the three angles of every triangle add up to $180^\\circ$, so two angles give the third.'
        ],
        tip: 'Before you start, write down which sides and angles you know and which you want. The pairing tells you the rule.'
      },
      {
        title: 'The sine rule',
        body: [
          'Drop a perpendicular of height $h$ from $A$ to side $BC$. It makes two right-angled triangles, so $h = c\\sin B$ and also $h = b\\sin C$. Hence $c\\sin B = b\\sin C$, which rearranges to $\\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}$. The same argument works for the third pair.',
          'Every side divided by the sine of its **opposite** angle gives the same number. To find a side, put the unknown on the top; to find an angle, put the unknown angle on top by writing the rule the other way up: $\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b}$.',
          '**Ambiguous case.** An angle between $0^\\circ$ and $180^\\circ$ is not fixed by its sine: $\\sin 30^\\circ = \\sin 150^\\circ = 0.5$. So when you find an angle with the sine rule, the calculator gives the acute value $\\theta$ and the obtuse value $180^\\circ - \\theta$ may fit as well. It fits only if the angle sum stays below $180^\\circ$. If the question says the angle is obtuse, use $180^\\circ - \\theta$.'
        ],
        formula: '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}',
        tip: 'The sine rule needs a known pair: a side and its own opposite angle. If you do not have a pair, use the cosine rule.'
      },
      {
        title: 'The cosine rule',
        body: [
          'For two sides and the angle **between** them, the third side is given by $a^2 = b^2 + c^2 - 2bc\\cos A$. It is Pythagoras with a correction: if $A = 90^\\circ$ then $\\cos A = 0$ and the correction vanishes.',
          'Work out $2bc\\cos A$ as one product, then subtract it from $b^2 + c^2$. Do not subtract first.',
          'With all three sides, rearrange to find an angle: $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$. A **negative** cosine means an **obtuse** angle. Inverse cosine gives only one angle between $0^\\circ$ and $180^\\circ$, so there is no ambiguity here.'
        ],
        formula: 'a^2 = b^2 + c^2 - 2bc\\cos A',
        tip: 'Finding an angle? Find the largest angle first with the cosine rule (opposite the longest side). The other two are then acute and the sine rule is safe.'
      },
      {
        title: 'The area of a triangle',
        body: [
          'Half base times height still works. The height is $b\\sin C$ (the same right-angled triangle as before), so $\\text{area} = \\tfrac{1}{2}ab\\sin C$.',
          'The angle $C$ must be the angle **between** sides $a$ and $b$. For $a = 11$ cm, $b = 8$ cm and $C = 40^\\circ$, the area is $\\tfrac{1}{2} \\times 11 \\times 8 \\times \\sin 40^\\circ = 28.3$ cm².'
        ],
        formula: '\\text{Area} = \\tfrac{1}{2}ab\\sin C',
        tip: 'Obtuse angles work in the area formula too: $\\sin 150^\\circ = 0.5$, the same as $\\sin 30^\\circ$.'
      }
    ],
    keyFacts: [
      {label: 'Sine rule (lengths)', tex: '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B} = \\dfrac{c}{\\sin C}'},
      {label: 'Sine rule (angles)', tex: '\\dfrac{\\sin A}{a} = \\dfrac{\\sin B}{b} = \\dfrac{\\sin C}{c}'},
      {label: 'Cosine rule (a side)', tex: 'a^2 = b^2 + c^2 - 2bc\\cos A'},
      {label: 'Cosine rule (an angle)', tex: '\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}'},
      {label: 'Area of any triangle ($C$ between $a$ and $b$)', tex: '\\text{Area} = \\tfrac{1}{2}ab\\sin C'},
      {label: 'Ambiguous case: two angles share a sine', tex: '\\sin\\theta = \\sin(180^\\circ - \\theta)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The sine rule for a side',
      level: 1,
      question: 'In triangle $ABC$, $A = 40^\\circ$, $B = 65^\\circ$ and $a = 8$ cm. Find $b$, correct to 1 decimal place.',
      steps: [
        {text: 'We know $a$ and $A$ (a matching pair) and want $b$, whose opposite angle $B$ is also known, so the sine rule applies.', tex: '\\dfrac{b}{\\sin 65^\\circ} = \\dfrac{8}{\\sin 40^\\circ}'},
        {text: 'The unknown is already on top. Multiply both sides by $\\sin 65^\\circ$ to leave $b$ on its own.', tex: 'b = \\dfrac{8 \\times \\sin 65^\\circ}{\\sin 40^\\circ}'},
        {text: 'Use degree mode on the calculator, and round only at the end.', tex: 'b = 11.279\\ldots \\approx 11.3 \\text{ cm}'},
        {text: 'Sense check: the larger angle $65^\\circ$ faces the longer side, so $b$ should be longer than $a = 8$. It is.'}
      ],
      answer: '$11.3$ cm (1 d.p.)'
    },
    {
      title: 'The cosine rule for a side',
      level: 2,
      question: 'In triangle $ABC$, $a = 7$ cm, $b = 9$ cm and angle $C = 55^\\circ$. Find $c$, correct to 3 significant figures.',
      steps: [
        {text: 'Two sides and the angle **between** them are known, and there is no side and opposite angle pair, so use the cosine rule for the side opposite $C$.', tex: 'c^2 = a^2 + b^2 - 2ab\\cos C'},
        {text: 'Substitute. Treat $2ab\\cos C$ as one product.', tex: 'c^2 = 7^2 + 9^2 - 2 \\times 7 \\times 9 \\times \\cos 55^\\circ'},
        {text: 'Do the multiplication before the subtraction: $126\\cos 55^\\circ = 72.27\\ldots$', tex: 'c^2 = 130 - 72.27\\ldots = 57.729\\ldots'},
        {text: 'Square root to turn $c^2$ back into a length.', tex: 'c = \\sqrt{57.729\\ldots} = 7.598\\ldots \\approx 7.60 \\text{ cm}'}
      ],
      answer: '$7.60$ cm (3 s.f.)'
    },
    {
      title: 'Exam-style: an obtuse angle and the area',
      level: 3,
      question: 'A triangular garden $PQR$ has sides $PQ = 6$ m, $QR = 9$ m and $PR = 11$ m. (a) Find angle $PQR$. (b) Find the area of the garden. Give both answers to 3 significant figures.',
      steps: [
        {text: 'All three sides are known and there is no angle yet, so we need the cosine rule. Angle $PQR$ is opposite the longest side $PR$, so it is the largest angle.', tex: '\\cos Q = \\dfrac{6^2 + 9^2 - 11^2}{2 \\times 6 \\times 9}'},
        {text: 'Work out the top and bottom separately.', tex: '\\cos Q = \\dfrac{36 + 81 - 121}{108} = \\dfrac{-4}{108}'},
        {text: 'The cosine is negative, so the angle is obtuse. Inverse cosine gives the one angle in range.', tex: 'Q = \\cos^{-1}\\left(-\\tfrac{4}{108}\\right) = 92.12\\ldots^\\circ \\approx 92.1^\\circ'},
        {text: 'For the area we need two sides and the angle between them. $PQ$ and $QR$ meet at $Q$, exactly the angle we found. Use the unrounded value from your calculator.', tex: '\\text{Area} = \\tfrac{1}{2} \\times 6 \\times 9 \\times \\sin 92.12\\ldots^\\circ'},
        {text: 'Calculate and round.', tex: '\\text{Area} = 26.98\\ldots \\approx 27.0 \\text{ m}^2'}
      ],
      answer: '(a) $92.1^\\circ$ (b) $27.0$ m²'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Pairing a side with the wrong angle: $\\dfrac{b}{\\sin A} = \\dfrac{a}{\\sin B}$.',
      right: 'Each side goes with its **opposite** angle: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$.',
      why: 'The rule comes from a shared height $h = c\\sin B = b\\sin C$: a side pairs with the angle across from it. Test with $a = 8$, $A = 40^\\circ$, $B = 65^\\circ$: the correct pairing gives $b = 11.3$, the wrong one gives $b = 5.7$, shorter than $a$ even though it faces the larger angle.'
    },
    {
      wrong: 'Subtracting before multiplying in the cosine rule: $c^2 = (7^2 + 9^2 - 2 \\times 7 \\times 9)\\cos 55^\\circ = 4 \\times 0.574$.',
      right: '$c^2 = 7^2 + 9^2 - (2 \\times 7 \\times 9 \\times \\cos 55^\\circ) = 130 - 72.27\\ldots = 57.73\\ldots$',
      why: 'The cosine multiplies only the product $2ab$, not the whole expression. The rule is $b^2 + c^2$ **minus** one term. If your answer is smaller than the difference of the two sides, suspect this slip.'
    },
    {
      wrong: 'Using the area formula with an angle that is not between the two sides: sides $a$ and $b$ with angle $A$.',
      right: 'Use the angle between them: $\\tfrac{1}{2}ab\\sin C$ (or $\\tfrac{1}{2}bc\\sin A$, $\\tfrac{1}{2}ac\\sin B$).',
      why: 'The height of the triangle is a side times the sine of the angle it makes with the base. Only the included angle gives that height.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: true,
      prompt: 'In triangle $ABC$, $a = 10$ cm, $A = 30^\\circ$ and $B = 45^\\circ$. Find $b$, correct to 1 decimal place.',
      figure: triFig(...asa(30, 45, 10), {lab: {a: '$10$ cm', b: '$b$'}, ang: {A: '$30^\\circ$', B: '$45^\\circ$'}, unknown: '$b$'}),
      answer: {type: 'number', value: 10 * sinD(45) / sinD(30), dp: 1, unit: 'cm'},
      hint: 'Side $a$ and angle $A$ are a pair, and $b$ pairs with $B$. Write the sine rule with $b$ on top.',
      solution: ['$\\dfrac{b}{\\sin 45^\\circ} = \\dfrac{10}{\\sin 30^\\circ}$', '$b = \\dfrac{10 \\times \\sin 45^\\circ}{\\sin 30^\\circ} = \\dfrac{7.071\\ldots}{0.5} = 14.142\\ldots$', '$b = 14.1$ cm (1 d.p.)']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which of these is the sine rule for triangle $ABC$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$', '$\\dfrac{a}{\\sin B} = \\dfrac{b}{\\sin A}$', '$a\\sin A = b\\sin B$', '$\\dfrac{\\sin a}{A} = \\dfrac{\\sin b}{B}$'], correct: 0,
        why: {1: 'That pairs each side with the angle next to it. Each side goes with its own opposite angle.',
          2: 'The sine rule is a ratio: side divided by sine of the opposite angle, not side times sine.',
          3: 'Sine is a function of an angle, so $\\sin$ goes with the capital angle letter, and sides stay as lengths: $a / \\sin A$.'}},
      hint: 'Side $a$ is opposite angle $A$. Which pairs belong together?',
      solution: ['Side $a$ is opposite angle $A$, and side $b$ is opposite angle $B$.', 'Each side divided by the sine of its opposite angle gives the same value: $\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Two sides of a triangle are $9$ cm and $6$ cm, and the angle between them is $150^\\circ$. Find the area of the triangle. (Use $\\sin 150^\\circ = \\frac{1}{2}$.)',
      figure: triFig(...sas(9, 6, 150), {lab: {a: '$9$ cm', b: '$6$ cm'}, ang: {C: '$150^\\circ$'}}),
      answer: {type: 'number', value: 13.5, unit: 'cm²'},
      hint: 'The angle is between the two given sides, so use half times one side times the other times the sine of that angle.',
      solution: ['$\\text{Area} = \\tfrac{1}{2} \\times 9 \\times 6 \\times \\sin 150^\\circ$', '$= \\tfrac{1}{2} \\times 9 \\times 6 \\times \\tfrac{1}{2} = 13.5$ cm²']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'In triangle $ABC$, $a = 5$ cm, $b = 8$ cm and angle $C = 60^\\circ$. Find $c$. (Use $\\cos 60^\\circ = \\frac{1}{2}$.)',
      figure: triFig(...sas(5, 8, 60), {lab: {a: '$5$ cm', b: '$8$ cm', c: '$c$'}, ang: {C: '$60^\\circ$'}, unknown: '$c$'}),
      answer: {type: 'number', value: 7, unit: 'cm'},
      hint: 'Two sides and the angle between them: use the cosine rule for the side opposite $C$.',
      solution: ['$c^2 = 5^2 + 8^2 - 2 \\times 5 \\times 8 \\times \\cos 60^\\circ$', '$c^2 = 25 + 64 - 80 \\times \\tfrac{1}{2} = 49$', '$c = \\sqrt{49} = 7$ cm']
    },
    {
      id: 'q5', level: 1, calc: true,
      prompt: 'In triangle $ABC$, $A = 50^\\circ$, $B = 70^\\circ$ and $a = 9$ cm. Find $b$, correct to 3 significant figures.',
      answer: {type: 'number', value: 9 * sinD(70) / sinD(50), sf: 3, unit: 'cm'},
      hint: 'Side $a$ and angle $A$ are a known pair. Put $b$ on top: $\\dfrac{b}{\\sin B} = \\dfrac{a}{\\sin A}$.',
      solution: ['$\\dfrac{b}{\\sin 70^\\circ} = \\dfrac{9}{\\sin 50^\\circ}$', '$b = \\dfrac{9 \\times \\sin 70^\\circ}{\\sin 50^\\circ} = 11.04\\ldots$', '$b = 11.0$ cm (3 s.f.)']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'In triangle $ABC$, $a = 7$ cm, $b = 9$ cm and angle $C = 55^\\circ$. Find $c$, correct to 3 significant figures.',
      figure: triFig(...sas(7, 9, 55), {lab: {a: '$7$ cm', b: '$9$ cm', c: '$c$'}, ang: {C: '$55^\\circ$'}, unknown: '$c$', mirror: true}),
      answer: {type: 'number', value: Math.sqrt(130 - 126 * cosD(55)), sf: 3, unit: 'cm'},
      hint: 'Two sides and the angle between them: cosine rule. Multiply out $2ab\\cos C$ before you subtract.',
      solution: ['$c^2 = 7^2 + 9^2 - 2 \\times 7 \\times 9 \\times \\cos 55^\\circ$', '$c^2 = 130 - 72.27\\ldots = 57.729\\ldots$', '$c = \\sqrt{57.729\\ldots} = 7.598\\ldots$', '$c = 7.60$ cm (3 s.f.)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'A triangle has sides $7$ cm, $8$ cm and $10$ cm. Find the angle opposite the $10$ cm side, correct to 1 decimal place.',
      figure: triFig(7, 8, 10, {lab: {a: '$7$ cm', b: '$8$ cm', c: '$10$ cm'}, ang: {C: '$\\theta$'}, unknown: '$\\theta$', down: true}),
      answer: {type: 'number', value: acosD(13 / 112), dp: 1, unit: '°'},
      hint: 'All three sides are known, so use the rearranged cosine rule, with the $10$ cm side as the one on its own at the top.',
      solution: ['$\\cos\\theta = \\dfrac{7^2 + 8^2 - 10^2}{2 \\times 7 \\times 8} = \\dfrac{13}{112}$', '$\\theta = \\cos^{-1}\\left(\\dfrac{13}{112}\\right) = 83.33\\ldots^\\circ$', '$\\theta = 83.3^\\circ$ (1 d.p.)']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'In triangle $ABC$, $a = 10$ cm, $b = 7$ cm and $A = 50^\\circ$. Find angle $B$, correct to 1 decimal place.',
      figure: triFig(...(() => { const B = asinD(7 * sinD(50) / 10); return asa(50, B, 10); })(), {lab: {a: '$10$ cm', b: '$7$ cm'}, ang: {A: '$50^\\circ$', B: '$B$'}, unknown: '$B$'}),
      answer: {type: 'number', value: asinD(7 * sinD(50) / 10), dp: 1, unit: '°'},
      hint: 'You know a pair ($a$ and $A$) and $b$. Write the angle version of the sine rule with the unknown on top.',
      solution: ['$\\dfrac{\\sin B}{7} = \\dfrac{\\sin 50^\\circ}{10}$', '$\\sin B = \\dfrac{7 \\times \\sin 50^\\circ}{10} = 0.5362\\ldots$', '$B = \\sin^{-1}(0.5362\\ldots) = 32.4^\\circ$ (1 d.p.)', 'Side $b$ is shorter than $a$, so $B$ is smaller than $A$: the obtuse value cannot fit.']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'In triangle $ABC$, $A = 30^\\circ$, $a = 5$ cm and $b = 8$ cm. The sine rule gives $\\sin B = 0.8$. How many different triangles fit this information?',
      answer: {type: 'mcq', choices: ['Two: $B = 53.1^\\circ$ or $B = 126.9^\\circ$', 'One: $B = 53.1^\\circ$ only', 'One: $B = 126.9^\\circ$ only', 'None: the triangle cannot exist'], correct: 0,
        why: {1: 'The obtuse angle $126.9^\\circ$ also has sine $0.8$, and $30^\\circ + 126.9^\\circ = 156.9^\\circ$ is below $180^\\circ$, so it fits as well.',
          2: 'The calculator gives only the acute value, but $180^\\circ - 53.1^\\circ = 126.9^\\circ$ has the same sine and $30^\\circ + 126.9^\\circ < 180^\\circ$.',
          3: '$\\sin B = 0.8$ is less than $1$, so angles with that sine exist, and both fit with $30^\\circ$.'}},
      hint: 'Find the acute angle with sine $0.8$. Then find the other angle in $0^\\circ$ to $180^\\circ$ with the same sine, and check each against the angle sum.',
      solution: ['$B = \\sin^{-1}(0.8) = 53.1^\\circ$ (acute value).', 'The other angle with sine $0.8$ is $180^\\circ - 53.1^\\circ = 126.9^\\circ$.', 'Angle sums: $30^\\circ + 53.1^\\circ = 83.1^\\circ$ and $30^\\circ + 126.9^\\circ = 156.9^\\circ$, both below $180^\\circ$.', 'So two triangles fit.']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'Two sides of a triangle are $8$ cm and $11$ cm, and the angle between them is $40^\\circ$. Find the area, correct to 3 significant figures.',
      figure: triFig(...sas(11, 8, 40), {lab: {a: '$11$ cm', b: '$8$ cm'}, ang: {C: '$40^\\circ$'}, down: true}),
      answer: {type: 'number', value: 0.5 * 8 * 11 * sinD(40), sf: 3, unit: 'cm²'},
      hint: 'The $40^\\circ$ angle is between the two given sides, so the area is half the product of the sides times the sine of that angle.',
      solution: ['$\\text{Area} = \\tfrac{1}{2} \\times 8 \\times 11 \\times \\sin 40^\\circ$', '$= 44 \\times 0.6427\\ldots = 28.28\\ldots$', '$\\text{Area} = 28.3$ cm² (3 s.f.)']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'Two straight paths leave a campsite at an angle of $70^\\circ$ to each other. Hut $A$ is $4.2$ km along one path and hut $B$ is $6.5$ km along the other. Find the straight-line distance between the huts, correct to 3 significant figures.',
      figure: {view: [-1, 8, -1, 7], equal: true, items: [
        {poly: [[0, 0], [4.2, 0], [6.5 * cosD(70) + 0, 6.5 * sinD(70)]], color: 'blue', fill: true},
        {point: [0, 0], label: 'Camp', anchor: 'sw', color: 'white'}, {point: [4.2, 0], label: '$A$', anchor: 'se', color: 'white'}, {point: [6.5 * cosD(70), 6.5 * sinD(70)], label: '$B$', anchor: 'n', color: 'white'},
        {label: [2.1, -0.5], text: '$4.2$ km', anchor: 's', color: 'white'}, {label: [0.5, 3.4], text: '$6.5$ km', anchor: 'nw', color: 'white'},
        {angle: [[4.2, 0], [0, 0], [6.5 * cosD(70), 6.5 * sinD(70)]], label: '$70^\\circ$', color: 'yellow'},
        {seg: [[4.2, 0], [6.5 * cosD(70), 6.5 * sinD(70)]], color: 'pink', dashed: true}]},
      answer: {type: 'number', value: Math.sqrt(4.2 ** 2 + 6.5 ** 2 - 2 * 4.2 * 6.5 * cosD(70)), sf: 3, unit: 'km'},
      hint: 'Sketch the triangle: the campsite is the corner, and the $70^\\circ$ angle is between the two known sides.',
      solution: ['$d^2 = 4.2^2 + 6.5^2 - 2 \\times 4.2 \\times 6.5 \\times \\cos 70^\\circ$', '$d^2 = 17.64 + 42.25 - 18.67\\ldots = 41.22\\ldots$', '$d = \\sqrt{41.22\\ldots} = 6.419\\ldots$', '$d = 6.42$ km (3 s.f.)']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'A triangle has sides $6$ cm, $8$ cm and $12$ cm. Find its largest angle, correct to 1 decimal place.',
      figure: triFig(6, 8, 12, {lab: {a: '$6$ cm', b: '$8$ cm', c: '$12$ cm'}, ang: {C: '$\\theta$'}, unknown: '$\\theta$', mirror: true}),
      answer: {type: 'number', value: acosD(-44 / 96), dp: 1, unit: '°'},
      hint: 'The largest angle is opposite the longest side. After substituting, expect the cosine to be negative: what does that tell you about the angle?',
      solution: ['The largest angle is opposite $12$ cm.', '$\\cos\\theta = \\dfrac{6^2 + 8^2 - 12^2}{2 \\times 6 \\times 8} = \\dfrac{-44}{96} = -0.4583\\ldots$', '$\\theta = \\cos^{-1}(-0.4583\\ldots) = 117.27\\ldots^\\circ$', '$\\theta = 117.3^\\circ$ (1 d.p.), obtuse, as the negative cosine showed.']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'In triangle $ABC$, $AB = 9$ cm, angle $A = 48^\\circ$ and angle $B = 67^\\circ$. Calculate the area of the triangle, correct to 3 significant figures.',
      figure: triFig(...asa(48, 67, 9 * sinD(48) / sinD(65)), {lab: {c: '$9$ cm'}, ang: {A: '$48^\\circ$', B: '$67^\\circ$'}}),
      answer: {type: 'number', value: 0.5 * 9 * (9 * sinD(48) / sinD(65)) * sinD(67), sf: 3, unit: 'cm²'},
      hint: 'You need two sides and the angle between them. Find angle $C$ first, then use the sine rule to get $BC$.',
      solution: ['$C = 180^\\circ - 48^\\circ - 67^\\circ = 65^\\circ$.', '$\\dfrac{BC}{\\sin 48^\\circ} = \\dfrac{9}{\\sin 65^\\circ}$, so $BC = \\dfrac{9\\sin 48^\\circ}{\\sin 65^\\circ} = 7.379\\ldots$ cm.', '$AB$ and $BC$ meet at $B$: $\\text{Area} = \\tfrac{1}{2} \\times 9 \\times 7.379\\ldots \\times \\sin 67^\\circ = 30.57\\ldots$', '$\\text{Area} = 30.6$ cm² (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'Two ships leave port $P$ at the same time. Ship $A$ sails $8$ km on a bearing of $028^\\circ$. Ship $B$ sails $11$ km on a bearing of $112^\\circ$. How far apart are the ships? Give your answer correct to 1 decimal place.',
      answer: {type: 'number', value: Math.sqrt(8 ** 2 + 11 ** 2 - 2 * 8 * 11 * cosD(84)), dp: 1, unit: 'km'},
      hint: 'Both bearings are measured from the same north line, so the angle $APB$ is their difference. Then you have two sides and the angle between them.',
      solution: ['Angle $APB = 112^\\circ - 28^\\circ = 84^\\circ$.', '$AB^2 = 8^2 + 11^2 - 2 \\times 8 \\times 11 \\times \\cos 84^\\circ$', '$AB^2 = 185 - 18.39\\ldots = 166.60\\ldots$', '$AB = 12.907\\ldots = 12.9$ km (1 d.p.)']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'In triangle $ABC$, angle $A = 25^\\circ$, $a = 7$ cm and $b = 12$ cm. Angle $B$ is obtuse. Find angle $B$, correct to 1 decimal place.',
      answer: {type: 'number', value: 180 - asinD(12 * sinD(25) / 7), dp: 1, unit: '°'},
      hint: 'Use the sine rule to find the acute angle with that sine first. The question says $B$ is obtuse, so what is the other angle with the same sine?',
      solution: ['$\\dfrac{\\sin B}{12} = \\dfrac{\\sin 25^\\circ}{7}$, so $\\sin B = \\dfrac{12 \\sin 25^\\circ}{7} = 0.7245\\ldots$', 'The calculator gives the acute angle $46.43\\ldots^\\circ$.', '$B$ is obtuse, so $B = 180^\\circ - 46.43\\ldots^\\circ = 133.57\\ldots^\\circ$.', '$B = 133.6^\\circ$ (1 d.p.). Check: $25^\\circ + 133.6^\\circ < 180^\\circ$, so it fits.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Sine rule for a side, using angle-sum to get the second angle only when needed (two angles + one side given)
      id: 'g-sine-side', level: 1,
      make(r) {
        let A = r.int(30, 80), B = r.int(30, 80);
        while (A === B || A + B > 150) B = r.int(30, 80);
        const known = r.int(6, 20), u = r.pick(UNITS), wantA = r.chance(0.5);
        // wantA: given b and B, find a.
        const [a, b, c] = asa(A, B, known);
        const spec = r.chance(0.5) ? {dp: 1} : {sf: 3};
        const given = wantA ? 'b' : 'a', want = wantA ? 'a' : 'b', gAng = wantA ? B : A, wAng = wantA ? A : B;
        const g = wantA ? [known * sinD(A) / sinD(B), known, known * sinD(A + B) / sinD(B)] : [known, b, c];
        const value = known * sinD(wAng) / sinD(gAng);
        const words = r.chance(0.35);
        return {
          level: 1, calc: true,
          prompt: `In triangle $ABC$, $A = ${A}^\\circ$, $B = ${B}^\\circ$ and $${given} = ${known}$ ${u}. Find $${want}$, correct to ${howRound(spec)}.`,
          ...(words ? {} : {figure: triFig(...g, {lab: {[given]: `$${known}$ ${u}`, [want]: `$${want}$`}, ang: {A: `$${A}^\\circ$`, B: `$${B}^\\circ$`}, unknown: `$${want}$`, mirror: r.chance(0.5), down: r.chance(0.3)})}),
          answer: {type: 'number', value, ...spec, unit: u},
          hint: `Side $${given}$ and its opposite angle are a pair, and $${want}$ pairs with its own opposite angle. Write the sine rule with $${want}$ on top.`,
          solution: [`$\\dfrac{${want}}{\\sin ${wAng}^\\circ} = \\dfrac{${known}}{\\sin ${gAng}^\\circ}$`,
            `$${want} = \\dfrac{${known} \\times \\sin ${wAng}^\\circ}{\\sin ${gAng}^\\circ} = ${calc(value)}$`, `$${want} = ${shown(value, spec)}$ ${u} (${shortRound(spec)})`]
        };
      }
    },
    {
      // Area from two sides and the included angle, using sin 30 = sin 150 = 1/2 (exact, no calculator)
      id: 'g-area-exact', level: 1,
      make(r) {
        const a = 2 * r.int(2, 6), b = 2 * r.int(2, 6), C = r.pick([30, 150]), u = r.pick(UNITS);
        const area = a * b / 4, words = r.chance(0.4);
        return {
          level: 1, calc: false,
          prompt: `A triangle has two sides of $${a}$ ${u} and $${b}$ ${u}, with an angle of $${C}^\\circ$ between them. Find its area. (Use $\\sin ${C}^\\circ = \\frac{1}{2}$.)`,
          ...(words ? {} : {figure: triFig(...sas(a, b, C), {lab: {a: `$${a}$ ${u}`, b: `$${b}$ ${u}`}, ang: {C: `$${C}^\\circ$`}, mirror: r.chance(0.5), down: r.chance(0.3)})}),
          answer: {type: 'number', value: area, unit: `${u}²`},
          hint: 'The angle is between the two given sides, so use half times one side times the other times the sine of the angle.',
          solution: [`$\\text{Area} = \\tfrac{1}{2} \\times ${a} \\times ${b} \\times \\sin ${C}^\\circ$`, `$= \\tfrac{1}{2} \\times ${a * b} \\times \\tfrac{1}{2} = ${tex.num(area)}$ ${u}²`]
        };
      }
    },
    {
      // Cosine rule for a side: two sides and the included angle
      id: 'g-cos-side', level: 2,
      make(r) {
        const a = r.int(4, 14), b = r.int(4, 14), C = r.pick([35, 40, 45, 50, 55, 65, 70, 75, 80, 100, 110, 125, 130]), u = r.pick(UNITS);
        const c2 = a * a + b * b - 2 * a * b * cosD(C), c = Math.sqrt(c2);
        const spec = r.chance(0.5) ? {dp: 1} : {sf: 3}, words = r.chance(0.35);
        return {
          level: 2, calc: true,
          prompt: `In triangle $ABC$, $a = ${a}$ ${u}, $b = ${b}$ ${u} and angle $C = ${C}^\\circ$. Find $c$, correct to ${howRound(spec)}.`,
          ...(words ? {} : {figure: triFig(...sas(a, b, C), {lab: {a: `$${a}$ ${u}`, b: `$${b}$ ${u}`, c: '$c$'}, ang: {C: `$${C}^\\circ$`}, unknown: '$c$', mirror: r.chance(0.5), down: r.chance(0.3)})}),
          answer: {type: 'number', value: c, ...spec, unit: u},
          hint: 'Two sides and the angle between them: use the cosine rule. Work out $2ab\\cos C$ as one product before subtracting.',
          solution: [`$c^2 = ${a}^2 + ${b}^2 - 2 \\times ${a} \\times ${b} \\times \\cos ${C}^\\circ$`, `$c^2 = ${a * a + b * b} - ${2 * a * b}\\cos ${C}^\\circ = ${calc(c2)}$`,
            `$c = \\sqrt{${calc(c2)}} = ${calc(c)}$`, `$c = ${shown(c, spec)}$ ${u} (${shortRound(spec)})`]
        };
      }
    },
    {
      // Cosine rule for an angle: three sides (obtuse angles included)
      id: 'g-cos-angle', level: 2,
      make(r) {
        let a, b, c, T, deg, p, q, s, num, den;
        do {
          [a, b, c] = [r.int(4, 14), r.int(4, 14), r.int(4, 14)];
          T = r.pick(['A', 'B', 'C']);
          const sides = {A: a, B: b, C: c}, others = ['A', 'B', 'C'].filter(v => v !== T);
          s = sides[T]; p = sides[others[0]]; q = sides[others[1]];
          num = p * p + q * q - s * s; den = 2 * p * q;
          deg = Math.abs(num / den) < 1 ? acosD(num / den) : NaN;
        } while (!(a + b > c + 1 && a + c > b + 1 && b + c > a + 1) || !Number.isFinite(deg) || near(deg) || a === b || b === c || a === c);
        const u = r.pick(UNITS), lo = {A: 'a', B: 'b', C: 'c'}, others = ['A', 'B', 'C'].filter(v => v !== T);
        const words = r.chance(0.35), t = '$\\theta$';
        return {
          level: 2, calc: true,
          prompt: `A triangle $ABC$ has sides $a = ${a}$ ${u}, $b = ${b}$ ${u} and $c = ${c}$ ${u}. Find angle $${T}$, correct to 1 decimal place.`,
          ...(words ? {} : {figure: triFig(a, b, c, {lab: {a: `$${a}$ ${u}`, b: `$${b}$ ${u}`, c: `$${c}$ ${u}`}, ang: {[T]: t}, unknown: t, mirror: r.chance(0.5), down: r.chance(0.3)})}),
          answer: {type: 'number', value: deg, dp: 1, unit: '°'},
          hint: `Angle $${T}$ is opposite side $${lo[T]}$, so $${lo[T]}$ goes on its own with the minus sign in the rearranged cosine rule.`,
          solution: [`$\\cos ${T} = \\dfrac{${lo[others[0]]}^2 + ${lo[others[1]]}^2 - ${lo[T]}^2}{2 \\times ${lo[others[0]]} \\times ${lo[others[1]]}}$`,
            `$\\cos ${T} = \\dfrac{${p}^2 + ${q}^2 - ${s}^2}{2 \\times ${p} \\times ${q}} = ${FRACT(num, den)}${num < 0 ? ' = ' + calc(num / den) : ''}$`,
            `$${T} = \\cos^{-1}\\left(${FRACT(num, den)}\\right) = ${calc(deg)}^\\circ$`, `$${T} = ${shown(deg, {dp: 1})}^\\circ$ (1 d.p.)${num < 0 ? ', obtuse because the cosine is negative' : ''}`]
        };
      }
    },
    {
      // Sine rule for an angle when the side opposite the known angle is the longer one (unique acute answer)
      id: 'g-sine-angle', level: 2,
      make(r) {
        const A = r.int(35, 75), a = r.int(8, 20);
        const b = Math.max(3, Math.round(a * r.float(0.45, 0.85, 2)));
        const sB = b * sinD(A) / a, B = asinD(sB), u = r.pick(UNITS), words = r.chance(0.35);
        const g = asa(A, B, a);
        return {
          level: 2, calc: true,
          prompt: `In triangle $ABC$, $a = ${a}$ ${u}, $b = ${b}$ ${u} and $A = ${A}^\\circ$. Find angle $B$, correct to 1 decimal place.`,
          ...(words ? {} : {figure: triFig(...g, {lab: {a: `$${a}$ ${u}`, b: `$${b}$ ${u}`}, ang: {A: `$${A}^\\circ$`, B: '$B$'}, unknown: '$B$', mirror: r.chance(0.5), down: r.chance(0.3)})}),
          answer: {type: 'number', value: B, dp: 1, unit: '°'},
          hint: 'Side $a$ and angle $A$ are a known pair. Use the angle form of the sine rule with the unknown angle on top. Is $b$ shorter than $a$?',
          solution: [`$\\dfrac{\\sin B}{${b}} = \\dfrac{\\sin ${A}^\\circ}{${a}}$`, `$\\sin B = \\dfrac{${b} \\times \\sin ${A}^\\circ}{${a}} = ${calc(sB)}$`,
            `$B = \\sin^{-1}(${calc(sB)}) = ${calc(B)}^\\circ$`, `$B = ${shown(B, {dp: 1})}^\\circ$ (1 d.p.). Side $b$ is shorter than $a$, so $B < A$ and the obtuse value cannot fit.`]
        };
      }
    },
    {
      // Ambiguous case: obtuse angle B stated; find it by the sine rule
      id: 'g-ambiguous', level: 3,
      make(r) {
        const A = r.int(25, 45), b = r.int(10, 20), lowest = Math.ceil(b * sinD(A) + 0.6);
        const a = r.int(lowest, b - 1);
        const sB = b * sinD(A) / a, acute = asinD(sB), B = 180 - acute;
        return {
          level: 3, calc: true,
          prompt: `In triangle $ABC$, angle $A = ${A}^\\circ$, $a = ${a}$ cm and $b = ${b}$ cm. Angle $B$ is obtuse. Find angle $B$, correct to 1 decimal place.`,
          answer: {type: 'number', value: B, dp: 1, unit: '°'},
          hint: 'Use the sine rule to find the acute angle with that sine. The question says $B$ is obtuse, so which other angle has the same sine?',
          solution: [`$\\dfrac{\\sin B}{${b}} = \\dfrac{\\sin ${A}^\\circ}{${a}}$, so $\\sin B = \\dfrac{${b}\\sin ${A}^\\circ}{${a}} = ${calc(sB)}$`,
            `The calculator gives the acute angle $${calc(acute)}^\\circ$.`, `$B$ is obtuse, so $B = 180^\\circ - ${calc(acute)}^\\circ = ${calc(B)}^\\circ$.`,
            `$B = ${shown(B, {dp: 1})}^\\circ$ (1 d.p.). Check: $${A}^\\circ + ${shown(B, {dp: 1})}^\\circ < 180^\\circ$.`]
        };
      }
    },
    {
      // Problems in context: distance (cosine rule), ships on bearings (cosine rule), plot area (1/2 ab sin C)
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['roads', 'ships', 'plot']);
        if (kind === 'roads') {
          const a = r.int(3, 15), b = r.int(3, 15), C = r.pick([35, 40, 50, 55, 65, 70, 75, 80, 100, 110, 130]);
          const c2 = a * a + b * b - 2 * a * b * cosD(C), c = Math.sqrt(c2);
          return {
            level: 3, calc: true,
            prompt: `Two straight roads leave a junction at an angle of $${C}^\\circ$ to each other. Town $P$ is $${a}$ km along one road and town $Q$ is $${b}$ km along the other. Find the straight-line distance $PQ$, correct to 3 significant figures.`,
            answer: {type: 'number', value: c, sf: 3, unit: 'km'},
            hint: 'Sketch the triangle. The junction is the corner, and the given angle is between the two known sides.',
            solution: [`$PQ^2 = ${a}^2 + ${b}^2 - 2 \\times ${a} \\times ${b} \\times \\cos ${C}^\\circ$`, `$PQ^2 = ${a * a + b * b} - ${2 * a * b}\\cos ${C}^\\circ = ${calc(c2)}$`,
              `$PQ = \\sqrt{${calc(c2)}} = ${calc(c)}$`, `$PQ = ${shown(c, {sf: 3})}$ km (3 s.f.)`]
          };
        }
        if (kind === 'ships') {
          const a = r.int(5, 14), b = r.int(5, 14), C = r.pick([34, 42, 52, 68, 76, 84, 98, 112, 126]);
          const b1 = r.int(5, 100), b2 = b1 + C, pad = n => String(n).padStart(3, '0');
          const c2 = a * a + b * b - 2 * a * b * cosD(C), c = Math.sqrt(c2);
          return {
            level: 3, calc: true,
            prompt: `Two ships leave port $P$ at the same time. Ship $A$ sails $${a}$ km on a bearing of $${pad(b1)}^\\circ$. Ship $B$ sails $${b}$ km on a bearing of $${pad(b2)}^\\circ$. How far apart are the ships? Give your answer correct to 1 decimal place.`,
            answer: {type: 'number', value: c, dp: 1, unit: 'km'},
            hint: 'Both bearings are measured from the same north line, so the angle $APB$ is their difference. Then you have two sides and the angle between them.',
            solution: [`Angle $APB = ${b2}^\\circ - ${b1}^\\circ = ${C}^\\circ$.`, `$AB^2 = ${a}^2 + ${b}^2 - 2 \\times ${a} \\times ${b} \\times \\cos ${C}^\\circ = ${calc(c2)}$`,
              `$AB = \\sqrt{${calc(c2)}} = ${calc(c)}$`, `$AB = ${shown(c, {dp: 1})}$ km (1 d.p.)`]
          };
        }
        const a = r.int(12, 60), b = r.int(12, 60), C = r.pick([35, 40, 55, 65, 70, 80, 100, 115, 125, 140]);
        const area = 0.5 * a * b * sinD(C);
        return {
          level: 3, calc: true,
          prompt: `A triangular plot of land has two straight sides of $${a}$ m and $${b}$ m, and the angle between them is $${C}^\\circ$. Find the area of the plot, correct to 3 significant figures.`,
          figure: triFig(...sas(a, b, C), {lab: {a: `$${a}$ m`, b: `$${b}$ m`}, ang: {C: `$${C}^\\circ$`}, mirror: r.chance(0.5), down: r.chance(0.3)}),
          answer: {type: 'number', value: area, sf: 3, unit: 'm²'},
          hint: 'The given angle is between the two given sides, so use half times the product of the sides times the sine of that angle.',
          solution: [`$\\text{Area} = \\tfrac{1}{2} \\times ${a} \\times ${b} \\times \\sin ${C}^\\circ$`, `$= ${tex.num(a * b / 2)} \\times \\sin ${C}^\\circ = ${calc(area)}$`, `$\\text{Area} = ${shown(area, {sf: 3})}$ m² (3 s.f.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: side a and angle A pink, side b and angle B green, side c and angle C yellow; unknowns pink on cards.
  video: {
    scenes: (() => {
      // Lake triangle: CB = 65 m (a), CA = 80 m (b), angle C = 70 degrees, AB = c.
      const lakeC = Math.sqrt(65 * 65 + 80 * 80 - 2 * 65 * 80 * cosD(70));
      const lake = geo(65, 80, lakeC, {k: 1});
      // Sine-rule triangle: A = 40, B = 65, a = 8.
      const sr = geo(...asa(40, 65, 8), {k: 1});
      const srX = sr.P.A[0], srY = sr.P.A[1];
      // Your-turn sine triangle: A = 50, B = 70, a = 9.
      const yt = geo(...asa(50, 70, 9), {k: 1});
      // Area triangle: a = 11, b = 8, C = 40.
      const ar = geo(...sas(11, 8, 40), {k: 1});
      const ar2 = geo(...sas(10, 6, 30), {k: 1});
      // Obtuse triangle: 5, 7, 10 for angles, 6, 9, 11 for the exam scene.
      const ex = geo(6, 9, 11, {k: 1});
      const lbl = (g, p, text, anchor, color = 'white', extra = {}) => ({label: p, text, anchor, color, ...extra});
      return [
        {
          chapter: 'Beyond right angles',
          layout: 'split',
          figure: {view: [-14, 82, -14, 76], equal: true},
          beats: [
            {say: 'Two points, A and B, are on opposite sides of a lake. You cannot measure across the water.',
              do: [{title: 'Beyond right angles'},
                {draw: [{seg: [lake.P.A, lake.P.B], id: 'ab', color: 'pink', dashed: true, label: '$\\Large ?$', anchor: 'n'}, vert(lake, 'A'), vert(lake, 'B')]},
                {text: 'How far is it from $A$ to $B$?'}]},
            {say: 'Stand at a third point, C. A is eighty metres away, B is sixty five, and the angle at C is seventy degrees.',
              do: [{draw: [body(lake, 'blue'), vert(lake, 'C'), sideLab(lake, 'a', '$65$ m'), sideLab(lake, 'b', '$80$ m'), arc(lake, 'C', '$70^\\circ$', 'yellow')]}]},
            {say: 'No right angle here, so Pythagoras and basic trigonometry will not do. We need new tools.',
              do: [{text: 'No right angle: we need new rules.', tone: 'warn'}]},
            {say: 'Each side takes the small letter of the angle opposite it: a faces A, b faces B. The side across the lake is c.',
              do: [{draw: [{seg: [lake.P.A, lake.P.B], id: 'cc', color: 'yellow'}]}, {highlight: 'cc'}, {math: 'a = 65,\\quad b = 80,\\quad C = 70^\\circ', id: 'giv'}, {text: '$a$ faces $A$, $b$ faces $B$, $c$ faces $C$.', tone: 'accent'}]},
            {say: 'A side and its opposite angle: sine rule. Two sides and the angle between, or three sides: cosine rule.',
              do: [{list: ['A side and its opposite angle: **sine rule**', 'Two sides and the angle between: **cosine rule**', 'All three sides: **cosine rule**']}]}
          ]
        },
        {
          chapter: 'Why the sine rule works',
          layout: 'split',
          figure: {view: [-1.6, 10, -1.2, 12.4], equal: true},
          beats: [
            {say: 'Why does it work? Drop a perpendicular from A to the side B C.',
              do: [{title: 'The sine rule'},
                {draw: [body(sr, 'blue'), vert(sr, 'A'), vert(sr, 'B'), vert(sr, 'C'), arc(sr, 'B', '$B$', 'green'), arc(sr, 'C', '$C$', 'yellow')]},
                {draw: [{seg: [sr.P.A, [srX, 0]], id: 'h', color: 'pink', dashed: true, label: '$h$', anchor: 'e', labelAt: 0.5}, {angle: [sr.P.A, [srX, 0], sr.P.C], right: true, color: 'muted'}]}]},
            {say: 'In the left triangle, the height h is side c times sine of angle B.',
              do: [{highlight: 'h'}, {math: 'h = c\\sin \\cgreen{B}', id: 'h1'}]},
            {say: 'In the right triangle, the same height is side b times sine of angle C.',
              do: [{math: 'h = b\\sin \\cyellow{C}', id: 'h2'}]},
            {say: 'Same height, so these are equal. Divide by sine B and sine C.',
              do: [{math: 'c\\sin B = b\\sin C', id: 'h3'}, {math: '\\dfrac{c}{\\sin C} = \\dfrac{b}{\\sin B}', id: 'h4'}]},
            {say: 'Each side over the sine of its opposite angle: the sine rule, for all three pairs.',
              do: [{clear: 'board'}, {math: '\\dfrac{\\cpink{a}}{\\sin \\cpink{A}} = \\dfrac{\\cgreen{b}}{\\sin \\cgreen{B}} = \\dfrac{\\cyellow{c}}{\\sin \\cyellow{C}}', id: 'sine'}, {box: 'sine'}]}
          ]
        },
        {
          chapter: 'Using the sine rule',
          layout: 'split',
          figure: {view: [-1.6, 10, -1.2, 12.4], equal: true},
          beats: [
            {say: 'Angle A is forty degrees, angle B is sixty five, and side a is eight centimetres. Find b.',
              do: [{title: 'Using the sine rule'},
                {draw: [body(sr, 'blue'), vert(sr, 'A'), vert(sr, 'B'), vert(sr, 'C'), ...arcIn(sr, 'A', '$40^\\circ$', 'pink', 3.4), arc(sr, 'B', '$65^\\circ$', 'green'),
                  sideOff(sr, 'a', '$8$ cm'), sideOff(sr, 'b', '$b$', 'pink', 0.6)]}]},
            {say: 'Side a has its opposite angle, and b faces B. So write the sine rule with b on top.',
              do: [{math: '\\dfrac{b}{\\sin 65^\\circ} = \\dfrac{8}{\\sin 40^\\circ}', id: 's1'}]},
            {say: 'Multiply both sides by sine sixty five, to leave b on its own.',
              do: [{math: 'b = \\dfrac{8 \\times \\sin 65^\\circ}{\\sin 40^\\circ}', id: 's2'}]},
            {say: 'On the calculator, in degree mode, b is eleven point two eight. That is eleven point three centimetres.',
              do: [{math: 'b = 11.28\\ldots \\approx 11.3 \\text{ cm}', id: 's3', note: '1 d.p.'}, {box: 's3'}]},
            {say: 'Your turn. A is fifty, B is seventy degrees, and a is nine centimetres. Find b.',
              do: [{clear: 'all'}, {text: '$A = 50^\\circ$, $B = 70^\\circ$, $a = 9$ cm. Find $b$.'},
                {draw: [body(yt, 'blue'), vert(yt, 'A'), vert(yt, 'B'), vert(yt, 'C'), ...arcIn(yt, 'A', '$50^\\circ$', 'pink', 3.2), arc(yt, 'B', '$70^\\circ$', 'green'),
                  sideOff(yt, 'a', '$9$ cm'), sideOff(yt, 'b', '$b$', 'pink', 0.6)]},
                {try: 'Find $b$ to 1 decimal place.', seconds: 9}]},
            {say: 'Nine times sine seventy, over sine fifty. That is eleven point zero, to one decimal place.',
              do: [{answer: '$b = \\dfrac{9\\sin 70^\\circ}{\\sin 50^\\circ} = 11.04\\ldots \\approx 11.0$ cm'}]},
            {say: 'One warning. Sine of thirty and sine of one hundred and fifty are both a half, so an angle found by sine may have a second, obtuse answer. Check the angle sum.',
              do: [{clear: 'all'}, {math: '\\sin 30^\\circ = \\sin 150^\\circ = 0.5', id: 'amb'},
                {draw: [{seg: [[0, 0], [6, 0]], color: 'white'}, {arc: [[0, 0], 1.6, 0, 30], color: 'green', label: '$30^\\circ$', anchor: 'e'}, {arc: [[0, 0], 2.4, 0, 150], color: 'orange', label: '$150^\\circ$', anchor: 'n'},
                  {seg: [[0, 0], [5.2, 3]], color: 'green'}, {seg: [[0, 0], [-5.2, 3]], color: 'orange'}]}, {text: 'Acute $\\theta$ or obtuse $180^\\circ - \\theta$: does the angle sum allow it?', tone: 'warn'}]},
          ]
        },
        {
          chapter: 'The cosine rule',
          layout: 'split',
          figure: {view: [-14, 82, -14, 76], equal: true},
          beats: [
            {say: 'Back to the lake: two sides and the angle between them, no pair for the sine rule. Use the cosine rule.',
              do: [{title: 'The cosine rule'},
                {draw: [body(lake, 'blue'), vert(lake, 'A'), vert(lake, 'B'), vert(lake, 'C'), sideLab(lake, 'a', '$65$ m'), sideLab(lake, 'b', '$80$ m'), arc(lake, 'C', '$70^\\circ$', 'yellow'),
                  {seg: [lake.P.A, lake.P.B], id: 'cc', color: 'pink', label: '$c$', anchor: 'n'}]}]},
            {say: 'It is Pythagoras with a correction. C squared equals a squared plus b squared, minus two a b cosine C.',
              do: [{math: 'c^2 = a^2 + b^2 - 2ab\\cos C', id: 'cr', note: '$C$ is between $a$ and $b$'}]},
            {say: 'Substitute: sixty five squared, plus eighty squared, minus two times sixty five times eighty times cosine seventy.',
              do: [{clear: 'board'}, {math: 'c^2 = 65^2 + 80^2 - 2 \\times 65 \\times 80 \\times \\cos 70^\\circ', id: 'sub'}]},
            {say: 'Multiply the product first, then subtract.',
              do: [{math: '= 10625 - 3557.0\\ldots', id: 'l2'}, {math: '= 7068.0\\ldots', id: 'l3'}]},
            {say: 'Square root: eighty four point one metres across the lake.',
              do: [{math: 'c = \\sqrt{7068.0\\ldots} \\approx 84.1 \\text{ m}', id: 'ans'}, {box: 'ans'}]},
            {say: 'A common slip is to subtract two a b first, then multiply by cosine. That gives a tiny, wrong answer.',
              do: [{clear: 'board'}, {math: '(65^2 + 80^2 - 2 \\times 65 \\times 80)\\cos 70^\\circ', id: 'wr', note: 'wrong: cosine multiplies only $2ab$'}, {strike: 'wr'}]}
          ]
        },
        {
          chapter: 'Finding an angle',
          layout: 'split',
          figure: {view: [-1, 9.4, -1, 7.6], equal: true},
          beats: [
            {say: 'All three sides are known: five, seven and ten. Find the largest angle, C.',
              do: [{title: 'Finding an angle'},
                (() => { const g = geo(5, 7, 10); return {draw: [body(g, 'blue'), vert(g, 'A'), vert(g, 'B'), vert(g, 'C'), sideOff(g, 'a', '$5$', 'white', 0.55), sideOff(g, 'b', '$7$', 'white', 0.55), sideOff(g, 'c', '$10$', 'white', 0.55), arc(g, 'C', '$C$', 'yellow')]}; })()]},
            {say: 'Rearrange the cosine rule to make cosine C the subject.',
              do: [{math: '\\cos C = \\dfrac{a^2 + b^2 - c^2}{2ab}', id: 'cc'}]},
            {say: 'Twenty five plus forty nine minus a hundred, over seventy. That is minus twenty six over seventy.',
              do: [{math: '= \\dfrac{25 + 49 - 100}{70} = \\dfrac{-26}{70}', id: 'cv'}]},
            {say: 'The cosine is negative, so the angle is obtuse. Inverse cosine gives one hundred and eleven point eight degrees.',
              do: [{math: 'C = \\cos^{-1}\\left(\\tfrac{-26}{70}\\right) = 111.8^\\circ', id: 'ans'}, {box: 'ans'}]}
          ]
        },
        {
          chapter: 'Triangle area',
          layout: 'split',
          figure: {view: [-1.6, 12.6, -1.2, 7.6], equal: true},
          beats: [
            {say: 'Take base a, eleven centimetres, with side b of eight and forty degrees between them.',
              do: [{title: 'Triangle area'},
                {draw: [body(ar, 'blue'), vert(ar, 'A'), vert(ar, 'B'), vert(ar, 'C'), sideOff(ar, 'a', '$11$ cm', 'white', 0.6), sideOff(ar, 'b', '$8$ cm', 'white', 0.6), ...arcIn(ar, 'C', '$40^\\circ$', 'yellow', 2.6)]}]},
            {say: 'Drop the height from A. In the little right-angled triangle, the height is b times sine C.',
              do: [{draw: [{seg: [ar.P.A, [ar.P.A[0], 0]], id: 'h', color: 'pink', dashed: true, label: '$h$', anchor: 'w'}, {angle: [ar.P.A, [ar.P.A[0], 0], ar.P.C], right: true, color: 'muted'}]}, {highlight: 'h'}, {math: 'h = b\\sin C', id: 'hh'}]},
            {say: 'So half base times height is half a b sine C. The angle must be between a and b.',
              do: [{math: '\\text{Area} = \\tfrac{1}{2}ah = \\tfrac{1}{2}ab\\sin C', id: 'af', note: '$C$ is between $a$ and $b$'}, {box: 'af'}]},
            {say: 'Here: half times eleven times eight times sine forty. That is twenty eight point three square centimetres.',
              do: [{math: '= \\tfrac{1}{2} \\times 11 \\times 8 \\times \\sin 40^\\circ = 28.3 \\text{ cm}^2', id: 'aa', note: '3 s.f.'}]},
            {say: 'Your turn. Sides six and ten centimetres, thirty degrees between. Find the area.',
              do: [{clear: 'all'}, {text: 'Sides $10$ cm and $6$ cm, angle between them $30^\\circ$.'},
                {draw: [body(ar2, 'blue'), vert(ar2, 'A'), vert(ar2, 'B'), vert(ar2, 'C'), sideOff(ar2, 'a', '$10$ cm', 'white', 0.6), sideOff(ar2, 'b', '$6$ cm', 'white', 0.6), ...arcIn(ar2, 'C', '$30^\\circ$', 'yellow', 3)]},
                {try: 'Find the area.', seconds: 8}]},
            {say: 'Half times six times ten times a half: fifteen square centimetres.',
              do: [{answer: '$\\tfrac{1}{2} \\times 6 \\times 10 \\times \\sin 30^\\circ = 15$ cm²'}]}
          ]
        },
        {
          chapter: 'Exam-style',
          layout: 'split',
          figure: {view: [-1.4, 9.4, -1.4, 10.6], equal: true},
          beats: [
            {say: 'Exam style. Sides six, nine and eleven centimetres. Find the largest angle, then the area.',
              do: [{title: 'Exam-style'},
                {draw: [body(ex, 'blue'), vert(ex, 'A'), vert(ex, 'B'), vert(ex, 'C'), sideLab(ex, 'a', '$6$ cm'), sideLab(ex, 'b', '$9$ cm'), sideLab(ex, 'c', '$11$ cm')]}]},
            {say: 'The largest angle is opposite the longest side, so it is C. Use the rearranged cosine rule.',
              do: [{draw: arc(ex, 'C', '$C$', 'yellow')}, {math: '\\cos C = \\dfrac{6^2 + 9^2 - 11^2}{2 \\times 6 \\times 9}', id: 'e1'}]},
            {say: 'That is minus four over a hundred and eight.',
              do: [{math: '= \\dfrac{-4}{108}', id: 'e2'}]},
            {say: 'Inverse cosine gives ninety two point one degrees. A negative cosine means obtuse, only just here.',
              do: [{math: 'C = 92.1^\\circ', id: 'e3'}, {box: 'e3'}]},
            {say: 'Sides a and b meet at C, so the area is half times six times nine times sine C.',
              do: [{clear: 'board'}, {math: '\\text{Area} = \\tfrac{1}{2} \\times 6 \\times 9 \\times \\sin C', id: 'e4', note: 'use the unrounded angle'}]},
            {say: 'That is twenty seven point zero square centimetres, to three significant figures.',
              do: [{math: '= 27.0 \\text{ cm}^2', id: 'e5', note: '3 s.f.'}, {box: 'e5'}]}
          ]
        },
        {
          chapter: 'Recap',
          layout: 'split',
          figure: {view: [-1.6, 12.6, -1.2, 7.6], equal: true},
          beats: [
            {say: 'To recap. Label each side with the small letter opposite its capital angle.',
              do: [{title: 'Recap'},
                {draw: [body(ar, 'blue'), vert(ar, 'A'), vert(ar, 'B'), vert(ar, 'C'), sideLab(ar, 'a', '$a$', 'pink'), sideLab(ar, 'b', '$b$', 'green'), sideLab(ar, 'c', '$c$', 'yellow'),
                  arc(ar, 'A', '$A$', 'pink'), arc(ar, 'C', '$C$', 'yellow')]}]},
            {say: 'Side and opposite angle: sine rule. Two sides and the angle between, or three sides: cosine rule.',
              do: [{math: '\\dfrac{a}{\\sin A} = \\dfrac{b}{\\sin B}', id: 'r1'}, {math: 'c^2 = a^2 + b^2 - 2ab\\cos C', id: 'r2'}]},
            {say: 'And the area is half a b sine C. Now go and practise.',
              do: [{math: '\\text{Area} = \\tfrac{1}{2}ab\\sin C', id: 'r3'}, {box: 'r3'}]}
          ]
        }
      ];
    })()
  }
};
