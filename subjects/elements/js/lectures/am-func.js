/* Elements lecture: am-func (Cambridge IGCSE Additional Mathematics 0606). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "am-func",
 "viz": [
  "plot",
  {
   "f": [
    "2*x+1",
    "(x-1)/2",
    "x"
   ],
   "x": [
    -4,
    4
   ],
   "y": [
    -4,
    4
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
 "iv": {
  "0": [
   "plot",
   {
    "f": [
     "x^2+3"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -1,
     12
    ],
    "sx": 1,
    "sy": 2,
    "hl": [
     3
    ]
   }
  ],
  "1": [
   "plot",
   {
    "f": [
     "x^2",
     "4"
    ],
    "x": [
     -3,
     3
    ],
    "y": [
     -1,
     8
    ],
    "sx": 1,
    "sy": 1,
    "c": [
     "#2997ff",
     "rgba(245,245,247,.45)"
    ],
    "pts": [
     [
      -2,
      4,
      "−2"
     ],
     [
      2,
      4,
      "2"
     ]
    ]
   }
  ],
  "6": [
   "plot",
   {
    "f": [
     "(x-2)^2"
    ],
    "x": [
     -1,
     5
    ],
    "y": [
     -1,
     9
    ],
    "sx": 1,
    "sy": 1,
    "vl": [
     2
    ]
   }
  ]
 },
 "hook": "So today, we're going to treat a function like a machine. A number goes in, and exactly one number comes out. And by the end, you'll be able to join two machines together, run one backwards, and say exactly which numbers are allowed in and which can come out. The idea is older than it looks. The notation f of x was made popular by Leonhard Euler in the 1730s, and we still write it his way. Have a look at the board: one machine doubles and adds one, and the other one undoes it.",
 "ideas": [
  "So what's the difference between the domain and the range? Well, the domain is the set of numbers you're allowed to put in. The range is the set of numbers that actually come out. Take f of x equals x squared plus three, for any real x. Every square is at least zero, so every output is at least three. So the range is f of x greater than or equal to three, and you can see the curve never dips below that line.",
  "Now, does every input have to give a different output? No, it doesn't. Have a look at x squared: two and minus two both land on four. That makes it a many-one function. If every output comes from just one input, we call it one-one. But here's the thing to watch. A rule that sends one input to two outputs, like plus or minus the square root of x, isn't a function at all, and the exam may ask you to explain that in words.",
  "You'll see functions written in two ways. f of x equals lg x, and f maps x to lg x, mean exactly the same thing. The arrow just says where x is sent. But notice the little phrase after it: for x greater than zero. That's the domain, and it's part of the function. Change the domain, and you've got a different function.",
  "So what does f g of x mean? Well, read it from the inside out. Put x into g first, then put the answer into f. Order really matters here. With f of x equals two x plus one and g of x equals x squared, f g of x is two x squared plus one. But g f of x is two x plus one, all squared. That's a different answer, so always check which one goes first.",
  "Can you always join two functions together? Not quite. For g f to work, every output of f has to be a number g is allowed to take. Here's the trick for the range of a composite. Take the range of f, and push it through g. If f of x is x squared plus one, its outputs are at least one. The natural log of anything at least one is at least zero, so g f of x is greater than or equal to zero.",
  "An inverse runs the machine backwards. But it only works for a one-one function, because each output has to lead back to a single input. To find it, write y equals f of x. Rearrange to make x the subject. Then swap the letters x and y. For three x minus one, all over two, you get two x plus one, all over three.",
  "So how do you explain why a function has no inverse? Say it's many-one, and give two inputs with the same output. That's the full answer the mark scheme wants. Here's the clever part, though. You can often fix it by cutting down the domain. x minus two, all squared, isn't one-one on all the real numbers. But if you only allow x greater than or equal to two, it is, so now it has an inverse.",
  "When you write an inverse down, the notation counts. Take f of x equals e to the two x. Write y equals e to the two x, take natural logs, and you get x equals a half ln y. So f inverse of x is a half ln x. And don't forget its domain: x greater than zero, because that's the range of the original function.",
  "Why is the domain of the inverse the range of f? Well, the inverse takes the old outputs as its inputs. So they swap over. Have a look at the graph. The inverse is the reflection of the function in the line y equals x, because swapping x and y swaps every point across that line. That's how you sketch both on the same axes.",
  "Last one, and it's short. f squared of x doesn't mean f of x, squared. It means f of f of x, so you use the machine twice. And if you do f and then f inverse, you land back where you started. So f inverse of f of x is just x."
 ],
 "examples": [
  {
   "q": "$f(x) = x^2 + 1$ for $x \\in \\mathbb{R}$, and $g(x) = \\ln x$ for $x > 0$. Find $gf(x)$ and state the range of $gf$.",
   "steps": [
    "gf(x) = g(x^2 + 1) = \\ln(x^2 + 1)",
    "x^2 + 1 \\ge 1 \\text{ for every } x",
    "\\ln(x^2 + 1) \\ge \\ln 1 = 0"
   ],
   "a": "gf(x) = \\ln(x^2 + 1), \\quad gf(x) \\ge 0",
   "say": [
    "First, f goes in first, so g f of x is the natural log of x squared plus one.",
    "Next, the range of f is everything at least one.",
    "So put that through the log: the log of one is zero, and the log only gets bigger."
   ]
  },
  {
   "q": "$f(x) = e^{2x}$ for $x \\in \\mathbb{R}$. Find $f^{-1}(x)$ and state its domain.",
   "steps": [
    "y = e^{2x}",
    "2x = \\ln y",
    "x = \\tfrac12\\ln y",
    "f^{-1}(x) = \\tfrac12\\ln x"
   ],
   "a": "f^{-1}(x) = \\tfrac12\\ln x, \\quad x > 0",
   "say": [
    "First, write y equals e to the two x.",
    "Take natural logs of both sides: two x equals ln y.",
    "Divide by two, so x is a half ln y.",
    "Swap the letters. The domain is the range of f, which is x greater than zero."
   ]
  },
  {
   "q": "$f(x) = (x - 2)^2 + 3$ for $x \\in \\mathbb{R}$. Explain why $f$ has no inverse, and find the least value of $k$ for which $f$ with domain $x \\ge k$ has an inverse.",
   "steps": [
    "f(1) = 4 \\text{ and } f(3) = 4",
    "\\text{so } f \\text{ is many-one and has no inverse}",
    "\\text{the vertex is at } x = 2",
    "\\text{for } x \\ge 2,\\ f \\text{ is one-one}"
   ],
   "a": "k = 2",
   "say": [
    "First, try two inputs either side of the vertex: f of one and f of three are both four.",
    "Two inputs give the same output, so f is many-one and can't have an inverse.",
    "The turning point of the curve is at x equals two.",
    "To the right of it the curve only goes up, so from two onwards it's one-one."
   ]
  }
 ]
});
