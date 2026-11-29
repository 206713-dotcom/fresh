// Translating graphs of functions (0607 E3.6, with E3.5 asymptotes and the vertex form of E3.4): y = f(x) + k and
// y = f(x + k) as translations by a column vector, combined translations y = f(x − a) + b, images of points,
// turning points, roots and asymptotes, and finding g(x) from a translation. k is always an integer (E3.6 note).
// Reflections and stretches are not in 0607 (removed in 2025): they belong to `al-p1-functions` (9709 1.2) and
// to `trig-equations` (0606) for trig graphs.
import {tex, plain} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** A column vector for TeX. */
const vec = (a, b) => `\\begin{pmatrix} ${tex.num(a)} \\\\ ${tex.num(b)} \\end{pmatrix}`;
/** '+' or '-' for joining a number. */
const sgn = n => (n < 0 ? '-' : '+');
/** The inside of f(x − h): "x - 3", "x + 2" or "x". */
const inX = h => (h === 0 ? 'x' : `x ${h > 0 ? '-' : '+'} ${Math.abs(h)}`);
/** A constant added outside: " + 4", " - 2" or "". */
const addK = k => (k === 0 ? '' : ` ${sgn(k)} ${Math.abs(k)}`);
/** (x − h)², written x² when h = 0. */
const sqX = h => (h === 0 ? 'x^2' : `(${inX(h)})^2`);
/** "$3$ units". */
const units = n => `$${Math.abs(n)}$ unit${Math.abs(n) === 1 ? '' : 's'}`;
/** Words for a translation: "$3$ units to the right and $2$ units down". */
const moveWords = (h, k) => [h ? `${units(h)} to the ${h > 0 ? 'right' : 'left'}` : '', k ? `${units(k)} ${k > 0 ? 'up' : 'down'}` : '']
  .filter(Boolean).join(' and ');
