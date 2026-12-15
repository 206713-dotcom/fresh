/* Elements lecture: Dynamics (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-dyn",
 "viz": [
  "shm",
  {
   "kind": "spring"
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "1/x^2"
    ],
    "x": [
     0.8,
     5
    ],
    "y": [
     0,
     1.4
    ],
    "sx": 1,
    "sy": 0.25,
    "xl": "x",
    "yl": "F",
    "pts": [
     [
      1,
      1,
      "surface: F = mg"
     ]
    ]
   }
  ],
  "5": [
   "shm",
   {
    "kind": "pendulum"
   }
  ]
 },
 "hook": "So today, we're going to deal with forces that change as an object moves: gravity far from the Earth, and the steady back and forth of simple harmonic motion. And by the end, you'll be able to prove that a motion is simple harmonic, and use it to find speeds, periods and positions for springs and elastic strings. In 1656, Christiaan Huygens built the first pendulum clock. It was far more accurate than anything before it, because each swing takes the same time. That steady rhythm is simple harmonic motion.",
 "ideas": [
  "So what changes when the force isn't constant? Newton's second law still holds: F equals m a. But now a can't be found from suvat. If the force depends on position, write a as v d v by d x. If it depends on time, write it as d v by d t. Then it's a differential equation, just like in kinematics.",
  "Gravity is a great example. The force from the Earth gets weaker with distance: it's proportional to one over x squared, where x is measured from the centre of the Earth. Have a look at the graph: it drops off fast. And at the surface, x is R and the force is m g. That fixes the constant: k equals m g R squared.",
  "Now simple harmonic motion. It's motion where the acceleration is always towards a centre, and proportional to the distance from it: x double dot equals minus omega squared x. From that come the standard results. v squared equals omega squared, times a squared minus x squared. The period is two pi over omega. And the position is a sine wave in time.",
  "So how do you prove something moves with SHM? First, find the equilibrium position, where the forces balance. Then measure x from there. Write F equals m a for a general position x. If everything simplifies to x double dot equals minus omega squared x, you've proved it. And you can read off omega straight away.",
  "Which formula for x? If it starts at the centre, x equals a sin omega t. If it starts at rest at one end, x equals a cos omega t. The greatest speed, a omega, happens as it passes through the centre. And the greatest acceleration, a omega squared, happens at the ends, where it's momentarily still. That feels backwards at first, but it's where the force is biggest.",
  "What about a particle on a spring, or an elastic string? It oscillates about its equilibrium position, not about the natural length. Here's the trap: measure x from the equilibrium, where the tension balances the weight, not from the fixed end. Do that, and the motion is simple harmonic.",
  "But here's a twist with strings. A string can only pull. So if the particle rises above the point where the string is at its natural length, the string goes slack. From then on, there's no tension, so it's not SHM any more. It moves freely under gravity, and you use suvat until the string goes taut again.",
  "And energy works here too. With no resistance, kinetic energy, gravitational potential energy and elastic potential energy together stay constant. So to find the speed at any point, compare the energy there with the energy at a point you already know. It's often quicker than the SHM formulae."
 ],
 "examples": [
  {
   "q": "A particle moves with simple harmonic motion of amplitude $0.5$ m and period $\\pi$ s. Find its maximum speed, and its speed when $x = 0.3$ m.",
   "steps": [
    "\\omega = \\tfrac{2\\pi}{\\pi} = 2",
    "v_{\\max} = a\\omega = 1 \\text{ m s}^{-1}",
    "v^2 = 4(0.25 - 0.09) = 0.64 \\Rightarrow v = 0.8 \\text{ m s}^{-1}"
   ],
   "a": "1 \\text{ and } 0.8\\text{ m s}^{-1}",
   "say": [
    "The period is pi, and the period is two pi over omega, so omega is two.",
    "The greatest speed is a omega: nought point five times two, one metre per second.",
    "At x equals nought point three, v squared is four times, nought point two five minus nought point nought nine, which is nought point six four. So v is nought point eight metres per second."
   ]
  },
  {
   "q": "The gravitational force on a particle of mass $m$ at distance $x$ from the centre of the Earth is $\\frac{k}{x^2}$. Show that $k = mgR^2$, where $R$ is the radius of the Earth.",
   "steps": [
    "F = \\dfrac{k}{x^2}",
    "\\text{At the surface } x = R \\text{ and } F = mg \\Rightarrow k = mgR^2",
    "F = \\dfrac{mgR^2}{x^2}"
   ],
   "a": "k = mgR^2",
   "say": [
    "Start with the inverse square law: F equals k over x squared.",
    "At the surface, x is R and the force is the weight, m g. So m g equals k over R squared, and k is m g R squared.",
    "So the force at any distance is m g R squared over x squared."
   ]
  },
  {
   "q": "A $2$ kg particle moves along a line under the force $F = -8x$ N. Show that it moves with simple harmonic motion, and find the period.",
   "steps": [
    "2\\ddot x = -8x \\Rightarrow \\ddot x = -4x",
    "\\text{This is SHM with } \\omega = 2",
    "T = \\dfrac{2\\pi}{2} = \\pi \\text{ s}"
   ],
   "a": "\\pi\\text{ s}",
   "say": [
    "F equals m a: two x double dot equals minus eight x, so x double dot equals minus four x.",
    "That's exactly the SHM equation, with omega squared equal to four, so omega is two.",
    "The period is two pi over omega, which is pi seconds."
   ]
  },
  {
   "q": "A particle of mass $0.5$ kg hangs on a light spring of natural length $0.4$ m and modulus $19.6$ N. It is pulled down and released. Show that it moves with SHM about its equilibrium position, and find the period.",
   "steps": [
    "\\text{Equilibrium: } \\dfrac{19.6e}{0.4} = 0.5g \\Rightarrow e = 0.1 \\text{ m}",
    "\\text{At } x \\text{ below equilibrium: } 0.5\\ddot x = 0.5g - \\dfrac{19.6(0.1 + x)}{0.4}",
    "0.5\\ddot x = 4.9 - 4.9 - 49x \\Rightarrow \\ddot x = -98x",
    "\\text{SHM with } \\omega = \\sqrt{98},\\quad T = \\dfrac{2\\pi}{\\sqrt{98}} = 0.635 \\text{ s}"
   ],
   "a": "0.635\\text{ s}",
   "say": [
    "First the equilibrium: the tension balances the weight, so nineteen point six e over nought point four equals four point nine, and e is nought point one metres.",
    "Now measure x below that point. Downwards, F equals m a: the weight minus the tension, with extension nought point one plus x.",
    "The four point nines cancel, leaving nought point five x double dot equals minus forty-nine x, so x double dot equals minus ninety-eight x.",
    "That's SHM, with omega equal to root ninety-eight, so the period is two pi over root ninety-eight, about nought point six three five seconds."
   ]
  },
  {
   "q": "A particle moves with SHM of amplitude $0.2$ m and $\\omega = 3$ rad s$^{-1}$, starting from rest at one end. Find its displacement from the centre after $0.5$ s, and its greatest acceleration.",
   "steps": [
    "\\text{Starts at an end: } x = 0.2\\cos 3t",
    "x(0.5) = 0.2\\cos 1.5 = 0.0141 \\text{ m}",
    "a_{\\max} = a\\omega^2 = 0.2 \\times 9 = 1.8 \\text{ m s}^{-2}"
   ],
   "a": "0.0141\\text{ m},\\ 1.8\\text{ m s}^{-2}",
   "say": [
    "It starts at rest at an end, so use cos: x equals nought point two cos three t.",
    "At t equals nought point five, in radians, that's nought point two cos one point five, about nought point nought one four one metres. It's nearly back at the centre.",
    "The greatest acceleration is a omega squared: nought point two times nine, one point eight metres per second squared."
   ]
  }
 ]
});
