/* Elements lecture: Elastic collisions in two dimensions (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-coll2",
 "viz": [
  "wall",
  {
   "a": 60,
   "e": 0.5
  }
 ],
 "hook": "So today, we're going to see what happens when things collide at an angle, like a snooker ball off a cushion, or two balls glancing off each other. And by the end, you'll be able to find the speed and direction after an oblique impact, the energy lost, and follow a ball as it bounces off one wall and then another. Have a look at the ball and the wall on the board. Here's the whole secret: we split the velocity into two parts, and only one of them is affected by the impact.",
 "ideas": [
  "So which part doesn't change? The wall is smooth, so it can't push along itself. There's no friction. That means the component of the velocity parallel to the wall is exactly the same after the impact as before.",
  "And the other part? The component perpendicular to the wall reverses, and gets multiplied by e. So if the ball hits the wall at five metres per second straight in, with e equals a half, it comes off at two and a half. Then put the two parts back together with Pythagoras.",
  "Here's a neat shortcut for the direction. If the ball meets the wall at angle alpha, and leaves at angle beta, both measured from the wall, then tan beta equals e tan alpha. Since e is at most one, beta is never bigger than alpha. So the ball always comes off at a flatter angle, unless e is one.",
  "What about two smooth spheres? The impulse between them acts along the line joining their centres. So along that line, use conservation of momentum and Newton's law of restitution, just like in one dimension. And perpendicular to the line of centres, each sphere's velocity component doesn't change at all.",
  "Once you've got the new components, put each velocity back together. The speed comes from Pythagoras, and the direction from trigonometry. The deflection is the angle between the old direction and the new one. Draw a quick sketch, so you know which angle the question wants.",
  "So where does kinetic energy go missing? Only through the components that change. The parallel parts keep their speed, so they keep their energy. To find the loss, work out the kinetic energy before and after from the full speeds, and subtract.",
  "In vector form, the line of centres, or the direction straight into the wall, is given as a unit vector, n hat. Then the scalar product, v dot n hat, gives the size of the component along it. Take that part away from v, and what's left is the part that doesn't change. Then reverse the part along n hat, multiply it by e, and add the two back together.",
  "And successive impacts? Just apply the rule at each wall in turn. Here's a lovely result. Bounce off two walls at right angles, and each component gets reversed once and multiplied by that wall's e. So with e equals one, the ball heads back exactly parallel to the way it came in."
 ],
 "examples": [
  {
   "q": "A smooth ball hits a smooth wall at $10$ m s$^{-1}$, moving at $60^\\circ$ to the wall, with $e = 0.5$. Find its speed after impact.",
   "steps": [
    "\\text{parallel: } 10\\cos 60^\\circ = 5 \\text{ (unchanged)}",
    "\\text{perpendicular: } 0.5 \\times 10\\sin 60^\\circ = 4.33",
    "\\text{speed} = \\sqrt{5^2 + 4.33^2} = 6.61 \\text{ m s}^{-1}"
   ],
   "a": "6.61\\text{ m s}^{-1}",
   "say": [
    "Split the velocity. The part along the wall is ten cos sixty, five, and that doesn't change.",
    "The part into the wall is ten sin sixty, about eight point six six. It reverses and halves: about four point three three.",
    "Put them back together: the square root of five squared plus four point three three squared, about six point six one metres per second."
   ]
  },
  {
   "q": "For the same impact, find the angle between the ball’s new path and the wall.",
   "steps": [
    "\\tan\\beta = \\dfrac{4.33}{5}",
    "\\beta = 40.9^\\circ"
   ],
   "a": "40.9^\\circ",
   "say": [
    "The new path makes an angle beta with the wall, where tan beta is the perpendicular part over the parallel part: four point three three over five.",
    "So beta is about forty point nine degrees, flatter than the sixty it came in at."
   ]
  },
  {
   "q": "A ball with velocity $(4\\mathbf i - 3\\mathbf j)$ m s$^{-1}$ hits a smooth wall lying along the $x$-axis, with $e = \\frac23$. Find its velocity after impact.",
   "steps": [
    "\\text{The } \\mathbf i \\text{ component, along the wall, is unchanged: } 4",
    "\\text{The } \\mathbf j \\text{ component reverses and is multiplied by } \\tfrac23 \\text{, giving } 2",
    "4\\mathbf i + 2\\mathbf j"
   ],
   "a": "(4\\mathbf i + 2\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "The wall lies along the x-axis, so the i part, along the wall, stays as four.",
    "The j part, minus three, reverses and is multiplied by two thirds, so it becomes plus two.",
    "So the new velocity is four i plus two j."
   ]
  },
  {
   "q": "In the impact where a ball of mass $0.4$ kg hits a smooth wall at $10$ m s$^{-1}$, at $60^\\circ$ to the wall, with $e = 0.5$, find the kinetic energy lost.",
   "steps": [
    "\\text{perpendicular: } 10\\sin 60^\\circ = 8.660 \\to 4.330;\\ \\text{parallel } 5 \\text{ unchanged}",
    "\\text{KE lost} = \\tfrac12(0.4)(8.660^2 - 4.330^2)",
    "= 0.2(75 - 18.75) = 11.25 \\text{ J}"
   ],
   "a": "11.25\\text{ J}",
   "say": [
    "Only the perpendicular part changes: from eight point six six to four point three three. The parallel part keeps its five.",
    "So the energy lost is a half times nought point four, times the difference of the squares of the perpendicular parts.",
    "That's nought point two times, seventy-five minus eighteen point seven five, which is eleven point two five joules."
   ]
  },
  {
   "q": "Smooth spheres $A$ ($2$ kg) and $B$ ($1$ kg), of equal radius, collide. Before impact $A$ has velocity $(4\\mathbf i + 3\\mathbf j)$ m s$^{-1}$ and $B$ is at rest, and the line of centres is parallel to $\\mathbf i$. Given $e = 0.5$, find their velocities after impact.",
   "steps": [
    "\\text{Along } \\mathbf i: \\ 2(4) = 2a + b,\\quad b - a = 0.5 \\times 4 = 2",
    "8 = 3a + 2 \\Rightarrow a = 2,\\ b = 4",
    "\\mathbf j \\text{ parts unchanged: } \\mathbf v_A = 2\\mathbf i + 3\\mathbf j,\\ \\mathbf v_B = 4\\mathbf i"
   ],
   "a": "\\mathbf v_A = (2\\mathbf i + 3\\mathbf j),\\ \\mathbf v_B = 4\\mathbf i \\text{ m s}^{-1}",
   "say": [
    "Along the line of centres, the i direction, use momentum, eight equals two a plus b, and restitution, b minus a equals two.",
    "Substitute: eight equals three a plus two, so a is two and b is four.",
    "Across the line of centres nothing changes, so A keeps its three j and B stays with none: A is two i plus three j, and B is four i."
   ]
  },
  {
   "q": "A smooth sphere with velocity $(5\\mathbf i + 2\\mathbf j)$ m s$^{-1}$ hits a smooth fixed wall. The unit vector $\\hat{\\mathbf n} = \\frac15(3\\mathbf i - 4\\mathbf j)$ is perpendicular to the wall, pointing into it, and $e = 0.5$. Find the velocity after impact.",
   "steps": [
    "\\mathbf v \\cdot \\hat{\\mathbf n} = \\tfrac15(15 - 8) = 1.4",
    "\\text{perpendicular part } 1.4\\hat{\\mathbf n} = 0.84\\mathbf i - 1.12\\mathbf j;\\ \\text{parallel part } 4.16\\mathbf i + 3.12\\mathbf j",
    "\\text{after: } (4.16\\mathbf i + 3.12\\mathbf j) - 0.5(0.84\\mathbf i - 1.12\\mathbf j)",
    "= 3.74\\mathbf i + 3.68\\mathbf j"
   ],
   "a": "(3.74\\mathbf i + 3.68\\mathbf j)\\text{ m s}^{-1}",
   "say": [
    "The scalar product with n hat gives the component into the wall: fifteen minus eight, over five, which is one point four.",
    "So the perpendicular part is one point four n hat, nought point eight four i minus one point one two j. Take that from v, and the parallel part is four point one six i plus three point one two j.",
    "After the impact, the parallel part stays, and the perpendicular part reverses and halves.",
    "So the new velocity is three point seven four i plus three point six eight j."
   ]
  },
  {
   "q": "A ball moving with velocity $(3\\mathbf i + 4\\mathbf j)$ m s$^{-1}$ hits a smooth wall perpendicular to $\\mathbf i$, then a smooth wall perpendicular to $\\mathbf j$, with $e = 0.5$ at each. Find its final velocity and speed.",
   "steps": [
    "\\text{First wall: } \\mathbf i \\text{ part reverses and halves: } -1.5\\mathbf i + 4\\mathbf j",
    "\\text{Second wall: } \\mathbf j \\text{ part reverses and halves: } -1.5\\mathbf i - 2\\mathbf j",
    "\\text{speed} = \\sqrt{1.5^2 + 2^2} = 2.5 \\text{ m s}^{-1}"
   ],
   "a": "(-1.5\\mathbf i - 2\\mathbf j),\\ 2.5\\text{ m s}^{-1}",
   "say": [
    "At the first wall, only the i part changes: it reverses and halves, to minus one point five.",
    "At the second wall, the j part reverses and halves, to minus two.",
    "So it ends up at minus one point five i minus two j, exactly opposite to how it started, at two point five metres per second, half the speed."
   ]
  }
 ]
});
