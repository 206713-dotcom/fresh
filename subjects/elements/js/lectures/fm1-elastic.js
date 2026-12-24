/* Elements lecture: Elastic strings and springs (Pearson Edexcel 9FM0, Further Mechanics 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm1-elastic",
 "viz": [
  "shm",
  {
   "kind": "spring"
  }
 ],
 "iv": {
  "0": [
   "force",
   {
    "kind": "hang"
   }
  ]
 },
 "hook": "So today, we're going to model springs and elastic strings, from bungee cords to car suspensions. And by the end, you'll be able to find the tension in a stretched string, the energy stored in it, and use that energy to find speeds and extensions. In 1676, Robert Hooke published his law as a puzzle, the jumbled letters c e i i i n o s s s t t u v. Two years later he revealed the answer, in Latin: ut tensio, sic vis. As the extension, so the force.",
 "ideas": [
  "So how hard does a stretched string pull? Hooke's law says the tension is lambda x over l. Here x is the extension, l is the natural length, and lambda is the modulus of elasticity, measured in newtons. Have a look at the formula: stretch it twice as far, and the tension doubles.",
  "A stretched string also stores energy. The elastic potential energy is lambda x squared, over two l. Where does it come from? The tension grows steadily as you stretch, so the work done is the area under a straight-line graph: a triangle. And that triangle's area gives exactly this formula.",
  "Now a difference that catches people out. A spring can be stretched, giving a tension, or squashed, giving a thrust that pushes outwards. But a string can only be stretched. Once it's shorter than its natural length, it just goes slack, and the tension is zero.",
  "So how does this fit with energy? Elastic potential energy simply joins kinetic and gravitational potential energy in the work energy principle. If there's no friction, the total of all three stays the same. That's how you find the greatest extension of a bungee jump.",
  "What about stretching from one extension to another? The work done is the gain in elastic energy: lambda over two l, times x two squared minus x one squared. But here's the trap: you can't just use the change in extension squared. Square each extension first, then subtract."
 ],
 "examples": [
  {
   "q": "An elastic string of natural length $1.2$ m and modulus $30$ N is stretched to a length of $1.5$ m. Find the tension and the elastic energy stored.",
   "steps": [
    "x = 0.3 \\text{ m}",
    "T = \\dfrac{30 \\times 0.3}{1.2} = 7.5 \\text{ N}",
    "\\text{EPE} = \\dfrac{30 \\times 0.3^2}{2 \\times 1.2} = 1.125 \\text{ J}"
   ],
   "a": "7.5\\text{ N},\\ 1.125\\text{ J}",
   "say": [
    "The extension is the stretched length minus the natural length: one point five minus one point two, which is nought point three metres.",
    "Tension is lambda x over l: thirty times nought point three over one point two, which is seven point five newtons.",
    "Energy is lambda x squared over two l: thirty times nought point nought nine over two point four, which is one point one two five joules."
   ]
  },
  {
   "q": "A $2$ kg mass hangs in equilibrium on a spring of natural length $0.5$ m and modulus $98$ N. Find the extension.",
   "steps": [
    "T = 2g = 19.6 \\text{ N}",
    "19.6 = \\dfrac{98x}{0.5} \\Rightarrow x = 0.1 \\text{ m}"
   ],
   "a": "0.1\\text{ m}",
   "say": [
    "In equilibrium, the tension holds up the weight: two g, which is nineteen point six newtons.",
    "So nineteen point six equals ninety-eight x over nought point five, and x is nought point one metres."
   ]
  },
  {
   "q": "A $0.5$ kg particle on a smooth table is attached to a spring of natural length $0.4$ m and modulus $20$ N. It is pulled out $0.2$ m and released. Find its speed as the spring reaches its natural length.",
   "steps": [
    "\\text{EPE} = \\dfrac{20 \\times 0.2^2}{2 \\times 0.4} = 1 \\text{ J}",
    "\\tfrac12(0.5)v^2 = 1",
    "v = 2 \\text{ m s}^{-1}"
   ],
   "a": "2\\text{ m s}^{-1}",
   "say": [
    "At the start it's still, so all the energy is elastic: twenty times nought point two squared, over two times nought point four, which is one joule.",
    "At the natural length, there's no elastic energy left, so it's all kinetic: a half times nought point five times v squared equals one.",
    "So v squared is four, and v is two metres per second."
   ]
  },
  {
   "q": "An elastic string has natural length $0.5$ m and modulus $40$ N. Find the work done in stretching it from an extension of $0.1$ m to an extension of $0.3$ m.",
   "steps": [
    "W = \\dfrac{\\lambda(x_2^2 - x_1^2)}{2l}",
    "= \\dfrac{40(0.09 - 0.01)}{2 \\times 0.5}",
    "= 3.2 \\text{ J}"
   ],
   "a": "3.2\\text{ J}",
   "say": [
    "The work done is the gain in elastic energy: lambda, times x two squared minus x one squared, over two l.",
    "That's forty times, nought point nought nine minus nought point nought one, over one.",
    "So the work done is three point two joules."
   ]
  },
  {
   "q": "A particle of mass $0.5$ kg is attached to one end of a light elastic string of natural length $1$ m and modulus $49$ N; the other end is fixed at $O$. The particle is released from rest at $O$. Find its greatest extension.",
   "steps": [
    "\\text{At the lowest point it is at rest, a distance } 1 + x \\text{ below } O",
    "0.5g(1 + x) = \\dfrac{49x^2}{2 \\times 1}",
    "4.9 + 4.9x = 24.5x^2 \\Rightarrow 5x^2 - x - 1 = 0",
    "x = \\dfrac{1 + \\sqrt{21}}{10} = 0.558 \\text{ m}"
   ],
   "a": "0.558\\text{ m}",
   "say": [
    "At the lowest point the particle is momentarily at rest, one plus x metres below O.",
    "All the potential energy it has lost is now stored in the string: nought point five g times, one plus x, equals forty-nine x squared over two.",
    "Divide everything by four point nine, and it's a quadratic: five x squared minus x minus one equals zero.",
    "Take the positive root: one plus root twenty-one, over ten, which is about nought point five five eight metres."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each (js/vx/build.js plays them in order). */
