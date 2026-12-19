/* Elements lecture: Polar coordinates (Pearson Edexcel 9FM0, Core Pure 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-polar",
 "viz": [
  "plot",
  {
   "x": [
    -1.2,
    4.6
   ],
   "y": [
    -2.25,
    2.25
   ],
   "sx": 1,
   "sy": 1,
   "pol": [
    {
     "r": "2*(1+cos(t))",
     "t": [
      0,
      "2pi"
     ]
    }
   ],
   "pts": [
    [
     1.5,
     2.598,
     "θ = π/3"
    ]
   ]
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "x": [
     -1,
     5
    ],
    "y": [
     -2.3,
     2.3
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "4*cos(t)",
      "t": [
       "-pi/2",
       "pi/2"
      ]
     }
    ]
   }
  ],
  "2": [
   "plot",
   {
    "x": [
     -2.6,
     2.6
    ],
    "y": [
     -2.25,
     2.25
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "2*cos(2*t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ],
  "3": [
   "plot",
   {
    "x": [
     -1.6,
     5.6
    ],
    "y": [
     -3.4,
     3.4
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "3+2*cos(t)",
      "t": [
       0,
       "2pi"
      ]
     }
    ]
   }
  ],
  "5": [
   "plot",
   {
    "x": [
     -0.8,
     3.6
    ],
    "y": [
     -1.8,
     1.8
    ],
    "sx": 1,
    "sy": 1,
    "pol": [
     {
      "r": "1+cos(t)",
      "t": [
       0,
       "2pi"
      ]
     },
     {
      "r": "3*cos(t)",
      "t": [
       "-pi/2",
       "pi/2"
      ]
     }
    ]
   }
  ]
 },
 "hook": "So today, we're going to describe points by how far away they are and in which direction, instead of across and up. And by the end, you'll be able to sketch heart shapes, spirals and petals, and find the areas they enclose. Picture a radar screen. The beam sweeps round from the centre, and each blip is marked by its distance and its angle. That's exactly how polar coordinates work. And some curves that are horrible in x and y become beautifully simple.",
 "ideas": [
  "So how do polar and Cartesian coordinates connect? Picture the point at distance r and angle theta. Drop a perpendicular, and you get a right-angled triangle. So x is r cos theta, y is r sine theta, and r squared is x squared plus y squared. A handy trick when converting: multiply the polar equation by r, so you get r squared and r cos theta terms you can swap out.",
  "How do you sketch a polar curve? Make a table of r at key angles, like nought, pi over two, pi and three pi over two. Then plot each point as a distance along that direction from the pole. Have a look at r equals a, times one plus cos theta. It starts at two a, shrinks to nothing at pi, and grows back again. That's a heart shape, called a cardioid.",
  "Some curves come up again and again, so it's worth knowing them on sight. r equals a is a circle round the pole, and theta equals alpha is a half-line. r equals two a cos theta is a circle that passes through the pole. r equals k theta is a spiral that winds outwards. And r equals p sec of alpha minus theta is actually a straight line. Then there are the petals: r equals a cos two theta has two petals along the initial line, and r squared equals a squared cos two theta is a figure of eight.",
  "Here's an important rule. In this course, r is never negative. So where the formula gives a negative r, you simply don't draw anything. That's why r equals a cos two theta has only two petals here, not four. And for r equals a, times p plus q cos theta, the shape depends on p and q. If p equals q, it's a cardioid, with a point at the pole. If p is between q and two q, there's a dimple. And if p is at least two q, it's a smooth egg shape.",
  "So how do we find the area inside a polar curve? Split it into thin slices, like slices of a pizza. Each slice is nearly a sector of a circle, with area a half r squared times its tiny angle. Add them all up, and the area is a half times the integral of r squared, d theta, between the two angles. Notice that r is squared, so you'll often need the double angle formula for cos squared.",
  "For the area between two curves, start by finding where they meet: set the two r's equal and solve for theta. Then sketch carefully, and work out which curve is the boundary over each range of angles. Often you add a piece from one curve to a piece from the other, or take one away from another. Use symmetry about the initial line when you can, and double the answer. It saves a lot of work.",
  "Finally, tangents. A tangent parallel to the initial line is where the curve is at its highest or lowest. So y, which is r sine theta, is stationary: set its derivative with respect to theta to zero. A tangent perpendicular to the initial line is where x, r cos theta, is stationary. So differentiate r cos theta instead. Then solve for theta and find r."
 ],
 "trap": "Square r before you integrate: the area is a half times the integral of r squared. And only use the angles where r is zero or positive.",
 "examples": [
  {
   "q": "Show that $r = 4\\sec\\left(\\frac\\pi3 - \\theta\\right)$ is a straight line, and find its Cartesian equation.",
   "steps": [
    "r\\cos\\left(\\tfrac\\pi3 - \\theta\\right) = 4",
    "r\\cos\\theta\\cos\\tfrac\\pi3 + r\\sin\\theta\\sin\\tfrac\\pi3 = 4",
    "\\tfrac12x + \\tfrac{\\sqrt3}{2}y = 4 \\Rightarrow x + \\sqrt3\\,y = 8"
   ],
   "a": "x + \\sqrt3\\,y = 8",
   "say": [
    "Sec is one over cos, so multiply up.",
    "Expand with the compound angle formula.",
    "Swap r cos theta for x and r sine theta for y. It's linear, so it's a straight line."
   ]
  },
  {
   "q": "Find the area enclosed by the spiral $r = 3\\theta$, for $0 \\le \\theta \\le \\pi$, and the initial line.",
   "steps": [
    "\\tfrac12\\int_0^\\pi 9\\theta^2\\,d\\theta",
    "= \\tfrac92\\left[\\tfrac{\\theta^3}{3}\\right]_0^\\pi = \\tfrac32\\pi^3",
    "\\approx 46.5"
   ],
   "a": "\\tfrac32\\pi^3"
  },
  {
   "q": "Find the area of the region inside $r = 3\\cos\\theta$ and outside $r = 1 + \\cos\\theta$.",
   "steps": [
    "1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\theta = \\pm\\tfrac\\pi3",
    "A = 2 \\times \\tfrac12\\int_0^{\\pi/3}\\left[9\\cos^2\\theta - (1 + \\cos\\theta)^2\\right]d\\theta",
    "= \\int_0^{\\pi/3}\\left(3 + 4\\cos 2\\theta - 2\\cos\\theta\\right)d\\theta",
    "= \\left[3\\theta + 2\\sin 2\\theta - 2\\sin\\theta\\right]_0^{\\pi/3} = \\pi"
   ],
   "a": "\\pi",
   "say": [
    "The curves meet where cos theta is a half, at plus or minus pi over three.",
    "Use symmetry: twice the area above the initial line, outer r squared minus inner r squared.",
    "Expand, and use cos squared equals a half, one plus cos two theta.",
    "Integrate and put in the limits. The root threes cancel, and the area is pi."
   ]
  },
  {
   "q": "Find the point on $r = 2(1 + \\cos\\theta)$, $0 < \\theta < \\pi$, where the tangent is parallel to the initial line.",
   "steps": [
    "y = r\\sin\\theta = 2\\sin\\theta + \\sin 2\\theta",
    "\\dfrac{dy}{d\\theta} = 2\\cos\\theta + 2\\cos 2\\theta = 0 \\Rightarrow 2\\cos^2\\theta + \\cos\\theta - 1 = 0",
    "(2\\cos\\theta - 1)(\\cos\\theta + 1) = 0 \\Rightarrow \\theta = \\tfrac\\pi3",
    "r = 2\\left(1 + \\tfrac12\\right) = 3"
   ],
   "a": "\\left(3, \\tfrac\\pi3\\right)"
  },
  {
   "q": "Find the point on $r = 2(1 + \\cos\\theta)$, $0 < \\theta < \\pi$, where the tangent is perpendicular to the initial line.",
   "steps": [
    "x = r\\cos\\theta = 2\\cos\\theta + 2\\cos^2\\theta",
    "\\dfrac{dx}{d\\theta} = -2\\sin\\theta - 4\\sin\\theta\\cos\\theta = -2\\sin\\theta(1 + 2\\cos\\theta)",
    "\\sin\\theta \\ne 0, \\text{ so } \\cos\\theta = -\\tfrac12 \\Rightarrow \\theta = \\tfrac{2\\pi}{3}",
    "r = 2\\left(1 - \\tfrac12\\right) = 1"
   ],
   "a": "\\left(1, \\tfrac{2\\pi}{3}\\right)",
   "say": [
    "Perpendicular to the initial line means x is stationary, so write x as r cos theta.",
    "Differentiate with respect to theta and factorise.",
    "Sine theta isn't zero in this range, so cos theta is minus a half, and theta is two pi over three.",
    "Then r is one."
   ]
  },
  {
   "q": "Convert $r = 4\\cos\\theta$ to Cartesian form.",
   "steps": [
    "r^2 = 4r\\cos\\theta",
    "x^2 + y^2 = 4x",
    "(x - 2)^2 + y^2 = 4"
   ],
   "a": "(x - 2)^2 + y^2 = 4"
  },
  {
   "q": "Find the area enclosed by the cardioid $r = 2(1 + \\cos\\theta)$.",
   "steps": [
    "A = \\tfrac12\\int_0^{2\\pi} 4(1 + \\cos\\theta)^2\\,d\\theta",
    "= 2\\int_0^{2\\pi} \\left(\\tfrac32 + 2\\cos\\theta + \\tfrac12\\cos 2\\theta\\right)d\\theta",
    "= 2 \\times \\tfrac32 \\times 2\\pi = 6\\pi"
   ],
   "a": "6\\pi"
  },
  {
   "q": "Find the area enclosed by the curve $r = 2\\sin\\theta$, $0 \\le \\theta \\le \\pi$.",
   "steps": [
    "A = \\tfrac12\\int_0^\\pi 4\\sin^2\\theta\\,d\\theta = \\int_0^\\pi (1 - \\cos 2\\theta)\\,d\\theta",
    "= \\left[\\theta - \\tfrac12\\sin 2\\theta\\right]_0^\\pi = \\pi"
   ],
   "a": "\\pi"
  },
  {
   "q": "Find a polar equation for the circle $x^2 + y^2 = 6y$.",
   "steps": [
    "r^2 = 6r\\sin\\theta",
    "r = 6\\sin\\theta"
   ],
   "a": "r = 6\\sin\\theta"
  },
  {
   "q": "On $r = 2(1 + \\cos\\theta)$, find $r$ when $\\theta = \\frac\\pi3$ and the Cartesian coordinates of the point.",
   "steps": [
    "r = 2\\left(1 + \\tfrac12\\right) = 3",
    "x = 3\\cos\\tfrac\\pi3 = 1.5,\\quad y = 3\\sin\\tfrac\\pi3 = 2.60"
   ],
   "a": "(1.5, 2.60)"
  },
  {
   "q": "Find where the curves $r = 1 + \\cos\\theta$ and $r = 3\\cos\\theta$ meet, for $-\\frac\\pi2 < \\theta < \\frac\\pi2$.",
   "steps": [
    "1 + \\cos\\theta = 3\\cos\\theta \\Rightarrow \\cos\\theta = \\tfrac12",
    "\\theta = \\pm\\tfrac\\pi3,\\quad r = \\tfrac32"
   ],
   "a": "\\left(\\tfrac32, \\pm\\tfrac\\pi3\\right)"
  }
 ]
});

/* The lesson's own video, in short parts, one syllabus point each (written by hand; js/vx/build.js plays it). */
(function () {
  var R = String.raw;
  var B = function (say, d, t, pause) { var o = {say: say, do: d || []}; if (t) o.t = t; if (pause != null) o.pause = pause; return o; };
  var PI = Math.PI, r3 = Math.sqrt(3), D = PI / 180;
  var P = function (r, a) { return [r * Math.cos(a), r * Math.sin(a)]; };          /* a in radians */
  /* points of a polar curve r = f(theta) from a to b, for filled regions */
  var pts = function (f, a, b, n) { var out = []; n = n || 40; for (var i = 0; i <= n; i++) { var t = a + (b - a) * i / n; out.push(P(f(t), t)); } return out; };
  var polar = function (r) { return [R`(` + r + R`)*cos(t)`, R`(` + r + R`)*sin(t)`]; };
  /* a vector from the pole swinging round from angle a0 to a1 (radians) with length r0 to r1, in small steps */
  var swing = function (id, r0, a0, r1, a1, at, n) {
    n = n || 8; var out = [];
    for (var i = 1; i <= n; i++) { var k = i / n; out.push({animate: {id: id, to: {vector: [[0, 0], P(r0 + (r1 - r0) * k, a0 + (a1 - a0) * k)]}, dur: 0.3}, at: at + (i - 1) * 0.3}); }
    return out;
  };
  var card = function (t) { return 2 * (1 + Math.cos(t)); };
  var petal = function (t) { return 3 * Math.cos(2 * t); };
  /* Part 5: thin sectors under one petal of r = 3 cos 2 theta */
  var slices = []; for (var i = 0; i < 10; i++) { var a = -PI / 4 + i * PI / 20, b = a + PI / 20, m = (a + b) / 2;
    slices.push({poly: [[0, 0], P(petal(m), a), P(petal(m), b)], fill: true, color: i % 2 ? 'blue' : 'green'}); }
  /* Part 6: inside r = 2(1 + cos theta), outside r = 3 */
  var between = pts(card, -PI / 3, PI / 3, 40).concat(pts(function () { return 3; }, PI / 3, -PI / 3, 20));
  var between2 = pts(function (t) { return 2 * Math.cos(t); }, -PI / 3, PI / 3, 40).concat(pts(function () { return 1; }, PI / 3, -PI / 3, 20));
  /* Part 7: r = 2 + cos theta; horizontal tangents where cos theta = (sqrt 3 - 1)/2 */
  var c7 = (r3 - 1) / 2, T7 = Math.acos(c7), rT = 2 + c7, top = P(rT, T7);

  EL.lec.specs['fm-polar'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: 'Polar coordinates', k: [0], layout: 'split', figure: {view: [-4.4, 4.4, -2.4, 4.6], axes: false, equal: true},
      beats: [
        B("So today, we're going to start by describing points in a new way: by distance and direction. And by the end of this part, you'll be able to switch between polar and Cartesian coordinates, for single points and for whole equations.",
          [{title: 'Polar coordinates'}, {math: R`(x, y) \quad\text{or}\quad (r, \theta)`, id: 'two'}]),
        B("Picture a lighthouse beam sweeping round from the shore. To tell a boat where it is, you'd give two things: how far away, and in which direction. That's a polar coordinate.",
          [{draw: [{seg: [[0, 0], P(3.4, 0.7)], color: 'yellow', dashed: true, id: 'bm'}, {point: P(3.4, 0.7), color: 'white', id: 'bt'}, {label: P(3.4, 0.7), text: 'boat', anchor: 'nw', id: 'btl'},
            {label: [0, 3.9], text: 'how far? which way?', anchor: 'c', color: 'yellow', id: 'bq'}]}, {math: R`\text{distance } r, \ \text{direction } \theta`, id: 'dd'}]),
        B("Here's the set-up. Pick a fixed point O, called the pole. From it, draw a half-line to the right, called the initial line.",
          [{fade: 'bm'}, {fade: 'bt'}, {fade: 'btl'}, {fade: 'bq'}, {draw: [{point: [0, 0], label: '$O$', color: 'white'}, {seg: [[0, 0], [4.3, 0]], color: 'muted'}, {label: [3.5, 0], text: 'initial line', anchor: 's', color: 'muted'}]}]),
        B("A point P has polar coordinates r, theta. r is its distance from O. Theta is the angle from the initial line, turning anticlockwise.",
          [{draw: [{vector: [[0, 0], P(3, 0.9)], id: 'op', color: 'orange', label: '$r$', labelAt: 1, anchor: 'nw'}, {angle: [[2, 0], [0, 0], P(3, 0.9)], label: R`$\theta$`}]}],
          R`$P$ has polar coordinates $(r, \theta)$.`),
        B("Change theta, and P swings round. Change r, and it slides in or out.",
          swing('op', 3, 0.9, 4, 2.3, 0.2).concat(swing('op', 4, 2.3, 3, 0.9, 3, 6))),
        B("To convert, drop a perpendicular from P to the initial line. You get a right-angled triangle with hypotenuse r. So x is r cos theta, and y is r sine theta.",
          [{draw: [{seg: [P(3, 0.9), [3 * Math.cos(0.9), 0]], dashed: true, color: 'muted'}, {label: [3 * Math.cos(0.9) / 2, -0.35], text: R`$r\cos\theta$`}, {label: [3 * Math.cos(0.9) + 0.75, 1.2], text: R`$r\sin\theta$`}]},
            {math: R`x = r\cos\theta, \quad y = r\sin\theta`, id: 'xy'}],
          R`$x = r\cos\theta$ and $y = r\sin\theta$.`),
        B("And by Pythagoras, r squared is x squared plus y squared. For theta, tan theta is y over x. But just as with arguments, sketch first to get the right quadrant.",
          [{math: R`r^2 = x^2 + y^2, \quad \tan\theta = \frac yx`, id: 'r2'}, {box: 'xy'}, {box: 'r2'}],
          R`$r^2 = x^2 + y^2$ and $\tan\theta = \frac yx$.`, 1.2),
        B("Let's convert the point four, two pi over three, to Cartesian. x is four cos two pi over three, which is minus two. y is four sine two pi over three, which is two root three.",
          [{clear: 'board'}, {title: 'Converting points'}, {math: R`\left(4, \tfrac{2\pi}3\right) \to \left(4\cos\tfrac{2\pi}3,\ 4\sin\tfrac{2\pi}3\right) = \left(-2,\ 2\sqrt3\right)`, id: 'c1'},
            {draw: [{seg: [[0, 0], [-2, 2 * r3]], dashed: true, color: 'green'}, {point: [-2, 2 * r3], label: R`$(-2, 2\sqrt3)$`, color: 'green'}]}],
          R`$\left(4, \frac{2\pi}3\right)$ is $\left(-2, 2\sqrt3\right)$.`),
        B("Now the other way. The point minus three, minus three. r is the square root of nine plus nine, three root two. It's in the third quadrant, so theta is minus three pi over four. Or five pi over four, if you're using nought to two pi.",
          [{math: R`(-3, -3) \to \left(3\sqrt2,\ -\tfrac{3\pi}4\right)`, id: 'c2'},
            {draw: [{seg: [[0, 0], [-1.7, -1.7]], arrow: true, color: 'pink'}, {arc: [[0, 0], 0.7, 0, -135], color: 'pink'}, {label: [-1.75, -1.2], text: R`to $(-3, -3)$`, anchor: 'w', color: 'pink'}]}], R`$(-3, -3)$ is $\left(3\sqrt2, -\frac{3\pi}4\right)$.`),
        B("The real power is converting whole equations. Take x squared plus y squared equals four x. Replace x squared plus y squared with r squared, and x with r cos theta.",
          [{clear: 'board'}, {title: 'Converting equations'}, {math: R`x^2 + y^2 = 4x \;\Rightarrow\; r^2 = 4r\cos\theta`, id: 'e1'}],
          R`$x^2 + y^2 = 4x$ becomes $r^2 = 4r\cos\theta$.`),
        B("Divide by r, and you get r equals four cos theta. A circle in Cartesian form, and a very short equation in polar form.",
          [{math: R`r = 4\cos\theta`, id: 'e2'}, {box: 'e2'}, {clear: 'figure'},
            {draw: [{param: polar('4*cos(t)'), t: [-PI / 2, PI / 2], color: 'blue', label: R`$r = 4\cos\theta$`}, {point: [0, 0], label: '$O$', color: 'white'}, {point: [2, 0], color: 'white'}]}], R`$r = 4\cos\theta$.`, 1.2),
        B("Your turn. Convert r equals six sine theta into Cartesian form, and say what curve it is.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: write $r = 6\sin\theta$ in Cartesian form.`, seconds: 30}], R`Write $r = 6\sin\theta$ in Cartesian form.`),
        B("Multiply both sides by r: r squared equals six r sine theta. So x squared plus y squared equals six y. Complete the square: x squared plus y minus three, squared, equals nine. A circle, centre nought, three, radius three.",
          [{answer: R`$x^2 + (y - 3)^2 = 9$`}], R`$r^2 = 6r\sin\theta$ gives $x^2 + y^2 = 6y$, so $x^2 + (y - 3)^2 = 9$.`, 1.4),
        B("Here's the slip. For minus three, minus three, tan theta is one, and a calculator says pi over four. But that points up and to the right. The point is down and to the left.",
          [{math: R`(-3, -3):\ \theta = \tfrac\pi4`, id: 'bad'}, {strike: 'bad'},
            {draw: [{point: [0, 0], label: '$O$', color: 'white'}, {seg: [[0, 0], P(2.2, PI / 4)], arrow: true, color: 'pink', dashed: true}, {label: P(2.2, PI / 4), text: R`$\frac\pi4$ points here`, anchor: 'e', color: 'pink'},
              {seg: [[0, 0], P(2.4, -3 * PI / 4)], arrow: true, color: 'green'}, {label: [-1.75, -1.2], text: R`to $(-3, -3)$`, anchor: 'w', color: 'green'}]}], R`Not $\frac\pi4$: the point is in the third quadrant.`),
        B("So the line to keep: x is r cos theta, y is r sine theta, and r squared is x squared plus y squared. Sketch before you trust tan.",
          [{text: R`$x = r\cos\theta$, $y = r\sin\theta$, $r^2 = x^2 + y^2$. Sketch first.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 2 */
    {part: 'Sketching a polar curve', k: [1], layout: 'split', figure: {view: [-1.6, 4.6, -2.7, 2.7], axes: true, equal: true},
      beats: [
        B("So how do you sketch a polar curve? The same way you first sketched graphs: make a table, plot the points, then join them up.",
          [{title: 'Sketching with a table'}, {draw: [{circle: [[0, 0], 2], color: 'muted', dashed: true}, {circle: [[0, 0], 4], color: 'muted', dashed: true}]}]),
        B("Take r equals two, times one plus cos theta. Work out r at some key angles.",
          [{math: R`r = 2(1 + \cos\theta)`, id: 'eq'}, {table: [[R`$\theta$`, '$0$', R`$\frac\pi3$`, R`$\frac\pi2$`, R`$\frac{2\pi}3$`, R`$\pi$`], ['$r$', '$4$', '$3$', '$2$', '$1$', '$0$']]}],
          R`For $r = 2(1 + \cos\theta)$, work out $r$ at key angles.`),
        B("At nought, cos is one, so r is four. At pi over three, cos is a half, so r is three. At pi over two, cos is nought, so r is two.",
          [{draw: [{seg: [[0, 0], P(4, 0)], color: 'muted', dashed: true}, {point: P(4, 0)}, {seg: [[0, 0], P(3, PI / 3)], color: 'muted', dashed: true}, {point: P(3, PI / 3)}, {seg: [[0, 0], P(2, PI / 2)], color: 'muted', dashed: true}, {point: P(2, PI / 2)}]}]),
        B("At two pi over three, r is one. And at pi, cos is minus one, so r is nought. The curve comes back to the pole.",
          [{draw: [{seg: [[0, 0], P(1, 2 * PI / 3)], color: 'muted', dashed: true}, {point: P(1, 2 * PI / 3)}, {point: [0, 0], color: 'pink'}]}]),
        B("Now join them up as theta grows. Watch the curve sweep round, getting closer to the pole as it goes.",
          [{draw: {param: polar('2*(1+cos(t))'), t: [0, 0.02], id: 'c', color: 'blue'}}, {animate: {id: 'c', to: {t: [0, PI]}, dur: 2.5}, at: 0.4}]),
        B("What about theta from pi round to two pi? Cos of minus theta is cos theta, so the values come back in reverse. The curve is symmetric in the initial line.",
          [{animate: {id: 'c', to: {t: [0, 2 * PI]}, dur: 2.5}}]),
        B("It's a heart shape, so it's called a cardioid.",
          [{draw: {label: [2.6, 2.3], text: 'cardioid', color: 'blue'}}]),
        B("Look closely at the pole. r is nought at theta equals pi, and the curve arrives along the line theta equals pi. That's true in general: where r is nought, the half-line at that angle is a tangent at the pole.",
          [{text: R`Where $r = 0$ at $\theta = \alpha$, the line $\theta = \alpha$ is a tangent at the pole.`, tone: 'muted'},
            {draw: [{seg: [[0, 0], [-1.5, 0]], color: 'orange'}, {label: [-0.9, 0.05], text: R`$\theta = \pi$`, anchor: 'n', color: 'orange'}]}]),
        B("And the furthest point is at theta equals nought, r equals four, where cos theta is biggest.",
          [{draw: {point: P(4, 0), label: '$(4, 0)$', color: 'yellow'}}]),
        B("Your turn. Sketch r equals one plus sine theta. Where is r biggest, and where does the curve reach the pole?",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: sketch $r = 1 + \sin\theta$. Where is $r$ largest? Where is $r = 0$?`, seconds: 35}],
          R`Sketch $r = 1 + \sin\theta$. Where is $r$ largest, and where is $r = 0$?`),
        B("r is biggest, two, at theta equals pi over two. It's nought at theta equals minus pi over two. So it's the same cardioid shape, turned to point upwards, symmetric in the line theta equals pi over two.",
          [{answer: R`$r_{\max} = 2$ at $\theta = \frac\pi2$; $r = 0$ at $\theta = -\frac\pi2$`}, {clear: 'figure'},
            {draw: {param: polar('1+sin(t)'), t: [0, 2 * PI], color: 'green', label: R`$r = 1 + \sin\theta$`}}],
          R`$r_{\max} = 2$ at $\theta = \frac\pi2$, and $r = 0$ at $\theta = -\frac\pi2$.`, 1.4),
        B("Here's the slip. Plotting r as if it were y, against theta across. That draws a wave, not a heart. In polar form, each r is a distance along its own direction.",
          [{text: R`Plot $r$ up the page against $\theta$`, id: 'bad'}, {strike: 'bad'},
            {draw: [{fn: '1+sin(x)', domain: [0, 4.6], color: 'pink', dashed: true}, {label: [3.2, -0.9], text: 'a wave: not this', anchor: 'c', color: 'pink'}]}]),
        B("So the line to keep: tabulate r at key angles, plot each one as a distance in its direction, then use symmetry to finish.",
          [{text: 'Table of $r$ at key angles, plot, then use symmetry.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 3 */
    {part: 'Curves to know on sight', k: [2], layout: 'split', figure: {view: [-3.4, 3.4, -3.4, 3.4], axes: true, equal: true},
      beats: [
        B("Some polar curves turn up again and again. It's worth knowing them on sight, and knowing why they look the way they do.",
          [{title: 'Standard curves'}, {math: R`r = a,\ \ \theta = \alpha,\ \ r = 2a\cos\theta,\ \ r = k\theta,\ \ldots`, id: 'list'}]),
        B("r equals a says the distance from the pole is fixed. So it's a circle, centred on the pole, radius a.",
          [{math: R`r = a:\ \text{circle, centre } O`, id: 'a'}, {draw: [{circle: [[0, 0], 2.5], color: 'blue'}, {label: [-1.85, 1.85], text: '$r = a$', anchor: 'nw', color: 'blue'}]}]),
        B("Theta equals alpha says the direction is fixed. So it's a half-line from the pole, at angle alpha.",
          [{math: R`\theta = \alpha:\ \text{half-line from } O`, id: 'b'}, {draw: [{seg: [[0, 0], P(3.4, 0.8)], color: 'yellow'}, {label: P(3.3, 0.8), text: R`$\theta = \alpha$`, anchor: 'w', color: 'yellow'}]}]),
        B("Now r equals two a cos theta. Multiply by r: r squared equals two a r cos theta. That's x squared plus y squared equals two a x.",
          [{clear: 'figure'}, {math: R`r = 2a\cos\theta \Rightarrow x^2 + y^2 = 2ax`, id: 'c'}], R`$r = 2a\cos\theta$ gives $x^2 + y^2 = 2ax$.`),
        B("Complete the square: x minus a, squared, plus y squared, equals a squared. A circle with centre a, nought, radius a. So it passes through the pole.",
          [{replace: 'c', math: R`r = 2a\cos\theta:\ (x - a)^2 + y^2 = a^2`}, {draw: [{param: polar('3*cos(t)'), t: [-PI / 2, PI / 2], color: 'green', label: R`$r = 2a\cos\theta$`}, {point: [1.5, 0], color: 'white'}]}],
          R`$(x - a)^2 + y^2 = a^2$: a circle through $O$.`),
        B("Next, r equals k theta. As theta grows, r grows in proportion. So the curve winds outward: a spiral.",
          [{clear: 'figure'}, {math: R`r = k\theta:\ \text{spiral}`, id: 'd'}, {draw: {param: polar('0.3*t'), t: [0, 0.02], id: 'sp', color: 'pink'}}, {animate: {id: 'sp', to: {t: [0, 3.4 * PI]}, dur: 3}, at: 1}]),
        B("And here's a sneaky one: r equals p sec, alpha minus theta. Rewrite it as r cos, alpha minus theta, equals p.",
          [{clear: 'figure'}, {math: R`r = p\sec(\alpha - \theta) \iff r\cos(\alpha - \theta) = p`, id: 'e'}], R`$r = p\sec(\alpha - \theta)$ means $r\cos(\alpha - \theta) = p$.`),
        B("What does that say? r cos of the angle between O P and the direction alpha is the shadow of O P on that direction. It's always p. So every point lies on the line at distance p from the pole, perpendicular to the direction alpha. A straight line.",
          [{draw: [{seg: [[0, 0], P(2, 0.6)], color: 'muted', dashed: true, label: '$p$'}, {line: [P(2, 0.6), [2 * Math.cos(0.6) - Math.sin(0.6), 2 * Math.sin(0.6) + Math.cos(0.6)]], color: 'orange', id: 'ln'}, {angle: [[2 * Math.cos(0.6) - 0.5 * Math.sin(0.6), 2 * Math.sin(0.6) + 0.5 * Math.cos(0.6)], P(2, 0.6), [0, 0]], right: true}]}]),
        B("Let's check one. Show r equals two sec, pi over four minus theta, is a straight line, and find its equation.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`Show that $r = 2\sec\left(\frac\pi4 - \theta\right)$ is a straight line, and find its Cartesian equation.`, id: 'q'},
            {draw: [{seg: [[0, 0], P(3.2, PI / 4)], dashed: true, color: 'muted'}, {label: P(1.4, PI / 4), text: R`$\theta = \frac\pi4$`, anchor: 'se', color: 'muted'}, {point: P(2, PI / 4), color: 'yellow'}]}],
          R`Show that $r = 2\sec\left(\frac\pi4 - \theta\right)$ is a straight line.`),
        B("Rewrite it as r cos, pi over four minus theta, equals two. Expand the cos with the subtraction formula.",
          [{math: R`r\left(\cos\tfrac\pi4\cos\theta + \sin\tfrac\pi4\sin\theta\right) = 2`, id: 'w1'}]),
        B("Cos and sine of pi over four are both one over root two. And r cos theta is x, r sine theta is y.",
          [{math: R`\tfrac{1}{\sqrt2}(x + y) = 2 \;\Rightarrow\; x + y = 2\sqrt2`, id: 'w2'}, {box: 'w2'}], R`$\frac{1}{\sqrt2}(x + y) = 2$, so $x + y = 2\sqrt2$.`, 1.4),
        B("So it's the line x plus y equals two root two. And its closest point to the pole is two away, in the direction pi over four. Just as the picture promised.",
          [{clear: 'figure'}, {draw: [{line: [[0, 2 * Math.SQRT2], [2 * Math.SQRT2, 0]], color: 'orange'}, {seg: [[0, 0], [Math.SQRT2, Math.SQRT2]], dashed: true, color: 'muted', label: '$2$'}]}]),
        B("Your turn. Describe the curve r equals six cos theta. Give its centre and radius.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: describe $r = 6\cos\theta$.`, seconds: 25}], R`Describe $r = 6\cos\theta$.`),
        B("It's r equals two a cos theta, with a equal to three. So it's a circle through the pole, centre three, nought, radius three.",
          [{answer: R`$(x - 3)^2 + y^2 = 9$: centre $(3, 0)$, radius 3`}], R`$(x - 3)^2 + y^2 = 9$: centre $(3, 0)$, radius 3.`, 1.4),
        B("Here's the slip. Reading r equals two a cos theta as a circle round the pole, with radius two a. It's a circle through the pole, with radius a.",
          [{text: R`$r = 2a\cos\theta$: centre $O$, radius $2a$`, id: 'bad'}, {strike: 'bad'},
            {draw: [{circle: [[0, 0], 3], color: 'pink', dashed: true}, {label: [-3.2, 3.2], text: 'not this', anchor: 'e', color: 'pink'},
              {param: polar('3*cos(t)'), t: [-PI / 2, PI / 2], color: 'green'}, {point: [1.5, 0], color: 'white'}, {label: [1.5, -1.6], text: R`radius $a$`, anchor: 's', color: 'green'}]}]),
        B("So the line to keep: fixed r is a circle, fixed theta is a half-line. For anything else, multiply by r or expand, and turn it into x and y.",
          [{text: 'Not sure? Turn it into $x$ and $y$.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 4 */
    {part: 'Where r is negative, and the limaçon family', k: [2, 3], layout: 'split', figure: {view: [-2.4, 4.2, -2.6, 2.6], axes: true, equal: true},
      beats: [
        B("Here's an important rule in this course. r is a distance, so it's never negative. Where a formula gives a negative r, you simply draw nothing.",
          [{title: 'Only where r is at least nought'}, {math: R`r \ge 0`, id: 'rule'}, {box: 'rule'}]),
        B("Watch what that does to r equals two cos two theta. Cos two theta is at least nought only when theta is between minus pi over four and pi over four, or between three pi over four and five pi over four.",
          [{math: R`r = 2\cos2\theta \ge 0 \iff -\tfrac\pi4 \le \theta \le \tfrac\pi4 \text{ or } \tfrac{3\pi}4 \le \theta \le \tfrac{5\pi}4`, id: 'p1'}],
          R`$r = 2\cos2\theta \ge 0$ for $-\frac\pi4 \le \theta \le \frac\pi4$ or $\frac{3\pi}4 \le \theta \le \frac{5\pi}4$.`),
        B("So the curve is drawn only in those two ranges. Each one traces a petal. Two petals, one each side of the pole.",
          [{draw: [{param: polar('2*cos(2*t)'), t: [-PI / 4, PI / 4], color: 'pink', id: 'pa'}, {param: polar('2*cos(2*t)'), t: [3 * PI / 4, 5 * PI / 4], color: 'pink', id: 'pb'}]}]),
        B("Now r squared equals four cos two theta. Same ranges of theta, but r is the square root, so the petals are fatter. It's a figure of eight, called a lemniscate.",
          [{math: R`r^2 = a^2\cos2\theta:\ \text{figure of eight}`, id: 'p2'}, {draw: [{param: polar('2*sqrt(cos(2*t))'), t: [-PI / 4, PI / 4], color: 'yellow', dashed: true}, {param: polar('2*sqrt(cos(2*t))'), t: [3 * PI / 4, 5 * PI / 4], color: 'yellow', dashed: true}]}],
          R`$r^2 = a^2\cos2\theta$: a figure of eight.`),
        B("Now a whole family: r equals a times p plus q cos theta, with p at least q. Here, a and q are one, and p starts at one. That's a cardioid again, with its point at the pole.",
          [{clear: 'all'}, {title: 'The family r = a(p + q cos θ)'}, {math: R`r = a(p + q\cos\theta), \quad p \ge q > 0`, id: 'fam'},
            {draw: {param: polar('p + cos(t)'), t: [0, 2 * PI], params: {p: 1}, id: 'lim', color: 'blue'}}],
          R`$r = a(p + q\cos\theta)$ with $p \ge q > 0$.`),
        B("Now let p grow. The point fills out, and a dimple appears on the left. That's while p is between q and two q.",
          [{animate: {id: 'lim', to: {params: {p: 1.5}}, dur: 2}}]),
        B("Keep going. At p equals two q, the dimple flattens out, and from then on the curve is a smooth egg shape. Every bit of it bulges outwards.",
          [{animate: {id: 'lim', to: {params: {p: 2}}, dur: 1.5}}, {animate: {id: 'lim', to: {params: {p: 3}}, dur: 1.5}, at: 2}]),
        B("So: p equals q gives a cardioid. q less than p less than two q gives a dimple. And p at least two q gives an egg.",
          [{table: [['', 'shape'], ['$p = q$', 'cardioid'], ['$q < p < 2q$', 'dimple'], [R`$p \ge 2q$`, 'egg']]}],
          R`$p = q$: cardioid. $q < p < 2q$: dimple. $p \ge 2q$: egg.`, 1.2),
        B("Let's classify three. r equals three plus two cos theta: p is three and q is two. Three is between two and four, so it has a dimple. r equals five plus two cos theta: five is more than four, so it's an egg. And r equals four plus four cos theta is a cardioid.",
          [{clear: 'board'}, {title: 'Example'}, {list: [R`$r = 3 + 2\cos\theta$: $2 < 3 < 4$, dimple`, R`$r = 5 + 2\cos\theta$: $5 \ge 4$, egg`, R`$r = 4 + 4\cos\theta$: $p = q$, cardioid`]},
            {animate: {id: 'lim', to: {params: {p: 1.5}}, dur: 1.5}, at: 0.5}, {animate: {id: 'lim', to: {params: {p: 2.5}}, dur: 1.5}, at: 7}, {animate: {id: 'lim', to: {params: {p: 1}}, dur: 1.5}, at: 13}],
          R`$3 + 2\cos\theta$: dimple. $5 + 2\cos\theta$: egg. $4 + 4\cos\theta$: cardioid.`),
        B("Your turn. For r equals three cos two theta, with theta from nought up to two pi, for which values of theta does the curve exist?",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: where does $r = 3\cos2\theta$ exist, for $0 \le \theta < 2\pi$?`, seconds: 30}],
          R`For which $\theta$ in $0 \le \theta < 2\pi$ does $r = 3\cos2\theta$ exist?`),
        B("Cos two theta has to be at least nought. With theta from nought to two pi, that's nought to pi over four, three pi over four to five pi over four, and seven pi over four up to two pi.",
          [{answer: R`$0 \le \theta \le \frac\pi4$, $\ \frac{3\pi}4 \le \theta \le \frac{5\pi}4$, $\ \frac{7\pi}4 \le \theta < 2\pi$`}],
          R`$0 \le \theta \le \frac\pi4$, $\frac{3\pi}4 \le \theta \le \frac{5\pi}4$, $\frac{7\pi}4 \le \theta < 2\pi$.`, 1.4),
        B("Here's the slip. Drawing four petals for r equals a cos two theta. That's what you'd get if negative r were allowed. In this course it isn't, so there are two.",
          [{text: R`$r = a\cos2\theta$: four petals`, id: 'bad'}, {strike: 'bad'}, {text: R`$r = a\cos2\theta$: two petals (only $r \ge 0$)`, id: 'ok', tone: 'good'},
            {draw: [{param: polar('2*cos(2*t)'), t: [-PI / 4, PI / 4], color: 'green'}, {param: polar('2*cos(2*t)'), t: [3 * PI / 4, 5 * PI / 4], color: 'green'},
              {param: polar('2*cos(2*t)'), t: [PI / 4, 3 * PI / 4], color: 'pink', dashed: true}, {param: polar('2*cos(2*t)'), t: [5 * PI / 4, 7 * PI / 4], color: 'pink', dashed: true},
              {label: [0.35, -2.2], text: R`$r < 0$: not drawn`, anchor: 'e', color: 'pink'}]}]),
        B("So the line to keep: before you sketch, find where r is at least nought. Draw only there.",
          [{text: R`Find where $r \ge 0$; draw only there.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 5 */
    {part: 'The area enclosed by a polar curve', k: [4], layout: 'split', figure: {view: [-1.2, 3.4, -2.3, 2.3], axes: true, equal: true},
      beats: [
        B("How do you find the area inside a polar curve? For y against x, you used thin rectangles. Here, the natural shape isn't a rectangle. It's a thin slice of pizza.",
          [{title: 'Area in polar form'}, {draw: [{poly: [[0, 0]].concat(pts(function () { return 3; }, -0.2, 0.2, 10)), fill: true, color: 'yellow', id: 'pz'}, {label: [1.6, 0.75], text: 'a thin slice', anchor: 'c', color: 'yellow', id: 'pzl'}]},
            {math: R`\text{rectangles} \to \text{thin slices}`, id: 'sl'}]),
        B("Take one petal of r equals three cos two theta, from minus pi over four to pi over four.",
          [{fade: 'pz'}, {fade: 'pzl'}, {draw: {param: polar('3*cos(2*t)'), t: [-PI / 4, PI / 4], color: 'pink', id: 'pet'}}, {math: R`r = 3\cos2\theta, \ -\tfrac\pi4 \le \theta \le \tfrac\pi4`, id: 'c'}],
          R`One petal of $r = 3\cos2\theta$, $-\frac\pi4 \le \theta \le \frac\pi4$.`),
        B("Now cut it into thin slices from the pole. Each slice has a tiny angle, delta theta, and it's very nearly a sector of a circle with radius r.",
          [{draw: slices}]),
        B("A sector with radius r and angle delta theta has area a half r squared delta theta. That's the circle's pi r squared, times the fraction delta theta over two pi.",
          [{math: R`\delta A \approx \tfrac12r^2\,\delta\theta`, id: 'd1'}], R`$\delta A \approx \frac12r^2\,\delta\theta$`),
        B("Add up all the slices, and let delta theta shrink to nought. The sum becomes an integral.",
          [{math: R`A = \tfrac12\int_\alpha^\beta r^2\,d\theta`, id: 'd2'}, {box: 'd2'}], R`$A = \frac12\int_\alpha^\beta r^2\,d\theta$`, 1.4),
        B("So let's find the petal's area. r squared is nine cos squared two theta.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`A = \tfrac12\int_{-\pi/4}^{\pi/4} 9\cos^2 2\theta\,d\theta`, id: 'w1'}],
          R`$A = \frac12\int_{-\pi/4}^{\pi/4} 9\cos^2 2\theta\,d\theta$`),
        B("You can't integrate cos squared directly, so use the double angle formula: cos squared two theta is a half, times one plus cos four theta.",
          [{math: R`= \tfrac94\int_{-\pi/4}^{\pi/4} (1 + \cos4\theta)\,d\theta`, id: 'w2'}], R`$= \frac94\int_{-\pi/4}^{\pi/4}(1 + \cos4\theta)\,d\theta$`),
        B("Integrate: theta plus a quarter sine four theta. At pi over four, sine pi is nought, and at minus pi over four, sine minus pi is nought too. So you're left with the thetas: pi over two.",
          [{math: R`= \tfrac94\left[\theta + \tfrac14\sin4\theta\right]_{-\pi/4}^{\pi/4} = \tfrac94 \times \tfrac\pi2`, id: 'w3'}], R`$= \frac94\left[\theta + \frac14\sin4\theta\right]_{-\pi/4}^{\pi/4} = \frac94 \times \frac\pi2$`),
        B("So the area of one petal is nine pi over eight.",
          [{math: R`A = \tfrac{9\pi}{8}`, id: 'w4'}, {box: 'w4'}], R`$A = \frac{9\pi}8$.`, 1.4),
        B("Your turn. Find the area enclosed by r equals two plus cos theta, for theta from nought to two pi.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: the area enclosed by $r = 2 + \cos\theta$.`, seconds: 40},
            {draw: {param: polar('2+cos(t)'), t: [0, 2 * PI], color: 'green'}}],
          R`Find the area enclosed by $r = 2 + \cos\theta$.`),
        B("r squared is four plus four cos theta plus cos squared theta. Over a whole turn, four gives eight pi, cos theta gives nought, and cos squared gives pi. Half of nine pi is nine pi over two.",
          [{answer: R`$\frac12(8\pi + 0 + \pi) = \frac{9\pi}2$`}], R`$\frac12\int_0^{2\pi}(4 + 4\cos\theta + \cos^2\theta)\,d\theta = \frac12(8\pi + \pi) = \frac{9\pi}2$.`, 1.4),
        B("Here's the slip. Forgetting to square r. A half the integral of r d theta isn't an area at all. Remember the sector: a half r squared.",
          [{math: R`A = \tfrac12\int r\,d\theta`, id: 'bad'}, {strike: 'bad'}], R`Not $\frac12\int r\,d\theta$: square $r$.`),
        B("So the line to keep: area is a half, the integral of r squared d theta, between the angles that sweep out the region once.",
          [{text: R`$A = \frac12\int_\alpha^\beta r^2\,d\theta$, sweeping the region once.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Areas between curves', k: [5], layout: 'split', figure: {view: [-3.4, 4.4, -3.4, 3.4], axes: true, equal: true},
      beats: [
        B("Now regions bounded by two curves. The idea is simple: sweep out the bigger area, then take away the part you don't want.",
          [{title: 'Areas between curves'}, {math: R`A = A_{\text{bigger}} - A_{\text{unwanted}}`, id: 'idea'}]),
        B("Let's find the area inside the cardioid r equals two, one plus cos theta, but outside the circle r equals three.",
          [{draw: [{param: polar('2*(1+cos(t))'), t: [0, 2 * PI], color: 'blue'}, {circle: [[0, 0], 3], color: 'green'},
            {label: [2.2, -3.2], text: 'cardioid', anchor: 'e', color: 'blue'}, {label: P(3, 2.4), text: '$r = 3$', anchor: 'nw', color: 'green'}]},
            {text: R`Find the area inside $r = 2(1 + \cos\theta)$ and outside $r = 3$.`, id: 'q'}],
          R`Find the area inside $r = 2(1 + \cos\theta)$ and outside $r = 3$.`),
        B("First, where do they meet? Set the r's equal: two, one plus cos theta, equals three. So cos theta is a half, and theta is plus or minus pi over three.",
          [{math: R`2(1 + \cos\theta) = 3 \Rightarrow \cos\theta = \tfrac12 \Rightarrow \theta = \pm\tfrac\pi3`, id: 'w1'},
            {draw: [{point: P(3, PI / 3), color: 'yellow'}, {point: P(3, -PI / 3), color: 'yellow'}, {seg: [[0, 0], P(3.4, PI / 3)], dashed: true, color: 'muted'}, {seg: [[0, 0], P(3.4, -PI / 3)], dashed: true, color: 'muted'}]}],
          R`$2(1 + \cos\theta) = 3$, so $\theta = \pm\frac\pi3$.`),
        B("Here's the region: the cardioid's nose, sticking out past the circle, between those two angles.",
          [{draw: {poly: between, fill: true, color: 'pink', id: 'reg'}}]),
        B("Over those angles, take the cardioid's area and subtract the circle's. Each one is a half the integral of r squared. And the region is symmetric, so do the top half and double it.",
          [{math: R`A = 2 \times \tfrac12\int_0^{\pi/3}\left[4(1 + \cos\theta)^2 - 9\right]d\theta`, id: 'w2'}],
          R`$A = 2 \times \frac12\int_0^{\pi/3}\left[4(1 + \cos\theta)^2 - 9\right]d\theta$`),
        B("Expand: four, one plus cos theta, squared, is four plus eight cos theta plus four cos squared theta. And four cos squared theta is two plus two cos two theta. Take off nine.",
          [{math: R`= \int_0^{\pi/3}\left(-3 + 8\cos\theta + 2\cos2\theta\right)d\theta`, id: 'w3'}], R`$= \int_0^{\pi/3}(-3 + 8\cos\theta + 2\cos2\theta)\,d\theta$`),
        B("Integrate: minus three theta, plus eight sine theta, plus sine two theta. At pi over three, that's minus pi, plus four root three, plus root three over two.",
          [{math: R`= \left[-3\theta + 8\sin\theta + \sin2\theta\right]_0^{\pi/3} = -\pi + 4\sqrt3 + \tfrac{\sqrt3}2`, id: 'w4'}],
          R`$= [-3\theta + 8\sin\theta + \sin2\theta]_0^{\pi/3} = -\pi + 4\sqrt3 + \frac{\sqrt3}2$`),
        B("So the area is nine root three over two, minus pi. That's about four point six five.",
          [{math: R`A = \tfrac{9\sqrt3}2 - \pi \approx 4.65`, id: 'w5'}, {box: 'w5'}], R`$A = \frac{9\sqrt3}2 - \pi \approx 4.65$.`, 1.4),
        B("Your turn. Find the area inside r equals two cos theta, and outside r equals one.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: the area inside $r = 2\cos\theta$ and outside $r = 1$.`, seconds: 45},
            {draw: [{param: polar('2*cos(t)'), t: [-PI / 2, PI / 2], color: 'blue'}, {circle: [[0, 0], 1], color: 'green'}]}],
          R`Find the area inside $r = 2\cos\theta$ and outside $r = 1$.`),
        B("They meet where cos theta is a half, at plus or minus pi over three. The area is the integral from nought to pi over three of four cos squared theta minus one, which is one plus two cos two theta. That gives pi over three plus root three over two.",
          [{answer: R`$\frac\pi3 + \frac{\sqrt3}2$`}, {draw: {poly: between2, fill: true, color: 'pink'}}],
          R`$\int_0^{\pi/3}(1 + 2\cos2\theta)\,d\theta = \frac\pi3 + \frac{\sqrt3}2$.`, 1.4),
        B("Here's the slip. Subtracting the r's before squaring: a half the integral of r one minus r two, all squared. That's the wrong shape entirely. Subtract the areas: r one squared minus r two squared.",
          [{math: R`\tfrac12\int (r_1 - r_2)^2\,d\theta`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac12\int \left(r_1^2 - r_2^2\right)d\theta`, id: 'ok'}],
          R`Not $\frac12\int(r_1 - r_2)^2\,d\theta$: it is $\frac12\int(r_1^2 - r_2^2)\,d\theta$.`),
        B("So the line to keep: find where the curves meet, sketch to see which is outside, then subtract the areas, and use symmetry where you can.",
          [{text: 'Meet, sketch, subtract the areas, use symmetry.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 7 */
    {part: 'Tangents parallel and perpendicular to the initial line', k: [6], layout: 'split', figure: {view: [-1.6, 3.4, -2.7, 2.7], axes: true, equal: true},
      beats: [
        B("Last part. Where is a polar curve at its highest point? And where is it furthest to the left or right? Those are the places where the tangent is parallel, or perpendicular, to the initial line.",
          [{title: 'Tangents'}, {math: R`\text{highest point: tangent} \parallel \text{initial line}`, id: 'h0'}]),
        B("Have a look at r equals two plus cos theta. At its highest point, the tangent is flat: parallel to the initial line.",
          [{draw: {param: polar('2+cos(t)'), t: [0, 2 * PI], color: 'blue', id: 'c'}}, {math: R`r = 2 + \cos\theta`, id: 'eq'}]),
        B("At the top, the height y stops changing for a moment. And y is r sine theta. So set the derivative of r sine theta, with respect to theta, equal to nought.",
          [{math: R`\text{parallel: } \frac{d}{d\theta}(r\sin\theta) = 0`, id: 'par'}], R`Parallel to the initial line: $\frac{d}{d\theta}(r\sin\theta) = 0$.`),
        B("At the far left and right, x stops changing. So for a tangent perpendicular to the initial line, set the derivative of r cos theta to nought.",
          [{math: R`\text{perpendicular: } \frac{d}{d\theta}(r\cos\theta) = 0`, id: 'perp'}, {box: 'par'}, {box: 'perp'}],
          R`Perpendicular: $\frac{d}{d\theta}(r\cos\theta) = 0$.`, 1.2),
        B("Let's find the tangents parallel to the initial line. y is two plus cos theta, times sine theta. That's two sine theta, plus sine theta cos theta, which is two sine theta plus a half sine two theta.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`y = (2 + \cos\theta)\sin\theta = 2\sin\theta + \tfrac12\sin2\theta`, id: 'w1'}],
          R`$y = 2\sin\theta + \frac12\sin2\theta$.`),
        B("Differentiate: two cos theta plus cos two theta. Set it to nought, and write cos two theta as two cos squared theta minus one.",
          [{math: R`\frac{dy}{d\theta} = 2\cos\theta + \cos2\theta = 2\cos^2\theta + 2\cos\theta - 1 = 0`, id: 'w2'}],
          R`$\frac{dy}{d\theta} = 2\cos\theta + \cos2\theta = 2\cos^2\theta + 2\cos\theta - 1 = 0$`),
        B("That's a quadratic in cos theta. The formula gives cos theta equals minus one plus or minus root three, over two. Only the plus sign gives a value between minus one and one.",
          [{math: R`\cos\theta = \frac{-1 + \sqrt3}{2} \approx 0.366`, id: 'w3'}], R`$\cos\theta = \frac{-1 + \sqrt3}2 \approx 0.366$.`),
        B("So theta is plus or minus one point one nine six radians, and r is two plus that cos, which is three plus root three, over two.",
          [{math: R`\theta = \pm1.196, \quad r = \frac{3 + \sqrt3}{2}`, id: 'w4'}, {box: 'w4'},
            {draw: [{point: top, color: 'yellow'}, {point: [top[0], -top[1]], color: 'yellow'}, {line: [[0, top[1]], [1, top[1]]], color: 'orange', dashed: true, id: 'h1'}, {line: [[0, -top[1]], [1, -top[1]]], color: 'orange', dashed: true, id: 'h2'}]}],
          R`$\theta = \pm1.196$ and $r = \frac{3 + \sqrt3}2$.`, 1.4),
        B("And on the picture, those are exactly the top and the bottom of the curve, where the dashed lines just touch it.", [{highlight: 'h1'}, {highlight: 'h2'}, {highlight: 'c'}]),
        B("Your turn. Find the points on r equals two plus cos theta where the tangent is perpendicular to the initial line.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: where is the tangent to $r = 2 + \cos\theta$ perpendicular to the initial line?`, seconds: 40}],
          R`Where is the tangent to $r = 2 + \cos\theta$ perpendicular to the initial line?`),
        B("x is two cos theta plus cos squared theta. Its derivative is minus two sine theta, times one plus cos theta. That's nought when sine theta is nought, so theta is nought or pi. The points are three, nought, and one, pi.",
          [{answer: R`$(3, 0)$ and $(1, \pi)$`}, {draw: [{point: [3, 0], color: 'green'}, {point: [-1, 0], color: 'green'}, {line: [[3, 0], [3, 1]], color: 'green', dashed: true}, {line: [[-1, 0], [-1, 1]], color: 'green', dashed: true}]}],
          R`$\frac{dx}{d\theta} = -2\sin\theta(1 + \cos\theta) = 0$, so $\theta = 0$ or $\pi$: the points $(3, 0)$ and $(1, \pi)$.`, 1.4),
        B("Here's the slip. Setting d r by d theta to nought. That finds where r is largest or smallest: the furthest point from the pole. That isn't the highest point.",
          [{math: R`\frac{dr}{d\theta} = 0`, id: 'bad'}, {strike: 'bad'}], R`Not $\frac{dr}{d\theta} = 0$: that finds the largest $r$.`),
        B("So the line to keep: parallel to the initial line, differentiate r sine theta. Perpendicular, differentiate r cos theta.",
          [{text: R`Parallel: $\frac{d}{d\theta}(r\sin\theta) = 0$. Perpendicular: $\frac{d}{d\theta}(r\cos\theta) = 0$.`, id: 'take'}, {box: 'take'}], null, 1.4)
      ]}
  ]};
})();
