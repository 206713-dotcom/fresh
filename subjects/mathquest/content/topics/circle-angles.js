// Circle theorems (0580 E4.7/E4.8, 0607 E5.6/E5.7): all six angle facts and the three chord/tangent symmetry
// facts. The Core-only pair (semicircle, tangent–radius) is circle-right; arcs and sectors are in circles.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const R = 3;                                   // drawing radius of every circle
const r3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
/** Point at `deg` degrees (anticlockwise from east) on the circle of radius r about c. */
const P = (deg, r = R, c = [0, 0]) => [r3(c[0] + r * Math.cos(rad(deg))), r3(c[1] + r * Math.sin(rad(deg)))];
const ANCHORS = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
/** Compass anchor pointing outwards at `deg` degrees. */
const away = deg => ANCHORS[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
const awayFrom = p => away((Math.atan2(p[1], p[0]) * 180) / Math.PI);
const lab = n => `$${tex.num(n)}^\\circ$`;     // an angle label: $56^\circ$
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const arcPts = (from, to, n = 24) => Array.from({length: n + 1}, (_, i) => P(from + ((to - from) * i) / n));

const TRIO = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['X', 'Y', 'Z']];
const QUADS = [['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S'], ['E', 'F', 'G', 'H'], ['K', 'L', 'M', 'N'], ['W', 'X', 'Y', 'Z']];

/** Practice-card circle about the origin. pts {name: degrees | [x, y]}; lines [p, q, colour, dashed] ('O' =
 *  centre); right [p, vertex, q]; angles [p, vertex, q, label, colour] (smaller angle; unknowns pink). */
function circleFig({pts, lines = [], right = [], angles = [], extra = [], centre = true, oAnchor = 'n', pad = 1.1}) {
  const at = {O: [0, 0]};
  for (const [k, v] of Object.entries(pts)) at[k] = Array.isArray(v) ? v : P(v);
  const items = [{circle: [[0, 0], R], color: 'white'}, ...extra];
  for (const [a, b, color = 'blue', dashed = false] of lines) items.push({seg: [at[a], at[b]], color, ...(dashed ? {dashed: true} : {})});
  for (const [a, v, b] of right) items.push({angle: [at[a], at[v], at[b]], right: true, color: 'muted'});
  for (const [a, v, b, label, color = 'yellow'] of angles) items.push({angle: [at[a], at[v], at[b]], label, color});
  for (const [k, p] of Object.entries(at)) if (k !== 'O') items.push(pt(k, p, awayFrom(p)));
  if (centre) items.push(pt('O', [0, 0], oAnchor));
  const xs = Object.values(at).map(p => p[0]), ys = Object.values(at).map(p => p[1]);
  return {view: [r3(Math.min(-R, ...xs) - pad), r3(Math.max(R, ...xs) + pad), r3(Math.min(-R, ...ys) - pad), r3(Math.max(R, ...ys) + pad)], equal: true, items};
}

/** Corners (in degrees) of a cyclic quadrilateral ABCD, in order round the circle, with angle DAB = a. */
function quadAt(a, rot, fa = 0.5, fc = 0.5) {
  const arcBAD = 360 - 2 * a;
  return [rot + arcBAD * fa, rot, rot + arcBAD + 2 * a * fc, rot + arcBAD];
}

/** Tangent from the outside point (distance d = R / sin(t/2) in direction phi) touching at phi ± (90 − t/2). */
function tangentPair(t, phi) {
  const d = R / Math.sin(rad(t / 2));
  return {E: [r3(d * Math.cos(rad(phi))), r3(d * Math.sin(rad(phi)))], a: phi + 90 - t / 2, b: phi - 90 + t / 2};
}

/** End of a tangent at the circle point `deg`, `len` units along it (positive = anticlockwise direction). */
const tanEnd = (deg, len) => [r3(R * Math.cos(rad(deg)) - len * Math.sin(rad(deg))), r3(R * Math.sin(rad(deg)) + len * Math.cos(rad(deg)))];

/** "(2x + 10)" style expression for m·x + c, bracketed only when there is a constant term. */
const lin = (m, c) => {
  const core = `${m === 1 ? '' : m}x${c > 0 ? ` + ${c}` : c < 0 ? ` - ${-c}` : ''}`;
  return c === 0 ? core : `(${core})`;
};

// Video coordinates (R = 3, centre at the origin unless stated)
const O = [0, 0], CIRC = {circle: [O, R], color: 'white'}, SQ = {view: [-4, 4, -4, 4], equal: true};
const H = {A: P(220), B: P(320)};                                        // hook: chord AB, arc 100°
const Z = {A: P(220), B: P(320), C: P(110), D: P(290)};                  // proof: C at 110°, D opposite C
const CQ = {A: P(190), B: P(110), C: P(30), D: P(260)};                  // cyclic quadrilateral: A = 105°, C = 75°
const YT = {A: P(200), B: P(340), C: P(100)};                            // your turn: OAB = 20°
const TG = {T: [6, 0], A: P(60), B: P(-60)};                             // two tangents, angle T = 60°
const CH = {O: [1.6, 0], A: [-0.8, -1.8], B: [4, -1.8], M: [1.6, -1.8]};  // chord 16, radius 10, distance 6 (scaled)
const CH2 = [[1.436, 2.995], [4.522, -0.681], [2.979, 1.157]];           // an equal chord (ends, midpoint)
const AS = {A: P(270), B: P(40), C: P(150), S: [-4, -3], T: [4, -3]};    // alternate segment: TAB = ACB = 65°
const EX = {T: [5.23, 0], A: P(55), B: P(-55), C: P(170), D: P(10)};     // exam: ATB = 70°

