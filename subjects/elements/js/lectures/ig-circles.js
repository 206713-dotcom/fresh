/* Elements lecture: Circle theorems (Cambridge IGCSE 0580, E4.7–E4.8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-circles",
 "viz": [
  "circ",
  {
   "kind": "centre"
  }
 ],
 "iv": {
  "0": [
   "circ",
   {
    "kind": "semi"
   }
  ],
  "1": [
   "circ",
   {
    "kind": "same"
   }
  ],
  "2": [
   "circ",
   {
    "kind": "tangent"
   }
  ],
  "3": [
   "circ",
   {
    "kind": "alt"
   }
  ],
  "4": [
   "circ",
   {
    "kind": "chord"
   }
  ]
 },
 "hook": "Circles hide a surprising number of fixed angles. Move a point around the edge and some angles never change. These circle theorems turn hard-looking diagrams into one-line answers, provided you name the theorem you use.",
 "ideas": [
  "The angle at the centre is twice the angle at the edge, when both stand on the same arc. A special case: the angle in a semicircle, standing on a diameter, is always a right angle.",
  "Angles standing on the same arc, in the same segment, are equal. In a cyclic quadrilateral, with all four corners on the circle, opposite angles add up to one hundred and eighty degrees.",
  "A tangent meets the radius at ninety degrees at the point where it touches. Two tangents drawn from the same outside point are the same length.",
  "The alternate segment theorem says the angle between a tangent and a chord equals the angle in the opposite segment of the circle. Look for a triangle drawn inside the circle on that chord.",
  "A line from the centre perpendicular to a chord cuts the chord exactly in half. With the radius, that gives a right-angled triangle for Pythagoras."
 ],
 "examples": [
  {
   "q": "$O$ is the centre of a circle. The angle at the circumference standing on arc $AB$ is $38^\\circ$. Find angle $AOB$.",
   "steps": [
    "\\text{The angle at the centre is twice the angle at the circumference}",
    "\\angle AOB = 2 \\times 38^\\circ = 76^\\circ"
   ],
   "a": "76^\\circ"
  },
  {
   "q": "$ABCD$ is a cyclic quadrilateral with angle $A = 105^\\circ$. Find angle $C$.",
   "steps": [
    "\\text{Opposite angles of a cyclic quadrilateral add up to } 180^\\circ",
    "\\angle C = 180^\\circ - 105^\\circ = 75^\\circ"
   ],
   "a": "75^\\circ"
  },
  {
   "q": "A tangent from $P$ touches a circle with centre $O$ and radius $5$ cm at $T$. $OP = 13$ cm. Find $PT$.",
   "steps": [
    "\\angle OTP = 90^\\circ \\text{ (tangent and radius)}",
    "PT^2 = 13^2 - 5^2 = 144",
    "PT = 12 \\text{ cm}"
   ],
   "a": "12\\text{ cm}"
  }
 ]
});
