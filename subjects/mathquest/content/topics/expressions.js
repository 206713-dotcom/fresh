// Expressions and substitution (0580/0607 Core C2.1, C2.2.1): letters as generalised numbers, algebraic
// notation, writing expressions from words, terms and coefficients, collecting like terms (including x², xy and
// numbers), simple products like 3a × 4b, and substituting positive and negative values into expressions and
// formulae. Expanding brackets and factorising are left to `expand-factor`; index laws to `algebra-indices`;
// rearranging formulae to `linear-equations`.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be multiplied: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** ' + 5' or ' - 5' for joining a signed number onto working. */
const pm = n => `${n < 0 ? '-' : '+'} ${tex.num(Math.abs(n))}`;
/** Letter pairs for two-variable questions. */
const PAIRS = [['a', 'b'], ['x', 'y'], ['p', 'q'], ['m', 'n'], ['c', 'd'], ['s', 't']];
/** Number words for small counts in contexts. */
const WORD = {1: 'one', 2: 'two', 3: 'three'};
/** Money with two decimal places when it is not whole. */
const money = x => (Number.isInteger(x) ? String(x) : x.toFixed(2));

/**
 * Collect like terms. `terms` = [[coef, shown, kind]] in the order written; `kinds` = [{kind, name, tex, plain}]
 * in answer order. Returns the question TeX, the answer TeX and plain text, and one working line per kind.
 */
function collect(terms, kinds) {
  const spaced = parts => parts.join('').replace(/(?<=.)([+-])/g, ' $1 ');
  const expr = spaced(terms.map(([c, s], i) => tex.coef(c, s, i === 0)));
  const lines = [];
  const sums = kinds.map(k => {
    const mine = terms.filter(t => t[2] === k.kind);
    const sum = mine.reduce((s, t) => s + t[0], 0);
    const shown = spaced(mine.map(([c, s], i) => tex.coef(c, s, i === 0)));
    lines.push(mine.length === 1 ? `${k.name}: just $${shown}$` : `${k.name}: $${shown} = ${tex.coef(sum, k.tex, true)}$`);
    return sum;
  });
  const ansTex = spaced(kinds.map((k, i) => tex.coef(sums[i], k.tex, i === 0)));
  const ansPlain = kinds.map((k, i) => plain.coef(sums[i], k.plain ?? k.tex, i === 0)).join('');
  return {expr, ansTex, ansPlain, lines};
}

/** Two kinds of term in an order where like terms are never all side by side: ABAB, ABBA or BAAB. */
function interleave(r, A, B) {
  const [a1, a2] = r.shuffle(A), [b1, b2] = r.shuffle(B);
  return r.pick([[a1, b1, a2, b2], [a1, b1, b2, a2], [b1, a1, a2, b2], [b1, a1, b2, a2]]);
}

/** A triangle with a label on each side, for perimeter questions. */
const triFigure = (base, left, right) => ({
  view: [-2.6, 8.6, -1.1, 4.3], equal: true,
  items: [
    {poly: [[0, 0], [6, 0], [2.2, 3.4]], color: 'blue', fill: true},
    {label: [3, 0], text: base, anchor: 's'},
    {label: [1.1, 1.7], text: left, anchor: 'nw'},
    {label: [4.1, 1.7], text: right, anchor: 'ne'},
    {label: [8.5, 4.2], text: 'NOT TO SCALE', anchor: 'sw', color: 'muted'}
  ]
});
/** A rectangle with its length under it and its width to the right. */
const rectFigure = (length, width) => ({
  view: [-0.6, 9.4, -1.1, 3.6], equal: true,
  items: [
    {rect: [[0, 0], 6, 3], color: 'blue', fill: true},
    {label: [3, 0], text: length, anchor: 's'},
    {label: [6, 1.5], text: width, anchor: 'e'},
    {label: [9.3, -0.6], text: 'NOT TO SCALE', anchor: 'w', color: 'muted'}
  ]
});

// Word phrases for g-words: (letter, a, k) → the phrase, the answer (TeX and plain) and a hint.
const PHRASES = [
  (v, a, k) => ({words: `$${k}$ more than $${v}$`, plain: `${v}+${k}`, hint: '"More than" means add on.',
    sol: `"More than" means add: $${v} + ${k}$.`}),
  (v, a, k) => ({words: `$${k}$ less than $${v}$`, plain: `${v}-${k}`, hint: `"Less than $${v}$" means you start with $${v}$ and take some away.`,
    sol: `Start with $${v}$ and take $${k}$ away: $${v} - ${k}$. ($${k} - ${v}$ would mean "$${v}$ less than $${k}$".)`}),
  (v, a, k) => ({words: `$${k}$ more than $${a}$ times $${v}$`, plain: `${a}${v}+${k}`, hint: `Write "$${a}$ times $${v}$" in algebra first, then add on.`,
    sol: `$${a}$ times $${v}$ is $${a}${v}$. Then add $${k}$: $${a}${v} + ${k}$.`}),
  (v, a, k) => ({words: `$${k}$ less than $${a}$ times $${v}$`, plain: `${a}${v}-${k}`, hint: `Write "$${a}$ times $${v}$" in algebra first, then take some away from it.`,
    sol: `$${a}$ times $${v}$ is $${a}${v}$. Then take $${k}$ away: $${a}${v} - ${k}$.`}),
  (v, a, k) => ({words: `$${a}$ times $${v}$, subtracted from $${k}$`, plain: `${k}-${a}${v}`, hint: `"Subtracted from $${k}$" means you start with $${k}$.`,
    sol: `$${a}$ times $${v}$ is $${a}${v}$. Start with $${k}$ and take $${a}${v}$ away: $${k} - ${a}${v}$.`}),
  (v, a, k) => ({words: `$${v}$ plus $${k}$, all multiplied by $${a}$`, plain: `${a}(${v}+${k})`, hint: 'The adding happens first, so it needs a bracket.',
    sol: `The adding comes first, so it goes in a bracket: $${a}(${v} + ${k})$, which is also $${a}${v} + ${a * k}$.`}),
  (v, a, k) => ({words: `$${v}$ squared, plus $${k}$`, plain: `${v}^2+${k}`, hint: `"$${v}$ squared" means $${v} \\times ${v}$, written with a small $2$.`,
    sol: `$${v}$ squared is $${v}^2$. Then add $${k}$: $${v}^2 + ${k}$.`}),
  (v, a, k) => ({words: `$${v}$ divided by $${a}$, minus $${k}$`, plain: `${v}/${a}-${k}`, hint: 'Division is written as a fraction in algebra.',
    sol: `$${v}$ divided by $${a}$ is $\\dfrac{${v}}{${a}}$. Then subtract $${k}$: $\\dfrac{${v}}{${a}} - ${k}$.`})
];

