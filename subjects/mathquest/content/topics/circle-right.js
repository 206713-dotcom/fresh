// Right angles in circles (0580 C4.7, 0607 C5.6): the two Core circle facts (angle in a semicircle = 90°, tangent
// meets radius at 90°), used with angle sums, isosceles triangles made by two radii, and Pythagoras for lengths.
// The other circle theorems and "tangents from a point are equal" are Extended (0580 E4.7/E4.8): see circle-angles.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers (pure). Every circle has radius R = 3 and centre O = (0, 0).
// ---------------------------------------------------------------------------------------------------
const R = 3, O = [0, 0];
const rad = d => d * Math.PI / 180;
const r3 = x => Math.round(x * 1000) / 1000 + 0;                 // + 0 turns -0 into 0
const at = (d, r = R) => [r3(r * Math.cos(rad(d))), r3(r * Math.sin(rad(d)))];
const add = (p, v, k = 1) => [r3(p[0] + k * v[0]), r3(p[1] + k * v[1])];
const mid = (p, q) => [r3((p[0] + q[0]) / 2), r3((p[1] + q[1]) / 2)];
const unit = (p, q) => { const dx = q[0] - p[0], dy = q[1] - p[1], L = Math.hypot(dx, dy) || 1; return [dx / L, dy / L]; };
const COMPASS = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
const compass = v => COMPASS[((Math.round(Math.atan2(v[1], v[0]) * 4 / Math.PI) % 8) + 8) % 8];   // anchor along v
const inward = p => compass([-p[0], -p[1]]);                                                        // anchor towards O
/** Anchor perpendicular to segment pq, on the side away from the point `from`. */
const sideAway = (p, q, from) => {
  const m = mid(p, q);
  let n = [-(q[1] - p[1]), q[0] - p[0]];
  if (n[0] * (from[0] - m[0]) + n[1] * (from[1] - m[1]) > 0) n = [-n[0], -n[1]];
  return compass(n);
};
/** Rotate about O by `rot` degrees, after mirroring in the y-axis when `flip`. */
const turn = (p, rot = 0, flip = false) => {
  const x = flip ? -p[0] : p[0], c = Math.cos(rad(rot)), s = Math.sin(rad(rot));
  return [r3(x * c - p[1] * s), r3(x * s + p[1] * c)];
};
const deg = n => `${n}^\\circ`;
const dg = n => `$${n}^\\circ$`;
const sq = n => tex.num(roundTo(n * n, 6));
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;   // calculator display, truncated
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp).toFixed(spec.dp));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal place`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
const isSquare = n => Number.isInteger(Math.sqrt(n));
const SEMI = '(angle in a semicircle)', TAN = '(tangent $\\perp$ radius)';

/** Angle mark at V between the rays to P1 and P2; the label sits on the bisector, further out for narrow angles. */
function mark(P1, V, P2, text, color = 'yellow') {
  const u = unit(V, P1), v = unit(V, P2), b = [u[0] + v[0], u[1] + v[1]], L = Math.hypot(...b) || 1;
  const half = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))) / 2;
  const d = Math.min(1.9, Math.max(1, 0.5 / Math.sin(half)));
  return [{angle: [P1, V, P2], color}, {label: add(V, [b[0] / L, b[1] / L], d), text, color, anchor: 'c'}];
}
const right = (P1, V, P2, color = 'muted', id) => ({angle: [P1, V, P2], right: true, color, ...(id ? {id} : {})});
const pl = (p, n, anchor) => ({point: p, label: `$${n}$`, anchor, color: 'white'});
const circ = () => ({circle: [O, R], color: 'white'});

/**
 * Practice-card circle figure. `P` maps names to points: 'O' is the centre, names starting with '_' are unlabelled
 * helpers. `segs` = [[name, name]]; `extra` = marks and labels; `o` = anchor of the O label (none: O unlabelled).
 * Vertex labels point away from the centre unless `anchors` says otherwise.
 */
function circleFig(P, {segs = [], extra = [], o, anchors = {}}) {
  const items = [circ(), ...segs.map(([p, q]) => ({seg: [P[p], P[q]], color: 'white'})), ...extra];
  if (o) items.push(pl(O, 'O', o));
  for (const [n, p] of Object.entries(P)) if (n !== 'O' && n[0] !== '_') items.push(pl(p, n, anchors[n] || compass(p)));
  const pts = [[-R, -R], [R, R], ...Object.values(P)], xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {view: [r3(Math.min(...xs) - 1.15), r3(Math.max(...xs) + 1.15), r3(Math.min(...ys) - 1.15), r3(Math.max(...ys) + 1.15)], equal: true, items};
}

/** Diameter AB and C on the circle with angle CAB = alpha (C sits at 2·alpha from OB), turned and mirrored. */
const semiPts = (alpha, rot = 0, flip = false) => ({A: turn(at(180), rot, flip), B: turn(at(0), rot, flip), C: turn(at(2 * alpha), rot, flip)});
/** Tangent at T (at angle tau); P on it with angle TOP = beta; E on the tangent on the other side of T. */
const tanPts = (tau, side, beta) => {
  const T = at(tau), u = [-Math.sin(rad(tau)) * side, Math.cos(rad(tau)) * side];
  return {T, P: add(T, u, R * Math.tan(rad(beta))), E: add(T, u, -1.4)};
};
const tanO = s => compass([-(s.T[0] + s.P[0]), -(s.T[1] + s.P[1])]);                                 // O label clear of OTP
/** Tangents from P touch at A and B, with angle APB = p; `rot` turns the kite about O. */
const kitePts = (p, rot = 0) => ({A: at(rot + 90 - p / 2), B: at(rot - 90 + p / 2), P: at(rot, R / Math.sin(rad(p / 2)))});
/** Diameter AB, C with angle CAB = alpha, the tangent at C meeting AB extended at T; E continues it past C. */
const examPts = (alpha, flip = false) => {
  const C = at(2 * alpha), T = [r3(R / Math.cos(rad(2 * alpha))), 0], f = p => turn(p, 0, flip);
  return {A: f([-R, 0]), B: f([R, 0]), C: f(C), T: f(T), E: f(add(C, unit(T, C), 1.3))};
};
/** Diameter AB with A at the bottom, tangent ST at A, C with angle CAB = alpha on T's side. */
const chordPts = (alpha, rot = 0, flip = false) => {
  const f = p => turn(p, rot, flip);
  return {A: f([0, -R]), B: f([0, R]), C: f(at(90 - 2 * alpha)), S: f([-3.4, -R]), T: f([3.4, -R])};
};
const TRI = [['A', 'B'], ['A', 'C'], ['B', 'C']];
/** Question figure: diameter AB, C on the circle, O labelled below. */
const semiFig = (s, extra = [], more = []) => circleFig({O, A: s.A, B: s.B, C: s.C}, {segs: [...TRI, ...more], o: 's', extra});
/** Question figure: centre O, tangent at T through P. */
const tanFig = (s, extra = [], segs = [['O', 'T'], ['_e', 'P'], ['O', 'P']]) => circleFig({O, T: s.T, P: s.P, _e: s.E}, {segs, o: tanO(s), extra});

const NAMES = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['X', 'Y', 'Z'], ['L', 'M', 'N']];
const UNITS = ['cm', 'cm', 'm', 'mm'];
const TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [12, 16, 20], [20, 21, 29]];

// Static question figures
const S32 = semiPts(32), Q3 = tanPts(150, 1, 37), Q6 = semiPts(34), Q7 = chordPts(28), Q8 = semiPts(36, 0, true);
const Q9 = semiPts(Math.acos(5 / 13) * 180 / Math.PI), Q12 = kitePts(46), Q13 = examPts(26, true);
const Q14 = {T: at(236), P: [-5.365, 0], Q: [-3, 0]}, Q15 = tanPts(90, -1, Math.acos(6 / 15) * 180 / Math.PI);
const Q16 = semiPts(Math.atan(8 / 6) * 180 / Math.PI, 0, true), M8 = {A: at(210), B: at(330), C: at(100)};

// Video figures
const C1 = at(235), A1 = at(150), B1 = at(-30), C2 = at(-10), A2 = at(65), B2 = at(245);
const PAPER = (() => {
  const u = unit(C1, A1), v = unit(C1, B1), L1 = Math.hypot(A1[0] - C1[0], A1[1] - C1[1]) + 0.7, L2 = Math.hypot(B1[0] - C1[0], B1[1] - C1[1]) + 0.7;
  const P2 = add(C1, u, L1);
  return [C1, P2, add(P2, v, L2), add(C1, v, L2)];
})();
const S4 = semiPts(55), C4b = at(35);       // angle CAB = 55°, angle CBA = 35°
const S5 = semiPts(65);                     // angle OCB = 25°, angle CAB = 65°
const K6 = kitePts(58);                     // angle APB = 58°, angle AOB = 122°
const E7 = examPts(28);                     // angle CAB = 28°, angle ATC = 34°
const R9 = semiPts(57.5);                   // recap: C at 115°
const P3 = [4.448, -R];                     // angle OPT = 34° with T = (0, −3)

export default {
  id: 'circle-right',
  title: 'Right angles in circles',
  unit: 'geometry',
  tier: 'core',
  requires: ['angles'],
  syllabus: {'0580': ['C4.7'], '0607': ['C5.6']},
  summary: 'Spot the right angle where a tangent meets a radius and in a semicircle, then use it to find angles and lengths.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Circles hide right angles. A wheel touching the road, a belt leaving a pulley, a carpenter finding the centre of a round table with the corner of a sheet of paper: each one uses a right angle that a circle makes for free. Once you can spot these right angles, the angle facts you already know do the rest.',
    sections: [
      {
        title: 'Circle words',
        body: [
          'A **radius** joins the centre $O$ to the circle, and every radius of a circle has the same length. A **chord** joins two points on the circle. A chord through the centre is a **diameter**, and it cuts the circle into two **semicircles**.',
          'A **tangent** is a straight line that touches the circle at exactly one point, the point of contact, without cutting through it.',
          'Because all radii are equal, a triangle with two radii as sides is **isosceles**. Its two equal angles are at the ends of the radii on the circle, not at the centre. This turns up in almost every circle question.'
        ],
        tip: 'In a diagram, $O$ almost always marks the centre. Any line from $O$ to the circle is a radius, even if nobody says so.'
      },
      {
        title: 'A tangent meets the radius at 90°',
        body: [
          'Draw the radius $OT$ to the point $T$ where a tangent touches. The radius and the tangent are **perpendicular**: they meet at $90^\\circ$.',
          'Why: every other point of the tangent lies outside the circle, so it is further from $O$ than $T$ is. $T$ is the closest point of the line to $O$, and the shortest path from a point to a line always meets the line at a right angle.',
          'So a tangent and a radius always make a right-angled triangle. If angle $TOP = 37^\\circ$, then angle $OPT = 180^\\circ - 90^\\circ - 37^\\circ = 53^\\circ$.'
        ],
        formula: '\\angle OTP = 90^\\circ',
        tip: 'Give the reason in words: "the angle between a tangent and a radius is $90^\\circ$".'
      },
      {
        title: 'The angle in a semicircle is 90°',
        body: [
          'If $AB$ is a diameter and $C$ is any other point on the circle, then angle $ACB = 90^\\circ$. It does not matter where $C$ is: the angle at $C$ is always a right angle.',
          'Why: join $C$ to the centre $O$. Now $OA$, $OB$ and $OC$ are all radii, so triangles $AOC$ and $BOC$ are both isosceles. Call their base angles $a$ and $b$. The angles of triangle $ABC$ are $a$, $b$ and $a + b$, so $2a + 2b = 180^\\circ$, and the angle at $C$ is $a + b = 90^\\circ$.',
          'The diameter is the hypotenuse of this right-angled triangle, so Pythagoras’ theorem works on its sides too.'
        ],
        formula: '\\angle ACB = 90^\\circ',
        tip: 'The right angle is at the point on the circle, **opposite** the diameter. It is never at $A$ or $B$, and the chord must pass through the centre.'
      },
      {
        title: 'Solving problems',
        body: [
          'Mark every right angle you can find first: a tangent with a radius, and a triangle standing on a diameter.',
          'Then use the angle facts you already know: angles in a triangle add up to $180^\\circ$, in a quadrilateral to $360^\\circ$, on a straight line to $180^\\circ$, and the base angles of an isosceles triangle are equal.',
          'Give a reason for every step, in words: "angle in a semicircle", "tangent perpendicular to radius", "$OA = OC$ (radii)".'
        ],
        tip: 'Two tangents from a point $P$, touching at $A$ and $B$, make a quadrilateral $OAPB$ with two right angles. So angle $AOB$ + angle $APB = 180^\\circ$.'
      }
    ],
    keyFacts: [
      {label: 'Tangent and radius (tangent at $T$, centre $O$)', tex: '\\angle OTP = 90^\\circ'},
      {label: 'Angle in a semicircle ($AB$ a diameter, $C$ on the circle)', tex: '\\angle ACB = 90^\\circ'},
      {label: 'Two radii make an isosceles triangle', tex: 'OA = OC \\Rightarrow \\angle OAC = \\angle OCA'},
      {label: 'Two tangents from $P$, touching at $A$ and $B$', tex: '\\angle AOB + \\angle APB = 180^\\circ'},
      {label: 'Length of a tangent from $P$ (radius $r$)', tex: 'PT^2 = OP^2 - r^2'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The angle in a semicircle',
      level: 1,
      question: '$AB$ is a diameter of a circle and $C$ is a point on the circle. Angle $ABC = 63^\\circ$. Find angle $CAB$.',
      steps: [
        {text: '$AB$ is a diameter and $C$ is on the circle, so the angle at $C$ is the angle in a semicircle. Mark it first.', tex: '\\angle ACB = 90^\\circ'},
        {text: 'The three angles of triangle $ABC$ add up to $180^\\circ$, so subtract the two we know.', tex: '\\angle CAB = 180^\\circ - 90^\\circ - 63^\\circ'},
        {text: 'Work it out.', tex: '\\angle CAB = 27^\\circ'},
        {text: 'Check: the two acute angles of a right-angled triangle add up to $90^\\circ$, and $63 + 27 = 90$.'}
      ],
      answer: '$27^\\circ$'
    },
    {
      title: 'Radii make isosceles triangles',
      level: 2,
      question: 'Points $A$, $B$ and $C$ lie on a circle, centre $O$, and $AB$ is a diameter. Angle $OCB = 25^\\circ$. Find angle $CAB$, giving reasons.',
      steps: [
        {text: '$OC$ and $OB$ are both radii, so triangle $OBC$ is isosceles. Its equal angles are at $B$ and $C$, the ends of the radii on the circle.', tex: '\\angle OBC = \\angle OCB = 25^\\circ'},
        {text: '$AB$ is a diameter and $C$ is on the circle, so we have the angle in a semicircle.', tex: '\\angle ACB = 90^\\circ'},
        {text: 'Now use triangle $ABC$. Its angle at $B$ is the same angle as $OBC$, because $O$ lies on $AB$.', tex: '\\angle CAB = 180^\\circ - 90^\\circ - 25^\\circ = 65^\\circ'},
        {text: 'Reasons used: isosceles triangle ($OB = OC$, radii), angle in a semicircle, angles in a triangle.'}
      ],
      answer: '$65^\\circ$'
    },
    {
      title: 'Exam-style: tangent meets a diameter',
      level: 3,
      question: '$A$, $B$ and $C$ lie on a circle, centre $O$, and $AB$ is a diameter. The tangent at $C$ meets $AB$ extended at $T$. Angle $CAB = 28^\\circ$. Find (a) angle $OCA$ (b) angle $ACT$ (c) angle $ATC$. Give a reason for each answer.',
      steps: [
        {text: '(a) $OA$ and $OC$ are radii, so triangle $AOC$ is isosceles and its base angles are equal.', tex: '\\angle OCA = \\angle OAC = 28^\\circ'},
        {text: '(b) $OC$ is a radius and $CT$ is the tangent at $C$, so they meet at a right angle. Angle $ACT$ is made of angle $ACO$ and angle $OCT$.', tex: '\\angle ACT = 28^\\circ + 90^\\circ = 118^\\circ'},
        {text: '(c) The angles of triangle $ACT$ add up to $180^\\circ$.', tex: '\\angle ATC = 180^\\circ - 28^\\circ - 118^\\circ = 34^\\circ'},
        {text: 'Check with triangle $OCT$: angle $COT = 180^\\circ - 90^\\circ - 34^\\circ = 56^\\circ$, which is $28^\\circ + 28^\\circ$, the outside angle of triangle $AOC$. It fits.'}
      ],
      answer: '(a) $28^\\circ$ (b) $118^\\circ$ (c) $34^\\circ$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Putting the right angle at the end of the diameter: "$AB$ is a diameter, so angle $CAB = 90^\\circ$."',
      right: 'The right angle is at $C$, the point on the circle: angle $ACB = 90^\\circ$.',
      why: 'The diameter is the hypotenuse of triangle $ABC$, so the right angle is **opposite** it, at the third corner. The angles at $A$ and $B$ are the two acute angles, and they add up to $90^\\circ$.'
    },
    {
      wrong: 'Using the semicircle fact for any chord: "$AB$ is a chord and $C$ is on the circle, so angle $ACB = 90^\\circ$."',
      right: 'Check that $AB$ passes through the centre first. Only a diameter gives a right angle at the circle.',
      why: 'A chord that misses the centre cuts the circle into a big part and a small part, not two semicircles. Seen from the big part the angle is acute; from the small part it is obtuse.'
    },
    {
      wrong: 'In triangle $OAC$ with $OA = OC$ (radii), taking angle $AOC$ = angle $OAC$.',
      right: 'The equal angles are opposite the equal sides: angle $OAC$ = angle $OCA$.',
      why: 'The two radii meet at $O$, so the angle at the centre is the odd one out. The equal base angles are at the other ends of the radii, on the circle.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$AB$ is a diameter of the circle, centre $O$, and $C$ is a point on the circle. Which angle is $90^\\circ$?',
      figure: semiFig(semiPts(35)),
      answer: {type: 'mcq', choices: ['Angle $ACB$', 'Angle $CAB$', 'Angle $AOC$', 'Angle $ABC$'], correct: 0,
        why: {1: 'The right angle is not at an end of the diameter. It is at $C$, the point on the circle, facing the diameter.',
          2: 'Angle $AOC$ is at the centre, and it is $90^\\circ$ only if $C$ happens to be exactly halfway round. The fact is about the angle at $C$, on the circle.',
          3: 'The right angle is not at an end of the diameter. It is at $C$, the point on the circle, facing the diameter.'}},
      hint: 'The diameter is the longest side of triangle $ABC$. Which angle is opposite it?',
      solution: ['$AB$ is a diameter and $C$ is on the circle, so the angle at $C$ is the angle in a semicircle.', 'Angle $ACB = 90^\\circ$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: '$AB$ is a diameter of the circle and $C$ is a point on the circle. Angle $CAB = 32^\\circ$. Find angle $ABC$, marked $x$.',
      figure: semiFig(S32, [...mark(S32.C, S32.A, S32.B, dg(32)), ...mark(S32.A, S32.B, S32.C, '$x$', 'pink')]),
      answer: {type: 'number', value: 58, unit: '°'},
      hint: 'One angle of triangle $ABC$ is a right angle because $AB$ is a diameter. Which one?',
      solution: ['Angle $ACB = 90^\\circ$ (angle in a semicircle).', '$x = 180^\\circ - 90^\\circ - 32^\\circ = 58^\\circ$ (angles in a triangle).']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: '$PT$ is a tangent to the circle, centre $O$, at $T$. Angle $TOP = 37^\\circ$. Find angle $OPT$, marked $x$.',
      figure: tanFig(Q3, [...mark(Q3.T, O, Q3.P, dg(37)), ...mark(O, Q3.P, Q3.T, '$x$', 'pink')]),
      answer: {type: 'number', value: 53, unit: '°'},
      hint: '$OT$ is a radius and $PT$ is a tangent. What angle do they make at $T$?',
      solution: ['Angle $OTP = 90^\\circ$ (the angle between a tangent and a radius).', '$x = 180^\\circ - 90^\\circ - 37^\\circ = 53^\\circ$ (angles in a triangle).']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: '$PT$ is a tangent to the circle at $T$, and $O$ is the centre. Which reason explains why angle $OTP = 90^\\circ$?',
      figure: tanFig(Q3, [right(O, Q3.T, Q3.P, 'yellow')]),
      answer: {type: 'mcq', choices: ['The angle between a tangent and a radius is $90^\\circ$.', 'The angle in a semicircle is $90^\\circ$.', 'Angles on a straight line add up to $180^\\circ$.', 'The base angles of an isosceles triangle are equal.'], correct: 0,
        why: {1: 'That fact needs a diameter and a third point on the circle. Here the two lines at $T$ are a tangent and a radius.',
          2: 'No straight line is split into two angles at $T$. The right angle comes from the tangent meeting the radius.',
          3: 'Triangle $OTP$ is not isosceles, and that fact gives two equal angles, not a right angle.'}},
      hint: 'Look at the two lines that meet at $T$. What is each one?',
      solution: ['$OT$ is a radius and $PT$ is the tangent at $T$.', 'The angle between a tangent and a radius is $90^\\circ$, so angle $OTP = 90^\\circ$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Points $P$, $Q$ and $R$ lie on a circle, and $PR$ is a diameter. Angle $QRP = 41^\\circ$. Find angle $QPR$.',
      answer: {type: 'number', value: 49, unit: '°'},
      hint: 'Sketch it. The diameter is $PR$, so the right angle is at the third point. Which point is that?',
      solution: ['$PR$ is a diameter and $Q$ is on the circle, so angle $PQR = 90^\\circ$ (angle in a semicircle).', 'Angle $QPR = 180^\\circ - 90^\\circ - 41^\\circ = 49^\\circ$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: '$AB$ is a diameter of the circle, centre $O$, and $C$ is a point on the circle. Angle $CAB = 34^\\circ$. Find angle $OCB$, marked $x$.',
      figure: semiFig(Q6, [...mark(Q6.C, Q6.A, Q6.B, dg(34)), ...mark(O, Q6.C, Q6.B, '$x$', 'pink')], [['O', 'C']]),
      answer: {type: 'number', value: 56, unit: '°'},
      hint: '$OA$ and $OC$ are radii, so one part of the angle at $C$ equals angle $CAB$. And the whole angle at $C$ is special.',
      solution: ['$OA = OC$ (radii), so triangle $AOC$ is isosceles and angle $OCA = 34^\\circ$.', 'Angle $ACB = 90^\\circ$ (angle in a semicircle).', '$x = 90^\\circ - 34^\\circ = 56^\\circ$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: '$AB$ is a diameter of the circle, centre $O$, and $C$ is a point on the circle. $ST$ is the tangent to the circle at $A$. Angle $CAB = 28^\\circ$. Find angle $CAT$.',
      figure: circleFig({O, ...Q7}, {segs: [['A', 'B'], ['A', 'C'], ['S', 'T']], o: 'w', extra: [...mark(Q7.C, Q7.A, Q7.B, dg(28)), ...mark(Q7.C, Q7.A, Q7.T, '$x$', 'pink')]}),
      answer: {type: 'number', value: 62, unit: '°'},
      hint: 'The diameter $AB$ runs along the radius at $A$. What angle does it make with the tangent?',
      solution: ['$AB$ passes through the centre, so it lies along the radius at $A$: angle $BAT = 90^\\circ$ (tangent $\\perp$ radius).', 'Angle $CAT = 90^\\circ - 28^\\circ = 62^\\circ$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$AB$ is a diameter of the circle and $C$ is a point on the circle. Angle $CAB = 2x^\\circ$ and angle $ABC = 3x^\\circ$. Find $x$.',
      figure: semiFig(Q8, [...mark(Q8.C, Q8.A, Q8.B, '$2x^\\circ$'), ...mark(Q8.A, Q8.B, Q8.C, '$3x^\\circ$')]),
      answer: {type: 'number', value: 18},
      hint: 'Find the right angle first. Then the other two angles of the triangle add up to a known total.',
      solution: ['Angle $ACB = 90^\\circ$ (angle in a semicircle), so $2x + 3x = 90$.', '$5x = 90$, so $x = 18$.', 'Check: the angles are $36^\\circ$ and $54^\\circ$, and $36 + 54 = 90$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: '$AB$ is a diameter of the circle and $C$ is a point on the circle. $AB = 13$ cm and $AC = 5$ cm. Find the length of $BC$.',
      figure: semiFig(Q9, [{label: mid(Q9.A, Q9.C), text: '$5$ cm', anchor: inward(mid(Q9.A, Q9.C))}, {label: [1.5, 0], text: '$13$ cm', anchor: 's'}]),
      answer: {type: 'number', value: 12, unit: 'cm'},
      hint: 'First find the right angle in triangle $ABC$. Which side is the hypotenuse?',
      solution: ['Angle $ACB = 90^\\circ$ (angle in a semicircle), so the diameter $AB$ is the hypotenuse.', '$BC^2 = 13^2 - 5^2 = 169 - 25 = 144$', '$BC = \\sqrt{144} = 12$ cm']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$AB$ is a chord that does **not** pass through the centre $O$, and $C$ is a point on the circle. Ravi says that angle $ACB = 90^\\circ$, because it is the angle in a semicircle. Is he right?',
      figure: circleFig({O, ...M8}, {segs: TRI, o: 'e'}),
      answer: {type: 'mcq', choices: ['No: $AB$ is not a diameter, so the angle is not $90^\\circ$.', 'Yes: the angle at a point on the circle is always $90^\\circ$.', 'Yes: any chord cuts the circle into two semicircles.'], correct: 0,
        why: {1: 'Only when the lines from $C$ go to the two ends of a **diameter**. In this diagram the angle at $C$ is clearly acute.',
          2: 'A chord cuts a circle into two equal halves only when it passes through the centre. This chord makes one small part and one large part.'}},
      hint: 'What must be true about $AB$ before you can use the angle in a semicircle?',
      solution: ['The angle in a semicircle is $90^\\circ$ only when $AB$ is a **diameter**, a chord through the centre.', 'This chord misses $O$, so Ravi is wrong. Here angle $ACB$ is acute.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The corner of a sheet of paper is placed at a point $K$ on a circle. The two edges of the paper cross the circle again at $X$ and $Y$. What is the line $XY$?',
      figure: circleFig({K: at(250), X: at(160), Y: at(-20)}, {segs: [['K', 'X'], ['K', 'Y']], extra: [right(at(160), at(250), at(-20), 'yellow')]}),
      answer: {type: 'mcq', choices: ['A diameter of the circle', 'A radius of the circle', 'A tangent to the circle', 'A chord that misses the centre'], correct: 0,
        why: {1: 'A radius goes from the centre to the circle. Both $X$ and $Y$ are on the circle.',
          2: 'A tangent touches the circle at one point only, but the line $XY$ meets it at both $X$ and $Y$.',
          3: 'The corner of the paper is a right angle on the circle. A chord that misses the centre would give an acute or an obtuse angle there.'}},
      hint: 'The corner of the paper is a right angle, and it sits on the circle. Which chord gives a right angle at the circle?',
      solution: ['Angle $XKY = 90^\\circ$, and $K$ is on the circle.', 'A right angle at the circle stands on a diameter, so $XY$ is a diameter. Doing it twice gives two diameters, which cross at the centre.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: '$PA$ and $PB$ are tangents to the circle, centre $O$, at $A$ and $B$. Angle $APB = 46^\\circ$. Find angle $AOB$.',
      figure: circleFig({O, ...Q12}, {segs: [['O', 'A'], ['O', 'B'], ['P', 'A'], ['P', 'B']], o: 'w', extra: [...mark(Q12.A, Q12.P, Q12.B, dg(46)), ...mark(Q12.A, O, Q12.B, '$x$', 'pink')]}),
      answer: {type: 'number', value: 134, unit: '°'},
      hint: 'Quadrilateral $OAPB$ has two angles you know without being told. What do the four angles of a quadrilateral add up to?',
      solution: ['Angle $OAP = 90^\\circ$ and angle $OBP = 90^\\circ$ (tangent $\\perp$ radius).', 'Angles in a quadrilateral add up to $360^\\circ$.', 'Angle $AOB = 360^\\circ - 90^\\circ - 90^\\circ - 46^\\circ = 134^\\circ$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$A$, $B$ and $C$ lie on a circle, centre $O$, and $AB$ is a diameter. The tangent to the circle at $C$ meets $AB$ extended at $T$. Angle $CAB = 26^\\circ$. Find angle $ATC$.',
      figure: circleFig({O, A: Q13.A, B: Q13.B, C: Q13.C, T: Q13.T, _e: Q13.E}, {segs: [['A', 'T'], ['A', 'C'], ['T', '_e']], o: 's', anchors: {T: 's', B: 'sw'},
        extra: [...mark(Q13.C, Q13.A, Q13.B, dg(26)), ...mark(Q13.C, Q13.T, Q13.A, '$x$', 'pink')]}),
      answer: {type: 'number', value: 38, unit: '°'},
      hint: 'Join $OC$. Triangle $AOC$ is isosceles, and $OC$ meets the tangent at a right angle. Then use triangle $ACT$.',
      solution: ['$OA = OC$ (radii), so angle $OCA = 26^\\circ$.', 'Angle $OCT = 90^\\circ$ (tangent $\\perp$ radius), so angle $ACT = 26^\\circ + 90^\\circ = 116^\\circ$.', 'Angle $ATC = 180^\\circ - 26^\\circ - 116^\\circ = 38^\\circ$ (angles in triangle $ACT$).']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$PT$ is a tangent to the circle, centre $O$, at $T$. The line $PO$ meets the circle at $Q$. Angle $TPO = 34^\\circ$. Find angle $QTP$.',
      figure: circleFig({O, ...Q14, _e: add(Q14.T, unit(Q14.P, Q14.T), 1.3)}, {segs: [['O', 'T'], ['P', '_e'], ['O', 'P'], ['T', 'Q']], o: 'n', anchors: {Q: 'nw', P: 'w'},
        extra: [...mark(Q14.T, Q14.P, O, dg(34)), ...mark(Q14.Q, Q14.T, Q14.P, '$x$', 'pink')]}),
      answer: {type: 'number', value: 28, unit: '°'},
      hint: 'Find angle $TOP$ first. Then look for an isosceles triangle with two radii as its sides.',
      solution: ['Angle $OTP = 90^\\circ$ (tangent $\\perp$ radius), so angle $TOP = 180^\\circ - 90^\\circ - 34^\\circ = 56^\\circ$.', '$OT = OQ$ (radii), so in triangle $OTQ$: angle $OTQ = (180^\\circ - 56^\\circ) \\div 2 = 62^\\circ$.', 'Angle $QTP = 90^\\circ - 62^\\circ = 28^\\circ$']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'A circle has centre $O$ and radius $6$ cm. A point $P$ is $15$ cm from $O$, and $PT$ is a tangent to the circle at $T$. Find the length of $PT$, correct to 1 decimal place.',
      figure: tanFig(Q15, [{label: mid(O, Q15.T), text: '$6$ cm', anchor: sideAway(O, Q15.T, Q15.P)}, {label: mid(O, Q15.P), text: '$15$ cm', anchor: sideAway(O, Q15.P, Q15.T)}], [['O', 'T'], ['T', 'P'], ['O', 'P']]),
      answer: {type: 'number', value: Math.sqrt(189), dp: 1, unit: 'cm'},
      hint: 'Triangle $OTP$ has a right angle. Where is it, and which side is opposite it?',
      solution: ['Angle $OTP = 90^\\circ$ (tangent $\\perp$ radius), so $OP$ is the hypotenuse.', '$PT^2 = 15^2 - 6^2 = 225 - 36 = 189$', '$PT = \\sqrt{189} = 13.747\\ldots = 13.7$ cm (1 d.p.)']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: '$AB$ is a diameter of a circle and $C$ is a point on the circle. $AC = 6$ cm and $BC = 8$ cm. Find the radius of the circle.',
      figure: semiFig(Q16, [{label: mid(Q16.A, Q16.C), text: '$6$ cm', anchor: inward(mid(Q16.A, Q16.C))}, {label: mid(Q16.B, Q16.C), text: '$8$ cm', anchor: inward(mid(Q16.B, Q16.C))}]),
      answer: {type: 'number', value: 5, unit: 'cm'},
      hint: 'The angle at $C$ is special, so you can find the diameter. How does the radius compare with the diameter?',
      solution: ['Angle $ACB = 90^\\circ$ (angle in a semicircle), so $AB$ is the hypotenuse.', '$AB^2 = 6^2 + 8^2 = 36 + 64 = 100$, so $AB = 10$ cm.', 'The radius is half the diameter: $10 \\div 2 = 5$ cm.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // The angle in a semicircle: an angle at one end of the diameter given, find the other
      id: 'g-semicircle', level: 1,
      make(r) {
        const [a, b, c] = r.pick(NAMES);
        let g = r.int(15, 75);
        if (g === 45) g = r.pick([38, 52]);
        const atA = r.chance(0.5), ans = 90 - g, s = semiPts(atA ? g : 90 - g, r.pick([0, 0, 90, 180, 270, 20, -20]), r.chance(0.5));
        const angA = r.chance(0.5) ? `${c}${a}${b}` : `${b}${a}${c}`, angB = r.chance(0.5) ? `${a}${b}${c}` : `${c}${b}${a}`;
        const given = atA ? angA : angB, want = atA ? angB : angA, fig = r.chance(0.7), lab = k => (k ? [dg(g), 'yellow'] : ['$x$', 'pink']);
        return {
          level: 1, calc: false,
          prompt: fig ? `$${a}${b}$ is a diameter of the circle, centre $O$, and $${c}$ is a point on the circle. Angle $${given} = ${deg(g)}$. Find angle $${want}$, marked $x$.`
            : `Points $${a}$, $${b}$ and $${c}$ lie on a circle, and $${a}${b}$ is a diameter. Angle $${given} = ${deg(g)}$. Find angle $${want}$.`,
          ...(fig ? {figure: circleFig({O, [a]: s.A, [b]: s.B, [c]: s.C}, {segs: [[a, b], [a, c], [b, c]], o: sideAway(s.A, s.B, s.C),
            extra: [...mark(s.C, s.A, s.B, ...lab(atA)), ...mark(s.A, s.B, s.C, ...lab(!atA))]})} : {}),
          answer: {type: 'number', value: ans, unit: '°'},
          hint: `$${a}${b}$ is a diameter, so one angle of triangle $${a}${b}${c}$ is a right angle. Which one?`,
          solution: [`Angle $${a}${c}${b} = 90^\\circ$ ${SEMI}.`, `Angle $${want} = 180^\\circ - 90^\\circ - ${deg(g)} = ${deg(ans)}$ (angles in a triangle).`]
        };
      }
    },
    {
      // Tangent meets radius: right-angled triangle OTP, one acute angle given
      id: 'g-tangent', level: 1,
      make(r) {
        const t = r.pick(['T', 'A', 'B', 'C']), p = r.pick(['P', 'Q', 'R', 'S']);
        let g = r.int(25, 63);
        if (g === 45) g = r.pick([41, 49]);
        const atO = r.chance(0.5), ans = 90 - g, s = tanPts(r.int(0, 11) * 30, r.sign(), atO ? g : 90 - g);
        const angO = r.chance(0.5) ? `${t}O${p}` : `${p}O${t}`, angP = r.chance(0.5) ? `O${p}${t}` : `${t}${p}O`;
        const given = atO ? angO : angP, want = atO ? angP : angO, fig = r.chance(0.7), lab = k => (k ? [dg(g), 'yellow'] : ['$x$', 'pink']);
        return {
          level: 1, calc: false,
          prompt: fig ? `$${p}${t}$ is a tangent to the circle, centre $O$, at $${t}$. Angle $${given} = ${deg(g)}$. Find angle $${want}$, marked $x$.`
            : `A tangent touches a circle, centre $O$, at the point $${t}$. $${p}$ is a point on the tangent, and angle $${given} = ${deg(g)}$. Find angle $${want}$.`,
          ...(fig ? {figure: circleFig({O, [t]: s.T, [p]: s.P, _e: s.E}, {segs: [['O', t], ['_e', p], ['O', p]], o: tanO(s),
            extra: [...mark(s.T, O, s.P, ...lab(atO)), ...mark(O, s.P, s.T, ...lab(!atO))]})} : {}),
          answer: {type: 'number', value: ans, unit: '°'},
          hint: `$O${t}$ is a radius and $${p}${t}$ is a tangent. What angle do they make at $${t}$?`,
          solution: [`Angle $O${t}${p} = 90^\\circ$ (the angle between a tangent and a radius).`, `Angle $${want} = 180^\\circ - 90^\\circ - ${deg(g)} = ${deg(ans)}$ (angles in a triangle).`]
        };
      }
    },
    {
      // Radii make isosceles triangles, with the angle in a semicircle or a straight line
      id: 'g-isosceles', level: 2,
      make(r) {
        const [a, b, c] = r.pick(NAMES), kind = r.int(0, 3);
        let g = r.int(20, 70);
        if (g === 45) g = r.pick([38, 52]);
        // kind 0: OCB given → CAB · 1: CAB given → OCB · 2: OCA given → ABC · 3: OCB given → AOC
        const s = semiPts(kind === 0 || kind === 3 ? 90 - g : g, r.pick([0, 0, 180, 90, -90]), r.chance(0.5)), {A, B, C} = s;
        const ans = kind === 3 ? 2 * g : 90 - g, x = (p, v, q) => mark(p, v, q, '$x$', 'pink');
        const isoB = `$O${b} = O${c}$ (radii), so triangle $O${b}${c}$ is isosceles: angle $O${b}${c} = ${deg(g)}$.`;
        const isoA = `$O${a} = O${c}$ (radii), so triangle $${a}O${c}$ is isosceles`, semi = `Angle $${a}${c}${b} = 90^\\circ$ ${SEMI}.`;
        const spec = [
          {given: `O${c}${b}`, want: `${c}${a}${b}`, m: [...mark(O, C, B, dg(g)), ...x(C, A, B)],
            sol: [isoB, semi, `Angle $${c}${a}${b} = 180^\\circ - 90^\\circ - ${deg(g)} = ${deg(ans)}$ (angles in triangle $${a}${b}${c}$).`]},
          {given: `${c}${a}${b}`, want: `O${c}${b}`, m: [...mark(C, A, B, dg(g)), ...x(O, C, B)],
            sol: [`${isoA}: angle $O${c}${a} = ${deg(g)}$.`, semi, `Angle $O${c}${b} = 90^\\circ - ${deg(g)} = ${deg(ans)}$`]},
          {given: `O${c}${a}`, want: `${a}${b}${c}`, m: [...mark(A, C, O, dg(g)), ...x(A, B, C)],
            sol: [`${isoA}: angle $O${a}${c} = ${deg(g)}$.`, semi, `Angle $${a}${b}${c} = 180^\\circ - 90^\\circ - ${deg(g)} = ${deg(ans)}$ (angles in triangle $${a}${b}${c}$).`]},
          {given: `O${c}${b}`, want: `${a}O${c}`, m: [...mark(O, C, B, dg(g)), ...x(A, O, C)],
            sol: [isoB, `Angle $${b}O${c} = 180^\\circ - ${deg(g)} - ${deg(g)} = ${deg(180 - 2 * g)}$`, `Angle $${a}O${c} = 180^\\circ - ${deg(180 - 2 * g)} = ${deg(ans)}$ (angles on the straight line $${a}${b}$).`]}
        ][kind];
        return {
          level: 2, calc: false,
          prompt: `$${a}${b}$ is a diameter of the circle, centre $O$, and $${c}$ is a point on the circle. Angle $${spec.given} = ${deg(g)}$. Find angle $${spec.want}$, marked $x$.`,
          figure: circleFig({O, [a]: A, [b]: B, [c]: C}, {segs: [[a, b], [a, c], [b, c], ['O', c]], o: sideAway(A, B, C), extra: spec.m}),
          answer: {type: 'number', value: ans, unit: '°'},
          hint: kind === 3 ? `$O${b}$ and $O${c}$ are radii, so triangle $O${b}${c}$ is isosceles. Then use the straight line $${a}${b}$.`
            : `$O${c}$ is a radius, like $O${a}$ and $O${b}$. Which triangle is isosceles, and which angle at $${c}$ is a right angle?`,
          solution: spec.sol
        };
      }
    },
    {
      // The diameter meets the tangent at its end at 90°: angles between a chord and that tangent
      id: 'g-tangent-chord', level: 2,
      make(r) {
        const [a, b, c] = r.pick(NAMES), [s, t] = r.pick([['S', 'T'], ['U', 'V'], ['G', 'H']]), kind = r.int(0, 3);
        let g = r.int(20, 70);
        if (g === 45) g = r.pick([36, 54]);
        // kind 0: CAB given → CAT · 1: CAT given → CAB · 2: ABC given → CAT · 3: CAB given → CAS (obtuse)
        const {A, B, C, S, T} = chordPts(kind === 0 || kind === 3 ? g : 90 - g, r.pick([0, 90, 180, 270]), r.chance(0.5));
        const ans = kind === 3 ? 90 + g : kind === 2 ? g : 90 - g, x = (p, v, q) => mark(p, v, q, '$x$', 'pink');
        const perp = e => `$${a}${b}$ passes through the centre, so it lies along the radius at $${a}$: angle $${b}${a}${e} = 90^\\circ$ ${TAN}.`;
        const spec = [
          {given: `${c}${a}${b}`, want: `${c}${a}${t}`, m: [...mark(C, A, B, dg(g)), ...x(C, A, T)], sol: [perp(t), `Angle $${c}${a}${t} = 90^\\circ - ${deg(g)} = ${deg(ans)}$`]},
          {given: `${c}${a}${t}`, want: `${c}${a}${b}`, m: [...mark(C, A, T, dg(g)), ...x(C, A, B)], sol: [perp(t), `Angle $${c}${a}${b} = 90^\\circ - ${deg(g)} = ${deg(ans)}$`]},
          {given: `${a}${b}${c}`, want: `${c}${a}${t}`, m: [...mark(A, B, C, dg(g)), ...x(C, A, T)],
            sol: [`Angle $${a}${c}${b} = 90^\\circ$ ${SEMI}, so angle $${c}${a}${b} = 180^\\circ - 90^\\circ - ${deg(g)} = ${deg(90 - g)}$.`, perp(t), `Angle $${c}${a}${t} = 90^\\circ - ${deg(90 - g)} = ${deg(ans)}$`]},
          {given: `${c}${a}${b}`, want: `${c}${a}${s}`, m: [...mark(C, A, B, dg(g)), ...x(C, A, S)], sol: [perp(s), `Angle $${c}${a}${s} = ${deg(g)} + 90^\\circ = ${deg(ans)}$`]}
        ][kind];
        return {
          level: 2, calc: false,
          prompt: `$${a}${b}$ is a diameter of the circle, centre $O$, and $${c}$ is a point on the circle. $${s}${t}$ is the tangent to the circle at $${a}$. Angle $${spec.given} = ${deg(g)}$. Find angle $${spec.want}$, marked $x$.`,
          figure: circleFig({O, [a]: A, [b]: B, [c]: C, [s]: S, [t]: T}, {segs: [[a, b], [a, c], [s, t], ...(kind === 2 ? [[b, c]] : [])], o: sideAway(A, B, C), extra: spec.m}),
          answer: {type: 'number', value: ans, unit: '°'},
          hint: kind === 2 ? `Two right angles hide here: one at $${c}$ and one at $${a}$. Find angle $${c}${a}${b}$ first.`
            : `The diameter $${a}${b}$ runs along the radius at $${a}$. What angle does it make with the tangent?`,
          solution: spec.sol
        };
      }
    },
    {
      // Algebra: the two acute angles of the right-angled triangle (semicircle or tangent) add up to 90°
      id: 'g-algebra', level: 2,
      make(r) {
        const ax = (k, d = 0) => `${k === 1 ? '' : k}x${d > 0 ? ` + ${d}` : d < 0 ? ` - ${-d}` : ''}`;
        let x = 0, k1 = 1, k2 = 2, c1 = 0, c2 = 0;
        if (r.chance(0.5)) {
          for (let i = 0; i < 30 && !x; i++) {
            const v = r.int(8, 24), k = r.pick([2, 3]), c = r.pick([-10, -5, 5, 10, 15, 20]), d = 90 - (1 + k) * v - c;
            if (d && Math.abs(d) <= 40 && v + c >= 25 && k * v + d >= 25) [x, k2, c1, c2] = [v, k, c, d];
          }
        }
        if (!x) { [k1, k2] = r.shuffle(r.pick([[1, 2], [2, 3], [3, 7], [4, 5]])); x = 90 / (k1 + k2); }
        const e = [ax(k1, c1), ax(k2, c2)], v = [k1 * x + c1, k2 * x + c2], K = k1 + k2, C0 = c1 + c2;
        const br = s => (s.includes(' ') ? `(${s})` : s), L = i => `$${br(e[i])}^\\circ$`;
        const subst = i => `${[k1, k2][i] === 1 ? x : `${[k1, k2][i]} \\times ${x}`}${[c1, c2][i] ? ` ${[c1, c2][i] > 0 ? '+' : '-'} ${Math.abs([c1, c2][i])}` : ''} = ${v[i]}`;
        const ask = r.chance(0.4) ? r.int(0, 1) : -1;
        let lead, names, fig, why;
        if (r.chance(0.55)) {
          const [a, b, c] = r.pick(NAMES), s = semiPts(v[0], r.pick([0, 180]), r.chance(0.5));
          lead = `$${a}${b}$ is a diameter of the circle and $${c}$ is a point on the circle.`;
          names = [`${c}${a}${b}`, `${a}${b}${c}`, `${a}${b}${c}`];
          why = `Angle $${a}${c}${b} = 90^\\circ$ ${SEMI}`;
          fig = circleFig({O, [a]: s.A, [b]: s.B, [c]: s.C}, {segs: [[a, b], [a, c], [b, c]], o: sideAway(s.A, s.B, s.C), extra: [...mark(s.C, s.A, s.B, L(0)), ...mark(s.A, s.B, s.C, L(1))]});
        } else {
          const t = r.pick(['T', 'A']), p = r.pick(['P', 'Q']), s = tanPts(r.int(0, 11) * 30, r.sign(), v[0]);
          lead = `$${p}${t}$ is a tangent to the circle, centre $O$, at $${t}$.`;
          names = [`${t}O${p}`, `O${p}${t}`, `O${t}${p}`];
          why = `Angle $O${t}${p} = 90^\\circ$ ${TAN}`;
          fig = circleFig({O, [t]: s.T, [p]: s.P, _e: s.E}, {segs: [['O', t], ['_e', p], ['O', p]], o: tanO(s), extra: [...mark(s.T, O, s.P, L(0)), ...mark(O, s.P, s.T, L(1))]});
        }
        return {
          level: 2, calc: false,
          prompt: `${lead} Angle $${names[0]} = ${br(e[0])}^\\circ$ and angle $${names[1]} = ${br(e[1])}^\\circ$. ${ask >= 0 ? `Find the size of angle $${names[ask]}$.` : 'Find $x$.'}`,
          figure: fig,
          answer: ask >= 0 ? {type: 'number', value: v[ask], unit: '°'} : {type: 'number', value: x},
          hint: `Find the right angle in the triangle first. Then the two marked angles add up to a known total: write an equation.`,
          solution: [`${why}, so the other two angles add up to $90^\\circ$.`, `$${e[0]} + ${e[1]} = 90$`, ...(C0 ? [`$${ax(K, C0)} = 90$`] : []), `$${K}x = ${90 - C0}$, so $x = ${x}$`,
            ...(ask >= 0 ? [`Angle $${names[ask]} = ${subst(ask)}^\\circ$`] : [])]
        };
      }
    },
    {
      // Two tangents from one point: quadrilateral OAPB with two right angles, then the isosceles triangle OAB
      id: 'g-two-tangents', level: 3,
      make(r) {
        const [a, b] = r.pick([['A', 'B'], ['C', 'D'], ['S', 'T'], ['Q', 'R']]), p = r.pick(['P', 'X', 'E']);
        let ang = 2 * r.int(20, 50);
        if (ang === 90) ang = r.pick([84, 96]);
        const q = 180 - ang, kind = r.int(0, 3), rot = r.pick([0, 180]), {A, B, P} = kitePts(ang, rot), x = (u, v, w) => mark(u, v, w, '$x$', 'pink');
        // kind 0: APB → AOB · 1: AOB → APB · 2: APB → OAB · 3: AOB → PAB
        const rt = `Angle $O${a}${p} = 90^\\circ$ and angle $O${b}${p} = 90^\\circ$ ${TAN}.`, quad = `Angles in quadrilateral $O${a}${p}${b}$ add up to $360^\\circ$.`;
        const half = `$O${a} = O${b}$ (radii), so angle $O${a}${b} = (180^\\circ - ${deg(q)}) \\div 2 = ${deg(ang / 2)}$`;
        const spec = [
          {given: `${a}${p}${b}`, gv: ang, want: `${a}O${b}`, ans: q, m: [...mark(A, P, B, dg(ang)), ...x(A, O, B)], sol: [rt, quad, `Angle $${a}O${b} = 360^\\circ - 90^\\circ - 90^\\circ - ${deg(ang)} = ${deg(q)}$`]},
          {given: `${a}O${b}`, gv: q, want: `${a}${p}${b}`, ans: ang, m: [...mark(A, O, B, dg(q)), ...x(A, P, B)], sol: [rt, quad, `Angle $${a}${p}${b} = 360^\\circ - 90^\\circ - 90^\\circ - ${deg(q)} = ${deg(ang)}$`]},
          {given: `${a}${p}${b}`, gv: ang, want: `O${a}${b}`, ans: ang / 2, m: [...mark(A, P, B, dg(ang)), ...x(O, A, B)],
            sol: [rt, `So angle $${a}O${b} = 360^\\circ - 90^\\circ - 90^\\circ - ${deg(ang)} = ${deg(q)}$ (angles in a quadrilateral).`, half]},
          {given: `${a}O${b}`, gv: q, want: `${p}${a}${b}`, ans: q / 2, m: [...mark(A, O, B, dg(q)), ...x(P, A, B)],
            sol: [`${half}.`, `Angle $O${a}${p} = 90^\\circ$ ${TAN}.`, `Angle $${p}${a}${b} = 90^\\circ - ${deg(ang / 2)} = ${deg(q / 2)}$`]}
        ][kind];
        return {
          level: 3, calc: false,
          prompt: `$${p}${a}$ and $${p}${b}$ are tangents to the circle, centre $O$, at $${a}$ and $${b}$. Angle $${spec.given} = ${deg(spec.gv)}$. Find angle $${spec.want}$.`,
          figure: circleFig({O, [a]: A, [b]: B, [p]: P}, {segs: [['O', a], ['O', b], [p, a], [p, b], ...(kind >= 2 ? [[a, b]] : [])], o: rot === 0 ? 'w' : 'e', extra: spec.m}),
          answer: {type: 'number', value: spec.ans, unit: '°'},
          hint: kind === 3 ? `$O${a}$ and $O${b}$ are radii, so triangle $O${a}${b}$ is isosceles. What angle does $O${a}$ make with the tangent?`
            : `Quadrilateral $O${a}${p}${b}$ has two angles you know without being told.${kind === 2 ? ` Then look at triangle $O${a}${b}$: two of its sides are radii.` : ''}`,
          solution: spec.sol
        };
      }
    },
    {
      // Lengths with Pythagoras: a tangent from an outside point, or a triangle standing on a diameter
      id: 'g-lengths', level: 3,
      make(r) {
        const u = r.pick(UNITS), kind = r.int(0, 3);
        if (kind < 2) {
          const exact = kind === 0;
          let rr, tt, c;
          if (exact) { const [p0, q0, c0] = r.pick(TRIPLES); [rr, tt] = r.shuffle([p0, q0]); c = c0; } else {
            rr = r.int(3, 12); tt = r.int(Math.ceil(rr * 0.6), Math.floor(rr * 2.4));
            while (isSquare(rr * rr + tt * tt)) tt++;
            c = Math.sqrt(rr * rr + tt * tt);
          }
          const s = tanPts(r.int(0, 11) * 30, r.sign(), Math.atan(tt / rr) * 180 / Math.PI), spec = exact ? {} : r.chance(0.5) ? {dp: 1} : {sf: 3}, h2 = rr * rr + tt * tt;
          return {
            level: 3, calc: !exact,
            prompt: exact ? `$PT$ is a tangent to the circle, centre $O$, at $T$. The radius of the circle is $${rr}$ ${u} and $OP = ${c}$ ${u}. Find the length of $PT$.`
              : `$PT$ is a tangent to the circle, centre $O$, at $T$. The radius is $${rr}$ ${u} and $PT = ${tt}$ ${u}. Find the distance $OP$, correct to ${howRound(spec)}.`,
            figure: circleFig({O, T: s.T, P: s.P}, {segs: [['O', 'T'], ['T', 'P'], ['O', 'P']], o: tanO(s), extra: [{label: mid(O, s.T), text: `$${rr}$ ${u}`, anchor: sideAway(O, s.T, s.P)},
              exact ? {label: mid(O, s.P), text: `$${c}$ ${u}`, anchor: sideAway(O, s.P, s.T)} : {label: mid(s.T, s.P), text: `$${tt}$ ${u}`, anchor: compass(mid(s.T, s.P))}]}),
            answer: {type: 'number', value: exact ? tt : c, unit: u, ...spec},
            hint: 'Triangle $OTP$ has a right angle. Where is it, and which side is opposite it?',
            solution: [`Angle $OTP = 90^\\circ$ ${TAN}, so $OP$ is the hypotenuse.`,
              exact ? `$PT^2 = ${c}^2 - ${rr}^2 = ${sq(c)} - ${sq(rr)} = ${sq(tt)}$` : `$OP^2 = ${rr}^2 + ${tt}^2 = ${sq(rr)} + ${sq(tt)} = ${h2}$`,
              exact ? `$PT = \\sqrt{${sq(tt)}} = ${tt}$ ${u}` : `$OP = \\sqrt{${h2}} = ${calc(c)} = ${shown(c, spec)}$ ${u} (${shortRound(spec)})`]
          };
        }
        const [a, b, c] = r.pick(NAMES), [p0, q0, h] = r.pick(TRIPLES), [ac, bc] = r.shuffle([p0, q0]);
        const s = semiPts(Math.atan(bc / ac) * 180 / Math.PI, r.pick([0, 0, 180]), r.chance(0.5));
        const lab = (p, q, n) => ({label: mid(p, q), text: `$${n}$ ${u}`, anchor: inward(mid(p, q))});
        const head = `Angle $${a}${c}${b} = 90^\\circ$ ${SEMI}, so the diameter $${a}${b}$ is the hypotenuse.`;
        const fig = extra => circleFig({O, [a]: s.A, [b]: s.B, [c]: s.C}, {segs: [[a, b], [a, c], [b, c]], o: sideAway(s.A, s.B, s.C), extra});
        if (kind === 2) {
          return {
            level: 3, calc: false,
            prompt: `$${a}${b}$ is a diameter of the circle and $${c}$ is a point on the circle. $${a}${b} = ${h}$ ${u} and $${a}${c} = ${ac}$ ${u}. Find the length of $${b}${c}$.`,
            figure: fig([lab(s.A, s.C, ac)]),
            answer: {type: 'number', value: bc, unit: u},
            hint: `First find the right angle in triangle $${a}${b}${c}$. Which side is the hypotenuse?`,
            solution: [head, `$${b}${c}^2 = ${h}^2 - ${ac}^2 = ${sq(h)} - ${sq(ac)} = ${sq(bc)}$`, `$${b}${c} = \\sqrt{${sq(bc)}} = ${bc}$ ${u}`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `$${a}${b}$ is a diameter of a circle and $${c}$ is a point on the circle. $${a}${c} = ${ac}$ ${u} and $${b}${c} = ${bc}$ ${u}. Find the radius of the circle.`,
          figure: fig([lab(s.A, s.C, ac), lab(s.B, s.C, bc)]),
          answer: {type: 'number', value: h / 2, unit: u},
          hint: `The angle at $${c}$ lets you find the diameter. Then remember the radius is half of it.`,
          solution: [head, `$${a}${b}^2 = ${ac}^2 + ${bc}^2 = ${sq(ac)} + ${sq(bc)} = ${sq(h)}$, so $${a}${b} = ${h}$ ${u}.`, `Radius $= ${h} \\div 2 = ${tex.num(h / 2)}$ ${u}`]
        };
      }
    },
    {
      // Exam-style chain: the tangent at C meets the diameter AB extended at T
      id: 'g-exam', level: 3,
      make(r) {
        const [a, b, c, t] = r.pick([['A', 'B', 'C', 'T'], ['P', 'Q', 'R', 'T'], ['D', 'E', 'F', 'G'], ['K', 'L', 'M', 'N']]);
        const kind = r.int(0, 2), al = r.int(18, 33), tA = 90 - 2 * al, flip = r.chance(0.5), s = examPts(al, flip);
        // kind 0: CAB → ATC · 1: ATC → CAB · 2: CAB → BCT
        const x = (p, v, q) => mark(p, v, q, '$x$', 'pink'), iso = `$O${a} = O${c}$ (radii), so triangle $${a}O${c}$ is isosceles`;
        const tanR = `Angle $O${c}${t} = 90^\\circ$ ${TAN}`;
        const spec = [
          {given: `${c}${a}${b}`, gv: al, want: `${a}${t}${c}`, ans: tA, m: [...mark(s.C, s.A, s.B, dg(al)), ...x(s.C, s.T, s.A)],
            sol: [`${iso}: angle $O${c}${a} = ${deg(al)}$.`, `${tanR}, so angle $${a}${c}${t} = ${deg(al)} + 90^\\circ = ${deg(al + 90)}$.`,
              `Angle $${a}${t}${c} = 180^\\circ - ${deg(al)} - ${deg(al + 90)} = ${deg(tA)}$ (angles in triangle $${a}${c}${t}$).`]},
          {given: `${a}${t}${c}`, gv: tA, want: `${c}${a}${b}`, ans: al, m: [...mark(s.C, s.T, s.A, dg(tA)), ...x(s.C, s.A, s.B)],
            sol: [`Let angle $${c}${a}${b} = x$. ${iso}, so angle $O${c}${a} = x$ too.`, `${tanR}, so angle $${a}${c}${t} = x + 90^\\circ$.`,
              `Angles in triangle $${a}${c}${t}$: $x + x + 90^\\circ + ${deg(tA)} = 180^\\circ$, so $2x = ${deg(90 - tA)}$ and $x = ${deg(al)}$.`]},
          {given: `${c}${a}${b}`, gv: al, want: `${b}${c}${t}`, ans: al, m: [...mark(s.C, s.A, s.B, dg(al)), ...x(s.B, s.C, s.T)],
            sol: [`Angle $${a}${c}${b} = 90^\\circ$ ${SEMI}, so angle $${a}${b}${c} = 180^\\circ - 90^\\circ - ${deg(al)} = ${deg(90 - al)}$.`,
              `$O${b} = O${c}$ (radii), so angle $O${c}${b} = ${deg(90 - al)}$.`, `${tanR}, so angle $${b}${c}${t} = 90^\\circ - ${deg(90 - al)} = ${deg(al)}$.`]}
        ][kind];
        return {
          level: 3, calc: false,
          prompt: `$${a}$, $${b}$ and $${c}$ lie on a circle, centre $O$, and $${a}${b}$ is a diameter. The tangent to the circle at $${c}$ meets $${a}${b}$ extended at $${t}$. Angle $${spec.given} = ${deg(spec.gv)}$. Find angle $${spec.want}$.`,
          figure: circleFig({O, [a]: s.A, [b]: s.B, [c]: s.C, [t]: s.T, _e: s.E}, {segs: [[a, t], [a, c], [t, '_e'], ...(kind === 2 ? [[b, c], ['O', c]] : [])], o: 's',
            anchors: {[t]: 's', [b]: flip ? 'sw' : 'se'}, extra: spec.m}),
          answer: {type: 'number', value: spec.ans, unit: '°'},
          hint: kind === 2 ? `Look for three facts: the angle in a semicircle at $${c}$, an isosceles triangle $O${b}${c}$, and the tangent meeting the radius $O${c}$.`
            : `Join $O${c}$. Triangle $${a}O${c}$ is isosceles, and $O${c}$ meets the tangent at a right angle. Then use triangle $${a}${c}${t}$.`,
          solution: spec.sol
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: circle white, radii and diameters orange, tangents green, triangles blue; given angles yellow,
  // the unknown pink, right-angle marks yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-4.2, 4.2, -4.1, 4.1], equal: true},
        beats: [
          {say: 'Here is a puzzle. How do you find the exact centre of a round table, with only a sheet of paper?',
            do: [{title: 'Right angles in circles'}, {text: 'Find the centre of a round table, using only a sheet of paper.'},
              {draw: {circle: [O, R], color: 'orange', fill: true}}]},
          {say: 'The corner of the paper is a right angle. Put it on the rim, and mark where its edges cross the rim: A and B.',
            do: [{draw: [{poly: PAPER, id: 'paper', color: 'white', fill: true}, right(A1, C1, B1, 'yellow')]},
              {draw: [pl(A1, 'A', 'nw'), pl(B1, 'B', 'se')]}, {text: 'The corner of the paper is a right angle.'}]},
          {say: 'Join A to B. Wherever you put the corner, this line passes through the centre: it is a diameter.',
            do: [{draw: {seg: [A1, B1], color: 'yellow'}}, {text: '$AB$ always passes through the centre.', tone: 'accent'}]},
          {say: 'Do it again somewhere else. The two diameters cross at the centre.',
            do: [{fade: 'paper'},
              {draw: [{seg: [C2, A2], color: 'green', dashed: true}, {seg: [C2, B2], color: 'green', dashed: true}, right(A2, C2, B2, 'green')]},
              {draw: [{seg: [A2, B2], color: 'yellow'}, {point: O, label: 'centre', anchor: 'e', color: 'pink'}]}]},
          {say: 'It works because circles hide right angles. Let’s find them, and use them.',
            do: [{text: 'Circles hide right angles. Spot them, then use them.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Circle words',
        layout: 'split',
        figure: {view: [-4.2, 4.2, -4.2, 4.1], equal: true},
        beats: [
          {say: 'First, some words. Every point on a circle is the same distance from the centre, O: the radius.',
            do: [{title: 'Circle words'}, {draw: [circ(), pl(O, 'O', 's')]}, {draw: {seg: [O, at(35)], color: 'orange', label: 'radius', anchor: 'nw'}},
              {text: '**radius**: from the centre to the circle. All radii are equal.'}]},
          {say: 'A chord joins two points on the circle. A chord through the centre is a diameter. It cuts the circle into two semicircles.',
            do: [{draw: {seg: [at(100), at(170)], color: 'blue', label: 'chord', anchor: 'se'}},
              {draw: {seg: [at(180), at(0)], color: 'orange', label: 'diameter', labelAt: 0.22, anchor: 's'}},
              {text: '**chord**: joins two points on the circle.'}, {text: '**diameter**: a chord through the centre.'}]},
          {say: 'A tangent touches the circle at exactly one point, without cutting through it.',
            do: [{draw: [{seg: [[-3.9, -R], [3.9, -R]], color: 'green', label: 'tangent', labelAt: 0.8, anchor: 's'}, {point: [0, -R], color: 'green'}]},
              {text: '**tangent**: touches the circle at one point.'}]}
        ]
      },
      {
        chapter: 'Tangent and radius',
        layout: 'split',
        figure: {view: [-4.3, 5.5, -4.4, 3.8], equal: true},
        beats: [
          {say: 'Fact one. Draw the radius to the point where the tangent touches, T. The radius and the tangent meet at ninety degrees.',
            do: [{title: 'Fact 1: tangent and radius'},
              {draw: [circ(), {seg: [[-4.1, -R], [4.7, -R]], color: 'green', label: 'tangent', labelAt: 0.1, anchor: 's'}, pl(O, 'O', 'n'), pl([0, -R], 'T', 's')]},
              {draw: [{seg: [O, [0, -R]], color: 'orange'}, right([1, -R], [0, -R], O, 'yellow')]},
              {math: 'OT \\perp \\text{tangent}', id: 'f1', note: 'they meet at $90^\\circ$'}]},
          {say: 'Why? Any other point on the tangent is outside the circle, so it is further from O than T is.',
            do: [{draw: [{point: [3.4, -R], id: 'q', color: 'pink'}, {seg: [O, [3.4, -R]], id: 'oq', color: 'pink', dashed: true}]},
              {text: 'Every other point of the tangent is **outside** the circle: further from $O$.'}]},
          {say: 'Slide it along: the distance from O is shortest at T. And the shortest path to a line always meets it at a right angle.',
            do: [{animate: {id: 'q', to: {point: [-2.6, -R]}, dur: 2}, at: 0.2}, {animate: {id: 'oq', to: {seg: [O, [-2.6, -R]]}, dur: 2}, at: 0.2},
              {animate: {id: 'q', to: {point: [0, -R]}, dur: 1.6}, at: 2.6}, {animate: {id: 'oq', to: {seg: [O, [0, -R]]}, dur: 1.6}, at: 2.6}]},
          {say: 'In an exam, give the reason: the angle between a tangent and a radius is ninety degrees.',
            do: [{fade: 'q'}, {fade: 'oq'}, {text: 'Reason: the angle between a tangent and a radius is $90^\\circ$.', tone: 'accent'}]},
          {say: 'Let’s use it. P T is a tangent, and angle O P T is thirty four degrees. Find x, angle T O P.',
            do: [{clear: 'all'}, {title: 'Using fact 1'},
              {draw: [circ(), {seg: [[-3.4, -R], P3], color: 'green'}, {seg: [O, [0, -R]], color: 'orange'}, {seg: [O, P3], color: 'white'},
                ...mark(O, P3, [0, -R], dg(34)), ...mark([0, -R], O, P3, '$x$', 'pink'), pl(O, 'O', 'nw'), pl([0, -R], 'T', 's'), pl(P3, 'P', 'se')]},
              {text: 'Angle $OPT = 34^\\circ$. Find $x$.'}]},
          {say: 'Mark the right angle first. Angle O T P is ninety degrees, because the tangent meets the radius.',
            do: [{draw: right([1, -R], [0, -R], O, 'yellow')}, {math: '\\angle OTP = 90^\\circ', id: 'r', note: 'tangent $\\perp$ radius'}]},
          {say: 'Angles in a triangle add up to one hundred and eighty. So x is one hundred and eighty, minus ninety, minus thirty four: fifty six.',
            do: [{math: 'x = 180^\\circ - 90^\\circ - 34^\\circ', id: 's1'}, {math: '= 56^\\circ', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Angle in a semicircle',
        layout: 'split',
        figure: {view: [-4.2, 4.2, -3.9, 4.1], equal: true},
        beats: [
          {say: 'Fact two. A B is a diameter, and C is any other point on the circle. Join C to A and to B.',
            do: [{title: 'Fact 2: angle in a semicircle'},
              {draw: [circ(), {seg: [S4.A, S4.B], color: 'orange'}, pl(O, 'O', 's'), pl(S4.A, 'A', 'w'), pl(S4.B, 'B', 'e')]},
              {draw: [{poly: [S4.A, S4.C, S4.B], color: 'blue', fill: true}, pl(S4.C, 'C', 'n')]},
              {text: '$AB$ is a diameter. $C$ is on the circle.'}]},
          {say: 'The angle at C is always ninety degrees. We call it the angle in a semicircle.',
            do: [{draw: right(S4.A, S4.C, S4.B, 'yellow', 'rc')}, {math: '\\angle ACB = 90^\\circ', id: 'f2'}, {box: 'f2'}]},
          {say: 'Move C anywhere on the circle, and the angle at C is still a right angle.',
            do: [{draw: [{poly: [S4.A, C4b, S4.B], open: true, id: 'g1', color: 'green', dashed: true}, right(S4.A, C4b, S4.B, 'green', 'g2')]},
              {text: 'Wherever $C$ is, the angle at $C$ is $90^\\circ$.'}]},
          {say: 'Here’s why. Join C to the centre, O.',
            do: [{fade: 'g1'}, {fade: 'g2'}, {fade: 'rc'}, {draw: {seg: [O, S4.C], color: 'orange'}}]},
          {say: 'O A, O B and O C are radii, so there are two isosceles triangles. The left one has base angles a, the right one b.',
            do: [{clear: 'board'},
              {draw: [...mark(S4.C, S4.A, S4.B, '$a$', 'pink'), ...mark(S4.A, S4.C, O, '$a$', 'pink'), ...mark(O, S4.C, S4.B, '$b$', 'green'), ...mark(S4.C, S4.B, S4.A, '$b$', 'green')]},
              {math: 'OA = OB = OC', id: 'rad', note: 'radii'}]},
          {say: 'The angles of triangle A B C add up to one hundred and eighty: two a plus two b. So a plus b, the angle at C, is ninety.',
            do: [{math: 'a + b + (a + b) = 180^\\circ', id: 'p1'}, {math: 'a + b = 90^\\circ', id: 'p2', note: 'the angle at $C$'}, {box: 'p2'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-4.2, 4.2, -3.9, 4.1], equal: true},
        beats: [
          {say: 'Example. A B is a diameter, with centre O. Angle O C B is twenty five degrees. Find angle C A B, marked x.',
            do: [{title: 'Worked example'},
              {draw: [circ(), {poly: [S5.A, S5.C, S5.B], color: 'blue', fill: true}, {seg: [S5.A, S5.B], color: 'orange'}, {seg: [O, S5.C], color: 'orange'},
                ...mark(O, S5.C, S5.B, dg(25)), ...mark(S5.C, S5.A, S5.B, '$x$', 'pink'), pl(O, 'O', 's'), pl(S5.A, 'A', 'w'), pl(S5.B, 'B', 'e'), pl(S5.C, 'C', 'nw')]},
              {text: 'Angle $OCB = 25^\\circ$. Find $x$.'}]},
          {say: 'O C and O B are radii, so triangle O B C is isosceles. Angle O B C is also twenty five degrees.',
            do: [{draw: mark(S5.C, S5.B, S5.A, dg(25))}, {math: '\\angle OBC = 25^\\circ', id: 'e1', note: '$OB = OC$, radii'}]},
          {say: 'A B is a diameter, so angle A C B is ninety degrees: the angle in a semicircle.',
            do: [{math: '\\angle ACB = 90^\\circ', id: 'e2', note: 'angle in a semicircle'}]},
          {say: 'Now use triangle A B C. x is one hundred and eighty, minus ninety, minus twenty five. That’s sixty five degrees.',
            do: [{math: 'x = 180^\\circ - 90^\\circ - 25^\\circ', id: 'e3'}, {math: '= 65^\\circ', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-3.9, 7.4, -3.9, 3.9], equal: true},
        beats: [
          {say: 'Your turn. Two tangents from P touch the circle at A and B. Angle A P B is fifty eight degrees.',
            do: [{title: 'Your turn'},
              {draw: [circ(), {seg: [O, K6.A], color: 'orange'}, {seg: [O, K6.B], color: 'orange'}, {seg: [K6.P, K6.A], color: 'green'}, {seg: [K6.P, K6.B], color: 'green'},
                ...mark(K6.A, K6.P, K6.B, dg(58)), ...mark(K6.A, O, K6.B, '$x$', 'pink'), pl(O, 'O', 'w'), pl(K6.A, 'A', 'ne'), pl(K6.B, 'B', 'se'), pl(K6.P, 'P', 'e')]},
              {text: 'Tangents from $P$ touch at $A$ and $B$. Angle $APB = 58^\\circ$.'}]},
          {say: 'Find angle A O B. Hint: look for two right angles.',
            do: [{try: 'Find angle $AOB$, marked $x$.', seconds: 8}]},
          {say: 'Both tangents meet radii at ninety degrees. The four angles add up to three hundred and sixty, so angle A O B is one hundred and twenty two degrees.',
            do: [{draw: [right(O, K6.A, K6.P, 'yellow'), right(O, K6.B, K6.P, 'yellow')]}, {answer: '$x = 360^\\circ - 90^\\circ - 90^\\circ - 58^\\circ = 122^\\circ$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-4.3, 6.4, -3.9, 4.0], equal: true},
        beats: [
          {say: 'Exam style. A B is a diameter, and the tangent at C meets A B extended at T. Angle C A B is twenty eight degrees. Find angle A T C.',
            do: [{title: 'Exam-style'},
              {draw: [circ(), {poly: [E7.A, E7.C, E7.T], color: 'blue', fill: true}, {seg: [E7.A, E7.T], color: 'orange'}, {seg: [E7.T, E7.E], color: 'green'},
                ...mark(E7.C, E7.A, E7.B, dg(28)), ...mark(E7.C, E7.T, E7.A, '$x$', 'pink'),
                pl(O, 'O', 's'), pl(E7.A, 'A', 'w'), pl(E7.B, 'B', 'se'), pl(E7.C, 'C', 'ne'), pl(E7.T, 'T', 's')]},
              {text: 'Tangent at $C$ meets $AB$ extended at $T$. Angle $CAB = 28^\\circ$. Find $x$, angle $ATC$.'}]},
          {say: 'O A and O C are radii, so triangle A O C is isosceles. Angle O C A is also twenty eight degrees.',
            do: [{draw: [{seg: [O, E7.C], color: 'orange'}, ...mark(E7.A, E7.C, O, dg(28))]}, {math: '\\angle OCA = 28^\\circ', id: 'x1', note: '$OA = OC$, radii'}]},
          {say: 'The tangent meets the radius O C at ninety degrees. So angle A C T is twenty eight plus ninety: one hundred and eighteen degrees.',
            do: [{draw: right(O, E7.C, E7.T, 'yellow')}, {math: '\\angle OCT = 90^\\circ', id: 'x2', note: 'tangent $\\perp$ radius'},
              {math: '\\angle ACT = 28^\\circ + 90^\\circ = 118^\\circ', id: 'x3'}]},
          {say: 'In triangle A C T, x is one hundred and eighty, minus twenty eight, minus one hundred and eighteen: thirty four degrees.',
            do: [{math: 'x = 180^\\circ - 28^\\circ - 118^\\circ', id: 'x4'}, {math: '= 34^\\circ', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'split',
        figure: {view: [-4.2, 4.2, -3.9, 4.1], equal: true},
        beats: [
          {say: 'A common mistake: putting the right angle at A or B, the ends of the diameter.',
            do: [{title: 'Common mistakes'},
              {draw: [circ(), {poly: [S4.A, S4.C, S4.B], color: 'blue', fill: true}, {seg: [S4.A, S4.B], color: 'orange'}, pl(S4.A, 'A', 'w'), pl(S4.B, 'B', 'e'), pl(S4.C, 'C', 'n')]},
              {math: '\\angle CAB = 90^\\circ', id: 'w1', note: 'wrong'}, {strike: 'w1'}]},
          {say: 'The right angle is always at C, opposite the diameter.',
            do: [{draw: right(S4.A, S4.C, S4.B, 'yellow')}, {math: '\\angle ACB = 90^\\circ', id: 'w2', note: 'opposite the diameter'}]},
          {say: 'And the fact needs a diameter. This chord misses the centre, so the angle at C is not ninety degrees: here it is sixty.',
            do: [{clear: 'figure'},
              {draw: [circ(), {poly: [M8.A, M8.C, M8.B], color: 'blue', fill: true}, ...mark(M8.A, M8.C, M8.B, dg(60), 'pink'),
                pl(O, 'O', 'e'), pl(M8.A, 'A', 'sw'), pl(M8.B, 'B', 'se'), pl(M8.C, 'C', 'n')]},
              {math: '\\angle ACB \\ne 90^\\circ', id: 'w3', note: '$AB$ misses the centre'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-4.2, 4.4, -3.9, 4.1], equal: true},
        beats: [
          {say: 'To recap. A tangent meets the radius at ninety degrees.',
            do: [{title: 'Recap'},
              {draw: [circ(), {seg: [O, R9.B], color: 'orange'}, {seg: [[R, -3.5], [R, 3.5]], color: 'green'}, right(O, R9.B, [R, -1], 'yellow'), pl(O, 'O', 's')]},
              {text: 'Tangent $\\perp$ radius: $90^\\circ$'}]},
          {say: 'And the angle in a semicircle is ninety degrees.',
            do: [{draw: [{poly: [R9.A, R9.C, R9.B], color: 'blue', fill: true}, {seg: [R9.A, O], color: 'orange'}, right(R9.A, R9.C, R9.B, 'yellow'), pl(R9.C, 'C', 'nw')]},
              {text: 'Angle in a semicircle: $90^\\circ$'}]},
          {say: 'Spot the right angles first, with reasons. Then use angle sums, isosceles triangles and Pythagoras. Now try the practice questions.',
            do: [{list: ['Mark the right angles first', 'Give a reason for every step', 'Then: angle sums, isosceles triangles, Pythagoras']},
              {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
