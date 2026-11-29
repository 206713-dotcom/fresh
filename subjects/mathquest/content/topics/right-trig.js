// Sine, cosine and tangent (0580 C6.2/E6.2.1–2, 0607 C7.2/E7.2): the three ratios, finding a side or an acute angle
// (to 1 d.p.), 2D problems: ladders, ramps, isosceles triangles, bearings. Elevation/depression (E6.2.4) and 3D are
// Extended (space-trig); exact values are trig-curves; non-right triangles are oblique-trig.
import {tex, roundTo, gcd} from '../../js/gen.js';

const RAD = Math.PI / 180;
const sinD = d => Math.sin(d * RAD), cosD = d => Math.cos(d * RAD), tanD = d => Math.tan(d * RAD);
const UNITS = ['cm', 'cm', 'm', 'mm'];
const LETTERS = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['L', 'M', 'N'], ['X', 'Y', 'Z'], ['D', 'E', 'F']];
const FN = {sin: '\\sin', cos: '\\cos', tan: '\\tan'};
const NAME = {sin: 'sine', cos: 'cosine', tan: 'tangent'};
const AID = {sin: 'SOH', cos: 'CAH', tan: 'TOA'};
const ROLE = {opp: 'opposite side', adj: 'adjacent side', hyp: 'hypotenuse'};
/** Numerator and denominator side of each ratio. */
const PARTS = {sin: ['opp', 'hyp'], cos: ['adj', 'hyp'], tan: ['opp', 'adj']};
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** x rounded as an answer spec asks, with trailing zeros kept (9.20, 14.3, 92). */
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal place${spec.dp === 1 ? '' : 's'}`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
/** True when rounding x as `spec` asks really changes it (so the question tests rounding). */
const needsRound = (x, spec) => Math.abs(Number(shown(x, spec)) - x) > 1e-9;
/** An acute angle for a drawn triangle: 22°–68°, never 30°, 45° or 60° (their ratios are exact). */
const pickAngle = r => { const a = r.int(22, 68); return a % 15 === 0 ? a + r.pick([-2, -1, 1, 2]) : a; };
/** Three-figure bearing: 50 → 050, 60.25… → 060.3 (1 d.p.). */
const bearing3 = (b, dp = 0) => b.toFixed(dp).padStart(dp ? 4 + dp : 3, '0');
const SPEC1 = {dp: 1};

/** Angle arc at V between VA and VC, its label set along the bisector far enough to clear both arms. */
function arcAt(A, V, C, text, color = 'yellow', maxD = Infinity) {
  const u = [A, C].map(p => { const dx = p[0] - V[0], dy = p[1] - V[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; });
  const b = [u[0][0] + u[1][0], u[0][1] + u[1][1]], bl = Math.hypot(...b);
  const d = Math.min(maxD, Math.max(1, 0.42 / Math.sin(Math.acos(u[0][0] * u[1][0] + u[0][1] * u[1][1]) / 2)));
  return [{angle: [A, V, C], color}, ...(text ? [{label: [V[0] + d * b[0] / bl, V[1] + d * b[1] / bl], text, color}] : [])];
}

/** Right-angled triangle to scale (≤ 6 × 4): right angle at O, base to P, up to Q; angle `deg` at P or Q (`at`). */
function trigTri({deg, at = 'base', opp = '', adj = '', hyp = '', mark = '', mirror = false, names = null, unknown = '', markD = Infinity}) {
  const w = at === 'base' ? cosD(deg) : sinD(deg), h = at === 'base' ? sinD(deg) : cosD(deg);
  const k = Math.min(6 / w, 4 / h);
  const W = Math.max(1.6, w * k), H = Math.max(1.6, h * k), s = mirror ? -1 : 1;
  const O = [0, 0], P = [s * W, 0], Q = [0, H];
  const items = [{poly: [O, P, Q], color: 'blue', fill: true}, {angle: [P, O, Q], right: true, color: 'muted'},
    ...(at === 'base' ? arcAt(O, P, Q, mark, 'yellow', markD) : arcAt(O, Q, P, mark, 'yellow', markD))];
  const lab = (pt, text, anchor) => text && items.push({label: pt, text, anchor, color: text === unknown ? 'pink' : 'white'});
  lab([s * W / 2, 0], at === 'base' ? adj : opp, 's');
  lab([0, H / 2], at === 'base' ? opp : adj, mirror ? 'e' : 'w');
  lab([s * W / 2, H / 2], hyp, mirror ? 'nw' : 'ne');
  if (names) {
    items.push({point: O, label: `$${names[0]}$`, anchor: mirror ? 'se' : 'sw', color: 'white'},
      {point: P, label: `$${names[1]}$`, anchor: mirror ? 'sw' : 'se', color: 'white'},
      {point: Q, label: `$${names[2]}$`, anchor: 'n', color: 'white'});
  }
  const x0 = Math.min(0, s * W), x1 = Math.max(0, s * W);
  return {view: [x0 - 1.7, x1 + 1.7, -1.1, H + (names ? 1.1 : 0.9)], equal: true, items};
}

/** A ladder of length L leaning on a wall at angle a to the ground (to scale, 4.8 units long). */
function ladderFig(L, a, {ladder = '', foot = '', height = '', mark = ''}) {
  const k = 4.8 / L, D = L * cosD(a) * k, H = L * sinD(a) * k;
  return {view: [-2.2, Math.max(D + 2.2, 3.6), -0.9, H + 0.9], equal: true, items: [
    {seg: [[0, 0], [0, H + 0.5]], color: 'white'}, {seg: [[-0.6, 0], [D + 1.4, 0]], color: 'white'},
    {seg: [[D, 0], [0, H]], color: 'orange', label: ladder, anchor: 'ne'},
    {angle: [[D, 0], [0, 0], [0, H]], right: true, color: 'muted'},
    ...arcAt([0, 0], [D, 0], [0, H], mark),
    ...(foot ? [{label: [D / 2, 0], text: foot, anchor: 's'}] : []),
    ...(height ? [{label: [0, H / 2], text: height, anchor: 'w', color: 'pink'}] : [])
  ]};
}

/** Bearing sketch: north line at the start, a path drawn 5.6 units long on bearing b, the east leg dashed. */
function bearingFig(b, {path = '', from = 'P'}) {
  const L = 5.6, E = L * sinD(b), N = L * cosD(b), top = Math.max(N, 2.2) + 1.2;
  return {view: [-1.6, E + 1.7, -1, top + 0.8], equal: true, items: [
    {seg: [[0, 0], [0, top]], color: 'white', arrow: true}, {label: [0, top], text: '$N$', anchor: 'n'},
    {seg: [[0, N], [E, N]], color: 'muted', dashed: true}, {angle: [[0, 0], [0, N], [E, N]], right: true, color: 'muted'},
    {seg: [[0, 0], [E, N]], color: 'orange', label: path, anchor: 'se'},
    ...arcAt([0, 1], [0, 0], [E, N], `$${b}^\\circ$`),
    {point: [0, 0], label: `$${from}$`, anchor: 'sw', color: 'white'}
  ]};
}

/** Triangle ABC with AD perpendicular to BC: AB = p at angle a to BC, DC = q (to scale). */
function altFig(p, a, q, {ab = '', dc = '', mark = ''}) {
  const bd = p * cosD(a), ad = p * sinD(a), k = Math.min(6 / (bd + q), 4 / ad);
  const B = [0, 0], D = [bd * k, 0], C = [(bd + q) * k, 0], A = [bd * k, ad * k];
  return {view: [-1.5, C[0] + 1.2, -1.1, A[1] + 1], equal: true, items: [
    {poly: [A, B, C], color: 'blue', fill: true}, {seg: [A, D], color: 'white'},
    {angle: [A, D, C], right: true, color: 'muted'}, ...arcAt(D, B, A, mark),
    {point: A, label: '$A$', anchor: 'n', color: 'white'}, {point: B, label: '$B$', anchor: 'sw', color: 'white'},
    {point: C, label: '$C$', anchor: 'se', color: 'white'}, {point: D, label: '$D$', anchor: 's', color: 'white'},
    ...(ab ? [{label: [A[0] / 2, A[1] / 2], text: ab, anchor: 'nw'}] : []),
    ...(dc ? [{label: [(D[0] + C[0]) / 2, 0], text: dc, anchor: 's'}] : [])
  ]};
}

/** The words for a side given or wanted, relative to the angle a. */
const sideWords = (role, a) => (role === 'hyp' ? 'the hypotenuse' : role === 'opp' ? `the side opposite the $${a}^\\circ$ angle` : `the side adjacent to the $${a}^\\circ$ angle`);

/** A side question: `top` = the unknown is on top of the ratio (multiply, level 1), else on the bottom (divide, level 2). */
function sideQuestion(r, top) {
  const fn = r.pick(['sin', 'cos', 'tan']), a = pickAngle(r);
  const L = r.chance(0.7) ? r.int(4, 25) : r.float(2.5, 15, 1), Ls = tex.num(L);
  const [known, want] = top ? [PARTS[fn][1], PARTS[fn][0]] : (fn === 'tan' ? ['opp', 'adj'] : [PARTS[fn][0], 'hyp']);
  const f = {sin: sinD, cos: cosD, tan: tanD}[fn](a), x = top ? L * f : L / f;
  const u = r.pick(UNITS), v = r.pick(['x', 'y', 'w']);
  let spec = r.chance(0.5) ? {sf: 3} : {dp: 1};
  if (!needsRound(x, spec)) spec = spec.sf ? {dp: 2} : {sf: 4};
  const figure = r.chance(top ? 0.7 : 0.5);
  const [num, den] = PARTS[fn].map(s => (s === want ? v : Ls));
  const T = `${FN[fn]} ${a}^\\circ`;
  return {
    level: top ? 1 : 2, calc: true,
    prompt: figure ? `This right-angled triangle has a side of $${Ls}$ ${u} and an angle of $${a}^\\circ$. Find the length $${v}$, correct to ${howRound(spec)}.`
      : `In a right-angled triangle, one angle is $${a}^\\circ$ and ${sideWords(known, a)} is $${Ls}$ ${u}. Find the length $${v}$ of ${sideWords(want, a)}, correct to ${howRound(spec)}.`,
    ...(figure ? {figure: trigTri({deg: a, at: r.pick(['base', 'top']), [known]: `$${Ls}$ ${u}`, [want]: `$${v}$`, mark: `$${a}^\\circ$`, mirror: r.chance(0.5), unknown: `$${v}$`})} : {}),
    answer: {type: 'number', value: x, ...spec, unit: u},
    hint: top ? `Label the sides from the $${a}^\\circ$ angle, then choose the ratio that uses the side you know and the side you want.`
      : 'Choose the ratio from the two sides involved. This time the unknown ends up on the bottom of the fraction, so you will divide.',
    solution: [`From the $${a}^\\circ$ angle, the $${Ls}$ ${u} side is the ${ROLE[known]} and $${v}$ is the ${ROLE[want]}: ${AID[fn]}, so use ${NAME[fn]}.`,
      top ? `$${T} = \\dfrac{${num}}{${den}}$` : `$${T} = \\dfrac{${num}}{${den}}$, so $${v}${T} = ${Ls}$`,
      top ? `$${v} = ${Ls}${T} = ${calc(x)}$` : `$${v} = \\dfrac{${Ls}}{${T}} = ${calc(x)}$`,
      `$${v} = ${shown(x, spec)}$ ${u} (${shortRound(spec)})${want === 'hyp' ? `, longer than $${Ls}$ ${u} as a hypotenuse must be` : ''}`]
  };
}

/** Video figures used twice: the kite (40 m string at 50°) and the labelled triangle. */
const KITE = [{seg: [[-0.8, 0], [5.6, 0]], color: 'white'}, {seg: [[0, 0], [4.11, 4.9]], color: 'orange', label: '$40$ m', anchor: 'nw'},
  {poly: [[4.11, 4.9], [4.75, 5.55], [4.5, 6.5], [3.8, 5.85]], color: 'pink', fill: true},
  ...arcAt([4.11, 0], [0, 0], [4.11, 4.9], '$50^\\circ$')];
const KITE_H = [{seg: [[4.11, 0], [4.11, 4.9]], id: 'h', color: 'pink', dashed: true, label: '$h$', anchor: 'e'},
  {angle: [[0, 0], [4.11, 0], [4.11, 4.9]], right: true, color: 'white'}];
const TRI = [{poly: [[0, 0], [5.6, 0], [5.6, 3.8]], color: 'blue', fill: true}, {angle: [[0, 0], [5.6, 0], [5.6, 3.8]], right: true, color: 'white'}];

export default {
  id: 'right-trig',
  title: 'Sine, cosine and tangent',
  unit: 'trigonometry',
  tier: 'core',
  requires: ['pythagoras'],
  syllabus: {'0580': ['C6.2', 'E6.2'], '0607': ['C7.2', 'E7.2']},
  summary: 'Use sine, cosine and tangent (SOH CAH TOA) to find a missing side or angle in a right-angled triangle, including bearings problems.',

  learn: {
    intro: 'Surveyors, engineers and sailors need lengths and angles they cannot measure directly: the height of a cliff, the slope of a ramp, how far east a ship has sailed. Trigonometry finds them from one side and an angle, or from two sides.',
    sections: [
      {
        title: 'Naming the sides',
        body: [
          'In a right-angled triangle, the **hypotenuse** is the side opposite the right angle. It is always the longest side.',
          'The other two sides are named from the angle you are working with, often called $\\theta$ (theta). The **opposite** side is across from $\\theta$ and does not touch it. The **adjacent** side touches $\\theta$ and is not the hypotenuse.',
          'Move to the other acute angle and the opposite and adjacent sides swap over. Only the hypotenuse stays the same.'
        ],
        tip: 'Mark the angle first, then write hyp, opp and adj on your sketch before you choose a ratio.'
      },
      {
        title: 'Three ratios',
        body: [
          'Enlarging a triangle multiplies every side by the same scale factor but leaves the angles alone. So for a given angle, the ratio of two sides is the same whatever the size.',
          'In a $3, 4, 5$ triangle, opposite ÷ hypotenuse is $\\frac{3}{5} = 0.6$. In the $6, 8, 10$ triangle with the same angle, it is $\\frac{6}{10} = 0.6$ again.',
          'These ratios are called **sine**, **cosine** and **tangent**, written $\\sin$, $\\cos$ and $\\tan$. Your calculator knows their values for every angle.'
        ],
        formula: '\\sin\\theta = \\frac{\\text{opp}}{\\text{hyp}} \\qquad \\cos\\theta = \\frac{\\text{adj}}{\\text{hyp}} \\qquad \\tan\\theta = \\frac{\\text{opp}}{\\text{adj}}',
        tip: 'SOH CAH TOA: Sine is Opposite over Hypotenuse, Cosine is Adjacent over Hypotenuse, Tangent is Opposite over Adjacent.'
      },
      {
        title: 'Finding a side',
        body: [
          'Label the sides, then choose the ratio that uses the side you know and the side you want. Write it as an equation and rearrange.',
          'If the unknown is on top, multiply: $\\sin 35^\\circ = \\frac{x}{12}$ gives $x = 12\\sin 35^\\circ = 6.88$ cm (3 s.f.).',
          'If the unknown is on the bottom, divide: $\\cos 40^\\circ = \\frac{8}{x}$ gives $x = \\frac{8}{\\cos 40^\\circ} = 10.4$ cm (3 s.f.).'
        ],
        tip: 'Sense check: a hypotenuse must come out longer than the other two sides. If it does not, you multiplied when you should have divided.'
      },
      {
        title: 'Finding an angle',
        body: [
          'If you know two sides, choose the ratio that uses them, then undo it with the inverse function: $\\sin^{-1}$, $\\cos^{-1}$ or $\\tan^{-1}$ (usually SHIFT, then the button).',
          'Opposite $5$, adjacent $12$: $\\tan\\theta = \\frac{5}{12}$, so $\\theta = \\tan^{-1}\\left(\\frac{5}{12}\\right) = 22.6^\\circ$. Cambridge asks for angles correct to 1 decimal place.',
          'In problems (ladders, ramps, bearings), sketch the right-angled triangle first. Bearings are measured clockwise from north, so the north line is often one side of the triangle.'
        ],
        tip: 'Your calculator must be in degrees (D or DEG on the screen). Test it: $\\sin 30^\\circ$ should give $0.5$.'
      }
    ],
    keyFacts: [
      {label: 'Sine (SOH)', tex: '\\sin\\theta = \\dfrac{\\text{opposite}}{\\text{hypotenuse}}'},
      {label: 'Cosine (CAH)', tex: '\\cos\\theta = \\dfrac{\\text{adjacent}}{\\text{hypotenuse}}'},
      {label: 'Tangent (TOA)', tex: '\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}}'},
      {label: 'Finding an angle: use the inverse', tex: '\\sin\\theta = 0.6 \\quad\\Rightarrow\\quad \\theta = \\sin^{-1}(0.6) = 36.9^\\circ'}
    ]
  },

  examples: [
    {
      title: 'Finding a side: the unknown on top',
      level: 1,
      question: 'A right-angled triangle has a hypotenuse of $12$ cm and an angle of $35^\\circ$. Find the length $x$ of the side opposite the $35^\\circ$ angle, correct to 3 significant figures.',
      steps: [
        {text: 'Label from the $35^\\circ$ angle: $x$ is the **opposite** side and $12$ cm is the **hypotenuse**. Opposite and hypotenuse means SOH: use sine.', tex: '\\sin 35^\\circ = \\dfrac{x}{12}'},
        {text: '$x$ is divided by $12$, so multiply both sides by $12$ to get $x$ on its own.', tex: 'x = 12\\sin 35^\\circ'},
        {text: 'Work it out on the calculator (in degrees), keeping the full value until the end.', tex: 'x = 6.882\\ldots'},
        {text: 'Round to 3 significant figures. Sense check: $6.88$ is shorter than the hypotenuse, as it must be.', tex: 'x \\approx 6.88 \\text{ cm}'}
      ],
      answer: '$6.88$ cm (3 s.f.)'
    },
    {
      title: 'Finding an angle',
      level: 2,
      question: 'In a right-angled triangle, the side opposite the angle $\\theta$ is $5$ cm and the side adjacent to $\\theta$ is $12$ cm. Find $\\theta$, correct to 1 decimal place.',
      steps: [
        {text: 'We know the opposite and the adjacent sides. Opposite and adjacent means TOA: use tangent.', tex: '\\tan\\theta = \\dfrac{5}{12}'},
        {text: 'To get from a ratio back to an angle, use the inverse function, $\\tan^{-1}$ (SHIFT, then tan).', tex: '\\theta = \\tan^{-1}\\left(\\dfrac{5}{12}\\right) = 22.619\\ldots^\\circ'},
        {text: 'Round to 1 decimal place, as Cambridge asks for angles.', tex: '\\theta \\approx 22.6^\\circ'},
        {text: 'Sense check: $\\theta$ is opposite the shorter side, so it is the smaller acute angle, under $45^\\circ$.'}
      ],
      answer: '$\\theta = 22.6^\\circ$ (1 d.p.)'
    },
    {
      title: 'Exam-style: a bearing',
      level: 3,
      question: 'A boat sails from harbour $H$ on a bearing of $050^\\circ$ until it is $9$ km east of $H$. (a) How far has the boat sailed? (b) How far north of $H$ is the boat? Give your answers correct to 3 significant figures.',
      steps: [
        {text: 'Sketch it. Bearings are measured clockwise from north, so the $50^\\circ$ angle is at $H$, between the north line and the path.'},
        {text: 'A line due east from the north line to the boat meets it at a right angle. The $9$ km is **opposite** the $50^\\circ$ angle and the path $d$ is the **hypotenuse**: SOH.', tex: '\\sin 50^\\circ = \\dfrac{9}{d}'},
        {text: '$d$ is on the bottom, so multiply by $d$, then divide by $\\sin 50^\\circ$.', tex: 'd = \\dfrac{9}{\\sin 50^\\circ} = 11.748\\ldots \\approx 11.7 \\text{ km}'},
        {text: 'For (b), the distance north, $n$, is **adjacent** to the $50^\\circ$ angle, and we know the opposite side exactly: TOA.', tex: 'n = \\dfrac{9}{\\tan 50^\\circ} = 7.551\\ldots \\approx 7.55 \\text{ km}'},
        {text: 'Check with Pythagoras, using the unrounded $d$: the north distance squared is $d^2 - 9^2$.', tex: '\\sqrt{11.748\\ldots^2 - 9^2} = 7.551\\ldots \\checkmark'}
      ],
      answer: '(a) $11.7$ km (b) $7.55$ km'
    }
  ],

  mistakes: [
    {
      wrong: 'Labelling from the wrong angle: with the right angle at $B$ and $\\theta$ at $A$, calling $AB$ the opposite side because it is opposite angle $C$.',
      right: 'Mark $\\theta$ first. The opposite side does not touch $\\theta$: it is $BC$. $AB$ touches $\\theta$, so it is adjacent.',
      why: 'Opposite and adjacent swap between the two acute angles; only the hypotenuse stays put. The wrong angle turns $\\tan\\theta$ into its reciprocal and $\\sin$ into $\\cos$.'
    },
    {
      wrong: '$\\cos 40^\\circ = \\dfrac{8}{x}$, so $x = 8\\cos 40^\\circ = 6.13$ cm.',
      right: 'Multiply both sides by $x$, then divide by $\\cos 40^\\circ$: $x = \\dfrac{8}{\\cos 40^\\circ} = 10.4$ cm.',
      why: 'Here $x$ is the hypotenuse, so it must be longer than $8$ cm. An answer of $6.13$ cm is impossible, which is how to spot the slip: when the unknown is on the bottom, you divide.'
    },
    {
      wrong: '$\\tan\\theta = \\dfrac{5}{12} = 0.417$, so $\\theta = 0.417^\\circ$.',
      right: '$\\theta = \\tan^{-1}\\left(\\dfrac{5}{12}\\right) = 22.6^\\circ$, using SHIFT then tan.',
      why: '$0.417$ is a ratio of two lengths, not an angle. The inverse function turns the ratio back into an angle. (A calculator in radians mode gives $0.395$ instead: check that $\\sin 30^\\circ = 0.5$ on yours.)'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Triangle $ABC$ has a right angle at $B$. The angle $\\theta$ is at $A$. Which side is opposite $\\theta$?',
      figure: trigTri({deg: 34, at: 'base', mark: '$\\theta$', mirror: true, names: ['B', 'A', 'C']}),
      answer: {type: 'mcq', choices: ['$BC$', '$AB$', '$AC$'], correct: 0,
        why: {1: '$AB$ touches $\\theta$ at $A$, so it is the adjacent side. The opposite side is across from $\\theta$ and does not touch it.',
          2: '$AC$ is opposite the right angle, so it is the hypotenuse.'}},
      hint: 'The opposite side is the one that does not touch $\\theta$ at all.',
      solution: ['$AC$ is opposite the right angle at $B$: it is the hypotenuse.', '$AB$ touches $\\theta$: it is the adjacent side.', 'The side across from $\\theta$ is $BC$: the opposite side.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The right-angled triangle has a hypotenuse of $10$ cm and an angle of $40^\\circ$. Which equation gives the length $x$?',
      figure: trigTri({deg: 40, at: 'base', hyp: '$10$ cm', opp: '$x$', mark: '$40^\\circ$', unknown: '$x$'}),
      answer: {type: 'mcq', choices: ['$x = 10\\sin 40^\\circ$', '$x = 10\\cos 40^\\circ$', '$x = 10\\tan 40^\\circ$', '$x = \\dfrac{10}{\\sin 40^\\circ}$'], correct: 0,
        why: {1: 'Cosine uses the adjacent side. $x$ is opposite the $40^\\circ$ angle, so it is SOH: sine.',
          2: 'Tangent links the opposite and adjacent sides. The $10$ cm side is the hypotenuse, which tangent does not use.',
          3: '$x$ is on top in $\\sin 40^\\circ = \\frac{x}{10}$, so multiply by $10$. Dividing would make $x$ longer than the hypotenuse.'}},
      hint: 'Label the sides from the $40^\\circ$ angle. $x$ does not touch that angle.',
      solution: ['$x$ is opposite the $40^\\circ$ angle and $10$ cm is the hypotenuse: SOH, so use sine.', '$\\sin 40^\\circ = \\dfrac{x}{10}$', 'Multiply both sides by $10$: $x = 10\\sin 40^\\circ$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'In a right-angled triangle, the side opposite the angle $\\theta$ is $6$ cm and the side adjacent to $\\theta$ is $8$ cm. Find the value of $\\tan\\theta$.',
      answer: {type: 'number', value: 0.75, exact: '3/4'},
      hint: 'TOA: tangent is one side divided by another. Which goes on top?',
      solution: ['$\\tan\\theta = \\dfrac{\\text{opposite}}{\\text{adjacent}} = \\dfrac{6}{8}$', '$\\tan\\theta = \\dfrac{3}{4} = 0.75$']
    },
    {
      id: 'q4', level: 1, calc: true,
      prompt: 'The right-angled triangle has a hypotenuse of $20$ cm and an angle of $25^\\circ$. Find the length $x$, correct to 3 significant figures.',
      figure: trigTri({deg: 25, at: 'top', hyp: '$20$ cm', opp: '$x$', mark: '$25^\\circ$', mirror: true, unknown: '$x$'}),
      answer: {type: 'number', value: 20 * sinD(25), sf: 3, unit: 'cm'},
      hint: 'Label the sides from the $25^\\circ$ angle. Which ratio uses the hypotenuse and $x$?',
      solution: ['$x$ is opposite the $25^\\circ$ angle and $20$ cm is the hypotenuse: SOH, so use sine.', '$\\sin 25^\\circ = \\dfrac{x}{20}$', '$x = 20\\sin 25^\\circ = 8.452\\ldots$', '$x = 8.45$ cm (3 s.f.)']
    },
    {
      id: 'q5', level: 1, calc: true,
      prompt: 'A right-angled triangle has a hypotenuse of $10$ cm. The side adjacent to the angle $\\theta$ is $5$ cm. Find $\\theta$.',
      answer: {type: 'number', value: 60, unit: '°'},
      hint: 'Adjacent and hypotenuse: which ratio is that? Then use the inverse function to get the angle.',
      solution: ['Adjacent and hypotenuse: CAH, so use cosine.', '$\\cos\\theta = \\dfrac{5}{10} = 0.5$', '$\\theta = \\cos^{-1}(0.5) = 60^\\circ$']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'The right-angled triangle has a side of $8$ cm and an angle of $52^\\circ$. Find $x$, correct to 3 significant figures.',
      figure: trigTri({deg: 52, at: 'base', adj: '$8$ cm', opp: '$x$', mark: '$52^\\circ$', unknown: '$x$'}),
      answer: {type: 'number', value: 8 * tanD(52), sf: 3, unit: 'cm'},
      hint: 'From the $52^\\circ$ angle, the $8$ cm side touches it and $x$ does not. Neither is the hypotenuse.',
      solution: ['$x$ is opposite and $8$ cm is adjacent: TOA, so use tangent.', '$\\tan 52^\\circ = \\dfrac{x}{8}$', '$x = 8\\tan 52^\\circ = 10.239\\ldots$', '$x = 10.2$ cm (3 s.f.)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'The right-angled triangle has a side of $7$ cm and an angle of $38^\\circ$. Find the length of the hypotenuse, $x$, correct to 3 significant figures.',
      figure: trigTri({deg: 38, at: 'top', adj: '$7$ cm', hyp: '$x$', mark: '$38^\\circ$', mirror: true, unknown: '$x$'}),
      answer: {type: 'number', value: 7 / cosD(38), sf: 3, unit: 'cm'},
      hint: 'The $7$ cm side touches the $38^\\circ$ angle. When $x$ ends up on the bottom of the fraction, divide.',
      solution: ['$7$ cm is adjacent to the $38^\\circ$ angle and $x$ is the hypotenuse: CAH, so use cosine.', '$\\cos 38^\\circ = \\dfrac{7}{x}$, so $x\\cos 38^\\circ = 7$', '$x = \\dfrac{7}{\\cos 38^\\circ} = 8.883\\ldots$', '$x = 8.88$ cm (3 s.f.), longer than $7$ cm as a hypotenuse must be']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'In triangle $PQR$, angle $Q = 90^\\circ$, $PR = 9$ cm and $QR = 4$ cm. Find angle $QPR$, correct to 1 decimal place.',
      answer: {type: 'number', value: Math.asin(4 / 9) / RAD, dp: 1, unit: '°'},
      hint: 'Sketch the triangle. From $P$, which of the two given sides is the hypotenuse, and which is opposite?',
      solution: ['At $P$: $QR$ is the opposite side and $PR$ (opposite the right angle) is the hypotenuse: SOH.', '$\\sin P = \\dfrac{4}{9}$', '$P = \\sin^{-1}\\left(\\dfrac{4}{9}\\right) = 26.387\\ldots^\\circ$', 'Angle $QPR = 26.4^\\circ$ (1 d.p.)']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'In a right-angled triangle, the side adjacent to a $40^\\circ$ angle is $8$ cm, and $x$ is the hypotenuse. Sam writes $\\cos 40^\\circ = \\dfrac{8}{x}$, so $x = 8\\cos 40^\\circ = 6.13$ cm. What is the correct working?',
      answer: {type: 'mcq', choices: ['$x = \\dfrac{8}{\\cos 40^\\circ} = 10.4$ cm', '$x = 8\\sin 40^\\circ = 5.14$ cm', '$x = 8\\tan 40^\\circ = 6.71$ cm', 'Sam is right: $x = 6.13$ cm'], correct: 0,
        why: {1: 'Cosine was the right ratio: adjacent and hypotenuse. The slip was in the rearranging. $x$ is on the bottom, so divide.',
          2: 'Tangent links the opposite and adjacent sides, but $x$ is the hypotenuse. Cosine was right; divide by it.',
          3: 'The hypotenuse is the longest side, so $x$ must be more than $8$ cm. $6.13$ cm is impossible.'}},
      hint: 'A hypotenuse must be longer than the other sides. Is $6.13$ cm possible?',
      solution: ['$\\cos 40^\\circ = \\dfrac{8}{x}$ is right, but $x$ is on the bottom.', 'Multiply by $x$: $x\\cos 40^\\circ = 8$. Divide by $\\cos 40^\\circ$: $x = \\dfrac{8}{\\cos 40^\\circ}$', '$x = 10.44\\ldots = 10.4$ cm (3 s.f.), which is longer than $8$ cm']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: 'A right-angled triangle has an angle of $28^\\circ$. The side opposite this angle is $15$ m. Find the length of the side adjacent to the $28^\\circ$ angle, correct to 3 significant figures.',
      answer: {type: 'number', value: 15 / tanD(28), sf: 3, unit: 'm'},
      hint: 'Opposite and adjacent: TOA. Is the unknown on the top or the bottom of the fraction?',
      solution: ['Opposite and adjacent: TOA, so use tangent. Call the adjacent side $x$.', '$\\tan 28^\\circ = \\dfrac{15}{x}$, so $x = \\dfrac{15}{\\tan 28^\\circ}$', '$x = 28.210\\ldots$', '$x = 28.2$ m (3 s.f.)']
    },
    {
      id: 'q11', level: 3, calc: true,
      prompt: 'A ship sails $25$ km from port $P$ on a bearing of $063^\\circ$. How far east of $P$ is the ship now? Give your answer correct to 3 significant figures.',
      figure: bearingFig(63, {path: '$25$ km', from: 'P'}),
      answer: {type: 'number', value: 25 * sinD(63), sf: 3, unit: 'km'},
      hint: 'Make a right-angled triangle with the north line. Is the distance east opposite or adjacent to the $63^\\circ$ angle?',
      solution: ['The $63^\\circ$ angle is between north and the path. The $25$ km path is the hypotenuse, and the distance east is opposite the angle: SOH.', '$\\text{east} = 25\\sin 63^\\circ = 22.275\\ldots$', '$22.3$ km east of $P$ (3 s.f.)']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'In triangle $ABC$, $D$ is the point on $BC$ where $AD$ is perpendicular to $BC$. $AB = 12$ cm, angle $ABD = 40^\\circ$ and $DC = 5$ cm. Calculate angle $ACD$, correct to 1 decimal place.',
      figure: altFig(12, 40, 5, {ab: '$12$ cm', dc: '$5$ cm', mark: '$40^\\circ$'}),
      answer: {type: 'number', value: Math.atan(12 * sinD(40) / 5) / RAD, dp: 1, unit: '°'},
      hint: 'You cannot find angle $ACD$ yet. First use triangle $ABD$ to find $AD$, the side the two triangles share.',
      solution: ['In triangle $ABD$: $AD$ is opposite the $40^\\circ$ angle and $AB$ is the hypotenuse, so $AD = 12\\sin 40^\\circ = 7.713\\ldots$ cm', 'In triangle $ACD$: $AD$ is opposite angle $C$ and $DC$ is adjacent: TOA.', '$\\tan C = \\dfrac{7.713\\ldots}{5} = 1.542\\ldots$', '$C = \\tan^{-1}(1.542\\ldots) = 57.047\\ldots^\\circ$, so angle $ACD = 57.0^\\circ$ (1 d.p.)']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'An isosceles triangle has two equal sides of $10$ cm and a base of $12$ cm. Find the size of one of its base angles, correct to 1 decimal place.',
      answer: {type: 'number', value: Math.acos(0.6) / RAD, dp: 1, unit: '°'},
      hint: 'Draw the line of symmetry. It meets the base at a right angle and cuts it in half.',
      solution: ['The line of symmetry makes two right-angled triangles: hypotenuse $10$ cm, base $6$ cm.', 'At a base angle $\\theta$, $6$ cm is adjacent: CAH.', '$\\cos\\theta = \\dfrac{6}{10}$, so $\\theta = \\cos^{-1}(0.6) = 53.130\\ldots^\\circ$', '$\\theta = 53.1^\\circ$ (1 d.p.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A wheelchair ramp rises $0.6$ m. To be safe, it must make an angle of no more than $5^\\circ$ with the horizontal ground. Find the shortest possible horizontal length of the ramp, measured along the ground, correct to 3 significant figures.',
      answer: {type: 'number', value: 0.6 / tanD(5), sf: 3, unit: 'm'},
      hint: 'The shortest ramp is the steepest one allowed. The rise and the horizontal length are the two shorter sides.',
      solution: ['The shortest ramp uses the largest angle allowed, $5^\\circ$.', 'The rise is opposite the $5^\\circ$ angle and the horizontal length $x$ is adjacent: TOA.', '$\\tan 5^\\circ = \\dfrac{0.6}{x}$, so $x = \\dfrac{0.6}{\\tan 5^\\circ} = 6.858\\ldots$', '$x = 6.86$ m (3 s.f.)']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'Town $B$ is $7$ km east and $4$ km north of town $A$. Find the bearing of $B$ from $A$, correct to 1 decimal place.',
      answer: {type: 'number', value: Math.atan(7 / 4) / RAD, dp: 1, unit: '°'},
      hint: 'Sketch the north line at $A$. The bearing is the angle between north and the line to $B$, measured clockwise.',
      solution: ['In the right-angled triangle, the $7$ km east is opposite the bearing angle at $A$ and the $4$ km north is adjacent: TOA.', '$\\tan\\theta = \\dfrac{7}{4}$, so $\\theta = \\tan^{-1}\\left(\\dfrac{7}{4}\\right) = 60.255\\ldots^\\circ$', 'Bearing $= 060.3^\\circ$ (1 d.p.)']
    }
  ],

  generators: [
    {
      // Naming the sides: opposite, adjacent or hypotenuse, with lettered vertices in any orientation
      id: 'g-label', level: 1,
      make(r) {
        const n = r.pick(LETTERS);
        const [R, T, K] = r.shuffle([...n]);          // right angle at R, θ at T, third vertex K
        const side = (u, v) => (n.indexOf(u) < n.indexOf(v) ? u + v : v + u);
        const opp = side(R, K), adj = side(R, T), hyp = side(T, K);
        const ask = r.pick(['opposite', 'adjacent', 'hypotenuse']);
        const at = r.pick(['base', 'top']);
        const correct = {opposite: 0, adjacent: 1, hypotenuse: 2}[ask];
        const H = `$${hyp}$ is opposite the right angle: it is the hypotenuse.`, Rt = s => `$${s}$ touches the right angle at $${R}$. The hypotenuse is opposite it.`;
        const why = {opposite: {1: `$${adj}$ touches $\\theta$, so it is the adjacent side.`, 2: H},
          adjacent: {0: `$${opp}$ is across from $\\theta$, so it is the opposite side.`, 2: H}, hypotenuse: {0: Rt(opp), 1: Rt(adj)}}[ask];
        const what = ask === 'hypotenuse' ? 'the hypotenuse' : ask === 'opposite' ? 'opposite $\\theta$' : 'adjacent to $\\theta$';
        return {
          level: 1, calc: false,
          prompt: `Triangle $${n.join('')}$ has a right angle at $${R}$, and the angle $\\theta$ is at $${T}$. Which side is ${what}?`,
          figure: trigTri({deg: pickAngle(r), at, mark: '$\\theta$', mirror: r.chance(0.5), names: at === 'base' ? [R, T, K] : [R, K, T]}),
          answer: {type: 'mcq', choices: [`$${opp}$`, `$${adj}$`, `$${hyp}$`], correct, why},
          hint: ask === 'hypotenuse' ? 'Find the right angle first. Which side does not touch it?' : 'Find the right angle and $\\theta$ first. Which sides touch $\\theta$?',
          solution: [`The right angle is at $${R}$, so the hypotenuse is $${hyp}$.`, `$${adj}$ touches $\\theta$, so it is the adjacent side. $${opp}$ is across from $\\theta$, so it is the opposite side.`,
            `The side ${ask === 'hypotenuse' ? 'opposite the right angle' : what} is $${[opp, adj, hyp][correct]}$.`]
        };
      }
    },
    {
      // Writing sin, cos or tan of an angle as a fraction from a whole-number triangle (no calculator)
      id: 'g-ratio', level: 1,
      make(r) {
        const [p, q, c] = r.pick([[3, 4, 5], [3, 4, 5], [5, 12, 13], [8, 15, 17]]);
        const k = c === 5 ? r.int(1, 3) : 1;
        const [o, a, h] = r.chance(0.5) ? [p * k, q * k, c * k] : [q * k, p * k, c * k];
        const fn = r.pick(['sin', 'cos', 'tan']);
        const side = {opp: o, adj: a, hyp: h};
        const [top, bot] = PARTS[fn].map(s => side[s]);
        const g = gcd(top, bot), u = r.pick(['cm', 'm', 'mm']);
        const at = r.pick(['base', 'top']);
        const words = {opp: 'opposite', adj: 'adjacent', hyp: 'hypotenuse'};
        return {
          level: 1, calc: false,
          prompt: `The sides of this right-angled triangle are $${Math.min(o, a)}$ ${u}, $${Math.max(o, a)}$ ${u} and $${h}$ ${u}. Write $${FN[fn]}\\theta$ as a fraction.`,
          figure: trigTri({deg: Math.atan(o / a) / RAD, at, opp: `$${o}$ ${u}`, adj: `$${a}$ ${u}`, hyp: `$${h}$ ${u}`, mark: '$\\theta$', mirror: r.chance(0.5), markD: 1.1}),
          answer: {type: 'number', value: top / bot, exact: `${top / g}/${bot / g}`},
          hint: `Label the sides from $\\theta$ first. ${AID[fn]}: ${NAME[fn]} is ${words[PARTS[fn][0]]} over ${words[PARTS[fn][1]]}.`,
          solution: [`From $\\theta$: the opposite side is $${o}$ ${u}, the adjacent side is $${a}$ ${u} and the hypotenuse is $${h}$ ${u}.`,
            `$${FN[fn]}\\theta = \\dfrac{\\text{${PARTS[fn][0]}}}{\\text{${PARTS[fn][1]}}} = \\dfrac{${top}}{${bot}}${g > 1 ? ` = \\dfrac{${top / g}}{${bot / g}}` : ''}$`]
        };
      }
    },
    {
      // Finding a side when the unknown is on top of the ratio: multiply (x = 12 sin 35°)
      id: 'g-side-multiply', level: 1,
      make: r => sideQuestion(r, true)
    },
    {
      // Finding a side when the unknown is on the bottom of the ratio: divide (x = 8 / cos 40°)
      id: 'g-side-divide', level: 2,
      make: r => sideQuestion(r, false)
    },
    {
      // Finding an acute angle from two sides with sin⁻¹, cos⁻¹ or tan⁻¹, to 1 d.p.
      id: 'g-angle', level: 2,
      make(r) {
        const fn = r.pick(['sin', 'cos', 'tan']);
        let s1 = 3, s2 = 7, th = 0;
        for (let i = 0; i < 40; i++) {
          if (fn === 'tan') { s1 = r.int(2, 15); s2 = r.int(2, 15); th = Math.atan(s1 / s2) / RAD; }
          else { s2 = r.int(6, 20); s1 = r.int(2, s2 - 1); th = (fn === 'sin' ? Math.asin(s1 / s2) : Math.acos(s1 / s2)) / RAD; }
          if (th >= 20 && th <= 70 && needsRound(th, SPEC1)) break;
        }
        const [top, bot] = PARTS[fn], u = r.pick(UNITS), words = r.chance(0.5);
        const n = r.pick(LETTERS);                                    // words: angle at n[0], right angle at n[1]
        const nm = {opp: n[1] + n[2], adj: n[0] + n[1], hyp: n[0] + n[2]}, ang = n[1] + n[0] + n[2];
        const t = words ? n[0] : '\\theta', is = (s, k) => (words ? `$${nm[s]}$` : `the $${k}$ ${u} side`);
        return {
          level: 2, calc: true,
          prompt: words ? `In triangle $${n.join('')}$, angle $${n[1]} = 90^\\circ$, $${nm[top]} = ${s1}$ ${u} and $${nm[bot]} = ${s2}$ ${u}. Find angle $${ang}$, correct to 1 decimal place.`
            : `Two sides of this right-angled triangle are $${s1}$ ${u} and $${s2}$ ${u}. Find the angle $\\theta$, correct to 1 decimal place.`,
          ...(words ? {} : {figure: trigTri({deg: th, at: r.pick(['base', 'top']), [top]: `$${s1}$ ${u}`, [bot]: `$${s2}$ ${u}`, mark: '$\\theta$', mirror: r.chance(0.5)})}),
          answer: {type: 'number', value: th, dp: 1, unit: '°'},
          hint: `Label the two sides you know from $${words ? n[0] : '\\theta'}$, choose the ratio, then use the inverse button (SHIFT first).`,
          solution: [`From $${t}$: ${is(top, s1)} is the ${ROLE[top]} and ${is(bot, s2)} is the ${ROLE[bot]}: ${AID[fn]}, so use ${NAME[fn]}.`,
            `$${FN[fn]} ${t} = \\dfrac{${s1}}{${s2}}$`, `$${t} = ${FN[fn]}^{-1}\\left(\\dfrac{${s1}}{${s2}}\\right) = ${calc(th)}^\\circ$`,
            `${words ? `Angle $${ang}` : '$\\theta'} = ${shown(th, SPEC1)}^\\circ$ (1 d.p.)`]
        };
      }
    },
    {
      // Problems in context: ladders, ramps, ships on bearings, the bearing between towns, isosceles triangles
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['ladder-h', 'ladder-a', 'ramp', 'ship', 'bearing', 'iso']);
        if (kind === 'ladder-h') {
          const L = r.pick([3, 3.5, 4, 4.5, 5, 5.5, 6, 6.5, 7, 8]);
          let a = r.int(62, 80);
          if (a === 75) a = r.pick([73, 77]);
          const h = L * sinD(a), Ls = tex.num(L);
          return {
            level: 3, calc: true,
            prompt: `A ladder $${Ls}$ m long leans against a vertical wall, with its foot on horizontal ground. The ladder makes an angle of $${a}^\\circ$ with the ground. How far up the wall does the ladder reach? Give your answer correct to 3 significant figures.`,
            figure: ladderFig(L, a, {ladder: `$${Ls}$ m`, mark: `$${a}^\\circ$`, height: '$h$'}),
            answer: {type: 'number', value: h, sf: 3, unit: 'm'},
            hint: `The ladder is the hypotenuse. Is the height on the wall opposite or adjacent to the $${a}^\\circ$ angle at the foot?`,
            solution: [`The ladder is the hypotenuse and the height $h$ is opposite the $${a}^\\circ$ angle: SOH, so use sine.`,
              `$h = ${Ls}\\sin ${a}^\\circ = ${calc(h)}$`, `$h = ${shown(h, {sf: 3})}$ m (3 s.f.)`]
          };
        }
        if (kind === 'ladder-a') {
          const L = r.pick([3, 4, 4.5, 5, 6, 6.5, 7, 8]);
          let d = r.float(0.8, L / 3, 1);
          let th = Math.acos(d / L) / RAD;
          if (!needsRound(th, SPEC1)) { d = roundTo(d + 0.1, 1); th = Math.acos(d / L) / RAD; }
          const Ls = tex.num(L), ds = tex.num(d);
          return {
            level: 3, calc: true,
            prompt: `A ladder $${Ls}$ m long leans against a vertical wall. Its foot is on horizontal ground, $${ds}$ m from the wall. Find the angle between the ladder and the ground, correct to 1 decimal place.`,
            figure: ladderFig(L, th, {ladder: `$${Ls}$ m`, foot: `$${ds}$ m`, mark: '$\\theta$'}),
            answer: {type: 'number', value: th, dp: 1, unit: '°'},
            hint: 'Look from the foot of the ladder. Which two sides do you know, and which ratio uses them?',
            solution: [`At the foot, the ladder is the hypotenuse and the $${ds}$ m along the ground is adjacent: CAH, so use cosine.`,
              `$\\cos\\theta = \\dfrac{${ds}}{${Ls}}$`, `$\\theta = \\cos^{-1}\\left(\\dfrac{${ds}}{${Ls}}\\right) = ${calc(th)}^\\circ$`, `$\\theta = ${shown(th, SPEC1)}^\\circ$ (1 d.p.)`]
          };
        }
        if (kind === 'ramp') {
          const h = r.pick([0.3, 0.4, 0.45, 0.5, 0.6, 0.75, 0.8, 1, 1.2]), a = r.int(3, 12), hs = tex.num(h);
          const slope = r.chance(0.5), x = slope ? h / sinD(a) : h / tanD(a);
          return {
            level: 3, calc: true,
            prompt: `A ramp rises $${hs}$ m and makes an angle of $${a}^\\circ$ with the horizontal ground. Find ${slope ? 'the length of the sloping surface of the ramp' : 'the horizontal distance the ramp covers'}, correct to 3 significant figures.`,
            answer: {type: 'number', value: x, sf: 3, unit: 'm'},
            hint: `Sketch the right-angled triangle. The rise is opposite the $${a}^\\circ$ angle. Is the length you want the hypotenuse?`,
            solution: [slope ? `The rise is opposite the $${a}^\\circ$ angle and the slope $x$ is the hypotenuse: SOH, so use sine.` : `The rise is opposite the $${a}^\\circ$ angle and the horizontal distance $x$ is adjacent: TOA, so use tangent.`,
              `$${slope ? '\\sin' : '\\tan'} ${a}^\\circ = \\dfrac{${hs}}{x}$, so $x = \\dfrac{${hs}}{${slope ? '\\sin' : '\\tan'} ${a}^\\circ} = ${calc(x)}$`, `$x = ${shown(x, {sf: 3})}$ m (3 s.f.)`]
          };
        }
        if (kind === 'ship') {
          const d = r.int(8, 60);
          let b = r.int(12, 80);
          if (b % 15 === 0) b += r.pick([-2, 2]);
          const east = r.chance(0.5), x = east ? d * sinD(b) : d * cosD(b);
          const port = r.pick(['P', 'H', 'S']);
          return {
            level: 3, calc: true,
            prompt: `A ship sails $${d}$ km from port $${port}$ on a bearing of $${bearing3(b)}^\\circ$. How far ${east ? 'east' : 'north'} of $${port}$ is the ship now? Give your answer correct to 3 significant figures.`,
            figure: bearingFig(b, {path: `$${d}$ km`, from: port}),
            answer: {type: 'number', value: x, sf: 3, unit: 'km'},
            hint: `Draw the right-angled triangle with the north line. Is the distance ${east ? 'east' : 'north'} opposite or adjacent to the $${b}^\\circ$ angle?`,
            solution: [`The $${b}^\\circ$ angle is between north and the path, and the $${d}$ km path is the hypotenuse. The distance ${east ? 'east is opposite the angle: SOH, so use sine' : 'north is adjacent to the angle: CAH, so use cosine'}.`,
              `$\\text{${east ? 'east' : 'north'}} = ${d}${east ? '\\sin' : '\\cos'} ${b}^\\circ = ${calc(x)}$`, `$${shown(x, {sf: 3})}$ km ${east ? 'east' : 'north'} of $${port}$ (3 s.f.)`]
          };
        }
        if (kind === 'bearing') {
          const e = r.int(2, 15);
          let n = r.int(2, 15);
          if (n === e) n = e > 8 ? e - r.int(1, 5) : e + r.int(1, 5);
          const th = Math.atan(e / n) / RAD;
          const [noun, A, B] = r.pick([['Town', 'A', 'B'], ['Village', 'P', 'Q'], ['Buoy', 'S', 'T'], ['Tower', 'M', 'N']]);
          return {
            level: 3, calc: true,
            prompt: `${noun} $${B}$ is $${e}$ km east and $${n}$ km north of ${noun.toLowerCase()} $${A}$. Find the bearing of $${B}$ from $${A}$, correct to 1 decimal place.`,
            answer: {type: 'number', value: th, dp: 1, unit: '°'},
            hint: `Sketch the north line at $${A}$. The bearing is the angle between north and the line to $${B}$, measured clockwise.`,
            solution: [`In the right-angled triangle at $${A}$, the $${e}$ km east is opposite the bearing angle and the $${n}$ km north is adjacent: TOA.`,
              `$\\tan\\theta = \\dfrac{${e}}{${n}}$, so $\\theta = \\tan^{-1}\\left(\\dfrac{${e}}{${n}}\\right) = ${calc(th)}^\\circ$`, `Bearing $= ${bearing3(th, 1)}^\\circ$ (1 d.p.)`]
          };
        }
        // Isosceles triangle: base angle or the angle between the equal sides
        const s = r.int(5, 20);
        let b = r.int(4, 2 * s - 2);
        const base = r.chance(0.5);
        let half = Math.acos(b / 2 / s) / RAD;
        if (!needsRound(base ? half : 180 - 2 * half, SPEC1)) { b += 1; half = Math.acos(b / 2 / s) / RAD; }
        const val = base ? half : 180 - 2 * half, top = 90 - half, hb = tex.num(b / 2);
        return {
          level: 3, calc: true,
          prompt: `An isosceles triangle has two equal sides of $${s}$ cm and a base of $${b}$ cm. Find ${base ? 'the size of one of its base angles' : 'the angle between its two equal sides'}, correct to 1 decimal place.`,
          answer: {type: 'number', value: val, dp: 1, unit: '°'},
          hint: 'Draw the line of symmetry. It meets the base at a right angle and cuts it in half.',
          solution: [`The line of symmetry makes two right-angled triangles, each with hypotenuse $${s}$ cm and base $${hb}$ cm.`,
            base ? `At a base angle $\\theta$, the $${hb}$ cm is adjacent: $\\cos\\theta = \\dfrac{${hb}}{${s}}$` : `Half the top angle, $\\alpha$, has the $${hb}$ cm opposite it: $\\sin\\alpha = \\dfrac{${hb}}{${s}}$`,
            base ? `$\\theta = \\cos^{-1}\\left(\\dfrac{${hb}}{${s}}\\right) = ${calc(val)}^\\circ$` : `$\\alpha = \\sin^{-1}\\left(\\dfrac{${hb}}{${s}}\\right) = ${calc(top)}^\\circ$, so the angle is $2\\alpha = ${calc(val)}^\\circ$`,
            `${base ? 'Base angle' : 'Angle between the equal sides'} $= ${shown(val, SPEC1)}^\\circ$ (1 d.p.)`]
        };
      }
    },
    {
      // Two right-angled triangles sharing a side: find AD (or BD) first, then use it in the second triangle
      id: 'g-two-step', level: 3,
      make(r) {
        const p = r.int(6, 16);
        let a = r.int(32, 66);
        if (a % 15 === 0) a += r.pick([-2, 2]);
        const bd = p * cosD(a), ad = p * sinD(a);
        const q = Math.max(3, Math.round(bd * r.pick([0.6, 0.8, 1, 1.2, 1.5])));
        const ask = r.pick(['angle', 'AC', 'BC']);
        const C = Math.atan(ad / q) / RAD, ac = Math.hypot(ad, q), bc = bd + q;
        const val = {angle: C, AC: ac, BC: bc}[ask], spec = ask === 'angle' ? SPEC1 : {sf: 3};
        const AD = `In triangle $ABD$: $AD$ is opposite the $${a}^\\circ$ angle and $AB$ is the hypotenuse, so $AD = ${p}\\sin ${a}^\\circ = ${calc(ad)}$ cm`;
        return {
          level: 3, calc: true,
          prompt: `In triangle $ABC$, $D$ is the point on $BC$ where $AD$ is perpendicular to $BC$. $AB = ${p}$ cm, angle $ABD = ${a}^\\circ$ and $DC = ${q}$ cm. Calculate ${ask === 'angle' ? 'angle $ACD$, correct to 1 decimal place' : `the length of $${ask}$, correct to 3 significant figures`}.`,
          figure: altFig(p, a, q, {ab: `$${p}$ cm`, dc: `$${q}$ cm`, mark: `$${a}^\\circ$`}),
          answer: {type: 'number', value: val, ...spec, unit: ask === 'angle' ? '°' : 'cm'},
          hint: {angle: 'You cannot find angle $ACD$ yet. First use triangle $ABD$ to find $AD$, the side the two triangles share.',
            AC: '$AC$ is in triangle $ACD$, but you only know one of its sides. Find $AD$ from triangle $ABD$ first.',
            BC: '$BC$ is made of two parts, $BD$ and $DC$. Find $BD$ from triangle $ABD$.'}[ask],
          solution: {
            angle: [AD, 'In triangle $ACD$: $AD$ is opposite angle $C$ and $DC$ is adjacent: TOA.',
              `$\\tan C = \\dfrac{${calc(ad)}}{${q}}$, so $C = ${calc(C)}^\\circ$`, `Angle $ACD = ${shown(C, SPEC1)}^\\circ$ (1 d.p.)`],
            AC: [AD, `In triangle $ACD$, use Pythagoras: $AC^2 = AD^2 + DC^2 = (${calc(ad)})^2 + ${q}^2$`,
              `$AC = ${calc(ac)}$`, `$AC = ${shown(ac, spec)}$ cm (3 s.f.)`],
            BC: [`In triangle $ABD$: $BD$ is adjacent to the $${a}^\\circ$ angle and $AB$ is the hypotenuse: CAH.`,
              `$BD = ${p}\\cos ${a}^\\circ = ${calc(bd)}$ cm`, `$BC = BD + DC = ${calc(bd)} + ${q} = ${calc(bc)}$`, `$BC = ${shown(bc, spec)}$ cm (3 s.f.)`]
          }[ask]
        };
      }
    }
  ],

  // Colour code: hypotenuse orange, opposite pink, adjacent green, the angle yellow; triangles blue.
  // The kite (40 m string at 50°) opens the video and comes back as the "your turn" question.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-0.9, 5.9, -0.7, 6.9], equal: true},
        beats: [
          {say: 'A kite flies on a forty metre string, at an angle of fifty degrees to the ground. How high is the kite?',
            do: [{title: 'Sine, cosine and tangent'}, {text: 'A $40$ m kite string makes $50^\\circ$ with the ground. How high is the kite?'}, {draw: KITE}]},
          {say: 'String, ground and height make a right-angled triangle. But Pythagoras needs two sides, and we only know one.',
            do: [{draw: KITE_H}, {text: 'Pythagoras needs two sides. Here we know one side and one angle.', tone: 'muted'}]},
          {say: 'Trigonometry links the angles of a right-angled triangle to its sides. By the end, this takes one line.',
            do: [{text: '**Trigonometry** links the angles of a right-angled triangle to its sides.', tone: 'accent'}, {highlight: 'h'}]}
        ]
      },
      {
        chapter: 'Naming the sides',
        layout: 'split',
        figure: {view: [-0.4, 7.6, -1, 4.4], equal: true},
        beats: [
          {say: 'First, name the sides. The hypotenuse is opposite the right angle: the longest side, as in Pythagoras.',
            do: [{title: 'Naming the sides'}, {draw: TRI},
              {draw: {seg: [[0, 0], [5.6, 3.8]], id: 'hyp', color: 'orange', label: 'hypotenuse', anchor: 'nw'}},
              {text: '**Hypotenuse**: opposite the right angle.'}]},
          {say: 'Now mark the angle we’re using, theta. The side across from theta, not touching it, is the opposite.',
            do: [{draw: [{angle: [[5.6, 0], [0, 0], [5.6, 3.8]], id: 'th', label: '$\\theta$', color: 'yellow'},
              {seg: [[5.6, 0], [5.6, 3.8]], id: 'opp', color: 'pink', label: 'opposite', anchor: 'e'}]},
            {text: '**Opposite**: across from $\\theta$.'}]},
          {say: 'The side touching theta that is not the hypotenuse is the adjacent. Adjacent means next to.',
            do: [{draw: {seg: [[0, 0], [5.6, 0]], id: 'adj', color: 'green', label: 'adjacent', anchor: 's'}},
              {text: '**Adjacent**: next to $\\theta$, not the hypotenuse.'}]},
          {say: 'Careful: these depend on the angle. Move theta to the top corner, and opposite and adjacent swap.',
            do: [{fade: 'th'}, {fade: 'opp'}, {fade: 'adj'},
              {draw: [{angle: [[5.6, 0], [5.6, 3.8], [0, 0]], label: '$\\theta$', color: 'yellow'},
                {seg: [[0, 0], [5.6, 0]], color: 'pink', label: 'opposite', anchor: 's'},
                {seg: [[5.6, 0], [5.6, 3.8]], color: 'green', label: 'adjacent', anchor: 'e'}]}]},
          {say: 'The hypotenuse never moves. So always mark the angle first, then label the other two sides.',
            do: [{text: 'Mark the angle first, then label the sides.', tone: 'accent'}, {highlight: 'hyp'}]}
        ]
      },
      {
        chapter: 'Three ratios',
        layout: 'split',
        figure: {view: [-1.3, 8.2, -1.1, 8.6], equal: true},
        beats: [
          {say: 'Here is a right-angled triangle with sides three, four and five, and an angle theta.',
            do: [{title: 'Same angle, same ratio'},
              {draw: [{poly: [[0, 5.2], [4, 5.2], [4, 8.2]], color: 'blue', fill: true}, {angle: [[0, 5.2], [4, 5.2], [4, 8.2]], right: true, color: 'white'},
                {angle: [[4, 5.2], [0, 5.2], [4, 8.2]], label: '$\\theta$', color: 'yellow'},
                {label: [2, 5.2], text: '$4$', anchor: 's'}, {label: [4, 6.7], text: '$3$', anchor: 'e', color: 'pink'},
                {label: [2, 6.7], text: '$5$', anchor: 'nw', color: 'orange'}]}]},
          {say: 'Opposite divided by hypotenuse is three over five, which is nought point six.',
            do: [{math: '\\dfrac{\\cpink{\\text{opp}}}{\\corange{\\text{hyp}}} = \\dfrac{\\cpink{3}}{\\corange{5}} = 0.6', id: 'r1'}]},
          {say: 'Now enlarge it by scale factor two. The angles do not change, so theta stays the same, but the sides become six, eight and ten.',
            do: [{draw: {poly: [[0, 5.2], [4, 5.2], [4, 8.2]], id: 'G', color: 'green', fill: true}},
              {animate: {id: 'G', to: {poly: [[0, 0], [6.4, 0], [6.4, 4.8]]}, dur: 1.6}, at: 0.6},
              {draw: [{angle: [[0, 0], [6.4, 0], [6.4, 4.8]], right: true, color: 'white'}, {angle: [[6.4, 0], [0, 0], [6.4, 4.8]], label: '$\\theta$', color: 'yellow'},
                {label: [3.2, 0], text: '$8$', anchor: 's'}, {label: [6.4, 2.4], text: '$6$', anchor: 'e', color: 'pink'},
                {label: [3.2, 2.4], text: '$10$', anchor: 'nw', color: 'orange'}], at: 2.4}]},
          {say: 'Opposite over hypotenuse is now six over ten: nought point six again. Same angle, same ratio, whatever the size.',
            do: [{math: '\\dfrac{\\cpink{6}}{\\corange{10}} = 0.6', id: 'r2', note: 'the same!'}, {highlight: 'r2'}]},
          {say: 'So the ratio depends only on the angle. It is called the sine of theta: opposite over hypotenuse.',
            do: [{clear: 'all'}, {math: '\\sin\\theta = \\dfrac{\\text{opp}}{\\text{hyp}}', id: 'sin'}]},
          {say: 'There are two more. Cosine is adjacent over hypotenuse. Tangent is opposite over adjacent.',
            do: [{math: '\\cos\\theta = \\dfrac{\\text{adj}}{\\text{hyp}}', id: 'cos'}, {math: '\\tan\\theta = \\dfrac{\\text{opp}}{\\text{adj}}', id: 'tan'}]},
          {say: 'To remember them, take the first letters: soh, cah, toa.',
            do: [{text: '**SOH CAH TOA**', id: 'soh', tone: 'accent'}, {box: 'soh'}]}
        ]
      },
      {
        chapter: 'Finding a side',
        layout: 'split',
        figure: {view: [-0.5, 6.4, -0.9, 4.3], equal: true},
        beats: [
          {say: 'Let’s find a side. This triangle has a hypotenuse of twelve centimetres and an angle of thirty five degrees.',
            do: [{title: 'Finding a side'},
              {draw: [{poly: [[0, 0], [5.24, 0], [5.24, 3.67]], color: 'blue', fill: true}, {angle: [[0, 0], [5.24, 0], [5.24, 3.67]], right: true, color: 'white'},
                ...arcAt([5.24, 0], [0, 0], [5.24, 3.67], '$35^\\circ$'),
                {seg: [[0, 0], [5.24, 3.67]], color: 'orange', label: '$12$ cm', anchor: 'nw'},
                {seg: [[5.24, 0], [5.24, 3.67]], id: 'x', color: 'pink', label: '$x$', anchor: 'e'}]}]},
          {say: 'From thirty five degrees, x is opposite and twelve is the hypotenuse. That’s soh, so use sine.',
            do: [{text: '$x$ is opposite, $12$ is the hypotenuse: **SOH**.'}, {math: '\\sin 35^\\circ = \\dfrac{\\cpink{x}}{\\corange{12}}', id: 's1'}]},
          {say: 'x is divided by twelve, so multiply both sides by twelve.',
            do: [{math: 'x = 12\\sin 35^\\circ', id: 's2', note: '$\\times 12$'}]},
          {say: 'The calculator gives six point eight eight two and so on. So x is six point eight eight centimetres, to three significant figures.',
            do: [{math: 'x = 6.882\\ldots \\approx 6.88 \\text{ cm}', id: 'ans', note: '3 s.f.'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Unknown on the bottom',
        layout: 'split',
        figure: {view: [-0.7, 6, -0.9, 4.9], equal: true},
        beats: [
          {say: 'Now x is the hypotenuse. We know the side next to the forty degree angle: eight centimetres.',
            do: [{title: 'When $x$ is on the bottom'},
              {draw: [{poly: [[0, 0], [5.2, 0], [0, 4.363]], color: 'blue', fill: true}, {angle: [[5.2, 0], [0, 0], [0, 4.363]], right: true, color: 'white'},
                ...arcAt([0, 0], [5.2, 0], [0, 4.363], '$40^\\circ$'),
                {seg: [[0, 0], [5.2, 0]], color: 'green', label: '$8$ cm', anchor: 's'},
                {seg: [[5.2, 0], [0, 4.363]], id: 'x', color: 'pink', label: '$x$', anchor: 'ne'}]}]},
          {say: 'Adjacent and hypotenuse: cah, so cosine. Cos forty equals eight over x.',
            do: [{math: '\\cos 40^\\circ = \\dfrac{\\cgreen{8}}{\\cpink{x}}', id: 's1', note: 'CAH'}]},
          {say: 'This time x is on the bottom. Multiply both sides by x, then divide by cos forty.',
            do: [{math: 'x = \\dfrac{8}{\\cos 40^\\circ}', id: 's2', note: '$\\times x$, then $\\div \\cos 40^\\circ$'}]},
          {say: 'So x is ten point four centimetres, to three significant figures: longer than eight, as a hypotenuse must be.',
            do: [{math: 'x = 10.44\\ldots \\approx 10.4 \\text{ cm}', id: 'ans', note: '$> 8$ ✓'}, {box: 'ans'}]},
          {say: 'A common slip is to multiply: eight cos forty is six point one three. Shorter than eight, so it cannot be the hypotenuse.',
            do: [{math: '8\\cos 40^\\circ = 6.13', id: 'w', note: 'shorter than $8$: wrong!'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Finding an angle',
        layout: 'split',
        figure: {view: [-0.5, 7.7, -0.9, 5.3], equal: true},
        beats: [
          {say: 'Now the other way: two sides give the angle. Here the opposite is seven and the adjacent is nine.',
            do: [{title: 'Finding an angle'},
              {draw: [{poly: [[0, 0], [6.3, 0], [6.3, 4.9]], color: 'blue', fill: true}, {angle: [[0, 0], [6.3, 0], [6.3, 4.9]], right: true, color: 'white'},
                {angle: [[6.3, 0], [0, 0], [6.3, 4.9]], id: 'th', label: '$\\theta$', color: 'yellow'},
                {seg: [[6.3, 0], [6.3, 4.9]], color: 'pink', label: '$7$ cm', anchor: 'e'},
                {seg: [[0, 0], [6.3, 0]], color: 'green', label: '$9$ cm', anchor: 's'}]}]},
          {say: 'Opposite and adjacent: toa, so tangent. Tan theta is seven over nine.',
            do: [{math: '\\tan\\theta = \\dfrac{\\cpink{7}}{\\cgreen{9}}', id: 's1', note: 'TOA'}]},
          {say: 'To undo tan, use inverse tan. On most calculators, that is shift, then tan.',
            do: [{math: '\\theta = \\tan^{-1}\\left(\\dfrac{7}{9}\\right)', id: 's2', note: 'SHIFT, tan'}]},
          {say: 'Theta is thirty seven point nine degrees, to one decimal place.',
            do: [{math: '\\theta = 37.87\\ldots \\approx 37.9^\\circ', id: 'ans', note: '1 d.p.'}, {box: 'ans'}, {highlight: 'th'}]},
          {say: 'Check your calculator is in degrees: sine of thirty should give nought point five.',
            do: [{text: 'Calculator in degrees? Test it: $\\sin 30^\\circ = 0.5$', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-0.9, 5.9, -0.7, 6.9], equal: true},
        beats: [
          {say: 'Your turn. Back to the kite: a forty metre string, at fifty degrees to the ground. Find the height, h.',
            do: [{title: 'Your turn'}, {text: 'String $40$ m, at $50^\\circ$ to the ground. Find the height $h$.'}, {draw: [...KITE, ...KITE_H]}]},
          {say: 'Which ratio links the string and the height? Give h to three significant figures.',
            do: [{try: 'Find $h$, correct to 3 significant figures.', seconds: 9}]},
          {say: 'The string is the hypotenuse and h is opposite, so use sine. h is forty sine fifty: thirty point six metres.',
            do: [{answer: '$\\sin 50^\\circ = \\dfrac{h}{40}$, so $h = 40\\sin 50^\\circ = 30.6$ m'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 6.3, -0.8, 7], equal: true},
        beats: [
          {say: 'Exam style. A boat sails from harbour H on a bearing of zero five zero degrees, until it is nine kilometres east of H. How far has it sailed?',
            do: [{title: 'Exam-style'}, {text: 'A boat sails from $H$ on a bearing of $050^\\circ$ until it is $9$ km east of $H$. How far has it sailed?'},
              {draw: [{seg: [[0, 0], [0, 6.4]], color: 'white', arrow: true}, {label: [0, 6.4], text: '$N$', anchor: 'n'},
                {point: [0, 0], label: '$H$', anchor: 'sw', color: 'white'}]}]},
          {say: 'Bearings are measured clockwise from north. So the fifty degrees is between the north line and the boat’s path.',
            do: [{draw: [{seg: [[0, 0], [5.4, 4.531]], id: 'path', color: 'orange'}, {point: [5.4, 4.531], color: 'orange'},
              ...arcAt([0, 2], [0, 0], [5.4, 4.531], '$50^\\circ$')]}, {highlight: 'path'}]},
          {say: 'A line due east from the north line to the boat makes a right angle. It is nine kilometres, opposite the fifty degrees.',
            do: [{draw: [{seg: [[0, 4.531], [5.4, 4.531]], id: 'east', color: 'pink', label: '$9$ km', anchor: 'n'},
              {angle: [[0, 0], [0, 4.531], [5.4, 4.531]], right: true, color: 'white'}]}, {highlight: 'east'}]},
          {say: 'The path, d, is the hypotenuse. Opposite and hypotenuse: sine. So sine fifty is nine over d.',
            do: [{draw: {label: [2.7, 2.27], text: '$d$', anchor: 'se', color: 'orange'}}, {math: '\\sin 50^\\circ = \\dfrac{\\cpink{9}}{\\corange{d}}', id: 's1', note: 'SOH'}]},
          {say: 'd is on the bottom, so d is nine divided by sine fifty: eleven point seven kilometres, to three significant figures.',
            do: [{math: 'd = \\dfrac{9}{\\sin 50^\\circ}', id: 's2'}, {math: 'd = 11.74\\ldots \\approx 11.7 \\text{ km}', id: 'ans', note: '3 s.f.'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.4, 7.6, -1, 4.4], equal: true},
        beats: [
          {say: 'To recap. Mark the angle, then label the sides: hypotenuse, opposite and adjacent.',
            do: [{title: 'Recap'},
              {draw: [...TRI, {angle: [[5.6, 0], [0, 0], [5.6, 3.8]], label: '$\\theta$', color: 'yellow'},
                {seg: [[0, 0], [5.6, 3.8]], color: 'orange', label: 'hypotenuse', anchor: 'nw'},
                {seg: [[5.6, 0], [5.6, 3.8]], color: 'pink', label: 'opposite', anchor: 'e'},
                {seg: [[0, 0], [5.6, 0]], color: 'green', label: 'adjacent', anchor: 's'}]},
              {math: '\\sin\\theta = \\dfrac{O}{H} \\quad \\cos\\theta = \\dfrac{A}{H} \\quad \\tan\\theta = \\dfrac{O}{A}', id: 'f'}]},
          {say: 'Choose the ratio with the side you know and the side you want. Unknown on top: multiply. On the bottom: divide.',
            do: [{list: ['Choose the ratio: **SOH CAH TOA**', 'Unknown on top: **multiply**', 'Unknown on the bottom: **divide**']}]},
          {say: 'For an angle, use inverse sine, cos or tan, in degrees. Now try the practice questions.',
            do: [{math: '\\theta = \\tan^{-1}\\left(\\dfrac{O}{A}\\right)', id: 'inv', note: 'in degrees'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
