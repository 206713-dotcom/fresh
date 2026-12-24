/* Elements lecture: am-linearise (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-linearise",
 "viz": [
  "plot",
  {
   "f": [
    "3*x+0.5"
   ],
   "x": [
    0,
    1
   ],
   "y": [
    0,
    4
   ],
   "sx": 0.2,
   "sy": 1,
   "xl": "lg x",
   "yl": "lg y",
   "pts": [
    [
     0.2,
     1.1,
     ""
    ],
    [
     0.6,
     2.3,
     ""
    ]
   ]
  }
 ],
 "hook": "So today, we're going to bend curves into straight lines. And by the end, you'll be able to take data that follows a power or an exponential rule, turn it into a straight line, and read the hidden constants straight off the graph. Here's why scientists love this. A curve is hard to judge by eye, but a straight line is easy. Is it straight or not? What's its gradient? Have a look at the board: these points come from a curve, but plotted the right way, they sit on a line.",
 "ideas": [
  "So what's the big idea? Well, every straight line is Y equals m X plus c. The trick is choosing what to call X and what to call Y. They don't have to be x and y themselves. They might be lg x, or x squared, or e to the y. Once it's in that form, the gradient and the intercept give you the unknown constants.",
  "Let's start with y equals a x to the n. Take lg of both sides. The product becomes a sum, and the power comes down: lg y equals n lg x plus lg a. So plot lg y up the side and lg x along the bottom. The gradient is n, and the intercept is lg a.",
  "What about y equals A times b to the x? The unknown is in a power again, so take lg of both sides. You get lg y equals x lg b plus lg A. This time, plot lg y against plain x. The gradient is lg b, and the intercept is lg A. Notice the difference: for a power law you log both variables, for an exponential only y.",
  "And if the base is e? Take natural logs instead. y equals A e to the k x becomes ln y equals k x plus ln A. So plot ln y against x. The gradient is k itself, which is lovely, and the intercept is ln A.",
  "So how do you get numbers off the graph? Pick two points that sit on the line, well apart. Work out the gradient from them. Then put one point and the gradient into Y equals m X plus c to find c. And here's the classic trap. If the intercept is lg a, then a isn't the intercept, it's ten to the power of it.",
  "Now the other direction, which surprises a lot of students. Sometimes you're told what was plotted, and asked for the equation. If y squared against x cubed gives a straight line, then y squared equals A x cubed plus B, where A is the gradient and B the intercept. Exactly the same for e to the two y against x squared, or y cubed against ln x. Just write Y equals gradient times X plus intercept, using whatever was on the axes.",
  "What if the question asks you to draw the graph yourself? Make a table of the new variables first, X and Y, usually to two or three decimal places. Plot them carefully. Then draw one ruled line of best fit through them. And when you take readings, read them from your line, not from the table, because the line evens out the errors."
 ],
 "examples": [
  {
   "q": "The graph of $e^{2y}$ against $x^2$ is a straight line through $(1, 5)$ and $(3, 11)$. Find $e^{2y}$ in terms of $x$, and find $y$ when $x = 2$, correct to 3 significant figures.",
   "steps": [
    "A = \\frac{11 - 5}{3 - 1} = 3",
    "5 = 3(1) + B \\Rightarrow B = 2",
    "e^{2y} = 3x^2 + 2",
    "x = 2:\\ e^{2y} = 14 \\Rightarrow y = \\tfrac12\\ln 14"
   ],
   "a": "e^{2y} = 3x^2 + 2;\\ y = 1.32",
   "say": [
    "First, the gradient is six over two, which is three.",
    "Then use the point one, five to find the intercept: B is two.",
    "So e to the two y equals three x squared plus two.",
    "When x is two, e to the two y is fourteen, so y is a half ln fourteen."
   ]
  }
 ]
});
