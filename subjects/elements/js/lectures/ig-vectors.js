/* Elements lecture: Vectors and vector geometry (Cambridge IGCSE 0580, E7.2–E7.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-vectors",
 "viz": [
  "vec",
  {
   "v": [
    [
     3,
     1,
     "a"
    ],
    [
     1,
     2,
     "b"
    ]
   ],
   "sum": true,
   "rl": "a + b"
  }
 ],
 "iv": {
  "1": [
   "vec",
   {
    "v": [
     [
      5,
      1,
      "p"
     ],
     [
      -2,
      3,
      "−q"
     ]
    ],
    "sum": true,
    "rl": "p − q"
   }
  ],
  "2": [
   "vec",
   {
    "v": [
     [
      3,
      4,
      "5"
     ]
    ],
    "r": 5
   }
  ],
  "5": [
   "vec",
   {
    "v": [
     [
      2,
      1,
      "a"
     ],
     [
      -4,
      -2,
      "−2a"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to use vectors, arrows with a size and a direction, to describe moves and to prove facts about shapes. And by the end, you'll be able to show that three points lie on a straight line without measuring anything. Think about a plane flying in a crosswind. Where it ends up depends on its own speed and direction, and on the wind's, added together. Pilots really do add vectors like this to plan their course.",
 "ideas": [
  "So what is a vector? It's a move with a size and a direction, like a journey. A column vector gives the move: the top number across, the bottom number up. To add two vectors, add the top numbers and add the bottom numbers. Have a look at the board: following a and then b gets you to the same place as the single arrow a plus b. Multiplying by a number scales both parts, so two a is twice as long, in the same direction.",
  "What does subtracting a vector mean? Minus a is the same length as a, but pointing the opposite way. So p minus q is p plus minus q: follow p, then go backwards along q. With column vectors, just subtract the top numbers and then the bottom numbers. Five, one, minus two, minus three, gives three, four. Have a look at the arrows on the board to see it as a journey.",
  "How long is a vector? Its magnitude comes from Pythagoras, because the top and bottom numbers are the two shorter sides of a right-angled triangle. So the magnitude is the square root of the top number squared plus the bottom number squared. We write it with modulus signs, a straight line on each side. The vector three, four has magnitude five.",
  "Now let's use position vectors. The position vector of a point A is the arrow from the origin to A, called a. So how do you get from A to B? Go back from A to the origin, which is minus a, then out to B, which is b. So the vector A B is b minus a. The order matters: it's always the end point minus the start point.",
  "Here's the key skill for vector geometry. To write any vector in terms of a and b, find a route along vectors you already know. Each time you go along an arrow, add it, and each time you go against one, subtract it. Ratios tell you how far along a line to go. If M divides A B in the ratio one to two, M is one third of the way along, so A M is a third of A B.",
  "How do you prove things with vectors? Two vectors are parallel if one is a multiple of the other. So if A B is three times C D, those lines are parallel, and A B is three times as long. If A B is a multiple of B C, the lines are parallel and they also share the point B. So A, B and C all lie on one straight line, and we say they're collinear."
 ],
 "examples": [
  {
   "q": "$\\mathbf a = \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} -2 \\\\ 4 \\end{pmatrix}$. Find $2\\mathbf a + \\mathbf b$ and its magnitude.",
   "steps": [
    "2\\mathbf a = \\begin{pmatrix} 6 \\\\ -2 \\end{pmatrix}",
    "2\\mathbf a + \\mathbf b = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}",
    "\\left|2\\mathbf a + \\mathbf b\\right| = \\sqrt{4^2 + 2^2} = \\sqrt{20} = 4.47"
   ],
   "a": "\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix},\\ 4.47"
  },
  {
   "q": "$A$ and $B$ have position vectors $\\mathbf a$ and $\\mathbf b$, and $M$ is the midpoint of $AB$. Find $\\overrightarrow{OM}$.",
   "steps": [
    "\\overrightarrow{AB} = \\mathbf b - \\mathbf a",
    "\\overrightarrow{OM} = \\mathbf a + \\tfrac12(\\mathbf b - \\mathbf a)",
    "= \\tfrac12(\\mathbf a + \\mathbf b)"
   ],
   "a": "\\tfrac12(\\mathbf a + \\mathbf b)"
  },
  {
   "q": "$\\overrightarrow{AB} = \\begin{pmatrix} 2 \\\\ 3 \\end{pmatrix}$ and $\\overrightarrow{BC} = \\begin{pmatrix} 6 \\\\ 9 \\end{pmatrix}$. Show that $A$, $B$ and $C$ are collinear.",
   "steps": [
    "\\overrightarrow{BC} = 3\\overrightarrow{AB}",
    "\\text{So } AB \\text{ and } BC \\text{ are parallel, and they share the point } B",
    "A, B \\text{ and } C \\text{ lie on one straight line}"
   ],
   "a": "\\overrightarrow{BC} = 3\\overrightarrow{AB}"
  },
  {
   "q": "$\\mathbf a = \\begin{pmatrix} 5 \\\\ 1 \\end{pmatrix}$ and $\\mathbf b = \\begin{pmatrix} 2 \\\\ -3 \\end{pmatrix}$. Find $\\mathbf a - 2\\mathbf b$ and its magnitude.",
   "steps": [
    "2\\mathbf b = \\begin{pmatrix} 4 \\\\ -6 \\end{pmatrix}",
    "\\mathbf a - 2\\mathbf b = \\begin{pmatrix} 5 - 4 \\\\ 1 - (-6) \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 7 \\end{pmatrix}",
    "\\left|\\begin{pmatrix} 1 \\\\ 7 \\end{pmatrix}\\right| = \\sqrt{1^2 + 7^2} = \\sqrt{50} = 7.07\\ldots"
   ],
   "a": "\\begin{pmatrix} 1 \\\\ 7 \\end{pmatrix},\\ 7.07",
   "say": [
    "Double b: four, minus six.",
    "Subtract the top numbers and the bottom numbers: one, and one minus minus six, which is seven.",
    "The magnitude is the square root of one plus forty nine, root fifty, about seven point nought seven."
   ]
  },
  {
   "q": "$\\overrightarrow{OA} = \\mathbf a$ and $\\overrightarrow{OB} = \\mathbf b$. $M$ lies on $AB$ with $AM : MB = 1 : 2$. Find $\\overrightarrow{OM}$ in terms of $\\mathbf a$ and $\\mathbf b$.",
   "steps": [
    "\\overrightarrow{AB} = \\mathbf b - \\mathbf a",
    "\\overrightarrow{AM} = \\tfrac13(\\mathbf b - \\mathbf a)",
    "\\overrightarrow{OM} = \\mathbf a + \\tfrac13(\\mathbf b - \\mathbf a) = \\tfrac23\\mathbf a + \\tfrac13\\mathbf b"
   ],
   "a": "\\tfrac23\\mathbf a + \\tfrac13\\mathbf b",
   "say": [
    "From A to B is b minus a.",
    "M is one part out of three along, so A M is a third of b minus a.",
    "Go from O to A, then on to M: a plus a third of b minus a, which is two thirds a plus one third b."
   ]
  }
 ]
});
