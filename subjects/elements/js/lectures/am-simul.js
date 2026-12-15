/* Elements lecture: am-simul (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-simul",
 "viz": [
  "plot",
  {
   "f": [
    "x+1"
   ],
   "par": [
    {
     "x": "5*cos(t)",
     "y": "5*sin(t)",
     "t": [
      0,
      6.2832
     ]
    }
   ],
   "x": [
    -7,
    7
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     3,
     4,
     "(3, 4)"
    ],
    [
     -4,
     -3,
     "(−4, −3)"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to find where a straight line crosses a curve. And by the end, you'll be able to solve a pair of equations where one, or even both, aren't straight lines. Think of a satellite dish and a beam of light hitting it. Engineers need to know exactly where the beam meets the curve, and that's a pair of simultaneous equations. Have a look at the board. There's a circle and a line, and they meet at two points. Our job is to find both of them exactly.",
 "ideas": [
  "So where do we start when one equation is a straight line? Well, use the line to get rid of a letter. Make x or y the subject of the linear equation. Then substitute that expression into the other equation, everywhere the letter appears. Now you've got one equation in one unknown. That's the whole method, and it's called substitution.",
  "What does the new equation usually look like? Most of the time it's a quadratic. Solve it, and each root gives you one point. But a point needs two coordinates. So put each x back into the linear equation to find its y. Use the linear one, because it's quicker and gives exactly one y each time.",
  "Let's try one. The line is y equals x plus one, and the circle is x squared plus y squared equals twenty five. Substitute: x squared plus, x plus one all squared, equals twenty five. Tidy it up and you get x squared plus x minus twelve equals zero. So x is three or minus four, and the points are three, four and minus four, minus three. Have a look: those are exactly where the line cuts the circle.",
  "How many answers should you expect? As many as there are meeting points. Two roots means the line cuts the curve twice. A repeated root means it just touches, so it's a tangent. No real roots means they never meet. So the discriminant of your quadratic tells you the picture before you even solve it.",
  "But here's the surprising part. Sometimes both equations are curved, and substitution gets messy. So look for a shortcut first. Take x y squared equals four and x y equals three. Divide the first by the second, and almost everything cancels: y is four thirds. Then x y equals three gives x equals nine quarters. Always check your pair in both equations.",
  "What if there are fractions with x and y underneath? Clear them first. Take x over y, plus two y over x, equals three. Multiply every term by x y, and it becomes x squared plus two y squared equals three x y. Now substitute y equals x minus two. The x squared terms cancel, and you're left with a simple linear equation: x is four and y is two."
 ],
 "examples": [
  {
   "q": "Solve the simultaneous equations $y - x + 3 = 0$ and $x^2 - 3xy + y^2 + 19 = 0$.",
   "steps": [
    "y = x - 3",
    "x^2 - 3x(x - 3) + (x - 3)^2 + 19 = 0",
    "-x^2 + 3x + 28 = 0",
    "x^2 - 3x - 28 = 0 \\Rightarrow (x - 7)(x + 4) = 0",
    "x = 7,\\ y = 4; \\quad x = -4,\\ y = -7"
   ],
   "a": "(7, 4) \\text{ and } (-4, -7)",
   "say": [
    "First, make y the subject of the linear equation: y equals x minus three.",
    "Substitute it into the other equation, every time y appears.",
    "Expand and collect: minus x squared plus three x plus twenty eight equals zero.",
    "Multiply by minus one and factorise: x is seven or minus four.",
    "Finally, use y equals x minus three to find each y."
   ]
  },
  {
   "q": "Solve the simultaneous equations $xy^2 = 4$ and $xy = 3$.",
   "steps": [
    "\\frac{xy^2}{xy} = \\frac43",
    "y = \\frac43",
    "x \\times \\frac43 = 3 \\Rightarrow x = \\frac94"
   ],
   "a": "x = \\frac94,\\ y = \\frac43",
   "say": [
    "First, divide the first equation by the second.",
    "The x and one y cancel, so y is four thirds.",
    "Then put that into x y equals three: x is nine quarters."
   ]
  },
  {
   "q": "Solve the simultaneous equations $\\frac{x}{y} + \\frac{2y}{x} = 3$ and $y = x - 2$.",
   "steps": [
    "x^2 + 2y^2 = 3xy",
    "x^2 + 2(x - 2)^2 = 3x(x - 2)",
    "3x^2 - 8x + 8 = 3x^2 - 6x",
    "-2x = -8 \\Rightarrow x = 4"
   ],
   "a": "x = 4,\\ y = 2",
   "say": [
    "First, multiply every term by x y to clear the fractions.",
    "Substitute y equals x minus two.",
    "Expand both sides.",
    "The x squared terms cancel, so x is four, and then y is two."
   ]
  }
 ]
});
