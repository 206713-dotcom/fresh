// Newton's laws (9709 4.4): F = ma, W = mg (g = 10), sliding friction μR, smooth/rough slopes (up ≠ down),
// connected particles (pulleys, tow-ropes, tow-bars: tension and thrust). Equilibrium: al-m-forces; suvat: al-m-kinematics.
import {tex, roundTo} from '../../js/gen.js';

const RAD = Math.PI / 180;
const sinD = d => Math.sin(d * RAD), cosD = d => Math.cos(d * RAD), tanD = d => Math.tan(d * RAD);
const r3 = x => Math.round(x * 1000) / 1000;
const num = x => tex.num(roundTo(x, 6));
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d + 1e-9) / 10 ** d).toFixed(d)}\\ldots`;
const sf3 = x => Number(x.toPrecision(3)).toPrecision(3);
const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-7;
const term = x => Math.abs(x * 1e4 - Math.round(x * 1e4)) < 1e-6;
const exact3 = x => Math.abs(x - Number(x.toPrecision(3))) < 1e-9 * Math.max(1, Math.abs(x));
const sh = x => (term(x) ? num(x) : calc(x));
const ka = n => (n === 1 ? '' : num(n));
const rd3 = x => (exact3(x)
  ? {value: roundTo(x, 6), spec: {}, show: num(x), ask: '', tag: ''}
  : {value: x, spec: {sf: 3}, show: `${sh(x)} = ${sf3(x)}`, ask: ', correct to 3 significant figures', tag: ' (3 s.f.)'});
const G10 = 'Take $g = 10$ m s⁻².';
const MS2 = 'm/s²', MS = 'm/s';

const pt = (p, deg, L) => [r3(p[0] + L * cosD(deg)), r3(p[1] + L * sinD(deg))];
const dirAnchor = deg => ['e', 'ne', 'n', 'nw', 'w', 'sw', 's', 'se'][Math.round((((deg % 360) + 360) % 360) / 45) % 8];
const vec = (a, b, color, label, anchor, labelAt = 1) => ({vector: [a, b], color, label, labelAt, anchor});
const ln = (a, b, color = 'white') => ({seg: [a, b], color});
const box = (p, w, h, label) => ({rect: [p, w, h], color: 'blue', fill: true, ...(label ? {label} : {})});
const ring = (c, r) => ({circle: [c, r], color: 'white'});
const arrow = (p, deg, L, label, color = 'orange', more = {}) =>
  ({vector: [p, pt(p, deg, L)], color, ...(label ? {label, labelAt: 1, anchor: dirAnchor(deg)} : {}), ...more});
function angleMark(A, O, B, label) {
  const a1 = Math.atan2(A[1] - O[1], A[0] - O[0]);
  let d = Math.atan2(B[1] - O[1], B[0] - O[0]) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  const dist = Math.max(0.9, 0.3 / Math.sin(Math.abs(d) / 2));
  return [{angle: [A, O, B], color: 'yellow'}, {label: pt(O, (a1 + d / 2) / RAD, dist), text: label, color: 'yellow'}];
}

const A345 = Math.atan2(3, 4) / RAD;   // sin 0.6, cos 0.8

function slopeGeom(deg, {base = 6.4, d = 2.6, s = 1.2} = {}) {
  const u = [cosD(deg), sinD(deg)], n = [-sinD(deg), cosD(deg)];
  const along = (k, m = 0) => [r3(k * u[0] + m * n[0]), r3(k * u[1] + m * n[1])];
  return {deg, base, H: r3(base * tanD(deg)), along, G: along(d + s / 2, s / 2),
    block: [along(d), along(d + s), along(d + s, s), along(d, s)],
    dirs: {down: 270, normal: deg + 90, up: deg, downslope: deg + 180}};
}
const slopeItems = (S, angleLabel) => [{poly: [[0, 0], [S.base, 0], [S.base, S.H]], color: 'white'},
  ...angleMark([1.5, 0], [0, 0], S.along(1.5), angleLabel), {poly: S.block, color: 'blue', fill: true}];

function slopeFig(deg, angleLabel, forces = [], opts = {}) {
  const S = slopeGeom(deg, opts);
  const items = slopeItems(S, angleLabel), pts = [[0, 0], [S.base, S.H]];
  for (const f of forces) {
    const L = f.L ?? (f.dir === 'down' ? Math.min(1.8, S.G[1] - 0.3) : 1.8);
    items.push(arrow(S.G, S.dirs[f.dir], L, f.label, f.color ?? 'orange', f.dir === 'down' ? {anchor: 'e'} : f.more));
    pts.push(pt(S.G, S.dirs[f.dir], L));
  }
  if (forces.length) items.push({point: S.G, color: 'white'});
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return {view: [r3(Math.min(...xs) - 1), r3(Math.max(...xs) + 0.9), r3(Math.min(...ys) - 0.8), r3(Math.max(...ys) + 0.8)], equal: true, items};
}

function crateFig({deg, push = false, P, W, angleLabel}) {
  const C = [0, 0.65], A = [push ? -0.9 : 0.9, 0.65], ref = pt(A, push ? 180 : 0, 1.6), end = pt(A, push ? 180 - deg : deg, 2.3), k = push ? 1 : -1;
  return {view: [-3.9, 4.2, -1.5, 2.9], equal: true, items: [ln([-3.6, 0], [3.6, 0]), box([-0.9, 0], 1.8, 1.3),
    {seg: [A, ref], color: 'muted', dashed: true}, ...angleMark(ref, A, end, angleLabel), push ? vec(end, A, 'orange', P, 'nw', 0) : vec(A, end, 'orange', P, 'ne'),
    arrow(C, 270, 1.75, W, 'blue', {anchor: 'e'}), arrow(C, 90, 1.5, '$R$', 'green'), vec([0.9 * k, 0.22], [2.3 * k, 0.22], 'pink', '$F$', push ? 'e' : 'w')]};
}

const FLOOR_VIEW = {view: [-4.3, 4.6, -1.8, 2.9], equal: true};
const FLOOR = [ln([-3.6, 0], [3.6, 0]), box([-1, 0], 2, 1.4)];
const fPull = label => vec([1, 0.7], [2.9, 0.7], 'orange', label, 'e');
const fFric = label => vec([-1, 0.35], [-2.6, 0.35], 'pink', label, 'w');
const fW = label => arrow([0, 0.7], 270, 1.9, label, 'blue', {anchor: 'e'});
const fR = (label = '$R$') => arrow([0, 0.7], 90, 1.5, label, 'green');
const fAcc = vec([0.6, 1.95], [1.9, 1.95], 'yellow', '$a$', 'e');
const floorFig = ({P, F, W}) => ({...FLOOR_VIEW, items: [...FLOOR, fPull(P), fFric(F), fW(W), fR()]});

const CRANE_VIEW = {view: [-2.4, 4.4, -2.8, 4.0], equal: true};
const CRANE = [ln([-1.6, 3.6], [1.6, 3.6], 'muted'), ln([0, 0.7], [0, 3.6]), box([-0.9, -0.7], 1.8, 1.4)];
const ACC05 = '$0.5 \\text{ m s}^{-2}$';

const SL = slopeGeom(A345, {base: 6, d: 2.6, s: 1.1});
const SL_VIEW = {view: [-0.8, 6.8, -0.6, 4.9], equal: true};

// car (right) tows trailer (left)
function towParts({mL, mT, D, r1, r2}) {
  return {
    body: [ln([-7.2, 0], [6.6, 0]), box([-5.4, 0.3], 2.8, 1.3, mT), ring([-4.8, 0.3], 0.3), ring([-3.2, 0.3], 0.3),
      box([-0.6, 0.3], 3.6, 1.6, mL), ring([0.2, 0.3], 0.3), ring([2.2, 0.3], 0.3), ln([-2.6, 0.75], [-0.6, 0.75])],
    D: D && vec([3.0, 1.1], [4.7, 1.1], 'orange', D, 'e'),
    r1: r1 && vec([-0.6, 1.65], [-1.8, 1.65], 'pink', r1, 'n'),
    r2: r2 && vec([-5.4, 0.95], [-6.7, 0.95], 'pink', r2, 'n'),
    Tt: vec([-2.6, 0.75], [-1.75, 0.75], 'orange', '$T$', 's', 0.5),
    Tc: vec([-0.6, 0.75], [-1.45, 0.75], 'orange', '$T$', 's', 0.5),
    acc: vec([0.2, 2.5], [2.0, 2.5], 'yellow', '$a$', 'e')
  };
}
const TOW_VIEW = {view: [-7.6, 7.0, -1.2, 3.6], equal: true};
function towFig(opts, withT = true) {
  const p = towParts(opts);
  return {...TOW_VIEW, items: [...p.body, ...[p.D, p.r1, p.r2].filter(Boolean), ...(withT ? [p.Tt, p.Tc] : [])]};
}

function tableParts({WA, WB, F}) {
  return {
    body: [ln([-4.2, 0], [1.0, 0]), ln([1.0, 0], [1.0, -3.5]), ln([1.0, 0], [1.3, 0.45], 'muted'), ring([1.3, 0.45], 0.3),
      ln([-1.2, 0.75], [1.3, 0.75]), ln([1.6, 0.45], [1.6, -1.5]), box([-2.6, 0], 1.4, 0.9), box([1.1, -2.5], 1.0, 1.0),
      {label: [-2.6, 0.9], text: '$A$', anchor: 'nw'}, {label: [2.1, -2.0], text: '$B$', anchor: 'e'}],
    TA: vec([-1.2, 0.75], [-0.1, 0.75], 'orange', '$T$', 'n'),
    TB: vec([1.6, -1.5], [1.6, -0.55], 'orange', '$T$', 'e'),
    RA: arrow([-1.9, 0.45], 90, 1.4, '$R$', 'green'),
    WA: arrow([-1.9, 0.45], 270, 1.6, WA, 'blue', {anchor: 'e'}),
    FA: F && vec([-2.6, 0.3], [-3.8, 0.3], 'pink', F, 'n'),
    WB: arrow([1.6, -2.0], 270, 1.5, WB, 'blue', {anchor: 'e'})
  };
}
const TABLE_VIEW = {view: [-4.5, 3.4, -3.9, 2.4], equal: true};
function tableFig(opts) {
  const p = tableParts(opts);
  return {...TABLE_VIEW, items: [...p.body, p.TA, p.TB, p.RA, p.WA, ...(p.FA ? [p.FA] : []), p.WB]};
}

const hangFig = ({W1, W2}) => ({view: [-2.6, 2.6, -1.8, 5.1], equal: true, items: [
  ln([-1.6, 4.8], [1.6, 4.8]), ln([0, 4.8], [0, 3.6], 'muted'), ring([0, 3.6], 0.8), ln([-0.8, 3.6], [-0.8, 0.6]), ln([0.8, 3.6], [0.8, 2.0]),
  box([-1.3, -0.4], 1.0, 1.0), box([0.3, 1.0], 1.0, 1.0),
  vec([-0.8, 0.6], [-0.8, 1.6], 'orange', '$T$', 'w'), vec([0.8, 2.0], [0.8, 2.8], 'orange', '$T$', 'e'),
  arrow([-0.8, 0.1], 270, 1.4, W1, 'blue', {anchor: 'w'}), arrow([0.8, 1.5], 270, 1.4, W2, 'blue', {anchor: 'e'}),
  {label: [-1.3, 0.1], text: '$P$', anchor: 'w'}, {label: [1.3, 1.5], text: '$Q$', anchor: 'e'}]});

// μ < tan α: released from rest, it slides
const sl = (deg, s, c, w, mus) => {
  const t = deg === 30, A = t ? ' 30^\\circ' : '\\alpha';
  return {deg, s, c, mus, lab: t ? '$30^\\circ$' : '$\\alpha$', sin: `\\sin${A}`, cos: `\\cos${A}`,
    txt: t ? 'inclined at $30^\\circ$ to the horizontal' : `inclined at angle $\\alpha$ to the horizontal, where ${w}`};
};
const MU6 = [0.2, 0.25, 0.3, 0.4, 0.5, 0.6];
const SLOPES = [sl(30, 0.5, Math.sqrt(3) / 2, '', [0.1, 0.2, 0.3, 0.4, 0.5]), sl(A345, 0.6, 0.8, '$\\sin\\alpha = 0.6$', MU6),
  sl(A345, 0.6, 0.8, '$\\tan\\alpha = \\frac{3}{4}$', MU6), sl(90 - A345, 0.8, 0.6, '$\\sin\\alpha = 0.8$', [0.25, 0.4, 0.5, 0.75])];
const slopeOpts = deg => (deg > 45 ? {base: 4, d: 2.2, s: 1.1} : {base: 6, d: 2.4, s: 1.1});

const HANG_PAIRS = [];
for (let p = 2; p <= 9; p++) {
  for (let q = 1; q < p; q++) {
    const a = 10 * (p - q) / (p + q), T = 20 * p * q / (p + q);
    if (a <= 6 && nice(a) && nice(T)) HANG_PAIRS.push([p, q]);
  }
}

export default {
  id: 'al-m-newton',
  title: 'Newton’s laws of motion',
  unit: 'al-mechanics',
  tier: 'mechanics',
  requires: ['al-m-forces', 'al-m-kinematics'],
  syllabus: {'9709': ['4.4']},
  summary: 'Find accelerations, reactions and tensions on horizontal and inclined surfaces and in connected systems.',

  learn: {
    intro: 'Lifts, braking cars, skiers and cranes all obey one equation: resultant force equals mass times acceleration. Write it in the right direction and you can predict how almost anything moves.',
    sections: [
      {
        title: 'Newton’s three laws',
        body: [
          'The **first law**: if the forces on a body balance, it stays at rest or moves in a straight line at constant speed. Zero resultant force means zero **acceleration**, not zero velocity.',
          'The **second law**: a resultant force makes a body accelerate in its direction. For a particle of constant mass, resultant force $= ma$ (newtons, kilograms, m s⁻²).',
          'The **third law**: interacting bodies exert equal and opposite forces on each other. A box pushes down on the floor as hard as the floor pushes up on it, but these act on **different** bodies, so never in the same equation.',
          'Weight is $W = mg$. In Paper 4 take $g = 10$ m s⁻², so a $5$ kg box weighs $50$ N.'
        ],
        formula: 'F = ma',
        tip: 'Find the **resultant** force first: forces in the direction of the acceleration minus forces against it. Only then divide by the mass.'
      },
      {
        title: 'Writing the equation',
        body: [
          'Draw a force diagram with every force on the body (weight, normal reaction, friction, tension, driving force, resistance) and the acceleration as a separate arrow.',
          'Take the direction of the acceleration as positive: (forces that way) $-$ (forces the other way) $= ma$.',
          'In a direction with **no** acceleration, such as up from a level floor or at right angles to a slope, the forces balance: that gives the normal reaction $R$.',
          'A load on a rope accelerating upwards: $T - mg = ma$, so $T > mg$. Accelerating downwards: $mg - T = ma$, so $T < mg$. At constant speed, $T = mg$.'
        ],
        tip: 'Sense check tensions: a cable lifting a load faster and faster must pull harder than the weight.'
      },
      {
        title: 'Friction and slopes',
        body: [
          'A body sliding on a rough surface feels friction $F = \\mu R$, against the motion. Find $R$ first by resolving at right angles to the surface: it is $mg$ only on level ground with no other vertical forces.',
          'On a plane inclined at $\\alpha$, the weight splits into $mg\\sin\\alpha$ down the slope and $mg\\cos\\alpha$ into it, so $R = mg\\cos\\alpha$ if nothing else acts at right angles to it.',
          'Friction changes direction with the motion. Sliding down, it acts up the slope: $mg\\sin\\alpha - \\mu R = ma$. Moving up, it acts down the slope **with** the weight component, so the acceleration up the plane differs from that down it.'
        ],
        formula: 'mg\\sin\\alpha - \\mu R = ma \\quad (\\text{sliding down})',
        tip: 'When a particle stops on a slope, it slides back only if $mg\\sin\\alpha$ is more than the greatest friction, $\\mu R$.'
      },
      {
        title: 'Connected particles',
        body: [
          'Particles joined by a light **inextensible** string move together, with the same size of acceleration. Over a smooth pulley, the tension is the same on both sides.',
          'Write one equation for each particle in its own direction of motion. Adding them cancels $T$ and gives $a$; substitute back to find $T$.',
          'Treating the whole system as one body also gives $a$ (the internal tensions cancel), but never $T$: for that, use one particle alone.',
          'A rope can only pull. A light rigid rod or tow-bar can also push: a push is a **thrust**, as when a braking car is pushed by its trailer.'
        ],
        tip: 'In a pulley system the tension is **not** the weight of the hanging particle. If it were, that particle could not accelerate.'
      }
    ],
    keyFacts: [
      {label: 'Newton’s second law', tex: '\\text{resultant force} = ma'},
      {label: 'Weight', tex: 'W = mg, \\quad g = 10 \\text{ m s}^{-2}'},
      {label: 'Friction while sliding', tex: 'F = \\mu R'},
      {label: 'Weight components on a slope at angle α', tex: 'mg\\sin\\alpha \\text{ down the slope}, \\quad mg\\cos\\alpha \\text{ into it}'},
      {label: 'Light inextensible string over a smooth pulley', tex: '\\text{same } a \\text{ and same } T \\text{ for both particles}'}
    ]
  },

  examples: [
    {
      title: 'A lift on a cable',
      level: 1,
      question: 'A lift of mass $600$ kg is raised by a vertical cable. Find the tension in the cable when the lift is (a) accelerating upwards at $0.8$ m s⁻², (b) moving upwards at a constant speed of $3$ m s⁻¹. Take $g = 10$ m s⁻².',
      steps: [
        {text: 'The weight of the lift acts downwards.', tex: 'W = 600 \\times 10 = 6000 \\text{ N}'},
        {text: '(a) Take **up**, the direction of the acceleration, as positive. The tension acts with it and the weight against it.', tex: 'T - 6000 = 600 \\times 0.8'},
        {text: '$T$ is bigger than the weight, as it must be: the cable holds the lift up **and** speeds it up.', tex: 'T = 6000 + 480 = 6480 \\text{ N}'},
        {text: '(b) Constant speed in a straight line means zero acceleration (the first law): the forces balance, whatever the speed.', tex: 'T - 6000 = 600 \\times 0 \\Rightarrow T = 6000 \\text{ N}'}
      ],
      answer: '(a) $6480$ N (b) $6000$ N'
    },
    {
      title: 'Up a rough slope and back down',
      level: 2,
      question: 'A particle of mass $2$ kg is projected up a line of greatest slope of a rough plane inclined at angle $\\alpha$ to the horizontal, where $\\sin\\alpha = 0.6$. Its initial speed is $4.8$ m s⁻¹ and the coefficient of friction is $0.45$. (a) Find the distance it travels up the plane before coming to rest. (b) Show that it then slides back down, and find its speed when it returns to its starting point. Take $g = 10$ m s⁻².',
      steps: [
        {text: '$\\sin\\alpha = 0.6$ gives $\\cos\\alpha = 0.8$ (a $3, 4, 5$ triangle). Split the $20$ N weight along the plane and into it.', tex: '20\\sin\\alpha = 12 \\text{ N}, \\quad 20\\cos\\alpha = 16 \\text{ N}'},
        {text: 'Nothing accelerates at right angles to the plane, so the forces there balance. It slides, so friction is $\\mu R$.', tex: 'R = 16 \\text{ N}, \\quad F = 0.45 \\times 16 = 7.2 \\text{ N}'},
        {text: '(a) Take up the plane as positive. Moving up, friction acts **down** the plane, with the weight component.', tex: '-12 - 7.2 = 2a \\Rightarrow a = -9.6 \\text{ m s}^{-2}'},
        {text: 'At the highest point $v = 0$, so use $v^2 = u^2 + 2as$.', tex: '0 = 4.8^2 - 2 \\times 9.6 \\times s \\Rightarrow s = \\dfrac{23.04}{19.2} = 1.2 \\text{ m}'},
        {text: '(b) At rest, $12$ N pulls it down the slope, but friction can supply at most $7.2$ N. So it slides back, with friction now **up** the plane.', tex: '12 - 7.2 = 2a \\Rightarrow a = 2.4 \\text{ m s}^{-2}'},
        {text: 'It slides the same $1.2$ m from rest.', tex: 'v^2 = 0 + 2 \\times 2.4 \\times 1.2 = 5.76 \\Rightarrow v = 2.4 \\text{ m s}^{-1}'},
        {text: 'Sense check: it returns slower than it set off ($2.4 < 4.8$): friction acted against it both ways.'}
      ],
      answer: '(a) $1.2$ m (b) $2.4$ m s⁻¹'
    },
    {
      title: 'Exam-style: a pulley at the edge of a table',
      level: 3,
      question: 'Particle $A$, of mass $2$ kg, rests on a rough horizontal table, where the coefficient of friction is $0.5$. A light inextensible string attached to $A$ passes over a small smooth pulley at the edge of the table, and particle $B$, of mass $3$ kg, hangs from its other end, $0.5$ m above the floor. The system is released from rest with the string taut. (a) Find the acceleration of the particles and the tension in the string. (b) Find the speed of $B$ as it hits the floor. (c) $B$ does not rebound, and $A$ does not reach the pulley. Find the total distance moved by $A$. Take $g = 10$ m s⁻².',
      steps: [
        {text: '$A$ does not accelerate vertically, so $R = 20$ N. It slides, so friction is $\\mu R$.', tex: 'F = 0.5 \\times 20 = 10 \\text{ N}'},
        {text: 'Light inextensible string, smooth pulley: one acceleration $a$ and one tension $T$. $A$ moves towards the pulley.', tex: '\\text{A: } T - 10 = 2a'},
        {text: '$B$ moves downwards.', tex: '\\text{B: } 30 - T = 3a'},
        {text: 'Add the two equations: $T$ cancels.', tex: '20 = 5a \\Rightarrow a = 4 \\text{ m s}^{-2}'},
        {text: 'Substitute into $A$’s equation; check in $B$’s: $30 - 18 = 12 = 3 \\times 4$. $T$ is less than $B$’s weight, so $B$ can accelerate downwards.', tex: 'T = 10 + 2 \\times 4 = 18 \\text{ N}'},
        {text: '(b) $B$ falls $0.5$ m from rest with $a = 4$ m s⁻².', tex: 'v^2 = 0 + 2 \\times 4 \\times 0.5 = 4 \\Rightarrow v = 2 \\text{ m s}^{-1}'},
        {text: '(c) Once $B$ lands, the string goes slack, so $T = 0$. Friction alone now slows $A$.', tex: '-10 = 2a \\Rightarrow a = -5 \\text{ m s}^{-2}'},
        {text: '$A$ starts this stage at $2$ m s⁻¹ and stops when $v = 0$.', tex: '0 = 2^2 - 2 \\times 5 \\times s \\Rightarrow s = 0.4 \\text{ m}'},
        {text: 'Add the stages: $0.5$ m while $B$ falls, then $0.4$ m more.', tex: '0.5 + 0.4 = 0.9 \\text{ m}'}
      ],
      answer: '(a) $4$ m s⁻², $18$ N (b) $2$ m s⁻¹ (c) $0.9$ m'
    }
  ],

  mistakes: [
    {
      wrong: 'Using the applied force instead of the resultant: a $5$ kg box pulled by $30$ N against $10$ N of friction gets $a = 30 \\div 5 = 6$ m s⁻².',
      right: 'Resultant force first: $30 - 10 = 5a$, so $a = 4$ m s⁻².',
      why: 'In $F = ma$, $F$ is the **resultant** force. Test with $30$ N of friction: the box would not accelerate at all, yet $30 \\div 5$ still says $6$ m s⁻².'
    },
    {
      wrong: 'Taking $R = mg$ every time: for a $2$ kg particle on a slope with $\\sin\\alpha = 0.6$, writing $R = 20$ N and friction $0.25 \\times 20 = 5$ N.',
      right: 'Resolve at right angles to the plane: $R = 20\\cos\\alpha = 16$ N, so friction is $0.25 \\times 16 = 4$ N.',
      why: '$R$ balances only the forces at right angles to the surface. Test with a vertical wall, $\\alpha = 90^\\circ$: the weight runs along it, the wall does not push at all, and $mg\\cos 90^\\circ = 0$ agrees.'
    },
    {
      wrong: 'Setting a pulley string’s tension equal to the hanging particle’s weight: $T = 20$ N for a $2$ kg particle accelerating downwards.',
      right: 'Write $F = ma$ for that particle: $20 - T = 2a$. With $a = 2.8$ m s⁻², $T = 14.4$ N.',
      why: 'If $T$ equalled the weight, the forces on the particle would balance and, by the first law, it could not accelerate. Accelerating downwards means $T < mg$; upwards, $T > mg$.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A particle of mass $4$ kg moves on a smooth horizontal surface. A horizontal force of $18$ N acts on it. Find the acceleration of the particle.',
      answer: {type: 'number', value: 4.5, unit: MS2},
      hint: 'The surface is smooth, so this force is the resultant force. Use $F = ma$.',
      solution: ['Smooth, so there is no friction: the resultant force is $18$ N.', '$18 = 4a$, so $a = 4.5$ m s⁻²']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A trolley of mass $5$ kg is on a smooth horizontal track. Horizontal forces of $20$ N to the right and $5$ N to the left act on it. What is its acceleration?',
      answer: {type: 'mcq', choices: ['$3$ m s⁻² to the right', '$4$ m s⁻² to the right', '$5$ m s⁻² to the right', '$3$ m s⁻² to the left'], correct: 0,
        why: {1: 'You used only the $20$ N force. The resultant force is $20 - 5 = 15$ N.',
          2: 'You added the forces, but they act in opposite directions: the resultant is $20 - 5 = 15$ N.',
          3: 'The resultant, and so the acceleration, is towards the larger force: to the right.'}},
      hint: 'Find the resultant force first, then use $F = ma$.',
      solution: ['Resultant force $= 20 - 5 = 15$ N to the right.', '$15 = 5a$, so $a = 3$ m s⁻² to the right.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A rope lifts an object of mass $3$ kg vertically with an upward acceleration of $2$ m s⁻². Find the tension in the rope. Take $g = 10$ m s⁻².',
      answer: {type: 'number', value: 36, unit: 'N'},
      hint: 'Take up, the direction of the acceleration, as positive. The tension acts up and the weight acts down.',
      solution: ['Weight $= 3 \\times 10 = 30$ N, downwards.', 'Up is positive: $T - 30 = 3 \\times 2$', '$T = 30 + 6 = 36$ N']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A parcel of mass $5$ kg rests on the floor of a lift. The lift is moving upwards at a constant speed of $2$ m s⁻¹. What is the normal reaction from the floor on the parcel? Take $g = 10$ m s⁻².',
      answer: {type: 'mcq', choices: ['$50$ N', '$60$ N', '$40$ N', '$5$ N'], correct: 0,
        why: {1: 'You treated the speed, $2$ m s⁻¹, as an acceleration. Constant speed means $a = 0$, so the forces balance.',
          2: 'Constant speed upwards does not change the reaction: $a = 0$, so $R = mg$.',
          3: 'That is the mass, not the weight. The weight is $mg = 5 \\times 10 = 50$ N.'}},
      hint: 'What is the acceleration of something moving in a straight line at constant speed?',
      solution: ['Constant velocity, so $a = 0$ and the forces on the parcel balance (first law).', '$R - 50 = 5 \\times 0$, so $R = 50$ N']
    },
    {
      id: 'q5', level: 2, calc: false,
      prompt: `A crate of mass $40$ kg is pulled across rough horizontal ground by a horizontal rope with tension $150$ N. The coefficient of friction between the crate and the ground is $0.25$. Find the acceleration of the crate. ${G10}`,
      figure: floorFig({P: '$150$ N', F: '$F$', W: '$400$ N'}),
      answer: {type: 'number', value: 1.25, unit: MS2},
      hint: 'Resolve vertically for $R$, then find the friction $\\mu R$ and subtract it from the pull before using $F = ma$.',
      solution: ['Vertically: $R = 40 \\times 10 = 400$ N', 'Sliding: $F = 0.25 \\times 400 = 100$ N', 'Horizontally: $150 - 100 = 40a$, so $a = 1.25$ m s⁻²']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: `A particle of mass $5$ kg slides down a line of greatest slope of a rough plane inclined at angle $\\alpha$ to the horizontal, where $\\sin\\alpha = 0.6$. The coefficient of friction is $0.5$. Find the acceleration of the particle. ${G10}`,
      figure: slopeFig(A345, '$\\alpha$', [{dir: 'down', label: '$50$ N', color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'}, {dir: 'up', label: '$F$', color: 'pink', L: 1.4}], {base: 6, d: 2.4, s: 1.1}),
      answer: {type: 'number', value: 2, unit: MS2},
      hint: 'Use $\\cos\\alpha = 0.8$. Resolve at right angles to the plane for $R$; friction acts up the plane because the particle slides down.',
      solution: ['$\\cos\\alpha = 0.8$. Perpendicular: $R = 50 \\times 0.8 = 40$ N', 'Friction, up the plane: $F = 0.5 \\times 40 = 20$ N', 'Down the plane: $50 \\times 0.6 - 20 = 5a$, so $10 = 5a$ and $a = 2$ m s⁻²']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'A car of mass $900$ kg tows a trailer of mass $300$ kg along a straight horizontal road by means of a light rigid tow-bar. The driving force is $1800$ N, and the resistances to motion are $200$ N on the car and $100$ N on the trailer. Find the tension in the tow-bar.',
      figure: towFig({mL: '$900$ kg', mT: '$300$ kg', D: '$1800$ N', r1: '$200$ N', r2: '$100$ N'}),
      answer: {type: 'number', value: 475, unit: 'N'},
      hint: 'Find the acceleration by treating the car and trailer as one body. Then write $F = ma$ for the trailer on its own.',
      solution: ['Whole system: $1800 - 200 - 100 = 1200a$, so $a = 1.25$ m s⁻²', 'Trailer: $T - 100 = 300 \\times 1.25 = 375$', '$T = 475$ N']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: `Particles $P$ and $Q$, of masses $7$ kg and $3$ kg, are attached to the ends of a light inextensible string which passes over a smooth fixed pulley. The particles hang vertically and are released from rest. Find the tension in the string. ${G10}`,
      figure: hangFig({W1: '$70$ N', W2: '$30$ N'}),
      answer: {type: 'number', value: 42, unit: 'N'},
      hint: 'The heavier particle moves down. Write $F = ma$ for each particle in its own direction of motion, and add to find $a$.',
      solution: ['$P$ (down): $70 - T = 7a$. $Q$ (up): $T - 30 = 3a$', 'Add: $40 = 10a$, so $a = 4$ m s⁻²', '$T = 30 + 3 \\times 4 = 42$ N']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: `A woman of mass $60$ kg stands in a lift which is accelerating downwards at $1.5$ m s⁻². Find the normal reaction between the woman and the floor of the lift. ${G10}`,
      answer: {type: 'mcq', choices: ['$510$ N', '$690$ N', '$600$ N', '$90$ N'], correct: 0,
        why: {1: 'You took the acceleration as upwards. Downwards is positive here: $600 - R = 60 \\times 1.5$.',
          2: 'The lift is accelerating, so the forces do not balance: $R$ is less than her weight.',
          3: 'That is only $ma$. The equation is $600 - R = 90$, so $R = 510$ N.'}},
      hint: 'Take down, the direction of the acceleration, as positive. Her weight acts down and the reaction acts up.',
      solution: ['Down is positive: $600 - R = 60 \\times 1.5 = 90$', '$R = 600 - 90 = 510$ N']
    },
    {
      id: 'q10', level: 3, calc: true,
      prompt: `A particle of mass $4$ kg is projected with speed $6$ m s⁻¹ up a line of greatest slope of a rough plane inclined at angle $\\alpha$ to the horizontal, where $\\tan\\alpha = \\frac{3}{4}$. The coefficient of friction is $0.5$. The particle comes to instantaneous rest and then slides back down. Find its speed when it returns to its point of projection, correct to 3 significant figures. ${G10}`,
      figure: slopeFig(A345, '$\\alpha$', [{dir: 'down', label: '$40$ N', color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'}, {dir: 'downslope', label: '$F$', color: 'pink', L: 1.3, more: {anchor: 'nw'}}], {base: 6, d: 2.6, s: 1.1}),
      answer: {type: 'number', value: Math.sqrt(7.2), sf: 3, unit: MS},
      hint: 'Two stages. Going up, friction acts down the plane: find how far it goes. Coming down, friction acts up the plane: find the new acceleration.',
      solution: ['$\\sin\\alpha = 0.6$ and $\\cos\\alpha = 0.8$, so $R = 40 \\times 0.8 = 32$ N and friction is $0.5 \\times 32 = 16$ N.', 'Up (positive): $-24 - 16 = 4a$, so $a = -10$ m s⁻². Then $0 = 6^2 - 20s$, so $s = 1.8$ m.', 'At rest, $24$ N down the plane beats the greatest friction, $16$ N, so it slides back: $24 - 16 = 4a$, so $a = 2$ m s⁻²', '$v^2 = 0 + 2 \\times 2 \\times 1.8 = 7.2$, so $v = 2.683\\ldots = 2.68$ m s⁻¹ (3 s.f.)']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: `Particle $A$, of mass $6$ kg, lies on a rough horizontal table, where the coefficient of friction is $0.25$. A light inextensible string attached to $A$ passes over a smooth pulley at the edge of the table to particle $B$, of mass $4$ kg, which hangs freely. The system is released from rest. Find the tension in the string. ${G10}`,
      figure: tableFig({WA: '$60$ N', WB: '$40$ N', F: '$F$'}),
      answer: {type: 'number', value: 30, unit: 'N'},
      hint: 'Find the friction on $A$ first. Then write $F = ma$ for each particle and add the equations to find $a$, then $T$.',
      solution: ['$R = 60$ N, so the friction on $A$ is $0.25 \\times 60 = 15$ N', '$A$: $T - 15 = 6a$. $B$: $40 - T = 4a$', 'Add: $25 = 10a$, so $a = 2.5$ m s⁻²', '$T = 15 + 6 \\times 2.5 = 30$ N']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: `A box of mass $10$ kg is pulled across rough horizontal ground by a rope inclined at angle $\\theta$ above the horizontal, where $\\sin\\theta = 0.6$. The tension in the rope is $50$ N and the box accelerates at $1.2$ m s⁻². Find the coefficient of friction between the box and the ground. ${G10}`,
      figure: crateFig({deg: A345, P: '$50$ N', W: '$100$ N', angleLabel: '$\\theta$'}),
      answer: {type: 'number', value: 0.4},
      hint: 'The rope lifts the box slightly, so $R$ is not the weight. Resolve vertically for $R$ and horizontally ($F = ma$) for the friction.',
      solution: ['$\\cos\\theta = 0.8$. Vertically: $R + 50 \\times 0.6 = 100$, so $R = 70$ N', 'Horizontally: $50 \\times 0.8 - F = 10 \\times 1.2$, so $40 - F = 12$ and $F = 28$ N', 'Sliding: $F = \\mu R$, so $\\mu = \\dfrac{28}{70} = 0.4$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'A car of mass $1000$ kg tows a trailer of mass $400$ kg along a straight horizontal road by means of a light rigid tow-bar. The car brakes, and the car and trailer decelerate at $2$ m s⁻². The resistance to the motion of the trailer is $200$ N. Find the magnitude of the force in the tow-bar.',
      figure: towFig({mL: '$1000$ kg', mT: '$400$ kg', r2: '$200$ N'}, false),
      answer: {type: 'number', value: 600, unit: 'N'},
      hint: 'Write $F = ma$ for the trailer alone, with acceleration $-2$ m s⁻². Assume the bar pulls the trailer forwards; a negative answer means it pushes.',
      solution: ['Trailer, forwards positive, with tow-bar force $T$ forwards: $T - 200 = 400 \\times (-2)$', '$T = 200 - 800 = -600$', 'Negative, so the bar pushes the trailer backwards: a **thrust** of magnitude $600$ N.']
    }
  ],

  generators: [
    {
      // F = ma in a line: a vehicle's a or driving force, or a rope's tension
      id: 'g-fma', level: 1,
      make(r) {
        if (r.chance(0.45)) {
          const [veh, M] = r.pick([['car', r.pick([800, 900, 1000, 1200, 1500])], ['van', r.pick([1500, 1800, 2000, 2500])],
            ['lorry', r.pick([4000, 5000, 6000, 8000])], ['motorbike', r.pick([200, 250, 300, 400])]]);
          const a = r.pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5]), res = roundTo(M * r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5]), 6);
          const ma = roundTo(M * a, 6), D = roundTo(ma + res, 6), findA = r.chance(0.5);
          return {
            level: 1, calc: false,
            prompt: `A ${veh} of mass $${M}$ kg moves along a straight horizontal road. ${findA ? `The driving force is $${num(D)}$ N and the resistance to motion is $${num(res)}$ N. Find the acceleration of the ${veh}.` : `It accelerates at $${num(a)}$ m s⁻² against a resistance of $${num(res)}$ N. Find the driving force.`}`,
            answer: findA ? {type: 'number', value: a, unit: MS2} : {type: 'number', value: D, unit: 'N'},
            hint: 'The resultant force is the driving force minus the resistance, and it equals $ma$.',
            solution: findA ? [`Resultant force $= ${num(D)} - ${num(res)} = ${num(ma)}$ N`, `$${num(ma)} = ${M}a$, so $a = ${num(a)}$ m s⁻²`]
              : [`$D - ${num(res)} = ${M} \\times ${num(a)} = ${num(ma)}$`, `$D = ${num(ma)} + ${num(res)} = ${num(D)}$ N`]
          };
        }
        const [what, how, line, ms] = r.pick([['bucket', 'a rope', 'rope', [2, 3, 4, 5, 6, 8]], ['crate', 'a crane cable', 'cable', [50, 80, 120, 150, 200, 250]],
          ['lift', 'a cable', 'cable', [300, 400, 500, 600, 800]], ['parcel', 'a light string', 'string', [1, 2, 3, 4, 5]]]);
        const m = r.pick(ms), W = 10 * m, a = r.pick([0.5, 1, 1.2, 1.5, 2, 2.5, 3]), ma = roundTo(m * a, 6), mode = r.pick(['up', 'up', 'down', 'down', 'st']);
        const up = mode !== 'down', st = mode === 'st', T = roundTo(st ? W : up ? W + ma : W - ma, 6);
        return {
          level: 1, calc: false,
          prompt: `A ${what} of mass $${m}$ kg is ${up ? 'raised' : 'lowered'} by ${how} ${st ? `at a constant speed of $${r.int(1, 4)}$ m s⁻¹` : `with ${up ? 'an upward' : 'a downward'} acceleration of $${num(a)}$ m s⁻²`}. Find the tension in the ${line}. ${G10}`,
          answer: {type: 'number', value: T, unit: 'N'},
          hint: st ? 'Constant speed in a straight line means zero acceleration. What does that tell you about the forces?'
            : `Take ${up ? 'up' : 'down'}, the direction of the acceleration, as positive: ${up ? 'tension minus weight' : 'weight minus tension'} $= ma$.`,
          solution: st ? ['Constant velocity, so $a = 0$ and the forces balance (the first law).', `$T - ${W} = ${m} \\times 0$, so $T = ${W}$ N`]
            : [`Weight $= ${m} \\times 10 = ${W}$ N`, `${up ? 'Up' : 'Down'} is positive: $${up ? `T - ${W}` : `${W} - T`} = ${m} \\times ${num(a)} = ${num(ma)}$`, `$T = ${W} ${up ? '+' : '-'} ${num(ma)} = ${num(T)}$ N`]
        };
      }
    },
    {
      // Rough ground: horizontal pull (a or μ), or a force at an angle (R ≠ mg)
      id: 'g-rough-ground', level: 2,
      make(r) {
        const body = r.pick(['box', 'crate', 'block', 'sledge', 'trunk']), MU = [0.1, 0.2, 0.25, 0.3, 0.4, 0.5];
        const coef = `coefficient of friction between the ${body} and the ground`;
        if (r.chance(0.5)) {
          const m = r.int(2, 20), mu = r.pick(MU), a = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), findA = r.chance(0.5);
          const W = 10 * m, Fr = roundTo(mu * W, 6), ma = roundTo(m * a, 6), P = roundTo(ma + Fr, 6);
          return {
            level: 2, calc: false, figure: floorFig({P: `$${num(P)}$ N`, F: '$F$', W: `$${W}$ N`}),
            prompt: findA ? `A ${body} of mass $${m}$ kg is pulled across rough horizontal ground by a horizontal force of $${num(P)}$ N. The ${coef} is $${num(mu)}$. Find the acceleration of the ${body}. ${G10}`
              : `A horizontal force of $${num(P)}$ N pulls a ${body} of mass $${m}$ kg across rough horizontal ground, giving it an acceleration of $${num(a)}$ m s⁻². Find the ${coef}. ${G10}`,
            answer: findA ? {type: 'number', value: a, unit: MS2} : {type: 'number', value: mu},
            hint: findA ? 'Resolve vertically for $R$, then find the friction $\\mu R$. The resultant force is the pull minus the friction.'
              : 'Use $F = ma$ horizontally for the friction and resolve vertically for $R$. Then $F = \\mu R$.',
            solution: findA ? [`Vertically: $R = ${m} \\times 10 = ${W}$ N`, `Sliding: $F = ${num(mu)} \\times ${W} = ${num(Fr)}$ N`, `Horizontally: $${num(P)} - ${num(Fr)} = ${m}a$, so $${num(ma)} = ${m}a$ and $a = ${num(a)}$ m s⁻²`]
              : [`Horizontally: $${num(P)} - F = ${m} \\times ${num(a)}$, so $F = ${num(P)} - ${num(ma)} = ${num(Fr)}$ N`, `Vertically: $R = ${W}$ N`, `$\\mu = \\dfrac{${num(Fr)}}{${W}} = ${num(mu)}$`]
          };
        }
        const push = r.chance(0.35);
        let m, mu, P, R, a, n = 0;
        do {
          m = r.int(3, 15); mu = r.pick(MU); P = 5 * r.int(2, 14);
          R = roundTo(10 * m + (push ? 0.6 : -0.6) * P, 6); a = (0.8 * P - mu * R) / m;
        } while ((R <= 0 || a < 0.3) && ++n < 80);
        if (R <= 0 || a < 0.3) { m = push ? 5 : 10; mu = push ? 0.2 : 0.4; P = 50; R = push ? 80 : 70; a = (0.8 * P - mu * R) / m; }
        const W = 10 * m, Fr = roundTo(mu * R, 6), res = rd3(a), P6 = num(0.6 * P);
        const ang = r.pick(['$\\sin\\theta = 0.6$', '$\\cos\\theta = 0.8$', '$\\tan\\theta = \\frac{3}{4}$']);
        return {
          level: 2, calc: !!res.spec.sf,
          prompt: `A ${body} of mass $${m}$ kg is ${push ? `pushed across rough horizontal ground by a force of $${P}$ N directed at angle $\\theta$ below the horizontal, where ${ang}.` : `pulled across rough horizontal ground by a rope inclined at angle $\\theta$ above the horizontal, where ${ang}. The tension in the rope is $${P}$ N.`} The ${coef} is $${num(mu)}$. Find the acceleration of the ${body}${res.ask}. ${G10}`,
          figure: crateFig({deg: A345, push, P: `$${P}$ N`, W: `$${W}$ N`, angleLabel: '$\\theta$'}),
          answer: {type: 'number', value: res.value, ...res.spec, unit: MS2},
          hint: `${push ? 'A downward push presses the body into the ground, so $R$ is more' : 'The rope lifts the body slightly, so $R$ is less'} than its weight. Resolve vertically first.`,
          solution: ['$\\sin\\theta = 0.6$ and $\\cos\\theta = 0.8$ (a $3, 4, 5$ triangle).',
            push ? `Vertically: $R = ${W} + ${P} \\times 0.6 = ${W} + ${P6} = ${num(R)}$ N` : `Vertically: $R + ${P} \\times 0.6 = ${W}$, so $R = ${W} - ${P6} = ${num(R)}$ N`,
            `Sliding: $F = ${num(mu)} \\times ${num(R)} = ${num(Fr)}$ N`,
            `Horizontally: $${P} \\times 0.8 - ${num(Fr)} = ${m}a$, so $${num(0.8 * P - Fr)} = ${m}a$ and $a = ${res.show}$ m s⁻²${res.tag}`]
        };
      }
    },
    {
      // Released from rest on a smooth or rough plane: a, then a speed
      id: 'g-slope-down', level: 2,
      make(r) {
        const ang = r.pick(SLOPES), rough = r.chance(0.65), mu = rough ? r.pick(ang.mus) : 0;
        const m = r.int(2, 12), W = 10 * m, a = 10 * (ang.s - mu * ang.c), R = W * ang.c, Fr = mu * R;
        const ask = r.pick(['a', 'a', 'vt', 'vd']), t = r.int(2, 5), dd = r.pick([1, 2, 2.5, 3, 4, 5, 8, 10]);
        const res = rd3({a, vt: a * t, vd: Math.sqrt(2 * a * dd)}[ask]), aS = ask === 'a' ? res.show : sh(a);
        const L = rough
          ? [`Perpendicular to the plane: $R = ${W}${ang.cos} = ${sh(R)}$ N`, `Sliding down, so friction acts up the plane: $F = ${num(mu)} \\times ${sh(R)} = ${sh(Fr)}$ N`,
            `Down the plane: $${W}${ang.sin} - F = ${m}a$, so $${num(W * ang.s)} - ${sh(Fr)} = ${m}a$ and $a = ${aS}$ m s⁻²${ask === 'a' ? res.tag : ''}`]
          : ['Smooth: the only force along the plane is the weight component.', `$${W}${ang.sin} = ${m}a$, so $a = 10${ang.sin} = ${aS}$ m s⁻²`];
        if (ask === 'vt') L.push(`$v = u + at = 0 + ${aS} \\times ${t} = ${res.show}$ m s⁻¹${res.tag}`);
        if (ask === 'vd') L.push(`$v^2 = u^2 + 2as = 0 + 2 \\times ${aS} \\times ${num(dd)} = ${sh(2 * a * dd)}$, so $v = ${res.show}$ m s⁻¹${res.tag}`);
        return {
          level: 2, calc: !!res.spec.sf || (rough && ang.deg === 30),
          prompt: `A particle of mass $${m}$ kg is released from rest on a ${rough ? 'rough' : 'smooth'} plane ${ang.txt}${rough ? `. The coefficient of friction between the particle and the plane is $${num(mu)}$` : ''}. ${{
            a: `Find the acceleration of the particle${res.ask}.`, vt: `Find its speed $${t}$ seconds after it is released${res.ask}.`,
            vd: `Find its speed after it has slid $${num(dd)}$ m down the plane${res.ask}.`}[ask]} ${G10}`,
          figure: slopeFig(ang.deg, ang.lab, [{dir: 'down', label: `$${W}$ N`, color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'},
            ...(rough ? [{dir: 'up', label: '$F$', color: 'pink', L: 1.4}] : [])], slopeOpts(ang.deg)),
          answer: {type: 'number', value: res.value, ...res.spec, unit: ask === 'a' ? MS2 : MS},
          hint: rough ? 'Resolve at right angles to the plane for $R$. Friction, $\\mu R$, acts up the plane. Then use $F = ma$ down the plane.'
            : 'Smooth: the only force along the plane is the weight component down the slope. Use $F = ma$ along it.',
          solution: L
        };
      }
    },
    {
      // Towing: whole system for a, trailer alone for T
      id: 'g-towing', level: 2,
      make(r) {
        const [lead, tow] = r.pick(['car trailer', 'van trailer', 'tractor trailer', 'truck trailer', 'car caravan']).split(' ');
        const bar = r.chance(0.6), M = 100 * r.int(8, 20), m = 100 * r.int(2, 8), a = r.pick([0.2, 0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]);
        const r1 = 50 * r.int(2, 10), r2 = 50 * r.int(1, 6), D = roundTo((M + m) * a + r1 + r2, 6), T = roundTo(m * a + r2, 6), findT = r.chance(0.67);
        const L = [`Whole system: $${num(D)} - ${r1} - ${r2} = ${M + m}a$`, `$${num(D - r1 - r2)} = ${M + m}a$, so $a = ${num(a)}$ m s⁻²`];
        if (findT) L.push(`${tow[0].toUpperCase() + tow.slice(1)} alone: $T - ${r2} = ${m} \\times ${num(a)} = ${num(m * a)}$`, `$T = ${num(m * a)} + ${r2} = ${num(T)}$ N`);
        return {
          level: 2, calc: false,
          prompt: `A ${lead} of mass $${M}$ kg tows a ${tow} of mass $${m}$ kg along a straight horizontal road using a light ${bar ? 'rigid tow-bar' : 'inextensible tow-rope'}. The driving force of the ${lead} is $${num(D)}$ N, and the resistances to motion are $${r1}$ N on the ${lead} and $${r2}$ N on the ${tow}. Find ${findT ? `the tension in the tow-${bar ? 'bar' : 'rope'}` : 'the acceleration'}.`,
          figure: towFig({mL: `$${M}$ kg`, mT: `$${m}$ kg`, D: `$${num(D)}$ N`, r1: `$${r1}$ N`, r2: `$${r2}$ N`}, findT),
          answer: findT ? {type: 'number', value: T, unit: 'N'} : {type: 'number', value: a, unit: MS2},
          hint: findT ? `Find $a$ from the whole system first. Then use the ${tow} alone: the only forward force on it is the tension.`
            : 'Treat the two vehicles as one body: the tension is internal and cancels out.',
          solution: L
        };
      }
    },
    {
      // Pulley (both hanging, or one on a table): a, T or a speed
      id: 'g-pulley', level: 3,
      make(r) {
        const ask = r.pick(['a', 'T', 'T', 'v']);
        if (r.chance(0.4)) {
          const [p, q] = r.pick(HANG_PAIRS), k = r.pick([1, 1, 0.1]), t = r.int(1, 4);
          const M1 = roundTo(p * k, 6), M2 = roundTo(q * k, 6), W1 = roundTo(10 * M1, 6), W2 = roundTo(10 * M2, 6);
          const a = roundTo(10 * (p - q) / (p + q), 6), T = roundTo(M2 * (10 + a), 6);
          const L = ['$P$ is heavier, so it moves down and $Q$ moves up, with the same $a$ and $T$.',
            `$P$: $${num(W1)} - T = ${ka(M1)}a$. $Q$: $T - ${num(W2)} = ${ka(M2)}a$`, `Add: $${num(W1 - W2)} = ${ka(roundTo(M1 + M2, 6))}a$, so $a = ${num(a)}$ m s⁻²`];
          if (ask === 'T') L.push(`$T = ${num(W2)} + ${num(M2)} \\times ${num(a)} = ${num(T)}$ N`);
          if (ask === 'v') L.push(`$v = u + at = 0 + ${num(a)} \\times ${t} = ${num(a * t)}$ m s⁻¹`);
          return {
            level: 3, calc: false,
            prompt: `Particles $P$ and $Q$, of masses $${num(M1)}$ kg and $${num(M2)}$ kg, are attached to the ends of a light inextensible string which passes over a smooth fixed pulley. Both particles hang freely with the string taut, and the system is released from rest. ${{a: 'Find the magnitude of the acceleration of the particles.', T: 'Find the tension in the string.', v: `Find the speed of the particles $${t}$ s after release.`}[ask]} ${G10}`,
            figure: hangFig({W1: `$${num(W1)}$ N`, W2: `$${num(W2)}$ N`}),
            answer: {type: 'number', value: {a, T, v: roundTo(a * t, 6)}[ask], unit: {a: MS2, T: 'N', v: MS}[ask]},
            hint: 'Write $F = ma$ for each particle in its own direction (the heavier one moves down), then add to eliminate $T$.',
            solution: L
          };
        }
        let mA, mB, mu, a, n = 0;
        do {
          mA = r.int(2, 9); mB = r.int(1, 6); mu = r.pick([0, 0.1, 0.2, 0.25, 0.3, 0.4, 0.5]);
          a = 10 * (mB - mu * mA) / (mA + mB);
        } while ((a < 0.5 || !nice(a)) && ++n < 80);
        if (a < 0.5 || !nice(a)) { mA = 3; mB = 2; mu = 0.2; a = 2.8; }
        a = roundTo(a, 6);
        const Fr = roundTo(10 * mu * mA, 6), T = roundTo(mB * (10 - a), 6), h = r.pick([0.4, 0.5, 0.6, 0.8, 1, 1.2, 1.5, 2]);
        const res = rd3(Math.sqrt(2 * a * h)), L = [];
        if (mu) L.push(`$R = ${10 * mA}$ N, so the friction on $A$ is $${num(mu)} \\times ${10 * mA} = ${num(Fr)}$ N`);
        L.push(`${mu ? `$A$: $T - ${num(Fr)} = ${mA}a$` : `$A$ (smooth): $T = ${mA}a$`}. $B$: $${10 * mB} - T = ${ka(mB)}a$`,
          `Add: $${num(10 * mB - Fr)} = ${mA + mB}a$, so $a = ${num(a)}$ m s⁻²`);
        if (ask === 'T') L.push(`$T = ${mu ? `${num(Fr)} + ` : ''}${mA} \\times ${num(a)} = ${num(T)}$ N`);
        if (ask === 'v') L.push(`$v^2 = 0 + 2 \\times ${num(a)} \\times ${num(h)} = ${num(2 * a * h)}$, so $v = ${res.show}$ m s⁻¹${res.tag}`);
        return {
          level: 3, calc: ask === 'v' && !!res.spec.sf,
          prompt: `Particle $A$, of mass $${mA}$ kg, rests on a ${mu ? 'rough' : 'smooth'} horizontal table${mu ? `, where the coefficient of friction is $${num(mu)}$` : ''}. A light inextensible string attached to $A$ passes over a smooth pulley at the edge of the table, and particle $B$, of mass $${mB}$ kg, hangs freely from its other end. The system is released from rest with the string taut${ask === 'v' ? `, when $B$ is $${num(h)}$ m above the floor` : ''}. ${{a: 'Find the acceleration of the particles.', T: 'Find the tension in the string.', v: `Find the speed with which $B$ hits the floor${res.ask}.`}[ask]} ${G10}`,
          figure: tableFig({WA: `$${10 * mA}$ N`, WB: `$${10 * mB}$ N`, F: mu ? '$F$' : null}),
          answer: ask === 'v' ? {type: 'number', value: res.value, ...res.spec, unit: MS} : {type: 'number', value: ask === 'a' ? a : T, unit: ask === 'a' ? MS2 : 'N'},
          hint: 'Same $a$ and $T$ for both. Write $F = ma$ for $A$ (towards the pulley) and for $B$ (downwards), then add to eliminate $T$.',
          solution: L
        };
      }
    },
    {
      // Projected up a rough slope: distance/time to rest, a sliding back, speed on return
      id: 'g-up-down', level: 3,
      make(r) {
        const steep = r.chance(0.3), s = steep ? 0.8 : 0.6, c = steep ? 0.6 : 0.8, deg = steep ? 90 - A345 : A345;
        const angTxt = steep ? '$\\sin\\alpha = 0.8$' : r.pick(['$\\sin\\alpha = 0.6$', '$\\tan\\alpha = \\frac{3}{4}$']);
        const mu = r.pick(steep ? [0.2, 0.25, 0.4, 0.5, 0.75] : [0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7]), m = r.int(2, 10), u = r.pick([2, 2.5, 3, 3.5, 4, 4.5, 5, 6, 7, 8, 9, 10]);
        const W = 10 * m, Ws = roundTo(W * s, 6), R = roundTo(W * c, 6), F = roundTo(mu * R, 6);
        const aU = roundTo((Ws + F) / m, 6), aD = roundTo((Ws - F) / m, 6), d = u * u / (2 * aU), ask = r.pick(['dist', 'time', 'aD', 'back']);
        const res = rd3({dist: d, time: u / aU, aD, back: Math.sqrt(2 * aD * d)}[ask]), sUp = `s = \\dfrac{${num(u * u)}}{${num(2 * aU)}}`;
        const L = [`$\\sin\\alpha = ${s}$ and $\\cos\\alpha = ${c}$. Perpendicular: $R = ${W} \\times ${c} = ${num(R)}$ N, so friction is $${num(mu)} \\times ${num(R)} = ${num(F)}$ N`];
        if (ask !== 'aD') L.push(`Moving up, friction and $${W} \\times ${s} = ${num(Ws)}$ N both act down the plane: $${num(Ws)} + ${num(F)} = ${m}a$, so the deceleration is $${num(aU)}$ m s⁻²`);
        if (ask === 'dist') L.push(`$0 = ${num(u)}^2 - 2 \\times ${num(aU)} \\times s$, so $${sUp} = ${res.show}$ m${res.tag}`);
        if (ask === 'time') L.push(`$0 = ${num(u)} - ${num(aU)}t$, so $t = \\dfrac{${num(u)}}{${num(aU)}} = ${res.show}$ s${res.tag}`);
        if (ask === 'back') L.push(`Distance up: $${sUp} = ${sh(d)}$ m`);
        if (ask === 'aD' || ask === 'back') L.push(`At rest, $${num(Ws)}$ N down the plane beats the greatest friction, $${num(F)}$ N, so it slides back, with friction up the plane: $${num(Ws)} - ${num(F)} = ${m}a$, so $a = ${num(aD)}$ m s⁻²`);
        if (ask === 'back') L.push(`$v^2 = 0 + 2 \\times ${num(aD)} \\times ${sh(d)} = ${sh(2 * aD * d)}$, so $v = ${res.show}$ m s⁻¹${res.tag}`);
        const back = 'The particle comes to instantaneous rest and then slides back down the plane. ';
        return {
          level: 3, calc: !!res.spec.sf,
          prompt: `A particle of mass $${m}$ kg is projected with speed $${num(u)}$ m s⁻¹ up a line of greatest slope of a rough plane inclined at angle $\\alpha$ to the horizontal, where ${angTxt}. The coefficient of friction between the particle and the plane is $${num(mu)}$. ${{
            dist: `Find the distance the particle travels up the plane before it comes to rest${res.ask}.`, time: `Find the time it takes to come to rest${res.ask}.`,
            aD: `${back}Find its acceleration as it slides down.`, back: `${back}Find its speed when it returns to its point of projection${res.ask}.`}[ask]} ${G10}`,
          figure: slopeFig(deg, '$\\alpha$', [{dir: 'down', label: `$${W}$ N`, color: 'blue'}, {dir: 'normal', label: '$R$', color: 'green'},
            ask === 'aD' ? {dir: 'up', label: '$F$', color: 'pink', L: 1.3} : {dir: 'downslope', label: '$F$', color: 'pink', L: 1.3, more: {anchor: 'nw'}}], slopeOpts(deg)),
          answer: {type: 'number', value: res.value, ...res.spec, unit: {dist: 'm', time: 's', aD: MS2, back: MS}[ask]},
          hint: ask === 'aD' ? 'Once the particle slides down, friction changes direction: it now acts up the plane.'
            : ask === 'back' ? 'Two stages: up the plane (friction acts down it), then back down the same distance (friction acts up it).'
              : 'Moving up, friction and the weight component both act down the plane. Find the deceleration, then use $v = 0$ at rest.',
          solution: L
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'Forces and motion',
        layout: 'split',
        figure: FLOOR_VIEW,
        beats: [
          {say: 'Push a box across a smooth floor and it speeds up. Newton’s laws explain how forces change motion.',
            do: [{title: 'Newton’s laws of motion'}, {draw: [...FLOOR, fPull('$P$')]}, {text: 'How do forces change motion?'}]},
          {say: 'First law: if the forces on a body balance, it stays at rest, or moves at a constant velocity.',
            do: [{text: '**First law**: balanced forces mean constant velocity, or rest.'}]},
          {say: 'Second law: if they don’t balance, the resultant force makes it accelerate. Force equals mass times acceleration.',
            do: [{draw: fAcc}, {math: 'F = ma', id: 'fma', note: '$F$ = resultant force'}, {box: 'fma'}]},
          {say: 'Third law: the box pushes down on the floor, and the floor pushes back up just as hard.',
            do: [{draw: [fR(), arrow([0, 0], 270, 1.1, '$R$', 'muted', {dashed: true, anchor: 'e'})]},
              {text: '**Third law**: equal and opposite forces, on different bodies.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Resultant force first',
        layout: 'split',
        figure: FLOOR_VIEW,
        beats: [
          {say: 'A five kilogram box is pulled across rough ground by thirty newtons. Friction of ten newtons acts against it.',
            do: [{title: 'Resultant force first'}, {draw: [...FLOOR, fPull('$30$ N'), fFric('$10$ N')]}, {text: 'Mass $5$ kg. Find the acceleration.'}]},
          {say: 'Its weight is m g, with g as ten: fifty newtons. The normal reaction balances it.',
            do: [{draw: [fW('$50$ N'), fR()]}, {math: 'R = 5 \\times 10 = 50 \\text{ N}', id: 'r', note: 'vertical forces balance'}]},
          {say: 'Horizontally, the resultant force is thirty minus ten, which is twenty newtons. That equals mass times acceleration.',
            do: [{draw: fAcc}, {math: '30 - 10 = 5a', id: 'eq', note: 'resultant $= ma$'}]},
          {say: 'So twenty equals five a, and the acceleration is four metres per second squared.',
            do: [{math: 'a = 4 \\text{ m s}^{-2}', id: 'ans'}, {box: 'ans'}]},
          {say: 'A common slip: thirty divided by five is six. That ignores the friction.',
            do: [{math: 'a = 30 \\div 5 = 6', id: 'w', note: 'wrong: friction ignored'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Vertical motion',
        layout: 'split',
        figure: CRANE_VIEW,
        beats: [
          {say: 'A crane lifts an eighty kilogram crate, accelerating upwards at nought point five metres per second squared.',
            do: [{title: 'Vertical motion'}, {draw: [...CRANE, {...vec([1.8, -0.6], [1.8, 0.9], 'yellow', ACC05, 'e'), id: 'accU'}]},
              {text: 'Crate $80$ kg, accelerating **up** at $0.5$ m s⁻².'}]},
          {say: 'Two forces act: the tension, T, upwards, and the weight, eight hundred newtons, downwards.',
            do: [{draw: [vec([0, 0.7], [0, 2.4], 'orange', '$T$', 'e'), arrow([0, 0], 270, 2.1, '$800$ N', 'blue', {anchor: 'e'})]}]},
          {say: 'Take the direction of acceleration as positive. Upwards, the resultant is T minus eight hundred.',
            do: [{math: 'T - 800 = 80 \\times 0.5', id: 'eq', note: 'up is positive'}]},
          {say: 'So T is eight hundred plus forty: eight hundred and forty newtons. More than the weight, as it must be.',
            do: [{math: 'T = 840 \\text{ N}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Now the crate accelerates downwards instead, still at nought point five.',
            do: [{clear: 'board'}, {fade: 'accU'}, {draw: {...vec([1.8, 0.9], [1.8, -0.6], 'yellow', ACC05, 'e'), id: 'accD'}},
              {text: 'Now accelerating **down** at $0.5$ m s⁻².'}]},
          {say: 'Your turn. Find the tension in the cable now.',
            do: [{try: 'Find the tension $T$ when the crate accelerates downwards at $0.5$ m s⁻².', seconds: 8}]},
          {say: 'Down is positive now: eight hundred minus T equals forty, so T is seven hundred and sixty newtons.',
            do: [{answer: '$800 - T = 80 \\times 0.5$, so $T = 760$ N'}]}
        ]
      },
      {
        chapter: 'Slopes',
        layout: 'split',
        figure: SL_VIEW,
        beats: [
          {say: 'On a slope, resolve along the plane and at right angles to it. This two kilogram particle has sine alpha nought point six.',
            do: [{title: 'Slopes'}, {draw: [...slopeItems(SL, '$\\alpha$'), {point: SL.G, color: 'white'}]},
              {math: '\\sin\\alpha = 0.6, \\quad \\cos\\alpha = 0.8', id: 'sc'}]},
          {say: 'Its weight, twenty newtons, splits into twelve newtons down the slope and sixteen into it.',
            do: [{draw: [arrow(SL.G, 270, 1.2, '$20$ N', 'blue', {anchor: 'e'}),
              arrow(SL.G, SL.deg + 180, 1.2, '$12$ N', 'yellow', {anchor: 'w', dashed: true, id: 'c12'}),
              arrow(SL.G, SL.deg - 90, 1.6, '$16$ N', 'yellow', {anchor: 'e', dashed: true, id: 'c16'})]},
            {math: '20\\sin\\alpha = 12, \\quad 20\\cos\\alpha = 16', id: 'cmp'}]},
          {say: 'Nothing accelerates at right angles to the plane, so the normal reaction balances: R is sixteen newtons.',
            do: [{draw: arrow(SL.G, SL.deg + 90, 1.6, '$R$', 'green')}, {math: 'R = 16 \\text{ N}', id: 'R', note: 'no acceleration this way'}]},
          {say: 'It’s sliding down, with mu nought point two five. Friction acts up the slope: mu R, four newtons.',
            do: [{fade: 'c12'}, {fade: 'c16'}, {draw: arrow(SL.G, SL.deg, 1.4, '$4$ N', 'pink', {id: 'Fup'})},
              {math: 'F = 0.25 \\times 16 = 4 \\text{ N}', id: 'F'}]},
          {say: 'Down the slope, twelve minus four equals two a, so the acceleration is four metres per second squared.',
            do: [{math: '12 - 4 = 2a \\Rightarrow a = 4 \\text{ m s}^{-2}', id: 'dn'}, {box: 'dn'}]},
          {say: 'Now project it up the slope instead. Friction opposes the motion, so it flips to act down the slope.',
            do: [{fade: 'Fup'}, {fade: 'sc'}, {draw: arrow(SL.G, SL.deg + 180, 1.4, '$4$ N', 'pink', {id: 'Fdn', anchor: 'nw'})},
              {text: 'Moving **up**: friction acts **down** the slope.', tone: 'warn'}]},
          {say: 'Up is positive: minus twelve minus four equals two a. That’s a deceleration of eight. Up and down differ.',
            do: [{math: '-12 - 4 = 2a \\Rightarrow a = -8 \\text{ m s}^{-2}', id: 'up', note: 'deceleration'}, {box: 'up'}]}
        ]
      },
      {
        chapter: 'Connected particles',
        layout: 'figure',
        figure: TOW_VIEW,
        beats: (() => {
          const p = towParts({mL: '$1000$ kg', mT: '$500$ kg', D: '$2100$ N', r1: '$300$ N', r2: '$300$ N'});
          return [
            {say: 'A one thousand kilogram car tows a five hundred kilogram trailer with a light rigid tow-bar.',
              do: [{title: 'Connected particles'}, {draw: p.body}, {text: 'Car $1000$ kg, trailer $500$ kg, light rigid tow-bar.'}]},
            {say: 'The driving force is two thousand one hundred newtons, and the resistance is three hundred newtons on each.',
              do: [{draw: [p.D, p.r1, p.r2]}, {text: 'Driving force $2100$ N. Resistances $300$ N on each.'}]},
            {say: 'The tow-bar pulls back on the car and forward on the trailer, with the same tension, T.',
              do: [{draw: [p.Tt, p.Tc, p.acc]}, {text: 'Tension $T$: back on the car, forward on the trailer.'}]},
            {say: 'As one body, the tensions cancel: two thousand one hundred minus six hundred equals fifteen hundred a, so a is one.',
              do: [{math: '2100 - 600 = 1500a \\Rightarrow a = 1 \\text{ m s}^{-2}', id: 'sys', note: 'whole system'}]},
            {say: 'That can’t give T. Use the trailer alone: T minus three hundred equals five hundred, so T is eight hundred newtons.',
              do: [{math: 'T - 300 = 500 \\times 1 \\Rightarrow T = 800 \\text{ N}', id: 'T', note: 'trailer alone'}, {box: 'T'}]},
            {say: 'A rope can only pull, but a rigid tow-bar can also push. A push in a rod is called a thrust.',
              do: [{text: 'A rope only pulls. A tow-bar can also push: a **thrust**.', tone: 'accent'}]}
          ];
        })()
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: TABLE_VIEW,
        beats: (() => {
          const p = tableParts({WA: '$30$ N', WB: '$20$ N', F: '$6$ N'});
          return [
            {say: 'Exam-style. A, three kilograms, is on a rough table. A string over a smooth pulley joins it to B, two kilograms, hanging freely.',
              do: [{title: 'Exam-style: a pulley'}, {draw: p.body}, {text: '$A$: $3$ kg, $\\mu = 0.2$. $B$: $2$ kg. Released from rest.', id: 'gv'}]},
            {say: 'The string is light and inextensible, so both particles have the same acceleration, and the same tension.',
              do: [{draw: [p.TA, p.TB]}, {text: 'Same $a$ and same $T$ for both.', id: 'same'}]},
            {say: 'For A, the reaction is thirty newtons, so friction is nought point two times thirty: six newtons.',
              do: [{draw: [p.RA, p.WA, p.FA]}, {math: 'F = 0.2 \\times 30 = 6 \\text{ N}', id: 'F'}]},
            {say: 'Now one equation for each particle, in its direction of motion. For A: T minus six equals three a.',
              do: [{math: '\\text{A: } T - 6 = 3a', id: 'eA'}]},
            {say: 'For B, moving down: twenty minus T equals two a.',
              do: [{draw: p.WB}, {math: '\\text{B: } 20 - T = 2a', id: 'eB'}]},
            {say: 'Add them, and the tensions cancel: fourteen equals five a, so a is two point eight metres per second squared.',
              do: [{fade: 'same'}, {fade: 'gv'}, {math: '14 = 5a \\Rightarrow a = 2.8 \\text{ m s}^{-2}', id: 'a'}, {box: 'a'}]},
            {say: 'Then T is six plus three times two point eight: fourteen point four newtons.',
              do: [{math: 'T = 6 + 3(2.8) = 14.4 \\text{ N}', id: 'T'}, {box: 'T'}]},
            {say: 'Careful: T is not B’s weight. If T were twenty newtons, B’s forces would balance, and it couldn’t accelerate.',
              do: [{math: 'T = 20 \\text{ N}', id: 'w', note: 'wrong: then $B$ could not accelerate'}, {strike: 'w'}]}
          ];
        })()
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: SL_VIEW,
        beats: [
          {say: 'To recap: draw the force diagram, take the direction of acceleration as positive, and set the resultant force equal to m a.',
            do: [{title: 'Recap'},
              {draw: [...slopeItems(SL, '$\\alpha$'), arrow(SL.G, 270, 2.0, '$mg$', 'blue', {anchor: 'e'}), arrow(SL.G, SL.deg + 90, 1.6, '$R$', 'green'),
                arrow(SL.G, SL.deg, 1.4, '$\\mu R$', 'pink'), vec(SL.along(2.3, 1.2), SL.along(1, 1.2), 'yellow', '$a$', 'w'), {point: SL.G, color: 'white'}]},
              {text: '**1.** Force diagram, then $F = ma$.'}]},
          {say: 'On a slope, resolve at right angles to find R. Friction, mu R, opposes the motion, so up and down differ.',
            do: [{text: '**2.** Slopes: $R$ first, then $\\mu R$ against the motion.'}]},
          {say: 'Connected particles share a and T. Add the equations to find a, then use one particle to find T.',
            do: [{text: '**3.** Connected: same $a$ and $T$. Add for $a$; one particle for $T$.'}]}
        ]
      }
    ]
  }
};
