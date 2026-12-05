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
  "1": [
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
  "2": [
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
 "hook": "Mechanics describes how things move, but the real world is complicated. Every model simplifies it, and this lecture sets out the standard simplifications, the units and the basic quantities.",
 "ideas": [
  "Modelling words have precise meanings. A particle has all its mass at a point. A light string has no mass. An inextensible string does not stretch. A smooth surface has no friction.",
  "Work in SI units: metres, kilograms and seconds. A newton is the force that gives one kilogram an acceleration of one metre per second squared.",
  "Scalars have size only, like distance, speed and mass. Vectors have size and direction, like displacement, velocity, acceleration and force.",
  "Weight is the force of gravity on a mass: m times g, with g equal to nine point eight metres per second squared. Mass is in kilograms; weight is in newtons."
 ],
 "examples": [
  {
   "q": "Find the weight of a $65$ kg person, taking $g = 9.8$ m s$^{-2}$.",
   "steps": [
    "W = mg = 65 \\times 9.8",
    "= 637 \\text{ N}"
   ],
   "a": "637\\text{ N}"
  },
  {
   "q": "A tennis ball is modelled as a particle. What does this model ignore?",
   "steps": [
    "\\text{Its size, so air resistance and spin are ignored}",
    "\\text{All its mass is taken to act at one point}"
   ],
   "a": "\\text{size, spin and air resistance}"
  },
  {
   "q": "Classify displacement, speed, mass and acceleration as scalars or vectors.",
   "steps": [
    "\\text{Vectors: displacement and acceleration}",
    "\\text{Scalars: speed and mass}"
   ],
   "a": "\\text{two vectors and two scalars}"
  }
 ]
});
