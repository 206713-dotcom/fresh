// Angles & polygons: angles on lines and at points, parallel lines, triangle angle sum and the exterior angle,
// isosceles triangles, regular polygons, angle chasing in stars and folded paper, and clock-hand angles.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const r3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
/** Point `len` from c in direction `deg` (anticlockwise from east). */
const dir = (deg, len = 1, c = [0, 0]) => [r3(c[0] + len * Math.cos(rad(deg))), r3(c[1] + len * Math.sin(rad(deg)))];
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const dg = n => `$${tex.num(n)}^\\circ$`;
const ANCH = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
const away = (p, c) => ANCH[((Math.round(Math.atan2(p[1] - c[1], p[0] - c[0]) / (Math.PI / 4)) % 8) + 8) % 8];
/** Intersection of lines PQ and RS. */
function meet(P, Q, R, S) {
  const d1 = [Q[0] - P[0], Q[1] - P[1]], d2 = [S[0] - R[0], S[1] - R[1]];
  const t = ((R[0] - P[0]) * d2[1] - (R[1] - P[1]) * d2[0]) / (d1[0] * d2[1] - d1[1] * d2[0]);
  return [r3(P[0] + t * d1[0]), r3(P[1] + t * d1[1])];
}
const box = (pts, pad = 1) => [r3(Math.min(...pts.map(p => p[0])) - pad), r3(Math.max(...pts.map(p => p[0])) + pad),
  r3(Math.min(...pts.map(p => p[1])) - pad), r3(Math.max(...pts.map(p => p[1])) + pad)];

/** Triangle with B at the origin, C at (b, 0) and angles B and C (degrees) at those corners: [A, B, C]. */
function triAngles(b, angB, angC) {
  const angA = 180 - angB - angC;
  const AB = (b * Math.sin(rad(angC))) / Math.sin(rad(angA));
  return [dir(angB, AB), [0, 0], [b, 0]];
}

/** The smaller angle between the hands at h:m (h 0–11, m minutes). */
function clockAngle(h, m) {
  const d = Math.abs(30 * h - 5.5 * m) % 360;
  return Math.min(d, 360 - d);
}
const clockWords = (h, m) => `${h === 0 ? 12 : h}:${String(m).padStart(2, '0')}`;

/** First m > 0 (minutes after h:00) at which the minute hand is `ahead` degrees (mod 360) past the hour hand. */
function firstTime(h, aheads) {
  let best = Infinity;
  for (const D of aheads) for (let j = -2; j <= 2; j++) {
    const m = (30 * h + D + 360 * j) / 5.5;
    if (m > 1e-9 && m < best) best = m;
  }
  return best;
}
/** m = p/11 as a TeX mixed number like 21\tfrac{9}{11}. */
const elevenths = p => {
  const w = Math.floor(p / 11), f = p % 11;
  return f === 0 ? `${w}` : `${w}\\tfrac{${f / gcd(f, 11)}}{${11 / gcd(f, 11)}}`;
};

const NAMES = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['X', 'Y', 'Z']];
const POLY_NAMES = {3: 'triangle', 4: 'square', 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 12: 'dodecagon'};

// Star (five points on a circle, gaps 60, 70, 80, 76, 74 degrees): tip i = half the gap opposite it.
const STAR_GAPS = [60, 70, 80, 76, 74];
const STAR_DEG = STAR_GAPS.reduce((acc, g, i) => (acc.push(i ? acc[i - 1] + STAR_GAPS[i - 1] : 90), acc), []);
const STAR = STAR_DEG.map(d => dir(d, 3));

// Video coordinates
const SQ = {view: [-4, 4, -4, 4], equal: true};
const VA = {O: [0, -0.5], L: [-3.6, -0.5], Rr: [3.6, -0.5]};
const PAR = {a: [[-3.6, 1.2], [3.6, 1.2]], b: [[-3.6, -1.6], [3.6, -1.6]], Q: [-1.2, -1.6]};
const TRI = triAngles(2.6, 72, 72).map(p => [r3(p[0] - 1.3), r3(p[1] - 2.4)]);                  // golden triangle A, B, C
const TRI_D = (() => {                                                                          // D on AC with BD bisecting B
  const [A, B, C] = TRI, t = 1 / (1 + 1.618034);                                                // AD : DC = AB : BC = φ : 1
  return [r3(A[0] + (C[0] - A[0]) * (1 - t)), r3(A[1] + (C[1] - A[1]) * (1 - t))];
})();
const PENT = [0, 1, 2, 3, 4].map(i => dir(-90 - 36 + 72 * i, 2.2, [0, 0.2]));
const CLK = (deg, len) => dir(90 - deg, len);

