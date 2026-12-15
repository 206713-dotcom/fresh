/* Elements lecture: Complex numbers (Pearson Edexcel 9FM0, Core Pure 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-complex2",
 "viz": [
  "argand",
  {
   "roots": 6,
   "rr": 2.6
  }
 ],
 "iv": {
  "0": [
   "argand",
   {
    "z": [
     [
      2.12,
      2.12,
      "re^{iθ}"
     ]
    ],
    "arg": true
   }
  ],
  "2": [
   "argand",
   {
    "z": [
     [
      1.8,
      0.8,
      "z"
     ],
     [
      1.6,
      2.2,
      "z²"
     ]
    ]
   }
  ],
  "7": [
   "argand",
   {
    "roots": 5,
    "rr": 2.6
   }
  ],
  "9": [
   "argand",
   {
    "roots": 3,
    "rr": 2.6
   }
  ]
 },
 "hook": "So today, we're going to meet what many people call the most beautiful equation in mathematics. And by the end, you'll be able to use it to find all the cube roots of a complex number, and turn powers of cos into multiple angles in a few lines. Leonhard Euler wrote down this link between exponentials and trigonometry in the 1740s. Put pi into it, and you get e to the i pi, plus one, equals zero. Five of the most important numbers in mathematics, in one short line.",
 "ideas": [
  "So what does e to the i theta actually mean? Euler's formula says it's cos theta plus i sine theta: a point on the unit circle, at angle theta. So any complex number can be written as r e to the i theta, with modulus r and argument theta. Here's why that's so handy. The index laws now work, so multiplying, dividing and taking powers become easy.",
  "Now flip Euler's formula around. Write it for theta and for minus theta, and add them. The sines cancel, so cos theta is a half, times e to the i theta plus e to the minus i theta. Subtract instead, and sine theta is one over two i, times e to the i theta minus e to the minus i theta. And multiplying in exponential form is just the index laws: multiply the moduli, add the arguments.",
  "De Moivre's theorem says cos theta plus i sine theta, to the power n, equals cos n theta plus i sine n theta. Why? Well, it's e to the i theta, to the power n, which is e to the i n theta. Raising to a power multiplies the angle. Have a look: squaring z doubles its argument. You can also prove it by induction for positive integers, and it holds for negative ones too.",
  "So how do we get a formula for cos three theta? Expand cos theta plus i sine theta, all cubed, using the binomial theorem. De Moivre says that's also cos three theta plus i sine three theta. So compare the real parts to get cos three theta, and the imaginary parts to get sine three theta. Then use sine squared equals one minus cos squared to write it in one function. For tan, divide the sine result by the cos result, then divide the top and bottom by cos cubed.",
  "Now go the other way. Let z be cos theta plus i sine theta, so its modulus is one. Then z to the n plus one over z to the n is two cos n theta, because the sine parts cancel. And z to the n minus one over z to the n is two i sine n theta. Those two results are the key to the next idea.",
  "So how do you write cos to the fifth theta using multiple angles? Start with z plus one over z, which is two cos theta, and raise it to the fifth power. Expand with the binomial theorem, and pair each term with its partner, like z cubed with one over z cubed. Each pair becomes two cos of a multiple angle. That's how you'd integrate a power of cos in one line. For powers of sine, use z minus one over z, which is two i sine theta, and keep track of the powers of i.",
  "Here's a surprising use: adding up trig series. Suppose you want one plus cos theta plus cos two theta, and so on. Call that C, and the matching sine sum S. Then C plus i S is a geometric series, with common ratio e to the i theta. Sum it with the usual formula, a, times one minus r to the n, over one minus r. Then the real part is C, and the imaginary part is S.",
  "The n th roots of unity solve z to the n equals one. They're e to the two k pi i over n, for k from nought up to n minus one. Have a look: they sit evenly around the unit circle, at the corners of a regular polygon. And here's a lovely fact. They always add up to zero, because the whole shape is perfectly balanced.",
  "So how do you solve z to the n equals any complex number w? First write w in exponential form, with its modulus and argument. One root has modulus the n th root of the modulus of w, and argument the argument of w divided by n. Then keep adding two pi over n to the argument to get the others. You need exactly n roots, so don't stop early. Finally, adjust the arguments if a question wants them between minus pi and pi.",
  "Roots of unity are great for geometry too. Multiplying by omega, which is e to the two pi i over n, turns a point through two pi over n about the origin. So if you know one vertex of a regular polygon centred at the origin, keep multiplying by omega to get the rest. An equilateral triangle uses a third of a turn, and a square uses i. It's rotation without any trigonometry at all."
 ],
 "trap": "There are n distinct n th roots, so don't stop at the first. Keep adding two pi over n to the argument until you have all of them.",
 "examples": [
  {
   "q": "Use de Moivre’s theorem to express $\\cos 3\\theta$ in terms of $\\cos\\theta$.",
   "steps": [
    "(\\cos\\theta + i\\sin\\theta)^3 = \\cos 3\\theta + i\\sin 3\\theta",
    "\\text{Real part: } \\cos^3\\theta - 3\\cos\\theta\\sin^2\\theta",
    "= \\cos^3\\theta - 3\\cos\\theta(1 - \\cos^2\\theta) = 4\\cos^3\\theta - 3\\cos\\theta"
   ],
   "a": "4\\cos^3\\theta - 3\\cos\\theta"
  },
  {
   "q": "Express $\\cos^4\\theta$ in the form $a\\cos 4\\theta + b\\cos 2\\theta + c$.",
   "steps": [
    "\\left(z + \\tfrac1z\\right)^4 = z^4 + 4z^2 + 6 + \\tfrac{4}{z^2} + \\tfrac{1}{z^4}",
    "16\\cos^4\\theta = 2\\cos 4\\theta + 8\\cos 2\\theta + 6",
    "\\cos^4\\theta = \\tfrac18\\cos 4\\theta + \\tfrac12\\cos 2\\theta + \\tfrac38"
   ],
   "a": "\\tfrac18\\cos 4\\theta + \\tfrac12\\cos 2\\theta + \\tfrac38",
   "say": [
    "Let z be cos theta plus i sine theta, and expand z plus one over z, to the fourth.",
    "The left side is two cos theta, to the fourth, which is sixteen cos to the fourth. Pair the terms on the right into cosines.",
    "Divide by sixteen."
   ]
  },
  {
   "q": "Solve $z^3 = 8i$.",
   "steps": [
    "8i = 8e^{i\\pi/2}",
    "z = 2e^{i(\\pi/6 + 2k\\pi/3)},\\quad k = 0, 1, 2",
    "z = \\sqrt3 + i,\\quad -\\sqrt3 + i,\\quad -2i"
   ],
   "a": "\\sqrt3 + i,\\ -\\sqrt3 + i,\\ -2i",
   "say": [
    "Write eight i in exponential form: modulus eight, argument pi over two.",
    "Take the cube root of the modulus, two, and divide the argument by three. Then add two pi over three, twice more.",
    "That gives root three plus i, minus root three plus i, and minus two i. Have a look: they're the corners of an equilateral triangle."
   ]
  },
  {
   "q": "Given $z = e^{i\\pi/n}$, show that $1 + z + z^2 + \\cdots + z^{n-1} = 1 + i\\cot\\dfrac{\\pi}{2n}$.",
   "steps": [
    "z^n = e^{i\\pi} = -1",
    "1 + z + \\cdots + z^{n-1} = \\dfrac{1 - z^n}{1 - z} = \\dfrac{2}{1 - e^{i\\pi/n}}",
    "1 - e^{i\\pi/n} = e^{i\\pi/2n}\\left(e^{-i\\pi/2n} - e^{i\\pi/2n}\\right) = -2i\\sin\\tfrac{\\pi}{2n}\\,e^{i\\pi/2n}",
    "\\dfrac{2}{1 - e^{i\\pi/n}} = \\dfrac{i\\,e^{-i\\pi/2n}}{\\sin\\frac{\\pi}{2n}} = \\dfrac{\\sin\\frac{\\pi}{2n} + i\\cos\\frac{\\pi}{2n}}{\\sin\\frac{\\pi}{2n}}",
    "= 1 + i\\cot\\tfrac{\\pi}{2n}"
   ],
   "a": "1 + i\\cot\\tfrac{\\pi}{2n}",
   "say": [
    "First, z to the n is e to the i pi, which is minus one.",
    "It's a geometric series, so use the sum formula. The top becomes two.",
    "Take out e to the i pi over two n from the bottom. What's left in the bracket is minus two i sine pi over two n.",
    "Flip it over. Since minus one over i is i, the top becomes i times e to the minus i pi over two n.",
    "Split the fraction, and the answer is one plus i cot pi over two n."
   ]
  },
  {
   "q": "One vertex of an equilateral triangle centred at the origin is $2 + 2i$. Find the other two vertices.",
   "steps": [
    "\\omega = e^{2\\pi i/3} = -\\tfrac12 + \\tfrac{\\sqrt3}{2}i",
    "(2 + 2i)\\omega = (-1 - \\sqrt3) + (\\sqrt3 - 1)i",
    "(2 + 2i)\\omega^2 = (\\sqrt3 - 1) - (1 + \\sqrt3)i"
   ],
   "a": "(-1 - \\sqrt3) + (\\sqrt3 - 1)i,\\ (\\sqrt3 - 1) - (1 + \\sqrt3)i",
   "say": [
    "A third of a turn is multiplication by omega, e to the two pi i over three.",
    "Multiply the first vertex by omega to get the second.",
    "Multiply by omega again for the third. Check: the three vertices add up to zero."
   ]
  },
  {
   "q": "Use de Moivre's theorem to express $\\tan 3\\theta$ in terms of $t = \\tan\\theta$.",
   "steps": [
    "(c + is)^3 = c^3 + 3ic^2s - 3cs^2 - is^3",
    "\\cos 3\\theta = c^3 - 3cs^2,\\quad \\sin 3\\theta = 3c^2s - s^3",
    "\\tan 3\\theta = \\dfrac{3c^2s - s^3}{c^3 - 3cs^2} \\div \\dfrac{c^3}{c^3}",
    "= \\dfrac{3t - t^3}{1 - 3t^2}"
   ],
   "a": "\\tan 3\\theta = \\dfrac{3t - t^3}{1 - 3t^2}",
   "say": [
    "Write c for cos theta and s for sine theta, and expand c plus i s, cubed.",
    "The real part is cos three theta, and the imaginary part is sine three theta.",
    "Divide, then divide the top and the bottom by c cubed.",
    "Each s over c becomes t, which gives three t minus t cubed, over one minus three t squared."
   ]
  },
  {
   "q": "Write $z = 1 + i$ in the form $re^{i\\theta}$, and find $z^8$.",
   "steps": [
    "r = \\sqrt2,\\quad \\theta = \\tfrac\\pi4",
    "z = \\sqrt2\\, e^{i\\pi/4}",
    "z^8 = (\\sqrt2)^8 e^{2\\pi i} = 16"
   ],
   "a": "16"
  }
 ]
});
