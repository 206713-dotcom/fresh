/* Elements lecture: Proportion (Cambridge IGCSE 0580, E2.8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-prop",
 "viz": [
  "plot",
  {
   "f": [
    "0.5x^2",
    "8/x"
   ],
   "x": [
    0,
    6
   ],
   "y": [
    0,
    10
   ],
   "sx": 1,
   "sy": 2
  }
 ],
 "hook": "When one quantity depends on another, the relationship is often a proportion: a constant times a power of the other quantity. Find the constant once, and you can predict any value.",
 "ideas": [
  "Turn the words into an equation with a constant k. Proportional to x squared means y equals k x squared. Inversely proportional to the square root of x means y equals k over the square root of x.",
  "Substitute the one pair of values you are given to find k. Then write the full equation before you use it, so every later answer comes from the same formula.",
  "You can often reason without k. If y is proportional to x squared and x doubles, y is multiplied by two squared, which is four. If y is inversely proportional to x and x doubles, y halves."
 ],
 "examples": [
  {
   "q": "$y$ is proportional to $x^2$, and $y = 50$ when $x = 5$. Find $y$ when $x = 8$.",
   "steps": [
    "y = kx^2 \\Rightarrow 50 = 25k \\Rightarrow k = 2",
    "y = 2 \\times 8^2 = 128"
   ],
   "a": "128"
  },
  {
   "q": "$y$ is inversely proportional to $\\sqrt x$, and $y = 6$ when $x = 9$. Find $y$ when $x = 16$.",
   "steps": [
    "y = \\dfrac{k}{\\sqrt x} \\Rightarrow 6 = \\dfrac k3 \\Rightarrow k = 18",
    "y = \\dfrac{18}{\\sqrt{16}} = \\dfrac{18}{4} = 4.5"
   ],
   "a": "4.5"
  },
  {
   "q": "$F$ is inversely proportional to $d^2$. What happens to $F$ when $d$ is tripled?",
   "steps": [
    "F = \\dfrac{k}{d^2}",
    "(3d)^2 = 9d^2",
    "F \\text{ is divided by } 9"
   ],
   "a": "F \\text{ is divided by } 9"
  }
 ]
});
