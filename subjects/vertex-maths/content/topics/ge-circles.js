// Circle theorems & power of a point: angle at the centre, same segment, cyclic quadrilaterals, tangents (radius,
// equal lengths, alternate segment), intersecting chords, secants and tangents (power of a point), and the
// incircle and circumcircle of a right triangle.
import {tex, factors} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const R = 3;
const r3 = x => Math.round(x * 1000) / 1000;
const rad = d => (d * Math.PI) / 180;
const P = (deg, r = R, c = [0, 0]) => [r3(c[0] + r * Math.cos(rad(deg))), r3(c[1] + r * Math.sin(rad(deg)))];
const ANCH = ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'];
const away = deg => ANCH[Math.round((((deg % 360) + 360) % 360) / 45) % 8];
const awayFrom = p => away((Math.atan2(p[1], p[0]) * 180) / Math.PI);
const lab = n => `$${tex.num(n)}^\\circ$`;
const pt = (name, p, anchor, color = 'white') => ({point: p, label: `$${name}$`, anchor, color});
const mid = (A, B) => [r3((A[0] + B[0]) / 2), r3((A[1] + B[1]) / 2)];
/** End of the tangent at the circle point `deg`, `len` along it (positive = anticlockwise direction). */
const tanEnd = (deg, len) => [r3(R * Math.cos(rad(deg)) - len * Math.sin(rad(deg))), r3(R * Math.sin(rad(deg)) + len * Math.cos(rad(deg)))];
/** k√m with m square-free, from n = k²m: [k, m]. */
function surd(n) { let k = 1; for (let d = 2; d * d <= n; d++) while (n % (d * d) === 0) { n /= d * d; k *= d; } return [k, n]; }
const surdTex = n => { const [k, m] = surd(n); return m === 1 ? `${k}` : `${k === 1 ? '' : k}\\sqrt{${m}}`; };
const surdPlain = n => { const [k, m] = surd(n); return m === 1 ? `${k}` : `${k === 1 ? '' : k}sqrt(${m})`; };

/** Circle figure about the origin: pts {name: degrees | [x, y]}, lines [p, q, colour, dashed], right [p, v, q], angles [p, v, q, label, colour]. */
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

/** A chord through the inside point (px, 0) with the two pieces t1 and t2 (drawing units, t1·t2 = R² − px²). */
function chordAt(px, t1, t2, up = 1) {
  const c = (t2 - t1) / (2 * px), s = up * Math.sqrt(Math.max(0, 1 - c * c));
  return [[r3(px + t1 * c), r3(t1 * s)], [r3(px - t2 * c), r3(-t2 * s)]];
}
/** Figure of two chords AB and CD crossing at X with XA = a, XB = b, XC = c, XD = d (ab = cd), or null. */
function chordsFig(a, b, c, d, labels) {
  const N = a * b, D = Math.max(Math.abs(a - b), Math.abs(c - d));
  for (const px of [1.2, 1.6, 2, 2.4, 2.7]) {
    const s = Math.sqrt((R * R - px * px) / N);
    if (D * s > 2 * px * 0.98) continue;
    const [A, B] = chordAt(px, a * s, b * s, 1), [C, Dd] = chordAt(px, c * s, d * s, -1), X = [px, 0];
    return {view: [-4.1, 4.1, -4.1, 4.1], equal: true, items: [{circle: [[0, 0], R], color: 'white'}, {seg: [A, B], color: 'blue'}, {seg: [C, Dd], color: 'green'},
      {label: mid(A, X), text: labels[0], color: labels[0] === '$x$' ? 'pink' : 'white'}, {label: mid(X, B), text: labels[1], color: labels[1] === '$x$' ? 'pink' : 'white'},
      {label: mid(C, X), text: labels[2], color: labels[2] === '$x$' ? 'pink' : 'white'}, {label: mid(X, Dd), text: labels[3], color: labels[3] === '$x$' ? 'pink' : 'white'},
      pt('A', A, awayFrom(A)), pt('B', B, awayFrom(B)), pt('C', C, awayFrom(C)), pt('D', Dd, awayFrom(Dd)), pt('X', X, 'e')]};
  }
  return null;
}
/** Points A, B on the secant from the outside point (d, 0) with PA = a, PB = b (drawing units, ab = d² − R²). */
function secantAt(d, a, b, up = 1) {
  const c = -(a + b) / (2 * d), s = up * Math.sqrt(Math.max(0, 1 - c * c));
  return [[r3(d + a * c), r3(a * s)], [r3(d + b * c), r3(b * s)]];
}
/** Figure: from P outside, secant P-A-B (PA = a, PB = b) and either a tangent PT (t) or a second secant P-C-D. */
function secantFig(a, b, second, labels) {
  const N = a * b;
  for (const d of [5, 4.4, 4, 3.6, 3.3]) {
    const s = Math.sqrt((d * d - R * R) / N);
    if ((a + b) * s > 2 * d * 0.99) continue;
    if (second.length === 2 && (second[0] + second[1]) * s > 2 * d * 0.99) continue;
    const Pp = [d, 0], [A, B] = secantAt(d, a * s, b * s, 1);
    const items = [{circle: [[0, 0], R], color: 'white'}, {seg: [Pp, B], color: 'blue'}, pt('P', Pp, 'e'), pt('A', A, 'n'), pt('B', B, awayFrom(B)),
      {label: mid(Pp, A), text: labels[0], anchor: 'n', color: labels[0] === '$x$' ? 'pink' : 'white'}, {label: mid(A, B), text: labels[1], anchor: 'n', color: labels[1] === '$x$' ? 'pink' : 'white'}];
    if (second.length === 1) {
      const t = Math.sqrt(d * d - R * R), [T] = secantAt(d, t, t, -1);
      items.push({seg: [Pp, T], color: 'green'}, pt('T', T, 's'), {label: mid(Pp, T), text: labels[2], anchor: 's', color: labels[2] === '$x$' ? 'pink' : 'white'});
    } else {
      const [C, Dd] = secantAt(d, second[0] * s, second[1] * s, -1);
      items.push({seg: [Pp, Dd], color: 'green'}, pt('C', C, 's'), pt('D', Dd, awayFrom(Dd)),
        {label: mid(Pp, C), text: labels[2], anchor: 's', color: labels[2] === '$x$' ? 'pink' : 'white'}, {label: mid(C, Dd), text: labels[3], anchor: 's', color: labels[3] === '$x$' ? 'pink' : 'white'});
    }
    return {view: [-3.8, d + 1, -3.8, 3.8], equal: true, items};
  }
  return null;
}

/** Corners (in degrees) of a cyclic quadrilateral ABCD in order, with angle DAB = a. */
function quadAt(a, rot) {
  const arcBAD = 360 - 2 * a;
  return [rot + arcBAD / 2, rot, rot + arcBAD + a, rot + arcBAD];
}
/** Two tangents from T making angle t: {E, a, b} (outside point and touching angles). */
function tangentPair(t, phi) {
  const d = R / Math.sin(rad(t / 2));
  return {E: [r3(d * Math.cos(rad(phi))), r3(d * Math.sin(rad(phi)))], a: phi + 90 - t / 2, b: phi - 90 + t / 2};
}

const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25], [20, 21, 29], [6, 8, 10], [9, 12, 15], [12, 16, 20], [9, 40, 41], [12, 35, 37]];
const TRIO = [['A', 'B', 'C'], ['P', 'Q', 'R'], ['K', 'L', 'M'], ['X', 'Y', 'Z']];
const QUADS = [['A', 'B', 'C', 'D'], ['P', 'Q', 'R', 'S'], ['K', 'L', 'M', 'N'], ['W', 'X', 'Y', 'Z']];

// Video coordinates
const O = [0, 0], CIRC = {circle: [O, R], color: 'white'}, SQ = {view: [-4, 4, -4, 4], equal: true};
const H = {A: P(215), B: P(325)};
const CQ = {A: P(190), B: P(110), C: P(30), D: P(260)};
const IC = {X: [0.9, -0.3]};
/** Chord through X at direction angle `deg`: its two ends. */
function chordThrough(X, deg) {
  const u = [Math.cos(rad(deg)), Math.sin(rad(deg))], b = X[0] * u[0] + X[1] * u[1], c = X[0] ** 2 + X[1] ** 2 - R * R;
  const t1 = -b + Math.sqrt(b * b - c), t2 = -b - Math.sqrt(b * b - c);
  return [[r3(X[0] + t1 * u[0]), r3(X[1] + t1 * u[1])], [r3(X[0] + t2 * u[0]), r3(X[1] + t2 * u[1])]];
}
const SEC = {P: [5.4, 0]};
/** Near and far points of the line from SEC.P at direction `deg` (pointing into the circle). */
function secantThrough(deg) {
  const u = [Math.cos(rad(deg)), Math.sin(rad(deg))], b = SEC.P[0] * u[0], c = SEC.P[0] ** 2 - R * R, disc = Math.max(0, b * b - c);
  const tn = -b - Math.sqrt(disc), tf = -b + Math.sqrt(disc);
  return [[r3(SEC.P[0] + tn * u[0]), r3(tn * u[1])], [r3(SEC.P[0] + tf * u[0]), r3(tf * u[1])]];
}
const TAN_DEG = 180 - (Math.asin(R / SEC.P[0]) * 180) / Math.PI;
const RT = {C: [-2, -1.5], A: [-2, 1.5], B: [2, -1.5], I: [-1, -0.5]};

