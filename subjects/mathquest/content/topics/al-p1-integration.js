// 1.8 Integration (9709 Paper 1, section 1.8): integration as reverse differentiation; x^n and (ax + b)^n for
// rational n ≠ −1 with sums and constant multiples; finding C from a point; definite integrals, including simple
// improper ones; area under a curve, between a curve and a line or two curves (and to the y-axis); volumes of
// revolution about either axis, including rings. ln, e^x, trig integrals and substitution are Paper 3 (3.5).
import {tex, plain, simplify, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3). */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** A fraction that may be negative, bracketed when it is. */
const parFrac = (p, q) => (p < 0 ? `\\left(${tex.frac(p, q)}\\right)` : tex.frac(p, q));
/** (p/q)π for TeX and for the parser. */
const piTex = (p, q) => { const [a, b] = simplify(p, q); const n = a === 1 ? '' : tex.num(a); return b === 1 ? `${n}\\pi` : `\\frac{${n}\\pi}{${b}}`; };
const piPlain = (p, q) => { const [a, b] = simplify(p, q); return b === 1 ? `${a}pi` : `${a}pi/${b}`; };
/** Axes figure for a practice card. */
const grid = (view, items) => {
  const h = view[3] - view[2];
  return {view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, h > 22 ? 5 : h > 11 ? 2 : 1], items};
};
/** Factor (x − p) for TeX: 0 → x, 2 → (x - 2), −3 → (x + 3). */
const fac = p => (p === 0 ? 'x' : `(x ${p > 0 ? '-' : '+'} ${Math.abs(p)})`);
/** A ring (annulus) as one polygon: outer circle anticlockwise, inner clockwise, so the middle stays empty. */
function ring(R, r, n = 48) {
  const at = (rad, k) => [roundTo(rad * Math.cos(2 * Math.PI * k / n), 3), roundTo(rad * Math.sin(2 * Math.PI * k / n), 3)];
  const pts = [];
  for (let k = 0; k <= n; k++) pts.push(at(R, k));
  for (let k = n; k >= 0; k--) pts.push(at(r, k));
  return pts;
}
/** Region bounded by y = 6/x, the y-axis, y = 2 and y = 6. */
const HYP = [[0, 2], [3, 2]];
for (let x = 2.875; x >= 1; x -= 0.125) HYP.push([x, roundTo(6 / x, 3)]);
HYP.push([0, 6]);
/** The family y = (2x + 1)^{3/2}/3 + c used in the "finding C" scene. */
const FAM = '(2x+1)^1.5/3+c';

