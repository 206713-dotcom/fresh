// Coordinates, lines and gradient (0580 C3.1, C3.3, C3.5, C3.6; 0607 C4.1, C4.2, C4.4, C4.5): coordinates in
// four quadrants; gradient counted from a grid (rise over run); reading m and c from y = mx + c (any order);
// finding the equation of a drawn line; x = k and y = k; parallel lines through a given point.
// Drawing lines from a table of values (C3.2) is in `graphs`. Calculating a gradient from coordinates alone
// (E3.3), length and midpoint (E3.4 / 0607 C4.3) and perpendicular lines (E3.7) are in `distance-midpoint`.
import {tex, plain, gcd, simplify} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const spaced = s => s.replace(/(?<=[^\s+\-=(^{])([+-])/g, ' $1 ');
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** Square-grid figure for a practice card, with numbers every 1. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1, equal: true, items});
/** A marked point, labelled with its coordinates unless a label is given. */
const dot = (x, y, label, anchor) => ({point: [x, y], color: 'yellow', label: label ?? `$${pt(x, y)}$`, ...(anchor ? {anchor} : {})});
/** "1 square" / "3 squares". */
const squares = n => (n === 1 ? '$1$ square' : `$${n}$ squares`);
/** The x term of y = mx + c with m = p/q: '2x', '-x', '\\frac{1}{2}x', '-\\frac{1}{2}x'. */
function xTerm(p, q) {
  const [a, b] = simplify(p, q);
  if (b === 1) return tex.coef(a, 'x', true);
  return `${a < 0 ? '-' : ''}\\frac{${Math.abs(a)}}{${b}}x`;
}
/** "y = 2x - 3" in TeX, for gradient p/q and intercept c. */
const lineTex = (p, q, c) => `y = ${xTerm(p, q)}${c ? ` ${c < 0 ? '-' : '+'} ${tex.num(Math.abs(c))}` : ''}`;
/** The same line as a parser string for an answer value: '2x-3', '-x/2+4'. */
function linePlain(p, q, c) {
  const [a, b] = simplify(p, q);
  const xs = b === 1 ? plain.coef(a, 'x', true) : `${a < 0 ? '-' : ''}${Math.abs(a) === 1 ? 'x' : `${Math.abs(a)}*x`}/${b}`;
  return xs + (c ? (c < 0 ? `-${-c}` : `+${c}`) : '');
}
/** "From (x1, y1) to (x2, y2): 3 across and 6 up, so m = 6/3 = 2." (points sorted left to right). */
function riseRun(A, B) {
  const [L, R] = A[0] < B[0] ? [A, B] : [B, A];
  const run = R[0] - L[0], rise = R[1] - L[1], g = gcd(Math.abs(rise), run);
  const tidy = g > 1 || run === 1 || rise < 0 ? ` = ${tex.frac(rise, run)}` : '';
  return `From $${pt(...L)}$ to $${pt(...R)}$: $${run}$ across and $${Math.abs(rise)}$ ${rise > 0 ? 'up' : 'down'}, so $m = \\dfrac{${rise}}{${run}}${tidy}$.`;
}

// Contexts for the "straight-line model" generator: every reading lands on a grid corner.
const CONTEXTS = [
  {intro: 'The graph shows the cost, $C$ ringgit, of hiring a bicycle for $t$ hours.', y: 'C', x: 't', ms: [2, 3, 4], cs: [4, 8, 12], T: 4, xEnd: 8, ticks: [1, 4],
    meaning: (m, c) => `A fixed charge of RM ${c}, plus RM ${m} for each hour.`},
  {intro: 'The graph shows the fare, $C$ ringgit, for a taxi journey of $d$ km.', y: 'C', x: 'd', ms: [2, 3], cs: [5, 10], T: 5, xEnd: 10, ticks: [1, 5],
    meaning: (m, c) => `A starting charge of RM ${c}, plus RM ${m} for each kilometre.`},
  {intro: 'Water flows into a tank at a steady rate. The graph shows the volume, $V$ litres, of water in the tank after $t$ minutes.', y: 'V', x: 't', ms: [5, 10, 15], cs: [10, 20, 30], T: 4, xEnd: 8, ticks: [1, 10],
    meaning: (m, c) => `The tank starts with $${c}$ litres and gains $${m}$ litres every minute.`},
  {intro: 'A candle burns down at a steady rate. The graph shows its height, $h$ cm, $t$ hours after it is lit.', y: 'h', x: 't', ms: [-2, -3], cs: [24, 30, 36], T: 6, xEnd: 8, ticks: [1, 6],
    meaning: (m, c) => `The candle starts $${c}$ cm tall and gets $${-m}$ cm shorter every hour.`},
  {intro: 'An electrician charges a call-out fee plus an amount for each hour. The graph shows the total charge, $C$ ringgit, for a job lasting $t$ hours.', y: 'C', x: 't', ms: [20, 30, 40], cs: [40, 60, 80], T: 2, xEnd: 5, ticks: [1, 20],
    meaning: (m, c) => `A call-out fee of RM ${c}, plus RM ${m} for each hour.`}
];

