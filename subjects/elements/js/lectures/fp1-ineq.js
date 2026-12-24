/* Elements lecture: Inequalities (Pearson Edexcel 9FM0, Further Pure 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-ineq",
 "viz": [
  "plot",
  {
   "f": [
    "x/(x-2)",
    "3"
   ],
   "x": [
    -2,
    6
   ],
   "y": [
    -4,
    8
   ],
   "sx": 1,
   "sy": 2,
   "vl": [
    2,
    3
   ],
   "pts": [
    [
     3,
     3,
     "x = 3"
    ]
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "f": [
     "abs(x-3)",
     "2x"
    ],
    "x": [
     -2,
     5
    ],
    "y": [
     -3,
     7
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      1,
      2,
      "x = 1"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to solve inequalities with fractions and modulus signs, without falling into the classic trap. And by the end, you'll be able to solve something like x over x minus two is greater than three, and be sure your answer is complete. Here's the trap. If you multiply both sides by x minus two, you're assuming it's positive. But if x is less than two, it's negative, and the inequality should have turned round. So we need methods that never have to guess.",
 "ideas": [
  "So what can we safely multiply by? A square is never negative, so multiplying by one never turns the inequality round. For x over x minus two greater than three, multiply both sides by x minus two, all squared. Then bring everything to one side and factorise. Don't cancel a factor like x minus two by dividing; collect it on one side instead. You'll find a common factor of x minus two, which makes the cubic easy.",
  "There's another method, and many people prefer it. Bring everything to one side, so the inequality compares with zero. Combine it into a single fraction. Then work out where that fraction is positive and where it's negative, with a sign table. It keeps the algebra simple, and you never have to multiply by anything.",
  "So where can the sign of a fraction change? Only at its critical values. Those are where the numerator is zero, so the fraction is zero, and where the denominator is zero, so the fraction is undefined. Mark them on a number line, and test one value in each region. Then decide carefully about the end points. A zero of the numerator is included for greater than or equal to, but a zero of the denominator never is.",
  "Now modulus inequalities. The quickest way is often a sketch. Draw both sides on the same axes, remembering that a modulus graph bounces off the x axis in a V shape. Find where the graphs cross by solving the equation, taking each part of the modulus separately. Then read off where one graph is above the other. Always check that your crossing points really are on both graphs."
 ],
 "trap": "A value that makes the denominator zero is never part of the solution, even with a greater than or equal to sign.",
 "examples": [
  {
   "q": "Solve $\\dfrac{2}{x - 1} \\ge \\dfrac{x}{x + 2}$.",
   "steps": [
    "\\dfrac{2}{x - 1} - \\dfrac{x}{x + 2} \\ge 0 \\Rightarrow \\dfrac{-x^2 + 3x + 4}{(x - 1)(x + 2)} \\ge 0",
    "\\dfrac{(x - 4)(x + 1)}{(x - 1)(x + 2)} \\le 0",
    "\\text{Critical values } -2,\\ -1,\\ 1,\\ 4",
    "\\text{Negative for } -2 < x < -1 \\text{ and } 1 < x < 4",
    "-2 < x \\le -1 \\text{ or } 1 < x \\le 4"
   ],
   "a": "-2 < x \\le -1 \\text{ or } 1 < x \\le 4",
   "say": [
    "Bring everything to one side and combine into one fraction.",
    "Multiply the top by minus one, which turns the inequality round, and factorise.",
    "The critical values are minus two, minus one, one and four.",
    "Test a value in each region: the fraction is negative between minus two and minus one, and between one and four.",
    "Include minus one and four, where the top is zero, but never minus two or one, where the bottom is zero."
   ]
  },
  {
   "q": "Solve $x^2 - 1 > 2(x + 1)$.",
   "steps": [
    "x^2 - 1 - 2(x + 1) > 0",
    "(x + 1)(x - 1) - 2(x + 1) = (x + 1)(x - 3) > 0",
    "x < -1 \\text{ or } x > 3"
   ],
   "a": "x < -1 \\text{ or } x > 3",
   "say": [
    "Don't divide by x plus one: bring everything to one side.",
    "Take out the common factor, x plus one.",
    "A positive quadratic is above zero outside its roots: x less than minus one, or x more than three."
   ]
  },
  {
   "q": "Solve $\\dfrac{1}{x + 1} \\le 2$.",
   "steps": [
    "\\dfrac{1 - 2(x + 1)}{x + 1} \\le 0 \\Rightarrow \\dfrac{-2x - 1}{x + 1} \\le 0",
    "\\text{Critical values } x = -1 \\text{ and } x = -\\tfrac12",
    "x < -1 \\text{ or } x \\ge -\\tfrac12"
   ],
   "a": "x < -1 \\text{ or } x \\ge -\\tfrac12"
  },
  {
   "q": "Solve $|x - 3| > 2x$.",
   "steps": [
    "x \\ge 3: \\ x - 3 > 2x \\Rightarrow x < -3 \\text{, impossible}",
    "x < 3: \\ 3 - x > 2x \\Rightarrow x < 1",
    "x < 1"
   ],
   "a": "x < 1"
  },
  {
   "q": "Solve $\\dfrac{x}{x - 2} > 3$.",
   "steps": [
    "\\dfrac{x}{x - 2} - 3 > 0 \\Rightarrow \\dfrac{-2x + 6}{x - 2} > 0",
    "\\text{Critical values } x = 2 \\text{ and } x = 3",
    "\\text{A sign table shows it is positive for } 2 < x < 3"
   ],
   "a": "2 < x < 3"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  EL.lec.specs['fp1-ineq'].video = { asks: 2, scenes: [
    { part: 'Why multiplying can go wrong', k: [0],
      layout: 'split', figure: { view: [-4, 4, -3.5, 4.5], axes: true, equal: true },
      beats: [
        { say: "So today, we're going to solve inequalities with fractions and with the modulus sign. And by the end, you'll be able to solve them with algebra, check them with a sketch, and dodge the traps that catch almost everyone.",
          do: [{title: 'Why you can\'t just multiply'}, {draw: [{fn: '1/x', domain: [0.2, 4], color: 'muted', dashed: true, id: 'pv1'}, {fn: '1/x', domain: [-4, -0.2], color: 'muted', dashed: true, id: 'pv2'}, {fn: '1', color: 'muted', dashed: true, id: 'pv3'}]}] },
        { say: "Let's start with a puzzle. Solve one over x is greater than one. Most people multiply both sides by x and get one is greater than x. So x is less than one. Done?",
          t: "Solve $\\frac1x > 1$. Multiplying by $x$ gives $1 > x$, so $x < 1$?",
          do: [{math: R`\frac1x > 1 \;\xrightarrow{\ \times x\ }\; 1 > x`, id: 'naive'}, {draw: {seg: [[-4, 0], [1, 0]], color: 'pink', id: 'nv', label: '$x < 1$?', anchor: 'n', labelAt: 0.3}}] },
        { say: "Let's test it. Take x equals minus two. That's less than one. But one over minus two is minus a half, which is certainly not bigger than one. Something's gone wrong.",
          t: "Test $x = -2$: $\\frac1{-2} = -\\frac12$, which is not greater than 1.",
          do: [{math: R`x = -2: \ \tfrac{1}{-2} = -\tfrac12 \not> 1`, id: 'test'}, {draw: {point: [-2, -0.5], color: 'pink', label: '$\\left(-2, -\\frac12\\right)$', anchor: 'sw', id: 'tp'}}] },
        { say: "So what happened? Remember, when you multiply an inequality by a negative number, it flips round. And x might be negative. We don't know its sign, so we don't know whether to flip.",
          do: [{text: 'Multiplying by a negative number flips the inequality. And $x$ could be negative.', tone: 'accent'}, {math: R`2 > 1 \;\xrightarrow{\ \times(-1)\ }\; -2 < -1`, id: 'flip'}] },
        { say: "The picture makes it clear. Here's y equals one over x, and the line y equals one. Where is the curve above the line?",
          t: "Sketch $y = \\frac1x$ and $y = 1$.",
          do: [{fade: 'pv1'}, {fade: 'pv2'}, {fade: 'pv3'}, {fade: 'nv'}, {fade: 'tp'}, {draw: [{fn: '1/x', domain: [0.2, 4], id: 'c1', color: 'blue', label: '$y = \\frac1x$'}, {fn: '1/x', domain: [-4, -0.2], id: 'c2', color: 'blue'}, {fn: '1', id: 'one', color: 'yellow', label: '$y = 1$'}]}] },
        { say: "Only between zero and one. For negative x, the curve is below the axis, nowhere near the line. So the true answer is zero less than x less than one.",
          t: "Only for $0 < x < 1$.",
          do: [{draw: [{shade: {fn: 'min(1/x, 4.5)', to2: '1', from: 0.01, to: 1}, color: 'green'}, {seg: [[0, 0], [1, 0]], color: 'green', id: 'sol'}]}, {math: R`0 < x < 1`, id: 'ans'}, {box: 'ans'}], pause: 1.4 },
        { say: "So how do we get that with algebra? Here's the trick. Multiply by x squared instead. A square is never negative, so the inequality never flips.",
          t: "Multiply by $x^2$ instead: it is never negative, so the inequality never flips.",
          do: [{clear: 'board'}, {title: 'Multiply by a square'}, {math: R`\frac1x > 1 \;\xrightarrow{\ \times x^2\ }\; x > x^2`, id: 'm1'}] },
        { say: "And x can't be zero anyway, because one over zero doesn't exist. So x squared is strictly positive, and multiplying by it is completely safe.",
          do: [{math: R`x \ne 0 \;\Rightarrow\; x^2 > 0`, id: 'sq'}] },
        { say: "Now bring everything to one side. x minus x squared is greater than zero. Factorise: x times one minus x is greater than zero.",
          t: "$x - x^2 > 0$, so $x(1 - x) > 0$.",
          do: [{math: R`x - x^2 > 0 \;\Rightarrow\; x(1 - x) > 0`, id: 'm2'}] },
        { say: "That's a quadratic that's positive between its roots, zero and one. So zero less than x less than one. Exactly what the picture said.",
          t: "Positive between the roots: $0 < x < 1$.",
          do: [{math: R`0 < x < 1`, id: 'm3'}, {box: 'm3'}], pause: 1.4 },
        { say: "Let's do one together. Solve two over x minus one is less than one.",
          t: "Solve $\\frac{2}{x - 1} < 1$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Solve $\\dfrac{2}{x - 1} < 1$.'}, {draw: [{fn: '2/(x-1)', domain: [1.15, 4], color: 'blue'}, {fn: '2/(x-1)', domain: [-4, 0.7], color: 'blue'}, {line: [[1, -1], [1, 1]], dashed: true, color: 'muted'}, {fn: '1', color: 'yellow'}]}] },
        { say: "We don't know the sign of x minus one, so multiply by x minus one, squared. That gives two times x minus one is less than x minus one, squared.",
          t: "Multiply by $(x - 1)^2$: $2(x - 1) < (x - 1)^2$.",
          do: [{math: R`2(x - 1) < (x - 1)^2`, id: 's1'}] },
        { say: "Now here's a tip. Don't expand. Bring it all to one side and take out the common factor, x minus one.",
          t: "$0 < (x - 1)^2 - 2(x - 1) = (x - 1)(x - 3)$.",
          do: [{math: R`0 < (x - 1)^2 - 2(x - 1) = (x - 1)(x - 3)`, id: 's2'}] },
        { say: "A quadratic with roots one and three, positive outside them. So x is less than one, or x is greater than three.",
          t: "$x < 1$ or $x > 3$.",
          do: [{math: R`x < 1 \quad \text{or} \quad x > 3`, id: 's3'}, {box: 's3'}, {draw: [{point: [3, 1], label: '$(3, 1)$'}, {seg: [[-4, 0], [1, 0]], color: 'green'}, {seg: [[3, 0], [4, 0]], color: 'green'}]}], pause: 1.2 },
        { say: "Quick check. x equals zero gives minus two, which is less than one. Good. x equals two gives two, which isn't. Good. The picture agrees: the curve dips below the line left of one, and again after three.",
          t: "Check: $x = 0$ gives $-2 < 1$; $x = 2$ gives $2 \\not< 1$.",
          do: [{math: R`x = 0: -2 < 1\ \checkmark \qquad x = 2: \ 2 \not< 1\ \checkmark`, id: 's4'}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: solve $\\dfrac{3}{x + 2} > 1$.', seconds: 30}] },
        { say: "Multiply by x plus two, squared: three times x plus two is greater than x plus two, squared. So x plus two, times one minus x, is greater than zero. That's minus two less than x less than one.",
          t: "$3(x + 2) > (x + 2)^2$, so $(x + 2)(1 - x) > 0$: $-2 < x < 1$.",
          do: [{answer: '$(x + 2)(1 - x) > 0$, so $-2 < x < 1$'}, {draw: [{fn: '3/(x+2)', domain: [-1.25, 4], color: 'blue', label: '$\\frac{3}{x+2}$', labelAt: 2.5}, {fn: '3/(x+2)', domain: [-4, -2.86], color: 'blue'}, {line: [[-2, -1], [-2, 1]], dashed: true, color: 'muted'}, {fn: '1', color: 'yellow'}, {seg: [[-2, 0], [1, 0]], color: 'green'}, {point: [1, 1], color: 'green'}]}], pause: 1.4 },
        { say: "The mistake, one more time. Multiplying by something whose sign you don't know. It quietly throws away half the answer, or adds wrong ones.",
          t: "Not: $\\frac1x > 1 \\Rightarrow 1 > x$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\tfrac1x > 1 \Rightarrow 1 > x`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac1x > 1 \Rightarrow x > x^2`, id: 'ok'}, {draw: [{fn: '1/x', domain: [0.2, 4], color: 'blue'}, {fn: '1/x', domain: [-4, -0.2], color: 'blue'}, {fn: '1', color: 'yellow'}, {seg: [[-4, -0.35], [1, -0.35]], color: 'pink', dashed: true, label: 'not $x < 1$', anchor: 's'}, {seg: [[0, 0], [1, 0]], color: 'green'}]}] },
        { say: "The takeaway. Never multiply by something whose sign you don't know. Multiply by its square instead.",
          do: [{text: 'Never multiply by an unknown sign. Multiply by its square.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Critical values and a sign table', k: [1, 2],
      layout: 'split', figure: { view: [-3, 9, -5, 5], axes: true, equal: true },
      beats: [
        { say: "Multiplying by a square works, but with harder fractions the powers pile up fast. So here's a cleaner method, and it works every time.",
          do: [{title: 'One side and a sign table'}, {draw: [{fn: '(5-x)/(x-1)', domain: [-3, 0.82], color: 'muted', id: 'g1'}, {fn: '(5-x)/(x-1)', domain: [1.45, 9], color: 'muted', id: 'g2'}]}] },
        { say: "Step one. Bring everything to one side, as a single fraction. Now we're just asking: when is this fraction positive, or negative?",
          do: [{list: ['Bring everything to one side, as one fraction.', 'Find the critical values.', 'Make a sign table.']}, {math: R`\frac{N(x)}{D(x)} > 0 \ \text{ or } \ < 0\,?`, id: 'nd'}] },
        { say: "Step two. Find the critical values. Here's the key question. Where can a fraction change sign?",
          do: [{draw: [{point: [5, 0], color: 'yellow', id: 'z'}, {line: [[1, -1], [1, 1]], dashed: true, color: 'yellow', id: 'asy'}]}] },
        { say: "Well, it can cross zero where the numerator is zero. Or it can jump from minus infinity to plus infinity where the denominator is zero. And nowhere else.",
          t: "A fraction $\\frac{N}{D}$ can change sign only where $N = 0$ or $D = 0$.",
          do: [{math: R`\frac{N(x)}{D(x)} \text{ changes sign only where } N = 0 \text{ or } D = 0`, id: 'cv'}, {box: 'cv'}, {draw: [{label: [5, 0], text: '$N = 0$', anchor: 'ne', color: 'yellow'}, {label: [1, 4.3], text: '$D = 0$', anchor: 'e', color: 'yellow'}]}], pause: 1.4 },
        { say: "So between two critical values, the sign can't change. We just need one test value in each gap. That's the sign table.",
          do: [{text: 'Between critical values the sign stays the same.', tone: 'muted'}, {draw: [{label: [-1.6, -1.2], text: 'negative', color: 'pink'}, {label: [4.8, 2.6], text: 'positive', color: 'green'}, {label: [7, -2.2], text: 'negative', color: 'pink'}]}] },
        { say: "Let's try it. Solve x plus three, over x minus one, is less than or equal to two.",
          t: "Solve $\\frac{x + 3}{x - 1} \\le 2$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Solve $\\dfrac{x + 3}{x - 1} \\le 2$.'}, {draw: [{fn: '(x+3)/(x-1)', domain: [2, 9], color: 'blue', label: '$\\frac{x+3}{x-1}$', labelAt: 7.5}, {fn: '(x+3)/(x-1)', domain: [-3, 0.33], color: 'blue'}, {fn: '2', color: 'yellow', label: '$y = 2$', labelAt: -2}]}] },
        { say: "Take two away from both sides, and write it over the common denominator. x plus three minus two x plus two, over x minus one. That's five minus x, over x minus one, less than or equal to zero.",
          t: "$\\frac{x + 3 - 2(x - 1)}{x - 1} = \\frac{5 - x}{x - 1} \\le 0$.",
          do: [{math: R`\frac{x + 3 - 2(x - 1)}{x - 1} = \frac{5 - x}{x - 1} \le 0`, id: 's1'}] },
        { say: "The critical values: the numerator is zero at five, and the denominator is zero at one.",
          t: "Critical values: $x = 5$ (numerator) and $x = 1$ (denominator).",
          do: [{math: R`\text{critical values: } x = 1,\ x = 5`, id: 's2'}, {draw: [{line: [[1, -1], [1, 1]], dashed: true, color: 'muted'}, {point: [5, 2], color: 'yellow', label: '$x = 5$', anchor: 'n'}]}] },
        { say: "Now the sign table. Below one, five minus x is positive and x minus one is negative, so the fraction is negative. Between one and five, both are positive. Above five, the top is negative.",
          t: "Signs: negative for $x < 1$, positive for $1 < x < 5$, negative for $x > 5$.",
          do: [{table: [['', '$x < 1$', '$1 < x < 5$', '$x > 5$'], ['$5 - x$', '$+$', '$+$', '$-$'], ['$x - 1$', '$-$', '$+$', '$+$'], ['fraction', '$-$', '$+$', '$-$']]}] },
        { say: "Here's the same thing as a picture. The graph of five minus x over x minus one is below the axis to the left of one, and to the right of five.",
          do: [{clear: 'figure'}, {draw: [{fn: '(5-x)/(x-1)', domain: [-3, 0.82], color: 'blue'}, {fn: '(5-x)/(x-1)', domain: [1.45, 9], color: 'blue', label: '$\\frac{5-x}{x-1}$', labelAt: 2.2}, {line: [[1, -1], [1, 1]], dashed: true, color: 'muted', label: '$x = 1$'}, {seg: [[-3, 0], [1, 0]], color: 'green'}, {seg: [[5, 0], [9, 0]], color: 'green'}, {point: [5, 0], color: 'green', label: '$5$'}]}] },
        { say: "Now the ends. At five the fraction equals zero, and less than or equal allows zero, so five is in. At one it doesn't exist at all, so one is out.",
          t: "$x = 5$ gives 0: included. $x = 1$: undefined, excluded.",
          do: [{math: R`x < 1 \quad \text{or} \quad x \ge 5`, id: 's3'}, {box: 's3'}, {draw: {circle: [[1, 0], 0.18], color: 'pink'}}], pause: 1.4 },
        { say: "Check one value. x equals three gives six over two, which is three. That's more than two, so three shouldn't be in the answer. And it isn't.",
          t: "Check $x = 3$: $\\frac62 = 3 > 2$, not in the answer.",
          do: [{math: R`x = 3: \ \tfrac{6}{2} = 3 \not\le 2 \ \checkmark`, id: 's4'}, {draw: {point: [3, 1], color: 'pink', label: '$x = 3$', anchor: 'ne'}}] },
        { say: "Your turn. This one has three critical values. Pause the video and try.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: solve $\\dfrac{2x}{x + 1} \\ge x$.', seconds: 40}] },
        { say: "Subtract x: two x minus x squared minus x, over x plus one, which is x times one minus x, over x plus one. Critical values minus one, zero and one. The sign table gives x less than minus one, or zero up to one, with zero and one included.",
          t: "$\\frac{x(1 - x)}{x + 1} \\ge 0$: $x < -1$ or $0 \\le x \\le 1$.",
          do: [{answer: '$\\dfrac{x(1 - x)}{x + 1} \\ge 0$, so $x < -1$ or $0 \\le x \\le 1$'}], pause: 1.4 },
        { say: "The trap here: putting the denominator's critical value inside the answer with an or equal to. The fraction doesn't exist there. It's always a strict inequality at the denominator's zero.",
          t: "Not $x \\le 1$: at $x = 1$ the fraction is undefined.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`x \le 1 \ \text{or}\ x \ge 5`, id: 'bad'}, {strike: 'bad'}, {math: R`x < 1 \ \text{or}\ x \ge 5`, id: 'ok'}, {draw: [{fn: '(5-x)/(x-1)', domain: [-3, 0.82], color: 'blue'}, {fn: '(5-x)/(x-1)', domain: [1.45, 9], color: 'blue'}, {line: [[1, -1], [1, 1]], dashed: true, color: 'muted'}, {circle: [[1, 0], 0.18], color: 'pink'}, {label: [1, -0.4], text: 'undefined at $x = 1$', anchor: 'se', color: 'pink'}]}] },
        { say: "The takeaway. One side, one fraction. Critical values where the top or the bottom is zero. Then a sign table.",
          do: [{text: 'One side, one fraction; critical values where top or bottom is zero; then a sign table.', id: 'take', tone: 'accent'}, {box: 'take'}, {math: R`\frac{N}{D}: \ N = 0 \ \text{or} \ D = 0`, id: 'nd2'}], pause: 1.4 }
      ] },

    { part: 'Fractions on both sides', k: [1, 2],
      layout: 'split', figure: { view: [-8, 8, -4, 4], axes: true, equal: true },
      beats: [
        { say: "Now a harder one. When is one over x plus one less than two over x minus three?",
          t: "When is $\\frac{1}{x + 1} < \\frac{2}{x - 3}$?",
          do: [{title: 'Fractions on both sides'}, {math: R`\frac{1}{x + 1} < \frac{2}{x - 3}`, id: 'q'}] },
        { say: "Let's sketch both sides first. The blue curve has an asymptote at minus one. The yellow curve has an asymptote at three.",
          do: [{draw: [{fn: '1/(x+1)', domain: [-8, -1.28], color: 'blue', id: 'b1'}, {fn: '1/(x+1)', domain: [-0.72, 8], color: 'blue', id: 'b2', label: '$\\frac{1}{x+1}$'},
                       {fn: '2/(x-3)', domain: [-8, 2.5], color: 'yellow', id: 'y1'}, {fn: '2/(x-3)', domain: [3.5, 8], color: 'yellow', id: 'y2', label: '$\\frac{2}{x-3}$'},
                       {line: [[-1, -1], [-1, 1]], dashed: true, color: 'muted'}, {line: [[3, -1], [3, 1]], dashed: true, color: 'muted'}]}] },
        { say: "Where do they cross? Set them equal. x minus three equals two times x plus one, so x is minus five.",
          t: "$\\frac{1}{x + 1} = \\frac{2}{x - 3}$ gives $x - 3 = 2x + 2$, so $x = -5$.",
          do: [{math: R`x - 3 = 2(x + 1) \;\Rightarrow\; x = -5`, id: 'cr'}, {draw: {point: [-5, -0.25], label: '$x = -5$', anchor: 'n'}}] },
        { say: "So the picture's boundaries are at minus five, where they cross, and at minus one and three, the asymptotes. Those are the critical values. Now let's get the answer with algebra.",
          do: [{text: 'Critical values: $-5$, $-1$, $3$.'}, {draw: [{point: [-5, 0], color: 'green', label: '$-5$', anchor: 's'}, {point: [-1, 0], color: 'green', label: '$-1$', anchor: 'se'}, {point: [3, 0], color: 'green', label: '$3$', anchor: 'sw'}]}] },
        { say: "Bring everything to one side. Two over x minus three, minus one over x plus one, is greater than zero.",
          t: "$\\frac{2}{x - 3} - \\frac{1}{x + 1} > 0$.",
          do: [{clear: 'board'}, {title: 'With algebra'}, {math: R`\frac{2}{x - 3} - \frac{1}{x + 1} > 0`, id: 'a1'}] },
        { say: "Common denominator. The top is two times x plus one, minus x minus three, which is x plus five.",
          t: "$\\frac{2(x + 1) - (x - 3)}{(x - 3)(x + 1)} = \\frac{x + 5}{(x - 3)(x + 1)} > 0$.",
          do: [{replace: 'a1', math: R`\frac{x + 5}{(x - 3)(x + 1)} > 0`}] },
        { say: "Critical values minus five, minus one and three, just as the picture said. Four gaps, so four columns.",
          t: "Critical values $-5$, $-1$, $3$.",
          do: [{table: [['', '$x < -5$', '$-5 < x < -1$', '$-1 < x < 3$', '$x > 3$'], ['$x + 5$', '$-$', '$+$', '$+$', '$+$'], ['$x + 1$', '$-$', '$-$', '$+$', '$+$'], ['$x - 3$', '$-$', '$-$', '$-$', '$+$'], ['all', '$-$', '$+$', '$-$', '$+$']]}] },
        { say: "So the fraction is positive between minus five and minus one, and above three.",
          t: "$-5 < x < -1$ or $x > 3$.",
          do: [{math: R`-5 < x < -1 \quad \text{or} \quad x > 3`, id: 'a2'}, {box: 'a2'}, {draw: [{seg: [[-5, 0], [-1, 0]], color: 'green'}, {seg: [[3, 0], [8, 0]], color: 'green'}]}], pause: 1.4 },
        { say: "And look back at the picture. In exactly those two stretches, the blue curve sits below the yellow one. The algebra and the sketch agree.",
          do: [{highlight: 'a2'}, {draw: [{shade: {fn: '2/(x-3)', to2: '1/(x+1)', from: -5, to: -1.28}, color: 'green'}, {shade: {fn: '2/(x-3)', to2: '1/(x+1)', from: 3.5, to: 8}, color: 'green'}]}] },
        { say: "One more thing about sign tables. A factor that's squared, like x minus two, squared, never changes sign. So a critical value from a squared factor doesn't flip the sign. Watch for it.",
          t: "A squared factor such as $(x - 2)^2$ never changes sign.",
          do: [{text: 'A squared factor, like $(x - 2)^2$, never changes sign.', tone: 'muted'}, {math: R`(x - 2)^2 \ge 0 \ \text{ on both sides of } 2`, id: 'sqf'}] },
        { say: "Your turn. Here's one with a twist. Pause the video and try.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: solve $\\dfrac{x + 1}{x - 1} \\ge \\dfrac{3}{x + 1}$.', seconds: 45}] },
        { say: "One side, one fraction: x squared minus x plus four, over x minus one times x plus one. Here's the twist. The top has a negative discriminant, so it's always positive and never zero. Only the bottom matters. The answer is x less than minus one, or x greater than one.",
          t: "$\\frac{x^2 - x + 4}{(x - 1)(x + 1)} \\ge 0$; the top is always positive, so $x < -1$ or $x > 1$.",
          do: [{answer: '$\\dfrac{x^2 - x + 4}{(x - 1)(x + 1)} \\ge 0$: $x < -1$ or $x > 1$'}, {draw: [{fn: '(x^2 - x + 4)/((x - 1)*(x + 1))', domain: [-8, -1.81], color: 'blue'}, {fn: '(x^2 - x + 4)/((x - 1)*(x + 1))', domain: [1.48, 8], color: 'blue'}, {line: [[-1, -1], [-1, 1]], dashed: true, color: 'muted'}, {line: [[1, -1], [1, 1]], dashed: true, color: 'muted'}, {seg: [[-8, 0], [-1, 0]], color: 'green'}, {seg: [[1, 0], [8, 0]], color: 'green'}]}], pause: 1.4 },
        { say: "The big mistake with two fractions: cross multiplying. Writing x minus three is less than two times x plus one gives x greater than minus five, which is badly wrong. Try x equals zero.",
          t: "Cross-multiplying gives $x > -5$, but $x = 0$ fails: $1 \\not< -\\frac23$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`x - 3 < 2(x + 1) \Rightarrow x > -5`, id: 'bad'}, {strike: 'bad'}, {math: R`x = 0: \ 1 \not< -\tfrac23`, id: 'ok'}, {draw: [{fn: '1/(x+1)', domain: [-0.72, 8], color: 'blue', label: '$\\frac{1}{x+1}$', labelAt: 6}, {fn: '2/(x-3)', domain: [-8, 2.5], color: 'yellow', label: '$\\frac{2}{x-3}$', labelAt: -6}, {point: [0, 1], color: 'blue', label: '$1$', anchor: 'ne'}, {point: [0, -0.667], color: 'yellow', label: '$-\\frac23$', anchor: 'se'}]}] },
        { say: "The takeaway. Never cross multiply. Subtract, combine into one fraction, and use a sign table. Then a quick sketch to check.",
          do: [{text: 'Never cross-multiply: subtract, combine, sign table, then sketch to check.', id: 'take', tone: 'accent'}, {box: 'take'}, {highlight: 'ok'}], pause: 1.4 }
      ] },

    { part: 'Modulus inequalities', k: [3],
      layout: 'split', figure: { view: [-5, 7, -3, 9], axes: true, equal: true },
      beats: [
        { say: "Last part: the modulus. Solve mod x minus three is greater than two x. Where do you even start?",
          t: "Solve $|x - 3| > 2x$.",
          do: [{title: 'Modulus inequalities'}, {math: R`|x - 3| > 2x`, id: 'q'}] },
        { say: "With a sketch. Mod x minus three is a V shape, with its point at three. And two x is a straight line through the origin.",
          t: "$y = |x - 3|$ is a V with vertex $(3, 0)$; $y = 2x$ is a line.",
          do: [{draw: [{fn: 'abs(x-3)', id: 'V', color: 'blue', label: '$|x - 3|$'}, {fn: '2*x', id: 'L', color: 'yellow', label: '$2x$', domain: [-1.4, 4.4]}]}] },
        { say: "The sketch shows something important. The line only crosses the left arm of the V. So there's just one crossing to find.",
          do: [{draw: {fn: '3 - x', domain: [-1.4, 3], color: 'green', id: 'la', label: 'left arm', labelAt: -0.6}}] },
        { say: "The left arm is the reflected part, y equals three minus x. Set it equal to the line. Three minus x equals two x, so x is one.",
          t: "Left arm: $3 - x = 2x$, so $x = 1$.",
          do: [{math: R`3 - x = 2x \;\Rightarrow\; x = 1`, id: 's1'}, {draw: {point: [1, 2], label: '$(1, 2)$'}}] },
        { say: "What about the right arm, x minus three equals two x? That gives x equals minus three. But the right arm only exists for x at least three. So that crossing is fake. Reject it.",
          t: "Right arm: $x - 3 = 2x$ gives $x = -3$, but that arm needs $x \\ge 3$: reject.",
          do: [{math: R`x - 3 = 2x \Rightarrow x = -3 \ \text{(not on this arm)}`, id: 's2'}, {fade: 's2'}, {draw: {fn: 'x - 3', domain: [-5, 3], color: 'pink', dashed: true, id: 'ext'}}] },
        { say: "Now read off the picture. The V is above the line to the left of the crossing. So the answer is x less than one.",
          t: "The V is above the line for $x < 1$.",
          do: [{fade: 'ext'}, {math: R`x < 1`, id: 's3'}, {box: 's3'}, {draw: [{shade: {fn: 'abs(x-3)', to2: '2*x', from: -1.4, to: 1}, color: 'green'}, {seg: [[-5, 0], [1, 0]], color: 'green'}]}], pause: 1.4 },
        { say: "And here's why the sketch matters. If you'd just squared both sides, you'd get minus three less than x less than one, and lose everything below minus three. Squaring is only safe when both sides can't be negative, and two x can be.",
          t: "Squaring gives $-3 < x < 1$: wrong, because $2x$ can be negative.",
          do: [{math: R`(x - 3)^2 > 4x^2 \Rightarrow -3 < x < 1`, id: 'sq'}, {strike: 'sq'}], pause: 1.2 },
        { say: "So when is squaring safe? When both sides are moduli. Like this one: mod x minus one is less than mod two x plus one.",
          t: "Squaring is safe when both sides are moduli: $|x - 1| < |2x + 1|$.",
          do: [{clear: 'all'}, {title: 'Both sides a modulus'}, {math: R`|x - 1| < |2x + 1|`, id: 'q2'}, {draw: [{fn: 'abs(x-1)', color: 'blue', label: '$|x - 1|$', labelAt: 5.5}, {fn: 'abs(2*x+1)', color: 'yellow', label: '$|2x + 1|$', domain: [-4.5, 3.5], labelAt: 3}]}] },
        { say: "Both sides are never negative, so squaring keeps the inequality the right way round. x minus one, squared, is less than two x plus one, squared.",
          t: "$(x - 1)^2 < (2x + 1)^2$.",
          do: [{math: R`(x - 1)^2 < (2x + 1)^2`, id: 'b1'}] },
        { say: "Expand: x squared minus two x plus one is less than four x squared plus four x plus one. Collect: zero is less than three x squared plus six x, which is three x times x plus two.",
          t: "$0 < 3x^2 + 6x = 3x(x + 2)$.",
          do: [{math: R`0 < 3x^2 + 6x = 3x(x + 2)`, id: 'b2'}] },
        { say: "Positive outside the roots. So x is less than minus two, or x is greater than zero. And in the sketch, those are exactly where yellow is above blue.",
          t: "$x < -2$ or $x > 0$.",
          do: [{math: R`x < -2 \quad\text{or}\quad x > 0`, id: 'b3'}, {box: 'b3'}, {draw: [{point: [-2, 3]}, {point: [0, 1]}, {seg: [[-5, 0], [-2, 0]], color: 'green'}, {seg: [[0, 0], [7, 0]], color: 'green'}]}], pause: 1.4 },
        { say: "Your turn. This one's a curve, not a line. Sketch it first, then pause the video and try.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: solve $|x^2 - 4| > 3x$.', seconds: 50}] },
        { say: "The line meets the outer part, x squared minus four equals three x, at x equals four. It meets the reflected hump, four minus x squared equals three x, at x equals one. The other roots, minus one and minus four, aren't on those parts. So the answer is x less than one, or x greater than four.",
          t: "$x^2 - 4 = 3x$ gives $x = 4$; $4 - x^2 = 3x$ gives $x = 1$. So $x < 1$ or $x > 4$.",
          do: [{answer: 'Crossings at $x = 1$ and $x = 4$: $x < 1$ or $x > 4$'}, {draw: [{fn: 'abs(x^2 - 4)', domain: [-3.6, 3.6], color: 'blue'}, {fn: '3*x', domain: [-1, 3], color: 'yellow'}, {point: [1, 3], color: 'green'}, {seg: [[4, 0], [4, 8.6]], dashed: true, color: 'muted', label: '$x = 4$', labelAt: 0.9}, {seg: [[-5, 0], [1, 0]], color: 'green'}, {seg: [[4, 0], [7, 0]], color: 'green'}]}], pause: 1.4 },
        { say: "The mistake: keeping a crossing without checking it's on the right piece. Always check each one against your sketch.",
          t: "Reject a crossing that is not on the piece you used.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`x - 3 = 2x \Rightarrow x = -3 \text{ is a crossing}`, id: 'bad'}, {strike: 'bad'}, {text: 'Check every crossing lies on the piece you used.', id: 'ok'}, {draw: [{fn: 'abs(x-3)', color: 'blue'}, {fn: '2*x', color: 'yellow', domain: [-1.4, 4.4]}, {fn: 'x - 3', domain: [-5, 3], color: 'pink', dashed: true, label: 'not on the V', labelAt: -1}, {point: [1, 2], color: 'green'}]}] },
        { say: "The takeaway. Sketch both sides, find where they cross, check each crossing, then read the answer off the picture.",
          do: [{text: 'Sketch both sides, find and check the crossings, then read off the region.', id: 'take', tone: 'accent'}, {box: 'take'}, {draw: {seg: [[-5, 0], [1, 0]], color: 'green'}}], pause: 1.4 }
      ] }
  ] };
})();
