// Momentum (9709 P4 4.3): signed momentum p = mv in one dimension and its conservation in direct impacts, incl.
// coalescing bodies, chains of collisions and suvat before an impact. Impulse and restitution are not required;
// kinetic energy in collisions is left to al-m-energy (4.4).
import {tex, roundTo} from '../../js/gen.js';

const n = x => tex.num(roundTo(x, 6));
const par = x => (x < 0 ? `(${n(x)})` : n(x));
/** x has at most dp decimal places (no float noise). */
const nice = (x, dp) => Math.abs(x * 10 ** dp - Math.round(x * 10 ** dp)) < 1e-6;
/** A speed in prose: "$4$ m s⁻¹". */
const ms = x => `$${n(Math.abs(x))}$ m s⁻¹`;
const kg = x => `$${n(x)}$ kg`;
/** "with speeds $4$ m s⁻¹ and $2$ m s⁻¹ respectively", or "each with speed …" when they are equal. */
const speeds = (a, b) => (Math.abs(a) === Math.abs(b) ? `each with speed ${ms(a)}` : `with speeds ${ms(a)} and ${ms(b)} respectively`);
const one = x => Math.abs(x - 1) < 1e-9;
/** Coefficient times a letter, hiding a 1: cv(1, 'v') = 'v', cv(0.4, 'v') = '0.4v'. */
const cv = (c, v = 'v') => (roundTo(c, 6) === 1 ? v : `${n(c)}${v}`);
/** A mass picked as whole kilograms or as tenths of a kilogram. */
const mass = (r, dec, hi = 8) => (dec ? r.int(1, 9) / 10 : r.int(1, hi));
const E_LIST = [1, 0.5, 0.25, 0.75, 0.2, 0.4, 0.6, 0.8];   // separation/approach speed ratios: physically possible

/** Words for a body's velocity v after a collision; s0 = sign of its velocity before (0 = at rest). */
function afterWords(name, v, s0) {
  const N = `$${name}$`;
  if (Math.abs(v) < 1e-9) return `${N} comes to rest`;
  if (s0 === 0) return `${N} moves off with speed ${ms(v)}`;
  if (Math.sign(v) === s0) return `${N} continues in the same direction with speed ${ms(v)}`;
  return `the direction of motion of ${N} is reversed and it moves with speed ${ms(v)}`;
}

const COLOURS = ['blue', 'green', 'yellow'];
/** Practice-card sketch: rows [{label, bodies: [{name, m, v, dir (1, −1, 0 = at rest), ask, askM}], stuck, v, dir, ask}]. */
function sketch(rows) {
  const items = [], W = 1.4, H = 0.9, L = 2.5;
  const labelled = rows.some(row => row.label);
  const arrow = (x0, dir, y, v, ask) => {
    items.push({vector: [[x0, y], [x0 + dir * L, y]], color: ask ? 'pink' : 'orange', label: ask && v === '$v$' ? '$v$ (+ direction)' : v, anchor: 'n', labelAt: 0.4});
  };
  rows.forEach((row, k) => {
    const y = (rows.length - 1 - k) * 4;
    items.push({seg: [[0, y], [14.4, y]], color: 'white'});
    if (row.label) items.push({label: [-0.3, y + H / 2], text: row.label, anchor: 'w', color: 'muted'});
    const xs = row.stuck ? [5.85, 5.85 + W] : row.bodies.length === 3 ? [0.9, 6.6, 11.6] : [2.9, 10.2];
    row.bodies.forEach((b, i) => {
      const x = xs[i];
      items.push({rect: [[x, y], W, H], color: COLOURS[i], fill: true, ...(b.name ? {label: `$${b.name}$`} : {})});
      if (b.m && !row.stuck) items.push({label: [x + W / 2, y], text: b.m, anchor: 's', color: b.askM ? 'pink' : 'white'});
      if (row.stuck) return;
      if (!b.dir) items.push({label: [x + W / 2, y + H], text: 'at rest', anchor: 'n', color: 'muted'});
      else arrow(b.dir > 0 ? x + W + 0.1 : x - 0.1, b.dir, y + H / 2, b.v, b.ask);
    });
    if (row.stuck && row.dir) arrow(row.dir > 0 ? xs[1] + W + 0.1 : xs[0] - 0.1, row.dir, y + H / 2, row.v, row.ask);
  });
  const x0 = labelled ? -2.9 : -0.4, x1 = 14.8, y0 = -0.9, y1 = (rows.length - 1) * 4 + 1.9;
  return {view: [x0, x1, y0, y1], equal: true, aspect: Math.min(3, (x1 - x0) / (y1 - y0)), items};
}

// Video figure pieces (one scale throughout: blocks about 1.4 units wide, arrows 1.5 long).
const track = (y, x1 = 7.4) => ({seg: [[0, y], [x1, y]], color: 'white'});
const blk = (id, x, y, w, h, text, color) => ({rect: [[x, y], w, h], id, color, fill: true, label: text});
const arr = (id, x0, x1, y, text, color = 'orange') => ({vector: [[x0, y], [x1, y]], id, color, label: text, anchor: 'n'});
const head = (y, text) => ({label: [0, y], text, anchor: 'e', color: 'muted'});
const kgl = (x, y, m) => ({label: [x, y], text: `$${m}$ kg`, anchor: 's'});
const plus = y => [{vector: [[4.7, y], [6.1, y]], color: 'green'}, {label: [6.2, y], text: '$+$', anchor: 'e', color: 'green'}];
const hook = [{seg: [[-0.3, 0], [12.3, 0]], color: 'white'}, blk('A', 0.8, 0, 2, 1.2, '$3$ kg', 'blue'), blk('B', 7.6, 0, 1.6, 1, '$2$ kg', 'green'),
  arr('uA', 3, 5, 0.6, '$4$ m s⁻¹'), {label: [8.4, 1], text: 'at rest', anchor: 'n', id: 'rest', color: 'muted'}];
// Scene 4 / recap picture: 3 kg right at 4, 2 kg left at 1; afterwards stuck together.
const towardsBefore = [head(5.15, 'Before'), track(3.5), blk('a1', 0.2, 3.5, 1.4, 1, '$3$ kg', 'blue'), arr('ua', 1.75, 3.25, 4, '$4$ m s⁻¹'),
  blk('b1', 5.7, 3.5, 1.4, 0.85, '$2$ kg', 'green'), arr('ub', 5.55, 4.05, 3.925, '$1$ m s⁻¹')];
const towardsAfter = v => [head(1.65, 'After'), track(0), blk('a2', 2, 0, 1.4, 1, '$3$ kg', 'blue'), blk('b2', 3.4, 0, 1.4, 0.85, '$2$ kg', 'green'),
  arr('vv', 4.95, 6.45, 0.5, v, v === '$v$' ? 'pink' : 'green')];

