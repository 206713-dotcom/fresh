/* Elements lecture: Roots of polynomials (Pearson Edexcel 9FM0, Core Pure 1 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-roots",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-6x^2+11x-6"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    -3,
    3
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     1,
     0,
     "α = 1"
    ],
    [
     2,
     0,
     "β = 2"
    ],
    [
     3,
     0,
     "γ = 3"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to learn about the roots of an equation without ever solving it. And by the end, you'll be able to build a brand new equation whose roots are, say, double the old ones, in a few lines. Here's the idea. Multiply out x minus two, times x minus three, and you get x squared minus five x plus six. The five is the sum of the roots, and the six is their product. So the coefficients have been carrying information about the roots all along.",
 "ideas": [
  "Let's start with a quadratic, a x squared plus b x plus c. Divide through by a, and compare it with x minus alpha, times x minus beta. You'll see the sum of the roots, alpha plus beta, is minus b over a. And the product, alpha beta, is c over a. Notice the minus sign on the sum. That's the one people drop.",
  "So what changes for a cubic? Well, now there are three quantities: the sum of the roots, the sum of the products in pairs, and the product of all three. They're minus b over a, c over a, and minus d over a. See the pattern? The signs alternate, minus, plus, minus, as you move along the coefficients. So you only need to remember one rule, not three.",
  "A quartic just carries the pattern on. With coefficients a, b, c, d and e, the sum of the roots is minus b over a. The sum of the pairs is c over a, and the sum of the triples is minus d over a. Here's the part that surprises people: the product of all four roots is plus e over a. That's because the signs keep alternating, so the fourth one is a plus.",
  "So how do you find something like alpha squared plus beta squared, without the roots? Well, square the sum. Alpha plus beta, all squared, gives alpha squared plus beta squared plus two alpha beta. So alpha squared plus beta squared is the sum squared, minus twice the product. Every symmetric expression can be rebuilt from sums and products like this.",
  "Here are three more you'll meet a lot, for a cubic. The sum of the squares is the sum all squared, minus twice the sum of the pairs. The sum of one over each root is the sum of the pairs, divided by the product, once you put the fractions over a common denominator. And k plus alpha, times k plus beta, times k plus gamma, expands to k cubed, plus k squared times the sum, plus k times the sum of the pairs, plus the product. Have a look at how each piece lines up with a coefficient.",
  "What about the sum of the cubes? There's a neat shortcut. Each root satisfies the equation, so you can write alpha cubed in terms of alpha squared, alpha and a constant. Do that for every root and add them up. Then the sum of the cubes comes out of sums you already know. There's also a formula: the sum cubed, minus three times the sum times the sum of pairs, plus three times the product.",
  "Now the clever part. Suppose you want an equation whose roots are two alpha, two beta and two gamma. Let w be a new root, so w equals two x, and x equals w over two. Substitute x equals w over two into the original equation, and multiply through to clear the fractions. The new equation's roots are exactly the doubled ones. And you never had to find the original roots at all.",
  "This works for any linear change. For roots alpha plus three, beta plus three and so on, w is x plus three, so substitute x equals w minus three. Expand carefully, and collect the powers of w. Then check your answer with the sum of the roots: each root went up by three, so for a cubic the sum goes up by nine. That quick check catches most slips."
 ],
 "trap": "Watch the signs. They alternate along the coefficients, so for a quartic the product of the roots is plus e over a, not minus.",
 "examples": [
  {
   "q": "The roots of $2x^4 - 3x^3 + 5x - 4 = 0$ are $\\alpha$, $\\beta$, $\\gamma$ and $\\delta$. Find $\\sum\\alpha$, $\\sum\\alpha\\beta$, $\\sum\\alpha\\beta\\gamma$ and $\\alpha\\beta\\gamma\\delta$.",
   "steps": [
    "a = 2,\\ b = -3,\\ c = 0,\\ d = 5,\\ e = -4",
    "\\sum\\alpha = \\tfrac32,\\quad \\sum\\alpha\\beta = 0",
    "\\sum\\alpha\\beta\\gamma = -\\tfrac52,\\quad \\alpha\\beta\\gamma\\delta = \\tfrac{-4}{2} = -2"
   ],
   "a": "\\tfrac32,\\ 0,\\ -\\tfrac52,\\ -2",
   "say": [
    "Read off the coefficients, and notice there's no x squared term, so c is zero.",
    "The sum is minus b over a, three halves, and the sum of pairs is c over a, which is zero.",
    "The sum of triples is minus d over a, minus five halves, and the product is e over a, minus two."
   ]
  },
  {
   "q": "The roots of $x^3 - 2x^2 + 4x - 5 = 0$ are $\\alpha$, $\\beta$ and $\\gamma$. Find $\\frac1\\alpha + \\frac1\\beta + \\frac1\\gamma$ and $(3 + \\alpha)(3 + \\beta)(3 + \\gamma)$.",
   "steps": [
    "\\sum\\alpha = 2,\\quad \\sum\\alpha\\beta = 4,\\quad \\alpha\\beta\\gamma = 5",
    "\\sum\\tfrac1\\alpha = \\dfrac{\\sum\\alpha\\beta}{\\alpha\\beta\\gamma} = \\tfrac45",
    "(3 + \\alpha)(3 + \\beta)(3 + \\gamma) = 27 + 9(2) + 3(4) + 5 = 62"
   ],
   "a": "\\tfrac45,\\ 62",
   "say": [
    "The sum is two, the sum of pairs is four, and the product is five.",
    "The sum of the reciprocals is the sum of pairs over the product: four fifths.",
    "Expand the product: twenty seven, plus nine times two, plus three times four, plus five, which is sixty two."
   ]
  },
  {
   "q": "For the same cubic, $x^3 - 2x^2 + 4x - 5 = 0$, find $\\alpha^2 + \\beta^2 + \\gamma^2$ and $\\alpha^3 + \\beta^3 + \\gamma^3$.",
   "steps": [
    "\\sum\\alpha^2 = 2^2 - 2(4) = -4",
    "\\text{Each root satisfies } \\alpha^3 = 2\\alpha^2 - 4\\alpha + 5",
    "\\sum\\alpha^3 = 2(-4) - 4(2) + 3(5) = -1"
   ],
   "a": "-4,\\ -1",
   "say": [
    "The sum of squares is two squared minus twice four: minus four. A negative sum of squares tells you some roots aren't real.",
    "Rearrange the equation: each root's cube is two times its square, minus four times the root, plus five.",
    "Add that up for all three roots, and remember the five is added three times. That gives minus one."
   ]
  },
  {
   "q": "The roots of $x^3 - 3x^2 + 2x - 5 = 0$ are $\\alpha$, $\\beta$ and $\\gamma$. Find a cubic equation with roots $\\alpha - 1$, $\\beta - 1$ and $\\gamma - 1$.",
   "steps": [
    "w = x - 1 \\Rightarrow x = w + 1",
    "(w + 1)^3 - 3(w + 1)^2 + 2(w + 1) - 5 = 0",
    "w^3 + 3w^2 + 3w + 1 - 3w^2 - 6w - 3 + 2w + 2 - 5 = 0",
    "w^3 - w - 5 = 0"
   ],
   "a": "w^3 - w - 5 = 0",
   "say": [
    "Let w be x minus one, so x is w plus one.",
    "Substitute that into the original equation.",
    "Expand each bracket carefully.",
    "Collect the terms: w cubed minus w minus five equals zero. Check: the sum of the new roots is zero, which is three, take away one for each root."
   ]
  },
  {
   "q": "The roots of $2x^2 - 6x + 3 = 0$ are $\\alpha$ and $\\beta$. Find $\\alpha^2 + \\beta^2$.",
   "steps": [
    "\\alpha + \\beta = 3,\\quad \\alpha\\beta = \\tfrac32",
    "\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta",
    "= 9 - 3 = 6"
   ],
   "a": "6"
  },
  {
   "q": "The roots of $x^3 - 6x^2 + 11x - 6 = 0$ are $\\alpha$, $\\beta$ and $\\gamma$. Write down $\\sum\\alpha$, $\\sum\\alpha\\beta$ and $\\alpha\\beta\\gamma$.",
   "steps": [
    "\\sum\\alpha = 6",
    "\\sum\\alpha\\beta = 11",
    "\\alpha\\beta\\gamma = 6"
   ],
   "a": "6,\\ 11,\\ 6"
  },
  {
   "q": "The roots of $x^2 - 5x + 2 = 0$ are $\\alpha$ and $\\beta$. Find an equation whose roots are $2\\alpha$ and $2\\beta$.",
   "steps": [
    "\\text{Substitute } x = \\tfrac w2",
    "\\tfrac{w^2}{4} - \\tfrac{5w}{2} + 2 = 0",
    "w^2 - 10w + 8 = 0"
   ],
   "a": "w^2 - 10w + 8 = 0"
  }
 ]
});

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  EL.lec.specs['fm-roots'].video = {asks: 2, scenes: [
    {part: 'Sum and product of the roots of a quadratic', k: [0], layout: 'split', figure: {view: [-0.6, 5.6, -2.6, 6.4], axes: true, grid: false, equal: false}, beats: [
      B("So today, we're going to find out things about the roots of an equation without ever solving it. And by the end, you'll be able to work out sums of squares and cubes of roots, and build a new equation whose roots are changed, in just a few lines.", [{title: 'Roots of a quadratic'}, {draw: [{point: [2, 0], id: 'pa', color: 'muted', label: R`$\alpha$`}, {point: [3, 0], id: 'pb', color: 'muted', label: R`$\beta$`}, {label: [2.5, 4.6], text: R`$\alpha + \beta = \,?\qquad \alpha\beta = \,?$`, id: 'pq'}]}]),
      B("Here's a puzzle to start. Without solving anything, what do the two roots of x squared minus five x plus six add up to? It turns out you can just read it off.", [{math: R`x^2 - 5x + 6 = 0`, id: 'q'}], {t: R`What do the roots of $x^2 - 5x + 6 = 0$ add up to?`}),
      B("Here's the curve. It crosses the axis at two and three. They add to five, and they multiply to six. Look back at the equation: there's a five and a six.", [{fade: 'pa'}, {fade: 'pb'}, {fade: 'pq'}, {draw: [{fn: 'x^2 - 5*x + c', params: {c: 6}, id: 'p'}, {point: [2, 0], id: 'r1', label: '$2$'}, {point: [3, 0], id: 'r2', label: '$3$'}]}]),
      B("That's no accident. Every parabola is symmetric about a line halfway between its roots. And for this one, that line is x equals two and a half. Twice two and a half is five, the sum.", [{draw: {line: [[2.5, 0], [2.5, 1]], dashed: true, color: 'yellow', id: 'ax', label: R`$x = 2.5$`}}]),
      B("Now watch what happens when I lift the curve up, so it misses the axis. The real roots disappear. But the line of symmetry doesn't move, so the two roots, now complex, still add up to five.", [{fade: 'r1'}, {fade: 'r2'}, {animate: {id: 'p', to: {params: {c: 8}}, dur: 2}}, {draw: {label: [4.3, -1.5], text: R`$\alpha + \beta = 5$`, id: 'ls'}}]),
      B("So why does it work in general? Suppose a quadratic with a equals one has roots alpha and beta. Then it must be x minus alpha, times x minus beta.", [{fade: 'ls'}, {animate: {id: 'p', to: {params: {c: 6}}, dur: 1.5}}, {draw: [{point: [2, 0], id: 'ra', label: R`$\alpha$`, anchor: 'nw'}, {point: [3, 0], id: 'rb', label: R`$\beta$`, anchor: 'ne'}]}, {math: R`(x - \alpha)(x - \beta) = x^2 - (\alpha + \beta)x + \alpha\beta`, id: 'd1'}], {t: R`$(x - \alpha)(x - \beta) = x^2 - (\alpha + \beta)x + \alpha\beta$.`}),
      B("Multiply out. The x term carries minus the sum of the roots, and the constant is their product.", [{highlight: 'd1'}, {highlight: 'ra'}, {highlight: 'rb'}]),
      B("For a x squared plus b x plus c, divide through by a first. Then compare the two. Minus the sum is b over a, and the product is c over a.", [{math: R`x^2 + \tfrac ba x + \tfrac ca = 0`, id: 'd2'}], {t: R`Divide by $a$: $x^2 + \tfrac ba x + \tfrac ca = 0$.`}),
      B("So here's the result. Alpha plus beta is minus b over a. And alpha beta is c over a.", [{math: R`\alpha + \beta = -\frac ba, \qquad \alpha\beta = \frac ca`, id: 'res'}, {box: 'res'}], {t: R`$\alpha + \beta = -\frac ba$ and $\alpha\beta = \frac ca$.`, pause: 1.4}),
      B("Let's use it. The roots of two x squared minus seven x plus four are alpha and beta. Find their sum and product.", [{clear: 'all'}, {title: 'Example'}, {math: R`2x^2 - 7x + 4 = 0`, id: 'e0'}, {draw: [{fn: '2*x^2 - 7*x + 4', id: 'q2'}, {point: [0.719, 0], id: 'qa', label: R`$\alpha$`, anchor: 'nw'}, {point: [2.781, 0], id: 'qb', label: R`$\beta$`, anchor: 'ne'}]}], {t: R`The roots of $2x^2 - 7x + 4 = 0$ are $\alpha$ and $\beta$.`}),
      B("Read off a equals two, b equals minus seven, and c equals four. Keep the signs with the numbers.", [{math: R`a = 2,\ b = -7,\ c = 4`, id: 'e1'}]),
      B("The sum is minus b over a, so minus minus seven over two. That's seven over two. The product is c over a, four over two, which is two.", [{math: R`\alpha + \beta = \tfrac72, \qquad \alpha\beta = 2`, id: 'e2'}, {box: 'e2'}, {draw: [{line: [[1.75, 0], [1.75, 1]], dashed: true, color: 'yellow', id: 'ax2'}, {label: [1.85, 5.9], text: R`$x = \tfrac74$`, anchor: 'e'}]}], {t: R`$\alpha + \beta = \tfrac72$, $\alpha\beta = 2$.`, pause: 1.2}),
      B("Your turn. Pause the video, and find the sum and product of the roots of three x squared plus five x minus one.", [{clear: 'figure'}, {try: R`Pause the video and try: the sum and product of the roots of $3x^2 + 5x - 1 = 0$.`, seconds: 20}], {t: R`Your turn: the sum and product of the roots of $3x^2 + 5x - 1 = 0$.`}),
      B("The sum is minus five over three, and the product is minus one third.", [{answer: R`\alpha + \beta = -\tfrac53, \quad \alpha\beta = -\tfrac13`}], {t: R`$\alpha + \beta = -\tfrac53$, $\alpha\beta = -\tfrac13$.`, pause: 1.4}),
      B("And here's the mistake. People write the sum as b over a, and drop the minus sign. That's what turns seven over two into minus seven over two.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\alpha + \beta = \frac ba`, id: 'bad'}, {strike: 'bad'}, {math: R`\alpha + \beta = -\frac ba`, id: 'good'}, {draw: [{fn: '2*x^2 - 7*x + 4', id: 'q3'}, {point: [0.719, 0], label: R`$\alpha$`, anchor: 'nw'}, {point: [2.781, 0], label: R`$\beta$`, anchor: 'ne'}, {label: [1.75, 5.6], text: R`$\alpha > 0,\ \beta > 0$`, anchor: 'c'}]}]),
      B("So here's the takeaway. Divide by a, and the coefficients are minus the sum, then the product.", [{text: R`$\alpha + \beta = -\frac ba$, $\ \alpha\beta = \frac ca$: real or complex roots alike.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Roots of a cubic', k: [1], layout: 'split', figure: {view: [-1.2, 3.8, -3, 4], axes: true, grid: false, equal: false}, beats: [
      B("Now a cubic has three roots, alpha, beta and gamma. So what can we read off its coefficients this time?", [{title: 'Roots of a cubic'}, {draw: [{fn: 'x^3 - 6*x^2 + 11*x - 6', id: 'c'}, {point: [1, 0], id: 'ga', color: 'muted', label: R`$\alpha$`}, {point: [2, 0], id: 'gb', color: 'muted', label: R`$\beta$`}, {point: [3, 0], id: 'gc', color: 'muted', label: R`$\gamma$`}]}]),
      B("Here's x cubed minus six x squared plus eleven x minus six. It crosses the axis at one, two and three.", [{fade: 'ga'}, {fade: 'gb'}, {fade: 'gc'}, {draw: [{point: [1, 0], label: '$1$'}, {point: [2, 0], label: '$2$'}, {point: [3, 0], label: '$3$'}]}], {t: R`$x^3 - 6x^2 + 11x - 6$ crosses the axis at $1$, $2$ and $3$.`}),
      B("They add to six. That's in the equation. They multiply to six, and that's there too. And what about eleven? One times two, plus two times three, plus one times three. That's eleven.", [{table: [['', 'from the roots', ''], ['sum', '$1 + 2 + 3$', '$6$'], ['pairs', '$1\\cdot2 + 2\\cdot3 + 1\\cdot3$', '$11$'], ['product', '$1 \\cdot 2 \\cdot 3$', '$6$']]}]),
      B("So why? Multiply out x minus alpha, times x minus beta, times x minus gamma. To get x squared, you pick x from two brackets and a minus root from the third. That gives minus the sum of the roots.", [{clear: 'board'}, {math: R`(x - \alpha)(x - \beta)(x - \gamma)`, id: 'd0'}]),
      B("To get x, pick x from one bracket and two minus roots from the others. Two minuses make a plus, so you get every pair multiplied: alpha beta plus beta gamma plus gamma alpha.", [{math: R`= x^3 - (\alpha + \beta + \gamma)x^2 + (\alpha\beta + \beta\gamma + \gamma\alpha)x - \alpha\beta\gamma`, id: 'd1'}], {t: R`$= x^3 - (\sum\alpha)x^2 + (\sum\alpha\beta)x - \alpha\beta\gamma$.`}),
      B("And the constant is three minus roots multiplied, so it's minus alpha beta gamma.", [{highlight: 'd1'}]),
      B("We write the sum of the pairs with a sigma: sigma alpha beta. Now divide a x cubed plus b x squared plus c x plus d by a, and compare.", [{math: R`\sum\alpha = -\frac ba, \quad \sum\alpha\beta = \frac ca, \quad \alpha\beta\gamma = -\frac da`, id: 'res'}, {box: 'res'}], {t: R`$\sum\alpha = -\frac ba$, $\sum\alpha\beta = \frac ca$, $\alpha\beta\gamma = -\frac da$.`, pause: 1.4}),
      B("See the pattern? Going along the coefficients, the signs go minus, plus, minus. That alternating sign comes straight from the minus in each bracket.", [{highlight: 'res'}, {math: R`-\ \ +\ \ -`, id: 'sg', note: 'signs alternate'}]),
      B("Let's try one. The roots of two x cubed minus five x squared plus x plus four are alpha, beta and gamma. Find the sum, the sum of the pairs, and the product.", [{clear: 'all'}, {title: 'Example'}, {math: R`2x^3 - 5x^2 + x + 4 = 0`, id: 'e0'}, {draw: [{fn: '2*x^3 - 5*x^2 + x + 4', id: 'ce'}, {point: [-0.715, 0], id: 'cr'}]}], {t: R`The roots of $2x^3 - 5x^2 + x + 4 = 0$ are $\alpha$, $\beta$, $\gamma$.`}),
      B("Here a is two, b is minus five, c is one and d is four.", [{math: R`a = 2,\ b = -5,\ c = 1,\ d = 4`, id: 'e1'}]),
      B("The sum is minus b over a, five over two. The pairs are c over a, one half. And the product is minus d over a, minus two.", [{math: R`\sum\alpha = \tfrac52, \quad \sum\alpha\beta = \tfrac12, \quad \alpha\beta\gamma = -2`, id: 'e2'}, {box: 'e2'}], {t: R`$\sum\alpha = \tfrac52$, $\sum\alpha\beta = \tfrac12$, $\alpha\beta\gamma = -2$.`, pause: 1.2}),
      B("Your turn. Pause the video, and write down all three for x cubed plus four x squared minus two x minus seven.", [{clear: 'figure'}, {try: R`Pause the video and try: $\sum\alpha$, $\sum\alpha\beta$ and $\alpha\beta\gamma$ for $x^3 + 4x^2 - 2x - 7 = 0$.`, seconds: 20}], {t: R`Your turn: $\sum\alpha$, $\sum\alpha\beta$, $\alpha\beta\gamma$ for $x^3 + 4x^2 - 2x - 7 = 0$.`}),
      B("The sum is minus four. The pairs give minus two. And the product is minus minus seven, which is seven.", [{answer: R`\sum\alpha = -4,\ \sum\alpha\beta = -2,\ \alpha\beta\gamma = 7`}], {pause: 1.4}),
      B("The usual slip is the product. For a quadratic it was plus c over a, so people write plus d over a for a cubic too. But a cubic has three minus signs multiplied, so it's minus d over a.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\alpha\beta\gamma = \frac da`, id: 'bad'}, {strike: 'bad'}, {math: R`\alpha\beta\gamma = -\frac da`, id: 'good'}]),
      B("So here's the takeaway. For a cubic, read along the coefficients with signs minus, plus, minus.", [{text: R`Cubic: $\sum\alpha = -\frac ba$, $\sum\alpha\beta = \frac ca$, $\alpha\beta\gamma = -\frac da$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Roots of a quartic', k: [2], layout: 'split', figure: {view: [-2.7, 3.6, -14, 12], axes: true, grid: false, equal: false}, beats: [
      B("A quartic has four roots: alpha, beta, gamma and delta. Do you think the pattern carries on? Let's find out.", [{title: 'Roots of a quartic'}, {draw: [{point: [-2, 0], id: 'g1', color: 'muted', label: R`$\alpha$`, anchor: 'n'}, {point: [-1, 0], id: 'g2', color: 'muted', label: R`$\beta$`, anchor: 'n'}, {point: [1, 0], id: 'g3', color: 'muted', label: R`$\gamma$`, anchor: 'n'}, {point: [3, 0], id: 'g4', color: 'muted', label: R`$\delta$`, anchor: 'n'}]}]),
      B("Here's a quartic with roots minus two, minus one, one and three.", [{fade: 'g1'}, {fade: 'g2'}, {fade: 'g3'}, {fade: 'g4'}, {draw: [{fn: '(x+2)*(x+1)*(x-1)*(x-3)', id: 'q'}, {point: [-2, 0]}, {label: [-2.45, 1.9], text: '$-2$'}, {point: [-1, 0], label: '$-1$', anchor: 'n'}, {point: [1, 0], label: '$1$', anchor: 'ne'}, {point: [3, 0], label: '$3$', anchor: 'nw'}]}]),
      B("Multiply out the four brackets, and you get x to the four, minus x cubed, minus seven x squared, plus x, plus six.", [{math: R`x^4 - x^3 - 7x^2 + x + 6`, id: 'x'}]),
      B("Now there are four things to read off. The sum of the roots. The sum of the pairs, six of them. The sum of the triples, four of them. And the product of all four.", [{table: [['', 'from the roots', 'value'], ['sum', '$-2 - 1 + 1 + 3$', '$1$'], ['pairs', '$2 - 2 - 6 - 1 - 3 + 3$', '$-7$'], ['triples', '$2 + 6 - 6 - 3$', '$-1$'], ['product', '$(-2)(-1)(1)(3)$', '$6$']]}]),
      B("Compare with the coefficients. The sum is one, and the x cubed term has minus one. The pairs are minus seven, and so is the x squared term. The triples are minus one, and the x term is plus one. The product is six, and so is the constant.", [{highlight: 'x'}]),
      B("Why? Each term comes from choosing a minus root from some of the brackets. Choose one, two, three or four of them, and the sign is minus, plus, minus, plus.", [{clear: 'board'}, {math: R`(x - \alpha)(x - \beta)(x - \gamma)(x - \delta)`}, {table: [['minus roots chosen', '1', '2', '3', '4'], ['sign', R`$(-1)^1 = -$`, R`$(-1)^2 = +$`, R`$(-1)^3 = -$`, R`$(-1)^4 = +$`]]}]),
      B("So for a x to the four, plus b x cubed, plus c x squared, plus d x, plus e, the signs keep alternating, and the product comes out as plus e over a.", [{clear: 'board'}, {math: R`\sum\alpha = -\frac ba, \quad \sum\alpha\beta = \frac ca`, id: 'r1'}, {math: R`\sum\alpha\beta\gamma = -\frac da, \quad \alpha\beta\gamma\delta = \frac ea`, id: 'r2'}, {box: 'r2'}], {t: R`$\sum\alpha = -\frac ba$, $\sum\alpha\beta = \frac ca$, $\sum\alpha\beta\gamma = -\frac da$, $\alpha\beta\gamma\delta = \frac ea$.`, pause: 1.4}),
      B("Let's use it. The roots of three x to the four, minus two x cubed, plus five x, minus six, are alpha, beta, gamma and delta. Find all four sums.", [{clear: 'all'}, {title: 'Example'}, {math: R`3x^4 - 2x^3 + 5x - 6 = 0`, id: 'e0'}, {draw: [{fn: '3*x^4 - 2*x^3 + 5*x - 6', id: 'q2'}, {point: [-1.285, 0]}, {point: [1, 0]}]}], {t: R`The roots of $3x^4 - 2x^3 + 5x - 6 = 0$ are $\alpha$, $\beta$, $\gamma$, $\delta$.`}),
      B("Watch out: there's no x squared term. So c is zero, not missing. a is three, b is minus two, c is zero, d is five, and e is minus six.", [{math: R`a = 3,\ b = -2,\ c = 0,\ d = 5,\ e = -6`, id: 'e1'}]),
      B("The sum is two thirds. The pairs are nought over three, which is zero. The triples are minus five thirds. And the product is minus six over three, minus two.", [{math: R`\sum\alpha = \tfrac23,\ \sum\alpha\beta = 0,\ \sum\alpha\beta\gamma = -\tfrac53,\ \alpha\beta\gamma\delta = -2`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find all four for x to the four, plus three x cubed, minus x squared, plus two.", [{clear: 'figure'}, {try: R`Pause the video and try: all four sums for $x^4 + 3x^3 - x^2 + 2 = 0$.`, seconds: 25}], {t: R`Your turn: all four sums for $x^4 + 3x^3 - x^2 + 2 = 0$.`}),
      B("The sum is minus three. The pairs are minus one. There's no x term, so the triples sum to zero. And the product is plus two.", [{answer: R`-3,\ -1,\ 0,\ 2`}], {pause: 1.4}),
      B("The slip here is carrying on the cubic's habit, and giving the product a minus sign. For a quartic, four minus signs multiply to a plus.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\alpha\beta\gamma\delta = -\frac ea`, id: 'bad'}, {strike: 'bad'}, {math: R`\alpha\beta\gamma\delta = +\frac ea`, id: 'good'}]),
      B("So here's the takeaway. Read along the coefficients with signs minus, plus, minus, plus, and put a zero in for any missing power.", [{text: 'Signs $-,\\ +,\\ -,\\ +$; a missing power has coefficient $0$.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Expressions in the roots of a quadratic', k: [3], layout: 'split', figure: {view: [-0.6, 5.2, -0.6, 5.2], axes: false, grid: false, equal: true}, beats: [
      B("Here's a typical question. The roots of x squared minus four x plus one are alpha and beta. Find alpha squared plus beta squared. Can we do it without finding the roots?", [{title: 'Expressions in the roots'}, {math: R`x^2 - 4x + 1 = 0: \quad \alpha^2 + \beta^2 = \;?`, id: 'q'}], {t: R`The roots of $x^2 - 4x + 1 = 0$ are $\alpha$, $\beta$. Find $\alpha^2 + \beta^2$.`}),
      B("All we know is the sum and the product. So we need to build alpha squared plus beta squared out of those.", [{math: R`\alpha + \beta = 4, \quad \alpha\beta = 1`, id: 'k'}]),
      B("Here's a picture. Draw a square with side alpha plus beta.", [{draw: [{rect: [[0, 0], 4.5, 4.5], color: 'white', id: 'sq'}, {label: [2.25, -0.4], text: R`$\alpha + \beta$`}]}]),
      B("Inside it sits a square of side alpha, and a square of side beta. That's alpha squared plus beta squared, the thing we want.", [{draw: [{rect: [[0, 0], 3, 3], fill: true, color: 'blue', label: R`$\alpha^2$`}, {rect: [[3, 3], 1.5, 1.5], fill: true, color: 'yellow', label: R`$\beta^2$`}]}]),
      B("And there are two leftover rectangles, each alpha by beta. So the big square is alpha squared plus beta squared, plus two alpha beta.", [{draw: [{rect: [[3, 0], 1.5, 3], fill: true, color: 'pink', label: R`$\alpha\beta$`, id: 'pk1'}, {rect: [[0, 3], 3, 1.5], fill: true, color: 'pink', label: R`$\alpha\beta$`, id: 'pk2'}]}]),
      B("Take the two rectangles away, and you're left with what we want. Alpha squared plus beta squared is alpha plus beta, all squared, minus two alpha beta.", [{math: R`\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta`, id: 'res'}, {box: 'res'}], {t: R`$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$.`, pause: 1.4}),
      B("The algebra says the same thing. Expand alpha plus beta, all squared, and you get alpha squared plus two alpha beta plus beta squared. Then move the two alpha beta across.", [{math: R`(\alpha + \beta)^2 = \alpha^2 + 2\alpha\beta + \beta^2`, id: 'd'}]),
      B("Now our example. Four squared, minus two times one, is fourteen.", [{clear: 'board'}, {title: 'Example'}, {math: R`\alpha^2 + \beta^2 = 4^2 - 2(1) = 14`, id: 'e1'}, {box: 'e1'}], {t: R`$\alpha^2 + \beta^2 = 4^2 - 2(1) = 14$.`, pause: 1.2}),
      B("The same idea works for other expressions. For one over alpha plus one over beta, put the fractions over a common denominator. You get alpha plus beta, over alpha beta. That's four over one, four.", [{math: R`\frac1\alpha + \frac1\beta = \frac{\alpha + \beta}{\alpha\beta} = \frac41 = 4`, id: 'e2'}], {t: R`$\frac1\alpha + \frac1\beta = \frac{\alpha + \beta}{\alpha\beta} = 4$.`}),
      B("And for alpha cubed plus beta cubed, cube the sum. Alpha plus beta, cubed, is alpha cubed plus beta cubed, plus three alpha beta, times alpha plus beta. So we subtract that.", [{math: R`\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)`, id: 'e3'}], {t: R`$\alpha^3 + \beta^3 = (\alpha + \beta)^3 - 3\alpha\beta(\alpha + \beta)$.`}),
      B("Sixty-four, minus three times one times four. That's fifty-two.", [{math: R`= 64 - 12 = 52`, id: 'e4'}, {box: 'e4'}], {pause: 1.2}),
      B("Why does this always work? Swap alpha and beta in any of these, and nothing changes. Expressions like that are called symmetric, and every symmetric one can be built from the sum and the product.", [{math: R`\alpha \leftrightarrow \beta: \quad \alpha^2 + \beta^2 \to \beta^2 + \alpha^2`, note: 'symmetric'}]),
      B("Your turn. The roots of three x squared plus two x minus four are alpha and beta. Pause the video, and find alpha squared plus beta squared.", [{clear: 'board'}, {try: R`Pause the video and try: $3x^2 + 2x - 4 = 0$. Find $\alpha^2 + \beta^2$.`, seconds: 30}], {t: R`Your turn: for $3x^2 + 2x - 4 = 0$, find $\alpha^2 + \beta^2$.`}),
      B("The sum is minus two thirds, and the product is minus four thirds. So it's four ninths, minus two times minus four thirds. That's four ninths plus twenty-four ninths, twenty-eight ninths.", [{answer: R`\left(-\tfrac23\right)^2 - 2\left(-\tfrac43\right) = \tfrac{28}9`}], {t: R`$\left(-\tfrac23\right)^2 - 2\left(-\tfrac43\right) = \tfrac49 + \tfrac{24}9 = \tfrac{28}9$.`, pause: 1.4}),
      B("And the mistake? Saying alpha squared plus beta squared is just the sum squared. The picture shows why that's wrong: you've kept the two pink rectangles.", [{title: 'The common mistake'}, {math: R`\alpha^2 + \beta^2 = (\alpha + \beta)^2`, id: 'bad'}, {strike: 'bad'}, {highlight: 'pk1'}, {highlight: 'pk2'}]),
      B("So here's the takeaway. Rewrite any symmetric expression using only the sum and the product, then substitute.", [{text: R`Rebuild it from $\alpha + \beta$ and $\alpha\beta$: $\ \alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Expressions in the roots of a cubic', k: [4], layout: 'split', figure: {view: [-0.6, 5.0, -0.8, 5.2], axes: false, grid: false, equal: true}, beats: [
      B("Now the same game with a cubic. Take x cubed minus three x squared plus five x plus two, with roots alpha, beta and gamma. We'll find three things: the sum of the squares, the sum of the reciprocals, and a product of brackets.", [{title: 'Expressions in the roots of a cubic'}, {math: R`x^3 - 3x^2 + 5x + 2 = 0`, id: 'q'}], {t: R`$x^3 - 3x^2 + 5x + 2 = 0$ has roots $\alpha$, $\beta$, $\gamma$.`}),
      B("First, read off what we know. The sum is three, the pairs sum to five, and the product is minus two.", [{math: R`\sum\alpha = 3, \quad \sum\alpha\beta = 5, \quad \alpha\beta\gamma = -2`, id: 'k'}]),
      B("For the squares, square the sum again. Alpha plus beta plus gamma, all squared, gives every square once, and every pair twice.", [{math: R`\Big(\sum\alpha\Big)^2 = \sum\alpha^2 + 2\sum\alpha\beta`, id: 'd1'}, {draw: [{rect: [[0, 0], 2, 2], fill: true, color: 'blue', label: R`$\alpha^2$`, id: 'sa'}, {rect: [[2, 2], 1.4, 1.4], fill: true, color: 'yellow', label: R`$\beta^2$`, id: 'sb'}, {rect: [[3.4, 3.4], 1, 1], fill: true, color: 'green', label: R`$\gamma^2$`, id: 'sc'}, {rect: [[2, 0], 1.4, 2], fill: true, color: 'pink', label: R`$\alpha\beta$`, id: 'p1'}, {rect: [[0, 2], 2, 1.4], fill: true, color: 'pink', label: R`$\alpha\beta$`, id: 'p2'}, {rect: [[3.4, 0], 1, 2], fill: true, color: 'pink', label: R`$\alpha\gamma$`, id: 'p3'}, {rect: [[0, 3.4], 2, 1], fill: true, color: 'pink', label: R`$\alpha\gamma$`, id: 'p4'}, {rect: [[3.4, 2], 1, 1.4], fill: true, color: 'pink', label: R`$\beta\gamma$`, id: 'p5'}, {rect: [[2, 3.4], 1.4, 1], fill: true, color: 'pink', label: R`$\beta\gamma$`, id: 'p6'}, {label: [2.2, -0.4], text: R`$\alpha + \beta + \gamma$`}]}], {t: R`$\left(\sum\alpha\right)^2 = \sum\alpha^2 + 2\sum\alpha\beta$.`}),
      B("So the sum of the squares is the sum squared, minus twice the pairs. Here that's nine minus ten. Minus one.", [{math: R`\sum\alpha^2 = 3^2 - 2(5) = -1`, id: 'd2'}, {box: 'd2'}, {fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {fade: 'p4'}, {fade: 'p5'}, {fade: 'p6'}], {t: R`$\sum\alpha^2 = 3^2 - 2(5) = -1$.`, pause: 1.2}),
      B("Wait, three squares adding to a negative number? That can only happen if some roots aren't real. So this cubic has complex roots, and we found that out without solving it.", [{text: 'A negative sum of squares: not all the roots are real.', tone: 'accent'}, {highlight: 'sa'}, {highlight: 'sb'}, {highlight: 'sc'}, {draw: {label: [2.2, 4.85], text: R`$\alpha^2 + \beta^2 + \gamma^2 = -1 < 0$`}}]),
      B("Next, the reciprocals. Put one over alpha, plus one over beta, plus one over gamma over a common denominator, alpha beta gamma.", [{clear: 'all'}, {math: R`\frac1\alpha + \frac1\beta + \frac1\gamma = \frac{\beta\gamma + \alpha\gamma + \alpha\beta}{\alpha\beta\gamma}`, id: 'r1'}, {draw: [{rect: [[0.1, 2.6], 1.4, 0.9], color: 'pink', label: R`$\beta\gamma$`, id: 'f1'}, {rect: [[1.6, 2.6], 1.4, 0.9], color: 'pink', label: R`$\alpha\gamma$`, id: 'f2'}, {rect: [[3.1, 2.6], 1.4, 0.9], color: 'pink', label: R`$\alpha\beta$`, id: 'f3'}, {seg: [[0, 2.3], [4.6, 2.3]], color: 'white'}, {rect: [[1.2, 1.1], 2.2, 0.9], color: 'blue', label: R`$\alpha\beta\gamma$`, id: 'f4'}]}]),
      B("The top is the sum of the pairs. So the answer is five over minus two, minus five halves.", [{math: R`\sum\frac1\alpha = \frac{\sum\alpha\beta}{\alpha\beta\gamma} = \frac{5}{-2} = -\frac52`, id: 'r2'}, {box: 'r2'}, {highlight: 'f1'}, {highlight: 'f2'}, {highlight: 'f3'}, {draw: [{label: [2.3, 4.0], text: R`$\sum\alpha\beta = 5$`, color: 'pink'}, {label: [2.3, 0.55], text: R`$\alpha\beta\gamma = -2$`, color: 'blue'}]}], {t: R`$\sum\frac1\alpha = \frac{\sum\alpha\beta}{\alpha\beta\gamma} = -\frac52$.`, pause: 1.2}),
      B("Last, two plus alpha, times two plus beta, times two plus gamma. Multiply it out just like the brackets in the cubic, with plus signs this time.", [{clear: 'all'}, {math: R`(k + \alpha)(k + \beta)(k + \gamma) = k^3 + k^2\sum\alpha + k\sum\alpha\beta + \alpha\beta\gamma`, id: 'p1'}, {draw: [{rect: [[-0.5, 3], 1.3, 0.9], color: 'white', label: R`$k^3$`, id: 'k1'}, {rect: [[0.9, 3], 1.3, 0.9], color: 'blue', label: R`$k^2\sum\alpha$`, id: 'k2'}, {rect: [[2.3, 3], 1.3, 0.9], color: 'pink', label: R`$k\sum\alpha\beta$`, id: 'k3'}, {rect: [[3.7, 3], 1.3, 0.9], color: 'orange', label: R`$\alpha\beta\gamma$`, id: 'k4'}]}], {t: R`$(k + \alpha)(k + \beta)(k + \gamma) = k^3 + k^2\sum\alpha + k\sum\alpha\beta + \alpha\beta\gamma$.`}),
      B("Each power of k lines up with one of our sums. Put k equals two: eight, plus four times three, plus two times five, plus minus two. That's twenty-eight.", [{math: R`= 8 + 4(3) + 2(5) - 2 = 28`, id: 'p2'}, {box: 'p2'}, {draw: [{label: [2.25, 4.4], text: R`$k = 2$`}, {rect: [[-0.5, 1.8], 1.3, 0.9], color: 'white', label: R`$8$`}, {rect: [[0.9, 1.8], 1.3, 0.9], color: 'blue', label: R`$12$`}, {rect: [[2.3, 1.8], 1.3, 0.9], color: 'pink', label: R`$10$`}, {rect: [[3.7, 1.8], 1.3, 0.9], color: 'orange', label: R`$-2$`}, {label: [2.25, 0.9], text: R`$8 + 12 + 10 - 2 = 28$`}]}], {t: R`$k = 2$: $8 + 12 + 10 - 2 = 28$.`, pause: 1.2}),
      B("Your turn. The roots of x cubed plus two x squared minus x plus four are alpha, beta and gamma. Pause the video, and find the sum of the squares, the sum of the reciprocals, and one plus alpha, times one plus beta, times one plus gamma.", [{clear: 'all'}, {try: R`Pause the video and try: for $x^3 + 2x^2 - x + 4 = 0$, find $\sum\alpha^2$, $\sum\frac1\alpha$ and $(1 + \alpha)(1 + \beta)(1 + \gamma)$.`, seconds: 45}], {t: R`Your turn: for $x^3 + 2x^2 - x + 4 = 0$, find $\sum\alpha^2$, $\sum\frac1\alpha$, $(1 + \alpha)(1 + \beta)(1 + \gamma)$.`}),
      B("The sum is minus two, the pairs minus one, the product minus four. So the squares give four plus two, six. The reciprocals give minus one over minus four, a quarter. And the brackets give one, minus two, minus one, minus four, which is minus six.", [{answer: R`\sum\alpha^2 = 6,\ \ \sum\tfrac1\alpha = \tfrac14,\ \ (1 + \alpha)(1 + \beta)(1 + \gamma) = -6`}], {pause: 1.4}),
      B("Here's the mistake to avoid. The sum of the reciprocals is not one over the sum. Fractions don't add like that.", [{title: 'The common mistake'}, {math: R`\frac1\alpha + \frac1\beta + \frac1\gamma = \frac{1}{\alpha + \beta + \gamma}`, id: 'bad'}, {strike: 'bad'}]),
      B("So here's the takeaway. Expand or combine the expression until it's made only of the sum, the pairs and the product.", [{text: R`Write it in $\sum\alpha$, $\sum\alpha\beta$ and $\alpha\beta\gamma$, then substitute.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The sum of the cubes of the roots', k: [5], layout: 'split', figure: {view: [0, 10, 0, 8], axes: false, grid: false, equal: false}, beats: [
      B("What about alpha cubed plus beta cubed plus gamma cubed? Squaring the sum gave us the squares. But cubing it makes a lot of mess. There's a much neater way.", [{title: 'The sum of the cubes'}, {draw: [{rect: [[0.1, 6.0], 1.7, 1], color: 'blue', label: R`$\alpha^3$`, id: 'a0'}, {rect: [[0.1, 4.7], 1.7, 1], color: 'blue', label: R`$\beta^3$`, id: 'b0'}, {rect: [[0.1, 3.4], 1.7, 1], color: 'blue', label: R`$\gamma^3$`, id: 'c0'}]}]),
      B("Here's the idea. Each root satisfies the equation. So for our cubic, x cubed minus three x squared plus five x plus two, alpha cubed equals three alpha squared, minus five alpha, minus two.", [{math: R`\alpha^3 = 3\alpha^2 - 5\alpha - 2`, id: 'a'}, {draw: [{rect: [[2.5, 6.0], 2.4, 1], color: 'white', label: R`$3\alpha^2$`, id: 'a1'}, {label: [2.15, 6.5], text: '$=$'}, {rect: [[5, 6.0], 2.4, 1], color: 'white', label: R`$-5\alpha$`, id: 'a2'}, {rect: [[7.5, 6.0], 2.2, 1], color: 'orange', label: R`$-2$`, id: 'a3'}]}], {t: R`$\alpha^3 = 3\alpha^2 - 5\alpha - 2$.`}),
      B("The same goes for beta and gamma. Write all three, and add them up.", [{math: R`\beta^3 = 3\beta^2 - 5\beta - 2`, id: 'b'}, {math: R`\gamma^3 = 3\gamma^2 - 5\gamma - 2`, id: 'c'}, {draw: [{rect: [[2.5, 4.7], 2.4, 1], color: 'white', label: R`$3\beta^2$`, id: 'b1'}, {label: [2.15, 5.2], text: '$=$'}, {rect: [[5, 4.7], 2.4, 1], color: 'white', label: R`$-5\beta$`, id: 'b2'}, {rect: [[7.5, 4.7], 2.2, 1], color: 'orange', label: R`$-2$`, id: 'b3'}, {rect: [[2.5, 3.4], 2.4, 1], color: 'white', label: R`$3\gamma^2$`, id: 'c1'}, {label: [2.15, 3.9], text: '$=$'}, {rect: [[5, 3.4], 2.4, 1], color: 'white', label: R`$-5\gamma$`, id: 'c2'}, {rect: [[7.5, 3.4], 2.2, 1], color: 'orange', label: R`$-2$`, id: 'c3'}]}]),
      B("On the right, we get three times the sum of the squares, minus five times the sum, minus two, three times over. So minus six.", [{math: R`\sum\alpha^3 = 3\sum\alpha^2 - 5\sum\alpha - 6`, id: 's'}, {highlight: 's'}, {draw: [{seg: [[0.1, 3.1], [9.7, 3.1]], color: 'muted'}, {rect: [[0.1, 1.8], 1.7, 1], color: 'blue', label: R`$\sum\alpha^3$`, id: 's0'}, {label: [2.15, 2.3], text: '$=$'}, {rect: [[2.5, 1.8], 2.4, 1], color: 'white', label: R`$3\sum\alpha^2$`, id: 's1'}, {rect: [[5, 1.8], 2.4, 1], color: 'white', label: R`$-5\sum\alpha$`, id: 's2'}, {rect: [[7.5, 1.8], 2.2, 1], color: 'orange', label: R`$-6$`, id: 's3'}]}, {highlight: 'a3'}, {highlight: 'b3'}, {highlight: 'c3'}, {highlight: 's3'}], {t: R`$\sum\alpha^3 = 3\sum\alpha^2 - 5\sum\alpha - 6$.`}),
      B("We found the sum of the squares last time. It was minus one. And the sum is three. So that's minus three, minus fifteen, minus six. Minus twenty-four.", [{math: R`= 3(-1) - 5(3) - 6 = -24`, id: 's2'}, {box: 's2'}, {draw: [{label: [3.7, 1.25], text: R`$-3$`}, {label: [6.2, 1.25], text: R`$-15$`}, {label: [8.6, 1.25], text: R`$-6$`}, {label: [1.0, 1.25], text: R`$-24$`, color: 'yellow'}]}], {t: R`$= 3(-1) - 5(3) - 6 = -24$.`, pause: 1.4}),
      B("Now, there's also a formula. Let's see where it comes from, using the same trick on any cubic with a equals one.", [{clear: 'all'}, {title: 'Where the formula comes from'}, {math: R`x^3 - \Big(\sum\alpha\Big)x^2 + \Big(\sum\alpha\beta\Big)x - \alpha\beta\gamma = 0`, id: 'g'}, {draw: {label: [5, 7.6], text: R`$p = \sum\alpha, \ \ q = \sum\alpha\beta, \ \ r = \alpha\beta\gamma$`}}]),
      B("Each root gives alpha cubed equals the sum times alpha squared, minus the pairs times alpha, plus the product. Add the three versions.", [{math: R`\sum\alpha^3 = \sum\alpha\sum\alpha^2 - \sum\alpha\beta\sum\alpha + 3\alpha\beta\gamma`, id: 'g1'}, {draw: [{rect: [[0.1, 6.0], 1.7, 1], color: 'blue', label: R`$\alpha^3$`}, {label: [2.15, 6.5], text: '$=$'}, {rect: [[2.5, 6.0], 2.4, 1], color: 'white', label: R`$p\alpha^2$`}, {rect: [[5, 6.0], 2.4, 1], color: 'white', label: R`$-q\alpha$`}, {rect: [[7.5, 6.0], 2.2, 1], color: 'orange', label: R`$+r$`}, {rect: [[0.1, 4.7], 1.7, 1], color: 'blue', label: R`$\beta^3$`}, {label: [2.15, 5.2], text: '$=$'}, {rect: [[2.5, 4.7], 2.4, 1], color: 'white', label: R`$p\beta^2$`}, {rect: [[5, 4.7], 2.4, 1], color: 'white', label: R`$-q\beta$`}, {rect: [[7.5, 4.7], 2.2, 1], color: 'orange', label: R`$+r$`}, {rect: [[0.1, 3.4], 1.7, 1], color: 'blue', label: R`$\gamma^3$`}, {label: [2.15, 3.9], text: '$=$'}, {rect: [[2.5, 3.4], 2.4, 1], color: 'white', label: R`$p\gamma^2$`}, {rect: [[5, 3.4], 2.4, 1], color: 'white', label: R`$-q\gamma$`}, {rect: [[7.5, 3.4], 2.2, 1], color: 'orange', label: R`$+r$`}]}, {draw: [{seg: [[0.1, 3.1], [9.7, 3.1]], color: 'muted'}, {rect: [[0.1, 1.8], 1.7, 1], color: 'blue', label: R`$\sum\alpha^3$`, id: 't0'}, {label: [2.15, 2.3], text: '$=$'}, {rect: [[2.5, 1.8], 2.4, 1], color: 'white', label: R`$p\sum\alpha^2$`, id: 't1'}, {rect: [[5, 1.8], 2.4, 1], color: 'white', label: R`$-q\sum\alpha$`, id: 't2'}, {rect: [[7.5, 1.8], 2.2, 1], color: 'orange', label: R`$+3r$`, id: 't3'}]}], {t: R`$\sum\alpha^3 = \sum\alpha\sum\alpha^2 - \sum\alpha\beta\sum\alpha + 3\alpha\beta\gamma$.`}),
      B("Then replace the sum of the squares by the sum squared minus twice the pairs, and tidy up.", [{math: R`\sum\alpha^3 = \Big(\sum\alpha\Big)^3 - 3\sum\alpha\sum\alpha\beta + 3\alpha\beta\gamma`, id: 'g2'}, {box: 'g2'}, {highlight: 't1'}], {t: R`$\sum\alpha^3 = \left(\sum\alpha\right)^3 - 3\sum\alpha\sum\alpha\beta + 3\alpha\beta\gamma$.`, pause: 1.4}),
      B("Check it on our cubic: twenty-seven, minus three times three times five, plus three times minus two. Twenty-seven minus forty-five minus six. Minus twenty-four again.", [{math: R`27 - 45 - 6 = -24`, id: 'ck'}, {draw: {label: [5, 0.9], text: R`$p = 3,\ q = 5,\ r = -2: \ \ 27 - 45 - 6 = -24$`, color: 'yellow'}}], {t: R`$27 - 45 - 6 = -24$.`}),
      B("Your turn. For x cubed plus two x squared minus x plus four, pause the video, and find the sum of the cubes of the roots. Use whichever method you like.", [{clear: 'all'}, {try: R`Pause the video and try: $\sum\alpha^3$ for $x^3 + 2x^2 - x + 4 = 0$.`, seconds: 40}], {t: R`Your turn: $\sum\alpha^3$ for $x^3 + 2x^2 - x + 4 = 0$.`}),
      B("Each root gives alpha cubed equals minus two alpha squared, plus alpha, minus four. Adding: minus two times six, plus minus two, minus twelve. That's minus twenty-six. The formula agrees: minus eight, minus six, minus twelve.", [{answer: R`-2(6) + (-2) - 12 = -26`}], {t: R`$-2(6) + (-2) - 12 = -26$; or $(-2)^3 - 3(-2)(-1) + 3(-4) = -26$.`, pause: 1.4}),
      B("The mistake with the adding method is the constant. There are three roots, so the minus two is added three times, and you get minus six. Writing just minus two loses four.", [{title: 'The common mistake'}, {math: R`\sum\alpha^3 = 3\sum\alpha^2 - 5\sum\alpha - 2`, id: 'bad'}, {strike: 'bad'}, {math: R`\ldots - 3 \times 2`, id: 'good', note: 'one for each root'}, {draw: [{rect: [[7.5, 6.0], 2.2, 1], color: 'orange', label: R`$-2$`, id: 'm1'}, {rect: [[7.5, 4.7], 2.2, 1], color: 'orange', label: R`$-2$`, id: 'm2'}, {rect: [[7.5, 3.4], 2.2, 1], color: 'orange', label: R`$-2$`, id: 'm3'}, {seg: [[7.5, 3.1], [9.7, 3.1]], color: 'muted'}, {rect: [[7.5, 1.8], 2.2, 1], color: 'orange', label: R`$-6$`, id: 'm4'}, {label: [4.2, 4.7], text: 'one for each root'}]}]),
      B("So here's the takeaway. Each root satisfies the equation, so write it for every root and add, counting the constant once for each root.", [{text: 'Write the equation for each root and add: the constant counts once per root.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Equations with roots multiplied', k: [6], layout: 'split', figure: {view: [-1.5, 7, -1.6, 1.6], axes: true, grid: false, equal: false}, beats: [
      B("Now something clever. Suppose a cubic has roots alpha, beta and gamma. Can we write down an equation whose roots are two alpha, two beta and two gamma, without ever finding the roots?", [{title: 'New roots from old: multiplying'}, {draw: {label: [3.2, 1.2], text: R`$\alpha, \beta, \gamma \ \to\ 2\alpha, 2\beta, 2\gamma$`, id: 'pv'}}]),
      B("Here's a cubic with roots one, two and three.", [{fade: 'pv'}, {draw: [{fn: '(x/s-1)*(x/s-2)*(x/s-3)', params: {s: 1}, id: 'c'}, {point: [1, 0], id: 'p1'}, {point: [2, 0], id: 'p2'}, {point: [3, 0], id: 'p3'}]}]),
      B("Doubling every root means stretching the picture sideways by a factor of two. Watch the roots slide out to two, four and six.", [{animate: {id: 'c', to: {params: {s: 2}}, dur: 2}}, {animate: {id: 'p1', to: {point: [2, 0]}, dur: 2}, at: 0}, {animate: {id: 'p2', to: {point: [4, 0]}, dur: 2}, at: 0}, {animate: {id: 'p3', to: {point: [6, 0]}, dur: 2}, at: 0}]),
      B("And from graphs, you know a sideways stretch by two means replacing x by x over two. That's the whole trick.", [{math: R`y = f(x) \ \to\ y = f\!\left(\tfrac x2\right)`, id: 's'}], {t: R`A stretch by $2$: $y = f(x)$ becomes $y = f\left(\tfrac x2\right)$.`}),
      B("Here's the reason in algebra. Call a new root w, so w equals two x. Then x equals w over two. And x has to satisfy the old equation.", [{math: R`w = 2x \ \Rightarrow\ x = \frac w2`, id: 'd1'}], {t: R`$w = 2x$, so $x = \frac w2$.`}),
      B("So put x equals w over two into the old equation. Whatever w makes that true is twice an old root.", [{math: R`\text{roots } k\alpha, k\beta, k\gamma: \text{ substitute } x = \frac wk`, id: 'res'}, {box: 'res'}], {t: R`For roots $k\alpha$, $k\beta$, $k\gamma$, substitute $x = \frac wk$.`, pause: 1.4}),
      B("Let's do one. The roots of x cubed minus three x squared plus five x plus two are alpha, beta and gamma. Find a cubic with roots two alpha, two beta and two gamma.", [{clear: 'all'}, {title: 'Example'}, {math: R`x^3 - 3x^2 + 5x + 2 = 0`, id: 'e0'}, {draw: [{fn: '(x/s)^3 - 3*(x/s)^2 + 5*(x/s) + 2', params: {s: 1}, id: 'f'}, {point: [-0.328, 0], id: 'q'}, {label: [-0.42, 0.35], text: R`$\alpha$`, anchor: 'w', id: 'la'}]}], {t: R`Find a cubic with roots $2\alpha$, $2\beta$, $2\gamma$, where $x^3 - 3x^2 + 5x + 2 = 0$.`}),
      B("Substitute x equals w over two.", [{math: R`\frac{w^3}{8} - \frac{3w^2}{4} + \frac{5w}{2} + 2 = 0`, id: 'e1'}, {animate: {id: 'f', to: {params: {s: 2}}, dur: 1.6}}, {animate: {id: 'q', to: {point: [-0.657, 0]}, dur: 1.6}, at: 0}, {fade: 'la'}, {draw: {label: [-0.75, 0.35], text: R`$2\alpha$`, anchor: 'w'}}]),
      B("Clear the fractions by multiplying everything by eight.", [{math: R`w^3 - 6w^2 + 20w + 16 = 0`, id: 'e2'}, {box: 'e2'}], {t: R`$w^3 - 6w^2 + 20w + 16 = 0$.`, pause: 1.2}),
      B("Now check it. The old sum was three, so the new sum should be six, and minus minus six is six. The pairs were five; each pair is now four times bigger, so twenty. And the product was minus two; now eight times that, minus sixteen. All good.", [{highlight: 'e2'}, {math: R`\textstyle\sum = 2(3) = 6, \ \ \sum\alpha\beta = 4(5) = 20, \ \ \alpha\beta\gamma = 8(-2) = -16`, id: 'ck'}]),
      B("Your turn. The roots of two x cubed plus x squared minus three x plus one are alpha, beta and gamma. Pause the video, and find a cubic with integer coefficients whose roots are three alpha, three beta and three gamma.", [{clear: 'all'}, {try: R`Pause the video and try: roots $3\alpha$, $3\beta$, $3\gamma$ for $2x^3 + x^2 - 3x + 1 = 0$.`, seconds: 40}], {t: R`Your turn: a cubic with roots $3\alpha$, $3\beta$, $3\gamma$, where $2x^3 + x^2 - 3x + 1 = 0$.`}),
      B("Substitute x equals w over three, then multiply by twenty-seven. You get two w cubed, plus three w squared, minus twenty-seven w, plus twenty-seven, equals zero.", [{answer: R`2w^3 + 3w^2 - 27w + 27 = 0`}], {pause: 1.4}),
      B("The usual slip is going the wrong way, and substituting x equals two w. That gives roots that are halved, not doubled.", [{title: 'The common mistake'}, {math: R`\text{roots } 2\alpha: \ x = 2w`, id: 'bad'}, {strike: 'bad'}, {math: R`x = \frac w2`, id: 'good'}]),
      B("So here's the takeaway. Write the new root w in terms of x, turn it round to get x in terms of w, and substitute.", [{text: R`New root $w = kx$, so substitute $x = \frac wk$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Equations with roots shifted', k: [7], layout: 'split', figure: {view: [-1.1, 5, -1.6, 1.6], axes: true, grid: false, equal: false}, beats: [
      B("Now any linear change. What if we want roots alpha plus one, beta plus one and gamma plus one? The same idea works.", [{title: 'New roots from old: any linear change'}, {draw: {label: [2.3, 1.2], text: R`$\alpha, \beta, \gamma \ \to\ \alpha + 1, \beta + 1, \gamma + 1$`, id: 'pv'}}]),
      B("Take the cubic with roots one, two and three again. Adding one to every root slides the whole curve one to the right.", [{fade: 'pv'}, {draw: [{fn: '(x-h-1)*(x-h-2)*(x-h-3)', params: {h: 0}, id: 'c'}, {point: [1, 0], id: 'p1'}, {point: [2, 0], id: 'p2'}, {point: [3, 0], id: 'p3'}]}, {animate: {id: 'c', to: {params: {h: 1}}, dur: 2}}, {animate: {id: 'p1', to: {point: [2, 0]}, dur: 2}, at: 0.25}, {animate: {id: 'p2', to: {point: [3, 0]}, dur: 2}, at: 0.25}, {animate: {id: 'p3', to: {point: [4, 0]}, dur: 2}, at: 0.25}]),
      B("A shift one to the right means replacing x by x minus one. So again, we just substitute.", [{math: R`w = x + 1 \ \Rightarrow\ x = w - 1`, id: 'd1'}], {t: R`$w = x + 1$, so $x = w - 1$.`}),
      B("In general, let w be the new root, rearrange to get x in terms of w, and put that into the original equation.", [{math: R`\text{roots } \alpha + c: \text{ substitute } x = w - c`, id: 'res'}, {box: 'res'}], {t: R`For roots $\alpha + c$, substitute $x = w - c$.`, pause: 1.4}),
      B("Let's do it. For x cubed minus three x squared plus five x plus two, find a cubic with roots alpha plus one, beta plus one and gamma plus one.", [{clear: 'all'}, {title: 'Example'}, {math: R`(w - 1)^3 - 3(w - 1)^2 + 5(w - 1) + 2 = 0`, id: 'e0'}, {draw: [{fn: '(x-h)^3 - 3*(x-h)^2 + 5*(x-h) + 2', params: {h: 0}, id: 'f'}, {point: [-0.328, 0], id: 'q'}, {label: [-0.42, 0.35], text: R`$\alpha$`, anchor: 'w', id: 'la'}]}], {t: R`Substitute $x = w - 1$: $(w - 1)^3 - 3(w - 1)^2 + 5(w - 1) + 2 = 0$.`}),
      B("Expand each piece. w minus one, cubed, is w cubed minus three w squared plus three w minus one. Minus three times w minus one, squared, is minus three w squared plus six w minus three.", [{math: R`w^3 - 3w^2 + 3w - 1 - 3w^2 + 6w - 3 + 5w - 5 + 2`, id: 'e1'}]),
      B("Now collect the powers of w. There's one w cubed, minus six w squared, fourteen w, and minus seven.", [{math: R`w^3 - 6w^2 + 14w - 7 = 0`, id: 'e2'}, {box: 'e2'}, {animate: {id: 'f', to: {params: {h: 1}}, dur: 1.6}}, {animate: {id: 'q', to: {point: [0.672, 0]}, dur: 1.6}, at: 0}, {fade: 'la'}, {draw: {label: [0.8, -0.35], text: R`$\alpha + 1$`, anchor: 'e'}}], {t: R`$w^3 - 6w^2 + 14w - 7 = 0$.`, pause: 1.2}),
      B("Check with the sum. Each root went up by one, so the sum went up by three, from three to six. And six is what the new equation says. It's a quick check that catches most slips.", [{math: R`\text{new sum} = 3 + 3 = 6`, id: 'ck1'}, {highlight: 'e2'}]),
      B("You can check the constant too. The new product is one plus alpha, times one plus beta, times one plus gamma. Using last part's bracket formula, that's one plus three plus five minus two. Seven, so the constant is minus seven.", [{math: R`(1 + \alpha)(1 + \beta)(1 + \gamma) = 1 + 3 + 5 - 2 = 7`, id: 'ck2'}]),
      B("Your turn. The roots of x cubed plus two x squared minus x plus four are alpha, beta and gamma. Pause the video, and find a cubic with roots alpha minus two, beta minus two and gamma minus two.", [{clear: 'all'}, {try: R`Pause the video and try: roots $\alpha - 2$, $\beta - 2$, $\gamma - 2$ for $x^3 + 2x^2 - x + 4 = 0$.`, seconds: 45}], {t: R`Your turn: roots $\alpha - 2$, $\beta - 2$, $\gamma - 2$, where $x^3 + 2x^2 - x + 4 = 0$.`}),
      B("Here w is x minus two, so substitute x equals w plus two. Expanding and collecting gives w cubed plus eight w squared plus nineteen w plus eighteen equals zero. Check: the sum went from minus two to minus eight.", [{answer: R`w^3 + 8w^2 + 19w + 18 = 0`}], {pause: 1.4}),
      B("The mistake is substituting in the wrong direction. For roots alpha plus one, people put x equals w plus one. That moves the roots down by one instead of up.", [{title: 'The common mistake'}, {math: R`\text{roots } \alpha + 1: \ x = w + 1`, id: 'bad'}, {strike: 'bad'}, {math: R`x = w - 1`, id: 'good'}]),
      B("So here's the takeaway. Write w in terms of x, rearrange for x, substitute, expand carefully, and check the new sum of the roots.", [{text: 'Rearrange for $x$, substitute, expand, then check the sum of the new roots.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]}
  ]};
})();
