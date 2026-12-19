/* Elements lecture: Recurrence relations (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 7). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-recur",
 "viz": [
  "bars",
  {
   "f": "2^n-1",
   "n": 7,
   "n0": 0,
   "l": [
    0,
    1,
    2,
    3,
    4,
    5,
    6
   ],
   "show": true,
   "yl": "uₙ = 2ⁿ − 1"
  }
 ],
 "hook": "So today, we're going to model things that change step by step: a loan balance month by month, a population year by year, the number of moves in a puzzle. Each term depends on the ones before it. And by the end, you'll be able to write a recurrence relation for a situation, and solve it, so you get a formula for any term without stepping through all the others. Want the balance after ten years? You won't need to work out all one hundred and twenty months first.",
 "ideas": [
  "So how do you form a recurrence relation? Ask: how does next time depend on this time? Say a population grows by five percent each year, and then a hundred are removed. Next year's population is one point nought five times this year's, minus one hundred. And don't forget the starting value, because the relation alone doesn't fix the sequence.",
  "Now some words you need to know. The general solution has two parts. The complementary function solves the relation with the extra term taken away, the homogeneous relation. You find it from the auxiliary equation. The particular solution is any one solution that fits the extra term. Add them together, and you've got every solution.",
  "For a first order relation, u n plus one equals a u n plus b, with a not equal to one, the complementary function is A times a to the n. For the particular solution, try a constant: it has to equal a times itself plus b, so it's b over one minus a. That's the long-term level the sequence settles towards, if a is between minus one and one. But here's the surprising part. If a is exactly one, there's no constant that works, and u n is just u nought plus n b.",
  "For a second order relation, write down the auxiliary equation, by replacing u n plus two by m squared, u n plus one by m, and u n by one. If it has two different roots, alpha and beta, the complementary function is A alpha to the n, plus B beta to the n. If it has a repeated root, alpha, it's A plus B n, all times alpha to the n. That extra n is what stops the two parts being the same.",
  "So what form should the particular solution take? The same form as the extra term. A constant needs a constant, lambda. A linear term needs lambda n plus mu. And k to the n needs lambda times k to the n. Substitute it in, and compare coefficients. But here's the trap: if your trial form is already part of the complementary function, it'll just give zero. So multiply it by n and try again.",
  "Last, find the constants. Use the given terms, like u one and u two, to make simultaneous equations for A and B. Solve them, and write out the final formula. Then always check it against the first few terms, worked out straight from the relation. It takes ten seconds, and it catches almost every slip."
 ],
 "examples": [
  {
   "q": "Solve $u_{n+1} = 2u_n + 1$ with $u_0 = 0$.",
   "steps": [
    "c = 2c + 1 \\Rightarrow c = -1",
    "u_n = A \\cdot 2^n - 1,\\quad u_0 = 0 \\Rightarrow A = 1",
    "u_n = 2^n - 1"
   ],
   "a": "2^n - 1"
  },
  {
   "q": "A loan of $1000$ grows by $1\\%$ a month, and $50$ is repaid at the end of each month. Write a recurrence relation for the debt.",
   "steps": [
    "u_{n+1} = 1.01u_n - 50",
    "u_0 = 1000"
   ],
   "a": "u_{n+1} = 1.01u_n - 50"
  },
  {
   "q": "Solve $u_{n+2} = u_{n+1} + 6u_n$ with $u_0 = 1$ and $u_1 = 8$.",
   "steps": [
    "m^2 - m - 6 = 0 \\Rightarrow m = 3,\\ -2",
    "A + B = 1,\\quad 3A - 2B = 8 \\Rightarrow A = 2,\\ B = -1",
    "u_n = 2 \\cdot 3^n - (-2)^n"
   ],
   "a": "2 \\cdot 3^n - (-2)^n"
  },
  {
   "q": "Solve $u_{n+1} - 5u_n = 8$ with $u_1 = 1$.",
   "steps": [
    "\\text{complementary function: } A \\cdot 5^n",
    "\\text{particular solution: } \\lambda - 5\\lambda = 8 \\Rightarrow \\lambda = -2",
    "u_1 = 5A - 2 = 1 \\Rightarrow A = \\tfrac35",
    "u_n = \\tfrac35 \\cdot 5^n - 2 = 3 \\cdot 5^{n-1} - 2"
   ],
   "a": "u_n = 3 \\cdot 5^{n-1} - 2",
   "say": [
    "Without the eight, the relation multiplies by five each time, so the complementary function is A times five to the n.",
    "Try a constant lambda: lambda minus five lambda equals eight, so lambda is minus two.",
    "Use u one: five A minus two equals one, so A is three fifths.",
    "So u n is three fifths of five to the n, minus two, which is three times five to the n minus one, minus two. Check: u one is three minus two, which is one."
   ]
  },
  {
   "q": "Solve $2u_{n+2} + 7u_{n+1} - 15u_n = 6$ with $u_1 = 10$ and $u_2 = -17$.",
   "steps": [
    "2m^2 + 7m - 15 = 0 \\Rightarrow (2m - 3)(m + 5) = 0 \\Rightarrow m = 1.5,\\ -5",
    "\\text{particular solution: } 2\\lambda + 7\\lambda - 15\\lambda = 6 \\Rightarrow \\lambda = -1",
    "u_n = A(1.5)^n + B(-5)^n - 1",
    "1.5A - 5B = 11,\\quad 2.25A + 25B = -16 \\Rightarrow A = 4,\\ B = -1",
    "u_n = 4(1.5)^n - (-5)^n - 1"
   ],
   "a": "u_n = 4(1.5)^n - (-5)^n - 1",
   "say": [
    "The auxiliary equation is two m squared plus seven m minus fifteen equals zero, which factorises to give m equals one and a half, or minus five.",
    "For the particular solution, try a constant: two lambda plus seven lambda minus fifteen lambda equals six, so lambda is minus one.",
    "So the general solution is A times one point five to the n, plus B times minus five to the n, minus one.",
    "From u one and u two we get two simultaneous equations, which give A equals four and B equals minus one.",
    "So u n is four times one point five to the n, minus, minus five to the n, minus one. Check u one: six plus five minus one is ten."
   ]
  },
  {
   "q": "Solve $u_{n+2} = 4u_{n+1} - 4u_n$ with $u_0 = 1$ and $u_1 = 6$.",
   "steps": [
    "m^2 - 4m + 4 = 0 \\Rightarrow m = 2 \\text{ (repeated)}",
    "u_n = (A + Bn)2^n",
    "u_0 = A = 1,\\quad u_1 = 2(1 + B) = 6 \\Rightarrow B = 2",
    "u_n = (1 + 2n)2^n"
   ],
   "a": "u_n = (1 + 2n)2^n",
   "say": [
    "The auxiliary equation is m squared minus four m plus four equals zero, with the repeated root two.",
    "So the solution is A plus B n, all times two to the n.",
    "u nought gives A equals one, and u one gives two times one plus B equals six, so B is two.",
    "So u n is one plus two n, times two to the n. Check u two: five times four is twenty, and the relation gives twenty four minus four, twenty."
   ]
  }
 ]
});
/* The video, written by hand: short parts, one point of the specification each, in its order. */
(function () {
  const scenes = [];
  /* a sequence as bars, u_0 on the left: no axes, a base line, each bar named under it (bar n sits at x = n + 1) */
  const seq = (n, y0, y1, x1) => ({view: [0.2, x1 || n + 0.8, y0, y1], axes: false, grid: false});
  const base = n => ({seg: [[0.35, 0], [n + 0.65, 0]], color: 'muted'});
  const names = n => [...Array(n)].map((_, i) => '$u_{' + i + '}$');
  const fish = [2000, 1900, 1790, 1669, 1535.9, 1389.49, 1228.44, 1051.28, 856.41, 642.05, 406.26, 146.88];

  /* ---------- Part 1: forming a recurrence relation ---------- */
  scenes.push({
    part: 'Forming a recurrence relation', k: [0], layout: 'split',
    figure: seq(12, -260, 2300),
    beats: [
      {say: "So today, we're going to model things that change in steps: a population year by year, a loan month by month. And by the end, you'll be able to write a rule for the next step, and then solve it, to get a formula for any term at all.",
        do: [{title: 'Recurrence relations'}, {text: 'Pearson Edexcel 9FM0 · Decision Mathematics 2', tone: 'muted'},
          Object.assign({draw: {seg: [[1, 300], [3, 300], [3, 700], [5, 700], [5, 1100], [7, 1100], [7, 1500], [9, 1500], [9, 1900], [11, 1900]], color: 'blue', id: 'stp'}}, {at: 0.3}),
          Object.assign({draw: [{label: [2, 300], text: '$u_0$', anchor: 'n', id: 'sl0'}, {label: [4, 700], text: '$u_1$', anchor: 'n', id: 'sl1'}, {label: [6, 1100], text: '$u_2$', anchor: 'n', id: 'sl2'}, {label: [8, 1500], text: '$u_3$', anchor: 'n', id: 'sl3'}]}, {at: 0.5})]},
      {say: "Here's a fish farm. It starts with two thousand fish. Each year the fish breed, and the population grows by ten percent. Then, at the end of the year, three hundred are harvested.",
        do: [{text: 'Start: $2000$ fish. Each year: grow by $10\\%$, then harvest $300$.', id: 'story'}, ...['stp', 'sl0', 'sl1', 'sl2', 'sl3'].map(id => ({fade: id})), {draw: base(12)}, {draw: {bars: {values: [2000], x0: 1, width: 0.7, labels: ['$u_0$'], showValues: true}, color: 'blue', id: 'b0'}}]},
      {say: "So how many fish are there after one year? Two thousand grows by ten percent to two thousand two hundred. Take away three hundred: nineteen hundred.",
        t: '$1.1 \\times 2000 - 300 = 1900$.',
        do: [{math: '1.1 \\times 2000 - 300 = 1900', id: 'y1'}, {draw: {bars: {values: [1900], x0: 2, width: 0.7, labels: ['$u_1$'], showValues: true}, color: 'blue', id: 'b1'}}]},
      {say: "And the year after? Exactly the same steps, starting from nineteen hundred. One point one times nineteen hundred, minus three hundred, is seventeen ninety.",
        t: '$1.1 \\times 1900 - 300 = 1790$.',
        do: [{math: '1.1 \\times 1900 - 300 = 1790', id: 'y2'}, {draw: {bars: {values: [1790], x0: 3, width: 0.7, labels: ['$u_2$'], showValues: true}, color: 'blue', id: 'b2'}}]},
      {say: "Every year, the same rule. So let u n be the number of fish after n years. Next year's number is one point one times this year's, minus three hundred.", pause: 1.2,
        t: '$u_{n+1} = 1.1u_n - 300$.',
        do: [{clear: 'board'}, {title: 'The rule'}, {math: 'u_{n+1} = 1.1u_n - 300', id: 'rel'}, {box: 'rel'}]},
      {say: "That's a recurrence relation: a rule giving each term from the one before. To build one, ask: how does next time depend on this time?",
        do: [{draw: [{seg: [[1.3, 2280], [1.85, 2210]], arrow: true, color: 'green', id: 'ar1'}, {seg: [[2.2, 2200], [2.85, 2110]], arrow: true, color: 'green', id: 'ar2'}]}, {highlight: 'rel'},
          {text: 'Ask: how does the next term depend on this one?', tone: 'accent'}]},
      {say: "But the rule alone isn't enough. Start with a thousand fish, and you'd get a completely different sequence. So you always need the first term too: u nought equals two thousand.",
        t: '$u_0 = 2000$.',
        do: [{math: 'u_0 = 2000', id: 'u0'}, {box: 'u0'}, {text: 'A relation needs a starting value.', tone: 'muted'}]},
      {say: "Let's keep going. The numbers keep falling, and faster each year: seventeen ninety, then sixteen sixty nine, then fifteen hundred and thirty six, roughly.",
        do: [{draw: {bars: {values: fish.slice(3), x0: 4, width: 0.7, labels: names(12).slice(3)}, color: 'blue', id: 'b3'}}]},
      {say: "After eleven years, only about one hundred and forty seven fish are left. Will the farm run out? Stepping through the years one at a time is slow. In the next part, we'll get a formula that tells us straight away.",
        do: [{fade: 'ar1'}, {fade: 'ar2'}, {draw: [{label: [12, 147], text: '$147$', anchor: 'n', color: 'pink', id: 'l147'}, {label: [12.4, 900], text: '$?$', color: 'pink', id: 'lq'}]}, {math: 'u_{11} \\approx 147', id: 'u11'}, {text: 'After 11 years: about $147$ fish. When do they run out?', tone: 'accent'}]},
      {say: "Order matters, by the way. If the three hundred were taken before the growth, the rule would be one point one times u n minus three hundred, in brackets. That's one point one u n, minus three hundred and thirty.",
        t: 'Harvest first: $u_{n+1} = 1.1(u_n - 300) = 1.1u_n - 330$.',
        do: [{clear: 'board'}, {title: 'Order matters'}, {math: '\\text{grow, then harvest: } u_{n+1} = 1.1u_n - 300'}, {math: '\\text{harvest, then grow: } u_{n+1} = 1.1(u_n - 300) = 1.1u_n - 330'}]},
      {say: "Recurrences can also look further back. How many ways can you climb n stairs, taking one or two steps at a time? Your first move is one step or two. So the ways for n plus two stairs are the ways for n plus one, plus the ways for n.",
        t: 'Stairs: $u_{n+2} = u_{n+1} + u_n$, with $u_1 = 1$, $u_2 = 2$.',
        do: [{clear: 'all'}, {title: 'Looking two back'}, {math: 'u_{n+2} = u_{n+1} + u_n, \\quad u_1 = 1,\\ u_2 = 2', id: 'st'},
          {draw: {seg: [[1, 0], [3, 0], [3, 450], [5, 450], [5, 900], [7, 900], [7, 1350], [9, 1350], [9, 1800], [11, 1800]], color: 'muted', id: 'sta'}},
          Object.assign({draw: {seg: [[2, 300], [4, 750]], arrow: true, color: 'green', id: 'j1'}}, {at: 0.3}), Object.assign({draw: {label: [2.2, 750], text: '1 step', anchor: 'n', color: 'green', id: 'j1l'}}, {at: 0.3}),
          Object.assign({draw: {seg: [[4, 800], [8, 1700]], arrow: true, color: 'orange', id: 'j2'}}, {at: 0.45}), Object.assign({draw: {label: [5.4, 1420], text: '2 steps', anchor: 'n', color: 'orange', id: 'j2l'}}, {at: 0.45})]},
      {say: "That's a second order relation: each term uses the two before it. So it needs two starting values. One way to climb one stair, two ways to climb two.",
        do: [{text: 'Second order: uses two previous terms, so it needs two starting values.', tone: 'good'}, {math: 'u_1 = 1,\\ u_2 = 2 \\Rightarrow u_3 = 3,\\ u_4 = 5', id: 'st2'}, {highlight: 'j1'}, {highlight: 'j2'}]},
      {say: "Your turn. You put one thousand pounds in a savings account. Each year it earns two percent interest, and then you add five hundred pounds. Write a recurrence relation for the balance.",
        do: [{clear: 'all'}, {title: 'Your turn'}, {text: 'Start with $1000$. Each year: $2\\%$ interest, then add $500$.'}, {try: 'Pause the video and try: the rule, and the starting value.', seconds: 25}]},
      {say: "Interest multiplies by one point nought two, then add five hundred. So u n plus one equals one point nought two u n, plus five hundred, with u nought equal to one thousand.", pause: 1.4,
        t: '$u_{n+1} = 1.02u_n + 500$, $u_0 = 1000$.',
        do: [{answer: 'u_{n+1} = 1.02u_n + 500, \\quad u_0 = 1000'}]},
      {say: "The usual slip: writing two percent as one point two. Two percent growth multiplies by one point nought two.",
        do: [{math: 'u_{n+1} = 1.2u_n + 500', id: 'bad'}, {strike: 'bad'}]},
      {say: "So, the takeaway. Next term from this term, in the right order, and always give the starting value.", pause: 1.6,
        do: [{text: 'Write the next term from this one, in order, and give the starting value.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 2: first order ---------- */
  {
    const v = [20, 16, 14, 13, 12.5, 12.25, 12.125];
    scenes.push({
      part: 'Solving first order relations', k: [1, 2], layout: 'split',
      figure: seq(7, -2.4, 22.5, 8.6),
      beats: [
        {say: "Let's solve one. Take u n plus one equals a half of u n, plus six, starting from twenty.",
          t: '$u_{n+1} = 0.5u_n + 6$, $u_0 = 20$.',
          do: [{title: 'First order relations'}, {math: 'u_{n+1} = 0.5u_n + 6, \\quad u_0 = 20', id: 'rel'}]},
        {say: "Work out a few terms. Twenty, then sixteen, fourteen, thirteen, twelve and a half. It's settling down.",
          do: [{draw: base(7)}, {draw: {bars: {values: v, x0: 1, width: 0.6, labels: names(7)}, color: 'blue', id: 'bars'}}, {draw: v.slice(0, 5).map((y, i) => ({label: [i + 1, y], text: '$' + y + '$', anchor: 'n', color: 'blue'}))}]},
        {say: "Towards what? A value that the rule leaves alone. If u n is c, then u n plus one should be c as well. So c equals a half c plus six, and c is twelve.", pause: 1.2,
          t: '$c = 0.5c + 6 \\Rightarrow c = 12$.',
          do: [{draw: [{seg: [[0.35, 12], [7.75, 12]], dashed: true, color: 'pink', id: 'lev'}, {label: [7.8, 12], text: '$12$', anchor: 'e', color: 'pink'}]}, {math: 'c = 0.5c + 6 \\ \\Rightarrow\\ c = 12', id: 'c'}, {box: 'c'}]},
        {say: "Now look at the gap between each term and twelve. Eight, then four, then two, then one. It halves every time.",
          do: [{draw: [{seg: [[1, 12], [1, 20]], color: 'pink', id: 'gp1'}, {seg: [[2, 12], [2, 16]], color: 'pink', id: 'gp2'}, {seg: [[3, 12], [3, 14]], color: 'pink', id: 'gp3'}, {seg: [[4, 12], [4, 13]], color: 'pink', id: 'gp4'}]},
            {math: '8,\\ 4,\\ 2,\\ 1, \\ldots', id: 'gaps'}]},
        {say: "So why does it halve? Take the rule, and the fixed value, and subtract. u n plus one minus twelve equals a half times u n minus twelve.",
          t: '$u_{n+1} - 12 = 0.5(u_n - 12)$.',
          do: [{clear: 'board'}, {title: 'Why'}, {math: 'u_{n+1} = 0.5u_n + 6'}, {math: '12 = 0.5(12) + 6'}, {math: 'u_{n+1} - 12 = 0.5(u_n - 12)', id: 'sub'}, {box: 'sub'}]},
        {say: "So the gap is multiplied by a half each step. After n steps, it's eight times a half to the n. And u n is twelve plus that.", pause: 1.4,
          t: '$u_n = 8(0.5)^n + 12$.',
          do: [{math: 'u_n = 8(0.5)^n + 12', id: 'sol'}, {box: 'sol'}]},
        {say: "That's the whole idea, and it has names. The part with the power, A times a half to the n, solves the relation with the six taken away. That's the complementary function.",
          do: [{clear: 'board'}, {title: 'The two parts'}, {math: 'u_n = \\underbrace{A(0.5)^n}_{\\text{complementary function}} + \\underbrace{12}_{\\text{particular solution}}', id: 'parts'}]},
        {say: "The twelve is one particular solution that fits the whole relation, six included. Add the two, and you have the general solution.", pause: 1.2,
          do: [{text: 'General solution $=$ complementary function $+$ particular solution.', id: 'gs', tone: 'good'}, {box: 'gs'}]},
        {say: "Why does adding them give every solution? Take any solution, and subtract the particular one. The six cancels, so what's left solves the relation without the six. That's the complementary function.",
          do: [{highlight: 'lev'}, Object.assign({highlight: 'gp1'}, {at: 0.4}), Object.assign({highlight: 'gp2'}, {at: 0.4}), Object.assign({highlight: 'gp3'}, {at: 0.4}), Object.assign({highlight: 'gp4'}, {at: 0.4}),
          {math: 'u_n - 12 \\text{ solves } v_{n+1} = 0.5v_n', id: 'dif'}, {text: 'Any solution minus the particular one solves the relation without its extra term.'}]},
        {say: "In general, for u n plus one equals a u n plus b, with a not equal to one: u n is A times a to the n, plus b over one minus a.", pause: 1.4,
          t: '$u_{n+1} = au_n + b$, $a \\ne 1$: $u_n = Aa^n + \\dfrac{b}{1 - a}$.',
          do: [{clear: 'board'}, {title: 'In general'}, {math: 'u_{n+1} = au_n + b \\ \\Rightarrow\\ u_n = Aa^n + \\dfrac{b}{1 - a}', id: 'gen'}, {box: 'gen'}]},
        {say: "But if a is exactly one, b over one minus a means dividing by zero. There's no fixed value. The rule just adds b each time, so u n is u nought plus n b.",
          t: '$a = 1$: $u_n = u_0 + nb$.',
          do: [{math: 'a = 1\\!: \\quad u_n = u_0 + nb', id: 'a1'}, {text: 'Adding $b$ each time: an arithmetic sequence.', tone: 'muted'}]},
        {say: "Back to the fish. a is one point one and b is minus three hundred. b over one minus a is minus three hundred over minus nought point one: three thousand.",
          t: '$\\dfrac{-300}{1 - 1.1} = 3000$, so $u_n = A(1.1)^n + 3000$.',
          do: [{clear: 'board'}, {title: 'The fish'}, {math: 'u_n = A(1.1)^n + 3000', id: 'f1'}]},
        {say: "u nought is two thousand, so A plus three thousand is two thousand, and A is minus one thousand. So u n is three thousand, minus one thousand times one point one to the n.",
          t: '$u_n = 3000 - 1000(1.1)^n$.',
          do: [{math: 'u_0 = A + 3000 = 2000 \\Rightarrow A = -1000', id: 'f2'}, {math: 'u_n = 3000 - 1000(1.1)^n', id: 'f3'}, {box: 'f3'}]},
        {say: "The fish run out when one point one to the n passes three. That's n more than log three over log one point one, about eleven point five. So during the twelfth year, the farm runs dry. And the formula told us without stepping through a single year.", pause: 1.4,
          t: '$1.1^n > 3 \\Rightarrow n > \\dfrac{\\ln 3}{\\ln 1.1} \\approx 11.5$.',
          do: [{math: '1.1^n > 3 \\ \\Rightarrow\\ n > \\dfrac{\\ln 3}{\\ln 1.1} \\approx 11.5'}]},
        {say: "Your turn. Solve u n plus one equals three u n minus four, given that u one is five.",
          do: [{clear: 'board'}, {title: 'Your turn'}, {math: 'u_{n+1} = 3u_n - 4, \\quad u_1 = 5'}, {try: 'Pause the video and try: the fixed value, then $A$.', seconds: 35}]},
        {say: "The fixed value: c equals three c minus four, so c is two. So u n is A times three to the n, plus two. Then u one is three A plus two, which is five, so A is one. u n is three to the n, plus two.", pause: 1.4,
          t: '$c = 2$; $u_n = A \\cdot 3^n + 2$; $3A + 2 = 5 \\Rightarrow A = 1$; $u_n = 3^n + 2$.',
          do: [{answer: 'u_n = 3^n + 2'}]},
        {say: "Watch the starting value. It's u one here, not u nought. So n is one when you substitute, giving three A, not A.",
          do: [{math: 'u_1\\!: \\ A + 2 = 5', id: 'bad'}, {strike: 'bad'}, {math: 'u_1\\!: \\ 3A + 2 = 5', tone: 'good'}]},
        {say: "So, the takeaway. Fixed value plus A times a to the n. And when a is one, just add b each time.", pause: 1.6,
          do: [{text: '$u_n = Aa^n + \\frac{b}{1 - a}$; if $a = 1$, $u_n = u_0 + nb$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 3: second order, distinct roots ---------- */
  scenes.push({
    part: 'Second order: the auxiliary equation', k: [3], layout: 'split',
    figure: seq(6, -3.5, 34),
    beats: [
      {say: "Now relations that look two steps back. Take u n plus two equals u n plus one, plus two u n. How do we solve that?",
        t: '$u_{n+2} = u_{n+1} + 2u_n$.',
        do: [{title: 'Second order'}, {math: 'u_{n+2} = u_{n+1} + 2u_n', id: 'rel'}]},
      {say: "First order solutions were powers, like a to the n. So let's guess a power again. Try u n equals m to the n, and see what m has to be.",
        do: [{text: 'Guess: $u_n = m^n$.', id: 'g', tone: 'accent'}, {draw: {fn: '1.8^(x-1)', domain: [1, 6.6], color: 'muted', dashed: true, id: 'gm', label: '$m^n$', labelAt: 5.5}}]},
      {say: "Substitute. m to the n plus two equals m to the n plus one, plus two m to the n. Divide through by m to the n. m squared equals m plus two.",
        t: '$m^{n+2} = m^{n+1} + 2m^n \\Rightarrow m^2 = m + 2$.',
        do: [{math: 'm^{n+2} = m^{n+1} + 2m^n', id: 's1'}, {replace: 's1', math: 'm^2 = m + 2'}]},
      {say: "That's the auxiliary equation. A quick way to write it: replace u n plus two with m squared, u n plus one with m, and u n with one.", pause: 1.2,
        do: [{math: 'm^2 - m - 2 = 0', id: 'aux', note: 'auxiliary equation'}, {box: 'aux'}]},
      {say: "It factorises: m minus two, times m plus one. So m is two, or minus one. Both two to the n and minus one to the n solve the relation.",
        t: '$(m - 2)(m + 1) = 0 \\Rightarrow m = 2,\\ -1$.',
        do: [{math: '(m - 2)(m + 1) = 0 \\ \\Rightarrow\\ m = 2,\\ -1', id: 'roots'}]},
      {say: "And here's the key. The relation is linear, so any mix of solutions is a solution too. A times two to the n, plus B times minus one to the n.", pause: 1.4,
        t: '$u_n = A \\cdot 2^n + B(-1)^n$.',
        do: [{clear: 'board'}, {title: 'The general solution'}, {math: 'u_n = A \\cdot 2^n + B(-1)^n', id: 'gen'}, {box: 'gen'}]},
      {say: "Two constants, because a second order relation needs two starting values. Say u nought is three and u one is zero.",
        do: [{math: 'u_0 = 3, \\quad u_1 = 0', id: 'ic'}]},
      {say: "u nought gives A plus B equals three. u one gives two A minus B equals zero. Add them: three A is three, so A is one, and B is two.",
        t: '$A + B = 3$, $2A - B = 0 \\Rightarrow A = 1$, $B = 2$.',
        do: [{math: 'A + B = 3, \\quad 2A - B = 0 \\ \\Rightarrow\\ A = 1,\\ B = 2', id: 'ab'}]},
      {say: "So u n is two to the n, plus two times minus one to the n.", pause: 1.4,
        t: '$u_n = 2^n + 2(-1)^n$.',
        do: [{math: 'u_n = 2^n + 2(-1)^n', id: 'ans'}, {box: 'ans'}]},
      {say: "Picture it. Here's two to the n on its own, doubling each time.",
        do: [{fade: 'gm'}, {draw: base(6)}, {draw: {bars: {values: [1, 2, 4, 8, 16, 32], x0: 1, width: 0.6, labels: names(6)}, color: 'blue', id: 'b'}}, {draw: {fn: '2^(x-1)', domain: [1, 6], color: 'muted', dashed: true, id: 'pw'}}]},
      {say: "Now add two times minus one to the n: plus two, minus two, plus two, and so on. The bars wobble around the doubling: three, zero, six, six, eighteen, thirty.",
        do: [{animate: {id: 'b', to: {bars: {values: [3, 0, 6, 6, 18, 30]}}, dur: 1.6}}]},
      {say: "Check against the relation: u two is u one plus two u nought, zero plus six, six. And the formula gives four plus two, six. Good.",
        t: '$u_2 = 0 + 2(3) = 6$; formula: $4 + 2 = 6$.',
        do: [{clear: 'board'}, {title: 'Check'}, {math: 'u_2 = u_1 + 2u_0 = 0 + 6 = 6', id: 'c1'}, {math: '2^2 + 2(-1)^2 = 4 + 2 = 6', id: 'c2'}]},
      {say: "So for distinct roots alpha and beta, the complementary function is A alpha to the n, plus B beta to the n.", pause: 1.2,
        t: 'Distinct roots: $u_n = A\\alpha^n + B\\beta^n$.',
        do: [{math: '\\text{distinct roots: } \\ u_n = A\\alpha^n + B\\beta^n', id: 'rule'}, {box: 'rule'}]},
      {say: "Your turn. Solve u n plus two equals five u n plus one, minus four u n, with u nought equal to two and u one equal to five.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {math: 'u_{n+2} = 5u_{n+1} - 4u_n, \\quad u_0 = 2,\\ u_1 = 5'}, {try: 'Pause the video and try: auxiliary equation, roots, then A and B.', seconds: 40}]},
      {say: "m squared minus five m plus four is zero, so m is one or four. u n is A plus B times four to the n. Then A plus B is two, and A plus four B is five, so B is one and A is one. u n is one plus four to the n.", pause: 1.4,
        t: '$m = 1, 4$; $A + B = 2$, $A + 4B = 5$; $u_n = 1 + 4^n$.',
        do: [{answer: 'u_n = 1 + 4^n'}]},
      {say: "The slip: forgetting to bring everything to one side first. The auxiliary equation for this one is m squared minus five m plus four, not plus five m.",
        do: [{math: 'm^2 + 5m - 4 = 0', id: 'bad'}, {strike: 'bad'}, {math: 'm^2 - 5m + 4 = 0', tone: 'good'}]},
      {say: "So, the takeaway. Try m to the n, solve the auxiliary equation, and mix the two powers.", pause: 1.6,
        do: [{text: 'Auxiliary equation, two roots, $A\\alpha^n + B\\beta^n$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 4: repeated roots ---------- */
  scenes.push({
    part: 'Second order: a repeated root', k: [3], layout: 'split',
    figure: seq(6, -1.6, 15.5),
    beats: [
      {say: "What if the auxiliary equation has only one root? Take u n plus two equals two u n plus one, minus u n.",
        t: '$u_{n+2} = 2u_{n+1} - u_n$.',
        do: [{title: 'A repeated root'}, {math: 'u_{n+2} = 2u_{n+1} - u_n', id: 'rel'}]},
      {say: "The auxiliary equation is m squared minus two m plus one, which is m minus one, squared. So m is one, twice over.",
        t: '$m^2 - 2m + 1 = (m - 1)^2 = 0$.',
        do: [{math: 'm^2 - 2m + 1 = (m - 1)^2 = 0', id: 'aux'}]},
      {say: "Then A times one to the n is just A, a constant. But we need two constants for two starting values. Something's missing.",
        do: [{math: 'A \\cdot 1^n = A', id: 'one'}, {draw: [{seg: [[0.4, 3], [6.6, 3]], dashed: true, color: 'muted', id: 'cst'}, {label: [3.5, 3], text: '$A$ only', anchor: 'n', color: 'muted', id: 'cstl'}]}, {text: 'Only $A \\cdot 1^n = A$: one constant, but we need two.', tone: 'accent'}]},
      {say: "Let's look at the relation itself. Rearrange it: u n plus two minus u n plus one equals u n plus one minus u n. Each step goes up by the same amount!",
        t: '$u_{n+2} - u_{n+1} = u_{n+1} - u_n$.',
        do: [{math: 'u_{n+2} - u_{n+1} = u_{n+1} - u_n', id: 'diff'}, {box: 'diff'}]},
      {say: "So it's an arithmetic sequence. Start at three, then five, and it goes seven, nine, eleven. A straight line.",
        do: [{fade: 'cst'}, {fade: 'cstl'}, {draw: base(6)}, {draw: {bars: {values: [3, 5, 7, 9, 11, 13], x0: 1, width: 0.6, showValues: true, labels: names(6)}, color: 'blue', id: 'b'}}, {draw: {fn: '1+2*x', domain: [1, 6], color: 'yellow', dashed: true, id: 'ln'}}]},
      {say: "And a straight line is A plus B n. There's the missing piece: an n, multiplying the power. Here u n is three plus two n.", pause: 1.2,
        t: '$u_n = A + Bn = 3 + 2n$.',
        do: [{math: 'u_n = (A + Bn) \\cdot 1^n = 3 + 2n', id: 'lin'}]},
      {say: "In general, a repeated root alpha gives A plus B n, all times alpha to the n.", pause: 1.4,
        t: 'Repeated root $\\alpha$: $u_n = (A + Bn)\\alpha^n$.',
        do: [{clear: 'board'}, {title: 'The rule'}, {math: '\\text{repeated root } \\alpha\\!: \\quad u_n = (A + Bn)\\alpha^n', id: 'rule'}, {box: 'rule'}]},
      {say: "Why does n alpha to the n work? A repeated root alpha means the relation is u n plus two equals two alpha u n plus one, minus alpha squared u n.",
        t: '$(m - \\alpha)^2 = 0$ comes from $u_{n+2} = 2\\alpha u_{n+1} - \\alpha^2 u_n$.',
        do: [{math: 'u_{n+2} = 2\\alpha u_{n+1} - \\alpha^2 u_n', id: 'r2'}]},
      {say: "Put in n alpha to the n. The right side is two alpha times n plus one alpha to the n plus one, minus alpha squared times n alpha to the n. That's alpha to the n plus two, times two n plus two minus n. Which is n plus two, times alpha to the n plus two: exactly the left side.", pause: 1.2,
        t: '$2\\alpha(n + 1)\\alpha^{n+1} - \\alpha^2 n\\alpha^n = (n + 2)\\alpha^{n+2}$.',
        do: [{math: '2\\alpha(n + 1)\\alpha^{n+1} - \\alpha^2 \\cdot n\\alpha^n', id: 'pf'}, {replace: 'pf', math: '= (2n + 2 - n)\\alpha^{n+2} = (n + 2)\\alpha^{n+2} \\ \\checkmark'}]},
      {say: "Now an example. u n plus two equals six u n plus one, minus nine u n, with u nought two and u one three.",
        t: '$u_{n+2} = 6u_{n+1} - 9u_n$, $u_0 = 2$, $u_1 = 3$.',
        do: [{clear: 'board'}, {title: 'Example'}, {math: 'u_{n+2} = 6u_{n+1} - 9u_n, \\quad u_0 = 2,\\ u_1 = 3', id: 'ex'}]},
      {say: "The auxiliary equation is m squared minus six m plus nine, which is m minus three, squared. A repeated root, three. So u n is A plus B n, times three to the n.",
        do: [{math: '(m - 3)^2 = 0 \\ \\Rightarrow\\ u_n = (A + Bn)3^n', id: 'e1'}]},
      {say: "u nought: A is two. u one: two plus B, times three, is three. So two plus B is one, and B is minus one.",
        t: '$u_0 = A = 2$; $u_1 = 3(2 + B) = 3 \\Rightarrow B = -1$.',
        do: [{math: 'A = 2, \\quad 3(2 + B) = 3 \\Rightarrow B = -1', id: 'e2'}]},
      {say: "So u n is two minus n, times three to the n. Check u two: the relation gives eighteen minus eighteen, zero. The formula gives nought times nine, zero.", pause: 1.4,
        t: '$u_n = (2 - n)3^n$. Check: $u_2 = 6(3) - 9(2) = 0$.',
        do: [{math: 'u_n = (2 - n)3^n', id: 'e3'}, {box: 'e3'}]},
      {say: "Your turn. Solve u n plus two equals minus two u n plus one, minus u n, with u nought and u one both equal to one.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {math: 'u_{n+2} = -2u_{n+1} - u_n, \\quad u_0 = 1,\\ u_1 = 1'}, {try: 'Pause the video and try.', seconds: 40}]},
      {say: "m squared plus two m plus one is m plus one, squared, so the root is minus one, repeated. u n is A plus B n, times minus one to the n. A is one. Then minus one times one plus B is one, so B is minus two. u n is one minus two n, times minus one to the n.", pause: 1.4,
        t: '$u_n = (1 - 2n)(-1)^n$.',
        do: [{answer: 'u_n = (1 - 2n)(-1)^n'}]},
      {say: "The slip: writing A alpha to the n plus B alpha to the n. That's just A plus B, times alpha to the n: still one constant. The n is what makes the second solution different.",
        do: [{math: 'u_n = A \\cdot 3^n + B \\cdot 3^n', id: 'bad'}, {strike: 'bad'}, {math: 'u_n = (A + Bn)3^n', tone: 'good'}]},
      {say: "So, the takeaway. A repeated root alpha gives A plus B n, times alpha to the n.", pause: 1.6,
        do: [{text: 'Repeated root: $(A + Bn)\\alpha^n$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 5: particular solutions ---------- */
  scenes.push({
    part: 'Particular solutions', k: [1, 4], layout: 'split',
    figure: {view: [-0.4, 5.4, -8, 30], axes: true, grid: false, ticks: [1, 10], axisLabels: ['n', 'u_n']},
    beats: [
      {say: "So far, the extra term has been a constant. But it might be n, or two to the n. Then what does the particular solution look like?",
        do: [{title: 'Particular solutions'}, {text: 'The extra term could be a constant, or $n$, or $k^n$.'},
          Object.assign({draw: {fn: '8', domain: [0, 5], color: 'green', id: 'sh1', label: 'constant', labelAt: 4.4}}, {at: 0.2}),
          Object.assign({draw: {fn: '4*x+2', domain: [0, 5], color: 'blue', id: 'sh2', label: '$n$', labelAt: 4.6}}, {at: 0.4}),
          Object.assign({draw: {fn: '2^x', domain: [0, 4.85], color: 'orange', id: 'sh3', label: '$k^n$', labelAt: 4.2}}, {at: 0.65})]},
      {say: "The rule of thumb: guess the same shape as the extra term, with unknown coefficients. Then substitute and compare.", pause: 1.2,
        do: [{table: [['extra term', 'try'], ['a constant', '$\\lambda$'], ['$an + b$', '$\\lambda n + \\mu$'], ['$k^n$', '$\\lambda k^n$']]}]},
      {say: "Why the same shape? Because the relation turns a constant into a constant, a line into a line, and a power of k into a power of k. So only that shape can match.",
        do: [{highlight: 'sh1'}, Object.assign({highlight: 'sh2'}, {at: 0.35}), Object.assign({highlight: 'sh3'}, {at: 0.65}), {text: 'The relation keeps each shape, so only that shape can match.', tone: 'muted'}]},
      {say: "Example. u n plus one equals two u n plus n. The extra term is linear, so try lambda n plus mu.",
        t: '$u_{n+1} = 2u_n + n$: try $\\lambda n + \\mu$.',
        do: [{clear: 'board'}, {title: 'A linear term'}, {clear: 'figure'}, {math: 'u_{n+1} = 2u_n + n', id: 'r'}]},
      {say: "Substitute. lambda times n plus one, plus mu, equals two times lambda n plus mu, plus n.",
        t: '$\\lambda(n + 1) + \\mu = 2(\\lambda n + \\mu) + n$.',
        do: [{math: '\\lambda(n + 1) + \\mu = 2(\\lambda n + \\mu) + n', id: 's'}]},
      {say: "Compare the n terms: lambda equals two lambda plus one, so lambda is minus one. Compare the constants: lambda plus mu equals two mu, so mu equals lambda, minus one.",
        t: '$n$: $\\lambda = 2\\lambda + 1 \\Rightarrow \\lambda = -1$. Constants: $\\lambda + \\mu = 2\\mu \\Rightarrow \\mu = -1$.',
        do: [{math: 'n\\!: \\ \\lambda = 2\\lambda + 1 \\Rightarrow \\lambda = -1', id: 'c1'}, {math: '1\\!: \\ \\lambda + \\mu = 2\\mu \\Rightarrow \\mu = -1', id: 'c2'}]},
      {say: "So the particular solution is minus n minus one, and the general solution is A two to the n, minus n, minus one.", pause: 1.4,
        t: '$u_n = A \\cdot 2^n - n - 1$.',
        do: [{math: 'u_n = A \\cdot 2^n - n - 1', id: 'g'}, {box: 'g'}, {draw: {fn: '-x-1', domain: [0, 5], color: 'pink', id: 'ps1', label: '$-n - 1$', labelAt: 4.2, anchor: 's'}}]},
      {say: "With u nought equal to one, A minus one is one, so A is two, and u n is two to the n plus one, minus n, minus one. Check: u one should be two times one plus nought, two. The formula gives four minus one minus one. Two.",
        t: '$u_0 = 1 \\Rightarrow A = 2$: $u_n = 2^{n+1} - n - 1$; $u_1 = 2$.',
        do: [{math: 'u_n = 2^{n+1} - n - 1', id: 'g2'}, {draw: {fn: '2^(x+1)-x-1', domain: [0, 4.1], color: 'blue', dashed: true, id: 'gs1'}},
          {draw: [[0, 1], [1, 2], [2, 5], [3, 12], [4, 27]].map((p, i) => ({point: p, color: 'yellow', id: 'q' + i}))}, Object.assign({draw: {label: [2.2, 20], text: '$2^{n+1} - n - 1$', color: 'blue', id: 'gsl'}}, {at: 0.5})]},
      {say: "Next, a power. u n plus one equals three u n plus two to the n. Try lambda two to the n.",
        t: '$u_{n+1} = 3u_n + 2^n$: try $\\lambda 2^n$.',
        do: [{clear: 'board'}, {title: 'A power'}, {clear: 'figure'}, {math: 'u_{n+1} = 3u_n + 2^n', id: 'r2'}]},
      {say: "Then lambda two to the n plus one equals three lambda two to the n, plus two to the n. Divide by two to the n: two lambda equals three lambda plus one. So lambda is minus one, and the particular solution is minus two to the n.",
        t: '$2\\lambda = 3\\lambda + 1 \\Rightarrow \\lambda = -1$: particular solution $-2^n$.',
        do: [{math: '\\lambda 2^{n+1} = 3\\lambda 2^n + 2^n \\ \\Rightarrow\\ 2\\lambda = 3\\lambda + 1', id: 's2'}, {math: '\\lambda = -1: \\quad u_n = A \\cdot 3^n - 2^n', id: 'g3'}, {box: 'g3'},
          {draw: {fn: '-(2^x)', domain: [0, 3], color: 'pink', id: 'ps2', label: '$-2^n$', labelAt: 2.6}}, Object.assign({draw: {fn: '3^x', domain: [0, 3.09], color: 'blue', id: 'cf2', label: '$3^n$', labelAt: 2.6}}, {at: 0.6})]},
      {say: "Now the surprise. u n plus one equals three u n plus three to the n. Try lambda three to the n, and you get three lambda equals three lambda plus one. Zero equals one. Impossible!",
        t: '$u_{n+1} = 3u_n + 3^n$: $\\lambda 3^n$ gives $3\\lambda = 3\\lambda + 1$.',
        do: [{clear: 'board'}, {title: 'When the guess fails'}, {fade: 'ps2'}, {math: 'u_{n+1} = 3u_n + 3^n', id: 'r3'}, {math: '3\\lambda = 3\\lambda + 1 \\ ?!', id: 'bad3'}, {strike: 'bad3'}]},
      {say: "So why does it fail? Three to the n is already in the complementary function. It solves the relation without the extra term, so substituting it always gives zero, never three to the n.",
        do: [{highlight: 'cf2'}, {math: '3^{n+1} - 3 \\cdot 3^n = 0', id: 'zero'}, {text: '$3^n$ is already in the complementary function, $A \\cdot 3^n$.', tone: 'accent'}]},
      {say: "The fix: multiply the guess by n. Try lambda n three to the n.", pause: 1,
        do: [{text: 'If the guess is in the complementary function, multiply it by $n$.', id: 'fix', tone: 'good'}, {box: 'fix'}]},
      {say: "Then lambda times n plus one, times three to the n plus one, equals three lambda n three to the n, plus three to the n. Divide by three to the n: three lambda n plus three lambda equals three lambda n plus one. So lambda is a third.",
        t: '$3\\lambda(n + 1) = 3\\lambda n + 1 \\Rightarrow \\lambda = \\tfrac13$.',
        do: [{math: '3\\lambda(n + 1) = 3\\lambda n + 1 \\ \\Rightarrow\\ \\lambda = \\tfrac13', id: 's3'}]},
      {say: "The particular solution is a third of n three to the n, which is n times three to the n minus one.", pause: 1.4,
        t: 'Particular solution $\\tfrac13 n 3^n = n3^{n-1}$; $u_n = A \\cdot 3^n + n3^{n-1}$.',
        do: [{math: 'u_n = A \\cdot 3^n + n3^{n-1}', id: 'g4'}, {box: 'g4'}, {draw: {fn: 'x*3^(x-1)', domain: [0, 3.35], color: 'green', id: 'ps3', label: '$n3^{n-1}$', labelAt: 2.9, anchor: 'e'}}]},
      {say: "You've already met this, by the way. When a is one in a first order relation, a constant guess fails, because constants are in the complementary function. Multiply by n, and you get n b. That's the arithmetic sequence.",
        do: [{clear: 'figure'}, {math: 'u_{n+1} = u_n + b\\!: \\ \\lambda = \\lambda + b \\ ?! \\ \\Rightarrow\\ \\text{try } \\lambda n', id: 'ar'},
          {draw: [[0, 2], [1, 5], [2, 8], [3, 11], [4, 14]].map((p, i) => ({point: p, color: 'yellow', id: 'aq' + i}))}, Object.assign({draw: {fn: '2+3*x', domain: [0, 4.5], color: 'blue', dashed: true, id: 'al', label: '$u_0 + nb$', labelAt: 3.4}}, {at: 0.5}),
          {text: 'The same thing happened with $a = 1$: the constant fails, so try $\\lambda n$.', tone: 'muted'}]},
      {say: "Your turn. Find a particular solution of u n plus one equals four u n plus three n.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {clear: 'figure'}, {math: 'u_{n+1} = 4u_n + 3n'}, {try: 'Pause the video and try: $\\lambda n + \\mu$, then compare coefficients.', seconds: 40}]},
      {say: "Try lambda n plus mu. Comparing n terms: lambda equals four lambda plus three, so lambda is minus one. Comparing constants: lambda plus mu equals four mu, so three mu is minus one, and mu is minus a third. The particular solution is minus n, minus a third.", pause: 1.4,
        t: '$\\lambda = -1$, $\\mu = -\\tfrac13$: $-n - \\tfrac13$.',
        do: [{answer: '-n - \\tfrac13'}, {draw: {fn: '-x-1/3', domain: [0, 5], color: 'pink', id: 'ps4', label: '$-n - \\tfrac13$', labelAt: 4.2, anchor: 's'}}]},
      {say: "A common slip: trying just lambda n for a linear term. Without the mu, the constants can't match, and you'd get stuck.",
        do: [{math: '\\text{try } \\lambda n \\text{ for } 3n', id: 'bad'}, {strike: 'bad'}, {math: '\\text{try } \\lambda n + \\mu', tone: 'good'}]},
      {say: "So, the takeaway. Guess the shape of the extra term. If it's already in the complementary function, multiply by n.", pause: 1.6,
        do: [{text: 'Same shape as the extra term; times $n$ if it clashes.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 6: putting it together ---------- */
  scenes.push({
    part: 'Finding the constants, and checking', k: [5], layout: 'split',
    figure: seq(5, -9, 85),
    beats: [
      {say: "Let's put it all together, in exam order. Solve u n plus two, minus three u n plus one, plus two u n, equals four, with u nought one and u one three.",
        t: '$u_{n+2} - 3u_{n+1} + 2u_n = 4$, $u_0 = 1$, $u_1 = 3$.',
        do: [{title: 'Putting it together'}, {math: 'u_{n+2} - 3u_{n+1} + 2u_n = 4, \\quad u_0 = 1,\\ u_1 = 3', id: 'q'}]},
      {say: "Here are its first few terms, worked out straight from the relation, one at a time. Our formula will have to hit every one of them.",
        do: [{draw: base(5)}, {draw: {bars: {values: [1, 3, 11, 31, 75], x0: 1, width: 0.6, showValues: true, labels: names(5)}, color: 'blue', id: 'rb'}}]},
      {say: "Step one, the complementary function. The auxiliary equation is m squared minus three m plus two, which is m minus one, times m minus two. Roots one and two.",
        t: '$m^2 - 3m + 2 = (m - 1)(m - 2) = 0$.',
        do: [{math: '(m - 1)(m - 2) = 0 \\ \\Rightarrow\\ A + B \\cdot 2^n', id: 's1', note: 'complementary function'}]},
      {say: "Step two, the particular solution. The extra term is a constant, so we'd try lambda. But wait: a constant is already in the complementary function, because one to the n is one.",
        do: [{highlight: 's1'}, {math: '1^n = 1: \\ \\text{a constant is in } A + B \\cdot 2^n', id: 'cl'}, {text: 'A constant is already in $A + B \\cdot 2^n$: it clashes.', tone: 'accent'}]},
      {say: "So try lambda n. Then lambda times n plus two, minus three lambda times n plus one, plus two lambda n, equals four. The n terms cancel, leaving minus lambda equals four. So lambda is minus four.",
        t: '$\\lambda(n + 2) - 3\\lambda(n + 1) + 2\\lambda n = 4 \\Rightarrow -\\lambda = 4$.',
        do: [{math: '\\lambda(n + 2) - 3\\lambda(n + 1) + 2\\lambda n = -\\lambda = 4', id: 's2'}, {math: '\\lambda = -4', id: 's2b', note: 'particular solution $-4n$'}]},
      {say: "Step three, the general solution: A, plus B two to the n, minus four n.", pause: 1.2,
        t: '$u_n = A + B \\cdot 2^n - 4n$.',
        do: [{math: 'u_n = A + B \\cdot 2^n - 4n', id: 'g'}, {box: 'g'}]},
      {say: "Step four, the constants. Only now do we use the starting values. u nought: A plus B is one. u one: A plus two B minus four is three.",
        t: '$u_0$: $A + B = 1$. $u_1$: $A + 2B - 4 = 3$.',
        do: [{clear: 'board'}, {title: 'The constants'}, {math: 'u_0\\!: \\ A + B = 1', id: 'e1'}, {math: 'u_1\\!: \\ A + 2B - 4 = 3', id: 'e2'}]},
      {say: "Subtract: B is six. Then A is minus five. So u n is six times two to the n, minus five, minus four n.", pause: 1.4,
        t: '$B = 6$, $A = -5$: $u_n = 6 \\cdot 2^n - 4n - 5$.',
        do: [{math: 'B = 6,\\ A = -5', id: 'e3'}, {math: 'u_n = 6 \\cdot 2^n - 4n - 5', id: 'ans'}, {box: 'ans'}]},
      {say: "Step five: check. The bars came straight from the relation. One, three, then three times three minus two times one plus four, eleven. Then thirty one, then seventy five.",
        do: [{clear: 'board'}, {title: 'Check'}, {highlight: 'rb'}, {math: 'u_2 = 3(3) - 2(1) + 4 = 11', id: 'k1'}]},
      {say: "Now the formula. n equals two: twenty four, minus eight, minus five, eleven. n equals four: ninety six, minus sixteen, minus five, seventy five. The dots land right on top of the bars.", pause: 1.4,
        t: '$u_2 = 24 - 8 - 5 = 11$, $u_4 = 96 - 16 - 5 = 75$.',
        do: [{draw: [[1, 1], [2, 3], [3, 11], [4, 31], [5, 75]].map(p => ({point: p, color: 'yellow'}))}, {math: '6(4) - 8 - 5 = 11, \\quad 6(16) - 16 - 5 = 75', id: 'k2'}, {box: 'k2'}]},
      {say: "Why check u two, and not just u nought and u one? Because the constants were chosen to fit those two. They'll always match. u two is the first real test.",
        do: [{draw: [{label: [1, 16], text: 'fit', color: 'green', id: 'ft0'}, {label: [2, 18], text: 'fit', color: 'green', id: 'ft1'}]}, Object.assign({draw: {label: [3, 26], text: 'test', color: 'pink', id: 'ft2'}}, {at: 0.6}),
          {text: '$u_0$ and $u_1$ always fit; $u_2$ is the real test.', tone: 'accent'}]},
      {say: "Your turn. Solve u n plus two equals two u n plus one, plus three u n, plus eight, with u nought zero and u one two.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {fade: 'ft0'}, {fade: 'ft1'}, {fade: 'ft2'}, {math: 'u_{n+2} = 2u_{n+1} + 3u_n + 8, \\quad u_0 = 0,\\ u_1 = 2'}, {try: 'Pause the video and try: all five steps, then check $u_2$.', seconds: 60}]},
      {say: "The auxiliary equation m squared minus two m minus three gives three and minus one. No clash, so try lambda: lambda equals two lambda plus three lambda plus eight, so lambda is minus two. Then A plus B is two, and three A minus B is four. A is one and a half, B is a half.",
        t: '$m = 3, -1$; $\\lambda = -2$; $A + B = 2$, $3A - B = 4$.',
        do: [{math: 'm = 3,\\ -1; \\quad \\lambda = -2; \\quad A = 1.5,\\ B = 0.5'}]},
      {say: "So u n is one and a half times three to the n, plus a half times minus one to the n, minus two. Check: the relation gives u two equals four plus eight, twelve. The formula gives thirteen and a half, plus a half, minus two. Twelve.", pause: 1.4,
        t: '$u_n = 1.5 \\cdot 3^n + 0.5(-1)^n - 2$; $u_2 = 12$.',
        do: [{answer: 'u_n = 1.5 \\cdot 3^n + 0.5(-1)^n - 2'}]},
      {say: "The classic mistake: finding A and B from the complementary function alone, before adding the particular solution. The starting values belong to the whole solution.",
        do: [{math: 'A + B = 1 \\text{ and } A + 2B = 3, \\text{ then add } -4n', id: 'bad'}, {strike: 'bad'}, {text: 'Add the particular solution first, then fit the starting values.', tone: 'good'}]},
      {say: "So, the takeaway. Complementary function, particular solution, add them, fit the constants last, then check a term you didn't fit.", pause: 1.6,
        do: [{text: 'CF, then PS, add, fit the constants, check $u_2$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  EL.lec.specs['d2-recur'].video = {asks: 2, scenes};
})();
