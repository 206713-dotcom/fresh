// Linear inequalities (0580/0607 C2.6 and E2.6.2): the four signs, reading and drawing number lines (open
// circle for < and >, filled for ≤ and ≥), double inequalities, listing integers and writing inequalities from
// words (Core C2.6); then solving linear inequalities, including the sign reversal and double inequalities such
// as −3 ≤ 3x − 2 < 7. Solving is Extended (E2.6.2) but has no other home in the catalogue, and
// inequality-regions, modulus and quad-inequalities build on it, so it is taught here and signposted as
// Extended. Regions on graphs (E2.6.3–4) are left to inequality-regions.
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const LT = '<', LE = '\\le', GT = '>', GE = '\\ge';
/** The same sign facing the other way (what dividing by a negative does). */
const FLIP = {'<': '>', '>': '<', '\\le': '\\ge', '\\ge': '\\le'};
/** Strict ↔ inclusive, same direction. */
const TOGGLE = {'<': '\\le', '\\le': '<', '>': '\\ge', '\\ge': '>'};
const isStrict = s => s === LT || s === GT;
const isUpper = s => s === LT || s === LE;   // x < k or x ≤ k: an upper limit
const holds = (a, s, b) => (s === LT ? a < b : s === LE ? a <= b : s === GT ? a > b : a >= b);
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
const range = (a, b) => Array.from({length: Math.max(0, b - a + 1)}, (_, i) => a + i);
const list = vals => vals.map(tex.num).join(', ');

/** p/q in lowest terms with q > 0. */
function lowest(p, q) {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(Math.abs(p), q) || 1;
  return [p / g, q / g];
}
/** p/q as TeX, with its mixed-number form when it is not whole: '\\frac{13}{3} = 4\\tfrac{1}{3}'. */
function bound(p, q) {
  const [a, b] = lowest(p, q);
  if (b === 1) return tex.num(a);
  const s = a < 0 ? '-' : '', A = Math.abs(a), w = Math.floor(A / b);
  return `${tex.frac(a, b)} = ${s}${w ? w : ''}\\tfrac{${A % b}}{${b}}`;
}
/** A positive decimal for a solution line: exact when short, otherwise truncated with "…". */
function dec(x) {
  const r9 = roundTo(x, 9);
  if (Number.isInteger(r9)) return tex.num(r9);
  if (Number.isInteger(roundTo(x * 100, 6))) return tex.num(roundTo(x, 2));
  return `${(Math.floor(x * 100) / 100).toFixed(2)}\\ldots`;
}
/** Money in a prompt: 3 → "3", 2.5 → "2.50". */
const money = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));

/**
 * Items for a solution drawn above a number line at height y. lo/hi = {at, incl} or null (null: an arrow
 * runs to that edge). Open circles have radius r (match it to the dot size at the figure's scale).
 */
function solution(lo, hi, {y = 0.35, r = 0.16, edge = [-6, 6], color = 'blue', id = ''} = {}) {
  const tag = s => (id ? {id: id + s} : {});
  const a = lo ? lo.at + (lo.incl ? 0 : r) : null, b = hi ? hi.at - (hi.incl ? 0 : r) : null;
  const out = [];
  if (lo && hi) out.push({seg: [[a, y], [b, y]], color, ...tag('L')});
  else if (lo) out.push({seg: [[a, y], [edge[1], y]], color, arrow: true, ...tag('L')});
  else out.push({seg: [[b, y], [edge[0], y]], color, arrow: true, ...tag('L')});
  for (const [e, s] of [[lo, 'a'], [hi, 'b']]) {
    if (e) out.push(e.incl ? {point: [e.at, y], color, ...tag(s)} : {circle: [[e.at, y], r], color, ...tag(s)});
  }
  return out;
}
/** Practice-card number line with whole-number ticks from lo to hi and a solution drawn on it. */
function lineFigure(lo, hi, from, to) {
  const w = hi - lo + 1.4;
  return {view: [lo - 0.7, hi + 0.7, -0.6, 1], axes: 'x', ticks: 1, equal: true, aspect: 3.2,
    items: solution(from, to, {r: Math.max(0.12, 0.016 * w), edge: [lo - 0.45, hi + 0.45]})};
}

// g-words: a sentence that hides an inequality sign.
const WORDS = [
  {s: n => `A lift can carry **at most** $${n}$ people. There are $p$ people in the lift.`, v: 'p', op: LE, phrase: 'at most', n: [6, 15]},
  {s: n => `You must be **at least** $${n}$ years old to join a club. A member is $a$ years old.`, v: 'a', op: GE, phrase: 'at least', n: [12, 18]},
  {s: n => `A suitcase must weigh **less than** $${n}$ kg. Its mass is $m$ kg.`, v: 'm', op: LT, phrase: 'less than', n: [20, 32]},
  {s: n => `**More than** $${n}$ people came to a concert. The number of people who came is $c$.`, v: 'c', op: GT, phrase: 'more than', n: [2, 9], k: 100},
  {s: n => `**No more than** $${n}$ students can go on a school trip. The number who go is $s$.`, v: 's', op: LE, phrase: 'no more than', n: [25, 60]},
  {s: n => `Riders must be **at least** $${n}$ cm tall. A rider is $h$ cm tall.`, v: 'h', op: GE, phrase: 'at least', n: [9, 16], k: 10},
  {s: n => `The temperature stayed **below** $${n}$ °C all day. The temperature was $t$ °C.`, v: 't', op: LT, phrase: 'below', n: [5, 30]},
  {s: n => `A parcel costs extra if it weighs **over** $${n}$ kg. An extra-cost parcel weighs $w$ kg.`, v: 'w', op: GT, phrase: 'over', n: [2, 10]},
  {s: n => `A bus seats a **maximum** of $${n}$ passengers. The bus has $p$ passengers.`, v: 'p', op: LE, phrase: 'a maximum of', n: [20, 60]},
  {s: n => `A quiz needs a **minimum** of $${n}$ players. A quiz has $q$ players.`, v: 'q', op: GE, phrase: 'a minimum of', n: [3, 8]},
  {s: n => `**Fewer than** $${n}$ tickets are left. The number of tickets left is $k$.`, v: 'k', op: LT, phrase: 'fewer than', n: [5, 40]},
  {s: n => `Bags must be **under** $${n}$ kg to go in the cabin. A bag has mass $b$ kg.`, v: 'b', op: LT, phrase: 'under', n: [6, 12]},
  {s: n => `A bus must leave **at most** $${n}$ minutes late. It leaves $t$ minutes late.`, v: 't', op: LE, phrase: 'at most', n: [3, 15]}
];

