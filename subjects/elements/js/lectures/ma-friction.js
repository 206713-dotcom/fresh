/* Elements lecture: Forces and friction (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-friction",
 "viz": [
  "force",
  {
   "kind": "incline",
   "a": 30
  }
 ],
 "hook": "So today, we're going to deal with forces that pull at an angle, slopes, and the force that stops things sliding: friction. And by the end, you'll be able to resolve any force, work out whether a block will slide, and find its acceleration on a rough slope. Over five hundred years ago, Leonardo da Vinci filled his notebooks with sketches of blocks being dragged across tables. He noticed something surprising: the friction didn't depend on how much of the block was touching the table.",
 "ideas": [
  "So how do you deal with a force at an angle? Split it into two parts at right angles. A force F at angle theta to the horizontal has a horizontal part F cos theta and a vertical part F sin theta. Have a look at the triangle: the cos goes with the side next to the angle.",
  "What if several forces act at once? Resolve each one, then add up all the horizontal parts to get X, and all the vertical parts to get Y. The resultant has magnitude the square root of X squared plus Y squared, and direction the inverse tan of Y over X. It's Pythagoras and trigonometry again.",
  "Now slopes. Have a look at the block on the plane. Its weight acts straight down, so we split it along the slope and into the slope. The part down the slope is m g sin alpha, and the part into the slope is m g cos alpha. If you're not sure which is which, imagine the slope going flat: sin alpha goes to zero, and nothing pulls it down the slope. That feels right.",
  "So how big is friction? It's at most mu R, where R is the normal reaction. While the block stays still, friction is only as big as it needs to be. But when the block is moving, or just about to move, friction takes its maximum value: F equals mu R. That's called limiting friction.",
  "What is mu? It's the coefficient of friction, and it depends on the two surfaces in contact. Rubber on concrete has a big mu, and ice on ice has a tiny one. It's never negative. And when a question says smooth, that means mu is zero, so there's no friction at all.",
  "Which way does friction act? Always against the motion. And if the block isn't moving yet, against the way it would move. So a block about to slide down a slope has friction acting up the slope.",
  "Here's the order that works every time. Resolve perpendicular to the plane first, and find R. Then work out mu R. Then resolve along the plane and use F equals m a. And watch out: R isn't always m g. On a slope, or with a force pulling at an angle, you have to resolve to find it."
 ],
 "examples": [
  {
   "q": "A $4$ kg block rests on rough horizontal ground with $\\mu = 0.3$. Find the horizontal force needed to make it move.",
   "steps": [
    "R = 4g = 39.2 \\text{ N}",
    "F_{\\max} = \\mu R = 0.3 \\times 39.2 = 11.76 \\text{ N}",
    "\\text{A force greater than } 11.8 \\text{ N is needed}"
   ],
   "a": "11.8\\text{ N}",
   "say": [
    "On flat ground, R balances the weight: four g, which is thirty-nine point two newtons.",
    "The most friction can give is mu R: nought point three times thirty-nine point two, which is eleven point seven six newtons.",
    "So it takes a force of more than about eleven point eight newtons to make it move."
   ]
  },
  {
   "q": "A $2$ kg block slides down a rough plane inclined at $30^\\circ$, with $\\mu = 0.2$. Find its acceleration.",
   "steps": [
    "R = 2g\\cos 30^\\circ = 16.97 \\text{ N}",
    "2g\\sin 30^\\circ - 0.2R = 2a \\Rightarrow 9.8 - 3.39 = 2a",
    "a = 3.20 \\text{ m s}^{-2}"
   ],
   "a": "3.20\\text{ m s}^{-2}",
   "say": [
    "Resolve into the slope first: R equals two g cos thirty, about sixteen point nine seven newtons.",
    "Down the slope, the weight's component minus the friction equals m a: nine point eight minus three point three nine equals two a.",
    "So a is three point two nought metres per second squared."
   ]
  },
  {
   "q": "A $5$ kg box is pulled along rough horizontal ground by a rope at $30^\\circ$ above the horizontal, with tension $20$ N. Find the normal reaction.",
   "steps": [
    "\\text{Vertically: } R + 20\\sin 30^\\circ = 5g",
    "R = 49 - 10 = 39 \\text{ N}"
   ],
   "a": "39\\text{ N}",
   "say": [
    "Resolve vertically. The rope's tension has an upward part, twenty sin thirty, which helps hold the box up. So R plus twenty sin thirty equals five g.",
    "R is forty-nine minus ten, which is thirty-nine newtons. Less than the weight, because the rope's pulling up a little."
   ]
  },
  {
   "q": "Two forces act on a particle: $10$ N in the direction of $\\mathbf i$, and $6$ N at $60^\\circ$ to $\\mathbf i$ (anticlockwise). Find the magnitude and direction of the resultant.",
   "steps": [
    "X = 10 + 6\\cos 60^\\circ = 13",
    "Y = 6\\sin 60^\\circ = 3\\sqrt3 = 5.196",
    "|\\mathbf R| = \\sqrt{13^2 + 27} = \\sqrt{196} = 14 \\text{ N}",
    "\\theta = \\tan^{-1}\\dfrac{5.196}{13} = 21.8^\\circ \\text{ to } \\mathbf i"
   ],
   "a": "14\\text{ N at } 21.8^\\circ \\text{ to } \\mathbf i",
   "say": [
    "Resolve along i: ten, plus six cos sixty, which is three, makes thirteen.",
    "Resolve along j: only the six newton force has a part, six sin sixty, which is three root three, about five point one nine six.",
    "Pythagoras: thirteen squared is a hundred and sixty-nine, plus twenty-seven, makes a hundred and ninety-six, and the square root is exactly fourteen newtons.",
    "The direction is the inverse tan of five point one nine six over thirteen, which is twenty-one point eight degrees to i."
   ]
  }
 ]
});
