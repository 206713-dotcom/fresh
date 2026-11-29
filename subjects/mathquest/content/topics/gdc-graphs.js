// Graphs on a graphic display calculator (0607 C3.1, C3.2, C2.5.4): recognise linear and quadratic graphs
// from their shape; use a GDC to sketch a graph (choosing a window), make a table of values, find zeros,
// local maxima/minima, the vertex of a quadratic and intersections; solve equations (including unfamiliar
// ones such as 2^x = x^2) from the graphs. Function notation in depth is in `functions`; transformations
// are in `graph-transforms`; exponential models and asymptotes are in `function-models` (Extended).
import {tex, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** Axes figure for a practice card: grid lines every 1 (every 2 on y when the range is tall). */
const grid = (view, items, more = {}) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 12 ? [1, 2] : 1, items, ...more});
const isWhole = x => Math.abs(x - Math.round(x)) < 1e-9;
/** A root that rounds to something that looks whole (−4.9958 → −5.00) makes a poor rounding question. */
const nearWhole = x => Math.abs(x - Math.round(x)) < 0.02;
const isSquare = n => Number.isInteger(n) && n >= 0 && Number.isInteger(Math.round(Math.sqrt(n))) && Math.round(Math.sqrt(n)) ** 2 === n;
/** What a calculator shows: 4 decimal places cut off (not rounded) and "…"; whole numbers as they are. */
const disp = x => (isWhole(x) ? tex.num(Math.round(x)) : `${x < 0 ? '-' : ''}${(Math.floor(Math.abs(x) * 1e4) / 1e4).toFixed(4)}\\ldots`);
/** x rounded as the answer spec asks ({sf} or {dp}), keeping trailing zeros. */
const shown = (x, spec) => (spec.sf ? Number(x.toPrecision(spec.sf)).toPrecision(spec.sf) : roundTo(x, spec.dp).toFixed(spec.dp));
const howRound = spec => (spec.sf ? `${spec.sf} significant figures` : `${spec.dp} decimal places`);
const shortRound = spec => (spec.sf ? `${spec.sf} s.f.` : `${spec.dp} d.p.`);
/** A sum of numbers as TeX, skipping zeros: [9, -6, -3] → "9 - 6 - 3". */
const sumTex = vals => {
  const v = vals.filter(t => Math.abs(t) > 1e-12);
  return v.length ? v.map((t, i) => (i ? `${t < 0 ? '-' : '+'} ${tex.num(Math.abs(t))}` : tex.num(t))).join(' ') : '0';
};
/**
 * Substitution check for a polynomial (coefficients from the highest power down) at x0:
 * "(−2)^3 - 12(−2) + 3 = −8 + 24 + 3 = 19".
 */
function substCheck(coeffs, x0) {
  if (x0 === 0) return tex.num(coeffs[coeffs.length - 1]);   // at x = 0 only the constant term is left
  const n = coeffs.length - 1, parts = [], vals = [];
  coeffs.forEach((c, i) => {
    const p = n - i;
    if (!c) return;
    const A = Math.abs(c);
    let t;
    if (p === 0) t = tex.num(A);
    else {
      const base = p === 1 ? `(${tex.num(x0)})` : `${par(x0)}^${p}`;
      t = A === 1 ? base : p === 1 ? `${tex.num(A)}${base}` : `${tex.num(A)} \\times ${base}`;
    }
    parts.push(parts.length ? `${c < 0 ? '-' : '+'} ${t}` : c < 0 ? `-${t}` : t);
    vals.push(c * x0 ** p);
  });
  const val = vals.reduce((s, v) => s + v, 0);
  const mid = vals.filter(v => Math.abs(v) > 1e-12).length > 1 ? ` = ${sumTex(vals)}` : '';
  return `${parts.join(' ')}${mid} = ${tex.num(val)}`;
}
/** Every sign change of f on [a, b], refined by bisection (pure; used to solve k^x = mx + d). */
function rootsOf(f, a, b, step = 0.01) {
  const out = [], n = Math.round((b - a) / step);
  let x0 = a, f0 = f(a);
  for (let i = 1; i <= n; i++) {
    const x1 = a + i * step, f1 = f(x1);
    if (f0 === 0) out.push(x0);
    else if (f0 * f1 < 0) {
      let lo = x0, hi = x1, flo = f0;
      for (let k = 0; k < 60; k++) {
        const m = (lo + hi) / 2, fm = f(m);
        if (flo * fm <= 0) hi = m; else { lo = m; flo = fm; }
      }
      out.push((lo + hi) / 2);
    }
    x0 = x1; f0 = f1;
  }
  return out;
}
/** "−1.19" → "(−1.19)" when it follows a plus sign. */
const parS = s => (s.startsWith('-') ? `(${s})` : s);

// Video tables (2^x against x^2), plain and with the x = 4 column picked out.
const POW_TABLE = '\\begin{array}{c|cccccc} x & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline 2^x & 1 & 2 & 4 & 8 & 16 & 32 \\\\ x^2 & 0 & 1 & 4 & 9 & 16 & 25 \\end{array}';
const POW_TABLE_HI = '\\begin{array}{c|cccccc} x & 0 & 1 & 2 & 3 & \\cpink{4} & 5 \\\\ \\hline 2^x & 1 & 2 & 4 & 8 & \\cpink{16} & 32 \\\\ x^2 & 0 & 1 & 4 & 9 & \\cpink{16} & 25 \\end{array}';

