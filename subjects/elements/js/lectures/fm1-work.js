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
  "4": [
   "force",
   {
    "kind": "particle"
   }
  ]
 },
 "hook": "So today, we're going to solve mechanics problems a whole new way: with energy instead of forces. And by the end, you'll be able to use the work energy principle, find the power of an engine, and work out a car's top speed up a hill. The unit of power is the watt, named after James Watt. In the seventeen eighties, he wanted to sell his steam engines to people who used horses, so he worked out how much a horse could do in a minute, and called it a horsepower.",
 "ideas": [
  "So what does work mean in mechanics? Work done is the force times the distance moved in the direction of the force. If the force acts at an angle, only its component along the motion does any work. So you use F cos theta times the distance. And a force at right angles to the motion does no work at all.",
  "Now two kinds of energy. Kinetic energy is the energy of motion: a half m v squared. Gravitational potential energy is the energy of height: m g h. Both are measured in joules, and one joule is the work done by a force of one newton moving one metre.",
  "Here's the big principle. The work done by forces like friction, resistance or a driving force equals the change in the total mechanical energy. So you don't need to know the acceleration, or how long it took. Just compare the energy at the start and the end, and account for the work in between.",
  "What if nothing's doing any work except gravity? Then nothing is lost, and kinetic plus potential energy stays the same. That's conservation of mechanical energy. Something dropped loses potential energy and gains exactly the same amount of kinetic energy. It's the quickest way to find a speed after a fall.",
  "Power is the rate of doing work, measured in watts. For a vehicle, the power is the driving force times the speed: P equals F v. And here's the surprising part about top speed. At maximum speed there's no acceleration, so the driving force exactly balances the resistance. That's what sets the limit.",
  "And going uphill? The engine's driving force is P over v. It has to beat the resistance and also the component of the weight down the slope, m g sin alpha. Whatever's left over accelerates the car. So P over v, minus the resistance, minus m g sin alpha, equals m a. The resistance might even change with speed, so read the question carefully."
 ],
 "examples": [
  {
   "q": "A $1200$ kg car drives up a slope inclined at $\\arcsin\\frac{1}{20}$ against a resistance of $400$ N, with its engine working at $30$ kW. Find its maximum speed.",
   "steps": [
    "\\text{driving force} = 400 + 1200g \\times \\tfrac1{20} = 988 \\text{ N}",
    "P = Fv \\Rightarrow v = \\dfrac{30\\,000}{988}",
    "= 30.4 \\text{ m s}^{-1}"
   ],
   "a": "30.4\\text{ m s}^{-1}",
   "say": [
    "At top speed there's no acceleration, so the driving force balances the resistance plus the weight's part down the slope: four hundred plus twelve hundred g over twenty, which is nine hundred and eighty-eight newtons.",
    "Power equals force times speed, so v is thirty thousand over nine hundred and eighty-eight.",
    "That's about thirty point four metres per second."
   ]
  },
  {
   "q": "A $2$ kg particle slides $5$ m down a rough slope at $30^\\circ$, with $\\mu = 0.25$, starting from rest. Use energy to find its speed.",
   "steps": [
    "\\text{PE lost} = 2g \\times 5\\sin 30^\\circ = 49 \\text{ J}",
    "\\text{work against friction} = 0.25 \\times 2g\\cos 30^\\circ \\times 5 = 21.2 \\text{ J}",
    "\\tfrac12(2)v^2 = 49 - 21.2 \\Rightarrow v = 5.27 \\text{ m s}^{-1}"
   ],
   "a": "5.27\\text{ m s}^{-1}",
   "say": [
    "It drops five sin thirty, two and a half metres, so it loses two g times two point five, forty-nine joules of potential energy.",
    "Friction is mu R, with R equal to two g cos thirty, acting over five metres: about twenty-one point two joules of work.",
    "What's left becomes kinetic energy: a half times two times v squared equals forty-nine minus twenty-one point two, so v is about five point two seven metres per second."
   ]
  },
  {
   "q": "A force of $20$ N, at $30^\\circ$ above the horizontal, pulls a box $6$ m along a horizontal floor. Find the work done by the force.",
   "steps": [
    "W = F\\cos\\theta \\times d",
    "= 20\\cos 30^\\circ \\times 6 = 104 \\text{ J}"
   ],
   "a": "104\\text{ J}",
   "say": [
    "Only the part of the force along the floor does work: F cos theta, times the distance.",
    "Twenty cos thirty times six is about a hundred and four joules."
   ]
  },
  {
   "q": "A ball is thrown from a point $10$ m above the ground with speed $6$ m s$^{-1}$. Ignoring air resistance, find its speed when it hits the ground.",
   "steps": [
    "\\text{Only gravity does work, so energy is conserved}",
    "\\tfrac12mv^2 = \\tfrac12m(6^2) + mg(10)",
    "v^2 = 36 + 196 = 232 \\Rightarrow v = 15.2 \\text{ m s}^{-1}"
   ],
   "a": "15.2\\text{ m s}^{-1}",
   "say": [
    "With no air resistance, only gravity does work, so mechanical energy is conserved.",
    "Kinetic energy at the bottom equals kinetic energy at the top plus the potential energy lost. The m cancels everywhere.",
    "So v squared is thirty-six plus a hundred and ninety-six, which is two hundred and thirty-two, and v is about fifteen point two metres per second. And notice: we didn't need the direction it was thrown."
   ]
  },
  {
   "q": "A car of mass $1000$ kg has an engine working at $24$ kW. It climbs a slope inclined at $\\alpha$, where $\\sin\\alpha = 0.05$, against a resistance of $600$ N. Find its acceleration when its speed is $20$ m s$^{-1}$.",
   "steps": [
    "\\text{driving force} = \\dfrac{24\\,000}{20} = 1200 \\text{ N}",
    "1200 - 600 - 1000g(0.05) = 1000a",
    "1200 - 600 - 490 = 110 = 1000a \\Rightarrow a = 0.11 \\text{ m s}^{-2}"
   ],
   "a": "0.11\\text{ m s}^{-2}",
   "say": [
    "The driving force is power over speed: twenty-four thousand over twenty, which is twelve hundred newtons.",
    "Up the slope, the driving force minus the resistance minus the weight's component equals m a.",
    "Twelve hundred minus six hundred minus four hundred and ninety leaves a hundred and ten, so a is nought point one one metres per second squared."
   ]
  }
 ]
});
