/* Elements lecture: Taylor series (Pearson Edexcel 9FM0, Further Pure 1 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-taylor",
 "viz": [
  "plot",
  {
   "f": [
    "ln(x)",
    "x-1",
    "(x-1)-(x-1)^2/2+(x-1)^3/3"
   ],
   "x": [
    0.1,
    3
   ],
   "y": [
    -2.5,
    1.5
   ],
   "sx": 0.5,
   "sy": 0.5,
   "vl": [
    1
   ]
  }
 ],
 "hook": "So today, we're going to build series that work near any point you like, not just near zero. And by the end, you'll be able to use them to find limits that look impossible, and even to solve differential equations one term at a time. Here's the problem. l n x has no value at zero, so it can't have a Maclaurin series. But near x equals one, l n x behaves beautifully. Brook Taylor published this idea in 1715, and the series carries his name.",
 "ideas": [
  "So what's a Taylor series? It's a Maclaurin series that's been moved to a new centre, x equals a. It matches the function's value at a, its gradient at a, its second derivative at a, and so on. So instead of powers of x, we use powers of x minus a. The coefficient of x minus a, to the r, is the r th derivative at a, divided by r factorial. Set a to zero, and you get the Maclaurin series back.",
  "When do you need one? Whenever you care about values near a point other than zero. Have a look at l n x near one. The straight line is the first term, and adding the squared and cubed terms bends it closer and closer to the curve. The nearer x is to one, the better the approximation. That's how you'd estimate something like l n of one point one, by hand.",
  "Series are also brilliant for limits. Suppose the limit gives nought over nought. Expand the top and the bottom as series. Then the lowest powers of x cancel, and you can divide through. Now let x tend to zero, and every term that still has an x disappears. What's left is the limit.",
  "And here's a surprising use: solving differential equations without integrating. You know y, and maybe y dash, at the starting point. Put them into the equation to get the second derivative there. Then differentiate the whole equation to get the third derivative, and so on. Put those values into the Taylor series, and you've built the solution term by term."
 ],
 "trap": "Expand in powers of x minus a, not powers of x. Keep each bracket, x minus a, together, and don't multiply them out.",
 "examples": [
  {
   "q": "Find the Taylor series of $\\sin x$ in ascending powers of $(x - \\pi)$, up to the term in $(x - \\pi)^3$.",
   "steps": [
    "f(\\pi) = 0,\\ f'(\\pi) = \\cos\\pi = -1,\\ f''(\\pi) = -\\sin\\pi = 0,\\ f'''(\\pi) = -\\cos\\pi = 1",
    "\\sin x = -(x - \\pi) + \\dfrac{(x - \\pi)^3}{3!} - \\cdots"
   ],
   "a": "-(x - \\pi) + \\tfrac16(x - \\pi)^3",
   "say": [
    "Differentiate three times, and put in x equals pi each time.",
    "Divide each by the right factorial, and keep the powers of x minus pi."
   ]
  },
  {
   "q": "Use series to find $\\displaystyle\\lim_{x \\to 0} \\frac{x - \\arctan x}{x^3}$.",
   "steps": [
    "\\arctan x = x - \\tfrac{x^3}{3} + \\tfrac{x^5}{5} - \\cdots",
    "\\dfrac{x - \\arctan x}{x^3} = \\dfrac{\\frac{x^3}{3} - \\frac{x^5}{5} + \\cdots}{x^3} = \\tfrac13 - \\tfrac{x^2}{5} + \\cdots",
    "\\to \\tfrac13"
   ],
   "a": "\\tfrac13",
   "say": [
    "Use the series for arc tan x.",
    "The x terms cancel, so divide through by x cubed.",
    "As x tends to nought, only a third is left."
   ]
  },
  {
   "q": "Find a series solution, in ascending powers of $x$ up to $x^4$, of $\\dfrac{d^2y}{dx^2} + x\\dfrac{dy}{dx} + y = 0$, given $y = 1$ and $\\dfrac{dy}{dx} = 0$ at $x = 0$.",
   "steps": [
    "y'' = -xy' - y \\Rightarrow y''(0) = -1",
    "y''' = -2y' - xy'' \\Rightarrow y'''(0) = 0",
    "y^{(4)} = -3y'' - xy''' \\Rightarrow y^{(4)}(0) = 3",
    "y = 1 - \\tfrac{x^2}{2} + \\tfrac{3}{4!}x^4 = 1 - \\tfrac12x^2 + \\tfrac18x^4"
   ],
   "a": "1 - \\tfrac12x^2 + \\tfrac18x^4",
   "say": [
    "Rearrange for the second derivative, and put in the starting values: minus one.",
    "Differentiate the equation, using the product rule on x y dash: the third derivative at nought is nought.",
    "Differentiate again: the fourth derivative at nought is three.",
    "Build the series, dividing each derivative by its factorial."
   ]
  },
  {
   "q": "Use series to find $\\displaystyle\\lim_{x \\to 0} \\frac{e^{2x} - 1 - 2x}{x^2}$.",
   "steps": [
    "e^{2x} = 1 + 2x + 2x^2 + \\tfrac43x^3 + \\cdots",
    "\\dfrac{e^{2x} - 1 - 2x}{x^2} = 2 + \\tfrac43x + \\cdots \\to 2"
   ],
   "a": "2",
   "say": [
    "Expand e to the two x.",
    "The first two terms cancel, so divide by x squared and let x tend to nought: the limit is two."
   ]
  },
  {
   "q": "Find the Taylor series of $\\ln x$ about $x = 1$, up to the term in $(x - 1)^3$.",
   "steps": [
    "f(1) = 0,\\ f'(1) = 1,\\ f''(1) = -1,\\ f'''(1) = 2",
    "\\ln x = (x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3"
   ],
   "a": "(x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3"
  },
  {
   "q": "Use series to find $\\displaystyle\\lim_{x \\to 0} \\frac{\\sin x - x}{x^3}$.",
   "steps": [
    "\\sin x = x - \\tfrac{x^3}{6} + \\tfrac{x^5}{120} - \\cdots",
    "\\dfrac{\\sin x - x}{x^3} = -\\tfrac16 + \\tfrac{x^2}{120} - \\cdots",
    "\\to -\\tfrac16"
   ],
   "a": "-\\tfrac16"
  },
  {
   "q": "Find a series solution of $y' = x + y$ with $y(0) = 1$, up to the term in $x^3$.",
   "steps": [
    "y'(0) = 0 + 1 = 1",
    "y'' = 1 + y' \\Rightarrow y''(0) = 2,\\quad y''' = y'' \\Rightarrow y'''(0) = 2",
    "y \\approx 1 + x + \\tfrac{2}{2!}x^2 + \\tfrac{2}{3!}x^3 = 1 + x + x^2 + \\tfrac13x^3"
   ],
   "a": "1 + x + x^2 + \\tfrac13x^3"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each): see js/vx/build.js. */
