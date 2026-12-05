/* Elements lecture: Similarity (Cambridge IGCSE 0580, E4.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-similar",
 "viz": [
  "tri",
  {
   "p": [
    [
     0,
     0
    ],
    [
     3,
     0
    ],
    [
     1,
     2
    ]
   ],
   "s": [
    "3",
    "",
    ""
   ],
   "copy": 2
  }
 ],
 "iv": {
  "2": [
   "solid",
   {
    "kind": "cylinder"
   }
  ]
 },
 "hook": "Similar shapes are enlargements of each other: the same shape, a different size. Lengths, areas and volumes all scale, but by different amounts, and that is where most mistakes happen.",
 "ideas": [
  "In similar shapes, the angles are equal and every length is multiplied by the same scale factor k. Find k by dividing a length on the big shape by the matching length on the small one.",
  "Area is length times length, so areas scale by k squared. Volume is length times length times length, so volumes scale by k cubed.",
  "Work backwards when you are given areas or volumes. Take the square root of an area ratio, or the cube root of a volume ratio, to get the length factor.",
  "Two triangles are similar when two pairs of angles are equal, because then the third pair must be equal too. Parallel lines often create these equal angles."
 ],
 "examples": [
  {
   "q": "Two similar triangles have corresponding sides $4$ cm and $10$ cm. The smaller has area $12$ cm$^2$. Find the area of the larger.",
   "steps": [
    "k = \\dfrac{10}{4} = 2.5",
    "\\text{area factor } k^2 = 6.25",
    "12 \\times 6.25 = 75 \\text{ cm}^2"
   ],
   "a": "75\\text{ cm}^2"
  },
  {
   "q": "Two similar jugs have volumes $27$ litres and $64$ litres. The smaller is $15$ cm tall. How tall is the larger?",
   "steps": [
    "\\text{volume factor} = \\dfrac{64}{27}",
    "k = \\sqrt[3]{\\dfrac{64}{27}} = \\dfrac43",
    "15 \\times \\dfrac43 = 20 \\text{ cm}"
   ],
   "a": "20\\text{ cm}"
  },
  {
   "q": "In triangle $ABC$, $DE$ is parallel to $BC$, with $D$ on $AB$ and $E$ on $AC$. $AD = 3$, $AB = 9$ and $BC = 12$. Find $DE$.",
   "steps": [
    "\\text{Triangles } ADE \\text{ and } ABC \\text{ have equal angles, so they are similar}",
    "k = \\dfrac{AB}{AD} = 3",
    "DE = \\dfrac{12}{3} = 4"
   ],
   "a": "DE = 4"
  }
 ]
});
