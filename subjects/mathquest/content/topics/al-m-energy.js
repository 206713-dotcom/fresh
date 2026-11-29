// Energy, work and power (9709 Paper 4, 4.5): W = Fd cos θ, KE and GPE, the work–energy principle and conservation of
// energy (also on curved paths), average power, P = Fv, vehicles on hills. Resolving and F = ma come from al-m-forces and
// al-m-newton; no scalar product. g = 10.
import {tex, roundTo} from '../../js/gen.js';

const RAD = Math.PI / 180;
const sinD = d => Math.sin(d * RAD), cosD = d => Math.cos(d * RAD), tanD = d => Math.tan(d * RAD);
const r3 = x => Math.round(x * 1000) / 1000;
const num = x => tex.num(roundTo(x, 6));
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d + 1e-9) / 10 ** d).toFixed(d)}\\ldots`;   // calculator display
const nice = x => Math.abs(x * 100 - Math.round(x * 100)) < 1e-7;   // at most 2 d.p.: no rounding needed
function sf3(x) {
  const e = Math.floor(Math.log10(Math.abs(x))), p = 10 ** (e - 2), y = Math.round(x / p) * p;
  return e >= 2 ? num(y) : y.toFixed(2 - e);
}
const isSq = n => Number.isInteger(roundTo(n, 6)) && Number.isInteger(Math.sqrt(roundTo(n, 6)));
const MS = 'm s⁻¹', MS2 = 'm s⁻²', G10 = 'Take $g = 10$ m s⁻².', SF = ', correct to $3$ significant figures';
const dTerm = k => (Math.abs(k - 1) < 1e-9 ? 'd' : `${num(k)}d`);   // 1d → d
const incl = t => `inclined at an angle $\\alpha$ to the horizontal, where $\\sin\\alpha = ${t}$`;
const A345 = Math.asin(0.6) / RAD;

// Figures
const pt = (p, deg, L) => [r3(p[0] + L * cosD(deg)), r3(p[1] + L * sinD(deg))];
// Angle arc at O between OA and OB; the label sits out along the bisector, clear of both rays.
function angleMark(A, O, B, label, k = 0.3) {
  const a1 = Math.atan2(A[1] - O[1], A[0] - O[0]);
  let d = Math.atan2(B[1] - O[1], B[0] - O[0]) - a1;
  while (d > Math.PI) d -= 2 * Math.PI;
  while (d <= -Math.PI) d += 2 * Math.PI;
  const dist = Math.max(3 * k, k / Math.sin(Math.abs(d) / 2));
  return [{angle: [A, O, B], color: 'yellow'}, {label: pt(O, (a1 + d / 2) / RAD, dist), text: label, color: 'yellow'}];
}
// A box on level ground pulled at `deg` above the horizontal, with the displacement underneath.
function pullFig(deg, F, d) {
  const A = [1.6, 0.75], tip = pt(A, deg, 2.6), ref = [3.7, 0.75];
  return {view: [-0.8, 7.3, -1.5, r3(0.75 + 2.6 * sinD(deg) + 0.8)], equal: true, items: [
    {seg: [[-0.5, 0], [7, 0]], color: 'white'}, {rect: [[0, 0], 1.6, 1.1], color: 'blue', fill: true},
    {seg: [A, ref], color: 'muted', dashed: true}, ...angleMark(ref, A, tip, `$${deg}^\\circ$`, 0.42),
    {vector: [A, tip], color: 'orange', label: F, labelAt: 1, anchor: 'ne'},
    {vector: [[0.2, -0.6], [5.4, -0.6]], color: 'green', label: d, anchor: 's'}]};
}
// A smooth curved slide from (0, H) down to (W, 0), flat at both ends, with its vertical drop marked.
const slideItems = (h, W = 6, H = 3.2) => [{seg: [[-0.7, 0], [W + 0.8, 0]], color: 'white'}, {seg: [[-0.7, H], [0, H]], color: 'white'},
  {fn: `${H}(1-3(x/${W})^2+2(x/${W})^3)`, domain: [0, W], color: 'blue'}, {seg: [[0, 0], [0, H]], color: 'muted', dashed: true, label: h, anchor: 'w'}];
const slideFig = h => ({view: [-2.1, 7, -0.6, 3.9], equal: true, items: [...slideItems(h), {point: [0, 3.2], color: 'yellow'}]});
// A plane rising to the right at `deg`; at(k, m) is k along the slope and m out from it. pos: 'top', 'bottom' or k.
function slopeGeom(deg, base = 6, s = 0.8, pos = 'top') {
  const H = r3(base * tanD(deg)), L = base / cosD(deg), u = [cosD(deg), sinD(deg)], n = [-sinD(deg), cosD(deg)];
  const at = (k, m = 0) => [r3(k * u[0] + m * n[0]), r3(k * u[1] + m * n[1])];
  const k0 = typeof pos === 'number' ? pos : pos === 'top' ? L - s - 0.3 : 0.6;
  return {deg, base, H, L, at, k0, s, block: [at(k0), at(k0 + s), at(k0 + s, s), at(k0, s)]};
}
const slopeBase = (S, lab) => [{poly: [[0, 0], [S.base, 0], [S.base, S.H]], color: 'white'},
  ...angleMark([1.6, 0], [0, 0], S.at(1.6), lab, lab.length > 8 ? 0.5 : 0.3), {poly: S.block, color: 'blue', fill: true}];
function slopeFig({deg, angle, along, arrow}) {
  const S = slopeGeom(deg, 6, 0.8, arrow ? 'bottom' : 'top'), items = slopeBase(S, angle);
  if (along) items.push({label: S.at(S.L / 2), text: along, anchor: 'se'});
  if (arrow) items.push({vector: [S.at(S.k0 + S.s + 0.25, S.s / 2), S.at(S.k0 + S.s + 1.9, S.s / 2)], color: 'orange', label: arrow, labelAt: 1, anchor: 'nw'});
  return {view: [-0.8, r3(S.base + 0.9), -0.7, r3(Math.max(S.H, ...S.block.map(p => p[1])) + 0.7)], equal: true, items};
}
// A car on a hill S (drawn steeper than real hills so the forces show): resistance, weight and driving force.
function hillParts(S, {R, W, D = '$D$', wAnchor = 'w'}) {
  const at = S.at, c = r3(0.55 * S.L), G = at(c, 0.7);
  return {
    base: [{poly: [[0, 0], [S.base, 0], [S.base, S.H]], color: 'white'}, ...angleMark([1.6, 0], [0, 0], at(1.6), '$\\alpha$'),
      {poly: [at(c - 1, 0.3), at(c + 1, 0.3), at(c + 1, 1.1), at(c - 1, 1.1)], color: 'blue', fill: true},
      {circle: [at(c - 0.6, 0.3), 0.3], color: 'white'}, {circle: [at(c + 0.6, 0.3), 0.3], color: 'white'}],
    R: {vector: [at(c - 1, 0.7), at(c - 2.6, 0.7)], color: 'pink', label: R, labelAt: 1, anchor: 'nw'},
    W: {vector: [G, [G[0], r3(G[1] - 1.1)]], color: 'white', label: W, labelAt: 1, anchor: wAnchor},
    D: {vector: [at(c + 1, 0.7), at(c + 2.8, 0.7)], color: 'orange', label: D, labelAt: 1, anchor: 'n'}
  };
}
const HILL = slopeGeom(15, 8, 0, 'top');
const hillFig = labels => { const h = hillParts(HILL, labels); return {view: [-0.5, 8.5, -0.5, 3.3], equal: true, items: [...h.base, h.R, h.W, h.D]}; };

// Video geometry (scenes 2–7)
const PA = [1.6, 0.75], PTIP = pt(PA, 35, 2.8), PREF = [PTIP[0], 0.75];
const S3 = slopeGeom(A345, 4.8, 0.7, 'top');
const MID = [2, 2.2], NRM = [0.8552, 0.5183], TAN = [0.5183, -0.8552];
const mid = (v, k) => [r3(MID[0] + k * v[0]), r3(MID[1] + k * v[1])];
const S5 = slopeGeom(30, 6.4, 0.9, 3.2);
const CAR = [{seg: [[-0.6, 0], [7.6, 0]], color: 'white'}, {rect: [[2, 0.35], 3, 1], color: 'blue', fill: true},
  {poly: [[2.6, 1.35], [3.0, 2.0], [4.2, 2.0], [4.6, 1.35]], color: 'blue', fill: true},
  {circle: [[2.7, 0.35], 0.35], color: 'white'}, {circle: [[4.3, 0.35], 0.35], color: 'white'}];
const HX = hillParts(slopeGeom(30, 6, 0, 'top'), {R: '$700$ N', W: '$1000g$', wAnchor: 'e'});

// Generator data
const VEH = {
  car: {ms: [800, 1000, 1200, 1250, 1500, 1600], R: [200, 900, 50], vs: [10, 12, 15, 16, 20, 24, 25], vmax: [20, 24, 25, 30, 32, 35, 40],
    as: [0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 1, 1.2], Pmax: 120000},
  lorry: {ms: [6000, 8000, 10000, 12000], R: [1000, 3000, 250], vs: [8, 10, 12, 15, 16], vmax: [10, 12, 15, 16, 20],
    as: [0.1, 0.15, 0.2, 0.25, 0.3, 0.4, 0.5], Pmax: 400000}
};
const SLOPES = [{s: 0.05, t: '0.05'}, {s: 0.04, t: '0.04'}, {s: 0.02, t: '0.02'}, {s: 0.1, t: '0.1'}, {s: 0.08, t: '0.08'},
  {s: 1 / 20, t: '\\tfrac{1}{20}'}, {s: 1 / 25, t: '\\tfrac{1}{25}'}, {s: 1 / 40, t: '\\tfrac{1}{40}'}, {s: 1 / 50, t: '\\tfrac{1}{50}'}];
const pickStep = (r, [a, b, step]) => a + step * r.int(0, Math.round((b - a) / step));
// Rough planes given by sin α, with cos α for the normal reaction (the 30° plane is only used without μ).
const PLANES = [{s: 0.5, deg: 30, text: 'inclined at $30^\\circ$ to the horizontal', st: '\\sin 30^\\circ', angle: '$30^\\circ$'},
  ...[[0.6, 0.8], [0.28, 0.96], [0.8, 0.6]].map(([s, c]) => ({s, c, deg: Math.asin(s) / RAD, text: incl(s), st: `${s}`, ct: `${c}`, angle: '$\\alpha$'}))];

const learn = {
  intro: 'Some motion is too awkward for the suvat equations: a child on a curved slide, or a car whose pull changes as it speeds up. Energy turns these into bookkeeping: count the energy at the start and at the end, and the speed follows. Engines are rated the same way: by their **power**.',
  sections: [
    {
      title: 'Work done by a force',
      body: [
        'When a constant force moves its point of application, it does **work**. If the force $F$ acts at an angle $\\theta$ to a displacement of length $d$, only its component $F\\cos\\theta$ along the displacement does work, so $W = Fd\\cos\\theta$.',
        'Work is measured in joules (J). For example, $20$ N at $60^\\circ$ to the motion over $5$ m does $20 \\times 5 \\times \\cos 60^\\circ = 50$ J.',
        'A force at right angles to the motion does no work, because $\\cos 90^\\circ = 0$: the weight of a box sliding along a level floor, or a normal reaction. A force against the motion, such as friction or air resistance, takes energy away: the **work done against** it is force × distance.'
      ],
      formula: 'W = Fd\\cos\\theta',
      tip: 'Check that $\\theta$ is the angle between the force and the direction of motion. If you are given the angle to the vertical instead, use $90^\\circ$ minus it.'
    },
    {
      title: 'Kinetic and potential energy',
      body: [
        'A particle of mass $m$ kg moving at $v$ m s⁻¹ has **kinetic energy** $\\tfrac12 mv^2$ joules. It depends on the square of the speed: double the speed and the kinetic energy is four times as big.',
        'Raising a particle through a vertical height $h$ increases its **gravitational potential energy** by $mgh$; lowering it by $h$ decreases it by $mgh$. In this course $g = 10$ m s⁻².',
        'Only the **vertical** height counts, because gravity acts vertically. A block sliding $8$ m down a $30^\\circ$ slope drops $8\\sin 30^\\circ = 4$ m, so it loses $mg \\times 4$, not $mg \\times 8$. The shape of the path makes no difference.'
      ],
      formula: 'KE = \\tfrac12 mv^2 \\qquad \\Delta PE = mgh',
      tip: 'For a change in kinetic energy, find each kinetic energy and subtract: $\\tfrac12 m(v^2 - u^2)$, never $\\tfrac12 m(v - u)^2$.'
    },
    {
      title: 'The work–energy principle',
      body: [
        'Energy is never created or destroyed; it only changes form. If the only force doing work is the weight (smooth surfaces, no resistance), mechanical energy is **conserved**: potential energy lost = kinetic energy gained.',
        'When other forces do work, include them: work done by the driving force + PE lost = KE gained + work done against resistance. Only the start and the end of the motion matter, not what happens in between.',
        'So energy works on curved paths, where suvat cannot. When only gravity does work, the mass cancels: $mgh = \\tfrac12 mv^2 - \\tfrac12 mu^2$ gives $v^2 = u^2 + 2gh$.'
      ],
      formula: '\\text{WD by other forces} = \\Delta KE + \\Delta PE',
      tip: 'Write the energy equation in words first ("PE lost = KE gained + WD against friction"), then put the numbers in. It stops terms landing on the wrong side.'
    },
    {
      title: 'Power',
      body: [
        '**Power** is the rate at which work is done, measured in watts: $1$ W is $1$ J per second, and $1$ kW $= 1000$ W. Average power = work done ÷ time taken.',
        'A force $F$ moving its point of application at speed $v$ along the force does $Fv$ joules of work every second, so $P = Fv$. For a vehicle, the driving force is $D = \\dfrac{P}{v}$: at constant power, the faster it goes, the smaller the driving force.',
        'Then use Newton’s second law. Up a slope inclined at $\\alpha$: $D - R - mg\\sin\\alpha = ma$. At the greatest steady speed, $a = 0$, so the driving force exactly balances the resistance and the weight component.'
      ],
      formula: 'P = Fv \\qquad D - R - mg\\sin\\alpha = ma',
      tip: 'Change kilowatts to watts before dividing by the speed: $18$ kW at $12$ m s⁻¹ gives $18\\,000 \\div 12 = 1500$ N.'
    }
  ],
  keyFacts: [
    {label: 'Work done by a constant force at angle $\\theta$ to the motion', tex: 'W = Fd\\cos\\theta'},
    {label: 'Kinetic energy', tex: 'KE = \\tfrac{1}{2}mv^2'},
    {label: 'Gain in gravitational potential energy ($h$ vertical)', tex: '\\Delta PE = mgh'},
    {label: 'Work–energy principle', tex: '\\text{WD by other forces} = \\Delta KE + \\Delta PE'},
    {label: 'Power', tex: 'P = \\dfrac{\\text{work done}}{\\text{time taken}} = Fv'},
    {label: 'Vehicle up a slope at power $P$', tex: '\\dfrac{P}{v} - R - mg\\sin\\alpha = ma'}
  ]
};

const examples = [
  {
    title: 'Work done by a force at an angle', level: 1,
    question: 'A sledge is pulled $15$ m across level snow by a rope inclined at $25^\\circ$ to the horizontal. The tension in the rope is $40$ N. Find the work done by the tension, correct to $3$ significant figures.',
    steps: [
      {text: 'The sledge moves horizontally, but the rope pulls at $25^\\circ$ to that. Only the component of the tension **along** the motion does work.', tex: '40\\cos 25^\\circ \\text{ N along the snow}'},
      {text: 'Work done is that component times the distance, which is $Fd\\cos\\theta$.', tex: 'W = 40 \\times 15 \\times \\cos 25^\\circ'},
      {text: 'Work it out, keeping the full calculator value until the end.', tex: 'W = 600 \\times 0.9063\\ldots = 543.7\\ldots'},
      {text: 'Round. Sense check: a little less than $40 \\times 15 = 600$ J, because the rope is not quite horizontal.', tex: 'W \\approx 544 \\text{ J}'}
    ],
    answer: '$544$ J (3 s.f.)'
  },
  {
    title: 'A smooth slide: conservation of energy', level: 2,
    question: 'A child of mass $30$ kg is moving at $2$ m s⁻¹ at the top of a smooth curved slide. The bottom of the slide is $2.4$ m vertically below the top. Find the child’s speed at the bottom, correct to $3$ significant figures. Take $g = 10$ m s⁻².',
    steps: [
      {text: 'The slide is smooth, and the normal reaction is at right angles to the motion, so it does no work. Only gravity does work: energy is conserved.', tex: '\\text{KE gained} = \\text{PE lost}'},
      {text: 'The PE lost uses the **vertical** drop, whatever the shape of the slide.', tex: '\\text{PE lost} = 30 \\times 10 \\times 2.4 = 720 \\text{ J}'},
      {text: 'The child already has kinetic energy at the top: add the PE lost to it.', tex: '\\tfrac12 \\times 30 \\times v^2 = \\tfrac12 \\times 30 \\times 2^2 + 720 = 780'},
      {text: 'Solve for $v$.', tex: '15v^2 = 780 \\Rightarrow v^2 = 52 \\Rightarrow v = 7.211\\ldots'},
      {text: 'Round, and check: the child is faster at the bottom than at the top, as expected after going downhill.', tex: 'v \\approx 7.21 \\text{ m s}^{-1}'}
    ],
    answer: '$7.21$ m s⁻¹ (3 s.f.)'
  },
  {
    title: 'Exam-style: a car on a hill', level: 3,
    question: 'A car of mass $1250$ kg travels up a straight hill inclined at an angle $\\alpha$ to the horizontal, where $\\sin\\alpha = 0.04$. The resistance to motion is constant at $300$ N and the engine works at a constant power of $24$ kW. (a) Find the acceleration of the car at the instant when its speed is $12$ m s⁻¹. (b) Find the greatest steady speed of the car up the hill at this power.',
    steps: [
      {text: '(a) The power gives the driving force through $P = Dv$. Use watts: $24$ kW $= 24\\,000$ W.', tex: 'D = \\dfrac{24\\,000}{12} = 2000 \\text{ N}'},
      {text: 'The weight has a component $mg\\sin\\alpha$ down the slope, against the motion.', tex: '1250 \\times 10 \\times 0.04 = 500 \\text{ N}'},
      {text: 'Newton’s second law up the slope: the driving force minus everything acting down the slope.', tex: '2000 - 300 - 500 = 1250a'},
      {text: 'Solve for $a$.', tex: 'a = \\dfrac{1200}{1250} = 0.96 \\text{ m s}^{-2}'},
      {text: '(b) At the greatest steady speed, $a = 0$: the driving force exactly balances the resistance plus the weight component.', tex: 'D = 300 + 500 = 800 \\text{ N}'},
      {text: 'Use $P = Dv$ again. Sense check: faster than $12$ m s⁻¹, as the car was still accelerating then.', tex: 'v = \\dfrac{24\\,000}{800} = 30 \\text{ m s}^{-1}'}
    ],
    answer: '(a) $0.96$ m s⁻² (b) $30$ m s⁻¹'
  }
];

const mistakes = [
  {
    wrong: 'Using the distance along a slope as the height: a $2$ kg block sliding $8$ m down a $30^\\circ$ slope "loses $2 \\times 10 \\times 8 = 160$ J of potential energy".',
    right: 'Use the vertical drop: $h = 8\\sin 30^\\circ = 4$ m, so the PE lost is $2 \\times 10 \\times 4 = 80$ J.',
    why: 'Gravity acts vertically, so only vertical movement changes potential energy. Sliding $8$ m along a $30^\\circ$ slope drops the block only $4$ m.'
  },
  {
    wrong: 'Squaring the change in speed: a $3$ kg cart going from $4$ m s⁻¹ to $8$ m s⁻¹ "gains $\\tfrac12 \\times 3 \\times (8 - 4)^2 = 24$ J".',
    right: 'Find each kinetic energy, then subtract: $\\tfrac12 \\times 3 \\times 8^2 - \\tfrac12 \\times 3 \\times 4^2 = 96 - 24 = 72$ J.',
    why: 'Kinetic energy depends on $v^2$, and $8^2 - 4^2 = 48$ is not $(8 - 4)^2 = 16$. Doubling the speed multiplies the kinetic energy by four.'
  },
  {
    wrong: 'Treating $\\frac{P}{v}$ as the resultant force: a $1000$ kg car climbing a hill at $18$ kW and $12$ m s⁻¹ "has $a = 1500 \\div 1000 = 1.5$ m s⁻²".',
    right: 'The driving force is $1500$ N. Subtract the resistance ($700$ N) and the weight component down the slope ($500$ N): $300 = 1000a$, so $a = 0.3$ m s⁻².',
    why: '$\\frac{P}{v}$ is only the engine’s driving force. Newton’s second law needs the **resultant** force, so every other force along the slope must be included.'
  }
];

const questions = [
  {
    id: 'q2', level: 1, calc: false,
    prompt: 'A box is pulled $4$ m along level ground by a force of $18$ N acting at $60^\\circ$ to the horizontal. Find the work done by the force.',
    figure: pullFig(60, '$18$ N', '$4$ m'),
    answer: {type: 'mcq', choices: ['$36$ J', '$72$ J', '$62.4$ J', '$0$ J'], correct: 0,
      why: {1: 'That is $18 \\times 4$: it treats the whole force as acting along the motion. Only the component $18\\cos 60^\\circ$ does work.',
        2: 'You used $\\sin 60^\\circ$. The component **along** the motion is $F\\cos\\theta$, where $\\theta$ is the angle between the force and the motion.',
        3: 'Only a force at **right angles** to the motion does no work. At $60^\\circ$, part of the force acts along the motion.'}},
    hint: 'Find the component of the force along the ground first.',
    solution: ['Component along the motion: $18\\cos 60^\\circ = 9$ N', '$W = 9 \\times 4 = 36$ J']
  },
  {
    id: 'q3', level: 1, calc: false,
    prompt: 'A cart of mass $3$ kg speeds up from $4$ m s⁻¹ to $8$ m s⁻¹. Find the increase in its kinetic energy.',
    answer: {type: 'number', value: 72, unit: 'J'},
    hint: 'Work out the kinetic energy at each speed, then subtract. Do not subtract the speeds first.',
    solution: ['Start: $\\tfrac12 \\times 3 \\times 4^2 = 24$ J', 'End: $\\tfrac12 \\times 3 \\times 8^2 = 96$ J', 'Increase $= 96 - 24 = 72$ J']
  },
  {
    id: 'q4', level: 1, calc: false,
    prompt: 'A climber of mass $60$ kg climbs from a height of $120$ m to a height of $345$ m above sea level. Find the gain in her gravitational potential energy, in kJ. Take $g = 10$ m s⁻².',
    answer: {type: 'number', value: 135, unit: 'kJ'},
    hint: 'Only the change in height matters. Then divide by $1000$ to change joules into kilojoules.',
    solution: ['Height gained $= 345 - 120 = 225$ m', '$mgh = 60 \\times 10 \\times 225 = 135\\,000$ J', '$= 135$ kJ']
  },
  {
    id: 'q7', level: 1, calc: false,
    prompt: 'A box is pulled along rough horizontal ground by a rope inclined at $30^\\circ$ above the horizontal. Which of these forces does no work on the box?',
    answer: {type: 'mcq', choices: ['The normal reaction from the ground', 'The friction from the ground', 'The tension in the rope'], correct: 0,
      why: {1: 'Friction acts along the ground, against the motion, so it does work: this is the work done against friction.',
        2: 'The rope is at $30^\\circ$ to the motion, not $90^\\circ$, so the component $T\\cos 30^\\circ$ along the ground does work.'}},
    hint: 'A force does no work when it is at right angles to the motion.',
    solution: ['The box moves horizontally.', 'The normal reaction is vertical, at $90^\\circ$ to the motion, and $\\cos 90^\\circ = 0$, so it does no work.']
  },
  {
    id: 'q8', level: 2, calc: false,
    prompt: 'A slider of mass $0.5$ kg is released from rest at the top of a smooth curved track. It descends a vertical height of $1.8$ m. Find its speed at the bottom. Take $g = 10$ m s⁻².',
    figure: slideFig('$1.8$ m'),
    answer: {type: 'number', value: 6, unit: MS},
    hint: 'The track is smooth and the normal reaction does no work, so the potential energy lost all becomes kinetic energy.',
    solution: ['PE lost $= 0.5 \\times 10 \\times 1.8 = 9$ J', '$\\tfrac12 \\times 0.5 \\times v^2 = 9$', '$v^2 = 36$, so $v = 6$ m s⁻¹']
  },
  {
    id: 'q9', level: 2, calc: false,
    prompt: 'A block of mass $2$ kg is released from rest and slides down a rough slope, descending a vertical height of $5$ m. The work done against friction is $36$ J. Find the speed of the block at the bottom. Take $g = 10$ m s⁻².',
    answer: {type: 'number', value: 8, unit: MS},
    hint: 'Potential energy lost = kinetic energy gained + work done against friction.',
    solution: ['PE lost $= 2 \\times 10 \\times 5 = 100$ J', 'KE gained $= 100 - 36 = 64$ J', '$\\tfrac12 \\times 2 \\times v^2 = 64$, so $v^2 = 64$ and $v = 8$ m s⁻¹']
  },
  {
    id: 'q10', level: 2, calc: false,
    prompt: 'A particle of mass $0.8$ kg slides across rough horizontal ground. Its speed is $5$ m s⁻¹, and it comes to rest after travelling $4$ m. Find the constant frictional force acting on it.',
    answer: {type: 'number', value: 2.5, unit: 'N'},
    hint: 'All of its kinetic energy is used up doing work against friction, and that work is force × distance.',
    solution: ['KE lost $= \\tfrac12 \\times 0.8 \\times 5^2 = 10$ J', 'Work against friction: $F \\times 4 = 10$', '$F = 2.5$ N']
  },
  {
    id: 'q13', level: 2, calc: true,
    prompt: 'A block of mass $2$ kg slides $8$ m down a line of greatest slope of a smooth plane inclined at $30^\\circ$ to the horizontal. Find the loss in its gravitational potential energy. Take $g = 10$ m s⁻².',
    figure: slopeFig({deg: 30, angle: '$30^\\circ$', along: '$8$ m'}),
    answer: {type: 'mcq', choices: ['$80$ J', '$160$ J', '$139$ J', '$16$ J'], correct: 0,
      why: {1: '$160$ J uses $8$ m as the height. The block moves $8$ m **along** the slope; its vertical drop is only $8\\sin 30^\\circ = 4$ m.',
        2: 'You used $8\\cos 30^\\circ$, which is the horizontal distance moved. The vertical drop is the side opposite the angle: $8\\sin 30^\\circ$.',
        3: '$16$ J is $2 \\times 8$: it leaves out $g$ and uses the slope distance. Potential energy is $mgh$, with $h$ vertical.'}},
    hint: 'Potential energy depends on the vertical height, not the distance along the slope.',
    solution: ['Vertical drop: $h = 8\\sin 30^\\circ = 4$ m', 'PE lost $= mgh = 2 \\times 10 \\times 4 = 80$ J']
  },
  {
    id: 'q14', level: 3, calc: true,
    prompt: 'A car of mass $1500$ kg travels up a straight hill inclined at an angle $\\alpha$ to the horizontal, where $\\sin\\alpha = 0.08$. The resistance to motion is $450$ N and the engine works at a constant power of $36$ kW. Find the acceleration of the car at the instant when its speed is $16$ m s⁻¹. Take $g = 10$ m s⁻².',
    figure: hillFig({R: '$450$ N', W: '$1500g$'}),
    answer: {type: 'number', value: 0.4, unit: MS2},
    hint: 'Find the driving force from $P = Fv$ first. Then resolve along the slope: the weight has a component down the slope.',
    solution: ['$D = \\dfrac{36\\,000}{16} = 2250$ N', 'Weight component down the slope: $1500 \\times 10 \\times 0.08 = 1200$ N',
      '$2250 - 450 - 1200 = 1500a$', '$a = \\dfrac{600}{1500} = 0.4$ m s⁻²']
  },
  {
    id: 'q15', level: 3, calc: true,
    prompt: 'A lorry of mass $8000$ kg moves up a straight hill inclined at an angle $\\alpha$ to the horizontal, where $\\sin\\alpha = \\tfrac{1}{40}$. The resistance to motion is $1000$ N and the maximum power of the engine is $75$ kW. Find the greatest steady speed of the lorry up the hill. Take $g = 10$ m s⁻².',
    answer: {type: 'number', value: 25, unit: MS},
    hint: 'At the greatest steady speed the acceleration is zero: the driving force balances the resistance and the weight component together.',
    solution: ['Weight component down the slope: $8000 \\times 10 \\times \\tfrac{1}{40} = 2000$ N', 'Steady speed: $D = 1000 + 2000 = 3000$ N',
      '$v = \\dfrac{P}{D} = \\dfrac{75\\,000}{3000} = 25$ m s⁻¹']
  },
  {
    id: 'q16', level: 3, calc: true,
    prompt: 'A particle of mass $3$ kg is projected with speed $10$ m s⁻¹ up a line of greatest slope of a rough plane inclined at $30^\\circ$ to the horizontal. The frictional force on the particle is $9$ N. Use an energy method to find the distance the particle travels up the plane before it comes to rest. Take $g = 10$ m s⁻².',
    figure: slopeFig({deg: 30, angle: '$30^\\circ$', arrow: '$10$ m s$^{-1}$'}),
    answer: {type: 'number', value: 6.25, unit: 'm'},
    hint: 'Call the distance $d$ m. The kinetic energy lost becomes potential energy gained plus work done against friction: write both in terms of $d$.',
    solution: ['KE lost $= \\tfrac12 \\times 3 \\times 10^2 = 150$ J', 'Height gained $= d\\sin 30^\\circ = 0.5d$, so PE gained $= 3 \\times 10 \\times 0.5d = 15d$',
      'Work against friction $= 9d$', '$150 = 15d + 9d = 24d$, so $d = 6.25$ m']
  },
  {
    id: 'q17', level: 3, calc: true,
    prompt: 'A car of mass $1000$ kg accelerates along a straight horizontal road from $10$ m s⁻¹ to $20$ m s⁻¹ over a distance of $500$ m. The resistance to motion is constant at $400$ N. Find the work done by the car’s driving force, in kJ.',
    answer: {type: 'number', value: 350, unit: 'kJ'},
    hint: 'Work done by the driving force = gain in kinetic energy + work done against the resistance.',
    solution: ['KE gained $= \\tfrac12 \\times 1000 \\times (20^2 - 10^2) = 150\\,000$ J', 'Work against resistance $= 400 \\times 500 = 200\\,000$ J',
      'Work by the driving force $= 150\\,000 + 200\\,000 = 350\\,000$ J $= 350$ kJ']
  },
  {
    id: 'q18', level: 3, calc: false,
    prompt: 'A child of mass $25$ kg starts from rest at the top of a curved slide whose bottom is $3$ m vertically below its top. The child reaches the bottom with speed $6$ m s⁻¹. Find the work done against resistance during the descent. Take $g = 10$ m s⁻².',
    figure: slideFig('$3$ m'),
    answer: {type: 'number', value: 300, unit: 'J'},
    hint: 'Compare the potential energy lost with the kinetic energy gained. The difference went into work against resistance.',
    solution: ['PE lost $= 25 \\times 10 \\times 3 = 750$ J', 'KE gained $= \\tfrac12 \\times 25 \\times 6^2 = 450$ J', 'Work against resistance $= 750 - 450 = 300$ J']
  }
];

const gWork = {
  // Work done by a constant force, along the motion or at an angle to it
  id: 'g-work', level: 1,
  make(r) {
    const ctx = r.pick(['along', 'sledge', 'suitcase', 'crate', 'trolley']), d = r.int(3, 20);
    const deg = ctx === 'along' ? 0 : r.pick([20, 25, 30, 35, 40, 45, 50, 60]);
    const F = ctx === 'along' ? r.int(4, 40) : deg === 60 ? 2 * r.int(5, 30) : r.int(8, 60);
    const exact = deg === 0 || deg === 60, rnd = exact ? '' : SF;
    const W = deg === 0 ? F * d : deg === 60 ? F * d / 2 : F * d * cosD(deg);
    const prompt = {
      along: `A constant force of $${F}$ N acts on a particle in the direction of its motion. The particle moves $${d}$ m. Find the work done by the force.`,
      sledge: `A sledge is pulled $${d}$ m across level snow by a rope inclined at $${deg}^\\circ$ to the horizontal. The tension in the rope is $${F}$ N. Find the work done by the tension${rnd}.`,
      suitcase: `A suitcase is pulled $${d}$ m along a level floor by its handle, which makes an angle of $${deg}^\\circ$ with the floor. The force in the handle is $${F}$ N. Find the work done by this force${rnd}.`,
      crate: `A force of $${F}$ N, acting at $${deg}^\\circ$ above the horizontal, drags a crate $${d}$ m across horizontal ground. Find the work done by the force${rnd}.`,
      trolley: `A shopper pushes a trolley $${d}$ m along a level aisle with a force of $${F}$ N directed at $${deg}^\\circ$ below the horizontal. Find the work done by this force${rnd}.`
    }[ctx];
    const lead = `$W = Fd\\cos\\theta = ${F} \\times ${d} \\times \\cos ${deg}^\\circ$`;
    return {
      level: 1, calc: !exact, prompt,
      ...(['sledge', 'suitcase', 'crate'].includes(ctx) ? {figure: pullFig(deg, `$${F}$ N`, `$${d}$ m`)} : {}),
      answer: {type: 'number', value: W, ...(exact ? {} : {sf: 3}), unit: 'J'},
      hint: deg === 0 ? 'The force acts in the direction of motion, so all of it does work: force × distance.'
        : 'Only the component of the force along the motion does work: use $W = Fd\\cos\\theta$.',
      solution: deg === 0 ? ['The force acts along the motion, so $\\theta = 0^\\circ$ and $\\cos 0^\\circ = 1$.', `$W = Fd = ${F} \\times ${d} = ${num(W)}$ J`]
        : deg === 60 ? [lead, `$= ${F * d} \\times 0.5 = ${num(W)}$ J`]
          : [lead, `$= ${F * d} \\times ${calc(cosD(deg), 4)} = ${calc(W, 2)}$`, `$W \\approx ${sf3(W)}$ J (3 s.f.)`]
    };
  }
};

const gKePe = {
  // Kinetic energy, a change in kinetic energy, or a change in potential energy
  id: 'g-ke-pe', level: 1,
  make(r) {
    const kind = r.pick(['ke', 'ke', 'dke', 'dke', 'pe']);
    if (kind === 'ke') {
      const car = r.chance(0.4), m = car ? r.pick([800, 1000, 1200, 1600]) : r.pick([2, 3, 4, 5, 6, 8]);
      const v = car ? r.pick([10, 12, 15, 20, 25, 30]) : r.int(2, 12), K = m * v * v / 2;
      return {
        level: 1, calc: false,
        prompt: car ? `A car of mass $${num(m)}$ kg is travelling at $${v}$ ${MS}. Find its kinetic energy, in kJ.`
          : `A particle of mass $${m}$ kg is moving with speed $${v}$ ${MS}. Find its kinetic energy.`,
        answer: {type: 'number', value: car ? K / 1000 : K, unit: car ? 'kJ' : 'J'},
        hint: 'Kinetic energy is $\\tfrac12 mv^2$. Square the speed before you multiply.',
        solution: [`$KE = \\tfrac12 mv^2 = \\tfrac12 \\times ${num(m)} \\times ${v}^2$`, `$= \\tfrac12 \\times ${num(m)} \\times ${v * v} = ${num(K)}$ J`,
          ...(car ? [`$= ${num(K / 1000)}$ kJ`] : [])]
      };
    }
    if (kind === 'dke') {
      const m = r.pick([2, 3, 4, 5, 6, 10, 0.5]), u = r.int(1, 8), v = u + r.int(2, 6), up = r.chance(0.5);
      const K1 = m * u * u / 2, K2 = m * v * v / 2;
      return {
        level: 1, calc: false,
        prompt: up ? `A trolley of mass $${m}$ kg speeds up from $${u}$ ${MS} to $${v}$ ${MS}. Find the increase in its kinetic energy.`
          : `A ball of mass $${m}$ kg slows down from $${v}$ ${MS} to $${u}$ ${MS}. Find the loss in its kinetic energy.`,
        answer: {type: 'number', value: K2 - K1, unit: 'J'},
        hint: 'Work out the kinetic energy at each speed, then subtract. Squaring the change in speed gives the wrong answer.',
        solution: [`At $${u}$ ${MS}: $\\tfrac12 \\times ${m} \\times ${u}^2 = ${num(K1)}$ J`, `At $${v}$ ${MS}: $\\tfrac12 \\times ${m} \\times ${v}^2 = ${num(K2)}$ J`,
          `${up ? 'Increase' : 'Loss'} $= ${num(K2)} - ${num(K1)} = ${num(K2 - K1)}$ J`]
      };
    }
    const crane = r.chance(0.5), m = crane ? 50 * r.int(1, 10) : r.pick([0.2, 0.3, 0.4, 0.5, 0.6]);
    const h = crane ? r.int(2, 25) : r.int(2, 20), E = roundTo(m * 10 * h, 6);
    return {
      level: 1, calc: false,
      prompt: crane ? `A crane lifts a crate of mass $${m}$ kg vertically through $${h}$ m. Find the gain in the crate’s gravitational potential energy. ${G10}`
        : `A ball of mass $${m}$ kg is thrown vertically upwards and rises $${h}$ m before it stops. Find its gain in gravitational potential energy. ${G10}`,
      answer: {type: 'number', value: E, unit: 'J'},
      hint: 'Gravitational potential energy gained is $mgh$, with $h$ measured vertically.',
      solution: [`$mgh = ${m} \\times 10 \\times ${h}$`, `$= ${num(E)}$ J`]
    };
  }
};

const gPower = {
  // Power: average power of a crane, or the driving force from P = Fv
  id: 'g-power', level: 1,
  make(r) {
    if (r.chance(0.5)) {
      const m = 50 * r.int(2, 20), h = r.int(4, 30), W = m * 10 * h;
      const t = r.pick([5, 6, 8, 10, 12, 15, 16, 20, 24, 25, 30, 40].filter(x => (W / x) % 10 === 0)), P = W / t;
      return {
        level: 1, calc: false,
        prompt: `A crane lifts a load of mass $${m}$ kg at constant speed through a vertical height of $${h}$ m in $${t}$ seconds. Find the average power of the crane. ${G10}`,
        answer: {type: 'number', value: P, unit: 'W'},
        hint: 'At constant speed, the work done by the crane is the load’s gain in potential energy. Then divide by the time.',
        solution: [`Work done $= mgh = ${m} \\times 10 \\times ${h} = ${num(W)}$ J`, `$P = \\dfrac{${num(W)}}{${t}} = ${num(P)}$ W`]
      };
    }
    const Pk = r.pick([12, 15, 18, 20, 24, 30, 36, 40, 45, 48, 60]), veh = r.pick(['car', 'van', 'lorry']);
    const v = r.pick([8, 10, 12, 15, 16, 20, 24, 25, 30].filter(x => (Pk * 1000) % x === 0)), D = Pk * 1000 / v;
    return {
      level: 1, calc: false,
      prompt: `A ${veh}’s engine works at a constant power of $${Pk}$ kW. Find the driving force on the ${veh} at the instant when its speed is $${v}$ ${MS}.`,
      answer: {type: 'number', value: D, unit: 'N'},
      hint: 'Use $P = Fv$, with the power in watts.',
      solution: [`$${Pk}$ kW $= ${num(Pk * 1000)}$ W`, `$D = \\dfrac{P}{v} = \\dfrac{${num(Pk * 1000)}}{${v}} = ${num(D)}$ N`]
    };
  }
};

const gConserve = {
  // Conservation of energy on a smooth path (the mass cancels): find a speed or a height
  id: 'g-conserve', level: 2,
  make(r) {
    const ctx = r.pick(['slide', 'skate', 'stone', 'height']);
    const u = ctx === 'slide' ? 0 : ctx === 'height' ? r.pick([0, 0, 1, 2, 3, 4]) : r.int(1, 5);
    const exact = ctx === 'height' || r.chance(0.5);
    let v, h, v2;
    if (exact) {
      const vs = [];
      for (let w = u + 2; w <= 14; w += 2) { const hh = (w * w - u * u) / 20; if (hh >= 1 && hh <= 10) vs.push(w); }
      v = r.pick(vs); h = roundTo((v * v - u * u) / 20, 6); v2 = v * v;
    } else {
      h = r.int(2, 12);
      while (isSq(u * u + 20 * h)) h++;
      v2 = u * u + 20 * h; v = Math.sqrt(v2);
    }
    const m = {slide: r.int(20, 45), skate: r.int(45, 75), stone: r.pick([0.1, 0.2, 0.3, 0.4, 0.5]), height: r.pick([0.5, 2, 3, 4, 5])}[ctx];
    const rnd = exact ? '' : SF, H = num(h);
    const prompt = {
      slide: `A child of mass $${m}$ kg slides from rest down a smooth curved slide. The bottom of the slide is $${H}$ m vertically below the top. Find the child’s speed at the bottom${rnd}. ${G10}`,
      skate: `A skateboarder of mass $${m}$ kg is moving at $${u}$ ${MS} at the top of a smooth curved ramp. The bottom of the ramp is $${H}$ m vertically below the top. Find the skateboarder’s speed at the bottom${rnd}. ${G10}`,
      stone: `A stone of mass $${m}$ kg is thrown from the top of a cliff $${H}$ m above the sea, with speed $${u}$ ${MS}. Air resistance can be ignored. Use an energy method to find the speed with which the stone hits the sea${rnd}. ${G10}`,
      height: u === 0
        ? `A particle of mass $${m}$ kg is released from rest on a smooth curved track and slides down it until its speed is $${v}$ ${MS}. Find the vertical height through which it has descended. ${G10}`
        : `A particle of mass $${m}$ kg slides down a smooth curved track. Its speed increases from $${u}$ ${MS} to $${v}$ ${MS}. Find the vertical height through which it has descended. ${G10}`
    }[ctx];
    const kePart = u === 0 ? '' : ` - \\tfrac12 \\times ${m} \\times ${u}^2`;
    const eq = `$${m} \\times 10 \\times ${ctx === 'height' ? 'h' : H} = \\tfrac12 \\times ${m} \\times ${ctx === 'height' ? `${v}^2` : 'v^2'}${kePart}$`;
    return {
      level: 2, calc: !exact, prompt,
      ...(ctx === 'slide' ? {figure: slideFig(`$${H}$ m`)} : {}),
      answer: ctx === 'height' ? {type: 'number', value: h, unit: 'm'} : {type: 'number', value: v, ...(exact ? {} : {sf: 3}), unit: MS},
      hint: ctx === 'stone' ? 'Only gravity does work, so potential energy lost = kinetic energy gained, whichever direction the stone is thrown in.'
        : 'The surface is smooth, so only gravity does work: potential energy lost = kinetic energy gained. The mass cancels.',
      solution: ctx === 'height'
        ? ['Smooth track, so PE lost = KE gained:', eq, `The mass cancels: $h = \\dfrac{${v}^2${u ? ` - ${u}^2` : ''}}{2 \\times 10} = \\dfrac{${v * v - u * u}}{20} = ${H}$ m`]
        : [ctx === 'stone' ? 'Only gravity does work, so PE lost = KE gained:' : 'Smooth surface, so PE lost = KE gained:', eq,
          `The mass cancels: $v^2 = ${u ? `${u}^2 + ` : ''}2 \\times 10 \\times ${H} = ${num(v2)}$`,
          exact ? `$v = ${v}$ m s⁻¹` : `$v = \\sqrt{${num(v2)}} = ${calc(v)} \\approx ${sf3(v)}$ m s⁻¹`]
    };
  }
};

const gFriction = {
  // Work–energy with friction or resistance: speed down a rough slope, or work against resistance on a slide
  id: 'g-friction', level: 2,
  make(r) {
    if (r.pick(['slope', 'slope', 'slide']) === 'slope') {
      const pl = r.pick(PLANES.slice(0, 3)), m = r.pick([2, 4, 5, 10]), d = r.pick([4, 5, 6, 8, 10, 12, 15]);
      const maxF = Math.max(1, Math.floor(0.7 * m * 10 * pl.s));
      const minF = Math.min(maxF, Math.max(1, Math.ceil(0.3 * m * 10 * pl.s))); // friction at least 30% of the weight component
      let F = r.int(minF, maxF), v2 = 2 * d * (10 * pl.s - F / m);
      for (let i = 0; i < 60 && !isSq(v2); i++) { F = r.int(minF, maxF); v2 = 2 * d * (10 * pl.s - F / m); }
      const exact = isSq(v2), h = roundTo(d * pl.s, 6), PE = roundTo(m * 10 * h, 6), WF = F * d, K = roundTo(PE - WF, 6);
      v2 = roundTo(v2, 6);
      const v = Math.sqrt(v2);
      return {
        level: 2, calc: !exact,
        prompt: `A block of mass $${m}$ kg is released from rest on a rough plane ${pl.text}. It slides $${d}$ m down a line of greatest slope against a constant frictional force of $${F}$ N. Find its speed after sliding this distance${exact ? '' : SF}. ${G10}`,
        figure: slopeFig({deg: pl.deg, angle: pl.angle, along: `$${d}$ m`}),
        answer: {type: 'number', value: v, ...(exact ? {} : {sf: 3}), unit: MS},
        hint: 'Find the vertical drop first. Then potential energy lost = kinetic energy gained + work done against friction.',
        solution: [`Vertical drop: $h = ${d} \\times ${pl.st} = ${num(h)}$ m`, `PE lost $= ${m} \\times 10 \\times ${num(h)} = ${num(PE)}$ J, and work against friction $= ${F} \\times ${d} = ${WF}$ J`,
          `KE gained $= ${num(PE)} - ${WF} = ${num(K)}$ J`,
          `$\\tfrac12 \\times ${m} \\times v^2 = ${num(K)}$, so $v^2 = ${num(v2)}$ and $v = ${exact ? num(v) : `${calc(v)} \\approx ${sf3(v)}`}$ m s⁻¹`]
      };
    }
    const m = 2 * r.int(10, 22), h = r.pick([2, 2.5, 3, 3.5, 4, 4.5, 5]);
    const v = r.int(Math.ceil(Math.sqrt(6 * h)), Math.floor(Math.sqrt(17 * h)));
    const PE = roundTo(m * 10 * h, 6), K = m * v * v / 2, WD = roundTo(PE - K, 6);
    return {
      level: 2, calc: false,
      prompt: `A child of mass $${m}$ kg slides from rest down a curved slide whose bottom is $${num(h)}$ m vertically below its top. The child reaches the bottom with speed $${v}$ ${MS}. Find the work done against resistance. ${G10}`,
      figure: slideFig(`$${num(h)}$ m`),
      answer: {type: 'number', value: WD, unit: 'J'},
      hint: 'Compare the potential energy lost with the kinetic energy gained. The difference went into work against resistance.',
      solution: [`PE lost $= ${m} \\times 10 \\times ${num(h)} = ${num(PE)}$ J`, `KE gained $= \\tfrac12 \\times ${m} \\times ${v}^2 = ${num(K)}$ J`,
        `Work against resistance $= ${num(PE)} - ${num(K)} = ${num(WD)}$ J`]
    };
  }
};

const gCar = {
  // A vehicle at power P on a hill: acceleration up or down, greatest steady speed, or the power for a steady speed
  id: 'g-car', level: 3,
  make(r) {
    const kind = r.pick(['up-a', 'up-a', 'down-a', 'up-vmax', 'up-power']);
    const vname = r.pick(['car', 'car', 'lorry']), V = VEH[vname];
    let m, sl, W, R, v, a, D, P, ok = false;
    for (let i = 0; i < 120 && !ok; i++) {
      m = r.pick(V.ms); sl = r.pick(SLOPES); W = roundTo(m * 10 * sl.s, 6); R = pickStep(r, V.R);
      if (!Number.isInteger(W)) continue;
      if (kind.endsWith('-a')) {
        a = r.pick(V.as); v = r.pick(V.vs);
        D = roundTo(m * a + R + (kind === 'up-a' ? W : -W), 6); P = D * v;
        ok = Number.isInteger(D) && D >= 200 && P % 100 === 0 && P <= V.Pmax;
      } else {
        v = r.pick(kind === 'up-vmax' ? V.vmax : V.vs); D = R + W; P = D * v;
        ok = P % 100 === 0 && P <= V.Pmax;
      }
    }
    if (!ok) { m = 1000; sl = SLOPES[0]; W = 500; R = 500; v = 20; a = 0.5; D = kind === 'down-a' ? 500 : kind === 'up-a' ? 1500 : 1000; P = D * v; }
    const kW = num(P / 1000), M = num(m), hill = `a straight hill ${incl(sl.t)}`, g = ` ${G10}`;
    const wLine = `Weight component along the slope: $${M} \\times 10 \\times ${sl.t} = ${num(W)}$ N`;
    let prompt, answer, hint, solution;
    if (kind.endsWith('-a')) {
      const up = kind === 'up-a';
      prompt = `A ${vname} of mass $${M}$ kg travels ${up ? 'up' : 'down'} ${hill}. The resistance to motion is $${num(R)}$ N and the engine works at a constant power of $${kW}$ kW. Find the acceleration of the ${vname} at the instant when its speed is $${v}$ ${MS}.${g}`;
      answer = {type: 'number', value: a, unit: MS2};
      hint = up ? 'Find the driving force from $P = Fv$ first, then use Newton’s second law along the direction of motion.'
        : 'Find the driving force from $P = Fv$. Going downhill, the weight component acts with the motion, not against it.';
      solution = [`Driving force: $D = \\dfrac{P}{v} = \\dfrac{${num(P)}}{${v}} = ${num(D)}$ N`, wLine + (up ? ', against the motion' : ', with the motion'),
        `Newton’s second law: $${num(D)}${up ? '' : ` + ${num(W)}`} - ${num(R)}${up ? ` - ${num(W)}` : ''} = ${M}a$`,
        `$a = \\dfrac{${num(m * a)}}{${M}} = ${num(a)}$ m s⁻²`];
    } else if (kind === 'up-vmax') {
      prompt = `A ${vname} of mass $${M}$ kg moves up ${hill}. The resistance to motion is $${num(R)}$ N and the maximum power of the engine is $${kW}$ kW. Find the greatest steady speed of the ${vname} up the hill.${g}`;
      answer = {type: 'number', value: v, unit: MS};
      hint = 'At the greatest steady speed the acceleration is zero: the driving force balances the resistance and the weight component together.';
      solution = [wLine, `At the greatest steady speed $a = 0$, so $D = ${num(R)} + ${num(W)} = ${num(D)}$ N`,
        `$v = \\dfrac{P}{D} = \\dfrac{${num(P)}}{${num(D)}} = ${v}$ m s⁻¹`];
    } else {
      prompt = `A ${vname} of mass $${M}$ kg moves up ${hill}, at a constant speed of $${v}$ ${MS}. The resistance to motion is $${num(R)}$ N. Find the power of the engine, in kW.${g}`;
      answer = {type: 'number', value: P / 1000, unit: 'kW'};
      hint = 'At constant speed there is no acceleration, so the driving force balances the resistance and the weight component. Then use $P = Fv$.';
      solution = [wLine, `Constant speed, so $D = ${num(R)} + ${num(W)} = ${num(D)}$ N`, `$P = Dv = ${num(D)} \\times ${v} = ${num(P)}$ W $= ${kW}$ kW`];
    }
    return {level: 3, calc: true, prompt, ...(kind.startsWith('up') ? {figure: hillFig({R: `$${num(R)}$ N`, W: `$${M}g$`})} : {}), answer, hint, solution};
  }
};

const gEnergy = {
  // Multi-step energy problems: projected up a rough plane until it stops, or the work done by a driving force
  id: 'g-energy', level: 3,
  make(r) {
    if (r.pick(['proj', 'proj', 'drive']) === 'proj') {
      const withMu = r.chance(0.5), pl = withMu ? r.pick(PLANES.slice(1)) : r.pick(PLANES.slice(0, 2));
      let m, u, F, mu, d;
      for (let i = 0; i < 40; i++) {
        m = r.pick([0.5, 1, 2, 2.5, 4, 5]); u = r.int(6, 14);
        if (withMu) { mu = r.pick([0.2, 0.25, 0.3, 0.4, 0.5]); F = roundTo(mu * m * 10 * pl.c, 6); } else F = r.int(1, Math.max(1, Math.round(m * 6)));
        d = (m * u * u / 2) / (m * 10 * pl.s + F);
        if (nice(d) && d >= 0.5) break;
      }
      const ok = nice(d), K = roundTo(m * u * u / 2, 6), kPE = roundTo(m * 10 * pl.s, 6), Rn = roundTo(m * 10 * pl.c, 6);
      const fric = withMu ? `The coefficient of friction between the particle and the plane is $${mu}$.` : `The frictional force on the particle is $${F}$ N.`;
      return {
        level: 3, calc: true,
        prompt: `A particle of mass $${m}$ kg is projected with speed $${u}$ ${MS} up a line of greatest slope of a rough plane ${pl.text}. ${fric} Use an energy method to find the distance the particle travels up the plane before it comes to rest${ok ? '' : SF}. ${G10}`,
        figure: slopeFig({deg: pl.deg, angle: pl.angle, arrow: `$${u}$ m s$^{-1}$`}),
        answer: {type: 'number', value: d, ...(ok ? {} : {sf: 3}), unit: 'm'},
        hint: withMu ? 'Find the friction from $F = \\mu R$, with $R = mg\\cos\\alpha$. Then KE lost = PE gained + work against friction, over a distance $d$.'
          : 'Call the distance $d$. The kinetic energy lost = potential energy gained + work done against friction: write both in terms of $d$.',
        solution: [...(withMu ? [`$\\cos\\alpha = ${pl.ct}$, so $R = ${m} \\times 10 \\times ${pl.ct} = ${num(Rn)}$ N and $F = ${mu} \\times ${num(Rn)} = ${num(F)}$ N`] : []),
          `KE lost $= \\tfrac12 \\times ${m} \\times ${u}^2 = ${num(K)}$ J`,
          `Up a distance $d$: PE gained $= ${m} \\times 10 \\times ${pl.st} \\times d = ${dTerm(kPE)}$, work against friction $= ${dTerm(F)}$`,
          `$${num(K)} = ${dTerm(roundTo(kPE + F, 6))}$, so $d = ${ok ? num(d) : `${calc(d)} \\approx ${sf3(d)}`}$ m`]
      };
    }
    const m = r.pick([800, 1000, 1200, 1600]), u = r.pick([5, 8, 10, 12, 15]), v = u + r.pick([5, 8, 10]);
    const x = r.pick([100, 150, 200, 250, 400, 500]), R = 50 * r.int(4, 16), up = r.chance(0.4);
    const sl = r.pick(SLOPES.filter(s => Number.isInteger(roundTo(m * 10 * x * s.s, 6))));
    const K = m * (v * v - u * u) / 2, PE = up ? roundTo(m * 10 * x * sl.s, 6) : 0, WR = R * x, WD = K + PE + WR;
    return {
      level: 3, calc: true,
      prompt: `A car of mass $${num(m)}$ kg accelerates from $${u}$ ${MS} to $${v}$ ${MS} while travelling $${x}$ m ${up ? `up a straight hill ${incl(sl.t)}` : 'along a straight horizontal road'}. The resistance to motion is constant at $${R}$ N. Find the work done by the car’s driving force, in kJ.${up ? ` ${G10}` : ''}`,
      answer: {type: 'number', value: WD / 1000, unit: 'kJ'},
      hint: up ? 'Work done by the driving force = KE gained + PE gained + work done against the resistance. The height gained is $x\\sin\\alpha$.'
        : 'Work done by the driving force = gain in kinetic energy + work done against the resistance.',
      solution: [`KE gained $= \\tfrac12 \\times ${num(m)} \\times (${v}^2 - ${u}^2) = ${num(K)}$ J`,
        ...(up ? [`PE gained $= ${num(m)} \\times 10 \\times ${x} \\times ${sl.t} = ${num(PE)}$ J`] : []),
        `Work against resistance $= ${R} \\times ${x} = ${num(WR)}$ J`, `Work by the driving force $= ${num(WD)}$ J $= ${num(WD / 1000)}$ kJ`]
    };
  }
};

const scenes = [{
  chapter: 'The big idea', layout: 'split', figure: {view: [-2.2, 6.6, -0.8, 5.1], equal: true},
  beats: [
    {say: 'A child slides from rest down a smooth curved slide, three point two metres high. How fast is she going at the bottom?',
      do: [{title: 'Energy, work and power'}, {text: 'A smooth curved slide drops $3.2$ m. How fast is the child going at the bottom?'},
        {draw: slideItems('$3.2$ m', 5.5, 4.4)}, {draw: {point: [0, 4.4], color: 'yellow'}}]},
    {say: 'The slope keeps changing, so the acceleration is not constant: suvat cannot help.',
      do: [{text: 'The acceleration keeps changing, so **suvat fails**.', tone: 'warn'}]},
    {say: 'But energy only cares about the start and the end.',
      do: [{text: 'Energy only cares about the **start** and the **end**.', tone: 'accent'},
        {draw: {point: [5.5, 0], color: 'pink', label: '$v = ?$', anchor: 'n'}}]}
  ]
}, {
  chapter: 'Work done', layout: 'figure', figure: {view: [-2.9, 13, -1.6, 3.2], equal: true},
  beats: [
    {say: 'When a force moves an object, it does work. Here a rope pulls a box a distance d.',
      do: [{title: 'Work done by a force'},
        {draw: [{seg: [[-2.6, 0], [12.6, 0]], color: 'white'}, {rect: [[0, 0], 1.6, 1.1], color: 'blue', fill: true},
          {rect: [[9, 0], 1.6, 1.1], color: 'muted', dashed: true}, {vector: [[2.4, -0.7], [9.8, -0.7]], color: 'white', label: '$d$', anchor: 's'}]},
        {draw: {vector: [PA, PTIP], id: 'F', color: 'orange', label: '$F$', labelAt: 1, anchor: 'ne'}}]},
    {say: 'Only the part of the force along the motion does work: F cos theta.',
      do: [{draw: [{vector: [PA, PREF], id: 'Fc', color: 'green', label: '$F\\cos\\theta$', labelAt: 1, anchor: 'e'},
        {angle: [PREF, PA, PTIP], color: 'yellow'}, {label: pt(PA, 17.5, 1.25), text: '$\\theta$', color: 'yellow'}]},
        {math: '\\cgreen{F\\cos\\theta} \\text{ along the motion}', id: 'c'}]},
    {say: 'So work done is force times distance times cos theta, in joules.',
      do: [{math: 'W = Fd\\cos\\theta', id: 'w', note: 'in joules, J'}, {box: 'w'}]},
    {say: 'Twenty newtons at sixty degrees over five metres: twenty times five times a half, fifty joules.',
      do: [{math: 'W = 20 \\times 5 \\times \\cos 60^\\circ = 50 \\text{ J}', id: 'ex'}]},
    {say: 'The weight and the normal reaction are at right angles to the motion. Cos ninety is zero, so they do no work.',
      do: [{draw: [{vector: [[0.8, 0.55], [0.8, -0.6]], color: 'white', label: '$mg$', labelAt: 1, anchor: 'w'},
        {vector: [[0.8, 0.55], [0.8, 2.0]], color: 'white', label: '$R$', labelAt: 1, anchor: 'n'}]},
        {math: '\\cos 90^\\circ = 0', id: 'z', note: 'no work done'}]},
    {say: 'Friction opposes the motion. Work done against friction is friction times distance.',
      do: [{draw: {vector: [[0, 0.3], [-1.5, 0.3]], color: 'pink', label: 'friction', labelAt: 1, anchor: 'n'}},
        {math: '\\text{work against friction} = \\text{friction} \\times d', id: 'wf'}]}
  ]
}, {
  chapter: 'Two kinds of energy', layout: 'split', figure: {view: [-0.9, 6.9, -0.7, 6.4], equal: true},
  beats: [
    {say: 'A moving object has kinetic energy: a half m v squared, also in joules.',
      do: [{title: 'Kinetic and potential energy'}, {math: 'KE = \\tfrac12 mv^2', id: 'ke'}, {box: 'ke'},
        {draw: [{seg: [[0, 4.8], [6.4, 4.8]], color: 'white'}, {rect: [[0.4, 4.8], 1.3, 0.9], color: 'blue', fill: true, label: '$m$'},
          {vector: [[1.9, 5.25], [3.9, 5.25]], color: 'yellow', label: '$v$', anchor: 'n'}]}]},
    {say: 'Four kilograms at five metres per second: a half, times four, times twenty five, is fifty joules.',
      do: [{math: '\\tfrac12 \\times 4 \\times 5^2 = 50 \\text{ J}', id: 'k1'}]},
    {say: 'Raise a mass through a height h, and it gains potential energy m g h. We take g as ten.',
      do: [{math: '\\Delta PE = mgh', id: 'pe', note: '$g = 10$ m s$^{-2}$'}, {box: 'pe'},
        {draw: [{poly: [[0, 0], [4.8, 0], [4.8, 3.6]], color: 'white'}, {poly: S3.block, color: 'blue', fill: true}]},
        {draw: {label: [4.8, 1.8], text: '$h$', id: 'hl', anchor: 'e', color: 'pink'}}]},
    {say: 'Careful: h is vertical. This block moves five metres along the slope, but rises only three.',
      do: [{fade: 'hl'}, {draw: [{seg: [[4.8, 0], [4.8, 3.6]], color: 'pink'}, {label: [4.8, 1.8], text: '$3$ m', anchor: 'e', color: 'pink'},
        {label: [2.4, 1.8], text: '$5$ m', anchor: 'nw'}]}]},
    {say: 'Your turn. A two kilogram block is pushed up this slope. Find its gain in potential energy.',
      do: [{clear: 'board'}, {text: 'A $2$ kg block is pushed $5$ m up the slope, rising $3$ m.'},
        {try: 'Find its gain in potential energy.', seconds: 7}]},
    {say: 'Use the vertical height, three metres. Two times ten times three is sixty joules.',
      do: [{answer: '$mgh = 2 \\times 10 \\times 3 = 60$ J'}]}
  ]
}, {
  chapter: 'Conservation of energy', layout: 'split', figure: {view: [-1.8, 7.1, -0.9, 5.0], equal: true},
  beats: [
    {say: 'Back to the slide. It is smooth, and the normal reaction is at right angles to the motion, so it does no work.',
      do: [{title: 'Conservation of energy'}, {text: 'Smooth slide: $R$ is at $90^\\circ$ to the motion, so it does **no work**.'},
        {draw: slideItems('$3.2$ m', 4, 4.4)},
        {draw: [{seg: [mid(TAN, -0.9), mid(TAN, 0.9)], color: 'muted', dashed: true}, {point: MID, color: 'yellow'},
          {vector: [MID, mid(NRM, 1.3)], color: 'green', label: '$R$', labelAt: 1, anchor: 'ne'},
          {angle: [mid(TAN, 0.5), MID, mid(NRM, 0.5)], right: true, color: 'white'}]}]},
    {say: 'At the top, the child has potential energy, but no kinetic energy.',
      do: [{draw: {point: [0, 4.4], id: 'top', color: 'yellow'}},
        {draw: [{rect: [[4.9, 0], 0.7, 4.4], id: 'pe', color: 'pink', fill: true}, {rect: [[6.0, 0], 0.7, 0.02], id: 'ke', color: 'green', fill: true},
          {label: [5.25, -0.05], text: 'PE', anchor: 's', color: 'pink'}, {label: [6.35, -0.05], text: 'KE', anchor: 's', color: 'green'}]}]},
    {say: 'Sliding down, potential energy turns into kinetic energy. None is lost.',
      do: [{animate: {id: 'pe', to: {rect: [[4.9, 0], 0.7, 0.02]}, dur: 2.2}}, {animate: {id: 'ke', to: {rect: [[6.0, 0], 0.7, 4.4]}, dur: 2.2}, at: 0},
        {math: '\\cpink{\\text{PE lost}} = \\cgreen{\\text{KE gained}}', id: 'cons'}]},
    {say: 'So m g h equals a half m v squared. The mass cancels: v squared is two g h.',
      do: [{fade: 'top'}, {draw: {point: [4, 0], color: 'yellow'}},
        {math: '\\cpink{mgh} = \\cgreen{\\tfrac12 mv^2}', id: 'e1'}, {math: 'v^2 = 2gh', id: 'e2', note: 'the mass cancels'}]},
    {say: 'Two times ten times three point two is sixty four, so v is eight metres per second, whatever the shape.',
      do: [{math: 'v^2 = 2 \\times 10 \\times 3.2 = 64', id: 'e3'}, {math: 'v = 8 \\text{ m s}^{-1}', id: 'ans'}, {box: 'ans'},
        {draw: {label: [3.0, -0.05], text: '$8$ m s$^{-1}$', anchor: 's', color: 'yellow'}}]}
  ]
}, {
  chapter: 'Adding friction', layout: 'split', figure: {view: [-0.8, 7.7, -0.7, 4.3], equal: true},
  beats: [
    {say: 'Now add friction. A two kilogram block slides from rest, eight metres down a rough thirty degree slope. Friction is two newtons.',
      do: [{title: 'The work–energy principle'}, {text: 'From rest: $2$ kg, $8$ m down the slope, friction $2$ N.', id: 'giv'},
        {draw: [...slopeBase(S5, '$30^\\circ$'), {label: S5.at(5.6), text: '$8$ m', anchor: 'se'}]},
        {draw: {vector: [S5.at(4.1, 0.45), S5.at(5.5, 0.45)], color: 'pink', label: '$2$ N', labelAt: 1, anchor: 'nw'}}]},
    {say: 'Now potential energy lost equals kinetic energy gained, plus work done against friction.',
      do: [{math: '\\text{PE lost} = \\text{KE gained} + \\text{WD}', id: 'rule', note: 'WD against friction'}, {box: 'rule'}]},
    {say: 'The height is eight sine thirty: four metres, not eight.',
      do: [{math: 'h = 8\\sin 30^\\circ = 4 \\text{ m}', id: 'h', note: 'vertical'},
        {draw: [{seg: [[6.4, 0], [6.4, S5.H]], color: 'pink'}, {label: [6.4, r3(S5.H / 2)], text: '$4$ m', anchor: 'e', color: 'pink'}]}]},
    {say: 'Potential energy lost: two times ten times four, eighty joules. Work against friction: two times eight, sixteen.',
      do: [{fade: 'giv'}, {math: '\\text{PE lost} = 2 \\times 10 \\times 4 = 80 \\text{ J}', id: 'p'}, {math: '\\text{WD} = 2 \\times 8 = 16 \\text{ J}', id: 'wd'}]},
    {say: 'So the kinetic energy gained is sixty four joules. Then v squared is sixty four, and v is eight metres per second.',
      do: [{fade: 'h'}, {math: '\\tfrac12 \\times 2 \\times v^2 = 80 - 16 = 64', id: 'k'}, {math: 'v = 8 \\text{ m s}^{-1}', id: 'ans'}, {box: 'ans'}]},
    {say: 'A common slip: using eight metres as the height doubles the potential energy, to one hundred and sixty joules.',
      do: [{math: '2 \\times 10 \\times 8 = 160 \\text{ J}', id: 'wr', note: 'wrong: $8$ m is along the slope'}, {strike: 'wr'}]}
  ]
}, {
  chapter: 'Power', layout: 'split', figure: {view: [-0.8, 7.9, -0.7, 3.4], equal: true},
  beats: [
    {say: 'Power is the rate of doing work: work divided by time, in watts. A kilowatt is a thousand watts.',
      do: [{title: 'Power'}, {math: 'P = \\dfrac{W}{t}', id: 'pw', note: '$1$ kW $= 1000$ W'}, {draw: CAR}]},
    {say: 'A force moving at speed v does F v joules of work each second. So power is force times velocity.',
      do: [{math: 'P = Fv', id: 'pfv'}, {box: 'pfv'},
        {draw: [{vector: [[2.6, 2.6], [4.4, 2.6]], color: 'yellow', label: '$v$', anchor: 'n'},
          {vector: [[5, 0.85], [6.9, 0.85]], color: 'orange', label: '$D$', labelAt: 1, anchor: 'n'}]}]},
    {say: 'So a car’s driving force is power divided by speed. The faster it goes, the smaller it gets.',
      do: [{math: 'D = \\dfrac{P}{v}', id: 'd', note: 'driving force'}, {box: 'd'}]},
    {say: 'At top speed there is no acceleration, so the driving force equals the resistance.',
      do: [{draw: {vector: [[2, 0.85], [0.1, 0.85]], color: 'pink', label: '$R$', labelAt: 1, anchor: 'n'}},
        {math: 'D = R', id: 'dr', note: 'at top speed, $a = 0$'}]},
    {say: 'Your turn. Maximum power twenty kilowatts, resistance eight hundred newtons. Find the top speed on a level road.',
      do: [{clear: 'board'}, {text: 'Maximum power $20$ kW, resistance $800$ N, level road.'},
        {try: 'Find the top speed.', seconds: 8}]},
    {say: 'The driving force is eight hundred newtons, so the speed is twenty thousand over eight hundred: twenty five metres per second.',
      do: [{answer: '$D = 800$ N, so $v = \\dfrac{20\\,000}{800} = 25 \\text{ m s}^{-1}$'}]}
  ]
}, {
  chapter: 'Exam-style', layout: 'split', figure: {view: [-0.8, 6.5, -0.4, 4.6], equal: true},
  beats: [
    {say: 'Exam style. A one thousand kilogram car climbs a hill where sine alpha is nought point nought five. The resistance is seven hundred newtons.',
      do: [{title: 'Exam-style: up a hill'}, {text: 'Car $1000$ kg, $\\sin\\alpha = 0.05$, resistance $700$ N.', id: 'g1'},
        {draw: HX.base}, {draw: [HX.R, HX.W]}]},
    {say: 'The engine works at eighteen kilowatts. Find the acceleration when the speed is twelve metres per second.',
      do: [{text: 'Power $18$ kW. Find $a$ when $v = 12 \\text{ m s}^{-1}$.'}, {draw: HX.D}]},
    {say: 'Step one, the driving force: eighteen thousand over twelve is fifteen hundred newtons.',
      do: [{math: 'D = \\dfrac{18\\,000}{12} = 1500 \\text{ N}', id: 's1'}]},
    {say: 'Step two, the weight component down the slope: one thousand times ten times nought point nought five, five hundred newtons.',
      do: [{math: '1000 \\times 10 \\times 0.05 = 500 \\text{ N}', id: 's2', note: 'down the slope'}]},
    {say: 'Step three, Newton’s second law up the slope: fifteen hundred minus seven hundred minus five hundred equals one thousand a.',
      do: [{math: '1500 - 700 - 500 = 1000a', id: 's3'}]},
    {say: 'So the acceleration is nought point three metres per second squared.',
      do: [{fade: 'g1'}, {math: 'a = 0.3 \\text{ m s}^{-2}', id: 'ans'}, {box: 'ans'}]},
    {say: 'Watch out: fifteen hundred is the driving force, not the resultant. Dividing it by the mass gives one point five: wrong.',
      do: [{math: 'a = 1500 \\div 1000 = 1.5', id: 'wr', note: 'wrong: forgot $R$ and the slope'}, {strike: 'wr'}]}
  ]
}, {
  chapter: 'Recap', layout: 'split', figure: {view: [-0.6, 6.6, -0.9, 4.6], equal: true},
  beats: [
    {say: 'To recap. Energy is never lost: potential energy lost equals kinetic energy gained, plus work done against resistance.',
      do: [{title: 'Recap'}, {math: '\\text{PE lost} = \\text{KE gained} + \\text{WD}', id: 'r1'}, {box: 'r1'},
        {draw: [{rect: [[0.4, 0], 1.6, 4], color: 'pink', fill: true, label: '$80$ J'}, {rect: [[3.2, 0], 1.6, 3.2], color: 'green', fill: true, label: '$64$ J'},
          {rect: [[3.2, 3.2], 1.6, 0.8], color: 'orange', fill: true}, {label: [4.9, 3.6], text: 'WD $16$ J', anchor: 'e', color: 'orange'},
          {label: [2.6, 2], text: '$=$'}, {label: [1.2, -0.05], text: 'PE lost', anchor: 's', color: 'pink'},
          {label: [4.0, -0.05], text: 'KE gained', anchor: 's', color: 'green'}]}]},
    {say: 'Kinetic energy is a half m v squared. Potential energy is m g h, with h vertical.',
      do: [{math: 'KE = \\tfrac12 mv^2 \\qquad PE = mgh', id: 'r2', note: '$h$ vertical'}]},
    {say: 'Work done is force times distance times cos theta.',
      do: [{math: 'W = Fd\\cos\\theta', id: 'r3'}]},
    {say: 'Power is force times velocity, so the driving force is P over v. Now try the practice questions.',
      do: [{math: 'P = Fv \\qquad D = \\dfrac{P}{v}', id: 'r4'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
  ]
}];

export default {
  id: 'al-m-energy', title: 'Energy, work and power', unit: 'al-mechanics', tier: 'mechanics',
  requires: ['al-m-newton', 'al-m-kinematics'],
  syllabus: {'9709': ['4.5']},
  summary: 'Find the work done by a force, use kinetic and potential energy to track a moving object, and use power to find a driving force.',
  learn, examples, mistakes, questions,
  generators: [gWork, gKePe, gPower, gConserve, gFriction, gCar, gEnergy],
  video: {scenes}
};
