// Powers, roots and standard form (0580/0607 Core C1.3, C1.7, C1.8; the same content as E1.3, E1.8): squares,
// cubes and their roots (recall of squares to 15² and cubes of 1–5 and 10), other powers and roots, index notation
// with positive, zero and negative whole-number indices, the index laws for numbers, and standard form (converting,
// comparing, calculating). Fractional indices and surds (E1.7) are left to `number-indices`; index laws with
// letters (C2.4) to `algebra-indices`.
import {tex, roundTo} from '../../js/gen.js';

// --- Helpers ---
/** A number ready to be multiplied or substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Calculator display: truncated (not rounded) to `d` decimal places, then "…". */
const calc = (x, d = 3) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** A × 10^n as TeX. */
const sfTex = (a, n) => `${tex.num(a)} \\times 10^{${n}}`;
/** A positive number split into [A, n] with 1 ≤ A < 10. */
const toSF = v => { const n = Math.floor(Math.log10(v) + 1e-9); return [roundTo(v * 10 ** -n, 8), n]; };
/** The answer spec for the value of b^e: a whole number, or an exact fraction when e < 0. */
const valAns = (b, e) => (e >= 0 ? {type: 'number', value: b ** e} : {type: 'number', value: 1 / b ** -e, exact: `1/${b ** -e}`});
/** The last working line: the value of b^e. */
const evalLine = (b, e) => (e > 1 ? `$${b}^{${e}} = ${tex.num(b ** e)}$`
  : e === 1 ? `$${b}^{1} = ${b}$`
    : e === 0 ? `$${b}^{0} = 1$: any non-zero number to the power $0$ is $1$.`
      : e === -1 ? `$${b}^{-1} = \\dfrac{1}{${b}}$: a negative index means "one over".`
        : `$${b}^{${e}} = \\dfrac{1}{${b}^{${-e}}} = \\dfrac{1}{${tex.num(b ** -e)}}$`);
const RANGE = {2: [-4, 6], 3: [-3, 4], 5: [-2, 3], 10: [-3, 4]};   // result indices with friendly values

/** Oblique drawing of a cube with front face s × s at (x, y); `grid` splits each edge into that many parts. */
function cube(x, y, s, {grid = 1, color = 'green', id} = {}) {
  const dx = 0.45 * s, dy = 0.34 * s;
  const items = [
    {poly: [[x, y], [x + s, y], [x + s, y + s], [x, y + s]], color, fill: true, ...(id ? {id} : {})},
    {poly: [[x, y + s], [x + s, y + s], [x + s + dx, y + s + dy], [x + dx, y + s + dy]], color, fill: true},
    {poly: [[x + s, y], [x + s + dx, y + dy], [x + s + dx, y + s + dy], [x + s, y + s]], color, fill: true}];
  for (let i = 1; i < grid; i++) {
    const f = i / grid, X = x + f * s, Y = y + f * s;
    items.push({seg: [[X, y], [X, y + s]], color}, {seg: [[x, Y], [x + s, Y]], color},
      {seg: [[X, y + s], [X + dx, y + s + dy]], color}, {seg: [[x + f * dx, y + s + f * dy], [x + s + f * dx, y + s + f * dy]], color},
      {seg: [[x + s, Y], [x + s + dx, Y + dy]], color}, {seg: [[x + s + f * dx, y + f * dy], [x + s + f * dx, y + s + f * dy]], color});
  }
  return items;
}

/** A 1 × 1 tile with a number in it, for the index-law pictures. */
const tile = (x, y, color, text = '$2$') => ({rect: [[x, y], 1, 1], color, fill: true, label: text});
const tiles = (xs, y, color, text) => xs.map(x => tile(x, y, color, text));

/** Bars for 2³ … 2⁻² (halving each time); bar i is centred at x = 1 + 1.6i, height = value × k. */
const BARS = [[3, 8, '8'], [2, 4, '4'], [1, 2, '2'], [0, 1, '1'], [-1, 0.5, '\\tfrac{1}{2}'], [-2, 0.25, '\\tfrac{1}{4}']];
const bars = (from, to, k) => BARS.slice(from, to).flatMap(([e, v, t], j) => {
  const i = from + j, cx = 1 + 1.6 * i, h = v * k;
  return [{rect: [[cx - 0.5, 0], 1, h], id: `b${i}`, color: 'blue', fill: true},
    {label: [cx, 0], text: `$2^{${e}}$`, anchor: 's'}, {label: [cx, h], text: `$${t}$`, anchor: 'n', color: 'yellow'}];
});
/** "÷ 2" labels in the gaps after bars from … to − 1. */
const halves = (from, to, y) => Array.from({length: to - from}, (_, j) => ({label: [1.8 + 1.6 * (from + j), y], text: '$\\div 2$', color: 'pink'}));

/** Place-value boxes for the standard-form scene: one digit per box from x = 0; `bright` digits in white. */
const digits = (str, bright) => [...str].flatMap((d, i) => [{rect: [[i, 0.4], 1, 1.2], color: 'muted'},
  {label: [i + 0.5, 1], text: `$\\huge ${d}$`, anchor: 'c', color: bright.includes(i) ? 'white' : 'muted'}]);
/** The decimal point's hops from x = from to x = to, numbered. */
const hops = (from, to) => Array.from({length: Math.abs(to - from)}, (_, i) => {
  const c = from + Math.sign(to - from) * (i + 0.5);
  return [{arc: [[c, 0.4], 0.5, 180, 360], color: 'yellow'}, {label: [c, -0.1], text: `$${i + 1}$`, anchor: 's', color: 'yellow'}];
}).flat();