export default {
  id: 'inequalities',
  title: 'Linear inequalities and number lines',
  unit: 'algebra',
  tier: 'core',
  requires: ['linear-equations'],
  syllabus: {'0580': ['C2.6', 'E2.6'], '0607': ['C2.6', 'E2.6']},
  summary: 'Read, write and solve inequalities, and show their solutions on a number line.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Many real limits are not one exact number but a whole range: "you must be at least $16$", "the lift holds at most $8$ people". Inequalities describe these ranges, and solving them answers questions such as "what is the greatest number of tickets I can buy?"',
    sections: [
      {
        title: 'The four signs',
        body: [
          '$x > 3$ means $x$ is **greater than** $3$, and $x < 3$ means $x$ is **less than** $3$. These are **strict** inequalities: the boundary, $3$, is not included. $3.1$ satisfies $x > 3$, but $3$ does not.',
          'With a line underneath, the boundary is included: $x \\ge 3$ means "greater than or equal to $3$" and $x \\le 3$ means "less than or equal to $3$". These are **inclusive** inequalities.',
          'The wide end of the sign always faces the bigger number, so you can read an inequality from either side: $7 > x$ says the same as $x < 7$.',
          'Words turn into signs. "At least $16$" includes $16$, so it is $\\ge 16$; "at most", "no more than" and "maximum" give $\\le$; "more than" and "over" give $>$; "less than", "under" and "below" give $<$.'
        ],
        tip: 'To read a reversed inequality, start from the letter: $5 \\le x$ says "$x$ is greater than or equal to $5$", so it is $x \\ge 5$.'
      },
      {
        title: 'Number lines and integers',
        body: [
          'An inequality has infinitely many solutions, so we draw them on a number line. Put a circle at the boundary: an **open circle** when the boundary is not included ($<$ or $>$) and a **filled circle** when it is ($\\le$ or $\\ge$). Then draw a line towards the solutions: right for bigger numbers, left for smaller ones.',
          'A **double inequality** such as $-3 \\le x < 1$ says two things at once: $x \\ge -3$ and $x < 1$. On a number line it is a filled circle at $-3$ and an open circle at $1$, joined by a line.',
          'If $x$ must be an integer, list the whole numbers in the range, checking each end separately. For $-3 \\le x < 1$: $-3$ is in, $1$ is out, so $x = -3, -2, -1, 0$.'
        ],
        tip: 'With negative boundaries, picture the number line: the smallest integer greater than $-2.5$ is $-2$, not $-3$, because $-3$ is further left.'
      },
      {
        title: 'Solving an inequality (Extended)',
        body: [
          'Solving inequalities is part of the Extended syllabus. Solve an inequality like an equation: do the same to both sides until $x$ is on its own. If one side is bigger than the other, it is still bigger after you add or subtract the same number, or multiply or divide both sides by the same **positive** number.',
          'For example, $3x + 2 > 14$ gives $3x > 12$ (subtract $2$) and then $x > 4$ (divide by $3$). The answer is a range, so keep the inequality sign on every line: never swap it for $=$.',
          'With $x$ on both sides, collect the $x$ terms on the side with more of them, so the coefficient stays positive: $5x - 3 \\ge 2x + 9$ gives $3x \\ge 12$, so $x \\ge 4$.'
        ],
        tip: 'Check with a number inside your answer. For $x > 4$, try $x = 5$: $3 \\times 5 + 2 = 17$, and $17 > 14$ is true.'
      },
      {
        title: 'Multiplying or dividing by a negative',
        body: [
          '$2 < 4$ is true. Multiply both sides by $-1$ and you get $-2$ and $-4$, but now $-2 > -4$. Multiplying by a negative number reflects every number through $0$, so the order turns round.',
          'So when you multiply or divide both sides by a **negative** number, **reverse** the inequality sign: $-2x \\ge 6$ gives $x \\le -3$. You can also avoid it by adding the $x$ term to the other side first.',
          'In a double inequality, do the same to all three parts. For $-3 \\le 3x - 2 < 7$, add $2$ to get $-1 \\le 3x < 9$, then divide by $3$: $-\\tfrac{1}{3} \\le x < 3$.'
        ],
        formula: '-2x \\ge 6 \\quad\\Longrightarrow\\quad x \\le -3',
        tip: 'Reverse the sign only for multiplying or dividing by a negative. $3x > -12$ gives $x > -4$: you divided by $+3$, so nothing turns round.'
      }
    ],
    keyFacts: [
      {label: 'Strict inequality: open circle on a number line', tex: 'x > a \\quad\\text{or}\\quad x < a'},
      {label: 'Inclusive inequality: filled circle', tex: 'x \\ge a \\quad\\text{or}\\quad x \\le a'},
      {label: 'Reading an inequality from either side', tex: '7 > x \\iff x < 7'},
      {label: 'Dividing by a negative reverses the sign', tex: '-2x > 6 \\;\\Longrightarrow\\; x < -3'},
      {label: 'Double inequality: do the same to all three parts', tex: '-3 \\le 3x - 2 < 7 \\;\\Longrightarrow\\; -\\tfrac{1}{3} \\le x < 3'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Reading a number line',
      level: 1,
      question: 'A number line has a **filled** circle at $-2$ and an **open** circle at $3$, joined by a line. Write down the inequality it shows, and list the integers that satisfy it.',
      steps: [
        {text: 'The filled circle means $-2$ itself is included, so $x$ is greater than **or equal to** $-2$.', tex: '-2 \\le x'},
        {text: 'The open circle means $3$ is **not** included, so $x$ is strictly less than $3$.', tex: 'x < 3'},
        {text: 'The line joins the circles, so both are true at once. Write them as one double inequality.', tex: '-2 \\le x < 3'},
        {text: 'For the integers, start at $-2$ (it is included) and count up, stopping before $3$ (it is not).', tex: 'x = -2, -1, 0, 1, 2'}
      ],
      answer: '$-2 \\le x < 3$; the integers are $-2, -1, 0, 1, 2$.'
    },
    {
      title: 'Dividing by a negative (Extended)',
      level: 2,
      question: 'Solve $7 - 3x \\le 19$ and show the solution on a number line.',
      steps: [
        {text: 'Get the $x$ term on its own: subtract $7$ from both sides. Subtracting never changes the sign.', tex: '-3x \\le 12'},
        {text: 'Divide both sides by $-3$. Dividing by a negative number turns the order of numbers round, so the sign must **reverse**.', tex: 'x \\ge -4'},
        {text: 'On the number line: a filled circle at $-4$, because $-4$ is included, and a line going right, towards the bigger numbers.'},
        {text: 'Check with a number in the answer, $x = 0$: $7 - 0 = 7$, and $7 \\le 19$ is true. A number outside it, $x = -5$, gives $22$, which is too big.', tex: '7 - 3(0) = 7 \\le 19 \\quad\\checkmark'}
      ],
      answer: '$x \\ge -4$'
    },
    {
      title: 'Exam-style: who has more? (Extended)',
      level: 3,
      question: 'Ben has \\$40 and saves \\$6 each week. Cara has \\$100 and spends \\$4 of it each week. Form an inequality and solve it to find the least number of whole weeks after which Ben has more money than Cara.',
      steps: [
        {text: 'After $w$ weeks Ben has $40 + 6w$ dollars and Cara has $100 - 4w$ dollars. "More than" is the strict sign $>$.', tex: '40 + 6w > 100 - 4w'},
        {text: 'Add $4w$ to both sides, so the $w$ terms are together on the left with a positive coefficient.', tex: '40 + 10w > 100'},
        {text: 'Subtract $40$ from both sides.', tex: '10w > 60'},
        {text: 'Divide by $10$. It is positive, so the sign stays the same.', tex: 'w > 6'},
        {text: 'The sign is strict: after exactly $6$ weeks they both have \\$76. The first whole number above $6$ is $7$. Check: after $7$ weeks Ben has \\$82 and Cara has \\$72.'}
      ],
      answer: 'After $7$ weeks.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Forgetting to reverse the sign: $-2x > 8$, so $x > -4$.',
      right: 'Dividing by $-2$ reverses the sign: $x < -4$.',
      why: 'Dividing by a negative turns the order of numbers round. Test $x = 0$: it fits $x > -4$, but $-2 \\times 0 = 0$ is not greater than $8$. Test $x = -5$: $-2 \\times (-5) = 10 > 8$ is true, and $-5 < -4$.'
    },
    {
      wrong: 'Reversing the sign because there is a minus sign somewhere: $3x > -12$, so $x < -4$.',
      right: 'You divided by $+3$, so the sign stays: $x > -4$.',
      why: 'Only multiplying or dividing **both sides by a negative** reverses the sign. A negative number on the other side does not. Test $x = 0$: $3 \\times 0 = 0 > -12$ is true, and $0 > -4$.'
    },
    {
      wrong: 'Ignoring which ends are included: listing the integers in $-2 < x \\le 3$ as $-2, -1, 0, 1, 2, 3$.',
      right: '$-2$ is not included, so the integers are $-1, 0, 1, 2, 3$.',
      why: 'A strict sign ($<$, open circle) leaves the boundary out; an inclusive sign ($\\le$, filled circle) keeps it in. Check each end separately.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'You must be **at least** $16$ years old to join a club. Which inequality describes the age, $a$ years, of a member?',
      answer: {type: 'mcq', choices: ['$a \\ge 16$', '$a > 16$', '$a \\le 16$', '$a < 16$'], correct: 0,
        why: {1: '"At least $16$" includes $16$ itself: a $16$-year-old can join. The sign needs the line underneath.',
          2: '$a \\le 16$ means $16$ or younger. "At least" means $16$ or **older**.',
          3: '$a < 16$ describes the people who are too young to join.'}},
      hint: 'Can someone who is exactly $16$ join? Can someone older?',
      solution: ['"At least $16$" means $16$ or more.', '$16$ itself is allowed, so the sign includes "equal to": $a \\ge 16$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The number line shows an inequality in $x$ with its boundary at $-4$. Which inequality does it show?',
      figure: lineFigure(-6, 6, {at: -4, incl: false}, null),
      answer: {type: 'mcq', choices: ['$x > -4$', '$x \\ge -4$', '$x < -4$', '$x > 4$'], correct: 0,
        why: {1: 'The circle at $-4$ is open, so $-4$ itself is **not** included: the sign must be strict.',
          2: 'The line goes to the right, towards bigger numbers, so $x$ is **greater** than $-4$.',
          3: 'The circle is at $-4$, to the left of $0$, not at $4$.'}},
      hint: 'Read two things: is the circle open or filled, and which way does the line go?',
      solution: ['The circle is open, so $-4$ is not included: the sign is $>$ or $<$.', 'The line goes right, towards bigger numbers, so $x > -4$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'List the integers $n$ such that $-3 < n \\le 2$.',
      answer: {type: 'set', values: [-2, -1, 0, 1, 2], var: null},
      hint: 'Check each end on its own. Is $-3$ allowed? Is $2$ allowed?',
      solution: ['$-3 < n$: the sign is strict, so $-3$ is **not** included.', '$n \\le 2$: the sign is inclusive, so $2$ **is** included.', 'The integers are $-2, -1, 0, 1, 2$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The number line shows the values of $x$ between boundaries at $-1$ and $4$. $x$ is an integer. List the possible values of $x$.',
      figure: lineFigure(-3, 6, {at: -1, incl: true}, {at: 4, incl: false}),
      answer: {type: 'set', values: [-1, 0, 1, 2, 3], var: null},
      hint: 'A filled circle means that number is included; an open circle means it is not.',
      solution: ['The circle at $-1$ is filled, so $-1$ is included.', 'The circle at $4$ is open, so $4$ is not included: the inequality is $-1 \\le x < 4$.', 'The integers are $-1, 0, 1, 2, 3$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write down the smallest integer that satisfies $x > -2.5$.',
      answer: {type: 'number', value: -2},
      hint: 'On a number line, the numbers greater than $-2.5$ are to its right. Which integer do you meet first?',
      solution: ['$-2.5$ lies between $-3$ and $-2$.', '"Greater than" means to the right, and $-3$ is to the left, so $-3$ is too small.', 'The smallest integer is $-2$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: '(Extended) Find the largest integer $x$ that satisfies $5x + 3 < 28$.',
      answer: {type: 'number', value: 4},
      hint: 'Solve it like an equation, keeping the $<$ sign. Then decide: is the boundary itself allowed?',
      solution: ['Subtract $3$ from both sides: $5x < 25$', 'Divide both sides by $5$: $x < 5$', '$5$ itself is not allowed (the sign is strict), so the largest integer is $4$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: '(Extended) Solve $-3x > 12$.',
      answer: {type: 'mcq', choices: ['$x < -4$', '$x > -4$', '$x < 4$', '$x \\le -4$'], correct: 0,
        why: {1: 'You divided by $-3$, a negative number, so the inequality sign must be reversed.',
          2: '$12 \\div (-3) = -4$, not $4$.',
          3: 'The original sign is strict, so the answer stays strict: reversing turns $>$ into $<$, not into $\\le$.'}},
      hint: 'You need to divide both sides by $-3$. What does dividing by a negative do to the sign?',
      solution: ['Divide both sides by $-3$.', 'Dividing by a negative number reverses the sign: $x < -4$.', 'Check with $x = -5$: $-3 \\times (-5) = 15$, and $15 > 12$ $\\checkmark$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '(Extended) Find the smallest integer $n$ that satisfies $2n + 11 \\ge 4$.',
      answer: {type: 'number', value: -3},
      hint: 'Solve for $n$ first. The boundary is not a whole number: which integers lie on the correct side of it?',
      solution: ['Subtract $11$ from both sides: $2n \\ge -7$', 'Divide by $2$: $n \\ge -3.5$', 'The integers greater than or equal to $-3.5$ are $-3, -2, -1, \\ldots$, so the smallest is $-3$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: '(Extended) List the integer values of $x$ that satisfy $-5 < 2x \\le 6$.',
      answer: {type: 'set', values: [-2, -1, 0, 1, 2, 3], var: null},
      hint: 'Divide all three parts by $2$ first. Then check each end: is it included?',
      solution: ['Divide all three parts by $2$: $-2.5 < x \\le 3$', '$-2.5$ is not an integer, so the first integer is $-2$; $3$ is included.', 'The integers are $-2, -1, 0, 1, 2, 3$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '(Extended) Solve $5x - 3 > 2x + 9$.',
      answer: {type: 'mcq', choices: ['$x > 4$', '$x > 2$', '$x < 4$', '$x > \\frac{12}{7}$'], correct: 0,
        why: {1: 'To remove the $-3$, **add** $3$ to both sides: $9 + 3 = 12$, so $3x > 12$.',
          2: 'You divided by $+3$, a positive number, so the sign does not reverse.',
          3: 'Subtract $2x$ from both sides (leaving $3x$); do not add it.'}},
      hint: 'Collect the $x$ terms on the left: subtract $2x$ from both sides first.',
      solution: ['Subtract $2x$ from both sides: $3x - 3 > 9$', 'Add $3$ to both sides: $3x > 12$', 'Divide by $3$: $x > 4$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'How many integers satisfy $-2 < x \\le 5$?',
      answer: {type: 'number', value: 7},
      hint: 'List them, starting just above the lower boundary. Is the upper boundary included?',
      solution: ['$-2$ is not included (strict); $5$ is included (inclusive).', 'The integers are $-1, 0, 1, 2, 3, 4, 5$.', 'That is $7$ integers.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: '(Extended) Solve the inequality $-4 < 3x + 2 \\le 15$. Write down all the integer values of $x$ that satisfy it.',
      answer: {type: 'set', values: [-1, 0, 1, 2, 3, 4], var: null},
      hint: 'Do the same to all three parts: subtract $2$ first, then divide by $3$.',
      solution: ['Subtract $2$ from all three parts: $-6 < 3x \\le 13$', 'Divide all three parts by $3$: $-2 < x \\le \\frac{13}{3} = 4\\tfrac{1}{3}$', '$-2$ is not included and $4\\tfrac{1}{3}$ is not a whole number.', 'The integers are $-1, 0, 1, 2, 3, 4$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '(Extended) A gym charges a joining fee of \\$25 and then \\$12 for each month. Sara can spend at most \\$150. Form an inequality in $m$, the number of months, and solve it to find the greatest number of whole months Sara can pay for.',
      answer: {type: 'number', value: 10, unit: 'months'},
      hint: 'The total cost is $25 + 12m$. "At most \\$150" means the cost is less than or equal to $150$.',
      solution: ['$25 + 12m \\le 150$', 'Subtract $25$: $12m \\le 125$', 'Divide by $12$: $m \\le 10.41\\ldots$', 'The greatest whole number of months is $10$ (check: $25 + 120 = 145 \\le 150$).']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '(Extended) Solve $1 - 2x \\ge 8$, and write down the largest integer that satisfies it.',
      answer: {type: 'number', value: -4},
      hint: 'Subtract $1$, then divide by $-2$. What does dividing by a negative do to the sign?',
      solution: ['Subtract $1$ from both sides: $-2x \\ge 7$', 'Divide by $-2$ and reverse the sign: $x \\le -3.5$', 'The integers less than or equal to $-3.5$ are $-4, -5, \\ldots$, so the largest is $-4$.', 'Check $x = -4$: $1 - 2 \\times (-4) = 9$, and $9 \\ge 8$ $\\checkmark$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: '(Extended) $n$ is an integer. $2n + 7 > 1$ and $3n - 4 \\le 8$. Find all the possible values of $n$.',
      answer: {type: 'set', values: [-2, -1, 0, 1, 2, 3, 4], var: null},
      hint: 'Solve each inequality on its own, then combine them into one double inequality.',
      solution: ['$2n + 7 > 1$, so $2n > -6$, so $n > -3$.', '$3n - 4 \\le 8$, so $3n \\le 12$, so $n \\le 4$.', 'Together: $-3 < n \\le 4$.', 'So $n = -2, -1, 0, 1, 2, 3, 4$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: '(Extended) $a$ and $b$ are integers with $-2 \\le a < 4$ and $1 < b \\le 5$. Find the largest possible value of $a - b$.',
      answer: {type: 'number', value: 1},
      hint: 'To make $a - b$ as large as possible, make $a$ as big as you can and $b$ as small as you can.',
      solution: ['$a < 4$, so the largest integer $a$ can be is $3$.', '$b > 1$, so the smallest integer $b$ can be is $2$.', 'The largest value of $a - b$ is $3 - 2 = 1$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // List or count the integers in a double inequality, given as symbols or as a number line
      id: 'g-integers', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'n', 'y']);
        const lo = r.int(-6, 2), hi = lo + r.int(3, 6);
        const op1 = r.pick([LT, LE]), op2 = r.pick([LT, LE]);
        const vals = range(lo + (op1 === LT ? 1 : 0), hi - (op2 === LT ? 1 : 0));
        const ineq = `${tex.num(lo)} ${op1} ${v} ${op2} ${tex.num(hi)}`;
        const end = (n, op) => (op === LE ? `$${tex.num(n)}$ is included ($\\le$)` : `$${tex.num(n)}$ is not included ($<$)`);
        const mode = r.pick(['list', 'list', 'line', 'count']);
        if (mode === 'line') {
          const circ = (n, op) => (op === LE ? `filled, so $${tex.num(n)}$ is included` : `open, so $${tex.num(n)}$ is not included`);
          return {
            level: 1, calc: false,
            prompt: `The number line shows an inequality for $${v}$, with boundaries at $${tex.num(lo)}$ and $${tex.num(hi)}$. $${v}$ is an integer. List the possible values of $${v}$.`,
            figure: lineFigure(lo - 2, hi + 2, {at: lo, incl: op1 === LE}, {at: hi, incl: op2 === LE}),
            answer: {type: 'set', values: vals, var: null},
            hint: 'A filled circle means that number is included; an open circle means it is not. Check both ends.',
            solution: [`The circle at $${tex.num(lo)}$ is ${circ(lo, op1)}. The circle at $${tex.num(hi)}$ is ${circ(hi, op2)}.`,
              `So $${ineq}$.`, `The integers are $${list(vals)}$.`]
          };
        }
        const count = mode === 'count';
        return {
          level: 1, calc: false,
          prompt: count ? `How many integers $${v}$ satisfy $${ineq}$?` : `List the integers $${v}$ such that $${ineq}$.`,
          answer: count ? {type: 'number', value: vals.length} : {type: 'set', values: vals, var: null},
          hint: count ? 'List them first. At each end, ask: is the boundary itself allowed?'
            : `Check each end on its own: is $${tex.num(lo)}$ allowed? Is $${tex.num(hi)}$ allowed?`,
          solution: [`${end(lo, op1)}; ${end(hi, op2)}.`, `The integers are $${list(vals)}$.`,
            ...(count ? [`That is $${vals.length}$ integers.`] : [])]
        };
      }
    },
    {
      // Read a number line: which inequality does it show? (single boundary or double inequality)
      id: 'g-read-line', level: 1,
      make(r) {
        if (r.chance(0.55)) {
          const a = r.int(-5, 5), up = r.chance(0.5), incl = r.chance(0.5);
          const op = up ? (incl ? GE : GT) : (incl ? LE : LT);
          const end = {at: a, incl};
          return {
            level: 1, calc: false,
            prompt: `The number line shows an inequality in $x$ with its boundary at $${a}$. Which inequality does it show?`,
            figure: lineFigure(-6, 6, up ? end : null, up ? null : end),
            answer: {type: 'mcq', correct: 0,
              choices: [`$x ${op} ${a}$`, `$x ${TOGGLE[op]} ${a}$`, `$x ${FLIP[op]} ${a}$`, a !== 0 ? `$x ${op} ${-a}$` : `$x ${TOGGLE[FLIP[op]]} ${a}$`],
              why: {1: incl ? `The circle at $${a}$ is filled, so $${a}$ is included: the sign needs the line underneath.`
                : `The circle at $${a}$ is open, so $${a}$ is not included: the sign must be strict.`,
              2: up ? 'The line goes to the right, towards bigger numbers, so $x$ is greater than the boundary.'
                : 'The line goes to the left, towards smaller numbers, so $x$ is less than the boundary.',
              3: a !== 0 ? `The circle is at $${a}$, not at $${-a}$: read the number under it.`
                : `Check both things: the line goes ${up ? 'right' : 'left'} and the circle is ${incl ? 'filled' : 'open'}.`}},
            hint: 'Read two things: is the circle open or filled, and which way does the line go?',
            solution: [`The circle is ${incl ? 'filled, so the boundary is included' : 'open, so the boundary is not included'}.`,
              `The line goes ${up ? 'right, towards bigger numbers' : 'left, towards smaller numbers'}, so $x ${op} ${a}$.`]
          };
        }
        const lo = r.int(-5, 1), hi = lo + r.int(2, 5), li = r.chance(0.5), hiI = r.chance(0.5);
        const o1 = li ? LE : LT, o2 = hiI ? LE : LT;
        return {
          level: 1, calc: false,
          prompt: `The number line shows an inequality in $x$ with boundaries at $${lo}$ and $${hi}$. Which inequality does it show?`,
          figure: lineFigure(-6, 6, {at: lo, incl: li}, {at: hi, incl: hiI}),
          answer: {type: 'mcq', correct: 0,
            choices: [`$${lo} ${o1} x ${o2} ${hi}$`, `$${lo} ${TOGGLE[o1]} x ${TOGGLE[o2]} ${hi}$`, `$${lo} ${TOGGLE[o1]} x ${o2} ${hi}$`, `$x ${li ? GE : GT} ${lo}$`],
            why: {1: 'Filled circles mean $\\le$ (included) and open circles mean $<$ (not included). Read each circle again.',
              2: `Look again at the circle at $${lo}$: it is ${li ? 'filled, so it is included' : 'open, so it is not included'}.`,
              3: `The line stops at $${hi}$, so $x$ has an upper limit too: you need both ends.`}},
          hint: 'Read each circle: filled means included, open means not included.',
          solution: [`At $${lo}$ the circle is ${li ? `filled: $${lo} \\le x$` : `open: $${lo} < x$`}. At $${hi}$ it is ${hiI ? `filled: $x \\le ${hi}$` : `open: $x < ${hi}$`}.`,
            `Together: $${lo} ${o1} x ${o2} ${hi}$.`]
        };
      }
    },
    {
      // Turn words ("at least", "no more than", "below" …) into an inequality sign
      id: 'g-words', level: 1,
      make(r) {
        const c = r.pick(WORDS);
        const n = r.int(c.n[0], c.n[1]) * (c.k || 1);
        const op = c.op, v = c.v, upper = isUpper(op), strict = isStrict(op);
        const side = upper ? 'below' : 'above', Phrase = c.phrase[0].toUpperCase() + c.phrase.slice(1);
        return {
          level: 1, calc: false,
          prompt: `${c.s(n)} Which inequality describes $${v}$?`,
          answer: {type: 'mcq', correct: 0,
            choices: [`$${v} ${op} ${n}$`, `$${v} ${TOGGLE[op]} ${n}$`, `$${v} ${FLIP[op]} ${n}$`, `$${v} ${TOGGLE[FLIP[op]]} ${n}$`],
            why: {1: strict ? `"${Phrase} $${n}$" does not include $${n}$ itself, so the sign is strict: $${op}$.`
              : `"${Phrase} $${n}$" includes $${n}$ itself, so the sign has the line underneath: $${op}$.`,
            2: `This points the wrong way: "${c.phrase} $${n}$" means $${v}$ is ${side} $${n}$${strict ? '' : ' or equal to it'}.`,
            3: `Both parts are wrong: $${v}$ is ${side} $${n}$, and $${n}$ itself is ${strict ? 'not ' : ''}allowed.`}},
          hint: `Ask two questions: is $${v}$ above or below $${n}$, and is $${n}$ itself allowed?`,
          solution: [`"${Phrase} $${n}$" means $${v}$ is ${side} $${n}$, and $${n}$ itself is ${strict ? 'not ' : ''}allowed.`,
            `So $${v} ${op} ${n}$.`]
        };
      }
    },
    {
      // Solve a linear inequality (positive x coefficient), then give the largest or smallest integer
      id: 'g-solve', level: 2,
      make(r) {
        const v = r.pick(['x', 'x', 'n', 'y', 'a']);
        const form = r.pick(['plain', 'plain', 'bracket', 'both']);
        const op = r.pick([LT, LE, GT, GE]);
        const d = r.int(2, 6);
        let m = d * r.int(-3, 7);
        if (r.chance(0.5)) m += r.int(1, d - 1);          // boundary is a fraction half the time
        const dv = `${d}${v}`, move = (n, what) => `${n > 0 ? 'Subtract' : 'Add'} $${Math.abs(n)}$ ${n > 0 ? 'from' : 'to'} ${what}`;
        let lhs, rhs;
        const steps = [];
        if (form === 'plain') {
          const b = r.nonzero(-9, 9);
          lhs = tex.poly([d, b], v); rhs = tex.num(m + b);
          steps.push(`${move(b, 'both sides')}: $${dv} ${op} ${tex.num(m)}$`);
        } else if (form === 'bracket') {
          const b = r.nonzero(-6, 6);
          lhs = `${d}(${tex.poly([1, b], v)})`; rhs = tex.num(m + d * b);
          steps.push(`Expand the bracket: $${tex.poly([d, d * b], v)} ${op} ${rhs}$`, `${move(d * b, 'both sides')}: $${dv} ${op} ${tex.num(m)}$`);
        } else {
          const s = r.int(1, 4), q = r.nonzero(-9, 9);
          lhs = tex.poly([s + d, q], v); rhs = tex.poly([s, m + q], v);
          steps.push(`Subtract $${tex.coef(s, v, true)}$ from both sides: $${tex.poly([d, q], v)} ${op} ${tex.num(m + q)}$`,
            `${move(q, 'both sides')}: $${dv} ${op} ${tex.num(m)}$`);
        }
        const k = m / d, whole = m % d === 0, upper = isUpper(op);
        const ans = upper ? (op === LE ? Math.floor(k) : Math.ceil(k) - 1) : (op === GE ? Math.ceil(k) : Math.floor(k) + 1);
        const word = upper ? 'largest' : 'smallest';
        steps.push(`Divide both sides by $${d}$, which is positive, so the sign stays: $${v} ${op} ${bound(m, d)}$`);
        steps.push(!whole ? `The ${word} integer ${upper ? 'below' : 'above'} the boundary is $${ans}$.`
          : isStrict(op) ? `$${tex.num(k)}$ itself is not allowed (the sign is strict), so the ${word} integer is $${ans}$.`
            : `$${tex.num(k)}$ itself is allowed (the sign includes "equal to"), so the ${word} integer is $${ans}$.`);
        return {
          level: 2, calc: false,
          prompt: `(Extended) Find the ${word} integer $${v}$ that satisfies $${lhs} ${op} ${rhs}$.`,
          answer: {type: 'number', value: ans},
          hint: `Solve it like an equation, keeping the $${op}$ sign. Then ask: is the boundary allowed, and which integers are on the correct side of it?`,
          solution: steps
        };
      }
    },
    {
      // Solve c − ax ⋚ d: dividing by a negative reverses the sign
      id: 'g-negative', level: 2,
      make(r) {
        const a = r.int(2, 5), k = r.nonzero(-6, 6), c = r.int(1, 12);
        const op = r.pick([LT, LE, GT, GE]), fop = FLIP[op];
        const d = c - a * k;
        const first = r.chance(0.6);
        const lhs = first ? `${c} - ${a}x` : `-${a}x + ${c}`;
        const t = isUpper(fop) ? k - 1 : k + 1;              // a value inside the answer, for the check
        const val = c - a * t;
        const sub = first ? `${c} - ${a} \\times ${par(t)}` : `-${a} \\times ${par(t)} + ${c}`;
        return {
          level: 2, calc: false,
          prompt: `(Extended) Solve $${lhs} ${op} ${tex.num(d)}$.`,
          answer: {type: 'mcq', correct: 0,
            choices: [`$x ${fop} ${k}$`, `$x ${op} ${k}$`, `$x ${fop} ${-k}$`, `$x ${TOGGLE[fop]} ${k}$`],
            why: {1: `You divided both sides by $-${a}$, a negative number, so the inequality sign must be reversed.`,
              2: `Check the sign of the boundary: $${tex.num(d - c)} \\div (-${a}) = ${k}$.`,
              3: `Reversing the sign does not change whether it is strict: $${op}$ becomes $${fop}$.`}},
          hint: 'Get the $x$ term on its own first. Then you divide by a negative number: what does that do to the sign?',
          solution: [`Subtract $${c}$ from both sides: $-${a}x ${op} ${tex.num(d - c)}$`,
            `Divide both sides by $-${a}$. Dividing by a negative **reverses** the sign: $x ${fop} ${k}$`,
            `Check with $x = ${t}$: $${sub} = ${tex.num(val)}$, and $${tex.num(val)} ${op} ${tex.num(d)}$ is true.`]
        };
      }
    },
    {
      // Double inequality p ⋚ ax + b ⋚ q: solve, then list or count the integers (a may be negative)
      id: 'g-double', level: 3,
      make(r) {
        const v = r.pick(['x', 'x', 'n']);
        const neg = r.chance(0.3);
        const a = r.int(2, 5) * (neg ? -1 : 1), b = r.nonzero(-7, 7);
        const op1 = r.pick([LT, LE]), op2 = r.pick([LT, LE]);
        const lo = r.int(-4, 1), hi = lo + r.int(3, 5), A = Math.abs(a);
        let P, Q;   // widen the range a little so the boundaries are often fractions
        if (a > 0) { P = a * lo + b - r.int(0, A - 1); Q = a * hi + b + r.int(0, A - 1); }
        else { P = a * hi + b - r.int(0, A - 1); Q = a * lo + b + r.int(0, A - 1); }
        const sols = range(-30, 30).filter(x => holds(P, op1, a * x + b) && holds(a * x + b, op2, Q));
        const mid = neg && b > 0 ? `${b} - ${A}${v}` : tex.poly([a, b], v);
        const expr = `${tex.num(P)} ${op1} ${mid} ${op2} ${tex.num(Q)}`;
        const [p1, q1] = lowest(P - b, a), [p2, q2] = lowest(Q - b, a);
        const fr = (p, q) => (q === 1 ? tex.num(p) : tex.frac(p, q));
        const steps = [`${b > 0 ? 'Subtract' : 'Add'} $${Math.abs(b)}$ ${b > 0 ? 'from' : 'to'} all three parts: $${tex.num(P - b)} ${op1} ${tex.coef(a, v, true)} ${op2} ${tex.num(Q - b)}$`];
        if (a > 0) {
          steps.push(`Divide all three parts by $${a}$, which is positive: $${fr(p1, q1)} ${op1} ${v} ${op2} ${fr(p2, q2)}$`);
        } else {
          steps.push(`Divide all three parts by $${a}$. It is negative, so both signs reverse: $${fr(p1, q1)} ${FLIP[op1]} ${v} ${FLIP[op2]} ${fr(p2, q2)}$`,
            `Written the usual way round: $${fr(p2, q2)} ${op2} ${v} ${op1} ${fr(p1, q1)}$`);
        }
        const fracs = [[P - b, a], [Q - b, a]].filter(([p, q]) => Math.abs(p) > Math.abs(q) && p % q !== 0).map(([p, q]) => bound(p, q));
        if (fracs.length) steps.push(`As mixed numbers: $${fracs.join('$ and $')}$`);
        steps.push(`The integers in this range are $${list(sols)}$.`);
        const count = r.chance(0.35);
        if (count) steps.push(`That is $${sols.length}$ integers.`);
        return {
          level: 3, calc: false,
          prompt: count ? `(Extended) How many integers $${v}$ satisfy $${expr}$?`
            : `(Extended) Solve the inequality $${expr}$. Write down all the integer values of $${v}$ that satisfy it.`,
          answer: count ? {type: 'number', value: sols.length} : {type: 'set', values: sols, var: null},
          hint: neg ? 'Do the same to all three parts. When you divide by a negative number, both signs reverse.'
            : 'Do the same to all three parts: remove the number term first, then divide.',
          solution: steps
        };
      }
    },
    {
      // Form an inequality from a context, solve it and interpret the answer as a whole number
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['taxi', 'tickets', 'lift', 'savings', 'rectangle', 'gyms']);
        let prompt, steps, ans, unit, hint;
        if (kind === 'taxi') {
          const F = r.pick([2.5, 3, 3.5, 4, 4.5]), R = r.pick([1.5, 2, 2.5, 3]), B = r.int(18, 40);
          const left = roundTo(B - F, 2), k = left / R;
          ans = Math.floor(roundTo(k, 9)); unit = 'km';
          prompt = `A taxi charges a fixed fee of \\$${money(F)} plus \\$${money(R)} for each kilometre. Kemal has \\$${B}. Form an inequality in $d$, the distance in kilometres, and solve it to find the greatest whole number of kilometres he can travel.`;
          hint = 'Cost = fixed fee + cost per kilometre × $d$. He can spend **at most** what he has.';
          steps = [`$${tex.num(F)} + ${tex.num(R)}d \\le ${B}$`, `Subtract $${tex.num(F)}$: $${tex.num(R)}d \\le ${tex.num(left)}$`,
            `Divide by $${tex.num(R)}$: $d \\le ${dec(k)}$`, `The greatest whole number of kilometres is $${ans}$.`];
        } else if (kind === 'tickets') {
          const f = r.int(2, 6), p = r.int(6, 15), B = r.int(45, 130), k = (B - f) / p;
          ans = Math.floor(roundTo(k, 9)); unit = undefined;
          prompt = `Concert tickets cost \\$${p} each, and there is one booking fee of \\$${f} for the whole order. Lena has \\$${B}. Form an inequality in $n$, the number of tickets, and solve it to find the greatest number of tickets she can buy.`;
          hint = 'Total cost = booking fee + price × $n$. It must be less than or equal to the money she has.';
          steps = [`$${f} + ${p}n \\le ${B}$`, `Subtract $${f}$: $${p}n \\le ${B - f}$`, `Divide by $${p}$: $n \\le ${dec(k)}$`,
            `She can buy at most $${ans}$ tickets.`];
        } else if (kind === 'lift') {
          const M = r.pick([450, 500, 600, 750, 800]), w = r.int(60, 95), b = r.pick([15, 20, 25, 30, 35, 40]), k = (M - w) / b;
          ans = Math.floor(roundTo(k, 9)); unit = undefined;
          prompt = `A lift can carry at most $${M}$ kg. A worker of mass $${w}$ kg travels in the lift with some boxes, each of mass $${b}$ kg. Form an inequality in $n$, the number of boxes, and solve it to find the greatest number of boxes he can take.`;
          hint = 'Total mass = his mass + mass of the boxes. "At most" means less than or equal to.';
          steps = [`$${w} + ${b}n \\le ${M}$`, `Subtract $${w}$: $${b}n \\le ${M - w}$`, `Divide by $${b}$: $n \\le ${dec(k)}$`,
            `He can take at most $${ans}$ boxes.`];
        } else if (kind === 'savings') {
          const S = r.int(10, 60), s = r.int(4, 15), rem = r.int(0, s - 1), T = S + s * r.int(4, 12) + rem, k = (T - S) / s;
          ans = Math.ceil(roundTo(k, 9)); unit = 'weeks';
          prompt = `Omar has \\$${S} and saves \\$${s} every week. Form an inequality in $w$, the number of weeks, and solve it to find the least number of whole weeks it takes him to have at least \\$${T}.`;
          hint = 'After $w$ weeks he has his starting money plus $w$ lots of his savings. "At least" means greater than or equal to.';
          steps = [`$${S} + ${s}w \\ge ${T}$`, `Subtract $${S}$: $${s}w \\ge ${T - S}$`, `Divide by $${s}$: $w \\ge ${dec(k)}$`,
            rem === 0 ? `$${ans}$ weeks is exactly enough, so the least number is $${ans}$ weeks.`
              : `$${ans - 1}$ weeks is not quite enough, so he needs $${ans}$ weeks.`];
        } else if (kind === 'rectangle') {
          const a = r.int(2, 9), P = 2 * a + r.int(12, 40), k = (P - 2 * a) / 4, whole = (P - 2 * a) % 4 === 0;
          ans = Math.ceil(k) - 1; unit = undefined;
          prompt = `A rectangle has length $(x + ${a})$ cm and width $x$ cm, where $x$ is a whole number. Its perimeter is less than $${P}$ cm. Form an inequality and solve it to find the greatest possible value of $x$.`;
          hint = 'The perimeter is two lengths plus two widths. "Less than" is a strict sign.';
          steps = [`Perimeter $= 2(x + ${a}) + 2x = 4x + ${2 * a}$`, `$4x + ${2 * a} < ${P}$`, `$4x < ${P - 2 * a}$, so $x < ${dec(k)}$`,
            whole ? `$x$ cannot equal $${k}$ (the sign is strict), so the greatest value is $${ans}$.` : `The greatest whole number below $${dec(k)}$ is $${ans}$.`];
        } else {
          const f = r.pick([20, 25, 30, 40, 45, 50, 60]), a = r.int(8, 20), b = a + r.int(2, 9), k = f / (b - a);
          const whole = f % (b - a) === 0;
          ans = Math.floor(k) + 1; unit = 'months';
          prompt = `Gym A charges a joining fee of \\$${f} and then \\$${a} per month. Gym B has no joining fee and charges \\$${b} per month. Form an inequality in $m$, the number of months, and solve it to find the least number of whole months for which Gym A is cheaper overall.`;
          hint = 'Write the cost of each gym after $m$ months. "Gym A is cheaper" means its cost is less than Gym B\'s.';
          steps = [`After $m$ months, Gym A costs $${f} + ${a}m$ and Gym B costs $${b}m$.`, `$${f} + ${a}m < ${b}m$`,
            `Subtract $${a}m$: $${f} < ${b - a}m$, so $m > ${dec(k)}$`,
            whole ? `After exactly $${k}$ months they cost the same, so Gym A is cheaper from $${ans}$ months.` : `The least whole number above $${dec(k)}$ is $${ans}$.`];
        }
        return {
          level: 3, calc: kind === 'taxi',
          prompt: `(Extended) ${prompt}`,
          answer: unit ? {type: 'number', value: ans, unit} : {type: 'number', value: ans},
          hint,
          solution: steps
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Number lines: solutions sit just above the axis (blue = the answer, yellow = test values and integers);
  // open circles are sized to match the filled dots at each figure's scale.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [108, 132, -1, 1.8], axes: 'x', ticks: 4, equal: true},
        beats: [
          {say: 'A theme park sign says: you must be at least one hundred and twenty centimetres tall. That is not one height, but a whole range.',
            do: [{title: 'Linear inequalities'}, {text: 'Riders must be **at least** $120$ cm tall.', id: 'sign'}]},
          {say: 'If h is your height, we write h is greater than or equal to one hundred and twenty. That is an inequality.',
            do: [{math: 'h \\ge 120', id: 'h', note: '$120$ itself is allowed'},
              {draw: [...solution({at: 120, incl: true}, null, {y: 0.7, r: 0.5, edge: [108.3, 131.7]}),
                {label: [126, 0.95], text: '$h \\ge 120$', anchor: 'n', color: 'blue'}]}]},
          {say: 'Greater than and less than are strict: the boundary is not included.',
            do: [{math: 'x > 3 \\qquad x < 3', id: 's1', note: 'strict: $3$ is **not** included'}]},
          {say: 'With a line underneath, the boundary is included: greater than or equal to, less than or equal to.',
            do: [{math: 'x \\ge 3 \\qquad x \\le 3', id: 's2', note: 'inclusive: $3$ **is** included'}]},
          {say: 'Seven is greater than x says the same as x is less than seven.',
            do: [{math: '7 > x \\quad\\text{means}\\quad x < 7', id: 'rev'}]}
        ]
      },
      {
        chapter: 'Number lines',
        layout: 'figure',
        figure: {view: [-6.6, 6.6, -1, 1.8], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Inequalities have infinitely many solutions, so we draw them on a number line. Take x is greater than two.',
            do: [{title: 'Number lines'}, {math: 'x > 2', id: 'i1'}]},
          {say: 'Two itself is not allowed, so it gets an open circle.',
            do: [{draw: {circle: [[2, 0.45], 0.11], color: 'blue'}}]},
          {say: 'Every number bigger than two is allowed, so the line runs right, off the end.',
            do: [{draw: {seg: [[2.11, 0.45], [6.45, 0.45]], color: 'blue', arrow: true}}]},
          {say: 'Now x is less than or equal to minus one. Minus one is included, so the circle is filled. The line goes left.',
            do: [{clear: 'figure'}, {math: 'x \\le -1', id: 'i2'},
              {draw: [{seg: [[-1, 0.45], [-6.45, 0.45]], color: 'pink', arrow: true}, {point: [-1, 0.45], color: 'pink'}]}]},
          {say: 'A double inequality: minus three is less than or equal to x, which is less than one.',
            do: [{clear: 'figure'}, {math: '-3 \\le x < 1', id: 'i3'}]},
          {say: 'Minus three is included: filled circle. One is not: open circle. A line joins them.',
            do: [{draw: [{point: [-3, 0.45], color: 'blue'}, {circle: [[1, 0.45], 0.11], color: 'blue'}, {seg: [[-3, 0.45], [0.89, 0.45]], color: 'blue'}]}]},
          {say: 'If x is an integer, it can be minus three, minus two, minus one or zero. Not one: its circle is open.',
            do: [{draw: [-3, -2, -1, 0].map(n => ({point: [n, 0], color: 'yellow'}))}, {math: 'x = -3,\\ -2,\\ -1,\\ 0', id: 'ints'}]},
          {say: 'Your turn. Write down the inequality shown on this number line.',
            do: [{clear: 'all'}, {draw: solution({at: -2, incl: false}, {at: 4, incl: true}, {y: 0.45, r: 0.11})},
              {try: 'Write down the inequality shown on the number line.', seconds: 6}]},
          {say: 'Open circle at minus two, filled at four. So minus two is less than x, which is less than or equal to four.',
            do: [{answer: '$-2 < x \\le 4$'}]}
        ]
      },
      {
        chapter: 'Solving',
        layout: 'split',
        figure: {view: [-0.9, 7.0, -1.2, 1.6], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Solving is Extended syllabus, so Core students can skip to the practice. Solving an inequality works like solving an equation. Solve three x plus two is greater than fourteen.',
            do: [{title: 'Solving an inequality'}, {math: '3x + 2 > 14', id: 'q'}]},
          {say: 'Subtract two from both sides. The bigger side is still bigger.',
            do: [{math: '3x > 12', id: 'a1', note: 'subtract $2$ from both sides'}]},
          {say: 'Divide both sides by three: x is greater than four. Keep the inequality sign on every line.',
            do: [{math: 'x > 4', id: 'a2', note: 'divide both sides by $3$'}, {box: 'a2'}]},
          {say: 'On the number line: an open circle at four, and a line going right.',
            do: [{draw: [...solution({at: 4, incl: false}, null, {y: 0.6, r: 0.18, edge: [-0.85, 6.85]}),
              {label: [5.8, 0.8], text: '$x > 4$', anchor: 'n', color: 'blue'}]}]},
          {say: 'Check with five. Three fives plus two is seventeen, which is more than fourteen.',
            do: [{draw: {point: [5, 0], color: 'yellow'}}, {math: '3(5) + 2 = 17 > 14 \\quad\\checkmark', id: 'c1'}]},
          {say: 'And four? Three fours plus two is exactly fourteen, not more. So the circle is open.',
            do: [{math: '3(4) + 2 = 14 \\ngtr 14', id: 'c2', note: 'so $4$ is not included'}]}
        ]
      },
      {
        chapter: 'Negatives flip the sign',
        layout: 'figure',
        figure: {view: [-6.8, 6.8, -0.9, 4.6], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'There is one new rule. Two is less than four: it is further left.',
            do: [{title: 'Multiplying by a negative'}, {draw: [{point: [2, 0], color: 'green'}, {point: [4, 0], color: 'pink'}]},
              {math: '\\cgreen{2} < \\cpink{4}', id: 'm1'}]},
          {say: 'Multiply both by minus one. Two goes to minus two, and four to minus four. Everything flips over zero.',
            do: [{draw: [{arc: [[0, 0], 2, 0, 180], color: 'green', dashed: true}, {arc: [[0, 0], 4, 0, 180], color: 'pink', dashed: true},
              {label: [0, 3], text: '$\\times (-1)$', color: 'yellow'}]},
            {draw: [{point: [-2, 0], color: 'green'}, {point: [-4, 0], color: 'pink'}], at: 2}]},
          {say: 'Now minus four is further left, so minus two is greater than minus four. The order has turned round.',
            do: [{math: '\\cgreen{-2} > \\cpink{-4}', id: 'm2'}]},
          {say: 'So when you multiply or divide both sides by a negative, reverse the inequality sign.',
            do: [{text: 'Multiply or divide by a negative: **reverse** the sign.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'split',
        figure: {view: [-6.2, 1.8, -1.2, 1.6], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Solve seven minus three x is less than or equal to nineteen.',
            do: [{title: 'Worked example'}, {math: '7 - 3x \\le 19', id: 'q'}]},
          {say: 'Subtract seven: minus three x is less than or equal to twelve. Subtracting never flips anything.',
            do: [{math: '-3x \\le 12', id: 's1', note: 'subtract $7$'}]},
          {say: 'Divide by minus three. That is negative, so reverse the sign: x is greater than or equal to minus four.',
            do: [{math: 'x \\ge -4', id: 's2', note: 'divide by $-3$: **reverse**'}, {box: 's2'}]},
          {say: 'Minus four is included, so a filled circle, and the line goes right.',
            do: [{draw: [...solution({at: -4, incl: true}, null, {y: 0.6, r: 0.18, edge: [-6.05, 1.65]}),
              {label: [-1.4, 0.8], text: '$x \\ge -4$', anchor: 'n', color: 'blue'}]}]},
          {say: 'Check with zero. Seven minus nothing is seven, and seven is less than nineteen. True.',
            do: [{draw: {point: [0, 0], color: 'yellow'}}, {math: '7 - 3(0) = 7 \\le 19 \\quad\\checkmark', id: 'chk'}]},
          {say: 'Your turn. Solve five minus two x is greater than eleven.',
            do: [{clear: 'all'}, {math: '5 - 2x > 11', id: 'tq'}, {try: 'Solve $5 - 2x > 11$.', seconds: 7}]},
          {say: 'Subtract five: minus two x is greater than six. Divide by minus two and reverse: x is less than minus three.',
            do: [{answer: '$-2x > 6$, so $x < -3$'}, {draw: [...solution(null, {at: -3, incl: false}, {y: 0.6, r: 0.18, edge: [-6.05, 1.65]}),
              {label: [-4.6, 0.8], text: '$x < -3$', anchor: 'n', color: 'blue'}]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.6, 4.0, -1.2, 1.8], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'Exam style. Solve minus three is less than or equal to three x minus two, which is less than seven. List the integer solutions.',
            do: [{title: 'Exam-style'}, {math: '-3 \\le 3x - 2 < 7', id: 'q'}]},
          {say: 'Whatever you do, do it to all three parts. Add two.',
            do: [{math: '-1 \\le 3x < 9', id: 's1', note: 'add $2$ to all three parts'}]},
          {say: 'Divide all three parts by three. Three is positive, so nothing flips.',
            do: [{math: '-\\tfrac{1}{3} \\le x < 3', id: 's2', note: 'divide all three by $3$'}, {box: 's2'}]},
          {say: 'Filled circle at minus a third, open circle at three.',
            do: [{draw: [...solution({at: -1 / 3, incl: true}, {at: 3, incl: false}, {y: 0.6, r: 0.14}),
              {label: [-1 / 3, 0.85], text: '$-\\frac{1}{3}$', anchor: 'n', color: 'blue'}]}]},
          {say: 'The integers are zero, one and two. Not minus one, which is below minus a third, and not three: its circle is open.',
            do: [{draw: [0, 1, 2].map(n => ({point: [n, 0], color: 'yellow'}))}, {math: 'x = 0,\\ 1,\\ 2', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'board',
        beats: [
          {say: 'A common mistake. Three x is greater than minus twelve, so x is less than minus four?',
            do: [{title: 'Common mistake'}, {math: '3x > -12', id: 'q'}, {math: 'x < -4 \\quad ?', id: 'w', note: 'reversed because of the minus sign?'}]},
          {say: 'No. We divided by plus three. The minus belongs to the twelve, so the sign stays.',
            do: [{strike: 'w'}, {math: 'x > -4', id: 'r', note: 'divided by $+3$: no reverse'}, {box: 'r'}]},
          {say: 'Test zero: three times zero is zero, which is more than minus twelve. So zero works, and zero is greater than minus four.',
            do: [{math: '3(0) = 0 > -12 \\quad\\checkmark', id: 'chk'}]},
          {say: 'Only reverse the sign when you multiply or divide both sides by a negative.',
            do: [{text: 'Reverse only when you **multiply or divide by a negative**.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3.8, 3.8, -1, 3.6], axes: 'x', ticks: 1, equal: true},
        beats: [
          {say: 'To recap. A filled circle means the boundary is included. An open circle means it is not.',
            do: [{title: 'Recap'}, {list: ['$\\le$ or $\\ge$: filled circle, included', '$<$ or $>$: open circle, not included']},
              {draw: [...solution({at: -3, incl: true}, null, {y: 0.6, r: 0.18, edge: [-3.75, 3.7]}),
                {label: [2.4, 0.8], text: '$x \\ge -3$', anchor: 'n', color: 'blue'}]},
              {draw: [...solution(null, {at: 2, incl: false}, {y: 2.4, r: 0.18, color: 'pink', edge: [-3.7, 3.75]}),
                {label: [-2.4, 2.6], text: '$x < 2$', anchor: 'n', color: 'pink'}]}]},
          {say: 'Solve like an equation, but reverse the sign when you multiply or divide by a negative.',
            do: [{math: '-2x > 6 \\quad\\Longrightarrow\\quad x < -3', id: 'neg', note: 'reverse!'}]},
          {say: 'For a double inequality, do the same to all three parts. Now try the practice questions.',
            do: [{text: 'Double inequality: do the same to **all three** parts.'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
