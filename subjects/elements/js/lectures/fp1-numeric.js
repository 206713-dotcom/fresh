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
