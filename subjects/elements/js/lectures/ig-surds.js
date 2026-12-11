/* Elements lecture: Surds (Cambridge IGCSE 0580, E1.18). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-surds",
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
     6,
     6
    ]
   ],
   "s": [
    "6",
    "6",
    "6√2"
   ],
   "right": 1
  }
 ],
 "hook": "A surd is a root that does not come out exactly, like the square root of two. Exact answers keep the surd rather than a long decimal, and this lecture shows how to simplify surds and clear them from the bottom of a fraction.",
 "ideas": [
  "Look for the largest square number that divides the number under the root. The square root of seventy two is the square root of thirty six times the square root of two, which is six root two.",
  "Surds behave like algebra. Three root two plus five root two is eight root two, just as three x plus five x is eight x. But root two plus root three cannot be combined.",
  "To rationalise a denominator, multiply the top and the bottom by the surd on the bottom. Root three times root three is three, so the root disappears from the denominator.",
  "If the bottom is three plus root two, multiply top and bottom by three minus root two. The difference of two squares removes the root: nine minus two is seven."
 ],
 "examples": [
  {
   "q": "Simplify $\\sqrt{72} + \\sqrt{50}$.",
   "steps": [
    "\\sqrt{72} = \\sqrt{36}\\sqrt2 = 6\\sqrt2",
    "\\sqrt{50} = \\sqrt{25}\\sqrt2 = 5\\sqrt2",
    "6\\sqrt2 + 5\\sqrt2 = 11\\sqrt2"
   ],
   "a": "11\\sqrt2"
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{10}{\\sqrt5}$.",
   "steps": [
    "\\dfrac{10}{\\sqrt5} \\times \\dfrac{\\sqrt5}{\\sqrt5} = \\dfrac{10\\sqrt5}{5}",
    "= 2\\sqrt5"
   ],
   "a": "2\\sqrt5"
  },
  {
   "q": "Rationalise the denominator of $\\dfrac{4}{3 - \\sqrt5}$.",
   "steps": [
    "\\text{Multiply top and bottom by } 3 + \\sqrt5",
    "\\dfrac{4(3 + \\sqrt5)}{9 - 5} = \\dfrac{4(3 + \\sqrt5)}{4}",
    "= 3 + \\sqrt5"
   ],
   "a": "3 + \\sqrt5"
  }
 ]
});
