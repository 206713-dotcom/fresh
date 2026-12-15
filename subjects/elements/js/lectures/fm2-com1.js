/* Elements lecture: Centres of mass of plane figures (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-com1",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     6,
     0
    ],
    [
     2,
     4
    ]
   ],
   "l": [
    "A",
    "B",
    "C"
   ],
   "g": true
  }
 ],
 "iv": {
  "1": [
   "circ",
   {
    "kind": "sector"
   }
  ]
 },
 "hook": "So today, we're going to find the balance point of a shape, its centre of mass. And by the end, you'll be able to find it for a set of particles, a lamina, a shape with a hole in it, and a framework of rods, and work out how it hangs when you hang it up. Try balancing a ruler on one finger: there's exactly one point where it works. More than two thousand years ago, Archimedes worked out where that balance point is for triangles and other flat shapes.",
 "ideas": [
  "So where's the centre of mass of a set of particles? It's a weighted average of their positions. x bar is the sum of m x, divided by the total mass. And y bar is the sum of m y over the total mass. Heavier particles pull the centre of mass towards them.",
  "There are some standard results you can quote from the formulae book. A uniform triangle has its centre of mass at its centroid, where the medians meet, two thirds of the way down each one. Have a look at the semicircle: its centre of mass is four r over three pi from the centre. And a circular arc of angle two alpha has it at r sin alpha over alpha.",
  "What about a shape made of several pieces? Treat each piece as a particle, with all its mass at its own centre of mass. For a uniform lamina, mass is proportional to area, so you can use the areas as the masses. And here's the trick for a hole: treat it as a negative mass, and subtract it.",
  "Now frameworks, made of rods instead of sheets. Each uniform rod acts like a particle at its midpoint. But here's the trap: its mass is proportional to its length, not to any area. So a five metre rod counts five times as much as a one metre rod.",
  "What if a lamina is held still by some forces? Then it's in equilibrium, just like a rigid body in A level maths. Resolve the forces, and take moments about a sensible point. The whole weight acts at the centre of mass, which is why you find that first.",
  "And when you hang a lamina freely from a point? It swings until its centre of mass is directly below the point of suspension. So the line from the point to the centre of mass is vertical. Draw that triangle, and the angle comes from trigonometry."
 ],
 "examples": [
  {
   "q": "Masses of $2$ kg, $3$ kg and $5$ kg are at $(1, 2)$, $(4, 0)$ and $(2, 5)$. Find their centre of mass.",
   "steps": [
    "\\bar x = \\dfrac{2(1) + 3(4) + 5(2)}{10} = 2.4",
    "\\bar y = \\dfrac{2(2) + 3(0) + 5(5)}{10} = 2.9"
   ],
   "a": "(2.4, 2.9)",
   "say": [
    "Weight each x by its mass: two times one, plus three times four, plus five times two, makes twenty-four. Divide by the total mass, ten: x bar is two point four.",
    "Same for y: four, plus nought, plus twenty-five, makes twenty-nine, over ten, so y bar is two point nine."
   ]
  },
  {
   "q": "A uniform square lamina $OABC$ of side $4$ has the square of side $2$ at the corner $B(4, 4)$ removed. Find the centre of mass, with $O$ as the origin.",
   "steps": [
    "\\text{whole: area } 16 \\text{ at } (2, 2);\\quad \\text{removed: area } 4 \\text{ at } (3, 3)",
    "\\bar x = \\dfrac{16(2) - 4(3)}{12} = \\tfrac53",
    "\\text{By symmetry } \\bar y = \\tfrac53"
   ],
   "a": "\\left(\\tfrac53, \\tfrac53\\right)",
   "say": [
    "Think of the whole square, area sixteen with its centre at two, two, minus the small square, area four with its centre at three, three.",
    "x bar is sixteen times two, minus four times three, all over the twelve that's left, which is five thirds.",
    "The shape is symmetrical about the diagonal, so y bar is five thirds too."
   ]
  },
  {
   "q": "A uniform semicircular lamina has radius $6$ cm. How far is its centre of mass from the straight edge?",
   "steps": [
    "\\bar y = \\dfrac{4r}{3\\pi} = \\dfrac{24}{3\\pi}",
    "= \\dfrac{8}{\\pi} = 2.55 \\text{ cm}"
   ],
   "a": "2.55\\text{ cm}",
   "say": [
    "Quote the standard result: four r over three pi, with r equal to six.",
    "That's eight over pi, about two point five five centimetres from the straight edge."
   ]
  },
  {
   "q": "A framework is made of uniform rods $OA$, $OB$ and $AB$ of the same material, with $O(0, 0)$, $A(3, 0)$ and $B(0, 4)$. Find its centre of mass.",
   "steps": [
    "\\text{Rods: } OA = 3 \\text{ at } (1.5, 0),\\ OB = 4 \\text{ at } (0, 2),\\ AB = 5 \\text{ at } (1.5, 2)",
    "\\bar x = \\dfrac{3(1.5) + 4(0) + 5(1.5)}{12} = 1",
    "\\bar y = \\dfrac{3(0) + 4(2) + 5(2)}{12} = 1.5"
   ],
   "a": "(1, 1.5)",
   "say": [
    "Each rod is a particle at its midpoint, with mass proportional to its length: three, four and five.",
    "x bar is three times one point five, plus nothing, plus five times one point five, over twelve. That's exactly one.",
    "y bar is nothing, plus four times two, plus five times two, over twelve, which is one point five."
   ]
  },
  {
   "q": "The lamina $OABC$ with a corner removed, centre of mass $\\left(\\frac53, \\frac53\\right)$, is freely suspended from $A(4, 0)$. Find the angle between $AO$ and the vertical.",
   "steps": [
    "AG \\text{ is vertical}",
    "\\text{horizontal distance from } A: 4 - \\tfrac53 = \\tfrac73;\\quad \\text{distance from } AO: \\tfrac53",
    "\\tan\\theta = \\dfrac{5/3}{7/3} = \\dfrac57 \\Rightarrow \\theta = 35.5^\\circ"
   ],
   "a": "35.5^\\circ",
   "say": [
    "When it hangs freely, the line from A to the centre of mass G is vertical.",
    "G is seven thirds along from A, and five thirds away from the line A O.",
    "So the angle between A O and the vertical has tan equal to five sevenths: about thirty-five point five degrees."
   ]
  }
 ]
});
