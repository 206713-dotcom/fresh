// Radians, arcs and segments (0606 9.1 Circular measure): radian measure and conversion, arc length s = r*theta,
// sector area A = (1/2) r^2 theta, sector perimeter, chord length and segment area (1/2) r^2 (theta - sin theta),
// with angles in radians or degrees. Degree-only arcs and sectors belong to 'circles'; 9709 P1 1.4 is its own topic.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const PI = Math.PI;
const DEG = 180 / PI;
const rd = x => Math.round(x * 1000) / 1000;
const P = (r, a) => [rd(r * Math.cos(a)), rd(r * Math.sin(a))];
const arcPts = (r, a0, a1, n = 40) => Array.from({length: n + 1}, (_, i) => P(r, a0 + (a1 - a0) * i / n));
const sectorPts = (R, th) => [[0, 0], ...arcPts(R, -th / 2, th / 2, Math.max(14, Math.ceil(th * 16)))];
const anchorFor = a => {
  const x = Math.cos(a), y = Math.sin(a);
  const h = x > 0.38 ? 'e' : x < -0.38 ? 'w' : '';
  const v = y > 0.38 ? 'n' : y < -0.38 ? 's' : '';
  return (v + h) || 'e';
};
/** Calculator display: truncated to d decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp ?? 0).toFixed(Math.max(0, spec.dp ?? 0)));
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const num = n => tex.num(roundTo(n, 6));
const UNITS = ['cm', 'cm', 'm', 'mm'];

/** k*pi/q written in TeX and in parser syntax (p, q already in lowest terms). */
const piTex = (p, q) => (q === 1 ? (p === 1 ? '\\pi' : `${p}\\pi`) : `\\dfrac{${p === 1 ? '' : p}\\pi}{${q}}`);
const piPlain = (p, q) => (q === 1 ? (p === 1 ? 'pi' : `${p}pi`) : `${p === 1 ? '' : p}pi/${q}`);

/**
 * Practice-card figure of a sector drawn to scale (radius 3, symmetric about the x-axis, theta <= 3).
 * shade: 'sector' (blue), 'segment' (pink segment inside the outline of the sector). Labels are TeX ('' for none).
 */
