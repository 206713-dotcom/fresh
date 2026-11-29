// Linear equations and formulae (0580/0607 Core C2.5, also needed for E2.5): solving linear equations in one unknown
// (brackets, unknowns on both sides, one numerical denominator), forming equations from words and diagrams, and
// changing the subject of simple formulae (the subject appears once, with no power or root). Equations with several
// fractions or algebraic denominators (E2.5.3) and harder rearranging (E2.5.7) are left to algebra-fractions;
// simultaneous equations to linear-systems; inequalities to inequalities.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "+ 5" or "- 5", for joining a number onto an expression. */
const pm = n => (n < 0 ? `- ${tex.num(-n)}` : `+ ${tex.num(n)}`);
/** ax + b as TeX with spaced signs, e.g. lin(3, -5) → 3x - 5. */
const lin = (a, b, v = 'x') => {
  const t = tex.poly([a, 0], v);
  if (a === 0) return tex.num(b);
  return b === 0 ? t : `${t} ${pm(b)}`;
};
/** The move that removes "+ b" from a side. */
const undo = b => (b > 0 ? `Subtract $${tex.num(b)}$ from both sides` : `Add $${tex.num(-b)}$ to both sides`);
/** "Divide both sides by m: x = s", or just "So x = s" when the coefficient is already 1. */
const lastStep = (m, v, s) => (m > 1 ? `Divide both sides by $${m}$: $${v} = ${tex.num(s)}$` : `So $${v} = ${tex.num(s)}$`);

/** A rectangle with its length under it and its width to its right (practice cards). */
const rectFigure = (bottom, side) => ({
  view: [-0.5, 8.7, -1.0, 3.3], equal: true,
  items: [
    {rect: [[0, 0], 6, 2.8], color: 'blue', fill: true},
    {label: [3, -0.1], text: bottom, anchor: 's'},
    {label: [6.1, 1.4], text: side, anchor: 'e'}
  ]
});

// ---- Balance pictures (video). A bag holds x (blue); a small cube weighs 1 (pink).
/** Balance scales centred on x = 0: a base, a post and a beam whose top edge is at height `top`. */
const r3 = v => Math.round(v * 1000) / 1000;
const scales = (half, top, k = 1) => [
  {rect: [[r3(-0.8 * k), 0], r3(1.6 * k), r3(0.15 * k)], color: 'muted', fill: true},
  {rect: [[r3(-0.08 * k), r3(0.15 * k)], r3(0.16 * k), r3(top - 0.31 * k)], color: 'muted', fill: true},
  {rect: [[-half, r3(top - 0.16 * k)], 2 * half, r3(0.16 * k)], color: 'white', fill: true}
];
/** One bag labelled x. */
const bag = (x, y, id, w = 1.0, h = 1.4) => ({rect: [[x, y], w, h], id, color: 'blue', fill: true, label: '$x$'});
/**
 * A block of unit cubes as ONE filled polygon (so a single fade removes it): the outline plus zero-area spikes
 * that trace the grid lines between the cubes.
 */
const cubes = (x, y, cols, rows, s, id) => {
  const W = cols * s, H = rows * s, pts = [[x, y], [x + W, y], [x + W, y + H]];
  for (let i = cols - 1; i >= 1; i--) pts.push([x + i * s, y + H], [x + i * s, y], [x + i * s, y + H]);
  pts.push([x, y + H]);
  for (let j = rows - 1; j >= 1; j--) pts.push([x, y + j * s], [x + W, y + j * s], [x, y + j * s]);
  return {poly: pts.map(([a, b]) => [r3(a), r3(b)]), id, color: 'pink', fill: true};
};
const dash = (a, b) => ({seg: [a, b], color: 'muted', dashed: true});
const ring = (x, y, w, h) => ({rect: [[x, y], w, h], color: 'yellow', dashed: true});

// ---- Function machines (video): values at x = 0.6, 6.6, 12.6 and operation boxes centred at 3.6 and 9.6.
const MV = [0.6, 6.6, 12.6], MB = [3.6, 9.6];
const mVal = (i, y, t) => ({label: [MV[i], y], text: t});
const mOp = (i, y, t, color) => ({rect: [[MB[i] - 1, y - 0.5], 2, 1], color, fill: true, label: t});
const mArrow = (x1, x2, y) => ({vector: [[x1, y], [x2, y]], color: 'muted'});
/** A whole machine running forwards: v0 → [op1] → v1 → [op2] → v2. */
const forwards = (y, [v0, o1, v1, o2, v2], color = 'blue') => [
  mVal(0, y, v0), mArrow(1.4, 2.5, y), mOp(0, y, o1, color), mArrow(4.7, 5.8, y),
  mVal(1, y, v1), mArrow(7.4, 8.5, y), mOp(1, y, o2, color), mArrow(10.7, 11.8, y), mVal(2, y, v2)];
/** Running backwards, first half (right side): v2 ← … → [undo op2] → v1, drawn right to left. */
const backFirst = (y, [v2, o2, v1], color = 'green') => [
  mVal(2, y, v2), mArrow(11.8, 10.7, y), mOp(1, y, o2, color), mArrow(8.5, 7.4, y), mVal(1, y, v1)];
/** Running backwards, second half (left side): → [undo op1] → v0. */
const backSecond = (y, [o1, v0], color = 'green') => [
  mArrow(5.8, 4.7, y), mOp(0, y, o1, color), mArrow(2.5, 1.4, y), mVal(0, y, v0)];

// ---- Generator data
const FORMULAE = [
  {f: 'v = u + at', s: 't', value: '(v-u)/a', vars: ['v', 'u', 'a'],
    hint: 'First get the $at$ term on its own, then undo the multiplication by $a$.',
    steps: ['Subtract $u$ from both sides: $v - u = at$', 'Divide both sides by $a$: $t = \\dfrac{v - u}{a}$']},
  {f: 'v = u + at', s: 'a', value: '(v-u)/t', vars: ['v', 'u', 't'],
    hint: 'First get the $at$ term on its own, then undo the multiplication by $t$.',
    steps: ['Subtract $u$ from both sides: $v - u = at$', 'Divide both sides by $t$: $a = \\dfrac{v - u}{t}$']},
  {f: 'y = mx + c', s: 'x', value: '(y-c)/m', vars: ['y', 'm', 'c'],
    hint: 'Undo adding $c$ first, then the multiplication by $m$.',
    steps: ['Subtract $c$ from both sides: $y - c = mx$', 'Divide both sides by $m$: $x = \\dfrac{y - c}{m}$']},
  {f: 'y = mx + c', s: 'c', value: 'y-m*x', vars: ['y', 'm', 'x'],
    hint: 'Only one term has to move. Which operation undoes adding $mx$?',
    steps: ['Subtract $mx$ from both sides: $y - mx = c$', 'So $c = y - mx$']},
  {f: 'P = 2(l + w)', s: 'l', value: 'P/2-w', vars: ['P', 'w'],
    hint: 'Undo the $\\times 2$ first by dividing both sides by $2$.',
    steps: ['Divide both sides by $2$: $\\dfrac{P}{2} = l + w$', 'Subtract $w$ from both sides: $l = \\dfrac{P}{2} - w$',
      'This can also be written $l = \\dfrac{P - 2w}{2}$.']},
  {f: 'A = \\dfrac{bh}{2}', s: 'b', value: '2A/h', vars: ['A', 'h'],
    hint: 'Undo the division by $2$ first, then the multiplication by $h$.',
    steps: ['Multiply both sides by $2$: $2A = bh$', 'Divide both sides by $h$: $b = \\dfrac{2A}{h}$']},
  {f: 'V = IR', s: 'R', value: 'V/I', vars: ['V', 'I'],
    hint: 'What is $R$ multiplied by? Undo that on both sides.',
    steps: ['$R$ is multiplied by $I$, so divide both sides by $I$: $R = \\dfrac{V}{I}$']},
  {f: 'C = 2\\pi r', s: 'r', value: 'C/(2*pi)', vars: ['C'],
    hint: '$2\\pi$ is just a number. Undo the multiplication by it.',
    steps: ['$r$ is multiplied by $2\\pi$, so divide both sides by $2\\pi$: $r = \\dfrac{C}{2\\pi}$']},
  {f: 'p = 3q - r', s: 'q', value: '(p+r)/3', vars: ['p', 'r'],
    hint: 'Undo subtracting $r$ first, then the multiplication by $3$.',
    steps: ['Add $r$ to both sides: $p + r = 3q$', 'Divide both sides by $3$: $q = \\dfrac{p + r}{3}$']},
  {f: 'k = \\dfrac{m + n}{2}', s: 'm', value: '2k-n', vars: ['k', 'n'],
    hint: 'The whole of $m + n$ is divided by $2$. Undo that first.',
    steps: ['Multiply both sides by $2$: $2k = m + n$', 'Subtract $n$ from both sides: $m = 2k - n$']},
  {f: 's = \\dfrac{(u + v)t}{2}', s: 't', value: '2s/(u+v)', vars: ['s', 'u', 'v'],
    hint: 'Undo the division by $2$ first. Then $t$ is multiplied by the whole bracket $(u + v)$.',
    steps: ['Multiply both sides by $2$: $2s = (u + v)t$', 'Divide both sides by $(u + v)$: $t = \\dfrac{2s}{u + v}$']}
];
const PAIRS = [['y', 'x'], ['p', 'q'], ['s', 't'], ['w', 'n'], ['V', 'h']];