export default {
  id: 'gdc-graphs',
  title: 'Graphs on a graphic display calculator',
  unit: 'function-graphs',
  tier: 'intl-core',
  requires: ['graphs', 'coordinates'],
  syllabus: {'0607': ['C2.5', 'C3.1', 'C3.2']},
  summary: 'Recognise straight-line and parabola graphs, and use a graphic display calculator to find zeros, turning points and intersections, and to solve equations.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A graphic display calculator turns a function into a picture, and the picture answers questions: where the graph crosses the axes, where it turns, where two graphs meet. That lets you solve equations such as $2^x = x^2$ that no algebra method at this level can.',
    sections: [
      {
        title: 'Lines and parabolas',
        body: [
          'A **linear** function, $f(x) = ax + b$, has a straight-line graph. $a$ is the gradient (positive: uphill from left to right; negative: downhill), and the line crosses the $y$-axis at $(0, b)$. In a table of values the $y$-values go up or down by the same amount at every step.',
          'A **quadratic** function, $f(x) = ax^2 + bx + c$, has a curved graph called a **parabola**. If $a > 0$ it is U-shaped with a lowest point; if $a < 0$ it is upside down (∩) with a highest point. That turning point is the **vertex**, and the parabola is symmetrical about the vertical line through it.',
          'Find the $x^2$ term and its sign, wherever it is written: $3 + 2x - x^2$ is a quadratic with $a = -1$, so its graph is ∩-shaped.'
        ],
        tip: 'In a quadratic\'s table of values the $y$-values repeat in reverse either side of the vertex. A straight line\'s values change by the same amount every step.'
      },
      {
        title: 'Getting the graph on the screen',
        body: [
          'Enter the function in the graph menu with $x$ as the variable, even if the question uses $t$ or another letter: $h = 1.5 + 12t - 5t^2$ becomes $y = 1.5 + 12x - 5x^2$.',
          'Then set the **window**: the smallest and largest $x$ and $y$ on the screen. A good window shows every key feature: all the zeros, the turning points and any crossings. If the question gives a domain, such as $-2 \\le x \\le 4$, use it for $x$.',
          'The **table** lists the value of the function for a run of $x$-values. Use it to choose the $y$ range, to plot points by hand, and to see where a graph goes after it leaves the screen.'
        ],
        tip: 'When a question says **sketch**, draw the right shape over the given domain and mark the key points (zeros, vertex, intercepts) with their coordinates. It does not need to be on graph paper.'
      },
      {
        title: 'Finding key features',
        body: [
          'With the graph drawn, the graph-solve menu (called G-Solve, CALC or Analyse, depending on your calculator) finds key points accurately.',
          '**Zero** (or root) finds where the graph crosses the $x$-axis, where $f(x) = 0$. Use it once for each crossing.',
          '**Minimum** and **maximum** find turning points. On a parabola that is the vertex. A cubic such as $y = x^3 - 3x + 1$ has a **local** maximum, the top of a hill, which is not the highest point of the whole graph.',
          '**Intersect** finds where two graphs cross. Both graphs must be on the screen. The $y$-intercept is the value at $x = 0$: read it from the table.'
        ],
        tip: 'Write down what the calculator shows, then round: to $3$ significant figures unless the question says otherwise. Values such as $(1, -5)$ or $6.125$ are exact, so give them exactly.'
      },
      {
        title: 'Solving equations with graphs',
        body: [
          'To solve $f(x) = g(x)$, enter $y_1 = f(x)$ and $y_2 = g(x)$. Where the graphs intersect, the two sides are equal, so the solutions are the **$x$-coordinates** of the crossing points.',
          'You can also rearrange to $f(x) - g(x) = 0$ and find the zeros of one graph. Change the sign of every term you move: $x^3 = 4x + 1$ becomes $x^3 - 4x - 1 = 0$.',
          'This works for equations you have no algebra method for, such as $2^x = x^2$. Count the crossings carefully: a graph that leaves the screen can come back, so check the table before you decide how many solutions there are.'
        ],
        tip: 'To solve $f(x) = k$, draw the horizontal line $y = k$ and find where it meets the curve.'
      }
    ],
    keyFacts: [
      {label: 'Linear function: a straight line with gradient $a$, crossing the $y$-axis at $(0, b)$', tex: 'f(x) = ax + b'},
      {label: 'Quadratic function: a parabola, U-shaped if $a > 0$ and ∩-shaped if $a < 0$', tex: 'f(x) = ax^2 + bx + c'},
      {label: 'The zeros of a function are where its graph crosses the $x$-axis', tex: 'f(x) = 0'},
      {label: 'To solve $f(x) = g(x)$: graph both sides and read the $x$-coordinates where they intersect', tex: 'y_1 = f(x), \\quad y_2 = g(x)'},
      {label: 'A parabola\'s vertex lies on its line of symmetry, halfway between its zeros $p$ and $q$', tex: 'x = \\dfrac{p + q}{2}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Reading the key features of a parabola',
      level: 1,
      question: 'The graph of $y = x^2 - 2x - 8$ is drawn on a calculator. Describe its shape, and write down its zeros, its vertex and the point where it crosses the $y$-axis.',
      steps: [
        {text: 'The $x^2$ term is positive, so the graph is a U-shaped parabola and its vertex is a minimum point.'},
        {text: 'The zeros are where the curve crosses the $x$-axis, because $y = 0$ there. Zero (root) on the calculator, or reading the graph, gives:', tex: 'x = -2 \\quad\\text{and}\\quad x = 4'},
        {text: 'A parabola is symmetrical, so the vertex is halfway between the zeros. Substitute to find its $y$-coordinate.', tex: 'x = \\dfrac{-2 + 4}{2} = 1, \\quad y = 1^2 - 2(1) - 8 = -9'},
        {text: 'Every point on the $y$-axis has $x = 0$, so put $x = 0$.', tex: 'y = 0^2 - 2(0) - 8 = -8'},
        {text: 'Check with the minimum tool: it gives $(1, -9)$, the same point.'}
      ],
      answer: 'U-shaped; zeros $x = -2$ and $x = 4$; vertex $(1, -9)$, a minimum; crosses the $y$-axis at $(0, -8)$.'
    },
    {
      title: 'Solving an unfamiliar equation',
      level: 2,
      question: 'Use your graphic display calculator to solve $2^x = x + 3$. Give your answers correct to 3 significant figures.',
      steps: [
        {text: 'No algebra method you know solves this, so make each side a graph.', tex: 'y_1 = 2^x, \\quad y_2 = x + 3'},
        {text: 'Use the table to choose a window. At $x = -3$ the curve is above the line ($0.125 > 0$); at $x = 0$ the line is above ($1 < 3$); at $x = 3$ the curve is above again ($8 > 6$). So there is a crossing between $-3$ and $0$, and another between $0$ and $3$.'},
        {text: 'Graph both in a window such as $-4 \\le x \\le 4$, $-2 \\le y \\le 10$, and use intersect at each crossing.', tex: 'x = -2.8625\\ldots \\quad\\text{and}\\quad x = 2.4449\\ldots'},
        {text: 'The equation asks for $x$, so these $x$-coordinates are the solutions. Round to 3 significant figures.', tex: 'x = -2.86 \\quad\\text{or}\\quad x = 2.44'},
        {text: 'Check: at $x = 2.4449\\ldots$ both sides equal $5.4449\\ldots$, so the two graphs really do meet there.'}
      ],
      answer: '$x = -2.86$ or $x = 2.44$ (3 s.f.)'
    },
    {
      title: 'Exam-style: the path of a ball',
      level: 3,
      question: 'A ball is thrown upwards. Its height, $h$ metres, $t$ seconds after it is thrown is given by $h = 1.5 + 12t - 5t^2$. (a) Sketch the graph of $h$ for $0 \\le t \\le 3$. (b) Find the greatest height of the ball. (c) Find the time when the ball hits the ground. Give your answer correct to 3 significant figures.',
      steps: [
        {text: 'Enter the function with $x$ for $t$. The domain gives the $x$ range. The table shows that the height stays below $10$ m, so $0 \\le y \\le 10$ is a sensible $y$ range.', tex: 'y = 1.5 + 12x - 5x^2'},
        {text: '(a) The $-5t^2$ term makes a ∩-shaped parabola. Sketch it from $(0, 1.5)$ up to the vertex and down to where it meets the $t$-axis, and label those points.'},
        {text: '(b) The top of the curve is a maximum, so use the maximum tool. The greatest height is the $y$-coordinate of the vertex.', tex: '\\text{vertex } (1.2,\\ 8.7) \\Rightarrow \\text{greatest height} = 8.7 \\text{ m}'},
        {text: '(c) The ball hits the ground when $h = 0$, so use zero (root). Take the positive zero: the negative one is before the ball was thrown.', tex: 't = 2.5190\\ldots \\approx 2.52 \\text{ s}'},
        {text: 'Sense check: the ball rises $7.2$ m in $1.2$ s but falls $8.7$ m, so the fall should take a little longer: $2.52 - 1.2 = 1.32$ s.'}
      ],
      answer: '(b) $8.7$ m (c) $2.52$ s (3 s.f.)'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Graphing $y = 2^x$ and $y = x^2$ in the window $-3 \\le x \\le 3$, $-1 \\le y \\le 8$, seeing two crossings, and saying that $2^x = x^2$ has two solutions.',
      right: 'There are three: $x \\approx -0.767$, $x = 2$ and $x = 4$. The third is at $(4, 16)$, above the top of that window.',
      why: 'A window shows only part of each graph. Both graphs leave the top of the screen, and the table shows $2^4 = 16 = 4^2$. Check the table (or widen the window) before you count solutions.'
    },
    {
      wrong: 'The graphs of $y = x^2 - 2x - 4$ and $y = 2 - x$ meet at $(-2, 4)$ and $(3, -1)$, so the solutions of $x^2 - 2x - 4 = 2 - x$ are $4$ and $-1$.',
      right: 'The solutions are the $x$-coordinates: $x = -2$ or $x = 3$.',
      why: 'The $y$-coordinate is the value both sides share. Test $x = 4$: the left side is $16 - 8 - 4 = 4$ but the right side is $2 - 4 = -2$, so $4$ is not a solution.'
    },
    {
      wrong: 'The calculator gives the maximum of $f(x) = 3 + 5x - 2x^2$ as $(1.25, 6.125)$, so "the maximum value of $f(x)$ is $1.25$".',
      right: 'The maximum value is $6.125$. It happens when $x = 1.25$.',
      why: 'The value of a function is its output, the $y$-coordinate. $f(1.25) = 3 + 6.25 - 3.125 = 6.125$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The sketch shows the graph of a function. Which of these could it be?',
      figure: grid([-3, 3, -5, 5], [{fn: '3x-2', color: 'blue'}]),
      answer: {type: 'mcq', choices: ['$f(x) = 3x - 2$', '$f(x) = -2x + 3$', '$f(x) = 3x^2 - 2$', '$f(x) = 2 - 3x$'], correct: 0,
        why: {1: 'This line would cross the $y$-axis at $3$ and slope downwards. The graph crosses at $-2$ and slopes upwards.',
          2: 'The $x^2$ term would make a U-shaped curve, a parabola. This graph is a straight line.',
          3: 'The $x$ term of $2 - 3x$ is $-3x$, which is negative, so its line slopes downwards. It would also cross the $y$-axis at $2$.'}},
      hint: 'Is it a line or a curve? Then: which way does it slope, and where does it cross the $y$-axis?',
      solution: ['It is a straight line, so the function is linear: $f(x) = ax + b$.', 'It slopes upwards, rising $3$ for every $1$ across, and crosses the $y$-axis at $-2$.', 'So $f(x) = 3x - 2$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which of these describes the graph of $y = 4 + 3x - x^2$?',
      answer: {type: 'mcq', choices: ['A ∩-shaped parabola that crosses the $y$-axis at $(0, 4)$', 'A U-shaped parabola that crosses the $y$-axis at $(0, 4)$', 'A straight line with gradient $3$', 'A ∩-shaped parabola that crosses the $y$-axis at $(0, 3)$'], correct: 0,
        why: {1: 'The $x^2$ term is $-x^2$, which is negative, so the parabola is upside down. It does not matter that it is written last.',
          2: 'Because of the $x^2$ term the graph is a curve. Only functions of the form $ax + b$ have straight-line graphs.',
          3: 'It crosses the $y$-axis where $x = 0$: $y = 4 + 0 - 0 = 4$. The $3$ is the coefficient of $x$.'}},
      hint: 'Find the $x^2$ term and its sign. Then put $x = 0$ to see where the graph crosses the $y$-axis.',
      solution: ['The $x^2$ term is $-x^2$, so this is a quadratic with a negative $x^2$ term: an upside-down U, ∩.', 'When $x = 0$, $y = 4$, so it crosses the $y$-axis at $(0, 4)$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The graph of $y = x^2 - 6x + 5$ is shown on a calculator screen. Write down the zeros of the function.',
      figure: grid([-1, 7, -5, 7], [{fn: 'x^2-6x+5', color: 'blue', label: '$y = x^2 - 6x + 5$'}]),
      answer: {type: 'set', values: [1, 5]},
      hint: 'A zero is an $x$-value where $y = 0$: where the graph meets the $x$-axis.',
      solution: ['The curve crosses the $x$-axis at $x = 1$ and $x = 5$.', 'Check: $5^2 - 6(5) + 5 = 25 - 30 + 5 = 0$ $\\checkmark$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The graph of $y = -x^2 + 2x + 3$ is shown. Write down the coordinates of its vertex.',
      figure: grid([-3, 5, -6, 6], [{fn: '-x^2+2x+3', color: 'blue', label: '$y = -x^2 + 2x + 3$'}]),
      answer: {type: 'point', value: [1, 4]},
      hint: 'The vertex is the turning point. Is this graph a valley or a hill?',
      solution: ['The $-x^2$ makes the graph ∩-shaped, so the vertex is its highest point.', 'It lies on the line of symmetry, halfway between the zeros $-1$ and $3$: at $x = 1$.', '$y = -(1)^2 + 2(1) + 3 = 4$, so the vertex is $(1, 4)$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A graphic display calculator shows this table of values for $y = x^2 - 4x + 1$. Use the symmetry of the table to write down the coordinates of the vertex of the graph. $$\\begin{array}{c|ccccccc} x & -1 & 0 & 1 & 2 & 3 & 4 & 5 \\\\ \\hline y & 6 & 1 & -2 & -3 & -2 & 1 & 6 \\end{array}$$',
      answer: {type: 'point', value: [2, -3]},
      hint: 'Find where the $y$-values start to repeat in reverse. The vertex sits in the middle.',
      solution: ['The $y$-values are symmetrical about $x = 2$: $1, -2$ on one side and $-2, 1$ on the other.', 'So the line of symmetry is $x = 2$, and the lowest value, $y = -3$, is there.', 'The vertex is $(2, -3)$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'The graph of $y = x^2 - 8x + 7$ has zeros at $x = 1$ and $x = 7$, and its vertex is $(4, -9)$. Which calculator window shows both zeros and the vertex?',
      answer: {type: 'mcq', choices: ['$-2 \\le x \\le 10$, $-12 \\le y \\le 10$', '$-5 \\le x \\le 5$, $-10 \\le y \\le 10$', '$0 \\le x \\le 10$, $0 \\le y \\le 10$', '$-2 \\le x \\le 10$, $-5 \\le y \\le 10$'], correct: 0,
        why: {1: 'The zero at $x = 7$ is beyond the right-hand edge, so you would see only one crossing.',
          2: 'With $y$ starting at $0$ nothing below the $x$-axis shows, so the vertex at $y = -9$ is hidden.',
          3: 'The vertex is at $y = -9$, below the bottom of this window: the graph would seem to run off the screen.'}},
      hint: 'Across, the window must reach from $x = 1$ to $x = 7$. Up the side, it must reach down to $y = -9$.',
      solution: ['Across, the window must include $x = 1$ to $x = 7$; up the side, it must include $y = -9$ and the $x$-axis.', 'Only $-2 \\le x \\le 10$, $-12 \\le y \\le 10$ contains all three points.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'To solve $x^3 = 4x + 1$ with a graphic display calculator, what should you do?',
      answer: {type: 'mcq', choices: ['Graph $y = x^3$ and $y = 4x + 1$, and read the $x$-coordinates where they intersect', 'Graph $y = x^3$ and $y = 4x + 1$, and read the $y$-coordinates where they intersect', 'Graph $y = x^3$ and find its zeros', 'Graph $y = x^3 - 4x + 1$ and find its zeros'], correct: 0,
        why: {1: 'The equation asks for $x$. The $y$-coordinate is the value both sides share, not a solution.',
          2: 'The zeros of $y = x^3$ solve $x^3 = 0$, not $x^3 = 4x + 1$: the right-hand side has been ignored.',
          3: 'Moving $4x + 1$ to the left changes both signs: $x^3 - 4x - 1 = 0$. With $+ 1$ you would solve a different equation.'}},
      hint: 'Each side of the equation can be its own graph. Where are the two sides equal?',
      solution: ['Enter each side: $y_1 = x^3$ and $y_2 = 4x + 1$.', 'The sides are equal where the graphs cross, so use intersect and read the $x$-coordinates.', 'Graphing $y = x^3 - 4x - 1$ and finding its zeros gives the same values.']
    },
    {
      id: 'q8', level: 2, calc: true,
      prompt: 'Use your graphic display calculator to find the zeros of $f(x) = x^2 - 3x - 5$. Give your answers correct to 3 significant figures.',
      answer: {type: 'set', values: [(3 - Math.sqrt(29)) / 2, (3 + Math.sqrt(29)) / 2], sf: 3},
      hint: 'Graph $y = x^2 - 3x - 5$ and use the zero (root) tool once for each crossing of the $x$-axis.',
      solution: ['Graph $y = x^2 - 3x - 5$: it crosses the $x$-axis twice.', 'Zero (root) gives $x = -1.1925\\ldots$ and $x = 4.1925\\ldots$', '$x = -1.19$ or $x = 4.19$ (3 s.f.)']
    },
    {
      id: 'q9', level: 2, calc: true,
      prompt: 'Use your graphic display calculator to find the coordinates of the local maximum point of $y = x^3 - 3x + 1$.',
      answer: {type: 'point', value: [-1, 3]},
      hint: 'Graph the cubic: it has a hill and a valley. Use the maximum tool on the hill.',
      solution: ['The graph rises to a local maximum, falls to a local minimum, then rises again.', 'Maximum gives $(-1, 3)$. (Minimum gives $(1, -1)$.)', 'Check: $(-1)^3 - 3(-1) + 1 = -1 + 3 + 1 = 3$ $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: true,
      prompt: '$f(x) = 3 + 5x - 2x^2$. Use your graphic display calculator to find the maximum value of $f(x)$.',
      answer: {type: 'number', value: 6.125},
      hint: 'The maximum value is the $y$-coordinate of the turning point, not its $x$-coordinate.',
      solution: ['The $-2x^2$ term makes the graph ∩-shaped, so use the maximum tool.', 'The calculator gives the vertex $(1.25, 6.125)$.', 'The maximum value of $f(x)$ is the $y$-coordinate: $6.125$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Ana graphs $y = 2^x$ and $y = x^2$ in the window $-3 \\le x \\le 3$, $-1 \\le y \\le 8$, shown here. She sees two crossing points and says that $2^x = x^2$ has exactly two solutions. Is she right?',
      figure: grid([-3, 3, -1, 8], [{fn: '2^x', color: 'blue', label: '$y = 2^x$', labelAt: -2, anchor: 'n'},
        {fn: 'x^2', color: 'orange', label: '$y = x^2$', labelAt: -2.6, anchor: 'e'}]),
      answer: {type: 'mcq', choices: ['No: both graphs leave the top of the window, and they cross again at $x = 4$', 'Yes: the graphs cross exactly twice', 'Yes: an equation with $x^2$ in it always has two solutions', 'No: the graphs only touch at $x = 2$, so there is just one solution'], correct: 0,
        why: {1: 'The window shows only part of each graph. At $x = 4$, $2^4 = 16$ and $4^2 = 16$: a third crossing, above the top of the screen.',
          2: 'This is not a quadratic equation, because of the $2^x$. Only a graph or a table can tell you how many solutions there are.',
          3: 'They really cross at $x = 2$: at $x = 1$ the curve $2^x$ is above ($2 > 1$), and at $x = 3$ it is below ($8 < 9$).'}},
      hint: 'What happens to the graphs after they leave the top of the screen? Try a table of values for $x = 3, 4, 5$.',
      solution: ['A table: at $x = 4$, $2^x = 16$ and $x^2 = 16$, so $x = 4$ is another solution.', 'It is off the screen because $y = 16$ is above the top of the window, $y = 8$.', 'So $2^x = x^2$ has three solutions: $x \\approx -0.767$, $x = 2$ and $x = 4$.']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'A ball is thrown upwards. Its height, $h$ metres, $t$ seconds after it is thrown is given by $h = 2 + 14t - 5t^2$. Use your graphic display calculator to find the greatest height of the ball.',
      answer: {type: 'number', value: 11.8, unit: 'm'},
      hint: 'Graph $y = 2 + 14x - 5x^2$. The greatest height is a $y$-value at the turning point.',
      solution: ['Enter $y = 2 + 14x - 5x^2$ with a window such as $0 \\le x \\le 3$, $0 \\le y \\le 15$.', 'The $-5x^2$ makes the graph ∩-shaped, so use maximum: the vertex is $(1.4, 11.8)$.', 'The greatest height is the $y$-coordinate: $11.8$ m (after $1.4$ s).']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A ball is thrown upwards. Its height, $h$ metres, $t$ seconds after it is thrown is given by $h = 2 + 14t - 5t^2$. Use your graphic display calculator to find the time when the ball hits the ground. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: (14 + Math.sqrt(236)) / 10, sf: 3, unit: 's'},
      hint: 'The ball is on the ground when $h = 0$. Which calculator tool finds where a graph crosses the $x$-axis?',
      solution: ['The ball hits the ground when $h = 0$: a zero of $y = 2 + 14x - 5x^2$.', 'Zero (root) on the positive side gives $x = 2.9362\\ldots$', 'The other zero is negative (before the throw), so ignore it.', '$t = 2.94$ s (3 s.f.)']
    },
    {
      id: 'q14', level: 3, calc: true,
      prompt: 'Use your graphic display calculator to solve $x^3 - 4x + 1 = 0$. Give your answers correct to 3 significant figures.',
      answer: {type: 'set', values: [-2.1149075414767555, 0.2541016883650524, 1.8608058531117035], sf: 3},
      hint: 'Graph $y = x^3 - 4x + 1$. A cubic can cross the $x$-axis up to three times, so find every zero.',
      solution: ['Graph $y = x^3 - 4x + 1$ in a window such as $-3 \\le x \\le 3$, $-6 \\le y \\le 6$: it crosses the $x$-axis three times.', 'Zero (root) gives $x = -2.1149\\ldots$, $x = 0.2541\\ldots$ and $x = 1.8608\\ldots$', '$x = -2.11$, $x = 0.254$ or $x = 1.86$ (3 s.f.)']
    },
    {
      id: 'q15', level: 3, calc: true,
      prompt: 'The temperature, $T$ °C, of a cup of coffee $t$ minutes after it is made is given by $T = 20 + 70 \\times 0.9^t$. By drawing a suitable line on your graphic display calculator, find how long it takes for the coffee to cool to $50$ °C. Give your answer correct to 3 significant figures.',
      answer: {type: 'number', value: Math.log(3 / 7) / Math.log(0.9), sf: 3, unit: 'min'},
      hint: 'Graph $y = 20 + 70 \\times 0.9^x$ and the horizontal line $y = 50$. Where do they meet?',
      solution: ['Enter $y_1 = 20 + 70 \\times 0.9^x$ and $y_2 = 50$, with a window such as $0 \\le x \\le 20$, $0 \\le y \\le 100$.', 'Intersect gives $x = 8.0418\\ldots$', 'It takes $8.04$ minutes (3 s.f.).']
    },
    {
      id: 'q16', level: 3, calc: true,
      prompt: 'The line $y = 3 - x$ meets the curve $y = x^2 - 2x - 1$ at two points. Use your graphic display calculator to find the coordinates of the point with the positive $x$-coordinate. Give each coordinate correct to 3 significant figures.',
      answer: {type: 'point', value: [(1 + Math.sqrt(17)) / 2, (5 - Math.sqrt(17)) / 2], sf: 3},
      hint: 'Graph both and use intersect at the right-hand crossing. Write down both coordinates.',
      solution: ['Enter $y_1 = x^2 - 2x - 1$ and $y_2 = 3 - x$.', 'Intersect at the right-hand crossing gives $x = 2.5615\\ldots$, $y = 0.4384\\ldots$', 'The point is $(2.56, 0.438)$ (3 s.f.).', 'Check on the line: $3 - 2.5615\\ldots = 0.4384\\ldots$ $\\checkmark$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Read the zeros, vertex, turning value or y-intercept of a parabola from its calculator graph
      id: 'g-read-quad', level: 1,
      make(r) {
        const a = r.chance(0.7) ? 1 : -1;
        let p, q;
        do { p = r.int(-5, 3); q = p + 2 * r.int(1, 3); } while (p === 0 || q === 0 || Math.abs(p * q) > 9);
        const h = (p + q) / 2, d = (q - p) / 2, k = -a * d * d, b = -a * (p + q), c = a * p * q;
        const co = [a, b, c], eq = tex.poly(co);
        const f = x => a * x * x + b * x + c;
        const x0 = Math.min(p, 0) - 2, x1 = Math.max(q, 0) + 2;
        const y0 = a > 0 ? Math.min(k, c, 0) - 2 : Math.min(k, c, 0) - 4;
        const y1 = a > 0 ? Math.max(k, c, 0) + 4 : Math.max(k, c, 0) + 2;
        const figure = grid([x0, x1, y0, y1], [{fn: `${a < 0 ? '-' : ''}x^2${b ? `${b < 0 ? '-' : '+'}${Math.abs(b)}x` : ''}${c < 0 ? '-' : '+'}${Math.abs(c)}`, color: 'blue', label: `$y = ${eq}$`}]);
        const mm = a > 0 ? 'minimum' : 'maximum';
        const lead = r.pick([`The graph of $y = ${eq}$ is shown, as drawn on a graphic display calculator.`, `A calculator shows the graph of $y = ${eq}$.`]);
        const ask = r.pick(['zeros', 'vertex', 'value', 'yint']);
        if (ask === 'zeros') {
          return {
            level: 1, calc: false, figure,
            prompt: `${lead} Write down the zeros of the function.`,
            answer: {type: 'set', values: [p, q]},
            hint: 'A zero is an $x$-value where $y = 0$: where the graph meets the $x$-axis.',
            solution: [`The curve crosses the $x$-axis at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$.`, `Check $x = ${tex.num(q)}$: $${substCheck(co, q)}$ $\\checkmark$`]
          };
        }
        if (ask === 'vertex') {
          return {
            level: 1, calc: false, figure,
            prompt: `${lead} Write down the coordinates of its vertex.`,
            answer: {type: 'point', value: [h, k]},
            hint: `The vertex is the turning point: the ${a > 0 ? 'lowest' : 'highest'} point of the curve, halfway between the zeros.`,
            solution: [`The vertex is the ${a > 0 ? 'lowest' : 'highest'} point, halfway between the zeros $${tex.num(p)}$ and $${tex.num(q)}$: $x = \\dfrac{${tex.num(p)} + ${par(q)}}{2} = ${tex.num(h)}$.`,
              `$y = ${substCheck(co, h)}$`, `The vertex is $${pt(h, k)}$.`]
          };
        }
        if (ask === 'value') {
          return {
            level: 1, calc: false, figure,
            prompt: `${lead} Write down the ${mm} value of $y$.`,
            answer: {type: 'number', value: k},
            hint: `The ${mm} value is the $y$-coordinate of the turning point, not its $x$-coordinate.`,
            solution: [`The turning point is halfway between the zeros, at $x = ${tex.num(h)}$, and it is the ${a > 0 ? 'lowest' : 'highest'} point.`,
              `$y = ${substCheck(co, h)}$`, `The ${mm} value is $${tex.num(k)}$.`]
          };
        }
        return {
          level: 1, calc: false, figure,
          prompt: `${lead} Write down the coordinates of the point where it crosses the $y$-axis.`,
          answer: {type: 'point', value: [0, c]},
          hint: 'Every point on the $y$-axis has $x = 0$.',
          solution: [`On the $y$-axis $x = 0$, so $y = ${tex.num(f(0))}$, the constant term.`, `The point is $${pt(0, c)}$.`]
        };
      }
    },
    {
      // Recognise a line or a parabola (and which way up) from its equation
      id: 'g-shape', level: 1,
      make(r) {
        const kind = r.pick(['up', 'down', 'U', 'cap']);
        const choices = ['A straight line sloping upwards', 'A straight line sloping downwards', 'A U-shaped parabola with a lowest point', 'An upside-down U-shaped parabola ($\\cap$) with a highest point'];
        const line2 = 'There is no $x^2$ term, so the graph is a straight line, not a parabola.';
        const curve2 = 'The $x^2$ term makes the graph a curve (a parabola), not a straight line.';
        const fx = r.chance(0.5) ? 'y' : 'f(x)';
        let eq, why, correct, solution;
        if (kind === 'up' || kind === 'down') {
          const m = (kind === 'up' ? 1 : -1) * r.int(1, 5), c = r.nonzero(-6, 6);
          eq = r.chance(0.5) ? tex.poly([m, c]) : `${tex.num(c)} ${tex.coef(m, 'x')}`;
          const mx = tex.coef(m, 'x', true);
          correct = kind === 'up' ? 0 : 1;
          why = kind === 'up'
            ? {1: `The $x$ term is $${mx}$, which is positive, so the line slopes upwards.`, 2: line2, 3: line2}
            : {0: `The $x$ term is $${mx}$, which is negative, so the line slopes downwards from left to right.`, 2: line2, 3: line2};
          solution = ['There is no $x^2$ term, so the function is linear: its graph is a straight line.',
            `The $x$ term is $${mx}$, ${m > 0 ? 'positive, so the line slopes upwards' : 'negative, so the line slopes downwards'}.`];
        } else {
          const a = (kind === 'U' ? 1 : -1) * r.pick([1, 1, 2, 3]), b = r.nonzero(-5, 5), c = r.int(-6, 6);
          eq = r.chance(0.5) ? tex.poly([a, b, c])
            : [[c, 0], [b, 1], [a, 2]].filter(([v]) => v !== 0).map(([v, p], i) => tex.term(v, 'x', p, i === 0)).join(' ');
          const ax = tex.term(a, 'x', 2, true);
          correct = kind === 'U' ? 2 : 3;
          why = kind === 'U'
            ? {0: curve2, 1: curve2, 3: `The $x^2$ term is $${ax}$, which is positive, so the parabola opens upwards: a U with a lowest point.`}
            : {0: curve2, 1: curve2, 2: `The $x^2$ term is $${ax}$, which is negative, so the parabola is upside down, with a highest point. Its position in the expression does not matter.`};
          solution = ['There is an $x^2$ term, so the function is quadratic: its graph is a parabola.',
            `The $x^2$ term is $${ax}$, ${a > 0 ? 'positive, so it is U-shaped with a lowest point' : 'negative, so it is upside down ($\\cap$) with a highest point'}.`];
        }
        return {
          level: 1, calc: false,
          prompt: r.pick([`Which of these describes the graph of $${fx} = ${eq}$?`, `What shape is the graph of $${fx} = ${eq}$?`]),
          answer: {type: 'mcq', choices, correct, why},
          hint: 'Is there an $x^2$ term? Then look at the sign of the highest power of $x$, wherever it is written.',
          solution
        };
      }
    },
    {
      // Zeros of a quadratic to 3 s.f. or 2 d.p. with the zero (root) tool
      id: 'g-zeros', level: 2,
      make(r) {
        let a, b, c, D, r1, r2;
        do {
          a = r.pick([1, 1, 1, -1, 2]); b = r.int(-6, 6); c = r.nonzero(-8, 8);
          D = b * b - 4 * a * c;
          if (D > 0) { const s = Math.sqrt(D); [r1, r2] = [(-b - s) / (2 * a), (-b + s) / (2 * a)].sort((u, v) => u - v); }
        } while (D <= 0 || isSquare(D) || Math.min(Math.abs(r1), Math.abs(r2)) < 0.15 || Math.max(Math.abs(r1), Math.abs(r2)) > 9 || nearWhole(r1) || nearWhole(r2));
        const eq = tex.poly([a, b, c]), h = -b / (2 * a);
        const spec = r.chance(0.6) ? {sf: 3} : {dp: 2};
        const s1 = shown(r1, spec), s2 = shown(r2, spec);
        return {
          level: 2, calc: true,
          prompt: r.chance(0.5)
            ? `Use your graphic display calculator to find the zeros of $f(x) = ${eq}$. Give your answers correct to ${howRound(spec)}.`
            : `Use your graphic display calculator to solve $${eq} = 0$. Give your answers correct to ${howRound(spec)}.`,
          answer: {type: 'set', values: [r1, r2], ...spec},
          hint: `Graph $y = ${eq}$ and use the zero (root) tool once for each place where the curve crosses the $x$-axis.`,
          solution: [`Graph $y = ${eq}$: it crosses the $x$-axis twice.`, `Zero (root) gives $x = ${disp(r1)}$ and $x = ${disp(r2)}$.`,
            `$x = ${s1}$ or $x = ${s2}$ (${shortRound(spec)})`,
            `Check: the vertex is at $x = ${tex.num(h)}$, halfway between the zeros: $\\dfrac{${s1} + ${parS(s2)}}{2} \\approx ${tex.num(h)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Vertex (or the maximum/minimum value) of a quadratic with a decimal vertex
      id: 'g-vertex', level: 2,
      make(r) {
        const a = r.pick([1, -1, 2, -2]);
        const b = Math.abs(a) === 1 ? r.pick([-7, -5, -3, -1, 1, 3, 5, 7]) : r.pick([-7, -6, -5, -3, -2, -1, 1, 2, 3, 5, 6, 7]);
        let c, k;
        do { c = r.int(-6, 6); k = c - (b * b) / (4 * a); } while (Math.abs(k) >= 10);   // at most 4 s.f., e.g. -6.125
        const h = -b / (2 * a);
        const eq = tex.poly([a, b, c]), mm = a > 0 ? 'minimum' : 'maximum';
        const shape = a > 0 ? 'positive, so the graph is U-shaped: use the minimum tool' : 'negative, so the graph is ∩-shaped: use the maximum tool';
        const check = `Check by symmetry: at $x = ${tex.num(h - 1)}$ and at $x = ${tex.num(h + 1)}$, $y = ${tex.num(k + a)}$ both times $\\checkmark$`;
        if (r.chance(0.5)) {
          return {
            level: 2, calc: true,
            prompt: r.pick([`Use your graphic display calculator to find the coordinates of the vertex of $y = ${eq}$.`,
              `Use your graphic display calculator to find the coordinates of the ${mm} point of the graph of $y = ${eq}$.`]),
            answer: {type: 'point', value: [h, k]},
            hint: `The $x^2$ term is ${a > 0 ? 'positive' : 'negative'}. Which tool finds this turning point?`,
            solution: [`The $x^2$ term is ${shape}.`, `The calculator gives the vertex $${pt(h, k)}$.`, check]
          };
        }
        return {
          level: 2, calc: true,
          prompt: `$f(x) = ${eq}$. Use your graphic display calculator to find the ${mm} value of $f(x)$.`,
          answer: {type: 'number', value: k},
          hint: `The ${mm} value of $f(x)$ is the $y$-coordinate of the turning point, not its $x$-coordinate.`,
          solution: [`The $x^2$ term is ${shape}.`, `The calculator gives the vertex $${pt(h, k)}$.`,
            `The ${mm} value of $f(x)$ is the $y$-coordinate: $${tex.num(k)}$. (It happens when $x = ${tex.num(h)}$.)`, check]
        };
      }
    },
    {
      // Local maximum or minimum of a cubic (an unfamiliar function) with the max/min tools
      id: 'g-cubic', level: 2,
      make(r) {
        const s = r.sign(), q = r.int(-4, 4);
        let co, mx, mn;
        if (r.chance(0.5)) {
          const d = r.pick([1, 1, 2]);
          co = [s, 0, -3 * s * d * d, q];
          mx = s > 0 ? [-d, 2 * d ** 3 + q] : [d, 2 * d ** 3 + q];
          mn = s > 0 ? [d, -2 * d ** 3 + q] : [-d, -2 * d ** 3 + q];
        } else {
          const p = r.sign();
          co = [s, -3 * s * p, 0, q];
          const P0 = [0, q], P1 = [2 * p, q - 4 * s * p];
          [mx, mn] = s * p > 0 ? [P0, P1] : [P1, P0];
        }
        const eq = tex.poly(co), wantMax = r.chance(0.5), P = wantMax ? mx : mn;
        return {
          level: 2, calc: true,
          prompt: `Use your graphic display calculator to find the coordinates of the local ${wantMax ? 'maximum' : 'minimum'} point of $y = ${eq}$.`,
          answer: {type: 'point', value: P},
          hint: `Graph it: the curve has a hill and a valley. Use the ${wantMax ? 'maximum tool on the hill' : 'minimum tool in the valley'}.`,
          solution: [`Graph $y = ${eq}$. It has a local maximum at $${pt(...mx)}$ and a local minimum at $${pt(...mn)}$.`,
            `The local ${wantMax ? 'maximum' : 'minimum'} point is $${pt(...P)}$.`,
            `Check: at $x = ${tex.num(P[0])}$, $y = ${substCheck(co, P[0])}$ $\\checkmark$`]
        };
      }
    },
    {
      // Solve f(x) = g(x) with intersect: quadratic = line, or k^x = line (unfamiliar), answers to 3 s.f.
      id: 'g-solve', level: 3,
      make(r) {
        const spec = {sf: 3};
        let L, R, Lplain, roots, rearr;
        if (r.chance(0.5)) {
          let a, b, c, m, d, B, C, D;
          let tries = 0;
          do {
            a = r.pick([1, 1, -1]); b = r.int(-4, 4); c = r.int(-5, 5); m = r.pick([-2, -1, 1, 2, 3]); d = r.int(-4, 4);
            B = b - m; C = c - d; D = B * B - 4 * a * C;
            roots = D > 0 ? [(-B - Math.sqrt(D)) / (2 * a), (-B + Math.sqrt(D)) / (2 * a)].sort((u, v) => u - v) : [];
            tries++;
          } while (tries < 40 && (D <= 0 || isSquare(D) || roots.some(x => Math.abs(x) < 0.15 || Math.abs(x) > 8 || nearWhole(x))));
          if (D <= 0 || isSquare(D) || roots.some(x => Math.abs(x) < 0.15 || Math.abs(x) > 8 || nearWhole(x))) {
            [a, b, c, m, d] = [1, -2, -1, -1, 3]; B = -1; C = -4; roots = [(1 - Math.sqrt(17)) / 2, (1 + Math.sqrt(17)) / 2];
          }
          L = tex.poly([a, b, c]); R = tex.poly([m, d]); Lplain = null;
          rearr = `${tex.poly([a, B, C])} = 0`;
        } else {
          let k, m, d, tries = 0, ok = false;
          do {
            k = r.pick([2, 2, 3]); m = r.pick([0, 1, 1, 2, 3, -1, -2]); d = m === 0 ? r.pick([3, 5, 6, 7, 10, 12]) : r.int(2, 7);
            const f = x => k ** x - (m * x + d);
            roots = rootsOf(f, -8, 8);
            ok = roots.length >= 1 && roots.length <= 2 && roots.every(x => !nearWhole(x) && Math.abs(x) >= 0.15 && Math.abs(x) <= 7);
            tries++;
          } while (!ok && tries < 40);
          if (!ok) { k = 2; m = 1; d = 3; roots = [-2.8625003712202988, 2.4449075546102073]; }
          L = `${k}^x`; R = m === 0 ? tex.num(d) : tex.poly([m, d]); Lplain = k;
          rearr = `${k}^x ${m ? tex.coef(-m, 'x') : ''} ${tex.signed(-d)} = 0`.replace(/\s+/g, ' ');
        }
        const n = roots.length;
        const xs = roots.map(x => `x = ${shown(x, spec)}`);
        return {
          level: 3, calc: true,
          prompt: `Use your graphic display calculator to solve $${L} = ${R}$. Give your ${n > 1 ? 'answers' : 'answer'} correct to 3 significant figures.`,
          answer: {type: 'set', values: roots, ...spec},
          hint: `Graph $y = ${L}$ and $y = ${R}$ on the same axes. The solutions are the $x$-coordinates of the crossing points, so make sure the window shows them all.`,
          solution: [`Enter $y_1 = ${L}$ and $y_2 = ${R}$.`,
            `Intersect at ${n > 1 ? 'each crossing' : 'the crossing'} gives $${roots.map(x => `x = ${disp(x)}`).join('$ and $')}$.`,
            Lplain ? `There ${n > 1 ? `are no other crossings: $${L}$ grows faster than any line to the right, and gets close to $0$ to the left` : 'is only one crossing'}.`
              : `Or rearrange to $${rearr}$ and use zero (root): the same values.`,
            `$${xs.join(' \\quad\\text{or}\\quad ')}$ (3 s.f.)`]
        };
      }
    },
    {
      // Projectile in context: greatest height, when it happens, or when it lands
      id: 'g-context', level: 3,
      make(r) {
        const ctx = r.pick(['ball', 'stone', 'rocket']);
        let h0, u;
        if (ctx === 'ball') { h0 = r.pick([1, 1.5, 2]); u = r.int(8, 16); }
        else if (ctx === 'stone') { h0 = r.pick([15, 20, 25, 30, 40]); u = r.int(5, 12); }
        else { h0 = r.pick([0.5, 1]); u = r.int(18, 30); }
        while (isSquare(u * u + 20 * h0)) u++;
        const T = (u + Math.sqrt(u * u + 20 * h0)) / 10, tm = u / 10, H = h0 + (u * u) / 20;
        const eqT = `${tex.num(h0)} + ${u}t - 5t^2`, eqX = `${tex.num(h0)} + ${u}x - 5x^2`;
        const obj = ctx === 'rocket' ? 'model rocket' : ctx;
        const intro = ctx === 'ball' ? `A ball is thrown upwards. Its height, $h$ metres, $t$ seconds after it is thrown is given by $h = ${eqT}$.`
          : ctx === 'stone' ? `A stone is thrown upwards from the top of a cliff. Its height above the sea, $h$ metres, $t$ seconds later is given by $h = ${eqT}$.`
            : `A model rocket is launched from a platform. Its height, $h$ metres, $t$ seconds after launch is given by $h = ${eqT}$.`;
        const lands = ctx === 'stone' ? 'hits the sea' : 'hits the ground';
        const window = `Enter $y = ${eqX}$ with a window such as $0 \\le x \\le ${Math.ceil(T)}$, $0 \\le y \\le ${Math.ceil((H + 1) / 5) * 5}$.`;
        const vertex = `The $-5t^2$ term makes the graph ∩-shaped, so use maximum: the vertex is $${pt(tm, H)}$.`;
        const ask = r.pick(['max', 'tmax', 'land']);
        if (ask === 'max') {
          return {
            level: 3, calc: true,
            prompt: `${intro} Use your graphic display calculator to find the greatest height ${ctx === 'stone' ? 'of the stone above the sea' : `of the ${obj}`}.`,
            answer: {type: 'number', value: H, unit: 'm'},
            hint: 'Graph it with $x$ for $t$. The greatest height is the $y$-coordinate of the turning point.',
            solution: [window, vertex, `The greatest height is the $y$-coordinate: $${tex.num(H)}$ m.`]
          };
        }
        if (ask === 'tmax') {
          return {
            level: 3, calc: true,
            prompt: `${intro} Use your graphic display calculator to find how many seconds after ${ctx === 'rocket' ? 'launch' : 'being thrown'} the ${obj} reaches its greatest height.`,
            answer: {type: 'number', value: tm, unit: 's'},
            hint: 'Graph it with $x$ for $t$. The time is the $x$-coordinate of the turning point.',
            solution: [window, vertex, `The time is the $x$-coordinate: $${tex.num(tm)}$ s (the greatest height is $${tex.num(H)}$ m).`]
          };
        }
        return {
          level: 3, calc: true,
          prompt: `${intro} Use your graphic display calculator to find the time when the ${obj} ${lands}. Give your answer correct to 3 significant figures.`,
          answer: {type: 'number', value: T, sf: 3, unit: 's'},
          hint: `The ${obj} ${lands} when $h = 0$. Which calculator tool finds where a graph crosses the $x$-axis?`,
          solution: [window, `It ${lands} when $h = 0$, so use zero (root) on the positive side: $x = ${disp(T)}$.`,
            'The other zero is negative, before the throw, so ignore it.', `$t = ${shown(T, {sf: 3})}$ s (3 s.f.)`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running examples: 2^x = x^2 (solutions −0.767, 2, 4) and y = x^2 − 2x − 4 (zeros 1 ± √5, vertex (1, −5)).
  // Curves blue, second graphs yellow, solutions/crossings pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-3, 5, -2, 18], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'No algebra you know can solve this: two to the power x equals x squared. But a graphic display calculator can.',
            do: [{title: 'Graphs on a calculator'}, {math: '2^x = x^2', id: 'eq'}]},
          {say: 'Draw each side as a graph: y equals two to the x, and y equals x squared.',
            do: [{draw: [{fn: '2^x', id: 'e', color: 'blue', label: '$y = 2^x$'}, {fn: 'x^2', id: 's', color: 'yellow', label: '$y = x^2$'}]},
              {math: 'y = 2^x \\quad\\text{and}\\quad y = x^2', id: 'two'}]},
          {say: 'Where the graphs cross, the two sides are equal. At x equals two, both are four. At x equals four, both are sixteen.',
            do: [{draw: [{point: [2, 4], id: 'p1', color: 'pink'}, {point: [4, 16], id: 'p2', color: 'pink'}]},
              {math: 'x = 2: \\quad 2^x = 4, \\quad x^2 = 4', id: 'c2'}, {math: 'x = 4: \\quad 2^x = 16, \\quad x^2 = 16', id: 'c4'}]},
          {say: 'And once more, at about minus nought point seven six seven. Three solutions from one picture.',
            do: [{draw: {point: [-0.767, 0.588], id: 'p3', color: 'pink'}}, {highlight: 'p3'}, {math: 'x \\approx -0.767,\\quad 2,\\quad 4', id: 'all'}, {box: 'all'}]},
          {say: 'You will learn to recognise shapes, choose a window, and find zeros, turning points and crossings.',
            do: [{fade: 'two'}, {fade: 'c2'}, {fade: 'c4'}, {list: ['Recognise lines and parabolas', 'Choose a window that shows everything', 'Find zeros, turning points and crossings']}]}
        ]
      },
      {
        chapter: 'Two shapes',
        layout: 'split',
        figure: {view: [-4, 4, -5, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Two shapes to know on sight. A linear function, A x plus B, is a straight line, like three x minus two.',
            do: [{title: 'Two shapes to know'}, {math: 'f(x) = ax + b', id: 'lin'},
              {draw: {fn: '3x-2', id: 'L', color: 'blue', label: '$y = 3x - 2$'}}]},
          {say: 'A is the gradient: up three for every one across. B is where it crosses the y axis: minus two.',
            do: [{draw: [{seg: [[0, -2], [1, -2]], id: 'run', color: 'green', dashed: true, label: '$1$', anchor: 's'},
              {seg: [[1, -2], [1, 1]], id: 'rise', color: 'pink', dashed: true, label: '$3$', anchor: 'e'}, {point: [0, -2], id: 'B', color: 'yellow'}]},
            {math: 'a = 3, \\quad b = -2', id: 'ab'}]},
          {say: 'A quadratic, A x squared plus B x plus C, makes a parabola. With A positive, it is a U, with a lowest point.',
            do: [{clear: 'figure'}, {math: 'f(x) = ax^2 + bx + c', id: 'quad'},
              {draw: {fn: 'a*(x-1)^2+k', params: {a: 1, k: -3}, id: 'P', color: 'blue'}}, {math: 'f(x) = x^2 - 2x - 2', id: 'ex'}]},
          {say: 'Make A negative and it flips over: an upside down U, with a highest point.',
            do: [{animate: {id: 'P', to: {params: {a: -1, k: 4}}, dur: 2}}, {replace: 'ex', math: 'f(x) = -x^2 + 2x + 3'}]},
          {say: 'Either way, it is symmetrical about a vertical line through its turning point, the vertex.',
            do: [{draw: [{seg: [[1, -4.8], [1, 6.8]], color: 'muted', dashed: true, label: '$x = 1$', labelAt: 0.1, anchor: 'e'},
              {point: [1, 4], id: 'V', color: 'pink', label: 'vertex', anchor: 'ne'}]}]},
          {say: 'So check the sign of the x squared term, wherever it is written. Three plus two x minus x squared is a hill.',
            do: [{math: '3 + 2x - x^2', id: 'trap', note: 'negative $x^2$: a hill'}]}
        ]
      },
      {
        chapter: 'Choosing the window',
        layout: 'split',
        figure: {view: [-3.5, 5.5, -2, 18], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Back to two to the x equals x squared, with a window of x from minus three to three, and y from minus one to eight.',
            do: [{title: 'Choosing the window'}, {math: '-3 \\le x \\le 3, \\quad -1 \\le y \\le 8', id: 'w'},
              {draw: {rect: [[-3, -1], 6, 9], id: 'win', color: 'muted', dashed: true}}]},
          {say: 'You would see only two crossings, and be tempted to say two solutions.',
            do: [{draw: [{fn: '2^x', domain: [-3, 3], color: 'blue'}, {fn: 'x^2', domain: [-2.83, 2.83], color: 'yellow'},
              {point: [-0.767, 0.588], color: 'pink'}, {point: [2, 4], color: 'pink'}]}, {text: 'Two crossings, so two solutions?', tone: 'warn', id: 'q'}]},
          {say: 'But both graphs run off the top of the screen. A table of values shows where they go next.',
            do: [{math: POW_TABLE, id: 'tab'}]},
          {say: 'At x equals four, both are sixteen. A third solution, hiding above the window.',
            do: [{replace: 'tab', math: POW_TABLE_HI},
              {draw: [{fn: '2^x', domain: [3, 5.5], color: 'blue'}, {fn: 'x^2', domain: [2.83, 5.5], color: 'yellow'}, {fn: 'x^2', domain: [-3.5, -2.83], color: 'yellow'},
                {point: [4, 16], id: 'p4', color: 'pink'}]}, {highlight: 'p4'}]},
          {say: 'So check the table before you trust the window.',
            do: [{fade: 'q'}, {text: 'Check the table before you trust the window.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Key features',
        layout: 'split',
        figure: {view: [-3, 5, -6, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Now the tools, on y equals x squared minus two x minus four. The graph menu finds its key points.',
            do: [{title: 'Finding key features'}, {math: 'y = x^2 - 2x - 4', id: 'eq'},
              {draw: {fn: 'x^2-2x-4', id: 'C', color: 'blue'}}]},
          {say: 'Zero, or root, finds where it crosses the x axis: about minus one point two four, and three point two four.',
            do: [{draw: [{point: [-1.236, 0], id: 'z1', color: 'pink'}, {point: [3.236, 0], id: 'z2', color: 'pink'}]},
              {math: '\\text{zeros: } x \\approx -1.24,\\ 3.24', id: 'z', note: '3 s.f.'}]},
          {say: 'Minimum finds the lowest point, the vertex, at one, minus five. On a hill-shaped graph, use maximum instead.',
            do: [{draw: {point: [1, -5], id: 'V', color: 'yellow', label: '$(1, -5)$', anchor: 's'}}, {math: '\\text{minimum: } (1, -5)', id: 'm'}]},
          {say: 'And x equals zero gives the y intercept: minus four.',
            do: [{draw: {point: [0, -4], id: 'Y', color: 'green'}}, {math: 'y\\text{-intercept: } (0, -4)', id: 'yi'}]},
          {say: 'Round decimals to three significant figures. Exact values, like one, minus five, stay exact.',
            do: [{text: 'Decimals: $3$ s.f. Exact values stay exact.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Solving equations',
        layout: 'split',
        figure: {view: [-3, 5, -6, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To solve an equation, graph each side. For x squared minus two x minus four equals two minus x, that is a curve and a line.',
            do: [{title: 'Solving equations'}, {math: 'x^2 - 2x - 4 = 2 - x', id: 'eq'},
              {draw: [{fn: 'x^2-2x-4', color: 'blue', label: '$y_1 = x^2 - 2x - 4$'}, {fn: '2-x', id: 'L', color: 'yellow', label: '$y_2 = 2 - x$'}]}]},
          {say: 'Intersect finds the crossing points: minus two, four, and three, minus one.',
            do: [{draw: [{point: [-2, 4], id: 'a', color: 'pink'}, {point: [3, -1], id: 'b', color: 'pink'}]},
              {math: '(-2, 4) \\quad\\text{and}\\quad (3, -1)', id: 'pts'}]},
          {say: 'The equation asks for x, so x equals minus two, or x equals three. Not the y values.',
            do: [{math: 'x = -2 \\quad\\text{or}\\quad x = 3', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-3, 5, -6, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Your turn. Here is the same curve, and the line y equals one.',
            do: [{title: 'Your turn'}, {text: 'The curve $y = x^2 - 2x - 4$ and the line $y = 1$.'},
              {draw: [{fn: 'x^2-2x-4', color: 'blue', label: '$y = x^2 - 2x - 4$'}, {fn: '1', color: 'yellow', label: '$y = 1$', labelAt: -2.4}]}]},
          {say: 'Solve x squared minus two x minus four equals one, to three significant figures.',
            do: [{math: 'x^2 - 2x - 4 = 1', id: 'q'}, {try: 'Solve $x^2 - 2x - 4 = 1$, to 3 significant figures.', seconds: 8}]},
          {say: 'Intersect gives about minus one point four five, and three point four five.',
            do: [{answer: '$x \\approx -1.45$ or $x \\approx 3.45$'},
              {draw: [{point: [-1.449, 1], color: 'pink'}, {point: [3.449, 1], color: 'pink'},
                {seg: [[-1.449, 1], [-1.449, 0]], color: 'pink', dashed: true}, {seg: [[3.449, 1], [3.449, 0]], color: 'pink', dashed: true}]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-0.7, 3.2, -1.2, 10.5], axes: true, grid: true, ticks: [0.5, 1], axisLabels: ['t', 'h']},
        beats: [
          {say: 'Exam style. A ball\'s height, h metres, after t seconds is one point five plus twelve t minus five t squared. Find its greatest height, and when it lands.',
            do: [{title: 'Exam-style'}, {math: 'h = 1.5 + 12t - 5t^2', id: 'h'}, {text: 'Find the greatest height, and when the ball lands.'}]},
          {say: 'Enter it with x for t. Time and height cannot be negative, so try x from nought to three, and y from nought to ten.',
            do: [{math: '0 \\le x \\le 3, \\quad 0 \\le y \\le 10', id: 'w'}, {draw: {fn: '1.5+12x-5x^2', domain: [0, 2.519], id: 'C', color: 'blue'}}]},
          {say: 'Minus five t squared makes a hill, so use maximum. The vertex is at one point two, eight point seven.',
            do: [{draw: {point: [1.2, 8.7], id: 'V', color: 'yellow', label: '$(1.2,\\ 8.7)$', anchor: 'n'}}, {math: '\\text{maximum: } (1.2,\\ 8.7)', id: 'mx'}]},
          {say: 'The greatest height is the y value: eight point seven metres.',
            do: [{fade: 'w'}, {math: '\\text{greatest height} = 8.7 \\text{ m}', id: 'gh'}, {box: 'gh'}]},
          {say: 'It lands when h is zero. Zero gives two point five one nine: about two point five two seconds.',
            do: [{fade: 'mx'}, {draw: {point: [2.519, 0], id: 'Z', color: 'pink'}}, {math: 't = 2.519\\ldots \\approx 2.52 \\text{ s}', id: 't', note: '3 s.f.'}, {box: 't'}]},
          {say: 'The other zero is at a negative time, before the throw, so ignore it.',
            do: [{draw: [{fn: '1.5+12x-5x^2', domain: [-0.5, 0], color: 'muted', dashed: true}, {point: [-0.119, 0], color: 'muted', label: '$(-0.119,\\ 0)$', anchor: 'n'}]},
              {text: 'The negative zero is before the throw: ignore it.', tone: 'muted'}]}
        ]
      },
      {
        chapter: 'Watch out',
        layout: 'split',
        figure: {view: [-1, 3.5, -2, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Two slips to avoid. For three plus five x minus two x squared, the maximum is at one point two five, six point one two five.',
            do: [{title: 'Watch out'}, {math: 'y = 3 + 5x - 2x^2', id: 'eq'}, {draw: [{fn: '3+5x-2x^2', color: 'blue'}, {point: [1.25, 6.125], id: 'V', color: 'yellow'}]},
              {math: '\\text{maximum: } (1.25,\\ 6.125)', id: 'mx'}]},
          {say: 'The maximum value is the y coordinate, six point one two five. One point two five is only where it happens.',
            do: [{draw: [{seg: [[0, 6.125], [1.25, 6.125]], color: 'pink', dashed: true, label: '$6.125$', anchor: 'n'},
              {seg: [[1.25, 6.125], [1.25, 0]], color: 'green', dashed: true, label: '$x = 1.25$', anchor: 'e'}]},
            {math: '\\text{max value} = 1.25', id: 'w1', note: 'wrong: that is $x$'}, {strike: 'w1'}, {math: '\\text{max value} = 6.125', id: 'r1'}]},
          {say: 'Second, rearranging x cubed equals four x plus one.',
            do: [{fade: 'w1'}, {fade: 'r1'}, {fade: 'mx'}, {math: 'x^3 = 4x + 1', id: 'c'}]},
          {say: 'Every term you move changes sign: x cubed minus four x minus one equals zero. Not plus one.',
            do: [{math: 'x^3 - 4x + 1 = 0', id: 'w2', note: 'wrong sign'}, {strike: 'w2'}, {math: 'x^3 - 4x - 1 = 0', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3, 5, -6, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Linear means a straight line. Quadratic means a parabola: a U if x squared is positive, a hill if negative.',
            do: [{title: 'Recap'}, {text: 'Line: $ax + b$. Parabola: $ax^2 + bx + c$.'},
              {draw: [{fn: 'x^2-2x-4', color: 'blue', label: '$y = x^2 - 2x - 4$'}, {fn: '2-x', color: 'yellow', label: '$y = 2 - x$'}]}]},
          {say: 'Choose a window that shows every key point, and check the table.',
            do: [{text: 'Window: show every key point. Check the table.'}]},
          {say: 'Zero, minimum, maximum and intersect do the rest. To solve an equation, graph both sides and read the x values where they cross.',
            do: [{text: 'Tools: zero, minimum, maximum, intersect.'}, {math: '\\text{solutions} = x\\text{-values where they cross}', id: 'rule'},
              {draw: [{point: [-2, 4], color: 'pink'}, {point: [3, -1], color: 'pink'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
