// Quadratic, exponential and logarithmic models (0607 E3.1.2, E3.4, E3.5, E3.7): a quadratic from its roots or
// vertex plus one point, y = a(x − p)(x − q) and y = a(x − h)² + k; y = k × aˣ and y = aˣ + c fitted from points and
// their horizontal asymptote; logarithms as the inverse of aˣ (y = aˣ ⇔ x = logₐ y, the graph of logₐ x) and solving
// aˣ = b as log b ÷ log a, in growth, decay and compound-interest contexts. Rules of logarithms are not in 0607
// (removed from E3.7), and general translations of graphs belong to `graph-transforms`.
import {tex, plain, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** The factor that is zero at x = p, as TeX: (x − 3), (x + 2), or x when p = 0. */
const fac = p => (p === 0 ? 'x' : `(x ${p < 0 ? '+' : '-'} ${tex.num(Math.abs(p))})`);
/** The same factor in parser syntax. */
const facP = p => (p === 0 ? 'x' : `(x${p < 0 ? '+' : '-'}${Math.abs(p)})`);
/** x0 substituted into the factor for p: (0 + 1), (3 − 1), or (2) when p = 0. */
const sub = (x0, p) => (p === 0 ? `(${tex.num(x0)})` : `(${tex.num(x0)} ${p < 0 ? '+' : '-'} ${tex.num(Math.abs(p))})`);
/** A coefficient in front of a bracket: 1 → '', −1 → '-'. */
const lead = a => (a === 1 ? '' : a === -1 ? '-' : tex.num(a));
const leadP = a => (a === 1 ? '' : a === -1 ? '-' : `${a}*`);
/** " + 4", " - 4", or '' for 0. */
const plus = k => (k === 0 ? '' : ` ${k < 0 ? '-' : '+'} ${tex.num(Math.abs(k))}`);
const plusP = k => (k === 0 ? '' : `${k < 0 ? '-' : '+'}${Math.abs(k)}`);
/** (x − h)² as TeX; x² when h = 0. */
const sqr = h => (h === 0 ? 'x^2' : `${fac(h)}^2`);
const sqrP = h => (h === 0 ? 'x^2' : `${facP(h)}^2`);
/** a(x − p)(x − q), with a lone x first: 2x(x − 3). */
const rootsTex = (a, p, q) => (q === 0 ? `${lead(a)}${fac(q)}${fac(p)}` : `${lead(a)}${fac(p)}${fac(q)}`);
const rootsP = (a, p, q) => `${leadP(a)}${facP(p)}*${facP(q)}`;
const vertexTex = (a, h, k) => `${lead(a)}${sqr(h)}${plus(k)}`;
const vertexP = (a, h, k) => `${leadP(a)}${sqrP(h)}${plusP(k)}`;
/** k × aˣ + c as TeX and in parser syntax. */
const expTex = (k, a, c = 0) => `${k === 1 ? '' : `${tex.num(k)} \\times `}${tex.num(a)}^x${plus(c)}`;
const expP = (k, a, c = 0) => `${k === 1 ? '' : `${k}*`}${a}^x${plusP(c)}`;
/** Calculator display, cut (not rounded) to d places: 2.7268… */
const calc = (x, d = 4) => `${(Math.floor(x * 10 ** d) / 10 ** d).toFixed(d)}\\ldots`;
/** x to 3 significant figures, keeping trailing zeros (1.70). */
const sf3 = x => Number(x.toPrecision(3)).toPrecision(3);
/** Money to the cent. */
const money = v => roundTo(v, 2).toFixed(2);
/** Is b a whole power of a? */
const isPow = (a, b) => Math.abs(Math.log(b) / Math.log(a) - Math.round(Math.log(b) / Math.log(a))) < 1e-9;
/**
 * Axes figure for a practice card that shows every x in xs and y in ys (and the axes), with a little room for
 * labels. Grid every 1 across; every 1, 2 or 4 up depending on the height.
 */
function grid(xs, ys, items) {
  const lo = Math.min(...ys, 0), hi = Math.max(...ys, 0), m = Math.max(1.5, 0.12 * (hi - lo));
  const view = [Math.floor(Math.min(...xs, 0) - 1), Math.ceil(Math.max(...xs, 0) + 1), Math.floor(lo - m), Math.ceil(hi + m)];
  const h = view[3] - view[2];
  return {view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, h > 28 ? 4 : h > 14 ? 2 : 1], items};
}
/**
 * Label for a point (x0, y0) on a parabola with vertex at x = h, as [item props, extra x for the view]: across the
 * inside of the curve (clear of it), or outside when the inside would put it across the y-axis. Near a flat vertex
 * there is no clear side, so the point stays unlabelled (the prompt gives its coordinates in words).
 */
function side(x0, y0, h) {
  if (Math.abs(x0 - h) < 1) return [{}, []];
  let east = x0 < h;
  if (east && x0 < 0 && x0 > -1.8) east = false;
  else if (!east && x0 >= 0 && x0 < 1.8) east = true;   // west of x = 0 are the axis numbers
  return [{label: `$${pt(x0, y0)}$`, anchor: east ? 'e' : 'w'}, [east ? x0 + 1.8 : x0 - 1.8]];
}

