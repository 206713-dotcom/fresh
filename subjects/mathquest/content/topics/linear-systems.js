// Simultaneous linear equations (0580 C2.5.1, C2.5.3 and C2.10.2; 0607 C2.5): two linear equations in two
// unknowns, solved by elimination (with or without multiplying first) and by substitution, read from the
// crossing point of two straight lines, and formed from a context. One linear and one quadratic equation is
// Extended (E2.5.5), so it is left to the nonlinear-systems topic.
import {tex, plain, gcd, lcm} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers. An equation is [p, q, c], meaning p·u + q·v = c for the letters names = [u, v] (default x, y).
// ---------------------------------------------------------------------------------------------------
const XY = ['x', 'y'];
/** A number ready to be multiplied: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** p times a known value, as written when substituting: 3(4), (−2), −(5). */
const times = (p, v) => (p === 1 ? par(v) : p === -1 ? (v > 0 ? `-${tex.num(v)}` : `-(${tex.num(v)})`) : `${tex.num(p)}(${tex.num(v)})`);
/** The same, joined to what comes before by its sign: + 3(4), − 2(−1). */
const plusTimes = (p, v) => `${p < 0 ? '-' : '+'} ${times(Math.abs(p), v)}`;
/** Left-hand side p·u + q·v. */
const lhs = ([p, q], names = XY) => `${tex.coef(p, names[0], true)} ${tex.coef(q, names[1])}`;
/** The whole equation p·u + q·v = c. */
const eqn = (E, names = XY) => `${lhs(E, names)} = ${tex.num(E[2])}`;
/** Two equations aligned on "=", numbered (1) and (2), as display maths. */
const pair = (E1, E2, names = XY) =>
  `$$\\begin{aligned} ${lhs(E1, names)} &= ${tex.num(E1[2])} &&(1) \\\\ ${lhs(E2, names)} &= ${tex.num(E2[2])} &&(2) \\end{aligned}$$`;
/** "Check" working: 3(4) + 2(2) = 12 + 4 = 16, with the middle step only when something was multiplied. */
const checkTex = (E, sol) => {
  const mid = Math.abs(E[0]) === 1 && Math.abs(E[1]) === 1 ? '' : ` = ${tex.num(E[0] * sol[0])} ${tex.signed(E[1] * sol[1])}`;
  return `$${times(E[0], sol[0])} ${plusTimes(E[1], sol[1])}${mid} = ${tex.num(E[2])}$`;
};
/** Put a known value of letter j into E and solve for the other letter: "$3(4) + 2y = 16$, so $2y = 4$ and $y = 2$." */
function finish(E, j, val, names = XY) {
  const m = 1 - j;
  const shown = j === 0 ? `${times(E[0], val)} ${tex.coef(E[1], names[1])}` : `${tex.coef(E[0], names[0], true)} ${plusTimes(E[1], val)}`;
  const rest = E[2] - E[j] * val;
  return `$${shown} = ${tex.num(E[2])}$, so $${tex.term(E[m], names[m])} = ${tex.num(rest)}$${E[m] === 1 ? '' : ` and $${names[m]} = ${tex.num(rest / E[m])}$`}.`;
}
/** The letter that needs the smaller multipliers to eliminate (ties: the one with opposite signs, so we add). */
const chooseVar = (E1, E2) => {
  const cost = i => lcm(Math.abs(E1[i]), Math.abs(E2[i]));
  if (cost(0) !== cost(1)) return cost(0) < cost(1) ? 0 : 1;
  return Math.sign(E1[1]) !== Math.sign(E2[1]) ? 1 : 0;
};
/**
 * Elimination working for E1 (1) and E2 (2) with solution sol, eliminating letter k (0 or 1).
 * Returns {lines: [multiply?, add/subtract, substitute], check}.
 */
function eliminate(E1, E2, k, sol, names = XY) {
  const o = 1 - k, L = lcm(Math.abs(E1[k]), Math.abs(E2[k]));
  const f1 = L / Math.abs(E1[k]), f2 = L / Math.abs(E2[k]);
  const A = E1.map(t => t * f1), B = E2.map(t => t * f2);
  const nA = f1 > 1 ? '(3)' : '(1)', nB = f2 > 1 ? (f1 > 1 ? '(4)' : '(3)') : '(2)';
  const K = `$${names[k]}$`, lines = [];
  if (f1 > 1 && f2 > 1) lines.push(`Multiply (1) by $${f1}$ and (2) by $${f2}$ so the ${K} terms match: $${eqn(A, names)}$ ${nA} and $${eqn(B, names)}$ ${nB}.`);
  else if (f1 > 1) lines.push(`Multiply (1) by $${f1}$, every term, so the ${K} terms match: $${eqn(A, names)}$ ${nA}.`);
  else if (f2 > 1) lines.push(`Multiply (2) by $${f2}$, every term, so the ${K} terms match: $${eqn(B, names)}$ ${nB}.`);
  const same = A[k] === B[k];
  let c = same ? A[o] - B[o] : A[o] + B[o], rhs = same ? A[2] - B[2] : A[2] + B[2];
  let how = same ? `subtract ${nB} from ${nA}` : `add ${nA} and ${nB}`;
  if (same && c < 0) { c = -c; rhs = -rhs; how = `subtract ${nA} from ${nB}`; }
  const v = names[o];
  lines.push(`The ${K} terms have ${same ? 'the same sign' : 'different signs'}, so ${how}: $${tex.term(c, v)} = ${tex.num(rhs)}$${c === 1 ? '' : `, so $${v} = ${tex.num(sol[o])}$`}.`);
  const second = Math.abs(E2[k]) < Math.abs(E1[k]);
  lines.push(`Substitute $${v} = ${tex.num(sol[o])}$ into ${second ? '(2)' : '(1)'}: ${finish(second ? E2 : E1, o, sol[o], names)}`);
  return {lines, check: `Check in ${second ? '(1)' : '(2)'}: ${checkTex(second ? E1 : E2, sol)} $\\checkmark$`};
}
/** Write an equation with a positive x coefficient, as exam papers do: −3x + 3y = −15 → 3x − 3y = 15. */
const tidy = E => (E[0] < 0 ? E.map(t => -t) : E);
/** "$2$ adult tickets" / "$1$ child ticket". */
const many = (n, one, more) => `$${n}$ ${n === 1 ? one : more}`;
/** Counts for two purchases that are not in proportion (so the equations have one solution). */
function counts(r, lo = 1, hi = 4) {
  const n1 = r.int(lo, hi), m1 = r.int(lo, hi), n2 = r.int(lo, hi);
  let m2 = r.int(lo, hi);
  while (n1 * m2 === n2 * m1) m2 = m2 === hi ? lo : m2 + 1;
  return [n1, m1, n2, m2];
}
/** A square-ish grid with both axes, numbered every 1. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1, items});
/** A rectangle with an expression on each side (not to scale), w × h drawing units. */
const rectSides = (top, bottom, left, right, w = 6, h = 2.6) => ({
  view: [-2.6, w + 2.6, -0.9, h + 0.9], equal: true,
  items: [
    {rect: [[0, 0], w, h], color: 'blue', fill: true},
    {label: [w / 2, h], text: top, anchor: 'n'},
    {label: [w / 2, 0], text: bottom, anchor: 's'},
    {label: [0, h / 2], text: left, anchor: 'w'},
    {label: [w, h / 2], text: right, anchor: 'e'}
  ]
});
/** A line {m, c, sum} as written in a g-graph question: y = 2x − 1, y = 3, or x + y = 5. */
const shownLine = l => (l.m === 0 ? `y = ${tex.num(l.c)}` : l.sum ? `x + y = ${tex.num(l.c)}` : `y = ${tex.poly([l.m, l.c])}`);
/**
 * Pin the labels of two lines y = mx + c on a practice-card grid (the automatic placement can put a label on
 * its own line). Each label goes where its line is furthest from the other line, away from the crossing, the
 * axis numbers and the axis letters, with the corner anchor that keeps the box clear of its own line
 * (up-right lines: nw/se; down-right lines: ne/sw). Sizes follow the engine's labelSize rule for a ~460 × 290 px
 * plot with a 20 px em. Returns [{labelAt, anchor} | {}, …]; {} means no clear spot (automatic placement).
 */