export default {
  id: 'circle-angles',
  title: 'Circle theorems',
  unit: 'geometry',
  tier: 'extended',
  requires: ['angles'],
  syllabus: {'0580': ['E4.7', 'E4.8'], '0607': ['E5.6', 'E5.7']},
  summary: 'Use the angle, chord and tangent facts of a circle to find unknown angles, and give the reason for each step.',

  learn: {
    intro: 'Draw chords and tangents in a circle and the angles are no longer free: some must be equal, some add to $180^\\circ$, some are exactly double others. Engineers use these facts to design arches and gears, and in the exam each fact is a reason that earns marks.',
    sections: [
      {
        title: 'The language, and two right angles',
        body: [
          'A **chord** joins two points on a circle; a **segment** is the region between a chord and an arc. A **tangent** touches the circle at one point. An angle **stands on** a chord or arc when its arms go to its two ends.',
          'Two right angles appear again and again: the **angle in a semicircle** is $90^\\circ$, and a **tangent meets the radius** at $90^\\circ$.',
          'In the exam, write a reason beside each angle in the standard words, such as "angles in the same segment" or "alternate segment theorem".'
        ],
        tip: 'Mark every radius. Radii are equal, so a triangle with two radii as sides is isosceles.'
      },
      {
        title: 'The angle at the centre',
        body: [
          'The angle an arc $AB$ makes at the centre is **twice** the angle it makes at any point $C$ on the rest of the circle: $\\angle AOB = 2 \\times \\angle ACB$.',
          'Why? Join $C$ to $O$. Since $OA = OB = OC$ (radii), triangles $AOC$ and $BOC$ are isosceles, with base angles $a$ and $b$. The exterior angles at $O$ are $2a$ and $2b$, so $\\angle AOB = 2(a + b) = 2 \\times \\angle ACB$.',
          'If $AB$ is a diameter, $\\angle AOB = 180^\\circ$, so $\\angle ACB = 90^\\circ$. And two angles on the same arc, on the same side of the chord, are both half the same centre angle: **angles in the same segment are equal**.'
        ],
        formula: '\\angle AOB = 2 \\times \\angle ACB',
        tip: 'The angle at the centre is always the bigger one. If yours is smaller, you have halved instead of doubled.'
      },
      {
        title: 'Cyclic quadrilaterals',
        body: [
          'A **cyclic quadrilateral** has all four corners on a circle. Opposite angles add up to $180^\\circ$: their centre angles make a full turn, $360^\\circ$, and each angle is half of its centre angle.',
          'If $\\angle A = 105^\\circ$, then $\\angle C = 75^\\circ$. With expressions such as $(2x + 10)^\\circ$ and $(x + 35)^\\circ$, add them, set the total equal to $180$ and solve.'
        ],
        formula: '\\angle A + \\angle C = 180^\\circ, \\quad \\angle B + \\angle D = 180^\\circ',
        tip: 'A quadrilateral with a corner at the centre $O$ is not cyclic: all four corners must be on the circle.'
      },
      {
        title: 'Tangents and chords',
        body: [
          'Two tangents from a point $T$ outside the circle are **equal in length**, so triangle $TAB$ is isosceles. With the radii they make a kite $OATB$ with two right angles, so $\\angle ATB + \\angle AOB = 180^\\circ$.',
          'The **alternate segment theorem**: the angle between a tangent and a chord equals the angle that chord makes in the other segment. If the tangent at $A$ makes $65^\\circ$ with chord $AB$, then $\\angle ACB = 65^\\circ$.',
          'The perpendicular from the centre to a chord bisects it, so the **perpendicular bisector of a chord passes through the centre**, and **equal chords are equally far from the centre**. Radius, half-chord and distance make a right-angled triangle: use Pythagoras.'
        ],
        tip: 'In the alternate segment theorem the matching angle is across the chord, at the third corner of the triangle, never the angle right next to the tangent.'
      }
    ],
    keyFacts: [
      {label: 'Angle at the centre is twice the angle at the circumference', tex: '\\angle AOB = 2 \\times \\angle ACB'},
      {label: 'Right angles in a circle', tex: '\\text{angle in a semicircle} = 90^\\circ, \\quad \\text{tangent} \\perp \\text{radius}'},
      {label: 'Angles in the same segment are equal', tex: '\\angle ACB = \\angle ADB'},
      {label: 'Opposite angles of a cyclic quadrilateral', tex: '\\angle A + \\angle C = 180^\\circ'},
      {label: 'Alternate segment theorem (tangent at A)', tex: '\\angle TAB = \\angle ACB'},
      {label: 'Equal tangents; perpendicular from the centre bisects a chord', tex: 'TA = TB, \\quad AM = MB'}
    ]
  },

  examples: [
    {
      title: 'The angle at the centre',
      level: 1,
      question: '$A$, $B$ and $C$ lie on a circle with centre $O$. Angle $ACB = 38^\\circ$. Find angle $AOB$, giving a reason.',
      steps: [
        {text: 'Both angles stand on the same arc $AB$: $\\angle AOB$ at the centre and $\\angle ACB$ at the circumference. So the centre theorem applies.'},
        {text: 'The angle at the centre is twice the angle at the circumference, so double $38^\\circ$.', tex: '\\angle AOB = 2 \\times 38^\\circ = 76^\\circ'},
        {text: 'Sense check: the centre angle should be the bigger of the two, and $76^\\circ > 38^\\circ$.'}
      ],
      answer: '$\\angle AOB = 76^\\circ$ (angle at the centre is twice the angle at the circumference)'
    },
    {
      title: 'A cyclic quadrilateral with algebra',
      level: 2,
      question: '$ABCD$ is a cyclic quadrilateral. Angle $ABC = (2x + 10)^\\circ$ and angle $ADC = (x + 35)^\\circ$. Find $x$, and hence angle $ABC$.',
      steps: [
        {text: '$B$ and $D$ are opposite corners of a cyclic quadrilateral, so their angles add up to $180^\\circ$.', tex: '(2x + 10) + (x + 35) = 180'},
        {text: 'Collect like terms to get a linear equation.', tex: '3x + 45 = 180'},
        {text: 'Subtract $45$ from both sides, then divide by $3$.', tex: '3x = 135 \\quad \\Rightarrow \\quad x = 45'},
        {text: 'Substitute back to find the angle the question asks for.', tex: '\\angle ABC = 2(45) + 10 = 100^\\circ'},
        {text: 'Check: $\\angle ADC = 45 + 35 = 80^\\circ$, and $100^\\circ + 80^\\circ = 180^\\circ$.'}
      ],
      answer: '$x = 45$, angle $ABC = 100^\\circ$'
    },
    {
      title: 'Exam-style: a tangent, a chord and the centre',
      level: 3,
      question: '$TA$ is a tangent to the circle at $A$, and $O$ is the centre. $B$ and $C$ lie on the circle, with $C$ on the major arc $AB$. Angle $TAB = 64^\\circ$. Find, giving reasons, (a) angle $ACB$, (b) angle $AOB$, (c) angle $OAB$.',
      steps: [
        {text: '(a) $\\angle TAB$ is between the tangent and the chord $AB$. By the alternate segment theorem it equals the angle $AB$ makes in the other segment, at $C$.', tex: '\\angle ACB = 64^\\circ'},
        {text: '(b) $\\angle AOB$ and $\\angle ACB$ stand on the same arc $AB$; the angle at the centre is twice the angle at the circumference.', tex: '\\angle AOB = 2 \\times 64^\\circ = 128^\\circ'},
        {text: '(c) $OA = OB$ (radii), so triangle $OAB$ is isosceles with equal base angles.', tex: '\\angle OAB = \\tfrac{1}{2}(180^\\circ - 128^\\circ) = 26^\\circ'},
        {text: 'Check: the radius meets the tangent at $90^\\circ$, and $26^\\circ + 64^\\circ = 90^\\circ$.'}
      ],
      answer: '(a) $64^\\circ$ (b) $128^\\circ$ (c) $26^\\circ$'
    }
  ],

  mistakes: [
    {
      wrong: 'Halving the wrong way: the angle at the circumference is $40^\\circ$, so "the angle at the centre is $20^\\circ$".',
      right: 'The centre angle is the bigger one: $\\angle AOB = 2 \\times 40^\\circ = 80^\\circ$.',
      why: 'Test it on a diameter: the angle at the centre is $180^\\circ$ and the angle in the semicircle is $90^\\circ$. The centre angle is double, never half.'
    },
    {
      wrong: 'Treating a quadrilateral with a corner at the centre as cyclic: in $OABC$ with $\\angle AOC = 130^\\circ$, "$\\angle ABC = 180^\\circ - 130^\\circ = 50^\\circ$".',
      right: 'Use the angle at the centre. With $B$ on the minor arc $AC$, $\\angle ABC$ is half the reflex angle $AOC$: $\\tfrac{1}{2} \\times 230^\\circ = 115^\\circ$.',
      why: 'The cyclic quadrilateral rule needs all four corners on the circle, and $O$ is not on it. The angles of $OABC$ only add to $360^\\circ$.'
    },
    {
      wrong: 'The wrong angle in the alternate segment theorem: the tangent at $A$ makes $70^\\circ$ with chord $AB$, so "$\\angle ABC = 70^\\circ$".',
      right: 'The equal angle is across the chord $AB$, at the third point: $\\angle ACB = 70^\\circ$.',
      why: 'The tangent–chord angle equals the angle the **same chord** makes in the other segment. Chord $AB$ makes $\\angle ACB$; angle $ABC$ stands on chord $AC$.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$A$, $B$ and $C$ lie on a circle with centre $O$. Angle $AOB = 112^\\circ$. Find angle $ACB$, marked $x$.',
      figure: circleFig({pts: {A: 214, B: 326, C: 100}, lines: [['O', 'A', 'orange'], ['O', 'B', 'orange'], ['C', 'A'], ['C', 'B']],
        angles: [['A', 'O', 'B', lab(112)], ['A', 'C', 'B', '$x$', 'pink']]}),
      answer: {type: 'number', value: 56, unit: '°'},
      hint: 'Both angles stand on the same arc $AB$. Which is bigger: the angle at the centre or the angle at the circumference?',
      solution: ['$\\angle AOB$ (at the centre) and $\\angle ACB$ (at the circumference) both stand on arc $AB$.',
        'The angle at the centre is twice the angle at the circumference, so $x = 112^\\circ \\div 2 = 56^\\circ$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: '$ABCD$ is a cyclic quadrilateral. Angle $DAB = 104^\\circ$. Find angle $BCD$, marked $x$.',
      figure: circleFig({pts: {A: 190, B: 115, C: 10, D: 267}, centre: false, lines: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']],
        angles: [['D', 'A', 'B', lab(104)], ['B', 'C', 'D', '$x$', 'pink']]}),
      answer: {type: 'number', value: 76, unit: '°'},
      hint: '$A$ and $C$ are opposite corners of a quadrilateral whose corners all lie on the circle.',
      solution: ['Opposite angles of a cyclic quadrilateral add up to $180^\\circ$.', '$x = 180^\\circ - 104^\\circ = 76^\\circ$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: '$AB$ is a diameter of the circle with centre $O$, and $C$ is a point on the circle. Which reason explains why angle $ACB = 90^\\circ$?',
      figure: circleFig({pts: {A: 180, B: 0, C: 115}, oAnchor: 's', lines: [['A', 'B', 'orange'], ['C', 'A'], ['C', 'B']], right: [['A', 'C', 'B']]}),
      answer: {type: 'mcq', choices: ['Angle in a semicircle $= 90^\\circ$', 'Angle between a tangent and a radius $= 90^\\circ$',
        'Opposite angles of a cyclic quadrilateral add up to $180^\\circ$', 'Angles in the same segment are equal'], correct: 0,
      why: {1: 'There is no tangent here: $CA$ and $CB$ are chords. The right angle comes from the diameter.',
        2: 'Only three points lie on the circle, so there is no cyclic quadrilateral.',
        3: 'That compares two angles on the same chord. Here there is one angle, standing on a diameter.'}},
      hint: 'Look at what kind of chord $AB$ is.',
      solution: ['$AB$ passes through the centre, so it is a diameter, and $C$ is on the circle.',
        'The angle at the centre on $AB$ is $180^\\circ$, so the angle at $C$ is half of it: the angle in a semicircle is $90^\\circ$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: '$TA$ is a tangent to the circle at $A$, and $O$ is the centre. Angle $AOT = 58^\\circ$. Find angle $ATO$, marked $x$.',
      figure: circleFig({pts: {A: 270, T: [4.801, -3]}, lines: [['O', 'A', 'orange'], ['O', 'T']], right: [['O', 'A', 'T']],
        extra: [{seg: [[-1.6, -3], [4.801, -3]], color: 'green'}],
        angles: [['A', 'O', 'T', lab(58)], ['A', 'T', 'O', '$x$', 'pink']], oAnchor: 'w'}),
      answer: {type: 'number', value: 32, unit: '°'},
      hint: 'What angle does a tangent make with the radius at the point where it touches the circle?',
      solution: ['The tangent meets the radius $OA$ at $90^\\circ$, so $\\angle OAT = 90^\\circ$.',
        'Angles in triangle $OAT$ add up to $180^\\circ$: $x = 180^\\circ - 90^\\circ - 58^\\circ = 32^\\circ$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: '$PQRS$ is a cyclic quadrilateral. Angle $PQR = (3x - 5)^\\circ$ and angle $PSR = (2x + 10)^\\circ$. Find $x$.',
      figure: circleFig({pts: {P: 170, Q: 90, R: 10, S: 270}, centre: false, lines: [['P', 'Q'], ['Q', 'R'], ['R', 'S'], ['S', 'P']],
        angles: [['P', 'Q', 'R', '$(3x - 5)^\\circ$'], ['R', 'S', 'P', '$(2x + 10)^\\circ$']]}),
      answer: {type: 'number', value: 35},
      hint: '$Q$ and $S$ are opposite corners. What do opposite angles of a cyclic quadrilateral add up to?',
      solution: ['Opposite angles of a cyclic quadrilateral add up to $180^\\circ$: $(3x - 5) + (2x + 10) = 180$', '$5x + 5 = 180$, so $5x = 175$ and $x = 35$.',
        'Check: $3(35) - 5 = 100$ and $2(35) + 10 = 80$, which add up to $180$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The line $ST$ is a tangent to the circle at $A$, and $O$ is the centre. Angle $TAB = 70^\\circ$. Which other angle must also be $70^\\circ$?',
      figure: circleFig({pts: {A: 270, B: 50, C: 150, S: [-4.2, -3], T: [4.2, -3]}, oAnchor: 'nw',
        lines: [['S', 'T', 'green'], ['A', 'B'], ['B', 'C'], ['C', 'A'], ['O', 'A', 'orange', true], ['O', 'B', 'orange', true]],
        angles: [['T', 'A', 'B', lab(70)]]}),
      answer: {type: 'mcq', choices: ['Angle $ACB$', 'Angle $ABC$', 'Angle $AOB$', 'Angle $OAB$'], correct: 0,
        why: {1: 'Angle $ABC$ stands on chord $AC$, not $AB$. The equal angle is the one chord $AB$ makes across from the tangent, at $C$.',
          2: 'Angle $AOB$ is at the centre on arc $AB$, so it is twice the angle at the circumference: $140^\\circ$.',
          3: 'The radius $OA$ meets the tangent at $90^\\circ$, so angle $OAB = 90^\\circ - 70^\\circ = 20^\\circ$.'}},
      hint: 'The angle between a tangent and a chord matches an angle in the other segment. Which chord makes the $70^\\circ$ here?',
      solution: ['$\\angle TAB$ is the angle between the tangent and the chord $AB$.',
        'Alternate segment theorem: it equals the angle that chord $AB$ makes in the other segment, at $C$. So $\\angle ACB = 70^\\circ$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$SAT$ is a tangent to the circle at $A$, and $B$ and $C$ lie on the circle. Angle $TAB = 72^\\circ$ and angle $BAC = 50^\\circ$. Find angle $ABC$, marked $x$.',
      figure: circleFig({pts: {A: 270, B: 54, C: 154, S: [-4.2, -3], T: [4.2, -3]}, centre: false,
        lines: [['S', 'T', 'green'], ['A', 'B'], ['B', 'C'], ['C', 'A']],
        angles: [['T', 'A', 'B', lab(72)], ['B', 'A', 'C', lab(50)], ['A', 'B', 'C', '$x$', 'pink']]}),
      answer: {type: 'number', value: 58, unit: '°'},
      hint: 'Which angle in triangle $ABC$ does the tangent–chord angle $TAB$ match?',
      solution: ['Alternate segment theorem: $\\angle ACB = \\angle TAB = 72^\\circ$.',
        'Angles in triangle $ABC$ add up to $180^\\circ$: $x = 180^\\circ - 72^\\circ - 50^\\circ = 58^\\circ$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: '$A$, $B$ and $C$ lie on a circle with centre $O$. Angle $OAB = 24^\\circ$. Find angle $ACB$, marked $x$.',
      figure: circleFig({pts: {A: 204, B: 336, C: 100}, lines: [['O', 'A', 'orange'], ['O', 'B', 'orange'], ['A', 'B'], ['C', 'A'], ['C', 'B']],
        angles: [['O', 'A', 'B', lab(24)], ['A', 'C', 'B', '$x$', 'pink']]}),
      answer: {type: 'number', value: 66, unit: '°'},
      hint: '$OA$ and $OB$ are both radii. Find angle $AOB$ first.',
      solution: ['$OA = OB$ (radii), so triangle $OAB$ is isosceles and $\\angle OBA = 24^\\circ$.', '$\\angle AOB = 180^\\circ - 24^\\circ - 24^\\circ = 132^\\circ$ (angles in a triangle)',
        'The angle at the centre is twice the angle at the circumference: $x = 132^\\circ \\div 2 = 66^\\circ$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$TA$ and $TB$ are tangents to the circle at $A$ and $B$, and $O$ is the centre. Angle $ATB = 64^\\circ$. Find angle $AOB$, marked $x$.',
      figure: circleFig({pts: {A: 58, B: -58, T: [5.661, 0]}, oAnchor: 'w', lines: [['T', 'A', 'green'], ['T', 'B', 'green'], ['O', 'A', 'orange'], ['O', 'B', 'orange']],
        right: [['O', 'A', 'T'], ['O', 'B', 'T']], angles: [['A', 'T', 'B', lab(64)], ['A', 'O', 'B', '$x$', 'pink']]}),
      answer: {type: 'number', value: 116, unit: '°'},
      hint: 'Look at the quadrilateral $OATB$. What angle does each tangent make with its radius?',
      solution: ['Each tangent meets its radius at $90^\\circ$: $\\angle OAT = \\angle OBT = 90^\\circ$.',
        'Angles in quadrilateral $OATB$ add up to $360^\\circ$: $x = 360^\\circ - 90^\\circ - 90^\\circ - 64^\\circ = 116^\\circ$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: '$A$, $B$ and $C$ lie on a circle with centre $O$, and $B$ is on the minor arc $AC$. Angle $AOC = 130^\\circ$. Find angle $ABC$.',
      figure: circleFig({pts: {A: 205, B: 270, C: 335}, lines: [['O', 'A', 'orange'], ['O', 'C', 'orange'], ['A', 'B'], ['B', 'C']],
        angles: [['A', 'O', 'C', lab(130)], ['A', 'B', 'C', '$x$', 'pink']]}),
      answer: {type: 'mcq', choices: ['$115^\\circ$', '$50^\\circ$', '$65^\\circ$', '$130^\\circ$'], correct: 0,
        why: {1: '$OABC$ is not a cyclic quadrilateral: $O$ is the centre, not a point on the circle. Use the angle at the centre instead.',
          2: '$65^\\circ$ is half of $130^\\circ$, but $B$ is on the minor arc, so angle $ABC$ stands on the major arc. Use the reflex angle $AOC = 230^\\circ$.',
          3: 'An angle at the circumference is half the angle at the centre on the same arc, never equal to it.'}},
      hint: 'Angle $ABC$ stands on the arc $AC$ that does not contain $B$. What is the angle at the centre on that arc?',
      solution: ['$B$ is on the minor arc, so angle $ABC$ stands on the major arc $AC$.', 'The reflex angle $AOC = 360^\\circ - 130^\\circ = 230^\\circ$.',
        'The angle at the centre is twice the angle at the circumference: $\\angle ABC = 230^\\circ \\div 2 = 115^\\circ$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$A$, $B$, $C$ and $D$ lie on a circle with centre $O$. $AC$ is a diameter and angle $BAC = 28^\\circ$. Find angle $ADB$, marked $x$. $D$ is on the same side of $AB$ as $C$.',
      figure: circleFig({pts: {A: 180, B: 56, C: 0, D: 250}, lines: [['A', 'C'], ['A', 'B'], ['B', 'C'], ['D', 'A', 'green'], ['D', 'B', 'green']],
        angles: [['B', 'A', 'C', lab(28)], ['A', 'D', 'B', '$x$', 'pink']], oAnchor: 'n'}),
      answer: {type: 'number', value: 62, unit: '°'},
      hint: 'What is angle $ABC$, given that $AC$ is a diameter? Then look for another angle standing on the same chord as $x$.',
      solution: ['$AC$ is a diameter, so $\\angle ABC = 90^\\circ$ (angle in a semicircle).', '$\\angle ACB = 180^\\circ - 90^\\circ - 28^\\circ = 62^\\circ$ (angles in a triangle)',
        '$\\angle ADB = \\angle ACB = 62^\\circ$ (angles in the same segment, both standing on chord $AB$)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$TA$ and $TB$ are tangents to the circle at $A$ and $B$. $C$ and $D$ are points on the circle, with $D$ on the minor arc $AB$. Angle $ATB = 70^\\circ$. Find angle $ADB$, marked $x$.',
      figure: circleFig({pts: {A: 55, B: -55, C: 170, D: 0, T: [5.23, 0]}, centre: false,
        lines: [['T', 'A', 'green'], ['T', 'B', 'green'], ['A', 'B', 'muted'], ['A', 'C'], ['C', 'B'], ['A', 'D'], ['D', 'B']],
        angles: [['A', 'T', 'B', lab(70)], ['A', 'D', 'B', '$x$', 'pink']]}),
      answer: {type: 'number', value: 125, unit: '°'},
      hint: 'Start with triangle $TAB$: what do you know about $TA$ and $TB$? Then use the tangent–chord angle at $A$.',
      solution: ['Tangents from $T$ are equal, so triangle $TAB$ is isosceles: $\\angle TAB = (180^\\circ - 70^\\circ) \\div 2 = 55^\\circ$.',
        'Alternate segment theorem: $\\angle ACB = \\angle TAB = 55^\\circ$.',
        '$ACBD$ is a cyclic quadrilateral, so $x = 180^\\circ - 55^\\circ = 125^\\circ$ (opposite angles).']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The diagram shows the cross-section of a pipe of radius $25$ cm, less than half full of water. The water surface $AB$ is $48$ cm wide. Find the greatest depth of the water, $d$.',
      figure: (() => {
        const wB = (Math.atan2(-7, 24) * 180) / Math.PI;      // B is at about −16.3°
        return circleFig({pts: {A: [-2.88, -0.84], B: [2.88, -0.84]}, oAnchor: 'n', lines: [['A', 'B'], ['O', 'B', 'orange']],
          extra: [{poly: arcPts(wB, -180 - wB), color: 'blue', fill: true}, {seg: [[0, -0.84], [0, -3]], color: 'pink', dashed: true, label: '$d$', anchor: 'e'},
            {label: [0, -0.84], text: '$48$ cm', anchor: 'n'}, {label: [1.44, -0.42], text: '$25$ cm', anchor: 'ne'}]});
      })(),
      answer: {type: 'number', value: 18, unit: 'cm'},
      hint: 'Draw the perpendicular from the centre $O$ to $AB$. How far is the water surface from $O$?',
      solution: ['The perpendicular from $O$ bisects $AB$ at its midpoint $M$, so $MB = 24$ cm, and $OB = 25$ cm is a radius.',
        '$OM^2 = 25^2 - 24^2 = 625 - 576 = 49$, so $OM = 7$ cm.',
        'The deepest point is directly below $O$, one radius away: $d = 25 - 7 = 18$ cm.']
    }
  ],

  generators: [
    {
      // Angle at the centre ↔ angle at the circumference on the same arc
      id: 'g-centre', level: 1,
      make(r) {
        const half = r.int(18, 78), c = 2 * half;
        const [A, B, C] = r.pick(TRIO);
        const rot = r.pick([0, 0, 30, -30, 180]), off = r.int(-35, 35);
        const findCentre = r.chance(0.5);
        const atC = `${A}${C}${B}`, atO = `${A}O${B}`;
        const open = r.pick([`$${A}$, $${B}$ and $${C}$ lie on a circle with centre $O$.`, `Points $${A}$, $${B}$ and $${C}$ are on the circumference of a circle, centre $O$.`]);
        return {
          level: 1, calc: false,
          prompt: findCentre ? `${open} Angle $${atC} = ${half}^\\circ$. Find angle $${atO}$, marked $x$.` : `${open} Angle $${atO} = ${c}^\\circ$. Find angle $${atC}$, marked $x$.`,
          figure: circleFig({pts: {[A]: 270 - half + rot, [B]: 270 + half + rot, [C]: 90 + off + rot}, oAnchor: away(90 + rot),
            lines: [['O', A, 'orange'], ['O', B, 'orange'], [C, A], [C, B]],
            angles: [[A, 'O', B, findCentre ? '$x$' : lab(c), findCentre ? 'pink' : 'yellow'], [A, C, B, findCentre ? lab(half) : '$x$', findCentre ? 'yellow' : 'pink']]}),
          answer: {type: 'number', value: findCentre ? c : half, unit: '°'},
          hint: 'Both angles stand on the same arc. Which one is bigger: the angle at the centre or the angle at the circumference?',
          solution: [`$\\angle ${atO}$ is at the centre and $\\angle ${atC}$ is at the circumference; both stand on arc $${A}${B}$.`,
            findCentre ? `The angle at the centre is twice the angle at the circumference: $x = 2 \\times ${half}^\\circ = ${c}^\\circ$.`
              : `The angle at the centre is twice the angle at the circumference: $x = ${c}^\\circ \\div 2 = ${half}^\\circ$.`]
        };
      }
    },
    {
      // Opposite angles of a cyclic quadrilateral, or angles in the same segment
      id: 'g-cyclic', level: 1,
      make(r) {
        const [A, B, C, D] = r.pick(QUADS);
        const rot = r.int(0, 11) * 30;
        if (r.chance(0.65)) {
          let a = r.int(55, 128);
          if (a === 90) a = 96;
          const [dA, dB, dC, dD] = quadAt(a, rot, r.pick([0.4, 0.5, 0.6]), r.pick([0.4, 0.5, 0.6]));
          const giveA = r.chance(0.5), g = giveA ? a : 180 - a;
          const [gName, fName] = giveA ? [`${D}${A}${B}`, `${B}${C}${D}`] : [`${B}${C}${D}`, `${D}${A}${B}`];
          return {
            level: 1, calc: false,
            prompt: `$${A}${B}${C}${D}$ is a cyclic quadrilateral. Angle $${gName} = ${g}^\\circ$. Find angle $${fName}$, marked $x$.`,
            figure: circleFig({pts: {[A]: dA, [B]: dB, [C]: dC, [D]: dD}, centre: false, lines: [[A, B], [B, C], [C, D], [D, A]],
              angles: [[D, A, B, giveA ? lab(a) : '$x$', giveA ? 'yellow' : 'pink'], [B, C, D, giveA ? '$x$' : lab(180 - a), giveA ? 'pink' : 'yellow']]}),
            answer: {type: 'number', value: 180 - g, unit: '°'},
            hint: `$${A}$ and $${C}$ are opposite corners, and all four corners lie on the circle.`,
            solution: ['Opposite angles of a cyclic quadrilateral add up to $180^\\circ$.', `$x = 180^\\circ - ${g}^\\circ = ${180 - g}^\\circ$`]
          };
        }
        const s = r.int(25, 70);
        return {
          level: 1, calc: false,
          prompt: `$${A}$, $${B}$, $${C}$ and $${D}$ lie on a circle, with $${C}$ and $${D}$ on the same side of the chord $${A}${B}$. Angle $${A}${C}${B} = ${s}^\\circ$. Find angle $${A}${D}${B}$, marked $x$.`,
          figure: circleFig({pts: {[A]: 270 - s + rot, [B]: 270 + s + rot, [C]: 90 + r.int(-55, -15) + rot, [D]: 90 + r.int(15, 55) + rot}, centre: false,
            lines: [[A, B, 'muted'], [C, A], [C, B], [D, A, 'green'], [D, B, 'green']],
            angles: [[A, C, B, lab(s)], [A, D, B, '$x$', 'pink']]}),
          answer: {type: 'number', value: s, unit: '°'},
          hint: `Both angles stand on the chord $${A}${B}$, on the same side of it.`,
          solution: [`$\\angle ${A}${C}${B}$ and $\\angle ${A}${D}${B}$ both stand on chord $${A}${B}$, in the same segment.`, `Angles in the same segment are equal, so $x = ${s}^\\circ$.`]
        };
      }
    },
    {
      // Isosceles triangle of two radii combined with the centre theorem
      id: 'g-isos-centre', level: 2,
      make(r) {
        const b = r.int(14, 66), h = 90 - b;            // b = angle OAB, h = angle ACB
        const [A, B, C] = r.pick(TRIO);
        const rot = r.pick([0, 0, 40, -40, 180]);
        return {
          level: 2, calc: false,
          prompt: `$${A}$, $${B}$ and $${C}$ lie on a circle with centre $O$. Angle $O${A}${B} = ${b}^\\circ$. Find angle $${A}${C}${B}$, marked $x$.`,
          figure: circleFig({pts: {[A]: 180 + b + rot, [B]: 360 - b + rot, [C]: 90 + r.int(-30, 30) + rot}, oAnchor: away(90 + rot),
            lines: [['O', A, 'orange'], ['O', B, 'orange'], [A, B], [C, A], [C, B]], angles: [['O', A, B, lab(b)], [A, C, B, '$x$', 'pink']]}),
          answer: {type: 'number', value: h, unit: '°'},
          hint: `Two sides of triangle $O${A}${B}$ are radii. Find angle $${A}O${B}$ first.`,
          solution: [`$O${A} = O${B}$ (radii), so triangle $O${A}${B}$ is isosceles and $\\angle O${B}${A} = ${b}^\\circ$.`,
            `$\\angle ${A}O${B} = 180^\\circ - 2 \\times ${b}^\\circ = ${180 - 2 * b}^\\circ$ (angles in a triangle)`,
            `$x = ${180 - 2 * b}^\\circ \\div 2 = ${h}^\\circ$ (angle at the centre is twice the angle at the circumference)`]
        };
      }
    },
    {
      // Two tangents from an outside point: the kite OATB and the isosceles triangle TAB
      id: 'g-tangents', level: 2,
      make(r) {
        let t = 2 * r.int(28, 55);
        if (t === 90) t = 80;                             // a 90° kite is a square: both angles 90°
        const half = t / 2;
        const E = r.pick(['T', 'P']), [A, B] = r.pick([['A', 'B'], ['M', 'N'], ['Q', 'R'], ['C', 'D']]);
        const {E: pE, a, b} = tangentPair(t, r.pick([0, 0, 180, 15, -15, 165]));
        const kind = r.pick(['AOB', 'OAB', 'fromAOB']);
        const pts = {[A]: a, [B]: b, [E]: pE};
        const tang = [[E, A, 'green'], [E, B, 'green']], radii = [['O', A, 'orange'], ['O', B, 'orange']];
        const rights = [['O', A, E], ['O', B, E]];
        const oA = away(((Math.atan2(pE[1], pE[0]) * 180) / Math.PI) + 180);
        if (kind === 'AOB' || kind === 'fromAOB') {
          const fwd = kind === 'AOB', [g, f, gv] = fwd ? [`${A}${E}${B}`, `${A}O${B}`, t] : [`${A}O${B}`, `${A}${E}${B}`, 180 - t];
          return {
            level: 2, calc: false,
            prompt: `$${E}${A}$ and $${E}${B}$ are tangents to the circle at $${A}$ and $${B}$, and $O$ is the centre. Angle $${g} = ${gv}^\\circ$. Find angle $${f}$, marked $x$.`,
            figure: circleFig({pts, oAnchor: oA, lines: [...tang, ...radii], right: rights,
              angles: [[A, E, B, fwd ? lab(t) : '$x$', fwd ? 'yellow' : 'pink'], [A, 'O', B, fwd ? '$x$' : lab(180 - t), fwd ? 'pink' : 'yellow']]}),
            answer: {type: 'number', value: 180 - gv, unit: '°'},
            hint: `Look at the quadrilateral $O${A}${E}${B}$. What angle does each tangent make with its radius?`,
            solution: [`Each tangent meets its radius at $90^\\circ$: $\\angle O${A}${E} = \\angle O${B}${E} = 90^\\circ$.`,
              `Angles in quadrilateral $O${A}${E}${B}$ add up to $360^\\circ$: $x = 360^\\circ - 90^\\circ - 90^\\circ - ${gv}^\\circ = ${180 - gv}^\\circ$.`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `$${E}${A}$ and $${E}${B}$ are tangents to the circle with centre $O$, touching it at $${A}$ and $${B}$. Angle $${A}${E}${B} = ${t}^\\circ$. Find angle $O${A}${B}$, marked $x$.`,
          figure: circleFig({pts, oAnchor: oA, lines: [...tang, ...radii, [A, B]], right: rights, angles: [[A, E, B, lab(t)], ['O', A, B, '$x$', 'pink']]}),
          answer: {type: 'number', value: half, unit: '°'},
          hint: `Find angle $${E}${A}${B}$ from the isosceles triangle $${E}${A}${B}$, then use the right angle between the tangent and the radius.`,
          solution: [`$${E}${A} = ${E}${B}$ (tangents from a point), so $\\angle ${E}${A}${B} = (180^\\circ - ${t}^\\circ) \\div 2 = ${90 - half}^\\circ$.`,
            `The tangent meets the radius at $90^\\circ$: $\\angle O${A}${E} = 90^\\circ$.`, `$x = 90^\\circ - ${90 - half}^\\circ = ${half}^\\circ$`]
        };
      }
    },
    {
      // Alternate segment theorem with the angles of the triangle
      id: 'g-alt-seg', level: 2,
      make(r) {
        const t = r.int(40, 80), s = r.int(30, Math.min(80, 150 - t)), m = 180 - t - s;   // t = TAB = ACB, s = ABC, m = BAC
        const [A, B, C] = r.pick(TRIO);
        const rot = r.pick([0, 0, 180, 25, -25]), dA = 270 + rot;
        const pts = {[A]: dA, [B]: dA + 2 * t, [C]: dA - 2 * s, S: tanEnd(dA, -4), T: tanEnd(dA, 4)};
        const lines = [['S', 'T', 'green'], [A, B], [B, C], [C, A]];
        const kind = r.pick(['ABC', 'BAC']);
        const tri = `${A}${B}${C}`, acb = `${A}${C}${B}`;
        const open = `$ST$ is a tangent to the circle at $${A}$, and $${B}$ and $${C}$ lie on the circle.`;
        if (kind === 'ABC') {
          return {
            level: 2, calc: false,
            prompt: `${open} Angle $T${A}${B} = ${t}^\\circ$ and angle $${B}${A}${C} = ${m}^\\circ$. Find angle $${A}${B}${C}$, marked $x$.`,
            figure: circleFig({pts, centre: false, lines, angles: [['T', A, B, lab(t)], [B, A, C, lab(m)], [A, B, C, '$x$', 'pink']]}),
            answer: {type: 'number', value: s, unit: '°'},
            hint: `Which angle of triangle $${tri}$ does the tangent–chord angle $T${A}${B}$ match?`,
            solution: [`Alternate segment theorem: $\\angle ${acb} = \\angle T${A}${B} = ${t}^\\circ$.`,
              `Angles in triangle $${tri}$ add up to $180^\\circ$: $x = 180^\\circ - ${t}^\\circ - ${m}^\\circ = ${s}^\\circ$.`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `${open} Angle $T${A}${B} = ${t}^\\circ$ and angle $${A}${B}${C} = ${s}^\\circ$. Find angle $${B}${A}${C}$, marked $x$.`,
          figure: circleFig({pts, centre: false, lines, angles: [['T', A, B, lab(t)], [A, B, C, lab(s)], [B, A, C, '$x$', 'pink']]}),
          answer: {type: 'number', value: m, unit: '°'},
          hint: `Use the alternate segment theorem to find a second angle of triangle $${tri}$.`,
          solution: [`Alternate segment theorem: $\\angle ${acb} = \\angle T${A}${B} = ${t}^\\circ$.`, `$x = 180^\\circ - ${t}^\\circ - ${s}^\\circ = ${m}^\\circ$ (angles in a triangle)`]
        };
      }
    },
    {
      // Chord, radius and distance from the centre (perpendicular bisector + Pythagoras), exact answers
      id: 'g-chord', level: 2,
      make(r) {
        const [p, q, rr] = r.pick([[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [20, 21, 29], [9, 40, 41], [15, 36, 39], [12, 35, 37], [16, 30, 34], [10, 24, 26]]);
        const [h, d] = r.shuffle([p, q]);                 // h = half the chord, d = distance from O
        const u = r.pick(['cm', 'cm', 'mm', 'm']), k = R / rr, up = r.chance(0.35) ? 1 : -1;
        const y = r3(up * d * k), hx = r3(h * k);
        const kind = r.pick(['chord', 'dist']);
        const extra = [{label: [r3(hx / 2), r3(y / 2)], text: `$${rr}$ ${u}`, anchor: up > 0 ? 'se' : 'ne'}];
        if (kind === 'chord') extra.push({label: [0, r3(y / 2)], text: `$${d}$ ${u}`, anchor: 'w'});
        else extra.push({label: [r3(-hx / 2), y], text: `$${2 * h}$ ${u}`, anchor: up > 0 ? 'n' : 's'});
        const fig = circleFig({pts: {A: [-hx, y], B: [hx, y], M: [0, y]}, oAnchor: up > 0 ? 's' : 'n', lines: [['A', 'B'], ['O', 'M', 'pink', true], ['O', 'B', 'orange']],
          right: [['O', 'M', 'B']], extra});
        if (kind === 'chord') {
          return {
            level: 2, calc: false,
            prompt: `A circle has centre $O$ and radius $${rr}$ ${u}. A chord $AB$ is $${d}$ ${u} from $O$. Find the length of $AB$.`,
            figure: fig,
            answer: {type: 'number', value: 2 * h, unit: u},
            hint: 'The perpendicular from the centre meets the chord at its midpoint $M$. Use Pythagoras in triangle $OMB$, then remember $MB$ is only half the chord.',
            solution: ['The perpendicular from $O$ meets the chord at its midpoint $M$, with $\\angle OMB = 90^\\circ$.',
              `$MB^2 = ${rr}^2 - ${d}^2 = ${rr * rr} - ${d * d} = ${h * h}$, so $MB = ${h}$ ${u}.`, `$AB = 2 \\times ${h} = ${2 * h}$ ${u}`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `A chord $AB$ of length $${2 * h}$ ${u} is drawn in a circle with centre $O$ and radius $${rr}$ ${u}. Find the distance from $O$ to the chord.`,
          figure: fig,
          answer: {type: 'number', value: d, unit: u},
          hint: 'The perpendicular from the centre cuts the chord in half. Which side of triangle $OMB$ is the radius?',
          solution: [`The perpendicular from $O$ bisects the chord at $M$, so $MB = ${h}$ ${u}.`, `$OM^2 = ${rr}^2 - ${h}^2 = ${rr * rr} - ${h * h} = ${d * d}$`, `$OM = ${d}$ ${u}`]
        };
      }
    },
    {
      // Exam-style chains of two or three theorems, each step with its reason
      id: 'g-exam', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const t = 2 * r.int(28, 55), half = t / 2, base = 90 - half;
          const [A, B, C, D] = r.pick(QUADS);
          const phi = r.pick([0, 0, 180, 15, -15]);
          const {E, a, b} = tangentPair(t, phi);
          return {
            level: 3, calc: false,
            prompt: `$T${A}$ and $T${B}$ are tangents to the circle at $${A}$ and $${B}$. $${C}$ and $${D}$ lie on the circle, with $${D}$ on the minor arc $${A}${B}$. Angle $${A}T${B} = ${t}^\\circ$. Find angle $${A}${D}${B}$.`,
            figure: circleFig({pts: {[A]: a, [B]: b, [C]: phi + 180 + r.int(-30, 30), [D]: phi + r.pick([-15, 0, 15]), T: E}, centre: false,
              lines: [['T', A, 'green'], ['T', B, 'green'], [A, B, 'muted'], [A, C], [C, B], [A, D], [D, B]],
              angles: [[A, 'T', B, lab(t)], [A, D, B, '$x$', 'pink']]}),
            answer: {type: 'number', value: 90 + half, unit: '°'},
            hint: `Start with triangle $T${A}${B}$: what do you know about $T${A}$ and $T${B}$? Then use the tangent–chord angle at $${A}$.`,
            solution: [`Tangents from $T$ are equal, so triangle $T${A}${B}$ is isosceles: $\\angle T${A}${B} = (180^\\circ - ${t}^\\circ) \\div 2 = ${base}^\\circ$.`,
              `Alternate segment theorem: $\\angle ${A}${C}${B} = \\angle T${A}${B} = ${base}^\\circ$.`,
              `$${A}${C}${B}${D}$ is a cyclic quadrilateral, so $\\angle ${A}${D}${B} = 180^\\circ - ${base}^\\circ = ${90 + half}^\\circ$ (opposite angles).`]
          };
        }
        const p = r.int(12, 75);
        const [A, B, C, D] = r.pick(QUADS);
        const rot = r.pick([0, 0, 180, 20, -20]);
        return {
          level: 3, calc: false,
          prompt: `$${A}$, $${B}$, $${C}$ and $${D}$ lie on a circle with centre $O$, and $${A}${C}$ is a diameter. Angle $${B}${A}${C} = ${p}^\\circ$. $${D}$ is on the same side of $${A}${B}$ as $${C}$. Find angle $${A}${D}${B}$.`,
          figure: circleFig({pts: {[A]: 180 + rot, [B]: 2 * p + rot, [C]: rot, [D]: rot - r.int(25, 155)}, oAnchor: away(90 + rot),
            lines: [[A, C], [A, B], [B, C], [D, A, 'green'], [D, B, 'green']], angles: [[B, A, C, lab(p)], [A, D, B, '$x$', 'pink']]}),
          answer: {type: 'number', value: 90 - p, unit: '°'},
          hint: `What is angle $${A}${B}${C}$, given that $${A}${C}$ is a diameter? Then look for another angle standing on chord $${A}${B}$.`,
          solution: [`$${A}${C}$ is a diameter, so $\\angle ${A}${B}${C} = 90^\\circ$ (angle in a semicircle).`,
            `$\\angle ${A}${C}${B} = 180^\\circ - 90^\\circ - ${p}^\\circ = ${90 - p}^\\circ$ (angles in a triangle)`,
            `$\\angle ${A}${D}${B} = \\angle ${A}${C}${B} = ${90 - p}^\\circ$ (angles in the same segment)`]
        };
      }
    },
    {
      // Cyclic quadrilateral with algebraic angles: form and solve an equation, then find an angle
      id: 'g-algebra', level: 3,
      make(r) {
        let x = 20, m1 = 2, m2 = 1, c1 = 10, c2 = 30, a = 50;
        for (let i = 0; i < 60; i++) {
          x = r.int(10, 35); m1 = r.int(1, 4); m2 = r.int(1, 4);
          a = r.int(55, 125);                              // angle DAB
          c1 = a - m1 * x; c2 = 180 - a - m2 * x;
          if (Math.abs(c1) <= 50 && Math.abs(c2) <= 50 && !(m1 === m2 && c1 === c2) && a !== 90) break;
        }
        if (!(Math.abs(c1) <= 50 && Math.abs(c2) <= 50) || a === 90) { x = 25; m1 = 3; m2 = 2; c1 = 5; c2 = 25; a = 80; }
        const [A, B, C, D] = r.pick(QUADS);
        const [dA, dB, dC, dD] = quadAt(a, r.int(0, 11) * 30);
        const e1 = lin(m1, c1), e2 = lin(m2, c2), cs = c1 + c2, ms = m1 + m2;
        const askC = r.chance(0.5), angA = `${D}${A}${B}`, angC = `${B}${C}${D}`;
        const lhs = `${ms}x${cs > 0 ? ` + ${cs}` : cs < 0 ? ` - ${-cs}` : ''}`;
        const sub = (m, c) => `${m === 1 ? '' : `${m} \\times `}${x}${c > 0 ? ` + ${c}` : c < 0 ? ` - ${-c}` : ''}`;
        return {
          level: 3, calc: false,
          prompt: `$${A}${B}${C}${D}$ is a cyclic quadrilateral. Angle $${angA} = ${e1}^\\circ$ and angle $${angC} = ${e2}^\\circ$. Find the size of angle $${askC ? angC : angA}$.`,
          figure: circleFig({pts: {[A]: dA, [B]: dB, [C]: dC, [D]: dD}, centre: false, lines: [[A, B], [B, C], [C, D], [D, A]],
            angles: [[D, A, B, `$${e1}^\\circ$`], [B, C, D, `$${e2}^\\circ$`]]}),
          answer: {type: 'number', value: askC ? 180 - a : a, unit: '°'},
          hint: `$${A}$ and $${C}$ are opposite corners. Write an equation for $x$, solve it, then substitute.`,
          solution: [`Opposite angles of a cyclic quadrilateral add up to $180^\\circ$: $${e1} + ${e2} = 180$`,
            cs === 0 ? `$${ms}x = 180$, so $x = ${x}$.` : `$${lhs} = 180$, so $${ms}x = ${180 - cs}$ and $x = ${x}$.`,
            askC ? `$\\angle ${angC} = ${sub(m2, c2)} = ${180 - a}^\\circ$` : `$\\angle ${angA} = ${sub(m1, c1)} = ${a}^\\circ$`,
            `Check: $${a}^\\circ + ${180 - a}^\\circ = 180^\\circ$.`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Same arc, same angle',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Here is a circle, and a chord joining two points on it, A and B.',
            do: [{title: 'Circle theorems'},
              {draw: [CIRC, {seg: [H.A, H.B], color: 'muted'}, pt('A', H.A, 'sw'), pt('B', H.B, 'se')]},
              {text: 'A **chord** $AB$ splits the circle into two arcs.'}]},
          {say: 'Pick a point C on the big arc and join it to A and B. The angle at C is fifty degrees.',
            do: [{draw: [{poly: [H.A, P(100), H.B], open: true, id: 'arms', color: 'blue'}, {point: P(100), id: 'C', label: '$C$', anchor: 'n', color: 'white'}]},
              {draw: {angle: [H.A, P(100), H.B], id: 'ang', label: '$50^\\circ$', color: 'yellow'}}, {math: '\\angle ACB = 50^\\circ', id: 'm1'}]},
          {say: 'Slide C along the arc. Still fifty degrees.',
            do: [{animate: {id: 'arms', to: {poly: [H.A, P(60), H.B]}, dur: 1.6}, at: 0}, {animate: {id: 'C', to: {point: P(60)}, dur: 1.6}, at: 0},
              {animate: {id: 'ang', to: {angle: [H.A, P(60), H.B]}, dur: 1.6}, at: 0}]},
          {say: 'Slide it again. Still fifty. Every point on this arc sees the chord at the same angle: a circle theorem.',
            do: [{animate: {id: 'arms', to: {poly: [H.A, P(25), H.B]}, dur: 1.6}, at: 0}, {animate: {id: 'C', to: {point: P(25)}, dur: 1.6}, at: 0},
              {animate: {id: 'ang', to: {angle: [H.A, P(25), H.B]}, dur: 1.6}, at: 0},
              {text: 'Every point on the arc sees $AB$ at the **same angle**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Angle at the centre',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Join A and B to the centre, O. Angle A O B stands on the same arc as angle A C B.',
            do: [{title: 'Angle at the centre'},
              {draw: [CIRC, {poly: [Z.A, Z.C, Z.B], open: true, color: 'blue'}, pt('A', Z.A, 'sw'), pt('B', Z.B, 'se'), pt('C', Z.C, 'n')]},
              {draw: [{seg: [O, Z.A], color: 'orange'}, {seg: [O, Z.B], color: 'orange'}, pt('O', O, 'e')]}]},
          {say: 'The angle at the centre is one hundred degrees: twice the fifty degrees at C.',
            do: [{draw: [{angle: [Z.A, O, Z.B], id: 'aO', label: '$100^\\circ$', color: 'pink'}, {angle: [Z.A, Z.C, Z.B], id: 'aC', label: '$50^\\circ$', color: 'yellow'}]},
              {math: '\\cpink{\\angle AOB} = 2 \\times \\cyellow{\\angle ACB}', id: 'thm'}, {box: 'thm'}]},
          {say: 'Why? Join C to O, and on to D. O A, O B and O C are radii, so they are equal.',
            do: [{fade: 'aO'}, {fade: 'aC'}, {draw: [{seg: [Z.C, Z.D], color: 'muted', dashed: true}, pt('D', Z.D, 's')]}, {text: '$OA = OB = OC$: they are all radii.'}]},
          {say: 'So triangles A O C and B O C are isosceles, with base angles a and a, then b and b.',
            do: [{draw: [{angle: [O, Z.C, Z.A], label: '$a$', color: 'green', anchor: 'w'}, {angle: [O, Z.A, Z.C], label: '$a$', color: 'green'},
              {angle: [O, Z.C, Z.B], label: '$b$', color: 'yellow', anchor: 'e'}, {angle: [O, Z.B, Z.C], label: '$b$', color: 'yellow'}]}]},
          {say: 'An outside angle of a triangle equals the two inside angles opposite it. So at the centre we get two a and two b.',
            do: [{draw: [{angle: [Z.A, O, Z.D], label: '$2a$', color: 'green'}, {angle: [Z.D, O, Z.B], label: '$2b$', color: 'yellow'}]},
              {math: '\\angle AOD = \\cgreen{2a}, \\quad \\angle DOB = \\cyellow{2b}', id: 'ext'}]},
          {say: 'Add them: two a plus two b is twice a plus b. That is twice angle A C B.',
            do: [{math: '\\angle AOB = 2a + 2b = 2(a + b)', id: 'p1'}, {math: '= 2 \\times \\angle ACB', id: 'p2'}, {box: 'p2'}]}
        ]
      },
      {
        chapter: 'Semicircle and same segment',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Two facts follow. If A B is a diameter, the angle at the centre is a straight line: one hundred and eighty degrees.',
            do: [{title: 'Two quick consequences'},
              {draw: [CIRC, {seg: [P(180), P(0)], color: 'orange'}, pt('A', P(180), 'w'), pt('B', P(0), 'e'), pt('O', O, 's')]},
              {draw: {arc: [O, 0.45, 0, 180], id: 'a180', color: 'pink', label: '$180^\\circ$', anchor: 'n'}}]},
          {say: 'Half of that is ninety. So the angle in a semicircle is always a right angle.',
            do: [{fade: 'a180'}, {draw: [{poly: [P(180), P(125), P(0)], open: true, color: 'blue'}, pt('C', P(125), 'nw'), {angle: [P(180), P(125), P(0)], right: true, color: 'yellow'}]},
              {math: '\\angle ACB = 90^\\circ', id: 's1', note: 'angle in a semicircle'}, {box: 's1'}]},
          {say: 'Second: angles on the same arc are each half the same centre angle, so they are equal.',
            do: [{clear: 'figure'},
              {draw: [CIRC, {seg: [P(215), P(325)], color: 'muted'}, {poly: [P(215), P(60), P(325)], open: true, color: 'blue'},
                {poly: [P(215), P(145), P(325)], open: true, color: 'green'}, pt('A', P(215), 'sw'), pt('B', P(325), 'se'), pt('C', P(60), 'ne'), pt('D', P(145), 'nw')]},
              {draw: [{angle: [P(215), P(60), P(325)], label: '$55^\\circ$', color: 'yellow'}, {angle: [P(215), P(145), P(325)], label: '$55^\\circ$', color: 'yellow'}]},
              {math: '\\angle ACB = \\angle ADB', id: 's2', note: 'angles in the same segment'}]},
          {say: 'But the points must be on the same side of the chord. From the other side, the angle is different.',
            do: [{draw: [{poly: [P(215), P(270), P(325)], open: true, color: 'muted', dashed: true}, pt('E', P(270), 's', 'muted'),
              {angle: [P(215), P(270), P(325)], label: '$125^\\circ$', color: 'muted'}]},
              {text: 'Other side of the chord: $125^\\circ$, not $55^\\circ$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Cyclic quadrilaterals',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Four points on a circle, joined in order, make a cyclic quadrilateral.',
            do: [{title: 'Cyclic quadrilaterals'},
              {draw: [CIRC, {poly: [CQ.A, CQ.B, CQ.C, CQ.D], color: 'blue', fill: true},
                pt('A', CQ.A, 'w'), pt('B', CQ.B, 'n'), pt('C', CQ.C, 'ne'), pt('D', CQ.D, 's')]}]},
          {say: 'Opposite angles add up to one hundred and eighty degrees. Here, one hundred and five plus seventy five.',
            do: [{draw: [{angle: [CQ.D, CQ.A, CQ.B], label: '$105^\\circ$', color: 'yellow'}, {angle: [CQ.B, CQ.C, CQ.D], label: '$75^\\circ$', color: 'pink'}]},
              {math: '\\cyellow{105^\\circ} + \\cpink{75^\\circ} = 180^\\circ', id: 'c1'}]},
          {say: 'Why? Join B and D to the centre. The two angles there make a full turn, three hundred and sixty.',
            do: [{draw: [{seg: [O, CQ.B], color: 'muted', dashed: true}, {seg: [O, CQ.D], color: 'muted', dashed: true}, {point: O, color: 'white'}]},
              {draw: [{arc: [O, 0.5, 110, 260], color: 'pink', label: '$150^\\circ$', anchor: 'w'}, {arc: [O, 0.7, 260, 470], color: 'yellow', label: '$210^\\circ$', anchor: 'e'}]},
              {math: '\\cpink{150^\\circ} + \\cyellow{210^\\circ} = 360^\\circ', id: 'c2'}]},
          {say: 'Each angle of the quadrilateral is half of one of these, so together they make one hundred and eighty.',
            do: [{math: '\\angle A + \\angle C = \\tfrac{1}{2} \\times 360^\\circ = 180^\\circ', id: 'c3'}, {box: 'c3'}]},
          {say: 'Watch out: O B A D has a corner at the centre, so it is not cyclic. Its opposite angles make two hundred and fifty five.',
            do: [{draw: {poly: [O, CQ.B, CQ.A, CQ.D], color: 'pink', fill: true}},
              {math: '150^\\circ + 105^\\circ = 255^\\circ', id: 'w', note: '$OBAD$ is not cyclic'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Your turn. O is the centre, and angle O A B is twenty degrees. Find angle A C B.',
            do: [{title: 'Your turn'},
              {draw: [CIRC, {seg: [O, YT.A], color: 'orange'}, {seg: [O, YT.B], color: 'orange'}, {seg: [YT.A, YT.B], color: 'blue'},
                {poly: [YT.A, YT.C, YT.B], open: true, color: 'blue'}, pt('A', YT.A, 'w'), pt('B', YT.B, 'e'), pt('C', YT.C, 'n'), pt('O', O, 'n')]},
              {draw: [{angle: [O, YT.A, YT.B], label: '$20^\\circ$', color: 'yellow'}, {angle: [YT.A, YT.C, YT.B], label: '$?$', color: 'pink'}]},
              {text: 'Angle $OAB = 20^\\circ$. Find angle $ACB$.'}]},
          {say: 'Pause and try it. Look for two radii first.',
            do: [{try: 'Find angle $ACB$.', seconds: 8}]},
          {say: 'O A and O B are radii, so angle O B A is twenty too. That leaves one hundred and forty at the centre, so angle A C B is seventy.',
            do: [{answer: '$\\angle AOB = 180^\\circ - 2 \\times 20^\\circ = 140^\\circ$, so $\\angle ACB = 70^\\circ$'}]}
        ]
      },
      {
        chapter: 'Tangents and chords',
        layout: 'split',
        figure: {view: [-3.6, 6.8, -3.9, 3.9], equal: true},
        beats: [
          {say: 'A tangent touches the circle at one point, and there it meets the radius at ninety degrees.',
            do: [{title: 'Tangents and chords'},
              {draw: [CIRC, {seg: [O, TG.A], color: 'orange'}, pt('O', O, 'w'), pt('A', TG.A, 'ne')]},
              {draw: [{seg: [[-0.075, 3.507], TG.T], color: 'green'}, {angle: [O, TG.A, TG.T], right: true, color: 'yellow'}]},
              {math: 'OA \\perp TA', id: 't1', note: 'tangent meets radius at $90^\\circ$'}]},
          {say: 'From a point T outside, there are two tangents, and they are equal: T A equals T B.',
            do: [{draw: [{seg: [[-0.075, -3.507], TG.T], color: 'green'}, {seg: [O, TG.B], color: 'orange'}, {angle: [O, TG.B, TG.T], right: true, color: 'yellow'},
              pt('B', TG.B, 'se'), pt('T', TG.T, 'e')]},
              {math: 'TA = TB', id: 't2', note: 'tangents from one point'}]},
          {say: 'O A T B is a kite with two right angles. So angle T and angle O add to one hundred and eighty.',
            do: [{draw: [{angle: [TG.A, TG.T, TG.B], label: '$60^\\circ$', color: 'pink'}, {angle: [TG.A, O, TG.B], label: '$120^\\circ$', color: 'pink'}]},
              {math: '\\angle ATB + \\angle AOB = 180^\\circ', id: 't3'}]},
          {say: 'Now chords. The perpendicular from the centre to a chord cuts it exactly in half.',
            do: [{clear: 'all'}, {title: 'Symmetry of chords'},
              {draw: [{circle: [CH.O, R], color: 'white'}, {seg: [CH.A, CH.B], color: 'blue'}, {seg: [CH.O, CH.M], color: 'pink', dashed: true},
                {angle: [CH.O, CH.M, CH.B], right: true, color: 'yellow'}, pt('O', CH.O, 'n'), pt('A', CH.A, 'sw'), pt('B', CH.B, 'se'), pt('M', CH.M, 's')]},
              {math: 'AM = MB', id: 't4', note: 'perpendicular from $O$ bisects the chord'}]},
          {say: 'So the perpendicular bisector of a chord passes through the centre. And equal chords are equally far from it.',
            do: [{draw: [{seg: [CH2[0], CH2[1]], color: 'blue'}, {seg: [CH.O, CH2[2]], color: 'pink', dashed: true}, {angle: [CH.O, CH2[2], CH2[0]], right: true, color: 'yellow'}]},
              {text: 'Equal chords are the same distance from $O$.'}]},
          {say: 'With a radius of ten and a chord of sixteen, half the chord is eight, so O M is six, by Pythagoras.',
            do: [{draw: [{seg: [CH.O, CH.B], color: 'orange'}, {label: [2.8, -0.9], text: '$10$', anchor: 'n'}, {label: [2.8, -1.8], text: '$8$', anchor: 's'}]},
              {math: 'OM = \\sqrt{10^2 - 8^2} = 6', id: 't6'}, {box: 't6'}]}
        ]
      },
      {
        chapter: 'Alternate segment',
        layout: 'split',
        figure: {view: [-4.6, 4.6, -4, 4], equal: true},
        beats: [
          {say: 'Now the alternate segment theorem. Here is a tangent at A, and a chord A B.',
            do: [{title: 'Alternate segment theorem'},
              {draw: [CIRC, {seg: [AS.S, AS.T], color: 'green'}, {seg: [AS.A, AS.B], color: 'blue'},
                pt('A', AS.A, 's'), pt('B', AS.B, 'ne'), pt('S', AS.S, 'n'), pt('T', AS.T, 'n')]}]},
          {say: 'The angle between the tangent and the chord is sixty five degrees.',
            do: [{draw: {angle: [AS.T, AS.A, AS.B], label: '$65^\\circ$', color: 'yellow'}}, {math: '\\angle TAB = 65^\\circ', id: 'a1'}]},
          {say: 'Look across the chord, into the other segment. The angle at C is also sixty five degrees.',
            do: [{draw: [{poly: [AS.A, AS.C, AS.B], open: true, color: 'blue'}, pt('C', AS.C, 'nw')]},
              {draw: {angle: [AS.A, AS.C, AS.B], label: '$65^\\circ$', color: 'yellow'}},
              {math: '\\angle ACB = \\angle TAB', id: 'a2', note: 'alternate segment'}, {box: 'a2'}]},
          {say: 'Careful: it matches the angle at C, across the chord, not angle A B C.',
            do: [{draw: {angle: [AS.A, AS.B, AS.C], label: '$60^\\circ$', color: 'muted'}},
              {text: 'Not angle $ABC$: that one stands on chord $AC$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-3.4, 5.9, -3.45, 3.45], equal: true},
        beats: [
          {say: 'Exam style. T A and T B are tangents, and angle A T B is seventy degrees. Find angle A D B.',
            do: [{title: 'Exam-style'},
              {draw: [CIRC, {seg: [EX.T, EX.A], color: 'green'}, {seg: [EX.T, EX.B], color: 'green'}, {seg: [EX.A, EX.B], color: 'muted'},
                {poly: [EX.A, EX.C, EX.B], open: true, color: 'blue'}, {poly: [EX.A, EX.D, EX.B], open: true, color: 'blue'},
                pt('A', EX.A, 'ne'), pt('B', EX.B, 'se'), pt('C', EX.C, 'w'), pt('D', EX.D, 'w'), pt('T', EX.T, 'e')]},
              {draw: [{angle: [EX.A, EX.T, EX.B], label: '$70^\\circ$', color: 'yellow'}, {angle: [EX.A, EX.D, EX.B], id: 'qD', label: '$?$', color: 'pink'}]},
              {text: 'Find angle $ADB$. Give a reason for each step.'}]},
          {say: 'Tangents from T are equal, so triangle T A B is isosceles, with base angles of fifty five degrees.',
            do: [{draw: {angle: [EX.T, EX.A, EX.B], label: '$55^\\circ$', color: 'green'}},
              {math: '\\angle TAB = \\tfrac{1}{2}(180^\\circ - 70^\\circ) = 55^\\circ', id: 'e1', note: 'tangents equal'}]},
          {say: 'By the alternate segment theorem, angle A C B is also fifty five.',
            do: [{draw: {angle: [EX.A, EX.C, EX.B], label: '$55^\\circ$', color: 'green'}}, {math: '\\angle ACB = 55^\\circ', id: 'e2', note: 'alternate segment'}]},
          {say: 'A C B D is a cyclic quadrilateral, so angle A D B is one hundred and eighty minus fifty five: one hundred and twenty five.',
            do: [{fade: 'qD'}, {draw: {angle: [EX.A, EX.D, EX.B], label: '$125^\\circ$', color: 'pink'}},
              {math: '\\angle ADB = 180^\\circ - 55^\\circ = 125^\\circ', id: 'e3', note: 'cyclic quadrilateral'}, {box: 'e3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'To recap. The angle at the centre is twice the angle at the circumference, which gives the semicircle and same segment facts.',
            do: [{title: 'Recap'},
              {draw: [CIRC, {poly: [H.A, P(100), H.B], open: true, color: 'blue'}, {seg: [O, H.A], color: 'orange'}, {seg: [O, H.B], color: 'orange'},
                {angle: [H.A, O, H.B], label: '$2x$', color: 'pink'}, {angle: [H.A, P(100), H.B], label: '$x$', color: 'yellow'}, pt('O', O, 'n')]},
              {list: ['Angle at centre $=$ twice angle at circumference', 'Semicircle: $90^\\circ$. Same segment: equal']}]},
          {say: 'Opposite angles of a cyclic quadrilateral add to one hundred and eighty. A tangent is perpendicular to the radius, and tangents from a point are equal.',
            do: [{list: ['Cyclic quadrilateral: opposite angles add to $180^\\circ$', 'Tangent $\\perp$ radius; equal tangents from a point']}]},
          {say: 'Then the alternate segment theorem, and the perpendicular from the centre bisecting a chord. Now try the practice questions.',
            do: [{list: ['Alternate segment theorem', 'Perpendicular from $O$ bisects a chord']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
