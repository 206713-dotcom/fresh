// Separable differential equations (9709 Paper 3, 3.8): turning a rate statement into a first order
// differential equation (with a constant of proportionality), separating the variables and integrating with
// any technique from 3.5 (logs, exponentials, trig, partial fractions), using initial conditions and a second
// condition to find constants, and interpreting the solution in context. Integrating factors, numerical
// methods and second order equations are not in 9709 and are left out.
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** A number to 3 significant figures, as it should be written. */
const sf3 = x => Number(x.toPrecision(3)).toPrecision(3);

// The video's running example: dy/dx = 2xy, general solution y = Ae^{x²}, particular solution y = 2e^{x²}.
const FV = [-1.6, 1.6, -3, 3];
const FIELD_FIG = {view: FV, axes: true, ticks: 1, axisLabels: ['x', 'y']};
/**
 * A short segment through (x, y) with gradient m, about `px` pixels long in a split panel (≈ 500 × 530 px).
 * Its direction is exact in data units, so it lines up with the solution curves whatever the panel size.
 */
function tick(x, y, m, px = 30) {
  const sx = 500 / (FV[1] - FV[0]), sy = 530 / (FV[3] - FV[2]);
  const d = px / 2 / Math.hypot(sx, m * sy);
  return [[roundTo(x - d, 3), roundTo(y - m * d, 3)], [roundTo(x + d, 3), roundTo(y + m * d, 3)]];
}
const FIELD = [];
for (const x of [-1.4, -1, -0.6, -0.2, 0.2, 0.6, 1, 1.4]) {
  for (const y of [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5]) FIELD.push({seg: tick(x, y, 2 * x * y), color: 'muted'});
}
const FIELD_PARTS = [0, 1, 2, 3].map(i => FIELD.slice(12 * i, 12 * i + 12));
// A values avoid ±1 so that no curve runs through the y-axis numbers.
const FAMILY = [0.3, 0.6, 1.3, -0.3, -0.6, -1.3].map(A => ({fn: `${A}*exp(x^2)`, color: 'blue'}));
const FAMILY_FAINT = FAMILY.map(f => ({...f, color: 'muted'}));
const PARTICULAR = [{fn: '2*exp(x^2)', color: 'pink', id: 'pc'}, {point: [0, 2], color: 'yellow'}];

// The cooling tea: T = 20 + 80e^{-kt} with k = (ln 2)/5, so the gap above the room halves every 5 minutes.
const TEA = '20+80*2^(-x/5)';
const TEA_FIG = {view: [-3, 32, -10, 112], axes: true, grid: true, ticks: [5, 20], axisLabels: ['t', 'T']};
const ROOM = {fn: '20', color: 'muted', dashed: true, label: 'room', labelAt: 27, anchor: 's'};