const HIRE = [
  {thing: 'a bike', n: 'h', noun: 'hours', unit: 'h'},
  {thing: 'a kayak', n: 'h', noun: 'hours', unit: 'h'},
  {thing: 'a car', n: 'd', noun: 'days', unit: 'days'},
  {thing: 'a camping pitch', n: 'n', noun: 'nights'}
];
const PEOPLE = [['Mei', 'she', 'her'], ['Ravi', 'he', 'his'], ['Aisha', 'she', 'her'], ['Tom', 'he', 'his'], ['Siti', 'she', 'her'], ['Daniel', 'he', 'his']];
const PLACES = ['a concert', 'a museum', 'a theme park', 'the cinema', 'a football match'];
const cap = s => s[0].toUpperCase() + s.slice(1);

export default {
  id: 'linear-equations',
  title: 'Linear equations and formulae',
  unit: 'algebra',
  tier: 'core',
  requires: ['expand-factor'],
  syllabus: {'0580': ['C2.5', 'E2.5'], '0607': ['C2.5', 'E2.5']},
  summary: 'Solve linear equations, including brackets and unknowns on both sides, form equations from problems and change the subject of simple formulae.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'An equation turns a puzzle into something you can solve step by step: how far a taxi went for a \\$15 fare, or how wide a garden must be. Rearranging a formula turns it round, so that it answers the question you actually have.',
    sections: [
      {
        title: 'Keep the balance',
        body: [
          'An **equation** says that two things are equal, like a balance with the same weight on each side. In $3x + 2 = 11$, three bags of $x$ and $2$ small weights balance $11$ small weights.',
          'You may do anything to an equation as long as you do the **same to both sides**: add, subtract, multiply or divide by the same number. The balance stays level, so the equation stays true.',
          'Choose moves that leave $x$ on its own. Take $2$ from both sides: $3x = 9$. Divide both sides by $3$: $x = 3$.',
          'Which move comes first? Think of $3x + 2$ as a machine: start with $x$, multiply by $3$, then add $2$. To get back to $x$, undo the steps in **reverse order** with the **inverse operations**: subtract $2$ first, then divide by $3$.'
        ],
        formula: 'ax + b = c \\quad\\Rightarrow\\quad ax = c - b \\quad\\Rightarrow\\quad x = \\dfrac{c - b}{a}',
        tip: 'Check every answer by substituting it into the **original** equation: $3 \\times 3 + 2 = 11$ $\\checkmark$.'
      },
      {
        title: 'Brackets, fractions and unknowns on both sides',
        body: [
          'If there is a bracket, expand it first: $4(x - 2) = 2x + 6$ becomes $4x - 8 = 2x + 6$. The $4$ multiplies **both** terms in the bracket.',
          'If $x$ is on both sides, collect the $x$ terms on one side. Subtract the smaller one, $2x$, from both sides: $2x - 8 = 6$. Now it is a two-step equation: $2x = 14$, so $x = 7$.',
          'Taking away the smaller $x$ term keeps the coefficient of $x$ positive. In $5 - 2x = 3x + 21$, add $2x$ to both sides: $5 = 5x + 21$, so $5x = -16$ and $x = -3.2$. Answers can be negative, or not whole.',
          'A fraction is a division, so undo it by multiplying. In $\\dfrac{x + 3}{2} = 7$ the whole of $x + 3$ is divided by $2$, so multiply both sides by $2$: $x + 3 = 14$, and $x = 11$.'
        ],
        tip: 'Write one step per line, with the $=$ signs lined up. Every line should still be a true equation.'
      },
      {
        title: 'Forming equations',
        body: [
          'To solve a problem given in words, choose a letter for the unknown and say what it stands for. Write the facts as an equation, solve it, then answer the question that was asked, with units.',
          'A rectangle is $(2x + 3)$ cm long and $(x - 1)$ cm wide, and its perimeter is $34$ cm. The perimeter is two lengths and two widths, so $2(2x + 3) + 2(x - 1) = 34$. That gives $6x + 4 = 34$, so $x = 5$: the rectangle is $13$ cm by $4$ cm.'
        ],
        tip: 'The value of $x$ is often not the final answer. Re-read the question: does it want $x$, a length, an angle or an area?'
      },
      {
        title: 'Changing the subject of a formula',
        body: [
          'A **formula** is an equation that links letters, such as $v = u + at$. Here $v$ is the **subject**: it is on its own on one side.',
          'To make $t$ the subject, use the same balancing moves to get $t$ on its own. $t$ is multiplied by $a$, then $u$ is added, so undo in reverse: subtract $u$ from both sides to get $v - u = at$, then divide both sides by $a$.',
          'Dividing a side by $a$ divides **all** of it, so the whole of $v - u$ goes on top of the fraction: $t = \\dfrac{v - u}{a}$.'
        ],
        formula: 'v = u + at \\quad\\Rightarrow\\quad t = \\dfrac{v - u}{a}',
        tip: 'Test a rearranged formula with numbers. If $u = 2$, $a = 3$ and $t = 4$, then $v = 14$, and $\\dfrac{14 - 2}{3} = 4$ $\\checkmark$.'
      }
    ],
    keyFacts: [
      {label: 'Keep the balance: do the same to both sides', tex: 'ax + b = c \\quad\\Rightarrow\\quad x = \\dfrac{c - b}{a}'},
      {label: 'Unknowns on both sides: subtract the smaller $x$ term', tex: 'ax + b = cx + d \\quad\\Rightarrow\\quad (a - c)x = d - b'},
      {label: 'Clear a fraction by multiplying both sides', tex: '\\dfrac{x + p}{q} = r \\quad\\Rightarrow\\quad x + p = qr'},
      {label: 'Changing the subject of $v = u + at$', tex: 't = \\dfrac{v - u}{a}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A two-step equation',
      level: 1,
      question: 'Solve $5x - 7 = 18$.',
      steps: [
        {text: '$x$ has been multiplied by $5$, then $7$ has been taken away. Undo the last step first: add $7$ to both sides.', tex: '5x - 7 + 7 = 18 + 7 \\quad\\Rightarrow\\quad 5x = 25'},
        {text: 'Now $x$ is multiplied by $5$, so divide both sides by $5$.', tex: 'x = 25 \\div 5 = 5'},
        {text: 'Check in the original equation: the left-hand side should come to $18$.', tex: '5 \\times 5 - 7 = 25 - 7 = 18 \\quad\\checkmark'}
      ],
      answer: '$x = 5$'
    },
    {
      title: 'Brackets and unknowns on both sides',
      level: 2,
      question: 'Solve $5 - 2x = 3(x + 7)$.',
      steps: [
        {text: 'Expand the bracket first: the $3$ multiplies both $x$ and $7$.', tex: '5 - 2x = 3x + 21'},
        {text: 'There are $x$ terms on both sides. Add $2x$ to both sides, so all the $x$s are on the right with a positive coefficient.', tex: '5 = 5x + 21'},
        {text: 'Subtract $21$ from both sides to leave the $x$ term on its own.', tex: '-16 = 5x'},
        {text: 'Divide both sides by $5$. A negative answer that is not a whole number is fine.', tex: 'x = -\\dfrac{16}{5} = -3.2'},
        {text: 'Check: $5 - 2(-3.2) = 5 + 6.4 = 11.4$ and $3(-3.2 + 7) = 3 \\times 3.8 = 11.4$, so both sides match.'}
      ],
      answer: '$x = -3.2$'
    },
    {
      title: 'Exam-style: form and solve',
      level: 3,
      question: 'A rectangle is $(2x + 3)$ cm long and $(x - 1)$ cm wide. Its perimeter is $34$ cm. Form an equation in $x$ and solve it. Then find the area of the rectangle.',
      steps: [
        {text: 'The perimeter is the distance all the way round: two lengths and two widths. Write that as an equation.', tex: '2(2x + 3) + 2(x - 1) = 34'},
        {text: 'Expand both brackets, then collect like terms.', tex: '4x + 6 + 2x - 2 = 34 \\quad\\Rightarrow\\quad 6x + 4 = 34'},
        {text: 'Subtract $4$ from both sides, then divide both sides by $6$.', tex: '6x = 30 \\quad\\Rightarrow\\quad x = 5'},
        {text: '$x$ is not the final answer: the question asks for the area. Substitute $x = 5$ to find the sides.', tex: '\\text{length} = 2(5) + 3 = 13 \\text{ cm}, \\qquad \\text{width} = 5 - 1 = 4 \\text{ cm}'},
        {text: 'Multiply the length by the width. Sense check: $13 + 4 + 13 + 4 = 34$ $\\checkmark$', tex: '\\text{Area} = 13 \\times 4 = 52 \\text{ cm}^2'}
      ],
      answer: '$x = 5$, and the area is $52$ cm².'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Moving a number across the $=$ sign without changing the operation: $3x + 4 = 19$, so $3x = 19 + 4 = 23$.',
      right: 'Undo adding $4$ by subtracting $4$ from **both** sides: $3x = 19 - 4 = 15$, so $x = 5$.',
      why: 'To remove the added $4$ you do the opposite, subtract $4$, and you do it to both sides to keep the balance. Check: $x = \\frac{23}{3}$ gives $3x + 4 = 27$, not $19$.'
    },
    {
      wrong: 'Multiplying only the first term in a bracket: $4(x - 2) = 2x + 6$, so $4x - 2 = 2x + 6$ and $x = 4$.',
      right: 'The $4$ multiplies both terms: $4x - 8 = 2x + 6$, so $2x = 14$ and $x = 7$.',
      why: 'Four lots of $x - 2$ is four $x$s and four $-2$s. Check $x = 4$ in the original: $4(4 - 2) = 8$, but $2(4) + 6 = 14$.'
    },
    {
      wrong: 'Dividing only part of a side when changing the subject: $v = u + at$, so $t = v - \\dfrac{u}{a}$.',
      right: 'Subtract $u$ first, then divide the **whole** of $v - u$ by $a$: $t = \\dfrac{v - u}{a}$.',
      why: 'Dividing a side by $a$ divides every term on it. Test with $u = 2$, $a = 3$, $t = 4$, so $v = 14$: $\\dfrac{14 - 2}{3} = 4$ $\\checkmark$, but $14 - \\dfrac{2}{3}$ is not $4$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Solve $3x + 4 = 19$.',
      answer: {type: 'number', value: 5},
      hint: 'Undo adding $4$ first, on both sides. Then undo the multiplication by $3$.',
      solution: ['Subtract $4$ from both sides: $3x = 15$', 'Divide both sides by $3$: $x = 5$', 'Check: $3 \\times 5 + 4 = 19$ $\\checkmark$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'What is the best first step to solve $5x - 8 = 27$?',
      answer: {type: 'mcq', choices: ['Add $8$ to both sides', 'Subtract $8$ from both sides', 'Add $8$ to the left-hand side only', 'Subtract $5$ from both sides'], correct: 0,
        why: {1: 'The $8$ is being subtracted, so undo it with the opposite operation: add $8$.',
          2: 'Whatever you do to one side you must do to the other, or the two sides stop being equal.',
          3: 'The $5$ multiplies $x$; it is not added to it. Subtracting $5$ gives $5x - 13 = 22$, which has not removed anything.'}},
      hint: 'Which operation was done to $5x$ last? Undo that first, on both sides.',
      solution: ['$5x$ has had $8$ taken away, so add $8$ to both sides: $5x = 35$.', 'Then divide both sides by $5$: $x = 7$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Solve $\\dfrac{x}{4} - 3 = 2$.',
      answer: {type: 'number', value: 20},
      hint: 'Undo subtracting $3$ first. Then $\\dfrac{x}{4}$ means $x \\div 4$: what undoes dividing?',
      solution: ['Add $3$ to both sides: $\\dfrac{x}{4} = 5$', 'Multiply both sides by $4$: $x = 20$', 'Check: $20 \\div 4 - 3 = 5 - 3 = 2$ $\\checkmark$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Solve $2(x + 5) = 18$.',
      answer: {type: 'number', value: 4},
      hint: 'Expand the bracket (the $2$ multiplies **both** terms), or divide both sides by $2$ first.',
      solution: ['Expand: $2x + 10 = 18$', 'Subtract $10$ from both sides: $2x = 8$', 'Divide both sides by $2$: $x = 4$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve $4x + 15 = 3$.',
      answer: {type: 'number', value: -3},
      hint: 'Subtract $15$ from both sides. The answer can be negative.',
      solution: ['Subtract $15$ from both sides: $4x = 3 - 15 = -12$', 'Divide both sides by $4$: $x = -3$', 'Check: $4(-3) + 15 = -12 + 15 = 3$ $\\checkmark$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Solve $5x + 3 = 2x + 18$.',
      answer: {type: 'number', value: 5},
      hint: 'Collect the $x$ terms on one side first: take $2x$ from both sides.',
      solution: ['Subtract $2x$ from both sides: $3x + 3 = 18$', 'Subtract $3$ from both sides: $3x = 15$', 'Divide both sides by $3$: $x = 5$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve $4(x - 2) = 2x + 6$.',
      answer: {type: 'mcq', choices: ['$x = 7$', '$x = 4$', '$x = -1$', '$x = \\frac{7}{3}$'], correct: 0,
        why: {1: 'The $4$ multiplies both terms in the bracket: $4(x - 2) = 4x - 8$, not $4x - 2$.',
          2: 'To undo $-8$, add $8$ to both sides: $2x = 6 + 8 = 14$, not $6 - 8$.',
          3: 'To move $2x$ to the left you subtract it from both sides, giving $2x = 14$. Adding it makes $6x$, which is wrong.'}},
      hint: 'Expand the bracket first, then collect the $x$ terms on one side.',
      solution: ['Expand: $4x - 8 = 2x + 6$', 'Subtract $2x$ from both sides: $2x - 8 = 6$', 'Add $8$ to both sides: $2x = 14$, so $x = 7$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve $\\dfrac{2x - 1}{3} = 5$.',
      answer: {type: 'number', value: 8},
      hint: 'The whole of $2x - 1$ is divided by $3$. Undo that first by multiplying both sides by $3$.',
      solution: ['Multiply both sides by $3$: $2x - 1 = 15$', 'Add $1$ to both sides: $2x = 16$', 'Divide both sides by $2$: $x = 8$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Solve $7x + 2 = 3x + 4$.',
      answer: {type: 'number', value: 0.5},
      hint: 'Collect the $x$ terms on the left and the numbers on the right. The answer does not have to be a whole number.',
      solution: ['Subtract $3x$ from both sides: $4x + 2 = 4$', 'Subtract $2$ from both sides: $4x = 2$', 'Divide both sides by $4$: $x = \\dfrac{2}{4} = \\dfrac{1}{2}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Make $t$ the subject of the formula $v = u + at$.',
      answer: {type: 'expr', value: '(v-u)/a', vars: ['v', 'u', 'a']},
      hint: 'Use the same moves as for an equation. First get the $at$ term on its own.',
      solution: ['Subtract $u$ from both sides: $v - u = at$', 'Divide both sides by $a$: $t = \\dfrac{v - u}{a}$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Make $h$ the subject of the formula $A = \\dfrac{bh}{2}$.',
      answer: {type: 'expr', value: '2A/b', vars: ['A', 'b']},
      hint: 'Undo the division by $2$ first, then undo the multiplication by $b$.',
      solution: ['Multiply both sides by $2$: $2A = bh$', 'Divide both sides by $b$: $h = \\dfrac{2A}{b}$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Make $x$ the subject of $y = mx + c$.',
      answer: {type: 'mcq', choices: ['$x = \\dfrac{y - c}{m}$', '$x = \\dfrac{y}{m} - c$', '$x = \\dfrac{y + c}{m}$', '$x = m(y - c)$'], correct: 0,
        why: {1: 'Dividing a side by $m$ divides all of it. Subtract $c$ first, then divide the whole of $y - c$ by $m$.',
          2: 'To undo adding $c$, subtract $c$ from both sides, which gives $y - c$.',
          3: '$x$ is multiplied by $m$, so undo that by dividing by $m$, not multiplying.'}},
      hint: 'Undo adding $c$ first, then the multiplication by $m$.',
      solution: ['Subtract $c$ from both sides: $y - c = mx$', 'Divide both sides by $m$: $x = \\dfrac{y - c}{m}$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The angles of a triangle are $(x + 20)^\\circ$, $(2x - 10)^\\circ$ and $(x + 10)^\\circ$. Form an equation in $x$ and solve it. Then find the size of the largest angle.',
      figure: {view: [-0.6, 6.6, -0.5, 4.8], equal: true, items: [
        {poly: [[0, 0], [6, 0], [2.446, 4.236]], color: 'blue', fill: true},
        {angle: [[6, 0], [0, 0], [2.446, 4.236]], color: 'muted'},
        {angle: [[2.446, 4.236], [6, 0], [0, 0]], color: 'muted'},
        {angle: [[0, 0], [2.446, 4.236], [6, 0]], color: 'muted'},
        {label: [1.4, 0.42], text: '$(x + 20)^\\circ$'},
        {label: [4.6, 0.45], text: '$(x + 10)^\\circ$'},
        {label: [2.66, 2.55], text: '$(2x - 10)^\\circ$'}
      ]},
      answer: {type: 'number', value: 70, unit: '°'},
      hint: 'The angles in a triangle add up to $180^\\circ$. Find $x$ first, then work out all three angles.',
      solution: ['$(x + 20) + (2x - 10) + (x + 10) = 180$', '$4x + 20 = 180$, so $4x = 160$ and $x = 40$', 'The angles are $60^\\circ$, $70^\\circ$ and $50^\\circ$, so the largest is $70^\\circ$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'An adult ticket for a show costs $x$ dollars. A child ticket costs \\$4 less than an adult ticket. Two adult tickets and three child tickets cost \\$53 altogether. Form an equation in $x$ and solve it to find the cost of an adult ticket.',
      answer: {type: 'number', value: 13, unit: '$'},
      hint: 'Write the cost of one child ticket in terms of $x$ first. Then add up the cost of all five tickets.',
      solution: ['A child ticket costs $(x - 4)$ dollars.', '$2x + 3(x - 4) = 53$', '$5x - 12 = 53$, so $5x = 65$ and $x = 13$', 'An adult ticket costs \\$13. Check: $2 \\times 13 + 3 \\times 9 = 26 + 27 = 53$ $\\checkmark$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Mei thinks of a number. She multiplies it by $4$ and then subtracts $7$. Her answer is the same as when she adds $11$ to the number she thought of. Find Mei\'s number.',
      answer: {type: 'number', value: 6},
      hint: 'Call the number $n$. Write both descriptions as expressions in $n$, and set them equal.',
      solution: ['$4n - 7 = n + 11$', 'Subtract $n$ from both sides: $3n - 7 = 11$', 'Add $7$ to both sides: $3n = 18$, so $n = 6$', 'Check: $4 \\times 6 - 7 = 17$ and $6 + 11 = 17$ $\\checkmark$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The perimeter of a rectangle is given by $P = 2(l + w)$. Make $w$ the subject of the formula.',
      answer: {type: 'expr', value: 'P/2-l', vars: ['P', 'l']},
      hint: 'Undo the $\\times 2$ first by dividing both sides by $2$ (or expand the bracket first).',
      solution: ['Divide both sides by $2$: $\\dfrac{P}{2} = l + w$', 'Subtract $l$ from both sides: $w = \\dfrac{P}{2} - l$', 'This can also be written $w = \\dfrac{P - 2l}{2}$.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The formula $F = \\dfrac{9C}{5} + 32$ changes a temperature of $C$ degrees Celsius into $F$ degrees Fahrenheit. Find the temperature in degrees Celsius when $F = 77$.',
      answer: {type: 'number', value: 25},
      hint: 'Substitute $F = 77$ and solve. Undo adding $32$ first.',
      solution: ['$77 = \\dfrac{9C}{5} + 32$', 'Subtract $32$ from both sides: $45 = \\dfrac{9C}{5}$', 'Multiply both sides by $5$: $225 = 9C$', 'Divide both sides by $9$: $C = 25$, so the temperature is $25$ degrees Celsius.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // ax + b = c or x/a + b = c: two inverse operations, in reverse order
      id: 'g-two-step', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'n', 'p', 'k']);
        if (r.chance(0.65)) {
          const a = r.int(2, 9), s = r.nonzero(-6, 12);
          let b = r.nonzero(-15, 15);
          if (a * s + b === 0) b += b > 0 ? 1 : -1;
          const c = a * s + b;
          return {
            level: 1, calc: false,
            prompt: `Solve $${lin(a, b, v)} = ${tex.num(c)}$.`,
            answer: {type: 'number', value: s},
            hint: `First undo ${b > 0 ? 'adding' : 'subtracting'} $${Math.abs(b)}$, on both sides. Then undo the multiplication by $${a}$.`,
            solution: [`${undo(b)}: $${a}${v} = ${tex.num(c)} ${b > 0 ? '-' : '+'} ${Math.abs(b)} = ${tex.num(a * s)}$`,
              `Divide both sides by $${a}$: $${v} = ${tex.num(a * s)} \\div ${a} = ${tex.num(s)}$`,
              `Check: $${a} \\times ${par(s)} ${pm(b)} = ${tex.num(c)}$ $\\checkmark$`]
          };
        }
        const a = r.int(2, 6), k = r.nonzero(-5, 9), b = r.nonzero(-9, 9);
        const s = a * k, c = k + b;
        return {
          level: 1, calc: false,
          prompt: `Solve $\\dfrac{${v}}{${a}} ${pm(b)} = ${tex.num(c)}$.`,
          answer: {type: 'number', value: s},
          hint: `First undo ${b > 0 ? 'adding' : 'subtracting'} $${Math.abs(b)}$, on both sides. Then $\\dfrac{${v}}{${a}}$ means $${v} \\div ${a}$: what undoes dividing?`,
          solution: [`${undo(b)}: $\\dfrac{${v}}{${a}} = ${tex.num(k)}$`,
            `Multiply both sides by $${a}$: $${v} = ${tex.num(k)} \\times ${a} = ${tex.num(s)}$`]
        };
      }
    },
    {
      // a(px + b) = c: expand the bracket, then two steps
      id: 'g-bracket', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'n', 'm']);
        const a = r.int(2, 6), p = r.pick([1, 1, 1, 2, 3]), b = r.nonzero(-7, 9);
        let s = r.int(-4, 10);
        while (s === 0 || p * s + b === 0) s++;
        const c = a * (p * s + b);
        return {
          level: 1, calc: false,
          prompt: `Solve $${a}(${lin(p, b, v)}) = ${tex.num(c)}$.`,
          answer: {type: 'number', value: s},
          hint: `Expand the bracket first (the $${a}$ multiplies **both** terms), or divide both sides by $${a}$.`,
          solution: [`Expand the bracket: $${lin(a * p, a * b, v)} = ${tex.num(c)}$`,
            `${undo(a * b)}: $${tex.coef(a * p, v, true)} = ${tex.num(c - a * b)}$`,
            `Divide both sides by $${a * p}$: $${v} = ${tex.num(s)}$`]
        };
      }
    },
    {
      // Unknowns on both sides: ax + b = cx + d, k(x + p) = cx + d, or q − ax = k(x + p)
      id: 'g-both-sides', level: 2,
      make(r) {
        const v = r.pick(['x', 'x', 'x', 'y', 'n']);
        const kind = r.pick(['plain', 'plain', 'bracket', 'neg']);
        if (kind === 'neg') {
          const a = r.int(1, 4), k = r.int(2, 4);
          let s, p, q;
          do { s = r.nonzero(-3, 6); p = r.nonzero(-5, 6); q = (k + a) * s + k * p; } while (q <= 0 || q > 60);
          const ax = tex.coef(a, v, true);
          return {
            level: 2, calc: false,
            prompt: `Solve $${q} - ${ax} = ${k}(${lin(1, p, v)})$.`,
            answer: {type: 'number', value: s},
            hint: `Expand the bracket first. Then add $${ax}$ to both sides, so the $${v}$ terms are together and positive.`,
            solution: [`Expand the bracket: $${q} - ${ax} = ${lin(k, k * p, v)}$`,
              `Add $${ax}$ to both sides: $${q} = ${lin(k + a, k * p, v)}$`,
              `${undo(k * p)}: $${tex.num(q - k * p)} = ${tex.coef(k + a, v, true)}$`,
              lastStep(k + a, v, s)]
          };
        }
        const s = r.nonzero(-5, 9);
        let a, b, c, d, lhs;
        do {
          c = r.int(1, 7);
          if (kind === 'bracket') {
            const k = r.int(2, 5), p = r.nonzero(-6, 6);
            a = k; b = k * p; lhs = `${k}(${lin(1, p, v)})`;
          } else {
            a = r.int(1, 9); b = r.nonzero(-12, 12); lhs = lin(a, b, v);
          }
          d = (a - c) * s + b;
        } while (a === c || d === 0 || Math.abs(d) > 40);
        const steps = kind === 'bracket' ? [`Expand the bracket: $${lin(a, b, v)} = ${lin(c, d, v)}$`] : [];
        let hint;
        if (a > c) {
          const m = a - c;
          hint = `Collect the $${v}$ terms on the left: subtract $${tex.coef(c, v, true)}$ from both sides.`;
          steps.push(`Subtract $${tex.coef(c, v, true)}$ from both sides: $${lin(m, b, v)} = ${tex.num(d)}$`,
            `${undo(b)}: $${tex.coef(m, v, true)} = ${tex.num(d - b)}$`);
          if (m > 1) steps.push(lastStep(m, v, s));
        } else {
          const m = c - a;
          hint = `There are more $${v}$s on the right, so subtract $${tex.coef(a, v, true)}$ from both sides and collect the $${v}$ terms there.`;
          steps.push(`Subtract $${tex.coef(a, v, true)}$ from both sides: $${tex.num(b)} = ${lin(m, d, v)}$`,
            `${undo(d)}: $${tex.num(b - d)} = ${tex.coef(m, v, true)}$`, lastStep(m, v, s));
        }
        return {
          level: 2, calc: false,
          prompt: `Solve $${lhs} = ${lin(c, d, v)}$.`,
          answer: {type: 'number', value: s},
          hint: kind === 'bracket' ? `Expand the bracket first. ${hint}` : hint,
          solution: steps
        };
      }
    },
    {
      // (px + b)/c = d: clear the fraction by multiplying, then solve
      id: 'g-fraction', level: 2,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'n', 'w']);
        let c, p, s, d, b;
        // b ≠ 0, and the fraction must not cancel (no (3n − 9)/3)
        do { c = r.int(2, 6); p = r.pick([1, 1, 2, 3]); s = r.nonzero(-5, 12); d = r.nonzero(-4, 9); b = c * d - p * s; }
        while (b === 0 || Math.abs(b) > 15 || gcd(gcd(p, c), b) > 1);
        const top = lin(p, b, v), frac = `\\dfrac{${top}}{${c}}`;
        return {
          level: 2, calc: false,
          prompt: r.chance(0.3) ? `Solve $${tex.num(d)} = ${frac}$.` : `Solve $${frac} = ${tex.num(d)}$.`,
          answer: {type: 'number', value: s},
          hint: `The whole of $${top}$ is divided by $${c}$. Undo that first: multiply both sides by $${c}$.`,
          solution: [`Multiply both sides by $${c}$: $${top} = ${tex.num(c * d)}$`,
            `${undo(b)}: $${tex.coef(p, v, true)} = ${tex.num(c * d - b)}$`,
            ...(p > 1 ? [lastStep(p, v, s)] : [])]
        };
      }
    },
    {
      // Change the subject: a well-known formula, or y = kx + c, k(x + c), c − kx, (x + c)/k with numbers
      id: 'g-subject', level: 2,
      make(r) {
        if (r.chance(0.5)) {
          const F = r.pick(FORMULAE);
          return {
            level: 2, calc: false,
            prompt: `Make $${F.s}$ the subject of the formula $${F.f}$.`,
            answer: {type: 'expr', value: F.value, vars: F.vars},
            hint: F.hint,
            solution: F.steps
          };
        }
        const [Y, X] = r.pick(PAIRS);
        const kind = r.pick(['A', 'A', 'B', 'C', 'D']);
        const k = r.int(2, 9);
        const c = kind === 'C' ? r.int(3, 20) : r.nonzero(-9, 9);
        const minusC = `${c > 0 ? '-' : '+'}${Math.abs(c)}`;
        let f, value, hint, steps;
        if (kind === 'A') {
          f = `${Y} = ${lin(k, c, X)}`;
          value = `(${Y}${minusC})/${k}`;
          hint = `Undo ${c > 0 ? 'adding' : 'subtracting'} $${Math.abs(c)}$ first, then the multiplication by $${k}$.`;
          steps = [`${undo(c)}: $${Y} ${pm(-c)} = ${k}${X}$`, `Divide both sides by $${k}$: $${X} = \\dfrac{${Y} ${pm(-c)}}{${k}}$`];
        } else if (kind === 'B') {
          f = `${Y} = ${k}(${lin(1, c, X)})`;
          value = `${Y}/${k}${minusC}`;
          hint = `Divide both sides by $${k}$ first, then undo ${c > 0 ? 'adding' : 'subtracting'} $${Math.abs(c)}$.`;
          steps = [`Divide both sides by $${k}$: $\\dfrac{${Y}}{${k}} = ${lin(1, c, X)}$`, `${undo(c)}: $${X} = \\dfrac{${Y}}{${k}} ${pm(-c)}$`];
        } else if (kind === 'C') {
          f = `${Y} = ${c} - ${k}${X}`;
          value = `(${c}-${Y})/${k}`;
          hint = `Get the $${X}$ term on its own and positive: add $${k}${X}$ to both sides first.`;
          steps = [`Add $${k}${X}$ to both sides: $${Y} + ${k}${X} = ${c}$`, `Subtract $${Y}$ from both sides: $${k}${X} = ${c} - ${Y}$`,
            `Divide both sides by $${k}$: $${X} = \\dfrac{${c} - ${Y}}{${k}}$`];
        } else {
          f = `${Y} = \\dfrac{${lin(1, c, X)}}{${k}}`;
          value = `${k}${Y}${minusC}`;
          hint = `The whole of $${lin(1, c, X)}$ is divided by $${k}$. Undo that first.`;
          steps = [`Multiply both sides by $${k}$: $${k}${Y} = ${lin(1, c, X)}$`, `${undo(c)}: $${X} = ${k}${Y} ${pm(-c)}$`];
        }
        return {
          level: 2, calc: false,
          prompt: `Make $${X}$ the subject of the formula $${f}$.`,
          answer: {type: 'expr', value, vars: [Y]},
          hint,
          solution: steps
        };
      }
    },
    {
      // Substitute into a formula, then solve the equation that is left
      id: 'g-formula-sub', level: 2,
      make(r) {
        const kind = r.pick(['suvat', 'perim', 'temp', 'line', 'hire']);
        if (kind === 'suvat') {
          const u = r.int(1, 12), a = r.int(2, 6), t = r.int(2, 9), v = u + a * t;
          if (r.chance(0.6)) {
            return {
              level: 2, calc: false,
              prompt: `Use the formula $v = u + at$ to find $t$ when $v = ${v}$, $u = ${u}$ and $a = ${a}$.`,
              answer: {type: 'number', value: t},
              hint: 'Substitute the three values, then solve for $t$: undo adding $u$ first.',
              solution: [`$${v} = ${u} + ${a}t$`, `Subtract $${u}$ from both sides: $${v - u} = ${a}t$`, `Divide both sides by $${a}$: $t = ${t}$`]
            };
          }
          return {
            level: 2, calc: false,
            prompt: `Use the formula $v = u + at$ to find $a$ when $v = ${v}$, $u = ${u}$ and $t = ${t}$.`,
            answer: {type: 'number', value: a},
            hint: 'Substitute the three values, then solve for $a$: undo adding $u$ first.',
            solution: [`$${v} = ${u} + ${t}a$`, `Subtract $${u}$ from both sides: $${v - u} = ${t}a$`, `Divide both sides by $${t}$: $a = ${a}$`]
          };
        }
        if (kind === 'perim') {
          const l = r.int(6, 20), w = r.int(2, l - 1), P = 2 * (l + w);
          return {
            level: 2, calc: false,
            prompt: `The perimeter of a rectangle is $P = 2(l + w)$. Find the width $w$ when $P = ${P}$ cm and $l = ${l}$ cm.`,
            answer: {type: 'number', value: w, unit: 'cm'},
            hint: 'Substitute, then undo the $\\times 2$ first by dividing both sides by $2$.',
            solution: [`$${P} = 2(${l} + w)$`, `Divide both sides by $2$: $${P / 2} = ${l} + w$`, `Subtract $${l}$ from both sides: $w = ${w}$ cm`]
          };
        }
        if (kind === 'temp') {
          const k = r.nonzero(-2, 8), C = 5 * k, F = 9 * k + 32;
          return {
            level: 2, calc: false,
            prompt: `The formula $F = \\dfrac{9C}{5} + 32$ changes $C$ degrees Celsius into $F$ degrees Fahrenheit. Find $C$ when $F = ${F}$.`,
            answer: {type: 'number', value: C},
            hint: 'Substitute the value of $F$. Undo adding $32$ first, then the division by $5$, then the multiplication by $9$.',
            solution: [`$${F} = \\dfrac{9C}{5} + 32$`, `Subtract $32$ from both sides: $${tex.num(9 * k)} = \\dfrac{9C}{5}$`,
              `Multiply both sides by $5$: $${tex.num(45 * k)} = 9C$`, `Divide both sides by $9$: $C = ${tex.num(C)}$`]
          };
        }
        if (kind === 'line') {
          const m = r.int(2, 7), c = r.nonzero(-9, 9), x = r.nonzero(-5, 9), y = m * x + c;
          return {
            level: 2, calc: false,
            prompt: `Use the formula $y = mx + c$ to find $x$ when $y = ${tex.num(y)}$, $m = ${m}$ and $c = ${tex.num(c)}$.`,
            answer: {type: 'number', value: x},
            hint: 'Substitute the three values, then solve for $x$: undo the $c$ term first.',
            solution: [`$${tex.num(y)} = ${m}x ${pm(c)}$`, `${undo(c)}: $${tex.num(y - c)} = ${m}x$`, `Divide both sides by $${m}$: $x = ${tex.num(x)}$`]
          };
        }
        const H = r.pick(HIRE), [who] = r.pick(PEOPLE);
        const a = r.int(2, 9), b = r.int(3, 15), n = r.int(2, 9), C = a * n + b;
        return {
          level: 2, calc: false,
          prompt: `The cost, $C$ dollars, of hiring ${H.thing} for $${H.n}$ ${H.noun} is given by $C = ${a}${H.n} + ${b}$. ${who} paid \\$${C}. Find $${H.n}$.`,
          answer: H.unit ? {type: 'number', value: n, unit: H.unit} : {type: 'number', value: n},
          hint: `Substitute $C = ${C}$, then undo adding $${b}$ first.`,
          solution: [`$${C} = ${a}${H.n} + ${b}$`, `Subtract $${b}$ from both sides: $${C - b} = ${a}${H.n}$`,
            `Divide both sides by $${a}$: $${H.n} = ${n}$, so ${who} hired it for $${n}$ ${H.noun}.`]
        };
      }
    },
    {
      // Form an equation from a shape: rectangle perimeter → area, or angles of a triangle → largest/smallest angle
      id: 'g-form-shape', level: 3,
      make(r) {
        if (r.chance(0.55)) {
          let a, b, d, s;
          do {
            a = r.pick([2, 2, 3]); b = r.nonzero(-3, 7); d = r.nonzero(-2, 6); s = r.int(3, 9);
          } while (s + d < 2 || a * s + b <= s + d || b + d === 0);
          const u = r.pick(['cm', 'cm', 'm']);
          const L = a * s + b, W = s + d, K = 2 * (b + d), P = 2 * (L + W);
          const askLength = r.chance(0.3);
          return {
            level: 3, calc: false,
            prompt: `A rectangle is $(${lin(a, b)})$ ${u} long and $(${lin(1, d)})$ ${u} wide. Its perimeter is $${P}$ ${u}. Form an equation in $x$ and solve it. Then find the ${askLength ? 'length' : 'area'} of the rectangle.`,
            figure: rectFigure(`$(${lin(a, b)})$ ${u}`, `$(${lin(1, d)})$ ${u}`),
            answer: askLength ? {type: 'number', value: L, unit: u} : {type: 'number', value: L * W, unit: `${u}²`},
            hint: 'The perimeter is two lengths plus two widths. Find $x$ first, then work out the actual length and width.',
            solution: [`$2(${lin(a, b)}) + 2(${lin(1, d)}) = ${P}$`, `$${lin(2 * (a + 1), K)} = ${P}$`,
              `${undo(K)}: $${2 * (a + 1)}x = ${P - K}$, so $x = ${s}$`,
              `Length $= ${L}$ ${u} and width $= ${W}$ ${u}`,
              ...(askLength ? [] : [`Area $= ${L} \\times ${W} = ${L * W}$ ${u}²`])]
          };
        }
        let s, q, p, m, t;
        do {
          s = r.int(4, 9) * 5; q = r.pick([2, 3]); p = r.int(-2, 6) * 5; m = r.int(-4, 4) * 5;
          t = 180 - (q + 2) * s - p - m;
        } while (p === 0 || m === 0 || t === 0 || Math.abs(t) > 60 || (q + 2) * s === 180 ||
          [s + p, q * s + m, s + t].some(A => A < 20 || A > 120));
        const angles = [s + p, q * s + m, s + t], K = p + m + t;
        const big = r.chance(0.6), ans = big ? Math.max(...angles) : Math.min(...angles);
        return {
          level: 3, calc: false,
          prompt: `The angles of a triangle are $(${lin(1, p)})^\\circ$, $(${lin(q, m)})^\\circ$ and $(${lin(1, t)})^\\circ$. Form an equation in $x$ and solve it. Then find the size of the ${big ? 'largest' : 'smallest'} angle.`,
          answer: {type: 'number', value: ans, unit: '°'},
          hint: 'The angles in a triangle add up to $180^\\circ$. Find $x$ first, then work out all three angles.',
          solution: [`$(${lin(1, p)}) + (${lin(q, m)}) + (${lin(1, t)}) = 180$`, `$${lin(q + 2, K)} = 180$`,
            `${undo(K)}: $${q + 2}x = ${180 - K}$, so $x = ${s}$`,
            `The angles are $${angles[0]}^\\circ$, $${angles[1]}^\\circ$ and $${angles[2]}^\\circ$, so the ${big ? 'largest' : 'smallest'} is $${ans}^\\circ$.`]
        };
      }
    },
    {
      // Form an equation from words: think of a number, consecutive numbers, tickets, ages, a taxi fare
      id: 'g-form-words', level: 3,
      make(r) {
        const kind = r.pick(['number', 'consecutive', 'tickets', 'ages', 'taxi']);
        const [name, he, his] = r.pick(PEOPLE);
        if (kind === 'number') {
          let a, n, b, c;
          do { a = r.int(2, 5); n = r.int(2, 15); b = r.int(1, 20); c = (a - 1) * n - b; } while (c < 1);
          return {
            level: 3, calc: false,
            prompt: `${name} thinks of a number. ${cap(he)} multiplies it by $${a}$ and then subtracts $${b}$. The answer is the same as when ${he} adds $${c}$ to the number. Find ${name}'s number.`,
            answer: {type: 'number', value: n},
            hint: 'Call the number $n$. Write both descriptions as expressions in $n$, then set them equal.',
            solution: [`$${a}n - ${b} = n + ${c}$`, `Subtract $n$ from both sides: $${lin(a - 1, -b, 'n')} = ${c}$`,
              `Add $${b}$ to both sides: $${tex.coef(a - 1, 'n', true)} = ${c + b}$`,
              ...(a > 2 ? [lastStep(a - 1, 'n', n)] : []),
              `Check: $${a} \\times ${n} - ${b} = ${a * n - b}$ and $${n} + ${c} = ${n + c}$ $\\checkmark$`]
          };
        }
        if (kind === 'consecutive') {
          const count = r.pick([3, 3, 4]), step = r.chance(0.3) ? 2 : 1;
          let n = r.int(8, 60);
          if (step === 2 && n % 2) n++;
          const K = step * count * (count - 1) / 2, S = count * n + K;
          const nums = Array.from({length: count}, (_, i) => n + step * i);
          const terms = nums.map((_, i) => (i ? `$n + ${step * i}$` : '$n$'));
          const largest = r.chance(0.6), ans = largest ? nums[count - 1] : n;
          const words = count === 3 ? 'three' : 'four';
          return {
            level: 3, calc: false,
            prompt: `The sum of ${words} consecutive ${step === 2 ? 'even numbers' : 'whole numbers'} is $${S}$. Find the ${largest ? 'largest' : 'smallest'} of these numbers.`,
            answer: {type: 'number', value: ans},
            hint: `Call the smallest number $n$. How do you write the next ${step === 2 ? 'even number' : 'number'} in terms of $n$?`,
            solution: [`Let the smallest number be $n$. The numbers are ${terms.slice(0, -1).join(', ')} and ${terms[count - 1]}.`,
              `$${lin(count, K, 'n')} = ${S}$`, `Subtract $${K}$ from both sides: $${count}n = ${S - K}$, so $n = ${n}$`,
              `The numbers are ${nums.slice(0, -1).map(x => `$${x}$`).join(', ')} and $${nums[count - 1]}$, so the ${largest ? 'largest' : 'smallest'} is $${ans}$.`]
          };
        }
        if (kind === 'tickets') {
          const k = r.int(2, 6), x = r.int(k + 3, 20), na = r.int(1, 4), nc = r.int(2, 5), T = na * x + nc * (x - k);
          const place = r.pick(PLACES);
          return {
            level: 3, calc: false,
            prompt: `An adult ticket for ${place} costs $x$ dollars. A child ticket costs \\$${k} less than an adult ticket. ${name} pays \\$${T} for $${na}$ adult ticket${na > 1 ? 's' : ''} and $${nc}$ child tickets. Form an equation in $x$ and solve it to find the cost of an adult ticket.`,
            answer: {type: 'number', value: x, unit: '$'},
            hint: 'Write the cost of one child ticket in terms of $x$ first. Then add up the cost of all the tickets.',
            solution: [`A child ticket costs $(x - ${k})$ dollars.`, `$${tex.coef(na, 'x', true)} + ${nc}(x - ${k}) = ${T}$`,
              `$${lin(na + nc, -nc * k)} = ${T}$`, `Add $${nc * k}$ to both sides: $${na + nc}x = ${T + nc * k}$`,
              `Divide both sides by $${na + nc}$: $x = ${x}$, so an adult ticket costs \\$${x}.`]
          };
        }
        if (kind === 'ages') {
          let n, m, d, older;
          do { n = r.int(5, 16); m = r.pick([2, 3, 4]); d = r.int(2, 6); older = r.chance(0.5); } while (m * n < 25 || m * n > 55 || (!older && n - d < 2));
          const sib = older ? n + d : n - d, T = n + sib + m * n, sd = older ? d : -d;
          const times = {2: 'twice', 3: 'three times', 4: 'four times'}[m];
          const rel = r.pick(['brother', 'sister']);
          return {
            level: 3, calc: false,
            prompt: `${name} is $n$ years old. ${cap(his)} ${rel} is $${d}$ years ${older ? 'older' : 'younger'} than ${name}, and ${his} mother is ${times} as old as ${name}. The sum of their three ages is $${T}$ years. How old is ${name}?`,
            answer: {type: 'number', value: n, unit: 'years'},
            hint: `Write each person's age in terms of $n$, then add them and set the total equal to $${T}$.`,
            solution: [`${cap(rel)}: $${lin(1, sd, 'n')}$, mother: $${m}n$`, `$n + (${lin(1, sd, 'n')}) + ${m}n = ${T}$`,
              `$${lin(m + 2, sd, 'n')} = ${T}$`, `${undo(sd)}: $${m + 2}n = ${T - sd}$`,
              `Divide both sides by $${m + 2}$: $n = ${n}$, so ${name} is $${n}$ years old.`]
          };
        }
        const f = r.int(2, 6), p = r.int(2, 4), km = r.int(3, 18), T = f + p * km;
        return {
          level: 3, calc: false,
          prompt: `A taxi charges \\$${f}, plus \\$${p} for every kilometre travelled. ${name}'s fare is \\$${T}. Form an equation and solve it to find how far ${he} travelled.`,
          answer: {type: 'number', value: km, unit: 'km'},
          hint: 'Call the distance $k$ km. Write the fare in terms of $k$, then set it equal to the amount paid.',
          solution: [`Let the distance be $k$ km: $${p}k + ${f} = ${T}$`, `Subtract $${f}$ from both sides: $${p}k = ${T - f}$`,
            `Divide both sides by $${p}$: $k = ${km}$, so ${name} travelled $${km}$ km.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: bags of x blue, unit cubes pink; forward machines blue, backward (inverse) machines green.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'A taxi charges three dollars, plus two dollars for every kilometre. Your fare is fifteen dollars. How far did you travel?',
            do: [{title: 'Solving linear equations'}, {text: 'A taxi charges \\$3, plus \\$2 for every kilometre. The fare is \\$15. How far was the journey?', id: 'story'}]},
          {say: 'Call the distance k kilometres. The fare is two k plus three, so two k plus three equals fifteen: an equation.',
            do: [{math: '2k + 3 = 15', id: 'eq', note: '$k$ = distance in km'}]},
          {say: 'Solving it means finding the k that makes both sides equal. The key idea is balance.',
            do: [{text: '**Solve**: find the value of $k$ that makes both sides equal.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Keep the balance',
        layout: 'figure',
        figure: {view: [-6.3, 6.3, -0.3, 3.4], equal: true},
        beats: [
          {say: 'Picture three x plus two equals eleven as a balance. Each bag holds x, and each small cube weighs one.',
            do: [{title: 'Keep the balance'}, {draw: scales(6.0, 1.6)},
              {draw: [bag(-5.7, 1.6, 'b1'), bag(-4.3, 1.6, 'b2'), bag(-2.9, 1.6, 'b3'), cubes(-1.6, 1.6, 2, 1, 0.45, 'L2'),
                cubes(1.53, 1.6, 1, 3, 0.45, 'c1'), cubes(2.38, 1.6, 1, 3, 0.45, 'c2'), cubes(3.23, 1.6, 1, 3, 0.45, 'c3'), cubes(3.98, 1.6, 2, 1, 0.45, 'R2')]},
              {math: '3x + 2 = 11', id: 's1'}]},
          {say: 'To get x on its own, take two cubes off each side. Do the same to both sides and it stays level.',
            do: [{fade: 's1', at: 0}, {fade: 'L2'}, {fade: 'R2'}, {math: '3x = 9', id: 's2', note: 'take $2$ from both sides'}]},
          {say: 'Now three bags balance nine cubes. Share each side into three equal groups.',
            do: [{fade: 's2', at: 0}, {draw: [dash([-4.5, 1.6], [-4.5, 3.15]), dash([-3.1, 1.6], [-3.1, 3.15]), dash([2.18, 1.6], [2.18, 3.15]), dash([3.03, 1.6], [3.03, 3.15])]},
              {math: '\\dfrac{3x}{3} = \\dfrac{9}{3}', id: 's3', note: 'divide both sides by $3$'}]},
          {say: 'One bag balances three cubes, so x equals three.',
            do: [{fade: 's3', at: 0}, {draw: [ring(-5.78, 1.6, 1.16, 1.5), ring(1.46, 1.6, 0.59, 1.45)]}, {math: 'x = 3', id: 's4'}, {box: 's4'}]},
          {say: 'Check in the original: three times three is nine, plus two is eleven.',
            do: [{fade: 's4', at: 0}, {math: '3 \\times 3 + 2 = 11 \\quad\\checkmark', id: 's5', note: 'check in the original equation'}]}
        ]
      },
      {
        chapter: 'Undo in reverse order',
        layout: 'figure',
        figure: {view: [-0.6, 13.8, 0.2, 3.8], equal: true},
        beats: [
          {say: 'Back to the taxi, as a machine. Start with k, multiply by two, then add three. Out comes fifteen.',
            do: [{title: 'Undo in reverse order'}, {draw: forwards(3, ['$k$', '$\\times 2$', '$2k$', '$+ 3$', '$15$'])}, {math: '2k + 3 = 15', id: 'm1'}]},
          {say: 'To find k, run it backwards. Undo the last step first: fifteen take away three is twelve.',
            do: [{fade: 'm1', at: 0}, {draw: backFirst(1, ['$15$', '$- 3$', '$12$'])}, {math: '2k = 12', id: 'm2', note: 'subtract $3$ from both sides'}]},
          {say: 'Then undo times two by dividing: twelve divided by two is six. So the taxi went six kilometres.',
            do: [{fade: 'm2', at: 0}, {draw: backSecond(1, ['$\\div 2$', '$6$'])}, {math: 'k = 6', id: 'm3', note: 'divide both sides by $2$'}, {box: 'm3'}]},
          {say: 'Check: two sixes are twelve, plus three is fifteen. Inverse operations, in reverse order.',
            do: [{fade: 'm3', at: 0}, {math: '2 \\times 6 + 3 = 15 \\quad\\checkmark', id: 'm4', note: 'the taxi went $6$ km'}]},
          {say: 'Your turn. Solve x over four, minus three, equals two.',
            do: [{clear: 'all'}, {draw: forwards(3, ['$x$', '$\\div 4$', '$x \\div 4$', '$- 3$', '$2$'])}, {math: '\\dfrac{x}{4} - 3 = 2', id: 'tq'},
              {try: 'Solve $\\dfrac{x}{4} - 3 = 2$.', seconds: 8}]},
          {say: 'Undo minus three: two plus three is five. Undo dividing by four: five times four is twenty.',
            do: [{answer: '$2 + 3 = 5$, then $5 \\times 4 = 20$, so $x = 20$'}]}
        ]
      },
      {
        chapter: 'Unknowns on both sides',
        layout: 'split',
        figure: {view: [-2.9, 2.9, -0.2, 3.4], equal: true},
        beats: [
          {say: 'Now x on both sides: four x plus one equals two x plus nine. Four bags and a cube balance two bags and nine cubes.',
            do: [{title: 'Unknowns on both sides'}, {math: '4x + 1 = 2x + 9', id: 'e1'}, {draw: scales(2.7, 1.3, 0.7)},
              {draw: [bag(-2.5, 1.3, 'Lb1', 0.7, 0.9), bag(-1.6, 1.3, 'Lb2', 0.7, 0.9), bag(-2.5, 2.3, 'Lb3', 0.7, 0.9), bag(-1.6, 2.3, 'Lb4', 0.7, 0.9),
                cubes(-0.75, 1.3, 1, 1, 0.35, 'L1'), bag(0.4, 1.3, 'Rb1', 0.7, 0.9), bag(0.4, 2.3, 'Rb2', 0.7, 0.9),
                cubes(1.3, 1.3, 2, 2, 0.35, 'Q1'), cubes(1.3, 2.25, 2, 2, 0.35, 'Q2'), cubes(2.15, 1.3, 1, 1, 0.35, 'R1')]}]},
          {say: 'Take two bags, the smaller number, off each side. It still balances, and the bags are now on one side only.',
            do: [{fade: 'Lb3'}, {fade: 'Lb4'}, {fade: 'Rb1'}, {fade: 'Rb2'}]},
          {say: 'That leaves two x plus one equals nine.',
            do: [{math: '2x + 1 = 9', id: 'e2', note: 'take $2x$ from both sides'}]},
          {say: 'Take one cube off each side: two x equals eight.',
            do: [{fade: 'L1'}, {fade: 'R1'}, {math: '2x = 8', id: 'e3', note: 'take $1$ from both sides'}]},
          {say: 'Split each side into two equal groups. One bag balances four cubes, so x equals four.',
            do: [{draw: [ring(-2.57, 1.3, 0.84, 0.97), ring(1.23, 1.3, 0.84, 0.77)]},
              {math: 'x = 4', id: 'e4', note: 'divide both sides by $2$'}, {box: 'e4'}]}
        ]
      },
      {
        chapter: 'Brackets first',
        layout: 'board',
        beats: [
          {say: 'Brackets? Expand them first. Solve four, times x minus two, equals two x plus six.',
            do: [{title: 'Brackets first'}, {math: '4(x - 2) = 2x + 6', id: 'q'}]},
          {say: 'Four times x is four x, and four times minus two is minus eight.',
            do: [{math: '4x - 8 = 2x + 6', id: 's1', note: 'expand: the $4$ multiplies both terms'}]},
          {say: 'Take two x from both sides, then add eight: two x equals fourteen.',
            do: [{math: '2x - 8 = 6', id: 's2', note: 'take $2x$ from both sides'}, {math: '2x = 14', id: 's3', note: 'add $8$ to both sides'}]},
          {say: 'Divide by two: x equals seven. Check: four times five is twenty, and fourteen plus six is twenty.',
            do: [{math: 'x = 7', id: 'ans'}, {box: 'ans'}, {math: '4(7 - 2) = 20 \\quad\\text{and}\\quad 2(7) + 6 = 20 \\quad\\checkmark', id: 'chk'}]},
          {say: 'Watch out for this slip: four x minus two. The four must multiply the minus two as well.',
            do: [{math: '4(x - 2) = 4x - 2', id: 'w', note: 'wrong: $4 \\times (-2) = -8$'}, {strike: 'w'}]},
          {say: 'Your turn. Solve three, times x plus two, equals x plus fourteen.',
            do: [{clear: 'board'}, {math: '3(x + 2) = x + 14', id: 'tq'}, {try: 'Solve $3(x + 2) = x + 14$.', seconds: 8}]},
          {say: 'Three x plus six equals x plus fourteen. Take x, then six, from both sides: two x is eight, so x is four.',
            do: [{answer: '$3x + 6 = x + 14$, so $2x = 8$ and $x = 4$'}]}
        ]
      },
      {
        chapter: 'Changing the subject',
        layout: 'figure',
        figure: {view: [-0.6, 13.8, 0.2, 3.8], equal: true},
        beats: [
          {say: 'A formula is an equation with letters. Make t the subject of v equals u plus a t: get t on its own.',
            do: [{title: 'Changing the subject'}, {draw: forwards(3, ['$t$', '$\\times a$', '$at$', '$+ u$', '$v$'])}, {math: 'v = u + at', id: 'f1', note: 'make $t$ the subject'}]},
          {say: 'The machine multiplies t by a, then adds u. So undo the adding first: subtract u from both sides.',
            do: [{fade: 'f1', at: 0}, {draw: backFirst(1, ['$v$', '$- u$', '$v - u$'])}, {math: 'v - u = at', id: 'f2', note: 'subtract $u$ from both sides'}]},
          {say: 'Then divide both sides by a. All of v minus u is divided, so all of it goes on top.',
            do: [{fade: 'f2', at: 0}, {draw: backSecond(1, ['$\\div a$', '$\\dfrac{v - u}{a}$'])}, {math: 't = \\dfrac{v - u}{a}', id: 'f3', note: 'divide both sides by $a$'}, {box: 'f3'}]},
          {say: 'A common mistake is t equals v minus u over a. That divides only the u.',
            do: [{fade: 'f3', at: 0}, {math: 't = v - \\dfrac{u}{a}', id: 'w', note: 'wrong: only $u$ is divided'}, {strike: 'w'}]},
          {say: 'Test it. If u is two, a is three and t is four, then v is fourteen. Fourteen minus two, over three, is four.',
            do: [{fade: 'w', at: 0}, {math: '\\dfrac{14 - 2}{3} = 4 \\quad\\checkmark', id: 'chk', note: '$u = 2$, $a = 3$ and $t = 4$ give $v = 14$'}]},
          {say: 'Your turn. Make x the subject of y equals m x plus c.',
            do: [{clear: 'all'}, {draw: forwards(3, ['$x$', '$\\times m$', '$mx$', '$+ c$', '$y$'])}, {math: 'y = mx + c', id: 'tq'},
              {try: 'Make $x$ the subject of $y = mx + c$.', seconds: 8}]},
          {say: 'Subtract c from both sides, then divide by m. x equals y minus c, all over m.',
            do: [{answer: '$x = \\dfrac{y - c}{m}$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.4, 7.4, -0.9, 3.9], equal: true},
        beats: [
          {say: 'Exam style. A rectangle is two x plus three centimetres long and x minus one wide. Its perimeter is thirty four centimetres.',
            do: [{title: 'Exam-style'}, {text: 'Perimeter $34$ cm.', id: 'task'},
              {draw: [{rect: [[0, 0], 4.5, 1.4], id: 'R', color: 'blue', fill: true},
                {label: [2.25, -0.1], text: '$(2x + 3)$ cm', anchor: 's', id: 'Lb'}, {label: [4.6, 0.7], text: '$(x - 1)$ cm', anchor: 'e', id: 'Lr'}]}]},
          {say: 'Find x, then the area. Form an equation: the perimeter is two lengths plus two widths.',
            do: [{replace: 'task', text: 'Perimeter $34$ cm. Find $x$, then the area.'}, {highlight: 'R'}, {math: '2(2x + 3) + 2(x - 1) = 34', id: 'e1'}]},
          {say: 'Expand the brackets and collect like terms: six x plus four equals thirty four.',
            do: [{math: '4x + 6 + 2x - 2 = 34', id: 'e2'}, {math: '6x + 4 = 34', id: 'e3'}]},
          {say: 'Subtract four from both sides, then divide by six. x equals five.',
            do: [{math: '6x = 30 \\quad\\Rightarrow\\quad x = 5', id: 'e4'}, {box: 'e4'}]},
          {say: 'x is not the answer yet. When x is five, the rectangle is thirteen by four.',
            do: [{fade: 'Lb'}, {fade: 'Lr'},
              {draw: [{label: [2.25, -0.1], text: '$13$ cm', anchor: 's', color: 'yellow'}, {label: [4.6, 0.7], text: '$4$ cm', anchor: 'e', color: 'yellow'}]},
              {math: '2(5) + 3 = 13, \\qquad 5 - 1 = 4', id: 'e5'}]},
          {say: 'So the area is thirteen times four: fifty two square centimetres. Check: thirteen plus four, doubled, is thirty four.',
            do: [{math: '\\text{Area} = 13 \\times 4 = 52 \\text{ cm}^2', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-2.7, 2.7, -0.3, 3.3], equal: true},
        beats: [
          {say: 'To recap. An equation is a balance: whatever you do to one side, do to the other.',
            do: [{title: 'Recap'}, {draw: [...scales(2.4, 1.6), bag(-1.9, 1.6, 'rb'), cubes(1.2, 1.6, 1, 3, 0.47, 'rc')]},
              {text: 'An equation is a balance: do the **same** to both sides.', id: 'r1'}]},
          {say: 'Undo the operations in reverse order. Expand brackets first, and collect the x terms on one side.',
            do: [{text: 'Undo the operations in **reverse order**.', id: 'r2'}, {text: 'Expand brackets first; collect the $x$ terms on one side.', id: 'r3'}]},
          {say: 'Rearrange formulae with the same moves, and always check by substituting back. Now try the practice questions.',
            do: [{text: 'Rearrange formulae with the same moves.', id: 'r4'}, {text: 'Check by substituting back. Next: the practice questions.', tone: 'good', id: 'r5'}]}
        ]
      }
    ]
  }
};
