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
 "hook": "Spin a region around an axis and it sweeps out a solid. Integration slices that solid into thin discs and adds them up, giving the volume of shapes from cones to vases.",
 "ideas": [
  "Rotate the region under y equals f of x about the x axis. Each thin slice is a disc of radius y and thickness d x, so its volume is pi y squared d x. Add them up: the volume is pi times the integral of y squared.",
  "About the y axis, swap the roles: the volume is pi times the integral of x squared with respect to y, between y limits. Rearrange the curve to get x squared in terms of y.",
  "Compound solids are built by adding and subtracting. A straight line rotated about an axis makes a cone, so you can check your method against the cone formula.",
  "Real objects such as vases and bowls can be modelled by rotating a curve. Comment on the assumptions, like ignoring the thickness of the glass."
 ],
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
   "q": "The region between $y = x^2$, the $y$-axis and $y = 4$ is rotated through $2\\pi$ about the $y$-axis. Find the volume.",
   "steps": [
    "x^2 = y",
    "V = \\pi\\int_0^4 y\\,dy = \\pi\\left[\\tfrac{y^2}{2}\\right]_0^4",
    "= 8\\pi"
   ],
   "a": "8\\pi"
  },
  {
   "q": "Show that rotating $y = \\frac rh x$, for $0 \\le x \\le h$, about the $x$-axis gives a cone of volume $\\frac13\\pi r^2h$.",
   "steps": [
    "V = \\pi\\int_0^h \\tfrac{r^2}{h^2}x^2\\,dx",
    "= \\pi\\tfrac{r^2}{h^2}\\left[\\tfrac{x^3}{3}\\right]_0^h",
    "= \\tfrac13\\pi r^2h"
   ],
   "a": "\\tfrac13\\pi r^2h"
  }
 ]
});
