// 1.2 Functions (9709 Paper 1, 1.2): function, domain, range (sketch or complete the square, restricted domains),
// one-one functions, composites fg and the condition "range of the first within the domain of the second", inverses
// of linear, simple rational and restricted quadratic functions (with the sign of the root), the reflection in y = x,
// and the transformations y = f(x) + a, f(x + a), af(x), f(ax) (with reflections) and simple combinations.
// Completing the square itself is taught in `al-p1-quadratics`; here it is used to find ranges and inverses.
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** "(2, −3)" for TeX. */
const pt = (x, y) => `(${tex.num(x)}, ${tex.num(y)})`;
/** " + 3" / " − 3" to join a constant onto a term. */
const sgn = n => (n < 0 ? ` - ${tex.num(-n)}` : ` + ${tex.num(n)}`);
/** ax + b as TeX. */
const lin = (a, b) => tex.poly([a, b]);
/** a × v written out for a substitution (a ≠ 0). */
const times = (a, v) => (a === 1 ? par(v) : a === -1 ? `-${par(v)}` : `${a} \\times ${par(v)}`);
/** A column vector. */
const vec = (a, b) => `\\begin{pmatrix} ${tex.num(a)} \\\\ ${tex.num(b)} \\end{pmatrix}`;
/** (s)² — no brackets round a bare x. */
const sq = s => (s === 'x' ? 'x^2' : `(${s})^2`);
/** Axes figure for a practice card. */
const grid = (view, items) => ({view, axes: true, grid: true, axisLabels: ['x', 'y'], ticks: 1, items});

