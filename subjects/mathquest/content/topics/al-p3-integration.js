// Further integration (9709 Paper 3, 3.5): standard integrals of e^(ax+b), 1/(ax+b), sin, cos and sec² of
// (ax+b) and 1/(x² + a²); trig identities (sin², cos², tan²) before integrating; partial fractions (types from
// 3.1); k f'(x)/f(x) → k ln|f(x)|, including tan x; integration by parts (ln x, repeated parts); a GIVEN
// substitution for definite and indefinite integrals. Powers of x, areas and volumes are the P1 topic
// (al-p1-integration); differential equations are al-p3-differential. The trapezium rule is not in P3 3.5.
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** p/q in lowest terms with a positive denominator. */
const red = (p, q) => {
  if (q < 0) { p = -p; q = -q; }
  const g = gcd(Math.abs(p), q) || 1;
  return [p / g, q / g];
};
/** TeX for p/q in lowest terms: 3, -2, \frac{3}{4}, -\frac{1}{2}. */
const fr = (p, q = 1) => {
  [p, q] = red(p, q);
  if (q === 1) return `${p}`;
  return `${p < 0 ? '-' : ''}\\frac{${Math.abs(p)}}{${q}}`;
};
/** A signed term (p/q)·body; `first` drops a leading '+'. With an empty body it is the number itself. */
const term = (p, q, body, first = false) => {
  [p, q] = red(p, q);
  if (p === 0) return '';
  const sign = p < 0 ? '-' : first ? '' : '+';
  const m = Math.abs(p);
  const c = !body ? fr(m, q) : q === 1 ? (m === 1 ? '' : `${m}`) : `\\frac{${m}}{${q}}`;
  return `${sign}${c}${body}`;
};
/** p/q for the expression parser: '3', '-2', '(3/4)'. */
const pf = (p, q = 1) => { [p, q] = red(p, q); return q === 1 ? `${p}` : `(${p}/${q})`; };
/** A parser coefficient with its sign in front: 1 → '', −1 → '-', 3/4 → '(3/4)*', −2 → '-2*'. */
const pm = (p, q = 1) => {
  [p, q] = red(p, q);
  const m = Math.abs(p);
  return (p < 0 ? '-' : '') + (m === 1 && q === 1 ? '' : q === 1 ? `${m}*` : `(${m}/${q})*`);
};
/** Parser text for ax: x, -x, 3x. */
const axp = a => (a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`);
/** A whole-number coefficient in front of a body: 1 → '', 3 → '3'. */
const cf = k => (k === 1 ? '' : k === -1 ? '-' : `${k}`);
/** ln of n/d in TeX: \ln 7 or \ln\frac{7}{3}. */
const lnq = (n, d) => { [n, d] = red(n, d); return d === 1 ? `\\ln ${n}` : `\\ln\\frac{${n}}{${d}}`; };

// The integration-by-parts picture: the curve v = u²/4 from (0, 0) to (4, 4) in the u–v plane.
const CURVE = Array.from({length: 17}, (_, i) => [i / 4, (i / 4) ** 2 / 4]);
const UNDER = [...CURVE, [4, 0]];   // area under the curve: ∫ v du
const LEFT = [...CURVE, [0, 4]];    // area to the left of the curve: ∫ u dv
const partsPicture = () => [
  {poly: UNDER, fill: true, color: 'blue'}, {poly: LEFT, fill: true, color: 'pink'},
  {poly: CURVE, open: true, color: 'white'},
  {seg: [[0, 4], [4, 4]], color: 'muted', dashed: true}, {seg: [[4, 0], [4, 4]], color: 'muted', dashed: true},
  {point: [4, 4], color: 'yellow', label: '$(u, v)$', anchor: 'ne'},
  {label: [3.0, 0.9], text: '$\\int v\\,du$'}, {label: [1.3, 2.7], text: '$\\int u\\,dv$'}
];
const PARTS_FIG = {view: [-0.8, 5.4, -0.7, 4.9], equal: true, axes: true, ticks: [0, 0], axisLabels: ['u', 'v']};

export default {
  id: 'al-p3-integration',
  title: 'Further integration techniques',
  unit: 'al-p3',
  tier: 'pure3',
  requires: ['al-p3-algebra', 'al-p3-differentiation'],
  syllabus: {'9709': ['3.5']},
  summary: 'Recognise standard integrals, rewrite with identities and partial fractions, and use integration by parts and substitution.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Integration turns rates into totals: distance from velocity, area from a curve, growth from a growth rate. In Paper 3 the functions are richer (exponentials, logs, trig, fractions and products), so you need a toolkit of methods and the judgement to pick the right one.',
    sections: [
      {
        title: 'Reverse the chain rule',
        body: [
          'Differentiating $e^{3x}$ gives $3e^{3x}$: the chain rule brings out the $3$. Integration undoes differentiation, so integrating $e^{3x}$ must **divide by $3$**: $\\int e^{3x}\\,dx = \\frac{1}{3}e^{3x} + C$.',
          'The same happens whenever the inside is **linear**, $ax + b$: integrate as if the inside were plain $x$, then divide by $a$. So $\\int e^{ax+b}\\,dx = \\frac{1}{a}e^{ax+b}$, $\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b|$, $\\int \\cos(ax+b)\\,dx = \\frac{1}{a}\\sin(ax+b)$, $\\int \\sin(ax+b)\\,dx = -\\frac{1}{a}\\cos(ax+b)$ and $\\int \\sec^2(ax+b)\\,dx = \\frac{1}{a}\\tan(ax+b)$, each $+\\,C$.',
          'One more standard result is on the formula list: $\\int \\frac{1}{x^2 + a^2}\\,dx = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C$. If $x^2$ has a coefficient, take it out first: $\\frac{1}{4x^2 + 9} = \\frac{1}{4} \\times \\frac{1}{x^2 + \\frac{9}{4}}$, so $a = \\frac{3}{2}$.'
        ],
        formula: '\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C, \\quad \\text{where } F^{\\prime} = f',
        tip: 'Check every answer by differentiating it. If you get the integrand back exactly, with no extra factor, it is right.'
      },
      {
        title: 'Rewrite or recognise',
        body: [
          'Some integrands must be rewritten first. $\\sin^2 x$ is not a chain-rule integral, but the double angle formula turns it into one: $\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)$ and $\\cos^2 x = \\frac{1}{2}(1 + \\cos 2x)$. Likewise $\\tan^2 x = \\sec^2 x - 1$.',
          'If the numerator is a multiple of the derivative of the denominator, the answer is a log: $\\int \\frac{k f^{\\prime}(x)}{f(x)}\\,dx = k\\ln|f(x)| + C$. For example $\\int \\frac{6x}{x^2 + 4}\\,dx = 3\\ln(x^2 + 4) + C$, because $6x$ is three lots of $2x$. Writing $\\tan x = \\frac{\\sin x}{\\cos x}$ gives $\\int \\tan x\\,dx = -\\ln|\\cos x| + C = \\ln|\\sec x| + C$.',
          'A rational function with factors underneath splits into **partial fractions**, and each piece integrates to a log (a repeated factor $\\frac{1}{(x+b)^2}$ gives $-\\frac{1}{x+b}$ instead). For example $\\frac{3x+1}{(x+1)(x+2)} = \\frac{5}{x+2} - \\frac{2}{x+1}$, which integrates to $5\\ln|x+2| - 2\\ln|x+1| + C$.'
        ],
        tip: 'Before you write ln, check the top really is a multiple of the derivative of the bottom. $\\frac{1}{x^2 + 9}$ has no $2x$ on top, so it is the inverse tangent result, not a log.'
      },
      {
        title: 'Integration by parts',
        body: [
          'The product rule says $\\frac{d}{dx}(uv) = u\\frac{dv}{dx} + v\\frac{du}{dx}$. Integrate both sides and rearrange, and you get **integration by parts**, which trades one integral for an easier one.',
          'Choose $u$ to be the factor that gets simpler when you differentiate it (usually a power of $x$), and $\\frac{dv}{dx}$ to be something you can integrate. The exception: $\\ln x$ and $\\tan^{-1} x$ must be $u$, because they are easy to differentiate but not to integrate. That is why $\\int \\ln x\\,dx$ is done as $\\int 1 \\times \\ln x\\,dx$ with $u = \\ln x$, giving $x\\ln x - x + C$.',
          'For $x^2e^{x}$ or $x^2\\sin x$, use parts twice: each round lowers the power of $x$ by one.'
        ],
        formula: '\\int u\\,\\frac{dv}{dx}\\,dx = uv - \\int v\\,\\frac{du}{dx}\\,dx',
        tip: 'If the new integral is harder than the one you started with, swap your choices of $u$ and $\\frac{dv}{dx}$.'
      },
      {
        title: 'Integration by substitution',
        body: [
          'In Paper 3 the substitution is given, for example $u = 2x + 1$. Rewrite **everything** in terms of $u$: the integrand, and $dx$ too. From $\\frac{du}{dx} = 2$ you get $dx = \\frac{1}{2}\\,du$.',
          'For a definite integral, change the limits into values of $u$ as well; then you never need to go back to $x$. For an indefinite integral, substitute back at the end and add $C$.',
          'Why it works: substitution is the chain rule in reverse. On a graph, the new integral has its base stretched and every height squashed by the same factor, so the area does not change.'
        ],
        tip: 'The most common slip is keeping the old $x$ limits after changing to $u$. Cross them out and write the new ones straight away.'
      }
    ],
    keyFacts: [
      {label: 'Linear inside: divide by $a$ ($F$ is an integral of $f$)', tex: '\\int f(ax+b)\\,dx = \\frac{1}{a}F(ax+b) + C'},
      {label: 'Reciprocal of a linear function', tex: '\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b| + C'},
      {label: 'Inverse tangent (formula list)', tex: '\\int \\frac{1}{x^2+a^2}\\,dx = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right) + C'},
      {label: 'Derivative of the bottom on top', tex: '\\int \\frac{k f^{\\prime}(x)}{f(x)}\\,dx = k\\ln|f(x)| + C'},
      {label: 'Integration by parts', tex: '\\int u\\,\\frac{dv}{dx}\\,dx = uv - \\int v\\,\\frac{du}{dx}\\,dx'},
      {label: 'Squares of sine and cosine', tex: '\\sin^2 x = \\tfrac{1}{2}(1 - \\cos 2x), \\quad \\cos^2 x = \\tfrac{1}{2}(1 + \\cos 2x)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Standard results with a linear inside',
      level: 1,
      question: 'Find $\\displaystyle\\int \\left(6e^{3x-1} + \\frac{8}{2x+1}\\right)dx$.',
      steps: [
        {text: 'Integrate term by term. Differentiating $e^{3x-1}$ would bring out a factor $3$ (chain rule), so integrating must divide by $3$.', tex: '\\int 6e^{3x-1}\\,dx = 6 \\times \\tfrac{1}{3}e^{3x-1} = 2e^{3x-1}'},
        {text: '$\\ln|2x+1|$ differentiates to $\\frac{2}{2x+1}$, so integrating $\\frac{1}{2x+1}$ divides by $2$. The modulus keeps the log defined when $2x + 1$ is negative.', tex: '\\int \\frac{8}{2x+1}\\,dx = 8 \\times \\tfrac{1}{2}\\ln|2x+1| = 4\\ln|2x+1|'},
        {text: 'Add one constant for the whole answer.', tex: '2e^{3x-1} + 4\\ln|2x+1| + C'},
        {text: 'Check by differentiating: $2 \\times 3e^{3x-1} + 4 \\times \\frac{2}{2x+1} = 6e^{3x-1} + \\frac{8}{2x+1}$, the integrand. $\\checkmark$'}
      ],
      answer: '$2e^{3x-1} + 4\\ln|2x+1| + C$'
    },
    {
      title: 'Integration by parts',
      level: 2,
      question: 'Find $\\displaystyle\\int x\\cos 2x\\,dx$.',
      steps: [
        {text: 'This is a product, so try parts. Differentiating $x$ gives $1$, which makes things simpler, and $\\cos 2x$ is easy to integrate. So choose $u = x$.', tex: 'u = x,\\quad \\frac{dv}{dx} = \\cos 2x \\quad\\Rightarrow\\quad \\frac{du}{dx} = 1,\\quad v = \\tfrac{1}{2}\\sin 2x'},
        {text: 'Apply $\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx$. The new integral has no $x$ in front: that was the point of the choice.', tex: '\\int x\\cos 2x\\,dx = \\tfrac{1}{2}x\\sin 2x - \\int \\tfrac{1}{2}\\sin 2x\\,dx'},
        {text: 'The integral of $\\sin 2x$ is $-\\frac{1}{2}\\cos 2x$, so subtracting half of it adds $\\frac{1}{4}\\cos 2x$.', tex: '= \\tfrac{1}{2}x\\sin 2x + \\tfrac{1}{4}\\cos 2x + C'},
        {text: 'Check: the derivative is $\\frac{1}{2}\\sin 2x + x\\cos 2x - \\frac{1}{2}\\sin 2x = x\\cos 2x$. $\\checkmark$'}
      ],
      answer: '$\\tfrac{1}{2}x\\sin 2x + \\tfrac{1}{4}\\cos 2x + C$'
    },
    {
      title: 'Exam-style: a given substitution',
      level: 3,
      question: 'Use the substitution $u = 2x + 1$ to find the exact value of $\\displaystyle\\int_0^4 \\frac{x}{\\sqrt{2x+1}}\\,dx$.',
      steps: [
        {text: 'Everything must be written in $u$: the $x$ on top and $dx$, not just the root. Rearrange the substitution for $x$ and differentiate it.', tex: 'u = 2x + 1 \\;\\Rightarrow\\; x = \\tfrac{u-1}{2},\\quad \\frac{du}{dx} = 2,\\quad dx = \\tfrac{1}{2}\\,du'},
        {text: 'Change the limits into values of $u$, so you never need to go back to $x$.', tex: 'x = 0 \\Rightarrow u = 1, \\qquad x = 4 \\Rightarrow u = 9'},
        {text: 'Substitute and split the fraction into powers of $u$, which you can integrate.', tex: '\\int_1^9 \\frac{u-1}{2\\sqrt{u}} \\times \\tfrac{1}{2}\\,du = \\tfrac{1}{4}\\int_1^9 \\left(u^{\\frac{1}{2}} - u^{-\\frac{1}{2}}\\right)du'},
        {text: 'Add one to each power and divide by the new power.', tex: '= \\tfrac{1}{4}\\left[\\tfrac{2}{3}u^{\\frac{3}{2}} - 2u^{\\frac{1}{2}}\\right]_1^9'},
        {text: 'At $u = 9$: $\\frac{2}{3}(27) - 2(3) = 12$. At $u = 1$: $\\frac{2}{3} - 2 = -\\frac{4}{3}$. Subtract.', tex: '= \\tfrac{1}{4}\\left(12 + \\tfrac{4}{3}\\right) = \\tfrac{1}{4} \\times \\tfrac{40}{3} = \\tfrac{10}{3}'},
        {text: 'Sense check: the integrand rises from $0$ to $\\frac{4}{3}$ over a width of $4$, so the area must be less than $4 \\times \\frac{4}{3} \\approx 5.3$. $\\frac{10}{3} \\approx 3.3$ is reasonable.'}
      ],
      answer: '$\\dfrac{10}{3}$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\displaystyle\\int \\frac{1}{x^2+9}\\,dx = \\ln(x^2+9) + C$',
      right: '$\\displaystyle\\int \\frac{1}{x^2+9}\\,dx = \\tfrac{1}{3}\\tan^{-1}\\left(\\tfrac{x}{3}\\right) + C$',
      why: 'A log only appears when the top is a multiple of the derivative of the bottom. Differentiate $\\ln(x^2 + 9)$ and you get $\\frac{2x}{x^2+9}$, not $\\frac{1}{x^2+9}$. With just a number on top, use the inverse tangent result.'
    },
    {
      wrong: '$\\displaystyle\\int \\sin^2 x\\,dx = \\tfrac{1}{3}\\sin^3 x + C$',
      right: 'Rewrite first: $\\sin^2 x = \\frac{1}{2}(1 - \\cos 2x)$, so $\\int \\sin^2 x\\,dx = \\frac{x}{2} - \\frac{1}{4}\\sin 2x + C$.',
      why: 'The power rule only works for powers of $x$ itself. Differentiating $\\frac{1}{3}\\sin^3 x$ gives $\\sin^2 x\\cos x$ (chain rule), not $\\sin^2 x$.'
    },
    {
      wrong: 'Using $u = 2x + 1$ in $\\int_0^4 \\frac{x}{\\sqrt{2x+1}}\\,dx$ but keeping the limits $0$ and $4$, or writing $dx = du$.',
      right: 'Change everything: $dx = \\frac{1}{2}\\,du$, and the limits become $u = 1$ and $u = 9$.',
      why: 'After the substitution the variable is $u$, so the limits must be values of $u$. And $\\frac{du}{dx} = 2$ means $du$ is twice $dx$: leave out the $\\frac{1}{2}$ and your answer doubles.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int e^{4x-1}\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: 'e^(4x-1)/4+C', vars: ['x', 'C']},
      hint: 'Differentiating $e^{4x-1}$ brings out a factor of $4$. Integration has to undo that. Remember $+\\,C$.',
      solution: ['Differentiating $e^{4x-1}$ gives $4e^{4x-1}$, so integrating divides by $4$.', '$\\displaystyle\\int e^{4x-1}\\,dx = \\tfrac{1}{4}e^{4x-1} + C$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int \\frac{6}{2x+3}\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: '3ln(abs(2x+3))+C', vars: ['x', 'C']},
      hint: 'Use $\\int \\frac{1}{ax+b}\\,dx = \\frac{1}{a}\\ln|ax+b|$, and keep the $6$ as a multiplier.',
      solution: ['$\\displaystyle\\int \\frac{6}{2x+3}\\,dx = 6 \\times \\tfrac{1}{2}\\ln|2x+3| + C$', '$= 3\\ln|2x+3| + C$', 'Check: $\\frac{d}{dx}\\,3\\ln|2x+3| = 3 \\times \\frac{2}{2x+3} = \\frac{6}{2x+3}$ $\\checkmark$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int \\cos(2x+1)\\,dx$.',
      answer: {type: 'mcq', choices: ['$\\tfrac{1}{2}\\sin(2x+1) + C$', '$2\\sin(2x+1) + C$', '$-\\tfrac{1}{2}\\sin(2x+1) + C$', '$\\sin(2x+1) + C$'], correct: 0,
        why: {1: 'That multiplies by $2$. Differentiating $2\\sin(2x+1)$ gives $4\\cos(2x+1)$: integration must divide by the $2$, not multiply.',
          2: 'The integral of $\\cos$ is $+\\sin$. The minus sign belongs to integrating $\\sin$, which gives $-\\cos$.',
          3: 'Differentiating $\\sin(2x+1)$ gives $2\\cos(2x+1)$, twice too much. Divide by the $2$ from the inside.'}},
      hint: 'Differentiate each option in your head. Which one gives exactly $\\cos(2x+1)$?',
      solution: ['$\\frac{d}{dx}\\sin(2x+1) = 2\\cos(2x+1)$, so divide by $2$.', '$\\displaystyle\\int \\cos(2x+1)\\,dx = \\tfrac{1}{2}\\sin(2x+1) + C$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int \\frac{1}{x^2+9}\\,dx$.',
      answer: {type: 'mcq', choices: ['$\\tfrac{1}{3}\\tan^{-1}\\left(\\tfrac{x}{3}\\right) + C$', '$\\tan^{-1}\\left(\\tfrac{x}{3}\\right) + C$', '$\\ln(x^2+9) + C$', '$\\tfrac{1}{9}\\tan^{-1}\\left(\\tfrac{x}{3}\\right) + C$'], correct: 0,
        why: {1: 'This differentiates to $\\frac{3}{x^2+9}$, three times too big. The formula has $\\frac{1}{a}$ in front.',
          2: 'A log needs the derivative of the bottom on top. $\\ln(x^2+9)$ differentiates to $\\frac{2x}{x^2+9}$, and there is no $2x$ here.',
          3: 'Divide by $a = 3$, not by $a^2 = 9$.'}},
      hint: '$9 = 3^2$. Which result on the formula list has $x^2 + a^2$ underneath?',
      solution: ['$9 = 3^2$, so use $\\int \\frac{1}{x^2+a^2}\\,dx = \\frac{1}{a}\\tan^{-1}\\left(\\frac{x}{a}\\right)$ with $a = 3$.', '$\\displaystyle\\int \\frac{1}{x^2+9}\\,dx = \\tfrac{1}{3}\\tan^{-1}\\left(\\tfrac{x}{3}\\right) + C$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int \\left(6\\sec^2 3x - 4\\sin 2x\\right)dx$. Include the constant of integration.',
      answer: {type: 'expr', value: '2tan(3x)+2cos(2x)+C', vars: ['x', 'C']},
      hint: 'Do each term separately, dividing by the coefficient of $x$ inside. The integral of $\\sin$ is $-\\cos$.',
      solution: ['$\\displaystyle\\int 6\\sec^2 3x\\,dx = 6 \\times \\tfrac{1}{3}\\tan 3x = 2\\tan 3x$', '$\\displaystyle\\int 4\\sin 2x\\,dx = 4 \\times \\left(-\\tfrac{1}{2}\\cos 2x\\right) = -2\\cos 2x$', 'Subtracting the second from the first: $2\\tan 3x + 2\\cos 2x + C$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find $\\displaystyle\\int \\cos^2 x\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: 'x/2+sin(2x)/4+C', vars: ['x', 'C']},
      hint: 'Use the double angle formula $\\cos 2x = 2\\cos^2 x - 1$ to replace $\\cos^2 x$.',
      solution: ['$\\cos^2 x = \\tfrac{1}{2}(1 + \\cos 2x)$', '$\\displaystyle\\int \\tfrac{1}{2}(1 + \\cos 2x)\\,dx = \\tfrac{1}{2}x + \\tfrac{1}{4}\\sin 2x + C$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find the exact value of $\\displaystyle\\int_0^{\\pi/4} \\tan^2 x\\,dx$.',
      answer: {type: 'expr', value: '1-pi/4', vars: []},
      hint: 'Rewrite $\\tan^2 x$ using $\\sec^2 x = 1 + \\tan^2 x$: $\\sec^2 x$ is a standard integral.',
      solution: ['$\\tan^2 x = \\sec^2 x - 1$', '$\\displaystyle\\int_0^{\\pi/4} (\\sec^2 x - 1)\\,dx = \\Big[\\tan x - x\\Big]_0^{\\pi/4}$', '$= \\left(1 - \\tfrac{\\pi}{4}\\right) - (0 - 0) = 1 - \\tfrac{\\pi}{4}$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Find $\\displaystyle\\int \\frac{6x}{x^2+4}\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: '3ln(x^2+4)+C', vars: ['x', 'C']},
      hint: 'Differentiate the denominator and compare it with the numerator.',
      solution: ['The derivative of $x^2 + 4$ is $2x$, and $6x = 3 \\times 2x$.', 'So $\\displaystyle\\int \\frac{6x}{x^2+4}\\,dx = 3\\ln(x^2+4) + C$. No modulus is needed, because $x^2 + 4 > 0$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'Express $\\dfrac{5x+4}{(x-1)(x+2)}$ in partial fractions, and hence find $\\displaystyle\\int \\frac{5x+4}{(x-1)(x+2)}\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: '3ln(abs(x-1))+2ln(abs(x+2))+C', vars: ['x', 'C']},
      hint: 'Write it as $\\frac{A}{x-1} + \\frac{B}{x+2}$, then put $x = 1$ and $x = -2$ to find $A$ and $B$.',
      solution: ['$5x + 4 = A(x+2) + B(x-1)$', '$x = 1$: $9 = 3A$, so $A = 3$. $x = -2$: $-6 = -3B$, so $B = 2$.', '$\\displaystyle\\int \\left(\\frac{3}{x-1} + \\frac{2}{x+2}\\right)dx = 3\\ln|x-1| + 2\\ln|x+2| + C$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find $\\displaystyle\\int xe^{2x}\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: 'x*e^(2x)/2-e^(2x)/4+C', vars: ['x', 'C']},
      hint: 'Use integration by parts with $u = x$, because it differentiates to $1$.',
      solution: ['$u = x$ and $\\frac{dv}{dx} = e^{2x}$, so $\\frac{du}{dx} = 1$ and $v = \\tfrac{1}{2}e^{2x}$.', '$\\displaystyle\\int xe^{2x}\\,dx = \\tfrac{1}{2}xe^{2x} - \\int \\tfrac{1}{2}e^{2x}\\,dx$', '$= \\tfrac{1}{2}xe^{2x} - \\tfrac{1}{4}e^{2x} + C$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Use integration by parts to find $\\displaystyle\\int \\ln x\\,dx$. Include the constant of integration.',
      answer: {type: 'expr', value: 'x*ln(x)-x+C', vars: ['x', 'C']},
      hint: 'Write $\\ln x$ as $1 \\times \\ln x$ and choose $u = \\ln x$.',
      solution: ['$u = \\ln x$ and $\\frac{dv}{dx} = 1$, so $\\frac{du}{dx} = \\frac{1}{x}$ and $v = x$.', '$\\displaystyle\\int \\ln x\\,dx = x\\ln x - \\int x \\times \\frac{1}{x}\\,dx = x\\ln x - \\int 1\\,dx$', '$= x\\ln x - x + C$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Which of these integrals is best found using integration by parts?',
      answer: {type: 'mcq', choices: ['$\\displaystyle\\int x\\sin 3x\\,dx$', '$\\displaystyle\\int xe^{x^2}\\,dx$', '$\\displaystyle\\int \\frac{2x}{x^2+1}\\,dx$', '$\\displaystyle\\int \\sin^2 3x\\,dx$'], correct: 0,
        why: {1: 'It is a product, but $x$ is half the derivative of $x^2$, so it reverses the chain rule directly: $\\frac{1}{2}e^{x^2} + C$. Parts would only make it worse.',
          2: 'The top is the derivative of the bottom, so this is $\\ln(x^2+1) + C$.',
          3: 'This is not a product: rewrite it with $\\sin^2 A = \\frac{1}{2}(1 - \\cos 2A)$ first.'}},
      hint: 'Parts is for a product of two different kinds of function, where differentiating one factor makes it simpler.',
      solution: ['$x\\sin 3x$ is a power of $x$ times a trig function. With $u = x$, differentiating removes the $x$.', 'The others have quicker methods: $xe^{x^2}$ reverses the chain rule, $\\frac{2x}{x^2+1}$ is $\\frac{f^{\\prime}(x)}{f(x)}$, and $\\sin^2 3x$ needs a double angle identity.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Use the substitution $u = 1 + x^2$ to find the exact value of $\\displaystyle\\int_0^2 \\frac{x}{(1+x^2)^2}\\,dx$.',
      answer: {type: 'number', value: 0.4, exact: '2/5'},
      hint: 'Find $\\frac{du}{dx}$, replace $x\\,dx$, and change both limits into values of $u$.',
      solution: ['$\\frac{du}{dx} = 2x$, so $x\\,dx = \\tfrac{1}{2}\\,du$. Limits: $x = 0 \\Rightarrow u = 1$ and $x = 2 \\Rightarrow u = 5$.', '$\\displaystyle\\int_1^5 \\tfrac{1}{2}u^{-2}\\,du = \\left[-\\frac{1}{2u}\\right]_1^5$', '$= -\\tfrac{1}{10} + \\tfrac{1}{2} = \\tfrac{2}{5}$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The diagram shows the curve $y = x^2\\ln x$ for $1 \\le x \\le e$. Find the exact area of the shaded region between the curve, the $x$-axis and the line $x = e$.',
      figure: {view: [-0.3, 3.3, -0.9, 8.3], axes: true, grid: false, ticks: [1, 2], axisLabels: ['x', 'y'], aspect: 1.4, items: [
        {shade: {fn: 'x^2*ln(x)', from: 1, to: 2.71828}, color: 'blue'},
        {fn: 'x^2*ln(x)', domain: [1, 2.71828], color: 'blue', label: '$y = x^2\\ln x$'},
        {seg: [[2.71828, 0], [2.71828, 7.389]], color: 'muted', dashed: true},
        {label: [2.71828, 0], text: '$e$', anchor: 's'}]},
      answer: {type: 'expr', value: '(2e^3+1)/9', vars: []},
      hint: 'Integrate from $1$ to $e$ by parts. $\\ln x$ must be $u$, because it is easy to differentiate but not to integrate.',
      solution: ['$u = \\ln x$ and $\\frac{dv}{dx} = x^2$, so $\\frac{du}{dx} = \\frac{1}{x}$ and $v = \\frac{x^3}{3}$.', '$\\displaystyle\\int_1^e x^2\\ln x\\,dx = \\left[\\frac{x^3}{3}\\ln x\\right]_1^e - \\int_1^e \\frac{x^2}{3}\\,dx$', '$= \\frac{e^3}{3} - \\left[\\frac{x^3}{9}\\right]_1^e = \\frac{e^3}{3} - \\frac{e^3}{9} + \\frac{1}{9}$', '$= \\dfrac{2e^3 + 1}{9}$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Express $\\dfrac{x+5}{(x-1)(x+2)}$ in partial fractions. Hence find the exact value of $\\displaystyle\\int_2^4 \\frac{x+5}{(x-1)(x+2)}\\,dx$, giving your answer in the form $\\ln k$.',
      answer: {type: 'expr', value: 'ln(6)', vars: []},
      hint: 'Find $A$ and $B$ in $\\frac{A}{x-1} + \\frac{B}{x+2}$ by substituting $x = 1$ and $x = -2$. Combine the logs at the end.',
      solution: ['$x + 5 = A(x+2) + B(x-1)$. $x = 1$: $6 = 3A$, so $A = 2$. $x = -2$: $3 = -3B$, so $B = -1$.', '$\\displaystyle\\int_2^4 \\left(\\frac{2}{x-1} - \\frac{1}{x+2}\\right)dx = \\Big[2\\ln(x-1) - \\ln(x+2)\\Big]_2^4$', '$= (2\\ln 3 - \\ln 6) - (2\\ln 1 - \\ln 4) = \\ln\\frac{9 \\times 4}{6}$', '$= \\ln 6$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'Use the substitution $u = \\sin x$ to find the exact value of $\\displaystyle\\int_0^{\\pi/2} \\sin^2 2x\\cos x\\,dx$.',
      answer: {type: 'number', value: 8 / 15, exact: '8/15'},
      hint: 'First write $\\sin 2x = 2\\sin x\\cos x$, so that $\\sin^2 2x = 4\\sin^2 x\\cos^2 x$. Then use $\\cos^2 x = 1 - \\sin^2 x$.',
      solution: ['$\\sin^2 2x = 4\\sin^2 x\\cos^2 x = 4u^2(1 - u^2)$, and $\\frac{du}{dx} = \\cos x$, so $\\cos x\\,dx = du$.', 'Limits: $x = 0 \\Rightarrow u = 0$ and $x = \\frac{\\pi}{2} \\Rightarrow u = 1$.', '$\\displaystyle\\int_0^1 (4u^2 - 4u^4)\\,du = \\left[\\tfrac{4}{3}u^3 - \\tfrac{4}{5}u^5\\right]_0^1 = \\tfrac{4}{3} - \\tfrac{4}{5} = \\tfrac{8}{15}$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Find the exact value of $\\displaystyle\\int_0^1 \\frac{1}{1+3x^2}\\,dx$.',
      answer: {type: 'expr', value: 'pi*sqrt(3)/9', vars: []},
      hint: 'Take out the $3$: $\\frac{1}{1+3x^2} = \\frac{1}{3} \\times \\frac{1}{x^2 + \\frac{1}{3}}$. Then use the inverse tangent result with $a = \\frac{1}{\\sqrt{3}}$.',
      solution: ['$\\displaystyle\\int \\frac{1}{1+3x^2}\\,dx = \\frac{1}{3}\\int \\frac{1}{x^2 + \\left(\\frac{1}{\\sqrt{3}}\\right)^2}\\,dx = \\frac{1}{3} \\times \\sqrt{3}\\tan^{-1}(\\sqrt{3}x)$', '$\\displaystyle\\int_0^1 \\frac{1}{1+3x^2}\\,dx = \\left[\\frac{1}{\\sqrt{3}}\\tan^{-1}(\\sqrt{3}x)\\right]_0^1 = \\frac{1}{\\sqrt{3}} \\times \\frac{\\pi}{3}$', '$= \\dfrac{\\pi}{3\\sqrt{3}} = \\dfrac{\\sqrt{3}\\,\\pi}{9}$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Standard integrals with a linear inside (e, 1/(ax+b), sin, cos, sec²): divide by a
      id: 'g-linear', level: 1,
      make(r) {
        const kind = r.pick(['exp', 'exp', 'recip', 'recip', 'cos', 'sin', 'sec']);
        const a = r.int(2, 5);
        const trig = kind === 'cos' || kind === 'sin' || kind === 'sec';
        const b = trig ? r.pick([0, 0, 1, -1, 3, -2]) : r.nonzero(-5, 5);
        const k = r.chance(0.55) ? a * r.int(1, 3) : r.int(1, 4);
        const L = tex.poly([a, b]), Lp = plain.poly([a, b]);
        const arg = b === 0 ? ` ${a}x` : `(${L})`;
        const K = cf(k);
        let f, G, ans, val, rule;
        if (kind === 'exp') {
          f = `${K}e^{${L}}`; G = `e^{${L}}`; ans = term(k, a, G, true); val = `${pm(k, a)}e^(${Lp})`;
          rule = `Differentiating $e^{${L}}$ gives $${a}e^{${L}}$ (chain rule), so integrating divides by $${a}$.`;
        } else if (kind === 'recip') {
          f = `\\dfrac{${k}}{${L}}`; G = `\\ln|${L}|`; ans = term(k, a, G, true); val = `${pm(k, a)}ln(abs(${Lp}))`;
          rule = `Differentiating $\\ln|${L}|$ gives $\\dfrac{${a}}{${L}}$, so integrating divides by $${a}$.`;
        } else if (kind === 'cos') {
          f = `${K}\\cos${arg}`; G = `\\sin${arg}`; ans = term(k, a, G, true); val = `${pm(k, a)}sin(${Lp})`;
          rule = `Differentiating $\\sin${arg}$ gives $${a}\\cos${arg}$ (chain rule), so integrating divides by $${a}$.`;
        } else if (kind === 'sin') {
          f = `${K}\\sin${arg}`; G = `\\left(-\\cos${arg}\\right)`; ans = term(-k, a, `\\cos${arg}`, true); val = `${pm(-k, a)}cos(${Lp})`;
          rule = `Differentiating $\\cos${arg}$ gives $-${a}\\sin${arg}$, so integrating $\\sin${arg}$ gives $-\\cos${arg}$ divided by $${a}$.`;
        } else {
          f = `${K}\\sec^2${arg}`; G = `\\tan${arg}`; ans = term(k, a, G, true); val = `${pm(k, a)}tan(${Lp})`;
          rule = `Differentiating $\\tan${arg}$ gives $${a}\\sec^2${arg}$ (chain rule), so integrating divides by $${a}$.`;
        }
        const times = k === 1 ? '' : `${k} \\times \\frac{1}{${a}}${G} + C = `;
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Find $\\displaystyle\\int ${f}\\,dx$.` : `Integrate $${f}$ with respect to $x$.`,
          answer: {type: 'expr', value: `${val}+C`, vars: ['x', 'C']},
          hint: kind === 'sin'
            ? `The integral of $\\sin$ is $-\\cos$. The chain rule would bring out a factor $${a}$, so divide by it.`
            : `Differentiating would bring out a factor $${a}$ from the inside (chain rule), so integrating must divide by $${a}$.`,
          solution: [rule, `$\\displaystyle\\int ${f}\\,dx = ${times}${ans} + C$`]
        };
      }
    },
    {
      // The inverse tangent result: k/(x² + a²)
      id: 'g-arctan', level: 1,
      make(r) {
        const a = r.int(2, 7), v = r.pick(['x', 'x', 't']);
        const k = r.pick([1, 1, a, 2 * a, 2, 3]);
        const a2 = a * a;
        const den = r.chance(0.6) ? `${v}^2 + ${a2}` : `${a2} + ${v}^2`;
        const at = `\\tan^{-1}\\left(\\frac{${v}}{${a}}\\right)`;
        const ans = term(k, a, at, true);
        const mid = k === 1 ? '' : `${k} \\times \\frac{1}{${a}}${at} + C = `;
        return {
          level: 1, calc: false,
          prompt: r.chance(0.6) ? `Find $\\displaystyle\\int \\frac{${k}}{${den}}\\,d${v}$.` : `Integrate $\\dfrac{${k}}{${den}}$ with respect to $${v}$.`,
          answer: {type: 'expr', value: `${pm(k, a)}atan(${v}/${a})+C`, vars: [v, 'C']},
          hint: `Write $${a2}$ as a square, then use the inverse tangent result from the formula list.`,
          solution: [
            `$${a2} = ${a}^2$, so use $\\displaystyle\\int \\frac{1}{${v}^2 + a^2}\\,d${v} = \\frac{1}{a}\\tan^{-1}\\left(\\frac{${v}}{a}\\right)$ with $a = ${a}$.`,
            `$\\displaystyle\\int \\frac{${k}}{${den}}\\,d${v} = ${mid}${ans} + C$`]
        };
      }
    },
    {
      // k f'(x)/f(x) integrates to k ln|f(x)|
      id: 'g-fprime', level: 2,
      make(r) {
        const kind = r.pick(['quad', 'quad', 'cubic', 'exp', 'trig']);
        let f, fp, d, num, n, m, abs = false;
        if (kind === 'quad') {
          const c = r.int(1, 9); n = r.pick([1, 2, 3, 4, 6, 8, 10]); m = 2;
          f = `x^2 + ${c}`; fp = `x^2+${c}`; d = '2x'; num = `${cf(n)}x`;
        } else if (kind === 'cubic') {
          const c = r.nonzero(-8, 8); n = r.pick([1, 2, 3, 6, 9, 12]); m = 3; abs = true;
          f = `x^3 ${c < 0 ? '-' : '+'} ${Math.abs(c)}`; fp = `x^3${c < 0 ? '-' : '+'}${Math.abs(c)}`; d = '3x^2'; num = `${cf(n)}x^2`;
        } else if (kind === 'exp') {
          const c = r.int(1, 6); n = r.pick([1, 2, 3, 4, 6]); m = 2;
          f = `e^{2x} + ${c}`; fp = `e^(2x)+${c}`; d = '2e^{2x}'; num = `${cf(n)}e^{2x}`;
        } else {
          const c = r.int(2, 5); n = r.int(1, 5); m = 1;
          f = `${c} + \\sin x`; fp = `${c}+sin(x)`; d = '\\cos x'; num = `${cf(n)}\\cos x`;
        }
        const ans = term(n, m, abs ? `\\ln|${f}|` : `\\ln(${f})`, true);
        const ratio = fr(n, m);
        return {
          level: 2, calc: false,
          prompt: `Find $\\displaystyle\\int \\frac{${num}}{${f}}\\,dx$.`,
          answer: {type: 'expr', value: `${pm(n, m)}ln(${abs ? `abs(${fp})` : fp})+C`, vars: ['x', 'C']},
          hint: 'Differentiate the denominator. How does the numerator compare with that derivative?',
          solution: [
            `The derivative of the denominator, $${f}$, is $${d}$.`,
            ratio === '1'
              ? 'The numerator is exactly this derivative, so the integrand has the form $\\dfrac{f^{\\prime}(x)}{f(x)}$.'
              : `The numerator is $${ratio} \\times ${d}$, so the integrand is $${ratio}\\,\\dfrac{f^{\\prime}(x)}{f(x)}$.`,
            `$\\displaystyle\\int \\frac{${num}}{${f}}\\,dx = ${ans} + C$${abs ? '' : ' (the denominator is always positive, so no modulus is needed)'}`]
        };
      }
    },
    {
      // Rewrite sin², cos² or tan² with an identity, then integrate
      id: 'g-trig-square', level: 2,
      make(r) {
        const kind = r.pick(['sin', 'cos', 'tan']);
        const a = r.int(1, 3), k = kind === 'tan' ? r.int(1, 3) : r.pick([1, 2, 4, 6]);
        const ax = a === 1 ? 'x' : `${a}x`, a2 = `${2 * a}x`;
        let f, id, rw, ans, val, hint;
        if (kind === 'tan') {
          f = `${cf(k)}\\tan^2 ${ax}`;
          id = `\\tan^2 ${ax} = \\sec^2 ${ax} - 1`;
          rw = `${cf(k)}(\\sec^2 ${ax} - 1)`;
          ans = `${term(k, a, `\\tan ${ax}`, true)}${term(-k, 1, 'x')}`;
          val = `${pm(k, a)}tan(${axp(a)})-${cf(k)}x+C`;
          hint = 'Use $1 + \\tan^2 A = \\sec^2 A$ to replace the square: $\\sec^2$ is a standard integral.';
        } else {
          const s = kind === 'sin' ? -1 : 1, T = kind === 'sin' ? '\\sin' : '\\cos';
          f = `${cf(k)}${T}^2 ${ax}`;
          id = `${T}^2 ${ax} = \\tfrac{1}{2}(1 ${s < 0 ? '-' : '+'} \\cos ${a2})`;
          rw = `\\left(${term(k, 2, '', true)}${term(s * k, 2, `\\cos ${a2}`)}\\right)`;
          ans = `${term(k, 2, 'x', true)}${term(s * k, 4 * a, `\\sin ${a2}`)}`;
          val = `${pm(k, 2)}x${s < 0 ? '-' : '+'}${pm(k, 4 * a)}sin(${2 * a}x)+C`;
          hint = kind === 'sin' ? 'Use $\\cos 2A = 1 - 2\\sin^2 A$ to replace the square before integrating.' : 'Use $\\cos 2A = 2\\cos^2 A - 1$ to replace the square before integrating.';
        }
        return {
          level: 2, calc: false,
          prompt: `Find $\\displaystyle\\int ${f}\\,dx$.`,
          answer: {type: 'expr', value: val, vars: ['x', 'C']},
          hint,
          solution: [`$${id}$`, `$\\displaystyle\\int ${f}\\,dx = \\int ${rw}\\,dx$`, `$= ${ans} + C$`]
        };
      }
    },
    {
      // Integration by parts: x e^(ax), x cos ax, x sin ax, x^n ln x
      id: 'g-parts', level: 2,
      make(r) {
        const kind = r.pick(['exp', 'exp', 'cos', 'sin', 'ln']);
        if (kind === 'ln') {
          const n = r.int(1, 3), k = r.pick([1, 2, n + 1]);
          const xn = n === 1 ? 'x' : `x^{${n}}`, xn1 = `x^{${n + 1}}`;
          const f = `${cf(k)}${xn}\\ln x`;
          const uv = term(k, n + 1, `${xn1}\\ln x`, true);
          return {
            level: 2, calc: false,
            prompt: `Find $\\displaystyle\\int ${f}\\,dx$.`,
            answer: {type: 'expr', value: `${pm(k, n + 1)}x^${n + 1}*ln(x)-${pm(k, (n + 1) ** 2)}x^${n + 1}+C`, vars: ['x', 'C']},
            hint: 'Use integration by parts. Take $u = \\ln x$: it is easy to differentiate, but not to integrate.',
            solution: [
              `$u = \\ln x$ and $\\dfrac{dv}{dx} = ${cf(k)}${xn}$, so $\\dfrac{du}{dx} = \\dfrac{1}{x}$ and $v = ${term(k, n + 1, xn1, true)}$.`,
              `$\\displaystyle\\int ${f}\\,dx = ${uv} - \\int ${term(k, n + 1, xn, true)}\\,dx$`,
              `$= ${uv}${term(-k, (n + 1) ** 2, xn1)} + C$`]
          };
        }
        const a = kind === 'exp' ? r.pick([1, 2, 3, -1, -2]) : r.int(1, 4);
        const A = Math.abs(a);
        const k = A === 1 ? r.int(1, 3) : r.pick([1, A, a * a]);
        const ax = a === 1 ? 'x' : a === -1 ? '-x' : `${a}x`;
        let f, dv, v, uv, ans, val;
        if (kind === 'exp') {
          const E = `e^{${ax}}`;
          f = `${cf(k)}x${E}`; dv = `${cf(k)}${E}`; v = term(k, a, E, true);
          uv = term(k, a, `x${E}`, true); ans = `${uv}${term(-k, a * a, E)}`;
          val = `${pm(k, a)}x*e^(${axp(a)})-${pm(k, a * a)}e^(${axp(a)})+C`;
        } else if (kind === 'cos') {
          f = `${cf(k)}x\\cos ${ax}`; dv = `${cf(k)}\\cos ${ax}`; v = term(k, a, `\\sin ${ax}`, true);
          uv = term(k, a, `x\\sin ${ax}`, true); ans = `${uv}${term(k, a * a, `\\cos ${ax}`)}`;
          val = `${pm(k, a)}x*sin(${axp(a)})+${pm(k, a * a)}cos(${axp(a)})+C`;
        } else {
          f = `${cf(k)}x\\sin ${ax}`; dv = `${cf(k)}\\sin ${ax}`; v = term(-k, a, `\\cos ${ax}`, true);
          uv = term(-k, a, `x\\cos ${ax}`, true); ans = `${uv}${term(k, a * a, `\\sin ${ax}`)}`;
          val = `${pm(-k, a)}x*cos(${axp(a)})+${pm(k, a * a)}sin(${axp(a)})+C`;
        }
        const vT = v.startsWith('-') ? `\\left(${v}\\right)` : v;
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `Find $\\displaystyle\\int ${f}\\,dx$.` : `Use integration by parts to find $\\displaystyle\\int ${f}\\,dx$.`,
          answer: {type: 'expr', value: val, vars: ['x', 'C']},
          hint: 'It is a product: choose $u = x$, because it becomes $1$ when you differentiate it.',
          solution: [
            `$u = x$ and $\\dfrac{dv}{dx} = ${dv}$, so $\\dfrac{du}{dx} = 1$ and $v = ${v}$.`,
            `$\\displaystyle\\int ${f}\\,dx = ${uv} - \\int ${vT}\\,dx$`,
            `$= ${ans} + C$`]
        };
      }
    },
    {
      // Exam-style: partial fractions, then a definite integral as a single log
      id: 'g-partial-def', level: 3,
      make(r) {
        let al, be, A, B, p, q, top, bot;
        do {
          al = r.int(-2, 4); be = r.int(-2, 4);
          if (be === 0) [al, be] = [be, al];          // the factor x (if any) goes first: x(x + 3)
          A = r.pick([1, 2, 3, 1, 2, -1, -2]); B = r.pick([1, 2, 3, 1, -1, -2]);
          if (A < 0 && B < 0) continue;
          p = Math.max(0, 1 - Math.min(al, be)) + r.int(0, 1); q = p + r.int(1, 3);
          top = 1; bot = 1;
          for (const [c, lo, hi] of [[A, p + al, q + al], [B, p + be, q + be]]) {
            if (c > 0) { top *= hi ** c; bot *= lo ** c; } else { top *= lo ** -c; bot *= hi ** -c; }
          }
          const g = gcd(top, bot) || 1; top /= g; bot /= g;
        } while ((A < 0 && B < 0) || al === be || top === bot || top > 400 || bot > 400);
        const fac = c => (c === 0 ? 'x' : `(${tex.poly([1, c])})`);
        const lin = c => tex.poly([1, c]);
        const den = `${fac(al)}${fac(be)}`;
        const n1 = A + B, n0 = A * be + B * al;
        // "5 - x" reads better than "-x + 5"
        const N = n1 < 0 && n0 > 0 ? `${n0}${term(n1, 1, 'x')}` : tex.poly([n1, n0]);
        const pfr = (c, s, first) => `${c < 0 ? '-' : first ? '' : '+'}\\dfrac{${Math.abs(c)}}{${lin(s)}}`;
        const lnAns = bot === 1 ? `\\ln ${top}` : `\\ln\\frac{${top}}{${bot}}`;
        return {
          level: 3, calc: false,
          prompt: `Express $\\dfrac{${N}}{${den}}$ in partial fractions. Hence find the exact value of $\\displaystyle\\int_{${p}}^{${q}} \\frac{${N}}{${den}}\\,dx$.`,
          answer: {type: 'expr', value: `ln(${top}/${bot})`, vars: []},
          hint: `Write it as $\\frac{A}{${lin(al)}} + \\frac{B}{${lin(be)}}$ and substitute $x = ${-al}$ and $x = ${-be}$ to find $A$ and $B$.`,
          solution: [
            `$${N} = A${fac(be)} + B${fac(al)}$`,
            `$x = ${-al}$: $${A * (be - al)} = ${cf(be - al)}A$, so $A = ${A}$. $x = ${-be}$: $${B * (al - be)} = ${cf(al - be)}B$, so $B = ${B}$.`,
            `$\\displaystyle\\int_{${p}}^{${q}} \\left(${pfr(A, al, true)}${pfr(B, be, false)}\\right)dx = \\Big[${term(A, 1, `\\ln(${lin(al)})`, true)}${term(B, 1, `\\ln(${lin(be)})`)}\\Big]_{${p}}^{${q}}$ (both brackets are positive between the limits, so no modulus is needed)`,
            `$= ${term(A, 1, lnq(q + al, p + al), true)}${term(B, 1, lnq(q + be, p + be))}$`,
            `$= ${lnAns}$`]
        };
      }
    },
    {
      // Exam-style: a given substitution in a definite integral
      id: 'g-sub-def', level: 3,
      make(r) {
        const fam = r.pick(['root', 'root', 'times', 'exp']);
        if (fam === 'exp') {
          const m = r.int(2, 6), c = r.int(1, 3);
          const C = cf(c);
          return {
            level: 3, calc: false,
            prompt: `Use the substitution $u = e^x$ to find the exact value of $\\displaystyle\\int_0^{\\ln ${m}} \\frac{e^{2x}}{e^x + ${c}}\\,dx$.`,
            answer: {type: 'expr', value: `${m - 1}-${pm(c)}ln(${pf(m + c, 1 + c).replace(/[()]/g, '')})`, vars: []},
            hint: 'With $u = e^x$, $\\frac{du}{dx} = e^x$, so $e^{2x}\\,dx = e^x \\times e^x\\,dx$. Change the limits into values of $u$ too.',
            solution: [
              '$u = e^x$, so $\\frac{du}{dx} = e^x$ and $e^{2x}\\,dx = e^x \\times e^x\\,dx = u\\,du$.',
              `Limits: $x = 0 \\Rightarrow u = 1$ and $x = \\ln ${m} \\Rightarrow u = ${m}$.`,
              `$\\displaystyle\\int_1^{${m}} \\frac{u}{u + ${c}}\\,du = \\int_1^{${m}} \\left(1 - \\frac{${c}}{u + ${c}}\\right)du = \\Big[u - ${C}\\ln(u + ${c})\\Big]_1^{${m}}$`,
              `$= (${m} - ${C}\\ln ${m + c}) - (1 - ${C}\\ln ${1 + c}) = ${m - 1} - ${C}${lnq(m + c, 1 + c)}$`]
          };
        }
        // pairs (a, t) with a | t² − 1, so the upper limit (t² − 1)/a is a whole number
        const [a, t] = fam === 'root'
          ? r.pick([[1, 2], [1, 3], [2, 3], [2, 5], [3, 2], [3, 4], [3, 5], [4, 3], [4, 5], [5, 4], [5, 6]])
          : r.pick([[1, 2], [1, 3], [2, 3], [3, 2], [3, 4], [4, 3], [5, 4]]);
        const k = (t * t - 1) / a, T = t * t;
        const L = tex.poly([a, 1]);
        const pre = a === 1 ? '' : `\\frac{1}{${a * a}}`;
        const xu = a === 1 ? 'u - 1' : `\\frac{u - 1}{${a}}`, dx = a === 1 ? 'du' : `\\frac{1}{${a}}\\,du`;
        let P, Q, prompt, lines;
        if (fam === 'root') {
          [P, Q] = red(2 * t ** 3 - 6 * t + 4, 3 * a * a);
          prompt = `Use the substitution $u = ${L}$ to find the exact value of $\\displaystyle\\int_0^{${k}} \\frac{x}{\\sqrt{${L}}}\\,dx$.`;
          lines = [
            `$${pre}\\displaystyle\\int_1^{${T}} \\left(u^{\\frac{1}{2}} - u^{-\\frac{1}{2}}\\right)du = ${pre}\\left[\\tfrac{2}{3}u^{\\frac{3}{2}} - 2u^{\\frac{1}{2}}\\right]_1^{${T}}$`,
            `$= ${pre ? `${pre}\\left(${fr(2 * t ** 3 - 6 * t, 3)} + \\tfrac{4}{3}\\right)` : `${fr(2 * t ** 3 - 6 * t, 3)} + \\tfrac{4}{3}`} = ${fr(P, Q)}$`];
        } else {
          [P, Q] = red(6 * t ** 5 - 10 * t ** 3 + 4, 15 * a * a);
          prompt = `Use the substitution $u = ${L}$ to find the exact value of $\\displaystyle\\int_0^{${k}} x\\sqrt{${L}}\\,dx$.`;
          lines = [
            `$${pre}\\displaystyle\\int_1^{${T}} \\left(u^{\\frac{3}{2}} - u^{\\frac{1}{2}}\\right)du = ${pre}\\left[\\tfrac{2}{5}u^{\\frac{5}{2}} - \\tfrac{2}{3}u^{\\frac{3}{2}}\\right]_1^{${T}}$`,
            `$= ${pre ? `${pre}\\left(${fr(6 * t ** 5 - 10 * t ** 3, 15)} + \\tfrac{4}{15}\\right)` : `${fr(6 * t ** 5 - 10 * t ** 3, 15)} + \\tfrac{4}{15}`} = ${fr(P, Q)}$`];
        }
        return {
          level: 3, calc: false,
          prompt,
          answer: Q === 1 ? {type: 'number', value: P} : {type: 'number', value: P / Q, exact: `${P}/${Q}`},
          hint: 'Write $x$ and $dx$ in terms of $u$, and change the limits into values of $u$.',
          solution: [
            `$u = ${L}$, so $x = ${xu}$ and $dx = ${dx}$.`,
            `Limits: $x = 0 \\Rightarrow u = 1$ and $x = ${k} \\Rightarrow u = ${T}$.`,
            ...lines]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The toolkit',
        layout: 'board',
        beats: [
          {say: 'In Paper one you integrated powers of x. Paper three brings exponentials, logs, trig functions, fractions and products.',
            do: [{title: 'Further integration'},
              {math: '\\int e^{3x-1}\\,dx \\qquad \\int \\sin^2 x\\,dx \\qquad \\int x\\cos 2x\\,dx', id: 'i1'},
              {math: '\\int \\frac{6x}{x^2+4}\\,dx \\qquad \\int \\frac{x}{\\sqrt{2x+1}}\\,dx', id: 'i2'}]},
          {say: 'The power rule can’t do any of these.',
            do: [{text: 'The power rule alone cannot do these.', tone: 'warn'}]},
          {say: 'You need five tools: standard results, rewriting, logs, integration by parts, and substitution.',
            do: [{list: ['Standard results: divide by $a$', 'Rewrite: identities, partial fractions', 'Logs: $\\dfrac{f^{\\prime}(x)}{f(x)}$', 'Integration by parts', 'Substitution']}]}
        ]
      },
      {
        chapter: 'Standard results',
        layout: 'split',
        figure: {view: [-0.3, 1.9, -0.3, 1.3], axes: true, ticks: [0, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Differentiate e to the three x, and the chain rule brings out a three. So integrating divides by three.',
            do: [{title: 'Reverse the chain rule'}, {math: '\\tfrac{d}{dx}\\,e^{3x} = 3e^{3x}', id: 'd'},
              {math: '\\int e^{3x}\\,dx = \\tfrac{1}{3}e^{3x} + C', id: 'i'}]},
          {say: 'Here’s a picture of why. The area under cos x, from zero to a half pi, is one.',
            do: [{draw: [{shade: {fn: 'cos(x)', from: 0, to: 1.5708}, id: 's1', color: 'blue'},
              {fn: 'cos(x)', domain: [0, 1.5708], id: 'c1', color: 'blue', label: '$y = \\cos x$', labelAt: 1.2},
              {label: [1.5708, 0], text: '$\\frac{\\pi}{2}$', anchor: 's'}, {label: [1.13, 0.16], text: 'area $1$'}]},
              {math: '\\int_0^{\\pi/2} \\cblue{\\cos x}\\,dx = 1', id: 'a1'}]},
          {say: 'Cos two x has the same height, but half the width. So its area is a half.',
            do: [{draw: [{shade: {fn: 'cos(2x)', from: 0, to: 0.7854}, id: 's2', color: 'yellow'},
              {fn: 'cos(2x)', domain: [0, 0.7854], id: 'c2', color: 'yellow'},
              {label: [0.7854, 0], text: '$\\frac{\\pi}{4}$', anchor: 's'}, {label: [0.32, 0.36], text: 'area $\\frac{1}{2}$'}]},
              {math: '\\int_0^{\\pi/4} \\cyellow{\\cos 2x}\\,dx = \\tfrac{1}{2}', id: 'a2'}]},
          {say: 'Squash by a factor a, and the area divides by a.',
            do: [{math: '\\int \\cos(ax+b)\\,dx = \\tfrac{1}{a}\\sin(ax+b) + C', id: 'r1'}, {box: 'r1'}]},
          {say: 'The same one over a appears for e to the a x plus b, one over a x plus b, and sec squared.',
            do: [{clear: 'board'}, {math: '\\int e^{ax+b}\\,dx = \\tfrac{1}{a}e^{ax+b} + C'},
              {math: '\\int \\frac{1}{ax+b}\\,dx = \\tfrac{1}{a}\\ln|ax+b| + C'},
              {math: '\\int \\sec^2(ax+b)\\,dx = \\tfrac{1}{a}\\tan(ax+b) + C'}]},
          {say: 'From the formula list: one over x squared plus a squared integrates to one over a, times inverse tan of x over a.',
            do: [{math: '\\int \\frac{1}{x^2+a^2}\\,dx = \\tfrac{1}{a}\\tan^{-1}\\tfrac{x}{a} + C', id: 'at', note: 'formula list'}]}
        ]
      },
      {
        chapter: 'Rewrite first',
        layout: 'split',
        figure: {view: [-0.35, 3.85, -0.3, 1.3], axes: true, ticks: [0, 0.5], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Sine squared x is not a chain rule integral. Sine cubed over three is wrong: it differentiates to sine squared x cos x.',
            do: [{title: 'Rewrite first'}, {math: '\\int \\sin^2 x\\,dx = \\tfrac{1}{3}\\sin^3 x', id: 'w', note: 'wrong: gives $\\sin^2 x\\cos x$'}, {strike: 'w'}]},
          {say: 'Look at its graph instead. Sine squared x rises and falls about the line y equals a half.',
            do: [{draw: [{fn: 'sin(x)^2', domain: [0, 3.1416], id: 'sq', color: 'blue'}, {label: [1.95, 1.17], text: '$y = \\sin^2 x$', anchor: 'e', color: 'blue'},
              {fn: '0.5', domain: [0, 3.25], id: 'h', color: 'muted', dashed: true}, {label: [3.3, 0.5], text: '$y = \\frac{1}{2}$', anchor: 'e'},
              {label: [1.5708, 0], text: '$\\frac{\\pi}{2}$', anchor: 's'}, {label: [3.1416, 0], text: '$\\pi$', anchor: 's'}]}]},
          {say: 'In fact it is exactly a half, minus a half cos two x. That’s the double angle formula, rearranged.',
            do: [{math: '\\sin^2 x = \\tfrac{1}{2} - \\tfrac{1}{2}\\cos 2x', id: 'id', note: 'as $\\cos 2x = 1 - 2\\sin^2 x$'}]},
          {say: 'Now each term is standard: x over two, minus sine two x over four, plus C.',
            do: [{math: '\\int \\sin^2 x\\,dx = \\tfrac{x}{2} - \\tfrac{1}{4}\\sin 2x + C', id: 'r'}, {box: 'r'}]},
          {say: 'From zero to pi, the ups and downs cancel, so the area is half the rectangle: pi over two.',
            do: [{draw: [{shade: {fn: 'sin(x)^2', from: 0, to: 3.1416}, color: 'blue'}, {rect: [[0, 0], 3.1416, 1], color: 'yellow', dashed: true},
              {label: [1.5708, 0.28], text: 'area $\\frac{\\pi}{2}$'}]},
              {math: '\\int_0^{\\pi} \\sin^2 x\\,dx = \\tfrac{\\pi}{2}', id: 'ar'}]}
        ]
      },
      {
        chapter: 'Logs',
        layout: 'board',
        beats: [
          {say: 'When the top is a multiple of the derivative of the bottom, the answer is a log.',
            do: [{title: 'When the answer is a log'}, {math: '\\int \\frac{k\\,f^{\\prime}(x)}{f(x)}\\,dx = k\\ln|f(x)| + C', id: 'rule'}]},
          {say: 'Six x over x squared plus four. The bottom differentiates to two x, and six x is three lots of that.',
            do: [{math: '\\int \\frac{6x}{x^2+4}\\,dx = 3\\int \\frac{2x}{x^2+4}\\,dx', id: 'e1'}]},
          {say: 'So the answer is three ln of x squared plus four, plus C.',
            do: [{math: '= 3\\ln(x^2+4) + C', id: 'e1a'}, {box: 'e1a'}]},
          {say: 'With factors underneath, split into partial fractions first. Each piece gives a log.',
            do: [{clear: 'board'}, {math: '\\int \\frac{3x+1}{(x+1)(x+2)}\\,dx', id: 'p'},
              {math: '= \\int \\left(\\frac{5}{x+2} - \\frac{2}{x+1}\\right)dx', id: 'p2', note: 'partial fractions'}]},
          {say: 'That’s five ln of x plus two, minus two ln of x plus one, plus C.',
            do: [{math: '= 5\\ln|x+2| - 2\\ln|x+1| + C', id: 'pa'}, {box: 'pa'}]},
          {say: 'Careful. One over x squared plus nine is not a log: there’s no two x on top.',
            do: [{clear: 'board'}, {math: '\\int \\frac{1}{x^2+9}\\,dx = \\ln(x^2+9) + C', id: 'w'}, {strike: 'w'},
              {text: 'Wrong: this differentiates to $\\frac{2x}{x^2+9}$, not $\\frac{1}{x^2+9}$.', tone: 'warn'}]},
          {say: 'It’s the inverse tan result.',
            do: [{math: '\\int \\frac{1}{x^2+9}\\,dx = \\tfrac{1}{3}\\tan^{-1}\\tfrac{x}{3} + C', id: 'ok'}]}
        ]
      },
      {
        chapter: 'Integration by parts',
        layout: 'split',
        figure: PARTS_FIG,
        beats: [
          {say: 'Integration by parts undoes the product rule. Picture a curve, and a rectangle u wide and v tall.',
            do: [{title: 'Integration by parts'},
              {draw: [{poly: CURVE, open: true, id: 'cv', color: 'white'}, {seg: [[0, 4], [4, 4]], color: 'muted', dashed: true},
                {seg: [[4, 0], [4, 4]], color: 'muted', dashed: true}, {point: [4, 4], color: 'yellow', label: '$(u, v)$', anchor: 'ne'}]}]},
          {say: 'The area under the curve is the integral of v d u. The area to its left is the integral of u d v.',
            do: [{draw: [{poly: UNDER, fill: true, color: 'blue', id: 'A1'}, {label: [3.0, 0.9], text: '$\\int v\\,du$'}]},
              {draw: [{poly: LEFT, fill: true, color: 'pink', id: 'A2'}, {label: [1.3, 2.7], text: '$\\int u\\,dv$'}]}]},
          {say: 'Together they fill the rectangle, u v. So the integral of u d v is u v minus the integral of v d u.',
            do: [{math: '\\int u\\,dv + \\int v\\,du = uv', id: 'sum'},
              {math: '\\int u\\frac{dv}{dx}\\,dx = uv - \\int v\\frac{du}{dx}\\,dx', id: 'parts'}, {box: 'parts'}]},
          {say: 'Try x cos two x. Take u equals x, which differentiates to one, and d v by d x equals cos two x.',
            do: [{clear: 'board'}, {math: '\\int x\\cos 2x\\,dx', id: 'q'}, {math: 'u = x, \\quad \\frac{dv}{dx} = \\cos 2x', id: 'uv'},
              {math: '\\frac{du}{dx} = 1, \\quad v = \\tfrac{1}{2}\\sin 2x', id: 'dv'}]},
          {say: 'So it’s x times a half sine two x, minus the integral of a half sine two x.',
            do: [{math: '= \\tfrac{1}{2}x\\sin 2x - \\int \\tfrac{1}{2}\\sin 2x\\,dx', id: 's1'}]},
          {say: 'That last integral is standard. Answer: a half x sine two x, plus a quarter cos two x, plus C.',
            do: [{math: '= \\tfrac{1}{2}x\\sin 2x + \\tfrac{1}{4}\\cos 2x + C', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. Use integration by parts to find the integral of x e to the x.',
            do: [{clear: 'board'}, {math: '\\int xe^{x}\\,dx', id: 'tq'}, {try: 'Find $\\int xe^{x}\\,dx$.', seconds: 8}]},
          {say: 'With u equals x, v is e to the x. So it’s x e to the x, minus e to the x, plus C.',
            do: [{answer: '$\\int xe^x\\,dx = xe^x - e^x + C$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.5, 9.7, -0.3, 1.6], axes: true, ticks: [1, 0.5]},
        beats: [
          {say: 'Exam style. Find the exact value of this blue area, using u equals two x plus one.',
            do: [{title: 'Exam-style: substitution'}, {math: '\\int_0^4 \\cblue{\\frac{x}{\\sqrt{2x+1}}}\\,dx, \\quad u = 2x + 1', id: 'q'},
              {draw: [{shade: {fn: 'x/sqrt(2x+1)', from: 0, to: 4}, id: 'sh1', color: 'blue'},
                {fn: 'x/sqrt(2x+1)', domain: [0, 4], id: 'f1', color: 'blue'}]}]},
          {say: 'Everything changes into u. Rearrange for x. d u by d x is two, so d x is a half d u.',
            do: [{math: 'x = \\tfrac{u-1}{2}, \\quad dx = \\tfrac{1}{2}\\,du', id: 'x'}]},
          {say: 'Change the limits too. When x is zero, u is one. When x is four, u is nine.',
            do: [{math: 'x = 0 \\Rightarrow u = 1, \\quad x = 4 \\Rightarrow u = 9', id: 'lim', note: 'new limits'}]},
          {say: 'Substitute, and tidy up: a quarter times the bracket, root u minus one over root u, from one to nine.',
            do: [{math: '= \\int_1^9 \\frac{u-1}{2\\sqrt{u}} \\times \\tfrac{1}{2}\\,du', id: 's1'},
              {math: '= \\int_1^9 \\cyellow{\\tfrac{1}{4}\\left(u^{\\frac{1}{2}} - u^{-\\frac{1}{2}}\\right)}du', id: 's2'}]},
          {say: 'Here’s the new area, plotted against u. Twice as wide and half as tall, so exactly the same size.',
            do: [{draw: [{shade: {fn: '(x-1)/(4sqrt(x))', from: 1, to: 9}, id: 'sh2', color: 'yellow'},
              {fn: '(x-1)/(4sqrt(x))', domain: [1, 9], id: 'f2', color: 'yellow'}]}, {highlight: 's2'}]},
          {say: 'Integrate the powers: two thirds u to the three halves, minus two root u.',
            do: [{fade: 'x'}, {fade: 'lim'}, {fade: 's1'},
              {math: '= \\tfrac{1}{4}\\left[\\tfrac{2}{3}u^{\\frac{3}{2}} - 2u^{\\frac{1}{2}}\\right]_1^9', id: 'int'}]},
          {say: 'At nine, the bracket is twelve. At one, it is minus four thirds. A quarter of the difference is ten thirds.',
            do: [{math: '= \\tfrac{1}{4}\\left(12 + \\tfrac{4}{3}\\right) = \\tfrac{10}{3}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Both areas are ten thirds, and you never had to go back to x.',
            do: [{draw: [{label: [3.15, 0.66], text: 'area $10/3$', color: 'white'}, {label: [7, 0.24], text: 'area $10/3$', color: 'white'}]},
              {text: 'Same area, and no need to go back to $x$.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: PARTS_FIG,
        beats: [
          {say: 'To recap. Look for a standard result first, dividing by a for a linear inside. Otherwise, rewrite with an identity or partial fractions.',
            do: [{title: 'Recap'}, {list: ['Standard result? Divide by $a$', 'Rewrite: identities, partial fractions', 'Top $= k \\times$ derivative of bottom: a log']},
              {draw: partsPicture()}]},
          {say: 'For a product, use parts, with a u that gets simpler. With a substitution, change everything into u, limits included.',
            do: [{list: ['Product: parts, with $u$ getting simpler', 'Substitution: change $dx$ and the limits']}]},
          {say: 'Always check by differentiating. Now try the practice questions.',
            do: [{text: 'Check: differentiate your answer.', tone: 'good'}]}
        ]
      }
    ]
  }
};
