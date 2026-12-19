/* Elements lecture: Volumes of revolution (Pearson Edexcel 9FM0, Core Pure 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-volumes",
 "viz": [
  "plot",
  {
   "f": [
    "sqrt(x)",
    "-sqrt(x)"
   ],
   "x": [
    -0.5,
    4.5
   ],
   "y": [
    -2.5,
    2.5
   ],
   "sx": 1,
   "sy": 1,
   "shade": [
    0,
    0,
    4
   ],
   "c": [
    "#2997ff",
    "rgba(41,151,255,.45)"
   ]
  }
 ],
 "iv": {
  "2": [
   "solid",
   {
    "kind": "cone",
    "h": true
   }
  ],
  "3": [
   "solid",
   {
    "kind": "frustum"
   }
  ]
 },
 "hook": "So today, we're going to find the volume of a solid by spinning a flat shape. And by the end, you'll be able to work out how much a vase or a bowl holds, from the equation of its curve. Picture a potter's wheel. The clay turns, and every point traces out a circle. That's exactly what happens when you rotate a region about an axis. And integration lets us add up all those circles.",
 "ideas": [
  "So how do we find the volume? Well, slice the solid into thin discs, like a loaf of bread. Each disc has radius y and thickness d x, so its volume is pi y squared d x. Add them all up, and the volume is pi times the integral of y squared, d x, between the x limits. Notice that y is squared before you integrate. That's the radius of each disc being squared.",
  "What if we spin about the y axis instead? Then the discs lie flat, so the radius is x and the thickness is d y. The volume is pi times the integral of x squared, d y, between y limits. So first rearrange the curve to get x squared in terms of y. And make sure your limits are y values, not x values.",
  "Some solids aren't a single spin. Have a look at this cone. It's what you get by rotating a straight line through the origin. So for a shape with a hole or a cap, work out the simple pieces and add or subtract them. A cylinder is easy, it's just pi r squared h, so you can often take a cylinder and remove a rotated region. Sketch first, so you know which pieces you're keeping.",
  "Real objects can be modelled this way too. A wine glass, a bowl or a vase can be described by rotating a curve. Once you have a volume, the question might ask about capacity in millilitres, so watch the units: one cubic centimetre is one millilitre. And always be ready to criticise the model. It ignores the thickness of the glass, and the real shape won't match the curve exactly."
 ],
 "trap": "Square y before you integrate. The volume is pi times the integral of y squared, not pi times the integral of y, all squared.",
 "examples": [
  {
   "q": "The region under $y = \\sqrt x$ from $x = 0$ to $x = 4$ is rotated through $2\\pi$ about the $x$-axis. Find the volume.",
   "steps": [
    "V = \\pi\\int_0^4 x\\,dx",
    "= \\pi\\left[\\tfrac{x^2}{2}\\right]_0^4 = 8\\pi"
   ],
   "a": "8\\pi"
  },
  {
   "q": "The region bounded by $y = x^2 + 1$, the coordinate axes and $x = 2$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
   "steps": [
    "V = \\pi\\int_0^2 (x^2 + 1)^2\\,dx = \\pi\\int_0^2 (x^4 + 2x^2 + 1)\\,dx",
    "= \\pi\\left[\\tfrac{x^5}{5} + \\tfrac{2x^3}{3} + x\\right]_0^2",
    "= \\pi\\left(\\tfrac{32}{5} + \\tfrac{16}{3} + 2\\right) = \\tfrac{206\\pi}{15}"
   ],
   "a": "\\tfrac{206\\pi}{15}",
   "say": [
    "Square y first, and expand: x to the four, plus two x squared, plus one.",
    "Integrate term by term.",
    "Put in two and nought: thirty two fifths, plus sixteen thirds, plus two, which is two hundred and six fifteenths of pi."
   ]
  },
  {
   "q": "The region between $y = x^2$, the $y$-axis and $y = 4$ is rotated through $2\\pi$ about the $y$-axis. Find the volume.",
   "steps": [
    "x^2 = y",
    "V = \\pi\\int_0^4 y\\,dy = \\pi\\left[\\tfrac{y^2}{2}\\right]_0^4",
    "= 8\\pi"
   ],
   "a": "8\\pi"
  },
  {
   "q": "The region bounded by $y = x^2$, the $x$-axis and the line $x = 2$ is rotated through $2\\pi$ about the $y$-axis. Find the volume.",
   "steps": [
    "\\text{Cylinder, radius } 2, \\text{ height } 4: \\ \\pi(2^2)(4) = 16\\pi",
    "\\text{Curve to the } y\\text{-axis: } \\pi\\int_0^4 y\\,dy = 8\\pi",
    "V = 16\\pi - 8\\pi = 8\\pi"
   ],
   "a": "8\\pi",
   "say": [
    "Sketch it. Spinning the rectangle up to x equals two gives a cylinder of radius two and height four: sixteen pi.",
    "But the region between the curve and the y axis isn't included. Rotating it gives pi times the integral of y, from nought to four: eight pi.",
    "Subtract: the volume is eight pi."
   ]
  },
  {
   "q": "Show that rotating $y = \\frac rh x$, for $0 \\le x \\le h$, about the $x$-axis gives a cone of volume $\\frac13\\pi r^2h$.",
   "steps": [
    "V = \\pi\\int_0^h \\tfrac{r^2}{h^2}x^2\\,dx",
    "= \\pi\\tfrac{r^2}{h^2}\\left[\\tfrac{x^3}{3}\\right]_0^h",
    "= \\tfrac13\\pi r^2h"
   ],
   "a": "\\tfrac13\\pi r^2h"
  },
  {
   "q": "A bowl is modelled by rotating $y = \\frac14x^2$, for $0 \\le y \\le 9$, through $2\\pi$ about the $y$-axis, with units in cm. Find its capacity.",
   "steps": [
    "x^2 = 4y",
    "V = \\pi\\int_0^9 4y\\,dy = \\pi\\left[2y^2\\right]_0^9",
    "= 162\\pi \\approx 509\\text{ cm}^3"
   ],
   "a": "509\\text{ cm}^3",
   "say": [
    "Rearrange for x squared: four y.",
    "Integrate between the y limits, nought and nine.",
    "That gives a hundred and sixty two pi, about five hundred and nine cubic centimetres. The model ignores the thickness of the bowl."
   ]
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each): see js/vx/build.js. */
(() => {
  /* n thin discs seen side on, under y = f(x) from a to b, each as tall as the curve at its middle */
  const discs = (f, a, b, n, color) => Array.from({length: n}, (_, i) => {
    const w = (b - a) / n, r = f(a + (i + 0.5) * w);
    return {rect: [[a + i * w, -r], w, 2 * r], fill: true, color};
  });
  const rt = Math.sqrt;
  /* the region between x = y^(1/3), the y-axis, y = 1 and y = 8 */
  const cube = [[0, 1], ...Array.from({length: 15}, (_, i) => { const y = 1 + 7 * i / 14; return [Math.cbrt(y), y]; }), [0, 8]];
  EL.lec.specs['fm-volumes'].video = { asks: 2, scenes: [
    { part: 'Volume about the x-axis', k: [0], layout: 'split',
      figure: { view: [-0.6, 4.6, -2.6, 2.6], axes: true, grid: false, equal: true },
      beats: [
        { say: "So today, we're going to take a flat region, spin it round an axis, and find the volume of the solid it sweeps out. And by the end, you'll be able to find volumes about either axis, build up solids with holes in them, and model real things like cups.",
          do: [{title: 'Spinning about the $x$-axis'}, {draw: [{fn: 'sqrt(x)', domain: [0, 4], color: 'muted', id: 'p1'}, {fn: '-sqrt(x)', domain: [0, 4], color: 'muted', id: 'p2'}, {param: ['4 + 0.2*cos(t)', '2*sin(t)'], t: [0, 6.2832], color: 'muted', id: 'p3'}, {vector: [[-0.4, 0], [4.4, 0]], color: 'yellow', id: 'p4'}]}] },
        { say: "Here's a puzzle. Take the curve y equals root x, from nought to four. On the page it's just a line. But spin it round the x axis, and it sweeps out a solid, a bit like the nose of a rocket. So how much space is inside?",
          t: "Take the curve $y = \\sqrt x$ from $0$ to $4$. Spin it round the $x$-axis. How much space is inside?",
          do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {fade: 'p4'}, {draw: [{fn: 'sqrt(x)', domain: [0, 4], id: 'c', label: '$y=\\sqrt{x}$'}, {shade: {fn: 'sqrt(x)', to2: '0', from: 0, to: 4}, id: 'r', color: 'blue'}]}, {text: 'Rotate the region through $2\\pi$ about the $x$-axis.'}] },
        { say: "Let's actually spin it. Watch the curve swing round, underneath the axis and back up the far side.",
          do: [{draw: {fn: 'k*sqrt(x)', params: {k: 1}, domain: [0, 4], id: 'spin', color: 'pink'}}, {animate: {id: 'spin', to: {params: {k: -1}}, dur: 2.5}}] },
        { say: "Every point on the curve travels round in a circle about the axis. So if you cut the solid straight across, every cross section is a circle.",
          do: [{draw: [{param: ['1 + 0.1*cos(t)', 'sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['2 + 0.14*cos(t)', '1.4142*sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['3 + 0.17*cos(t)', '1.7321*sin(t)'], t: [0, 6.2832], color: 'muted'}, {param: ['4 + 0.2*cos(t)', '2*sin(t)'], t: [0, 6.2832], color: 'muted'}]}, {text: 'Every cross-section is a circle.', tone: 'muted'}] },
        { say: "So how do we add up a solid made of circles? Well, think of a loaf of bread. Slice it into thin discs, find the volume of each disc, and add them all up.",
          do: [{clear: 'figure'}, {draw: {fn: 'sqrt(x)', domain: [0, 4], label: '$y=\\sqrt{x}$'}}, {draw: {fn: '-sqrt(x)', domain: [0, 4], dashed: true, color: 'muted'}}] },
        { say: "Here's one slice, at some value of x. Its radius is the height of the curve there, which is y. And its thickness is a tiny step along the axis, called delta x.",
          t: "One slice: its radius is $y$, and its thickness is $\\delta x$.",
          do: [{draw: [{rect: [[2, -1.4142], 0.22, 2.8284], fill: true, color: 'yellow', id: 'disc'}, {label: [2.1, -1.95], text: '$\\delta x$', anchor: 'n'}, {label: [1.9, 0.7], text: '$y$', anchor: 'e'}]}] },
        { say: "A disc is just a very short cylinder. So its volume is pi r squared, times its thickness. That's pi y squared delta x.",
          t: "A disc is a short cylinder: its volume is $\\pi y^2\\,\\delta x$.",
          do: [{math: '\\delta V \\approx \\pi y^2\\,\\delta x', id: 'dv', note: 'one disc'}] },
        { say: "As the slice slides along, its radius changes, because y changes. So every disc has its own volume.",
          do: [{animate: {id: 'disc', to: {rect: [[3.4, -1.8439], 0.22, 3.6878]}, dur: 2}}] },
        { say: "Now stack them up. With a few thick discs, the stack is a rough copy of the solid, with steps in it. Adding their volumes gives the sum of pi y squared delta x.",
          t: "A few thick discs give a rough copy: $\\sum \\pi y^2\\,\\delta x$.",
          do: [{clear: 'figure'}, {draw: {fn: 'sqrt(x)', domain: [0, 4]}}, {draw: discs(rt, 0, 4, 4, 'yellow')}, {math: 'V \\approx \\sum \\pi y^2\\,\\delta x', id: 'sum'}] },
        { say: "Make the discs thinner, and the steps shrink. As delta x tends to nought, the stack fits the solid exactly, and the sum becomes an integral.",
          t: "As $\\delta x \\to 0$, the sum becomes an integral.",
          do: [{clear: 'figure'}, {draw: {fn: 'sqrt(x)', domain: [0, 4]}}, {draw: discs(rt, 0, 4, 16, 'yellow')}] },
        { say: "So here's the result. Rotate the region under a curve, between x equals a and x equals b, through two pi about the x axis. The volume is pi times the integral from a to b of y squared, d x.",
          t: "Rotating through $2\\pi$ about the $x$-axis: $V = \\pi\\int_a^b y^2\\,dx$.",
          do: [{math: 'V = \\pi\\int_a^b y^2\\,dx', id: 'f1'}, {box: 'f1'}], pause: 1.5 },
        { say: "And notice why y is squared. It's the radius of a circle, and the area of a circle goes with its radius squared. That's where the pi comes from, too.",
          do: [{highlight: 'f1'}] },
        { say: "Let's use it. The region under y equals one over x, from x equals one to x equals three, is rotated through two pi about the x axis. Find the exact volume.",
          t: "The region under $y = \\frac1x$ from $x = 1$ to $x = 3$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Rotate the region under $y = \\frac1x$, $1 \\le x \\le 3$, about the $x$-axis.'}, {draw: [{fn: '1/x', domain: [0.4, 4.5], id: 'h', label: '$y=\\frac1x$'}, {shade: {fn: '1/x', to2: '0', from: 1, to: 3}, color: 'blue'}, {fn: '-1/x', domain: [1, 3], dashed: true, color: 'muted'}]}] },
        { say: "First, square y. One over x, squared, is one over x squared. That's what goes inside the integral.",
          t: "First, square $y$: $\\left(\\frac1x\\right)^2 = \\frac1{x^2}$.",
          do: [{math: 'V = \\pi\\int_1^3 \\frac{1}{x^2}\\,dx', id: 'e1'}] },
        { say: "Next, integrate. x to the minus two integrates to minus x to the minus one. So we get minus one over x.",
          t: "Next, integrate: $\\int x^{-2}\\,dx = -x^{-1}$.",
          do: [{math: '= \\pi\\left[-\\frac1x\\right]_1^3', id: 'e2'}] },
        { say: "Then put in the limits. Minus a third, take away minus one, is two thirds. So the volume is two pi over three.",
          t: "Then $-\\frac13 - (-1) = \\frac23$, so $V = \\frac{2\\pi}{3}$.",
          do: [{math: '= \\pi\\left(-\\tfrac13 + 1\\right) = \\tfrac{2\\pi}{3}', id: 'e3'}, {box: 'e3'}], pause: 1.5 },
        { say: "Does that size look sensible? The solid is a short trumpet, two units long, with a radius of one at its widest. A cylinder that size would be two pi. Ours is less. Good.",
          do: [{text: 'Check: it fits inside a cylinder of volume $\\pi(1^2)(2) = 2\\pi$.', tone: 'muted'}, {draw: {rect: [[1, -1], 2, 2], color: 'yellow', dashed: true, label: 'cylinder', anchor: 'c'}}] },
        { say: "Now your turn. The region between the curve y equals three x minus x squared and the x axis is rotated through two pi about the x axis. Find the exact volume. Pause the video and try it.",
          t: "Your turn: the region between $y = 3x - x^2$ and the $x$-axis is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{fn: '3*x - x^2', domain: [-0.3, 3.3], label: '$y=3x-x^2$'}, {shade: {fn: '3*x - x^2', to2: '0', from: 0, to: 3}, color: 'blue'}]}, {try: 'Pause the video and try: rotate the region between $y = 3x - x^2$ and the $x$-axis through $2\\pi$ about the $x$-axis. Find the exact volume.', seconds: 30}] },
        { say: "Here's how it goes. The curve meets the axis at nought and three, so those are the limits. Square it to get nine x squared, minus six x cubed, plus x to the four. Integrate, put in three, and you get eighty one pi over ten.",
          t: "Limits $0$ and $3$. $(3x - x^2)^2 = 9x^2 - 6x^3 + x^4$. Integrating gives $\\frac{81\\pi}{10}$.",
          do: [{math: '\\pi\\int_0^3 (9x^2 - 6x^3 + x^4)\\,dx = \\pi\\left[3x^3 - \\tfrac32x^4 + \\tfrac15x^5\\right]_0^3', id: 'y1'}, {answer: '$\\tfrac{81\\pi}{10}$'}], pause: 1.5 },
        { say: "Now, the mistake I see most. Some people integrate y first, and then square the answer, like this.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: 'V = \\pi\\left(\\int_a^b y\\,dx\\right)^2', id: 'bad'}, {strike: 'bad'}, {draw: {fn: 'sqrt(x)', domain: [0, 4]}}, {draw: discs(rt, 0, 4, 8, 'yellow')}] },
        { say: "So why is that wrong? Well, squaring a total isn't the same as adding up the squares. Each disc's radius has to be squared on its own, before you add the discs together.",
          do: [{math: 'V = \\pi\\int_a^b y^2\\,dx', id: 'good'}, {highlight: 'good'}] },
        { say: "So here's the one line to keep. About the x axis, the volume is pi times the integral of y squared, d x. Square first, then integrate.",
          t: "About the $x$-axis, $V = \\pi\\int_a^b y^2\\,dx$. Square first, then integrate.",
          do: [{text: 'About the $x$-axis: $V = \\pi\\int_a^b y^2\\,dx$. Square first, then integrate.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Volume about the y-axis', k: [1], layout: 'split',
      figure: { view: [-3, 3, -0.6, 8.6], axes: true, grid: false, equal: true },
      beats: [
        { say: "What if we spin about the y axis instead? Think of a glass or a bowl. Its shape is a curve, rotated about an upright axis.",
          do: [{title: 'Spinning about the $y$-axis'}, {draw: [{fn: 'x^2', domain: [0, 2], id: 'c', label: '$y=x^2$'}, {seg: [[0, 4], [2, 4]], color: 'muted'}]}] },
        { say: "Take the region between y equals x squared, the y axis, and the line y equals four. Now spin it round the y axis. The curve swings across to the other side.",
          t: "Take the region between $y = x^2$, the $y$-axis and $y = 4$, and spin it about the $y$-axis.",
          do: [{draw: {param: ['k*sqrt(t)', 't'], t: [0, 4], params: {k: 1}, id: 'spin', color: 'pink'}}, {animate: {id: 'spin', to: {params: {k: -1}}, dur: 2.5}}] },
        { say: "This time the slices are flat, like coins in a stack. Each coin is horizontal, at some height y.",
          t: "The slices are horizontal coins, each at some height $y$.",
          do: [{draw: {rect: [[-1.4142, 2], 2.8284, 0.22], fill: true, color: 'yellow', id: 'coin'}}] },
        { say: "Its radius is the distance across to the curve, which is x. And its thickness is a tiny step up the axis, delta y. So its volume is pi x squared delta y.",
          t: "Its radius is $x$ and its thickness is $\\delta y$, so its volume is $\\pi x^2\\,\\delta y$.",
          do: [{draw: [{label: [0.7, 1.75], text: '$x$', anchor: 'n'}]}, {math: '\\delta V \\approx \\pi x^2\\,\\delta y', id: 'dv', note: 'one coin'}] },
        { say: "Slide the coin up, and it gets wider, because x grows as y grows.",
          do: [{animate: {id: 'coin', to: {rect: [[-1.8974, 3.6], 3.7947, 0.22]}, dur: 2}}] },
        { say: "Add up all the coins, and let delta y shrink to nought, just as before. You get the volume about the y axis: pi times the integral from c to d of x squared, d y.",
          t: "Adding the coins and letting $\\delta y \\to 0$: $V = \\pi\\int_c^d x^2\\,dy$.",
          do: [{math: 'V = \\pi\\int_c^d x^2\\,dy', id: 'f2'}, {box: 'f2'}], pause: 1.5 },
        { say: "So everything swaps over. The radius is x, so you need x squared written in terms of y. And the limits are y values, where the region starts and stops up the axis.",
          do: [{list: ['Write $x^2$ in terms of $y$.', 'Use limits on the $y$-axis.']}, {draw: [{label: [1.2, 1.3], text: '$x^2 = y$', anchor: 'e'}, {seg: [[-2.4, 4], [2.4, 4]], color: 'yellow', dashed: true, id: 'top'}, {label: [-2.4, 4.5], text: '$y = 4$', anchor: 'e'}]}] },
        { say: "So why can't we keep x in the integral? Well, the coins are stacked up the y axis, so we're adding along y. The variable you integrate with must match the direction you're slicing.",
          do: [{text: 'Slicing along $y$ means integrating with respect to $y$.', tone: 'muted'}, {draw: [{rect: [[-0.7071, 0.5], 1.4142, 0.22], fill: true, color: 'muted'}, {rect: [[-1.2247, 1.5], 2.4495, 0.22], fill: true, color: 'muted'}, {rect: [[-1.5811, 2.5], 3.1623, 0.22], fill: true, color: 'muted'}, {vector: [[-2.6, 0.3], [-2.6, 3.7]], color: 'pink', label: '$\\delta y$', anchor: 'e'}]}] },
        { say: "Let's try one. The region bounded by the curve y equals x cubed, the y axis, and the lines y equals one and y equals eight, is rotated through two pi about the y axis. Find the exact volume.",
          t: "The region bounded by $y = x^3$, the $y$-axis, $y = 1$ and $y = 8$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Region between $y = x^3$, the $y$-axis, $y = 1$ and $y = 8$; rotate about the $y$-axis.'}, {draw: [{fn: 'x^3', domain: [0, 2.04], label: '$y=x^3$'}, {poly: cube, fill: true, color: 'blue'}, {seg: [[0, 8], [2, 8]], color: 'muted'}, {seg: [[0, 1], [1, 1]], color: 'muted'}]}] },
        { say: "First, get x squared in terms of y. If y is x cubed, then x is the cube root of y. So x squared is y to the power two thirds.",
          t: "First, $x = y^{1/3}$, so $x^2 = y^{2/3}$.",
          do: [{math: 'x = y^{1/3} \\Rightarrow x^2 = y^{2/3}', id: 'e1'}] },
        { say: "Next, the limits. The region runs from y equals one up to y equals eight. Those are the limits we need, not x values.",
          t: "Next, the limits: $y = 1$ to $y = 8$.",
          do: [{math: 'V = \\pi\\int_1^8 y^{2/3}\\,dy', id: 'e2'}] },
        { say: "Then integrate. Add one to the power to get five thirds, and divide by five thirds, which means times three fifths.",
          t: "Then integrate: $\\int y^{2/3}\\,dy = \\frac35y^{5/3}$.",
          do: [{math: '= \\pi\\left[\\tfrac35 y^{5/3}\\right]_1^8', id: 'e3'}] },
        { say: "Eight to the five thirds is two to the five, which is thirty two. One to the five thirds is one. So the volume is three pi over five, times thirty one. That's ninety three pi over five.",
          t: "$8^{5/3} = 32$, so $V = \\frac{3\\pi}{5}(32 - 1) = \\frac{93\\pi}{5}$.",
          do: [{math: '= \\tfrac{3\\pi}{5}(32 - 1) = \\tfrac{93\\pi}{5}', id: 'e4'}, {box: 'e4'}], pause: 1.5 },
        { say: "Quick sense check. The solid fits inside a cylinder of radius two and height seven, which is twenty eight pi. Our answer is about eighteen pi. Less, and not by a silly amount. Good.",
          t: "Check: a cylinder of radius $2$, height $7$ has volume $28\\pi$; ours is $18.6\\pi$.",
          do: [{text: 'Check: less than the cylinder $\\pi(2^2)(7) = 28\\pi$.', tone: 'muted'}, {draw: {rect: [[-2, 1], 4, 7], color: 'yellow', dashed: true}}] },
        { say: "Your turn. The region bounded by y equals l n x, the y axis, the x axis and the line y equals one, is rotated through two pi about the y axis. Find the exact volume. Pause the video and try it.",
          t: "Your turn: the region bounded by $y = \\ln x$, the $y$-axis, the $x$-axis and $y = 1$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{fn: 'ln(x)', domain: [0.05, 2.9], label: '$y=\\ln x$'}, {seg: [[0, 1], [2.718, 1]], color: 'muted'}]}, {try: 'Pause the video and try: the region bounded by $y = \\ln x$, the $y$-axis, the $x$-axis and $y = 1$ is rotated through $2\\pi$ about the $y$-axis. Find the exact volume.', seconds: 30}] },
        { say: "Rearrange first: x is e to the y, so x squared is e to the two y. The limits are nought and one. Integrating gives a half e to the two y, so the volume is pi over two, times e squared minus one.",
          t: "$x = e^y$, so $x^2 = e^{2y}$. $V = \\pi\\int_0^1 e^{2y}\\,dy = \\frac\\pi2(e^2 - 1)$.",
          do: [{math: 'V = \\pi\\int_0^1 e^{2y}\\,dy = \\tfrac\\pi2\\left[e^{2y}\\right]_0^1', id: 'y1'}, {answer: '$\\tfrac{\\pi}{2}(e^2 - 1)$'}], pause: 1.5 },
        { say: "The classic slip here is using x limits. In the cube example, x runs from one to two, so someone writes the integral from one to two.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\pi\\int_1^2 y^{2/3}\\,dy', id: 'bad'}, {strike: 'bad'}, {draw: [{fn: 'x^3', domain: [0, 2.04], label: '$y=x^3$'}, {poly: cube, fill: true, color: 'blue'}, {seg: [[1, 0.5], [2, 0.5]], color: 'pink', id: 'xl'}, {label: [2.1, 0.5], text: '$x$: 1 to 2', anchor: 'e', color: 'pink'}]}] },
        { say: "But you're integrating d y, so the limits must be y values. One to eight, not one to two.",
          do: [{math: '\\pi\\int_1^8 y^{2/3}\\,dy', id: 'good'}, {highlight: 'good'}, {fade: 'xl'}, {draw: [{seg: [[-0.5, 1], [-0.5, 8]], color: 'yellow', id: 'yl'}, {label: [-0.6, 4.5], text: '$y$: 1 to 8', anchor: 'w'}]}] },
        { say: "So, about the y axis: the volume is pi times the integral of x squared, d y, with x squared in terms of y and limits up the y axis.",
          t: "About the $y$-axis, $V = \\pi\\int_c^d x^2\\,dy$, with $y$ limits.",
          do: [{text: 'About the $y$-axis: $V = \\pi\\int_c^d x^2\\,dy$, with $x^2$ in terms of $y$ and $y$ limits.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Compound solids', k: [2], layout: 'split',
      figure: { view: [-0.4, 2.6, -4.6, 4.6], axes: true, grid: false, equal: false },
      beats: [
        { say: "Some solids aren't one simple spin. A pencil is a cylinder with a cone on the end. A pipe is a cylinder with a hole down the middle. So how do we handle those?",
          do: [{title: 'Compound solids'}, {draw: [{poly: [[0, 0], [0.8, 1.4], [0.8, -1.4]], fill: true, color: 'yellow', id: 'p1'}, {rect: [[0.8, -1.4], 1.6, 2.8], fill: true, color: 'blue', id: 'p2'}, {label: [0.4, 2.3], text: 'cone', color: 'yellow', id: 'p3'}, {label: [1.6, 2.3], text: 'cylinder', color: 'blue', id: 'p4'}]}] },
        { say: "Start with the simplest piece, a cone. A cone is just a straight line through the origin, spun round the axis.",
          do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {fade: 'p4'}, {draw: {fn: '2*x', domain: [0, 2], id: 'ln', label: '$y=\\frac{r}{h}x$', labelAt: 1}}, {draw: {fn: 'k*2*x', domain: [0, 2], params: {k: 1}, id: 'spin', color: 'pink'}}, {animate: {id: 'spin', to: {params: {k: -1}}, dur: 2.5}}, {draw: [{param: ['2 + 0.12*cos(t)', '4*sin(t)'], t: [0, 6.2832], color: 'muted'}, {label: [1.5, -0.5], text: '$h$', anchor: 'n'}, {label: [2.2, 2], text: '$r$', anchor: 'w'}]}] },
        { say: "Let's check our formula gives the cone we know. Take a cone of height h and base radius r. The line goes through the origin and the point h, r, so its gradient is r over h.",
          t: "A cone of height $h$ and radius $r$ comes from $y = \\frac{r}{h}x$.",
          do: [{math: 'y = \\frac{r}{h}x', id: 'c1'}] },
        { say: "So the volume is pi times the integral from nought to h of r squared over h squared, times x squared.",
          t: "$V = \\pi\\int_0^h \\frac{r^2}{h^2}x^2\\,dx$.",
          do: [{math: 'V = \\pi\\int_0^h \\frac{r^2}{h^2}x^2\\,dx', id: 'c2'}] },
        { say: "x squared integrates to x cubed over three. Put in h, and we get pi r squared over h squared, times h cubed over three. That's a third pi r squared h, exactly the cone formula you already know.",
          t: "$= \\frac{\\pi r^2}{h^2}\\cdot\\frac{h^3}{3} = \\frac13\\pi r^2h$, the cone formula.",
          do: [{math: '= \\frac{\\pi r^2}{h^2}\\cdot\\frac{h^3}{3} = \\tfrac13\\pi r^2h', id: 'c3'}, {box: 'c3'}], pause: 1.5 },
        { say: "So integration agrees with geometry. And that means we can mix them. Use known formulas for cones and cylinders, and integrate only the curved pieces.",
          do: [{text: 'Cones and cylinders: use the formulas. Curved pieces: integrate.', tone: 'muted'}, {math: '\\text{cone } \\tfrac13\\pi r^2h, \\quad \\text{cylinder } \\pi r^2h', id: 'geo'}] },
        { say: "Now the interesting case. When the region is the gap between two curves, the solid has a hole down the middle. Its slices aren't discs any more. They're washers, discs with a hole in.",
          do: [{clear: 'all'}, {title: 'Washers'}, {draw: [{fn: '2*x', domain: [0, 2.1], label: '$y=2x$', labelAt: 0.7, id: 'L2'}, {fn: 'x^2', domain: [0, 2.1], color: 'yellow', label: '$y=x^2$', labelAt: 1.8, id: 'Lx'}, {shade: {fn: '2*x', to2: 'x^2', from: 0, to: 2}, color: 'blue'}]}] },
        { say: "Spin it, and look at a slice at x equals one. The outer edge comes from the line, radius two. The hole comes from the curve, radius one.",
          t: "At $x = 1$: outer radius $2$ from the line, inner radius $1$ from the curve.",
          do: [{draw: [{fn: '-2*x', domain: [0, 2], dashed: true, color: 'muted'}, {fn: '-x^2', domain: [0, 2], dashed: true, color: 'muted'}]}, {draw: [{rect: [[1, -2], 0.1, 1], fill: true, color: 'yellow', id: 'w1'}, {rect: [[1, 1], 0.1, 1], fill: true, color: 'yellow', id: 'w2'}, {label: [1.12, 2.5], text: '$R=2$', anchor: 'e'}, {label: [1.12, 0.6], text: '$r=1$', anchor: 'e'}]}] },
        { say: "A washer's face is the big circle take away the small one. That's pi R squared minus pi r squared.",
          t: "A washer's area is $\\pi R^2 - \\pi r^2$.",
          do: [{math: '\\pi R^2 - \\pi r^2', id: 'wa'}] },
        { say: "So the volume is the outer solid minus the inner solid. Pi times the integral of the outer y squared, minus the inner y squared.",
          t: "$V = \\pi\\int_a^b \\left(y_1^2 - y_2^2\\right)dx$, outer minus inner.",
          do: [{math: 'V = \\pi\\int_a^b \\left(y_{\\text{out}}^2 - y_{\\text{in}}^2\\right)dx', id: 'wv'}, {box: 'wv'}], pause: 1.5 },
        { say: "Let's do this one properly. The region between the line y equals two x and the curve y equals x squared is rotated through two pi about the x axis. Find the exact volume.",
          t: "The region between $y = 2x$ and $y = x^2$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'board'}, {title: 'Example'}, {math: 'y = 2x, \\quad y = x^2', id: 'e0'}] },
        { say: "First, where do they meet? Two x equals x squared, so x is nought or two. Those are the limits.",
          t: "First, $x^2 = 2x$ gives $x = 0$ or $2$.",
          do: [{math: 'x^2 = 2x \\Rightarrow x = 0,\\ 2', id: 'e1'}] },
        { say: "Which one is outside? Try x equals one. The line gives two, the curve gives one. So the line is the outer edge, and the curve makes the hole.",
          do: [{text: 'At $x = 1$: line $2$, curve $1$. The line is outer.', tone: 'muted'}, {draw: [{point: [1, 2], color: 'blue'}, {point: [1, 1], color: 'yellow'}]}] },
        { say: "The outer solid is a cone, with radius four and height two. So it's a third, times pi, times sixteen, times two. That's thirty two pi over three.",
          t: "The outer solid is a cone: $\\frac13\\pi(4^2)(2) = \\frac{32\\pi}{3}$.",
          do: [{math: 'V_{\\text{cone}} = \\tfrac13\\pi(4^2)(2) = \\tfrac{32\\pi}{3}', id: 'e2'}, {highlight: 'L2'}] },
        { say: "The hole needs integrating. Pi times the integral of x to the four, from nought to two, is thirty two pi over five.",
          t: "The hole: $\\pi\\int_0^2 x^4\\,dx = \\frac{32\\pi}{5}$.",
          do: [{math: 'V_{\\text{hole}} = \\pi\\int_0^2 x^4\\,dx = \\tfrac{32\\pi}{5}', id: 'e3'}, {highlight: 'Lx'}] },
        { say: "Then subtract. Thirty two pi over three, minus thirty two pi over five, is sixty four pi over fifteen.",
          t: "$V = \\frac{32\\pi}{3} - \\frac{32\\pi}{5} = \\frac{64\\pi}{15}$.",
          do: [{math: 'V = \\tfrac{32\\pi}{3} - \\tfrac{32\\pi}{5} = \\tfrac{64\\pi}{15}', id: 'e4'}, {box: 'e4'}], pause: 1.5 },
        { say: "Your turn. The region between y equals root x and y equals x is rotated through two pi about the x axis. Find the exact volume. Pause the video and try it.",
          t: "Your turn: the region between $y = \\sqrt x$ and $y = x$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.",
          do: [{clear: 'all'}, {draw: [{fn: 'sqrt(x)', domain: [0, 1.6], label: '$y=\\sqrt{x}$'}, {fn: 'x', domain: [0, 1.6], color: 'yellow', label: '$y=x$'}, {shade: {fn: 'sqrt(x)', to2: 'x', from: 0, to: 1}, color: 'blue'}]}, {try: 'Pause the video and try: the region between $y = \\sqrt x$ and $y = x$ is rotated through $2\\pi$ about the $x$-axis. Find the exact volume.', seconds: 30}] },
        { say: "They meet at nought and one, and root x is on top in between. So it's pi times the integral of x minus x squared. That's pi times a half minus a third, which is pi over six.",
          t: "They meet at $0$ and $1$; $\\sqrt x$ is outer. $V = \\pi\\int_0^1 (x - x^2)\\,dx = \\pi\\left(\\frac12 - \\frac13\\right) = \\frac\\pi6$.",
          do: [{math: 'V = \\pi\\int_0^1 \\left(x - x^2\\right)dx', id: 'y1'}, {answer: '$\\tfrac{\\pi}{6}$'}], pause: 1.5 },
        { say: "Here's the trap with washers. It's tempting to subtract first, and then square. Pi times the integral of two x minus x squared, all squared.",
          do: [{clear: 'all'}, {title: 'The usual mistake'}, {math: '\\pi\\int_0^2 \\left(2x - x^2\\right)^2dx', id: 'bad'}, {strike: 'bad'}, {draw: [{fn: '2*x', domain: [0, 2.1], color: 'muted'}, {fn: 'x^2', domain: [0, 2.1], color: 'muted'}, {shade: {fn: '2*x', to2: 'x^2', from: 0, to: 2}, color: 'blue'}]}] },
        { say: "So what does that actually find? It spins the gap down onto the axis, which makes a solid with no hole. It gives sixteen pi over fifteen, which is wrong. Square each radius separately, then subtract.",
          t: "That gives $\\frac{16\\pi}{15}$, a solid with no hole. Square each radius, then subtract.",
          do: [{math: '\\pi\\int_0^2 \\left((2x)^2 - (x^2)^2\\right)dx', id: 'good'}, {highlight: 'good'}, {draw: [{fn: '2*x - x^2', domain: [0, 2], color: 'pink', label: '$y=2x-x^2$', labelAt: 0.5}, {shade: {fn: '2*x - x^2', to2: '0', from: 0, to: 2}, color: 'pink'}, {fn: '-(2*x - x^2)', domain: [0, 2], color: 'pink', dashed: true}]}] },
        { say: "So the takeaway. Build compound solids from simple pieces. And for a washer, it's outer squared minus inner squared, never the difference squared.",
          do: [{text: 'Washers: $\\pi\\int(y_{\\text{out}}^2 - y_{\\text{in}}^2)\\,dx$, never $\\pi\\int(y_{\\text{out}} - y_{\\text{in}})^2\\,dx$.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] },
    { part: 'Modelling real objects', k: [3], layout: 'split',
      figure: { view: [-4.6, 4.6, -0.8, 9.2], axes: true, grid: false, equal: true },
      beats: [
        { say: "Volumes of revolution aren't just exam puzzles. Anything made on a lathe or a potter's wheel is a solid of revolution. Cups, vases, bowls, table legs. So we can model how much they hold.",
          do: [{title: 'Modelling a cup'}, {draw: [{fn: 'x^2/4', domain: [-4, 4], color: 'muted', id: 'p1'}, {param: ['4*cos(t)', '4 + 0.4*sin(t)'], t: [0, 6.2832], color: 'muted', id: 'p2'}, {label: [0, 5.4], text: 'a bowl', color: 'muted', id: 'p3'}]}] },
        { say: "Here's a cup. Its inside is modelled by rotating the curve y equals a half x squared about the y axis, for y from nought to eight. Lengths are in centimetres.",
          t: "The inside of a cup: $y = \\frac12x^2$ rotated about the $y$-axis, $0 \\le y \\le 8$, in cm.",
          do: [{fade: 'p1'}, {fade: 'p2'}, {fade: 'p3'}, {draw: [{fn: '0.5*x^2', domain: [-4, 4], id: 'cup', label: '$y=\\frac12x^2$'}, {param: ['4*cos(t)', '8 + 0.45*sin(t)'], t: [0, 6.2832], color: 'muted'}]}, {text: 'Inside of a cup: $y = \\frac12x^2$, $0 \\le y \\le 8$, about the $y$-axis (cm).'}] },
        { say: "So how much does it hold? It's spun about the y axis, so first get x squared in terms of y. x squared is two y.",
          t: "About the $y$-axis, so $x^2 = 2y$.",
          do: [{math: 'x^2 = 2y', id: 'm1'}] },
        { say: "The volume is pi times the integral from nought to eight of two y, d y. That's pi times y squared, between nought and eight, which is sixty four pi.",
          t: "$V = \\pi\\int_0^8 2y\\,dy = \\pi\\left[y^2\\right]_0^8 = 64\\pi$.",
          do: [{math: 'V = \\pi\\int_0^8 2y\\,dy = \\pi\\left[y^2\\right]_0^8 = 64\\pi', id: 'm2'}] },
        { say: "Sixty four pi is about two hundred and one cubic centimetres. And one cubic centimetre is one millilitre. So the cup holds about two hundred and one millilitres.",
          t: "$64\\pi \\approx 201\\text{ cm}^3$, and $1\\text{ cm}^3 = 1\\text{ ml}$, so about $201$ ml.",
          do: [{math: '64\\pi \\approx 201\\text{ cm}^3 = 201\\text{ ml}', id: 'm3'}, {box: 'm3'}], pause: 1.5 },
        { say: "So the modelling steps are always the same. Set up axes, write the curve, decide which axis it spins about, find the volume, then answer in the units the question uses.",
          do: [{clear: 'board'}, {list: ['Axes and the curve', 'Which axis it spins about', 'The volume', 'Units of the question', 'Criticise the model']}, {highlight: 'cup'}] },
        { say: "Now a better question. If we pour in a hundred millilitres, how deep is the water? This time the volume is known, and the unknown is the limit.",
          do: [{draw: {shade: {fn: '0.5*x^2', to2: 'max(0.5*x^2, h)', from: -4, to: 4}, params: {h: 0.05}, color: 'blue', id: 'water'}}] },
        { say: "Fill it to a depth h. The volume of water is pi times the integral from nought to h of two y, which is pi h squared.",
          t: "Water to depth $h$: $V = \\pi\\int_0^h 2y\\,dy = \\pi h^2$.",
          do: [{clear: 'board'}, {math: 'V(h) = \\pi\\int_0^h 2y\\,dy = \\pi h^2', id: 'd1'}] },
        { say: "Set that equal to a hundred. Pi h squared is a hundred, so h is the square root of a hundred over pi. That's about five point six four centimetres.",
          t: "$\\pi h^2 = 100$, so $h = \\sqrt{100/\\pi} \\approx 5.64$ cm.",
          do: [{math: '\\pi h^2 = 100 \\Rightarrow h \\approx 5.64\\text{ cm}', id: 'd2'}, {box: 'd2'}, {animate: {id: 'water', to: {params: {h: 5.64}}, dur: 2.5}}], pause: 1.5 },
        { say: "Here's something surprising. The cup is eight centimetres deep, but half its volume sits in the top two and a third centimetres. That's because the cup is widest at the top.",
          t: "Half of $64\\pi$ needs $h = \\sqrt{32} \\approx 5.66$ cm: half the volume is in the top $2.3$ cm.",
          do: [{text: 'Half full at $h = \\sqrt{32} \\approx 5.66$ cm.', tone: 'muted'}, {draw: [{seg: [[-3.36, 5.66], [3.36, 5.66]], color: 'yellow', dashed: true, id: 'half'}, {label: [-1.75, 6.9], text: 'half the volume', id: 'hl'}]}] },
        { say: "Your turn. How much does the cup hold when it's filled to a depth of four centimetres? Give your answer in millilitres, to three significant figures. Pause the video and try it.",
          t: "Your turn: how much does the cup hold when filled to a depth of $4$ cm? Give your answer in ml to 3 s.f.",
          do: [{fade: 'half'}, {fade: 'hl'}, {animate: {id: 'water', to: {params: {h: 4}}, dur: 1.5}}, {try: 'Pause the video and try: how much does the cup hold when filled to a depth of $4$ cm? Answer in ml, to 3 s.f.', seconds: 20}] },
        { say: "It's pi times four squared, so sixteen pi. That's about fifty point three millilitres. Only a quarter of the full cup, even though it's filled to half the depth.",
          t: "$\\pi(4^2) = 16\\pi \\approx 50.3$ ml, a quarter of the cup.",
          do: [{answer: '$16\\pi \\approx 50.3$ ml'}], pause: 1.5 },
        { say: "Scaling is another neat trick. If a bigger cup has every length one and a half times as long, its volume is one point five cubed times as much. That's about six hundred and seventy nine millilitres.",
          t: "Every length $\\times 1.5$ means volume $\\times 1.5^3$: $64\\pi \\times 3.375 \\approx 679$ ml.",
          do: [{clear: 'board'}, {math: '64\\pi \\times 1.5^3 \\approx 679\\text{ ml}', id: 's1', note: 'lengths × 1.5'}] },
        { say: "Now, every model has limits. So what does this one leave out?",
          do: [{list: ['The cup has a thickness: this is the inside only.', 'A real cup is not exactly a parabola.', 'Real cups have a flat base.', 'Lengths are measured and rounded.']}, {draw: [{fn: '0.45*x^2 - 0.5', domain: [-4.4, 4.4], color: 'pink', dashed: true, id: 'wall'}, {label: [2.6, 1.4], text: 'outer wall', anchor: 'e', color: 'pink'}, {seg: [[-1, -0.5], [1, -0.5]], color: 'pink', id: 'base'}]}] },
        { say: "In an exam, a criticism has to be about this situation. Say something specific, like the cup has a thickness, or its base is flat. Not something vague like it's not accurate.",
          do: [{text: 'Criticise the model for this object, not in general.', tone: 'muted'}, {highlight: 'wall'}, {highlight: 'base'}] },
        { say: "One slip with units, though. Sixty four pi is in cubic centimetres. It is not sixty four pi litres. A litre is a thousand cubic centimetres, so the cup holds about nought point two litres.",
          t: "$64\\pi$ is in $\\text{cm}^3$, not litres: about $0.201$ litres.",
          do: [{clear: 'board'}, {title: 'The usual mistake'}, {text: 'Capacity $= 64\\pi$ litres', id: 'bad'}, {strike: 'bad'}, {text: '$64\\pi\\text{ cm}^3 \\approx 201\\text{ ml} \\approx 0.201$ litres', id: 'good', tone: 'good'}] },
        { say: "So the takeaway. Rotate the curve, find the volume, then answer in the question's units, and say what the model leaves out.",
          do: [{text: 'Model: rotate the curve, find the volume, use the right units, criticise the model.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.5 }
      ] }
  ] };
})();