(function () {
  /* a spring drawn as a zigzag from (x, y0) to (x, y1), always with the same number of points so it can be animated */
  function coil(x, y0, y1) { var n = 10, L = y1 - y0, a = y0 + 0.1 * L, b = y1 - 0.1 * L, p = [[x, y0], [x, a]]; for (var i = 1; i <= n; i++) p.push([x + (i % 2 ? 0.35 : -0.35), a + (b - a) * (i - 0.5) / n]); p.push([x, b], [x, y1]); return p; }
  var TX = {view: [0, 1.05, -3, 30], axes: true};

  EL.lec.specs['fm1-elastic'].video = { asks: 2, scenes: [

    { part: "Hooke's law", k: [0], layout: 'split', figure: {view: [-2.5, 2.5, -3.2, 0.6], equal: true}, beats: [
      { say: "So today, we're going to look at stretchy things: elastic strings and springs. And by the end, you'll be able to find tensions and extensions, work out the energy stored in a stretched string, and use it to solve problems where things bounce and fall.",
        do: [{title: 'Elastic strings and springs'}, {draw: [{id: 'c', seg: [[-1.5, 0], [1.5, 0]], color: 'white'}, {id: 's', seg: [[0, 0], [0, -1.2]], color: 'yellow'}]}] },
      { say: "Think of a bungee jumper. The cord does nothing until it's pulled tight, then it pulls harder and harder the more it stretches. So how hard, exactly?",
        do: [{text: 'The more it stretches, the harder it pulls.', tone: 'accent'}, {animate: {id: 's', to: {seg: [[0, 0], [0, -1.5]]}, dur: 1.2}},
          {draw: {id: 'Tv', vector: [[0.5, -1.5], [0.5, -1.2]], label: '$T$', anchor: 'e', color: 'pink'}, at: 1.6}] },
      { say: "Robert Hooke found the answer in the sixteen seventies: the tension is proportional to the extension. Stretch it twice as far, and it pulls twice as hard.",
        do: [{math: 'T \\propto x', id: 'p'}, {fade: 'Tv', at: 2.4}, {animate: {id: 's', to: {seg: [[0, 0], [0, -1.8]]}, dur: 1.2}, at: 2.4},
          {draw: {id: 'Tv2', vector: [[0.5, -1.8], [0.5, -1.2]], label: '$2T$', anchor: 'e', color: 'pink'}, at: 3.7}] },
      { say: "Careful with the words. The natural length, l, is the length with no tension. The extension, x, is how much longer than that it is now.",
        t: "Natural length $l$: no tension. Extension $x$: the extra length.",
        do: [{fade: 'Tv2'}, {animate: {id: 's', to: {seg: [[0, 0], [0, -1.2]]}, dur: 0.6}}, {draw: [{id: 'm', point: [0, -1.2], color: 'pink'}, {id: 'lb', label: [0.75, -0.6], text: '$l$'}]}, {animate: {id: 's', to: {seg: [[0, 0], [0, -1.8]]}, dur: 1.5}, at: 1.4}, {animate: {id: 'm', to: {point: [0, -1.8]}, dur: 1.5}}, {draw: {id: 'xb', label: [0.75, -1.5], text: '$x$'}}] },
      { say: "Here's the law in full. T equals lambda x over l. Lambda is called the modulus of elasticity, and it's measured in newtons.",
        t: "Hooke's law: $T = \\dfrac{\\lambda x}{l}$, with modulus of elasticity $\\lambda$, in newtons.",
        do: [{clear: 'board'}, {math: 'T = \\dfrac{\\lambda x}{l}', id: 'h'}, {box: 'h'}], pause: 1.4 },
      { say: "So why divide by l? Picture a long string as lots of short pieces in a row. Each piece feels the same tension, so each stretches by the same amount. Twice the length means twice the extension, for the same pull.",
        do: [{text: 'Twice as long: twice the extension for the same tension.', tone: 'muted'}, {clear: 'figure'},
          {draw: [{id: 'c', seg: [[-2, 0], [2, 0]], color: 'white'}, {id: 's1', seg: [[-1, 0], [-1, -1.4]], color: 'yellow'}, {id: 'n1', seg: [[-1.3, -1], [-0.7, -1]], color: 'muted'},
            {id: 'x1', label: [-0.65, -1.2], text: '$x$', anchor: 'e'}, {id: 's2', seg: [[1, 0], [1, -2.8]], color: 'yellow'}, {id: 'mid', point: [1, -1.4], color: 'yellow'},
            {id: 'n2', seg: [[0.7, -2], [1.3, -2]], color: 'muted'}, {id: 'x2', label: [1.35, -2.4], text: '$2x$', anchor: 'e'}]}] },
      { say: "That's why lambda belongs to the material, not to one particular piece. And here's a way to picture lambda: put x equal to l, and T equals lambda. It's the tension that would double the length.",
        t: "With $x = l$, $T = \\lambda$: the tension that would double the length.",
        do: [{math: 'x = l \\Rightarrow T = \\lambda', id: 'd'}], pause: 1.2 },
      { say: "Example. A light elastic string of natural length one point two metres and modulus thirty newtons hangs from a fixed point, with a particle of mass one point five kilograms on the end. Take g as ten. Find the extension.",
        t: "$l = 1.2$ m, $\\lambda = 30$ N, mass $1.5$ kg, $g = 10$. Find the extension.",
        do: [{clear: 'board'}, {text: '$l = 1.2$ m, $\\lambda = 30$ N, $1.5$ kg, $g = 10$. Find $x$.', id: 'ex'}, {clear: 'figure'},
          {draw: [{id: 'c', seg: [[-1.5, 0], [1.5, 0]], color: 'white'}, {id: 's', seg: [[0, 0], [0, -1.8]], color: 'yellow'}, {id: 'nm', seg: [[-0.3, -1.2], [0.3, -1.2]], color: 'muted'}, {id: 'm', point: [0, -1.8], color: 'pink'},
            {id: 'lb', label: [0.75, -0.6], text: '$1.2$'}, {id: 'xb', label: [0.75, -1.5], text: '$x$'}, {id: 'W', vector: [[0, -1.8], [0, -2.8]], label: '$15$', color: 'orange'}]}] },
      { say: "In equilibrium, the tension balances the weight, fifteen newtons.",
        t: "Equilibrium: $T = mg = 15$ N.",
        do: [{math: 'T = 1.5 \\times 10 = 15', id: 'e1'}] },
      { say: "So fifteen equals thirty x over one point two. That gives x equal to nought point six metres.",
        t: "$15 = \\frac{30x}{1.2}$, so $x = 0.6$ m.",
        do: [{math: '15 = \\dfrac{30x}{1.2} \\Rightarrow x = 0.6', id: 'e2'}, {box: 'e2'}], pause: 1.4 },
      { say: "So the string is one point eight metres long. Notice the question asked for the extension, not the length.",
        do: [{text: 'Stretched length $1.2 + 0.6 = 1.8$ m.', tone: 'muted'}, {fade: 'xb'},
          {draw: [{id: 'xb6', label: [0.75, -1.5], text: '$0.6$'}, {id: 'dim', seg: [[-0.7, 0], [-0.7, -1.8]], color: 'green', dashed: true}, {id: 'diml', label: [-0.8, -0.9], text: '$1.8$', anchor: 'w', color: 'green'}]}] },
      { say: "Your turn. A string of natural length two metres hangs with a three kilogram mass on it, and its stretched length is two point five metres. Find the modulus.",
        t: "Your turn: $l = 2$ m, $3$ kg hanging, stretched length $2.5$ m. Find $\\lambda$.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $l = 2$ m, a $3$ kg mass hangs on it, stretched length $2.5$ m ($g = 10$). Find $\\lambda$.', seconds: 25},
          {draw: [{id: 'c', seg: [[-1.5, 0], [1.5, 0]], color: 'white'}, {id: 's', seg: [[0, 0], [0, -2.5]], color: 'yellow'}, {id: 'nm', seg: [[-0.3, -2], [0.3, -2]], color: 'muted'}, {id: 'm', point: [0, -2.5], color: 'pink'},
            {id: 'lb', label: [0.75, -1], text: '$2$'}, {id: 'W', vector: [[0, -2.5], [0, -3.1]], label: '$30$', color: 'orange'}]}] },
      { say: "The extension is nought point five. So thirty equals lambda times nought point five over two, and lambda is a hundred and twenty newtons.",
        t: "$x = 0.5$: $30 = \\frac{0.5\\lambda}{2}$, so $\\lambda = 120$ N.",
        do: [{answer: '$\\lambda = 120$ N'}], pause: 1.4 },
      { say: "The most common slip in this whole topic: putting the stretched length in for x. Two point five isn't the extension. Nought point five is.",
        do: [{title: 'Watch out'}, {math: '30 = \\dfrac{2.5\\lambda}{2}', id: 'x'}, {strike: 'x'}, {draw: [{id: 'bad', seg: [[-0.7, 0], [-0.7, -2.5]], color: 'pink', dashed: true}, {id: 'badl', label: [-0.8, -1.25], text: '$2.5$', anchor: 'w', color: 'pink'}]},
          {math: '30 = \\dfrac{0.5\\lambda}{2}', id: 'xr'}, {draw: [{id: 'ok', seg: [[0.6, -2], [0.6, -2.5]], color: 'green'}, {id: 'okl', label: [0.7, -2.25], text: '$0.5$', anchor: 'e', color: 'green'}]}] },
      { say: "So: tension equals lambda x over l, where x is the extension, the extra length beyond the natural length.",
        do: [{text: '$T = \\dfrac{\\lambda x}{l}$, with $x$ the extension.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Strings, springs and equilibrium', k: [2], layout: 'split', figure: {view: [-0.5, 6.5, -2.5, 3], equal: true}, beats: [
      { say: "What's the difference between a string and a spring? Try pushing on a piece of string. It just goes floppy.",
        do: [{title: 'Strings and springs'}, {list: ['String: tension only, when stretched', 'Spring: tension when stretched, thrust when compressed']},
          {draw: [{id: 'e1p', point: [0.4, 2.6]}, {id: 'e2p', point: [2.6, 2.6]}, {id: 'slk', seg: [[0.4, 2.6], [0.9, 2.25], [1.5, 2.1], [2.1, 2.25], [2.6, 2.6]], color: 'yellow'},
            {id: 'pu1', vector: [[-0.4, 2.6], [0.25, 2.6]], color: 'pink'}, {id: 'slkl', label: [1.5, 1.7], text: 'pushed: floppy'}]}] },
      { say: "A string can only pull. Shorter than its natural length, it's slack, and the tension is nought. A spring can also push. Squash it, and it pushes back with a thrust, given by the same law, with x as the compression.",
        t: "A slack string has $T = 0$. A compressed spring gives a thrust $\\frac{\\lambda x}{l}$, with $x$ the compression.",
        do: [{fade: 'e1p'}, {fade: 'e2p'}, {fade: 'slk'}, {fade: 'pu1'}, {fade: 'slkl'}, {draw: [{id: 'fl', seg: [[1.5, 0], [4.5, 0]], color: 'white'}, {id: 'sp', seg: coil(3, 0, 2.4), color: 'yellow'}]}] },
      { say: "Watch a two kilogram block settle onto a spring of natural length nought point six metres and modulus a hundred and twenty newtons, standing upright.",
        t: "A $2$ kg block on an upright spring, $l = 0.6$ m, $\\lambda = 120$ N.",
        do: [{draw: {id: 'blk', rect: [[2.4, 2.4], 1.2, 0.5], fill: true, color: 'pink'}}, {animate: {id: 'sp', to: {seg: coil(3, 0, 2.0)}, dur: 1.6}}, {animate: {id: 'blk', to: {rect: [[2.4, 2.0], 1.2, 0.5]}, dur: 1.6}}] },
      { say: "The thrust balances the weight, twenty newtons. So twenty equals a hundred and twenty x over nought point six, and the compression is nought point one metres.",
        t: "$20 = \\frac{120x}{0.6}$, so $x = 0.1$ m.",
        do: [{math: '20 = \\dfrac{120x}{0.6} \\Rightarrow x = 0.1', id: 'e0'}, {box: 'e0'}], pause: 1.2 },
      { say: "Now a classic equilibrium problem. Two fixed points, A and B, are three metres apart on a smooth table. A particle P is tied to A by a string of natural length one metre and modulus twenty newtons, and to B by a string of natural length one metre and modulus thirty newtons.",
        t: "$AB = 3$ m. $AP$: $l = 1$, $\\lambda = 20$. $\\ PB$: $l = 1$, $\\lambda = 30$. Find $AP$ in equilibrium.",
        do: [{clear: 'all'}, {title: 'Two strings'}, {text: '$AB = 3$ m. $\\ AP$: $l = 1$, $\\lambda = 20$. $\\ PB$: $l = 1$, $\\lambda = 30$.', id: 'ex'},
          {draw: [{id: 'A', point: [0.5, 0], label: '$A$'}, {id: 'B', point: [6, 0], label: '$B$'}, {id: 's1', seg: [[0.5, 0], [3.25, 0]], color: 'yellow'}, {id: 's2', seg: [[3.25, 0], [6, 0]], color: 'blue'}, {id: 'P', point: [3.25, 0], color: 'pink', label: '$P$'}]}] },
      { say: "Together the strings are two metres long, but they must stretch across three. So both are stretched. Call the extensions x and y. Then x plus y is one.",
        t: "Both are stretched: $x + y = 1$.",
        do: [{math: 'x + y = 1', id: 'e1'}, {draw: [{id: 'n1', seg: [[0.5, -0.6], [2.333, -0.6]], color: 'yellow', dashed: true, label: '$1$', anchor: 's'},
          {id: 'n2', seg: [[4.167, -0.6], [6, -0.6]], color: 'blue', dashed: true, label: '$1$', anchor: 's'}, {id: 'gp', label: [3.25, -1.2], text: '$x + y = 1$'}]}] },
      { say: "P is in equilibrium, so the two tensions are equal: twenty x equals thirty y.",
        t: "Equilibrium: $\\frac{20x}{1} = \\frac{30y}{1}$.",
        do: [{math: '20x = 30y', id: 'e2'}, {draw: [{id: 'T1', vector: [[3.25, 0.7], [2.25, 0.7]], color: 'pink', label: '$20x$', anchor: 'n'}, {id: 'T2', vector: [[3.25, 0.7], [4.25, 0.7]], color: 'pink', label: '$30y$', anchor: 'n'}]}] },
      { say: "Put y equal to one minus x. Twenty x equals thirty minus thirty x, so fifty x is thirty, and x is nought point six.",
        t: "$20x = 30(1 - x)$, so $x = 0.6$, $y = 0.4$.",
        do: [{math: 'x = 0.6,\\quad y = 0.4', id: 'e3'}, {fade: 'gp'}, {animate: {id: 's1', to: {seg: [[0.5, 0], [3.433, 0]]}, dur: 1.2}}, {animate: {id: 's2', to: {seg: [[3.433, 0], [6, 0]]}, dur: 1.2}}, {animate: {id: 'P', to: {point: [3.433, 0]}, dur: 1.2}},
          {animate: {id: 'T1', to: {vector: [[3.433, 0.7], [2.433, 0.7]]}, dur: 1.2}}, {animate: {id: 'T2', to: {vector: [[3.433, 0.7], [4.433, 0.7]]}, dur: 1.2}}] },
      { say: "So AP is one point six metres. Check: both tensions are twelve newtons. The stiffer string stretches less, which makes sense.",
        t: "$AP = 1.6$ m; both tensions are $12$ N.",
        do: [{math: 'AP = 1.6 \\text{ m}', id: 'e4'}, {box: 'e4'}, {fade: 'n1'}, {fade: 'n2'}, {fade: 'T1'}, {fade: 'T2'},
          {draw: [{id: 'dim', seg: [[0.5, -0.7], [3.433, -0.7]], color: 'green'}, {id: 'diml', label: [1.97, -1.2], text: '$AP = 1.6$', color: 'green'},
            {id: 'T12', label: [3.433, 1.0], text: 'both $12$ N', color: 'pink'}]}], pause: 1.4 },
      { say: "Your turn. A spring of natural length nought point five metres is held compressed to nought point four metres by a force of twelve newtons. Find its modulus.",
        t: "Your turn: a spring with $l = 0.5$ m is held at $0.4$ m by a $12$ N force. Find $\\lambda$.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: a spring of natural length $0.5$ m is held at length $0.4$ m by a force of $12$ N. Find $\\lambda$.', seconds: 25},
          {draw: [{id: 'fl', seg: [[1.5, 0], [4.5, 0]], color: 'white'}, {id: 'nat', seg: [[2.2, 2.0], [3.8, 2.0]], color: 'muted', dashed: true}, {id: 'natl', label: [3.9, 2.0], text: 'natural', anchor: 'e'},
            {id: 'sp', seg: coil(3, 0, 1.6), color: 'yellow'}, {id: 'F', vector: [[3, 2.95], [3, 1.65]], color: 'pink', label: '$12$', labelAt: 0.25, anchor: 'w'}]}] },
      { say: "The compression is nought point one. Twelve equals lambda times nought point one over nought point five, so lambda is sixty newtons.",
        t: "$12 = \\frac{0.1\\lambda}{0.5}$, so $\\lambda = 60$ N.",
        do: [{answer: '$\\lambda = 60$ N'}], pause: 1.4 },
      { say: "Watch out for strings that go slack. If a question has a string shorter than its natural length, don't write a negative tension. A string can't push: its tension is nought.",
        do: [{title: 'Watch out'}, {text: 'String compressed by $0.2$: $T = -\\dfrac{0.2\\lambda}{l}$', id: 'x'}, {strike: 'x'}, {text: 'A slack string has $T = 0$.', tone: 'good'}, {clear: 'figure'},
          {draw: [{id: 'e1p', point: [1.5, 1]}, {id: 'e2p', point: [4.5, 1]}, {id: 'slk', seg: [[1.5, 1], [2.2, 0.5], [3, 0.3], [3.8, 0.5], [4.5, 1]], color: 'yellow'},
            {id: 'slkl', label: [3, -0.4], text: 'slack: $T = 0$', color: 'green'}]}] },
      { say: "So: strings pull only when stretched. Springs pull when stretched and push when compressed, with the same law.",
        do: [{text: 'String: tension or slack. Spring: tension or thrust.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Elastic potential energy', k: [1], layout: 'split', figure: TX, beats: [
      { say: "When you stretch a string, you do work, and the string stores it, ready to give it back. That's elastic potential energy. So how much is stored?",
        do: [{title: 'Energy in a stretched string'}, {draw: [{id: 'ax1', label: [0.03, 28], text: 'tension', anchor: 'e'}, {id: 'ax2', label: [0.9, 4.5], text: 'extension'}, {id: 'qq', label: [0.45, 6], text: 'energy $?$'}]}] },
      { say: "Here's the problem. Work is force times distance, but the force isn't constant. It starts at nought and grows as you stretch.",
        do: [{text: 'The force grows as you stretch.', tone: 'muted'}, {fade: 'qq'}, {draw: {id: 'T', fn: '25*x', domain: [0, 1], color: 'yellow', label: '$T = \\frac{\\lambda x}{l}$'}}] },
      { say: "So draw tension against extension. It's a straight line through the origin, with gradient lambda over l. Over a tiny stretch, the work is the tension times that tiny distance: a thin strip of area.",
        do: [{draw: [{id: 'st', rect: [[0.4, 0], 0.03, 10], fill: true, color: 'blue'}]}] },
      { say: "Add up all the strips, and the work done is the area under the line.",
        do: [{fade: 'st'}, {draw: {id: 'A', shade: {fn: '25*x', to2: '0', from: 0, to: 0.6}, color: 'blue'}}] },
      { say: "That area is a triangle. Its base is x and its height is lambda x over l. Half base times height gives lambda x squared over two l.",
        t: "Area $= \\frac12 \\times x \\times \\frac{\\lambda x}{l} = \\frac{\\lambda x^2}{2l}$.",
        do: [{math: '\\tfrac12 \\times x \\times \\dfrac{\\lambda x}{l}', id: 'a'}, {replace: 'a', math: '\\text{EPE} = \\dfrac{\\lambda x^2}{2l}'}, {box: 'a'}], pause: 1.4 },
      { say: "Notice the x squared. Stretch twice as far and you store four times the energy, because the force doubles and the distance doubles too.",
        do: [{text: 'Twice the extension: four times the energy.', tone: 'accent'}, {fade: 'ax2'}, {animate: {id: 'A', to: {shade: {fn: '25*x', to2: '0', from: 0, to: 0.5}}, dur: 1.0}},
          {draw: [{id: 'E1', label: [0.36, 4], text: '$E$'}, {id: 'A2', shade: {fn: '25*x', to2: '0', from: 0.5, to: 1}, color: 'orange'}, {id: 'E3', label: [0.76, 8], text: '$+3E$'}], at: 1.4}] },
      { say: "Quick check on the units. Lambda is in newtons, x squared over l is in metres, so the answer is in newton metres. That's joules, exactly what an energy should be.",
        t: "Units: $\\lambda$ in N, $\\frac{x^2}{l}$ in m, so N m $=$ J.",
        do: [{text: 'Units: N $\\times$ m $=$ J.', tone: 'muted'}, {draw: {id: 'uJ', label: [0.3, 22], text: '$\\text{N} \\times \\text{m} = \\text{J}$'}}] },
      { say: "Example. Our string had natural length one point two metres and modulus thirty newtons, stretched by nought point six metres. How much energy does it store?",
        t: "$l = 1.2$, $\\lambda = 30$, $x = 0.6$. Find the elastic potential energy.",
        do: [{clear: 'board'}, {text: '$l = 1.2$ m, $\\lambda = 30$ N, $x = 0.6$ m', id: 'ex'}, {fade: 'A2'}, {fade: 'E1'}, {fade: 'E3'}, {fade: 'uJ'},
          {animate: {id: 'A', to: {shade: {fn: '25*x', to2: '0', from: 0, to: 0.6}}, dur: 1.0}}] },
      { say: "Thirty times nought point six squared, over two times one point two. That's thirty times nought point three six, over two point four.",
        t: "$\\frac{30 \\times 0.6^2}{2 \\times 1.2} = \\frac{30 \\times 0.36}{2.4}$.",
        do: [{math: '\\dfrac{30 \\times 0.36}{2.4}', id: 'e1'}] },
      { say: "Which is four point five joules. On the graph, that's the triangle with base nought point six and height fifteen.",
        t: "$= 4.5$ J: the triangle with base $0.6$ and height $15$.",
        do: [{replace: 'e1', math: '\\text{EPE} = 4.5 \\text{ J}'}, {box: 'e1'}, {draw: {id: 'pt', point: [0.6, 15], label: '$(0.6, 15)$', color: 'pink'}}], pause: 1.4 },
      { say: "Your turn. A spring of natural length nought point five metres and modulus sixty newtons is compressed by nought point one metres. How much energy does it store?",
        t: "Your turn: spring, $l = 0.5$ m, $\\lambda = 60$ N, compressed by $0.1$ m. Find the energy stored.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: a spring with $l = 0.5$ m and $\\lambda = 60$ N is compressed by $0.1$ m. Find the energy stored.', seconds: 25},
          {draw: [{id: 'T', fn: '120*x', domain: [0, 0.25], color: 'yellow', label: '$T = 120x$'}, {id: 'A', shade: {fn: '120*x', to2: '0', from: 0, to: 0.1}, color: 'blue'}, {id: 'qq', label: [0.1, -1.8], text: '$0.1$'}]}] },
      { say: "Sixty times nought point nought one, over one. That's nought point six joules. A compressed spring stores energy just like a stretched one.",
        t: "$\\frac{60 \\times 0.01}{2 \\times 0.5} = 0.6$ J.",
        do: [{answer: '$0.6$ J'}, {draw: {id: 'pt', point: [0.1, 12], label: '$(0.1, 12)$', color: 'pink'}}], pause: 1.4 },
      { say: "The slip here is using the formula for work with a constant force: tension times extension. That's the whole rectangle, twice the triangle.",
        do: [{title: 'Watch out'}, {math: '\\text{EPE} = T \\times x = 15 \\times 0.6 = 9', id: 'x'}, {strike: 'x'}, {clear: 'figure'},
          {draw: [{id: 'T', fn: '25*x', domain: [0, 1], color: 'yellow'}, {id: 'R', rect: [[0, 0], 0.6, 15], color: 'pink', dashed: true}, {id: 'Rl', label: [0.3, 18], text: '$T \\times x = 9$', color: 'pink'},
            {id: 'A', shade: {fn: '25*x', to2: '0', from: 0, to: 0.6}, color: 'blue'}, {id: 'Al', label: [0.45, 4], text: '$4.5$'}]}, {text: 'The force grew from $0$: take the triangle, $4.5$ J.', tone: 'good'}] },
      { say: "So: the energy stored is the area under the tension graph, lambda x squared over two l.",
        do: [{math: '\\text{EPE} = \\dfrac{\\lambda x^2}{2l}', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Work done stretching further', k: [4], layout: 'split', figure: TX, beats: [
      { say: "Now, what if the string is already stretched, and you stretch it further? How much work does that take?",
        do: [{title: 'Stretching further'}, {draw: {id: 'T', fn: '25*x', domain: [0, 1], color: 'yellow'}}] },
      { say: "Same picture. The work done is the area under the line, but now only between the two extensions, x one and x two.",
        t: "The work is the area between $x_1$ and $x_2$.",
        do: [{draw: {id: 'A', shade: {fn: '25*x', to2: '0', from: 0.6, to: 0.9}, color: 'blue'}}] },
      { say: "That's the big triangle up to x two, take away the small one up to x one. In other words, the gain in elastic potential energy.",
        do: [{draw: {id: 'B', shade: {fn: '25*x', to2: '0', from: 0, to: 0.6}, color: 'muted'}}, {math: '\\dfrac{\\lambda x_2^2}{2l} - \\dfrac{\\lambda x_1^2}{2l}', id: 'w'}] },
      { say: "So the work done is lambda times x two squared minus x one squared, over two l.",
        t: "Work $= \\dfrac{\\lambda(x_2^2 - x_1^2)}{2l}$.",
        do: [{replace: 'w', math: '\\text{work} = \\dfrac{\\lambda\\,(x_2^2 - x_1^2)}{2l}'}, {box: 'w'}], pause: 1.4 },
      { say: "Example. The same string, natural length one point two and modulus thirty, is stretched from an extension of nought point six to nought point nine metres. Find the work done.",
        t: "$l = 1.2$, $\\lambda = 30$; from $x = 0.6$ to $x = 0.9$. Find the work done.",
        do: [{clear: 'board'}, {text: '$l = 1.2$, $\\lambda = 30$: from $x = 0.6$ to $0.9$', id: 'ex'}, {highlight: 'A'}] },
      { say: "Thirty times nought point eight one minus nought point three six, over two point four.",
        t: "$\\frac{30(0.81 - 0.36)}{2.4}$.",
        do: [{math: '\\dfrac{30\\,(0.81 - 0.36)}{2.4}', id: 'e1'}] },
      { say: "That's thirty times nought point four five over two point four, five point six two five joules. About five point six three.",
        t: "$= \\frac{13.5}{2.4} = 5.625$ J.",
        do: [{math: '= 5.625 \\text{ J}', id: 'e2'}, {box: 'e2'}], pause: 1.4 },
      { say: "Notice it's more than the four point five it took to stretch the first nought point six, even though this stretch is only half as far. The string is pulling harder now.",
        do: [{text: 'More work for a shorter stretch: the string pulls harder now.', tone: 'muted'}, {draw: [{id: 'Bl', label: [0.42, 4], text: '$4.5$'}, {id: 'Al', label: [0.76, 8], text: '$5.63$'}]}] },
      { say: "Here's another way to see it. The shaded shape is a trapezium. The tension goes from fifteen to twenty-two point five newtons, so the average tension is eighteen point seven five, and it acts over nought point three metres.",
        t: "Tension $15 \\to 22.5$ N, average $18.75$ N, over $0.3$ m.",
        do: [{clear: 'board'}, {math: '\\tfrac{15 + 22.5}{2} \\times 0.3', id: 'tr'}, {fade: 'Bl'}, {fade: 'Al'},
          {draw: [{id: 'p1', point: [0.6, 15], label: '$15$', anchor: 'nw', color: 'pink'}, {id: 'p2', point: [0.9, 22.5], label: '$22.5$', anchor: 'nw', color: 'pink'},
            {id: 'avg', seg: [[0.6, 18.75], [0.9, 18.75]], color: 'green', dashed: true, label: '$18.75$', anchor: 'e'}]}] },
      { say: "Eighteen point seven five times nought point three is five point six two five joules. The same answer. Because the tension grows steadily, its average is exactly halfway.",
        t: "$18.75 \\times 0.3 = 5.625$ J: the same.",
        do: [{replace: 'tr', math: '18.75 \\times 0.3 = 5.625 \\text{ J}'}, {box: 'tr'}], pause: 1.2 },
      { say: "Your turn. A string of natural length two metres and modulus forty newtons is stretched from an extension of nought point five metres to one metre. Find the work done.",
        t: "Your turn: $l = 2$, $\\lambda = 40$; from $x = 0.5$ to $x = 1$. Find the work done.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $l = 2$ m, $\\lambda = 40$ N; stretched from $x = 0.5$ m to $x = 1$ m. Find the work done.', seconds: 25},
          {draw: [{id: 'T', fn: '20*x', domain: [0, 1], color: 'yellow', label: '$T = 20x$'}, {id: 'A', shade: {fn: '20*x', to2: '0', from: 0.5, to: 1}, color: 'blue'}]}] },
      { say: "Forty times one minus nought point two five, over four. That's seven point five joules.",
        t: "$\\frac{40(1 - 0.25)}{4} = 7.5$ J.",
        do: [{answer: '$7.5$ J'}, {draw: {id: 'Al', label: [0.76, 6], text: '$7.5$'}}], pause: 1.4 },
      { say: "And the classic trap: squaring the difference instead of taking the difference of the squares. That gives one point one two five joules here, which is far too small.",
        t: "The trap: $\\frac{\\lambda(x_2 - x_1)^2}{2l}$.",
        do: [{title: 'Watch out'}, {math: '\\dfrac{30\\,(0.9 - 0.6)^2}{2.4} = 1.125', id: 'x'}, {strike: 'x'}, {clear: 'figure'},
          {draw: [{id: 'T', fn: '25*x', domain: [0, 1], color: 'yellow'}, {id: 'W', shade: {fn: '25*x', to2: '0', from: 0, to: 0.3}, color: 'pink'}, {id: 'Wl', label: [0.2, 12], text: '$1.125$', color: 'pink'},
            {id: 'A', shade: {fn: '25*x', to2: '0', from: 0.6, to: 0.9}, color: 'blue'}, {id: 'Al', label: [0.76, 8], text: '$5.625$'}]}, {math: '\\dfrac{30\\,(0.9^2 - 0.6^2)}{2.4} = 5.625', id: 'xr'}] },
      { say: "So: the work to stretch from x one to x two is the gain in elastic energy, a difference of squares.",
        do: [{math: '\\dfrac{\\lambda\\,(x_2^2 - x_1^2)}{2l}', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
    ] },

    { part: 'Energy equations with elastic strings', k: [3], layout: 'split', figure: {view: [-2, 2, -2.4, 0.4], equal: true}, beats: [
      { say: "Here's where it all comes together. When a particle moves on an elastic string, the force keeps changing, so constant acceleration formulas are no use. But energy still works, as long as you count the elastic energy too.",
        do: [{title: 'Energy with elastic strings'}, {math: '\\text{KE} + \\text{GPE} + \\text{EPE} = \\text{constant}', id: 'c'}, {box: 'c'}] },
      { say: "That's when no other forces do work, like friction. If they do, the work done against them is the energy that's lost.",
        do: [{text: 'With friction: the work done against it is lost.', tone: 'muted'}, {math: '\\text{energy at start} - \\text{work against friction} = \\text{energy at end}', id: 'fr'}] },
      { say: "Example. A particle of mass two kilograms is tied to one end of a string of natural length one metre and modulus eighty newtons. The other end is fixed at O. The particle is dropped from rest at O. Taking g as ten, find how far it falls.",
        t: "$2$ kg; $l = 1$ m, $\\lambda = 80$ N; dropped from rest at $O$; $g = 10$. How far does it fall?",
        do: [{clear: 'board'}, {text: '$2$ kg, $l = 1$, $\\lambda = 80$, dropped from $O$. How far does it fall?', id: 'ex'},
          {draw: [{id: 'c0', seg: [[-1, 0], [1, 0]], color: 'white'}, {id: 'O', point: [0, 0], label: '$O$'}, {id: 'nl', seg: [[-1.2, -1], [1.2, -1]], color: 'muted', dashed: true}, {id: 'nlb', label: [1.5, -1], text: '$l$'}, {id: 'P', point: [0, 0], color: 'pink'}]}] },
      { say: "For the first metre the string is slack, so it falls freely. Then the string goes taut and starts pulling it back.",
        do: [{draw: {id: 'str', seg: [[0, 0], [0, -0.01]], color: 'yellow', dashed: true}}, {animate: {id: 'P', to: {point: [0, -1]}, dur: 1.6}}, {animate: {id: 'str', to: {seg: [[0, 0], [0, -1]]}, dur: 1.6}}] },
      { say: "At the lowest point, it's at rest again. Say the extension there is x. Then it has fallen one plus x metres.",
        t: "At the lowest point it is at rest, with extension $x$: it has fallen $1 + x$.",
        do: [{animate: {id: 'P', to: {point: [0, -2]}, dur: 1.8}}, {draw: {id: 'str2', seg: [[0, 0], [0, -2]], color: 'yellow'}}, {draw: {id: 'xl', label: [0.5, -1.5], text: '$x$'}}] },
      { say: "Kinetic energy is nought at the start and nought at the bottom. So all the potential energy it loses becomes elastic energy.",
        t: "KE is $0$ at both ends, so GPE lost $=$ EPE gained.",
        do: [{math: '2 \\times 10 \\times (1 + x) = \\dfrac{80x^2}{2 \\times 1}', id: 'e1'}] },
      { say: "That's twenty times one plus x equals forty x squared. Divide by twenty, and tidy up: two x squared minus x minus one equals nought.",
        t: "$20(1 + x) = 40x^2$, so $2x^2 - x - 1 = 0$.",
        do: [{math: '2x^2 - x - 1 = 0', id: 'e2'}] },
      { say: "It factorises: two x plus one, times x minus one. The extension can't be negative, so x is one. It falls two metres in all.",
        t: "$(2x + 1)(x - 1) = 0$, so $x = 1$: it falls $2$ m.",
        do: [{math: '(2x + 1)(x - 1) = 0 \\Rightarrow x = 1', id: 'e3'}, {box: 'e3'}], pause: 1.4 },
      { say: "Now a deeper question. Where is it moving fastest? While the tension is less than the weight, it's still speeding up. Once the tension is more, it slows down. So the top speed is where they're equal: the equilibrium position.",
        do: [{clear: 'board'}, {text: 'Fastest where $T = mg$: the equilibrium position.', id: 'q', tone: 'accent'}, {draw: {id: 'eq', seg: [[-1.2, -1.25], [1.2, -1.25]], color: 'green', dashed: true}},
          {fade: 'xl'}, {animate: {id: 'P', to: {point: [0, -1.25]}, dur: 1.2}}, {animate: {id: 'str2', to: {seg: [[0, 0], [0, -1.25]]}, dur: 1.2}},
          {draw: [{id: 'Tu', vector: [[0.35, -1.25], [0.35, -0.45]], color: 'pink', label: '$T$', labelAt: 0.85, anchor: 'e'}, {id: 'Wd', vector: [[0.35, -1.25], [0.35, -2.05]], color: 'orange', label: '$mg$', labelAt: 0.85, anchor: 'e'}], at: 2.6}] },
      { say: "Eighty x equals twenty gives x equal to a quarter. Then energy from the start: a half times two times v squared equals twenty times one and a quarter, minus eighty times a sixteenth over two.",
        t: "$80x = 20$, so $x = 0.25$. Then $\\frac12(2)v^2 = 20(1.25) - \\frac{80(0.25)^2}{2}$.",
        do: [{math: 'v^2 = 25 - 2.5 = 22.5', id: 'v'}, {draw: {id: 'xq', label: [-0.45, -1.12], text: '$\\tfrac14$', anchor: 'w'}}] },
      { say: "So the greatest speed is root twenty-two point five, about four point seven four metres per second.",
        t: "$v = \\sqrt{22.5} \\approx 4.74$ m s$^{-1}$.",
        do: [{math: 'v_{\\max} \\approx 4.74 \\text{ m s}^{-1}', id: 'v2'}, {box: 'v2'}, {draw: {id: 'vm', vector: [[-0.9, -1.25], [-0.9, -2.0]], color: 'green', label: '$4.74$', anchor: 'w'}}], pause: 1.4 },
      { say: "Your turn. A particle of mass nought point five kilograms on a smooth table is tied to a string of natural length nought point eight metres and modulus twenty newtons. It's pulled out to an extension of nought point four metres and let go. Find its speed when the string goes slack.",
        t: "Your turn: $0.5$ kg on a smooth table; $l = 0.8$ m, $\\lambda = 20$ N; released at $x = 0.4$ m. Find its speed when the string goes slack.",
        do: [{clear: 'all'}, {try: 'Pause the video and try: $0.5$ kg on a smooth table, string $l = 0.8$ m, $\\lambda = 20$ N, released from rest at extension $0.4$ m. Find the speed when the string goes slack.', seconds: 35},
          {draw: [{id: 'tb', seg: [[-2, -1.15], [2, -1.15]], color: 'white'}, {id: 'O', point: [-1.5, -1], label: '$O$', anchor: 'n'}, {id: 'nat', seg: [[0.1, -1.5], [0.1, -0.5]], color: 'muted', dashed: true},
            {id: 'str', seg: [[-1.5, -1], [0.9, -1]], color: 'yellow'}, {id: 'P', point: [0.9, -1], color: 'pink'}, {id: 'xl', label: [0.5, -0.7], text: '$0.4$'}, {id: 'll', label: [-0.7, -0.7], text: '$0.8$'}]}] },
      { say: "The stored energy is twenty times nought point one six over one point six, two joules. All of it becomes kinetic energy: a half times nought point five times v squared is two, so v squared is eight, and v is two root two, about two point eight three metres per second.",
        t: "EPE $= \\frac{20(0.16)}{1.6} = 2$ J $= \\frac12(0.5)v^2$, so $v = 2\\sqrt2 \\approx 2.83$ m s$^{-1}$.",
        do: [{answer: '$v = 2\\sqrt2 \\approx 2.83$ m s$^{-1}$'}, {fade: 'xl'}, {animate: {id: 'P', to: {point: [0.1, -1]}, dur: 1.4}}, {animate: {id: 'str', to: {seg: [[-1.5, -1], [0.1, -1]]}, dur: 1.4}},
          {draw: {id: 'vv', vector: [[0.1, -1.9], [-1.1, -1.9]], color: 'green', label: '$2\\sqrt2$', anchor: 's'}, at: 2.0}], pause: 1.4 },
      { say: "The trap is forgetting the free fall. If you write the drop as x, not one plus x, you've missed the metre it fell before the string went tight.",
        do: [{title: 'Watch out'}, {math: '20x = 40x^2', id: 'x'}, {strike: 'x'}, {clear: 'figure'},
          {draw: [{id: 'c0', seg: [[-1, 0], [1, 0]], color: 'white'}, {id: 'O', point: [0, 0], label: '$O$'}, {id: 'nl', seg: [[-1.2, -1], [1.2, -1]], color: 'muted', dashed: true},
            {id: 'str2', seg: [[0, 0], [0, -2]], color: 'yellow'}, {id: 'P', point: [0, -2], color: 'pink'}, {id: 'bad', seg: [[0.5, -1], [0.5, -2]], color: 'pink'}, {id: 'badl', label: [0.6, -1.5], text: '$x$ only', anchor: 'e', color: 'pink'}]},
          {math: '20(1 + x) = 40x^2', id: 'xr'}, {draw: [{id: 'ok', seg: [[-0.5, 0], [-0.5, -2]], color: 'green'}, {id: 'okl', label: [-0.6, -0.5], text: '$1 + x$', anchor: 'w', color: 'green'}]}] },
      { say: "So: with elastic strings, use energy. Count kinetic, gravitational and elastic energy, and the work done against any resistance.",
        do: [{text: 'Use energy: KE, GPE, EPE, and work against resistance.', id: 'tk', tone: 'accent'}, {box: 'tk'}], pause: 1.6 }
    ] }
  ] };
})();
