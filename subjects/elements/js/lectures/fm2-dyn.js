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
  "3": [
   "shm",
   {
    "kind": "pendulum"
   }
  ]
 },
 "hook": "Forces that vary with position produce some of the most important motions in physics: the pull of gravity far from the Earth, and simple harmonic motion, the steady oscillation of springs and pendulums.",
 "ideas": [
  "With a variable force, Newton’s second law still holds. Write F equals m a with a as v d v by d x when the force depends on position, or d v by d t when it depends on time.",
  "Gravity weakens with distance: the force is proportional to one over x squared, measured from the centre of the Earth. At the surface it equals m g, which fixes the constant as m g R squared.",
  "Simple harmonic motion has x double dot equal to minus omega squared x. Then v squared equals omega squared, a squared minus x squared, the period is two pi over omega, and x is a sine wave in time.",
  "A particle on a spring or an elastic string oscillates about its equilibrium position. Measure x from that equilibrium, not from the fixed end, and the motion is simple harmonic."
 ],
 "examples": [
  {
   "q": "A particle moves with simple harmonic motion of amplitude $0.5$ m and period $\\pi$ s. Find its maximum speed, and its speed when $x = 0.3$ m.",
   "steps": [
    "\\omega = \\tfrac{2\\pi}{\\pi} = 2",
    "v_{\\max} = a\\omega = 1 \\text{ m s}^{-1}",
    "v^2 = 4(0.25 - 0.09) = 0.64 \\Rightarrow v = 0.8 \\text{ m s}^{-1}"
   ],
   "a": "1 \\text{ and } 0.8\\text{ m s}^{-1}"
  },
  {
   "q": "The gravitational force on a particle of mass $m$ at distance $x$ from the centre of the Earth is $\\frac{k}{x^2}$. Show that $k = mgR^2$, where $R$ is the radius of the Earth.",
   "steps": [
    "F = \\dfrac{k}{x^2}",
    "\\text{At the surface } x = R \\text{ and } F = mg \\Rightarrow k = mgR^2",
    "F = \\dfrac{mgR^2}{x^2}"
   ],
   "a": "k = mgR^2"
  },
  {
   "q": "A $2$ kg particle moves along a line under the force $F = -8x$ N. Show that it moves with simple harmonic motion, and find the period.",
   "steps": [
    "2\\ddot x = -8x \\Rightarrow \\ddot x = -4x",
    "\\text{This is SHM with } \\omega = 2",
    "T = \\dfrac{2\\pi}{2} = \\pi \\text{ s}"
   ],
   "a": "\\pi\\text{ s}"
  }
 ]
});