function pinLabels(lines, view, [x0, y0], shown) {
  const px = 460 / (view[1] - view[0]), py = 290 / (view[3] - view[2]);
  const width = s => { const t = s.replace(/\s/g, ''); return (t.length * 0.64 + (t.match(/[=+-]/g) || []).length * 0.5 + 0.5) * 20; };
  const NO_GO = [[[-28 / px, 6 / px], [view[2], view[3]]], [[view[0], view[1]], [-22 / py, 6 / py]],
    [[0, 30 / px], [view[3] - 32 / py, view[3]]], [[view[1] - 28 / px, view[1]], [0, 32 / py]]];
  return lines.map((L, i) => {
    const O = lines[1 - i];
    const w = width(shown(L)) / px, h = 28 / py, gx = 6 / px, gy = 6 / py;
    let best;
    for (let j = 0; view[0] + 0.5 + 0.25 * j <= view[1] - 0.5; j++) {
      const xx = view[0] + 0.5 + 0.25 * j, yy = L.m * xx + L.c, yo = O.m * xx + O.c;
      if (yy < view[2] + 0.3 || yy > view[3] - 0.3 || Math.hypot((xx - x0) * px, (yy - y0) * py) < 60) continue;
      for (const up of [true, false]) {
        const ew = L.m === 0 ? (xx > (view[0] + view[1]) / 2 ? 'w' : 'e') : (L.m > 0) === up ? 'w' : 'e';
        const bx = ew === 'e' ? [xx + gx, xx + gx + w] : [xx - gx - w, xx - gx], by = up ? [yy + gy, yy + gy + h] : [yy - gy - h, yy - gy];
        if (bx[0] < view[0] + 0.1 || bx[1] > view[1] - 0.1 || by[0] < view[2] + 0.1 || by[1] > view[3] - 0.1) continue;
        if (NO_GO.some(([zx, zy]) => bx[0] < zx[1] && bx[1] > zx[0] && by[0] < zy[1] && by[1] > zy[0])) continue;
        const oy = bx.map(t => O.m * t + O.c);
        if (Math.max(...oy) > by[0] - 0.2 && Math.min(...oy) < by[1] + 0.2) continue;   // the other line would cut it
        const score = Math.abs(yy - yo) + (up === yo < yy ? 1 : 0);                   // prefer the side away from it
        if (!best || score > best.score) best = {score, labelAt: Math.round(xx * 100) / 100, anchor: (up ? 'n' : 's') + ew};
      }
    }
    return best ? {labelAt: best.labelAt, anchor: best.anchor} : {};
  });
}
/** Brackets round a side length that is a sum: "(2y + 3)" but "2y". */
const side = s => (/[+-]/.test(s) ? `(${s})` : s);

// Word problems for g-context: each builds two equations from a story (all answers whole numbers).
const ANIMALS = [['chickens', 'goats', 'c', 'g'], ['ducks', 'sheep', 'd', 's'], ['hens', 'pigs', 'h', 'p'], ['geese', 'cows', 'g', 'c']];
const STORIES = [
  r => { // tickets
    const A = r.int(6, 15), C = r.int(3, A - 2), [n1, m1, n2, m2] = counts(r), ask = r.int(0, 1);
    const place = r.pick(['a cinema', 'a theatre', 'a zoo', 'a museum']);
    const T1 = n1 * A + m1 * C, T2 = n2 * A + m2 * C;
    return {names: ['a', 'c'], sol: [A, C], E1: [n1, m1, T1], E2: [n2, m2, T2], unit: '$', ask,
      prompt: `At ${place}, ${many(n1, 'adult ticket', 'adult tickets')} and ${many(m1, 'child ticket', 'child tickets')} cost \\$${T1} altogether, while ${many(n2, 'adult ticket', 'adult tickets')} and ${many(m2, 'child ticket', 'child tickets')} cost \\$${T2}. Find the cost of one ${ask ? 'child' : 'adult'} ticket.`,
      hint: 'Use a letter for the price of each kind of ticket and write one equation for each purchase. Then eliminate one letter.',
      define: 'Let an adult ticket cost $a$ dollars and a child ticket cost $c$ dollars.',
      answer: `One ${ask ? 'child' : 'adult'} ticket costs \\$${ask ? C : A}.`};
  },
  r => { // café
    const S = r.int(4, 9), D = r.int(2, S - 1), [n1, m1, n2, m2] = counts(r), ask = r.int(0, 1);
    const [food, foods, u] = r.pick([['sandwich', 'sandwiches', 's'], ['burger', 'burgers', 'b'], ['pizza slice', 'pizza slices', 'p']]);
    const T1 = n1 * S + m1 * D, T2 = n2 * S + m2 * D;
    return {names: [u, 'd'], sol: [S, D], E1: [n1, m1, T1], E2: [n2, m2, T2], unit: '$', ask,
      prompt: `At a café, ${many(n1, food, foods)} and ${many(m1, 'drink', 'drinks')} cost \\$${T1}. In another order, ${many(n2, food, foods)} and ${many(m2, 'drink', 'drinks')} cost \\$${T2}. Find the cost of one ${ask ? 'drink' : food}.`,
      hint: `Use $${u}$ for the price of one ${food} and $d$ for one drink. Write one equation for each order.`,
      define: `Let one ${food} cost $${u}$ dollars and one drink cost $d$ dollars.`,
      answer: `One ${ask ? 'drink' : food} costs \\$${ask ? D : S}.`};
  },
  r => { // heads and legs
    const [two, four, u, v] = r.pick(ANIMALS), C = r.int(4, 24), G = r.int(3, 18), ask = r.int(0, 1);
    const H = C + G, Lg = 2 * C + 4 * G;
    return {names: [u, v], sol: [C, G], E1: [1, 1, H], E2: [2, 4, Lg], unit: '', ask,
      prompt: `A farmer keeps only ${two} and ${four}. Altogether the animals have $${H}$ heads and $${Lg}$ legs. How many ${ask ? four : two} are there?`,
      hint: `Write one equation for the heads and one for the legs. Each of the ${two} has $2$ legs and each of the ${four} has $4$.`,
      define: `Let there be $${u}$ ${two} and $${v}$ ${four}. Heads give the first equation, legs the second.`,
      answer: `There are $${ask ? G : C}$ ${ask ? four : two}.`};
  },
  r => { // banknotes
    const [lo, hi] = r.pick([[5, 10], [10, 20], [5, 20], [10, 50]]), a = r.int(2, 12), b = r.int(2, 10);
    const N = a + b, Vt = lo * a + hi * b;
    return {names: ['m', 'n'], sol: [a, b], E1: [1, 1, N], E2: [lo, hi, Vt], unit: '', ask: 1,
      prompt: `A purse contains only \\$${lo} notes and \\$${hi} notes. There are $${N}$ notes, worth \\$${Vt} altogether. How many \\$${hi} notes are there?`,
      hint: 'Write one equation for the number of notes and one for their value in dollars.',
      define: `Let there be $m$ notes worth \\$${lo} and $n$ notes worth \\$${hi}. Count gives the first equation, value the second.`,
      answer: `There are $${b}$ notes worth \\$${hi}.`};
  },
  r => { // masses of boxes
    const B = r.int(6, 15), S = r.int(2, B - 2), [n1, m1, n2, m2] = counts(r), ask = r.chance(0.7) ? 1 : 0;
    const T1 = n1 * B + m1 * S, T2 = n2 * B + m2 * S;
    return {names: XY, sol: [B, S], E1: [n1, m1, T1], E2: [n2, m2, T2], unit: 'kg', ask,
      prompt: `The total mass of ${many(n1, 'large box', 'large boxes')} and ${many(m1, 'small box', 'small boxes')} is $${T1}$ kg. The total mass of ${many(n2, 'large box', 'large boxes')} and ${many(m2, 'small box', 'small boxes')} is $${T2}$ kg. Find the mass of one ${ask ? 'small' : 'large'} box.`,
      hint: 'Let a large box have mass $x$ kg and a small box $y$ kg. Write one equation for each sentence.',
      define: 'Let a large box have mass $x$ kg and a small box have mass $y$ kg.',
      answer: `One ${ask ? 'small' : 'large'} box has a mass of $${ask ? S : B}$ kg.`};
  }
];

