// Bearings and scale drawings (0580 C4.3/E4.3, 0607 C5.2/E5.2): three-figure bearings clockwise from north,
// compass points, reverse bearings, bearings with angle facts (parallel north lines), and scale drawings / map
// scales (1 cm to n km and 1 : n). Bearings combined with trigonometry are left to right-trig (C6.2.2), and the
// sine/cosine rule with bearings to oblique-trig (Extended).
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Three-figure bearing text: 65 → '065'. */
const tf = b => String(b).padStart(3, '0');
/** Three-figure bearing in TeX: 65 → '065^\circ'. */
const deg = b => `${tf(b)}^\\circ`;
/** The reverse bearing (a half turn). */
const back = b => (b < 180 ? b + 180 : b - 180);
const r3 = x => Math.round(x * 1000) / 1000;
/** The displacement of length d on bearing b (x east, y north). */
const dir = (b, d = 1) => [r3(d * Math.sin(b * Math.PI / 180)), r3(d * Math.cos(b * Math.PI / 180))];
const plus = (p, q) => [r3(p[0] + q[0]), r3(p[1] + q[1])];
const COMPASS = ['n', 'ne', 'e', 'se', 's', 'sw', 'w', 'nw'];
/** Label anchor pointing along bearing b. */
const toward = b => COMPASS[Math.round((((b % 360) + 360) % 360) / 45) % 8];
/** Angle between two bearings (0–180). */
const gap = (x, y) => { const d = (((x - y) % 360) + 360) % 360; return Math.min(d, 360 - d); };
/**
 * The compass anchor furthest from every bearing in `list` (for point labels beside several lines). With
 * `sweep`, directions inside a bearing arc from north round to `sweep` are slightly avoided too.
 */
function freeDir(list, sweep = 0) {
  let best = 'n', bd = -Infinity;
  for (let i = 0; i < 8; i++) {
    const m = Math.min(...list.map(t => gap(i * 45, t))) - (i * 45 > 0 && i * 45 < sweep ? 15 : 0);
    if (m > bd + 1e-9) { bd = m; best = COMPASS[i]; }
  }
  return best;
}
/** North arrow from p, L long, with N at its tip. */
const north = (p, L = 1.4) => ({seg: [p, [p[0], r3(p[1] + L)]], arrow: true, color: 'white', label: '$N$', labelAt: 1, anchor: 'n'});
/** Arc turning clockwise from north through b degrees at p. */
const sweep = (p, b, rr = 0.55, color = 'yellow') => ({arc: [p, rr, 90, 90 - b], color});
/**
 * Label for a sweep arc, at the bearing furthest from north, b and the lines in `avoid`: just outside the arc,
 * or (in a narrow wedge) centred further out along that bearing, where the wedge is wider than the label.
 */
function arcLabel(p, b, rr, text, avoid = [], color = 'yellow') {
  let best = b / 2, bd = -1;
  for (const f of [0.5, 0.4, 0.6, 0.3, 0.7, 0.25, 0.75]) {
    const t = b * f, m = Math.min(...[0, b, ...avoid].map(a => gap(t, a)));
    if (m > bd + 1e-9) { bd = m; best = t; }
  }
  const item = bd >= 35 ? {label: plus(p, dir(best, rr)), text, anchor: toward(best), color}
    : {label: plus(p, dir(best, Math.max(rr + 0.35, 0.45 / Math.sin(bd * Math.PI / 180)))), text, anchor: 'c', color};
  return {item, at: best};
}
/** A view around the points with margin m. */
function fitView(pts, m = 1) {
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]);
  return [r3(Math.min(...xs) - m), r3(Math.max(...xs) + m), r3(Math.min(...ys) - m), r3(Math.max(...ys) + m)];
}
/** Card aspect for a view, kept between 1.15 and 1.8 so cards are never tall. */
const cardAspect = v => Math.max(1.15, Math.min(1.8, (v[1] - v[0]) / (v[3] - v[2])));

/** The bearing of a line drawn theta degrees from the north/south line, on the east/west side. */
const bearingOf = (ref, side, theta) => (ref === 'N' ? (side === 'E' ? theta : 360 - theta) : (side === 'E' ? 180 - theta : 180 + theta));

/** Practice figure: the line from p to q drawn theta degrees from north or south (marked), on the east or west side. */
function readFig(ref, side, theta, [p, q] = ['A', 'B']) {
  const b = bearingOf(ref, side, theta), P = [0, 0], Q = dir(b, 2.6), up = ref === 'N' ? 2.3 : 1.3;
  const items = [north(P, up)];
  if (ref === 'S') items.push({seg: [P, [0, -2.3]], color: 'muted', dashed: true, label: '$S$', labelAt: 1, anchor: 's'});
  // The angle's label sits on the bisector, far enough out for the wedge to be wider than the label.
  const mid = ref === 'N' ? (side === 'E' ? theta / 2 : 360 - theta / 2) : (side === 'E' ? 180 - theta / 2 : 180 + theta / 2);
  const d = Math.max(0.8, 0.34 / Math.sin(theta / 2 * Math.PI / 180));
  items.push({seg: [P, Q], color: 'blue'},
    {angle: [[0, ref === 'N' ? 1 : -1], P, Q], color: 'yellow'}, {label: dir(mid, d), text: `$${theta}^\\circ$`, anchor: 'c', color: 'yellow'},
    {point: P, label: `$${p}$`, anchor: freeDir(ref === 'S' ? [0, 180, b] : [0, b]), color: 'white'},
    {point: Q, label: `$${q}$`, anchor: toward(b), color: 'white'});
  const view = fitView([P, Q, [0, up + 0.3], ref === 'S' ? [0, -2.6] : [0, -0.2], [-1.6, 0], [1.6, 0]], 0.9);
  return {view, equal: true, aspect: cardAspect(view), items};
}

/** Practice figure: B on bearing b from A, north lines at both, the bearing marked at A. */
function pairFig(b, [p, q] = ['A', 'B']) {
  const A = [0, 0], B = dir(b, 3.4), L = 1.5;
  const lab = arcLabel(A, b, 0.6, `$${deg(b)}$`);
  const items = [north(A, L), north(B, L), {seg: [A, B], color: 'blue'}, sweep(A, b, 0.6), lab.item,
    {point: A, label: `$${p}$`, anchor: freeDir([0, b, lab.at]), color: 'white'},
    {point: B, label: `$${q}$`, anchor: freeDir([0, back(b)]), color: 'white'}];
  const view = fitView([A, B, [0, L + 0.3], [B[0], B[1] + L + 0.3]], 1);
  return {view, equal: true, aspect: cardAspect(view), items};
}

/** Practice figure: a journey P → Q on bearing a, then Q → R on bearing b, with both bearings marked. */
function journeyFig(a, b, [p, q, s] = ['P', 'Q', 'R']) {
  const P = [0, 0], Q = dir(a, 3.2), R = plus(Q, dir(b, 2.6)), L = 1.4, rr = 0.7;
  const la = arcLabel(P, a, rr, `$${deg(a)}$`), lb = arcLabel(Q, b, rr, `$${deg(b)}$`, [back(a)]);
  const items = [north(P, L), north(Q, L), {seg: [P, Q], color: 'blue'}, {seg: [Q, R], color: 'blue'},
    sweep(P, a, rr), la.item, sweep(Q, b, rr), lb.item,
    {point: P, label: `$${p}$`, anchor: freeDir([0, a, la.at], a), color: 'white'},
    {point: Q, label: `$${q}$`, anchor: freeDir([0, back(a), b, lb.at], b), color: 'white'},
    {point: R, label: `$${s}$`, anchor: freeDir([back(b)]), color: 'white'}];
  const view = fitView([P, Q, R, [0, L + 0.3], [Q[0], Q[1] + L + 0.3], la.item.label, lb.item.label], 1);
  return {view, equal: true, aspect: cardAspect(view), items};
}

const CAP = s => s[0].toUpperCase() + s.slice(1);
const NAMED = {0: 'north', 90: 'east', 180: 'south', 270: 'west', 360: 'north'};

