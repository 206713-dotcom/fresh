/* Elements lecture: Algorithms (Pearson Edexcel 9FM0, Decision Mathematics 1 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d1-algo",
 "viz": [
  "bars",
  {
   "v": [
    2,
    5,
    1,
    6,
    8
   ],
   "show": true,
   "hl": [
    4
   ],
   "yl": "after the first pass of a bubble sort"
  }
 ],
 "iv": {
  "3": [
   "table",
   {
    "h": [
     "bin",
     "items",
     "total"
    ],
    "r": [
     [
      "1",
      "8, 2",
      "10"
     ],
     [
      "2",
      "7, 3",
      "10"
     ],
     [
      "3",
      "6, 4",
      "10"
     ]
    ]
   }
  ],
  "4": [
   "plot",
   {
    "f": [
     "x^2"
    ],
    "x": [
     0,
     10
    ],
    "y": [
     0,
     100
    ],
    "sx": 2,
    "sy": 20,
    "xl": "n",
    "yl": "time"
   }
  ]
 },
 "hook": "So today, we're going to start Decision Maths with the idea everything else is built on: the algorithm. An algorithm is a list of instructions so precise that anyone, or any computer, gets the same answer by following it. And by the end, you'll be able to follow one from a flow chart, sort a list two different ways, pack items into bins, and say how much slower an algorithm gets as a problem grows. In fact, the word algorithm comes from the name of al-Khwarizmi, a mathematician in ninth-century Baghdad.",
 "ideas": [
  "So how do you follow an algorithm? Exactly as it's written, one step at a time, with no shortcuts and no guessing what it's meant to do. Keep a trace table: a column for each variable, and a new row every time something changes. In a flow chart, a rectangle is an instruction, and a diamond is a question with a yes or no answer. The algorithm stops when it reaches the end box, and the output is what it prints there.",
  "Now our first sort, the bubble sort. Compare the first two items, and swap them if they're in the wrong order. Then compare the second and third, and so on to the end. Have a look at the bars: after one pass, the biggest item has bubbled all the way to the end. So each pass can stop one item earlier. And here's the rule for stopping: when a whole pass makes no swaps, the list is sorted.",
  "The quick sort is usually much faster. Choose a pivot, the middle item of the list. For n items that's item n plus one over two, rounding up if it's not a whole number. Write the items smaller than the pivot before it, in their original order, and the larger ones after it. Then do the same to each sublist, with its own middle item, until every item has been a pivot.",
  "Bin packing puts items into as few bins as possible. First-fit puts each item in the first bin with room. First-fit decreasing sorts the items, biggest first, and then does first-fit, which usually does better. Full-bin packing looks for combinations that fill bins exactly. And here's a quick check. The total size divided by the bin size, rounded up, is a lower bound. If you match it, like here with three full bins, you know you can't do better.",
  "So how much slower does an algorithm get as the problem grows? That's its order. If the time is proportional to n squared, we say it has quadratic order. Doubling n multiplies the time by four, and tripling it multiplies by nine. Have a look at the curve: it climbs fast. A bubble sort is quadratic, because it makes at most a half n times n minus one comparisons. Dijkstra's algorithm is quadratic too, and Floyd's is cubic, so doubling n there multiplies the time by eight."
 ],
 "examples": [
  {
   "q": "Carry out the first pass of a bubble sort on $5, 2, 8, 1, 6$, sorting into ascending order.",
   "steps": [
    "5, 2 \\text{ swap} \\to 2, 5, 8, 1, 6",
    "8, 1 \\text{ swap} \\to 2, 5, 1, 8, 6",
    "8, 6 \\text{ swap} \\to 2, 5, 1, 6, 8"
   ],
   "a": "2, 5, 1, 6, 8"
  },
  {
   "q": "Items of sizes $8, 7, 6, 4, 3, 2$ are packed into bins of size $10$. Find a lower bound for the number of bins, and show it can be achieved.",
   "steps": [
    "\\text{total} = 30",
    "\\left\\lceil \\tfrac{30}{10} \\right\\rceil = 3",
    "\\text{First-fit decreasing: } 8 + 2,\\ 7 + 3,\\ 6 + 4 \\text{ uses } 3 \\text{ bins, which is optimal}"
   ],
   "a": "3"
  },
  {
   "q": "An algorithm of order $n^2$ takes $4$ seconds for $500$ items. Estimate the time for $1500$ items.",
   "steps": [
    "n \\text{ is multiplied by } 3",
    "\\text{time} \\propto n^2 \\text{, so it is multiplied by } 9",
    "4 \\times 9 = 36 \\text{ s}"
   ],
   "a": "36\\text{ s}"
  },
  {
   "q": "Step 1: let $a = 1$, $b = 1$. Step 2: let $c = a + b$. Step 3: let $a = b$, then $b = c$. Step 4: if $c > 10$, output $c$ and stop; otherwise go to step 2. Trace the algorithm.",
   "steps": [
    "c = 2\\ (a = 1,\\ b = 2),\\quad c = 3\\ (a = 2,\\ b = 3)",
    "c = 5\\ (a = 3,\\ b = 5),\\quad c = 8\\ (a = 5,\\ b = 8)",
    "c = 13 > 10: \\text{ output } 13"
   ],
   "a": "13",
   "say": [
    "Start with a and b both one. The first time round, c is two, then a becomes one and b becomes two. Next, c is three, a is two and b is three.",
    "Then c is five, with a three and b five, and then c is eight, with a five and b eight.",
    "Next c is thirteen, which is more than ten, so the algorithm outputs thirteen and stops."
   ]
  },
  {
   "q": "Carry out the first pass of a quick sort on $8, 3, 9, 4, 7, 1, 6$, sorting into ascending order.",
   "steps": [
    "7 \\text{ items: the pivot is the } 4\\text{th, which is } 4",
    "\\text{smaller: } 3,\\ 1 \\qquad \\text{larger: } 8,\\ 9,\\ 7,\\ 6",
    "3,\\ 1,\\ \\boxed{4},\\ 8,\\ 9,\\ 7,\\ 6"
   ],
   "a": "3, 1, 4, 8, 9, 7, 6",
   "say": [
    "There are seven items, so the pivot is item seven plus one over two, the fourth one, which is four.",
    "The items smaller than four, in their original order, are three and one. The larger ones are eight, nine, seven and six.",
    "So after the first pass the list is three, one, four, then eight, nine, seven, six, with four fixed in its place."
   ]
  },
  {
   "q": "Find the greatest number of comparisons a bubble sort can need for a list of $8$ items.",
   "steps": [
    "\\text{passes make } 7 + 6 + 5 + 4 + 3 + 2 + 1 \\text{ comparisons}",
    "= \\tfrac12(8)(7) = 28"
   ],
   "a": "28",
   "say": [
    "The first pass makes seven comparisons, the next six, and so on down to one.",
    "That adds up to a half times eight times seven, which is twenty eight."
   ]
  }
 ]
});

/* The video, written by hand: short parts, one syllabus point each, in specification order (js/vx/build.js plays them). */
(function () {
  const lab = (x, y, text, o) => Object.assign({label: [x, y], text, anchor: 'c'}, o || {});
  const arrow = (pts, o) => Object.assign({seg: pts, arrow: true, color: 'muted'}, o || {});
  /* a trace table as one array that grows a row at a time */
  const trace = rows => '\\begin{array}{c|c|c|c} a & b & r & r = 0? \\\\ \\hline ' + rows.map(r => r.join(' & ')).join(' \\\\ ') + ' \\end{array}';
  const T1 = [['252', '198', '54', '\\text{no}']], T2 = T1.concat([['198', '54', '36', '\\text{no}']]),
    T3 = T2.concat([['54', '36', '18', '\\text{no}']]), T4 = T3.concat([['36', '18', '0', '\\text{yes}']]);
  /* bars for a sort: item i sits at x = i + 0.5 */
  const bar = (v, i) => ({rect: [[i + 0.1, 0], 0.8, v], fill: true, color: 'blue', label: '$' + v + '$', id: 'n' + v});
  const sortBars = vals => ({draw: vals.map(bar)});
  /* move every bar to its place in the new order, together */
  const order = (vals, at, dur) => vals.map((v, i) => ({animate: {id: 'n' + v, to: {rect: [[i + 0.1, 0], 0.8, v]}, dur: dur || 1}, at}));
  const box = (i, h, o) => Object.assign({rect: [[i + 0.02, -0.35], 1.96, h], color: 'yellow'}, o || {});
  const bins = (n, C, s) => Array.from({length: n}, (_, i) => ({rect: [[i * 2.4 + 0.3, 0], 2, C * s], color: 'muted'}));
  /* items stacked in bins: [[bin, size, label]] in packing order */
  const pack = (list, s, col, pre) => { const h = []; return list.map(([b, v], k) => { const y = h[b] || 0; h[b] = y + v; return Object.assign({rect: [[b * 2.4 + 0.4, y * s + 0.05], 1.8, v * s - 0.1], fill: true, color: col, label: String(v)}, pre ? {id: pre + k} : {}); }); };
  /* the flow chart of part 1, in its pieces */
  const fcTop = () => [{rect: [[3, 9.4], 3, 0.8], color: 'green', label: 'Start'}, arrow([[4.5, 9.4], [4.5, 8.8]]), {rect: [[2, 8], 5, 0.8], color: 'white', label: 'Input $a$, $b$'}];
  const fcIns = () => [arrow([[4.5, 8], [4.5, 7.4]]), {rect: [[0.8, 6.6], 7.4, 0.8], color: 'white', label: '$r$ = remainder of $a \\div b$', id: 'ins'}];
  const fcDia = () => [arrow([[4.5, 6.6], [4.5, 5.9]]), {poly: [[4.5, 5.9], [6.9, 5], [4.5, 4.1], [2.1, 5]], color: 'yellow', label: 'Is $r = 0$?', id: 'dia'}];
  const fcEnd = () => [arrow([[4.5, 4.1], [4.5, 3.4]]), lab(4.6, 3.75, 'Yes', {color: 'green', anchor: 'e'}), {rect: [[2.5, 2.6], 4, 0.8], color: 'white', label: 'Output $b$', id: 'outb'}, arrow([[4.5, 2.6], [4.5, 2]]), {rect: [[3, 1.2], 3, 0.8], color: 'green', label: 'Stop'},
    arrow([[6.9, 5], [8.1, 5]]), lab(7.5, 5.1, 'No', {color: 'pink', anchor: 'n'}), {rect: [[8.1, 4.05], 3, 1.9], color: 'white', id: 'upd'}, lab(9.6, 5.5, '$a = b$'), lab(9.6, 4.5, '$b = r$'), arrow([[9.6, 5.95], [9.6, 7], [8.2, 7]])];
  /* a bar of length v (scaled 1 : 25) with notches every 18 along its top */
  const notches = (x0, y, n) => ({seg: [].concat(...Array.from({length: n + 1}, (_, k) => [[x0 + 0.72 * k, y], [x0 + 0.72 * k, y + 0.22], [x0 + 0.72 * k, y]])), color: 'yellow'});

  EL.lec.specs['d1-algo'].video = { asks: 2, scenes: [
    /* ---------------- Part 1: following an algorithm ---------------- */
    { part: 'Following an algorithm', k: [0], layout: 'split',
      figure: { view: [0, 11.6, 0, 10.6], axes: false, grid: false, equal: true },
      beats: [
        { say: "So today, we're going to learn to think like a computer: following instructions exactly, sorting lists, packing bins, and measuring how fast a method is. And by the end, you'll be able to trace any algorithm, run the two sorts, pack bins three ways, and predict how much longer a bigger problem takes.",
          do: [{title: 'Following an algorithm'}, {draw: [{rect: [[0.8, 2], 1.2, 3.5], fill: true, color: 'blue'}, {rect: [[2.4, 2], 1.2, 1.5], fill: true, color: 'blue'}, {rect: [[4, 2], 1.2, 5], fill: true, color: 'blue'}, {rect: [[5.6, 2], 1.2, 2.5], fill: true, color: 'blue'},
            {rect: [[7.6, 2], 1.6, 4], color: 'muted'}, {rect: [[7.75, 2.1], 1.3, 1.6], fill: true, color: 'green'}, {rect: [[9.6, 2], 1.6, 4], color: 'muted'}, lab(5.8, 8.5, 'instructions, sorts, bins', {color: 'muted'})]}] },
        { say: "Let's start with a puzzle. What's the biggest number that divides both two hundred and fifty two and one hundred and ninety eight?",
          t: 'A puzzle: what is the biggest number that divides both $252$ and $198$?',
          do: [{text: 'What is the biggest number that divides both $252$ and $198$?', id: 'pz'}, {clear: 'figure'},
            {draw: [{rect: [[0.5, 6.4], 10.08, 0.9], fill: true, color: 'blue', label: '$252$', id: 'ba'}, {rect: [[0.5, 4.6], 7.92, 0.9], fill: true, color: 'green', label: '$198$', id: 'bb'}, lab(5.8, 2.8, 'biggest common factor?', {color: 'yellow'})]}] },
        { say: "You could list all the factors of both and compare. But there's a recipe, more than two thousand years old, that gets there with no guessing at all.",
          do: [{math: '252: 1, 2, 3, 4, 6, 7, 9, 12, 14, 18, \\dots', id: 'fa'}, {math: '198: 1, 2, 3, 6, 9, 11, 18, 22, \\dots', id: 'fb'}] },
        { say: "A recipe like that is called an algorithm. It's a finite list of precise instructions, so anyone who follows it exactly gets the same answer. Even a computer that has no idea what it's doing.",
          do: [{fade: 'fa'}, {fade: 'fb'}, {text: 'An **algorithm** is a finite list of precise instructions.', tone: 'accent', id: 'def'}, {clear: 'figure'},
            {draw: [{rect: [[3, 8], 5.6, 1], color: 'white', label: 'Step 1'}, arrow([[5.8, 8], [5.8, 7.2]]), {rect: [[3, 6.2], 5.6, 1], color: 'white', label: 'Step 2'}, arrow([[5.8, 6.2], [5.8, 5.4]]), {rect: [[3, 4.4], 5.6, 1], color: 'white', label: 'Step 3'}, arrow([[5.8, 4.4], [5.8, 3.6]]), {rect: [[1.6, 2.6], 8.4, 1], color: 'green', label: 'Same answer, every time'}]}], pause: 1.2 },
        { say: "Algorithms are often drawn as flow charts. So let's build this one, a box at a time. It starts here, and the first thing it does is take in two numbers, a and b.",
          t: 'It starts, then takes in two numbers, $a$ and $b$.',
          do: [{clear: 'figure'}, {draw: fcTop()}] },
        { say: "A rectangle holds an instruction. You just do it, then follow the arrow. This one says: let r be the remainder when a is divided by b.",
          t: 'A rectangle holds an instruction: let $r$ be the remainder when $a$ is divided by $b$.',
          do: [{draw: fcIns()}, {highlight: 'ins'}] },
        { say: "A diamond holds a question with a yes or no answer. It's called a decision box, and it's the only place where the path can split.",
          do: [{draw: fcDia()}, {highlight: 'dia'}] },
        { say: "If the answer is yes, we output b and stop. If it's no, a takes the value of b, b takes the value of r, and we loop back up to the instruction.",
          t: 'Yes: output $b$ and stop. No: $a$ becomes $b$, $b$ becomes $r$, and loop back.',
          do: [{draw: fcEnd()}, {highlight: 'outb'}, {highlight: 'upd'}] },
        { say: "So the rules are simple. Do each rectangle. Answer each diamond honestly. Follow the arrows, and never skip ahead because you think you know where it's going.",
          do: [{list: ['Rectangle: an instruction.', 'Diamond: a decision, yes or no.', 'Follow the arrows exactly.']}, {highlight: 'ins', at: 1.5}, {highlight: 'dia', at: 3.5}] },
        { say: "So why does this loop find the highest common factor? Well, when a is divided by b, the remainder is a take away a whole number of b's.",
          t: 'Why does it work? The remainder is $a$ take away a whole number of $b$s: $r = a - qb$.',
          do: [{clear: 'all'}, {title: 'Why it works'}, {math: 'r = a - qb', id: 'r'},
            {draw: [{rect: [[0.5, 7], 10.08, 0.9], fill: true, color: 'blue', label: '$a$', id: 'ba'}, {rect: [[0.5, 5.4], 7.92, 0.9], fill: true, color: 'green', label: '$b$ ($q = 1$ of them)', id: 'bb'}, {rect: [[8.42, 5.4], 2.16, 0.9], fill: true, color: 'pink', label: '$r$', id: 'br'}]}] },
        { say: "So any number that divides both a and b also divides r. And going the other way, anything that divides b and r divides a too. So the pair b and r has exactly the same common factors as a and b.",
          t: 'Anything dividing $a$ and $b$ divides $r$; anything dividing $b$ and $r$ divides $a = qb + r$. So $(b, r)$ has the same common factors as $(a, b)$.',
          do: [{math: '\\text{hcf}(a, b) = \\text{hcf}(b, r)', id: 'same', note: 'same common factors'},
            {draw: [notches(0.5, 7.9, 14), notches(0.5, 6.3, 11), notches(8.42, 6.3, 3), lab(5.8, 3.6, 'a common factor ($18$) measures all three', {color: 'yellow'})]}] },
        { say: "The numbers shrink every time round, so the loop has to end. And when the remainder hits zero, b divides a exactly, so b itself is the highest common factor.",
          do: [{text: 'The numbers shrink, so it stops. When $r = 0$, $b$ divides $a$: the answer is $b$.', id: 'stop'}, {box: 'same'}], pause: 1.2 },
        { say: "Let's trace it with a equal to two hundred and fifty two, and b equal to one hundred and ninety eight. We keep a trace table: a column for each variable, and a new row every time round the loop.",
          t: 'Trace it with $a = 252$, $b = 198$, in a trace table.',
          do: [{clear: 'all'}, {title: 'Trace: $a = 252$, $b = 198$'}, {math: trace([['\\;', '\\;', '\\;', '\\;']]), id: 'tt'}, {draw: fcTop().concat(fcIns(), fcDia(), fcEnd())}] },
        { say: "Two hundred and fifty two divided by one hundred and ninety eight goes once, remainder fifty four. Is fifty four zero? No. So a becomes one hundred and ninety eight, and b becomes fifty four.",
          t: '$252 \\div 198$ is $1$ remainder $54$. Not zero, so $a = 198$, $b = 54$.',
          do: [{highlight: 'ins'}, {replace: 'tt', math: trace(T1)}, {highlight: 'dia', at: 4}, {highlight: 'upd', at: 6.5}] },
        { say: "One hundred and ninety eight divided by fifty four goes three times, that's one hundred and sixty two, remainder thirty six. Not zero, so shuffle along again.",
          t: '$198 \\div 54$ is $3$ remainder $36$. Not zero.',
          do: [{highlight: 'ins'}, {replace: 'tt', math: trace(T2)}, {highlight: 'dia', at: 5.5}, {highlight: 'upd', at: 6.5}] },
        { say: "Fifty four divided by thirty six is one, remainder eighteen. Still not zero.",
          t: '$54 \\div 36$ is $1$ remainder $18$.',
          do: [{highlight: 'ins'}, {replace: 'tt', math: trace(T3)}, {highlight: 'dia', at: 3}] },
        { say: "Thirty six divided by eighteen is exactly two, remainder zero. Yes! So the algorithm outputs b, which is eighteen, and stops.",
          t: '$36 \\div 18$ is $2$ remainder $0$, so output $b = 18$.',
          do: [{highlight: 'ins'}, {replace: 'tt', math: trace(T4)}, {highlight: 'dia', at: 3.5}, {highlight: 'outb', at: 5.5}, {math: '\\text{Output } 18', id: 'out'}, {box: 'out'}], pause: 1.4 },
        { say: "Quick check: two hundred and fifty two is fourteen eighteens, and one hundred and ninety eight is eleven eighteens. And fourteen and eleven share no factor, so eighteen really is the biggest.",
          t: 'Check: $252 = 14 \\times 18$ and $198 = 11 \\times 18$, and $14$ and $11$ share no factor.',
          do: [{math: '252 = 14 \\times 18, \\quad 198 = 11 \\times 18', id: 'chk', note: '$14$ and $11$ share no factor'}] },
        { say: "Exams also ask what an algorithm does. Here you'd write: it finds the highest common factor of a and b. Say what it achieves, not how.",
          t: 'What does it do? It finds the highest common factor of $a$ and $b$.',
          do: [{highlight: 'outb'}, {math: '\\text{Output} = \\text{hcf}(a, b)', id: 'does', note: 'what it does'}] },
        { say: "Your turn. Trace the algorithm with a equal to three hundred and ninety one and b equal to two hundred and ninety nine.",
          t: 'Your turn: trace the algorithm with $a = 391$, $b = 299$.',
          do: [{clear: 'board'}, {title: 'Your turn'}, {try: 'Pause the video and try: trace the algorithm with $a = 391$, $b = 299$.', seconds: 30}] },
        { say: "Three hundred and ninety one divided by two hundred and ninety nine leaves ninety two. Then two hundred and ninety nine divided by ninety two leaves twenty three. Then ninety two divided by twenty three leaves nothing. So the output is twenty three.",
          t: '$391 \\div 299$ leaves $92$; $299 \\div 92$ leaves $23$; $92 \\div 23$ leaves $0$. Output $23$.',
          do: [{answer: '$\\begin{array}{c|c|c} a & b & r \\\\ \\hline 391 & 299 & 92 \\\\ 299 & 92 & 23 \\\\ 92 & 23 & 0 \\end{array}$ Output $23$'}], pause: 1.4 },
        { say: "Now the usual slip. In the last box, some people set b to r first, and then a to b. But then a gets the new value of b, and the old b is lost for good.",
          t: 'The usual slip: setting $b = r$ first, then $a = b$. The old $b$ is lost.',
          do: [{text: 'The usual slip', tone: 'accent'}, {math: 'b = r, \\text{ then } a = b', id: 'bad'}, {strike: 'bad'}, {highlight: 'upd'}] },
        { say: "The order of instructions matters. Do them exactly as written, top to bottom, and write every change in the table.",
          do: [{math: 'a = b, \\text{ then } b = r', id: 'good', note: 'in the order written'}] },
        { say: "So here's the takeaway. An algorithm is followed exactly, box by box, and a trace table records every change.",
          do: [{text: 'Follow every box exactly, and record every change in a trace table.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 2: bubble sort ---------------- */
    { part: 'Bubble sort', k: [1], layout: 'split',
      figure: { view: [-0.3, 6.3, -1.4, 10.6], axes: false, grid: false },
      beats: [
        { say: "Sorting is everywhere: your music library, a leaderboard, exam results. But a computer can only compare two things at a time. So how do you sort a whole list with nothing but that?",
          do: [{title: 'Bubble sort'}, {draw: [{rect: [[1.2, 0], 1.4, 7], fill: true, color: 'blue', label: '$7$'}, {rect: [[3.4, 0], 1.4, 4], fill: true, color: 'blue', label: '$4$'}, lab(3, 8.6, 'which is bigger?', {color: 'yellow'})]}] },
        { say: "Here are six numbers as bars: six, three, nine, two, seven and four. We want them in ascending order, smallest first.",
          do: [{clear: 'figure'}, sortBars([6, 3, 9, 2, 7, 4])] },
        { say: "The bubble sort walks along the list comparing neighbours. If a pair is the wrong way round, it swaps them. Then it moves one place along.",
          do: [{text: 'Compare neighbours. Swap if they are the wrong way round.', id: 'r1'}, {draw: box(0, 10.5, {id: 'cmp'})}, {animate: {id: 'cmp', to: {rect: [[1.02, -0.35], 1.96, 10.5]}, dur: 0.8}, at: 3.5}, {animate: {id: 'cmp', to: {rect: [[0.02, -0.35], 1.96, 10.5]}, dur: 0.8}, at: 6}] },
        { say: "Six and three are the wrong way round, so swap them.",
          do: [{highlight: 'cmp'}, ...order([3, 6, 9, 2, 7, 4], 1.2, 0.9)] },
        { say: "Six and nine are fine. Leave them.",
          do: [{animate: {id: 'cmp', to: {rect: [[1.02, -0.35], 1.96, 10.5]}, dur: 0.6}}] },
        { say: "Nine and two: swap.",
          do: [{animate: {id: 'cmp', to: {rect: [[2.02, -0.35], 1.96, 10.5]}, dur: 0.6}}, ...order([3, 6, 2, 9, 7, 4], 0.9, 0.9)] },
        { say: "Nine and seven: swap. Notice that nine keeps travelling.",
          do: [{animate: {id: 'cmp', to: {rect: [[3.02, -0.35], 1.96, 10.5]}, dur: 0.6}}, ...order([3, 6, 2, 7, 9, 4], 0.9, 0.9)] },
        { say: "Nine and four: swap. And look. The biggest number has bubbled all the way to the end in one pass.",
          do: [{animate: {id: 'cmp', to: {rect: [[4.02, -0.35], 1.96, 10.5]}, dur: 0.6}}, ...order([3, 6, 2, 7, 4, 9], 0.9, 0.9),
            {draw: {point: [5.5, -0.9], color: 'green', id: 'f5'}, at: 2.2}, {math: '\\text{Pass 1: } 3, 6, 2, 7, 4, 9', id: 'p1'}], pause: 1.2 },
        { say: "So why is the largest always at the end after one pass? Well, once the comparisons reach the largest item, it wins every comparison after that. So it's carried along, step by step, to the very end.",
          do: [{fade: 'cmp'}, {text: 'The largest item wins every comparison it meets, so it ends up last.', tone: 'muted'}, {highlight: 'n9'}] },
        { say: "On the second pass, the same thing happens to the second largest. So each pass fixes one more item at the end, and each pass can stop one place earlier.",
          do: [{text: 'Each pass fixes the next largest item at the end.', id: 'r2'}, {draw: {seg: [[5, -0.6], [5, 10.3]], dashed: true, color: 'green', id: 'wall'}}, {highlight: 'n7'}] },
        { say: "And when do we stop? When a whole pass makes no swaps. Then every neighbour is in order, so the whole list is in order.",
          do: [{text: 'Stop after a pass with **no swaps**.', id: 'r3', tone: 'accent'}, {box: 'r3'}], pause: 1.2 },
        { say: "How much work is that? With n items, the first pass makes n minus one comparisons, the next n minus two, and so on down to one.",
          t: 'With $n$ items: $(n - 1) + (n - 2) + \\dots + 1$ comparisons at most.',
          do: [{clear: 'board'}, {title: 'How many comparisons?'}, {math: '(n - 1) + (n - 2) + \\dots + 2 + 1', id: 'sum'}] },
        { say: "That's the sum of the first n minus one whole numbers, which is a half n times n minus one. So six items need at most fifteen comparisons.",
          t: 'That is $\\frac12 n(n - 1)$. For $6$ items, at most $15$.',
          do: [{replace: 'sum', math: '(n - 1) + \\dots + 1 = \\tfrac12 n(n - 1)'}, {math: 'n = 6: \\ \\tfrac12 (6)(5) = 15', id: 'c6'}], pause: 1.2 },
        { say: "Back to our list. Let's finish the sort, writing the list after each pass, as an exam wants.",
          do: [{clear: 'board'}, {title: 'Finish the sort'}, {math: '\\text{Pass 1: } 3, 6, 2, 7, 4, \\mathbf{9}', id: 'q1'}] },
        { say: "Second pass. Three and six are fine. Six and two swap. Six and seven are fine. Seven and four swap. Nine is already fixed, so the pass stops there.",
          do: [{math: '\\text{Pass 2: } 3, 2, 6, 4, \\mathbf{7}, \\mathbf{9}', id: 'q2'}, ...order([3, 2, 6, 4, 7, 9], 2, 1.2), {draw: {point: [4.5, -0.9], color: 'green'}, at: 4}, {animate: {id: 'wall', to: {seg: [[4, -0.6], [4, 10.3]]}, dur: 0.8}, at: 4.5}] },
        { say: "Third pass. Three and two swap, and six and four swap.",
          do: [{math: '\\text{Pass 3: } 2, 3, 4, \\mathbf{6}, \\mathbf{7}, \\mathbf{9}', id: 'q3'}, ...order([2, 3, 4, 6, 7, 9], 1, 1.2), {draw: {point: [3.5, -0.9], color: 'green'}, at: 3}, {animate: {id: 'wall', to: {seg: [[3, -0.6], [3, 10.3]]}, dur: 0.8}, at: 3.5}] },
        { say: "Now it looks sorted to us. But the algorithm can't see that. It has to check. The fourth pass makes no swaps at all, so now, and only now, it stops.",
          do: [{math: '\\text{Pass 4: no swaps, so stop}', id: 'q4'}, {box: 'q4'}, {draw: {rect: [[0.02, -0.35], 2.96, 10.5], color: 'yellow', id: 'chk'}}, {animate: {id: 'chk', to: {rect: [[0.02, -0.35], 5.96, 10.5]}, dur: 2}, at: 1}], pause: 1.4 },
        { say: "Your turn. Use a bubble sort to put four, nine, one, seven, three into descending order, biggest first. Write the list after each pass.",
          t: 'Your turn: bubble sort $4, 9, 1, 7, 3$ into descending order.',
          do: [{clear: 'all'}, {title: 'Your turn'}, sortBars([4, 9, 1, 7, 3]), {try: 'Pause the video and try: bubble sort $4, 9, 1, 7, 3$ into descending order. Write the list after each pass.', seconds: 40}] },
        { say: "For descending order, swap when the first of a pair is smaller. Pass one gives nine, four, seven, three, one. Pass two gives nine, seven, four, three, one. Pass three makes no swaps, so stop.",
          t: 'Pass 1: $9, 4, 7, 3, 1$. Pass 2: $9, 7, 4, 3, 1$. Pass 3: no swaps, so stop.',
          do: [{answer: 'Pass 1: $9, 4, 7, 3, 1$. Pass 2: $9, 7, 4, 3, 1$. Pass 3: no swaps, stop.'}, ...order([9, 4, 7, 3, 1], 3, 1.2), ...order([9, 7, 4, 3, 1], 7, 1.2)], pause: 1.4 },
        { say: "Here's the usual slip. Stopping as soon as the list looks sorted, without the pass that makes no swaps.",
          do: [{text: 'The usual slip', tone: 'accent'}, {text: 'Pass 3 looks sorted, so stop.', id: 'bad'}, {strike: 'bad'}] },
        { say: "The pass with no swaps is part of the algorithm. Write it down, or you lose the mark.",
          do: [{math: '\\text{Pass 3: no swaps, so stop}', id: 'ok', note: 'write this pass'}, {box: 'ok'}] },
        { say: "So the takeaway: compare neighbours and swap, each pass fixes one more item, and stop after a pass with no swaps.",
          do: [{text: 'Each pass fixes one more item at the end. Stop after a pass with no swaps.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 3: quick sort ---------------- */
    { part: 'Quick sort', k: [2], layout: 'split',
      figure: { view: [-0.3, 8.3, -9, 80], axes: false, grid: false },
      beats: [
        { say: "A bubble sort is easy to follow, but on a long list it's slow. Quick sort is much faster, and the idea behind it is divide and conquer.",
          do: [{title: 'Quick sort'}, {draw: [{seg: [[2, 45], [4, 70], [6, 45]], color: 'blue'}, {seg: [[1, 20], [2, 45], [3, 20]], color: 'blue'}, {seg: [[5, 20], [6, 45], [7, 20]], color: 'blue'}, lab(4, 72, 'one list', {anchor: 'n', color: 'muted'}), lab(4, 16, 'split, then split again', {anchor: 's', color: 'muted'})]}] },
        { say: "Here are eight numbers: forty seven, twelve, sixty three, twenty eight, fifty five, nine, thirty four and seventy one.",
          do: [{clear: 'figure'}, sortBars([47, 12, 63, 28, 55, 9, 34, 71])] },
        { say: "Pick one item, called the pivot. Put everything smaller before it, and everything larger after it. Then the pivot is exactly where it belongs.",
          do: [{text: 'Choose a **pivot**. Smaller items go before it, larger items after it.', id: 'r1'}, {draw: {seg: [[-0.2, 55], [8.2, 55]], dashed: true, color: 'yellow', id: 'cut'}}] },
        { say: "Which item? The middle one. For n items, that's item n plus one over two, rounding up if it isn't a whole number.",
          t: 'The pivot is the middle item: item $\\frac{n + 1}{2}$, rounding up.',
          do: [{math: '\\text{pivot: item } \\tfrac{n + 1}{2} \\text{, rounding up}', id: 'piv'}, {box: 'piv'}], pause: 1.2 },
        { say: "Eight items. Eight plus one over two is four and a half. Round up to the fifth item, which is fifty five.",
          t: '$\\frac{8 + 1}{2} = 4.5$, so the fifth item: $55$.',
          do: [{draw: {rect: [[4.05, -3], 0.9, 62], color: 'yellow', id: 'pv'}}, {math: '\\tfrac{8 + 1}{2} = 4.5 \\to \\text{5th item} = 55', id: 's1'}] },
        { say: "Now go through the list in order. Smaller than fifty five: forty seven, twelve, twenty eight, nine and thirty four. They go first, in the order they came.",
          do: [{math: '\\text{smaller: } 47, 12, 28, 9, 34', id: 's2'}, {highlight: 'n47', at: 2}, {highlight: 'n12', at: 2.6}, {highlight: 'n28', at: 3.2}, {highlight: 'n9', at: 3.8}, {highlight: 'n34', at: 4.4}] },
        { say: "Larger: sixty three and seventy one. They go after the pivot.",
          do: [{math: '\\text{larger: } 63, 71', id: 's3'}, {fade: 'cut'}, ...order([47, 12, 28, 9, 34, 55, 63, 71], 1, 1.4), {animate: {id: 'pv', to: {rect: [[5.05, -3], 0.9, 62]}, dur: 1.4}, at: 1}, {draw: {point: [5.5, -6], color: 'green'}, at: 2.6}] },
        { say: "So why is fifty five now in its final place? Because exactly five items are smaller than it, and they're all to its left. Whatever happens next, they stay on the left. So fifty five never moves again.",
          do: [{math: '47, 12, 28, 9, 34, \\boxed{55}, 63, 71', id: 'l1'}, {highlight: 'l1'}], pause: 1.2 },
        { say: "Now we do exactly the same to each sublist, separately, each with its own middle item as its pivot.",
          do: [{clear: 'board'}, {title: 'Each sublist in turn'}, {math: '\\text{Pass 1: } 47, 12, 28, 9, 34, \\boxed{55}, 63, 71', id: 'p1'}, {fade: 'pv'}] },
        { say: "The left sublist has five items, so its pivot is the third: twenty eight. Smaller: twelve and nine. Larger: forty seven and thirty four.",
          do: [{draw: {rect: [[2.05, -3], 0.9, 35], color: 'yellow', id: 'pa'}}, {math: '\\text{left: pivot } 28; \\ 12, 9 \\,|\\, \\boxed{28} \\,|\\, 47, 34', id: 'lp'}] },
        { say: "The right sublist, sixty three and seventy one, has two items. Two plus one over two is one and a half, so round up to the second: seventy one. Sixty three is smaller, so it stays before it.",
          do: [{draw: {rect: [[7.05, -3], 0.9, 78], color: 'yellow', id: 'pb'}},
            ...order([12, 9, 28, 47, 34, 55, 63, 71], 3.5, 1.4), {draw: [{point: [2.5, -6], color: 'green'}, {point: [7.5, -6], color: 'green'}], at: 5},
            {fade: 'lp'}, {math: '\\text{Pass 2: } 12, 9, \\boxed{28}, 47, 34, \\boxed{55}, 63, \\boxed{71}', id: 'p2'}] },
        { say: "Pass three. Twelve and nine: the pivot is nine, and twelve is larger, so it goes after. Forty seven and thirty four: the pivot is thirty four, and forty seven goes after.",
          do: [{fade: 'pa'}, {fade: 'pb'}, ...order([9, 12, 28, 34, 47, 55, 63, 71], 2, 1.4), {draw: [{point: [0.5, -6], color: 'green'}, {point: [3.5, -6], color: 'green'}], at: 3.5},
            {math: '\\text{Pass 3: } \\boxed{9}, 12, \\boxed{28}, \\boxed{34}, 47, \\boxed{55}, 63, \\boxed{71}', id: 'p3'}] },
        { say: "Now twelve, forty seven and sixty three are each on their own, and a list of one is already sorted. Every item has been in place as a pivot, so the sort is complete.",
          do: [{draw: [{point: [1.5, -6], color: 'green'}, {point: [4.5, -6], color: 'green'}, {point: [6.5, -6], color: 'green'}]}, {math: '9, 12, 28, 34, 47, 55, 63, 71', id: 'fin'}, {box: 'fin'}], pause: 1.4 },
        { say: "So why is this usually faster? Each pass splits the lists roughly in half, so on a long list you need far fewer passes than a bubble sort. An unlucky pivot can make it slower, but on average it wins easily.",
          do: [{clear: 'figure'}, {math: '8 \\to 4 + 4 \\to 2 + 2 + 2 + 2', id: 'halv', note: 'roughly halved each pass'},
            {draw: [{seg: [[2, 45], [4, 70], [6, 45]], color: 'blue'}, {seg: [[1, 20], [2, 45], [3, 20]], color: 'blue'}, {seg: [[5, 20], [6, 45], [7, 20]], color: 'blue'}, lab(4, 72, '$8$', {anchor: 'n'}), lab(4, 47, '$4$ and $4$', {anchor: 'n', color: 'muted'}), lab(4, 16, 'four lists of $2$', {anchor: 's', color: 'muted'})]}] },
        { say: "Your turn. Carry out the first pass of a quick sort on fifteen, forty two, eight, twenty seven, thirty three, nineteen, fifty. This time sort into descending order.",
          t: 'Your turn: the first pass of a quick sort on $15, 42, 8, 27, 33, 19, 50$, in descending order.',
          do: [{clear: 'all'}, {title: 'Your turn'}, sortBars([15, 42, 8, 27, 33, 19, 50]), {try: 'Pause the video and try: the first pass of a quick sort on $15, 42, 8, 27, 33, 19, 50$ into **descending** order.', seconds: 35}] },
        { say: "Seven items, so the pivot is the fourth: twenty seven. For descending order, the larger items go first: forty two, thirty three, fifty. Then twenty seven. Then the smaller ones: fifteen, eight, nineteen.",
          t: 'Pivot: the 4th item, $27$. Larger first: $42, 33, 50$, then $27$, then $15, 8, 19$.',
          do: [{answer: '$42, 33, 50, \\boxed{27}, 15, 8, 19$'}, {draw: {rect: [[3.05, -3], 0.9, 34], color: 'yellow', id: 'pt'}}, ...order([42, 33, 50, 27, 15, 8, 19], 4, 1.4), {draw: {point: [3.5, -6], color: 'green'}, at: 5.6}], pause: 1.4 },
        { say: "Here's the usual slip. Writing the smaller items already sorted, because you can see the order. That isn't what the algorithm does.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: '9, 12, 28, 34, 47, \\boxed{55}, 63, 71', id: 'bad', note: 'after pass 1'}, {strike: 'bad'}] },
        { say: "Keep the items in the order they came in the list. Only the pivot is placed for certain.",
          do: [{math: '47, 12, 28, 9, 34, \\boxed{55}, 63, 71', id: 'good', note: 'original order kept'}] },
        { say: "So the takeaway: choose the middle item as the pivot, split the list around it in the original order, and repeat on every sublist.",
          do: [{text: 'Pivot = middle item. Smaller before, larger after, in the original order. Repeat on each sublist.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 4: bin packing ---------------- */
    { part: 'Bin packing', k: [3], layout: 'split',
      figure: { view: [0, 12.3, -1.2, 7], axes: false, grid: false },
      beats: [
        { say: "Loading boxes into vans. Fitting files onto memory sticks. Fitting adverts into breaks. It's the same problem: items of different sizes, containers all the same size, and we want to use as few as possible.",
          do: [{title: 'Bin packing'}, {draw: [{rect: [[0.6, 0], 2.4, 5], color: 'muted', label: 'bin', anchor: 'n'}, {rect: [[3.6, 0], 2.4, 5], color: 'muted'}, {rect: [[7, 0.2], 1.6, 2.2], fill: true, color: 'blue'}, {rect: [[9, 0.2], 1.6, 3.4], fill: true, color: 'blue'}, {rect: [[7, 3], 1.6, 1.2], fill: true, color: 'blue'}, lab(8.8, 5.8, 'items', {color: 'muted'})]}] },
        { say: "Here are eight items, of sizes five, eight, three, nine, six, four, seven and two. Each bin holds twelve.",
          t: 'Items $5, 8, 3, 9, 6, 4, 7, 2$. Each bin holds $12$.',
          do: [{clear: 'figure'}, {text: 'Items: $5, 8, 3, 9, 6, 4, 7, 2$. Bin size $12$.', id: 'it'}, {draw: bins(5, 12, 0.5)}, {draw: [0, 1, 2, 3, 4].map(i => lab(i * 2.4 + 1.3, -0.6, 'Bin ' + (i + 1), {color: 'muted'}))}] },
        { say: "Before packing anything, how few bins could we possibly get away with? The items add up to forty four, and each bin holds twelve.",
          t: 'How few bins could do? The items add up to $44$.',
          do: [{math: '\\text{total} = 44', id: 'tot'}] },
        { say: "Forty four over twelve is about three point six seven. You can't use part of a bin, so round up. At least four bins.",
          t: '$\\frac{44}{12} \\approx 3.67$, so round up: at least $4$ bins.',
          do: [{math: '\\left\\lceil \\tfrac{44}{12} \\right\\rceil = \\lceil 3.67 \\rceil = 4', id: 'lb', note: 'lower bound'}, {box: 'lb'}], pause: 1.2 },
        { say: "Why is that safe? Three bins hold at most thirty six, and we've got forty four to fit. So three can't work, whatever we do. That's a lower bound. No packing can beat it, but it might not be reachable.",
          do: [{math: '3 \\times 12 = 36 < 44', id: 'th', note: 'so no packing uses fewer than $4$'}, {draw: [{rect: [[0.15, -0.15], 7.1, 6.3], dashed: true, color: 'pink', id: 'three'}, lab(3.7, 6.6, 'three bins: only $36$', {color: 'pink'})]}] },
        { say: "First method: first-fit. Take the items in the order given, and put each one in the first bin it fits in.",
          do: [{clear: 'all'}, {title: 'First-fit'}, {text: 'Each item goes in the **first** bin with room, in the order given.', id: 'ff'}, {math: '5, 8, 3, 9, 6, 4, 7, 2', id: 'ord', note: 'in the order given'}, {draw: bins(5, 12, 0.5)}, {draw: [0, 1, 2, 3, 4].map(i => lab(i * 2.4 + 1.3, -0.6, 'Bin ' + (i + 1), {color: 'muted'}))}] },
        { say: "Five goes in bin one. Eight won't fit with it, so it starts bin two. Three fits in bin one.",
          do: [{draw: pack([[0, 5], [1, 8], [0, 3]], 0.5, 'blue', 'a')}] },
        { say: "Nine won't fit in bin one or bin two, so bin three. Six fits nowhere yet, so bin four. Four fills bin one exactly.",
          do: [{draw: pack([[0, 5], [1, 8], [0, 3], [2, 9], [3, 6], [0, 4]], 0.5, 'blue', 'a').slice(3)}] },
        { say: "Seven fits nowhere, so it needs bin five. And two goes back in bin two.",
          do: [{draw: pack([[0, 5], [1, 8], [0, 3], [2, 9], [3, 6], [0, 4], [4, 7], [1, 2]], 0.5, 'blue', 'a').slice(6)}, {math: '\\text{first-fit: } 5 \\text{ bins}', id: 'r1'}] },
        { say: "Five bins. First-fit is quick, but the big items arrive late and find nowhere to go. So let's deal with the big ones first.",
          do: [{text: 'Big items arriving late find no room.', tone: 'muted'}, {highlight: 'a3'}, {highlight: 'a6', at: 1}] },
        { say: "First-fit decreasing: put the items in order, biggest first, then do first-fit. That's nine, eight, seven, six, five, four, three, two.",
          t: 'First-fit decreasing: sort biggest first, $9, 8, 7, 6, 5, 4, 3, 2$, then first-fit.',
          do: [{clear: 'all'}, {title: 'First-fit decreasing'}, {math: '9, 8, 7, 6, 5, 4, 3, 2', id: 'ffd'}, {draw: bins(5, 12, 0.5)}, {draw: [0, 1, 2, 3, 4].map(i => lab(i * 2.4 + 1.3, -0.6, 'Bin ' + (i + 1), {color: 'muted'}))}] },
        { say: "Nine, eight, seven and six can't share, so each takes its own bin.",
          do: [{draw: pack([[0, 9], [1, 8], [2, 7], [3, 6]], 0.5, 'green')}] },
        { say: "Five fits with seven. Four fits with eight. Three fits with nine. And two fits with six.",
          do: [{draw: pack([[0, 9], [1, 8], [2, 7], [3, 6], [2, 5], [1, 4], [0, 3], [3, 2]], 0.5, 'green').slice(4)}] },
        { say: "Four bins. And four is the lower bound, so nothing can do better. This packing is optimal.",
          do: [{math: '\\text{first-fit decreasing: } 4 \\text{ bins} = \\text{lower bound}', id: 'r2'}, {box: 'r2'}], pause: 1.4 },
        { say: "The third method is full-bin packing. Look for groups that fill a bin exactly. Here, nine and three, eight and four, seven and five all make twelve. Then first-fit whatever's left.",
          do: [{text: '**Full-bin**: find groups that fill a bin exactly, then first-fit the rest.', id: 'fb'}, {math: '9 + 3 = 8 + 4 = 7 + 5 = 12', id: 'fb2'}] },
        { say: "Full-bin packing usually does well, but finding the groups is by inspection, which gets hard with lots of items.",
          do: [{table: [['Method', 'Good', 'Watch out'], ['First-fit', 'quick', 'often wasteful'], ['First-fit decreasing', 'usually good', 'needs sorting first'], ['Full-bin', 'usually very good', 'hard with many items']]}] },
        { say: "And remember, the lower bound might not be reachable. Three items of size six, bins of size ten. The total is eighteen, so the bound is two. But no bin holds two sixes, so you need three.",
          t: 'Three items of size $6$, bins of size $10$: the bound is $\\lceil 1.8 \\rceil = 2$, but you need $3$.',
          do: [{clear: 'all'}, {title: 'The bound need not be reached'}, {math: '6, 6, 6 \\text{ in bins of } 10: \\ \\lceil 1.8 \\rceil = 2, \\text{ but } 3 \\text{ needed}', id: 'nr'},
            {draw: bins(3, 10, 0.5)}, {draw: pack([[0, 6], [1, 6], [2, 6]], 0.5, 'pink')}, {draw: lab(3.7, 6.1, 'no bin holds two sixes', {color: 'pink'})}] },
        { say: "Your turn. Items of sizes seven, nine, four, twelve, six, three, ten and five go in bins of size twenty. Find the lower bound, then use first-fit decreasing. Is your packing optimal?",
          t: 'Your turn: items $7, 9, 4, 12, 6, 3, 10, 5$, bins of size $20$. Lower bound, then first-fit decreasing.',
          do: [{clear: 'figure'}, {draw: bins(4, 20, 0.3)}, {try: 'Pause the video and try: items $7, 9, 4, 12, 6, 3, 10, 5$, bins of $20$. Find the lower bound, then use first-fit decreasing.', seconds: 45}] },
        { say: "The total is fifty six, and fifty six over twenty is two point eight, so the bound is three. Decreasing order gives twelve and seven, ten and nine, then six, five, four and three. That's three bins, which matches the bound, so it's optimal.",
          t: 'Total $56$, bound $\\lceil 2.8 \\rceil = 3$. Bins: $12 + 7$, $10 + 9$, $6 + 5 + 4 + 3$. Three bins, so optimal.',
          do: [{answer: 'Bound $3$. Bins: $12 + 7$, $10 + 9$, $6 + 5 + 4 + 3$. Optimal.'}, {draw: pack([[0, 12], [1, 10], [2, 6], [0, 7], [1, 9], [2, 5], [2, 4], [2, 3]], 0.3, 'green'), at: 4}], pause: 1.4 },
        { say: "The usual slip is rounding the lower bound down. Three point six seven bins is at least four bins, never three.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: '\\tfrac{44}{12} = 3.67 \\Rightarrow 3 \\text{ bins}', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'}, {draw: bins(4, 12, 0.5)}, {draw: [{rect: [[0.15, -0.15], 7.1, 6.3], dashed: true, color: 'pink'}, lab(3.7, 6.6, 'three bins hold only $36$', {color: 'pink'})]}] },
        { say: "So the takeaway: work out the lower bound first, by dividing and rounding up. If a packing matches it, that packing is optimal.",
          do: [{math: '\\text{lower bound} = \\left\\lceil \\tfrac{\\text{total size}}{\\text{bin size}} \\right\\rceil', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] },

    /* ---------------- Part 5: the order of an algorithm ---------------- */
    { part: 'The order of an algorithm', k: [4], layout: 'split',
      figure: { view: [0, 3.3, 0, 13.5], axes: true, grid: false, axisLabels: ['n', 'time'] },
      beats: [
        { say: "Your program sorts a thousand names in one second. How long for two thousand? You'd guess two seconds. But for most sorts, it's a lot more.",
          do: [{title: 'The order of an algorithm'}, {draw: [{point: [1, 1], color: 'yellow'}, lab(1.1, 1, '$1000$ names: $1$ s', {anchor: 'e'}), {point: [2, 2], color: 'muted'}, lab(2.1, 2, 'guess: $2$ s', {anchor: 'e', color: 'muted'}), {point: [2, 4], color: 'pink'}, lab(2.1, 4.1, 'really: $4$ s', {anchor: 'e', color: 'pink'})]}] },
        { say: "It depends on how the work grows as the problem gets bigger. We call the size of the problem n, the number of items.",
          do: [{text: 'How does the time grow with the size $n$?', id: 'q'}, {clear: 'figure'}, {draw: {vector: [[0.3, 0.7], [3, 0.7]], color: 'yellow', label: 'size $n$ grows', anchor: 'n'}}] },
        { say: "If the time is proportional to n, the order is linear. Double n, and you double the time. Finding the biggest number in a list is like that: you look at each item once.",
          t: 'Time proportional to $n$: linear order. Double $n$, double the time.',
          do: [{clear: 'figure'}, {draw: {fn: 'x', domain: [0, 3.2], color: 'green', id: 'f1', label: '$n$'}}, {math: 'T \\propto n \\quad \\text{linear}', id: 'l1'}] },
        { say: "If the time is proportional to n squared, the order is quadratic. Watch this point. Double n from one to two, and the time goes from one to four.",
          t: 'Time proportional to $n^2$: quadratic order. Double $n$ and the time is multiplied by $4$.',
          do: [{draw: [{fn: 'x^2', domain: [0, 3.2], color: 'blue', id: 'f2', label: '$n^2$'}, {point: [1, 1], id: 'p2', color: 'yellow'}]}, {animate: {id: 'p2', to: {point: [2, 4]}, dur: 1.6}, at: 3}, {math: 'T \\propto n^2 \\quad \\text{quadratic}', id: 'l2'}] },
        { say: "And if it's proportional to n cubed, the order is cubic. Double n, and the time goes up eight times.",
          t: 'Time proportional to $n^3$: cubic order. Double $n$ and the time is multiplied by $8$.',
          do: [{draw: [{fn: 'x^3', domain: [0, 2.3], color: 'pink', id: 'f3', label: '$n^3$'}, {point: [1, 1], id: 'p3', color: 'orange'}]}, {animate: {id: 'p3', to: {point: [2, 8]}, dur: 1.6}, at: 2}, {math: 'T \\propto n^3 \\quad \\text{cubic}', id: 'l3'}] },
        { say: "So here's the rule. If n is multiplied by some factor, a quadratic time is multiplied by that factor squared, and a cubic time by that factor cubed.",
          do: [{math: 'T_2 = T_1 \\left(\\tfrac{n_2}{n_1}\\right)^2 \\text{ (quadratic)}', id: 'rule'}, {box: 'rule'}], pause: 1.2 },
        { say: "So why is a bubble sort quadratic? We counted its comparisons: at most a half n times n minus one. Multiply it out, and that's a half n squared, take away a half n.",
          t: 'Bubble sort: at most $\\frac12 n(n - 1) = \\frac12 n^2 - \\frac12 n$ comparisons.',
          do: [{clear: 'board'}, {title: 'Why bubble sort is quadratic'}, {math: '\\tfrac12 n(n - 1) = \\tfrac12 n^2 - \\tfrac12 n', id: 'bs'}] },
        { say: "For a thousand items, the n squared part is half a million, and the other part is only five hundred. For big n, the n squared term swamps everything. So the work grows like n squared.",
          t: 'For $n = 1000$: $\\frac12 n^2 = 500\\,000$ but $\\frac12 n = 500$. The $n^2$ term wins.',
          do: [{math: 'n = 1000: \\ 500\\,000 - 500', id: 'big', note: 'the $n^2$ term wins'}], pause: 1.2 },
        { say: "So a bubble sort on ten items makes at most a half times ten times nine, that's forty five comparisons.",
          t: 'Ten items: at most $\\frac12(10)(9) = 45$ comparisons.',
          do: [{math: '\\tfrac12 (10)(9) = 45', id: 'c10'}] },
        { say: "You'll meet two more soon. Dijkstra's algorithm is quadratic. Floyd's algorithm is cubic: for every vertex, it checks every pair of vertices. That's n times n times n.",
          do: [{table: [['Algorithm', 'Order'], ['Bubble sort', '$n^2$'], ["Dijkstra's", '$n^2$'], ["Floyd's", '$n^3$']]}] },
        { say: "Now an example. A quadratic algorithm takes one point two seconds for four hundred items. Estimate the time for one thousand items.",
          t: 'Example: a quadratic algorithm takes $1.2$ s for $400$ items. Estimate the time for $1000$.',
          do: [{clear: 'all'}, {title: 'Example'}, {text: 'Quadratic: $1.2$ s for $400$ items. Time for $1000$?', id: 'q1'},
            {draw: [{fn: '1.2*x^2', domain: [0, 3.2], color: 'blue', id: 'fe'}, {point: [1, 1.2], color: 'yellow'}, lab(0.9, 1.3, '$1.2$ s', {anchor: 'nw'})]}] },
        { say: "First, how many times bigger is the problem? One thousand over four hundred is two and a half.",
          t: '$\\frac{1000}{400} = 2.5$.',
          do: [{math: '\\tfrac{1000}{400} = 2.5', id: 's1'}, {draw: [{seg: [[2.5, 0], [2.5, 7.5]], dashed: true, color: 'muted', id: 'x1'}, lab(2.5, 0.5, '$1000$', {anchor: 'e'})]}] },
        { say: "It's quadratic, so the time is multiplied by two and a half squared, which is six and a quarter.",
          t: '$2.5^2 = 6.25$.',
          do: [{math: '2.5^2 = 6.25', id: 's2'}, {highlight: 'fe'}] },
        { say: "So the time is one point two times six point two five, which is seven point five seconds. It's an estimate, so say about seven and a half seconds.",
          t: '$1.2 \\times 6.25 = 7.5$ s.',
          do: [{math: '1.2 \\times 6.25 = 7.5 \\text{ s}', id: 'a1'}, {box: 'a1'}, {draw: [{point: [2.5, 7.5], color: 'green'}, lab(2.45, 7.5, '$7.5$ s', {anchor: 'w', color: 'green'})]}], pause: 1.4 },
        { say: "Your turn. Floyd's algorithm is cubic. It takes zero point eight seconds on a network of twenty vertices. Estimate the time for fifty vertices.",
          t: "Your turn: Floyd's algorithm (cubic) takes $0.8$ s for $20$ vertices. Estimate the time for $50$.",
          do: [{clear: 'figure'}, {draw: [{fn: '0.8*x^3', domain: [0, 2.55], color: 'pink', id: 'fc'}, {point: [1, 0.8], color: 'yellow'}, lab(0.9, 0.9, '$0.8$ s', {anchor: 'nw'}), {seg: [[2.5, 0], [2.5, 12.5]], dashed: true, color: 'muted'}, lab(2.5, 0.5, '$50$', {anchor: 'e'})]},
            {try: "Pause the video and try: Floyd's algorithm (cubic) takes $0.8$ s for $20$ vertices. Estimate the time for $50$.", seconds: 25}] },
        { say: "Fifty over twenty is two and a half. Cubed, that's fifteen point six two five. Times zero point eight gives twelve and a half seconds.",
          t: '$2.5^3 = 15.625$, and $0.8 \\times 15.625 = 12.5$ s.',
          do: [{answer: '$0.8 \\times 2.5^3 = 12.5$ s'}, {draw: [{point: [2.5, 12.5], color: 'green'}, lab(2.45, 12.5, '$12.5$ s', {anchor: 'w', color: 'green'})], at: 3}], pause: 1.4 },
        { say: "Here's the usual slip. Multiplying the time by the scale factor itself, as if every algorithm were linear.",
          do: [{text: 'The usual slip', tone: 'accent'}, {math: '1.2 \\times 2.5 = 3 \\text{ s}', id: 'bad'}, {strike: 'bad'}, {clear: 'figure'},
            {draw: [{fn: '1.2*x^2', domain: [0, 3.2], color: 'blue'}, {fn: '1.2*x', domain: [0, 3.2], color: 'pink', dashed: true}, {point: [2.5, 3], color: 'pink'}, lab(2.6, 2.9, '$3$ s', {anchor: 'se', color: 'pink'}), {point: [2.5, 7.5], color: 'green'}, lab(2.45, 7.5, '$7.5$ s', {anchor: 'w', color: 'green'})]}] },
        { say: "Square the factor for quadratic, cube it for cubic. So the takeaway: the order tells you how the time scales.",
          do: [{text: 'Scale $n$ by $k$: the time scales by $k$, $k^2$ or $k^3$ for linear, quadratic or cubic order.', id: 'take'}, {box: 'take'}], pause: 1.4 }
      ] }
  ] };
})();
