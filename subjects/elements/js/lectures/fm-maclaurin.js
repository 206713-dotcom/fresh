/* Elements lecture: Series (Pearson Edexcel 9FM0, Core Pure 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-maclaurin",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "x",
    "x-x^3/6",
    "x-x^3/6+x^5/120"
   ],
   "x": [
    -4,
    4
   ],
   "y": [
    -2,
    2
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "rgba(255,214,10,.6)",
    "rgba(255,55,95,.7)",
    "#64d2ff"
   ]
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "1-1/(n+1)",
    "n": 8,
    "l": [
     1,
     2,
     3,
     4,
     5,
     6,
     7,
     8
    ],
    "show": true,
    "max": 1.1,
    "yl": "partial sums approach 1"
   }
  ]
 },
 "hook": "So today, we're going to see how an infinite sum can behave exactly like a familiar function. And by the end, you'll be able to write sine x, or e to the x, as a polynomial that goes on forever. Have a look at this graph. The blue curve is sine x, and each new coloured curve is a polynomial with one more term. Near zero, they hug the sine curve more and more tightly. These series are named after the Scottish mathematician Colin Maclaurin, who used them in 1742. But first, a neat way to make a long sum collapse.",
 "ideas": [
  "So how can a sum collapse? Suppose each term can be written as f of r, minus f of r plus one. Write the first few lines and the last few lines out in full. Have a look: each positive part cancels with a negative part in the next line. Almost everything vanishes, and you're left with the first piece at the top and the last piece at the bottom. That's the method of differences.",
  "Usually the terms don't come split up for you. So use partial fractions first. For example, two over r times r plus two splits into one over r, minus one over r plus two. Now the cancelling happens two lines apart. So two terms survive at the start, and two at the end. Write out enough lines that you can see exactly which ones are left.",
  "Now Maclaurin series. The idea is to build a polynomial that matches a function at zero: the same value, the same gradient, the same second derivative, and so on forever. So find f of nought, f dash of nought, f double dash of nought, and keep going. The coefficient of x to the r is the r th derivative at zero, divided by r factorial. Why the factorial? Because differentiating x to the r, r times, gives r factorial, so we divide it back out.",
  "Exam questions often ask for the general term, the r th one. So look for a pattern in the derivatives. For e to the minus x, the derivatives at zero go minus one, plus one, minus one, and so on. So the general term is minus one to the r, times x to the r, over r factorial. A power of minus one is the standard way to show signs that alternate.",
  "Some series are worth knowing by heart, even though they're in the formula book. e to the x is one plus x plus x squared over two factorial, and so on. l n of one plus x is x minus x squared over two plus x cubed over three, with alternating signs and no factorials. Sine x has only odd powers, and cos x has only even powers. That matches their graphs: sine is an odd function, and cos is even.",
  "But here's the catch: a series isn't always valid. The series for e to the x, sine x and cos x work for every x. But l n of one plus x only works when x is bigger than minus one and at most one. And the binomial series, for one plus x to the n, needs the modulus of x to be less than one, unless n is a positive whole number. Outside those ranges, the terms grow instead of shrinking, and the sum makes no sense.",
  "So what about e to the two x, or e to the x times sine x? Don't differentiate from scratch; that's slow, and easy to get wrong. Substitute into a series you know: for e to the two x, just replace x with two x. For a product, multiply the two series together, keeping only the powers you need. And remember the range changes too: l n of one plus two x needs two x in the valid range."
 ],
 "trap": "The series for l n of one plus x is valid only when x is bigger than minus one and less than or equal to one. Always check the range after you substitute.",
 "examples": [
  {
   "q": "Use the method of differences to find $\\sum_{r=1}^n \\frac{1}{r(r + 1)}$.",
   "steps": [
    "\\dfrac{1}{r(r + 1)} = \\dfrac1r - \\dfrac{1}{r + 1}",
    "\\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\cdots + \\left(\\tfrac1n - \\tfrac{1}{n + 1}\\right)",
    "= 1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}"
   ],
   "a": "\\dfrac{n}{n + 1}"
  },
  {
   "q": "Use the method of differences to find $\\displaystyle\\sum_{r=1}^n \\frac{2}{r(r + 2)}$, as a single fraction.",
   "steps": [
    "\\dfrac{2}{r(r + 2)} = \\dfrac1r - \\dfrac{1}{r + 2}",
    "\\left(1 - \\tfrac13\\right) + \\left(\\tfrac12 - \\tfrac14\\right) + \\left(\\tfrac13 - \\tfrac15\\right) + \\cdots + \\left(\\tfrac1n - \\tfrac{1}{n + 2}\\right)",
    "= 1 + \\tfrac12 - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2}",
    "= \\dfrac{n(3n + 5)}{2(n + 1)(n + 2)}"
   ],
   "a": "\\dfrac{n(3n + 5)}{2(n + 1)(n + 2)}",
   "say": [
    "Split it with partial fractions: one over r, minus one over r plus two.",
    "Write out the lines. The minus a third cancels with the plus a third two lines down, and so on.",
    "So one and a half survive at the start, and two fractions survive at the end.",
    "Put it over a common denominator and simplify."
   ]
  },
  {
   "q": "Find the Maclaurin series of $\\cos x$ up to the term in $x^4$, and write down its general term.",
   "steps": [
    "f(0) = 1,\\ f'(0) = 0,\\ f''(0) = -1,\\ f'''(0) = 0,\\ f^{(4)}(0) = 1",
    "\\cos x = 1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots",
    "\\text{general term } \\dfrac{(-1)^rx^{2r}}{(2r)!}"
   ],
   "a": "1 - \\tfrac{x^2}{2} + \\tfrac{x^4}{24},\\ \\dfrac{(-1)^rx^{2r}}{(2r)!}",
   "say": [
    "The derivatives at zero cycle round: one, nought, minus one, nought, one.",
    "So only even powers appear, with alternating signs.",
    "The general term is minus one to the r, x to the two r, over two r factorial."
   ]
  },
  {
   "q": "Find the series for $\\ln(1 + 2x)$ up to the term in $x^3$, and state the values of $x$ for which it is valid.",
   "steps": [
    "\\ln(1 + u) = u - \\tfrac{u^2}{2} + \\tfrac{u^3}{3},\\quad u = 2x",
    "= 2x - 2x^2 + \\tfrac83x^3",
    "-1 < 2x \\le 1 \\Rightarrow -\\tfrac12 < x \\le \\tfrac12"
   ],
   "a": "2x - 2x^2 + \\tfrac83x^3,\\ -\\tfrac12 < x \\le \\tfrac12",
   "say": [
    "Use the series for l n of one plus u, with u equal to two x.",
    "Simplify each term.",
    "The series needs two x between minus one and one, so x is between minus a half and a half, including a half."
   ]
  },
  {
   "q": "Find the series for $e^x\\sin x$ up to the term in $x^3$.",
   "steps": [
    "\\left(1 + x + \\tfrac{x^2}{2}\\right)\\left(x - \\tfrac{x^3}{6}\\right)",
    "= x + x^2 + \\tfrac{x^3}{2} - \\tfrac{x^3}{6} + \\cdots",
    "= x + x^2 + \\tfrac13x^3"
   ],
   "a": "x + x^2 + \\tfrac13x^3"
  },
  {
   "q": "Find the Maclaurin series of $e^{2x}$ up to the term in $x^3$.",
   "steps": [
    "e^u = 1 + u + \\tfrac{u^2}{2} + \\tfrac{u^3}{6} \\text{ with } u = 2x",
    "= 1 + 2x + 2x^2 + \\tfrac43x^3"
   ],
   "a": "1 + 2x + 2x^2 + \\tfrac43x^3"
  }
 ]
});
