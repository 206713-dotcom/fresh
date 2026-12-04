/* Elements lecture: Surface area and volume (Cambridge IGCSE 0580, E5.4–E5.5). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ig-volume",
 "viz": [
  "solid",
  {
   "kind": "cylinder",
   "h": true
  }
 ],
 "iv": {
  "0": [
   "solid",
   {
    "kind": "prism"
   }
  ],
  "1": [
   "solid",
   {
    "kind": "cone",
    "h": true
   }
  ],
  "2": [
   "solid",
   {
    "kind": "sphere"
   }
  ],
  "3": [
   "solid",
   {
    "kind": "frustum"
   }
  ]
 },
 "hook": "Volume is the space inside a solid, and surface area is the wrapping around it. Most solids are prisms, pyramids or spheres, and each family has one formula to remember.",
 "ideas": [
  "A prism has the same cross-section all the way through, so its volume is the area of that cross-section times the length. A cylinder is a prism with a circular cross-section: pi r squared h.",
  "A pyramid or a cone is a third of the prism that would surround it: a third of the base area times the height. The curved surface of a cone is pi r l, where l is the slant height.",
  "A sphere has volume four thirds pi r cubed and surface area four pi r squared. A hemisphere is half the volume, and its total surface includes the flat circle.",
  "A frustum is a cone with its top sliced off. Find the volume of the whole cone, subtract the small cone that was removed, and use similar triangles to find any missing height."
 ],
 "examples": [
  {
   "q": "Find the volume of a cylinder with radius $4$ cm and height $10$ cm.",
   "steps": [
    "V = \\pi r^2 h = \\pi \\times 4^2 \\times 10",
    "= 160\\pi = 503 \\text{ cm}^3"
   ],
   "a": "503\\text{ cm}^3"
  },
  {
   "q": "A cone has radius $6$ cm and vertical height $8$ cm. Find its volume and its curved surface area.",
   "steps": [
    "V = \\tfrac13\\pi \\times 6^2 \\times 8 = 96\\pi = 302 \\text{ cm}^3",
    "l = \\sqrt{6^2 + 8^2} = 10",
    "\\text{curved surface} = \\pi r l = 60\\pi = 188 \\text{ cm}^2"
   ],
   "a": "302\\text{ cm}^3,\\ 188\\text{ cm}^2"
  },
  {
   "q": "A sphere has volume $288\\pi$ cm$^3$. Find its radius.",
   "steps": [
    "\\tfrac43\\pi r^3 = 288\\pi",
    "r^3 = 216",
    "r = 6 \\text{ cm}"
   ],
   "a": "6\\text{ cm}"
  }
 ]
});
