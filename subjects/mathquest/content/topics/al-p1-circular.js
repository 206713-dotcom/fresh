// 1.4 Circular measure (9709 P1 1.4): radians, s = r*theta, A = (1/2) r^2 theta, perimeters, major sectors, chords,
// triangles and segments, and exam-style regions with tangents and chords. Trig graphs, identities and equations are
// left to 1.5 Trigonometry; the 0606 version of this content is the 'radians' topic.
import {tex, gcd, roundTo} from '../../js/gen.js';

// ----------------------------------------
// Helpers
// ----------------------------------------
const PI = Math.PI;
const DEG = 180 / PI;
const rd = x => Math.round(x * 1000) / 1000;
/** Point at distance r and angle a (radians) from the origin. */
const P = (r, a) => [rd(r * Math.cos(a)), rd(r * Math.sin(a))];
const arcPts = (r, a0, a1, n = 24) => Array.from({length: n + 1}, (_, i) => P(r, a0 + (a1 - a0) * i / n));
const secPts = (r, a0, a1, n = 24) => [[0, 0], ...arcPts(r, a0, a1, n)];
/** Label anchor pointing in direction a (radians). */
const anchorFor = a => {
  const x = Math.cos(a), y = Math.sin(a);
  const h = x > 0.38 ? 'e' : x < -0.38 ? 'w' : '';
  const v = y > 0.38 ? 'n' : y < -0.38 ? 's' : '';
  return (v + h) || 'e';
};
const num = x => tex.num(roundTo(x, 6));
const pt = (p, name, anchor) => ({point: p, label: `$${name}$`, anchor, color: 'white'});
/** Calculator display: truncated to d decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const UNITS = ['cm', 'cm', 'm', 'mm'];
const tenths = (r, a, b) => { const x = roundTo(r.int(a, b) / 10, 1); return x === 1 ? 1.1 : x; };   // never "1 radians"

/** n*pi/d in lowest terms. */
const red = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
/** n*pi/d (lowest terms) in TeX and in parser syntax. */
const piTex = (n, d) => (d === 1 ? (n === 1 ? '\\pi' : `${n}\\pi`) : `\\dfrac{${n === 1 ? '' : n}\\pi}{${d}}`);
const piPlain = (n, d) => (d === 1 ? (n === 1 ? 'pi' : `${n}pi`) : `${n === 1 ? '' : n}pi/${d}`);

/** Practice-card sector, radius 3, to scale (theta = minor angle if major). shade: sector | segment | none. */
function sectorFig({theta, r = '', angle = '', arc = '', chord = false, shade = 'sector', names = false, major = false}) {
  const R = 3, mid = major || theta > 1.3 ? PI / 2 : 0;
  const a0 = mid - theta / 2, a1 = mid + theta / 2, n = Math.max(16, Math.ceil(theta * 12));
  const A = P(R, a0), B = P(R, a1), items = [];
  if (major || shade === 'none') items.push({circle: [[0, 0], R], color: 'muted'});
  if (major) items.push({poly: secPts(R, a1, a0 + 2 * PI, 48), color: 'blue', fill: true});
  else if (shade !== 'none') items.push({poly: secPts(R, a0, a1, n), color: 'blue', fill: true});
  if (shade === 'segment') items.push({poly: arcPts(R, a0, a1, n), color: 'pink', fill: true});
  if (major || shade === 'none') items.push({seg: [[0, 0], A], color: 'white'}, {seg: [[0, 0], B], color: 'white'});
  if (chord) items.push({seg: [A, B], color: shade === 'none' ? 'pink' : 'white'});
  if (typeof chord === 'string') items.push({label: P(R * Math.cos(theta / 2), mid), text: chord, anchor: anchorFor(mid + PI), color: shade === 'none' ? 'pink' : 'white'});
  if (angle) {
    const d = Math.min(2.1, Math.max(1.3, 0.42 / Math.tan(theta / 2)), chord ? R * Math.cos(theta / 2) - 0.45 : 9);
    items.push({arc: [[0, 0], 0.6, a0 * DEG, a1 * DEG], color: 'yellow'}, {label: P(d, mid), text: angle, color: 'yellow'});
  }
  if (r) items.push({label: P(R / 2, a0), text: r, anchor: anchorFor(a0 - PI / 2)});
  if (arc) items.push({label: P(R, major ? mid + PI : mid), text: arc, anchor: anchorFor(major ? mid + PI : mid), color: 'pink'});
  if (names) {
    items.push(pt([0, 0], 'O', anchorFor(mid + PI)), pt(A, 'A', anchorFor(a0)), pt(B, 'B', anchorFor(a1)));
  }
  const pts = major || shade === 'none' ? [[R, R], [-R, -R]] : [[0, 0], ...arcPts(R, a0, a1, n)];
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {view: [Math.min(...xs) - 1.3, Math.max(...xs) + 1.3, Math.min(...ys) - 0.9, Math.max(...ys) + 0.9], equal: true, items};
}

/** Sector OAB (OA along the base) with the tangent at A meeting OB extended at C; region ABC shaded orange. */
function tangentFig({theta, r = '', angle = ''}) {
  const R = rd(Math.min(3.4, 4 / Math.tan(theta))), A = [R, 0], B = P(R, theta), C = [R, rd(R * Math.tan(theta))];
  return {view: [-1.2, R + 1.3, -0.9, C[1] + 0.8], equal: true, items: [
    {poly: secPts(R, 0, theta), color: 'blue', fill: true},
    {poly: [A, C, ...arcPts(R, theta, 0)], color: 'orange', fill: true},
    {seg: [[0, 0], C], color: 'white'}, {seg: [[R, -0.4], [R, C[1] + 0.4]], color: 'white'},
    {angle: [[0, 0], A, C], right: true, color: 'muted'},
    {arc: [[0, 0], 0.55, 0, theta * DEG], color: 'yellow'},
    ...(angle ? [{label: P(1.25, theta / 2), text: angle, color: 'yellow'}] : []),
    ...(r ? [{label: [R / 2, 0], text: r, anchor: 's'}] : []),
    pt([0, 0], 'O', 'w'), pt(A, 'A', 'se'), pt(B, 'B', 'nw'), pt(C, 'C', 'e')]};
}

/** Equilateral triangle ABC (side 4 units) with an arc centred at each vertex through the other two. */
function reuleauxFig(side) {
  const A = [0, 0], B = [4, 0], C = [2, rd(2 * Math.sqrt(3))];
  const around = (c, f, t) => arcPts(4, f * PI / 180, t * PI / 180, 16).map(([x, y]) => [rd(c[0] + x), rd(c[1] + y)]);
  return {view: [-1.1, 5.1, -1.1, 4.2], equal: true, items: [
    {poly: [...around(C, 240, 300), ...around(A, 0, 60), ...around(B, 120, 180)], color: 'blue', fill: true},
    {poly: [A, B, C], color: 'white', dashed: true},
    {label: [2, 0], text: side, anchor: 'n'},
    pt(A, 'A', 'w'), pt(B, 'B', 'e'), pt(C, 'C', 'n')]};
}

// Video: pendulum of length 4 through 0.5 rad; a string of length 3 bent onto the arc from 0 to 1 rad;
// segment of radius 3.5 and angle pi/3; exam sector of radius 3.4 (10 cm), angle 0.8, tangent at A meets OB at C.
const PL = [-0.99, -3.876], PR = [0.99, -3.876], PA = [255.676, 284.324];
const STR_UP = Array.from({length: 21}, (_, i) => [3, rd(3 * i / 20)]), STR_ARC = arcPts(3, 0, 1, 20);
const SA = P(3.5, PI / 3), SB = P(3.5, 2 * PI / 3), SEC = secPts(3.5, PI / 3, 2 * PI / 3), SEG = arcPts(3.5, PI / 3, 2 * PI / 3);
const TR = 3.4, TTH = 0.8, TA = [TR, 0], TB = P(TR, TTH), TC = [TR, rd(TR * Math.tan(TTH))];
/** Video sector of radius 3 from angle 0 to th, with its arc, angle mark and radius label. */
const vSector = (th, ang, rad) => [{poly: secPts(3, 0, th, 40), color: 'blue', fill: true}, {arc: [[0, 0], 3, 0, th * DEG], color: 'pink'},
  {arc: [[0, 0], 0.9, 0, th * DEG], color: 'yellow'}, {label: P(1.35, th / 2), text: ang, color: 'yellow'}, {label: [1.5, 0], text: rad, anchor: 's'}];

