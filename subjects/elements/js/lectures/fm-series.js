/* Elements lecture: Series (Pearson Edexcel 9FM0, Core Pure 1 · Ch 3). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-series",
 "viz": [
  "bars",
  {
   "f": "n*(n+1)*(2*n+1)/6",
   "n": 8,
   "l": [
    1,
    2,
    3,
    4,
    5,
    6,
    7,
    8
   ],
   "show": true,
   "yl": "sum of the first n squares"
  }
 ],
 "hook": "So today, we're going to add up long lists of numbers without adding them one at a time. And by the end, you'll be able to find the sum of a hundred squares in a single line. Here's a trick to start with. Write the numbers one to a hundred, and underneath, write them backwards. Every column adds up to a hundred and one, and there are a hundred columns. So twice the sum is a hundred times a hundred and one, and the sum is five thousand and fifty.",
 "ideas": [
  "So where does that trick lead? Well, it gives the first standard result: the sum of r, from one to n, is a half n, times n plus one. There are two more to learn. The sum of r squared is a sixth n, times n plus one, times two n plus one. And the sum of r cubed is a quarter n squared, times n plus one all squared. Here's a nice surprise: that last one is just the square of the first.",
  "So what about something messier, like six r squared minus four r plus five? Sums split up nicely. Pull the constants out to the front, and sum each power on its own. Here's the bit people forget. The sum of the number five, from r equals one to n, is five n, because you're adding five, n times. It isn't just five.",
  "What if the sum doesn't start at one? Say it runs from r equals eleven to twenty. Well, take the sum all the way up to twenty, then subtract the part you don't want, the sum up to ten. In general, you subtract the sum up to k minus one, not up to k. That feels fiddly, but think about it: you want to keep the k th term, so you mustn't take it away.",
  "Last, the tidying up. Exam questions usually say show that the sum equals some factorised form. So take out common factors first, like n and n plus one, which turn up in almost every term. Then simplify what's left inside the bracket. Avoid multiplying everything out; it's slower, and it's easier to get wrong."
 ],
 "trap": "The sum of a constant isn't the constant. The sum of five, from one to n, is five n, because you add five, n times.",
 "examples": [
  {
   "q": "Show that $\\sum_{r=1}^{n} r(r + 1) = \\frac13n(n + 1)(n + 2)$.",
   "steps": [
    "\\sum r^2 + \\sum r = \\tfrac16n(n + 1)(2n + 1) + \\tfrac12n(n + 1)",
    "= \\tfrac16n(n + 1)\\left[(2n + 1) + 3\\right]",
    "= \\tfrac16n(n + 1)(2n + 4) = \\tfrac13n(n + 1)(n + 2)"
   ],
   "a": "\\tfrac13n(n + 1)(n + 2)"
  },
  {
   "q": "Evaluate $\\sum_{r=11}^{20} r^2$.",
   "steps": [
    "\\sum_{1}^{20} r^2 = \\tfrac16(20)(21)(41) = 2870",
    "\\sum_{1}^{10} r^2 = \\tfrac16(10)(11)(21) = 385",
    "2870 - 385 = 2485"
   ],
   "a": "2485"
  },
  {
   "q": "Find $\\sum_{r=1}^{n} (6r^2 - 4r + 5)$ in terms of $n$.",
   "steps": [
    "6 \\cdot \\tfrac16n(n + 1)(2n + 1) - 4 \\cdot \\tfrac12n(n + 1) + 5n",
    "= n(n + 1)(2n + 1) - 2n(n + 1) + 5n",
    "= n\\left[(n + 1)(2n - 1) + 5\\right] = n(2n^2 + n + 4)"
   ],
   "a": "n(2n^2 + n + 4)"
  },
  {
   "q": "Evaluate $\\displaystyle\\sum_{r=1}^{10} r^3$.",
   "steps": [
    "\\tfrac14n^2(n + 1)^2 \\text{ with } n = 10",
    "= \\tfrac14(100)(121) = 3025"
   ],
   "a": "3025"
  },
  {
   "q": "Find $\\displaystyle\\sum_{r=1}^{n} (2r - 1)^2$ in terms of $n$, factorising fully.",
   "steps": [
    "\\sum(4r^2 - 4r + 1) = 4\\sum r^2 - 4\\sum r + n",
    "= \\tfrac23n(n + 1)(2n + 1) - 2n(n + 1) + n",
    "= \\tfrac13n\\left[2(n + 1)(2n + 1) - 6(n + 1) + 3\\right] = \\tfrac13n(4n^2 - 1)",
    "= \\tfrac13n(2n - 1)(2n + 1)"
   ],
   "a": "\\tfrac13n(2n - 1)(2n + 1)"
  },
  {
   "q": "Show that $\\displaystyle\\sum_{r=1}^n r^2(r + 2) = \\tfrac1{12}n(n + 1)(3n^2 + 11n + 4)$.",
   "steps": [
    "\\sum r^3 + 2\\sum r^2 = \\tfrac14n^2(n + 1)^2 + \\tfrac13n(n + 1)(2n + 1)",
    "= \\tfrac1{12}n(n + 1)\\left[3n(n + 1) + 4(2n + 1)\\right]",
    "= \\tfrac1{12}n(n + 1)(3n^2 + 11n + 4)"
   ],
   "a": "\\tfrac1{12}n(n + 1)(3n^2 + 11n + 4)",
   "say": [
    "Expand the bracket to r cubed plus two r squared, and use the two standard results.",
    "Take out a twelfth n, times n plus one, from both terms.",
    "Tidy the square bracket: three n squared plus eleven n plus four."
   ]
  }
 ]
});

/* The video, written by hand (one part per syllabus point, in order): js/vx/build.js plays these parts as the lesson. */
(function () {
  const R = String.raw, B = (say, d, x) => Object.assign({say, do: d || []}, x || {});
  const stairs = [1, 2, 3, 4, 5].map(r => ({rect: [[r - 1, 0], 1, r], fill: true, color: 'blue'}));
  const drop = [1, 2, 3, 4, 5].map(r => ({rect: [[r - 1, 6], 1, 0], fill: true, color: 'yellow', id: 'y' + r}));
  const fall = [1, 2, 3, 4, 5].map(r => ({animate: {id: 'y' + r, to: {rect: [[r - 1, r], 1, 6 - r]}, dur: 1.2}}));
  const T = [0, 1, 3, 6, 10], COLS = ['blue', 'yellow', 'pink', 'green'];
  const ell = k => ({poly: [[0, T[k]], [T[k], T[k]], [T[k], 0], [T[k - 1], 0], [T[k - 1], T[k - 1]], [0, T[k - 1]]], fill: true, color: COLS[k - 1], id: 'L' + k});
  const cols = [];
  for (let r = 1; r <= 12; r++) cols.push({rect: [[r - 1, 0], 1, r * r], fill: true, color: r < 5 ? 'muted' : 'blue'});
  EL.lec.specs['fm-series'].video = {asks: 2, scenes: [
    {part: 'Sigma notation and the sum of r', k: [0], layout: 'split', figure: {view: [-1.2, 6.6, -1.2, 7.2], axes: false, grid: false, equal: true}, beats: [
      B("So today, we're going to add up long lists of numbers in one line, without adding them one at a time. And by the end, you'll be able to sum squares, cubes and messier things, from any starting point, and write the answer fully factorised.", [{title: 'Adding up, the short way'}, {draw: [1, 2, 3, 4, 5].map(r => ({rect: [[r - 1, 0], 1, r], color: 'muted', id: 'pre' + r}))}]),
      B("Let's start with a puzzle. What's one plus two plus three, all the way up to a hundred? You could grind through it. But there's a way that takes about ten seconds.", [{math: R`1 + 2 + 3 + \cdots + 100 = \;?`, id: 'q'}, ...[1, 2, 3, 4, 5].map(r => ({fade: 'pre' + r}))]),
      B("First, some shorthand. This big Greek letter is sigma, for sum. It says: let r run from one up to n, and add up every value you get.", [{math: R`\sum_{r=1}^{n} r = 1 + 2 + 3 + \cdots + n`, id: 'sig', note: 'r runs from 1 up to n'}], {t: R`$\sum_{r=1}^{n} r$ means $1 + 2 + 3 + \cdots + n$.`}),
      B("The r is just a counter. The number underneath says where it starts, and the number on top says where it stops. Call it k or i instead, and nothing changes.", [{highlight: 'sig'}]),
      B("Now a picture. Here's one plus two plus three plus four plus five, drawn as columns of squares. It's a staircase.", [{draw: stairs}]),
      B("Here's the trick. Take a second copy of the staircase, turn it upside down, and drop it in from the top.", [{draw: drop}, ...fall]),
      B("Look at that. The two staircases fit together perfectly into a rectangle. It's five columns wide, and every column is six tall.", [{draw: [{label: [2.5, -0.6], text: R`$n = 5$`}, {label: [-0.7, 3], text: R`$6$`}]}]),
      B("So two copies make five times six, which is thirty. One copy is half of that, fifteen. Check it: one plus two plus three plus four plus five really is fifteen.", [{math: R`2(1 + 2 + 3 + 4 + 5) = 5 \times 6`, id: 'two'}], {t: R`Two copies make $5 \times 6 = 30$, so one copy is $15$.`}),
      B("And nothing there depended on five. With n columns, the rectangle is n wide and n plus one tall. So twice the sum is n times n plus one.", [{math: R`2\sum_{r=1}^{n} r = n(n + 1)`, id: 'gen'}], {t: R`With $n$ columns: $2\sum r = n(n + 1)$.`}),
      B("And that's our first standard result. The sum of r, from one to n, is a half n, times n plus one.", [{math: R`\sum_{r=1}^{n} r = \tfrac12 n(n + 1)`, id: 'res'}, {box: 'res'}], {t: R`$\sum_{r=1}^{n} r = \tfrac12 n(n + 1)$.`, pause: 1.4}),
      B("So why trust it for every n, and not just five? Here's the same argument with no picture. Write the sum forwards, and then backwards underneath.", [{clear: 'board'}, {title: 'Why it always works'}, {math: R`S = 1 + 2 + \cdots + (n - 1) + n`, id: 'f1'}, {math: R`S = n + (n - 1) + \cdots + 2 + 1`, id: 'f2'}]),
      B("Add them column by column. One plus n is n plus one. Two plus n minus one is n plus one again. Every column gives n plus one, and there are n columns.", [{math: R`2S = n(n + 1)`, id: 'f3', note: 'n columns, each n + 1'}, {highlight: 'f3'}], {t: R`Every column adds to $n + 1$, and there are $n$ columns, so $2S = n(n + 1)$.`}),
      B("Let's use it. Find the sum of all the whole numbers from one to forty.", [{clear: 'board'}, {title: 'Example'}, {math: R`\sum_{r=1}^{40} r`, id: 'e0'}]),
      B("The top of the sigma tells us n. Here n is forty, so it's a half, times forty, times forty-one.", [{math: R`= \tfrac12(40)(41)`, id: 'e1'}], {t: R`$n = 40$: $\tfrac12(40)(41)$.`}),
      B("Half of forty is twenty, and twenty times forty-one is eight hundred and twenty.", [{math: R`= 20 \times 41 = 820`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the sum of r from one to sixty.", [{try: R`Pause the video and try: find $\sum_{r=1}^{60} r$.`, seconds: 20}], {t: R`Your turn: find $\sum_{r=1}^{60} r$.`}),
      B("It's a half, times sixty, times sixty-one. That's thirty times sixty-one, which is one thousand eight hundred and thirty.", [{answer: R`\tfrac12(60)(61) = 1830`}], {t: R`$\tfrac12(60)(61) = 30 \times 61 = 1830$.`, pause: 1.4}),
      B("Now the slip to watch for. In the pairing trick, people say there are forty pairs, each adding to forty-one. That gives one thousand six hundred and forty.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\sum_{r=1}^{40} r = 40 \times 41 = 1640`, id: 'bad'}]),
      B("But each pair uses two numbers. Forty numbers make only twenty pairs. So forty times forty-one counts everything twice, and you need half of it.", [{strike: 'bad'}, {math: R`20 \times 41 = 820`, id: 'good', tone: 'good'}]),
      B("So here's the one line to keep. Add the list to itself backwards, and the sum of r, from one to n, is a half n, times n plus one.", [{text: R`Add it to itself backwards: $\displaystyle\sum_{r=1}^{n} r = \tfrac12 n(n + 1)$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The sum of the squares', k: [0], layout: 'split', figure: {view: [0, 7, -10, 140], axes: true, grid: false, equal: false}, beats: [
      B("Now squares. What's one plus four plus nine, all the way up to twenty squared? This time there's no neat staircase that flips into a rectangle. So we'll need a cleverer idea.", [{title: 'The sum of the squares'}, {math: R`1^2 + 2^2 + 3^2 + \cdots + n^2 = \;?`, id: 'q'}]),
      B("Let's look at the running totals first. One. Then one plus four, five. Then fourteen, thirty, fifty-five and ninety-one.", [{draw: {bars: {values: [1, 5, 14, 30, 55, 91], x0: 1, width: 0.7, showValues: true}}}]),
      B("They grow faster and faster, a bit like a cubic. That makes sense: adding up squares should give something like a cube, just as adding up r gave something like n squared.", [{draw: [{fn: 'x^3/3', domain: [0, 6.6], dashed: true, color: 'muted', id: 'cb'}, {label: [1.6, 118], text: R`$\approx \tfrac13 n^3$`, color: 'muted', id: 'cbl'}]}]),
      B("And here's the result. The sum of r squared, from one to n, is a sixth n, times n plus one, times two n plus one.", [{math: R`\sum_{r=1}^{n} r^2 = \tfrac16 n(n + 1)(2n + 1)`, id: 'res'}, {box: 'res'}], {t: R`$\sum_{r=1}^{n} r^2 = \tfrac16 n(n + 1)(2n + 1)$.`, pause: 1.4}),
      B("Watch the curve of that cubic. It passes through the top of every single bar.", [{fade: 'cb'}, {fade: 'cbl'}, {draw: {fn: 'x*(x+1)*(2*x+1)/6', domain: [0, 6.6], color: 'yellow', id: 'c'}}]),
      B("Check one by hand. Put n equals three: a sixth, times three, times four, times seven. That's eighty-four over six, which is fourteen. Yes.", [{math: R`n = 3:\ \tfrac16(3)(4)(7) = 14`, id: 'ck'}], {t: R`$n = 3$: $\tfrac16(3)(4)(7) = 14$.`}),
      B("So where does it come from? Here's a beautiful trick. Look at r plus one, all cubed, minus r cubed.", [{clear: 'all'}, {title: 'Why it is true'}, {math: R`(r + 1)^3 - r^3 = 3r^2 + 3r + 1`, id: 'd0'}, {draw: [{rect: [[1, 1], 1.2, 7], fill: true, color: 'blue', id: 't1'}, {label: [0.75, 8], text: R`$2^3$`, anchor: 'w'}]}], {t: R`Look at $(r + 1)^3 - r^3$.`}),
      B("Expand the bracket: r cubed, plus three r squared, plus three r, plus one. The r cubed cancels, and three r squared plus three r plus one is left.", [{highlight: 'd0'}, {highlight: 't1'}, {draw: {label: [2.4, 4.5], text: R`$7$`, anchor: 'e'}}]),
      B("Now write that line for r equals one, two, three, all the way to n. Then add every line up.", [{table: [['$r$', 'left side', 'right side'], ['$1$', '$2^3 - 1^3$', '$3(1)^2 + 3(1) + 1$'], ['$2$', '$3^3 - 2^3$', '$3(2)^2 + 3(2) + 1$'], ['$\\vdots$', '$\\vdots$', '$\\vdots$'], ['$n$', '$(n + 1)^3 - n^3$', '$3n^2 + 3n + 1$']]}, {draw: [{rect: [[1, 8], 1.2, 19], fill: true, color: 'yellow'}, {rect: [[1, 27], 1.2, 37], fill: true, color: 'pink'}, {rect: [[1, 64], 1.2, 61], fill: true, color: 'green'}, {label: [0.75, 27], text: R`$3^3$`, anchor: 'w'}, {label: [0.75, 64], text: R`$4^3$`, anchor: 'w'}, {label: [0.75, 125], text: R`$5^3$`, anchor: 'w'}]}]),
      B("On the left, almost everything cancels. Two cubed appears once with a plus and once with a minus, and so does three cubed, all the way along. Only n plus one, cubed, minus one survives.", [{math: R`(n + 1)^3 - 1`, id: 'd1'}, {draw: [{seg: [[2.4, 1], [2.4, 125]], arrow: true, color: 'white', id: 'tot'}, {label: [2.55, 70], text: R`$5^3 - 1$`, anchor: 'e'}]}]),
      B("On the right, we get three times the sum of r squared, plus three times the sum of r, plus n, because we added one, n times.", [{replace: 'd1', math: R`(n + 1)^3 - 1 = 3\sum r^2 + 3\sum r + n`}, {draw: [{rect: [[4, 1], 1.2, 90], fill: true, color: 'blue'}, {rect: [[4, 91], 1.2, 30], fill: true, color: 'pink'}, {rect: [[4, 121], 1.2, 4], fill: true, color: 'green'}, {label: [5.35, 46], text: R`$3(30)$`, anchor: 'e'}, {label: [5.35, 106], text: R`$3(10)$`, anchor: 'e'}, {label: [5.35, 131], text: R`$4$`, anchor: 'e'}]}], {t: R`$(n + 1)^3 - 1 = 3\sum r^2 + 3\sum r + n$.`}),
      B("We already know the sum of r. So the only unknown is the sum of the squares, and we can make it the subject.", [{clear: 'board'}, {math: R`3\sum r^2 = (n + 1)^3 - 1 - n - \tfrac32 n(n + 1)`, id: 'd2'}]),
      B("Here's a neat bit. n plus one, cubed, minus one, minus n, factorises to n, times n plus one, times n plus two. So everything has a factor n times n plus one.", [{math: R`= n(n + 1)(n + 2) - \tfrac32 n(n + 1)`, id: 'd3'}], {t: R`$(n + 1)^3 - 1 - n = n(n + 1)(n + 2)$.`}),
      B("Take it out. Inside the bracket, n plus two, minus three halves, is n plus a half. And that's a half of two n plus one.", [{math: R`= \tfrac12 n(n + 1)(2n + 1)`, id: 'd4'}]),
      B("Divide by three, and there's the formula. It isn't magic. It falls out of a sum where almost everything cancels.", [{math: R`\sum r^2 = \tfrac16 n(n + 1)(2n + 1)`, id: 'd5'}, {box: 'd5'}], {pause: 1.4}),
      B("Let's use it. Find the sum of the first twenty squares.", [{clear: 'all'}, {title: 'Example'}, {math: R`\sum_{r=1}^{20} r^2`, id: 'e0'}]),
      B("Here n is twenty. So it's a sixth, times twenty, times twenty-one, times forty-one.", [{math: R`= \tfrac16(20)(21)(41)`, id: 'e1'}], {t: R`$\tfrac16(20)(21)(41)$.`}),
      B("Cancel before you multiply. Twenty-one over six isn't whole, but twenty times twenty-one is four hundred and twenty, and that over six is seventy. Then seventy times forty-one is two thousand eight hundred and seventy.", [{math: R`= 70 \times 41 = 2870`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the sum of r squared from one to thirty.", [{try: R`Pause the video and try: find $\sum_{r=1}^{30} r^2$.`, seconds: 25}], {t: R`Your turn: find $\sum_{r=1}^{30} r^2$.`}),
      B("It's a sixth, times thirty, times thirty-one, times sixty-one. Thirty over six is five, and five times thirty-one times sixty-one is nine thousand four hundred and fifty-five.", [{answer: R`\tfrac16(30)(31)(61) = 9455`}], {t: R`$\tfrac16(30)(31)(61) = 5 \times 31 \times 61 = 9455$.`, pause: 1.4}),
      B("Now the mistake. It's tempting to think the sum of the squares is the square of the sum. It isn't. For n equals three, the squares add to fourteen, but the sum squared is six squared, thirty-six.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\sum r^2 = \Big(\sum r\Big)^2`, id: 'bad'}, {strike: 'bad'}, {text: R`$n = 3$: $1 + 4 + 9 = 14$, but $6^2 = 36$.`, tone: 'muted'}, {draw: {bars: {values: [14, 36], labels: [R`$\sum r^2$`, R`$(\sum r)^2$`], x0: 2, width: 1.2, showValues: true}}}]),
      B("So here's the takeaway. The sum of the squares is a sixth n, times n plus one, times two n plus one, and it comes from a sum that cancels down.", [{text: R`$\displaystyle\sum_{r=1}^{n} r^2 = \tfrac16 n(n + 1)(2n + 1)$, from a sum that cancels.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'The sum of the cubes', k: [0], layout: 'split', figure: {view: [-1, 11.2, -1.4, 11], axes: false, grid: false, equal: true}, beats: [
      B("Now cubes. And there's a lovely surprise waiting here. Let's start by working out a few totals and see if anything jumps out.", [{title: 'The sum of the cubes'}, {table: [['$n$', '$\\sum r$', '$\\sum r^3$'], ['$1$', '$1$', '$1$'], ['$2$', '$3$', '$9$'], ['$3$', '$6$', '$36$'], ['$4$', '$10$', '$100$']], id: 'tb'}]),
      B("Look at the last column. One, nine, thirty-six, a hundred. They're all square numbers.", [{highlight: 'tb'}, {math: R`1 = 1^2, \ \ 9 = 3^2, \ \ 36 = 6^2, \ \ 100 = 10^2`, id: 'sqs'}]),
      B("And not just any squares. One squared, three squared, six squared, ten squared. They're the squares of the middle column, the sums of r.", [{math: R`1, 3, 6, 10 = \sum r`, id: 'mid', note: 'the middle column'}, {highlight: 'mid'}]),
      B("So the sum of the cubes is the square of the sum of r. That's a half n, times n plus one, all squared. Or, written out, a quarter n squared, times n plus one, squared.", [{math: R`\sum_{r=1}^{n} r^3 = \left(\tfrac12 n(n + 1)\right)^2 = \tfrac14 n^2(n + 1)^2`, id: 'res'}, {box: 'res'}], {t: R`$\sum r^3 = \left(\tfrac12 n(n + 1)\right)^2 = \tfrac14 n^2(n + 1)^2$.`, pause: 1.4}),
      B("So why on earth would that be true? Here's a picture. Draw a square whose side is one plus two plus three plus four. That's ten.", [{draw: [{rect: [[0, 0], 10, 10], color: 'white', id: 'sq'}, {label: [5, -0.7], text: R`$1 + 2 + 3 + 4 = 10$`}]}]),
      B("Now cut it into L shapes, starting from the corner. The first piece is a one by one square. Its area is one, which is one cubed.", [{draw: {rect: [[0, 0], 1, 1], fill: true, color: 'blue', id: 'L1'}}]),
      B("The next L grows the square from side one to side three. Its area is nine minus one, which is eight. That's two cubed.", [{draw: [ell(2), {label: [2, 2], text: R`$2^3$`}]}]),
      B("The next grows it from three to six. Thirty-six minus nine is twenty-seven, three cubed. And the last, from six to ten, is a hundred minus thirty-six. Sixty-four, four cubed.", [{draw: [ell(3), {label: [4.5, 4.5], text: R`$3^3$`}, ell(4), {label: [8, 8], text: R`$4^3$`}]}]),
      B("So the whole square, ten squared, is made of one cubed, plus two cubed, plus three cubed, plus four cubed.", [{math: R`1^3 + 2^3 + 3^3 + 4^3 = 10^2`, id: 'p'}]),
      B("Does every L come out as a cube? Let's check. Call the sum up to k, T k. The L for k is the square of side T k, minus the square of side T k minus one.", [{clear: 'board'}, {title: 'Why every piece is a cube'}, {math: R`T_k^2 - T_{k-1}^2 = (T_k - T_{k-1})(T_k + T_{k-1})`, id: 'd0'}], {t: R`The $L$ for $k$ has area $T_k^2 - T_{k-1}^2$, where $T_k = \tfrac12 k(k + 1)$.`}),
      B("It's a difference of two squares, so factorise it. The first bracket is just k, the last number we added on.", [{math: R`T_k - T_{k-1} = k`, id: 'd1'}], {t: R`$T_k - T_{k-1} = k$.`}),
      B("And the second bracket? A half k, k plus one, plus a half k, k minus one. That's a half k, times two k, which is k squared.", [{math: R`T_k + T_{k-1} = \tfrac12 k\big((k + 1) + (k - 1)\big) = k^2`, id: 'd2'}], {t: R`$T_k + T_{k-1} = \tfrac12 k(2k) = k^2$.`}),
      B("So every L has area k times k squared, which is k cubed. The cubes stack up exactly into a square. That's the proof.", [{math: R`\text{area of the } L = k \times k^2 = k^3`, id: 'd3'}, {box: 'd3'}], {pause: 1.4}),
      B("Let's use it. Find the sum of the cubes from one to twelve.", [{clear: 'board'}, {title: 'Example'}, {math: R`\sum_{r=1}^{12} r^3`, id: 'e0'}]),
      B("The quickest way is to find the sum of r first, then square it. A half, times twelve, times thirteen, is seventy-eight.", [{math: R`\tfrac12(12)(13) = 78`, id: 'e1'}], {t: R`$\tfrac12(12)(13) = 78$.`}),
      B("And seventy-eight squared is six thousand and eighty-four.", [{math: R`\sum_{r=1}^{12} r^3 = 78^2 = 6084`, id: 'e2'}, {box: 'e2'}], {pause: 1.2}),
      B("Your turn. Pause the video, and find the sum of the cubes from one to nine.", [{try: R`Pause the video and try: find $\sum_{r=1}^{9} r^3$.`, seconds: 20}], {t: R`Your turn: find $\sum_{r=1}^{9} r^3$.`}),
      B("The sum of r up to nine is forty-five. And forty-five squared is two thousand and twenty-five.", [{answer: R`45^2 = 2025`}], {t: R`$\tfrac12(9)(10) = 45$, and $45^2 = 2025$.`, pause: 1.4}),
      B("The mistake here is dropping a square. People write a quarter n squared, times n plus one, with no square on the n plus one. Try n equals two: that gives three, but one plus eight is nine.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\sum r^3 = \tfrac14 n^2(n + 1)`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac14 n^2(n + 1)^2`, id: 'good', note: 'both factors squared'}]),
      B("So here's the takeaway. The sum of the cubes is the square of the sum of r. Remember it that way, and you can't lose a square.", [{text: R`$\displaystyle\sum r^3 = \Big(\sum r\Big)^2 = \tfrac14 n^2(n + 1)^2$`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Splitting a sum', k: [1], layout: 'split', figure: {view: [0, 7.4, -1.2, 8.4], axes: true, grid: false, equal: false}, beats: [
      B("So far we can sum r, r squared and r cubed. But exam questions ask for things like the sum of three r squared, plus r, minus two. So how do we handle that?", [{title: 'Splitting a sum'}, {math: R`\sum_{r=1}^{n} (3r^2 + r - 2)`, id: 'q'}], {t: R`How do we find $\sum_{r=1}^{n} (3r^2 + r - 2)$?`}),
      B("Well, write the sum out. Every term has a three r squared piece, an r piece, and a minus two.", [{math: R`(3 \cdot 1^2 + 1 - 2) + (3 \cdot 2^2 + 2 - 2) + \cdots + (3n^2 + n - 2)`, id: 'w'}]),
      B("Addition doesn't care about order. So gather all the three r squared pieces together, then all the r pieces, then all the minus twos.", [{highlight: 'w'}]),
      B("And the three in front of every square is a common factor, so it comes out to the front.", [{math: R`= 3\sum r^2 + \sum r - \sum 2`, id: 'w2'}], {t: R`$= 3\sum r^2 + \sum r - \sum 2$.`}),
      B("That's the rule. A sum splits over plus and minus, and constants come out in front.", [{math: R`\sum (ar^2 + br + c) = a\sum r^2 + b\sum r + cn`, id: 'res'}, {box: 'res'}], {t: R`$\sum (ar^2 + br + c) = a\sum r^2 + b\sum r + cn$.`, pause: 1.4}),
      B("But wait, where did that c n come from? Let's see it. Here's the sum of five, from r equals one to six. There's no r in it, so every term is just five.", [{draw: {bars: {values: [5, 5, 5, 5, 5, 5], x0: 1, width: 0.9, showValues: true}}}], {t: R`$\sum_{r=1}^{6} 5$: every term is $5$.`}),
      B("So you're adding five, six times. That's a rectangle six wide and five tall, so thirty.", [{draw: [{rect: [[0.55, 0], 6, 5], color: 'yellow', id: 'box'}, {label: [3.55, 6.1], text: R`$6 \times 5 = 30$`}]}]),
      B("In general, the sum of a constant c, from one to n, is c times n. Not just c.", [{math: R`\sum_{r=1}^{n} c = cn`, id: 'cn'}, {box: 'cn'}], {t: R`$\sum_{r=1}^{n} c = cn$.`, pause: 1.2}),
      B("Let's start small. Find the sum of two r minus one, from one to n.", [{clear: 'all'}, {title: 'Example 1'}, {math: R`\sum_{r=1}^{n} (2r - 1)`, id: 'a0'}, {draw: {bars: {values: [1, 3, 5, 7], x0: 1, width: 0.7, showValues: true}, id: 'odd'}}]),
      B("Split it: two times the sum of r, minus the sum of one.", [{math: R`= 2\sum r - \sum 1`, id: 'a1'}]),
      B("The sum of r is a half n, times n plus one. And the sum of one is n, because we add one, n times.", [{math: R`= 2 \cdot \tfrac12 n(n + 1) - n`, id: 'a2'}]),
      B("The two and the half cancel. That leaves n squared plus n, minus n, which is just n squared.", [{math: R`= n^2 + n - n = n^2`, id: 'a3'}, {box: 'a3'}], {pause: 1.2}),
      B("So the odd numbers always add up to a square. One plus three is four. Plus five is nine. Plus seven is sixteen. Nice.", [{fade: 'odd'}, {draw: [{rect: [[1.5, 0], 1, 1], fill: true, color: 'blue', label: '$1$'}, {poly: [[1.5, 1], [1.5, 2], [3.5, 2], [3.5, 0], [2.5, 0], [2.5, 1]], fill: true, color: 'yellow'}, {label: [3, 1.5], text: '$3$'}, {poly: [[1.5, 2], [1.5, 3], [4.5, 3], [4.5, 0], [3.5, 0], [3.5, 2]], fill: true, color: 'pink'}, {label: [4, 2.5], text: '$5$'}, {poly: [[1.5, 3], [1.5, 4], [5.5, 4], [5.5, 0], [4.5, 0], [4.5, 3]], fill: true, color: 'green'}, {label: [5, 3.5], text: '$7$'}, {label: [3.5, 5], text: R`$1 + 3 + 5 + 7 = 4^2$`}]}]),
      B("Now the one we started with: three r squared, plus r, minus two.", [{clear: 'all'}, {title: 'Example 2'}, {math: R`\sum_{r=1}^{n} (3r^2 + r - 2)`, id: 'b0'}]),
      B("Split it and use the standard results. Three times a sixth is a half, and the sum of two is two n.", [{math: R`= \tfrac12 n(n + 1)(2n + 1) + \tfrac12 n(n + 1) - 2n`, id: 'b1'}], {t: R`$= \tfrac12 n(n + 1)(2n + 1) + \tfrac12 n(n + 1) - 2n$.`}),
      B("Every term has a factor of n, so take out a half n. The last term, two n, leaves four inside, because a half n times four is two n.", [{math: R`= \tfrac12 n\left[(n + 1)(2n + 1) + (n + 1) - 4\right]`, id: 'b2'}]),
      B("Inside, two n squared plus three n plus one, plus n plus one, minus four, is two n squared plus four n minus two. Take out the two.", [{math: R`= \tfrac12 n(2n^2 + 4n - 2) = n(n^2 + 2n - 1)`, id: 'b3'}, {box: 'b3'}], {pause: 1.2}),
      B("Always check with n equals one. The first term is three plus one minus two, which is two. And the formula gives one times two, which is two. Good.", [{math: R`n = 1: \ \ 3 + 1 - 2 = 2, \quad 1(1 + 2 - 1) = 2`, id: 'ck'}, {highlight: 'b3'}]),
      B("Your turn. Pause the video, and find the sum of six r squared plus two, from one to n, as simply as you can.", [{try: R`Pause the video and try: find $\sum_{r=1}^{n} (6r^2 + 2)$.`, seconds: 35}], {t: R`Your turn: find $\sum_{r=1}^{n} (6r^2 + 2)$.`}),
      B("Six times a sixth is one, so the first part is n, times n plus one, times two n plus one. The twos give two n. Take out n, and you get n, times two n squared plus three n plus three.", [{answer: R`n(n + 1)(2n + 1) + 2n = n(2n^2 + 3n + 3)`}], {t: R`$n(n + 1)(2n + 1) + 2n = n(2n^2 + 3n + 3)$.`, pause: 1.4}),
      B("Now the big mistake. Sums split over plus and minus, but never over times. The sum of r times r plus one is not the sum of r times the sum of r plus one.", [{clear: 'board'}, {title: 'The common mistake'}, {math: R`\sum r(r + 1) = \sum r \times \sum (r + 1)`, id: 'bad'}, {strike: 'bad'}]),
      B("Expand the product first, into r squared plus r, and then split it.", [{math: R`\sum r(r + 1) = \sum r^2 + \sum r`, id: 'good'}]),
      B("So here's the takeaway. Expand, then split over plus and minus, pull out the constants, and remember a constant sums to itself times n.", [{text: R`Expand, split, pull constants out, and $\sum_{r=1}^{n} c = cn$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: "Sums that don't start at one", k: [2], layout: 'split', figure: {view: [-0.6, 12.6, -18, 150], axes: false, grid: false, equal: false}, beats: [
      B("What if a sum doesn't start at one? Say we want the squares from five squared up to twelve squared. All our formulas start at one.", [{title: "Sums that don't start at one"}, {math: R`\sum_{r=5}^{12} r^2 = 5^2 + 6^2 + \cdots + 12^2`, id: 'q'}]),
      B("Picture the terms as columns, from r equals one to twelve. We only want the blue ones, from five onwards.", [{draw: [...cols, {label: [8, -9], text: R`$r = 5$ to $12$`}, {label: [2, -9], text: R`$1$ to $4$`}]}]),
      B("We can't sum the blue ones directly. But we can sum all twelve, and then take away the grey ones we don't want.", [{draw: [{rect: [[-0.15, 0], 4.3, 22], color: 'pink', dashed: true, id: 'gr'}, {label: [2, 34], text: 'take away', color: 'pink'}]}]),
      B("And here's the key question. Which ones are grey? One to four. Not one to five, because five is a term we're keeping.", [{math: R`\sum_{r=5}^{12} = \sum_{r=1}^{12} - \sum_{r=1}^{4}`, id: 'id'}], {t: R`$\sum_{r=5}^{12} = \sum_{r=1}^{12} - \sum_{r=1}^{4}$.`}),
      B("So in general, to sum from k to n, take the sum up to n and subtract the sum up to k minus one.", [{math: R`\sum_{r=k}^{n} f(r) = \sum_{r=1}^{n} f(r) - \sum_{r=1}^{k-1} f(r)`, id: 'res'}, {box: 'res'}], {t: R`$\sum_{r=k}^{n} f(r) = \sum_{r=1}^{n} f(r) - \sum_{r=1}^{k-1} f(r)$.`, pause: 1.4}),
      B("Here's a quick way to be sure. Count the terms. From five to twelve there are eight. Twelve minus four is eight. Twelve minus five would be seven, one short.", [{math: R`5, 6, \ldots, 12: \quad 12 - 5 + 1 = 8 \text{ terms}`, id: 'cnt', note: 'from k to n: n - k + 1'}], {t: R`From $k$ to $n$ there are $n - k + 1$ terms: from $5$ to $12$, that's $8$.`}),
      B("Let's finish it. The sum of the squares up to twelve is a sixth, times twelve, times thirteen, times twenty-five. That's six hundred and fifty.", [{clear: 'board'}, {title: 'Example'}, {math: R`\sum_{r=1}^{12} r^2 = \tfrac16(12)(13)(25) = 650`, id: 'e1'}], {t: R`$\sum_{r=1}^{12} r^2 = \tfrac16(12)(13)(25) = 650$.`}),
      B("The squares up to four are one, four, nine and sixteen, which make thirty. Or use the formula: a sixth, times four, times five, times nine.", [{math: R`\sum_{r=1}^{4} r^2 = \tfrac16(4)(5)(9) = 30`, id: 'e2'}, {highlight: 'gr'}], {t: R`$\sum_{r=1}^{4} r^2 = \tfrac16(4)(5)(9) = 30$.`}),
      B("So the sum from five to twelve is six hundred and fifty, minus thirty. Six hundred and twenty.", [{math: R`\sum_{r=5}^{12} r^2 = 650 - 30 = 620`, id: 'e3'}, {box: 'e3'}], {pause: 1.2}),
      B("The limits can be in terms of n, too. Find the sum of r, from n plus one to two n.", [{clear: 'all'}, {title: 'Limits in terms of n'}, {math: R`\sum_{r=n+1}^{2n} r`, id: 'm0'}, {draw: [...[1, 2, 3, 4, 5, 6, 7, 8].map(r => ({rect: [[(r - 1) * 1.5, 0], 1.3, 15 * r], fill: true, color: r <= 4 ? 'muted' : 'blue'})), {label: [2.9, -9], text: R`$1$ to $n$`}, {label: [8.9, -9], text: R`$n + 1$ to $2n$`}]}]),
      B("The top limit is two n, so in the formula, replace n by two n. And the bit to remove stops at n, one below n plus one.", [{math: R`= \tfrac12(2n)(2n + 1) - \tfrac12 n(n + 1)`, id: 'm1'}], {t: R`$= \tfrac12(2n)(2n + 1) - \tfrac12 n(n + 1)$.`}),
      B("Take out a half n. Inside, that's two times two n plus one, minus n plus one, which is three n plus one.", [{math: R`= \tfrac12 n\left[2(2n + 1) - (n + 1)\right] = \tfrac12 n(3n + 1)`, id: 'm2'}, {box: 'm2'}], {pause: 1.2}),
      B("Check with n equals one: the sum runs from two to two, so it's just two. And a half, times one, times four, is two. Good.", [{math: R`n = 1: \ \ \sum_{r=2}^{2} r = 2, \quad \tfrac12(1)(4) = 2`, id: 'ck'}]),
      B("Your turn. Pause the video, and find the sum of r cubed from ten to twenty.", [{clear: 'all'}, {try: R`Pause the video and try: find $\sum_{r=10}^{20} r^3$.`, seconds: 30}], {t: R`Your turn: find $\sum_{r=10}^{20} r^3$.`}),
      B("The sum of r up to twenty is two hundred and ten, so the cubes up to twenty make two hundred and ten squared, forty-four thousand one hundred. Up to nine, it's forty-five squared, two thousand and twenty-five. Subtract, and you get forty-two thousand and seventy-five.", [{answer: R`210^2 - 45^2 = 44100 - 2025 = 42075`}], {t: R`$210^2 - 45^2 = 44100 - 2025 = 42075$.`, pause: 1.4}),
      B("The common mistake is taking away one term too many. For five to twelve, people subtract the sum up to five. Six hundred and fifty minus fifty-five is five hundred and ninety-five, and five squared has gone missing.", [{title: 'The common mistake'}, {math: R`\sum_{r=5}^{12} r^2 = 650 - \sum_{r=1}^{5} r^2 = 595`, id: 'bad'}, {strike: 'bad'}, {draw: [...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(r => ({rect: [[r - 1, 0], 1, r * r], fill: true, color: r < 5 ? 'muted' : r === 5 ? 'pink' : 'blue', id: 'm' + r})), {label: [4.5, 45], text: R`$5^2$ lost`, color: 'pink'}]}, {highlight: 'm5'}]),
      B("So here's the takeaway. To start at k, subtract the sum up to k minus one, so you keep the k th term.", [{text: R`Start at $k$: subtract the sum up to $k - 1$.`, id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]},
    {part: 'Show that: factorise fully', k: [3, 1], layout: 'split', figure: {view: [0, 8.5, 0, 6], axes: false, grid: false, equal: false}, beats: [
      B("Exam questions rarely just say find the sum. They say, show that it equals some neat factorised form. And how you tidy up decides whether it takes three lines or a whole page.", [{title: 'Show that: factorise fully'}, {draw: [{rect: [[0.5, 1.5], 7.5, 3], color: 'muted', dashed: true, id: 'pv'}, {label: [4.25, 3], text: R`$\tfrac16 n(n + 1)(\ldots)$`, color: 'muted', id: 'pvl'}]}]),
      B("Here's one. Show that the sum of r times r plus two, from one to n, equals a sixth n, times n plus one, times two n plus seven.", [{fade: 'pv'}, {fade: 'pvl'}, {math: R`\text{Show that } \sum_{r=1}^{n} r(r + 2) = \tfrac16 n(n + 1)(2n + 7)`, id: 'q'}], {t: R`Show that $\sum_{r=1}^{n} r(r + 2) = \tfrac16 n(n + 1)(2n + 7)$.`}),
      B("First, expand the product. Remember, sums don't split over times.", [{math: R`\sum (r^2 + 2r) = \sum r^2 + 2\sum r`, id: 's1'}]),
      B("Next, substitute the standard results. Two times a half n, n plus one, is just n, times n plus one.", [{math: R`= \tfrac16 n(n + 1)(2n + 1) + n(n + 1)`, id: 's2'}, {draw: [{rect: [[0.5, 1.5], 5, 3], fill: true, color: 'blue', id: 'ra', label: R`$\tfrac16 n(n + 1)(2n + 1)$`}, {rect: [[5.7, 1.5], 2.3, 3], fill: true, color: 'pink', id: 'rb', label: R`$n(n + 1)$`}]}], {t: R`$= \tfrac16 n(n + 1)(2n + 1) + n(n + 1)$.`}),
      B("Now, don't multiply out. Look at the target: it has n and n plus one as factors. Both of our terms have them too. So take out a sixth n, times n plus one.", [{math: R`= \tfrac16 n(n + 1)\left[(2n + 1) + 6\right]`, id: 's3'}, {fade: 'ra'}, {fade: 'rb'}, {draw: [{rect: [[0.5, 1.5], 5, 3], fill: true, color: 'blue', id: 'rc', label: R`$2n + 1$`}, {rect: [[5.5, 1.5], 2.5, 3], fill: true, color: 'pink', id: 'rd', label: R`$6$`}, {label: [4.25, 5.2], text: R`height $\tfrac16 n(n + 1)$`}]}]),
      B("Careful with the second term. Taking out a sixth leaves six inside, not one. A sixth times six gives back the one we had.", [{highlight: 's3'}, {highlight: 'rd'}]),
      B("Simplify the bracket, two n plus one plus six, and we're there.", [{math: R`= \tfrac16 n(n + 1)(2n + 7)`, id: 's4'}, {box: 's4'}, {draw: [{rect: [[0.5, 1.5], 7.5, 3], color: 'yellow', id: 'all'}, {seg: [[0.5, 0.9], [8, 0.9]], color: 'yellow'}, {label: [4.25, 0.45], text: R`$2n + 7$`, color: 'yellow'}]}], {pause: 1.4}),
      B("So why bother factorising early? Because if you multiply everything out, you get a cubic, and then you have to factorise it back again. That's slower, and full of chances to slip.", [{fade: 's1'}, {fade: 's2'}, {math: R`\text{expanded: } \tfrac16(2n^3 + 9n^2 + 7n) \ \text{then factorise back}`, id: 'ex'}, {strike: 'ex'}]),
      B("And check with n equals one. The sum is one times three, which is three. The formula gives a sixth, times one, times two, times nine, which is three. Good.", [{math: R`n = 1: \ \ 1 \times 3 = 3, \quad \tfrac16(1)(2)(9) = 3`, id: 'ck'}]),
      B("Your turn. Pause the video, and show that the sum of r plus one, times r minus one, from one to n, is a sixth n, times n minus one, times two n plus five.", [{clear: 'all'}, {try: R`Pause the video and try: show that $\displaystyle\sum_{r=1}^{n} (r + 1)(r - 1) = \tfrac16 n(n - 1)(2n + 5)$.`, seconds: 45}], {t: R`Your turn: show that $\sum_{r=1}^{n} (r + 1)(r - 1) = \tfrac16 n(n - 1)(2n + 5)$.`}),
      B("Expand to r squared minus one. That sums to a sixth n, n plus one, two n plus one, minus n. Take out a sixth n: inside you get two n squared plus three n plus one, minus six. That's two n squared plus three n minus five, which factorises to n minus one, times two n plus five.", [{answer: R`\tfrac16 n\left[(n + 1)(2n + 1) - 6\right] = \tfrac16 n(2n^2 + 3n - 5) = \tfrac16 n(n - 1)(2n + 5)`}], {t: R`$\tfrac16 n(n + 1)(2n + 1) - n = \tfrac16 n(2n^2 + 3n - 5) = \tfrac16 n(n - 1)(2n + 5)$.`, pause: 1.4}),
      B("Here's the slip that costs the mark. When people take out a sixth n, times n plus one, they leave a one inside for the second term, instead of a six.", [{title: 'The common mistake'}, {math: R`\tfrac16 n(n + 1)\left[(2n + 1) + 1\right]`, id: 'bad'}, {strike: 'bad'}, {math: R`\tfrac16 n(n + 1)\left[(2n + 1) + 6\right]`, id: 'good', note: 'one sixth of 6 is 1'}, {draw: [{rect: [[0.5, 1.5], 5, 3], fill: true, color: 'blue', label: R`$2n + 1$`}, {rect: [[5.5, 1.5], 2.5, 3], fill: true, color: 'pink', label: R`$6$`, id: 'six'}, {label: [4.25, 5.2], text: R`height $\tfrac16 n(n + 1)$`}]}, {highlight: 'six'}]),
      B("So here's the takeaway. Expand, substitute, then take out the common factors straight away, and check your answer with n equals one.", [{text: 'Expand, substitute, take out common factors, then check $n = 1$.', id: 'take'}, {box: 'take'}], {pause: 1.4})
    ]}
  ]};
})();
