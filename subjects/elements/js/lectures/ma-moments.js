/* Elements lecture: Moments (Pearson Edexcel 9MA0, Mechanics Year 2 · Ch 4). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-moments",
 "viz": [
  "force",
  {
   "kind": "beam"
  }
 ],
 "hook": "So today, we're going to work out why a force can turn things, not just push them. And by the end, you'll be able to find the reactions on a beam, decide whether a plank will tip, and find the centre of mass of a rod that isn't uniform. Think about a seesaw. A small child can balance a big adult, as long as the child sits further out. Archimedes understood this over two thousand years ago. He's said to have claimed that with a long enough lever and somewhere to stand, he could move the Earth.",
 "ideas": [
  "So what is a moment? It's the turning effect of a force. Multiply the force by the perpendicular distance from the pivot to the force's line of action. Have a look at the beam on the board. Double the distance, and you double the turning effect, even with the same force. That's the seesaw trick.",
  "Moments also have a direction: clockwise or anticlockwise. So add up all the clockwise moments, then all the anticlockwise ones. The resultant moment is the difference, and it turns in the direction of the bigger total. Moments are measured in newton metres.",
  "Now, when is something in equilibrium? Two conditions. The resultant force is zero, so the upward forces balance the downward ones. And the resultant moment about every point is zero. Here's the clever bit: you can take moments about any point you like, so choose the one that makes the maths easiest.",
  "Where does a rod's weight act? For a uniform rod, right at its midpoint. So a four metre uniform rod has its whole weight acting two metres from either end. That's a modelling assumption, and it's why the word uniform matters.",
  "But what if the rod isn't uniform? Then its weight acts at its centre of mass, which could be anywhere along it. If you're asked where, give it a letter, take moments, and solve for it. Thicker at one end means the centre of mass moves towards that end.",
  "When is a plank about to tip? Here's the key fact. On the point of tilting about one support, it lifts off the other, so the reaction at the other support is zero. Set that reaction to zero, take moments about the support it's tipping on, and the answer drops out."
 ],
 "examples": [
  {
   "q": "A uniform rod $AB$ of length $4$ m and weight $60$ N rests on supports at $A$ and at $C$, $1$ m from $B$. Find the reactions.",
   "steps": [
    "\\text{Moments about } A: \\ R_C \\times 3 = 60 \\times 2",
    "R_C = 40 \\text{ N}",
    "R_A = 60 - 40 = 20 \\text{ N}"
   ],
   "a": "R_A = 20\\text{ N},\\ R_C = 40\\text{ N}",
   "say": [
    "Take moments about A, so R A disappears: R C times three equals sixty times two.",
    "So R C is forty newtons.",
    "Then resolve vertically: R A is sixty minus forty, which is twenty newtons."
   ]
  },
  {
   "q": "A $30$ N child now stands at $B$, on the same rod. Does it tilt about $C$?",
   "steps": [
    "\\text{About } C: \\text{ the rod's weight gives } 60 \\times 1 = 60 \\text{ anticlockwise}",
    "\\text{The child gives } 30 \\times 1 = 30 \\text{ clockwise}",
    "3R_A = 60 - 30 \\Rightarrow R_A = 10 > 0 \\text{, so it does not tilt}"
   ],
   "a": "\\text{no}",
   "say": [
    "Take moments about C. The rod's weight, sixty newtons, acts one metre to the left of C, giving sixty newton metres anticlockwise.",
    "The child is one metre to the right of C, giving thirty newton metres clockwise.",
    "So R A, three metres away, makes up the difference: three R A equals thirty, and R A is ten. It's still positive, so the rod doesn't tilt."
   ]
  },
  {
   "q": "A uniform plank of length $6$ m and mass $20$ kg rests on supports $P$ and $Q$, each $1$ m from an end. A $50$ kg man stands $2$ m from the end nearer $P$. Find the reactions.",
   "steps": [
    "\\text{Moments about } P: \\ 4R_Q = 20g \\times 2 + 50g \\times 1",
    "R_Q = 22.5g = 220.5 \\text{ N}",
    "R_P = 70g - 22.5g = 47.5g = 465.5 \\text{ N}"
   ],
   "a": "R_P = 465.5\\text{ N},\\ R_Q = 220.5\\text{ N}",
   "say": [
    "Take moments about P. The plank's weight is two metres from P, and the man is one metre from P, on the same side. So four R Q equals twenty g times two, plus fifty g times one.",
    "That gives R Q equals twenty-two point five g, which is two hundred and twenty point five newtons.",
    "The reactions must add up to seventy g, so R P is forty-seven point five g, which is four hundred and sixty-five point five newtons."
   ]
  },
  {
   "q": "A light rod $AB$ of length $6$ m is horizontal, with $A$ at the left. Forces act vertically: $4$ N down at $2$ m from $A$, $5$ N up at $4$ m from $A$, and $8$ N down at $B$. Find the resultant moment about $A$.",
   "steps": [
    "\\text{Clockwise: } 4 \\times 2 + 8 \\times 6 = 56 \\text{ N m}",
    "\\text{Anticlockwise: } 5 \\times 4 = 20 \\text{ N m}",
    "\\text{Resultant} = 56 - 20 = 36 \\text{ N m clockwise}"
   ],
   "a": "36\\text{ N m clockwise}",
   "say": [
    "The downward forces turn the rod clockwise about A: four times two, plus eight times six, makes fifty-six newton metres.",
    "The upward five newtons turns it anticlockwise: five times four is twenty newton metres.",
    "The clockwise side is bigger, so the resultant is thirty-six newton metres clockwise."
   ]
  },
  {
   "q": "A non-uniform rod $AB$ of length $3$ m and weight $120$ N rests horizontally on supports at $A$ and $B$. The reaction at $A$ is $80$ N. Find the distance of the centre of mass from $A$.",
   "steps": [
    "R_B = 120 - 80 = 40 \\text{ N}",
    "\\text{Moments about } A: \\ 120d = 40 \\times 3",
    "d = 1 \\text{ m}"
   ],
   "a": "1\\text{ m from } A",
   "say": [
    "The reactions add up to the weight, so the reaction at B is forty newtons.",
    "Call the distance of the centre of mass from A, d, and take moments about A: a hundred and twenty d equals forty times three.",
    "So d is one metre. That's closer to A, which makes sense, because A takes more of the weight."
   ]
  }
 ]
});
