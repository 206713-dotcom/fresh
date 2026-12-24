/* Elements lecture: Recurrence relations (Pearson Edexcel 9FM0, Further Pure 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-recur",
 "viz": [
  "bars",
  {
   "v": [
    1,
    1,
    2,
    3,
    5,
    8,
    13,
    21,
    34
   ],
   "l": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8,
    9
   ],
   "show": true,
   "yl": "Fibonacci numbers"
  }
 ],
 "iv": {
  "6": [
   "bars",
   {
    "v": [
     200,
     210,
     222,
     236,
     254,
     274,
     299,
     329,
     365
    ],
    "l": [
     0,
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true,
    "yl": "bats"
   }
  ]
 },
 "hook": "So today, we're going to solve recurrence relations: rules that build each term of a sequence from the ones before. And by the end, you'll be able to turn a step-by-step rule into a formula that jumps straight to the hundredth term. Here's a famous one. In 1202, Leonardo of Pisa, known as Fibonacci, asked how many pairs of rabbits you'd have if each pair had a new pair every month. The answer is the sequence one, one, two, three, five, eight, and so on. And it has a formula with root five in it.",
 "ideas": [
  "So what's a recurrence relation? It's a rule that gives each term from earlier ones. If u n plus one depends only on u n, it's first order. If u n plus two depends on the two terms before it, it's second order. Here's the plan for solving any of them. Find the complementary function, which solves the relation with nought on the right. Then add a particular solution, which fits the right-hand side.",
  "Let's start simple: u n plus one equals a u n plus b. Without the b, each term is a times the last, so the complementary function is A times a to the n. For a particular solution, try a constant, c. Then c equals a c plus b, so you can solve for c. Add them, and use the first term to find A.",
  "For second order, try u n equals m to the n. Substitute, divide through, and you get the auxiliary equation: m squared plus p m plus q equals nought. Two different roots, alpha and beta, give A alpha to the n plus B beta to the n. But a repeated root gives A plus B n, times alpha to the n. You need two given terms to find A and B.",
  "If the right-hand side isn't zero, add a particular solution that looks like it. A constant on the right? Try a constant. A linear expression in n? Try lambda n plus mu. A power, like three to the n? Try lambda times three to the n. Substitute it in, and compare coefficients.",
  "But here's the twist. What if your trial is already part of the complementary function? Then substituting it gives nought, and you can't match the right-hand side. So multiply the trial by n. For example, if two to the n is in the complementary function, try lambda n two to the n instead.",
  "Here's a beautiful example: the Fibonacci numbers. Each term is the sum of the two before, so the auxiliary equation is m squared minus m minus one equals nought. Its roots are phi, the golden ratio, which is one plus root five over two, and psi, which is one minus root five over two. So F n is phi to the n minus psi to the n, all over root five. Surprisingly, all those root fives cancel, leaving whole numbers every time.",
  "Recurrence relations are natural models for things that change in steps. Have a look at these bats. Each year, the colony grows by twenty per cent, then thirty are moved to another site. So u n plus one is one point two u n minus thirty. Solve it, and the closed form tells you how the colony grows. You can then answer questions like when it first passes a thousand.",
  "Finally, proof by induction. Sometimes you're given a closed form and asked to prove it. Check it works for the first term. Then assume it's true for u k. Put that into the recurrence relation to get u k plus one, and simplify it into the same form, with k plus one. Finish with the conclusion sentence, just as in core pure."
 ],
 "trap": "A repeated root of the auxiliary equation gives A plus B n, times alpha to the n, not A alpha to the n plus B alpha to the n.",
 "examples": [
  {
   "q": "Solve $u_{n+1} - 5u_n = 8$, with $u_1 = 1$.",
   "steps": [
    "\\text{CF: } A \\cdot 5^n",
    "\\text{PS: } c - 5c = 8 \\Rightarrow c = -2",
    "u_1 = 5A - 2 = 1 \\Rightarrow A = \\tfrac35",
    "u_n = \\tfrac35 \\cdot 5^n - 2 = 3 \\cdot 5^{n-1} - 2"
   ],
   "a": "u_n = 3 \\cdot 5^{n-1} - 2",
   "say": [
    "Without the eight, each term is five times the last.",
    "Try a constant: c is minus two.",
    "This time the first term is u one, so put n equals one: A is three fifths.",
    "Tidy up. Check: u two is five plus eight, thirteen, and the formula gives fifteen minus two."
   ]
  },
  {
   "q": "Solve $2u_{n+2} + 7u_{n+1} - 15u_n = 6$, with $u_1 = 10$ and $u_2 = -17$.",
   "steps": [
    "2m^2 + 7m - 15 = 0 \\Rightarrow (2m - 3)(m + 5) = 0 \\Rightarrow m = \\tfrac32,\\ -5",
    "\\text{PS: } 2c + 7c - 15c = 6 \\Rightarrow c = -1",
    "u_n = A\\left(\\tfrac32\\right)^n + B(-5)^n - 1",
    "\\tfrac32A - 5B = 11,\\quad \\tfrac94A + 25B = -16 \\Rightarrow A = 4,\\ B = -1",
    "u_n = 4\\left(\\tfrac32\\right)^n - (-5)^n - 1"
   ],
   "a": "u_n = 4\\left(\\tfrac32\\right)^n - (-5)^n - 1",
   "say": [
    "The auxiliary equation factorises: three halves and minus five.",
    "Try a constant: minus six c equals six, so c is minus one.",
    "Add the complementary function and the particular solution.",
    "Use u one and u two to get two equations, and solve them: A is four, B is minus one.",
    "Check u one: six plus five minus one is ten."
   ]
  },
  {
   "q": "$u_{n+1} - 3u_n = 4$ and $u_1 = 1$. Prove by induction that $u_n = 3^n - 2$.",
   "steps": [
    "n = 1: \\ 3^1 - 2 = 1 = u_1",
    "\\text{Assume } u_k = 3^k - 2",
    "u_{k+1} = 3u_k + 4 = 3\\left(3^k - 2\\right) + 4 = 3^{k+1} - 2",
    "\\text{True for } n = 1 \\text{, and true for } k \\Rightarrow \\text{true for } k + 1 \\text{, so true for all } n \\ge 1"
   ],
   "a": "u_n = 3^n - 2",
   "say": [
    "Check the first term: three minus two is one.",
    "Assume it's true for u k.",
    "Use the recurrence relation: three lots of three to the k minus two, plus four, is three to the k plus one, minus two.",
    "Then write the conclusion."
   ]
  },
  {
   "q": "A colony has $200$ bats at the start. Each year it grows by $20\\%$, then $30$ bats are moved away. Find $u_n$, the number after $n$ years, and the first year it is over $1000$.",
   "steps": [
    "u_{n+1} = 1.2u_n - 30,\\quad u_0 = 200",
    "c = 1.2c - 30 \\Rightarrow c = 150",
    "u_n = A(1.2)^n + 150,\\quad u_0 = 200 \\Rightarrow A = 50",
    "50(1.2)^n + 150 > 1000 \\Rightarrow 1.2^n > 17 \\Rightarrow n > \\dfrac{\\ln 17}{\\ln 1.2} = 15.5",
    "n = 16"
   ],
   "a": "u_n = 50(1.2)^n + 150;\\ \\text{year } 16",
   "say": [
    "Grow by twenty per cent, then take thirty away.",
    "Try a constant: c is a hundred and fifty.",
    "Use the start value: A is fifty.",
    "Set it over a thousand and take logs: n is more than fifteen point five.",
    "So it first passes a thousand after sixteen years."
   ]
  },
  {
   "q": "Find the general solution of $u_{n+2} - 5u_{n+1} + 6u_n = 2^n$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2,\\ 3: \\ \\text{CF } A \\cdot 2^n + B \\cdot 3^n",
    "2^n \\text{ is in the CF, so try } \\lambda n2^n",
    "\\lambda 2^n\\left[4(n + 2) - 10(n + 1) + 6n\\right] = -2\\lambda 2^n = 2^n \\Rightarrow \\lambda = -\\tfrac12",
    "u_n = A \\cdot 2^n + B \\cdot 3^n - n2^{n-1}"
   ],
   "a": "u_n = A \\cdot 2^n + B \\cdot 3^n - n2^{n-1}",
   "say": [
    "The roots are two and three.",
    "Two to the n is already in the complementary function, so multiply the trial by n.",
    "Substitute and take out two to the n: the n terms cancel, leaving minus two lambda. So lambda is minus a half.",
    "Add them up."
   ]
  },
  {
   "q": "Solve $u_{n+1} = 3u_n + 4$ with $u_0 = 1$.",
   "steps": [
    "c = 3c + 4 \\Rightarrow c = -2",
    "u_n = A \\cdot 3^n - 2,\\quad u_0 = 1 \\Rightarrow A = 3",
    "u_n = 3^{n+1} - 2"
   ],
   "a": "u_n = 3^{n+1} - 2"
  },
  {
   "q": "Solve $u_{n+2} = 5u_{n+1} - 6u_n$ with $u_0 = 2$ and $u_1 = 5$.",
   "steps": [
    "m^2 - 5m + 6 = 0 \\Rightarrow m = 2,\\ 3",
    "u_n = A \\cdot 2^n + B \\cdot 3^n",
    "A + B = 2,\\ 2A + 3B = 5 \\Rightarrow A = B = 1",
    "u_n = 2^n + 3^n"
   ],
   "a": "2^n + 3^n"
  },
  {
   "q": "Find the general solution of $u_{n+2} - 4u_{n+1} + 4u_n = 0$.",
   "steps": [
    "m^2 - 4m + 4 = 0 \\Rightarrow m = 2 \\text{ (repeated)}",
    "u_n = (A + Bn)2^n"
   ],
   "a": "(A + Bn)2^n"
  }
 ]
});
/* The video, by hand: short parts, one syllabus point each */
(function () {
  const R = String.raw;
  const PHI = 1.618;
  /* a domino of width 0.35 and height 2.4 with its left foot at x, turned clockwise by t about its right foot */
  const DOM = (x, t) => [[x, 0], [x + 0.35, 0], [x + 0.35, 2.4], [x, 2.4]].map(([px, py]) => { const dx = px - x - 0.35;
    return [+(x + 0.35 + dx * Math.cos(t) + py * Math.sin(t)).toFixed(3), +(-dx * Math.sin(t) + py * Math.cos(t)).toFixed(3)]; });
  const dom = (id, x, color = 'muted') => ({poly: DOM(x, 0), id, color});
  const fall = (id, x, at, t = 0.5) => ({animate: {id, to: {poly: DOM(x, t)}, dur: 0.7}, at});
  const DX = {d1: 1, d2: 2.2, d3: 3.4, dk: 5.8, dk1: 7, dk2: 8.2};

  EL.lec.specs['fp2-recur'].video = { asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    { part: 'Recurrence relations and their solutions', k: [0], layout: 'split',
      figure: { view: [-0.6, 6.6, -6, 34], axes: 'x' },
      beats: [
        { say: "So today, we're going to solve sequences defined by a rule, like each term is twice the last plus three, and find a formula for the n th term. And by the end, you'll be able to solve first and second order recurrence relations, use them as models, and prove your answers by induction.",
          do: [{title: 'Recurrence relations'}, {draw: [{label: [3, 26], text: '$u_0 \\to u_1 \\to u_2 \\to \\cdots$', id: 'p0'}, {label: [3, 18], text: '$u_n = \\ ?$', id: 'p1', color: 'yellow'}], at: 6}] },
        { say: "A recurrence relation gives each term from the ones before. Here's one: u n plus one equals two u n plus three, starting from u nought equals one.",
          t: R`$u_{n+1} = 2u_n + 3$, $u_0 = 1$`,
          do: [{math: R`u_{n+1} = 2u_n + 3, \quad u_0 = 1`, id: 'r'}, {fade: 'p0'}, {fade: 'p1'}, {draw: {bars: {values: [1, 5, 13, 29], x0: 0, width: 0.7, showValues: true}, id: 'b', color: 'blue'}}] },
        { say: "One, five, thirteen, twenty nine. Easy to step along. But what's the hundredth term? You don't want to take a hundred steps. You want a formula, a closed form.",
          do: [{draw: [0, 1, 2].map((k) => ({seg: [[k + 0.12, -3.6], [k + 0.88, -3.6]], arrow: true, id: 'h' + k, color: 'green'})), at: 0.3}, {draw: {label: [1.5, -5], text: '$\\times 2 + 3$', id: 'hl', color: 'green'}, at: 1.5},
            {draw: {label: [5.2, 22], text: '$u_{100} = \\ ?$', id: 'u100', color: 'yellow'}, at: 4}] },
        { say: "Some words first. A first order relation links u n plus one to u n. A second order one links u n plus two to u n plus one and u n.",
          t: R`First order: $u_{n+1}$ from $u_n$. Second order: $u_{n+2}$ from $u_{n+1}$ and $u_n$.`,
          do: [{clear: 'board'}, {math: R`\text{1st order: } u_{n+1} = au_n + f(n)`, id: 'o1'}, {math: R`\text{2nd order: } u_{n+2} + pu_{n+1} + qu_n = f(n)`, id: 'o2'}] },
        { say: "If the right hand side is zero, the relation is homogeneous. Its general solution is called the complementary function.",
          do: [{text: 'Right-hand side $0$: homogeneous. Its general solution is the complementary function (CF).', tone: 'muted'}, ...['b', 'h0', 'h1', 'h2', 'hl', 'u100'].map((id) => ({fade: id})),
            {draw: [0.5, 1, 2].map((a, i) => ({fn: a + '*2^x', domain: [0, 3.9], id: 'cf' + i, color: 'green'})), at: 1}, {draw: {label: [5.2, 26], text: '$A \\cdot 2^n$', id: 'cfl', color: 'green'}, at: 2.5}] },
        { say: "And here's the big structure. The general solution is the complementary function, plus any one particular solution of the full relation.",
          do: [{math: R`u_n = \text{CF} + \text{PS}`, id: 'gs'}, {box: 'gs'}, {fade: 'cf0'}, {fade: 'cf1'}, {fade: 'cf2'}, {fade: 'cfl'},
            {draw: [{line: [[0, -3], [1, -3]], id: 'ps', color: 'orange', dashed: true}, {label: [5.4, -4.6], text: '$\\text{PS} = -3$', id: 'psl', color: 'orange'}], at: 1.5},
            {draw: [{fn: '4*2^x-3', domain: [0, 3.1], id: 'gsf', color: 'blue'}, {label: [4.9, 26], text: '$4 \\cdot 2^n - 3$', id: 'gsl', color: 'blue'}], at: 3}], pause: 1.4 },
        { say: "So why does that work? Suppose p n is one solution, and u n is any other. Subtract the two relations. The right hand sides cancel, so u n minus p n solves the homogeneous one. It's part of the complementary function.",
          t: R`If $p_n$ and $u_n$ both solve it, $u_n - p_n$ solves the homogeneous relation.`,
          do: [{clear: 'board'}, {math: R`(u_{n+1} - p_{n+1}) = 2(u_n - p_n)`, id: 'w1'}, {text: R`So $u_n - p_n$ is in the CF, and $u_n = \text{CF} + p_n$`, tone: 'good'},
            {draw: [4, 8, 16, 32].map((d, k) => ({seg: [[k, -3], [k, d - 3]], id: 'gap' + k, color: 'pink'})), at: 3}, {draw: {label: [4.9, 12], text: '$u_n - p_n$: $4, 8, 16, 32$', id: 'gapl', color: 'pink'}, at: 5}] },
        { say: "Example. Show that u n equals A times two to the n, minus three, solves u n plus one equals two u n plus three, for any A.",
          t: R`Show $u_n = A \cdot 2^n - 3$ solves $u_{n+1} = 2u_n + 3$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`u_n = A \cdot 2^n - 3`, id: 'q'}, {draw: [{line: [[0, -3], [1, -3]], id: 'e0', color: 'orange', dashed: true}, {fn: 'A*2^x-3', params: {A: 1}, domain: [0, 3.1], id: 'eg', color: 'blue'}]}] },
        { say: "Put it into the right hand side. Two times A two to the n minus three, plus three. That's A two to the n plus one, minus six plus three.",
          t: R`$2(A \cdot 2^n - 3) + 3 = A \cdot 2^{n+1} - 3$`, do: [{math: R`2(A \cdot 2^n - 3) + 3 = A \cdot 2^{n+1} - 3 = u_{n+1}`, id: 'x1'}, {box: 'x1'}, {animate: {id: 'eg', to: {params: {A: 2.5}}, dur: 1.5}, at: 2}, {animate: {id: 'eg', to: {params: {A: 1.5}}, dur: 1.5}, at: 4}], pause: 1.2 },
        { say: "Which is u n plus one. Here, A two to the n is the complementary function, and minus three is a particular solution. With u nought equals one, A minus three is one, so A is four.",
          t: R`$u_0 = A - 3 = 1$, so $A = 4$ and $u_n = 4 \cdot 2^n - 3$.`, do: [{math: R`u_0 = 1 \Rightarrow A = 4: \ u_n = 4 \cdot 2^n - 3`, id: 'x2'}, {draw: {point: [0, 1], id: 'e1', color: 'green', label: '$u_0 = 1$', anchor: 'e'}, at: 6}, {animate: {id: 'eg', to: {params: {A: 4}}, dur: 1.5}, at: 7}] },
        { say: "Check: four times eight minus three is twenty nine. That's u three. Good.", t: R`$u_3 = 32 - 3 = 29$ ✓`,
          do: [{draw: {point: [3, 29], id: 'e3', color: 'green', label: '$u_3 = 29$', anchor: 'w'}, at: 0.5}, {highlight: 'e3', at: 2}] },
        { say: "Your turn. Show that u n equals A times three to the n, plus one, solves u n plus one equals three u n minus two.",
          t: R`Your turn: show $u_n = A \cdot 3^n + 1$ solves $u_{n+1} = 3u_n - 2$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: show that $u_n = A \cdot 3^n + 1$ satisfies $u_{n+1} = 3u_n - 2$.`, seconds: 30}] },
        { say: "Three times A three to the n plus one, minus two, is A three to the n plus one, plus three minus two. That's A three to the n plus one, plus one, which is u n plus one.",
          t: R`$3(A \cdot 3^n + 1) - 2 = A \cdot 3^{n+1} + 1 = u_{n+1}$`, do: [{draw: [{line: [[0, 1], [1, 1]], id: 'a0', color: 'orange', dashed: true}, {label: [5.4, -1.5], text: '$\\text{PS} = 1$', id: 'a0l', color: 'orange'}, {fn: '3^x+1', domain: [0, 3], id: 'af', color: 'blue'}, {label: [4.6, 26], text: '$A \\cdot 3^n + 1$', id: 'afl', color: 'blue'}], at: 1}, {answer: R`$3(A \cdot 3^n + 1) - 2 = A \cdot 3^{n+1} + 1$ ✓`}], pause: 1.4 },
        { say: "The slip: fitting the starting value to the complementary function alone, before adding the particular solution. Always add first, then use the starting value.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`A \cdot 2^0 = 1 \Rightarrow A = 1`, id: 'bad'}, {strike: 'bad'}, {math: R`A \cdot 2^0 - 3 = 1 \Rightarrow A = 4`, id: 'ok'}, {highlight: 'ok'}, {clear: 'figure'},
            {draw: [{fn: '2^x-3', domain: [0, 4.9], id: 'wb', color: 'pink', dashed: true}, {point: [0, -2], id: 'wb0', color: 'pink'}, {label: [4.9, 3], text: '$A = 1$: $u_0 = -2$', id: 'wb0l', color: 'pink'}], at: 2}, {draw: [{fn: '4*2^x-3', domain: [0, 3.1], id: 'wg', color: 'blue'}, {point: [0, 1], id: 'wg0', color: 'green'}, {label: [1.1, 26], text: '$A = 4$: $u_0 = 1$', id: 'wg0l', color: 'green'}], at: 4}] },
        { say: "So the line to keep. The general solution is the complementary function, which solves the relation with zero on the right, plus one particular solution. Then fit the constants to the starting values.",
          do: [{text: R`$u_n = $ CF $+$ PS; find the constants last, from the starting values.`, id: 'take'}, {box: 'take'}, {highlight: 'wg'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 2 */
    { part: 'First-order relations', k: [1], layout: 'split',
      figure: { view: [-0.6, 7, -1.5, 23], axes: 'x' },
      beats: [
        { say: "Let's solve u n plus one equals a u n plus b properly. Start with the homogeneous part, u n plus one equals a u n.",
          t: R`Solve $u_{n+1} = au_n + b$. First $u_{n+1} = au_n$.`, do: [{title: 'First-order relations'}, {math: R`u_{n+1} = au_n + b`, id: 'r'}] },
        { say: "Each step multiplies by a. So after n steps, you've multiplied the first term by a, n times. The complementary function is A times a to the n.",
          t: R`CF: $Aa^n$`, do: [{math: R`u_{n+1} = au_n \;\Rightarrow\; u_n = Aa^n`, id: 'cf'}, {box: 'cf'}, ...[0, 1, 2, 3, 4].map((k) => ({draw: {point: [k, 2 ** k], id: 'c' + k, color: 'green'}, at: 0.5 + 0.5 * k})),
            {draw: [0, 1, 2, 3].map((k) => ({seg: [[k + 0.12, 2 ** k + 0.4], [k + 0.88, 2 ** (k + 1) + 0.2]], arrow: true, id: 'ca' + k, color: 'muted'})), at: 2.8}, {draw: {label: [5.6, 18], text: '$\\times a$ each step', id: 'cal', color: 'green'}, at: 4}], pause: 1.2 },
        { say: "Now a particular solution. The right hand side is a constant, so try a constant, lambda. A constant sequence means u n plus one and u n are both lambda.",
          t: R`Try $u_n = \lambda$: $\lambda = a\lambda + b$.`, do: [{math: R`\lambda = a\lambda + b \;\Rightarrow\; \lambda = \frac{b}{1 - a}`, id: 'ps'}, ...[0, 1, 2, 3, 4].flatMap((k) => [{fade: 'c' + k}].concat(k < 4 ? [{fade: 'ca' + k}] : [])), {fade: 'cal'},
            {draw: [{line: [[0, 10], [1, 10]], id: 'lam', color: 'orange', dashed: true}, ...[0, 1, 2, 3, 4, 5, 6].map((k) => ({point: [k, 10], id: 'l' + k, color: 'orange'}))], at: 2}, {draw: {label: [3, 12.2], text: '$\\lambda, \\lambda, \\lambda, \\ldots$', id: 'laml', color: 'orange'}, at: 4}] },
        { say: "That works as long as a isn't one. So the general solution is A a to the n, plus b over one minus a.", t: R`$u_n = Aa^n + \dfrac{b}{1 - a}$, $a \ne 1$`,
          do: [{math: R`u_n = Aa^n + \frac{b}{1 - a}`, id: 'gs'}, {box: 'gs'}, {draw: {fn: '8*0.6^x+10', domain: [0, 6.8], id: 'gsf', color: 'blue'}, at: 1}, {draw: {label: [4, 16], text: '$Aa^n + \\lambda$', id: 'gsl', color: 'blue'}, at: 2.5}], pause: 1.4 },
        { say: "Here's what that means in a picture. Take u n plus one equals a half u n plus six, starting from twenty.",
          t: R`$u_{n+1} = \frac12u_n + 6$, $u_0 = 20$`,
          do: [{clear: 'all'}, {math: R`u_{n+1} = \tfrac12u_n + 6, \quad u_0 = 20`, id: 'q'}, {draw: {bars: {values: [20, 16, 14, 13, 12.5, 12.25, 12.13], x0: 0, width: 0.7, showValues: true}, id: 'bars', color: 'blue'}}] },
        { say: "Twenty, sixteen, fourteen, thirteen... it settles down towards twelve.", do: [{draw: [{line: [[0, 12], [1, 12]], id: 'lim', color: 'orange', dashed: true}, {label: [6.75, 10.6], text: '$12$', id: 'liml', color: 'orange'}]}] },
        { say: "And twelve is exactly the particular solution. Lambda equals a half lambda plus six gives lambda equals twelve. The constant solution is where the sequence would sit still.",
          t: R`$\lambda = \frac12\lambda + 6 \Rightarrow \lambda = 12$`, do: [{math: R`\lambda = \tfrac12\lambda + 6 \Rightarrow \lambda = 12`, id: 'x1'}, {highlight: 'lim', at: 2}] },
        { say: "The complementary function, A times a half to the n, is the gap from twelve, halving every step. With u nought equals twenty, A plus twelve is twenty, so A is eight.",
          t: R`$u_n = A\left(\frac12\right)^n + 12$; $u_0 = 20 \Rightarrow A = 8$.`,
          do: [{math: R`u_n = 8\left(\tfrac12\right)^n + 12`, id: 'x2'}, {box: 'x2'}, {draw: [8, 4, 2, 1].map((d, k) => ({seg: [[k, 12], [k, 12 + d]], id: 'g' + k, color: 'pink'})), at: 1}, {draw: {label: [5.2, 19], text: '$\\text{gap } 8, 4, 2, 1$', id: 'gl', color: 'pink'}, at: 2.5}], pause: 1.4 },
        { say: "Example. Solve u n plus one equals three u n minus four, with u one equals five.", t: R`Solve $u_{n+1} = 3u_n - 4$, $u_1 = 5$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`u_{n+1} = 3u_n - 4, \quad u_1 = 5`, id: 'q2'}] },
        { say: "Complementary function: A times three to the n. Particular solution: lambda equals three lambda minus four, so lambda is two.",
          t: R`CF $A \cdot 3^n$; $\lambda = 3\lambda - 4 \Rightarrow \lambda = 2$.`, do: [{math: R`\text{CF } A \cdot 3^n, \quad \text{PS } \lambda = 2`, id: 'e1'}, {draw: [{line: [[0, 2], [1, 2]], id: 'p2', color: 'orange', dashed: true}, {label: [5.6, 3.4], text: '$\\lambda = 2$', id: 'p2l', color: 'orange'}], at: 3}] },
        { say: "So u n is A three to the n plus two. And careful, the first term is u one, not u nought. Three A plus two equals five, so A is one.",
          t: R`$u_1 = 3A + 2 = 5 \Rightarrow A = 1$`, do: [{math: R`u_n = 3^n + 2`, id: 'e2'}, {box: 'e2'}, {draw: [{fn: '3^x+2', domain: [0, 2.75], id: 'ef', color: 'blue'}, {point: [1, 5], id: 'u1', color: 'green', label: '$u_1 = 5$', anchor: 'e'}], at: 4}], pause: 1.2 },
        { say: "Check: u two is three fives minus four, eleven. And three squared plus two is eleven too.", t: R`$u_2 = 11 = 3^2 + 2$ ✓`,
          do: [{draw: {point: [2, 11], id: 'u2', color: 'green', label: '$u_2 = 11$', anchor: 'e'}, at: 0.5}, {highlight: 'u2', at: 3}] },
        { say: "Your turn. Solve u n plus one equals two u n minus five, with u nought equals eight.", t: R`Your turn: $u_{n+1} = 2u_n - 5$, $u_0 = 8$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: solve $u_{n+1} = 2u_n - 5$, $u_0 = 8$.`, seconds: 40}] },
        { say: "Lambda equals two lambda minus five, so lambda is five. Then u n is A two to the n plus five, and u nought gives A plus five equals eight, so A is three. u n equals three times two to the n, plus five.",
          t: R`$u_n = 3 \cdot 2^n + 5$`, do: [{draw: [{line: [[0, 5], [1, 5]], id: 'a5', color: 'orange', dashed: true}, {label: [5.6, 3.6], text: '$\\lambda = 5$', id: 'a5l', color: 'orange'}], at: 1}, {draw: [{fn: '3*2^x+5', domain: [0, 2.55], id: 'af', color: 'blue'}, {point: [0, 8], id: 'a8', color: 'green', label: '$u_0 = 8$', anchor: 'e'}], at: 6}, {answer: R`$u_n = 3 \cdot 2^n + 5$`}], pause: 1.4 },
        { say: "The slip: using the wrong starting index. If the first term is u one, put n equals one, not nought.", do: [{text: 'Check whether the sequence starts at $u_0$ or $u_1$', tone: 'accent'}, {clear: 'figure'}, {draw: [{fn: '3^x+2', domain: [0, 2.75], id: 'sg', color: 'blue'}, {point: [1, 5], id: 'sg1', color: 'green', label: '$n = 1$: $u_1 = 5$', anchor: 'e'}], at: 1},
            {draw: [{fn: '3*3^x+2', domain: [0, 1.85], id: 'sb', color: 'pink', dashed: true}, {point: [0, 5], id: 'sb0', color: 'pink'}, {label: [0.6, 21], text: '$n = 0$: wrong', id: 'sb0l', color: 'pink'}], at: 3}] },
        { say: "So the line to keep. For u n plus one equals a u n plus b, the solution is A a to the n plus a constant, the constant found by putting lambda in for every term.",
          do: [{text: R`$u_{n+1} = au_n + b$: $u_n = Aa^n + \lambda$, with $\lambda = a\lambda + b$.`, id: 'take'}, {box: 'take'}, {highlight: 'sg'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 3 */
    { part: 'Second-order homogeneous relations', k: [2], layout: 'split',
      figure: { view: [-0.6, 4.2, -12, 30], axes: 'x' },
      beats: [
        { say: "Now second order: u n plus two plus p u n plus one plus q u n equals zero. The first order solution was a power, a to the n. So let's guess a power again: u n equals m to the n.",
          t: R`Solve $u_{n+2} + pu_{n+1} + qu_n = 0$. Try $u_n = m^n$.`,
          do: [{title: 'Second-order relations'}, {math: R`u_{n+2} + pu_{n+1} + qu_n = 0`, id: 'r'}, {draw: [{fn: '2^x', domain: [0, 4.1], id: 'mn', color: 'green'}, {label: [3.3, 22], text: '$m^n$?', id: 'mnl', color: 'green'}], at: 6}] },
        { say: "Put it in. m to the n plus two, plus p m to the n plus one, plus q m to the n, equals zero. Divide by m to the n.",
          t: R`$m^{n+2} + pm^{n+1} + qm^n = 0 \Rightarrow m^2 + pm + q = 0$`,
          do: [{math: R`m^{n+2} + pm^{n+1} + qm^n = 0 \;\Rightarrow\; m^2 + pm + q = 0`, id: 'ae'}, {box: 'ae'}], pause: 1.2 },
        { say: "That's the auxiliary equation. If its roots are alpha and beta, both alpha to the n and beta to the n work. And because the relation is linear, so does any mix of them.",
          t: R`Roots $\alpha \ne \beta$: $u_n = A\alpha^n + B\beta^n$.`, do: [{math: R`\alpha \ne \beta: \quad u_n = A\alpha^n + B\beta^n`, id: 'd'}, {box: 'd'}], pause: 1.4 },
        { say: "Two constants, A and B, because a second order relation needs two starting values.", do: [{text: 'Two starting values fix $A$ and $B$', tone: 'muted'}, {fade: 'mn'}, {fade: 'mnl'},
            {draw: [{point: [0, 2], id: 's0', color: 'green', label: '$u_0$', anchor: 'n'}, {point: [1, 1], id: 's1', color: 'green', label: '$u_1$', anchor: 'n'}], at: 1}, {draw: {label: [2.4, 18], text: '$\\text{two values} \\Rightarrow A, B$', id: 'sl', color: 'green'}, at: 2.5}] },
        { say: "Example. Solve u n plus two equals u n plus one plus six u n, with u nought equals two and u one equals one.",
          t: R`Solve $u_{n+2} = u_{n+1} + 6u_n$, $u_0 = 2$, $u_1 = 1$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`u_{n+2} = u_{n+1} + 6u_n, \quad u_0 = 2,\ u_1 = 1`, id: 'q'}, {fade: 'sl'}] },
        { say: "The auxiliary equation is m squared minus m minus six equals zero. That's m minus three times m plus two, so m is three or minus two.",
          t: R`$m^2 - m - 6 = 0$, $m = 3$ or $-2$.`, do: [{math: R`m^2 - m - 6 = 0 \Rightarrow m = 3, -2`, id: 'x1'},
            {draw: [...[0, 1, 2, 3].map((k) => ({point: [k + 0.12, 3 ** k], id: 'p3' + k, color: 'blue'})), {label: [3.7, 24], text: '$3^n$', id: 'p3l', color: 'blue'}], at: 4}, {draw: [...[0, 1, 2, 3].map((k) => ({point: [k - 0.12, (-2) ** k], id: 'p2' + k, color: 'pink'})), {label: [3.6, -8], text: '$(-2)^n$', id: 'p2l', color: 'pink'}], at: 6}] },
        { say: "So u n is A three to the n plus B minus two to the n.", t: R`$u_n = A \cdot 3^n + B(-2)^n$`, do: [{math: R`u_n = A \cdot 3^n + B(-2)^n`, id: 'x2'}] },
        { say: "u nought: A plus B equals two. u one: three A minus two B equals one. Substitute B equals two minus A: five A minus four equals one, so A is one, and B is one.",
          t: R`$A + B = 2$, $3A - 2B = 1 \Rightarrow A = B = 1$.`, do: [{math: R`A + B = 2, \ 3A - 2B = 1 \Rightarrow A = B = 1`, id: 'x3'}] },
        { say: "So u n equals three to the n plus minus two to the n. Check u two: one plus twelve is thirteen, and nine plus four is thirteen.",
          t: R`$u_n = 3^n + (-2)^n$; $u_2 = 13$ ✓`, do: [{math: R`u_n = 3^n + (-2)^n`, id: 'x4'}, {box: 'x4'}, {draw: [{point: [2, 13], id: 'v2', color: 'green', label: '$13 = 9 + 4$', anchor: 'e'}, {point: [3, 19], id: 'v3', color: 'green', label: '$19$', anchor: 'e'}], at: 3}], pause: 1.4 },
        { say: "Now, what if the auxiliary equation has a repeated root, alpha? Then A alpha to the n plus B alpha to the n is really just one constant times alpha to the n. We need a second, different solution.",
          do: [{clear: 'all'}, {math: R`\text{repeated root } \alpha: \ u_n = (A + Bn)\alpha^n`, id: 'rep'}, {box: 'rep'},
            {draw: [{fn: '3^x', domain: [0, 3.05], id: 'r1', color: 'green'}, {fn: '2*3^x', domain: [0, 2.65], id: 'r2', color: 'green', dashed: true}, {label: [3.5, 14], text: '$\\text{same shape}$', id: 'rl', color: 'green'}], at: 2}], pause: 1.2 },
        { say: "And the extra solution is n alpha to the n. Let's check it with u n plus two minus six u n plus one plus nine u n equals zero, where three is a repeated root.",
          t: R`Check $n3^n$ in $u_{n+2} - 6u_{n+1} + 9u_n = 0$.`,
          do: [{math: R`(n + 2)3^{n+2} - 6(n + 1)3^{n+1} + 9n3^n`, id: 'c1'}, {fade: 'r2'}, {draw: [{fn: 'x*3^x', domain: [0, 2.3], id: 'r3', color: 'pink'}, {label: [3.2, 8], text: '$n\\alpha^n$: new', id: 'r3l', color: 'pink'}], at: 2}] },
        { say: "Take out three to the n. Inside: nine n plus eighteen, minus eighteen n minus eighteen, plus nine n. Everything cancels. Zero.",
          t: R`$3^n\left[9(n + 2) - 18(n + 1) + 9n\right] = 0$`, do: [{replace: 'c1', math: R`= 3^n\left[9n + 18 - 18n - 18 + 9n\right] = 0`}, {box: 'c1'}, {draw: {label: [2.2, -7], text: '$n = 0$: $18 - 18 + 0 = 0$', id: 'c0', color: 'pink'}, at: 3}, {highlight: 'r3', at: 4}], pause: 1.2 },
        { say: "Your turn. Solve u n plus two minus four u n plus one plus four u n equals zero, with u nought equals one and u one equals four.",
          t: R`Your turn: $u_{n+2} - 4u_{n+1} + 4u_n = 0$, $u_0 = 1$, $u_1 = 4$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: $u_{n+2} - 4u_{n+1} + 4u_n = 0$, $u_0 = 1$, $u_1 = 4$.`, seconds: 45}] },
        { say: "m squared minus four m plus four is m minus two, squared. So u n is A plus B n, times two to the n. u nought gives A equals one. u one gives two times one plus B equals four, so B is one. u n equals one plus n, times two to the n.",
          t: R`$u_n = (1 + n)2^n$`, do: [{draw: [{point: [0, 1], id: 't0', color: 'green', label: '$u_0 = 1$', anchor: 'e'}, {point: [1, 4], id: 't1', color: 'green', label: '$u_1 = 4$', anchor: 'e'}], at: 3}, {draw: [{fn: '(1+x)*2^x', domain: [0, 2.8], id: 'tf', color: 'blue'}, {point: [2, 12], id: 't2', color: 'blue', label: '$12$', anchor: 'e'}], at: 8}, {answer: R`$u_n = (1 + n)2^n$`}], pause: 1.4 },
        { say: "The slip: writing A plus B times alpha to the n for a repeated root. The n has to multiply B.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`(A + B)\alpha^n`, id: 'bad'}, {strike: 'bad'}, {math: R`(A + Bn)\alpha^n`, id: 'ok'}, {highlight: 'ok'}, {fade: 't2'},
            {draw: [{fn: '2^x', domain: [0, 4.1], id: 'wf', color: 'pink', dashed: true}, {label: [2.2, -7], text: '$(A + B)2^n$ misses $u_1 = 4$', id: 'wfl', color: 'pink'}], at: 1.5}] },
        { say: "So the line to keep. Solve the auxiliary equation m squared plus p m plus q equals zero. Different roots give A alpha to the n plus B beta to the n. A repeated root gives A plus B n, times alpha to the n.",
          do: [{text: R`$m^2 + pm + q = 0$: $A\alpha^n + B\beta^n$, or $(A + Bn)\alpha^n$ for a repeated root.`, id: 'take'}, {box: 'take'}, {highlight: 'tf'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 4 */
    { part: 'Non-homogeneous relations', k: [3], layout: 'split',
      figure: { view: [-0.6, 6.6, -8, 30], axes: 'x' },
      beats: [
        { say: "Now add something on the right hand side. The complementary function handles the zero part, and we need a particular solution for the rest. The rule is: try something of the same form as the right hand side.",
          do: [{title: 'Particular solutions'}, {table: [['right-hand side', 'try'], ['a constant', '$\\lambda$'], ['$n$', '$\\lambda n + \\mu$'], ['$k^n$', '$\\lambda k^n$']]}, {draw: [{line: [[0, 4], [1, 4]], id: 'f0', color: 'orange', dashed: true}, {label: [5.8, 5.6], text: '$\\lambda$', id: 'f0l', color: 'orange'}], at: 6},
            {draw: [{fn: '2*x+1', domain: [0, 6.2], id: 'f1', color: 'green'}, {label: [5.4, 15.5], text: '$\\lambda n + \\mu$', id: 'f1l', color: 'green'}], at: 7.5}, {draw: [{fn: '2^x', domain: [0, 4.85], id: 'f2', color: 'blue'}, {label: [3.6, 26], text: '$\\lambda k^n$', id: 'f2l', color: 'blue'}], at: 9}] },
        { say: "Why the same form? Because putting a constant, or a linear expression, or a power of k, through the left hand side gives back the same kind of thing. So we can match the two sides.",
          do: [{highlight: 'f0', at: 2.6}, {highlight: 'f1', at: 3.8}, {highlight: 'f2', at: 5.5}] },
        { say: "Example. Find the general solution of u n plus two minus five u n plus one plus six u n equals four.",
          t: R`General solution of $u_{n+2} - 5u_{n+1} + 6u_n = 4$.`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`u_{n+2} - 5u_{n+1} + 6u_n = 4`, id: 'q'}] },
        { say: "The auxiliary equation is m squared minus five m plus six, which gives two and three. So the complementary function is A two to the n plus B three to the n.",
          t: R`CF: $A \cdot 2^n + B \cdot 3^n$`, do: [{math: R`\text{CF}: \ A \cdot 2^n + B \cdot 3^n`, id: 'x1'}, {draw: [{fn: '2^x', domain: [0, 4.85], id: 'c2', color: 'green'}, {fn: '3^x', domain: [0, 3.08], id: 'c3', color: 'green'}, {label: [5.2, 24], text: '$2^n$', id: 'c2l', color: 'green'}, {label: [2.2, 24], text: '$3^n$', id: 'c3l', color: 'green'}], at: 5}] },
        { say: "The right hand side is a constant, so try lambda. Lambda minus five lambda plus six lambda is two lambda, and that's four. So lambda is two.",
          t: R`$\lambda - 5\lambda + 6\lambda = 2\lambda = 4 \Rightarrow \lambda = 2$`, do: [{math: R`2\lambda = 4 \Rightarrow \lambda = 2`, id: 'x2'}, {draw: [{line: [[0, 2], [1, 2]], id: 'pl', color: 'orange', dashed: true}, {label: [5.6, -1.8], text: '$\\lambda = 2$', id: 'pll', color: 'orange'}], at: 5}] },
        { say: "General solution: A two to the n, plus B three to the n, plus two.", do: [{math: R`u_n = A \cdot 2^n + B \cdot 3^n + 2`, id: 'x3'}, {box: 'x3'}, {fade: 'c2'}, {fade: 'c3'}, {fade: 'c2l'}, {fade: 'c3l'},
            {draw: [{fn: '2^x+3^x+2', domain: [0, 2.75], id: 'gs', color: 'blue'}, {label: [4.4, 26], text: '$A = B = 1$', id: 'gsl', color: 'blue'}], at: 1}], pause: 1.4 },
        { say: "Another. u n plus one equals two u n plus n. The right hand side is n, so try lambda n plus mu.",
          t: R`$u_{n+1} = 2u_n + n$: try $\lambda n + \mu$.`, do: [{clear: 'all'}, {math: R`u_{n+1} = 2u_n + n`, id: 'q2'}, {draw: [{fn: 'L*x+M', params: {L: 1, M: 1}, domain: [0, 6.2], id: 'tr', color: 'orange', dashed: true}, {label: [5.2, 9.5], text: '$\\lambda n + \\mu$', id: 'trl', color: 'orange'}], at: 4}] },
        { say: "Then lambda times n plus one, plus mu, equals two lambda n plus two mu plus n.", t: R`$\lambda(n + 1) + \mu = 2(\lambda n + \mu) + n$`,
          do: [{math: R`\lambda(n + 1) + \mu = 2\lambda n + 2\mu + n`, id: 'y1'}] },
        { say: "Match the n terms: lambda equals two lambda plus one, so lambda is minus one. Match the constants: lambda plus mu equals two mu, so mu equals lambda, minus one.",
          t: R`$n$: $\lambda = 2\lambda + 1 \Rightarrow \lambda = -1$. Constants: $\lambda + \mu = 2\mu \Rightarrow \mu = -1$.`,
          do: [{math: R`\lambda = -1, \quad \mu = -1`, id: 'y2'}, {fade: 'trl'}, {animate: {id: 'tr', to: {params: {L: -1, M: -1}}, dur: 1.6}, at: 3}, {draw: {label: [5.6, -4.2], text: '$-n - 1$', id: 'trl2', color: 'orange'}, at: 5}] },
        { say: "So u n equals A two to the n, minus n, minus one.", do: [{math: R`u_n = A \cdot 2^n - n - 1`, id: 'y3'}, {box: 'y3'}, {draw: [{fn: '2^x-x-1', domain: [0, 4.9], id: 'yf', color: 'blue'}, {label: [3.3, 20], text: '$A = 1$', id: 'yfl', color: 'blue'}], at: 0.8}], pause: 1.4 },
        { say: "Your turn. Find the general solution of u n plus one equals three u n plus two to the n.",
          t: R`Your turn: $u_{n+1} = 3u_n + 2^n$.`, do: [{clear: 'all'}, {try: R`Pause the video and try: the general solution of $u_{n+1} = 3u_n + 2^n$.`, seconds: 40}] },
        { say: "Try lambda two to the n. Lambda two to the n plus one equals three lambda two to the n plus two to the n. Divide by two to the n: two lambda equals three lambda plus one, so lambda is minus one. u n equals A three to the n minus two to the n.",
          t: R`$2\lambda = 3\lambda + 1 \Rightarrow \lambda = -1$: $u_n = A \cdot 3^n - 2^n$.`, do: [{draw: [{fn: '-(2^x)', domain: [0, 2.9], id: 'ap', color: 'orange', dashed: true}, {label: [4, -6.4], text: '$-2^n$', id: 'apl', color: 'orange'}], at: 8}, {draw: [{fn: '3^x-2^x', domain: [0, 3.2], id: 'af', color: 'blue'}, {label: [4.4, 22], text: '$3^n - 2^n$', id: 'afl', color: 'blue'}], at: 11}, {answer: R`$u_n = A \cdot 3^n - 2^n$`}], pause: 1.4 },
        { say: "The slip: trying just lambda n when the right hand side is n. You need the constant mu too, or the equations won't balance.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`f(n) = n: \ \text{try } \lambda n`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{try } \lambda n + \mu`, id: 'ok'}, {highlight: 'ok'}, {clear: 'figure'},
            {draw: [{fn: '-x', domain: [0, 6.2], id: 'wn', color: 'pink', dashed: true}, {label: [4.6, 2.6], text: '$\\lambda n$: through $0$', id: 'wnl', color: 'pink'}], at: 1.5}, {draw: [{fn: '-x-1', domain: [0, 6.2], id: 'wm', color: 'green'}, {label: [2.6, -6.4], text: '$-n - 1$', id: 'wml', color: 'green'}], at: 3.5}] },
        { say: "So the line to keep. For a particular solution, try the same form as the right hand side, a constant, lambda n plus mu, or lambda k to the n, then add the complementary function.",
          do: [{text: R`PS: same form as $f(n)$: $\lambda$, $\lambda n + \mu$, $\lambda k^n$. Then $u_n = $ CF $+$ PS.`, id: 'take'}, {box: 'take'}, {highlight: 'wm'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 5 */
    { part: 'When the trial is already in the CF', k: [4], layout: 'split',
      figure: { view: [-0.6, 6.6, -6, 40], axes: 'x' },
      beats: [
        { say: "Here's a puzzle. Solve u n plus one equals two u n plus two to the n. The right hand side is two to the n, so let's try lambda two to the n.",
          t: R`$u_{n+1} = 2u_n + 2^n$: try $\lambda 2^n$.`, do: [{title: 'Multiply by n'}, {math: R`u_{n+1} = 2u_n + 2^n`, id: 'q'}, {draw: [{fn: '2^x', domain: [0, 5.2], id: 'k2', color: 'green'}, {label: [5.7, 30], text: '$2^n$', id: 'k2l', color: 'green'}], at: 3}] },
        { say: "Lambda two to the n plus one equals two lambda two to the n plus two to the n. Divide by two to the n: two lambda equals two lambda plus one.",
          t: R`$2\lambda = 2\lambda + 1$: impossible.`, do: [{math: R`2\lambda = 2\lambda + 1 \ ?`, id: 'f'}, {strike: 'f'}, {draw: [{fn: 'L*2^x', params: {L: 0.5}, domain: [0, 5.2], id: 'tl', color: 'pink', dashed: true}, {label: [5.8, 10], text: '$\\lambda 2^n$?', id: 'tll', color: 'pink'}], at: 1}, {animate: {id: 'tl', to: {params: {L: 1.6}}, dur: 2}, at: 3}] },
        { say: "Nought equals one. Impossible! So what went wrong? Well, lambda two to the n is already part of the complementary function. Put it into the left hand side and it gives zero, so it can never make two to the n.",
          do: [{text: R`$\lambda 2^n$ is in the CF $A \cdot 2^n$: it gives $0$, never $2^n$`, tone: 'accent'}, {highlight: 'k2', at: 5}, {draw: {label: [3.4, -4.6], text: '$\\lambda 2^{n+1} - 2\\lambda 2^n = 0$', id: 'zero', color: 'pink'}, at: 8}] },
        { say: "The fix is the same trick as for a repeated root. Multiply the trial by n. Try lambda n two to the n.", t: R`Try $\lambda n2^n$.`,
          do: [{math: R`\text{try } \lambda n2^n`, id: 't'}, {box: 't'}, {fade: 'tl'}, {fade: 'tll'}, {fade: 'zero'}, {draw: [{fn: '0.5*x*2^x', domain: [0, 4.1], id: 'nt', color: 'blue'}, {label: [5.4, 22], text: '$\\lambda n 2^n$', id: 'ntl', color: 'blue'}], at: 2}], pause: 1.2 },
        { say: "Then lambda, n plus one, two to the n plus one equals two lambda n two to the n plus two to the n. Divide by two to the n.",
          t: R`$\lambda(n + 1)2^{n+1} = 2\lambda n2^n + 2^n$`, do: [{math: R`2\lambda(n + 1) = 2\lambda n + 1`, id: 'e1'}] },
        { say: "The n terms cancel, leaving two lambda equals one. So lambda is a half.", do: [{math: R`2\lambda = 1 \Rightarrow \lambda = \tfrac12`, id: 'e2'}, {highlight: 'nt', at: 2.5}] },
        { say: "So the particular solution is a half n two to the n, which is n two to the n minus one. The general solution is A two to the n plus n two to the n minus one.",
          t: R`$u_n = A \cdot 2^n + n2^{n-1}$`, do: [{math: R`u_n = A \cdot 2^n + n2^{n-1}`, id: 'e3'}, {box: 'e3'}, {fade: 'k2l'}, {fade: 'ntl'}, {draw: [{fn: '2^x+x*2^(x-1)', domain: [0, 3.7], id: 'gs', color: 'yellow'}, {label: [2.2, 30], text: '$A = 1$', id: 'gsl', color: 'yellow'}], at: 5}], pause: 1.4 },
        { say: "Check it. u n plus one is A two to the n plus one, plus n plus one times two to the n. And two u n plus two to the n is A two to the n plus one, plus n two to the n, plus two to the n. The same.",
          do: [{draw: [[0, 1], [1, 3], [2, 8], [3, 20]].map(([x, y]) => ({point: [x, y], id: 'k' + x, color: 'yellow'})), at: 1}, {draw: [{label: [5.2, 14], text: '$2(3) + 2 = 8$', id: 'ck1', color: 'yellow'}, {label: [5.2, 8], text: '$2(8) + 4 = 20$', id: 'ck2', color: 'yellow'}], at: 6}] },
        { say: "So the rule: if the trial particular solution is already part of the complementary function, multiply it by n. And if that's still in it, as with a repeated root, multiply by n squared.",
          do: [{clear: 'all'}, {text: 'Trial in the CF? Multiply it by $n$ (by $n^2$ if still in it)', id: 'rule', tone: 'good'}, {box: 'rule'},
            {draw: [{label: [3, 32], text: '$\\lambda k^n$ in the CF', id: 'm0', color: 'pink'}, {seg: [[3, 29], [3, 24]], arrow: true, id: 'm01', color: 'muted'}, {label: [3, 20], text: '$\\lambda n k^n$', id: 'm1', color: 'green'}], at: 1},
            {draw: [{seg: [[3, 17], [3, 12]], arrow: true, id: 'm12', color: 'muted'}, {label: [3, 8], text: '$\\lambda n^2 k^n$ (still in it)', id: 'm2', color: 'blue'}], at: 6}], pause: 1.2 },
        { say: "Your turn. Find a particular solution of u n plus two minus five u n plus one plus six u n equals three to the n.",
          t: R`Your turn: a particular solution of $u_{n+2} - 5u_{n+1} + 6u_n = 3^n$.`,
          do: [{clear: 'figure'}, {try: R`Pause the video and try: a particular solution of $u_{n+2} - 5u_{n+1} + 6u_n = 3^n$.`, seconds: 50}] },
        { say: "The complementary function has three to the n in it, so try lambda n three to the n. Putting it in and dividing by three to the n gives nine times n plus two, minus fifteen times n plus one, plus six n, all times lambda. The n terms cancel, leaving three lambda equals one. So the particular solution is n three to the n minus one.",
          t: R`$\lambda\left[9(n + 2) - 15(n + 1) + 6n\right] = 3\lambda = 1$: PS $= n3^{n-1}$.`,
          do: [{draw: [{fn: '3^x', domain: [0, 3.3], id: 'y3', color: 'green', dashed: true}, {label: [5, 31], text: '$3^n$ in the CF', id: 'y3l', color: 'green'}], at: 2}, {draw: [{fn: 'x*3^(x-1)', domain: [0, 3.2], id: 'yp', color: 'blue'}, {label: [4.6, 22], text: '$n3^{n-1}$', id: 'ypl', color: 'blue'}], at: 14}, {answer: R`$\lambda = \tfrac13$: $\ n3^{n-1}$`}], pause: 1.4 },
        { say: "The slip: not checking the complementary function first. Always find it before you choose the trial.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {text: 'Find the CF first, then choose the trial', tone: 'accent'},
            {draw: [{label: [3, 30], text: '$1.\\ \\text{the CF}$', id: 'o1', color: 'green'}, {seg: [[3, 27], [3, 21]], arrow: true, id: 'o12', color: 'muted'}, {label: [3, 17], text: '$2.\\ \\text{the trial}$', id: 'o2', color: 'blue'}], at: 2}] },
        { say: "So the line to keep. When the trial is already in the complementary function, multiply it by n. For example, try lambda n two to the n when two to the n is in it.",
          do: [{text: R`If the trial is in the CF, multiply by $n$: e.g. $\lambda n2^n$ when $2^n$ is in the CF.`, id: 'take'}, {box: 'take'}, {draw: {label: [3, 6], text: '$\\lambda 2^n \\to \\lambda n2^n$', id: 'o3', color: 'yellow'}, at: 5}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 6 */
    { part: 'The Fibonacci sequence', k: [5], layout: 'split',
      figure: { view: [0.4, 9.6, 0.8, 2.2], axes: true, ticks: [1, 0.2] },
      beats: [
        { say: "One, one, two, three, five, eight, thirteen. Each Fibonacci number is the sum of the two before. Can we really find a formula for it?",
          t: R`$F_{n+2} = F_{n+1} + F_n$, $F_0 = 0$, $F_1 = 1$`, do: [{title: 'Fibonacci'}, {math: R`F_{n+2} = F_{n+1} + F_n, \quad F_0 = 0,\ F_1 = 1`, id: 'r'}, {draw: {label: [5, 1.9], text: '$1, 1, 2, 3, 5, 8, 13, \\ldots$', id: 'fs', color: 'blue'}, at: 0.5}] },
        { say: "It's a second order relation, so use the auxiliary equation: m squared equals m plus one.", do: [{math: R`m^2 - m - 1 = 0`, id: 'a1'}] },
        { say: "By the quadratic formula, m is one plus or minus root five, over two. Call them phi, the golden ratio, about one point six one eight, and psi, about minus nought point six one eight.",
          t: R`$\phi = \frac{1 + \sqrt5}{2} \approx 1.618$, $\psi = \frac{1 - \sqrt5}{2} \approx -0.618$`,
          do: [{math: R`\phi = \frac{1 + \sqrt5}{2}, \quad \psi = \frac{1 - \sqrt5}{2}`, id: 'a2'}, {fade: 'fs'}, {draw: [{line: [[0, PHI], [1, PHI]], id: 'phi', color: 'orange', dashed: true}, {label: [7.6, 1.76], text: '$\\phi \\approx 1.618$', id: 'phil', color: 'orange'}], at: 5}] },
        { say: "So F n equals A phi to the n plus B psi to the n. F nought equals zero gives A plus B equals zero, so B is minus A.", t: R`$F_0 = 0 \Rightarrow B = -A$`,
          do: [{math: R`F_n = A\phi^n + B\psi^n, \ B = -A`, id: 'a3'}] },
        { say: "F one equals one gives A times phi minus psi equals one. And phi minus psi is root five. So A is one over root five.", t: R`$A(\phi - \psi) = A\sqrt5 = 1$`,
          do: [{math: R`A(\phi - \psi) = A\sqrt5 = 1 \Rightarrow A = \tfrac{1}{\sqrt5}`, id: 'a4'}] },
        { say: "And there it is. F n equals phi to the n minus psi to the n, all over root five.", t: R`$F_n = \dfrac{\phi^n - \psi^n}{\sqrt5}$`,
          do: [{clear: 'board'}, {math: R`F_n = \frac{\phi^n - \psi^n}{\sqrt5}`, id: 'B'}, {box: 'B'}], pause: 1.6 },
        { say: "Isn't that strange? Root fives everywhere, and yet every answer is a whole number. Check F two: phi squared minus psi squared is phi minus psi, times phi plus psi. That's root five times one. Over root five, it's one.",
          t: R`$F_2 = \frac{(\phi - \psi)(\phi + \psi)}{\sqrt5} = \frac{\sqrt5 \times 1}{\sqrt5} = 1$`, do: [{math: R`F_2 = \frac{(\phi - \psi)(\phi + \psi)}{\sqrt5} = 1`, id: 'c2'}] },
        { say: "Here's something lovely. Psi is between minus one and one, so psi to the n shrinks to nothing. So for big n, F n is very nearly phi to the n over root five.",
          do: [{math: R`F_n \approx \frac{\phi^n}{\sqrt5}`, id: 'ap'}] },
        { say: "So the ratio of one Fibonacci number to the one before gets closer and closer to phi. Watch: one, two, one and a half, one point six six seven, one point six...",
          do: [{draw: [...[1, 2, 1.5, 1.667, 1.6, 1.625, 1.615, 1.619, 1.618].map((v, k) => ({point: [k + 1, v], id: 'q' + k, color: 'blue'}))]}], pause: 1 },
        { say: "Closing in on one point six one eight. And phi to the ten over root five is fifty five point nought nought four. F ten is fifty five.", t: R`$\frac{\phi^{10}}{\sqrt5} \approx 55.004$, $F_{10} = 55$`,
          do: [{math: R`\frac{\phi^{10}}{\sqrt5} \approx 55.004, \quad F_{10} = 55`, id: 'f10'}] },
        { say: "Your turn. The Lucas numbers follow the same rule, but start L nought equals two and L one equals one. Find a formula for L n.",
          t: R`Your turn: $L_{n+2} = L_{n+1} + L_n$, $L_0 = 2$, $L_1 = 1$. Find $L_n$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: $L_{n+2} = L_{n+1} + L_n$, $L_0 = 2$, $L_1 = 1$. Find $L_n$.`, seconds: 45}] },
        { say: "Same auxiliary equation, so L n is A phi to the n plus B psi to the n. A plus B is two, and A phi plus B psi is one. Since phi plus psi is one, A and B are both one. L n equals phi to the n plus psi to the n.",
          t: R`$L_n = \phi^n + \psi^n$`, do: [{answer: R`$L_n = \phi^n + \psi^n$`}], pause: 1.4 },
        { say: "The slip: mixing up the starting values. With F one equals F two equals one, and no F nought, you'd use those two equations instead. Same answer, different working.",
          do: [{text: 'Use the starting values the question gives', tone: 'accent'}, {math: R`F_1 = F_2 = 1: \ A\phi + B\psi = 1, \ A\phi^2 + B\psi^2 = 1`, id: 'f12'}] },
        { say: "So the line to keep. The Fibonacci numbers are F n equals phi to the n minus psi to the n over root five, from the auxiliary equation m squared minus m minus one equals zero.",
          do: [{text: R`$F_n = \dfrac{\phi^n - \psi^n}{\sqrt5}$, $\ \phi, \psi = \dfrac{1 \pm \sqrt5}{2}$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 7 */
    { part: 'Recurrence relations as models', k: [6], layout: 'split',
      figure: { view: [-0.6, 7.6, -400, 1700], axes: 'x' },
      beats: [
        { say: "Recurrence relations are natural models for anything that changes in steps: money each year, a population each season, a loan each month. Here's one.",
          do: [{title: 'Modelling'}, {draw: [{label: [3.5, 1300], text: '$u_0 \\to u_1 \\to u_2 \\to \\cdots$', id: 'st'}, {label: [3.5, 1000], text: '$\\text{year by year}$', id: 'st2', color: 'muted'}], at: 3}] },
        { say: "A lake holds a thousand fish. Each year the population grows by twenty percent, and then three hundred fish are caught. What happens?",
          t: R`$1000$ fish; $+20\%$ a year, then $300$ caught.`, do: [{text: R`$1000$ fish; each year $+20\%$, then $300$ caught`, id: 'q'}, {fade: 'st'}, {fade: 'st2'},
            {draw: [{rect: [[-0.35, 0], 0.7, 1000], fill: true, id: 'f0', color: 'blue'}, {label: [0, 1100], text: '$1000$', id: 'f0l'}], at: 1}, {draw: [{rect: [[0.65, 0], 0.7, 1200], id: 'f1g', color: 'green'}, {label: [1, 1300], text: '$+20\\%$', id: 'f1gl', color: 'green'}], at: 3.5}, {draw: [{rect: [[0.65, 900], 0.7, 300], fill: true, id: 'f1c', color: 'pink'}, {label: [2.4, 1050], text: '$-300$', id: 'f1cl', color: 'pink'}], at: 6}] },
        { say: "Step one: write the rule. Next year's fish are one point two times this year's, minus three hundred.", t: R`$u_{n+1} = 1.2u_n - 300$, $u_0 = 1000$`,
          do: [{math: R`u_{n+1} = 1.2u_n - 300, \quad u_0 = 1000`, id: 'm1'}, {draw: {label: [4.2, 600], text: '$1.2(1000) - 300 = 900$', id: 'f1l', color: 'muted'}, at: 2}] },
        { say: "Step two: solve it. Lambda equals one point two lambda minus three hundred, so lambda is fifteen hundred. And u n is A times one point two to the n, plus fifteen hundred.",
          t: R`$\lambda = 1.2\lambda - 300 \Rightarrow \lambda = 1500$; $u_n = A(1.2)^n + 1500$.`, do: [{math: R`u_n = A(1.2)^n + 1500`, id: 'm2'}, {fade: 'f1l'}, {draw: [{line: [[0, 1500], [1, 1500]], id: 'l15', color: 'orange', dashed: true}, {label: [5.5, 1600], text: '$\\lambda = 1500$', id: 'l15l', color: 'orange'}], at: 3}] },
        { say: "u nought equals a thousand gives A plus fifteen hundred equals a thousand, so A is minus five hundred.",
          do: [{math: R`u_n = 1500 - 500(1.2)^n`, id: 'm3'}, {box: 'm3'}, ...['f1g', 'f1gl', 'f1c', 'f1cl'].map((id) => ({fade: id})), {draw: [{seg: [[0, 1000], [0, 1500]], id: 'g0', color: 'pink'}, {label: [0.7, 1320], text: '$500$', id: 'g0l', color: 'pink'}], at: 2}], pause: 1.2 },
        { say: "Step three: use it. Fifteen hundred would be a steady population, but we're below it, and the gap grows by twenty percent every year. Look at the bars.",
          do: [...['f0', 'f0l', 'g0', 'g0l'].map((id) => ({fade: id})), {draw: {bars: {values: [1000, 900, 780, 636, 463, 256, 7], x0: 0, width: 0.7, showValues: true}, id: 'fish', color: 'blue'}},
            {draw: [1, 2, 3, 4, 5, 6].map((k) => ({seg: [[k, 1500 - 500 * 1.2 ** k + 25], [k, 1475]], id: 'gg' + k, color: 'pink'})), at: 4}] },
        { say: "When do the fish run out? Five hundred times one point two to the n passes fifteen hundred when one point two to the n passes three.",
          t: R`$500(1.2)^n > 1500 \iff 1.2^n > 3$`, do: [{clear: 'board'}, {math: R`1.2^n > 3 \iff n > \frac{\ln 3}{\ln 1.2} \approx 6.03`, id: 'm4'}, {draw: {fn: '1500-500*1.2^x', domain: [0, 6.25], id: 'mf', color: 'pink'}, at: 2}] },
        { say: "Take logs: n is more than ln three over ln one point two, about six point nought three. After six years there are only seven fish, and the model says they're gone during the seventh year.",
          do: [{text: R`$u_6 \approx 7$: the fish run out in the 7th year`, id: 'm5', tone: 'good'}, {box: 'm5'}, {draw: {point: [6.03, 0], id: 'z', color: 'yellow', label: '$n \\approx 6.03$', anchor: 'ne'}, at: 2}, {highlight: 'z', at: 6}], pause: 1.4 },
        { say: "And step four: think about the model. Fish come in whole numbers, and growth won't be exactly twenty percent. The model is a guide, not a promise.", do: [{text: 'Comment on the model: whole fish, varying growth', tone: 'muted'}, ...[1, 2, 3, 4, 5, 6].map((k) => ({fade: 'gg' + k})), {draw: [{label: [4.6, 1250], text: '$\\text{whole fish?}$', id: 'c1', color: 'muted'}, {label: [4.6, 1000], text: '$\\text{exactly } 20\\%?$', id: 'c2', color: 'muted'}], at: 1.5}] },
        { say: "Your turn. Two thousand pounds is invested at three percent a year, and a hundred pounds is added at the end of each year. Write a recurrence relation, solve it, and find the amount after ten years.",
          t: R`Your turn: $\pounds 2000$ at $3\%$ a year, $\pounds 100$ added each year. The amount after $10$ years?`,
          do: [{clear: 'figure'}, {try: R`Pause the video and try: £2000 at $3\%$ a year, with £100 added at the end of each year. Find the amount after $10$ years.`, seconds: 60}] },
        { say: "u n plus one equals one point nought three u n plus a hundred. Lambda is minus ten thousand over three. A is two thousand plus ten thousand over three, sixteen thousand over three. After ten years, that's about three thousand eight hundred and thirty four pounds and twenty two pence.",
          t: R`$u_n = \frac{16000}{3}(1.03)^n - \frac{10000}{3}$; $u_{10} \approx \pounds 3834.22$.`,
          do: [{draw: [{label: [3.5, 1400], text: '$u_{n+1} = 1.03u_n + 100$', id: 'v1'}, {label: [3.5, 1000], text: '$\\lambda = -\\tfrac{10000}{3}, \\ A = \\tfrac{16000}{3}$', id: 'v2', color: 'orange'}], at: 1}, {draw: {label: [3.5, 550], text: '$u_{10} \\approx 3834.22$', id: 'v3', color: 'green'}, at: 12}, {answer: R`$u_{10} = \tfrac{16000}{3}(1.03)^{10} - \tfrac{10000}{3} \approx 3834.22$`}], pause: 1.4 },
        { say: "The slip: the order of the steps. Here the interest comes first and the hundred pounds after. If the money were added first, the rule would be one point nought three times u n plus a hundred, a different model.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`1.03u_n + 100 \ne 1.03(u_n + 100)`, id: 'ord'}, {clear: 'figure'}, {draw: {label: [3.5, 1300], text: '$\\times 1.03, \\text{ then } +100$', id: 'o1', color: 'green'}, at: 2}, {draw: {label: [3.5, 800], text: '$+100, \\text{ then } \\times 1.03$', id: 'o2', color: 'pink'}, at: 7}] },
        { say: "So the line to keep. Write the rule from the words, solve it for a closed form, use it to answer the question, and comment on how realistic the model is.",
          do: [{text: 'Write the rule, solve it, use the closed form, and comment on the model.', id: 'take'}, {box: 'take'}, {highlight: 'o1'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 8 */
    { part: 'Proving a closed form by induction', k: [7], layout: 'split',
      figure: { view: [-0.3, 10, -1.6, 4.2], axes: false, equal: true },
      beats: [
        { say: "Last part. Suppose someone hands you a formula for a sequence. How can you be sure it's right for every n, not just the first few? Proof by induction.",
          do: [{title: 'Proof by induction'}, {draw: [...['d1', 'd2', 'd3', 'dk', 'dk1'].map((id) => dom(id, DX[id])), {seg: [[-0.2, 0], [9.6, 0]], id: 'fl', color: 'muted'}], at: 3},
            {draw: [['d1', '1'], ['d2', '2'], ['d3', '3'], ['dk', 'k'], ['dk1', 'k + 1']].map(([id, t]) => ({label: [DX[id] + 0.17, -0.6], text: '$' + t + '$', id: id + 'l'})).concat([{label: [4.7, 1.2], text: '$\\cdots$', id: 'dots1'}, {label: [8.6, 1.2], text: '$\\cdots$', id: 'dots2'}]), at: 4.5}] },
        { say: "Here's the claim. If u n plus one equals three u n minus four, and u one equals five, then u n equals three to the n plus two.",
          t: R`Prove $u_n = 3^n + 2$ for $u_{n+1} = 3u_n - 4$, $u_1 = 5$.`, do: [{math: R`u_{n+1} = 3u_n - 4, \ u_1 = 5 \;\Rightarrow\; u_n = 3^n + 2`, id: 'c'}] },
        { say: "Step one, the base case. For n equals one, three plus two is five, which is u one. True.", t: R`$n = 1$: $3^1 + 2 = 5 = u_1$ ✓`,
          do: [{math: R`n = 1: \ 3^1 + 2 = 5 = u_1`, id: 's1'}, {draw: {poly: DOM(1, 0), id: 'd1g', color: 'green'}, at: 4}, {highlight: 'd1g', at: 5}] },
        { say: "Step two, the assumption. Assume it's true for n equals k: u k equals three to the k plus two.", t: R`Assume $u_k = 3^k + 2$.`,
          do: [{math: R`\text{Assume } u_k = 3^k + 2`, id: 's2'}, {draw: {poly: DOM(5.8, 0), id: 'dkg', color: 'yellow'}, at: 2.5}, {draw: {label: [6, 3.3], text: '$\\text{assume}$', id: 'asl', color: 'yellow'}, at: 3}] },
        { say: "Step three, the inductive step. Use the recurrence relation itself. u k plus one is three u k minus four.", t: R`$u_{k+1} = 3u_k - 4$`,
          do: [{math: R`u_{k+1} = 3u_k - 4 = 3(3^k + 2) - 4`, id: 's3'}, {fade: 'asl'}, {fade: 'dk'}, fall('dkg', 5.8, 2.5)] },
        { say: "Swap in the assumption, and tidy up. Three to the k plus one, plus six minus four. That's three to the k plus one, plus two. Exactly the formula with n equals k plus one.",
          t: R`$= 3^{k+1} + 2$`, do: [{replace: 's3', math: R`u_{k+1} = 3(3^k + 2) - 4 = 3^{k+1} + 2`}, {box: 's3'}, {fade: 'dk1'}, {draw: {poly: DOM(7, 0), id: 'dk1g', color: 'green'}, at: 4}, {highlight: 'dk1g', at: 5}], pause: 1.2 },
        { say: "Step four, the conclusion, in words. If it's true for n equals k, it's true for n equals k plus one. It's true for n equals one, so it's true for every positive whole number n.",
          do: [{text: 'True for $n = 1$; true for $k$ ⇒ true for $k + 1$. So true for all $n \\ge 1$.', id: 'con', tone: 'good'}, {fade: 'd1'}, {fade: 'd2'}, {fade: 'd3'},
            {draw: [{poly: DOM(2.2, 0), id: 'd2g', color: 'green'}, {poly: DOM(3.4, 0), id: 'd3g', color: 'green'}], at: 1}, fall('d1g', 1, 6), fall('d2g', 2.2, 6.6), fall('d3g', 3.4, 7.2), fall('dk1g', 7, 7.8)] },
        { say: "So why does it work? It's like a row of dominoes. The base case knocks over the first, and the inductive step makes each one knock over the next.",
          do: [...[['d1g', 1], ['d2g', 2.2], ['d3g', 3.4], ['dkg', 5.8], ['dk1g', 7]].map(([id, x]) => fall(id, x, 0.3, 0)), {draw: {seg: [[-0.2, 3.2], [0.8, 2.2]], arrow: true, id: 'push', color: 'yellow'}, at: 2.4},
            fall('d1g', 1, 3.6), fall('d2g', 2.2, 4.4), fall('d3g', 3.4, 5.2), fall('dkg', 5.8, 6.2), fall('dk1g', 7, 7)] },
        { say: "For a second order relation, each term needs the two before it. So check two base cases, and assume the formula for both k and k plus one.",
          do: [{clear: 'all'}, {text: 'Second order: two base cases; assume for $k$ and $k + 1$', tone: 'accent'},
            {draw: [{seg: [[-0.2, 0], [9.6, 0]], id: 'fl2', color: 'muted'}, {poly: DOM(1, 0), id: 'e1', color: 'green'}, {poly: DOM(2.2, 0), id: 'e2', color: 'green'}, {label: [1.8, -0.6], text: '$1, 2$', id: 'e12l', color: 'green'}], at: 1.5},
            {draw: [{poly: DOM(5.8, 0), id: 'ek', color: 'yellow'}, {poly: DOM(7, 0), id: 'ek1', color: 'yellow'}, {poly: DOM(8.2, 0), id: 'ek2', color: 'muted'}, {label: [6.6, -0.6], text: '$k, \\ k + 1$', id: 'ekl', color: 'yellow'}, {label: [8.9, -0.6], text: '$k + 2$', id: 'ek2l'}], at: 5},
            {draw: [{seg: [[6.1, 2.7], [8.2, 2.7]], arrow: true, id: 'ar1', color: 'muted'}, {seg: [[7.45, 2.0], [8.2, 2.0]], arrow: true, id: 'ar2', color: 'muted'}], at: 7}] },
        { say: "Take u n equals three to the n plus minus two to the n, for u n plus two equals u n plus one plus six u n. Assume it for k and k plus one.",
          t: R`$u_{k+2} = u_{k+1} + 6u_k = 3^{k+1} + (-2)^{k+1} + 6 \cdot 3^k + 6(-2)^k$`,
          do: [{math: R`u_{k+2} = 3^{k+1} + (-2)^{k+1} + 6 \cdot 3^k + 6(-2)^k`, id: 't1'}] },
        { say: "Collect the threes: three plus six is nine, times three to the k. Collect the minus twos: minus two plus six is four, times minus two to the k.",
          t: R`$= 9 \cdot 3^k + 4(-2)^k = 3^{k+2} + (-2)^{k+2}$`, do: [{math: R`= 9 \cdot 3^k + 4(-2)^k = 3^{k+2} + (-2)^{k+2}`, id: 't2'}, {box: 't2'}], pause: 1.2 },
        { say: "Nine is three squared and four is minus two, squared. So it's the formula for k plus two.",
          do: [{draw: {label: [4.7, 3.6], text: '$9 = 3^2, \\quad 4 = (-2)^2$', id: 'sq', color: 'green'}, at: 0.5}, {fade: 'ek2'}, {draw: {poly: DOM(8.2, 0), id: 'ek2g', color: 'green'}, at: 3}, {highlight: 'ek2g', at: 4}] },
        { say: "Your turn. Prove by induction that if u n plus one equals two u n plus one, with u one equals three, then u n equals two to the n plus one, minus one.",
          t: R`Your turn: prove $u_n = 2^{n+1} - 1$ for $u_{n+1} = 2u_n + 1$, $u_1 = 3$.`,
          do: [{clear: 'all'}, {try: R`Pause the video and try: prove by induction that $u_n = 2^{n+1} - 1$, where $u_{n+1} = 2u_n + 1$, $u_1 = 3$.`, seconds: 60}] },
        { say: "Base case: four minus one is three. Assume u k equals two to the k plus one minus one. Then u k plus one is two times that, plus one: two to the k plus two, minus two, plus one, which is two to the k plus two, minus one. Then write the conclusion.",
          t: R`$u_{k+1} = 2(2^{k+1} - 1) + 1 = 2^{k+2} - 1$`, do: [{draw: [{seg: [[-0.2, 0], [9.6, 0]], id: 'yl', color: 'muted'}, {poly: DOM(1, 0), id: 'y1', color: 'green'}, {label: [1.17, -0.6], text: '$3$', id: 'y1l', color: 'green'}], at: 1},
            {draw: [{poly: DOM(5.8, 0), id: 'yk', color: 'yellow'}, {poly: DOM(7, 0), id: 'yk1', color: 'green'}, {label: [6, -0.6], text: '$k$', id: 'ykl', color: 'yellow'}, {label: [7.3, -0.6], text: '$k + 1$', id: 'yk1l', color: 'green'}], at: 4}, {answer: R`$u_{k+1} = 2(2^{k+1} - 1) + 1 = 2^{k+2} - 1$`}], pause: 1.4 },
        { say: "The slip that costs marks: leaving out the conclusion. Examiners want the sentence that ties the base case and the step together.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {text: 'No conclusion sentence', id: 'bad'}, {strike: 'bad'},
            {draw: [{label: [4.7, 3], text: '$\\text{base case} + \\text{step}$', id: 'w1', color: 'green'}, {seg: [[4.7, 2.4], [4.7, 1.2]], arrow: true, id: 'w12', color: 'muted'}, {label: [4.7, 0.5], text: '$\\text{so true for all } n \\ge 1$', id: 'w2', color: 'yellow'}], at: 3}] },
        { say: "So the line to keep. Check the first term, assume the formula for u k, use the recurrence relation to show it for u k plus one, and write the conclusion.",
          do: [{text: R`Base case; assume for $k$; use the recurrence to get $k + 1$; conclude.`, id: 'take'}, {box: 'take'}, {highlight: 'w2'}], pause: 1.6 }
      ] }
  ] };
})();