export default {
  id: 'ge-angles',
  title: 'Angles & polygons',
  unit: 'geometry',
  tier: 'foundation',
  requires: [],
  contests: ['UKMT Junior', 'AMC 8', 'Kangaroo', 'UKMT Intermediate'],
  summary: 'Chase angles through lines, parallels, triangles and polygons, and solve the classic star, folded-paper and clock-hand puzzles.',

  learn: {
    intro: 'Most contest geometry starts with angle chasing: you are given two or three angles and a few facts (lines are straight, some lines are parallel, some sides are equal), and every other angle in the figure is forced. The skill is to know the handful of facts cold and to write each new angle on the diagram the moment you find it.',
    sections: [
      {
        title: 'Lines, points and parallels',
        body: [
          'Angles on a straight line add up to $180^\\circ$, and angles round a point add up to $360^\\circ$. Where two lines cross, **vertically opposite** angles are equal.',
          'When a transversal crosses two parallel lines, **corresponding** angles (an F shape) are equal, **alternate** angles (a Z shape) are equal, and **co-interior** angles (a C or U shape, between the lines on the same side) add up to $180^\\circ$.',
          'A zigzag between two parallel lines obeys a neat rule: the angles that point one way add up to the angles that point the other way. Draw an extra parallel through each corner to see why.'
        ],
        formula: '\\text{alternate} = \\text{corresponding}, \\quad \\text{co-interior} = 180^\\circ',
        tip: 'If a figure has no parallel lines where you need them, draw one. An extra line through a corner, parallel to a side, is the most useful construction in angle chasing.'
      },
      {
        title: 'Triangles and isosceles triangles',
        body: [
          'The angles of a triangle add up to $180^\\circ$. Proof: draw the line through the top corner parallel to the base; the two alternate angles it makes, with the top angle, form a straight line.',
          'The **exterior angle** of a triangle equals the sum of the two interior angles opposite it. This is the fastest tool in angle chasing: one step instead of two.',
          'In an **isosceles** triangle the angles opposite the equal sides are equal. When a problem says "an isosceles triangle has an angle of $50^\\circ$", there are two cases: $50^\\circ$ could be the apex or a base angle.'
        ],
        formula: '\\text{exterior angle} = \\text{sum of the two opposite interior angles}'
      },
      {
        title: 'Polygons',
        body: [
          'Walk round any convex polygon. At each corner you turn through the exterior angle, and after one lap you have turned once: the **exterior angles add up to $360^\\circ$**.',
          'Each interior angle is $180^\\circ$ minus its exterior angle, so the interior angles of an $n$-gon add up to $180n - 360 = (n - 2) \\times 180^\\circ$. Splitting the polygon into $n - 2$ triangles from one corner gives the same answer.',
          'In a **regular** $n$-gon every exterior angle is $\\frac{360^\\circ}{n}$. So an interior angle of $156^\\circ$ means an exterior angle of $24^\\circ$ and $n = 15$. Polygons fit round a point exactly when their angles there add up to $360^\\circ$.'
        ],
        formula: '\\text{exterior} = \\frac{360^\\circ}{n}, \\quad \\text{interior sum} = (n - 2) \\times 180^\\circ',
        tip: 'Work with exterior angles whenever you can: $\\frac{360}{n}$ is far easier than $\\frac{(n - 2)180}{n}$.'
      },
      {
        title: 'Stars and folded paper',
        body: [
          'The five tip angles of any five-pointed star add up to $180^\\circ$. Two tips combine, by the exterior angle theorem, into one angle of a small triangle; a second pair does the same; with the fifth tip that triangle has angle sum $180^\\circ$.',
          'A fold is a reflection, so the fold line makes **equal angles** with the two parts of a folded edge. If a straight strip is folded along a line at $\\theta$ to its edge, the edges now meet at $180^\\circ - 2\\theta$.'
        ]
      },
      {
        title: 'Clock hands',
        body: [
          'The minute hand turns $360^\\circ$ in 60 minutes: $6^\\circ$ per minute. The hour hand turns $30^\\circ$ in an hour: $0.5^\\circ$ per minute. At $h$:$m$ the hour hand is at $30h + 0.5m$ and the minute hand at $6m$ (degrees clockwise from 12).',
          'So the angle between them is $|30h - 5.5m|$, taking $360^\\circ$ minus this if you want the smaller angle. The minute hand gains $5.5^\\circ$ a minute, so the hands coincide every $\\frac{360}{5.5} = \\frac{720}{11}$ minutes: 11 times in 12 hours.'
        ],
        formula: '\\theta = |30h - 5.5m|',
        tip: 'The hour hand is not on the hour at 3:40. It has moved $40 \\times 0.5^\\circ = 20^\\circ$ beyond the 3.'
      }
    ],
    keyFacts: [
      {label: 'On a line; round a point', tex: '180^\\circ, \\quad 360^\\circ'},
      {label: 'Parallel lines', tex: '\\text{F, Z equal}; \\quad \\text{C adds to } 180^\\circ'},
      {label: 'Exterior angle of a triangle', tex: '\\angle ACD = \\angle A + \\angle B'},
      {label: 'Angles of an n-gon', tex: '(n - 2) \\times 180^\\circ'},
      {label: 'Regular n-gon', tex: '\\text{exterior} = \\tfrac{360^\\circ}{n}, \\quad \\text{interior} = 180^\\circ - \\tfrac{360^\\circ}{n}'},
      {label: 'Tips of a five-pointed star', tex: '\\angle A + \\angle B + \\angle C + \\angle D + \\angle E = 180^\\circ'},
      {label: 'Clock hands at h:m', tex: '|30h - 5.5m|'}
    ]
  },

  examples: [
    {
      title: 'A golden triangle',
      level: 2,
      question: 'Triangle $ABC$ has $AB = AC$ and $\\angle BAC = 36^\\circ$. The bisector of angle $ABC$ meets $AC$ at $D$. Find angle $BDC$.',
      steps: [
        {text: '$AB = AC$, so the base angles at $B$ and $C$ are equal, and the three angles add up to $180^\\circ$.', tex: '\\angle B = \\angle C = \\tfrac{1}{2}(180^\\circ - 36^\\circ) = 72^\\circ'},
        {text: '$BD$ bisects angle $B$, so it splits $72^\\circ$ into two halves.', tex: '\\angle ABD = \\angle DBC = 36^\\circ'},
        {text: 'Angle $BDC$ is an exterior angle of triangle $ABD$, so it equals the two opposite interior angles added.', tex: '\\angle BDC = \\angle BAD + \\angle ABD = 36^\\circ + 36^\\circ = 72^\\circ'},
        {text: 'Bonus: triangle $BDC$ has angles $72^\\circ$, $72^\\circ$, $36^\\circ$, the same shape as $ABC$, and triangle $ABD$ is isosceles too. This is why the pentagon and the golden ratio appear here.'}
      ],
      answer: '$\\angle BDC = 72^\\circ$'
    },
    {
      title: 'How many sides?',
      level: 1,
      question: 'Each interior angle of a regular polygon is $156^\\circ$. How many sides does it have, and how many diagonals?',
      steps: [
        {text: 'Interior and exterior angles at a corner lie on a straight line, so find the exterior angle first.', tex: '180^\\circ - 156^\\circ = 24^\\circ'},
        {text: 'The exterior angles of any polygon add up to $360^\\circ$, and here they are all equal.', tex: 'n = \\frac{360}{24} = 15'},
        {text: 'Each vertex joins to $n - 3$ others by a diagonal (not itself or its two neighbours), and each diagonal is counted from both ends.', tex: '\\frac{15 \\times 12}{2} = 90'}
      ],
      answer: '15 sides and 90 diagonals'
    },
    {
      title: 'The five-pointed star',
      level: 2,
      question: 'A five-pointed star $ACEBD$ is drawn by joining five points $A, B, C, D, E$ (in that order round a circle) with the chords $AC$, $CE$, $EB$, $BD$, $DA$. Show that its five tip angles add up to $180^\\circ$.',
      steps: [
        {text: 'Let $EB$ cross $AC$ at $X$ and $AD$ at $Y$. We will collect all five tip angles into triangle $AXY$.'},
        {text: 'Angle $AXY$ is an exterior angle of triangle $CXE$, so it equals the two opposite interior angles, which are the tips at $C$ and $E$.', tex: '\\angle AXY = \\angle C + \\angle E'},
        {text: 'In the same way angle $AYX$ is an exterior angle of triangle $BYD$.', tex: '\\angle AYX = \\angle B + \\angle D'},
        {text: 'The angles of triangle $AXY$ add up to $180^\\circ$, and they are $\\angle A$, $\\angle C + \\angle E$ and $\\angle B + \\angle D$.', tex: '\\angle A + \\angle B + \\angle C + \\angle D + \\angle E = 180^\\circ'}
      ],
      answer: 'The tips always add up to $180^\\circ$, whatever the shape of the star.'
    },
    {
      title: 'Clock hands',
      level: 1,
      question: 'What is the smaller angle between the hands of a clock at 3:40?',
      steps: [
        {text: 'Measure clockwise from 12. The minute hand moves $6^\\circ$ a minute, so after 40 minutes it is at $240^\\circ$.', tex: '6 \\times 40 = 240^\\circ'},
        {text: 'The hour hand was at $90^\\circ$ at 3:00 and moves $0.5^\\circ$ a minute, so it has crept on by $20^\\circ$.', tex: '90^\\circ + 0.5 \\times 40 = 110^\\circ'},
        {text: 'The angle between them is the difference. It is less than $180^\\circ$, so it is already the smaller angle.', tex: '240^\\circ - 110^\\circ = 130^\\circ'}
      ],
      answer: '$130^\\circ$'
    }
  ],

  mistakes: [
    {
      wrong: 'At 3:40 the hour hand points at the 3, so the angle is $240^\\circ - 90^\\circ = 150^\\circ$.',
      right: 'The hour hand moves too: at 3:40 it is at $90^\\circ + 20^\\circ = 110^\\circ$, so the angle is $130^\\circ$.',
      why: 'The hour hand travels $30^\\circ$ every hour, which is $0.5^\\circ$ every minute. Only on the hour does it point exactly at a number.'
    },
    {
      wrong: 'Co-interior angles between parallel lines are equal, so $3x + 10 = 2x - 5$.',
      right: 'Co-interior angles add up to $180^\\circ$: $(3x + 10) + (2x - 5) = 180$, so $x = 35$.',
      why: 'Only F (corresponding) and Z (alternate) angles are equal. The C shape gives a pair that fills a straight line once you slide one angle along the transversal.'
    },
    {
      wrong: 'An isosceles triangle has an angle of $50^\\circ$, so the others are $65^\\circ$ and $65^\\circ$.',
      right: 'There are two cases: $50^\\circ, 65^\\circ, 65^\\circ$ (apex $50^\\circ$) or $50^\\circ, 50^\\circ, 80^\\circ$ (base angle $50^\\circ$).',
      why: 'Unless the problem says which angle is between the equal sides, check both. Contest answers often depend on spotting the second case.'
    },
    {
      wrong: 'The interior angles of a hexagon add up to $6 \\times 180^\\circ = 1080^\\circ$.',
      right: 'They add up to $(6 - 2) \\times 180^\\circ = 720^\\circ$.',
      why: 'A hexagon splits into 4 triangles from one corner, not 6. Equivalently: $n$ straight angles at the corners, minus the $360^\\circ$ of exterior angles.'
    }
  ],

  questions: [
    {
      id: 'q-point', level: 1, calc: false,
      prompt: 'Three angles meet at a point $O$: $x^\\circ$, $2x^\\circ$ and $(3x + 60)^\\circ$. Find $x$.',
      figure: {view: [-3.2, 3.6, -3, 3], equal: true, items: [
        {seg: [[0, 0], dir(0, 3)], color: 'blue'}, {seg: [[0, 0], dir(50, 3)], color: 'blue'}, {seg: [[0, 0], dir(150, 3)], color: 'blue'},
        {angle: [dir(0, 3), [0, 0], dir(50, 3)], label: '$x^\\circ$', color: 'yellow'},
        {angle: [dir(50, 3), [0, 0], dir(150, 3)], label: '$2x^\\circ$', color: 'green'},
        {arc: [[0, 0], 0.7, 150, 360], label: '$(3x + 60)^\\circ$', anchor: 'sw', color: 'pink'},
        pt('O', [0, 0], 'n')]},
      answer: {type: 'number', value: 50},
      hint: 'What do angles round a point add up to?',
      solution: ['Angles round a point add up to $360^\\circ$: $x + 2x + (3x + 60) = 360$.', 'So $6x = 300$ and $x = 50$. Check: $50 + 100 + 210 = 360$.']
    },
    {
      id: 'q-cointerior', level: 1, calc: false,
      prompt: 'The two horizontal lines are parallel. The angles marked are $(2x - 5)^\\circ$ and $(3x + 10)^\\circ$. Find $x$.',
      figure: {view: [-3.6, 3.6, -0.9, 2.9], equal: true, items: [
        {seg: [[-3.4, 0], [3.4, 0]], color: 'white'}, {seg: [[-3.4, 2], [3.4, 2]], color: 'white'},
        {seg: [dir(65, -0.7), dir(65, 2 / Math.sin(rad(65)) + 0.7)], color: 'blue'},
        {angle: [[2, 0], [0, 0], dir(65, 1.5)], label: '$(2x - 5)^\\circ$', color: 'yellow', anchor: 'e'},
        {angle: [[3, 2], dir(65, 2 / Math.sin(rad(65))), [0, 0]], label: '$(3x + 10)^\\circ$', color: 'pink', anchor: 'e'}]},
      answer: {type: 'number', value: 35},
      hint: 'Both angles lie between the parallel lines, on the same side of the transversal.',
      solution: ['These are co-interior angles, so they add up to $180^\\circ$: $(2x - 5) + (3x + 10) = 180$.',
        '$5x + 5 = 180$, so $x = 35$. The angles are $65^\\circ$ and $115^\\circ$.']
    },
    {
      id: 'q-ext', level: 1, calc: false,
      prompt: 'In triangle $ABC$, side $BC$ is extended to $D$. Angle $BAC = 55^\\circ$ and angle $ACD = 130^\\circ$. Find angle $ABC$.',
      figure: (() => {
        const [A, B, C] = triAngles(4, 75, 50), D = [6.2, 0];
        return {view: [-0.8, 6.8, -0.8, A[1] + 0.8], equal: true, items: [
          {poly: [A, B, C], color: 'blue', fill: true}, {seg: [C, D], color: 'blue'},
          {angle: [B, A, C], label: dg(55), color: 'yellow'}, {angle: [A, C, D], label: dg(130), color: 'yellow'},
          {angle: [C, B, A], label: '$x$', color: 'pink'}, pt('A', A, 'n'), pt('B', B, 'sw'), pt('C', C, 's'), pt('D', D, 's')]};
      })(),
      answer: {type: 'number', value: 75, unit: '°'},
      hint: 'The exterior angle at $C$ equals the sum of two interior angles. Which two?',
      solution: ['The exterior angle of a triangle equals the sum of the two opposite interior angles: $\\angle ACD = \\angle A + \\angle B$.',
        'So $\\angle ABC = 130^\\circ - 55^\\circ = 75^\\circ$.']
    },
    {
      id: 'q-regular', level: 1, calc: false,
      prompt: 'Each interior angle of a regular polygon is $160^\\circ$. How many sides does it have?',
      answer: {type: 'number', value: 18},
      hint: 'Find the exterior angle first.',
      solution: ['Each exterior angle is $180^\\circ - 160^\\circ = 20^\\circ$.', 'The exterior angles add up to $360^\\circ$, so $n = 360 \\div 20 = 18$.']
    },
    {
      id: 'q-clock1', level: 1, calc: false,
      prompt: 'What is the smaller angle, in degrees, between the hour hand and the minute hand of a clock at 2:30?',
      answer: {type: 'number', value: 105, unit: '°'},
      hint: 'At 2:30 the hour hand is halfway between the 2 and the 3.',
      solution: ['The minute hand points at the 6: $180^\\circ$ from 12.', 'The hour hand is at $2 \\times 30^\\circ + 30 \\times 0.5^\\circ = 75^\\circ$.',
        'The angle between them is $180^\\circ - 75^\\circ = 105^\\circ$.']
    },
    {
      id: 'q-isos-cases', level: 2, calc: false,
      prompt: 'An isosceles triangle has one angle of $50^\\circ$. What is the sum of all the possible values of its largest angle?',
      answer: {type: 'number', value: 145, unit: '°'},
      hint: 'The $50^\\circ$ angle could be the angle between the equal sides, or one of the two equal base angles.',
      solution: ['If $50^\\circ$ is the apex, the base angles are $\\frac{180 - 50}{2} = 65^\\circ$, so the largest angle is $65^\\circ$.',
        'If $50^\\circ$ is a base angle, the angles are $50^\\circ, 50^\\circ, 80^\\circ$, so the largest is $80^\\circ$.',
        'The sum of the possible largest angles is $65 + 80 = 145$.']
    },
    {
      id: 'q-star5', level: 2, calc: false,
      prompt: 'Four of the tip angles of a five-pointed star are $30^\\circ$, $35^\\circ$, $38^\\circ$ and $40^\\circ$. Find the fifth tip angle, $x$.',
      figure: {view: [-3.8, 3.8, -3.8, 3.8], equal: true, items: [
        ...[0, 1, 2, 3, 4].map(i => ({seg: [STAR[i], STAR[(i + 2) % 5]], color: 'blue'})),
        ...[0, 1, 2, 3, 4].map(i => ({angle: [STAR[(i + 2) % 5], STAR[i], STAR[(i + 3) % 5]], label: i === 2 ? '$x$' : dg(STAR_GAPS[(i + 2) % 5] / 2), color: i === 2 ? 'pink' : 'yellow'}))]},
      answer: {type: 'number', value: 37, unit: '°'},
      hint: 'The five tip angles of any five-pointed star have a fixed sum.',
      solution: ['Using the exterior angle theorem twice, the five tips are the three angles of one triangle, so they add up to $180^\\circ$.',
        '$x = 180^\\circ - (30^\\circ + 35^\\circ + 38^\\circ + 40^\\circ) = 37^\\circ$.']
    },
    {
      id: 'q-tiling', level: 2, calc: false,
      prompt: 'A square, a regular hexagon and a regular $n$-gon fit together round a point with no gaps or overlaps. Find $n$.',
      answer: {type: 'number', value: 12},
      hint: 'The three interior angles at the point add up to $360^\\circ$.',
      solution: ['The square contributes $90^\\circ$ and the hexagon $120^\\circ$, leaving $360^\\circ - 210^\\circ = 150^\\circ$.',
        'An interior angle of $150^\\circ$ means an exterior angle of $30^\\circ$, so $n = 360 \\div 30 = 12$.']
    },
    {
      id: 'q-fold', level: 2, calc: false,
      prompt: 'A strip of paper with parallel edges is folded along the line $FT$, which makes an angle of $64^\\circ$ with the edge (the dashed lines show where the strip was before folding). Find the angle $x$ between the folded edge and the bottom edge.',
      figure: (() => {
        const F = [0, 0], T = [r3(2.4 / Math.tan(rad(64))), 2.4], F2 = dir(128, 3.2, F), T2 = dir(128, 3.2, T);
        return {view: [-4.4, 4.4, -0.8, 5.4], equal: true, items: [
          {seg: [[-4.2, 0], F], color: 'white'}, {seg: [[-4.2, 2.4], T], color: 'white'},
          {seg: [F, [4.2, 0]], color: 'muted', dashed: true}, {seg: [T, [4.2, 2.4]], color: 'muted', dashed: true},
          {poly: [F, T, T2, F2], color: 'blue', fill: true}, {seg: [F, T], color: 'orange'},
          {angle: [[2, 0], F, T], label: dg(64), color: 'yellow'}, {angle: [F2, F, [-2, 0]], label: '$x$', color: 'pink'},
          pt('F', F, 's'), pt('T', T, 'e')]};
      })(),
      answer: {type: 'number', value: 52, unit: '°'},
      hint: 'Folding is a reflection in $FT$, so the folded edge makes the same angle with $FT$ as the original edge did.',
      solution: ['The fold reflects the bottom edge in $FT$, so the folded edge also makes $64^\\circ$ with $FT$.',
        'At $F$ the angles on the straight bottom edge are $x$, $64^\\circ$ (folded edge to fold) and $64^\\circ$ (fold to the old edge): $x + 64 + 64 = 180$.',
        'So $x = 52^\\circ$.']
    },
    {
      id: 'q-pent-diag', level: 2, calc: false,
      prompt: '$ABCDE$ is a regular pentagon. The diagonals $AC$ and $BD$ meet at $X$. Find angle $AXB$.',
      figure: (() => {
        const [A, B, C, D, E] = PENT;
        return {view: [-3, 3, -2.6, 2.9], equal: true, items: [
          {poly: PENT, color: 'blue', fill: true}, {seg: [A, C], color: 'orange'}, {seg: [B, D], color: 'orange'},
          ...['A', 'B', 'C', 'D', 'E'].map((n, i) => pt(n, PENT[i], away(PENT[i], [0, 0.2]))),
          {angle: [A, meet(A, C, B, D), B], label: '$x$', color: 'pink'}]};
      })(),
      answer: {type: 'number', value: 72, unit: '°'},
      hint: 'Find the interior angle of the pentagon, then look at the isosceles triangle $ABC$.',
      solution: ['Each interior angle of a regular pentagon is $180^\\circ - 72^\\circ = 108^\\circ$.',
        'Triangle $ABC$ is isosceles ($BA = BC$), so $\\angle BCA = \\frac{180 - 108}{2} = 36^\\circ$; likewise $\\angle CBD = 36^\\circ$.',
        'In triangle $XBC$, $\\angle BXC = 180^\\circ - 36^\\circ - 36^\\circ = 108^\\circ$, so $\\angle AXB = 180^\\circ - 108^\\circ = 72^\\circ$.']
    },
    {
      id: 'q-hex-square', level: 2, calc: false,
      prompt: '$ABCDEF$ is a regular hexagon and $ABGH$ is a square drawn on the outside of side $AB$. Find angle $AHF$.',
      figure: (() => {
        const A = [0, 0], B = [2, 0], C = [3, 1.732], D = [2, 3.464], E = [0, 3.464], F = [-1, 1.732], G = [2, -2], H = [0, -2];
        return {view: [-2, 4, -2.8, 4.2], equal: true, items: [
          {poly: [A, B, C, D, E, F], color: 'blue', fill: true}, {poly: [A, B, G, H], color: 'green', fill: true}, {seg: [F, H], color: 'orange'},
          {angle: [A, H, F], label: '$x$', color: 'pink'},
          pt('A', A, 'w'), pt('B', B, 'e'), pt('C', C, 'e'), pt('D', D, 'ne'), pt('E', E, 'nw'), pt('F', F, 'w'), pt('G', G, 'se'), pt('H', H, 'sw')]};
      })(),
      answer: {type: 'number', value: 15, unit: '°'},
      hint: 'Find angle $FAH$ from the angles round $A$, then notice that $AF = AH$.',
      solution: ['Round $A$: the hexagon gives $120^\\circ$ and the square $90^\\circ$, so $\\angle FAH = 360^\\circ - 210^\\circ = 150^\\circ$.',
        '$AF$ and $AH$ are both equal to the side $AB$, so triangle $AFH$ is isosceles.',
        '$\\angle AHF = \\frac{180^\\circ - 150^\\circ}{2} = 15^\\circ$.']
    },
    {
      id: 'q-coincide', level: 2, calc: false,
      prompt: 'How many minutes after 4:00 do the hour and minute hands of a clock first point in exactly the same direction? Give your answer as a fraction.',
      answer: {type: 'number', value: 240 / 11, exact: '240/11'},
      hint: 'At 4:00 the minute hand is $120^\\circ$ behind. How fast does it catch up?',
      solution: ['At 4:00 the hour hand is at $120^\\circ$ and the minute hand at $0^\\circ$.',
        'The minute hand turns $6^\\circ$ a minute and the hour hand $0.5^\\circ$, so the gap closes at $5.5^\\circ$ a minute.',
        'It closes $120^\\circ$ after $\\frac{120}{5.5} = \\frac{240}{11} = 21\\tfrac{9}{11}$ minutes.']
    },
    {
      id: 'q-bd-bc', level: 3, calc: false,
      prompt: 'In triangle $ABC$, $AB = AC$. The point $D$ lies on $AC$ with $AD = BD = BC$. Find angle $BAC$.',
      figure: (() => {
        const [A, B, C] = TRI;
        return {view: box(TRI, 0.9), equal: true, items: [
          {poly: [A, B, C], color: 'blue', fill: true}, {seg: [B, TRI_D], color: 'orange'},
          {angle: [B, A, C], label: '$x$', color: 'pink'}, pt('A', A, 'n'), pt('B', B, 'sw'), pt('C', C, 'se'), pt('D', TRI_D, 'e')]};
      })(),
      answer: {type: 'number', value: 36, unit: '°'},
      hint: 'Call angle $BAC$ $x$. Which other angles equal $x$ or $2x$? Use the two isosceles triangles $ABD$ and $BCD$.',
      solution: ['Let $\\angle BAC = x$. $AD = BD$, so triangle $ABD$ is isosceles and $\\angle ABD = x$.',
        'Angle $BDC$ is an exterior angle of triangle $ABD$, so $\\angle BDC = 2x$. As $BD = BC$, $\\angle BCD = \\angle BDC = 2x$.',
        'As $AB = AC$, $\\angle ABC = \\angle ACB = 2x$. Then $x + 2x + 2x = 180$, so $x = 36$.']
    },
    {
      id: 'q-zigzag', level: 3, calc: false,
      prompt: 'Two rays start from $A$ with an angle of $10^\\circ$ between them. Starting at $A$, a path of equal segments $AP_1 = P_1P_2 = P_2P_3 = \\cdots$ bounces between the rays, each new point on the other ray and further from $A$ than the last point on that ray. What is the largest number of segments the path can have?',
      answer: {type: 'number', value: 9},
      hint: 'Each segment makes an isosceles triangle with the one before it. Track the base angles: $10^\\circ$, then $20^\\circ$, then …',
      solution: ['Triangle $AP_1P_2$ has $P_1A = P_1P_2$, so its base angles are $10^\\circ$. By the exterior angle theorem the next isosceles triangle $P_1P_2P_3$ has base angles $20^\\circ$, then $30^\\circ$, and so on.',
        'The segment $P_kP_{k+1}$ is the second equal side of a triangle with base angles $10k^\\circ$, which exists only while $10k < 90$, so $k \\le 8$.',
        'So the segments are $AP_1, P_1P_2, \\dots, P_8P_9$: there are $9$.']
    },
    {
      id: 'q-ap-polygon', level: 3, calc: false,
      prompt: 'The interior angles of a convex polygon form an arithmetic sequence. The smallest is $120^\\circ$ and the common difference is $5^\\circ$. How many sides does the polygon have?',
      answer: {type: 'number', value: 9},
      hint: 'Write the angle sum two ways. Then remember that a convex polygon has every angle below $180^\\circ$.',
      solution: ['With $n$ sides the angles add to $120n + 5 \\cdot \\frac{n(n - 1)}{2}$, and this must equal $180(n - 2)$.',
        'Multiplying by 2 and tidying: $n^2 - 25n + 144 = 0$, so $(n - 9)(n - 16) = 0$.',
        'For $n = 16$ the largest angle would be $120 + 15 \\times 5 = 195^\\circ$, which is not convex. So $n = 9$ (largest angle $160^\\circ$).']
    },
    {
      id: 'q-star7', level: 3, calc: false,
      prompt: 'Seven points lie on a circle. Each is joined to the two points two places away from it round the circle, making a seven-pointed star. What is the sum of the seven tip angles?',
      answer: {type: 'number', value: 540, unit: '°'},
      hint: 'Each tip angle is an angle at the circumference. Which arc does it stand on?',
      solution: ['The tip at a point is an inscribed angle standing on the arc between the two points it joins to, the arc away from the tip.',
        'That arc contains $7 - 4 = 3$ of the seven gaps between neighbouring points, and the angle is half the arc.',
        'Each gap is counted by three tips, so the sum is $\\frac{1}{2} \\times 3 \\times 360^\\circ = 540^\\circ$.']
    },
    {
      id: 'q-perp', level: 3, calc: false,
      prompt: 'Between noon and midnight, how many times are the hour and minute hands of a clock exactly at right angles?',
      answer: {type: 'number', value: 22},
      hint: 'The minute hand gains $360^\\circ$ on the hour hand 11 times in 12 hours. How often in each lap is it $90^\\circ$ ahead or behind?',
      solution: ['Relative to the hour hand, the minute hand makes $12 - 1 = 11$ full laps between noon and midnight.',
        'In each lap it is at right angles twice ($90^\\circ$ ahead and $90^\\circ$ behind), and neither noon nor midnight is such a moment.',
        'So it happens $11 \\times 2 = 22$ times.']
    }
  ],

  generators: [
    {
      // Regular polygons: exterior / interior angle from n, or n from an angle
      id: 'g-regular', level: 1,
      make(r) {
        const n = r.pick([5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72]);
        const ext = 360 / n, int = 180 - ext;
        const kind = r.pick(['int', 'ext', 'fromInt', 'fromExt', 'sum']);
        const name = POLY_NAMES[n] ? `regular ${POLY_NAMES[n]}` : `regular polygon with ${n} sides`;
        if (kind === 'int') return {calc: false, prompt: `Find the size of one interior angle of a ${name}.`, answer: {type: 'number', value: int, unit: '°'},
          hint: 'Find the exterior angle first: the exterior angles add up to $360^\\circ$.',
          solution: [`Each exterior angle is $360^\\circ \\div ${n} = ${ext}^\\circ$.`, `Each interior angle is $180^\\circ - ${ext}^\\circ = ${int}^\\circ$.`]};
        if (kind === 'ext') return {calc: false, prompt: `Find the size of one exterior angle of a ${name}.`, answer: {type: 'number', value: ext, unit: '°'},
          hint: 'What do the exterior angles of any polygon add up to?', solution: [`The ${n} equal exterior angles add up to $360^\\circ$, so each is $360^\\circ \\div ${n} = ${ext}^\\circ$.`]};
        if (kind === 'fromInt') return {calc: false, prompt: `Each interior angle of a regular polygon is $${int}^\\circ$. How many sides does it have?`, answer: {type: 'number', value: n},
          hint: 'Turn the interior angle into an exterior angle.', solution: [`Each exterior angle is $180^\\circ - ${int}^\\circ = ${ext}^\\circ$.`, `$n = 360 \\div ${ext} = ${n}$`]};
        if (kind === 'fromExt') return {calc: false, prompt: `Each exterior angle of a regular polygon is $${ext}^\\circ$. What is the sum of its interior angles?`, answer: {type: 'number', value: 180 * (n - 2), unit: '°'},
          hint: 'Find the number of sides first.', solution: [`$n = 360 \\div ${ext} = ${n}$.`, `The interior angles add up to $(${n} - 2) \\times 180^\\circ = ${180 * (n - 2)}^\\circ$.`]};
        return {calc: false, prompt: `The interior angles of a convex polygon add up to $${tex.num(180 * (n - 2))}^\\circ$. How many diagonals does it have?`, answer: {type: 'number', value: n * (n - 3) / 2},
          hint: 'Find the number of sides from $(n - 2) \\times 180$. Then count diagonals from each vertex.',
          solution: [`$(n - 2) \\times 180 = ${180 * (n - 2)}$ gives $n = ${n}$.`, `Each vertex has $n - 3 = ${n - 3}$ diagonals, and each diagonal has two ends: $\\frac{${n} \\times ${n - 3}}{2} = ${n * (n - 3) / 2}$.`]};
      }
    },
    {
      // Exterior angle of a triangle, with a figure
      id: 'g-exterior', level: 1,
      make(r) {
        const a = r.int(25, 85), b = r.int(25, Math.min(85, 160 - a));
        const e = a + b;
        const [A, B, C] = r.pick(NAMES), D = r.pick(['D', 'E', 'T', 'S'].filter(l => ![A, B, C].includes(l)));
        const [pA, pB, pC] = triAngles(4, b, 180 - e), pD = [6.2, 0];
        const ask = r.pick(['ext', 'B', 'A']);
        const val = {ext: e, B: b, A: a}[ask];
        const given = ask === 'ext' ? `angle $${B}${A}${C} = ${a}^\\circ$ and angle $${A}${B}${C} = ${b}^\\circ$`
          : ask === 'B' ? `angle $${B}${A}${C} = ${a}^\\circ$ and angle $${A}${C}${D} = ${e}^\\circ$` : `angle $${A}${B}${C} = ${b}^\\circ$ and angle $${A}${C}${D} = ${e}^\\circ$`;
        const target = {ext: `${A}${C}${D}`, B: `${A}${B}${C}`, A: `${B}${A}${C}`}[ask];
        return {
          calc: false,
          prompt: `In triangle $${A}${B}${C}$, side $${B}${C}$ is extended to $${D}$. Given ${given}, find angle $${target}$.`,
          figure: {view: [-0.8, 6.8, -0.8, Math.max(pA[1], 2) + 0.8], equal: true, items: [
            {poly: [pA, pB, pC], color: 'blue', fill: true}, {seg: [pC, pD], color: 'blue'},
            {angle: [pB, pA, pC], label: ask === 'A' ? '$x$' : dg(a), color: ask === 'A' ? 'pink' : 'yellow'},
            {angle: [pC, pB, pA], label: ask === 'B' ? '$x$' : dg(b), color: ask === 'B' ? 'pink' : 'yellow'},
            {angle: [pA, pC, pD], label: ask === 'ext' ? '$x$' : dg(e), color: ask === 'ext' ? 'pink' : 'yellow'},
            pt(A, pA, 'n'), pt(B, pB, 'sw'), pt(C, pC, 's'), pt(D, pD, 's')]},
          answer: {type: 'number', value: val, unit: '°'},
          hint: `The exterior angle $${A}${C}${D}$ equals the sum of the two interior angles opposite it.`,
          solution: [`Exterior angle theorem: $\\angle ${A}${C}${D} = \\angle ${B}${A}${C} + \\angle ${A}${B}${C}$.`,
            ask === 'ext' ? `$\\angle ${target} = ${a}^\\circ + ${b}^\\circ = ${e}^\\circ$` : `$\\angle ${target} = ${e}^\\circ - ${ask === 'B' ? a : b}^\\circ = ${val}^\\circ$`]
        };
      }
    },
    {
      // Clock-hand angles at a given time
      id: 'g-clock', level: 1,
      make(r) {
        const h = r.int(1, 11), m = r.pick([5, 10, 15, 20, 25, 35, 40, 45, 50, 55, 12, 18, 24, 36, 42, 48]);
        const hour = 30 * h + 0.5 * m, minute = 6 * m, d = Math.abs(hour - minute), ans = clockAngle(h, m);
        return {
          calc: false,
          prompt: `What is the smaller angle between the hour hand and the minute hand of a clock at ${clockWords(h, m)}?`,
          answer: {type: 'number', value: ans, unit: '°'},
          hint: 'The hour hand moves $0.5^\\circ$ every minute, so it is not exactly on the hour.',
          solution: [`Minute hand: $6 \\times ${m} = ${minute}^\\circ$ from 12. Hour hand: $30 \\times ${h} + 0.5 \\times ${m} = ${tex.num(hour)}^\\circ$.`,
            `The difference is $${tex.num(d)}^\\circ$${d > 180 ? `, and the smaller angle is $360^\\circ - ${tex.num(d)}^\\circ = ${tex.num(ans)}^\\circ$` : ''}.`]
        };
      }
    },
    {
      // Parallel lines with algebraic angles: equal pairs or co-interior pairs
      id: 'g-parallel', level: 2,
      make(r) {
        const t = r.pick([50, 55, 60, 65, 70, 75, 80, 105, 110, 115, 120, 125, 130]);   // angle at the bottom crossing (right, above)
        const x = r.int(8, 30);
        const kind = r.pick(['corr', 'alt', 'co']);
        const m1 = r.int(2, 5);
        const c1 = t - m1 * x;
        const other = kind === 'co' ? 180 - t : t;
        let m2 = r.int(1, 4);
        if (m2 === m1) m2 = m1 === 1 ? 2 : m1 - 1;
        const c2 = other - m2 * x;
        const lin = (m, c) => `${m === 1 ? '' : m}x${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}`;
        const ex = (m, c) => (c ? `(${lin(m, c)})^\\circ` : `${lin(m, c)}^\\circ`);
        const L = 2 / Math.sin(rad(t)), Bt = [0, 0], Tp = dir(t, L);
        const right = p => [p[0] + 2, p[1]], left = p => [p[0] - 2, p[1]];
        const down = dir(t + 180, 1.5, Tp);
        // second angle: corresponding (at the top crossing, right, above), alternate (top, left, below) or co-interior (top, right, below)
        const second = kind === 'corr' ? [right(Tp), Tp, dir(t, 1.2, Tp)] : kind === 'alt' ? [left(Tp), Tp, down] : [right(Tp), Tp, down];
        const name = {corr: 'corresponding', alt: 'alternate', co: 'co-interior'}[kind];
        return {
          calc: false,
          prompt: `The two horizontal lines are parallel. The marked angles are $${ex(m1, c1)}$ and $${ex(m2, c2)}$. Find the size of the angle $${ex(m1, c1)}$.`,
          figure: {view: [-3.6, 3.6, -0.9, 3.6], equal: true, items: [
            {seg: [[-3.4, 0], [3.4, 0]], color: 'white'}, {seg: [[-3.4, 2], [3.4, 2]], color: 'white'},
            {seg: [dir(t, -0.7), dir(t, L + 0.9)], color: 'blue'},
            {angle: [[2, 0], Bt, dir(t, 1.2)], label: `$${ex(m1, c1)}$`, color: 'yellow', anchor: t < 90 ? 'e' : 'ne'},
            {angle: second, label: `$${ex(m2, c2)}$`, color: 'pink', anchor: kind === 'alt' ? 'w' : 'e'}]},
          answer: {type: 'number', value: t, unit: '°'},
          hint: `What kind of pair are these: corresponding, alternate or co-interior? ${kind === 'co' ? 'Do they add up to something, or are they equal?' : ''}`.trim(),
          solution: [kind === 'co' ? `The angles are co-interior, so they add up to $180^\\circ$: $${lin(m1 + m2, c1 + c2)} = 180$, giving $x = ${x}$.`
            : `The angles are ${name}, so they are equal: $${lin(m1, c1)} = ${lin(m2, c2)}$, giving $x = ${x}$.`,
          `The angle is $${m1} \\times ${x}${c1 ? ` ${c1 < 0 ? '-' : '+'} ${Math.abs(c1)}` : ''} = ${t}^\\circ$.`]
        };
      }
    },
    {
      // All but one interior angle of a convex polygon: find the missing one
      id: 'g-missing', level: 2,
      make(r) {
        const n = r.int(5, 16), miss = r.int(40, 175);
        const S = 180 * (n - 2) - miss;
        const story = r.pick([
          `Mia adds up all but one of the interior angles of a convex polygon and gets $${tex.num(S)}^\\circ$. What is the missing angle?`,
          `The interior angles of a convex polygon, all except one, add up to $${tex.num(S)}^\\circ$. Find the remaining angle.`,
          `A surveyor measures every interior angle but one of a convex field shaped like a polygon. The angles measured add up to $${tex.num(S)}^\\circ$. What is the last angle?`]);
        return {
          calc: false, prompt: story,
          answer: {type: 'number', value: miss, unit: '°'},
          hint: 'The full angle sum is a multiple of $180^\\circ$, and the missing angle is between $0^\\circ$ and $180^\\circ$.',
          solution: [`The full sum $(n - 2) \\times 180$ is the first multiple of $180$ above $${S}$, which is $${180 * (n - 2)}$ (so $n = ${n}$).`,
            `The missing angle is $${180 * (n - 2)}^\\circ - ${S}^\\circ = ${miss}^\\circ$, which is less than $180^\\circ$ as it must be.`]
        };
      }
    },
    {
      // Isosceles triangle with an angle bisector: exterior angle at D
      id: 'g-bisector', level: 2,
      make(r) {
        const a = 4 * r.int(4, 30);                 // apex angle, a multiple of 4
        const b = (180 - a) / 2, half = b / 2;
        const ask = r.pick(['BDC', 'ADB']);
        const bdc = a + half, adb = 180 - bdc;
        const [A, B, C] = r.pick(NAMES), D = r.pick(['D', 'E', 'T', 'S'].filter(l => ![A, B, C].includes(l)));
        const [pA, pB, pC] = triAngles(4, b, b);
        const ab = Math.hypot(pA[0] - pB[0], pA[1] - pB[1]), t = ab / (ab + 4);         // AD : DC = AB : BC
        const pD = [r3(pA[0] + (pC[0] - pA[0]) * t), r3(pA[1] + (pC[1] - pA[1]) * t)];
        return {
          calc: false,
          prompt: `Triangle $${A}${B}${C}$ has $${A}${B} = ${A}${C}$ and angle $${B}${A}${C} = ${a}^\\circ$. The bisector of angle $${A}${B}${C}$ meets $${A}${C}$ at $${D}$. Find angle $${ask === 'BDC' ? `${B}${D}${C}` : `${A}${D}${B}`}$.`,
          figure: {view: box([pA, pB, pC], 0.8), equal: true, items: [
            {poly: [pA, pB, pC], color: 'blue', fill: true}, {seg: [pB, pD], color: 'orange'},
            {angle: [pB, pA, pC], label: dg(a), color: 'yellow'},
            {angle: ask === 'BDC' ? [pB, pD, pC] : [pA, pD, pB], label: '$x$', color: 'pink'},
            pt(A, pA, 'n'), pt(B, pB, 'sw'), pt(C, pC, 'se'), pt(D, pD, 'e')]},
          answer: {type: 'number', value: ask === 'BDC' ? bdc : adb, unit: '°'},
          hint: `Find the base angles first, halve one, then use the exterior angle of triangle $${A}${B}${D}$.`,
          solution: [`The base angles are $\\frac{180 - ${a}}{2} = ${b}^\\circ$, so $\\angle ${A}${B}${D} = ${tex.num(half)}^\\circ$.`,
            `$\\angle ${B}${D}${C}$ is an exterior angle of triangle $${A}${B}${D}$: $${a}^\\circ + ${tex.num(half)}^\\circ = ${tex.num(bdc)}^\\circ$.`,
            ...(ask === 'ADB' ? [`So $\\angle ${A}${D}${B} = 180^\\circ - ${tex.num(bdc)}^\\circ = ${tex.num(adb)}^\\circ$.`] : [])]
        };
      }
    },
    {
      // Regular star polygons {n/k}: tip sum 180(n - 2k), each tip 180(n - 2k)/n
      id: 'g-star', level: 3,
      make(r) {
        const opts = [];
        for (let n = 5; n <= 15; n++) for (let k = 2; 2 * k < n; k++) if (gcd(n, k) === 1) opts.push([n, k]);
        const [n, k] = r.pick(opts);
        const sum = 180 * (n - 2 * k);
        const each = r.chance(0.5);
        const ord = k === 2 ? 'two' : k === 3 ? 'three' : k === 4 ? 'four' : k === 5 ? 'five' : k === 6 ? 'six' : k === 7 ? 'seven' : `${k}`;
        return {
          calc: false,
          prompt: `${n} points are equally spaced round a circle. Each point is joined to the two points ${ord} places away from it, making a star with ${n} tips. ${each ? `What is the size of each tip angle?${sum % n ? ' Give your answer as an exact fraction of a degree.' : ''}` : 'What is the sum of the tip angles?'}`,
          answer: each ? {type: 'number', value: sum / n, exact: true} : {type: 'number', value: sum, unit: '°'},
          hint: 'Each tip is an angle at the circumference. How many of the gaps between neighbouring points lie on the arc it stands on?',
          solution: [`The tip at a point stands on the arc between the two points it is joined to, away from the tip. That arc covers $${n} - 2 \\times ${k} = ${n - 2 * k}$ ${n - 2 * k === 1 ? 'gap' : 'gaps'} of $\\frac{360^\\circ}{${n}}$.`,
            `An angle at the circumference is half its arc, so each tip is $\\frac{1}{2} \\times ${n - 2 * k} \\times \\frac{360^\\circ}{${n}} = ${tex.frac(sum, n)}^\\circ$.`,
            each ? `Each tip angle is $${tex.frac(sum, n)}^\\circ$.` : `The sum is $${n} \\times ${tex.frac(sum, n)}^\\circ = ${sum}^\\circ$.`]
        };
      }
    },
    {
      // Clock hands: first time after h:00 when they coincide, are opposite or are at right angles
      id: 'g-clock-time', level: 3,
      make(r) {
        const kind = r.pick(['same', 'opposite', 'right']);
        const allowed = {same: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10], opposite: [1, 2, 3, 4, 7, 8, 9, 10, 11], right: [1, 2, 4, 5, 6, 7, 8, 10, 11]}[kind];
        const h = r.pick(allowed);
        const aheads = {same: [0], opposite: [180], right: [90, 270]}[kind];
        const m = firstTime(h, aheads), p = Math.round(m * 11);
        const what = {same: 'point in exactly the same direction', opposite: 'point in exactly opposite directions', right: 'make a right angle'}[kind];
        return {
          calc: false,
          prompt: `How many minutes after ${h}:00 do the hands of a clock first ${what}? Give your answer as a fraction or mixed number.`,
          answer: {type: 'number', value: p / 11, exact: `${p}/11`},
          hint: 'The minute hand gains $5.5^\\circ$ on the hour hand every minute. How far must it gain?',
          solution: [`At ${h}:00 the minute hand is $${30 * h}^\\circ$ behind the hour hand, and it gains $5.5^\\circ$ per minute.`,
            `To ${what} for the first time it must gain $${tex.num(p / 2)}^\\circ$${kind === 'same' ? '' : kind === 'opposite' ? ', ending $180^\\circ$ from the hour hand' : ', ending $90^\\circ$ from the hour hand'}.`,
            `Time: $\\frac{${tex.num(p / 2)}}{5.5} = \\frac{${p}}{11} = ${elevenths(p)}$ minutes.`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Angles that must add up',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Angle chasing starts with three facts you already know. Here is a straight line, and a ray from a point on it.',
            do: [{title: 'Angles & polygons'},
              {draw: [{seg: [VA.L, VA.Rr], color: 'white'}, {seg: [VA.O, dir(50, 3, VA.O)], id: 'ray', color: 'blue'}, pt('O', VA.O, 's')]},
              {draw: [{angle: [VA.Rr, VA.O, dir(50, 3, VA.O)], id: 'a1', label: '$a$', color: 'yellow'}, {angle: [dir(50, 3, VA.O), VA.O, VA.L], id: 'a2', label: '$b$', color: 'pink'}]}]},
          {say: 'Swing the ray round. The two angles change, but together they always make a straight line: one hundred and eighty degrees.',
            do: [...[88, 125].flatMap((d, i) => [{animate: {id: 'ray', to: {seg: [VA.O, dir(d, 3, VA.O)]}, dur: 1}, at: i},
                {animate: {id: 'a1', to: {angle: [VA.Rr, VA.O, dir(d, 3, VA.O)]}, dur: 1}, at: i},
                {animate: {id: 'a2', to: {angle: [dir(d, 3, VA.O), VA.O, VA.L]}, dur: 1}, at: i}]),
              {math: '\\cyellow{a} + \\cpink{b} = 180^\\circ', id: 'm1', note: 'on a straight line'}]},
          {say: 'All the way round a point, the angles make a full turn, three hundred and sixty degrees.',
            do: [{math: '\\text{round a point: } 360^\\circ', id: 'm2'}]},
          {say: 'And where two straight lines cross, the vertically opposite angles are equal, because each one makes a straight line with the same neighbour.',
            do: [{draw: [{seg: [dir(125, 3, VA.O), dir(305, 2.6, VA.O)], color: 'blue', dashed: true}]},
              {math: '\\text{vertically opposite angles are equal}', id: 'm3'}]}
        ]
      },
      {
        chapter: 'Parallel lines',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Now two parallel lines, crossed by a third line called a transversal.',
            do: [{title: 'Parallel lines'},
              {draw: [{seg: PAR.a, color: 'white'}, {seg: PAR.b, color: 'white'}, {seg: [dir(62, -1, PAR.Q), dir(62, 5.2, PAR.Q)], color: 'blue'}]}]},
          {say: 'Corresponding angles, in an F shape, are equal. Sixty two degrees at the bottom, sixty two at the top.',
            do: [{draw: [{angle: [[3, -1.6], PAR.Q, dir(62, 1, PAR.Q)], label: '$62^\\circ$', color: 'yellow', id: 'c1'},
              {angle: [[3, 1.2], dir(62, 2.8 / Math.sin(rad(62)), PAR.Q), dir(62, 4, PAR.Q)], label: '$62^\\circ$', color: 'yellow', id: 'c2'}]},
              {math: '\\text{corresponding (F): equal}', id: 'p1'}]},
          {say: 'Alternate angles, in a Z shape, are equal too.',
            do: [{draw: {angle: [[-3, 1.2], dir(62, 2.8 / Math.sin(rad(62)), PAR.Q), PAR.Q], label: '$62^\\circ$', color: 'green'}},
              {math: '\\text{alternate (Z): equal}', id: 'p2'}]},
          {say: 'But co-interior angles, inside the lines on the same side, add up to one hundred and eighty. Here, sixty two and one hundred and eighteen.',
            do: [{draw: {angle: [[3, 1.2], dir(62, 2.8 / Math.sin(rad(62)), PAR.Q), PAR.Q], label: '$118^\\circ$', color: 'pink'}},
              {math: '\\text{co-interior (C): } 62^\\circ + 118^\\circ = 180^\\circ', id: 'p3'}, {box: 'p3'}]},
          {say: 'The trick to remember: if there is no parallel line where you need one, draw one yourself.',
            do: [{text: 'Stuck? **Draw a parallel line** through a corner.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Triangles',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Why do the angles of a triangle add up to one hundred and eighty? Draw the line through the top corner, parallel to the base.',
            do: [{title: 'Triangles'},
              {draw: [{poly: [[-2.5, -2], [2.5, -2], [0.6, 1.6]], color: 'blue', fill: true}, {seg: [[-3.6, 1.6], [3.6, 1.6]], color: 'muted', dashed: true}]}]},
          {say: 'The two alternate angles copy the base angles up to the top, and the three angles there make a straight line.',
            do: [{draw: [{angle: [[2.5, -2], [-2.5, -2], [0.6, 1.6]], label: '$p$', color: 'yellow'}, {angle: [[0.6, 1.6], [2.5, -2], [-2.5, -2]], label: '$q$', color: 'pink'},
              {angle: [[-3.6, 1.6], [0.6, 1.6], [-2.5, -2]], label: '$p$', color: 'yellow'}, {angle: [[2.5, -2], [0.6, 1.6], [3.6, 1.6]], label: '$q$', color: 'pink'}]},
              {math: 'p + q + r = 180^\\circ', id: 't1'}]},
          {say: 'The same picture gives the exterior angle theorem. The outside angle at a corner equals the two inside angles opposite it.',
            do: [{math: '\\text{exterior angle} = p + q', id: 't2'}, {box: 't2'}]},
          {say: 'Now a contest classic. A B equals A C, and angle A is thirty six degrees. B D bisects angle B. Find angle B D C.',
            do: [{clear: 'all'}, {title: 'A golden triangle'},
              {draw: [{poly: TRI, color: 'blue', fill: true}, pt('A', TRI[0], 'n'), pt('B', TRI[1], 'sw'), pt('C', TRI[2], 'se'),
                {angle: [TRI[1], TRI[0], TRI[2]], label: '$36^\\circ$', color: 'yellow'}, {seg: [TRI[1], TRI_D], color: 'orange'}, pt('D', TRI_D, 'e')]}]},
          {say: 'The base angles are equal, so each is seventy two. Halving angle B gives thirty six.',
            do: [{draw: [{angle: [TRI[0], TRI[2], TRI[1]], label: '$72^\\circ$', color: 'green'}, {angle: [TRI[0], TRI[1], TRI_D], label: '$36^\\circ$', color: 'pink'}]},
              {math: '\\angle B = \\angle C = 72^\\circ, \\quad \\angle ABD = 36^\\circ', id: 'g1'}]},
          {say: 'Angle B D C is an exterior angle of triangle A B D. So it is thirty six plus thirty six, which is seventy two.',
            do: [{draw: {angle: [TRI[1], TRI_D, TRI[2]], label: '$72^\\circ$', color: 'pink'}},
              {math: '\\angle BDC = 36^\\circ + 36^\\circ = 72^\\circ', id: 'g2'}, {box: 'g2'}]}
        ]
      },
      {
        chapter: 'Polygons',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Walk round a pentagon. At each corner you turn through the exterior angle.',
            do: [{title: 'Polygons'},
              {draw: [{poly: PENT, color: 'blue', fill: true},
                ...PENT.map((p, i) => { const q = PENT[(i + 1) % 5], v = [q[0] - p[0], q[1] - p[1]]; return {seg: [q, [r3(q[0] + 0.45 * v[0]), r3(q[1] + 0.45 * v[1])]], color: 'muted', dashed: true}; })]}]},
          {say: 'After one lap you face the way you started, so you have turned exactly once. The exterior angles always add up to three hundred and sixty.',
            do: [{math: '\\text{exterior angles: } 360^\\circ', id: 'e1'}, {box: 'e1'}]},
          {say: 'Each interior angle is one hundred and eighty minus its exterior angle. So the interior angles add up to n minus 2 times one hundred and eighty.',
            do: [{math: '\\text{interior sum} = 180n - 360 = (n - 2) \\times 180^\\circ', id: 'e2'}]},
          {say: 'In a regular polygon, each exterior angle is three hundred and sixty divided by n. For a pentagon, seventy two, so each interior angle is one hundred and eight.',
            do: [{table: [['$n$', '$5$', '$6$', '$8$', '$12$'], ['exterior', '$72^\\circ$', '$60^\\circ$', '$45^\\circ$', '$30^\\circ$'], ['interior', '$108^\\circ$', '$120^\\circ$', '$135^\\circ$', '$150^\\circ$']], id: 'tb'}]},
          {say: 'Your turn. A square, a regular hexagon and a regular n-gon fit round a point. Find n.',
            do: [{try: 'Square + hexagon + regular $n$-gon fill $360^\\circ$. Find $n$.', seconds: 8}]},
          {say: 'Ninety plus one hundred and twenty leaves one hundred and fifty. That interior angle has exterior angle thirty, so n is twelve.',
            do: [{answer: '$360 - 90 - 120 = 150^\\circ$, exterior $30^\\circ$, so $n = 12$'}]}
        ]
      },
      {
        chapter: 'The star',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Here is a five pointed star, drawn by joining five points on a circle. What do its five tip angles add up to?',
            do: [{title: 'The five-pointed star'},
              {draw: [0, 1, 2, 3, 4].map(i => ({seg: [STAR[i], STAR[(i + 2) % 5]], color: 'blue'}))},
              {draw: [0, 1, 2, 3, 4].map(i => ({angle: [STAR[(i + 2) % 5], STAR[i], STAR[(i + 3) % 5]], color: 'yellow', id: `tip${i}`}))}]},
          {say: 'Look at one small triangle near a tip. Its outside angle equals the two tip angles opposite it, by the exterior angle theorem.',
            do: [{highlight: 'tip2'}, {highlight: 'tip4'},
              {text: 'Exterior angle theorem: two tips combine into **one** angle.'}]},
          {say: 'Do the same on the other side. Now the remaining tip and these two combined angles are the three angles of one triangle.',
            do: [{highlight: 'tip0'}, {highlight: 'tip3'},
              {math: '\\angle A + (\\angle C + \\angle E) + (\\angle B + \\angle D) = 180^\\circ', id: 's1'}]},
          {say: 'So the five tips always add up to one hundred and eighty degrees, however lopsided the star is.',
            do: [{math: '\\text{tips of a star} = 180^\\circ', id: 's2'}, {box: 's2'}]},
          {say: 'Folded paper works the same way. A fold is a reflection, so the fold line makes equal angles with the two parts of the edge.',
            do: [{text: 'A fold is a **reflection**: equal angles either side of the fold.'}, {math: 'x = 180^\\circ - 2\\theta', id: 's3'}]}
        ]
      },
      {
        chapter: 'Clock hands',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'The minute hand turns six degrees every minute. The hour hand turns thirty degrees an hour, which is half a degree a minute.',
            do: [{title: 'Clock hands'},
              {draw: [{circle: [[0, 0], 3.2], color: 'white'}, ...Array.from({length: 12}, (_, i) => ({seg: [CLK(30 * i, 2.85), CLK(30 * i, 3.2)], color: 'muted'})),
                {seg: [[0, 0], CLK(90, 1.8)], id: 'hh', color: 'orange'}, {seg: [[0, 0], CLK(0, 2.7)], id: 'mh', color: 'blue'}, {point: [0, 0], color: 'white'}]},
              {math: '\\text{minute: } 6^\\circ/\\text{min}, \\quad \\text{hour: } 0.5^\\circ/\\text{min}', id: 'k1'}]},
          {say: 'Run the clock from three o clock to three forty. Watch the hour hand creep past the three.',
            do: [...[60, 120, 180, 240].map((d, i) => ({animate: {id: 'mh', to: {seg: [[0, 0], CLK(d, 2.7)]}, dur: 0.7}, at: 0.7 * i})),
              {animate: {id: 'hh', to: {seg: [[0, 0], CLK(110, 1.8)]}, dur: 2.8}, at: 0}]},
          {say: 'At h hours and m minutes, the hour hand is at thirty h plus half m, and the minute hand at six m. The angle is the difference.',
            do: [{math: '\\theta = |30h + 0.5m - 6m| = |30h - 5.5m|', id: 'k2'}, {box: 'k2'}]},
          {say: 'Your turn. Use the formula to find the angle at three forty.',
            do: [{try: 'Find the angle between the hands at 3:40.', seconds: 7}]},
          {say: 'Thirty times three is ninety. Five and a half times forty is two hundred and twenty. The difference is one hundred and thirty degrees.',
            do: [{answer: '$|90 - 220| = 130^\\circ$'}]},
          {say: 'The minute hand gains five and a half degrees a minute, so after four o clock the hands meet when it has gained one hundred and twenty: two hundred and forty elevenths of a minute.',
            do: [{math: 't = \\frac{120}{5.5} = \\frac{240}{11} \\text{ min}', id: 'k3'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, co-interior angles are not equal. They add up to one hundred and eighty.',
            do: [{title: 'Common traps'}, {math: '\\text{co-interior: } (3x + 10) + (2x - 5) = 180', id: 'x1'}]},
          {say: 'Second, an isosceles triangle with a fifty degree angle has two possible shapes. Check both cases.',
            do: [{math: '50, 65, 65 \\quad \\text{or} \\quad 50, 50, 80', id: 'x2'}]},
          {say: 'Third, a hexagon has angle sum seven hundred and twenty, not six times one hundred and eighty. Use n minus 2.',
            do: [{math: '6 \\times 180^\\circ = 1080^\\circ', id: 'x3'}, {strike: 'x3'}, {math: '(6 - 2) \\times 180^\\circ = 720^\\circ', id: 'x4'}, {box: 'x4'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Straight line one hundred and eighty, round a point three hundred and sixty, and with parallel lines F and Z angles are equal while C angles add to one hundred and eighty.',
            do: [{title: 'Recap'}, {list: ['Line $180^\\circ$, point $360^\\circ$', 'F, Z equal; C adds to $180^\\circ$']}]},
          {say: 'In a triangle the exterior angle is the sum of the two opposite angles. Polygon exterior angles add to three hundred and sixty.',
            do: [{list: ['Exterior angle $=$ sum of opposite interior angles', 'Polygon exterior angles: $360^\\circ$; regular: $\\frac{360^\\circ}{n}$']}]},
          {say: 'Star tips add to one hundred and eighty, folds are reflections, and clock hands are thirty h minus five and a half m apart. Now try the practice questions.',
            do: [{list: ['Star tips: $180^\\circ$; folds reflect', 'Clock: $|30h - 5.5m|$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
