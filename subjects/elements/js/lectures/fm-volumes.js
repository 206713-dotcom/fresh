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
