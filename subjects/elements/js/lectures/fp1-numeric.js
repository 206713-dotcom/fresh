/* Elements lecture: Numerical methods (Pearson Edexcel 9FM0, Further Pure 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-numeric",
 "viz": [
  "plot",
  {
   "f": [
    "2*e^x-x-1"
   ],
   "x": [
    0,
    1.1
   ],
   "y": [
    0.5,
    4
   ],
   "sx": 0.25,
   "sy": 0.5,
   "pts": [
    [
     0,
     1
    ],
    [
     0.25,
     1.25
    ],
    [
     0.5,
     1.625
    ],
    [
     0.75,
     2.156
    ],
    [
     1,
     2.883
    ]
   ],
   "poly": true
  }
 ],
 "iv": {
  "4": [
   "plot",
   {
    "f": [
     "x^3"
    ],
    "x": [
     -0.2,
     2.2
    ],
    "y": [
     -1,
     9
    ],
    "sx": 0.5,
    "sy": 2,
    "shade": [
     0,
     0,
     2
    ]
   }
  ]
 },
 "hook": "So today, we're going to solve problems that have no neat answer, by taking lots of tiny steps. And by the end, you'll be able to estimate the solution of a differential equation, and the value of an integral, as accurately as you need. Here's the idea. If you know where you are, and which way the curve is heading, you can take a small step in that direction. Then look again, and take another step. Leonhard Euler described this method in the 1760s, and computers still use ideas like it every day.",
 "ideas": [
  "Euler's method follows the tangent. You know the current point, and the gradient there from the differential equation. So step forward by h in x, and by h times the gradient in y. That gives the next y as the current y, plus h times the gradient at the current point. Have a look: on a curving graph, each step drifts off the curve a little. So smaller steps give better accuracy, but you need more of them.",
  "Can we do better? The midpoint method uses the gradient in the middle of a double step. So the next y is the previous y, plus two h times the gradient at the current point. Notice it needs two earlier values, so you usually take the first step with Euler's method. It's usually more accurate, because the gradient in the middle is a fairer average.",
  "For a second order equation, we need an approximation for the second derivative too. The second derivative at x r is about y r plus one, minus two y r, plus y r minus one, all over h squared. Think of it as the change in gradient across two little steps. Rearrange it to make y r plus one the subject, and you can march forward step by step.",
  "So how do you start? Usually you're given y nought and the gradient at x nought, but the formula wants y minus one, a step behind the start. Use the central difference: the gradient at nought is about y one minus y minus one, over two h. That lets you replace y minus one. Then the second derivative formula gives y one, and after that every step is routine.",
  "Now integrals. Simpson's rule fits a parabola through each pair of strips, instead of a straight line. The formula is h over three, times the first and last ordinates, plus four times the odd ones, plus twice the even ones. It needs an even number of strips. And here's the surprise: even though it uses parabolas, it's exact for cubics too."
 ],
 "trap": "Simpson's rule needs an even number of strips, so an odd number of ordinates. Check that before you start.",
 "examples": [
  {
   "q": "Use Euler's method with $h = 0.25$ on $y' = x + y$, $y(0) = 1$, to estimate $y(0.5)$.",
   "steps": [
    "y_1 = 1 + 0.25(0 + 1) = 1.25",
    "y_2 = 1.25 + 0.25(0.25 + 1.25) = 1.625"
   ],
   "a": "1.625"
  },
  {
   "q": "For $y' = x + y$ with $h = 0.25$, $y_0 = 1$ and $y_1 = 1.25$, use the midpoint method to estimate $y_2$.",
   "steps": [
    "y_2 = y_0 + 2h\\left(\\dfrac{dy}{dx}\\right)_1",
    "= 1 + 0.5(0.25 + 1.25) = 1.75"
   ],
   "a": "1.75"
  },
  {
   "q": "$\\dfrac{d^2y}{dx^2} = -y$, with $y = 1$ and $\\dfrac{dy}{dx} = 0$ at $x = 0$. Use $\\left(\\dfrac{d^2y}{dx^2}\\right)_r \\approx \\dfrac{y_{r+1} - 2y_r + y_{r-1}}{h^2}$ and $\\left(\\dfrac{dy}{dx}\\right)_0 \\approx \\dfrac{y_1 - y_{-1}}{2h}$, with $h = 0.1$, to estimate $y$ at $x = 0.1$ and $x = 0.2$.",
   "steps": [
    "\\left(\\dfrac{dy}{dx}\\right)_0 \\approx \\dfrac{y_1 - y_{-1}}{0.2} = 0 \\Rightarrow y_{-1} = y_1",
    "\\dfrac{y_1 - 2y_0 + y_{-1}}{0.01} = -y_0 \\Rightarrow 2y_1 - 2 = -0.01 \\Rightarrow y_1 = 0.995",
    "\\dfrac{y_2 - 2y_1 + y_0}{0.01} = -y_1 \\Rightarrow y_2 = 2(0.995) - 1 - 0.01(0.995) = 0.980"
   ],
   "a": "y_1 = 0.995,\\ y_2 = 0.980",
   "say": [
    "The gradient at the start is zero, so y minus one equals y one.",
    "Use the second derivative formula at the start, and solve: y one is nought point nine nine five.",
    "Step on with the same formula at x r equals nought point one: y two is nought point nine eight nought."
   ]
  },
  {
   "q": "Use Simpson's rule with 4 strips to estimate $\\displaystyle\\int_1^2 \\ln x\\,dx$, to 4 decimal places.",
   "steps": [
    "h = 0.25: \\ y = 0,\\ 0.22314,\\ 0.40547,\\ 0.55962,\\ 0.69315",
    "\\tfrac{0.25}{3}\\left[0 + 4(0.22314 + 0.55962) + 2(0.40547) + 0.69315\\right]",
    "= 0.3863"
   ],
   "a": "0.3863",
   "say": [
    "Four strips means h is nought point two five, and five ordinates.",
    "Ends once, odd ones times four, the even one times two.",
    "That gives nought point three eight six three. The exact value is two l n two minus one, so it's very close."
   ]
  },
  {
   "q": "Use Simpson's rule with $2$ strips to estimate $\\int_0^2 x^3\\,dx$.",
   "steps": [
    "h = 1: \\ y_0 = 0,\\ y_1 = 1,\\ y_2 = 8",
    "\\tfrac13\\left[0 + 4(1) + 8\\right] = 4",
    "\\text{Exactly right, because Simpson's rule is exact for cubics}"
   ],
   "a": "4"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  EL.lec.specs['fp1-numeric'].video = { asks: 2, scenes: [
    { part: "Euler's method", k: [0],
      layout: 'split', figure: { view: [-0.1, 1.65, -0.2, 4.8], axes: true },
      beats: [
        { say: "So today, we're going to solve differential equations and integrals with numbers, step by step, when there's no formula to be found. And by the end, you'll be able to use Euler's method, the midpoint method, a method for second order equations, and Simpson's rule.",
          do: [{title: "Euler's method"}, {draw: {fn: 'exp(x)', color: 'muted', dashed: true, domain: [0, 1.55], id: 'pv'}}] },
        { say: "Here's the situation. Most differential equations in the real world can't be solved exactly. But we still want answers. So how do we get numbers out of an equation like d y by d x equals y?",
          t: "How do we get numbers out of $\\frac{dy}{dx} = y$ without solving it?",
          do: [{text: 'Most differential equations have no exact solution. We still want numbers.', tone: 'muted'}, {math: R`\frac{dy}{dx} = y`, id: 'de'}, {draw: [{seg: [[0.63, 0.88], [0.87, 1.12]], color: 'muted', id: 'sm1'}, {seg: [[0.63, 1.76], [0.87, 2.24]], color: 'muted', id: 'sm2'}, {seg: [[0.63, 2.64], [0.87, 3.36]], color: 'muted', id: 'sm3'}]}] },
        { say: "Here's the idea. We know where we start: when x is zero, y is one. And the equation tells us the gradient there. It's y, which is one.",
          t: "Start at $(0, 1)$, where the gradient is $y = 1$.",
          do: [{fade: 'pv'}, {fade: 'sm1'}, {fade: 'sm2'}, {fade: 'sm3'}, {draw: {point: [0, 1], label: '$(0, 1)$', id: 'p0'}}] },
        { say: "So let's walk along that gradient for a little step, h equals nought point five. We go up nought point five times one, and land at one point five.",
          t: "Step $h = 0.5$ along gradient 1: $y = 1 + 0.5 \\times 1 = 1.5$.",
          do: [{draw: [{seg: [[0, 1], [0.5, 1.5]], color: 'yellow', id: 'e1'}, {point: [0.5, 1.5], color: 'yellow'}]}] },
        { say: "Now we're at a new point, with a new gradient, one point five. Take another step. And another. Each step follows the gradient where it starts.",
          do: [{draw: [{seg: [[0.5, 1.5], [1, 2.25]], color: 'yellow'}, {point: [1, 2.25], color: 'yellow'}, {seg: [[1, 2.25], [1.5, 3.375]], color: 'yellow'}, {point: [1.5, 3.375], color: 'yellow', label: '$3.375$', anchor: 's'}]}] },
        { say: "That's Euler's method. In symbols: the next y is the current y, plus h times the gradient at the current point.",
          t: "$y_{r+1} \\approx y_r + h\\left(\\frac{dy}{dx}\\right)_r$.",
          do: [{math: R`y_{r+1} \approx y_r + h\left(\frac{dy}{dx}\right)_r`, id: 'eu'}, {box: 'eu'}], pause: 1.4 },
        { say: "Why does it work? Because the gradient is roughly the rise over the run. Rise over h is about the gradient, so the rise is about h times the gradient.",
          t: "$\\frac{y_{r+1} - y_r}{h} \\approx \\left(\\frac{dy}{dx}\\right)_r$.",
          do: [{math: R`\frac{y_{r+1} - y_r}{h} \approx \left(\frac{dy}{dx}\right)_r`, id: 'why'}] },
        { say: "Now the true solution is y equals e to the x. Let's draw it. See how Euler's steps fall below it? The curve keeps bending upwards, and a straight step can't keep up.",
          t: "The true solution is $y = e^x$; the steps fall below it.",
          do: [{draw: {fn: 'exp(x)', color: 'blue', domain: [0, 1.6], label: '$e^x$'}}] },
        { say: "The fix is smaller steps. Here's h equals nought point two five. Closer. Halve the step, and the error roughly halves too.",
          do: [{draw: {seg: [[0, 1], [0.25, 1.25], [0.5, 1.5625], [0.75, 1.9531], [1, 2.4414], [1.25, 3.0518], [1.5, 3.8147]], color: 'green'}}], pause: 1 },
        { say: "Let's do one properly. d y by d x equals y minus x, and y is two when x is zero. Use Euler's method with h equals nought point one to estimate y at nought point three.",
          t: "$\\frac{dy}{dx} = y - x$, $y(0) = 2$, $h = 0.1$. Estimate $y(0.3)$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: '$\\dfrac{dy}{dx} = y - x$, $y = 2$ when $x = 0$. Use $h = 0.1$ to estimate $y$ at $x = 0.3$.'}, {draw: {point: [0, 2], label: '$(0, 2)$', anchor: 'nw'}}] },
        { say: "Step one. At zero, two, the gradient is two minus zero, two. So y one is two plus nought point one times two, which is two point two.",
          t: "$y_1 = 2 + 0.1(2 - 0) = 2.2$.",
          do: [{math: R`y_1 = 2 + 0.1(2 - 0) = 2.2`, id: 's1'}, {draw: [{seg: [[0, 2], [0.1, 2.2]], color: 'yellow'}, {point: [0.1, 2.2], color: 'yellow'}]}] },
        { say: "Step two. Now x is nought point one and y is two point two. The gradient is two point one. So y two is two point two plus nought point two one, two point four one.",
          t: "$y_2 = 2.2 + 0.1(2.2 - 0.1) = 2.41$.",
          do: [{math: R`y_2 = 2.2 + 0.1(2.2 - 0.1) = 2.41`, id: 's2'}, {draw: [{seg: [[0.1, 2.2], [0.2, 2.41]], color: 'yellow'}, {point: [0.2, 2.41], color: 'yellow'}]}] },
        { say: "Step three. The gradient is two point four one minus nought point two, which is two point two one. So y three is two point four one plus nought point two two one. That's two point six three one.",
          t: "$y_3 = 2.41 + 0.1(2.41 - 0.2) = 2.631$.",
          do: [{math: R`y_3 = 2.41 + 0.1(2.41 - 0.2) = 2.631`, id: 's3'}, {box: 's3'}, {draw: [{seg: [[0.2, 2.41], [0.3, 2.631]], color: 'yellow'}, {point: [0.3, 2.631], color: 'yellow', label: '$2.631$', anchor: 'se'}]}], pause: 1.4 },
        { say: "The exact answer is two point six five, to three significant figures. So Euler is a little low again, for the same reason: the curve bends up.",
          t: "The exact value is $1.3 + e^{0.3} = 2.650$ (4 s.f.).",
          do: [{text: 'Exact: $1.3 + e^{0.3} = 2.650$. Euler is a little low.', tone: 'muted'}, {draw: [{fn: 'x + 1 + exp(x)', domain: [0, 0.9], color: 'blue', label: '$y = x + 1 + e^x$', labelAt: 0.7, anchor: 'se'}, {point: [0.3, 2.6499], color: 'blue', label: '$2.650$', anchor: 'nw'}]}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $\\dfrac{dy}{dx} = xy$, $y = 2$ when $x = 1$. Use Euler\'s method with $h = 0.1$ to estimate $y$ at $x = 1.2$.', seconds: 40}] },
        { say: "y one is two plus nought point one times one times two, which is two point two. Then y two is two point two plus nought point one times one point one times two point two. That's two point two plus nought point two four two, two point four four two.",
          t: "$y_1 = 2.2$, $y_2 = 2.2 + 0.1(1.1)(2.2) = 2.442$.",
          do: [{answer: '$y_1 = 2.2$, $y_2 = 2.442$'}, {draw: [{fn: '2*exp((x^2 - 1)/2)', domain: [1, 1.5], color: 'blue', label: 'exact', labelAt: 1.4}, {point: [1, 2]}, {seg: [[1, 2], [1.1, 2.2], [1.2, 2.442]], color: 'yellow'}, {point: [1.2, 2.442], color: 'yellow', label: '$2.442$', anchor: 'se'}]}], pause: 1.4 },
        { say: "The common slip: forgetting to move x along. In step two, the gradient uses x equals one point one, not one.",
          t: "Use $x_1 = 1.1$ in step two, not $x_0 = 1$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`y_2 = 2.2 + 0.1(1)(2.2)`, id: 'bad'}, {strike: 'bad'}, {math: R`y_2 = 2.2 + 0.1(1.1)(2.2)`, id: 'ok'}] },
        { say: "The takeaway. Euler takes a step h along the gradient where you are. Smaller steps, better answers.",
          do: [{text: 'Step along the gradient where you are. Smaller $h$, better answer.', id: 'take', tone: 'accent'}, {box: 'take'}, {clear: 'figure'}, {draw: [{fn: 'exp(x)', color: 'blue', domain: [0, 1.6], label: '$e^x$'}, {seg: [[0, 1], [0.5, 1.5], [1, 2.25], [1.5, 3.375]], color: 'yellow', label: '$h = 0.5$', labelAt: 0.6, anchor: 'se'}, {seg: [[0, 1], [0.25, 1.25], [0.5, 1.5625], [0.75, 1.9531], [1, 2.4414], [1.25, 3.0518], [1.5, 3.8147]], color: 'green'}]}], pause: 1.4 }
      ] },

    { part: 'The midpoint method', k: [1], layout: 'split', figure: { view: [-0.1, 1.9, 0.5, 6], axes: true }, beats: [
        { say: "Euler uses the gradient at the start of a step. But the curve keeps changing as you go. Is there a better gradient to use?",
          do: [{title: 'The midpoint method'}, {draw: {fn: 'exp(x)', color: 'blue'}}] },
        { say: "Here's a picture. Take three points on a curve, a step h apart. Call them r minus one, r and r plus one.",
          t: "Three points, $h$ apart: $x_{r-1}$, $x_r$, $x_{r+1}$.",
          do: [{draw: [{point: [0.4, 1.4918], label: '$y_{r-1}$', anchor: 'nw'}, {point: [1, 2.7183], label: '$y_r$', anchor: 'se'}, {point: [1.6, 4.953], label: '$y_{r+1}$', anchor: 'nw'}]}] },
        { say: "Now the chord from the first point to the last. And the tangent at the middle point. Look: they're almost parallel.",
          do: [{draw: [{seg: [[0.4, 1.4918], [1.6, 4.953]], color: 'yellow', id: 'ch', label: 'chord', labelAt: 0.8, anchor: 'nw'}, {line: [[1, 2.7183], [1.5, 4.0774]], color: 'green', dashed: true, id: 'tg', label: 'tangent'}]}] },
        { say: "That's the key fact. The gradient at the middle of an interval is a very good match for the chord across the whole interval. Much better than the gradient at one end.",
          do: [{text: 'The gradient in the middle matches the chord across the interval.', id: 'k', tone: 'accent'}, {highlight: 'ch'}, {highlight: 'tg'}] },
        { say: "So the chord's gradient, y r plus one minus y r minus one, over two h, is about the gradient at r. Rearrange, and we get the midpoint formula.",
          t: "$\\frac{y_{r+1} - y_{r-1}}{2h} \\approx \\left(\\frac{dy}{dx}\\right)_r$.",
          do: [{math: R`\frac{y_{r+1} - y_{r-1}}{2h} \approx \left(\frac{dy}{dx}\right)_r`, id: 'c1'}] },
        { say: "y r plus one is about y r minus one, plus two h times the gradient at r.",
          t: "$y_{r+1} \\approx y_{r-1} + 2h\\left(\\frac{dy}{dx}\\right)_r$.",
          do: [{math: R`y_{r+1} \approx y_{r-1} + 2h\left(\frac{dy}{dx}\right)_r`, id: 'mp'}, {box: 'mp'}], pause: 1.4 },
        { say: "In words: jump from the point before, over the point you're at, using the gradient in the middle. A jump of two h.",
          do: [{draw: {seg: [[0.4, 1.4918], [1.6, 4.7537]], color: 'pink', arrow: true, label: 'jump $2h$', labelAt: 0.55, anchor: 'se', id: 'jp'}}] },
        { say: "There's one catch. To use it, you need two previous values. At the very start you only have y nought. So the first step, y one, comes from Euler's method.",
          t: "Start with Euler to get $y_1$; then use the midpoint formula.",
          do: [{text: 'First step: Euler gives $y_1$. Then the midpoint formula takes over.'}, {math: R`y_1 = y_0 + h\left(\tfrac{dy}{dx}\right)_0`, id: 'e1'}] },
        { say: "Let's redo our example. d y by d x equals y minus x, y is two at zero, h is nought point one. Estimate y at nought point three.",
          t: "$\\frac{dy}{dx} = y - x$, $y(0) = 2$, $h = 0.1$: estimate $y(0.3)$ with the midpoint method.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: '$\\dfrac{dy}{dx} = y - x$, $y = 2$ when $x = 0$, $h = 0.1$. Estimate $y$ at $x = 0.3$ by the midpoint method.'}, {draw: {point: [0, 2]}}] },
        { say: "Euler first. y one is two point two, exactly as before.",
          t: "Euler: $y_1 = 2.2$.",
          do: [{math: R`y_1 = 2 + 0.1(2) = 2.2`, id: 's1'}, {draw: [{seg: [[0, 2], [0.1, 2.2]], color: 'green'}, {point: [0.1, 2.2], color: 'green'}]}] },
        { say: "Now the midpoint method. y two is y nought plus two h times the gradient at the first point. That's two plus nought point two times two point two minus nought point one. Two point four two.",
          t: "$y_2 = y_0 + 0.2(2.2 - 0.1) = 2.42$.",
          do: [{math: R`y_2 = 2 + 0.2(2.2 - 0.1) = 2.42`, id: 's2'}, {draw: [{seg: [[0, 2], [0.2, 2.42]], color: 'pink', arrow: true}, {point: [0.2, 2.42], color: 'pink'}]}] },
        { say: "Then y three is y one plus two h times the gradient at the second point. Two point two plus nought point two times two point four two minus nought point two. That's two point six four four.",
          t: "$y_3 = y_1 + 0.2(2.42 - 0.2) = 2.644$.",
          do: [{math: R`y_3 = 2.2 + 0.2(2.42 - 0.2) = 2.644`, id: 's3'}, {box: 's3'}, {draw: [{seg: [[0.1, 2.2], [0.3, 2.644]], color: 'pink', arrow: true}, {point: [0.3, 2.644], color: 'pink', label: '$y_3 = 2.644$', anchor: 'se'}]}], pause: 1.4 },
        { say: "Compare. Euler gave two point six three one. Midpoint gives two point six four four. And the truth is two point six five. Same effort, much closer.",
          t: "Euler $2.631$, midpoint $2.644$, exact $2.650$.",
          do: [{table: [['Euler', 'midpoint', 'exact'], ['$2.631$', '$2.644$', '$2.650$']]}, {draw: {fn: 'x + 1 + exp(x)', domain: [0, 1.2], color: 'blue', label: 'exact', labelAt: 1}}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $\\dfrac{dy}{dx} = xy$, $y = 2$ when $x = 1$, $h = 0.1$. Use Euler for $y_1$, then the midpoint method to estimate $y$ at $x = 1.2$.', seconds: 40}] },
        { say: "Euler gives y one equals two point two. Then y two is y nought plus nought point two times one point one times two point two. That's two plus nought point four eight four, two point four eight four. The exact value is two point four nine two.",
          t: "$y_1 = 2.2$; $y_2 = 2 + 0.2(1.1)(2.2) = 2.484$.",
          do: [{answer: '$y_1 = 2.2$, $y_2 = 2.484$'}, {draw: [{fn: '2*exp((x^2 - 1)/2)', domain: [1, 1.6], color: 'blue', label: 'exact', labelAt: 1.5}, {point: [1, 2]}, {seg: [[1, 2], [1.1, 2.2]], color: 'green'}, {seg: [[1, 2], [1.2, 2.484]], color: 'pink', arrow: true}, {point: [1.2, 2.484], color: 'pink', label: '$2.484$', anchor: 'se'}]}], pause: 1.4 },
        { say: "The classic slip: starting the jump from y r instead of y r minus one. The midpoint step jumps from the point before.",
          t: "Not $y_r + 2h(\\ldots)$: it is $y_{r-1} + 2h(\\ldots)$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`y_{r+1} = y_r + 2h\left(\tfrac{dy}{dx}\right)_r`, id: 'bad'}, {strike: 'bad'}, {math: R`y_{r+1} = y_{r-1} + 2h\left(\tfrac{dy}{dx}\right)_r`, id: 'ok'},
               {draw: [{fn: 'exp(x)', color: 'blue'}, {point: [0.4, 1.4918], label: '$y_{r-1}$', anchor: 'nw'}, {point: [1, 2.7183], label: '$y_r$', anchor: 'se'}, {seg: [[0.4, 1.4918], [1.6, 4.7537]], color: 'green', arrow: true}, {seg: [[1, 2.7183], [1.6, 5.98]], color: 'pink', dashed: true, label: 'from $y_r$: too far', labelAt: 0.4, anchor: 'nw'}]}] },
        { say: "The takeaway. Jump two h from the point before, using the gradient in the middle. Start it off with one Euler step.",
          do: [{text: 'Jump $2h$ from the point before, with the gradient in the middle. Start with one Euler step.', id: 'take', tone: 'accent'}, {box: 'take'}, {highlight: 'ok'}], pause: 1.4 }
      ] },

    { part: 'Estimating the second derivative', k: [2, 3],
      layout: 'split', figure: { view: [0.4, 3.6, 0.6, 5.4], axes: true },
      beats: [
        { say: "Now second order equations, with d two y by d x squared in them. Before we can step through one, we need a way to estimate the second derivative from numbers. So here's a question. What does the second derivative actually measure?",
          do: [{title: 'Estimating the second derivative'}, {draw: {fn: '0.4*x^2 + 1', color: 'blue'}}] },
        { say: "It measures how fast the gradient changes. So take three points on a curve, h apart.",
          do: [{draw: [{point: [1, 1.4], label: '$y_{-1}$', anchor: 'nw'}, {point: [2, 2.6], label: '$y_0$', anchor: 'nw'}, {point: [3, 4.6], label: '$y_1$', anchor: 'nw'}]}] },
        { say: "The left chord has gradient y nought minus y minus one, over h. The right chord has gradient y one minus y nought, over h.",
          t: "Left chord: $\\frac{y_0 - y_{-1}}{h}$; right chord: $\\frac{y_1 - y_0}{h}$.",
          do: [{draw: [{seg: [[1, 1.4], [2, 2.6]], color: 'yellow', label: '$\\frac{y_0 - y_{-1}}{h}$'}, {seg: [[2, 2.6], [3, 4.6]], color: 'green', label: '$\\frac{y_1 - y_0}{h}$'}]},
               {math: R`\text{left: } \frac{y_0 - y_{-1}}{h}, \qquad \text{right: } \frac{y_1 - y_0}{h}`, id: 'ch'}] },
        { say: "The gradient changed from the left value to the right value, over a distance h. So the rate of change of the gradient is the difference, divided by h again.",
          t: "$\\frac{d^2y}{dx^2} \\approx \\dfrac{\\frac{y_1 - y_0}{h} - \\frac{y_0 - y_{-1}}{h}}{h}$.",
          do: [{math: R`\left(\frac{d^2y}{dx^2}\right)_0 \approx \frac{1}{h}\left(\frac{y_1 - y_0}{h} - \frac{y_0 - y_{-1}}{h}\right)`, id: 'd1'}] },
        { say: "Tidy up. The second derivative at the middle is about y one minus two y nought plus y minus one, all over h squared.",
          t: "$\\left(\\frac{d^2y}{dx^2}\\right)_0 \\approx \\dfrac{y_1 - 2y_0 + y_{-1}}{h^2}$.",
          do: [{math: R`\left(\frac{d^2y}{dx^2}\right)_0 \approx \frac{y_1 - 2y_0 + y_{-1}}{h^2}`, id: 'sd'}, {box: 'sd'}], pause: 1.4 },
        { say: "Here, the chords have gradients one point two and two. The change is nought point eight over a step of one. And this curve is nought point four x squared plus one, whose second derivative is exactly nought point eight. Spot on.",
          t: "Here: $\\frac{2 - 1.2}{1} = 0.8$, and $y = 0.4x^2 + 1$ has $y'' = 0.8$.",
          do: [{math: R`\frac{4.6 - 2(2.6) + 1.4}{1^2} = 0.8`, id: 'num'}] },
        { say: "And there's a partner formula. The chord from y minus one to y one, over two h, estimates the first derivative in the middle. That's the same idea as the midpoint method.",
          t: "$\\left(\\frac{dy}{dx}\\right)_0 \\approx \\dfrac{y_1 - y_{-1}}{2h}$.",
          do: [{clear: 'board'}, {title: 'The partner formula'}, {math: R`\left(\frac{dy}{dx}\right)_0 \approx \frac{y_1 - y_{-1}}{2h}`, id: 'fd'}, {box: 'fd'}, {draw: {seg: [[1, 1.4], [3, 4.6]], color: 'pink', dashed: true}}], pause: 1.2 },
        { say: "Let's test the second derivative formula on numbers. Take y equals e to the x, at x equals zero, with h equals nought point one.",
          t: "Test it: $y = e^x$ at $x = 0$, $h = 0.1$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Use the formula with $h = 0.1$ to estimate the second derivative of $e^x$ at $x = 0$.'}, {math: R`y = e^x: \quad x = -0.1,\ 0,\ 0.1`, id: 'xs'}] },
        { say: "y one is e to the nought point one, one point one zero five one seven. y nought is one. y minus one is e to the minus nought point one, nought point nine zero four eight four.",
          t: "$y_1 = 1.10517$, $y_0 = 1$, $y_{-1} = 0.90484$.",
          do: [{math: R`y_1 = 1.10517,\ \ y_0 = 1,\ \ y_{-1} = 0.90484`, id: 'w1'}] },
        { say: "So the estimate is one point one zero five one seven minus two plus nought point nine zero four eight four, over nought point nought one. That's about one point nought nought one.",
          t: "$\\frac{1.10517 - 2 + 0.90484}{0.01} \\approx 1.001$.",
          do: [{math: R`\frac{1.10517 - 2 + 0.90484}{0.01} \approx 1.001`, id: 'w2'}, {box: 'w2'}] },
        { say: "And the true second derivative of e to the x at zero is one. Very close.",
          do: [{math: R`\frac{d^2}{dx^2}e^x = e^x = 1 \ \text{ at } x = 0`, id: 'tr'}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{try: 'Pause the video and try: use the formula with $h = 0.1$ to estimate the second derivative of $x^3$ at $x = 1$.', seconds: 30}] },
        { say: "One point three three one minus two plus nought point seven two nine is nought point nought six. Divide by nought point nought one, and you get six. Exactly right, since six x is six at x equals one.",
          t: "$\\frac{1.331 - 2 + 0.729}{0.01} = 6$.",
          do: [{answer: '$\\dfrac{1.331 - 2 + 0.729}{0.01} = 6$'}, {draw: [{fn: 'x^3', domain: [0.85, 1.74], color: 'blue', label: '$y = x^3$', labelAt: 1.6}, {point: [0.9, 0.729]}, {point: [1, 1]}, {point: [1.1, 1.331]}, {seg: [[0.9, 0.729], [1, 1]], color: 'yellow'}, {seg: [[1, 1], [1.1, 1.331]], color: 'green'}]}], pause: 1.4 },
        { say: "The mistake to avoid: dividing by h, not h squared. We divided by h twice, once for each change, so it's h squared.",
          t: "Divide by $h^2$, not $h$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\frac{y_1 - 2y_0 + y_{-1}}{h}`, id: 'bad'}, {strike: 'bad'}, {math: R`\frac{y_1 - 2y_0 + y_{-1}}{h^2}`, id: 'ok'}] },
        { say: "The takeaway. The second derivative is the change in gradient. Two chords, their difference, over h squared.",
          do: [{text: 'Second derivative: the change in chord gradients, over $h$ again: $h^2$ in all.', id: 'take', tone: 'accent'}, {box: 'take'}, {clear: 'figure'}, {draw: [{fn: '0.4*x^2 + 1', color: 'blue'}, {seg: [[1, 1.4], [2, 2.6]], color: 'yellow', label: '$1.2$'}, {seg: [[2, 2.6], [3, 4.6]], color: 'green', label: '$2$'}]}], pause: 1.4 }
      ] },

    { part: 'Stepping a second order equation', k: [3, 2],
      layout: 'split', figure: { view: [-0.15, 0.32, 0.68, 1.5], axes: true },
      beats: [
        { say: "Now let's step through a second order equation. d two y by d x squared equals minus y. When x is zero, y is one and d y by d x is two. Use h equals nought point one to estimate y at nought point one and nought point two.",
          t: "$\\frac{d^2y}{dx^2} = -y$; $y = 1$ and $\\frac{dy}{dx} = 2$ at $x = 0$; $h = 0.1$.",
          do: [{title: 'Stepping a second order equation'}, {text: '$\\dfrac{d^2y}{dx^2} = -y$, with $y = 1$ and $\\dfrac{dy}{dx} = 2$ at $x = 0$. Use $h = 0.1$ to estimate $y$ at $0.1$ and $0.2$.'}, {draw: {seg: [[-0.08, 0.84], [0.08, 1.16]], color: 'green', label: 'gradient $2$', labelAt: 0.15, anchor: 'se'}}] },
        { say: "Here's the problem. The second derivative formula at x equals zero needs y minus one, the value a step before the start. We don't have it.",
          t: "The formula at $x = 0$ needs $y_{-1}$, which we do not have.",
          do: [{math: R`y_1 - 2y_0 + y_{-1} = h^2\left(\tfrac{d^2y}{dx^2}\right)_0`, id: 'f1'}, {draw: [{point: [0, 1], label: '$y_0$', anchor: 'se'}, {point: [-0.1, 0.7953], label: '$y_{-1}$?', color: 'muted', anchor: 'se', id: 'gh'}]}] },
        { say: "But we do know the gradient at the start. And the partner formula links it to y minus one. Two h times the gradient equals y one minus y minus one.",
          t: "$y_1 - y_{-1} = 2h\\left(\\frac{dy}{dx}\\right)_0 = 0.2 \\times 2 = 0.4$.",
          do: [{math: R`y_1 - y_{-1} = 2h\left(\tfrac{dy}{dx}\right)_0 = 0.4`, id: 'f2'}] },
        { say: "So y minus one is y one minus nought point four. Two equations, and now we can get rid of the ghost point.",
          t: "$y_{-1} = y_1 - 0.4$.",
          do: [{math: R`y_{-1} = y_1 - 0.4`, id: 'f3'}, {box: 'f3'}], pause: 1.2 },
        { say: "At x equals zero, the second derivative is minus y nought, minus one. And h squared is nought point nought one.",
          t: "$\\left(\\frac{d^2y}{dx^2}\\right)_0 = -1$, $h^2 = 0.01$.",
          do: [{clear: 'board'}, {title: 'The first step'}, {math: R`y_1 - 2(1) + (y_1 - 0.4) = 0.01 \times (-1)`, id: 's1'}] },
        { say: "So two y one minus two point four equals minus nought point nought one. Two y one is two point three nine, and y one is one point one nine five.",
          t: "$2y_1 - 2.4 = -0.01$, so $y_1 = 1.195$.",
          do: [{math: R`2y_1 = 2.39 \;\Rightarrow\; y_1 = 1.195`, id: 's2'}, {box: 's2'}, {draw: {point: [0.1, 1.195], label: '$y_1$', color: 'yellow', anchor: 'se'}}], pause: 1.4 },
        { say: "Now we have two values, so we can step on. Rearrange the second derivative formula at x equals nought point one: y two equals two y one minus y nought plus h squared times the second derivative there.",
          t: "$y_2 = 2y_1 - y_0 + h^2\\left(\\frac{d^2y}{dx^2}\\right)_1$.",
          do: [{clear: 'board'}, {title: 'Stepping on'}, {math: R`y_{r+1} = 2y_r - y_{r-1} + h^2\left(\tfrac{d^2y}{dx^2}\right)_r`, id: 'st'}, {box: 'st'}] },
        { say: "The second derivative at x one is minus y one, minus one point one nine five. So y two is two point three nine minus one, minus nought point nought one one nine five. That's one point three seven eight.",
          t: "$y_2 = 2(1.195) - 1 + 0.01(-1.195) = 1.378$ (4 s.f.).",
          do: [{math: R`y_2 = 2.39 - 1 - 0.01195 = 1.378`, id: 's3'}, {box: 's3'}, {draw: {point: [0.2, 1.378], label: '$y_2$', color: 'yellow', anchor: 'se'}}], pause: 1.4 },
        { say: "This equation can be solved exactly: y is cos x plus two sin x. Let's draw it. Our points sit right on the curve, and even the ghost point was in the right place.",
          t: "The exact solution $y = \\cos x + 2\\sin x$ gives $1.1947$ and $1.3774$.",
          do: [{draw: {fn: 'cos(x) + 2*sin(x)', color: 'blue', label: '$\\cos x + 2\\sin x$'}}, {table: [['', '$x = 0.1$', '$x = 0.2$'], ['estimate', '$1.195$', '$1.378$'], ['exact', '$1.1947$', '$1.3774$']]}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $\\dfrac{d^2y}{dx^2} = x + y$, with $y = 1$ and $\\dfrac{dy}{dx} = 0$ at $x = 0$. With $h = 0.1$, estimate $y_1$ and $y_2$.', seconds: 50}] },
        { say: "The gradient is zero, so y minus one equals y one. The second derivative at zero is one. So two y one minus two is nought point nought one, and y one is one point nought nought five. Then y two is two point nought one minus one plus nought point nought one times one point one nought five. That's one point nought two one one.",
          t: "$y_{-1} = y_1$; $2y_1 - 2 = 0.01$, $y_1 = 1.005$; $y_2 = 2.01 - 1 + 0.01(1.105) = 1.0211$.",
          do: [{answer: '$y_1 = 1.005$, $y_2 = 1.0211$'}, {draw: [{fn: 'exp(x) - x', color: 'blue', label: '$e^x - x$', labelAt: 0.28}, {point: [0, 1]}, {point: [0.1, 1.005], color: 'yellow'}, {point: [0.2, 1.0211], color: 'yellow', label: '$y_2$', anchor: 'se'}]}], pause: 1.4 },
        { say: "The mistake: setting y minus one equal to y nought, as if the curve were flat. Use the gradient you're given to find it.",
          t: "Not $y_{-1} = y_0$: use $y_1 - y_{-1} = 2h\\left(\\frac{dy}{dx}\\right)_0$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`y_{-1} = y_0`, id: 'bad'}, {strike: 'bad'}, {math: R`y_{-1} = y_1 - 2h\left(\tfrac{dy}{dx}\right)_0`, id: 'ok'},
               {draw: [{fn: 'cos(x) + 2*sin(x)', color: 'blue'}, {point: [0, 1], label: '$y_0$', anchor: 'se'}, {point: [-0.1, 1], color: 'pink', label: 'flat?', anchor: 'nw'}, {point: [-0.1, 0.7953], color: 'green', label: '$y_{-1}$', anchor: 'se'}]}] },
        { say: "The takeaway. Use the starting gradient to remove the ghost point y minus one. Then step on with y r plus one equals two y r minus y r minus one, plus h squared times the second derivative.",
          do: [{text: 'Remove $y_{-1}$ with the starting gradient, then step on.', id: 'take', tone: 'accent'}, {box: 'take'}, {highlight: 'ok'}], pause: 1.4 }
      ] },

    { part: "Simpson's rule", k: [4],
      layout: 'split', figure: { view: [-0.08, 1.12, -0.08, 1.15], axes: true },
      beats: [
        { say: "Last part: areas. The trapezium rule joins points with straight lines. But curves aren't straight. What if we joined them with curves instead?",
          do: [{title: "Simpson's rule"}, {text: 'Trapezium rule: straight tops. Simpson: curved tops.', tone: 'muted'}, {draw: [{fn: '1/(1+x^2)', color: 'muted', domain: [0, 1], id: 'c0'}, {seg: [[0, 1], [1, 0.5]], color: 'yellow', id: 'st', label: 'straight top', labelAt: 0.55, anchor: 'sw'}]}] },
        { say: "Here's the area under one over one plus x squared, from zero to one. Split it into four strips, each nought point two five wide.",
          t: "The area under $y = \\frac1{1 + x^2}$ from 0 to 1, in four strips of width $0.25$.",
          do: [{fade: 'c0'}, {fade: 'st'}, {draw: [{fn: '1/(1+x^2)', color: 'blue', domain: [0, 1.1], label: '$\\frac{1}{1 + x^2}$'}, {shade: {fn: '1/(1+x^2)', to2: '0', from: 0, to: 1}, color: 'green'}, {seg: [[0.25, 0], [0.25, 0.9412]], color: 'muted'}, {seg: [[0.5, 0], [0.5, 0.8]], color: 'muted'}, {seg: [[0.75, 0], [0.75, 0.64]], color: 'muted'}, {seg: [[1, 0], [1, 0.5]], color: 'muted'}]}] },
        { say: "Simpson's idea: take the strips in pairs. Through each set of three points, there's exactly one parabola. Use the parabola as the top of the pair. They hug the curve so closely you can barely tell them apart.",
          do: [{math: R`\text{3 points} \Rightarrow \text{1 parabola}`}, {draw: [{fn: '-0.658824*x^2 - 0.070588*x + 1', domain: [0, 0.5], color: 'yellow', dashed: true}, {fn: '0.16*x^2 - 0.84*x + 1.18', domain: [0.5, 1], color: 'orange', dashed: true},
               {point: [0, 1]}, {point: [0.25, 0.9412]}, {point: [0.5, 0.8]}, {point: [0.75, 0.64]}, {point: [1, 0.5]}]}] },
        { say: "That's why the number of strips must be even. Every parabola needs a pair.",
          do: [{text: 'Strips go in pairs: $n$ must be even.', tone: 'accent'}, {draw: [{label: [0.25, 0.3], text: 'pair 1', color: 'yellow'}, {label: [0.75, 0.3], text: 'pair 2', color: 'orange'}]}] },
        { say: "So what's the area under one parabola? Put the middle point at x equals zero, so the three points are at minus h, zero and h. Let the parabola be a x squared plus b x plus c.",
          t: "Points at $-h$, $0$, $h$; parabola $y = ax^2 + bx + c$.",
          do: [{clear: 'all'}, {title: 'Why it works'}, {math: R`\int_{-h}^{h}(ax^2 + bx + c)\,dx = \tfrac23ah^3 + 2ch`, id: 'p1'},
               {draw: [{fn: '0.85 - 0.9*(x-0.5)^2 + 0.15*(x-0.5)', domain: [0.1, 0.9], color: 'yellow'}, {shade: {fn: '0.85 - 0.9*(x-0.5)^2 + 0.15*(x-0.5)', to2: '0', from: 0.1, to: 0.9}, color: 'green'}, {seg: [[0.1, 0], [0.1, 0.646]], color: 'muted', label: '$y_0$', anchor: 'w'}, {seg: [[0.5, 0], [0.5, 0.85]], color: 'muted', label: '$y_1$', anchor: 'e'}, {seg: [[0.9, 0], [0.9, 0.766]], color: 'muted', label: '$y_2$', anchor: 'e'}, {seg: [[0.5, 0.12], [0.9, 0.12]], color: 'white', label: '$h$', anchor: 'n'}]}] },
        { say: "The b x term vanishes, because it's odd. Now the heights. The middle height is c. The two outer heights add to two a h squared plus two c.",
          t: "$y_1 = c$ and $y_0 + y_2 = 2ah^2 + 2c$.",
          do: [{math: R`y_1 = c, \qquad y_0 + y_2 = 2ah^2 + 2c`, id: 'p2'}] },
        { say: "So two a h squared is y nought plus y two minus two y one. Put that in, and the area is h over three, times y nought plus four y one plus y two.",
          t: "Area $= \\frac h3\\left(y_0 + 4y_1 + y_2\\right)$.",
          do: [{math: R`\text{area} = \frac h3\left(y_0 + 4y_1 + y_2\right)`, id: 'p3'}, {box: 'p3'}], pause: 1.4 },
        { say: "Add up the pairs, and the shared heights count twice. That gives Simpson's rule: h over three, times the ends, plus four times the odd ones, plus two times the even ones.",
          t: "$\\int_a^b y\\,dx \\approx \\frac h3\\left[y_0 + 4(y_1 + y_3 + \\cdots) + 2(y_2 + y_4 + \\cdots) + y_n\\right]$.",
          do: [{math: R`\frac h3\left[y_0 + 4(y_1 + y_3 + \cdots) + 2(y_2 + y_4 + \cdots) + y_n\right]`, id: 'sr'}, {box: 'sr'}], pause: 1.4 },
        { say: "Now let's do ours. The heights are one, nought point nine four one two, nought point eight, nought point six four, and nought point five.",
          t: "Heights: $1$, $0.94118$, $0.8$, $0.64$, $0.5$.",
          do: [{clear: 'all'}, {title: 'Example'}, {table: [['$x$', '$0$', '$0.25$', '$0.5$', '$0.75$', '$1$'], ['$y$', '$1$', '$0.94118$', '$0.8$', '$0.64$', '$0.5$'], ['weight', '$1$', '$4$', '$2$', '$4$', '$1$']]},
               {draw: [{fn: '1/(1+x^2)', color: 'blue', domain: [0, 1.1]}, {shade: {fn: '1/(1+x^2)', to2: '0', from: 0, to: 1}, color: 'green', id: 'ar'}, {point: [0, 1], label: '$\\times1$', anchor: 'ne'}, {point: [0.25, 0.9412], label: '$\\times4$', anchor: 'ne', color: 'yellow'}, {point: [0.5, 0.8], label: '$\\times2$', anchor: 'ne'}, {point: [0.75, 0.64], label: '$\\times4$', anchor: 'ne', color: 'yellow'}, {point: [1, 0.5], label: '$\\times1$', anchor: 'ne'}]}] },
        { say: "The ends add to one point five. Four times the odd ones is four times one point five eight one one eight, which is six point three two four seven. Two times the middle one is one point six.",
          t: "Ends $1.5$; $4(0.94118 + 0.64) = 6.32471$; $2(0.8) = 1.6$.",
          do: [{math: R`1.5 + 6.32471 + 1.6 = 9.42471`, id: 'w1'}] },
        { say: "Multiply by h over three, nought point two five over three. The area is nought point seven eight five four, to four decimal places.",
          t: "$\\frac{0.25}{3} \\times 9.42471 = 0.7854$ (4 d.p.).",
          do: [{math: R`\tfrac{0.25}{3}\times 9.42471 = 0.7854`, id: 'w2'}, {box: 'w2'}], pause: 1.4 },
        { say: "Here's the beautiful part. The exact area is pi over four, which is nought point seven eight five four. Times four, and our five heights have given pi to four decimal places.",
          t: "Exactly, the area is $\\frac\\pi4 = 0.7854$: so $\\pi \\approx 4 \\times 0.78539 = 3.1416$.",
          do: [{text: 'Exactly: $\\frac\\pi4 = 0.7854$. So $\\pi \\approx 3.1416$ from five heights.', tone: 'good'}, {draw: {label: [0.5, 0.3], text: '$\\frac\\pi4 \\approx 0.7854$'}}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: use Simpson\'s rule with 4 strips to estimate $\\displaystyle\\int_1^3 \\frac1x\\,dx$.', seconds: 45}] },
        { say: "h is nought point five, and the heights are one, two thirds, a half, two fifths and a third. The bracket is one and a third, plus four times sixteen fifteenths, plus one. That's six point six. Times one sixth gives one point one. The exact answer, ln three, is one point nought nine nine.",
          t: "$\\frac{0.5}{3}\\left[1 + 4\\left(\\frac23 + \\frac25\\right) + 2\\left(\\frac12\\right) + \\frac13\\right] = \\frac{6.6}{6} = 1.1$.",
          do: [{answer: '$\\frac{0.5}{3}\\times 6.6 = 1.1$ (exact: $\\ln 3 = 1.0986$)'}], pause: 1.4 },
        { say: "The mistake: mixing up the weights. It's one, four, two, four, two, and so on, ending four, one. The ends always get one.",
          t: "Weights $1, 4, 2, 4, \\ldots, 4, 1$.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`1,\ 2,\ 4,\ 2,\ 1`, id: 'bad'}, {strike: 'bad'}, {math: R`1,\ 4,\ 2,\ 4,\ 1`, id: 'ok'}] },
        { say: "The takeaway. Simpson's rule fits a parabola to each pair of strips. Even number of strips, weights one, four, two, four, one.",
          do: [{text: 'A parabola on each pair of strips: $n$ even, weights $1, 4, 2, \\ldots, 4, 1$.', id: 'take', tone: 'accent'}, {box: 'take'}, {highlight: 'ok'}], pause: 1.4 }
      ] }
  ] };
})();