export default {
  id: 'al-p3-differential',
  title: 'Separable differential equations',
  unit: 'al-p3',
  tier: 'pure3',
  requires: ['al-p3-integration', 'al-p3-logs'],
  syllabus: {'9709': ['3.8']},
  summary: 'Turn rate statements into differential equations, separate the variables, use initial conditions and interpret the solution.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Differential equations describe how things change: a cup of tea cooling, a population growing, a tank draining. You know the rule for the rate of change; solving the equation tells you the quantity itself at any time.',
    sections: [
      {
        title: 'Rates of change as equations',
        body: [
          'A **differential equation** is an equation that contains a derivative, such as $\\frac{dy}{dx}$ or $\\frac{dN}{dt}$. A rate of change over time $t$ is a derivative with respect to $t$.',
          '"Is proportional to" means "is a constant multiple of". So "the rate of increase of $N$ is proportional to $N$" becomes $\\frac{dN}{dt} = kN$, where $k$ is a positive constant. "Inversely proportional to $x^2$" means $\\frac{k}{x^2}$.',
          'For a quantity that is decreasing, write a minus sign and keep $k$ positive: "$V$ decreases at a rate proportional to $\\sqrt{V}$" becomes $\\frac{dV}{dt} = -k\\sqrt{V}$. A positive derivative would mean $V$ is increasing.'
        ],
        tip: 'Always say what your constant is: "where $k$ is a positive constant". Questions often give a second piece of information later so that you can find it.'
      },
      {
        title: 'Separating the variables',
        body: [
          'A first order differential equation is **separable** when the right-hand side is a function of $x$ times a function of $y$: $\\frac{dy}{dx} = f(x)\\,g(y)$. Divide by $g(y)$ and integrate both sides with respect to $x$.',
          'Why this works: by the chain rule, $\\frac{d}{dx}\\big(G(y)\\big) = G\'(y)\\frac{dy}{dx}$. So integrating $\\frac{1}{g(y)}\\frac{dy}{dx}$ with respect to $x$ is the same as integrating $\\frac{1}{g(y)}$ with respect to $y$. Writing "$dy$ on one side, $dx$ on the other" is shorthand for this.',
          'Integrate each side with any technique you know: standard integrals, substitution, by parts, partial fractions, trigonometric identities. One arbitrary constant is enough: a constant on each side would combine into one anyway.'
        ],
        formula: '\\frac{dy}{dx} = f(x)\\,g(y) \\quad\\Rightarrow\\quad \\int \\frac{1}{g(y)}\\,dy = \\int f(x)\\,dx',
        tip: '$\\frac{dy}{dx} = x + y$ does not separate: a sum is not a product. But $\\frac{dy}{dx} = e^{x + y}$ does, because $e^{x + y} = e^x e^y$.'
      },
      {
        title: 'General and particular solutions',
        body: [
          'The solution with an arbitrary constant is the **general solution**: a whole family of curves. A known value, such as $y = 2$ when $x = 0$ (an **initial condition**), fixes the constant and picks out one curve: the **particular solution**.',
          'Logarithms appear often, because $\\int \\frac{1}{y}\\,dy = \\ln|y|$. To get $y$ on its own, use $e$ on both sides: $\\ln|y| = x^2 + c$ gives $|y| = e^{x^2 + c} = e^c e^{x^2}$, so $y = Ae^{x^2}$ where $A = \\pm e^c$ is a new constant.',
          'You can find the constant straight after integrating or after rearranging; both work. Use the form of the answer the question asks for, usually "$y$ in terms of $x$".'
        ],
        tip: '$e^{x^2 + c}$ is $e^c \\times e^{x^2}$, not $e^{x^2} + c$. Adding in a power means multiplying, so the constant multiplies.'
      },
      {
        title: 'Using the model',
        body: [
          'A second piece of information, such as the mass after $2$ hours, lets you find the constant of proportionality $k$. Then use the solution to answer the question: a value at a given time, the time to reach a value, or what happens in the long run.',
          'Long-term behaviour: when $k > 0$, $e^{-kt} \\to 0$ as $t \\to \\infty$. So $T = 20 + 80e^{-kt}$ approaches $20$ from above and never reaches it: the tea cools towards room temperature.',
          'Check that your answer makes sense in context: a time should be positive, and a cooling drink should never fall below room temperature.'
        ],
        tip: 'A quick check: differentiate your solution and substitute it back into the differential equation. It should fit exactly.'
      }
    ],
    keyFacts: [
      {label: 'Separating the variables', tex: '\\frac{dy}{dx} = f(x)\\,g(y) \\Rightarrow \\int \\frac{1}{g(y)}\\,dy = \\int f(x)\\,dx'},
      {label: 'Growth at a rate proportional to the amount ($k > 0$)', tex: '\\frac{dN}{dt} = kN \\Rightarrow N = N_0e^{kt}'},
      {label: 'Decrease at a rate proportional to the amount ($k > 0$)', tex: '\\frac{dm}{dt} = -km \\Rightarrow m = m_0e^{-kt}'},
      {label: 'Removing a logarithm: the constant multiplies', tex: '\\ln|y| = f(x) + c \\Rightarrow y = Ae^{f(x)}'},
      {label: 'Rate proportional to the gap from a value $L$', tex: '\\frac{dy}{dt} = -k(y - L)'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A general solution',
      level: 1,
      question: 'Find the general solution of the differential equation $\\frac{dy}{dx} = 2xy$.',
      steps: [
        {text: 'The right-hand side is $2x$ times $y$: a function of $x$ times a function of $y$, so the equation is separable. Divide both sides by $y$ to get every $y$ on the left.', tex: '\\frac{1}{y}\\frac{dy}{dx} = 2x'},
        {text: 'Integrate both sides with respect to $x$. By the chain rule, the left-hand side becomes an integral with respect to $y$.', tex: '\\int \\frac{1}{y}\\,dy = \\int 2x\\,dx'},
        {text: 'Integrate each side. One constant is enough.', tex: '\\ln|y| = x^2 + c'},
        {text: 'Use $e$ to undo the logarithm. A sum in the power becomes a product.', tex: '|y| = e^{x^2 + c} = e^c\\,e^{x^2}'},
        {text: 'Write $A$ for the constant $\\pm e^c$. ($A = 0$ gives $y = 0$, which also fits the equation.)', tex: 'y = Ae^{x^2}'},
        {text: 'Check by differentiating: $\\frac{dy}{dx} = 2x \\times Ae^{x^2} = 2xy$ $\\checkmark$'}
      ],
      answer: '$y = Ae^{x^2}$, where $A$ is a constant.'
    },
    {
      title: 'A particular solution',
      level: 2,
      question: 'Solve the differential equation $\\frac{dy}{dx} = 2xe^{-y}$, given that $y = 0$ when $x = 0$. Give $y$ in terms of $x$.',
      steps: [
        {text: '$e^{-y} = \\frac{1}{e^y}$, so multiplying both sides by $e^y$ puts all the $y$ terms on the left.', tex: 'e^y\\,\\frac{dy}{dx} = 2x'},
        {text: 'Separate and integrate. $e^y$ integrates to itself.', tex: '\\int e^y\\,dy = \\int 2x\\,dx \\quad\\Rightarrow\\quad e^y = x^2 + c'},
        {text: 'Use the initial condition straight away: $x = 0$ and $y = 0$.', tex: 'e^0 = 0 + c \\quad\\Rightarrow\\quad c = 1'},
        {text: 'Take natural logarithms of both sides to get $y$ on its own.', tex: 'e^y = x^2 + 1 \\quad\\Rightarrow\\quad y = \\ln(x^2 + 1)'},
        {text: 'Check: $\\frac{dy}{dx} = \\frac{2x}{x^2 + 1}$, and $2xe^{-y} = \\frac{2x}{e^y} = \\frac{2x}{x^2 + 1}$ $\\checkmark$'}
      ],
      answer: '$y = \\ln(x^2 + 1)$'
    },
    {
      title: 'Exam-style: a cooling model',
      level: 3,
      question: 'A cup of tea is left in a room where the temperature is $20^\\circ$C. The temperature of the tea, $T^\\circ$C, decreases at a rate proportional to the difference between $T$ and $20$. At time $t = 0$ minutes, $T = 100$, and when $t = 5$, $T = 60$. (a) Write down a differential equation and solve it to find $T$ in terms of $t$. (b) Find the time at which $T = 30$. (c) State what happens to $T$ in the long run.',
      steps: [
        {text: 'The rate is proportional to $T - 20$, and $T$ is decreasing, so use a minus sign with $k > 0$.', tex: '\\frac{dT}{dt} = -k(T - 20)'},
        {text: 'Separate the variables. $T > 20$ throughout, so $T - 20$ is positive and no modulus is needed.', tex: '\\int \\frac{1}{T - 20}\\,dT = \\int -k\\,dt \\quad\\Rightarrow\\quad \\ln(T - 20) = -kt + c'},
        {text: 'At $t = 0$, $T = 100$, so $c = \\ln 80$. Remove the logarithm.', tex: 'T - 20 = 80e^{-kt}'},
        {text: 'Use the second condition to find $k$.', tex: '60 - 20 = 80e^{-5k} \\quad\\Rightarrow\\quad e^{-5k} = \\tfrac{1}{2} \\quad\\Rightarrow\\quad k = \\tfrac{1}{5}\\ln 2'},
        {text: 'So $T = 20 + 80e^{-kt}$ with $k = \\frac{1}{5}\\ln 2 \\approx 0.139$. Every $5$ minutes the gap above room temperature halves.'},
        {text: '(b) Put $T = 30$: the gap is $10$, an eighth of $80$.', tex: '80e^{-kt} = 10 \\quad\\Rightarrow\\quad e^{kt} = 8 \\quad\\Rightarrow\\quad t = \\frac{\\ln 8}{k} = \\frac{3\\ln 2}{\\frac{1}{5}\\ln 2} = 15'},
        {text: '(c) As $t \\to \\infty$, $e^{-kt} \\to 0$, so $T \\to 20$: the tea approaches room temperature but never quite reaches it.'}
      ],
      answer: '(a) $T = 20 + 80e^{-kt}$ with $k = \\frac{1}{5}\\ln 2$; (b) $t = 15$ minutes; (c) $T$ decreases towards $20^\\circ$C.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Integrating without separating: from $\\frac{dy}{dx} = 2y$, writing $y = 2xy + c$.',
      right: 'Separate first: $\\int \\frac{1}{y}\\,dy = \\int 2\\,dx$, so $\\ln|y| = 2x + c$ and $y = Ae^{2x}$.',
      why: '$y$ changes as $x$ changes, so you cannot integrate $2y$ with respect to $x$ as if $y$ were a number. The "answer" still has $y$ on both sides, so it is not a solution at all.'
    },
    {
      wrong: 'Adding the constant after removing the logarithm: $\\ln y = 2x + c$, so $y = e^{2x} + c$.',
      right: '$y = e^{2x + c} = e^c \\times e^{2x}$, so $y = Ae^{2x}$.',
      why: 'Adding in a power means multiplying: $e^{a + b} = e^a e^b$. Test with $c = \\ln 3$: $e^{2x + \\ln 3} = 3e^{2x}$, which is not $e^{2x} + \\ln 3$.'
    },
    {
      wrong: 'Modelling a decreasing quantity as $\\frac{dm}{dt} = km$ with $k > 0$.',
      right: '$\\frac{dm}{dt} = -km$, where $k$ is a positive constant.',
      why: 'A positive derivative means the quantity is increasing. With $k > 0$ and $m > 0$, $km$ is positive, so this model would make the mass grow.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The rate of increase of a population $P$ at time $t$ is proportional to $P$. Which differential equation models this, where $k$ is a positive constant?',
      answer: {type: 'mcq', choices: ['$\\frac{dP}{dt} = kP$', '$\\frac{dP}{dt} = P + k$', '$P = kt$', '$\\frac{dP}{dt} = \\frac{k}{P}$'], correct: 0,
        why: {1: '"Proportional to $P$" means a constant multiple of $P$: multiply by $k$, do not add it.',
          2: 'This says $P$ itself is proportional to $t$. The statement is about the **rate** of increase, $\\frac{dP}{dt}$.',
          3: 'Dividing by $P$ means "inversely proportional": a bigger population would grow more slowly.'}},
      hint: 'The rate of increase of $P$ is $\\frac{dP}{dt}$. "Proportional to" means "a constant times".',
      solution: ['The rate of increase of $P$ is $\\frac{dP}{dt}$.', 'Proportional to $P$ means $kP$ for a constant $k > 0$.', 'So $\\frac{dP}{dt} = kP$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which of these correctly separates the variables in $\\frac{dy}{dx} = 2xy$?',
      answer: {type: 'mcq', choices: ['$\\int \\frac{1}{y}\\,dy = \\int 2x\\,dx$', '$\\int y\\,dy = \\int 2x\\,dx$', '$\\int \\frac{1}{2x}\\,dy = \\int y\\,dx$', '$\\int dy = \\int 2xy\\,dx$'], correct: 0,
        why: {1: 'To move $y$ off the right-hand side you divide by it, so the left-hand side has $\\frac{1}{y}$, not $y$.',
          2: 'This has $x$ with $dy$ and $y$ with $dx$: each side must contain only its own variable.',
          3: 'The right-hand side still contains $y$, which depends on $x$, so it cannot be integrated with respect to $x$.'}},
      hint: 'Every $y$ must end up with $dy$, and every $x$ with $dx$. What do you do to both sides to move the $y$?',
      solution: ['Divide both sides by $y$: $\\frac{1}{y}\\frac{dy}{dx} = 2x$.', 'Integrate with respect to $x$: $\\int \\frac{1}{y}\\,dy = \\int 2x\\,dx$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A curve satisfies the differential equation $\\frac{dy}{dx} = \\frac{x^2}{y}$ and passes through the point $(3, 2)$. Find the gradient of the curve at this point.',
      answer: {type: 'number', value: 4.5, exact: '9/2'},
      hint: 'A differential equation tells you the gradient at any point: substitute the coordinates into the right-hand side.',
      solution: ['At $(3, 2)$: $\\frac{dy}{dx} = \\frac{3^2}{2} = \\frac{9}{2}$', 'The gradient is $4.5$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Solve the differential equation $\\frac{dy}{dx} = 3y$, given that $y = 2$ when $x = 0$. Give $y$ in terms of $x$.',
      answer: {type: 'expr', value: '2e^(3x)', vars: ['x']},
      hint: 'Divide by $y$ and integrate both sides: $\\int \\frac{1}{y}\\,dy = \\int 3\\,dx$.',
      solution: ['$\\int \\frac{1}{y}\\,dy = \\int 3\\,dx \\Rightarrow \\ln|y| = 3x + c$', 'So $y = Ae^{3x}$.', 'When $x = 0$: $2 = Ae^0$, so $A = 2$.', '$y = 2e^{3x}$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The general solution of a differential equation is $y = Ae^{2x}$. Given that $y = 6$ when $x = \\ln 3$, find the exact value of $A$.',
      answer: {type: 'number', value: 2 / 3, exact: '2/3'},
      hint: 'Substitute both values. Use $2\\ln 3 = \\ln 3^2$, and remember that $e^{\\ln a} = a$.',
      solution: ['$6 = Ae^{2\\ln 3}$', '$e^{2\\ln 3} = e^{\\ln 9} = 9$', '$6 = 9A$, so $A = \\frac{2}{3}$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Solve the differential equation $\\frac{dy}{dx} = 3x^2(1 + y)$, given that $y = 1$ when $x = 0$. Give $y$ in terms of $x$.',
      answer: {type: 'expr', value: '2e^(x^3)-1', vars: ['x']},
      hint: 'Divide both sides by $1 + y$. Integrating $\\frac{1}{1 + y}$ with respect to $y$ gives a logarithm.',
      solution: ['$\\int \\frac{1}{1 + y}\\,dy = \\int 3x^2\\,dx \\Rightarrow \\ln|1 + y| = x^3 + c$', 'So $1 + y = Ae^{x^3}$.', 'When $x = 0$: $1 + 1 = Ae^0$, so $A = 2$.', '$y = 2e^{x^3} - 1$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Solve the differential equation $\\frac{dy}{dx} = 6x^2e^{-y}$, given that $y = 0$ when $x = 1$. Give $y$ in terms of $x$.',
      answer: {type: 'expr', value: 'ln(2x^3-1)', vars: ['x']},
      hint: 'Multiply both sides by $e^y$ first, then integrate each side.',
      solution: ['$\\int e^y\\,dy = \\int 6x^2\\,dx \\Rightarrow e^y = 2x^3 + c$', 'When $x = 1$, $y = 0$: $e^0 = 2 + c$, so $c = -1$.', '$e^y = 2x^3 - 1$, so $y = \\ln(2x^3 - 1)$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Solve the differential equation $\\frac{dy}{dx} = y^2$, given that $y = 2$ when $x = 0$. Give $y$ in terms of $x$.',
      answer: {type: 'expr', value: '2/(1-2x)', vars: ['x']},
      hint: 'Separate to get $\\int y^{-2}\\,dy = \\int 1\\,dx$. This one has no logarithm in it.',
      solution: ['$\\int y^{-2}\\,dy = \\int 1\\,dx \\Rightarrow -\\frac{1}{y} = x + c$', 'When $x = 0$, $y = 2$: $-\\frac{1}{2} = c$.', '$-\\frac{1}{y} = x - \\frac{1}{2} = \\frac{2x - 1}{2}$', 'So $y = \\frac{2}{1 - 2x}$.']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'A quantity $Q$ satisfies $\\frac{dQ}{dt} = -kQ$, where $k$ is a positive constant. When $t = 0$, $Q = 90$, and when $t = 3$, $Q = 45$. Find the value of $k$, giving your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(2) / 3, sf: 3},
      hint: 'Solve the equation to get $Q = 90e^{-kt}$. Then substitute $t = 3$ and $Q = 45$, and take natural logarithms.',
      solution: ['$\\int \\frac{1}{Q}\\,dQ = \\int -k\\,dt$ gives $Q = 90e^{-kt}$.', '$45 = 90e^{-3k} \\Rightarrow e^{-3k} = \\frac{1}{2}$', '$-3k = \\ln \\frac{1}{2} = -\\ln 2$, so $k = \\frac{1}{3}\\ln 2 = 0.231$ (3 s.f.)']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Which is the general solution of $\\frac{dy}{dx} = 2y$?',
      answer: {type: 'mcq', choices: ['$y = Ae^{2x}$', '$y = e^{2x} + c$', '$y = e^{2x}$', '$y = 2xy + c$'], correct: 0,
        why: {1: 'From $\\ln|y| = 2x + c$, $|y| = e^{2x + c} = e^c e^{2x}$: the constant multiplies, it does not add.',
          2: 'This is only one solution (the one with $y = 1$ when $x = 0$). A general solution contains an arbitrary constant.',
          3: 'You cannot integrate $2y$ with respect to $x$ as if $y$ were a number: $y$ changes with $x$. Separate first.'}},
      hint: 'Separate: $\\int \\frac{1}{y}\\,dy = \\int 2\\,dx$. Then think carefully about what happens to the constant when you undo the logarithm.',
      solution: ['$\\int \\frac{1}{y}\\,dy = \\int 2\\,dx \\Rightarrow \\ln|y| = 2x + c$', '$|y| = e^{2x + c} = e^c e^{2x}$', 'So $y = Ae^{2x}$, where $A$ is a constant.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Given that $x > 0$ and $y > 0$, solve the differential equation $\\frac{dy}{dx} = \\frac{2y}{x}$, given that $y = 12$ when $x = 2$. Give $y$ in terms of $x$.',
      answer: {type: 'expr', value: '3x^2', vars: ['x']},
      hint: 'Separate the variables: both sides integrate to logarithms. Then use $2\\ln x = \\ln x^2$.',
      solution: ['$\\int \\frac{1}{y}\\,dy = \\int \\frac{2}{x}\\,dx \\Rightarrow \\ln y = 2\\ln x + c$', '$\\ln y = \\ln x^2 + c$, so $y = Ax^2$.', 'When $x = 2$: $12 = 4A$, so $A = 3$.', '$y = 3x^2$']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The temperature of a cooling liquid is modelled by $T = 20 + 50e^{-0.4t}$, where $T$ is in $^\\circ$C and $t$ is the time in minutes. What happens to $T$ as $t$ becomes very large?',
      answer: {type: 'mcq', choices: ['$T$ approaches $20$, staying above it', '$T$ approaches $70$', '$T$ falls below $20$ and keeps falling', '$T$ approaches $0$'], correct: 0,
        why: {1: '$70$ is the starting temperature: at $t = 0$, $T = 20 + 50 = 70$.',
          2: '$50e^{-0.4t}$ is always positive, so $T$ is always more than $20$.',
          3: 'Only the exponential term tends to $0$. The $20$ stays, so $T$ tends to $20$.'}},
      hint: 'What happens to $e^{-0.4t}$ when $t$ is very large? Can it ever be negative?',
      solution: ['As $t \\to \\infty$, $e^{-0.4t} \\to 0$, so $T \\to 20 + 0 = 20$.', 'Since $50e^{-0.4t} > 0$, $T$ stays above $20$: the liquid cools towards $20^\\circ$C, the temperature of its surroundings.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'Water leaks from a tank. The depth of water is $h$ cm at time $t$ minutes, and $h$ decreases at a rate proportional to $\\sqrt{h}$. When $t = 0$, $h = 16$, and when $t = 2$, $h = 9$. Find the time at which the tank becomes empty.',
      answer: {type: 'number', value: 8, unit: 'min'},
      hint: 'Write $\\frac{dh}{dt} = -k\\sqrt{h}$ and separate: $\\int h^{-\\frac{1}{2}}\\,dh = \\int -k\\,dt$. Use both conditions, then put $h = 0$.',
      solution: ['$\\frac{dh}{dt} = -k\\sqrt{h} \\Rightarrow \\int h^{-\\frac{1}{2}}\\,dh = \\int -k\\,dt$', '$2\\sqrt{h} = -kt + c$. At $t = 0$, $h = 16$: $c = 8$.', 'At $t = 2$, $h = 9$: $6 = -2k + 8$, so $k = 1$.', 'Empty when $h = 0$: $0 = -t + 8$, so $t = 8$ minutes.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Solve the differential equation $\\frac{dy}{dx} = y^2\\sec^2 x$, given that $y = 1$ when $x = 0$. Give $y$ in terms of $x$.',
      answer: {type: 'expr', value: '1/(1-tan(x))', vars: ['x']},
      hint: 'Separate to get $\\int y^{-2}\\,dy = \\int \\sec^2 x\\,dx$. Which function has derivative $\\sec^2 x$?',
      solution: ['$\\int y^{-2}\\,dy = \\int \\sec^2 x\\,dx \\Rightarrow -\\frac{1}{y} = \\tan x + c$', 'When $x = 0$, $y = 1$: $-1 = 0 + c$, so $c = -1$.', '$\\frac{1}{y} = 1 - \\tan x$, so $y = \\frac{1}{1 - \\tan x}$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The variables $x$ and $y$ satisfy $(x + 1)(x + 3)\\frac{dy}{dx} = 2y$, where $x > 0$ and $y > 0$. Given that $y = 1$ when $x = 1$, solve the differential equation, giving $y$ in terms of $x$.',
      answer: {type: 'expr', value: '2(x+1)/(x+3)', vars: ['x']},
      hint: 'Separate the variables, then split $\\frac{2}{(x + 1)(x + 3)}$ into partial fractions before integrating.',
      solution: ['$\\int \\frac{1}{y}\\,dy = \\int \\frac{2}{(x + 1)(x + 3)}\\,dx = \\int \\left(\\frac{1}{x + 1} - \\frac{1}{x + 3}\\right)dx$',
        '$\\ln y = \\ln(x + 1) - \\ln(x + 3) + c$, so $y = \\frac{A(x + 1)}{x + 3}$.', 'When $x = 1$, $y = 1$: $1 = \\frac{2A}{4}$, so $A = 2$.', '$y = \\frac{2(x + 1)}{x + 3}$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The number of bacteria, $N$, in a culture increases at a rate proportional to $N$. At time $t = 0$ hours, $N = 500$, and when $t = 3$, $N = 2000$. Find the time at which $N = 32\\,000$.',
      answer: {type: 'number', value: 9, unit: 'h'},
      hint: 'Write $\\frac{dN}{dt} = kN$, so $N = 500e^{kt}$. Use $t = 3$ to find $e^{3k}$. How many times bigger than $500$ is $32\\,000$?',
      solution: ['$\\frac{dN}{dt} = kN \\Rightarrow \\ln N = kt + c$, so $N = 500e^{kt}$.', '$2000 = 500e^{3k} \\Rightarrow e^{3k} = 4$, so $k = \\frac{1}{3}\\ln 4$.',
        '$32\\,000 = 500e^{kt} \\Rightarrow e^{kt} = 64 = 4^3$, so $kt = 3\\ln 4$.', '$t = \\dfrac{3\\ln 4}{\\frac{1}{3}\\ln 4} = 9$ hours.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // The gradient of a solution curve at a point, read from the differential equation
      id: 'g-gradient', level: 1,
      make(r) {
        const kind = r.pick(['xy', 'x2/y', 'y2/x', 'sum']);
        let rhs, sub, p, q, value;
        if (kind === 'xy') {
          const a = r.int(1, 3);
          p = r.nonzero(-3, 4); q = r.nonzero(-3, 5); value = a * p * q;
          rhs = `${a === 1 ? '' : a}xy`;
          sub = `${a === 1 ? '' : `${a} \\times `}${par(p)} \\times ${par(q)}`;
        } else if (kind === 'x2/y') {
          const a = r.int(1, 3);
          p = r.pick([-4, -3, -2, 2, 3, 4]);
          q = r.pick([2, 3, 4, 6, 8, 9, 12].filter(d => (a * p * p) % d === 0));
          value = a * p * p / q;
          rhs = `\\frac{${a === 1 ? '' : a}x^2}{y}`;
          sub = `\\frac{${a === 1 ? '' : `${a} \\times `}${par(p)}^2}{${q}}`;
        } else if (kind === 'y2/x') {
          const a = r.int(1, 2);
          q = r.nonzero(-4, 4);
          p = r.pick([1, 2, 3, 4, -1, -2].filter(d => (a * q * q) % d === 0));
          value = a * q * q / p;
          rhs = `\\frac{${a === 1 ? '' : a}y^2}{x}`;
          sub = `\\frac{${a === 1 ? '' : `${a} \\times `}${par(q)}^2}{${tex.num(p)}}`;
        } else {
          const a = r.pick([1, 2, 3]), b = r.pick([-3, -2, -1, 2, 3]);
          p = r.int(-3, 4); q = r.nonzero(-3, 4); value = a * p + b * q;
          rhs = `${tex.coef(a, 'x', true)} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}y`;
          sub = `${a === 1 ? par(p) : `${a} \\times ${par(p)}`} ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? par(q) : `${Math.abs(b)} \\times ${par(q)}`}`;
        }
        const words = r.chance(0.5)
          ? `A curve satisfies the differential equation $\\frac{dy}{dx} = ${rhs}$ and passes through the point $${pt(p, q)}$. Find the gradient of the curve at this point.`
          : `The point $${pt(p, q)}$ lies on a solution curve of $\\frac{dy}{dx} = ${rhs}$. Find the value of $\\frac{dy}{dx}$ at this point.`;
        return {
          level: 1, calc: false,
          prompt: words,
          answer: {type: 'number', value},
          hint: 'A differential equation gives the gradient at every point: substitute the coordinates of the point into the right-hand side.',
          solution: [`At $${pt(p, q)}$: $\\frac{dy}{dx} = ${sub} = ${tex.num(value)}$`, 'This is the gradient of the solution curve as it passes through that point.']
        };
      }
    },
    {
      // dY/dX = kY with a starting value: exponential growth or decay
      id: 'g-exp', level: 1,
      make(r) {
        const [Y, X] = r.pick([['y', 'x'], ['N', 't'], ['m', 't'], ['V', 't'], ['P', 't'], ['y', 't']]);
        const k = r.pick([1, 2, 3, 4, 5, -1, -2, -3, -4]), Y0 = r.pick([2, 3, 4, 5, 6, 8, 10, 20, 50, 100]);
        const rhs = `${k === 1 ? '' : k === -1 ? '-' : k}${Y}`, kX = tex.coef(k, X, true);
        const de = `\\frac{d${Y}}{d${X}} = ${rhs}`;
        const prompt = r.chance(0.5)
          ? `Solve the differential equation $${de}$, given that $${Y} = ${Y0}$ when $${X} = 0$. Give $${Y}$ in terms of $${X}$.`
          : `Find the particular solution of $${de}$ for which $${Y} = ${Y0}$ when $${X} = 0$, giving $${Y}$ in terms of $${X}$.`;
        return {
          level: 1, calc: false,
          prompt,
          answer: {type: 'expr', value: `${Y0}e^(${k === 1 ? '' : k === -1 ? '-' : k}${X})`, vars: [X]},
          hint: `Divide both sides by $${Y}$ and integrate: $\\int \\frac{1}{${Y}}\\,d${Y} = \\int ${tex.num(k)}\\,d${X}$.`,
          solution: [`$\\int \\frac{1}{${Y}}\\,d${Y} = \\int ${tex.num(k)}\\,d${X} \\Rightarrow \\ln|${Y}| = ${kX} + c$`, `So $${Y} = Ae^{${kX}}$.`,
            `When $${X} = 0$: $${Y0} = Ae^0$, so $A = ${Y0}$.`, `$${Y} = ${Y0}e^{${kX}}$`]
        };
      }
    },
    {
      // Find the constant of proportionality k from two values of an exponential model
      id: 'g-find-k', level: 2,
      make(r) {
        const grow = r.chance(0.5);
        const T = r.pick([2, 3, 4, 5, 6, 8, 10]), M = r.pick([60, 120, 180, 240, 300, 600]);
        const [p, q] = grow ? r.pick([[2, 1], [3, 1], [4, 1], [5, 1], [3, 2], [5, 2]]) : r.pick([[1, 2], [1, 4], [3, 4], [2, 3], [4, 5], [3, 5]]);
        const M2 = M * p / q, k = Math.abs(Math.log(p / q)) / T, s = grow ? '' : '-';
        const ctx = grow
          ? r.pick([
            {Y: 'N', text: 'The number of bacteria, $N$, in a culture increases at a rate proportional to $N$, where $t$ is the time in hours.'},
            {Y: 'P', text: 'The size of a population, $P$, increases at a rate proportional to $P$, where $t$ is the time in years.'},
            {Y: 'y', text: 'The variable $y$ satisfies $\\frac{dy}{dt} = ky$, where $k$ is a positive constant.'}])
          : r.pick([
            {Y: 'm', text: 'The mass, $m$ grams, of a radioactive substance decreases at a rate proportional to $m$, where $t$ is the time in days.'},
            {Y: 'V', text: 'The volume, $V$ litres, of liquid in a leaking container decreases at a rate proportional to $V$, where $t$ is the time in minutes.'},
            {Y: 'Q', text: 'A quantity $Q$ satisfies $\\frac{dQ}{dt} = -kQ$, where $k$ is a positive constant.'}]);
        const Y = ctx.Y, fr = tex.frac(p, q);
        return {
          level: 2, calc: true,
          prompt: `${ctx.text} When $t = 0$, $${Y} = ${M}$, and when $t = ${T}$, $${Y} = ${tex.num(M2)}$. Find the value of the positive constant $k$, giving your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: k, sf: 3},
          hint: `Solve the differential equation to get $${Y} = ${M}e^{${s}kt}$ first. Then substitute $t = ${T}$ and take natural logarithms.`,
          solution: [`$\\frac{d${Y}}{dt} = ${s}k${Y} \\Rightarrow \\ln ${Y} = ${s}kt + c$, so $${Y} = ${M}e^{${s}kt}$.`,
            `$${tex.num(M2)} = ${M}e^{${s}${T}k} \\Rightarrow e^{${s}${T}k} = ${fr}$`,
            grow ? `$${T}k = \\ln ${fr}$, so $k = \\frac{1}{${T}}\\ln ${fr} = ${sf3(k)}$ (3 s.f.)`
              : `$-${T}k = \\ln ${fr}$, so $k = \\frac{1}{${T}}\\ln ${tex.frac(q, p)} = ${sf3(k)}$ (3 s.f.)`]
        };
      }
    },
    {
      // dy/dx = f'(x)(y + b): a logarithm on the y side, then a shift
      id: 'g-shift', level: 2,
      make(r) {
        const F = r.pick([
          {d: '2x', f: 'x^2', fp: 'x^2'}, {d: '3x^2', f: 'x^3', fp: 'x^3'}, {d: '4x^3', f: 'x^4', fp: 'x^4'},
          {d: '6x', f: '3x^2', fp: '3x^2'}, {d: '2', f: '2x', fp: '2x'},
          {d: '\\cos x', f: '\\sin x', fp: 'sin(x)', trig: true}, {d: '\\sec^2 x', f: '\\tan x', fp: 'tan(x)', trig: true}]);
        const b = r.pick([1, 2, 3, 4, -1, -2, -3]), A = r.int(2, 5), y0 = A - b;
        const front = b > 0 && r.chance(0.3);
        const yb = b > 0 ? (front ? `${b} + y` : `y + ${b}`) : `y - ${-b}`;
        const at = y0 === 0 ? String(b) : b > 0 ? (front ? `${b} + ${par(y0)}` : `${tex.num(y0)} + ${b}`) : `${tex.num(y0)} - ${-b}`;
        const rhs = F.trig ? `(${yb})${F.d}` : `${F.d}(${yb})`;
        const prompt = r.chance(0.5)
          ? `Solve the differential equation $\\frac{dy}{dx} = ${rhs}$, given that $y = ${tex.num(y0)}$ when $x = 0$. Give $y$ in terms of $x$.`
          : `Find the particular solution of $\\frac{dy}{dx} = ${rhs}$ for which $y = ${tex.num(y0)}$ when $x = 0$. Give $y$ in terms of $x$.`;
        return {
          level: 2, calc: false,
          prompt,
          answer: {type: 'expr', value: `${A}e^(${F.fp})${b > 0 ? '-' : '+'}${Math.abs(b)}`, vars: ['x']},
          hint: `Divide both sides by $${yb}$. Integrating $\\frac{1}{${yb}}$ with respect to $y$ gives a logarithm.`,
          solution: [`$\\int \\frac{1}{${yb}}\\,dy = \\int ${F.d}\\,dx \\Rightarrow \\ln|${yb}| = ${F.f} + c$`, `So $${yb} = Ae^{${F.f}}$.`,
            `When $x = 0$: $${at} = Ae^0$, so $A = ${A}$.`, `$y = ${A}e^{${F.f}} ${b > 0 ? '-' : '+'} ${Math.abs(b)}$`]
        };
      }
    },
    {
      // dy/dx = f'(x)e^(−y): multiply by e^y, integrate, then take logarithms
      id: 'g-exp-y', level: 2,
      make(r) {
        // f(x) with f(0) and f(1); `poly` ones may take the initial condition at x = 1 as well as x = 0
        const F = r.pick([
          {d: '2x', f: 'x^2', fp: 'x^2', at: [0, 1], poly: true}, {d: '4x^3', f: 'x^4', fp: 'x^4', at: [0, 1], poly: true},
          {d: '6x', f: '3x^2', fp: '3x^2', at: [0, 3], poly: true}, {d: '6x^2', f: '2x^3', fp: '2x^3', at: [0, 2], poly: true},
          {d: '\\cos x', f: '\\sin x', fp: 'sin(x)', at: [0], big: true, trig: true}, {d: '\\sec^2 x', f: '\\tan x', fp: 'tan(x)', at: [0], big: true, trig: true},
          {d: 'e^x', f: 'e^x', fp: 'e^(x)', at: [1], big: true}, {d: '2e^{2x}', f: 'e^{2x}', fp: 'e^(2x)', at: [1], big: true},
          {d: '3x^2', f: 'x^3', fp: 'x^3', at: [0, 1], poly: true}, {d: '5x^4', f: 'x^5', fp: 'x^5', at: [0, 1], poly: true},
          {d: '8x^3', f: '2x^4', fp: '2x^4', at: [0, 2], poly: true}, {d: '2\\cos 2x', f: '\\sin 2x', fp: 'sin(2x)', at: [0], big: true, trig: true},
          {d: '3e^{3x}', f: 'e^{3x}', fp: 'e^(3x)', at: [1], big: true}]);
        const x0 = F.poly && r.chance(0.4) ? 1 : 0, fx0 = F.poly ? F.at[x0] : F.at[0];
        let K = F.big ? r.pick([2, 3, 5]) : r.pick([1, 2, 3, 5]);
        if (K === fx0) K++;                                   // c = 0 would make y = ln f(x): avoid
        const c = K - fx0, cT = `${c < 0 ? '-' : '+'} ${Math.abs(c)}`;
        const asFrac = r.chance(0.5);
        const rhs = F.d === 'e^x' ? 'e^{x - y}' : asFrac ? `\\frac{${F.d}}{e^y}` : F.trig ? `e^{-y}${F.d}` : `${F.d}e^{-y}`;
        const given = `${K === 1 ? '$y = 0$' : `$y = \\ln ${K}$`} when $x = ${x0}$`;
        return {
          level: 2, calc: false,
          prompt: `Solve the differential equation $\\frac{dy}{dx} = ${rhs}$, given that ${given}. Give $y$ in terms of $x$.`,
          answer: {type: 'expr', value: `ln(${F.fp}${c < 0 ? '-' : '+'}${Math.abs(c)})`, vars: ['x']},
          hint: F.d === 'e^x' ? 'Write $e^{x - y}$ as $e^x e^{-y}$. Then multiply both sides by $e^y$ and integrate.'
            : 'Multiply both sides by $e^y$, so that the $y$ terms are on the left, then integrate both sides.',
          solution: [F.d === 'e^x' ? '$e^{x - y} = e^x e^{-y}$, so multiply both sides by $e^y$ to separate the variables.' : 'Multiply both sides by $e^y$ to separate the variables.',
            `$\\int e^y\\,dy = \\int ${F.d}\\,dx \\Rightarrow e^y = ${F.f} + c$`,
            `When $x = ${x0}$, $e^y = ${K}$: $${K} = ${fx0} + c$, so $c = ${tex.num(c)}$.`,
            `$e^y = ${F.f} ${cT}$, so $y = \\ln(${F.f} ${cT})$.`]
        };
      }
    },
    {
      // dy/dx = ny/x: logarithms on both sides, combined with the power law of logs
      id: 'g-power', level: 2,
      make(r) {
        const n = r.pick([1, 2, 3, 0.5, -1, -2]);
        if (n < 0) {
          // dy/dx = −|n|y/x: y = A/x^|n|; pick the given y first so that A is a whole number
          const m = -n, X0 = r.pick([2, 3]), Y0 = r.pick([1, 2, 3, 5, 7]), A = Y0 * X0 ** m;
          const eq = r.chance(0.5) ? `\\frac{dy}{dx} = -\\frac{${m === 1 ? '' : m}y}{x}` : `x\\frac{dy}{dx} = -${m === 1 ? '' : m}y`;
          const xp = m === 1 ? 'x' : `x^${m}`;
          return {
            level: 2, calc: false,
            prompt: `Given that $x > 0$ and $y > 0$, solve the differential equation $${eq}$, given that $y = ${Y0}$ when $x = ${X0}$. Give $y$ in terms of $x$.`,
            answer: {type: 'expr', value: m === 1 ? `${A}/x` : `${A}/x^${m}`, vars: ['x']},
            hint: `Separate the variables: both sides integrate to logarithms. Then use $-${m === 1 ? '' : m}\\ln x = \\ln \\frac{1}{${xp}}$.`,
            solution: [`$\\int \\frac{1}{y}\\,dy = \\int -\\frac{${m}}{x}\\,dx \\Rightarrow \\ln y = -${m === 1 ? '' : m}\\ln x + c$`,
              `$\\ln y = \\ln \\frac{1}{${xp}} + c$, so $y = \\frac{A}{${xp}}$.`,
              `When $x = ${X0}$: $${Y0} = \\frac{A}{${X0 ** m}}$, so $A = ${A}$.`, `$y = \\frac{${A}}{${xp}}$`]
          };
        }
        const A = r.pick([2, 3, 4, 5, 6, 7]);
        const X0 = n === 0.5 ? r.pick([4, 9]) : n === 3 ? 2 : r.pick([2, 3]);
        const pow = n === 0.5 ? Math.sqrt(X0) : X0 ** n, Y0 = A * pow;
        const eq = r.chance(0.5)
          ? `\\frac{dy}{dx} = ${n === 0.5 ? '\\frac{y}{2x}' : n === 1 ? '\\frac{y}{x}' : `\\frac{${n}y}{x}`}`
          : (n === 0.5 ? '2x\\frac{dy}{dx} = y' : `x\\frac{dy}{dx} = ${n === 1 ? '' : n}y`);
        const intR = n === 0.5 ? '\\frac{1}{2x}' : n === 1 ? '\\frac{1}{x}' : `\\frac{${n}}{x}`;
        const coefT = n === 0.5 ? '\\frac{1}{2}' : n === 1 ? '' : String(n);
        const xp = n === 0.5 ? '\\sqrt{x}' : n === 1 ? 'x' : `x^${n}`;
        return {
          level: 2, calc: false,
          prompt: `Given that $x > 0$ and $y > 0$, solve the differential equation $${eq}$, given that $y = ${Y0}$ when $x = ${X0}$. Give $y$ in terms of $x$.`,
          answer: {type: 'expr', value: `${A}*${n === 0.5 ? 'sqrt(x)' : n === 1 ? 'x' : `x^${n}`}`, vars: ['x']},
          hint: n === 1 ? 'Separate the variables: both sides integrate to logarithms.'
            : `Separate the variables: both sides integrate to logarithms. Then use $${coefT}\\ln x = \\ln ${xp}$.`,
          solution: [`$\\int \\frac{1}{y}\\,dy = \\int ${intR}\\,dx \\Rightarrow \\ln y = ${coefT}\\ln x + c$`,
            n === 1 ? 'So $y = e^c x = Ax$.' : `$\\ln y = \\ln ${xp} + c$, so $y = A${xp}$.`,
            `When $x = ${X0}$: $${Y0} = A \\times ${pow}$, so $A = ${A}$.`, `$y = ${A}${xp}$`]
        };
      }
    },
    {
      // Exam-style models: Newton's cooling, population growth, radioactive decay (clean multiples of the time)
      id: 'g-model', level: 3,
      make(r) {
        const type = r.pick(['cool', 'grow', 'decay']), j = r.pick([2, 3]), askTime = r.chance(0.5);
        if (type === 'cool') {
          const [obj, Ds] = r.pick([['A cup of coffee', [40, 48, 56, 64]], ['A bowl of soup', [48, 56, 64]], ['A metal bar', [56, 64, 72, 80]], ['A loaf of bread', [48, 56, 64, 72]]]);
          const R = r.pick([15, 18, 20, 22, 25]), D = r.pick(Ds), T1 = r.pick([4, 5, 6, 8, 10, 12]);
          const half = R + D / 2, target = R + D / 2 ** j, tj = j * T1;
          return {
            level: 3, calc: false,
            prompt: `${obj} at $${R + D}^\\circ$C is left to cool in a room at $${R}^\\circ$C. Its temperature, $\\theta^\\circ$C, $t$ minutes later, decreases at a rate proportional to the difference between $\\theta$ and $${R}$. After $${T1}$ minutes its temperature is $${half}^\\circ$C. `
              + (askTime ? `Find the time taken for its temperature to fall to $${target}^\\circ$C.` : `Find its temperature $${tj}$ minutes after it was left to cool.`),
            answer: askTime ? {type: 'number', value: tj, unit: 'min'} : {type: 'number', value: target, unit: '°C'},
            hint: `Write $\\frac{d\\theta}{dt} = -k(\\theta - ${R})$ and solve it. How does the gap above $${R}^\\circ$C change every $${T1}$ minutes?`,
            solution: [`$\\frac{d\\theta}{dt} = -k(\\theta - ${R}) \\Rightarrow \\ln(\\theta - ${R}) = -kt + c$`,
              `At $t = 0$: $c = \\ln ${D}$, so $\\theta = ${R} + ${D}e^{-kt}$.`,
              `At $t = ${T1}$: $${D}e^{-${T1}k} = ${D / 2}$, so $e^{-${T1}k} = \\frac{1}{2}$ and $k = \\frac{1}{${T1}}\\ln 2$.`,
              askTime ? `$${D}e^{-kt} = ${D / 2 ** j} \\Rightarrow e^{kt} = ${2 ** j}$, so $t = \\dfrac{\\ln ${2 ** j}}{k} = \\dfrac{${j}\\ln 2}{\\frac{1}{${T1}}\\ln 2} = ${tj}$ minutes.`
                : `At $t = ${tj}$: $e^{-kt} = e^{-${j}\\ln 2} = \\frac{1}{${2 ** j}}$, so $\\theta = ${R} + \\frac{${D}}{${2 ** j}} = ${target}^\\circ$C.`]
          };
        }
        if (type === 'grow') {
          const P0 = r.pick([200, 250, 400, 500, 800]), g = r.pick([2, 3, 4]), T1 = r.pick([2, 3, 4, 5, 6]);
          const ctx = r.pick([
            {noun: 'bacteria', unit: 'h', word: 'hours', text: 'The number of bacteria, $N$, in a culture increases at a rate proportional to $N$, where $t$ is the time in hours.'},
            {noun: 'rabbits', unit: 'year', word: 'years', text: 'The number of rabbits, $N$, on an island increases at a rate proportional to $N$, where $t$ is the time in years.'},
            {noun: 'insects', unit: 'day', word: 'days', text: 'The number of insects, $N$, in a colony increases at a rate proportional to $N$, where $t$ is the time in days.'}]);
          const Nj = P0 * g ** j, tj = j * T1;
          return {
            level: 3, calc: false,
            prompt: `${ctx.text} When $t = 0$, $N = ${P0}$, and when $t = ${T1}$, $N = ${tex.num(P0 * g)}$. `
              + (askTime ? `Find the value of $t$ when $N = ${tex.num(Nj)}$.` : `Find the value of $N$ when $t = ${tj}$.`),
            answer: askTime ? {type: 'number', value: tj, unit: ctx.unit} : {type: 'number', value: Nj},
            hint: `Write $\\frac{dN}{dt} = kN$, so $N = ${P0}e^{kt}$. What does $e^{${T1}k}$ equal?`,
            solution: [`$\\frac{dN}{dt} = kN \\Rightarrow \\ln N = kt + c$, so $N = ${P0}e^{kt}$.`,
              `At $t = ${T1}$: $${tex.num(P0 * g)} = ${P0}e^{${T1}k}$, so $e^{${T1}k} = ${g}$ and $k = \\frac{1}{${T1}}\\ln ${g}$.`,
              askTime ? `$${P0}e^{kt} = ${tex.num(Nj)} \\Rightarrow e^{kt} = ${g ** j} = ${g}^${j}$, so $kt = ${j}\\ln ${g}$ and $t = ${j} \\times ${T1} = ${tj}$ ${ctx.word}.`
                : `At $t = ${tj}$: $e^{kt} = e^{${j}\\ln ${g}} = ${g}^${j} = ${g ** j}$, so $N = ${P0} \\times ${g ** j} = ${tex.num(Nj)}$.`]
          };
        }
        const [p, q] = r.pick([[1, 2], [3, 4]]);
        const m0 = p === 1 ? r.pick([40, 48, 80, 96, 120, 160]) : r.pick([64, 128, 192, 256, 320]);
        const T1 = r.pick([2, 3, 4, 5, 10]), m1 = m0 * p / q, mj = m0 * p ** j / q ** j, tj = j * T1;
        const rT = tex.frac(p, q), rjT = tex.frac(p ** j, q ** j);
        return {
          level: 3, calc: false,
          prompt: `The mass, $m$ grams, of a radioactive substance decreases at a rate proportional to $m$, where $t$ is the time in days. When $t = 0$, $m = ${m0}$, and when $t = ${T1}$, $m = ${tex.num(m1)}$. `
            + (askTime ? `Find the value of $t$ when $m = ${tex.num(mj)}$.` : `Find the mass when $t = ${tj}$.`),
          answer: askTime ? {type: 'number', value: tj, unit: 'day'} : {type: 'number', value: mj, unit: 'g'},
          hint: `Write $\\frac{dm}{dt} = -km$, so $m = ${m0}e^{-kt}$. What does $e^{-${T1}k}$ equal?`,
          solution: [`$\\frac{dm}{dt} = -km \\Rightarrow \\ln m = -kt + c$, so $m = ${m0}e^{-kt}$.`,
            `At $t = ${T1}$: $${tex.num(m1)} = ${m0}e^{-${T1}k}$, so $e^{-${T1}k} = ${rT}$.`,
            askTime ? `$${m0}e^{-kt} = ${tex.num(mj)} \\Rightarrow e^{-kt} = ${rjT} = \\left(${rT}\\right)^${j} = \\left(e^{-${T1}k}\\right)^${j}$`
              : `At $t = ${tj}$: $e^{-kt} = \\left(e^{-${T1}k}\\right)^${j} = \\left(${rT}\\right)^${j} = ${rjT}$`,
            askTime ? `So $kt = ${j} \\times ${T1}k$, and $t = ${tj}$ days.` : `$m = ${m0} \\times ${rjT} = ${tex.num(mj)}$ g`]
        };
      }
    },
    {
      // A draining tank: dh/dt = −k√h, two conditions, then the time to empty or a depth
      id: 'g-tank', level: 3,
      make(r) {
        const a = r.int(4, 9), b = r.int(Math.max(2, a - 3), a - 1), s = r.pick([1, 2, 3]), T = (a - b) * s;
        let j = r.int(1, a - 1);
        if (j === a - b) j = j > 1 ? j - 1 : j + 1;
        const [what, short] = r.pick([['tank', 'tank'], ['cylindrical tank', 'tank'], ['water butt', 'water butt'], ['paddling pool', 'pool']]);
        const askEmpty = r.chance(0.5);
        const kT = s === 1 ? '2' : s === 2 ? '1' : '\\frac{2}{3}', ktT = s === 1 ? '2t' : s === 2 ? 't' : '\\frac{2}{3}t';
        return {
          level: 3, calc: false,
          prompt: `Water leaks out of a ${what}. The depth of the water is $h$ cm at time $t$ minutes, and $h$ decreases at a rate proportional to $\\sqrt{h}$. When $t = 0$, $h = ${a * a}$, and when $t = ${T}$, $h = ${b * b}$. `
            + (askEmpty ? `Find the time at which the ${short} becomes empty.` : `Find the depth of the water when $t = ${j * s}$.`),
          answer: askEmpty ? {type: 'number', value: a * s, unit: 'min'} : {type: 'number', value: (a - j) ** 2, unit: 'cm'},
          hint: 'Write $\\frac{dh}{dt} = -k\\sqrt{h}$ and separate: $\\int h^{-\\frac{1}{2}}\\,dh = \\int -k\\,dt$. Use both pieces of information to find the two constants.',
          solution: ['$\\frac{dh}{dt} = -k\\sqrt{h} \\Rightarrow \\int h^{-\\frac{1}{2}}\\,dh = \\int -k\\,dt$',
            `$2\\sqrt{h} = -kt + c$. At $t = 0$, $h = ${a * a}$: $c = 2 \\times ${a} = ${2 * a}$.`,
            `At $t = ${T}$, $h = ${b * b}$: $${2 * b} = ${2 * a} - ${T === 1 ? '' : T}k$, so $k = ${kT}$.`,
            askEmpty ? `Empty when $h = 0$: $0 = ${2 * a} - ${ktT}$, so $t = ${a * s}$ minutes.`
              : `At $t = ${j * s}$: $2\\sqrt{h} = ${2 * a} - ${2 * j} = ${2 * (a - j)}$, so $\\sqrt{h} = ${a - j}$ and $h = ${(a - j) ** 2}$ cm.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Two running pictures: the cooling tea, T = 20 + 80e^{-kt} (gap halves every 5 minutes), and the
  // gradient field of dy/dx = 2xy with its solution curves y = Ae^{x²} (blue) and y = 2e^{x²} (pink).
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: TEA_FIG,
        beats: [
          {say: 'A cup of tea at one hundred degrees is left in a room at twenty degrees. It cools quickly at first, then more slowly.',
            do: [{title: 'Differential equations'}, {text: 'Tea at $100^\\circ$C in a room at $20^\\circ$C.'},
              {draw: [{fn: TEA, domain: [0, 31], id: 'curve', color: 'blue'}, ROOM]}]},
          {say: 'The gradient of the curve is the rate of cooling. At the start it is steep: the tea is eighty degrees above the room.',
            do: [{draw: [{point: [0, 100], color: 'yellow'}, {seg: [[0, 100], [3.5, 61.18]], color: 'pink'}, {label: [5, 86], text: 'steep', color: 'pink', anchor: 'e'}]},
              {math: '\\text{gradient} = \\frac{dT}{dt}', id: 'g', note: 'rate of cooling'}]},
          {say: 'At forty degrees it is only twenty degrees above the room. The curve is flatter: it cools more slowly.',
            do: [{draw: [{point: [10, 40], color: 'yellow'}, {seg: [[6, 51.09], [14, 28.91]], color: 'green'}, {label: [12.5, 52], text: 'flatter', color: 'green', anchor: 'e'}]}]},
          {say: 'The rule: the rate of cooling is proportional to the gap between tea and room. That is a differential equation, and its solution is the curve.',
            do: [{math: '\\frac{dT}{dt} = -k(T - 20)', id: 'de', note: 'rate $\\propto$ gap'}, {math: 'T = 20 + 80e^{-kt}', id: 'sol', note: 'the curve'}, {box: 'sol'}]}
        ]
      },
      {
        chapter: 'Rates into equations',
        layout: 'board',
        beats: [
          {say: 'The rate of increase of N is proportional to N. Rate means d N by d t, and proportional means k times.',
            do: [{title: 'Rates into equations'}, {text: '“The rate of increase of $N$ is proportional to $N$.”'},
              {math: '\\frac{dN}{dt} = kN', id: 'a', note: '$k$ is a positive constant'}]},
          {say: 'V decreases at a rate proportional to root V. Decreasing means a minus sign, with k kept positive.',
            do: [{text: '“$V$ decreases at a rate proportional to $\\sqrt{V}$.”'}, {math: '\\frac{dV}{dt} = -k\\sqrt{V}', id: 'b', note: 'decreasing: minus sign'}]},
          {say: 'Inversely proportional means divide: a gradient inversely proportional to x squared is k over x squared.',
            do: [{text: '“The gradient is inversely proportional to $x^2$.”'}, {math: '\\frac{dy}{dx} = \\frac{k}{x^2}', id: 'c', note: 'inversely: divide'}]}
        ]
      },
      {
        chapter: 'A gradient everywhere',
        layout: 'split',
        figure: FIELD_FIG,
        beats: [
          {say: 'Here is a simpler one: d y by d x equals two x y. At the point one, one, the gradient is two.',
            do: [{title: 'A gradient at every point'}, {math: '\\frac{dy}{dx} = 2xy', id: 'de'},
              {math: '(1, 1):\\quad \\frac{dy}{dx} = 2 \\times 1 \\times 1 = 2', id: 'g'},
              {draw: [{point: [1, 1], color: 'yellow'}, {seg: tick(1, 1, 2, 80), color: 'pink'}]}]},
          {say: 'Draw a short gradient line at lots of points, and a pattern appears.',
            do: FIELD_PARTS.map(part => ({draw: part}))},
          {say: 'Any curve that follows these lines is a solution. Together they make the general solution.',
            do: [{clear: 'figure'}, {draw: FAMILY}, {text: 'Every curve that follows the lines: the **general solution**.'}]},
          {say: 'Knowing one point, here zero, two, picks out one curve: a particular solution.',
            do: [{draw: PARTICULAR}, {text: 'One known point, one curve: a **particular solution**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Separating the variables',
        layout: 'split',
        figure: FIELD_FIG,
        beats: [
          {say: 'Now find those curves with algebra. Divide by y, so every y is on the left.',
            do: [{title: 'Separating the variables'}, {draw: FAMILY_FAINT}, {math: '\\frac{dy}{dx} = 2xy', id: 'de'}, {math: '\\frac{1}{y}\\frac{dy}{dx} = 2x', id: 's1', note: 'divide by $y$'}]},
          {say: 'Integrate both sides with respect to x. The chain rule turns the left side into an integral in y.',
            do: [{math: '\\int \\frac{1}{y}\\,dy = \\int 2x\\,dx', id: 's2', note: 'separated'}]},
          {say: 'That gives the log of y on the left, and x squared on the right. One constant is enough.',
            do: [{math: '\\ln|y| = x^2 + c', id: 's3', note: 'one constant'}]},
          {say: 'Undo the log with e. Adding powers means multiplying: e to the c, times e to the x squared.',
            do: [{fade: 'de'}, {math: '|y| = e^{x^2 + c} = e^c e^{x^2}', id: 's4'}]},
          {say: 'e to the c is a constant: call it A. The general solution is y equals A e to the x squared.',
            do: [{math: 'y = Ae^{x^2}', id: 'gen', note: 'general solution'}, {box: 'gen'}, {draw: FAMILY}]},
          {say: 'A common slip is writing e to the x squared, plus c. The constant multiplies; it does not add.',
            do: [{fade: 's1'}, {fade: 's2'}, {math: 'y = e^{x^2} + c', id: 'w', note: 'wrong: $c$ multiplies'}, {strike: 'w'}]},
          {say: 'Now use the point: y is two when x is zero. So two equals A times e to the zero, and A is two.',
            do: [{math: '2 = Ae^0 \\Rightarrow A = 2', id: 'ic'}, {math: 'y = 2e^{x^2}', id: 'part', note: 'particular solution'}, {box: 'part'}, {draw: PARTICULAR}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. Solve d y by d x equals three x squared y, given that y is five when x is zero.',
            do: [{title: 'Your turn'}, {math: '\\frac{dy}{dx} = 3x^2y, \\quad y = 5 \\text{ when } x = 0', id: 'q'},
              {try: 'Solve $\\frac{dy}{dx} = 3x^2y$, given that $y = 5$ when $x = 0$.', seconds: 8}]},
          {say: 'Separate: the log of y is x cubed plus c, so y is A e to the x cubed. At zero, y is five, so A is five.',
            do: [{answer: '$y = 5e^{x^3}$'}, {fade: 'q'}, {math: '\\ln|y| = x^3 + c', id: 'a1', note: 'separate, integrate'},
              {math: 'y = Ae^{x^3}, \\quad 5 = Ae^0 \\Rightarrow A = 5', id: 'a2'}]},
          {say: 'Check by differentiating: three x squared, times five e to the x cubed, is three x squared y. It fits.',
            do: [{math: '\\frac{d}{dx}\\left(5e^{x^3}\\right) = 3x^2 \\times 5e^{x^3} = 3x^2y', id: 'chk', note: 'it fits'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: TEA_FIG,
        beats: [
          {say: 'Exam style. The tea starts at one hundred degrees, and is at sixty after five minutes. When does it reach thirty?',
            do: [{title: 'Exam-style: cooling'}, {math: 'T = 100 \\text{ at } t = 0, \\quad T = 60 \\text{ at } t = 5', id: 'giv'}, {text: 'Find $t$ when $T = 30$.', tone: 'accent'},
              {draw: [ROOM, {point: [0, 100], color: 'yellow', label: '$(0, 100)$', anchor: 'e'}, {point: [5, 60], color: 'yellow', label: '$(5, 60)$', anchor: 'ne'}]}]},
          {say: 'Separate the variables: one over T minus twenty, d T, equals minus k, d t.',
            do: [{math: '\\frac{dT}{dt} = -k(T - 20)', id: 'de'}, {math: '\\int \\frac{1}{T - 20}\\,dT = \\int -k\\,dt', id: 'e1'}]},
          {say: 'T stays above twenty, so no modulus is needed: the log of T minus twenty is minus k t plus c.',
            do: [{math: '\\ln(T - 20) = -kt + c', id: 'e2', note: '$T > 20$'}]},
          {say: 'At the start T is one hundred, so c is the log of eighty. So T is twenty plus eighty e to the minus k t.',
            do: [{math: 'c = \\ln 80', id: 'e3'}, {math: 'T = 20 + 80e^{-kt}', id: 'e4'}, {box: 'e4'}]},
          {say: 'After five minutes T is sixty, so e to the minus five k is a half. k is a fifth of the log of two.',
            do: [{clear: 'board'}, {math: '60 = 20 + 80e^{-5k}', id: 'f1'}, {math: 'e^{-5k} = \\tfrac{1}{2} \\Rightarrow k = \\tfrac{1}{5}\\ln 2', id: 'f2'}]},
          {say: 'So the gap above the room halves every five minutes: eighty, forty, twenty, ten.',
            do: [{draw: [{fn: TEA, domain: [0, 31], id: 'curve', color: 'blue'}, {point: [10, 40], color: 'pink'}, {point: [15, 30], color: 'pink'}]},
              {math: '80 \\to 40 \\to 20 \\to 10', id: 'gap', note: 'the gap halves'}]},
          {say: 'Thirty is ten above the room: an eighth of eighty. That is three halvings, so t is fifteen minutes.',
            do: [{math: '80e^{-kt} = 10 \\Rightarrow e^{kt} = 8', id: 'h1'}, {math: 't = \\frac{\\ln 8}{k} = \\frac{3\\ln 2}{\\frac{1}{5}\\ln 2} = 15', id: 'h2'}, {box: 'h2'},
              {draw: {seg: [[15, 30], [15, 0]], color: 'pink', dashed: true}}]},
          {say: 'In the long run, e to the minus k t tends to zero. The tea approaches room temperature, but never drops below it.',
            do: [{math: 'T \\to 20 \\text{ as } t \\to \\infty', id: 'lr', note: 'room temperature'}]}
        ]
      },
      {
        chapter: 'Watch out',
        layout: 'board',
        beats: [
          {say: 'Watch out. You cannot integrate two y with respect to x, because y depends on x. So y equals two x y plus c is wrong.',
            do: [{title: 'Watch out'}, {math: '\\frac{dy}{dx} = 2y', id: 'q'}, {math: 'y = 2xy + c', id: 'w', note: 'wrong: $y$ depends on $x$'}, {strike: 'w'}]},
          {say: 'Separate first: the log of y is two x plus c, so y equals A e to the two x.',
            do: [{math: '\\int \\frac{1}{y}\\,dy = \\int 2\\,dx \\Rightarrow \\ln|y| = 2x + c', id: 'r1'}, {math: 'y = Ae^{2x}', id: 'r2'}, {box: 'r2'}]},
          {say: 'Only products separate. e to the x plus y is e to the x times e to the y, so it separates. x plus y does not.',
            do: [{math: 'e^{x + y} = e^x \\times e^y', id: 'p1', note: 'a product: separates'}, {math: 'x + y', id: 'p2', note: 'a sum: does not separate'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: FIELD_FIG,
        beats: [
          {say: 'To recap. Turn words into an equation: rate means a derivative, proportional means k times, decreasing means minus.',
            do: [{title: 'Recap'}, {text: '**Words to equation:** rate → derivative, proportional → $k\\,\\times$, decreasing → minus sign.', id: 'r1'},
              {draw: [...FIELD_PARTS[0], ...FIELD_PARTS[1]]}, {draw: [...FIELD_PARTS[2], ...FIELD_PARTS[3]]}]},
          {say: 'Separate the variables, integrate both sides, and add one constant: the general solution, a family of curves.',
            do: [{fade: 'r1'}, {text: '**Separate**, integrate both sides, add **one** constant.'}, {math: 'y = Ae^{x^2}', id: 'gen', note: 'a family'}, {draw: FAMILY}]},
          {say: 'A given point fixes the constant and picks out one curve. Then answer the question in context.',
            do: [{fade: 'gen'}, {text: 'A given point fixes the constant. Answer **in context**.'}, {math: 'y = 2e^{x^2}', id: 'part', note: 'one curve'}, {draw: PARTICULAR}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
