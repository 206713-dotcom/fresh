/* Elements lecture: Functions and graphs (Pearson Edexcel 9MA0, Pure Year 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "ma-functions",
 "viz": [
  "plot",
  {
   "f": [
    "abs(2x-1)",
    "5"
   ],
   "x": [
    -4,
    5
   ],
   "y": [
    -1,
    8
   ],
   "sx": 1,
   "sy": 1,
   "pts": [
    [
     -2,
     5,
     "x = −2"
    ],
    [
     3,
     5,
     "x = 3"
    ]
   ]
  }
 ],
 "iv": {
  "1": [
   "plot",
   {
    "f": [
     "x^2",
     "2x+1"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -3,
     9
    ],
    "sx": 1,
    "sy": 1,
    "hl": [
     4
    ]
   }
  ],
  "2": [
   "plot",
   {
    "f": [
     "e^x",
     "ln(x)",
     "x"
    ],
    "x": [
     -3,
     5
    ],
    "y": [
     -3,
     5
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "#ffd60a",
     "rgba(245,245,247,.45)"
    ]
   }
  ],
  "3": [
   "plot",
   {
    "f": [
     "abs(x^2-4)",
     "x^2-4"
    ],
    "x": [
     -3.5,
     3.5
    ],
    "y": [
     -5,
     8
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#ffd60a",
     "rgba(41,151,255,.5)"
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^2",
     "2*(x-1)^2+1"
    ],
    "x": [
     -3,
     4
    ],
    "y": [
     -1,
     9
    ],
    "sx": 1,
    "sy": 1
   }
  ]
 },
 "hook": "Functions at A Level come with domains and ranges, inverses that only sometimes exist, and the modulus, which makes everything positive. This lecture brings them together and combines transformations step by step.",
 "ideas": [
  "The modulus of x is its size without the sign. To solve the modulus of something equals five, solve the something equals five and the something equals minus five, then check both answers.",
  "A one-to-one function sends different inputs to different outputs, so it can be reversed. A many-to-one function, like x squared on all real numbers, cannot, unless its domain is restricted.",
  "In f g of x, apply g first and f second. The domain of the inverse is the range of the original function, so work out the range before you state it.",
  "The graph of the modulus of f of x reflects every part below the x axis up above it. The graph of f of the modulus of x keeps the right half and copies it onto the left.",
  "When several transformations are combined, apply them one at a time in a sensible order, tracking one key point, such as the turning point, through each step."
 ],
 "examples": [
  {
   "q": "Solve $|2x - 1| = 5$.",
   "steps": [
    "2x - 1 = 5 \\Rightarrow x = 3",
    "2x - 1 = -5 \\Rightarrow x = -2"
   ],
   "a": "x = 3 \\text{ or } x = -2"
  },
  {
   "q": "$f(x) = e^x + 2$ for $x \\in \\mathbb R$. Find $f^{-1}(x)$ and state its domain.",
   "steps": [
    "y = e^x + 2 \\Rightarrow x = \\ln(y - 2)",
    "f^{-1}(x) = \\ln(x - 2)",
    "\\text{The range of } f \\text{ is } f(x) > 2 \\text{, so the domain of } f^{-1} \\text{ is } x > 2"
   ],
   "a": "f^{-1}(x) = \\ln(x - 2),\\ x > 2"
  },
  {
   "q": "$f(x) = x^2$ and $g(x) = 2x + 1$. Solve $fg(x) = gf(x)$.",
   "steps": [
    "fg(x) = (2x + 1)^2,\\quad gf(x) = 2x^2 + 1",
    "4x^2 + 4x + 1 = 2x^2 + 1 \\Rightarrow 2x^2 + 4x = 0",
    "2x(x + 2) = 0 \\Rightarrow x = 0 \\text{ or } x = -2"
   ],
   "a": "x = 0,\\ -2"
  }
 ]
});
