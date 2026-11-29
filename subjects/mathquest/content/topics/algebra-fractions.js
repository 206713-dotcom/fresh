// Algebraic fractions and rearranging (0580/0607 Extended E2.3.1–2, E2.5.3, E2.5.7): simplifying by factorising
// and cancelling factors, the four operations with algebraic fractions, fractional equations with numerical and
// linear algebraic denominators (some leading to quadratics), and changing the subject when it appears twice or
// under a power or root. Simple rearranging (subject once, no power) is left to linear-equations; factorising and
// solving quadratics are assumed from quadratics.
import {tex, plain, gcd, lcm, simplify} from '../../js/gen.js';

// Helpers
/** A bracket (ax + b) in TeX. */
const br = (a, b, v = 'x') => `(${tex.poly([a, b], v)})`;
/** The same bracket in parser syntax. */
const brP = (a, b, v = 'x') => `(${plain.poly([a, b], v)})`;
/** TeX fraction. */
const fr = (top, bottom) => `\\frac{${top}}{${bottom}}`;
/** Terms [[coef, power], …] written out WITHOUT collecting. */
const terms = (list, v = 'x') => {
  let out = '';
  for (const [c, p] of list) if (c) out += tex.term(c, v, p, out === '');
  return out || '0';
};
/** k times the bracket (x + c): 'x + c' when k = 1, '3x' when c = 0, '3(x + c)' otherwise. */
const timesBr = (k, c, v = 'x') => (k === 1 ? tex.poly([1, c], v) : c === 0 ? `${k}${v}` : `${k}${br(1, c, v)}`);
/** The product (x + a)(x + b) in TeX, with a bare x first when a constant is 0. */
const prodTex = (a, b, v = 'x') => {
  if (a === 0) return `${v}${br(1, b, v)}`;
  if (b === 0) return `${v}${br(1, a, v)}`;
  return `${br(1, a, v)}${br(1, b, v)}`;
};
/** Multiply two polynomials given as coefficient lists (highest power first). */
const mul = (p, q) => {
  const out = Array(p.length + q.length - 1).fill(0);
  p.forEach((a, i) => q.forEach((b, j) => { out[i + j] += a * b; }));
  return out;
};

const areaRect = {
  view: [-0.5, 9.6, -1.3, 3.5], equal: true,
  items: [
    {rect: [[0, 0], 6.6, 2.8], color: 'blue', fill: true},
    {label: [3.3, 1.4], text: 'area $(x^2 + 7x + 12)$ cm²'},
    {label: [3.3, -0.6], text: '$(x + 4)$ cm'},
    {label: [6.85, 1.4], text: 'width?', anchor: 'e', color: 'pink'}
  ]
};

// Video figure helpers
/** A fraction bar 6 long at height y: n equal pieces, the first m shaded. */
const bar = (y, n, m, color) => [
  {rect: [[0, y], (6 * m) / n, 0.7], color, fill: true},
  ...Array.from({length: n - 1}, (_, i) => ({seg: [[(6 * (i + 1)) / n, y], [(6 * (i + 1)) / n, y + 0.7]], color: 'muted'})),
  {rect: [[0, y], 6, 0.7], color: 'white'}
];
const barLabel = (y, text, color) => ({label: [-0.2, y + 0.35], text: text.replace('$', '$\\Large '), anchor: 'w', color});

/** A bar 6 long cut into n outlined pieces (no fill), at height y. */
const pieces = (y, n) => Array.from({length: n}, (_, i) => ({rect: [[(6 * i) / n, y], 6 / n, 0.8], color: 'white'}));

