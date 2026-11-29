// Plotting graphs and reading solutions (0580 C2.10, C2.11, C3.2): tables of values; straight lines
// y = mx + c; quadratic (±x² + ax + b) and reciprocal (a/x) curves; solving equations from where graphs
// cross. Gradient from two points and finding a line's equation belong to the `coordinates` topic, so the
// gradient appears here only as "how steep" (up m for every 1 across).
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** A table of values as display TeX: xs along the top, ys underneath; a y of null shows as `a`. */
const table = (xs, ys) => `\\begin{array}{c|${'c'.repeat(xs.length)}} x & ${xs.map(tex.num).join(' & ')} \\\\ \\hline y & ${ys.map(v => (v === null ? 'a' : tex.num(v))).join(' & ')} \\end{array}`;
/** y = x² + bx + c at x. */
const quad = (b, c) => x => x * x + b * x + c;
/** Axes figure for a practice card: grid lines every 1 (every 2 on y when the range is tall). */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/**
 * View for a parabola y = x² + bx + c that shows its x-range [x0, x1] (plus a margin), its lowest point and
 * the y-values `extra` (e.g. a horizontal line), with the axes always in view.
 */
function parabolaView(b, c, x0, x1, extra = []) {
  const f = quad(b, c), h = -b / 2;
  const lo = Math.min(x0, h) - 1.5, hi = Math.max(x1, h) + 1.5;
  const ymin = Math.min(f(h), ...extra, 0) - 1, ymax = Math.max(Math.min(Math.max(f(lo), f(hi)), f(h) + 12), ...extra, 0) + 1;
  return [Math.min(Math.floor(lo), -1), Math.max(Math.ceil(hi), 1), Math.floor(ymin), Math.ceil(ymax)];
}