export default {
  id: 'ge-circles',
  title: 'Circle theorems & power of a point',
  unit: 'geometry',
  tier: 'advanced',
  requires: ['ge-areas'],
  contests: ['UKMT Senior', 'AMC 12', 'AIME', 'BMO1'],
  summary: 'Chase angles with the circle theorems, and find lengths with tangents and the power of a point: intersecting chords, secants and tangents.',

  learn: {
    intro: 'A circle forces relationships everywhere: angles standing on the same arc are equal, opposite angles of a cyclic quadrilateral add to $180^\\circ$, and any two chords through a point cut each other into pieces with equal products. Senior contests combine these with similar triangles, so knowing why each fact holds matters as much as the fact itself.',
    sections: [
      {
        title: 'Angles in a circle',
        body: [
          'The angle an arc makes at the centre is **twice** the angle it makes at any point on the rest of the circle. Join that point to the centre: two isosceles triangles and the exterior angle theorem do the rest.',
          'Consequences: the angle in a semicircle is $90^\\circ$; angles standing on the same arc (in the same segment) are equal; and the opposite angles of a **cyclic quadrilateral** add up to $180^\\circ$, because their centre angles make a full turn. Equivalently, an exterior angle of a cyclic quadrilateral equals the interior angle opposite.',
          'The converses are tools for proving four points are concyclic: if $\\angle ACB = \\angle ADB$ with $C$, $D$ on the same side of $AB$, or if opposite angles add to $180^\\circ$, the four points lie on a circle.'
        ],
        formula: '\\angle AOB = 2\\angle ACB, \\quad \\angle A + \\angle C = 180^\\circ',
        tip: 'In an angle chase, mark every radius. Two radii make an isosceles triangle, which is usually the missing step.'
      },
      {
        title: 'Tangents',
        body: [
          'A tangent is perpendicular to the radius at the point of contact. The two tangents from an outside point are equal in length (the two right triangles are congruent), so the tangent length from $P$ is $\\sqrt{OP^2 - r^2}$.',
          'The **alternate segment theorem**: the angle between a tangent and a chord equals the angle the chord makes in the other segment. It is the limiting case of the same-segment theorem as one end of a chord slides into the tangent point.',
          'Equal tangents give quick lengths. If the incircle of triangle $ABC$ touches the sides, the tangent lengths from $A$, $B$, $C$ are $s - a$, $s - b$, $s - c$, where $s$ is the semiperimeter. A quadrilateral with an incircle has $AB + CD = BC + DA$ (Pitot\'s theorem).'
        ],
        formula: 'PT^2 = OP^2 - r^2, \\quad \\text{tangent lengths } s - a,\\ s - b,\\ s - c'
      },
      {
        title: 'Power of a point',
        body: [
          '**Intersecting chords.** If chords $AB$ and $CD$ meet at $X$ inside the circle, then $XA \\cdot XB = XC \\cdot XD$. Triangles $XAC$ and $XDB$ are similar (angles in the same segment), and the ratio gives the product.',
          '**Secants and tangents.** From a point $P$ outside, if one line meets the circle at $A$ and $B$ and another at $C$ and $D$, then $PA \\cdot PB = PC \\cdot PD$, and for a tangent $PT$, $PT^2 = PA \\cdot PB$. Always multiply distances **from $P$**: the near piece times the whole secant.',
          'The common value is the **power** of the point: $|OP^2 - r^2|$. For a point inside, $XA \\cdot XB = r^2 - OX^2$, which turns a chord product into a distance from the centre.'
        ],
        formula: 'XA \\cdot XB = XC \\cdot XD, \\quad PT^2 = PA \\cdot PB = OP^2 - r^2'
      },
      {
        title: 'Right triangles: inradius and circumradius',
        body: [
          'In a right triangle the hypotenuse is a diameter of the circumcircle (angle in a semicircle), so $R = \\frac{c}{2}$.',
          'The incircle touches the two legs at distance $r$ from the right angle (a little square forms there). The tangent lengths from the other two corners are $a - r$ and $b - r$, and together they make the hypotenuse: $c = a + b - 2r$, so $r = \\frac{a + b - c}{2}$.',
          'For any triangle, area $= rs$ (split it into three triangles with height $r$). For a $(3, 4, 5)$ triangle: $r = \\frac{3 + 4 - 5}{2} = 1$, and $rs = 1 \\times 6 = 6$ is indeed the area.'
        ],
        formula: 'R = \\frac{c}{2}, \\quad r = \\frac{a + b - c}{2}, \\quad \\text{area} = rs'
      }
    ],
    keyFacts: [
      {label: 'Angle at the centre', tex: '\\angle AOB = 2\\angle ACB'},
      {label: 'Cyclic quadrilateral', tex: '\\angle A + \\angle C = \\angle B + \\angle D = 180^\\circ'},
      {label: 'Tangent', tex: 'OT \\perp PT, \\quad PT^2 = OP^2 - r^2'},
      {label: 'Alternate segment theorem', tex: '\\angle TAB = \\angle ACB'},
      {label: 'Power of a point', tex: 'XA \\cdot XB = XC \\cdot XD, \\quad PT^2 = PA \\cdot PB'},
      {label: 'Right triangle', tex: 'R = \\tfrac{c}{2}, \\quad r = \\tfrac{a + b - c}{2}'}
    ]
  },

  examples: [
    {
      title: 'An angle chase with crossing chords',
      level: 2,
      question: '$A$, $B$, $C$, $D$ lie on a circle in that order, and the chords $AC$ and $BD$ meet at $X$. $\\angle ABD = 40^\\circ$ and $\\angle BXC = 110^\\circ$. Find $\\angle BDC$.',
      steps: [
        {text: '$\\angle ABD$ and $\\angle ACD$ both stand on the arc $AD$, so they are equal (angles in the same segment).', tex: '\\angle ACD = 40^\\circ'},
        {text: '$\\angle DXC$ and $\\angle BXC$ lie on the straight line $BD$.', tex: '\\angle DXC = 180^\\circ - 110^\\circ = 70^\\circ'},
        {text: 'In triangle $XDC$ the angles add up to $180^\\circ$, and $\\angle XDC$ is the angle we want.', tex: '\\angle BDC = 180^\\circ - 40^\\circ - 70^\\circ = 70^\\circ'}
      ],
      answer: '$\\angle BDC = 70^\\circ$'
    },
    {
      title: 'Intersecting chords',
      level: 2,
      question: 'Chords $AB$ and $CD$ of a circle meet at $X$. $XA = 4$, $XB = 6$ and $XC = 3$. Find $XD$, and explain why the rule works.',
      steps: [
        {text: 'Triangles $XAC$ and $XDB$ have equal angles at $X$ (vertically opposite) and $\\angle XAC = \\angle XDB$ (both stand on arc $BC$). So they are similar.'},
        {text: 'Matching sides give a ratio, which rearranges into equal products.', tex: '\\frac{XA}{XD} = \\frac{XC}{XB} \\;\\Rightarrow\\; XA \\cdot XB = XC \\cdot XD'},
        {text: 'Substitute the lengths.', tex: '4 \\times 6 = 3 \\times XD \\;\\Rightarrow\\; XD = 8'}
      ],
      answer: '$XD = 8$'
    },
    {
      title: 'A tangent and a secant',
      level: 2,
      question: 'From a point $P$ outside a circle, the tangent $PT$ has length $6$. A line through $P$ meets the circle at $A$ and $B$, with $PA = 4$. Find $AB$.',
      steps: [
        {text: 'The tangent–secant form of the power of a point uses distances from $P$: the near point and the far point.', tex: 'PT^2 = PA \\cdot PB'},
        {text: 'Substitute and solve for $PB$.', tex: '36 = 4 \\cdot PB \\;\\Rightarrow\\; PB = 9'},
        {text: '$AB$ is the part of the secant inside the circle.', tex: 'AB = PB - PA = 9 - 4 = 5'}
      ],
      answer: '$AB = 5$'
    },
    {
      title: 'Inradius and circumradius',
      level: 3,
      question: 'A right triangle has legs $20$ and $21$. Find the radius of its incircle and of its circumcircle.',
      steps: [
        {text: '$(20, 21, 29)$ is a triple, so the hypotenuse is $29$.'},
        {text: 'The hypotenuse is a diameter of the circumcircle, because the right angle is an angle in a semicircle.', tex: 'R = \\tfrac{29}{2}'},
        {text: 'The tangent lengths from the acute corners are $20 - r$ and $21 - r$, and they make up the hypotenuse.', tex: '(20 - r) + (21 - r) = 29 \\;\\Rightarrow\\; r = 6'},
        {text: 'Check with area $= rs$: $\\frac{1}{2} \\times 20 \\times 21 = 210$ and $6 \\times 35 = 210$.'}
      ],
      answer: '$r = 6$, $R = \\tfrac{29}{2}$'
    }
  ],

  mistakes: [
    {
      wrong: 'From $P$, a secant meets the circle at $A$ then $B$, so $PT^2 = PA \\cdot AB$.',
      right: '$PT^2 = PA \\cdot PB$: both distances are measured from $P$.',
      why: 'The power of a point multiplies the two distances from the point to the circle along the line. $AB$ is the chord, not a distance from $P$.'
    },
    {
      wrong: 'The angle at the circumference on arc $AB$ is $50^\\circ$, so $\\angle AOB = 25^\\circ$.',
      right: 'The centre angle is double: $\\angle AOB = 100^\\circ$.',
      why: 'On a diameter the centre angle is $180^\\circ$ and the angle in the semicircle is $90^\\circ$, so the centre angle is the larger one.'
    },
    {
      wrong: 'In cyclic quadrilateral $ABCD$, $\\angle A + \\angle B = 180^\\circ$.',
      right: 'It is the **opposite** angles that add up to $180^\\circ$: $\\angle A + \\angle C = \\angle B + \\angle D = 180^\\circ$.',
      why: 'Adjacent angles add to $180^\\circ$ only in special cases (a trapezium). Opposite corners stand on arcs that together make the whole circle.'
    },
    {
      wrong: 'For a right triangle with legs $3$, $4$ and hypotenuse $5$, the inradius is $\\frac{3 + 4 + 5}{2} = 6$.',
      right: '$r = \\frac{3 + 4 - 5}{2} = 1$. The $6$ is the semiperimeter $s$, and area $= rs = 6$.',
      why: 'The legs carry tangent lengths $a - r$ and $b - r$ plus $r$ each; the hypotenuse is made of $a - r$ and $b - r$ only. That gives $a + b - c = 2r$.'
    }
  ],

  questions: [
    {
      id: 'q-centre', level: 1, calc: false,
      prompt: '$A$, $B$ and $C$ lie on a circle with centre $O$, and $\\angle ACB = 47^\\circ$. Find $\\angle AOB$.',
      figure: circleFig({pts: {A: 215, B: 309, C: 100}, lines: [['O', 'A', 'orange'], ['O', 'B', 'orange'], ['C', 'A'], ['C', 'B']],
        angles: [['A', 'C', 'B', lab(47)], ['A', 'O', 'B', '$x$', 'pink']]}),
      answer: {type: 'number', value: 94, unit: '°'},
      hint: 'Both angles stand on the arc $AB$.',
      solution: ['The angle at the centre is twice the angle at the circumference on the same arc.', '$\\angle AOB = 2 \\times 47^\\circ = 94^\\circ$.']
    },
    {
      id: 'q-cyclic', level: 1, calc: false,
      prompt: '$ABCD$ is a cyclic quadrilateral with $\\angle DAB = 112^\\circ$. Find $\\angle BCD$.',
      figure: circleFig({pts: Object.fromEntries(['A', 'B', 'C', 'D'].map((n, i) => [n, quadAt(112, 120)[i]])), centre: false,
        lines: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']], angles: [['D', 'A', 'B', lab(112)], ['B', 'C', 'D', '$x$', 'pink']]}),
      answer: {type: 'number', value: 68, unit: '°'},
      hint: '$A$ and $C$ are opposite corners.',
      solution: ['Opposite angles of a cyclic quadrilateral add up to $180^\\circ$.', '$\\angle BCD = 180^\\circ - 112^\\circ = 68^\\circ$.']
    },
    {
      id: 'q-tangent-len', level: 1, calc: false,
      prompt: 'A circle has centre $O$ and radius $5$. A point $P$ is $13$ from $O$. Find the length of a tangent from $P$ to the circle.',
      figure: circleFig({pts: {T: P(67.38), P: [7.8, 0]}, lines: [['O', 'T', 'orange'], ['P', 'T', 'green'], ['O', 'P', 'muted', true]], right: [['O', 'T', 'P']],
        extra: [{label: mid([0, 0], P(67.38)), text: '$5$', anchor: 'w'}, {label: [3.9, 0], text: '$13$', anchor: 's'}]}),
      answer: {type: 'number', value: 12},
      hint: 'The tangent is perpendicular to the radius at $T$.',
      solution: ['$OT \\perp PT$, so triangle $OTP$ has a right angle at $T$.', '$PT = \\sqrt{13^2 - 5^2} = 12$.']
    },
    {
      id: 'q-chords', level: 1, calc: false,
      prompt: 'Chords $AB$ and $CD$ meet at $X$ inside a circle. $XA = 6$, $XB = 4$ and $XC = 3$. Find $XD$.',
      figure: chordsFig(6, 4, 3, 8, ['$6$', '$4$', '$3$', '$x$']),
      answer: {type: 'number', value: 8},
      hint: 'Intersecting chords: the products of the pieces are equal.',
      solution: ['$XA \\cdot XB = XC \\cdot XD$, so $6 \\times 4 = 3 \\times XD$.', '$XD = 8$.']
    },
    {
      id: 'q-circumradius', level: 1, calc: false,
      prompt: 'A right-angled triangle has legs $7$ and $24$. Find the radius of the circle through its three vertices.',
      answer: {type: 'number', value: 12.5, exact: '25/2'},
      hint: 'Where is the centre of the circle through the vertices of a right triangle?',
      solution: ['The hypotenuse is $25$, and it is a diameter of the circumcircle (the right angle is an angle in a semicircle).', 'So $R = \\frac{25}{2}$.']
    },
    {
      id: 'q-alt-seg', level: 2, calc: false,
      prompt: '$ST$ is the tangent at $A$ to the circle through $A$, $B$, $C$. $\\angle TAB = 58^\\circ$ and $\\angle ABC = 70^\\circ$. Find $\\angle BAC$.',
      figure: circleFig({pts: {A: 270, B: 270 + 116, C: 270 - 140, S: tanEnd(270, -4), T: tanEnd(270, 4)}, centre: false,
        lines: [['S', 'T', 'green'], ['A', 'B'], ['B', 'C'], ['C', 'A']], angles: [['T', 'A', 'B', lab(58)], ['A', 'B', 'C', lab(70)], ['B', 'A', 'C', '$x$', 'pink']]}),
      answer: {type: 'number', value: 52, unit: '°'},
      hint: 'Which angle of triangle $ABC$ equals the tangent–chord angle $TAB$?',
      solution: ['By the alternate segment theorem, $\\angle ACB = \\angle TAB = 58^\\circ$.', 'In triangle $ABC$: $\\angle BAC = 180^\\circ - 58^\\circ - 70^\\circ = 52^\\circ$.']
    },
    {
      id: 'q-same-seg', level: 2, calc: false,
      prompt: '$ABCD$ is a cyclic quadrilateral. $\\angle ABD = 30^\\circ$, $\\angle DBC = 45^\\circ$ and $\\angle BAC = 50^\\circ$. Find $\\angle ADB$.',
      figure: (() => {
        // arcs: AD = 60, DC = 90, BC = 100, AB = 110 (angles at the circumference are half)
        const A = 200, B = A + 110, C = B + 100, D = C + 90;
        return circleFig({pts: {A, B, C, D}, centre: false, lines: [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A'], ['A', 'C', 'muted'], ['B', 'D', 'muted']],
          angles: [['A', 'B', 'D', lab(30)], ['D', 'B', 'C', lab(45)], ['B', 'A', 'C', lab(50)], ['A', 'D', 'B', '$x$', 'pink']]});
      })(),
      answer: {type: 'number', value: 55, unit: '°'},
      hint: '$\\angle ADB$ stands on the same arc as an angle of triangle $ABC$.',
      solution: ['In triangle $ABC$, $\\angle ABC = 30^\\circ + 45^\\circ = 75^\\circ$, so $\\angle ACB = 180^\\circ - 75^\\circ - 50^\\circ = 55^\\circ$.',
        '$\\angle ADB$ and $\\angle ACB$ both stand on arc $AB$, so $\\angle ADB = 55^\\circ$ (angles in the same segment).']
    },
    {
      id: 'q-tangent-secant', level: 2, calc: false,
      prompt: 'From a point $P$ outside a circle, a line meets the circle at $A$ and then $B$, with $PA = 8$ and $AB = 10$. Find the length of a tangent from $P$.',
      figure: secantFig(8, 18, [12], ['$8$', '$10$', '$x$']),
      answer: {type: 'number', value: 12},
      hint: 'Use $PT^2 = PA \\cdot PB$, with $PB$ measured from $P$.',
      solution: ['$PB = PA + AB = 18$.', '$PT^2 = PA \\cdot PB = 8 \\times 18 = 144$, so $PT = 12$.']
    },
    {
      id: 'q-two-secants', level: 2, calc: false,
      prompt: 'Two lines from a point $P$ outside a circle meet it at $A, B$ and at $C, D$ (with $A$ and $C$ nearer $P$). $PA = 4$, $AB = 8$ and $PC = 6$. Find $CD$.',
      figure: secantFig(4, 12, [6, 8], ['$4$', '$8$', '$6$', '$x$']),
      answer: {type: 'number', value: 2},
      hint: 'The power of $P$ is the same along both lines: near distance times far distance.',
      solution: ['$PA \\cdot PB = PC \\cdot PD$, with $PB = 4 + 8 = 12$: $4 \\times 12 = 6 \\times PD$.', 'So $PD = 8$ and $CD = PD - PC = 2$.']
    },
    {
      id: 'q-inradius', level: 2, calc: false,
      prompt: 'Find the radius of the circle inscribed in a right-angled triangle with sides $8$, $15$ and $17$.',
      figure: (() => {
        const k = 0.3, C = [0, 0], A = [0, 8 * k], B = [15 * k, 0], r = 3 * k;
        return {view: [-1, 5.4, -0.9, 3.2], equal: true, items: [{poly: [C, A, B], color: 'blue', fill: true}, {circle: [[r, r], r], color: 'yellow'},
          {angle: [B, C, A], right: true, color: 'muted'}, {label: [0, 1.2], text: '$8$', anchor: 'w'}, {label: [2.25, 0], text: '$15$', anchor: 's'}, {label: [2.25, 1.2], text: '$17$', anchor: 'ne'}]};
      })(),
      answer: {type: 'number', value: 3},
      hint: 'The tangent lengths from the two acute corners make up the hypotenuse.',
      solution: ['The tangent lengths from the acute corners are $8 - r$ and $15 - r$, and they add up to $17$.', '$23 - 2r = 17$, so $r = 3$. Check: area $60 = rs = 3 \\times 20$.']
    },
    {
      id: 'q-incircle-touch', level: 2, calc: false,
      prompt: 'Triangle $ABC$ has $AB = 13$, $BC = 14$ and $CA = 15$. Its incircle touches $BC$ at $D$. Find $BD$.',
      answer: {type: 'number', value: 6},
      hint: 'Tangents from a point are equal. Call the three tangent lengths $x$, $y$, $z$.',
      solution: ['Let the tangent lengths from $A$, $B$, $C$ be $x$, $y$, $z$. Then $x + y = 13$, $y + z = 14$, $z + x = 15$.',
        'Adding, $x + y + z = 21$ (the semiperimeter), so $y = 21 - 15 = 6$.', '$BD = y = 6$.']
    },
    {
      id: 'q-parallel-chords', level: 2, calc: false,
      prompt: 'Two parallel chords of a circle have lengths $10$ and $24$. They lie on opposite sides of the centre and are $17$ apart. Find the radius.',
      figure: {view: [-4, 4, -4, 4], equal: true, items: [{circle: [[0, 0], 3.25], color: 'white'}, {seg: [[-1.25, 3], [1.25, 3]], color: 'blue', label: '$10$', anchor: 'n'},
        {seg: [[-3, -1.25], [3, -1.25]], color: 'blue', label: '$24$', anchor: 's'}, {seg: [[0, 3], [0, -1.25]], color: 'muted', dashed: true}, pt('O', [0, 0], 'e')]},
      answer: {type: 'number', value: 13},
      hint: 'If the chords are $d$ and $17 - d$ from the centre, both give $r^2$ by Pythagoras.',
      solution: ['Half-chords are $5$ and $12$. With distances $d$ and $17 - d$: $r^2 = 5^2 + d^2 = 12^2 + (17 - d)^2$.',
        '$25 + d^2 = 144 + 289 - 34d + d^2$, so $34d = 408$ and $d = 12$.', '$r^2 = 25 + 144 = 169$, so $r = 13$.']
    },
    {
      id: 'q-kite', level: 2, calc: false,
      prompt: '$TA$ and $TB$ are tangents to a circle at $A$ and $B$, and $\\angle ATB = 50^\\circ$. $C$ is a point on the major arc $AB$. Find $\\angle ACB$.',
      figure: (() => {
        const {E, a, b} = tangentPair(50, 0);
        return circleFig({pts: {A: a, B: b, T: E, C: 180}, lines: [['T', 'A', 'green'], ['T', 'B', 'green'], ['O', 'A', 'orange', true], ['O', 'B', 'orange', true], ['C', 'A'], ['C', 'B']],
          right: [['O', 'A', 'T'], ['O', 'B', 'T']], angles: [['A', 'T', 'B', lab(50)], ['A', 'C', 'B', '$x$', 'pink']]});
      })(),
      answer: {type: 'number', value: 65, unit: '°'},
      hint: 'Find $\\angle AOB$ from the quadrilateral $OATB$ first.',
      solution: ['$OA \\perp TA$ and $OB \\perp TB$, so in quadrilateral $OATB$: $\\angle AOB = 360^\\circ - 90^\\circ - 90^\\circ - 50^\\circ = 130^\\circ$.',
        '$\\angle ACB$ is half the centre angle on the same arc: $65^\\circ$.']
    },
    {
      id: 'q-pitot', level: 2, calc: false,
      prompt: 'A circle touches all four sides of quadrilateral $ABCD$. $AB = 7$, $BC = 9$ and $CD = 12$. Find $DA$.',
      answer: {type: 'number', value: 10},
      hint: 'Split each side into two tangent lengths, one from each end.',
      solution: ['Let the tangent lengths from $A$, $B$, $C$, $D$ be $a$, $b$, $c$, $d$. Then $AB + CD = (a + b) + (c + d)$ and $BC + DA = (b + c) + (d + a)$.',
        'So $AB + CD = BC + DA$: $7 + 12 = 9 + DA$, giving $DA = 10$.']
    },
    {
      id: 'q-power-inside', level: 3, calc: false,
      prompt: 'A circle has centre $O$ and radius $5$. A chord $AB$ passes through a point $X$ with $XA = 3$ and $XB = 5$. Find $OX$.',
      answer: {type: 'expr', value: 'sqrt(10)', vars: []},
      hint: 'Draw the diameter through $X$ and use intersecting chords on it.',
      solution: ['The diameter through $X$ is cut by $X$ into pieces $5 - OX$ and $5 + OX$.', 'Intersecting chords: $(5 - OX)(5 + OX) = XA \\cdot XB = 15$, so $25 - OX^2 = 15$.', '$OX = \\sqrt{10}$.']
    },
    {
      id: 'q-r-and-R', level: 3, calc: false,
      prompt: 'A right-angled triangle has inradius $3$ and circumradius $\\frac{17}{2}$. Find its area.',
      answer: {type: 'number', value: 60},
      hint: 'Use $c = 2R$ and $a + b = c + 2r$, then $(a + b)^2 - c^2 = 2ab$.',
      solution: ['$c = 2R = 17$ and $a + b = c + 2r = 23$.', '$2ab = (a + b)^2 - (a^2 + b^2) = 529 - 289 = 240$, so $ab = 120$.', 'Area $= \\frac{1}{2}ab = 60$ (it is the $(8, 15, 17)$ triangle).']
    },
    {
      id: 'q-tangent-diameter', level: 3, calc: false,
      prompt: 'From a point $P$, a tangent to a circle has length $12$. The line from $P$ through the centre meets the circle first at a point $8$ from $P$. Find the radius.',
      answer: {type: 'number', value: 5},
      hint: 'The line through the centre is a secant whose far point is $8 + 2r$ from $P$.',
      solution: ['Power of $P$: $PT^2 = PA \\cdot PB$ with $PA = 8$ and $PB = 8 + 2r$.', '$144 = 8(8 + 2r)$, so $8 + 2r = 18$ and $r = 5$.']
    },
    {
      id: 'q-tangent-cyclic', level: 3, calc: false,
      prompt: '$TA$ and $TB$ are tangents to a circle at $A$ and $B$, with $\\angle ATB = 48^\\circ$. $C$ is on the major arc $AB$ and $D$ on the minor arc $AB$. Find $\\angle ADB$.',
      figure: (() => {
        const {E, a, b} = tangentPair(48, 0);
        return circleFig({pts: {A: a, B: b, T: E, C: 175, D: 5}, centre: false, lines: [['T', 'A', 'green'], ['T', 'B', 'green'], ['A', 'B', 'muted'], ['C', 'A'], ['C', 'B'], ['D', 'A'], ['D', 'B']],
          angles: [['A', 'T', 'B', lab(48)], ['A', 'D', 'B', '$x$', 'pink']]});
      })(),
      answer: {type: 'number', value: 114, unit: '°'},
      hint: 'Triangle $TAB$ is isosceles. Then use the alternate segment theorem and the cyclic quadrilateral $ACBD$.',
      solution: ['$TA = TB$, so $\\angle TAB = \\frac{180^\\circ - 48^\\circ}{2} = 66^\\circ$.', 'Alternate segment theorem: $\\angle ACB = \\angle TAB = 66^\\circ$.',
        '$ACBD$ is cyclic, so $\\angle ADB = 180^\\circ - 66^\\circ = 114^\\circ$.']
    }
  ],

  generators: [
    {
      // Angle at the centre / semicircle / same segment
      id: 'g-centre', level: 1,
      make(r) {
        const kind = r.pick(['double', 'half', 'semi', 'same']);
        const [A, B, C] = r.pick(TRIO), D = r.pick(['D', 'E', 'F', 'W'].filter(l => ![A, B, C].includes(l)));
        const x = r.int(20, 80), rot = r.pick([0, 30, -30, 180]);
        const pA = 270 - x + rot, pB = 270 + x + rot, pC = 90 + r.int(-35, 35) + rot;
        if (kind === 'double' || kind === 'half') {
          const fwd = kind === 'double';
          return {calc: false,
            prompt: fwd ? `$${A}$, $${B}$, $${C}$ lie on a circle with centre $O$, and $\\angle ${A}${C}${B} = ${x}^\\circ$, with $${C}$ on the major arc. Find $\\angle ${A}O${B}$.`
              : `$${A}$, $${B}$, $${C}$ lie on a circle with centre $O$, and $\\angle ${A}O${B} = ${2 * x}^\\circ$, with $${C}$ on the major arc. Find $\\angle ${A}${C}${B}$.`,
            figure: circleFig({pts: {[A]: pA, [B]: pB, [C]: pC}, oAnchor: away(90 + rot), lines: [['O', A, 'orange'], ['O', B, 'orange'], [C, A], [C, B]],
              angles: [[A, C, B, fwd ? lab(x) : '$x$', fwd ? 'yellow' : 'pink'], [A, 'O', B, fwd ? '$x$' : lab(2 * x), fwd ? 'pink' : 'yellow']]}),
            answer: {type: 'number', value: fwd ? 2 * x : x, unit: '°'},
            hint: 'Which is bigger: the angle at the centre or the angle at the circumference?',
            solution: [`Both angles stand on arc $${A}${B}$, and the angle at the centre is twice the angle at the circumference.`, fwd ? `$\\angle ${A}O${B} = 2 \\times ${x}^\\circ = ${2 * x}^\\circ$` : `$\\angle ${A}${C}${B} = ${2 * x}^\\circ \\div 2 = ${x}^\\circ$`]};
        }
        if (kind === 'semi') {
          const p = r.int(15, 75);
          return {calc: false,
            prompt: `$${A}${B}$ is a diameter of a circle and $${C}$ is on the circle. $\\angle ${C}${A}${B} = ${p}^\\circ$. Find $\\angle ${A}${B}${C}$.`,
            figure: circleFig({pts: {[A]: 180 + rot, [B]: rot, [C]: 2 * p + rot}, oAnchor: away(270 + rot), lines: [[A, B], [A, C], [B, C]],
              right: [[A, C, B]], angles: [[C, A, B, lab(p)], [A, B, C, '$x$', 'pink']]}),
            answer: {type: 'number', value: 90 - p, unit: '°'},
            hint: 'What is the angle at $' + C + '$?',
            solution: [`$\\angle ${A}${C}${B} = 90^\\circ$ (angle in a semicircle).`, `$\\angle ${A}${B}${C} = 180^\\circ - 90^\\circ - ${p}^\\circ = ${90 - p}^\\circ$`]};
        }
        const pD = pC + 20;                                 // D sits 65 degrees from C on the major arc
        return {calc: false,
          prompt: `$${A}$, $${B}$, $${C}$, $${D}$ lie on a circle, with $${C}$ and $${D}$ on the same side of $${A}${B}$. $\\angle ${A}${C}${B} = ${x}^\\circ$. Find $\\angle ${A}${D}${B}$.`,
          figure: circleFig({pts: {[A]: pA, [B]: pB, [C]: pC - 20, [D]: pD + 25}, centre: false, lines: [[A, B, 'muted'], [C, A], [C, B], [D, A, 'green'], [D, B, 'green']],
            angles: [[A, C, B, lab(x)], [A, D, B, '$x$', 'pink']]}),
          answer: {type: 'number', value: x, unit: '°'},
          hint: 'Both angles stand on the same arc.',
          solution: [`$\\angle ${A}${D}${B}$ and $\\angle ${A}${C}${B}$ stand on the same arc $${A}${B}$, so they are equal: $${x}^\\circ$.`]};
      }
    },
    {
      // Cyclic quadrilaterals: opposite angles, or the exterior angle
      id: 'g-cyclic', level: 1,
      make(r) {
        const a = r.int(55, 130);
        const [A, B, C, D] = r.pick(QUADS);
        const rot = r.int(0, 11) * 30, pos = quadAt(a, rot);
        const pts = {[A]: pos[0], [B]: pos[1], [C]: pos[2], [D]: pos[3]};
        if (r.chance(0.5)) return {calc: false,
          prompt: `$${A}${B}${C}${D}$ is a cyclic quadrilateral with $\\angle ${D}${A}${B} = ${a}^\\circ$. Find $\\angle ${B}${C}${D}$.`,
          figure: circleFig({pts, centre: false, lines: [[A, B], [B, C], [C, D], [D, A]], angles: [[D, A, B, lab(a)], [B, C, D, '$x$', 'pink']]}),
          answer: {type: 'number', value: 180 - a, unit: '°'},
          hint: 'Opposite angles of a cyclic quadrilateral.',
          solution: [`Opposite angles add up to $180^\\circ$: $\\angle ${B}${C}${D} = 180^\\circ - ${a}^\\circ = ${180 - a}^\\circ$.`]};
        const E = r.pick(['E', 'F', 'T'].filter(l => ![A, B, C, D].includes(l)));
        const vB = [Math.cos(rad(pos[1])) * R, Math.sin(rad(pos[1])) * R], vC = [Math.cos(rad(pos[2])) * R, Math.sin(rad(pos[2])) * R];
        const ext = [r3(vC[0] + 0.6 * (vC[0] - vB[0])), r3(vC[1] + 0.6 * (vC[1] - vB[1]))];
        return {calc: false,
          prompt: `$${A}${B}${C}${D}$ is a cyclic quadrilateral. The side $${B}${C}$ is extended beyond $${C}$ to $${E}$, and $\\angle ${D}${C}${E} = ${a}^\\circ$. Find $\\angle ${B}${A}${D}$.`,
          figure: circleFig({pts: {...pts, [E]: ext}, centre: false, lines: [[A, B], [B, C], [C, D], [D, A], [C, E]], angles: [[D, C, E, lab(a)], [B, A, D, '$x$', 'pink']]}),
          answer: {type: 'number', value: a, unit: '°'},
          hint: 'The exterior angle of a cyclic quadrilateral equals the interior angle opposite.',
          solution: [`$\\angle ${B}${C}${D} = 180^\\circ - ${a}^\\circ$ (straight line).`, `$\\angle ${B}${A}${D} = 180^\\circ - \\angle ${B}${C}${D} = ${a}^\\circ$ (opposite angles of a cyclic quadrilateral).`]};
      }
    },
    {
      // Intersecting chords with whole-number pieces
      id: 'g-chords', level: 2,
      make(r) {
        const N = r.pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 60, 72]);
        const fs = factors(N).filter(f => f > 1 && f < N);
        const [p, q] = r.pickN(fs, 2);
        const a = p, b = N / p, c = q, d = N / q;
        const ask = r.pick(['XD', 'CD']);
        const fig = chordsFig(a, b, c, d, ['$' + a + '$', '$' + b + '$', '$' + c + '$', ask === 'XD' ? '$x$' : '?']);
        return {calc: false,
          prompt: `Chords $AB$ and $CD$ of a circle meet at $X$. $XA = ${a}$, $XB = ${b}$ and $XC = ${c}$. Find ${ask === 'XD' ? '$XD$' : 'the length of the chord $CD$'}.`,
          ...(fig ? {figure: fig} : {}),
          answer: {type: 'number', value: ask === 'XD' ? d : c + d},
          hint: 'Intersecting chords: $XA \\cdot XB = XC \\cdot XD$.',
          solution: [`$XA \\cdot XB = XC \\cdot XD$: $${a} \\times ${b} = ${c} \\times XD$, so $XD = ${d}$.`, ...(ask === 'CD' ? [`$CD = XC + XD = ${c} + ${d} = ${c + d}$.`] : [])]};
      }
    },
    {
      // Secant-secant and tangent-secant
      id: 'g-secant', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          const t = r.int(3, 15), fs = factors(t * t).filter(f => f < t);
          const a = r.pick(fs), b = (t * t) / a;
          const ask = r.pick(['PT', 'AB']);
          return {calc: false,
            prompt: ask === 'PT' ? `From a point $P$ outside a circle, a line meets the circle at $A$ and then $B$, with $PA = ${a}$ and $AB = ${b - a}$. Find the length of a tangent from $P$.`
              : `From a point $P$ outside a circle, the tangent $PT$ has length $${t}$, and a line through $P$ meets the circle at $A$ and then $B$ with $PA = ${a}$. Find $AB$.`,
            ...(() => { const f = secantFig(a, b, [t], ask === 'PT' ? [`$${a}$`, `$${b - a}$`, '$x$'] : [`$${a}$`, '$x$', `$${t}$`]); return f ? {figure: f} : {}; })(),
            answer: {type: 'number', value: ask === 'PT' ? t : b - a},
            hint: 'Tangent squared equals near distance times far distance, both from $P$.',
            solution: ask === 'PT' ? [`$PB = ${a} + ${b - a} = ${b}$.`, `$PT^2 = PA \\cdot PB = ${a} \\times ${b} = ${t * t}$, so $PT = ${t}$.`]
              : [`$PT^2 = PA \\cdot PB$: $${t * t} = ${a} \\cdot PB$, so $PB = ${b}$.`, `$AB = PB - PA = ${b - a}$.`]};
        }
        const N = r.pick([24, 30, 36, 40, 48, 56, 60, 72, 80, 84, 90, 96]);
        const fs = factors(N).filter(f => f * f < N);
        const [p, q] = r.pickN(fs, 2);
        return {calc: false,
          prompt: `Two lines from a point $P$ outside a circle meet it at $A, B$ and at $C, D$, where $A$ and $C$ are nearer $P$. $PA = ${p}$, $AB = ${N / p - p}$ and $PC = ${q}$. Find $CD$.`,
          ...(() => { const f = secantFig(p, N / p, [q, N / q], [`$${p}$`, `$${N / p - p}$`, `$${q}$`, '$x$']); return f ? {figure: f} : {}; })(),
          answer: {type: 'number', value: N / q - q},
          hint: 'Along each line, multiply the near distance by the far distance from $P$.',
          solution: [`$PB = ${p} + ${N / p - p} = ${N / p}$, so the power of $P$ is $${p} \\times ${N / p} = ${N}$.`, `$PD = ${N} \\div ${q} = ${N / q}$, so $CD = ${N / q} - ${q} = ${N / q - q}$.`]};
      }
    },
    {
      // Tangent length, radius or distance from Pythagoras
      id: 'g-tangent-len', level: 2,
      make(r) {
        const [a, b, c] = r.pick(TRIPLES);
        const [rr, t] = r.shuffle([a, b]);
        const ask = r.pick(['t', 'r', 'd']);
        const deg = (Math.acos(rr / c) * 180) / Math.PI, k = 6 / c;
        const fig = {view: [-3.8, 7, -3.8, 3.8], equal: true, items: [{circle: [[0, 0], rr * k], color: 'white'}, {seg: [[0, 0], [r3(rr * k * Math.cos(rad(deg))), r3(rr * k * Math.sin(rad(deg)))]], color: 'orange'},
          {seg: [[6, 0], [r3(rr * k * Math.cos(rad(deg))), r3(rr * k * Math.sin(rad(deg)))]], color: 'green'}, {seg: [[0, 0], [6, 0]], color: 'muted', dashed: true},
          {angle: [[0, 0], [r3(rr * k * Math.cos(rad(deg))), r3(rr * k * Math.sin(rad(deg)))], [6, 0]], right: true, color: 'muted'}, pt('O', [0, 0], 'w'), pt('P', [6, 0], 'e'),
          pt('T', [r3(rr * k * Math.cos(rad(deg))), r3(rr * k * Math.sin(rad(deg)))], 'n')]};
        const q = {t: `A circle has radius $${rr}$ and a point $P$ is $${c}$ from its centre. Find the length of a tangent from $P$.`,
          r: `The tangent from a point $P$ to a circle has length $${t}$, and $P$ is $${c}$ from the centre. Find the radius.`,
          d: `A circle has radius $${rr}$, and the tangent from a point $P$ has length $${t}$. How far is $P$ from the centre?`}[ask];
        const val = {t, r: rr, d: c}[ask];
        return {calc: false, prompt: q, figure: fig, answer: {type: 'number', value: val},
          hint: 'The tangent meets the radius at a right angle, so $OT$, $PT$ and $OP$ form a right triangle.',
          solution: ['$OT \\perp PT$, so $OP^2 = OT^2 + PT^2$.', ask === 'd' ? `$OP = \\sqrt{${rr}^2 + ${t}^2} = ${c}$` : `$${ask === 't' ? 'PT' : 'OT'} = \\sqrt{${c}^2 - ${ask === 't' ? rr : t}^2} = ${val}$`]};
      }
    },
    {
      // Alternate segment theorem with the angles of the triangle
      id: 'g-alt-seg', level: 2,
      make(r) {
        const t = r.int(40, 80), s = r.int(30, Math.min(80, 150 - t)), m = 180 - t - s;
        const [A, B, C] = r.pick(TRIO);
        const rot = r.pick([0, 0, 180, 25, -25]), dA = 270 + rot;
        const pts = {[A]: dA, [B]: dA + 2 * t, [C]: dA - 2 * s, S: tanEnd(dA, -4), T: tanEnd(dA, 4)};
        const kind = r.pick(['ABC', 'BAC', 'TAB']);
        const lines = [['S', 'T', 'green'], [A, B], [B, C], [C, A]];
        const open = `$ST$ is the tangent at $${A}$ to the circle through $${A}$, $${B}$ and $${C}$.`;
        if (kind === 'TAB') return {calc: false,
          prompt: `${open} $\\angle ${B}${A}${C} = ${m}^\\circ$ and $\\angle ${A}${B}${C} = ${s}^\\circ$. Find $\\angle T${A}${B}$.`,
          figure: circleFig({pts, centre: false, lines, angles: [[B, A, C, lab(m)], [A, B, C, lab(s)], ['T', A, B, '$x$', 'pink']]}),
          answer: {type: 'number', value: t, unit: '°'},
          hint: 'Find the third angle of the triangle, then use the alternate segment theorem.',
          solution: [`$\\angle ${A}${C}${B} = 180^\\circ - ${m}^\\circ - ${s}^\\circ = ${t}^\\circ$.`, `By the alternate segment theorem, $\\angle T${A}${B} = \\angle ${A}${C}${B} = ${t}^\\circ$.`]};
        const askABC = kind === 'ABC';
        return {calc: false,
          prompt: `${open} $\\angle T${A}${B} = ${t}^\\circ$ and ${askABC ? `$\\angle ${B}${A}${C} = ${m}^\\circ$. Find $\\angle ${A}${B}${C}$.` : `$\\angle ${A}${B}${C} = ${s}^\\circ$. Find $\\angle ${B}${A}${C}$.`}`,
          figure: circleFig({pts, centre: false, lines, angles: [['T', A, B, lab(t)], askABC ? [B, A, C, lab(m)] : [A, B, C, lab(s)], askABC ? [A, B, C, '$x$', 'pink'] : [B, A, C, '$x$', 'pink']]}),
          answer: {type: 'number', value: askABC ? s : m, unit: '°'},
          hint: `Which angle of triangle $${A}${B}${C}$ does the tangent–chord angle $T${A}${B}$ equal?`,
          solution: [`Alternate segment theorem: $\\angle ${A}${C}${B} = \\angle T${A}${B} = ${t}^\\circ$.`, `$\\angle ${askABC ? `${A}${B}${C}` : `${B}${A}${C}`} = 180^\\circ - ${t}^\\circ - ${askABC ? m : s}^\\circ = ${askABC ? s : m}^\\circ$.`]};
      }
    },
    {
      // Inradius and circumradius of a right triangle
      id: 'g-right-tri', level: 2,
      make(r) {
        const [a, b, c] = r.pick(TRIPLES);
        const k = r.int(1, 3), [A, B, C] = [a * k, b * k, c * k];
        const ask = r.pick(['r', 'R', 'sum', 'dist']);
        const ir = (A + B - C) / 2;
        if (ask === 'r') return {calc: false, prompt: `Find the inradius of the right-angled triangle with sides $${A}$, $${B}$ and $${C}$.`, answer: {type: 'number', value: ir},
          hint: 'The tangent lengths from the acute corners make up the hypotenuse.', solution: [`$(${A} - r) + (${B} - r) = ${C}$, so $r = \\frac{${A} + ${B} - ${C}}{2} = ${ir}$.`]};
        if (ask === 'R') return {calc: false, prompt: `A right-angled triangle has legs $${A}$ and $${B}$. Find its circumradius.`, answer: {type: 'number', value: C / 2, exact: true},
          hint: 'The hypotenuse is a diameter of the circumcircle.', solution: [`The hypotenuse is $${C}$.`, `It is a diameter (angle in a semicircle), so $R = ${tex.frac(C, 2)}$.`]};
        if (ask === 'sum') return {calc: false, prompt: `A right-angled triangle has legs $${A}$ and $${B}$. Find the sum of its inradius and its circumradius.`, answer: {type: 'number', value: ir + C / 2, exact: true},
          hint: '$r = \\frac{a + b - c}{2}$ and $R = \\frac{c}{2}$.', solution: [`The hypotenuse is $${C}$, so $R = ${tex.frac(C, 2)}$ and $r = \\frac{${A} + ${B} - ${C}}{2} = ${ir}$.`, `$r + R = \\frac{${A} + ${B}}{2} = ${tex.frac(A + B, 2)}$.`]};
        return {calc: false, prompt: `The incircle of a right-angled triangle with legs $${A}$ and $${B}$ touches the hypotenuse at $D$. How far is $D$ from the end of the hypotenuse on the leg of length $${A}$?`,
          answer: {type: 'number', value: A - ir},
          hint: 'Tangents from a corner are equal, and the tangent length from the right angle is $r$.',
          solution: [`$r = \\frac{${A} + ${B} - ${C}}{2} = ${ir}$.`, `From that corner the tangent along the leg is $${A} - ${ir} = ${A - ir}$, and tangents from a point are equal, so the distance is $${A - ir}$.`]};
      }
    },
    {
      // Incircle tangent lengths s - a, s - b, s - c
      id: 'g-incircle', level: 3,
      make(r) {
        let x = r.int(2, 12), y = r.int(2, 12), z = r.int(2, 12);
        const a = y + z, b = z + x, c = x + y;                     // BC, CA, AB; tangents from A, B, C are x, y, z
        const ask = r.pick(['BD', 'CE', 'AF', 'pitot']);
        if (ask === 'pitot') {
          const w = r.int(2, 12);
          const AB = x + y, BC = y + z, CD = z + w, DA = w + x;
          return {calc: false, prompt: `A circle touches all four sides of quadrilateral $ABCD$. $AB = ${AB}$, $BC = ${BC}$ and $CD = ${CD}$. Find $DA$.`,
            answer: {type: 'number', value: DA}, hint: 'Each side is made of two tangent lengths, one from each end.',
            solution: [`Writing each side as a sum of tangent lengths shows $AB + CD = BC + DA$.`, `$DA = ${AB} + ${CD} - ${BC} = ${DA}$.`]};
        }
        const touch = {BD: ['$BC$', 'D', 'BD', y], CE: ['$CA$', 'E', 'CE', z], AF: ['$AB$', 'F', 'AF', x]}[ask];
        return {calc: false,
          prompt: `Triangle $ABC$ has $AB = ${c}$, $BC = ${a}$ and $CA = ${b}$. Its incircle touches ${touch[0]} at $${touch[1]}$. Find $${touch[2]}$.`,
          answer: {type: 'number', value: touch[3]},
          hint: 'Call the tangent lengths from $A$, $B$, $C$ $x$, $y$, $z$, and write each side as a sum of two of them.',
          solution: [`$x + y = ${c}$, $y + z = ${a}$, $z + x = ${b}$, so $x + y + z = ${(a + b + c) / 2}$ (the semiperimeter).`,
            `$${touch[2]}$ is the tangent length from $${touch[2][0]}$: $${(a + b + c) / 2} - ${{BD: b, CE: c, AF: a}[ask]} = ${touch[3]}$.`]};
      }
    },
    {
      // Power of a point and the distance from the centre
      id: 'g-power-centre', level: 3,
      make(r) {
        const rr = r.int(4, 12);
        if (r.chance(0.5)) {
          let a, b;
          for (let i = 0; i < 40; i++) { a = r.int(1, rr); b = r.int(1, 2 * rr - 1); if (a * b < rr * rr && a <= b && a + b <= 2 * rr) break; }
          if (!(a * b < rr * rr && a <= b && a + b <= 2 * rr)) { a = 1; b = rr; }
          const d2 = rr * rr - a * b;
          return {calc: false,
            prompt: `A circle has centre $O$ and radius $${rr}$. A chord passes through a point $X$ that divides it into pieces of length $${a}$ and $${b}$. Find $OX$.`,
            answer: {type: 'expr', value: surdPlain(d2), vars: []},
            hint: 'Apply intersecting chords to the given chord and the diameter through $X$.',
            solution: [`The diameter through $X$ has pieces $${rr} - OX$ and $${rr} + OX$.`, `$(${rr} - OX)(${rr} + OX) = ${a} \\times ${b}$, so $OX^2 = ${rr * rr} - ${a * b} = ${d2}$.`, `$OX = ${surdTex(d2)}$`]};
        }
        const d = rr + r.int(1, 10), t2 = d * d - rr * rr;
        return {calc: false,
          prompt: `A point $P$ is $${d}$ from the centre of a circle of radius $${rr}$. A line through $P$ meets the circle at $A$ and $B$. Find $PA \\cdot PB$.`,
          answer: {type: 'number', value: t2},
          hint: 'The product is the same for every line through $P$. Choose the line through the centre.',
          solution: [`Through the centre, the distances from $P$ to the circle are $${d} - ${rr} = ${d - rr}$ and $${d} + ${rr} = ${d + rr}$.`,
            `So $PA \\cdot PB = ${d - rr} \\times ${d + rr} = ${t2}$ for every line through $P$ (it is the power of $P$, $OP^2 - r^2$).`]};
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
          {say: 'Take a chord A B, and a point C on the major arc. The angle at C is fifty five degrees.',
            do: [{title: 'Circle theorems & power of a point'},
              {draw: [CIRC, {seg: [H.A, H.B], color: 'muted'}, pt('A', H.A, 'sw'), pt('B', H.B, 'se'),
                {poly: [H.A, P(100), H.B], open: true, id: 'arms', color: 'blue'}, {point: P(100), id: 'C', label: '$C$', anchor: 'n', color: 'white'},
                {angle: [H.A, P(100), H.B], id: 'ang', label: '$55^\\circ$', color: 'yellow'}]}]},
          {say: 'Slide C round the arc. The triangle changes shape, but the angle at C stays at fifty five.',
            do: [...[60, 25, 140].map((d, i) => [{animate: {id: 'arms', to: {poly: [H.A, P(d), H.B]}, dur: 1.1}, at: 1.2 * i}, {animate: {id: 'C', to: {point: P(d)}, dur: 1.1}, at: 1.2 * i},
              {animate: {id: 'ang', to: {angle: [H.A, P(d), H.B]}, dur: 1.1}, at: 1.2 * i}]).flat(),
            {text: 'Angles in the **same segment** are equal.', tone: 'accent'}]},
          {say: 'Why? Join A and B to the centre. The angle at the centre is one hundred and ten: always twice the angle at the circumference.',
            do: [{draw: [{seg: [O, H.A], color: 'orange'}, {seg: [O, H.B], color: 'orange'}, pt('O', O, 'n'), {angle: [H.A, O, H.B], label: '$110^\\circ$', color: 'pink'}]},
              {math: '\\angle AOB = 2\\angle ACB', id: 'c1'}, {box: 'c1'}]},
          {say: 'Two radii make isosceles triangles, and the exterior angle theorem doubles each base angle. That is the whole proof.',
            do: [{math: 'OA = OB = OC \\Rightarrow \\text{isosceles} \\Rightarrow 2a + 2b', id: 'c2'}]},
          {say: 'On a diameter the centre angle is one hundred and eighty, so the angle in a semicircle is ninety degrees.',
            do: [{math: '\\text{angle in a semicircle} = 90^\\circ', id: 'c3'}]}
        ]
      },
      {
        chapter: 'Cyclic quadrilaterals',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Four points on a circle make a cyclic quadrilateral. Its opposite angles add up to one hundred and eighty.',
            do: [{title: 'Cyclic quadrilaterals'},
              {draw: [CIRC, {poly: [CQ.A, CQ.B, CQ.C, CQ.D], color: 'blue', fill: true}, pt('A', CQ.A, 'w'), pt('B', CQ.B, 'n'), pt('C', CQ.C, 'ne'), pt('D', CQ.D, 's'),
                {angle: [CQ.D, CQ.A, CQ.B], label: '$105^\\circ$', color: 'yellow'}, {angle: [CQ.B, CQ.C, CQ.D], label: '$75^\\circ$', color: 'pink'}]},
              {math: '\\angle A + \\angle C = 180^\\circ', id: 'q1'}]},
          {say: 'The reason: the arcs they stand on make the whole circle, so their centre angles make three hundred and sixty, and each angle is half of its centre angle.',
            do: [{math: '\\tfrac{1}{2}(\\text{centre angles}) = \\tfrac{1}{2} \\times 360^\\circ', id: 'q2'}]},
          {say: 'Extend a side, and the exterior angle at C equals the interior angle at A, because both make one hundred and eighty with angle B C D.',
            do: [{draw: [{seg: [CQ.C, [r3(CQ.C[0] + 0.5 * (CQ.C[0] - CQ.B[0])), r3(CQ.C[1] + 0.5 * (CQ.C[1] - CQ.B[1]))]], color: 'blue'},
              {angle: [CQ.D, CQ.C, [r3(CQ.C[0] + 0.5 * (CQ.C[0] - CQ.B[0])), r3(CQ.C[1] + 0.5 * (CQ.C[1] - CQ.B[1]))]], label: '$105^\\circ$', color: 'yellow'}]},
              {math: '\\text{exterior angle} = \\text{interior opposite}', id: 'q3'}]},
          {say: 'In contests the converse matters too. If opposite angles add to one hundred and eighty, or two angles on the same side of a segment are equal, the four points lie on a circle.',
            do: [{text: 'Converse: equal angles on $AB$ $\\Rightarrow$ $A, B, C, D$ **concyclic**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Tangents',
        layout: 'split',
        figure: {view: [-4, 6, -4, 4], equal: true},
        beats: [
          {say: 'A tangent touches the circle once, and meets the radius there at a right angle.',
            do: [{title: 'Tangents'},
              {draw: [CIRC, pt('O', O, 'w'), {seg: [O, P(60)], color: 'orange'}, {seg: [tanEnd(60, 1.5), [6, 0]], color: 'green'}, {angle: [O, P(60), [6, 0]], right: true, color: 'muted'}, pt('A', P(60), 'n'), pt('T', [6, 0], 's')]}]},
          {say: 'From an outside point T there are two tangents, and they are equal in length. So the tangent length is the square root of O T squared minus r squared.',
            do: [{draw: [{seg: [O, P(-60)], color: 'orange'}, {seg: [P(-60), [6, 0]], color: 'green'}, {angle: [O, P(-60), [6, 0]], right: true, color: 'muted'}, pt('B', P(-60), 's')]},
              {math: 'TA = TB = \\sqrt{OT^2 - r^2}', id: 't1'}]},
          {say: 'The alternate segment theorem: the angle between a tangent and a chord equals the angle the chord makes in the other segment.',
            do: [{clear: 'figure'},
              {draw: [CIRC, {seg: [tanEnd(270, -4), tanEnd(270, 4)], color: 'green'}, {poly: [P(270), P(150), P(40)], color: 'blue'}, pt('A', P(270), 's'), pt('B', P(40), 'ne'), pt('C', P(150), 'nw'),
                {angle: [tanEnd(270, 4), P(270), P(40)], label: '$65^\\circ$', color: 'yellow'}, {angle: [P(270), P(150), P(40)], label: '$65^\\circ$', color: 'yellow'}]},
              {math: '\\angle TAB = \\angle ACB', id: 't2'}, {box: 't2'}]},
          {say: 'Equal tangents also give the incircle. The tangent lengths from the corners of a triangle are s minus a, s minus b and s minus c, where s is half the perimeter.',
            do: [{math: '\\text{tangent lengths: } s - a,\\ s - b,\\ s - c', id: 't3'}]}
        ]
      },
      {
        chapter: 'Intersecting chords',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'Two chords cross at X. Then X A times X B equals X C times X D.',
            do: [{title: 'Power of a point'},
              {draw: [CIRC, {seg: chordThrough(IC.X, 110), id: 'ch1', color: 'blue'}, {seg: chordThrough(IC.X, 20), id: 'ch2', color: 'green'}, pt('X', IC.X, 'e')]},
              {math: 'XA \\cdot XB = XC \\cdot XD', id: 'p1'}]},
          {say: 'Why? Join A to C and B to D. The angles at A and D stand on the same arc, and the angles at X are vertically opposite. So the two triangles are similar.',
            do: [{draw: [{seg: [chordThrough(IC.X, 110)[0], chordThrough(IC.X, 20)[0]], color: 'muted', dashed: true}, {seg: [chordThrough(IC.X, 110)[1], chordThrough(IC.X, 20)[1]], color: 'muted', dashed: true}]},
              {math: '\\triangle XAC \\sim \\triangle XDB \\Rightarrow \\frac{XA}{XD} = \\frac{XC}{XB}', id: 'p2'}]},
          {say: 'Spin one chord about X. The two pieces change, but their product stays the same. It equals r squared minus O X squared.',
            do: [...[150, 60, 110].map((d, i) => ({animate: {id: 'ch1', to: {seg: chordThrough(IC.X, d)}, dur: 1}, at: 1.1 * i})),
              {math: 'XA \\cdot XB = r^2 - OX^2', id: 'p3'}, {box: 'p3'}]},
          {say: 'Example. With X A four, X B six and X C three, X D must be eight, because four times six is three times eight.',
            do: [{math: '4 \\times 6 = 3 \\times XD \\Rightarrow XD = 8', id: 'p4'}]}
        ]
      },
      {
        chapter: 'Secants and tangents',
        layout: 'split',
        figure: {view: [-3.6, 6, -4, 4], equal: true},
        beats: [
          {say: 'Now let P be outside. A line from P cuts the circle at A and then B. Again the product P A times P B is the same for every line.',
            do: [{title: 'Secants and tangents'},
              {draw: [CIRC, pt('P', SEC.P, 'e'), {seg: [SEC.P, secantThrough(170)[1]], id: 'sec', color: 'blue'},
                {point: secantThrough(170)[0], id: 'pa', color: 'yellow', label: '$A$', anchor: 'n'}, {point: secantThrough(170)[1], id: 'pb', color: 'yellow', label: '$B$', anchor: 'w'}]},
              {math: 'PA \\cdot PB = PC \\cdot PD', id: 's1'}]},
          {say: 'Swing the line up until it just touches the circle. A and B run together into the point of contact T.',
            do: [...[160, 152, TAN_DEG].map((d, i) => [{animate: {id: 'sec', to: {seg: [SEC.P, secantThrough(d)[1]]}, dur: 0.9}, at: 0.95 * i},
              {animate: {id: 'pa', to: {point: secantThrough(d)[0]}, dur: 0.9}, at: 0.95 * i}, {animate: {id: 'pb', to: {point: secantThrough(d)[1]}, dur: 0.9}, at: 0.95 * i}]).flat()]},
          {say: 'So the tangent squared equals P A times P B. Always multiply distances from P: the near point times the far point.',
            do: [{math: 'PT^2 = PA \\cdot PB = OP^2 - r^2', id: 's2'}, {box: 's2'}]},
          {say: 'Your turn. The tangent from P is six, and a secant from P has its near point four from P. How long is the chord A B?',
            do: [{try: '$PT = 6$, $PA = 4$. Find $AB$.', seconds: 8}]},
          {say: 'Six squared is thirty six, which is four times P B. So P B is nine, and the chord A B is five.',
            do: [{answer: '$36 = 4 \\cdot PB$, so $PB = 9$ and $AB = 5$'}]}
        ]
      },
      {
        chapter: 'Right triangles',
        layout: 'split',
        figure: SQ,
        beats: [
          {say: 'For a right triangle, the circles are easy. The hypotenuse is a diameter of the circumcircle, so R is half the hypotenuse.',
            do: [{title: 'Inradius and circumradius'},
              {draw: [{poly: [RT.C, RT.A, RT.B], color: 'blue', fill: true}, {angle: [RT.B, RT.C, RT.A], right: true, color: 'muted'}, {circle: [[0, 0], 2.5], color: 'white'},
                pt('C', RT.C, 'sw'), pt('A', RT.A, 'nw'), pt('B', RT.B, 'se')]},
              {math: 'R = \\tfrac{c}{2}', id: 'h1'}]},
          {say: 'The incircle touches the legs a distance r from the right angle, making a little square. The tangents from A and B are a minus r and b minus r.',
            do: [{draw: [{circle: [RT.I, 1], color: 'yellow'}, {poly: [RT.C, [-1, -1.5], RT.I, [-2, -0.5]], color: 'yellow'}]}]},
          {say: 'Those two tangents make up the hypotenuse. So c equals a plus b minus two r, and r is a plus b minus c, over two.',
            do: [{math: 'c = (a - r) + (b - r) \\Rightarrow r = \\frac{a + b - c}{2}', id: 'h2'}, {box: 'h2'}]},
          {say: 'For the three four five triangle, r is one and R is two and a half.',
            do: [{math: '(3, 4, 5): \\quad r = 1, \\quad R = \\tfrac{5}{2}', id: 'h3'}]},
          {say: 'For any triangle, joining the incentre to the corners splits it into three triangles of height r. So the area is r times s, the semiperimeter. Here one times six is six.',
            do: [{math: '\\text{area} = rs: \\quad 1 \\times 6 = 6', id: 'h4'}, {box: 'h4'}]}
        ]
      },
      {
        chapter: 'Traps and recap',
        layout: 'board',
        beats: [
          {say: 'Two traps. In the secant rule, multiply P A by P B, the whole distance, not by the chord A B. And it is opposite angles of a cyclic quadrilateral that add to one hundred and eighty, not neighbours.',
            do: [{title: 'Traps'}, {list: ['$PT^2 = PA \\cdot PB$, not $PA \\cdot AB$', 'Opposite angles of a cyclic quadrilateral: $180^\\circ$']}]},
          {say: 'To recap. The angle at the centre is twice the angle at the circumference, angles in the same segment are equal, and tangents meet radii at right angles.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$\\angle AOB = 2\\angle ACB$; same segment equal', 'Tangent $\\perp$ radius; equal tangents; alternate segment']}]},
          {say: 'The power of a point turns chords, secants and tangents into one product. And for a right triangle, R is c over two and r is a plus b minus c over two. Now try the practice questions.',
            do: [{list: ['$XA \\cdot XB = XC \\cdot XD$, $PT^2 = PA \\cdot PB$', '$R = \\frac{c}{2}$, $r = \\frac{a + b - c}{2}$']}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