export default {
  id: 'al-p1-integration',
  title: '1.8 Integration',
  unit: 'al-p1',
  tier: 'pure1',
  requires: ['al-p1-differentiation'],
  syllabus: {'9709': ['1.8']},
  summary: 'Reverse differentiation, find the constant of integration, evaluate definite integrals, and use them for areas and volumes of revolution.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Differentiation tells you how fast something changes; integration runs it backwards, rebuilding a quantity from its rate of change. It also measures: engineers use it for the area of a curved plot of land or the volume of a turned bowl, where no simple shape formula fits.',
    sections: [
      {
        title: 'Integration reverses differentiation',
        body: [
          'Differentiating $x^3$ gives $3x^2$, so integrating $3x^2$ gives $x^3$. But $x^3 + 5$ and $x^3 - 2$ also differentiate to $3x^2$, because a constant differentiates to $0$. So an **indefinite integral** is a whole family of curves, the same shape shifted up or down: $\\int 3x^2\\,dx = x^3 + C$, where $C$ is the **constant of integration**.',
          'To undo "multiply by the power, then lower it by one", **add one to the power, then divide by the new power**. Integrate sums and differences term by term; constant multiples just come along: $\\int (6x^2 - 4x + 5)\\,dx = 2x^3 - 2x^2 + 5x + C$.',
          'Write every term as a power of $x$ first: $\\frac{4}{x^3} = 4x^{-3}$ and $\\sqrt{x} = x^{\\frac{1}{2}}$. Products and quotients are expanded or split first: $\\frac{2x^3 - 5}{x^2} = 2x - 5x^{-2}$.'
        ],
        formula: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)',
        tip: 'Check an integral by differentiating your answer: you should get back exactly what you started with. The rule fails for $n = -1$ (you would divide by $0$); that case belongs to Paper 3.'
      },
      {
        title: 'Linear brackets and finding $C$',
        body: [
          'For $(ax + b)^n$, raise the power as usual and also **divide by $a$**. Differentiating $(ax + b)^{n+1}$ brings out an extra factor $a$ (chain rule), and dividing by $a$ cancels it: $\\int (2x + 3)^4\\,dx = \\frac{(2x + 3)^5}{5 \\times 2} + C = \\frac{(2x + 3)^5}{10} + C$.',
          'This works for any rational power except $-1$, roots and reciprocals included: $\\int \\frac{1}{(2x + 3)^2}\\,dx = \\frac{(2x + 3)^{-1}}{2 \\times (-1)} + C = -\\frac{1}{2(2x + 3)} + C$. It only works when the inside is linear: expand $(x^2 + 1)^2$ before integrating.',
          'If you know one point on the curve, you can find $C$: integrate, substitute the point, and solve. For $\\frac{dy}{dx} = 2x + 1$ through $(1, -2)$: $y = x^2 + x + C$, so $-2 = 2 + C$ and $C = -4$.'
        ],
        formula: '\\int (ax+b)^n\\,dx = \\frac{(ax+b)^{n+1}}{a(n+1)} + C',
        tip: 'In a "find the equation of the curve" question, the final answer has a number in place of $C$.'
      },
      {
        title: 'Definite integrals and areas',
        body: [
          'A **definite integral** has limits: $\\int_a^b f(x)\\,dx = F(b) - F(a)$, where $F$ is any integral of $f$. There is no $C$: it would appear in both $F(b)$ and $F(a)$ and cancel.',
          'For a curve above the $x$-axis, $\\int_a^b y\\,dx$ is the **area** between the curve, the $x$-axis and the lines $x = a$ and $x = b$. Below the axis the integral is negative, so split at the roots and add the sizes. For area between a curve and the $y$-axis, use $\\int x\\,dy$ with $y$-limits.',
          'For the region between two graphs, find where they meet (these are the limits) and integrate **top minus bottom**. For $y = 6x - x^2$ and $y = x + 4$, which meet at $x = 1$ and $x = 4$: $\\int_1^4 (5x - x^2 - 4)\\,dx = \\frac{9}{2}$.',
          'An **improper** integral has an infinite limit, or an integrand undefined at a limit. Replace the awkward limit by a letter, integrate, then let the letter tend to that limit: $\\int_1^\\infty x^{-2}\\,dx = \\lim_{t \\to \\infty} \\left(1 - \\frac{1}{t}\\right) = 1$, and $\\int_0^1 x^{-\\frac{1}{2}}\\,dx = \\Big[2\\sqrt{x}\\Big]_0^1 = 2$.'
        ],
        formula: '\\int_a^b f(x)\\,dx = \\Big[F(x)\\Big]_a^b = F(b) - F(a)',
        tip: 'Sketch the region first: it shows which graph is on top and whether any part lies below the axis.'
      },
      {
        title: 'Volumes of revolution',
        body: [
          'Rotate a region through $360^\\circ$ about the $x$-axis and it sweeps out a solid. Cut it into thin slices: each is a disc of radius $y$ and thickness $\\delta x$, with volume about $\\pi y^2\\,\\delta x$. Adding the slices and letting $\\delta x \\to 0$ gives $V = \\pi\\int_a^b y^2\\,dx$.',
          'About the $y$-axis the slices are horizontal discs of radius $x$: make $x^2$ the subject and use $V = \\pi\\int_c^d x^2\\,dy$, with $y$-limits.',
          'If the region does not touch the axis (for example between $y = 9 - x^2$ and $y = 5$), each slice is a ring: $V = \\pi\\int (R^2 - r^2)\\,dx$, outer radius squared minus inner radius squared.'
        ],
        formula: 'V = \\pi\\int_a^b y^2\\,dx \\qquad V = \\pi\\int_c^d x^2\\,dy',
        tip: 'Square $y$ before you integrate. A cone check: rotating $y = 2x$ from $x = 0$ to $3$ gives $36\\pi$, the same as $\\frac{1}{3}\\pi r^2 h$ with $r = 6$ and $h = 3$.'
      }
    ],
    keyFacts: [
      {label: 'Power rule', tex: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C \\quad (n \\neq -1)'},
      {label: 'Linear bracket', tex: '\\int (ax+b)^n\\,dx = \\frac{(ax+b)^{n+1}}{a(n+1)} + C'},
      {label: 'Definite integral', tex: '\\int_a^b f(x)\\,dx = F(b) - F(a)'},
      {label: 'Area between two graphs', tex: 'A = \\int_a^b (y_{\\text{top}} - y_{\\text{bottom}})\\,dx'},
      {label: 'Volume of revolution about the $x$-axis', tex: 'V = \\pi\\int_a^b y^2\\,dx'},
      {label: 'Volume of revolution about the $y$-axis', tex: 'V = \\pi\\int_c^d x^2\\,dy'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Powers, fractions and roots',
      level: 1,
      question: 'Find $\\displaystyle\\int \\left(6x^2 + \\frac{4}{x^3} - 3\\sqrt{x}\\right)dx$.',
      steps: [
        {text: 'The power rule only works on powers of $x$, so rewrite the fraction and the root first.', tex: '6x^2 + 4x^{-3} - 3x^{\\frac{1}{2}}'},
        {text: 'For each term, add $1$ to the power and divide by the new power. For $6x^2$ the new power is $3$.', tex: '6x^2 \\to \\frac{6x^3}{3} = 2x^3'},
        {text: 'For $4x^{-3}$ the new power is $-3 + 1 = -2$, so divide by $-2$.', tex: '4x^{-3} \\to \\frac{4x^{-2}}{-2} = -2x^{-2}'},
        {text: 'For $-3x^{\\frac{1}{2}}$ the new power is $\\frac{3}{2}$; dividing by $\\frac{3}{2}$ is the same as multiplying by $\\frac{2}{3}$.', tex: '-3x^{\\frac{1}{2}} \\to -3 \\times \\frac{2}{3}x^{\\frac{3}{2}} = -2x^{\\frac{3}{2}}'},
        {text: 'Collect the terms and add $C$, because any constant would differentiate to $0$. Differentiating the answer gives back the original, which is a reliable check.', tex: '2x^3 - \\frac{2}{x^2} - 2x^{\\frac{3}{2}} + C'}
      ],
      answer: '$2x^3 - \\dfrac{2}{x^2} - 2x^{\\frac{3}{2}} + C$'
    },
    {
      title: 'Finding the equation of a curve',
      level: 2,
      question: 'A curve passes through the point $(4, 5)$ and $\\dfrac{dy}{dx} = \\sqrt{2x + 1}$. Find the equation of the curve.',
      steps: [
        {text: 'Write the root as a power, so the bracket rule applies.', tex: 'y = \\int (2x + 1)^{\\frac{1}{2}}\\,dx'},
        {text: 'Add $1$ to the power to get $\\frac{3}{2}$. Divide by the new power and by $2$, the coefficient of $x$, because differentiating the bracket would multiply by that $2$.', tex: 'y = \\frac{(2x + 1)^{\\frac{3}{2}}}{\\frac{3}{2} \\times 2} + C = \\frac{1}{3}(2x + 1)^{\\frac{3}{2}} + C'},
        {text: 'The curve passes through $(4, 5)$, so substitute $x = 4$ and $y = 5$. Here $2x + 1 = 9$ and $9^{\\frac{3}{2}} = 27$.', tex: '5 = \\frac{1}{3}(27) + C = 9 + C \\quad\\Rightarrow\\quad C = -4'},
        {text: 'Write the equation, then check the point: at $x = 4$, $\\frac{1}{3}(27) - 4 = 5$.', tex: 'y = \\frac{1}{3}(2x + 1)^{\\frac{3}{2}} - 4'}
      ],
      answer: '$y = \\frac{1}{3}(2x + 1)^{\\frac{3}{2}} - 4$'
    },
    {
      title: 'Exam-style: area and volume between a curve and a line',
      level: 3,
      question: 'The curve $y = 9 - x^2$ meets the line $y = 5$ at two points. (a) Find the area of the region enclosed by the curve and the line. (b) This region is rotated through $360^\\circ$ about the $x$-axis. Find the exact volume of the solid formed.',
      steps: [
        {text: 'The limits are where the graphs meet, so set them equal.', tex: '9 - x^2 = 5 \\quad\\Rightarrow\\quad x^2 = 4 \\quad\\Rightarrow\\quad x = \\pm 2'},
        {text: '(a) Between $x = -2$ and $x = 2$ the curve is above the line, so integrate curve minus line.', tex: '\\int_{-2}^{2} (4 - x^2)\\,dx = \\Big[4x - \\frac{x^3}{3}\\Big]_{-2}^{2} = \\frac{16}{3} - \\left(-\\frac{16}{3}\\right) = \\frac{32}{3}'},
        {text: '(b) The region does not touch the $x$-axis, so each slice is a ring with outer radius $9 - x^2$ and inner radius $5$. A ring has area $\\pi R^2 - \\pi r^2$.', tex: 'V = \\pi\\int_{-2}^{2} \\left[(9 - x^2)^2 - 5^2\\right]dx = \\pi\\int_{-2}^{2} (56 - 18x^2 + x^4)\\,dx'},
        {text: 'Expand before integrating: the bracket rule does not apply to $(9 - x^2)^2$, because the inside is not linear. The region is symmetrical, so double the integral from $0$ to $2$.', tex: '= 2\\pi\\Big[56x - 6x^3 + \\frac{x^5}{5}\\Big]_0^2 = 2\\pi\\left(112 - 48 + \\frac{32}{5}\\right) = \\frac{704\\pi}{5}'},
        {text: 'Sense check: the solid fits inside a cylinder of radius $9$ and length $4$, of volume $324\\pi$, and $\\frac{704}{5} \\approx 141$ is well below $324$.'}
      ],
      answer: '(a) $\\dfrac{32}{3}$ square units; (b) $\\dfrac{704\\pi}{5}$ cubic units'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$\\int (3x - 1)^4\\,dx = \\dfrac{(3x - 1)^5}{5} + C$: raising the power and dividing by it, but forgetting the $3$ inside the bracket.',
      right: '$\\int (3x - 1)^4\\,dx = \\dfrac{(3x - 1)^5}{5 \\times 3} + C = \\dfrac{(3x - 1)^5}{15} + C$',
      why: 'Differentiate the wrong answer: the chain rule gives $3(3x - 1)^4$, three times too big. So divide by the coefficient of $x$ as well. This only works for a linear inside: $(x^2 + 1)^4$ must be expanded first.'
    },
    {
      wrong: 'Finding the area between $y = x^2 - 2x$ and the $x$-axis from $x = 0$ to $x = 3$ as $\\int_0^3 (x^2 - 2x)\\,dx = 0$.',
      right: 'Split at the root $x = 2$: $\\int_0^2 (x^2 - 2x)\\,dx = -\\frac{4}{3}$ and $\\int_2^3 (x^2 - 2x)\\,dx = \\frac{4}{3}$, so the area is $\\frac{4}{3} + \\frac{4}{3} = \\frac{8}{3}$.',
      why: 'An integral counts area below the $x$-axis as negative, so parts above and below cancel. A real region has a positive area, so an answer of $0$ (or a negative area) is a warning sign: sketch the curve and split at the roots.'
    },
    {
      wrong: 'For a region between two graphs rotated about the $x$-axis, using $V = \\pi\\int (R - r)^2\\,dx$.',
      right: '$V = \\pi\\int (R^2 - r^2)\\,dx$, where $R$ is the outer radius and $r$ the inner radius.',
      why: 'Each slice is a ring: a disc of radius $R$ with a disc of radius $r$ removed, so its area is $\\pi R^2 - \\pi r^2$. Test with $R = 3$ and $r = 2$: the ring has area $5\\pi$, but $\\pi(3 - 2)^2 = \\pi$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int (6x^2 - 4x + 5)\\,dx$. Use $C$ for the constant of integration.',
      answer: {type: 'expr', value: '2x^3-2x^2+5x+C', vars: ['x', 'C']},
      hint: 'Integrate term by term: add $1$ to each power, then divide by the new power. The $5$ is $5x^0$.',
      solution: ['$6x^2 \\to \\frac{6x^3}{3} = 2x^3$, $\\ -4x \\to \\frac{-4x^2}{2} = -2x^2$, $\\ 5 \\to 5x$', '$\\int (6x^2 - 4x + 5)\\,dx = 2x^3 - 2x^2 + 5x + C$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int \\frac{8}{x^3}\\,dx$. Use $C$ for the constant of integration.',
      answer: {type: 'expr', value: '-4/x^2+C', vars: ['x', 'C']},
      hint: 'Write the fraction as a power of $x$ with a negative index first.',
      solution: ['$\\frac{8}{x^3} = 8x^{-3}$', 'The new power is $-2$: $\\frac{8x^{-2}}{-2} = -4x^{-2}$', '$\\int \\frac{8}{x^3}\\,dx = -\\frac{4}{x^2} + C$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int 6\\sqrt{x}\\,dx$. Use $C$ for the constant of integration.',
      answer: {type: 'expr', value: '4x^(3/2)+C', vars: ['x', 'C']},
      hint: 'Write $\\sqrt{x}$ as $x^{\\frac{1}{2}}$. Dividing by a fraction is multiplying by its reciprocal.',
      solution: ['$6\\sqrt{x} = 6x^{\\frac{1}{2}}$; the new power is $\\frac{3}{2}$.', '$\\frac{6x^{\\frac{3}{2}}}{\\frac{3}{2}} = 6 \\times \\frac{2}{3}x^{\\frac{3}{2}} = 4x^{\\frac{3}{2}}$', '$\\int 6\\sqrt{x}\\,dx = 4x^{\\frac{3}{2}} + C$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Find $\\displaystyle\\int (3x - 1)^4\\,dx$.',
      answer: {type: 'mcq', choices: ['$\\dfrac{(3x - 1)^5}{15} + C$', '$\\dfrac{(3x - 1)^5}{5} + C$', '$\\dfrac{3(3x - 1)^5}{5} + C$', '$12(3x - 1)^3 + C$'], correct: 0,
        why: {1: 'Differentiate it: the chain rule gives $3(3x - 1)^4$, three times too big. Divide by the $3$ as well.',
          2: 'Multiplying by the $3$ is what differentiation does. Integration undoes it, so divide by $3$.',
          3: 'That is the derivative of $(3x - 1)^4$, not its integral: the power went down instead of up.'}},
      hint: 'Raise the power, divide by the new power, and think about what the chain rule would do to the $3$ inside.',
      solution: ['Raise the power to $5$ and divide by $5$ and by $3$, the coefficient of $x$.', '$\\int (3x - 1)^4\\,dx = \\dfrac{(3x - 1)^5}{15} + C$', 'Check: $\\dfrac{d}{dx}\\left[\\dfrac{(3x - 1)^5}{15}\\right] = \\dfrac{5 \\times 3(3x - 1)^4}{15} = (3x - 1)^4$ $\\checkmark$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Evaluate $\\displaystyle\\int_1^3 (2x + 1)\\,dx$.',
      answer: {type: 'number', value: 10},
      hint: 'Integrate to get $x^2 + x$, then subtract its value at the bottom limit from its value at the top limit.',
      solution: ['$\\int_1^3 (2x + 1)\\,dx = \\Big[x^2 + x\\Big]_1^3$', '$= (9 + 3) - (1 + 1) = 12 - 2 = 10$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find $\\displaystyle\\int \\frac{1}{(2x + 3)^2}\\,dx$. Use $C$ for the constant of integration.',
      answer: {type: 'expr', value: '-1/(2(2x+3))+C', vars: ['x', 'C']},
      hint: 'Write it as $(2x + 3)^{-2}$. Raise the power, then divide by the new power and by the coefficient of $x$.',
      solution: ['$\\frac{1}{(2x + 3)^2} = (2x + 3)^{-2}$; the new power is $-1$.', '$\\int (2x + 3)^{-2}\\,dx = \\frac{(2x + 3)^{-1}}{2 \\times (-1)} + C$', '$= -\\frac{1}{2(2x + 3)} + C$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Find $\\displaystyle\\int \\frac{2x^3 - 5}{x^2}\\,dx$. Use $C$ for the constant of integration.',
      answer: {type: 'expr', value: 'x^2+5/x+C', vars: ['x', 'C']},
      hint: 'You cannot integrate the top and bottom separately. Divide each term on the top by $x^2$ first.',
      solution: ['$\\frac{2x^3 - 5}{x^2} = 2x - 5x^{-2}$', '$2x \\to x^2$ and $-5x^{-2} \\to \\frac{-5x^{-1}}{-1} = 5x^{-1}$', '$\\int \\frac{2x^3 - 5}{x^2}\\,dx = x^2 + \\frac{5}{x} + C$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'A curve passes through the point $(1, 4)$ and $\\dfrac{dy}{dx} = 4x - \\dfrac{3}{x^2}$. Find the equation of the curve.',
      answer: {type: 'expr', value: '2x^2+3/x-1', vars: ['x']},
      hint: 'Integrate (write $\\frac{3}{x^2}$ as $3x^{-2}$) and include $+ C$. Then substitute the point to find $C$.',
      solution: ['$y = \\int (4x - 3x^{-2})\\,dx = 2x^2 + 3x^{-1} + C$', 'At $(1, 4)$: $4 = 2 + 3 + C$, so $C = -1$.', '$y = 2x^2 + \\frac{3}{x} - 1$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The diagram shows the curve $y = 4x - x^2$. Find the area of the region enclosed by the curve and the $x$-axis. Give your answer as an exact fraction.',
      figure: grid([-1, 5, -1, 5], [{fn: '4x-x^2', domain: [-0.4, 4.4], color: 'blue', label: '$y = 4x - x^2$'}, {shade: {fn: '4x-x^2', from: 0, to: 4}, color: 'green'}]),
      answer: {type: 'number', value: 32 / 3, exact: '32/3'},
      hint: 'The limits are where the curve crosses the $x$-axis: solve $x(4 - x) = 0$.',
      solution: ['The curve meets the $x$-axis at $x = 0$ and $x = 4$.', '$\\int_0^4 (4x - x^2)\\,dx = \\Big[2x^2 - \\frac{x^3}{3}\\Big]_0^4 = 32 - \\frac{64}{3}$', '$= \\frac{32}{3}$ square units']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The diagram shows the curve $y = x^2 - 2x$ for $0 \\le x \\le 3$. Find the total area of the shaded regions between the curve and the $x$-axis. Give your answer as an exact fraction.',
      figure: grid([-1, 4, -2, 4], [{fn: 'x^2-2x', domain: [-0.5, 3.3], color: 'blue', label: '$y = x^2 - 2x$'}, {shade: {fn: 'x^2-2x', from: 0, to: 3}, color: 'green'}]),
      answer: {type: 'number', value: 8 / 3, exact: '8/3'},
      hint: 'Part of the region is below the $x$-axis. Find where the curve crosses the axis and integrate each part separately.',
      solution: ['The curve crosses the axis at $x = 2$. Use $\\int (x^2 - 2x)\\,dx = \\frac{x^3}{3} - x^2$ on each part:', '$\\int_0^2 = \\frac{8}{3} - 4 = -\\frac{4}{3}$ (below the axis) and $\\int_2^3 = (9 - 9) - \\left(-\\frac{4}{3}\\right) = \\frac{4}{3}$', 'Total area $= \\frac{4}{3} + \\frac{4}{3} = \\frac{8}{3}$. (Integrating from $0$ to $3$ in one go gives $0$.)']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Evaluate the improper integral $\\displaystyle\\int_1^\\infty \\frac{3}{x^2}\\,dx$.',
      answer: {type: 'number', value: 3},
      hint: 'Replace $\\infty$ by a letter $t$, integrate, then think about what happens as $t$ grows without limit.',
      solution: ['$\\int_1^t 3x^{-2}\\,dx = \\Big[-\\frac{3}{x}\\Big]_1^t = -\\frac{3}{t} + 3$', 'As $t \\to \\infty$, $\\frac{3}{t} \\to 0$.', 'So $\\int_1^\\infty \\frac{3}{x^2}\\,dx = 3$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The region bounded by the line $y = 2x$, the $x$-axis and the line $x = 3$ is rotated through $360^\\circ$ about the $x$-axis. Find the exact volume of the solid formed.',
      figure: grid([-1, 4, -1, 7], [{fn: '2x', domain: [-0.3, 3.4], color: 'blue', label: '$y = 2x$'}, {shade: {fn: '2x', from: 0, to: 3}, color: 'green'}, {seg: [[3, 0], [3, 6]], color: 'muted', dashed: true, label: '$x = 3$', anchor: 'e'}]),
      answer: {type: 'expr', value: '36pi', vars: []},
      hint: 'Use $V = \\pi\\int y^2\\,dx$. Square $y = 2x$ before you integrate.',
      solution: ['$V = \\pi\\int_0^3 (2x)^2\\,dx = \\pi\\int_0^3 4x^2\\,dx$', '$= \\pi\\Big[\\frac{4x^3}{3}\\Big]_0^3 = \\pi \\times 36 = 36\\pi$', 'Check: the solid is a cone of radius $6$ and height $3$: $\\frac{1}{3}\\pi \\times 36 \\times 3 = 36\\pi$ $\\checkmark$']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The diagram shows the curve $y = 6x - x^2$ and the line $y = x + 4$. Find the area of the region enclosed by the curve and the line.',
      figure: grid([-1, 7, -1, 11], [{fn: '6x-x^2', domain: [-0.15, 6.15], color: 'blue', label: '$y = 6x - x^2$'}, {fn: 'x+4', domain: [-1, 7], color: 'orange', label: '$y = x + 4$'}, {shade: {fn: '6x-x^2', to2: 'x+4', from: 1, to: 4}, color: 'green'}]),
      answer: {type: 'number', value: 4.5, exact: '9/2'},
      hint: 'Find the $x$-coordinates where the graphs meet; they are the limits. Then integrate (curve minus line).',
      solution: ['$6x - x^2 = x + 4 \\Rightarrow x^2 - 5x + 4 = 0 \\Rightarrow (x - 1)(x - 4) = 0$, so $x = 1$ or $4$.', 'The curve is on top: $A = \\int_1^4 (5x - x^2 - 4)\\,dx = \\Big[\\frac{5x^2}{2} - \\frac{x^3}{3} - 4x\\Big]_1^4$', '$= \\frac{8}{3} - \\left(-\\frac{11}{6}\\right) = \\frac{9}{2}$ square units']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'A curve is such that $\\dfrac{dy}{dx} = kx - 6$, where $k$ is a constant. The curve has a stationary point at $(2, -1)$. Find the equation of the curve.',
      answer: {type: 'expr', value: '3x^2/2-6x+5', vars: ['x']},
      hint: 'At a stationary point the gradient is $0$: that gives $k$. Then integrate and use the point to find $C$.',
      solution: ['Stationary at $x = 2$: $2k - 6 = 0$, so $k = 3$.', '$y = \\int (3x - 6)\\,dx = \\frac{3}{2}x^2 - 6x + C$', 'At $(2, -1)$: $-1 = 6 - 12 + C$, so $C = 5$ and $y = \\frac{3}{2}x^2 - 6x + 5$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The region bounded by the curve $y = \\dfrac{6}{x}$, the $y$-axis and the lines $y = 2$ and $y = 6$ is rotated through $360^\\circ$ about the $y$-axis. Find the exact volume of the solid formed.',
      figure: grid([-1, 5, -1, 8], [{poly: HYP, color: 'green', fill: true}, {fn: '6/x', domain: [0.8, 5], color: 'blue', label: '$y = \\frac{6}{x}$'},
        {fn: '2', color: 'orange', label: '$y = 2$', labelAt: 4.2}, {fn: '6', color: 'orange', label: '$y = 6$', labelAt: 4.2}]),
      answer: {type: 'expr', value: '12pi', vars: []},
      hint: 'About the $y$-axis, use $V = \\pi\\int x^2\\,dy$ with $y$-limits. Make $x$ the subject of $y = \\frac{6}{x}$ first.',
      solution: ['$x = \\frac{6}{y}$, so $x^2 = \\frac{36}{y^2} = 36y^{-2}$.', '$V = \\pi\\int_2^6 36y^{-2}\\,dy = \\pi\\Big[-\\frac{36}{y}\\Big]_2^6$', '$= \\pi(-6 + 18) = 12\\pi$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The region between the line $y = x + 2$ and the line $y = 2$, for $0 \\le x \\le 2$, is rotated through $360^\\circ$ about the $x$-axis. Find the exact volume of the solid formed.',
      figure: grid([-1, 3, -1, 5], [{shade: {fn: 'x+2', to2: '2', from: 0, to: 2}, color: 'green'}, {fn: 'x+2', domain: [-1, 3], color: 'blue', label: '$y = x + 2$'},
        {fn: '2', color: 'orange', label: '$y = 2$', labelAt: 2.6}, {seg: [[2, 0], [2, 4]], color: 'muted', dashed: true}]),
      answer: {type: 'mcq', choices: ['$\\dfrac{32\\pi}{3}$', '$\\dfrac{8\\pi}{3}$', '$\\dfrac{56\\pi}{3}$', '$\\dfrac{44\\pi}{3}$'], correct: 0,
        why: {1: 'That is $\\pi\\int_0^2 (R - r)^2\\,dx = \\pi\\int_0^2 x^2\\,dx$. A ring has area $\\pi R^2 - \\pi r^2$, not $\\pi(R - r)^2$.',
          2: 'That is the solid with no hole, $\\pi\\int_0^2 (x + 2)^2\\,dx$. The region stops at $y = 2$, so take away the inner cylinder of radius $2$.',
          3: 'You took away $2$ instead of $2^2 = 4$: the inner radius must be squared too.'}},
      hint: 'The region does not touch the $x$-axis, so each slice is a ring. What are its outer and inner radii?',
      solution: ['Outer radius $R = x + 2$, inner radius $r = 2$: $V = \\pi\\int_0^2 \\left[(x + 2)^2 - 2^2\\right]dx$', '$= \\pi\\int_0^2 (x^2 + 4x)\\,dx = \\pi\\Big[\\frac{x^3}{3} + 2x^2\\Big]_0^2$', '$= \\pi\\left(\\frac{8}{3} + 8\\right) = \\frac{32\\pi}{3}$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'Evaluate the improper integral $\\displaystyle\\int_1^\\infty \\frac{6}{(2x + 1)^2}\\,dx$.',
      answer: {type: 'number', value: 1},
      hint: 'Integrate $6(2x + 1)^{-2}$ with the bracket rule, then replace $\\infty$ by $t$ and let $t \\to \\infty$.',
      solution: ['$\\int 6(2x + 1)^{-2}\\,dx = \\frac{6(2x + 1)^{-1}}{2 \\times (-1)} = -\\frac{3}{2x + 1}$', '$\\Big[-\\frac{3}{2x + 1}\\Big]_1^t = -\\frac{3}{2t + 1} + \\frac{3}{3}$', 'As $t \\to \\infty$, $\\frac{3}{2t + 1} \\to 0$, so the integral equals $1$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Integrate a polynomial term by term (clean coefficients)
      id: 'g-poly', level: 1,
      make(r) {
        const v = r.pick(['x', 'x', 'x', 't']);
        const powers = r.shuffle([3, 2, 1, 0]).slice(0, r.int(2, 3)).sort((m, n) => n - m);
        const ks = powers.map(() => r.nonzero(-4, 5));
        const as = powers.map((n, i) => ks[i] * (n + 1));
        const integ = powers.map((n, i) => tex.term(as[i], v, n, i === 0)).join('');
        const res = powers.map((n, i) => tex.term(ks[i], v, n + 1, i === 0)).join('');
        const resP = powers.map((n, i) => plain.term(ks[i], v, n + 1, i === 0)).join('');
        const step = powers.map((n, i) => (n === 0 ? `$${tex.num(as[i])} \\to ${tex.term(as[i], v, 1)}$`
          : `$${tex.term(as[i], v, n)} \\to \\frac{${tex.num(as[i])}${v}^{${n + 1}}}{${n + 1}} = ${tex.term(ks[i], v, n + 1)}$`)).join(', ');
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Find $\\displaystyle\\int (${integ})\\,d${v}$. Use $C$ for the constant of integration.`
            : `Integrate $${integ}$ with respect to $${v}$. Use $C$ for the constant of integration.`,
          answer: {type: 'expr', value: `${resP}+C`, vars: [v, 'C']},
          hint: 'Integrate term by term: add $1$ to each power, divide by the new power, and finish with the constant $C$.',
          solution: [step, `$\\int (${integ})\\,d${v} = ${res} + C$`, `Check: differentiating $${res}$ gives back $${integ}$.`]
        };
      }
    },
    {
      // Evaluate a definite integral of a polynomial (whole-number answer)
      id: 'g-definite', level: 1,
      make(r) {
        const k2 = r.int(-1, 2), k0 = r.nonzero(-5, 5);
        let k1 = r.int(-3, 3);
        if (!k2 && !k1) k1 = 2;
        const F = x => k2 * x ** 3 + k1 * x * x + k0 * x;
        const p = r.int(-2, 2);
        let q = p + r.int(1, 3);
        while (F(q) === F(p)) q++;
        const integ = tex.poly([3 * k2, 2 * k1, k0]), Ft = tex.poly([k2, k1, k0, 0]), val = F(q) - F(p);
        return {
          level: 1, calc: false,
          prompt: `${r.chance(0.5) ? 'Evaluate' : 'Find the value of'} $\\displaystyle\\int_{${p}}^{${q}} (${integ})\\,dx$.`,
          answer: {type: 'number', value: val},
          hint: 'Integrate (no constant $C$ is needed), then subtract the value at the bottom limit from the value at the top limit.',
          solution: [`$\\int_{${p}}^{${q}} (${integ})\\,dx = \\Big[${Ft}\\Big]_{${p}}^{${q}}$`,
            `At $x = ${q}$: $${tex.num(F(q))}$. At $x = ${p}$: $${tex.num(F(p))}$.`, `$${tex.num(F(q))} - ${par(F(p))} = ${tex.num(val)}$`]
        };
      }
    },
    {
      // ∫ k(ax + b)^n dx for rational n ≠ −1: powers, roots and reciprocals of a linear bracket
      id: 'g-bracket', level: 2,
      make(r) {
        const [p, q] = r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2], [3, 2]]);
        const a = r.pick([2, 3, 4, 5, -2, -3]);
        let b = a < 0 ? r.int(1, 9) : r.nonzero(-5, 7);
        if (b % a === 0) b = b === -1 ? 1 : b + 1;      // keep the bracket free of a common factor, e.g. not (2x + 2)
        const k = r.pick([1, 1, 2, 3, 4, 6]);
        const inT = a < 0 ? `${b} - ${tex.coef(-a, 'x', true)}` : `${tex.coef(a, 'x', true)} ${b < 0 ? '-' : '+'} ${Math.abs(b)}`;
        const kk = k === 1 ? '' : tex.num(k);
        // the bracket to a power P/Q (Q = 1 or 2, P > 0)
        const pw = (P, Q) => (Q === 1 ? (P === 1 ? `(${inT})` : `(${inT})^{${P}}`) : P === 1 ? `\\sqrt{${inT}}` : `(${inT})^{\\frac{${P}}{2}}`);
        const integ = p > 0 ? `${kk}${pw(p, q)}` : `\\frac{${k}}{${pw(-p, q)}}`;
        const nT = tex.frac(p, q), N = p + q, NT = tex.frac(N, q);
        const [cn, cd] = simplify(k * q, a * N);
        const sg = cn < 0 ? '-' : '', ca = Math.abs(cn);
        const res = N > 0 ? `${sg}${cd === 1 ? (ca === 1 ? '' : ca) : `\\frac{${ca}}{${cd}}`}${pw(N, q)}`
          : `${sg}\\frac{${ca}}{${cd === 1 ? (N === -1 ? inT : pw(-N, q)) : `${cd}${N === -1 ? `(${inT})` : pw(-N, q)}`}}`;
        const den = `${par(a)} \\times ${N < 0 ? `(${NT})` : NT}`;
        return {
          level: 2, calc: false,
          prompt: `Find $\\displaystyle\\int ${integ}\\,dx$. Use $C$ for the constant of integration.`,
          answer: {type: 'expr', value: `(${cn}/${cd})*(${plain.poly([a, b])})^(${q === 1 ? N : `${N}/${q}`})+C`, vars: ['x', 'C']},
          hint: p > 0 && q === 1 ? 'Raise the power by $1$, then divide by the new power and by the coefficient of $x$ inside the bracket.'
            : 'Write it as a power of the bracket first. Then raise the power by $1$, and divide by the new power and by the coefficient of $x$.',
          solution: [`${p > 0 && !(q === 2 && p === 1) ? '' : `As a power: $${integ} = ${kk}(${inT})^{${nT}}$. `}The new power is $${nT} + 1 = ${NT}$.`,
            `Divide by $${NT}$ and by $${par(a)}$, the coefficient of $x$: $\\dfrac{${kk}(${inT})^{${NT}}}{${den}} + C$`,
            `$= ${res} + C$`]
        };
      }
    },
    {
      // Equation of a curve from dy/dx and a point (find C)
      id: 'g-curve', level: 2,
      make(r) {
        const recip = r.chance(0.5);
        const k3 = recip ? 0 : r.int(-1, 1), k2 = r.nonzero(-3, 3), k1 = r.int(-4, 4);
        const kr = recip ? r.pick([2, 4, 6, -2, -4, -6]) : 0;
        const x0 = recip ? r.pick([1, 2, -1, -2]) : r.pick([-2, -1, 1, 2, 3]);
        const c = r.nonzero(-6, 6);
        const F = x => k3 * x ** 3 + k2 * x * x + k1 * x + (kr ? kr / x : 0);
        const y0 = F(x0) + c;
        const dT = `${tex.poly([3 * k3, 2 * k2, k1])}${kr ? ` ${kr > 0 ? '-' : '+'} \\frac{${Math.abs(kr)}}{x^{2}}` : ''}`;
        const FT = `${tex.poly([k3, k2, k1, 0])}${kr ? ` ${kr > 0 ? '+' : '-'} \\frac{${Math.abs(kr)}}{x}` : ''}`;
        const FP = `${plain.poly([k3, k2, k1, 0])}${kr ? `${kr > 0 ? '+' : ''}${kr}/x` : ''}${c ? `${c > 0 ? '+' : ''}${c}` : ''}`;
        const pt = `(${tex.num(x0)}, ${tex.num(y0)})`;
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `A curve passes through the point $${pt}$ and $\\dfrac{dy}{dx} = ${dT}$. Find the equation of the curve.`
            : `A curve is such that $\\dfrac{dy}{dx} = ${dT}$, and the point $${pt}$ lies on the curve. Find the equation of the curve.`,
          answer: {type: 'expr', value: FP, vars: ['x']},
          hint: kr ? 'Write $\\frac{a}{x^2}$ as $ax^{-2}$ and integrate, including the constant $C$. Then substitute the point to find $C$.'
            : 'Integrate, including the constant $C$. Then substitute the point to find $C$.',
          solution: [`$y = \\int \\left(${dT}\\right)dx = ${FT} + C$`,
            `At $${pt}$: $${tex.num(y0)} = ${tex.num(F(x0))} + C$, so $C = ${tex.num(c)}$.`,
            `$y = ${FT}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}$`]
        };
      }
    },
    {
      // Simple improper integrals: an infinite upper limit, or 1/√x at x = 0
      id: 'g-improper', level: 2,
      make(r) {
        const kind = r.pick(['inf2', 'inf3', 'zero']);
        if (kind === 'zero') {
          const s = r.int(1, 5), b = s * s, k = r.int(1, 6);
          return {
            level: 2, calc: false,
            prompt: `Evaluate the improper integral $\\displaystyle\\int_0^{${b}} \\frac{${k}}{\\sqrt{x}}\\,dx$.`,
            answer: {type: 'number', value: 2 * k * s},
            hint: 'The integrand has no value at $x = 0$. Write it as a power of $x$, integrate, and see whether the result has a value at $0$.',
            solution: [`$\\frac{${k}}{\\sqrt{x}} = ${k === 1 ? '' : k}x^{-\\frac{1}{2}}$, which integrates to $${2 * k}x^{\\frac{1}{2}} = ${2 * k}\\sqrt{x}$.`,
              `$${2 * k}\\sqrt{x} \\to 0$ as $x \\to 0$, so the integral exists: $\\Big[${2 * k}\\sqrt{x}\\Big]_0^{${b}} = ${2 * k} \\times ${s} - 0$`, `$= ${2 * k * s}$`]
          };
        }
        const m = kind === 'inf2' ? 2 : 3, L = r.pick([1, 1, 2, 3]), k = r.int(1, 8);
        const vn = k, vd = (m - 1) * L ** (m - 1);
        const anti = m === 2 ? `-\\frac{${k}}{x}` : `-\\frac{${simplify(k, 2)[0]}}{${simplify(k, 2)[1] === 1 ? '' : 2}x^{2}}`;
        const atT = m === 2 ? `\\frac{${k}}{t}` : `\\frac{${k}}{2t^{2}}`;
        return {
          level: 2, calc: false,
          prompt: `Evaluate the improper integral $\\displaystyle\\int_{${L}}^{\\infty} \\frac{${k}}{x^{${m}}}\\,dx$.`,
          answer: {type: 'number', value: vn / vd, exact: plain.frac(vn, vd)},
          hint: 'Replace $\\infty$ by a letter $t$ and integrate as usual. Then let $t \\to \\infty$.',
          solution: [`$\\int ${k === 1 ? '' : k}x^{-${m}}\\,dx = ${anti}$`,
            `$\\Big[${anti}\\Big]_{${L}}^{t} = -${atT} + ${tex.frac(vn, vd)}$`,
            `As $t \\to \\infty$, $${atT} \\to 0$, so the integral equals $${tex.frac(vn, vd)}$.`]
        };
      }
    },
    {
      // Area enclosed by a parabola and the x-axis, a horizontal line or a sloping line
      id: 'g-area', level: 3,
      make(r) {
        const p = r.int(-2, 2), w = r.int(2, 5), q = p + w;
        const kind = r.pick(['axis', 'line', 'line', 'flat']);
        const m = kind === 'line' ? r.pick([-1, 1, 2]) : 0;
        const d = kind === 'axis' ? 0 : kind === 'flat' ? r.nonzero(-2, 4) : r.int(-2, 3);
        const B = p + q + m, D = d - p * q;           // curve = line + (x − p)(q − x)
        const curve = tex.poly([-1, B, D]), line = tex.poly([m, d]);
        const cf = x => -x * x + B * x + D, lf = x => m * x + d;
        const Gn = x => -2 * x ** 3 + 3 * (p + q) * x * x - 6 * p * q * x;  // 6 × antiderivative of (x − p)(q − x)
        const [ha, hb] = simplify(p + q, 2);
        const G = `-\\frac{x^{3}}{3}${p + q ? (hb === 1 ? tex.term(ha, 'x', 2, false) : ` ${ha < 0 ? '-' : '+'} \\frac{${Math.abs(ha)}}{2}x^{2}`) : ''}${p * q ? tex.term(-p * q, 'x', 1, false) : ''}`;
        const factors = q === 0 ? `x${fac(p)}` : `${fac(p)}${fac(q)}`;
        const x0 = Math.min(p, 0) - 1, x1 = Math.max(q, 0) + 1;
        const ys = [0, cf(B / 2), lf(x0), lf(x1), cf(p), cf(q)];
        const view = [x0, x1, Math.floor(Math.min(...ys)) - 1, Math.ceil(Math.max(...ys)) + 1];
        const other = kind === 'axis' ? 'the $x$-axis' : `the line $y = ${line}$`;
        return {
          level: 3, calc: false,
          prompt: `The diagram shows the curve $y = ${curve}$ and ${other}. Find the area of the region enclosed by them.`,
          figure: grid(view, [{shade: {fn: plain.poly([-1, B, D]), to2: plain.poly([m, d]), from: p, to: q}, color: 'green'},
            // unlabelled: the prompt names both graphs, and the curve and the straight line cannot be confused
            {fn: plain.poly([-1, B, D]), color: 'blue'}, ...(kind === 'axis' ? [] : [{fn: plain.poly([m, d]), color: 'orange'}])]),
          answer: {type: 'number', value: w ** 3 / 6, exact: plain.frac(w ** 3, 6)},
          hint: 'The limits are the $x$-coordinates where the graphs meet. Then integrate (top minus bottom) between them.',
          solution: [`They meet where $${curve} = ${kind === 'axis' ? '0' : line}$, i.e. $${tex.poly([1, -(p + q), p * q])} = 0$, so $${factors} = 0$: $x = ${p}$ or $x = ${q}$.`,
            `The curve is on top between them: $A = \\int_{${p}}^{${q}} (${tex.poly([-1, p + q, -p * q])})\\,dx$`,
            `$= \\Big[${G}\\Big]_{${p}}^{${q}}$. At $x = ${q}$: $${tex.frac(Gn(q), 6)}$. At $x = ${p}$: $${tex.frac(Gn(p), 6)}$.`,
            Gn(p) ? `$A = ${tex.frac(Gn(q), 6)} - ${parFrac(Gn(p), 6)} = ${tex.frac(w ** 3, 6)}$ square units` : `$A = ${tex.frac(w ** 3, 6)}$ square units`]
        };
      }
    },
    {
      // Exact volumes of revolution about the x-axis or the y-axis
      id: 'g-volume', level: 3,
      make(r) {
        const kind = r.pick(['cone', 'shift', 'ypar', 'yrec']);
        const rot = ax => `is rotated through $360^\\circ$ about the $${ax}$-axis. Find the exact volume of the solid formed.`;
        const xHint = 'Rotating about the $x$-axis: $V = \\pi\\int y^2\\,dx$. Square $y$ first, then integrate between the $x$-limits.';
        const yHint = 'Rotating about the $y$-axis: write $x^2$ in terms of $y$, then use $V = \\pi\\int x^2\\,dy$ between the $y$-limits.';
        let prompt, hint, solution, num, den;
        if (kind === 'cone') {
          const k = r.pick([1, 2, 3]), h = r.pick([2, 3, 4, 6]), kk = k * k === 1 ? '' : k * k;
          [num, den] = [k * k * h ** 3, 3];
          prompt = `The region bounded by the line $y = ${k === 1 ? '' : k}x$, the $x$-axis and the line $x = ${h}$ ${rot('x')}`;
          hint = xHint;
          solution = [`$V = \\pi\\int_0^{${h}} ${k === 1 ? 'x^2' : `(${k}x)^2`}\\,dx = \\pi\\Big[\\frac{${kk}x^3}{3}\\Big]_0^{${h}} = ${piTex(num, den)}$`,
            `Check with the cone formula, radius $${k * h}$ and height $${h}$: $\\frac{1}{3}\\pi \\times ${(k * h) ** 2} \\times ${h} = ${piTex(num, den)}$ $\\checkmark$`];
        } else if (kind === 'shift') {
          const c = r.int(1, 3), h = r.int(1, 3);
          [num, den] = [(h + c) ** 3 - c ** 3, 3];
          prompt = `The region bounded by the line $y = x + ${c}$, the $x$-axis, the $y$-axis and the line $x = ${h}$ ${rot('x')}`;
          hint = xHint;
          solution = [`$V = \\pi\\int_0^{${h}} (x + ${c})^2\\,dx = \\pi\\Big[\\frac{(x + ${c})^3}{3}\\Big]_0^{${h}}$`,
            `$= \\pi\\left(\\frac{${(h + c) ** 3}}{3} - \\frac{${c ** 3}}{3}\\right) = ${piTex(num, den)}$`];
        } else if (kind === 'ypar') {
          const c = r.int(0, 3), a = c + r.int(1, 2), b = a + r.int(1, 4);
          [num, den] = [(b - c) ** 2 - (a - c) ** 2, 2];
          const yc = c ? `y - ${c}` : 'y', Y = `\\frac{y^2}{2}${c ? tex.term(-c, 'y', 1, false) : ''}`;
          const lo = a * a - 2 * c * a;
          prompt = `The region bounded by the curve $y = x^2${c ? ` + ${c}` : ''}$ for $x \\ge 0$, the $y$-axis and the lines $y = ${a}$ and $y = ${b}$ ${rot('y')}`;
          hint = yHint;
          solution = [`From the curve, $x^2 = ${yc}$.`, `$V = \\pi\\int_{${a}}^{${b}} ${c ? `(${yc})` : 'y'}\\,dy = \\pi\\Big[${Y}\\Big]_{${a}}^{${b}}$`,
            lo ? `$= \\pi\\left(${tex.frac(b * b - 2 * c * b, 2)} - ${parFrac(lo, 2)}\\right) = ${piTex(num, den)}$`
              : `At $y = ${a}$, $${Y}$ is $0$, so $V = \\pi \\times ${tex.frac(b * b - 2 * c * b, 2)} = ${piTex(num, den)}$`];
        } else {
          const k = r.pick([2, 3, 4, 6]), [a, b] = r.pick([[1, 2], [1, 3], [2, 4], [2, 3], [1, 4], [3, 6]]), K = k * k;
          [num, den] = [K * (b - a), a * b];
          prompt = `The region bounded by the curve $y = \\frac{${k}}{x}$, the $y$-axis and the lines $y = ${a}$ and $y = ${b}$ ${rot('y')}`;
          hint = yHint;
          solution = [`From the curve, $x = \\frac{${k}}{y}$, so $x^2 = \\frac{${K}}{y^2} = ${K}y^{-2}$.`,
            `$V = \\pi\\int_{${a}}^{${b}} ${K}y^{-2}\\,dy = \\pi\\Big[-\\frac{${K}}{y}\\Big]_{${a}}^{${b}}$`,
            `$= \\pi\\left(${tex.frac(K, a)} - ${tex.frac(K, b)}\\right) = ${piTex(num, den)}$`];
        }
        return {level: 3, calc: false, prompt, answer: {type: 'expr', value: piPlain(num, den), vars: []}, hint, solution};
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running pictures: y = 4x − x² (area 32/3 from 0 to 4); the family (2x + 1)^{3/2}/3 + C through (4, 5);
  // y = 6x − x² with y = x + 4 (area 9/2); y = √x spun about the x-axis (8π). Curves blue, regions green,
  // key points pink, lines orange.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-0.7, 4.7, -0.7, 4.7], axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Differentiation turns a curve into its gradient. Integration goes backwards.',
            do: [{title: 'Integration'}, {draw: {fn: '4x-x^2', domain: [-0.15, 4.15], color: 'blue', label: '$y = 4x - x^2$'}},
              {math: 'y = 4x - x^2', id: 'y'}, {math: '\\frac{dy}{dx} = 4 - 2x', id: 'd', note: 'integration goes back'}]},
          {say: 'How big is the area under this curve, from zero to four? Its top is curved, so no shape formula fits.',
            do: [{draw: {shade: {fn: '4x-x^2', from: 0, to: 4}, color: 'green', label: '$?$'}}, {text: 'Area under the curve?', tone: 'accent'}]},
          {say: 'Integration finds such areas exactly, and volumes of solids made by spinning curves.',
            do: [{list: ['Reverse differentiation, plus $C$', 'Definite integrals give areas', 'Spin a region to get a volume']}]}
        ]
      },
      {
        chapter: 'Reverse the power rule',
        layout: 'split',
        figure: {view: [-2.4, 2.4, -2.8, 5.4], axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'x squared differentiates to two x, so two x integrates back to x squared.',
            do: [{title: 'Reverse the power rule'}, {math: '\\frac{d}{dx}\\left(x^2\\right) = 2x', id: 'd'}, {math: '\\int 2x\\,dx = x^2', id: 'int'},
              {draw: {fn: 'x^2', color: 'blue'}}]},
          {say: 'But x squared plus two, or minus two, has the same gradient everywhere. Constants differentiate to zero.',
            do: [{draw: [{fn: 'x^2+2', color: 'green'}, {fn: 'x^2-2', color: 'orange'}]},
              {draw: [{seg: [[-1.6, 4.2], [-0.4, 1.8]], color: 'yellow'}, {seg: [[-1.6, 2.2], [-0.4, -0.2]], color: 'yellow'}, {seg: [[-1.6, 0.2], [-0.4, -2.2]], color: 'yellow'}]},
              {math: '\\cgreen{x^2 + 2},\\ \\cblue{x^2},\\ \\corange{x^2 - 2}', id: 'fam', note: 'all give $2x$'}]},
          {say: 'So we add C, the constant of integration: a whole family of curves.',
            do: [{replace: 'int', math: '\\int 2x\\,dx = x^2 + C'}, {box: 'int'}, {text: '$C$: the constant of integration', tone: 'accent'}]},
          {say: 'The rule: add one to the power, then divide by the new power. Never for minus one: that would divide by zero.',
            do: [{math: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C', id: 'rule', note: '$n \\neq -1$'}, {box: 'rule'}]}
        ]
      },
      {
        chapter: 'Powers and brackets',
        layout: 'board',
        beats: [
          {say: 'Integrate six x squared plus four over x cubed. First, write each term as a power of x.',
            do: [{title: 'Powers first, then the rule'}, {math: '\\int \\left(6x^2 + \\frac{4}{x^3}\\right)dx', id: 'q'},
              {math: '= \\int \\left(6x^2 + 4x^{-3}\\right)dx', id: 'q2', note: 'powers of $x$'}]},
          {say: 'Six x squared: the power rises to three, so divide by three. Two x cubed.',
            do: [{math: '6x^2 \\to \\frac{6x^3}{3} = 2x^3', id: 's1'}]},
          {say: 'Four x to the minus three: the power rises to minus two, so divide by minus two. Minus two over x squared.',
            do: [{math: '4x^{-3} \\to \\frac{4x^{-2}}{-2} = -\\frac{2}{x^2}', id: 's2'}]},
          {say: 'Add C. Differentiating your answer is a quick check.',
            do: [{math: '= 2x^3 - \\frac{2}{x^2} + C', id: 'a1', note: 'differentiate to check'}, {box: 'a1'}]},
          {say: 'Now a bracket: two x plus three, to the fourth. A first guess: power five, divided by five.',
            do: [{clear: 'board'}, {math: '\\int (2x + 3)^4\\,dx', id: 'b'}, {math: '\\frac{(2x + 3)^5}{5}', id: 'g', note: 'first guess'}]},
          {say: 'Differentiate it: the chain rule brings out a factor of two. Twice too big.',
            do: [{math: '\\frac{d}{dx}\\left[\\frac{(2x + 3)^5}{5}\\right] = 2(2x + 3)^4', id: 'chk', note: 'twice too big'}]},
          {say: 'So divide by two as well. In general, divide by the new power and by a. The inside must be linear.',
            do: [{math: '\\int (2x + 3)^4\\,dx = \\frac{(2x + 3)^5}{10} + C', id: 'a2'}, {box: 'a2'},
              {math: '\\int (ax + b)^n\\,dx = \\frac{(ax + b)^{n+1}}{a(n+1)} + C', id: 'gen', note: 'inside linear'}]}
        ]
      },
      {
        chapter: 'Finding C',
        layout: 'split',
        figure: {view: [-1, 5.4, -5, 11], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'A curve has gradient root two x plus one, and passes through four, five. Find its equation.',
            do: [{title: 'Finding the constant'}, {text: 'Gradient $\\sqrt{2x + 1}$, through $(4, 5)$.'},
              {draw: {point: [4, 5], id: 'P', color: 'pink', label: '$(4, 5)$', anchor: 'w'}}]},
          {say: 'That is two x plus one, to the half. The power rises to three halves; divide by three halves and by two.',
            do: [{math: 'y = \\int (2x + 1)^{\\frac{1}{2}}\\,dx', id: 'i'}, {math: '= \\frac{(2x + 1)^{\\frac{3}{2}}}{3} + C', id: 'f', note: '$\\div \\frac{3}{2}$ and $\\div 2$'}]},
          {say: 'Each value of C gives a curve with this gradient. Here are three.',
            do: [{draw: [{fn: FAM, params: {c: 4}, domain: [-0.5, 5.4], color: 'muted'}, {fn: FAM, params: {c: -8}, domain: [-0.5, 5.4], color: 'muted'}]},
              {draw: {fn: FAM, params: {c: 0}, domain: [-0.5, 5.4], id: 'Y', color: 'blue'}}]},
          {say: 'At four, two x plus one is nine, and nine to the three halves is twenty seven. So five equals nine plus C.',
            do: [{math: '5 = \\frac{27}{3} + C = 9 + C', id: 's'}, {highlight: 'P'}]},
          {say: 'C is minus four. Slide the curve down four, and it passes through the point.',
            do: [{animate: {id: 'Y', to: {params: {c: -4}}, dur: 2}}, {math: 'y = \\frac{(2x + 1)^{\\frac{3}{2}}}{3} - 4', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Areas',
        layout: 'split',
        figure: {view: [-0.6, 5.4, -5.8, 4.8], axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'A definite integral has limits. Integrate, then take the bottom value from the top value. No C is needed: it cancels.',
            do: [{title: 'Definite integrals and areas'}, {math: '\\int_a^b f(x)\\,dx = F(b) - F(a)', id: 'def', note: 'no $C$'},
              {draw: {fn: '4x-x^2', domain: [-0.3, 5.15], color: 'blue', label: '$y = 4x - x^2$', labelAt: 0.75}}]},
          {say: 'For the area from zero to four, integrate: two x squared minus x cubed over three.',
            do: [{draw: {shade: {fn: '4x-x^2', from: 0, to: 4}, color: 'green'}}, {math: '\\int_0^4 (4x - x^2)\\,dx = \\Big[2x^2 - \\frac{x^3}{3}\\Big]_0^4', id: 'i1'}]},
          {say: 'At four: thirty two minus sixty four thirds. At zero, nothing. Area: thirty two thirds.',
            do: [{math: '= \\left(32 - \\frac{64}{3}\\right) - 0 = \\frac{32}{3}', id: 'a1'}, {box: 'a1'}]},
          {say: 'From four to five the curve is below the axis, so that integral is negative: minus seven thirds.',
            do: [{draw: {shade: {fn: '4x-x^2', from: 4, to: 5}, color: 'pink'}}, {math: '\\int_4^5 (4x - x^2)\\,dx = -\\frac{7}{3}', id: 'i2', note: 'below the axis'}]},
          {say: 'Areas are never negative, so split at the root and add the sizes: thirteen.',
            do: [{math: '\\text{Area} = \\frac{32}{3} + \\frac{7}{3} = 13', id: 'a2'}, {box: 'a2'}]},
          {say: 'Your turn. Find the area under the same curve, from zero to three.',
            do: [{clear: 'all'}, {draw: [{fn: '4x-x^2', domain: [-0.3, 5.15], color: 'blue', label: '$y = 4x - x^2$', labelAt: 0.75}, {shade: {fn: '4x-x^2', from: 0, to: 3}, color: 'green'}]},
              {math: '\\text{Area} = \\int_0^3 (4x - x^2)\\,dx', id: 'tq'}, {try: 'Find the shaded area, from $x = 0$ to $x = 3$.', seconds: 8}]},
          {say: 'At three: eighteen minus nine. The area is nine square units.',
            do: [{answer: '$\\Big[2x^2 - \\frac{x^3}{3}\\Big]_0^3 = 18 - 9 = 9$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -1, 11], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam style. Find the area enclosed by the curve y equals six x minus x squared, and the line y equals x plus four.',
            do: [{title: 'Exam-style'}, {draw: [{fn: '6x-x^2', domain: [-0.15, 6.15], color: 'blue', label: '$y = 6x - x^2$'}, {fn: 'x+4', color: 'orange', label: '$y = x + 4$', labelAt: 5.6}]},
              {text: 'Find the area enclosed by the curve and the line.'}]},
          {say: 'Set them equal: x squared minus five x plus four is zero, so they meet at x equals one and four.',
            do: [{math: '6x - x^2 = x + 4 \\Rightarrow x = 1,\\ 4', id: 'm'}, {draw: [{point: [1, 5], color: 'pink', label: '$(1, 5)$', anchor: 'se'}, {point: [4, 8], color: 'pink', label: '$(4, 8)$', anchor: 'se'}]}]},
          {say: 'Between them the curve is on top, so integrate the curve minus the line.',
            do: [{draw: {shade: {fn: '6x-x^2', to2: 'x+4', from: 1, to: 4}, color: 'green'}}, {math: 'A = \\int_1^4 (5x - x^2 - 4)\\,dx', id: 'A', note: 'curve $-$ line'}]},
          {say: 'Integrate term by term. At four this is eight thirds, and at one, minus eleven sixths.',
            do: [{math: '= \\Big[\\frac{5x^2}{2} - \\frac{x^3}{3} - 4x\\Big]_1^4', id: 'F'}]},
          {say: 'Eight thirds plus eleven sixths is nine halves: four and a half square units.',
            do: [{math: '= \\frac{8}{3} - \\left(-\\frac{11}{6}\\right) = \\frac{9}{2}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Volumes',
        layout: 'split',
        figure: {view: [-0.6, 4.8, -2.7, 2.7], equal: true, axes: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Spin the region under y equals root x, from zero to four, a full turn about the x axis. It sweeps out a solid.',
            do: [{title: 'Volumes of revolution'},
              {draw: [{shade: {fn: 'sqrt(x)', from: 0, to: 4}, color: 'green'}, {fn: 'sqrt(x)', domain: [0, 4], color: 'blue', label: '$y = \\sqrt{x}$', labelAt: 3}]},
              {draw: [{fn: '-sqrt(x)', domain: [0, 4], color: 'muted', dashed: true}, {param: ['4+0.35cos(t)', '2sin(t)'], t: [0, 6.2832], color: 'muted'}]}]},
          {say: 'Cut a thin slice at x. It is a disc of radius y, so its volume is about pi y squared times its thickness.',
            do: [{draw: [{param: ['2.25+0.22cos(t)', '1.5sin(t)'], t: [0, 6.2832], color: 'yellow'}, {seg: [[2.25, 0], [2.25, 1.5]], color: 'pink'}, {label: [2.72, 0.75], text: '$y$', color: 'pink'}]},
              {math: '\\delta V \\approx \\pi y^2\\,\\delta x', id: 'dv', note: 'one thin disc'}]},
          {say: 'Add up the slices and make them thinner: the volume is pi times the integral of y squared, d x.',
            do: [{math: 'V = \\pi\\int_a^b y^2\\,dx', id: 'V'}, {box: 'V'}]},
          {say: 'Here y squared is just x. Pi times x squared over two, from zero to four, is eight pi.',
            do: [{math: 'V = \\pi\\int_0^4 x\\,dx', id: 'v1'}, {math: '= \\pi\\Big[\\frac{x^2}{2}\\Big]_0^4 = 8\\pi', id: 'v2'}, {box: 'v2'}]},
          {say: 'Spinning about the y axis instead? Use x squared, and integrate with respect to y.',
            do: [{math: 'V = \\pi\\int_c^d x^2\\,dy', id: 'Vy', note: 'about the $y$-axis'}]}
        ]
      },
      {
        chapter: 'Common mistake',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -3.4, 3.4], equal: true},
        beats: [
          {say: 'A common mistake. If the region does not touch the axis, each slice is a ring: a disc with a hole.',
            do: [{title: 'Rings, not discs'}, {draw: [{circle: [[0, 0], 3], color: 'blue', fill: true}, {circle: [[0, 0], 2], color: 'blue'}]}, {text: 'Region away from the axis: each slice is a ring.'}]},
          {say: 'Its area is the big disc minus the small one: pi times the integral of R squared minus r squared.',
            do: [{draw: [{seg: [[0, 0], [1.414, 1.414]], color: 'pink', label: '$r$', anchor: 'se'}, {seg: [[1.414, 1.414], [2.121, 2.121]], color: 'yellow', label: '$R$', anchor: 'nw'}]},
              {math: 'V = \\pi\\int_a^b \\left(R^2 - r^2\\right)dx', id: 'ok'}, {box: 'ok'}]},
          {say: 'Not R minus r, squared. With R three and r two, the ring is five pi, not pi.',
            do: [{math: '\\pi\\int_a^b (R - r)^2\\,dx', id: 'w', note: 'wrong'}, {strike: 'w'}, {math: '\\pi(3^2 - 2^2) = 5\\pi \\neq \\pi(3 - 2)^2', id: 't'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-0.7, 4.7, -0.7, 4.7], axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap: write terms as powers, add one to the power, divide by the new power, add C. For a linear bracket, also divide by a.',
            do: [{title: 'Recap'}, {math: '\\int x^n\\,dx = \\frac{x^{n+1}}{n+1} + C', id: 'r1'}, {math: '\\int (ax + b)^n\\,dx = \\frac{(ax + b)^{n+1}}{a(n+1)} + C', id: 'r2'},
              {draw: {fn: '4x-x^2', domain: [-0.15, 4.15], color: 'blue', label: '$y = 4x - x^2$'}}]},
          {say: 'For areas, split at the roots; between two graphs, integrate top minus bottom.',
            do: [{draw: {shade: {fn: '4x-x^2', from: 0, to: 4}, color: 'green'}}, {math: 'A = \\int_a^b (y_{\\text{top}} - y_{\\text{bottom}})\\,dx', id: 'r3'}]},
          {say: 'For volumes, pi times the integral of y squared, d x. Now try the practice questions.',
            do: [{math: 'V = \\pi\\int_a^b y^2\\,dx', id: 'r4'}, {text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