export default {
  id: 'graphs',
  title: 'Plotting graphs and reading solutions',
  unit: 'algebra',
  tier: 'core',
  requires: ['linear-equations'],
  syllabus: {'0580': ['C2.10', 'C2.11', 'C3.2', 'E2.10'], '0607': ['C3.1', 'C3.2', 'E3.2']},
  summary: 'Make a table of values, plot straight lines and curves, and read the solutions of equations from where graphs cross.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A graph is a picture of every solution of an equation at once. Once you can plot one from a table of values, you can read answers straight off it, including the solutions of equations you cannot yet solve with algebra.',
    sections: [
      {
        title: 'From equation to table to graph',
        body: [
          'Choose some $x$ values (the question usually gives them), substitute each one into the equation and work out $y$. Each pair $(x, y)$ is a point on the graph.',
          'For $y = 2x - 1$: when $x = 3$, $y = 2 \\times 3 - 1 = 5$, so the point $(3, 5)$ is on the line.',
          'Plot every point carefully, then join them: with a ruler for a straight line, or with one smooth freehand curve (no corners) for a curve.'
        ],
        tip: 'Put negative numbers in brackets when you substitute. For $y = x^2 - 3$ at $x = -2$: $y = (-2)^2 - 3 = 4 - 3 = 1$, not $-7$.'
      },
      {
        title: 'Straight lines: $y = mx + c$',
        body: [
          'Equations like $y = 3x - 2$ or $y = 5 - x$, with no $x^2$ and no $x$ on the bottom of a fraction, are **linear**: their graphs are straight lines. Three points are enough: two to draw the line and one to check it.',
          'In $y = mx + c$, $c$ is where the line crosses the $y$-axis (the point $(0, c)$), and $m$ is the **gradient**: how far the line goes up for every $1$ across. A negative $m$ means the line goes down from left to right.'
        ],
        formula: 'y = mx + c',
        tip: 'In a table for a straight line, the $y$ values go up (or down) by the same amount, $m$, every time $x$ goes up by $1$. A value that breaks the pattern is a mistake.'
      },
      {
        title: 'Curves: quadratics and reciprocals',
        body: [
          '$y = x^2 + ax + b$ makes a U-shaped curve called a **parabola**; $y = -x^2 + ax + b$ is the same shape upside down (∩). A parabola is symmetrical about a vertical line through its lowest (or highest) point.',
          '$y = \\dfrac{a}{x}$ is a **reciprocal** graph: two separate branches that get closer and closer to the axes without touching them. There is no point at $x = 0$, because you cannot divide by zero, so never join the two branches.'
        ],
        tip: 'Use symmetry to check a quadratic table: the $y$ values should repeat either side of the line of symmetry.'
      },
      {
        title: 'Reading solutions from graphs',
        body: [
          'Where a graph crosses the $x$-axis, $y = 0$. So the $x$-values where $y = x^2 - 2x - 3$ crosses the $x$-axis are the solutions of $x^2 - 2x - 3 = 0$.',
          'Where two graphs cross, both equations are true at once. To solve $x^2 - 2x - 3 = x + 1$, draw $y = x^2 - 2x - 3$ and $y = x + 1$ on the same axes and read the $x$-values of the crossing points.',
          'To solve $x^2 - 2x - 3 = 2$, draw the horizontal line $y = 2$ and read where it meets the curve. Readings from a graph are estimates, so give them as accurately as the grid allows.'
        ],
        tip: 'An equation in $x$ has $x$-values as its solutions. Read **down** from the crossing points to the $x$-axis.'
      }
    ],
    keyFacts: [
      {label: 'Straight line: gradient $m$, crosses the $y$-axis at $(0, c)$', tex: 'y = mx + c'},
      {label: 'A graph crosses the $x$-axis where', tex: 'y = 0'},
      {label: 'A graph crosses the $y$-axis where', tex: 'x = 0'},
      {label: 'Two graphs cross where both equations are true', tex: 'x^2 - 2x - 3 = x + 1 \\;\\Leftrightarrow\\; \\text{where the graphs meet}'},
      {label: 'Reciprocal graph: two branches, no point at $x = 0$', tex: 'y = \\dfrac{a}{x}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A table of values for a straight line',
      level: 1,
      question: 'Complete a table of values for $y = 3x - 2$, for $x = -1, 0, 1, 2, 3$. Describe the graph.',
      steps: [
        {text: 'Substitute each $x$ in turn, in brackets when it is negative.', tex: 'x = -1:\\quad y = 3(-1) - 2 = -5'},
        {text: 'Do the same for the other values.', tex: 'x = 0, 1, 2, 3:\\quad y = -2,\\ 1,\\ 4,\\ 7'},
        {text: 'Write the results as a table. Each pair is a point to plot.', tex: '\\begin{array}{c|ccccc} x & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & -5 & -2 & 1 & 4 & 7 \\end{array}'},
        {text: 'The $y$ values go up by $3$ every time $x$ goes up by $1$, so the points lie on a straight line with gradient $3$. When $x = 0$, $y = -2$, so it crosses the $y$-axis at $(0, -2)$.'}
      ],
      answer: 'The $y$ values are $-5, -2, 1, 4, 7$: a straight line with gradient $3$ crossing the $y$-axis at $(0, -2)$.'
    },
    {
      title: 'Solving a quadratic with its graph',
      level: 2,
      question: 'Draw the graph of $y = x^2 - 2x - 3$ for $-2 \\le x \\le 4$, and use it to solve $x^2 - 2x - 3 = 0$.',
      steps: [
        {text: 'Make a table. Watch the negatives: at $x = -2$, $(-2)^2 = 4$ and $-2(-2) = +4$.', tex: '\\begin{array}{c|ccccccc} x & -2 & -1 & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & 5 & 0 & -3 & -4 & -3 & 0 & 5 \\end{array}'},
        {text: 'Plot the points and join them with a smooth U-shaped curve. The $y$ values repeat either side of $x = 1$, which confirms the table.'},
        {text: 'The equation says $y = 0$, and $y = 0$ all along the $x$-axis. So the solutions are where the curve crosses the $x$-axis.', tex: 'x = -1 \\quad\\text{or}\\quad x = 3'},
        {text: 'Check one in the equation.', tex: '3^2 - 2(3) - 3 = 9 - 6 - 3 = 0 \\quad\\checkmark'}
      ],
      answer: '$x = -1$ or $x = 3$'
    },
    {
      title: 'Exam-style: where a line meets a curve',
      level: 3,
      question: 'On the same axes as $y = x^2 - 2x - 3$, draw the line $y = x + 1$. Use your graphs to solve $x^2 - 2x - 3 = x + 1$.',
      steps: [
        {text: 'A straight line needs only three points. Choose $x$ values spread across the grid.', tex: '\\begin{array}{c|ccc} x & -2 & 0 & 4 \\\\ \\hline y & -1 & 1 & 5 \\end{array}'},
        {text: 'Plot them and rule a line through all three. If they are not in a line, recheck the arithmetic.'},
        {text: 'The left side of the equation is the curve and the right side is the line, so the equation is true exactly where the graphs cross: at $(-1, 0)$ and $(4, 5)$.'},
        {text: 'The equation asks for $x$, so read the $x$-coordinates of the crossing points.', tex: 'x = -1 \\quad\\text{or}\\quad x = 4'},
        {text: 'Check $x = 4$: the curve gives $16 - 8 - 3 = 5$ and the line gives $4 + 1 = 5$. Equal, as they should be.'}
      ],
      answer: '$x = -1$ or $x = 4$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Squaring a negative without brackets: for $y = x^2 - 3$ at $x = -2$, writing $y = -4 - 3 = -7$.',
      right: '$(-2)^2 = +4$, so $y = 4 - 3 = 1$. On a calculator, type the brackets: $(-2)^2$.',
      why: 'A negative number times itself is positive. Without brackets, the calculator squares the $2$ and then puts the minus sign in front.'
    },
    {
      wrong: 'Joining the points of a curve with straight ruler lines, or giving a parabola a pointed bottom.',
      right: 'Draw one smooth freehand curve through all the points. The bottom of a parabola is rounded and can lie between two plotted points.',
      why: 'The graph has a value at every $x$, not just the ones in the table, and the in-between points follow a smooth curve.'
    },
    {
      wrong: 'Giving the $y$-coordinate as the solution: "the graphs cross at $(4, 5)$, so the answer is $5$".',
      right: 'Read the $x$-coordinate: $x = 4$.',
      why: 'The crossing point tells you that $x = 4$ makes both sides of the equation equal (to $5$). The equation asks for the value of $x$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The point $(4, k)$ lies on the line $y = 2x - 5$. Find the value of $k$.',
      answer: {type: 'number', value: 3},
      hint: 'On the line, the $y$-coordinate is what you get by putting the $x$-coordinate into the equation.',
      solution: ['Substitute $x = 4$: $y = 2 \\times 4 - 5$.', '$y = 8 - 5 = 3$, so $k = 3$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Which point lies on the line $y = 3x + 1$?',
      answer: {type: 'mcq', choices: ['$(2, 7)$', '$(7, 2)$', '$(0, 3)$', '$(1, 3)$'], correct: 0,
        why: {1: 'The coordinates are the wrong way round. The $x$-coordinate comes first: at $x = 7$, $y = 22$.',
          2: 'At $x = 0$, $y = 3 \\times 0 + 1 = 1$, not $3$. The $3$ is the gradient, not the $y$-intercept.',
          3: 'At $x = 1$, $y = 3 + 1 = 4$. Do not forget the $+ 1$.'}},
      hint: 'Put the $x$-coordinate of each point into $3x + 1$. Does it give the $y$-coordinate?',
      solution: ['$(2, 7)$: $3 \\times 2 + 1 = 7$ $\\checkmark$', 'None of the others fit. For example, at $x = 1$ the line has $y = 4$, not $3$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which equation has a straight-line graph?',
      answer: {type: 'mcq', choices: ['$y = 5 - 2x$', '$y = x^2 + 1$', '$y = \\dfrac{4}{x}$', '$y = 2x^2$'], correct: 0,
        why: {1: 'The $x^2$ makes a U-shaped curve, a parabola.', 2: '$\\dfrac{4}{x}$ gives a reciprocal graph: two curved branches.', 3: 'Any $x^2$ term gives a curve, not a straight line.'}},
      hint: 'A straight line comes from an equation with plain $x$ only: no $x^2$, and no $x$ on the bottom of a fraction.',
      solution: ['$y = 5 - 2x$ is the same as $y = -2x + 5$, which has the form $y = mx + c$.', 'So its graph is a straight line (with gradient $-2$). The others all contain $x^2$ or $\\frac{1}{x}$, so they are curves.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'Here is a table of values for $y = 4 - x$. Find the value of $a$. $$\\begin{array}{c|ccccc} x & -2 & -1 & 0 & 1 & 2 \\\\ \\hline y & a & 5 & 4 & 3 & 2 \\end{array}$$',
      answer: {type: 'number', value: 6},
      hint: 'Substitute $x = -2$ into $4 - x$. Taking away a negative is the same as adding.',
      solution: ['$y = 4 - (-2) = 4 + 2 = 6$', 'Check the pattern: $6, 5, 4, 3, 2$ goes down by $1$ each time, as it should.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Write down the coordinates of the point where the line $y = 2x - 6$ crosses the $y$-axis.',
      answer: {type: 'point', value: [0, -6]},
      hint: 'Every point on the $y$-axis has $x = 0$.',
      solution: ['On the $y$-axis $x = 0$, so $y = 2 \\times 0 - 6 = -6$.', 'The line crosses at $(0, -6)$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'The graph of $y = \\frac{1}{2}x + 1$ is shown. Use the graph to find the value of $x$ when $y = 3$.',
      figure: grid([-1, 8, -1, 6], [{fn: '0.5x+1', color: 'blue', label: '$y = \\frac{1}{2}x + 1$'}]),
      answer: {type: 'number', value: 4},
      hint: 'Find $3$ on the $y$-axis, go across to the line, then straight down to the $x$-axis.',
      solution: ['Across from $y = 3$ to the line, then down: $x = 4$.', 'Check: $\\frac{1}{2} \\times 4 + 1 = 3$ $\\checkmark$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'For $y = x^2 - 3x$, what is the value of $y$ when $x = -2$?',
      answer: {type: 'mcq', choices: ['$10$', '$2$', '$-2$', '$-10$'], correct: 0,
        why: {1: '$(-2)^2 = +4$, not $-4$: a negative number squared is positive.',
          2: '$-3 \\times (-2) = +6$, so you add $6$, not subtract it.',
          3: 'Two sign slips: $(-2)^2 = +4$ and $-3 \\times (-2) = +6$.'}},
      hint: 'Put $-2$ in brackets everywhere you see $x$: $(-2)^2 - 3(-2)$.',
      solution: ['$y = (-2)^2 - 3(-2)$', '$= 4 + 6 = 10$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The graph of $y = x^2 - x - 6$ is shown. Use the graph to solve $x^2 - x - 6 = 0$.',
      figure: grid([-4, 5, -8, 7], [{fn: 'x^2-x-6', color: 'blue', label: '$y = x^2 - x - 6$'}]),
      answer: {type: 'set', values: [-2, 3]},
      hint: 'Where on the graph is $y$ equal to $0$?',
      solution: ['$y = 0$ on the $x$-axis, so read the $x$-values where the curve crosses it.', 'It crosses at $x = -2$ and $x = 3$.', 'Check: $3^2 - 3 - 6 = 0$ $\\checkmark$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The graphs of $y = x + 1$ and $y = 7 - x$ are shown. Write down the coordinates of the point where they cross.',
      figure: grid([-1, 8, -1, 8], [{fn: 'x+1', color: 'blue', label: '$y = x + 1$'}, {fn: '7-x', color: 'orange', label: '$y = 7 - x$'}]),
      answer: {type: 'point', value: [3, 4]},
      hint: 'Find where the lines meet. Read down to the $x$-axis and across to the $y$-axis.',
      solution: ['The lines cross at $(3, 4)$.', 'Check in both equations: $3 + 1 = 4$ and $7 - 3 = 4$ $\\checkmark$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'For $y = \\dfrac{12}{x}$, find the value of $y$ when $x = -3$.',
      answer: {type: 'number', value: -4},
      hint: 'Work out $12 \\div (-3)$. A positive number divided by a negative one is negative.',
      solution: ['$y = \\dfrac{12}{-3} = -4$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The graph passes through the point $(2, 3)$. Which equation could it be the graph of?',
      figure: grid([-6, 6, -6, 6], [{fn: '6/x', color: 'blue'}, {point: [2, 3], label: '$(2, 3)$'}]),
      answer: {type: 'mcq', choices: ['$y = \\dfrac{6}{x}$', '$y = 6x$', '$y = x^2 + 6$', '$y = 6 - x^2$'], correct: 0,
        why: {1: '$y = 6x$ is a straight line through the origin.',
          2: '$y = x^2 + 6$ is a U-shaped parabola: one smooth curve, not two pieces.',
          3: '$y = 6 - x^2$ is an upside-down parabola: one smooth curve, not two pieces.'}},
      hint: 'The graph is in two separate pieces and has no point at $x = 0$. Which kind of equation does that?',
      solution: ['Two separate branches with no point at $x = 0$ make a reciprocal graph, $y = \\frac{a}{x}$.', 'At $(2, 3)$: $3 = \\frac{a}{2}$, so $a = 6$ and the graph is $y = \\frac{6}{x}$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'Find the coordinates of the point where the lines $y = 3x - 2$ and $y = x + 4$ meet.',
      answer: {type: 'point', value: [3, 7]},
      hint: 'Where the lines meet, their $y$-values are equal. Solve $3x - 2 = x + 4$.',
      solution: ['$3x - 2 = x + 4$', '$2x = 6$, so $x = 3$.', '$y = 3 + 4 = 7$, so the point is $(3, 7)$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: 'The graph of $y = x^2 - 2x - 3$ is shown. By drawing a suitable line, use the graph to solve $x^2 - 2x - 3 = 2$. Give your answers correct to 1 decimal place.',
      figure: grid([-3, 5, -5, 7], [{fn: 'x^2-2x-3', color: 'blue', label: '$y = x^2 - 2x - 3$'}]),
      answer: {type: 'set', values: [-1.4, 3.4], tol: 0.1},
      hint: 'The left side is the curve. Draw the horizontal line $y = 2$ and see where it meets the curve.',
      solution: ['Draw the line $y = 2$ across the grid.', 'It meets the curve at $x \\approx -1.4$ and $x \\approx 3.4$.', 'Graph readings are estimates: anything from $-1.5$ to $-1.3$, and from $3.3$ to $3.5$, is fine.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The graphs of $y = x^2 - 4x + 1$ and $y = x - 3$ are shown. Use them to solve $x^2 - 4x + 1 = x - 3$.',
      figure: grid([-1, 6, -4, 7], [{fn: 'x^2-4x+1', color: 'blue', label: '$y = x^2 - 4x + 1$'}, {fn: 'x-3', color: 'orange', label: '$y = x - 3$'}]),
      answer: {type: 'set', values: [1, 4]},
      hint: 'Each side of the equation is one of the graphs. Where are the two sides equal?',
      solution: ['The left side is the curve and the right side is the line, so the solutions are where the graphs cross.', 'They cross at $(1, -2)$ and $(4, 1)$.', 'So $x = 1$ or $x = 4$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The graph shows the taxi fare, $C$ ringgit, for a journey of $d$ km. How much further can you travel for RM 24 than for RM 15?',
      figure: {view: [0, 16.5, 0, 28], axes: true, grid: true, ticks: [2, 3], axisLabels: ['d', 'C'], items: [{fn: '1.5x+3', domain: [0, 16], color: 'blue'}]},
      answer: {type: 'number', value: 6, unit: 'km'},
      hint: 'For each fare, go across from the $C$-axis to the line, then down to the $d$-axis.',
      solution: ['RM 24: across from $C = 24$ to the line, then down: $d = 14$ km.', 'RM 15: across from $C = 15$, then down: $d = 8$ km.', '$14 - 8 = 6$ km further.']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The curve $y = x^2 + bx + c$ crosses the $x$-axis at $x = -1$ and $x = 5$. Its line of symmetry is $x = k$. Find $k$.',
      answer: {type: 'number', value: 2},
      hint: 'A parabola is symmetrical, so its line of symmetry is exactly halfway between the two crossing points.',
      solution: ['The line of symmetry is halfway between $-1$ and $5$.', '$k = \\dfrac{-1 + 5}{2} = 2$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Read a value off a drawn straight line
      id: 'g-read-line', level: 1,
      make(r) {
        const [m, mTex] = r.pick([[1, ''], [2, '2'], [-1, '-'], [0.5, '\\frac{1}{2}'], [-2, '-2'], [3, '3']]);
        const c = r.int(-3, 4);
        let x0 = r.int(-3, 5);
        if (m === 0.5 && x0 % 2) x0++;
        const y0 = m * x0 + c;
        const eq = `y = ${mTex}x${c ? tex.signed(c) : ''}`;
        const askY = r.chance(0.5);
        const xs = [-4, 6], ys = xs.map(x => m * x + c);
        const view = [-4, 6, Math.min(-2, Math.floor(Math.min(...ys, y0)) - 1), Math.max(2, Math.ceil(Math.max(...ys, y0)) + 1)];
        if (view[3] - view[2] > 14) { if (Math.min(...ys) < y0 - 7) view[2] = Math.floor(y0 - 7); if (Math.max(...ys) > y0 + 7) view[3] = Math.ceil(y0 + 7); }
        return {
          level: 1, calc: false,
          prompt: `The graph of $${eq}$ is shown. Use the graph to find the value of ${askY ? `$y$ when $x = ${tex.num(x0)}$` : `$x$ when $y = ${tex.num(y0)}$`}.`,
          figure: grid(view, [{fn: plain.poly([m, c]), color: 'blue', label: `$${eq}$`}]),
          answer: {type: 'number', value: askY ? y0 : x0},
          hint: askY ? `Find $${tex.num(x0)}$ on the $x$-axis, go up or down to the line, then across to the $y$-axis.`
            : `Find $${tex.num(y0)}$ on the $y$-axis, go across to the line, then up or down to the $x$-axis.`,
          solution: [askY ? `From $x = ${tex.num(x0)}$ to the line, then across: $y = ${tex.num(y0)}$.` : `From $y = ${tex.num(y0)}$ to the line, then down (or up): $x = ${tex.num(x0)}$.`,
            `Check: $${m === 1 ? par(x0) : m === -1 ? `-(${tex.num(x0)})` : `${mTex} \\times ${par(x0)}`}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = ${tex.num(y0)}$ $\\checkmark$`]
        };
      }
    },
    {
      // One missing value in a table of values for a straight line
      id: 'g-table', level: 1,
      make(r) {
        const m = r.nonzero(-3, 3), c = r.int(-5, 5);
        const flip = m < 0 && c > 0 && r.chance(0.5);   // write y = c − |m|x sometimes
        const eq = flip ? `${tex.num(c)} ${tex.coef(m, 'x')}` : tex.poly([m, c]);
        const xs = [-2, -1, 0, 1, 2], gap = r.pick([0, 1, 3, 4]);
        const ys = xs.map((x, i) => (i === gap ? null : m * x + c));
        const x0 = xs[gap], y0 = m * x0 + c;
        return {
          level: 1, calc: false,
          prompt: `Here is a table of values for $y = ${eq}$. Find the value of $a$. $$${table(xs, ys)}$$`,
          answer: {type: 'number', value: y0},
          hint: x0 < 0 ? `Substitute $x = ${x0}$ into $${eq}$, with the $${x0}$ in brackets.` : `Substitute $x = ${x0}$ into $${eq}$.`,
          solution: [`$y = ${flip ? `${tex.num(c)} ${m < 0 ? '-' : '+'} ${Math.abs(m) === 1 ? '' : `${Math.abs(m)} \\times `}${par(x0)}` : `${m === 1 ? '' : m === -1 ? '-' : `${m} \\times `}${par(x0)}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}`} = ${tex.num(y0)}$`,
            `Check the pattern: the $y$ values change by $${tex.num(m)}$ each time $x$ goes up by $1$.`]
        };
      }
    },
    {
      // y = ±x² + bx + c at a negative x
      id: 'g-quad-value', level: 2,
      make(r) {
        const s = r.chance(0.75) ? 1 : -1, b = r.int(-5, 5), c = r.int(-6, 6), x0 = r.int(-4, -1);
        const y0 = s * x0 * x0 + b * x0 + c;
        const eq = tex.poly([s, b, c]);
        const sub = `${s < 0 ? '-' : ''}(${x0})^2${b ? ` ${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${x0})` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}`;
        const vals = `${tex.num(s * x0 * x0)}${b ? tex.signed(b * x0).replace(/^([+-])/, ' $1 ') : ''}${c ? tex.signed(c).replace(/^([+-])/, ' $1 ') : ''}`;
        return {
          level: 2, calc: false,
          prompt: `Find the value of $y$ when $x = ${x0}$ for $y = ${eq}$.`,
          answer: {type: 'number', value: y0},
          hint: `Put $(${x0})$ in brackets everywhere you see $x$. A negative number squared is positive.`,
          solution: [`$y = ${sub}$`, `$= ${vals} = ${tex.num(y0)}$`]
        };
      }
    },
    {
      // Roots of a quadratic read from its graph
      id: 'g-roots-graph', level: 2,
      make(r) {
        const p = r.int(-4, 2);
        const q = p + r.int(2, 6);
        const b = -(p + q), c = p * q, eq = tex.poly([1, b, c]);
        return {
          level: 2, calc: false,
          prompt: `The graph of $y = ${eq}$ is shown. Use the graph to solve $${eq} = 0$.`,
          figure: grid(parabolaView(b, c, p, q), [{fn: plain.poly([1, b, c]), color: 'blue', label: `$y = ${eq}$`}]),
          answer: {type: 'set', values: [p, q]},
          hint: 'Where on the graph is $y$ equal to $0$?',
          solution: ['$y = 0$ on the $x$-axis, so read the $x$-values where the curve crosses it.', `It crosses at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$.`,
            `Check $x = ${tex.num(q)}$: $${par(q)}^2 ${b ? `${b < 0 ? '-' : '+'} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${tex.num(q)})` : ''}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''} = 0$ $\\checkmark$`]
        };
      }
    },
    {
      // Two straight lines crossing at a whole-number point
      id: 'g-lines-meet', level: 2,
      make(r) {
        const X = r.int(-3, 4), Y = r.int(-2, 5);
        const m1 = r.pick([1, 2, 3]), m2 = r.pick([-1, -2, -3]);
        const c1 = Y - m1 * X, c2 = Y - m2 * X;
        const e1 = tex.poly([m1, c1]), e2 = tex.poly([m2, c2]);
        const view = [Math.min(X - 3, -1), Math.max(X + 3, 1), Math.min(Y - 4, -1), Math.max(Y + 4, 1)];
        const sub = (m, c) => `${m === 1 ? par(X) : m === -1 ? `-(${tex.num(X)})` : `${m} \\times ${par(X)}`}${c ? ` ${c < 0 ? '-' : '+'} ${Math.abs(c)}` : ''}`;
        return {
          level: 2, calc: false,
          prompt: `The graphs of $y = ${e1}$ and $y = ${e2}$ are shown. Write down the coordinates of the point where they cross.`,
          figure: grid(view, [{fn: plain.poly([m1, c1]), color: 'blue', label: `$y = ${e1}$`}, {fn: plain.poly([m2, c2]), color: 'orange', label: `$y = ${e2}$`}]),
          answer: {type: 'point', value: [X, Y]},
          hint: 'Find where the two lines meet. Read down (or up) to the $x$-axis, and across to the $y$-axis.',
          solution: [`The lines cross at $${pt(X, Y)}$.`, `Check in both equations: $${sub(m1, c1)} = ${tex.num(Y)}$ and $${sub(m2, c2)} = ${tex.num(Y)}$ $\\checkmark$`]
        };
      }
    },
    {
      // Solve curve = k or curve = line from the graphs (whole-number crossings)
      id: 'g-solve-graph', level: 3,
      make(r) {
        const s1 = r.int(-3, 1), s2 = s1 + r.int(2, 5);
        const withLine = r.chance(0.5);
        const m = withLine ? r.pick([1, 2, -1]) : 0, d = withLine ? r.int(-2, 2) : r.nonzero(-3, 4);
        // x² + bx + c = mx + d  ⇔  (x − s1)(x − s2) = 0
        const b = m - (s1 + s2), c = d + s1 * s2;
        const eq = tex.poly([1, b, c]), rhs = withLine ? tex.poly([m, d]) : tex.num(d);
        const g = quad(b, c);
        const view = parabolaView(b, c, s1, s2, [g(s1), g(s2)]);
        return {
          level: 3, calc: false,
          prompt: withLine
            ? `The graphs of $y = ${eq}$ and $y = ${rhs}$ are shown. Use them to solve $${eq} = ${rhs}$.`
            : `The graph of $y = ${eq}$ is shown. By drawing a suitable line, use the graph to solve $${eq} = ${rhs}$.`,
          figure: grid(view, [{fn: plain.poly([1, b, c]), color: 'blue', label: `$y = ${eq}$`},
            ...(withLine ? [{fn: plain.poly([m, d]), color: 'orange', label: `$y = ${rhs}$`}] : [])]),
          answer: {type: 'set', values: [s1, s2]},
          hint: withLine ? 'Each side of the equation is one of the graphs. Where are the two sides equal?'
            : `Draw the horizontal line $y = ${rhs}$. Where does it meet the curve?`,
          solution: [withLine ? 'The left side is the curve and the right side is the line, so the solutions are where the graphs cross.' : `Draw the line $y = ${rhs}$: the solutions are where it meets the curve.`,
            `They meet at $${pt(s1, g(s1))}$ and $${pt(s2, g(s2))}$.`, `So $x = ${tex.num(s1)}$ or $x = ${tex.num(s2)}$.`]
        };
      }
    },
    {
      // Symmetry of a parabola from its x-axis crossings
      id: 'g-symmetry', level: 3,
      make(r) {
        const p = r.int(-6, 3), q = p + r.int(2, 9), k = (p + q) / 2;
        if (r.chance(0.5)) {
          return {
            level: 3, calc: false,
            prompt: `The curve $y = x^2 + bx + c$ crosses the $x$-axis at $x = ${tex.num(p)}$ and $x = ${tex.num(q)}$. Its line of symmetry is $x = k$. Find $k$.`,
            answer: {type: 'number', value: k},
            hint: 'A parabola is symmetrical, so its line of symmetry is exactly halfway between the two crossing points.',
            solution: [`The line of symmetry is halfway between $${tex.num(p)}$ and $${tex.num(q)}$.`, `$k = \\dfrac{${tex.num(p)} + ${par(q)}}{2} = ${tex.num(k)}$`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `A parabola has line of symmetry $x = ${tex.num(k)}$. It crosses the $x$-axis at $x = ${tex.num(p)}$ and at one other point. Find the $x$-coordinate of the other point.`,
          answer: {type: 'number', value: q},
          hint: 'The two crossing points are the same distance from the line of symmetry, one on each side.',
          solution: [`$x = ${tex.num(p)}$ is $${tex.num(k - p)}$ to the left of $x = ${tex.num(k)}$.`, `So the other point is $${tex.num(k - p)}$ to the right: $x = ${tex.num(k)} + ${tex.num(k - p)} = ${tex.num(q)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // The running example is y = x² − 2x − 3 (crosses at −1 and 3, lowest point (1, −4)) with the line y = x + 1
  // (meets it at (−1, 0) and (4, 5)). Curves blue, lines yellow, crossing points pink.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-3, 5, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Some equations are tricky to solve with algebra. But a graph can show you the answers at a glance.',
            do: [{title: 'Plotting and reading graphs'},
              {draw: [{fn: 'x^2-2x-3', id: 'curve', color: 'blue', label: '$y = x^2 - 2x - 3$'}, {fn: 'x+1', id: 'line', color: 'yellow', label: '$y = x + 1$'}]}]},
          {say: 'These two graphs cross at two points. The x values there are the solutions of x squared minus two x minus three equals x plus one.',
            do: [{draw: [{point: [-1, 0], id: 'p1', color: 'pink'}, {point: [4, 5], id: 'p2', color: 'pink'}]}, {highlight: 'p1'}, {highlight: 'p2'},
              {math: 'x^2 - 2x - 3 = x + 1', id: 'eq'}]},
          {say: 'To get there, you need three skills: making a table of values, plotting the graph, and reading it accurately.',
            do: [{list: ['Make a table of values', 'Plot the points and join them', 'Read solutions from the graph']}]}
        ]
      },
      {
        chapter: 'Table to graph',
        layout: 'split',
        figure: {view: [-2, 4, -4, 6], axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Let’s draw y equals two x minus one. First, a table of values, for x from minus one to three.',
            do: [{title: 'From table to graph'}, {math: 'y = 2x - 1', id: 'eq'},
              {math: '\\begin{array}{c|ccccc} x & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & \\phantom{-3} & \\phantom{-1} & \\phantom{1} & \\phantom{3} & \\phantom{5} \\end{array}', id: 'tab'}]},
          {say: 'Substitute each x. When x is minus one, y is two times minus one, minus one, which is minus three.',
            do: [{math: '2(-1) - 1 = -3', id: 'c1'},
              {replace: 'tab', math: '\\begin{array}{c|ccccc} x & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & \\cpink{-3} & \\phantom{-1} & \\phantom{1} & \\phantom{3} & \\phantom{5} \\end{array}'},
              {draw: {point: [-1, -3], color: 'pink'}}]},
          {say: 'In the same way, x equals zero gives minus one, then one, three and five. Each step along in x adds two to y.',
            do: [{replace: 'tab', math: '\\begin{array}{c|ccccc} x & -1 & 0 & 1 & 2 & 3 \\\\ \\hline y & \\cpink{-3} & \\cpink{-1} & \\cpink{1} & \\cpink{3} & \\cpink{5} \\end{array}'},
              {draw: [{point: [0, -1], color: 'pink'}, {point: [1, 1], color: 'pink'}, {point: [2, 3], color: 'pink'}, {point: [3, 5], color: 'pink'}]}]},
          {say: 'The points line up, so join them with a ruler, a little past each end.',
            do: [{draw: {fn: '2x-1', id: 'L', domain: [-1.4, 3.4], color: 'blue', label: '$y = 2x - 1$'}}]},
          {say: 'Every point on this line fits the equation, not just the five in the table. For example, one and a half, two.',
            do: [{draw: {point: [1.5, 2], color: 'yellow', label: '$(1.5, 2)$', anchor: 'w'}}, {highlight: 'L'},
              {text: 'Check: $2(1.5) - 1 = 2$. Every point on the line fits.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Steepness and intercept',
        layout: 'split',
        figure: {view: [-4, 4, -4, 6], axes: true, grid: true, axisLabels: ['x', 'y']},
        beats: [
          {say: 'Every straight line has an equation like y equals m x plus c. Here is y equals two x plus one.',
            do: [{title: 'Straight lines'}, {math: 'y = mx + c', id: 'gen'}, {math: 'y = 2x + 1', id: 'eq'},
              {draw: {fn: 'mx+c', params: {m: 2, c: 1}, id: 'L', color: 'blue'}}]},
          {say: 'c tells you where the line crosses the y axis. Here c is one.',
            do: [{draw: {point: [0, 1], id: 'P', color: 'yellow'}}, {highlight: 'P'}, {text: '$c$: where the line crosses the $y$-axis', id: 'ct'}]},
          {say: 'm is the gradient. For every one step across, the line goes up by m. Here, it goes up two.',
            do: [{draw: [{seg: [[0, 1], [1, 1]], id: 'run', color: 'green', dashed: true, label: '$1$', anchor: 's'},
              {seg: [[1, 1], [1, 3]], id: 'rise', color: 'pink', dashed: true, label: '$2$', anchor: 'e'}]},
            {text: '$m$: up $m$ for every $1$ across', id: 'mt'}]},
          {say: 'Make m a half, and the line is gentler: up a half for each step across.',
            do: [{fade: 'run'}, {fade: 'rise'}, {animate: {id: 'L', to: {params: {m: 0.5}}, dur: 1.8}}, {replace: 'eq', math: 'y = \\tfrac{1}{2}x + 1'}]},
          {say: 'Make m negative, minus one, and the line slopes downhill from left to right.',
            do: [{animate: {id: 'L', to: {params: {m: -1}}, dur: 1.8}}, {replace: 'eq', math: 'y = -x + 1'}]},
          {say: 'Change c instead, and the whole line slides up the y axis, keeping its slope.',
            do: [{animate: {id: 'L', to: {params: {c: 3}}, dur: 1.8}}, {animate: {id: 'P', to: {point: [0, 3]}, dur: 1.8}}, {replace: 'eq', math: 'y = -x + 3'}]}
        ]
      },
      {
        chapter: 'Curves',
        layout: 'split',
        figure: {view: [-3, 5, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Not every graph is a straight line. Here is y equals x squared minus two x minus three.',
            do: [{title: 'Curves'}, {math: 'y = x^2 - 2x - 3', id: 'eq'},
              {math: '\\begin{array}{c|ccccccc} x & -2 & -1 & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} \\end{array}', id: 'tab'}]},
          {say: 'Careful with negatives. When x is minus two, x squared is plus four. So y is four, plus four, minus three: five.',
            do: [{math: '(-2)^2 - 2(-2) - 3 = 4 + 4 - 3 = 5', id: 'c'},
              {replace: 'tab', math: '\\begin{array}{c|ccccccc} x & -2 & -1 & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & \\cpink{5} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} & \\phantom{-4} \\end{array}'},
              {draw: {point: [-2, 5], color: 'pink'}}]},
          {say: 'The other values work the same way. This time they go down, then come back up again.',
            do: [{replace: 'tab', math: '\\begin{array}{c|ccccccc} x & -2 & -1 & 0 & 1 & 2 & 3 & 4 \\\\ \\hline y & \\cpink{5} & \\cpink{0} & \\cpink{-3} & \\cpink{-4} & \\cpink{-3} & \\cpink{0} & \\cpink{5} \\end{array}'},
              {draw: [{point: [-1, 0], color: 'pink'}, {point: [0, -3], color: 'pink'}, {point: [1, -4], color: 'pink'}, {point: [2, -3], color: 'pink'},
                {point: [3, 0], color: 'pink'}, {point: [4, 5], color: 'pink'}]}]},
          {say: 'Join them with one smooth curve, freehand, not with a ruler. This U shape is called a parabola.',
            do: [{draw: {fn: 'x^2-2x-3', domain: [-2.2, 4.2], id: 'curve', color: 'blue'}}]},
          {say: 'It is symmetrical. The y values repeat either side of the dashed line, x equals one: the line of symmetry.',
            do: [{draw: {seg: [[1, -4.8], [1, 6.8]], color: 'muted', dashed: true, label: '$x = 1$', labelAt: 0.93, anchor: 'e'}}, {highlight: 'tab'}]},
          {say: 'A common slip is to write minus two squared as minus four. That puts the point at minus two, minus three: nowhere near the curve. A point that breaks the pattern needs checking.',
            do: [{math: '-2^2 + 4 - 3 = -3', id: 'w', note: 'wrong: $(-2)^2 = +4$'}, {strike: 'w'},
              {draw: {point: [-2, -3], id: 'bad', color: 'orange', label: '$(-2, -3)$', anchor: 's'}}, {highlight: 'bad'}]}
        ]
      },
      {
        chapter: 'Reading solutions',
        layout: 'split',
        figure: {view: [-3, 5, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Graphs solve equations. On the x axis, y is zero. So where the curve crosses the x axis, x squared minus two x minus three equals zero.',
            do: [{title: 'Solving with a graph'}, {draw: {fn: 'x^2-2x-3', id: 'curve', color: 'blue', label: '$y = x^2 - 2x - 3$'}}, {math: 'x^2 - 2x - 3 = 0', id: 'e0'}]},
          {say: 'It crosses at minus one and at three. So x equals minus one, or x equals three.',
            do: [{draw: [{point: [-1, 0], id: 'r1', color: 'pink'}, {point: [3, 0], id: 'r2', color: 'pink'}]}, {highlight: 'r1'}, {highlight: 'r2'},
              {math: 'x = -1 \\quad\\text{or}\\quad x = 3', id: 'a0'}]},
          {say: 'To solve x squared minus two x minus three equals two, draw the line y equals two, and see where it meets the curve.',
            do: [{draw: {fn: '2', id: 'k', color: 'yellow', label: '$y = 2$', labelAt: -2.4}}, {math: 'x^2 - 2x - 3 = 2', id: 'e2'}]},
          {say: 'Read straight down to the x axis: about minus one point four, and three point four. Readings from a graph are estimates.',
            do: [{draw: [{point: [-1.449, 2], color: 'pink'}, {point: [3.449, 2], color: 'pink'}, {seg: [[-1.449, 2], [-1.449, 0]], color: 'pink', dashed: true},
              {seg: [[3.449, 2], [3.449, 0]], color: 'pink', dashed: true}]}, {math: 'x \\approx -1.4 \\quad\\text{or}\\quad x \\approx 3.4', id: 'a2'}, {box: 'a2'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: [-3, 5, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Your turn. Here is the same curve, with the line y equals five drawn across it.',
            do: [{title: 'Your turn'}, {text: 'The curve $y = x^2 - 2x - 3$ and the line $y = 5$.'},
              {draw: [{fn: 'x^2-2x-3', color: 'blue', label: '$y = x^2 - 2x - 3$'}, {fn: '5', color: 'yellow', label: '$y = 5$', labelAt: 1}]}]},
          {say: 'Use the graph to solve x squared minus two x minus three equals five.',
            do: [{math: 'x^2 - 2x - 3 = 5', id: 'q'}, {try: 'Use the graph to solve $x^2 - 2x - 3 = 5$.', seconds: 7}]},
          {say: 'The line meets the curve at x equals minus two and x equals four. Check: sixteen, minus eight, minus three, is five.',
            do: [{answer: '$x = -2$ or $x = 4$'},
              {draw: [{point: [-2, 5], color: 'pink'}, {point: [4, 5], color: 'pink'}, {seg: [[-2, 5], [-2, 0]], color: 'pink', dashed: true}, {seg: [[4, 5], [4, 0]], color: 'pink', dashed: true}]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-3, 5, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'Exam style. Draw the line y equals x plus one on the same grid. Then use the graphs to solve x squared minus two x minus three equals x plus one.',
            do: [{title: 'Exam-style'}, {draw: {fn: 'x^2-2x-3', color: 'blue', label: '$y = x^2 - 2x - 3$'}},
              {text: 'Draw $y = x + 1$. Use your graphs to solve $x^2 - 2x - 3 = x + 1$.'}]},
          {say: 'A straight line needs only three points. When x is minus two, y is minus one. At zero, it is one. At four, it is five.',
            do: [{table: [['$x$', '$-2$', '$0$', '$4$'], ['$y$', '$-1$', '$1$', '$5$']], id: 'tab'},
              {draw: [{point: [-2, -1], color: 'yellow'}, {point: [0, 1], color: 'yellow'}, {point: [4, 5], color: 'yellow'}]}]},
          {say: 'Rule a line through the three points.',
            do: [{draw: {fn: 'x+1', id: 'line', color: 'yellow', label: '$y = x + 1$'}}]},
          {say: 'The left side of the equation is the curve, and the right side is the line. So the solutions are where the two graphs cross.',
            do: [{math: '\\underbrace{x^2 - 2x - 3}_{\\text{curve}} = \\underbrace{x + 1}_{\\text{line}}', id: 'eq'},
              {draw: [{point: [-1, 0], id: 'p1', color: 'pink'}, {point: [4, 5], id: 'p2', color: 'pink'}]}, {highlight: 'p1'}, {highlight: 'p2'}]},
          {say: 'Read the x values: minus one and four. Not the y values, because the equation asks for x.',
            do: [{math: 'x = -1 \\quad\\text{or}\\quad x = 4', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-3, 5, -5, 7], axes: true, grid: true, ticks: [1, 2], axisLabels: ['x', 'y']},
        beats: [
          {say: 'To recap. Make a table by substituting each x, with negatives in brackets. Plot the points, then join them: a ruler for a line, a smooth curve for a curve.',
            do: [{title: 'Recap'}, {list: ['Table: substitute each $x$, with negatives in brackets', 'Join: a ruler for a line, a smooth curve for a curve', 'Solve: read the $x$-values where the graphs cross']},
              {draw: [{fn: 'x^2-2x-3', color: 'blue', label: '$y = x^2 - 2x - 3$'}, {fn: 'x+1', color: 'yellow', label: '$y = x + 1$'}]}]},
          {say: 'To solve an equation with graphs, draw both sides, and read the x values where they cross.',
            do: [{draw: [{point: [-1, 0], id: 'p1', color: 'pink'}, {point: [4, 5], id: 'p2', color: 'pink'}]}, {highlight: 'p1'}, {highlight: 'p2'},
              {math: 'x = -1 \\quad\\text{or}\\quad x = 4', id: 'rule', note: 'where they cross'}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
