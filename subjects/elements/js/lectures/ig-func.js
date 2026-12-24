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
 "hook": "So today, we're going to treat functions as machines: put a number in, and get exactly one number out. And by the end, you'll be able to chain functions together, and build the inverse machine that runs one backwards. Think about a vending machine. Press button B three and you always get the same snack, never two different ones. That rule, one input and exactly one output, is what makes something a function.",
 "ideas": [
  "So what is a function? It's a rule that takes an input and gives exactly one output, like a machine. We write f of x for the output. If f of x is two x plus three, then f of four means put four in wherever you see x. That's two times four, plus three, which is eleven. Use brackets when you substitute, so negative inputs don't catch you out.",
  "Which numbers can go in, and which can come out? The inputs allowed make up the domain, and the outputs you get make up the range. Take h of x equals two x squared plus three. Two x squared can never be negative, so the smallest output is three. That means the range is h of x greater than or equal to three. A mapping diagram shows the same idea, with an arrow from each input to its output.",
  "Now let's chain two functions together. F g of x means do g first, then f. Work from the inside out: put x into g, then put the result into f. If g of x is x squared and f of x is two x plus three, then f g of x is two x squared plus three. But here's the surprising part. G f of x is two x plus three, all squared, which is completely different, so the order really matters.",
  "How do you run a function backwards? That's the inverse, f inverse of x. Write y equals f of x, swap x and y, then rearrange to make y the subject. For f of x equals two x plus three, swapping gives x equals two y plus three. So y is x minus three, all over two. And that's f inverse of x.",
  "An inverse undoes the function. So if you apply f and then f inverse, you land straight back on x. Have a look at the graphs on the board. A function and its inverse are reflections of each other in the line y equals x. And be careful with the notation, because f inverse of x is not one over f of x."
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
  },
  {
   "q": "$f(x) = x^2 - 4$ for all values of $x$. State the range of $f$.",
   "steps": [
    "x^2 \\ge 0 \\text{ for every } x",
    "x^2 - 4 \\ge -4"
   ],
   "a": "f(x) \\ge -4",
   "say": [
    "A square is never negative, so x squared is at least zero.",
    "Take four away, and every output is at least minus four."
   ]
  },
  {
   "q": "$f(x) = \\dfrac{3}{x + 2}$ and $g(x) = 2x - 1$. Find $gf(x)$, giving your answer as a single fraction.",
   "steps": [
    "gf(x) = g\\!\\left(\\dfrac{3}{x + 2}\\right) = \\dfrac{6}{x + 2} - 1",
    "= \\dfrac{6 - (x + 2)}{x + 2}",
    "= \\dfrac{4 - x}{x + 2}"
   ],
   "a": "\\dfrac{4 - x}{x + 2}",
   "say": [
    "G f means f first, so put three over x plus two into g: double it and take away one.",
    "Write the one as x plus two over x plus two, and combine over one denominator.",
    "Six take away x take away two is four minus x."
   ]
  }
 ]
});