function sectorFig({theta, r = '', angle = '', arc = '', shade = 'sector', chord = false}) {
  const R = 3, a = theta / 2, pts = sectorPts(R, theta);
  const items = [];
  if (shade === 'segment') {
    items.push({poly: pts, color: 'blue', fill: true}, {poly: arcPts(R, -a, a, Math.max(14, Math.ceil(theta * 16))), color: 'pink', fill: true});
  } else items.push({poly: pts, color: 'blue', fill: true});
  if (chord) items.push({seg: [P(R, -a), P(R, a)], color: 'white', dashed: true});
  if (angle) items.push({arc: [[0, 0], 0.35 * R, -a * DEG, a * DEG], color: 'yellow'}, {label: [0.35 * R + 0.05, 0], text: angle, anchor: 'e', color: 'yellow'});
  if (r) items.push({label: P(R / 2, -a), text: r, anchor: anchorFor(-a - PI / 2)});
  if (arc) items.push({label: [R, 0], text: arc, anchor: 'e', color: 'pink'});
  const ym = R * Math.sin(Math.min(a, PI / 2));
  return {view: [-1.4, R + 1.9, -ym - 1, ym + 1], equal: true, items};
}

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'radians',
  title: 'Radians, arcs and segments',
  unit: 'circular',
  tier: 'additional',
  requires: ['circles', 'oblique-trig'],
  syllabus: {'0606': ['9.1']},
  summary: 'Convert angle units and calculate arc length, sector area and segment area.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Satellite dishes, windscreen wipers and clock hands all sweep out parts of circles. Radians make the maths of those sweeps simple, and they are the unit that calculus and later trigonometry quietly assume.',
    sections: [
      {
        title: 'A unit that comes from the circle',
        body: [
          'Take a circle of radius $r$ and bend a piece of string of length $r$ along its edge. The angle this arc makes at the centre is **one radian**. About six such arcs fit all the way round, because the circumference is $2\\pi r$.',
          'So a full turn is $2\\pi$ radians, and a half turn is $\\pi$ radians. That one fact does every conversion: multiply by $\\dfrac{\\pi}{180}$ to go from degrees to radians, and by $\\dfrac{180}{\\pi}$ to go back.',
          'Angles in radians are often left as multiples of $\\pi$ (exact), for example $150^\\circ = \\dfrac{5\\pi}{6}$. A radian is a little under $60^\\circ$: one radian is about $57.3^\\circ$.'
        ],
        formula: '\\pi \\text{ radians} = 180^\\circ',
        tip: 'Learn the friendly ones: $30^\\circ = \\frac{\\pi}{6}$, $45^\\circ = \\frac{\\pi}{4}$, $60^\\circ = \\frac{\\pi}{3}$, $90^\\circ = \\frac{\\pi}{2}$. Everything else is a multiple of these.'
      },
      {
        title: 'Arc length and sector area',
        body: [
          'A **sector** is a slice of a circle: two radii and an arc. Because one radian gives an arc exactly one radius long, an angle of $\\theta$ radians gives an arc of length $r\\theta$.',
          'The sector is the fraction $\\dfrac{\\theta}{2\\pi}$ of the whole circle, so its area is $\\dfrac{\\theta}{2\\pi} \\times \\pi r^2$. The $\\pi$ cancels and leaves $\\tfrac12 r^2\\theta$. Both formulas need $\\theta$ in **radians**.',
          'The perimeter of a sector is the arc **plus the two radii**: $P = 2r + r\\theta$.'
        ],
        formula: 's = r\\theta \\qquad A = \\tfrac12 r^2\\theta',
        tip: 'Sense check: the arc can never be longer than the whole circumference $2\\pi r$, and $\\theta$ can never exceed $2\\pi \\approx 6.28$.'
      },
      {
        title: 'Chords and segments',
        body: [
          'A **chord** joins the two ends of an arc. A **segment** is the region between the chord and the arc. To find its area, take the sector and cut off the triangle $OAB$.',
          'The triangle has area $\\tfrac12 r^2\\sin\\theta$ (half $ab\\sin C$ with $a = b = r$). So the segment has area $\\tfrac12 r^2\\theta - \\tfrac12 r^2\\sin\\theta$. Splitting the triangle into two right-angled halves shows the chord is $2r\\sin\\dfrac{\\theta}{2}$.',
          'Put your calculator in **radian mode** whenever $\\theta$ is in radians, or $\\sin\\theta$ will be wrong.'
        ],
        formula: '\\text{segment} = \\tfrac12 r^2(\\theta - \\sin\\theta)'
      }
    ],
    keyFacts: [
      {label: 'Degrees and radians', tex: '\\pi \\text{ rad} = 180^\\circ'},
      {label: 'Arc length ($\\theta$ in radians)', tex: 's = r\\theta'},
      {label: 'Sector area ($\\theta$ in radians)', tex: 'A = \\tfrac12 r^2\\theta'},
      {label: 'Perimeter of a sector', tex: 'P = 2r + r\\theta'},
      {label: 'Chord length', tex: 'AB = 2r\\sin\\tfrac{\\theta}{2}'},
      {label: 'Area of a segment', tex: 'A = \\tfrac12 r^2(\\theta - \\sin\\theta)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Converting between degrees and radians',
      level: 1,
      question: 'Write $150^\\circ$ in radians, in terms of $\\pi$. Then write $2.4$ radians in degrees, correct to 1 decimal place.',
      steps: [
        {text: 'Degrees to radians: a half turn is $180^\\circ = \\pi$ radians, so multiply by $\\frac{\\pi}{180}$.', tex: '150^\\circ \\times \\dfrac{\\pi}{180}'},
        {text: 'Cancel the common factor $30$ from top and bottom: $150 \\div 30 = 5$ and $180 \\div 30 = 6$.', tex: '= \\dfrac{5\\pi}{6}'},
        {text: 'Radians to degrees: multiply by $\\frac{180}{\\pi}$, so the $\\pi$ in the unit is undone. Use the calculator $\\pi$ key.', tex: '2.4 \\times \\dfrac{180}{\\pi} = 137.50\\ldots'},
        {text: 'Sense check: one radian is about $57^\\circ$, so $2.4$ radians should be about $2.4 \\times 57 \\approx 137^\\circ$. It is.', tex: '2.4 \\text{ rad} \\approx 137.5^\\circ'}
      ],
      answer: '$150^\\circ = \\dfrac{5\\pi}{6}$ radians and $2.4$ radians $= 137.5^\\circ$.'
    },
    {
      title: 'Arc length, area and perimeter of a sector',
      level: 2,
      question: 'A sector of a circle has radius $8$ cm and angle $0.75$ radians. Find the arc length, the area and the perimeter of the sector.',
      steps: [
        {text: 'The angle is in radians, so the arc length is simply radius times angle.', tex: 's = r\\theta = 8 \\times 0.75 = 6 \\text{ cm}'},
        {text: 'The area is a fraction of the circle; the formula $\\tfrac12 r^2\\theta$ already has the $\\pi$ cancelled.', tex: 'A = \\tfrac12 \\times 8^2 \\times 0.75 = \\tfrac12 \\times 64 \\times 0.75 = 24 \\text{ cm}^2'},
        {text: 'The boundary of a sector is the curved arc and the two straight radii, so add both radii to the arc.', tex: 'P = 6 + 8 + 8 = 22 \\text{ cm}'}
      ],
      answer: 'Arc length $6$ cm, area $24$ cm², perimeter $22$ cm.'
    },
    {
      title: 'A segment, exam style',
      level: 3,
      question: 'The diagram shows a circle, centre $O$, radius $10$ cm. The chord $AB$ makes an angle of $1.2$ radians at $O$. Find (a) the area of the shaded segment and (b) the perimeter of the segment, each correct to 3 significant figures.',
      steps: [
        {text: 'The segment is the sector $OAB$ with the triangle $OAB$ removed, so find both areas.', tex: '\\text{segment} = \\text{sector} - \\text{triangle}'},
        {text: 'The sector area uses radians directly.', tex: '\\tfrac12 r^2\\theta = \\tfrac12 \\times 100 \\times 1.2 = 60'},
        {text: 'The triangle has two sides $r$ with the angle $1.2$ between them, so use half $ab\\sin C$. Check the calculator is in radian mode.', tex: '\\tfrac12 r^2\\sin\\theta = 50 \\times \\sin 1.2 = 50 \\times 0.9320\\ldots = 46.60\\ldots'},
        {text: 'Subtract.', tex: '60 - 46.60 = 13.4 \\text{ cm}^2 \\text{ (3 s.f.)}'},
        {text: 'For the perimeter we need the arc and the chord. The arc is $r\\theta$.', tex: 'r\\theta = 10 \\times 1.2 = 12 \\text{ cm}'},
        {text: 'Drop a perpendicular from $O$ to the chord: it splits the isosceles triangle into two right-angled triangles with angle $0.6$ at $O$, so half the chord is $10\\sin 0.6$.', tex: 'AB = 2 \\times 10 \\sin 0.6 = 11.29\\ldots'},
        {text: 'Add the arc and the chord.', tex: '12 + 11.29 = 23.3 \\text{ cm (3 s.f.)}'}
      ],
      answer: '(a) $13.4$ cm²  (b) $23.3$ cm'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A sector has radius $5$ cm and angle $60^\\circ$, so $s = r\\theta = 5 \\times 60 = 300$ cm.',
      right: 'Convert first: $60^\\circ = \\dfrac{\\pi}{3}$ rad, so $s = 5 \\times \\dfrac{\\pi}{3} \\approx 5.24$ cm.',
      why: '$s = r\\theta$ and $A = \\tfrac12 r^2\\theta$ only work when $\\theta$ is in radians. A sense check catches it: the whole circumference is only $2\\pi \\times 5 \\approx 31.4$ cm, so an arc of $300$ cm is impossible.'
    },
    {
      wrong: '$A = r^2\\theta$ for the area of a sector, so $r = 4$, $\\theta = 1.5$ gives $24$ cm².',
      right: '$A = \\tfrac12 r^2\\theta = \\tfrac12 \\times 16 \\times 1.5 = 12$ cm².',
      why: 'The area of the full circle is $\\pi r^2$, which is $\\theta = 2\\pi$ in $\\tfrac12 r^2\\theta$. Without the half, a full turn would give $2\\pi r^2$, twice the real area.'
    },
    {
      wrong: 'The perimeter of a sector with $r = 4$ and $\\theta = 1.5$ is $r\\theta = 6$ cm.',
      right: '$P = r\\theta + 2r = 6 + 8 = 14$ cm.',
      why: 'The arc is only the curved part of the boundary. A sector also has two straight radii; a perimeter goes all the way round the edge of the shape.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: 'Write $60^\\circ$ in radians, in terms of $\\pi$.',
      answer: {type: 'expr', value: 'pi/3', vars: []},
      hint: 'Multiply by $\\frac{\\pi}{180}$ and cancel: $60$ goes into $180$ three times.',
      solution: ['$60^\\circ \\times \\dfrac{\\pi}{180} = \\dfrac{60\\pi}{180}$', '$= \\dfrac{\\pi}{3}$ radians']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Write $\\dfrac{3\\pi}{4}$ radians in degrees.',
      answer: {type: 'number', value: 135},
      hint: 'Multiply by $\\frac{180}{\\pi}$. The $\\pi$ cancels, leaving $3 \\times 180 \\div 4$.',
      solution: ['$\\dfrac{3\\pi}{4} \\times \\dfrac{180}{\\pi} = \\dfrac{3 \\times 180}{4}$', '$= 135^\\circ$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A sector has radius $6$ cm and an angle of $0.5$ radians at the centre. Find the length of its arc.',
      figure: sectorFig({theta: 0.9, r: '$6$ cm', angle: '$0.5$ rad', arc: '$s$'}),
      answer: {type: 'number', value: 3, unit: 'cm'},
      hint: 'The angle is already in radians, so use arc length = radius times angle.',
      solution: ['$s = r\\theta = 6 \\times 0.5$', '$s = 3$ cm']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A sector has radius $4$ cm and angle $1.5$ radians. Which of these is its area?',
      answer: {type: 'mcq', choices: ['$3$ cm²', '$6$ cm²', '$12$ cm²', '$24$ cm²'], correct: 2,
        why: {0: 'You multiplied $\\tfrac12 \\times 4 \\times 1.5$. The radius must be squared: $r^2 = 16$.',
          1: 'That is the arc length $r\\theta$, not the area.',
          3: 'You left out the half: $r^2\\theta = 24$, but the area is $\\tfrac12 r^2\\theta$.'}},
      hint: 'Area of a sector, with $\\theta$ in radians: half, times $r$ squared, times $\\theta$.',
      solution: ['$A = \\tfrac12 r^2\\theta = \\tfrac12 \\times 4^2 \\times 1.5$', '$A = \\tfrac12 \\times 16 \\times 1.5 = 12$ cm²']},
    {id: 'q5', level: 1, calc: true,
      prompt: 'Convert $2$ radians to degrees. Give your answer correct to 1 decimal place.',
      answer: {type: 'number', value: 360 / PI, dp: 1},
      hint: 'Multiply by $\\frac{180}{\\pi}$. One radian is about $57.3^\\circ$, so expect a little over $114^\\circ$.',
      solution: ['$2 \\times \\dfrac{180}{\\pi} = 114.59\\ldots$', '$= 114.6^\\circ$ (1 d.p.)']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'A sector has radius $10$ cm and an angle of $0.8$ radians. Find its area.',
      figure: sectorFig({theta: 1.4, r: '$10$ cm', angle: '$0.8$ rad'}),
      answer: {type: 'number', value: 40, unit: 'cm²'},
      hint: 'Use $A = \\tfrac12 r^2\\theta$ with $\\theta$ in radians.',
      solution: ['$A = \\tfrac12 \\times 10^2 \\times 0.8$', '$A = 50 \\times 0.8 = 40$ cm²']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'An arc of a circle of radius $5$ cm has length $12$ cm. Find the angle the arc makes at the centre, in radians.',
      answer: {type: 'number', value: 2.4},
      hint: 'Rearrange $s = r\\theta$ to find $\\theta$.',
      solution: ['$s = r\\theta$, so $\\theta = \\dfrac{s}{r}$', '$\\theta = \\dfrac{12}{5} = 2.4$ radians']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Write $225^\\circ$ in radians, in terms of $\\pi$, as a fraction in its simplest form.',
      answer: {type: 'expr', value: '5pi/4', vars: []},
      hint: '$225^\\circ = 180^\\circ + 45^\\circ$, and $45^\\circ = \\frac{\\pi}{4}$.',
      solution: ['$225 \\times \\dfrac{\\pi}{180} = \\dfrac{225\\pi}{180}$', 'Divide top and bottom by $45$: $\\dfrac{5\\pi}{4}$ radians']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A sector has radius $7$ cm and angle $1.2$ radians. Find the perimeter of the sector.',
      answer: {type: 'number', value: 22.4, unit: 'cm'},
      hint: 'The boundary is the arc and the two straight radii.',
      solution: ['Arc: $r\\theta = 7 \\times 1.2 = 8.4$ cm', '$P = 8.4 + 7 + 7 = 22.4$ cm']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A sector of radius $6$ cm has area $27$ cm². Find the angle of the sector in radians.',
      answer: {type: 'number', value: 1.5},
      hint: 'Put the numbers into $A = \\tfrac12 r^2\\theta$ and solve for $\\theta$.',
      solution: ['$27 = \\tfrac12 \\times 6^2 \\times \\theta = 18\\theta$', '$\\theta = \\dfrac{27}{18} = 1.5$ radians']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'A sector has radius $6$ cm and angle $120^\\circ$. Find its area, giving your answer in terms of $\\pi$.',
      answer: {type: 'expr', value: '12pi', vars: []},
      hint: 'Change $120^\\circ$ to radians first, then use $\\tfrac12 r^2\\theta$.',
      solution: ['$120^\\circ = 120 \\times \\dfrac{\\pi}{180} = \\dfrac{2\\pi}{3}$ radians', '$A = \\tfrac12 \\times 6^2 \\times \\dfrac{2\\pi}{3} = 18 \\times \\dfrac{2\\pi}{3} = 12\\pi$ cm²']},
    {id: 'q12', level: 3, calc: true,
      prompt: 'The diagram shows a sector of a circle with radius $8$ cm and angle $1.5$ radians. The chord joins the ends of the arc. Find the area of the shaded segment, correct to 3 significant figures.',
      figure: sectorFig({theta: 1.5, r: '$8$ cm', angle: '$1.5$ rad', shade: 'segment', chord: true}),
      answer: {type: 'number', value: 0.5 * 64 * (1.5 - Math.sin(1.5)), sf: 3, unit: 'cm²'},
      hint: 'Segment = sector $-$ triangle. The triangle has area $\\tfrac12 r^2\\sin\\theta$; use radian mode.',
      solution: ['Sector $= \\tfrac12 \\times 8^2 \\times 1.5 = 48$', 'Triangle $= \\tfrac12 \\times 8^2 \\times \\sin 1.5 = 32 \\times 0.9974\\ldots = 31.919\\ldots$', 'Segment $= 48 - 31.919 = 16.08\\ldots = 16.1$ cm² (3 s.f.)']},
    {id: 'q13', level: 3, calc: true,
      prompt: 'A chord $AB$ of a circle with centre $O$ and radius $5$ cm makes an angle of $2$ radians at $O$. Find the perimeter of the minor segment cut off by $AB$, correct to 3 significant figures.',
      figure: sectorFig({theta: 2, r: '$5$ cm', angle: '$2$ rad', shade: 'segment', chord: true}),
      answer: {type: 'number', value: 10 + 10 * Math.sin(1), sf: 3, unit: 'cm'},
      hint: 'The perimeter is the arc plus the chord. The chord is $2r\\sin\\frac{\\theta}{2}$.',
      solution: ['Arc $= r\\theta = 5 \\times 2 = 10$ cm', 'Chord $= 2 \\times 5 \\times \\sin 1 = 8.414\\ldots$ cm', 'Perimeter $= 10 + 8.414 = 18.4$ cm (3 s.f.)']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A sector of a circle has an arc of length $14$ cm and an area of $49$ cm². Find the radius of the circle.',
      answer: {type: 'number', value: 7, unit: 'cm'},
      hint: 'Write two equations: $r\\theta = 14$ and $\\tfrac12 r^2\\theta = 49$. Notice that $\\tfrac12 r^2\\theta = \\tfrac12 r \\times (r\\theta)$.',
      solution: ['$s = r\\theta = 14$ and $A = \\tfrac12 r^2\\theta = \\tfrac12 r \\times 14 = 7r$', '$7r = 49$, so $r = 7$ cm', 'Check: $\\theta = 14 \\div 7 = 2$, and $\\tfrac12 \\times 49 \\times 2 = 49$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'A sector has area $70$ cm² and an angle of $1.4$ radians. Find the radius, and hence the perimeter of the sector.',
      figure: sectorFig({theta: 1.4, r: '$r$', angle: '$1.4$ rad'}),
      answer: {type: 'number', value: 34, unit: 'cm'},
      hint: 'First find $r$ from $A = \\tfrac12 r^2\\theta$. The perimeter then needs the arc $r\\theta$ and two radii.',
      solution: ['$70 = \\tfrac12 r^2 \\times 1.4 = 0.7r^2$, so $r^2 = 100$ and $r = 10$ cm', 'Arc $= 10 \\times 1.4 = 14$ cm', '$P = 14 + 10 + 10 = 34$ cm']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Convert between degrees and radians using exact multiples of pi
      id: 'g-convert', level: 1,
      make(r) {
        const d = r.pick([30, 45, 60, 90, 120, 135, 150, 210, 225, 240, 270, 300, 315, 330, 360]);
        const g = gcd(d, 180), p = d / g, q = 180 / g;
        if (r.chance(0.5)) {
          return {
            level: 1, calc: false,
            prompt: `Write $${d}^\\circ$ in radians, in terms of $\\pi$, as a fraction in its simplest form.`,
            answer: {type: 'expr', value: piPlain(p, q), vars: []},
            hint: 'Multiply by $\\frac{\\pi}{180}$, then cancel the common factor.',
            solution: [`$${d}^\\circ \\times \\dfrac{\\pi}{180} = \\dfrac{${d}\\pi}{180}$`, `Divide top and bottom by $${g}$: $${piTex(p, q)}$ radians`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `Write $${piTex(p, q)}$ radians in degrees.`,
          answer: {type: 'number', value: d},
          hint: 'Multiply by $\\frac{180}{\\pi}$: the $\\pi$ cancels.',
          solution: [`$${piTex(p, q)} \\times \\dfrac{180}{\\pi} = ${q === 1 ? `${p} \\times 180` : `\\dfrac{${p} \\times 180}{${q}}`}$`, `$= ${d}^\\circ$`]
        };
      }
    },
    {
      // Arc length s = r*theta from r and theta in radians
      id: 'g-arc', level: 1,
      make(r) {
        const rad = r.int(3, 15), th = r.pick([0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1.2, 1.4, 1.5, 1.8, 2, 2.2, 2.5]), u = r.pick(UNITS), s = roundTo(rad * th, 6);
        const prompt = r.pick([
          `A sector of a circle has radius $${rad}$ ${u} and an angle of $${th}$ radians at the centre. Find the length of its arc.`,
          `An arc of a circle of radius $${rad}$ ${u} subtends an angle of $${th}$ radians at the centre. Find the length of the arc.`,
          `The end of a pendulum of length $${rad}$ ${u} swings through an angle of $${th}$ radians. How long is the arc it traces?`
        ]);
        return {
          level: 1, calc: false, prompt,
          figure: r.chance(0.5) ? sectorFig({theta: Math.max(th, 0.8), r: `$${rad}$ ${u}`, angle: `$${th}$ rad`, arc: '$s$'}) : undefined,
          answer: {type: 'number', value: s, unit: u},
          hint: 'The angle is in radians, so arc length is radius times angle.',
          solution: [`$s = r\\theta = ${rad} \\times ${th}$`, `$s = ${num(s)}$ ${u}`]
        };
      }
    },
    {
      // Sector area A = (1/2) r^2 theta
      id: 'g-sector-area', level: 2,
      make(r) {
        const rad = r.pick([4, 6, 8, 10, 12, 14]), th = r.pick([0.5, 0.6, 0.8, 1.2, 1.5, 1.8, 2, 2.5]), u = r.pick(UNITS);
        const A = roundTo(0.5 * rad * rad * th, 6);
        return {
          level: 2, calc: false,
          prompt: `A sector has radius $${rad}$ ${u} and an angle of $${th}$ radians. Find the area of the sector.`,
          figure: r.chance(0.5) ? sectorFig({theta: Math.max(th, 0.9), r: `$${rad}$ ${u}`, angle: `$${th}$ rad`}) : undefined,
          answer: {type: 'number', value: A, unit: `${u}²`},
          hint: 'Use half, times radius squared, times the angle in radians.',
          solution: [`$A = \\tfrac12 r^2\\theta = \\tfrac12 \\times ${rad}^2 \\times ${th}$`, `$A = \\tfrac12 \\times ${rad * rad} \\times ${th} = ${num(A)}$ ${u}²`]
        };
      }
    },
    {
      // Find theta or r from an arc length or an area
      id: 'g-inverse', level: 2,
      make(r) {
        const kind = r.pick(['arc-angle', 'area-angle', 'arc-radius']);
        const th = r.pick([0.5, 0.8, 1.2, 1.5, 2, 2.5]), u = r.pick(UNITS);
        if (kind === 'area-angle') {
          const rad = r.pick([4, 6, 8, 10, 12]), A = roundTo(0.5 * rad * rad * th, 6);
          return {
            level: 2, calc: false,
            prompt: `A sector of radius $${rad}$ ${u} has area $${num(A)}$ ${u}². Find the angle of the sector in radians.`,
            answer: {type: 'number', value: th},
            hint: 'Put the numbers into $A = \\tfrac12 r^2\\theta$ and solve for $\\theta$.',
            solution: [`$${num(A)} = \\tfrac12 \\times ${rad}^2 \\times \\theta = ${rad * rad / 2}\\theta$`, `$\\theta = ${num(A)} \\div ${rad * rad / 2} = ${th}$ radians`]
          };
        }
        const rad = r.int(3, 15), s = roundTo(rad * th, 6);
        if (kind === 'arc-angle') {
          return {
            level: 2, calc: false,
            prompt: `An arc of a circle of radius $${rad}$ ${u} has length $${num(s)}$ ${u}. Find the angle it makes at the centre, in radians.`,
            answer: {type: 'number', value: th},
            hint: 'Rearrange $s = r\\theta$ to make $\\theta$ the subject.',
            solution: [`$\\theta = \\dfrac{s}{r} = \\dfrac{${num(s)}}{${rad}}$`, `$\\theta = ${th}$ radians`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `A sector with an angle of $${th}$ radians has an arc of length $${num(s)}$ ${u}. Find the radius of the sector.`,
          answer: {type: 'number', value: rad, unit: u},
          hint: 'Rearrange $s = r\\theta$ to make $r$ the subject.',
          solution: [`$r = \\dfrac{s}{\\theta} = \\dfrac{${num(s)}}{${th}}$`, `$r = ${rad}$ ${u}`]
        };
      }
    },
    {
      // Perimeter of a sector: arc plus two radii
      id: 'g-sector-perimeter', level: 2,
      make(r) {
        const rad = r.int(3, 15), th = r.pick([0.5, 0.6, 0.8, 1.2, 1.5, 2, 2.5]), u = r.pick(UNITS);
        const s = roundTo(rad * th, 6), Pm = roundTo(s + 2 * rad, 6);
        return {
          level: 2, calc: false,
          prompt: `A sector of a circle has radius $${rad}$ ${u} and an angle of $${th}$ radians. Find the perimeter of the sector.`,
          answer: {type: 'number', value: Pm, unit: u},
          hint: 'The boundary is the curved arc and the two straight radii.',
          solution: [`Arc: $r\\theta = ${rad} \\times ${th} = ${num(s)}$ ${u}`, `$P = ${num(s)} + ${rad} + ${rad} = ${num(Pm)}$ ${u}`]
        };
      }
    },
    {
      // Sector given in degrees: area in terms of pi
      id: 'g-degree-sector', level: 2,
      make(r) {
        const rad = r.int(2, 12), al = r.pick([30, 45, 60, 90, 120, 150, 180, 240, 270]), u = r.pick(['cm', 'm']);
        const n = rad * rad * al, g = gcd(n, 360), p = n / g, q = 360 / g;
        const g2 = gcd(al, 180);
        return {
          level: 2, calc: false,
          prompt: `A sector has radius $${rad}$ ${u} and an angle of $${al}^\\circ$ at the centre. Find the area of the sector, giving your answer in terms of $\\pi$.`,
          answer: {type: 'expr', value: piPlain(p, q), vars: []},
          hint: 'Change the angle to radians first, then use $\\tfrac12 r^2\\theta$.',
          solution: [`$${al}^\\circ = ${piTex(al / g2, 180 / g2)}$ radians`, `$A = \\tfrac12 \\times ${rad}^2 \\times ${piTex(al / g2, 180 / g2)} = ${piTex(p, q)}$ ${u}²`]
        };
      }
    },
    {
      // Area of a segment, 3 s.f.
      id: 'g-segment', level: 3,
      make(r) {
        const rad = r.int(5, 15), th = r.pick([0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.5]), u = r.pick(UNITS);
        const sector = 0.5 * rad * rad * th, tri = 0.5 * rad * rad * Math.sin(th), A = sector - tri;
        return {
          level: 3, calc: true,
          prompt: `The diagram shows a circle of radius $${rad}$ ${u}. The chord $AB$ makes an angle of $${th}$ radians at the centre $O$. Find the area of the shaded segment, correct to 3 significant figures.`,
          figure: sectorFig({theta: th, r: `$${rad}$ ${u}`, angle: `$${th}$ rad`, shade: 'segment', chord: true}),
          answer: {type: 'number', value: A, sf: 3, unit: `${u}²`},
          hint: 'Segment = sector $-$ triangle $OAB$. Use $\\tfrac12 r^2\\sin\\theta$ for the triangle, with your calculator in radian mode.',
          solution: [`Sector $= \\tfrac12 \\times ${rad}^2 \\times ${th} = ${num(sector)}$`, `Triangle $= \\tfrac12 \\times ${rad}^2 \\times \\sin ${th} = ${calc(tri)}$`, `Segment $= ${num(sector)} - ${calc(tri)} = ${shown(A, {sf: 3})}$ ${u}² (3 s.f.)`]
        };
      }
    },
    {
      // Perimeter of a segment: arc plus chord, 3 s.f.
      id: 'g-segment-perimeter', level: 3,
      make(r) {
        const rad = r.int(4, 14), th = r.pick([0.8, 1, 1.2, 1.4, 1.6, 1.8, 2, 2.2, 2.4]), u = r.pick(UNITS);
        const s = rad * th, ch = 2 * rad * Math.sin(th / 2), Pm = s + ch;
        return {
          level: 3, calc: true,
          prompt: `A chord $AB$ of a circle with centre $O$ and radius $${rad}$ ${u} makes an angle of $${th}$ radians at $O$. Find the perimeter of the minor segment cut off by $AB$, correct to 3 significant figures.`,
          figure: sectorFig({theta: th, r: `$${rad}$ ${u}`, angle: `$${th}$ rad`, shade: 'segment', chord: true}),
          answer: {type: 'number', value: Pm, sf: 3, unit: u},
          hint: 'Add the arc length $r\\theta$ and the chord length $2r\\sin\\frac{\\theta}{2}$.',
          solution: [`Arc $= ${rad} \\times ${th} = ${num(s)}$ ${u}`, `Chord $= 2 \\times ${rad} \\times \\sin ${num(th / 2)} = ${calc(ch)}$ ${u}`, `Perimeter $= ${num(s)} + ${calc(ch)} = ${shown(Pm, {sf: 3})}$ ${u} (3 s.f.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'A new unit',
        layout: 'split',
        figure: {view: [-3.6, 3.6, -3.4, 3.4], equal: true},
        beats: [
          {say: 'Degrees come from the number three hundred and sixty, chosen long ago. Mathematicians prefer a unit that comes from the circle itself.',
            do: [{title: 'Radians'}, {text: 'A unit taken from the circle itself.'},
              {draw: [{circle: [[0, 0], 2.6], color: 'white'}, {seg: [[0, 0], [2.6, 0]], color: 'white', label: '$r$', anchor: 's'}]}]},
          {say: 'Take a piece of string as long as the radius, and bend it along the edge of the circle.',
            do: [{draw: [{arc: [[0, 0], 2.6, 0, 57.3], id: 'string', color: 'orange'}, {seg: [[0, 0], P(2.6, 1)], color: 'white'}]}, {highlight: 'string'}]},
          {say: 'The angle that this arc makes at the centre is one radian.',
            do: [{draw: [{arc: [[0, 0], 0.9, 0, 57.3], color: 'yellow'}, {label: [1.15, 0.45], text: '$1$ rad', anchor: 'e', color: 'yellow'}]},
              {math: '1 \\text{ radian}', id: 'one'}]},
          {say: 'Lay more strings round the edge: about six of them fit, with a little left over, because the full turn is two pi, about six point two eight.',
            do: [{draw: {arc: [[0, 0], 2.6, 57.3, 360], color: 'green'}}, {math: '\\text{full turn} = 2\\pi \\approx 6.28 \\text{ radians}', id: 'turn'}]},
          {say: 'So a full turn is two pi radians, and a half turn is pi radians. That is the only conversion you need.',
            do: [{math: '\\pi \\text{ radians} = 180^\\circ', id: 'conv'}, {box: 'conv'}]}
        ]
      },
      {
        chapter: 'Converting',
        layout: 'board',
        beats: [
          {say: 'To change degrees into radians, multiply by pi over one hundred and eighty. Try a hundred and fifty degrees.',
            do: [{title: 'Converting'}, {math: '150^\\circ \\times \\dfrac{\\pi}{180}', id: 'c1'}]},
          {say: 'Cancel the common factor of thirty: five pi over six.',
            do: [{math: '= \\dfrac{5\\pi}{6}', id: 'c2'}, {box: 'c2'}]},
          {say: 'To go back, multiply by one hundred and eighty over pi. Two point four radians is about one hundred and thirty seven point five degrees.',
            do: [{math: '2.4 \\times \\dfrac{180}{\\pi} \\approx 137.5^\\circ', id: 'c3'}]},
          {say: 'Learn the friendly ones. Thirty degrees is pi over six, forty five is pi over four, sixty is pi over three, ninety is pi over two.',
            do: [{clear: 'board'}, {math: '30^\\circ = \\dfrac{\\pi}{6} \\qquad 45^\\circ = \\dfrac{\\pi}{4}', id: 'f1'}, {math: '60^\\circ = \\dfrac{\\pi}{3} \\qquad 90^\\circ = \\dfrac{\\pi}{2}', id: 'f2'}]},
          {say: 'Your turn. Change three pi over four radians into degrees.',
            do: [{clear: 'board'}, {math: '\\dfrac{3\\pi}{4} \\text{ radians} = ?^\\circ', id: 'tq'}, {try: 'Change $\\dfrac{3\\pi}{4}$ radians into degrees.', seconds: 7}]},
          {say: 'The pi cancels, leaving three times a hundred and eighty, over four. That is a hundred and thirty five degrees.',
            do: [{answer: '$\\dfrac{3\\pi}{4} \\times \\dfrac{180}{\\pi} = 135^\\circ$'}]}
        ]
      },
      {
        chapter: 'Arc length and area',
        layout: 'split',
        figure: {view: [-1.3, 5.7, -3.4, 3.4], equal: true},
        beats: [
          {say: 'This slice of circle is a sector. The radius is four centimetres, and the angle at the centre is one point five radians.',
            do: [{title: 'Sectors'},
              {draw: [{poly: sectorPts(4, 1.5), id: 'sec', color: 'blue', fill: true}, {arc: [[0, 0], 1, -43, 43], color: 'yellow'},
                {label: [1.2, 0], text: '$1.5$ rad', anchor: 'e', color: 'yellow'}, {label: [0.9, -2.0], text: '$4$ cm', anchor: 'e'}]}]},
          {say: 'One radian gives an arc as long as the radius. So one point five radians gives an arc one point five times as long.',
            do: [{math: 's = 1.5 \\times 4', id: 's1'}, {highlight: 'sec'}]},
          {say: 'In general, the arc length is r times theta, with theta in radians. Here that is six centimetres.',
            do: [{math: 's = r\\theta = 6 \\text{ cm}', id: 's2'}, {box: 's2'}, {draw: {label: [4, 0], text: '$6$ cm', anchor: 'e', color: 'pink'}}]},
          {say: 'For the area, take the same fraction of the whole circle: theta over two pi, times pi r squared.',
            do: [{clear: 'board'}, {math: 'A = \\dfrac{\\theta}{2\\pi} \\times \\pi r^2', id: 'a1'}]},
          {say: 'The pi cancels, and we are left with half r squared theta.',
            do: [{math: 'A = \\tfrac12 r^2\\theta', id: 'a2'}, {box: 'a2'}]},
          {say: 'Half, times sixteen, times one point five: twelve square centimetres.',
            do: [{math: '\\tfrac12 \\times 4^2 \\times 1.5 = 12 \\text{ cm}^2', id: 'a3'}]},
          {say: 'The perimeter includes both straight radii too: six plus four plus four, which is fourteen centimetres.',
            do: [{math: 'P = 6 + 4 + 4 = 14 \\text{ cm}', id: 'p1', note: 'do not forget the radii'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'board',
        beats: [
          {say: 'A common slip is using degrees in these formulas. A sector has radius five centimetres and angle sixty degrees.',
            do: [{title: 'Radians only'}, {text: 'Radius $5$ cm, angle $60^\\circ$. Find the arc length.'},
              {math: 's = 5 \\times 60 = 300', id: 'w', note: 'wrong: $60$ is in degrees'}, {strike: 'w'}]},
          {say: 'Convert first. Sixty degrees is pi over three radians, so the arc is five pi over three: about five point two four centimetres.',
            do: [{math: '60^\\circ = \\dfrac{\\pi}{3}', id: 'r1'}, {math: 's = 5 \\times \\dfrac{\\pi}{3} \\approx 5.24 \\text{ cm}', id: 'r2'}, {box: 'r2'}]},
          {say: 'Sense check: the whole circle is only about thirty one centimetres round, so an arc of three hundred was never possible.',
            do: [{text: 'Whole circumference: $2\\pi \\times 5 \\approx 31.4$ cm.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Segments',
        layout: 'split',
        figure: {view: [-1.3, 4.7, -2.8, 2.8], equal: true},
        beats: [
          {say: 'Now a segment: the sliver between a chord and its arc. Here it is in pink.',
            do: [{title: 'Segments'},
              {draw: [{poly: arcPts(3, -0.6, 0.6), id: 'seg', color: 'pink', fill: true}, {seg: [P(3, -0.6), P(3, 0.6)], color: 'white'}]}]},
          {say: 'The whole sector is too big. It is the segment plus a triangle.',
            do: [{draw: [{poly: [[0, 0], P(3, -0.6), P(3, 0.6)], id: 'tri', color: 'yellow', fill: true}, {poly: sectorPts(3, 1.2), color: 'white'}]},
              {draw: [{arc: [[0, 0], 0.8, -34, 34], color: 'yellow'}, {label: [1.05, 0], text: '$\\theta$', anchor: 'e', color: 'yellow'},
                {label: [1.0, 1.3], text: '$r$', anchor: 'e', color: 'white'}, {label: [4.1, 0], text: 'chord', anchor: 'w', color: 'yellow'}]},
              {math: '\\text{segment} = \\text{sector} - \\text{triangle}', id: 'e1'}]},
          {say: 'The sector is half r squared theta. The triangle is half r squared sine theta, from half a b sine C.',
            do: [{math: '\\text{sector} = \\tfrac12 r^2\\theta', id: 'e2'}, {math: '\\text{triangle} = \\tfrac12 r^2\\sin\\theta', id: 'e3'}]},
          {say: 'Subtract, and take out half r squared: theta minus sine theta.',
            do: [{math: '\\text{segment} = \\tfrac12 r^2(\\theta - \\sin\\theta)', id: 'e4'}, {box: 'e4'}]},
          {say: 'Remember: your calculator must be in radian mode for sine theta.',
            do: [{text: 'Radian mode!', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Exam-style example',
        layout: 'split',
        figure: {view: [-1.3, 4.7, -2.8, 2.8], equal: true},
        beats: [
          {say: 'Exam style. The radius is ten centimetres, and the angle is one point two radians. Find the segment area, and its perimeter.',
            do: [{title: 'Exam-style'}, {text: 'Radius $10$ cm, angle $1.2$ radians. Find the area and the perimeter of the segment.'},
              {draw: [{poly: arcPts(3, -0.6, 0.6), color: 'pink', fill: true}, {poly: sectorPts(3, 1.2), color: 'white'}, {seg: [P(3, -0.6), P(3, 0.6)], color: 'white'},
                {label: [0.8, -1.4], text: '$10$ cm', anchor: 'e'}, {label: [0.95, 0], text: '$1.2$', anchor: 'e', color: 'yellow'}]}]},
          {say: 'Quick check first. What is the arc length?',
            do: [{clear: 'board'}, {math: 'r = 10, \\ \\theta = 1.2', id: 'tq'}, {try: 'Find the arc length.', seconds: 5}]},
          {say: 'Ten times one point two: twelve centimetres.',
            do: [{answer: '$s = r\\theta = 10 \\times 1.2 = 12$ cm'}]},
          {say: 'The segment area is half, times a hundred, times one point two minus sine one point two. About thirteen point four square centimetres.',
            do: [{clear: 'board'}, {math: 'A = 50(1.2 - \\sin 1.2)', id: 'x1'}, {math: '= 13.4 \\text{ cm}^2', id: 'x2'}, {box: 'x2'}]},
          {say: 'For the perimeter we need the chord. Split the triangle in two: the chord is two r sine of half theta, about eleven point three.',
            do: [{math: 'AB = 2 \\times 10 \\times \\sin 0.6 \\approx 11.3', id: 'x3'}]},
          {say: 'Add the arc: twelve plus eleven point three is twenty three point three centimetres.',
            do: [{math: 'P = 12 + 11.3 = 23.3 \\text{ cm}', id: 'x4'}, {box: 'x4'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Pi radians is a hundred and eighty degrees, and that converts anything.',
            do: [{clear: 'all'}, {title: 'Recap'}, {math: '\\pi \\text{ radians} = 180^\\circ', id: 'k1'}]},
          {say: 'With theta in radians, the arc length is r theta, and the sector area is half r squared theta.',
            do: [{math: 's = r\\theta \\qquad A = \\tfrac12 r^2\\theta', id: 'k2'}]},
          {say: 'A segment is a sector minus a triangle. Always check that your calculator is in radians.',
            do: [{math: '\\text{segment} = \\tfrac12 r^2(\\theta - \\sin\\theta)', id: 'k3'}, {box: 'k3'}]}
        ]
      }
    ]
  }
};
