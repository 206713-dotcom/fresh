// Forces and equilibrium (9709 Paper 4, 4.1): force diagrams, components and resultants, equilibrium of a particle
// by resolving (horizontally/vertically or along/perpendicular to a slope), smooth contact, F ≤ μR and limiting
// equilibrium, Newton's third law. Accelerating and connected particles (F = ma) are left to al-m-newton. g = 10.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const RAD = Math.PI / 180;
const sinD = d => Math.sin(d * RAD), cosD = d => Math.cos(d * RAD), tanD = d => Math.tan(d * RAD);
const r3 = x => Math.round(x * 1000) / 1000;
const num = x => tex.num(roundTo(x, 6));
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d + 1e-9) / 10 ** d).toFixed(d)}\\ldots`;   // calculator display
const sf3 = x => Number(x.toPrecision(3)).toPrecision(3);
const dp1 = x => roundTo(x, 1).toFixed(1);
const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-7;   // ≤ 2 d.p.: asking for 3 s.f. would not test rounding
const G10 = 'Take $g = 10$ m s⁻².';

const pt = (p, deg, L) => [r3(p[0] + L * cosD(deg)), r3(p[1] + L * sinD(deg))];
const dirAnchor = deg => ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'][Math.round((((deg % 360) + 360) % 360) / 45) % 8];
/** A force arrow from p, length L, direction deg (anticlockwise from →), labelled just beyond its tip. */
const arrow = (p, deg, L, label, color = 'orange', more = {}) =>
  ({vector: [p, pt(p, deg, L)], color, ...(label ? {label, labelAt: 1, anchor: dirAnchor(deg)} : {}), ...more});
/** Angle arc at O between rays OA and OB; the label sits out along the bisector, far enough to clear both rays. */
function angleMark(A, O, B, label, at = null) {
  const a1 = Math.atan2(A[1] - O[1], A[0] - O[0]);
  let d = Math.atan2(B[1] - O[1], B[0] - O[0]) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  const dist = Math.max(0.9, 0.3 / Math.sin(Math.abs(d) / 2));
  return [{angle: [A, O, B], color: 'yellow'}, {label: at || pt(O, (a1 + d / 2) / RAD, dist), text: label, color: 'yellow'}];
}

/** Forces on a particle at the origin. forces: [{deg, L?, label, color?}]; marks: [{from, to, label, ref?}]. */
function particleFig(forces, marks = []) {
  const O = [0, 0], items = [], pts = [O];
  for (const m of marks) {
    const ref = pt(O, m.from, Math.max(1.5, 0.3 / sinD(Math.abs(m.to - m.from) / 2) + 0.4));
    if (m.ref !== false) items.push({seg: [O, ref], color: 'muted', dashed: true});
    items.push(...angleMark(ref, O, pt(O, m.to, 1.5), m.label));
    pts.push(ref);
  }
  for (const f of forces) {
    const L = f.L ?? 2.6;
    items.push(arrow(O, f.deg, L, f.label, f.color ?? 'orange'));
    pts.push(pt(O, f.deg, L));
  }
  items.push({point: O, color: 'white'});
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {view: [r3(Math.min(...xs) - 1.6), r3(Math.max(...xs) + 1.6), r3(Math.min(...ys) - 0.9), r3(Math.max(...ys) + 0.9)], equal: true, items};
}

/** A plane rising to the right at `deg` with a block on it; forces act at the block's centre G. */
function slopeGeom(deg, {base = 6.4, d = 2.6, s = 1.2} = {}) {
  const u = [cosD(deg), sinD(deg)], n = [-sinD(deg), cosD(deg)];
  const along = (k, m = 0) => [r3(k * u[0] + m * n[0]), r3(k * u[1] + m * n[1])];
  return {deg, base, H: r3(base * tanD(deg)), along, G: along(d + s / 2, s / 2), foot: along(d + s / 2),
    block: [along(d), along(d + s), along(d + s, s), along(d, s)],
    dirs: {down: 270, normal: deg + 90, up: deg, downslope: deg + 180, into: deg - 90}};
}
const slopeItems = (S, angleLabel) => [{poly: [[0, 0], [S.base, 0], [S.base, S.H]], color: 'white'},
  ...angleMark([1.5, 0], [0, 0], S.along(1.5), angleLabel), {poly: S.block, color: 'blue', fill: true}];

/** Slope figure. forces: [{dir, label, color?, L?, more?}]; 'push': horizontal, from the left; 'pushup': up the slope, from below. */
function slopeFig(deg, angleLabel, forces = [], opts = {}) {
  const S = slopeGeom(deg, opts);
  const items = slopeItems(S, angleLabel), pts = [[0, 0], [S.base, S.H]];
  for (const f of forces) {
    if (f.dir === 'push' || f.dir === 'pushup') {
      const tail = pt(S.G, f.dir === 'push' ? 180 : deg + 180, f.L ?? 1.8);
      items.push({vector: [tail, S.G], color: f.color ?? 'orange', label: f.label, labelAt: 0, anchor: f.dir === 'push' ? 'w' : 'nw'});
      pts.push(tail);
      continue;
    }
    const L = f.L ?? (f.dir === 'down' ? Math.min(1.8, S.G[1] - 0.3) : 1.8);
    items.push(arrow(S.G, S.dirs[f.dir], L, f.label, f.color ?? 'orange', f.dir === 'down' ? {anchor: 'e'} : f.more));
    pts.push(pt(S.G, S.dirs[f.dir], L));
  }
  if (forces.length) items.push({point: S.G, color: 'white'});
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {view: [r3(Math.min(...xs) - 1), r3(Math.max(...xs) + 0.9), r3(Math.min(...ys) - 0.8), r3(Math.max(...ys) + 0.8)], equal: true, items};
}

/** A particle hanging from two strings: left one at a° above the horizontal (0 = horizontal), right one at b°. */
function stringsFig(a, b, wLabel) {
  const O = [0, 0], dl = 180 - a, el = pt(O, dl, 3), er = pt(O, b, 3), refR = pt(O, 0, 1.4);
  const items = [{seg: [O, el], color: 'white'}, {seg: [O, er], color: 'white'}, {point: el, color: 'muted'}, {point: er, color: 'muted'}];
  if (a > 0) { const refL = pt(O, 180, 1.4); items.push({seg: [O, refL], color: 'muted', dashed: true}, ...angleMark(refL, O, pt(O, dl, 1.4), `$${a}^\\circ$`)); }
  items.push({seg: [O, refR], color: 'muted', dashed: true}, ...angleMark(refR, O, pt(O, b, 1.4), `$${b}^\\circ$`),
    {vector: [O, pt(O, dl, 1.9)], color: 'orange', label: '$S$', labelAt: 0.75, anchor: a ? 'ne' : 's'},
    {vector: [O, pt(O, b, 1.9)], color: 'orange', label: '$T$', labelAt: 0.75, anchor: 'nw'},
    arrow(O, 270, 1.8, wLabel, 'blue', {anchor: 'e'}), {point: O, color: 'white'});
  return {view: [r3(Math.min(el[0], -1.4) - 0.9), r3(Math.max(er[0], 1.4) + 0.9), -2.6, r3(Math.max(el[1], er[1]) + 0.6)], equal: true, items};
}

/** A crate on rough horizontal ground, pulled by a rope at deg above the horizontal or pushed at deg below it. */
function crateItems({deg, push = false, P, W, angleLabel}) {
  const C = [0, 0.65], A = [push ? -0.9 : 0.9, 0.65], ref = pt(A, push ? 180 : 0, 1.6);
  const end = pt(A, push ? 180 - deg : deg, 2.3);
  return [{seg: [[-3.6, 0], [3.6, 0]], color: 'white'}, {rect: [[-0.9, 0], 1.8, 1.3], color: 'blue', fill: true},
    {seg: [A, ref], color: 'muted', dashed: true}, ...angleMark(ref, A, end, angleLabel),
    push ? {vector: [end, A], color: 'orange', label: P, labelAt: 0, anchor: 'nw'} : {vector: [A, end], color: 'orange', label: P, labelAt: 1, anchor: 'ne'},
    arrow(C, 270, 1.75, W, 'blue', {anchor: 'e'}), arrow(C, 90, 1.5, '$R$', 'green'),
    {vector: [[-0.9, 0.22], [-2.3, 0.22]], color: 'pink', label: '$F$', labelAt: 1, anchor: 'w'}];
}
const crateFig = opts => ({view: [-3.9, 4.2, -1.5, 2.9], equal: true, items: crateItems(opts)});

const A345 = Math.atan2(3, 4) / RAD;   // sin = 0.6, cos = 0.8

// Video geometry: a 30° ramp (scenes 1, 2, 9) and the exam-style 3-4-5 slope (scene 8).
const RAMP = slopeGeom(30, {base: 6.4, d: 2.6, s: 1.2});
const RAMP_VIEW = {view: [-0.8, 7.2, -0.6, 5], equal: true};
const rampW = (label = '$mg$') => arrow(RAMP.G, 270, 1.4, label, 'blue', {anchor: 'e'});
const rampR = (label = '$R$') => arrow(RAMP.G, 120, 1.8, label, 'green');
const rampF = (label = '$F$') => arrow(RAMP.G, 30, 1.5, label, 'pink');
const EX = slopeGeom(A345, {base: 6, d: 3.2, s: 1.1});
const exPerp = pt(EX.G, A345 - 90, 1.44), exTip = pt(EX.G, 270, 1.8);   // the 40 N weight = 32 into the slope + 24 down it

export default {
  id: 'al-m-forces',
  title: 'Forces and equilibrium',
  unit: 'al-mechanics',
  tier: 'mechanics',
  requires: [],
  syllabus: {'9709': ['4.1']},
  summary: 'Draw force diagrams, resolve forces into components, balance a particle in equilibrium and tell actual friction from limiting friction.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A bridge, a hanging sign, a climber resting on a rope: each stays still because the forces on it cancel out. This topic shows you how to check that, and it underpins all of mechanics.',
    sections: [
      {
        title: 'Force diagrams',
        body: [
          'Draw the object and **only the forces acting on it**. In Paper 4 the object is a **particle**, so every force acts at one point.',
          'The **weight** $W = mg$ acts vertically down. A surface pushes with a **normal reaction** $R$ at right angles to it. A taut string pulls with a **tension** $T$ along the string. A rough surface also exerts **friction** $F$ along the surface, against the way the particle would move.',
          '$R$ and $F$ are the two components of one **contact force**, of size $\\sqrt{R^2 + F^2}$. A **smooth** surface is a model with no friction: good for ice or a polished surface, but never exactly true.',
          '**Newton’s third law**: if the ground pushes up on a box with force $R$, the box pushes down on the ground with force $R$. They act on **different** bodies.'
        ],
        tip: 'There is no separate “force down the slope”: that is part of the weight. Draw each force once, then resolve it.'
      },
      {
        title: 'Components and resultants',
        body: [
          'A force $F$ at angle $\\theta$ to a direction can be replaced by two perpendicular **components**: $F\\cos\\theta$ along that direction and $F\\sin\\theta$ at right angles to it. Why? $F$ is the hypotenuse of a right-angled triangle, and these are its other two sides.',
          'For the **resultant** of several forces, add all the components in one direction ($X$) and all those at right angles ($Y$). Its magnitude is $\\sqrt{X^2 + Y^2}$, at angle $\\tan^{-1}\\frac{Y}{X}$ to the first direction.'
        ],
        formula: '\\text{magnitude} = \\sqrt{X^2 + Y^2}, \\quad \\tan\\theta = \\frac{Y}{X}',
        tip: 'The component next to the marked angle uses cos; the one opposite uses sin. Paper 4 expects calculations, not scale drawings.'
      },
      {
        title: 'Equilibrium',
        body: [
          'A particle is in **equilibrium** when the resultant force on it is zero: the components in **any** direction add up to zero.',
          'Pick two perpendicular directions and write one equation for each. On level ground, resolve horizontally and vertically. On a slope at angle $\\alpha$, resolve **along** and **perpendicular to** the slope: the weight splits into $mg\\sin\\alpha$ down the slope and $mg\\cos\\alpha$ into it.',
          'Resolve first in a direction where only one unknown appears.'
        ],
        formula: '\\text{down the slope: } mg\\sin\\alpha, \\quad \\text{into it: } mg\\cos\\alpha',
        tip: 'Sense check: on a flat floor, $\\alpha = 0$, so $mg\\sin 0 = 0$ pulls along it and $mg\\cos 0 = mg$ presses into it.'
      },
      {
        title: 'Friction',
        body: [
          'Friction is only as large as it needs to be, up to a maximum of $\\mu R$, where $\\mu$ is the **coefficient of friction**. So $F \\le \\mu R$.',
          'When the particle is **about to slip**, friction has reached its maximum: this is **limiting equilibrium**, and $F = \\mu R$.',
          'Friction acts against the motion that would happen without it: if a particle is about to be dragged **up** a slope, friction acts **down** the slope.'
        ],
        formula: 'F \\le \\mu R, \\quad F = \\mu R \\text{ in limiting equilibrium}',
        tip: 'Resolve to find the friction needed, then compare it with $\\mu R$. Less means at rest, not about to slip.'
      }
    ],
    keyFacts: [
      {label: 'Weight (take $g = 10$ m s⁻²)', tex: 'W = mg'},
      {label: 'Components of a force $F$ at angle $\\theta$ to a direction', tex: 'F\\cos\\theta \\text{ along}, \\quad F\\sin\\theta \\text{ perpendicular}'},
      {label: 'Resultant of components $X$ and $Y$', tex: '\\sqrt{X^2 + Y^2}, \\quad \\tan\\theta = \\frac{Y}{X}'},
      {label: 'Equilibrium of a particle', tex: '\\text{components in every direction sum to } 0'},
      {label: 'Weight on a slope at angle $\\alpha$', tex: 'mg\\sin\\alpha \\text{ down the slope}, \\quad mg\\cos\\alpha \\text{ into it}'},
      {label: 'Friction (limiting when about to slip)', tex: 'F \\le \\mu R, \\quad F = \\mu R \\text{ when limiting}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The resultant of two forces',
      level: 1,
      question: 'Two forces act on a particle: $8$ N due east, and $5$ N at $60^\\circ$ north of east. Find the magnitude and direction of the resultant force.',
      steps: [
        {text: 'The forces are not at right angles, so split the $5$ N force into east and north parts. The east part is next to the $60^\\circ$ angle, so it uses cos.', tex: '5\\cos 60^\\circ = 2.5, \\quad 5\\sin 60^\\circ = 4.330\\ldots'},
        {text: 'Add the components in each direction.', tex: 'X = 8 + 2.5 = 10.5, \\quad Y = 4.330\\ldots'},
        {text: '$X$ and $Y$ are at right angles, so Pythagoras gives the size.', tex: '\\sqrt{10.5^2 + 4.330^2} = \\sqrt{129} = 11.357\\ldots \\approx 11.4 \\text{ N}'},
        {text: 'In the same triangle, $Y$ is opposite the angle and $X$ is next to it.', tex: '\\theta = \\tan^{-1}\\frac{4.330}{10.5} = 22.4^\\circ'},
        {text: 'Sense check: the resultant lies between the two forces, closer to the larger $8$ N force.'}
      ],
      answer: '$11.4$ N at $22.4^\\circ$ north of east'
    },
    {
      title: 'Actual friction or limiting friction?',
      level: 2,
      question: 'A crate of mass $5$ kg rests on rough horizontal ground. A rope pulls it with a force of $12$ N at $30^\\circ$ above the horizontal, and the crate stays at rest. Find the normal reaction and the frictional force, and show that the crate can stay at rest if $\\mu = 0.25$. Take $g = 10$ m s⁻².',
      steps: [
        {text: 'The forces: weight $50$ N down, $R$ up, the $12$ N pull, and friction $F$ against the horizontal part of the pull.'},
        {text: 'Resolve vertically. The rope lifts a little, so $R$ is **not** $50$ N.', tex: 'R + 12\\sin 30^\\circ = 50 \\;\\Rightarrow\\; R = 44 \\text{ N}'},
        {text: 'Resolve horizontally. At rest, so friction balances the horizontal part of the pull.', tex: 'F = 12\\cos 30^\\circ = 10.39\\ldots \\text{ N}'},
        {text: 'The most friction the ground can provide:', tex: '\\mu R = 0.25 \\times 44 = 11 \\text{ N}'},
        {text: 'The friction needed is less than the maximum, so the crate stays at rest (but is not about to slip).', tex: '10.39 < 11'}
      ],
      answer: '$R = 44$ N, $F = 10.4$ N (3 s.f.); $10.4 < 11$, so the crate can stay at rest'
    },
    {
      title: 'Exam-style: holding a particle on a rough slope',
      level: 3,
      question: 'A particle of mass $2$ kg rests on a rough plane inclined at $30^\\circ$ to the horizontal. The coefficient of friction is $0.4$. A force of magnitude $P$ N acts on the particle up the plane, along a line of greatest slope. Given that the particle remains in equilibrium, find the set of possible values of $P$, giving values correct to 3 significant figures.',
      steps: [
        {text: 'Resolve along and perpendicular to the plane, so that $P$ and friction each lie along one direction. The weight is $20$ N.'},
        {text: 'Perpendicular to the plane nothing moves, so $R$ balances the weight’s component into the plane.', tex: 'R = 20\\cos 30^\\circ = 17.32\\ldots \\text{ N}'},
        {text: 'The greatest possible friction:', tex: '\\mu R = 0.4 \\times 17.32\\ldots = 6.928\\ldots \\text{ N}'},
        {text: 'The weight’s component down the plane is opposite the $30^\\circ$ angle, so it uses sin.', tex: '20\\sin 30^\\circ = 10 \\text{ N}'},
        {text: 'Smallest $P$: about to slide **down**, so friction acts **up** the plane and helps $P$.', tex: 'P + 6.928 = 10 \\;\\Rightarrow\\; P = 3.07 \\text{ N}'},
        {text: 'Largest $P$: about to slide **up**, so friction acts **down** the plane, against $P$.', tex: 'P = 10 + 6.928 = 16.9 \\text{ N}'},
        {text: 'In between, the friction needed is less than $\\mu R$, so the particle stays at rest.', tex: '3.07 \\le P \\le 16.9'}
      ],
      answer: '$3.07 \\le P \\le 16.9$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A box at rest has $R = 50$ N, $\\mu = 0.4$ and a horizontal pull of $14$ N, so “friction $= \\mu R = 20$ N”.',
      right: 'At rest, friction just balances the pull: $F = 14$ N. $\\mu R = 20$ N is only the **maximum** friction.',
      why: '$F = \\mu R$ only when the box is about to slip. Friction of $20$ N against a $14$ N pull would leave a $6$ N resultant, and the box would start moving backwards.'
    },
    {
      wrong: 'A $5$ kg crate is pulled by $12$ N at $30^\\circ$ above the horizontal, so “$R = mg = 50$ N”.',
      right: 'Resolve vertically: $R + 12\\sin 30^\\circ = 50$, so $R = 44$ N.',
      why: '$R$ is whatever the surface needs to push. Part of the pull lifts the crate, so the ground pushes less. $R = mg$ only when no other force has a vertical part (and on a slope, $R = mg\\cos\\alpha$).'
    },
    {
      wrong: 'On a $30^\\circ$ slope, “the weight’s component down the slope is $mg\\cos 30^\\circ$”.',
      right: 'Down the slope it is $mg\\sin 30^\\circ$; into the slope it is $mg\\cos 30^\\circ$.',
      why: 'Test with a flat floor, $\\alpha = 0$: nothing pulls a particle along a flat floor, and $\\sin 0 = 0$, but $\\cos 0 = 1$ would give the whole weight.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Two forces act on a particle: $6$ N due east and $8$ N due north. Find the magnitude of the resultant force.',
      figure: particleFig([{deg: 0, L: 2.25, label: '$6$ N'}, {deg: 90, L: 3, label: '$8$ N'}]),
      answer: {type: 'number', value: 10, unit: 'N'},
      hint: 'The two forces are at right angles, so they are the shorter sides of a right-angled triangle.',
      solution: ['The forces are perpendicular, so use Pythagoras.', '$\\sqrt{6^2 + 8^2} = \\sqrt{100} = 10$ N']
    },
    {
      id: 'q2', level: 1, calc: true,
      prompt: 'A force of $20$ N acts at $35^\\circ$ above the horizontal. Find the horizontal component of the force, correct to 3 significant figures.',
      figure: particleFig([{deg: 35, L: 3, label: '$20$ N'}], [{from: 0, to: 35, label: '$35^\\circ$'}]),
      answer: {type: 'number', value: 20 * cosD(35), sf: 3, unit: 'N'},
      hint: 'The force is the hypotenuse of a right-angled triangle. Is the horizontal side next to the $35^\\circ$ angle, or opposite it?',
      solution: ['The horizontal component is next to the $35^\\circ$ angle, so use cos.', '$20\\cos 35^\\circ = 16.383\\ldots = 16.4$ N (3 s.f.)']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A box rests on a rough slope. Nothing else touches it. Which list gives all the forces acting on the box?',
      figure: slopeFig(30, '$30^\\circ$', [], {base: 6, d: 2.2, s: 1.2}),
      answer: {type: 'mcq', choices: ['Weight, normal reaction and friction', 'Weight and normal reaction', 'Weight, normal reaction, friction and a force down the slope', 'Normal reaction and friction'], correct: 0,
        why: {1: 'The slope is rough and the box is not sliding. Something must stop it sliding down: friction, acting up the slope.',
          2: 'The pull down the slope is a component of the weight, not an extra force. Adding it would count gravity twice.',
          3: 'Everything with mass has a weight: gravity acts on the box whatever else does.'}},
      hint: 'Gravity acts on everything. Then think about what the slope does to the box: it pushes, and it grips.',
      solution: ['Weight acts vertically down.', 'The slope pushes at right angles to its surface: the normal reaction.', 'The slope is rough, so friction acts up the slope, stopping the box sliding down.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A book rests on a shelf. The shelf pushes upwards on the book with a force of $15$ N. Which force is paired with this one by Newton’s third law?',
      answer: {type: 'mcq', choices: ['The book pushes down on the shelf with $15$ N.', 'The Earth pulls the book down with $15$ N (its weight).', 'The book pulls up on the Earth with $15$ N.'], correct: 0,
        why: {1: 'The weight also acts on the book. It equals $15$ N because the book is in equilibrium, not because of the third law: third-law partners act on different bodies.',
          2: 'That is the partner of the book’s weight: a different interaction, between the book and the Earth.'}},
      hint: 'A third-law pair comes from one interaction between two bodies. Swap the two bodies and reverse the direction.',
      solution: ['The interaction is between the shelf and the book.', 'Swap the bodies and reverse the direction: the book pushes **down** on the **shelf** with $15$ N.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A particle moves on a surface that is modelled as **smooth**. What does this model assume?',
      answer: {type: 'mcq', choices: ['There is no friction between the particle and the surface.', 'There is no normal reaction from the surface.', 'The surface is horizontal.'], correct: 0,
        why: {1: 'Smooth removes only the frictional part of the contact force. The surface still pushes at right angles, or the particle would fall through it.',
          2: 'A smooth surface can be inclined: a smooth slope is a common exam set-up.'}},
      hint: 'A contact force has two components. Which one does “smooth” remove?',
      solution: ['A contact force has a normal component and a frictional component.', 'A smooth contact has **no friction**; the normal reaction is still there. Real surfaces always have some friction, so this is a model.']
    },
    {
      id: 'q6', level: 2, calc: true,
      prompt: 'Two forces act on a particle: $10$ N horizontally, and $6$ N at $40^\\circ$ above the first force, as shown. Find the magnitude of the resultant force, correct to 3 significant figures.',
      figure: particleFig([{deg: 0, L: 3.4, label: '$10$ N'}, {deg: 40, L: 2.1, label: '$6$ N'}], [{from: 0, to: 40, label: '$40^\\circ$', ref: false}]),
      answer: {type: 'number', value: Math.hypot(10 + 6 * cosD(40), 6 * sinD(40)), sf: 3, unit: 'N'},
      hint: 'Split the $6$ N force into a part along the $10$ N force and a part at right angles to it. Then add the parts in each direction.',
      solution: ['Along: $X = 10 + 6\\cos 40^\\circ = 14.596\\ldots$', 'Across: $Y = 6\\sin 40^\\circ = 3.856\\ldots$', 'Magnitude $= \\sqrt{X^2 + Y^2} = 15.097\\ldots = 15.1$ N (3 s.f.)']
    },
    {
      id: 'q7', level: 2, calc: true,
      prompt: 'Forces of $5$ N due east, $9$ N due north and $2$ N due west act on a particle. Find the angle between the resultant force and the east direction, correct to 1 decimal place.',
      figure: particleFig([{deg: 0, L: 2.1, label: '$5$ N'}, {deg: 90, L: 3, label: '$9$ N'}, {deg: 180, L: 1.3, label: '$2$ N'}]),
      answer: {type: 'number', value: Math.atan2(9, 3) / RAD, dp: 1, unit: '°'},
      hint: 'Combine the east and west forces first, then use the right-angled triangle of the east and north totals.',
      solution: ['East: $X = 5 - 2 = 3$ N. North: $Y = 9$ N.', '$\\tan\\theta = \\dfrac{9}{3} = 3$', '$\\theta = \\tan^{-1} 3 = 71.565\\ldots = 71.6^\\circ$ (1 d.p.) north of east']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: `A particle of mass $3$ kg is held at rest on a smooth plane inclined at $25^\\circ$ to the horizontal by a force $P$ N acting up the plane along a line of greatest slope. Find $P$, correct to 3 significant figures. ${G10}`,
      figure: slopeFig(25, '$25^\\circ$', [{dir: 'down', label: '$30$ N', color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'}, {dir: 'up', label: '$P$'}]),
      answer: {type: 'number', value: 30 * sinD(25), sf: 3, unit: 'N'},
      hint: 'Smooth means no friction. Resolve along the plane: which part of the weight pulls down the slope?',
      solution: ['Weight $= 30$ N; smooth, so no friction.', 'Along the plane: $P = 30\\sin 25^\\circ = 12.678\\ldots$', '$P = 12.7$ N (3 s.f.)']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'A particle of weight $12$ N is held in equilibrium by two light strings. One string is horizontal, with tension $S$ N. The other makes an angle of $40^\\circ$ with the horizontal, with tension $T$ N. Find $S$, correct to 3 significant figures.',
      figure: stringsFig(0, 40, '$12$ N'),
      answer: {type: 'number', value: 12 / tanD(40), sf: 3, unit: 'N'},
      hint: 'Resolve vertically first: only one string has a vertical component. Then resolve horizontally.',
      solution: ['Vertically: $T\\sin 40^\\circ = 12$, so $T = 18.668\\ldots$ N.', 'Horizontally: $S = T\\cos 40^\\circ = 14.301\\ldots$', '$S = 14.3$ N (3 s.f.)']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: `A crate of mass $8$ kg rests on rough horizontal ground. A rope pulls it with a force of $30$ N at $30^\\circ$ above the horizontal, and the crate stays at rest. Find the normal reaction. ${G10}`,
      figure: crateFig({deg: 30, P: '$30$ N', W: '$80$ N', angleLabel: '$30^\\circ$'}),
      answer: {type: 'number', value: 65, unit: 'N'},
      hint: 'Resolve vertically. Does the rope help to hold the crate up?',
      solution: ['Vertically: $R + 30\\sin 30^\\circ = 80$', '$R + 15 = 80$, so $R = 65$ N']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: `A box of mass $5$ kg rests on rough horizontal ground, where the coefficient of friction is $0.4$. A horizontal force of $14$ N acts on the box and it does not move. Find the magnitude of the frictional force. ${G10}`,
      answer: {type: 'number', value: 14, unit: 'N'},
      hint: 'Is the box on the point of slipping? Work out the largest friction possible, then ask how much is actually needed.',
      solution: ['$R = 50$ N, so the most friction possible is $\\mu R = 0.4 \\times 50 = 20$ N.', 'The box does not move, so friction just balances the pull.', '$14 < 20$, so this is possible: $F = 14$ N (not $20$ N).']
    },
    {
      id: 'q12', level: 1, calc: false,
      prompt: 'A particle rests on a rough surface. The normal component of the contact force is $40$ N and the frictional component is $9$ N. Find the magnitude of the total contact force.',
      answer: {type: 'number', value: 41, unit: 'N'},
      hint: 'The normal and frictional components are at right angles to each other.',
      solution: ['The two components are perpendicular, so use Pythagoras.', '$\\sqrt{40^2 + 9^2} = \\sqrt{1681} = 41$ N']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: `A crate of mass $6$ kg rests on rough horizontal ground. A rope pulls it with a force of $20$ N at $25^\\circ$ above the horizontal, and the crate is on the point of slipping. Find the coefficient of friction, correct to 3 significant figures. ${G10}`,
      figure: crateFig({deg: 25, P: '$20$ N', W: '$60$ N', angleLabel: '$25^\\circ$'}),
      answer: {type: 'number', value: 20 * cosD(25) / (60 - 20 * sinD(25)), sf: 3},
      hint: 'Find $R$ by resolving vertically (the rope lifts a little) and $F$ by resolving horizontally. On the point of slipping, $F = \\mu R$.',
      solution: ['Vertically: $R = 60 - 20\\sin 25^\\circ = 51.547\\ldots$ N', 'Horizontally: $F = 20\\cos 25^\\circ = 18.126\\ldots$ N', 'Limiting: $\\mu = \\dfrac{F}{R} = 0.351\\ldots = 0.352$ (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: `A particle of mass $4$ kg rests on a rough plane inclined at angle $\\alpha$ to the horizontal, where $\\sin\\alpha = 0.6$. No other force acts, and the particle is on the point of slipping down the plane. Find the coefficient of friction. ${G10}`,
      figure: slopeFig(A345, '$\\alpha$', [{dir: 'down', label: '$40$ N', color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'}, {dir: 'up', label: '$F$', color: 'pink', L: 1.5}], {base: 6, d: 2.4, s: 1.1}),
      answer: {type: 'number', value: 0.75},
      hint: 'If $\\sin\\alpha = 0.6$, what is $\\cos\\alpha$? Resolve perpendicular to the plane for $R$ and along it for $F$.',
      solution: ['$\\sin\\alpha = 0.6$, so $\\cos\\alpha = 0.8$ (a $3, 4, 5$ triangle).', 'Perpendicular: $R = 40\\cos\\alpha = 32$ N. Along: $F = 40\\sin\\alpha = 24$ N, up the plane.', 'Limiting: $\\mu = \\dfrac{24}{32} = 0.75$']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: `A particle of mass $5$ kg rests on a rough plane inclined at $30^\\circ$ to the horizontal. The coefficient of friction is $0.4$. A force of $P$ N acting up the plane along a line of greatest slope is just large enough to make the particle about to move up the plane. Find $P$, correct to 3 significant figures. ${G10}`,
      figure: slopeFig(30, '$30^\\circ$', [{dir: 'down', label: '$50$ N', color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'}, {dir: 'up', label: '$P$'}, {dir: 'downslope', label: '$F$', color: 'pink', L: 1.2, more: {anchor: 'nw'}}], {d: 2.8}),
      answer: {type: 'number', value: 25 + 0.4 * 50 * cosD(30), sf: 3, unit: 'N'},
      hint: 'About to move up, so friction is limiting and acts down the plane. Find $R$ first.',
      solution: ['Perpendicular: $R = 50\\cos 30^\\circ = 43.301\\ldots$ N', 'Limiting friction, down the plane: $F = 0.4 \\times 43.301\\ldots = 17.320\\ldots$ N', 'Along the plane: $P = 50\\sin 30^\\circ + F = 25 + 17.320\\ldots = 42.3$ N (3 s.f.)']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'A particle of weight $12$ N hangs in equilibrium from two light strings, one on each side. The left string makes an angle of $30^\\circ$ with the horizontal and has tension $S$ N; the right string makes an angle of $60^\\circ$ with the horizontal and has tension $T$ N. Find $T$, correct to 3 significant figures.',
      figure: stringsFig(30, 60, '$12$ N'),
      answer: {type: 'number', value: 12 * cosD(30), sf: 3, unit: 'N'},
      hint: 'Resolve horizontally and vertically to get two equations in $S$ and $T$. Use the horizontal one to write $S$ in terms of $T$.',
      solution: ['Horizontally: $S\\cos 30^\\circ = T\\cos 60^\\circ$, so $S = \\dfrac{T}{\\sqrt{3}}$.', 'Vertically: $S\\sin 30^\\circ + T\\sin 60^\\circ = 12$, so $\\dfrac{T}{2\\sqrt{3}} + \\dfrac{\\sqrt{3}\\,T}{2} = 12$.', 'Multiply by $2\\sqrt{3}$: $4T = 24\\sqrt{3}$, so $T = 6\\sqrt{3} = 10.392\\ldots = 10.4$ N (3 s.f.)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: `A particle of mass $2$ kg is held at rest on a smooth plane inclined at angle $\\alpha$ to the horizontal, where $\\tan\\alpha = \\frac{3}{4}$, by a horizontal force of $P$ N. Find the normal reaction between the particle and the plane. ${G10}`,
      figure: slopeFig(A345, '$\\alpha$', [{dir: 'down', label: '$20$ N', color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'}, {dir: 'push', label: '$P$'}], {base: 6, d: 2.4, s: 1.1}),
      answer: {type: 'number', value: 25, unit: 'N'},
      hint: 'Resolve along the plane first to find $P$. Then resolve perpendicular to the plane: both the weight and $P$ have components into it.',
      solution: ['$\\tan\\alpha = \\frac{3}{4}$, so $\\sin\\alpha = 0.6$ and $\\cos\\alpha = 0.8$.', 'Along the plane: $P\\cos\\alpha = 20\\sin\\alpha$, so $0.8P = 12$ and $P = 15$.', 'Perpendicular: $R = 20\\cos\\alpha + P\\sin\\alpha = 16 + 9 = 25$ N']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Horizontal or vertical component of one force; the angle is to the horizontal or to the vertical
      id: 'g-components', level: 1,
      make(r) {
        const F = r.int(5, 60), th = r.pick([15, 20, 25, 35, 40, 50, 55, 65, 70, 75]);
        const ref = r.pick(['horizontal', 'horizontal', 'vertical']), want = r.pick(['horizontal', 'vertical']);
        const useCos = ref === want, val = F * (useCos ? cosD(th) : sinD(th)), fn = useCos ? '\\cos' : '\\sin', left = r.chance(0.4);
        const deg = ref === 'horizontal' ? (left ? 180 - th : th) : (left ? 90 + th : 90 - th);
        return {
          level: 1, calc: true,
          prompt: `A force of $${F}$ N acts at $${th}^\\circ$ ${ref === 'horizontal' ? 'above the horizontal' : 'to the upward vertical'}, as shown. Find the ${want} component of the force, correct to 3 significant figures.`,
          figure: particleFig([{deg, L: 3, label: `$${F}$ N`}], [{from: ref === 'horizontal' ? (left ? 180 : 0) : 90, to: deg, label: `$${th}^\\circ$`}]),
          answer: {type: 'number', value: val, sf: 3, unit: 'N'},
          hint: 'The force is the hypotenuse of a right-angled triangle. The component next to the marked angle uses cos; the one opposite it uses sin.',
          solution: [`The ${want} component is ${useCos ? 'next to' : 'opposite'} the $${th}^\\circ$ angle, so use $${fn}$.`, `$${F}${fn} ${th}^\\circ = ${calc(val)} = ${sf3(val)}$ N (3 s.f.)`]
        };
      }
    },
    {
      // Limiting friction on level ground: find μ, the greatest force, or R
      id: 'g-limiting', level: 1,
      make(r) {
        const m = r.int(2, 12), mu = r.pick([0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5, 0.6, 0.75]);
        const R = 10 * m, F = roundTo(mu * R, 6), mode = r.pick(['mu', 'P']), body = r.pick(['block', 'box', 'crate', 'sledge']);
        if (mode === 'mu') return {
          level: 1, calc: false,
          prompt: `A ${body} of mass $${m}$ kg rests on rough horizontal ground. A horizontal force of $${num(F)}$ N acts on it, and the ${body} is about to slip. Find the coefficient of friction. ${G10}`,
          answer: {type: 'number', value: mu},
          hint: 'Find $R$ by resolving vertically. About to slip means friction has reached its maximum, $\\mu R$.',
          solution: [`Vertically: $R = ${m} \\times 10 = ${R}$ N.`, `About to slip, so friction is limiting and balances the force: $\\mu R = ${num(F)}$ N.`, `$\\mu = \\dfrac{${num(F)}}{${R}} = ${num(mu)}$`]
        };
        return {
          level: 1, calc: false,
          prompt: `A ${body} of mass $${m}$ kg rests on rough horizontal ground. The coefficient of friction is $${num(mu)}$. Find the greatest horizontal force that can act on the ${body} without it moving. ${G10}`,
          answer: {type: 'number', value: F, unit: 'N'},
          hint: 'Friction can grow until it reaches $\\mu R$. Any larger force and friction cannot keep up.',
          solution: [`Vertically: $R = ${m} \\times 10 = ${R}$ N.`, `Most friction possible: $\\mu R = ${num(mu)} \\times ${R} = ${num(F)}$ N.`, `The greatest force is $${num(F)}$ N, when the ${body} is about to slip.`]
        };
      }
    },
    {
      // Resultant of forces along compass directions: magnitude or angle with east
      id: 'g-resultant', level: 2,
      make(r) {
        let a, b, c, d, X, Y;
        do {
          a = r.int(3, 15); b = r.int(2, 14);
          c = r.chance(0.6) ? r.int(1, a - 1) : 0; d = r.chance(0.4) ? r.int(1, b - 1) : 0;
          X = a - c; Y = b - d;
        } while (X === Y);
        const mag = r.chance(0.5), M2 = X * X + Y * Y, M = Math.sqrt(M2), exact = Number.isInteger(M), th = Math.atan2(Y, X) / RAD;
        const parts = [[a, 'east', 0], [b, 'north', 90], [c, 'west', 180], [d, 'south', 270]].filter(p => p[0] > 0);
        const list = parts.map(([F, w]) => `$${F}$ N due ${w}`), big = Math.max(a, b, c, d);
        const comps = `East: $X = ${c ? `${a} - ${c} = ${X}` : a}$ N. North: $Y = ${d ? `${b} - ${d} = ${Y}` : b}$ N.`;
        return {
          level: 2, calc: true,
          prompt: `Forces of ${list.slice(0, -1).join(', ')} and ${list[list.length - 1]} act on a particle. ${mag ? `Find the magnitude of the resultant force${exact ? '' : ', correct to 3 significant figures'}.` : 'Find the angle between the resultant force and the east direction, correct to 1 decimal place.'}`,
          figure: particleFig(parts.map(([F, , deg]) => ({deg, L: r3(0.9 + 2.1 * F / big), label: `$${F}$ N`}))),
          answer: mag ? (exact ? {type: 'number', value: M, unit: 'N'} : {type: 'number', value: M, sf: 3, unit: 'N'}) : {type: 'number', value: th, dp: 1, unit: '°'},
          hint: 'Find the total east part (east minus west) and north part (north minus south) first. They are at right angles.',
          solution: mag
            ? [comps, `Magnitude $= \\sqrt{${X}^2 + ${Y}^2} = \\sqrt{${M2}}$`, exact ? `$= ${M}$ N` : `$= ${calc(M)} = ${sf3(M)}$ N (3 s.f.)`]
            : [comps, `$\\tan\\theta = \\dfrac{${Y}}{${X}}$`, `$\\theta = ${calc(th)} = ${dp1(th)}^\\circ$ (1 d.p.) north of east`]
        };
      }
    },
    {
      // Actual friction when not limiting (one force, or two opposite forces)
      id: 'g-friction', level: 2,
      make(r) {
        const m = r.int(3, 12), R = 10 * m, mu = r.pick([0.3, 0.4, 0.5, 0.6]), Fmax = roundTo(mu * R, 6), two = r.chance(0.4);
        const need = two ? r.int(1, Fmax - 1) : r.int(2, Fmax - 1), P2 = r.int(2, 20), P1 = P2 + need;
        const body = r.pick(['box', 'crate', 'trunk']);
        return {
          level: 2, calc: false,
          prompt: two
            ? `Two horizontal forces act on a ${body} of mass $${m}$ kg on rough horizontal ground: $${P1}$ N to the right and $${P2}$ N to the left. The coefficient of friction is $${num(mu)}$ and the ${body} stays at rest. Find the magnitude of the frictional force. ${G10}`
            : `A ${body} of mass $${m}$ kg rests on rough horizontal ground, where the coefficient of friction is $${num(mu)}$. A horizontal force of $${need}$ N acts on the ${body} and it does not move. Find the magnitude of the frictional force. ${G10}`,
          answer: {type: 'number', value: need, unit: 'N'},
          hint: 'Is it on the point of slipping? Work out the most friction possible, then ask how much is actually needed to stay at rest.',
          solution: [`$R = ${R}$ N, so the most friction possible is $\\mu R = ${num(mu)} \\times ${R} = ${num(Fmax)}$ N.`,
            two ? `At rest, so friction balances the difference of the two forces: $F = ${P1} - ${P2} = ${need}$ N.` : `At rest, so friction just balances the force: $F = ${need}$ N.`,
            `$${need} < ${num(Fmax)}$, so this is possible: $F = ${need}$ N, not $\\mu R$.`]
        };
      }
    },
    {
      // Rough slope, limiting equilibrium with a force up the plane (about to move up, or about to slip down)
      id: 'g-rough-slope', level: 3,
      make(r) {
        const A = r.pick([
          {deg: A345, s: 0.6, c: 0.8, given: '$\\sin\\alpha = 0.6$', note: '$\\sin\\alpha = 0.6$, so $\\cos\\alpha = 0.8$.'},
          {deg: Math.atan2(7, 24) / RAD, s: 0.28, c: 0.96, given: '$\\sin\\alpha = 0.28$', note: '$\\sin\\alpha = 0.28$, so $\\cos\\alpha = \\sqrt{1 - 0.28^2} = 0.96$.'},
          {deg: 30, s: 0.5, c: cosD(30), given: null}]);
        const m = r.int(2, 10), W = 10 * m, up = r.chance(0.5);
        const mu = r.pick([0.2, 0.25, 0.3, 0.4, 0.5].filter(u => up || u < A.s / A.c - 0.04));
        const Ws = roundTo(W * A.s, 6), R = W * A.c, F = mu * R, P = up ? Ws + F : Ws - F, is30 = !A.given;
        const R_ = is30 ? calc(R) : num(R), F_ = is30 ? calc(F) : num(F), sin_ = is30 ? '\\sin 30^\\circ' : '\\sin\\alpha', cos_ = is30 ? '\\cos 30^\\circ' : '\\cos\\alpha';
        return {
          level: 3, calc: true,
          prompt: `A particle of mass $${m}$ kg rests on a rough plane inclined at ${is30 ? '$30^\\circ$' : 'angle $\\alpha$'} to the horizontal${is30 ? '' : `, where ${A.given}`}. The coefficient of friction between the particle and the plane is $${num(mu)}$. A force of $P$ N, acting up the plane along a line of greatest slope, holds the particle in equilibrium. Given that the particle is on the point of moving ${up ? 'up' : 'down'} the plane, find $P$${is30 ? ', correct to 3 significant figures' : ''}. ${G10}`,
          figure: slopeFig(A.deg, is30 ? '$30^\\circ$' : '$\\alpha$', [{dir: 'down', label: `$${W}$ N`, color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'},
            ...(up ? [{dir: 'up', label: '$P$'}, {dir: 'downslope', label: '$F$', color: 'pink', L: 1.2, more: {anchor: 'nw'}}]
              : [{dir: 'up', label: '$P$', L: 2.2, more: {anchor: 'nw'}}, {dir: 'up', label: '$F$', color: 'pink', L: 1.2, more: {anchor: 'se'}}])],
          A.s < 0.4 ? {base: 7, d: 3.4, s: 1.1} : {base: 6, d: 2.4, s: 1.1}),
          answer: is30 ? {type: 'number', value: P, sf: 3, unit: 'N'} : {type: 'number', value: roundTo(P, 6), unit: 'N'},
          hint: `Find $R$ by resolving perpendicular to the plane. Friction is limiting, and acts against the way the particle is about to move: here, ${up ? 'down' : 'up'} the plane.`,
          solution: [...(is30 ? [] : [A.note]),
            `Perpendicular: $R = ${W}${cos_} = ${R_}$ N.`,
            `Limiting friction, ${up ? 'down' : 'up'} the plane: $F = \\mu R = ${num(mu)} \\times ${R_} = ${F_}$ N.`,
            up ? `Along the plane: $P = ${W}${sin_} + F = ${num(Ws)} + ${F_}$` : `Along the plane: $P + F = ${W}${sin_}$, so $P = ${num(Ws)} - ${F_}$`,
            is30 ? `$P = ${calc(P)} = ${sf3(P)}$ N (3 s.f.)` : `$P = ${num(P)}$ N`]
        };
      }
    },
    {
      // A particle hanging from two strings (or one horizontal string): find a tension
      id: 'g-strings', level: 3,
      make(r) {
        const W = r.int(5, 40), horiz = r.chance(0.4), ANG = [20, 25, 30, 35, 40, 45, 50, 55, 60, 65, 70];
        let a, b, askS, S, T;
        for (let i = 0; ; i++) {
          a = horiz ? 0 : r.pick(ANG); b = r.pick(ANG); askS = r.chance(0.5);
          T = W / (sinD(b) + cosD(b) * tanD(a));   // from S cos a = T cos b and S sin a + T sin b = W
          S = T * cosD(b) / cosD(a);
          if (!nice(askS ? S : T) || i > 30) break;
        }
        const val = askS ? S : T, X = askS ? 'S' : 'T';
        return {
          level: 3, calc: true,
          prompt: `A particle of weight $${W}$ N hangs in equilibrium from two light strings. ${horiz ? 'One string is horizontal, with tension $S$ N. The other'
            : `The left string makes an angle of $${a}^\\circ$ with the horizontal and has tension $S$ N; the right string`} makes an angle of $${b}^\\circ$ with the horizontal${horiz ? ', with' : ' and has'} tension $T$ N. Find $${X}$, correct to 3 significant figures.`,
          figure: stringsFig(a, b, `$${W}$ N`),
          answer: {type: 'number', value: val, sf: 3, unit: 'N'},
          hint: horiz ? 'Resolve vertically first: only one string has a vertical component.'
            : 'Resolve horizontally (the horizontal components balance) and vertically (the vertical components hold up the weight). Then solve the two equations together.',
          solution: horiz
            ? [`Vertically: only $T$ has a vertical component, so $T\\sin ${b}^\\circ = ${W}$ and $T = ${nice(T) ? num(T) : calc(T)}$ N.`,
              ...(askS ? [`Horizontally: $S = T\\cos ${b}^\\circ = ${calc(S)}$`] : []), `$${X} = ${sf3(val)}$ N (3 s.f.)`]
            : [`Horizontally: $S\\cos ${a}^\\circ = T\\cos ${b}^\\circ$.`, `Vertically: $S\\sin ${a}^\\circ + T\\sin ${b}^\\circ = ${W}$.`,
              askS ? `So $T = \\dfrac{S\\cos ${a}^\\circ}{\\cos ${b}^\\circ}$ and $S(\\sin ${a}^\\circ + \\cos ${a}^\\circ \\tan ${b}^\\circ) = ${W}$.`
                : `So $S = \\dfrac{T\\cos ${b}^\\circ}{\\cos ${a}^\\circ}$ and $T(\\cos ${b}^\\circ \\tan ${a}^\\circ + \\sin ${b}^\\circ) = ${W}$.`,
              `$${X} = ${calc(val)} = ${sf3(val)}$ N (3 s.f.)`]
        };
      }
    },
    {
      // A crate pulled (above) or pushed (below the horizontal) in limiting equilibrium: find μ or P
      id: 'g-pull-angle', level: 3,
      make(r) {
        const m = r.int(3, 12), W = 10 * m, push = r.chance(0.35), findMu = r.chance(0.5);
        const A = r.pick([{deg: 30, s: 0.5, c: cosD(30)},
          {deg: A345, s: 0.6, c: 0.8, given: '$\\tan\\theta = \\frac{3}{4}$', note: '$\\tan\\theta = \\frac{3}{4}$, so $\\sin\\theta = 0.6$ and $\\cos\\theta = 0.8$.'}]);
        const is30 = !A.given, sg = push ? 1 : -1, pm = push ? '+' : '-';
        const sin_ = is30 ? '\\sin 30^\\circ' : '\\sin\\theta', cos_ = is30 ? '\\cos 30^\\circ' : '\\cos\\theta', ang = is30 ? '$30^\\circ$' : 'an angle $\\theta$';
        const how = `${push ? `pushed by a force of $P$ N directed at ${ang} below` : `pulled by a rope with a force of $P$ N at ${ang} above`} the horizontal${is30 ? '' : `, where ${A.given}`}`;
        const show = x => (nice(x) ? num(x) : `${calc(x)} = ${sf3(x)}`), rnd = x => (nice(x) ? '' : ', correct to 3 significant figures');
        let P, mu, prompt, solution;
        if (findMu) {
          do { P = r.int(Math.ceil(0.15 * W), Math.floor(0.6 * W)); mu = P * A.c / (W + sg * P * A.s); } while (mu < 0.1 || mu > 0.9);
          const R = W + sg * P * A.s, F_ = is30 ? calc(P * A.c) : num(P * A.c);
          prompt = `A crate of mass $${m}$ kg rests on rough horizontal ground. It is ${how}. When $P = ${P}$ the crate is on the point of slipping. Find the coefficient of friction${rnd(mu)}. ${G10}`;
          solution = [...(is30 ? [] : [A.note]), `Vertically: $R = ${W} ${pm} ${P}${sin_} = ${num(R)}$ N.`, `Horizontally: $F = ${P}${cos_} = ${F_}$ N.`,
            `On the point of slipping, $F = \\mu R$: $\\mu = \\dfrac{${F_}}{${num(R)}} = ${show(mu)}$`];
        } else {
          mu = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]);
          P = mu * W / (A.c - sg * mu * A.s);
          const k = num(mu * A.s), cv = is30 ? calc(A.c) : num(A.c);
          prompt = `A crate of mass $${m}$ kg rests on rough horizontal ground, where the coefficient of friction is $${num(mu)}$. It is ${how}. Find the value of $P$ for which the crate is on the point of slipping${rnd(P)}. ${G10}`;
          solution = [...(is30 ? [] : [A.note]), `Vertically: $R = ${W} ${pm} P${sin_}$.`,
            `On the point of slipping: $P${cos_} = \\mu R = ${num(mu)}(${W} ${pm} P${sin_})$.`,
            `So $P(${cos_} ${push ? '-' : '+'} ${num(mu)}${sin_}) = ${num(mu * W)}$, where $${num(mu)}${sin_} = ${k}$.`,
            `$P = \\dfrac{${num(mu * W)}}{${cv} ${push ? '-' : '+'} ${k}} = ${show(P)}$ N`];
        }
        return {
          level: 3, calc: true, prompt, solution,
          figure: crateFig({deg: A.deg, push, P: '$P$ N', W: `$${W}$ N`, angleLabel: is30 ? '$30^\\circ$' : '$\\theta$'}),
          answer: findMu ? (nice(mu) ? {type: 'number', value: roundTo(mu, 6)} : {type: 'number', value: mu, sf: 3})
            : (nice(P) ? {type: 'number', value: roundTo(P, 6), unit: 'N'} : {type: 'number', value: P, sf: 3, unit: 'N'}),
          hint: `Resolve vertically for $R$: the force ${push ? 'presses the crate down' : 'lifts the crate a little'}. Then resolve horizontally and use $F = \\mu R$.`
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Why doesn’t it slide?',
        layout: 'split',
        figure: RAMP_VIEW,
        beats: [
          {say: 'A box rests on a rough ramp. Gravity pulls it down, so why doesn’t it slide?',
            do: [{title: 'Forces and equilibrium'}, {text: 'A box rests on a rough ramp. Why doesn’t it slide?'}, {draw: slopeItems(RAMP, '$30^\\circ$')}]},
          {say: 'Because other forces push back. When all the forces on an object cancel out, it is in equilibrium.',
            do: [{draw: [rampW(''), rampR(''), rampF(''), {point: RAMP.G, color: 'white'}]},
              {text: '**Equilibrium**: the forces cancel out, so the resultant is zero.', tone: 'accent'}]},
          {say: 'To check, we draw a force diagram, split forces into components, and use friction to decide whether it slips.',
            do: [{list: ['Draw a force diagram', 'Resolve into components', 'Check friction: does it slip?']}]}
        ]
      },
      {
        chapter: 'Force diagrams',
        layout: 'split',
        figure: RAMP_VIEW,
        beats: [
          {say: 'First, the force diagram. We model the box as a particle: every force acts at one point.',
            do: [{title: 'Force diagrams'}, {draw: [...slopeItems(RAMP, '$30^\\circ$'), {point: RAMP.G, color: 'white'}]},
              {text: 'Model the box as a **particle**: every force acts at one point.'}]},
          {say: 'Its weight, m g, acts straight down. We take g as ten metres per second squared.',
            do: [{draw: rampW()}, {math: 'W = mg, \\quad g = 10 \\text{ m s}^{-2}', id: 'w'}]},
          {say: 'The ramp pushes at right angles to its surface. This is the normal reaction, R.',
            do: [{draw: rampR()}, {text: 'Normal reaction $R$: at right angles to the surface.'}]},
          {say: 'Friction, F, acts along the surface, against the way the box would slide: here, up the slope.',
            do: [{draw: rampF()}, {text: 'Friction $F$: along the surface, against the slide.'}]},
          {say: 'R and F are two parts of one contact force. A smooth surface has no friction: a model, never exactly true.',
            do: [{text: '**Smooth** contact: no friction. A model, never exactly true.', tone: 'warn'}]},
          {say: 'Newton’s third law: the box pushes on the ramp with an equal force R, in the opposite direction.',
            do: [{draw: arrow(RAMP.foot, RAMP.dirs.into, 1.1, '$R$', 'muted', {dashed: true})},
              {text: 'Third law: the box pushes **on the ramp** with $R$, the opposite way.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Components',
        layout: 'split',
        figure: {view: [-0.9, 6.6, -1.2, 3.4], equal: true},
        beats: [
          {say: 'A force has a size and a direction. Here is twenty newtons, at thirty degrees above the horizontal.',
            do: [{title: 'Components'},
              {draw: [{seg: [[0, 0], [1.8, 0]], color: 'muted', dashed: true}, {vector: [[0, 0], [4.33, 2.5]], color: 'orange', label: '$20$ N', labelAt: 0.55, anchor: 'nw'},
                ...angleMark([1.5, 0], [0, 0], pt([0, 0], 30, 1.5), '$30^\\circ$', [1.75, 0.5]), {point: [0, 0], color: 'white'}]}]},
          {say: 'Replace it with two forces at right angles, one horizontal and one vertical: its components.',
            do: [{draw: [{vector: [[0, 0], [4.33, 0]], color: 'yellow', dashed: true},
              {label: [2.16, -0.4], text: '$20\\cos 30^\\circ$', color: 'yellow'},
              {vector: [[4.33, 0], [4.33, 2.5]], color: 'yellow', dashed: true, label: '$20\\sin 30^\\circ$', anchor: 'e'},
              {angle: [[0, 0], [4.33, 0], [4.33, 2.5]], right: true, color: 'muted'}]}]},
          {say: 'The force is the hypotenuse. The side next to the angle is twenty cos thirty, about seventeen point three newtons.',
            do: [{math: '20\\cos 30^\\circ = 17.3 \\text{ N}', id: 'h', note: 'next to the angle'}]},
          {say: 'The side opposite the angle is twenty sine thirty, which is ten newtons.',
            do: [{math: '20\\sin 30^\\circ = 10 \\text{ N}', id: 'v', note: 'opposite the angle'}]},
          {say: 'So the component next to the marked angle uses cos, and the one opposite uses sine.',
            do: [{math: 'F\\cos\\theta \\text{ next to } \\theta, \\quad F\\sin\\theta \\text{ opposite}', id: 'rule'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'The resultant',
        layout: 'split',
        figure: {view: [-0.8, 5.9, -1.1, 2.9], equal: true},
        beats: [
          {say: 'To combine forces, add their components. Eight newtons east, plus five cos sixty, gives an east total of ten point five.',
            do: [{title: 'The resultant'},
              {draw: [{vector: [[0, 0], [3.6, 0]], color: 'orange', label: '$8$ N', anchor: 's'}, {vector: [[0, 0], pt([0, 0], 60, 2.25)], color: 'orange', label: '$5$ N', labelAt: 0.6, anchor: 'nw'},
                ...angleMark([1.2, 0], [0, 0], pt([0, 0], 60, 1), '$60^\\circ$', pt([0, 0], 40, 1.15)), {point: [0, 0], color: 'white'}]},
              {math: 'X = 8 + 5\\cos 60^\\circ = 10.5', id: 'x'}]},
          {say: 'Northwards, five sine sixty is about four point three three. Together, these make one resultant force.',
            do: [{math: 'Y = 5\\sin 60^\\circ = 4.33', id: 'y'},
              {draw: [{vector: [[3.6, 0], [4.725, 1.949]], color: 'orange', dashed: true}, {vector: [[0, 0], [4.725, 1.949]], color: 'yellow', id: 'res'}]}]},
          {say: 'Pythagoras gives its size: eleven point four newtons. Inverse tan gives its direction: twenty two point four degrees above east.',
            do: [{math: '\\sqrt{10.5^2 + 4.33^2} = 11.4 \\text{ N}', id: 'mag'}, {math: '\\tan^{-1}\\tfrac{4.33}{10.5} = 22.4^\\circ', id: 'dir'},
              {draw: {label: [4.725, 1.949], text: '$11.4$ N', anchor: 'ne', color: 'yellow'}}, {box: 'mag'}]}
        ]
      },
      {
        chapter: 'Equilibrium',
        layout: 'split',
        figure: {view: [-3.3, 3.1, -2.3, 1.9], equal: true},
        beats: [
          {say: 'In equilibrium, the components in every direction add to zero. This particle hangs from two strings.',
            do: [{title: 'Equilibrium'}, {text: 'Equilibrium: the components in **every** direction add to zero.'}, {draw: stringsFig(0, 30, '$10$ N').items}]},
          {say: 'Resolve vertically first: only T has an upward part. T sine thirty equals ten, so T is twenty newtons.',
            do: [{draw: {vector: [[0, 0], [0, 0.95]], color: 'yellow', dashed: true, label: '$T\\sin 30^\\circ$', anchor: 'w'}},
              {math: 'T\\sin 30^\\circ = 10', id: 'v1'}, {math: 'T = 20 \\text{ N}', id: 'v2'}]},
          {say: 'Now horizontally. S must balance T cos thirty, so S is twenty cos thirty: seventeen point three newtons.',
            do: [{draw: {vector: [[0, 0], [1.645, 0]], color: 'yellow', dashed: true, label: '$T\\cos 30^\\circ$', labelAt: 0.75, anchor: 's'}},
              {math: 'S = 20\\cos 30^\\circ = 17.3 \\text{ N}', id: 'h1'}, {box: 'h1'}]}
        ]
      },
      {
        chapter: 'Friction',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -1.5, 2.8], equal: true},
        beats: [
          {say: 'Now friction. This box weighs fifty newtons, so R is fifty, and the coefficient of friction, mu, is nought point four.',
            do: [{title: 'Friction'},
              {draw: [{seg: [[-3.4, 0], [3.4, 0]], color: 'white'}, {rect: [[-0.8, 0], 1.6, 1.2], color: 'blue', fill: true},
                arrow([0, 0.6], 270, 1.8, '$50$ N', 'blue', {anchor: 'e'}), arrow([0, 0.6], 90, 1.8, '$R$', 'green')]},
              {math: 'R = 50 \\text{ N}, \\quad \\mu = 0.4', id: 'given'}]},
          {say: 'Friction can grow up to mu R: nought point four times fifty, twenty newtons. That’s limiting friction.',
            do: [{math: 'F_{\\max} = \\mu R = 0.4 \\times 50 = 20 \\text{ N}', id: 'max'}]},
          {say: 'Pull with eight newtons. The box stays still, so friction is just eight newtons: only what it needs.',
            do: [{draw: [{vector: [[0.8, 0.6], [1.6, 0.6]], id: 'P', color: 'orange', label: '$P$', labelAt: 1, anchor: 'e'},
              {vector: [[-0.8, 0.6], [-1.6, 0.6]], id: 'F', color: 'pink', label: '$F$', labelAt: 1, anchor: 'w'}]},
              {math: 'P = 8 \\;\\Rightarrow\\; F = 8 \\text{ N}', id: 'pf', note: 'only what is needed'}]},
          {say: 'A classic mistake is to say friction is twenty here. That would be bigger than the eight newton pull, and it would push the box backwards, which friction never does.',
            do: [{math: 'F = \\mu R = 20', id: 'wrong', note: 'wrong: it is not slipping'}, {strike: 'wrong'}]},
          {say: 'Pull with fourteen newtons, and friction rises to fourteen to match.',
            do: [{animate: {id: 'P', to: {vector: [[0.8, 0.6], [2.2, 0.6]]}, dur: 1.4}}, {animate: {id: 'F', to: {vector: [[-0.8, 0.6], [-2.2, 0.6]]}, dur: 1.4}, at: 0},
              {replace: 'pf', math: 'P = 14 \\;\\Rightarrow\\; F = 14 \\text{ N}'}]},
          {say: 'At twenty newtons, friction reaches its limit. The box is about to slip: this is limiting equilibrium.',
            do: [{animate: {id: 'P', to: {vector: [[0.8, 0.6], [2.8, 0.6]]}, dur: 1.4}}, {animate: {id: 'F', to: {vector: [[-0.8, 0.6], [-2.8, 0.6]]}, dur: 1.4}, at: 0},
              {replace: 'pf', math: 'P = 20 \\;\\Rightarrow\\; F = \\mu R = 20 \\text{ N}'}]},
          {say: 'So friction is at most mu R, and equals mu R only when slipping is about to happen.',
            do: [{math: 'F \\le \\mu R', id: 'rule', note: '$F = \\mu R$ only when about to slip'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-3.9, 4.2, -1.6, 2.9], equal: true},
        beats: [
          {say: 'Your turn. A five kilogram crate rests on rough ground. A rope pulls it with twelve newtons, at thirty degrees above the horizontal.',
            do: [{title: 'Your turn'}, {text: 'Mass $5$ kg, rope $12$ N at $30^\\circ$ above the horizontal. The crate stays at rest.'},
              {draw: crateItems({deg: 30, P: '$12$ N', W: '$50$ N', angleLabel: '$30^\\circ$'})}]},
          {say: 'Find the normal reaction, R. Careful: is it really fifty newtons?',
            do: [{try: 'Find the normal reaction $R$.', seconds: 8}]},
          {say: 'Resolve vertically. The rope lifts with twelve sine thirty, six newtons. So R plus six is fifty: R is forty four newtons.',
            do: [{answer: '$R + 12\\sin 30^\\circ = 50 \\Rightarrow R = 44$ N'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.8, 6.9, -0.6, 5], equal: true},
        beats: [
          {say: 'Exam style. A four kilogram particle rests on a rough slope. Sine alpha is nought point six, and mu is nought point five.',
            do: [{title: 'Exam-style'}, {text: 'Mass $4$ kg, $\\sin\\alpha = 0.6$, $\\mu = 0.5$. A force $P$ up the slope makes it about to move **up**. Find $P$.'},
              {draw: slopeItems(EX, '$\\alpha$')}]},
          {say: 'A force P up the slope makes it about to move up, so friction acts down the slope, against that motion.',
            do: [{draw: [arrow(EX.G, 270, 1.8, '$40$ N', 'blue', {anchor: 'w'}), arrow(EX.G, EX.dirs.normal, 1.8, '$R$', 'green'),
              arrow(EX.G, EX.dirs.up, 1.8, '$P$', 'orange'), arrow(EX.G, EX.dirs.downslope, 1.2, '$F$', 'pink', {anchor: 'nw'}), {point: EX.G, color: 'white'}]}]},
          {say: 'Resolve along and perpendicular to the slope. Cos alpha is nought point eight, so the forty newton weight splits into thirty two and twenty four.',
            do: [{draw: [{vector: [EX.G, exPerp], color: 'yellow', dashed: true, label: '$32$', labelAt: 0.4, anchor: 'se'},
              {vector: [exPerp, exTip], color: 'yellow', dashed: true, label: '$24$', labelAt: 0.5, anchor: 'e'}]},
              {math: '40\\cos\\alpha = 32, \\quad 40\\sin\\alpha = 24', id: 'c'}]},
          {say: 'Perpendicular to the slope nothing moves, so R is thirty two newtons.',
            do: [{math: 'R = 32 \\text{ N}', id: 'r'}]},
          {say: 'Friction is limiting: nought point five times thirty two, which is sixteen newtons.',
            do: [{math: 'F = \\mu R = 0.5 \\times 32 = 16 \\text{ N}', id: 'f'}]},
          {say: 'Along the slope, P balances both downward forces: twenty four plus sixteen, so P is forty newtons.',
            do: [{math: 'P = 24 + 16 = 40 \\text{ N}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check sine and cos: on a flat floor, alpha is zero and sine zero is zero, so nothing pulls along it.',
            do: [{text: 'Down the slope: $mg\\sin\\alpha$. Check: $\\sin 0 = 0$ on a flat floor.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: RAMP_VIEW,
        beats: [
          {say: 'To recap. Weight acts down, R is perpendicular to the surface, and friction acts along it.',
            do: [{title: 'Recap'}, {draw: [...slopeItems(RAMP, '$30^\\circ$'), rampW(), rampR(), rampF(), {point: RAMP.G, color: 'white'}]},
              {list: ['Weight down, $R$ perpendicular', 'Friction along the surface']}]},
          {say: 'Resolve with F cos theta and F sine theta. In equilibrium, the components in each direction add to zero.',
            do: [{math: 'F\\cos\\theta, \\quad F\\sin\\theta', id: 'c'}, {text: 'Equilibrium: each direction sums to zero.'}]},
          {say: 'Friction is at most mu R, and equals mu R when slipping is about to happen. Now try the practice questions.',
            do: [{math: 'F \\le \\mu R', id: 'fr', note: '$= \\mu R$ when about to slip'}, {box: 'fr'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
