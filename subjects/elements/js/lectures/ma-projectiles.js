/* Elements lecture: Projectiles (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-projectiles",
 "viz": [
  "proj",
  {
   "u": 20,
   "a": 50
  }
 ],
 "hook": "So today, we're going to predict the path of anything thrown, kicked or fired through the air. And by the end, you'll be able to find how long it's in the air, how high it goes and how far it lands, and derive the formulae yourself. In 1638, Galileo published his discovery that a thrown object follows a parabola. His big idea was to treat the sideways motion and the up and down motion completely separately. That's exactly what we're going to do.",
 "ideas": [
  "Let's start simple: something thrown horizontally, like a stone off a cliff. Its vertical velocity starts at zero, so it falls just like a dropped stone. The time to fall a height h comes from h equals a half g t squared. And in that time, it travels u t sideways. Here's the surprising part: a dropped stone and a thrown one hit the ground at the same moment.",
  "Now at any angle. Split the starting velocity into parts. Horizontally, it's u cos alpha, and with no air resistance nothing changes it, so it stays constant. Vertically, it starts at u sin alpha, and has an acceleration of g downwards. So the horizontal motion is just distance equals speed times time, and the vertical motion is suvat.",
  "On level ground there are three results worth knowing. The time of flight is two u sin alpha over g. The greatest height is u squared sin squared alpha, over two g. And the range is u squared sin two alpha, over g. But you'll often be asked to derive them, rather than just quote them.",
  "So where do they come from? For the time of flight, set the vertical displacement to zero and solve for t. For the greatest height, set the vertical velocity to zero and use v squared equals u squared plus two a s. For the range, multiply the horizontal velocity by the time of flight. And since sin two alpha is biggest at ninety degrees, the range is greatest when alpha is forty-five degrees.",
  "What shape is the path? Write x equals u cos alpha t, and solve that for t. Then put it into the vertical equation. You get y equals x tan alpha, minus g x squared over two u squared cos squared alpha. That's a quadratic in x, so the path is a parabola, just as Galileo said.",
  "What happens at the very top? The vertical velocity is zero, for just an instant. But the horizontal velocity hasn't changed at all. So the speed at the top isn't zero: it's u cos alpha. And remember, time is what links the two directions, so you'll usually find it from the vertical motion first."
 ],
 "examples": [
  {
   "q": "A ball is kicked at $20$ m s$^{-1}$ at $30^\\circ$ above level ground. Find the time of flight and the range.",
   "steps": [
    "u_x = 20\\cos 30^\\circ = 17.32,\\quad u_y = 20\\sin 30^\\circ = 10",
    "y = 0: \\ 10t - 4.9t^2 = 0 \\Rightarrow t = 2.04 \\text{ s}",
    "\\text{range} = 17.32 \\times 2.04 = 35.3 \\text{ m}"
   ],
   "a": "2.04\\text{ s},\\ 35.3\\text{ m}",
   "say": [
    "Split the velocity: horizontally twenty cos thirty, about seventeen point three two, and vertically twenty sin thirty, which is ten.",
    "It lands when the height is zero again: ten t minus four point nine t squared equals zero, so t is about two point nought four seconds.",
    "The range is the horizontal speed times the time: seventeen point three two times two point nought four, about thirty-five point three metres."
   ]
  },
  {
   "q": "For the same kick, find the greatest height.",
   "steps": [
    "v_y = 0: \\ 0 = 10^2 - 2(9.8)h",
    "h = \\dfrac{100}{19.6} = 5.10 \\text{ m}"
   ],
   "a": "5.10\\text{ m}",
   "say": [
    "At the top, the vertical velocity is zero, so zero equals ten squared minus two times nine point eight times h.",
    "So h is a hundred over nineteen point six, which is about five point one nought metres."
   ]
  },
  {
   "q": "A stone is thrown horizontally at $15$ m s$^{-1}$ from the top of a cliff $40$ m high. How far from the foot of the cliff does it land?",
   "steps": [
    "40 = \\tfrac12(9.8)t^2 \\Rightarrow t = 2.857 \\text{ s}",
    "x = 15 \\times 2.857 = 42.9 \\text{ m}"
   ],
   "a": "42.9\\text{ m}",
   "say": [
    "It's thrown horizontally, so it falls forty metres from rest: forty equals a half times nine point eight times t squared, giving t about two point eight five seven seconds.",
    "In that time it goes fifteen times two point eight five seven sideways, which is about forty-two point nine metres."
   ]
  },
  {
   "q": "A particle is projected from level ground with speed $u$ at angle $\\alpha$ above the horizontal. Show that its range is $\\dfrac{u^2\\sin 2\\alpha}{g}$.",
   "steps": [
    "y = 0:\\ (u\\sin\\alpha)t - \\tfrac12gt^2 = 0 \\Rightarrow t = \\dfrac{2u\\sin\\alpha}{g}",
    "\\text{range} = (u\\cos\\alpha) \\times \\dfrac{2u\\sin\\alpha}{g} = \\dfrac{2u^2\\sin\\alpha\\cos\\alpha}{g}",
    "= \\dfrac{u^2\\sin 2\\alpha}{g}"
   ],
   "a": "\\dfrac{u^2\\sin 2\\alpha}{g}",
   "say": [
    "It lands when the vertical displacement is zero. Take out t, and the time of flight is two u sin alpha over g.",
    "The range is the horizontal velocity, u cos alpha, times that time: two u squared sin alpha cos alpha, over g.",
    "And two sin alpha cos alpha is sin two alpha, so the range is u squared sin two alpha over g."
   ]
  },
  {
   "q": "Show that the path of the particle is $y = x\\tan\\alpha - \\dfrac{gx^2}{2u^2\\cos^2\\alpha}$.",
   "steps": [
    "x = (u\\cos\\alpha)t \\Rightarrow t = \\dfrac{x}{u\\cos\\alpha}",
    "y = (u\\sin\\alpha)t - \\tfrac12gt^2",
    "y = u\\sin\\alpha \\cdot \\dfrac{x}{u\\cos\\alpha} - \\tfrac12g\\dfrac{x^2}{u^2\\cos^2\\alpha} = x\\tan\\alpha - \\dfrac{gx^2}{2u^2\\cos^2\\alpha}"
   ],
   "a": "y = x\\tan\\alpha - \\dfrac{gx^2}{2u^2\\cos^2\\alpha}",
   "say": [
    "From the horizontal motion, t equals x over u cos alpha.",
    "The vertical motion is y equals u sin alpha t, minus a half g t squared.",
    "Swap t for x over u cos alpha. Sin over cos is tan, so y equals x tan alpha, minus g x squared over two u squared cos squared alpha."
   ]
  }
 ]
});