export default {
  id: 'coordinates',
  title: 'Coordinates, lines and gradient',
  unit: 'coordinates',
  tier: 'core',
  requires: ['graphs'],
  syllabus: {'0580': ['C3.1', 'C3.3', 'C3.5', 'C3.6'], '0607': ['C4.1', 'C4.2', 'C4.4', 'C4.5']},
  summary: 'Plot points in all four quadrants, find a gradient from a grid, and use y = mx + c, including parallel lines.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Maps, game screens and graphs all pin down a position with just two numbers. Once you can read them, you can measure how steep a line is and describe the whole line with one short equation.',
    sections: [
      {
        title: 'Coordinates in four quadrants',
        body: [
          'A point is written $(x, y)$. The first number, $x$, says how far **across** from the origin $(0, 0)$; the second, $y$, says how far **up**. Negative numbers go the other way: left for $x$, down for $y$.',
          'So $(3, 2)$ is $3$ right and $2$ up, while $(-4, -1)$ is $4$ left and $1$ down. Points on the $y$-axis have $x = 0$, like $(0, 5)$; points on the $x$-axis have $y = 0$, like $(-2, 0)$.'
        ],
        tip: 'Across first, then up: "along the corridor, then up the stairs". $(2, 3)$ and $(3, 2)$ are different points.'
      },
      {
        title: 'Gradient: how steep a line is',
        body: [
          'The **gradient** of a straight line is how far it goes up for every $1$ across. To find it on a grid, choose two points where the line passes exactly through grid corners, as far apart as you can.',
          'Move from the left-hand point to the right-hand point. Count the squares across (the run) and the squares up or down (the rise), then divide the rise by the run. A rise of $6$ over a run of $3$ gives a gradient of $2$: up $2$ for every $1$ across.',
          'Always read a line from left to right, like text. An uphill line has a positive gradient. A downhill line has a negative gradient, because its rise is really a fall. A horizontal line has gradient $0$.'
        ],
        formula: '\\text{gradient} = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{\\text{change in } y}{\\text{change in } x}',
        tip: 'Sense check: a steep line has a gradient bigger than $1$ (or below $-1$); a gentle line has a gradient between $-1$ and $1$. If your answer does not match the picture, you may have divided the wrong way up.'
      },
      {
        title: 'The equation $y = mx + c$',
        body: [
          'Every straight line except a vertical one has an equation $y = mx + c$. The number multiplying $x$, $m$, is the gradient. The number on its own, $c$, is the **intercept**: the line crosses the $y$-axis at $(0, c)$, because putting $x = 0$ into the equation leaves $y = c$.',
          'For $y = 6x + 3$ the gradient is $6$ and the line crosses the $y$-axis at $(0, 3)$. The order can change: $y = 7 - 4x$ is $y = -4x + 7$, so its gradient is $-4$ (not $7$) and $c = 7$.',
          'To find the equation of a line on a graph, read $c$ where it crosses the $y$-axis, find $m$ by rise over run, then write $y = mx + c$ in its simplest form.',
          'Two special cases: $y = k$ is a **horizontal** line (every point on it has $y$-coordinate $k$, and its gradient is $0$), and $x = k$ is a **vertical** line (every point on it has $x$-coordinate $k$).'
        ],
        formula: 'y = mx + c',
        tip: 'Check your equation with a second point on the line: put its $x$ in, and you should get its $y$.'
      },
      {
        title: 'Parallel lines',
        body: [
          '**Parallel** lines point in the same direction, so they have the same gradient. $y = 2x + 1$ and $y = 2x - 3$ are parallel. $y = 2x + 1$ and $y = -2x + 1$ are not: their gradients are $2$ and $-2$, and they cross on the $y$-axis.',
          'To find the line parallel to $y = 4x - 1$ through $(1, -3)$: the gradient must be $4$, so the line is $y = 4x + c$. The point is on the line, so its coordinates fit the equation: $-3 = 4 \\times 1 + c$, which gives $c = -7$. The line is $y = 4x - 7$.'
        ],
        tip: 'Parallel means the same $m$ but a different $c$ (the same $c$ would be the same line). Find the new $c$ by substituting the given point.'
      }
    ],
    keyFacts: [
      {label: 'Coordinates: across, then up', tex: '(x, y)'},
      {label: 'Gradient from a grid, read left to right', tex: 'm = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{\\text{change in } y}{\\text{change in } x}'},
      {label: 'Straight line: gradient $m$, crosses the $y$-axis at $(0, c)$', tex: 'y = mx + c'},
      {label: 'Horizontal and vertical lines', tex: 'y = k \\ \\text{(horizontal)}, \\quad x = k \\ \\text{(vertical)}'},
      {label: 'Parallel lines have equal gradients', tex: 'm_1 = m_2'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Gradient from a grid',
      level: 1,
      question: 'A straight line is drawn on a grid. It passes through the grid points $(-1, 5)$ and $(2, -1)$. Find the gradient of the line.',
      steps: [
        {text: 'Read the line from left to right, so start at the point with the smaller $x$-coordinate, $(-1, 5)$, and move to $(2, -1)$.'},
        {text: 'Across: from $x = -1$ to $x = 2$ is $3$ squares to the right, so the run is $3$.', tex: '\\text{run} = 2 - (-1) = 3'},
        {text: 'Up or down: from $y = 5$ to $y = -1$ is $6$ squares down. Down counts as negative, so the rise is $-6$.', tex: '\\text{rise} = -1 - 5 = -6'},
        {text: 'Gradient is rise divided by run.', tex: '\\text{gradient} = \\dfrac{-6}{3} = -2'},
        {text: 'Sense check: the line goes down from left to right, so a negative gradient is right. It drops $2$ for every $1$ across.'}
      ],
      answer: 'The gradient is $-2$.'
    },
    {
      title: 'The equation of a line from its graph',
      level: 2,
      question: 'A straight line crosses the $y$-axis at $(0, -2)$ and passes through the point $(3, 4)$. Find the equation of the line.',
      steps: [
        {text: 'The line crosses the $y$-axis at $(0, -2)$, so the intercept is $-2$.', tex: 'c = -2'},
        {text: 'For the gradient, go from $(0, -2)$ to $(3, 4)$: that is $3$ across and $6$ up.', tex: 'm = \\dfrac{6}{3} = 2'},
        {text: 'Put $m$ and $c$ into $y = mx + c$. Adding $-2$ is the same as subtracting $2$.', tex: 'y = 2x - 2'},
        {text: 'Check with the other point: when $x = 3$ the equation should give $y = 4$.', tex: '2 \\times 3 - 2 = 4 \\quad\\checkmark'}
      ],
      answer: '$y = 2x - 2$'
    },
    {
      title: 'Exam-style: a parallel line',
      level: 3,
      question: 'The line $L$ is parallel to the line $y = 3x - 5$ and passes through the point $(2, 9)$. (a) Find the equation of $L$ in the form $y = mx + c$. (b) Show that the point $(-4, -9)$ lies on $L$.',
      steps: [
        {text: 'Parallel lines have the same gradient, so $L$ also has gradient $3$. Only $c$ is unknown.', tex: 'y = 3x + c'},
        {text: 'The point $(2, 9)$ is on $L$, so its coordinates fit the equation. Substitute $x = 2$ and $y = 9$.', tex: '9 = 3 \\times 2 + c'},
        {text: 'Solve for $c$.', tex: '9 = 6 + c \\quad\\Rightarrow\\quad c = 3'},
        {text: '(a) Write the equation in full.', tex: 'y = 3x + 3'},
        {text: '(b) "Show that" means substitute and show the $y$-coordinate comes out. Put $x = -4$ into the equation of $L$.', tex: '3 \\times (-4) + 3 = -12 + 3 = -9 \\quad\\checkmark'},
        {text: 'The equation gives $y = -9$, the $y$-coordinate of the point, so $(-4, -9)$ lies on $L$.'}
      ],
      answer: '(a) $y = 3x + 3$ (b) When $x = -4$, $y = 3(-4) + 3 = -9$, so $(-4, -9)$ lies on $L$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Plotting $(3, -2)$ by reading the second number first: $3$ up, then $2$ left.',
      right: '$(3, -2)$ is $3$ to the right (the $x$-coordinate comes first), then $2$ down.',
      why: 'Coordinates are always (across, up). Swapping them lands on a different point: $(3, -2)$ is in the bottom-right quarter of the grid, but $(-2, 3)$ is in the top-left.'
    },
    {
      wrong: 'Line through $(0, 1)$ and $(2, 7)$: gradient $= \\dfrac{\\text{run}}{\\text{rise}} = \\dfrac{2}{6} = \\dfrac{1}{3}$',
      right: 'Gradient $= \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{6}{2} = 3$',
      why: 'Gradient is the climb for every $1$ across, so the rise goes on top. This line climbs $6$ in only $2$ across: it is steep, so its gradient must be bigger than $1$.'
    },
    {
      wrong: '$y = 7 - 4x$ has gradient $7$ and crosses the $y$-axis at $(0, -4)$.',
      right: '$y = 7 - 4x$ is $y = -4x + 7$: gradient $-4$, crossing the $y$-axis at $(0, 7)$.',
      why: 'The gradient is the number multiplying $x$, with its sign, wherever it is written. Test it: at $x = 0$, $y = 7 - 0 = 7$, so the line crosses the $y$-axis at $7$, not at $-4$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The diagram shows the points $A$, $B$ and $C$ on a grid. Write down the coordinates of $A$.',
      figure: grid([-5.5, 5.5, -5.5, 5.5], [{point: [-3, 2], color: 'blue', label: '$A$'}, {point: [4, -1], color: 'blue', label: '$B$'}, {point: [0, -4], color: 'blue', label: '$C$'}]),
      answer: {type: 'point', value: [-3, 2]},
      hint: 'Start at the origin. How many squares left or right is $A$? Then how many up or down? Across comes first.',
      solution: ['$A$ is $3$ squares to the left of the origin, so $x = -3$.', 'It is $2$ squares up, so $y = 2$.', '$A$ is the point $(-3, 2)$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The diagram shows the points $P$, $Q$ and $R$ on a grid. Write down the coordinates of $R$.',
      figure: grid([-5.5, 5.5, -5.5, 5.5], [{point: [2, 3], color: 'blue', label: '$P$'}, {point: [-4, -2], color: 'blue', label: '$Q$'}, {point: [5, 0], color: 'blue', label: '$R$', anchor: 'nw'}]),
      answer: {type: 'point', value: [5, 0]},
      hint: '$R$ is on one of the axes. How far across is it, and how far up?',
      solution: ['$R$ is $5$ squares to the right of the origin, so $x = 5$.', 'It is on the $x$-axis, neither up nor down, so $y = 0$.', '$R$ is the point $(5, 0)$, not $(0, 5)$: across comes first.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Point $P$ is $2$ units to the right of the origin and $5$ units down. What are the coordinates of $P$?',
      answer: {type: 'mcq', choices: ['$(2, -5)$', '$(-5, 2)$', '$(2, 5)$', '$(-2, -5)$'], correct: 0,
        why: {1: 'The $x$-coordinate (across) always comes first. $(-5, 2)$ is $5$ left and $2$ up.',
          2: 'Down is the negative direction for $y$, so the $y$-coordinate is $-5$, not $5$.',
          3: 'Right is the positive direction for $x$, so the $x$-coordinate is $+2$, not $-2$.'}},
      hint: 'Across first, then up or down. Which directions are negative?',
      solution: ['Across: $2$ to the right, so $x = 2$.', 'Then $5$ down, so $y = -5$.', '$P$ is $(2, -5)$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The diagram shows a straight line drawn on a grid. It passes through the points $(0, -1)$ and $(2, 5)$. Find the gradient of the line.',
      figure: grid([-3, 5, -3, 7], [{fn: '3x-1', color: 'blue'}, dot(0, -1, null, 'se'), dot(2, 5, null, 'se')]),
      answer: {type: 'number', value: 3},
      hint: 'Count the squares across from one point to the other, then the squares up. Divide the up by the across.',
      solution: ['From $(0, -1)$ to $(2, 5)$: $2$ across and $6$ up.', 'Gradient $= \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{6}{2} = 3$', 'The line goes uphill, so a positive gradient makes sense.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write down the gradient of the line $y = 6x + 3$.',
      answer: {type: 'number', value: 6},
      hint: 'Compare the equation with $y = mx + c$. Which number is $m$?',
      solution: ['$y = 6x + 3$ has the form $y = mx + c$ with $m = 6$ and $c = 3$.', 'The gradient is $m = 6$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Which of these is the equation of a horizontal line?',
      answer: {type: 'mcq', choices: ['$y = 4$', '$x = 4$', '$y = 4x$', '$y = x + 4$'], correct: 0,
        why: {1: '$x = 4$ is the **vertical** line: every point on it has $x$-coordinate $4$, such as $(4, 0)$ and $(4, 5)$.',
          2: '$y = 4x$ has gradient $4$: it is a steep line through the origin.',
          3: '$y = x + 4$ has gradient $1$, so it slopes upwards.'}},
      hint: 'On a horizontal line, which coordinate stays the same for every point?',
      solution: ['On a horizontal line every point has the same $y$-coordinate.', 'So $y = 4$ is horizontal: it passes through $(0, 4)$, $(1, 4)$, $(5, 4)$, and so on. Its gradient is $0$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The diagram shows a straight line drawn on a grid. It passes through the points $(-2, 4)$ and $(2, -2)$. Find the gradient of the line.',
      figure: grid([-5, 5, -5, 6], [{fn: '1-1.5x', color: 'blue'}, dot(-2, 4, null, 'ne'), dot(2, -2, null, 'ne')]),
      answer: {type: 'number', value: -1.5},
      hint: 'Go from the left-hand point to the right-hand point. Does the line go up or down as you move right?',
      solution: ['From $(-2, 4)$ to $(2, -2)$: $4$ across and $6$ down, so the rise is $-6$.', 'Gradient $= \\dfrac{-6}{4} = -\\dfrac{3}{2}$, which is $-1.5$.', 'The line goes downhill, so the gradient is negative.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The diagram shows a straight line drawn on a grid. It passes through the points $(-3, 1)$ and $(3, 3)$. Find the gradient of the line. Give your answer as a fraction.',
      figure: grid([-5, 5, -2, 5], [{fn: 'x/3+2', color: 'blue'}, dot(-3, 1, null, 'se'), dot(3, 3, null, 'se')]),
      answer: {type: 'number', value: 1 / 3, exact: '1/3'},
      hint: 'Count the squares across first, then the squares up. The line is gentle, so expect a gradient less than $1$.',
      solution: ['From $(-3, 1)$ to $(3, 3)$: $6$ across and $2$ up.', 'Gradient $= \\dfrac{2}{6} = \\dfrac{1}{3}$', 'A gentle uphill line, so a positive gradient less than $1$ makes sense.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The diagram shows a straight line. It crosses the $y$-axis at $(0, -3)$ and passes through $(2, 1)$. Find the equation of the line in the form $y = mx + c$.',
      figure: grid([-4, 5, -5, 5], [{fn: '2x-3', color: 'blue'}, dot(0, -3, null, 'se'), dot(2, 1, null, 'se')]),
      answer: {type: 'expr', value: '2x-3', vars: ['x'], form: 'expanded'},
      hint: 'Where the line crosses the $y$-axis gives $c$. Rise over run between the two points gives $m$.',
      solution: ['It crosses the $y$-axis at $(0, -3)$, so $c = -3$.', 'From $(0, -3)$ to $(2, 1)$: $2$ across and $4$ up, so $m = \\dfrac{4}{2} = 2$.', '$y = 2x - 3$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'Find the gradient of the line $y = 8 - 5x$.',
      answer: {type: 'number', value: -5},
      hint: 'Rewrite the equation with the $x$ term first, keeping each sign with its term.',
      solution: ['$y = 8 - 5x$ is the same as $y = -5x + 8$.', 'The number multiplying $x$ is $-5$, so the gradient is $-5$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'Which line is parallel to $y = 3x - 4$?',
      answer: {type: 'mcq', choices: ['$y = 5 + 3x$', '$y = -3x - 4$', '$y = 3 - 4x$', '$y = 2x - 4$'], correct: 0,
        why: {1: 'The gradient of $y = -3x - 4$ is $-3$: it slopes downhill, so it is not parallel to a line with gradient $3$.',
          2: 'The gradient of $y = 3 - 4x$ is $-4$, the number multiplying $x$, not the first number written.',
          3: 'Sharing the same $c$ does not make lines parallel: $y = 2x - 4$ has gradient $2$, and it meets $y = 3x - 4$ at $(0, -4)$.'}},
      hint: 'Parallel lines have the same gradient. Find the number multiplying $x$ in each equation.',
      solution: ['$y = 3x - 4$ has gradient $3$.', '$y = 5 + 3x$ is $y = 3x + 5$, which also has gradient $3$, so it is parallel.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'A straight line has gradient $-2$ and passes through the point $(3, 1)$. Find the equation of the line in the form $y = mx + c$.',
      answer: {type: 'expr', value: '-2x+7', vars: ['x'], form: 'expanded'},
      hint: 'You know $m$, so only $c$ is missing. The point is on the line, so substitute its coordinates.',
      solution: ['$m = -2$, so the line is $y = -2x + c$.', 'Substitute $(3, 1)$: $1 = -2 \\times 3 + c = -6 + c$', '$c = 7$, so $y = -2x + 7$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: '$ABCD$ is a rectangle. $A$ is $(-2, 1)$, $B$ is $(4, 1)$ and $C$ is $(4, -3)$. Find the coordinates of $D$.',
      figure: grid([-4, 6, -5, 3], [{seg: [[-2, 1], [4, 1]], color: 'blue'}, {seg: [[4, 1], [4, -3]], color: 'blue'},
        dot(-2, 1, '$A$', 'nw'), dot(4, 1, '$B$', 'ne'), dot(4, -3, '$C$', 'se')]),
      answer: {type: 'point', value: [-2, -3]},
      hint: 'In a rectangle, $D$ is below $A$ in the same way that $C$ is below $B$.',
      solution: ['$AB$ is horizontal, so $DC$ is too: $D$ has the same $y$-coordinate as $C$, which is $-3$.', '$BC$ is vertical, so $AD$ is too: $D$ has the same $x$-coordinate as $A$, which is $-2$.', '$D$ is $(-2, -3)$.']
    },
    {
      id: 'q14', level: 2, calc: false,
      prompt: 'A plumber charges $C$ ringgit for a job lasting $h$ hours, where $C = 30h + 45$. What does the $30$ represent?',
      answer: {type: 'mcq', choices: ['The charge for each hour of work', 'The fixed charge paid for any job', 'The total cost of a one-hour job', 'The number of hours the job takes'], correct: 0,
        why: {1: 'The fixed charge is the cost when $h = 0$: that is the intercept, $45$.',
          2: 'A one-hour job costs $30 \\times 1 + 45 = 75$ ringgit, not $30$.',
          3: 'The number of hours is the letter $h$. The $30$ multiplies it.'}},
      hint: 'The $30$ is the gradient. What happens to $C$ each time $h$ goes up by $1$?',
      solution: ['$30$ is the gradient: each extra hour adds $30$ ringgit to the cost.', 'So $30$ is the charge per hour. The intercept, $45$, is the fixed charge.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Find the equation of the line that is parallel to $y = 2x + 5$ and passes through the point $(-3, 4)$.',
      answer: {type: 'expr', value: '2x+10', vars: ['x'], form: 'expanded'},
      hint: 'Parallel lines have the same gradient. Write the line with that gradient and an unknown $c$, then substitute the point.',
      solution: ['Parallel, so the gradient is $2$: $y = 2x + c$.', 'Substitute $(-3, 4)$: $4 = 2 \\times (-3) + c = -6 + c$', '$c = 10$, so $y = 2x + 10$.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The graph shows the cost, $C$ ringgit, of hiring a bicycle for $t$ hours. The line passes through $(0, 5)$ and $(5, 20)$. Find the equation of the line in the form $C = mt + c$.',
      figure: {view: [0, 8.5, 0, 32], axes: true, grid: true, ticks: [1, 5], axisLabels: ['t', 'C'],
        items: [{fn: '3x+5', domain: [0, 8], color: 'blue'}, dot(0, 5, null, 'se'), dot(5, 20, null, 'se')]},
      answer: {type: 'expr', value: '3t+5', vars: ['t'], form: 'expanded'},
      hint: 'The intercept is the cost when $t = 0$. The gradient is the extra cost for each hour.',
      solution: ['When $t = 0$, $C = 5$, so $c = 5$.', 'From $(0, 5)$ to $(5, 20)$: $5$ across and $15$ up, so $m = \\dfrac{15}{5} = 3$.', '$C = 3t + 5$: a fixed charge of RM 5, plus RM 3 for each hour.']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The line $L$ is parallel to $y = 3 - 2x$ and passes through $(2, 5)$. Find the coordinates of the point where $L$ crosses the $x$-axis.',
      answer: {type: 'point', value: [4.5, 0]},
      hint: 'First find the equation of $L$. On the $x$-axis, $y = 0$.',
      solution: ['$y = 3 - 2x$ has gradient $-2$, so $L$ is $y = -2x + c$.', 'Substitute $(2, 5)$: $5 = -4 + c$, so $c = 9$ and $L$ is $y = -2x + 9$.', 'On the $x$-axis $y = 0$: $0 = -2x + 9$, so $2x = 9$ and $x = 4.5$.', '$L$ crosses the $x$-axis at $(4.5, 0)$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'A straight line has gradient $\\frac{1}{2}$ and passes through the point $(-4, 1)$. The point $(6, k)$ also lies on the line. Find the value of $k$.',
      answer: {type: 'number', value: 6},
      hint: 'How far across is it from $x = -4$ to $x = 6$? The gradient tells you how far up the line goes for each $1$ across.',
      solution: ['From $x = -4$ to $x = 6$ is $10$ across.', 'The line goes up $\\frac{1}{2}$ for every $1$ across, so it goes up $10 \\times \\frac{1}{2} = 5$.', '$k = 1 + 5 = 6$', 'Check with the equation of the line. Substitute $(-4, 1)$ into $y = \\frac{1}{2}x + c$: $1 = -2 + c$, so $c = 3$ and $y = \\frac{1}{2}x + 3$. Then $\\frac{1}{2} \\times 6 + 3 = 6$ $\\checkmark$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Read the coordinates of a plotted point (all four quadrants and the axes)
      id: 'g-read-point', level: 1,
      make(r) {
        const names = r.pick([['A', 'B', 'C'], ['P', 'Q', 'R'], ['D', 'E', 'F'], ['K', 'L', 'M'], ['S', 'T', 'U']]);
        const quads = r.shuffle([[1, 1], [-1, 1], [-1, -1], [1, -1]]).slice(0, 3);
        const pts = quads.map(([sx, sy]) => [sx * r.int(1, 5), sy * r.int(1, 5)]);
        if (r.chance(0.4)) { const k = r.nonzero(-5, 5); pts[r.int(0, 2)] = r.chance(0.5) ? [0, k] : [k, 0]; }
        const i = r.int(0, 2), [x, y] = pts[i], P = names[i];
        const across = x > 0 ? `${squares(x)} to the right of the origin, so $x = ${x}$` : x < 0 ? `${squares(-x)} to the left of the origin, so $x = ${x}$` : 'on the $y$-axis, so $x = 0$';
        const upDown = y > 0 ? `${squares(y)} up, so $y = ${y}$` : y < 0 ? `${squares(-y)} down, so $y = ${y}$` : 'on the $x$-axis, so $y = 0$';
        return {
          level: 1, calc: false,
          prompt: `The diagram shows the points $${names[0]}$, $${names[1]}$ and $${names[2]}$ on a grid. Write down the coordinates of $${P}$.`,
          figure: grid([-6, 6, -6, 6], pts.map((p, j) => ({point: p, color: 'blue', label: `$${names[j]}$`}))),
          answer: {type: 'point', value: [x, y]},
          hint: `Start at the origin. How far across is $${P}$ (right is positive, left is negative)? Then how far up or down?`,
          solution: [`$${P}$ is ${across}.`, `It is ${upDown}.`, `So $${P}$ is the point $${pt(x, y)}$.`]
        };
      }
    },
    {
      // Gradient or y-intercept straight from an equation, with the x term first or second
      id: 'g-read-eq', level: 1,
      make(r) {
        const m = r.nonzero(-6, 6), c = r.nonzero(-9, 9);
        const swapped = r.chance(0.45), askM = r.chance(0.55);
        const std = `y = ${spaced(tex.poly([m, c]))}`;
        const eq = swapped ? `y = ${spaced(`${tex.num(c)}${tex.coef(m, 'x')}`)}` : std;
        const mWords = Math.abs(m) === 1 ? `The $x$ term is $${m === 1 ? 'x' : '-x'}$, which means $${m} \\times x$` : `The number multiplying $x$ is $${m}$`;
        return {
          level: 1, calc: false,
          prompt: askM ? `Write down the gradient of the line $${eq}$.` : `Write down the coordinates of the point where the line $${eq}$ crosses the $y$-axis.`,
          answer: askM ? {type: 'number', value: m} : {type: 'point', value: [0, c]},
          hint: askM
            ? (swapped ? 'The gradient is the number multiplying $x$, with its sign, even when the $x$ term is written second.' : 'Compare the equation with $y = mx + c$. The gradient is the number multiplying $x$.')
            : 'Every point on the $y$-axis has $x = 0$. What is $y$ when $x = 0$?',
          solution: askM
            ? [...(swapped ? [`Write the $x$ term first: $${eq}$ is the same as $${std}$.`] : []), `${mWords}, so the gradient is $${m}$.`]
            : [`On the $y$-axis $x = 0$, so $y = ${m} \\times 0 ${c < 0 ? '-' : '+'} ${Math.abs(c)} = ${c}$.`, `The line crosses the $y$-axis at $(0, ${c})$.`]
        };
      }
    },
    {
      // Horizontal or vertical line through two points: x = k or y = k (choosing is the skill)
      id: 'g-hv-line', level: 1,
      make(r) {
        const a = r.nonzero(-6, 6);
        let b = r.nonzero(-6, 6);
        while (b === a) b = r.nonzero(-6, 6);
        let d = r.nonzero(-6, 6);
        while (d === b) d = r.nonzero(-6, 6);
        const vertical = r.chance(0.5);
        const P = vertical ? [a, b] : [b, a], Q = vertical ? [a, d] : [d, a];
        const same = vertical ? 'x' : 'y', other = vertical ? 'y' : 'x';
        return {
          level: 1, calc: false,
          prompt: r.chance(0.5) ? `Write down the equation of the straight line through the points $${pt(...P)}$ and $${pt(...Q)}$.`
            : `A straight line passes through $${pt(...P)}$ and $${pt(...Q)}$. Which is the equation of the line?`,
          answer: {type: 'mcq', choices: [`$${same} = ${a}$`, `$${other} = ${a}$`, `$${other} = ${b}$`, `$${same} = ${b}$`], correct: 0,
            why: {1: `$${other} = ${a}$ is a ${vertical ? 'horizontal' : 'vertical'} line. The two points share their $${same}$-coordinate, so the equation starts $${same} =$.`,
              2: `Only $${pt(...P)}$ has $${other} = ${b}$; the other point has $${other} = ${d}$. The coordinate that stays the same is $${same}$.`,
              3: `The shared coordinate is $${same} = ${a}$. The number $${b}$ is the $${other}$-coordinate of the first point.`}},
          hint: 'Compare the two points. Which coordinate is the same for both of them?',
          solution: [`Both points have $${same}$-coordinate $${a}$, but their $${other}$-coordinates are different.`,
            `So the line is ${vertical ? 'vertical' : 'horizontal'}: every point on it has $${same} = ${a}$.`, `Its equation is $${same} = ${a}$.`]
        };
      }
    },
    {
      // Gradient from two grid points: positive, negative and fractional, read left to right
      id: 'g-gradient', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 1], [2, 1], [3, 1], [4, 1], [1, 2], [3, 2], [5, 2], [1, 3], [2, 3], [3, 4]]);
        const ks = [1, 2, 3, 4].filter(k => q * k >= 2 && q * k <= 8 && p * k <= 10);
        const k = r.pick(ks), s = r.sign();
        const run = q * k, rise = s * p * k, m = rise / run;
        const lo = Math.max(-5, -5 - rise), hi = Math.min(5, 5 - rise), x1 = r.int(-5, 5 - run);
        let y1 = r.int(lo, hi);
        // keep points off y = −1 and y = 0, where label positions meet the x-axis numbers
        const nearAxis = y => y === -1 || y === 0;
        for (let t = 0; t < 8 && (nearAxis(y1) || nearAxis(y1 + rise)); t++) y1 = r.int(lo, hi);
        const A = [x1, y1], B = [x1 + run, y1 + rise];
        const [F, G] = r.chance(0.5) ? [A, B] : [B, A];
        const g = gcd(Math.abs(rise), run);
        const frac = `\\dfrac{${rise}}{${run}}${g > 1 || rise < 0 ? ` = ${tex.frac(rise, run)}` : ''}${q === 2 || q === 4 ? ` = ${tex.num(m)}` : ''}`;
        return {
          level: 2, calc: false,
          prompt: (r.chance(0.5) ? `The diagram shows a straight line drawn on a grid. It passes through the points $${pt(...F)}$ and $${pt(...G)}$. Find the gradient of the line.`
            : `A straight line passes through the grid points $${pt(...F)}$ and $${pt(...G)}$, as shown. Work out the gradient of the line.`) + (q === 3 ? ' Give your answer as a fraction.' : ''),
          figure: grid([-6, 6, -6, 6], [{fn: plain.poly([m, y1 - m * x1]), color: 'blue'}, dot(...A), dot(...B)]),
          answer: {type: 'number', value: m, ...(Number.isInteger(m) ? {} : {exact: plain.frac(rise, run)})},
          hint: 'Go from the left-hand point to the right-hand point. Count the squares across, then up or down: going down makes the rise negative.',
          solution: [`From $${pt(...A)}$ to $${pt(...B)}$: $${run}$ across and $${Math.abs(rise)}$ ${rise > 0 ? 'up' : 'down'}, so the rise is $${rise}$.`,
            `Gradient $= \\dfrac{\\text{rise}}{\\text{run}} = ${frac}$`,
            rise > 0 ? 'The line goes uphill from left to right, so the gradient is positive.' : 'The line goes downhill from left to right, so the gradient is negative.']
        };
      }
    },
    {
      // Equation y = mx + c of a drawn line: from the intercept and a point, or from two points
      id: 'g-eq-graph', level: 2,
      make(r) {
        const [p, q] = r.pick([[1, 1], [2, 1], [3, 1], [-1, 1], [-2, 1], [-3, 1], [1, 2], [-1, 2]]);
        const c = r.int(-4, 4), f = x => (p * x) / q + c;
        const all = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5].filter(x => x % q === 0 && Math.abs(f(x)) <= 5);
        const clear = all.filter(x => f(x) !== -1 && f(x) !== 0), cand = clear.length ? clear : all;   // labels at y = −1 or 0 meet the axis numbers
        const far = cand.filter(x => Math.abs(x) >= 2), pool = far.length ? far : cand;
        const viaC = pool.length < 2 || r.chance(0.5);
        let A, B;
        if (viaC) { const x = r.pick(pool); A = [0, c]; B = [x, f(x)]; } else {
          // two points at least 2 apart when the grid allows it, so the rise/run triangle is a clear one
          const mix = r.shuffle(pool.slice()), u = mix[0], v = mix.slice(1).find(w => Math.abs(w - u) >= 2) ?? mix[1];
          A = [u, f(u)]; B = [v, f(v)];
        }
        const eq = lineTex(p, q, c);
        const cLine = viaC ? `It crosses the $y$-axis at $(0, ${c})$, so $c = ${c}$.` : `Reading from the graph, the line crosses the $y$-axis at $(0, ${c})$, so $c = ${c}$.`;
        const check = `Check with $${pt(...B)}$: $${tex.frac(p, q)} \\times ${par(B[0])}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${tex.num(B[1])}$ $\\checkmark$`;
        return {
          level: 2, calc: false,
          prompt: viaC ? `The diagram shows a straight line. It crosses the $y$-axis at $${pt(...A)}$ and passes through $${pt(...B)}$. Find the equation of the line in the form $y = mx + c$.`
            : `The straight line in the diagram passes through the points $${pt(...A)}$ and $${pt(...B)}$. Find the equation of the line in the form $y = mx + c$. Read $c$ from where the line crosses the $y$-axis.`,
          figure: grid([-6, 6, -6, 6], [{fn: plain.poly([p / q, c]), color: 'blue'}, dot(...A), dot(...B)]),
          answer: {type: 'expr', value: linePlain(p, q, c), vars: ['x'], form: 'expanded'},
          hint: viaC ? 'The point on the $y$-axis gives $c$. Rise over run between the two points gives $m$.'
            : 'Use the two points to find the gradient. Then read $c$ where the line crosses the $y$-axis.',
          solution: viaC ? [cLine, riseRun(A, B), `$${eq}$`, check] : [riseRun(A, B), cLine, `$${eq}$`, check]
        };
      }
    },
    {
      // Parallel line through a point: its equation, or where it crosses the y-axis
      id: 'g-parallel', level: 3,
      make(r) {
        const a = r.nonzero(-5, 5), b = r.nonzero(-9, 9), p = r.nonzero(-4, 4);
        let c = r.nonzero(-9, 9);
        while (c === b) c = r.nonzero(-9, 9);
        const q = a * p + c, L = r.pick(['L', 'M', 'N']);
        const given = r.chance(0.6) ? `y = ${spaced(tex.poly([a, b]))}` : `y = ${spaced(`${tex.num(b)}${tex.coef(a, 'x')}`)}`;
        const mode = r.int(0, 2);   // 0, 1: equation (two wordings); 2: y-axis crossing
        const prompts = [
          `Find the equation of the line that is parallel to $${given}$ and passes through the point $${pt(p, q)}$.`,
          `The line $${L}$ is parallel to $${given}$ and passes through $${pt(p, q)}$. Find the equation of $${L}$ in the form $y = mx + c$.`,
          `The line $${L}$ is parallel to $${given}$ and passes through $${pt(p, q)}$. Find the coordinates of the point where $${L}$ crosses the $y$-axis.`
        ];
        const result = `$y = ${spaced(tex.poly([a, c]))}$`;
        return {
          level: 3, calc: false,
          prompt: prompts[mode],
          answer: mode < 2 ? {type: 'expr', value: plain.poly([a, c]), vars: ['x'], form: 'expanded'} : {type: 'point', value: [0, c]},
          hint: 'Parallel lines have the same gradient. Write the new line with that gradient and an unknown $c$, then substitute the point to find $c$.',
          solution: [`$${given}$ has gradient $${a}$, so the parallel line is $y = ${tex.coef(a, 'x', true)} + c$.`,
            `Substitute $${pt(p, q)}$: $${tex.num(q)} = ${tex.num(a)} \\times ${par(p)} + c = ${tex.num(a * p)} + c$`,
            `$c = ${tex.num(q)} - ${par(a * p)} = ${tex.num(c)}$`,
            mode < 2 ? result : `$${L}$ is ${result}, so it crosses the $y$-axis at $(0, ${c})$.`]
        };
      }
    },
    {
      // A straight-line model in context: C = mt + c from a graph, and what m and c mean
      id: 'g-model', level: 3,
      make(r) {
        const ctx = r.pick(CONTEXTS), m = r.pick(ctx.ms), c = r.pick(ctx.cs), T = ctx.T, yT = c + m * T;
        const X = ctx.x, Y = ctx.y, yEnd = c + m * ctx.xEnd;
        // headroom above the start value so its label clears the axis name (a falling line starts at the top)
        const top = Math.ceil(Math.max(c, yEnd) / ctx.ticks[1] + (m < 0 ? 1.5 : 0.5)) * ctx.ticks[1];
        return {
          level: 3, calc: false,
          prompt: `${ctx.intro} The line passes through $${pt(0, c)}$ and $${pt(T, yT)}$. Find the equation of the line in the form $${Y} = m${X} + c$.`,
          figure: {view: [0, ctx.xEnd + 0.5, 0, top], axes: true, grid: true, ticks: ctx.ticks, axisLabels: [X, Y],
            items: [{fn: plain.poly([m, c]), domain: [0, ctx.xEnd], color: 'blue'}, dot(0, c, null, m > 0 ? 'se' : 'ne'), dot(T, yT, null, m > 0 ? 'se' : 'ne')]},
          answer: {type: 'expr', value: plain.poly([m, c], X), vars: [X], form: 'expanded'},
          hint: `The intercept is the value of $${Y}$ when $${X} = 0$. The gradient is the change in $${Y}$ for each $1$ increase in $${X}$.`,
          solution: [`When $${X} = 0$, $${Y} = ${c}$, so $c = ${c}$.`,
            `From $${pt(0, c)}$ to $${pt(T, yT)}$: $${T}$ across and $${Math.abs(m * T)}$ ${m > 0 ? 'up' : 'down'}, so $m = \\dfrac{${m * T}}{${T}} = ${m}$.`,
            `$${Y} = ${tex.poly([m, c], X)}$`, ctx.meaning(m, c)]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Video: coordinates → gradient (uphill, the upside-down slip, downhill, flat) → y = mx + c (a line that
  // tilts and slides; the "7 − 4x" slip; x = k and y = k) → equation from a graph → your turn → parallel
  // lines → exam-style parallel line → recap. Lines blue, marked points yellow, run green, rise pink.
  video: {
    scenes: [
      {
        chapter: 'Coordinates',
        layout: 'split',
        figure: {view: [-5, 5, -4, 4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Maps, game screens and graphs all pin down a position with two numbers: its coordinates.',
            do: [{title: 'Coordinates'}, {math: '(x,\\ y)', id: 'xy', note: 'across, then up'}]},
          {say: 'The axes cross at the origin, zero, zero. X runs across, and y runs up.',
            do: [{draw: {point: [0, 0], id: 'O', color: 'white'}}, {math: '(0,\\ 0)', id: 'o', note: 'the origin'}]},
          {say: 'To plot three, two, start at the origin. Go three across, then two up.',
            do: [{draw: [{seg: [[0, 0], [3, 0]], id: 'a1', color: 'green', dashed: true}, {seg: [[3, 0], [3, 2]], id: 'a2', color: 'pink', dashed: true},
              {point: [3, 2], id: 'A', color: 'yellow', label: '$A(3, 2)$', anchor: 'ne'}]}, {math: 'A(3,\\ 2)', id: 'a', note: '$3$ right, $2$ up'}]},
          {say: 'Negatives go the other way. Minus four, one is four left, then one up.',
            do: [{fade: 'a1'}, {fade: 'a2'},
              {draw: [{seg: [[0, 0], [-4, 0]], id: 'b1', color: 'green', dashed: true}, {seg: [[-4, 0], [-4, 1]], id: 'b2', color: 'pink', dashed: true},
                {point: [-4, 1], id: 'B', color: 'yellow', label: '$B(-4, 1)$', anchor: 'n'}]}, {math: 'B(-4,\\ 1)', id: 'b', note: '$4$ left, $1$ up'}]},
          {say: 'Minus two, minus three is two left, then three down. The signs give the direction.',
            do: [{fade: 'b1'}, {fade: 'b2'},
              {draw: [{seg: [[0, 0], [-2, 0]], id: 'c1', color: 'green', dashed: true}, {seg: [[-2, 0], [-2, -3]], id: 'c2', color: 'pink', dashed: true},
                {point: [-2, -3], id: 'C', color: 'yellow', label: '$C(-2, -3)$', anchor: 's'}]}, {math: 'C(-2,\\ -3)', id: 'c', note: '$2$ left, $3$ down'}]},
          {say: 'Order matters. Two, three is a different point from three, two. Across always comes first.',
            do: [{fade: 'c1'}, {fade: 'c2'}, {draw: {point: [2, 3], id: 'D', color: 'orange', label: '$(2, 3)$', anchor: 'n'}},
              {math: '(2,\\ 3) \\ne (3,\\ 2)', id: 'ne', note: 'across first'}]}
        ]
      },
      {
        chapter: 'Gradient',
        layout: 'split',
        figure: {view: [-1, 7, -1, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Gradient measures steepness. Pick two points where the line passes exactly through grid corners.',
            do: [{title: 'Gradient'}, {draw: [{fn: '2x-1', id: 'L', color: 'blue'}, {point: [1, 1], id: 'P', color: 'yellow', label: '$(1, 1)$', anchor: 'se'},
              {point: [4, 7], id: 'Q', color: 'yellow', label: '$(4, 7)$', anchor: 'nw'}]}]},
          {say: 'Read from left to right. From the first point to the second, it goes three across: the run.',
            do: [{draw: {seg: [[1, 1], [4, 1]], id: 'run', color: 'green', dashed: true, label: '$3$', anchor: 'n'}}, {math: '\\text{run} = 3', id: 'r1'}]},
          {say: 'And it goes six up: the rise.',
            do: [{draw: {seg: [[4, 1], [4, 7]], id: 'rise', color: 'pink', dashed: true, label: '$6$', anchor: 'e'}}, {math: '\\text{rise} = 6', id: 'r2'}]},
          {say: 'Gradient is rise over run. Six over three is two: the line climbs two for every one across.',
            do: [{math: '\\text{gradient} = \\dfrac{\\text{rise}}{\\text{run}} = \\dfrac{6}{3} = 2', id: 'g'}, {box: 'g'}]},
          {say: 'A common slip is dividing the wrong way up: three over six, a half. But a steep line has a gradient above one.',
            do: [{math: '\\dfrac{3}{6} = \\dfrac{1}{2}', id: 'w', note: 'wrong: run over rise'}, {strike: 'w'}]},
          {say: 'Now a downhill line. Again, read from left to right: from two, seven to five, one.',
            do: [{clear: 'board'}, {clear: 'figure'},
              {draw: [{fn: '11-2x', id: 'L2', color: 'blue'}, {point: [2, 7], color: 'yellow', label: '$(2, 7)$', anchor: 'w'},
                {point: [5, 1], color: 'yellow', label: '$(5, 1)$', anchor: 'ne'}]},
              {text: 'Downhill: from left to right, the line drops.'}]},
          {say: 'It goes three across, and six down. Down means the rise is negative: minus six.',
            do: [{draw: [{seg: [[2, 7], [5, 7]], id: 'run2', color: 'green', dashed: true, label: '$3$', anchor: 'n'},
              {seg: [[5, 7], [5, 1]], id: 'rise2', color: 'pink', dashed: true, label: '$-6$', anchor: 'e'}]},
              {math: '\\text{run} = 3, \\quad \\text{rise} = -6', id: 'r3'}]},
          {say: 'So the gradient is minus six over three: minus two. Downhill lines have negative gradients.',
            do: [{math: '\\text{gradient} = \\dfrac{-6}{3} = -2', id: 'g2'}, {box: 'g2'}]},
          {say: 'A flat line has no rise, so its gradient is zero. Uphill, positive. Downhill, negative. Flat, zero.',
            do: [{clear: 'figure'},
              {draw: [{fn: '2x-1', color: 'blue', label: '$m = 2$'}, {fn: '11-2x', color: 'pink', label: '$m = -2$'}, {fn: '4', color: 'green', label: '$m = 0$', labelAt: 5.8}]},
              {list: ['Uphill: positive', 'Downhill: negative', 'Flat: zero']}]}
        ]
      },
      {
        chapter: 'y = mx + c',
        layout: 'split',
        figure: {view: [-4, 4, -3, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Every straight line, except a vertical one, has an equation y equals m x plus c. Here is y equals two x plus one.',
            do: [{title: 'The equation of a line'}, {math: 'y = mx + c', id: 'gen'}, {math: 'y = 2x + 1', id: 'eq'},
              {draw: {fn: 'mx+c', params: {m: 2, c: 1}, id: 'L', color: 'blue'}}]},
          {say: 'c is where the line crosses the y axis, at zero, c. Here, c is one.',
            do: [{draw: {point: [0, 1], id: 'P', color: 'yellow'}}, {text: '$c$: crosses the $y$-axis at $(0, c)$', id: 'ct'}]},
          {say: 'm is the gradient. For every one across, this line goes up two.',
            do: [{draw: [{seg: [[0, 1], [1, 1]], id: 'run', color: 'green', dashed: true, label: '$1$', anchor: 's'},
              {seg: [[1, 1], [1, 3]], id: 'rise', color: 'pink', dashed: true, label: '$2$', anchor: 'e'}]},
              {text: '$m$: the gradient, up $m$ for every $1$ across', id: 'mt'}]},
          {say: 'The order can change. Y equals seven minus four x is minus four x plus seven. So m is minus four, and c is seven.',
            do: [{clear: 'board'}, {math: 'y = 7 - 4x', id: 'e2'}, {math: 'y = -4x + 7', id: 'e3', note: '$m = -4$, $c = 7$'}]},
          {say: 'Here is that line. It crosses the y axis at seven, and drops four for every one across.',
            do: [{fade: 'run'}, {fade: 'rise'}, {animate: {id: 'L', to: {params: {m: -4, c: 7}}, dur: 1.8}}, {animate: {id: 'P', to: {point: [0, 7]}, dur: 1.8}}]},
          {say: 'The gradient is not seven just because it comes first. It is the number multiplying x.',
            do: [{math: 'm = 7', id: 'w', note: 'wrong: the $7$ is not with $x$'}, {strike: 'w'}]},
          {say: 'Two special lines. Y equals three is horizontal: every point has y equal to three. Its gradient is zero.',
            do: [{clear: 'board'}, {clear: 'figure'}, {draw: {fn: '3', color: 'green', label: '$y = 3$', labelAt: 2.6}}, {math: 'y = 3', id: 'h', note: 'horizontal'}]},
          {say: 'X equals minus two is vertical: every point has x equal to minus two.',
            do: [{draw: {line: [[-2, 0], [-2, 1]], color: 'pink', label: '$x = -2$', labelAt: 0.8}}, {math: 'x = -2', id: 'v', note: 'vertical'}]}
        ]
      },
      {
        chapter: 'Equation from a graph',
        layout: 'split',
        figure: {view: [-3, 6, -3, 4], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Worked example. Find the equation of this straight line.',
            do: [{title: 'Equation from a graph'}, {draw: {fn: '0.5x-1', id: 'L', color: 'blue'}}, {text: 'Find the equation of the line.'}]},
          {say: 'Start with c. The line crosses the y axis at minus one, so c is minus one.',
            do: [{draw: {point: [0, -1], id: 'P', color: 'yellow', label: '$(0, -1)$', anchor: 'se'}}, {math: 'c = -1', id: 'c'}]},
          {say: 'For m, find another point where the line passes through a grid corner: four, one.',
            do: [{draw: {point: [4, 1], id: 'Q', color: 'yellow', label: '$(4, 1)$', anchor: 'nw'}}]},
          {say: 'From zero, minus one to four, one: four across and two up. So m is two over four: a half.',
            do: [{draw: [{seg: [[0, -1], [4, -1]], id: 'run', color: 'green', dashed: true, label: '$4$', anchor: 's', labelAt: 0.75},
              {seg: [[4, -1], [4, 1]], id: 'rise', color: 'pink', dashed: true, label: '$2$', anchor: 'e'}]},
              {math: 'm = \\dfrac{2}{4} = \\dfrac{1}{2}', id: 'm'}]},
          {say: 'So y equals a half x, minus one. Check at four, one: two, minus one, is one.',
            do: [{math: 'y = \\tfrac{1}{2}x - 1', id: 'ans'}, {box: 'ans'}, {math: '\\tfrac{1}{2} \\times 4 - 1 = 1 \\ \\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-2, 5, -2, 7], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Your turn. This line passes through zero, five and two, one.',
            do: [{title: 'Your turn'}, {draw: [{fn: '5-2x', color: 'blue'}, {point: [0, 5], color: 'yellow'}, {point: [2, 1], color: 'yellow'}]},
              {text: 'The line passes through $(0, 5)$ and $(2, 1)$.'}]},
          {say: 'Find its equation, in the form y equals m x plus c.',
            do: [{math: 'y = mx + c', id: 'f'}, {try: 'Find the equation of the line in the form $y = mx + c$.', seconds: 8}]},
          {say: 'c is five, where it crosses the y axis. Two across, four down: gradient minus two. So y equals minus two x plus five.',
            do: [{answer: '$y = -2x + 5$'},
              {draw: [{seg: [[0, 5], [2, 5]], color: 'green', dashed: true, label: '$2$', anchor: 'n'}, {seg: [[2, 5], [2, 1]], color: 'pink', dashed: true, label: '$-4$', anchor: 'e'}]}]}
        ]
      },
      {
        chapter: 'Parallel lines',
        layout: 'split',
        figure: {view: [-4, 4, -5, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Parallel lines point the same way and never meet. That means they have exactly the same gradient.',
            do: [{title: 'Parallel lines'}, {draw: [{fn: '2x+1', color: 'blue', label: '$y = 2x + 1$', labelAt: -2.3}, {fn: '2x-3', color: 'green', label: '$y = 2x - 3$', labelAt: 2.6, anchor: 'se'}]}]},
          {say: 'Both climb two for every one across. Only c changes: one, and minus three.',
            do: [{draw: [{seg: [[0, 1], [1, 1]], color: 'muted', dashed: true}, {seg: [[1, 1], [1, 3]], color: 'muted', dashed: true},
              {seg: [[0, -3], [1, -3]], color: 'muted', dashed: true}, {seg: [[1, -3], [1, -1]], color: 'muted', dashed: true}]},
              {math: 'y = 2x + 1', id: 'p1'}, {math: 'y = 2x - 3', id: 'p2', note: 'same $m$, different $c$'}]},
          {say: 'Careful with signs. Y equals minus two x plus one has gradient minus two: not parallel. It crosses the first line.',
            do: [{draw: [{fn: '1-2x', color: 'orange', label: '$y = -2x + 1$', labelAt: 1.8, anchor: 'se'}, {point: [0, 1], color: 'orange'}]}, {math: 'y = -2x + 1', id: 'p3', note: 'not parallel'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-3, 5, -6, 6], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'Exam style. Find the equation of the line parallel to y equals two x plus one that passes through the point two, minus one.',
            do: [{title: 'Exam-style'}, {text: 'Find the equation of the line parallel to $y = 2x + 1$ that passes through $(2, -1)$.'},
              {draw: [{fn: '2x+1', color: 'blue', label: '$y = 2x + 1$', labelAt: -2.2}, {point: [2, -1], color: 'pink', label: '$(2, -1)$', anchor: 'se'}]}]},
          {say: 'Parallel means the same gradient, two. So the line is y equals two x plus c. We need c.',
            do: [{math: 'y = 2x + c', id: 's1', note: 'same gradient'}]},
          {say: 'The point is on the line, so substitute x equals two and y equals minus one.',
            do: [{math: '-1 = 2(2) + c', id: 's2'}]},
          {say: 'Minus one equals four plus c, so c is minus five.',
            do: [{math: '-1 = 4 + c', id: 's3'}, {math: 'c = -5', id: 's4'}]},
          {say: 'So the line is y equals two x minus five, parallel and through the point.',
            do: [{math: 'y = 2x - 5', id: 'ans'}, {box: 'ans'}, {draw: {fn: '2x-5', color: 'green', label: '$y = 2x - 5$', labelAt: 4, anchor: 'se'}}]},
          {say: 'Check: two times two, minus five, is minus one. The point fits.',
            do: [{text: 'Check: $2 \\times 2 - 5 = -1$ $\\checkmark$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-2, 6, -2, 8], axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y'], equal: true},
        beats: [
          {say: 'To recap. Coordinates go across, then up. Gradient is rise over run, read from left to right.',
            do: [{title: 'Recap'}, {list: ['$(x, y)$: across, then up', 'Gradient $=$ rise $\\div$ run', 'Downhill means a negative gradient']},
              {draw: [{fn: '2x-1', color: 'blue'}, {seg: [[1, 1], [4, 1]], color: 'green', dashed: true, label: '$3$', anchor: 's'},
                {seg: [[4, 1], [4, 7]], color: 'pink', dashed: true, label: '$6$', anchor: 'e'}]}]},
          {say: 'In y equals m x plus c, m is the gradient and c is where it crosses the y axis. Parallel lines share m.',
            do: [{math: 'y = mx + c', id: 'r', note: 'gradient $m$, crosses at $(0, c)$'}, {draw: {point: [0, -1], color: 'yellow', label: '$(0, -1)$', anchor: 'se'}}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
