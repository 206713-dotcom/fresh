// Further differentiation (9709 Paper 3, 3.4): derivatives of e^x, ln x, sin x, cos x, tan x and tan⁻¹ x with
// constant multiples, sums and composites (chain rule); product and quotient rules; first derivatives of
// parametric and implicit curves, with tangents and normals. Not required: derivatives of sin⁻¹ x and cos⁻¹ x,
// second derivatives of parametric curves. Powers of x, stationary points and basic tangents are the P1 topic
// (al-p1-differentiation); integration is al-p3-integration.
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** Coefficient written in front of a function: 1 → '', −1 → '-', 3 → '3'. */
const k = c => (c === 1 ? '' : c === -1 ? '-' : tex.num(c));
/** Coefficient written in front of a fraction (so 3 and 1/u never look like a mixed number). */
const kx = c => (c === 1 ? '' : c === -1 ? '-' : `${tex.num(c)} \\times `);
/** Reduce p/q with a positive denominator. */
const red = (p, q) => { if (q < 0) { p = -p; q = -q; } const g = gcd(Math.abs(p), q) || 1; return [p / g, q / g]; };
/** p/q as display TeX, reduced, sign in front. */
const df = (p, q) => { const [a, b] = red(p, q); return b === 1 ? tex.num(a) : `${a < 0 ? '-' : ''}\\dfrac{${Math.abs(a)}}{${b}}`; };
/** "raw = reduced" only when the two differ. */
const fracLine = (p, q) => { const raw = `\\dfrac{${tex.num(p)}}{${tex.num(q)}}`, s = df(p, q); return raw === s ? s : `${raw} = ${s}`; };
/** A number answer for p/q: exact fraction when it is not whole. */
const numAns = (p, q) => { const [a, b] = red(p, q); return b === 1 ? {type: 'number', value: a} : {type: 'number', value: a / b, exact: `${a}/${b}`}; };
/** n·top / bot as display TeX: cf(-6, 'x', 'x^2 + 1') → −6x/(x² + 1). */
const cf = (n, top, bot) => `${n < 0 ? '-' : ''}\\dfrac{${Math.abs(n) === 1 && top ? '' : Math.abs(n)}${top}}{${bot}}`;
/** c·x^p as a prefix to a function (1 and −1 hidden). */
const pref = (c, p) => (p === 0 ? k(c) : tex.term(c, 'x', p, true));
/** c·x^p on its own. */
const mono = (c, p) => (p === 0 ? tex.num(c) : tex.term(c, 'x', p, true));
/** Join two terms with the right sign: plus('2x', '-3') → '2x - 3'. */
const plus = (a, b) => `${a} ${b.startsWith('-') ? `- ${b.slice(1)}` : `+ ${b}`}`;
/** sin x, sin 3x … */
const trig = (f, a) => `\\${f} ${a === 1 ? '' : a}x`;
/** y − 3, y + 2, y … for a line through a point. */
const shift = (v, name) => (v === 0 ? name : v < 0 ? `${name} + ${-v}` : `${name} - ${v}`);
/** Gradient p/q as a coefficient in front of a bracket. */
const coefT = (p, q) => { const [a, b] = red(p, q); return b === 1 ? k(a) : df(a, b); };
/** The line through (x0, y0) with gradient p/q, as TeX. */
const lineT = (x0, y0, p, q) => `${shift(y0, 'y')} = ${coefT(p, q)}${x0 === 0 ? 'x' : `(${shift(x0, 'x')})`}`;
/** Monomials in x and y for implicit curves: [c, px, py] = c·x^px·y^py. */
const xyT = (px, py) => `${px ? (px === 1 ? 'x' : `x^{${px}}`) : ''}${py ? (py === 1 ? 'y' : `y^{${py}}`) : ''}`;
const monoXY = (c, px, py, first) => (px || py ? tex.coef(c, xyT(px, py), first) : first ? tex.num(c) : tex.signed(c));
const sumXY = terms => terms.map(([c, px, py], i) => monoXY(c, px, py, i === 0)).join(' ');
// Parser-syntax pieces for clean answer values: pk(3) → '3*', pX(2, 1) → '2x*', arg(-1) → '-x'.
const pk = c => (c === 1 ? '' : c === -1 ? '-' : `${c}*`);
const pX = (c, p) => (p === 0 ? pk(c) : `${plain.term(c, 'x', p, true)}*`);
const arg = a => (a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`);
const pplus = (a, b) => (b.startsWith('-') ? `${a}${b}` : `${a}+${b}`);

// Video pictures: the ellipse x² + xy + y² = 7 (tangent at (1, 2) has gradient −4/5, normal 5/4).
const ELLIPSE = {param: ['sqrt(7/3)*cos(t)+sqrt(7)*sin(t)', 'sqrt(7/3)*cos(t)-sqrt(7)*sin(t)'], t: [0, 6.2832], color: 'blue'};
const ELL_FIG = {view: [-3.4, 3.4, -3.4, 3.4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true};
const TANGENT = {fn: '-0.8x+2.8', domain: [-1.2, 3.4], color: 'yellow'};
const NORMAL = {fn: '1.25x+0.75', domain: [-2.6, 2.2], color: 'pink'};
const P12 = {point: [1, 2], color: 'yellow'};
const P12L = {label: [2.3, 2.35], text: '$(1, 2)$', color: 'yellow'};   // in the gap between tangent and normal

export default {
  id: 'al-p3-differentiation',
  title: 'Further differentiation',
  unit: 'al-p3',
  tier: 'pure3',
  requires: [],
  syllabus: {'9709': ['3.4']},
  summary: 'Differentiate exponentials, logarithms and trig functions, products, quotients, parametric and implicit curves, and find tangents and normals.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Real models are built from pieces: a population growing like $e^{0.3t}$, a wave $\\sin 2t$ that dies away, a curve traced by a moving point. These rules let you differentiate all of them, so you can find the gradient, the tangent and the turning points of almost any curve in Paper 3.',
    sections: [
      {
        title: 'Standard derivatives and the chain rule',
        body: [
          'Learn these as facts, with $x$ in **radians**: $\\dfrac{d}{dx}e^x = e^x$, $\\dfrac{d}{dx}\\ln x = \\dfrac{1}{x}$, $\\dfrac{d}{dx}\\sin x = \\cos x$, $\\dfrac{d}{dx}\\cos x = -\\sin x$, $\\dfrac{d}{dx}\\tan x = \\sec^2 x$ and $\\dfrac{d}{dx}\\tan^{-1} x = \\dfrac{1}{1 + x^2}$.',
          '$e^x$ is special: at every point, the gradient of $y = e^x$ equals its height. $\\ln x$ is its inverse (the graph reflected in $y = x$), so its gradient is the reciprocal: at the point $(e^a, a)$ the gradient is $\\dfrac{1}{e^a}$, which is $\\dfrac{1}{x}$.',
          'For a **composite** function (a function of a function), differentiate the outside, keep the inside, then multiply by the derivative of the inside. Squashing $\\sin x$ sideways into $\\sin 3x$ makes every slope three times steeper, which is why $\\dfrac{d}{dx}\\sin 3x = 3\\cos 3x$.'
        ],
        formula: '\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}',
        tip: 'Radians, always. $\\dfrac{d}{dx}\\sin x = \\cos x$ is only true when $x$ is measured in radians, so set your calculator to radians for any gradient involving trig.'
      },
      {
        title: 'Products and quotients',
        body: [
          'Think of $y = uv$ as the area of a rectangle with sides $u$ and $v$. When $x$ increases a little, $u$ grows by $\\delta u$ and $v$ by $\\delta v$. The area gains two strips, $v\\,\\delta u$ and $u\\,\\delta v$, plus a tiny corner $\\delta u\\,\\delta v$ that vanishes in the limit. Dividing by $\\delta x$ gives the **product rule**.',
          'For a quotient $\\dfrac{u}{v}$, the **quotient rule** has a minus sign in the numerator, so the order matters: bottom times the derivative of the top, minus top times the derivative of the bottom, all over the bottom squared.',
          'Write down $u$, $\\dfrac{du}{dx}$, $v$ and $\\dfrac{dv}{dx}$ before you start. Most errors come from trying to do it all in one line.'
        ],
        formula: '\\dfrac{d}{dx}(uv) = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}, \\qquad \\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{v\\dfrac{du}{dx} - u\\dfrac{dv}{dx}}{v^2}',
        tip: 'Take out common factors, for example $e^{2x}(2x + 1)$: you will usually set the derivative equal to zero next, and a factorised form makes that easy.'
      },
      {
        title: 'Parametric curves',
        body: [
          'A curve can be given by two equations, $x = f(t)$ and $y = g(t)$, where $t$ is a **parameter**. Each value of $t$ gives one point $(x, y)$, as if a point were moving along the curve as time $t$ passes.',
          'Differentiate each equation with respect to $t$ and divide. This is the chain rule: $\\dfrac{dy}{dx} = \\dfrac{dy}{dt} \\times \\dfrac{dt}{dx}$, and $\\dfrac{dt}{dx} = 1 \\div \\dfrac{dx}{dt}$.',
          'To find the gradient at a point given as $(x, y)$, first find the value of $t$ there. Check it in **both** equations: a curve can reach the same $x$ for two different values of $t$.'
        ],
        formula: '\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}'
      },
      {
        title: 'Implicit curves, tangents and normals',
        body: [
          'An equation such as $x^2 + xy + y^2 = 7$ defines $y$ **implicitly**: you cannot easily make $y$ the subject. Differentiate every term with respect to $x$, treating $y$ as a function of $x$.',
          'So a $y$ term is a function of a function: $\\dfrac{d}{dx}(y^2) = 2y\\dfrac{dy}{dx}$. A term like $xy$ is a product: $\\dfrac{d}{dx}(xy) = y + x\\dfrac{dy}{dx}$. Then collect the $\\dfrac{dy}{dx}$ terms and factorise.',
          'The tangent at $(x_1, y_1)$ is $y - y_1 = m(x - x_1)$, where $m$ is the value of $\\dfrac{dy}{dx}$ there. The normal is perpendicular to the tangent, so its gradient is $-\\dfrac{1}{m}$.'
        ],
        formula: '\\dfrac{d}{dx}\\big(y^n\\big) = ny^{n-1}\\dfrac{dy}{dx}',
        tip: 'Substitute the point as soon as you have differentiated. Working with numbers is quicker and safer than rearranging a long expression first.'
      }
    ],
    keyFacts: [
      {label: 'Exponentials and logarithms', tex: '\\dfrac{d}{dx}\\,e^{ax+b} = ae^{ax+b}, \\qquad \\dfrac{d}{dx}\\ln(ax+b) = \\dfrac{a}{ax+b}'},
      {label: 'Trigonometric functions ($x$ in radians)', tex: '\\dfrac{d}{dx}\\sin x = \\cos x, \\quad \\dfrac{d}{dx}\\cos x = -\\sin x, \\quad \\dfrac{d}{dx}\\tan x = \\sec^2 x'},
      {label: 'Inverse tangent', tex: '\\dfrac{d}{dx}\\tan^{-1} x = \\dfrac{1}{1 + x^2}'},
      {label: 'Product rule', tex: '\\dfrac{d}{dx}(uv) = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}'},
      {label: 'Quotient rule', tex: '\\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{v\\dfrac{du}{dx} - u\\dfrac{dv}{dx}}{v^2}'},
      {label: 'Parametric curves', tex: '\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The chain rule with a logarithm',
      level: 1,
      question: 'Find the gradient of the curve $y = \\ln(3x^2 + 1)$ at the point where $x = 1$.',
      steps: [
        {text: 'This is $\\ln$ of something: a function of a function. Name the inside $u$, because the chain rule needs its derivative.', tex: 'u = 3x^2 + 1, \\quad \\dfrac{du}{dx} = 6x'},
        {text: 'The derivative of $\\ln u$ is $\\dfrac{1}{u}$. Multiply by $\\dfrac{du}{dx}$ to account for the inside.', tex: '\\dfrac{dy}{dx} = \\dfrac{1}{3x^2 + 1} \\times 6x = \\dfrac{6x}{3x^2 + 1}'},
        {text: 'Substitute $x = 1$ only now, after differentiating.', tex: '\\dfrac{6(1)}{3(1)^2 + 1} = \\dfrac{6}{4} = \\dfrac{3}{2}'},
        {text: 'Sense check: $3x^2 + 1$ increases as $x$ increases beyond $0$, and so does its logarithm, so a positive gradient at $x = 1$ makes sense.'}
      ],
      answer: 'The gradient is $\\dfrac{3}{2}$.'
    },
    {
      title: 'The product rule and a stationary point',
      level: 2,
      question: 'The curve $y = x^2\\ln x$, for $x > 0$, has one stationary point. Find its exact coordinates.',
      steps: [
        {text: 'It is a product of two functions of $x$, so use the product rule. Write down the four pieces first.', tex: 'u = x^2,\\quad \\dfrac{du}{dx} = 2x, \\qquad v = \\ln x,\\quad \\dfrac{dv}{dx} = \\dfrac{1}{x}'},
        {text: 'Put them into $u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}$ and tidy up: $x^2 \\times \\dfrac{1}{x} = x$. Factorise, because we are about to set it equal to zero.', tex: '\\dfrac{dy}{dx} = x^2 \\cdot \\dfrac{1}{x} + 2x\\ln x = x(1 + 2\\ln x)'},
        {text: 'At a stationary point the gradient is zero. Since $x > 0$, the bracket must be zero.', tex: '1 + 2\\ln x = 0 \\quad\\Rightarrow\\quad \\ln x = -\\tfrac{1}{2} \\quad\\Rightarrow\\quad x = e^{-1/2}'},
        {text: 'Substitute back into the curve. $x^2 = \\left(e^{-1/2}\\right)^2 = e^{-1}$, and $\\ln x = -\\tfrac{1}{2}$.', tex: 'y = e^{-1} \\times \\left(-\\tfrac{1}{2}\\right) = -\\dfrac{1}{2e}'}
      ],
      answer: 'The stationary point is $\\left(e^{-1/2},\\ -\\dfrac{1}{2e}\\right)$, about $(0.607, -0.184)$.'
    },
    {
      title: 'Exam-style: the tangent to an implicit curve',
      level: 3,
      question: 'The curve $C$ has equation $x^2 + y^2 = xy + 7$. Show that the point $(3, 1)$ lies on $C$, and find the equation of the tangent to $C$ at $(3, 1)$, giving your answer in the form $y = mx + c$.',
      steps: [
        {text: 'Check the point first: both sides must agree.', tex: '3^2 + 1^2 = 10, \\qquad 3 \\times 1 + 7 = 10 \\quad\\checkmark'},
        {text: 'Differentiate every term with respect to $x$. $y^2$ needs the chain rule and $xy$ the product rule; the constant $7$ gives $0$.', tex: '2x + 2y\\dfrac{dy}{dx} = y + x\\dfrac{dy}{dx}'},
        {text: 'Collect the $\\dfrac{dy}{dx}$ terms on one side and factorise, so that you can divide.', tex: '(2y - x)\\dfrac{dy}{dx} = y - 2x \\quad\\Rightarrow\\quad \\dfrac{dy}{dx} = \\dfrac{y - 2x}{2y - x}'},
        {text: 'Substitute the point to get the gradient of the tangent there.', tex: '\\dfrac{dy}{dx} = \\dfrac{1 - 6}{2 - 3} = \\dfrac{-5}{-1} = 5'},
        {text: 'Now it is a straight line through $(3, 1)$ with gradient $5$.', tex: 'y - 1 = 5(x - 3) \\quad\\Rightarrow\\quad y = 5x - 14'},
        {text: 'Check: at $x = 3$ the line gives $y = 15 - 14 = 1$, the right point. $\\checkmark$'}
      ],
      answer: '$y = 5x - 14$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Multiplying the derivatives of a product: $\\dfrac{d}{dx}(x^2\\sin x) = 2x\\cos x$.',
      right: 'Use the product rule: $\\dfrac{d}{dx}(x^2\\sin x) = x^2\\cos x + 2x\\sin x$.',
      why: 'A product changes because **both** factors change, so there are two terms. Test with $x \\times x = x^2$: multiplying the derivatives gives $1 \\times 1 = 1$, but the derivative of $x^2$ is $2x$.'
    },
    {
      wrong: 'Swapping the order in the quotient rule: for $y = \\dfrac{2x + 1}{x - 3}$, writing $\\dfrac{(2x + 1) - 2(x - 3)}{(x - 3)^2} = \\dfrac{7}{(x - 3)^2}$.',
      right: '$\\dfrac{dy}{dx} = \\dfrac{2(x - 3) - (2x + 1)}{(x - 3)^2} = -\\dfrac{7}{(x - 3)^2}$: start with $v\\dfrac{du}{dx}$, the bottom times the derivative of the top.',
      why: 'The minus sign means the order matters. Sense check: $\\dfrac{2x + 1}{x - 3} = 2 + \\dfrac{7}{x - 3}$, which decreases on each branch, so its gradient must be negative.'
    },
    {
      wrong: 'Forgetting $\\dfrac{dy}{dx}$ on the $y$ terms: differentiating $x^2 + y^2 = 25$ to get $2x + 2y = 0$.',
      right: '$2x + 2y\\dfrac{dy}{dx} = 0$, so $\\dfrac{dy}{dx} = -\\dfrac{x}{y}$.',
      why: '$y$ is a function of $x$, so $y^2$ is a function of a function: the chain rule multiplies by $\\dfrac{dy}{dx}$. Check at $(3, 4)$ on this circle: the radius has gradient $\\dfrac{4}{3}$ and the tangent is perpendicular to it, with gradient $-\\dfrac{3}{4}$, which is $-\\dfrac{x}{y}$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Differentiate $y = 2e^{3x} - 5\\ln x$ with respect to $x$.',
      answer: {type: 'expr', value: '6e^(3x)-5/x', vars: ['x']},
      hint: 'Differentiate term by term. For $e^{3x}$, multiply by the derivative of the power; $\\ln x$ differentiates to $\\dfrac{1}{x}$.',
      solution: ['$\\dfrac{d}{dx}\\left(2e^{3x}\\right) = 2 \\times 3e^{3x} = 6e^{3x}$', '$\\dfrac{d}{dx}(5\\ln x) = \\dfrac{5}{x}$', '$\\dfrac{dy}{dx} = 6e^{3x} - \\dfrac{5}{x}$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find $\\dfrac{d}{dx}(\\cos 5x)$.',
      answer: {type: 'mcq', choices: ['$-5\\sin 5x$', '$5\\sin 5x$', '$-\\sin 5x$', '$-\\dfrac{1}{5}\\sin 5x$'], correct: 0,
        why: {1: 'The derivative of $\\cos u$ is **minus** $\\sin u$: the sign changes.',
          2: 'Chain rule: you must also multiply by the derivative of the inside, $5x$, which is $5$.',
          3: 'Dividing by $5$ is what integrating does. Differentiating multiplies by the derivative of the inside.'}},
      hint: 'Two things to get right: the derivative of $\\cos$, and the inside function $5x$.',
      solution: ['$\\dfrac{d}{dx}\\cos u = -\\sin u \\times \\dfrac{du}{dx}$, with $u = 5x$.', '$\\dfrac{d}{dx}(\\cos 5x) = -\\sin 5x \\times 5 = -5\\sin 5x$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Differentiate $y = \\tan^{-1}(2x)$.',
      answer: {type: 'expr', value: '2/(1+4x^2)', vars: ['x']},
      hint: 'Use $\\dfrac{d}{dx}\\tan^{-1} u = \\dfrac{1}{1 + u^2} \\times \\dfrac{du}{dx}$ with $u = 2x$. Square **all** of $u$.',
      solution: ['$u = 2x$, so $u^2 = 4x^2$ and $\\dfrac{du}{dx} = 2$.', '$\\dfrac{dy}{dx} = \\dfrac{1}{1 + 4x^2} \\times 2 = \\dfrac{2}{1 + 4x^2}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Differentiate $y = e^{\\sin x}$.',
      answer: {type: 'expr', value: 'e^(sin(x))*cos(x)', vars: ['x']},
      hint: 'The power, $\\sin x$, is the inside function. Keep the exponential as it is and multiply by the derivative of the power.',
      solution: ['Let $u = \\sin x$, so $y = e^u$ and $\\dfrac{du}{dx} = \\cos x$.', '$\\dfrac{dy}{dx} = e^u \\times \\cos x = e^{\\sin x}\\cos x$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Use the product rule to differentiate $y = xe^{2x}$.',
      answer: {type: 'expr', value: 'e^(2x)+2x*e^(2x)', vars: ['x']},
      hint: 'Let $u = x$ and $v = e^{2x}$. You need both $\\dfrac{du}{dx}$ and $\\dfrac{dv}{dx}$.',
      solution: ['$u = x$, $\\dfrac{du}{dx} = 1$; $\\quad v = e^{2x}$, $\\dfrac{dv}{dx} = 2e^{2x}$', '$\\dfrac{dy}{dx} = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx} = 2xe^{2x} + e^{2x}$', '$= e^{2x}(2x + 1)$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Differentiate $x^2\\ln x$ with respect to $x$.',
      answer: {type: 'mcq', choices: ['$2x\\ln x + x$', '$2$', '$2x\\ln x$', '$2x\\ln x + \\dfrac{1}{x}$'], correct: 0,
        why: {1: 'You multiplied the two derivatives, $2x \\times \\dfrac{1}{x}$. The product rule has two terms.',
          2: 'You differentiated $x^2$ but not $\\ln x$: the term $x^2 \\times \\dfrac{1}{x}$ is missing.',
          3: 'The second term is $x^2 \\times \\dfrac{1}{x} = x$: keep the $x^2$ when you differentiate $\\ln x$.'}},
      hint: 'Product rule with $u = x^2$ and $v = \\ln x$.',
      solution: ['$u = x^2$, $\\dfrac{du}{dx} = 2x$; $\\quad v = \\ln x$, $\\dfrac{dv}{dx} = \\dfrac{1}{x}$', '$\\dfrac{dy}{dx} = x^2 \\times \\dfrac{1}{x} + \\ln x \\times 2x = x + 2x\\ln x$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ when $y = \\dfrac{3x - 2}{x + 4}$, simplifying your answer.',
      answer: {type: 'expr', value: '14/(x+4)^2', vars: ['x']},
      hint: 'Quotient rule with $u = 3x - 2$ and $v = x + 4$. The numerator is $v\\dfrac{du}{dx} - u\\dfrac{dv}{dx}$: order matters.',
      solution: ['$\\dfrac{du}{dx} = 3$, $\\dfrac{dv}{dx} = 1$', '$\\dfrac{dy}{dx} = \\dfrac{3(x + 4) - (3x - 2)}{(x + 4)^2}$', '$= \\dfrac{3x + 12 - 3x + 2}{(x + 4)^2} = \\dfrac{14}{(x + 4)^2}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A curve is defined by the parametric equations $x = 2t^2 - 1$ and $y = t^3 + 3t$. Find the gradient of the curve at the point where $t = 2$.',
      answer: {type: 'number', value: 15 / 8, exact: '15/8'},
      hint: 'Differentiate $x$ and $y$ separately with respect to $t$, then divide $\\dfrac{dy}{dt}$ by $\\dfrac{dx}{dt}$.',
      solution: ['$\\dfrac{dx}{dt} = 4t$ and $\\dfrac{dy}{dt} = 3t^2 + 3$', '$\\dfrac{dy}{dx} = \\dfrac{3t^2 + 3}{4t}$', 'At $t = 2$: $\\dfrac{dy}{dx} = \\dfrac{12 + 3}{8} = \\dfrac{15}{8}$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Find $\\dfrac{dy}{dx}$ in terms of $x$ and $y$ for the curve $x^2 + 3xy + y^2 = 11$.',
      answer: {type: 'expr', value: '-(2x+3y)/(3x+2y)', vars: ['x', 'y']},
      hint: 'Differentiate each term with respect to $x$. $3xy$ needs the product rule, and $y^2$ gives $2y\\dfrac{dy}{dx}$.',
      solution: ['$2x + 3y + 3x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0$', '$(3x + 2y)\\dfrac{dy}{dx} = -(2x + 3y)$', '$\\dfrac{dy}{dx} = -\\dfrac{2x + 3y}{3x + 2y}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The curve $xy + y^2 = 6$ passes through the point $(1, 2)$. Find the gradient of the normal to the curve at this point.',
      answer: {type: 'mcq', choices: ['$\\dfrac{5}{2}$', '$-\\dfrac{2}{5}$', '$-\\dfrac{5}{2}$', '$\\dfrac{2}{5}$'], correct: 0,
        why: {1: 'That is the gradient of the **tangent**. The normal is perpendicular to it.',
          2: 'You took the reciprocal but did not change the sign. Perpendicular gradients multiply to $-1$.',
          3: 'You changed the sign but did not take the reciprocal: $\\dfrac{2}{5} \\times \\left(-\\dfrac{2}{5}\\right) \\ne -1$.'}},
      hint: 'Find $\\dfrac{dy}{dx}$ at $(1, 2)$ first ($xy$ needs the product rule), then use perpendicular gradients.',
      solution: ['$y + x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0$', 'At $(1, 2)$: $2 + \\dfrac{dy}{dx} + 4\\dfrac{dy}{dx} = 0$, so $\\dfrac{dy}{dx} = -\\dfrac{2}{5}$.', 'Normal gradient $= -1 \\div \\left(-\\dfrac{2}{5}\\right) = \\dfrac{5}{2}$']
    },
    {
      id: 'q11', level: 3, calc: true,
      prompt: 'The curve $y = \\dfrac{e^{2x}}{x}$, $x \\ne 0$, has one stationary point. Find its coordinates, giving the $y$-coordinate correct to 3 significant figures.',
      answer: {type: 'point', value: [0.5, 2 * Math.E], tol: 0.005},
      hint: 'Use the quotient rule and take out the common factor $e^{2x}$. It is never zero, so the other factor must be.',
      solution: ['$\\dfrac{dy}{dx} = \\dfrac{x \\times 2e^{2x} - e^{2x} \\times 1}{x^2} = \\dfrac{e^{2x}(2x - 1)}{x^2}$', '$e^{2x} > 0$, so $\\dfrac{dy}{dx} = 0$ when $2x - 1 = 0$: $x = \\dfrac{1}{2}$.', '$y = \\dfrac{e^{1}}{1/2} = 2e = 5.436\\ldots$', 'The stationary point is $(0.5,\\ 5.44)$ (3 s.f.).']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'A curve has parametric equations $x = t - e^{2t}$, $y = t + e^{2t}$. Find the equation of the tangent to the curve at the point where $t = 0$, giving your answer in the form $y = mx + c$.',
      answer: {type: 'expr', value: '-3x-2', vars: ['x']},
      hint: 'Find the point and the value of $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$ at $t = 0$ first. Remember that $e^0 = 1$.',
      solution: ['At $t = 0$: $x = 0 - 1 = -1$ and $y = 0 + 1 = 1$.', '$\\dfrac{dx}{dt} = 1 - 2e^{2t} = -1$ and $\\dfrac{dy}{dt} = 1 + 2e^{2t} = 3$ at $t = 0$.', '$\\dfrac{dy}{dx} = \\dfrac{3}{-1} = -3$', '$y - 1 = -3(x + 1)$, so $y = -3x - 2$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The curve $C$, shown, has equation $x^2 + xy + y^2 = 12$. Find the coordinates of the point on $C$ with a positive $x$-coordinate where the tangent is parallel to the $x$-axis.',
      figure: {view: [-5, 5, -5, 5], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true,
        items: [{param: ['2cos(t)+2sqrt(3)sin(t)', '2cos(t)-2sqrt(3)sin(t)'], t: [0, 6.2832], color: 'blue', label: '$C$'}]},
      answer: {type: 'point', value: [2, -4]},
      hint: 'Parallel to the $x$-axis means $\\dfrac{dy}{dx} = 0$. Set the numerator to zero, then substitute back into the equation of the curve.',
      solution: ['$2x + y + x\\dfrac{dy}{dx} + 2y\\dfrac{dy}{dx} = 0$, so $\\dfrac{dy}{dx} = -\\dfrac{2x + y}{x + 2y}$.', '$\\dfrac{dy}{dx} = 0$ when $2x + y = 0$, so $y = -2x$.', '$x^2 + x(-2x) + (-2x)^2 = 12$ gives $3x^2 = 12$, so $x = \\pm 2$.', '$x = 2$ gives $y = -4$: the point is $(2, -4)$. (Check: $x + 2y = -6 \\ne 0$.)']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Given that $y = \\dfrac{\\sin x}{1 + \\cos x}$, find $\\dfrac{dy}{dx}$, simplifying your answer as far as possible.',
      answer: {type: 'expr', value: '1/(1+cos(x))', vars: ['x']},
      hint: 'Quotient rule with $u = \\sin x$ and $v = 1 + \\cos x$. Then use $\\sin^2 x + \\cos^2 x = 1$ in the numerator.',
      solution: ['$\\dfrac{du}{dx} = \\cos x$, $\\dfrac{dv}{dx} = -\\sin x$', '$\\dfrac{dy}{dx} = \\dfrac{(1 + \\cos x)\\cos x - \\sin x(-\\sin x)}{(1 + \\cos x)^2} = \\dfrac{\\cos x + \\cos^2 x + \\sin^2 x}{(1 + \\cos x)^2}$', '$= \\dfrac{1 + \\cos x}{(1 + \\cos x)^2} = \\dfrac{1}{1 + \\cos x}$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Chain rule on a standard function: e, ln, sin, cos, tan or tan⁻¹ of a linear (or x²) inside
      id: 'g-chain', level: 1,
      make(r) {
        const kind = r.pick(['exp', 'exp2', 'ln', 'ln2', 'sin', 'cos', 'tan', 'atan']);
        const c = r.pick([1, 1, 2, 3, 4, 5, -1, -2, -3]);
        let y, val, hint, sol;
        if (kind === 'exp') {
          const a = r.pick([2, 3, 4, 5, -2, -3, -4]), b = r.int(-4, 4), u = tex.poly([a, b]);
          y = `${k(c)}e^{${u}}`; val = `${c * a}*e^(${plain.poly([a, b])})`;
          hint = `The inside is the power, $${u}$. Keep the exponential as it is, then multiply by the derivative of the power.`;
          sol = [`Inside: $u = ${u}$, so $\\dfrac{du}{dx} = ${a}$.`, `$\\dfrac{dy}{dx} = ${k(c)}e^{${u}} \\times ${par(a)} = ${k(c * a)}e^{${u}}$`];
        } else if (kind === 'exp2') {
          const p = r.pick([1, 2, 3, -1, -2]), u = tex.term(p, 'x', 2, true), du = tex.term(2 * p, 'x', 1, true);
          y = `${k(c)}e^{${u}}`; val = `${2 * p * c}*x*e^(${pk(p)}x^2)`;
          hint = `The power $${u}$ is the inside function. What is its derivative?`;
          sol = [`Inside: $u = ${u}$, so $\\dfrac{du}{dx} = ${du}$.`, `$\\dfrac{dy}{dx} = ${k(c)}e^{${u}} \\times ${p < 0 ? `(${du})` : du} = ${k(2 * p * c)}xe^{${u}}$`];
        } else if (kind === 'ln') {
          const a = r.int(2, 6), b = r.nonzero(-5, 5), u = tex.poly([a, b]);
          y = `${k(c)}\\ln(${u})`; val = `${c * a}/(${plain.poly([a, b])})`;
          hint = `The derivative of $\\ln u$ is $\\dfrac{1}{u}$. Here $u = ${u}$, so also multiply by its derivative.`;
          sol = [`Inside: $u = ${u}$, so $\\dfrac{du}{dx} = ${a}$.`, `$\\dfrac{dy}{dx} = ${kx(c)}\\dfrac{1}{${u}} \\times ${a} = ${cf(c * a, '', u)}$`];
        } else if (kind === 'ln2') {
          const q = r.int(1, 9), u = `x^2 + ${q}`;
          y = `${k(c)}\\ln(${u})`; val = `${2 * c}x/(x^2+${q})`;
          hint = `Differentiate $\\ln u$ to get $\\dfrac{1}{u}$ with $u = ${u}$, then multiply by $\\dfrac{du}{dx}$.`;
          sol = [`Inside: $u = ${u}$, so $\\dfrac{du}{dx} = 2x$.`, `$\\dfrac{dy}{dx} = ${kx(c)}\\dfrac{1}{${u}} \\times 2x = ${cf(2 * c, 'x', u)}$`];
        } else if (kind === 'atan') {
          const a = r.int(2, 5);
          y = `${k(c)}\\tan^{-1}(${a}x)`; val = `${c * a}/(1+${a * a}x^2)`;
          hint = 'The derivative of $\\tan^{-1} u$ is $\\dfrac{1}{1 + u^2}$. Square **all** of the inside, then multiply by its derivative.';
          sol = [`Inside: $u = ${a}x$, so $u^2 = ${a * a}x^2$ and $\\dfrac{du}{dx} = ${a}$.`, `$\\dfrac{dy}{dx} = ${kx(c)}\\dfrac{1}{1 + ${a * a}x^2} \\times ${a} = ${cf(c * a, '', `1 + ${a * a}x^2`)}$`];
        } else {
          const a = r.int(2, 6), S = trig(kind, a);
          const outer = {sin: `\\cos ${a}x`, cos: `(-\\sin ${a}x)`, tan: `\\sec^2 ${a}x`}[kind];
          const d = {sin: `${k(c * a)}\\cos ${a}x`, cos: `${k(-c * a)}\\sin ${a}x`, tan: `${k(c * a)}\\sec^2 ${a}x`}[kind];
          y = `${k(c)}${S}`;
          val = {sin: `${c * a}*cos(${a}x)`, cos: `${-c * a}*sin(${a}x)`, tan: `${c * a}*sec(${a}x)^2`}[kind];
          hint = {sin: 'The derivative of $\\sin u$ is $\\cos u$. Then multiply by the derivative of the inside.',
            cos: 'The derivative of $\\cos u$ is $-\\sin u$: watch the sign. Then multiply by the derivative of the inside.',
            tan: 'The derivative of $\\tan u$ is $\\sec^2 u$. Then multiply by the derivative of the inside.'}[kind];
          sol = [`Inside: $u = ${a}x$, so $\\dfrac{du}{dx} = ${a}$.`, `$\\dfrac{dy}{dx} = ${k(c)}${outer} \\times ${a} = ${d}$`];
        }
        return {
          level: 1, calc: false,
          prompt: r.pick([`Differentiate $y = ${y}$ with respect to $x$.`, `Find $\\dfrac{dy}{dx}$ when $y = ${y}$.`, `Given that $y = ${y}$, find $\\dfrac{dy}{dx}$.`]),
          answer: {type: 'expr', value: val, vars: ['x']},
          hint, solution: sol
        };
      }
    },
    {
      // Gradient of a standard composite at a given point, with exact values
      id: 'g-grad', level: 1,
      make(r) {
        const kind = r.pick(['exp', 'ln', 'ln', 'sin', 'cos', 'tan', 'atan']);
        const c = r.pick([1, 2, 3, 4, -1, -2, -3]);
        let y, X, p, q, hint, sol;
        if (kind === 'exp') {
          const a = r.pick([2, 3, 4, 5, -2, -3]), x0 = r.pick([1, 2, 3, -1, -2]), b = -a * x0, u = tex.poly([a, b]);
          y = `${k(c)}e^{${u}}`; X = tex.num(x0); p = c * a; q = 1;
          hint = `Differentiate first with the chain rule, then substitute $x = ${X}$. What is the power at that point?`;
          sol = [`$\\dfrac{dy}{dx} = ${k(c * a)}e^{${u}}$`, `At $x = ${X}$ the power is $${a} \\times ${par(x0)} ${b < 0 ? '-' : '+'} ${Math.abs(b)} = 0$, and $e^0 = 1$.`, `Gradient $= ${tex.num(c * a)} \\times 1 = ${tex.num(c * a)}$`];
        } else if (kind === 'ln') {
          let a, b, x0;
          do { a = r.int(1, 4); b = r.int(-3, 5); x0 = r.int(1, 4); } while (a * x0 + b <= 0 || (b === 0 && a > 1));
          const u = tex.poly([a, b]);
          y = `${k(c)}\\ln ${b === 0 ? 'x' : `(${u})`}`; X = tex.num(x0); p = c * a; q = a * x0 + b;
          hint = 'The derivative of $\\ln u$ is $\\dfrac{1}{u} \\times \\dfrac{du}{dx}$. Differentiate first, then substitute.';
          sol = [`$\\dfrac{dy}{dx} = ${cf(c * a, '', u)}$`, `At $x = ${X}$: $\\dfrac{dy}{dx} = \\dfrac{${tex.num(c * a)}}{${a === 1 ? '' : `${a} \\times `}${x0}${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b)}` : ''}} = ${df(p, q)}$`];
        } else if (kind === 'atan') {
          const a = r.pick([1, 1, 2, 3]), x0 = a === 1 ? r.pick([1, 2, 3, -1, -2]) : r.pick([1, -1]);
          y = `${k(c)}\\tan^{-1}${a === 1 ? ' x' : `(${a}x)`}`; X = tex.num(x0); p = c * a; q = 1 + a * a * x0 * x0;
          hint = 'The derivative of $\\tan^{-1} u$ is $\\dfrac{1}{1 + u^2} \\times \\dfrac{du}{dx}$. Differentiate first, then substitute.';
          sol = [`$\\dfrac{dy}{dx} = ${cf(c * a, '', `1 + ${a === 1 ? '' : a * a}x^2`)}$`, `At $x = ${X}$: $\\dfrac{dy}{dx} = \\dfrac{${tex.num(c * a)}}{1 + ${a === 1 ? '' : `${a * a} \\times `}${par(x0)}^2} = ${df(p, q)}$`];
        } else {
          // [divisor of π/a, angle a·x0, derivative value p/q, value as TeX]
          const pts = {sin: [[1, '\\pi', -1, 1, '-1'], [3, '\\dfrac{\\pi}{3}', 1, 2, '\\dfrac{1}{2}']],
            cos: [[2, '\\dfrac{\\pi}{2}', 1, 1, '1'], [6, '\\dfrac{\\pi}{6}', 1, 2, '\\dfrac{1}{2}']],
            tan: [[4, '\\dfrac{\\pi}{4}', 2, 1, '2'], [3, '\\dfrac{\\pi}{3}', 4, 1, '4']]}[kind];
          const [dv, ang, vp, vq, vT] = r.pick(pts), a = r.int(2, 4);
          const D = kind === 'cos' ? -c * a : c * a, g = {sin: '\\cos', cos: '\\sin', tan: '\\sec^2'}[kind];
          y = `${k(c)}${trig(kind, a)}`; X = `\\dfrac{\\pi}{${dv * a}}`; p = D * vp; q = vq;
          hint = 'Differentiate first (chain rule), then substitute. Use exact values: the angle is a standard one, in radians.';
          sol = [`$\\dfrac{dy}{dx} = ${k(D)}${g} ${a}x$`, `At $x = ${X}$: $${a}x = ${ang}$ and $${g} ${ang} = ${vT}$.`, `Gradient $= ${tex.num(D)} \\times ${vp < 0 ? `(${vT})` : vT} = ${df(p, q)}$`];
        }
        return {
          level: 1, calc: false,
          prompt: `Find the gradient of the curve $y = ${y}$ at the point where $x = ${X}$.`,
          answer: numAns(p, q),
          hint, solution: sol
        };
      }
    },
    {
      // Product rule: x^n times e, sin, cos or ln, or e^(ax) times a trig function
      id: 'g-product', level: 2,
      make(r) {
        const kind = r.pick(['exp', 'exp', 'sin', 'cos', 'ln', 'esin', 'ecos']);
        const n = r.int(1, 3), X = mono(1, n), dX = mono(n, n - 1);
        let U, dU, V, dV, final, val;
        if (kind === 'exp') {
          const a = r.pick([2, 3, 4, -1, -2, -3]), E = `e^{${tex.poly([a, 0])}}`;
          U = X; dU = dX; V = E; dV = `${k(a)}${E}`;
          final = plus(`${pref(a, n)}${E}`, `${pref(n, n - 1)}${E}`);
          val = pplus(`${pX(a, n)}e^(${arg(a)})`, `${pX(n, n - 1)}e^(${arg(a)})`);
        } else if (kind === 'sin' || kind === 'cos') {
          const a = r.int(1, 3), S = trig('sin', a), C = trig('cos', a);
          U = X; dU = dX;
          if (kind === 'sin') {
            V = S; dV = `${k(a)}${C}`;
            final = plus(`${pref(a, n)}${C}`, `${pref(n, n - 1)}${S}`);
            val = pplus(`${pX(a, n)}cos(${arg(a)})`, `${pX(n, n - 1)}sin(${arg(a)})`);
          } else {
            V = C; dV = `-${k(a)}${S}`;
            final = plus(`${pref(-a, n)}${S}`, `${pref(n, n - 1)}${C}`);
            val = pplus(`${pX(-a, n)}sin(${arg(a)})`, `${pX(n, n - 1)}cos(${arg(a)})`);
          }
        } else if (kind === 'ln') {
          U = X; dU = dX; V = '\\ln x'; dV = '\\dfrac{1}{x}';
          final = plus(mono(1, n - 1), `${pref(n, n - 1)}\\ln x`);
          val = pplus(n === 1 ? '1' : plain.term(1, 'x', n - 1, true), `${pX(n, n - 1)}ln(x)`);
        } else {
          const a = r.pick([1, 2, 3, -1, -2]), b = r.int(1, 3), E = `e^{${tex.poly([a, 0])}}`, S = trig('sin', b), C = trig('cos', b);
          U = E; dU = `${k(a)}${E}`;
          if (kind === 'esin') {
            V = S; dV = `${k(b)}${C}`;
            final = plus(`${k(b)}${E}${C}`, `${k(a)}${E}${S}`);
            val = `e^(${arg(a)})*(${pplus(`${pk(b)}cos(${arg(b)})`, `${pk(a)}sin(${arg(b)})`)})`;
          } else {
            V = C; dV = `-${k(b)}${S}`;
            final = plus(`-${k(b)}${E}${S}`, `${k(a)}${E}${C}`);
            val = `e^(${arg(a)})*(${pplus(`${pk(-b)}sin(${arg(b)})`, `${pk(a)}cos(${arg(b)})`)})`;
          }
        }
        const br = s => (s.startsWith('-') ? `(${s})` : s);
        const y = `${U}${V}`;
        return {
          level: 2, calc: false,
          prompt: r.pick([`Differentiate $y = ${y}$ with respect to $x$.`, `Use the product rule to find $\\dfrac{dy}{dx}$ when $y = ${y}$.`]),
          answer: {type: 'expr', value: val, vars: ['x']},
          hint: `This is a product. Let $u = ${U}$ and $v = ${V}$, and use $u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}$.`,
          solution: [`$u = ${U}$ and $v = ${V}$, so $\\dfrac{du}{dx} = ${dU}$ and $\\dfrac{dv}{dx} = ${dV}$.`,
            `$\\dfrac{dy}{dx} = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx} = ${U} \\cdot ${br(dV)} + ${V} \\cdot ${br(dU)}$`, `$= ${final}$`]
        };
      }
    },
    {
      // Quotient rule: (ax + b)/(cx + d) simplified, or the stationary point of e^(ax)/(x + b)
      id: 'g-quotient', level: 2,
      make(r) {
        if (r.chance(0.6)) {
          let a, b, c, d;
          do { a = r.int(1, 4); b = r.int(-5, 5); c = r.int(1, 3); d = r.nonzero(-5, 5); } while (a * d - b * c === 0 || gcd(a, Math.abs(b)) > 1 || gcd(c, Math.abs(d)) > 1);
          const N = tex.poly([a, b]), D = tex.poly([c, d]), top = a * d - b * c;
          return {
            level: 2, calc: false,
            prompt: r.pick([`Find $\\dfrac{dy}{dx}$ when $y = \\dfrac{${N}}{${D}}$, simplifying your answer.`, `Differentiate $\\dfrac{${N}}{${D}}$ with respect to $x$, simplifying the numerator.`]),
            answer: {type: 'expr', value: `${top}/(${plain.poly([c, d])})^2`, vars: ['x']},
            hint: `Quotient rule with $u = ${N}$ and $v = ${D}$. Start the numerator with $v\\dfrac{du}{dx}$: order matters.`,
            solution: (() => {
              const wrapN = b === 0 ? N : `(${N})`;
              const subNum = `${a === 1 ? '' : a}(${D}) - ${c === 1 ? '' : c}${wrapN}`;
              const expNum = `${tex.poly([a * c, a * d])} - (${tex.poly([a * c, b * c])})`;
              const strip = (s) => s.replace(/[()\s]/g, '');
              const steps = [`$u = ${N}$, $\\dfrac{du}{dx} = ${a}$; $\\quad v = ${D}$, $\\dfrac{dv}{dx} = ${c}$`,
                `$\\dfrac{dy}{dx} = \\dfrac{${subNum}}{(${D})^2}$`];
              if (strip(expNum) !== strip(subNum)) steps.push(`$= \\dfrac{${expNum}}{(${D})^2}$`);
              steps.push(`$= ${cf(top, '', `(${D})^2`)}$`);
              return steps;
            })()
          };
        }
        const a = r.int(1, 4);
        let b = r.nonzero(-3, 3);
        if (a * b === 1) b = -1;
        const E = `e^{${tex.poly([a, 0])}}`, D = tex.poly([1, b]), fac = tex.poly([a, a * b - 1]);
        return {
          level: 2, calc: false,
          prompt: `The curve $y = \\dfrac{${E}}{${D}}$ has one stationary point. Find its $x$-coordinate.`,
          answer: numAns(1 - a * b, a),
          hint: `Use the quotient rule, then take out the common factor $${E}$, which is never zero.`,
          solution: [`$\\dfrac{dy}{dx} = \\dfrac{(${D}) \\times ${k(a)}${E} - ${E} \\times 1}{(${D})^2} = \\dfrac{${E}(${fac})}{(${D})^2}$`,
            `$${E} > 0$, so the gradient is zero when $${fac} = 0$.`, `$x = ${df(1 - a * b, a)}$`]
        };
      }
    },
    {
      // Gradient of a parametric curve at a given value of t
      id: 'g-param', level: 2,
      make(r) {
        const kind = r.pick(['poly', 'poly', 'trig', 'log']);
        const hint = 'Differentiate $x$ and $y$ separately with respect to $t$, then divide $\\dfrac{dy}{dt}$ by $\\dfrac{dx}{dt}$.';
        if (kind === 'poly') {
          let a, b, c, d, t0, M;
          do { a = r.pick([1, 2, 3]); b = r.int(-3, 3); c = r.pick([1, 2, -1]); d = r.nonzero(-6, 6); t0 = r.pick([1, 2, 3, -1, -2]); M = 3 * c * t0 * t0 + d; } while (M === 0);
          const N = 2 * a * t0, XT = tex.poly([a, 0, b], 't'), YT = tex.poly([c, 0, d, 0], 't');
          const dx = tex.term(2 * a, 't', 1, true), dy = tex.poly([3 * c, 0, d], 't');
          return {
            level: 2, calc: false,
            prompt: `A curve is defined by the parametric equations $x = ${XT}$ and $y = ${YT}$. Find the gradient of the curve at the point where $t = ${t0}$.`,
            answer: numAns(M, N), hint,
            solution: [`$\\dfrac{dx}{dt} = ${dx}$ and $\\dfrac{dy}{dt} = ${dy}$`, `$\\dfrac{dy}{dx} = \\dfrac{${dy}}{${dx}}$`,
              `At $t = ${t0}$: $\\dfrac{dy}{dx} = \\dfrac{${3 * c} \\times ${par(t0)}^2 ${d < 0 ? '-' : '+'} ${Math.abs(d)}}{${2 * a} \\times ${par(t0)}} = ${fracLine(M, N)}$`]
          };
        }
        if (kind === 'trig') {
          const a = r.int(2, 5), b0 = r.int(1, 6), b = b0 === a ? a + 1 : b0, first = r.chance(0.5);
          const T = first ? '\\dfrac{\\pi}{4}' : '\\dfrac{3\\pi}{4}';
          return {
            level: 2, calc: false,
            prompt: `A curve has parametric equations $x = ${a}\\cos t$, $y = ${k(b)}\\sin t$, for $0 \\le t < 2\\pi$. Find the gradient of the curve at the point where $t = ${T}$.`,
            answer: numAns(first ? -b : b, a),
            hint: 'Differentiate $x$ and $y$ with respect to $t$ and divide. Then use the exact values of $\\sin t$ and $\\cos t$ at this angle.',
            solution: [`$\\dfrac{dx}{dt} = -${a}\\sin t$ and $\\dfrac{dy}{dt} = ${k(b)}\\cos t$`, `$\\dfrac{dy}{dx} = \\dfrac{${k(b)}\\cos t}{-${a}\\sin t}$`,
              `At $t = ${T}$: $\\sin t = \\dfrac{\\sqrt{2}}{2}$ and $\\cos t = ${first ? '' : '-'}\\dfrac{\\sqrt{2}}{2}$, so $\\dfrac{dy}{dx} = ${df(first ? -b : b, a)}$`]
          };
        }
        let a, b, t0;
        do { a = r.pick([1, 2, 3, -1]); b = r.nonzero(-4, 5); t0 = r.int(1, 3); } while (2 * a * t0 + b === 0);
        const YT = tex.poly([a, b, 0], 't'), dy = tex.poly([2 * a, b], 't'), M = t0 * (2 * a * t0 + b);
        return {
          level: 2, calc: false,
          prompt: `A curve has parametric equations $x = \\ln t$ and $y = ${YT}$, for $t > 0$. Find the value of $\\dfrac{dy}{dx}$ at the point where $t = ${t0}$.`,
          answer: {type: 'number', value: M}, hint,
          solution: [`$\\dfrac{dx}{dt} = \\dfrac{1}{t}$ and $\\dfrac{dy}{dt} = ${dy}$`, `$\\dfrac{dy}{dx} = (${dy}) \\div \\dfrac{1}{t} = t(${dy})$`,
            `At $t = ${t0}$: $\\dfrac{dy}{dx} = ${t0}(${2 * a * t0} ${b < 0 ? '-' : '+'} ${Math.abs(b)}) = ${tex.num(M)}$`]
        };
      }
    },
    {
      // Implicit differentiation: gradient of the tangent or normal at a point, or where the tangent meets the y-axis
      id: 'g-implicit', level: 3,
      make(r) {
        let terms, x0, y0, K, Fx, Fy;
        do {
          const fam = r.pick([1, 1, 2, 3]);
          if (fam === 1) terms = [[1, 2, 0], [r.nonzero(-3, 3), 1, 1], [r.pick([1, 2, 3]), 0, 2]];
          else if (fam === 2) terms = [[r.pick([1, 2]), 2, 0], [r.nonzero(-3, 3), 1, 1], [1, 0, 3]];
          else terms = [[1, 1, 2], [r.nonzero(-2, 3), 2, 0], [r.nonzero(-4, 4), 0, 1]];
          x0 = r.nonzero(-2, 3); y0 = r.nonzero(-2, 2);
          K = terms.reduce((s, [c, px, py]) => s + c * x0 ** px * y0 ** py, 0);
          Fx = terms.reduce((s, [c, px, py]) => s + (px ? c * px * x0 ** (px - 1) * y0 ** py : 0), 0);
          Fy = terms.reduce((s, [c, px, py]) => s + (py ? c * py * x0 ** px * y0 ** (py - 1) : 0), 0);
        } while (K === 0 || Fx === 0 || Fy === 0 || Math.abs(Fx) > 30 || Math.abs(Fy) > 30);
        const FxT = terms.filter(t => t[1]).map(([c, px, py]) => [c * px, px - 1, py]);
        const FyT = terms.filter(t => t[2]).map(([c, px, py]) => [c * py, px, py - 1]);
        const dydx = '\\dfrac{dy}{dx}';
        const diff = `${sumXY(FxT)} ${FyT.length === 1 ? monoXY(...FyT[0], false) : `+ (${sumXY(FyT)})`}${dydx} = 0`;
        const P = `(${tex.num(x0)}, ${tex.num(y0)})`, eq = `${sumXY(terms)} = ${tex.num(K)}`;
        const ask = r.pick(['tangent', 'normal', 'yint']);
        const mT = df(-Fx, Fy);
        const sol = [`Differentiate every term with respect to $x$: $${diff}$`,
          `At $${P}$: $${tex.num(Fx)} ${Fy < 0 ? '-' : '+'} ${Math.abs(Fy) === 1 ? '' : Math.abs(Fy)}${dydx} = 0$, so $${dydx} = ${mT}$.`];
        const base = 'Differentiate every term with respect to $x$: each $y$ term picks up a factor $\\dfrac{dy}{dx}$, and an $xy$-type term needs the product rule.';
        let prompt, answer, hint;
        if (ask === 'tangent') {
          prompt = `The curve $C$ has equation $${eq}$. Find the gradient of the tangent to $C$ at the point $${P}$.`;
          answer = numAns(-Fx, Fy); hint = `${base} Then substitute the point.`;
        } else if (ask === 'normal') {
          prompt = `The curve $C$ has equation $${eq}$. Find the gradient of the normal to $C$ at the point $${P}$.`;
          answer = numAns(Fy, Fx); hint = `${base} The normal is perpendicular to the tangent.`;
          sol.push(`Normal gradient $= -1 \\div \\left(${mT}\\right) = ${df(Fy, Fx)}$`);
        } else {
          prompt = `The curve $C$ has equation $${eq}$. The tangent to $C$ at the point $${P}$ meets the $y$-axis at $(0, k)$. Find $k$.`;
          answer = numAns(y0 * Fy + Fx * x0, Fy); hint = `${base} Then use $y - y_1 = m(x - x_1)$ and put $x = 0$.`;
          sol.push(`Tangent: $${lineT(x0, y0, -Fx, Fy)}$`, `Put $x = 0$: $k = ${tex.num(y0)} + \\left(${mT}\\right) \\times ${par(-x0)} = ${df(y0 * Fy + Fx * x0, Fy)}$`);
        }
        return {level: 3, calc: false, prompt, answer, hint, solution: sol};
      }
    },
    {
      // Exam-style: tangent or normal to a parametric curve, and where it meets an axis
      id: 'g-param-line', level: 3,
      make(r) {
        let a, b, c, d, t0, M, N, X0, Y0, line, axis;
        do {
          a = r.pick([1, 1, 2]); b = r.int(-3, 3); c = r.pick([1, 1, -1, 2]); d = r.nonzero(-5, 5); t0 = r.pick([1, 2, -1, -2]);
          line = r.pick(['tangent', 'normal']); axis = r.pick(['x', 'y']);
          N = 2 * a * t0; M = 3 * c * t0 * t0 + d; X0 = a * t0 * t0 + b; Y0 = c * t0 ** 3 + d * t0;
        } while (M === 0 || (axis === 'x' ? Y0 === 0 : X0 === 0));
        const [p, q] = line === 'tangent' ? red(M, N) : red(-N, M);   // gradient of the line, p/q
        const XT = tex.poly([a, 0, b], 't'), YT = tex.poly([c, 0, d, 0], 't');
        const dx = tex.term(2 * a, 't', 1, true), dy = tex.poly([3 * c, 0, d], 't'), mT = df(p, q);
        // y = 0: x = X0 − Y0·q/p;  x = 0: y = Y0 − X0·p/q
        const ans = axis === 'x' ? [X0 * p - Y0 * q, p] : [Y0 * q - X0 * p, q];
        const sol = [`At $t = ${t0}$: $x = ${tex.num(X0)}$ and $y = ${tex.num(Y0)}$.`,
          `$\\dfrac{dx}{dt} = ${dx}$ and $\\dfrac{dy}{dt} = ${dy}$, so at $t = ${t0}$, $\\dfrac{dy}{dx} = ${fracLine(M, N)}$.`];
        if (line === 'normal') sol.push(`The normal is perpendicular to the tangent: its gradient is $${mT}$.`);
        sol.push(`The ${line}: $${lineT(X0, Y0, p, q)}$`,
          axis === 'x' ? `Put $y = 0$: $x = ${tex.num(X0)} - ${par(Y0)} \\div \\left(${mT}\\right) = ${df(...ans)}$`
            : `Put $x = 0$: $y = ${tex.num(Y0)} + \\left(${mT}\\right) \\times ${par(-X0)} = ${df(...ans)}$`);
        return {
          level: 3, calc: false,
          prompt: `A curve has parametric equations $x = ${XT}$, $y = ${YT}$. The ${line} to the curve at the point where $t = ${t0}$ meets the $${axis}$-axis at $A$. Find the $${axis}$-coordinate of $A$.`,
          answer: numAns(...ans),
          hint: `Find the point and $\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$ at $t = ${t0}$${line === 'normal' ? ', then the gradient of the normal' : ''}. Write the equation of the line and put $${axis === 'x' ? 'y' : 'x'} = 0$.`,
          solution: sol
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Pictures: e^x with a sliding tangent; sin x squashed into sin 3x; the product as a growing rectangle;
  // the quotient (2x + 1)/(x − 3) with its sense check; the parametric curve x = t² + 1, y = t³ − t; and the
  // ellipse x² + xy + y² = 7 with its tangent and normal at (1, 2).
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-2.6, 2.6, -1, 6.2], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Paper one covered powers of x. Now: exponentials, logs, trig, and rules for combining them.',
            do: [{title: 'Further differentiation'}, {draw: {fn: 'e^x', domain: [-2.6, 1.82], id: 'ex', color: 'blue', label: '$y = e^x$'}},
              {math: '\\dfrac{d}{dx}\\,x^n = nx^{n-1}', id: 'pw', note: 'Paper 1'}]},
          {say: 'What makes e to the x special? At x equals zero, its height and its gradient are both one.',
            do: [{draw: [{fn: 'exp(a)*(x-a)+exp(a)', params: {a: 0}, id: 'T', color: 'yellow'}, {point: [0, 1], id: 'P', color: 'pink'}]},
              {text: 'At $x = 0$: height $1$, gradient $1$', id: 'hg'}]},
          {say: 'Slide to x equals one. Height e, gradient e. The gradient always equals the height.',
            do: [{animate: {id: 'T', to: {params: {a: 1}}, dur: 2}}, {animate: {id: 'P', to: {point: [1, 2.718]}, dur: 2}},
              {replace: 'hg', text: 'At $x = 1$: height $e$, gradient $e$'}]},
          {say: 'So e to the x is its own derivative. The natural log of x differentiates to one over x.',
            do: [{math: '\\dfrac{d}{dx}\\,e^x = e^x', id: 'd1'}, {math: '\\dfrac{d}{dx}\\ln x = \\dfrac{1}{x}', id: 'd2'}]}
        ]
      },
      {
        chapter: 'The chain rule',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -2.3, 2.3], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'For trig, in radians: sine gives cos, cos gives minus sine, tan gives sec squared, and inverse tan gives one over one plus x squared.',
            do: [{title: 'Trig and the chain rule'}, {draw: {fn: 'sin(x)', id: 'base', color: 'muted'}},
              {table: [['$y$', '$\\sin x$', '$\\cos x$', '$\\tan x$', '$\\tan^{-1} x$'], ['$\\dfrac{dy}{dx}$', '$\\cos x$', '$-\\sin x$', '$\\sec^2 x$', '$\\dfrac{1}{1 + x^2}$']], id: 'tab'},
              {text: '$x$ in radians', tone: 'warn', id: 'rad'}]},
          {say: 'Now a function of a function: sine of three x. Squash the curve sideways by three.',
            do: [{clear: 'board'}, {math: '\\cmuted{y = \\sin x} \\quad\\to\\quad \\cblue{y = \\sin 3x}', id: 'q'}, {draw: {fn: 'sin(k*x)', params: {k: 1}, id: 'sq', color: 'blue'}},
              {animate: {id: 'sq', to: {params: {k: 3}}, dur: 2}, at: 1.2}]},
          {say: 'Every slope gets three times steeper. At the origin, the gradient goes from one to three.',
            do: [{draw: [{seg: [[-0.8, -0.8], [0.8, 0.8]], id: 't1', color: 'yellow', label: '$1$', labelAt: 1, anchor: 'e'},
              {seg: [[-0.6, -1.8], [0.6, 1.8]], id: 't3', color: 'pink', label: '$3$', labelAt: 1, anchor: 'e'}]},
              {math: '\\dfrac{d}{dx}\\sin 3x = 3\\cos 3x', id: 'r1'}]},
          {say: 'That is the chain rule: differentiate the outside, keep the inside, then multiply by the inside’s derivative.',
            do: [{math: '\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}', id: 'cr'}, {box: 'cr'}]},
          {say: 'So the log of x squared plus one is one over the inside, times two x.',
            do: [{math: '\\dfrac{d}{dx}\\ln(x^2 + 1) = \\dfrac{2x}{x^2 + 1}', id: 'e2'}]},
          {say: 'Your turn. Differentiate e to the power sine x.',
            do: [{clear: 'all'}, {math: 'y = e^{\\sin x}', id: 'tq'}, {try: 'Differentiate $y = e^{\\sin x}$.', seconds: 7}]},
          {say: 'e to the sine x stays the same, times cos x, the derivative of the power.',
            do: [{answer: '$\\dfrac{dy}{dx} = e^{\\sin x}\\cos x$'}]}
        ]
      },
      {
        chapter: 'The product rule',
        layout: 'split',
        figure: {view: [-1, 6.4, -1, 5], equal: true},
        beats: [
          {say: 'Products next, like x squared sine x. Picture u times v as a rectangle’s area.',
            do: [{title: 'The product rule'}, {math: 'y = x^2 \\sin x', id: 'q'},
              {draw: [{rect: [[0, 0], 4.5, 3.2], id: 'A', color: 'blue', fill: true, label: '$uv$'}, {label: [2.25, -0.45], text: '$u$'}, {label: [-0.45, 1.6], text: '$v$'}]}]},
          {say: 'Increase x a little. u grows by delta u, and v by delta v.',
            do: [{draw: [{rect: [[4.5, 0], 1, 3.2], id: 'R', color: 'green', fill: true, label: '$v\\,\\delta u$'},
              {rect: [[0, 3.2], 4.5, 0.9], id: 'U', color: 'pink', fill: true, label: '$u\\,\\delta v$'},
              {rect: [[4.5, 3.2], 1, 0.9], id: 'C', color: 'orange', fill: true},
              {label: [5, -0.45], text: '$\\delta u$'}, {label: [-0.5, 3.65], text: '$\\delta v$'}]}]},
          {say: 'The area gains two strips, v delta u and u delta v, plus a tiny corner that vanishes.',
            do: [{math: '\\delta(uv) \\approx v\\,\\delta u + u\\,\\delta v', id: 'inc'}, {highlight: 'C'}]},
          {say: 'Divide by delta x and let it shrink to zero: that is the product rule.',
            do: [{math: '\\dfrac{d}{dx}(uv) = u\\dfrac{dv}{dx} + v\\dfrac{du}{dx}', id: 'rule'}, {box: 'rule'}]},
          {say: 'Here u is x squared and v is sine x: x squared cos x, plus two x sine x.',
            do: [{math: '\\dfrac{dy}{dx} = x^2\\cos x + 2x\\sin x', id: 'ans'}, {box: 'ans'}]},
          {say: 'A common slip: multiplying the derivatives, two x cos x. But the area grows by two strips, so there are two terms.',
            do: [{math: '2x\\cos x', id: 'w', note: 'wrong: one term, not two'}, {strike: 'w'}, {highlight: 'R'}, {highlight: 'U'}]}
        ]
      },
      {
        chapter: 'The quotient rule',
        layout: 'split',
        figure: {view: [-4, 10, -6, 10], axes: true, grid: true, ticks: 2, axisLabels: ['x', 'y']},
        beats: [
          {say: 'For a quotient, the minus sign means order matters: v d u by d x, minus u d v by d x, over v squared.',
            do: [{title: 'The quotient rule'}, {math: '\\dfrac{d}{dx}\\left(\\dfrac{u}{v}\\right) = \\dfrac{v\\dfrac{du}{dx} - u\\dfrac{dv}{dx}}{v^2}', id: 'rule'},
              {draw: [{fn: '(2x+1)/(x-3)', domain: [-4, 2.7], id: 'b1', color: 'blue'}, {fn: '(2x+1)/(x-3)', domain: [3.3, 10], id: 'b2', color: 'blue'},
                {seg: [[3, -6], [3, 10]], color: 'muted', dashed: true}, {fn: '2', color: 'muted', dashed: true}]}]},
          {say: 'Try two x plus one, over x minus three. The top differentiates to two, the bottom to one.',
            do: [{math: 'y = \\dfrac{2x + 1}{x - 3}', id: 'q', note: "$u' = 2$, $v' = 1$"}]},
          {say: 'The numerator is x minus three, times two, minus two x plus one.',
            do: [{fade: 'rule'}, {math: '\\dfrac{dy}{dx} = \\dfrac{2(x - 3) - (2x + 1)}{(x - 3)^2}', id: 'w1'}]},
          {say: 'That leaves minus seven. So the gradient is minus seven over x minus three, squared.',
            do: [{math: '= \\dfrac{-7}{(x - 3)^2}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Sense check: it is negative for every x, and the curve does slope down. Swap the order and you get plus seven.',
            do: [{text: 'Negative for every $x$: the curve always slopes down.', tone: 'good'}, {highlight: 'b1'}, {highlight: 'b2'}]}
        ]
      },
      {
        chapter: 'Parametric curves',
        layout: 'split',
        figure: {view: [-0.5, 6.5, -8, 8], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Some curves are traced by a moving point. Here x is t squared plus one, and y is t cubed minus t.',
            do: [{title: 'Parametric curves'}, {math: 'x = t^2 + 1, \\quad y = t^3 - t', id: 'eq'},
              {draw: {param: ['t^2+1', 't^3-t'], t: [-2.1, 2.1], id: 'C', color: 'blue'}}]},
          {say: 'Each value of t gives a point. When t is two, the point is five, six.',
            do: [{draw: {point: [5, 6], id: 'P', color: 'yellow', label: '$t = 2$', anchor: 'w'}}, {math: 't = 2: \\quad (5, 6)', id: 'pt'}]},
          {say: 'Differentiate each with respect to t: two t, and three t squared minus one.',
            do: [{math: '\\dfrac{dx}{dt} = 2t, \\quad \\dfrac{dy}{dt} = 3t^2 - 1', id: 'dd'}]},
          {say: 'Then divide: d y by d t, over d x by d t. It is the chain rule in disguise.',
            do: [{math: '\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt} = \\dfrac{3t^2 - 1}{2t}', id: 'g'}, {box: 'g'}]},
          {say: 'At t equals two, that is eleven over four: the gradient of this tangent.',
            do: [{math: 't = 2: \\quad \\dfrac{dy}{dx} = \\dfrac{11}{4}', id: 'g2'}, {draw: {fn: '2.75x-7.75', domain: [3.3, 6.5], id: 'T', color: 'yellow'}}]},
          {say: 'Your turn. The curve passes through two, zero when t is minus one. Find the gradient there.',
            do: [{clear: 'board'}, {math: '\\dfrac{dy}{dx} = \\dfrac{3t^2 - 1}{2t}', id: 'g3'},
              {draw: [{point: [2, 0], id: 'Q', color: 'pink'}, {label: [1.05, -1.5], text: '$t = -1$', color: 'pink'}]}, {try: 'Find $\\dfrac{dy}{dx}$ at $t = -1$.', seconds: 8}]},
          {say: 'Three minus one is two, and two t is minus two. So the gradient is minus one.',
            do: [{answer: '$\\dfrac{3(-1)^2 - 1}{2(-1)} = \\dfrac{2}{-2} = -1$'}, {draw: {fn: '2-x', domain: [0.6, 3.4], color: 'pink', dashed: true}}]}
        ]
      },
      {
        chapter: 'Implicit curves',
        layout: 'split',
        figure: ELL_FIG,
        beats: [
          {say: 'Some curves are hard to write as y equals anything, like x squared plus x y plus y squared equals seven.',
            do: [{title: 'Implicit differentiation'}, {math: 'x^2 + xy + y^2 = 7', id: 'eq'}, {draw: {...ELLIPSE, id: 'E'}}]},
          {say: 'Differentiate every term with respect to x, remembering that y is a function of x.',
            do: [{text: 'Differentiate **every** term with respect to $x$.', id: 'tx'}]},
          {say: 'y squared gives two y d y by d x: chain rule. x y gives y plus x d y by d x: product rule.',
            do: [{math: '\\dfrac{d}{dx}(y^2) = 2y\\dfrac{dy}{dx}', id: 'c1', note: 'chain rule'}, {math: '\\dfrac{d}{dx}(xy) = y + x\\dfrac{dy}{dx}', id: 'c2', note: 'product rule'}]},
          {say: 'Altogether: two x plus y, plus x plus two y times d y by d x, equals zero.',
            do: [{fade: 'tx'}, {fade: 'c1'}, {fade: 'c2'}, {math: '2x + y + (x + 2y)\\dfrac{dy}{dx} = 0', id: 'full'}]},
          {say: 'At one, two: four plus five d y by d x is zero, so the gradient is minus four fifths.',
            do: [{draw: [{...P12, id: 'P'}, P12L, {...TANGENT, id: 'T'}]}, {math: '4 + 5\\dfrac{dy}{dx} = 0', id: 'sub'},
              {math: '\\dfrac{dy}{dx} = -\\dfrac{4}{5}', id: 'm'}, {box: 'm'}]},
          {say: 'The classic slip is forgetting the d y by d x on y squared.',
            do: [{math: '\\dfrac{d}{dx}(y^2) = 2y', id: 'w', note: 'wrong: no $\\dfrac{dy}{dx}$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: ELL_FIG,
        beats: [
          {say: 'Exam style. Find the normal at one, two, in the form a x plus b y plus c equals zero, with integer coefficients.',
            do: [{title: 'Exam-style'}, {draw: [ELLIPSE, P12, P12L, {...TANGENT, color: 'muted', dashed: true}]},
              {math: 'x^2 + xy + y^2 = 7', id: 'eq'}, {math: '\\text{normal at } (1, 2) \\text{ as } ax + by + c = 0 \\text{ with integer coefficients}', id: 'ask'}]},
          {say: 'The normal is perpendicular: flip minus four fifths and change the sign, to get five quarters.',
            do: [{math: 'm = -1 \\div \\left(-\\tfrac{4}{5}\\right) = \\dfrac{5}{4}', id: 'mn', note: 'normal'}, {draw: {...NORMAL, id: 'N'}}]},
          {say: 'Through one, two: y minus two equals five quarters of x minus one.',
            do: [{math: 'y - 2 = \\dfrac{5}{4}(x - 1)', id: 'l1'}]},
          {say: 'Multiply by four and rearrange: five x minus four y plus three equals zero.',
            do: [{math: '4y - 8 = 5x - 5', id: 'l2'}, {math: '5x - 4y + 3 = 0', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: ELL_FIG,
        beats: [
          {say: 'To recap: learn the standard derivatives, and for a function of a function, multiply by the inside’s derivative.',
            do: [{title: 'Recap'}, {draw: [ELLIPSE, P12, P12L, TANGENT, NORMAL]}, {math: '\\dfrac{dy}{dx} = \\dfrac{dy}{du} \\times \\dfrac{du}{dx}', note: 'chain'}]},
          {say: 'Products and quotients have their own rules. Watch the order in the quotient rule.',
            do: [{math: '(uv)^{\\prime} = uv^{\\prime} + vu^{\\prime}', note: 'product'}, {math: '\\left(\\dfrac{u}{v}\\right)^{\\prime} = \\dfrac{vu^{\\prime} - uv^{\\prime}}{v^2}', note: 'quotient'}]},
          {say: 'Parametric: divide the two t derivatives. Implicit: every y term picks up d y by d x. Now try some practice.',
            do: [{math: '\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}', note: 'parametric'}, {text: 'Implicit: every $y$ term gets a $\\dfrac{dy}{dx}$.', tone: 'good'}]}
        ]
      }
    ]
  }
};
