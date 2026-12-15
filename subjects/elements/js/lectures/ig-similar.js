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
 "hook": "So today, we're going to work with similar shapes: the same shape, but a different size. And by the end, you'll be able to find missing lengths, areas and volumes using just one scale factor. Here's a famous story. Around two and a half thousand years ago, the Greek thinker Thales is said to have measured the height of a pyramid in Egypt from its shadow. He compared it with the shadow of a stick, because the two triangles were similar.",
 "ideas": [
  "What makes two shapes similar? They have exactly the same angles, and every length is multiplied by the same scale factor, k. Have a look at the two triangles on the board: same shape, different size. To find k, divide a length on the big shape by the matching length on the small one. Matching is the key word, so line up the sides opposite the equal angles.",
  "Here's where most mistakes happen. If lengths are multiplied by k, areas aren't multiplied by k. Area is length times length, so areas are multiplied by k squared. And volume is length times length times length, so volumes are multiplied by k cubed. Double every length of a box, and it holds eight times as much.",
  "Sometimes you're given areas or volumes, and you need a length. So work backwards. Take the square root of an area ratio, or the cube root of a volume ratio, to get the length scale factor. Two similar solids with volumes twenty seven and sixty four have a length factor of the cube root of sixty four over twenty seven, which is four thirds. Square that, and the area factor is sixteen ninths.",
  "So how do you show that two triangles are similar? You need two pairs of equal angles, and then the third pair must be equal too, because each triangle's angles add up to one eighty. Parallel lines are a common source of equal angles, through corresponding or alternate angles. Give a reason for each pair. Then you can use the scale factor to find any missing side."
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
