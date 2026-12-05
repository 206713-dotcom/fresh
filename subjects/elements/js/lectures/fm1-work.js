/* Elements lecture: Work, energy and power (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-work",
 "viz": [
  "force",
  {
   "kind": "incline",
   "a": 25
  }
 ],
 "iv": {
  "3": [
   "force",
   {
    "kind": "particle"
   }
  ]
 },
 "hook": "Energy gives a second way into mechanics, often much quicker than forces. Work transfers energy, kinetic and potential energy store it, and power measures how fast the transfer happens.",
 "ideas": [
  "The work done by a constant force is the force times the distance moved in the direction of the force. A force at an angle only does work with its component along the motion.",
  "Kinetic energy is a half m v squared. Gravitational potential energy is m g h, measured from any level you choose, as long as you stick to it.",
  "The work–energy principle: the work done by forces such as friction, resistance or a driving force equals the change in kinetic plus potential energy.",
  "Power is the rate of doing work, and for a moving vehicle it is the driving force times the speed. At maximum speed there is no acceleration, so the driving force exactly balances the resistances."
 ],
 "examples": [
  {
   "q": "A $1200$ kg car drives up a slope inclined at $\\arcsin\\frac{1}{20}$ against a resistance of $400$ N, with its engine working at $30$ kW. Find its maximum speed.",
   "steps": [
    "\\text{driving force} = 400 + 1200g \\times \\tfrac1{20} = 988 \\text{ N}",
    "P = Fv \\Rightarrow v = \\dfrac{30\\,000}{988}",
    "= 30.4 \\text{ m s}^{-1}"
   ],
   "a": "30.4\\text{ m s}^{-1}"
  },
  {
   "q": "A $2$ kg particle slides $5$ m down a rough slope at $30^\\circ$, with $\\mu = 0.25$, starting from rest. Use energy to find its speed.",
   "steps": [
    "\\text{PE lost} = 2g \\times 5\\sin 30^\\circ = 49 \\text{ J}",
    "\\text{work against friction} = 0.25 \\times 2g\\cos 30^\\circ \\times 5 = 21.2 \\text{ J}",
    "\\tfrac12(2)v^2 = 49 - 21.2 \\Rightarrow v = 5.27 \\text{ m s}^{-1}"
   ],
   "a": "5.27\\text{ m s}^{-1}"
  },
  {
   "q": "A force of $20$ N, at $30^\\circ$ above the horizontal, pulls a box $6$ m along a horizontal floor. Find the work done by the force.",
   "steps": [
    "W = F\\cos\\theta \\times d",
    "= 20\\cos 30^\\circ \\times 6 = 104 \\text{ J}"
   ],
   "a": "104\\text{ J}"
  }
 ]
});
