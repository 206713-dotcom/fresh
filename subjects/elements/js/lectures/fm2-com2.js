/* Elements lecture: Further centres of mass (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-com2",
 "viz": [
  "plot",
  {
   "f": [
    "x^2"
   ],
   "x": [
    -0.3,
    2.4
   ],
   "y": [
    -0.3,
    4.4
   ],
   "sx": 0.5,
   "sy": 1,
   "shade": [
    0,
    0,
    2
   ],
   "pts": [
    [
     1.5,
     1.2,
     "G (1.5, 1.2)"
    ]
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
    "kind": "sphere"
   }
  ],
  "6": [
   "force",
   {
    "kind": "incline",
    "a": 18
   }
  ]
 },
 "hook": "So today, we're going to find centres of mass of curved shapes and solids, using calculus. And by the end, you'll be able to find them by integration, for uniform and non-uniform bodies, and decide whether a body on a slope will slide or topple first. The Leaning Tower of Pisa has been tilting for over eight hundred years. So why hasn't it fallen over? Because its centre of mass is still above its base. That one idea is what this lesson is built on.",
 "ideas": [
  "So how do we find the centre of mass of a curved lamina? Chop it into thin vertical strips. Each strip is like a particle. Add them up with integrals: x bar is the integral of x y, over the integral of y. And y bar is a half the integral of y squared, over the integral of y, because each strip's own centre is halfway up.",
  "But what if the body isn't uniform, so its density changes along it? Then the density goes inside each integral. For a rod with density rho of x, x bar is the integral of x rho, over the integral of rho. It's the same weighted average as before, just with a smooth spread of mass.",
  "Now solids of revolution. Spin a curve about the x-axis, and slice the solid into thin discs. Each disc has volume pi y squared d x. So x bar is the integral of pi x y squared, over the integral of pi y squared. The pi cancels, but leave it in until the end so you don't lose track.",
  "Some standard results you can quote. A solid hemisphere has its centre of mass three eighths of r from its flat face. And a solid cone has it a quarter of the height from the base. Have a look at the cone: the wide base pulls the centre of mass down towards it.",
  "What about a body made of two solids, like a cone stuck on a cylinder? Treat each part as a particle at its own centre of mass. For a uniform body, mass is proportional to volume, so use the volumes as the masses. Then it's sum of m x over sum of m, just like before.",
  "And when you hang a solid from a point? Just like a lamina, it hangs with its centre of mass directly below the point of suspension. So draw the line from the point to the centre of mass, make it vertical, and find the angle with trigonometry. Find the centre of mass first, because everything else depends on it.",
  "Now toppling. Put a body on a slope and tilt it more and more. It topples when the vertical line through its centre of mass passes outside the edge of its base. Have a look at the diagram: at the moment of toppling, the centre of mass is directly above the lowest edge.",
  "But it might slide before it topples. A body on a rough slope at angle alpha is about to slide when tan alpha equals mu. So work out both angles: the sliding angle and the toppling angle. Whichever is smaller happens first. That's the classic exam question."
 ],
 "examples": [
  {
   "q": "Find the centre of mass of the uniform lamina under $y = x^2$ from $x = 0$ to $x = 2$.",
   "steps": [
    "\\int_0^2 x^2\\,dx = \\tfrac83",
    "\\bar x = \\dfrac{\\int_0^2 x^3\\,dx}{8/3} = \\dfrac{4}{8/3} = 1.5",
    "\\bar y = \\dfrac{\\frac12\\int_0^2 x^4\\,dx}{8/3} = \\dfrac{16/5}{8/3} = 1.2"
   ],
   "a": "(1.5, 1.2)",
   "say": [
    "First the area: the integral of x squared from nought to two is eight thirds.",
    "x bar is the integral of x cubed, four, divided by eight thirds, which is one point five.",
    "y bar is half the integral of x to the power four, which is sixteen fifths, divided by eight thirds: one point two."
   ]
  },
  {
   "q": "A uniform solid cone has height $12$ cm. How far is its centre of mass from the base?",
   "steps": [
    "\\tfrac14 h \\text{ from the base}",
    "= 3 \\text{ cm}"
   ],
   "a": "3\\text{ cm}",
   "say": [
    "For a solid cone, the centre of mass is a quarter of the height up from the base.",
    "A quarter of twelve is three centimetres."
   ]
  },
  {
   "q": "A uniform cuboid with a $2$ m by $2$ m base and height $6$ m stands on a rough slope. At what angle would it topple, if it does not slide first?",
   "steps": [
    "\\text{It topples when its centre of mass is above the lower edge}",
    "\\tan\\alpha = \\dfrac{1}{3}",
    "\\alpha = 18.4^\\circ"
   ],
   "a": "18.4^\\circ",
   "say": [
    "It topples when the centre of mass is directly above the lower edge of the base.",
    "The centre of mass is three metres up and one metre in from the edge, so tan alpha is one third.",
    "So it topples at about eighteen point four degrees."
   ]
  },
  {
   "q": "A rod of length $2$ m has density $\\rho = 1 + x$ kg m$^{-1}$ at distance $x$ from one end. Find the distance of its centre of mass from that end.",
   "steps": [
    "\\int_0^2 (1 + x)\\,dx = 2 + 2 = 4",
    "\\int_0^2 x(1 + x)\\,dx = 2 + \\tfrac83 = \\tfrac{14}3",
    "\\bar x = \\dfrac{14/3}{4} = \\tfrac76 = 1.17 \\text{ m}"
   ],
   "a": "1.17\\text{ m}",
   "say": [
    "The total mass is the integral of the density: x plus a half x squared from nought to two, which is four.",
    "The moment is the integral of x times the density: a half x squared plus a third x cubed, which is fourteen thirds.",
    "Divide: fourteen thirds over four is seven sixths, about one point one seven metres. That's past the middle, towards the heavier end."
   ]
  },
  {
   "q": "A uniform solid hemisphere of radius $3$ cm is joined by its flat face to a uniform solid cylinder of radius $3$ cm and height $4$ cm, made of the same material. Find the distance of the centre of mass from the joining face.",
   "steps": [
    "\\text{hemisphere: } V = \\tfrac23\\pi(27) = 18\\pi,\\ \\tfrac38(3) = \\tfrac98 \\text{ cm on its side}",
    "\\text{cylinder: } V = \\pi(9)(4) = 36\\pi,\\ 2 \\text{ cm on its side}",
    "\\bar x = \\dfrac{36\\pi(2) - 18\\pi\\left(\\tfrac98\\right)}{54\\pi} = \\dfrac{51.75}{54}",
    "= 0.958 \\text{ cm, inside the cylinder}"
   ],
   "a": "0.958\\text{ cm}",
   "say": [
    "The hemisphere's volume is eighteen pi, and its centre of mass is three eighths of three, nine eighths of a centimetre, on its side of the face.",
    "The cylinder's volume is thirty-six pi, with its centre of mass two centimetres on the other side.",
    "Take the cylinder's side as positive: thirty-six pi times two, minus eighteen pi times nine eighths, over fifty-four pi.",
    "That's about nought point nine five eight centimetres from the face, inside the cylinder."
   ]
  },
  {
   "q": "A uniform solid cone of height $12$ cm and base radius $4$ cm hangs freely from a point on the rim of its base. Find the angle between its axis and the vertical.",
   "steps": [
    "G \\text{ is on the axis, } 3 \\text{ cm from the base}",
    "\\text{The rim point is } 4 \\text{ cm from the axis}",
    "\\tan\\theta = \\tfrac43 \\Rightarrow \\theta = 53.1^\\circ"
   ],
   "a": "53.1^\\circ",
   "say": [
    "The centre of mass is on the axis, a quarter of twelve, three centimetres up from the base.",
    "The point it hangs from is four centimetres out from the axis, on the base.",
    "The line from that point to the centre of mass is vertical, so tan theta is four over three, and theta is about fifty-three point one degrees."
   ]
  },
  {
   "q": "The cuboid that topples at $18.4^\\circ$ stands on a plane whose angle is slowly increased, with $\\mu = 0.3$. Does it slide or topple first?",
   "steps": [
    "\\text{slides when } \\tan\\alpha = 0.3 \\Rightarrow \\alpha = 16.7^\\circ",
    "\\text{topples at } 18.4^\\circ",
    "16.7^\\circ < 18.4^\\circ:\\ \\text{it slides first}"
   ],
   "a": "\\text{slides first}",
   "say": [
    "It's on the point of sliding when tan alpha equals mu, nought point three, which is about sixteen point seven degrees.",
    "It would topple at eighteen point four degrees.",
    "Sixteen point seven comes first, so it slides before it can topple."
   ]
  }
 ]
});
