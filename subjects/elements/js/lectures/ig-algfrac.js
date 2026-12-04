/* Elements lecture: Algebraic fractions and indices (Cambridge IGCSE 0580, E2.3–E2.4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-algfrac",
 "viz": [
  "plot",
  {
   "f": [
    "(x-3)/x"
   ],
   "x": [
    -6,
    6
   ],
   "y": [
    -6,
    6
   ],
   "sx": 1,
   "sy": 1,
   "vl": [
    0
   ],
   "hl": [
    1
   ]
  }
 ],
 "hook": "Algebraic fractions follow exactly the same rules as number fractions. The only new skill is factorising before you cancel. This lecture also finishes the index laws, with letters and with equations.",
 "ideas": [
  "Factorise the top and the bottom completely, then cancel any factor that appears in both. Only whole factors cancel, never single terms.",
  "To add or subtract, find a common denominator, rewrite each fraction over it, and combine the numerators. Expand and simplify the top, but leave the bottom factorised.",
  "To divide, multiply by the reciprocal of the second fraction, then factorise and cancel as before.",
  "The index laws apply to letters too. Raise every factor inside the bracket to the power, numbers included: two x cubed, all to the power four, is sixteen x to the twelve.",
  "In an index equation, write both sides as powers of the same base. Then the indices must be equal, and you solve an ordinary equation."
 ],
 "examples": [
  {
   "q": "Simplify $\\dfrac{x^2 - 4}{x^2 + 5x + 6}$.",
   "steps": [
    "x^2 - 4 = (x - 2)(x + 2)",
    "x^2 + 5x + 6 = (x + 2)(x + 3)",
    "\\dfrac{(x - 2)(x + 2)}{(x + 2)(x + 3)} = \\dfrac{x - 2}{x + 3}"
   ],
   "a": "\\dfrac{x - 2}{x + 3}"
  },
  {
   "q": "Write $\\dfrac{3}{x - 1} - \\dfrac{2}{x + 2}$ as a single fraction.",
   "steps": [
    "\\text{Common denominator } (x - 1)(x + 2)",
    "\\dfrac{3(x + 2) - 2(x - 1)}{(x - 1)(x + 2)}",
    "= \\dfrac{x + 8}{(x - 1)(x + 2)}"
   ],
   "a": "\\dfrac{x + 8}{(x - 1)(x + 2)}"
  },
  {
   "q": "Solve $9^x = 27$.",
   "steps": [
    "9 = 3^2,\\quad 27 = 3^3",
    "3^{2x} = 3^3 \\Rightarrow 2x = 3",
    "x = \\tfrac32"
   ],
   "a": "x = \\tfrac32"
  }
 ]
});
