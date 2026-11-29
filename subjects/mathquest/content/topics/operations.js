// Negative numbers and the order of operations (0580/0607 Core C1.5, C1.6): ordering integers and decimals
// with =, ≠, <, >, ≤, ≥; adding, subtracting, multiplying and dividing negative numbers, including temperature,
// money and depth contexts; the order of operations (brackets, squares, × and ÷ before + and −, left to right).
// Calculating with fractions is left to `fractions`; indices and roots beyond squares and cubes to `powers`.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const N = tex.num;
/** A number ready to follow an operator: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${N(n)})` : N(n));
/** "a − b = …" for any signs, rewriting "− (−b)" as "+ b". */
const minus = (a, b) => (b < 0 ? `${N(a)} - (${N(b)}) = ${N(a)} + ${N(-b)} = ${N(a - b)}` : `${N(a)} - ${N(b)} = ${N(a - b)}`);
/** "a + b = …" for any signs, rewriting "+ (−b)" as "− b". */
const plus = (a, b) => (b < 0 ? `${N(a)} + (${N(b)}) = ${N(a)} - ${N(-b)} = ${N(a + b)}` : `${N(a)} + ${N(b)} = ${N(a + b)}`);
/** A list of numbers in TeX: −7, −2.5, 0. */
const list = xs => xs.map(N).join(',\\ ');
const range = (a, b) => Array.from({length: b - a + 1}, (_, i) => a + i);
/** A whole number in [lo, hi] that is not 0, 1 or −1 (so no "× 1" in a generated calculation). */
const nz2 = (r, lo, hi) => { let v; do v = r.nonzero(lo, hi); while (Math.abs(v) === 1); return v; };

const COLD = ['Moscow', 'Oslo', 'Helsinki', 'Ottawa', 'Harbin', 'Reykjavik', 'Calgary', 'Ulaanbaatar'];
const WARM = ['Cairo', 'Lima', 'Perth', 'Kuala Lumpur', 'Nairobi', 'Lisbon', 'Mumbai'];
const NAMES = ['Mei', 'Arjun', 'Sofia', 'Kofi', 'Nadia', 'Tom', 'Aisha', 'Ravi'];

/** Video thermometer, −10 to 10 °C: tube, bulb, a zig-zag scale (one polyline) and numbers every 2 degrees. */
function thermometer() {
  const scale = [];
  for (let y = -10; y <= 10; y++) scale.push([0.45, y], [y % 2 ? 0.75 : 0.95, y], [0.45, y]);
  return [
    {poly: [[-0.45, -10.75], [-0.45, 10.7], [0.45, 10.7], [0.45, -10.75]], open: true, color: 'white'},
    {circle: [[0, -11.55], 0.85], color: 'pink', fill: true},
    {poly: scale, open: true, color: 'white'},
    ...range(-5, 5).map(k => ({label: [1.1, 2 * k], text: `$${N(2 * k)}$`, anchor: 'e'})),
    {label: [0, 11.3], text: '°C', anchor: 'n'}
  ];
}
/** The mercury column of the thermometer, up to temperature t (animate its corners to move it). */
const mercury = t => [[-0.22, -10.9], [0.22, -10.9], [0.22, t], [-0.22, t]];
const THERMO_VIEW = {view: [-5.4, 2.8, -12.6, 12.2], equal: true};

/** The "n × (−2)" pattern for the video, with the first k answers filled in (coloured by sign). */
function pattern(k) {
  const rows = [3, 2, 1, 0, -1, -2].map((n, i) => {
    const v = n === 0 ? 0 : -2 * n, c = v < 0 ? 'cpink' : v > 0 ? 'cgreen' : 'cyellow';
    return `${N(n)} \\times (-2) & = & ${i < k ? `\\${c}{${N(v)}}` : '\\phantom{-6}'}`;
  });
  return `\\begin{array}{rcl} ${rows.join(' \\\\ ')} \\end{array}`;
}

/** Number line for the figure-layout scenes: x from −9.5 to 9.5, room above the line for arrows. */
const LINE = {view: [-9.5, 9.5, -0.8, 3], axes: 'x', ticks: 1};

/**
 * "Insert one pair of brackets" options for g-brackets. Each option: {tex, val, work, kind}, where kind is
 * 'change' (one pair that changes the value), 'none' (one pair that changes nothing) or 'two' (two pairs).
 */
function bracketOptions(t, a, b, c, d) {
  if (t === 0) {        // a + b × c − d
    return {expr: `${a} + ${b} \\times ${c} - ${d}`, plain: a + b * c - d, opts: [
      {tex: `(${a} + ${b}) \\times ${c} - ${d}`, val: (a + b) * c - d, work: `${a + b} \\times ${c} - ${d} = ${(a + b) * c} - ${d}`, kind: 'change'},
      {tex: `${a} + ${b} \\times (${c} - ${d})`, val: a + b * (c - d), work: `${a} + ${b} \\times ${c - d} = ${a} + ${b * (c - d)}`, kind: 'change'},
      {tex: `${a} + (${b} \\times ${c}) - ${d}`, val: a + b * c - d, kind: 'none'},
      {tex: `(${a} + ${b}) \\times (${c} - ${d})`, val: (a + b) * (c - d), kind: 'two'}
    ]};
  }
  if (t === 1) {        // a − b × c + d
    return {expr: `${a} - ${b} \\times ${c} + ${d}`, plain: a - b * c + d, opts: [
      {tex: `(${a} - ${b}) \\times ${c} + ${d}`, val: (a - b) * c + d, work: `${a - b} \\times ${c} + ${d} = ${(a - b) * c} + ${d}`, kind: 'change'},
      {tex: `${a} - ${b} \\times (${c} + ${d})`, val: a - b * (c + d), work: `${a} - ${b} \\times ${c + d} = ${a} - ${b * (c + d)}`, kind: 'change'},
      {tex: `${a} - (${b} \\times ${c}) + ${d}`, val: a - b * c + d, kind: 'none'},
      {tex: `(${a} - ${b}) \\times (${c} + ${d})`, val: (a - b) * (c + d), kind: 'two'}
    ]};
  }
  // a × b − c + d
  return {expr: `${a} \\times ${b} - ${c} + ${d}`, plain: a * b - c + d, opts: [
    {tex: `${a} \\times (${b} - ${c}) + ${d}`, val: a * (b - c) + d, work: `${a} \\times ${b - c} + ${d} = ${a * (b - c)} + ${d}`, kind: 'change'},
    {tex: `${a} \\times ${b} - (${c} + ${d})`, val: a * b - (c + d), work: `${a * b} - ${c + d}`, kind: 'change'},
    {tex: `${a} \\times (${b} - ${c} + ${d})`, val: a * (b - c + d), work: `${a} \\times ${b - c + d}`, kind: 'change'},
    {tex: `(${a} \\times ${b}) - ${c} + ${d}`, val: a * b - c + d, kind: 'none'}
  ]};
}