/** Axes figure for a practice card: grid lines every 1 (every 2 on y when the range is tall). */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: view[3] - view[2] > 11 ? [1, 2] : 1, items});
/** Figure for the video: axes and a grid every 1. */
const vfig = view => ({view, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']});

export default {
  id: 'graph-transforms',
  title: 'Translating graphs of functions',
  unit: 'function-graphs',
  tier: 'intl-extended',
  requires: ['gdc-graphs', 'functions'],
  syllabus: {'0607': ['E3.6', 'E3.5']},
  summary: 'Slide a graph with y = f(x) + k and y = f(x + k): describe the translation, move points, turning points and asymptotes, and find g(x).',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Learn the shape of one graph and you get a whole family for free. Once you can read a translation from an equation, you can sketch $y = (x - 3)^2 + 1$ or $y = \\dfrac{1}{x + 2}$ in seconds, check a calculator screen at a glance, and find the equation of a graph that has been moved.',
    sections: [
      {
        title: 'Up and down: $y = f(x) + k$',
        body: [
          'In $y = f(x) + k$ the number $k$ is added to every **output**. Every point on the graph keeps its $x$-coordinate and moves $k$ units up (down if $k$ is negative), so the whole graph slides up without changing shape.',
          'This is a **translation** by the column vector $\\begin{pmatrix} 0 \\\\ k \\end{pmatrix}$: the top number is the move across, the bottom number the move up. For $f(x) = x^2$, the point $(2, 4)$ on $y = f(x)$ moves to $(2, 7)$ on $y = f(x) + 3$.'
        ],
        formula: 'y = f(x) + k \\quad\\text{is a translation by}\\quad \\begin{pmatrix} 0 \\\\ k \\end{pmatrix}',
        tip: 'Outside the $f$: up or down, the same way as the sign. $y = f(x) - 2$ moves the graph $2$ units down.'
      },
      {
        title: 'Left and right: $y = f(x + k)$',
        body: [
          'In $y = f(x + k)$ the number is added to the **input**, inside the bracket. This moves the graph sideways, and it moves the **opposite** way to the sign: $y = f(x + 3)$ is $3$ units to the left.',
          'Why? The lowest point of $y = x^2$ is where $x = 0$. The lowest point of $y = (x + 3)^2$ is where the bracket is $0$: at $x = -3$. In general $f(x + 3)$ at any $x$ gives the height that $f$ had $3$ units further right, so every height arrives $3$ units earlier.'
        ],
        formula: 'y = f(x + k) \\quad\\text{is a translation by}\\quad \\begin{pmatrix} -k \\\\ 0 \\end{pmatrix}',
        tip: 'To find where a point goes, ask: which $x$ makes the bracket equal to the old $x$? For $f(x - 2)$ and the old point at $x = 5$: $x - 2 = 5$ gives $x = 7$, so $2$ to the right.'
      },
      {
        title: 'Both at once: $y = f(x - a) + b$',
        body: [
          '$y = f(x - a) + b$ is a translation by $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$: $a$ across (from $x - a$ inside) and $b$ up (from $+\\,b$ outside). Every point $(p, q)$ moves to $(p + a,\\ q + b)$.',
          'Everything on the graph moves the same way: points, the **turning point**, crossing points and asymptotes. $y = (x - h)^2 + k$ is $y = x^2$ translated by $\\begin{pmatrix} h \\\\ k \\end{pmatrix}$, so its turning point is $(h, k)$. $y = \\dfrac{1}{x - 2} + 1$ is $y = \\dfrac{1}{x}$ translated by $\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$, so its asymptotes move from the axes to $x = 2$ and $y = 1$.'
        ],
        tip: 'A horizontal asymptote only moves with the up-and-down part, and a vertical asymptote only with the sideways part.'
      },
      {
        title: 'Finding $g(x)$ from a translation',
        body: [
          'If $y = f(x)$ is translated by $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ onto $y = g(x)$, then $g(x) = f(x - a) + b$. Replace **every** $x$ in $f(x)$ by $(x - a)$, in brackets, then add $b$.',
          'Going the other way, compare a point you can identify on both graphs, such as a turning point. The move from one to the other is the translation vector.'
        ],
        formula: 'g(x) = f(x - a) + b',
        tip: 'Check your $g(x)$ with one point: the image of a point on $y = f(x)$ must satisfy $y = g(x)$.'
      }
    ],
    keyFacts: [
      {label: 'Translation by $\\begin{pmatrix} 0 \\\\ k \\end{pmatrix}$: $k$ units up', tex: 'y = f(x) + k'},
      {label: 'Translation by $\\begin{pmatrix} -k \\\\ 0 \\end{pmatrix}$: $k$ units left', tex: 'y = f(x + k)'},
      {label: 'Translation by $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$', tex: 'y = f(x - a) + b'},
      {label: 'Translation by $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$ moves every point', tex: '(p, q) \\to (p + a,\\ q + b)'},
      {label: 'Turning point $(h, k)$: $y = x^2$ translated by $\\begin{pmatrix} h \\\\ k \\end{pmatrix}$', tex: 'y = (x - h)^2 + k'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Where does a point go?',
      level: 1,
      question: 'The point $(2, 5)$ lies on the graph of $y = f(x)$. Find the image of this point on the graph of (a) $y = f(x) + 3$, (b) $y = f(x + 3)$.',
      steps: [
        {text: '(a) The $+\\,3$ is outside the function, so $3$ is added to every $y$-value. The $x$-coordinate does not change.', tex: '(2, 5) \\to (2,\\ 5 + 3) = (2, 8)'},
        {text: '(b) The $+\\,3$ is inside the bracket, so the graph moves sideways. We need the $x$ that puts $2$ into $f$, so that the output is still $5$.', tex: 'x + 3 = 2 \\quad\\Rightarrow\\quad x = -1'},
        {text: 'The height stays $5$, so the point is $(-1, 5)$: the graph has moved $3$ to the left, the opposite way to the sign.', tex: '(2, 5) \\to (-1, 5)'},
        {text: 'Check (b): at $x = -1$, $f(-1 + 3) = f(2) = 5$. $\\checkmark$'}
      ],
      answer: '(a) $(2, 8)$ (b) $(-1, 5)$'
    },
    {
      title: 'Describing a translation and finding a turning point',
      level: 2,
      question: 'Describe fully the single transformation that maps the graph of $y = x^2$ onto the graph of $y = (x - 4)^2 - 1$. Write down the coordinates of the turning point of $y = (x - 4)^2 - 1$.',
      steps: [
        {text: 'Write the new equation in terms of $f(x) = x^2$. The $x - 4$ replaces $x$ inside, and $-1$ is outside.', tex: 'y = (x - 4)^2 - 1 = f(x - 4) - 1'},
        {text: '$x - 4$ inside moves the graph $4$ to the right (opposite to the minus sign). $-1$ outside moves it $1$ down.', tex: '\\text{translation by } \\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}'},
        {text: '"Describe fully" means name the transformation and give its vector. The turning point of $y = x^2$ is $(0, 0)$, and it moves with the graph.', tex: '(0, 0) \\to (0 + 4,\\ 0 - 1) = (4, -1)'},
        {text: 'Check: the bracket is $0$ when $x = 4$, and then $y = 0 - 1 = -1$, the smallest possible value. $\\checkmark$'}
      ],
      answer: 'A translation by $\\begin{pmatrix} 4 \\\\ -1 \\end{pmatrix}$; turning point $(4, -1)$.'
    },
    {
      title: 'Exam-style: finding g(x)',
      level: 3,
      question: '$f(x) = x^2 - 3x + 1$. The graph of $y = f(x)$ is mapped onto the graph of $y = g(x)$ by a translation with vector $\\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$. Find $g(x)$, giving your answer in the form $x^2 + bx + c$.',
      steps: [
        {text: '$2$ to the left means $x + 2$ inside the bracket (the opposite sign), and $4$ up means $+\\,4$ outside.', tex: 'g(x) = f(x + 2) + 4'},
        {text: 'Replace every $x$ in $f(x)$ by $(x + 2)$, in brackets, then add $4$.', tex: 'g(x) = (x + 2)^2 - 3(x + 2) + 1 + 4'},
        {text: 'Expand the square and the bracket.', tex: '= x^2 + 4x + 4 - 3x - 6 + 1 + 4'},
        {text: 'Collect like terms.', tex: '= x^2 + x + 3'},
        {text: 'Check with a point: $f(0) = 1$, so $(0, 1)$ is on $y = f(x)$. Its image is $(0 - 2,\\ 1 + 4) = (-2, 5)$, and $g(-2) = 4 - 2 + 3 = 5$. $\\checkmark$'}
      ],
      answer: '$g(x) = x^2 + x + 3$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Reading $y = f(x + 3)$ as "$3$ units to the right", translation $\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$.',
      right: '$y = f(x + 3)$ is $3$ units to the **left**: a translation by $\\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}$.',
      why: 'Test with $f(x) = x^2$: $(x + 3)^2$ is smallest when the bracket is $0$, at $x = -3$. The lowest point has moved from $0$ to $-3$, which is to the left.'
    },
    {
      wrong: 'Translating $y = f(x)$ by $\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$ and writing $g(x) = f(x + 4)$.',
      right: 'A move up changes the output, so the $4$ goes outside: $g(x) = f(x) + 4$.',
      why: 'Anything inside the bracket changes the input, $x$, which moves the graph sideways. For $f(x) = x^2$: $f(x + 4) = (x + 4)^2$ has its lowest point at $(-4, 0)$, but $x^2 + 4$ has it at $(0, 4)$, which is $4$ up.'
    },
    {
      wrong: 'Translating $f(x) = x^2 + 2x$ by $\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$ and writing $g(x) = (x - 3)^2 + 2x$.',
      right: 'Replace **every** $x$: $g(x) = (x - 3)^2 + 2(x - 3) = x^2 - 4x + 3$.',
      why: 'Check with a point. $f(0) = 0$, so the image $(3, 0)$ must be on $y = g(x)$. The right version gives $g(3) = 0 + 0 = 0$; the wrong one gives $0 + 6 = 6$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The point $(3, 4)$ lies on the graph of $y = f(x)$. Write down the coordinates of the image of this point on the graph of $y = f(x) + 5$.',
      answer: {type: 'point', value: [3, 9]},
      hint: 'The $+\\,5$ is outside the function, so it changes every $y$-value. What happens to the $x$-coordinate?',
      solution: ['$y = f(x) + 5$ is a translation by $\\begin{pmatrix} 0 \\\\ 5 \\end{pmatrix}$: $5$ units up.', 'The $x$-coordinate stays $3$; the $y$-coordinate becomes $4 + 5 = 9$.', 'The image is $(3, 9)$.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The point $(-1, 6)$ lies on the graph of $y = f(x)$. Write down the coordinates of the image of this point on the graph of $y = f(x - 2)$.',
      answer: {type: 'point', value: [1, 6]},
      hint: 'The $-\\,2$ is inside the bracket, so the graph moves sideways, the opposite way to the sign.',
      solution: ['$y = f(x - 2)$ is a translation by $\\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}$: $2$ units to the right.', 'The $x$-coordinate becomes $-1 + 2 = 1$; the $y$-coordinate stays $6$.', 'Check: at $x = 1$, $f(1 - 2) = f(-1) = 6$. The image is $(1, 6)$.']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Which translation vector maps the graph of $y = f(x)$ onto the graph of $y = f(x + 4)$?',
      answer: {type: 'mcq', choices: ['$\\begin{pmatrix} -4 \\\\ 0 \\end{pmatrix}$', '$\\begin{pmatrix} 4 \\\\ 0 \\end{pmatrix}$', '$\\begin{pmatrix} 0 \\\\ 4 \\end{pmatrix}$', '$\\begin{pmatrix} 0 \\\\ -4 \\end{pmatrix}$'], correct: 0,
        why: {1: 'Inside the bracket the graph moves the opposite way to the sign: $+4$ moves it $4$ to the **left**. Check: at $x = -4$, $f(x + 4)$ gives $f(0)$.',
          2: 'The $4$ is inside the bracket, so it changes the input $x$ and moves the graph sideways, not up.',
          3: 'The $4$ is inside the bracket, so the graph moves sideways, not down.'}},
      hint: 'Is the $4$ inside or outside the bracket? Inside means a sideways move.',
      solution: ['The $+\\,4$ is inside the bracket, so the move is sideways.', 'Inside, the graph moves the opposite way to the sign: $4$ to the left.', 'The vector is $\\begin{pmatrix} -4 \\\\ 0 \\end{pmatrix}$.']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: '$f(x) = x^2 + 2x$. The graph of $y = f(x)$ is translated by the vector $\\begin{pmatrix} 0 \\\\ -5 \\end{pmatrix}$ onto the graph of $y = g(x)$. Find $g(x)$.',
      answer: {type: 'expr', value: 'x^2+2x-5', vars: ['x']},
      hint: 'The top number is $0$, so there is no sideways move. The bottom number moves every output down.',
      solution: ['A translation by $\\begin{pmatrix} 0 \\\\ -5 \\end{pmatrix}$ subtracts $5$ from every output: $g(x) = f(x) - 5$.', '$g(x) = x^2 + 2x - 5$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The diagram shows the graph of $y = f(x)$ and the graph of $y = f(x) + k$. Their turning points are $(1, 2)$ and $(1, -1)$. Find the value of $k$.',
      figure: grid([-3, 5, -3, 7], [{fn: 'x^2-2x+3', color: 'blue', label: '$y = f(x)$'}, {fn: 'x^2-2x', color: 'orange', label: '$y = f(x) + k$'},
        {point: [1, 2], color: 'blue', label: '$(1, 2)$', anchor: 's'}, {point: [1, -1], color: 'orange', label: '$(1, -1)$', anchor: 's'}]),
      answer: {type: 'number', value: -3},
      hint: 'Compare the two turning points. How far up or down has the graph moved?',
      solution: ['The turning point moves from $(1, 2)$ to $(1, -1)$: the same $x$, and $y$ changes by $-1 - 2 = -3$.', 'So the graph has moved $3$ units down, and $k = -3$.']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Write down the coordinates of the turning point of the graph of $y = (x + 2)^2 + 5$.',
      answer: {type: 'point', value: [-2, 5]},
      hint: 'This is $y = x^2$ after a translation. Where is the turning point of $y = x^2$, and which way does it move?',
      solution: ['$y = (x + 2)^2 + 5$ is $y = x^2$ translated by $\\begin{pmatrix} -2 \\\\ 5 \\end{pmatrix}$: $2$ left and $5$ up.', 'The turning point $(0, 0)$ moves to $(-2, 5)$.', 'Check: the bracket is $0$ when $x = -2$, and then $y = 5$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The graph of $y = x^2$ is translated $3$ units to the right and $1$ unit down. Which is the equation of the new graph?',
      answer: {type: 'mcq', choices: ['$y = (x - 3)^2 - 1$', '$y = (x + 3)^2 - 1$', '$y = (x - 1)^2 - 3$', '$y = x^2 - 4$'], correct: 0,
        why: {1: '$+3$ inside the bracket moves the graph $3$ to the **left**. To move right, subtract inside: $(x - 3)^2$.',
          2: 'This moves the graph $1$ right and $3$ down: the across and down amounts have been swapped.',
          3: '$x^2 - 3 - 1$ only moves the graph $4$ down. A sideways move must go inside the bracket, with the $x$.'}},
      hint: 'The sideways move goes inside the bracket with the opposite sign; the up-or-down move goes outside.',
      solution: ['$3$ to the right: replace $x$ by $(x - 3)$.', '$1$ down: subtract $1$ outside.', '$y = (x - 3)^2 - 1$, with turning point $(3, -1)$.']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The graph of $y = f(x)$ has a turning point at $(3, -2)$. Find the coordinates of the turning point of the graph of $y = f(x + 5) - 1$.',
      answer: {type: 'point', value: [-2, -3]},
      hint: 'Find the translation vector first: what does the $+\\,5$ inside do, and what does the $-\\,1$ outside do?',
      solution: ['$y = f(x + 5) - 1$ is a translation by $\\begin{pmatrix} -5 \\\\ -1 \\end{pmatrix}$: $5$ left and $1$ down.', '$(3, -2) \\to (3 - 5,\\ -2 - 1) = (-2, -3)$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The graph of $y = \\dfrac{1}{x}$ has asymptotes $x = 0$ and $y = 0$. Find the coordinates of the point where the two asymptotes of $y = \\dfrac{1}{x - 2} + 3$ meet.',
      answer: {type: 'point', value: [2, 3]},
      hint: 'Which translation turns $y = \\dfrac{1}{x}$ into this graph? The asymptotes move with it.',
      solution: ['$y = \\dfrac{1}{x - 2} + 3$ is $y = \\dfrac{1}{x}$ translated by $\\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$.', 'The asymptotes move from $x = 0$ and $y = 0$ to $x = 2$ and $y = 3$.', 'They meet at $(2, 3)$.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$f(x) = x^2 + 3x$. The graph of $y = f(x)$ is translated by the vector $\\begin{pmatrix} -1 \\\\ 0 \\end{pmatrix}$ onto the graph of $y = g(x)$. Find $g(x)$, giving your answer in the form $x^2 + bx + c$.',
      answer: {type: 'expr', value: 'x^2+5x+4', vars: ['x'], form: 'expanded'},
      hint: 'One unit to the left means $x + 1$ inside the bracket. Replace every $x$ in $f(x)$.',
      solution: ['$g(x) = f(x + 1) = (x + 1)^2 + 3(x + 1)$', '$= x^2 + 2x + 1 + 3x + 3$', '$= x^2 + 5x + 4$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The equation $f(x) = 0$ has exactly two solutions, $x = -1$ and $x = 4$. Solve the equation $f(x - 3) = 0$.',
      answer: {type: 'set', values: [2, 7]},
      hint: '$f$ gives $0$ only when its input is $-1$ or $4$. Set the bracket equal to each of these.',
      solution: ['$f(x - 3) = 0$ when $x - 3 = -1$ or $x - 3 = 4$.', 'So $x = 2$ or $x = 7$.', 'Check: $y = f(x - 3)$ is $y = f(x)$ moved $3$ to the right, so both crossing points move $3$ to the right.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The diagram shows the graph of $y = f(x)$ and its image $y = g(x)$ after a translation. The marked points $(-1, 2)$ and $(2, 4)$ correspond. Write down the translation vector $\\begin{pmatrix} p \\\\ q \\end{pmatrix}$. Type it as $(p, q)$.',
      figure: grid([-3, 6, -4, 7], [{fn: 'x^3-3x', color: 'blue', label: '$y = f(x)$', labelAt: 1, anchor: 'se'},
        {fn: '(x-3)^3-3(x-3)+2', color: 'orange', label: '$y = g(x)$', labelAt: 3, anchor: 'ne'},
        {point: [-1, 2], color: 'blue', label: '$(-1, 2)$', anchor: 'nw'}, {point: [2, 4], color: 'orange', label: '$(2, 4)$', anchor: 'nw'}]),
      answer: {type: 'point', value: [3, 2]},
      hint: 'How far across, and how far up, is it from $(-1, 2)$ to $(2, 4)$?',
      solution: ['Across: $2 - (-1) = 3$. Up: $4 - 2 = 2$.', 'The vector is $\\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix}$, so $g(x) = f(x - 3) + 2$.']
    },
    {
      id: 'q13', level: 3, calc: false,
      prompt: '$f(x) = x^2 - 4x + 7$. The graph of $y = f(x)$ is mapped onto the graph of $y = g(x)$ by a translation with vector $\\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$. Find $g(x)$, giving your answer in the form $x^2 + bx + c$.',
      answer: {type: 'expr', value: 'x^2-8x+16', vars: ['x'], form: 'expanded'},
      hint: 'Write $g(x) = f(x - 2) - 3$, then replace every $x$ in $f(x)$ by $(x - 2)$.',
      solution: ['$g(x) = f(x - 2) - 3 = (x - 2)^2 - 4(x - 2) + 7 - 3$', '$= x^2 - 4x + 4 - 4x + 8 + 4$', '$= x^2 - 8x + 16$', 'Check: $f(x) = (x - 2)^2 + 3$ has turning point $(2, 3)$, which moves to $(4, 0)$; and $g(x) = (x - 4)^2$. $\\checkmark$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The diagram shows the graph of $y = f(x)$, where $f(x) = x^2 - 2x$, and the graph of $y = g(x)$, which is a translation of $y = f(x)$. The turning points are $(1, -1)$ and $(-2, 2)$. Find $g(x)$ in terms of $x$.',
      figure: grid([-6.5, 5.5, -3, 8], [{fn: 'x^2-2x', color: 'blue', label: '$y = f(x)$', labelAt: 2.5, anchor: 'e'},
        {fn: 'x^2+4x+6', color: 'orange', label: '$y = g(x)$', labelAt: -3.5, anchor: 'w'},
        {point: [1, -1], color: 'blue', label: '$(1, -1)$', anchor: 'se'}, {point: [-2, 2], color: 'orange', label: '$(-2, 2)$', anchor: 's'}]),
      answer: {type: 'expr', value: 'x^2+4x+6', vars: ['x']},
      hint: 'Find the translation vector from the two turning points. Then $g(x) = f(x - a) + b$.',
      solution: ['$(1, -1) \\to (-2, 2)$: $3$ left and $3$ up, a translation by $\\begin{pmatrix} -3 \\\\ 3 \\end{pmatrix}$.', '$g(x) = f(x + 3) + 3 = (x + 3)^2 - 2(x + 3) + 3$', '$= x^2 + 6x + 9 - 2x - 6 + 3 = x^2 + 4x + 6$', 'Check: $g(-2) = 4 - 8 + 6 = 2$ $\\checkmark$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The graph of $y = \\dfrac{1}{x}$ is translated so that its asymptotes become $x = -1$ and $y = 2$. Find the equation of the new graph.',
      answer: {type: 'expr', value: '1/(x+1)+2', vars: ['x']},
      hint: 'The asymptotes of $y = \\dfrac{1}{x}$ are the axes, which meet at $(0, 0)$. Where do they meet now? That gives the translation vector.',
      solution: ['The asymptotes meet at $(0, 0)$ before and at $(-1, 2)$ after: a translation by $\\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$.', '$1$ left: replace $x$ by $(x + 1)$. $2$ up: add $2$.', '$y = \\dfrac{1}{x + 1} + 2$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: '$f(x) = x^2 - 6x + 5$. The graph of $y = f(x)$ is translated by the vector $\\begin{pmatrix} k \\\\ 0 \\end{pmatrix}$. The new graph passes through the origin. Find the possible values of $k$.',
      answer: {type: 'set', values: [-1, -5], var: 'k'},
      hint: 'Where does $y = f(x)$ cross the $x$-axis? A sideways translation slides those points along the axis.',
      solution: ['$f(x) = (x - 1)(x - 5)$, so the graph crosses the $x$-axis at $x = 1$ and $x = 5$.', 'A translation by $\\begin{pmatrix} k \\\\ 0 \\end{pmatrix}$ moves these to $x = 1 + k$ and $x = 5 + k$.', 'The new graph passes through $(0, 0)$ when one of them is $0$: $k = -1$ or $k = -5$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Image of a point on y = f(x) + k or y = f(x + k)
      id: 'g-image', level: 1,
      make(r) {
        const p = r.int(-5, 5), q = r.int(-4, 8), k = r.nonzero(-6, 6);
        const inside = r.chance(0.5), f = r.pick(['f', 'f', 'g', 'h']), P = r.pick(['A', 'P', 'Q']);
        const eq = inside ? `y = ${f}(x ${sgn(k)} ${Math.abs(k)})` : `y = ${f}(x)${addK(k)}`;
        return {
          level: 1, calc: false,
          prompt: `The point $${P}${pt(p, q)}$ lies on the graph of $y = ${f}(x)$. Find the coordinates of the image of $${P}$ on the graph of $${eq}$.`,
          answer: {type: 'point', value: inside ? [p - k, q] : [p, q + k]},
          hint: inside ? 'The number is inside the bracket, so the graph moves sideways, the opposite way to its sign. The $y$-coordinate stays the same.'
            : 'The number is outside the function, so it is added to every $y$-value. The $x$-coordinate stays the same.',
          solution: inside ? [
            `$${eq}$ is a translation by $${vec(-k, 0)}$: ${units(k)} to the ${k > 0 ? 'left' : 'right'}.`,
            `New $x$: $${tex.num(p)} ${k > 0 ? '-' : '+'} ${Math.abs(k)} = ${tex.num(p - k)}$. The $y$-coordinate stays $${tex.num(q)}$.`,
            `Check: at $x = ${tex.num(p - k)}$, $${f}(${tex.num(p - k)} ${sgn(k)} ${Math.abs(k)}) = ${f}(${tex.num(p)}) = ${tex.num(q)}$. The image is $${pt(p - k, q)}$.`
          ] : [
            `$${eq}$ is a translation by $${vec(0, k)}$: ${units(k)} ${k > 0 ? 'up' : 'down'}.`,
            `New $y$: $${tex.num(q)} ${sgn(k)} ${Math.abs(k)} = ${tex.num(q + k)}$. The $x$-coordinate stays $${tex.num(p)}$.`,
            `The image is $${pt(p, q + k)}$.`
          ]
        };
      }
    },
    {
      // Read the translation vector from y = f(x − a) + b
      id: 'g-vector', level: 1,
      make(r) {
        const mode = r.pick(['both', 'both', 'across', 'up']);
        const a = mode === 'up' ? 0 : r.nonzero(-5, 5), b = mode === 'across' ? 0 : r.nonzero(-6, 6);
        const f = r.pick(['f', 'f', 'h']), asG = r.chance(0.4);
        const rhs = `${f}(${inX(a)})${addK(b)}`;
        const ask = 'Type the vector $\\begin{pmatrix} p \\\\ q \\end{pmatrix}$ as $(p, q)$.';
        return {
          level: 1, calc: false,
          prompt: asG
            ? `The function $g$ is defined by $g(x) = ${rhs}$. Write down the vector of the translation that maps the graph of $y = ${f}(x)$ onto the graph of $y = g(x)$. ${ask}`
            : `Write down the vector of the translation that maps the graph of $y = ${f}(x)$ onto the graph of $y = ${rhs}$. ${ask}`,
          answer: {type: 'point', value: [a, b]},
          hint: 'A number inside the bracket moves the graph sideways, the opposite way to its sign. A number outside moves it up or down, the same way as its sign.',
          solution: [
            a ? `$${inX(a)}$ inside the bracket: ${units(a)} to the ${a > 0 ? 'right' : 'left'}, so the top number is $${tex.num(a)}$.`
              : 'Nothing is added inside the bracket: no sideways move, so the top number is $0$.',
            b ? `$${tex.num(b)}$ outside: ${units(b)} ${b > 0 ? 'up' : 'down'}, so the bottom number is $${tex.num(b)}$.`
              : 'Nothing is added outside: no move up or down, so the bottom number is $0$.',
            `The vector is $${vec(a, b)}$.`
          ]
        };
      }
    },
    {
      // Turning points under translation: read from vertex form, move a known one, or write the equation
      id: 'g-turning-point', level: 2,
      make(r) {
        const v = r.pick(['read', 'read', 'shift', 'equation']);
        if (v === 'read') {
          const h = r.nonzero(-5, 5), k = r.int(-6, 6), eq = `y = ${sqX(h)}${addK(k)}`;
          return {
            level: 2, calc: false,
            prompt: `Write down the coordinates of the turning point of the graph of $${eq}$.`,
            answer: {type: 'point', value: [h, k]},
            hint: 'This is the graph of $y = x^2$ after a translation. Where is the turning point of $y = x^2$, and where does it move to?',
            solution: ['$y = x^2$ has its turning point at $(0, 0)$.',
              `$${eq}$ is $y = x^2$ moved ${moveWords(h, k)}: a translation by $${vec(h, k)}$.`,
              `So the turning point is $${pt(h, k)}$. Check: the bracket is $0$ when $x = ${tex.num(h)}$, and then $y = ${tex.num(k)}$.`]
          };
        }
        if (v === 'shift') {
          const p = r.int(-4, 4), q = r.int(-5, 5), a = r.nonzero(-5, 5), b = r.nonzero(-5, 5);
          const eq = `y = f(${inX(-a)})${addK(b)}`;
          return {
            level: 2, calc: false,
            prompt: `The graph of $y = f(x)$ has a turning point at $${pt(p, q)}$. Find the coordinates of the turning point of the graph of $${eq}$.`,
            answer: {type: 'point', value: [p - a, q + b]},
            hint: 'Work out the translation vector first, then move the turning point by it.',
            solution: [`$${eq}$ is a translation by $${vec(-a, b)}$: ${moveWords(-a, b)}.`,
              `$${pt(p, q)} \\to (${tex.num(p)} ${sgn(-a)} ${Math.abs(a)},\\ ${tex.num(q)} ${sgn(b)} ${Math.abs(b)}) = ${pt(p - a, q + b)}$`]
          };
        }
        const h = r.nonzero(-5, 5), k = r.nonzero(-6, 6);
        return {
          level: 2, calc: false,
          prompt: `The graph of $y = x^2$ is translated by the vector $${vec(h, k)}$. Find the equation of the new graph.`,
          answer: {type: 'expr', value: `(x${h > 0 ? '-' : '+'}${Math.abs(h)})^2${k > 0 ? '+' : '-'}${Math.abs(k)}`, vars: ['x']},
          hint: 'The top number goes inside the bracket, with the opposite sign. The bottom number is added outside.',
          solution: [`${units(h)} to the ${h > 0 ? 'right' : 'left'}: replace $x$ by $(${inX(h)})$.`,
            `${units(k)} ${k > 0 ? 'up: add' : 'down: subtract'} $${Math.abs(k)}$ outside.`,
            `$y = ${sqX(h)}${addK(k)}$, with turning point $${pt(h, k)}$.`]
        };
      }
    },
    {
      // Roots of f(x − h) = 0 from the roots of f(x) = 0
      id: 'g-roots', level: 2,
      make(r) {
        const r1 = r.int(-6, 3), r2 = r1 + r.int(1, 7), h = r.nonzero(-5, 5);
        const f = r.pick(['f', 'f', 'g']), graph = r.chance(0.5), inner = inX(h);
        return {
          level: 2, calc: false,
          prompt: graph
            ? `The graph of $y = ${f}(x)$ crosses the $x$-axis only at $x = ${tex.num(r1)}$ and $x = ${tex.num(r2)}$. Find the $x$-coordinates of the points where the graph of $y = ${f}(${inner})$ crosses the $x$-axis.`
            : `The equation $${f}(x) = 0$ has exactly two solutions, $x = ${tex.num(r1)}$ and $x = ${tex.num(r2)}$. Solve the equation $${f}(${inner}) = 0$.`,
          answer: {type: 'set', values: [r1 + h, r2 + h]},
          hint: `$${f}$ gives $0$ only when its input is $${tex.num(r1)}$ or $${tex.num(r2)}$. Set the bracket equal to each of them.`,
          solution: [`$${f}(${inner}) = 0$ when $${inner} = ${tex.num(r1)}$ or $${inner} = ${tex.num(r2)}$.`,
            `So $x = ${tex.num(r1 + h)}$ or $x = ${tex.num(r2 + h)}$.`,
            `Check: $y = ${f}(${inner})$ is a translation by $${vec(h, 0)}$, so both crossing points move ${units(h)} to the ${h > 0 ? 'right' : 'left'}.`]
        };
      }
    },
    {
      // Asymptotes of translated reciprocal and exponential graphs
      id: 'g-asymptote', level: 2,
      make(r) {
        const c = r.pick([1, 2, 3, 4, 6]), h = r.nonzero(-4, 4), k = r.nonzero(-5, 5);
        const v = r.pick(['meet', 'translate', 'equation', 'exp']);
        const base = `y = \\dfrac{${c}}{x}`, moved = `y = \\dfrac{${c}}{${inX(h)}}${addK(k)}`;
        if (v === 'exp') {
          const b = r.pick([2, 3, 10]);
          const eq = `y = ${b}^{${inX(h)}}${addK(k)}`;
          return {
            level: 2, calc: false,
            prompt: `The graph of $y = ${b}^x$ has the asymptote $y = 0$. The graph of $${eq}$ has the asymptote $y = m$. Find the value of $m$.`,
            answer: {type: 'number', value: k},
            hint: 'A horizontal line only changes when the graph moves up or down. Which part of the equation does that?',
            solution: [`$${eq}$ is $y = ${b}^x$ translated by $${vec(h, k)}$.`,
              `Sliding sideways does not change a horizontal line. Moving ${units(k)} ${k > 0 ? 'up' : 'down'} takes $y = 0$ to $y = ${tex.num(k)}$.`,
              `$m = ${tex.num(k)}$`]
          };
        }
        if (v === 'equation') {
          return {
            level: 2, calc: false,
            prompt: `The graph of $${base}$ is translated so that its asymptotes become $x = ${tex.num(h)}$ and $y = ${tex.num(k)}$. Find the equation of the new graph.`,
            answer: {type: 'expr', value: `${c}/(x${h > 0 ? '-' : '+'}${Math.abs(h)})${k > 0 ? '+' : '-'}${Math.abs(k)}`, vars: ['x']},
            hint: 'The asymptotes started as the axes, meeting at $(0, 0)$. Where do they meet now? That gives the translation vector.',
            solution: [`The asymptotes meet at $(0, 0)$ before and at $${pt(h, k)}$ after: a translation by $${vec(h, k)}$.`,
              `${units(h)} to the ${h > 0 ? 'right' : 'left'}: replace $x$ by $(${inX(h)})$. ${units(k)} ${k > 0 ? 'up: add' : 'down: subtract'} $${Math.abs(k)}$.`,
              `$${moved}$`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: v === 'meet'
            ? `The graph of $${moved}$ has two asymptotes. Find the coordinates of the point where they meet.`
            : `The graph of $${base}$ is translated by the vector $${vec(h, k)}$. Find the coordinates of the point where the two asymptotes of the new graph meet.`,
          answer: {type: 'point', value: [h, k]},
          hint: `The asymptotes of $${base}$ are the axes, $x = 0$ and $y = 0$. They move with the graph.`,
          solution: [`$${base}$ has asymptotes $x = 0$ and $y = 0$, meeting at $(0, 0)$.`,
            v === 'meet' ? `$${moved}$ is $${base}$ translated by $${vec(h, k)}$.` : `The new graph is $${moved}$.`,
            `So the asymptotes are $x = ${tex.num(h)}$ and $y = ${tex.num(k)}$, meeting at $${pt(h, k)}$.`]
        };
      }
    },
    {
      // Find g(x) = f(x − h) + k for a quadratic f, expanded
      id: 'g-find-g', level: 3,
      make(r) {
        const a = r.pick([1, 1, 1, 2, -1]), b = r.int(-6, 6), c = r.int(-5, 8);
        const h = r.nonzero(-4, 4), k = r.nonzero(-6, 6);
        const fx = tex.poly([a, b, c]);
        const A = a, B = b - 2 * a * h, C = a * h * h - b * h + c + k;
        const lead = a === 1 ? '' : a === -1 ? '-' : `${a}`;
        const subst = `${lead}(${inX(h)})^2${b ? ` ${sgn(b)} ${Math.abs(b) === 1 ? '' : Math.abs(b)}(${inX(h)})` : ''}${c ? ` ${sgn(c)} ${Math.abs(c)}` : ''} ${sgn(k)} ${Math.abs(k)}`;
        const expd = [tex.term(a, 'x', 2, true), tex.term(-2 * a * h, 'x', 1, false), tex.signed(a * h * h),
          b ? tex.term(b, 'x', 1, false) : '', b ? tex.signed(-b * h) : '', c ? tex.signed(c) : '', tex.signed(k)].join('');
        const words = r.chance(0.5);
        return {
          level: 3, calc: false,
          prompt: words
            ? `$f(x) = ${fx}$. The graph of $y = f(x)$ is translated ${moveWords(h, k)} to give the graph of $y = g(x)$. Find $g(x)$, giving your answer in the form $ax^2 + bx + c$.`
            : `The graph of $y = f(x)$, where $f(x) = ${fx}$, is mapped onto the graph of $y = g(x)$ by a translation with vector $${vec(h, k)}$. Find $g(x)$ in terms of $x$. Expand and simplify your answer.`,
          answer: {type: 'expr', value: plain.poly([A, B, C]), vars: ['x'], form: 'expanded'},
          hint: `Write $g(x) = f(${inX(h)})${addK(k)}$, then replace every $x$ in $f(x)$ by $(${inX(h)})$.`,
          solution: [`$g(x) = f(${inX(h)})${addK(k)}$`, `$= ${subst}$`, `$= ${expd}$`, `$= ${tex.poly([A, B, C])}$`]
        };
      }
    },
    {
      // Find g(x) from a diagram of y = f(x) and its translated image (turning points marked)
      id: 'g-from-graph', level: 3,
      make(r) {
        // Turning points off the axes, on opposite sides of the y-axis and at least 3 apart across, so each curve
        // can be labelled on its outer branch, clear of the other curve and of the axes.
        const p = r.pick([-3, -2, -1, 1, 2, 3]), q = r.pick([-4, -3, -2, -1]), Q = r.pick([-4, -3, -2, -1]);
        const P = -Math.sign(p) * r.int(Math.max(1, 3 - Math.abs(p)), 3);
        const h = P - p, k = Q - q, b = -2 * p, c = p * p + q;
        const fx = tex.poly([1, b, c]), gx = [1, -2 * P, P * P + Q];
        const view = [Math.min(p, P) - 5.5, Math.max(p, P) + 5.5, Math.min(q, Q, 0) - 2, Math.max(q, Q, 0) + 6];
        const fRight = p > P;
        // label at (vertex x ± s, vertex y + s²), with the height clear of the x-axis and its name
        const s = v => [1.5, 1.8, 2.1, 2.4].find(t => v + t * t < -0.9 || v + t * t > 2.2) ?? 2.4;
        const corner = x => (x < 0 ? 'sw' : 'se');
        return {
          level: 3, calc: false,
          prompt: `The diagram shows the graph of $y = f(x)$, where $f(x) = ${fx}$, and the graph of $y = g(x)$, which is a translation of $y = f(x)$. The turning points are $${pt(p, q)}$ and $${pt(P, Q)}$. Find $g(x)$ in terms of $x$.`,
          figure: grid(view, [{fn: plain.poly([1, b, c]), color: 'blue', label: '$y = f(x)$', labelAt: fRight ? p + s(q) : p - s(q), anchor: fRight ? 'e' : 'w'},
            {fn: plain.poly(gx), color: 'orange', label: '$y = g(x)$', labelAt: fRight ? P - s(Q) : P + s(Q), anchor: fRight ? 'w' : 'e'},
            {point: [p, q], color: 'blue', label: `$${pt(p, q)}$`, anchor: corner(p)}, {point: [P, Q], color: 'orange', label: `$${pt(P, Q)}$`, anchor: corner(P)}]),
          answer: {type: 'expr', value: plain.poly(gx), vars: ['x']},
          hint: 'Find the translation vector from the two turning points. Then $g(x) = f(x - a) + b$ for the vector $\\begin{pmatrix} a \\\\ b \\end{pmatrix}$.',
          solution: [`The turning point moves from $${pt(p, q)}$ to $${pt(P, Q)}$: ${moveWords(h, k)}, a translation by $${vec(h, k)}$.`,
            `$f(x)$ has turning point $${pt(p, q)}$, so $f(x) = ${sqX(p)}${addK(q)}$. Moving the turning point gives $g(x) = ${sqX(P)}${addK(Q)}$.`,
            `$g(x) = ${tex.poly(gx)}$`]
        };
      }
    },
    {
      // A translated quadratic through the origin: find k
      id: 'g-origin', level: 3,
      make(r) {
        const r1 = r.nonzero(-5, 4);
        let r2 = r1 + r.int(2, 6);
        if (r2 === 0) r2 = 1;
        const B = -(r1 + r2), C = r1 * r2, fx = tex.poly([1, B, C]);
        if (r.chance(0.6)) {
          return {
            level: 3, calc: false,
            prompt: `$f(x) = ${fx}$. The graph of $y = f(x)$ is translated by the vector $\\begin{pmatrix} k \\\\ 0 \\end{pmatrix}$. The new graph passes through the origin. Find the possible values of $k$.`,
            answer: {type: 'set', values: [-r1, -r2], var: 'k'},
            hint: 'Where does $y = f(x)$ cross the $x$-axis? A sideways translation slides those points along the axis.',
            solution: [`$f(x) = (${inX(r1)})(${inX(r2)})$, so the graph crosses the $x$-axis at $x = ${tex.num(r1)}$ and $x = ${tex.num(r2)}$.`,
              `A translation by $\\begin{pmatrix} k \\\\ 0 \\end{pmatrix}$ moves these to $x = ${tex.num(r1)} + k$ and $x = ${tex.num(r2)} + k$.`,
              `The new graph passes through $(0, 0)$ when one of them is $0$: $k = ${tex.num(-r1)}$ or $k = ${tex.num(-r2)}$.`]
          };
        }
        return {
          level: 3, calc: false,
          prompt: `$f(x) = ${fx}$. The graph of $y = f(x)$ is translated by the vector $\\begin{pmatrix} 0 \\\\ k \\end{pmatrix}$. The new graph passes through the origin. Find the value of $k$.`,
          answer: {type: 'number', value: -C},
          hint: 'The new graph is $y = f(x) + k$. At the origin, both $x$ and $y$ are $0$.',
          solution: ['The new graph is $y = f(x) + k$.', 'It passes through $(0, 0)$, so $f(0) + k = 0$.', `$f(0) = ${tex.num(C)}$, so $k = ${tex.num(-C)}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running picture: y = x² (blue) and its image (green); vectors yellow; key points pink; asymptotes orange.
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: vfig([-4, 6, -2, 8]),
        beats: [
          {say: 'Here is y equals x squared. Learn this one shape and you get a whole family of graphs.',
            do: [{title: 'Sliding graphs'}, {math: 'y = x^2', id: 'eq'},
              {draw: {fn: '(x-h)^2+k', params: {h: 0, k: 0}, id: 'P', color: 'blue'}}]},
          {say: 'Slide it three right and one up: now it\'s x minus three, all squared, plus one. Same shape, new place.',
            do: [{draw: {fn: 'x^2', id: 'ghost', color: 'muted', dashed: true}},
              {animate: {id: 'P', to: {params: {h: 3, k: 1}}, dur: 2}, at: 0.5},
              {draw: {vector: [[0, 0], [3, 1]], id: 'v', color: 'yellow'}, at: 2.6},
              {replace: 'eq', math: 'y = (x - 3)^2 + 1', at: 2.6}]},
          {say: 'This slide is a translation. We\'ll go up and down, left and right, then both at once.',
            do: [{list: ['Up and down: $y = f(x) + k$', 'Left and right: $y = f(x + k)$', 'Both at once, and finding $g(x)$']}]}
        ]
      },
      {
        chapter: 'Up and down',
        layout: 'split',
        figure: vfig([-4, 4, -3, 8]),
        beats: [
          {say: 'Let f of x be x squared. The point two, four is on its graph.',
            do: [{title: 'Up and down'}, {math: '\\cblue{f(x) = x^2}', id: 'f'},
              {draw: [{fn: 'x^2', id: 'F', color: 'blue'}, {point: [2, 4], id: 'A', color: 'pink', label: '$(2, 4)$', anchor: 'e'}]}]},
          {say: 'Now f of x, plus three, outside the bracket. Three is added to every output, so every point moves up three.',
            do: [{math: '\\cgreen{y = f(x) + 3}', id: 'g'}, {draw: {fn: 'x^2+k', params: {k: 0}, id: 'G', color: 'green'}},
              {animate: {id: 'G', to: {params: {k: 3}}, dur: 1.8}, at: 1.2},
              {draw: {vector: [[2, 4], [2, 7]], id: 'up', color: 'yellow'}, at: 3.1}]},
          {say: 'Two, four lands on two, seven. The x coordinate stays the same; only the height changes.',
            do: [{draw: {point: [2, 7], id: 'A2', color: 'pink', label: '$(2, 7)$', anchor: 'w'}}]},
          {say: 'This is a translation by the column vector zero, three: top number across, bottom number up.',
            do: [{replace: 'g', math: '\\cgreen{y = f(x) + 3}:\\ \\text{translation by } \\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}'}, {text: 'top: across · bottom: up', tone: 'accent'}]},
          {say: 'Subtract instead, and the graph moves down. Here is f of x, minus two.',
            do: [{fade: 'A2'}, {animate: {id: 'G', to: {params: {k: -2}}, dur: 1.8}},
              {animate: {id: 'up', to: {vector: [[2, 4], [2, 2]]}, dur: 1.8}}, {replace: 'g', math: '\\cgreen{y = f(x) - 2}:\\ \\text{translation by } \\begin{pmatrix} 0 \\\\ -2 \\end{pmatrix}'}]},
          {say: 'That\'s a translation by zero, minus two. A number outside the f moves the graph up or down, never sideways.',
            do: [{draw: {point: [2, 2], color: 'pink', label: '$(2, 2)$', anchor: 'e'}}]}
        ]
      },
      {
        chapter: 'Left and right',
        layout: 'split',
        figure: vfig([-6, 4, -2, 8]),
        beats: [
          {say: 'Now put the three inside: f of, x plus three, which is x plus three, all squared. Which way will it move?',
            do: [{title: 'Left and right'}, {math: '\\cgreen{y = f(x + 3) = (x + 3)^2}', id: 'g'},
              {draw: {fn: 'x^2', id: 'F', color: 'blue', label: '$y = f(x)$', labelAt: 1.6, anchor: 'e'}}]},
          {say: 'Most people guess it moves right. In fact, it moves three to the left.',
            do: [{draw: {fn: '(x-h)^2', params: {h: 0}, id: 'G', color: 'green'}},
              {animate: {id: 'G', to: {params: {h: -3}}, dur: 1.8}, at: 0.8},
              {draw: {vector: [[0, 0], [-3, 0]], id: 'arr', color: 'yellow'}, at: 2.8}]},
          {say: 'Here\'s why. x plus three, all squared, is lowest when the bracket is zero: at x equals minus three, not zero.',
            do: [{math: 'x + 3 = 0 \\quad\\Rightarrow\\quad x = -3', id: 'w'}, {draw: {point: [-3, 0], id: 'V', color: 'pink'}}, {highlight: 'V'}]},
          {say: 'Every height arrives three sooner. At minus one, the new graph gives f of two: four, the old height at two.',
            do: [{math: 'f(-1 + 3) = f(2) = 4', id: 'c'},
              {draw: [{point: [2, 4], color: 'blue'}, {seg: [[2, 4], [-1, 4]], color: 'yellow', dashed: true, arrow: true}, {point: [-1, 4], color: 'pink'}]}]},
          {say: 'So it\'s a translation by minus three, zero. Inside the bracket, the graph moves the opposite way to the sign.',
            do: [{math: '\\text{translation by } \\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}', id: 'tv'}, {text: 'Inside: the opposite way to the sign.', tone: 'warn'}]},
          {say: 'And f of, x minus two? The bracket is zero at x equals two, so it moves two right.',
            do: [{clear: 'all'}, {math: '\\cgreen{y = f(x - 2) = (x - 2)^2}', id: 'g2'},
              {draw: [{fn: 'x^2', color: 'blue', label: '$y = f(x)$', labelAt: -1.6, anchor: 'w'}, {fn: '(x-2)^2', color: 'green'}, {vector: [[0, 0], [2, 0]], color: 'yellow'}]},
              {math: '\\text{translation by } \\begin{pmatrix} 2 \\\\ 0 \\end{pmatrix}', id: 'tv2'}]}
        ]
      },
      {
        chapter: 'Both at once',
        layout: 'split',
        figure: vfig([-3, 6, -5, 6]),
        beats: [
          {say: 'Together, f of, x minus a, then plus b, is a translation by a, b: a right and b up.',
            do: [{title: 'Both at once'}, {math: 'y = f(x - a) + b', id: 'gen'},
              {math: '\\text{translation by } \\begin{pmatrix} a \\\\ b \\end{pmatrix}', id: 'tv'},
              {draw: {fn: 'x^2', id: 'F', color: 'blue', label: '$y = x^2$'}}]},
          {say: 'Every point moves the same way: p, q goes to p plus a, q plus b.',
            do: [{math: '(p, q) \\to (p + a,\\ q + b)', id: 'rule'}]},
          {say: 'For example, x minus two, all squared, minus three, is x squared moved two right and three down.',
            do: [{math: 'y = (x - 2)^2 - 3', id: 'ex'}, {draw: {fn: '(x-h)^2+k', params: {h: 0, k: 0}, id: 'G', color: 'green'}},
              {animate: {id: 'G', to: {params: {h: 2, k: -3}}, dur: 2}, at: 1},
              {draw: {vector: [[0, 0], [2, -3]], id: 'v', color: 'yellow'}, at: 3.1}]},
          {say: 'The lowest point lands on two, minus three. So x minus h, all squared, plus k has turning point h, k.',
            do: [{draw: {point: [2, -3], color: 'pink', label: '$(2, -3)$', anchor: 's'}},
              {math: 'y = (x - h)^2 + k:\\ \\text{turning point } (h, k)', id: 'tp'}, {box: 'tp'}]}
        ]
      },
      {
        chapter: 'Asymptotes',
        layout: 'split',
        figure: vfig([-4, 6, -4, 6]),
        beats: [
          {say: 'Asymptotes move too. One over x has two asymptotes: the axes, x equals zero and y equals zero.',
            do: [{title: 'Asymptotes move too'}, {math: 'y = \\dfrac{1}{x}', id: 'e1'},
              {draw: {fn: '1/(x-h)+k', params: {h: 0, k: 0}, id: 'R', color: 'blue'}}]},
          {say: 'Translate it by two, one. The vertical asymptote slides two right; the horizontal one moves up one.',
            do: [{draw: [{line: [[0, -1], [0, 1]], id: 'va', color: 'orange', dashed: true}, {line: [[-1, 0], [1, 0]], id: 'ha', color: 'orange', dashed: true}]},
              {animate: {id: 'R', to: {params: {h: 2, k: 1}}, dur: 2}, at: 1},
              {animate: {id: 'va', to: {line: [[2, -1], [2, 1]]}, dur: 2}, at: 1},
              {animate: {id: 'ha', to: {line: [[-1, 1], [1, 1]]}, dur: 2}, at: 1}]},
          {say: 'The new graph is one over, x minus two, plus one, with asymptotes x equals two and y equals one.',
            do: [{math: 'y = \\dfrac{1}{x - 2} + 1', id: 'e2'}, {math: '\\text{asymptotes } x = 2,\\ y = 1', id: 'as'},
              {draw: [{label: [2, -3.3], text: '$x = 2$', anchor: 'e', color: 'orange'}, {label: [-3, 1], text: '$y = 1$', anchor: 'n', color: 'orange'}]}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: vfig([-5, 6, -5.5, 7]),
        beats: [
          {say: 'Your turn. Find the turning point of x plus one, all squared, minus four, and the translation from x squared.',
            do: [{title: 'Your turn'}, {math: 'y = (x + 1)^2 - 4', id: 'q'}, {draw: {fn: 'x^2', color: 'muted', dashed: true, label: '$y = x^2$'}},
              {try: 'Find the turning point of $y = (x + 1)^2 - 4$ and the translation vector from $y = x^2$.', seconds: 8}]},
          {say: 'Plus one inside: one left. Minus four outside: four down. Vector and turning point: minus one, minus four.',
            do: [{answer: 'Translation $\\begin{pmatrix} -1 \\\\ -4 \\end{pmatrix}$, turning point $(-1, -4)$'},
              {draw: [{fn: '(x+1)^2-4', color: 'green'}, {vector: [[0, 0], [-1, -4]], color: 'yellow'},
                {point: [-1, -4], color: 'pink', label: '$(-1, -4)$', anchor: 'sw'}]}]},
          {say: 'One more. Three, five is on y equals f of x. Where does it go on f of, x plus two, then minus one?',
            do: [{clear: 'all'}, {draw: {point: [3, 5], color: 'pink', label: '$(3, 5)$', anchor: 'w'}}, {math: 'y = f(x + 2) - 1', id: 'q2'},
              {try: 'Where does $(3, 5)$ go on $y = f(x + 2) - 1$?', seconds: 7}]},
          {say: 'Two left takes three to one; one down takes five to four. The image is one, four.',
            do: [{answer: '$(3 - 2,\\ 5 - 1) = (1, 4)$'}, {draw: [{vector: [[3, 5], [1, 4]], color: 'yellow'}, {point: [1, 4], color: 'green', label: '$(1, 4)$', anchor: 'e'}]}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: vfig([-4, 5, -4, 7]),
        beats: [
          {say: 'f of x is x squared plus two x. Translate its graph by three, minus two, to get g of x. Find g of x.',
            do: [{title: 'Exam-style'}, {text: '$f(x) = x^2 + 2x$. Translate by $\\begin{pmatrix} 3 \\\\ -2 \\end{pmatrix}$. Find $g(x)$.'},
              {draw: {fn: 'x^2+2x', color: 'blue', label: '$y = f(x)$', labelAt: 1.6, anchor: 'e'}}]},
          {say: 'Three right means x minus three inside. Two down means minus two outside.',
            do: [{math: 'g(x) = f(x - 3) - 2', id: 's1'}]},
          {say: 'Replace every x in f with x minus three, in brackets, then subtract two.',
            do: [{math: '= (x - 3)^2 + 2(x - 3) - 2', id: 's2'}]},
          {say: 'Expand: x squared minus six x plus nine, plus two x minus six, minus two.',
            do: [{math: '= x^2 - 6x + 9 + 2x - 6 - 2', id: 's3'}]},
          {say: 'Collect like terms: x squared minus four x plus one.',
            do: [{math: '= x^2 - 4x + 1', id: 's4'}, {box: 's4'}, {draw: {fn: 'x^2-4x+1', color: 'green', label: '$y = g(x)$', labelAt: 4.4, anchor: 'w'}}]},
          {say: 'Check: the turning point minus one, minus one moves to two, minus three. And g of two is four, minus eight, plus one: minus three.',
            do: [{draw: [{point: [-1, -1], color: 'pink'}, {vector: [[-1, -1], [2, -3]], color: 'yellow'}, {point: [2, -3], color: 'pink'}]},
              {math: 'g(2) = 4 - 8 + 1 = -3 \\quad\\checkmark', id: 'chk'}]}
        ]
      },
      {
        chapter: 'Common mistakes',
        layout: 'split',
        figure: vfig([-6, 4, -2, 8]),
        beats: [
          {say: 'Two mistakes to avoid. First: reading x plus three, all squared, as three to the right.',
            do: [{title: 'Common mistakes'}, {math: 'y = (x + 3)^2:\\ \\text{right } 3', id: 'w1', note: 'wrong'}, {strike: 'w1'},
              {draw: {fn: 'x^2', color: 'blue', label: '$y = x^2$'}}]},
          {say: 'Test the lowest point: the bracket is zero at minus three, so the graph moved left.',
            do: [{math: '\\cgreen{(-3 + 3)^2 = 0}', id: 'r1', note: 'lowest point at $x = -3$'},
              {draw: [{fn: '(x+3)^2', color: 'green'}, {point: [-3, 0], color: 'pink'}]}]},
          {say: 'Second: replacing only some x terms. Moving x squared plus two x three to the right, both x terms become x minus three.',
            do: [{math: '(x - 3)^2 + 2x', id: 'w2', note: 'wrong'}, {strike: 'w2'},
              {math: '(x - 3)^2 + 2(x - 3)', id: 'r2', note: 'every $x$ replaced'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: vfig([-3, 5, -5, 6]),
        beats: [
          {say: 'To recap. Outside the f, the graph moves up or down: f of x, plus k, is a translation by zero, k.',
            do: [{title: 'Recap'}, {math: 'f(x) + k:\\quad \\begin{pmatrix} 0 \\\\ k \\end{pmatrix}', id: 'r1'},
              {draw: {fn: 'x^2', color: 'blue', label: '$y = x^2$'}}]},
          {say: 'Inside the bracket, it moves sideways the opposite way: f of, x plus k, is a translation by minus k, zero.',
            do: [{math: 'f(x + k):\\quad \\begin{pmatrix} -k \\\\ 0 \\end{pmatrix}', id: 'r2'}]},
          {say: 'And f of, x minus a, plus b, is a translation by a, b. Points, turning points and asymptotes all move with it.',
            do: [{math: 'f(x - a) + b:\\quad \\begin{pmatrix} a \\\\ b \\end{pmatrix}', id: 'r3'}, {box: 'r3'},
              {draw: [{fn: '(x-2)^2-3', color: 'green'}, {vector: [[0, 0], [2, -3]], color: 'yellow'}, {point: [2, -3], color: 'pink'},
                {label: [2.2, -3.9], text: '$y = (x - 2)^2 - 3$', anchor: 'n', color: 'green'}]}]},
          {say: 'Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
