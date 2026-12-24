/* Elements lecture: Forces and motion (Pearson Edexcel 9MA0, Mechanics Year 1 · Ch 10). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-forces",
 "viz": [
  "force",
  {
   "kind": "incline",
   "a": 25
  }
 ],
 "iv": {
  "1": [
   "force",
   {
    "kind": "particle"
   }
  ],
  "6": [
   "force",
   {
    "kind": "pulley"
   }
  ],
  "7": [
   "force",
   {
    "kind": "pulley"
   }
  ]
 },
 "hook": "So today, we're going to work out how forces make things move. And by the end, you'll be able to draw a proper force diagram, use Newton's laws on lifts, slopes and pulleys, and solve problems with two particles joined by a string. Have you ever stood on bathroom scales in a lift? As the lift starts going up, the reading jumps, and as it slows at the top, it drops. Your mass hasn't changed at all, so what's going on? By the end of this lesson, you'll be able to calculate it.",
 "ideas": [
  "Let's start with Newton's first law. A body stays at rest, or keeps moving at a constant velocity, unless a resultant force acts on it. So a puck sliding on smooth ice just keeps going. That feels strange, because in real life things slow down. But that's friction, a force, doing the slowing.",
  "So what does a resultant force do? Newton's second law: F equals m a, where F is the resultant force, the overall force once everything has been added up. Have a look at the diagram. The acceleration is always in the direction of that resultant.",
  "What if the forces are given as vectors? Then add them, i parts with i parts and j parts with j parts, to get the resultant. And F equals m a works with vectors too. Divide the resultant by the mass, and you've got the acceleration as a vector, pointing the same way as the force.",
  "Before any equation, draw the diagram. Put in every force: the weight, the normal reaction from a surface, any tension or thrust, and friction. Here's the most common slip: the weight is m g newtons, not m. And forgetting a single force ruins everything after it.",
  "Then resolve. Write F equals m a in the direction of motion. And in the direction perpendicular to it, the forces balance, because there's no acceleration that way. Two directions, two equations.",
  "Now Newton's third law. If A pushes on B, then B pushes back on A with a force that's equal in size and opposite in direction. When you stand in a lift, you push down on the floor and the floor pushes up on you with the normal reaction. And that reaction is exactly what the scales read. So that's the answer to our lift puzzle.",
  "Connected particles, like a car towing a trailer, need a plan. Write F equals m a for each particle separately, or for the whole system together. The whole system is often quicker, because the tension inside it cancels out. Then use one particle to find the tension.",
  "And pulleys. Have a look at the board. If the pulley's smooth and the string is light and inextensible, the tension is the same on both sides. Both particles also have the same size of acceleration. So write F equals m a for each one and add the equations: the tension cancels."
 ],
 "examples": [
  {
   "q": "A $5$ kg box is pulled along a smooth horizontal floor by a horizontal force of $20$ N. Find its acceleration.",
   "steps": [
    "F = ma: \\ 20 = 5a",
    "a = 4 \\text{ m s}^{-2}"
   ],
   "a": "4\\text{ m s}^{-2}",
   "say": [
    "The floor's smooth, so the only horizontal force is the twenty newton pull. F equals m a gives twenty equals five a.",
    "So the acceleration is four metres per second squared."
   ]
  },
  {
   "q": "A lift of mass $800$ kg accelerates upwards at $0.5$ m s$^{-2}$. Find the tension in the cable.",
   "steps": [
    "T - 800g = 800 \\times 0.5",
    "T = 800(9.8 + 0.5) = 8240 \\text{ N}"
   ],
   "a": "8240\\text{ N}",
   "say": [
    "Upwards is positive: the tension minus the weight, eight hundred g, equals the mass times the acceleration, eight hundred times nought point five.",
    "So the tension is eight hundred times, nine point eight plus nought point five, which is eight thousand two hundred and forty newtons."
   ]
  },
  {
   "q": "Particles of mass $3$ kg and $2$ kg hang either side of a smooth pulley on a light inextensible string. Find the acceleration and the tension.",
   "steps": [
    "3g - T = 3a,\\quad T - 2g = 2a",
    "\\text{Add: } g = 5a \\Rightarrow a = 1.96 \\text{ m s}^{-2}",
    "T = 2(9.8 + 1.96) = 23.5 \\text{ N}"
   ],
   "a": "1.96\\text{ m s}^{-2},\\ 23.5\\text{ N}",
   "say": [
    "The three kilogram mass goes down and the two kilogram mass goes up. So three g minus T equals three a, and T minus two g equals two a.",
    "Add them, and the tension cancels: g equals five a, so a is one point nine six metres per second squared.",
    "Put that back in: T equals two times, nine point eight plus one point nine six, which is about twenty-three point five newtons."
   ]
  },
  {
   "q": "Forces $(2\\mathbf i + 5\\mathbf j)$ N and $(4\\mathbf i - 13\\mathbf j)$ N act on a particle of mass $2$ kg. Find its acceleration and the magnitude of the acceleration.",
   "steps": [
    "\\mathbf F = 6\\mathbf i - 8\\mathbf j",
    "\\mathbf a = \\dfrac{\\mathbf F}{m} = 3\\mathbf i - 4\\mathbf j \\text{ m s}^{-2}",
    "|\\mathbf a| = \\sqrt{3^2 + 4^2} = 5 \\text{ m s}^{-2}"
   ],
   "a": "(3\\mathbf i - 4\\mathbf j)\\text{ m s}^{-2},\\ 5\\text{ m s}^{-2}",
   "say": [
    "Add the forces: six i, minus eight j.",
    "Divide by the mass, two: the acceleration is three i minus four j.",
    "Its magnitude is the square root of nine plus sixteen, which is five metres per second squared."
   ]
  },
  {
   "q": "A lift of mass $500$ kg carries a person of mass $70$ kg and accelerates upwards at $0.6$ m s$^{-2}$. Find the tension in the cable and the reaction between the person and the floor.",
   "steps": [
    "\\text{Whole system: } T - 570g = 570 \\times 0.6",
    "T = 570(9.8 + 0.6) = 5928 \\text{ N}",
    "\\text{Person: } R - 70g = 70 \\times 0.6 \\Rightarrow R = 728 \\text{ N}"
   ],
   "a": "T = 5930\\text{ N},\\ R = 728\\text{ N}",
   "say": [
    "Take the lift and the person together: the tension minus the total weight, five hundred and seventy g, equals five hundred and seventy times nought point six.",
    "So the tension is five hundred and seventy times ten point four, which is five thousand nine hundred and twenty-eight newtons, about five thousand nine hundred and thirty.",
    "Now just the person: the reaction minus seventy g equals seventy times nought point six, so the reaction is seven hundred and twenty-eight newtons. That's more than their weight, which is why the scales read high."
   ]
  }
 ]
});
