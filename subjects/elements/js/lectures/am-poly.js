/* Elements lecture: am-poly (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-poly",
 "viz": [
  "plot",
  {
   "f": [
    "x^3-2*x^2-5*x+6"
   ],
   "x": [
    -3,
    4
   ],
   "y": [
    -10,
    10
   ],
   "sx": 1,
   "sy": 2,
   "pts": [
    [
     1,
     0,
     "1"
    ],
    [
     -2,
     0,
     "−2"
    ],
    [
     3,
     0,
     "3"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to crack open cubic equations. And by the end, you'll be able to find a remainder without doing any division, factorise a cubic completely, and solve it. Here's the surprising part. Dividing a big polynomial by something like x minus two usually means pages of working. But there's a shortcut that does it with one substitution. Have a look at this cubic. It crosses the axis three times, and every crossing is a factor waiting to be found.",
 "ideas": [
  "So how do you find a remainder without dividing? Well, just substitute. When p of x is divided by x minus a, the remainder is p of a. That's the remainder theorem. And if you divide by something like two x minus one, you substitute the value that makes it zero, which is a half. So dividing by a x minus b leaves p of b over a.",
  "Now think about what a remainder of zero means. It means x minus a goes in exactly, so it's a factor. That's the factor theorem: x minus a is a factor exactly when p of a is zero. It works both ways round. And it's the key to finding the factors of a cubic.",
  "So where do you start with a cubic? Try small numbers that divide the constant term. For x cubed minus two x squared minus five x plus six, try one: one minus two minus five plus six is zero. So x minus one is a factor. Divide it out to leave a quadratic, then factorise that. You end up with x minus one, x plus two, and x minus three.",
  "How do you get that quadratic? You've got two good ways. One is algebraic long division, just like dividing numbers. The other is comparing coefficients. Write the cubic as x minus one, times x squared plus b x plus c. The x squared terms give minus one plus b equals minus two, so b is minus one. And the numbers give minus c equals six, so c is minus six.",
  "But what if the quadratic won't factorise? That's fine, and it happens a lot. Take x cubed minus five x squared plus five x minus one. One is a root, and the quadratic factor is x squared minus four x plus one. That doesn't factorise, so use the formula. You get x equals two plus or minus root three, along with x equals one.",
  "Finally, questions often hide two unknowns in the cubic. Two unknowns need two equations. One usually comes from a factor, so p of a equals zero. The other comes from a remainder, so p of b equals r. Then solve the pair simultaneously, and check your answers in both."
 ],
 "examples": [
  {
   "q": "$f(x) = 2x^3 + ax^2 + bx + 6$. $x - 2$ is a factor of $f(x)$, and the remainder when $f(x)$ is divided by $x + 1$ is $6$. Find $a$ and $b$, and factorise $f(x)$ completely.",
   "steps": [
    "f(2) = 16 + 4a + 2b + 6 = 0 \\Rightarrow 2a + b = -11",
    "f(-1) = -2 + a - b + 6 = 6 \\Rightarrow a - b = 2",
    "3a = -9 \\Rightarrow a = -3,\\ b = -5",
    "f(x) = (x - 2)(2x^2 + x - 3)",
    "= (x - 2)(2x + 3)(x - 1)"
   ],
   "a": "a = -3,\\ b = -5,\\ f(x) = (x - 2)(2x + 3)(x - 1)",
   "say": [
    "First, x minus two is a factor, so f of two is zero. That simplifies to two a plus b equals minus eleven.",
    "Then the remainder for x plus one is f of minus one, which gives a minus b equals two.",
    "Add the two equations: three a is minus nine, so a is minus three and b is minus five.",
    "Now divide out x minus two to leave two x squared plus x minus three.",
    "Finally, factorise the quadratic."
   ]
  },
  {
   "q": "Solve $x^3 - 5x^2 + 5x - 1 = 0$, giving any irrational roots in surd form.",
   "steps": [
    "f(1) = 1 - 5 + 5 - 1 = 0",
    "(x - 1)(x^2 - 4x + 1) = 0",
    "x = \\frac{4 \\pm \\sqrt{16 - 4}}{2} = 2 \\pm \\sqrt3"
   ],
   "a": "x = 1,\\ x = 2 + \\sqrt3,\\ x = 2 - \\sqrt3",
   "say": [
    "First, try x equals one: it gives zero, so x minus one is a factor.",
    "Divide it out to leave x squared minus four x plus one.",
    "That doesn't factorise, so use the formula: two plus or minus root three."
   ]
  }
 ]
});
