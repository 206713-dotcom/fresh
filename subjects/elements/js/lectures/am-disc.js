/* Elements lecture: am-disc (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-disc",
 "viz": [
  "plot",
  {
   "f": [
    "x^2+1",
    "2*x",
    "x+3",
    "x-2"
   ],
   "x": [
    -3,
    4
   ],
   "y": [
    -3,
    9
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "#64d2ff",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "hook": "So today, we're going to predict how many solutions a quadratic has, without ever solving it. And by the end, you'll be able to say whether a straight line cuts a curve, just touches it, or misses it completely, from one small calculation. Have a look at the board. There's one curve and three lines. One line cuts through it twice, one just grazes it, and one sails straight past. The number that tells them apart is hiding inside the quadratic formula.",
 "ideas": [
  "So where's this magic number? Well, look inside the square root in the quadratic formula. It's b squared minus four a c, and we call it the discriminant. If it's positive, you get two different square roots, so two distinct real roots. If it's zero, plus and minus give the same thing, so one repeated root. And if it's negative, there's no real square root at all, so no real roots.",
  "Now, how does a line meet a curve? At the meeting points, both equations give the same y. So set them equal to each other. If the curve is a quadratic, you get a quadratic equation in x. Collect everything on one side so it equals zero. Now the discriminant of that equation tells you the whole story.",
  "So what does each case mean on the graph? Two roots means two meeting points, so the line cuts the curve. A repeated root means the line touches it at exactly one point, so it's a tangent. And a negative discriminant means no meeting points, so the line misses it completely. That's the picture on the board, in one number.",
  "Exam questions love to hide a k in the equation. Say k x squared plus four x plus k equals zero has no real roots. Then the discriminant must be negative: sixteen minus four k squared is less than zero. So k squared is more than four. But here's the trap: that means k is less than minus two, or k is greater than two. Not just k bigger than two.",
  "What if they ask you to show the roots are real for every k? You can't try every k, so you need an argument. Work out the discriminant and make it a perfect square. For x squared plus k x plus k minus one, it comes to k squared minus four k plus four. That's k minus two, all squared, and a square is never negative. So the discriminant is always at least zero, and the roots are always real."
 ],
 "examples": [
  {
   "q": "Show that the equation $x^2 + kx + k - 1 = 0$ has real roots for all values of $k$.",
   "steps": [
    "b^2 - 4ac = k^2 - 4(1)(k - 1)",
    "= k^2 - 4k + 4",
    "= (k - 2)^2 \\ge 0 \\text{ for all } k"
   ],
   "a": "b^2 - 4ac \\ge 0, \\text{ so the roots are always real}",
   "say": [
    "First, write down the discriminant, with a equals one, b equals k and c equals k minus one.",
    "Multiply out: k squared minus four k plus four.",
    "That's k minus two, all squared, and a square is never negative."
   ]
  },
  {
   "q": "Find the set of values of $m$ for which the line $y = mx - 1$ meets the curve $y = x^2 + 3$ at two distinct points.",
   "steps": [
    "x^2 + 3 = mx - 1",
    "x^2 - mx + 4 = 0",
    "m^2 - 16 > 0",
    "(m - 4)(m + 4) > 0"
   ],
   "a": "m < -4 \\text{ or } m > 4",
   "say": [
    "First, set the curve equal to the line.",
    "Collect everything on one side: x squared minus m x plus four equals zero.",
    "Two distinct points means the discriminant is positive: m squared minus sixteen is greater than zero.",
    "The roots are four and minus four, and we want the outside of them."
   ]
  }
 ]
});
