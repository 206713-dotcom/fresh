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
  "1": [
   "shm",
   {
    "kind": "spring",
    "damp": true
   }
  ],
  "3": [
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
 "hook": "Springs, pendulums, circuits and predator–prey populations are all modelled by differential equations. This lecture builds the models for simple harmonic motion, damping and coupled systems.",
 "ideas": [
  "Simple harmonic motion has acceleration proportional to displacement and directed back towards the centre: x double dot equals minus omega squared x. The solution is a combination of cos omega t and sine omega t, with period two pi over omega.",
  "Add a damping term, k x dot. The auxiliary equation decides what happens: two real roots is heavy damping, a repeated root is critical damping, and complex roots give light damping, an oscillation that dies away.",
  "With a forcing term on the right, the particular integral describes the long-term motion, because the complementary function decays away.",
  "Two linked first-order equations, a coupled system, can be turned into one second-order equation: differentiate one equation and substitute from the other."
 ],
 "examples": [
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
