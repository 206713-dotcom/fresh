/* Elements lecture: Integration techniques (Pearson Edexcel 9FM0, Further Pure 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp2-integ",
 "viz": [
  "plot",
  {
   "f": [
    "(2/3)*x^1.5"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    0,
    6
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     0,
     0
    ],
    [
     3,
     3.464,
     "length 14/3"
    ]
   ]
  }
 ],
 "iv": {
  "3": [
   "plot",
   {
    "x": [
     -1.5,
     4.8
    ],
    "y": [
     -2.6,
     2.6
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "2+2*cos(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "sqrt(x)",
     "-sqrt(x)"
    ],
    "x": [
     -0.3,
     2.5
    ],
    "y": [
     -1.8,
     1.8
    ],
    "sx": 0.5,
    "sy": 0.5,
    "c": [
     "#2997ff",
     "rgba(41,151,255,.45)"
    ]
   }
  ]
 },
 "hook": "So today, we're going to measure curves: their length, and the area of the surface you get when you spin them. And by the end, you'll be able to find the length of a cardioid, and prove that the surface of a sphere is four pi r squared. Here's some history. Archimedes found the surface area of a sphere more than two thousand years ago, using clever geometry. He was so proud of it that he asked for a sphere and a cylinder to be carved on his tomb. With calculus, we can do it in three lines.",
 "ideas": [
  "Let's start with reduction formulae. Suppose I n is an integral with a power n in it. Integrating by parts usually turns it into a similar integral with a smaller power. So you get a formula linking I n to I n minus one, or to I n minus two. Then you only need to work out the simplest one directly, and the formula climbs up to the one you want.",
  "Here's a classic: I n is the integral of sine to the n of x, from nought to pi over two. Write sine to the n as sine to the n minus one, times sine x. Integrate by parts, and the boundary term vanishes at both limits. You'll get a cos squared in the integral, so replace it with one minus sine squared. Then rearrange: n I n equals n minus one, times I n minus two.",
  "So how long is a curve? Zoom in on a tiny piece. It's almost straight, so by Pythagoras, its length is the square root of d x squared plus d y squared. Add up all the pieces, and you get the arc length formula. In Cartesian form, it's the integral of root one plus d y by d x squared, d x. And in parametric form, it's root of d x by d t squared plus d y by d t squared, d t.",
  "And in polar form? A tiny piece has a part along the radius, d r, and a part going round, r d theta. So by Pythagoras again, the arc length is the integral of root r squared plus d r by d theta squared. Have a look at this cardioid. Its length comes out as a whole number, sixteen, which is a lovely surprise.",
  "Now spin the curve round the x axis. Each tiny piece of length d s sweeps out a thin band, like a slice of a lampshade. Its radius is y, so its area is two pi y times d s. Add them all up, and the surface area is two pi times the integral of y d s. Have a look at the curve and its mirror image: that's the surface of revolution, seen from the side.",
  "The same idea works in any form. In parametric form, d s is root of d x by d t squared, plus d y by d t squared, times d t. So the surface area is two pi times the integral of y times that. If you spin about the y axis instead, the radius is x, so use x in place of y. And in polar form, the radius is r sine theta.",
  "These integrals often have awkward square roots in them, like root one plus x squared. That's where hyperbolic substitutions help. If you see root one plus x squared, try x equals sinh u, because one plus sinh squared is cosh squared. If you see root x squared minus one, try x equals cosh u. And don't forget to change the limits."
 ],
 "trap": "For surface area, the radius of each band is y, the distance from the axis, so the integrand is y d s, not just d s.",
 "examples": [
  {
   "q": "$I_n = \\displaystyle\\int_0^{\\pi/2}\\sin^n x\\,dx$. Show that $nI_n = (n - 1)I_{n-2}$ for $n \\ge 2$, and find $I_4$.",
   "steps": [
    "I_n = \\int_0^{\\pi/2}\\sin^{n-1}x\\sin x\\,dx = \\left[-\\sin^{n-1}x\\cos x\\right]_0^{\\pi/2} + (n - 1)\\int_0^{\\pi/2}\\sin^{n-2}x\\cos^2 x\\,dx",
    "= 0 + (n - 1)\\int_0^{\\pi/2}\\sin^{n-2}x\\left(1 - \\sin^2 x\\right)dx = (n - 1)I_{n-2} - (n - 1)I_n",
    "nI_n = (n - 1)I_{n-2}",
    "I_0 = \\tfrac\\pi2,\\quad I_2 = \\tfrac12 \\cdot \\tfrac\\pi2 = \\tfrac\\pi4,\\quad I_4 = \\tfrac34 \\cdot \\tfrac\\pi4 = \\tfrac{3\\pi}{16}"
   ],
   "a": "I_4 = \\tfrac{3\\pi}{16}",
   "say": [
    "Split off one sine, and integrate by parts.",
    "The boundary term is nought at both ends. Replace cos squared with one minus sine squared.",
    "Collect the I n terms on the left.",
    "Start from I nought, which is pi over two, and climb up: I four is three pi over sixteen."
   ]
  },
  {
   "q": "Find the length of the cardioid $r = 2(1 + \\cos\\theta)$.",
   "steps": [
    "r^2 + \\left(\\dfrac{dr}{d\\theta}\\right)^2 = 4(1 + \\cos\\theta)^2 + 4\\sin^2\\theta = 8(1 + \\cos\\theta) = 16\\cos^2\\tfrac\\theta2",
    "s = 2\\int_0^\\pi 4\\cos\\tfrac\\theta2\\,d\\theta",
    "= 2\\left[8\\sin\\tfrac\\theta2\\right]_0^\\pi = 16"
   ],
   "a": "16",
   "say": [
    "Expand and use cos squared plus sine squared. Then the double angle formula makes it a perfect square.",
    "It's symmetrical about the initial line, so double the top half, where cos of theta over two is positive.",
    "So the length is sixteen."
   ]
  },
  {
   "q": "Find the length of the astroid $x = \\cos^3 t$, $y = \\sin^3 t$, $0 \\le t \\le 2\\pi$.",
   "steps": [
    "\\dot x = -3\\cos^2 t\\sin t,\\quad \\dot y = 3\\sin^2 t\\cos t",
    "\\sqrt{\\dot x^2 + \\dot y^2} = 3|\\sin t\\cos t|",
    "s = 4\\int_0^{\\pi/2} 3\\sin t\\cos t\\,dt = 4\\left[\\tfrac32\\sin^2 t\\right]_0^{\\pi/2} = 6"
   ],
   "a": "6",
   "say": [
    "Differentiate both with the chain rule.",
    "Square, add, and take out the common factor: three times sine t cos t.",
    "Use the four-fold symmetry and integrate over the first quarter: the length is six."
   ]
  },
  {
   "q": "Use $x = r\\cos t$, $y = r\\sin t$, $0 \\le t \\le \\pi$, to show that a sphere of radius $r$ has surface area $4\\pi r^2$.",
   "steps": [
    "\\dot x^2 + \\dot y^2 = r^2\\sin^2 t + r^2\\cos^2 t = r^2",
    "S = 2\\pi\\int_0^\\pi r\\sin t \\cdot r\\,dt",
    "= 2\\pi r^2\\left[-\\cos t\\right]_0^\\pi = 4\\pi r^2"
   ],
   "a": "4\\pi r^2",
   "say": [
    "The speed along the semicircle is just r.",
    "Spin the semicircle round the x axis: two pi times y, times d s.",
    "Integrate: two pi r squared times two."
   ]
  },
  {
   "q": "Use $x = \\sinh u$ to find the length of $y = \\tfrac12x^2$ from $x = 0$ to $x = 1$.",
   "steps": [
    "s = \\int_0^1\\sqrt{1 + x^2}\\,dx",
    "x = \\sinh u: \\ \\int_0^{\\text{arsinh}\\,1}\\cosh^2 u\\,du = \\tfrac12\\left[u + \\sinh u\\cosh u\\right]_0^{\\text{arsinh}\\,1}",
    "= \\tfrac12\\left(\\ln(1 + \\sqrt2) + \\sqrt2\\right) = 1.15"
   ],
   "a": "\\tfrac12\\left(\\sqrt2 + \\ln(1 + \\sqrt2)\\right) \\approx 1.15",
   "say": [
    "The gradient is x, so the integrand is root one plus x squared.",
    "Substitute x equals sinh u. Use the double angle form of cosh squared, and change the limits.",
    "Arsinh one is l n of one plus root two, and cosh of it is root two. So the length is about one point one five."
   ]
  },
  {
   "q": "$I_n = \\displaystyle\\int_0^1 x^ne^x\\,dx$. Show that $I_n = e - nI_{n-1}$.",
   "steps": [
    "u = x^n,\\quad \\dfrac{dv}{dx} = e^x",
    "I_n = \\left[x^ne^x\\right]_0^1 - \\int_0^1 nx^{n-1}e^x\\,dx",
    "= e - nI_{n-1}"
   ],
   "a": "I_n = e - nI_{n-1}"
  },
  {
   "q": "Find the length of the curve $y = \\frac23x^{3/2}$ from $x = 0$ to $x = 3$.",
   "steps": [
    "\\dfrac{dy}{dx} = x^{\\frac12}",
    "s = \\int_0^3 \\sqrt{1 + x}\\,dx = \\left[\\tfrac23(1 + x)^{\\frac32}\\right]_0^3",
    "= \\tfrac23(8 - 1) = \\tfrac{14}{3}"
   ],
   "a": "\\tfrac{14}3"
  },
  {
   "q": "The curve $y = \\sqrt x$, $0 \\le x \\le 2$, is rotated through $2\\pi$ about the $x$-axis. Find the area of the surface.",
   "steps": [
    "y\\sqrt{1 + \\left(\\dfrac{dy}{dx}\\right)^2} = \\sqrt x\\sqrt{1 + \\tfrac{1}{4x}} = \\sqrt{x + \\tfrac14}",
    "S = 2\\pi\\int_0^2 \\sqrt{x + \\tfrac14}\\,dx = \\tfrac{4\\pi}{3}\\left[\\left(x + \\tfrac14\\right)^{\\frac32}\\right]_0^2",
    "= \\tfrac{4\\pi}{3}\\left(\\tfrac{27}{8} - \\tfrac18\\right) = \\tfrac{13\\pi}{3}"
   ],
   "a": "\\tfrac{13\\pi}3"
  }
 ]
});
/* The video, by hand: short parts, one syllabus point each */
(function () {
  const R = String.raw;
  /* chords along y = (2/3) x^(3/2) from 0 to 3, in n equal steps */
  const chords = (n) => Array.from({length: n + 1}, (_, k) => { const x = 3 * k / n; return [+x.toFixed(3), +((2 / 3) * Math.pow(x, 1.5)).toFixed(3)]; });

  EL.lec.specs['fp2-integ'].video = { asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    { part: 'Reduction formulae', k: [0], layout: 'split',
      figure: { view: [-0.08, 1.15, -0.25, 3], axes: true },
      beats: [
        { say: "So today, we're going to meet three new uses of integration. Reduction formulae, which crack a whole family of integrals at once, and then the length of a curve, and the area of a surface. And by the end, you'll be able to derive a reduction formula, and find arc lengths and surface areas in Cartesian, parametric and polar form.",
          do: [{title: 'Reduction formulae'}, {draw: {shade: {fn: 'x^2*exp(x)', to2: '0', from: 0, to: 1}, id: 'pv1', color: 'blue'}, at: 3},
            {draw: {fn: 'x^2*exp(x)', domain: [0, 1], id: 'pv2', color: 'yellow', label: 'its length'}, at: 9}, {draw: {label: [0.55, 2.8], text: 'and a surface: spin it round', color: 'muted', id: 'pv3'}, at: 12}] },
        { say: "Here's a family: I n is the integral from nought to one of x to the n, e to the x. One integral for every n.",
          t: R`$I_n = \displaystyle\int_0^1 x^n e^x\,dx$`,
          do: [{fade: 'pv1', at: 0}, {fade: 'pv2', at: 0}, {fade: 'pv3', at: 0}, {math: R`I_n = \int_0^1 x^ne^x\,dx`, id: 'I'}, {draw: [{fn: 'exp(x)', domain: [0, 1], id: 'f0', color: 'blue', label: '$n = 0$'}, {fn: 'x*exp(x)', domain: [0, 1], id: 'f1', color: 'green'}, {fn: 'x^2*exp(x)', domain: [0, 1], id: 'f2', color: 'yellow'}, {fn: 'x^3*exp(x)', domain: [0, 1], id: 'f3', color: 'pink', label: '$n = 3$'}]}] },
        { say: "Working out I ten directly would mean integrating by parts ten times. Instead, we'll find a rule linking each I n to the one before. That's a reduction formula.",
          do: [{draw: {fn: 'x^10*exp(x)', domain: [0, 1], id: 'f10', color: 'muted', label: '$n = 10$', labelAt: 0.9, anchor: 'e'}}, {math: R`I_{10} \to I_9 \to I_8 \to \cdots \to I_0`, id: 'chain', at: 5}] },
        { say: "Integrate by parts, with u equals x to the n, because differentiating it lowers the power. And d v equals e to the x.",
          t: R`$u = x^n$, $\frac{dv}{dx} = e^x$: so $\frac{du}{dx} = nx^{n-1}$, $v = e^x$.`,
          do: [{math: R`u = x^n, \ \ v' = e^x \;\Rightarrow\; u' = nx^{n-1}, \ \ v = e^x`, id: 'p1'}] },
        { say: "So I n is x to the n e to the x, between nought and one, minus the integral of n x to the n minus one, e to the x.",
          t: R`$I_n = \left[x^ne^x\right]_0^1 - n\displaystyle\int_0^1 x^{n-1}e^x\,dx$`,
          do: [{math: R`I_n = \left[x^ne^x\right]_0^1 - n\int_0^1 x^{n-1}e^x\,dx`, id: 'p2'}] },
        { say: "The bracket is e minus nought. And look, the integral left over is I n minus one!", t: R`$I_n = e - nI_{n-1}$`,
          do: [{math: R`I_n = e - nI_{n-1}`, id: 'p3'}, {box: 'p3'}], pause: 1.4 },
        { say: "Now start the chain. I nought is the integral of e to the x, which is e minus one.", t: R`$I_0 = e - 1$`,
          do: [{draw: {shade: {fn: 'exp(x)', to2: '0', from: 0, to: 1}, id: 's0', color: 'blue'}}, {math: R`I_0 = e - 1`, id: 'c0'}] },
        { say: "Then I one is e minus I nought, which is one. I two is e minus two I one, e minus two. And I three is e minus three times e minus two: six minus two e.",
          t: R`$I_1 = 1$, $I_2 = e - 2$, $I_3 = e - 3(e - 2) = 6 - 2e$`,
          do: [{math: R`I_1 = 1, \ I_2 = e - 2, \ I_3 = 6 - 2e`, id: 'c1'}, {box: 'c1'}], pause: 1.2 },
        { say: "Is six minus two e sensible? It's about nought point five six. And x cubed e to the x, the pink curve, is small until near one. Plausible.", t: R`$6 - 2e \approx 0.563$`,
          do: [{math: R`I_3 = 6 - 2e \approx 0.563`, id: 'c3'}, {highlight: 'f3'}, {draw: {shade: {fn: 'x^3*exp(x)', to2: '0', from: 0, to: 1}, id: 's3', color: 'pink'}, at: 3.5}] },
        { say: "Your turn. For J n, the integral from nought to one of x to the n, e to the minus x, show that J n equals n J n minus one, minus one over e. Then find J two.",
          t: R`Your turn: $J_n = \int_0^1 x^ne^{-x}dx$. Show $J_n = nJ_{n-1} - \frac1e$, and find $J_2$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: $J_n = \int_0^1 x^ne^{-x}\,dx$. Show $J_n = nJ_{n-1} - \frac1e$, then find $J_2$.`, seconds: 60}] },
        { say: "By parts, v is minus e to the minus x. The bracket gives minus one over e, and the integral becomes plus n J n minus one. J nought is one minus one over e, so J one is one minus two over e, and J two is two minus five over e.",
          t: R`$J_0 = 1 - \frac1e$, $J_1 = 1 - \frac2e$, $J_2 = 2 - \frac5e \approx 0.161$`, do: [{answer: R`$J_2 = 2 - \tfrac5e \approx 0.161$`}], pause: 1.4 },
        { say: "The slip: choosing u the wrong way round. If you let u be e to the x, the power of x goes up, and the integral gets worse, not better.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`u = e^x, \ v' = x^n`, id: 'bad'}, {strike: 'bad'}, {text: 'Choose $u$ so that differentiating lowers the power', tone: 'good'}] },
        { say: "So the line to keep. A reduction formula links I n to I n minus one or I n minus two, usually by integrating by parts once. Then work up the chain from the simplest one.",
          do: [{text: R`Integrate by parts once to link $I_n$ with $I_{n-1}$ or $I_{n-2}$; then climb from $I_0$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 2 */
    { part: 'The reduction formula for sin to the n', k: [1], layout: 'split',
      figure: { view: [-0.08, 1.75, -0.12, 1.15], axes: true },
      beats: [
        { say: "Here's the most famous reduction formula. I n is the integral from nought to pi by two of sine to the n of x.",
          t: R`$I_n = \displaystyle\int_0^{\pi/2}\sin^n x\,dx$`,
          do: [{title: R`$\int_0^{\pi/2}\sin^n x\,dx$`}, {math: R`I_n = \int_0^{\pi/2}\sin^n x\,dx`, id: 'I'}, {draw: [{fn: 'sin(x)', domain: [0, 1.5708], id: 's1', color: 'blue', label: '$n = 1$'}, {fn: 'sin(x)^2', domain: [0, 1.5708], id: 's2', color: 'green'}, {fn: 'sin(x)^6', domain: [0, 1.5708], id: 's6', color: 'pink', label: '$n = 6$'}]}] },
        { say: "Split off one sine. Sine to the n is sine to the n minus one, times sine. Then integrate by parts, with u equals sine to the n minus one, and d v equals sine x.",
          t: R`$\sin^n x = \sin^{n-1}x \cdot \sin x$; $u = \sin^{n-1}x$, $v' = \sin x$.`,
          do: [{math: R`u = \sin^{n-1}x, \ \ v = -\cos x`, id: 'p1'}] },
        { say: "The bracket, minus sine to the n minus one times cos, is zero at both ends. What's left is plus the integral of n minus one, sine to the n minus two, cos squared.",
          t: R`$I_n = (n - 1)\displaystyle\int_0^{\pi/2}\sin^{n-2}x\cos^2 x\,dx$`,
          do: [{math: R`I_n = (n - 1)\int_0^{\pi/2}\sin^{n-2}x\cos^2x\,dx`, id: 'p2'}] },
        { say: "Now the clever step. Cos squared is one minus sine squared. That splits the integral into I n minus two, and I n itself.",
          t: R`$\cos^2 x = 1 - \sin^2 x$: $I_n = (n - 1)(I_{n-2} - I_n)$`,
          do: [{math: R`I_n = (n - 1)\left(I_{n-2} - I_n\right)`, id: 'p3'}] },
        { say: "I n appears on both sides. Collect it: n I n equals n minus one, I n minus two.", t: R`$nI_n = (n - 1)I_{n-2}$`,
          do: [{math: R`nI_n = (n - 1)I_{n-2}`, id: 'p4'}, {box: 'p4'}], pause: 1.4 },
        { say: "It steps down by two at a time, so you need two starting values. I nought is pi by two, and I one is one.",
          t: R`$I_0 = \frac{\pi}{2}$, $I_1 = 1$`, do: [{math: R`I_0 = \tfrac{\pi}{2}, \quad I_1 = 1`, id: 'p5'}] },
        { say: "Look at the curves: higher powers hug the axis longer, so the areas shrink. The formula says each one is n minus one over n times the one two below.", do: [{draw: {shade: {fn: 'sin(x)^6', to2: '0', from: 0, to: 1.5708}, id: 'sh6', color: 'pink'}}] },
        { say: "Example. Find I five and I six.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`I_5 = \int_0^{\pi/2}\sin^5 x\,dx, \quad I_6 = \int_0^{\pi/2}\sin^6 x\,dx`, id: 'xq'}, {fade: 's1', at: 0}, {fade: 's2', at: 0},
            {draw: {fn: 'sin(x)^5', domain: [0, 1.5708], id: 's5', color: 'orange', label: '$n = 5$', labelAt: 1.2, anchor: 'nw'}, at: 0.5}, {highlight: 's6'}] },
        { say: "I five is four fifths of I three, and I three is two thirds of I one. So four fifths times two thirds times one: eight fifteenths.",
          t: R`$I_5 = \frac45 \cdot \frac23 \cdot 1 = \frac{8}{15}$`,
          do: [{math: R`I_5 = \tfrac45 \cdot \tfrac23 \cdot 1 = \tfrac{8}{15}`, id: 'x1'}, {draw: {label: [0.42, 0.98], text: R`$I_5 = \tfrac{8}{15} \approx 0.533$`, color: 'orange', id: 'l5'}, at: 5}] },
        { say: "I six is five sixths, times three quarters, times a half, times pi by two. That's fifteen pi over ninety six, which is five pi over thirty two.",
          t: R`$I_6 = \frac56 \cdot \frac34 \cdot \frac12 \cdot \frac{\pi}{2} = \frac{5\pi}{32}$`,
          do: [{math: R`I_6 = \tfrac56 \cdot \tfrac34 \cdot \tfrac12 \cdot \tfrac{\pi}{2} = \tfrac{5\pi}{32}`, id: 'x2'}, {box: 'x2'}, {draw: {label: [0.42, 0.8], text: R`$I_6 = \tfrac{5\pi}{32} \approx 0.491$`, color: 'pink', id: 'l6'}, at: 6}], pause: 1.4 },
        { say: "Notice the pattern. Odd powers end at I one, so no pi. Even powers end at I nought, so there's a pi.",
          do: [{math: R`\text{odd: } \cdots \to I_3 \to I_1 = 1`, id: 'od'}, {highlight: 'x1'}, {math: R`\text{even: } \cdots \to I_2 \to I_0 = \tfrac{\pi}{2}`, id: 'ev', at: 3.2}, {highlight: 'x2', at: 3.2},
            {text: 'Odd $n$: no $\\pi$. Even $n$: a factor $\\frac{\\pi}{2}$.', tone: 'muted', at: 5}] },
        { say: "Your turn. Find I four.", t: R`Your turn: $I_4$.`, do: [{clear: 'board'}, {try: R`Pause the video and try: $I_4 = \int_0^{\pi/2}\sin^4 x\,dx$.`, seconds: 30}] },
        { say: "Three quarters, times a half, times pi by two. That's three pi over sixteen.", t: R`$I_4 = \frac34 \cdot \frac12 \cdot \frac{\pi}{2} = \frac{3\pi}{16}$`,
          do: [{answer: R`$I_4 = \tfrac{3\pi}{16}$`}], pause: 1.4 },
        { say: "The slip: stepping down by one, as if I n came from I n minus one. This formula jumps by two.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`nI_n = (n - 1)I_{n-1}`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. Write sine to the n as sine to the n minus one times sine, integrate by parts, and use cos squared equals one minus sine squared, to get n I n equals n minus one, I n minus two.",
          do: [{text: R`$nI_n = (n - 1)I_{n-2}$, with $I_0 = \frac{\pi}{2}$, $I_1 = 1$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 3 */
    { part: 'Arc length', k: [2], layout: 'split',
      figure: { view: [-0.3, 3.4, -0.3, 3.8], axes: true, equal: true },
      beats: [
        { say: "How long is a curve? Not the area under it, but the distance along it, if you laid a piece of string over it.",
          do: [{title: 'Arc length'}, {draw: {fn: '(2/3)*x^1.5', domain: [0, 3], id: 'c', color: 'blue', label: R`$y = \frac23x^{3/2}$`}}] },
        { say: "Start by cheating with straight lines. Two chords give a first guess.", do: [{draw: {seg: chords(2), id: 'ch', color: 'orange'}}] },
        { say: "More chords hug the curve better. Four, then eight. The total length of the chords closes in on the arc length.",
          do: [{fade: 'ch'}, {draw: {seg: chords(4), id: 'ch4', color: 'orange'}}, {fade: 'ch4', at: 2.4}, {draw: {seg: chords(8), id: 'ch8', color: 'orange'}, at: 2.6}] },
        { say: "Now zoom in on one tiny chord. Across by delta x, up by delta y. By Pythagoras, its length is the root of delta x squared plus delta y squared.",
          t: R`$\delta s \approx \sqrt{\delta x^2 + \delta y^2}$`,
          do: [{draw: [{seg: [[1.8, 1.61], [2.4, 1.61]], id: 'dx', color: 'green', label: R`$\delta x$`}, {seg: [[2.4, 1.61], [2.4, 2.479]], id: 'dy', color: 'pink', label: R`$\delta y$`}]}, {math: R`\delta s \approx \sqrt{\delta x^2 + \delta y^2}`, id: 'd1'}] },
        { say: "Take out delta x: it's the root of one plus delta y over delta x, squared, times delta x.", t: R`$\delta s \approx \sqrt{1 + \left(\frac{\delta y}{\delta x}\right)^2}\,\delta x$`,
          do: [{replace: 'd1', math: R`\delta s \approx \sqrt{1 + \left(\frac{\delta y}{\delta x}\right)^2}\,\delta x`}] },
        { say: "Add up all the pieces, and let delta x shrink to nothing. The sum becomes an integral.",
          t: R`$s = \displaystyle\int_a^b\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx$`,
          do: [{math: R`s = \int_a^b \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx`, id: 'd2'}, {box: 'd2'}], pause: 1.4 },
        { say: "For a curve given by a parameter t, divide by delta t instead, and you get the root of d x by d t squared plus d y by d t squared.",
          t: R`$s = \displaystyle\int\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt$`,
          do: [{math: R`s = \int \sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`, id: 'd3'}, {box: 'd3'}], pause: 1.2 },
        { say: "Example. Find the length of y equals two thirds x to the three halves, from x equals nought to three.",
          t: R`Find the length of $y = \frac23x^{3/2}$ from $x = 0$ to $3$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`y = \tfrac23x^{3/2}, \ 0 \le x \le 3`, id: 'q'}] },
        { say: "d y by d x is x to the half. Squared, that's just x. So the integrand is the root of one plus x.", t: R`$\frac{dy}{dx} = x^{1/2}$, so $\sqrt{1 + x}$.`,
          do: [{math: R`\frac{dy}{dx} = x^{1/2} \;\Rightarrow\; s = \int_0^3\sqrt{1 + x}\,dx`, id: 'e1'}] },
        { say: "That integrates to two thirds, one plus x, to the three halves. From nought to three: two thirds of eight minus one, fourteen thirds.",
          t: R`$s = \frac23\left[(1 + x)^{3/2}\right]_0^3 = \frac23(8 - 1) = \frac{14}{3}$`,
          do: [{math: R`s = \tfrac23\left[(1 + x)^{3/2}\right]_0^3 = \tfrac23(8 - 1) = \tfrac{14}{3}`, id: 'e2'}, {box: 'e2'}], pause: 1.4 },
        { say: "Sense check: the straight line from the origin to the end point, three, two root three, has length about four point five eight. The curve is a bit longer, four point six seven. Good.",
          t: R`Chord: $\sqrt{9 + 12} \approx 4.58 < 4.67$`,
          do: [{draw: {seg: [[0, 0], [3, 3.464]], id: 'chd', color: 'yellow', dashed: true, label: R`chord $\approx 4.58$`, anchor: 'nw', labelAt: 0.5}}, {highlight: 'c'},
            {draw: {label: [2.5, 0.6], text: R`curve $\approx 4.67$`, color: 'blue', id: 'cl'}, at: 5}, {math: R`\sqrt{9 + 12} \approx 4.58 < 4.67`, id: 'e3'}] },
        { say: "Your turn. One arch of the curve x equals t minus sine t, y equals one minus cos t, for t from nought to two pi. Find its length. Hint: one minus cos t is two sine squared of t over two.",
          t: R`Your turn: $x = t - \sin t$, $y = 1 - \cos t$, $0 \le t \le 2\pi$. Use $1 - \cos t = 2\sin^2\frac t2$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: the length of $x = t - \sin t$, $y = 1 - \cos t$, $0 \le t \le 2\pi$. (Use $1 - \cos t = 2\sin^2\frac t2$.)`, seconds: 60}] },
        { say: "d x by d t is one minus cos t, and d y by d t is sine t. The sum of their squares is two minus two cos t, which is four sine squared of t over two. Its root is two sine t over two, and the integral from nought to two pi is eight.",
          t: R`$\sqrt{2 - 2\cos t} = 2\sin\frac t2$; $\int_0^{2\pi}2\sin\frac t2\,dt = 8$`, do: [{answer: R`$s = 8$`}], pause: 1.4 },
        { say: "The slip: forgetting the one. The integrand is root of one plus the gradient squared, not just the gradient.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`s = \int \frac{dy}{dx}\,dx`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. Arc length adds up tiny hypotenuses: the integral of root one plus d y by d x squared, d x, or root of d x by d t squared plus d y by d t squared, d t.",
          do: [{text: R`$s = \int\sqrt{1 + y'^2}\,dx = \int\sqrt{\dot x^2 + \dot y^2}\,dt$`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 4 */
    { part: 'Arc length in polar form', k: [3], layout: 'split',
      figure: { view: [-0.6, 2.3, -1.4, 1.4], axes: true, equal: true },
      beats: [
        { say: "Now a curve in polar coordinates, r as a function of theta. Here's the cardioid, r equals one plus cos theta, drawn as theta grows.",
          t: R`The cardioid $r = 1 + \cos\theta$.`,
          do: [{title: 'Polar arc length'}, {draw: {param: ['(1+cos(t))*cos(t)', '(1+cos(t))*sin(t)'], t: [0, 0.01], id: 'card', color: 'pink'}}, {animate: {id: 'card', to: {t: [0, 6.283]}, dur: 4}, at: 0.6}], pause: 1 },
        { say: "How long is it? Treat theta as a parameter. Then x is r cos theta and y is r sine theta.",
          t: R`$x = r\cos\theta$, $y = r\sin\theta$`, do: [{math: R`x = r\cos\theta, \quad y = r\sin\theta`, id: 'p0'}] },
        { say: "Differentiate with the product rule, square, and add. The cross terms cancel, and sine squared plus cos squared is one. What's left is r squared plus d r by d theta, squared.",
          t: R`$\left(\frac{dx}{d\theta}\right)^2 + \left(\frac{dy}{d\theta}\right)^2 = r^2 + \left(\frac{dr}{d\theta}\right)^2$`,
          do: [{math: R`\left(\frac{dx}{d\theta}\right)^2 + \left(\frac{dy}{d\theta}\right)^2 = r^2 + \left(\frac{dr}{d\theta}\right)^2`, id: 'p1'}] },
        { say: "So the polar arc length is the integral of the root of r squared plus d r by d theta squared.",
          t: R`$s = \displaystyle\int_\alpha^\beta\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$`,
          do: [{math: R`s = \int_\alpha^\beta \sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta`, id: 'p2'}, {box: 'p2'}], pause: 1.4 },
        { say: "It makes sense from a picture too. A small turn delta theta moves you r delta theta round, and delta r outwards. Pythagoras again.",
          do: [{draw: [{seg: [[0, 0], [1.868, 0.578]], id: 'ra1', color: 'muted', dashed: true}, {seg: [[0, 0], [1.556, 1.183]], id: 'ra2', color: 'muted', dashed: true},
              {arc: [[0, 0], 0.45, 17.2, 37.2], id: 'dth', color: 'white', label: R`$\delta\theta$`, anchor: 'ne'}]},
            {draw: {arc: [[0, 0], 1.955, 17.2, 37.2], id: 'rdt', color: 'green', label: R`$r\,\delta\theta$`, anchor: 'e'}, at: 2.5},
            {draw: {seg: [[1.556, 1.183], [1.43, 1.087]], id: 'drr', color: 'blue', label: R`$\delta r$`, anchor: 'n'}, at: 4.5},
            {draw: {seg: [[1.868, 0.578], [1.43, 1.087]], id: 'dss', color: 'yellow', label: R`$\delta s$`, anchor: 'sw'}, at: 6}, {math: R`\delta s^2 \approx (r\,\delta\theta)^2 + \delta r^2`, id: 'pp', at: 6}] },
        { say: "Back to the cardioid. r squared plus r dash squared is one plus cos theta, squared, plus sine squared theta. That's two plus two cos theta.",
          t: R`$(1 + \cos\theta)^2 + \sin^2\theta = 2 + 2\cos\theta$`,
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`(1 + \cos\theta)^2 + \sin^2\theta = 2 + 2\cos\theta`, id: 'e1'}] },
        { say: "And two plus two cos theta is four cos squared of theta over two. So the root is two cos theta over two... but careful.",
          t: R`$2 + 2\cos\theta = 4\cos^2\frac\theta2$`, do: [{math: R`\sqrt{4\cos^2\tfrac\theta2} = 2\left|\cos\tfrac\theta2\right|`, id: 'e2'}] },
        { say: "Cos of theta over two is negative when theta is between pi and two pi. A square root is never negative, so it's the modulus. The easy way: the cardioid is symmetric, so do the top half and double it.",
          do: [{draw: {param: ['(1+cos(t))*cos(t)', '(1+cos(t))*sin(t)'], t: [0, 3.1416], id: 'top', color: 'orange'}}, {math: R`s = 2\int_0^{\pi}2\cos\tfrac\theta2\,d\theta`, id: 'e3'}] },
        { say: "That's two times four sine theta over two, from nought to pi. Four times one, times two: eight.", t: R`$s = 2\left[4\sin\frac\theta2\right]_0^\pi = 8$`,
          do: [{math: R`s = 2\left[4\sin\tfrac\theta2\right]_0^{\pi} = 8`, id: 'e4'}, {box: 'e4'}], pause: 1.4 },
        { say: "Your turn. Find the length of the spiral r equals theta squared, from theta equals nought to root five.",
          t: R`Your turn: the length of $r = \theta^2$, $0 \le \theta \le \sqrt5$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: the length of $r = \theta^2$ for $0 \le \theta \le \sqrt5$.`, seconds: 50}] },
        { say: "r squared plus r dash squared is theta to the four plus four theta squared, which is theta squared times theta squared plus four. The root is theta times root of theta squared plus four. That integrates to a third, theta squared plus four, to the three halves. From nought to root five: a third of twenty seven minus eight, nineteen thirds.",
          t: R`$\int_0^{\sqrt5}\theta\sqrt{\theta^2 + 4}\,d\theta = \frac13\left[(\theta^2 + 4)^{3/2}\right]_0^{\sqrt5} = \frac{19}{3}$`,
          do: [{answer: R`$s = \tfrac{19}{3}$`}], pause: 1.4 },
        { say: "The slip is the one we just met: taking the root of a square without the modulus, so half the curve counts as negative length, and the answer comes out as zero.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\int_0^{2\pi}2\cos\tfrac\theta2\,d\theta = 0`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. In polar form, arc length is the integral of the root of r squared plus d r by d theta squared, d theta. Watch for square roots of squares.",
          do: [{text: R`$s = \int\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$; $\sqrt{u^2} = |u|$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 5 */
    { part: 'Area of a surface of revolution', k: [4], layout: 'split',
      figure: { view: [-2.6, 2.6, -2.3, 2.3], axes: true, equal: true },
      beats: [
        { say: "Spin a curve round the x axis, and it sweeps out a surface. You know how to find the volume inside. Now, how much paint would it take to cover the outside?",
          do: [{title: 'Surface area'}, {draw: [{fn: 'sqrt(4-x^2)', domain: [-2, 2], id: 'top', color: 'blue'}, {fn: '-sqrt(4-x^2)', domain: [-2, 2], id: 'bot', color: 'blue', dashed: true}]}] },
        { say: "Think of the surface as made of thin bands, like slices of a loaf. Here's one.",
          do: [{draw: [{param: ['1+0.12*cos(t)', '1.732*sin(t)'], t: [0, 6.283], id: 'r1', color: 'orange'}, {param: ['1.3+0.12*cos(t)', '1.52*sin(t)'], t: [0, 6.283], id: 'r2', color: 'orange'}]}] },
        { say: "Unroll the band. It's almost a thin strip. Its length is the circumference, two pi y, and its width is not delta x, but the slanting distance along the curve, delta s.",
          t: R`Band $\approx 2\pi y \times \delta s$`, do: [{math: R`\delta S \approx 2\pi y\,\delta s`, id: 'b1'}] },
        { say: "Add the bands, and let them get thinner. The surface area is two pi times the integral of y, d s.", t: R`$S = 2\pi\displaystyle\int y\,ds$`,
          do: [{math: R`S = 2\pi\int y\,ds = 2\pi\int_a^b y\sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx`, id: 'b2'}, {box: 'b2'}], pause: 1.4 },
        { say: "And d s carries the same square root as arc length. Where the curve is steep, the band is wider than delta x, so there's more surface.",
          do: [{math: R`ds = \sqrt{1 + \left(\frac{dy}{dx}\right)^2}\,dx`, id: 'b3'},
            {draw: [{seg: [[1.6, 1.2], [1.9, 1.2]], id: 'bdx', color: 'green', label: R`$\delta x$`, anchor: 'n'}, {seg: [[1.6, 1.2], [1.9, 0.624]], id: 'bds', color: 'yellow', label: R`$\delta s$`, anchor: 'w', labelAt: 0.6}], at: 3.5}] },
        { say: "Let's test it on something we know: a sphere. Spin the semicircle y equals root four minus x squared, and we should get four pi r squared, sixteen pi.",
          t: R`Sphere: $y = \sqrt{4 - x^2}$, expect $4\pi(2)^2 = 16\pi$.`,
          do: [{clear: 'board'}, {title: 'Example'}, {math: R`y = \sqrt{4 - x^2}, \ -2 \le x \le 2`, id: 'q'}] },
        { say: "d y by d x is minus x over y. So one plus that squared is y squared plus x squared, over y squared. That's four over y squared.",
          t: R`$1 + \frac{x^2}{y^2} = \frac{y^2 + x^2}{y^2} = \frac{4}{y^2}$`, do: [{math: R`1 + \left(\frac{dy}{dx}\right)^2 = \frac{x^2 + y^2}{y^2} = \frac{4}{y^2}`, id: 'e1'}] },
        { say: "Its root is two over y. Multiply by y, and the y cancels completely, leaving two.", t: R`$y \cdot \frac{2}{y} = 2$`,
          do: [{math: R`S = 2\pi\int_{-2}^{2} y \cdot \frac{2}{y}\,dx = 2\pi\int_{-2}^{2}2\,dx`, id: 'e2'}] },
        { say: "Two pi times two times four: sixteen pi. Exactly the sphere formula. And that shows where four pi r squared comes from.",
          do: [{math: R`S = 16\pi = 4\pi r^2`, id: 'e3'}, {box: 'e3'}], pause: 1.4 },
        { say: "Another. Spin y equals x cubed, from nought to one, round the x axis.", t: R`$y = x^3$, $0 \le x \le 1$.`,
          do: [{clear: 'board'}, {math: R`S = 2\pi\int_0^1 x^3\sqrt{1 + 9x^4}\,dx`, id: 'f1'}] },
        { say: "The x cubed outside is a quarter of a ninth of the derivative of the inside. So it integrates to one over fifty four, one plus nine x to the four, to the three halves.",
          t: R`$\int x^3\sqrt{1 + 9x^4}\,dx = \frac{1}{54}(1 + 9x^4)^{3/2}$`, do: [{math: R`= 2\pi \cdot \tfrac{1}{54}\left[(1 + 9x^4)^{3/2}\right]_0^1`, id: 'f2'}] },
        { say: "So S is pi over twenty seven, times ten root ten minus one. About three point five six.", t: R`$S = \frac{\pi}{27}(10\sqrt{10} - 1) \approx 3.56$`,
          do: [{math: R`S = \tfrac{\pi}{27}\left(10\sqrt{10} - 1\right) \approx 3.56`, id: 'f3'}, {box: 'f3'}], pause: 1.4 },
        { say: "Your turn. Spin the line y equals two x, from nought to three, round the x axis. Find the curved surface area, and check it against the cone formula, pi r l.",
          t: R`Your turn: $y = 2x$, $0 \le x \le 3$, about the $x$-axis. Check with $\pi rl$.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: rotate $y = 2x$, $0 \le x \le 3$, about the $x$-axis. Find the curved surface area and check it with $\pi rl$.`, seconds: 45}] },
        { say: "d s is root five d x. So S is two pi times the integral of two x root five, which is two pi root five times nine, eighteen root five pi. The cone has r equals six and l equals three root five, and pi r l is the same.",
          t: R`$S = 2\pi\sqrt5\int_0^3 2x\,dx = 18\sqrt5\pi \approx 126$; $\pi(6)(3\sqrt5)$ ✓`, do: [{answer: R`$18\sqrt5\,\pi \approx 126$`}], pause: 1.4 },
        { say: "The slip, and the trap of this lesson: writing two pi y d x, forgetting the slant. That gives the wrong answer for anything but a cylinder.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`S = 2\pi\int y\,dx`, id: 'bad'}, {strike: 'bad'}, {math: R`S = 2\pi\int y\,ds`, id: 'ok'}, {highlight: 'ok'}] },
        { say: "So the line to keep. The surface area about the x axis is two pi times the integral of y d s, and d s carries the square root.",
          do: [{text: R`$S = 2\pi\int y\,ds$, with $ds = \sqrt{1 + y'^2}\,dx$, not $dx$.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 6 */
    { part: 'Surface area: parametric, polar and the y-axis', k: [5], layout: 'split',
      figure: { view: [-0.4, 1.7, -2.4, 2.4], axes: true, equal: true },
      beats: [
        { say: "The same idea works whatever form the curve is in. Only d s changes. For a parametric curve, d s is the root of d x by d t squared plus d y by d t squared, d t.",
          t: R`$S = 2\pi\displaystyle\int y\sqrt{\dot x^2 + \dot y^2}\,dt$`,
          do: [{title: 'Other forms'}, {math: R`S = 2\pi\int y\sqrt{\left(\frac{dx}{dt}\right)^2 + \left(\frac{dy}{dt}\right)^2}\,dt`, id: 'p1'}, {box: 'p1'}], pause: 1.2 },
        { say: "Example. The curve x equals t squared, y equals two t, for t from nought to one, is spun round the x axis. It's part of a parabola.",
          t: R`$x = t^2$, $y = 2t$, $0 \le t \le 1$, about the $x$-axis.`,
          do: [{math: R`x = t^2, \ y = 2t, \ 0 \le t \le 1`, id: 'q'}, {draw: [{param: ['t^2', '2*t'], t: [0, 1], id: 'c', color: 'blue'}, {param: ['t^2', '-2*t'], t: [0, 1], id: 'cm', color: 'blue', dashed: true}, {param: ['1+0.15*cos(t)', '2*sin(t)'], t: [0, 6.283], id: 'rim', color: 'orange'}]}] },
        { say: "d x by d t is two t, and d y by d t is two. So the root is the root of four t squared plus four, which is two root t squared plus one.",
          t: R`$\sqrt{4t^2 + 4} = 2\sqrt{t^2 + 1}$`, do: [{math: R`\sqrt{4t^2 + 4} = 2\sqrt{t^2 + 1}`, id: 'e1'}] },
        { say: "So S is two pi times the integral of two t, times two root t squared plus one. That's eight pi times a third, t squared plus one to the three halves.",
          t: R`$S = 8\pi\displaystyle\int_0^1 t\sqrt{t^2 + 1}\,dt = \frac{8\pi}{3}\left[(t^2 + 1)^{3/2}\right]_0^1$`,
          do: [{math: R`S = 8\pi\int_0^1 t\sqrt{t^2 + 1}\,dt = \tfrac{8\pi}{3}\left[(t^2 + 1)^{3/2}\right]_0^1`, id: 'e2'}] },
        { say: "Which is eight pi over three, times two root two minus one. About fifteen point three.", t: R`$\frac{8\pi}{3}(2\sqrt2 - 1) \approx 15.3$`,
          do: [{math: R`S = \tfrac{8\pi}{3}\left(2\sqrt2 - 1\right) \approx 15.3`, id: 'e3'}, {box: 'e3'}], pause: 1.4 },
        { say: "Spinning round the y axis instead? Then the radius of each band is x, not y. So use x in place of y.", t: R`About the $y$-axis: $S = 2\pi\int x\,ds$.`,
          do: [{clear: 'board'}, {math: R`\text{about the } y\text{-axis: } S = 2\pi\int x\,ds`, id: 'y1'}, {box: 'y1'}], pause: 1.2 },
        { say: "And in polar form, the radius is the distance from the initial line, which is r sine theta. And d s is root of r squared plus r dash squared, d theta.",
          t: R`Polar: $S = 2\pi\displaystyle\int r\sin\theta\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta$`,
          do: [{math: R`S = 2\pi\int r\sin\theta\,\sqrt{r^2 + \left(\frac{dr}{d\theta}\right)^2}\,d\theta`, id: 'y2'}] },
        { say: "Here's a neat check. r equals two cos theta, from nought to pi by two, is a semicircle of radius one. Spun round the initial line, it's a sphere of radius one, area four pi.",
          t: R`$r = 2\cos\theta$, $0 \le \theta \le \frac\pi2$: expect $4\pi$.`,
          do: [{clear: 'board'}, {math: R`r = 2\cos\theta: \ r^2 + r'^2 = 4`, id: 'z1'}] },
        { say: "r squared plus r dash squared is four cos squared plus four sine squared, four. So d s is two d theta. And r sine theta is two cos theta sine theta, which is sine two theta.",
          t: R`$ds = 2\,d\theta$, $r\sin\theta = \sin 2\theta$`, do: [{math: R`S = 2\pi\int_0^{\pi/2}\sin 2\theta \cdot 2\,d\theta = 4\pi`, id: 'z2'}, {box: 'z2'}], pause: 1.4 },
        { say: "Your turn. The curve y equals x squared, from x equals nought to one, is spun round the y axis. Find the surface area.",
          t: R`Your turn: $y = x^2$, $0 \le x \le 1$, about the $y$-axis.`,
          do: [{clear: 'board'}, {try: R`Pause the video and try: rotate $y = x^2$, $0 \le x \le 1$, about the $y$-axis. Find the surface area.`, seconds: 50}] },
        { say: "Use x for the radius. S is two pi times the integral of x root one plus four x squared. That's two pi times one twelfth, one plus four x squared to the three halves, giving pi over six, times five root five minus one. About five point three three.",
          t: R`$S = 2\pi\int_0^1 x\sqrt{1 + 4x^2}\,dx = \frac{\pi}{6}(5\sqrt5 - 1) \approx 5.33$`, do: [{answer: R`$\tfrac{\pi}{6}\left(5\sqrt5 - 1\right) \approx 5.33$`}], pause: 1.4 },
        { say: "The slip: using y for the radius when spinning round the y axis. Ask yourself, how far is the curve from the axis of rotation?",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`y\text{-axis: } 2\pi\int y\,ds`, id: 'bad'}, {strike: 'bad'}, {text: 'The radius is the distance from the axis you spin round', tone: 'good'}] },
        { say: "So the line to keep. S is two pi times the integral of radius times d s. Pick d s for the form of the curve, and the radius for the axis: y for the x axis, x for the y axis, and r sine theta in polar.",
          do: [{text: R`$S = 2\pi\int(\text{radius})\,ds$: radius $y$, $x$ or $r\sin\theta$; $ds$ to match the form.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] },

    /* ---------------------------------------------------------------- Part 7 */
    { part: 'Hyperbolic substitutions', k: [6], layout: 'split',
      figure: { view: [-1.6, 1.6, -0.2, 2.6], axes: true, equal: true },
      beats: [
        { say: "Arc lengths and surface areas are full of square roots, and most of them can't be integrated at all. The ones in exams are chosen to tidy up. Hyperbolic functions are often the key.",
          do: [{title: 'Hyperbolic substitutions'}, {math: R`\int \sqrt{1 + x^2}\,dx = \ ?`, id: 'sq'}, {draw: {fn: 'sqrt(1+x^2)', domain: [-1.5, 1.5], id: 'sq1', color: 'muted', label: R`$\sqrt{1 + x^2}$`}, at: 1},
            {text: R`Exam roots tidy up with $\cosh^2 - \sinh^2 = 1$`, tone: 'muted', id: 'hk', at: 9}] },
        { say: "Here's a hanging chain. Its shape is the catenary, y equals cosh x.",
          t: R`The catenary $y = \cosh x$.`, do: [{fade: 'sq1', at: 0}, {draw: {fn: '(exp(x)+exp(-x))/2', domain: [-1.5, 1.5], id: 'cat', color: 'blue', label: R`$y = \cosh x$`}}] },
        { say: "d y by d x is sinh x. And one plus sinh squared is cosh squared. So the root just becomes cosh x. That's the identity doing all the work.",
          t: R`$1 + \sinh^2 x = \cosh^2 x$, so $\sqrt{1 + \sinh^2x} = \cosh x$.`,
          do: [{math: R`\sqrt{1 + \sinh^2 x} = \cosh x`, id: 'h1'}, {box: 'h1'}], pause: 1.2 },
        { say: "So the length from nought to ln two is the integral of cosh x, which is sinh of ln two.", t: R`$s = \displaystyle\int_0^{\ln 2}\cosh x\,dx = \sinh(\ln 2)$`,
          do: [{draw: {fn: '(exp(x)+exp(-x))/2', domain: [0, 0.693], id: 'arc', color: 'orange'}}, {math: R`s = \int_0^{\ln 2}\cosh x\,dx = \sinh(\ln 2)`, id: 'h2'}] },
        { say: "Sinh of ln two is two minus a half, over two. Three quarters.", t: R`$\sinh(\ln 2) = \frac{2 - \frac12}{2} = \frac34$`,
          do: [{math: R`\sinh(\ln 2) = \frac{2 - \frac12}{2} = \tfrac34`, id: 'h3'}, {box: 'h3'}], pause: 1.4 },
        { say: "Now a root that isn't tidy yet. The length of the parabola y equals a half x squared, from nought to one, is the integral of root one plus x squared.",
          t: R`$y = \frac12x^2$: $s = \displaystyle\int_0^1\sqrt{1 + x^2}\,dx$`,
          do: [{clear: 'all'}, {title: 'Example'}, {math: R`s = \int_0^1\sqrt{1 + x^2}\,dx`, id: 'q'}, {draw: {fn: 'x^2/2', domain: [0, 1], id: 'par', color: 'blue', label: R`$y = \frac12x^2$`}}] },
        { say: "One plus something squared? Make the something sinh u, so the root becomes cosh u. Let x equal sinh u, and d x equals cosh u d u.",
          t: R`$x = \sinh u$, $dx = \cosh u\,du$`, do: [{math: R`x = \sinh u, \quad dx = \cosh u\,du`, id: 'e1'}] },
        { say: "Then the integral becomes cosh u times cosh u, the integral of cosh squared u. Use the double angle identity: cosh squared is a half, one plus cosh two u.",
          t: R`$\int\cosh^2u\,du = \frac12\int(1 + \cosh 2u)\,du = \frac12\left(u + \sinh u\cosh u\right)$`,
          do: [{math: R`\int\cosh^2u\,du = \tfrac12\left(u + \sinh u\cosh u\right)`, id: 'e2'}] },
        { say: "Change back. Sinh u is x, cosh u is root one plus x squared, and u is arsinh x.", t: R`$\frac12\left[\operatorname{arsinh}x + x\sqrt{1 + x^2}\right]_0^1$`,
          do: [{math: R`s = \tfrac12\left[\operatorname{arsinh}x + x\sqrt{1 + x^2}\right]_0^1`, id: 'e3'}] },
        { say: "At one: arsinh one is ln of one plus root two. So s is a half, root two plus ln of one plus root two. About one point one four eight.",
          t: R`$s = \frac12\left(\sqrt2 + \ln(1 + \sqrt2)\right) \approx 1.148$`,
          do: [{math: R`s = \tfrac12\left(\sqrt2 + \ln(1 + \sqrt2)\right) \approx 1.148`, id: 'e4'}, {box: 'e4'}], pause: 1.4 },
        { say: "As a rule: root of one plus x squared, try x equals sinh u. Root of x squared minus one, try x equals cosh u. Each one turns the root into a single hyperbolic function.",
          do: [{clear: 'board'}, {table: [['root', 'substitute'], ['$\\sqrt{1 + x^2}$', '$x = \\sinh u$'], ['$\\sqrt{x^2 - 1}$', '$x = \\cosh u$']]}] },
        { say: "Your turn. Show that the length of the catenary y equals cosh x from minus a to a is two sinh a, and find it when a is ln three.",
          t: R`Your turn: show the length of $y = \cosh x$ from $-a$ to $a$ is $2\sinh a$; find it for $a = \ln 3$.`,
          do: [{try: R`Pause the video and try: show that $y = \cosh x$ from $x = -a$ to $a$ has length $2\sinh a$, and evaluate it for $a = \ln 3$.`, seconds: 45}] },
        { say: "The integral of cosh x from minus a to a is sinh a minus sinh of minus a, which is two sinh a. And sinh of ln three is three minus a third, over two, four thirds. So the length is eight thirds.",
          t: R`$2\sinh(\ln 3) = 3 - \frac13 = \frac83$`, do: [{answer: R`$2\sinh(\ln 3) = \tfrac83$`}], pause: 1.4 },
        { say: "The slip: substituting, but forgetting to change d x too. With x equals sinh u, d x is cosh u d u, and that's where the second cosh comes from.",
          do: [{clear: 'board'}, {title: 'Watch out'}, {math: R`\int\sqrt{1 + x^2}\,dx = \int\cosh u\,du`, id: 'bad'}, {strike: 'bad'}] },
        { say: "So the line to keep. When a square root of one plus x squared, or x squared minus one, appears, a sinh or cosh substitution turns it into a single function you can integrate.",
          do: [{text: R`$\sqrt{1 + x^2}$: $x = \sinh u$. $\ \sqrt{x^2 - 1}$: $x = \cosh u$. Change $dx$ and the limits too.`, id: 'take'}, {box: 'take'}], pause: 1.6 }
      ] }
  ] };
})();