// Video geometry (computed once so every picture is exact)
const V1_BOAT = dir(65, 3.4);
const V2_B = dir(65, 2.6), V2_C = dir(245, 2.6);
const V3_B = dir(65, 4), V3_S = [V3_B[0], r3(V3_B[1] - 1.9)], V3_WRONG = plus(V3_B, dir(295, 2));
const V4_P = [2.6, 0], V4_Q = plus(V4_P, dir(300, 3.6));
const V6_Q = dir(70, 4.2), V6_R = plus(V6_Q, dir(160, 3)), V6_S = [V6_Q[0], r3(V6_Q[1] - 1.6)];
const V7_B = dir(65, 3.6);

export default {
  id: 'bearings',
  title: 'Bearings and scale drawings',
  unit: 'geometry',
  tier: 'core',
  requires: ['angles', 'ratio'],
  syllabus: {'0580': ['C4.3', 'E4.3'], '0607': ['C5.2', 'E5.2']},
  summary: 'Give directions as three-figure bearings measured clockwise from north, find reverse bearings, and turn map lengths into real distances with a scale.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Pilots, sailors and mountain rescue teams need directions that everyone reads in exactly the same way. A bearing gives a direction as one precise angle, and a map scale turns a few centimetres on paper into a real distance on the ground.',
    sections: [
      {
        title: 'Three-figure bearings',
        body: [
          'A **bearing** is a direction given as an angle measured from **north**, turning **clockwise**. It is always written with three figures, from $000^\\circ$ up to $360^\\circ$: $65^\\circ$ is written $065^\\circ$, and $7^\\circ$ is written $007^\\circ$.',
          'Why these rules? If everyone starts from the same line (north) and turns the same way (clockwise), one number can only mean one direction. Three figures make every bearing look the same, so a short one is never misread.',
          'The compass points are quarter turns: north is $000^\\circ$, east $090^\\circ$, south $180^\\circ$ and west $270^\\circ$. The points in between are halfway: north-east $045^\\circ$, south-east $135^\\circ$, south-west $225^\\circ$ and north-west $315^\\circ$.'
        ],
        formula: '\\text{N } 000^\\circ \\quad \\text{E } 090^\\circ \\quad \\text{S } 180^\\circ \\quad \\text{W } 270^\\circ',
        tip: 'Sense check with the compass: a direction between east and south must have a bearing between $090^\\circ$ and $180^\\circ$.'
      },
      {
        title: '“From” tells you where to stand',
        body: [
          'The bearing of $B$ **from** $A$ is measured at $A$: draw a north line at $A$, then turn clockwise until you face $B$.',
          'For the bearing of $A$ from $B$ (the **reverse bearing**), stand at $B$ and draw a new north line there. North lines are parallel, so the angles match up as alternate angles, and the two bearings differ by exactly $180^\\circ$: a half turn.',
          'If the bearing is less than $180^\\circ$, add $180^\\circ$. If it is more than $180^\\circ$, subtract $180^\\circ$. So $065^\\circ$ reverses to $245^\\circ$, and $300^\\circ$ reverses to $120^\\circ$.'
        ],
        formula: '\\text{reverse bearing} = \\text{bearing} \\pm 180^\\circ',
        tip: 'If adding $180^\\circ$ takes you past $360^\\circ$, you should have subtracted.'
      },
      {
        title: 'Bearings and angle facts',
        body: [
          'Many bearing questions are angle questions in disguise. Draw a north line at every point where a bearing is measured: the lines are parallel, so alternate angles, co-interior angles and angles on a straight line all work.',
          'A line $35^\\circ$ west of north has bearing $360^\\circ - 35^\\circ = 325^\\circ$. A line $40^\\circ$ east of south has bearing $180^\\circ - 40^\\circ = 140^\\circ$.',
          'To find an angle in a triangle, such as angle $PQR$, find the bearings of $P$ and of $R$ **from $Q$**. The angle at $Q$ is the difference between them.'
        ],
        tip: 'Always sketch the situation with a north line at each point. Most bearing errors happen without a diagram.'
      },
      {
        title: 'Scale drawings and map scales',
        body: [
          'A **scale drawing** shrinks every real length by the same amount. A scale of $1$ cm to $5$ km means each centimetre on the drawing stands for $5$ km: multiply to get a real length, divide to get a drawing length.',
          'A map scale written as a ratio, such as $1 : 50\\,000$, has no units: $1$ cm on the map is $50\\,000$ cm in real life. Then convert: $50\\,000$ cm $= 500$ m $= 0.5$ km.',
          'To draw a journey to scale, mark a north line, measure the bearing clockwise with a protractor, and draw the scaled length with a ruler.'
        ],
        formula: '1 \\text{ km} = 1000 \\text{ m} = 100\\,000 \\text{ cm}',
        tip: 'Real distances are much bigger than map distances. If your answer is still in centimetres, convert it to metres or kilometres before you write it down.'
      }
    ],
    keyFacts: [
      {label: 'Bearings: from north, clockwise, three figures', tex: '\\text{N } 000^\\circ \\quad \\text{E } 090^\\circ \\quad \\text{S } 180^\\circ \\quad \\text{W } 270^\\circ'},
      {label: 'The in-between compass points', tex: '\\text{NE } 045^\\circ \\quad \\text{SE } 135^\\circ \\quad \\text{SW } 225^\\circ \\quad \\text{NW } 315^\\circ'},
      {label: 'Reverse bearing (the bearing of A from B)', tex: '(\\text{bearing of } B \\text{ from } A) \\pm 180^\\circ'},
      {label: 'Map scale 1 : n', tex: '\\text{real length} = n \\times \\text{map length}'},
      {label: 'Length units', tex: '1 \\text{ km} = 1000 \\text{ m} = 100\\,000 \\text{ cm}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Finding a reverse bearing',
      level: 1,
      question: 'The bearing of $B$ from $A$ is $065^\\circ$. Find the bearing of $A$ from $B$.',
      steps: [
        {text: '“From $A$” means the $065^\\circ$ was measured at $A$. For the bearing of $A$ from $B$ we stand at $B$, so we draw a new north line there.'},
        {text: 'The two north lines are parallel. Facing back along the same line is a half turn, so the two bearings differ by $180^\\circ$.', tex: '\\text{reverse} = 065^\\circ \\pm 180^\\circ'},
        {text: '$065^\\circ$ is less than $180^\\circ$, so we add (subtracting would give a negative angle).', tex: '65 + 180 = 245'},
        {text: 'Sense check: $B$ is north-east of $A$, so $A$ is south-west of $B$, and $245^\\circ$ lies between south ($180^\\circ$) and west ($270^\\circ$).'}
      ],
      answer: '$245^\\circ$'
    },
    {
      title: 'Using a map scale both ways',
      level: 2,
      question: 'A map has a scale of $1 : 25\\,000$. (a) Two villages are $7.2$ cm apart on the map. Find the real distance between them in kilometres. (b) A straight canal is $3$ km long. How long is it on the map?',
      steps: [
        {text: 'A ratio scale has no units: $1$ cm on the map stands for $25\\,000$ cm in real life. So multiply the map length by $25\\,000$.', tex: '7.2 \\times 25\\,000 = 180\\,000 \\text{ cm}'},
        {text: 'Centimetres are far too small for the distance between villages. There are $100$ cm in a metre and $1000$ m in a kilometre.', tex: '180\\,000 \\text{ cm} = 1800 \\text{ m} = 1.8 \\text{ km}'},
        {text: 'For (b) we go the other way. First convert the real length into centimetres, the unit of the map.', tex: '3 \\text{ km} = 3000 \\text{ m} = 300\\,000 \\text{ cm}'},
        {text: 'Every map length is $25\\,000$ times smaller than the real one, so divide.', tex: '300\\,000 \\div 25\\,000 = 12 \\text{ cm}'},
        {text: 'Sense check: $12$ cm is a sensible length on a map, and $1.8$ km is a sensible distance between villages.'}
      ],
      answer: '(a) $1.8$ km (b) $12$ cm'
    },
    {
      title: 'Exam-style: a two-stage journey',
      level: 3,
      question: 'A ship sails from port $P$ on a bearing of $070^\\circ$ for $30$ km to $Q$. It then sails on a bearing of $160^\\circ$ to $R$. (a) Find the bearing of $P$ from $Q$. (b) Find angle $PQR$. (c) In a scale drawing, $1$ cm represents $5$ km. How long is the line $PQ$ in the drawing?',
      steps: [
        {text: 'Sketch the journey with a north line at $P$ and at $Q$. For (a) we stand at $Q$ and look back along $QP$: a half turn from $070^\\circ$.', tex: '70 + 180 = 250^\\circ'},
        {text: 'For (b), extend the north line at $Q$ down to south. The north lines are parallel, so the angle between south at $Q$ and $QP$ equals the $70^\\circ$ at $P$ (alternate angles).', tex: '\\text{south to } QP = 70^\\circ'},
        {text: 'The ship leaves $Q$ on $160^\\circ$, which is $20^\\circ$ short of south. So $QR$ is $20^\\circ$ from the south line, on the other side.', tex: '180 - 160 = 20^\\circ'},
        {text: 'Angle $PQR$ is made of these two parts.', tex: '\\angle PQR = 70^\\circ + 20^\\circ = 90^\\circ'},
        {text: 'Check another way: from $Q$, $P$ is on $250^\\circ$ and $R$ is on $160^\\circ$, and $250 - 160 = 90$. For (c), each centimetre stands for $5$ km, so divide.', tex: '30 \\div 5 = 6 \\text{ cm}'}
      ],
      answer: '(a) $250^\\circ$ (b) $90^\\circ$ (c) $6$ cm'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Measuring anticlockwise: “$B$ is $35^\\circ$ west of north, so the bearing of $B$ is $035^\\circ$.”',
      right: 'Bearings turn clockwise from north, so you turn almost all the way round: $360^\\circ - 35^\\circ = 325^\\circ$.',
      why: '$035^\\circ$ points $35^\\circ$ **east** of north: the mirror image of the real direction. Check with the compass: a direction between west ($270^\\circ$) and north ($360^\\circ$) needs a bearing between $270^\\circ$ and $360^\\circ$.'
    },
    {
      wrong: 'Reversing a bearing by taking it away from $360^\\circ$: the bearing of $A$ from $B$ is $360^\\circ - 065^\\circ = 295^\\circ$.',
      right: 'Facing back along the same line is a half turn: $065^\\circ + 180^\\circ = 245^\\circ$.',
      why: 'Taking the bearing from $360^\\circ$ reflects the direction in the north line instead of turning it round. $295^\\circ$ points north-west, but $A$ is south-west of $B$. The two bearings of one line always differ by exactly $180^\\circ$.'
    },
    {
      wrong: 'Dividing by $10\\,000$ to change centimetres into kilometres: on a $1 : 50\\,000$ map, $6.4$ cm is $320\\,000$ cm, “which is $32$ km”.',
      right: '$1$ km $= 1000$ m $= 100\\,000$ cm, so $320\\,000$ cm $= 3200$ m $= 3.2$ km.',
      why: 'There are $100$ cm in a metre and $1000$ m in a kilometre, so $100 \\times 1000 = 100\\,000$ cm in a kilometre. Dividing by only $10\\,000$ makes the distance ten times too big.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Point $D$ is due east of point $C$. Write down the bearing of $D$ from $C$.',
      answer: {type: 'number', value: 90, unit: '°'},
      hint: 'Stand at $C$ facing north, then turn clockwise until you face east. How far have you turned?',
      solution: ['East is a quarter turn clockwise from north: $90^\\circ$.', 'With three figures, the bearing of $D$ from $C$ is $090^\\circ$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the three-figure bearing of the direction south-west?',
      answer: {type: 'mcq', choices: ['$225^\\circ$', '$135^\\circ$', '$045^\\circ$', '$315^\\circ$'], correct: 0,
        why: {1: '$135^\\circ$ is how far south-west is from north if you turn **anticlockwise** (it is also the bearing of south-east). Bearings always turn clockwise.',
          2: '$045^\\circ$ is north-east: the opposite direction to south-west.',
          3: '$315^\\circ$ is north-west. South-west lies between south ($180^\\circ$) and west ($270^\\circ$).'}},
      hint: 'South-west is halfway between south and west. Write down the bearings of south and of west first.',
      solution: ['South is $180^\\circ$ and west is $270^\\circ$.', 'Halfway between them: $180^\\circ + 45^\\circ = 225^\\circ$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The bearing of $B$ from $A$ is $040^\\circ$. Find the bearing of $A$ from $B$.',
      answer: {type: 'number', value: 220, unit: '°'},
      hint: 'Facing back along the same line is a half turn. Is $040^\\circ$ less than $180^\\circ$, or more?',
      solution: ['Facing back along the line is a turn of $180^\\circ$.', '$040^\\circ$ is less than $180^\\circ$, so add: $40 + 180 = 220$.', 'The bearing of $A$ from $B$ is $220^\\circ$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'From $A$, the line to $B$ makes an angle of $35^\\circ$ with the north line, on the west side, as shown. Find the bearing of $B$ from $A$.',
      figure: readFig('N', 'W', 35),
      answer: {type: 'number', value: 325, unit: '°'},
      hint: 'Bearings turn clockwise from north. To face $B$ that way, you turn nearly all the way round.',
      solution: ['Turning $35^\\circ$ anticlockwise ends in the same place as turning $360^\\circ - 35^\\circ$ clockwise.', '$360 - 35 = 325$, so the bearing of $B$ from $A$ is $325^\\circ$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A plan of a classroom is drawn to a scale of $1$ cm to $2$ m. The classroom is $4.5$ cm long on the plan. How long is the real classroom?',
      answer: {type: 'number', value: 9, unit: 'm'},
      hint: 'Each centimetre on the plan stands for $2$ m of real classroom.',
      solution: ['$1$ cm represents $2$ m, so multiply the plan length by $2$.', '$4.5 \\times 2 = 9$, so the classroom is $9$ m long.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A lighthouse is on a bearing of $230^\\circ$ from a ship. Find the bearing of the ship from the lighthouse.',
      answer: {type: 'number', value: 50, unit: '°'},
      hint: 'Is $230^\\circ$ more or less than $180^\\circ$? Your answer must stay between $000^\\circ$ and $360^\\circ$.',
      solution: ['$230^\\circ$ is more than $180^\\circ$, so subtract $180^\\circ$ (adding would give $410^\\circ$, which is too big).', '$230 - 180 = 50$, so the bearing of the ship from the lighthouse is $050^\\circ$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'On a map with scale $1 : 25\\,000$, two points are $4.8$ cm apart. Find the real distance between them in kilometres.',
      answer: {type: 'number', value: 1.2, unit: 'km'},
      hint: 'Multiply by $25\\,000$ to get centimetres, then convert: $100\\,000$ cm make a kilometre.',
      solution: ['$4.8 \\times 25\\,000 = 120\\,000$ cm', '$120\\,000$ cm $= 1200$ m $= 1.2$ km']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Two towns are $9$ km apart. How far apart are they on a map with scale $1 : 150\\,000$? Give your answer in centimetres.',
      answer: {type: 'number', value: 6, unit: 'cm'},
      hint: 'Change the real distance into centimetres first, then divide by the scale.',
      solution: ['$9$ km $= 9000$ m $= 900\\,000$ cm', '$900\\,000 \\div 150\\,000 = 6$, so they are $6$ cm apart on the map.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The bearing of $Q$ from $P$ is $290^\\circ$. What is the bearing of $P$ from $Q$?',
      answer: {type: 'mcq', choices: ['$110^\\circ$', '$470^\\circ$', '$070^\\circ$'], correct: 0,
        why: {1: 'You added $180^\\circ$, but a bearing must stay below $360^\\circ$. Since $290^\\circ$ is more than $180^\\circ$, subtract instead.',
          2: '$360^\\circ - 290^\\circ$ reflects the direction in the north line. Reversing a direction is a half turn: add or subtract $180^\\circ$.'}},
      hint: 'A reverse bearing differs by $180^\\circ$. Which of add or subtract keeps the answer below $360^\\circ$?',
      solution: ['$290^\\circ$ is more than $180^\\circ$, so subtract $180^\\circ$.', '$290 - 180 = 110$, so the bearing of $P$ from $Q$ is $110^\\circ$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The diagram shows that the bearing of $B$ from $A$ is $060^\\circ$. What is the bearing of $A$ from $B$?',
      figure: pairFig(60),
      answer: {type: 'mcq', choices: ['$240^\\circ$', '$060^\\circ$', '$120^\\circ$', '$300^\\circ$'], correct: 0,
        why: {1: '$060^\\circ$ is the bearing of $B$ from $A$. For “$A$ from $B$” you stand at $B$ and look back the other way.',
          2: '$180^\\circ - 60^\\circ$ is not a reverse bearing. From $B$, $A$ is to the south-west, so its bearing is between $180^\\circ$ and $270^\\circ$.',
          3: '$360^\\circ - 60^\\circ$ reflects the direction in the north line. Reversing a direction is a half turn: add $180^\\circ$.'}},
      hint: 'Stand at $B$ and draw a north line there. Is $A$ to the north-east of $B$, or to the south-west?',
      solution: ['From $B$, you look back along the line to $A$: a half turn.', '$60^\\circ$ is less than $180^\\circ$, so add: $60 + 180 = 240$.', 'The bearing of $A$ from $B$ is $240^\\circ$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The bearing of $B$ from $A$ is $040^\\circ$ and the bearing of $C$ from $A$ is $300^\\circ$. Find angle $BAC$.',
      figure: (() => {
        const A = [0, 0], B = dir(40, 2.6), C = dir(300, 2.6);
        const view = [-3.2, 2.6, -1.3, 2.7];
        return {view, equal: true, aspect: cardAspect(view), items: [
          north(A, 2), {seg: [A, B], color: 'blue'}, {seg: [A, C], color: 'blue'},
          sweep(A, 40, 0.6), {label: dir(20, 1.3), text: '$040^\\circ$', color: 'yellow'},
          sweep(A, 300, 0.8, 'orange'), {label: dir(150, 0.8), text: '$300^\\circ$', anchor: 'se', color: 'orange'},
          {point: A, label: '$A$', anchor: 's', color: 'white'}, {point: B, label: '$B$', anchor: 'ne', color: 'white'},
          {point: C, label: '$C$', anchor: 'w', color: 'white'}]};
      })(),
      answer: {type: 'number', value: 100, unit: '°'},
      hint: 'The north line at $A$ splits angle $BAC$ into two parts. How far is each line from north?',
      solution: ['$AC$ is $360^\\circ - 300^\\circ = 60^\\circ$ west of north.', '$AB$ is $40^\\circ$ east of north.', 'Angle $BAC = 60^\\circ + 40^\\circ = 100^\\circ$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'A boat sails from $P$ on a bearing of $060^\\circ$ to $Q$. At $Q$ it turns and sails on a bearing of $170^\\circ$ to $R$. Find angle $PQR$.',
      figure: journeyFig(60, 170),
      answer: {type: 'number', value: 70, unit: '°'},
      hint: 'Extend the north line at $Q$ down to south. Alternate angles give you the part of the angle next to $QP$.',
      solution: ['The north lines at $P$ and $Q$ are parallel, so the angle between south at $Q$ and $QP$ is $60^\\circ$ (alternate angles).',
        '$QR$ is $180^\\circ - 170^\\circ = 10^\\circ$ from south, on the other side of the south line.', 'Angle $PQR = 60^\\circ + 10^\\circ = 70^\\circ$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The bearing of $B$ from $A$ is $130^\\circ$. $C$ is due north of $B$, and the bearing of $C$ from $A$ is $070^\\circ$. Find angle $ACB$.',
      figure: (() => {
        const A = [0, 0], B = dir(130, 3.4), C = [B[0], r3(B[0] / Math.tan(70 * Math.PI / 180))];
        const view = [-1.3, 4.1, -3.1, 2.6];
        return {view, equal: true, aspect: cardAspect(view), items: [
          north(A, 1.6), north(C, 1.4), {seg: [A, B], color: 'blue'}, {seg: [A, C], color: 'blue'}, {seg: [B, C], color: 'blue'},
          sweep(A, 70, 0.5), {label: dir(35, 0.5), text: '$070^\\circ$', anchor: 'ne', color: 'yellow'},
          sweep(A, 130, 1.6, 'orange'), {label: dir(100, 1.6), text: '$130^\\circ$', anchor: 'e', color: 'orange'},
          {point: A, label: '$A$', anchor: 'w', color: 'white'}, {point: B, label: '$B$', anchor: 's', color: 'white'},
          {point: C, label: '$C$', anchor: 'e', color: 'white'}]};
      })(),
      answer: {type: 'number', value: 70, unit: '°'},
      hint: 'Stand at $C$. Find the bearing of $A$ from $C$, and the bearing of $B$ from $C$.',
      solution: ['The bearing of $A$ from $C$ is $070^\\circ + 180^\\circ = 250^\\circ$.', '$B$ is due south of $C$, so the bearing of $B$ from $C$ is $180^\\circ$.', 'Angle $ACB = 250^\\circ - 180^\\circ = 70^\\circ$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The bearing of $B$ from $A$ is $070^\\circ$. $C$ is due south of $B$, and $AB = BC$. Find the bearing of $C$ from $A$.',
      figure: (() => {
        const A = [0, 0], B = dir(70, 3), C = [B[0], r3(B[1] - 3)];
        const view = [-1.4, 4.0, -2.7, 3.0];
        return {view, equal: true, aspect: cardAspect(view), items: [
          north(A, 1.6), north(B, 1.3), {seg: [A, B], color: 'blue'}, {seg: [B, C], color: 'blue'}, {seg: [A, C], color: 'blue', dashed: true},
          sweep(A, 70, 0.6), {label: dir(35, 0.6), text: '$070^\\circ$', anchor: 'ne', color: 'yellow'},
          {point: A, label: '$A$', anchor: 'w', color: 'white'}, {point: B, label: '$B$', anchor: 'e', color: 'white'},
          {point: C, label: '$C$', anchor: 'e', color: 'white'}]};
      })(),
      answer: {type: 'number', value: 125, unit: '°'},
      hint: 'Find angle $ABC$ first (stand at $B$). Then use the fact that triangle $ABC$ is isosceles.',
      solution: ['From $B$, the bearing of $A$ is $250^\\circ$ and $C$ is due south ($180^\\circ$), so angle $ABC = 250^\\circ - 180^\\circ = 70^\\circ$.',
        '$AB = BC$, so angles $BAC$ and $BCA$ are equal: $(180^\\circ - 70^\\circ) \\div 2 = 55^\\circ$.', 'Turn $55^\\circ$ further clockwise from $AB$: the bearing of $C$ from $A$ is $070^\\circ + 55^\\circ = 125^\\circ$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A walking map has a scale of $1 : 50\\,000$. On the map, two campsites are $7.2$ cm apart. Mia walks from one to the other at an average speed of $4$ km/h. How long does the walk take? Give your answer in minutes.',
      answer: {type: 'number', value: 54, unit: 'min'},
      hint: 'Find the real distance in kilometres first. Then time $=$ distance $\\div$ speed gives hours.',
      solution: ['$7.2 \\times 50\\,000 = 360\\,000$ cm $= 3600$ m $= 3.6$ km', 'Time $= 3.6 \\div 4 = 0.9$ hours', '$0.9 \\times 60 = 54$ minutes']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Compass point → three-figure bearing
      id: 'g-compass', level: 1,
      make(r) {
        const [name, b] = r.pick([['north-east', 45], ['east', 90], ['south-east', 135], ['south', 180], ['south-west', 225], ['west', 270], ['north-west', 315]]);
        const due = b % 90 === 0 ? 'due ' : '';
        const [p, q] = r.pick([['A', 'B'], ['C', 'D'], ['P', 'Q'], ['S', 'T']]);
        const prompt = r.pick([
          `Point $${q}$ is ${due}${name} of point $${p}$. Write down the bearing of $${q}$ from $${p}$.`,
          `A walker leaves a car park heading ${due}${name}. Write down the three-figure bearing she is walking on.`,
          `A buoy is ${due}${name} of a harbour. Write down the bearing of the buoy from the harbour.`
        ]);
        const n = b / 90;
        const solution = b % 90 === 0
          ? [`${CAP(name)} is ${n === 1 ? 'a quarter turn' : `${n} quarter turns`} clockwise from north: $${n} \\times 90^\\circ = ${b}^\\circ$.`, `With three figures, the bearing is $${deg(b)}$.`]
          : [`${CAP(name)} is halfway between ${NAMED[b - 45]} ($${deg(b - 45)}$) and ${NAMED[b + 45]} ($${deg(b + 45)}$).`, `$${b - 45}^\\circ + 45^\\circ = ${b}^\\circ$, so the bearing is $${deg(b)}$.`];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: b, unit: '°'},
          hint: 'Start facing north and turn clockwise. A quarter turn is $90^\\circ$; the in-between points are halfway between two quarter turns.',
          solution
        };
      }
    },
    {
      // Reverse bearing: add or subtract 180°
      id: 'g-back', level: 1,
      make(r) {
        let b = 5 * r.int(1, 71);
        if (b === 180) b = 185;
        const bk = back(b);
        const [p, q] = r.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['L', 'M']]);
        const prompt = r.pick([
          `The bearing of $${q}$ from $${p}$ is $${deg(b)}$. Find the bearing of $${p}$ from $${q}$.`,
          `A lighthouse is on a bearing of $${deg(b)}$ from a boat. Find the bearing of the boat from the lighthouse.`,
          `From a school, the bearing of a church is $${deg(b)}$. What is the bearing of the school from the church?`,
          `A plane flies from Ayton to Beeford on a bearing of $${deg(b)}$. On what bearing must it fly to return to Ayton?`
        ]);
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: bk, unit: '°'},
          hint: 'A reverse bearing is a half turn away. Decide whether to add or subtract so the answer stays between $000^\\circ$ and $360^\\circ$.',
          solution: ['Facing back along the same line is a half turn, so the two bearings differ by $180^\\circ$.',
            b < 180 ? `$${deg(b)}$ is less than $180^\\circ$, so add: $${b} + 180 = ${bk}$.` : `$${deg(b)}$ is more than $180^\\circ$, so subtract: $${b} - 180 = ${bk}$.`,
            `The reverse bearing is $${deg(bk)}$.`]
        };
      }
    },
    {
      // Scale "1 cm to k units": drawing length ↔ real length
      id: 'g-scale-cm', level: 1,
      make(r) {
        const plans = [
          {u: 'm', ks: [2, 4, 5], where: 'plan',
            real: (k, d) => `A garden plan is drawn to a scale of $1$ cm to $${k}$ m. The lawn is $${d}$ cm long on the plan. How long is the real lawn?`,
            draw: (k, L) => `A garden plan is drawn to a scale of $1$ cm to $${k}$ m. The real lawn is $${L}$ m long. How long is the lawn on the plan?`},
          {u: 'm', ks: [5, 10, 20], where: 'drawing',
            real: (k, d) => `A scale drawing of a school field uses $1$ cm to represent $${k}$ m. The field is $${d}$ cm wide on the drawing. How wide is the real field?`,
            draw: (k, L) => `A school field is $${L}$ m wide. A scale drawing uses $1$ cm to represent $${k}$ m. How wide is the field on the drawing?`},
          {u: 'km', ks: [2, 5, 10, 20], where: 'map',
            real: (k, d) => `On a map, $1$ cm represents $${k}$ km. Two harbours are $${d}$ cm apart on the map. How far apart are they in real life?`,
            draw: (k, L) => `On a map, $1$ cm represents $${k}$ km. Two harbours are $${L}$ km apart. How far apart are they on the map?`},
          {u: 'km', ks: [5, 10, 25], where: 'map',
            real: (k, d) => `A railway line is $${d}$ cm long on a map with a scale of $1$ cm to $${k}$ km. Find the real length of the railway line.`,
            draw: (k, L) => `A railway line is $${L}$ km long. How long is it on a map with a scale of $1$ cm to $${k}$ km?`}
        ];
        const pl = r.pick(plans), k = r.pick(pl.ks), toReal = r.chance(0.6);
        let d = toReal ? r.int(3, 19) / 2 : r.int(4, 24) / 2;
        if (d === k) d += 0.5;
        const L = roundTo(d * k, 6);
        const D = tex.num(d), LL = tex.num(L);
        return {
          level: 1, calc: false,
          prompt: toReal ? pl.real(k, D) : pl.draw(k, LL),
          answer: toReal ? {type: 'number', value: L, unit: pl.u} : {type: 'number', value: d, unit: 'cm'},
          hint: toReal ? 'Each centimetre on the drawing stands for the same real length, so multiply.' : 'Each centimetre on the drawing stands for the same real length. How many of those fit into the real length?',
          solution: toReal
            ? [`$1$ cm represents $${k}$ ${pl.u}, so multiply by $${k}$.`, `$${D} \\times ${k} = ${LL}$, so the real length is $${LL}$ ${pl.u}.`]
            : [`Every $${k}$ ${pl.u} of real length is $1$ cm on the ${pl.where}, so divide by $${k}$.`, `$${LL} \\div ${k} = ${D}$, so it is $${D}$ cm on the ${pl.where}.`]
        };
      }
    },
    {
      // Ratio map scale 1 : n, both directions, with unit conversion
      id: 'g-map-ratio', level: 2,
      make(r) {
        const N = r.pick([10000, 20000, 25000, 50000, 100000, 200000, 250000]);
        const d = r.int(4, 30) / 2, cm = roundTo(d * N, 6), m = roundTo(cm / 100, 6), km = roundTo(cm / 100000, 6);
        const inKm = km >= 1 && Number.isInteger(roundTo(km * 100, 6));
        const u = inKm ? 'km' : 'm', real = inKm ? km : m, word = inKm ? 'kilometres' : 'metres';
        const NN = tex.num(N), D = tex.num(d), CM = tex.num(cm), M = tex.num(m), KM = tex.num(km), R = tex.num(real);
        const toReal = r.chance(0.6);
        if (toReal) {
          return {
            level: 2, calc: false,
            prompt: r.pick([
              `A map has a scale of $1 : ${NN}$. Two villages are $${D}$ cm apart on the map. Find the real distance between them in ${word}.`,
              `On a map with scale $1 : ${NN}$, a footpath measures $${D}$ cm. How long is the real footpath, in ${word}?`,
              `A hiking map is drawn to a scale of $1 : ${NN}$. A ridge walk is $${D}$ cm long on the map. Work out the real length of the walk in ${word}.`
            ]),
            answer: {type: 'number', value: real, unit: u},
            hint: 'Multiply by the scale to get centimetres, then convert: $100$ cm $= 1$ m and $1000$ m $= 1$ km.',
            solution: [`$1 : ${NN}$ means $1$ cm on the map is $${NN}$ cm in real life.`, `$${D} \\times ${NN} = ${CM}$ cm`,
              inKm ? `$${CM}$ cm $= ${M}$ m $= ${KM}$ km` : `$${CM}$ cm $\\div 100 = ${M}$ m`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: r.pick([
            `A map has a scale of $1 : ${NN}$. Two villages are $${R}$ ${u} apart. How far apart are they on the map, in centimetres?`,
            `A footpath is $${R}$ ${u} long. How long is it on a map with scale $1 : ${NN}$? Give your answer in centimetres.`,
            `A straight stretch of river is $${R}$ ${u} long. Find its length on a map drawn to a scale of $1 : ${NN}$, in centimetres.`
          ]),
          answer: {type: 'number', value: d, unit: 'cm'},
          hint: 'Change the real distance into centimetres first, then divide by the scale.',
          solution: [inKm ? `$${KM}$ km $= ${M}$ m $= ${CM}$ cm` : `$${M}$ m $= ${CM}$ cm`, `$${CM} \\div ${NN} = ${D}$`, `The map distance is $${D}$ cm.`]
        };
      }
    },
    {
      // Bearing from an angle marked against the north or south line (sometimes then reversed)
      id: 'g-read-bearing', level: 2,
      make(r) {
        const ref = r.pick(['N', 'S']), side = r.pick(['E', 'W']), theta = 5 * r.int(5, 15);
        const b = bearingOf(ref, side, theta), bk = back(b);
        const [p, q] = r.pick([['A', 'B'], ['P', 'Q'], ['X', 'Y'], ['H', 'K']]);
        const askBack = r.chance(0.35), ans = askBack ? bk : b;
        const refW = ref === 'N' ? 'north' : 'south', sideW = side === 'E' ? 'east' : 'west';
        const first = ref === 'N'
          ? (side === 'E' ? `Turning clockwise from north to face $${q}$ is a turn of $${theta}^\\circ$, so the bearing of $${q}$ from $${p}$ is $${deg(b)}$.`
            : `Clockwise from north, you turn all the way round except the last $${theta}^\\circ$: $360 - ${theta} = ${b}$, so the bearing of $${q}$ from $${p}$ is $${deg(b)}$.`)
          : (side === 'E' ? `South is $180^\\circ$, and $${q}$ is $${theta}^\\circ$ before south (on the east side): $180 - ${theta} = ${b}$, so the bearing of $${q}$ from $${p}$ is $${deg(b)}$.`
            : `South is $180^\\circ$, and $${q}$ is $${theta}^\\circ$ further round (on the west side): $180 + ${theta} = ${b}$, so the bearing of $${q}$ from $${p}$ is $${deg(b)}$.`);
        const solution = [first];
        if (askBack) solution.push(`Reverse it with a half turn: $${b} ${b < 180 ? '+' : '-'} 180 = ${bk}$, so the bearing of $${p}$ from $${q}$ is $${deg(bk)}$.`);
        return {
          level: 2, calc: false,
          prompt: `From $${p}$, the line to $${q}$ makes an angle of $${theta}^\\circ$ with the ${refW} line, on the ${sideW} side, as shown. Find the bearing of $${askBack ? p : q}$ from $${askBack ? q : p}$.`,
          figure: readFig(ref, side, theta, [p, q]),
          answer: {type: 'number', value: ans, unit: '°'},
          hint: askBack ? `First find the bearing of $${q}$ from $${p}$, clockwise from north. Then reverse it with a half turn.`
            : 'Bearings are measured clockwise from north. Which compass points does the line lie between?',
          solution
        };
      }
    },
    {
      // Two-leg journey: the angle at the turning point from two bearings
      id: 'g-journey', level: 3,
      make(r) {
        let a, b, x, bk, tries = 0;
        do {
          a = r.chance(0.6) ? 5 * r.int(9, 30) : 5 * r.int(42, 63);    // 045–150 or 210–315: bearing wedges wide enough to label
          bk = back(a);
          x = 5 * r.int(8, 28);
          b = (((bk + r.sign() * x) % 360) + 360) % 360;
        } while ((b < 45 || b > 315) && ++tries < 60);
        if (b < 45 || b > 315) { a = 60; bk = 240; x = 70; b = 170; }
        const [P, Q, R] = r.pick([['P', 'Q', 'R'], ['A', 'B', 'C'], ['X', 'Y', 'Z']]);
        const prompt = r.pick([
          `A ship sails from port $${P}$ on a bearing of $${deg(a)}$ to a buoy at $${Q}$. It then sails on a bearing of $${deg(b)}$ to $${R}$. Find angle $${P}${Q}${R}$.`,
          `A hiker walks from $${P}$ on a bearing of $${deg(a)}$ to $${Q}$, then turns and walks on a bearing of $${deg(b)}$ to $${R}$. Find angle $${P}${Q}${R}$.`,
          `A drone flies from $${P}$ to $${Q}$ on a bearing of $${deg(a)}$, then from $${Q}$ to $${R}$ on a bearing of $${deg(b)}$. Calculate the size of angle $${P}${Q}${R}$.`
        ]);
        const hi = Math.max(bk, b), lo = Math.min(bk, b), diff = hi - lo;
        const solution = [
          `Stand at $${Q}$. The bearing of $${P}$ from $${Q}$ is the reverse of $${deg(a)}$: $${a} ${a < 180 ? '+' : '-'} 180 = ${bk}$, so $${deg(bk)}$.`,
          `The bearing of $${R}$ from $${Q}$ is $${deg(b)}$. Angle $${P}${Q}${R}$ is the angle between these two directions.`,
          diff <= 180 ? `$${hi}^\\circ - ${lo}^\\circ = ${diff}^\\circ$, so angle $${P}${Q}${R} = ${x}^\\circ$.`
            : `$${hi}^\\circ - ${lo}^\\circ = ${diff}^\\circ$ is the reflex angle, so angle $${P}${Q}${R} = 360^\\circ - ${diff}^\\circ = ${x}^\\circ$.`
        ];
        return {
          level: 3, calc: false, prompt,
          figure: journeyFig(a, b, [P, Q, R]),
          answer: {type: 'number', value: x, unit: '°'},
          hint: `Stand at $${Q}$: find the bearing of $${P}$ from $${Q}$ first, then compare it with the bearing of $${R}$ from $${Q}$.`,
          solution
        };
      }
    },
    {
      // Map scale, then time = distance ÷ speed
      id: 'g-map-time', level: 3,
      make(r) {
        const T = r.pick([
          {who: 'A walker', verb: 'walks', speeds: [3, 4, 5, 6], scales: [10000, 20000, 25000, 50000], places: ['two campsites', 'a car park and a waterfall'], safe: [20000, 4]},
          {who: 'A cyclist', verb: 'rides', speeds: [10, 12, 15, 16, 18, 20], scales: [50000, 100000], places: ['two villages', 'a school and a lake'], safe: [100000, 10]},
          {who: 'A bus', verb: 'travels', speeds: [30, 36, 40, 45, 48, 60], scales: [100000, 200000, 250000], places: ['two towns', 'a city centre and an airport'], safe: [200000, 60]}
        ]);
        let N, d, km, s, mins, tries = 0;
        do {
          N = r.pick(T.scales); d = r.int(6, 30) / 2; s = r.pick(T.speeds);
          km = roundTo(d * N / 100000, 6); mins = roundTo(km / s * 60, 6);
        } while ((!Number.isInteger(mins) || mins < 6 || mins > 180) && ++tries < 300);
        if (!Number.isInteger(mins) || mins < 6 || mins > 180) {
          [N, s] = T.safe; d = 6; km = roundTo(d * N / 100000, 6); mins = roundTo(km / s * 60, 6);
        }
        const NN = tex.num(N), D = tex.num(d), CM = tex.num(roundTo(d * N, 6)), KM = tex.num(km);
        return {
          level: 3, calc: true,
          prompt: `On a map with scale $1 : ${NN}$, the distance between ${r.pick(T.places)} is $${D}$ cm. ${T.who} ${T.verb} this distance at an average speed of $${s}$ km/h. How long does the journey take? Give your answer in minutes.`,
          answer: {type: 'number', value: mins, unit: 'min'},
          hint: 'Find the real distance in kilometres first. Then time $=$ distance $\\div$ speed gives hours: multiply by $60$ for minutes.',
          solution: [`Real distance: $${D} \\times ${NN} = ${CM}$ cm $= ${KM}$ km`, `Time $= \\dfrac{\\text{distance}}{\\text{speed}} = \\dfrac{${KM}}{${s}}$ hours`, `$\\dfrac{${KM}}{${s}} \\times 60 = ${mins}$ minutes`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Why bearings?',
        layout: 'split',
        figure: {view: [-1.4, 4.6, -1.1, 3.9], equal: true},
        beats: [
          {say: 'A lighthouse keeper spots a boat in trouble. The rescue team needs to know exactly which way to head.',
            do: [{title: 'Bearings'}, {text: 'A boat is in trouble. Which way should the rescue team head?'},
              {draw: [{point: [0, 0], label: 'lighthouse', anchor: 's', color: 'white'}, {point: V1_BOAT, id: 'boat', label: 'boat', anchor: 'e', color: 'pink'}]}]},
          {say: 'North-east is close, but not good enough. Over kilometres of sea, a small error means missing the boat.',
            do: [{draw: {seg: [[0, 0], dir(45, 3.9)], id: 'ne', color: 'muted', dashed: true, label: 'north-east?', labelAt: 1, anchor: 'n'}},
              {text: 'North-east is too vague.', tone: 'warn'}]},
          {say: 'Instead, give a bearing: the angle turned clockwise from north. The boat is on a bearing of zero six five.',
            do: [{fade: 'ne'}, {draw: [north([0, 0], 3), {seg: [[0, 0], V1_BOAT], color: 'orange'}]},
              {draw: [{arc: [[0, 0], 1, 90, 25], color: 'yellow'}, {label: dir(32.5, 1), text: '$065^\\circ$', anchor: 'ne', color: 'yellow'}]},
              {math: '\\text{bearing } 065^\\circ', id: 'b1', note: 'one exact direction'}]}
        ]
      },
      {
        chapter: 'Three rules',
        layout: 'split',
        figure: {view: [-3.3, 3.3, -3.3, 3.6], equal: true},
        beats: [
          {say: 'Every bearing follows three rules. Rule one: start from north. Draw a north line at the point you measure from.',
            do: [{title: 'Three-figure bearings'},
              {draw: [{point: [0, 0], label: '$A$', anchor: 'nw', color: 'white'}, north([0, 0], 2.8)]},
              {text: '1. Start from **north**.'}]},
          {say: 'Rule two: turn clockwise, the way the hands of a clock move, until you face the other point.',
            do: [{draw: [{param: ['t*sind(b)', 't*cosd(b)'], t: [0, 2.6], params: {b: 0}, id: 'ray', color: 'orange'}, {arc: [[0, 0], 0.9, 90, 89.5], id: 'sw1', color: 'yellow'}]},
              {animate: {id: 'ray', to: {params: {b: 65}}, dur: 1.8}, at: 1.4}, {animate: {id: 'sw1', to: {arc: [[0, 0], 0.9, 90, 25]}, dur: 1.8}, at: 1.4},
              {text: '2. Turn **clockwise**.'}]},
          {say: 'B is sixty five degrees round. Rule three: always use three figures, so we write zero six five degrees.',
            do: [{draw: [{point: V2_B, label: '$B$', anchor: 'e', color: 'white'}, {label: dir(32.5, 0.9), text: '$065^\\circ$', anchor: 'ne', color: 'yellow'}]},
              {text: '3. Use **three figures**: $065^\\circ$.'}]},
          {say: 'The compass points have bearings too. East is zero nine zero, south is one eight zero, and west is two seven zero.',
            do: [{draw: [{seg: [[0, 0], [2.8, 0]], color: 'muted', dashed: true}, {seg: [[0, 0], [0, -2.8]], color: 'muted', dashed: true}, {seg: [[0, 0], [-2.8, 0]], color: 'muted', dashed: true},
              {label: [2.8, 0], text: '$E$', anchor: 'e', color: 'muted'}, {label: [0, -2.8], text: '$S$', anchor: 's', color: 'muted'}, {label: [-2.8, 0], text: '$W$', anchor: 'w', color: 'muted'}]},
              {math: '\\text{E } 090^\\circ \\quad \\text{S } 180^\\circ \\quad \\text{W } 270^\\circ', id: 'cp'}]},
          {say: 'Bearings can be bigger than one eight zero. To face C, keep turning clockwise, past east and past south: two hundred and forty five degrees.',
            do: [{draw: [{seg: [[0, 0], V2_C], id: 'rc', color: 'pink'}, {arc: [[0, 0], 1.85, 90, 89.5], id: 'sw2', color: 'pink'}]},
              {animate: {id: 'sw2', to: {arc: [[0, 0], 1.85, 90, -155]}, dur: 2.4}, at: 1.3},
              {draw: [{point: V2_C, label: '$C$', anchor: 'sw', color: 'white'}, {label: dir(150, 1.85), text: '$245^\\circ$', anchor: 'se', color: 'pink'}], at: 3.8}]},
          {say: 'The points in between are halfway. North-east is zero four five, and south-west is two two five.',
            do: [{math: '\\text{NE } 045^\\circ \\quad \\text{SW } 225^\\circ', id: 'ic', note: 'halfway'}]}
        ]
      },
      {
        chapter: 'Reverse bearings',
        layout: 'split',
        figure: {view: [-1.2, 5.4, -1.1, 4.7], equal: true},
        beats: [
          {say: 'The word from tells you where to stand. The bearing of B from A is zero six five: stand at A, face north, and turn.',
            do: [{title: 'Reverse bearings'},
              {draw: [{point: [0, 0], label: '$A$', anchor: 'sw', color: 'white'}, {point: V3_B, label: '$B$', anchor: 'e', color: 'white'}, north([0, 0], 2.4), {seg: [[0, 0], V3_B], color: 'blue'}]},
              {draw: [{arc: [[0, 0], 0.8, 90, 25], color: 'yellow'}, {label: dir(32.5, 0.8), text: '$065^\\circ$', anchor: 'ne', color: 'yellow'}]},
              {math: 'B \\text{ from } A:\\ 065^\\circ', id: 'r1'}]},
          {say: 'Now the bearing of A from B. Stand at B instead, and draw a new north line there. North lines are parallel.',
            do: [{draw: north(V3_B, 2.4)}, {math: 'A \\text{ from } B:\\ {?}', id: 'r2'}]},
          {say: 'Extend that line down to south. The angle between south and the line back to A is sixty five degrees again: alternate angles.',
            do: [{draw: {seg: [V3_B, V3_S], color: 'muted', dashed: true}}, {draw: [{angle: [V3_S, V3_B, [0, 0]], color: 'green'}, {label: plus(V3_B, dir(212.5, 1.25)), text: '$65^\\circ$', anchor: 'c', color: 'green'}]},
              {math: '\\text{south to } BA = 65^\\circ', id: 'r3', note: 'alternate angles'}]},
          {say: 'So from north at B, turn one hundred and eighty degrees to south, then sixty five more: two four five degrees.',
            do: [{draw: {arc: [V3_B, 1.3, 90, 89.5], id: 'bk', color: 'pink'}}, {animate: {id: 'bk', to: {arc: [V3_B, 1.3, 90, -155]}, dur: 2.2}, at: 0.8},
              {replace: 'r2', math: 'A \\text{ from } B:\\ 180 + 65 = 245^\\circ'}, {box: 'r2'}]},
          {say: 'The rule: a reverse bearing differs by one hundred and eighty. Under one eight zero, add. Otherwise, subtract.',
            do: [{text: 'Under $180^\\circ$: **add** $180^\\circ$. Otherwise: **subtract**.', tone: 'accent'}]},
          {say: 'A common slip is three hundred and sixty minus sixty five, which is two nine five. But that points north-west, nowhere near A.',
            do: [{draw: {seg: [V3_B, V3_WRONG], arrow: true, color: 'orange', dashed: true}}, {math: '360 - 65 = 295^\\circ', id: 'w', note: 'wrong way!'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-1.8, 4.1, -1.4, 4.0], equal: true},
        beats: [
          {say: 'Your turn. The bearing of Q from P is three hundred degrees.',
            do: [{title: 'Your turn'}, {math: 'Q \\text{ from } P:\\ 300^\\circ', id: 'y1'},
              {draw: [{point: V4_P, label: '$P$', anchor: 'sw', color: 'white'}, {point: V4_Q, label: '$Q$', anchor: 'sw', color: 'white'}, north(V4_P, 1.6), {seg: [V4_P, V4_Q], color: 'blue'},
                sweep(V4_P, 300, 0.85), {label: plus(V4_P, dir(150, 0.85)), text: '$300^\\circ$', anchor: 'se', color: 'yellow'}]}]},
          {say: 'Find the bearing of P from Q. Do you add one hundred and eighty, or subtract it?',
            do: [{draw: north(V4_Q, 1.6)}, {try: 'Find the bearing of $P$ from $Q$.', seconds: 8}]},
          {say: 'Three hundred is more than one eight zero, so subtract: one hundred and twenty degrees. Check the picture: from Q, P is south-east.',
            do: [{answer: '$300 - 180 = 120$, so the bearing is $120^\\circ$.'},
              {draw: [sweep(V4_Q, 120, 0.55, 'pink'), {label: plus(V4_Q, dir(60, 0.55)), text: '$120^\\circ$', anchor: 'ne', color: 'pink'}]}]}
        ]
      },
      {
        chapter: 'Scale drawings',
        layout: 'split',
        figure: {view: [-0.4, 7.4, -1.8, 5.5], equal: true},
        beats: [
          {say: 'Maps are scale drawings: every real length is shrunk by the same amount. This map’s scale is one to fifty thousand.',
            do: [{title: 'Scale drawings'},
              {draw: [{rect: [[0, 0], 7, 5.2], color: 'muted'}, {point: [0.7, 4.3], label: 'Ashby', anchor: 'e', color: 'white'}, {point: [6.2, 1.03], label: 'Burton', anchor: 'w', color: 'white'}, north([6.3, 2.9], 1.1)]},
              {math: '\\text{scale } 1 : 50\\,000', id: 's0'}]},
          {say: 'One centimetre on the map is fifty thousand centimetres in real life. That’s five hundred metres: half a kilometre.',
            do: [{math: '1 \\text{ cm} \\to 50\\,000 \\text{ cm}', id: 's1'}, {math: '= 500 \\text{ m} = 0.5 \\text{ km}', id: 's2'},
              {draw: [{seg: [[0.5, -0.7], [4.5, -0.7]], id: 'bar', color: 'white'}, ...[0.5, 1.5, 2.5, 3.5, 4.5].map(x => ({seg: [[x, -0.85], [x, -0.55]], color: 'white'})),
                {label: [0.5, -0.85], text: '$0$', anchor: 's'}, {label: [2.5, -0.85], text: '$1$ km', anchor: 's'}, {label: [4.5, -0.85], text: '$2$ km', anchor: 's'}]}]},
          {say: 'Ashby and Burton are six point four centimetres apart on the map. Multiply by fifty thousand.',
            do: [{draw: {seg: [[0.7, 4.3], [6.2, 1.03]], color: 'orange', dashed: true, label: '$6.4$ cm', anchor: 'ne'}},
              {math: '6.4 \\times 50\\,000 = 320\\,000 \\text{ cm}', id: 's3'}]},
          {say: 'Divide by one hundred for metres, then by one thousand for kilometres. The villages are three point two kilometres apart.',
            do: [{math: '= 3200 \\text{ m} = 3.2 \\text{ km}', id: 's4'}, {box: 's4'}]},
          {say: 'Careful: a kilometre is one hundred thousand centimetres. Dividing by only ten thousand gives thirty two kilometres, ten times too far.',
            do: [{math: '320\\,000 \\div 10\\,000 = 32 \\text{ km}', id: 'w'}, {strike: 'w'}, {text: 'Remember: $1$ km $= 100\\,000$ cm', tone: 'accent'}]},
          {say: 'From real life to the map, convert to centimetres and divide. Two kilometres is two hundred thousand centimetres: four centimetres on the map.',
            do: [{clear: 'all'}, {draw: [{seg: [[0.5, -0.7], [4.5, -0.7]], color: 'white'}, ...[0.5, 1.5, 2.5, 3.5, 4.5].map(x => ({seg: [[x, -0.85], [x, -0.55]], color: 'white'})), {label: [0.5, -0.85], text: '$0$', anchor: 's'}, {label: [2.5, -0.85], text: '$1$ km', anchor: 's'}, {label: [4.5, -0.85], text: '$2$ km', anchor: 's'}, {seg: [[0.5, 0.4], [4.5, 0.4]], color: 'orange', label: '$4$ cm', anchor: 'n'}]}, {math: '2 \\text{ km} = 200\\,000 \\text{ cm}', id: 'm1'}, {math: '200\\,000 \\div 50\\,000 = 4 \\text{ cm}', id: 'm2'}]},
          {say: 'Your turn. On a map with scale one to twenty five thousand, two farms are eight centimetres apart. How far apart are they really?',
            do: [{clear: 'board'}, {clear: 'figure'}, {text: 'Scale $1 : 25\\,000$. Two farms are $8$ cm apart on the map.'}, {try: 'Find the real distance in kilometres.', seconds: 8}]},
          {say: 'Eight times twenty five thousand is two hundred thousand centimetres. That is two thousand metres, or two kilometres.',
            do: [{answer: '$8 \\times 25\\,000 = 200\\,000$ cm $= 2$ km'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.2, 6.0, -2.3, 3.9], equal: true},
        beats: [
          {say: 'Exam style. A ship sails from port P on a bearing of zero seven zero for thirty kilometres, to Q.',
            do: [{title: 'Exam-style'}, {text: '$P$ to $Q$: bearing $070^\\circ$, $30$ km.'},
              {draw: [{point: [0, 0], label: '$P$', anchor: 'sw', color: 'white'}, north([0, 0], 1.8), {seg: [[0, 0], V6_Q], color: 'blue', label: '$30$ km', labelAt: 0.3, anchor: 'se'},
                {arc: [[0, 0], 0.7, 90, 20], color: 'yellow'}, {label: dir(35, 0.7), text: '$070^\\circ$', anchor: 'ne', color: 'yellow'}, {point: V6_Q, label: '$Q$', anchor: 'nw', color: 'white'}]}]},
          {say: 'Then it sails on a bearing of one six zero to R.',
            do: [{text: '$Q$ to $R$: bearing $160^\\circ$.'},
              {draw: [north(V6_Q, 1.8), {seg: [V6_Q, V6_R], color: 'blue'}, {arc: [V6_Q, 0.6, 90, -70], color: 'yellow'},
                {label: plus(V6_Q, dir(80, 0.6)), text: '$160^\\circ$', anchor: 'e', color: 'yellow'}, {point: V6_R, label: '$R$', anchor: 's', color: 'white'}]}]},
          {say: 'Part a: the bearing of P from Q. Seventy is under one eight zero, so add: two five zero degrees.',
            do: [{math: '(a)\\quad 70 + 180 = 250^\\circ', id: 'ea'}, {box: 'ea'}]},
          {say: 'Part b: angle P Q R. Draw the south line at Q. Alternate angles again: the angle between south and Q P is seventy degrees.',
            do: [{draw: {seg: [V6_Q, V6_S], color: 'muted', dashed: true}}, {draw: [{angle: [V6_S, V6_Q, [0, 0]], color: 'green'}, {label: plus(V6_Q, dir(215, 1.4)), text: '$70^\\circ$', anchor: 'c', color: 'green'}]}]},
          {say: 'On the other side, one six zero is twenty degrees short of south, so that angle is twenty. Add them: ninety degrees.',
            do: [{draw: [{angle: [V6_R, V6_Q, V6_S], color: 'pink'}, {label: plus(V6_Q, dir(150, 1.5)), text: '$20^\\circ$', anchor: 'e', color: 'pink'}]}, {math: '(b)\\quad 70 + 20 = 90^\\circ', id: 'eb'}, {box: 'eb'}]},
          {say: 'Part c: in a scale drawing, one centimetre represents five kilometres. Thirty divided by five is six centimetres.',
            do: [{math: '(c)\\quad 30 \\div 5 = 6 \\text{ cm}', id: 'ec'}, {box: 'ec'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1.2, 5.0, -0.9, 5.4], equal: true},
        beats: [
          {say: 'To recap. Bearings start from north, turn clockwise, and use three figures. The word from tells you where to stand.',
            do: [{title: 'Recap'}, {list: ['From **north**, turn **clockwise**', 'Always **three figures**: $065^\\circ$', '“From $A$” means stand at $A$']},
              {draw: [{point: [0, 0], label: '$A$', anchor: 'sw', color: 'white'}, {point: V7_B, label: '$B$', anchor: 'nw', color: 'white'}, north([0, 0], 2.2), {seg: [[0, 0], V7_B], color: 'blue'},
                {arc: [[0, 0], 0.7, 90, 25], color: 'yellow'}, {label: dir(32.5, 0.7), text: '$065^\\circ$', anchor: 'ne', color: 'yellow'}]}]},
          {say: 'A reverse bearing differs by one hundred and eighty degrees: add or subtract, so the answer stays below three hundred and sixty.',
            do: [{math: '\\text{reverse} = \\text{bearing} \\pm 180^\\circ', id: 'rc'},
              {draw: [north(V7_B, 2.2), {arc: [V7_B, 0.6, 90, -155], color: 'pink'}, {label: plus(V7_B, dir(122.5, 0.6)), text: '$245^\\circ$', anchor: 'se', color: 'pink'}]}]},
          {say: 'For maps, multiply by the scale, then convert: one hundred thousand centimetres make a kilometre. Now try the practice questions.',
            do: [{math: '1 \\text{ km} = 100\\,000 \\text{ cm}', id: 'km'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