export default {
  id: 'al-m-momentum',
  title: 'Momentum in direct collisions',
  unit: 'al-mechanics',
  tier: 'mechanics',
  requires: ['al-m-kinematics'],
  syllabus: {'9709': ['4.3']},
  summary: 'Use signed momentum, $p = mv$, and the conservation of momentum to find speeds, directions and masses before and after a collision on a straight line.',

  learn: {
    intro: 'Crash investigators use momentum to work out how fast cars were going before an impact, and engineers use it to design railway couplings. The key fact: in a collision, the total momentum does not change.',
    sections: [
      {
        title: 'Momentum has a direction',
        body: [
          'The **momentum** of a body is its mass times its velocity: $p = mv$. A $1200$ kg car at $15$ m s⁻¹ has momentum $18\\,000$ N s, while a $0.06$ kg tennis ball at $50$ m s⁻¹ has only $3$ N s. Momentum measures how hard something is to stop.',
          'The units are kg m s⁻¹, usually written N s (newton seconds). They are the same unit, so either is fine in an answer.',
          'Velocity has a direction, so momentum does too: it is a vector. On a straight line, choose one direction as positive. A velocity the other way is negative, and so is its momentum: $2$ kg moving left at $6$ m s⁻¹, with right positive, has momentum $2 \\times (-6) = -12$ N s.'
        ],
        formula: 'p = mv',
        tip: 'Before any working, sketch the bodies before and after the collision and draw an arrow showing which direction is positive.'
      },
      {
        title: 'Conservation of momentum',
        body: [
          'When two bodies collide, each pushes on the other. By Newton’s third law these two forces are equal in size and opposite in direction, and they act for exactly the same short time. So whatever momentum one body gains, the other loses.',
          'This is the **principle of conservation of momentum**: if no outside force acts along the line (a smooth surface, or an impact too brief for friction to matter), the total momentum just before a collision equals the total just after.',
          'With masses $m_1$ and $m_2$, velocities $u_1$ and $u_2$ before and $v_1$ and $v_2$ after, all measured with the same positive direction: $m_1u_1 + m_2u_2 = m_1v_1 + m_2v_2$.'
        ],
        formula: 'm_1u_1 + m_2u_2 = m_1v_1 + m_2v_2',
        tip: 'Momentum is conserved, but kinetic energy usually is not: some becomes sound, heat and a change of shape. Use only the momentum equation unless a question tells you more.'
      },
      {
        title: 'Bodies that coalesce',
        body: [
          'If the bodies stick together (Cambridge says they **coalesce**), they move off as one body with a single velocity $v$. The whole mass moves afterwards, so the momentum after is $(m_1 + m_2)v$.',
          'Example: $3$ kg moving right at $4$ m s⁻¹ meets $2$ kg moving left at $1$ m s⁻¹, and they stick. With right positive, the momentum before is $3(4) + 2(-1) = 10$, so $5v = 10$ and $v = 2$ m s⁻¹, to the right.'
        ],
        formula: 'm_1u_1 + m_2u_2 = (m_1 + m_2)v',
        tip: 'A body at rest has no momentum before the collision, but if the bodies stick its mass still counts afterwards.'
      },
      {
        title: 'Reading the answer',
        body: [
          'If you do not know which way a body moves after a collision, call its velocity $v$ in the positive direction and solve. The sign of the answer tells you the direction: a negative $v$ means it moves the other way.',
          'Exam questions often say that a body’s "direction of motion is reversed": its velocity changes sign. When asked for a speed and a direction, give the size and say the direction in words.',
          'In a chain of collisions, ask whether two bodies meet again. A body behind another, moving the same way, catches up only if it is moving **faster**; mass and momentum do not decide it.'
        ],
        tip: 'Sense check: just after two bodies collide, the one behind cannot be faster than the one in front (in the same direction), or it would have passed through it.'
      }
    ],
    keyFacts: [
      {label: 'Momentum (N s or kg m s⁻¹)', tex: 'p = mv'},
      {label: 'Conservation of momentum', tex: 'm_1u_1 + m_2u_2 = m_1v_1 + m_2v_2'},
      {label: 'Bodies that coalesce', tex: 'm_1u_1 + m_2u_2 = (m_1 + m_2)v'},
      {label: 'Further collision', tex: '\\text{rear body faster than front body} \\Rightarrow \\text{they collide again}'}
    ]
  },

  examples: [
    {
      title: 'Railway trucks that couple',
      level: 1,
      question: 'A railway truck of mass $6000$ kg moving at $5$ m s⁻¹ collides with a stationary truck of mass $4000$ kg. The trucks couple together. Find their speed immediately after the collision.',
      steps: [
        {text: 'Take the direction of motion as positive. The stationary truck has velocity $0$, so before the collision only the moving truck has momentum.', tex: '6000 \\times 5 + 4000 \\times 0 = 30\\,000 \\text{ N s}'},
        {text: 'The trucks couple, so afterwards they move as one body of mass $10\\,000$ kg with a single velocity $v$.', tex: '(6000 + 4000)v = 10\\,000v'},
        {text: 'Momentum is conserved: the momentum after equals the momentum before.', tex: '10\\,000v = 30\\,000 \\Rightarrow v = 3 \\text{ m s}^{-1}'},
        {text: 'Sense check: the moving truck now has to drag extra mass along, so the speed must drop below $5$ m s⁻¹. It does.'}
      ],
      answer: '$3$ m s⁻¹'
    },
    {
      title: 'Moving towards each other',
      level: 2,
      question: 'Particles $A$ and $B$, of masses $0.5$ kg and $0.3$ kg, move towards each other along a straight line on a smooth horizontal surface, with speeds $6$ m s⁻¹ and $2$ m s⁻¹ respectively. After they collide, $A$ continues in the same direction with speed $1.2$ m s⁻¹. Find the speed of $B$ after the collision and state its direction of motion.',
      steps: [
        {text: 'Take the original direction of $A$ as positive. $B$ moves the other way, so its velocity before is negative. Call $B$’s velocity after $v$, measured in the positive direction, since we do not yet know which way it goes.', tex: 'u_A = 6, \\quad u_B = -2, \\quad v_A = 1.2'},
        {text: 'Total momentum before. The minus sign means $B$’s momentum partly cancels $A$’s.', tex: '0.5(6) + 0.3(-2) = 3 - 0.6 = 2.4'},
        {text: 'Momentum is conserved, so the total after is also $2.4$.', tex: '0.5(1.2) + 0.3v = 2.4'},
        {text: 'Solve for $v$.', tex: '0.3v = 2.4 - 0.6 = 1.8 \\Rightarrow v = 6'},
        {text: '$v$ is positive, so $B$ now moves in the original direction of $A$: the direction of $B$ has been reversed.'},
        {text: 'Check: $B$ at $6$ m s⁻¹ is ahead of $A$ at $1.2$ m s⁻¹ and moving away from it, as it must be just after a collision.'}
      ],
      answer: '$6$ m s⁻¹, in the original direction of motion of $A$ (the direction of $B$ is reversed)'
    },
    {
      title: 'Exam-style: kinematics and a collision',
      level: 3,
      question: 'Particle $A$, of mass $0.2$ kg, moves along a straight horizontal track. As it passes a point $O$ its speed is $5$ m s⁻¹, and it decelerates uniformly at $1.5$ m s⁻². After travelling $3$ m from $O$, it collides with particle $B$, of mass $0.3$ kg, which is at rest. $A$ and $B$ coalesce. (a) Find the speed of $A$ just before the collision. (b) Find the speed of the combined particle immediately after the collision. (c) The combined particle continues to decelerate at $1.5$ m s⁻². Find the distance it travels before coming to rest, giving your answer correct to 3 significant figures.',
      steps: [
        {text: 'Part (a) is kinematics. We know $u$, $a$ and $s$ and want $v$, with no time involved, so use $v^2 = u^2 + 2as$. A deceleration means $a = -1.5$.', tex: 'v^2 = 5^2 + 2(-1.5)(3) = 25 - 9 = 16'},
        {text: 'Take the positive root: $A$ is still moving forwards when it reaches $B$.', tex: 'v = 4 \\text{ m s}^{-1}'},
        {text: 'Part (b): momentum is conserved in the collision. $B$ is at rest, so only $A$ has momentum before.', tex: '0.2 \\times 4 + 0.3 \\times 0 = 0.8'},
        {text: 'They coalesce, so the whole $0.5$ kg moves with one velocity $w$.', tex: '(0.2 + 0.3)w = 0.8 \\Rightarrow w = 1.6 \\text{ m s}^{-1}'},
        {text: 'Part (c) is kinematics again, now for the combined particle slowing from $1.6$ m s⁻¹ to $0$.', tex: '0^2 = 1.6^2 + 2(-1.5)s \\Rightarrow 3s = 2.56'},
        {text: 'Round only at the very end.', tex: 's = 0.8533\\ldots \\approx 0.853 \\text{ m}'}
      ],
      answer: '(a) $4$ m s⁻¹ (b) $1.6$ m s⁻¹ (c) $0.853$ m'
    }
  ],

  mistakes: [
    {
      wrong: 'A $3$ kg trolley moves right at $4$ m s⁻¹ and a $2$ kg trolley moves left at $1$ m s⁻¹. Total momentum $= 3 \\times 4 + 2 \\times 1 = 14$ N s.',
      right: 'With right positive, the left-moving trolley has velocity $-1$ m s⁻¹, so the total momentum is $3 \\times 4 + 2 \\times (-1) = 10$ N s.',
      why: 'Momentum is a vector: on a line, its sign is its direction, so bodies moving towards each other partly cancel. Test: two equal trolleys meeting head-on at equal speeds have total momentum $0$, so if they stick they stop dead. Adding sizes says they keep moving.'
    },
    {
      wrong: 'The trolleys stick together, so $3v = 10$ and $v = \\frac{10}{3}$ m s⁻¹.',
      right: 'Both trolleys move afterwards, so the momentum after is $(3 + 2)v$: $5v = 10$ and $v = 2$ m s⁻¹.',
      why: 'After coalescing, the whole $5$ kg moves at $v$. Using one mass leaves out the momentum of the other trolley. Check $v = \\frac{10}{3}$: the momentum after would be $5 \\times \\frac{10}{3} = \\frac{50}{3}$, not $10$.'
    },
    {
      wrong: 'A $1$ kg glider at $8$ m s⁻¹ hits a $3$ kg glider at rest and rebounds at $1$ m s⁻¹: $8 = 1 + 3v$, so $v = \\frac{7}{3}$ m s⁻¹.',
      right: 'Rebounds means its velocity afterwards is $-1$ m s⁻¹: $8 = -1 + 3v$, so $v = 3$ m s⁻¹.',
      why: 'A body that bounces back has reversed its direction, so its velocity changes sign. Check $v = \\frac{7}{3}$ with the correct signs: the momentum after would be $-1 + 7 = 6$, not $8$.'
    }
  ],

  questions: [
    // ---------- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'A ball of mass $0.4$ kg moves at $5$ m s⁻¹. Find the magnitude of its momentum.',
      answer: {type: 'number', value: 2, unit: 'N s'},
      hint: 'Momentum is mass times velocity. The magnitude is its size, without a sign.',
      solution: ['$p = mv = 0.4 \\times 5$', 'Magnitude of momentum $= 2$ N s (or $2$ kg m s⁻¹)']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A trolley of mass $4$ kg moves west at $3$ m s⁻¹. Taking east as the positive direction, what is its momentum?',
      answer: {type: 'mcq', choices: ['$-12$ N s', '$12$ N s', '$-\\frac{4}{3}$ N s', '$-7$ N s'], correct: 0,
        why: {1: 'West is the negative direction, so the velocity is $-3$ m s⁻¹ and the momentum must be negative too.',
          2: 'Momentum is mass **times** velocity, not mass divided by velocity.',
          3: 'You added the mass and the velocity. Momentum is their product: $4 \\times (-3)$.'}},
      hint: 'Write the velocity with a sign first: is west positive or negative here?',
      solution: ['West is negative, so $v = -3$ m s⁻¹', '$p = mv = 4 \\times (-3) = -12$ N s']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A trolley of mass $5$ kg travels east at $3$ m s⁻¹ and a trolley of mass $2$ kg travels west at $4$ m s⁻¹. Taking east as positive, find the total momentum of the two trolleys.',
      answer: {type: 'number', value: 7, unit: 'N s'},
      hint: 'Find each momentum with its sign, then add the signed values.',
      solution: ['Velocities: $+3$ m s⁻¹ and $-4$ m s⁻¹', '$5 \\times 3 + 2 \\times (-4) = 15 - 8$', 'Total momentum $= 7$ N s (east)']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A cart of mass $3$ kg moving at $8$ m s⁻¹ collides with a stationary cart of mass $5$ kg on a smooth horizontal track. The carts stick together. Find their common speed.',
      figure: sketch([{label: 'Before', bodies: [{m: kg(3), v: ms(8), dir: 1}, {m: kg(5), dir: 0}]}, {label: 'After', stuck: true, bodies: [{m: kg(3)}, {m: kg(5)}], v: '$v$', dir: 1, ask: true}]),
      answer: {type: 'number', value: 3, unit: 'm s⁻¹'},
      hint: 'Only the moving cart has momentum before. Afterwards both carts move together, so use their combined mass.',
      solution: ['Before: $3 \\times 8 + 5 \\times 0 = 24$', 'After: $(3 + 5)v = 8v$', '$8v = 24 \\Rightarrow v = 3$ m s⁻¹']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A particle of mass $0.25$ kg has momentum of magnitude $3$ N s. Find its speed.',
      answer: {type: 'number', value: 12, unit: 'm s⁻¹'},
      hint: 'Momentum is mass times speed here, so rearrange $p = mv$ to make $v$ the subject.',
      solution: ['$p = mv$, so $v = \\dfrac{p}{m}$', '$v = \\dfrac{3}{0.25} = 12$ m s⁻¹']},

    // ---------- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'A cart of mass $2$ kg moving to the right at $5$ m s⁻¹ meets a cart of mass $3$ kg moving to the left at $5$ m s⁻¹. The carts stick together. Taking the direction to the right as positive, find their common velocity.',
      figure: sketch([{label: 'Before', bodies: [{m: kg(2), v: ms(5), dir: 1}, {m: kg(3), v: ms(5), dir: -1}]}, {label: 'After', stuck: true, bodies: [{m: kg(2)}, {m: kg(3)}], v: '$v$', dir: 1, ask: true}]),
      answer: {type: 'number', value: -1, unit: 'm s⁻¹'},
      hint: 'Give the left-moving cart a negative velocity, then use the combined mass after the collision.',
      solution: ['Before: $2 \\times 5 + 3 \\times (-5) = 10 - 15 = -5$', 'After: $(2 + 3)v = 5v$', '$5v = -5 \\Rightarrow v = -1$ m s⁻¹: the carts move left at $1$ m s⁻¹']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A glider of mass $1$ kg moving at $8$ m s⁻¹ along a smooth air track hits a stationary glider of mass $3$ kg. The $1$ kg glider rebounds with speed $1$ m s⁻¹. Find the speed of the $3$ kg glider after the collision.',
      figure: sketch([{label: 'Before', bodies: [{m: kg(1), v: ms(8), dir: 1}, {m: kg(3), dir: 0}]}, {label: 'After', bodies: [{m: kg(1), v: ms(1), dir: -1}, {m: kg(3), v: '$v$', dir: 1, ask: true}]}]),
      answer: {type: 'number', value: 3, unit: 'm s⁻¹'},
      hint: 'Rebounds means it now moves the opposite way: give its velocity after a minus sign.',
      solution: ['Before: $1 \\times 8 + 3 \\times 0 = 8$', 'After: $1 \\times (-1) + 3v$', '$-1 + 3v = 8 \\Rightarrow 3v = 9 \\Rightarrow v = 3$ m s⁻¹']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'A trolley of mass $2$ kg moving at $7$ m s⁻¹ strikes a stationary trolley. They stick together and move at $2$ m s⁻¹ in the original direction. Find the mass of the stationary trolley.',
      answer: {type: 'number', value: 5, unit: 'kg'},
      hint: 'Call the unknown mass $m$. The momentum after is the combined mass times the common speed.',
      solution: ['Before: $2 \\times 7 = 14$', 'After: $(2 + m) \\times 2$', '$2(2 + m) = 14 \\Rightarrow 2 + m = 7 \\Rightarrow m = 5$ kg']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Particle $A$, of mass $3$ kg, moves to the right at $2$ m s⁻¹. Particle $B$, of mass $1$ kg, moves to the left at $8$ m s⁻¹. They collide and coalesce. Which describes the motion of the combined particle?',
      figure: sketch([{label: 'Before', bodies: [{name: 'A', m: kg(3), v: ms(2), dir: 1}, {name: 'B', m: kg(1), v: ms(8), dir: -1}]}]),
      answer: {type: 'mcq', choices: ['$0.5$ m s⁻¹ to the left', '$0.5$ m s⁻¹ to the right', '$3.5$ m s⁻¹ to the right', '$2$ m s⁻¹ to the left'], correct: 0,
        why: {1: 'With right positive, the total momentum is $6 - 8 = -2$ N s. It is negative, so the combined particle moves **left**.',
          2: '$3.5$ comes from $(6 + 8) \\div 4$: you ignored that $B$ moves the opposite way.',
          3: '$-2$ N s is the total momentum, not the velocity. Divide it by the combined mass, $4$ kg.'}},
      hint: 'Take right as positive. Is the total momentum positive or negative?',
      solution: ['Before: $3 \\times 2 + 1 \\times (-8) = -2$', 'After: $(3 + 1)v = 4v$', '$4v = -2 \\Rightarrow v = -0.5$: $0.5$ m s⁻¹ to the left']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'Particles $A$ and $B$, of masses $0.5$ kg and $1.5$ kg, move in the same direction along a straight line on a smooth horizontal surface, with speeds $4$ m s⁻¹ and $2$ m s⁻¹ respectively. $A$ catches up with $B$ and they collide. After the collision $A$ continues in the same direction with speed $1$ m s⁻¹. Find the speed of $B$ after the collision.',
      answer: {type: 'number', value: 3, unit: 'm s⁻¹'},
      hint: 'Both particles move the same way before and after, so every velocity is positive.',
      solution: ['Before: $0.5 \\times 4 + 1.5 \\times 2 = 2 + 3 = 5$', 'After: $0.5 \\times 1 + 1.5v = 0.5 + 1.5v$', '$1.5v = 4.5 \\Rightarrow v = 3$ m s⁻¹']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'Particle $A$, of mass $1$ kg, moves at $6$ m s⁻¹ towards particle $B$, of mass $2$ kg, which is at rest. After they collide, $A$ moves with speed $2$ m s⁻¹ in the opposite direction, and $B$ moves with velocity $v$ m s⁻¹. Taking the original direction of $A$ as positive, which equation is correct?',
      figure: sketch([{label: 'Before', bodies: [{name: 'A', m: kg(1), v: ms(6), dir: 1}, {name: 'B', m: kg(2), dir: 0}]}, {label: 'After', bodies: [{name: 'A', m: kg(1), v: ms(2), dir: -1}, {name: 'B', m: kg(2), v: '$v$', dir: 1, ask: true}]}]),
      answer: {type: 'mcq', choices: ['$6 = -2 + 2v$', '$6 = 2 + 2v$', '$6 = 3v$', '$6 = -2 + v$'], correct: 0,
        why: {1: '$A$ moves the opposite way afterwards, so its velocity is $-2$, not $+2$.',
          2: '$3v$ treats the particles as if they stuck together. They separate, with different velocities.',
          3: 'Add momenta, not velocities: $B$’s momentum is $2 \\times v = 2v$.'}},
      hint: 'Momentum before $=$ momentum after. What is the sign of $A$’s velocity after the collision?',
      solution: ['Before: $1 \\times 6 + 2 \\times 0 = 6$', 'After: $1 \\times (-2) + 2v$', 'So $6 = -2 + 2v$ (which gives $v = 4$)']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'Particles $A$ and $B$ move in the same direction along a straight line, with $A$ behind $B$. $A$ has mass $0.5$ kg and speed $1.5$ m s⁻¹. $B$ has mass $2$ kg and speed $1.2$ m s⁻¹. Will $A$ collide with $B$?',
      answer: {type: 'mcq', choices: ['Yes: $A$ is faster than $B$, so the gap between them closes.', 'No: $B$ has more momentum than $A$, so $B$ pulls away.', 'No: $A$ is lighter, so it cannot catch a heavier particle.', 'Yes: $A$ has more momentum than $B$.'], correct: 0,
        why: {1: 'Whether the gap closes depends only on the velocities. $B$’s larger momentum comes from its larger mass, not from its speed.',
          2: 'Mass does not matter for catching up, only velocity: $1.5 > 1.2$, so the gap shrinks.',
          3: '$A$ has $0.5 \\times 1.5 = 0.75$ N s and $B$ has $2 \\times 1.2 = 2.4$ N s, so this is false. In any case, momentum does not decide it: speed does.'}},
      hint: 'The gap between them changes at a rate set by their velocities alone.',
      solution: ['$A$ moves at $1.5$ m s⁻¹ and $B$ at $1.2$ m s⁻¹, in the same direction', 'The gap closes at $1.5 - 1.2 = 0.3$ m s⁻¹', 'So yes, $A$ catches up with $B$']},
    {id: 'q13', level: 2, calc: false,
      prompt: 'A bullet of mass $25$ g is fired horizontally at $320$ m s⁻¹ into a block of wood of mass $1.975$ kg, which is at rest on a smooth horizontal surface. The bullet becomes embedded in the block. Find the speed of the block and bullet immediately afterwards.',
      answer: {type: 'number', value: 4, unit: 'm s⁻¹'},
      hint: 'Change grams to kilograms first. Embedded means the bullet and block coalesce.',
      solution: ['$25$ g $= 0.025$ kg', 'Before: $0.025 \\times 320 = 8$', 'After: $(0.025 + 1.975)v = 2v$', '$2v = 8 \\Rightarrow v = 4$ m s⁻¹']},

    // ---------- Level 3
    {id: 'q14', level: 3, calc: true,
      prompt: 'Two particles $A$ and $B$, of masses $0.2$ kg and $0.5$ kg, move towards each other along a straight line on a smooth horizontal plane, with speeds $6$ m s⁻¹ and $2$ m s⁻¹ respectively. After the collision, the direction of motion of $B$ is reversed and it moves with speed $1$ m s⁻¹. Taking the original direction of motion of $A$ as positive, find the velocity of $A$ after the collision.',
      figure: sketch([{label: 'Before', bodies: [{name: 'A', m: kg(0.2), v: ms(6), dir: 1}, {name: 'B', m: kg(0.5), v: ms(2), dir: -1}]}, {label: 'After', bodies: [{name: 'A', m: kg(0.2), v: '$v$', dir: 1, ask: true}, {name: 'B', m: kg(0.5), v: ms(1), dir: 1}]}]),
      answer: {type: 'number', value: -1.5, unit: 'm s⁻¹'},
      hint: 'Before the collision $B$’s velocity is negative; afterwards it is positive. Then equate total momentum before and after.',
      solution: ['Signed velocities: $u_A = 6$, $u_B = -2$, $v_B = 1$', 'Before: $0.2(6) + 0.5(-2) = 1.2 - 1 = 0.2$', 'After: $0.2v + 0.5(1) = 0.2 \\Rightarrow 0.2v = -0.3$', '$v = -1.5$ m s⁻¹: $A$ moves back the way it came at $1.5$ m s⁻¹']},
    {id: 'q15', level: 3, calc: true,
      prompt: 'Three particles $A$, $B$ and $C$, of masses $0.3$ kg, $0.2$ kg and $0.4$ kg, lie in that order in a straight line on a smooth horizontal surface. $B$ and $C$ are at rest. $A$ is projected towards $B$ with speed $4$ m s⁻¹. After $A$ collides with $B$, $A$ continues in the same direction with speed $0.8$ m s⁻¹. $B$ then collides with $C$, and $B$ and $C$ coalesce. Find the speed of the combined particle.',
      figure: sketch([{bodies: [{name: 'A', m: kg(0.3), v: ms(4), dir: 1}, {name: 'B', m: kg(0.2), dir: 0}, {name: 'C', m: kg(0.4), dir: 0}]}]),
      answer: {type: 'number', value: 1.6, unit: 'm s⁻¹'},
      hint: 'Take one collision at a time. Find the speed of $B$ after the first collision, then use it in the second.',
      solution: ['First collision: $0.3 \\times 4 = 0.3 \\times 0.8 + 0.2v_B$', '$0.2v_B = 1.2 - 0.24 = 0.96 \\Rightarrow v_B = 4.8$ m s⁻¹', 'Second collision: $0.2 \\times 4.8 = (0.2 + 0.4)V$', '$V = 0.96 \\div 0.6 = 1.6$ m s⁻¹ (and $A$, at $0.8$ m s⁻¹, never catches it)']},
    {id: 'q16', level: 3, calc: true,
      prompt: 'A particle $P$ of mass $0.4$ kg moves along a straight horizontal track. As it passes a point $O$ its speed is $7$ m s⁻¹, and it decelerates uniformly at $2$ m s⁻². After travelling $6$ m from $O$, it collides with a particle $Q$ of mass $0.6$ kg, which is at rest. $P$ and $Q$ coalesce. Find the speed of the combined particle immediately after the collision.',
      answer: {type: 'number', value: 2, unit: 'm s⁻¹'},
      hint: 'First find the speed of $P$ when it reaches $Q$ with $v^2 = u^2 + 2as$, then use conservation of momentum.',
      solution: ['$v^2 = 7^2 + 2(-2)(6) = 49 - 24 = 25$, so $P$ hits $Q$ at $5$ m s⁻¹', 'Before: $0.4 \\times 5 = 2$', 'After: $(0.4 + 0.6)w = w$', '$w = 2$ m s⁻¹']},
    {id: 'q17', level: 3, calc: true,
      prompt: 'Particle $P$, of mass $0.5$ kg, moving with speed $4$ m s⁻¹, collides directly with particle $Q$, of mass $m$ kg, which is moving towards $P$ with speed $1$ m s⁻¹. After the collision, $P$ moves with speed $0.5$ m s⁻¹ with its direction of motion reversed, and $Q$ moves with speed $2$ m s⁻¹, also with its direction of motion reversed. Find $m$.',
      figure: sketch([{label: 'Before', bodies: [{name: 'P', m: kg(0.5), v: ms(4), dir: 1}, {name: 'Q', m: '$m$ kg', askM: true, v: ms(1), dir: -1}]}, {label: 'After', bodies: [{name: 'P', m: kg(0.5), v: ms(0.5), dir: -1}, {name: 'Q', m: '$m$ kg', askM: true, v: ms(2), dir: 1}]}]),
      answer: {type: 'number', value: 0.75},
      hint: 'Take $P$’s original direction as positive and give each of the four velocities its sign. The unknown mass appears on both sides.',
      solution: ['Signed velocities: $u_P = 4$, $u_Q = -1$, $v_P = -0.5$, $v_Q = 2$', 'Before: $0.5(4) + m(-1) = 2 - m$', 'After: $0.5(-0.5) + 2m = -0.25 + 2m$', '$2 - m = -0.25 + 2m \\Rightarrow 3m = 2.25 \\Rightarrow m = 0.75$']}
  ],

  generators: [
    {
      // Signed momentum of one body: mass × velocity, with the sign set by the stated positive direction
      id: 'g-momentum', level: 1,
      make(r) {
        const ctx = r.pick([
          {noun: 'A trolley', m: r.int(2, 9), v: r.int(2, 9)},
          {noun: 'A ball', m: r.int(1, 6) / 10, v: r.int(3, 15)},
          {noun: 'A car', m: r.int(8, 15) * 100, v: r.int(10, 25)},
          {noun: 'A particle', m: r.int(2, 9) / 10, v: r.int(2, 12)},
          {noun: 'A cyclist and her bicycle', m: r.int(14, 19) * 5, v: r.int(4, 10), plural: true}
        ]);
        const pair = r.pick([['east', 'west'], ['north', 'south'], ['to the right', 'to the left']]);
        const posIdx = r.int(0, 1), moveIdx = r.int(0, 1), s = posIdx === moveIdx ? 1 : -1;
        const pos = pair[posIdx], dir = pair[moveIdx];
        const posPhrase = pos.replace('to the ', '');
        const {m, v} = ctx, p = roundTo(s * m * v, 6);
        const what = ctx.plural ? `${ctx.noun}, of total mass ${kg(m)}, move` : `${ctx.noun} of mass ${kg(m)} moves`;
        const dirName = dir.startsWith('to ') ? `Moving ${dir}` : dir[0].toUpperCase() + dir.slice(1);
        return {
          level: 1, calc: false,
          prompt: `${what} ${dir} at ${ms(v)}. Taking ${posPhrase} as the positive direction, find ${ctx.plural ? 'their' : 'its'} momentum.`,
          answer: {type: 'number', value: p, unit: 'N s'},
          hint: 'Momentum is mass times velocity. Decide first whether this velocity counts as positive or negative.',
          solution: [`${dirName} is the ${s > 0 ? 'positive' : 'negative'} direction, so $v = ${n(s * v)}$ m s⁻¹`, `$p = mv = ${n(m)} \\times ${par(s * v)} = ${n(p)}$ N s`]
        };
      }
    },
    {
      // A moving body hits a stationary one and they coalesce: find the common speed
      id: 'g-stationary', level: 1,
      make(r) {
        const mode = r.pick(['trolley', 'particle', 'truck', 'clay']);
        let m1 = 3, m2 = 2, u = 5;   // fallback: v = 3
        for (let k = 0; k < 300; k++) {
          const a = mode === 'truck' ? r.int(2, 9) * 1000 : mode === 'trolley' ? r.int(1, 9) : r.int(1, 9) / 10;
          const b = mode === 'truck' ? r.int(1, 8) * 1000 : mode === 'clay' ? r.int(1, 6) : mode === 'trolley' ? r.int(1, 9) : r.int(1, 9) / 10;
          const c = mode === 'clay' ? r.int(5, 20) : r.int(2, 12);
          if (a !== b && !one(a + b) && nice(a * c / (a + b), 2)) { m1 = a; m2 = b; u = c; break; }
        }
        const M = roundTo(m1 + m2, 6), p = roundTo(m1 * u, 6), V = roundTo(p / M, 6);
        const prompt = {
          trolley: `A trolley of mass ${kg(m1)} moving at ${ms(u)} along a straight horizontal track collides with a stationary trolley of mass ${kg(m2)}. The trolleys couple together. Find their common speed after the collision.`,
          particle: `Particle $A$, of mass ${kg(m1)}, moves with speed ${ms(u)} on a smooth horizontal plane and collides with particle $B$, of mass ${kg(m2)}, which is at rest. The particles coalesce. Find the speed of the combined particle.`,
          truck: `A railway truck of mass ${kg(m1)} moving at ${ms(u)} runs into a stationary truck of mass ${kg(m2)}, and the two trucks couple together. Find their speed just after the collision.`,
          clay: `A lump of clay of mass ${kg(m1)}, moving horizontally at ${ms(u)}, hits a block of mass ${kg(m2)} resting on smooth ice and sticks to it. Find the speed of the block immediately after the impact.`
        }[mode];
        return {
          level: 1, calc: mode !== 'trolley',
          prompt,
          figure: sketch([{label: 'Before', bodies: [{m: kg(m1), v: ms(u), dir: 1}, {m: kg(m2), dir: 0}]}, {label: 'After', stuck: true, bodies: [{m: kg(m1)}, {m: kg(m2)}], v: '$v$', dir: 1, ask: true}]),
          answer: {type: 'number', value: V, unit: 'm s⁻¹'},
          hint: 'Only the moving body has momentum before. Afterwards the two move together, so use the total mass.',
          solution: [`Before: $${n(m1)} \\times ${n(u)} + ${n(m2)} \\times 0 = ${n(p)}$`, `After: $(${n(m1)} + ${n(m2)})v = ${cv(M)}$`, `$${cv(M)} = ${n(p)} \\Rightarrow v = ${n(V)}$ m s⁻¹`]
        };
      }
    },
    {
      // Two bodies coalesce, head-on or catching up: velocity of the combined body with a stated positive direction
      id: 'g-coalesce', level: 2,
      make(r) {
        const towards = r.chance(0.7), trolleys = towards && r.chance(0.4);
        const [A, B] = r.pick([['A', 'B'], ['P', 'Q']]);
        let m1 = 3, m2 = 2, u1 = 4, u2 = -1;   // fallback, head-on: v = 2
        if (!towards) { m1 = 3; m2 = 1; u1 = 6; u2 = 2; }   // fallback, catching up: v = 5
        for (let k = 0; k < 300; k++) {
          const dec = r.chance(0.5), a = mass(r, dec), b = mass(r, dec), p = r.int(2, 9);
          const q = towards ? -r.int(1, 9) : r.int(1, p - 1), X = (a * p + b * q) / (a + b);
          if (a !== b && !one(a + b) && Math.abs(X) > 1e-9 && nice(X, 2)) { m1 = a; m2 = b; u1 = p; u2 = q; break; }
        }
        const M = roundTo(m1 + m2, 6), P = roundTo(m1 * u1 + m2 * u2, 6), V = roundTo(P / M, 6);
        const fig = sketch([{label: 'Before', bodies: [{name: trolleys ? '' : A, m: kg(m1), v: ms(u1), dir: 1}, {name: trolleys ? '' : B, m: kg(m2), v: ms(u2), dir: Math.sign(u2)}]}]);
        if (!towards) {
          return {
            level: 2, calc: true,
            prompt: `Particle $${A}$, of mass ${kg(m1)}, moving with speed ${ms(u1)}, catches up and collides with particle $${B}$, of mass ${kg(m2)}, which is moving in the same direction with speed ${ms(u2)}. The particles coalesce. Find the speed of the combined particle.`,
            figure: fig,
            answer: {type: 'number', value: V, unit: 'm s⁻¹'},
            hint: 'Both particles move the same way, so both momenta are positive. Afterwards the whole mass moves together.',
            solution: [`Before: $${n(m1)} \\times ${n(u1)} + ${n(m2)} \\times ${n(u2)} = ${n(P)}$`, `After: $(${n(m1)} + ${n(m2)})v = ${cv(M)}$`, `$v = ${n(P)} \\div ${n(M)} = ${n(V)}$ m s⁻¹`]
          };
        }
        const posB = r.chance(0.35), s = posB ? -1 : 1, v = roundTo(s * V, 6);
        const posName = trolleys ? (posB ? 'west' : 'east') : `the original direction of motion of $${posB ? B : A}$`;
        const negName = trolleys ? (posB ? 'east' : 'west') : `the original direction of $${posB ? A : B}$`;
        const prompt = trolleys
          ? `A trolley of mass ${kg(m1)} moving east at ${ms(u1)} collides head-on with a trolley of mass ${kg(m2)} moving west at ${ms(u2)}. The trolleys stick together. Taking ${posName} as positive, find their velocity immediately after the collision.`
          : `Particles $${A}$ and $${B}$, of masses ${kg(m1)} and ${kg(m2)}, move towards each other along a straight line on a smooth horizontal plane, ${speeds(u1, u2)}. The particles collide and coalesce. Taking ${posName} as positive, find the velocity of the combined particle immediately after the collision.`;
        return {
          level: 2, calc: true,
          prompt, figure: fig,
          answer: {type: 'number', value: v, unit: 'm s⁻¹'},
          hint: 'One of the two velocities must be negative. After the collision, the whole mass moves with one velocity.',
          solution: [`With ${posName} positive, the velocities before are $${n(s * u1)}$ and $${n(s * u2)}$ m s⁻¹`,
            `Before: $${n(m1)} \\times ${par(s * u1)} + ${n(m2)} \\times ${par(s * u2)} = ${n(s * P)}$`,
            `After: $(${n(m1)} + ${n(m2)})v = ${cv(M)}$`,
            `$v = ${n(s * P)} \\div ${n(M)} = ${n(v)}$ m s⁻¹${v < 0 ? `: negative, so the combined ${trolleys ? 'trolleys move' : 'particle moves'} in ${negName}` : ''}`]
        };
      }
    },
    {
      // The bodies separate: one velocity after is given in words, find the other (signed)
      id: 'g-after', level: 2,
      make(r) {
        const [A, B] = r.pick([['A', 'B'], ['P', 'Q']]);
        const kind = r.pick(['rest', 'towards', 'towards', 'same']), askB = r.chance(0.6);
        let m1 = 2, m2 = 1, u1 = 6, u2 = 0, v1 = 2, v2 = 8;   // fallback (B at rest)
        if (kind === 'towards') { m1 = 0.5; m2 = 0.3; u1 = 6; u2 = -2; v1 = 1.2; v2 = 6; }
        if (kind === 'same') { m1 = 0.5; m2 = 1.5; u1 = 4; u2 = 2; v1 = 1; v2 = 3; }
        for (let k = 0; k < 300; k++) {
          const dec = r.chance(0.5), a = mass(r, dec, 6), b = mass(r, dec, 6), p = r.int(2, 10);
          const q = kind === 'rest' ? 0 : kind === 'towards' ? -r.int(1, 8) : r.int(1, p - 1);
          const w = r.pick(E_LIST) * (p - q), P = a * p + b * q;
          const x1 = (P - b * w) / (a + b), x2 = (P + a * w) / (a + b);
          if (a !== b && nice(x1, 1) && nice(x2, 1) && Math.abs(askB ? x2 : x1) > 1e-9) { m1 = a; m2 = b; u1 = p; u2 = q; v1 = roundTo(x1, 6); v2 = roundTo(x2, 6); break; }
        }
        const P = roundTo(m1 * u1 + m2 * u2, 6);
        const setup = {
          rest: `Particle $${A}$, of mass ${kg(m1)}, moves with speed ${ms(u1)} on a smooth horizontal surface and collides directly with particle $${B}$, of mass ${kg(m2)}, which is at rest.`,
          towards: `Particles $${A}$ and $${B}$, of masses ${kg(m1)} and ${kg(m2)}, move towards each other along a straight line on a smooth horizontal surface, ${speeds(u1, u2)}, and collide.`,
          same: `Particles $${A}$ and $${B}$, of masses ${kg(m1)} and ${kg(m2)}, move in the same direction along a straight line on a smooth horizontal surface, with $${A}$ behind $${B}$. $${A}$ has speed ${ms(u1)} and $${B}$ has speed ${ms(u2)}. $${A}$ catches up with $${B}$ and they collide.`
        }[kind];
        const given = askB ? afterWords(A, v1, 1) : afterWords(B, v2, Math.sign(u2));
        const X = askB ? B : A, ans = askB ? v2 : v1;
        const afterLine = askB
          ? `After: $${n(m1)} \\times ${par(v1)} + ${cv(m2)} = ${n(P)}$, so $${cv(m2)} = ${n(P - m1 * v1)}$`
          : `After: $${cv(m1)} + ${n(m2)} \\times ${par(v2)} = ${n(P)}$, so $${cv(m1)} = ${n(P - m2 * v2)}$`;
        const where = ans > 1e-9 ? `in the original direction of $${A}$` : ans < -1e-9 ? `opposite to the original direction of $${A}$` : 'so it is at rest';
        const arrowFor = (v, ask) => (ask ? {v: '$v$', dir: 1, ask: true} : Math.abs(v) < 1e-9 ? {dir: 0} : {v: ms(v), dir: Math.sign(v)});
        return {
          level: 2, calc: true,
          prompt: `${setup} After the collision, ${given}. Taking the original direction of motion of $${A}$ as positive, find the velocity of $${X}$ after the collision.`,
          figure: sketch([{label: 'Before', bodies: [{name: A, m: kg(m1), v: ms(u1), dir: 1}, {name: B, m: kg(m2), ...arrowFor(u2, false)}]},
            {label: 'After', bodies: [{name: A, m: kg(m1), ...arrowFor(v1, !askB)}, {name: B, m: kg(m2), ...arrowFor(v2, askB)}]}]),
          answer: {type: 'number', value: ans, unit: 'm s⁻¹'},
          hint: `Write every velocity with its sign (the original direction of $${A}$ is positive), then set the momentum before equal to the momentum after.`,
          solution: [`Signed velocities: $u_{${A}} = ${n(u1)}$, $u_{${B}} = ${n(u2)}$, $v_{${askB ? A : B}} = ${n(askB ? v1 : v2)}$`,
            `Before: $${n(m1)} \\times ${par(u1)} + ${n(m2)} \\times ${par(u2)} = ${n(P)}$`,
            afterLine,
            `$v = ${n(ans)}$ m s⁻¹ (${where})`]
        };
      }
    },
    {
      // Unknown mass from conservation of momentum (coalescing, or separating with one body at rest)
      id: 'g-mass', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          let m1 = 2, m2 = 3, u = 5, V = 2;   // fallback
          for (let k = 0; k < 300; k++) {
            const dec = r.chance(0.5), a = mass(r, dec), b = mass(r, dec), c = r.int(1, 6), x = (a + b) * c / a;
            if (a !== b && nice(x, 1) && x <= 20) { m1 = a; m2 = b; V = c; u = roundTo(x, 6); break; }
          }
          const p = roundTo(m1 * u, 6), trolley = r.chance(0.5), [nA, nB] = trolley ? ['', ''] : ['A', 'B'];
          return {
            level: 2, calc: true,
            prompt: trolley
              ? `A trolley of mass ${kg(m1)} moving at ${ms(u)} collides with a stationary trolley. The trolleys couple together and move off at ${ms(V)}. Find the mass of the stationary trolley.`
              : `Particle $A$, of mass ${kg(m1)}, moving with speed ${ms(u)}, collides with particle $B$, which is at rest. The particles coalesce and move with speed ${ms(V)}. Find the mass of $B$.`,
            figure: sketch([{label: 'Before', bodies: [{name: nA, m: kg(m1), v: ms(u), dir: 1}, {name: nB, m: '$m$ kg', askM: true, dir: 0}]},
              {label: 'After', stuck: true, bodies: [{name: nA, m: kg(m1)}, {name: nB, m: '$m$ kg', askM: true}], v: ms(V), dir: 1}]),
            answer: {type: 'number', value: m2, unit: 'kg'},
            hint: 'Call the unknown mass $m$. After the collision the combined mass moves with the common speed.',
            solution: [`Before: $${n(m1)} \\times ${n(u)} = ${n(p)}$`, `After: $(${n(m1)} + m) \\times ${n(V)}$`, `$${n(m1)} + m = ${n(p)} \\div ${n(V)} = ${n(m1 + m2)}$`, `$m = ${n(m2)}$ kg`]
          };
        }
        let m1 = 1, m2 = 2, u = 6, v1 = -2, v2 = 4;   // fallback (e = 1)
        for (let k = 0; k < 300; k++) {
          const dec = r.chance(0.5), a = mass(r, dec, 6), b = mass(r, dec, 6), c = r.int(2, 10), e = r.pick(E_LIST);
          const x1 = (a - e * b) * c / (a + b), x2 = a * (1 + e) * c / (a + b);
          if (a !== b && nice(x1, 1) && nice(x2, 1)) { m1 = a; m2 = b; u = c; v1 = roundTo(x1, 6); v2 = roundTo(x2, 6); break; }
        }
        const P = roundTo(m1 * u, 6);
        return {
          level: 2, calc: true,
          prompt: `Particle $A$, of mass ${kg(m1)}, moving with speed ${ms(u)}, collides directly with particle $B$, of mass $m$ kg, which is at rest. After the collision, ${afterWords('A', v1, 1)}, and $B$ moves with speed ${ms(v2)}. Find $m$.`,
          figure: sketch([{label: 'Before', bodies: [{name: 'A', m: kg(m1), v: ms(u), dir: 1}, {name: 'B', m: '$m$ kg', askM: true, dir: 0}]},
            {label: 'After', bodies: [{name: 'A', m: kg(m1), ...(Math.abs(v1) < 1e-9 ? {dir: 0} : {v: ms(v1), dir: Math.sign(v1)})}, {name: 'B', m: '$m$ kg', askM: true, v: ms(v2), dir: 1}]}]),
          answer: {type: 'number', value: m2},
          hint: 'Take the original direction of $A$ as positive, and give the velocity of $A$ after the collision its correct sign (zero, positive or negative).',
          solution: [`Signed velocities after: $v_A = ${n(v1)}$, $v_B = ${n(v2)}$`, `Before: $${n(m1)} \\times ${n(u)} = ${n(P)}$`,
            `After: $${n(m1)} \\times ${par(v1)} + ${cv(v2, 'm')} = ${n(P)}$`, `$${cv(v2, 'm')} = ${n(P - m1 * v1)} \\Rightarrow m = ${n(m2)}$`]
        };
      }
    },
    {
      // A chain of two collisions: A hits B (they separate), then B hits C and they coalesce
      id: 'g-chain', level: 3,
      make(r) {
        let mA = 0.3, mB = 0.2, mC = 0.4, u = 4, vA = 0.8, vB = 4.8;   // fallback (e = 1)
        for (let k = 0; k < 400; k++) {
          const dec = r.chance(0.6), a = mass(r, dec, 6), b = mass(r, dec, 6), c = mass(r, dec, 6), p = r.int(2, 10), e = r.pick(E_LIST);
          const x1 = (a - e * b) * p / (a + b), x2 = a * (1 + e) * p / (a + b), X = b * x2 / (b + c);
          if (a !== b && b !== c && !one(b) && !one(b + c) && nice(x1, 2) && nice(x2, 2) && nice(X, 2)) { mA = a; mB = b; mC = c; u = p; vA = roundTo(x1, 6); vB = roundTo(x2, 6); break; }
        }
        const V = roundTo(mB * vB / (mB + mC), 6), sph = r.chance(0.5), noun = sph ? 'small spheres' : 'particles', it = `the combined ${sph ? 'sphere' : 'particle'}`;
        const again = vA > V + 1e-9
          ? `$A$ ($${n(vA)}$ m s⁻¹) is faster than ${it}, so it will collide with it again`
          : `$v_A = ${n(vA)} \\le ${n(V)}$, so $A$ does not catch ${it}: no further collision`;
        return {
          level: 3, calc: true,
          prompt: `Three ${noun} $A$, $B$ and $C$, of masses ${kg(mA)}, ${kg(mB)} and ${kg(mC)}, lie in that order in a straight line on a smooth horizontal surface. $B$ and $C$ are at rest. $A$ is projected towards $B$ with speed ${ms(u)}. After $A$ collides with $B$, ${afterWords('A', vA, 1)}. $B$ then collides with $C$, and the two ${noun} coalesce. Find the speed of ${it}.`,
          figure: sketch([{bodies: [{name: 'A', m: kg(mA), v: ms(u), dir: 1}, {name: 'B', m: kg(mB), dir: 0}, {name: 'C', m: kg(mC), dir: 0}]}]),
          answer: {type: 'number', value: V, unit: 'm s⁻¹'},
          hint: 'One collision at a time: find the speed of $B$ after it is hit by $A$, then use that speed for the collision with $C$.',
          solution: [`First collision: $${n(mA)} \\times ${n(u)} = ${n(mA)} \\times ${par(vA)} + ${cv(mB, 'v_B')}$`,
            `$${cv(mB, 'v_B')} = ${n(mA * u - mA * vA)} \\Rightarrow v_B = ${n(vB)}$ m s⁻¹`,
            `Second collision: $${n(mB)} \\times ${n(vB)} = (${n(mB)} + ${n(mC)})V$`,
            `$V = ${n(mB * vB)} \\div ${n(mB + mC)} = ${n(V)}$ m s⁻¹`,
            `Check: ${again}.`]
        };
      }
    },
    {
      // Constant deceleration before the impact (suvat), then the bodies coalesce
      id: 'g-suvat', level: 3,
      make(r) {
        const [A, B] = r.pick([['P', 'Q'], ['A', 'B']]), byTime = r.chance(0.5);
        let m1 = 0.4, m2 = 0.6, U0 = 7, acc = 2, s = 6, t = 1, w = 5;   // fallback (distance form)
        for (let k = 0; k < 400; k++) {
          const dec = r.chance(0.6), a = mass(r, dec, 6), b = mass(r, dec, 6), d = r.pick([0.5, 1, 1.5, 2, 2.5, 3]), ww = r.int(2, 8);
          let Ui, ok = true, si = 0, ti = 0;
          if (byTime) { ti = r.int(1, 4); Ui = ww + d * ti; } else { Ui = r.int(ww + 1, ww + 5); si = (Ui * Ui - ww * ww) / (2 * d); ok = nice(si, 1) && si <= 40; }
          if (ok && a !== b && !one(a + b) && nice(a * ww / (a + b), 2)) { m1 = a; m2 = b; acc = d; w = ww; U0 = roundTo(Ui, 6); s = roundTo(si, 6); t = ti; break; }
        }
        const p = roundTo(m1 * w, 6), M = roundTo(m1 + m2, 6), V = roundTo(p / M, 6);
        const when = byTime ? `$${t}$ s later` : `After travelling $${n(s)}$ m from $O$`;
        const kin = byTime
          ? `Speed at impact: $v = u + at = ${n(U0)} - ${n(acc)} \\times ${t} = ${w}$ m s⁻¹`
          : `Speed at impact: $v^2 = u^2 + 2as = ${n(U0)}^2 - 2 \\times ${n(acc)} \\times ${n(s)} = ${w * w}$, so $v = ${w}$ m s⁻¹`;
        return {
          level: 3, calc: true,
          prompt: `A particle $${A}$ of mass ${kg(m1)} moves along a straight horizontal track. As it passes a point $O$ its speed is ${ms(U0)}, and it decelerates uniformly at $${n(acc)}$ m s⁻². ${when}, it collides with a particle $${B}$ of mass ${kg(m2)}, which is at rest. $${A}$ and $${B}$ coalesce. Find the speed of the combined particle immediately after the collision.`,
          answer: {type: 'number', value: V, unit: 'm s⁻¹'},
          hint: `First use a constant-acceleration formula to find the speed of $${A}$ when it reaches $${B}$ (the acceleration is negative). Then use conservation of momentum.`,
          solution: [kin, `Before: $${n(m1)} \\times ${w} = ${n(p)}$`, `After: $(${n(m1)} + ${n(m2)})V = ${cv(M, 'V')}$`, `$V = ${n(p)} \\div ${n(M)} = ${n(V)}$ m s⁻¹`]
        };
      }
    }
  ],

  video: {
    scenes: [
      {
        chapter: 'The big question',
        layout: 'figure',
        figure: {view: [-0.5, 12.5, -0.9, 3.3], equal: true},
        beats: [
          {say: 'A three kilogram trolley rolls at four metres per second towards a two kilogram trolley, which is standing still.',
            do: [{title: 'Momentum in collisions'},
              {draw: hook},
              {text: 'A $3$ kg trolley at $4$ m s⁻¹ meets a $2$ kg trolley at rest.'}]},
          {say: 'They hit, and the couplings lock them together.',
            do: [{fade: 'uA'}, {fade: 'rest'}, {animate: {id: 'A', to: {rect: [[5.6, 0], 2, 1.2]}, dur: 1.2}}]},
          {say: 'Then they roll off as one. But how fast? Speed alone cannot tell us. We need a new idea: momentum.',
            do: [{animate: {id: 'A', to: {rect: [[8, 0], 2, 1.2]}, dur: 1.4}, at: 0.2}, {animate: {id: 'B', to: {rect: [[10, 0], 1.6, 1]}, dur: 1.4}, at: 0.2},
              {draw: arr('v0', 8.8, 10.8, 1.75, '$v = ?$', 'pink'), at: 1.8}, {text: 'How fast do they move off together?', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'What is momentum?',
        layout: 'split',
        figure: {view: [-0.4, 6.6, -1, 6.6], equal: true},
        beats: [
          {say: 'Momentum is mass times velocity. We write p equals m v. Its units are kilogram metres per second, also called newton seconds.',
            do: [{title: 'What is momentum?'}, {draw: [track(3.4, 6.2), blk('ma', 0.4, 3.4, 1.8, 1.1, '$3$ kg', 'blue'), arr('va', 2.4, 4.4, 3.95, '$4$ m s⁻¹')]},
              {math: 'p = mv', id: 'p', note: 'mass $\\times$ velocity'}, {text: 'Units: kg m s⁻¹, also written N s.'}]},
          {say: 'Our three kilogram trolley at four metres per second has momentum three times four: twelve newton seconds.',
            do: [{math: '\\cblue{p = 3 \\times 4 = 12}', id: 'pA'}, {highlight: 'ma'}]},
          {say: 'But velocity has a direction, so momentum does too. Before anything else, choose a positive direction. Here, right is positive.',
            do: [{draw: [{vector: [[0.4, 6], [2.4, 6]], id: 'pos', color: 'green'}, {label: [2.6, 6], text: 'positive', anchor: 'e', color: 'green'}]},
              {text: 'Choose a **positive direction** first.', tone: 'accent'}]},
          {say: 'This two kilogram trolley moves left at six metres per second. Its velocity is minus six, so its momentum is minus twelve.',
            do: [{draw: [track(0, 6.2), blk('mb', 4, 0, 1.5, 0.95, '$2$ kg', 'green'), arr('vb', 3.8, 1.8, 0.475, '$6$ m s⁻¹')]},
              {math: '\\cgreen{p = 2 \\times (-6) = -12}', id: 'pB'}]},
          {say: 'Same size, opposite directions. The minus sign carries the direction, so never drop it.',
            do: [{draw: [{label: [3.1, 3.4], text: '$p = +12$', anchor: 's', color: 'blue'}, {label: [3.1, 0], text: '$p = -12$', anchor: 's', color: 'green'}]},
              {box: 'pB'}, {text: 'The sign **is** the direction.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Conservation',
        layout: 'figure',
        figure: {view: [-0.5, 12.5, -0.9, 3.3], equal: true},
        beats: [
          {say: 'Here is the key law. When two bodies collide, the total momentum just before equals the total momentum just after.',
            do: [{title: 'Conservation of momentum'},
              {draw: hook},
              {math: '\\text{total momentum before} = \\text{total momentum after}', id: 'law'}]},
          {say: 'Why? During the impact, each trolley pushes the other with an equal force, in the opposite direction, for the same split second.',
            do: [{fade: 'uA'}, {fade: 'rest'}, {animate: {id: 'A', to: {rect: [[5.6, 0], 2, 1.2]}, dur: 1.2}},
              {draw: [arr('F1', 7.75, 9.05, 1.6, '$F$', 'pink'), arr('F2', 7.45, 6.15, 1.6, '$F$', 'pink')], at: 1.7}]},
          {say: 'So whatever momentum the two kilogram trolley gains, the three kilogram trolley loses. The total stays the same.',
            do: [{text: 'Equal and opposite pushes: what one gains, the other loses.', tone: 'accent'}, {highlight: 'F1'}, {highlight: 'F2'}]},
          {say: 'Afterwards they move together: five kilograms, all at one velocity, v.',
            do: [{fade: 'F1'}, {fade: 'F2'}, {animate: {id: 'A', to: {rect: [[8, 0], 2, 1.2]}, dur: 1.4}, at: 0.5}, {animate: {id: 'B', to: {rect: [[10, 0], 1.6, 1]}, dur: 1.4}, at: 0.5}]},
          {say: 'Before: three times four, plus two times zero, makes twelve. After: five v. So five v equals twelve.',
            do: [{draw: arr('v1', 8.8, 10.8, 1.75, '$v$', 'pink')}, {math: '3 \\times 4 + 2 \\times 0 = 5v', id: 'eq'}]},
          {say: 'Divide by five: v is two point four metres per second. That answers our opening question.',
            do: [{math: 'v = 12 \\div 5 = 2.4 \\text{ m s}^{-1}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-0.4, 7.8, -0.6, 6.4], equal: true},
        beats: [
          {say: 'Now the two kilogram trolley moves towards the other one at one metre per second. They collide and stick. Find their velocity afterwards.',
            do: [{title: 'Moving towards each other'}, {draw: towardsBefore}, {text: '$3$ kg at $4$ m s⁻¹ meets $2$ kg at $1$ m s⁻¹. They stick.'}]},
          {say: 'Step one: choose a positive direction. Take right as positive, so the two kilogram trolley has velocity minus one.',
            do: [{draw: plus(5.9)}, {math: 'u_1 = 4, \\quad u_2 = -1', id: 'u', note: 'right is positive'}]},
          {say: 'Step two: total momentum before. Three times four, plus two times minus one, is ten.',
            do: [{math: '3(4) + 2(-1) = 10', id: 'before', note: 'before'}]},
          {say: 'Step three: after. They stick, so they share one velocity, v, and the moving mass is five kilograms.',
            do: [{draw: towardsAfter('$v$')}, {math: '(3 + 2)v = 5v', id: 'after', note: 'after'}]},
          {say: 'Step four: equate them. Five v equals ten, so v is two. It is positive, so they move right at two metres per second.',
            do: [{math: '5v = 10 \\Rightarrow v = 2', id: 'ans'}, {box: 'ans'}, {fade: 'vv'}, {draw: arr('v2', 4.95, 6.45, 0.5, '$2$ m s⁻¹', 'green')}]},
          {say: 'Sense check: there was more momentum to the right before, so moving right afterwards makes sense.',
            do: [{text: 'Check: more momentum was to the right, so they move right.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-0.4, 7.8, -0.6, 6.4], equal: true},
        beats: [
          {say: 'Your turn. A two kilogram cart at six metres per second hits a four kilogram cart at rest, and they stick together.',
            do: [{title: 'Your turn'}, {text: '$2$ kg at $6$ m s⁻¹ hits $4$ kg at rest. They stick.'},
              {draw: [head(5.15, 'Before'), track(3.5), blk('c1', 0.2, 3.5, 1.3, 0.9, '$2$ kg', 'blue'), arr('uc', 1.65, 3.15, 3.95, '$6$ m s⁻¹'),
                blk('d1', 5.6, 3.5, 1.6, 1.1, '$4$ kg', 'green'), {label: [6.4, 4.6], text: 'at rest', anchor: 'n', color: 'muted'}]},
              {draw: [head(1.65, 'After'), track(0), blk('c2', 2, 0, 1.3, 0.9, '$2$ kg', 'blue'), blk('d2', 3.3, 0, 1.6, 1.1, '$4$ kg', 'green'),
                arr('vc', 5.05, 6.55, 0.55, '$v$', 'pink')]}]},
          {say: 'Find their common speed. Total momentum before, then the combined mass after.',
            do: [{try: 'Find their common speed $v$.', seconds: 8}]},
          {say: 'Before: two times six is twelve. After: six v. So v is two metres per second.',
            do: [{answer: '$2 \\times 6 = (2 + 4)v$, so $6v = 12$ and $v = 2$ m s⁻¹'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 7.8, -0.9, 6.4], equal: true},
        beats: [
          {say: 'Exam style. Particles P and Q, of masses nought point four and nought point six kilograms, move towards each other at five and three metres per second.',
            do: [{title: 'Exam-style'},
              {draw: [head(5.15, 'Before'), track(3.5), blk('p1', 0.2, 3.5, 1.3, 0.9, '$P$', 'blue'), kgl(0.85, 3.5, 0.4), arr('up', 1.65, 3.15, 3.95, '$5$ m s⁻¹'),
                blk('q1', 5.7, 3.5, 1.5, 1.05, '$Q$', 'green'), kgl(6.45, 3.5, 0.6), arr('uq', 5.55, 4.05, 4.025, '$3$ m s⁻¹')]},
              {text: '$P$ and $Q$ collide head-on.'}]},
          {say: 'After the collision, P moves at one metre per second, with its direction reversed. Find the speed and direction of Q.',
            do: [{draw: [head(1.65, 'After'), track(0), blk('p2', 1.7, 0, 1.3, 0.9, '$P$', 'blue'), kgl(2.35, 0, 0.4), arr('vp', 1.55, 0.05, 0.45, '$1$ m s⁻¹'),
              blk('q2', 4.6, 0, 1.5, 1.05, '$Q$', 'green'), kgl(5.35, 0, 0.6), arr('vq', 6.25, 7.6, 0.525, '$v$', 'pink')]},
              {text: 'Find the speed and direction of $Q$.'}]},
          {say: 'Take P’s original direction as positive. Then Q starts with velocity minus three, and P ends with velocity minus one.',
            do: [{draw: plus(5.9)}, {math: 'u_Q = -3, \\quad v_P = -1', id: 'sg', note: 'right is positive'}]},
          {say: 'Momentum before: nought point four times five, plus nought point six times minus three. That is two minus one point eight: nought point two.',
            do: [{math: '0.4(5) + 0.6(-3) = 0.2', id: 'b', note: 'before'}]},
          {say: 'Momentum after: nought point four times minus one, plus nought point six v. This must also be nought point two.',
            do: [{math: '0.4(-1) + 0.6v = 0.2', id: 'a', note: 'after'}]},
          {say: 'So nought point six v is nought point six, and v is one. It is positive: Q moves at one metre per second in P’s original direction.',
            do: [{math: '0.6v = 0.6 \\Rightarrow v = 1', id: 'ans'}, {box: 'ans'}, {fade: 'vq'}, {draw: arr('vq2', 6.25, 7.6, 0.525, '$1$ m s⁻¹', 'green')}]},
          {say: 'So Q’s direction has been reversed too. In the exam, state both the speed and the direction.',
            do: [{text: '$Q$: $1$ m s⁻¹, direction reversed.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Now the classic mistakes. Back to the trolleys moving towards each other. Adding three times four and two times one gives fourteen.',
            do: [{title: 'Common mistakes'}, {text: '$3$ kg right at $4$ m s⁻¹, and $2$ kg left at $1$ m s⁻¹.'},
              {math: '3 \\times 4 + 2 \\times 1 = 14', id: 'w1', note: 'wrong: directions ignored'}, {strike: 'w1'}]},
          {say: 'That ignores direction. Give every velocity its sign before you multiply: the total is ten.',
            do: [{math: '3 \\times 4 + 2 \\times (-1) = 10', id: 'r1', note: 'sign every velocity'}, {box: 'r1'}]},
          {say: 'Next: they stick, so some students write three v equals ten. But both trolleys move, so use the total mass, five.',
            do: [{math: '3v = 10', id: 'w2', note: 'wrong: only one mass'}, {strike: 'w2'}, {math: '(3 + 2)v = 10 \\Rightarrow v = 2', id: 'r2', note: 'both move together'}]},
          {say: 'And when a body bounces back, its velocity afterwards is negative. Forget that sign, and the answer is wrong.',
            do: [{text: 'Bounces back? Its velocity after is **negative**.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.4, 7.8, -0.6, 6.4], equal: true},
        beats: [
          {say: 'To recap. Momentum is mass times velocity, and its sign shows its direction.',
            do: [{title: 'Recap'}, {math: 'p = mv', id: 'p', note: 'the sign is the direction'}, {draw: [...towardsBefore, ...plus(5.9)]}]},
          {say: 'In any collision, total momentum before equals total momentum after. If the bodies stick, they share one velocity.',
            do: [{math: 'm_1u_1 + m_2u_2 = m_1v_1 + m_2v_2', id: 'law'}, {box: 'law'}, {draw: towardsAfter('$2$ m s⁻¹')}]},
          {say: 'So: choose a positive direction, sign every velocity, and use the combined mass when bodies coalesce.',
            do: [{list: ['Choose a positive direction', 'Sign every velocity first', 'Coalesce? Use the combined mass']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
