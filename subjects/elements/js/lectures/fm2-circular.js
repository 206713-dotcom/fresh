/* Elements lecture: Circular motion (Pearson Edexcel 9FM0, Further Mechanics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm2-circular",
 "viz": [
  "orbit",
  {}
 ],
 "iv": {
  "2": [
   "force",
   {
    "kind": "hang"
   }
  ]
 },
 "hook": "So today, we're going to work out what keeps something moving in a circle, from a car on a roundabout to a rollercoaster going upside down. And by the end, you'll be able to handle horizontal circles, conical pendulums and banked tracks, and find whether a particle makes it all the way round a vertical circle. Here's the puzzle to keep in mind. At the top of a loop the loop, the riders are upside down. So why don't they fall out? It's all about speed.",
 "ideas": [
  "First, how fast is it turning? Angular speed, omega, is measured in radians per second. One full revolution is two pi radians. So to turn revolutions per minute into radians per second, multiply by two pi and divide by sixty.",
  "Now here's the surprising part. Even at a steady speed, something going round a circle is accelerating, because its direction keeps changing. The acceleration points towards the centre, and it's r omega squared, or v squared over r. And v and omega are linked by v equals r omega.",
  "So how do you solve a horizontal circle? Resolve in two directions. Vertically, there's no acceleration, so the forces balance. Horizontally, towards the centre, the resultant force equals m r omega squared. But remember: that central force isn't an extra force. It's the resultant of the forces you've already drawn.",
  "The conical pendulum is a classic. A particle on a string swings round in a horizontal circle, with the string tracing out a cone. Vertically, T cos theta equals m g. Towards the centre, T sin theta equals m r omega squared, and the radius is l sin theta. Put those together and a lovely result drops out: T equals m l omega squared.",
  "Why are roads and cycle tracks banked? Have a look at the slope. On a banked track, the normal reaction tilts inwards, so part of it pushes the car towards the centre. With no friction, tan theta equals v squared over r g, and that's the one speed where the car needs no friction at all. Go faster, and friction acts down the slope. Go slower, and it acts up the slope.",
  "Now vertical circles. The speed changes as the particle goes up and down, so use conservation of energy to find the speed at any point. Then at that point, write the resultant force towards the centre equals m v squared over r. Energy for the speed, then F equals m a for the force.",
  "But in a vertical circle, the acceleration isn't only towards the centre. The weight has a component along the path, so the particle speeds up on the way down and slows on the way up. That's the tangential acceleration. So there's a radial part, v squared over r, and a tangential part, from the weight.",
  "When does a particle on a string leave the circle? When the tension drops to zero. At that moment, the string goes slack, and the particle flies off as a projectile. So set T equals zero at that point, and solve.",
  "So does it make it all the way round? It depends what's holding it. A particle on a string, like a rollercoaster car on the inside of a loop, needs the tension or reaction to be at least zero at the top. That's why it has to be going fast enough. But a bead on a wire, or a particle on a rod, can't fall off, so it only needs to reach the top with some speed left over."
 ],
 "examples": [
  {
   "q": "A car of mass $1000$ kg drives round a horizontal circle of radius $50$ m at $15$ m s$^{-1}$. Find the friction force needed.",
   "steps": [
    "F = \\dfrac{mv^2}{r}",
    "= \\dfrac{1000 \\times 15^2}{50} = 4500 \\text{ N}"
   ],
   "a": "4500\\text{ N}",
   "say": [
    "On a flat road, friction alone has to provide the force towards the centre, m v squared over r.",
    "That's a thousand times fifteen squared, over fifty, which is four thousand five hundred newtons."
   ]
  },
  {
   "q": "A particle on a string of length $0.8$ m moves in a vertical circle. Find the least speed at the top for the string to stay taut.",
   "steps": [
    "\\text{At the top: } T + mg = \\dfrac{mv^2}{0.8}",
    "T \\ge 0 \\Rightarrow v^2 \\ge 0.8g = 7.84",
    "v \\ge 2.8 \\text{ m s}^{-1}"
   ],
   "a": "2.8\\text{ m s}^{-1}",
   "say": [
    "At the top, both the tension and the weight point down, towards the centre: T plus m g equals m v squared over nought point eight.",
    "For the string to stay taut, T has to be at least zero, so v squared is at least nought point eight g, which is seven point eight four.",
    "So the least speed at the top is two point eight metres per second."
   ]
  },
  {
   "q": "A particle moves in a circle of radius $2$ m at $3$ rad s$^{-1}$. Find its speed and its acceleration.",
   "steps": [
    "v = r\\omega = 2 \\times 3 = 6 \\text{ m s}^{-1}",
    "a = r\\omega^2 = 2 \\times 9 = 18 \\text{ m s}^{-2} \\text{ towards the centre}"
   ],
   "a": "6\\text{ m s}^{-1},\\ 18\\text{ m s}^{-2}",
   "say": [
    "The speed is r omega: two times three, six metres per second.",
    "The acceleration is r omega squared: two times nine, eighteen metres per second squared, towards the centre."
   ]
  },
  {
   "q": "A wheel turns at $45$ revolutions per minute. Find its angular speed in rad s$^{-1}$.",
   "steps": [
    "45 \\text{ rev min}^{-1} = 45 \\times 2\\pi \\text{ rad per } 60 \\text{ s}",
    "\\omega = \\dfrac{90\\pi}{60} = 1.5\\pi",
    "= 4.71 \\text{ rad s}^{-1}"
   ],
   "a": "4.71\\text{ rad s}^{-1}",
   "say": [
    "Each revolution is two pi radians, so forty-five revolutions is ninety pi radians, every sixty seconds.",
    "Divide by sixty: one point five pi.",
    "That's about four point seven one radians per second."
   ]
  },
  {
   "q": "A particle of mass $0.2$ kg on a light string of length $0.5$ m moves as a conical pendulum with $\\omega = 5$ rad s$^{-1}$. Find the tension and the angle between the string and the vertical.",
   "steps": [
    "T\\sin\\theta = m(l\\sin\\theta)\\omega^2 \\Rightarrow T = ml\\omega^2",
    "T = 0.2 \\times 0.5 \\times 25 = 2.5 \\text{ N}",
    "T\\cos\\theta = mg:\\ \\cos\\theta = \\dfrac{1.96}{2.5} \\Rightarrow \\theta = 38.4^\\circ"
   ],
   "a": "2.5\\text{ N},\\ 38.4^\\circ",
   "say": [
    "Towards the centre, T sin theta equals m times l sin theta times omega squared. The sin thetas cancel, so T equals m l omega squared.",
    "That's nought point two times nought point five times twenty-five, which is two point five newtons.",
    "Vertically, T cos theta equals m g, so cos theta is one point nine six over two point five, and theta is about thirty-eight point four degrees."
   ]
  },
  {
   "q": "A track of radius $80$ m is banked at $15^\\circ$. Find the speed at which a car has no tendency to slip.",
   "steps": [
    "R\\cos 15^\\circ = mg,\\quad R\\sin 15^\\circ = \\dfrac{mv^2}{80}",
    "\\tan 15^\\circ = \\dfrac{v^2}{80g}",
    "v^2 = 784\\tan 15^\\circ = 210.1 \\Rightarrow v = 14.5 \\text{ m s}^{-1}"
   ],
   "a": "14.5\\text{ m s}^{-1}",
   "say": [
    "With no friction, the normal reaction does both jobs: R cos fifteen holds up the weight, and R sin fifteen gives the force towards the centre.",
    "Divide one equation by the other: tan fifteen equals v squared over eighty g.",
    "So v squared is seven hundred and eighty-four tan fifteen, about two hundred and ten, and v is about fourteen point five metres per second."
   ]
  },
  {
   "q": "A bead is threaded on a smooth circular wire of radius $0.5$ m in a vertical plane. Find the least speed it needs at the bottom to travel all the way round.",
   "steps": [
    "\\text{A bead cannot leave the wire, so it only needs } v > 0 \\text{ at the top}",
    "\\tfrac12mu^2 = \\tfrac12mv^2 + mg(2 \\times 0.5)",
    "v > 0 \\Rightarrow u^2 > 2g = 19.6 \\Rightarrow u > 4.43 \\text{ m s}^{-1}"
   ],
   "a": "u > 4.43\\text{ m s}^{-1}",
   "say": [
    "A bead can't fall off the wire, so it just needs to still be moving at the top.",
    "Energy: kinetic energy at the bottom equals kinetic energy at the top, plus the potential energy for rising one metre.",
    "For v to be more than zero, u squared must be more than two g, nineteen point six, so u must be more than about four point four three metres per second."
   ]
  }
 ]
});
