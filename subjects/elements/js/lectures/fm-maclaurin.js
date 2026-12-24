/* Elements lecture: Series (Pearson Edexcel 9FM0, Core Pure 2 · Ch 2). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "fm-maclaurin",
 "viz": [
  "plot",
  {
   "f": [
    "sin(x)",
    "x",
    "x-x^3/6",
    "x-x^3/6+x^5/120"
   ],
   "x": [
    -4,
    4
   ],
   "y": [
    -2,
    2
   ],
   "sx": 1,
   "sy": 1,
   "c": [
    "#2997ff",
    "rgba(255,214,10,.6)",
    "rgba(255,55,95,.7)",
    "#64d2ff"
   ]
  }
 ],
 "iv": {
  "0": [
   "bars",
   {
    "f": "1-1/(n+1)",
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
    "max": 1.1,
    "yl": "partial sums approach 1"
   }
  ]
 },
 "hook": "So today, we're going to see how an infinite sum can behave exactly like a familiar function. And by the end, you'll be able to write sine x, or e to the x, as a polynomial that goes on forever. Have a look at this graph. The blue curve is sine x, and each new coloured curve is a polynomial with one more term. Near zero, they hug the sine curve more and more tightly. These series are named after the Scottish mathematician Colin Maclaurin, who used them in 1742. But first, a neat way to make a long sum collapse.",
 "ideas": [
  "So how can a sum collapse? Suppose each term can be written as f of r, minus f of r plus one. Write the first few lines and the last few lines out in full. Have a look: each positive part cancels with a negative part in the next line. Almost everything vanishes, and you're left with the first piece at the top and the last piece at the bottom. That's the method of differences.",
  "Usually the terms don't come split up for you. So use partial fractions first. For example, two over r times r plus two splits into one over r, minus one over r plus two. Now the cancelling happens two lines apart. So two terms survive at the start, and two at the end. Write out enough lines that you can see exactly which ones are left.",
  "Now Maclaurin series. The idea is to build a polynomial that matches a function at zero: the same value, the same gradient, the same second derivative, and so on forever. So find f of nought, f dash of nought, f double dash of nought, and keep going. The coefficient of x to the r is the r th derivative at zero, divided by r factorial. Why the factorial? Because differentiating x to the r, r times, gives r factorial, so we divide it back out.",
  "Exam questions often ask for the general term, the r th one. So look for a pattern in the derivatives. For e to the minus x, the derivatives at zero go minus one, plus one, minus one, and so on. So the general term is minus one to the r, times x to the r, over r factorial. A power of minus one is the standard way to show signs that alternate.",
  "Some series are worth knowing by heart, even though they're in the formula book. e to the x is one plus x plus x squared over two factorial, and so on. l n of one plus x is x minus x squared over two plus x cubed over three, with alternating signs and no factorials. Sine x has only odd powers, and cos x has only even powers. That matches their graphs: sine is an odd function, and cos is even.",
  "But here's the catch: a series isn't always valid. The series for e to the x, sine x and cos x work for every x. But l n of one plus x only works when x is bigger than minus one and at most one. And the binomial series, for one plus x to the n, needs the modulus of x to be less than one, unless n is a positive whole number. Outside those ranges, the terms grow instead of shrinking, and the sum makes no sense.",
  "So what about e to the two x, or e to the x times sine x? Don't differentiate from scratch; that's slow, and easy to get wrong. Substitute into a series you know: for e to the two x, just replace x with two x. For a product, multiply the two series together, keeping only the powers you need. And remember the range changes too: l n of one plus two x needs two x in the valid range."
 ],
 "trap": "The series for l n of one plus x is valid only when x is bigger than minus one and less than or equal to one. Always check the range after you substitute.",
 "examples": [
  {
   "q": "Use the method of differences to find $\\sum_{r=1}^n \\frac{1}{r(r + 1)}$.",
   "steps": [
    "\\dfrac{1}{r(r + 1)} = \\dfrac1r - \\dfrac{1}{r + 1}",
    "\\left(1 - \\tfrac12\\right) + \\left(\\tfrac12 - \\tfrac13\\right) + \\cdots + \\left(\\tfrac1n - \\tfrac{1}{n + 1}\\right)",
    "= 1 - \\dfrac{1}{n + 1} = \\dfrac{n}{n + 1}"
   ],
   "a": "\\dfrac{n}{n + 1}"
  },
  {
   "q": "Use the method of differences to find $\\displaystyle\\sum_{r=1}^n \\frac{2}{r(r + 2)}$, as a single fraction.",
   "steps": [
    "\\dfrac{2}{r(r + 2)} = \\dfrac1r - \\dfrac{1}{r + 2}",
    "\\left(1 - \\tfrac13\\right) + \\left(\\tfrac12 - \\tfrac14\\right) + \\left(\\tfrac13 - \\tfrac15\\right) + \\cdots + \\left(\\tfrac1n - \\tfrac{1}{n + 2}\\right)",
    "= 1 + \\tfrac12 - \\dfrac{1}{n + 1} - \\dfrac{1}{n + 2}",
    "= \\dfrac{n(3n + 5)}{2(n + 1)(n + 2)}"
   ],
   "a": "\\dfrac{n(3n + 5)}{2(n + 1)(n + 2)}",
   "say": [
    "Split it with partial fractions: one over r, minus one over r plus two.",
    "Write out the lines. The minus a third cancels with the plus a third two lines down, and so on.",
    "So one and a half survive at the start, and two fractions survive at the end.",
    "Put it over a common denominator and simplify."
   ]
  },
  {
   "q": "Find the Maclaurin series of $\\cos x$ up to the term in $x^4$, and write down its general term.",
   "steps": [
    "f(0) = 1,\\ f'(0) = 0,\\ f''(0) = -1,\\ f'''(0) = 0,\\ f^{(4)}(0) = 1",
    "\\cos x = 1 - \\dfrac{x^2}{2!} + \\dfrac{x^4}{4!} - \\cdots",
    "\\text{general term } \\dfrac{(-1)^rx^{2r}}{(2r)!}"
   ],
   "a": "1 - \\tfrac{x^2}{2} + \\tfrac{x^4}{24},\\ \\dfrac{(-1)^rx^{2r}}{(2r)!}",
   "say": [
    "The derivatives at zero cycle round: one, nought, minus one, nought, one.",
    "So only even powers appear, with alternating signs.",
    "The general term is minus one to the r, x to the two r, over two r factorial."
   ]
  },
  {
   "q": "Find the series for $\\ln(1 + 2x)$ up to the term in $x^3$, and state the values of $x$ for which it is valid.",
   "steps": [
    "\\ln(1 + u) = u - \\tfrac{u^2}{2} + \\tfrac{u^3}{3},\\quad u = 2x",
    "= 2x - 2x^2 + \\tfrac83x^3",
    "-1 < 2x \\le 1 \\Rightarrow -\\tfrac12 < x \\le \\tfrac12"
   ],
   "a": "2x - 2x^2 + \\tfrac83x^3,\\ -\\tfrac12 < x \\le \\tfrac12",
   "say": [
    "Use the series for l n of one plus u, with u equal to two x.",
    "Simplify each term.",
    "The series needs two x between minus one and one, so x is between minus a half and a half, including a half."
   ]
  },
  {
   "q": "Find the series for $e^x\\sin x$ up to the term in $x^3$.",
   "steps": [
    "\\left(1 + x + \\tfrac{x^2}{2}\\right)\\left(x - \\tfrac{x^3}{6}\\right)",
    "= x + x^2 + \\tfrac{x^3}{2} - \\tfrac{x^3}{6} + \\cdots",
    "= x + x^2 + \\tfrac13x^3"
   ],
   "a": "x + x^2 + \\tfrac13x^3"
  },
  {
   "q": "Find the Maclaurin series of $e^{2x}$ up to the term in $x^3$.",
   "steps": [
    "e^u = 1 + u + \\tfrac{u^2}{2} + \\tfrac{u^3}{6} \\text{ with } u = 2x",
    "= 1 + 2x + 2x^2 + \\tfrac43x^3"
   ],
   "a": "1 + 2x + 2x^2 + \\tfrac43x^3"
  }
 ]
});

/* The lesson's own video, in short parts, one syllabus point each (written by hand; js/vx/build.js plays it). */
(function () {
  var R = String.raw;
  var B = function (say, d, t, pause) { var o = {say: say, do: d || []}; if (t) o.t = t; if (pause != null) o.pause = pause; return o; };
  /* Part 1: each fraction 1/(r(r+1)) as a piece of a line, running from 1 - 1/r to 1 - 1/(r+1) */
  var piece = function (r) { var y = 1 - 0.105 * (r - 1); return {seg: [[1 - 1 / r, y], [1 - 1 / (r + 1), y]], id: 'p' + r, color: ['blue', 'yellow', 'pink', 'green', 'orange'][(r - 1) % 5]}; };
  var drop = function (r) { var x = 1 - 1 / (r + 1), y = 1 - 0.105 * (r - 1); return {seg: [[x, y], [x, y - 0.105]], color: 'muted', dashed: true}; };
  /* Part 2: the lines of the sum of 1/r - 1/(r+2), and the pairs that cancel two lines apart */
  var rowY = [0, 7.0, 5.9, 4.8, 3.7, 2.6], row = function (r) {
    return [{label: [0.2, rowY[r]], text: '$+\\dfrac1' + r + '$', id: 'L' + r, color: r < 3 ? 'green' : 'white'},
      {label: [2.7, rowY[r]], text: '$-\\dfrac1' + (r + 2) + '$', id: 'R' + r}]; };
  var cancel = function (r) { return {seg: [[2.25, rowY[r] - 0.15], [0.65, rowY[r + 2] + 0.15]], color: 'pink', id: 'c' + r}; };
  var lnS = function (n) { var s = []; for (var k = 1; k <= n; k++) s.push((k % 2 ? '+' : '-') + 'x^' + k + '/' + k); return s.join(' ').replace(/^\+/, ''); };

  EL.lec.specs['fm-maclaurin'].video = {asks: 2, scenes: [
    /* ---------------------------------------------------------------- Part 1 */
    {part: 'The method of differences', k: [0], layout: 'split', figure: {view: [-0.08, 1.12, -0.12, 1.12], axes: false},
      beats: [
        B("So today, we're going to start with a trick for adding up a long list of fractions in one go. And by the end of this part, you'll be able to sum a series by watching almost all of it cancel.",
          [{title: 'The method of differences'}, {math: R`(1 - \tfrac12) + (\tfrac12 - \tfrac13) + (\tfrac13 - \tfrac14) = 1 - \tfrac14`, id: 'pre'}]),
        B("Here's a puzzle. Add up one over one times two, plus one over two times three, and so on, all the way to one over ninety-nine times a hundred.",
          [{math: R`\frac{1}{1\times2} + \frac{1}{2\times3} + \cdots + \frac{1}{99\times100}`, id: 'puz'}],
          R`Add up $\frac{1}{1\times2} + \frac{1}{2\times3} + \cdots + \frac{1}{99\times100}$.`),
        B("That's ninety-nine fractions, each with a different denominator. A common denominator would take all day. So is there a shortcut? Well, yes. And it's a lovely one.",
          [{math: R`99 \text{ fractions: }\ \tfrac12,\ \tfrac16,\ \tfrac1{12},\ \ldots,\ \tfrac1{9900}`, id: 'many'}]),
        B("Have a look at the picture. Each fraction is a little piece of a line. One over one times two is a half, and it runs from nought to a half.",
          [{draw: [{seg: [[0, -0.05], [1, -0.05]], color: 'muted'}, {label: [0, -0.05], text: '$0$', anchor: 's'}, piece(1), {label: [0.25, 1], text: R`$\dfrac12$`, anchor: 'n'}]}]),
        B("The next one, a sixth, runs from a half to two thirds. Then a twelfth, from two thirds to three quarters.",
          [{draw: [drop(1), piece(2), {label: [0.5, 0.86], text: R`$\dfrac16$`, anchor: 'w'}, drop(2), piece(3), {label: [0.667, 0.755], text: R`$\dfrac1{12}$`, anchor: 'w'}]}]),
        B("So each piece starts exactly where the last one stopped. No overlaps, and no gaps.",
          [{draw: [drop(3), piece(4), drop(4), piece(5), drop(5), piece(6), drop(6), piece(7), drop(7), piece(8)]}]),
        B("So where does the line reach after r pieces? At one, minus one over r plus one. It creeps closer and closer to one, but it never gets past it.",
          [{draw: [{seg: [[1, -0.1], [1, 1.08]], dashed: true, color: 'white', id: 'one'}, {label: [1, -0.05], text: '$1$', anchor: 's'}]}],
          R`After $r$ pieces the line reaches $1 - \frac{1}{r+1}$, closer and closer to 1.`),
        B("Here's why it works. One over r times r plus one splits into one over r, minus one over r plus one.",
          [{math: R`\frac{1}{r(r+1)} = \frac1r - \frac{1}{r+1}`, id: 'split'}],
          R`$\frac{1}{r(r+1)} = \frac1r - \frac{1}{r+1}$.`),
        B("So every term is a difference: some function f of r, minus the same function at r plus one. Here, f of r is one over r.",
          [{math: R`f(r) - f(r+1), \quad f(r) = \tfrac1r`, id: 'fr'}],
          R`Every term is $f(r) - f(r+1)$, with $f(r) = \frac1r$.`),
        B("Now write the sum out, one line for each r. Line one is f of one minus f of two. Line two is f of two minus f of three. And so on, down to f of n minus f of n plus one.",
          [{clear: 'board'}, {title: 'Why it collapses'}, {math: R`r=1:\quad f(1) - f(2)`, id: 'l1'}, {math: R`r=2:\quad f(2) - f(3)`, id: 'l2'}, {math: R`r=3:\quad f(3) - f(4)`, id: 'l3'}, {math: R`\vdots`}, {math: R`r=n:\quad f(n) - f(n+1)`, id: 'ln'}],
          R`Line one is $f(1) - f(2)$, line two $f(2) - f(3)$, down to $f(n) - f(n+1)$.`),
        B("The minus f of two at the end of line one meets the plus f of two at the start of line two. They cancel. So does f of three, and f of four, all the way down.",
          [{highlight: 'l1'}, {highlight: 'l2'}, {highlight: 'l3'}]),
        B("Only two things survive. f of one, right at the top, and minus f of n plus one, right at the bottom.",
          [{math: R`\sum_{r=1}^{n}\big[f(r) - f(r+1)\big] = f(1) - f(n+1)`, id: 'md'}, {box: 'md'}],
          R`$\sum_{r=1}^{n}[f(r) - f(r+1)] = f(1) - f(n+1)$.`, 1.4),
        B("So our puzzle is one, minus one over a hundred. That's ninety-nine over a hundred. Ninety-nine fractions, and the answer took one line.",
          [{math: R`\text{Puzzle: }\ 1 - \frac{1}{100} = \frac{99}{100}`, id: 'pz'}, {box: 'pz'}],
          R`So the puzzle is $1 - \frac{1}{100} = \frac{99}{100}$.`, 1.2),
        B("Let's do one where you check the split yourself. Show that two r plus one, over r squared times r plus one squared, is one over r squared, minus one over r plus one squared. Then sum it.",
          [{clear: 'board'}, {title: 'Example'}, {math: R`\frac{2r+1}{r^2(r+1)^2} = \frac{1}{r^2} - \frac{1}{(r+1)^2}`, id: 'q'}],
          R`Show that $\frac{2r+1}{r^2(r+1)^2} = \frac{1}{r^2} - \frac{1}{(r+1)^2}$, and hence find $\sum_{r=1}^{n}\frac{2r+1}{r^2(r+1)^2}$.`),
        B("Why check the split first? Because it's what makes the sum collapse. Put the right-hand side over one denominator. The top is r plus one, squared, minus r squared. That's two r plus one, exactly our numerator.",
          [{math: R`\frac{(r+1)^2 - r^2}{r^2(r+1)^2} = \frac{2r+1}{r^2(r+1)^2}`, id: 'e1'}],
          R`$\frac{(r+1)^2 - r^2}{r^2(r+1)^2} = \frac{2r+1}{r^2(r+1)^2}$.`),
        B("So here f of r is one over r squared. Every term is f of r, minus f of r plus one.",
          [{math: R`f(r) = \frac{1}{r^2}`, id: 'e2'}]),
        B("Sum from one to n. Everything cancels except f of one, which is one, and minus f of n plus one.",
          [{math: R`\sum_{r=1}^{n}\frac{2r+1}{r^2(r+1)^2} = 1 - \frac{1}{(n+1)^2}`, id: 'e3'}, {box: 'e3'}],
          R`$\sum_{r=1}^{n}\frac{2r+1}{r^2(r+1)^2} = 1 - \frac{1}{(n+1)^2}$.`, 1.4),
        B("And notice: as n grows, the last bit shrinks away, so the sum heads towards one. The method gives you the sum to infinity for free.",
          [{math: R`n \to \infty:\quad 1 - \frac{1}{(n+1)^2} \to 1`, id: 'inf'}]),
        B("Your turn. Use the fact that r plus one factorial, minus r factorial, equals r times r factorial. Find the sum of r times r factorial, from r equals one to n.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: given $(r+1)! - r! = r \times r!$, find $\sum_{r=1}^{n} r \times r!$.`, seconds: 30}],
          R`Given $(r+1)! - r! = r \times r!$, find $\sum_{r=1}^{n} r \times r!$.`),
        B("Here each term is f of r plus one, minus f of r, with f of r equal to r factorial. The order is flipped, so it's the last minus the first. The sum is n plus one factorial, minus one.",
          [{answer: R`$(n+1)! - 1$`}],
          R`Each term is $f(r+1) - f(r)$ with $f(r) = r!$, so the sum is $(n+1)! - 1$.`, 1.4),
        B("Check it with n equals two. One times one factorial, plus two times two factorial, is one plus four, which is five. And three factorial, minus one, is five too. Good.",
          [{math: R`1\times1! + 2\times2! = 5 = 3! - 1`}], R`Check: $1\times1! + 2\times2! = 5 = 3! - 1$.`),
        B("Now the usual slip. You see the pattern and write f of one, minus f of n. But look at the last line. Its second part is f of n plus one, not f of n.",
          [{math: R`\sum_{r=1}^{n}\big[f(r) - f(r+1)\big] = f(1) - f(n)`, id: 'bad'}, {strike: 'bad'}],
          R`Not $f(1) - f(n)$: the last line ends with $f(n+1)$.`),
        B("So here's the line to keep. When each term is a difference, the sum is the very first part minus the very last part. Write out the top and bottom lines to see which ones survive.",
          [{text: 'Terms that are differences: the sum is the first part minus the last part.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 2 */
    {part: 'Partial fractions, then cancel', k: [1], layout: 'split', figure: {view: [-0.6, 3.6, -0.6, 7.6], axes: false},
      beats: [
        B("So far the terms came already split. Usually they don't. So what do you do with something like two over r times r plus two?",
          [{title: 'Partial fractions first'}, {math: R`\sum_{r=1}^{n}\frac{2}{r(r+2)}`, id: 'q'}],
          R`What about $\sum_{r=1}^{n}\frac{2}{r(r+2)}$?`),
        B("Well, you've met the tool already: partial fractions. Write two over r times r plus two as A over r, plus B over r plus two.",
          [{math: R`\frac{2}{r(r+2)} = \frac{A}{r} + \frac{B}{r+2}`, id: 'pf'}],
          R`Write $\frac{2}{r(r+2)} = \frac{A}{r} + \frac{B}{r+2}$.`),
        B("Multiply up, and you get two equals A times r plus two, plus B times r. Put r equals nought, and A is one. Put r equals minus two, and B is minus one.",
          [{math: R`2 = A(r+2) + Br \;\Rightarrow\; A = 1,\ B = -1`, id: 'ab'}],
          R`$2 = A(r+2) + Br$, so $A = 1$ and $B = -1$.`),
        B("So each term is one over r, minus one over r plus two. That's still a difference. But it's f of r minus f of r plus two, not r plus one. So what changes?",
          [{replace: 'pf', math: R`\frac{2}{r(r+2)} = \frac1r - \frac{1}{r+2}`}],
          R`Each term is $\frac1r - \frac{1}{r+2}$: a gap of two, not one.`),
        B("Let's write the lines out and watch. Line one is plus one, minus a third. Line two is plus a half, minus a quarter.",
          [{draw: [].concat(row(1), row(2))}]),
        B("Line three is plus a third, minus a fifth. And there's the minus a third from line one, waiting two lines up. They cancel.",
          [{draw: [].concat(row(3), [cancel(1)])}]),
        B("Line four has plus a quarter, which kills the minus a quarter from line two. Line five kills the minus a fifth. So the cancelling happens two lines apart.",
          [{draw: [].concat(row(4), [cancel(2)], row(5), [cancel(3)])}]),
        B("Now look at the top. One and a half are never cancelled, because nothing comes two lines before them. So two terms survive at the start.",
          [{draw: {label: [-0.35, 6.45], text: R`survive`, color: 'green', anchor: 'c'}}, {highlight: 'L1'}, {highlight: 'L2'}]),
        B("And at the bottom, the last two lines end with minus one over n plus one, and minus one over n plus two. Nothing comes after them to cancel. So two survive at the end too.",
          [{draw: [{label: [1.45, 1.75], text: R`$\vdots$`}, {label: [0.2, 1.0], text: R`$+\dfrac{1}{n-1}$`}, {label: [2.7, 1.0], text: R`$-\dfrac{1}{n+1}$`, color: 'green'},
            {label: [0.2, -0.1], text: R`$+\dfrac{1}{n}$`}, {label: [2.7, -0.1], text: R`$-\dfrac{1}{n+2}$`, color: 'green'}]}],
          R`At the end, $-\frac{1}{n+1}$ and $-\frac{1}{n+2}$ survive.`),
        B("So the sum is one plus a half, minus one over n plus one, minus one over n plus two.",
          [{clear: 'board'}, {title: 'Two survive at each end'}, {math: R`\sum_{r=1}^{n}\frac{2}{r(r+2)} = 1 + \tfrac12 - \frac{1}{n+1} - \frac{1}{n+2}`, id: 's1'}],
          R`$\sum_{r=1}^{n}\frac{2}{r(r+2)} = 1 + \frac12 - \frac{1}{n+1} - \frac{1}{n+2}$.`),
        B("Exam questions usually want a single fraction. Over the common denominator two times n plus one times n plus two, it tidies up to n times three n plus five, over two times n plus one times n plus two.",
          [{math: R`= \frac{n(3n+5)}{2(n+1)(n+2)}`, id: 's2'}, {box: 's2'}],
          R`$= \frac{n(3n+5)}{2(n+1)(n+2)}$.`, 1.4),
        B("Always test it. With n equals one, the sum is just two over three, two thirds. And the formula gives eight over twelve, which is two thirds. Good.",
          [{math: R`n = 1:\ \tfrac23 = \frac{1\times8}{2\times2\times3}\ \checkmark`}], R`Check $n = 1$: $\frac23 = \frac{8}{12}$.`),
        B("So here's the pattern. If the gap is two, two terms survive at each end. If the gap were three, three would survive at each end. The gap tells you how many lines to write out.",
          [{math: R`\text{gap of } k \;\Rightarrow\; k \text{ terms survive at each end}`, id: 'gap'}, {highlight: 'L1'}, {highlight: 'L2'}]),
        B("Your turn. Find the sum from r equals one to n of one over r times r plus three. You don't need to simplify it to one fraction.",
          [{clear: 'board'}, {title: 'Your turn'}, {try: R`Pause the video and try: find $\sum_{r=1}^{n}\frac{1}{r(r+3)}$.`, seconds: 35}],
          R`Find $\sum_{r=1}^{n}\frac{1}{r(r+3)}$.`),
        B("Partial fractions give a third, times one over r minus one over r plus three. The gap is three, so three survive at each end: one, a half and a third at the top, and the last three at the bottom.",
          [{answer: R`$\tfrac13\left(\tfrac{11}{6} - \tfrac{1}{n+1} - \tfrac{1}{n+2} - \tfrac{1}{n+3}\right)$`}],
          R`$\frac{1}{r(r+3)} = \frac13\left(\frac1r - \frac{1}{r+3}\right)$, so the sum is $\frac13\left(\frac{11}{6} - \frac{1}{n+1} - \frac{1}{n+2} - \frac{1}{n+3}\right)$.`, 1.4),
        B("Here's the slip to avoid. With a gap of two, people write one, minus one over n plus two, as if only one term survived at each end. Count the lines, and you'll catch it.",
          [{math: R`\sum_{r=1}^{n}\frac{2}{r(r+2)} = 1 - \frac{1}{n+2}`, id: 'bad'}, {strike: 'bad'}],
          R`Not $1 - \frac{1}{n+2}$: with a gap of two, two terms survive at each end.`),
        B("So the line to keep: split with partial fractions, then write out the first few lines and the last few lines, until you can see exactly what survives.",
          [{text: 'Partial fractions, then write enough lines at both ends to see what survives.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 3 */
    {part: 'Maclaurin series', k: [2], layout: 'split', figure: {view: [-3, 3, -1.5, 8], axes: true},
      beats: [
        B("Here's a question. How does your calculator know e to the half? It can only add and multiply. So it needs a polynomial that behaves just like e to the x.",
          [{title: 'Maclaurin series'}, {math: R`e^{0.5} = \ ?\qquad \text{using only } +,\ \times`, id: 'q0'}]),
        B("Have a look at the blue curve. That's e to the x. Let's build a polynomial that copies it, one term at a time.",
          [{draw: {fn: 'exp(x)', id: 'e', color: 'blue', label: '$e^x$'}}]),
        B("Start with a flat line at height one. It matches the value at nought, and that's all.",
          [{draw: {fn: '1 + a*x + b*x^2/2 + c*x^3/6 + d*x^4/24', params: {a: 0, b: 0, c: 0, d: 0}, id: 'p', color: 'pink'}}]),
        B("Now add x. The line tilts, and its gradient at nought matches the curve's too.",
          [{animate: {id: 'p', to: {params: {a: 1}}, dur: 1.5}}]),
        B("Add a half x squared, and it bends to match the curvature. Then a sixth x cubed, then a twenty-fourth x to the four. Watch it hug the curve further and further out.",
          [{animate: {id: 'p', to: {params: {b: 1}}, dur: 1.4}}, {animate: {id: 'p', to: {params: {c: 1}}, dur: 1.4}, at: 2.4}, {animate: {id: 'p', to: {params: {d: 1}}, dur: 1.4}, at: 4.4}],
          R`Add $\frac{x^2}{2}$, then $\frac{x^3}{6}$, then $\frac{x^4}{24}$.`),
        B("So the idea is this. Match the value at nought, then the gradient, then the second derivative, and keep going for ever. That's a Maclaurin series.",
          [{replace: 'q0', math: R`p(0) = f(0),\ \ p'(0) = f'(0),\ \ p''(0) = f''(0),\ \ldots`}, {box: 'q0'}], null, 1.2),
        B("But where do the numbers a half and a sixth come from? Let's find out. Suppose f of x is a power series: a nought, plus a one x, plus a two x squared, plus a three x cubed, and so on.",
          [{math: R`f(x) = a_0 + a_1x + a_2x^2 + a_3x^3 + \cdots`, id: 'ps'}],
          R`Suppose $f(x) = a_0 + a_1x + a_2x^2 + a_3x^3 + \cdots$.`),
        B("Put x equals nought. Every term with an x vanishes, so a nought is f of nought.",
          [{math: R`f(0) = a_0`, id: 'd0'}]),
        B("Differentiate once. f dash of x is a one, plus two a two x, plus three a three x squared. Put x equals nought, and a one is f dash of nought.",
          [{math: R`f'(x) = a_1 + 2a_2x + 3a_3x^2 + \cdots \Rightarrow a_1 = f'(0)`, id: 'd1'}],
          R`$f'(x) = a_1 + 2a_2x + 3a_3x^2 + \cdots$, so $a_1 = f'(0)$.`),
        B("Differentiate again. The x squared term gives two times one, times a two. So f double dash of nought is two a two, and a two is f double dash of nought over two.",
          [{math: R`f''(x) = 2a_2 + 6a_3x + \cdots \Rightarrow a_2 = \frac{f''(0)}{2}`, id: 'd2'}],
          R`$f''(x) = 2a_2 + 6a_3x + \cdots$, so $a_2 = \frac{f''(0)}{2}$.`),
        B("See the pattern? Differentiating x to the r, r times, brings down r, then r minus one, and so on down to one. That's r factorial. So a r is the r th derivative at nought, over r factorial.",
          [{math: R`a_r = \frac{f^{(r)}(0)}{r!}`, id: 'ar'}, {highlight: 'ar'}],
          R`Differentiating $x^r$ $r$ times gives $r!$, so $a_r = \frac{f^{(r)}(0)}{r!}$.`),
        B("Put it together, and here's the Maclaurin series. The notation f with r in brackets just means the r th derivative.",
          [{clear: 'board'}, {title: 'The Maclaurin series'}, {math: R`f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \cdots + \frac{f^{(r)}(0)}{r!}x^r + \cdots`, id: 'mac'}, {box: 'mac'}],
          R`$f(x) = f(0) + f'(0)x + \frac{f''(0)}{2!}x^2 + \cdots + \frac{f^{(r)}(0)}{r!}x^r + \cdots$`, 1.4),
        B("There's one condition. f and all its derivatives must exist at nought. So l n x has no Maclaurin series, because l n of nought isn't defined.",
          [{math: R`\text{needs } f(0),\ f'(0),\ f''(0),\ \ldots \text{ to exist}`, id: 'cond'}, {math: R`\ln x:\ \ \ln 0 \text{ undefined} \;\Rightarrow\; \text{no series}`, id: 'cond2'},
            {draw: {fn: 'ln(x)', domain: [0.23, 3], id: 'lnx', color: 'yellow', dashed: true, label: R`$\ln x$`, labelAt: 2.6, anchor: 's'}}]),
        B("Now e to the x. Every derivative of e to the x is e to the x, so every derivative at nought is one. Each coefficient is one over r factorial.",
          [{fade: 'lnx'}, {math: R`f^{(r)}(x) = e^x \Rightarrow f^{(r)}(0) = 1`, id: 'w1'}],
          R`Every derivative of $e^x$ is $e^x$, so $f^{(r)}(0) = 1$.`),
        B("So e to the x is one, plus x, plus x squared over two factorial, plus x cubed over three factorial, and so on. Exactly the polynomial we watched hug the curve.",
          [{math: R`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots + \frac{x^r}{r!} + \cdots`, id: 'w2'}, {box: 'w2'}],
          R`$e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots + \frac{x^r}{r!} + \cdots$`, 1.4),
        B("And e to the half? Put x equals a half into the first five terms, and you get one point six four eight. The true value is one point six four eight seven. Not bad for adding five numbers.",
          [{math: R`1 + 0.5 + 0.125 + 0.0208 + 0.0026 = 1.648\ldots`}, {draw: [{point: [0.5, 1.6487], color: 'yellow'}, {label: [0.5, 1.6487], text: R`$e^{0.5}$`, anchor: 'se', color: 'yellow'}]}], R`$e^{0.5} \approx 1 + 0.5 + 0.125 + 0.0208 + 0.0026 = 1.648$`),
        B("Your turn. Find the Maclaurin series of l n of one plus x, up to the term in x cubed. Find three derivatives first.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: find the series for $\ln(1+x)$ up to $x^3$.`, seconds: 40}],
          R`Find the Maclaurin series of $\ln(1+x)$ up to the term in $x^3$.`),
        B("The derivatives are one over one plus x, minus one over one plus x squared, and two over one plus x cubed. At nought they're one, minus one and two. Divide by the factorials, and you get x, minus x squared over two, plus x cubed over three.",
          [{answer: R`$\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$`},
            {draw: [{fn: 'ln(1+x)', domain: [-0.95, 3], id: 'l1', color: 'blue', label: R`$\ln(1+x)$`, labelAt: 2.2, anchor: 's'},
              {fn: 'x - x^2/2 + x^3/3', domain: [-1, 2.1], id: 'l3', color: 'pink', dashed: true}, {label: [0.15, 3.6], text: R`$x - \frac{x^2}{2} + \frac{x^3}{3}$`, color: 'pink', anchor: 'e'}]}],
          R`$f(0) = 0$, $f'(0) = 1$, $f''(0) = -1$, $f'''(0) = 2$, so $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots$`, 1.4),
        B("Now the classic slip. People put the derivative straight in as the coefficient, and forget to divide by the factorial. Then e to the x would start one plus x plus x squared. That bends far too fast.",
          [{math: R`f(x) = f(0) + f'(0)x + f''(0)x^2 + \cdots`, id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
            {draw: [{fn: 'exp(x)', id: 'e2', color: 'blue', label: R`$e^x$`, labelAt: -2.5, anchor: 'n'},
              {fn: '1 + x + x^2', domain: [-3, 2.3], id: 'bad2', color: 'pink', dashed: true, label: R`$1 + x + x^2$`, labelAt: -2.3, anchor: 'e'}]}],
          R`Not $f''(0)x^2$: the coefficient is $\frac{f''(0)}{2!}$.`),
        B("So the line to keep: the coefficient of x to the r is the r th derivative at nought, divided by r factorial.",
          [{text: R`Coefficient of $x^r$: $\dfrac{f^{(r)}(0)}{r!}$`, id: 'take'}, {box: 'take'}],
          R`The coefficient of $x^r$ is $\frac{f^{(r)}(0)}{r!}$.`, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 4 */
    {part: 'The general term and the standard series', k: [3, 4], layout: 'split', figure: {view: [-7, 7, -2.6, 2.6], axes: true},
      beats: [
        B("Exam questions love to ask for the general term: the r th term, written so that it works for every r. So how do you spot it?",
          [{title: 'The general term'}, {math: R`r\text{th term} = \ ?\qquad r = 0, 1, 2, \ldots`, id: 'q0'}]),
        B("Let's take sine x. Its derivatives go round in a cycle of four: sine, cos, minus sine, minus cos, then back to sine.",
          [{math: R`\sin x \to \cos x \to -\sin x \to -\cos x \to \sin x`, id: 'cyc'}],
          R`$\sin x \to \cos x \to -\sin x \to -\cos x \to \sin x$`),
        B("At nought, those are nought, one, nought, minus one, and then it repeats. So every even power has coefficient nought. Only the odd powers survive, with signs that alternate.",
          [{math: R`0,\ 1,\ 0,\ -1,\ 0,\ 1,\ 0,\ -1,\ \ldots`, id: 'vals'}],
          R`At 0: $0, 1, 0, -1, 0, 1, \ldots$`),
        B("So sine x is x, minus x cubed over three factorial, plus x to the five over five factorial, and so on.",
          [{math: R`\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots`, id: 'sin'}],
          R`$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \frac{x^7}{7!} + \cdots$`),
        B("Have a look at the graph. Here's sine x, and here's the first term, just x. Close to nought, a sine curve really is almost a straight line.",
          [{draw: [{fn: 'sin(x)', id: 's', color: 'blue', label: R`$\sin x$`}, {fn: 'x - a*x^3/6 + b*x^5/120 - c*x^7/5040 + d*x^9/362880', params: {a: 0, b: 0, c: 0, d: 0}, id: 'p', color: 'pink'}]}]),
        B("Take off x cubed over six, and it bends over. Add the x to the five term, then the x to the seven, then the x to the nine. Each one copies another wave of the curve.",
          [{animate: {id: 'p', to: {params: {a: 1}}, dur: 1.4}}, {animate: {id: 'p', to: {params: {b: 1}}, dur: 1.4}, at: 2.2}, {animate: {id: 'p', to: {params: {c: 1}}, dur: 1.4}, at: 4.2}, {animate: {id: 'p', to: {params: {d: 1}}, dur: 1.4}, at: 6.2}],
          R`Subtract $\frac{x^3}{6}$, then add the $x^5$, $x^7$ and $x^9$ terms.`),
        B("Now the general term. The powers are one, three, five: the odd numbers, two r plus one. The signs alternate, so use minus one to the r. And the factorial matches the power.",
          [{math: R`\frac{(-1)^r\,x^{2r+1}}{(2r+1)!},\quad r = 0, 1, 2, \ldots`, id: 'gen'}, {box: 'gen'}],
          R`The general term is $\frac{(-1)^r x^{2r+1}}{(2r+1)!}$ for $r = 0, 1, 2, \ldots$`, 1.4),
        B("Check it. r equals nought gives x. r equals one gives minus x cubed over three factorial. That's right.",
          [{math: R`r=0:\ x \qquad r=1:\ -\frac{x^3}{3!}\ \checkmark`, id: 'chk'}]),
        B("Why do signs that alternate come out as minus one to the r? Because minus one to an even power is one, and to an odd power it's minus one. It switches every time r goes up by one.",
          [{math: R`(-1)^0 = 1,\ \ (-1)^1 = -1,\ \ (-1)^2 = 1,\ \ (-1)^3 = -1`, id: 'alt'}]),
        B("Here are the four series worth knowing by heart. They're in the formula book, but you'll use them so often that it pays to see them at a glance.",
          [{clear: 'board'}, {fade: 'p'}, {title: 'The standard series'}, {math: R`e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots`, id: 'S1'},
            {math: R`\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \cdots`, id: 'S2'},
            {math: R`\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots`, id: 'S3'},
            {math: R`\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots`, id: 'S4'}]),
        B("Notice the shapes. Sine has only odd powers, and sine is an odd function: its graph has rotational symmetry about the origin. Cos has only even powers, and it's even: symmetric in the y axis.",
          [{highlight: 'S3'}, {highlight: 'S4'}, {draw: [{fn: 'cos(x)', id: 'c', color: 'yellow', label: R`$\cos x$`, labelAt: -6.28, anchor: 'n'},
            {seg: [[-2, -0.909], [2, 0.909]], color: 'blue', dashed: true}, {point: [2, 0.909], color: 'blue'}, {point: [-2, -0.909], color: 'blue'},
            {seg: [[-4.5, -0.211], [4.5, -0.211]], color: 'yellow', dashed: true}, {point: [4.5, -0.211], color: 'yellow'}, {point: [-4.5, -0.211], color: 'yellow'}]}]),
        B("And l n of one plus x has no factorials at all. Its general term is minus one to the r plus one, times x to the r, over r.",
          [{highlight: 'S2'}, {math: R`\ln(1+x):\ \frac{(-1)^{r+1}x^r}{r}`, id: 'g2'}, {clear: 'figure'},
            {draw: {fn: 'ln(1+x)', domain: [-0.9, 7], id: 'ln', color: 'green', label: R`$\ln(1+x)$`, labelAt: 3, anchor: 'se'}}],
          R`For $\ln(1+x)$ the general term is $\frac{(-1)^{r+1}x^r}{r}$.`),
        B("Your turn. Write down the series for cos x up to x to the six, and its general term.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\cos x$ up to $x^6$, and its general term.`, seconds: 30}],
          R`Write the series for $\cos x$ up to $x^6$, and its general term.`),
        B("The derivatives at nought go one, nought, minus one, nought. So only even powers appear, with alternating signs. Cos x is one, minus x squared over two factorial, plus x to the four over four factorial, minus x to the six over six factorial. The general term is minus one to the r, x to the two r, over two r factorial.",
          [{answer: R`$1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!}$; $\ \frac{(-1)^r x^{2r}}{(2r)!}$`},
            {draw: [{fn: 'cos(x)', id: 'c2', color: 'blue', label: R`$\cos x$`, labelAt: 6, anchor: 'n'}, {fn: '1 - x^2/2 + x^4/24 - x^6/720', id: 'c6', color: 'pink', dashed: true}]}],
          R`$\cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \frac{x^6}{6!} + \cdots$, general term $\frac{(-1)^r x^{2r}}{(2r)!}$.`, 1.4),
        B("Here's the slip. For sine, people get the power right and the factorial wrong: two r factorial instead of two r plus one factorial. The factorial always matches the power.",
          [{math: R`\frac{(-1)^r x^{2r+1}}{(2r)!}`, id: 'bad'}, {strike: 'bad'}],
          R`Not $\frac{(-1)^r x^{2r+1}}{(2r)!}$: the factorial matches the power.`),
        B("So the line to keep: find a few derivatives at nought, spot the cycle, then write the power, the sign, and a factorial that matches the power.",
          [{text: 'General term: the power, then $(-1)^r$ for the signs, then the matching factorial.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 5 */
    {part: 'When a series is valid', k: [5], layout: 'split', figure: {view: [-1.05, 2.3, -2.6, 1.8], axes: true},
      beats: [
        B("Here's something that surprises people. A series can be perfectly correct and still give nonsense. So when can you trust it?",
          [{title: 'When is a series valid?'}, {math: R`\ln(1+x),\ x = 2:\quad 2 - 2 + \tfrac83 - 4 + \tfrac{32}{5} - \cdots\ ?`, id: 'x2'}]),
        B("Have a look at l n of one plus x, in blue. And here's its series, taken to eight terms, then to nine.",
          [{draw: [{fn: 'ln(1+x)', domain: [-0.99, 2.3], id: 'ln', color: 'blue', label: R`$\ln(1+x)$`, labelAt: 2, anchor: 'n'}, {fn: lnS(8), id: 's8', color: 'pink', domain: [-1, 2.3]}, {fn: lnS(9), id: 's9', color: 'yellow', domain: [-1, 2.3]},
            {label: [1.6, -2.1], text: '8 terms', color: 'pink', anchor: 'e'}, {label: [0.95, 1.55], text: '9 terms', color: 'yellow', anchor: 'w'}]}]),
        B("Between minus one and one, the series sits right on the curve. But past x equals one, the two flick apart, one up and one down. Add more terms, and they flick further.",
          [{draw: [{seg: [[1, -2.6], [1, 1.8]], dashed: true, color: 'muted', id: 'x1'}, {seg: [[-1, -2.6], [-1, 1.8]], dashed: true, color: 'muted'}]}]),
        B("So why does that happen? Look at the terms: x to the r over r. If x is bigger than one, x to the r grows much faster than r. The terms get bigger and bigger, so the sum can't settle.",
          [{math: R`\left|\frac{x^r}{r}\right| \to \infty \text{ when } |x| > 1`, id: 'why'}],
          R`When $|x| > 1$, $\left|\frac{x^r}{r}\right|$ grows without limit.`),
        B("What about the edges? At x equals one, you get one minus a half plus a third minus a quarter. The terms shrink and alternate, and the sum settles on l n two. So one is included.",
          [{math: R`x = 1:\ 1 - \tfrac12 + \tfrac13 - \tfrac14 + \cdots = \ln 2`, id: 'e1'}],
          R`At $x = 1$: $1 - \frac12 + \frac13 - \frac14 + \cdots = \ln 2$.`),
        B("At x equals minus one, every term is negative: minus one, minus a half, minus a third. That sum never stops growing. And l n of nought doesn't exist anyway. So minus one is left out.",
          [{math: R`x = -1:\ -1 - \tfrac12 - \tfrac13 - \cdots \text{ diverges}`, id: 'e2'}],
          R`At $x = -1$: $-1 - \frac12 - \frac13 - \cdots$ diverges.`),
        B("So here are the ranges. E to the x, sine x and cos x are valid for every x, because the factorials beat any power in the end. L n of one plus x needs x bigger than minus one, and at most one.",
          [{clear: 'board'}, {title: 'Where each series is valid'}, {table: [['series', 'valid for'], [R`$e^x$, $\sin x$, $\cos x$`, 'all $x$'], [R`$\ln(1+x)$`, R`$-1 < x \le 1$`], [R`$(1+x)^n$`, R`$|x| < 1$`]]}],
          R`$e^x$, $\sin x$, $\cos x$: all $x$. $\ln(1+x)$: $-1 < x \le 1$. $(1+x)^n$: $|x| < 1$.`),
        B("And the binomial series for one plus x to the n needs the modulus of x less than one. Unless n is a positive whole number: then the series stops, and it's true for every x.",
          [{math: R`n = 1, 2, 3, \ldots:\ \text{the series stops}`, id: 'fin'}, {math: R`(1+x)^2 = 1 + 2x + x^2 \ \text{ for every } x`, id: 'fin2'}]),
        B("Now the part that catches people. When you substitute into a series, the range changes too. Let's find where the series for l n of one minus three x is valid.",
          [{clear: 'all'}, {title: 'Example'}, {text: R`For which $x$ is the series for $\ln(1 - 3x)$ valid?`, id: 'q'},
            {draw: {fn: 'ln(1-3*x)', domain: [-1.05, 0.325], id: 'l3', color: 'blue'}}, {draw: {label: [0.42, -1.3], text: R`$\ln(1-3x)$`, color: 'blue', anchor: 'e'}}],
          R`For which $x$ is the series for $\ln(1 - 3x)$ valid?`),
        B("Here, minus three x plays the part of x. So we need minus three x bigger than minus one, and at most one.",
          [{math: R`-1 < -3x \le 1`, id: 'w1'}]),
        B("Now divide by minus three. Dividing by a negative turns both inequalities round. So x is less than a third, and at least minus a third.",
          [{math: R`\tfrac13 > x \ge -\tfrac13`, id: 'w2'}],
          R`Dividing by $-3$ reverses the inequalities: $\frac13 > x \ge -\frac13$.`),
        B("So the series is valid for minus a third, up to and including, to a third, not included. The included end has swapped sides.",
          [{math: R`-\tfrac13 \le x < \tfrac13`, id: 'w3'}, {box: 'w3'},
            {draw: [{seg: [[-1 / 3, -2.6], [-1 / 3, 1.8]], color: 'green', dashed: true}, {seg: [[1 / 3, -2.6], [1 / 3, 1.8]], color: 'green', dashed: true},
              {label: [-1 / 3, 1.5], text: R`$-\tfrac13$`, anchor: 'w', color: 'green'}, {label: [1 / 3, 1.5], text: R`$\tfrac13$`, anchor: 'e', color: 'green'}]}],
          R`Valid for $-\frac13 \le x < \frac13$.`, 1.4),
        B("Your turn. L n of two plus x is l n two, plus l n of one plus x over two. For which x is its series valid?",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: $\ln(2+x) = \ln 2 + \ln\left(1 + \frac x2\right)$. For which $x$ is the series valid?`, seconds: 25}],
          R`$\ln(2+x) = \ln 2 + \ln\left(1 + \frac x2\right)$. For which $x$ is its series valid?`),
        B("We need x over two bigger than minus one, and at most one. Multiply by two, a positive number, so nothing flips. The answer is minus two less than x, up to and including two.",
          [{answer: R`$-2 < x \le 2$`}], R`$-1 < \frac x2 \le 1$, so $-2 < x \le 2$.`, 1.4),
        B("Here's the slip. With l n of one minus three x, people divide by minus three and forget to flip. They write minus a third less than x, at most a third. That puts the included end on the wrong side.",
          [{math: R`-\tfrac13 < x \le \tfrac13`, id: 'bad'}, {strike: 'bad'}],
          R`Not $-\frac13 < x \le \frac13$: dividing by $-3$ flips the inequalities.`),
        B("So the line to keep: after any substitution, put the new expression into the original range, and solve for x.",
          [{text: 'After substituting, put the new expression into the old range and solve for $x$.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]},

    /* ---------------------------------------------------------------- Part 6 */
    {part: 'Series of compound functions', k: [6], layout: 'split', figure: {view: [-0.95, 1.6, -1.6, 3], axes: true},
      beats: [
        B("Last part. What about something like cos three x, or e to the x times l n of one plus x? You could differentiate again and again. But there's a much quicker way.",
          [{title: 'Compound functions'}, {math: R`\cos 3x = \ ?\qquad e^x\ln(1+x) = \ ?`, id: 'q0'}]),
        B("Use a series you already know, and build on it. There are two moves: substitute into a series, or multiply two series together.",
          [{list: ['Substitute: replace $x$ in a known series.', 'Multiply: two series, keeping only the powers you need.']}, {math: R`\cos u \xrightarrow{\;u = 3x\;} \cos 3x \qquad e^x \times \ln(1+x)`, id: 'mv'}]),
        B("First, substitute. Find cos three x up to x to the four. Start with cos u: one, minus u squared over two, plus u to the four over twenty-four.",
          [{clear: 'board'}, {title: 'Substitute'}, {math: R`\cos u = 1 - \frac{u^2}{2} + \frac{u^4}{24} - \cdots`, id: 'a1'},
            {draw: {fn: 'cos(3*x)', id: 'c3', color: 'blue', label: R`$\cos 3x$`, labelAt: 1.2, anchor: 's'}}],
          R`$\cos u = 1 - \frac{u^2}{2} + \frac{u^4}{24} - \cdots$`),
        B("Now u is three x. Square it carefully: three x all squared is nine x squared, and to the four it's eighty-one x to the four.",
          [{math: R`u = 3x:\quad 1 - \frac{9x^2}{2} + \frac{81x^4}{24}`, id: 'a2'}],
          R`With $u = 3x$: $1 - \frac{9x^2}{2} + \frac{81x^4}{24}$.`),
        B("Simplify the last fraction. Eighty-one over twenty-four is twenty-seven over eight. And cos is valid for all x, so this is too.",
          [{math: R`\cos 3x = 1 - \frac92x^2 + \frac{27}{8}x^4 - \cdots`, id: 'a3'}, {box: 'a3'},
            {draw: {fn: '1 - 9*x^2/2 + 27*x^4/8', id: 'c4', color: 'pink', dashed: true}}],
          R`$\cos 3x = 1 - \frac92x^2 + \frac{27}{8}x^4 - \cdots$`, 1.4),
        B("Second, multiply. Find e to the x times l n of one plus x, up to x cubed. Have a look at the graph of it, in blue.",
          [{clear: 'all'}, {title: 'Multiply'}, {math: R`e^x\ln(1+x)`, id: 'b0'}, {draw: {fn: 'exp(x)*ln(1+x)', domain: [-0.95, 1.6], id: 'f', color: 'blue', label: R`$e^x\ln(1+x)$`}}],
          R`Find the series for $e^x\ln(1+x)$ up to $x^3$.`),
        B("Write the two series in brackets. The l n series starts at x, so from e to the x you only need up to x squared. Anything more would make powers above three.",
          [{math: R`\left(1 + x + \tfrac{x^2}{2} + \cdots\right)\left(x - \tfrac{x^2}{2} + \tfrac{x^3}{3} - \cdots\right)`, id: 'b1'}],
          R`$\left(1 + x + \frac{x^2}{2}\right)\left(x - \frac{x^2}{2} + \frac{x^3}{3}\right)$`),
        B("Now collect by power, not bracket by bracket. The x term comes only from one times x. So it's just x.",
          [{math: R`x:\quad 1\cdot x = x`, id: 'b2'}]),
        B("x squared comes from one times minus x squared over two, and x times x. That's minus a half plus one, a half.",
          [{math: R`x^2:\quad -\tfrac12 + 1 = \tfrac12`, id: 'b3'}],
          R`$x^2$: $-\frac12 + 1 = \frac12$.`),
        B("x cubed comes from three places: one times x cubed over three, x times minus x squared over two, and x squared over two times x. That's a third, minus a half, plus a half. Just a third.",
          [{math: R`x^3:\quad \tfrac13 - \tfrac12 + \tfrac12 = \tfrac13`, id: 'b4'}],
          R`$x^3$: $\frac13 - \frac12 + \frac12 = \frac13$.`),
        B("So the series is x, plus a half x squared, plus a third x cubed. And it's valid where both series are: x bigger than minus one, up to one.",
          [{math: R`e^x\ln(1+x) = x + \tfrac12x^2 + \tfrac13x^3 + \cdots`, id: 'b5'}, {box: 'b5'},
            {draw: {fn: 'x + x^2/2 + x^3/3', id: 'c', color: 'pink', dashed: true}}],
          R`$e^x\ln(1+x) = x + \frac12x^2 + \frac13x^3 + \cdots$, for $-1 < x \le 1$.`, 1.4),
        B("And look at the graph. Near nought, the dashed cubic lies right on top of the curve. That's your check that nothing went wrong.",
          [{draw: [{circle: [[0, 0], 0.35], color: 'yellow', dashed: true}, {label: [0.3, -0.45], text: 'on top near $0$', color: 'yellow', anchor: 'se'}]}]),
        B("Your turn. Use l n of one plus x and l n of one minus x to find the series for l n of one plus x, over one minus x, up to x to the five.",
          [{clear: 'all'}, {title: 'Your turn'}, {try: R`Pause the video and try: find the series for $\ln\dfrac{1+x}{1-x}$ up to $x^5$.`, seconds: 40}],
          R`Find the series for $\ln\frac{1+x}{1-x}$ up to $x^5$.`),
        B("It's l n of one plus x, minus l n of one minus x. The even powers cancel, and the odd ones double. So you get two x, plus two thirds x cubed, plus two fifths x to the five. It's valid for x between minus one and one.",
          [{answer: R`$2x + \frac23x^3 + \frac25x^5$, $\ -1 < x < 1$`},
            {draw: [{fn: 'ln((1+x)/(1-x))', domain: [-0.95, 0.95], id: 'lq', color: 'blue'}, {label: [-0.1, 2.4], text: R`$\ln\frac{1+x}{1-x}$`, color: 'blue', anchor: 'w'},
              {fn: '2*x + 2*x^3/3 + 2*x^5/5', domain: [-0.95, 0.95], id: 'lq5', color: 'pink', dashed: true}]}],
          R`$\ln(1+x) - \ln(1-x) = 2x + \frac23x^3 + \frac25x^5 + \cdots$ for $-1 < x < 1$.`, 1.4),
        B("Here's the slip. After substituting, people keep the old range. L n of one plus two x is not valid for x up to one. Two x must be at most one, so x is at most a half.",
          [{math: R`\ln(1+2x):\ -1 < x \le 1`, id: 'bad'}, {strike: 'bad'}, {math: R`\ln(1+2x):\ -\tfrac12 < x \le \tfrac12`, id: 'good'}, {clear: 'figure'},
            {draw: [{fn: 'ln(1+2*x)', domain: [-0.48, 1.6], id: 'l2', color: 'blue'}, {label: [1, 0.45], text: R`$\ln(1+2x)$`, color: 'blue', anchor: 'e'},
              {seg: [[0.5, -1.6], [0.5, 3]], color: 'green', dashed: true}, {label: [0.5, 2.7], text: R`$x = \tfrac12$`, anchor: 'e', color: 'green'}]}],
          R`Not $-1 < x \le 1$: for $\ln(1+2x)$ it is $-\frac12 < x \le \frac12$.`),
        B("So the line to keep: build from the series you know. Substitute, or multiply and collect one power at a time. Then fix the range.",
          [{text: 'Substitute or multiply known series; collect one power at a time; then fix the range.', id: 'take'}, {box: 'take'}], null, 1.4)
      ]}
  ]};
})();
