/* Elements lecture: am-vectors (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-vectors",
 "viz": [
  "vec",
  {
   "v": [
    [
     3,
     4,
     "3i + 4j",
     "#2997ff"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to use arrows that carry two pieces of information at once: how far, and which way. And by the end, you'll be able to add vectors, find their size and direction, use them to describe where things are, and work out whether two moving objects will crash. Think about a plane flying in a crosswind. It points one way, the wind pushes it another, and where it actually goes is the sum of the two. Have a look at the board. This arrow goes three along and four up, and its length is exactly five.",
 "ideas": [
  "So how do we write a vector? There are several ways, and you need to recognise them all. A column, with the across number on top and the up number below. An arrow over two letters, like A B, meaning from A to B. A bold letter, which you underline when you write it by hand. Or using i and j, where i is one step along the x axis, and j is one step up the y axis.",
  "How long is a vector? Use Pythagoras. Three i plus four j has length the square root of three squared plus four squared, which is five. We call that the magnitude. And a unit vector is a vector of length one in the same direction. So divide by the magnitude: one fifth of three i plus four j.",
  "Now, how do you add vectors? Just add the i parts and add the j parts. Subtracting works the same way. And multiplying by a number, a scalar, multiplies both parts. Here's a useful consequence. If one vector is a number times another, they point along the same line, so they're parallel.",
  "What's a position vector? It's the vector from the origin to a point. So point A has position vector a, and B has position vector b. To get from A to B, go back from A to the origin, then out to B. That's minus a plus b. So A B is b minus a: end minus start.",
  "How do we know a point lies on a line? If A P is some multiple lambda of A B, then P is on the line through A and B. If lambda is a half, P is the midpoint. If it's a third, P is a third of the way along. Then you can compare the i parts and the j parts to find any unknowns.",
  "Here's a powerful idea that geometry questions rely on. If a and b aren't parallel, then the only way p a plus q b can equal r a plus s b is if p equals r and q equals s. So you can compare coefficients, just like with polynomials. In a diagram, find the same vector by two different routes, then set the coefficients of a equal, and the coefficients of b equal.",
  "Now let's make things move. Something starts at position r nought and moves with constant velocity v. After t seconds, it's moved t times v. So its position is r nought plus t v. And its speed is just the magnitude of v. Be careful with the words: velocity is a vector, speed is a number.",
  "What happens with two velocities at once, like a boat in a current? You add them as vectors. The boat's own velocity plus the current's velocity gives the resultant, the way it really moves. And going the other way, a speed at an angle can be split into parts. A speed u at angle theta to the i direction is u cos theta along i, plus u sin theta along j. That's called resolving.",
  "So when do two particles collide? Here's the surprising part. It's not enough for their paths to cross. They have to be at the same place at the same time. So write each position in terms of t, and set the i parts equal, and the j parts equal. If both equations give the same t, they collide. If they give different t's, the paths cross, but the particles miss each other."
 ],
 "examples": [
  {
   "q": "$\\overrightarrow{OA} = \\mathbf a$ and $\\overrightarrow{OB} = \\mathbf b$. The point $P$ lies on $AB$ with $AP : PB = 1 : 3$. Find $\\overrightarrow{OP}$ in terms of $\\mathbf a$ and $\\mathbf b$.",
   "steps": [
    "\\overrightarrow{AB} = \\mathbf b - \\mathbf a",
    "\\overrightarrow{AP} = \\tfrac14(\\mathbf b - \\mathbf a)",
    "\\overrightarrow{OP} = \\mathbf a + \\tfrac14(\\mathbf b - \\mathbf a)"
   ],
   "a": "\\overrightarrow{OP} = \\tfrac34\\mathbf a + \\tfrac14\\mathbf b",
   "say": [
    "First, A B is b minus a: end minus start.",
    "P is one quarter of the way from A to B.",
    "So go from O to A, then a quarter of A B."
   ]
  },
  {
   "q": "Particle $A$ starts at $2\\mathbf i + 3\\mathbf j$ with velocity $3\\mathbf i + \\mathbf j$. At the same moment particle $B$ starts at $10\\mathbf i - \\mathbf j$ with velocity $-\\mathbf i + 3\\mathbf j$. Show that they collide, and find when and where.",
   "steps": [
    "\\mathbf r_A = (2 + 3t)\\mathbf i + (3 + t)\\mathbf j",
    "\\mathbf r_B = (10 - t)\\mathbf i + (-1 + 3t)\\mathbf j",
    "\\mathbf i:\\ 2 + 3t = 10 - t \\Rightarrow t = 2",
    "\\mathbf j:\\ 3 + 2 = 5 \\text{ and } -1 + 6 = 5\\ \\checkmark"
   ],
   "a": "t = 2, \\text{ at } 8\\mathbf i + 5\\mathbf j",
   "say": [
    "First, A's position is its start plus t times its velocity.",
    "The same for B.",
    "Set the i parts equal: t is two.",
    "Check the j parts at t equals two: both are five, so they really do collide."
   ]
  },
  {
   "q": "A plane flies with velocity $(300\\mathbf i + 400\\mathbf j)$ km h$^{-1}$ relative to the air. The wind blows with velocity $(-50\\mathbf i + 20\\mathbf j)$ km h$^{-1}$. Find the resultant velocity and the speed of the plane.",
   "steps": [
    "\\mathbf v = (300 - 50)\\mathbf i + (400 + 20)\\mathbf j = 250\\mathbf i + 420\\mathbf j",
    "|\\mathbf v| = \\sqrt{250^2 + 420^2} = \\sqrt{238\\,900}"
   ],
   "a": "250\\mathbf i + 420\\mathbf j;\\ 489 \\text{ km h}^{-1}",
   "say": [
    "First, add the two velocities, part by part.",
    "Then the speed is the magnitude: the square root of two fifty squared plus four twenty squared."
   ]
  },
  {
   "q": "A particle moves at $10$ m s$^{-1}$ in a direction at $30^\\circ$ above the $\\mathbf i$ direction. Write its velocity in the form $p\\mathbf i + q\\mathbf j$.",
   "steps": [
    "p = 10\\cos 30^\\circ = 5\\sqrt3",
    "q = 10\\sin 30^\\circ = 5"
   ],
   "a": "5\\sqrt3\\,\\mathbf i + 5\\mathbf j",
   "say": [
    "First, the part along i is ten cos thirty, which is five root three.",
    "Then the part along j is ten sine thirty, which is five."
   ]
  }
 ]
});