// Video: the running cubic f(x) = x³ − 3x² + 2 (turning points (0, 2) and (2, −2)), written so that its params give
// y = a·f(bx + c) + d.
const CUBIC = 'a*((b*x+c)^3-3*(b*x+c)^2+2)+d';
const cubic = (params, extra) => ({fn: CUBIC, params: {a: 1, b: 1, c: 0, d: 0, ...params}, ...extra});
const REF = () => cubic({}, {color: 'muted', dashed: true});
const AXES = {axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']};
// Function machines for the composite scene: two rows (y = 5.6 and 2), boxes from x = 3.9 and 15.5.
const RULE = {f: ['$f(x) = 2x + 3$', 'green'], g: ['$g(x) = x^2 - 1$', 'blue']};
const box = (y, i, n, id) => ({rect: [[3.9 + 11.6 * i, y - 1], 5, 2], id, color: RULE[n][1], fill: true, label: RULE[n][0]});
const arrow = (y, x0) => ({vector: [[x0, y], [x0 + 2.1, y]], color: 'white'});
const val = (y, x, t, color = 'white', id) => ({label: [x, y], text: `$\\large ${t}$`, color, ...(id ? {id} : {})});

export default {
  id: 'al-p1-functions',
  title: '1.2 Functions',
  unit: 'al-p1',
  tier: 'pure1',
  requires: ['al-p1-quadratics'],
  syllabus: {'9709': ['1.2']},
  summary: 'Find domains and ranges, build composite and inverse functions, and describe how a graph is translated, stretched or reflected.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Functions are the language of the whole A Level course: every curve you sketch, differentiate or integrate is one. This topic gives you the vocabulary (domain, range, composite, inverse) and the moves that shift, stretch and flip a graph.',
    sections: [
      {
        title: 'Domain and range',
        body: [
          'A **function** is a rule that gives exactly one output for each input, written $f(x) = x^2 + 1$ or, in mapping notation, $f : x \\mapsto x^2 + 1$. The **domain** is the set of inputs allowed, such as $x \\in \\mathbb{R}$ (all real numbers) or $x \\ge 2$. The **range** is the set of outputs the function actually produces.',
          'To find a range, sketch the graph over the domain and read off the lowest and highest $y$ values. For a quadratic, complete the square to find the vertex: $f(x) = (x - 2)^2 + 1$ for $x \\in \\mathbb{R}$ has range $f(x) \\ge 1$, because a square is never negative.',
          'With a restricted domain, check whether the vertex is inside it. For $0 \\le x \\le 3$ the same function has range $1 \\le f(x) \\le 5$: the end points give $5$ and $2$, but the vertex gives the least value, $1$.'
        ],
        tip: 'Write a range in terms of $f(x)$ (or $y$), not $x$: "$f(x) \\ge 1$", never "$x \\ge 1$".'
      },
      {
        title: 'Composite functions',
        body: [
          '$fg(x)$ means $f(g(x))$: apply $g$ first, then $f$. The function written next to the $x$ acts first. With $f(x) = 2x + 3$ and $g(x) = x^2 - 1$: $fg(2) = f(3) = 9$, but $gf(2) = g(7) = 48$. Order matters.',
          'To find $gf(x)$ as an expression, replace every $x$ in $g$ by the whole of $f(x)$: $gf(x) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8$.',
          'A composite $gf$ can only be formed when every output of $f$ is an allowed input for $g$: the **range of $f$ must lie within the domain of $g$**. With $g(x) = \\sqrt{x}$, $gf$ needs $f(x) \\ge 0$ for every $x$ in the domain of $f$.'
        ],
        formula: 'fg(x) = f\\big(g(x)\\big)',
        tip: '$ff(x)$ means $f(f(x))$, not $[f(x)]^2$.'
      },
      {
        title: 'One-one functions and inverses',
        body: [
          'A function is **one-one** if no two inputs give the same output: every horizontal line meets its graph at most once. $x \\mapsto 2x + 1$ is one-one; $x \\mapsto x^2$ is not, since $f(2) = f(-2) = 4$. Only a one-one function has an **inverse** $f^{-1}$, which undoes it: $f^{-1}(f(x)) = x$.',
          'To find $f^{-1}(x)$: write $y = f(x)$, rearrange to make $x$ the subject, then swap $x$ and $y$. For $f(x) = 2x + 1$: $x = \\frac{y - 1}{2}$, so $f^{-1}(x) = \\frac{x - 1}{2}$.',
          'A quadratic is one-one only on one side of its vertex, so questions restrict the domain (for example $x \\ge 2$ for $(x - 2)^2 + 1$). When you take the square root, the domain decides the sign: here $x - 2 \\ge 0$, so $x - 2 = +\\sqrt{y - 1}$ and $f^{-1}(x) = 2 + \\sqrt{x - 1}$.',
          'Inputs and outputs swap, so the domain of $f^{-1}$ is the range of $f$, and the range of $f^{-1}$ is the domain of $f$. On a graph, $y = f^{-1}(x)$ is the **reflection** of $y = f(x)$ in the line $y = x$: the point $(a, b)$ becomes $(b, a)$.'
        ],
        tip: 'Draw the mirror line $y = x$ on any sketch of $f$ and $f^{-1}$, with equal scales on the axes so the reflection looks right.'
      },
      {
        title: 'Transformations of graphs',
        body: [
          'Changes **outside** the $f$ act on the $y$ values, just as written. $y = f(x) + a$ is a **translation** by $\\begin{pmatrix} 0 \\\\ a \\end{pmatrix}$; $y = af(x)$ is a **stretch** parallel to the $y$-axis with factor $a$; $y = -f(x)$ is a **reflection** in the $x$-axis.',
          'Changes **inside** the bracket act on the $x$ values, the opposite way. $y = f(x + a)$ is a translation by $\\begin{pmatrix} -a \\\\ 0 \\end{pmatrix}$; $y = f(ax)$ is a stretch parallel to the $x$-axis with factor $\\frac{1}{a}$; $y = f(-x)$ is a reflection in the $y$-axis. Why backwards? On $y = f(x + 2)$, the old value $f(0)$ now appears at $x = -2$.',
          'For a combination, apply one step at a time and follow a key point. On $y = 2f(x + 1)$, the point $(4, 3)$ moves left to $(3, 3)$, then stretches to $(3, 6)$. When you describe a transformation, use the full words: "a translation by $\\begin{pmatrix} -1 \\\\ 0 \\end{pmatrix}$", "a stretch parallel to the $y$-axis with factor $2$".'
        ],
        tip: 'A point $(p, q)$ on $y = f(x)$ moves to the $x$ that makes the inside equal $p$. For $y = f(x - 3)$, solve $x - 3 = p$: the point moves to $(p + 3, q)$.'
      }
    ],
    keyFacts: [
      {label: 'Composite: apply $g$ first', tex: 'fg(x) = f\\big(g(x)\\big)'},
      {label: 'The composite $gf$ exists only if', tex: '\\text{range of } f \\subseteq \\text{domain of } g'},
      {label: 'Inverse: domain and range swap', tex: '\\text{domain of } f^{-1} = \\text{range of } f'},
      {label: 'Graph of the inverse: reflect $y = f(x)$ in', tex: 'y = x'},
      {label: 'Translations', tex: 'y = f(x) + a:\\ \\begin{pmatrix} 0 \\\\ a \\end{pmatrix} \\qquad y = f(x + a):\\ \\begin{pmatrix} -a \\\\ 0 \\end{pmatrix}'},
      {label: 'Stretches: $y = af(x)$ parallel to the $y$-axis, $y = f(ax)$ parallel to the $x$-axis', tex: '\\text{factor } a \\qquad \\text{factor } \\tfrac{1}{a}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Composite functions',
      level: 1,
      question: 'The functions $f$ and $g$ are defined for $x \\in \\mathbb{R}$ by $f(x) = 2x + 3$ and $g(x) = x^2 - 1$. Find $fg(2)$ and an expression for $gf(x)$.',
      steps: [
        {text: '$fg(2)$ means $f(g(2))$. The $g$ is next to the $2$, so $g$ acts first.', tex: 'g(2) = 2^2 - 1 = 3'},
        {text: 'The output of $g$ becomes the input of $f$.', tex: 'fg(2) = f(3) = 2(3) + 3 = 9'},
        {text: 'For $gf(x)$, $f$ acts first, so the whole of $f(x)$ replaces the $x$ in $g$.', tex: 'gf(x) = g(2x + 3) = (2x + 3)^2 - 1'},
        {text: 'Expand the bracket and simplify.', tex: 'gf(x) = 4x^2 + 12x + 9 - 1 = 4x^2 + 12x + 8'},
        {text: 'Check with $x = 2$: $gf(2) = g(7) = 48$, and $4(4) + 24 + 8 = 48$. The order matters: $fg(2) = 9$ but $gf(2) = 48$.'}
      ],
      answer: '$fg(2) = 9$ and $gf(x) = 4x^2 + 12x + 8$'
    },
    {
      title: 'Range and inverse of a quadratic',
      level: 2,
      question: 'The function $f$ is defined by $f(x) = x^2 - 4x + 5$ for $x \\ge 2$. Find the range of $f$, and find $f^{-1}(x)$, stating its domain.',
      steps: [
        {text: 'Complete the square to find the vertex.', tex: 'x^2 - 4x + 5 = (x - 2)^2 - 4 + 5 = (x - 2)^2 + 1'},
        {text: 'The vertex $(2, 1)$ is at the start of the domain, and the graph rises from there. A square is never negative, so the least value is $1$.', tex: 'f(x) \\ge 1'},
        {text: 'For the inverse, write $y = f(x)$ and make $x$ the subject.', tex: 'y = (x - 2)^2 + 1 \\quad\\Rightarrow\\quad (x - 2)^2 = y - 1'},
        {text: 'The domain is $x \\ge 2$, so $x - 2$ is not negative: take the positive square root.', tex: 'x - 2 = \\sqrt{y - 1} \\quad\\Rightarrow\\quad x = 2 + \\sqrt{y - 1}'},
        {text: 'Swap the letters. The domain of $f^{-1}$ is the range of $f$.', tex: 'f^{-1}(x) = 2 + \\sqrt{x - 1}, \\quad x \\ge 1'},
        {text: 'Check: $f(3) = 9 - 12 + 5 = 2$, and $f^{-1}(2) = 2 + \\sqrt{1} = 3$. The inverse undoes $f$.'}
      ],
      answer: 'Range $f(x) \\ge 1$; $f^{-1}(x) = 2 + \\sqrt{x - 1}$ for $x \\ge 1$'
    },
    {
      title: 'Exam-style: a combination of transformations',
      level: 3,
      question: 'The function $f$ is defined by $f(x) = x^2 - 2x$ for $x \\in \\mathbb{R}$. Describe fully two transformations which, applied in turn, map the graph of $y = f(x)$ onto the graph of $y = 2f(x + 3)$. Find the coordinates of the vertex of $y = 2f(x + 3)$, and its equation in the form $y = ax^2 + bx + c$.',
      steps: [
        {text: 'The $+ 3$ is inside the bracket, so it acts on $x$, backwards: the graph moves $3$ to the left.', tex: '\\text{translation by } \\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}'},
        {text: 'The $2$ is outside, so it multiplies every $y$ value.', tex: '\\text{stretch parallel to the } y\\text{-axis, factor } 2'},
        {text: 'Follow the vertex. Completing the square, $f(x) = (x - 1)^2 - 1$, so the vertex of $y = f(x)$ is $(1, -1)$.', tex: '(1, -1) \\;\\to\\; (-2, -1) \\;\\to\\; (-2, -2)'},
        {text: 'For the equation, replace $x$ by $x + 3$, then double.', tex: '2\\big[(x + 3)^2 - 2(x + 3)\\big] = 2\\big[x^2 + 4x + 3\\big] = 2x^2 + 8x + 6'},
        {text: 'Check: $2x^2 + 8x + 6 = 2(x + 2)^2 - 2$, whose vertex is $(-2, -2)$, as found.'}
      ],
      answer: 'A translation by $\\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}$ and a stretch parallel to the $y$-axis with factor $2$; vertex $(-2, -2)$; $y = 2x^2 + 8x + 6$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Working out $fg(x)$ by applying $f$ first: with $f(x) = 2x$ and $g(x) = x + 1$, writing $fg(1) = g(f(1)) = g(2) = 3$.',
      right: '$fg(1) = f(g(1)) = f(2) = 4$. The function next to the $x$ acts first.',
      why: '$fg(x)$ is shorthand for $f(g(x))$: $g$ is applied to $x$, and $f$ is applied to the result. Doing them the other way round gives $gf$, which is usually different ($3 \\ne 4$ here).'
    },
    {
      wrong: 'Writing the inverse as a reciprocal: for $f(x) = 2x$, writing $f^{-1}(x) = \\dfrac{1}{2x}$.',
      right: '$f^{-1}(x) = \\dfrac{x}{2}$: it undoes "double" by halving.',
      why: 'The $-1$ in $f^{-1}$ is a label meaning "inverse", not a power. Test it: $f(4) = 8$, and the inverse must send $8$ back to $4$. $\\frac{8}{2} = 4$, but $\\frac{1}{2 \\times 8} = \\frac{1}{16}$.'
    },
    {
      wrong: 'Saying that $y = f(x + 3)$ is the graph of $y = f(x)$ moved $3$ units to the right.',
      right: 'It moves $3$ units to the left: a translation by $\\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}$.',
      why: 'Inside the bracket works backwards. On the new graph, $x = -3$ gives $f(-3 + 3) = f(0)$, so the point that was at $x = 0$ is now at $x = -3$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'The functions $f$ and $g$ are defined for $x \\in \\mathbb{R}$ by $f(x) = 3x - 4$ and $g(x) = x^2 + 2$. Find the value of $fg(2)$.',
      answer: {type: 'number', value: 14},
      hint: '$fg(2)$ means $f(g(2))$: the function next to the $2$ acts first.',
      solution: ['$g(2) = 2^2 + 2 = 6$', '$fg(2) = f(6) = 3 \\times 6 - 4 = 14$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = 2x + 5$ for $x \\in \\mathbb{R}$. Find an expression for $f^{-1}(x)$.',
      answer: {type: 'expr', value: '(x-5)/2', vars: ['x']},
      hint: 'Write $y = 2x + 5$, make $x$ the subject, then swap the letters.',
      solution: ['$y = 2x + 5$, so $y - 5 = 2x$ and $x = \\dfrac{y - 5}{2}$.', 'Swap the letters: $f^{-1}(x) = \\dfrac{x - 5}{2}$.', 'Check: $f(1) = 7$ and $f^{-1}(7) = \\frac{2}{2} = 1$ $\\checkmark$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Each function is defined for all real values of $x$. Which one is one-one?',
      answer: {type: 'mcq', choices: ['$f(x) = x^3 + 1$', '$f(x) = x^2 + 4x$', '$f(x) = (x - 3)^2$', '$f(x) = 4 - x^2$'], correct: 0,
        why: {1: '$x^2 + 4x = x(x + 4)$, so $f(0) = f(-4) = 0$: two inputs share an output. A quadratic on all of $\\mathbb{R}$ always fails the horizontal line test.',
          2: 'Moving a parabola sideways does not make it one-one: $f(2) = f(4) = 1$.',
          3: 'An upside-down parabola fails too: $f(1) = f(-1) = 3$.'}},
      hint: 'Picture each graph. Could a horizontal line meet it twice?',
      solution: ['$y = x^3 + 1$ increases all the time, so every horizontal line meets it exactly once: it is one-one.', 'Each of the others is a parabola, which is symmetrical about its vertex, so two inputs give each output (for example $(x - 3)^2$ gives $1$ at $x = 2$ and at $x = 4$).']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'The graph of the one-one function $y = f(x)$ passes through the point $(7, -3)$. Write down the coordinates of the corresponding point on the graph of $y = f^{-1}(x)$.',
      answer: {type: 'point', value: [-3, 7]},
      hint: 'The inverse takes each output of $f$ back to its input, so inputs and outputs swap.',
      solution: ['$f(7) = -3$, so $f^{-1}(-3) = 7$.', 'The point is $(-3, 7)$: the reflection of $(7, -3)$ in the line $y = x$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'The diagram shows the graph of $y = f(x)$, which has a minimum point at $(1, -2)$. Find the coordinates of the minimum point of the graph of $y = f(x - 4)$.',
      figure: grid([-2, 5, -3.5, 4], [{fn: '(x-1)^2-2', color: 'blue', label: '$y = f(x)$'}, {point: [1, -2], color: 'pink', label: '$(1, -2)$', anchor: 's'}]),
      answer: {type: 'point', value: [5, -2]},
      hint: 'A change inside the bracket moves the graph sideways, and the opposite way to the sign.',
      solution: ['$y = f(x - 4)$ is a translation by $\\begin{pmatrix} 4 \\\\ 0 \\end{pmatrix}$: $4$ units to the right.', 'Check: the new graph at $x = 5$ gives $f(5 - 4) = f(1) = -2$.', 'The minimum point is $(5, -2)$.']
    },
    {
      id: 'q6', level: 1, calc: false,
      prompt: 'Which transformation maps the graph of $y = f(x)$ onto the graph of $y = f(x + 3)$?',
      answer: {type: 'mcq', choices: ['A translation by $\\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}$', 'A translation by $\\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}$', 'A translation by $\\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$', 'A stretch parallel to the $x$-axis with factor $3$'], correct: 0,
        why: {1: 'Inside the bracket works backwards: $+3$ moves the graph $3$ to the left, not the right.',
          2: 'That is $y = f(x) + 3$. Adding outside the bracket moves the graph up; adding inside moves it sideways.',
          3: 'A stretch comes from multiplying $x$, as in $y = f(ax)$. Here $3$ is added.'}},
      hint: 'The $+ 3$ is inside the bracket, so it acts on $x$. Which way?',
      solution: ['On $y = f(x + 3)$, $x = -3$ gives $f(0)$: the point that was at $x = 0$ is now at $x = -3$.', 'So the graph moves $3$ units left: a translation by $\\begin{pmatrix} -3 \\\\ 0 \\end{pmatrix}$.']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The functions $f$ and $g$ are defined for $x \\in \\mathbb{R}$ by $f(x) = x^2 - 1$ and $g(x) = 2x + 3$. Find and simplify an expression for $gf(x)$.',
      answer: {type: 'expr', value: '2x^2+1', vars: ['x'], form: 'expanded'},
      hint: '$gf(x) = g(f(x))$: put the whole of $f(x)$ in place of $x$ in $g$.',
      solution: ['$gf(x) = g(x^2 - 1) = 2(x^2 - 1) + 3$', '$= 2x^2 - 2 + 3 = 2x^2 + 1$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = \\dfrac{4}{x + 1}$ for $x \\ge 1$. Find the range of $f$.',
      answer: {type: 'mcq', choices: ['$0 < f(x) \\le 2$', '$0 \\le f(x) \\le 2$', '$f(x) \\ge 2$', '$0 < f(x) < 2$'], correct: 0,
        why: {1: '$\\frac{4}{x + 1}$ gets closer and closer to $0$ but never equals it: a fraction with top $4$ cannot be zero.',
          2: 'As $x$ increases the denominator grows, so the outputs get smaller, not bigger.',
          3: 'At $x = 1$ the output is exactly $\\frac{4}{2} = 2$, and $x = 1$ is in the domain, so $2$ is included.'}},
      hint: 'Find $f(1)$. Then think about what happens to $\\frac{4}{x + 1}$ as $x$ gets very large.',
      solution: ['$f(1) = \\frac{4}{2} = 2$, the largest output, since the denominator grows as $x$ increases.', 'As $x \\to \\infty$, $f(x) \\to 0$, but never reaches $0$.', 'So the range is $0 < f(x) \\le 2$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = x^2 - 6x + 11$ for $x \\in \\mathbb{R}$. The range of $f$ is $f(x) \\ge k$. Find the value of $k$.',
      answer: {type: 'number', value: 2},
      hint: 'Complete the square. A square is never negative.',
      solution: ['$x^2 - 6x + 11 = (x - 3)^2 - 9 + 11 = (x - 3)^2 + 2$', '$(x - 3)^2 \\ge 0$, so $f(x) \\ge 2$, with equality at $x = 3$.', '$k = 2$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = (x + 1)^2 - 5$ for $x \\ge -1$. Find an expression for $f^{-1}(x)$.',
      answer: {type: 'expr', value: 'sqrt(x+5)-1', vars: ['x']},
      hint: 'Make $x$ the subject of $y = (x + 1)^2 - 5$. On this domain, is $x + 1$ positive or negative?',
      solution: ['$y = (x + 1)^2 - 5$, so $(x + 1)^2 = y + 5$.', 'Since $x \\ge -1$, $x + 1 \\ge 0$: take the positive root. $x + 1 = \\sqrt{y + 5}$.', '$f^{-1}(x) = \\sqrt{x + 5} - 1$, for $x \\ge -5$.']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The point $(4, -2)$ lies on the curve $y = f(x)$. Find the coordinates of the corresponding point on the curve $y = -2f(x + 3) + 1$.',
      answer: {type: 'point', value: [1, 5]},
      hint: 'Inside: find the $x$ that makes $x + 3$ equal to $4$. Outside: apply $-2(\\ldots) + 1$ to the old $y$.',
      solution: ['Inside: $x + 3 = 4$, so $x = 1$.', 'Outside: $y = -2 \\times (-2) + 1 = 5$.', 'The point is $(1, 5)$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = (x + 2)^2 - 4$ for $x \\le -2$. Which of these is $f^{-1}(x)$?',
      answer: {type: 'mcq', choices: ['$-2 - \\sqrt{x + 4}$', '$-2 + \\sqrt{x + 4}$', '$2 + \\sqrt{x - 4}$', '$\\dfrac{1}{(x + 2)^2 - 4}$'], correct: 0,
        why: {1: 'Wrong root. The outputs of $f^{-1}$ must be the inputs of $f$, which are all $\\le -2$, but $-2 + \\sqrt{x + 4} \\ge -2$.',
          2: 'Each step was undone with the wrong sign. From $y = (x + 2)^2 - 4$: add $4$, root, then subtract $2$.',
          3: '$f^{-1}$ is the inverse, not the reciprocal $\\frac{1}{f(x)}$.'}},
      hint: 'Make $x$ the subject. Since $x \\le -2$, the bracket $x + 2$ is negative or zero: which square root does that need?',
      solution: ['$y + 4 = (x + 2)^2$', 'Since $x \\le -2$, $x + 2 \\le 0$, so $x + 2 = -\\sqrt{y + 4}$.', '$f^{-1}(x) = -2 - \\sqrt{x + 4}$, for $x \\ge -4$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = \\dfrac{3x - 1}{x + 2}$ for $x \\ne -2$. Find an expression for $f^{-1}(x)$.',
      answer: {type: 'expr', value: '(2x+1)/(3-x)', vars: ['x']},
      hint: 'Multiply both sides of $y = \\frac{3x - 1}{x + 2}$ by $x + 2$, collect the $x$ terms on one side, then factorise out $x$.',
      solution: ['$y(x + 2) = 3x - 1$, so $xy + 2y = 3x - 1$.', '$xy - 3x = -1 - 2y$, so $x(y - 3) = -(2y + 1)$ and $x = \\dfrac{2y + 1}{3 - y}$.', '$f^{-1}(x) = \\dfrac{2x + 1}{3 - x}$, for $x \\ne 3$.']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = 2x^2 - 8x + 5$ for $x \\ge k$. Find the least value of $k$ for which $f$ is one-one.',
      answer: {type: 'number', value: 2},
      hint: 'Complete the square to find the vertex. The graph is one-one on either side of it.',
      solution: ['$2x^2 - 8x + 5 = 2(x^2 - 4x) + 5 = 2\\big[(x - 2)^2 - 4\\big] + 5 = 2(x - 2)^2 - 3$', 'The vertex is at $x = 2$. To its right the graph only rises, so $f$ is one-one for $x \\ge 2$.', 'If $k < 2$, the domain contains points on both sides of the vertex with equal outputs. So the least value is $k = 2$.']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'The functions $f$ and $g$ are defined by $f(x) = 3x - 2$ for $x \\in \\mathbb{R}$ and $g(x) = \\dfrac{6}{2x + 3}$ for $x \\ne -\\frac{3}{2}$. Solve the equation $fg(x) = 7$.',
      answer: {type: 'number', value: -0.5, exact: '-1/2'},
      hint: 'Write $fg(x) = 3 \\times \\frac{6}{2x + 3} - 2$, then solve.',
      solution: ['$fg(x) = f\\left(\\dfrac{6}{2x + 3}\\right) = \\dfrac{18}{2x + 3} - 2$', '$\\dfrac{18}{2x + 3} - 2 = 7$, so $\\dfrac{18}{2x + 3} = 9$ and $2x + 3 = 2$.', '$x = -\\frac{1}{2}$. Check: $g(-\\frac{1}{2}) = \\frac{6}{2} = 3$ and $f(3) = 7$ $\\checkmark$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: 'The graph of $y = x^2 - 4x + 1$ is transformed by a translation of $2$ units in the negative $x$-direction, followed by a stretch parallel to the $y$-axis with factor $3$. Find the equation of the new graph in the form $y = ax^2 + bx + c$.',
      answer: {type: 'expr', value: '3x^2-9', vars: ['x'], form: 'expanded'},
      hint: 'A translation in the $x$-direction replaces $x$ by $x + 2$ everywhere. The stretch then multiplies the whole expression.',
      solution: ['Translation by $\\begin{pmatrix} -2 \\\\ 0 \\end{pmatrix}$: $y = (x + 2)^2 - 4(x + 2) + 1 = x^2 + 4x + 4 - 4x - 8 + 1 = x^2 - 3$', 'Stretch parallel to the $y$-axis, factor $3$: $y = 3(x^2 - 3)$', '$y = 3x^2 - 9$']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The function $h$ is defined by $h(x) = (2x + 3)^2 - 4$ for $x < -\\frac{3}{2}$. Find an expression for $h^{-1}(x)$.',
      answer: {type: 'expr', value: '(-3-sqrt(x+4))/2', vars: ['x']},
      hint: 'Make $x$ the subject. For $x < -\\frac{3}{2}$, is $2x + 3$ positive or negative?',
      solution: ['$y = (2x + 3)^2 - 4$, so $(2x + 3)^2 = y + 4$.', 'Since $x < -\\frac{3}{2}$, $2x + 3 < 0$: take the negative root. $2x + 3 = -\\sqrt{y + 4}$.', '$h^{-1}(x) = \\dfrac{-3 - \\sqrt{x + 4}}{2}$, for $x > -4$.']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: 'The function $f$ is defined by $f(x) = 3x - 8$ for $x \\in \\mathbb{R}$. Solve the equation $f(x) = f^{-1}(x)$.',
      answer: {type: 'number', value: 4},
      hint: 'Find $f^{-1}(x)$ first, then set the two expressions equal. (The graphs are reflections in $y = x$, so they meet on that line.)',
      solution: ['$y = 3x - 8$ gives $x = \\dfrac{y + 8}{3}$, so $f^{-1}(x) = \\dfrac{x + 8}{3}$.', '$3x - 8 = \\dfrac{x + 8}{3}$, so $9x - 24 = x + 8$ and $8x = 32$.', '$x = 4$. Check: $f(4) = 4$ and $f^{-1}(4) = 4$ $\\checkmark$']
    },
    {
      id: 'q19', level: 3, calc: false,
      prompt: 'The functions $f$ and $g$ are defined by $f(x) = x^2 - 6x + c$ for $x \\in \\mathbb{R}$, where $c$ is a constant, and $g(x) = \\sqrt{x}$ for $x \\ge 0$. Find the least value of $c$ for which the composite function $gf$ can be formed.',
      answer: {type: 'number', value: 9},
      hint: '$gf$ can be formed only if the range of $f$ lies within the domain of $g$. Find the range of $f$ by completing the square.',
      solution: ['$f(x) = (x - 3)^2 + c - 9$, so the range of $f$ is $f(x) \\ge c - 9$.', 'The domain of $g$ is $x \\ge 0$, so every output of $f$ must be $\\ge 0$: $c - 9 \\ge 0$.', 'The least value is $c = 9$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Evaluate fg(n) or gf(n) for a linear and a quadratic function
      id: 'g-comp-value', level: 1,
      make(r) {
        const a = r.pick([2, 3, 4, 5, -2, -3]), b = r.nonzero(-6, 6), c = r.nonzero(-5, 5), n = r.nonzero(-3, 4);
        const linF = r.chance(0.5);
        const isLin = {f: linF, g: !linF};
        const fn = name => (isLin[name] ? x => a * x + b : x => x * x + c);
        const rule = name => (isLin[name] ? lin(a, b) : tex.poly([1, 0, c]));
        const ev = (name, v) => (isLin[name] ? `${times(a, v)}${sgn(b)}` : `${par(v)}^2${sgn(c)}`);
        const order = r.pick(['fg', 'gf']), outer = order[0], inner = order[1];
        const m = fn(inner)(n), out = fn(outer)(m);
        const map = r.chance(0.4);
        const def = name => (map ? `${name} : x \\mapsto ${rule(name)}` : `${name}(x) = ${rule(name)}`);
        return {
          level: 1, calc: false,
          prompt: `The functions $${def('f')}$ and $${def('g')}$ are defined for all real $x$. Find the value of $${order}(${tex.num(n)})$.`,
          answer: {type: 'number', value: out},
          hint: `$${order}(${tex.num(n)})$ means $${outer}(${inner}(${tex.num(n)}))$: work out $${inner}(${tex.num(n)})$ first, then put the result into $${outer}$.`,
          solution: [`$${inner}(${tex.num(n)}) = ${ev(inner, n)} = ${tex.num(m)}$`, `$${order}(${tex.num(n)}) = ${outer}(${tex.num(m)}) = ${ev(outer, m)} = ${tex.num(out)}$`]
        };
      }
    },
    {
      // Inverse of a linear function (expression, or one value of the inverse)
      id: 'g-lin-inverse', level: 1,
      make(r) {
        const a = r.pick([2, 3, 4, 5, 6]), b = r.nonzero(-9, 9), name = r.pick(['f', 'f', 'g', 'h']);
        const neg = b > 0 && r.chance(0.35);   // f(x) = b − ax
        const F = x => (neg ? b - a * x : a * x + b);
        const rule = neg ? `${b} - ${a}x` : lin(a, b);
        const invTex = v => (neg ? `\\dfrac{${b} - ${v}}{${a}}` : `\\dfrac{${v}${sgn(-b)}}{${a}}`);
        const steps = [`$y = ${rule}$, so ${neg ? `$${a}x = ${b} - y$` : `$y${sgn(-b)} = ${a}x$`} and $x = ${invTex('y')}$.`, `Swap the letters: $${name}^{-1}(x) = ${invTex('x')}$.`];
        if (r.chance(0.3)) {
          const m = r.int(-4, 6), k = F(m);
          return {
            level: 1, calc: false,
            prompt: `The function $${name}$ is defined by $${name}(x) = ${rule}$ for $x \\in \\mathbb{R}$. Find the value of $${name}^{-1}(${tex.num(k)})$.`,
            answer: {type: 'number', value: m},
            hint: `$${name}^{-1}(${tex.num(k)})$ is the input that $${name}$ sends to $${tex.num(k)}$. Find $${name}^{-1}(x)$, or solve $${name}(x) = ${tex.num(k)}$.`,
            solution: [...steps, `$${name}^{-1}(${tex.num(k)}) = ${invTex(par(k))} = ${tex.num(m)}$. Check: $${name}(${tex.num(m)}) = ${tex.num(k)}$ $\\checkmark$`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `The function $${name}$ is defined by $${name}(x) = ${rule}$ for $x \\in \\mathbb{R}$. Find an expression for $${name}^{-1}(x)$.`,
          answer: {type: 'expr', value: neg ? `(${b}-x)/${a}` : `(x-(${b}))/${a}`, vars: ['x']},
          hint: `Write $y = ${rule}$, make $x$ the subject, then swap $x$ and $y$.`,
          solution: steps
        };
      }
    },
    {
      // Composite as an expression: linear with quadratic, or linear into a reciprocal
      id: 'g-comp-expr', level: 2,
      make(r) {
        const a = r.pick([2, 3, -2, 4]), b = r.nonzero(-5, 5);
        if (r.chance(0.6)) {
          const c = r.nonzero(-6, 6), which = r.pick(['fg', 'gf']), g = tex.poly([1, 0, c]);
          const arr = which === 'fg' ? [a, 0, a * c + b] : [a * a, 2 * a * b, b * b + c];
          const work = which === 'fg'
            ? [`$fg(x) = f(${g}) = ${a}(${g})${sgn(b)}$`, `$= ${tex.poly([a, 0, a * c])}${sgn(b)} = ${tex.poly(arr)}$`]
            : [`$gf(x) = g(${lin(a, b)}) = (${lin(a, b)})^2${sgn(c)}$`, `$= ${tex.poly([a * a, 2 * a * b, b * b])}${sgn(c)} = ${tex.poly(arr)}$`];
          return {
            level: 2, calc: false,
            prompt: `The functions $f$ and $g$ are defined for $x \\in \\mathbb{R}$ by $f(x) = ${lin(a, b)}$ and $g(x) = ${g}$. Find and simplify an expression for $${which}(x)$.`,
            answer: {type: 'expr', value: plain.poly(arr), vars: ['x'], form: 'expanded'},
            hint: `$${which}(x) = ${which[0]}(${which[1]}(x))$: put the whole of $${which[1]}(x)$ in place of every $x$ in $${which[0]}$.`,
            solution: work
          };
        }
        const k = r.pick([1, 2, 3, 4, 6, 12]);
        const d = r.pick([-4, -3, -2, -1, 1, 2, 3, 4].filter(v => v !== -b)), e = b + d;
        const G = gcd(k, gcd(Math.abs(a), Math.abs(e))) * (a < 0 ? -1 : 1);   // cancel, and make the x coefficient positive
        const tidy = G === 1 ? [] : [`$= ${G < 0 ? '-' : ''}\\dfrac{${k / Math.abs(G)}}{${lin(a / G, e / G)}}$`];
        return {
          level: 2, calc: false,
          prompt: `The functions $f$ and $g$ are defined by $f(x) = ${lin(a, b)}$ for $x \\in \\mathbb{R}$ and $g(x) = \\dfrac{${k}}{${lin(1, d)}}$ for $x \\ne ${tex.num(-d)}$. Find and simplify an expression for $gf(x)$.`,
          answer: {type: 'expr', value: `${k}/(${plain.poly([a, b + d])})`, vars: ['x']},
          hint: '$gf(x) = g(f(x))$: replace the $x$ in $g$ by the whole of $f(x)$.',
          solution: [`$gf(x) = g(${lin(a, b)}) = \\dfrac{${k}}{(${lin(a, b)})${sgn(d)}}$`, `$= \\dfrac{${k}}{${lin(a, e)}}$`, ...tidy]
        };
      }
    },
    {
      // Range of a quadratic by completing the square (all of R, or a domain that misses the vertex)
      id: 'g-quad-range', level: 2,
      make(r) {
        const p = r.pick([1, 1, 2, 3, -1, -2]), h = r.nonzero(-4, 4), q = r.int(-6, 8);
        const C = p * h * h + q, ftex = tex.poly([p, -2 * p * h, C]);
        const restrict = p > 0 && r.chance(0.35);
        const m = h + r.int(1, 3), value = restrict ? p * (m - h) ** 2 + q : q;
        const P = p === 1 ? '' : p === -1 ? '-' : `${p}`;
        const sqr = `(${lin(1, -h)})^2`, Ct = C ? sgn(C) : '', qt = q ? sgn(q) : '';
        const cs = p === 1 ? [`$f(x) = ${sqr} - ${h * h}${Ct} = ${sqr}${qt}$`]
          : [`$f(x) = ${P}(x^2${sgn(-2 * h)}x)${Ct} = ${P}\\big[${sqr} - ${h * h}\\big]${Ct}$`, `$f(x) = ${P}${sqr}${qt}$`];
        const ineq = p > 0 ? '\\ge' : '\\le';
        return {
          level: 2, calc: false,
          prompt: `The function $f$ is defined by $f(x) = ${ftex}$ for $${restrict ? `x \\ge ${tex.num(m)}` : 'x \\in \\mathbb{R}'}$. The range of $f$ is $f(x) ${ineq} k$. Find the value of $k$.`,
          answer: {type: 'number', value},
          hint: restrict ? 'Complete the square to find the vertex. Is the vertex inside the domain?' : 'Complete the square. A square is never negative, so the vertex gives the extreme value.',
          solution: [...cs, restrict
            ? `The vertex is at $x = ${tex.num(h)}$, outside the domain, so $f$ increases for all $x \\ge ${tex.num(m)}$. The least value is $f(${tex.num(m)}) = ${P}(${tex.num(m)}${sgn(-h)})^2${q ? sgn(q) : ''} = ${tex.num(value)}$.`
            : `$(${lin(1, -h)})^2 \\ge 0$, so $f(x) ${ineq} ${tex.num(q)}$, with equality at $x = ${tex.num(h)}$.`, `$k = ${tex.num(value)}$`]
        };
      }
    },
    {
      // Where a point moves under y = a f(bx + c) + d
      id: 'g-transform-point', level: 2,
      make(r) {
        let p = r.int(-5, 5);
        const q = r.nonzero(-5, 5), kind = r.pick(['x', 'y', 'sy', 'sx', 'ref', 'combo', 'combo']);
        let a = 1, b = 1, c = 0, d = 0;
        if (kind === 'x') c = r.nonzero(-4, 4);
        else if (kind === 'y') d = r.nonzero(-5, 5);
        else if (kind === 'sy') a = r.pick([2, 3, 4, -2]);
        else if (kind === 'sx') { b = r.pick([2, 3, -1]); p = b * r.nonzero(-2, 2); }
        else if (kind === 'ref') { if (r.chance(0.5)) a = -1; else b = -1; }
        else { a = r.pick([2, 3, -1, -2]); c = r.nonzero(-3, 3); d = r.nonzero(-4, 4); }
        const X = (p - c) / b + 0, Y = a * q + d + 0, inside = tex.poly([b, c]);
        const fx = `${a === 1 ? '' : a === -1 ? '-' : a}f(${inside})${d ? sgn(d) : ''}`;
        return {
          level: 2, calc: false,
          prompt: `The point $${pt(p, q)}$ lies on the curve $y = f(x)$. Find the coordinates of the corresponding point on the curve $y = ${fx}$.`,
          answer: {type: 'point', value: [X, Y]},
          hint: b === 1 && c === 0 ? 'Adding or multiplying outside the bracket changes only the $y$-coordinate; $x$ stays the same.' : 'Inside the bracket: find the new $x$ that makes the inside equal to the old $x$. Outside: apply the change to the old $y$.',
          solution: [b === 1 && c === 0 ? `The bracket is just $x$, so $x$ stays $${tex.num(p)}$.` : `Inside: $${inside} = ${tex.num(p)}$ gives $x = ${tex.num(X)}$.`,
            a === 1 && d === 0 ? `Nothing changes outside, so $y = ${tex.num(q)}$.` : `Outside: $y = ${times(a, q)}${d ? sgn(d) : ''} = ${tex.num(Y)}$.`,
            `The point is $${pt(X, Y)}$.`]
        };
      }
    },
    {
      // Inverse of a quadratic on a restricted domain (choosing the sign of the root)
      id: 'g-quad-inverse', level: 3,
      make(r) {
        const p = r.pick([1, 1, 2, 3, -1]), h = r.nonzero(-4, 4), q = r.nonzero(-6, 6), right = r.chance(0.5);
        const expanded = p === 1 && r.chance(0.5), B = lin(1, -h);
        const ftex = expanded ? tex.poly([1, -2 * h, h * h + q]) : p === -1 ? `${tex.num(q)} - (${B})^2` : `${p === 1 ? '' : p}(${B})^2${sgn(q)}`;
        const dom = `x ${right ? '\\ge' : '\\le'} ${tex.num(h)}`;
        const arg = v => (p === 1 ? `${v}${sgn(-q)}` : p === -1 ? `${tex.num(q)} - ${v}` : `\\dfrac{${v}${sgn(-q)}}{${p}}`);
        const argPlain = p === 1 ? `x-(${q})` : p === -1 ? `${q}-x` : `(x-(${q}))/${p}`;
        const s = right ? '+' : '-';
        const iso = `$(${B})^2 = ${arg('y')}$`;
        return {
          level: 3, calc: false,
          prompt: `The function $f$ is defined by $f(x) = ${ftex}$ for $${dom}$. Find an expression for $f^{-1}(x)$.`,
          answer: {type: 'expr', value: `${h}${s}sqrt(${argPlain})`, vars: ['x']},
          hint: `${expanded ? 'Complete the square first. ' : ''}Make $x$ the subject of $y = f(x)$. On this domain, is $${B}$ positive or negative? That decides the sign of the root.`,
          solution: [...(expanded ? [`Complete the square: $f(x) = (${B})^2${sgn(q)}$.`] : []),
            `Write $y = f(x)$ and rearrange: ${iso}.`,
            `Since $${dom}$, $${B} ${right ? '\\ge' : '\\le'} 0$, so take the ${right ? 'positive' : 'negative'} root: $${B} = ${right ? '' : '-'}\\sqrt{${arg('y')}}$.`,
            `$f^{-1}(x) = ${tex.num(h)} ${s} \\sqrt{${arg('x')}}$, for $x ${p > 0 ? '\\ge' : '\\le'} ${tex.num(q)}$ (the range of $f$).`]
        };
      }
    },
    {
      // Equation of a graph after a horizontal and a vertical transformation
      id: 'g-transform-expr', level: 3,
      make(r) {
        const hk = r.pick(['tx', 'tx', 'ry']), vk = r.pick(['sy', 'sy', 'ty', 'rx']);
        const B = hk === 'ry' ? r.nonzero(-4, 4) : r.int(-4, 4), C = r.int(-5, 5);
        let s = 1, t = 0, A = 1, D = 0, hText, hStep, vText, vStep;
        if (hk === 'tx') {
          const k = r.nonzero(-4, 4), K = Math.abs(k);
          t = -k;
          hText = r.chance(0.5) ? `a translation of $${K}$ unit${K === 1 ? '' : 's'} in the ${k > 0 ? 'positive' : 'negative'} $x$-direction` : `a translation by $${vec(k, 0)}$`;
          hStep = `Translation by $${vec(k, 0)}$: replace $x$ by $${lin(1, t)}$.`;
        } else { s = -1; hText = 'a reflection in the $y$-axis'; hStep = 'Reflection in the $y$-axis: replace $x$ by $-x$.'; }
        if (vk === 'sy') { A = r.pick([2, 3, 4]); vText = `a stretch parallel to the $y$-axis with factor $${A}$`; vStep = `Stretch parallel to the $y$-axis, factor $${A}$: multiply the whole expression by $${A}$.`; }
        else if (vk === 'ty') { D = r.nonzero(-6, 6); vText = `a translation by $${vec(0, D)}$`; vStep = `Translation by $${vec(0, D)}$: ${D > 0 ? 'add' : 'subtract'} $${Math.abs(D)}$.`; }
        else { A = -1; vText = 'a reflection in the $x$-axis'; vStep = 'Reflection in the $x$-axis: multiply the whole expression by $-1$.'; }
        const u = hk === 'tx' ? lin(1, t) : '-x';
        const sub = `${sq(u)}${B ? ` ${B < 0 ? '-' : '+'} ${Math.abs(B) === 1 ? '' : Math.abs(B)}${u === 'x' ? 'x' : `(${u})`}` : ''}${C ? sgn(C) : ''}`;
        const mid = [1, 2 * s * t + B * s, t * t + B * t + C], fin = [A, A * mid[1], A * mid[2] + D];
        const [first, second] = r.chance(0.5) ? [hText, vText] : [vText, hText];
        return {
          level: 3, calc: false,
          prompt: `The graph of $y = ${tex.poly([1, B, C])}$ is transformed by ${first}, followed by ${second}. Find the equation of the new graph in the form $y = px^2 + qx + r$.`,
          answer: {type: 'expr', value: plain.poly(fin), vars: ['x'], form: 'expanded'},
          hint: 'A change to $x$ goes inside: replace $x$ everywhere. A change to $y$ acts on the whole expression. (These two steps can be done in either order.)',
          solution: [hStep, `$y = ${sub} = ${tex.poly(mid)}$`, vStep, `$y = ${tex.poly(fin)}$`]
        };
      }
    },
    {
      // Solve gf(x) = n (two roots) or ff(x) = n (one root)
      id: 'g-solve-comp', level: 3,
      make(r) {
        if (r.chance(0.5)) {
          const a = r.pick([1, 2]), x1 = r.int(-4, 5);
          let x2 = r.int(-5, 4);
          while ((a * (x1 + x2)) % 2 !== 0 || x1 === x2) x2 -= 1;
          const b = -a * (x1 + x2) / 2 + 0, M = Math.abs(a * x1 + b), c = r.nonzero(-5, 5), n = M * M + c;
          const L = lin(a, b), xp = (M - b) / a, xn = (-M - b) / a;
          return {
            level: 3, calc: false,
            prompt: `The functions $f$ and $g$ are defined for $x \\in \\mathbb{R}$ by $f(x) = ${L}$ and $g(x) = ${tex.poly([1, 0, c])}$. Solve the equation $gf(x) = ${tex.num(n)}$.`,
            answer: {type: 'set', values: [xp, xn]},
            hint: 'Build $gf(x)$ by putting $f(x)$ into $g$, then solve. A square root has two signs.',
            solution: [`$gf(x) = ${sq(L)}${sgn(c)}$`, `$${sq(L)}${sgn(c)} = ${tex.num(n)}$, so $${sq(L)} = ${M * M}$.`, `$${L} = ${M}$ or $${L} = -${M}$`, `$x = ${tex.num(xp)}$ or $x = ${tex.num(xn)}$`]
          };
        }
        const a = r.pick([2, 3, -2]), b = r.nonzero(-5, 5), x0 = r.int(-4, 5);
        const n = a * (a * x0 + b) + b, ff = lin(a * a, a * b + b);
        return {
          level: 3, calc: false,
          prompt: `The function $f$ is defined by $f(x) = ${lin(a, b)}$ for $x \\in \\mathbb{R}$. Solve the equation $ff(x) = ${tex.num(n)}$.`,
          answer: {type: 'number', value: x0},
          hint: '$ff(x) = f(f(x))$: put the whole of $f(x)$ into $f$, simplify, then solve.',
          solution: [`$ff(x) = f(${lin(a, b)}) = ${a}(${lin(a, b)})${sgn(b)} = ${ff}$`, `$${ff} = ${tex.num(n)}$, so $${a * a}x = ${tex.num(n - a * b - b)}$.`, `$x = ${tex.num(x0)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running examples: f(x) = (x − 2)² + 1 (vertex (2, 1)) for domain, range and the inverse 2 + √(x − 1);
  // f(x) = 2x + 3 and g(x) = x² − 1 for composites; the cubic x³ − 3x² + 2 for transformations.
  // f blue, f⁻¹ orange, y = x muted dashed, key points pink; domain green, range pink.
  video: {
    scenes: [
      {
        chapter: 'Domain and range',
        layout: 'split',
        figure: {view: [-1.5, 5.5, -1, 7], ...AXES},
        beats: [
          {say: 'A function gives exactly one output for each input. Here is f of x equals x minus two, squared, plus one.',
            do: [{title: 'Domain and range'}, {math: 'f(x) = (x - 2)^2 + 1', id: 'f'},
              {draw: {fn: '(x-2)^2+1', id: 'curve', color: 'blue', label: '$y = f(x)$'}}]},
          {say: 'The domain is the set of inputs. Here it is every real number: the whole x axis.',
            do: [{math: 'x \\in \\mathbb{R}', id: 'd', note: 'domain: the inputs'}, {draw: {seg: [[-1.5, 0], [5.5, 0]], id: 'dom', color: 'green'}}]},
          {say: 'The range is the set of outputs. The lowest point is at two, one, so the least output is one, and f of x is at least one.',
            do: [{draw: [{point: [2, 1], id: 'V', color: 'pink', label: '$(2, 1)$', anchor: 'se'}, {seg: [[0, 1], [0, 7]], id: 'ran', color: 'pink'}]},
              {math: 'f(x) \\ge 1', id: 'r', note: 'range: the outputs'}]},
          {say: 'Now restrict the domain to x from zero to three. The outputs run from one, at the vertex, up to five.',
            do: [{fade: 'dom'}, {fade: 'ran'},
              {draw: [{fn: '(x-2)^2+1', domain: [0, 3], color: 'green'}, {seg: [[0, 0], [3, 0]], color: 'green'}, {seg: [[0, 1], [0, 5]], color: 'pink'}, {point: [0, 5], color: 'pink'}]},
              {math: '0 \\le x \\le 3 \\quad\\Rightarrow\\quad 1 \\le f(x) \\le 5', id: 'r2'}]},
          {say: 'Careful: the end points give five and two, but the vertex gives one. Always sketch the graph.',
            do: [{draw: [{point: [3, 2], color: 'yellow', label: '$(3, 2)$', anchor: 'e'}, {seg: [[3, 2], [0, 2]], color: 'yellow', dashed: true}]},
              {math: '2 \\le f(x) \\le 5', id: 'w', note: 'wrong: misses the vertex'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Composite functions',
        layout: 'figure',
        figure: {view: [0, 25, 0.5, 7.1], equal: true},
        beats: [
          {say: 'A composite chains two functions. Take f of x equals two x plus three, and g of x equals x squared minus one.',
            do: [{title: 'Composite functions'}, {math: 'f(x) = 2x + 3, \\qquad g(x) = x^2 - 1', id: 's'},
              {draw: [box(5.6, 0, 'g', 'g1'), box(5.6, 1, 'f', 'f1')]}]},
          {say: 'f g of two means f of g of two. The g is next to the two, so g acts first.',
            do: [{replace: 's', math: 'fg(2) = f\\big(g(2)\\big)'}, {draw: [val(5.6, 0.8, '2'), arrow(5.6, 1.5)]}]},
          {say: 'g of two is two squared minus one: three. That three goes into f.',
            do: [{replace: 's', math: 'g(2) = 2^2 - 1 = 3'}, {draw: [arrow(5.6, 9.2), val(5.6, 12.2, '3', 'white', 'm1'), arrow(5.6, 13.1)]}]},
          {say: 'f of three is two times three, plus three: nine.',
            do: [{replace: 's', math: 'fg(2) = f(3) = 2(3) + 3 = 9'}, {draw: [arrow(5.6, 20.8), val(5.6, 23.9, '9', 'pink')]}]},
          {say: 'Swap the order. g f of two puts two into f first, giving seven, and g of seven is forty eight. Order matters.',
            do: [{replace: 's', math: 'gf(2) = g\\big(f(2)\\big) = g(7) = 48'},
              {draw: [box(2, 0, 'f', 'f2'), box(2, 1, 'g', 'g2'), val(2, 0.8, '2'), arrow(2, 1.5), arrow(2, 9.2), val(2, 12.2, '7', 'white', 'm2'), arrow(2, 13.1), arrow(2, 20.8), val(2, 23.9, '48', 'pink')]}]},
          {say: 'And g f only exists if the range of f lies inside the domain of g.',
            do: [{replace: 's', math: 'gf \\text{ exists only if the range of } f \\subseteq \\text{the domain of } g'}, {highlight: 'm2'}]},
          {say: 'Your turn. Using the same f and g, find g f of x.',
            do: [{replace: 's', math: 'f(x) = 2x + 3, \\qquad g(x) = x^2 - 1'}, {clear: 'figure'},
              {draw: [box(5.6, 0, 'f', 'f3'), box(5.6, 1, 'g', 'g3'), val(5.6, 0.8, 'x'), arrow(5.6, 1.5), {vector: [[9.2, 5.6], [10.8, 5.6]], color: 'white'}, {label: [12.2, 5.6], text: '$2x + 3$'}, {vector: [[13.6, 5.6], [15.2, 5.6]], color: 'white'}, arrow(5.6, 20.8), val(5.6, 23.9, '?', 'pink')]},
              {try: 'Find $gf(x)$ in the form $ax^2 + bx + c$.', seconds: 8}]},
          {say: 'f acts first: two x plus three, squared, minus one. That is four x squared plus twelve x plus eight.',
            do: [{answer: '$gf(x) = (2x + 3)^2 - 1 = 4x^2 + 12x + 8$'}]}
        ]
      },
      {
        chapter: 'Inverse functions',
        layout: 'split',
        figure: {view: [-2, 7, -2, 7], equal: true, ...AXES},
        beats: [
          {say: 'To undo a function, it must be one-one. The line y equals three meets this U shape twice, so it is many-one.',
            do: [{title: 'Inverse functions'},
              {draw: [{fn: '(x-2)^2+1', color: 'blue'}, {fn: '3', color: 'yellow', dashed: true, label: '$y = 3$', labelAt: 5.8, anchor: 's'},
                {point: [0.586, 3], color: 'pink'}, {point: [3.414, 3], color: 'pink'}]},
              {text: 'Two inputs give $3$: **many-one**, so no inverse.', tone: 'warn'}]},
          {say: 'Every horizontal line meets y equals two x plus one just once, so this function is one-one.',
            do: [{clear: 'figure'},
              {draw: [{fn: '2x+1', id: 'L', color: 'blue', label: '$y = 2x + 1$'}, {fn: '4', id: 'h2', color: 'yellow', dashed: true}, {point: [1.5, 4], id: 'hp', color: 'pink'}]},
              {text: 'One input for each output: **one-one**.', tone: 'good'}]},
          {say: 'For the inverse, write y equals two x plus one, and make x the subject: x equals y minus one, over two.',
            do: [{clear: 'board'}, {math: 'y = 2x + 1', id: 'y'}, {math: 'x = \\dfrac{y - 1}{2}', id: 'x'}]},
          {say: 'Then swap the letters: f inverse of x equals x minus one, over two.',
            do: [{math: 'f^{-1}(x) = \\dfrac{x - 1}{2}', id: 'inv'}, {box: 'inv'}]},
          {say: 'The inverse swaps inputs and outputs, so the point two, five becomes five, two.',
            do: [{fade: 'h2'}, {fade: 'hp'},
              {draw: [{point: [2, 5], color: 'blue', label: '$(2, 5)$', anchor: 'w'}, {point: [5, 2], color: 'orange', label: '$(5, 2)$', anchor: 'se'}]}]},
          {say: 'So the graph of f inverse is the reflection of f in the line y equals x.',
            do: [{draw: [{line: [[0, 0], [1, 1]], color: 'muted', dashed: true, label: '$y = x$', labelAt: 0.97}, {fn: '(x-1)/2', color: 'orange', label: '$y = f^{-1}(x)$', labelAt: 6.9, anchor: 'nw'},
              {seg: [[2, 5], [5, 2]], color: 'muted', dashed: true}]}]},
          {say: 'Careful: f inverse is not one over f of x. The minus one means inverse, not a power.',
            do: [{math: 'f^{-1}(x) = \\dfrac{1}{2x + 1}', id: 'w', note: 'wrong: that is $\\frac{1}{f(x)}$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'split',
        figure: {view: [-1, 7, -1, 7], equal: true, ...AXES},
        beats: [
          {say: 'Exam style. f of x is x squared minus four x plus five, for x at least k. Find the least k, and f inverse.',
            do: [{title: 'Exam-style'}, {text: '$f(x) = x^2 - 4x + 5$ for $x \\ge k$. Find the least $k$ for which $f^{-1}$ exists, and find $f^{-1}(x)$.'},
              {draw: {fn: 'x^2-4x+5', id: 'U', color: 'blue'}}]},
          {say: 'Complete the square: x minus two, squared, plus one. The vertex is two, one.',
            do: [{math: 'f(x) = (x - 2)^2 + 1', id: 'cs'}, {draw: {point: [2, 1], color: 'pink', label: '$(2, 1)$', anchor: 's'}}]},
          {say: 'The curve falls, then rises. Keep only the right half, and f is one-one. So k is two.',
            do: [{fade: 'U'}, {draw: [{fn: 'x^2-4x+5', domain: [-1, 2], color: 'muted', dashed: true}, {fn: 'x^2-4x+5', domain: [2, 7], color: 'blue', label: '$y = f(x)$'}]},
              {math: 'k = 2', id: 'k', note: 'keep $x \\ge 2$'}, {box: 'k'}]},
          {say: 'Now invert. Write y equals f of x, and rearrange: x minus two, squared, equals y minus one.',
            do: [{clear: 'board'}, {math: 'y = (x - 2)^2 + 1'}, {math: '(x - 2)^2 = y - 1'}]},
          {say: 'Here x is at least two, so x minus two is not negative: take the positive root.',
            do: [{math: 'x - 2 = \\sqrt{y - 1}', note: 'positive root, as $x \\ge 2$'}]},
          {say: 'So f inverse of x is two plus the root of x minus one, for x at least one: the range of f.',
            do: [{math: 'f^{-1}(x) = 2 + \\sqrt{x - 1}', id: 'inv', note: 'for $x \\ge 1$'}, {box: 'inv'},
              {draw: [{line: [[0, 0], [1, 1]], color: 'muted', dashed: true, label: '$y = x$', labelAt: 0.92}, {fn: '2+sqrt(x-1)', domain: [1, 7], color: 'orange', label: '$y = f^{-1}(x)$', labelAt: 5.6, anchor: 'se'}]}]},
          {say: 'Check: f of three is two, and f inverse of two is three.',
            do: [{draw: [{point: [3, 2], color: 'blue', label: '$(3, 2)$', anchor: 'se'}, {point: [2, 3], color: 'orange', label: '$(2, 3)$', anchor: 'nw'}]},
              {math: 'f(3) = 2, \\quad f^{-1}(2) = 3 \\quad \\checkmark'}]}
        ]
      },
      {
        chapter: 'Translations',
        layout: 'split',
        figure: {view: [-4.5, 4.5, -5, 5], ...AXES},
        beats: [
          {say: 'Now transformations. Here is y equals f of x, with turning points at zero, two and two, minus two.',
            do: [{title: 'Translations'}, {math: 'y = f(x)'},
              {draw: [REF(), cubic({}, {id: 'F', color: 'blue'}), {point: [0, 2], id: 'P1', color: 'pink'}, {point: [2, -2], id: 'P2', color: 'pink'}]}]},
          {say: 'Add two outside: y equals f of x, plus two. Every output goes up two.',
            do: [{animate: {id: 'F', to: {params: {d: 2}}, dur: 1.8}}, {animate: {id: 'P1', to: {point: [0, 4]}, dur: 1.8}}, {animate: {id: 'P2', to: {point: [2, 0]}, dur: 1.8}},
              {math: 'y = f(x) + 2', note: 'translation by $\\begin{pmatrix} 0 \\\\ 2 \\end{pmatrix}$'}]},
          {say: 'Now add the two inside instead: y equals f of x plus two. The graph moves two to the left.',
            do: [{animate: {id: 'F', to: {params: {d: 0, c: 2}}, dur: 1.8}}, {animate: {id: 'P1', to: {point: [-2, 2]}, dur: 1.8}}, {animate: {id: 'P2', to: {point: [0, -2]}, dur: 1.8}},
              {math: 'y = f(x + 2)', note: 'translation by $\\begin{pmatrix} -2 \\\\ 0 \\end{pmatrix}$'}]},
          {say: 'Why left? At x equals minus two, the new graph gives f of zero. Inside the bracket, things work backwards.',
            do: [{math: 'x = -2: \\quad f(-2 + 2) = f(0) = 2'}, {highlight: 'P1'}]},
          {say: 'So not two to the right, despite the plus sign: plus two inside means left.',
            do: [{math: 'f(x + 2): \\text{ right } 2', id: 'w', note: 'wrong: inside works backwards'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Stretches and reflections',
        layout: 'split',
        figure: {view: [-4.5, 4.5, -5, 5], ...AXES},
        beats: [
          {say: 'Multiply outside: y equals two f of x doubles every output. That is a stretch parallel to the y axis, factor two.',
            do: [{title: 'Stretches and reflections'},
              {draw: [REF(), cubic({a: 2}, {color: 'orange'}), {point: [0, 4], color: 'orange'}, {point: [2, -4], color: 'orange'}]},
              {math: 'y = 2f(x)', note: 'stretch parallel to the $y$-axis, factor $2$'}]},
          {say: 'Multiply inside: y equals f of two x squashes the graph sideways. A stretch parallel to the x axis, factor one half.',
            do: [{clear: 'figure'}, {draw: [REF(), cubic({b: 2}, {color: 'orange'}), {point: [0, 2], color: 'orange'}, {point: [1, -2], color: 'orange'}]},
              {math: 'y = f(2x)', note: 'stretch parallel to the $x$-axis, factor $\\frac{1}{2}$'}]},
          {say: 'A minus sign outside, minus f of x, flips every output: a reflection in the x axis.',
            do: [{clear: 'all'}, {draw: [REF(), cubic({a: -1}, {color: 'orange'}), {point: [0, -2], color: 'orange'}, {point: [2, 2], color: 'orange'}]},
              {math: 'y = -f(x)', note: 'reflection in the $x$-axis'}]},
          {say: 'A minus sign inside, f of minus x, is a reflection in the y axis.',
            do: [{clear: 'figure'}, {draw: [REF(), cubic({b: -1}, {color: 'orange'}), {point: [0, 2], color: 'orange'}, {point: [-2, -2], color: 'orange'}]},
              {math: 'y = f(-x)', note: 'reflection in the $y$-axis'}]},
          {say: 'Combine them step by step. Two f of x plus one: one to the left, then a stretch, factor two.',
            do: [{clear: 'all'}, {draw: [REF(), cubic({a: 2, c: 1}, {color: 'orange'}), {point: [-1, 4], color: 'orange'}, {point: [1, -4], color: 'orange'}]},
              {math: 'y = 2f(x + 1)', note: 'left $1$, then stretch, factor $2$'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: [-1, 7, -1, 7], equal: true, ...AXES},
        beats: [
          {say: 'To recap. Sketch the graph over the domain to find the range. And in f g of x, g acts first.',
            do: [{title: 'Recap'},
              {list: ['Range: sketch the graph over the domain', '$fg(x) = f(g(x))$: do $g$ first', '$f^{-1}$: make $x$ the subject, then swap', 'Outside acts on $y$; inside works backwards on $x$']},
              {draw: [{fn: 'x^2-4x+5', domain: [2, 7], color: 'blue', label: '$y = f(x)$'}, {line: [[0, 0], [1, 1]], color: 'muted', dashed: true, label: '$y = x$', labelAt: 0.92}]}]},
          {say: 'An inverse needs a one-one function: make x the subject, then swap. Its graph is the reflection in y equals x.',
            do: [{draw: [{fn: '2+sqrt(x-1)', domain: [1, 7], color: 'orange', label: '$y = f^{-1}(x)$', labelAt: 5.6, anchor: 'se'}, {point: [3, 2], color: 'blue'}, {point: [2, 3], color: 'orange'}, {seg: [[3, 2], [2, 3]], color: 'muted', dashed: true}]}]},
          {say: 'Outside the f acts on y; inside acts on x, backwards. Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