export default {
  id: 'linear-systems',
  title: 'Simultaneous linear equations',
  unit: 'algebra',
  tier: 'core',
  requires: ['linear-equations'],
  syllabus: {'0580': ['C2.5', 'C2.10'], '0607': ['C2.5']},
  summary: 'Solve a pair of linear equations by elimination or substitution, see the answer as the point where two lines cross, and write your own equations from a story.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Two tickets and a drink cost one amount; one ticket and three drinks cost another. What does each thing cost? Two facts with two unknowns are **simultaneous equations**, and solving them also tells you exactly where two straight lines cross.',
    sections: [
      {
        title: 'Two equations, one solution',
        body: [
          'One equation in two unknowns, like $x + y = 10$, has endless solutions: $1$ and $9$, $4$ and $6$, $7$ and $3$, even $-2$ and $12$. A second equation, like $x - y = 4$, rules out all but one pair: $x = 7$, $y = 3$. Two equations that are both true at the same time are called **simultaneous equations**.',
          'Every solution of $x + y = 10$ is a point on its graph, which is a straight line. The same is true for $x - y = 4$. The pair that fits both equations is the point on both lines: the point where they **cross**, $(7, 3)$. Drawing the lines is one way to solve the equations; algebra gives the answer exactly, even when it is not a whole number.'
        ],
        tip: 'Always find **both** letters, then check them in the equation you did not use for the second one. If both equations work, your answer is right.'
      },
      {
        title: 'Elimination: add or subtract',
        body: [
          'If one letter has the same coefficient in both equations, you can make it disappear. Subtract $x + 2y = 8$ from $3x + 2y = 16$: the $2y$ terms cancel, leaving $2x = 8$, so $x = 4$. Then $4 + 2y = 8$ gives $y = 2$.',
          'Why is this allowed? Both sides of an equation are equal, so taking equal amounts from equal amounts leaves equal amounts: $(3x + 2y) - (x + 2y) = 16 - 8$. Picture bars: three $x$ blocks and two $y$ blocks make $16$; one $x$ block and two $y$ blocks make $8$. The difference is the two extra $x$ blocks, so they make $8$.',
          'If the coefficients have opposite signs, like $+2y$ and $-2y$, **add** instead, because $2y + (-2y) = 0$. For $5x + 2y = 19$ and $3x - 2y = 5$, adding gives $8x = 24$, so $x = 3$. Substitute into either equation for the other letter: $15 + 2y = 19$, so $y = 2$.'
        ],
        tip: '**Same signs, subtract. Different signs, add.** Look only at the letter you want to get rid of.'
      },
      {
        title: 'Making the coefficients match',
        body: [
          'Often no letter matches yet. In $4x + 3y = 17$ and $2x - y = 1$, multiply the second equation by $3$ to get $6x - 3y = 3$. Now the $y$ terms are $+3y$ and $-3y$, so add: $10x = 20$, $x = 2$, and then $4 - y = 1$ gives $y = 3$.',
          'Multiply **every** term, on **both** sides. An equation is a balance: tripling one side but not the other makes it false.',
          'If no single multiplier works, multiply both equations, as you would to find a common denominator. For $2x + 3y = 12$ and $3x + 2y = 13$, multiply by $3$ and by $2$ to get $6x + 9y = 36$ and $6x + 4y = 26$. Subtracting gives $5y = 10$, so $y = 2$ and then $x = 3$.'
        ],
        tip: 'Eliminate the letter that needs the smaller multipliers, and number your equations (1), (2), (3)… so your working is easy to follow.'
      },
      {
        title: 'Substitution, and writing your own equations',
        body: [
          'If one equation already gives a letter on its own, like $y = 2x - 1$, **substitute** it into the other. In $3x - y = 4$, replace $y$ with $(2x - 1)$ in brackets: $3x - (2x - 1) = 4$, so $3x - 2x + 1 = 4$ and $x = 3$. Then $y = 2(3) - 1 = 5$.',
          'The brackets matter: the minus sign in front of $y$ subtracts the whole of $2x - 1$, so the $-1$ becomes $+1$.',
          'In a word problem, choose a letter for each unknown and say what it stands for, then write one equation for each fact. "Two adults and three children pay \\$31" becomes $2a + 3c = 31$, where $a$ and $c$ are the ticket prices in dollars. Finish by answering the question in words.'
        ],
        tip: 'Use substitution when a letter is already on its own; use elimination when both equations look like $ax + by = c$.'
      }
    ],
    keyFacts: [
      {label: 'Graphically: the solution is where the lines cross', tex: 'x + y = 10 \\text{ and } x - y = 4 \\text{ cross at } (7, 3)'},
      {label: 'Same signs: subtract the equations', tex: '(3x + 2y) - (x + 2y) = 16 - 8 \\quad\\Rightarrow\\quad 2x = 8'},
      {label: 'Different signs: add the equations', tex: '(5x + 2y) + (3x - 2y) = 19 + 5 \\quad\\Rightarrow\\quad 8x = 24'},
      {label: 'Multiply every term, on both sides', tex: '2x - y = 1 \\quad\\xrightarrow{\\times 3}\\quad 6x - 3y = 3'},
      {label: 'Substitution: keep the brackets', tex: 'y = 2x - 1:\\quad 3x - y = 4 \\;\\Rightarrow\\; 3x - (2x - 1) = 4'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Add to eliminate',
      level: 1,
      question: 'Solve the simultaneous equations $x + y = 9$ and $2x - y = 3$.',
      steps: [
        {text: 'Look at the $y$ terms: $+y$ and $-y$. They have different signs, so adding the equations makes them cancel.', tex: '(x + y) + (2x - y) = 9 + 3'},
        {text: 'Collect like terms. The $y$ terms have gone, leaving an equation in $x$ only.', tex: '3x = 12 \\quad\\Rightarrow\\quad x = 4'},
        {text: 'Substitute $x = 4$ into the simpler equation to find $y$.', tex: '4 + y = 9 \\quad\\Rightarrow\\quad y = 5'},
        {text: 'Check in the other equation, the one you have not used yet.', tex: '2(4) - 5 = 8 - 5 = 3 \\quad\\checkmark'}
      ],
      answer: '$x = 4$, $y = 5$'
    },
    {
      title: 'Multiply both equations first',
      level: 2,
      question: 'Solve the simultaneous equations $2x + 3y = 19$ and $3x - 2y = 9$.',
      steps: [
        {text: 'Number the equations so the working is easy to follow. No letter has matching coefficients yet.', tex: '2x + 3y = 19 \\quad (1) \\qquad 3x - 2y = 9 \\quad (2)'},
        {text: 'Eliminate $y$: the lowest common multiple of $3$ and $2$ is $6$. Multiply (1) by $2$ and (2) by $3$, every term on both sides.', tex: '4x + 6y = 38 \\quad (3) \\qquad 9x - 6y = 27 \\quad (4)'},
        {text: 'The $y$ terms are now $+6y$ and $-6y$: different signs, so add (3) and (4).', tex: '13x = 65 \\quad\\Rightarrow\\quad x = 5'},
        {text: 'Substitute $x = 5$ into (1) to find $y$.', tex: '10 + 3y = 19 \\quad\\Rightarrow\\quad 3y = 9 \\quad\\Rightarrow\\quad y = 3'},
        {text: 'Check in (2), which was not used to find $y$.', tex: '3(5) - 2(3) = 15 - 6 = 9 \\quad\\checkmark'}
      ],
      answer: '$x = 5$, $y = 3$'
    },
    {
      title: 'Exam-style: ticket prices',
      level: 3,
      question: 'A family buys $2$ adult tickets and $3$ child tickets for \\$31. Another family buys $3$ adult tickets and $1$ child ticket for \\$29. Find the cost of one adult ticket and the cost of one child ticket.',
      steps: [
        {text: 'Choose letters and say what they mean: let an adult ticket cost $a$ dollars and a child ticket $c$ dollars. Each family gives one equation.', tex: '2a + 3c = 31 \\quad (1) \\qquad 3a + c = 29 \\quad (2)'},
        {text: 'Multiply (2) by $3$, every term, so both equations contain $3c$.', tex: '9a + 3c = 87 \\quad (3)'},
        {text: 'The $c$ terms have the same sign, so subtract (1) from (3).', tex: '7a = 56 \\quad\\Rightarrow\\quad a = 8'},
        {text: 'Substitute $a = 8$ into (2), which has the simplest $c$ term.', tex: '24 + c = 29 \\quad\\Rightarrow\\quad c = 5'},
        {text: 'Check in (1), then answer the question in words, with units.', tex: '2(8) + 3(5) = 16 + 15 = 31 \\quad\\checkmark'}
      ],
      answer: 'An adult ticket costs \\$8 and a child ticket costs \\$5.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Subtracting when the signs are different: from $5x + 2y = 19$ and $3x - 2y = 5$, writing $2x = 14$.',
      right: 'The $y$ terms are $+2y$ and $-2y$, so **add**: $8x = 24$, giving $x = 3$ and $y = 2$.',
      why: 'Subtracting gives $2y - (-2y) = 4y$, so $y$ does not disappear at all. Same signs, subtract; different signs, add. The wrong route leads to $x = 7$, $y = -8$, and then $3(7) - 2(-8) = 37$, not $5$.'
    },
    {
      wrong: 'Multiplying only the left-hand side: $2x - y = 1$ times $3$ written as $6x - 3y = 1$.',
      right: 'Multiply every term on both sides: $6x - 3y = 3$.',
      why: 'An equation is a balance. With $x = 2$ and $y = 3$, $2(2) - 3 = 1$ is true, and $6(2) - 3(3) = 3$, not $1$: tripling only one side makes a false equation.'
    },
    {
      wrong: 'Substituting without brackets: with $y = 2x - 1$, writing $3x - y = 4$ as $3x - 2x - 1 = 4$, so $x = 5$.',
      right: 'Keep the brackets: $3x - (2x - 1) = 4$, so $3x - 2x + 1 = 4$, giving $x = 3$ and $y = 5$.',
      why: 'The minus sign in front of $y$ subtracts all of $2x - 1$, so the $-1$ becomes $+1$. Check the wrong answer: $x = 5$ gives $y = 9$, and $3(5) - 9 = 6$, not $4$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Solve the simultaneous equations $x + y = 11$ and $x - y = 3$.',
      answer: {type: 'point', value: [7, 4]},
      hint: 'The $y$ terms are $+y$ and $-y$. What happens to them if you add the two equations?',
      solution: ['Add the equations: $2x = 14$, so $x = 7$.', 'Substitute into $x + y = 11$: $7 + y = 11$, so $y = 4$.', 'Check: $7 - 4 = 3$ $\\checkmark$', '$x = 7$, $y = 4$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Solve the simultaneous equations $3x + y = 14$ and $x + y = 6$.',
      answer: {type: 'point', value: [4, 2]},
      hint: 'Both equations contain $+y$. Same signs: subtract one equation from the other.',
      solution: ['Subtract the second equation from the first: $(3x + y) - (x + y) = 14 - 6$, so $2x = 8$ and $x = 4$.', 'Substitute into $x + y = 6$: $4 + y = 6$, so $y = 2$.', 'Check: $3(4) + 2 = 14$ $\\checkmark$', '$x = 4$, $y = 2$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which step eliminates $y$ from the simultaneous equations $4x + 3y = 18$ and $2x - 3y = 0$?',
      answer: {type: 'mcq', choices: ['Add the two equations', 'Subtract the second equation from the first', 'Multiply the first equation by $3$', 'Multiply the second equation by $2$, then subtract'], correct: 0,
        why: {1: 'Subtracting gives $3y - (-3y) = 6y$, so $y$ is still there. The $y$ terms have different signs, so add.',
          2: 'That makes the $y$ terms $9y$ and $-3y$, which no longer match. They already match in size, so no multiplying is needed.',
          3: 'That makes both $x$ terms $4x$, so it eliminates $x$, not $y$.'}},
      hint: 'Look at the signs of the two $y$ terms. Same signs, subtract; different signs, add.',
      solution: ['The $y$ terms are $+3y$ and $-3y$: different signs, so add the equations.', '$(4x + 3y) + (2x - 3y) = 18 + 0$, so $6x = 18$ and $x = 3$.', 'Then $12 + 3y = 18$, so $y = 2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Solve the simultaneous equations $y = 2x - 1$ and $x + y = 11$.',
      answer: {type: 'point', value: [4, 7]},
      hint: 'The first equation tells you what $y$ is. Put $(2x - 1)$ in place of $y$ in the second equation.',
      solution: ['Substitute $y = 2x - 1$ into $x + y = 11$: $x + (2x - 1) = 11$.', '$3x - 1 = 11$, so $3x = 12$ and $x = 4$.', '$y = 2(4) - 1 = 7$', 'Check: $4 + 7 = 11$ $\\checkmark$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The graphs of $y = 2x - 1$ and $x + y = 5$ are drawn on the grid. Use the graphs to solve the simultaneous equations $y = 2x - 1$ and $x + y = 5$.',
      figure: grid([-2, 6, -2, 6], [{fn: '2x-1', color: 'blue', label: '$y = 2x - 1$'}, {fn: '5-x', color: 'orange', label: '$x + y = 5$'}]),
      answer: {type: 'point', value: [2, 3]},
      hint: 'The solution is the point that lies on both lines. Read its $x$-coordinate, then its $y$-coordinate.',
      solution: ['The lines cross at $(2, 3)$, so $x = 2$ and $y = 3$.', 'Check: $2(2) - 1 = 3$ and $2 + 3 = 5$ $\\checkmark$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'To make the coefficients match, Sam multiplies the equation $2x + 3y = 13$ by $4$. Which equation should he get?',
      answer: {type: 'mcq', choices: ['$8x + 12y = 52$', '$8x + 12y = 13$', '$8x + 3y = 52$', '$6x + 7y = 17$'], correct: 0,
        why: {1: 'The right-hand side must be multiplied by $4$ as well, or the equation is no longer balanced.',
          2: 'Every term is multiplied, so $3y$ becomes $12y$ too.',
          3: 'Multiplying by $4$ is not adding $4$: $4 \\times 2x = 8x$.'}},
      hint: 'Every term, on both sides of the equals sign, is multiplied by $4$.',
      solution: ['$4 \\times 2x = 8x$, $\\ 4 \\times 3y = 12y$ and $4 \\times 13 = 52$.', 'So the new equation is $8x + 12y = 52$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $3x + 2y = 18$ and $2x - y = 5$.',
      answer: {type: 'point', value: [4, 3]},
      hint: 'Multiply the second equation by $2$ so that the $y$ terms match. Then look at their signs.',
      solution: ['$3x + 2y = 18$ (1), $\\ 2x - y = 5$ (2)', 'Multiply (2) by $2$: $4x - 2y = 10$ (3).', 'Different signs, so add (1) and (3): $7x = 28$, so $x = 4$.', 'Substitute into (2): $8 - y = 5$, so $y = 3$.', 'Check in (1): $3(4) + 2(3) = 12 + 6 = 18$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $5x + 2y = 19$ and $3x - 2y = 5$.',
      answer: {type: 'mcq', choices: ['$x = 3$, $y = 2$', '$x = 7$, $y = -8$', '$x = 2$, $y = 3$', '$x = 3$, $y = -2$'], correct: 0,
        why: {1: 'You subtracted, but $2y - (-2y) = 4y$, not $0$. The $y$ terms have different signs, so add: $8x = 24$.',
          2: 'The right numbers the wrong way round. Check: $5(2) + 2(3) = 16$, not $19$.',
          3: '$5(3) + 2y = 19$ gives $2y = 4$, so $y = +2$. Check: $5(3) + 2(-2) = 11$, not $19$.'}},
      hint: 'Look at the signs of the $y$ terms before deciding whether to add or subtract.',
      solution: ['The $y$ terms are $+2y$ and $-2y$, so add: $8x = 24$ and $x = 3$.', 'Substitute: $15 + 2y = 19$, so $y = 2$.', 'Check: $3(3) - 2(2) = 9 - 4 = 5$ $\\checkmark$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $x = 3y + 2$ and $2x + y = 25$.',
      answer: {type: 'point', value: [11, 3]},
      hint: 'Replace $x$ in the second equation with $(3y + 2)$, in brackets, and expand.',
      solution: ['Substitute: $2(3y + 2) + y = 25$.', '$6y + 4 + y = 25$, so $7y = 21$ and $y = 3$.', '$x = 3(3) + 2 = 11$', 'Check: $2(11) + 3 = 25$ $\\checkmark$', '$x = 11$, $y = 3$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $4x + 3y = 6$ and $3x + 2y = 5$.',
      answer: {type: 'point', value: [3, -2]},
      hint: 'No letter matches yet. Multiply both equations so that the $y$ terms become $6y$.',
      solution: ['Multiply the first equation by $2$: $8x + 6y = 12$.', 'Multiply the second equation by $3$: $9x + 6y = 15$.', 'Same signs, so subtract: $(9x + 6y) - (8x + 6y) = 15 - 12$, so $x = 3$.', 'Substitute into $4x + 3y = 6$: $12 + 3y = 6$, so $3y = -6$ and $y = -2$.', 'Check: $3(3) + 2(-2) = 9 - 4 = 5$ $\\checkmark$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Solve the simultaneous equations $y = 2x - 1$ and $3x - y = 4$.',
      answer: {type: 'point', value: [3, 5]},
      hint: 'Replace $y$ with $(2x - 1)$ in brackets. The minus sign in front of $y$ applies to the whole bracket.',
      solution: ['Substitute: $3x - (2x - 1) = 4$.', 'Remove the bracket: $3x - 2x + 1 = 4$, so $x + 1 = 4$ and $x = 3$.', '$y = 2(3) - 1 = 5$', 'Check: $3(3) - 5 = 4$ $\\checkmark$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The sum of two numbers is $40$ and their difference is $8$. Find the two numbers.',
      answer: {type: 'set', values: [24, 16], var: null},
      hint: 'Call the numbers $x$ and $y$, with $x$ the larger. Write one equation for the sum and one for the difference.',
      solution: ['$x + y = 40$ and $x - y = 8$', 'Add: $2x = 48$, so $x = 24$.', 'Then $24 + y = 40$, so $y = 16$.', 'Check: $24 - 16 = 8$ $\\checkmark$. The numbers are $24$ and $16$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$3$ pens and $2$ rulers cost \\$4.10 altogether. $1$ pen and $2$ rulers cost \\$2.30. Find the cost of one ruler.',
      answer: {type: 'number', value: 0.7, unit: '$'},
      hint: 'Let a pen cost $p$ dollars and a ruler $r$ dollars. Both equations contain $2r$.',
      solution: ['$3p + 2r = 4.10$ (1) and $p + 2r = 2.30$ (2)', 'Same signs, so subtract (2) from (1): $2p = 1.80$, so $p = 0.90$.', 'Substitute into (2): $0.90 + 2r = 2.30$, so $2r = 1.40$ and $r = 0.70$.', 'Check in (1): $3(0.90) + 2(0.70) = 2.70 + 1.40 = 4.10$ $\\checkmark$', 'One ruler costs \\$0.70.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A farmer keeps only chickens and goats. Altogether the animals have $30$ heads and $80$ legs. How many goats are there?',
      answer: {type: 'number', value: 10},
      hint: 'Write one equation for the heads and one for the legs. A chicken has $2$ legs and a goat has $4$.',
      solution: ['Let there be $c$ chickens and $g$ goats: $c + g = 30$ (1) and $2c + 4g = 80$ (2).', 'Multiply (1) by $2$: $2c + 2g = 60$ (3).', 'Subtract (3) from (2): $2g = 20$, so $g = 10$.', 'Then $c = 30 - 10 = 20$. Check: $2(20) + 4(10) = 80$ $\\checkmark$', 'There are $10$ goats.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The diagram shows a rectangle, not drawn to scale. Its top side is $(3x + y)$ cm, its bottom side is $(2x + 7)$ cm, its left side is $2y$ cm and its right side is $(x - 1)$ cm. Find the area of the rectangle.',
      figure: rectSides('$3x + y$', '$2x + 7$', '$2y$', '$x - 1$'),
      answer: {type: 'number', value: 68, unit: 'cm²'},
      hint: 'Opposite sides of a rectangle are equal. That gives you two equations in $x$ and $y$.',
      solution: ['Top = bottom: $3x + y = 2x + 7$, so $x + y = 7$ (1).', 'Right = left: $x - 1 = 2y$, so $x - 2y = 1$ (2).', 'Subtract (2) from (1): $3y = 6$, so $y = 2$, and then $x = 5$.', 'The sides are $3(5) + 2 = 17$ cm and $2(2) = 4$ cm.', 'Area $= 17 \\times 4 = 68$ cm²']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'At a café, $2$ coffees and $1$ cake cost \\$7.20. $1$ coffee and $3$ cakes cost \\$8.10. Find the cost of one coffee.',
      answer: {type: 'number', value: 2.7, unit: '$'},
      hint: 'Let a coffee cost $c$ dollars and a cake $k$ dollars. Multiply the second equation so that both contain $2c$.',
      solution: ['$2c + k = 7.20$ (1) and $c + 3k = 8.10$ (2)', 'Multiply (2) by $2$: $2c + 6k = 16.20$ (3).', 'Subtract (1) from (3): $5k = 9.00$, so $k = 1.80$.', 'Substitute into (1): $2c + 1.80 = 7.20$, so $2c = 5.40$ and $c = 2.70$.', 'Check in (2): $2.70 + 3(1.80) = 2.70 + 5.40 = 8.10$ $\\checkmark$. One coffee costs \\$2.70.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // One letter already has matching coefficients: add (opposite signs) or subtract (same signs)
      id: 'g-eliminate', level: 1,
      make(r) {
        const x = r.nonzero(-3, 9), y = r.nonzero(-3, 9);
        const k = r.pick([0, 1, 1]);                       // the letter that cancels
        const m = r.int(1, 4) * r.pick([1, 1, -1]);        // its coefficient
        const same = r.chance(0.5);
        const a1 = r.int(1, 5);
        let a2 = r.nonzero(-3, 5);
        while (same ? a2 === a1 : a2 === -a1) a2 = a2 === 5 ? -3 : a2 === -1 ? 1 : a2 + 1;   // equations must not be parallel
        const mk = (a, b) => { const E = k === 1 ? [a, b] : [b, a]; E.push(E[0] * x + E[1] * y); return tidy(E); };
        const E1 = mk(a1, m), E2 = mk(a2, same ? m : -m);
        const w = eliminate(E1, E2, k, [x, y]);
        return {
          level: 1, calc: false,
          prompt: `Solve the simultaneous equations ${pair(E1, E2)}`,
          answer: {type: 'point', value: [x, y]},
          hint: 'One letter has the same number in front of it in both equations. Are its signs the same (subtract) or different (add)?',
          solution: [...w.lines, w.check, `$x = ${x}$, $y = ${y}$`]
        };
      }
    },
    {
      // One equation gives y (or x) on its own: substitute it, in brackets, into the other
      id: 'g-substitute', level: 1,
      make(r) {
        const x = r.nonzero(-3, 8), y = r.nonzero(-3, 9);
        const U = r.chance(0.7) ? 'y' : 'x', W = U === 'y' ? 'x' : 'y';
        const u0 = U === 'y' ? y : x, w0 = U === 'y' ? x : y;
        const ms = [2, 3, -1, 4, -2, 1];
        const i0 = r.int(0, ms.length - 1), order = ms.map((_, j) => ms[(i0 + j) % ms.length]);
        const fits = (mm, lim) => u0 - mm * w0 !== 0 && Math.abs(u0 - mm * w0) <= lim;   // keep a small number term in U = mW + k
        const m = order.find(mm => fits(mm, 10)) ?? order.find(mm => fits(mm, 99)), kk = u0 - m * w0;
        const b = U === 'y' ? r.pick([1, 2, 3, -1, -1, -2]) : r.pick([1, 2, 3]);   // coefficient of U in (2); x keeps a + sign
        let a = r.int(1, 5);                                      // coefficient of W
        if (a + b * m <= 0) a = r.int(1, 3) - b * m;
        const T = a + b * m;
        const E2 = U === 'y' ? [a, b] : [b, a];
        E2.push(E2[0] * x + E2[1] * y);
        const c = E2[2], expr = tex.poly([m, kk], W);
        const sub = U === 'y'
          ? `${tex.coef(a, 'x', true)} ${b === 1 ? '+ ' : b === -1 ? '- ' : tex.signed(b)}(${expr})`
          : `${b === 1 ? '' : b === -1 ? '-' : tex.num(b)}(${expr}) ${tex.coef(a, 'y')}`;
        const expanded = U === 'y'
          ? `${tex.coef(a, W, true)} ${tex.coef(b * m, W)} ${tex.signed(b * kk)}`
          : `${tex.coef(b * m, W, true)} ${tex.signed(b * kk)} ${tex.coef(a, W)}`;
        return {
          level: 1, calc: false,
          prompt: `Solve the simultaneous equations $$\\begin{aligned} ${U} &= ${expr} &&(1) \\\\ ${lhs(E2)} &= ${tex.num(c)} &&(2) \\end{aligned}$$`,
          answer: {type: 'point', value: [x, y]},
          hint: b < 0
            ? `Replace $${U}$ in (2) with $(${expr})$, in brackets: the minus sign in front of $${U}$ applies to the whole bracket.`
            : `Equation (1) tells you what $${U}$ is. Put $(${expr})$ in place of $${U}$ in (2), in brackets.`,
          solution: [
            `Replace $${U}$ in (2) with $(${expr})$: $${sub} = ${tex.num(c)}$`,
            `Expand the bracket: $${expanded} = ${tex.num(c)}$`,
            `Collect like terms: $${tex.term(T, W)} ${tex.signed(b * kk)} = ${tex.num(c)}$, so $${tex.term(T, W)} = ${tex.num(c - b * kk)}$${T === 1 ? '' : ` and $${W} = ${tex.num(w0)}$`}.`,
            `Then $${U} = ${times(m, w0)} ${tex.signed(kk)} = ${tex.num(u0)}$.`,
            `Check in (2): ${checkTex(E2, [x, y])} $\\checkmark$`,
            `$x = ${x}$, $y = ${y}$`
          ]
        };
      }
    },
    {
      // Read the solution from the crossing point of two drawn lines
      id: 'g-graph', level: 1,
      make(r) {
        const x0 = r.int(-2, 4), y0 = r.nonzero(-2, 5);
        const m1 = r.pick([1, 2, 3]), m2 = r.pick([-1, -2, -3, 0, -1]), flip = r.chance(0.5), sums = [r.chance(0.5), r.chance(0.5)];
        // Rarely two steep lines leave no clear room for both labels: then use a gentler second gradient.
        let lines, view, pins;
        for (const m of [m2, -1, -2, 0]) {
          lines = [m1, m].map((mm, i) => ({m: mm, c: y0 - mm * x0, sum: mm === -1 && sums[i]}));   // sum: write y = −x + c as x + y = c
          if (flip) lines.reverse();
          let top = Math.max(5, y0 + 4);
          if (lines.some(l => Math.abs(l.c - top) < 0.8)) top += 1.5;     // keep lines clear of the y-axis label
          view = [Math.min(-1, x0 - 3), Math.max(5, x0 + 3), Math.min(-1, y0 - 4), top];
          pins = pinLabels(lines, view, [x0, y0], shownLine);
          if (pins.every(p => p.anchor)) break;
        }
        const [A, B] = lines;
        const check = l => (l.m === 0 ? `the point is on $y = ${tex.num(l.c)}$`
          : l.sum ? `$${par(x0)} + ${par(y0)} = ${tex.num(l.c)}$`
            : `$y = ${l.m === -1 ? `-(${tex.num(x0)})` : times(l.m, x0)}${l.c ? ` ${tex.signed(l.c)}` : ''} = ${tex.num(y0)}$`);
        return {
          level: 1, calc: false,
          prompt: `The graphs of $${shownLine(A)}$ and $${shownLine(B)}$ are drawn on the grid. Use the graphs to solve the simultaneous equations $${shownLine(A)}$ and $${shownLine(B)}$.`,
          figure: grid(view, [{fn: plain.poly([A.m, A.c]), color: 'blue', label: `$${shownLine(A)}$`, ...pins[0]},
            {fn: plain.poly([B.m, B.c]), color: 'orange', label: `$${shownLine(B)}$`, ...pins[1]}]),
          answer: {type: 'point', value: [x0, y0]},
          hint: 'The solution is the point that lies on both lines. Read across to its $x$-coordinate, then up or down to its $y$-coordinate.',
          solution: [`The lines cross at $(${x0}, ${y0})$, so $x = ${x0}$ and $y = ${y0}$.`, `Check: ${check(A)}, and ${check(B)} $\\checkmark$`]
        };
      }
    },
    {
      // Multiply one equation so a coefficient matches, then add or subtract
      id: 'g-multiply-one', level: 2,
      make(r) {
        const x = r.nonzero(-4, 8), y = r.nonzero(-4, 8);
        const k = r.pick([0, 1]);                           // the letter to eliminate
        const f = r.int(2, 5), s = r.sign(), qS = r.sign();
        const qB = s * f * qS;                              // its coefficients: ±1 in one equation, ±f in the other
        const pS = r.nonzero(-3, 5);
        let pB = r.int(1, 6);
        // no shortcut on the other letter, not parallel, and no common factor to divide out of the bigger equation
        while (Math.abs(pB) === Math.abs(pS) || pB === s * f * pS || gcd(pB, qB) !== 1) pB++;
        const mk = (p, q) => { const E = k === 1 ? [p, q] : [q, p]; E.push(E[0] * x + E[1] * y); return tidy(E); };
        const big = mk(pB, qB), small = mk(pS, qS);
        const [E1, E2] = r.chance(0.5) ? [big, small] : [small, big];
        const w = eliminate(E1, E2, k, [x, y]);
        return {
          level: 2, calc: false,
          prompt: `Solve the simultaneous equations ${pair(E1, E2)}`,
          answer: {type: 'point', value: [x, y]},
          hint: 'One equation can be multiplied so that a letter has the same coefficient in both. Multiply every term, on both sides.',
          solution: [...w.lines, w.check, `$x = ${x}$, $y = ${y}$`]
        };
      }
    },
    {
      // Both equations need multiplying (to the lowest common multiple of a pair of coefficients)
      id: 'g-multiply-both', level: 2,
      make(r) {
        const x = r.nonzero(-3, 6), y = r.nonzero(-3, 6);
        const PAIRS = [[2, 3], [3, 2], [3, 4], [4, 3], [2, 5], [5, 2], [3, 5], [5, 3]];
        const [a1, a2] = r.pick(PAIRS);
        const j0 = r.int(0, PAIRS.length - 1);              // first y pair (from a random start) with no common factor in either equation
        let [b1, b2] = PAIRS.map((_, j) => PAIRS[(j0 + j) % PAIRS.length]).find(([p, q]) => gcd(a1, p) === 1 && gcd(a2, q) === 1);
        b1 *= r.sign(); b2 *= r.sign();
        if (a1 * b2 === a2 * b1) b2 = -b2;                   // not parallel
        const E1 = [a1, b1, a1 * x + b1 * y], E2 = [a2, b2, a2 * x + b2 * y];
        const k = chooseVar(E1, E2);
        const w = eliminate(E1, E2, k, [x, y]);
        return {
          level: 2, calc: false,
          prompt: `Solve the simultaneous equations ${pair(E1, E2)}`,
          answer: {type: 'point', value: [x, y]},
          hint: 'No single multiplier makes a coefficient match. Multiply both equations so that one letter has the lowest common multiple of its two coefficients.',
          solution: [...w.lines, w.check, `$x = ${x}$, $y = ${y}$`]
        };
      }
    },
    {
      // Form two equations from a story, solve them, answer in context
      id: 'g-context', level: 3,
      make(r) {
        const st = r.pick(STORIES)(r);
        const k = chooseVar(st.E1, st.E2);
        const w = eliminate(st.E1, st.E2, k, st.sol, st.names);
        return {
          level: 3, calc: false,
          prompt: st.prompt,
          answer: {type: 'number', value: st.sol[st.ask], ...(st.unit ? {unit: st.unit} : {})},
          hint: st.hint,
          solution: [st.define, `$${eqn(st.E1, st.names)}$ (1) and $${eqn(st.E2, st.names)}$ (2)`, ...w.lines, st.answer]
        };
      }
    },
    {
      // Opposite sides of a rectangle are equal: two equations, then the area or perimeter
      id: 'g-rectangle', level: 3,
      make(r) {
        const x = r.int(3, 9), y = r.int(1, 5);
        const a = r.int(2, 4), c = r.int(1, a - 1), b = r.int(1, 3);
        const k = a - c, d = k * x + b * y;                 // top = bottom gives kx + by = d
        const e = r.int(2, 3), f = r.int(0, 3);
        const g = e * y + f - x, h = x - e * y;             // right = left gives x = ey + h
        const W = a * x + b * y, H = e * y + f;
        const top = `${tex.coef(a, 'x', true)} ${tex.coef(b, 'y')}`, bottom = tex.poly([c, d]);
        const left = tex.poly([e, f], 'y'), right = tex.poly([1, g]);
        const xe = tex.poly([e, h], 'y');
        const area = r.chance(0.6);
        const ht = Math.min(4, Math.max(1.4, 6 * H / W));
        return {
          level: 3, calc: false,
          prompt: `The diagram shows a rectangle, not drawn to scale. Its top side is $${side(top)}$ cm, its bottom side is $${side(bottom)}$ cm, its left side is $${side(left)}$ cm and its right side is $${side(right)}$ cm. Find the ${area ? 'area' : 'perimeter'} of the rectangle.`,
          figure: rectSides(`$${top}$`, `$${bottom}$`, `$${left}$`, `$${right}$`, 6, Math.round(ht * 10) / 10),
          answer: {type: 'number', value: area ? W * H : 2 * (W + H), unit: area ? 'cm²' : 'cm'},
          hint: 'Opposite sides of a rectangle are equal. That gives you two equations in $x$ and $y$.',
          solution: [
            `Opposite sides are equal: $${top} = ${bottom}$ and $${right} = ${left}$.`,
            `Rearrange: $${tex.coef(k, 'x', true)} ${tex.coef(b, 'y')} = ${d}$ and $x = ${xe}$.`,
            `Substitute for $x$: $${k === 1 ? xe : `${k}(${xe})`} ${tex.coef(b, 'y')} = ${d}$, so $${tex.term(k * e + b, 'y')}${k * h ? ` ${tex.signed(k * h)}` : ''} = ${d}$ and $y = ${y}$.`,
            `Then $x = ${times(e, y)}${h ? ` ${tex.signed(h)}` : ''} = ${x}$.`,
            `Top side $= ${times(a, x)} ${plusTimes(b, y)} = ${W}$ cm and left side $= ${times(e, y)}${f ? ` + ${f}` : ''} = ${H}$ cm.`,
            area ? `Area $= ${W} \\times ${H} = ${W * H}$ cm²` : `Perimeter $= 2(${W} + ${H}) = ${2 * (W + H)}$ cm`
          ]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: the first line/equation blue, the second orange, the solution point yellow, a wrong point pink.
  // Bar model (scene 3) is to scale with x = 4 and y = 2: x blocks blue, y blocks green.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'I\'m thinking of two numbers that add up to ten. What are they?',
            do: [{title: 'Two clues, one answer'}, {math: 'x + y = 10', id: 'c1', note: 'clue one'}]},
          {say: 'Lots of answers: one and nine, four and six, seven and three, even minus two and twelve.',
            do: [{math: '\\begin{array}{c|ccccc} x & 1 & 4 & 7 & -2 & \\ldots \\\\ \\hline y & 9 & 6 & 3 & 12 & \\ldots \\end{array}', id: 'tab'}]},
          {say: 'Second clue: their difference is four. Only one of those pairs fits both: seven and three.',
            do: [{math: 'x - y = 4', id: 'c2', note: 'clue two'}, {math: 'x = 7, \\quad y = 3', id: 'ans'}, {box: 'ans'}]},
          {say: 'Two equations that are both true at the same time are called simultaneous equations.',
            do: [{text: '**Simultaneous equations**: two equations, both true at the same time.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Picture it',
        layout: 'split',
        figure: {view: [-1, 11, -1, 11], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Every pair that adds to ten is a point on this straight line: x plus y equals ten.',
            do: [{title: 'Each equation is a line'}, {math: '\\cblue{x + y = 10}', id: 'l1'},
              {draw: {fn: '10-x', id: 'L1', color: 'blue', label: '$x + y = 10$', labelAt: 2.5}}]},
          {say: 'One, nine. Four, six. Seven, three. All on the line, with infinitely many more.',
            do: [{draw: [{point: [1, 9], color: 'blue'}, {point: [4, 6], color: 'blue'}, {point: [7, 3], color: 'blue'}]}]},
          {say: 'The second clue, x minus y equals four, is another line.',
            do: [{math: '\\corange{x - y = 4}', id: 'l2'}, {draw: {fn: 'x-4', id: 'L2', color: 'orange', label: '$x - y = 4$'}}]},
          {say: 'They cross at one point: seven, three. It is on both lines, so it solves both equations.',
            do: [{draw: [{seg: [[7, 3], [7, 0]], color: 'muted', dashed: true}, {seg: [[7, 3], [0, 3]], color: 'muted', dashed: true},
              {point: [7, 3], id: 'P', color: 'yellow'}, {label: [8.8, 3], text: '$(7, 3)$', color: 'yellow'}]},
            {math: 'x = 7, \\quad y = 3', id: 'ans'}, {box: 'ans'}]},
          {say: 'So solving simultaneous equations means finding where two lines cross. Algebra finds that point exactly, even off the grid.',
            do: [{text: 'The solution is the **crossing point**.', tone: 'good'}, {highlight: 'P'}]}
        ]
      },
      {
        chapter: 'Why subtracting works',
        layout: 'figure',
        figure: {view: [-0.6, 18.6, 0, 4.2], equal: true},
        beats: [
          {say: 'Now three x plus two y equals sixteen: three x blocks and two y blocks, sixteen long altogether.',
            do: [{title: 'Why subtracting works'},
              {draw: [{rect: [[0, 2.4], 4, 1.2], id: 'x1', color: 'blue', fill: true, label: '$x$'}, {rect: [[4, 2.4], 4, 1.2], id: 'x2', color: 'blue', fill: true, label: '$x$'},
                {rect: [[8, 2.4], 4, 1.2], color: 'blue', fill: true, label: '$x$'}, {rect: [[12, 2.4], 2, 1.2], color: 'green', fill: true, label: '$y$'},
                {rect: [[14, 2.4], 2, 1.2], color: 'green', fill: true, label: '$y$'}, {label: [17.3, 3], text: '$= 16$'}]},
              {math: '3x + 2y = 16', id: 's1'}]},
          {say: 'And x plus two y equals eight: one x block and two y blocks, eight long.',
            do: [{draw: [{rect: [[8, 0.6], 4, 1.2], color: 'blue', fill: true, label: '$x$'}, {rect: [[12, 0.6], 2, 1.2], color: 'green', fill: true, label: '$y$'},
              {rect: [[14, 0.6], 2, 1.2], color: 'green', fill: true, label: '$y$'}, {label: [17.3, 1.2], text: '$= 8$'}]},
            {math: 'x + 2y = 8', id: 's2'}]},
          {say: 'Line them up on the right. The y blocks match, so the difference is just two x blocks.',
            do: [{draw: {seg: [[8, 0.25], [8, 3.95]], color: 'muted', dashed: true}}, {highlight: 'x1'}, {highlight: 'x2'}]},
          {say: 'That difference is sixteen minus eight, so two x equals eight. Subtracting the equations does exactly this.',
            do: [{draw: {label: [4, 1.2], text: '$2x = 16 - 8 = 8$', color: 'pink'}}, {math: '(3x + 2y) - (x + 2y) = 16 - 8 \\quad\\Rightarrow\\quad 2x = 8', id: 's3'}]},
          {say: 'So x is four. Then four plus two y equals eight, so y is two.',
            do: [{math: 'x = 4, \\qquad 4 + 2y = 8, \\qquad y = 2', id: 'xy'}, {box: 'xy'}]}
        ]
      },
      {
        chapter: 'Elimination',
        layout: 'board',
        beats: [
          {say: 'This is elimination: make one letter disappear. Look at its signs in the two equations.',
            do: [{title: 'Elimination: add or subtract'}, {text: 'Same signs: **subtract**. Different signs: **add**.', tone: 'accent'}]},
          {say: 'Try five x plus two y equals nineteen, and three x minus two y equals five.',
            do: [{math: '\\begin{aligned} 5x + 2y &= 19 \\\\ 3x - 2y &= 5 \\end{aligned}', id: 'pr'}]},
          {say: 'Plus two y and minus two y: different signs, so add. The y terms cancel, leaving eight x equals twenty four.',
            do: [{math: '8x = 24', id: 'add', note: 'add: $2y + (-2y) = 0$'}]},
          {say: 'So x is three. In the first equation, fifteen plus two y equals nineteen, so y is two.',
            do: [{math: 'x = 3, \\qquad 15 + 2y = 19, \\qquad y = 2', id: 'y'}, {box: 'y'}]},
          {say: 'Check in the other equation: nine minus four is five. Both equations work.',
            do: [{math: '3(3) - 2(2) = 9 - 4 = 5 \\quad\\checkmark', id: 'chk'}]},
          {say: 'Your turn. Solve two x plus y equals nine, and x plus y equals five.',
            do: [{clear: 'board'}, {math: '\\begin{aligned} 2x + y &= 9 \\\\ x + y &= 5 \\end{aligned}', id: 'tq'},
              {try: 'Solve $2x + y = 9$ and $x + y = 5$.', seconds: 7}]},
          {say: 'Same signs, so subtract: x equals four. Then four plus y is five, so y is one.',
            do: [{answer: 'Subtract: $x = 4$. Then $4 + y = 5$, so $y = 1$.'}]}
        ]
      },
      {
        chapter: 'Multiply first',
        layout: 'board',
        beats: [
          {say: 'Sometimes nothing matches: four x plus three y equals seventeen, and two x minus y equals one.',
            do: [{title: 'Multiply first'}, {math: '\\begin{aligned} 4x + 3y &= 17 &&(1) \\\\ 2x - y &= 1 &&(2) \\end{aligned}', id: 'pr'}]},
          {say: 'Multiply the second equation by three. Every term, on both sides: six x minus three y equals three.',
            do: [{math: '(2) \\times 3\\text{:}\\quad 6x - 3y = 3 \\quad (3)', id: 'm', note: 'every term, both sides'}]},
          {say: 'A common slip: forgetting the right-hand side. Six x minus three y equals one breaks the balance.',
            do: [{math: '6x - 3y = 1', id: 'w', note: 'wrong: the $1$ was not multiplied'}, {strike: 'w'}]},
          {say: 'Now plus three y and minus three y: add. Ten x equals twenty, so x is two.',
            do: [{math: '(1) + (3)\\text{:}\\quad 10x = 20 \\quad\\Rightarrow\\quad x = 2', id: 'a'}]},
          {say: 'Substitute into two x minus y equals one: four minus y is one, so y is three.',
            do: [{math: '4 - y = 1 \\quad\\Rightarrow\\quad y = 3', id: 'y'}, {box: 'y'}]},
          {say: 'No single multiplier? Multiply both. Times three and times two make six x in each, and subtracting gives five y equals ten.',
            do: [{clear: 'board'}, {math: '\\begin{aligned} 2x + 3y &= 12 &&(\\times 3) \\\\ 3x + 2y &= 13 &&(\\times 2) \\end{aligned}', id: 'b'},
              {math: '6x + 9y = 36 \\qquad 6x + 4y = 26', id: 'b2', note: 'subtract: $5y = 10$'}]}
        ]
      },
      {
        chapter: 'Substitution',
        layout: 'split',
        figure: {view: [-1, 6.5, -2, 12], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'When one equation says what y is, substitute: y equals two x minus one, and three x minus y equals four.',
            do: [{title: 'Substitution'}, {math: '\\begin{aligned} y &= 2x - 1 \\\\ 3x - y &= 4 \\end{aligned}', id: 'pr'},
              {draw: [{fn: '2x-1', id: 'L1', color: 'blue', label: '$y = 2x - 1$'}, {fn: '3x-4', id: 'L2', color: 'orange', label: '$3x - y = 4$'}]}]},
          {say: 'Replace y with two x minus one, in brackets, because the minus sign belongs to all of it.',
            do: [{math: '3x - (2x - 1) = 4', id: 's1', note: 'brackets!'}]},
          {say: 'Minus minus one is plus one. So three x minus two x plus one equals four, and x is three.',
            do: [{math: '3x - 2x + 1 = 4 \\quad\\Rightarrow\\quad x = 3', id: 's2'}]},
          {say: 'Then y is two times three, minus one, which is five. The lines cross at three, five.',
            do: [{math: 'y = 2(3) - 1 = 5', id: 'y'}, {box: 'y'}, {draw: {point: [3, 5], id: 'P', color: 'yellow', label: '$(3, 5)$', anchor: 'w'}}]},
          {say: 'Without brackets you get x equals five and y equals nine. That point is on only one line: wrong.',
            do: [{math: '3x - 2x - 1 = 4 \\quad\\Rightarrow\\quad x = 5', id: 'w', note: 'no brackets'}, {strike: 'w'},
              {draw: {point: [5, 9], id: 'Q', color: 'pink', label: '$(5, 9)$', anchor: 'se'}}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 12, -1, 12], axes: true, grid: true, ticks: 1, axisLabels: ['a', 'c'], equal: true},
        beats: [
          {say: 'Exam style. Two adults and three children pay thirty one dollars; three adults and one child pay twenty nine. Find each ticket price.',
            do: [{title: 'Exam-style'}, {table: [['family', 'adults', 'children', 'total'], ['first', '$2$', '$3$', '\\$31'], ['second', '$3$', '$1$', '\\$29']], id: 'tb'},
              {draw: {label: [1.2, 1.6], text: '$a$ = adult price, $c$ = child price', color: 'yellow'}}]},
          {say: 'Let an adult ticket cost a dollars and a child ticket c dollars. Each family gives an equation, and a line.',
            do: [{math: '2a + 3c = 31 \\quad (1)', id: 'e1'}, {math: '3a + c = 29 \\quad (2)', id: 'e2'},
              {draw: [{fn: '(31-2x)/3', color: 'blue', label: '$2a + 3c = 31$'}, {fn: '29-3x', color: 'orange', label: '$3a + c = 29$', labelAt: 6}]}]},
          {say: 'Multiply equation two by three, so both have three c: nine a plus three c equals eighty seven.',
            do: [{fade: 'tb'}, {math: '(2) \\times 3\\text{:}\\quad 9a + 3c = 87 \\quad (3)', id: 'e3'}]},
          {say: 'Same signs, so subtract equation one from equation three: seven a equals fifty six, so a is eight.',
            do: [{math: '(3) - (1)\\text{:}\\quad 7a = 56 \\quad\\Rightarrow\\quad a = 8', id: 'a'}]},
          {say: 'Substitute into equation two: twenty four plus c is twenty nine, so c is five, where the lines cross.',
            do: [{math: '24 + c = 29 \\quad\\Rightarrow\\quad c = 5', id: 'c'}, {draw: {point: [8, 5], id: 'P', color: 'yellow', label: '$(8, 5)$', anchor: 'ne'}}]},
          {say: 'Answer in words: adult tickets cost eight dollars, child tickets five. Check: sixteen plus fifteen is thirty one.',
            do: [{text: 'Adult ticket \\$8, child ticket \\$5.', id: 'ans', tone: 'good'}, {box: 'ans'}, {math: '2(8) + 3(5) = 16 + 15 = 31 \\quad\\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1, 11, -1, 11], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'To recap. Each equation is a straight line, and the solution is where they cross.',
            do: [{title: 'Recap'}, {draw: [{fn: '10-x', color: 'blue', label: '$x + y = 10$', labelAt: 2.5}, {fn: 'x-4', color: 'orange', label: '$x - y = 4$'},
              {point: [7, 3], color: 'yellow'}, {label: [8.8, 3], text: '$(7, 3)$', color: 'yellow'}]},
            {text: 'Solution = where the lines **cross**.'}]},
          {say: 'Elimination: match a coefficient, multiplying every term if needed. Same signs subtract, different signs add.',
            do: [{list: ['Elimination: match a coefficient', 'Multiply **every** term, both sides', 'Same signs subtract, different signs add']}]},
          {say: 'Substitution: replace a letter with its expression, in brackets. Then find the other letter and check both equations.',
            do: [{list: ['Substitution: use brackets', 'Find both letters, then check both equations']}]}
        ]
      }
    ]
  }
};