export default {
  id: 'al-p1-circular',
  title: '1.4 Circular measure',
  unit: 'al-p1',
  tier: 'pure1',
  requires: [],
  syllabus: {'9709': ['1.4']},
  summary: 'Use radians to find arc lengths, sector areas, chords and segments, and to solve exam problems built from sectors and triangles.',

  // ----------------------------------------
  learn: {
    intro: 'Sectors and segments are in almost every Paper 1: shaded regions bounded by arcs, tangents and chords. In radians, arc length and sector area become one-line multiplications, and calculus later assumes radians too.',
    sections: [
      {
        title: 'Radians: an angle measured by the circle',
        body: [
          'Bend a string as long as the radius round the edge of a circle. The angle it makes at the centre is **one radian**: an angle in radians counts how many radius lengths fit along its arc.',
          'Half the circumference is $\\pi r$, so $\\pi$ radius lengths fit round a half turn: $\\pi$ radians $= 180^\\circ$, and $1$ radian $\\approx 57.3^\\circ$.',
          'Multiply degrees by $\\dfrac{\\pi}{180}$ to get radians, and radians by $\\dfrac{180}{\\pi}$ to get degrees. Exact answers stay as multiples of $\\pi$: $135^\\circ = \\dfrac{3\\pi}{4}$.'
        ],
        formula: '\\pi \\text{ rad} = 180^\\circ',
        tip: 'Know $\\frac{\\pi}{6} = 30^\\circ$, $\\frac{\\pi}{4} = 45^\\circ$, $\\frac{\\pi}{3} = 60^\\circ$, $\\frac{\\pi}{2} = 90^\\circ$ by heart. An angle with no degree sign is in radians.'
      },
      {
        title: 'Arc length and sector area',
        body: [
          'A **sector** is the slice between two radii and an arc. Each radian of angle gives one radius of arc, so an angle of $\\theta$ radians gives an arc of length $s = r\\theta$.',
          'The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the whole circle, so its area is $\\dfrac{\\theta}{2\\pi} \\times \\pi r^2 = \\tfrac12 r^2\\theta$.',
          'The perimeter of a sector is the arc **plus both radii**: $2r + r\\theta$. For the major sector, use the reflex angle $2\\pi - \\theta$.'
        ],
        formula: 's = r\\theta \\qquad A = \\tfrac12 r^2\\theta',
        tip: 'Both formulas need $\\theta$ in radians: convert degrees first. Sense check: no arc can be longer than the whole circumference, $2\\pi r$.'
      },
      {
        title: 'Chords, triangles and segments',
        body: [
          'The two radii and the chord $AB$ make an isosceles triangle $OAB$. Using $\\tfrac12 ab\\sin C$, its area is $\\tfrac12 r^2\\sin\\theta$.',
          'The line from $O$ to the midpoint of $AB$ is perpendicular to the chord and halves the angle, so $AB = 2r\\sin\\dfrac{\\theta}{2}$. The cosine rule gives the same length.',
          'A **segment** lies between a chord and its arc: sector minus triangle, so its area is $\\tfrac12 r^2(\\theta - \\sin\\theta)$. Its perimeter is the arc plus the chord.'
        ],
        formula: '\\text{segment} = \\tfrac12 r^2(\\theta - \\sin\\theta)',
        tip: 'Use **radian mode** for $\\sin\\theta$ when $\\theta$ is like $1.2$. In degree mode, $\\sin 1.2 = 0.0209\\ldots$: nonsense here.'
      },
      {
        title: 'Exam problems: build the region from pieces',
        body: [
          'Split a shaded region into pieces you can find (sectors, triangles, segments), then add or subtract them.',
          'Look for right angles: a tangent is perpendicular to the radius at its point of contact, and the line from the centre to the midpoint of a chord is perpendicular to the chord. Then use $\\sin$, $\\cos$ and $\\tan$ in radian mode.',
          'Keep exact values ($\\pi$, $\\sqrt{3}$) when asked for them, and full calculator values until the final rounding.'
        ],
        tip: 'For "Show that $AC = 10.30$ cm, correct to 4 significant figures", write a more accurate value first ($10.2963\\ldots$), then round.'
      }
    ],
    keyFacts: [
      {label: 'Radians and degrees', tex: '\\pi \\text{ rad} = 180^\\circ'},
      {label: 'Arc length ($\\theta$ in radians)', tex: 's = r\\theta'},
      {label: 'Sector area ($\\theta$ in radians)', tex: 'A = \\tfrac12 r^2\\theta'},
      {label: 'Chord subtending $\\theta$ at the centre', tex: 'AB = 2r\\sin\\tfrac{\\theta}{2}'},
      {label: 'Triangle made by two radii', tex: '\\text{area} = \\tfrac12 r^2\\sin\\theta'},
      {label: 'Segment area', tex: '\\tfrac12 r^2(\\theta - \\sin\\theta)'}
    ]
  },

  // ----------------------------------------
  examples: [
    {
      title: 'Arc, perimeter and area',
      level: 1,
      question: 'A sector of a circle has radius $6$ cm and angle $1.5$ radians. Find (a) the arc length, (b) the perimeter of the sector, (c) the area of the sector.',
      steps: [
        {text: 'The angle is already in radians, so the arc length is the radius times the angle.', tex: 's = r\\theta = 6 \\times 1.5 = 9 \\text{ cm}'},
        {text: 'The perimeter goes all the way round the sector: the curved arc **and** the two straight radii.', tex: 'P = 6 + 6 + 9 = 21 \\text{ cm}'},
        {text: 'For the area use $\\tfrac12 r^2\\theta$: square the radius, multiply by the angle, then halve.', tex: 'A = \\tfrac12 \\times 6^2 \\times 1.5 = \\tfrac12 \\times 36 \\times 1.5 = 27 \\text{ cm}^2'},
        {text: 'Sense check: $1.5$ is just under $\\frac{\\pi}{2} \\approx 1.57$, so the area should be just under a quarter of the circle, $9\\pi \\approx 28.3$ cm². It is.'}
      ],
      answer: '(a) $9$ cm (b) $21$ cm (c) $27$ cm²'
    },
    {
      title: 'An exact segment',
      level: 2,
      question: 'A chord $AB$ of a circle with centre $O$ and radius $8$ cm subtends an angle of $\\dfrac{\\pi}{3}$ at $O$. Find the exact area and the exact perimeter of the minor segment cut off by $AB$.',
      steps: [
        {text: 'The segment is the sector $OAB$ with the triangle $OAB$ taken away, so find both areas.', tex: '\\text{segment} = \\text{sector} - \\text{triangle}'},
        {text: 'Sector area, with the angle $\\frac{\\pi}{3}$ already in radians.', tex: '\\tfrac12 \\times 8^2 \\times \\dfrac{\\pi}{3} = \\dfrac{32\\pi}{3}'},
        {text: 'Two sides of $8$ cm with the angle $\\frac{\\pi}{3}$ between them: use $\\tfrac12 ab\\sin C$, with the exact value $\\sin\\frac{\\pi}{3} = \\frac{\\sqrt{3}}{2}$.', tex: '\\tfrac12 \\times 8 \\times 8 \\times \\dfrac{\\sqrt{3}}{2} = 16\\sqrt{3}'},
        {text: 'Subtract to get the segment.', tex: '\\text{area} = \\dfrac{32\\pi}{3} - 16\\sqrt{3} \\text{ cm}^2 \\approx 5.80 \\text{ cm}^2'},
        {text: 'The perimeter is the arc plus the chord. Triangle $OAB$ is isosceles with a $60^\\circ$ angle, so it is equilateral and $AB = 8$ cm.', tex: '\\text{perimeter} = 8 \\times \\dfrac{\\pi}{3} + 8 = \\dfrac{8\\pi}{3} + 8 \\text{ cm}'}
      ],
      answer: 'Area $\\left(\\dfrac{32\\pi}{3} - 16\\sqrt{3}\\right)$ cm², perimeter $\\left(\\dfrac{8\\pi}{3} + 8\\right)$ cm'
    },
    {
      title: 'Exam-style: a sector and a tangent',
      level: 3,
      question: 'Sector $OAB$ has centre $O$, radius $10$ cm and angle $AOB = 0.8$ radians. The tangent at $A$ meets $OB$ extended at $C$. Region $R$ is bounded by $AC$, $CB$ and the arc $AB$. (a) Show that $AC = 10.30$ cm, correct to 4 significant figures. (b) Find the perimeter of $R$. (c) Find the area of $R$.',
      steps: [
        {text: 'A tangent is perpendicular to the radius, so triangle $OAC$ has a right angle at $A$. $AC$ is opposite the angle and $OA$ adjacent: use tan, in radian mode.', tex: 'AC = 10\\tan 0.8 = 10.2963\\ldots = 10.30 \\text{ cm (4 s.f.)}'},
        {text: 'For the perimeter we also need $BC$: find the hypotenuse $OC$ with cosine, then take away the radius.', tex: 'OC = \\dfrac{10}{\\cos 0.8} = 14.3532\\ldots \\quad BC = 4.3532\\ldots'},
        {text: 'Add the two straight edges and the arc, $r\\theta = 8$ cm.', tex: '10.2963\\ldots + 4.3532\\ldots + 8 = 22.649\\ldots \\approx 22.6 \\text{ cm}'},
        {text: '$R$ is triangle $OAC$ with sector $OAB$ taken out. Keep the full value of $AC$.', tex: '\\triangle OAC = \\tfrac12 \\times 10 \\times 10.2963\\ldots = 51.481\\ldots'},
        {text: 'The sector is $\\tfrac12 \\times 10^2 \\times 0.8 = 40$. Subtract, rounding only at the end.', tex: '\\text{area of } R = 51.481\\ldots - 40 \\approx 11.5 \\text{ cm}^2'}
      ],
      answer: '(a) $AC = 10.2963\\ldots = 10.30$ cm (b) $22.6$ cm (c) $11.5$ cm²'
    }
  ],

  // ----------------------------------------
  mistakes: [
    {
      wrong: 'Using the angle in degrees in $s = r\\theta$: a sector of radius $9$ cm and angle $120^\\circ$ has arc $9 \\times 120 = 1080$ cm.',
      right: 'Convert first: $120^\\circ = \\dfrac{2\\pi}{3}$, so $s = 9 \\times \\dfrac{2\\pi}{3} = 6\\pi \\approx 18.8$ cm.',
      why: '$s = r\\theta$ comes from "one radian gives one radius of arc", so it only works in radians. Sense check: the whole circumference is only $18\\pi \\approx 56.5$ cm.'
    },
    {
      wrong: 'Giving the arc length as the perimeter: a sector of radius $5$ cm and angle $0.8$ radians has perimeter $5 \\times 0.8 = 4$ cm.',
      right: 'The perimeter includes both radii: $4 + 5 + 5 = 14$ cm.',
      why: 'A perimeter is the whole boundary. A sector has three edges: the arc and two radii. (A segment has two: the arc and the chord.)'
    },
    {
      wrong: 'Finding $\\sin 1.2$ in degree mode for a segment of radius $5$ cm and angle $1.2$ radians: $\\tfrac12 \\times 25 \\times (1.2 - 0.0209) \\approx 14.7$ cm².',
      right: 'In radian mode $\\sin 1.2 = 0.9320\\ldots$, so the segment is $\\tfrac12 \\times 25 \\times (1.2 - 0.9320\\ldots) \\approx 3.35$ cm².',
      why: 'The angle is in radians, so the calculator must be too. Sense check: the whole sector is only $15$ cm², and the triangle fills most of it.'
    }
  ],

  // ----------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Convert $150^\\circ$ to radians, giving your answer in terms of $\\pi$.',
      answer: {type: 'expr', value: '5pi/6', vars: []},
      hint: 'Multiply by $\\dfrac{\\pi}{180}$, then simplify the fraction.',
      solution: ['$150^\\circ = 150 \\times \\dfrac{\\pi}{180} = \\dfrac{150}{180}\\pi$', '$\\dfrac{150}{180} = \\dfrac{5}{6}$, so $150^\\circ = \\dfrac{5\\pi}{6}$ radians']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Convert $\\dfrac{7\\pi}{12}$ radians to degrees.',
      answer: {type: 'number', value: 105, unit: '°'},
      hint: '$\\pi$ radians is $180^\\circ$, so multiply by $\\dfrac{180}{\\pi}$.',
      solution: ['$\\dfrac{7\\pi}{12} \\times \\dfrac{180^\\circ}{\\pi} = \\dfrac{7 \\times 180^\\circ}{12}$', '$= 7 \\times 15^\\circ = 105^\\circ$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'An arc of length $15$ cm is drawn on a circle of radius $12$ cm. Find the angle $\\theta$ that the arc subtends at the centre, in radians.',
      figure: sectorFig({theta: 1.25, r: '$12$ cm', arc: '$15$ cm', angle: '$\\theta$'}),
      answer: {type: 'number', value: 1.25, unit: 'rad'},
      hint: 'Use $s = r\\theta$ and rearrange for $\\theta$.',
      solution: ['$s = r\\theta$, so $15 = 12\\theta$', '$\\theta = \\dfrac{15}{12} = 1.25$ radians']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A sector has radius $6$ cm and angle $1.4$ radians. Find the perimeter of the sector.',
      figure: sectorFig({theta: 1.4, r: '$6$ cm', angle: '$1.4$ rad'}),
      answer: {type: 'number', value: 20.4, unit: 'cm'},
      hint: 'The perimeter is the whole boundary: the arc and the two straight edges.',
      solution: ['Arc: $s = 6 \\times 1.4 = 8.4$ cm', 'Perimeter $= 6 + 6 + 8.4 = 20.4$ cm']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A sector has radius $10$ cm and angle $36^\\circ$. What is the length of its arc?',
      answer: {type: 'mcq', choices: ['$2\\pi$ cm', '$360$ cm', '$4\\pi$ cm', '$\\dfrac{\\pi}{5}$ cm'], correct: 0,
        why: {1: 'You put $\\theta = 36$ into $s = r\\theta$, but the formula needs radians: $36^\\circ = \\frac{\\pi}{5}$.',
          2: 'You took $\\frac{36}{180}$ of the circumference. A full turn is $360^\\circ$; it is $\\pi$ radians, not the whole circle, that equals $180^\\circ$.',
          3: '$\\frac{\\pi}{5}$ is the angle in radians. Multiply it by the radius to get the arc length.'}},
      hint: 'Convert the angle to radians first, then use $s = r\\theta$.',
      solution: ['$36^\\circ = 36 \\times \\dfrac{\\pi}{180} = \\dfrac{\\pi}{5}$', '$s = 10 \\times \\dfrac{\\pi}{5} = 2\\pi$ cm']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A sector of a circle of radius $5$ cm has area $30$ cm². Find the angle $\\theta$ of the sector, in radians.',
      figure: sectorFig({theta: 2.4, r: '$5$ cm', angle: '$\\theta$'}),
      answer: {type: 'number', value: 2.4, unit: 'rad'},
      hint: 'Put the numbers into $A = \\tfrac12 r^2\\theta$ and solve for $\\theta$.',
      solution: ['$\\tfrac12 \\times 5^2 \\times \\theta = 30$', '$12.5\\theta = 30$', '$\\theta = 30 \\div 12.5 = 2.4$ radians']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Points $A$ and $B$ lie on a circle with centre $O$ and radius $8$ cm, and angle $AOB = \\dfrac{\\pi}{4}$. Find the exact area of the major sector $AOB$, in cm², in terms of $\\pi$.',
      figure: sectorFig({theta: PI / 4, major: true, r: '$8$ cm', angle: '$\\frac{\\pi}{4}$', names: true}),
      answer: {type: 'expr', value: '56pi', vars: []},
      hint: 'The major sector uses the reflex angle: a full turn, $2\\pi$, minus the minor angle.',
      solution: ['Major angle: $2\\pi - \\dfrac{\\pi}{4} = \\dfrac{7\\pi}{4}$', 'Area $= \\tfrac12 \\times 8^2 \\times \\dfrac{7\\pi}{4} = 32 \\times \\dfrac{7\\pi}{4} = 56\\pi$ cm²']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A chord $AB$ subtends an angle of $\\dfrac{2\\pi}{3}$ at the centre $O$ of a circle of radius $6$ cm. Find the exact length of $AB$, in cm.',
      figure: sectorFig({theta: 2 * PI / 3, shade: 'none', chord: true, r: '$6$ cm', angle: '$\\frac{2\\pi}{3}$', names: true}),
      answer: {type: 'expr', value: '6sqrt(3)', vars: []},
      hint: 'Join $O$ to the midpoint of $AB$: two right-angled triangles. What is the angle at $O$ in each?',
      solution: ['Each right-angled triangle has hypotenuse $6$ and angle $\\dfrac{\\pi}{3}$ at $O$.', 'Half the chord $= 6\\sin\\dfrac{\\pi}{3} = 6 \\times \\dfrac{\\sqrt{3}}{2} = 3\\sqrt{3}$', '$AB = 2 \\times 3\\sqrt{3} = 6\\sqrt{3}$ cm']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'A chord cuts off a minor segment from a circle of radius $6$ cm. The chord subtends an angle of $1.1$ radians at the centre. Find the area of the minor segment, correct to 3 significant figures.',
      figure: sectorFig({theta: 1.1, shade: 'segment', chord: true, r: '$6$ cm', angle: '$1.1$ rad'}),
      answer: {type: 'number', value: 18 * (1.1 - Math.sin(1.1)), sf: 3, unit: 'cm²'},
      hint: 'Segment = sector − triangle. Check that your calculator is in radian mode.',
      solution: ['Sector: $\\tfrac12 \\times 6^2 \\times 1.1 = 19.8$', 'Triangle: $\\tfrac12 \\times 6^2 \\times \\sin 1.1 = 18 \\times 0.8912\\ldots = 16.041\\ldots$', 'Segment $= 19.8 - 16.041\\ldots = 3.758\\ldots \\approx 3.76$ cm² (3 s.f.)']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A chord $AB$ subtends an angle of $\\theta$ radians at the centre of a circle of radius $r$. Which expression gives the perimeter of the minor segment?',
      figure: sectorFig({theta: 1.6, shade: 'segment', chord: true, r: '$r$', angle: '$\\theta$', names: true}),
      answer: {type: 'mcq', choices: ['$r\\theta + 2r\\sin\\dfrac{\\theta}{2}$', '$r\\theta + 2r$', '$r\\theta + 2r\\sin\\theta$', '$r\\theta$'], correct: 0,
        why: {1: 'That is the perimeter of the sector. The two radii are not edges of the segment: its straight edge is the chord.',
          2: 'Halve the angle: each right-angled half of triangle $OAB$ has angle $\\frac{\\theta}{2}$ at $O$, so half the chord is $r\\sin\\frac{\\theta}{2}$.',
          3: 'The segment has two edges, the arc and the chord. You left out the chord.'}},
      hint: 'The segment is bounded by two edges. Which are they, and how long is each?',
      solution: ['The segment is bounded by the arc and the chord.', 'Arc: $r\\theta$. Chord: $2r\\sin\\dfrac{\\theta}{2}$ (two right-angled halves).', 'Perimeter $= r\\theta + 2r\\sin\\dfrac{\\theta}{2}$']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'A sector of a circle has radius $r$ cm and angle $\\theta$ radians. Its perimeter is $28$ cm and its area is $40$ cm². Show that $r^2 - 14r + 40 = 0$, and hence find $\\theta$, given that $\\theta < \\pi$.',
      answer: {type: 'number', value: 0.8, unit: 'rad'},
      hint: 'Write the perimeter as $2r + r\\theta = 28$ and the area as $\\tfrac12 r^2\\theta = 40$. Replace $r\\theta$ in the area equation.',
      solution: ['Perimeter: $2r + r\\theta = 28$, so $r\\theta = 28 - 2r$.', 'Area: $\\tfrac12 r(r\\theta) = 40$, so $\\tfrac12 r(28 - 2r) = 40$: $14r - r^2 = 40$, so $r^2 - 14r + 40 = 0$.', '$(r - 4)(r - 10) = 0$, so $r = 4$ or $r = 10$.', '$r = 4$ gives $\\theta = \\dfrac{20}{4} = 5 > \\pi$; $r = 10$ gives $\\theta = \\dfrac{8}{10} = 0.8$ radians.']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'Sector $OAB$ has centre $O$, radius $8$ cm and angle $AOB = 0.9$ radians. The tangent to the circle at $A$ meets $OB$ extended at $C$. Find the area of the shaded region $ABC$, bounded by $AC$, $CB$ and the arc $AB$. Give your answer correct to 3 significant figures.',
      figure: tangentFig({theta: 0.9, r: '$8$ cm', angle: '$0.9$'}),
      answer: {type: 'number', value: 32 * Math.tan(0.9) - 28.8, sf: 3, unit: 'cm²'},
      hint: 'The tangent meets the radius $OA$ at a right angle. Find $AC$, then subtract the sector from triangle $OAC$.',
      solution: ['Angle $OAC = 90^\\circ$, so $AC = 8\\tan 0.9 = 10.081\\ldots$ cm', 'Triangle $OAC$: $\\tfrac12 \\times 8 \\times 10.081\\ldots = 40.325\\ldots$', 'Sector $OAB$: $\\tfrac12 \\times 8^2 \\times 0.9 = 28.8$', 'Shaded area $= 40.325\\ldots - 28.8 = 11.525\\ldots \\approx 11.5$ cm² (3 s.f.)']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'Points $A$ and $B$ lie on a circle with centre $O$ and radius $7$ cm. The chord $AB$ has length $10$ cm. Find the area of the minor segment cut off by $AB$, correct to 3 significant figures.',
      figure: sectorFig({theta: 2 * Math.asin(5 / 7), shade: 'segment', chord: '$10$ cm', r: '$7$ cm', names: true}),
      answer: {type: 'number', value: 24.5 * (2 * Math.asin(5 / 7) - Math.sin(2 * Math.asin(5 / 7))), sf: 3, unit: 'cm²'},
      hint: 'Find angle $AOB$ first: joining $O$ to the midpoint of $AB$ gives right-angled triangles with hypotenuse $7$ and opposite side $5$.',
      solution: ['$\\sin\\tfrac12\\theta = \\dfrac{5}{7}$, so $\\tfrac12\\theta = 0.7956\\ldots$ and $\\theta = 1.5912\\ldots$ radians.', 'Sector: $\\tfrac12 \\times 7^2 \\times 1.5912\\ldots = 38.984\\ldots$; triangle: $\\tfrac12 \\times 7^2 \\sin 1.5912\\ldots = 24.494\\ldots$', 'Segment $= 38.984\\ldots - 24.494\\ldots \\approx 14.5$ cm² (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$ABC$ is an equilateral triangle with sides of $6$ cm. Three arcs are drawn: arc $BC$ with centre $A$, arc $CA$ with centre $B$ and arc $AB$ with centre $C$, each of radius $6$ cm. Find the exact area, in cm², of the shape bounded by the three arcs.',
      figure: reuleauxFig('$6$ cm'),
      answer: {type: 'expr', value: '18pi-18sqrt(3)', vars: []},
      hint: 'The shape is the triangle plus three equal segments. Each segment is a sector of angle $\\dfrac{\\pi}{3}$ minus the triangle.',
      solution: ['Triangle: $\\tfrac12 \\times 6 \\times 6 \\times \\sin\\dfrac{\\pi}{3} = 9\\sqrt{3}$', 'One sector: $\\tfrac12 \\times 6^2 \\times \\dfrac{\\pi}{3} = 6\\pi$, so one segment is $6\\pi - 9\\sqrt{3}$.', 'Shape $= 9\\sqrt{3} + 3(6\\pi - 9\\sqrt{3}) = 18\\pi - 18\\sqrt{3}$ cm² $\\approx 25.4$ cm²']
    }
  ],

  // ----------------------------------------
  generators: [
    {
      // Degrees to radians (exact or 3 s.f.) and radians to degrees (exact or 1 d.p.)
      id: 'g-convert', level: 1,
      make(r) {
        const kind = r.pick(['d2r', 'd2r', 'r2d', 'r2d', 'dec2d', 'd2dec']);
        if (kind === 'd2r') {
          const d = r.pick([15, 20, 30, 36, 40, 45, 60, 72, 75, 80, 90, 100, 105, 108, 120, 135, 140, 144, 150, 160, 165, 200, 210, 225, 240, 252, 270, 288, 300, 315, 330]);
          const [p, q] = red(d, 180);
          return {
            level: 1, calc: false,
            prompt: `Convert $${d}^\\circ$ to radians, giving your answer in terms of $\\pi$.`,
            answer: {type: 'expr', value: piPlain(p, q), vars: []},
            hint: 'Half a turn is $\\pi$ radians and also $180^\\circ$. Multiply by $\\dfrac{\\pi}{180}$ and simplify.',
            solution: [`$${d}^\\circ = ${d} \\times \\dfrac{\\pi}{180} = \\dfrac{${d}}{180}\\pi$`, `$\\dfrac{${d}}{180} = ${tex.frac(p, q)}$, so $${d}^\\circ = ${piTex(p, q)}$ radians`]
          };
        }
        if (kind === 'r2d') {
          const q = r.pick([2, 3, 4, 5, 6, 9, 10, 12, 18]);
          let p = r.int(1, 2 * q - 1);
          while (gcd(p, q) !== 1) p++;
          const deg = 180 * p / q;
          return {
            level: 1, calc: false,
            prompt: `Convert $${piTex(p, q)}$ radians to degrees.`,
            answer: {type: 'number', value: deg, unit: '°'},
            hint: '$\\pi$ radians is $180^\\circ$, so multiply by $\\dfrac{180}{\\pi}$.',
            solution: [`$${piTex(p, q)} \\times \\dfrac{180^\\circ}{\\pi} = \\dfrac{${p === 1 ? '' : `${p} \\times `}180^\\circ}{${q}}$`, `$= ${deg}^\\circ$`]
          };
        }
        if (kind === 'dec2d') {
          const x = tenths(r, 3, 30), deg = x * DEG;
          return {
            level: 1, calc: true,
            prompt: `Convert $${num(x)}$ radians to degrees, correct to 1 decimal place.`,
            answer: {type: 'number', value: deg, dp: 1, unit: '°'},
            hint: 'Multiply by $\\dfrac{180}{\\pi}$. One radian is a little under $60^\\circ$.',
            solution: [`$${num(x)} \\times \\dfrac{180}{\\pi} = ${calc(deg)}$`, `$= ${shown(deg, {dp: 1})}^\\circ$ (1 d.p.)`]
          };
        }
        const d = r.pick([25, 35, 50, 70, 85, 110, 115, 130, 155, 170, 190, 230, 250, 260, 320]), x = d / DEG;
        return {
          level: 1, calc: true,
          prompt: `Convert $${d}^\\circ$ to radians, correct to 3 significant figures.`,
          answer: {type: 'number', value: x, sf: 3, unit: 'rad'},
          hint: 'Multiply by $\\dfrac{\\pi}{180}$. Keep the full calculator value until you round.',
          solution: [`$${d} \\times \\dfrac{\\pi}{180} = ${calc(x, 4)}$`, `$= ${shown(x, {sf: 3})}$ radians (3 s.f.)`]
        };
      }
    },
    {
      // Arc length, sector area or sector perimeter from r and theta (radians), with or without a diagram
      id: 'g-arc-area', level: 1,
      make(r) {
        const R = r.int(2, 12), ask = r.pick(['arc', 'area', 'perim']), u = r.pick(UNITS);
        let th = tenths(r, 4, 25);
        if (ask === 'area' && R % 2 === 1 && Math.round(th * 10) % 2 === 1) th = roundTo(th + 0.1, 1);
        const s = roundTo(R * th, 6), A = roundTo(R * R * th / 2, 6), per = roundTo(2 * R + s, 6);
        const ctx = ask !== 'perim' && r.chance(0.35);
        const intro = `A sector $OAB$ of a circle has radius $${R}$ ${u} and angle $AOB = ${num(th)}$ radians.`;
        const fig = !ctx && r.chance(0.6) ? {figure: sectorFig({theta: th, r: `$${R}$ ${u}`, angle: `$${num(th)}$ rad`, arc: ask === 'arc' ? '$s$' : ''})} : {};
        if (ask === 'arc') {
          return {
            level: 1, calc: false,
            prompt: ctx ? `A pendulum $${R}$ ${u} long swings through an angle of $${num(th)}$ radians. How far does the end of the pendulum travel along its arc in one swing?`
              : `${intro} Find the length of the arc $AB$.`,
            ...fig,
            answer: {type: 'number', value: s, unit: u},
            hint: 'With the angle in radians, the arc length is the radius times the angle.',
            solution: ['The angle is in radians, so use $s = r\\theta$.', `$s = ${R} \\times ${num(th)} = ${num(s)}$ ${u}`]
          };
        }
        if (ask === 'area') {
          return {
            level: 1, calc: true,
            prompt: ctx ? `A garden sprinkler waters a sector of lawn of radius $${R}$ m and angle $${num(th)}$ radians. Find the area of lawn that it waters.`
              : `${intro} Find the area of the sector.`,
            ...fig,
            answer: {type: 'number', value: A, unit: `${ctx ? 'm' : u}²`},
            hint: 'Use $A = \\tfrac12 r^2\\theta$: square the radius first.',
            solution: ['The angle is in radians, so use $A = \\tfrac12 r^2\\theta$.', `$A = \\tfrac12 \\times ${R}^2 \\times ${num(th)} = \\tfrac12 \\times ${R * R} \\times ${num(th)}$`, `$A = ${num(A)}$ ${ctx ? 'm' : u}²`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `${intro} Find the perimeter of the sector.`,
          ...fig,
          answer: {type: 'number', value: per, unit: u},
          hint: 'The perimeter is the arc plus the two straight edges.',
          solution: [`Arc: $s = ${R} \\times ${num(th)} = ${num(s)}$ ${u}`, `Perimeter $= ${R} + ${R} + ${num(s)} = ${num(per)}$ ${u}`]
        };
      }
    },
    {
      // Working backwards: the angle or the radius from an arc length, area or perimeter
      id: 'g-find', level: 2,
      make(r) {
        const R = r.int(3, 12), th = tenths(r, 3, 25), u = r.pick(UNITS);
        const s = roundTo(R * th, 6), A = roundTo(R * R * th / 2, 6), per = roundTo(2 * R + s, 6);
        const kind = r.pick(['th-s', 'th-A', 'r-A', 'th-P']);
        if (kind === 'th-s') {
          return {
            level: 2, calc: false,
            prompt: `An arc of length $${num(s)}$ ${u} lies on a circle of radius $${R}$ ${u}. Find the angle that the arc subtends at the centre, in radians.`,
            answer: {type: 'number', value: th, unit: 'rad'},
            hint: 'Rearrange $s = r\\theta$ to make $\\theta$ the subject.',
            solution: ['$s = r\\theta$, so $\\theta = \\dfrac{s}{r}$', `$\\theta = \\dfrac{${num(s)}}{${R}} = ${num(th)}$ radians`]
          };
        }
        if (kind === 'th-A') {
          return {
            level: 2, calc: false,
            prompt: `A sector of a circle of radius $${R}$ ${u} has area $${num(A)}$ ${u}². Find the angle of the sector, in radians.`,
            figure: sectorFig({theta: th, r: `$${R}$ ${u}`, angle: '$\\theta$'}),
            answer: {type: 'number', value: th, unit: 'rad'},
            hint: 'Substitute into $A = \\tfrac12 r^2\\theta$, then divide.',
            solution: [`$\\tfrac12 \\times ${R}^2 \\times \\theta = ${num(A)}$`, `$${num(R * R / 2)}\\theta = ${num(A)}$`, `$\\theta = ${num(A)} \\div ${num(R * R / 2)} = ${num(th)}$ radians`]
          };
        }
        if (kind === 'r-A') {
          return {
            level: 2, calc: false,
            prompt: `A sector has angle $${num(th)}$ radians and area $${num(A)}$ ${u}². Find the radius of the sector.`,
            answer: {type: 'number', value: R, unit: u},
            hint: 'Substitute into $A = \\tfrac12 r^2\\theta$ and solve for $r^2$ first.',
            solution: [`$\\tfrac12 r^2 \\times ${num(th)} = ${num(A)}$`, `$r^2 = \\dfrac{2 \\times ${num(A)}}{${num(th)}} = ${R * R}$`, `$r = \\sqrt{${R * R}} = ${R}$ ${u}`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `A sector of a circle of radius $${R}$ ${u} has perimeter $${num(per)}$ ${u}. Find the angle of the sector, in radians.`,
          figure: sectorFig({theta: th, r: `$${R}$ ${u}`, angle: '$\\theta$'}),
          answer: {type: 'number', value: th, unit: 'rad'},
          hint: 'The perimeter is two radii plus the arc. Take the radii away to find the arc first.',
          solution: [`$2 \\times ${R} + ${R}\\theta = ${num(per)}$`, `Arc: $${R}\\theta = ${num(per)} - ${2 * R} = ${num(s)}$`, `$\\theta = \\dfrac{${num(s)}}{${R}} = ${num(th)}$ radians`]
        };
      }
    },
    {
      // Exact arcs, areas and perimeters in terms of pi (angle in degrees or as a multiple of pi), major sectors too
      id: 'g-exact', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 6], [1, 4], [1, 3], [1, 2], [2, 3], [3, 4], [5, 6], [2, 5], [3, 5], [4, 5], [5, 4], [4, 3], [7, 6], [3, 2], [5, 3], [7, 4], [11, 6]]);
        const R = r.pick([2, 3, 4, 5, 6, 8, 9, 10, 12]), deg = 180 * p / q, inDeg = r.chance(0.4);
        let ask = r.pick(['arc', 'area', 'perim', 'major']);
        if (ask === 'major' && p >= q) ask = 'area';
        const major = ask === 'major';
        const ang = inDeg ? `${deg}^\\circ` : piTex(p, q);
        const conv = [inDeg ? `$${deg}^\\circ = ${deg} \\times \\dfrac{\\pi}{180} = ${piTex(p, q)}$ radians` : 'The angle is already in radians.'];
        const ap = major ? 2 * q - p : p;   // the angle used, as ap*pi/q
        const useAng = major ? [`The major sector has angle $2\\pi - ${piTex(p, q)} = ${piTex(ap, q)}$.`] : [];
        const figure = major || r.chance(0.5) ? {figure: sectorFig({theta: p * PI / q, major, r: `$${R}$ cm`, angle: `$${inDeg ? `${deg}^\\circ` : piTex(p, q).replace('dfrac', 'frac')}$`, names: major})} : {};
        if (ask === 'arc') {
          const [n, d] = red(R * p, q);
          return {
            level: 2, calc: false,
            prompt: `A sector has radius $${R}$ cm and angle $${ang}$. Find the exact length of its arc, in cm, in terms of $\\pi$.`,
            ...figure,
            answer: {type: 'expr', value: piPlain(n, d), vars: []},
            hint: 'Use $s = r\\theta$ with the angle in radians, and leave $\\pi$ in your answer.',
            solution: [...conv, `$s = ${R} \\times ${piTex(p, q)} = ${piTex(n, d)}$ cm`]
          };
        }
        if (ask === 'perim') {
          const [n, d] = red(R * p, q);
          return {
            level: 2, calc: false,
            prompt: `A sector has radius $${R}$ cm and angle $${ang}$. Find the exact perimeter of the sector, in cm, in terms of $\\pi$.`,
            ...figure,
            answer: {type: 'expr', value: `${2 * R}+${piPlain(n, d)}`, vars: []},
            hint: 'Find the arc with $s = r\\theta$, then add the two straight edges.',
            solution: [...conv, `Arc: $${R} \\times ${piTex(p, q)} = ${piTex(n, d)}$`, `Perimeter $= ${R} + ${R} + ${piTex(n, d)} = ${2 * R} + ${piTex(n, d)}$ cm`]
          };
        }
        const [n, d] = red(R * R * ap, 2 * q);
        return {
          level: 2, calc: false,
          prompt: major ? `Points $A$ and $B$ lie on a circle with centre $O$ and radius $${R}$ cm, and angle $AOB = ${ang}$. Find the exact area of the major sector $AOB$, in cm², in terms of $\\pi$.`
            : `A sector has radius $${R}$ cm and angle $${ang}$. Find the exact area of the sector, in cm², in terms of $\\pi$.`,
          ...figure,
          answer: {type: 'expr', value: piPlain(n, d), vars: []},
          hint: major ? 'The major sector uses the reflex angle $2\\pi - \\theta$.' : 'Use $A = \\tfrac12 r^2\\theta$ with the angle in radians, and leave $\\pi$ in your answer.',
          solution: [...conv, ...useAng, `$A = \\tfrac12 \\times ${R}^2 \\times ${piTex(ap, q)} = \\tfrac12 \\times ${R * R} \\times ${piTex(ap, q)} = ${piTex(n, d)}$ cm²`]
        };
      }
    },
    {
      // Chord length, segment area or segment perimeter (calculator, radian mode, 3 s.f.)
      id: 'g-segment', level: 2,
      make(r) {
        const R = r.int(4, 12), th = tenths(r, 6, 22), h = roundTo(th / 2, 2);
        const ask = r.pick(['seg', 'seg', 'chord', 'segP']);
        const sector = roundTo(R * R * th / 2, 6), tri = R * R * Math.sin(th) / 2, seg = sector - tri;
        const half = R * Math.sin(th / 2), chord = 2 * half, s = roundTo(R * th, 6), segP = s + chord;
        const intro = `A chord $AB$ of a circle with centre $O$ and radius $${R}$ cm subtends an angle of $${num(th)}$ radians at $O$.`;
        const figure = r.chance(0.6) ? {figure: sectorFig({theta: th, shade: 'segment', chord: true, r: `$${R}$ cm`, angle: `$${num(th)}$ rad`, names: true})} : {};
        const chordLines = [`Half of triangle $OAB$ has hypotenuse $${R}$ and angle $${num(h)}$ at $O$: half the chord is $${R}\\sin ${num(h)} = ${calc(half)}$`, `$AB = 2 \\times ${calc(half)} = ${calc(chord)}$`];
        if (ask === 'seg') {
          return {
            level: 2, calc: true,
            prompt: `${intro} Find the area of the minor segment cut off by $AB$, correct to 3 significant figures.`, ...figure,
            answer: {type: 'number', value: seg, sf: 3, unit: 'cm²'},
            hint: 'Segment = sector − triangle. Use radian mode for the sine.',
            solution: [`Sector: $\\tfrac12 \\times ${R}^2 \\times ${num(th)} = ${num(sector)}$`, `Triangle: $\\tfrac12 \\times ${R}^2 \\times \\sin ${num(th)} = ${calc(tri)}$`,
              `Segment $= ${num(sector)} - ${calc(tri)} = ${calc(seg)}$`, `$\\approx ${shown(seg, {sf: 3})}$ cm² (3 s.f.)`]
          };
        }
        if (ask === 'chord') {
          return {
            level: 2, calc: true,
            prompt: `${intro} Find the length of the chord $AB$, correct to 3 significant figures.`, ...figure,
            answer: {type: 'number', value: chord, sf: 3, unit: 'cm'},
            hint: 'The line from $O$ to the midpoint of $AB$ halves both the chord and the angle.',
            solution: [...chordLines, `$AB \\approx ${shown(chord, {sf: 3})}$ cm (3 s.f.)`]
          };
        }
        return {
          level: 2, calc: true,
          prompt: `${intro} Find the perimeter of the minor segment cut off by $AB$, correct to 3 significant figures.`, ...figure,
          answer: {type: 'number', value: segP, sf: 3, unit: 'cm'},
          hint: 'The segment has two edges: the arc and the chord.',
          solution: [`Arc: $${R} \\times ${num(th)} = ${num(s)}$`, ...chordLines,
            `Perimeter $= ${num(s)} + ${calc(chord)} = ${calc(segP)} \\approx ${shown(segP, {sf: 3})}$ cm (3 s.f.)`]
        };
      }
    },
    {
      // Exam-style regions: tangent at A (area or perimeter), or the segment cut off by a chord of given length
      id: 'g-exam', level: 3,
      make(r) {
        const kind = r.pick(['tan-area', 'tan-area', 'tan-perim', 'chord', 'chord']);
        if (kind === 'tan-area' || kind === 'tan-perim') {
          const R = r.int(4, 12), th = tenths(r, 5, 10);
          const AC = R * Math.tan(th), OC = R / Math.cos(th), BC = OC - R, arc = roundTo(R * th, 6);
          const tri = R * AC / 2, sector = roundTo(R * R * th / 2, 6), sh = tri - sector, per = AC + BC + arc;
          const intro = `Sector $OAB$ has centre $O$, radius $${R}$ cm and angle $AOB = ${num(th)}$ radians. The tangent to the circle at $A$ meets $OB$ extended at $C$.`;
          const figure = {figure: tangentFig({theta: th, r: `$${R}$ cm`, angle: `$${num(th)}$`})};
          const acLine = `Angle $OAC = 90^\\circ$ (tangent and radius), so $AC = ${R}\\tan ${num(th)} = ${calc(AC)}$`;
          if (kind === 'tan-area') {
            return {
              level: 3, calc: true,
              prompt: `${intro} Find the area of the shaded region $ABC$, bounded by $AC$, $CB$ and the arc $AB$. Give your answer correct to 3 significant figures.`, ...figure,
              answer: {type: 'number', value: sh, sf: 3, unit: 'cm²'},
              hint: 'The shaded region is triangle $OAC$ with sector $OAB$ taken out. Where is the right angle?',
              solution: [acLine, `Triangle $OAC$: $\\tfrac12 \\times ${R} \\times ${calc(AC)} = ${calc(tri)}$`, `Sector $OAB$: $\\tfrac12 \\times ${R}^2 \\times ${num(th)} = ${num(sector)}$`,
                `Shaded area $= ${calc(tri)} - ${num(sector)} = ${calc(sh)} \\approx ${shown(sh, {sf: 3})}$ cm² (3 s.f.)`]
            };
          }
          return {
            level: 3, calc: true,
            prompt: `${intro} Find the perimeter of the shaded region $ABC$, bounded by $AC$, $CB$ and the arc $AB$. Give your answer correct to 3 significant figures.`, ...figure,
            answer: {type: 'number', value: per, sf: 3, unit: 'cm'},
            hint: 'Find $AC$ and $OC$ from the right-angled triangle $OAC$; then $BC = OC - OB$. Add the arc.',
            solution: [acLine, `$OC = \\dfrac{${R}}{\\cos ${num(th)}} = ${calc(OC)}$, so $BC = ${calc(OC)} - ${R} = ${calc(BC)}$`, `Arc $AB = ${R} \\times ${num(th)} = ${num(arc)}$`,
              `Perimeter $= ${calc(AC)} + ${calc(BC)} + ${num(arc)} = ${calc(per)} \\approx ${shown(per, {sf: 3})}$ cm (3 s.f.)`]
          };
        }
        const R = r.int(5, 12), c = r.int(Math.ceil(0.6 * R), 2 * R - 1);
        const hs = Math.asin(c / (2 * R)), th = 2 * hs, seg = R * R * (th - Math.sin(th)) / 2;
        return {
          level: 3, calc: true,
          prompt: `Points $A$ and $B$ lie on a circle with centre $O$ and radius $${R}$ cm. The chord $AB$ has length $${c}$ cm. Find the area of the minor segment cut off by $AB$, correct to 3 significant figures.`,
          figure: sectorFig({theta: th, shade: 'segment', chord: `$${c}$ cm`, r: `$${R}$ cm`, names: true}),
          answer: {type: 'number', value: seg, sf: 3, unit: 'cm²'},
          hint: 'Find angle $AOB$ first (half the chord is opposite half the angle). Then segment = sector − triangle.',
          solution: [`From $O$ to the midpoint of $AB$: $\\sin\\tfrac12\\theta = \\dfrac{${num(c / 2)}}{${R}}$, so $\\tfrac12\\theta = ${calc(hs, 4)}$ and $\\theta = ${calc(th, 4)}$`,
            `Segment $= \\tfrac12 \\times ${R}^2 \\times (${calc(th, 4)} - \\sin ${calc(th, 4)}) = ${calc(seg)}$`, `$\\approx ${shown(seg, {sf: 3})}$ cm² (3 s.f.)`]
        };
      }
    },
    {
      // Perimeter and area given: form and solve a quadratic in r (wire / sector wording)
      id: 'g-perim-area', level: 3,
      make(r) {
        const [a, b] = r.pick([[2, 4], [3, 4], [2, 5], [3, 5], [4, 5], [3, 6], [3, 8], [4, 8], [5, 8], [6, 8], [7, 8], [4, 10], [5, 10], [6, 10], [7, 10], [8, 10], [9, 10], [6, 12], [9, 12]]);
        const Ptot = 2 * (a + b), Ar = a * b, k = a + b, thB = roundTo(2 * a / b, 6);
        const ask = r.pick(['radii', 'theta']);
        const setup = r.chance(0.5)
          ? `A sector of a circle has radius $r$ cm and angle $\\theta$ radians. Its perimeter is $${Ptot}$ cm and its area is $${Ar}$ cm².`
          : `A piece of wire $${Ptot}$ cm long is bent to form the boundary of a sector of a circle, with radius $r$ cm and angle $\\theta$ radians. The area of the sector is $${Ar}$ cm².`;
        const work = [`Perimeter: $2r + r\\theta = ${Ptot}$, so $r\\theta = ${Ptot} - 2r$.`, `Area: $\\tfrac12 r(r\\theta) = ${Ar}$, so $\\tfrac12 r(${Ptot} - 2r) = ${Ar}$, giving $${k}r - r^2 = ${Ar}$.`,
          `So $r^2 - ${k}r + ${Ar} = 0$, and $(r - ${a})(r - ${b}) = 0$: $r = ${a}$ or $r = ${b}$.`];
        if (ask === 'radii') {
          return {
            level: 3, calc: false,
            prompt: `${setup} Show that $r^2 - ${k}r + ${Ar} = 0$, and hence find the two possible values of $r$.`,
            answer: {type: 'set', values: [a, b]},
            hint: 'Write one equation for the perimeter and one for the area, then replace $r\\theta$ in the area equation.',
            solution: [...work, `Both are possible: $\\theta = ${tex.frac(2 * b, a)}$ or $${num(thB)}$, each less than $2\\pi$.`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `${setup} Show that $r^2 - ${k}r + ${Ar} = 0$, and hence find $\\theta$, given that $\\theta < 2$.`,
          answer: {type: 'number', value: thB, unit: 'rad'},
          hint: 'Write one equation for the perimeter and one for the area. Solve for $r$, then find $\\theta$ for each value.',
          solution: [...work, `$r = ${a}$: $\\theta = \\dfrac{${Ptot} - ${2 * a}}{${a}} = ${tex.frac(2 * b, a)}$, which is more than $2$.`, `$r = ${b}$: $\\theta = \\dfrac{${Ptot} - ${2 * b}}{${b}} = ${num(thB)}$.`]
        };
      }
    }
  ],

  // ----------------------------------------
  // Colours: sectors blue, arcs and segments pink, angles yellow, triangles green, exam region orange.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-2.8, 2.8, -4.9, 0.7], equal: true},
        beats: [
          {say: 'An eighty centimetre pendulum swings through half a radian. How far does the bob travel along its arc?',
            do: [{title: 'Circular measure'}, {text: 'An $80$ cm pendulum swings through $0.5$ radians. How far does the bob travel?'},
              {draw: [{seg: [[-1.3, 0], [1.3, 0]], color: 'white'}, {seg: [[0, 0], PL], color: 'muted', dashed: true}, {circle: [PL, 0.16], color: 'muted'},
                {seg: [[0, 0], PR], color: 'white', label: '$80$ cm', anchor: 'e'}, {circle: [PR, 0.18], color: 'yellow', fill: true}]},
              {draw: [{arc: [[0, 0], 4, PA[0], PA[1]], id: 'path', color: 'pink'}, {arc: [[0, 0], 2.6, PA[0], PA[1]], color: 'yellow', label: '$0.5$ rad', anchor: 's'},
                {label: [0, -4.15], text: '$?$', id: 'q', anchor: 's', color: 'pink'}]}]},
          {say: 'In degrees, you would need the angle over three hundred and sixty, times two pi r.',
            do: [{math: '\\text{arc} = \\dfrac{\\theta}{360} \\times 2\\pi r', id: 'deg', note: 'in degrees'}]},
          {say: 'In radians, it is one multiplication: eighty times a half, forty centimetres. Let’s see why.',
            do: [{math: '\\text{arc} = 80 \\times 0.5 = 40 \\text{ cm}', id: 'rad', note: 'in radians'}, {box: 'rad'}, {fade: 'q'},
              {draw: {label: [0, -4.15], text: '$40$ cm', anchor: 's', color: 'pink'}}]}
        ]
      },
      {
        chapter: 'What is a radian?',
        layout: 'split',
        figure: {view: [-3.9, 4.3, -3.6, 3.8], equal: true},
        beats: [
          {say: 'Here is a circle with centre O and radius r.',
            do: [{title: 'What is a radian?'},
              {draw: [{circle: [[0, 0], 3], color: 'muted'}, {point: [0, 0], label: '$O$', anchor: 's', color: 'white'},
                {seg: [[0, 0], [3, 0]], color: 'blue'}, {label: [1.6, 0], text: '$r$', anchor: 's', color: 'blue'}]}]},
          {say: 'Take a string exactly as long as the radius, and stand it at the edge.',
            do: [{draw: {poly: STR_UP, open: true, id: 'str', color: 'pink'}}, {text: 'A piece of string of length $r$'}]},
          {say: 'Now bend it round the circle. The arc it covers is exactly one radius long.',
            do: [{animate: {id: 'str', to: {poly: STR_ARC}, dur: 2}}]},
          {say: 'Join its end to the centre. The angle at the centre is one radian.',
            do: [{draw: [{seg: [[0, 0], P(3, 1)], color: 'blue'}, {arc: [[0, 0], 0.8, 0, DEG], color: 'yellow', label: '$1$ rad', anchor: 'e'}]},
              {math: '\\text{arc} = r \\quad\\Rightarrow\\quad \\theta = 1 \\text{ rad}', id: 'def'}, {box: 'def'}]},
          {say: 'Half the circumference is pi r, so pi radius lengths fit round a half turn: just over three.',
            do: [{draw: [{arc: [[0, 0], 3, DEG, 2 * DEG], color: 'green'}, {arc: [[0, 0], 3, 2 * DEG, 3 * DEG], color: 'pink'}, {arc: [[0, 0], 3, 3 * DEG, 180], color: 'orange'},
                {point: P(3, 1), color: 'white'}, {point: P(3, 2), color: 'white'}, {point: P(3, 3), color: 'white'}, {seg: [[0, 0], [-3, 0]], color: 'muted', dashed: true},
                {label: P(3.45, 0.5), text: '$1$', color: 'pink'}, {label: P(3.45, 1.5), text: '$2$', color: 'green'}, {label: P(3.45, 2.5), text: '$3$', color: 'pink'}]},
              {math: '\\text{half turn} = \\pi r \\text{ of arc}', id: 'half'}]},
          {say: 'So pi radians is one hundred and eighty degrees, and one radian is about fifty seven point three degrees.',
            do: [{math: '\\pi \\text{ rad} = 180^\\circ', id: 'pi'}, {box: 'pi'}, {math: '1 \\text{ rad} = \\dfrac{180^\\circ}{\\pi} \\approx 57.3^\\circ', id: 'one'}]}
        ]
      },
      {
        chapter: 'Converting',
        layout: 'board',
        beats: [
          {say: 'To turn degrees into radians, multiply by pi over one hundred and eighty.',
            do: [{title: 'Degrees and radians'}, {math: '\\text{degrees} \\times \\dfrac{\\pi}{180} = \\text{radians}', id: 'rule'}]},
          {say: 'Sixty degrees is sixty over one hundred and eighty of pi: pi over three.',
            do: [{math: '60^\\circ = \\dfrac{60}{180}\\pi = \\dfrac{\\pi}{3}', id: 'e1'}]},
          {say: 'One hundred and thirty five over one hundred and eighty is three quarters, so that is three pi over four.',
            do: [{math: '135^\\circ = \\dfrac{135}{180}\\pi = \\dfrac{3\\pi}{4}', id: 'e2'}]},
          {say: 'To go back, multiply by one hundred and eighty over pi. Two point five radians is about one hundred and forty three point two degrees.',
            do: [{math: '2.5 \\times \\dfrac{180}{\\pi} = 143.2^\\circ', id: 'e3', note: '1 d.p.'}]},
          {say: 'Your turn. Convert two hundred and ten degrees to radians.',
            do: [{clear: 'board'}, {text: 'Convert $210^\\circ$ to radians, as a multiple of $\\pi$.'}, {try: 'Convert $210^\\circ$ to radians.', seconds: 7}]},
          {say: 'Two hundred and ten over one hundred and eighty is seven sixths, so it is seven pi over six.',
            do: [{answer: '$210^\\circ = \\dfrac{210}{180}\\pi = \\dfrac{7\\pi}{6}$'}]}
        ]
      },
      {
        chapter: 'Arcs and sectors',
        layout: 'split',
        figure: {view: [-2, 3.8, -0.8, 3.5], equal: true},
        beats: [
          {say: 'A sector is a slice of a circle: two radii and an arc. Give it radius r and angle theta, in radians.',
            do: [{title: 'Arc length and area'},
              {draw: [{poly: secPts(3, 0, 1, 40), id: 'sec', color: 'blue', fill: true}, {arc: [[0, 0], 3, 0, DEG], id: 'arcS', color: 'pink', label: '$s$', anchor: 'ne'},
                {arc: [[0, 0], 0.9, 0, DEG], id: 'ang', color: 'yellow'}, {label: P(1.35, 0.5), id: 'angL', text: '$\\theta$', color: 'yellow'}, {label: [1.5, 0], text: '$r$', anchor: 's'}]}]},
          {say: 'Each radian of angle gives one radius of arc. So theta radians give theta lots of r.',
            do: [{math: 's = r\\theta', id: 's', note: '$\\theta$ in radians'}]},
          {say: 'Double the angle, and the arc doubles too.',
            do: [{animate: {id: 'sec', to: {poly: secPts(3, 0, 2, 40)}, dur: 1.8}}, {animate: {id: 'arcS', to: {arc: [[0, 0], 3, 0, 2 * DEG]}, dur: 1.8}, at: 0},
              {animate: {id: 'ang', to: {arc: [[0, 0], 0.7, 0, 2 * DEG]}, dur: 1.8}, at: 0}]},
          {say: 'The sector is theta over two pi of the whole circle, so its area is that fraction of pi r squared.',
            do: [{math: 'A = \\dfrac{\\theta}{2\\pi} \\times \\pi r^2', id: 'A1'}]},
          {say: 'The pis cancel, leaving a half r squared theta. Both formulas need theta in radians.',
            do: [{math: '= \\tfrac12 r^2\\theta', id: 'A2'}, {box: 'A2'}, {box: 's'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-2, 3.8, -0.8, 3.5], equal: true},
        beats: [
          {say: 'A sector has radius nine centimetres and angle two pi over three. Find its arc length, area and perimeter exactly.',
            do: [{title: 'Worked example'}, {text: 'Radius $9$ cm, angle $\\frac{2\\pi}{3}$. Find the arc, area and perimeter.'},
              {draw: vSector(2 * PI / 3, '$\\frac{2\\pi}{3}$', '$9$ cm')}]},
          {say: 'Arc length: nine times two pi over three is six pi centimetres.',
            do: [{math: 's = 9 \\times \\dfrac{2\\pi}{3} = 6\\pi \\text{ cm}', id: 'w1'}, {draw: {label: P(3.25, PI / 3), text: '$6\\pi$', anchor: 'ne', color: 'pink'}}]},
          {say: 'Area: a half, times eighty one, times two pi over three, which is twenty seven pi.',
            do: [{math: 'A = \\tfrac12 \\times 81 \\times \\dfrac{2\\pi}{3} = 27\\pi \\text{ cm}^2', id: 'w2'}]},
          {say: 'The perimeter is the arc plus both radii: eighteen plus six pi centimetres.',
            do: [{draw: [{seg: [[0, 0], [3, 0]], color: 'orange'}, {seg: [[0, 0], P(3, 2 * PI / 3)], color: 'orange'}]},
              {math: 'P = 9 + 9 + 6\\pi = 18 + 6\\pi \\text{ cm}', id: 'w3'}, {box: 'w3'}]},
          {say: 'A common slip is using degrees. Nine times one hundred and twenty is one thousand and eighty centimetres: longer than the whole circle.',
            do: [{math: 's = 9 \\times 120 = 1080', id: 'bad', note: 'wrong: degrees'}, {strike: 'bad'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-0.6, 3.9, -0.8, 3.3], equal: true},
        beats: [
          {say: 'Your turn. This sector has radius five centimetres and angle one point two radians.',
            do: [{title: 'Your turn'}, {text: 'Radius $5$ cm, angle $1.2$ radians.'},
              {draw: vSector(1.2, '$1.2$ rad', '$5$ cm')}]},
          {say: 'Find its arc length and its area.',
            do: [{try: 'Find the arc length and the area of the sector.', seconds: 8}]},
          {say: 'Five times one point two is six centimetres. A half, times twenty five, times one point two is fifteen square centimetres.',
            do: [{answer: '$\\begin{aligned} s &= 5 \\times 1.2 = 6 \\text{ cm} \\\\ A &= \\tfrac12 \\times 25 \\times 1.2 = 15 \\text{ cm}^2 \\end{aligned}$'}]}
        ]
      },
      {
        chapter: 'Segments',
        layout: 'split',
        figure: {view: [-2.5, 2.5, -0.7, 4], equal: true},
        beats: [
          {say: 'A chord cuts off a segment. Here chord A B subtends pi over three at the centre of a circle of radius eight.',
            do: [{title: 'Segments'},
              {draw: [{poly: SEC, id: 'sec', color: 'blue', fill: true}, {seg: [SA, SB], color: 'white'},
                {arc: [[0, 0], 0.9, 60, 120], color: 'yellow'}, {label: [0, 1.4], text: '$\\frac{\\pi}{3}$', color: 'yellow'}, {label: P(1.75, PI / 3), text: '$8$ cm', anchor: 'se'}]},
              {draw: [pt([0, 0], 'O', 's'), pt(SA, 'A', 'ne'), pt(SB, 'B', 'nw')]}]},
          {say: 'The minor segment is the sector minus triangle O A B.',
            do: [{draw: [{poly: [[0, 0], SA, SB], id: 'tri', color: 'green', fill: true}, {poly: SEG, id: 'seg', color: 'pink', fill: true}]},
              {math: '\\text{segment} = \\text{sector} - \\text{triangle}', id: 'g1'}]},
          {say: 'The sector is a half, times sixty four, times pi over three: thirty two pi over three.',
            do: [{math: '\\text{sector} = \\tfrac12 \\times 64 \\times \\dfrac{\\pi}{3} = \\dfrac{32\\pi}{3}', id: 'g2'}, {highlight: 'sec'}]},
          {say: 'Two sides of eight with the angle between them: a half a b sine C gives sixteen root three.',
            do: [{math: '\\text{triangle} = \\tfrac12 \\times 8^2 \\sin\\dfrac{\\pi}{3} = 16\\sqrt{3}', id: 'g3'}, {highlight: 'tri'}]},
          {say: 'So the segment is thirty two pi over three minus sixteen root three: about five point eight square centimetres.',
            do: [{math: '\\dfrac{32\\pi}{3} - 16\\sqrt{3} \\approx 5.80 \\text{ cm}^2', id: 'g4'}, {box: 'g4'}, {highlight: 'seg'}]},
          {say: 'In general, the segment is a half r squared, times theta minus sine theta. Use radian mode for the sine.',
            do: [{math: '\\text{segment} = \\tfrac12 r^2(\\theta - \\sin\\theta)', id: 'g5', note: 'radian mode'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.7, 4.3, -0.7, 4], equal: true},
        beats: [
          {say: 'Exam style. Sector O A B has radius ten and angle nought point eight radians. The tangent at A meets O B extended at C.',
            do: [{title: 'Exam-style'},
              {draw: [{poly: secPts(TR, 0, TTH), color: 'blue', fill: true}, {seg: [[0, 0], TC], color: 'white'}, {seg: [[TR, -0.4], [TR, TC[1] + 0.4]], color: 'white'},
                {arc: [[0, 0], 0.9, 0, TTH * DEG], color: 'yellow'}, {label: P(1.4, TTH / 2), text: '$0.8$', color: 'yellow'}, {label: [TR / 2, 0], text: '$10$ cm', anchor: 's'}]},
              {draw: [pt([0, 0], 'O', 'w'), pt(TA, 'A', 'se'), pt(TB, 'B', 'nw'), pt(TC, 'C', 'e')]}]},
          {say: 'Find the shaded area, to three significant figures.',
            do: [{draw: {poly: [TA, TC, ...arcPts(TR, TTH, 0)], id: 'sh', color: 'orange', fill: true}}, {text: 'Find the shaded area, to 3 s.f.'}]},
          {say: 'A tangent meets a radius at right angles, so A C is ten tan nought point eight.',
            do: [{draw: {angle: [[0, 0], TA, TC], right: true, color: 'yellow'}}, {math: 'AC = 10\\tan 0.8 = 10.296\\ldots', id: 'x1'}]},
          {say: 'Triangle O A C has area a half, times ten, times A C: fifty one point four eight.',
            do: [{math: '\\triangle OAC = \\tfrac12 \\times 10 \\times 10.296\\ldots = 51.48\\ldots', id: 'x2'}]},
          {say: 'The sector is a half, times one hundred, times nought point eight: exactly forty.',
            do: [{math: '\\text{sector} = \\tfrac12 \\times 100 \\times 0.8 = 40', id: 'x3'}]},
          {say: 'Shaded area: triangle minus sector, eleven point four eight, so eleven point five square centimetres.',
            do: [{math: '51.48\\ldots - 40 = 11.48\\ldots \\approx 11.5 \\text{ cm}^2', id: 'x4'}, {box: 'x4'}, {highlight: 'sh'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-2.5, 2.5, -0.7, 4.2], equal: true},
        beats: [
          {say: 'To recap. Pi radians is one hundred and eighty degrees.',
            do: [{title: 'Recap'}, {math: '\\pi \\text{ rad} = 180^\\circ', id: 'r1'},
              {draw: [{poly: SEC, color: 'blue', fill: true}, {poly: SEG, color: 'pink', fill: true},
                {arc: [[0, 0], 0.9, 60, 120], color: 'yellow'}, {label: [0, 1.4], text: '$\\theta$', color: 'yellow'}, {label: P(1.75, PI / 3), text: '$r$', anchor: 'se'},
                {label: [0, 3.5], text: '$s = r\\theta$', anchor: 'n', color: 'pink'}]}]},
          {say: 'Arc length is r theta, and sector area is a half r squared theta, with theta in radians.',
            do: [{math: 's = r\\theta \\qquad A = \\tfrac12 r^2\\theta', id: 'r2'}, {box: 'r2'}]},
          {say: 'For a segment, subtract the triangle. Now try the practice questions.',
            do: [{math: '\\text{segment} = \\tfrac12 r^2(\\theta - \\sin\\theta)', id: 'r3'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
