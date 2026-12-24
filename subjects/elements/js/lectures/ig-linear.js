/* Elements lecture: Linear and simultaneous equations (Cambridge IGCSE 0580, E2.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-linear",
 "viz": [
  "plot",
  {
   "f": [
    "2x-1",
    "5-x"
   ],
   "x": [
    -1,
    5
   ],
   "y": [
    -2,
    7
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     2,
     3,
     "(2, 3)"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to solve equations: linear ones, ones with fractions, and pairs of equations at once. And by the end, you'll be able to rearrange any formula and find where a straight line meets a curve. Here's a bit of history. The word algebra comes from the title of a book written in Baghdad around the year eight hundred and twenty, by the mathematician al-Khwarizmi. That word meant restoring, moving a term to the other side of an equation. And that's exactly the balancing we'll do today.",
 "ideas": [
  "Before you can solve an equation, sometimes you have to build it. Choose a letter for the unknown, and turn each phrase into algebra. Two consecutive even numbers are two n and two n plus two, so their product is two n, times two n plus two. If a question has two unknowns, like the price of a pen and the price of a ruler, each fact gives you one equation. Two facts, two equations, and you solve them simultaneously.",
  "An equation is a balance: whatever you do to one side, you do to the other. Undo the operations in reverse order. For five minus two x equals three times x plus seven, expand the bracket first, then collect the x terms on one side. If there are fractions, multiply every term by the common denominator straight away, and the fractions disappear. But every term means every term, on both sides.",
  "What if x is on the bottom of a fraction? The same idea works: multiply every term by each denominator. For x over two x plus one equals four, multiply both sides by two x plus one. That gives x equals four times two x plus one, so x equals eight x plus four. Then minus seven x equals four, and x is minus four sevenths. With two fractions, you multiply by both denominators, and you'll often end up with a quadratic to solve.",
  "Changing the subject is solving an equation, but with letters. For v squared equals u squared plus two a s, take u squared from both sides, then divide by two a. So s equals v squared minus u squared, all over two a. If the new subject appears twice, gather those terms on one side and factorise it out. Then divide by the bracket.",
  "Now, what if the subject is squared, or under a root? Get that part on its own first, then undo it. For T equals two pi times the square root of l over g, divide by two pi, then square both sides to remove the root. That gives T squared over four pi squared equals l over g. Multiply by g, and l equals g T squared over four pi squared. To undo a square, take a square root, and remember it could be plus or minus.",
  "For two linear equations, make the coefficients of one letter match, then add or subtract to eliminate it. Same signs, subtract. Different signs, add. Solve for the other letter, then substitute back to find the first. Have a look at the graph: the solution is the point where the two lines cross. That's why there's exactly one answer, as long as the lines aren't parallel.",
  "When one equation is a quadratic, elimination won't work. Instead, substitute the linear one into it. Take y equals x plus one, and x squared plus y squared equals thirteen. Replace y with x plus one, and you get a quadratic in x with two solutions, two and minus three. Each one gives its own partner value of y, so there are two pairs of answers. That makes sense, because a line can cross a circle twice."
 ],
 "examples": [
  {
   "q": "Solve $\\dfrac{x + 2}{3} - \\dfrac{x - 1}{4} = 2$.",
   "steps": [
    "\\text{Multiply every term by } 12",
    "4(x + 2) - 3(x - 1) = 24",
    "x + 11 = 24",
    "x = 13"
   ],
   "a": "x = 13"
  },
  {
   "q": "Make $x$ the subject of $ax + b = cx + d$.",
   "steps": [
    "ax - cx = d - b",
    "x(a - c) = d - b",
    "x = \\dfrac{d - b}{a - c}"
   ],
   "a": "x = \\dfrac{d - b}{a - c}"
  },
  {
   "q": "Solve the simultaneous equations $y = x + 1$ and $x^2 + y^2 = 13$.",
   "steps": [
    "x^2 + (x + 1)^2 = 13",
    "2x^2 + 2x - 12 = 0 \\Rightarrow x^2 + x - 6 = 0",
    "(x + 3)(x - 2) = 0 \\Rightarrow x = -3 \\text{ or } x = 2",
    "y = -2 \\text{ or } y = 3"
   ],
   "a": "(-3, -2) \\text{ and } (2, 3)"
  },
  {
   "q": "The sum of two numbers is $23$ and their difference is $7$. Form and solve two equations to find the numbers.",
   "steps": [
    "x + y = 23,\\ \\ x - y = 7",
    "\\text{add: } 2x = 30,\\ \\ x = 15",
    "15 + y = 23,\\ \\ y = 8"
   ],
   "a": "15 \\text{ and } 8",
   "say": [
    "Call the numbers x and y: x plus y is twenty three, and x minus y is seven.",
    "The y terms have different signs, so add the equations: two x is thirty, so x is fifteen.",
    "Substitute back: fifteen plus y is twenty three, so y is eight."
   ]
  },
  {
   "q": "Solve $\\dfrac{2}{x + 2} + \\dfrac{3}{2x - 1} = 1$.",
   "steps": [
    "2(2x - 1) + 3(x + 2) = (x + 2)(2x - 1)",
    "7x + 4 = 2x^2 + 3x - 2",
    "2x^2 - 4x - 6 = 0 \\Rightarrow x^2 - 2x - 3 = 0",
    "(x - 3)(x + 1) = 0"
   ],
   "a": "x = 3 \\text{ or } x = -1",
   "say": [
    "Multiply every term by both denominators, x plus two and two x minus one.",
    "The left side simplifies to seven x plus four, and the right side expands to two x squared plus three x minus two.",
    "Bring everything to one side and divide by two.",
    "Factorise, so x is three or minus one."
   ]
  },
  {
   "q": "Make $r$ the subject of $V = \\frac13\\pi r^2 h$.",
   "steps": [
    "3V = \\pi r^2 h",
    "r^2 = \\dfrac{3V}{\\pi h}",
    "r = \\sqrt{\\dfrac{3V}{\\pi h}}"
   ],
   "a": "r = \\sqrt{\\dfrac{3V}{\\pi h}}",
   "say": [
    "Multiply both sides by three to clear the fraction.",
    "Divide both sides by pi h, so r squared is on its own.",
    "Take the square root of both sides. A radius is positive, so we take the positive root."
   ]
  }
 ]
});
