/* Elements lecture: Kinematics (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-kin",
 "viz": [
  "plot",
  {
   "f": [
    "sqrt(4+2*x^2)"
   ],
   "x": [
    0,
    4
   ],
   "y": [
    0,
    7
   ],
   "sx": 1,
   "sy": 1,
   "xl": "x",
   "yl": "v",
   "pts": [
    [
     3,
     4.69,
     "v = √22"
    ]
   ]
  }
 ],
 "hook": "So today, we're going to handle motion where the acceleration depends on time, on position, or even on the speed itself. And by the end, you'll be able to choose the right form of acceleration, set up the differential equation, and solve it. Think about a skydiver. The faster she falls, the bigger the air resistance, so her acceleration depends on her speed. Eventually the two forces balance, and she stops speeding up. That's terminal velocity, and it's exactly this kind of problem.",
 "ideas": [
  "Let's start with the easy one. If the acceleration is a function of time, then a equals d v by d t equals f of t. Just integrate with respect to t to get v. Then integrate again to get x.",
  "What if the acceleration depends on position, x? Then d v by d t is no use, because there's no t in sight. Here's the clever trick: a equals v d v by d x. And that's the same as the derivative, with respect to x, of a half v squared. So integrate with respect to x, and you get a half v squared directly.",
  "And if the acceleration depends on the velocity itself? You've got a choice. If the question asks about time, use d v by d t equals f of v. If it asks about distance, use v d v by d x equals f of v. Either way, separate the variables, getting the v's on one side, and integrate.",
  "Sometimes you're given the velocity instead, as a function of x or of t. If v depends on t, then d x by d t equals f of t, so just integrate. If v depends on x, then d x by d t equals f of x, so separate the variables: one over f of x, d x, equals d t. And you can still find the acceleration from v d v by d x.",
  "And every integral brings a constant. Use the initial conditions to find it, like starting from rest at the origin, or moving at twenty metres per second when t is zero. Here's the trap: choose the form of a that matches the variables in the question, or you'll end up with an integral you can't do. So before you start, ask yourself which two variables the question links."
 ],
 "examples": [
  {
   "q": "A particle has acceleration $a = 2x$ m s$^{-2}$, and $v = 2$ m s$^{-1}$ when $x = 0$. Find $v$ when $x = 3$.",
   "steps": [
    "v\\dfrac{dv}{dx} = 2x \\Rightarrow \\tfrac12v^2 = x^2 + c",
    "x = 0,\\ v = 2 \\Rightarrow c = 2",
    "v^2 = 2x^2 + 4 \\Rightarrow v(3) = \\sqrt{22} = 4.69"
   ],
   "a": "4.69\\text{ m s}^{-1}",
   "say": [
    "The acceleration depends on x, so use v d v by d x equals two x. Integrate: a half v squared equals x squared plus c.",
    "When x is zero, v is two, so a half times four is c, and c is two.",
    "So v squared equals two x squared plus four. At x equals three, that's twenty-two, and v is the square root, about four point six nine metres per second."
   ]
  },
  {
   "q": "A particle moving at $20$ m s$^{-1}$ has acceleration $a = -0.1v^2$. Find the time it takes to slow to $10$ m s$^{-1}$.",
   "steps": [
    "\\dfrac{dv}{dt} = -0.1v^2 \\Rightarrow \\int v^{-2}\\,dv = \\int -0.1\\,dt",
    "\\dfrac1v = 0.1t + 0.05",
    "v = 10: \\ 0.1 = 0.1t + 0.05 \\Rightarrow t = 0.5 \\text{ s}"
   ],
   "a": "0.5\\text{ s}",
   "say": [
    "The question asks for a time, so use d v by d t equals minus nought point one v squared, and separate: v to the minus two d v equals minus nought point one d t.",
    "Integrate and use v equals twenty at t equals zero: one over v equals nought point one t plus nought point nought five.",
    "At v equals ten: nought point one equals nought point one t plus nought point nought five, so t is nought point five seconds."
   ]
  },
  {
   "q": "A particle starts from rest at the origin with acceleration $a = 6t^2$. Find its displacement when $t = 2$.",
   "steps": [
    "v = 2t^3 \\text{, since } v = 0 \\text{ at } t = 0",
    "s = \\tfrac12t^4",
    "s(2) = 8 \\text{ m}"
   ],
   "a": "8\\text{ m}",
   "say": [
    "Integrate the acceleration: v equals two t cubed, with no constant because it starts from rest.",
    "Integrate again: x equals a half t to the power four, with no constant because it starts at the origin.",
    "At t equals two, that's a half times sixteen, eight metres."
   ]
  },
  {
   "q": "A particle moves along a line with $v = 2\\sqrt x$ m s$^{-1}$, and $x = 1$ when $t = 0$. Find $x$ in terms of $t$, and show that the acceleration is constant.",
   "steps": [
    "\\dfrac{dx}{dt} = 2x^{\\frac12} \\Rightarrow \\int x^{-\\frac12}\\,dx = \\int 2\\,dt",
    "2\\sqrt x = 2t + c;\\quad t = 0,\\ x = 1 \\Rightarrow c = 2",
    "\\sqrt x = t + 1 \\Rightarrow x = (t + 1)^2",
    "a = v\\dfrac{dv}{dx} = 2\\sqrt x \\cdot \\dfrac{1}{\\sqrt x} = 2 \\text{ m s}^{-2}"
   ],
   "a": "x = (t + 1)^2,\\ a = 2",
   "say": [
    "v is d x by d t, so d x by d t equals two root x. Separate the variables: x to the minus a half d x equals two d t.",
    "Integrate: two root x equals two t plus c. At the start, x is one, so c is two.",
    "Divide by two and square: x equals, t plus one, all squared.",
    "For the acceleration, use v d v by d x: two root x times one over root x, which is just two. So it's constant."
   ]
  }
 ]
});