export default {
  id: 'expressions',
  title: 'Expressions and substitution',
  unit: 'algebra',
  tier: 'core',
  requires: ['operations'],
  syllabus: {'0580': ['C2.1', 'C2.2'], '0607': ['C2.1', 'C2.2']},
  summary: 'Use algebraic notation, write expressions from words, collect like terms and substitute values into expressions and formulae.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Algebra lets you write one rule that works for every number. A phone plan costing RM 30 plus RM 2 for each gigabyte costs $30 + 2g$ ringgit, whatever $g$ is, and substituting a value is how spreadsheets, scientists and engineers turn rules like that into answers.',
    sections: [
      {
        title: 'Writing expressions',
        body: [
          'A letter stands for a number: one you do not know yet, or any number at all. If a bag holds $n$ sweets, then three bags and four loose sweets hold $3n + 4$ sweets, whatever $n$ is.',
          'Algebra has a shorthand. $3n$ means $3 \\times n$ (number first, no times sign), $ab$ means $a \\times b$, $n^2$ means $n \\times n$ and $\\dfrac{n}{4}$ means $n \\div 4$. Each part joined on by a $+$ or $-$ sign is a **term**, and the number in front of a letter is its **coefficient**: in $3n - 4$ the terms are $3n$ and $-4$, and the coefficient of $n$ is $3$.',
          'To turn words into algebra, follow what the words do. "$4$ more than $n$" is $n + 4$. "$4$ less than three times $n$" is $3n - 4$: start with $3n$, then take $4$ away. "Add $2$ to $n$, then multiply by $5$" needs a bracket, $5(n + 2)$, because the adding happens first.'
        ],
        formula: '3n = 3 \\times n \\qquad ab = a \\times b \\qquad n^2 = n \\times n',
        tip: 'Test an expression with an easy number. With $n = 10$, "$4$ less than three times $n$" is $30 - 4 = 26$. $3n - 4$ gives $26$ too, but $4 - 3n$ gives $-26$, so it is wrong.'
      },
      {
        title: 'Collecting like terms',
        body: [
          '**Like terms** have exactly the same letters with the same powers. $5a$ and $-2a$ are like terms, and so are $3xy$ and $4yx$, because $yx$ is the same as $xy$. But $x$ and $x^2$ are not like terms, and nor are $a$ and $ab$.',
          'To simplify, collect each kind of term separately by adding their coefficients. Every term carries the sign in front of it: in $2a + 3b + 5a - 9b$ the $b$ terms are $+3b$ and $-9b$, which make $-6b$. So $2a + 3b + 5a - 9b = 7a - 6b$.',
          'Unlike terms cannot be combined, so $2a + 3b$ is already as simple as it gets. Think of tiles: an $x$ tile is a long strip, an $x^2$ tile is a big square and a $1$ is a small square. $x^2 + 3x + 4$ has three different shapes, so it stays as three terms.'
        ],
        formula: 'pa + qa = (p + q)a',
        tip: 'Adding and multiplying are different: $a + a = 2a$, but $a \\times a = a^2$. To multiply terms, multiply the numbers and write the letters together: $3a \\times 4b = 12ab$.'
      },
      {
        title: 'Substituting values',
        body: [
          'To **substitute**, replace each letter by its value, then work it out in the usual order: brackets, then powers, then multiplying and dividing, then adding and subtracting.',
          'Write each value in brackets, especially a negative one. If $x = -2$, then $2x^2 - 3x = 2(-2)^2 - 3(-2) = 2 \\times 4 + 6 = 14$. The brackets show that the whole of $-2$ is squared, and that $-3 \\times (-2) = +6$.',
          'A **formula** is a rule linking quantities, such as $P = 2l + 2w$ for the perimeter of a rectangle. With $l = 7$ and $w = 3$, $P = 14 + 6 = 20$, so the perimeter is $20$ cm. A fraction line works like a bracket: work out the top and the bottom first, then divide.'
        ],
        tip: 'In $2x^2$ only the $x$ is squared. With $x = -3$, $2x^2 = 2 \\times 9 = 18$, not $(-6)^2 = 36$.'
      }
    ],
    keyFacts: [
      {label: 'Algebra shorthand', tex: '3n = 3 \\times n, \\quad ab = a \\times b, \\quad n^2 = n \\times n'},
      {label: 'Collecting like terms', tex: '2a + 3b + 5a - 9b = 7a - 6b'},
      {label: 'Adding is not multiplying', tex: 'a + a = 2a, \\qquad a \\times a = a^2'},
      {label: 'Substituting a negative value', tex: 'x = -2: \\quad 2x^2 - 3x = 2(-2)^2 - 3(-2) = 14'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Words into algebra, then substitute',
      level: 1,
      question: 'Write an expression for "$5$ less than four times $n$". Then find its value when $n = 7$.',
      steps: [
        {text: '"Four times $n$" is $4n$: in algebra the number goes in front and the times sign is left out.', tex: '4 \\times n = 4n'},
        {text: '"$5$ less than" means take $5$ away from it, so $4n$ comes first. ($5 - 4n$ would mean "$4n$ less than $5$".)', tex: '4n - 5'},
        {text: 'Substitute $n = 7$. Multiply before you subtract.', tex: '4 \\times 7 - 5 = 28 - 5 = 23'}
      ],
      answer: '$4n - 5$, which equals $23$ when $n = 7$.'
    },
    {
      title: 'Collecting several kinds of term',
      level: 2,
      question: 'Simplify $2a^2 + 3ab - 1 + 5a^2 - 9ab + 4$.',
      steps: [
        {text: 'There are three kinds of term: $a^2$ terms, $ab$ terms and plain numbers. Each kind is collected separately, and each term keeps the sign in front of it.'},
        {text: 'The $a^2$ terms are $2a^2$ and $+5a^2$.', tex: '2a^2 + 5a^2 = 7a^2'},
        {text: 'The $ab$ terms are $+3ab$ and $-9ab$: three take away nine is minus six.', tex: '3ab - 9ab = -6ab'},
        {text: 'The numbers are $-1$ and $+4$.', tex: '-1 + 4 = 3'},
        {text: '$a^2$ terms, $ab$ terms and numbers are unlike, so the answer keeps three terms.', tex: '2a^2 + 3ab - 1 + 5a^2 - 9ab + 4 = 7a^2 - 6ab + 3'}
      ],
      answer: '$7a^2 - 6ab + 3$'
    },
    {
      title: 'Exam-style: a formula with a negative value',
      level: 3,
      question: 'The formula $s = ut + \\dfrac{1}{2}at^2$ is used in science. Find the value of $s$ when $u = 3$, $t = 4$ and $a = -2$.',
      steps: [
        {text: 'Replace each letter by its value, in brackets, so the minus sign stays with the $2$.', tex: 's = (3)(4) + \\tfrac{1}{2}(-2)(4)^2'},
        {text: 'Powers come first. Only $t$ is squared, so square the $4$ before multiplying.', tex: '(4)^2 = 16'},
        {text: 'Now the multiplications: $3 \\times 4 = 12$, and half of $-2$ is $-1$, then $-1 \\times 16 = -16$.', tex: 's = 12 + (-16)'},
        {text: 'Adding a negative number is the same as subtracting.', tex: 's = 12 - 16 = -4'},
        {text: 'Sense check: $a$ is negative, so the $\\tfrac{1}{2}at^2$ part is negative and $s$ must come out smaller than $ut = 12$. $\\checkmark$'}
      ],
      answer: '$s = -4$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Combining unlike terms: $2a + 3b = 5ab$.',
      right: '$2a$ and $3b$ are unlike terms, so $2a + 3b$ cannot be simplified.',
      why: 'Only terms with exactly the same letters can be collected. Test with $a = 2$, $b = 1$: $2a + 3b = 4 + 3 = 7$, but $5ab = 10$.'
    },
    {
      wrong: 'Squaring the coefficient too: with $x = -3$, $2x^2 = (2 \\times -3)^2 = 36$.',
      right: 'Only $x$ is squared: $2x^2 = 2 \\times (-3)^2 = 2 \\times 9 = 18$.',
      why: 'Powers come before multiplication, and the power belongs to the letter it is written on. $(2x)^2$ would be written with a bracket.'
    },
    {
      wrong: 'Writing "$5$ less than $n$" as $5 - n$.',
      right: '"$5$ less than $n$" means start with $n$ and take $5$ away: $n - 5$.',
      why: 'With subtraction the order matters. Test with $n = 8$: $5$ less than $8$ is $3$, and $8 - 5 = 3$, but $5 - 8 = -3$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Which expression means "$4$ less than three times $n$"?',
      answer: {type: 'mcq', choices: ['$3n - 4$', '$4 - 3n$', '$3(n - 4)$', '$4n - 3$'], correct: 0,
        why: {1: '"$4$ less than" something means you start with that thing and take $4$ away. $4 - 3n$ means "$3n$ less than $4$".',
          2: 'Here the $4$ is taken from $n$ before multiplying. The words multiply first ("three times $n$"), then subtract $4$.',
          3: 'The numbers have swapped places. "Three times $n$" is $3n$, and then $4$ is subtracted.'}},
      hint: 'Write "three times $n$" in algebra first. Then take $4$ away from it.',
      solution: ['Three times $n$ is $3n$.', '$4$ less than that is $3n - 4$.', 'Check with $n = 10$: three tens are $30$, and $4$ less is $26$. Also $3(10) - 4 = 26$ $\\checkmark$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'A box holds $n$ pencils. Write an expression for the total number of pencils in $6$ boxes and $5$ loose pencils.',
      answer: {type: 'expr', value: '6n+5', vars: ['n']},
      hint: 'Each box holds $n$ pencils. How do you write the number of pencils in $6$ boxes?',
      solution: ['$6$ boxes hold $6 \\times n = 6n$ pencils.', 'Add the $5$ loose pencils: $6n + 5$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Simplify $7p + 2q - 5p + q$.',
      answer: {type: 'expr', value: '2p+3q', vars: ['p', 'q']},
      hint: 'Collect the $p$ terms, then the $q$ terms. Remember that $q$ on its own means $1q$.',
      solution: ['$p$ terms: $7p - 5p = 2p$', '$q$ terms: $2q + q = 3q$', 'So $7p + 2q - 5p + q = 2p + 3q$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find the value of $5x - 2y$ when $x = 4$ and $y = 3$.',
      answer: {type: 'number', value: 14},
      hint: '$5x$ means $5 \\times x$. Multiply before you subtract.',
      solution: ['$5 \\times 4 - 2 \\times 3$', '$= 20 - 6$', '$= 14$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find the value of $3m^2$ when $m = 4$.',
      answer: {type: 'number', value: 48},
      hint: 'Only the $m$ is squared. Square the $4$ first, then multiply by $3$.',
      solution: ['$m^2 = 4^2 = 16$', '$3m^2 = 3 \\times 16 = 48$', 'Not $(3 \\times 4)^2 = 144$: the $3$ is not squared.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Simplify $4x + 3y$, if possible.',
      answer: {type: 'mcq', choices: ['$4x + 3y$: it cannot be simplified', '$7xy$', '$7x$', '$12xy$'], correct: 0,
        why: {1: '$x$ and $y$ are different letters, so $4x$ and $3y$ are unlike terms. Try $x = 1$ and $y = 2$: $4x + 3y = 10$, but $7xy = 14$.',
          2: 'The $3y$ cannot turn into $x$s: $y$ stands for a different number.',
          3: 'That is $4x \\times 3y$. Adding terms is not the same as multiplying them.'}},
      hint: 'Are $4x$ and $3y$ like terms? Like terms need exactly the same letters.',
      solution: ['$4x$ and $3y$ have different letters, so they are unlike terms.', '$4x + 3y$ is already in its simplest form.']
    },
    {
      id: 'q7', level: 1, calc: false,
      prompt: 'Simplify $2a \\times 5b$.',
      answer: {type: 'expr', value: '10ab', vars: ['a', 'b']},
      hint: 'Multiply the numbers together, then write the letters next to each other.',
      solution: ['$2a \\times 5b = 2 \\times 5 \\times a \\times b$', '$= 10ab$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Simplify $6m^2 - 4m + 3m - 2m^2$.',
      answer: {type: 'expr', value: '4m^2-m', vars: ['m']},
      hint: '$m^2$ and $m$ are unlike terms. Collect them separately, keeping the sign in front of each term.',
      solution: ['$m^2$ terms: $6m^2 - 2m^2 = 4m^2$', '$m$ terms: $-4m + 3m = -m$', 'So the answer is $4m^2 - m$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find the value of $x^2 - 4x$ when $x = -3$.',
      answer: {type: 'number', value: 21},
      hint: 'Write $(-3)$ in place of each $x$. What is $(-3)^2$, and what is $-4 \\times (-3)$?',
      solution: ['$(-3)^2 - 4(-3)$', '$= 9 + 12$', '$= 21$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find the value of $4a^2 - 3b$ when $a = -2$ and $b = -5$.',
      answer: {type: 'number', value: 31},
      hint: 'Square $-2$ before you multiply by $4$. Then work out $-3 \\times (-5)$: a negative times a negative.',
      solution: ['$4(-2)^2 - 3(-5)$', '$= 4 \\times 4 + 15$', '$= 16 + 15 = 31$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Simplify $4ab - 3a + 2ba + 5a - b$.',
      answer: {type: 'expr', value: '6ab+2a-b', vars: ['a', 'b']},
      hint: '$ba$ is the same as $ab$. Collect the $ab$ terms, the $a$ terms and the $b$ terms separately.',
      solution: ['$ab$ terms: $4ab + 2ba = 4ab + 2ab = 6ab$', '$a$ terms: $-3a + 5a = 2a$', '$b$ terms: just $-b$', 'So the answer is $6ab + 2a - b$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Which pair are like terms?',
      answer: {type: 'mcq', choices: ['$3x^2y$ and $-5yx^2$', '$4x$ and $4x^2$', '$2ab$ and $2a$', '$7y$ and $7$'], correct: 0,
        why: {1: 'Same letter, different power: $x$ and $x^2$ are different, like a strip and a square.',
          2: '$2ab$ contains a $b$ and $2a$ does not. The letters must match exactly.',
          3: 'A number on its own is not a $y$ term, even with the same coefficient.'}},
      hint: 'Like terms have exactly the same letters with the same powers. The coefficients do not matter, and nor does the order of the letters.',
      solution: ['$yx^2$ is the same as $x^2y$, so $3x^2y$ and $-5yx^2$ are like terms.', 'Together they make $-2x^2y$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'The formula $v = u + at$ gives the velocity, $v$ m/s, of a car. Find $v$ when $u = 20$, $a = -4$ and $t = 3.5$.',
      answer: {type: 'number', value: 6, unit: 'm/s'},
      hint: '$at$ means $a \\times t$. Work it out before you add it to $u$.',
      solution: ['$v = 20 + (-4) \\times 3.5$', '$= 20 + (-14)$', '$= 6$ m/s']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The diagram shows a triangle with sides $(2x + 3)$ cm, $(4x - 1)$ cm and $(x + 5)$ cm. Write an expression, in its simplest form, for the perimeter of the triangle.',
      figure: triFigure('$(4x - 1)$ cm', '$(2x + 3)$ cm', '$(x + 5)$ cm'),
      answer: {type: 'expr', value: '7x+7', vars: ['x']},
      hint: 'The perimeter is all the sides added together. Collect the $x$ terms and the numbers separately.',
      solution: ['$P = (2x + 3) + (4x - 1) + (x + 5)$', '$x$ terms: $2x + 4x + x = 7x$', 'Numbers: $3 - 1 + 5 = 7$', 'Perimeter $= (7x + 7)$ cm']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'An adult ticket for a show costs RM $x$. A child ticket costs RM 3 less than an adult ticket. Write an expression, in its simplest form, for the total cost, in ringgit, of one adult ticket and two child tickets.',
      answer: {type: 'expr', value: '3x-6', vars: ['x']},
      hint: 'Write the cost of one child ticket first. Then add one adult ticket and two child tickets.',
      solution: ['One child ticket costs $x - 3$ ringgit.', 'Total: $x + (x - 3) + (x - 3)$', '$x$ terms: $x + x + x = 3x$; numbers: $-3 - 3 = -6$', 'Total cost $= 3x - 6$ ringgit']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The formula $F = \\dfrac{9C}{5} + 32$ changes a temperature of $C$ degrees Celsius into $F$ degrees Fahrenheit. Find $F$ when $C = -15$.',
      answer: {type: 'number', value: 5},
      hint: 'Work out $9 \\times (-15)$ first, then divide by $5$, then add $32$.',
      solution: ['$F = \\dfrac{9 \\times (-15)}{5} + 32$', '$= \\dfrac{-135}{5} + 32$', '$= -27 + 32 = 5$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the value of $\\dfrac{3p - q^2}{p + q}$ when $p = -2$ and $q = 4$.',
      answer: {type: 'number', value: -11},
      hint: 'A fraction line works like a bracket: work out the top and the bottom separately, then divide.',
      solution: ['Top: $3(-2) - 4^2 = -6 - 16 = -22$', 'Bottom: $-2 + 4 = 2$', '$\\dfrac{-22}{2} = -11$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Substitute positive whole numbers: px ± qy, kx² ± c or k(x ± c)
      id: 'g-sub-basic', level: 1,
      make(r) {
        const kind = r.pick(['lin', 'lin', 'sq', 'br']);
        if (kind === 'lin') {
          const [u, v] = r.pick(PAIRS);
          const p = r.int(2, 9), q = r.int(2, 9) * r.sign(), A = r.int(1, 9), B = r.int(1, 9);
          const val = p * A + q * B, s = q < 0 ? '-' : '+', aq = Math.abs(q);
          return {
            level: 1, calc: false,
            prompt: `Find the value of $${p}${u} ${s} ${aq}${v}$ when $${u} = ${A}$ and $${v} = ${B}$.`,
            answer: {type: 'number', value: val},
            hint: `$${p}${u}$ means $${p} \\times ${u}$. Replace each letter by its value, then multiply before you ${q < 0 ? 'subtract' : 'add'}.`,
            solution: [`$${p} \\times ${A} ${s} ${aq} \\times ${B}$`, `$= ${p * A} ${s} ${aq * B}$`, `$= ${tex.num(val)}$`]
          };
        }
        const v = r.pick(['x', 'm', 't', 'n', 'k']);
        if (kind === 'sq') {
          const k = r.int(2, 6), A = r.int(2, 6), c = r.int(1, 15) * r.sign();
          const val = k * A * A + c;
          return {
            level: 1, calc: false,
            prompt: `Find the value of $${k}${v}^2 ${pm(c)}$ when $${v} = ${A}$.`,
            answer: {type: 'number', value: val},
            hint: `Only the $${v}$ is squared. Square $${A}$ first, then multiply by $${k}$.`,
            solution: [`$${v}^2 = ${A}^2 = ${A * A}$`, `$${k} \\times ${A * A} ${pm(c)} = ${k * A * A} ${pm(c)}$`, `$= ${tex.num(val)}$`]
          };
        }
        const k = r.int(2, 9), c = r.int(1, 9) * r.sign();
        let A = r.int(1, 9);
        if (A + c <= 0) A = -c + r.int(1, 5);
        return {
          level: 1, calc: false,
          prompt: `Find the value of $${k}(${v} ${pm(c)})$ when $${v} = ${A}$.`,
          answer: {type: 'number', value: k * (A + c)},
          hint: 'Work out the bracket first, then multiply.',
          solution: [`$${k}(${A} ${pm(c)}) = ${k} \\times ${A + c}$`, `$= ${k * (A + c)}$`]
        };
      }
    },
    {
      // Words → expression: phrases ("5 less than 3 times n") and short contexts
      id: 'g-words', level: 1,
      make(r) {
        const v = r.pick(['n', 'x', 'y', 'm', 't', 'w']);
        const a = r.int(2, 9), k = r.int(2, 12);
        const ctx = r.int(0, 11);
        if (ctx < 8) {
          const ph = PHRASES[ctx](v, a, k);
          return {
            level: 1, calc: false,
            prompt: `Write an expression for: ${ph.words}.`,
            answer: {type: 'expr', value: ph.plain, vars: [v]},
            hint: ph.hint,
            solution: [ph.sol]
          };
        }
        if (ctx === 8) {
          return {
            level: 1, calc: false,
            prompt: `A packet holds $${v}$ biscuits. Write an expression for the total number of biscuits in $${a}$ packets and $${k}$ loose biscuits.`,
            answer: {type: 'expr', value: `${a}${v}+${k}`, vars: [v]},
            hint: `How do you write the number of biscuits in $${a}$ packets? Then add the loose ones.`,
            solution: [`$${a}$ packets hold $${a} \\times ${v} = ${a}${v}$ biscuits.`, `Add the loose biscuits: $${a}${v} + ${k}$.`]
          };
        }
        if (ctx === 9) {
          return {
            level: 1, calc: false,
            prompt: `Maya is $${v}$ years old. Her brother is $${k}$ years younger than Maya. Write an expression for her brother's age, in years.`,
            answer: {type: 'expr', value: `${v}-${k}`, vars: [v]},
            hint: 'Younger means fewer years. Start with Maya’s age.',
            solution: [`Her brother has had $${k}$ fewer years than Maya.`, `His age is $${v} - ${k}$ years.`]
          };
        }
        if (ctx === 10) {
          return {
            level: 1, calc: false,
            prompt: `A taxi charges RM ${k} plus RM ${a} for each kilometre. Write an expression for the cost, in ringgit, of a journey of $${v}$ km.`,
            answer: {type: 'expr', value: `${k}+${a}${v}`, vars: [v]},
            hint: `Each kilometre costs RM ${a}. How much do $${v}$ kilometres cost? Then add the fixed charge.`,
            solution: [`$${v}$ km cost $${a} \\times ${v} = ${a}${v}$ ringgit.`, `Add the fixed RM ${k}: $${k} + ${a}${v}$ ringgit.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `A bag holds $${v}$ sweets. Sam eats $${k}$ of them and shares the rest equally between $${a}$ friends. Write an expression for the number of sweets each friend gets.`,
          answer: {type: 'expr', value: `(${v}-${k})/${a}`, vars: [v]},
          hint: 'First write how many sweets are left. Sharing equally means dividing.',
          solution: [`After Sam eats $${k}$, there are $${v} - ${k}$ sweets left.`, `Each friend gets $\\dfrac{${v} - ${k}}{${a}}$ sweets.`]
        };
      }
    },
    {
      // Collect like terms: two letters, or one letter and numbers
      id: 'g-collect', level: 1,
      make(r) {
        const p = r.int(2, 9);
        let t = r.nonzero(-7, 9);
        while (p + t === 0) t = r.nonzero(-7, 9);
        if (r.chance(0.6)) {
          const [u, v] = r.pick(PAIRS);
          const q = r.nonzero(-9, 9);
          let s = r.nonzero(-9, 9);
          while (q + s === 0) s = r.nonzero(-9, 9);
          const terms = interleave(r, [[p, u, u], [t, u, u]], [[q, v, v], [s, v, v]]);
          const c = collect(terms, [{kind: u, name: `$${u}$ terms`, tex: u}, {kind: v, name: `$${v}$ terms`, tex: v}]);
          return {
            level: 1, calc: false,
            prompt: `Simplify $${c.expr}$.`,
            answer: {type: 'expr', value: c.ansPlain, vars: [u, v]},
            hint: `Collect the $${u}$ terms, then the $${v}$ terms. Each term keeps the sign in front of it.`,
            solution: [...c.lines, `So $${c.expr} = ${c.ansTex}$`]
          };
        }
        const u = r.pick(['x', 'y', 'n', 'a', 't']);
        const c1 = r.nonzero(-9, 9);
        let c2 = r.nonzero(-9, 9);
        while (c1 + c2 === 0) c2 = r.nonzero(-9, 9);
        const terms = interleave(r, [[p, u, u], [t, u, u]], [[c1, '', '#'], [c2, '', '#']]);
        const c = collect(terms, [{kind: u, name: `$${u}$ terms`, tex: u}, {kind: '#', name: 'Numbers', tex: ''}]);
        return {
          level: 1, calc: false,
          prompt: `Simplify $${c.expr}$.`,
          answer: {type: 'expr', value: c.ansPlain, vars: [u]},
          hint: `Collect the $${u}$ terms, then the numbers. Each term keeps the sign in front of it.`,
          solution: [...c.lines, `So $${c.expr} = ${c.ansTex}$`]
        };
      }
    },
    {
      // Collect like terms with powers and products: x² and x, ab and ba, or x², x and a number
      id: 'g-collect-powers', level: 2,
      make(r) {
        const kind = r.pick(['sq', 'sq', 'xy', 'mix']);
        const pair = () => {
          const a = r.nonzero(-6, 9);
          let b = r.nonzero(-7, 9);
          while (a + b === 0) b = r.nonzero(-7, 9);
          return [a, b];
        };
        if (kind === 'xy') {
          const [u, w] = r.pick(PAIRS);
          const [p, q] = pair(), [s, t] = pair();
          const terms = r.shuffle([[p, u + w, 'uw'], [s, u, 'u'], [q, w + u, 'uw'], [t, u, 'u']]);
          const c = collect(terms, [{kind: 'uw', name: `$${u}${w}$ terms`, tex: u + w}, {kind: 'u', name: `$${u}$ terms`, tex: u}]);
          return {
            level: 2, calc: false,
            prompt: `Simplify $${c.expr}$.`,
            answer: {type: 'expr', value: c.ansPlain, vars: [u, w]},
            hint: `$${w}${u}$ is the same as $${u}${w}$, so they are like terms. $${u}$ on its own is a different kind of term.`,
            solution: [`$${w}${u} = ${u}${w}$`, ...c.lines, `So the answer is $${c.ansTex}$.`]
          };
        }
        const v = r.pick(['x', 'y', 'm', 'n', 'a', 't']);
        const [p, q] = pair(), [s, t] = pair();
        const list = [[p, `${v}^2`, 'sq'], [s, v, 'one'], [q, `${v}^2`, 'sq'], [t, v, 'one']];
        const kinds = [{kind: 'sq', name: `$${v}^2$ terms`, tex: `${v}^2`}, {kind: 'one', name: `$${v}$ terms`, tex: v}];
        if (kind === 'mix') {
          list.push([r.nonzero(-9, 9), '', '#']);
          kinds.push({kind: '#', name: 'Numbers', tex: ''});
        }
        const c = collect(r.shuffle(list), kinds);
        return {
          level: 2, calc: false,
          prompt: `Simplify $${c.expr}$.`,
          answer: {type: 'expr', value: c.ansPlain, vars: [v]},
          hint: `$${v}^2$ and $${v}$ are unlike terms. Collect each kind separately, keeping the sign in front of each term.`,
          solution: [...c.lines, `So the answer is $${c.ansTex}$.`]
        };
      }
    },
    {
      // Substitute negative values: px² + qx, pa² − qb or px³ + c
      id: 'g-sub-negative', level: 2,
      make(r) {
        const kind = r.pick(['quad', 'quad', 'two', 'cube']);
        if (kind === 'two') {
          const [u, w] = r.pick(PAIRS);
          const p = r.int(2, 5), A = -r.int(2, 5), q = r.int(2, 6), B = r.nonzero(-6, 6);
          const val = p * A * A - q * B;
          return {
            level: 2, calc: false,
            prompt: `Find the value of $${p}${u}^2 - ${q}${w}$ when $${u} = ${A}$ and $${w} = ${B}$.`,
            answer: {type: 'number', value: val},
            hint: `Square $${A}$ before you multiply by $${p}$.${B < 0 ? ` Then $-${q} \\times (${B})$ is a negative times a negative.` : ''}`,
            solution: [`$${p}(${A})^2 - ${q}(${B})$`, `$= ${p} \\times ${A * A} - ${q} \\times ${par(B)}$`, `$= ${p * A * A} ${pm(-q * B)} = ${tex.num(val)}$`]
          };
        }
        const v = r.pick(['x', 'x', 't', 'n', 'y']);
        if (kind === 'cube') {
          const p = r.int(1, 4), A = -r.int(1, 3), c = r.nonzero(-12, 12);
          const cube = A ** 3, val = p * cube + c;
          return {
            level: 2, calc: false,
            prompt: `Find the value of $${tex.coef(p, `${v}^3`, true)} ${pm(c)}$ when $${v} = ${A}$.`,
            answer: {type: 'number', value: val},
            hint: `Cube $${A}$ first: multiply it by itself three times, and watch the sign.`,
            solution: [`$${p === 1 ? '' : p}(${A})^3 ${pm(c)}$`, `$(${A})^3 = ${par(A)} \\times ${par(A)} \\times ${par(A)} = ${tex.num(cube)}$`,
              p === 1 ? `$${tex.num(cube)} ${pm(c)} = ${tex.num(val)}$` : `$${p} \\times ${par(cube)} ${pm(c)} = ${tex.num(p * cube)} ${pm(c)} = ${tex.num(val)}$`]
          };
        }
        const p = r.int(1, 5), q = r.nonzero(-9, 9), A = -r.int(1, 6);
        const val = p * A * A + q * A, aq = Math.abs(q);
        return {
          level: 2, calc: false,
          prompt: `Find the value of $${tex.coef(p, `${v}^2`, true)}${tex.coef(q, v)}$ when $${v} = ${A}$.`,
          answer: {type: 'number', value: val},
          hint: `Put $(${A})$ in place of each $${v}$. Square before you multiply, and remember that a negative times a negative is positive.`,
          solution: [`$${p === 1 ? '' : p}(${A})^2 ${q < 0 ? '-' : '+'} ${aq === 1 ? '' : aq}(${A})$`,
            `$${p === 1 ? '' : `${p} \\times `}(${A})^2 = ${tex.num(p * A * A)}$ and $${tex.num(q)} \\times (${A}) = ${tex.signed(q * A)}$`,
            `$${tex.num(p * A * A)} ${pm(q * A)} = ${tex.num(val)}$`]
        };
      }
    },
    {
      // Substitute into a formula in context (velocity, perimeter, trapezium, temperature, taxi fare)
      id: 'g-formula', level: 2,
      make(r) {
        const kind = r.int(0, 5);
        if (kind === 0) {
          const a = r.chance(0.6) ? -r.int(2, 6) : r.int(2, 6), t = r.int(2, 8);
          let u = r.int(5, 30);
          if (u + a * t < 0) u = -a * t + r.int(1, 12);   // the cyclist slows down but does not go backwards
          const v = u + a * t;
          return {
            level: 2, calc: false,
            prompt: `The formula $v = u + at$ gives the velocity, $v$ m/s, of a cyclist. Find $v$ when $u = ${u}$, $a = ${a}$ and $t = ${t}$.`,
            answer: {type: 'number', value: v, unit: 'm/s'},
            hint: '$at$ means $a \\times t$. Work it out before you add it to $u$.',
            solution: [`$v = ${u} + ${par(a)} \\times ${t}$`, `$= ${u} + ${par(a * t)}$`, `$= ${tex.num(v)}$ m/s`]
          };
        }
        if (kind === 1) {
          const l = r.int(4, 15);
          let w = r.int(2, 9);
          if (w === l) w--;
          return {
            level: 2, calc: false,
            prompt: `The perimeter of a rectangle is given by $P = 2(l + w)$. Find $P$ when $l = ${l}$ cm and $w = ${w}$ cm.`,
            answer: {type: 'number', value: 2 * (l + w), unit: 'cm'},
            hint: 'Work out the bracket first, then multiply by $2$.',
            solution: [`$P = 2(${l} + ${w})$`, `$= 2 \\times ${l + w}$`, `$= ${2 * (l + w)}$ cm`]
          };
        }
        if (kind === 2) {
          const a = r.int(3, 12);
          let b = r.int(3, 12), h = r.int(2, 10);
          if (b === a) b++;
          if ((a + b) * h % 2) h++;
          const A = (a + b) * h / 2;
          return {
            level: 2, calc: false,
            prompt: `The area of a trapezium is $A = \\dfrac{1}{2}(a + b)h$. Find $A$ when $a = ${a}$ cm, $b = ${b}$ cm and $h = ${h}$ cm.`,
            answer: {type: 'number', value: A, unit: 'cm²'},
            hint: 'Add $a$ and $b$ first (the bracket), then multiply by $h$ and halve.',
            solution: [`$A = \\dfrac{1}{2}(${a} + ${b}) \\times ${h}$`, `$= \\dfrac{1}{2} \\times ${a + b} \\times ${h}$`, `$= ${A}$ cm²`]
          };
        }
        if (kind === 3) {
          const C = 5 * r.int(-6, 8), F = 9 * C / 5 + 32;
          return {
            level: 2, calc: false,
            prompt: `The formula $F = \\dfrac{9C}{5} + 32$ changes $C$ degrees Celsius into $F$ degrees Fahrenheit. Find $F$ when $C = ${C}$.`,
            answer: {type: 'number', value: F},
            hint: `Work out $9 \\times ${par(C)}$, divide by $5$, then add $32$.`,
            solution: [`$F = \\dfrac{9 \\times ${par(C)}}{5} + 32$`, `$= \\dfrac{${tex.num(9 * C)}}{5} + 32 = ${tex.num(9 * C / 5)} + 32$`, `$= ${tex.num(F)}$`]
          };
        }
        if (kind === 4) {
          const g = r.int(12, 30), h = r.int(1, 6), T = g - 6 * h;
          return {
            level: 2, calc: false,
            prompt: `The temperature, $T$ °C, at a height of $h$ km above a town is given by $T = ${g} - 6h$. Find the temperature at a height of $${h}$ km.`,
            answer: {type: 'number', value: T, unit: '°C'},
            hint: '$6h$ means $6 \\times h$. Multiply first, then subtract.',
            solution: [`$T = ${g} - 6 \\times ${h}$`, `$= ${g} - ${6 * h}$`, `$= ${tex.num(T)}$ °C`]
          };
        }
        const k = r.int(3, 8), m = r.pick([1.5, 2, 2.5, 3]), d = r.int(2, 20), C = k + m * d;
        return {
          level: 2, calc: false,
          prompt: `The fare, RM $C$, for a taxi journey of $d$ km is given by $C = ${k} + ${m}d$. Find the fare for a journey of $${d}$ km.`,
          answer: {type: 'number', value: C, unit: 'RM'},
          hint: `$${m}d$ means $${m} \\times d$. Multiply first, then add the $${k}$.`,
          solution: [`$C = ${k} + ${m} \\times ${d}$`, `$= ${k} + ${tex.num(m * d)}$`, `$= ${tex.num(C)}$, so the fare is RM ${money(C)}`]
        };
      }
    },
    {
      // Perimeter of a shape with sides in x: simplest expression, or its value for a given x
      id: 'g-perimeter', level: 3,
      make(r) {
        const tri = r.chance(0.6);
        const side = () => [r.int(1, 4), r.nonzero(-4, 9)];
        const sides = tri ? [side(), side(), side()] : [side(), side()];
        // a real triangle for large x: the biggest x coefficient is less than the other two together
        while (tri && 2 * Math.max(...sides.map(([a]) => a)) >= sides.reduce((s, [a]) => s + a, 0)) sides[r.int(0, 2)] = side();
        if (!tri) {
          // the length is drawn longer than the width, so make it longer for every x ≥ 5
          while (sides[0][0] === sides[1][0] && sides[0][1] === sides[1][1]) sides[1] = side();
          if (sides[0][0] * 5 + sides[0][1] < sides[1][0] * 5 + sides[1][1]) sides.reverse();
          if (sides[0][0] < sides[1][0]) sides[0] = [sides[1][0], sides[0][1]];
        }
        const all = tri ? sides : [sides[0], sides[1], sides[0], sides[1]];
        const A = all.reduce((s, [a]) => s + a, 0), B = all.reduce((s, [, b]) => s + b, 0);
        const lab = ([a, b]) => `$(${tex.poly([a, b])})$ cm`;
        const figure = tri ? triFigure(lab(sides[0]), lab(sides[1]), lab(sides[2])) : rectFigure(lab(sides[0]), lab(sides[1]));
        const shape = tri ? `The diagram shows a triangle with sides ${lab(sides[0])}, ${lab(sides[1])} and ${lab(sides[2])}.`
          : `The diagram shows a rectangle with length ${lab(sides[0])} and width ${lab(sides[1])}.`;
        const working = [`$P = ${all.map(([a, b]) => `(${tex.poly([a, b])})`).join(' + ')}$`,
          `$x$ terms: $${all.map(([a], i) => tex.coef(a, 'x', i === 0)).join('')} = ${tex.coef(A, 'x', true)}$; numbers: $${all.map(([, b], i) => (i === 0 ? tex.num(b) : tex.signed(b))).join('')} = ${tex.num(B)}$`,
          `$P = ${tex.poly([A, B])}$`];
        if (r.chance(0.5)) {
          return {
            level: 3, calc: false,
            prompt: `${shape} Write an expression, in its simplest form, for the perimeter.`,
            figure,
            answer: {type: 'expr', value: plain.poly([A, B]), vars: ['x']},
            hint: 'The perimeter is the total of all the sides. Collect the $x$ terms and the numbers separately.',
            solution: [...working.slice(0, 2), `Perimeter $= (${tex.poly([A, B])})$ cm`]
          };
        }
        // every side positive and (for a triangle) shorter than the other two together
        const fits = x => { const L = all.map(([a, b]) => a * x + b), sum = L.reduce((s, l) => s + l, 0); return L.every(l => l > 0 && (!tri || 2 * l < sum)); };
        let X = r.int(3, 9);
        while (!fits(X)) X++;
        const P = A * X + B;
        return {
          level: 3, calc: false,
          prompt: `${shape} Find the perimeter when $x = ${X}$.`,
          figure,
          answer: {type: 'number', value: P, unit: 'cm'},
          hint: `Add the sides and collect like terms first. Then substitute $x = ${X}$.`,
          solution: [...working, `When $x = ${X}$: $P = ${A} \\times ${X}${B ? ` ${pm(B)}` : ''} = ${P}$ cm`]
        };
      }
    },
    {
      // Form an expression from a context (tickets, ages, a shop), then simplify it or evaluate it
      id: 'g-context', level: 3,
      make(r) {
        const kind = r.pick(['tickets', 'ages', 'shop']);
        const value = r.chance(0.5);
        if (kind === 'tickets') {
          const k = r.int(2, 6), [na, nc] = r.pick([[1, 2], [2, 1], [2, 2], [1, 3]]);
          const X = r.int(k + 3, 25), total = (na + nc) * X - nc * k;
          const what = `${WORD[na]} adult ticket${na > 1 ? 's' : ''} and ${WORD[nc]} child ticket${nc > 1 ? 's' : ''}`;
          const setup = `An adult ticket for a show costs RM $x$. A child ticket costs RM ${k} less than an adult ticket.`;
          const sum = [...Array(na).fill('x'), ...Array(nc).fill(`(x - ${k})`)].join(' + ');
          const lines = [`One child ticket costs $x - ${k}$ ringgit.`, `Total: $${sum} = ${tex.poly([na + nc, -nc * k])}$`];
          if (!value) {
            return {
              level: 3, calc: false,
              prompt: `${setup} Write an expression, in its simplest form, for the total cost, in ringgit, of ${what}.`,
              answer: {type: 'expr', value: plain.poly([na + nc, -nc * k]), vars: ['x']},
              hint: 'Write the cost of one child ticket in terms of $x$ first. Then add up every ticket.',
              solution: [...lines, `Total cost $= ${tex.poly([na + nc, -nc * k])}$ ringgit`]
            };
          }
          return {
            level: 3, calc: false,
            prompt: `${setup} Find the total cost of ${what} when an adult ticket costs RM ${X}.`,
            answer: {type: 'number', value: total, unit: 'RM'},
            hint: 'Find the price of a child ticket first, or write an expression for the total and substitute.',
            solution: [...lines, `When $x = ${X}$: $${na + nc} \\times ${X} - ${nc * k} = ${total}$`, `The total cost is RM ${total}.`]
          };
        }
        if (kind === 'ages') {
          const [name, his] = r.pick([['Ana', 'her'], ['Ravi', 'his'], ['Mei', 'her'], ['Tom', 'his']]);
          const k = r.int(2, 6), m = r.int(3, 4), X = r.int(8, 14), total = (m + 2) * X + k;
          const setup = `${name} is $x$ years old. ${his === 'her' ? 'Her' : 'His'} brother is $${k}$ years older than ${name}. Their mother is ${WORD[m] ?? 'four'} times as old as ${name}.`;
          const lines = [`Brother: $x + ${k}$; mother: $${m}x$`, `Total: $x + (x + ${k}) + ${m}x = ${m + 2}x + ${k}$`];
          if (!value) {
            return {
              level: 3, calc: false,
              prompt: `${setup} Write an expression, in its simplest form, for the total of their three ages.`,
              answer: {type: 'expr', value: `${m + 2}x+${k}`, vars: ['x']},
              hint: `Write the brother's age and the mother's age in terms of $x$. Then add all three ages.`,
              solution: [...lines, `Total of their ages $= ${m + 2}x + ${k}$ years`]
            };
          }
          return {
            level: 3, calc: false,
            prompt: `${setup} ${name} is $${X}$. Find the total of their three ages.`,
            answer: {type: 'number', value: total, unit: 'years'},
            hint: 'Write each age in terms of $x$, add them, then substitute. Or work out each age first.',
            solution: [...lines, `When $x = ${X}$: $${m + 2} \\times ${X} + ${k} = ${total}$`, `The total is ${total} years.`]
          };
        }
        const a = r.int(2, 5), b = r.int(1, 4), c = r.int(1, 4), d = r.int(2, 5);
        const X = r.int(3, 12) * 5, Y = r.int(2, 9) * 5, total = (a + c) * X + (b + d) * Y;
        const setup = `Pens cost $x$ cents each and rulers cost $y$ cents each. Ali buys $${a}$ pens and ${b === 1 ? 'one ruler' : `$${b}$ rulers`}. Bea buys ${c === 1 ? 'one pen' : `$${c}$ pens`} and $${d}$ rulers.`;
        const lines = [`Ali pays $${a}x + ${tex.coef(b, 'y', true)}$ cents and Bea pays $${tex.coef(c, 'x', true)} + ${d}y$ cents.`,
          `Total: $${a}x + ${tex.coef(b, 'y', true)} + ${tex.coef(c, 'x', true)} + ${d}y = ${a + c}x + ${b + d}y$`];
        if (!value) {
          return {
            level: 3, calc: false,
            prompt: `${setup} Write an expression, in its simplest form, for the total amount, in cents, that they pay.`,
            answer: {type: 'expr', value: `${a + c}x+${b + d}y`, vars: ['x', 'y']},
            hint: 'Write what each person pays, then collect the $x$ terms and the $y$ terms.',
            solution: [...lines, `They pay $${a + c}x + ${b + d}y$ cents altogether.`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `${setup} A pen costs $${X}$ cents and a ruler costs $${Y}$ cents. Find the total amount, in cents, that they pay.`,
          answer: {type: 'number', value: total, unit: 'cents'},
          hint: 'Count the pens and the rulers they buy altogether, then substitute the prices.',
          solution: [...lines, `$${a + c} \\times ${X} + ${b + d} \\times ${Y} = ${(a + c) * X} + ${(b + d) * Y} = ${total}$`, `They pay ${total} cents.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Colour code: x terms (and a terms) green, numbers pink, b terms blue, x² blue. Bags blue, sweets yellow.
  video: {
    scenes: [
      {
        chapter: 'Letters for numbers',
        layout: 'figure',
        figure: {view: [-0.6, 11.6, -0.5, 3.7], equal: true},
        beats: [
          {say: 'A bag holds some sweets, but we don\'t know how many. Let\'s call the number in each bag n.',
            do: [{title: 'Letters stand for numbers'},
              {draw: [{rect: [[0, 0], 2.2, 1.9], color: 'blue', fill: true}, {arc: [[1.1, 1.9], 0.55, 0, 180], color: 'blue'}, {label: [1.1, 2.5], text: '$n$', anchor: 'n'}]}]},
          {say: 'Three bags, all the same, and four loose sweets. Altogether that\'s three n plus four sweets.',
            do: [{draw: [{rect: [[3.2, 0], 2.2, 1.9], color: 'blue', fill: true}, {arc: [[4.3, 1.9], 0.55, 0, 180], color: 'blue'}, {label: [4.3, 2.5], text: '$n$', anchor: 'n'},
              {rect: [[6.4, 0], 2.2, 1.9], color: 'blue', fill: true}, {arc: [[7.5, 1.9], 0.55, 0, 180], color: 'blue'}, {label: [7.5, 2.5], text: '$n$', anchor: 'n'},
              {circle: [[9.9, 0.35], 0.28], color: 'yellow', fill: true}, {circle: [[10.6, 0.35], 0.28], color: 'yellow', fill: true},
              {circle: [[9.9, 1.05], 0.28], color: 'yellow', fill: true}, {circle: [[10.6, 1.05], 0.28], color: 'yellow', fill: true}]},
              {math: '3n + 4 \\qquad \\text{where } 3n \\text{ means } 3 \\times n', id: 'e'}]},
          {say: 'Suppose each bag holds five. Three fives are fifteen, plus four makes nineteen sweets.',
            do: [{draw: [0, 3.2, 6.4].flatMap(x0 => [[0.5, 0.45], [1.1, 0.45], [1.7, 0.45], [0.8, 1.05], [1.4, 1.05]].map(([dx, y]) => ({circle: [[x0 + dx, y], 0.22], color: 'yellow', fill: true})))},
              {replace: 'e', math: 'n = 5\\text{:} \\qquad 3 \\times 5 + 4 = 19'}]},
          {say: 'Putting a number in place of a letter is called substitution. The same expression works for any n.',
            do: [{replace: 'e', text: '$3n + 4$ works for **any** $n$. Putting in a value is called **substitution**.'}]}
        ]
      },
      {
        chapter: 'Writing expressions',
        layout: 'board',
        beats: [
          {say: 'Algebra has a shorthand. Three n means three times n, n squared is n times n, a b is a times b, and n over four is n divided by four.',
            do: [{title: 'Writing expressions'},
              {math: '3n = 3 \\times n \\qquad n^2 = n \\times n', id: 'n1'}, {math: 'ab = a \\times b \\qquad \\frac{n}{4} = n \\div 4', id: 'n2'}]},
          {say: 'Now words into algebra. Four less than three times n: start with three n, then take four away.',
            do: [{text: '“$4$ less than three times $n$”'}, {math: '3n - 4', id: 'a1'}, {box: 'a1'}]},
          {say: 'It is not four minus three n. That means three n less than four. With subtraction, order matters.',
            do: [{math: '4 - 3n', id: 'bad', note: 'this is $3n$ less than $4$'}, {strike: 'bad'}]},
          {say: 'Brackets show what to do first. Add two to n, then multiply by five: five lots of n plus two.',
            do: [{clear: 'board'}, {text: '“Add $2$ to $n$, then multiply by $5$”'}, {math: '5(n + 2)', id: 'a2', note: 'the bracket comes first'}]},
          {say: 'Your turn. Write an expression for seven less than double x.',
            do: [{clear: 'board'}, {text: '“$7$ less than double $x$”'}, {try: 'Write an expression for $7$ less than double $x$.', seconds: 6}]},
          {say: 'Double x is two x. Seven less than that is two x minus seven.',
            do: [{answer: '$2x - 7$'}]}
        ]
      },
      {
        chapter: 'Like terms',
        layout: 'figure',
        figure: {view: [-0.6, 8.6, -0.7, 4.1], equal: true},
        beats: [
          {say: 'Like terms have exactly the same letters and powers. As tiles: two x, plus three, plus x, plus one.',
            do: [{title: 'Like terms'},
              {draw: [{rect: [[0, 1.3], 0.8, 2.4], id: 'x1', color: 'green', fill: true, label: '$x$'}, {rect: [[1, 1.3], 0.8, 2.4], id: 'x2', color: 'green', fill: true, label: '$x$'},
                {rect: [[2.4, 1.3], 0.8, 0.8], id: 'u1', color: 'pink', fill: true, label: '$1$'}, {rect: [[3.4, 1.3], 0.8, 0.8], id: 'u2', color: 'pink', fill: true, label: '$1$'},
                {rect: [[4.4, 1.3], 0.8, 0.8], id: 'u3', color: 'pink', fill: true, label: '$1$'}, {rect: [[5.8, 1.3], 0.8, 2.4], id: 'x3', color: 'green', fill: true, label: '$x$'},
                {rect: [[7.2, 1.3], 0.8, 0.8], id: 'u4', color: 'pink', fill: true, label: '$1$'}]},
              {math: '\\cgreen{2x} + \\cpink{3} + \\cgreen{x} + \\cpink{1}', id: 'ex'}]},
          {say: 'Tiles with the same shape are like terms, so sort them. First the ones move together.',
            do: [{animate: {id: 'u1', to: {rect: [[3.4, -0.3], 0.8, 0.8]}, dur: 1.4}}, {animate: {id: 'u2', to: {rect: [[4.4, -0.3], 0.8, 0.8]}, dur: 1.4}, at: 0},
              {animate: {id: 'u3', to: {rect: [[5.4, -0.3], 0.8, 0.8]}, dur: 1.4}, at: 0}, {animate: {id: 'u4', to: {rect: [[6.4, -0.3], 0.8, 0.8]}, dur: 1.4}, at: 0}]},
          {say: 'Then the lone x joins the other two. Three x tiles and four ones: three x plus four, and no further.',
            do: [{animate: {id: 'x3', to: {rect: [[2, 1.3], 0.8, 2.4]}, dur: 1.6}},
              {draw: [{label: [1.4, 1.3], text: '$\\huge 3x$', anchor: 's', color: 'green'}, {label: [5.3, -0.3], text: '$\\huge 4$', anchor: 's', color: 'pink'}], at: 1.8},
              {replace: 'ex', math: '\\cgreen{2x} + \\cpink{3} + \\cgreen{x} + \\cpink{1} = \\cgreen{3x} + \\cpink{4}', at: 2.1}]}
        ]
      },
      {
        chapter: 'Collecting like terms',
        layout: 'board',
        beats: [
          {say: 'Simplify two a plus three b plus five a minus nine b. Each term owns the sign in front of it.',
            do: [{title: 'Collecting like terms'}, {math: '2a + 3b + 5a - 9b', id: 'q'}]},
          {say: 'Colour the like terms: a terms green, b terms blue, each with its sign.',
            do: [{replace: 'q', math: '\\cgreen{2a} \\cblue{\\,+\\,3b} \\cgreen{\\,+\\,5a} \\cblue{\\,-\\,9b}'}]},
          {say: 'Two a plus five a is seven a. Three b minus nine b is minus six b.',
            do: [{math: '\\cgreen{2a + 5a = 7a}', id: 'sa'}, {math: '\\cblue{3b - 9b = -6b}', id: 'sb'}]},
          {say: 'So the simplified expression is seven a minus six b.',
            do: [{math: '2a + 3b + 5a - 9b = 7a - 6b', id: 'ans'}, {box: 'ans'}]},
          {say: 'Powers matter. m squared and m are unlike terms, so collect them separately: four m squared minus m.',
            do: [{clear: 'board'}, {math: '6m^2 - 4m + 3m - 2m^2', id: 'q2'}, {math: '= 4m^2 - m', id: 'a2', note: '$6m^2 - 2m^2$ and $-4m + 3m$'}, {box: 'a2'}]},
          {say: 'Your turn. Simplify five x y plus three x minus two y x minus x.',
            do: [{clear: 'board'}, {math: '5xy + 3x - 2yx - x', id: 'tq'}, {try: 'Simplify $5xy + 3x - 2yx - x$.', seconds: 7}]},
          {say: 'y x is the same as x y, so those are like terms: three x y. Then three x minus x is two x.',
            do: [{answer: '$5xy - 2xy + 3x - x = 3xy + 2x$'}]}
        ]
      },
      {
        chapter: 'Substitution',
        layout: 'split',
        figure: {view: [-0.4, 7, -0.9, 3], equal: true},
        beats: [
          {say: 'A formula links quantities. The perimeter of a rectangle is P equals two l plus two w.',
            do: [{title: 'Substituting into a formula'},
              {draw: [{rect: [[0, 0], 5.6, 2.4], color: 'blue', fill: true}, {label: [2.8, 0], text: '$\\huge l$', anchor: 's', id: 'll'}, {label: [5.6, 1.2], text: '$\\huge w$', anchor: 'e', id: 'ww'}]},
              {math: 'P = 2l + 2w', id: 'f'}]},
          {say: 'This rectangle is seven centimetres by three. Replace each letter by its value, in brackets.',
            do: [{fade: 'll'}, {fade: 'ww'}, {draw: [{label: [2.8, 0], text: '$7$ cm', anchor: 's', color: 'pink'}, {label: [5.6, 1.2], text: '$3$ cm', anchor: 'e', color: 'pink'}]},
              {math: 'P = 2(7) + 2(3)', id: 's1'}]},
          {say: 'Multiply before adding: fourteen plus six. The perimeter is twenty centimetres.',
            do: [{math: '= 14 + 6', id: 's2'}, {math: '= 20 \\text{ cm}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Negative values',
        layout: 'board',
        beats: [
          {say: 'Negatives need care. Find two x squared minus three x, when x is minus two.',
            do: [{title: 'Substituting negatives'}, {math: '2x^2 - 3x \\quad \\text{when } x = -2', id: 'q'}]},
          {say: 'Put minus two in brackets wherever x appears.',
            do: [{math: '= 2(-2)^2 - 3(-2)', id: 's1'}]},
          {say: 'Powers first: minus two, squared, is plus four. So the first term is two times four.',
            do: [{math: '= 2 \\times 4 - 3 \\times (-2)', id: 's2', note: '$(-2)^2 = +4$'}]},
          {say: 'Minus three times minus two is plus six. Eight plus six is fourteen.',
            do: [{math: '= 8 + 6', id: 's3'}, {math: '= 14', id: 'ans'}, {box: 'ans'}]},
          {say: 'A common slip is squaring the two as well, which gives minus four squared. But only x is squared, so that is wrong.',
            do: [{math: '(-4)^2 - 3(-2) = 22', id: 'w', note: 'wrong: only $x$ is squared'}, {strike: 'w'}]},
          {say: 'Your turn. Find three a squared minus two b, when a is minus three and b is four.',
            do: [{clear: 'board'}, {math: '3a^2 - 2b', id: 'tq'}, {text: 'when $a = -3$ and $b = 4$'}, {try: 'Find $3a^2 - 2b$ when $a = -3$ and $b = 4$.', seconds: 7}]},
          {say: 'Minus three, squared, is nine, and three nines are twenty seven. Take away eight: nineteen.',
            do: [{answer: '$3(-3)^2 - 2(4) = 27 - 8 = 19$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1.2, 6.2, -0.9, 4.2], equal: true},
        beats: [
          {say: 'Exam style. A triangle has sides two x plus one, x plus five, and three x minus two centimetres.',
            do: [{title: 'Exam-style'},
              {draw: [{poly: [[0, 0], [5, 0], [2.5, 3.74]], color: 'blue', fill: true}, {label: [2.5, 0], text: '$3x - 2$', anchor: 's'},
                {label: [1.15, 1.95], text: '$2x + 1$', anchor: 'nw'}, {label: [3.85, 1.95], text: '$x + 5$', anchor: 'ne'}]}]},
          {say: 'Show that its perimeter is six x plus four. Then find the perimeter when x is four.',
            do: [{text: 'Show that the perimeter is $(6x + 4)$ cm. Find the perimeter when $x = 4$.'}]},
          {say: 'Add all three sides. The x terms make six x, and the numbers make four.',
            do: [{math: 'P = (2x + 1) + (x + 5) + (3x - 2)', id: 'p0'}, {math: '= 6x + 4', id: 'p1', note: '$2x + x + 3x$ and $1 + 5 - 2$'}, {box: 'p1'}]},
          {say: 'Substitute x equals four. Six fours are twenty four, plus four is twenty eight centimetres.',
            do: [{math: 'P = 6(4) + 4 = 28 \\text{ cm}', id: 'p2'}, {box: 'p2'}]},
          {say: 'Check: when x is four, the sides are nine, nine and ten. They add up to twenty eight.',
            do: [{draw: [{label: [2.5, 0.42], text: '$10$', anchor: 'c', color: 'pink'}, {label: [1.72, 1.56], text: '$9$', anchor: 'c', color: 'pink'}, {label: [3.28, 1.56], text: '$9$', anchor: 'c', color: 'pink'}]},
              {math: '9 + 9 + 10 = 28 \\quad \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'split',
        figure: {view: [-0.7, 4.3, -0.75, 5.45], equal: true},
        beats: [
          {say: 'Adding and multiplying are different. x plus x is two strips, one on top of the other: two x.',
            do: [{title: 'Adding or multiplying?'},
              {draw: [{rect: [[0, 4.5], 3, 0.75], color: 'green', fill: true, label: '$x$'}, {rect: [[0, 3.65], 3, 0.75], color: 'green', fill: true, label: '$x$'},
                {label: [3.1, 4.45], text: '$2x$', anchor: 'e', color: 'green'}]},
              {math: 'x + x = 2x', id: 'm1'}]},
          {say: 'But x times x is a square, x long and x wide. That\'s x squared.',
            do: [{draw: [{rect: [[0, 0], 3, 3], color: 'blue', fill: true, label: '$x^2$'}, {label: [1.5, 0], text: '$x$', anchor: 's'}, {label: [0, 1.5], text: '$x$', anchor: 'w'}]},
              {math: 'x \\times x = x^2', id: 'm2'}]},
          {say: 'A strip and a square are different shapes, so x squared plus two x can\'t be simplified.',
            do: [{math: 'x^2 + 2x', id: 'm3', note: 'unlike terms: leave it'}]},
          {say: 'Different letters work the same way. Two a plus three b is not five a b.',
            do: [{math: '2a + 3b = 5ab', id: 'w', note: 'wrong: unlike terms'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap. Letters stand for numbers. Collect only like terms, and keep each term\'s sign.',
            do: [{title: 'Recap'}, {list: ['Letters stand for numbers: $3n$ means $3 \\times n$', 'Collect **like terms** only, each with its sign']}]},
          {say: 'To substitute, put each value in brackets. Then do powers, then multiply, then add or subtract.',
            do: [{text: 'Substitute in brackets: powers, then $\\times$, then $+$ and $-$'}, {math: '2(-2)^2 - 3(-2) = 8 + 6 = 14', id: 'r'}, {box: 'r'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