(() => {
  /* a numerical solution of y' = f(x, y) from (x0, y0) to x1 (RK4), as points for a polyline */
  const solve = (f, x0, y0, x1, n) => {
    const h = (x1 - x0) / n, pts = [[x0, y0]];
    let x = x0, y = y0;
    for (let i = 0; i < n; i++) {
      const k1 = f(x, y), k2 = f(x + h / 2, y + h * k1 / 2), k3 = f(x + h / 2, y + h * k2 / 2), k4 = f(x + h, y + h * k3);
      y += h * (k1 + 2 * k2 + 2 * k3 + k4) / 6; x += h; pts.push([+x.toFixed(4), +y.toFixed(4)]);
    }
    return pts;
  };
  /* y'' = x y from x = 0 with y(0) = y0, y'(0) = v0 (RK4), to x1 */
  const solve2 = (x1, n) => {
    const h = x1 / n, pts = [[0, 1]];
    let x = 0, y = 1, v = 1;
    for (let i = 0; i < n; i++) {
      const f = (x, y, v) => [v, x * y], k1 = f(x, y, v), k2 = f(x + h / 2, y + h * k1[0] / 2, v + h * k1[1] / 2), k3 = f(x + h / 2, y + h * k2[0] / 2, v + h * k2[1] / 2), k4 = f(x + h, y + h * k3[0], v + h * k3[1]);
      y += h * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]) / 6; v += h * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]) / 6; x += h; pts.push([+x.toFixed(4), +y.toFixed(4)]);
    }
    return pts;
  };
  /* the slope field of y' = x^2 + y on the Part 4 view, each mark the same length on screen */
  const field4 = [];
  for (let i = 0; i <= 7; i++) for (let j = 0; j <= 7; j++) {
    const x = -0.9 + i * 0.3, y = 0.4 + j * 0.7, m = x * x + y, kx = 156, ky = 61.5, ux = kx, uy = m * ky, n = Math.hypot(ux, uy), L = 9;
    const dx = ux / n * L / kx, dy = uy / n * L / ky;
    field4.push({seg: [[+(x - dx).toFixed(3), +(y - dy).toFixed(3)], [+(x + dx).toFixed(3), +(y + dy).toFixed(3)]], color: 'muted'});
  }
  EL.lec.specs['fp1-taylor'].video = { asks: 2, scenes: [
    { part: 'The Taylor series about x = a', k: [0], layout: 'split',
      figure: { view: [-0.5, 5.5, -0.5, 5], axes: true, grid: false, equal: false },
      beats: [
        { say: "So today, we're going to build polynomials that copy a function near any point we like, not just near nought. And by the end, you'll be able to approximate values, find tricky limits, and even solve differential equations with a series.",
          do: [{title: 'The Taylor series about $x = a$'}, {draw: [{fn: 'exp(x)', domain: [-0.5, 1.7], id: 'ex', label: '$y=e^x$', labelAt: 1.5, anchor: 'w'}, {fn: 'e*(1 + (x - 1) + (x - 1)^2/2 + (x - 1)^3/6)', domain: [-0.5, 1.8], color: 'pink', dashed: true, id: 'pv'}]}] },
        { say: "You've met Maclaurin series, which copy a function near x equals nought. But what if we care about a different point? Here's e to the x, and the point where x is one.",
          t: "Maclaurin series work near $x = 0$. What about near $x = 1$?",
          do: [{fade: 'pv'}, {highlight: 'ex'}, {draw: {point: [1, 2.718], label: '$(1, e)$', anchor: 'e'}}] },
        { say: "The tangent line at one is the simplest copy. It has the right value and the right slope, but it soon drifts away.",
          do: [{draw: {fn: 'e*(1 + (x - 1) + a*(x - 1)^2/2 + b*(x - 1)^3/6)', domain: [-0.5, 2.6], params: {a: 0, b: 0}, id: 'T', color: 'pink'}}] },
        { say: "Add a squared term, and match the curvature too. It hugs the curve for longer. Now add a cubed term. Closer still. Each term matches one more derivative at x equals one.",
          do: [{animate: {id: 'T', to: {params: {a: 1}}, dur: 2.5}}, {animate: {id: 'T', to: {params: {b: 1}}, dur: 2.5, at: 3.5}}] },
        { say: "So here's the idea. Write f of x as a polynomial in powers of x minus a, with unknown coefficients, c nought, c one, c two, and so on.",
          t: "$f(x) = c_0 + c_1(x - a) + c_2(x - a)^2 + c_3(x - a)^3 + \\cdots$",
          do: [{math: 'f(x) = c_0 + c_1(x - a) + c_2(x - a)^2 + \\cdots', id: 'p1'}, {draw: {label: [1, 0], text: '$a$', anchor: 'n', color: 'yellow'}}] },
        { say: "Why powers of x minus a? Because they're all nought when x equals a. So put x equals a, and every term vanishes except c nought. c nought is f of a.",
          t: "Put $x = a$: $c_0 = f(a)$.",
          do: [{math: 'x = a:\\quad c_0 = f(a)', id: 'p2'}, {draw: {seg: [[1, 0], [1, 2.718]], color: 'yellow', dashed: true, label: '$c_0 = f(a)$', labelAt: 0.35, anchor: 'e'}}] },
        { say: "Differentiate once and put x equals a again. Only c one survives, so c one is f dash of a. Differentiate twice, and two times c two is f double dash of a.",
          t: "$c_1 = f'(a)$, and $2c_2 = f''(a)$.",
          do: [{math: "c_1 = f'(a),\\quad 2c_2 = f''(a)", id: 'p3'}, {draw: {seg: [[0.6, 1.631], [1.4, 3.805]], color: 'green', label: "slope $f'(a)$", labelAt: 1, anchor: 'e'}}] },
        { say: "Carry on, and each time a factorial appears. So c r is the r th derivative at a, over r factorial. That's the Taylor series.",
          t: "$f(x) = f(a) + f'(a)(x - a) + \\frac{f''(a)}{2!}(x - a)^2 + \\cdots$",
          do: [{math: "f(x) = f(a) + f'(a)(x - a) + \\frac{f''(a)}{2!}(x - a)^2 + \\frac{f'''(a)}{3!}(x - a)^3 + \\cdots", id: 'ts'}, {box: 'ts'}, {highlight: 'T'}], pause: 1.5 },
        { say: "You'll also see it written with x plus a in the bracket. f of x plus a is f of a, plus f dash of a times x, and so on. It's the same series, just shifted.",
          t: "Also written $f(x + a) = f(a) + f'(a)x + \\frac{f''(a)}{2!}x^2 + \\cdots$",
          do: [{math: "f(x + a) = f(a) + f'(a)x + \\frac{f''(a)}{2!}x^2 + \\cdots", id: 'alt'}] },
        { say: "Let's use it. Find the Taylor series of root x about x equals four, up to the term in x minus four, cubed. Then estimate root four point two.",
          t: "Expand $\\sqrt x$ about $x = 4$ up to $(x - 4)^3$, and estimate $\\sqrt{4.2}$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Expand $\\sqrt x$ about $x = 4$, up to $(x - 4)^3$. Estimate $\\sqrt{4.2}$.'}, {draw: [{fn: 'sqrt(x)', domain: [0, 5.5], label: '$y = \\sqrt{x}$', labelAt: 1.2, anchor: 'nw'}, {point: [4, 2], label: '$(4, 2)$', anchor: 'se'}]}] },
        { say: "First, the derivatives at four. Root four is two. f dash is a half x to the minus a half, which is a quarter. f double dash is minus a quarter x to the minus three halves, minus a thirty second. And f triple dash is three eighths x to the minus five halves, three over two five six.",
          t: "$f(4) = 2$, $f'(4) = \\frac14$, $f''(4) = -\\frac1{32}$, $f'''(4) = \\frac{3}{256}$.",
          do: [{math: "f(4) = 2,\\ f'(4) = \\tfrac14,\\ f''(4) = -\\tfrac1{32},\\ f'''(4) = \\tfrac{3}{256}", id: 'e1'}, {draw: {seg: [[2.8, 1.7], [5.2, 2.3]], color: 'green', dashed: true, label: 'slope $\\frac14$', labelAt: 0.9, anchor: 'n'}}] },
        { say: "Next, divide by the factorials. Minus a thirty second over two is minus one over sixty four. Three over two five six, over six, is one over five one two.",
          t: "$\\frac{f''(4)}{2!} = -\\frac1{64}$, $\\frac{f'''(4)}{3!} = \\frac1{512}$.",
          do: [{math: '\\sqrt x \\approx 2 + \\tfrac14(x - 4) - \\tfrac1{64}(x - 4)^2 + \\tfrac1{512}(x - 4)^3', id: 'e2'}, {box: 'e2'}, {draw: {fn: '2 + (x - 4)/4 - (x - 4)^2/64 + (x - 4)^3/512', domain: [0.4, 5.5], color: 'pink', dashed: true, label: 'cubic', labelAt: 0.6, anchor: 'se'}}], pause: 1.5 },
        { say: "Then put x equals four point two, so x minus four is nought point two. That gives two point nought four nine three nine. The true value agrees to five decimal places.",
          t: "$x - 4 = 0.2$: $\\sqrt{4.2} \\approx 2.04939$.",
          do: [{math: '\\sqrt{4.2} \\approx 2 + 0.05 - 0.000625 + 0.0000156 = 2.04939', id: 'e3'}, {draw: [{seg: [[4.2, 0], [4.2, 2.049]], color: 'yellow', dashed: true}, {point: [4.2, 2.049], color: 'yellow', label: '$2.04939$', anchor: 'nw'}]}] },
        { say: "Your turn. Find the Taylor series of cos x about x equals pi over three, up to the term in x minus pi over three, squared. Pause the video and try it.",
          t: "Your turn: expand $\\cos x$ about $x = \\frac\\pi3$, up to $\\left(x - \\frac\\pi3\\right)^2$.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: find the Taylor series of $\\cos x$ about $x = \\frac\\pi3$, up to the term in $\\left(x - \\frac\\pi3\\right)^2$.', seconds: 30}] },
        { say: "Cos of pi over three is a half. The derivative, minus sine, gives minus root three over two. The second derivative, minus cos, gives minus a half, and halving that gives minus a quarter.",
          t: "$f = \\frac12$, $f' = -\\frac{\\sqrt3}2$, $\\frac{f''}{2!} = -\\frac14$.",
          do: [{answer: '$\\tfrac12 - \\tfrac{\\sqrt3}{2}\\left(x - \\tfrac\\pi3\\right) - \\tfrac14\\left(x - \\tfrac\\pi3\\right)^2$'},
            {draw: [{fn: 'cos(x)', domain: [-0.5, 2.09], label: '$\\cos x$', labelAt: 0.2, anchor: 'ne'}, {fn: '0.5 - 0.8660*(x - 1.0472) - 0.25*(x - 1.0472)^2', domain: [0.1, 1.9], color: 'pink', dashed: true}, {point: [1.0472, 0.5], label: '$\\left(\\frac\\pi3, \\frac12\\right)$', anchor: 'ne'}]}], pause: 1.5 },
        { say: "The classic slip is to find the right derivatives, then write powers of x instead of powers of x minus a.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\sqrt x \\approx 2 + \\tfrac14x - \\tfrac1{64}x^2', id: 'bad'}, {strike: 'bad'},
            {draw: [{fn: 'sqrt(x)', domain: [0, 5.5]}, {point: [4, 2], label: '$(4, 2)$', anchor: 'se'}, {fn: '2 + x/4 - x^2/64', domain: [-0.5, 5.5], color: 'pink', dashed: true, label: 'misses $(4, 2)$', labelAt: 2.2, anchor: 'nw'}]}] },
        { say: "The derivatives were found at four, so the powers must be of x minus four. Those are the brackets that vanish at x equals four.",
          do: [{math: '\\sqrt x \\approx 2 + \\tfrac14(x - 4) - \\tfrac1{64}(x - 4)^2', id: 'good'}, {highlight: 'good'}, {draw: {fn: '2 + (x - 4)/4 - (x - 4)^2/64', domain: [1.5, 5.5], color: 'green', label: 'right', labelAt: 5.3, anchor: 'n'}}] },
        { say: "So the takeaway. The Taylor series about a uses the derivatives at a, divided by factorials, with powers of x minus a.",
          t: "$f(x) = \\sum \\frac{f^{(r)}(a)}{r!}(x - a)^r$.",
          do: [{text: 'Taylor about $a$: $\\frac{f^{(r)}(a)}{r!}(x - a)^r$, with powers of $(x - a)$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Why expand about a?', k: [1], layout: 'split',
      figure: { view: [-0.2, 3.2, -2.5, 1.6], axes: true, grid: false, equal: false },
      beats: [
        { say: "Why not just use Maclaurin series for everything? Try l n x. A Maclaurin series needs the value at nought, and l n of nought doesn't exist. The graph shoots down to minus infinity.",
          t: "$\\ln x$ has no Maclaurin series: $\\ln 0$ is undefined.",
          do: [{title: 'Why expand about $a$?'}, {draw: {fn: 'ln(x)', domain: [0.05, 3.2], label: '$y=\\ln x$', labelAt: 2.8}}] },
        { say: "So expand about a point where l n x behaves well, and where it's easy to work out. x equals one is perfect: l n one is nought.",
          do: [{draw: {point: [1, 0], label: '$(1, 0)$'}}] },
        { say: "The derivatives are one over x, minus one over x squared, and two over x cubed. At x equals one, they're one, minus one, and two.",
          t: "$f'(x) = \\frac1x$, $f''(x) = -\\frac1{x^2}$, $f'''(x) = \\frac2{x^3}$: at $1$, they are $1$, $-1$, $2$.",
          do: [{math: "f(1) = 0,\\ f'(1) = 1,\\ f''(1) = -1,\\ f'''(1) = 2", id: 'l1'}] },
        { say: "Divide by the factorials. So l n x is x minus one, minus a half x minus one squared, plus a third x minus one cubed.",
          t: "$\\ln x \\approx (x - 1) - \\frac12(x - 1)^2 + \\frac13(x - 1)^3$.",
          do: [{math: '\\ln x \\approx (x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3', id: 'l2'}, {box: 'l2'}, {draw: {fn: '(x - 1) - (x - 1)^2/2 + (x - 1)^3/3', domain: [0, 3.2], color: 'pink', label: 'cubic', labelAt: 0.3}}], pause: 1.5 },
        { say: "Look how it hugs the curve near one, and drifts away further out. That's always the deal: a Taylor series is best close to the point you expanded about.",
          do: [{text: 'Best close to $x = a$; worse further away.', tone: 'muted'}, {draw: [{seg: [[2.5, 0.916], [2.5, 1.5]], color: 'orange', label: 'gap', anchor: 'e'}]}] },
        { say: "Let's test it. Put x equals one point one. Nought point one, minus nought point nought nought five, plus nought point nought nought nought three three. That's nought point nought nine five three three. The true value is nought point nought nine five three one. Superb.",
          t: "$\\ln 1.1 \\approx 0.1 - 0.005 + 0.000333 = 0.09533$; true $0.09531$.",
          do: [{math: '\\ln 1.1 \\approx 0.1 - 0.005 + 0.00033 = 0.09533', id: 'l3', note: 'true $0.09531$'}, {draw: {point: [1.1, 0.0953]}}] },
        { say: "Now try x equals two, far from one. One minus a half plus a third is nought point eight three three. But l n two is nought point six nine three. Not so good.",
          t: "$\\ln 2 \\approx 1 - \\frac12 + \\frac13 = 0.833$; true $0.693$.",
          do: [{math: '\\ln 2 \\approx 1 - \\tfrac12 + \\tfrac13 = 0.833', id: 'l4', note: 'true $0.693$'}, {draw: [{point: [2, 0.693], color: 'blue'}, {point: [2, 0.833], color: 'pink'}]}] },
        { say: "So why does distance matter so much? Each term carries a power of x minus a. When x minus a is small, those powers shrink fast, and the terms you left out hardly matter.",
          do: [{text: 'Small $(x - a)$: the left-out terms are tiny.', tone: 'muted'}, {table: [['$x - a$', '$(x - a)^2$', '$(x - a)^3$', '$(x - a)^4$'], ['$0.1$', '$0.01$', '$0.001$', '$0.0001$'], ['$1$', '$1$', '$1$', '$1$']]}] },
        { say: "So the rule is: to approximate f near some value, expand about a nearby point where f and its derivatives are easy to find.",
          do: [{text: 'Choose $a$ close to the value you need, where $f^{(r)}(a)$ are easy.', id: 'rule', tone: 'accent'}, {box: 'rule'}], pause: 1.5 },
        { say: "Your turn. Find the Taylor series of tan x about x equals pi over four, up to the term in x minus pi over four, squared. Pause the video and try it.",
          t: "Your turn: expand $\\tan x$ about $x = \\frac\\pi4$, up to $\\left(x - \\frac\\pi4\\right)^2$.",
          do: [{clear: 'all'}, {try: 'Pause the video and try: find the Taylor series of $\\tan x$ about $x = \\frac\\pi4$, up to $\\left(x - \\frac\\pi4\\right)^2$.', seconds: 35}] },
        { say: "Tan of pi over four is one. Its derivative is sec squared, which is two there. The second derivative is two sec squared tan, which is four, and over two factorial that's two.",
          t: "$f = 1$, $f' = \\sec^2x = 2$, $f'' = 2\\sec^2x\\tan x = 4$.",
          do: [{answer: '$\\tan x \\approx 1 + 2\\left(x - \\tfrac\\pi4\\right) + 2\\left(x - \\tfrac\\pi4\\right)^2$'},
            {draw: [{fn: 'tan(x)', domain: [-0.2, 1.2], label: '$\\tan x$', labelAt: 1.05, anchor: 'e'}, {fn: '1 + 2*(x - pi/4) + 2*(x - pi/4)^2', domain: [0, 1.15], color: 'pink', dashed: true}, {point: [0.7854, 1], label: '$\\left(\\frac\\pi4, 1\\right)$', anchor: 'nw'}]}], pause: 1.5 },
        { say: "A common slip is to borrow the Maclaurin series of l n of one plus x, and write it for l n x.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\ln x = x - \\tfrac12x^2 + \\tfrac13x^3 - \\cdots', id: 'bad'}, {strike: 'bad'},
            {draw: [{fn: 'ln(x)', domain: [0.05, 3.2], label: '$y=\\ln x$', labelAt: 2.3, anchor: 'se'}, {fn: 'x - x^2/2 + x^3/3', domain: [-0.2, 1.8], color: 'pink', dashed: true, label: 'wrong', labelAt: 1.5, anchor: 'nw'}, {point: [1, 0]}]}] },
        { say: "That series is for l n of one plus x. For l n x about one, every x becomes x minus one.",
          do: [{math: '\\ln x = (x - 1) - \\tfrac12(x - 1)^2 + \\tfrac13(x - 1)^3 - \\cdots', id: 'good'}, {highlight: 'good'}, {draw: {fn: '(x - 1) - (x - 1)^2/2 + (x - 1)^3/3', domain: [0.3, 2.2], color: 'green', label: 'right', labelAt: 0.45, anchor: 'se'}}] },
        { say: "So the takeaway. When a Maclaurin series won't work, or you need a value far from nought, expand about a convenient point near the value you want.",
          do: [{text: 'Expand about a convenient point near the value you need.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Limits with series', k: [2], layout: 'split',
      figure: { view: [-3.2, 3.2, -0.15, 0.65], axes: true, grid: false, equal: false },
      beats: [
        { say: "What happens to x minus sine x, over x times one minus cos x, as x tends to nought? Put in nought, and you get nought over nought. That tells you nothing.",
          t: "$\\displaystyle\\lim_{x \\to 0}\\frac{x - \\sin x}{x(1 - \\cos x)}$ gives $\\frac00$.",
          do: [{title: 'Limits with series'}, {math: '\\lim_{x \\to 0}\\frac{x - \\sin x}{x(1 - \\cos x)}', id: 'q'}] },
        { say: "Here's the graph. There's a gap at nought, but the curve is clearly heading for a definite height. So what is that height?",
          do: [{draw: {fn: '(x - sin(x))/(x*(1 - cos(x)))', domain: [-3.2, 3.2], id: 'g'}}] },
        { say: "The idea: near nought, replace each function by its series. The top and the bottom then share a power of x, which cancels.",
          do: [{text: 'Expand, cancel the common power, then let $x \\to 0$.', tone: 'muted'}, {math: '\\frac{x^3(\\cdots)}{x^3(\\cdots)}', id: 'idea'}, {highlight: 'g'}] },
        { say: "First, the top. Sine x is x minus x cubed over six, plus x to the five over a hundred and twenty. So x minus sine x is x cubed over six, minus x to the five over a hundred and twenty.",
          t: "First, $x - \\sin x = \\frac{x^3}{6} - \\frac{x^5}{120} + \\cdots$",
          do: [{math: 'x - \\sin x = \\tfrac{x^3}{6} - \\tfrac{x^5}{120} + \\cdots', id: 'e1'}] },
        { say: "Next, the bottom. Cos x is one minus x squared over two, plus x to the four over twenty four. So x times one minus cos x is x cubed over two, minus x to the five over twenty four.",
          t: "Next, $x(1 - \\cos x) = \\frac{x^3}{2} - \\frac{x^5}{24} + \\cdots$",
          do: [{math: 'x(1 - \\cos x) = \\tfrac{x^3}{2} - \\tfrac{x^5}{24} + \\cdots', id: 'e2'}] },
        { say: "Then divide the top and the bottom by x cubed.",
          t: "$\\frac{\\frac16 - \\frac{x^2}{120} + \\cdots}{\\frac12 - \\frac{x^2}{24} + \\cdots}$",
          do: [{math: '\\frac{\\frac16 - \\frac{x^2}{120} + \\cdots}{\\frac12 - \\frac{x^2}{24} + \\cdots}', id: 'e3'}] },
        { say: "Now let x tend to nought. Every term with an x vanishes, leaving a sixth over a half. The limit is a third.",
          t: "As $x \\to 0$: $\\frac{1/6}{1/2} = \\frac13$.",
          do: [{math: '\\to \\frac{1/6}{1/2} = \\frac13', id: 'e4'}, {box: 'e4'}, {draw: [{fn: '1/3', domain: [-3.2, 3.2], dashed: true, color: 'muted', label: '$\\frac13$', labelAt: 2.6}, {point: [0, 0.3333], color: 'green'}]}], pause: 1.5 },
        { say: "So why does it work? Near nought, the higher powers are tiny compared with the lowest one. So each side behaves like its first non-zero term, and the limit is the ratio of those.",
          do: [{text: 'Near $0$, each side behaves like its lowest power.', tone: 'muted'}, {table: [['$x = 0.1$', 'exact', 'lowest power'], ['top', '$0.00016658$', '$\\frac{x^3}{6} = 0.00016667$'], ['bottom', '$0.00049958$', '$\\frac{x^3}{2} = 0.0005$']]}] },
        { say: "And for a limit as x tends to a, use a Taylor series about a. For example, as x tends to one, l n x behaves like x minus one.",
          t: "As $x \\to a$, expand about $a$: near $1$, $\\ln x \\approx x - 1$.",
          do: [{clear: 'all'}, {math: 'x \\to 1:\\quad \\ln x = (x - 1) - \\tfrac12(x - 1)^2 + \\cdots', id: 'a1'},
            {draw: [{fn: 'ln(x)', domain: [0.8, 3.2], label: '$\\ln x$', labelAt: 1.6, anchor: 'se'}, {fn: 'x - 1', domain: [0.8, 1.7], color: 'pink', dashed: true, label: '$x - 1$', labelAt: 1.55, anchor: 'w'}, {point: [1, 0], label: '$(1, 0)$', anchor: 'se'}]}] },
        { say: "Your turn. Use series to find the limit, as x tends to one, of l n x over x squared minus one. Pause the video and try it.",
          t: "Your turn: find $\\displaystyle\\lim_{x \\to 1}\\frac{\\ln x}{x^2 - 1}$.",
          do: [{try: 'Pause the video and try: use series to find $\\displaystyle\\lim_{x \\to 1}\\frac{\\ln x}{x^2 - 1}$.', seconds: 30}] },
        { say: "Write x squared minus one as x minus one, times x plus one. The top is x minus one, minus a half x minus one squared, and so on. Cancel x minus one: you get one minus a half x minus one, over x plus one. At x equals one, that's a half.",
          t: "$\\frac{(x - 1) - \\frac12(x - 1)^2 + \\cdots}{(x - 1)(x + 1)} = \\frac{1 - \\frac12(x - 1) + \\cdots}{x + 1} \\to \\frac12$.",
          do: [{answer: '$\\tfrac12$'}, {clear: 'figure'}, {draw: [{fn: 'ln(x)/(x^2 - 1)', domain: [0.76, 3.2], label: '$\\frac{\\ln x}{x^2 - 1}$', labelAt: 2.6, anchor: 'n'}, {fn: '0.5', domain: [-3.2, 3.2], dashed: true, color: 'muted'}, {point: [1, 0.5], color: 'green', label: '$\\frac12$', anchor: 'nw'}]}], pause: 1.5 },
        { say: "The trap is stopping too early. If you use sine x is about x, the top becomes x minus x, which is nought. And you'd wrongly say the limit is nought.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'x - \\sin x \\approx x - x = 0 \\Rightarrow \\text{limit } 0', id: 'bad'}, {strike: 'bad'},
            {draw: [{fn: '(x - sin(x))/(x*(1 - cos(x)))', domain: [-3.2, 3.2]}, {point: [0, 0], color: 'pink', label: 'not $0$', anchor: 'ne'}]}] },
        { say: "Keep going until each side has a term that isn't nought. Here, that's the x cubed term on top.",
          do: [{math: 'x - \\sin x = \\tfrac{x^3}{6} - \\cdots', id: 'good'}, {highlight: 'good'}, {draw: {point: [0, 0.3333], color: 'green', label: '$\\frac13$', anchor: 'ne'}}] },
        { say: "So the takeaway. Expand the top and the bottom, far enough to get a non-zero term on each. Cancel the common power, then let x tend to the limit.",
          do: [{text: 'Expand until each side has a non-zero term; cancel; then take the limit.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Series solutions about x = 0', k: [3], layout: 'split',
      figure: { view: [-1, 1.4, -0.5, 6], axes: true, grid: false, equal: false },
      beats: [
        { say: "Lots of differential equations can't be solved exactly. But we can still find a series that copies the solution near a point. All we need are its derivatives there, and the equation gives us those.",
          do: [{title: 'Series solutions'}, {draw: field4}] },
        { say: "Here's one. d y by d x equals x squared plus y, with y equals one when x equals nought. Find the series for y, up to x to the four.",
          t: "$\\frac{dy}{dx} = x^2 + y$, $y = 1$ when $x = 0$. Find $y$ up to $x^4$.",
          do: [{math: "y' = x^2 + y,\\quad y(0) = 1", id: 'q'}, {draw: {point: [0, 1], label: '$(0, 1)$', anchor: 'nw'}}] },
        { say: "The plan: the Maclaurin series needs y of nought, y dash of nought, y double dash of nought, and so on. We already know y of nought. The equation gives the rest.",
          t: "We need $y(0)$, $y'(0)$, $y''(0)$, …",
          do: [{math: "y = y(0) + y'(0)x + \\frac{y''(0)}{2!}x^2 + \\cdots", id: 'm'}] },
        { say: "First, y dash of nought: put x equals nought into the equation. Nought plus one is one.",
          t: "First, $y'(0) = 0 + 1 = 1$.",
          do: [{clear: 'board'}, {math: "y'(0) = 0 + 1 = 1", id: 'e1'}, {draw: {fn: '1 + x + a*x^2/2 + b*x^3/6 + c*x^4/24', domain: [-1, 1.4], params: {a: 0, b: 0, c: 0}, color: 'pink', id: 'S'}}] },
        { say: "Next, differentiate the whole equation. y double dash equals two x plus y dash. Remember y is a function of x, so its derivative is y dash. At nought, that's one.",
          t: "Next, $y'' = 2x + y'$, so $y''(0) = 1$.",
          do: [{math: "y'' = 2x + y' \\Rightarrow y''(0) = 1", id: 'e2'}, {animate: {id: 'S', to: {params: {a: 1}}, dur: 2}}] },
        { say: "Again: y triple dash equals two plus y double dash. At nought, that's three. And once more: y four dash equals y triple dash, which is three.",
          t: "$y''' = 2 + y''$, so $y'''(0) = 3$; $y'''' = y'''$, so $y''''(0) = 3$.",
          do: [{math: "y''' = 2 + y'' \\Rightarrow y'''(0) = 3", id: 'e3'}, {animate: {id: 'S', to: {params: {b: 3}}, dur: 2}}, {math: "y'''' = y''' \\Rightarrow y''''(0) = 3", id: 'e4', at: 4}, {animate: {id: 'S', to: {params: {c: 3}}, dur: 2}, at: 4}] },
        { say: "Then build the series, dividing by the factorials. One, plus x, plus a half x squared, plus three sixths x cubed, plus three twenty fourths x to the four.",
          t: "$y \\approx 1 + x + \\frac12x^2 + \\frac12x^3 + \\frac18x^4$.",
          do: [{math: 'y \\approx 1 + x + \\tfrac12x^2 + \\tfrac12x^3 + \\tfrac18x^4', id: 'e5'}, {box: 'e5'}, {highlight: 'S'}, {draw: {label: [1.2, 5.4], text: 'series', color: 'pink'}}], pause: 1.5 },
        { say: "This one happens to have an exact solution too, three e to the x, minus x squared, minus two x, minus two. Here it is. Near nought, the series sits right on it.",
          t: "Exact: $y = 3e^x - x^2 - 2x - 2$.",
          do: [{draw: {fn: '3*exp(x) - x^2 - 2*x - 2', domain: [-1, 1.4], label: 'exact', labelAt: 0.9, anchor: 'se'}}, {text: 'Exact: $y = 3e^x - x^2 - 2x - 2$.', tone: 'muted'}] },
        { say: "So why does this work? Each time you differentiate the equation, it tells you the next derivative in terms of ones you already know. It's a ladder: each rung needs the one below.",
          do: [{text: 'Each derivative comes from the ones before it.', tone: 'muted'}, {math: "y(0) \\to y'(0) \\to y''(0) \\to y'''(0) \\to \\cdots", id: 'lad'}] },
        { say: "A second order equation works the same way, but it needs two starting values: y and y dash.",
          do: [{text: "Second order: start from $y(0)$ and $y'(0)$.", tone: 'muted'}, {clear: 'figure'}, {draw: [{point: [0, 1], label: '$y(0) = 1$', anchor: 'nw'}, {seg: [[-0.4, 0.6], [0.4, 1.4]], color: 'green', label: "$y'(0) = 1$", labelAt: 1, anchor: 'e'}]}] },
        { say: "Your turn. d two y by d x squared equals x y, with y equals one and d y by d x equals one when x equals nought. Find the series up to x to the four. Pause the video and try it.",
          t: "Your turn: $y'' = xy$, $y(0) = 1$, $y'(0) = 1$. Find $y$ up to $x^4$.",
          do: [{clear: 'board'}, {try: "Pause the video and try: $y'' = xy$, with $y(0) = 1$ and $y'(0) = 1$. Find the series for $y$ up to $x^4$.", seconds: 40}] },
        { say: "y double dash of nought is nought times one, nought. Differentiate: y triple dash is y plus x y dash, which is one at nought. Again: y four dash is two y dash plus x y double dash, which is two. So y is one plus x, plus a sixth x cubed, plus a twelfth x to the four.",
          t: "$y''(0) = 0$; $y''' = y + xy'$ gives $1$; $y'''' = 2y' + xy''$ gives $2$.",
          do: [{answer: '$y \\approx 1 + x + \\tfrac16x^3 + \\tfrac1{12}x^4$'}, {draw: [{seg: solve2(1.4, 70), color: 'blue', label: 'exact', labelAt: 0.97, anchor: 'nw'}, {fn: '1 + x + x^3/6 + x^4/12', domain: [-1, 1.4], color: 'pink', dashed: true, label: 'series', labelAt: 0.9, anchor: 'se'}]}], pause: 1.5 },
        { say: "The common slip is to differentiate y as if it were a constant. Then the derivative of x squared plus y comes out as just two x.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: "y'' = 2x", id: 'bad'}, {strike: 'bad'}, {draw: [{fn: '3*exp(x) - x^2 - 2*x - 2', domain: [-1, 1.4]}, {point: [0, 1], id: 'mv', label: '$y$ changes', anchor: 'nw'}]}] },
        { say: "y changes with x, so its derivative is y dash. And for y squared, you'd need the chain rule: two y y dash.",
          t: "$\\frac{d}{dx}(y) = y'$ and $\\frac{d}{dx}(y^2) = 2yy'$.",
          do: [{math: "y'' = 2x + y'", id: 'good'}, {highlight: 'good'}, {animate: {id: 'mv', to: {point: [1, 3.155]}, dur: 2.5}}] },
        { say: "So the takeaway. Use the equation to find y dash at the point, then keep differentiating the equation to find each higher derivative. Then build the series.",
          do: [{text: 'Differentiate the equation again and again; put in the point; build the series.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Series solutions about x = a', k: [3], layout: 'split',
      figure: { view: [0.9, 1.45, 1.8, 3.6], axes: true, grid: false, equal: false },
      beats: [
        { say: "What if the starting value isn't at nought? Say d y by d x equals x y plus one, with y equals two when x equals one. Then expand about one, with a Taylor series.",
          t: "$\\frac{dy}{dx} = xy + 1$, $y = 2$ when $x = 1$.",
          do: [{title: 'Series solutions about $x = a$'}, {math: "y' = xy + 1,\\quad y(1) = 2", id: 'q'}] },
        { say: "Here's the true solution, worked out by a computer, step by step. We'll build a series that copies it near x equals one.",
          do: [{draw: [{seg: solve((x, y) => x * y + 1, 1, 2, 1.45, 45), color: 'blue', label: '$y$'}, {point: [1, 2], label: '$(1, 2)$'}]}] },
        { say: "Same ladder as before, but put in x equals one each time. First, y dash of one is one times two, plus one. That's three.",
          t: "First, $y'(1) = 1 \\times 2 + 1 = 3$.",
          do: [{clear: 'board'}, {math: "y'(1) = 1 \\times 2 + 1 = 3", id: 'e1'}] },
        { say: "Next, differentiate. x y needs the product rule: y double dash equals y plus x y dash. At one, that's two plus three, which is five.",
          t: "Next, $y'' = y + xy'$, so $y''(1) = 2 + 3 = 5$.",
          do: [{math: "y'' = y + xy' \\Rightarrow y''(1) = 5", id: 'e2'}] },
        { say: "Again: y triple dash equals y dash, plus y dash plus x y double dash. That's two y dash plus x y double dash. At one, six plus five, eleven.",
          t: "$y''' = 2y' + xy''$, so $y'''(1) = 6 + 5 = 11$.",
          do: [{math: "y''' = 2y' + xy'' \\Rightarrow y'''(1) = 11", id: 'e3'}] },
        { say: "Then the Taylor series about one. Two, plus three times x minus one, plus five halves x minus one squared, plus eleven sixths x minus one cubed.",
          t: "$y \\approx 2 + 3(x - 1) + \\frac52(x - 1)^2 + \\frac{11}6(x - 1)^3$.",
          do: [{math: 'y \\approx 2 + 3(x - 1) + \\tfrac52(x - 1)^2 + \\tfrac{11}{6}(x - 1)^3', id: 'e4'}, {box: 'e4'}, {draw: {fn: '2 + 3*(x - 1) + 2.5*(x - 1)^2 + 11/6*(x - 1)^3', domain: [0.9, 1.45], color: 'pink', dashed: true, label: 'series', labelAt: 1.35}}], pause: 1.5 },
        { say: "Let's estimate y at one point one. x minus one is nought point one, so we get two, plus nought point three, plus nought point nought two five, plus nought point nought nought one eight. About two point three two seven.",
          t: "$y(1.1) \\approx 2 + 0.3 + 0.025 + 0.0018 = 2.327$.",
          do: [{math: 'y(1.1) \\approx 2 + 0.3 + 0.025 + 0.0018 \\approx 2.327', id: 'e5'}, {draw: {point: [1.1, 2.3268]}}] },
        { say: "And the computer's answer is two point three two seven, to three decimal places. The series did it with a few lines of algebra.",
          do: [{text: 'Numerical solution: $y(1.1) = 2.327$ (3 d.p.).', tone: 'good'}, {draw: {label: [1.3, 2.2], text: '$y(1.1) = 2.327$', color: 'green'}}] },
        { say: "So why expand about one, and not nought? Because one is where we know y. At nought, we don't know y at all, so there's nothing to start the ladder.",
          do: [{text: 'Expand about the point where the starting value is given.', tone: 'muted'}, {draw: {seg: [[1, 1.8], [1, 2]], color: 'yellow', dashed: true, label: '$y$ known only here', labelAt: 0.1, anchor: 'e'}}] },
        { say: "Your turn. d y by d x equals x plus y squared, with y equals one when x equals one. Find the series up to the term in x minus one, squared, and estimate y at one point one. Pause the video and try it.",
          t: "Your turn: $\\frac{dy}{dx} = x + y^2$, $y(1) = 1$. Find the series up to $(x - 1)^2$ and estimate $y(1.1)$.",
          do: [{clear: 'all'}, {try: "Pause the video and try: $y' = x + y^2$, $y(1) = 1$. Find the series up to $(x - 1)^2$, and estimate $y(1.1)$.", seconds: 35}] },
        { say: "y dash of one is one plus one, two. y double dash is one plus two y y dash, by the chain rule, which is five. So y is about one, plus two x minus one, plus five halves x minus one squared. At one point one, that's one point two two five.",
          t: "$y'(1) = 2$, $y'' = 1 + 2yy'$ gives $5$: $y \\approx 1 + 2(x - 1) + \\frac52(x - 1)^2$, $y(1.1) \\approx 1.225$.",
          do: [{answer: '$1 + 2(x - 1) + \\tfrac52(x - 1)^2$; $y(1.1) \\approx 1.225$'}], pause: 1.5 },
        { say: "The slip to avoid: putting x equals nought into the derivatives out of habit, when the condition is given at x equals one.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: "y'(0) = 0 \\times 2 + 1", id: 'bad'}, {strike: 'bad'}, {draw: [{seg: solve((x, y) => x * y + 1, 1, 2, 1.45, 45), color: 'blue'}, {point: [1, 2], label: '$(1, 2)$', anchor: 'nw'}]}] },
        { say: "Every derivative is found at x equals one, and the series is in powers of x minus one.",
          do: [{math: "y'(1) = 1 \\times 2 + 1 = 3", id: 'good'}, {highlight: 'good'}, {draw: {seg: [[0.94, 1.82], [1.2, 2.6]], color: 'green', label: 'slope $3$ at $x = 1$', labelAt: 1, anchor: 'e'}}] },
        { say: "So the takeaway. With a starting value at x equals a, find every derivative at a, and write the series in powers of x minus a.",
          do: [{text: 'Starting value at $x = a$: derivatives at $a$, powers of $(x - a)$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] }
  ] };
})();