/** The graph of (x² − 9)/(x + 3): the line y = x − 3 with a gap at x = −3 (the hole is drawn separately). */
const HOLE_VIEW = {view: [-5.5, 5.5, -9, 3], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y'], equal: true};
const holeLine = [
  {fn: 'x-3', domain: [-5.5, -3.18], color: 'blue'},
  {fn: 'x-3', domain: [-2.82, 5.5], color: 'blue'},
  {label: [-5.3, 1.7], text: '$y = \\dfrac{x^2 - 9}{x + 3}$', anchor: 'e', color: 'blue'}
];
const hole = [
  {circle: [[-3, -6], 0.25], color: 'yellow', id: 'hole'},
  {label: [-2.75, -6.3], text: 'no value at $x = -3$', anchor: 'se', color: 'yellow'}
];

/** One box of a flow diagram, centred at (cx, cy). */
const box = (cx, cy, text, color) => ({rect: [[cx - 0.8, cy - 0.45], 1.6, 0.9], color, fill: true, label: text});
const TOP = 3.3, BOT = 1.0;

// Generator data
// A/(x + p) ± B/(x + q) = C with two distinct whole-number roots, neither of them excluded.
const QUAD_EQS = (() => {
  const out = [];
  for (let A = 1; A <= 6; A++) for (let B = 1; B <= 6; B++) for (let p = -4; p <= 4; p++) for (let q = -4; q <= 4; q++) {
    if (q === p) continue;
    for (const s of [1, -1]) for (let C = 1; C <= 3; C++) {
      // A(x + q) + sB(x + p) = C(x + p)(x + q)  →  Cx² + (C(p + q) − A − sB)x + (Cpq − Aq − sBp) = 0
      const a2 = C, a1 = C * (p + q) - A - s * B, a0 = C * p * q - A * q - s * B * p;
      const D = a1 * a1 - 4 * a2 * a0;
      if (D <= 0) continue;
      const sq = Math.sqrt(D);
      if (!Number.isInteger(sq)) continue;
      const r1 = (-a1 + sq) / (2 * a2), r2 = (-a1 - sq) / (2 * a2);
      if (!Number.isInteger(r1) || !Number.isInteger(r2)) continue;
      if ([r1, r2].some(x => x === -p || x === -q || Math.abs(x) > 9)) continue;
      out.push({A, B, p, q, s, C, roots: [r2, r1]});
    }
  }
  return out;
})();

// Journeys for g-journey: speeds x (km/h) and changes k, kept realistic for each traveller.
const JOURNEYS = [
  {who: 'A cyclist', verb: 'rides', x: [12, 24], k: [2, 6], h: [1, 2]},
  {who: 'A runner', verb: 'runs', x: [8, 14], k: [1, 3], h: [1, 2]},
  {who: 'A walker', verb: 'walks', x: [3, 6], k: [1, 2], h: [1, 3]},
  {who: 'A driver', verb: 'drives', x: [8, 14], k: [1, 4], h: [1, 2], scale: 5}
];

// Letter pairs [subject, other] for the rearranging generators (no e: it is a constant in the parser).
const LETTERS = [['x', 'y'], ['x', 'y'], ['t', 's'], ['p', 'q'], ['m', 'n'], ['u', 'w'], ['r', 'h']];

export default {
  id: 'algebra-fractions',
  title: 'Algebraic fractions and rearranging',
  unit: 'algebra',
  tier: 'extended',
  requires: ['quadratics', 'linear-equations'],
  syllabus: {'0580': ['E2.3', 'E2.5'], '0607': ['E2.3', 'E2.5']},
  summary: 'Simplify, add, multiply and divide algebraic fractions, solve equations with fractions in them, and rearrange formulae where the subject appears twice or under a root.',

  learn: {
    intro: 'Formulae in science are full of fractions with letters in them: lenses, electrical circuits, average speeds. Simplifying them, combining them and rearranging them is how a formula becomes an answer.',
    sections: [
      {
        title: 'Simplifying: factorise, then cancel',
        body: [
          'An **algebraic fraction** follows the same rules as a number fraction. You simplify $\\frac{6}{8}$ by writing it as $\\frac{2 \\times 3}{2 \\times 4}$ and cancelling the common **factor** $2$. In the same way, $\\frac{3(x + 1)}{5(x + 1)} = \\frac{3}{5}$, because $(x + 1)$ multiplies the whole top and the whole bottom.',
          'So the method is: factorise the top and the bottom completely, then cancel anything that is a factor of both: a number, a letter or a whole bracket. $$\\frac{x^2 - 2x}{x^2 - 5x + 6} = \\frac{x(x - 2)}{(x - 2)(x - 3)} = \\frac{x}{x - 3}$$',
          'A fraction has no value where its bottom is zero. $\\frac{x^2 - 9}{x + 3}$ and $x - 3$ are equal for every $x$ except $x = -3$: their graphs are the same straight line, but the fraction\'s graph has a hole at $x = -3$.'
        ],
        formula: '\\frac{ac}{bc} = \\frac{a}{b} \\quad (b, c \\neq 0)',
        tip: 'Only factors cancel, never terms. $\\frac{x + 3}{x + 5}$ does not simplify: put $x = 10$ and you get $\\frac{13}{15}$, not $\\frac{3}{5}$.'
      },
      {
        title: 'Multiplying, dividing, adding and subtracting',
        body: [
          'To **multiply**, multiply the tops and multiply the bottoms, then cancel: $\\frac{3a}{4} \\times \\frac{9a}{10} = \\frac{27a^2}{40}$. To **divide**, flip the second fraction and multiply: $\\frac{3a}{4} \\div \\frac{9a}{10} = \\frac{3a}{4} \\times \\frac{10}{9a} = \\frac{30a}{36a} = \\frac{5}{6}$. When there are brackets, factorise first: whole brackets often cancel before you multiply anything out.',
          'To **add** or **subtract**, you need a **common denominator**, exactly as with $\\frac{1}{3} + \\frac{1}{2} = \\frac{2}{6} + \\frac{3}{6}$. Multiply the top and bottom of each fraction so that the bottoms match, then add the tops: $$\\frac{x}{3} + \\frac{x - 4}{2} = \\frac{2x}{6} + \\frac{3(x - 4)}{6} = \\frac{5x - 12}{6}$$',
          'Keep brackets on the top until you expand them. A minus sign in front of a fraction applies to its **whole** top: $\\frac{2x}{3} - \\frac{x - 5}{2} = \\frac{4x - 3(x - 5)}{6} = \\frac{x + 15}{6}$.',
          'With letters on the bottom, the common denominator is usually the product of the two bottoms. Leave it factorised: $$\\frac{1}{x - 2} + \\frac{x + 1}{x - 3} = \\frac{(x - 3) + (x + 1)(x - 2)}{(x - 2)(x - 3)} = \\frac{x^2 - 5}{(x - 2)(x - 3)}$$'
        ],
        formula: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}',
        tip: 'Never add the tops and add the bottoms: $\\frac{1}{x} + \\frac{1}{y}$ is $\\frac{x + y}{xy}$, not $\\frac{2}{x + y}$. Test with $x = y = 1$: the sum is $2$, not $1$.'
      },
      {
        title: 'Equations with fractions',
        body: [
          'In an **equation** you can get rid of the fractions altogether: multiply **every term** on both sides by the common denominator, then solve what is left. For $\\frac{x}{4} + \\frac{x}{6} = 5$, multiplying by $12$ gives $3x + 2x = 60$, so $x = 12$.',
          'With letters on the bottom, multiply by the product of the denominators. $\\frac{x}{2x + 1} = 4$ becomes $x = 4(2x + 1)$, so $x = 8x + 4$ and $x = -\\frac{4}{7}$. With two algebraic denominators you often get a quadratic, which you solve by factorising or with the quadratic formula.',
          'Then look back at the **original** equation. Any value that would make a denominator zero must be rejected.'
        ],
        tip: 'Multiply **every** term, including a number on its own: $\\frac{x}{2} + 3 = \\frac{x}{5}$ times $10$ is $5x + 30 = 2x$, not $5x + 3 = 2x$.'
      },
      {
        title: 'Changing the subject',
        body: [
          '**When the subject appears twice**, clear any fractions and expand. Then collect every term containing the subject on one side and everything else on the other, factorise the subject out, and divide. $$y = \\frac{x + 3}{x - 1} \\quad\\Rightarrow\\quad xy - y = x + 3 \\quad\\Rightarrow\\quad x(y - 1) = y + 3 \\quad\\Rightarrow\\quad x = \\frac{y + 3}{y - 1}$$',
          '**When there is a power or a root**, undo the operations in reverse order: squaring undoes a square root, and a square root undoes a square. For $T = 2\\pi\\sqrt{\\frac{l}{g}}$, divide by $2\\pi$, square, then multiply by $g$: $l = \\frac{gT^2}{4\\pi^2}$.',
          'Taking a square root gives two answers, $\\pm$, unless the quantity must be positive, such as a length or a time.'
        ],
        tip: 'If the subject is in two places, the step that turns two $x$s into one is always **factorising**. Look for it.'
      }
    ],
    keyFacts: [
      {label: 'Cancel common factors only', tex: '\\frac{ac}{bc} = \\frac{a}{b}'},
      {label: 'Multiplying fractions', tex: '\\frac{a}{b} \\times \\frac{c}{d} = \\frac{ac}{bd}'},
      {label: 'Dividing: flip the second fraction and multiply', tex: '\\frac{a}{b} \\div \\frac{c}{d} = \\frac{a}{b} \\times \\frac{d}{c}'},
      {label: 'Adding with a common denominator', tex: '\\frac{a}{b} + \\frac{c}{d} = \\frac{ad + bc}{bd}'},
      {label: 'Subject twice: collect, factorise, divide', tex: 'ax - bx = c \\quad\\Rightarrow\\quad x = \\frac{c}{a - b}'}
    ]
  },

  examples: [
    {
      title: 'Subtracting fractions',
      level: 1,
      question: 'Write $\\frac{2x}{3} - \\frac{x - 5}{2}$ as a single fraction in its simplest form.',
      steps: [
        {text: 'The denominators are $3$ and $2$, so use $6$: the smallest number both divide into. Multiply the top and bottom of each fraction to make sixths.', tex: '\\frac{2x}{3} = \\frac{4x}{6}, \\qquad \\frac{x - 5}{2} = \\frac{3(x - 5)}{6}'},
        {text: 'The bottoms now match, so subtract the tops. Keep the bracket: the minus sign applies to the **whole** of $3(x - 5)$.', tex: '\\frac{4x - 3(x - 5)}{6}'},
        {text: 'Expand carefully: $-3 \\times (-5) = +15$. Then collect like terms.', tex: '= \\frac{4x - 3x + 15}{6} = \\frac{x + 15}{6}'},
        {text: 'Check with $x = 1$. The question gives $\\frac{2}{3} - \\frac{-4}{2} = \\frac{2}{3} + 2 = \\frac{8}{3}$, and the answer gives $\\frac{16}{6} = \\frac{8}{3}$ too.', tex: '\\frac{8}{3} = \\frac{8}{3} \\quad \\checkmark'}
      ],
      answer: '$\\frac{x + 15}{6}$'
    },
    {
      title: 'The subject appears twice',
      level: 2,
      question: 'Make $x$ the subject of $y = \\frac{x + 3}{x - 1}$.',
      steps: [
        {text: 'Clear the fraction first: multiply both sides by $(x - 1)$. Now nothing is on the bottom.', tex: 'y(x - 1) = x + 3'},
        {text: 'Expand the bracket so that each $x$ is in a term of its own.', tex: 'xy - y = x + 3'},
        {text: 'Collect the terms containing $x$ on the left and the rest on the right: subtract $x$ and add $y$ on both sides.', tex: 'xy - x = y + 3'},
        {text: 'There are still two $x$s, so factorise $x$ out. Now there is only one.', tex: 'x(y - 1) = y + 3'},
        {text: 'Divide both sides by $(y - 1)$.', tex: 'x = \\frac{y + 3}{y - 1}'},
        {text: 'Check with $x = 3$: the formula gives $y = \\frac{6}{2} = 3$, and the new formula gives back $x = \\frac{3 + 3}{3 - 1} = 3$.', tex: 'x = 3 \\quad \\checkmark'}
      ],
      answer: '$x = \\frac{y + 3}{y - 1}$'
    },
    {
      title: 'Exam-style: an equation with two fractions',
      level: 3,
      question: 'Solve the equation $\\frac{2}{x + 2} + \\frac{3}{2x - 1} = 1$.',
      steps: [
        {text: 'Multiply every term, including the $1$ on the right, by both denominators, $(x + 2)(2x - 1)$. Each fraction loses its own bottom.', tex: '2(2x - 1) + 3(x + 2) = (x + 2)(2x - 1)'},
        {text: 'Expand both sides.', tex: '4x - 2 + 3x + 6 = 2x^2 - x + 4x - 2'},
        {text: 'Collect like terms on each side.', tex: '7x + 4 = 2x^2 + 3x - 2'},
        {text: 'There is an $x^2$ term, so this is a quadratic: put everything on one side, then divide by $2$.', tex: '2x^2 - 4x - 6 = 0 \\quad\\Rightarrow\\quad x^2 - 2x - 3 = 0'},
        {text: 'Factorise: $-3$ and $1$ multiply to $-3$ and add to $-2$.', tex: '(x - 3)(x + 1) = 0'},
        {text: 'Neither answer makes a denominator zero (that needs $x = -2$ or $x = \\frac{1}{2}$), so both stand. Check $x = 3$: $\\frac{2}{5} + \\frac{3}{5} = 1$.', tex: 'x = 3 \\quad\\text{or}\\quad x = -1'}
      ],
      answer: '$x = 3$ or $x = -1$'
    }
  ],

  mistakes: [
    {
      wrong: 'Cancelling terms instead of factors: $\\frac{x + 3}{x + 5} = \\frac{3}{5}$.',
      right: 'Only a factor of the **whole** top and the **whole** bottom cancels. $\\frac{x + 3}{x + 5}$ has no common factor, so it does not simplify; $\\frac{3x + 6}{5x + 10} = \\frac{3(x + 2)}{5(x + 2)} = \\frac{3}{5}$ does.',
      why: 'The $x$s are added, not multiplied, so they are not factors. Put $x = 10$: the fraction is $\\frac{13}{15}$, which is not $\\frac{3}{5}$.'
    },
    {
      wrong: 'Adding the tops and adding the bottoms: $\\frac{1}{x} + \\frac{1}{y} = \\frac{2}{x + y}$.',
      right: 'Use a common denominator: $\\frac{1}{x} + \\frac{1}{y} = \\frac{y}{xy} + \\frac{x}{xy} = \\frac{x + y}{xy}$.',
      why: 'Fractions can only be added once their bottoms match. Test with $x = y = 1$: $1 + 1 = 2$, but $\\frac{2}{1 + 1} = 1$.'
    },
    {
      wrong: 'Losing the bracket when subtracting: $\\frac{x}{2} - \\frac{x - 3}{4} = \\frac{2x - x - 3}{4}$.',
      right: 'Keep the bracket: $\\frac{x}{2} - \\frac{x - 3}{4} = \\frac{2x - (x - 3)}{4} = \\frac{x + 3}{4}$.',
      why: 'The minus sign applies to the whole top of the second fraction, and $-(x - 3) = -x + 3$. Test with $x = 3$: the question is worth $\\frac{3}{2}$, and $\\frac{x + 3}{4} = \\frac{6}{4}$ agrees, but $\\frac{x - 3}{4} = 0$ does not.'
    }
  ],

  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Simplify $\\frac{6x^2}{9x}$.',
      answer: {type: 'expr', value: '2x/3', vars: ['x']},
      hint: 'Find the biggest factor that the top and the bottom share: a number part and a letter part.',
      solution: ['$6x^2 = 3x \\times 2x$ and $9x = 3x \\times 3$, so the common factor is $3x$.', '$\\frac{6x^2}{9x} = \\frac{2x}{3}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Write $\\frac{x}{3} + \\frac{x}{4}$ as a single fraction.',
      answer: {type: 'expr', value: '7x/12', vars: ['x']},
      hint: 'Use a common denominator: the smallest number that both $3$ and $4$ divide into.',
      solution: ['The common denominator is $12$.', '$\\frac{x}{3} + \\frac{x}{4} = \\frac{4x}{12} + \\frac{3x}{12}$', '$= \\frac{7x}{12}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Simplify $\\frac{2a}{3} \\div \\frac{8a}{9}$.',
      answer: {type: 'number', value: 0.75, exact: '3/4'},
      hint: 'To divide by a fraction, flip it and multiply. Then cancel.',
      solution: ['$\\frac{2a}{3} \\div \\frac{8a}{9} = \\frac{2a}{3} \\times \\frac{9}{8a}$', '$= \\frac{18a}{24a}$', 'The $a$s cancel, and $\\frac{18}{24} = \\frac{3}{4}$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Which of these fractions simplifies to $\\frac{3}{5}$?',
      answer: {type: 'mcq', choices: ['$\\frac{3x + 6}{5x + 10}$', '$\\frac{x + 3}{x + 5}$', '$\\frac{3x + 1}{5x + 1}$', '$\\frac{x^2 + 3}{x^2 + 5}$'], correct: 0,
        why: {1: 'The $x$s are added, not multiplied, so they do not cancel. With $x = 10$ the fraction is $\\frac{13}{15}$, not $\\frac{3}{5}$.',
          2: 'The $+1$s are terms, not factors, so they cannot be cancelled. With $x = 1$ the fraction is $\\frac{4}{6} = \\frac{2}{3}$.',
          3: 'The $x^2$ terms are added, not multiplied, so they do not cancel. With $x = 1$ the fraction is $\\frac{4}{6}$.'}},
      hint: 'Try to factorise the top and the bottom of each one. Only a factor of the whole top and the whole bottom can cancel.',
      solution: ['$\\frac{3x + 6}{5x + 10} = \\frac{3(x + 2)}{5(x + 2)}$', 'The common factor $(x + 2)$ cancels, leaving $\\frac{3}{5}$.', 'None of the others has a common factor, so none of them simplifies.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Solve $\\frac{x}{4} + \\frac{x}{6} = 5$.',
      answer: {type: 'number', value: 12},
      hint: 'Multiply every term by a number that both $4$ and $6$ divide into.',
      solution: ['Multiply every term by $12$: $3x + 2x = 60$', '$5x = 60$', '$x = 12$']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Lena multiplies every term of $\\frac{x}{2} + 3 = \\frac{x}{5}$ by $10$. Which equation should she get?',
      answer: {type: 'mcq', choices: ['$5x + 30 = 2x$', '$5x + 3 = 2x$', '$2x + 30 = 5x$', '$x + 3 = x$'], correct: 0,
        why: {1: 'Every term must be multiplied, including the $3$ on its own: $10 \\times 3 = 30$.',
          2: 'Ten halves make five, so $10 \\times \\frac{x}{2} = 5x$, and $10 \\times \\frac{x}{5} = 2x$. These are the wrong way round.',
          3: 'Crossing out the denominators is not the same as multiplying by $10$: $10 \\times \\frac{x}{2} = 5x$, not $x$.'}},
      hint: 'Work out $10 \\times \\frac{x}{2}$, then $10 \\times 3$, then $10 \\times \\frac{x}{5}$.',
      solution: ['$10 \\times \\frac{x}{2} = 5x$, $10 \\times 3 = 30$ and $10 \\times \\frac{x}{5} = 2x$.', 'So $5x + 30 = 2x$, which gives $3x = -30$ and $x = -10$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Simplify fully $\\frac{x^2 - 9}{x^2 + 5x + 6}$.',
      answer: {type: 'expr', value: '(x-3)/(x+2)', vars: ['x']},
      hint: 'Factorise the top and the bottom first, then look for a bracket that appears in both.',
      solution: ['$x^2 - 9 = (x - 3)(x + 3)$, a difference of two squares.', '$x^2 + 5x + 6 = (x + 2)(x + 3)$', '$\\frac{(x - 3)(x + 3)}{(x + 2)(x + 3)} = \\frac{x - 3}{x + 2}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Simplify fully $\\frac{2x^2 + 5x - 3}{4x^2 - 1}$.',
      answer: {type: 'expr', value: '(x+3)/(2x+1)', vars: ['x']},
      hint: 'The bottom is a difference of two squares. The top factorises into two brackets, and one of them is also on the bottom.',
      solution: ['$2x^2 + 5x - 3 = (2x - 1)(x + 3)$', '$4x^2 - 1 = (2x - 1)(2x + 1)$', 'Cancel the common factor $(2x - 1)$: $\\frac{x + 3}{2x + 1}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Write $\\frac{2}{x + 1} + \\frac{3}{x - 2}$ as a single fraction.',
      answer: {type: 'expr', value: '(5x-1)/((x+1)(x-2))', vars: ['x']},
      hint: 'Use $(x + 1)(x - 2)$ as the common denominator. What must each top be multiplied by?',
      solution: ['$= \\frac{2(x - 2) + 3(x + 1)}{(x + 1)(x - 2)}$', '$= \\frac{2x - 4 + 3x + 3}{(x + 1)(x - 2)}$', '$= \\frac{5x - 1}{(x + 1)(x - 2)}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Write $\\frac{x}{2} - \\frac{x - 3}{4}$ as a single fraction.',
      answer: {type: 'mcq', choices: ['$\\frac{x + 3}{4}$', '$\\frac{x - 3}{4}$', '$\\frac{3}{8}$', '$-\\frac{3}{2}$'], correct: 0,
        why: {1: 'The minus sign applies to the whole top $(x - 3)$, so $-(x - 3) = -x + 3$.',
          2: 'With $8$ on the bottom, the tops must change too: $\\frac{x}{2} = \\frac{4x}{8}$ and $\\frac{x - 3}{4} = \\frac{2(x - 3)}{8}$.',
          3: 'You cannot subtract the tops and the bottoms separately. Make the bottoms the same first.'}},
      hint: 'Change $\\frac{x}{2}$ into quarters, then subtract the whole of the second top.',
      solution: ['$\\frac{x}{2} = \\frac{2x}{4}$', '$\\frac{2x - (x - 3)}{4} = \\frac{2x - x + 3}{4}$', '$= \\frac{x + 3}{4}$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Solve $\\frac{3}{x - 2} = \\frac{5}{x + 2}$.',
      answer: {type: 'number', value: 8},
      hint: 'Multiply both sides by $(x - 2)(x + 2)$. This is the same as cross-multiplying.',
      solution: ['$3(x + 2) = 5(x - 2)$', '$3x + 6 = 5x - 10$', '$16 = 2x$, so $x = 8$.', 'Check: $\\frac{3}{6} = \\frac{5}{10} = \\frac{1}{2}$ $\\checkmark$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Make $x$ the subject of $ax - 3 = bx + 5$.',
      answer: {type: 'expr', value: '8/(a-b)', vars: ['a', 'b']},
      hint: 'Get both $x$ terms on the same side and the numbers on the other. Then factorise $x$ out.',
      solution: ['$ax - bx = 5 + 3$', '$x(a - b) = 8$', '$x = \\frac{8}{a - b}$']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'Make $x$ the subject of $y = \\sqrt{\\frac{x + 4}{3}}$.',
      answer: {type: 'expr', value: '3y^2-4', vars: ['y']},
      hint: 'Undo the square root first, by squaring both sides.',
      solution: ['Square both sides: $y^2 = \\frac{x + 4}{3}$', 'Multiply both sides by $3$: $3y^2 = x + 4$', 'Subtract $4$: $x = 3y^2 - 4$']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'A rectangle has area $(x^2 + 7x + 12)$ cm² and length $(x + 4)$ cm. Find an expression for its width.',
      figure: areaRect,
      answer: {type: 'expr', value: 'x+3', vars: ['x']},
      hint: 'Width = area ÷ length. Write it as a fraction, then factorise the top.',
      solution: ['Width $= \\frac{x^2 + 7x + 12}{x + 4}$', '$= \\frac{(x + 3)(x + 4)}{x + 4}$', '$= x + 3$, so the width is $(x + 3)$ cm.']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'Solve $\\frac{x}{x + 2} = \\frac{3}{x - 6}$. Give your answers correct to $2$ decimal places.',
      answer: {type: 'set', values: [(9 + Math.sqrt(105)) / 2, (9 - Math.sqrt(105)) / 2], dp: 2},
      hint: 'Multiply both sides by $(x + 2)(x - 6)$, rearrange into a quadratic equal to zero, then use the quadratic formula.',
      solution: ['$x(x - 6) = 3(x + 2)$', '$x^2 - 6x = 3x + 6$, so $x^2 - 9x - 6 = 0$', '$x = \\frac{9 \\pm \\sqrt{81 + 24}}{2} = \\frac{9 \\pm \\sqrt{105}}{2}$', '$x = 9.62$ or $x = -0.62$ (2 d.p.)']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Solve $\\frac{3}{x} + \\frac{4}{x + 2} = 1$.',
      answer: {type: 'set', values: [6, -1]},
      hint: 'Multiply every term, including the $1$, by $x(x + 2)$. You should get a quadratic.',
      solution: ['$3(x + 2) + 4x = x(x + 2)$', '$7x + 6 = x^2 + 2x$', '$x^2 - 5x - 6 = 0$, so $(x - 6)(x + 1) = 0$', '$x = 6$ or $x = -1$. Neither makes a denominator zero.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Simplify fully $\\frac{x^2 - 16}{x^2 + x - 12} \\times \\frac{x - 3}{2x - 8}$.',
      answer: {type: 'number', value: 0.5, exact: '1/2'},
      hint: 'Factorise all four parts before you multiply anything, then cancel brackets that appear on the top and the bottom.',
      solution: ['$x^2 - 16 = (x - 4)(x + 4)$, $x^2 + x - 12 = (x + 4)(x - 3)$ and $2x - 8 = 2(x - 4)$.', '$\\frac{(x - 4)(x + 4)}{(x + 4)(x - 3)} \\times \\frac{x - 3}{2(x - 4)}$', 'Every bracket cancels, leaving $\\frac{1}{2}$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'Make $x$ the subject of $y = \\frac{2x + 1}{x - 3}$.',
      answer: {type: 'expr', value: '(3y+1)/(y-2)', vars: ['y']},
      hint: 'Multiply both sides by $(x - 3)$ and expand. Then collect the $x$ terms on one side and factorise.',
      solution: ['$y(x - 3) = 2x + 1$', '$xy - 3y = 2x + 1$', '$xy - 2x = 3y + 1$', '$x(y - 2) = 3y + 1$, so $x = \\frac{3y + 1}{y - 2}$']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'For a lens, $\\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}$, where $f$ is the focal length, $u$ is the distance to the object and $v$ is the distance to the image. Make $v$ the subject of the formula.',
      answer: {type: 'expr', value: 'u*f/(u-f)', vars: ['f', 'u']},
      hint: 'Get $\\frac{1}{v}$ on its own, write the other side as a single fraction, then turn both sides upside down.',
      solution: ['$\\frac{1}{v} = \\frac{1}{f} - \\frac{1}{u}$', '$\\frac{1}{v} = \\frac{u - f}{fu}$', '$v = \\frac{fu}{u - f}$']
    },
    {
      id: 'q20', level: 3, calc: false,
      prompt: 'Ali cycles $30$ km at $x$ km/h, then $10$ km uphill at $(x - 5)$ km/h. The whole journey takes $3$ hours. Show that $3x^2 - 55x + 150 = 0$, and solve this equation to find $x$.',
      answer: {type: 'number', value: 15, unit: 'km/h'},
      hint: 'Time = distance ÷ speed. Add the two times, set the total equal to $3$, then multiply every term by $x(x - 5)$.',
      solution: ['$\\frac{30}{x} + \\frac{10}{x - 5} = 3$', '$30(x - 5) + 10x = 3x(x - 5)$', '$40x - 150 = 3x^2 - 15x$, so $3x^2 - 55x + 150 = 0$', '$(x - 15)(3x - 10) = 0$, so $x = 15$ or $x = \\frac{10}{3}$', 'The uphill speed $x - 5$ must be positive, so $x > 5$. That rules out $x = \\frac{10}{3}$, so $x = 15$ km/h.']
    }
  ],

  generators: [
    {
      // (c1·v + p)/a ± (c2·v + q)/b as one fraction, numerical denominators
      id: 'g-add-numeric', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'y', 'a', 'n']);
        let [a, b] = r.pick([[2, 3], [3, 4], [2, 5], [3, 5], [4, 6], [2, 6], [4, 5], [3, 6], [2, 4], [5, 2], [3, 2], [4, 3], [6, 4]]);
        const plainTops = r.chance(0.3);
        let c1 = plainTops ? r.pick([1, 2, 3]) : r.pick([1, 1, 2, 3]), c2 = plainTops ? 1 : r.pick([1, 1, 2]);
        let p = plainTops ? 0 : r.nonzero(-6, 6), q = plainTops ? 0 : r.nonzero(-6, 6);
        while (gcd(c1, a) > 1 && p === 0) c1++;          // keep the given fractions in lowest terms
        const minus = r.chance(0.45), s = minus ? -1 : 1;
        const L = lcm(a, b);
        if (minus && (L / a) * c1 - (L / b) * c2 <= 0) [a, b, c1, c2, p, q] = [b, a, c2, c1, q, p];   // keep a positive x term
        if (minus && (L / a) * c1 - (L / b) * c2 === 0) c1 += 1;
        const ka = L / a, kb = L / b;
        const X = ka * c1 + s * kb * c2, K = ka * p + s * kb * q;
        const g = gcd(gcd(X, K), L);
        const top1 = tex.poly([c1, p], v), top2 = tex.poly([c2, q], v);
        const lhs = `${fr(top1, a)} ${minus ? '-' : '+'} ${fr(top2, b)}`;
        const isSum2 = q !== 0;
        const sc1 = ka === 1 ? top1 : p === 0 ? tex.term(ka * c1, v) : `${ka}${br(c1, p, v)}`;
        const sc2raw = kb === 1 ? top2 : q === 0 ? tex.term(kb * c2, v) : `${kb}${br(c2, q, v)}`;
        const sc2 = minus && kb === 1 && isSum2 ? `(${top2})` : sc2raw;
        const ansTex = L / g === 1 ? tex.poly([X / g, K / g], v) : fr(tex.poly([X / g, K / g], v), L / g);
        const ansPlain = L / g === 1 ? plain.poly([X / g, K / g], v) : `(${plain.poly([X / g, K / g], v)})/${L / g}`;
        return {
          level: 1, calc: false,
          prompt: `Write $${lhs}$ as a single fraction in its simplest form.`,
          answer: {type: 'expr', value: ansPlain, vars: [v]},
          hint: minus && isSum2 ? `Use a common denominator of $${L}$. The minus sign applies to the **whole** top of the second fraction.`
            : `Use a common denominator: the smallest number that both $${a}$ and $${b}$ divide into.`,
          solution: [
            `The lowest common denominator of $${a}$ and $${b}$ is $${L}$.`,
            `$${lhs} = ${fr(`${sc1} ${minus ? '-' : '+'} ${sc2}`, L)}$`,
            (() => {
              const e1 = fr(terms([[ka * c1, 1], [ka * p, 0], [s * kb * c2, 1], [s * kb * q, 0]], v), L), e2 = fr(tex.poly([X, K], v), L);
              return e1 === e2 ? `$= ${e1}$` : `$= ${e1} = ${e2}$`;
            })(),
            ...(g > 1 ? [`Divide the top and the bottom by $${g}$: $${ansTex}$`] : [])
          ]
        };
      }
    },
    {
      // (p·v^m)/q × or ÷ (s·v)/t, cancelling numbers and letters
      id: 'g-times-divide', level: 1,
      make(r) {
        const v = r.pick(['a', 'a', 'x', 'y', 'm']);
        const divide = r.chance(0.6);
        const m = divide ? r.pick([1, 1, 2]) : 1;
        let p = r.int(2, 9), q = r.int(2, 9), s = r.int(2, 9), t = r.int(2, 12);
        while (gcd(p, q) !== 1 || p === q) q = q === 9 ? 2 : q + 1;
        while (gcd(s, t) !== 1 || s === t) t = t === 12 ? 2 : t + 1;
        const f1 = fr(tex.term(p, v, m), q), f2 = fr(tex.term(s, v), t);
        if (!divide) {
          const [N, D] = simplify(p * s, q * t);
          const raw = fr(tex.term(p * s, v, 2), q * t);
          const ans = D === 1 ? tex.term(N, v, 2) : fr(tex.term(N, v, 2), D);
          return {
            level: 1, calc: false,
            prompt: `Simplify $${f1} \\times ${f2}$.`,
            answer: {type: 'expr', value: D === 1 ? plain.term(N, v, 2) : `${plain.term(N, v, 2)}/${D}`, vars: [v]},
            hint: 'Multiply the tops together and the bottoms together, then cancel any common factor.',
            solution: [`$${f1} \\times ${f2} = ${fr(`${p} \\times ${s} \\times ${v}^2`, `${q} \\times ${t}`)} = ${raw}$`,
              ...(N !== p * s ? [`Cancel the common factor $${(p * s) / N}$: $${ans}$`] : [`Nothing cancels, so the answer is $${ans}$.`])]
          };
        }
        const flipped = fr(t, tex.term(s, v));
        const raw = fr(tex.term(p * t, v, m), tex.term(q * s, v));
        const [N, D] = simplify(p * t, q * s);
        if (m === 1) {
          const ans = tex.frac(N, D);
          return {
            level: 1, calc: false,
            prompt: `Simplify $${f1} \\div ${f2}$.`,
            answer: D === 1 ? {type: 'number', value: N} : {type: 'number', value: N / D, exact: `${N}/${D}`},
            hint: 'To divide by a fraction, flip it and multiply. Then cancel the letters and the numbers.',
            solution: [`$${f1} \\div ${f2} = ${f1} \\times ${flipped} = ${raw}$`,
              N === p * t ? `The $${v}$s cancel, and nothing else does, so the answer is $${ans}$.` : `The $${v}$s cancel, and $${fr(p * t, q * s)} = ${ans}$.`]
          };
        }
        const ans = D === 1 ? tex.term(N, v) : fr(tex.term(N, v), D);
        return {
          level: 1, calc: false,
          prompt: `Simplify $${f1} \\div ${f2}$.`,
          answer: {type: 'expr', value: D === 1 ? plain.term(N, v) : `${plain.term(N, v)}/${D}`, vars: [v]},
          hint: `To divide by a fraction, flip it and multiply. Remember that $${v}^2 \\div ${v} = ${v}$.`,
          solution: [`$${f1} \\div ${f2} = ${f1} \\times ${flipped} = ${raw}$`,
            `Cancel one $${v}$${N !== p * t ? ` and the common factor $${(p * t) / N}$` : ''}: $${ans}$`]
        };
      }
    },
    {
      // (px + b)(x + a) over (x + c)(x + a), k(x + a) or x(x + a), all expanded: factorise and cancel
      id: 'g-simplify', level: 2,
      make(r) {
        const a = r.nonzero(-6, 6);
        const topKind = r.pick(['lin', 'lin', 'lin', 'x']);
        const botKind = r.pick(['lin', 'lin', 'lin', 'k', 'x']);
        let pT = topKind === 'x' ? 1 : r.pick([1, 1, 1, 2, 3]);
        let bT = topKind === 'x' ? 0 : r.nonzero(-7, 7);
        while (gcd(pT, bT) !== 1 && bT !== 0) bT += bT > 0 ? 1 : -1;
        const k = r.int(2, 6);
        let c = botKind === 'lin' ? r.nonzero(-7, 7) : 0;
        if (botKind === 'lin' && pT === 1 && c === bT) c = c === 7 ? -3 : c + 1;      // top and bottom must differ
        const B = botKind === 'lin' ? [1, c] : botKind === 'x' ? [1, 0] : [0, k];
        if (topKind === 'x' && botKind === 'x') B.splice(0, 2, 1, a === 5 ? 2 : a + 1);
        const top = mul([pT, bT], [1, a]), bot = mul(B, [1, a]);
        const common = br(1, a);
        const topF = topKind === 'x' ? `x${common}` : bT === a && pT === 1 ? `${common}^2` : `${br(pT, bT)}${common}`;
        const botF = B[0] === 0 ? `${k}${common}` : B[1] === 0 ? `x${common}` : B[1] === a ? `${common}^2` : `${br(1, B[1])}${common}`;
        const ansTop = tex.poly([pT, bT]), ansBot = B[0] === 0 ? `${k}` : tex.poly(B);
        const ansPlain = `(${plain.poly([pT, bT])})/(${B[0] === 0 ? k : plain.poly(B)})`;
        const dots = pT === 1 && bT === -a;
        return {
          level: 2, calc: false,
          prompt: `Simplify fully $${fr(tex.poly(top), tex.poly(bot))}$.`,
          answer: {type: 'expr', value: ansPlain, vars: ['x']},
          hint: 'Factorise the top and the bottom first. Then cancel a bracket that is a factor of both.',
          solution: [
            `Top: $${tex.poly(top)} = ${topF}$${dots ? ', a difference of two squares.' : ''}`,
            `Bottom: $${tex.poly(bot)} = ${botF}$`,
            `Cancel the common factor $${common}$: $${fr(topF, botF)} = ${fr(ansTop, ansBot)}$`
          ]
        };
      }
    },
    {
      // p/(x + a) ± q/(x + b) as one fraction over (x + a)(x + b)
      id: 'g-add-algebraic', level: 2,
      make(r) {
        const a = r.int(-5, 5);
        let b = r.int(-5, 5);
        if (b === a) b = a === 5 ? -2 : a + 1;
        const p = r.int(1, 6), q = r.int(1, 6);
        const minus = r.chance(0.4), s = minus ? -1 : 1;
        const N1 = p + s * q, N0 = p * b + s * q * a;
        const D = prodTex(a, b);
        const Dp = `${brP(1, a)}${brP(1, b)}`;
        const lhs = `${fr(p, tex.poly([1, a]))} ${minus ? '-' : '+'} ${fr(q, tex.poly([1, b]))}`;
        const t2 = timesBr(q, a);
        const second = minus && q === 1 && a !== 0 ? `(${t2})` : t2;
        return {
          level: 2, calc: false,
          prompt: `Write $${lhs}$ as a single fraction.`,
          answer: {type: 'expr', value: `(${plain.poly([N1, N0])})/(${Dp})`, vars: ['x']},
          hint: minus ? `Use $${D}$ as the common denominator. The minus sign applies to the whole of the second top.`
            : `Use $${D}$ as the common denominator. What must each top be multiplied by?`,
          solution: [
            `The common denominator is $${D}$.`,
            `$${lhs} = ${fr(`${timesBr(p, b)} ${minus ? '-' : '+'} ${second}`, D)}$`,
            `$= ${fr(terms([[p, 1], [p * b, 0], [s * q, 1], [s * q * a, 0]]), D)}$`,
            N1 === 0 ? `The $x$ terms cancel: $${fr(tex.num(N0), D)}$` : `$= ${fr(tex.poly([N1, N0]), D)}$`
          ]
        };
      }
    },
    {
      // p/(x + a) = q/(x + b), or (x + a)/(x + b) = k: one whole-number solution
      id: 'g-solve-cross', level: 2,
      make(r) {
        const x0 = r.int(-5, 9);
        if (r.chance(0.55)) {
          let p = r.int(1, 6), q = r.int(1, 6);
          if (q === p) q = p === 6 ? 2 : p + 1;
          const t = r.pick([1, 1, 2, -1]);
          const u = p * t, w = q * t, a = u - x0, b = w - x0;
          const lhs = `${fr(p, tex.poly([1, a]))} = ${fr(q, tex.poly([1, b]))}`;
          return {
            level: 2, calc: false,
            prompt: `Solve $${lhs}$.`,
            answer: {type: 'number', value: x0},
            hint: `Multiply both sides by $${prodTex(a, b)}$. This is the same as cross-multiplying.`,
            solution: [
              `$${timesBr(p, b)} = ${timesBr(q, a)}$`,
              `$${tex.poly([p, p * b])} = ${tex.poly([q, q * a])}$`,
              p - q === 1 ? `$x = ${tex.num(q * a - p * b)}$.` : `$${tex.term(p - q, 'x')} = ${tex.num(q * a - p * b)}$, so $x = ${tex.num(x0)}$.`,
              `Check: $${fr(p, tex.num(u))} = ${fr(q, tex.num(w))}$ $\\checkmark$`
            ]
          };
        }
        const k = r.pick([2, 3, 4, 5, -2, -3]);
        let b = r.nonzero(-6, 6);
        if (x0 + b === 0) b = b === 6 ? -2 : b + 1;
        const a = k * (x0 + b) - x0;
        const lhs = `${fr(tex.poly([1, a]), tex.poly([1, b]))} = ${tex.num(k)}`;
        return {
          level: 2, calc: false,
          prompt: `Solve $${lhs}$.`,
          answer: {type: 'number', value: x0},
          hint: `Multiply both sides by $${br(1, b)}$, then collect the $x$ terms on one side.`,
          solution: [
            `$${tex.poly([1, a])} = ${tex.num(k)}${br(1, b)}$`,
            `$${tex.poly([1, a])} = ${tex.poly([k, k * b])}$`,
            k - 1 === 1 ? `$x = ${tex.num(a - k * b)}$.` : `$${tex.num(a - k * b)} = ${tex.term(k - 1, 'x')}$, so $x = ${tex.num(x0)}$.`,
            `Check: $${fr(tex.num(x0 + a), tex.num(x0 + b))} = ${tex.num(k)}$ $\\checkmark$`
          ]
        };
      }
    },
    {
      // Subject under a root or a power: undo the operations in reverse order
      id: 'g-subject-root', level: 2,
      make(r) {
        const [s, o] = r.pick([['x', 'y'], ['x', 'y'], ['t', 'v'], ['h', 'k'], ['r', 'w']]);
        const kind = r.pick(['rootLin', 'rootLin', 'aRoot', 'square', 'rootFrac']);
        const a = r.int(2, 6);
        const b = r.nonzero(-9, 9);
        if (kind === 'rootLin') {
          // o = √(a·s + b)  →  s = (o² − b)/a
          const neg = r.chance(0.3);
          const inside = neg ? `${tex.num(Math.abs(b))} - ${a}${s}` : tex.poly([a, b], s);
          const bAbs = Math.abs(b);
          return {
            level: 2, calc: false,
            prompt: `Make $${s}$ the subject of $${o} = \\sqrt{${inside}}$.`,
            answer: {type: 'expr', value: neg ? `(${bAbs}-${o}^2)/${a}` : `(${o}^2${b < 0 ? '+' : '-'}${bAbs})/${a}`, vars: [o]},
            hint: 'Undo the square root first, by squaring both sides.',
            solution: [
              `Square both sides: $${o}^2 = ${inside}$`,
              neg ? `Add $${a}${s}$ and subtract $${o}^2$: $${a}${s} = ${bAbs} - ${o}^2$` : `${b > 0 ? 'Subtract' : 'Add'} $${bAbs}$: $${a}${s} = ${o}^2 ${b > 0 ? '-' : '+'} ${bAbs}$`,
              `Divide by $${a}$: $${s} = ${fr(neg ? `${bAbs} - ${o}^2` : `${o}^2 ${b > 0 ? '-' : '+'} ${bAbs}`, a)}$`
            ]
          };
        }
        if (kind === 'aRoot') {
          // o = a√s + b  →  s = ((o − b)/a)²
          const bAbs = Math.abs(b), sign = b > 0 ? '-' : '+';
          return {
            level: 2, calc: false,
            prompt: `Make $${s}$ the subject of $${o} = ${a}\\sqrt{${s}} ${b > 0 ? '+' : '-'} ${bAbs}$.`,
            answer: {type: 'expr', value: `((${o}${sign}${bAbs})/${a})^2`, vars: [o]},
            hint: `Get $\\sqrt{${s}}$ on its own first. Then square both sides.`,
            solution: [
              `${b > 0 ? 'Subtract' : 'Add'} $${bAbs}$: $${o} ${sign} ${bAbs} = ${a}\\sqrt{${s}}$`,
              `Divide by $${a}$: $\\sqrt{${s}} = ${fr(`${o} ${sign} ${bAbs}`, a)}$`,
              `Square both sides: $${s} = \\left(${fr(`${o} ${sign} ${bAbs}`, a)}\\right)^2$`
            ]
          };
        }
        if (kind === 'square') {
          // o = a·s² + b with s > 0  →  s = √((o − b)/a)
          const bAbs = Math.abs(b), sign = b > 0 ? '-' : '+';
          return {
            level: 2, calc: false,
            prompt: `Make $${s}$ the subject of $${o} = ${a}${s}^2 ${b > 0 ? '+' : '-'} ${bAbs}$, where $${s} > 0$.`,
            answer: {type: 'expr', value: `sqrt((${o}${sign}${bAbs})/${a})`, vars: [o]},
            hint: `Get $${s}^2$ on its own first. Then take the square root of both sides.`,
            solution: [
              `${b > 0 ? 'Subtract' : 'Add'} $${bAbs}$: $${o} ${sign} ${bAbs} = ${a}${s}^2$`,
              `Divide by $${a}$: $${s}^2 = ${fr(`${o} ${sign} ${bAbs}`, a)}$`,
              `Square-root both sides; $${s} > 0$, so take the positive root: $${s} = \\sqrt{${fr(`${o} ${sign} ${bAbs}`, a)}}$`
            ]
          };
        }
        // o = √(a/s)  →  s = a/o²
        const A = r.int(2, 12);
        return {
          level: 2, calc: false,
          prompt: `Make $${s}$ the subject of $${o} = \\sqrt{${fr(A, s)}}$.`,
          answer: {type: 'expr', value: `${A}/${o}^2`, vars: [o]},
          hint: 'Square both sides first. Then get the subject out of the bottom of the fraction.',
          solution: [
            `Square both sides: $${o}^2 = ${fr(A, s)}$`,
            `Multiply both sides by $${s}$: $${s}${o}^2 = ${A}$`,
            `Divide by $${o}^2$: $${s} = ${fr(A, `${o}^2`)}$`
          ]
        };
      }
    },
    {
      // Subject appears twice: o = (as + b)/(cs + d), s/o ± s/k = m, or o = √((s + a)/(ks))
      id: 'g-subject-twice', level: 3,
      make(r) {
        const [s, o] = r.pick(LETTERS);
        const kind = r.pick(['frac', 'frac', 'split', 'root']);
        if (kind === 'frac') {
          const a = r.int(1, 5), c = r.pick([1, 1, 2]);
          let d = r.nonzero(-6, 6), b = r.nonzero(-9, 9);
          if (a * d === b * c) b = b === 9 ? -4 : b + 1;               // otherwise the fraction is a constant
          const rhs = `${tex.num(b)}${tex.coef(-d, o)}`, rhsP = `${plain.num(b)}${plain.coef(-d, o)}`;
          const den = `${tex.coef(c, o, true)}${tex.coef(-a, '')}`, denP = `${plain.coef(c, o, true)}${plain.coef(-a, '')}`;
          return {
            level: 3, calc: false,
            prompt: `Make $${s}$ the subject of $${o} = ${fr(tex.poly([a, b], s), tex.poly([c, d], s))}$.`,
            answer: {type: 'expr', value: `(${rhsP})/(${denP})`, vars: [o]},
            hint: `Multiply both sides by $${br(c, d, s)}$ and expand. Then collect the $${s}$ terms on one side and factorise.`,
            solution: [
              `$${o}${br(c, d, s)} = ${tex.poly([a, b], s)}$`,
              `$${tex.coef(c, s + o, true)}${tex.coef(d, o)} = ${tex.poly([a, b], s)}$`,
              `$${tex.coef(c, s + o, true)}${tex.coef(-a, s)} = ${rhs}$`,
              `$${s}(${den}) = ${rhs}$, so $${s} = ${fr(rhs, den)}$`
            ]
          };
        }
        if (kind === 'split') {
          const k = r.int(2, 6), m = r.int(1, 4), minus = r.chance(0.35);
          const op = minus ? '-' : '+';
          const mk = m * k;
          return {
            level: 3, calc: false,
            prompt: `Make $${s}$ the subject of $${fr(s, o)} ${op} ${fr(s, k)} = ${m}$.`,
            answer: {type: 'expr', value: minus ? `${mk}${o}/(${k}-${o})` : `${mk}${o}/(${o}+${k})`, vars: [o]},
            hint: `Multiply every term by $${k}${o}$ to clear the fractions. Then factorise $${s}$ out.`,
            solution: [
              `Multiply every term by $${k}${o}$: $${k}${s} ${op} ${s}${o} = ${tex.coef(mk, o, true)}$`,
              `Factorise: $${s}(${k} ${op} ${o}) = ${tex.coef(mk, o, true)}$`,
              `$${s} = ${fr(tex.coef(mk, o, true), `${k} ${op} ${o}`)}$`
            ]
          };
        }
        // o = √((s + a)/(k·s))  →  s(k·o² − 1) = a
        const k = r.pick([1, 1, 2, 3]);
        const a = r.nonzero(-9, 9);
        const ks = k === 1 ? s : `${k}${s}`, ko = k === 1 ? `${o}^2` : `${k}${o}^2`;
        const ans = a > 0 ? fr(a, `${ko} - 1`) : fr(-a, `1 - ${ko}`);
        return {
          level: 3, calc: false,
          prompt: `Make $${s}$ the subject of $${o} = \\sqrt{${fr(tex.poly([1, a], s), ks)}}$.`,
          answer: {type: 'expr', value: `${a}/(${k === 1 ? '' : k}${o}^2-1)`, vars: [o]},
          hint: `Square both sides and clear the fraction. The subject then appears twice: collect, factorise, divide.`,
          solution: [
            `Square both sides: $${o}^2 = ${fr(tex.poly([1, a], s), ks)}$`,
            `Multiply by $${ks}$: $${k === 1 ? '' : k}${s}${o}^2 = ${tex.poly([1, a], s)}$`,
            `Collect the $${s}$ terms: $${k === 1 ? '' : k}${s}${o}^2 - ${s} = ${tex.num(a)}$`,
            `$${s}(${ko} - 1) = ${tex.num(a)}$, so $${s} = ${ans}$`
          ]
        };
      }
    },
    {
      // A/(x + p) ± B/(x + q) = C: clear the fractions, solve the quadratic, check for excluded values
      id: 'g-solve-quadratic', level: 3,
      make(r) {
        const {A, B, p, q, s, C, roots} = r.pick(QUAD_EQS);
        const lhs = `${fr(A, tex.poly([1, p]))} ${s < 0 ? '-' : '+'} ${fr(B, tex.poly([1, q]))}`;
        const D = prodTex(p, q);
        const L1 = A + s * B, L0 = A * q + s * B * p;                 // left after clearing
        const R = [C, C * (p + q), C * p * q];                         // right: C(x + p)(x + q)
        const Q = [R[0], R[1] - L1, R[2] - L0];
        const g = gcd(gcd(Q[0], Q[1]), Q[2]);
        const Qg = Q.map(c => c / g);
        const [r1, r2] = roots;
        const second = s < 0 && p !== 0 && B === 1 ? `(${timesBr(B, p)})` : timesBr(B, p);
        const excl = [-p, -q].sort((u, w) => u - w).map(tex.num);
        return {
          level: 3, calc: false,
          prompt: `Solve $${lhs} = ${C}$.`,
          answer: {type: 'set', values: [r1, r2]},
          hint: `Multiply every term, including the $${C}$ on the right, by $${D}$. You should get a quadratic.`,
          solution: [
            `$${timesBr(A, q)} ${s < 0 ? '-' : '+'} ${second} = ${C === 1 ? D : `${C}${D}`}$`,
            `$${tex.poly([L1, L0])} = ${tex.poly(R)}$`,
            `$${tex.poly(Q)} = 0$${g > 1 ? `, so $${tex.poly(Qg)} = 0$` : ''}`,
            `$${r1 === 0 ? 'x' : br(1, -r1)}${r2 === 0 ? 'x' : br(1, -r2)} = 0$, so $x = ${tex.num(r1)}$ or $x = ${tex.num(r2)}$.`,
            `Neither is $${excl[0]}$ or $${excl[1]}$, so neither makes a denominator zero: both are solutions.`
          ]
        };
      }
    },
    {
      // A journey in two parts: form a fractional equation, solve the quadratic, reject the impossible root
      id: 'g-journey', level: 3,
      make(r) {
        const J = r.pick(JOURNEYS);
        const sc = J.scale || 1;
        const x0 = r.int(J.x[0], J.x[1]) * sc, k = r.int(J.k[0], J.k[1]) * sc;
        const faster = r.chance(0.4);
        const a = r.int(J.h[0], J.h[1]), b = r.int(J.h[0], J.h[1]);
        const T = a + b, D1 = a * x0, D2 = b * (faster ? x0 + k : x0 - k);
        const sg = faster ? 1 : -1;                                     // second speed is x + sg·k
        const br2 = br(1, sg * k);
        // D1(x + sg·k) + D2·x = T·x(x + sg·k)  →  T x² + (T·sg·k − D1 − D2)x − sg·D1·k = 0
        const Q = [T, T * sg * k - D1 - D2, -sg * D1 * k];
        const g = gcd(gcd(Q[0], Q[1]), Q[2]);
        const Qg = Q.map(c => c / g);
        const [num, den] = simplify(a * k, T);                           // other root = −sg·ak/T
        const other = tex.frac(-sg * num, den);
        const otherFactor = den === 1 ? br(1, sg * num) : `(${den}x ${sg > 0 ? '+' : '-'} ${num})`;
        const how = `a further $${D2}$ km at $${br2}$ km/h, which is $${k}$ km/h ${faster ? 'faster' : 'slower'}`;
        return {
          level: 3, calc: false,
          prompt: `${J.who} ${J.verb} $${D1}$ km at $x$ km/h, then ${how}. The whole journey takes $${T}$ hours. Form an equation in $x$ and solve it to find $x$.`,
          answer: {type: 'number', value: x0, unit: 'km/h'},
          hint: `Time = distance ÷ speed. Add the two times and set the total equal to $${T}$. Then multiply every term by $x${br2}$.`,
          solution: [
            `$${fr(D1, 'x')} + ${fr(D2, tex.poly([1, sg * k]))} = ${T}$`,
            `$${D1}${br2} + ${tex.term(D2, 'x')} = ${tex.term(T, 'x')}${br2}$`,
            `$${tex.poly([D1 + D2, sg * D1 * k])} = ${tex.poly([T, T * sg * k, 0])}$, so $${tex.poly(Q)} = 0$${g > 1 ? `, or $${tex.poly(Qg)} = 0$` : ''}`,
            `$${br(1, -x0)}${otherFactor} = 0$, so $x = ${x0}$ or $x = ${other}$`,
            faster ? `A speed cannot be negative, so $x = ${x0}$ km/h.` : `The second speed $x - ${k}$ must be positive, so $x > ${k}$. That rules out $x = ${other}$, so $x = ${x0}$ km/h.`
          ]
        };
      }
    }
  ],

  // Colours: first fraction / thirds blue, second / halves green; the excluded value and checks in yellow.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-1.6, 6.3, 0.2, 5.3], equal: true},
        beats: [
          {say: 'Algebraic fractions follow the rules of number fractions. To simplify six eighths, cancel the common factor, two.',
            do: [{title: 'Same rules as number fractions'},
              {math: '\\frac{6}{8} = \\frac{\\cancel{2} \\times 3}{\\cancel{2} \\times 4} = \\frac{3}{4}', id: 'n'},
              {draw: [...bar(4.3, 8, 6, 'blue'), barLabel(4.3, '$\\frac{6}{8}$', 'blue'), ...bar(3.3, 4, 3, 'green'), barLabel(3.3, '$\\frac{3}{4}$', 'green')]}]},
          {say: 'Six eighths and three quarters are the same length. Cancelling never changes the value.',
            do: [{draw: {seg: [[4.5, 3.1], [4.5, 5.2]], color: 'yellow', dashed: true}}]},
          {say: 'Letters work the same way. x plus one multiplies the whole top and the whole bottom, so it cancels too.',
            do: [{math: '\\frac{3(x + 1)}{5(x + 1)} = \\frac{3}{5}', id: 'l', note: '$(x + 1)$ is a factor of both'}]},
          {say: 'Can you cross out the x\'s in x plus three, over x plus five? Test x equals ten.',
            do: [{math: '\\frac{x + 3}{x + 5} = \\frac{3}{5} \\quad ?', id: 'w'}]},
          {say: 'That gives thirteen fifteenths, not three fifths. So that cancelling was wrong.',
            do: [{draw: [...bar(1.6, 15, 13, 'pink'), barLabel(1.6, '$\\frac{13}{15}$', 'pink'), ...bar(0.6, 5, 3, 'orange'), barLabel(0.6, '$\\frac{3}{5}$', 'orange')]},
              {math: 'x = 10\\text{:}\\quad \\frac{13}{15} \\neq \\frac{3}{5}', id: 'chk'}, {strike: 'w'}]},
          {say: 'The x\'s are terms, not factors. Only factors of the whole top and bottom cancel.',
            do: [{text: 'Only **factors** cancel, never terms.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Factorise first',
        layout: 'split',
        figure: HOLE_VIEW,
        beats: [
          {say: 'So always factorise first. Take x squared minus nine, over x plus three. The top is a difference of two squares.',
            do: [{title: 'Factorise, then cancel'}, {math: '\\frac{x^2 - 9}{x + 3} = \\frac{(x - 3)(x + 3)}{x + 3}', id: 'f'}]},
          {say: 'Now x plus three is a factor of the top and of the bottom. Cancel it, and x minus three is left.',
            do: [{math: '= x - 3', id: 'ans'}, {box: 'ans'}]},
          {say: 'Here is the graph of the original fraction: the straight line y equals x minus three.',
            do: [{draw: holeLine}]},
          {say: 'Except at x equals minus three. There the bottom is zero, so the fraction has no value: a hole in the line.',
            do: [{draw: hole}, {math: 'x \\neq -3', id: 'ex', note: 'the bottom would be zero'}]},
          {say: 'Everywhere else they are equal. So factorise, then cancel whole brackets.',
            do: [{text: 'Factorise top and bottom, then cancel whole brackets.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Adding fractions',
        layout: 'split',
        figure: {view: [-0.4, 6.4, -1.3, 5.4], equal: true},
        beats: [
          {say: 'To add fractions, you need a common denominator. Take x over three, plus x over two. This bar has length x.',
            do: [{title: 'Adding: a common denominator'}, {math: '\\frac{x}{3} + \\frac{x}{2}', id: 'q'},
              {draw: {rect: [[0, 4.4], 6, 0.8], color: 'white', label: '$x$'}}]},
          {say: 'Cut one copy into thirds, one into halves. x over three is a third of the bar; x over two is a half.',
            do: [{draw: [...pieces(3.0, 3), {rect: [[0, 3.0], 2, 0.8], color: 'blue', fill: true, label: '$\\frac{x}{3}$'}]},
              {draw: [...pieces(1.6, 2), {rect: [[0, 1.6], 3, 0.8], color: 'green', fill: true, label: '$\\frac{x}{2}$'}]}]},
          {say: 'Sixths fit both. One third is two sixths, and one half is three sixths.',
            do: [{draw: [...pieces(0.2, 6), {rect: [[0, 0.2], 2, 0.8], color: 'blue', fill: true, label: '$\\frac{2x}{6}$'},
              {rect: [[2, 0.2], 3, 0.8], color: 'green', fill: true, label: '$\\frac{3x}{6}$'}]},
              {math: '= \\frac{2x}{6} + \\frac{3x}{6}', id: 's'}]},
          {say: 'The bottoms match, so add the tops. Two sixths plus three sixths is five sixths of x.',
            do: [{draw: [{seg: [[0, -0.15], [5, -0.15]], color: 'yellow'}, {label: [2.5, -0.2], text: '$\\frac{5x}{6}$', anchor: 's', color: 'yellow'}]},
              {math: '= \\frac{5x}{6}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Subtracting works the same way, but keep the bracket: the minus sign applies to the whole second top.',
            do: [{clear: 'all'}, {math: '\\frac{2x}{3} - \\frac{x - 5}{2} = \\frac{4x - 3(x - 5)}{6}', id: 't1'}]},
          {say: 'Minus three times minus five is plus fifteen. So the answer is x plus fifteen, over six.',
            do: [{math: '= \\frac{4x - 3x + 15}{6}', id: 't2'}, {math: '= \\frac{x + 15}{6}', id: 't3'}, {box: 't3'}]}
        ]
      },
      {
        chapter: 'Letters on the bottom',
        layout: 'board',
        beats: [
          {say: 'With letters on the bottom, multiply the denominators together. Two over x plus one, plus three over x plus two.',
            do: [{title: 'Letters on the bottom'}, {math: '\\frac{2}{x + 1} + \\frac{3}{x + 2}', id: 'q'}]},
          {say: 'Multiply the first fraction, top and bottom, by x plus two. Multiply the second by x plus one.',
            do: [{math: '= \\frac{2(x + 2)}{(x + 1)(x + 2)} + \\frac{3(x + 1)}{(x + 1)(x + 2)}', id: 'm'}]},
          {say: 'The bottoms match, so add the tops: two x plus four, plus three x plus three.',
            do: [{math: '= \\frac{2x + 4 + 3x + 3}{(x + 1)(x + 2)}', id: 't'}]},
          {say: 'Collect like terms: five x plus seven, over x plus one, times x plus two.',
            do: [{math: '= \\frac{5x + 7}{(x + 1)(x + 2)}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Write three over x, minus two over x plus one, as a single fraction.',
            do: [{clear: 'board'}, {math: '\\frac{3}{x} - \\frac{2}{x + 1}', id: 'tq'}, {try: 'Write $\\frac{3}{x} - \\frac{2}{x + 1}$ as a single fraction.', seconds: 8}]},
          {say: 'The common denominator is x times x plus one. Three x plus three, minus two x, leaves x plus three on top.',
            do: [{answer: '$\\frac{3(x + 1) - 2x}{x(x + 1)} = \\frac{x + 3}{x(x + 1)}$'}]}
        ]
      },
      {
        chapter: 'Multiply and divide',
        layout: 'board',
        beats: [
          {say: 'To multiply, do tops times tops and bottoms times bottoms. Three a over four, times nine a over ten, is twenty seven a squared over forty.',
            do: [{title: 'Multiplying and dividing'}, {math: '\\frac{3a}{4} \\times \\frac{9a}{10} = \\frac{27a^2}{40}', id: 'm'}]},
          {say: 'To divide, flip the second fraction, then multiply.',
            do: [{math: '\\frac{3a}{4} \\div \\frac{9a}{10} = \\frac{3a}{4} \\times \\frac{10}{9a}', id: 'd', note: 'flip, then multiply'}]},
          {say: 'That makes thirty a over thirty six a. Cancel the common factor, six a, to leave five sixths.',
            do: [{math: '= \\frac{30a}{36a} = \\frac{5}{6}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. Solve two over x plus two, plus three over two x minus one, equals one.',
            do: [{title: 'Exam-style: solve the equation'}, {math: '\\frac{2}{x + 2} + \\frac{3}{2x - 1} = 1', id: 'q'}]},
          {say: 'In an equation, clear the fractions. Multiply every term by both denominators, including the one on the right.',
            do: [{math: '2(2x - 1) + 3(x + 2) = (x + 2)(2x - 1)', id: 'c', note: 'every term $\\times\\,(x + 2)(2x - 1)$'}]},
          {say: 'Expand both sides. The left is seven x plus four; the right is two x squared plus three x minus two.',
            do: [{math: '7x + 4 = 2x^2 + 3x - 2', id: 'e'}]},
          {say: 'There is an x squared, so it is a quadratic. Collect everything on one side, then divide by two.',
            do: [{math: '2x^2 - 4x - 6 = 0 \\quad\\Rightarrow\\quad x^2 - 2x - 3 = 0', id: 'z'}]},
          {say: 'Factorise: x minus three, times x plus one. So x is three, or minus one.',
            do: [{clear: 'board'}, {math: '(x - 3)(x + 1) = 0', id: 'f'}, {math: 'x = 3 \\quad\\text{or}\\quad x = -1', id: 'ans'}, {box: 'ans'}]},
          {say: 'Neither value makes a denominator zero, so both are solutions. Check three: two fifths plus three fifths is one.',
            do: [{math: 'x = 3\\text{:}\\quad \\frac{2}{5} + \\frac{3}{5} = 1 \\quad \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Changing the subject',
        layout: 'board',
        beats: [
          {say: 'Rearranging. Make x the subject of y equals x plus three, over x minus one. Here, x appears twice.',
            do: [{title: 'The subject appears twice'}, {math: 'y = \\frac{x + 3}{x - 1}', id: 'q'}]},
          {say: 'Clear the fraction: multiply both sides by x minus one, then expand.',
            do: [{math: 'y(x - 1) = x + 3', id: 'a'}, {math: 'xy - y = x + 3', id: 'b'}]},
          {say: 'Collect the x terms on one side, and everything else on the other.',
            do: [{math: '\\cpink{xy} - \\cpink{x} = y + 3', id: 'c', note: 'all the $x$ terms on the left'}]},
          {say: 'Now factorise out x, and divide by y minus one. x is the subject.',
            do: [{math: '\\cpink{x}(y - 1) = y + 3', id: 'd'}, {math: 'x = \\frac{y + 3}{y - 1}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Powers and roots',
        layout: 'figure',
        figure: {view: [-0.4, 12.4, 0, 4.4], equal: true},
        beats: [
          {say: 'With a root or a power, undo the steps in reverse order. A pendulum swings in T seconds, where T is two pi root l over g.',
            do: [{title: 'Powers and roots: undo in reverse'}, {math: 'T = 2\\pi\\sqrt{\\frac{l}{g}}', id: 'q', note: 'make $l$ the subject'}]},
          {say: 'From l: divide by g, take the square root, then multiply by two pi. That makes T.',
            do: [{draw: [{label: [0.3, TOP], text: '$l$'}, box(3, TOP, '$\\div g$', 'blue'), box(6, TOP, '$\\sqrt{\\quad}$', 'blue'), box(9, TOP, '$\\times 2\\pi$', 'blue'),
              {label: [11.7, TOP], text: '$T$'},
              {vector: [[0.7, TOP], [2.1, TOP]], color: 'white'}, {vector: [[3.9, TOP], [5.1, TOP]], color: 'white'},
              {vector: [[6.9, TOP], [8.1, TOP]], color: 'white'}, {vector: [[9.9, TOP], [11.3, TOP]], color: 'white'},
              {label: [4.5, TOP + 0.15], text: '$\\Large\\frac{l}{g}$', anchor: 'n'}, {label: [7.5, TOP + 0.15], text: '$\\Large\\sqrt{\\frac{l}{g}}$', anchor: 'n'}]}]},
          {say: 'To get back to l, undo each step in reverse: divide by two pi, square, then multiply by g.',
            do: [{draw: [{label: [11.7, BOT], text: '$T$'}, box(9, BOT, '$\\div 2\\pi$', 'green'), box(6, BOT, '$(\\quad)^2$', 'green'), box(3, BOT, '$\\times g$', 'green'),
              {label: [0.3, BOT], text: '$l$', color: 'pink'},
              {vector: [[11.3, BOT], [9.9, BOT]], color: 'white'}, {vector: [[8.1, BOT], [6.9, BOT]], color: 'white'},
              {vector: [[5.1, BOT], [3.9, BOT]], color: 'white'}, {vector: [[2.1, BOT], [0.7, BOT]], color: 'white'},
              {label: [7.5, BOT - 0.15], text: '$\\Large\\frac{T}{2\\pi}$', anchor: 's'}, {label: [4.5, BOT - 0.15], text: '$\\Large\\left(\\frac{T}{2\\pi}\\right)^2$', anchor: 's'}]}]},
          {say: 'So l equals g times T over two pi, all squared: g T squared over four pi squared.',
            do: [{replace: 'q', math: 'l = g\\left(\\frac{T}{2\\pi}\\right)^2 = \\frac{gT^2}{4\\pi^2}'}, {box: 'q'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: HOLE_VIEW,
        beats: [
          {say: 'To recap. Factorise, then cancel factors, never terms. To add or subtract, find a common denominator first.',
            do: [{title: 'Recap'}, {list: ['Simplify: factorise, then cancel **factors**', 'Add or subtract: use a common denominator']},
              {draw: [...holeLine, ...hole]}]},
          {say: 'In an equation, multiply every term by the denominators, and reject any answer that makes one zero. Subject twice? Collect, factorise, divide.',
            do: [{list: ['Equations: multiply **every** term, then check', 'Subject twice: collect, factorise, divide']}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
