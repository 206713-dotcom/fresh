// Derivative rules and composite functions (0606 14.1-14.4): derivatives of x^n (any rational n), sin, cos, tan,
// e^x, ln x; constant multiples and sums; the chain rule; product and quotient rules; f'' notation. Radians always.
// Tangents, normals, stationary points and rates of change belong to the `stationary` topic: here the only use of
// the derivative is a gradient or a value of x where it is zero.
import {tex, plain} from '../../js/gen.js';

const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** TeX of a polynomial-like list of [coefficient, power] pairs. */
const texPoly = (list, v = 'x') => list.filter(([c]) => c !== 0).map(([c, e], i) => tex.term(c, v, e, i === 0)).join('');
/** Parser-syntax version of the same list. */
const cx = (c, body) => (c === 1 ? body : c === -1 ? `-${body}` : `${c}${body}`);
const sumP = parts => parts.join('+').replace(/\+-/g, '-');
const powP = (v, e) => (e === 1 ? v : `${v}^${e < 0 || !Number.isInteger(e) ? `(${e})` : e}`);
const plainPoly = (list, v = 'x') => sumP(list.filter(([c]) => c !== 0).map(([c, e]) => (e === 0 ? `${c}` : cx(c, powP(v, e)))));
/** Linear ax + b in clean parser syntax: x - 6, 2x + 3. */
const linS = (a, b, v = 'x') => `${cx(a, v)}${b > 0 ? '+' : '-'}${Math.abs(b)}`;
/** ax + b in TeX and in parser syntax. */
const lin = (a, b, v = 'x') => tex.poly([a, b], v);
const linP = (a, b, v = 'x') => `((${a})*${v}+(${b}))`;
/** "e^{...}" with a power that may be a linear expression. */
const eTex = p => `\\mathrm{e}^{${p}}`;
/** Superscript for a power, hidden when it is 1. */
const pw = e => (e === 1 ? '' : `^{${e}}`);

