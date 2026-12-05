/* Elements lecture: am-disc (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-disc",
 "viz": [
  "plot",
  {
   "f": [
    "x^2+1",
    "2*x",
    "x+3",
    "x-2"
   ],
   "x": [
    -3,
    4
   ],
   "y": [
    -3,
    9
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "#ffd60a",
    "#64d2ff",
    "rgba(245,245,247,.45)"
   ]
  }
 ],
 "hook": "The discriminant is three letters, b squared minus four a c, and it tells you how many times a curve meets the x axis before you solve anything. In Additional Maths it does even more: it tells you whether a line cuts a curve, touches it, or misses it altogether.",
 "ideas": [
  "Inside the quadratic formula sits the square root of b squared minus four a c. If it is positive there are two different roots; if it is zero, both roots are the same; and if it is negative there is no real square root, so no real roots.",
  "To see where a line meets a curve, set their equations equal. Moving everything to one side gives a quadratic in x, whose roots are the x coordinates of the meeting points.",
  "Now the discriminant of that quadratic decides the picture. Positive: the line cuts the curve twice. Zero: one repeated root, so the line just touches, and it is a tangent. Negative: the line misses the curve.",
  "This lets you find unknown constants. If k x squared plus four x plus k equals zero has no real roots, then sixteen minus four k squared is negative, so k squared is greater than four: k is less than minus two or greater than two."
 ]
});
