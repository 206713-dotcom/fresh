/* Elements lecture: Modelling with differential equations (Pearson Edexcel 9FM0, Core Pure 2 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-demodel",
 "viz": [
  "shm",
  {
   "kind": "spring"
  }
 ],
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "50-50*e^(-x/50)"
    ],
    "x": [
     0,
     200
    ],
    "y": [
     0,
     60
    ],
    "sx": 50,
    "sy": 10
   }
  ],
  "3": [
   "shm",
   {
    "kind": "spring",
    "damp": true
   }
  ],
  "5": [
   "plot",
   {
    "x": [
     -3,
     3
    ],
    "y": [
     -3,
     3
    ],
    "sx": 1,
    "sy": 1,
    "field": "-x/(y+0.0001)"
   }
  ]
 },
 "hook": "So today, we're going to use differential equations to model things that move and change: springs, car suspensions, and even populations of foxes and rabbits. And by the end, you'll be able to say whether a spring will bounce, or settle down smoothly, from one quick calculation. Have a look at this spring. Pull it down and let go, and it bobs up and down. Add a damper, like the shock absorber in a car, and the bouncing dies away. The equation behind it is one you can already solve.",
 "ideas": [
  "Let's start with first order models. The skill here is turning words into an equation. A rate of change is a derivative, so the rate at which salt builds up in a tank is the rate it flows in, minus the rate it flows out. In kinematics, a resistance proportional to speed gives a term like minus k v. Solve the equation, with an integrating factor or by separating the variables. Then interpret the answer, and say where the model might break down.",
  "Now simple harmonic motion. The acceleration is proportional to the displacement, and always points back towards the centre. So x double dot equals minus omega squared x. The auxiliary equation is m squared plus omega squared equals zero, with roots plus or minus omega i. So x is A cos omega t plus B sine omega t, and the period is two pi over omega.",
  "So what does that solution actually tell you? The particle swings back and forth about x equals zero, forever. The amplitude, the furthest it gets from the centre, is the square root of A squared plus B squared. It moves fastest as it passes through the centre, and it's momentarily at rest at each end. And here's a surprising fact: the period doesn't depend on how far you pull it. Big swings and small swings take the same time.",
  "Now add damping, a resistance proportional to the velocity. The equation becomes x double dot plus k x dot plus omega squared x equals zero. So what happens? It depends on the discriminant of the auxiliary equation, k squared minus four omega squared. If it's positive, that's heavy damping: no oscillation, it just creeps back. If it's zero, that's critical damping: the fastest return without overshooting. And if it's negative, that's light damping: it oscillates, but the swings die away.",
  "What if something keeps pushing the system, like a motor or the wind? That's a forcing term on the right-hand side. Solve it as before: complementary function plus particular integral. Here's the key idea. With damping, the complementary function dies away over time. So in the long run, only the particular integral is left, and the system moves in step with the force.",
  "Sometimes two quantities affect each other, like the numbers of foxes and rabbits. That gives two linked first order equations, a coupled system. So how do we solve it? Differentiate the first equation, then use the second to replace the derivative of y. Then use the first equation again to replace y itself. You're left with a second order equation in x alone, which you already know how to solve.",
  "Real models often have extra terms, like a steady supply of food, which appear as f of t and g of t. The method doesn't change: get a second order equation in x, with a right-hand side this time. Once you have x, don't solve for y from scratch. Rearrange the first equation to give y in terms of x and x dot, and substitute. Then use the starting values to find the constants, and check the answers make sense, like populations staying positive."
 ],
 "trap": "Decide the type of damping from the discriminant of the auxiliary equation: positive is heavy, zero is critical, and negative is light.",
 "examples": [
  {
   "q": "A tank holds 100 litres of pure water. Salt solution containing 0.5 kg of salt per litre flows in at 2 litres per minute, and the mixed solution flows out at 2 litres per minute. Find the mass of salt, $x$ kg, after $t$ minutes.",
   "steps": [
    "\\dfrac{dx}{dt} = 2 \\times 0.5 - 2 \\times \\dfrac{x}{100} = 1 - \\dfrac{x}{50}",
    "\\dfrac{dx}{dt} + \\dfrac{x}{50} = 1: \\ \\text{integrating factor } e^{t/50}",
    "xe^{t/50} = 50e^{t/50} + C \\Rightarrow x = 50 + Ce^{-t/50}",
    "x = 0 \\text{ when } t = 0 \\Rightarrow C = -50: \\ x = 50\\left(1 - e^{-t/50}\\right)"
   ],
   "a": "x = 50\\left(1 - e^{-t/50}\\right)",
   "say": [
    "Salt comes in at one kilogram a minute. It leaves at two litres a minute, and each litre holds x over a hundred kilograms.",
    "Rearrange into standard form. The integrating factor is e to the t over fifty.",
    "Integrate and divide through.",
    "The tank starts with no salt, so C is minus fifty. In the long run the mass levels off at fifty kilograms."
   ]
  },
  {
   "q": "A particle moves with $\\ddot x = -9x$, starting from rest at $x = 2$. Find $x$ in terms of $t$, and the period.",
   "steps": [
    "x = A\\cos 3t + B\\sin 3t",
    "x(0) = 2 \\Rightarrow A = 2;\\quad \\dot x(0) = 0 \\Rightarrow B = 0",
    "x = 2\\cos 3t,\\quad \\text{period } \\tfrac{2\\pi}{3}"
   ],
   "a": "x = 2\\cos 3t,\\ \\tfrac{2\\pi}3"
  },
  {
   "q": "A particle moves with $\\ddot x + 2\\dot x + x = 0$, starting from rest at $x = 1$. Find $x$ in terms of $t$ and describe the damping.",
   "steps": [
    "m^2 + 2m + 1 = 0 \\Rightarrow m = -1 \\text{ (repeated)}: \\ x = (A + Bt)e^{-t}",
    "x(0) = 1 \\Rightarrow A = 1",
    "\\dot x = Be^{-t} - (A + Bt)e^{-t},\\quad \\dot x(0) = 0 \\Rightarrow B = 1",
    "x = (1 + t)e^{-t}, \\text{ critical damping}"
   ],
   "a": "x = (1 + t)e^{-t}",
   "say": [
    "The auxiliary equation has a repeated root, minus one, so this is critical damping.",
    "At t equals nought, x is one, so A is one.",
    "Differentiate. It starts from rest, so B minus A is zero, and B is one.",
    "So x is one plus t, times e to the minus t. It returns to the centre without overshooting."
   ]
  },
  {
   "q": "For $\\ddot x + 4\\dot x + 5x = 10\\sin t$, find the particular integral and describe the motion for large $t$.",
   "steps": [
    "m^2 + 4m + 5 = 0 \\Rightarrow m = -2 \\pm i: \\ \\text{CF } e^{-2t}(A\\cos t + B\\sin t)",
    "\\text{Try } x = \\lambda\\cos t + \\mu\\sin t: \\ (4\\lambda + 4\\mu)\\cos t + (4\\mu - 4\\lambda)\\sin t = 10\\sin t",
    "\\lambda = -\\tfrac54,\\quad \\mu = \\tfrac54",
    "\\text{As } t \\to \\infty,\\ e^{-2t} \\to 0: \\ x \\approx \\tfrac54(\\sin t - \\cos t)"
   ],
   "a": "x \\approx \\tfrac54(\\sin t - \\cos t)",
   "say": [
    "The complementary function has e to the minus two t in front, so it dies away.",
    "Try lambda cos t plus mu sine t, and collect terms.",
    "Compare coefficients: lambda is minus five quarters and mu is five quarters.",
    "So in the long run, the particle oscillates in step with the force, with period two pi."
   ]
  },
  {
   "q": "For the system $\\dot x = 2x + y$, $\\dot y = -x$, with $x = 1$ and $y = 0$ when $t = 0$, find $x$ and $y$ in terms of $t$.",
   "steps": [
    "\\ddot x - 2\\dot x + x = 0 \\Rightarrow x = (A + Bt)e^t",
    "x(0) = 1 \\Rightarrow A = 1;\\quad \\dot x(0) = 2(1) + 0 = 2 \\Rightarrow A + B = 2 \\Rightarrow B = 1",
    "x = (1 + t)e^t",
    "y = \\dot x - 2x = (2 + t)e^t - 2(1 + t)e^t = -te^t"
   ],
   "a": "x = (1 + t)e^t,\\ y = -te^t",
   "say": [
    "Eliminate y to get a second order equation in x. It has a repeated root, one.",
    "Use the starting values. The first equation tells you x dot at the start is two.",
    "So x is one plus t, times e to the t.",
    "Now get y from the first equation, without solving again: y is minus t e to the t."
   ]
  },
  {
   "q": "Classify the damping in $\\ddot x + 4\\dot x + 13x = 0$.",
   "steps": [
    "m^2 + 4m + 13 = 0",
    "b^2 - 4ac = 16 - 52 < 0",
    "\\text{Complex roots, so light damping: oscillations that decay}"
   ],
   "a": "\\text{light damping}"
  },
  {
   "q": "For the system $\\dot x = 2x + y$, $\\dot y = -x$, find a second-order differential equation in $x$.",
   "steps": [
    "\\ddot x = 2\\dot x + \\dot y = 2\\dot x - x",
    "\\ddot x - 2\\dot x + x = 0"
   ],
   "a": "\\ddot x - 2\\dot x + x = 0"
  }
 ]
});