export default {
  id: 'operations',
  title: 'Negative numbers and the order of operations',
  unit: 'number',
  tier: 'core',
  requires: [],
  syllabus: {'0580': ['C1.5', 'C1.6'], '0607': ['C1.5', 'C1.6']},
  summary: 'Order numbers, calculate with negative numbers, and do the steps of a calculation in the right order.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Negative numbers describe real things: a winter night at $-12$ °C, a bank account overdrawn by RM 40, a diver $18$ m below the surface. Calculating with them, and doing the steps of a calculation in the right order, is the arithmetic that every other topic is built on.',
    sections: [
      {
        title: 'Ordering numbers',
        body: [
          'On a **number line**, numbers get bigger as you move right. Every negative number is to the left of $0$, so it is smaller than $0$ and smaller than every positive number.',
          'Among negative numbers, the further from zero, the smaller: $-7$ is further left than $-3$, so $-7 < -3$, even though $7 > 3$. Temperatures make this feel natural: $-7$ °C is colder than $-3$ °C.',
          'To order decimals, compare place by place from the left: $0.7 > 0.65$ because $7$ tenths beat $6$ tenths. A negative decimal sits between two integers: $-2.5$ is halfway between $-3$ and $-2$, so $-3 < -2.5 < -2$.',
          'The symbols: $<$ means "is less than", $>$ "is greater than", $\\le$ "is less than or equal to", $\\ge$ "is greater than or equal to" and $\\ne$ "is not equal to". The pointed end always points at the smaller number.'
        ],
        tip: 'Not sure which of two negative numbers is bigger? Ask which temperature is warmer. $-3$ °C is warmer than $-7$ °C, so $-3 > -7$.'
      },
      {
        title: 'Adding and subtracting negative numbers',
        body: [
          'Think of moves along a number line. Start at the first number. **Adding** a positive number moves you right; **subtracting** a positive number moves you left. So $-3 + 5 = 2$ and $2 - 6 = -4$.',
          'A negative number turns the move round. Adding a negative moves you left, so it is the same as subtracting: $4 + (-6) = 4 - 6 = -2$.',
          'Subtracting a negative turns you round twice, so it is the same as adding: $3 - (-4) = 3 + 4 = 7$. Here is why: $3 - (-4)$ asks for the gap from $-4$ up to $3$, and on a number line that gap is $7$.',
          'Temperature questions use exactly these moves: a **rise** is adding, a **fall** is subtracting, and the **difference** between two temperatures is the higher one minus the lower one.'
        ],
        formula: 'a - (-b) = a + b \\qquad a + (-b) = a - b',
        tip: 'When two signs sit side by side, replace them with one: $-\\,(-)$ becomes $+$, and $+\\,(-)$ becomes $-$. Nothing else changes: $-3 - 5$ has no such pair, so it is just $-8$.'
      },
      {
        title: 'Multiplying and dividing negative numbers',
        body: [
          'Work out the size as usual, then decide the sign. If the two signs are the **same**, the answer is positive; if they are **different**, it is negative. So $-6 \\times 4 = -24$ and $-6 \\times (-4) = 24$.',
          'Why is a negative times a negative positive? Follow a pattern: $2 \\times (-3) = -6$, $1 \\times (-3) = -3$, $0 \\times (-3) = 0$. The answers go up by $3$ each time, so the next one, $-1 \\times (-3)$, must be $3$.',
          'Division follows the same rule, because it undoes multiplication: $-20 \\div (-5) = 4$, since $4 \\times (-5) = -20$.',
          'With several numbers, count the negatives. An even number of negatives gives a positive answer and an odd number gives a negative one, so $(-2) \\times (-3) \\times (-1) = -6$.'
        ],
        formula: '(-a) \\times (-b) = ab \\qquad (-a) \\times b = -ab',
        tip: 'Squaring a negative number gives a positive answer: $(-5)^2 = (-5) \\times (-5) = 25$. But $-5^2$ means $-(5^2) = -25$, because a power applies only to what it touches.'
      },
      {
        title: 'The order of operations',
        body: [
          'In $3 + 4 \\times 5$, do you add first (and get $35$) or multiply first (and get $23$)? Everyone agrees to multiply first, so the answer is $23$. It makes sense: the calculation is $3$ plus four fives.',
          'The agreed order is often remembered as **BIDMAS**: **B**rackets, then **I**ndices (powers and roots), then **D**ivision and **M**ultiplication, then **A**ddition and **S**ubtraction.',
          'Division and multiplication have equal rank, so work them from left to right: $12 \\div 4 \\times 3 = 3 \\times 3 = 9$, not $12 \\div 12 = 1$. Addition and subtraction are the same: $10 - 4 + 3 = 9$.',
          'A fraction line acts like brackets round the top and round the bottom: $\\dfrac{8 + 4}{2 \\times 3} = \\dfrac{12}{6} = 2$. On a calculator, type those brackets in: $(8 + 4) \\div (2 \\times 3)$.'
        ],
        formula: '\\text{Brackets} \\to \\text{Indices} \\to \\times \\text{ and } \\div \\to + \\text{ and } -',
        tip: 'Do one operation per line of working. Most slips happen when two steps are squeezed into one.'
      }
    ],
    keyFacts: [
      {label: 'Further right on the number line is greater', tex: '-7 < -3 < 0 < 2'},
      {label: 'Subtracting a negative is adding', tex: 'a - (-b) = a + b'},
      {label: 'Adding a negative is subtracting', tex: 'a + (-b) = a - b'},
      {label: 'Multiplying or dividing: same signs positive, different signs negative', tex: '(-a) \\times (-b) = ab, \\quad (-a) \\times b = -ab'},
      {label: 'Order of operations (BIDMAS)', tex: '\\text{Brackets} \\to \\text{Indices} \\to \\times \\text{ and } \\div \\to + \\text{ and } -'},
      {label: 'A power applies only to what it touches', tex: '(-3)^2 = 9, \\quad -3^2 = -9'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Ordering negative numbers and decimals',
      level: 1,
      question: 'Write these numbers in order, smallest first: $3$, $-2$, $0$, $-7$, $-2.5$, $5$.',
      steps: [
        {text: 'Negative numbers are smaller than $0$ and smaller than every positive number, so the three negatives come first.', tex: '-2,\\ -7,\\ -2.5 \\quad\\text{before}\\quad 0,\\ 3,\\ 5'},
        {text: 'Among the negatives, the one furthest from zero is the smallest: $-7$ is further left on the number line than $-2$.', tex: '-7 < -2'},
        {text: '$-2.5$ is halfway between $-3$ and $-2$: further left than $-2$, but nowhere near as far as $-7$.', tex: '-7 < -2.5 < -2'},
        {text: 'Then $0$, then the positive numbers. Check: each number is to the right of the one before it on a number line.', tex: '-7,\\ -2.5,\\ -2,\\ 0,\\ 3,\\ 5'}
      ],
      answer: '$-7,\\ -2.5,\\ -2,\\ 0,\\ 3,\\ 5$'
    },
    {
      title: 'The order of operations with negatives',
      level: 2,
      question: 'Work out $5 - 4 \\times (-2)^2 + 12 \\div (-3)$.',
      steps: [
        {text: 'Indices come first. The bracket shows that the whole of $-2$ is squared, and a negative times a negative is positive.', tex: '(-2)^2 = (-2) \\times (-2) = 4'},
        {text: 'Next, multiplication and division, before any adding or subtracting. Different signs give a negative answer.', tex: '4 \\times 4 = 16, \\qquad 12 \\div (-3) = -4'},
        {text: 'Put these back into the calculation. Adding $-4$ is the same as subtracting $4$.', tex: '5 - 16 + (-4) = 5 - 16 - 4'},
        {text: 'Finally, work from left to right: $5 - 16$ takes you $11$ below zero, and $4$ further is $-15$.', tex: '= -11 - 4 = -15'}
      ],
      answer: '$-15$'
    },
    {
      title: 'Exam-style: temperature changes',
      level: 3,
      question: 'At 6 am the temperature in Ulaanbaatar was $-14$ °C. By 2 pm it had risen by $9$ °C. By 10 pm it had fallen by $6$ °C from its 2 pm value. (a) Work out the temperature at 10 pm. (b) At 10 pm the temperature in Dubai was $27$ °C. How many degrees warmer was Dubai than Ulaanbaatar?',
      steps: [
        {text: 'A rise means add: start at $-14$ and move $9$ to the right on the number line.', tex: '-14 + 9 = -5'},
        {text: 'A fall means subtract: from $-5$, move $6$ further left.', tex: '-5 - 6 = -11'},
        {text: 'The difference between two temperatures is the higher minus the lower. Subtracting a negative is the same as adding.', tex: '27 - (-11) = 27 + 11 = 38'},
        {text: 'Sense check on a number line: from $-11$ up to $0$ is $11$ degrees, and from $0$ up to $27$ is $27$ more. $11 + 27 = 38$.'}
      ],
      answer: '(a) $-11$ °C. (b) Dubai was $38$ °C warmer.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Using "two negatives make a positive" when adding or subtracting: $-3 - 5 = 8$.',
      right: 'Start at $-3$ and move $5$ to the left: $-3 - 5 = -8$.',
      why: '"Same signs give a positive" is a rule for multiplying and dividing. Adding and subtracting are moves on a number line, and here you start below zero and go further down. With money: owe RM 3, then spend RM 5 more, and you owe RM 8.'
    },
    {
      wrong: 'Working strictly from left to right: $3 + 4 \\times 5 = 7 \\times 5 = 35$.',
      right: 'Multiplication comes before addition: $3 + 4 \\times 5 = 3 + 20 = 23$.',
      why: '$4 \\times 5$ means four fives, so the calculation is $3$ plus four fives, which is $23$. Only operations of equal rank ($\\times$ and $\\div$, or $+$ and $-$) are worked from left to right.'
    },
    {
      wrong: 'Squaring a negative number wrongly: $(-3)^2 = -9$, or $-3^2 = 9$.',
      right: '$(-3)^2 = (-3) \\times (-3) = 9$, but $-3^2 = -(3 \\times 3) = -9$.',
      why: 'A power applies only to what it touches. In $(-3)^2$ the bracket makes the square apply to $-3$; in $-3^2$ it applies only to the $3$, and the minus sign is done afterwards. Calculators follow the same rule, so type the brackets.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Which statement is true?',
      answer: {type: 'mcq', choices: ['$-7 < -3$', '$-7 > -3$', '$0 < -3$', '$-3.5 > -3$'], correct: 0,
        why: {1: '$7$ is bigger than $3$, but $-7$ is further left on the number line, so $-7$ is the smaller number.',
          2: 'Every negative number is less than $0$, so $0 > -3$.',
          3: '$-3.5$ is halfway between $-4$ and $-3$, further left than $-3$, so $-3.5 < -3$.'}},
      hint: 'Picture the numbers on a number line. The number further to the left is the smaller one.',
      solution: ['On a number line, $-7$ is to the left of $-3$, so $-7 < -3$.', 'Think of temperatures: $-7$ °C is colder than $-3$ °C.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The temperature at midnight was $-4$ °C. By 9 am it had risen by $7$ °C. What was the temperature at 9 am?',
      answer: {type: 'number', value: 3, unit: '°C'},
      hint: 'A rise means add. Start at $-4$ on a number line and count $7$ to the right.',
      solution: ['$-4 + 7 = 3$', 'The temperature at 9 am was $3$ °C.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Work out $-3 - 5$.',
      answer: {type: 'number', value: -8},
      hint: 'Start at $-3$ on a number line. Subtracting $5$ moves you $5$ places to the left.',
      solution: ['Start at $-3$ and move $5$ to the left, further below zero.', '$-3 - 5 = -8$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Work out $8 - (-5)$.',
      answer: {type: 'number', value: 13},
      hint: 'Subtracting a negative number is the same as adding the positive number.',
      solution: ['$8 - (-5) = 8 + 5$', '$= 13$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Work out $(-6) \\times (-4)$.',
      answer: {type: 'number', value: 24},
      hint: 'Multiply $6$ by $4$, then decide the sign: are the two signs the same or different?',
      solution: ['$6 \\times 4 = 24$', 'The signs are the same (both negative), so the answer is positive: $(-6) \\times (-4) = 24$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Work out $3 + 4 \\times 5$.',
      answer: {type: 'number', value: 23},
      hint: 'Which comes first, multiplication or addition?',
      solution: ['Multiply first: $4 \\times 5 = 20$.', 'Then add: $3 + 20 = 23$.']
    },
    {
      id: 'q7', level: 1, calc: false,
      prompt: 'Work out $-1.5 + 4$.',
      answer: {type: 'number', value: 2.5},
      hint: 'Start at $-1.5$ and move $4$ to the right. How far is it to $0$ first?',
      solution: ['From $-1.5$, moving $1.5$ to the right reaches $0$.', 'That leaves $4 - 1.5 = 2.5$ more to move, so $-1.5 + 4 = 2.5$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Which list is in order from smallest to largest?',
      answer: {type: 'mcq', choices: ['$-6,\\ -2.5,\\ -1,\\ 0.8,\\ 3$', '$-1,\\ -2.5,\\ -6,\\ 0.8,\\ 3$', '$-6,\\ -1,\\ -2.5,\\ 0.8,\\ 3$', '$0.8,\\ -1,\\ -2.5,\\ 3,\\ -6$'], correct: 0,
        why: {1: 'Among negative numbers, the one furthest from zero is the smallest, so $-6$ comes first.',
          2: '$-2.5$ lies between $-3$ and $-2$, so it is smaller than $-1$.',
          3: 'This orders the numbers by size, ignoring their signs. Every negative number is smaller than every positive number.'}},
      hint: 'Place each number on a number line. Smallest means furthest to the left.',
      solution: ['Negatives first, furthest from zero first: $-6$, then $-2.5$, then $-1$.', 'Then the positive numbers: $0.8$, then $3$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Work out $20 - 12 \\div 4 \\times 2$.',
      answer: {type: 'number', value: 14},
      hint: 'Divide and multiply before you subtract. Division and multiplication have equal rank, so take them from left to right.',
      solution: ['Left to right: $12 \\div 4 = 3$, then $3 \\times 2 = 6$.', 'Then subtract: $20 - 6 = 14$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Work out $-3^2 + 10$.',
      answer: {type: 'number', value: 1},
      hint: 'There is no bracket round $-3$, so the square applies only to the $3$.',
      solution: ['$3^2 = 9$, so $-3^2 = -9$.', '$-9 + 10 = 1$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Work out $(-2)^2 \\times (-3)$.',
      answer: {type: 'number', value: -12},
      hint: 'Do the power first. A negative number squared is positive.',
      solution: ['$(-2)^2 = (-2) \\times (-2) = 4$', '$4 \\times (-3) = -12$: different signs give a negative answer.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Work out $\\dfrac{18 - 3 \\times 4}{-2}$.',
      answer: {type: 'number', value: -3},
      hint: 'Work out the top first, as if it were in brackets. Inside it, multiply before you subtract.',
      solution: ['Top: $18 - 3 \\times 4 = 18 - 12 = 6$', '$6 \\div (-2) = -3$']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: '$n$ is an integer and $-3 \\le n < 2$. List all the possible values of $n$.',
      answer: {type: 'set', values: [-3, -2, -1, 0, 1]},
      hint: '$\\le$ includes the end value, but $<$ does not. Remember that $0$ is an integer too.',
      solution: ['$-3 \\le n$ allows $n = -3$; $n < 2$ means $n$ must be less than $2$, so $2$ is not allowed.', '$n = -3, -2, -1, 0, 1$']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'At midnight the temperature in Oslo was $-5$ °C and in Madrid it was $13$ °C. How many degrees warmer was Madrid than Oslo?',
      answer: {type: 'number', value: 18, unit: '°C'},
      hint: 'Find the difference: the higher temperature minus the lower one. Or count up on a number line, going via $0$.',
      solution: ['$13 - (-5) = 13 + 5 = 18$', 'Madrid was $18$ °C warmer.']
    },
    {
      id: 'q15', level: 2, calc: false,
      prompt: 'Which calculation gives a positive answer?',
      answer: {type: 'mcq', choices: ['$(-2) \\times (-3) \\times (-1) \\times (-5)$', '$(-2) \\times (-3) \\times (-1)$', '$-2 - 3$', '$-4^2$'], correct: 0,
        why: {1: 'Three negatives: $(-2) \\times (-3) = 6$, then $6 \\times (-1) = -6$. An odd number of negatives gives a negative answer.',
          2: '"Two negatives make a positive" is a rule for multiplying and dividing. Here you start at $-2$ and move $3$ left, to $-5$.',
          3: 'The square applies only to the $4$: $-4^2 = -(4^2) = -16$.'}},
      hint: 'Work each one out, or count the negative signs in each product.',
      solution: ['$(-2) \\times (-3) = 6$, $\\ 6 \\times (-1) = -6$, $\\ -6 \\times (-5) = 30$.', 'Four negatives (an even number) give a positive answer. The others are $-6$, $-5$ and $-16$.']
    },
    {
      id: 'q16', level: 2, calc: false,
      prompt: 'Work out $\\dfrac{5.2 + 3.8}{-1.5 \\times 4}$.',
      answer: {type: 'number', value: -1.5},
      hint: 'Treat the top and the bottom as if each were in brackets: work them out separately, then divide.',
      solution: ['Top: $5.2 + 3.8 = 9$', 'Bottom: $-1.5 \\times 4 = -6$', '$9 \\div (-6) = -1.5$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Insert one pair of brackets to make this statement correct. $$6 + 5 \\times 10 - 8 = 16$$ Which placement works?',
      answer: {type: 'mcq', choices: ['$6 + 5 \\times (10 - 8)$', '$(6 + 5) \\times 10 - 8$', '$(6 + 5) \\times (10 - 8)$', '$6 + (5 \\times 10) - 8$'], correct: 0,
        why: {1: 'This works out as $11 \\times 10 - 8 = 102$.',
          2: 'This uses two pairs of brackets, and it gives $11 \\times 2 = 22$.',
          3: 'These brackets change nothing, because multiplication is done first anyway: $6 + 50 - 8 = 48$.'}},
      hint: 'Without brackets the answer is $48$. To get down to $16$, the $5$ must multiply something smaller than $10$.',
      solution: ['$6 + 5 \\times (10 - 8) = 6 + 5 \\times 2$', '$= 6 + 10 = 16$ $\\checkmark$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'At 5 am the temperature in Calgary was $-13$ °C. By noon it had risen by $9$ °C. By 6 pm it had fallen by $4$ °C from its noon value. Work out the temperature at 6 pm.',
      answer: {type: 'number', value: -8, unit: '°C'},
      hint: 'A rise means add and a fall means subtract. Work out the noon temperature first.',
      solution: ['Noon: $-13 + 9 = -4$ °C', '6 pm: $-4 - 4 = -8$ °C']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'Here are five numbers: $-5$, $3$, $-2$, $4$, $-1$. Choose two of them and multiply them together. What is the smallest possible answer?',
      answer: {type: 'number', value: -20},
      hint: 'A negative answer is smaller than any positive one, so use one negative and one positive number. Which pair gives the answer furthest from zero?',
      solution: ['To be as small as possible, the answer must be negative and as far from zero as possible.', 'So multiply the negative number furthest from zero by the largest positive number: $(-5) \\times 4 = -20$.']
    },
    {
      id: 'q20', level: 3, calc: false,
      prompt: 'The temperature at the foot of a mountain is $7$ °C. The temperature falls by $6$ °C for every $1000$ m you climb. Work out the temperature at the top, which is $3500$ m higher.',
      answer: {type: 'number', value: -14, unit: '°C'},
      hint: '$3500$ m is how many lots of $1000$ m? Find the total fall, then subtract it.',
      solution: ['$3500 \\div 1000 = 3.5$, so the temperature falls by $3.5 \\times 6 = 21$ °C.', '$7 - 21 = -14$ °C']
    },
    {
      id: 'q21', level: 3, calc: false,
      prompt: 'Mei has RM 25 in her bank account. She pays two bills, of RM 48 and RM 19, and then pays in RM 30. Work out her balance now. (A balance below zero is written as a negative number.)',
      answer: {type: 'number', value: -12, unit: 'RM'},
      hint: 'Paying a bill subtracts from the balance, and paying in adds to it. Take the steps one at a time.',
      solution: ['$25 - 48 = -23$', '$-23 - 19 = -42$', '$-42 + 30 = -12$', 'Her balance is $-$RM 12: she is overdrawn by RM 12.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Adding and subtracting with negative numbers, as moves on a number line
      id: 'g-add-sub', level: 1,
      make(r) {
        const kind = r.pick(['negPlus', 'negMinus', 'posMinus', 'addNeg', 'subNeg', 'subNeg']);
        let q, ans, hint, solution;
        if (kind === 'negPlus' || kind === 'negMinus') {
          const a = r.chance(0.25) ? r.int(1, 9) + 0.5 : r.int(2, 15), b = r.int(2, 15), up = kind === 'negPlus';
          ans = up ? b - a : -a - b;
          q = `-${N(a)} ${up ? '+' : '-'} ${b}`;
          hint = `Start at $-${N(a)}$ on a number line. ${up ? `Adding $${b}$ moves you $${b}$ places to the right.` : `Subtracting $${b}$ moves you $${b}$ places further left.`}`;
          solution = [up ? `Start at $-${N(a)}$ and move $${b}$ to the right.` : `Start at $-${N(a)}$ and move $${b}$ to the left, further below zero.`, `$${q} = ${N(ans)}$`];
        } else if (kind === 'posMinus') {
          const a = r.int(1, 9), b = a + r.int(2, 12);
          ans = a - b;
          q = `${a} - ${b}`;
          hint = `Start at $${a}$ on a number line and move $${b}$ places to the left. You will pass $0$.`;
          solution = [`Moving $${a}$ to the left takes you to $0$, and the other $${b - a}$ take you below zero.`, `$${q} = ${N(ans)}$`];
        } else {
          const x = r.nonzero(-9, 12), b = r.int(2, 12), add = kind === 'addNeg';
          ans = add ? x - b : x + b;
          q = `${N(x)} ${add ? '+' : '-'} (-${b})`;
          hint = add ? 'Adding a negative number is the same as subtracting the positive number.' : 'Subtracting a negative number is the same as adding the positive number.';
          solution = [`${add ? 'Adding a negative is the same as subtracting' : 'Subtracting a negative is the same as adding'}: $${q} = ${N(x)} ${add ? '-' : '+'} ${b}$.`, `$${N(x)} ${add ? '-' : '+'} ${b} = ${N(ans)}$`];
        }
        return {level: 1, calc: false, prompt: `Work out $${q}$.`, answer: {type: 'number', value: ans}, hint, solution};
      }
    },
    {
      // Multiplying and dividing signed numbers: size first, then the sign
      id: 'g-mul-div', level: 1,
      make(r) {
        const a = r.int(2, 12), b = r.int(2, 9);
        let sa = r.sign(), sb = r.sign();
        if (sa > 0 && sb > 0) { if (r.chance(0.5)) sa = -1; else sb = -1; }
        const A = sa * a, B = sb * b;
        const sign = same => `The signs are ${same ? 'the same' : 'different'}, so the answer is ${same ? 'positive' : 'negative'}`;
        const hint = 'Work out the size first, then the sign: the same signs give a positive answer, and different signs give a negative answer.';
        if (r.chance(0.5)) {
          const q = `${N(A)} \\times ${par(B)}`;
          return {level: 1, calc: false, prompt: `Work out $${q}$.`, answer: {type: 'number', value: A * B}, hint,
            solution: [`Size: $${a} \\times ${b} = ${a * b}$.`, `${sign(sa === sb)}: $${q} = ${N(A * B)}$.`]};
        }
        const P = A * B, q = r.chance(0.3) ? `\\dfrac{${N(P)}}{${N(B)}}` : `${N(P)} \\div ${par(B)}`;
        return {level: 1, calc: false, prompt: `Work out $${q}$.`, answer: {type: 'number', value: A}, hint,
          solution: [`Size: $${a * b} \\div ${b} = ${a}$.`, `${sign(Math.sign(P) === Math.sign(B))}: $${q} = ${N(A)}$.`]};
      }
    },
    {
      // The smallest or largest of five numbers (negative integers and decimals), sometimes as temperatures
      id: 'g-extreme', level: 1,
      make(r) {
        const allNeg = r.chance(0.4);
        const ints = r.pickN(range(1, 12), allNeg ? 3 : 2).map(n => -n);
        const decs = r.pickN(range(0, 9).map(n => n + 0.5), allNeg ? 2 : 1).map(d => -d);
        const pos = allNeg ? [] : [r.int(1, 12), r.pick([0.5, 1.5, 2.5, 3.5, 4.5, 6.5])];
        const nums = r.shuffle([...ints, ...decs, ...pos]);
        const sorted = [...nums].sort((x, y) => x - y);
        const small = allNeg ? r.chance(0.5) : r.chance(0.75);
        const ans = small ? sorted[0] : sorted[sorted.length - 1];
        const temp = r.chance(0.5);
        const word = temp ? (small ? 'lowest temperature' : 'highest temperature') : (small ? 'smallest number' : 'largest number');
        return {
          level: 1, calc: false,
          prompt: temp ? `The temperatures, in °C, at midnight in five towns were $${list(nums)}$. Write down the ${word}.`
            : `Which of these numbers is the ${small ? 'smallest' : 'largest'}? $${list(nums)}$`,
          answer: {type: 'number', value: ans, ...(temp ? {unit: '°C'} : {})},
          hint: small ? 'Smallest means furthest left on a number line. Among negative numbers, the one furthest from zero is the smallest.'
            : allNeg ? 'Largest means furthest right on a number line. With negative numbers, that is the one closest to zero.' : 'Largest means furthest right on a number line.',
          solution: [`In order, smallest first: $${list(sorted)}$.`, `So the ${word} is $${N(ans)}$${temp ? ' °C' : ''}.`]
        };
      }
    },
    {
      // The order of operations with negative numbers: × and ÷ before + and −, left to right, brackets, fraction lines
      id: 'g-order-ops', level: 2,
      make(r) {
        const t = r.int(0, 5);
        const SMALL = [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6];
        let q, ans, hint, solution;
        if (t <= 1) {                                   // a ± b × c
          const a = r.nonzero(-9, 15), b = r.int(2, 9), c = nz2(r, -9, 9), bc = b * c;
          q = `${N(a)} ${t ? '-' : '+'} ${b} \\times ${par(c)}`;
          ans = t ? a - bc : a + bc;
          hint = `Multiply before you ${t ? 'subtract' : 'add'}.`;
          solution = [`Multiply first: $${b} \\times ${par(c)} = ${N(bc)}$.`, `Then ${t ? 'subtract' : 'add'}: $${t ? minus(a, bc) : plus(a, bc)}$`];
        } else if (t === 2) {                           // (a ± b) × c
          // the bracket always holds a negative, so the answer tests signs as well as order
          const c = r.pick(SMALL);
          let a, b;
          do { a = r.int(2, 12); b = r.int(-14, -2); } while (a + b === 0);
          const inner = `${a} - ${Math.abs(b)}`;
          const add = r.int(2, 9);
          q = `(${inner}) \\times ${par(c)} + ${add}`;
          ans = (a + b) * c + add;
          hint = 'Brackets come first, then multiply, then add.';
          solution = [`Brackets first: $${inner} = ${N(a + b)}$.`, `Then multiply: $${N(a + b)} \\times ${par(c)} = ${N((a + b) * c)}$.`, `Then add: $${plus((a + b) * c, add)}$`];
        } else if (t === 3) {                           // a × b − c × d
          const a = r.pick(SMALL), b = nz2(r, -7, 7), c = r.int(2, 6), d = nz2(r, -9, 9);
          q = `${N(a)} \\times ${par(b)} - ${c} \\times ${par(d)}`;
          ans = a * b - c * d;
          hint = 'Do both multiplications first, then subtract.';
          solution = [`Multiply first: $${N(a)} \\times ${par(b)} = ${N(a * b)}$ and $${c} \\times ${par(d)} = ${N(c * d)}$.`, `Then subtract: $${minus(a * b, c * d)}$`];
        } else if (t === 4) {                           // p ÷ q × s, left to right
          const d = r.pick(SMALL), k = r.pick([-9, -8, -7, -6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8, 9]), s = r.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
          q = `${N(d * k)} \\div ${par(d)} \\times ${par(s)}`;
          ans = k * s;
          hint = 'Division and multiplication have equal rank, so work from left to right.';
          solution = [`Left to right, divide first: $${N(d * k)} \\div ${par(d)} = ${N(k)}$.`, `Then multiply: $${N(k)} \\times ${par(s)} = ${N(ans)}$.`];
        } else {                                        // (a + b × c) / (d − e)
          const den = r.pick(SMALL), k = r.nonzero(-6, 6), top = k * den, b = r.int(2, 6);
          const dd = den < 0 ? r.int(1, 8) : r.int(den + 1, den + 9), e = dd - den;
          let c, a;
          do { c = nz2(r, -5, 5); a = top - b * c; } while (a === 0);
          q = `\\dfrac{${N(a)} + ${b} \\times ${par(c)}}{${dd} - ${e}}`;
          ans = k;
          hint = 'A fraction line works like brackets: work out the top and the bottom separately, then divide.';
          solution = [`Top: multiply first, $${b} \\times ${par(c)} = ${N(b * c)}$, so the top is $${plus(a, b * c)}$.`, `Bottom: $${dd} - ${e} = ${N(den)}$.`, `$${N(top)} \\div ${par(den)} = ${N(k)}$`];
        }
        return {level: 2, calc: false, prompt: `Work out $${q}$.`, answer: {type: 'number', value: ans}, hint, solution};
      }
    },
    {
      // Powers of negative numbers: (−a)² versus −a², and (−a)³
      id: 'g-square-signs', level: 2,
      make(r) {
        const t = r.int(0, 4), a = r.int(2, 9), sq = a * a;
        let q, ans, hint, solution;
        if (t === 0) {
          const b = r.int(1, 30), up = r.chance(0.5);
          q = `(-${a})^2 ${up ? '+' : '-'} ${b}`;
          ans = up ? sq + b : sq - b;
          hint = 'Indices come first. The bracket means the whole of the negative number is squared.';
          solution = [`The bracket means all of $-${a}$ is squared: $(-${a})^2 = (-${a}) \\times (-${a}) = ${sq}$.`, `$${sq} ${up ? '+' : '-'} ${b} = ${N(ans)}$`];
        } else if (t === 1) {
          const b = r.int(1, 40);
          q = `-${a}^2 + ${b}`;
          ans = b - sq;
          hint = `There is no bracket round $-${a}$, so the square applies only to the $${a}$. The minus sign is done afterwards.`;
          solution = [`Only the $${a}$ is squared: $-${a}^2 = -(${a}^2) = -${sq}$.`, `$-${sq} + ${b} = ${N(ans)}$`];
        } else if (t === 2) {
          const b = r.int(1, 30);
          q = `${b} - (-${a})^2`;
          ans = b - sq;
          hint = 'Square first, then subtract. A negative number squared is positive.';
          solution = [`$(-${a})^2 = (-${a}) \\times (-${a}) = ${sq}$`, `$${b} - ${sq} = ${N(ans)}$`];
        } else if (t === 3) {
          const c = r.pick([-5, -4, -3, -2, 2, 3, 4, 5]);
          q = `${N(c)} \\times (-${a})^2`;
          ans = c * sq;
          hint = 'Indices come before multiplication, so square the bracket first.';
          solution = [`Indices first: $(-${a})^2 = ${sq}$.`, `$${N(c)} \\times ${sq} = ${N(ans)}$`];
        } else {
          const m = r.int(2, 5), b = r.int(1, 30), cube = m * m * m;
          q = `(-${m})^3 + ${b}`;
          ans = b - cube;
          hint = 'Cubing means multiplying three copies of the number together. Count the negative signs.';
          solution = [`$(-${m})^3 = (-${m}) \\times (-${m}) \\times (-${m}) = -${cube}$: three negatives give a negative.`, `$-${cube} + ${b} = ${N(ans)}$`];
        }
        return {level: 2, calc: false, prompt: `Work out $${q}$.`, answer: {type: 'number', value: ans}, hint, solution};
      }
    },
    {
      // Temperature changes: a difference, a rise then a fall, or the size of a fall
      id: 'g-temperature', level: 2,
      make(r) {
        const kind = r.pick(['diff', 'diff', 'two', 'fall', 'freezer']);
        let prompt, ans, hint, solution;
        if (kind === 'diff') {
          const lo = -r.int(2, 20), hi = r.int(lo + 4, 32);
          const A = r.pick(COLD), B = hi > 0 ? r.pick(WARM) : r.pick(COLD.filter(c => c !== A));
          prompt = `At midnight the temperature in ${A} was $${N(lo)}$ °C and in ${B} it was $${N(hi)}$ °C. How many degrees warmer was ${B} than ${A}?`;
          ans = hi - lo;
          hint = 'Subtract the lower temperature from the higher one. Taking away a negative is the same as adding.';
          solution = [`Difference = higher − lower: $${minus(hi, lo)}$`, `${B} was $${ans}$ °C warmer.`];
        } else if (kind === 'two') {
          const T = r.nonzero(-12, 4), u = r.int(4, 15), v = r.int(5, 18), city = r.pick(COLD);
          prompt = `At 6 am the temperature in ${city} was $${N(T)}$ °C. By noon it had risen by $${u}$ °C. By 9 pm it had fallen by $${v}$ °C from its noon value. Work out the temperature at 9 pm.`;
          ans = T + u - v;
          hint = 'A rise means add and a fall means subtract. Work out the noon temperature first.';
          solution = [`A rise is adding: $${plus(T, u)}$ °C at noon.`, `A fall is subtracting: $${minus(T + u, v)}$ °C at 9 pm.`];
        } else {
          let a, b;
          if (kind === 'freezer') { a = r.int(4, 25); b = -r.int(5, 20); }
          else { a = r.int(-4, 12); b = r.int(-16, -1); if (b >= a - 2) b = a - 3 - r.int(0, 5); }
          prompt = kind === 'freezer'
            ? `A drink at $${a}$ °C is put in a freezer, where it cools to $${N(b)}$ °C. By how many degrees has its temperature fallen?`
            : `During the night the temperature fell from $${N(a)}$ °C to $${N(b)}$ °C. By how many degrees did it fall?`;
          ans = a - b;
          hint = 'The fall is the starting temperature minus the final one. If it helps, count down on a number line' + (b < 0 && a < 0 ? '.' : ', through zero if you need to.');
          solution = [`Fall = start − end: $${minus(a, b)}$`, `It fell by $${ans}$ °C.`];
        }
        return {level: 2, calc: false, prompt, answer: {type: 'number', value: ans, unit: '°C'}, hint, solution};
      }
    },
    {
      // Insert one pair of brackets to make a statement true (choose the placement)
      id: 'g-brackets', level: 3,
      make(r) {
        let set, target, correct;
        for (let tries = 0; tries < 40; tries++) {
          const t = r.int(0, 2);
          const a = t === 1 ? r.int(8, 20) : r.int(2, 9), b = r.int(2, 6), c = r.int(t === 0 ? 4 : 2, t === 2 ? 9 : 8);
          const d = t === 0 ? r.int(1, c - 1) : t === 2 ? r.int(1, 8) : r.int(1, 9);
          set = bracketOptions(t, a, b, c, d);
          const changes = set.opts.filter(o => o.kind === 'change');
          correct = r.pick(changes);
          target = correct.val;
          const vals = set.opts.map(o => o.val);
          if (target !== set.plain && vals.filter(v => v === target).length === 1 && target >= -40 && target <= 150) break;
        }
        const others = set.opts.filter(o => o !== correct);
        const why = {};
        others.forEach((o, i) => {
          why[i + 1] = o.kind === 'none' ? `These brackets change nothing, because multiplication is done first anyway: this is still $${N(o.val)}$.`
            : o.kind === 'two' ? `This uses two pairs of brackets, and it gives $${N(o.val)}$, not $${N(target)}$.`
            : `This works out as $${N(o.val)}$, not $${N(target)}$.`;
        });
        return {
          level: 3, calc: false,
          prompt: `Insert one pair of brackets to make this statement correct. $$${set.expr} = ${N(target)}$$ Which placement works?`,
          answer: {type: 'mcq', choices: [correct, ...others].map(o => `$${o.tex}$`), correct: 0, why},
          hint: `Without brackets the answer is $${N(set.plain)}$, which is too ${set.plain > target ? 'big' : 'small'}. Work out each option, doing the brackets first.`,
          solution: [`Brackets first: $${correct.tex} = ${correct.work}$`, `$= ${N(target)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Multi-step problems in context: bank balance, a diver's depth, temperature falling at a steady rate
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['bank', 'diver', 'rate', 'mountain']);
        if (kind === 'bank') {
          const name = r.pick(NAMES), s = r.int(10, 60), p1 = r.int(s + 5, s + 45), p2 = r.int(8, 40);
          let dep = r.int(10, 60);
          if (s - p1 - p2 + dep === 0) dep += 5;
          const f = s - p1 - p2 + dep;
          return {
            level: 3, calc: false,
            prompt: `${name} has RM ${s} in the bank, then pays two bills, of RM ${p1} and RM ${p2}, and then pays in RM ${dep}. Work out the balance now. (A balance below zero is written as a negative number.)`,
            answer: {type: 'number', value: f, unit: 'RM'},
            hint: 'Paying a bill subtracts from the balance, and paying in adds to it. Take the steps one at a time.',
            solution: [`$${s} - ${p1} = ${N(s - p1)}$`, `$${minus(s - p1, p2)}$`, `$${plus(s - p1 - p2, dep)}$`,
              f < 0 ? `The balance is $-$RM ${-f}: overdrawn by RM ${-f}.` : `The balance is RM ${f}.`]
          };
        }
        if (kind === 'diver') {
          const D = r.int(8, 30), u = r.int(2, D - 3), v = r.int(3, 20), f = -D + u - v;
          return {
            level: 3, calc: false,
            prompt: `Positions below sea level are negative. A diver is at $-${D}$ m. She swims up $${u}$ m, then down $${v}$ m. What is her position now?`,
            answer: {type: 'number', value: f, unit: 'm'},
            hint: 'Swimming up adds to her position and swimming down subtracts from it.',
            solution: [`Up $${u}$ m: $-${D} + ${u} = ${N(u - D)}$`, `Down $${v}$ m: $${N(u - D)} - ${v} = ${N(f)}$`, `She is at $${N(f)}$ m, which is $${-f}$ m below sea level.`]
          };
        }
        if (kind === 'rate') {
          // a realistic overnight fall (2–3 °C an hour) that always ends below zero
          const h = r.int(3, 6), k = r.int(2, 3), T = r.int(1, Math.min(12, k * h - 1));
          const end = h === 6 ? 'midnight' : `${6 + h} pm`;
          return {
            level: 3, calc: false,
            prompt: `At 6 pm the temperature was $${T}$ °C. It then fell by $${k}$ °C every hour. Work out the temperature at ${end}.`,
            answer: {type: 'number', value: T - k * h, unit: '°C'},
            hint: 'Count the hours from 6 pm, then work out the total fall.',
            solution: [`From 6 pm to ${end} is $${h}$ hours, so the temperature falls by $${h} \\times ${k} = ${h * k}$ °C.`, `$${T} - ${h * k} = ${N(T - k * h)}$ °C`]
          };
        }
        const F = r.int(4, 15), rate = r.int(5, 8), H = r.pick([1500, 2000, 2500, 3000, 3500, 4000, 4500]), fall = rate * H / 1000;
        return {
          level: 3, calc: false,
          prompt: `The temperature at the foot of a mountain is $${F}$ °C. The temperature falls by $${rate}$ °C for every $1000$ m you climb. Work out the temperature at the top, which is $${N(H)}$ m higher.`,
          answer: {type: 'number', value: F - fall, unit: '°C'},
          hint: `How many lots of $1000$ m are there in $${N(H)}$ m? Find the total fall, then subtract it.`,
          solution: [`$${N(H)} \\div 1000 = ${N(H / 1000)}$, so the temperature falls by $${N(H / 1000)} \\times ${rate} = ${N(fall)}$ °C.`, `$${minus(F, fall)}$ °C`]
        };
      }
    },
    {
      // Choose two numbers from a list to make the smallest or largest product, or the largest difference
      id: 'g-pick-two', level: 3,
      make(r) {
        const negs = r.pickN(range(1, 9), 2).map(n => -n), poss = r.pickN(range(1, 9), 2);
        const pool = range(-9, 9).filter(n => n !== 0 && !negs.includes(n) && !poss.includes(n));
        const nums = r.shuffle([...negs, ...poss, r.pick(pool)]);
        const ns = nums.filter(n => n < 0).sort((x, y) => x - y), ps = nums.filter(n => n > 0).sort((x, y) => y - x);
        const ask = r.pick(['small', 'large', 'diff']);
        const intro = `Here are five numbers: $${list(nums)}$.`;
        if (ask === 'small') {
          const ans = ns[0] * ps[0];
          return {
            level: 3, calc: false,
            prompt: `${intro} Choose two of them and multiply them together. What is the smallest possible answer?`,
            answer: {type: 'number', value: ans},
            hint: 'A negative answer is smaller than any positive one, so use one negative and one positive number. Which pair gives the answer furthest from zero?',
            solution: ['The answer must be negative, and as far from zero as possible.', `So multiply the negative number furthest from zero by the largest positive number: $${par(ns[0])} \\times ${ps[0]} = ${N(ans)}$.`]
          };
        }
        if (ask === 'large') {
          const two = ps[0] * ps[1], neg = ns[0] * ns[1], ans = Math.max(two, neg);
          return {
            level: 3, calc: false,
            prompt: `${intro} Choose two of them and multiply them together. What is the largest possible answer?`,
            answer: {type: 'number', value: ans},
            hint: 'A positive answer needs two numbers with the same sign. Try the two largest positive numbers, and also the two negative numbers furthest from zero.',
            solution: [`Two positives: $${ps[0]} \\times ${ps[1]} = ${two}$. Two negatives: $${par(ns[0])} \\times ${par(ns[1])} = ${neg}$.`,
              two === neg ? `Both give $${ans}$, so the largest possible answer is $${ans}$.` : `The larger of these is $${ans}$.`]
          };
        }
        const hi = ps[0], lo = ns[0];
        return {
          level: 3, calc: false,
          prompt: `${intro} Choose two of them and subtract one from the other. What is the largest possible answer?`,
          answer: {type: 'number', value: hi - lo},
          hint: 'Start with the largest number, and take away the number that makes it grow the most. Subtracting a negative adds.',
          solution: [`Take the largest number, $${hi}$, and subtract the smallest, $${N(lo)}$.`, `$${minus(hi, lo)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colours: moves to the right (adding) green, moves to the left (subtracting) pink; negative answers pink,
  // positive answers green. The thermometer runs from −10 to 10 °C in both temperature scenes.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: THERMO_VIEW,
        beats: [
          {say: 'At six in the morning, the thermometer reads minus four degrees: four below zero.',
            do: [{title: 'Negative numbers'}, {draw: thermometer()}, {draw: {poly: mercury(-4), id: 'merc', color: 'pink', fill: true}},
              {text: '6 am: $-4$ °C, four degrees below zero.', id: 't1'}]},
          {say: 'By noon it is seven degrees warmer: the level rises seven, past zero, to three.',
            do: [{animate: {id: 'merc', to: {poly: mercury(3)}, dur: 2}}, {draw: {vector: [[-1.6, -4], [-1.6, 3]], color: 'green', label: '$+7$', anchor: 'w'}},
              {text: 'Noon: $3$ °C, three degrees above zero.', id: 't2'},
              {math: '-4 + 7 = 3', id: 'sum'}]},
          {say: 'A thermometer is a number line standing up. Adding and subtracting are moves along a number line.',
            do: [{text: 'A thermometer is a number line standing up.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Ordering',
        layout: 'figure',
        figure: LINE,
        beats: [
          {say: 'Lay the number line flat. Numbers get bigger to the right, and smaller to the left.',
            do: [{title: 'Ordering numbers'},
              {draw: [{vector: [[1, 2.2], [8.8, 2.2]], color: 'green', label: 'bigger', anchor: 'n'}, {vector: [[-1, 2.2], [-8.8, 2.2]], color: 'pink', label: 'smaller', anchor: 'n'}]}]},
          {say: 'Minus seven is further left than minus three, so it is smaller, even though seven is bigger than three.',
            do: [{draw: [{point: [-7, 0], color: 'pink', label: '$-7$', anchor: 'n'}, {point: [-3, 0], color: 'yellow', label: '$-3$', anchor: 'nw'}]},
              {math: '-7 < -3', id: 'c1', note: 'colder means smaller: $-7$ °C is colder than $-3$ °C'}]},
          {say: 'Decimals fit in between. Minus two point five is halfway between minus three and minus two.',
            do: [{draw: {point: [-2.5, 0], color: 'orange', label: '$-2.5$', anchor: 'ne'}}, {math: '-3 < -2.5 < -2', id: 'c2'}]},
          {say: 'In order, smallest first: minus seven, minus three, minus two point five, zero, four. Each symbol points at the smaller number.',
            do: [{draw: [{point: [0, 0], color: 'blue', label: '$0$', anchor: 'n'}, {point: [4, 0], color: 'green', label: '$4$', anchor: 'n'}]},
              {math: '-7 < -3 < -2.5 < 0 < 4', id: 'ord'}]}
        ]
      },
      {
        chapter: 'Adding and subtracting',
        layout: 'figure',
        figure: LINE,
        beats: [
          {say: 'Adding moves you right. Minus three plus five: start at minus three, move five right, and land on two.',
            do: [{title: 'Adding and subtracting'},
              {draw: [{point: [-3, 0], color: 'yellow'}, {vector: [[-3, 0.75], [2, 0.75]], color: 'green', label: '$+5$', anchor: 'n'}, {point: [2, 0], color: 'green'}]},
              {math: '-3 + 5 = 2', id: 'e1'}]},
          {say: 'Subtracting moves you left. Two minus six: start at two, move six left, to minus four.',
            do: [{draw: [{vector: [[2, 1.95], [-4, 1.95]], color: 'pink', label: '$-6$', anchor: 'n'}, {point: [-4, 0], color: 'pink'}]},
              {math: '2 - 6 = -4', id: 'e2'}]},
          {say: 'A negative turns you round: adding minus six moves you left, just like subtracting six.',
            do: [{clear: 'figure'}, {draw: [{point: [4, 0], color: 'yellow'}, {vector: [[4, 0.75], [-2, 0.75]], color: 'pink', label: '$+(-6)$', anchor: 'n'}, {point: [-2, 0], color: 'pink'}]},
              {math: '4 + (-6) = 4 - 6 = -2', id: 'e3'}]},
          {say: 'Subtracting a negative turns you round twice, so you move right. Three minus minus four is three plus four: seven.',
            // the `at` times keep this beat's timing (and so the narration) exactly as it was before the clear was added
            do: [{clear: 'figure', at: 0}, {draw: [{point: [3, 0], color: 'yellow'}, {vector: [[3, 0.75], [7, 0.75]], color: 'green', label: '$-(-4)$', anchor: 'n'}, {point: [7, 0], color: 'green'}], at: 0},
              {math: '3 - (-4) = 3 + 4 = 7', id: 'e4', at: 0.35}]},
          {say: 'Why? Three minus minus four is the gap from minus four up to three. Count it: seven.',
            do: [{clear: 'figure'}, {draw: [{point: [-4, 0], color: 'pink', label: '$-4$', anchor: 'n'}, {point: [3, 0], color: 'yellow', label: '$3$', anchor: 'n'},
              {seg: [[-4, 1.3], [3, 1.3]], color: 'green', dashed: true, label: 'gap $= 7$', anchor: 'n'}]},
              {math: '3 - (-4) = 7', id: 'e5', note: 'the gap from $-4$ up to $3$'}]},
          {say: 'Careful: two negatives make a positive is for multiplying. Minus three minus five goes further below zero: minus eight.',
            do: [{clear: 'figure'}, {draw: [{point: [-3, 0], color: 'yellow'}, {vector: [[-3, 0.75], [-8, 0.75]], color: 'pink', label: '$-5$', anchor: 'n'}, {point: [-8, 0], color: 'pink'}]},
              {math: '-3 - 5 = -8', id: 'e6', note: 'not $+8$: both parts take you down'}]}
        ]
      },
      {
        chapter: 'Multiplying and dividing',
        layout: 'split',
        figure: {view: [-3.4, 3.6, -7.2, 7.2], axes: true, grid: true, ticks: [1, 2], axisLabels: ['$n$', '$n \\times (-2)$']},
        beats: [
          {say: 'Why is negative times negative positive? Watch a pattern: three times minus two is minus six, then minus four, then minus two.',
            do: [{title: 'Multiplying negatives'}, {math: pattern(3), id: 'pat'},
              {draw: [{point: [3, -6], color: 'pink'}, {point: [2, -4], color: 'pink'}, {point: [1, -2], color: 'pink'}]}]},
          {say: 'Each time, the answer goes up by two, so zero times minus two is zero.',
            do: [{replace: 'pat', math: pattern(4)}, {draw: {point: [0, 0], color: 'yellow'}}]},
          {say: 'Keep going: minus one times minus two is two, then four. Positive answers!',
            do: [{replace: 'pat', math: pattern(6)},
              {draw: [{point: [-1, 2], color: 'green'}, {point: [-2, 4], color: 'green'}, {fn: '-2x', domain: [-2.6, 3.4], color: 'muted', dashed: true}]}]},
          {say: 'So same signs give a positive answer, and different signs a negative one.',
            do: [{clear: 'board'}, {math: '(-) \\times (-) = + \\qquad (+) \\times (+) = +', id: 'r1'}, {math: '(-) \\times (+) = - \\qquad (+) \\times (-) = -', id: 'r2'}]},
          {say: 'Dividing follows the same rule, because it undoes multiplying. Minus twenty divided by minus five is four.',
            do: [{math: '-20 \\div (-5) = 4', id: 'd1', note: 'because $4 \\times (-5) = -20$'}]},
          {say: 'With more numbers, count the negatives: three, an odd number, gives a negative answer.',
            do: [{math: '(-2) \\times (-3) \\times (-1) = -6', id: 'm3', note: 'three negatives: negative'}]}
        ]
      },
      {
        chapter: 'Order of operations',
        layout: 'split',
        figure: {view: [-0.6, 7.6, -1.4, 4.6], equal: true},
        beats: [
          {say: 'Three plus four times five: adding first gives thirty five, multiplying first gives twenty three. Which is right?',
            do: [{title: 'Order of operations'}, {math: '3 + 4 \\times 5', id: 'q'}, {math: '7 \\times 5 = 35 \\quad\\text{or}\\quad 3 + 20 = 23\\ ?', id: 'opt'}]},
          {say: 'Four times five means four fives. So the question is three, plus four rows of five.',
            do: [{draw: [...[0, 1, 2].map(i => ({rect: [[0, i], 1, 1], color: 'yellow', fill: true})), {label: [0.5, -0.1], text: '$3$', anchor: 's'}]},
              {draw: [...[0, 1, 2, 3].map(i => ({rect: [[2, i], 5, 1], color: 'blue', fill: true, label: '$5$'})),
                ...[3, 4, 5, 6].map(x => ({seg: [[x, 0], [x, 4]], color: 'muted', dashed: true})), {label: [4.5, -0.1], text: '$4 \\times 5$', anchor: 's'}]}]},
          {say: 'Count the squares: three plus twenty is twenty three. Multiplying comes before adding.',
            do: [{math: '3 + 4 \\times 5 = 3 + 20 = 23', id: 'ans'}, {box: 'ans'}]},
          {say: 'The full order: brackets, then indices, meaning powers and roots, then multiply and divide, then add and subtract.',
            do: [{clear: 'board'}, {list: ['**B**rackets', '**I**ndices: powers and roots', '**D**ivide and **M**ultiply', '**A**dd and **S**ubtract']}]},
          {say: 'Multiply and divide have equal rank, so go left to right. Twelve divided by four, times three, is nine.',
            do: [{math: '12 \\div 4 \\times 3 = 3 \\times 3 = 9', id: 'lr', note: 'left to right'}]}
        ]
      },
      {
        chapter: 'Worked example',
        layout: 'board',
        beats: [
          {say: 'Let\'s put it together. Work out seven minus three times minus two, squared.',
            do: [{title: 'Worked example'}, {math: '7 - 3 \\times (-2)^2', id: 'q'}]},
          {say: 'Indices first. The bracket means all of minus two is squared: that makes plus four.',
            do: [{math: '(-2)^2 = (-2) \\times (-2) = 4', id: 'sq', note: 'indices first'}]},
          {say: 'Then multiply: three times four is twelve. Seven minus twelve is five below zero: minus five.',
            do: [{math: '7 - 3 \\times 4 = 7 - 12 = -5', id: 'ans'}, {box: 'ans'}]},
          {say: 'Without the bracket, minus two squared means minus, two squared: minus four. The power only touches the two.',
            do: [{math: '-2^2 = -(2^2) = -4', id: 'nb', note: 'no bracket: only the $2$ is squared'}]},
          {say: 'Your turn. Work out five minus four times minus two.',
            do: [{clear: 'board'}, {math: '5 - 4 \\times (-2)', id: 'tq'}, {try: 'Work out $5 - 4 \\times (-2)$.', seconds: 7}]},
          {say: 'Multiply first: four times minus two is minus eight. Then five minus minus eight is five plus eight: thirteen.',
            do: [{answer: '$4 \\times (-2) = -8$, so $5 - (-8) = 5 + 8 = 13$'}]}
        ]
      },
      {
        chapter: 'Brackets',
        layout: 'board',
        beats: [
          {say: 'Without brackets, six plus five times ten minus eight is forty eight. Where should one pair of brackets go to make sixteen?',
            do: [{title: 'Insert the brackets'}, {math: '6 + 5 \\times 10 - 8 = 6 + 50 - 8 = 48', id: 'no'},
              {text: 'Insert one pair of brackets to make $6 + 5 \\times 10 - 8 = 16$ true.', id: 'task'}]},
          {say: 'Round six plus five, we get eleven times ten, minus eight: one hundred and two. Too big.',
            do: [{math: '(6 + 5) \\times 10 - 8 = 102', id: 'w'}, {strike: 'w'}]},
          {say: 'We need less than forty eight, so the five must multiply something smaller: ten minus eight. Six plus five twos is sixteen.',
            do: [{math: '6 + 5 \\times (10 - 8) = 6 + 5 \\times 2 = 16', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: THERMO_VIEW,
        beats: [
          {say: 'Exam style. In Harbin it was minus nine degrees at midnight, and six degrees at midday. Work out the rise in temperature.',
            do: [{title: 'Exam-style'}, {draw: thermometer()}, {draw: {poly: mercury(-9), id: 'merc', color: 'pink', fill: true}},
              {text: 'Midnight: $-9$ °C. Midday: $6$ °C. Work out the rise in temperature.', id: 'task'}]},
          {say: 'The rise is higher minus lower: six minus minus nine, which is six plus nine, fifteen degrees.',
            do: [{animate: {id: 'merc', to: {poly: mercury(6)}, dur: 2}}, {math: '6 - (-9) = 6 + 9 = 15', id: 'rise'}, {box: 'rise'}]},
          {say: 'Check on the thermometer: nine degrees up to zero, then six more. Fifteen in total.',
            do: [{draw: [{vector: [[-1.6, -9], [-1.6, 0]], color: 'green', label: '$9$', anchor: 'w'}, {vector: [[-1.6, 0], [-1.6, 6]], color: 'green', label: '$6$', anchor: 'w'}]},
              {math: '9 + 6 = 15 \\ \\checkmark', id: 'chk'}]},
          {say: 'By eight pm it has fallen eleven degrees. A fall means subtract: six minus eleven is minus five degrees.',
            do: [{animate: {id: 'merc', to: {poly: mercury(-5)}, dur: 2}}, {draw: {vector: [[-4.3, 6], [-4.3, -5]], color: 'pink', label: '$-11$', anchor: 'w'}},
              {math: '6 - 11 = -5', id: 'pm', note: 'by 8 pm: a fall of $11$ °C'}, {box: 'pm'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'figure',
        figure: LINE,
        beats: [
          {say: 'To recap: further right is bigger, so minus seven is less than minus three.',
            do: [{title: 'Recap'}, {draw: [{point: [-7, 0], color: 'pink', label: '$-7$', anchor: 'n'}, {point: [-3, 0], color: 'yellow', label: '$-3$', anchor: 'n'}]},
              {math: '-7 < -3', id: 'r1'}]},
          {say: 'Adding, or subtracting a negative, moves you right. Subtracting, or adding a negative, moves you left.',
            do: [{draw: [{vector: [[0.6, 1.7], [7.5, 1.7]], color: 'green', label: 'add, or subtract a negative', anchor: 'n'},
              {vector: [[-0.6, 1.7], [-7.5, 1.7]], color: 'pink', label: 'subtract, or add a negative', anchor: 'n'}]},
              {math: 'a - (-b) = a + b \\qquad a + (-b) = a - b', id: 'r2'}]},
          {say: 'Multiplying or dividing: same signs give a positive, different signs a negative. And work in order: brackets, indices, multiply and divide, then add and subtract.',
            do: [{math: '(-) \\times (-) = + \\qquad \\text{B} \\to \\text{I} \\to \\times\\ \\div \\to +\\ -', id: 'r3'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
