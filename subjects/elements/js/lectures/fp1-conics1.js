/* Elements lecture: Conic sections 1 (Pearson Edexcel 9FM0, Further Pure 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fp1-conics1",
 "viz": [
  "plot",
  {
   "x": [
    -2,
    9
   ],
   "y": [
    -6.5,
    6.5
   ],
   "sx": 1,
   "sy": 1,
   "par": [
    {
     "x": "t^2",
     "y": "2t",
     "t": [
      -3,
      3
     ]
    }
   ],
   "vl": [
    -1
   ],
   "pts": [
    [
     1,
     0,
     "focus (1, 0)"
    ]
   ]
  }
 ],
 "iv": {
  "2": [
   "plot",
   {
    "f": [
     "4/x"
    ],
    "x": [
     -6,
     6
    ],
    "y": [
     -6,
     6
    ],
    "sx": 1,
    "sy": 1,
    "pts": [
     [
      2,
      2,
      "(ct, c/t)"
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x/2+2"
    ],
    "x": [
     -2,
     9
    ],
    "y": [
     -6.5,
     6.5
    ],
    "sx": 1,
    "sy": 1,
    "par": [
     {
      "x": "t^2",
      "y": "2t",
      "t": [
       -3,
       3
      ]
     }
    ],
    "pts": [
     [
      4,
      4,
      "t = 2"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to study two curves you get by slicing through a cone: the parabola and the rectangular hyperbola. And by the end, you'll be able to find tangents and normals to them, using a parameter to keep the algebra tidy. Here's a real use. A satellite dish is a parabola spun round its axis. Signals arriving parallel to the axis all bounce off the dish into one point, the focus. That's where the receiver sits. And the reason it works is one simple property of the curve.",
 "ideas": [
  "Let's start with the parabola y squared equals four a x. Instead of x and y separately, we can describe every point with one parameter, t: the point a t squared, two a t. Check it: two a t, squared, is four a squared t squared, which is four a times a t squared. The focus is the point a, nought, and the directrix is the vertical line x equals minus a.",
  "So what makes it a parabola? Every point on it is the same distance from the focus as from the directrix. Have a look: pick any point on the curve, measure to the focus, then straight across to the directrix. The two distances match. That's actually the definition. And it's why light from a bulb at the focus reflects off a parabolic mirror into a parallel beam.",
  "The rectangular hyperbola, x y equals c squared, is the other curve here. Its parameter form is c t, c over t, and multiplying them gives c squared, as it should. Its asymptotes are the two axes, which cross at right angles; that's why it's called rectangular. Positive t gives the branch in the first quadrant, and negative t the branch in the third.",
  "So how do we find a tangent? We need d y by d x. You can differentiate implicitly, straight from the Cartesian equation. Or use the parameter: d y by d x is d y by d t divided by d x by d t. Then use y minus y one equals m, times x minus x one. The normal is perpendicular to the tangent, so its gradient is minus one over m.",
  "Here's a different question: when is a given straight line a tangent? Substitute y equals m x plus c into the curve's equation. You get a quadratic in x. A tangent touches the curve at just one point, so that quadratic must have a repeated root. Set the discriminant to zero. For y squared equals four a x, that gives c equals a over m.",
  "It's worth having the general tangents and normals ready. At the point a t squared, two a t, the tangent is t y equals x plus a t squared. The normal is y plus t x equals two a t plus a t cubed. And for x y equals c squared, at c t, c over t, the tangent is x plus t squared y equals two c t. Exam questions often build on these, like finding where two tangents meet."
 ],
 "trap": "The directrix of y squared equals four a x is x equals minus a, not x equals a. The focus and the directrix are on opposite sides of the vertex.",
 "examples": [
  {
   "q": "Find the equation of the tangent to $y^2 = 8x$ at the point $(2t^2, 4t)$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{4}{4t} = \\dfrac1t",
    "y - 4t = \\tfrac1t(x - 2t^2)",
    "ty = x + 2t^2"
   ],
   "a": "ty = x + 2t^2"
  },
  {
   "q": "Find the equation of the normal to $xy = 16$ at the point $\\left(4t, \\frac4t\\right)$.",
   "steps": [
    "\\dfrac{dy}{dx} = \\dfrac{-4/t^2}{4} = -\\dfrac{1}{t^2}",
    "\\text{normal gradient } t^2",
    "y - \\tfrac4t = t^2(x - 4t)"
   ],
   "a": "y = t^2x - 4t^3 + \\tfrac4t"
  },
  {
   "q": "Find the value of $c$ for which $y = 2x + c$ is a tangent to $y^2 = 8x$.",
   "steps": [
    "(2x + c)^2 = 8x \\Rightarrow 4x^2 + (4c - 8)x + c^2 = 0",
    "(4c - 8)^2 - 16c^2 = 0 \\Rightarrow 64 - 64c = 0",
    "c = 1"
   ],
   "a": "c = 1",
   "say": [
    "Substitute the line into the parabola and collect the terms.",
    "A tangent gives a repeated root, so set the discriminant to zero.",
    "So c is one. That matches c equals a over m, with a equal to two and m equal to two."
   ]
  },
  {
   "q": "Find where the tangents to $y^2 = 4x$ at the points with $t = 1$ and $t = 3$ meet.",
   "steps": [
    "t = 1: \\ y = x + 1;\\quad t = 3: \\ 3y = x + 9",
    "3(x + 1) = x + 9 \\Rightarrow x = 3",
    "y = 4"
   ],
   "a": "(3, 4)",
   "say": [
    "Use t y equals x plus a t squared, with a equal to one.",
    "Substitute the first into the second: x is three.",
    "Then y is four. In general, the tangents at p and q meet at a p q, a times p plus q."
   ]
  },
  {
   "q": "Show that $y = -4x + k$ is a tangent to $xy = 4$ exactly when $k = \\pm 8$.",
   "steps": [
    "x(-4x + k) = 4 \\Rightarrow 4x^2 - kx + 4 = 0",
    "k^2 - 4(4)(4) = 0",
    "k^2 = 64 \\Rightarrow k = \\pm 8"
   ],
   "a": "k = \\pm 8",
   "say": [
    "Substitute the line into the hyperbola, and rearrange into a quadratic.",
    "For a tangent, the discriminant is zero.",
    "So k squared is sixty four, and k is plus or minus eight."
   ]
  },
  {
   "q": "Find the focus and the directrix of $y^2 = 12x$.",
   "steps": [
    "4a = 12 \\Rightarrow a = 3",
    "\\text{focus } (3, 0),\\quad \\text{directrix } x = -3"
   ],
   "a": "(3, 0),\\ x = -3"
  }
 ]
});

/* The lesson's own video, in short parts (one syllabus point each), written by hand. */
(function () {
  const R = String.raw;
  const par = (a, id, t) => ({param: [a + "*t^2", (2 * a) + "*t"], t: t || [-2.6, 2.6], id: id || 'par', color: 'blue'});
  EL.lec.specs['fp1-conics1'].video = { asks: 2, scenes: [
    { part: 'Parametric equations and the parabola', k: [0],
      layout: 'split', figure: { view: [-2, 7, -5.5, 5.5], axes: true, equal: true },
      beats: [
        { say: "So today, we're going to meet two curves, the parabola and the rectangular hyperbola, as the paths of a moving point. And by the end, you'll be able to find their equations, their focus and directrix, and the tangent and normal at any point on them.",
          do: [{title: 'Parametric equations'}, {draw: [{param: ['t^2', '2*t'], t: [-2.3, 2.3], color: 'muted', dashed: true, id: 'pv1'}, {fn: '4/x', domain: [0.75, 6.8], color: 'muted', dashed: true, id: 'pv2'}]}] },
        { say: "Let's start with a puzzle. A point moves around the plane. How would you describe the path it traces out?",
          do: [{text: 'How do you describe the path of a moving point?', tone: 'muted'}, {fade: 'pv1'}, {fade: 'pv2'}, {draw: {point: [-1, -3], id: 'W', color: 'yellow'}}, {animate: {id: 'W', to: {point: [2, -1]}, dur: 1.3}, at: 1}, {animate: {id: 'W', to: {point: [1.5, 3]}, dur: 1.3}, at: 2.5}] },
        { say: "Well, here's a neat idea. Instead of one equation linking x and y, we give x and y their own formulas in a third letter, t. We call t the parameter.",
          t: "Give $x$ and $y$ their own formulae in a third letter, $t$: the parameter.",
          do: [{text: 'A parameter $t$ gives $x$ and $y$ a formula each'}, {math: R`x = t^2, \qquad y = 2t`, id: 'xy'}] },
        { say: "Think of t as time. At time zero, x is zero and y is zero, so the point starts at the origin.",
          t: "At $t = 0$ the point is at $(0, 0)$.",
          do: [{fade: 'W'}, {draw: {point: [0, 0], id: 'P', label: '$t = 0$'}}] },
        { say: "When t is one, x is one and y is two. When t is two, x is four and y is four. And negative t just flips the sign of y.",
          t: "$t = 1$ gives $(1, 2)$; $t = 2$ gives $(4, 4)$; negative $t$ flips the sign of $y$.",
          do: [{table: [['$t$', '$-2$', '$-1$', '$0$', '$1$', '$2$'], ['$x$', '$4$', '$1$', '$0$', '$1$', '$4$'], ['$y$', '$-4$', '$-2$', '$0$', '$2$', '$4$']]},
               {draw: [{point: [1, 2], color: 'white'}, {point: [4, 4], color: 'white'}, {point: [1, -2], color: 'white'}, {point: [4, -4], color: 'white'}]}] },
        { say: "Join the dots, and a shape appears. It's a parabola, lying on its side.",
          do: [{draw: par(1)}] },
        { say: "Watch the point run along it as t increases. Every value of t gives exactly one point on the curve.",
          do: [{animate: {id: 'P', to: {point: [1, 2]}, dur: 1}}, {animate: {id: 'P', to: {point: [4, 4]}, dur: 1.2}, at: 1.4}], pause: 0.8 },
        { say: "So how do we get rid of t? We want an equation in x and y alone. That's called the Cartesian equation.",
          do: [{clear: 'board'}, {title: 'Eliminate the parameter'}, {math: R`x = t^2, \qquad y = 2t`}] },
        { say: "From the second formula, t is y over two. Put that into the first, and x is y squared over four.",
          t: "From $y = 2t$, $t = \\frac y2$, so $x = \\frac{y^2}{4}$.",
          do: [{math: R`t = \tfrac y2 \;\Rightarrow\; x = \tfrac{y^2}{4}`, id: 'e1'}] },
        { say: "Multiply by four. y squared equals four x. That's the parabola's Cartesian equation.",
          t: "So $y^2 = 4x$.",
          do: [{replace: 'e1', math: R`y^2 = 4x`}, {box: 'e1'}], pause: 1.2 },
        { say: "In general, the point a t squared, two a t traces out the curve y squared equals four a x. Let's check: two a t, squared, is four a squared t squared. And that's four a, times a t squared, which is four a x.",
          t: "In general, $(at^2, 2at)$ lies on $y^2 = 4ax$: $(2at)^2 = 4a^2t^2 = 4a(at^2)$.",
          do: [{math: R`(at^2,\ 2at): \quad (2at)^2 = 4a\,(at^2) = 4ax`, id: 'g'}] },
        { say: "The number a controls how wide the parabola opens. Watch what happens as a grows from one to two. The curve opens out.",
          t: "The number $a$ sets how wide it opens.",
          do: [{clear: 'figure'}, {draw: {param: ['a*t^2', '2*a*t'], t: [-2.6, 2.6], params: {a: 1}, id: 'pa', color: 'blue', label: '$y^2 = 4ax$'}},
               {animate: {id: 'pa', to: {params: {a: 2}}, dur: 1.6}, at: 1.5}, {animate: {id: 'pa', to: {params: {a: 1}}, dur: 1.4}, at: 3.6}] },
        { say: "So here's the key fact. The parabola y squared equals four a x has parametric equations x equals a t squared and y equals two a t.",
          t: "The parabola $y^2 = 4ax$ has parametric equations $x = at^2$, $y = 2at$.",
          do: [{math: R`y^2 = 4ax: \quad x = at^2,\ \ y = 2at`, id: 'key'}, {box: 'key'}], pause: 1.4 },
        { say: "Let's work through one. A curve has x equals three t squared and y equals six t. Find its Cartesian equation, and the value of a.",
          t: "A curve has $x = 3t^2$, $y = 6t$. Find its Cartesian equation and $a$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'A curve has $x = 3t^2$, $y = 6t$. Find its Cartesian equation and $a$.'}, {draw: {param: ['3*t^2', '6*t'], t: [-0.9, 0.9], id: 'p3', color: 'blue'}}] },
        { say: "Step one. Make t the subject of the simpler formula. y is six t, so t is y over six.",
          t: "$t = \\frac y6$.",
          do: [{math: R`t = \tfrac y6`, id: 's1'}, {draw: {point: [0.75, 3], label: '$t = \\frac12$', anchor: 'e', color: 'yellow'}}] },
        { say: "Step two. Substitute into the other one. x is three times y squared over thirty six, which simplifies to y squared over twelve.",
          t: "$x = 3\\cdot\\frac{y^2}{36} = \\frac{y^2}{12}$.",
          do: [{math: R`x = 3\cdot\tfrac{y^2}{36} = \tfrac{y^2}{12}`, id: 's2'}] },
        { say: "Step three. Tidy up and compare. y squared equals twelve x. Matching with four a x, four a is twelve, so a is three.",
          t: "$y^2 = 12x$, and $4a = 12$ gives $a = 3$.",
          do: [{math: R`y^2 = 12x, \quad 4a = 12 \Rightarrow a = 3`, id: 's3'}, {box: 's3'}, {draw: {label: [2.4, -4.4], text: '$y^2 = 12x$', color: 'blue'}}], pause: 1.4 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $x = 5t^2$, $y = 10t$. Find the Cartesian equation and the value of $a$.', seconds: 25}] },
        { say: "Here's the answer. t is y over ten, so x is five y squared over a hundred, which is y squared over twenty. So y squared equals twenty x, and a is five.",
          t: "$t = \\frac{y}{10}$, so $x = \\frac{y^2}{20}$: $y^2 = 20x$ and $a = 5$.",
          do: [{answer: '$y^2 = 20x$, so $a = 5$'}, {draw: {param: ['5*t^2', '10*t'], t: [-0.5, 0.5], color: 'green', label: '$y^2 = 20x$', labelAt: 0.9}}], pause: 1.4 },
        { say: "Now a slip I see a lot. Someone gets y squared equals twelve x, and says a is twelve. No. a is the number where four a is twelve. So a is three.",
          t: "From $y^2 = 12x$, $a$ is not 12: $4a = 12$, so $a = 3$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`y^2 = 12x \Rightarrow a = 12`, id: 'bad'}, {strike: 'bad'}, {math: R`4a = 12 \Rightarrow a = 3`, id: 'good'},
               {draw: [{param: ['3*t^2', '6*t'], t: [-0.9, 0.9], color: 'blue', label: '$a = 3$', labelAt: 0.97}, {param: ['12*t^2', '48*t'], t: [-0.11, 0.11], color: 'pink', dashed: true, label: '$a = 12$?', labelAt: 0.03}]}] },
        { say: "So the takeaway. Eliminate the parameter, then match your equation to y squared equals four a x to read off a.",
          t: "Eliminate the parameter, then match to $y^2 = 4ax$ to read off $a$.",
          do: [{text: 'Eliminate $t$, then match to $y^2 = 4ax$ to read off $a$.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Focus and directrix', k: [0, 1], layout: 'split', figure: { view: [-3, 8, -7.5, 7.5], axes: true, equal: true }, beats: [
        { say: "Here's something surprising. Satellite dishes, torches and car headlights are all shaped like parabolas. So why that shape?",
          do: [{title: 'Focus and directrix'}, {text: 'Why are satellite dishes parabolas?', tone: 'muted'}, {draw: [par(1), {seg: [[7.6, 3.4], [2.89, 3.4], [1, 0]], arrow: true, color: 'muted', id: 'r0'}, {seg: [[7.6, 1.8], [0.81, 1.8], [1, 0]], arrow: true, color: 'muted', id: 'r1'}, {seg: [[7.6, -1.8], [0.81, -1.8], [1, 0]], arrow: true, color: 'muted', id: 'r2'}, {seg: [[7.6, -3.4], [2.89, -3.4], [1, 0]], arrow: true, color: 'muted', id: 'r3'}]}] },
        { say: "Because a parabola has a special point inside it, called the focus, and a special line outside it, called the directrix.",
          do: [{fade: 'r0'}, {fade: 'r1'}, {fade: 'r2'}, {fade: 'r3'}, {draw: [{point: [1, 0], id: 'S', label: '$S$', color: 'yellow'}, {line: [[-1, -5], [-1, 5]], id: 'dx', dashed: true, color: 'green', label: '$x = -1$'}]}] },
        { say: "Here it's y squared equals four x. The focus is at one, zero, and the directrix is the line x equals minus one.",
          t: "For $y^2 = 4x$: focus $S(1, 0)$, directrix $x = -1$.",
          do: [{math: R`y^2 = 4x: \quad S(1, 0), \quad x = -1`}] },
        { say: "Now pick a point P on the curve, say four, four. Measure its distance to the focus. Then measure its distance straight across to the directrix.",
          t: "Take $P(4, 4)$. Measure $PS$, and $PM$ straight across to the directrix.",
          do: [{draw: [{point: [4, 4], id: 'P', label: '$P$'}, {seg: [[4, 4], [1, 0]], id: 'PS', color: 'yellow'}, {seg: [[4, 4], [-1, 4]], id: 'PM', color: 'green'}, {point: [-1, 4], id: 'M', color: 'green', label: '$M$'}]}] },
        { say: "The distance to the focus is the root of three squared plus four squared, which is five. The distance to the directrix is four plus one, also five.",
          t: "$PS = \\sqrt{3^2 + 4^2} = 5$ and $PM = 4 + 1 = 5$.",
          do: [{math: R`PS = \sqrt{3^2 + 4^2} = 5, \qquad PM = 4 + 1 = 5`, id: 'd1'}] },
        { say: "Coincidence? Let's move P along the curve and watch. The two distances stretch and shrink, but they stay equal the whole time.",
          do: [{animate: {id: 'P', to: {point: [0.25, 1]}, dur: 1.6}}, {animate: {id: 'PS', to: {seg: [[0.25, 1], [1, 0]]}, dur: 1.6}, at: 0}, {animate: {id: 'PM', to: {seg: [[0.25, 1], [-1, 1]]}, dur: 1.6}, at: 0}, {animate: {id: 'M', to: {point: [-1, 1]}, dur: 1.6}, at: 0},
               {animate: {id: 'P', to: {point: [2.25, -3]}, dur: 1.6}, at: 2.2}, {animate: {id: 'PS', to: {seg: [[2.25, -3], [1, 0]]}, dur: 1.6}, at: 2.2}, {animate: {id: 'PM', to: {seg: [[2.25, -3], [-1, -3]]}, dur: 1.6}, at: 2.2}, {animate: {id: 'M', to: {point: [-1, -3]}, dur: 1.6}, at: 2.2}], pause: 1 },
        { say: "That's the defining property. Every point on a parabola is equally far from the focus and from the directrix.",
          do: [{text: 'Every point on a parabola is equally far from the focus and the directrix.', id: 'prop', tone: 'accent'}, {box: 'prop'}], pause: 1.4 },
        { say: "And for y squared equals four a x, the focus is the point a, zero, and the directrix is the line x equals minus a.",
          t: "For $y^2 = 4ax$: focus $(a, 0)$, directrix $x = -a$.",
          do: [{math: R`y^2 = 4ax: \quad \text{focus } (a, 0), \quad \text{directrix } x = -a`, id: 'fd'}, {box: 'fd'}], pause: 1.2 },
        { say: "So why is that true? Let's prove it. Take any point x, y that's as far from a, zero as it is from the line x equals minus a.",
          t: "Take a point $(x, y)$ as far from $(a, 0)$ as from the line $x = -a$.",
          do: [{clear: 'board'}, {title: 'Why it works'}, {math: R`PS = PM`, id: 'pp'}, {highlight: 'PS'}, {highlight: 'PM'}] },
        { say: "Its distance to the focus is the root of x minus a, squared, plus y squared. Its distance to the directrix is x plus a.",
          t: "$\\sqrt{(x - a)^2 + y^2} = x + a$.",
          do: [{math: R`\sqrt{(x - a)^2 + y^2} = x + a`, id: 'p1'}] },
        { say: "Square both sides to get rid of the root.",
          do: [{math: R`(x - a)^2 + y^2 = (x + a)^2`, id: 'p2'}] },
        { say: "Expand both brackets. x squared minus two a x plus a squared plus y squared, equals x squared plus two a x plus a squared.",
          t: "$x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2$.",
          do: [{math: R`x^2 - 2ax + a^2 + y^2 = x^2 + 2ax + a^2`, id: 'p3'}] },
        { say: "The x squared and the a squared cancel on both sides. What's left is y squared equals four a x. Our parabola, exactly.",
          t: "Cancelling leaves $y^2 = 4ax$.",
          do: [{math: R`y^2 = 4ax`, id: 'p4'}, {box: 'p4'}], pause: 1.4 },
        { say: "So the equal distances aren't a coincidence. They're the whole reason the curve has this equation. And that's what a dish uses: the shape sends every ray coming in parallel to its axis to the focus, where the receiver sits.",
          do: [{fade: 'P'}, {fade: 'PS'}, {fade: 'PM'}, {fade: 'M'}, {draw: [{seg: [[7.6, 3.4], [2.89, 3.4], [1, 0]], arrow: true, color: 'yellow', id: 'q0'}, {seg: [[7.6, 1.8], [0.81, 1.8], [1, 0]], arrow: true, color: 'yellow', id: 'q1'}, {seg: [[7.6, -1.8], [0.81, -1.8], [1, 0]], arrow: true, color: 'yellow', id: 'q2'}, {seg: [[7.6, -3.4], [2.89, -3.4], [1, 0]], arrow: true, color: 'yellow', id: 'q3'}]}] },
        { say: "Let's use the property. P lies on y squared equals eight x, and its x coordinate is six. How far is P from the focus?",
          t: "$P$ lies on $y^2 = 8x$ with $x = 6$. Find $PS$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: '$P$ lies on $y^2 = 8x$ and has $x$ coordinate 6. Find the distance from $P$ to the focus.'}, {draw: {param: ['2*t^2', '4*t'], t: [-1.85, 1.85], id: 'p2', color: 'blue', label: '$y^2 = 8x$', labelAt: 0.1}}] },
        { say: "First find a. Four a is eight, so a is two. The focus is two, zero, and the directrix is x equals minus two.",
          t: "$4a = 8$, so $a = 2$: focus $(2, 0)$, directrix $x = -2$.",
          do: [{math: R`4a = 8 \Rightarrow a = 2`, id: 'w1'}, {draw: [{point: [2, 0], label: '$S(2, 0)$', color: 'yellow', anchor: 'se'}, {line: [[-2, -5], [-2, 5]], dashed: true, color: 'green', label: '$x = -2$'}]}] },
        { say: "Now the clever bit. We don't need P's y coordinate at all. The distance to the focus equals the distance to the directrix, and that's six plus two.",
          t: "$PS = PM = 6 + 2 = 8$.",
          do: [{math: R`PS = PM = 6 + 2 = 8`, id: 'w2'}, {box: 'w2'}, {draw: [{point: [6, 6.928], label: '$P$', anchor: 'e'}, {seg: [[6, 6.928], [-2, 6.928]], color: 'green', label: '$8$', anchor: 's'}, {seg: [[6, 6.928], [2, 0]], color: 'yellow', id: 'PS2'}]}], pause: 1.4 },
        { say: "Let's double check the long way. y squared is forty eight. From two, zero, the distance is the root of sixteen plus forty eight, root sixty four, which is eight. It works.",
          t: "Check: $y^2 = 48$, so $PS = \\sqrt{4^2 + 48} = \\sqrt{64} = 8$.",
          do: [{math: R`\sqrt{(6 - 2)^2 + 48} = \sqrt{64} = 8 \ \checkmark`, id: 'w3'}, {highlight: 'PS2'}] },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $P$ lies on $y^2 = 12x$ and has $y$ coordinate 6. Find the distance from $P$ to the focus.', seconds: 25}] },
        { say: "Here's how it goes. Twelve x is thirty six, so x is three. And a is three. So the distance to the focus is x plus a, three plus three, which is six.",
          t: "$12x = 36$ gives $x = 3$; $a = 3$, so $PS = 3 + 3 = 6$.",
          do: [{answer: '$x = 3$, $a = 3$, so $PS = 6$'}, {draw: [{param: ['3*t^2', '6*t'], t: [-1.2, 1.2], color: 'blue'}, {point: [3, 0], color: 'yellow', label: '$S$', anchor: 'se'}, {line: [[-3, -5], [-3, 5]], dashed: true, color: 'green'}, {point: [3, 6], label: '$P(3, 6)$', anchor: 'e'}, {seg: [[3, 6], [3, 0]], color: 'yellow'}, {seg: [[3, 6], [-3, 6]], color: 'green'}]}], pause: 1.4 },
        { say: "Now the classic mistake. Putting the directrix at x equals a. It sits on the opposite side of the vertex from the focus, so it's x equals minus a.",
          t: "The directrix is not $x = a$; it is $x = -a$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\text{directrix } x = a`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{directrix } x = -a`, id: 'ok'},
               {draw: [par(1), {point: [1, 0], label: '$S(a, 0)$', color: 'yellow', anchor: 'se'}, {line: [[-1, -5], [-1, 5]], dashed: true, color: 'green', label: '$x = -a$', labelAt: 0.12}, {line: [[1, -5], [1, 5]], dashed: true, color: 'pink', label: 'not $x = a$', labelAt: 0.95, anchor: 'e'}]}] },
        { say: "So remember this one line. On y squared equals four a x, the distance from any point to the focus is x plus a.",
          t: "On $y^2 = 4ax$: $PS = x + a$.",
          do: [{math: R`PS = x + a`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'The rectangular hyperbola', k: [2], layout: 'split', figure: { view: [-7, 7, -7, 7], axes: true, equal: true }, beats: [
        { say: "Now a different curve. Imagine a rectangle whose area is always four. As it gets longer, it has to get thinner. How do the two sides trade off?",
          do: [{title: 'The rectangular hyperbola'}, {text: 'A rectangle of area 4: how do its sides trade off?', tone: 'muted'}, {draw: [{rect: [[0, 0], 2, 2], id: 'R', fill: true, color: 'orange'}, {point: [2, 2], id: 'C'}]}] },
        { say: "Watch the corner of the rectangle as it stretches and squashes. It traces out a curve.",
          do: [{animate: {id: 'R', to: {rect: [[0, 0], 4, 1]}, dur: 1.4}}, {animate: {id: 'C', to: {point: [4, 1]}, dur: 1.4}, at: 0},
               {animate: {id: 'R', to: {rect: [[0, 0], 0.8, 5]}, dur: 1.8}, at: 1.8}, {animate: {id: 'C', to: {point: [0.8, 5]}, dur: 1.8}, at: 1.8},
               {draw: {fn: '4/x', domain: [0.6, 6], id: 'h1', color: 'blue', label: '$xy = 4$'}, at: 3.8}], pause: 0.8 },
        { say: "Length times width is four, so the corner always satisfies x times y equals four. That curve is a rectangular hyperbola.",
          t: "The corner satisfies $xy = 4$: a rectangular hyperbola.",
          do: [{math: R`xy = 4`, id: 'e'}] },
        { say: "In general we write x y equals c squared. Why c squared, and not just a number? Because then the parametric equations come out really neatly.",
          t: "In general, $xy = c^2$.",
          do: [{replace: 'e', math: R`xy = c^2`}] },
        { say: "Try x equals c t, and y equals c over t. Multiply them, and c t times c over t is c squared, whatever t is. So every one of these points is on the curve.",
          t: "With $x = ct$, $y = \\frac ct$: $xy = ct\\cdot\\frac ct = c^2$ for every $t$.",
          do: [{math: R`x = ct, \quad y = \frac ct \;\Rightarrow\; xy = ct\cdot\frac ct = c^2`, id: 'pe'}, {box: 'pe'}], pause: 1.4 },
        { say: "Here c is two. When t is one, the point is two, two. As t grows, x grows and y shrinks, so the point slides out along the curve.",
          t: "With $c = 2$: $t = 1$ gives $(2, 2)$; as $t$ grows the point slides right.",
          do: [{clear: 'figure'}, {draw: [{fn: '4/x', domain: [0.6, 6], id: 'h1', color: 'blue'}, {point: [2, 2], id: 'P', label: '$t = 1$'}]}, {animate: {id: 'P', to: {point: [4, 1]}, dur: 1.4}, at: 1.2}] },
        { say: "And as t gets close to zero, x shrinks and y shoots up the y axis.",
          do: [{animate: {id: 'P', to: {point: [0.8, 5]}, dur: 1.6}}] },
        { say: "What about negative t? Then x and y are both negative. That puts the point on the other branch, down in the third quadrant.",
          t: "Negative $t$: both coordinates negative, on the other branch.",
          do: [{draw: [{fn: '4/x', domain: [-6, -0.6], id: 'h2', color: 'blue'}, {point: [-2, -2], id: 'Q', label: '$t = -1$'}]}] },
        { say: "The axes are asymptotes. The curve gets closer and closer to them, but never touches, because neither x nor y can ever be zero.",
          do: [{text: 'Asymptotes: the axes, $x = 0$ and $y = 0$.'}, {draw: [{line: [[0, 0], [1, 0]], color: 'green', id: 'ax1'}, {line: [[0, 0], [0, 1]], color: 'green', id: 'ax2'}]}] },
        { say: "And why is it called rectangular? Because its two asymptotes meet at a right angle. It's an ordinary hyperbola, turned through forty five degrees.",
          do: [{text: 'Rectangular: its asymptotes are perpendicular.', tone: 'muted'}, {draw: [{angle: [[1, 0], [0, 0], [0, 1]], right: true, color: 'yellow'}, {line: [[0, 0], [1, 1]], dashed: true, color: 'muted', label: 'axis at $45^\\circ$', labelAt: 0.12}]}] },
        { say: "Let's try one. A curve is given by x equals three t and y equals three over t. Find its Cartesian equation, and the point where t equals two.",
          t: "$x = 3t$, $y = \\frac3t$. Find the Cartesian equation and the point where $t = 2$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: '$x = 3t$, $y = \\dfrac 3t$. Find the Cartesian equation, and the point where $t = 2$.'}, {draw: [{fn: '9/x', domain: [1.3, 7], color: 'blue', id: 'h9'}, {fn: '9/x', domain: [-7, -1.3], color: 'blue'}]}] },
        { say: "Multiply x and y, because that's what kills the t. Three t times three over t is nine. So x y equals nine, and c is three.",
          t: "$xy = 3t\\cdot\\frac3t = 9$, so $c = 3$.",
          do: [{math: R`xy = 3t\cdot\frac 3t = 9 \quad (c = 3)`, id: 'w1'}, {draw: {label: [4.6, 4.2], text: '$xy = 9$', color: 'blue'}}] },
        { say: "When t is two, x is six, and y is three over two.",
          t: "At $t = 2$: $\\left(6, \\frac32\\right)$.",
          do: [{math: R`t = 2: \quad \left(6, \tfrac32\right)`, id: 'w2'}, {draw: {point: [6, 1.5], label: '$t = 2$', anchor: 'n', color: 'yellow'}}] },
        { say: "Quick check: six times three halves is nine. Good, it's on the curve.",
          t: "Check: $6 \\times \\frac32 = 9$.",
          do: [{math: R`6 \times \tfrac32 = 9 \ \checkmark`, id: 'w3'}, {box: 'w2'}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: $x = 5t$, $y = \\dfrac5t$. Write down the Cartesian equation, and the point where $t = -1$.', seconds: 20}] },
        { say: "x y is twenty five. And when t is minus one, the point is minus five, minus five, on the lower branch.",
          t: "$xy = 25$; at $t = -1$ the point is $(-5, -5)$.",
          do: [{answer: '$xy = 25$, and the point $(-5, -5)$'}, {draw: [{fn: '25/x', domain: [3.6, 7], color: 'blue'}, {fn: '25/x', domain: [-7, -3.6], color: 'blue'}, {point: [-5, -5], label: '$t = -1$', anchor: 'se', color: 'yellow'}]}], pause: 1.4 },
        { say: "Careful with c. For x y equals sixteen, c is four, not sixteen. So the points are four t, four over t.",
          t: "For $xy = 16$, $c = 4$: the points are $\\left(4t, \\frac4t\\right)$, not $\\left(16t, \\frac{16}t\\right)$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`xy = 16: \ \left(16t, \tfrac{16}{t}\right)`, id: 'bad'}, {strike: 'bad'}, {math: R`xy = 16 = 4^2: \ \left(4t, \tfrac{4}{t}\right)`, id: 'ok'},
               {draw: [{fn: '16/x', domain: [2.3, 7], color: 'blue'}, {fn: '16/x', domain: [-7, -2.3], color: 'blue'}, {point: [4, 4], label: '$(4, 4)$', anchor: 'ne', color: 'green'}]}] },
        { say: "The takeaway. x y equals c squared has the points c t, c over t, and c is the square root of the number on the right.",
          t: "$xy = c^2$ has points $\\left(ct, \\frac ct\\right)$.",
          do: [{math: R`xy = c^2: \quad \left(ct, \tfrac ct\right)`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'Tangents and normals', k: [3, 5], layout: 'split', figure: { view: [-5, 17, -11, 15], axes: true, equal: true }, beats: [
        { say: "Here's the question exam papers love. At a point on the curve, what's the tangent? And what's the normal, the line at right angles to the tangent?",
          do: [{title: 'Tangents and normals'}, {draw: {param: ['3*t^2', '6*t'], t: [-1.7, 2.3], id: 'par', color: 'blue', label: '$y^2 = 12x$', labelAt: 0.12}}] },
        { say: "Everything starts with the gradient. We can differentiate implicitly, or use the parameter. With the parameter, d y by d x is d y by d t, divided by d x by d t.",
          t: "$\\dfrac{dy}{dx} = \\dfrac{dy/dt}{dx/dt}$.",
          do: [{math: R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}`, id: 'ch'}] },
        { say: "Why does that work? Because a small change in t moves x a little and y a little. The gradient is the change in y over the change in x, and the change in t cancels.",
          do: [{math: R`\frac{\delta y}{\delta x} = \frac{\delta y/\delta t}{\delta x/\delta t}`, id: 'dd'}, {draw: [{point: [3, 6], id: 'A'}, {seg: [[3, 6], [6.75, 9]], dashed: true, color: 'muted', id: 'ch'}, {seg: [[3, 6], [6.75, 6]], color: 'green', label: '$\\delta x$', anchor: 's', id: 'dX'}, {seg: [[6.75, 6], [6.75, 9]], color: 'yellow', label: '$\\delta y$', anchor: 'e', id: 'dY'}]}] },
        { say: "For the parabola, x is a t squared, so d x by d t is two a t. And y is two a t, so d y by d t is two a.",
          t: "$\\frac{dx}{dt} = 2at$ and $\\frac{dy}{dt} = 2a$.",
          do: [{math: R`\frac{dx}{dt} = 2at, \qquad \frac{dy}{dt} = 2a`, id: 'd'}] },
        { say: "Divide them. The gradient is two a over two a t, which is one over t.",
          t: "$\\dfrac{dy}{dx} = \\dfrac{2a}{2at} = \\dfrac1t$.",
          do: [{math: R`\frac{dy}{dx} = \frac{2a}{2at} = \frac 1t`, id: 'g'}, {box: 'g'}], pause: 1.2 },
        { say: "Look at the picture. As the point moves up the curve, t grows, and the tangent gets flatter, just as one over t says.",
          do: [{fade: 'A'}, {fade: 'ch'}, {fade: 'dX'}, {fade: 'dY'}, {draw: [{point: [3, 6], id: 'P', label: '$P$'}, {fn: 'x/t + 3*t', params: {t: 1}, id: 'tan', color: 'yellow', domain: [-5, 17]}]}, {animate: {id: 'P', to: {point: [12, 12]}, dur: 1.6}, at: 1.6}, {animate: {id: 'tan', to: {params: {t: 2}}, dur: 1.6}, at: 1.6}, {animate: {id: 'P', to: {point: [0.75, 3]}, dur: 1.8}, at: 3.6}, {animate: {id: 'tan', to: {params: {t: 0.5}}, dur: 1.8}, at: 3.6}], pause: 0.8 },
        { say: "Now the tangent itself. It goes through a t squared, two a t, with gradient one over t. So y minus two a t equals one over t, times x minus a t squared.",
          t: "$y - 2at = \\frac1t\\left(x - at^2\\right)$.",
          do: [{clear: 'board'}, {title: 'The tangent to $y^2 = 4ax$'}, {math: R`y - 2at = \tfrac1t\left(x - at^2\right)`, id: 't1'}] },
        { say: "Multiply through by t. t y minus two a t squared equals x minus a t squared. Then tidy up: t y equals x plus a t squared.",
          t: "$ty - 2at^2 = x - at^2$, so $ty = x + at^2$.",
          do: [{replace: 't1', math: R`ty - 2at^2 = x - at^2`}, {math: R`ty = x + at^2`, id: 't2'}, {box: 't2'}], pause: 1.2 },
        { say: "The normal is perpendicular to the tangent, so its gradient is the negative reciprocal of one over t. That's minus t.",
          t: "The normal's gradient is $-t$.",
          do: [{text: 'Normal: gradient $-t$, the negative reciprocal of $\\frac1t$.'}, {animate: {id: 'P', to: {point: [3, 6]}, dur: 1.2}}, {animate: {id: 'tan', to: {params: {t: 1}}, dur: 1.2}, at: 0}, {draw: [{fn: '9 - x', color: 'green', id: 'nor', domain: [-3, 15]}, {angle: [[5, 8], [3, 6], [5, 4]], right: true, color: 'white'}]}] },
        { say: "So y minus two a t equals minus t, times x minus a t squared. Rearranged, y plus t x equals two a t plus a t cubed.",
          t: "$y - 2at = -t(x - at^2)$, so $y + tx = 2at + at^3$.",
          do: [{math: R`y + tx = 2at + at^3`, id: 'n'}, {box: 'n'}], pause: 1.2 },
        { say: "And the rectangular hyperbola works the same way. x is c t, so d x by d t is c. y is c over t, so d y by d t is minus c over t squared. The gradient is minus one over t squared.",
          t: "For $xy = c^2$: $\\frac{dx}{dt} = c$, $\\frac{dy}{dt} = -\\frac{c}{t^2}$, so $\\frac{dy}{dx} = -\\frac1{t^2}$.",
          do: [{clear: 'all'}, {title: 'The tangent to $xy = c^2$'}, {math: R`\frac{dy}{dx} = \frac{-c/t^2}{c} = -\frac1{t^2}`, id: 'hg'}, {draw: [{fn: '16/x', domain: [1.1, 17], color: 'blue', label: '$xy = 16$', labelAt: 12}, {fn: '16/x', domain: [-5, -1.5], color: 'blue'}, {point: [4, 4], label: '$t = 1$', anchor: 'sw'}]}] },
        { say: "Put that into the straight line formula at c t, c over t, multiply by t squared, and the tangent comes out as x plus t squared y equals two c t.",
          t: "The tangent at $\\left(ct, \\frac ct\\right)$ is $x + t^2y = 2ct$.",
          do: [{math: R`y - \tfrac ct = -\tfrac1{t^2}(x - ct) \;\Rightarrow\; x + t^2y = 2ct`, id: 'ht'}, {box: 'ht'}, {draw: {fn: '8 - x', domain: [-2, 10], color: 'yellow', label: '$x + y = 8$', labelAt: 8.5}}], pause: 1.2 },
        { say: "You don't need to memorise these. Learn the method, and you can rebuild any of them in a minute. That's what the examiner wants to see anyway.",
          do: [{text: 'Learn the method; rebuild the formula when you need it.', tone: 'muted'}, {highlight: 'hg'}] },
        { say: "Let's do one with numbers. Find the tangent and the normal to y squared equals twelve x, at the point where t equals two.",
          t: "Find the tangent and normal to $y^2 = 12x$ at $t = 2$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Find the tangent and the normal to $y^2 = 12x$ at the point where $t = 2$.'}, {draw: {param: ['3*t^2', '6*t'], t: [-1.7, 2.3], id: 'par', color: 'blue', label: '$y^2 = 12x$', labelAt: 0.12}}] },
        { say: "Four a is twelve, so a is three. The point is a t squared, two a t, which is twelve, twelve.",
          t: "$a = 3$, so the point is $(3\\cdot 4, 6\\cdot 2) = (12, 12)$.",
          do: [{math: R`a = 3: \quad (at^2, 2at) = (12, 12)`, id: 'w1'}, {draw: {point: [12, 12], label: '$(12, 12)$', anchor: 'nw'}}] },
        { say: "The gradient is one over t, which is a half. Let's check it implicitly. Two y d y by d x equals twelve, so d y by d x is six over y, six over twelve. A half again. Good.",
          t: "Gradient $\\frac1t = \\frac12$. Implicitly: $2y\\frac{dy}{dx} = 12$, so $\\frac{dy}{dx} = \\frac6y = \\frac12$.",
          do: [{math: R`m = \tfrac1t = \tfrac12 \quad \left(2y\tfrac{dy}{dx} = 12 \Rightarrow \tfrac{dy}{dx} = \tfrac{6}{12}\right)`, id: 'w2'}] },
        { say: "The tangent. y minus twelve equals a half times x minus twelve. Double it: two y minus twenty four equals x minus twelve. So two y equals x plus twelve.",
          t: "$y - 12 = \\frac12(x - 12)$, so $2y = x + 12$.",
          do: [{math: R`2y = x + 12`, id: 'w3'}, {box: 'w3'}, {draw: {fn: '(x + 12)/2', domain: [-5, 17], color: 'yellow', label: '$2y = x + 12$', labelAt: 0, anchor: 'nw'}}] },
        { say: "The normal has gradient minus two. y minus twelve equals minus two times x minus twelve. So y plus two x equals thirty six.",
          t: "$y - 12 = -2(x - 12)$, so $y + 2x = 36$.",
          do: [{math: R`y + 2x = 36`, id: 'w4'}, {box: 'w4'}, {draw: {fn: '36 - 2*x', domain: [10.6, 17], color: 'green', label: '$y + 2x = 36$', labelAt: 15.5}}] },
        { say: "Always check the point. Twelve plus twenty four is thirty six. It's on the normal.",
          t: "Check: $12 + 24 = 36$.",
          do: [{math: R`12 + 2(12) = 36 \ \checkmark`, id: 'w5'}, {draw: {angle: [[14, 13], [12, 12], [13, 10]], right: true, color: 'white'}}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: find the equation of the tangent to $xy = 16$ at the point where $t = 2$.', seconds: 30}] },
        { say: "c is four, so the point is eight, two. The gradient is minus one over t squared, minus a quarter. So y minus two equals minus a quarter of x minus eight, and that's x plus four y equals sixteen.",
          t: "$c = 4$, point $(8, 2)$, gradient $-\\frac14$: $x + 4y = 16$.",
          do: [{answer: 'Point $(8, 2)$, gradient $-\\frac14$: $x + 4y = 16$'}, {draw: [{fn: '16/x', domain: [1.1, 17], color: 'blue', label: '$xy = 16$', labelAt: 2}, {point: [8, 2], label: '$(8, 2)$', anchor: 'ne'}, {fn: '(16 - x)/4', domain: [-5, 17], color: 'yellow', label: '$x + 4y = 16$', labelAt: 4, anchor: 'sw'}]}], pause: 1.4 },
        { say: "A common slip: using the tangent's gradient for the normal. The normal's gradient is the negative reciprocal. On the parabola that's minus t, not one over t.",
          t: "The normal's gradient is $-t$, not $\\frac1t$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\text{normal gradient } = \tfrac1t`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{normal gradient } = -t`, id: 'ok'},
               {draw: [{param: ['3*t^2', '6*t'], t: [-1.7, 2.3], id: 'par', color: 'blue', label: '$y^2 = 12x$', labelAt: 0.12}, {point: [3, 6], label: '$t = 1$', anchor: 'nw'}, {fn: 'x + 3', domain: [-5, 12], color: 'yellow', label: 'tangent $1$', labelAt: 10}, {fn: '9 - x', domain: [-3, 15], color: 'green', label: 'normal $-1$', labelAt: 7}, {angle: [[5, 8], [3, 6], [5, 4]], right: true, color: 'white'}]}] },
        { say: "The takeaway. Gradient from the parameter, then y minus y one equals m times x minus x one.",
          t: "Gradient from the parameter, then $y - y_1 = m(x - x_1)$.",
          do: [{math: R`\frac{dy}{dx} = \frac{dy/dt}{dx/dt}, \quad y - y_1 = m(x - x_1)`, id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    { part: 'When a line is a tangent', k: [4],
      layout: 'split', figure: { view: [-6.5, 7, -6.5, 6.5], axes: true, equal: true },
      beats: [
        { say: "Here's a different kind of question. Which line with gradient one just touches the parabola y squared equals four x?",
          t: "Which line of gradient 1 touches $y^2 = 4x$?",
          do: [{title: 'When is a line a tangent?'}, {draw: par(1)}] },
        { say: "Let's slide a line with gradient one across the picture. High up, it misses the curve completely. Lower down, it cuts the curve twice. And somewhere in between, it just touches.",
          do: [{draw: {fn: 'x + c', params: {c: 3}, id: 'L', color: 'yellow'}},
               {animate: {id: 'L', to: {params: {c: -1.5}}, dur: 2.4}, at: 1.2}, {animate: {id: 'L', to: {params: {c: 1}}, dur: 1.6}, at: 4}], pause: 0.8 },
        { say: "So how do we catch that moment with algebra? Substitute the line into the curve, and we get a quadratic. Two roots means two crossings. No real roots means it misses.",
          do: [{text: 'Substitute the line into the curve: a quadratic.'}, {list: ['two roots: it cuts the curve twice', 'no real roots: it misses', 'a repeated root: it touches']}, {animate: {id: 'L', to: {params: {c: -1.5}}, dur: 1.4}}, {draw: [{point: [6.662, 5.162], id: 'X1', color: 'pink'}, {point: [0.338, -1.162], id: 'X2', color: 'pink'}]}, {animate: {id: 'L', to: {params: {c: 3}}, dur: 1.4}, at: 4.5}, {fade: 'X1', at: 4.5}, {fade: 'X2', at: 4.5}] },
        { say: "And touching is where the two crossings merge into one. A repeated root. So the discriminant is zero.",
          t: "Touching means a repeated root: $b^2 - 4ac = 0$.",
          do: [{math: R`\text{tangent} \iff b^2 - 4ac = 0`, id: 'disc'}, {box: 'disc'}, {animate: {id: 'L', to: {params: {c: 1}}, dur: 1.4}}, {draw: {point: [1, 2], label: 'one repeated root', anchor: 'nw', color: 'green', id: 'T1'}}], pause: 1.4 },
        { say: "Let's do it in general. Put y equals m x plus c into y squared equals four a x.",
          t: "Put $y = mx + c$ into $y^2 = 4ax$.",
          do: [{clear: 'board'}, {title: 'The condition for $y^2 = 4ax$'}, {math: R`(mx + c)^2 = 4ax`, id: 'g1'}] },
        { say: "Expand and collect. m squared x squared, plus two m c minus four a, times x, plus c squared, equals zero.",
          t: "$m^2x^2 + (2mc - 4a)x + c^2 = 0$.",
          do: [{replace: 'g1', math: R`m^2x^2 + (2mc - 4a)x + c^2 = 0`}] },
        { say: "Now set the discriminant to zero. Two m c minus four a, all squared, minus four m squared c squared, equals zero.",
          t: "$(2mc - 4a)^2 - 4m^2c^2 = 0$.",
          do: [{math: R`(2mc - 4a)^2 - 4m^2c^2 = 0`, id: 'g2'}] },
        { say: "Expand the bracket, and the four m squared c squared terms cancel. We're left with sixteen a squared minus sixteen a m c equals zero. Divide by sixteen a, and c equals a over m.",
          t: "$16a^2 - 16amc = 0$, so $c = \\dfrac am$.",
          do: [{math: R`16a^2 - 16amc = 0 \;\Rightarrow\; c = \frac am`, id: 'g3'}, {box: 'g3'}], pause: 1.4 },
        { say: "Check it against our picture. a is one and m is one, so c is one. The tangent is y equals x plus one, exactly where the sliding line stopped.",
          t: "With $a = 1$, $m = 1$: $c = 1$, so $y = x + 1$.",
          do: [{math: R`a = m = 1: \ y = x + 1`}] },
        { say: "Now the rectangular hyperbola. Put y equals m x plus k into x y equals c squared. That gives m x squared plus k x minus c squared equals zero.",
          t: "Put $y = mx + k$ into $xy = c^2$: $mx^2 + kx - c^2 = 0$.",
          do: [{clear: 'all'}, {title: 'The condition for $xy = c^2$'}, {math: R`x(mx + k) = c^2 \;\Rightarrow\; mx^2 + kx - c^2 = 0`, id: 'h1'}, {draw: [{fn: '9/x', domain: [1.4, 7], color: 'blue', label: '$xy = c^2$', labelAt: 5.5}, {fn: '9/x', domain: [-6.5, -1.4], color: 'blue'}, {fn: 'k - x', params: {k: 8}, color: 'yellow', id: 'M'}]}] },
        { say: "Discriminant zero: k squared plus four m c squared equals zero. So k squared equals minus four m c squared.",
          t: "$k^2 + 4mc^2 = 0$, so $k^2 = -4mc^2$.",
          do: [{math: R`k^2 = -4mc^2`, id: 'h2'}, {box: 'h2'}, {animate: {id: 'M', to: {params: {k: 6}}, dur: 1.4}}, {draw: {point: [3, 3], color: 'green'}}], pause: 1.2 },
        { say: "Notice what that tells us. k squared can't be negative, so m has to be negative. And that makes sense: every tangent to x y equals c squared slopes downwards.",
          do: [{text: '$k^2 \\ge 0$, so $m < 0$: every tangent slopes down.', tone: 'muted'}, {draw: [{fn: 'x + 1', dashed: true, color: 'pink'}, {label: [-3.6, 4], text: '$m > 0$: always cuts', color: 'pink'}]}] },
        { say: "Let's find the tangents to x y equals nine with gradient minus one.",
          t: "Find the tangents to $xy = 9$ with gradient $-1$.",
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Find the tangents to $xy = 9$ with gradient $-1$.'}, {draw: [{fn: '9/x', domain: [1.4, 7], color: 'blue', label: '$xy = 9$', labelAt: 5.5}, {fn: '9/x', domain: [-6.5, -1.4], color: 'blue'}]}] },
        { say: "Substitute y equals minus x plus k. x times minus x plus k equals nine. Rearranged, x squared minus k x plus nine equals zero.",
          t: "$x(-x + k) = 9$, so $x^2 - kx + 9 = 0$.",
          do: [{math: R`x(-x + k) = 9 \;\Rightarrow\; x^2 - kx + 9 = 0`, id: 'w1'}, {draw: {fn: 'k - x', params: {k: 2}, color: 'yellow', id: 'M'}}] },
        { say: "The discriminant is k squared minus thirty six. Set it to zero, and k is six or minus six.",
          t: "$k^2 - 36 = 0$, so $k = \\pm 6$.",
          do: [{math: R`k^2 - 36 = 0 \;\Rightarrow\; k = \pm 6`, id: 'w2'}, {animate: {id: 'M', to: {params: {k: 6}}, dur: 1.4}}] },
        { say: "So there are two tangents, y equals minus x plus six and y equals minus x minus six. One for each branch, touching at three, three and at minus three, minus three.",
          t: "$y = -x + 6$ and $y = -x - 6$, touching at $(3, 3)$ and $(-3, -3)$.",
          do: [{math: R`y = -x \pm 6`, id: 'w3'}, {box: 'w3'}, {draw: [{fn: '-6 - x', color: 'yellow'}, {point: [3, 3], label: '$(3, 3)$', anchor: 'ne'}, {point: [-3, -3], label: '$(-3, -3)$', anchor: 'sw'}]}], pause: 1.2 },
        { say: "Your turn. Pause the video and try this one.",
          do: [{clear: 'figure'}, {try: 'Pause the video and try: find the tangent to $y^2 = 12x$ with gradient $\\frac32$.', seconds: 25}] },
        { say: "a is three, so c is a over m, which is three divided by three halves. That's two. So the tangent is y equals three halves x plus two.",
          t: "$c = \\frac am = 3 \\div \\frac32 = 2$: $y = \\frac32x + 2$.",
          do: [{answer: '$c = \\dfrac am = 2$, so $y = \\frac32x + 2$'}, {draw: [{param: ['3*t^2', '6*t'], t: [-1.03, 1.03], color: 'blue'}, {fn: '1.5*x + 2', domain: [-5.5, 3], color: 'yellow', label: '$y = \\frac32x + 2$', labelAt: -3.5}, {point: [1.3333, 4], color: 'green'}]}], pause: 1.4 },
        { say: "Here's a trap. Setting the discriminant greater than zero. That gives two crossings, a chord, not a tangent. A tangent needs it to be exactly zero.",
          t: "Not $b^2 - 4ac > 0$ (a chord): a tangent needs $b^2 - 4ac = 0$.",
          do: [{clear: 'all'}, {title: 'Watch out'}, {math: R`\text{tangent: } b^2 - 4ac > 0`, id: 'bad'}, {strike: 'bad'}, {math: R`\text{tangent: } b^2 - 4ac = 0`, id: 'ok'},
               {draw: [par(1), {fn: 'x - 1.5', color: 'pink', dashed: true, label: 'chord', labelAt: 3.5}, {point: [6.662, 5.162], color: 'pink'}, {point: [0.338, -1.162], color: 'pink'}, {fn: 'x + 1', color: 'green', label: 'tangent', labelAt: -3}, {point: [1, 2], color: 'green'}]}] },
        { say: "The takeaway. Touching means a repeated root, so the discriminant is zero.",
          do: [{text: 'Touching means a repeated root: discriminant $= 0$.', id: 'take', tone: 'accent'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
