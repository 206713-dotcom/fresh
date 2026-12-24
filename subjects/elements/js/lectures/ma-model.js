/* Elements lecture: Modelling in mechanics (Pearson Edexcel 9MA0, Mechanics Year 1 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-model",
 "viz": [
  "force",
  {
   "kind": "particle"
  }
 ],
 "iv": {
  "2": [
   "table",
   {
    "h": [
     "quantity",
     "unit"
    ],
    "r": [
     [
      "length",
      "m"
     ],
     [
      "mass",
      "kg"
     ],
     [
      "time",
      "s"
     ],
     [
      "force",
      "N = kg m s⁻²"
     ]
    ],
    "side": true
   }
  ],
  "4": [
   "vec",
   {
    "v": [
     [
      3,
      2,
      "velocity"
     ],
     [
      0,
      -3,
      "weight"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to learn how to turn a messy real situation into maths we can actually solve. And by the end, you'll know the words every mechanics question uses, like particle, light and smooth, and exactly what each one lets you ignore. Here's the idea. A football is spinning, squashing, pushing through air. That's far too complicated. So we pretend it's a single dot with mass. It sounds like cheating, but it's how Isaac Newton described the motion of the planets in 1687, by treating them as points.",
 "ideas": [
  "So how does modelling work? We make some simplifying assumptions, and build a mathematical model. Then we solve it, and compare the answer with what really happens. If it's not good enough, we go back, change an assumption, and try again. That loop is the heart of mechanics.",
  "Now the words that tell you what to ignore. A particle has all its mass at a single point, so we ignore its size and its spin. Light means it has no mass. Inextensible means a string doesn't stretch. And smooth means there's no friction. Every one of these words makes the maths easier.",
  "What units do we use? The S I base units: metres for length, kilograms for mass and seconds for time. Everything else is built from those. A newton is the force that gives one kilogram an acceleration of one metre per second squared.",
  "So the other quantities are derived from those three. Velocity is in metres per second, and acceleration in metres per second squared. Force and weight are in newtons, and a moment is in newton metres. And here's one you'll need: to turn kilometres per hour into metres per second, multiply by a thousand and divide by three thousand six hundred.",
  "Scalars have size only, like mass, distance, speed and time. Vectors have size and direction: displacement, velocity, acceleration and force. Have a look at the arrow on the board. A vector needs both pieces of information, or it isn't finished.",
  "So how do we handle vectors in i and j form? For a i plus b j, the magnitude is the square root of a squared plus b squared. That's just Pythagoras. And the direction is the inverse tan of b over a, measured from the i direction. To find a resultant, add the i parts and the j parts separately.",
  "Weight is a force. It's the mass times g, where g is nine point eight metres per second squared. So a sixty-five kilogram person has a weight of six hundred and thirty-seven newtons. Mass is in kilograms, weight is in newtons, and mixing them up is the commonest slip in mechanics.",
  "But here's the surprising part. g isn't the same everywhere. It's a little bigger at the poles than at the equator, and on the Moon it's only about one point six. So g isn't a universal constant. Use nine point eight unless the question tells you otherwise, and give answers to a sensible accuracy."
 ],
 "examples": [
  {
   "q": "Find the weight of a $65$ kg person, taking $g = 9.8$ m s$^{-2}$.",
   "steps": [
    "W = mg = 65 \\times 9.8",
    "= 637 \\text{ N}"
   ],
   "a": "637\\text{ N}",
   "say": [
    "Weight is mass times g, so sixty-five times nine point eight.",
    "That's six hundred and thirty-seven newtons. Notice the units: weight is a force, so it's in newtons."
   ]
  },
  {
   "q": "A tennis ball is modelled as a particle. What does this model ignore?",
   "steps": [
    "\\text{Its size, so air resistance and spin are ignored}",
    "\\text{All its mass is taken to act at one point}"
   ],
   "a": "\\text{size, spin and air resistance}",
   "say": [
    "A particle has no size, so we're ignoring the ball's shape, and with it air resistance and spin.",
    "All its mass is treated as if it sits at one single point."
   ]
  },
  {
   "q": "Classify displacement, speed, mass and acceleration as scalars or vectors.",
   "steps": [
    "\\text{Vectors: displacement and acceleration}",
    "\\text{Scalars: speed and mass}"
   ],
   "a": "\\text{two vectors and two scalars}",
   "say": [
    "Displacement and acceleration have a direction, so they're vectors.",
    "Speed and mass are just sizes, so they're scalars."
   ]
  },
  {
   "q": "A car travels at $72$ km h$^{-1}$. Write this speed in m s$^{-1}$.",
   "steps": [
    "72 \\text{ km h}^{-1} = 72\\,000 \\text{ m in } 3600 \\text{ s}",
    "\\dfrac{72\\,000}{3600} = 20",
    "20 \\text{ m s}^{-1}"
   ],
   "a": "20\\text{ m s}^{-1}",
   "say": [
    "Seventy-two kilometres per hour means seventy-two thousand metres every three thousand six hundred seconds.",
    "Divide: seventy-two thousand over three thousand six hundred is twenty.",
    "So the car is doing twenty metres per second."
   ]
  },
  {
   "q": "Forces of $(3\\mathbf i + 4\\mathbf j)$ N and $(5\\mathbf i - 10\\mathbf j)$ N act on a particle. Find the magnitude of the resultant and the angle it makes with $\\mathbf i$.",
   "steps": [
    "\\mathbf R = (3 + 5)\\mathbf i + (4 - 10)\\mathbf j = 8\\mathbf i - 6\\mathbf j",
    "|\\mathbf R| = \\sqrt{8^2 + 6^2} = 10 \\text{ N}",
    "\\tan^{-1}\\tfrac68 = 36.9^\\circ \\text{ below } \\mathbf i"
   ],
   "a": "10\\text{ N},\\ 36.9^\\circ \\text{ below } \\mathbf i",
   "say": [
    "Add the i parts and the j parts separately: eight i, minus six j.",
    "By Pythagoras, the magnitude is the square root of sixty-four plus thirty-six, which is ten newtons.",
    "The angle is the inverse tan of six over eight, thirty-six point nine degrees, below the i direction because the j part is negative."
   ]
  },
  {
   "q": "On the Moon, $g = 1.6\\ \\text{m s}^{-2}$. Find the weight there of an astronaut of mass $65$ kg, and say what happens to the mass.",
   "steps": [
    "W = mg = 65 \\times 1.6",
    "= 104 \\text{ N}",
    "\\text{The mass is still } 65 \\text{ kg}"
   ],
   "a": "104\\text{ N}",
   "say": [
    "Weight is still mass times g, but now g is one point six.",
    "So the weight is a hundred and four newtons, much less than on Earth.",
    "But the mass doesn't change at all. It's still sixty-five kilograms."
   ]
  }
 ]
});