export default {
  id: 'function-models',
  title: 'Quadratic, exponential and logarithmic models',
  unit: 'function-graphs',
  tier: 'intl-extended',
  requires: ['quadratics', 'gdc-graphs'],
  syllabus: {'0607': ['E3.1', 'E3.4', 'E3.5', 'E3.7']},
  summary: 'Rebuild the equation of a quadratic or exponential graph from its roots, vertex, points and asymptote, and use logarithms to solve equations where the unknown is a power.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Scientists, banks and engineers fit equations to what they can measure: a few points, a turning point, the level a curve settles at. Once you have the equation, you can predict: when an investment doubles, or when a population passes a target.',
    sections: [
      {
        title: 'A quadratic from its roots',
        body: [
          'At a **root** the curve crosses the $x$-axis, so $y = 0$ there. The factor $(x - p)$ is zero exactly when $x = p$, so a quadratic with roots $p$ and $q$ must be $y = a(x - p)(x - q)$.',
          'The number $a$ stretches the curve (and flips it when $a < 0$) without moving the roots, so the roots alone do not fix it. One more point does: substitute it and solve for $a$. The $y$-intercept is often the easiest point to use.',
          'If the question says the curve is $y = x^2 + bx + c$, then $a = 1$ and the roots are enough on their own.'
        ],
        formula: 'y = a(x - p)(x - q)',
        tip: 'Check your factors by putting the root in: for the root $x = 3$, $(x - 3)$ gives $0$ but $(x + 3)$ gives $6$.'
      },
      {
        title: 'A quadratic from its vertex',
        body: [
          'The turning point of a parabola is its **vertex**. In $y = a(x - h)^2 + k$, the bracket $(x - h)^2$ is $0$ when $x = h$ and positive everywhere else, so the curve turns at $(h, k)$.',
          'If $a > 0$ the curve is U-shaped and $(h, k)$ is its lowest point; if $a < 0$ it is ∩-shaped and $(h, k)$ is its highest point. As before, one more point gives $a$.'
        ],
        formula: 'y = a(x - h)^2 + k',
        tip: 'Sense check the sign of $a$: if the other point is below the vertex, the curve opens downwards and $a$ must be negative.'
      },
      {
        title: 'Exponential curves and asymptotes',
        body: [
          'In $y = k \\times a^x$ (with $a > 0$ and $a \\ne 1$), $y$ is multiplied by $a$ every time $x$ goes up by $1$: growth when $a > 1$, decay when $0 < a < 1$. At $x = 0$, $a^0 = 1$, so the curve crosses the $y$-axis at $(0, k)$.',
          'In one direction $a^x$ gets closer and closer to $0$ but never reaches it. A line that a curve approaches like this is an **asymptote**. For $y = k \\times a^x$ it is the $x$-axis, $y = 0$; adding $c$ lifts the whole curve, so $y = k \\times a^x + c$ (and $y = a^x + c$) has the asymptote $y = c$.',
          'Asymptotes can also be vertical: $y = \\dfrac{1}{x}$ and $y = \\log x$ both have $x = 0$ as an asymptote.'
        ],
        tip: 'An asymptote is a line, so write it as an equation: $y = 3$, not just $3$.'
      },
      {
        title: 'Logarithms undo powers',
        body: [
          'Since $2^3 = 8$, the **logarithm** of $8$ to base $2$ is $3$: $\\log_2 8 = 3$. In general $y = a^x$ and $x = \\log_a y$ say the same thing. With no base written, $\\log$ means base $10$, so $\\log 1000 = 3$.',
          'Because the log undoes the power, the graph of $y = \\log_a x$ is the graph of $y = a^x$ reflected in the line $y = x$: $(3, 8)$ on $y = 2^x$ becomes $(8, 3)$ on $y = \\log_2 x$. So the log graph passes through $(1, 0)$ and has the asymptote $x = 0$.',
          'To solve $a^x = b$ when $b$ is not a neat power of $a$, use $x = \\dfrac{\\log b}{\\log a}$ on a calculator.'
        ],
        formula: 'a^x = b \\iff x = \\log_a b = \\dfrac{\\log b}{\\log a}',
        tip: 'Type it as log(b) ÷ log(a), closing each bracket. $\\log(20 \\div 3)$ is a different number.'
      }
    ],
    keyFacts: [
      {label: 'Quadratic with roots $p$ and $q$', tex: 'y = a(x - p)(x - q)'},
      {label: 'Quadratic with vertex $(h, k)$', tex: 'y = a(x - h)^2 + k'},
      {label: 'Exponential through $(0, k)$, asymptote $y = 0$', tex: 'y = k \\times a^x'},
      {label: 'Asymptote of $y = a^x + c$', tex: 'y = c'},
      {label: 'A logarithm undoes a power', tex: 'y = a^x \\iff x = \\log_a y'},
      {label: 'Solving $a^x = b$', tex: 'x = \\dfrac{\\log b}{\\log a}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A quadratic from its roots',
      level: 1,
      question: 'The curve $y = x^2 + bx + c$ crosses the $x$-axis at $x = -2$ and $x = 4$. Find the values of $b$ and $c$.',
      steps: [
        {text: 'At a root $y = 0$. The factor $(x + 2)$ is zero when $x = -2$, and $(x - 4)$ is zero when $x = 4$, so both are factors.', tex: 'y = a(x + 2)(x - 4)'},
        {text: 'The $x^2$ term is just $x^2$, so $a = 1$.', tex: 'y = (x + 2)(x - 4)'},
        {text: 'Expand, so you can compare with $x^2 + bx + c$.', tex: 'y = x^2 - 4x + 2x - 8 = x^2 - 2x - 8'},
        {text: 'Read off the coefficients.', tex: 'b = -2, \\quad c = -8'},
        {text: 'Check with the root $x = 4$: $16 - 8 - 8 = 0$ $\\checkmark$'}
      ],
      answer: '$b = -2$, $c = -8$'
    },
    {
      title: 'A quadratic from its vertex',
      level: 2,
      question: 'A quadratic curve has its vertex at $(1, 4)$ and passes through the point $(3, -4)$. Find the equation of the curve.',
      steps: [
        {text: 'The vertex is given, so use the vertex form: the curve turns at $(h, k)$.', tex: 'y = a(x - h)^2 + k'},
        {text: 'Put in $h = 1$ and $k = 4$. The squared bracket is $0$ only at $x = 1$, so the curve turns there, at height $4$.', tex: 'y = a(x - 1)^2 + 4'},
        {text: 'Only $a$ is unknown, so one more point is enough. Substitute $x = 3$ and $y = -4$.', tex: '-4 = a(3 - 1)^2 + 4 = 4a + 4'},
        {text: 'Solve for $a$.', tex: '4a = -8, \\quad a = -2'},
        {text: 'Sense check: $a < 0$, so the curve is ∩-shaped and the vertex is its highest point. The point $(3, -4)$ is below the vertex, which fits.'}
      ],
      answer: '$y = -2(x - 1)^2 + 4$'
    },
    {
      title: 'Exam-style: fitting and using a growth model',
      level: 3,
      question: 'The number of bacteria, $N$, in a dish $t$ hours after the start of an experiment is modelled by $N = k \\times a^t$. At the start there are $400$ bacteria, and after $2$ hours there are $900$. (a) Find the values of $k$ and $a$. (b) Find the time it takes for the number of bacteria to reach $5000$. Give your answer correct to 3 significant figures.',
      steps: [
        {text: '(a) "At the start" means $t = 0$, and $a^0 = 1$, so the starting number is $k$ itself.', tex: '400 = k \\times a^0 = k'},
        {text: 'Now use $t = 2$ and divide by $400$ to get the power on its own.', tex: '900 = 400 \\times a^2 \\quad\\Rightarrow\\quad a^2 = 2.25'},
        {text: 'A growth factor is positive, so take the positive square root.', tex: 'a = \\sqrt{2.25} = 1.5'},
        {text: '(b) Set $N = 5000$ and divide by $400$.', tex: '400 \\times 1.5^t = 5000 \\quad\\Rightarrow\\quad 1.5^t = 12.5'},
        {text: 'The unknown is a power, so use logs: $a^t = b$ gives $t = \\dfrac{\\log b}{\\log a}$.', tex: 't = \\dfrac{\\log 12.5}{\\log 1.5} = 6.2292\\ldots'},
        {text: 'Round to 3 significant figures, then check: $400 \\times 1.5^{6.23} \\approx 5002$, close to $5000$ $\\checkmark$', tex: 't = 6.23 \\text{ hours}'}
      ],
      answer: '(a) $k = 400$, $a = 1.5$ (b) $6.23$ hours (3 s.f.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Roots $1$ and $3$, so $y = a(x + 1)(x + 3)$.',
      right: '$y = a(x - 1)(x - 3)$: the root $x = p$ gives the factor $(x - p)$.',
      why: 'A root makes its factor zero. Test $x = 1$ in $(x + 1)$: you get $2$, not $0$. The curve $y = (x + 1)(x + 3)$ crosses the $x$-axis at $-1$ and $-3$ instead.'
    },
    {
      wrong: 'Leaving out $a$: roots $1$ and $3$ and $y$-intercept $6$, so $y = (x - 1)(x - 3)$.',
      right: 'Use the extra point to find $a$: $6 = a(0 - 1)(0 - 3) = 3a$, so $a = 2$ and $y = 2(x - 1)(x - 3)$.',
      why: 'Every curve $y = a(x - 1)(x - 3)$ has the same roots. Test $x = 0$ in $(x - 1)(x - 3)$: you get $3$, not $6$, so that curve misses the given point.'
    },
    {
      wrong: 'Solving $3^x = 20$ by typing $\\log(20 \\div 3)$ and getting $x = 0.824$.',
      right: '$x = \\dfrac{\\log 20}{\\log 3} = 2.73$ (3 s.f.): type log(20) ÷ log(3), closing the first bracket before you divide.',
      why: 'Dividing two logs is not the log of a division. Check: $3^{0.824} \\approx 2.47$, nowhere near $20$, but $3^{2.73} \\approx 20.1$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The curve $y = x^2 + bx + c$ crosses the $x$-axis at $x = 2$ and $x = 5$. Find the equation of the curve.',
      answer: {type: 'expr', value: '(x-2)(x-5)', vars: ['x']},
      hint: 'Each root gives a factor that is zero there. The $x^2$ term is just $x^2$, so $a = 1$.',
      solution: ['$x = 2$ gives the factor $(x - 2)$, and $x = 5$ gives $(x - 5)$.', '$y = (x - 2)(x - 5) = x^2 - 7x + 10$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The curve $y = x^2 + bx + c$ has its vertex at $(3, -2)$. Write down the equation of the curve.',
      answer: {type: 'expr', value: '(x-3)^2-2', vars: ['x']},
      hint: 'With $a = 1$, a vertex at $(h, k)$ gives $y = (x - h)^2 + k$.',
      solution: ['A vertex at $(h, k)$ gives $y = (x - h)^2 + k$ when $a = 1$.', '$y = (x - 3)^2 - 2$, which expands to $y = x^2 - 6x + 7$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Find the value of $\\log_2 32$.',
      answer: {type: 'number', value: 5},
      hint: 'Ask yourself: $2$ to the power what gives $32$?',
      solution: ['$2 \\times 2 \\times 2 \\times 2 \\times 2 = 32$, so $2^5 = 32$.', 'So $\\log_2 32 = 5$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Write down the equation of the asymptote of the graph of $y = 3^x + 2$.',
      answer: {type: 'mcq', choices: ['$y = 2$', '$y = 0$', '$x = 2$', '$y = 3$'], correct: 0,
        why: {1: '$y = 0$ is the asymptote of $y = 3^x$. Adding $2$ lifts the whole curve, asymptote included, up by $2$.',
          2: 'The curve levels off towards a horizontal line, so the asymptote is $y = \\ldots$, not a vertical line $x = \\ldots$.',
          3: 'The $3$ is the base: it sets how fast the curve grows, not the level it settles towards.'}},
      hint: 'As $x$ becomes very negative, $3^x$ gets closer and closer to $0$. What does $y$ get close to?',
      solution: ['As $x$ becomes very negative, $3^x$ gets closer to $0$ but never reaches it.', 'So $y = 3^x + 2$ gets closer to $0 + 2 = 2$: the asymptote is $y = 2$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write down the coordinates of the point where the graph of $y = \\log x$ crosses the $x$-axis.',
      answer: {type: 'point', value: [1, 0]},
      hint: 'On the $x$-axis $y = 0$. Rewrite $\\log x = 0$ as a power of $10$.',
      solution: ['On the $x$-axis $y = 0$, so $\\log x = 0$.', '$y = \\log x$ means $x = 10^y$, so $x = 10^0 = 1$.', 'The point is $(1, 0)$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'What is the equation of the vertical asymptote of the graph of $y = \\log_2 x$?',
      answer: {type: 'mcq', choices: ['$x = 0$', '$y = 0$', '$x = 1$', '$y = 1$'], correct: 0,
        why: {1: '$y = 0$ is the asymptote of $y = 2^x$. The log graph is its reflection in $y = x$, which swaps it to $x = 0$.',
          2: 'The graph crosses the $x$-axis at $x = 1$. An asymptote is a line the graph approaches but never reaches.',
          3: 'The graph keeps rising, slowly, for ever: it never levels off at $y = 1$. And a horizontal line is not vertical.'}},
      hint: 'You can only take the log of a positive number. What happens to $\\log_2 x$ as $x$ gets close to $0$?',
      solution: ['$\\log_2 x$ only exists for $x > 0$, and as $x$ gets closer to $0$, $\\log_2 x$ becomes very large and negative.', 'So the graph runs down alongside the $y$-axis without touching it: the asymptote is $x = 0$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'A quadratic curve crosses the $x$-axis at $x = 1$ and $x = 3$, and crosses the $y$-axis at $(0, 6)$. Which is its equation?',
      answer: {type: 'mcq', choices: ['$y = 2(x - 1)(x - 3)$', '$y = 2(x + 1)(x + 3)$', '$y = (x - 1)(x - 3)$', '$y = 6(x - 1)(x - 3)$'], correct: 0,
        why: {1: 'Wrong signs: at $x = 1$, $(x + 1) = 2$, not $0$. This curve crosses at $-1$ and $-3$.',
          2: 'The roots are right, but at $x = 0$ this gives $(-1)(-3) = 3$, not $6$. You still need to find $a$.',
          3: 'The $6$ is the $y$-intercept, not $a$: at $x = 0$ this gives $6 \\times 3 = 18$.'}},
      hint: 'Start from $y = a(x - 1)(x - 3)$ and put $x = 0$, $y = 6$ in to find $a$.',
      solution: ['Roots $1$ and $3$: $y = a(x - 1)(x - 3)$.', 'At $(0, 6)$: $6 = a(-1)(-3) = 3a$, so $a = 2$.', '$y = 2(x - 1)(x - 3)$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The diagram shows a quadratic curve. It crosses the $x$-axis at $x = -1$ and $x = 4$, and the $y$-axis at $(0, -8)$. Find the equation of the curve.',
      figure: {view: [-3, 6, -14, 6], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, 2], items: [
        {fn: '2*(x+1)*(x-4)', color: 'blue'},
        {point: [-1, 0], color: 'pink'}, {point: [4, 0], color: 'pink'},
        {point: [0, -8], color: 'pink', label: '$(0, -8)$', anchor: 'ne'}]},
      answer: {type: 'expr', value: '2(x+1)(x-4)', vars: ['x']},
      hint: 'Write $y = a(\\ldots)(\\ldots)$ using the roots, then use the $y$-intercept to find $a$.',
      solution: ['Roots $-1$ and $4$: $y = a(x + 1)(x - 4)$.', 'At $(0, -8)$: $-8 = a(0 + 1)(0 - 4) = -4a$, so $a = 2$.', '$y = 2(x + 1)(x - 4)$, or $y = 2x^2 - 6x - 8$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A quadratic curve has its vertex at $(-1, 5)$ and passes through the point $(1, -3)$. Its equation is $y = a(x + 1)^2 + 5$. Find the value of $a$.',
      figure: {view: [-4, 3, -5, 7], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1, items: [
        {fn: '-2*(x+1)^2+5', color: 'blue'},
        {point: [-1, 5], color: 'pink', label: '$(-1, 5)$', anchor: 'n'},
        {point: [1, -3], color: 'pink', label: '$(1, -3)$', anchor: 'e'}]},
      answer: {type: 'number', value: -2},
      hint: 'Substitute $x = 1$ and $y = -3$ into the equation, then solve for $a$.',
      solution: ['$-3 = a(1 + 1)^2 + 5 = 4a + 5$', '$4a = -8$, so $a = -2$.', 'The curve is ∩-shaped, so a negative $a$ is what you should expect.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The curve $y = k \\times a^x$ passes through the points $(0, 5)$ and $(1, 15)$. Find the equation of the curve.',
      answer: {type: 'expr', value: '5*3^x', vars: ['x']},
      hint: 'At $x = 0$, $a^0 = 1$. What does the first point tell you about $k$?',
      solution: ['At $x = 0$: $5 = k \\times a^0 = k$, so $k = 5$.', 'At $x = 1$: $15 = 5 \\times a$, so $a = 3$.', '$y = 5 \\times 3^x$']
    },
    {
      id: 'q11', level: 2, calc: true,
      prompt: 'Solve $2^x = 12$. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(12) / Math.log(2), sf: 3},
      hint: 'The unknown is a power, so use logs: $a^x = b$ gives $x = \\dfrac{\\log b}{\\log a}$.',
      solution: ['$x = \\log_2 12 = \\dfrac{\\log 12}{\\log 2}$', '$= 3.5849\\ldots$', '$x = 3.58$ (3 s.f.). It lies between $3$ and $4$, as $2^3 = 8$ and $2^4 = 16$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The point $(4, 81)$ lies on the curve $y = 3^x$. Write down the coordinates of the matching point on the curve $y = \\log_3 x$.',
      answer: {type: 'point', value: [81, 4]},
      hint: 'The log curve undoes the power: its inputs and outputs are swapped.',
      solution: ['$3^4 = 81$, so $\\log_3 81 = 4$.', 'The point is $(81, 4)$: the reflection of $(4, 81)$ in the line $y = x$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'The graph of $y = \\log_a x$ passes through the point $(25, 2)$. Find the value of $a$.',
      answer: {type: 'number', value: 5},
      hint: 'Use the fact that $y = \\log_a x$ means the same as $x = a^y$, with the coordinates of the point.',
      solution: ['$2 = \\log_a 25$ means $a^2 = 25$.', 'The base of a log is positive, so $a = 5$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The diagram shows the graph of $y = f(x)$, where $f(x)$ is a quadratic function. The graph crosses the $x$-axis at $x = -2$ and $x = 3$, and the $y$-axis at $(0, 12)$. Find $f(x)$, giving your answer in the form $ax^2 + bx + c$.',
      figure: {view: [-4, 5, -6, 16], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, 2], items: [
        {fn: '-2*(x+2)*(x-3)', color: 'blue', label: '$y = f(x)$', labelAt: 2.6},
        {point: [-2, 0], color: 'pink'}, {point: [3, 0], color: 'pink'},
        {point: [0, 12], color: 'pink', label: '$(0, 12)$', anchor: 'nw'}]},
      answer: {type: 'expr', value: '-2x^2+2x+12', vars: ['x'], form: 'expanded'},
      hint: 'Use the roots to write $f(x) = a(\\ldots)(\\ldots)$, find $a$ from the $y$-intercept, then expand.',
      solution: ['Roots $-2$ and $3$: $f(x) = a(x + 2)(x - 3)$.', 'At $(0, 12)$: $12 = a(2)(-3) = -6a$, so $a = -2$.', '$f(x) = -2(x + 2)(x - 3) = -2(x^2 - x - 6)$', '$f(x) = -2x^2 + 2x + 12$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A quadratic curve has its vertex at $(3, -8)$ and passes through the point $(0, 10)$. Find the $x$-coordinates of the points where the curve crosses the $x$-axis.',
      answer: {type: 'set', values: [1, 5]},
      hint: 'Use the vertex form $y = a(x - h)^2 + k$ and the point to find $a$. Then set $y = 0$.',
      solution: ['Vertex form: $y = a(x - 3)^2 - 8$.', 'At $(0, 10)$: $10 = a(0 - 3)^2 - 8 = 9a - 8$, so $9a = 18$ and $a = 2$.', 'On the $x$-axis $y = 0$: $2(x - 3)^2 - 8 = 0$, so $(x - 3)^2 = 4$.', '$x - 3 = \\pm 2$, so $x = 1$ or $x = 5$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The graph of $y = a^x + c$, where $a > 0$, has the asymptote $y = -3$ and passes through the point $(2, 13)$. Find the equation of the graph.',
      figure: {view: [-3, 3, -5, 15], axes: true, grid: true, axisLabels: ['x', 'y'], ticks: [1, 2], items: [
        {fn: '4^x-3', color: 'blue'},
        {fn: '-3', color: 'yellow', dashed: true, label: '$y = -3$', labelAt: -2},
        {point: [2, 13], color: 'pink', label: '$(2, 13)$', anchor: 'w'}]},
      answer: {type: 'expr', value: '4^x-3', vars: ['x']},
      hint: 'As $x$ becomes very negative, $a^x$ gets close to $0$, so $y$ gets close to $c$. That gives $c$; the point then gives $a$.',
      solution: ['$a^x$ gets close to $0$, so $y$ gets close to $c$. The asymptote $y = -3$ means $c = -3$.', 'At $(2, 13)$: $13 = a^2 - 3$, so $a^2 = 16$ and $a = 4$ (as $a > 0$).', '$y = 4^x - 3$']
    },
    {
      id: 'q17', level: 3, calc: true,
      prompt: 'The population of a town is modelled by $P = 4000 \\times 1.03^t$, where $t$ is the number of years after 2020. In which year does the model first give a population of more than $6000$?',
      answer: {type: 'number', value: 2034},
      hint: 'Solve $4000 \\times 1.03^t = 6000$ first. Then decide which whole number of years is the first one over.',
      solution: ['$4000 \\times 1.03^t = 6000$, so $1.03^t = 1.5$.', '$t = \\dfrac{\\log 1.5}{\\log 1.03} = 13.71\\ldots$', 'After $13$ years: $4000 \\times 1.03^{13} = 5874$ (not enough). After $14$ years: $4000 \\times 1.03^{14} = 6050$.', 'So the first year is $2020 + 14 = 2034$.']
    },
    {
      id: 'q18', level: 3, calc: true,
      prompt: 'The value of a car, $\\$V$, $t$ years after it was bought is modelled by $V = 18\\,000 \\times 0.85^t$. Find how long it takes for the car to lose half of its value. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(0.5) / Math.log(0.85), sf: 3, unit: 'years'},
      hint: 'Half of the value is $\\$9000$. Solve $18\\,000 \\times 0.85^t = 9000$: divide first, then use logs.',
      solution: ['$18\\,000 \\times 0.85^t = 9000$, so $0.85^t = 0.5$.', '$t = \\dfrac{\\log 0.5}{\\log 0.85} = 4.2650\\ldots$', '$t = 4.27$ years (3 s.f.)']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Logs of exact powers, and the inverse: log_a x = n
      id: 'g-log-eval', level: 1,
      make(r) {
        const a = r.pick([2, 2, 3, 3, 4, 5, 10]);
        const top = {2: 6, 3: 4, 4: 3, 5: 3, 10: 4}[a];
        const L = a === 10 ? '\\log' : `\\log_{${a}}`;
        const mode = r.pick(['log', 'log', 'inv', 'frac']);
        if (mode === 'inv') {
          const n = r.int(2, top), N = a ** n;
          return {
            level: 1, calc: false,
            prompt: `Given that $${L} x = ${n}$, find the value of $x$.`,
            answer: {type: 'number', value: N},
            hint: `$y = a^x$ and $x = \\log_a y$ say the same thing. Rewrite $${L} x = ${n}$ as a power${a === 10 ? ' (no base written means base $10$)' : ''}.`,
            solution: [`$${L} x = ${n}$ means $x = ${a}^{${n}}$.`, `$x = ${tex.num(N)}$`]
          };
        }
        if (mode === 'frac') {
          const n = r.pick([0, -1, -2]), d = a ** -n;
          const N = n === 0 ? '1' : `\\dfrac{1}{${d}}`;
          return {
            level: 1, calc: false,
            prompt: `Find the value of $${L} ${N}$.`,
            answer: {type: 'number', value: n},
            hint: n === 0 ? `Which power of $${a}$ gives $1$?` : 'A fraction $\\dfrac{1}{a^m}$ can be written as a power with a negative index: $a^{-m}$.',
            solution: n === 0 ? [`Any positive number to the power $0$ is $1$: $${a}^0 = 1$.`, `So $${L} 1 = 0$.`]
              : [`$${N} = ${n === -1 ? `${a}^{-1}` : `\\dfrac{1}{${a}^2} = ${a}^{-2}`}$`, `So $${L} ${N} = ${n}$.`]
          };
        }
        const n = r.int(2, top), N = a ** n;
        return {
          level: 1, calc: false,
          prompt: `Find the value of $${L} ${tex.num(N)}$.`,
          answer: {type: 'number', value: n},
          hint: `Ask yourself: $${a}$ to the power what gives $${tex.num(N)}$?${a === 10 ? ' (No base written means base $10$.)' : ''}`,
          solution: [`$${a}^{${n}} = ${tex.num(N)}$`, `So $${L} ${tex.num(N)} = ${n}$.`]
        };
      }
    },
    {
      // y = x² + bx + c from its roots or its vertex (a = 1)
      id: 'g-quad-a1', level: 1,
      make(r) {
        if (r.chance(0.55)) {
          let p = r.int(-5, 5), q = r.int(-5, 6);
          while (q === p) q = r.int(-5, 6);
          if (p > q) [p, q] = [q, p];
          const b = -(p + q), c = p * q;
          const mode = c !== 0 && r.chance(0.4) ? 'c' : b !== 0 && r.chance(0.3) ? 'b' : 'eq';
          return {
            level: 1, calc: false,
            prompt: `The curve $y = x^2 + bx + c$ crosses the $x$-axis at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$. ${mode === 'eq' ? 'Find the equation of the curve.' : `Find the value of $${mode}$.`}`,
            answer: mode === 'eq' ? {type: 'expr', value: rootsP(1, p, q), vars: ['x']} : {type: 'number', value: mode === 'b' ? b : c},
            hint: 'The root $x = p$ gives the factor $(x - p)$. The $x^2$ term is just $x^2$, so $a = 1$.',
            solution: [`Each root gives a factor that is zero there, and $a = 1$: $y = ${rootsTex(1, p, q)}$.`, `Expanding: $y = ${tex.poly([1, b, c])}$.`,
              ...(mode === 'eq' ? [] : [`So $${mode} = ${tex.num(mode === 'b' ? b : c)}$.`])]
          };
        }
        const h = r.nonzero(-4, 5), k = r.nonzero(-6, 6), c = h * h + k;
        const mode = c !== 0 && r.chance(0.4) ? 'c' : 'eq';
        return {
          level: 1, calc: false,
          prompt: `The curve $y = x^2 + bx + c$ has its vertex at $${pt(h, k)}$. ${mode === 'eq' ? 'Write down the equation of the curve.' : 'Find the value of $c$.'}`,
          answer: mode === 'eq' ? {type: 'expr', value: vertexP(1, h, k), vars: ['x']} : {type: 'number', value: c},
          hint: 'With $a = 1$, a vertex at $(h, k)$ gives $y = (x - h)^2 + k$.',
          solution: [`With $a = 1$, the vertex $${pt(h, k)}$ gives $y = ${vertexTex(1, h, k)}$.`,
            `Expanding: $y = ${tex.poly([1, -2 * h, h * h])}${plus(k)} = ${tex.poly([1, -2 * h, c])}$.`,
            ...(mode === 'eq' ? [] : [`So $c = ${tex.num(c)}$.`])]
        };
      }
    },
    {
      // Features of y = k·aˣ + c: asymptote, y-intercept, a value
      id: 'g-exp-features', level: 1,
      make(r) {
        const a = r.pick([2, 2, 3, 4, 0.5]);
        const k = a === 0.5 ? r.pick([4, 8, 12]) : r.pick([1, 2, 3, 5]);
        const c = r.int(-6, 6);
        const eq = `y = ${expTex(k, a, c)}`, A = tex.num(a), kx = k === 1 ? '' : `${k} \\times `;
        const mode = r.pick(['asym', 'asym', 'yint', 'value']);
        if (mode === 'asym') {
          const way = a > 1 ? 'becomes very negative' : 'becomes very large';
          return {
            level: 1, calc: false,
            prompt: `Write down the equation of the asymptote of the graph of $${eq}$.`,
            answer: {type: 'number', value: c},
            hint: `As $x$ ${way}, what happens to $${A}^x$?`,
            solution: [`As $x$ ${way}, $${A}^x$ gets closer and closer to $0$ without reaching it${k === 1 ? '' : `, and so does $${kx}${A}^x$`}.`,
              `So $y$ gets closer and closer to $${tex.num(c)}$: the asymptote is $y = ${tex.num(c)}$.`]
          };
        }
        if (mode === 'yint') {
          return {
            level: 1, calc: false,
            prompt: `Find the coordinates of the point where the graph of $${eq}$ crosses the $y$-axis.`,
            answer: {type: 'point', value: [0, k + c]},
            hint: `On the $y$-axis $x = 0$. What is $${A}^0$?`,
            solution: [`On the $y$-axis $x = 0$, and $${A}^0 = 1$.`, `$y = ${k === 1 ? '1' : `${k} \\times 1`}${plus(c)} = ${tex.num(k + c)}$, so the point is $${pt(0, k + c)}$.`]
          };
        }
        const x0 = a === 2 ? r.pick([2, 3, 4]) : 2, y = k * a ** x0 + c;
        return {
          level: 1, calc: false,
          prompt: `For $${eq}$, find the value of $y$ when $x = ${x0}$.`,
          answer: {type: 'number', value: y},
          hint: `Work out the power first: $${A}^{${x0}}$. Then multiply${c ? ', then add or subtract' : ''}.`,
          solution: [`$y = ${[`${kx}${A}^{${x0}}${plus(c)}`, ...(k === 1 && c === 0 ? [] : [`${kx}${tex.num(a ** x0)}${plus(c)}`]), tex.num(y)].join(' = ')}$`]
        };
      }
    },
    {
      // A quadratic from its roots and one more point
      id: 'g-quad-roots', level: 2,
      make(r) {
        const p = r.int(-4, 3), q = Math.min(p + r.int(2, 6), 5);
        const x0 = p === 0 || q === 0 ? (r.chance(0.5) ? q + 1 : p - 1) : 0;
        const m = (x0 - p) * (x0 - q);
        let a = r.pick([-3, -2, -1, 1, 2, 3]);
        while (Math.abs(a * m) > 24) a = a > 0 ? a - 1 : a + 1;
        const y0 = a * m, askA = r.chance(0.4), fig = r.chance(0.5);
        const where = `crosses the $x$-axis at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$, and passes through the point $${pt(x0, y0)}$`;
        const ask = askA ? `Its equation is $y = a${fac(p)}${fac(q)}$. Find the value of $a$.` : 'Find the equation of the curve.';
        const h = (p + q) / 2, yv = a * (h - p) * (h - q), [lab, lx] = side(x0, y0, h);
        return {
          level: 2, calc: false,
          prompt: fig ? `The diagram shows a quadratic curve. It ${where}. ${ask}` : `A quadratic curve ${where}. ${ask}`,
          ...(fig ? {figure: grid([p, q, x0, ...lx], [0, y0, yv], [{fn: rootsP(a, p, q), color: 'blue'}, {point: [p, 0], color: 'pink'}, {point: [q, 0], color: 'pink'},
            {point: [x0, y0], color: 'pink', ...lab}])} : {}),
          answer: askA ? {type: 'number', value: a} : {type: 'expr', value: rootsP(a, p, q), vars: ['x']},
          hint: askA ? 'Substitute the coordinates of the point that is not a root, then solve for $a$.' : 'The root $x = p$ gives the factor $(x - p)$. Then use the other point to find $a$.',
          solution: [`Each root gives a factor that is zero there: $y = a${fac(p)}${fac(q)}$.`,
            `Substitute $${pt(x0, y0)}$: $${tex.num(y0)} = a${sub(x0, p)}${sub(x0, q)} = ${lead(m)}a$.`,
            askA ? `So $a = ${tex.num(a)}$.` : `So $a = ${tex.num(a)}$ and $y = ${rootsTex(a, p, q)}$, or $y = ${tex.poly([a, -a * (p + q), a * p * q])}$.`]
        };
      }
    },
    {
      // A quadratic from its vertex and one more point
      id: 'g-quad-vertex', level: 2,
      make(r) {
        const h = r.int(-3, 4), k = r.int(-6, 6);
        let a = r.pick([-3, -2, -1, 1, 2, 3]);
        const d = r.pick([1, 2, -1, -2, 3, -3]);
        if (Math.abs(d) === 3 && Math.abs(a) === 3) a = (a / 3) * 2;
        const x0 = h + d, y0 = a * d * d + k, askA = r.chance(0.5), fig = r.chance(0.4);
        const given = `A quadratic curve has its vertex at $${pt(h, k)}$ and passes through the point $${pt(x0, y0)}$.`;
        const [lab, lx] = side(x0, y0, h);
        return {
          level: 2, calc: false,
          prompt: askA ? `${given} Its equation is $y = a${sqr(h)}${plus(k)}$. Find the value of $a$.` : `${given} Find the equation of the curve.`,
          ...(fig ? {figure: grid([h, x0, h - d, ...lx], [k, y0], [{fn: vertexP(a, h, k), color: 'blue'},
            {point: [h, k], color: 'pink', label: `$${pt(h, k)}$`, anchor: (a > 0 ? 's' : 'n') + (h < 0 && h > -1.8 ? 'w' : h >= 0 && h < 1.8 ? 'e' : '')},
            {point: [x0, y0], color: 'pink', ...lab}])} : {}),
          answer: askA ? {type: 'number', value: a} : {type: 'expr', value: vertexP(a, h, k), vars: ['x']},
          hint: askA ? 'Substitute the coordinates of the other point, then solve for $a$.' : 'Use $y = a(x - h)^2 + k$ with the vertex, then substitute the other point to find $a$.',
          solution: [`Vertex $${pt(h, k)}$: $y = a${sqr(h)}${plus(k)}$.`,
            `Substitute $${pt(x0, y0)}$: $${tex.num(y0)} = a${sub(x0, h)}^2${plus(k)} = ${lead(d * d)}a${plus(k)}$.`,
            d * d === 1
              ? (askA ? `$a = ${tex.num(a)}$.` : `$a = ${tex.num(y0 - k)}$, so $y = ${vertexTex(a, h, k)}$.`)
              : `$${lead(d * d)}a = ${tex.num(y0 - k)}$, so $a = ${tex.num(a)}$${askA ? '.' : `, and $y = ${vertexTex(a, h, k)}$.`}`,
            `Check: $a ${a > 0 ? '> 0' : '< 0'}$, so the vertex is the ${a > 0 ? 'lowest' : 'highest'} point, and $${pt(x0, y0)}$ is ${a > 0 ? 'above' : 'below'} it $\\checkmark$`]
        };
      }
    },
    {
      // Fit y = k·aˣ from two points, or y = aˣ + c from its asymptote and a point
      id: 'g-exp-fit', level: 2,
      make(r) {
        const mode = r.pick(['k0', 'k0', 'k12', 'shift', 'shift', 'decay']);
        if (mode === 'shift') {
          const a = r.pick([2, 3, 4, 5]), c = r.nonzero(-5, 5), n = r.pick([1, 2]), y1 = a ** n + c;
          const askA = r.chance(0.5), fig = r.chance(0.5);
          return {
            level: 2, calc: false,
            prompt: `The graph of $y = a^x + c$, where $a > 0$, has the asymptote $y = ${c}$ and passes through the point $${pt(n, y1)}$. ${askA ? 'Find the value of $a$.' : 'Find the equation of the graph.'}`,
            ...(fig ? {figure: grid([-3, n + 0.5], [c, y1], [{fn: expP(1, a, c), color: 'blue'},
              {fn: String(c), color: 'yellow', dashed: true, label: `$y = ${c}$`, labelAt: -2.5},
              {point: [n, y1], color: 'pink', label: `$${pt(n, y1)}$`, anchor: 'w'}])} : {}),
            answer: askA ? {type: 'number', value: a} : {type: 'expr', value: expP(1, a, c), vars: ['x']},
            hint: 'As $x$ becomes very negative, $a^x$ gets close to $0$. So what does $y$ get close to?',
            solution: [`$a^x$ gets close to $0$, so $y$ gets close to $c$: the asymptote $y = ${c}$ means $c = ${c}$.`,
              `At $${pt(n, y1)}$: $${y1} = ${n === 1 ? 'a' : 'a^2'}${plus(c)}$, so $${n === 1 ? 'a' : 'a^2'} = ${a ** n}$${n === 2 ? ` and $a = ${a}$ (as $a > 0$)` : ''}.`,
              ...(askA ? [] : [`$y = ${expTex(1, a, c)}$`])]
          };
        }
        if (mode === 'decay') {
          const k = r.pick([8, 12, 16, 20, 24, 40]);
          return {
            level: 2, calc: false,
            prompt: `The curve $y = k \\times a^x$, where $0 < a < 1$, passes through the points $${pt(0, k)}$ and $${pt(2, k / 4)}$. Find the equation of the curve.`,
            answer: {type: 'expr', value: expP(k, 0.5), vars: ['x']},
            hint: 'Put $x = 0$ first: $a^0 = 1$, so the first point gives you $k$ straight away.',
            solution: [`At $x = 0$: $${k} = k \\times a^0 = k$, so $k = ${k}$.`, `At $x = 2$: $${k / 4} = ${k} \\times a^2$, so $a^2 = \\dfrac{1}{4}$ and $a = \\dfrac{1}{2}$.`,
              `$y = ${k} \\times 0.5^x$, which can also be written $y = ${k} \\times \\left(\\tfrac{1}{2}\\right)^x$.`]
          };
        }
        if (mode === 'k12') {
          const a = r.pick([2, 3, 4]), k = r.int(2, 5), y1 = k * a, y2 = k * a * a;
          return {
            level: 2, calc: false,
            prompt: `The curve $y = k \\times a^x$ passes through the points $${pt(1, y1)}$ and $${pt(2, y2)}$. Find the equation of the curve.`,
            answer: {type: 'expr', value: expP(k, a), vars: ['x']},
            hint: 'Going from $x = 1$ to $x = 2$ multiplies $y$ by $a$. Divide the two $y$-values.',
            solution: [`$\\dfrac{k \\times a^2}{k \\times a} = a$, so $a = \\dfrac{${y2}}{${y1}} = ${a}$.`, `Then $${y1} = k \\times ${a}$, so $k = ${k}$.`, `$y = ${expTex(k, a)}$`]
          };
        }
        const a = r.pick([2, 3, 4, 5]), k = r.int(2, 6), n = a >= 4 ? 1 : r.pick([1, 2]), y1 = k * a ** n;
        return {
          level: 2, calc: false,
          prompt: `The curve $y = k \\times a^x$ passes through the points $${pt(0, k)}$ and $${pt(n, y1)}$. Find the equation of the curve.`,
          answer: {type: 'expr', value: expP(k, a), vars: ['x']},
          hint: 'Put $x = 0$ first: $a^0 = 1$, so the first point gives you $k$ straight away.',
          solution: [`At $x = 0$: $${k} = k \\times a^0 = k$, so $k = ${k}$.`,
            n === 1 ? `At $x = 1$: $${y1} = ${k} \\times a$, so $a = ${a}$.` : `At $x = 2$: $${y1} = ${k} \\times a^2$, so $a^2 = ${a * a}$ and $a = ${a}$ (a growth factor is positive).`,
            `$y = ${expTex(k, a)}$`]
        };
      }
    },
    {
      // Solve aˣ = b (or k·aˣ = b) with logs, to 3 s.f.
      id: 'g-solve-power', level: 2,
      make(r) {
        const a = r.pick([2, 3, 5, 1.5, 4, 10, 6]);
        const b = r.pick([5, 7, 10, 12, 15, 20, 30, 40, 50, 60, 80, 100, 200].filter(v => v > a && !isPow(a, v)));
        const k = r.chance(0.35) ? r.pick([2, 3, 4, 5]) : 1;
        const x = Math.log(b) / Math.log(a), A = tex.num(a);
        return {
          level: 2, calc: true,
          prompt: k > 1 ? `Solve $${k} \\times ${A}^x = ${tex.num(k * b)}$. Give your answer correct to 3 significant figures.`
            : `Solve $${A}^x = ${b}$. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: x, sf: 3},
          hint: k > 1 ? `First divide both sides by $${k}$ to get the power on its own.` : 'The unknown is a power, so use logs: $a^x = b$ gives $x = \\dfrac{\\log b}{\\log a}$.',
          solution: [...(k > 1 ? [`Divide both sides by $${k}$: $${A}^x = ${b}$.`] : []),
            a === 10 ? `$x = \\log ${b} = ${calc(x)}$ (log with no base means base $10$)` : `$x = \\log_{${A}} ${b} = \\dfrac{\\log ${b}}{\\log ${A}} = ${calc(x)}$`,
            `$x = ${sf3(x)}$ (3 s.f.)`]
        };
      }
    },
    {
      // Growth and decay in context: compound interest, depreciation, population models
      id: 'g-exp-solve', level: 3,
      make(r) {
        const kind = r.pick(['interest', 'interest', 'deprec', 'model', 'model']);
        const near = n => Math.min(n % 1, 1 - (n % 1)) < 0.04;
        if (kind === 'model') {
          const N0 = r.pick([200, 300, 400, 500, 600]), g = r.pick([1.2, 1.25, 1.5, 1.08, 1.1, 1.3]), m = r.pick([3, 4, 5, 2.5, 10]);
          const t = Math.log(m) / Math.log(g), T = N0 * m, G = tex.num(g);
          const [V, unit, text] = r.pick([
            ['N', 'hours', `The number of bacteria, $N$, in a culture $t$ hours after it is set up is modelled by $N = ${N0} \\times ${G}^t$. Find the time it takes for the number of bacteria to reach $${tex.num(T)}$.`],
            ['R', 'years', `The number of rabbits, $R$, on an island $t$ years after they first arrive is modelled by $R = ${N0} \\times ${G}^t$. Find how long it takes for the number of rabbits to reach $${tex.num(T)}$.`],
            ['F', 'weeks', `The number of followers, $F$, of a new online channel $t$ weeks after it starts is modelled by $F = ${N0} \\times ${G}^t$. Find how long it takes for the channel to reach $${tex.num(T)}$ followers.`]
          ]);
          return {
            level: 3, calc: true,
            prompt: `${text} Give your answer correct to 3 significant figures.`,
            answer: {type: 'number', value: t, sf: 3, unit},
            hint: `Set $${V} = ${tex.num(T)}$ and divide by $${N0}$ first. The unknown is then a power, so use logs.`,
            solution: [`$${N0} \\times ${G}^t = ${tex.num(T)}$, so $${G}^t = ${tex.num(m)}$.`, `$t = \\dfrac{\\log ${tex.num(m)}}{\\log ${G}} = ${calc(t)}$`, `$t = ${sf3(t)}$ ${unit} (3 s.f.)`]
          };
        }
        if (kind === 'deprec') {
          const V0 = r.pick([8000, 12000, 15000, 18000, 20000, 24000, 30000]), m = r.pick([0.5, 0.4, 0.25]);
          let rate, n;
          do { rate = r.pick([10, 12, 15, 18, 20, 25]); n = Math.log(m) / Math.log(1 - rate / 100); } while (near(n));
          const b = 1 - rate / 100, T = V0 * m, N = Math.ceil(n), B = tex.num(b);
          return {
            level: 3, calc: true,
            prompt: `A car bought for $\\$${tex.num(V0)}$ loses $${rate}\\%$ of its value every year. Find the number of complete years until its value first falls below $\\$${tex.num(T)}$.`,
            answer: {type: 'number', value: N, unit: 'years'},
            hint: `Losing $${rate}\\%$ each year multiplies the value by $${B}$. Solve $${tex.num(V0)} \\times ${B}^n = ${tex.num(T)}$, then think about whole years.`,
            solution: [`Each year the value is multiplied by $1 - ${tex.num(rate / 100)} = ${B}$, so after $n$ years it is $${tex.num(V0)} \\times ${B}^n$.`,
              `$${B}^n = \\dfrac{${tex.num(T)}}{${tex.num(V0)}} = ${tex.num(m)}$, so $n = \\dfrac{\\log ${tex.num(m)}}{\\log ${B}} = ${calc(n, 2)}$.`,
              `After $${N - 1}$ years: $\\$${money(V0 * b ** (N - 1))}$ (still above). After $${N}$ years: $\\$${money(V0 * b ** N)}$.`,
              `So it takes $${N}$ complete years.`]
          };
        }
        const P = r.pick([500, 800, 1000, 1500, 2000, 2500, 4000, 5000]), m = r.pick([1.25, 1.5, 2]);
        let rate, n;
        do { rate = r.pick([2, 2.5, 3, 3.5, 4, 5, 6]); n = Math.log(m) / Math.log(1 + rate / 100); } while (near(n));
        const b = 1 + rate / 100, T = P * m, N = Math.ceil(n), B = tex.num(b);
        return {
          level: 3, calc: true,
          prompt: `$\\$${tex.num(P)}$ is invested at $${tex.num(rate)}\\%$ per year compound interest. Find the number of complete years until the investment is first worth more than $\\$${tex.num(T)}$.`,
          answer: {type: 'number', value: N, unit: 'years'},
          hint: `After $n$ years the investment is worth $${tex.num(P)} \\times ${B}^n$. Solve $${tex.num(P)} \\times ${B}^n = ${tex.num(T)}$, then think about whole years.`,
          solution: [`Each year multiplies the value by $${B}$, so after $n$ years it is worth $${tex.num(P)} \\times ${B}^n$.`,
            `$${B}^n = \\dfrac{${tex.num(T)}}{${tex.num(P)}} = ${tex.num(m)}$, so $n = \\dfrac{\\log ${tex.num(m)}}{\\log ${B}} = ${calc(n, 2)}$.`,
            `After $${N - 1}$ years: $\\$${money(P * b ** (N - 1))}$ (not enough). After $${N}$ years: $\\$${money(P * b ** N)}$.`,
            `So it takes $${N}$ complete years.`]
        };
      }
    },
    {
      // Exam-style quadratics: f(x) in the form ax² + bx + c from a graph, or the roots from the vertex and a point
      id: 'g-quad-exam', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const p = r.nonzero(-4, 3), q = r.nonzero(p + 2, 5);
          let a = r.pick([-2, -1, 1, 2]);
          if (Math.abs(a * p * q) > 24) a = Math.sign(a);
          const c = a * p * q, h = (p + q) / 2, yv = a * (h - p) * (h - q), [lab, lx] = side(0, c, h);
          return {
            level: 3, calc: false,
            prompt: `The diagram shows the graph of $y = f(x)$, where $f(x)$ is a quadratic function. The graph crosses the $x$-axis at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$, and the $y$-axis at $${pt(0, c)}$. Find $f(x)$, giving your answer in the form $ax^2 + bx + c$.`,
            figure: grid([p, q, ...lx], [0, c, yv], [{fn: rootsP(a, p, q), color: 'blue'}, {point: [p, 0], color: 'pink'}, {point: [q, 0], color: 'pink'},
              {point: [0, c], color: 'pink', ...lab}]),
            answer: {type: 'expr', value: plain.poly([a, -a * (p + q), a * p * q]), vars: ['x'], form: 'expanded'},
            hint: 'Use the roots to write $f(x) = a(\\ldots)(\\ldots)$, find $a$ from the $y$-intercept, then expand.',
            solution: [`The roots give $f(x) = a${fac(p)}${fac(q)}$.`,
              `At $${pt(0, c)}$: $${tex.num(c)} = a${sub(0, p)}${sub(0, q)} = ${lead(p * q)}a$, so $a = ${tex.num(a)}$.`,
              `$f(x) = ${rootsTex(a, p, q)}${a === 1 ? '' : ` = ${lead(a)}(${tex.poly([1, -(p + q), p * q])})`}$`,
              `$f(x) = ${tex.poly([a, -a * (p + q), a * p * q])}$`]
          };
        }
        const a = r.pick([-2, -1, 1, 2]), d = r.int(1, Math.abs(a) === 2 ? 3 : 4), h = r.int(-2, 4), k = -a * d * d;
        const e = h === 0 || Math.abs(h) === d ? r.pick([1, -1]) * (d + 1) : -h;
        const x0 = h + e, y0 = a * e * e + k;
        return {
          level: 3, calc: false,
          prompt: `A quadratic curve has its vertex at $${pt(h, k)}$ and passes through the point $${pt(x0, y0)}$. Find the $x$-coordinates of the points where the curve crosses the $x$-axis.`,
          answer: {type: 'set', values: [h - d, h + d]},
          hint: 'Use the vertex form $y = a(x - h)^2 + k$ and the point to find $a$. Then set $y = 0$.',
          solution: [`Vertex form: $y = a${sqr(h)}${plus(k)}$.`,
            `At $${pt(x0, y0)}$: $${tex.num(y0)} = a${sub(x0, h)}^2${plus(k)} = ${lead(e * e)}a${plus(k)}$, so $a = ${tex.num(a)}$.`,
            `On the $x$-axis $y = 0$: $${vertexTex(a, h, k)} = 0$, so $${sqr(h)} = ${d * d}$.`,
            `$${h === 0 ? 'x' : `x ${h < 0 ? '+' : '-'} ${Math.abs(h)}`} = \\pm ${d}$, so $x = ${tex.num(h - d)}$ or $x = ${tex.num(h + d)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running examples: y = 2(x − 1)(x − 3) (roots 1 and 3, y-intercept 6); y = −2(x − 1)² + 4 (vertex (1, 4), through
  // (3, −4)); y = 3 × 2ˣ (through (0, 3) and (2, 12)); 2ˣ and log₂ x reflected in y = x; 3ˣ = 20; $2000 at 5%.
  // Curves blue, given points pink, vertices and special points yellow, the log curve green, wrong curves orange.
  video: {
    scenes: [
      {
        chapter: 'From the roots',
        layout: 'split',
        figure: {view: [-1.5, 5, -3, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Here is a curve. Can you find its equation? Its features are clues: where it crosses the axes, and where it turns.',
            do: [{title: 'Equations from graphs'}, {draw: {fn: 'a*(x-1)*(x-3)', params: {a: 2}, id: 'c', color: 'blue'}},
              {draw: [{point: [1, 0], color: 'pink'}, {point: [3, 0], color: 'pink'}, {point: [2, -2], id: 'v', color: 'yellow'}]}]},
          {say: 'It crosses the x axis at one and three, its roots. So x minus one and x minus three are factors: each is zero at its root.',
            do: [{fade: 'v'}, {math: 'y = a(x - 1)(x - 3)', id: 'gen', note: 'zero at $x = 1$ and $x = 3$'}]},
          {say: 'But A could be anything. It stretches the curve without moving the roots: here A is a half, then minus one.',
            do: [{math: 'a = \\tfrac{1}{2}', id: 'av'}, {animate: {id: 'c', to: {params: {a: 0.5}}, dur: 1.5}, at: 1.2},
              {replace: 'av', math: 'a = -1', at: 4.2}, {animate: {id: 'c', to: {params: {a: -1}}, dur: 1.5}, at: 4.2}]},
          {say: 'To pin down A, use one more point: the y intercept, six.',
            do: [{fade: 'av'}, {animate: {id: 'c', to: {params: {a: 2}}, dur: 1.2}},
              {draw: {point: [0, 6], color: 'pink', label: '$(0, 6)$', anchor: 'e'}}, {math: '6 = a(0 - 1)(0 - 3)', id: 'sub'}]},
          {say: 'Nought minus one, times nought minus three, is three. So three A is six, and A is two.',
            do: [{math: '6 = 3a, \\quad a = 2', id: 'a2'}, {math: 'y = 2(x - 1)(x - 3)', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check: expanded, the constant term is six, the y intercept.',
            do: [{math: '= 2x^2 - 8x + 6', id: 'exp', note: '$+6$: the $y$-intercept $\\checkmark$'}]},
          {say: 'Two classic slips. One: roots one and three, so x plus one and x plus three. But at x equals one, x plus one is two, not zero.',
            do: [{clear: 'board'}, {title: 'Two classic slips'},
              {math: 'y = a(x + 1)(x + 3)', id: 'w1', note: 'zero at $-1$ and $-3$'}, {strike: 'w1'}]},
          {say: 'Two: forgetting A. This orange curve has the right roots, but crosses the y axis at three, not six.',
            do: [{draw: [{fn: '(x-1)*(x-3)', color: 'orange', dashed: true}, {point: [0, 3], color: 'orange', label: '$(0, 3)$', anchor: 'ne'}]},
              {math: 'y = (x - 1)(x - 3)', id: 'w2', note: 'misses $(0, 6)$'}, {strike: 'w2'}]}
        ]
      },
      {
        chapter: 'From the vertex',
        layout: 'split',
        figure: {view: [-2.5, 5, -5, 5.5], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Sometimes you are given the turning point, the vertex. This one is at one, four.',
            do: [{title: 'From the vertex'}, {draw: {fn: '-2*(x-1)^2+4', color: 'blue'}},
              {draw: {point: [1, 4], color: 'yellow', label: '$(1, 4)$', anchor: 'ne'}}]},
          {say: 'A vertex at h, k means y equals A times x minus h, squared, plus k.',
            do: [{math: 'y = a(x - h)^2 + k', id: 'vf'}, {math: 'y = a(x - 1)^2 + 4', id: 'vf2'}]},
          {say: 'Why? The squared bracket is zero at x equals one, and positive everywhere else, so the curve turns there.',
            do: [{draw: {seg: [[1, -4.9], [1, 3.6]], color: 'muted', dashed: true, label: '$x = 1$', labelAt: 0.12}},
              {text: '$(x - 1)^2 = 0$ only when $x = 1$', tone: 'muted'}]},
          {say: 'Now substitute the other point, three, minus four.',
            do: [{draw: {point: [3, -4], color: 'pink', label: '$(3, -4)$', anchor: 'e'}}, {math: '-4 = a(3 - 1)^2 + 4', id: 'sub'}]},
          {say: 'Four A plus four is minus four, so A is minus two. Negative, so the curve is upside down, as pictured.',
            do: [{math: '4a + 4 = -4, \\quad a = -2', id: 'a'}, {math: 'y = -2(x - 1)^2 + 4', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Exponential curves',
        layout: 'split',
        figure: {view: [-3.3, 3.3, -1, 14], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now exponentials. Two to the x doubles each time x goes up by one: one, two, four, eight.',
            do: [{title: 'Exponential curves'}, {math: 'y = 2^x', id: 'eq'}, {draw: {fn: '2^x', color: 'blue'}},
              {draw: [{point: [0, 1], color: 'pink'}, {point: [1, 2], color: 'pink'}, {point: [2, 4], color: 'pink'}, {point: [3, 8], color: 'pink'}]}]},
          {say: 'Going left, it halves: a half, a quarter, an eighth. It creeps towards the x axis, but never reaches it.',
            do: [{draw: [{point: [-1, 0.5], color: 'pink'}, {point: [-2, 0.25], color: 'pink'}, {point: [-3, 0.125], color: 'pink'}]},
              {math: '2^{-1} = \\tfrac{1}{2}, \\quad 2^{-2} = \\tfrac{1}{4}, \\quad 2^{-3} = \\tfrac{1}{8}', id: 'h'}]},
          {say: 'A line a curve approaches but never meets is an asymptote. Here, y equals zero.',
            do: [{clear: 'figure'}, {draw: [{fn: '2^x+c', params: {c: 0}, id: 'E', color: 'blue'}, {fn: 'c', params: {c: 0}, id: 'A', color: 'yellow', dashed: true}]},
              {math: '\\text{asymptote: } y = 0', id: 'as'}]},
          {say: 'Add three, and the curve and its asymptote both rise by three, to y equals three.',
            do: [{animate: {id: 'E', to: {params: {c: 3}}, dur: 1.8}}, {animate: {id: 'A', to: {params: {c: 3}}, dur: 1.8}, at: 0},
              {replace: 'eq', math: 'y = 2^x + 3'}, {replace: 'as', math: '\\text{asymptote: } y = 3', at: 2.2}]},
          {say: 'Exam questions say y equals k times A to the x, through two points, like nought, three and two, twelve.',
            do: [{clear: 'all'}, {title: 'Two points fix the curve'}, {math: 'y = k \\times a^x', id: 'gen'},
              {draw: [{fn: '3*2^x', color: 'blue'}, {point: [0, 3], color: 'pink', label: '$(0, 3)$', anchor: 'se'}, {point: [2, 12], color: 'pink', label: '$(2, 12)$', anchor: 'w'}]}]},
          {say: 'At x equals nought, A to the nought is one, so k is the y intercept: three.',
            do: [{math: '3 = k \\times a^0 = k', id: 'k', note: '$a^0 = 1$'}]},
          {say: 'At two, twelve is three A squared, so A squared is four. A is positive, so A is two.',
            do: [{math: '12 = 3 \\times a^2, \\quad a^2 = 4', id: 's'}, {math: 'a = 2', id: 'a', note: '$a > 0$'}, {math: 'y = 3 \\times 2^x', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Logarithms',
        layout: 'split',
        figure: {view: [-3, 9, -3, 9], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Two cubed is eight, so log base two of eight is three: the power that turns two into eight.',
            do: [{title: 'Logarithms undo powers'}, {math: '2^3 = 8', id: 'p'}, {math: '\\log_2 8 = 3', id: 'l', note: 'the power of $2$ that makes $8$'}]},
          {say: 'In general, y equals A to the x means x equals log base A of y. No base means base ten.',
            do: [{math: 'y = a^x \\iff x = \\log_a y', id: 'g'}, {text: 'No base written means base $10$: $\\log 1000 = 3$', tone: 'muted'},
              {draw: {fn: '2^x', color: 'blue', label: '$y = 2^x$'}}]},
          {say: 'So inputs and outputs swap. Three, eight on two to the x becomes eight, three on the log curve: a reflection in y equals x.',
            do: [{draw: {point: [3, 8], color: 'pink', label: '$(3, 8)$', anchor: 'e'}},
              {draw: {line: [[0, 0], [1, 1]], color: 'muted', dashed: true, label: '$y = x$', labelAt: 0.85}},
              {draw: {fn: 'log(x,2)', domain: [0.05, 9.5], color: 'green', label: '$y = \\log_2 x$'}},
              {draw: {point: [8, 3], color: 'pink', label: '$(8, 3)$', anchor: 's'}}]},
          {say: 'So the log curve has the asymptote x equals zero, and crosses the x axis at one.',
            do: [{draw: [{point: [1, 0], color: 'yellow', label: '$(1, 0)$', anchor: 'se'}]},
              {text: '$y = \\log_2 x$: asymptote $x = 0$, through $(1, 0)$', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Solving with logs',
        layout: 'board',
        beats: [
          {say: 'Logs solve equations where the unknown is a power, like three to the x equals twenty.',
            do: [{title: 'Solving with logs'}, {math: '3^x = 20', id: 'q', note: '$3^2 = 9$ and $3^3 = 27$, so $x$ is between $2$ and $3$'}]},
          {say: 'x is log base three of twenty: on a calculator, log twenty divided by log three. That is two point seven three, to three significant figures.',
            do: [{math: 'x = \\log_3 20 = \\dfrac{\\log 20}{\\log 3}', id: 's'}, {math: '= 2.7268\\ldots \\approx 2.73 \\text{ (3 s.f.)}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Careful: log of twenty over three is a different number, nought point eight two four. Close the bracket first.',
            do: [{math: '\\log(20 \\div 3) = 0.824', id: 'w', note: 'not the same number'}, {strike: 'w'}]},
          {say: 'Your turn. Solve two to the x equals fifty, to three significant figures.',
            do: [{clear: 'board'}, {title: 'Your turn'}, {math: '2^x = 50', id: 'q2'}, {try: 'Solve $2^x = 50$. Give $x$ correct to 3 significant figures.', seconds: 8}]},
          {say: 'x is log fifty over log two: five point six four three eight, and so on. So, five point six four.',
            do: [{answer: '$x = \\dfrac{\\log 50}{\\log 2} = 5.6438\\ldots \\approx 5.64$'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-2.6, 13, -400, 4000], axes: true, grid: true, ticks: [2, 500], axisLabels: ['n', 'V']},
        beats: [
          {say: 'Exam style. Two thousand dollars earns five percent compound interest. When is it first worth more than three thousand?',
            do: [{title: 'Exam-style'}, {text: '$\\$2000$ at $5\\%$ compound interest. When is it first worth over $\\$3000$?'},
              {draw: [{fn: '2000*1.05^x', domain: [0, 12.6], color: 'blue'}, {label: [4.3, 1250], text: '$2000 \\times 1.05^n$', color: 'blue'}]}]},
          {say: 'Each year multiplies the value by one point nought five. Set two thousand times one point nought five to the n equal to three thousand.',
            do: [{math: '2000 \\times 1.05^n = 3000', id: 'e1'}, {draw: {seg: [[0.6, 3000], [12.6, 3000]], color: 'yellow', dashed: true, label: '$V = 3000$', labelAt: 0.12, anchor: 'n'}}]},
          {say: 'Divide by two thousand, then use logs: n is eight point three one.',
            do: [{replace: 'e1', math: '1.05^n = 1.5'}, {math: 'n = \\dfrac{\\log 1.5}{\\log 1.05} = 8.31\\ldots', id: 'e3'},
              {draw: [{point: [8.31, 3000], color: 'pink', label: '$n = 8.31$', anchor: 'se'}, {seg: [[8.31, 3000], [8.31, 0]], color: 'pink', dashed: true}]}]},
          {say: 'After eight years it is only worth about two thousand, nine hundred and fifty five dollars. So the answer is nine years.',
            do: [{math: '2000 \\times 1.05^8 = 2954.91', id: 'c8', note: 'not enough'}, {math: 'n = 9 \\text{ years}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-2, 7, -2, 7], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. For a quadratic, use the roots or the vertex, then one more point for A.',
            do: [{title: 'Recap'}, {math: 'y = a(x - p)(x - q)', id: 'r1'}, {math: 'y = a(x - h)^2 + k', id: 'r2'},
              {draw: [{fn: '(x-2)^2-1', color: 'blue'}, {point: [1, 0], color: 'pink'}, {point: [3, 0], color: 'pink'}, {point: [2, -1], color: 'yellow'}]}]},
          {say: 'For k times A to the x, k is the y intercept when there is no c. Adding c lifts the asymptote to y equals c.',
            do: [{clear: 'figure'}, {math: 'y = k \\times a^x', id: 'r3', note: '$k$ is the $y$-intercept'}, {math: 'y = k \\times a^x + c', id: 'r3b', note: 'asymptote $y = c$'}, {draw: {fn: '2^x', color: 'blue', label: '$y = 2^x$'}}]},
          {say: 'And logs undo powers: A to the x equals b gives x equals log b over log A.',
            do: [{math: 'a^x = b \\Rightarrow x = \\dfrac{\\log b}{\\log a}', id: 'r4'},
              {draw: [{line: [[0, 0], [1, 1]], color: 'muted', dashed: true}, {fn: 'log(x,2)', domain: [0.05, 7.5], color: 'green', label: '$y = \\log_2 x$'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