export default {
  id: 'powers',
  title: 'Powers, roots and standard form',
  unit: 'number',
  tier: 'core',
  requires: ['operations'],
  syllabus: {'0580': ['C1.3', 'C1.7', 'C1.8', 'E1.3', 'E1.8'], '0607': ['C1.3', 'C1.7', 'C1.8', 'E1.3', 'E1.8']},
  summary: 'Work with squares, cubes and their roots, use the index laws (including zero and negative indices), and write very large and very small numbers in standard form.',

  // ---
  learn: {
    intro: 'Powers are a shorthand for repeated multiplication, and they let you write enormous and tiny numbers neatly: the Sun is about $1.5 \\times 10^8$ km away, and a red blood cell is about $8 \\times 10^{-6}$ m across. Scientists, engineers and your calculator all use this notation.',
    sections: [
      {
        title: 'Squares, cubes and their roots',
        body: [
          '$5^2$ ("five squared") means $5 \\times 5 = 25$: the area of a square with side $5$. $2^3$ ("two cubed") means $2 \\times 2 \\times 2 = 8$: the volume of a cube with edge $2$. The small raised number is the **index** (or power). It counts how many copies of the number are multiplied together.',
          'A **square root** undoes squaring: $\\sqrt{49} = 7$ because $7^2 = 49$. Both $7^2$ and $(-7)^2$ make $49$, but the sign $\\sqrt{\\;}$ always means the positive root.',
          'A **cube root** undoes cubing: $\\sqrt[3]{125} = 5$ because $5^3 = 125$. Cube roots of negative numbers exist too: $(-2)^3 = -8$, so $\\sqrt[3]{-8} = -2$.',
          'Learn the squares from $1^2$ to $15^2$, and the cubes $1^3$ to $5^3$ and $10^3 = 1000$, by heart. For other powers and roots, such as $1.5^3$ or $\\sqrt[4]{81}$ (the number whose fourth power is $81$), use the power and root keys on your calculator.'
        ],
        tip: 'Squaring is not doubling: $5^2 = 25$, not $10$. Say "five times five" in your head.'
      },
      {
        title: 'The index laws',
        body: [
          'Write the powers out and count. $2^3 \\times 2^4 = (2 \\times 2 \\times 2) \\times (2 \\times 2 \\times 2 \\times 2) = 2^7$: three twos and four more twos make seven twos. To multiply powers of the **same number**, add the indices.',
          'Dividing cancels: $2^5 \\div 2^2 = \\dfrac{2 \\times 2 \\times 2 \\times 2 \\times 2}{2 \\times 2} = 2^3$. Two of the five twos cancel, so subtract the indices.',
          'A power of a power multiplies: $(2^3)^2 = 2^3 \\times 2^3 = 2^6$, two lots of three twos.',
          'The laws only work when the base is the same. $2^3 \\times 5^2$ cannot be written as one power: work out each part instead, $8 \\times 25 = 200$.'
        ],
        formula: 'a^m \\times a^n = a^{m+n} \\qquad a^m \\div a^n = a^{m-n} \\qquad (a^m)^n = a^{mn}',
        tip: 'The base stays the same: $3^4 \\times 3^2 = 3^6$, not $9^6$. Only the indices change.'
      },
      {
        title: 'Zero and negative indices',
        body: [
          'Follow the pattern down: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Each time the index goes down by $1$, the value halves. Keep going: $2^0 = 1$, $2^{-1} = \\frac{1}{2}$, $2^{-2} = \\frac{1}{4}$.',
          'The division law agrees: $5^3 \\div 5^3 = 5^{3 - 3} = 5^0$, and anything divided by itself is $1$. So any non-zero number to the power $0$ is $1$.',
          'A negative index means "one over": $a^{-n} = \\dfrac{1}{a^n}$. So $7^{-2} = \\dfrac{1}{7^2} = \\dfrac{1}{49}$. A negative index gives a small positive number, **not** a negative number.'
        ],
        formula: 'a^0 = 1 \\qquad a^{-n} = \\frac{1}{a^n}',
        tip: 'With several powers of the same number, combine the indices first and evaluate last: $2^{-3} \\times 2^4 = 2^1 = 2$.'
      },
      {
        title: 'Standard form',
        body: [
          'A number in **standard form** is written $A \\times 10^n$, where $1 \\le A < 10$ and $n$ is a whole number (positive, negative or zero). For example, $680\\,000 = 6.8 \\times 10^5$ and $0.00072 = 7.2 \\times 10^{-4}$.',
          'To convert, put the decimal point just after the first non-zero digit to get $A$, and count how many places the point moved. A big number (the point moves left) has a positive power; a number between $0$ and $1$ (the point moves right) has a negative power.',
          'To compare numbers in standard form, compare the powers first: $3 \\times 10^5$ is bigger than $9 \\times 10^4$, because $10^5$ is ten times $10^4$.',
          'To multiply or divide, work with the $A$ numbers and the powers of ten separately (using the index laws), then make sure $A$ is from $1$ up to $10$: $(4 \\times 10^5) \\times (7 \\times 10^3) = 28 \\times 10^8 = 2.8 \\times 10^9$.',
          'To add or subtract, the powers must match. Write both as ordinary numbers (or rewrite one with the other\'s power), then convert back: $3.6 \\times 10^5 + 8 \\times 10^4 = 360\\,000 + 80\\,000 = 4.4 \\times 10^5$.'
        ],
        formula: 'A \\times 10^n, \\quad 1 \\le A < 10, \\quad n \\text{ a whole number}',
        tip: 'Sense check the power: numbers bigger than $10$ have a positive power, and numbers between $0$ and $1$ have a negative power. If $A$ is made $10$ times smaller, the power goes up by $1$.'
      }
    ],
    keyFacts: [
      {label: 'Multiplying powers of the same number', tex: 'a^m \\times a^n = a^{m+n}'},
      {label: 'Dividing powers of the same number', tex: 'a^m \\div a^n = a^{m-n}'},
      {label: 'A power of a power', tex: '(a^m)^n = a^{mn}'},
      {label: 'Zero and negative indices', tex: 'a^0 = 1, \\qquad a^{-n} = \\dfrac{1}{a^n}'},
      {label: 'Standard form', tex: 'A \\times 10^n \\text{ with } 1 \\le A < 10 \\text{ and } n \\text{ a whole number}'},
      {label: 'Cubes to know', tex: '1^3 = 1,\\ 2^3 = 8,\\ 3^3 = 27,\\ 4^3 = 64,\\ 5^3 = 125,\\ 10^3 = 1000'}
    ]
  },

  // ---
  examples: [
    {
      title: 'Squares, cubes and roots',
      level: 1,
      question: 'Work out $\\sqrt{169} + 2^5 - \\sqrt[3]{64}$.',
      steps: [
        {text: 'Work out each power or root on its own first: powers and roots come before adding and subtracting. $13^2 = 169$ is one to know by heart.', tex: '\\sqrt{169} = 13'},
        {text: 'The index $5$ means five twos multiplied together, not $2 \\times 5$.', tex: '2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2 = 32'},
        {text: 'Which number cubed makes $64$? Since $4 \\times 4 \\times 4 = 64$, it is $4$.', tex: '\\sqrt[3]{64} = 4'},
        {text: 'Now add and subtract from left to right.', tex: '13 + 32 - 4 = 41'}
      ],
      answer: '$41$'
    },
    {
      title: 'Using the index laws',
      level: 2,
      question: 'Find the value of (a) $2^{-3} \\times 2^4$ (b) $(2^3)^2$ (c) $2^3 \\div 2^4$.',
      steps: [
        {text: '(a) Same base, multiplying: add the indices. It is quicker than working out $\\frac{1}{8} \\times 16$, and gives the same answer.', tex: '2^{-3} \\times 2^4 = 2^{-3 + 4} = 2^1 = 2'},
        {text: '(b) A power of a power is two lots of $2^3$ multiplied, so multiply the indices.', tex: '(2^3)^2 = 2^{3 \\times 2} = 2^6 = 64'},
        {text: '(c) Same base, dividing: subtract the indices. The answer has a negative index, which means "one over".', tex: '2^3 \\div 2^4 = 2^{3 - 4} = 2^{-1} = \\frac{1}{2}'},
        {text: 'Check (c) another way: $8 \\div 16 = \\frac{1}{2}$, so the laws agree with the arithmetic.'}
      ],
      answer: '(a) $2$ (b) $64$ (c) $\\frac{1}{2}$'
    },
    {
      title: 'Exam-style: counting atoms',
      level: 3,
      question: 'One atom of gold has a mass of $3.27 \\times 10^{-22}$ g. A gold ring has a mass of $4.5$ g. How many gold atoms are in the ring? Give your answer in standard form, correct to 3 significant figures.',
      steps: [
        {text: 'Number of atoms = total mass ÷ mass of one atom, so this is a division.', tex: '\\frac{4.5}{3.27 \\times 10^{-22}}'},
        {text: 'On a calculator, enter $3.27 \\times 10^{-22}$ with the $\\times 10^x$ key (or in brackets), so that you divide by the whole of it.', tex: '= 1.3761\\ldots \\times 10^{22}'},
        {text: 'By hand you would see why the power is positive: $\\frac{4.5}{3.27} = 1.376\\ldots$ and dividing by $10^{-22}$ is the same as multiplying by $10^{22}$.', tex: '\\frac{4.5}{3.27} \\times 10^{0 - (-22)} = 1.376\\ldots \\times 10^{22}'},
        {text: 'Round only at the end. $1.38$ is between $1$ and $10$, so this is in standard form.', tex: '\\approx 1.38 \\times 10^{22}'},
        {text: 'Sense check: atoms are tiny, so even a small ring holds an enormous number of them.'}
      ],
      answer: '$1.38 \\times 10^{22}$ atoms (3 s.f.)'
    }
  ],

  // ---
  mistakes: [
    {
      wrong: 'Multiplying by the index: $5^2 = 10$ or $2^3 = 6$.',
      right: '$5^2 = 5 \\times 5 = 25$ and $2^3 = 2 \\times 2 \\times 2 = 8$.',
      why: 'The index counts how many copies of the number are **multiplied** together; it is not something to multiply by. The slip survives because it works by luck for $2^2$: $2 \\times 2 = 4 = 2^2$.'
    },
    {
      wrong: 'Thinking a negative index makes a negative number: $7^{-2} = -49$.',
      right: '$7^{-2} = \\dfrac{1}{7^2} = \\dfrac{1}{49}$.',
      why: 'Down the pattern $7^1 = 7$, $7^0 = 1$, $7^{-1} = \\frac{1}{7}$ you divide by $7$ each time, so you never get below zero. A negative index gives a small positive number.'
    },
    {
      wrong: 'Leaving a final answer like $28 \\times 10^8$ or $0.5 \\times 10^3$.',
      right: '$28 \\times 10^8 = 2.8 \\times 10^9$ and $0.5 \\times 10^3 = 5 \\times 10^2$.',
      why: 'These have the right value but are not in standard form, because $A$ must satisfy $1 \\le A < 10$. When $A$ is divided by $10$, the power of ten goes **up** by $1$ to keep the value the same (and the other way round).'
    }
  ],

  // ---
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Write down the value of $\\sqrt{169}$.',
      answer: {type: 'number', value: 13},
      hint: 'Which whole number multiplied by itself gives $169$? It is a little more than $12$, because $12^2 = 144$.',
      solution: ['$13 \\times 13 = 169$', 'So $\\sqrt{169} = 13$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Work out $5^2 \\times \\sqrt[3]{8}$.',
      answer: {type: 'number', value: 50},
      hint: 'Work out each part first. $5^2$ means $5 \\times 5$; for $\\sqrt[3]{8}$, which number cubed makes $8$?',
      solution: ['$5^2 = 5 \\times 5 = 25$', '$\\sqrt[3]{8} = 2$, because $2 \\times 2 \\times 2 = 8$', '$25 \\times 2 = 50$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'What is the value of $2^5$?',
      answer: {type: 'mcq', choices: ['$32$', '$10$', '$25$', '$7$'], correct: 0,
        why: {1: '$2^5$ is not $2 \\times 5$. The index $5$ says how many $2$s are multiplied: $2 \\times 2 \\times 2 \\times 2 \\times 2$.',
          2: 'That is $5^2 = 5 \\times 5$. In $2^5$ the base is $2$ and the index is $5$.',
          3: 'Indices count multiplications; you do not add the numbers. $2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2$.'}},
      hint: 'Write $2^5$ out as a multiplication. How many $2$s are there?',
      solution: ['$2^5 = 2 \\times 2 \\times 2 \\times 2 \\times 2$', '$= 4 \\times 2 \\times 2 \\times 2 = 8 \\times 2 \\times 2 = 32$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Write $45\\,000$ in standard form.',
      answer: {type: 'number', value: 45000, form: 'standard'},
      hint: 'Put the decimal point after the first digit, to make a number between $1$ and $10$. How many places did the point move?',
      solution: ['$4.5$ is between $1$ and $10$.', 'From $45\\,000$ to $4.5$ the decimal point moves $4$ places left, which divides by $10^4$. Multiply by $10^4$ to keep the value the same.', '$45\\,000 = 4.5 \\times 10^4$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write $3.07 \\times 10^{-3}$ as an ordinary number.',
      answer: {type: 'number', value: 0.00307, form: 'decimal'},
      hint: 'Multiplying by $10^{-3}$ is the same as dividing by $1000$. Which way does the decimal point move?',
      solution: ['$10^{-3} = \\dfrac{1}{1000}$, so divide $3.07$ by $1000$: the point moves $3$ places left.', '$3.07 \\times 10^{-3} = 0.00307$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Which of these numbers is written in standard form?',
      answer: {type: 'mcq', choices: ['$6.1 \\times 10^{-5}$', '$61 \\times 10^{4}$', '$0.61 \\times 10^{6}$', '$6.1 \\times 1000$'], correct: 0,
        why: {1: 'The first number must be at least $1$ and less than $10$, and $61$ is too big. In standard form it is $6.1 \\times 10^5$.',
          2: 'The first number must be at least $1$, and $0.61$ is too small. In standard form it is $6.1 \\times 10^5$.',
          3: 'Standard form writes the power of ten with an index: $6.1 \\times 1000$ should be $6.1 \\times 10^3$.'}},
      hint: 'Check two things: is the first number from $1$ up to (but not including) $10$, and is it multiplied by a power of ten written as $10^n$?',
      solution: ['Standard form is $A \\times 10^n$ with $1 \\le A < 10$ and $n$ a whole number, which may be negative.', 'Only $6.1 \\times 10^{-5}$ fits: $61$ and $0.61$ are outside $1 \\le A < 10$, and $1000$ is not written as a power of ten.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the value of $7^{-2}$.',
      answer: {type: 'number', value: 1 / 49, exact: '1/49'},
      hint: 'A negative index means "one over" the positive power. It does not make the answer negative.',
      solution: ['$7^{-2} = \\dfrac{1}{7^2}$', '$= \\dfrac{1}{49}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find the value of $2^{-3} \\times 2^4$.',
      answer: {type: 'number', value: 2},
      hint: 'The bases are the same, so combine the indices before you work anything out.',
      solution: ['Multiplying powers of $2$: add the indices, $-3 + 4 = 1$.', '$2^{-3} \\times 2^4 = 2^1 = 2$', 'Check: $\\frac{1}{8} \\times 16 = 2$ $\\checkmark$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the value of $2^3 \\div 2^4$. Give your answer as a fraction.',
      answer: {type: 'number', value: 0.5, exact: '1/2'},
      hint: 'Dividing powers of the same number: subtract the indices. Then think about what a negative index means.',
      solution: ['$2^3 \\div 2^4 = 2^{3 - 4} = 2^{-1}$', '$2^{-1} = \\dfrac{1}{2}$', 'Check: $8 \\div 16 = \\dfrac{1}{2}$ $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$(3^2)^4 = 3^n$. Find the value of $n$.',
      answer: {type: 'number', value: 8},
      hint: '$(3^2)^4$ means four lots of $3^2$ multiplied together. How many threes is that?',
      solution: ['$(3^2)^4 = 3^2 \\times 3^2 \\times 3^2 \\times 3^2$', 'Add the indices: $2 + 2 + 2 + 2 = 8$, which is $2 \\times 4$.', 'So $n = 8$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Simplify $5^7 \\div 5^3$, leaving your answer in index form.',
      answer: {type: 'mcq', choices: ['$5^4$', '$5^{10}$', '$1^4$', '$5^{21}$'], correct: 0,
        why: {1: 'You added the indices. When dividing, subtract them: $7 - 3 = 4$.',
          2: 'The base stays $5$: do not divide the $5$s. Only the indices change.',
          3: 'You multiplied the indices. That is the rule for a power of a power, like $(5^7)^3$.'}},
      hint: 'Write $5^7$ over $5^3$ and cancel. How many $5$s are left on top?',
      solution: ['$5^7 \\div 5^3 = \\dfrac{5 \\times 5 \\times 5 \\times 5 \\times 5 \\times 5 \\times 5}{5 \\times 5 \\times 5}$', 'Three $5$s cancel, leaving four: $5^{7 - 3} = 5^4$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Write $0.000052$ in standard form.',
      answer: {type: 'number', value: 0.000052, form: 'standard'},
      hint: 'Put the decimal point just after the first non-zero digit. Is the number bigger or smaller than $1$, and what does that tell you about the power?',
      solution: ['$A = 5.2$, which is between $1$ and $10$.', 'From $0.000052$ to $5.2$ the decimal point moves $5$ places right, which multiplies by $10^5$.', 'To keep the value the same, multiply by $10^{-5}$: $0.000052 = 5.2 \\times 10^{-5}$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Calculate $(4 \\times 10^5) \\times (7 \\times 10^3)$. Give your answer in standard form.',
      answer: {type: 'number', value: 2.8e9, form: 'standard'},
      hint: 'Multiply the numbers, and multiply the powers of ten using an index law. Is the first number still less than $10$?',
      solution: ['$4 \\times 7 = 28$ and $10^5 \\times 10^3 = 10^{5 + 3} = 10^8$', 'That gives $28 \\times 10^8$, but $28$ is not between $1$ and $10$.', '$28 \\times 10^8 = 2.8 \\times 10 \\times 10^8 = 2.8 \\times 10^9$']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'Which is larger, $4.2 \\times 10^{-3}$ or $9.5 \\times 10^{-4}$?',
      answer: {type: 'mcq', choices: ['$4.2 \\times 10^{-3}$', '$9.5 \\times 10^{-4}$', 'They are equal'], correct: 0,
        why: {1: 'Compare the powers first: $10^{-3} = 0.001$ is ten times bigger than $10^{-4} = 0.0001$. As ordinary numbers they are $0.0042$ and $0.00095$.',
          2: 'Write them as ordinary numbers: $0.0042$ and $0.00095$. They are not equal.'}},
      hint: 'Write both as ordinary numbers, or compare the powers of ten before you look at the first numbers.',
      solution: ['$4.2 \\times 10^{-3} = 0.0042$ and $9.5 \\times 10^{-4} = 0.00095$.', '$0.0042 > 0.00095$, so $4.2 \\times 10^{-3}$ is larger. The power $-3$ is bigger than $-4$, and that decides it.']
    },
    {
      id: 'q15', level: 2, calc: false,
      prompt: 'Calculate $3.6 \\times 10^5 + 8 \\times 10^4$. Give your answer in standard form.',
      answer: {type: 'number', value: 440000, form: 'standard'},
      hint: 'You cannot add the $3.6$ and the $8$ directly, because the powers of ten are different. Write both numbers out in full first.',
      solution: ['$3.6 \\times 10^5 = 360\\,000$ and $8 \\times 10^4 = 80\\,000$', '$360\\,000 + 80\\,000 = 440\\,000$', '$440\\,000 = 4.4 \\times 10^5$']
    },
    {
      id: 'q16', level: 2, calc: true,
      prompt: 'Use a calculator to work out $1.5^3 + \\sqrt[4]{81}$.',
      answer: {type: 'number', value: 6.375},
      hint: 'Use the power key for $1.5^3$. For $\\sqrt[4]{81}$, use the root key $\\sqrt[x]{\\square}$ on your calculator, or think: which number multiplied by itself four times gives $81$?',
      solution: ['$1.5^3 = 1.5 \\times 1.5 \\times 1.5 = 3.375$', '$\\sqrt[4]{81} = 3$, because $3 \\times 3 \\times 3 \\times 3 = 81$', '$3.375 + 3 = 6.375$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the value of $\\dfrac{5^4 \\times 5^{-1}}{5^5}$. Give your answer as a fraction.',
      answer: {type: 'number', value: 0.04, exact: '1/25'},
      hint: 'Simplify the top first (multiplying: add the indices), then divide by the bottom (subtract the indices).',
      solution: ['Top: $5^4 \\times 5^{-1} = 5^{4 + (-1)} = 5^3$', 'Divide: $5^3 \\div 5^5 = 5^{3 - 5} = 5^{-2}$', '$5^{-2} = \\dfrac{1}{5^2} = \\dfrac{1}{25}$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A cube has a volume of $125$ cm³. Find its total surface area.',
      figure: {view: [-2.2, 6.6, -1, 4.5], equal: true, items: [...cube(0, 0, 3), {label: [1.5, 0], text: 'volume $125$ cm³', anchor: 's'}]},
      answer: {type: 'number', value: 150, unit: 'cm²'},
      hint: 'Find the length of one edge first: which number cubed gives $125$? Then remember that a cube has $6$ square faces.',
      solution: ['Edge $= \\sqrt[3]{125} = 5$ cm, because $5^3 = 125$.', 'Each face is a square of area $5^2 = 25$ cm².', 'Surface area $= 6 \\times 25 = 150$ cm²']
    },
    {
      id: 'q19', level: 3, calc: true,
      prompt: 'One grain of sand has a mass of $6.7 \\times 10^{-4}$ g. A jar holds $1.2 \\times 10^6$ grains of sand. Find the total mass of the sand in the jar, in grams. Give your answer in standard form.',
      answer: {type: 'number', value: 804, form: 'standard', unit: 'g'},
      hint: 'Total mass = number of grains × mass of one grain. Multiply the numbers, and add the indices of the powers of ten.',
      solution: ['$(6.7 \\times 10^{-4}) \\times (1.2 \\times 10^6)$', '$6.7 \\times 1.2 = 8.04$ and $10^{-4} \\times 10^{6} = 10^{-4 + 6} = 10^2$', 'Total mass $= 8.04 \\times 10^2$ g, which is $804$ g.']
    },
    {
      id: 'q20', level: 3, calc: true,
      prompt: 'The population of Malaysia is about $3.4 \\times 10^7$ and its area is about $3.3 \\times 10^5$ km². Work out the average number of people per km². Give your answer correct to the nearest whole number.',
      answer: {type: 'number', value: 3.4e7 / 3.3e5, dp: 0},
      hint: 'People per km² means divide the population by the area. Divide the numbers and subtract the indices, or enter both in standard form on your calculator.',
      solution: ['$\\dfrac{3.4 \\times 10^7}{3.3 \\times 10^5} = \\dfrac{3.4}{3.3} \\times 10^{7 - 5}$', '$= 1.0303\\ldots \\times 10^2 = 103.03\\ldots$', 'About $103$ people per km² (to the nearest whole number).']
    },
    {
      id: 'q21', level: 3, calc: true,
      prompt: 'Light travels $3 \\times 10^5$ km in one second, and there are about $3.15 \\times 10^7$ seconds in a year. A light-year is the distance light travels in one year. Find the length of a light-year in kilometres. Give your answer in standard form.',
      answer: {type: 'number', value: 9.45e12, form: 'standard', unit: 'km'},
      hint: 'Distance = speed × time. Multiply the numbers, and add the indices of the powers of ten.',
      solution: ['$(3 \\times 10^5) \\times (3.15 \\times 10^7)$', '$3 \\times 3.15 = 9.45$ and $10^5 \\times 10^7 = 10^{12}$', 'A light-year is about $9.45 \\times 10^{12}$ km.']
    }
  ],

  // ---
  generators: [
    {
      // Recall of squares (to 15²), cubes (1–5 and 10) and their roots, alone or combined as in 5² × ∛8
      id: 'g-roots', level: 1,
      make(r) {
        const kind = r.pick(['sqrt', 'sqrt', 'cbrt', 'square', 'cube', 'combo', 'combo', 'combo']);
        if (kind === 'sqrt') {
          const n = r.int(4, 15), s = n * n;
          return {level: 1, calc: false,
            prompt: `Write down the value of $\\sqrt{${s}}$.`,
            answer: {type: 'number', value: n},
            hint: `Which whole number multiplied by itself gives $${s}$?`,
            solution: [`$${n} \\times ${n} = ${s}$`, `So $\\sqrt{${s}} = ${n}$.`]};
        }
        if (kind === 'cbrt') {
          const m = r.pick([2, 3, 4, 5, 10, -2, -3, -4, -5]), c = tex.num(m ** 3);
          return {level: 1, calc: false,
            prompt: `Write down the value of $\\sqrt[3]{${c}}$.`,
            answer: {type: 'number', value: m},
            hint: `Which number, multiplied by itself three times, gives $${c}$?${m < 0 ? ' Think about the sign: a negative number cubed is negative.' : ''}`,
            solution: [`$${par(m)} \\times ${par(m)} \\times ${par(m)} = ${c}$`, `So $\\sqrt[3]{${c}} = ${m}$.`]};
        }
        if (kind === 'square') {
          const n = r.int(4, 15), neg = n < 11 || r.chance(0.3), b = neg ? `(-${n})` : `${n}`;
          return {level: 1, calc: false,
            prompt: `Work out $${b}^2$.`,
            answer: {type: 'number', value: n * n},
            hint: `$${b}^2$ means $${b} \\times ${b}$, not $${b} \\times 2$.${neg ? ' What is a negative times a negative?' : ''}`,
            solution: [`$${b}^2 = ${b} \\times ${b} = ${n * n}$`, ...(neg ? ['A negative times a negative is positive.'] : [])]};
        }
        if (kind === 'cube') {
          const m = r.pick([2, 3, 4, 5, 10, -2, -3, -4]);
          return {level: 1, calc: false,
            prompt: `Work out $${par(m)}^3$.`,
            answer: {type: 'number', value: m ** 3},
            hint: `Multiply three copies of $${tex.num(m)}$ together.${m < 0 ? ' Two negatives make a positive; three make a negative.' : ''}`,
            solution: [`$${par(m)}^3 = ${par(m)} \\times ${par(m)} \\times ${par(m)}$`, `$= ${tex.num(m * m)} \\times ${par(m)} = ${tex.num(m ** 3)}$`]};
        }
        const f = r.pick([0, 1, 2]);
        if (f === 0) {
          const a = r.int(2, 9), b = r.int(2, 5);
          return {level: 1, calc: false,
            prompt: `Work out $${a}^2 \\times \\sqrt[3]{${b ** 3}}$.`,
            answer: {type: 'number', value: a * a * b},
            hint: 'Work out the square and the cube root separately, then multiply.',
            solution: [`$${a}^2 = ${a} \\times ${a} = ${a * a}$`, `$\\sqrt[3]{${b ** 3}} = ${b}$, because $${b}^3 = ${b ** 3}$`, `$${a * a} \\times ${b} = ${a * a * b}$`]};
        }
        if (f === 1) {
          const a = r.int(6, 15), b = r.int(2, 5);
          return {level: 1, calc: false,
            prompt: `Work out $\\sqrt{${a * a}} + ${b}^3$.`,
            answer: {type: 'number', value: a + b ** 3},
            hint: 'Work out the square root and the cube separately, then add.',
            solution: [`$\\sqrt{${a * a}} = ${a}$, because $${a}^2 = ${a * a}$`, `$${b}^3 = ${b} \\times ${b} \\times ${b} = ${b ** 3}$`, `$${a} + ${b ** 3} = ${a + b ** 3}$`]};
        }
        const b = r.int(2, 5);
        let a = r.int(2, 12);
        if (a === b ** 3) a++;
        return {level: 1, calc: false,
          prompt: `Work out $${b}^3 - \\sqrt{${a * a}}$.`,
          answer: {type: 'number', value: b ** 3 - a},
          hint: 'Work out the cube and the square root separately, then subtract.',
          solution: [`$${b}^3 = ${b} \\times ${b} \\times ${b} = ${b ** 3}$`, `$\\sqrt{${a * a}} = ${a}$, because $${a}^2 = ${a * a}$`, `$${b ** 3} - ${a} = ${tex.num(b ** 3 - a)}$`]};
      }
    },
    {
      // Converting into and out of standard form, big numbers and small ones
      id: 'g-convert', level: 1,
      make(r) {
        const small = r.chance(0.5), back = r.chance(0.4), sig = r.pick([2, 2, 3]);
        let k = sig === 2 ? r.int(11, 99) : r.int(101, 999);
        if (k % 10 === 0) k++;
        const A = k / 10 ** (sig - 1), n = small ? -r.int(1, 6) : r.int(3, 9);
        const v = Number(`${A}e${n}`), V = tex.num(v), S = sfTex(A, n);
        if (back) {
          return {level: 1, calc: false,
            prompt: `Write $${S}$ as an ordinary number.`,
            answer: {type: 'number', value: v, form: 'decimal'},
            hint: n > 0 ? `Multiplying by $10^{${n}}$ moves the decimal point $${n}$ places to the right.` : `Multiplying by $10^{${n}}$ is the same as dividing by $${tex.num(10 ** -n)}$. Which way does the decimal point move?`,
            solution: [n > 0 ? `$10^{${n}} = ${tex.num(10 ** n)}$, so move the decimal point $${n}$ places right, filling the gaps with zeros.`
              : `$10^{${n}} = \\dfrac{1}{${tex.num(10 ** -n)}}$, so move the decimal point $${-n}$ place${n === -1 ? '' : 's'} left.`, `$${S} = ${V}$`]};
        }
        return {level: 1, calc: false,
          prompt: `Write $${V}$ in standard form.`,
          answer: {type: 'number', value: v, form: 'standard'},
          hint: small ? 'Put the decimal point just after the first non-zero digit and count how many places it moves. Is the number bigger or smaller than $1$?'
            : 'Put the decimal point after the first digit, to make a number between $1$ and $10$. How many places does it move?',
          solution: [`$${tex.num(A)}$ is between $1$ and $10$.`,
            `From $${V}$ to $${tex.num(A)}$ the decimal point moves $${Math.abs(n)}$ place${Math.abs(n) === 1 ? '' : 's'} ${n > 0 ? 'left' : 'right'}, so the power of ten is $${n}$.`,
            `$${V} = ${S}$`]};
      }
    },
    {
      // One index law at a time (multiply, divide, power of a power), with zero and negative indices
      id: 'g-index', level: 2,
      make(r) {
        const b = r.pick([2, 2, 3, 3, 5, 10]), [lo, hi] = RANGE[b];
        const law = r.pick(['mul', 'mul', 'div', 'div', 'pow']);
        let e, lhs, work, hint;
        if (law === 'mul') {
          e = r.int(lo, hi);
          let m = r.int(-4, 7);
          while ([0, 1].includes(m) || [0, 1].includes(e - m)) m = r.int(-4, 7);
          lhs = `${b}^{${m}} \\times ${b}^{${e - m}}`;
          work = `Same base, multiplying: add the indices, $${m} + ${par(e - m)} = ${e}$.`;
          hint = 'The base is the same, so add the indices first. Take care with the negative signs.';
        } else if (law === 'div') {
          e = r.int(lo, hi);
          let n, m;
          do { n = r.chance(0.25) ? -r.int(1, 3) : r.int(2, 7); m = e + n; } while ([0, 1].includes(m));
          lhs = `${b}^{${m}} \\div ${b}^{${n}}`;
          work = `Same base, dividing: subtract the indices, $${m} - ${par(n)} = ${e}$.`;
          hint = 'The base is the same, so subtract the indices: the first index minus the second.';
        } else {
          let p, q;
          do { p = r.pick([-2, -1, 2, 3, 4]); q = r.pick([2, 3]); e = p * q; } while (e < lo || e > hi);
          lhs = `(${b}^{${p}})^{${q}}`;
          work = `A power of a power: multiply the indices, $${tex.num(p)} \\times ${q} = ${e}$.`;
          hint = `$${lhs}$ means $${q}$ lots of $${b}^{${p}}$ multiplied together, so multiply the indices.`;
        }
        if (r.chance(0.35)) {
          return {level: 2, calc: false,
            prompt: `$${lhs} = ${b}^n$. Find the value of $n$.`,
            answer: {type: 'number', value: e},
            hint,
            solution: [work, `So $${lhs} = ${b}^{${e}}$ and $n = ${e}$.`]};
        }
        return {level: 2, calc: false,
          prompt: `Find the value of $${lhs}$.${e < 0 ? ' Give your answer as a fraction.' : ''}`,
          answer: valAns(b, e),
          hint: `${hint} Then work out the value.`,
          solution: [work, `$${lhs} = ${b}^{${e}}$`, evalLine(b, e)]};
      }
    },
    {
      // Multiplying and dividing in standard form, tidying A back into 1 ≤ A < 10
      id: 'g-sf-muldiv', level: 2,
      make(r) {
        const mul = r.chance(0.6), exps = [-6, -5, -4, -3, -2, 2, 3, 4, 5, 6, 7, 8];
        let A, B, C, m, n, s, a, k;
        do {                                                   // re-pick until the answer's power is not 0 or 1
          m = r.pick(exps); n = r.pick(exps);
          if (mul) {
            A = r.pick([1.2, 1.5, 2, 2.5, 3, 3.5, 4, 5, 6, 7, 8, 9]);
            B = r.pick([2, 3, 4, 5, 6, 7, 8, 9, 1.5, 2.5]);
            C = roundTo(A * B, 6);
          } else {
            do {
              B = r.pick([2, 3, 4, 5, 6, 8, 1.5, 2.5]);
              C = r.pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 1.2, 1.5, 2, 2.5, 3, 4]);
              A = roundTo(C * B, 6);
            } while (A < 1 || A >= 10 || !Number.isInteger(roundTo(A * 100, 6)));
          }
          s = mul ? m + n : m - n;
          [a, k] = C >= 10 ? [roundTo(C / 10, 6), s + 1] : C < 1 ? [roundTo(C * 10, 6), s - 1] : [C, s];
        } while ([0, 1].includes(k) || [0, 1].includes(s));
        const op = mul ? '\\times' : '\\div';
        return {level: 2, calc: false,
          prompt: `Calculate $(${sfTex(A, m)}) ${op} (${sfTex(B, n)})$. Give your answer in standard form.`,
          answer: {type: 'number', value: Number(`${a}e${k}`), form: 'standard'},
          hint: 'Work with the numbers and the powers of ten separately, using an index law for the powers. Then check that the first number is from $1$ up to $10$.',
          solution: [
            mul ? `Numbers: $${tex.num(A)} \\times ${tex.num(B)} = ${tex.num(C)}$. Powers: $10^{${m}} \\times 10^{${n}} = 10^{${m} + ${par(n)}} = 10^{${s}}$.`
              : `Numbers: $${tex.num(A)} \\div ${tex.num(B)} = ${tex.num(C)}$. Powers: $10^{${m}} \\div 10^{${n}} = 10^{${m} - ${par(n)}} = 10^{${s}}$.`,
            C >= 10 ? `$${sfTex(C, s)}$ is not in standard form, because $${tex.num(C)} \\ge 10$. Since $${tex.num(C)} = ${tex.num(a)} \\times 10$, the power goes up by $1$: $${sfTex(a, k)}$.`
              : C < 1 ? `$${sfTex(C, s)}$ is not in standard form, because $${tex.num(C)} < 1$. Since $${tex.num(C)} = ${tex.num(a)} \\times 10^{-1}$, the power goes down by $1$: $${sfTex(a, k)}$.`
                : `So the answer is $${sfTex(C, s)}$, and $${tex.num(C)}$ is between $1$ and $10$.`]};
      }
    },
    {
      // Adding and subtracting in standard form when the powers of ten differ
      id: 'g-sf-add', level: 2,
      make(r) {
        const big = r.chance(0.7), d = r.pick([1, 1, 2]), m = big ? r.int(2 + d, 8) : -r.int(2, 5), kk = m - d;
        let a10 = r.int(11, 99);
        if (a10 % 10 === 0) a10++;
        let b10 = r.chance(0.3) ? r.int(2, 9) * 10 : r.int(11, 99);
        if (b10 % 10 === 0 && b10 > 90) b10 = 95;
        const minus = r.chance(0.4), A = a10 / 10, B = b10 / 10, sign = minus ? '-' : '+';
        const value = Number(`${minus ? a10 * 10 ** d - b10 : a10 * 10 ** d + b10}e${kk - 1}`);
        const Bm = roundTo(B / 10 ** d, 6), raw = roundTo(minus ? A - Bm : A + Bm, 6), [a, k] = toSF(value);
        const swap = !minus && r.chance(0.3);
        const expr = swap ? `${sfTex(B, kk)} + ${sfTex(A, m)}` : `${sfTex(A, m)} ${sign} ${sfTex(B, kk)}`;
        const lines = [`The powers of ten are different, so rewrite $${sfTex(B, kk)}$ with the power $10^{${m}}$: it is $${sfTex(Bm, m)}$.`,
          `$${tex.num(A)} ${sign} ${tex.num(Bm)} = ${tex.num(raw)}$, so the ${minus ? 'difference' : 'total'} is $${sfTex(raw, m)}$.`];
        if (raw >= 10 || raw < 1) lines.push(`$${tex.num(raw)}$ is not between $1$ and $10$, so tidy it: $${sfTex(raw, m)} = ${sfTex(a, k)}$.`);
        if (big) lines.push(`Check with ordinary numbers: $${tex.num(Number(`${A}e${m}`))} ${sign} ${tex.num(Number(`${B}e${kk}`))} = ${tex.num(value)}$ $\\checkmark$`);
        return {level: 2, calc: false,
          prompt: `Calculate $${expr}$. Give your answer in standard form.`,
          answer: {type: 'number', value, form: 'standard'},
          hint: 'The powers of ten are different, so you cannot just add or subtract the first numbers. Write both numbers with the same power of ten, or write them out in full.',
          solution: lines};
      }
    },
    {
      // Standard form in context, with a calculator: mass of many grains, signal time, paper thickness, density
      id: 'g-sf-context', level: 3,
      make(r) {
        const kind = r.pick(['rice', 'signal', 'paper', 'density']);
        if (kind === 'rice') {
          // a bag (10^4 grains, answer in grams) or a warehouse (10^8 grains, answer in kilograms)
          const g = r.int(15, 30) / 10, c = r.pick([2, 3, 4, 5, 6, 8]), kg = r.chance(0.5), N = kg ? 8 : 4;
          const P = roundTo(g * c, 6), grams = Number(`${P}e${N - 2}`), v = kg ? grams / 1000 : grams;
          const [a, k] = toSF(v), where = kg ? 'A warehouse holds' : 'A bag holds', place = kg ? 'warehouse' : 'bag';
          return {level: 3, calc: true,
            prompt: `One grain of rice has a mass of $${sfTex(g, -2)}$ g. ${where} $${sfTex(c, N)}$ grains. Find the mass of the rice in the ${place}, in ${kg ? 'kilograms' : 'grams'}. Give your answer in standard form.`,
            answer: {type: 'number', value: roundTo(v, 9), form: 'standard', unit: kg ? 'kg' : 'g'},
            hint: `Total mass = number of grains × mass of one grain. Multiply the numbers and add the indices.${kg ? ' Then change grams to kilograms: there are $1000$ g in $1$ kg.' : ''}`,
            solution: [`$(${sfTex(c, N)}) \\times (${sfTex(g, -2)}) = ${tex.num(P)} \\times 10^{${N} + (-2)} = ${sfTex(P, N - 2)}$ g`,
              ...(kg ? [`In kilograms, divide by $1000 = 10^3$: $${sfTex(P, N - 2)} \\div 10^3 = ${sfTex(P, N - 5)}$ kg`] : []),
              P >= 10 ? `$${tex.num(P)} \\ge 10$, so tidy it: $${tex.num(P)} = ${tex.num(a)} \\times 10$ and the power goes up by $1$. The mass is $${sfTex(a, k)}$ ${kg ? 'kg' : 'g'}.`
                : `$${tex.num(P)}$ is between $1$ and $10$, so the mass is $${sfTex(a, k)}$ ${kg ? 'kg' : 'g'}.`]};
        }
        if (kind === 'signal') {
          let D = r.int(55, 99);
          if (D % 3 === 0) D++;
          const dist = D / 10, t = dist / 3 * 100;
          return {level: 3, calc: true,
            prompt: `On one day, Mars is $${sfTex(dist, 7)}$ km from the Earth. A radio signal travels at $3 \\times 10^5$ km per second. How long does a signal take to travel from the Earth to Mars? Give your answer in seconds, in standard form, correct to 3 significant figures.`,
            answer: {type: 'number', value: t, sf: 3, form: 'standard', unit: 's'},
            hint: 'Time = distance ÷ speed. Divide the numbers and subtract the indices of the powers of ten.',
            solution: [`Time $= \\dfrac{${sfTex(dist, 7)}}{3 \\times 10^5} = \\dfrac{${tex.num(dist)}}{3} \\times 10^{7 - 5}$`,
              `$= ${calc(dist / 3, 4)} \\times 10^2$ s`, `$\\approx ${Number((dist / 3).toPrecision(3)).toFixed(2)} \\times 10^2$ s (3 s.f.)`]};
        }
        if (kind === 'paper') {
          const N = r.pick([125, 200, 250, 400, 500, 800, 1000]), h = r.pick([1.2, 1.6, 2, 2.4, 3, 3.6, 4, 4.8, 5, 6, 8]);
          const t = roundTo(h / N, 9), [a, k] = toSF(t);
          return {level: 3, calc: true,
            prompt: `A pile of $${N}$ identical sheets of paper is $${tex.num(h)}$ cm high. Find the thickness of one sheet, in centimetres. Give your answer in standard form.`,
            answer: {type: 'number', value: t, form: 'standard', unit: 'cm'},
            hint: 'Share the height of the pile equally between the sheets. Then write the answer as $A \\times 10^n$ with $1 \\le A < 10$.',
            solution: [`$${tex.num(h)} \\div ${N} = ${tex.num(t)}$ cm`, `From $${tex.num(t)}$ to $${tex.num(a)}$ the decimal point moves $${-k}$ places right, so the power is $${k}$.`, `Thickness $= ${sfTex(a, k)}$ cm`]};
        }
        const P = r.int(12, 98) / 10;
        let S = r.int(11, 99) / 10;
        if (Number.isInteger(roundTo(P / S * 100, 6))) S = roundTo(S + 0.1, 1);
        const dens = P / S * 100;
        return {level: 3, calc: true,
          prompt: `An island has a population of $${sfTex(P, 6)}$ and an area of $${sfTex(S, 4)}$ km². Work out the population density (the average number of people per km²), correct to the nearest whole number.`,
          answer: {type: 'number', value: dens, dp: 0},
          hint: 'Population density = population ÷ area. Divide the numbers and subtract the indices, or enter both in standard form on your calculator.',
          solution: [`Density $= \\dfrac{${sfTex(P, 6)}}{${sfTex(S, 4)}} = \\dfrac{${tex.num(P)}}{${tex.num(S)}} \\times 10^{6 - 4}$`,
            `$= ${calc(P / S, 4)} \\times 10^2 = ${calc(dens, 2)}$`, `About $${Math.round(dens)}$ people per km² (to the nearest whole number).`]};
      }
    },
    {
      // Exam-style index work: two laws in a row, finding a missing index, rewriting the base, zero and negative powers
      id: 'g-index-exam', level: 3,
      make(r) {
        const kind = r.pick(['frac', 'frac', 'find', 'base', 'zero']);
        const b = r.pick([2, 3, 5, 10]), [lo, hi] = RANGE[b];
        if (kind === 'frac') {
          let p, q, s, e;
          do { e = r.int(lo, hi); p = r.int(2, 6); q = r.int(-3, 4); s = p + q - e; } while ([0, 1].includes(q) || s < 2 || s > 9);
          return {level: 3, calc: false,
            prompt: `Find the value of $\\dfrac{${b}^{${p}} \\times ${b}^{${q}}}{${b}^{${s}}}$.${e < 0 ? ' Give your answer as a fraction.' : ''}`,
            answer: valAns(b, e),
            hint: 'Simplify the top first by adding its indices. Then divide by the bottom: subtract its index.',
            solution: [`Top: $${b}^{${p}} \\times ${b}^{${q}} = ${b}^{${p} + ${par(q)}} = ${b}^{${p + q}}$`,
              `Divide: $${b}^{${p + q}} \\div ${b}^{${s}} = ${b}^{${p + q} - ${s}} = ${b}^{${e}}$`, evalLine(b, e)]};
        }
        if (kind === 'find') {
          const v = r.pick(['n', 'n', 'k', 'x']), mul = r.chance(0.5), p = r.int(2, 8);
          let t = r.int(-3, 9);
          while (t === p || t === 2 * p) t = r.int(-3, 9);
          const n = mul ? t - p : p - t;
          return {level: 3, calc: false,
            prompt: `$${b}^{${p}} ${mul ? '\\times' : '\\div'} ${b}^{${v}} = ${b}^{${t}}$. Find the value of $${v}$.`,
            answer: {type: 'number', value: n},
            hint: `${mul ? 'Multiplying' : 'Dividing'} powers of the same number ${mul ? 'adds' : 'subtracts'} the indices. Write an equation using just the indices.`,
            solution: mul ? [`Multiplying adds the indices, so $${p} + ${v} = ${t}$.`, `$${v} = ${t} - ${p} = ${n}$`]
              : [`Dividing subtracts the indices, so $${p} - ${v} = ${t}$.`, `$${v} = ${p} - ${par(t)} = ${n}$`]};
        }
        if (kind === 'base') {
          const POW = {2: [2, 3, 4, 5], 3: [2, 3, 4], 5: [2, 3], 10: [2, 3]};
          const j = r.pick(POW[b]), big = b ** j, p = r.int(2, 4), q = r.int(2, 5), mul = r.chance(0.6);
          const n = mul ? j * p + q : j * p - q;
          return {level: 3, calc: false,
            prompt: `$${tex.num(big)}^{${p}} ${mul ? '\\times' : '\\div'} ${b}^{${q}} = ${b}^n$. Find the value of $n$.`,
            answer: {type: 'number', value: n},
            hint: `The bases are different. Write $${tex.num(big)}$ as a power of $${b}$ first.`,
            solution: [`$${tex.num(big)} = ${b}^{${j}}$, so $${tex.num(big)}^{${p}} = (${b}^{${j}})^{${p}} = ${b}^{${j * p}}$.`,
              `$${b}^{${j * p}} ${mul ? '\\times' : '\\div'} ${b}^{${q}} = ${b}^{${j * p} ${mul ? '+' : '-'} ${q}} = ${b}^{${n}}$`, `So $n = ${n}$.`]};
        }
        const c = r.int(2, 9), d = r.int(2, 10), f = r.pick([0, 1, 2]);
        const [num, den, expr, steps] = f === 0 ? [d + 1, d, `${c}^0 + ${d}^{-1}`, [`$${c}^0 = 1$ and $${d}^{-1} = \\dfrac{1}{${d}}$`, `$1 + \\dfrac{1}{${d}} = \\dfrac{${d + 1}}{${d}}$`]]
          : f === 1 ? [d - 1, d, `${c}^0 - ${d}^{-1}`, [`$${c}^0 = 1$ and $${d}^{-1} = \\dfrac{1}{${d}}$`, `$1 - \\dfrac{1}{${d}} = \\dfrac{${d - 1}}{${d}}$`]]
            : [d + 1, d * d, `${d}^{-1} + ${d}^{-2}`, [`$${d}^{-1} = \\dfrac{1}{${d}} = \\dfrac{${d}}{${d * d}}$ and $${d}^{-2} = \\dfrac{1}{${d * d}}$`, `$\\dfrac{${d}}{${d * d}} + \\dfrac{1}{${d * d}} = \\dfrac{${d + 1}}{${d * d}}$`]];
        return {level: 3, calc: false,
          prompt: `Find the value of $${expr}$. Give your answer as a fraction.`,
          answer: {type: 'number', value: num / den, exact: `${num}/${den}`},
          hint: 'Any non-zero number to the power $0$ is $1$, and a negative index means "one over". Then add or subtract the fractions.',
          solution: steps};
      }
    }
  ],

  // ---
  // Colours: squares blue, cubes green; in the index-law tiles the first power blue and the second pink.
  // Bars: 2³ … 2⁻² drawn 0.4 units per 1 (0.7 in the recap); "÷ 2" in pink, values in yellow.
  // Standard form: one box per digit (x = 0 … 6), the decimal point is a yellow dot that slides between boxes.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'board',
        beats: [
          {say: 'The Sun is about one hundred and fifty million kilometres away.',
            do: [{title: 'Powers, roots and standard form'}, {math: '150\\,000\\,000 \\text{ km}', id: 'sun', note: 'from the Earth to the Sun'}]},
          {say: 'A red blood cell is eight millionths of a metre across.',
            do: [{math: '0.000\\,008 \\text{ m}', id: 'cell', note: 'across a red blood cell'}]},
          {say: 'Powers write both neatly: one point five times ten to the eight, and eight times ten to the minus six.',
            do: [{replace: 'sun', math: '150\\,000\\,000 \\text{ km} = \\cyellow{1.5 \\times 10^{8}} \\text{ km}'},
              {replace: 'cell', math: '0.000\\,008 \\text{ m} = \\cyellow{8 \\times 10^{-6}} \\text{ m}'}]}
        ]
      },
      {
        chapter: 'Squares and cubes',
        layout: 'split',
        figure: {view: [-1.1, 7.6, -0.9, 7.3], equal: true},
        beats: [
          {say: 'A power is repeated multiplication. Three squared is three times three: three rows of three make nine.',
            do: [{title: 'Squares and cubes'}, {math: '3^2 = 3 \\times 3 = 9', id: 'sq'},
              {draw: [{rect: [[0, 3.9], 3, 3], id: 'sq9', color: 'blue', fill: true},
                {seg: [[1, 3.9], [1, 6.9]], color: 'blue'}, {seg: [[2, 3.9], [2, 6.9]], color: 'blue'},
                {seg: [[0, 4.9], [3, 4.9]], color: 'blue'}, {seg: [[0, 5.9], [3, 5.9]], color: 'blue'},
                {label: [1.5, 3.9], text: '$3$', anchor: 's'}, {label: [0, 5.4], text: '$3$', anchor: 'w'}]}]},
          {say: 'Two cubed is two times two times two: a cube of eight small cubes.',
            do: [{math: '2^3 = 2 \\times 2 \\times 2 = 8', id: 'cu'},
              {draw: [...cube(3.4, 0, 2.2, {grid: 2, id: 'cb'}), {label: [4.5, 0], text: '$2$', anchor: 's'},
                {label: [3.4, 1.1], text: '$2$', anchor: 'w'}, {label: [6.095, 0.374], text: '$2$', anchor: 'se'}]}]},
          {say: 'The raised number is the index. It counts the copies multiplied together.',
            do: [{text: 'The raised number is the **index**: it counts the copies multiplied together.', tone: 'accent'}]},
          {say: 'So five squared is not ten. It is five times five, twenty five.',
            do: [{math: '5^2 = 10', id: 'w', note: 'wrong: that is $5 \\times 2$'}, {strike: 'w'}, {math: '5^2 = 5 \\times 5 = 25', id: 'five'}, {box: 'five'}]},
          {say: 'Roots work backwards: a square of area nine has side three, so root nine is three.',
            do: [{clear: 'board'}, {math: '\\sqrt{9} = 3 \\quad \\text{because} \\quad 3^2 = 9', id: 'r2'}, {highlight: 'sq9'}]},
          {say: 'A cube of volume eight has edge two: the cube root of eight is two.',
            do: [{math: '\\sqrt[3]{8} = 2 \\quad \\text{because} \\quad 2^3 = 8', id: 'r3'}, {highlight: 'cb'}]},
          {say: 'Minus two, cubed, is minus eight, so the cube root of minus eight is minus two.',
            do: [{math: '(-2)^3 = (-2) \\times (-2) \\times (-2) = -8', id: 'neg'}, {math: '\\sqrt[3]{-8} = -2', id: 'r3n'}, {box: 'r3n'}]}
        ]
      },
      {
        chapter: 'Index laws',
        layout: 'figure',
        figure: {view: [-0.3, 11.3, -1.5, 3], equal: true},
        beats: [
          {say: 'Why do the laws work? Two cubed times two to the four is three twos, times four more twos.',
            do: [{title: 'Index laws'},
              {draw: [...tiles([1, 2.25, 3.5], 0.6, 'blue'), ...tiles([5.2, 6.45, 7.7, 8.95], 0.6, 'pink'),
                {label: [2.75, 1.6], text: '$2^3$', anchor: 'n', color: 'blue'}, {label: [7.575, 1.6], text: '$2^4$', anchor: 'n', color: 'pink'},
                {label: [4.85, 1.1], text: '$\\times$'}]},
              {math: '2^3 \\times 2^4 = (\\cblue{2 \\times 2 \\times 2}) \\times (\\cpink{2 \\times 2 \\times 2 \\times 2})', id: 'm1'}]},
          {say: 'That makes seven twos: two to the seven. Same base, multiplying? Add the indices.',
            do: [{draw: {seg: [[1, 0.35], [9.95, 0.35]], color: 'yellow', label: 'seven $2$s: $2^7$', anchor: 's'}},
              {replace: 'm1', math: '2^3 \\times 2^4 = 2^{3 + 4} = 2^7'}]},
          {say: 'Dividing cancels. Two to the five over two squared: two twos cancel, leaving two cubed. Subtract the indices.',
            do: [{clear: 'all'},
              {draw: [...tiles([2.9, 4.15, 5.4, 6.65, 7.9], 1.35, 'blue'), {seg: [[2.7, 1.05], [9.1, 1.05]], color: 'white'}, ...tiles([2.9, 4.15], -0.25, 'pink')]},
              {draw: [{seg: [[2.8, 1.25], [4, 2.45]], color: 'yellow'}, {seg: [[4.05, 1.25], [5.25, 2.45]], color: 'yellow'},
                {seg: [[2.8, -0.35], [4, 0.85]], color: 'yellow'}, {seg: [[4.05, -0.35], [5.25, 0.85]], color: 'yellow'},
                {label: [9.4, 1.85], text: 'three $2$s left: $2^3$', anchor: 'e', color: 'yellow'}], at: 1.7},
              {math: '2^5 \\div 2^2 = 2^{5 - 2} = 2^3', id: 'm2'}]},
          {say: 'Two cubed, all squared, is two lots of three twos: six twos. A power of a power multiplies the indices.',
            do: [{clear: 'all'},
              {draw: [...tiles([1.4, 2.65, 3.9], 0.6, 'blue'), ...tiles([6.1, 7.35, 8.6], 0.6, 'blue'),
                {label: [3.15, 1.6], text: '$2^3$', anchor: 'n', color: 'blue'}, {label: [7.85, 1.6], text: '$2^3$', anchor: 'n', color: 'blue'},
                {label: [5.5, 1.1], text: '$\\times$'}]},
              {draw: {seg: [[1.4, 0.35], [9.6, 0.35]], color: 'yellow', label: 'six $2$s: $2^6$', anchor: 's'}, at: 1.6},
              {math: '(2^3)^2 = 2^3 \\times 2^3 = 2^{3 \\times 2} = 2^6', id: 'm3'}]},
          {say: 'The base never changes. Three to the four times three squared is three to the six, not nine to the six.',
            do: [{clear: 'all'},
              {draw: [...tiles([1.6, 2.85, 4.1, 5.35], 0.6, 'blue', '$3$'), ...tiles([7.05, 8.3], 0.6, 'pink', '$3$'),
                {label: [3.975, 1.6], text: '$3^4$', anchor: 'n', color: 'blue'}, {label: [8.175, 1.6], text: '$3^2$', anchor: 'n', color: 'pink'},
                {label: [6.7, 1.1], text: '$\\times$'}]},
              {draw: {seg: [[1.6, 0.35], [9.3, 0.35]], color: 'yellow', label: 'six $3$s: $3^6$', anchor: 's'}, at: 1.6},
              {math: '3^4 \\times 3^2 = 3^6', id: 'm4', note: 'not $9^6$: the base stays $3$'}]}
        ]
      },
      {
        chapter: 'Zero and negative indices',
        layout: 'figure',
        figure: {view: [-0.1, 10.1, -0.8, 4.4], equal: true},
        beats: [
          {say: 'What is two to the zero? Two cubed is eight, two squared is four, two to the one is two.',
            do: [{title: 'Zero and negative indices'}, {draw: bars(0, 3, 0.4)}, {math: '2^3 = 8 \\qquad 2^2 = 4 \\qquad 2^1 = 2', id: 's'}]},
          {say: 'Each step right, the index goes down by one and the value halves.',
            do: [{draw: halves(0, 2, 3.95)}, {replace: 's', text: 'Index down by $1$: the value is divided by $2$.'}]},
          {say: 'Keep halving: two to the zero is one, two to the minus one is a half, two to the minus two, a quarter.',
            do: [{draw: [...bars(3, 6, 0.4), ...halves(2, 5, 3.95)]}, {replace: 's', math: '2^0 = 1 \\qquad 2^{-1} = \\tfrac{1}{2} \\qquad 2^{-2} = \\tfrac{1}{4}'}]},
          {say: 'So any non-zero number to the power zero is one. A negative index means one over: seven to the minus two is one over forty nine.',
            do: [{replace: 's', math: 'a^0 = 1 \\qquad a^{-n} = \\frac{1}{a^n} \\qquad 7^{-2} = \\frac{1}{7^2} = \\frac{1}{49}'}]},
          {say: 'Notice: the bars never drop below zero. A negative index gives a small number, never a negative one.',
            do: [{highlight: 'b4'}, {highlight: 'b5'}, {replace: 's', text: 'A negative index gives a **small** number, never a negative one.'}]}
        ]
      },
      {
        chapter: 'Using the laws',
        layout: 'board',
        beats: [
          {say: 'Let\'s combine the laws. Find two to the minus three, times two to the four.',
            do: [{title: 'Using the laws'}, {math: '2^{-3} \\times 2^4', id: 'q'}]},
          {say: 'Same base, so add the indices: minus three plus four is one. The answer is two.',
            do: [{math: '= 2^{-3 + 4} = 2^1 = 2', id: 'a', note: 'same base: add the indices'}, {box: 'a'}]},
          {say: 'Your turn. Find the value of three to the five, divided by three to the seven.',
            do: [{clear: 'board'}, {math: '3^5 \\div 3^7', id: 'tq'}, {try: 'Find the value of $3^5 \\div 3^7$.', seconds: 7}]},
          {say: 'Subtract the indices: five minus seven is minus two. Three to the minus two is one over nine.',
            do: [{answer: '$3^{5 - 7} = 3^{-2} = \\dfrac{1}{3^2} = \\dfrac{1}{9}$'}]}
        ]
      },
      {
        chapter: 'Standard form',
        layout: 'figure',
        figure: {view: [-1, 7, -1, 2.2], equal: true},
        beats: [
          {say: 'Standard form: A times a power of ten, with A from one up to ten. Take six hundred and eighty thousand.',
            do: [{title: 'Standard form'}, {draw: digits('680000', [0, 1])}, {draw: {point: [6, 0.4], id: 'dp', color: 'yellow'}},
              {math: 'A \\times 10^n, \\quad 1 \\le A < 10', id: 's1'}]},
          {say: 'Move the decimal point five places left to get six point eight, between one and ten.',
            do: [{animate: {id: 'dp', to: {point: [1, 0.4]}, dur: 2.5}}, {draw: hops(6, 1), at: 0.3}]},
          {say: 'That divided it by ten to the five, so multiply back: six point eight times ten to the five.',
            do: [{replace: 's1', math: '680\\,000 = 6.8 \\times 10^5'}, {box: 's1'}]},
          {say: 'Now a small number: nought point nought nought nought seven two.',
            do: [{clear: 'all'}, {draw: digits('000072', [4, 5])}, {draw: {point: [1, 0.4], id: 'dp2', color: 'yellow'}}, {math: '0.00072', id: 's2'}]},
          {say: 'This time the point moves four places right, to give seven point two.',
            do: [{animate: {id: 'dp2', to: {point: [5, 0.4]}, dur: 2.2}}, {draw: hops(1, 5), at: 0.3}]},
          {say: 'That multiplied it by ten to the four, so the power is negative: seven point two times ten to the minus four.',
            do: [{replace: 's2', math: '0.00072 = 7.2 \\times 10^{-4}'}, {box: 's2'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Light travels three times ten to the five kilometres a second. The Sun is one point five times ten to the eight kilometres away.',
            do: [{title: 'Exam-style'}, {text: 'Light travels $3 \\times 10^5$ km every second. The Sun is $1.5 \\times 10^8$ km away.'}]},
          {say: 'How many seconds does sunlight take to reach us? Time is distance over speed.',
            do: [{text: 'How many seconds does sunlight take to reach the Earth?', tone: 'accent'},
              {math: '\\text{time} = \\frac{1.5 \\times 10^8}{3 \\times 10^5}', id: 't', note: 'distance $\\div$ speed'}]},
          {say: 'One point five over three is nought point five. Ten to the eight over ten to the five is ten cubed.',
            do: [{math: '= \\frac{1.5}{3} \\times 10^{8 - 5} = 0.5 \\times 10^3', id: 's1'}]},
          {say: 'But nought point five is less than one. Make it five and lower the power by one: five times ten squared seconds.',
            do: [{math: '= 5 \\times 10^2 \\text{ s}', id: 'ans', note: '$A$ must be from $1$ up to $10$'}, {box: 'ans'}]},
          {say: 'That is five hundred seconds: about eight minutes.',
            do: [{math: '= 500 \\text{ s} \\approx 8 \\text{ minutes}', id: 'min'}]},
          {say: 'Your turn. Work out four times ten to the five, times seven times ten cubed, in standard form.',
            do: [{clear: 'board'}, {math: '(4 \\times 10^5) \\times (7 \\times 10^3)', id: 'tq'},
              {try: 'Work out $(4 \\times 10^5) \\times (7 \\times 10^3)$. Give your answer in standard form.', seconds: 7}]},
          {say: 'Four sevens are twenty eight, and five plus three is eight. Twenty eight is too big: two point eight times ten to the nine.',
            do: [{answer: '$28 \\times 10^8 = 2.8 \\times 10^9$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.1, 10.1, -0.8, 6.3], equal: true},
        beats: [
          {say: 'To recap. A power is repeated multiplication, and each step down in the index divides by the base.',
            do: [{title: 'Recap'}, {draw: bars(0, 6, 0.7)},
              {list: ['Powers repeat multiplication: $5^2 = 25$', 'Index down by $1$: divide by the base']}]},
          {say: 'Same base: multiplying adds the indices, dividing subtracts them, a power of a power multiplies them. A negative index means one over.',
            do: [{math: 'a^m \\times a^n = a^{m+n} \\qquad a^m \\div a^n = a^{m-n}', id: 'l1'}, {math: '(a^m)^n = a^{mn} \\qquad a^{-n} = \\frac{1}{a^n}', id: 'l2'}]},
          {say: 'Standard form: A times ten to the n, with A from one up to ten. Now try the practice questions.',
            do: [{math: 'A \\times 10^n, \\quad 1 \\le A < 10', id: 'sf'}, {box: 'sf'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
