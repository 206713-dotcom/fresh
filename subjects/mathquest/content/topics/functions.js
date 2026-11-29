// Functions, inverses and composition (0580 E2.13, 0607 E3.3): function notation f(x), evaluating and solving
// f(x) = k, mapping diagrams, domain and range of simple functions, inverse functions f⁻¹(x) (function machines
// and rearranging), composite functions fg(x) = f(g(x)). As the syllabus says, domains and ranges of composite
// functions are not needed; restricted domains for inverses and finding ranges in depth belong to `function-range`
// (0606). The graph of f⁻¹ as a reflection in y = x appears only as a picture of what an inverse does.
import {tex, plain, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A number ready to be substituted: −3 → (−3), 4 → 4. */
const par = n => (n < 0 ? `(${tex.num(n)})` : tex.num(n));
/** A signed term with spaces, for joining: 5 → '+ 5', −5 → '- 5'. */
const sgn = n => (n < 0 ? `- ${tex.num(-n)}` : `+ ${tex.num(n)}`);
/** a × k as written when substituting: 3 × 4, 3(−2), −(−2), (−2). */
const times = (a, k) => (a === 1 ? par(k) : a === -1 ? `-${par(k)}` : k < 0 ? `${tex.num(a)}(${tex.num(k)})` : `${tex.num(a)} \\times ${tex.num(k)}`);
/** k² as written when substituting: 3^2, (−3)^2. */
const sq = k => (k < 0 ? `(${tex.num(k)})^2` : `${tex.num(k)}^2`);
/** ax + b in TeX (in the letter v). */
const lin = (a, b, v = 'x') => tex.poly([a, b], v);
const FN = ['f', 'g', 'h'];

// Function machines, drawn top to bottom in a near-square split panel. Two boxes per machine; columns at cx.
const MV = [-3.8, 3.8, 0.25, 8.35];
const BOXY = [5.25, 3.05];   // bottom edge of the first and second box (each 1.2 tall)
const box = (id, cx, slot, text, color) => ({rect: [[cx - 1.1, BOXY[slot]], 2.2, 1.2], id, color, fill: true, label: text});
/** The three arrows of a machine column: downwards (input at the top) or upwards (input at the bottom). */
const arrows = (p, cx, upward = false) => [[7.3, 6.5], [5.2, 4.3], [3.0, 2.15]].map(([y1, y2], i) =>
  ({seg: upward ? [[cx, y2], [cx, y1]] : [[cx, y1], [cx, y2]], id: `${p}a${i + 1}`, arrow: true, color: 'muted'}));
/** A value on a machine column: at the top, between the boxes (to one side), or at the bottom. */
const val = (id, cx, where, text, color = 'yellow', side = 'e') => (where === 'mid'
  ? {label: [cx + (side === 'e' ? 0.22 : -0.22), 4.75], text, id, color, anchor: side}
  : {label: [cx, where === 'top' ? 7.75 : 1.7], text, id, color});
/** f(x) = 3x − 2 as a machine at cx, with 4 → 12 → 10 written on it. */
const fMachine = (p, cx, withValues = true) => [...arrows(p, cx), box(`${p}b1`, cx, 0, '$\\times 3$', 'blue'), box(`${p}b2`, cx, 1, '$-2$', 'blue'),
  ...(withValues ? [val(`${p}v1`, cx, 'top', '$4$'), val(`${p}v2`, cx, 'mid', '$12$', 'yellow', cx < 0 ? 'w' : 'e'), val(`${p}v3`, cx, 'bot', '$10$')] : [])];
/** The inverse machine at cx, running upwards: 10 → 12 → 4. */
const invMachine = (p, cx) => [...arrows(p, cx, true), box(`${p}b2`, cx, 1, '$+2$', 'pink'), box(`${p}b1`, cx, 0, '$\\div 3$', 'pink')];
const invValues = (p, cx) => [val(`${p}v3`, cx, 'bot', '$10$', 'pink'), val(`${p}v2`, cx, 'mid', '$12$', 'pink'), val(`${p}v1`, cx, 'top', '$4$', 'pink')];

// Mapping diagram: inputs in the left oval, outputs in the right one, one arrow per input.
const MAPV = [-0.4, 8.4, -0.75, 5.95];
function mapping(xs, ys, heads = ['$x$', '$f(x)$']) {
  const top = 2.6 + (xs.length - 1) / 2;
  const items = [
    {param: ['1.6+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], id: 'ovL', color: 'muted'},
    {param: ['6.4+1.15cos(t)', '2.6+2.35sin(t)'], t: [0, 6.2832], id: 'ovR', color: 'muted'},
    {label: [1.6, 5.45], text: heads[0]}, {label: [6.4, 5.45], text: heads[1]}];
  xs.forEach((x, i) => {
    const y = top - i;
    items.push({label: [1.6, y], text: `$${x}$`}, {seg: [[2.2, y], [5.8, y]], arrow: true, color: 'blue', id: `ar${i + 1}`}, {label: [6.4, y], text: `$${ys[i]}$`});
  });
  return items;
}

export default {
  id: 'functions',
  title: 'Functions, inverses and composition',
  unit: 'algebra',
  tier: 'extended',
  requires: ['linear-equations', 'graphs'],
  syllabus: {'0580': ['E2.13'], '0607': ['E3.3']},
  summary: 'Use function notation, find domains and ranges of simple functions, undo a function with its inverse and chain functions together in the right order.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Any rule that turns an input into an output is a function: converting Celsius to Fahrenheit, working out a taxi fare, a formula in a spreadsheet. Being able to run a rule backwards (its inverse) and to chain rules together (a composite) is the start of the work on graphs, logarithms and calculus.',
    sections: [
      {
        title: 'Function notation',
        body: [
          'A **function** is a rule that gives exactly one output for each input. $f(x) = 3x - 2$ says: the function called $f$ takes an input $x$, multiplies it by $3$, then subtracts $2$. You can picture it as a machine.',
          '$f(4)$ means "the output when the input is $4$": $f(4) = 3 \\times 4 - 2 = 10$. Replace every $x$ with the input, in brackets if it is negative: $f(-1) = 3(-1) - 2 = -5$.',
          '$f(x) = 13$ works the other way round: the output is known, so solve $3x - 2 = 13$ to find the input, $x = 5$.'
        ],
        tip: '$f(4)$ does not mean $f \\times 4$. The bracket holds the input.'
      },
      {
        title: 'Domain and range',
        body: [
          'The **domain** is the set of inputs a function can take; the **range** is the set of outputs it gives. A mapping diagram shows the two sets joined by arrows, with exactly one arrow leaving each input.',
          'Some inputs must be left out. $g(x) = \\dfrac{6}{x - 3}$ has no value at $x = 3$, because you cannot divide by zero, so its domain is $x \\neq 3$.',
          'The range depends on the rule. $x^2$ is never negative, so $h(x) = x^2 + 3$ never gives an output below $3$: its range is $h(x) \\ge 3$.'
        ],
        tip: 'Domain is about the inputs, $x$. Range is about the outputs, $f(x)$.'
      },
      {
        title: 'Inverse functions',
        body: [
          'The **inverse function** $f^{-1}$ undoes $f$: if $f(4) = 10$, then $f^{-1}(10) = 4$. To undo a machine, undo its steps in reverse order. $f$ multiplies by $3$ and then subtracts $2$, so $f^{-1}$ adds $2$ and then divides by $3$.',
          'With algebra: write $y = f(x)$, rearrange to make $x$ the subject, then write the result with $x$ as the input. From $y = 3x - 2$: $y + 2 = 3x$, so $x = \\dfrac{y + 2}{3}$ and $f^{-1}(x) = \\dfrac{x + 2}{3}$.',
          'On a graph, $y = f^{-1}(x)$ is the reflection of $y = f(x)$ in the line $y = x$, because the inverse swaps every input with its output.'
        ],
        formula: 'f^{-1}\\big(f(x)\\big) = x',
        tip: 'The $-1$ is not a power: $f^{-1}(x)$ is not $\\dfrac{1}{f(x)}$. Check an inverse by putting an output of $f$ into it: you should get the input back.'
      },
      {
        title: 'Composite functions',
        body: [
          'A **composite function** applies one function and then another. $fg(x)$ means $f\\big(g(x)\\big)$: the function next to the $x$ acts first, so $g$ goes first and $f$ second.',
          'With $f(x) = 3x - 2$ and $g(x) = x^2$: $fg(3) = f(9) = 25$, but $gf(3) = g(7) = 49$. The order matters.',
          'To find $fg(x)$ as an expression, replace the $x$ in $f$ with the whole of $g(x)$: $fg(x) = 3x^2 - 2$, while $gf(x) = (3x - 2)^2$.'
        ],
        formula: 'fg(x) = f\\big(g(x)\\big)',
        tip: '$fg(x)$ is not $f(x) \\times g(x)$. Work from the inside out, like brackets.'
      }
    ],
    keyFacts: [
      {label: 'Composite function: $g$ acts first', tex: 'fg(x) = f\\big(g(x)\\big)'},
      {label: 'An inverse undoes the function', tex: 'f^{-1}\\big(f(x)\\big) = x'},
      {label: 'Finding $f^{-1}(x)$', tex: 'y = f(x) \\quad\\to\\quad \\text{make } x \\text{ the subject} \\quad\\to\\quad \\text{replace } y \\text{ with } x'},
      {label: 'The inverse is not the reciprocal', tex: 'f^{-1}(x) \\neq \\dfrac{1}{f(x)}'},
      {label: 'Graphs of $f$ and $f^{-1}$ are reflections in the line', tex: 'y = x'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Using function notation',
      level: 1,
      question: '$f(x) = 5 - 2x$. Find $f(-3)$, and find the value of $x$ for which $f(x) = -7$.',
      steps: [
        {text: 'The input is $-3$, so replace the $x$ with $(-3)$. The bracket stops the minus sign getting lost.', tex: 'f(-3) = 5 - 2(-3)'},
        {text: 'A negative times a negative is positive, so $-2(-3) = +6$.', tex: '= 5 + 6 = 11'},
        {text: 'Now the output is given and the input is unknown, so write an equation and solve it.', tex: '5 - 2x = -7'},
        {text: 'Subtract $5$ from both sides, then divide by $-2$.', tex: '-2x = -12 \\quad\\Rightarrow\\quad x = 6'},
        {text: 'Check by putting the answer back in: $f(6) = 5 - 12 = -7$ $\\checkmark$'}
      ],
      answer: '$f(-3) = 11$ and $x = 6$'
    },
    {
      title: 'Finding an inverse function',
      level: 2,
      question: '$f(x) = \\dfrac{2x - 1}{5}$. Find $f^{-1}(x)$.',
      steps: [
        {text: 'As a machine, $f$ multiplies by $2$, subtracts $1$, then divides by $5$. The inverse must undo these in reverse order: multiply by $5$, add $1$, divide by $2$.'},
        {text: 'With algebra, start by writing $y = f(x)$.', tex: 'y = \\dfrac{2x - 1}{5}'},
        {text: 'Multiply both sides by $5$ to clear the fraction. This undoes the last step of $f$ first.', tex: '5y = 2x - 1'},
        {text: 'Add $1$, then divide by $2$, to make $x$ the subject.', tex: '5y + 1 = 2x \\quad\\Rightarrow\\quad x = \\dfrac{5y + 1}{2}'},
        {text: 'The inverse is a function of $x$, so write it with $x$ as the input.', tex: 'f^{-1}(x) = \\dfrac{5x + 1}{2}'},
        {text: 'Check: $f(3) = \\frac{6 - 1}{5} = 1$ and $f^{-1}(1) = \\frac{5 + 1}{2} = 3$. The inverse takes $1$ back to $3$ $\\checkmark$'}
      ],
      answer: '$f^{-1}(x) = \\dfrac{5x + 1}{2}$'
    },
    {
      title: 'Exam-style: a composite and an inverse',
      level: 3,
      question: '$f(x) = \\dfrac{4}{x + 1}$, $x \\neq -1$, and $g(x) = \\dfrac{x + 3}{2}$. (a) Find $fg(x)$. Give your answer as a fraction in its simplest form. (b) Find $f^{-1}(x)$.',
      steps: [
        {text: '$fg(x) = f\\big(g(x)\\big)$, so $g$ acts first: replace the $x$ in $f$ with the whole of $g(x)$.', tex: 'fg(x) = \\dfrac{4}{\\frac{x + 3}{2} + 1}'},
        {text: 'Write the denominator as one fraction, using $1 = \\frac{2}{2}$.', tex: '= \\dfrac{4}{\\frac{x + 5}{2}}'},
        {text: 'Dividing by a fraction is the same as multiplying by its reciprocal.', tex: '= 4 \\times \\dfrac{2}{x + 5} = \\dfrac{8}{x + 5}'},
        {text: 'For (b), write $y = f(x)$ and multiply both sides by $(x + 1)$ to bring $x$ out of the denominator.', tex: 'y(x + 1) = 4'},
        {text: 'Divide by $y$, then subtract $1$, to make $x$ the subject. Then write the result with $x$ as the input.', tex: 'x + 1 = \\dfrac{4}{y} \\quad\\Rightarrow\\quad f^{-1}(x) = \\dfrac{4}{x} - 1'},
        {text: 'Check (a) with $x = 1$: $g(1) = 2$ and $f(2) = \\frac{4}{3}$, and the answer gives $\\frac{8}{1 + 5} = \\frac{4}{3}$ $\\checkmark$'}
      ],
      answer: '(a) $fg(x) = \\dfrac{8}{x + 5}$ (b) $f^{-1}(x) = \\dfrac{4}{x} - 1$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Treating $f^{-1}$ as a reciprocal: for $f(x) = 3x - 2$, writing $f^{-1}(x) = \\dfrac{1}{3x - 2}$.',
      right: 'Undo the steps: $f^{-1}(x) = \\dfrac{x + 2}{3}$.',
      why: 'Here $-1$ means "undo", not "to the power $-1$". Test it: $f(4) = 10$, so $f^{-1}(10)$ must be $4$. $\\frac{10 + 2}{3} = 4$, but $\\frac{1}{3 \\times 10 - 2} = \\frac{1}{28}$.'
    },
    {
      wrong: 'Undoing the steps in the same order: for $f(x) = 2x + 5$, writing $f^{-1}(x) = \\dfrac{x}{2} - 5$.',
      right: 'Undo the last step first: subtract $5$, then divide by $2$, so $f^{-1}(x) = \\dfrac{x - 5}{2}$.',
      why: 'Like taking off socks and shoes, the last thing done is the first thing undone. Test it: $f(3) = 11$, but $\\frac{11}{2} - 5 = \\frac{1}{2}$, not $3$.'
    },
    {
      wrong: 'Doing $f$ first in $fg(x)$: for $f(x) = x + 3$ and $g(x) = x^2$, writing $fg(x) = (x + 3)^2$.',
      right: '$fg(x) = f\\big(g(x)\\big) = f(x^2) = x^2 + 3$. The answer $(x + 3)^2$ is $gf(x)$.',
      why: 'The function next to the $x$ acts first, like the inside of a bracket. Test with $x = 1$: $g(1) = 1$ and $f(1) = 4$, but $(1 + 3)^2 = 16$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: '$f(x) = 3x - 5$. Find $f(4)$.',
      answer: {type: 'number', value: 7},
      hint: 'Replace $x$ with $4$: multiply by $3$, then subtract $5$.',
      solution: ['$f(4) = 3 \\times 4 - 5$', '$= 12 - 5 = 7$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: '$h(x) = 2x^2 + 3$. Find $h(-2)$.',
      answer: {type: 'number', value: 11},
      hint: 'Put $-2$ in brackets. Square it first (a negative number squared is positive), then multiply by $2$.',
      solution: ['$h(-2) = 2(-2)^2 + 3$', '$= 2 \\times 4 + 3 = 11$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'The mapping diagram shows the function $f(x) = 4x - 3$ for the inputs $1$, $2$, $3$ and $5$. Find the value of $a$.',
      figure: {view: [-0.4, 8.4, -0.1, 5.95], equal: true, items: mapping([1, 2, 3, 5], [1, 5, 9, 'a'])},
      answer: {type: 'number', value: 17},
      hint: 'The arrow from $5$ points to $a$, so $a$ is the output when the input is $5$.',
      solution: ['$a = f(5) = 4 \\times 5 - 3$', '$= 20 - 3 = 17$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: '$f(x) = 5x + 8$. Solve $f(x) = 23$.',
      answer: {type: 'number', value: 3},
      hint: 'The output is $23$. Write $5x + 8 = 23$ and solve for $x$.',
      solution: ['$5x + 8 = 23$', '$5x = 15$', '$x = 3$', 'Check: $f(3) = 15 + 8 = 23$ $\\checkmark$']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: '$g(x) = \\dfrac{3(x + 4)}{5}$. Find $g(11)$.',
      answer: {type: 'number', value: 9},
      hint: 'Work out the bracket first, then multiply by $3$ and divide by $5$.',
      solution: ['$g(11) = \\dfrac{3(11 + 4)}{5} = \\dfrac{3 \\times 15}{5}$', '$= \\dfrac{45}{5} = 9$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: '$f(x) = 5x + 2$. Find $f^{-1}(x)$.',
      answer: {type: 'expr', value: '(x-2)/5', vars: ['x']},
      hint: 'Write $y = 5x + 2$ and make $x$ the subject. Undo the $+\\,2$ first.',
      solution: ['$y = 5x + 2$', '$y - 2 = 5x$', '$x = \\dfrac{y - 2}{5}$', '$f^{-1}(x) = \\dfrac{x - 2}{5}$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: '$f(x) = 2x + 1$ and $g(x) = x - 4$. Find $gf(3)$.',
      answer: {type: 'mcq', choices: ['$3$', '$-1$', '$7$', '$-7$'], correct: 0,
        why: {1: 'That is $fg(3)$: you used $g$ first. In $gf(3)$ the $f$ is next to the $3$, so $f$ acts first.',
          2: '$f(3) = 7$ is only the first step. Now put $7$ into $g$.',
          3: '$gf(3)$ means $g\\big(f(3)\\big)$, one function after the other, not $f(3) \\times g(3)$.'}},
      hint: 'Work out $f(3)$ first, then put your answer into $g$.',
      solution: ['$f(3) = 2 \\times 3 + 1 = 7$', '$gf(3) = g(7) = 7 - 4 = 3$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: '$f(x) = 4x - 1$ and $g(x) = 2x + 3$. Find $fg(x)$, giving your answer in its simplest form.',
      answer: {type: 'expr', value: '8x+11', vars: ['x']},
      hint: 'Replace the $x$ in $f(x)$ with the whole of $g(x)$, in brackets.',
      solution: ['$fg(x) = f(2x + 3) = 4(2x + 3) - 1$', '$= 8x + 12 - 1$', '$= 8x + 11$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: '$f(x) = x + 3$ and $g(x) = x^2$. Find $gf(x)$.',
      answer: {type: 'expr', value: '(x+3)^2', vars: ['x']},
      hint: 'In $gf(x)$, $f$ acts first. Then $g$ squares whatever $f$ gives.',
      solution: ['$gf(x) = g\\big(f(x)\\big) = g(x + 3)$', '$= (x + 3)^2$', 'Expanded, this is $x^2 + 6x + 9$. Either form is correct.']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: '$f(x) = 4x + 7$. Which of these is $f^{-1}(x)$?',
      answer: {type: 'mcq', choices: ['$\\dfrac{x - 7}{4}$', '$\\dfrac{x}{4} - 7$', '$\\dfrac{x + 7}{4}$', '$\\dfrac{1}{4x + 7}$'], correct: 0,
        why: {1: 'You undid the steps in the same order as $f$. Undo the last step ($+\\,7$) first. Test: $f(1) = 11$, but $\\frac{11}{4} - 7$ is not $1$.',
          2: 'To undo adding $7$ you must subtract $7$.',
          3: '$f^{-1}$ is the inverse function (it undoes $f$), not the reciprocal $\\frac{1}{f(x)}$.'}},
      hint: 'Write $y = 4x + 7$ and rearrange to make $x$ the subject.',
      solution: ['$y = 4x + 7$', '$y - 7 = 4x$, so $x = \\dfrac{y - 7}{4}$', '$f^{-1}(x) = \\dfrac{x - 7}{4}$', 'Check: $f(1) = 11$ and $\\frac{11 - 7}{4} = 1$ $\\checkmark$']
    },
    {
      id: 'q11', level: 2, calc: false,
      prompt: 'The domain of $f(x) = x^2 + 3$ is all real numbers. Which statement describes the range of $f$?',
      answer: {type: 'mcq', choices: ['$f(x) \\ge 3$', '$f(x) \\ge 0$', 'All real numbers', '$x \\ge 3$'], correct: 0,
        why: {1: '$x^2 \\ge 0$, but then you add $3$, so the smallest output is $3$.',
          2: 'All real numbers is the domain (the inputs). The outputs can never be below $3$.',
          3: 'The range is about the outputs, $f(x)$, not the inputs. Any $x$ is allowed here.'}},
      hint: 'The range is the set of outputs. What is the smallest value $x^2$ can take?',
      solution: ['$x^2$ is never negative, so $x^2 \\ge 0$.', 'Adding $3$: $x^2 + 3 \\ge 3$. The smallest output is $f(0) = 3$.', 'So the range is $f(x) \\ge 3$.']
    },
    {
      id: 'q12', level: 2, calc: false,
      prompt: 'The function $f(x) = \\dfrac{6}{x - 3}$ is defined for every value of $x$ except one. Which value of $x$ must be left out of the domain?',
      answer: {type: 'number', value: 3},
      hint: 'You cannot divide by zero. Which $x$ makes the bottom of the fraction zero?',
      solution: ['The denominator $x - 3$ is zero when $x = 3$.', '$\\dfrac{6}{0}$ has no value, so $x = 3$ is left out: the domain is $x \\neq 3$.']
    },
    {
      id: 'q13', level: 2, calc: false,
      prompt: '$f(x) = 2x - 5$. Find $f^{-1}(7)$.',
      answer: {type: 'number', value: 6},
      hint: '$f^{-1}(7)$ is the input that $f$ turns into $7$. Find $f^{-1}(x)$ first, or solve $f(x) = 7$.',
      solution: ['$f^{-1}(x) = \\dfrac{x + 5}{2}$', '$f^{-1}(7) = \\dfrac{7 + 5}{2} = 6$', 'Check: $f(6) = 12 - 5 = 7$ $\\checkmark$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: '$f(x) = \\dfrac{3}{x + 2}$, $x \\neq -2$, and $g(x) = \\dfrac{3x + 5}{2}$. Find $fg(x)$. Give your answer as a fraction in its simplest form.',
      answer: {type: 'expr', value: '2/(x+3)', vars: ['x']},
      hint: 'Replace the $x$ in $f$ with the whole of $g(x)$. Then write the denominator as a single fraction.',
      solution: ['$fg(x) = \\dfrac{3}{\\frac{3x + 5}{2} + 2}$', '$= \\dfrac{3}{\\frac{3x + 5 + 4}{2}} = \\dfrac{3}{\\frac{3x + 9}{2}}$', '$= 3 \\times \\dfrac{2}{3x + 9} = \\dfrac{6}{3(x + 3)}$', '$= \\dfrac{2}{x + 3}$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: '$f(x) = 2x - 3$ and $g(x) = x^2 + 1$. Solve the equation $fg(x) = 17$.',
      answer: {type: 'set', values: [3, -3]},
      hint: 'Find $fg(x)$ first: $g$ acts first, so put $x^2 + 1$ into $f$.',
      solution: ['$fg(x) = 2(x^2 + 1) - 3 = 2x^2 - 1$', '$2x^2 - 1 = 17$, so $2x^2 = 18$', '$x^2 = 9$, so $x = 3$ or $x = -3$']
    },
    {
      id: 'q16', level: 3, calc: false,
      prompt: '$f(x) = \\dfrac{6}{x - 1}$, $x \\neq 1$. Find $f^{-1}(x)$.',
      answer: {type: 'expr', value: '6/x+1', vars: ['x']},
      hint: 'Write $y = \\dfrac{6}{x - 1}$. Multiply both sides by $(x - 1)$ first, then make $x$ the subject.',
      solution: ['$y = \\dfrac{6}{x - 1}$, so $y(x - 1) = 6$', '$x - 1 = \\dfrac{6}{y}$', '$x = \\dfrac{6}{y} + 1$', '$f^{-1}(x) = \\dfrac{6}{x} + 1$ (or $\\dfrac{6 + x}{x}$)']
    },
    {
      id: 'q17', level: 3, calc: false,
      prompt: 'The function $f(x) = 1.8x + 32$ converts a temperature of $x$ degrees Celsius into degrees Fahrenheit. By finding $f^{-1}(x)$, or otherwise, convert $113$ degrees Fahrenheit into degrees Celsius.',
      answer: {type: 'number', value: 45, unit: '°C'},
      hint: 'The inverse undoes $f$: subtract $32$ first, then divide by $1.8$.',
      solution: ['$f^{-1}(x) = \\dfrac{x - 32}{1.8}$', '$f^{-1}(113) = \\dfrac{113 - 32}{1.8} = \\dfrac{81}{1.8}$', '$= \\dfrac{810}{18} = 45$ degrees Celsius', 'Check: $1.8 \\times 45 + 32 = 81 + 32 = 113$ $\\checkmark$']
    },
    {
      id: 'q18', level: 3, calc: false,
      prompt: '$f(x) = 2x + 3$. Solve $ff(x) = 1$.',
      answer: {type: 'number', value: -2},
      hint: '$ff(x)$ means $f\\big(f(x)\\big)$: put the whole of $2x + 3$ into $f$.',
      solution: ['$ff(x) = f(2x + 3) = 2(2x + 3) + 3$', '$= 4x + 9$', '$4x + 9 = 1$, so $4x = -8$', '$x = -2$. Check: $f(-2) = -1$ and $f(-1) = 1$ $\\checkmark$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Evaluate f(k) for a linear, quadratic or fractional rule
      id: 'g-evaluate', level: 1,
      make(r) {
        const F = r.pick(FN), kind = r.pick(['lin', 'lin', 'sq', 'frac']), ask = r.pick(['Find', 'Work out', 'Find the value of']);
        let rule, k, value, solution, hint;
        if (kind === 'lin') {
          const a = r.nonzero(-5, 6), b = r.nonzero(-9, 9);
          k = r.nonzero(-4, 6);
          const flip = a < 0 && b > 0 && r.chance(0.5);   // write 7 − 2x as well as −2x + 7
          rule = flip ? `${tex.num(b)} - ${-a === 1 ? '' : -a}x` : lin(a, b);
          value = a * k + b;
          const sub = flip ? `${tex.num(b)} - ${times(-a, k)}` : `${times(a, k)} ${sgn(b)}`;
          const prod = flip ? `${tex.num(b)} ${sgn(a * k)}` : `${tex.num(a * k)} ${sgn(b)}`;
          solution = Math.abs(a) === 1 && !flip ? [`$${F}(${tex.num(k)}) = ${sub} = ${tex.num(value)}$`]
            : [`$${F}(${tex.num(k)}) = ${sub}$`, `$= ${prod} = ${tex.num(value)}$`];
          hint = `Replace $x$ with $${par(k)}$ and work it out.`;
        } else if (kind === 'sq') {
          const a = r.pick([1, 1, 2, 3, -1]), c = r.nonzero(-9, 9);
          k = r.nonzero(-4, 4);
          rule = tex.poly([a, 0, c]);
          value = a * k * k + c;
          const sub = a === 1 ? sq(k) : a === -1 ? `-${sq(k)}` : k < 0 ? `${a}${sq(k)}` : `${a} \\times ${sq(k)}`;
          const prod = Math.abs(a) === 1 ? tex.num(a * k * k) : `${a} \\times ${k * k}`;
          solution = [`$${F}(${tex.num(k)}) = ${sub} ${sgn(c)}$`, `$= ${prod} ${sgn(c)} = ${tex.num(value)}$`];
          hint = k < 0 ? `Replace $x$ with $${par(k)}$, in brackets. A negative number squared is positive.` : `Replace $x$ with $${tex.num(k)}$. Square it before doing anything else.`;
        } else {
          const q = r.pick([2, 3, 4, 5]), p = r.nonzero(-6, 9);
          let m = r.int(-3, 6);
          if (q * m - p === 0) m++;
          k = q * m - p;
          rule = `\\dfrac{${lin(1, p)}}{${q}}`;
          value = m;
          solution = [`$${F}(${tex.num(k)}) = \\dfrac{${tex.num(k)} ${sgn(p)}}{${q}}$`, `$= \\dfrac{${tex.num(k + p)}}{${q}} = ${tex.num(m)}$`];
          hint = 'Work out the top of the fraction first, then divide.';
        }
        return {
          level: 1, calc: false,
          prompt: `$${F}(x) = ${rule}$. ${ask} $${F}(${tex.num(k)})$.`,
          answer: {type: 'number', value},
          hint, solution
        };
      }
    },
    {
      // Solve f(x) = k for a linear f (find the input from the output)
      id: 'g-solve-fx', level: 1,
      make(r) {
        const F = r.pick(FN), a = r.pick([2, 3, 4, 5, 6, -2, -3]), b = r.nonzero(-10, 10), x0 = r.nonzero(-5, 8);
        const k = a * x0 + b, style = r.pick(['solve', 'find', 'input', 'given']);
        const v = style === 'given' ? 'a' : 'x';
        const flip = a < 0 && b > 0 && r.chance(0.5);
        const ruleOf = w => (flip ? `${tex.num(b)} - ${-a === 1 ? '' : -a}${w}` : lin(a, b, w));
        const rule = ruleOf('x'), K = tex.num(k);
        const prompt = {
          solve: `$${F}(x) = ${rule}$. Solve $${F}(x) = ${K}$.`,
          find: `$${F}(x) = ${rule}$. Find the value of $x$ for which $${F}(x) = ${K}$.`,
          input: `The function $${F}$ is given by $${F}(x) = ${rule}$. Which input gives an output of $${K}$?`,
          given: `$${F}(x) = ${rule}$ and $${F}(a) = ${K}$. Find the value of $a$.`
        }[style];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: x0},
          hint: `The output is $${K}$. Write $${ruleOf(v)} = ${K}$ and solve it.`,
          solution: [`$${ruleOf(v)} = ${K}$`, `$${tex.coef(a, v, true)} = ${K} ${sgn(-b)} = ${tex.num(k - b)}$`,
            `$${v} = \\dfrac{${tex.num(k - b)}}{${tex.num(a)}} = ${tex.num(x0)}$`, `Check: $${F}(${tex.num(x0)}) = ${K}$ $\\checkmark$`]
        };
      }
    },
    {
      // A composite at a number: fg(k), gf(k) or ff(k)
      id: 'g-comp-value', level: 2,
      make(r) {
        const a = r.pick([2, 3, 4, 5, -2, -3]), b = r.nonzero(-7, 7), quad = r.chance(0.5);
        const c = quad ? r.int(-5, 5) : r.pick([2, 3, 4, -2]), d = quad ? 0 : r.nonzero(-6, 6);
        const fn = {f: x => a * x + b, g: x => (quad ? x * x + c : c * x + d)};
        const sub = {f: x => `${times(a, x)} ${sgn(b)}`, g: x => (quad ? (c ? `${sq(x)} ${sgn(c)}` : sq(x)) : `${times(c, x)} ${sgn(d)}`)};
        const order = r.pick(quad ? ['fg', 'gf'] : ['fg', 'gf', 'ff']), outer = order[0], inner = order[1];
        const k = r.int(-3, 4), m = fn[inner](k), value = fn[outer](m);
        const G = quad ? tex.poly([1, 0, c]) : lin(c, d);
        const asked = r.chance(0.3) ? `${outer}\\big(${inner}(${tex.num(k)})\\big)` : `${order}(${tex.num(k)})`;
        return {
          level: 2, calc: false,
          prompt: order === 'ff' ? `$f(x) = ${lin(a, b)}$. Find $${asked}$.` : `$f(x) = ${lin(a, b)}$ and $g(x) = ${G}$. Find $${asked}$.`,
          answer: {type: 'number', value},
          hint: `Work out $${inner}(${tex.num(k)})$ first, then put the answer into $${outer}$.`,
          solution: [`$${inner}(${tex.num(k)}) = ${sub[inner](k)} = ${tex.num(m)}$`,
            `$${order}(${tex.num(k)}) = ${outer}(${tex.num(m)}) = ${sub[outer](m)} = ${tex.num(value)}$`]
        };
      }
    },
    {
      // The inverse of a linear function: f⁻¹(x) as an expression, or f⁻¹(k) as a number
      id: 'g-inverse', level: 2,
      make(r) {
        const F = r.pick(FN), a = r.int(2, 7), form = r.pick(['A', 'A', 'B', 'C', 'D']);
        const b = form === 'D' ? r.int(2, 12) : r.nonzero(-9, 9), mm = r.nonzero(-3, 5);
        let rule, inv, plainInv, steps, k, x0, invAt;
        if (form === 'A') {          // ax + b  →  (x − b)/a
          rule = lin(a, b); inv = `\\dfrac{x ${sgn(-b)}}{${a}}`; plainInv = `(x${b > 0 ? '-' : '+'}${Math.abs(b)})/${a}`;
          steps = [`$y = ${rule}$`, `$y ${sgn(-b)} = ${a}x$`, `$x = \\dfrac{y ${sgn(-b)}}{${a}}$`];
          x0 = mm; k = a * x0 + b; invAt = `\\dfrac{${tex.num(k)} ${sgn(-b)}}{${a}} = \\dfrac{${tex.num(k - b)}}{${a}}`;
        } else if (form === 'B') {   // (x + b)/a  →  ax − b
          rule = `\\dfrac{${lin(1, b)}}{${a}}`; inv = lin(a, -b); plainInv = plain.poly([a, -b]);
          steps = [`$y = ${rule}$`, `$${a}y = ${lin(1, b)}$`, `$x = ${lin(a, -b, 'y')}$`];
          k = mm; x0 = a * k - b; invAt = `${times(a, k)} ${sgn(-b)}`;
        } else if (form === 'C') {   // a(x + b)  →  x/a − b
          rule = `${a}(${lin(1, b)})`; inv = `\\dfrac{x}{${a}} ${sgn(-b)}`; plainInv = `x/${a}${b > 0 ? '-' : '+'}${Math.abs(b)}`;
          steps = [`$y = ${rule}$`, `$\\dfrac{y}{${a}} = ${lin(1, b)}$`, `$x = \\dfrac{y}{${a}} ${sgn(-b)}$`];
          k = a * mm; x0 = mm - b; invAt = `\\dfrac{${tex.num(k)}}{${a}} ${sgn(-b)} = ${tex.num(mm)} ${sgn(-b)}`;
        } else {                     // b − ax  →  (b − x)/a
          rule = `${b} - ${a}x`; inv = `\\dfrac{${b} - x}{${a}}`; plainInv = `(${b}-x)/${a}`;
          steps = [`$y = ${rule}$`, `$${a}x = ${b} - y$`, `$x = \\dfrac{${b} - y}{${a}}$`];
          x0 = mm; k = b - a * mm; invAt = `\\dfrac{${b} - ${par(k)}}{${a}} = \\dfrac{${tex.num(b - k)}}{${a}}`;
        }
        if (r.chance(0.3)) {
          return {
            level: 2, calc: false,
            prompt: `$${F}(x) = ${rule}$. Find $${F}^{-1}(${tex.num(k)})$.`,
            answer: {type: 'number', value: x0},
            hint: `$${F}^{-1}(${tex.num(k)})$ is the input that $${F}$ turns into $${tex.num(k)}$. Find $${F}^{-1}(x)$ first, or solve $${F}(x) = ${tex.num(k)}$.`,
            solution: [`$${F}^{-1}(x) = ${inv}$`, `$${F}^{-1}(${tex.num(k)}) = ${invAt} = ${tex.num(x0)}$`, `Check: $${F}(${tex.num(x0)}) = ${tex.num(k)}$ $\\checkmark$`]
          };
        }
        const prompt = r.pick([`$${F}(x) = ${rule}$. Find $${F}^{-1}(x)$.`,
          `Find an expression for $${F}^{-1}(x)$, where $${F}(x) = ${rule}$.`,
          `The function $${F}$ is defined by $${F}(x) = ${rule}$. Find the inverse function, $${F}^{-1}(x)$.`]);
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'expr', value: plainInv, vars: ['x']},
          hint: `Write $y = ${rule}$ and rearrange to make $x$ the subject. Undo the last step of $${F}$ first.`,
          solution: [...steps, `$${F}^{-1}(x) = ${inv}$`]
        };
      }
    },
    {
      // A composite as an expression: fg(x), gf(x) or ff(x)
      id: 'g-composite-expr', level: 2,
      make(r) {
        const a = r.pick([2, 3, 4, 5, -2, -3]), b = r.nonzero(-7, 7), kind = r.pick(['lin', 'lin', 'quad', 'ff']);
        const F = lin(a, b);
        if (kind === 'ff') {
          return {
            level: 2, calc: false,
            prompt: r.pick([`$f(x) = ${F}$. Find $ff(x)$, giving your answer in its simplest form.`, `$f(x) = ${F}$. Find an expression for $ff(x)$ in its simplest form.`]),
            answer: {type: 'expr', value: plain.poly([a * a, a * b + b]), vars: ['x']},
            hint: '$ff(x)$ means $f\\big(f(x)\\big)$: put the whole of $f(x)$, in brackets, in place of $x$ in $f$.',
            solution: [`$ff(x) = f(${F}) = ${a}(${F}) ${sgn(b)}$`, `$= ${tex.poly([a * a, a * b])} ${sgn(b)}$`, `$= ${tex.poly([a * a, a * b + b])}$`]
          };
        }
        const order = r.pick(['fg', 'gf']);
        let G, value, solution;
        if (kind === 'lin') {
          const c = r.pick([2, 3, 4, -2, -3]), d = r.nonzero(-7, 7);
          G = lin(c, d);
          if (order === 'fg') {
            value = plain.poly([a * c, a * d + b]);
            solution = [`$fg(x) = f(${G}) = ${a}(${G}) ${sgn(b)}$`, `$= ${tex.poly([a * c, a * d])} ${sgn(b)}$`, `$= ${tex.poly([a * c, a * d + b])}$`];
          } else {
            value = plain.poly([a * c, c * b + d]);
            solution = [`$gf(x) = g(${F}) = ${c}(${F}) ${sgn(d)}$`, `$= ${tex.poly([c * a, c * b])} ${sgn(d)}$`, `$= ${tex.poly([c * a, c * b + d])}$`];
          }
        } else {
          const e = r.nonzero(-6, 6);
          G = tex.poly([1, 0, e]);
          if (order === 'fg') {
            value = plain.poly([a, 0, a * e + b]);
            solution = [`$fg(x) = f(${G}) = ${a}(${G}) ${sgn(b)}$`, `$= ${tex.poly([a, 0, a * e])} ${sgn(b)}$`, `$= ${tex.poly([a, 0, a * e + b])}$`];
          } else {
            value = `(${plain.poly([a, b])})^2${e > 0 ? '+' : '-'}${Math.abs(e)}`;
            solution = [`$gf(x) = g(${F}) = (${F})^2 ${sgn(e)}$`, `This is a correct answer. Expanded, it is $${tex.poly([a * a, 2 * a * b, b * b + e])}$.`];
          }
        }
        const simplest = kind === 'lin' ? ', giving your answer in its simplest form' : '';
        return {
          level: 2, calc: false,
          prompt: r.pick([`$f(x) = ${F}$ and $g(x) = ${G}$. Find $${order}(x)$${simplest}.`,
            `$f(x) = ${F}$ and $g(x) = ${G}$. Find an expression for $${order}(x)$${simplest}.`]),
          answer: {type: 'expr', value, vars: ['x']},
          hint: order === 'fg' ? 'In $fg(x)$, $g$ acts first: replace the $x$ in $f(x)$ with the whole of $g(x)$, in brackets.'
            : 'In $gf(x)$, $f$ acts first: replace the $x$ in $g(x)$ with the whole of $f(x)$, in brackets.',
          solution
        };
      }
    },
    {
      // Solve an equation involving a composite: fg(x) = k, gf(x) = k or ff(x) = k
      id: 'g-solve-composite', level: 3,
      make(r) {
        const kind = r.pick(['fg', 'gf', 'ff']);
        if (kind === 'fg') {
          const a = r.int(2, 5), b = r.nonzero(-9, 9), e = r.int(-5, 5), s = r.int(1, 6);
          const C = a * e + b, k = a * (s * s + e) + b, G = tex.poly([1, 0, e]), FG = tex.poly([a, 0, C]);
          return {
            level: 3, calc: false,
            prompt: `$f(x) = ${lin(a, b)}$ and $g(x) = ${G}$. Solve the equation $fg(x) = ${tex.num(k)}$.`,
            answer: {type: 'set', values: [s, -s]},
            hint: 'Find $fg(x)$ first: $g$ acts first, so put $g(x)$ into $f$. Remember that a square root can be positive or negative.',
            solution: [`$fg(x) = ${a}(${G}) ${sgn(b)} = ${FG}$`, C ? `$${FG} = ${tex.num(k)}$, so $${a}x^2 = ${tex.num(k - C)}$` : `$${a}x^2 = ${tex.num(k)}$`,
              `$x^2 = ${s * s}$`, `$x = ${s}$ or $x = -${s}$`]
          };
        }
        if (kind === 'gf') {
          const a = r.pick([1, 2]), b = r.nonzero(-5, 5), e = r.int(-6, 6);
          let x1 = r.int(-3, 5);
          if (a * x1 + b === 0) x1++;
          const t = Math.abs(a * x1 + b), k = t * t + e, F = lin(a, b), G = tex.poly([1, 0, e]);
          const xa = (t - b) / a, xb = (-t - b) / a;
          return {
            level: 3, calc: false,
            prompt: `$f(x) = ${F}$ and $g(x) = ${G}$. Solve the equation $gf(x) = ${tex.num(k)}$.`,
            answer: {type: 'set', values: [xa, xb]},
            hint: 'In $gf(x)$, $f$ acts first. Write $gf(x)$, then remember that a square root can be positive or negative.',
            solution: [`$gf(x) = g(${F}) = (${F})^2${e ? ` ${sgn(e)}` : ''}$`, e ? `$(${F})^2 = ${tex.num(k)} ${sgn(-e)} = ${t * t}$` : `$(${F})^2 = ${tex.num(k)}$`,
              `$${F} = ${t}$ or $${F} = -${t}$`, `$x = ${tex.num(xa)}$ or $x = ${tex.num(xb)}$`]
          };
        }
        const a = r.pick([2, 3, -2, 4]), b = r.nonzero(-6, 6), x0 = r.nonzero(-4, 5);
        const A = a * a, B = a * b + b, k = A * x0 + B, F = lin(a, b);
        return {
          level: 3, calc: false,
          prompt: `$f(x) = ${F}$. Solve the equation $ff(x) = ${tex.num(k)}$.`,
          answer: {type: 'number', value: x0},
          hint: '$ff(x)$ means $f\\big(f(x)\\big)$. Find it as an expression first, then solve.',
          solution: [`$ff(x) = f(${F}) = ${a}(${F}) ${sgn(b)} = ${tex.poly([A, B])}$`, `$${tex.poly([A, B])} = ${tex.num(k)}$, so $${A}x = ${tex.num(k - B)}$`, `$x = ${tex.num(x0)}$`]
        };
      }
    },
    {
      // Inverse of a fractional function: a/(x + b), a/x + b or (ax + b)/c
      id: 'g-inverse-fraction', level: 3,
      make(r) {
        const F = r.pick(FN), form = r.pick(['E', 'F', 'G']), b = r.nonzero(-6, 6);
        let rule, steps, value, hint;
        if (form === 'E') {
          const a = r.int(2, 9), den = lin(1, b);
          rule = `\\dfrac{${a}}{${den}}$, $x \\neq ${-b}`;
          steps = [`$y = \\dfrac{${a}}{${den}}$, so $y(${den}) = ${a}$`, `$${den} = \\dfrac{${a}}{y}$`, `$x = \\dfrac{${a}}{y} ${sgn(-b)}$`, `$${F}^{-1}(x) = \\dfrac{${a}}{x} ${sgn(-b)}$`];
          value = `${a}/x${b > 0 ? '-' : '+'}${Math.abs(b)}`;
          hint = 'Write $y$ for the output, then multiply both sides by the denominator before making $x$ the subject.';
        } else if (form === 'F') {
          const a = r.int(2, 9);
          rule = `\\dfrac{${a}}{x} ${sgn(b)}$, $x \\neq 0`;
          steps = [`$y = \\dfrac{${a}}{x} ${sgn(b)}$`, `$y ${sgn(-b)} = \\dfrac{${a}}{x}$`, `$x(y ${sgn(-b)}) = ${a}$, so $x = \\dfrac{${a}}{y ${sgn(-b)}}$`, `$${F}^{-1}(x) = \\dfrac{${a}}{x ${sgn(-b)}}$`];
          value = `${a}/(x${b > 0 ? '-' : '+'}${Math.abs(b)})`;
          hint = 'Write $y$ for the output. Move the constant term to the other side first, then make $x$ the subject.';
        } else {
          const a = r.int(2, 5);
          let c = r.int(2, 7);
          if (c === a) c++;
          while (gcd(a, c) > 1) c = c === 7 ? 2 : c + 1;   // keep (cx - B)/a already in lowest terms
          if (c === a) c++;
          const B = b + (b > 0 ? 3 : -3);   // −9 … 9, never 0
          rule = `\\dfrac{${lin(a, B)}}{${c}}`;
          steps = [`$y = \\dfrac{${lin(a, B)}}{${c}}$, so $${c}y = ${lin(a, B)}$`, `$${a}x = ${lin(c, -B, 'y')}$`, `$x = \\dfrac{${lin(c, -B, 'y')}}{${a}}$`, `$${F}^{-1}(x) = \\dfrac{${lin(c, -B)}}{${a}}$`];
          value = `(${plain.poly([c, -B])})/${a}`;
          hint = 'Write $y$ for the output and multiply both sides by the denominator. Then make $x$ the subject.';
        }
        return {
          level: 3, calc: false,
          prompt: r.pick([`$${F}(x) = ${rule}$. Find $${F}^{-1}(x)$.`, `$${F}(x) = ${rule}$. Find an expression for $${F}^{-1}(x)$.`]),
          answer: {type: 'expr', value, vars: ['x']},
          hint, solution: steps
        };
      }
    },
    {
      // A composite of fractional functions as a single fraction in its simplest form
      id: 'g-composite-fraction', level: 3,
      make(r) {
        const p = r.int(2, 6), q = r.nonzero(-4, 4), m = r.int(2, 5);
        const F = `\\dfrac{${p}}{${lin(1, q)}}`;
        let d = r.nonzero(-6, 9);
        if (r.chance(0.6)) {
          if (d + m * q === 0) d = d > 0 ? d + 1 : d - 1;
          const D = d + m * q, G = `\\dfrac{${lin(1, d)}}{${m}}`;
          return {
            level: 3, calc: false,
            prompt: `$f(x) = ${F}$, $x \\neq ${-q}$, and $g(x) = ${G}$. Find $fg(x)$. Give your answer as a single fraction in its simplest form.`,
            answer: {type: 'expr', value: `${p * m}/(${plain.poly([1, D])})`, vars: ['x']},
            hint: 'Replace the $x$ in $f$ with the whole of $g(x)$. Then write the denominator as a single fraction.',
            solution: [`$fg(x) = \\dfrac{${p}}{\\frac{${lin(1, d)}}{${m}} ${sgn(q)}}$`,
              `The denominator is $\\dfrac{${lin(1, d)} ${sgn(m * q)}}{${m}} = \\dfrac{${lin(1, D)}}{${m}}$`,
              `$fg(x) = ${p} \\times \\dfrac{${m}}{${lin(1, D)}} = \\dfrac{${p * m}}{${lin(1, D)}}$`]
          };
        }
        while (gcd(gcd(Math.abs(d), Math.abs(d * q + p)), m) > 1) d = d > 0 ? d + 1 : d - 1;
        const N = d * q + p, G = `\\dfrac{${lin(1, d)}}{${m}}`, den = lin(1, q);
        return {
          level: 3, calc: false,
          prompt: `$f(x) = ${F}$, $x \\neq ${-q}$, and $g(x) = ${G}$. Find $gf(x)$. Give your answer as a single fraction in its simplest form.`,
          answer: {type: 'expr', value: `(${plain.poly([d, N])})/(${m}(${plain.poly([1, q])}))`, vars: ['x']},
          hint: 'Replace the $x$ in $g$ with the whole of $f(x)$. Then multiply the top and bottom by the denominator of $f(x)$.',
          solution: [`$gf(x) = \\dfrac{\\frac{${p}}{${den}} ${sgn(d)}}{${m}}$`,
            `Multiply the top and bottom by $(${den})$: $\\dfrac{${p} ${sgn(d)}(${den})}{${m}(${den})}$`,
            `$gf(x) = \\dfrac{${tex.poly([d, N])}}{${m}(${den})}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  // Running example: f(x) = 3x − 2 as a machine (×3 then −2, blue), its inverse (+2 then ÷3, pink), g(x) = x²
  // (green). Values on the machines are yellow; the inverse's values are pink.
  video: {
    scenes: [
      {
        chapter: 'What is a function?',
        layout: 'split',
        figure: {view: MV, equal: true},
        beats: [
          {say: 'A function is a rule that turns each input into exactly one output. Picture it as a machine.',
            do: [{title: 'What is a function?'}, {draw: [...arrows('m', 0), box('mb1', 0, 0, '$\\times 3$', 'blue'), box('mb2', 0, 1, '$-2$', 'blue')]}]},
          {say: 'This machine multiplies by three, then subtracts two. Put in four: that makes twelve, then ten comes out.',
            do: [{draw: val('v1', 0, 'top', '$4$')}, {draw: val('v2', 0, 'mid', '$12$')}, {draw: val('v3', 0, 'bot', '$10$')}, {math: '4 \\to 12 \\to 10', id: 'flow'}]},
          {say: 'Call the machine f. f of four equals ten means: four goes in, ten comes out.',
            do: [{math: 'f(4) = 10', id: 'f4', note: 'input $4$, output $10$'}]},
          {say: 'Now put in any number, x. It becomes three x, then three x minus two.',
            do: [{fade: 'v1'}, {fade: 'v2'}, {fade: 'v3'}, {draw: [val('x1', 0, 'top', '$x$'), val('x2', 0, 'mid', '$3x$'), val('x3', 0, 'bot', '$3x - 2$')]}]},
          {say: 'So f of x equals three x minus two. For f of minus one, use brackets: minus three, minus two, is minus five.',
            do: [{math: 'f(x) = 3x - 2', id: 'fx'}, {box: 'fx'}, {math: 'f(-1) = 3(-1) - 2 = -5', id: 'fm1'}]}
        ]
      },
      {
        chapter: 'Mapping diagrams',
        layout: 'split',
        figure: {view: MAPV, equal: true},
        beats: [
          {say: 'A mapping diagram shows the same function with arrows, from each input to its output.',
            do: [{title: 'Mapping diagrams'}, {math: 'f(x) = 3x - 2', id: 'fx'}, {draw: mapping([1, 2, 3, 4], [1, 4, 7, 10])}]},
          {say: 'The inputs make up the domain. The outputs make up the range.',
            do: [{draw: [{label: [1.6, -0.35], text: 'domain', color: 'blue'}, {label: [6.4, -0.35], text: 'range', color: 'pink'}]},
              {text: '**Domain**: the inputs. **Range**: the outputs.'}]},
          {say: 'Each input has exactly one arrow leaving it. That is what makes this a function.',
            do: [{highlight: 'ar2'}, {text: 'Each input has **exactly one** output.', tone: 'accent'}]},
          {say: 'Some inputs are not allowed. In six over x minus three, x cannot be three: you cannot divide by zero.',
            do: [{math: 'g(x) = \\dfrac{6}{x - 3}', id: 'g', note: '$x \\neq 3$'}]},
          {say: 'Working backwards: which input gives thirteen? Solve three x minus two equals thirteen: x is five.',
            do: [{clear: 'board'}, {math: 'f(x) = 13', id: 'f13'}, {math: '3x - 2 = 13 \\quad\\Rightarrow\\quad x = 5', id: 'x5'}, {box: 'x5'}]}
        ]
      },
      {
        chapter: 'Inverse functions',
        layout: 'split',
        figure: {view: MV, equal: true},
        beats: [
          {say: 'The inverse, f inverse, undoes f. f takes four to ten, so f inverse takes ten back to four.',
            do: [{title: 'Inverse functions'}, {draw: fMachine('f', -1.6)}, {math: 'f(4) = 10 \\qquad f^{-1}(10) = 4', id: 'pair'}]},
          {say: 'To undo it, run the machine backwards. Undo the last step first: add two. Then divide by three.',
            do: [{draw: [...invMachine('i', 1.6), {seg: [[-1.05, 1.7], [1.05, 1.7]], arrow: true, color: 'muted', dashed: true}]},
              {text: 'Undo each step, **in reverse order**.'}]},
          {say: 'Ten add two is twelve, divided by three is four. Back to the input.',
            do: [{draw: invValues('i', 1.6)}, {math: '10 \\to 12 \\to 4', id: 'back'}]},
          {say: 'Start from x: add two, then divide by three. So f inverse of x is x plus two, over three.',
            do: [{math: 'x \\to x + 2 \\to \\dfrac{x + 2}{3}', id: 'xs'}, {math: 'f^{-1}(x) = \\dfrac{x + 2}{3}', id: 'inv'}, {box: 'inv'}]}
        ]
      },
      {
        chapter: 'Inverses by algebra',
        layout: 'board',
        beats: [
          {say: 'For harder functions, use algebra. Write y equals f of x, then rearrange to make x the subject.',
            do: [{title: 'Finding an inverse with algebra'}, {math: 'y = 3x - 2', id: 'l1', note: 'write $y = f(x)$'}]},
          {say: 'Add two to both sides, then divide both sides by three.',
            do: [{math: 'y + 2 = 3x', id: 'l2', note: 'add $2$'}, {math: 'x = \\dfrac{y + 2}{3}', id: 'l3', note: 'divide by $3$'}]},
          {say: 'The inverse takes x as its input, so write it in terms of x.',
            do: [{math: 'f^{-1}(x) = \\dfrac{x + 2}{3}', id: 'l4', note: 'replace $y$ with $x$'}, {box: 'l4'}]},
          {say: 'Check: f inverse of ten is twelve over three, which is four.',
            do: [{math: 'f^{-1}(10) = \\dfrac{10 + 2}{3} = 4', id: 'chk', note: '$\\checkmark$ back to $4$'}]},
          {say: 'A common mistake: the minus one is not a power. f inverse is not one over f.',
            do: [{clear: 'board'}, {math: 'f^{-1}(x) = \\dfrac{1}{3x - 2}', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'Test it with ten. One over twenty eight is nowhere near four.',
            do: [{math: '\\dfrac{1}{3(10) - 2} = \\dfrac{1}{28} \\neq 4', id: 'w2'}, {text: '$f^{-1}$ means **undo** $f$, not one over $f$.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Inverse on a graph',
        layout: 'split',
        figure: {view: [-3, 6, -3, 6], equal: true, axes: true, grid: true, ticks: 1, axisLabels: ['x', 'y']},
        beats: [
          {say: 'On a graph, f and f inverse are mirror images. The mirror is the line y equals x.',
            do: [{title: 'Inverse on a graph'}, {draw: [{fn: 'x', id: 'yx', color: 'muted', dashed: true, label: '$y = x$', labelAt: 5.2},
              {fn: '3x-2', id: 'f', color: 'blue', label: '$y = f(x)$', labelAt: 2.3}, {fn: '(x+2)/3', id: 'fi', color: 'pink', label: '$y = f^{-1}(x)$', labelAt: 5.5}]}]},
          {say: 'f takes two to four, so two, four is on f. f inverse takes four back to two: the point four, two.',
            do: [{draw: [{point: [2, 4], id: 'P', color: 'yellow', label: '$(2, 4)$', anchor: 'w'}, {point: [4, 2], id: 'Q', color: 'yellow', label: '$(4, 2)$', anchor: 'se'}]},
              {math: 'f(2) = 4 \\qquad f^{-1}(4) = 2', id: 'pq'}]},
          {say: 'Swapping each input with its output reflects every point in the line y equals x.',
            do: [{draw: {seg: [[2, 4], [4, 2]], color: 'yellow', dashed: true}}, {highlight: 'yx'}, {text: 'Inputs and outputs swap: $(a, b) \\to (b, a)$.'}]}
        ]
      },
      {
        chapter: 'Composite functions',
        layout: 'split',
        figure: {view: MV, equal: true},
        beats: [
          {say: 'A composite function feeds one function into another. f g of x means do g first, then f.',
            do: [{title: 'Composite functions'}, {math: 'fg(x) = f\\big(g(x)\\big)', id: 'def'},
              {draw: [...arrows('c', -1.6), box('cg', -1.6, 0, '$g$', 'green'), box('cf', -1.6, 1, '$f$', 'blue'), {label: [-1.6, 0.8], text: '$fg(3)$'}]}]},
          {say: 'Let g square the input. For f g of three, g makes nine, then f makes twenty five.',
            do: [{math: 'g(x) = x^2 \\qquad f(x) = 3x - 2', id: 'fns'}, {draw: [val('c1', -1.6, 'top', '$3$'), val('c2', -1.6, 'mid', '$9$', 'yellow', 'w'), val('c3', -1.6, 'bot', '$25$')]}]},
          {say: 'Swap the order. For g f of three, f makes seven, then g makes forty nine. Order matters.',
            do: [{draw: [...arrows('d', 1.6), box('df', 1.6, 0, '$f$', 'blue'), box('dg', 1.6, 1, '$g$', 'green'), {label: [1.6, 0.8], text: '$gf(3)$'},
              val('d1', 1.6, 'top', '$3$'), val('d2', 1.6, 'mid', '$7$'), val('d3', 1.6, 'bot', '$49$')]}, {math: 'fg(3) = 25 \\qquad gf(3) = 49', id: 'cmp'}]},
          {say: 'In algebra, put the whole of g of x into f: three x squared minus two.',
            do: [{clear: 'board'}, {math: 'fg(x) = f(x^2) = 3x^2 - 2', id: 'fgx'}]},
          {say: 'But g f of x is three x minus two, all squared.',
            do: [{math: 'gf(x) = g(3x - 2) = (3x - 2)^2', id: 'gfx'}]},
          {say: 'So in f g of x, never do f first. The letter next to the x acts first.',
            do: [{math: 'fg(x) = (3x - 2)^2', id: 'w', note: 'wrong: that is $gf(x)$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'board',
        beats: [
          {say: 'Your turn. f of x equals two x plus five. Find f inverse of x.',
            do: [{title: 'Your turn'}, {math: 'f(x) = 2x + 5', id: 'q'}, {try: 'Find $f^{-1}(x)$ when $f(x) = 2x + 5$.', seconds: 8}]},
          {say: 'Write y equals two x plus five. Subtract five, then divide by two. f inverse of x is x minus five, over two.',
            do: [{answer: '$f^{-1}(x) = \\dfrac{x - 5}{2}$'}, {math: 'y - 5 = 2x', id: 's1'}, {math: 'f^{-1}(x) = \\dfrac{x - 5}{2}', id: 's2'}, {box: 's2'}]},
          {say: 'Not x over two, minus five: wrong order. f of three is eleven, but eleven over two, minus five, is a half.',
            do: [{math: 'x/2 - 5', id: 'w', note: 'wrong order'}, {strike: 'w'}, {math: 'f(3) = 11, \\quad \\tfrac{11}{2} - 5 = \\tfrac{1}{2} \\neq 3', id: 'tst'}]}
        ]
      },
      {
        chapter: 'Exam-style',
        layout: 'board',
        beats: [
          {say: 'Exam style. f of x is two over x plus one, and g of x is x plus five, over three. Find f g of x in its simplest form.',
            do: [{title: 'Exam-style'}, {math: 'f(x) = \\dfrac{2}{x + 1} \\qquad g(x) = \\dfrac{x + 5}{3}', id: 'given'},
              {text: 'Find $fg(x)$, as a fraction in its simplest form.'}]},
          {say: 'g goes first, so replace the x in f with g of x. The bottom becomes g of x plus one.',
            do: [{math: 'fg(x) = \\dfrac{2}{g(x) + 1}', id: 'e1'}]},
          {say: 'Simplify the bottom first. Write one as three thirds, so it becomes x plus eight, over three.',
            do: [{math: 'g(x) + 1 = \\dfrac{x + 5}{3} + \\dfrac{3}{3} = \\dfrac{x + 8}{3}', id: 'e2'}]},
          {say: 'Dividing by a fraction means multiplying by its reciprocal. Two times three, over x plus eight, is six over x plus eight.',
            do: [{math: 'fg(x) = 2 \\times \\dfrac{3}{x + 8} = \\dfrac{6}{x + 8}', id: 'ans'}, {box: 'ans'}]},
          {say: 'Check with x equals one. g of one is two, f of two is two thirds, and six over nine is two thirds.',
            do: [{clear: 'board'}, {math: 'fg(x) = \\dfrac{6}{x + 8}', id: 'a2'},
              {text: 'Check $x = 1$: $g(1) = 2$, $f(2) = \\frac{2}{3}$, and $\\frac{6}{9} = \\frac{2}{3}$ $\\checkmark$', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: MV, equal: true},
        beats: [
          {say: 'To recap. f of x is the output when x goes in. To go backwards, solve f of x equals the output.',
            do: [{title: 'Recap'}, {draw: [...fMachine('r', -1.6), ...invMachine('s', 1.6), ...invValues('s', 1.6)]},
              {list: ['$f(4)$: the output when $4$ goes in', '$f^{-1}$: undo the steps in reverse order', '$fg(x) = f\\big(g(x)\\big)$: $g$ acts first']}]},
          {say: 'f inverse undoes f: reverse the steps, or make x the subject of y equals f of x. Then check.',
            do: [{math: 'f^{-1}(x) = \\dfrac{x + 2}{3}', id: 'inv'}, {box: 'inv'}]},
          {say: 'And f g of x means g first, then f. Now try the practice questions.',
            do: [{text: 'Next: try the practice questions.', tone: 'good'}]}
        ]
      }
    ]
  }
};
