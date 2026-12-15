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
 "hook": "So today, we're going to describe how one quantity depends on another, using proportion. And by the end, you'll be able to turn a sentence like y is inversely proportional to the square of x into an equation, and use it to predict any value. Think about pizza. Double the diameter, and you don't get twice as much pizza, you get four times as much. That's because the area is proportional to the diameter squared.",
 "ideas": [
  "So what does proportional actually mean? It means one quantity is a constant times a power of the other. We use a symbol that looks like a stretched out alpha, read as is proportional to. Proportional to x squared means y equals k x squared. Inversely proportional to the square root of x means y equals k over the square root of x. Have a look at the two curves on the board: one rises as x grows, and the other falls.",
  "Cubes and cube roots work in exactly the same way. If y is proportional to x cubed, then y equals k x cubed. If y is inversely proportional to the cube root of x, then y equals k over the cube root of x. So the words directly, or just proportional, put the power on top. The word inversely puts it underneath.",
  "How do you find k? Substitute the one pair of values you're given. If y is fifty when x is five, and y is proportional to x squared, then fifty equals k times twenty five, so k is two. Now write out the full equation, y equals two x squared, before you use it. That way, every later answer comes from the same formula.",
  "Here's the neat part. You can often answer without finding k at all. If y is proportional to x squared and x doubles, y is multiplied by two squared, which is four. If y is inversely proportional to x and x doubles, y halves. And if F is inversely proportional to d squared and d triples, F is divided by nine. That's why a lamp looks so much dimmer as you walk away from it."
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
  },
  {
   "q": "$y$ is proportional to the cube root of $x$, and $y = 12$ when $x = 8$. Find $y$ when $x = 125$.",
   "steps": [
    "y = k\\sqrt[3]{x}",
    "12 = k \\times 2,\\ \\ k = 6",
    "y = 6\\sqrt[3]{125} = 6 \\times 5 = 30"
   ],
   "a": "30",
   "say": [
    "Write the proportion as an equation: y equals k times the cube root of x.",
    "The cube root of eight is two, so twelve is two k, and k is six.",
    "The cube root of one hundred and twenty five is five, so y is six times five, thirty."
   ]
  }
 ]
});
