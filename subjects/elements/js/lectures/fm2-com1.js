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
 "hook": "Every object balances at one point, its centre of mass. For systems of particles and for flat shapes, a weighted average finds it, and it decides how an object hangs when it is suspended.",
 "ideas": [
  "For a system of particles, the centre of mass is the weighted average position: the sum of m x over the sum of m, and the same for y.",
  "Learn the standard results. A uniform triangle balances at its centroid, where the medians meet. A semicircular lamina has its centre of mass four r over three pi from the centre. An arc has it r sine alpha over alpha from the centre.",
  "For a composite shape, treat each part as a particle at its own centre of mass, with mass proportional to its area. A hole counts as a negative mass.",
  "A lamina hanging freely from a point comes to rest with its centre of mass directly below that point. Use trigonometry to find the angle it hangs at."
 ],
 "examples": [
  {
   "q": "Masses of $2$ kg, $3$ kg and $5$ kg are at $(1, 2)$, $(4, 0)$ and $(2, 5)$. Find their centre of mass.",
   "steps": [
    "\\bar x = \\dfrac{2(1) + 3(4) + 5(2)}{10} = 2.4",
    "\\bar y = \\dfrac{2(2) + 3(0) + 5(5)}{10} = 2.9"
   ],
   "a": "(2.4, 2.9)"
  },
  {
   "q": "A uniform square lamina $OABC$ of side $4$ has the square of side $2$ at the corner $B(4, 4)$ removed. Find the centre of mass, with $O$ as the origin.",
   "steps": [
    "\\text{whole: area } 16 \\text{ at } (2, 2);\\quad \\text{removed: area } 4 \\text{ at } (3, 3)",
    "\\bar x = \\dfrac{16(2) - 4(3)}{12} = \\tfrac53",
    "\\text{By symmetry } \\bar y = \\tfrac53"
   ],
   "a": "\\left(\\tfrac53, \\tfrac53\\right)"
  },
  {
   "q": "A uniform semicircular lamina has radius $6$ cm. How far is its centre of mass from the straight edge?",
   "steps": [
    "\\bar y = \\dfrac{4r}{3\\pi} = \\dfrac{24}{3\\pi}",
    "= \\dfrac{8}{\\pi} = 2.55 \\text{ cm}"
   ],
   "a": "2.55\\text{ cm}"
  }
 ]
});
