/* Elements lecture: Functions (Cambridge IGCSE 0580, E2.13). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-func",
 "viz": [
  "plot",
  {
   "f": [
    "2x+3",
    "(x-3)/2",
    "x"
   ],
   "x": [
    -5,
    6
   ],
   "y": [
    -4,
    7
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.5)"
   ]
  }
 ],
 "hook": "A function is a machine: put a number in, get exactly one number out. This lecture feeds numbers through functions, chains functions together, and builds the machine that runs one backwards.",
 "ideas": [
  "f of four means replace every x in the formula with four. Brackets help: write f of four as two times four, plus three.",
  "f g of x means do g first, then f. Work from the inside outwards: put x into g, then put the result into f. The order matters, because f g and g f are usually different.",
  "To find an inverse, write y equals f of x, swap x and y, and rearrange to make y the subject. The result is f inverse of x.",
  "An inverse undoes the function, so applying f and then f inverse brings you back to x. On a graph, a function and its inverse are reflections of each other in the line y equals x."
 ],
 "examples": [
  {
   "q": "$f(x) = 3x - 2$ and $g(x) = x^2 + 1$. Find $fg(2)$ and $gf(2)$.",
   "steps": [
    "g(2) = 5,\\quad fg(2) = f(5) = 13",
    "f(2) = 4,\\quad gf(2) = g(4) = 17"
   ],
   "a": "fg(2) = 13,\\ gf(2) = 17"
  },
  {
   "q": "Find $f^{-1}(x)$ for $f(x) = \\dfrac{2x + 1}{3}$.",
   "steps": [
    "y = \\dfrac{2x + 1}{3}",
    "\\text{Swap: } x = \\dfrac{2y + 1}{3}",
    "3x = 2y + 1 \\Rightarrow y = \\dfrac{3x - 1}{2}"
   ],
   "a": "f^{-1}(x) = \\dfrac{3x - 1}{2}"
  },
  {
   "q": "$f(x) = 2x + 3$. Solve $f(x) = f^{-1}(x)$.",
   "steps": [
    "f^{-1}(x) = \\dfrac{x - 3}{2}",
    "2x + 3 = \\dfrac{x - 3}{2} \\Rightarrow 4x + 6 = x - 3",
    "3x = -9 \\Rightarrow x = -3"
   ],
   "a": "x = -3"
  }
 ]
});