export default {
  id: 'derivative-rules',
  title: 'Derivative rules and composite functions',
  unit: 'calculus',
  tier: 'additional',
  requires: ['curve-graphs', 'logarithms', 'trig-identities'],
  syllabus: {'0606': ['14.1', '14.2', '14.3', '14.4']},
  summary: 'Differentiate powers, logs, exponentials and trig functions, then combine them with the chain, product and quotient rules.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'The derivative tells you how steeply a curve is rising at every point: it is the engine behind speed, growth rates and finding the best value of anything. A short list of standard results, plus three rules for combining them, lets you differentiate almost any function you will meet.',
    sections: [
      {
        title: 'The gradient function and the standard results',
        body: [
          'The **derivative** $\\dfrac{dy}{dx}$ (also written $f\'(x)$) is the gradient of the curve at the point with that $x$-value. For $y = x^2$ the gradient is $2$ at $x = 1$, $4$ at $x = 2$ and $6$ at $x = 3$: it is always $2x$.',
          'For powers, bring the power down in front and take one off the power. This works for **any** rational power, so rewrite roots and reciprocals as powers first: $\\sqrt{x} = x^{1/2}$ and $\\dfrac{1}{x^2} = x^{-2}$.',
          'Constant multiples and sums are easy: differentiate each term separately and keep the constant multiplier. Constants disappear, because a flat line has gradient $0$.',
          'For the other standard functions you must learn the results below. Trigonometric results only work with $x$ in **radians**.'
        ],
        formula: '\\dfrac{d}{dx}\\left(x^n\\right) = nx^{n-1}',
        tip: 'Rewrite before you differentiate. $\\dfrac{5}{x^3}$ is $5x^{-3}$, so its derivative is $-15x^{-4}$. Trying to differentiate a fraction "as it stands" is where most errors start.'
      },
      {
        title: 'The chain rule: a function of a function',
        body: [
          'To differentiate $\\sin(3x)$ or $(2x + 1)^5$ you are differentiating an **outer** function applied to an **inner** one. Differentiate the outer function, leave the inner part alone, then **multiply by the derivative of the inner part**.',
          'Why multiply? If the inside changes three times as fast as $x$, then the whole function changes three times as fast as it would if the inside were just $x$. For $\\sin(3x)$ the outer derivative is $\\cos(3x)$ and the inner derivative is $3$, so the answer is $3\\cos(3x)$.',
          'Two results come up constantly: $\\dfrac{d}{dx}\\left(\\mathrm{e}^{ax+b}\\right) = a\\mathrm{e}^{ax+b}$ and $\\dfrac{d}{dx}\\ln(ax+b) = \\dfrac{a}{ax+b}$.'
        ],
        formula: '\\dfrac{d}{dx}\\,f(u) = f\'(u) \\times \\dfrac{du}{dx}',
        tip: 'After every chain-rule answer ask: "did I multiply by the derivative of the inside?" It is the most commonly forgotten factor.'
      },
      {
        title: 'Products and quotients',
        body: [
          'When two functions of $x$ are **multiplied**, such as $x^2\\sin x$, you cannot differentiate each and multiply. Picture a rectangle with sides $u$ and $v$: nudge $u$ and the area grows by a strip $v\\,\\Delta u$; nudge $v$ and it grows by a strip $u\\,\\Delta v$. That gives the product rule.',
          'For a **fraction** $\\dfrac{u}{v}$, use the quotient rule. The order on top matters: it is $u\'v - uv\'$, and the whole of the bottom is squared.',
          'The **second derivative** $\\dfrac{d^2y}{dx^2}$ (or $f\'\'(x)$) is simply the derivative of the derivative: differentiate twice.'
        ],
        formula: '\\dfrac{d}{dx}(uv) = u\'v + uv\' \\qquad \\dfrac{d}{dx}\\!\\left(\\dfrac{u}{v}\\right) = \\dfrac{u\'v - uv\'}{v^2}',
        tip: 'Label $u$, $v$, $u\'$ and $v\'$ in a little table before you start. Most slips are a wrong bracket, not a wrong rule.'
      }
    ],
    keyFacts: [
      {label: 'Powers (any rational $n$)', tex: '\\dfrac{d}{dx}(x^n) = nx^{n-1}'},
      {label: 'Exponential and log', tex: '\\dfrac{d}{dx}(\\mathrm{e}^x) = \\mathrm{e}^x, \\quad \\dfrac{d}{dx}(\\ln x) = \\dfrac{1}{x}'},
      {label: 'Trigonometric (radians)', tex: '(\\sin x)\' = \\cos x, \\quad (\\cos x)\' = -\\sin x, \\quad (\\tan x)\' = \\sec^2 x'},
      {label: 'Chain rule', tex: '\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}'},
      {label: 'Product rule', tex: '(uv)\' = u\'v + uv\''},
      {label: 'Quotient rule', tex: '\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Powers, roots and reciprocals',
      level: 1,
      question: 'Differentiate $y = 4x^3 - \\dfrac{6}{x^2} + 5\\sqrt{x}$ with respect to $x$.',
      steps: [
        {text: 'The rules for powers only work on terms of the form $x^n$, so first rewrite the fraction and the root as powers.', tex: 'y = 4x^3 - 6x^{-2} + 5x^{1/2}'},
        {text: 'Differentiate the first term: multiply the coefficient by the power, then reduce the power by one.', tex: '4x^3 \\to 4 \\times 3x^2 = 12x^2'},
        {text: 'The second term has a negative power. The rule still works: $-6 \\times (-2) = +12$, and $-2 - 1 = -3$.', tex: '-6x^{-2} \\to +12x^{-3}'},
        {text: 'The third has a fractional power: $5 \\times \\tfrac{1}{2} = \\tfrac{5}{2}$, and $\\tfrac{1}{2} - 1 = -\\tfrac{1}{2}$.', tex: '5x^{1/2} \\to \\tfrac{5}{2}x^{-1/2}'},
        {text: 'Put the results together. If you like, turn the powers back into a fraction and a root.', tex: '\\dfrac{dy}{dx} = 12x^2 + 12x^{-3} + \\tfrac{5}{2}x^{-1/2} = 12x^2 + \\dfrac{12}{x^3} + \\dfrac{5}{2\\sqrt{x}}'}
      ],
      answer: '$\\dfrac{dy}{dx} = 12x^2 + 12x^{-3} + \\tfrac{5}{2}x^{-1/2}$'
    },
    {
      title: 'Product and chain together',
      level: 2,
      question: 'Differentiate $y = x^2\\mathrm{e}^{3x}$.',
      steps: [
        {text: 'This is two functions multiplied, so use the product rule. Name the parts and find each derivative.', tex: 'u = x^2,\\ u\' = 2x \\qquad v = \\mathrm{e}^{3x},\\ v\' = ?'},
        {text: 'To differentiate $v = \\mathrm{e}^{3x}$ you need the chain rule: $\\mathrm{e}^{3x}$ stays the same, and we multiply by the derivative of the inside, $3$.', tex: 'v\' = 3\\mathrm{e}^{3x}'},
        {text: 'Now apply $u\'v + uv\'$, writing each piece in full.', tex: '\\dfrac{dy}{dx} = 2x\\,\\mathrm{e}^{3x} + x^2 \\times 3\\mathrm{e}^{3x}'},
        {text: 'Both terms share $x\\mathrm{e}^{3x}$. Factorising makes the answer neat, and is useful later when you set the derivative to zero.', tex: '\\dfrac{dy}{dx} = x\\mathrm{e}^{3x}(2 + 3x)'}
      ],
      answer: '$\\dfrac{dy}{dx} = x\\mathrm{e}^{3x}(2 + 3x)$'
    },
    {
      title: 'An exam-style question with a quotient',
      level: 3,
      question: 'A curve has equation $y = \\dfrac{x^2}{x + 1}$ for $x \\neq -1$. Find $\\dfrac{dy}{dx}$ and hence find the values of $x$ for which the gradient is zero.',
      steps: [
        {text: 'A fraction of two functions of $x$ calls for the quotient rule. Label the four pieces first.', tex: 'u = x^2,\\ u\' = 2x \\qquad v = x + 1,\\ v\' = 1'},
        {text: 'Substitute into $\\dfrac{u\'v - uv\'}{v^2}$. Keep $u\'v$ first, because the order of the subtraction matters.', tex: '\\dfrac{dy}{dx} = \\dfrac{2x(x+1) - x^2 \\times 1}{(x+1)^2}'},
        {text: 'Expand the top and collect like terms.', tex: '\\dfrac{dy}{dx} = \\dfrac{2x^2 + 2x - x^2}{(x+1)^2} = \\dfrac{x^2 + 2x}{(x+1)^2}'},
        {text: 'A fraction is zero only when its numerator is zero (the denominator cannot be zero). Factorise the numerator.', tex: 'x^2 + 2x = x(x + 2) = 0'},
        {text: 'So the gradient is zero at two values of $x$. Both are allowed, because neither makes $x + 1$ zero.', tex: 'x = 0 \\text{ or } x = -2'}
      ],
      answer: '$\\dfrac{dy}{dx} = \\dfrac{x^2 + 2x}{(x+1)^2}$; the gradient is zero at $x = 0$ and $x = -2$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\dfrac{d}{dx}\\left(x^2\\sin x\\right) = 2x \\times \\cos x$',
      right: '$\\dfrac{d}{dx}\\left(x^2\\sin x\\right) = 2x\\sin x + x^2\\cos x$',
      why: 'The derivative of a product is not the product of the derivatives. Test with $x \\times x = x^2$: the true derivative is $2x$, but multiplying the derivatives would give $1 \\times 1 = 1$.'
    },
    {
      wrong: '$\\dfrac{d}{dx}\\sin(3x) = \\cos(3x)$',
      right: '$\\dfrac{d}{dx}\\sin(3x) = 3\\cos(3x)$',
      why: 'The inside, $3x$, changes three times as fast as $x$, so the whole graph is three times as steep. Forgetting the factor of the inner derivative is the commonest chain-rule error. Check by looking at $x = 0$: $\\sin(3x)$ climbs about three times as fast as $\\sin x$.'
    },
    {
      wrong: '$\\dfrac{d}{dx}\\left(\\dfrac{x}{x+2}\\right) = \\dfrac{1}{1} = 1$',
      right: '$\\dfrac{d}{dx}\\left(\\dfrac{x}{x+2}\\right) = \\dfrac{1(x+2) - x(1)}{(x+2)^2} = \\dfrac{2}{(x+2)^2}$',
      why: 'The quotient rule needs both $u\'v - uv\'$ on top and $v^2$ underneath: you cannot differentiate the top and the bottom separately. At $x = 0$ the curve has gradient $\\tfrac{2}{4}$, not $1$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Differentiate $y = 5x^4 - 3x^2 + 7x - 2$ with respect to $x$.',
      answer: {type: 'expr', value: '20x^3-6x+7', vars: ['x']},
      hint: 'Take each term in turn: multiply by the power, then reduce the power by one. The constant disappears.',
      solution: ['$5x^4 \\to 5 \\times 4x^3 = 20x^3$', '$-3x^2 \\to -6x$, $\\ 7x \\to 7$, and $-2 \\to 0$.', '$\\dfrac{dy}{dx} = 20x^3 - 6x + 7$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ when $y = \\dfrac{3}{x^2} + 4\\sqrt{x}$.',
      answer: {type: 'expr', value: '-6x^(-3)+2x^(-1/2)', vars: ['x']},
      hint: 'Rewrite both terms as powers of $x$ before you differentiate: a power on the bottom of a fraction is a negative power.',
      solution: ['$y = 3x^{-2} + 4x^{1/2}$', '$\\dfrac{dy}{dx} = 3(-2)x^{-3} + 4 \\times \\tfrac{1}{2}x^{-1/2}$', '$\\dfrac{dy}{dx} = -6x^{-3} + 2x^{-1/2}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Differentiate $y = \\mathrm{e}^{5x}$.',
      answer: {type: 'mcq', choices: ['$5\\mathrm{e}^{5x}$', '$\\mathrm{e}^{5x}$', '$5x\\mathrm{e}^{5x-1}$', '$\\dfrac{1}{5}\\mathrm{e}^{5x}$'], correct: 0,
        why: {1: '$\\mathrm{e}^{x}$ is unchanged only when the power is just $x$. The inside, $5x$, has derivative $5$, which must multiply the result.',
          2: 'That is the power rule, which only applies to $x^n$. Here the variable is in the power, not the base.',
          3: 'You divided by $5$ (as when integrating). When differentiating, you multiply by the derivative of the inside.'}},
      hint: '$\\mathrm{e}^{\\text{something}}$ stays as it is, but there is a chain-rule factor from the "something".',
      solution: ['Outer function: $\\mathrm{e}^u \\to \\mathrm{e}^u$. Inner function: $u = 5x$, with $u\' = 5$.', '$\\dfrac{dy}{dx} = \\mathrm{e}^{5x} \\times 5 = 5\\mathrm{e}^{5x}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Differentiate $y = 3\\sin x + 2\\cos x$, where $x$ is in radians.',
      answer: {type: 'expr', value: '3cos(x)-2sin(x)', vars: ['x']},
      hint: 'Differentiate each term separately and keep the constant multiplier. Remember that $\\cos x$ differentiates to something with a minus sign.',
      solution: ['$\\dfrac{d}{dx}(\\sin x) = \\cos x$ and $\\dfrac{d}{dx}(\\cos x) = -\\sin x$.', '$\\dfrac{dy}{dx} = 3\\cos x + 2(-\\sin x) = 3\\cos x - 2\\sin x$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Given that $f(x) = x^3 - 4x$, find the value of $f\'(2)$.',
      answer: {type: 'number', value: 8},
      hint: 'First find $f\'(x)$, then substitute $x = 2$.',
      solution: ['$f\'(x) = 3x^2 - 4$', '$f\'(2) = 3(2)^2 - 4 = 12 - 4 = 8$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Differentiate $y = (3x + 2)^5$.',
      answer: {type: 'expr', value: '15(3x+2)^4', vars: ['x']},
      hint: 'Outer function: something to the power $5$. Inner function: $3x + 2$. Do not forget to multiply by the derivative of the inner part.',
      solution: ['Let $u = 3x + 2$, so $y = u^5$, $\\dfrac{dy}{du} = 5u^4$ and $\\dfrac{du}{dx} = 3$.', '$\\dfrac{dy}{dx} = 5u^4 \\times 3 = 15(3x + 2)^4$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Differentiate $y = \\ln(4x - 1)$ with respect to $x$.',
      answer: {type: 'expr', value: '4/(4x-1)', vars: ['x']},
      hint: 'For $\\ln u$ the derivative is $\\dfrac{u\'}{u}$.',
      solution: ['Let $u = 4x - 1$, so $u\' = 4$.', '$\\dfrac{dy}{dx} = \\dfrac{u\'}{u} = \\dfrac{4}{4x - 1}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Use the product rule to differentiate $y = x^2\\sin x$ (with $x$ in radians).',
      answer: {type: 'expr', value: '2x*sin(x)+x^2*cos(x)', vars: ['x']},
      hint: 'Take $u = x^2$ and $v = \\sin x$, find $u\'$ and $v\'$, then use $u\'v + uv\'$.',
      solution: ['$u = x^2$, $u\' = 2x$; $\\ v = \\sin x$, $v\' = \\cos x$.', '$\\dfrac{dy}{dx} = u\'v + uv\' = 2x\\sin x + x^2\\cos x$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Differentiate $y = \\dfrac{2x}{x - 3}$ for $x \\neq 3$. Give your answer as a single fraction.',
      answer: {type: 'expr', value: '-6/(x-3)^2', vars: ['x']},
      hint: 'Quotient rule with $u = 2x$ and $v = x - 3$. The top of the answer is $u\'v - uv\'$.',
      solution: ['$u = 2x$, $u\' = 2$; $\\ v = x - 3$, $v\' = 1$.', '$\\dfrac{dy}{dx} = \\dfrac{2(x - 3) - 2x(1)}{(x - 3)^2} = \\dfrac{2x - 6 - 2x}{(x-3)^2}$', '$\\dfrac{dy}{dx} = \\dfrac{-6}{(x - 3)^2}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which is the derivative of $y = \\cos(2x)$, with $x$ in radians?',
      answer: {type: 'mcq', choices: ['$-2\\sin(2x)$', '$-\\sin(2x)$', '$2\\sin(2x)$', '$-2\\cos(2x)$'], correct: 0,
        why: {1: 'You have forgotten the chain-rule factor: the inside $2x$ has derivative $2$.',
          2: 'The derivative of $\\cos$ is $-\\sin$. The minus sign cannot be lost.',
          3: 'Cosine differentiates to sine, not to cosine. Do not mix this up with $\\mathrm{e}^x$, which stays as it is.'}},
      hint: 'Outer: $\\cos u \\to -\\sin u$. Then multiply by the derivative of $2x$.',
      solution: ['$\\dfrac{d}{du}(\\cos u) = -\\sin u$ and $\\dfrac{du}{dx} = 2$.', '$\\dfrac{dy}{dx} = -\\sin(2x) \\times 2 = -2\\sin(2x)$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Given that $y = x^4 - \\dfrac{2}{x}$, find $\\dfrac{d^2y}{dx^2}$.',
      answer: {type: 'expr', value: '12x^2-4x^(-3)', vars: ['x']},
      hint: 'Rewrite $\\dfrac{2}{x}$ as $2x^{-1}$, differentiate once, then differentiate your answer again.',
      solution: ['$y = x^4 - 2x^{-1}$', '$\\dfrac{dy}{dx} = 4x^3 + 2x^{-2}$', '$\\dfrac{d^2y}{dx^2} = 12x^2 - 4x^{-3}$']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'The curve $y = x\\mathrm{e}^{2x}$ has a stationary point, where $\\dfrac{dy}{dx} = 0$. Find its $x$-coordinate.',
      answer: {type: 'number', value: -0.5, exact: '-1/2'},
      hint: 'Use the product rule with $u = x$ and $v = \\mathrm{e}^{2x}$, factorise, and remember that $\\mathrm{e}^{2x}$ is never zero.',
      solution: ['$u = x$, $u\' = 1$; $\\ v = \\mathrm{e}^{2x}$, $v\' = 2\\mathrm{e}^{2x}$.', '$\\dfrac{dy}{dx} = \\mathrm{e}^{2x} + 2x\\mathrm{e}^{2x} = \\mathrm{e}^{2x}(1 + 2x)$', '$\\mathrm{e}^{2x}$ is never $0$, so $1 + 2x = 0$ and $x = -\\tfrac{1}{2}$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Differentiate $y = x\\sqrt{2x + 1}$.',
      answer: {type: 'expr', value: 'sqrt(2x+1)+x/sqrt(2x+1)', vars: ['x']},
      hint: 'A product, and the second factor needs the chain rule: write it as $(2x + 1)^{1/2}$.',
      solution: ['$u = x$, $u\' = 1$; $\\ v = (2x+1)^{1/2}$, $v\' = \\tfrac{1}{2}(2x+1)^{-1/2} \\times 2 = (2x+1)^{-1/2}$.', '$\\dfrac{dy}{dx} = \\sqrt{2x+1} + x(2x+1)^{-1/2}$', '$= \\sqrt{2x+1} + \\dfrac{x}{\\sqrt{2x+1}}$']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'A curve has equation $y = x^2\\ln x$ for $x > 0$. Find the gradient of the curve at the point where $x = \\mathrm{e}$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: 3 * Math.E, sf: 3},
      hint: 'Use the product rule with $u = x^2$ and $v = \\ln x$, then substitute $x = \\mathrm{e}$ and use $\\ln \\mathrm{e} = 1$.',
      solution: ['$u = x^2$, $u\' = 2x$; $\\ v = \\ln x$, $v\' = \\dfrac{1}{x}$.', '$\\dfrac{dy}{dx} = 2x\\ln x + x^2 \\times \\dfrac{1}{x} = 2x\\ln x + x$', 'At $x = \\mathrm{e}$: $2\\mathrm{e}(1) + \\mathrm{e} = 3\\mathrm{e} = 8.15$ (3 s.f.)']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Differentiate $y = (2x + 1)\\mathrm{e}^{-x}$, giving your answer in the form $(a + bx)\\mathrm{e}^{-x}$.',
      answer: {type: 'expr', value: '(1-2x)e^(-x)', vars: ['x']},
      hint: 'Product rule. For $\\mathrm{e}^{-x}$ the chain-rule factor is $-1$.',
      solution: ['$u = 2x + 1$, $u\' = 2$; $\\ v = \\mathrm{e}^{-x}$, $v\' = -\\mathrm{e}^{-x}$.', '$\\dfrac{dy}{dx} = 2\\mathrm{e}^{-x} - (2x+1)\\mathrm{e}^{-x}$', '$= \\mathrm{e}^{-x}(2 - 2x - 1) = (1 - 2x)\\mathrm{e}^{-x}$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Differentiate a polynomial with a higher power, a linear or squared term and a constant
      id: 'g-poly', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 't']), dep = v === 'x' ? r.pick(['y', 'y', 'f']) : 's';
        const p = r.int(3, 6), q = r.pick([1, 2]), a = r.nonzero(-5, 5), b = r.nonzero(-7, 7), k = r.nonzero(-9, 9);
        const f = [[a, p], [b, q], [k, 0]];
        const d = [[a * p, p - 1], [b * q, q - 1]];
        const lhs = dep === 'f' ? 'f(x)' : `${dep}`;
        const dl = dep === 'f' ? 'f\'(x)' : `\\dfrac{d${dep}}{d${v}}`;
        return {
          level: 1, calc: false,
          prompt: dep === 'f' ? `Given that $f(x) = ${texPoly(f, v)}$, find $f\'(x)$.` : `Differentiate $${dep} = ${texPoly(f, v)}$ with respect to $${v}$.`,
          answer: {type: 'expr', value: plainPoly(d, v), vars: [v]},
          hint: 'Multiply each term by its power, then reduce the power by one. A constant term differentiates to zero.',
          solution: [`$${tex.term(a, v, p)} \\to ${tex.term(a * p, v, p - 1)}$ (power times coefficient, then one less on the power)`, `$${tex.term(b, v, q)} \\to ${tex.term(b * q, v, q - 1)}$, and the constant $${tex.num(k)} \\to 0$.`, `$${dl} = ${texPoly(d, v)}$`]
        };
      }
    },
    {
      // Powers with a negative or fractional index
      id: 'g-recip', level: 1,
      make(r) {
        const a = r.nonzero(-6, 6), q = r.int(1, 4), b = r.int(2, 9);
        // y = a/x^q + b sqrt(x)   (or cube root)
        const root = r.chance(0.5);
        const rootTex = root ? '\\sqrt{x}' : '\\sqrt[3]{x}', n = root ? 2 : 3;
        const first = `\\dfrac{${tex.num(a)}}{x${q === 1 ? '' : `^{${q}}`}}`;
        const bTerm = `+ ${b}${rootTex}`;
        const coefB = b / n;
        const bStr = Number.isInteger(coefB) ? (coefB === 1 ? '' : `${coefB}`) : `\\tfrac{${b}}{${n}}`;
        const expo = `x^{${1 / n === 0.5 ? '-1/2' : '-2/3'}}`;
        return {
          level: 1, calc: false,
          prompt: `Find $\\dfrac{dy}{dx}$ when $y = ${first} ${bTerm}$.`,
          answer: {type: 'expr', value: sumP([cx(-a * q, powP('x', -(q + 1))), cx(coefB === 1 ? 1 : Number.isInteger(coefB) ? coefB : `(${b}/${n})`, `x^(${root ? '-1/2' : '-2/3'})`)]), vars: ['x']},
          hint: 'Rewrite the fraction and the root as powers of $x$ first. Then use the power rule on each term.',
          solution: [`$y = ${a === 1 ? '' : a === -1 ? '-' : a}x^{${-q}} + ${b}x^{${root ? '1/2' : '1/3'}}$`, `$\\dfrac{dy}{dx} = ${a} \\times (${-q})x^{${-(q + 1)}} + ${b} \\times \\tfrac{1}{${n}}${expo}$`, `$\\dfrac{dy}{dx} = ${tex.term(-a * q, 'x', -(q + 1))} + ${bStr}${expo}$`]
        };
      }
    },
    {
      // Value of the derivative at a point
      id: 'g-at-point', level: 1,
      make(r) {
        const p = r.int(2, 4), a = r.nonzero(-4, 4), b = r.nonzero(-6, 6), c0 = r.nonzero(-9, 9), k = r.nonzero(-3, 3);
        const f = [[a, p], [b, 1], [c0, 0]];
        const val = a * p * k ** (p - 1) + b;
        return {
          level: 1, calc: false,
          prompt: `Given that $f(x) = ${texPoly(f)}$, find the value of $f\'(${tex.num(k)})$.`,
          answer: {type: 'number', value: val},
          hint: 'Differentiate first to get $f\'(x)$, then substitute the $x$-value. Use brackets if it is negative.',
          solution: [`$f\'(x) = ${texPoly([[a * p, p - 1], [b, 0]])}$`, `$f\'(${tex.num(k)}) = ${a * p}(${tex.num(k)})${pw(p - 1)} ${tex.signed(b)}$`, `$f\'(${tex.num(k)}) = ${tex.num(val)}$`]
        };
      }
    },
    {
      // Chain rule with a linear inside: power, exponential, sine, cosine, logarithm
      id: 'g-chain', level: 2,
      make(r) {
        const kind = r.pick(['pow', 'exp', 'sin', 'cos', 'ln', 'pow']);
        let a = r.nonzero(-4, 5), b = r.nonzero(-5, 5);
        if (kind === 'ln') { a = r.int(2, 5); b = r.int(1, 6); }
        const inner = lin(a, b), ip = linP(a, b);
        let y, ans, hint, steps;
        if (kind === 'pow') {
          const n = r.int(3, 6);
          y = `(${inner})^{${n}}`;
          ans = `(${n * a})*${ip}^(${n - 1})`;
          hint = 'Outer: a power. Inner: the bracket. Bring the power down, reduce it by one, and multiply by the derivative of the bracket.';
          steps = [`Outer: $u^{${n}} \\to ${n}u^{${n - 1}}$. Inner: $u = ${inner}$, so $u\' = ${a}$.`, `$\\dfrac{dy}{dx} = ${n}(${inner})^{${n - 1}} \\times ${par(a)} = ${n * a}(${inner})^{${n - 1}}$`];        } else if (kind === 'exp') {
          y = eTex(inner);
          ans = `(${a})*e^${ip}`;
          hint = '$\\mathrm{e}^u$ stays as it is, but you must multiply by the derivative of the power.';
          steps = [`Outer: $\\mathrm{e}^u \\to \\mathrm{e}^u$. Inner: $u = ${inner}$, so $u\' = ${a}$.`, `$\\dfrac{dy}{dx} = ${a === 1 ? '' : par(a)}\\mathrm{e}^{${inner}}$`];
        } else if (kind === 'sin') {
          y = `\\sin(${inner})`;
          ans = `(${a})*cos${ip}`;
          hint = 'Differentiate the sine to get a cosine, then multiply by the derivative of the angle.';
          steps = [`Outer: $\\sin u \\to \\cos u$. Inner: $u = ${inner}$, so $u\' = ${a}$.`, `$\\dfrac{dy}{dx} = ${par(a)}\\cos(${inner})$`];
        } else if (kind === 'cos') {
          y = `\\cos(${inner})`;
          ans = `(${-a})*sin${ip}`;
          hint = 'Cosine differentiates to minus sine. Then multiply by the derivative of the angle.';
          steps = [`Outer: $\\cos u \\to -\\sin u$. Inner: $u = ${inner}$, so $u\' = ${a}$.`, `$\\dfrac{dy}{dx} = -\\sin(${inner}) \\times ${par(a)} = ${-a === 1 ? '' : -a === -1 ? '-' : tex.num(-a)}\\sin(${inner})$`];
        } else {
          y = `\\ln(${inner})`;
          ans = `(${a})/${ip}`;
          hint = 'For $\\ln u$ the derivative is $u\'/u$: the derivative of the inside over the inside.';
          steps = [`Outer: $\\ln u \\to \\dfrac{1}{u}$. Inner: $u = ${inner}$, so $u\' = ${a}$.`, `$\\dfrac{dy}{dx} = \\dfrac{${a}}{${inner}}$`];
        }
        return {
          level: 2, calc: false,
          prompt: `Differentiate $y = ${y}$ with respect to $x$${kind === 'sin' || kind === 'cos' ? ' (angles in radians)' : ''}.`,
          answer: {type: 'expr', value: ans, vars: ['x']}, hint, solution: steps
        };
      }
    },
    {
      // Product rule: x^n times e^(ax), sin(x), cos(x) or ln x
      id: 'g-product', level: 2,
      make(r) {
        const n = r.int(2, 5), kind = r.pick(['exp', 'sin', 'cos', 'ln']);
        const a = r.nonzero(-3, 3);
        let vT, vP, dT, dP;
        if (kind === 'exp') {
          const ex = a === 1 ? 'e^x' : `e^(${cx(a, 'x')})`;
          vT = eTex(lin(a, 0)); vP = ex; dT = `${a === 1 ? '' : a === -1 ? '-' : a}\\mathrm{e}^{${lin(a, 0)}}`; dP = cx(a, `${powP('x', n)}*${ex}`);
        }
        else if (kind === 'sin') { vT = '\\sin x'; vP = 'sin(x)'; dT = '\\cos x'; dP = `${powP('x', n)}*cos(x)`; }
        else if (kind === 'cos') { vT = '\\cos x'; vP = 'cos(x)'; dT = '-\\sin x'; dP = `-${powP('x', n)}*sin(x)`; }
        else { vT = '\\ln x'; vP = 'ln(x)'; dT = '\\dfrac{1}{x}'; dP = powP('x', n - 1); }
        const uT = `x^{${n}}`;
        return {
          level: 2, calc: false,
          prompt: `Use the product rule to differentiate $y = ${uT}${vT}$${kind === 'sin' || kind === 'cos' ? ' (with $x$ in radians)' : ''}.`,
          answer: {type: 'expr', value: sumP([`${n}*${powP('x', n - 1)}*${vP}`, dP]), vars: ['x']},
          hint: `Take $u = ${uT}$ and $v = ${vT}$, find $u\'$ and $v\'$, then use $u\'v + uv\'$.`,
          solution: [`$u = ${uT}$, $u\' = ${n}x${pw(n - 1)}$; $\\ v = ${vT}$, $v\' = ${dT}$.`, `$\\dfrac{dy}{dx} = u\'v + uv\' = ${n}x${pw(n - 1)}(${vT}) + x^{${n}}(${dT})$`]
        };
      }
    },
    {
      // Quotient rule with two linear expressions: the top simplifies to a constant
      id: 'g-quotient', level: 2,
      make(r) {
        let a = r.nonzero(-5, 5), b = r.nonzero(-6, 6), c = r.int(1, 4), d = r.nonzero(-6, 6);
        while (a * d - b * c === 0 || (a === c && b === d)) b = r.nonzero(-6, 6);
        const k = a * d - b * c;
        const top = lin(a, b), bot = lin(c, d);
        return {
          level: 2, calc: false,
          prompt: `Differentiate $y = \\dfrac{${top}}{${bot}}$, simplifying your answer to a single fraction.`,
          answer: {type: 'expr', value: `${k}/(${linS(c, d)})^2`, vars: ['x']},
          hint: 'Quotient rule: $u\'v - uv\'$ over $v^2$. Expand the top carefully; the $x$ terms cancel.',
          solution: [`$u = ${top}$, $u\' = ${a}$; $\\ v = ${bot}$, $v\' = ${c}$.`, `$\\dfrac{dy}{dx} = \\dfrac{${a}(${bot}) - (${top})(${c})}{(${bot})^2}$`, `$= \\dfrac{${tex.num(k)}}{(${bot})^2}$ (the $x$ terms cancel)`]
        };
      }
    },
    {
      // Stationary point of x^n e^(-ax): where the product-rule bracket is zero
      id: 'g-stationary', level: 3,
      make(r) {
        const n = r.int(1, 4), a = r.pick([1, 2, 4, 5]);
        const val = n / a;
        const eT = a === 1 ? '\\mathrm{e}^{-x}' : `\\mathrm{e}^{-${a}x}`;
        const xN = n === 1 ? 'x' : `x^{${n}}`;
        const xN1 = n === 2 ? 'x' : `x^{${n - 1}}`;
        const pre = n === 1 ? '' : `${xN1}`;
        return {
          level: 3, calc: false,
          prompt: `The curve $y = ${xN}${eT}$ has a stationary point for $x > 0$. Find its $x$-coordinate.`,
          answer: {type: 'number', value: val},
          hint: 'Use the product rule, factorise out the common factors, and set $\\dfrac{dy}{dx} = 0$. The exponential is never zero.',
          solution: [`$u = ${xN}$, $u\' = ${n === 1 ? '1' : `${n}${xN1}`}$; $\\ v = ${eT}$, $v\' = -${a === 1 ? '' : a}${eT}$.`,
            `$\\dfrac{dy}{dx} = ${pre}${eT}(${n} - ${a === 1 ? '' : a}x)$`,
            `$${n} -${a === 1 ? '' : a}x = 0$, so $x = ${tex.num(val)}$ (the exponential is never zero).`]
        };
      }
    },
    {
      // Gradient at x = 0 of (1 + ax)^n e^(bx): product and chain rules together
      id: 'g-grad-at-zero', level: 3,
      make(r) {
        let a = r.nonzero(-3, 3), b = r.nonzero(-3, 3);
        const n = r.int(2, 4);
        while (n * a + b === 0) b = r.nonzero(-3, 3);
        const val = n * a + b;
        const inner = `1 ${a < 0 ? '-' : '+'} ${Math.abs(a) === 1 ? '' : Math.abs(a)}x`;
        const eT = `\\mathrm{e}^{${b === 1 ? '' : b === -1 ? '-' : b}x}`;
        return {
          level: 3, calc: false,
          prompt: `A curve has equation $y = (${inner})^{${n}}${eT}$. Find the gradient of the curve at the point where $x = 0$.`,
          answer: {type: 'number', value: val},
          hint: 'Product rule, with the chain rule for both factors. Substitute $x = 0$ at the end, where $\\mathrm{e}^0 = 1$.',
          solution: [`$u = (${inner})^{${n}}$, $u\' = ${n}(${inner})${pw(n - 1)} \\times ${par(a)}$; $\\ v = ${eT}$, $v\' = ${par(b)}${eT}$.`,
            `$\\dfrac{dy}{dx} = ${n * a}(${inner})${pw(n - 1)}${eT} + ${par(b)}(${inner})^{${n}}${eT}$`,
            `At $x = 0$: $${n * a}(1)(1) + ${par(b)}(1)(1) = ${tex.num(val)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The gradient function',
        layout: 'split',
        figure: {view: [-1.5, 4.5, -1.5, 11], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A derivative tells you how steep a curve is at each point. Here is y equals x squared.',
            do: [{title: 'The derivative'}, {draw: {fn: 'x^2', id: 'C', color: 'blue', label: '$y = x^2$'}}]},
          {say: 'At x equals one, the tangent has gradient two.',
            do: [{draw: [{fn: 'm*x+c', params: {m: 2, c: -1}, id: 'T', color: 'yellow'}, {point: [1, 1], id: 'P', color: 'pink'}]}, {math: 'x = 1: \\quad \\text{gradient } 2', id: 'g1'}]},
          {say: 'Slide to x equals two. Steeper: the gradient is four.',
            do: [{animate: {id: 'T', to: {params: {m: 4, c: -4}}, dur: 1.6}}, {animate: {id: 'P', to: {point: [2, 4]}, dur: 1.6}}, {math: 'x = 2: \\quad \\text{gradient } 4', id: 'g2'}]},
          {say: 'At x equals three, it is six. The gradient is always two x.',
            do: [{animate: {id: 'T', to: {params: {m: 6, c: -9}}, dur: 1.6}}, {animate: {id: 'P', to: {point: [3, 9]}, dur: 1.6}}, {math: 'x = 3: \\quad \\text{gradient } 6', id: 'g3'}]},
          {say: 'That rule is the derivative: bring the power down, and take one off it.',
            do: [{math: '\\dfrac{d}{dx}\\left(x^n\\right) = nx^{n-1}', id: 'rule'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Standard results',
        layout: 'board',
        beats: [
          {say: 'Roots and fractions are powers in disguise, so rewrite them first. Then the same rule works for every power.',
            do: [{title: 'Standard derivatives'}, {math: '\\dfrac{5}{x^3} = 5x^{-3}', id: 'a'}, {math: '\\dfrac{d}{dx}\\left(5x^{-3}\\right) = -15x^{-4}', id: 'b'}]},
          {say: 'Learn the rest. E to the x stays exactly as it is, and natural log of x gives one over x.',
            do: [{math: '(\\mathrm{e}^x)\' = \\mathrm{e}^x \\qquad (\\ln x)\' = \\dfrac{1}{x}', id: 'c'}]},
          {say: 'In radians, sine gives cosine, cosine gives minus sine, and tan gives sec squared.',
            do: [{math: '(\\sin x)\' = \\cos x \\quad (\\cos x)\' = -\\sin x \\quad (\\tan x)\' = \\sec^2 x', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Chain rule',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -1.6, 1.6], axes: true, grid: true, ticks: [1, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'What about sine of three x? An outer function, sine, wraps an inner function, three x.',
            do: [{clear: 'board'}, {title: 'The chain rule'}, {math: 'y = \\cpink{\\sin}(\\cblue{3x})', id: 'q'}, {draw: [{fn: 'sin(x)', id: 'S1', color: 'muted'}, {fn: 'sin(m*x)', params: {m: 3}, id: 'S', color: 'blue'}]}]},
          {say: 'Differentiate the outer function and leave the inside alone. That gives cosine of three x.',
            do: [{math: '\\cpink{\\sin} \\to \\cpink{\\cos}(3x)', id: 'o'}]},
          {say: 'Then multiply by the derivative of the inside. Three x has derivative three.',
            do: [{math: '\\dfrac{dy}{dx} = \\cpink{\\cos}(\\cblue{3x}) \\times \\cblue{3} = 3\\cos(3x)', id: 'ans'}, {box: 'ans'}]},
          {say: 'It makes sense: the inside changes three times faster, so the graph is three times steeper.',
            do: [{highlight: 'S'}, {text: 'Inner $3x$ changes three times as fast as $x$.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Product rule',
        layout: 'figure',
        figure: {view: [-0.9, 8.4, -0.9, 5.4], equal: true},
        beats: [
          {say: 'Two functions multiplied together, u times v, make a rectangle. The area is u v.',
            do: [{title: 'The product rule'}, {draw: [{rect: [[0, 0], 5.5, 3.5], id: 'R', color: 'blue', fill: true, label: '$uv$'}, {label: [2.75, -0.5], text: '$u$'}, {label: [-0.5, 1.75], text: '$v$'}]}]},
          {say: 'Nudge u a little. The area grows by a strip: v times the change in u.',
            do: [{draw: {rect: [[5.5, 0], 2, 3.5], id: 'S1', color: 'green', fill: true, label: '$v\\,\\Delta u$'}}]},
          {say: 'Nudge v too. Another strip: u times the change in v.',
            do: [{draw: {rect: [[0, 3.5], 5.5, 1.5], id: 'S2', color: 'pink', fill: true, label: '$u\\,\\Delta v$'}}]},
          {say: 'The corner is a product of two tiny changes, so it is far smaller still, and it vanishes in the limit.',
            do: [{draw: {rect: [[5.5, 3.5], 2, 1.5], id: 'S3', color: 'muted', fill: true, label: '$\\Delta u\\Delta v$'}}]},
          {say: 'Divide by the change in x: the derivative is u dash v, plus u v dash.',
            do: [{math: '(uv)\' = \\cgreen{u\'v} + \\cpink{uv\'}', id: 'pr'}, {box: 'pr'}]}
        ]
      },
      {
        chapter: 'Worked examples',
        layout: 'board',
        beats: [
          {say: 'Your turn. Differentiate e to the power two x plus one.',
            do: [{clear: 'all'}, {title: 'Your turn'}, {math: 'y = \\mathrm{e}^{2x+1}', id: 'tq0'}, {try: 'Differentiate $y = \\mathrm{e}^{2x+1}$.', seconds: 7}]},
          {say: 'E to the two x plus one stays, times the derivative of the inside, which is two.',
            do: [{answer: '$\\dfrac{dy}{dx} = 2\\mathrm{e}^{2x+1}$'}]},
          {say: 'Let us differentiate x squared times e to the three x. Name the two factors.',
            do: [{clear: 'board'}, {title: 'Product and chain'}, {math: 'y = x^2\\,\\mathrm{e}^{3x}', id: 'q'}, {math: 'u = x^2 \\qquad u\' = 2x', id: 'u'}]},
          {say: 'The second factor needs the chain rule: e to the three x, times three.',
            do: [{math: 'v = \\mathrm{e}^{3x} \\qquad v\' = 3\\mathrm{e}^{3x}', id: 'v'}]},
          {say: 'Now put them into u dash v plus u v dash.',
            do: [{math: '\\dfrac{dy}{dx} = 2x\\,\\mathrm{e}^{3x} + 3x^2\\mathrm{e}^{3x}', id: 'p'}]},
          {say: 'Factorise out x e to the three x to finish.',
            do: [{math: '= x\\mathrm{e}^{3x}(2 + 3x)', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Differentiate x times sine x.',
            do: [{clear: 'board'}, {math: 'y = x\\sin x', id: 'tq'}, {try: 'Differentiate $y = x\\sin x$.', seconds: 7}]},
          {say: 'One times sine x, plus x times cosine x.',
            do: [{answer: '$\\dfrac{dy}{dx} = \\sin x + x\\cos x$'}]}
        ]
      },
      {
        chapter: 'Quotient rule',
        layout: 'board',
        beats: [
          {say: 'For a fraction, use the quotient rule. The top is u dash v, minus u v dash, over v squared.',
            do: [{title: 'The quotient rule'}, {math: '\\left(\\dfrac{u}{v}\\right)\' = \\dfrac{u\'v - uv\'}{v^2}', id: 'qr'}, {box: 'qr'}]},
          {say: 'Try it on x squared over x plus one. Here u is x squared and v is x plus one.',
            do: [{math: 'y = \\dfrac{x^2}{x+1}', id: 'q'}, {math: 'u\' = 2x \\qquad v\' = 1', id: 'uv'}]},
          {say: 'Substitute carefully, keeping the order of the subtraction.',
            do: [{math: '\\dfrac{dy}{dx} = \\dfrac{2x(x+1) - x^2}{(x+1)^2}', id: 's'}]},
          {say: 'Expand the top and collect: x squared plus two x, over x plus one, all squared.',
            do: [{math: '= \\dfrac{x^2 + 2x}{(x+1)^2}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'An exam question. The curve y equals x squared times e to the minus x. Find where the gradient is zero.',
            do: [{clear: 'board'}, {title: 'Exam-style question'}, {math: 'y = x^2\\mathrm{e}^{-x}', id: 'q'}]},
          {say: 'Product rule. The derivative of e to the minus x is minus e to the minus x.',
            do: [{math: '\\dfrac{dy}{dx} = 2x\\mathrm{e}^{-x} - x^2\\mathrm{e}^{-x}', id: 'p'}]},
          {say: 'Factorise out x e to the minus x. That makes the next step easy.',
            do: [{math: '= x\\mathrm{e}^{-x}(2 - x)', id: 'f'}]},
          {say: 'The exponential is never zero, so either x is zero, or two minus x is zero.',
            do: [{math: 'x\\mathrm{e}^{-x}(2 - x) = 0', id: 'z'}, {math: 'x = 0 \\ \\text{ or } \\ x = 2', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'board',
        beats: [
          {say: 'Three traps. First: the derivative of a product is not the product of the derivatives.',
            do: [{clear: 'board'}, {title: 'Common mistakes'}, {math: '(x \\cdot x)\' = 1 \\times 1 = 1', id: 'w1', note: 'wrong. Correct: $(x \\cdot x)\' = 2x$'}, {strike: 'w1'}]},
          {say: 'Second: forgetting the inside. Sine of three x differentiates to three cosine of three x.',
            do: [{math: '(\\sin 3x)\' = \\cos 3x', id: 'w2', note: 'wrong'}, {strike: 'w2'}, {math: '(\\sin 3x)\' = 3\\cos 3x', id: 'r2', note: 'correct'}]},
          {say: 'Third: differentiating a fraction top and bottom separately. Use the quotient rule.',
            do: [{math: '\\left(\\dfrac{x}{x+2}\\right)\' = \\dfrac{1}{1}', id: 'w3', note: 'wrong'}, {strike: 'w3'}, {math: '\\left(\\dfrac{x}{x+2}\\right)\' = \\dfrac{2}{(x+2)^2}', id: 'r3', note: 'correct'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To recap: learn the standard results, and rewrite roots and fractions as powers.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Standard results, in radians', 'Chain rule: outer, then times inner derivative']}]},
          {say: 'Use the product rule for multiplied functions, and the quotient rule for fractions.',
            do: [{list: ['Product: $u\'v + uv\'$', 'Quotient: $(u\'v - uv\')/v^2$']}]},
          {say: 'Label u, v and their derivatives first, and check every chain-rule factor.',
            do: [{text: 'Label first, then substitute.', tone: 'good'}]}
        ]
      }
    ]
  }
};
