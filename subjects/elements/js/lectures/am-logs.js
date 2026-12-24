/* Elements lecture: am-logs (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-logs",
 "viz": [
  "plot",
  {
   "f": [
    "2^x",
    "ln(x)/ln(2)",
    "x"
   ],
   "x": [
    -3,
    5
   ],
   "y": [
    -3,
    5
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "hook": "So today, we're going to learn how to get an unknown down from a power. And by the end, you'll be able to use the laws of logarithms, change the base, and solve equations like three to the x equals twenty. Here's a true bit of history. In 1614, a Scottish mathematician called John Napier published the first tables of logarithms. They turned long multiplications into simple additions, and astronomers used them for centuries before calculators existed. Have a look at the board. The power curve and the log curve are mirror images of each other, and that's the key to the whole topic.",
 "ideas": [
  "So what is a logarithm, really? Well, it's just a power. Log base a of b is the power you raise a to, to get b. So log base two of thirty two is five, because two to the five is thirty two. And two facts come for free. Log of one is always zero, since anything to the power zero is one. And log base a of a is one.",
  "Now the three laws. Multiplying inside a log turns into adding logs outside. Dividing inside turns into subtracting. And a power inside comes down to the front as a multiplier. That last one is the one that solves equations. Have a look: these are just the index laws, written in log form.",
  "What if there's a plain number mixed in with the logs? Turn the number into a log of the same base first. Take three plus two lg p minus lg q. Three is lg of a thousand, because ten cubed is a thousand. And two lg p is lg of p squared. Now combine them: it's lg of a thousand p squared, over q. One single logarithm, exactly as the question asked.",
  "Your calculator only has base ten and base e. So how do you find log base four of something? You change the base. Log base a of b is log of b, divided by log of a, in any base you like. So log base four of x is log base two of x, over log base two of four. And log base two of four is two, so it's just log base two of x, over two.",
  "Here's a neat twist. What happens if you swap the base and the number? You get the reciprocal. Log base a of b is one over log base b of a. So one over log base five of e is log base e of five, which is ln five. That's a classic exam question, and it's only one line once you spot it.",
  "So how do you solve an equation with more than one log? Combine them into a single log first. lg x plus lg of x minus three is lg of x times x minus three. Set that equal to one, and undo the log: x times x minus three is ten. That gives x equals five or minus two. But you can't take the log of a negative number, so minus two is rejected.",
  "What if the unknown is stuck in a power? Take logs of both sides. For three to the x equals twenty, take lg of both sides. The power law brings the x down: x lg three equals lg twenty. So x is lg twenty over lg three, which is about two point seven three. Any base works, as long as you use the same one on both sides.",
  "And here's the surprising part. Four to the x minus three lots of two to the x minus four equals zero is secretly a quadratic. Four to the x is two to the x, all squared. So let u be two to the x, and you get u squared minus three u minus four equals zero. That's u minus four, times u plus one. Two to the x equals four gives x equals two, and two to the x can never be minus one, so that one's rejected."
 ],
 "examples": [
  {
   "q": "Write $3 + 2\\operatorname{lg} p - \\operatorname{lg} q$ as a single logarithm to base $10$.",
   "steps": [
    "3 = \\lg 1000",
    "2\\lg p = \\lg p^2",
    "\\lg 1000 + \\lg p^2 - \\lg q"
   ],
   "a": "\\lg\\frac{1000p^2}{q}",
   "say": [
    "First, three is lg of a thousand, because ten cubed is a thousand.",
    "Then the power law: two lg p is lg of p squared.",
    "Adding logs multiplies, and subtracting divides."
   ]
  },
  {
   "q": "Write $\\frac{1}{\\log_5 e}$ as a natural logarithm.",
   "steps": [
    "\\log_5 e = \\frac{\\ln e}{\\ln 5} = \\frac{1}{\\ln 5}",
    "\\frac{1}{\\log_5 e} = \\ln 5"
   ],
   "a": "\\ln 5",
   "say": [
    "First, change log base five of e into natural logs: ln e over ln five, which is one over ln five.",
    "Then take the reciprocal."
   ]
  },
  {
   "q": "Solve $\\operatorname{lg} x + \\operatorname{lg}(x - 3) = 1$.",
   "steps": [
    "\\lg x(x - 3) = 1",
    "x(x - 3) = 10",
    "x^2 - 3x - 10 = 0 \\Rightarrow (x - 5)(x + 2) = 0",
    "x = -2 \\text{ is rejected: } \\lg(-2) \\text{ is undefined}"
   ],
   "a": "x = 5",
   "say": [
    "First, combine the logs: lg of x times x minus three.",
    "Undo the log: ten to the one is ten.",
    "Rearrange and factorise: x is five or minus two.",
    "Finally, lg of a negative number doesn't exist, so reject minus two."
   ]
  },
  {
   "q": "Solve $\\log_2 x + \\log_4 x = 6$.",
   "steps": [
    "\\log_4 x = \\frac{\\log_2 x}{\\log_2 4} = \\frac{\\log_2 x}{2}",
    "\\tfrac32\\log_2 x = 6",
    "\\log_2 x = 4"
   ],
   "a": "x = 16",
   "say": [
    "First, change log base four into base two: it's log base two of x, over two.",
    "So one and a half lots of log base two of x is six.",
    "That makes log base two of x equal to four, so x is two to the four."
   ]
  }
 ]
});
