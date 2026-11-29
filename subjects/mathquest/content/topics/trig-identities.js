// Trig identities and the six trig functions (0606 syllabus 10.1 and 10.4): sec, cosec and cot as reciprocals,
// tan = sin/cos, exact values and signs for angles of any size, the three Pythagorean identities, simplifying
// expressions and proving identities. Solving equations and transformed graphs are left to `trig-equations`;
// radian measure is `radians`.
import {tex, gcd, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const FN = {sin: '\\sin', cos: '\\cos', tan: '\\tan', sec: '\\sec', cosec: '\\operatorname{cosec}', cot: '\\cot'};
const LETTERS = ['x', 'A', 'y'];
const TRIPLES = [[3, 4, 5], [5, 12, 13], [8, 15, 17], [7, 24, 25]];

/** p/q in lowest terms as TeX ('-\frac{3}{5}', '2'). */
function frac(p, q) {
  const g = gcd(Math.abs(p), Math.abs(q)) || 1;
  p /= g; q /= g;
  if (q < 0) { p = -p; q = -q; }
  return q === 1 ? tex.num(p) : `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
}
/** p/q in lowest terms as a number answer. */
function fracAnswer(p, q) {
  const g = gcd(Math.abs(p), Math.abs(q)) || 1;
  p /= g; q /= g;
  if (q < 0) { p = -p; q = -q; }
  return {type: 'number', value: p / q, ...(q !== 1 ? {exact: `${p}/${q}`} : {})};
}

// Exact reciprocal values at 30, 45, 60: [tex, plain, tex of the matching sin/cos/tan, unrationalised step or null]
const RECIP = {
  sec: {base: 'cos', 30: ['\\frac{2\\sqrt{3}}{3}', '2*sqrt(3)/3', '\\frac{\\sqrt{3}}{2}', '\\frac{2}{\\sqrt{3}}'],
    45: ['\\sqrt{2}', 'sqrt(2)', '\\frac{\\sqrt{2}}{2}', '\\frac{2}{\\sqrt{2}}'], 60: ['2', '2', '\\frac{1}{2}', null]},
  cosec: {base: 'sin', 30: ['2', '2', '\\frac{1}{2}', null],
    45: ['\\sqrt{2}', 'sqrt(2)', '\\frac{\\sqrt{2}}{2}', '\\frac{2}{\\sqrt{2}}'], 60: ['\\frac{2\\sqrt{3}}{3}', '2*sqrt(3)/3', '\\frac{\\sqrt{3}}{2}', '\\frac{2}{\\sqrt{3}}']},
  cot: {base: 'tan', 30: ['\\sqrt{3}', 'sqrt(3)', '\\frac{1}{\\sqrt{3}}', null],
    45: ['1', '1', '1', null], 60: ['\\frac{\\sqrt{3}}{3}', 'sqrt(3)/3', '\\sqrt{3}', '\\frac{1}{\\sqrt{3}}']}
};
const quadrant = a => (a < 90 ? 1 : a < 180 ? 2 : a < 270 ? 3 : 4);
const refAngle = a => [0, a, 180 - a, a - 180, 360 - a][quadrant(a)];
const positive = (f, q) => (f === 'sin' ? q <= 2 : f === 'cos' ? q === 1 || q === 4 : q === 1 || q === 3);

export default {
  id: 'trig-identities',
  title: 'Trig identities and the six trig functions',
  unit: 'add-trig',
  tier: 'additional',
  requires: ['trig-curves'],
  syllabus: {'0606': ['10.1', '10.4']},
  summary: 'Use secant, cosecant and cotangent, and the three Pythagorean identities, to simplify expressions and prove identities.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Trigonometry in engineering and physics is full of expressions that look complicated and are really simple. A handful of identities lets you swap one form for another, which is how a long expression collapses to a single term.',
    sections: [
      {
        title: 'Three new ratios',
        body: [
          'Sine, cosine and tangent each have a **reciprocal**: the same ratio turned upside down. They are **secant** (sec), **cosecant** (cosec) and **cotangent** (cot).',
          'The pairing is the trap: secant goes with cosine, and cosecant goes with sine. The letters do not match, so learn it as a pair.',
          'Tangent is sine over cosine, and so cotangent is cosine over sine. Each ratio is undefined where its denominator is zero: $\\sec 90^\\circ$ and $\\tan 90^\\circ$ do not exist, and neither do $\\operatorname{cosec} 0^\\circ$ and $\\cot 0^\\circ$.'
        ],
        formula: '\\sec\\theta = \\frac{1}{\\cos\\theta} \\qquad \\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta} \\qquad \\cot\\theta = \\frac{1}{\\tan\\theta} = \\frac{\\cos\\theta}{\\sin\\theta}',
        tip: 'If a question gives you $\\cos\\theta$ and asks for $\\sec\\theta$, you only have to flip the fraction.'
      },
      {
        title: 'Angles of any size',
        body: [
          'Use the reference angle (the acute angle to the $x$-axis) for the exact value, then the quadrant for the sign. For example $\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$, so $\\sec 120^\\circ = \\frac{1}{-1/2} = -2$.',
          'A reciprocal always has the **same sign** as the ratio it comes from: $\\sec$ has the sign of $\\cos$, $\\operatorname{cosec}$ the sign of $\\sin$, $\\cot$ the sign of $\\tan$.',
          'The exact values to know come from the special triangles: $\\sec 60^\\circ = 2$, $\\operatorname{cosec} 30^\\circ = 2$, $\\cot 45^\\circ = 1$, $\\cot 30^\\circ = \\sqrt{3}$ and $\\cot 60^\\circ = \\frac{1}{\\sqrt{3}}$.'
        ],
        tip: 'Always write down the matching sin, cos or tan first. Then flip it.'
      },
      {
        title: 'The Pythagorean identities',
        body: [
          'On a circle of radius $1$, a point at angle $\\theta$ has height $\\sin\\theta$ and width $\\cos\\theta$. They form a right-angled triangle with hypotenuse $1$, so Pythagoras gives $\\sin^2\\theta + \\cos^2\\theta = 1$ for **every** angle.',
          'Divide the whole identity by $\\cos^2\\theta$ and it becomes $\\tan^2\\theta + 1 = \\sec^2\\theta$. Divide by $\\sin^2\\theta$ instead and it becomes $1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta$.',
          'Each can be rearranged: $1 - \\cos^2\\theta = \\sin^2\\theta$, $\\sec^2\\theta - 1 = \\tan^2\\theta$, $\\operatorname{cosec}^2\\theta - 1 = \\cot^2\\theta$. The identities are on the formula list, but you must recognise them in disguise.'
        ],
        formula: '\\sin^2\\theta + \\cos^2\\theta = 1 \\qquad 1 + \\tan^2\\theta = \\sec^2\\theta \\qquad 1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta',
        tip: 'Spot a "$1 \\pm$ a squared trig function" and ask which identity it belongs to.'
      },
      {
        title: 'Simplifying and proving',
        body: [
          'To simplify, rewrite everything in terms of $\\sin$ and $\\cos$, combine fractions, then use an identity to cancel.',
          'To **prove** an identity, start with one side (usually the more complicated) and transform it step by step into the other. Never work on both sides at once, and never move terms across the $\\equiv$ sign.',
          'When you know one ratio and the quadrant, use $\\sin^2\\theta + \\cos^2\\theta = 1$ to find the others. The quadrant decides which square root to take: $+$ or $-$.'
        ],
        tip: 'Stuck? Change everything to $\\sin$ and $\\cos$. It rarely makes things worse.'
      }
    ],
    keyFacts: [
      {label: 'Secant', tex: '\\sec\\theta = \\frac{1}{\\cos\\theta}'},
      {label: 'Cosecant', tex: '\\operatorname{cosec}\\theta = \\frac{1}{\\sin\\theta}'},
      {label: 'Cotangent', tex: '\\cot\\theta = \\frac{1}{\\tan\\theta} = \\frac{\\cos\\theta}{\\sin\\theta}'},
      {label: 'Tangent', tex: '\\tan\\theta = \\frac{\\sin\\theta}{\\cos\\theta}'},
      {label: 'Basic identity', tex: '\\sin^2\\theta + \\cos^2\\theta = 1'},
      {label: 'Secant and cosecant identities', tex: '\\sec^2\\theta = 1 + \\tan^2\\theta \\qquad \\operatorname{cosec}^2\\theta = 1 + \\cot^2\\theta'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'An exact value for a big angle',
      level: 1,
      question: 'Find the exact value of $\\sec 120^\\circ$.',
      steps: [
        {text: 'Secant is the reciprocal of **cosine**, so we need $\\cos 120^\\circ$ first.', tex: '\\sec 120^\\circ = \\frac{1}{\\cos 120^\\circ}'},
        {text: '$120^\\circ$ is in the second quadrant, where cosine is negative. The reference angle is $180^\\circ - 120^\\circ = 60^\\circ$.', tex: '\\cos 120^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}'},
        {text: 'Now flip it: dividing by a half is the same as multiplying by two.', tex: '\\sec 120^\\circ = \\frac{1}{-\\frac{1}{2}} = -2'},
        {text: 'Sense check: secant has the same sign as cosine, and both are negative.'}
      ],
      answer: '$-2$'
    },
    {
      title: 'Simplify with an identity',
      level: 2,
      question: 'Simplify $\\cos x\\,(1 + \\tan^2 x)$.',
      steps: [
        {text: 'The bracket is "$1$ plus tan squared", which is exactly the right-hand side of one of the identities.', tex: '1 + \\tan^2 x = \\sec^2 x'},
        {text: 'Replace the bracket, then write secant as a reciprocal so that we can cancel.', tex: '\\cos x \\times \\sec^2 x = \\cos x \\times \\frac{1}{\\cos^2 x}'},
        {text: 'One factor of $\\cos x$ on top cancels one on the bottom.', tex: '= \\frac{1}{\\cos x}'},
        {text: 'That is the definition of secant, so we can write it as a single function.', tex: '= \\sec x'}
      ],
      answer: '$\\sec x$'
    },
    {
      title: 'Exam-style: prove an identity',
      level: 3,
      question: 'Prove that $\\dfrac{1 - \\cos\\theta}{\\sin\\theta} + \\dfrac{\\sin\\theta}{1 - \\cos\\theta} \\equiv 2\\operatorname{cosec}\\theta$.',
      steps: [
        {text: 'Work on the left-hand side only. Two fractions need a common denominator, which is $\\sin\\theta(1 - \\cos\\theta)$.', tex: '\\text{LHS} = \\frac{(1 - \\cos\\theta)^2 + \\sin^2\\theta}{\\sin\\theta(1 - \\cos\\theta)}'},
        {text: 'Expand the squared bracket on the top. Do not forget the middle term.', tex: '= \\frac{1 - 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta(1 - \\cos\\theta)}'},
        {text: 'Use $\\sin^2\\theta + \\cos^2\\theta = 1$ to remove two terms and collect.', tex: '= \\frac{2 - 2\\cos\\theta}{\\sin\\theta(1 - \\cos\\theta)}'},
        {text: 'Factorise the numerator so that the bracket on the bottom can cancel.', tex: '= \\frac{2(1 - \\cos\\theta)}{\\sin\\theta(1 - \\cos\\theta)} = \\frac{2}{\\sin\\theta}'},
        {text: 'One over sine is cosecant. This is the right-hand side, so the identity is proved.', tex: '= 2\\operatorname{cosec}\\theta = \\text{RHS}'}
      ],
      answer: 'Proved: LHS $= 2\\operatorname{cosec}\\theta$ = RHS'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\sin^2 x + \\cos^2 x = 1$, so $\\sin x + \\cos x = 1$.',
      right: 'The identity is about the **squares**. $\\sin x + \\cos x$ is not $1$ in general.',
      why: 'Test with $x = 45^\\circ$: $\\sin 45^\\circ + \\cos 45^\\circ = 0.707\\ldots + 0.707\\ldots \\approx 1.41$, not $1$.'
    },
    {
      wrong: '$\\operatorname{cosec}\\theta = \\dfrac{1}{\\cos\\theta}$, because they both start with c.',
      right: '$\\operatorname{cosec}\\theta = \\dfrac{1}{\\sin\\theta}$ and $\\sec\\theta = \\dfrac{1}{\\cos\\theta}$.',
      why: 'The reciprocal pairs are sec with cos and cosec with sin. Check with $\\theta = 30^\\circ$: $\\operatorname{cosec} 30^\\circ = \\frac{1}{0.5} = 2$.'
    },
    {
      wrong: '$\\sin A = \\frac{3}{5}$ with $A$ obtuse, so $\\cos A = \\sqrt{1 - \\frac{9}{25}} = \\frac{4}{5}$.',
      right: 'For an obtuse angle cosine is negative: $\\cos A = -\\frac{4}{5}$.',
      why: 'Squaring loses the sign, so $\\cos^2 A = \\frac{16}{25}$ gives two roots. The quadrant decides which one to keep: in the second quadrant $\\cos A < 0$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find the exact value of $\\operatorname{cosec} 30^\\circ$.',
      answer: {type: 'number', value: 2},
      hint: 'Cosecant is the reciprocal of one of sin, cos or tan. Which one?',
      solution: ['$\\operatorname{cosec} 30^\\circ = \\dfrac{1}{\\sin 30^\\circ}$', '$\\sin 30^\\circ = \\frac{1}{2}$, so $\\operatorname{cosec} 30^\\circ = 2$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which of these is equal to $\\dfrac{1}{\\sin x}$?',
      answer: {type: 'mcq', choices: ['$\\operatorname{cosec} x$', '$\\sec x$', '$\\cot x$', '$\\tan x$'], correct: 0,
        why: {1: '$\\sec x$ is $\\frac{1}{\\cos x}$. The letters do not match: secant goes with cosine.',
          2: '$\\cot x$ is $\\frac{1}{\\tan x}$, or $\\frac{\\cos x}{\\sin x}$.',
          3: '$\\tan x$ is $\\frac{\\sin x}{\\cos x}$. It is not a reciprocal of sine.'}},
      hint: 'Each of the three new functions is the reciprocal of one of sin, cos, tan. Which pairs with sine?',
      solution: ['Cosecant is the reciprocal of sine: $\\operatorname{cosec} x = \\dfrac{1}{\\sin x}$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Given that $\\tan x = 4$, find the value of $\\cot x$.',
      answer: {type: 'number', value: 0.25, exact: '1/4'},
      hint: 'Cotangent and tangent are reciprocals of each other.',
      solution: ['$\\cot x = \\dfrac{1}{\\tan x} = \\dfrac{1}{4}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Write $\\tan x \\cos x$ as a single trigonometric function.',
      answer: {type: 'expr', value: 'sin(x)', vars: ['x']},
      hint: 'Replace $\\tan x$ by a fraction of sin and cos, then cancel.',
      solution: ['$\\tan x\\cos x = \\dfrac{\\sin x}{\\cos x} \\times \\cos x$', 'The $\\cos x$ cancels, leaving $\\sin x$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Given that $\\cos\\theta = 0.25$, find the value of $\\sec\\theta$.',
      answer: {type: 'number', value: 4},
      hint: 'Secant is the reciprocal of cosine: flip the value.',
      solution: ['$\\sec\\theta = \\dfrac{1}{\\cos\\theta} = \\dfrac{1}{0.25} = 4$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find the exact value of $\\sec 240^\\circ$.',
      answer: {type: 'number', value: -2},
      hint: 'Find $\\cos 240^\\circ$ using its reference angle and the sign for the third quadrant, then flip it.',
      solution: ['$\\cos 240^\\circ = -\\cos 60^\\circ = -\\frac{1}{2}$', '$\\sec 240^\\circ = \\dfrac{1}{-\\frac{1}{2}} = -2$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the exact value of $\\cot 60^\\circ$.',
      answer: {type: 'expr', value: '1/sqrt(3)', vars: []},
      hint: 'Cotangent is one over tangent. What is $\\tan 60^\\circ$ from the special triangle?',
      solution: ['$\\tan 60^\\circ = \\sqrt{3}$', '$\\cot 60^\\circ = \\dfrac{1}{\\sqrt{3}}$ (which is $\\dfrac{\\sqrt{3}}{3}$)']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Simplify $\\dfrac{1 - \\cos^2 x}{\\cos^2 x}$.',
      answer: {type: 'expr', value: 'tan(x)^2', vars: ['x']},
      hint: 'The top is a rearranged form of $\\sin^2 x + \\cos^2 x = 1$.',
      solution: ['$1 - \\cos^2 x = \\sin^2 x$', '$\\dfrac{\\sin^2 x}{\\cos^2 x} = \\tan^2 x$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Simplify $\\operatorname{cosec}^2 x - 1$.',
      answer: {type: 'expr', value: 'cot(x)^2', vars: ['x']},
      hint: 'Which of the three identities contains $\\operatorname{cosec}^2 x$?',
      solution: ['$1 + \\cot^2 x = \\operatorname{cosec}^2 x$', 'Subtract $1$ from both sides: $\\operatorname{cosec}^2 x - 1 = \\cot^2 x$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which of these statements is true for every angle $x$ for which both sides are defined?',
      answer: {type: 'mcq', choices: ['$\\sec^2 x = 1 + \\tan^2 x$', '$\\sin x + \\cos x = 1$', '$\\sec^2 x = 1 + \\tan x$', '$\\operatorname{cosec}^2 x = 1 + \\tan^2 x$'], correct: 0,
        why: {1: 'The identity is about squares. At $x = 45^\\circ$, $\\sin x + \\cos x \\approx 1.41$.',
          2: 'The tangent must be squared. At $x = 60^\\circ$: $\\sec^2 x = 4$ but $1 + \\tan x \\approx 2.73$.',
          3: 'Cosecant pairs with cotangent: $\\operatorname{cosec}^2 x = 1 + \\cot^2 x$. At $x = 30^\\circ$: $\\operatorname{cosec}^2 x = 4$, but $1 + \\tan^2 x = \\frac{4}{3}$.'}},
      hint: 'Test each statement with a simple angle such as $x = 60^\\circ$, or recall the identity you get by dividing by $\\cos^2 x$.',
      solution: ['Dividing $\\sin^2 x + \\cos^2 x = 1$ by $\\cos^2 x$ gives $\\tan^2 x + 1 = \\sec^2 x$.', 'The others fail at $x = 60^\\circ$ or $x = 45^\\circ$ (for example $\\sin 45^\\circ + \\cos 45^\\circ \\approx 1.41$).']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Angle $A$ is acute and $\\sin A = \\dfrac{3}{5}$. Find $\\tan A$, as a fraction.',
      answer: {type: 'number', value: 0.75, exact: '3/4'},
      hint: 'Find $\\cos A$ from $\\sin^2 A + \\cos^2 A = 1$. Acute means cosine is positive.',
      solution: ['$\\cos^2 A = 1 - \\frac{9}{25} = \\frac{16}{25}$, so $\\cos A = \\frac{4}{5}$ (acute).', '$\\tan A = \\dfrac{\\sin A}{\\cos A} = \\dfrac{3}{5} \\div \\dfrac{4}{5} = \\dfrac{3}{4}$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'Angle $A$ is obtuse and $\\sin A = \\dfrac{5}{13}$. Find the exact value of $\\tan A$, as a fraction.',
      answer: {type: 'number', value: -5 / 12, exact: '-5/12'},
      hint: 'Use $\\sin^2 A + \\cos^2 A = 1$ to find $\\cos A$. Then decide the sign: what is cosine in the second quadrant?',
      solution: ['$\\cos^2 A = 1 - \\frac{25}{169} = \\frac{144}{169}$, so $\\cos A = \\pm\\frac{12}{13}$.', '$A$ is obtuse, so $\\cos A$ is negative: $\\cos A = -\\frac{12}{13}$.', '$\\tan A = \\dfrac{5/13}{-12/13} = -\\dfrac{5}{12}$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Angle $A$ is between $180^\\circ$ and $270^\\circ$ and $\\cos A = -\\dfrac{4}{5}$. Find the exact value of $\\operatorname{cosec} A$, as a fraction.',
      answer: {type: 'number', value: -5 / 3, exact: '-5/3'},
      hint: 'Find $\\sin A$ first. Both sine and cosine are negative between $180^\\circ$ and $270^\\circ$.',
      solution: ['$\\sin^2 A = 1 - \\frac{16}{25} = \\frac{9}{25}$, so $\\sin A = \\pm\\frac{3}{5}$.', 'In the third quadrant sine is negative: $\\sin A = -\\frac{3}{5}$.', '$\\operatorname{cosec} A = \\dfrac{1}{\\sin A} = -\\dfrac{5}{3}$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Simplify $\\tan x + \\cot x$, giving your answer in terms of $\\sin x$ and $\\cos x$ only.',
      answer: {type: 'expr', value: '1/(sin(x)*cos(x))', vars: ['x']},
      hint: 'Write both terms as fractions of sin and cos, then combine over a common denominator. The top simplifies with an identity.',
      solution: ['$\\tan x + \\cot x = \\dfrac{\\sin x}{\\cos x} + \\dfrac{\\cos x}{\\sin x} = \\dfrac{\\sin^2 x + \\cos^2 x}{\\sin x\\cos x}$', 'The numerator is $1$, so the result is $\\dfrac{1}{\\sin x\\cos x}$.', 'An equivalent form such as $\\sec x\\operatorname{cosec} x$ is also correct.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'In a proof that $\\dfrac{1 - \\cos\\theta}{\\sin\\theta} + \\dfrac{\\sin\\theta}{1 - \\cos\\theta} \\equiv 2\\operatorname{cosec}\\theta$, the left-hand side is written over the common denominator $\\sin\\theta(1 - \\cos\\theta)$ with numerator $(1 - \\cos\\theta)^2 + \\sin^2\\theta$. Which expression is this numerator equal to?',
      answer: {type: 'mcq', choices: ['$2 - 2\\cos\\theta$', '$2$', '$1 + \\cos^2\\theta$', '$2 - 2\\cos^2\\theta$'], correct: 0,
        why: {1: 'You expanded $(1 - \\cos\\theta)^2$ as $1 - \\cos^2\\theta$, missing the middle term $-2\\cos\\theta$.',
          2: 'This is not a correct expansion: $(1 - \\cos\\theta)^2 = 1 - 2\\cos\\theta + \\cos^2\\theta$, not $1 + \\cos^2\\theta$.',
          3: 'You treated the middle term $-2\\cos\\theta$ as $-2\\cos^2\\theta$. In $(1 - \\cos\\theta)^2$ only the last term is squared.'}},
      hint: 'Expand the bracket in full, then use $\\sin^2\\theta + \\cos^2\\theta = 1$.',
      solution: ['$(1 - \\cos\\theta)^2 + \\sin^2\\theta = 1 - 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta$', '$= 1 - 2\\cos\\theta + 1 = 2 - 2\\cos\\theta$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Value of a reciprocal function from the original ratio
      id: 'g-recip-value', level: 1,
      make(r) {
        const fn = r.pick(['sin', 'cos', 'tan']);
        const rec = {sin: 'cosec', cos: 'sec', tan: 'cot'}[fn];
        const v = r.pick(fn === 'tan' ? [0.2, 0.25, 0.4, 0.5, 2, 4, 5, 8, 10, 0.125, 0.1] : [0.2, 0.25, 0.4, 0.5, 0.8, 0.125, 0.1, 0.05, 0.625]);
        const L = r.pick(['x', '\\theta', 'A']);
        const a = tex.num(roundTo(1 / v, 6));
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Given that $${FN[fn]} ${L} = ${tex.num(v)}$, find the value of $${FN[rec]} ${L}$.` : `$${FN[fn]} ${L} = ${tex.num(v)}$. Work out $${FN[rec]} ${L}$.`,
          answer: {type: 'number', value: 1 / v},
          hint: `$${FN[rec]} ${L}$ is the reciprocal of $${FN[fn]} ${L}$: turn the number upside down.`,
          solution: [`$${FN[rec]} ${L} = \\dfrac{1}{${FN[fn]} ${L}} = \\dfrac{1}{${tex.num(v)}} = ${a}$`]
        };
      }
    },
    {
      // Use an identity to find the square of another function
      id: 'g-identity-value', level: 1,
      make(r) {
        const kind = r.pick(['sin', 'cos', 'tan', 'cot', 'sec', 'cosec']);
        const L = r.pick(['x', '\\theta', 'A']);
        let v, ans, other, rule;
        if (kind === 'sin' || kind === 'cos') {
          v = r.pick([0.09, 0.16, 0.25, 0.36, 0.49, 0.64]); ans = roundTo(1 - v, 6); other = kind === 'sin' ? 'cos' : 'sin';
          rule = `\\sin^2 ${L} + \\cos^2 ${L} = 1`;
        } else if (kind === 'tan' || kind === 'cot') {
          v = r.int(1, 8); ans = v + 1; other = kind === 'tan' ? 'sec' : 'cosec';
          rule = kind === 'tan' ? `1 + \\tan^2 ${L} = \\sec^2 ${L}` : `1 + \\cot^2 ${L} = \\operatorname{cosec}^2 ${L}`;
        } else {
          v = r.int(2, 9); ans = v - 1; other = kind === 'sec' ? 'tan' : 'cot';
          rule = kind === 'sec' ? `1 + \\tan^2 ${L} = \\sec^2 ${L}` : `1 + \\cot^2 ${L} = \\operatorname{cosec}^2 ${L}`;
        }
        const sub = (kind === 'sin' || kind === 'cos') ? `1 - ${tex.num(v)}` : (kind === 'tan' || kind === 'cot') ? `1 + ${v}` : `${v} - 1`;
        return {
          level: 1, calc: false,
          prompt: `Given that $${FN[kind]}^2 ${L} = ${tex.num(v)}$, find the value of $${FN[other]}^2 ${L}$.`,
          answer: {type: 'number', value: ans},
          hint: 'One of the three identities links these two squared functions. Substitute the number you are given.',
          solution: [`Use $${rule}$.`, `$${FN[other]}^2 ${L} = ${sub} = ${tex.num(ans)}$`]
        };
      }
    },
    {
      // Products and quotients of trig functions reduce to one function
      id: 'g-single-function', level: 2,
      make(r) {
        const L = r.pick(LETTERS);
        const T = [
          {e: `\\tan ${L}\\cos ${L}`, c: `\\frac{\\sin ${L}}{\\cos ${L}} \\times \\cos ${L}`, a: 'sin', t: '\\sin'},
          {e: `\\cot ${L}\\sin ${L}`, c: `\\frac{\\cos ${L}}{\\sin ${L}} \\times \\sin ${L}`, a: 'cos', t: '\\cos'},
          {e: `\\sec ${L}\\sin ${L}`, c: `\\frac{1}{\\cos ${L}} \\times \\sin ${L} = \\frac{\\sin ${L}}{\\cos ${L}}`, a: 'tan', t: '\\tan'},
          {e: `\\cos ${L}\\operatorname{cosec} ${L}`, c: `\\cos ${L} \\times \\frac{1}{\\sin ${L}} = \\frac{\\cos ${L}}{\\sin ${L}}`, a: 'cot', t: '\\cot'},
          {e: `\\tan ${L} \\div \\sec ${L}`, c: `\\frac{\\sin ${L}}{\\cos ${L}} \\div \\frac{1}{\\cos ${L}} = \\frac{\\sin ${L}}{\\cos ${L}} \\times \\cos ${L}`, a: 'sin', t: '\\sin'},
          {e: `\\cot ${L} \\div \\operatorname{cosec} ${L}`, c: `\\frac{\\cos ${L}}{\\sin ${L}} \\div \\frac{1}{\\sin ${L}} = \\frac{\\cos ${L}}{\\sin ${L}} \\times \\sin ${L}`, a: 'cos', t: '\\cos'},
          {e: `\\sec ${L} \\div \\operatorname{cosec} ${L}`, c: `\\frac{1}{\\cos ${L}} \\div \\frac{1}{\\sin ${L}} = \\frac{1}{\\cos ${L}} \\times \\sin ${L}`, a: 'tan', t: '\\tan'}
        ];
        const q = r.pick(T);
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `Write $${q.e}$ as a single trigonometric function.` : `Simplify $${q.e}$ to a single trigonometric function of $${L}$.`,
          answer: {type: 'expr', value: `${q.a}(${L})`, vars: [L]},
          hint: 'Replace every function by sin and cos, then cancel.',
          solution: [`$${q.e} = ${q.c}$`, `After cancelling this is $${q.t} ${L}$.`]
        };
      }
    },
    {
      // Exact values of sec, cosec, cot at angles of any size
      id: 'g-exact-recip', level: 2,
      make(r) {
        const f = r.pick(['sec', 'cosec', 'cot']);
        let a = r.pick([30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330]);
        if (f === 'cosec' && a === 30) a = 150; // avoid duplicating static q1
        if (f === 'sec' && a === 120) a = 300; // avoid duplicating worked example 1
        const q = quadrant(a), ref = refAngle(a), E = RECIP[f];
        const base = E.base, neg = !positive(base, q), sg = neg ? '-' : '';
        const [vt, vp, bt, mid] = E[ref];
        const line1 = ref === a ? `$${FN[base]} ${a}^\\circ = ${bt}$` : `$${FN[base]} ${a}^\\circ = ${sg}${FN[base]} ${ref}^\\circ = ${sg}${bt}$`;
        const flip = `\\frac{1}{${sg}${bt}}`;
        return {
          level: 2, calc: false,
          prompt: `Find the exact value of $${FN[f]} ${a}^\\circ$.`,
          answer: {type: 'expr', value: `${sg}${vp}`, vars: []},
          hint: `Find the matching ratio first (${f === 'sec' ? 'cosine' : f === 'cosec' ? 'sine' : 'tangent'}), using the reference angle and the sign for the quadrant. Then flip it.`,
          solution: [line1, `$${FN[f]} ${a}^\\circ = ${flip}${mid ? ` = ${sg}${mid}` : ''} = ${sg}${vt}$`]
        };
      }
    },
    {
      // Simplify one expression using a Pythagorean identity
      id: 'g-identity-simplify', level: 2,
      make(r) {
        const L = r.pick(LETTERS), k = r.int(2, 5);
        const T = [
          {e: `\\frac{1 - \\cos^2 ${L}}{\\sin ${L}}`, a: `sin(${L})`, t: `\\sin ${L}`, s: [`$1 - \\cos^2 ${L} = \\sin^2 ${L}$`, `$\\dfrac{\\sin^2 ${L}}{\\sin ${L}} = \\sin ${L}$`]},
          {e: `${k}\\sec^2 ${L} - ${k}`, a: `${k}*tan(${L})^2`, t: `${k}\\tan^2 ${L}`, s: [`Factorise: $${k}(\\sec^2 ${L} - 1)$`, `$\\sec^2 ${L} - 1 = \\tan^2 ${L}$, so the result is $${k}\\tan^2 ${L}$.`]},
          {e: `${k}\\operatorname{cosec}^2 ${L} - ${k}`, a: `${k}*cot(${L})^2`, t: `${k}\\cot^2 ${L}`, s: [`Factorise: $${k}(\\operatorname{cosec}^2 ${L} - 1)$`, `$\\operatorname{cosec}^2 ${L} - 1 = \\cot^2 ${L}$, so the result is $${k}\\cot^2 ${L}$.`]},
          {e: `\\frac{1}{1 + \\tan^2 ${L}}`, a: `cos(${L})^2`, t: `\\cos^2 ${L}`, s: [`$1 + \\tan^2 ${L} = \\sec^2 ${L}$`, `$\\dfrac{1}{\\sec^2 ${L}} = \\cos^2 ${L}$`]},
          {e: `\\cos^2 ${L}(1 + \\tan^2 ${L})`, a: '1', t: '1', s: [`$1 + \\tan^2 ${L} = \\sec^2 ${L} = \\dfrac{1}{\\cos^2 ${L}}$`, `$\\cos^2 ${L} \\times \\dfrac{1}{\\cos^2 ${L}} = 1$`]},
          {e: `\\sin^2 ${L}(1 + \\cot^2 ${L})`, a: '1', t: '1', s: [`$1 + \\cot^2 ${L} = \\operatorname{cosec}^2 ${L} = \\dfrac{1}{\\sin^2 ${L}}$`, `$\\sin^2 ${L} \\times \\dfrac{1}{\\sin^2 ${L}} = 1$`]},
          {e: `\\frac{\\sec^2 ${L} - 1}{\\tan ${L}}`, a: `tan(${L})`, t: `\\tan ${L}`, s: [`$\\sec^2 ${L} - 1 = \\tan^2 ${L}$`, `$\\dfrac{\\tan^2 ${L}}{\\tan ${L}} = \\tan ${L}$`]},
          {e: `\\sin ${L}(1 + \\cot^2 ${L})`, a: `1/sin(${L})`, t: `\\operatorname{cosec} ${L}`, s: [`$1 + \\cot^2 ${L} = \\operatorname{cosec}^2 ${L}$`, `$\\sin ${L} \\times \\operatorname{cosec}^2 ${L} = \\sin ${L} \\times \\dfrac{1}{\\sin^2 ${L}} = \\dfrac{1}{\\sin ${L}} = \\operatorname{cosec} ${L}$`]}
        ];
        const q = r.pick(T);
        return {
          level: 2, calc: false,
          prompt: `Simplify $${q.e}$.`,
          answer: {type: 'expr', value: q.a, vars: [L]},
          hint: 'Look for a "$1 \\pm$ a squared function" that matches one of the three identities, and replace it.',
          solution: q.s
        };
      }
    },
    {
      // One ratio of an acute angle from another, using a right-angled triangle
      id: 'g-acute-ratio', level: 2,
      make(r) {
        const [a0, b0, c] = r.pick(TRIPLES);
        const [a, b] = r.chance(0.5) ? [a0, b0] : [b0, a0];
        const VAL = {sin: [a, c], cos: [b, c], tan: [a, b], cosec: [c, a], sec: [c, b], cot: [b, a]};
        const given = r.pick(['sin', 'cos', 'tan']);
        const recip = {sin: 'cosec', cos: 'sec', tan: 'cot'}[given];
        const ask = r.pick(['sin', 'cos', 'tan', 'cosec', 'sec', 'cot'].filter(f => f !== given && f !== recip));
        const [gp, gq] = VAL[given], [ap, aq] = VAL[ask];
        const side = {sin: ['opposite', 'hypotenuse'], cos: ['adjacent', 'hypotenuse'], tan: ['opposite', 'adjacent']}[given];
        const known = {sin: [a, c, b, 'adjacent', true], cos: [b, c, a, 'opposite', true], tan: [a, b, c, 'hypotenuse', false]}[given];
        const third = given === 'tan' ? `$\\sqrt{${a}^2 + ${b}^2} = ${c}$` : `$\\sqrt{${c}^2 - ${known[0]}^2} = ${known[2]}$`;
        return {
          level: 2, calc: false,
          prompt: `Angle $A$ is acute and $${FN[given]} A = ${frac(gp, gq)}$. Find $${FN[ask]} A$, as a fraction.`,
          answer: fracAnswer(ap, aq),
          hint: 'Sketch a right-angled triangle with the two sides the ratio tells you about, and use Pythagoras for the third side.',
          solution: [`$${FN[given]} A = \\dfrac{\\text{${side[0]}}}{\\text{${side[1]}}} = \\dfrac{${gp}}{${gq}}$, so take ${side[0]} $= ${gp}$ and ${side[1]} $= ${gq}$.`,
            `The third side is ${third}.`, `$${FN[ask]} A = ${frac(ap, aq)}$`]
        };
      }
    },
    {
      // Ratios from one ratio and the quadrant (sign decides the root)
      id: 'g-quadrant-ratio', level: 3,
      make(r) {
        const [a0, b0, c] = r.pick(TRIPLES);
        const [sn, cn] = r.chance(0.5) ? [a0, b0] : [b0, a0];
        const quad = r.pick([2, 3, 4]);
        const S = quad === 2 ? sn : -sn, C = quad === 4 ? cn : -cn;
        const desc = {2: 'obtuse', 3: 'between $180^\\circ$ and $270^\\circ$', 4: 'between $270^\\circ$ and $360^\\circ$'}[quad];
        const given = r.pick(['sin', 'cos']);
        const ask = r.pick(given === 'sin' ? ['tan', 'sec', 'cot'] : ['tan', 'cosec', 'cot']);
        const [gv, other] = given === 'sin' ? [S, C] : [C, S];
        const oname = given === 'sin' ? 'cos' : 'sin';
        const VAL = {tan: [S, C], sec: [c, C], cosec: [c, S], cot: [C, S]};
        const [ap, aq] = VAL[ask];
        const oneOver = f => `\\dfrac{1}{${f}}`;
        const form = {tan: `\\dfrac{\\sin A}{\\cos A} = \\dfrac{${frac(S, c)}}{${frac(C, c)}}`, sec: `${oneOver('\\cos A')} = ${oneOver(frac(C, c))}`,
          cosec: `${oneOver('\\sin A')} = ${oneOver(frac(S, c))}`, cot: `\\dfrac{\\cos A}{\\sin A} = \\dfrac{${frac(C, c)}}{${frac(S, c)}}`}[ask];
        const sq = given === 'sin' ? `$\\cos^2 A = 1 - \\sin^2 A = 1 - \\frac{${S * S}}{${c * c}} = \\frac{${other * other}}{${c * c}}$` : `$\\sin^2 A = 1 - \\cos^2 A = 1 - \\frac{${C * C}}{${c * c}} = \\frac{${other * other}}{${c * c}}$`;
        return {
          level: 3, calc: false,
          prompt: `Angle $A$ is ${desc} and $${FN[given]} A = ${frac(gv, c)}$. Find the exact value of $${FN[ask]} A$, as a fraction.`,
          answer: fracAnswer(ap, aq),
          hint: `Find $${oname === 'cos' ? '\\cos' : '\\sin'} A$ from $\\sin^2 A + \\cos^2 A = 1$, then choose the sign that matches the quadrant.`,
          solution: [sq, `So $${oname === 'cos' ? '\\cos' : '\\sin'} A = \\pm\\frac{${Math.abs(other)}}{${c}}$. In this quadrant it is ${other < 0 ? 'negative' : 'positive'}, so $${oname === 'cos' ? '\\cos' : '\\sin'} A = ${frac(other, c)}$.`,
            `$${FN[ask]} A = ${form} = ${frac(ap, aq)}$`]
        };
      }
    },
    {
      // Combine fractions and use an identity to reach a single term
      id: 'g-prove-simplify', level: 3,
      make(r) {
        const L = r.pick(LETTERS);
        const s = `\\sin ${L}`, c = `\\cos ${L}`;
        const T = [
          {e: `\\frac{${s}}{1 + ${c}} + \\frac{1 + ${c}}{${s}}`, a: `2/sin(${L})`, t: `2\\operatorname{cosec} ${L}`,
            s: [`$= \\dfrac{\\sin^2 ${L} + (1 + ${c})^2}{${s}(1 + ${c})} = \\dfrac{\\sin^2 ${L} + 1 + 2${c} + \\cos^2 ${L}}{${s}(1 + ${c})}$`, `$= \\dfrac{2 + 2${c}}{${s}(1 + ${c})} = \\dfrac{2(1 + ${c})}{${s}(1 + ${c})} = \\dfrac{2}{${s}}$`]},
          {e: `\\frac{${s}}{1 - ${c}} + \\frac{1 - ${c}}{${s}}`, a: `2/sin(${L})`, t: `2\\operatorname{cosec} ${L}`,
            s: [`$= \\dfrac{\\sin^2 ${L} + (1 - ${c})^2}{${s}(1 - ${c})} = \\dfrac{\\sin^2 ${L} + 1 - 2${c} + \\cos^2 ${L}}{${s}(1 - ${c})}$`, `$= \\dfrac{2 - 2${c}}{${s}(1 - ${c})} = \\dfrac{2(1 - ${c})}{${s}(1 - ${c})} = \\dfrac{2}{${s}}$`]},
          {e: `\\frac{1}{1 - ${s}} + \\frac{1}{1 + ${s}}`, a: `2/cos(${L})^2`, t: `2\\sec^2 ${L}`,
            s: [`$= \\dfrac{(1 + ${s}) + (1 - ${s})}{(1 - ${s})(1 + ${s})} = \\dfrac{2}{1 - \\sin^2 ${L}}$`, `$1 - \\sin^2 ${L} = \\cos^2 ${L}$, so the result is $\\dfrac{2}{\\cos^2 ${L}}$.`]},
          {e: `\\frac{1}{1 - ${c}} + \\frac{1}{1 + ${c}}`, a: `2/sin(${L})^2`, t: `2\\operatorname{cosec}^2 ${L}`,
            s: [`$= \\dfrac{(1 + ${c}) + (1 - ${c})}{(1 - ${c})(1 + ${c})} = \\dfrac{2}{1 - \\cos^2 ${L}}$`, `$1 - \\cos^2 ${L} = \\sin^2 ${L}$, so the result is $\\dfrac{2}{\\sin^2 ${L}}$.`]},
          {e: `\\tan ${L} + \\cot ${L}`, a: `1/(sin(${L})*cos(${L}))`, t: `\\dfrac{1}{${s}${c}}`,
            s: [`$= \\dfrac{${s}}{${c}} + \\dfrac{${c}}{${s}} = \\dfrac{\\sin^2 ${L} + \\cos^2 ${L}}{${s}${c}}$`, `The numerator is $1$, so the result is $\\dfrac{1}{${s}${c}}$.`]},
          {e: `\\frac{${c}}{1 - ${s}} - \\frac{${c}}{1 + ${s}}`, a: `2*tan(${L})`, t: `2\\tan ${L}`,
            s: [`$= \\dfrac{${c}(1 + ${s}) - ${c}(1 - ${s})}{(1 - ${s})(1 + ${s})} = \\dfrac{2${s}${c}}{1 - \\sin^2 ${L}}$`, `$1 - \\sin^2 ${L} = \\cos^2 ${L}$, so this is $\\dfrac{2${s}${c}}{\\cos^2 ${L}} = \\dfrac{2${s}}{${c}}$.`]}
        ];
        const q = r.pick(T);
        return {
          level: 3, calc: false,
          prompt: `Simplify $${q.e}$ to a single term.`,
          answer: {type: 'expr', value: q.a, vars: [L]},
          hint: 'Combine over a common denominator, expand the top, and use an identity to simplify it before cancelling.',
          solution: [...q.s, `So $${q.e} = ${q.t}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Why bother',
        layout: 'board',
        beats: [
          {say: 'Cambridge loves to give you something messy and ask you to show that it is really simple.',
            do: [{title: 'Six trig functions'}, {math: '\\frac{1 - \\cos^2 x}{\\sin x}', id: 'q'}]},
          {say: 'Today you meet three new ratios, and one identity that makes messy trig collapse.',
            do: [{text: 'sec, cosec, cot, and $\\sin^2 x + \\cos^2 x = 1$', tone: 'accent'}]},
          {say: 'By the end, that fraction will take you one line. First, the tools.',
            do: [{box: 'q'}]}
        ]
      },
      {
        chapter: 'Pythagoras on a circle',
        layout: 'split',
        figure: {view: [-3.7, 3.7, -3.5, 3.5], equal: true},
        beats: [
          {say: 'Draw a circle of radius one, and a point on it at angle theta.',
            do: [{title: 'Where the identity comes from'},
              {draw: [{seg: [[-3.4, 0], [3.4, 0]], color: 'muted'}, {seg: [[0, -3.2], [0, 3.2]], color: 'muted'}, {circle: [[0, 0], 3], color: 'white'}]},
              {draw: [{seg: [[0, 0], [2.298, 1.928]], id: 'rad', color: 'orange', label: '$1$', anchor: 'nw'}, {point: [2.298, 1.928], color: 'yellow'}]}]},
          {say: 'Drop a line straight down. Its height is sine theta.',
            do: [{draw: {seg: [[2.298, 0], [2.298, 1.928]], id: 'sinl', color: 'pink', label: '$\\sin\\theta$', anchor: 'e'}}]},
          {say: 'The distance across is cosine theta.',
            do: [{draw: [{seg: [[0, 0], [2.298, 0]], id: 'cosl', color: 'green', label: '$\\cos\\theta$', anchor: 's'}, {angle: [[2.298, 1.928], [2.298, 0], [0, 0]], right: true, color: 'white'}]}]},
          {say: 'That is a right-angled triangle with hypotenuse one. So Pythagoras gives us the identity.',
            do: [{math: '\\cos^2\\theta + \\sin^2\\theta = 1', id: 'pyth'}, {box: 'pyth'}]},
          {say: 'It holds for every angle, however big, because sine and cosine are the coordinates of a point on the circle and the squares always add to one.',
            do: [{text: 'True for **every** angle $\\theta$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Three new ratios',
        layout: 'board',
        beats: [
          {say: 'You already know that tangent is sine over cosine.',
            do: [{title: 'The six functions'}, {math: '\\tan\\theta = \\sin\\theta / \\cos\\theta'}]},
          {say: 'Secant is one over cosine.',
            do: [{math: '\\sec\\theta = 1 / \\cos\\theta', id: 'sec'}]},
          {say: 'Cosecant, written cosec, is one over sine.',
            do: [{math: '\\operatorname{cosec}\\theta = 1 / \\sin\\theta', id: 'csc'}]},
          {say: 'Cotangent is one over tangent, which is also cosine over sine.',
            do: [{math: '\\cot\\theta = 1 / \\tan\\theta = \\cos\\theta / \\sin\\theta', id: 'cot'}]},
          {say: 'Watch the pairing. Secant goes with cosine, and cosec goes with sine. The letters do not match.',
            do: [{text: 'sec pairs with cos. cosec pairs with sin.', tone: 'warn'}, {box: 'sec'}, {box: 'csc'}]},
          {say: 'Each is undefined where its bottom line is zero. Secant of ninety degrees, for example, does not exist.',
            do: [{text: '$\\sec 90^\\circ$ is undefined: $\\cos 90^\\circ = 0$', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Any angle',
        layout: 'split',
        figure: {view: [-3.7, 3.7, -3.5, 3.5], equal: true},
        beats: [
          {say: 'Now a bigger angle. Find the secant of one hundred and twenty degrees.',
            do: [{title: 'Angles of any size'}, {math: '\\sec 120^\\circ', id: 'q'},
              {draw: [{seg: [[-3.4, 0], [3.4, 0]], color: 'muted'}, {seg: [[0, -3.2], [0, 3.2]], color: 'muted'}, {circle: [[0, 0], 3], color: 'white'}]},
              {draw: [{seg: [[0, 0], [-1.5, 2.598]], id: 'r120', color: 'orange'}, {arc: [[0, 0], 0.7, 0, 120], color: 'yellow', label: '$120^\\circ$', anchor: 'ne'}]}]},
          {say: 'Drop a line to the axis. The reference angle is sixty degrees.',
            do: [{draw: [{seg: [[-1.5, 2.598], [-1.5, 0]], color: 'pink', dashed: true}, {arc: [[0, 0], 0.9, 120, 180], color: 'green', label: '$60^\\circ$', anchor: 'nw'}]}]},
          {say: 'Cosine measures across, and across is negative here. So cosine of one twenty is minus a half.',
            do: [{math: '\\cos 120^\\circ = -\\tfrac{1}{2}', id: 'c'}]},
          {say: 'Now flip it. One over minus a half is minus two.',
            do: [{math: '\\sec 120^\\circ = 1/(-\\tfrac{1}{2}) = -2', id: 'a'}, {box: 'a'}]},
          {say: 'A reciprocal always keeps the sign of the ratio it comes from.',
            do: [{text: 'Same sign as $\\cos$, so $\\sec$ is negative too.', tone: 'accent'}]},
          {say: 'Your turn. Find the exact value of cosec of two hundred and ten degrees.',
            do: [{clear: 'board'}, {clear: 'figure'}, {draw: [{seg: [[-3.4, 0], [3.4, 0]], color: 'muted'}, {seg: [[0, -3.2], [0, 3.2]], color: 'muted'}, {circle: [[0, 0], 3], color: 'white'}]},
              {try: 'Find the exact value of $\\operatorname{cosec} 210^\\circ$.', seconds: 8}]},
          {say: 'Two ten is in the third quadrant, with reference angle thirty. Sine is minus a half, so cosec is minus two.',
            do: [{draw: [{seg: [[0, 0], [-2.598, -1.5]], color: 'blue'}, {seg: [[-2.598, -1.5], [-2.598, 0]], color: 'blue', dashed: true},
                {arc: [[0, 0], 0.9, 180, 210], color: 'green', label: '$30^\\circ$', anchor: 'sw'}]},
              {answer: '$\\sin 210^\\circ = -\\tfrac{1}{2}$, so $\\operatorname{cosec} 210^\\circ = -2$'}]}
        ]
      },
      {
        chapter: 'Two more identities',
        layout: 'split',
        figure: {view: [-1.3, 7.3, -1.2, 5.3], equal: true},
        beats: [
          {say: 'Take that triangle again, with sides cosine, sine, and one.',
            do: [{title: 'Dividing the identity'}, {math: '\\cos^2\\theta + \\sin^2\\theta = 1', id: 'i0'},
              {draw: [{poly: [[0, 0], [4, 0], [4, 3]], color: 'blue', fill: true}, {angle: [[4, 3], [4, 0], [0, 0]], right: true, color: 'white'},
                {label: [2, 0], text: '$\\cos\\theta$', anchor: 's'}, {label: [4, 1.5], text: '$\\sin\\theta$', anchor: 'e'}, {label: [2, 1.5], text: '$1$', anchor: 'nw'}]}]},
          {say: 'Divide every side by cosine theta, and the triangle scales up.',
            do: [{clear: 'figure'}, {draw: [{poly: [[0, 0], [5, 0], [5, 3.75]], color: 'green', fill: true}, {angle: [[5, 3.75], [5, 0], [0, 0]], right: true, color: 'white'}]}]},
          {say: 'The base becomes one, the upright becomes tan theta, and the hypotenuse becomes sec theta.',
            do: [{draw: [{label: [2.5, 0], text: '$1$', anchor: 's'}, {label: [5, 1.9], text: '$\\tan\\theta$', anchor: 'e'}, {label: [2.5, 1.9], text: '$\\sec\\theta$', anchor: 'nw'}]}]},
          {say: 'Pythagoras on this triangle gives one plus tan squared equals sec squared.',
            do: [{math: '1 + \\tan^2\\theta = \\sec^2\\theta', id: 'i1'}, {box: 'i1'}]},
          {say: 'Divide by sine squared instead, and you get one plus cot squared equals cosec squared.',
            do: [{math: '1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta', id: 'i2'}, {box: 'i2'}]},
          {say: 'Back to the start. One minus cos squared is sine squared, so the fraction is just sine x.',
            do: [{clear: 'board'}, {math: '\\frac{1 - \\cos^2 x}{\\sin x} = \\frac{\\sin^2 x}{\\sin x}', id: 'h1'}, {math: '= \\sin x', id: 'h2'}, {box: 'h2'}]}
        ]
      },
      {
        chapter: 'Exam-style proof',
        layout: 'board',
        beats: [
          {say: 'Exam style. Show that one minus cos over sine, plus sine over one minus cos, equals two cosec theta.',
            do: [{title: 'Prove the identity'}, {math: '\\frac{1 - \\cos\\theta}{\\sin\\theta} + \\frac{\\sin\\theta}{1 - \\cos\\theta} \\equiv 2\\operatorname{cosec}\\theta', id: 'q'}]},
          {say: 'Work on the left side only. Combine the fractions over a common denominator.',
            do: [{math: '\\text{LHS} = \\frac{(1 - \\cos\\theta)^2 + \\sin^2\\theta}{\\sin\\theta(1 - \\cos\\theta)}', id: 's1'}]},
          {say: 'Expand the squared bracket on top. Do not forget the middle term.',
            do: [{math: '= \\frac{1 - 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta(1 - \\cos\\theta)}', id: 's2'}]},
          {say: 'Cos squared plus sin squared is one, so the top becomes two minus two cos theta.',
            do: [{clear: 'board'}, {math: '= \\frac{1 - 2\\cos\\theta + \\cos^2\\theta + \\sin^2\\theta}{\\sin\\theta(1 - \\cos\\theta)}', id: 's2b'},
              {math: '= \\frac{2 - 2\\cos\\theta}{\\sin\\theta(1 - \\cos\\theta)}', id: 's3'}]},
          {say: 'Factorise the top as two lots of one minus cos theta.',
            do: [{math: '= \\frac{2(1 - \\cos\\theta)}{\\sin\\theta(1 - \\cos\\theta)}', id: 's4'}]},
          {say: 'The brackets cancel, leaving two over sine, which is two cosec theta.',
            do: [{math: '= \\frac{2}{\\sin\\theta} = 2\\operatorname{cosec}\\theta', id: 's5'}, {box: 's5'}]},
          {say: 'That is the right side, so the identity is proved. Never work on both sides at once.',
            do: [{text: 'LHS = RHS. Work on **one** side only.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'A tempting slip. Sine squared plus cosine squared is one, so sine plus cosine is one.',
            do: [{title: 'Watch out'}, {math: '\\sin x + \\cos x = 1', id: 'w1', note: 'wrong: only the squares add to one'}, {strike: 'w1'}]},
          {say: 'Test forty five degrees. Both are about zero point seven one, and they add to one point four one.',
            do: [{math: '\\sin 45^\\circ + \\cos 45^\\circ \\approx 1.41', id: 't1'}]},
          {say: 'Another slip is saying cosec is one over cosine. It is one over sine.',
            do: [{math: '\\operatorname{cosec}\\theta = 1/\\cos\\theta', id: 'w2', note: 'wrong'}, {strike: 'w2'}, {math: '\\operatorname{cosec}\\theta = 1/\\sin\\theta', id: 'r2'}]},
          {say: 'And with an obtuse angle, cosine is negative, so take the negative square root.',
            do: [{math: '\\sin A = \\tfrac{3}{5}\\ \\Rightarrow\\ \\cos A = -\\tfrac{4}{5}', id: 'r3', note: 'obtuse: $\\cos A < 0$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Secant, cosec and cot are the reciprocals of cos, sin and tan, and each keeps the same sign.',
            do: [{clear: 'board'}, {title: 'Recap'}, {math: '\\sec = 1/\\cos \\qquad \\operatorname{cosec} = 1/\\sin \\qquad \\cot = 1/\\tan', id: 'k1'}]},
          {say: 'Three identities: sin squared plus cos squared is one, one plus tan squared is sec squared, one plus cot squared is cosec squared.',
            do: [{math: '\\sin^2\\theta + \\cos^2\\theta = 1', id: 'k2'}, {math: '1 + \\tan^2\\theta = \\sec^2\\theta', id: 'k3'}, {math: '1 + \\cot^2\\theta = \\operatorname{cosec}^2\\theta', id: 'k4'}]},
          {say: 'To prove an identity, pick one side, use the identities, and finish on the other.',
            do: [{text: 'One side only. Change to sin and cos if stuck.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
