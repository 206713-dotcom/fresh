/* Elements lecture: Decision analysis (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 8). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-decision",
 "viz": [
  "net",
  {
   "n": [
    [
     0.02,
     0.5,
     "D"
    ],
    [
     0.45,
     0.25,
     "C"
    ],
    [
     0.45,
     0.85,
     "80"
    ],
    [
     0.97,
     0.05,
     "200"
    ],
    [
     0.97,
     0.5,
     "−50"
    ]
   ],
   "e": [
    [
     0,
     1,
     "launch"
    ],
    [
     0,
     2,
     "sell"
    ],
    [
     1,
     3,
     "0.6"
    ],
    [
     1,
     4,
     "0.4"
    ]
   ],
   "hl": [
    0,
    2,
    3
   ],
   "sq": [
    0
   ],
   "bare": [
    2,
    3,
    4
   ]
  }
 ],
 "hook": "So today, we're going to make decisions when the future's uncertain. Should a company launch a new product, or sell the idea? Should you take an umbrella? And by the end, you'll be able to draw a decision tree, work out the expected monetary value of each choice, and use utility to take account of how much someone fears a loss. Here's the surprising part: the choice with the best average isn't always the sensible one.",
 "ideas": [
  "So how do you draw a decision? A decision tree uses a square for a decision, where you choose, and a circle for a chance node, where luck decides. The payoffs go at the ends of the branches. Have a look at the tree: from the square you can launch or sell, and if you launch, the circle splits into success and failure. Read it from left to right, in the order things happen.",
  "Now here's the method. Solve the tree from right to left, the opposite way. At each chance node, work out the expected value of its branches. At each decision node, choose the branch with the best value, and mark the branches you reject with a double line. Keep going until you reach the start.",
  "The expected monetary value, or EMV, is the sum of each probability times its payoff. It's the average result you'd get if you made the same decision many, many times. And losses count as negative payoffs, so don't forget the minus signs. The probabilities at each chance node must add up to one.",
  "But here's the catch. A company might only get one go. A forty percent chance of losing everything might be too much, however good the average. That's where utility comes in. A utility function turns each payoff into a measure of how much it's really worth to the decision maker. Replace the payoffs with utilities, find the expected utility at each chance node, and choose the biggest. A cautious decision maker's utility grows more slowly for big gains, and that can change the best decision.",
  "Finally, say what to do. The optimal strategy isn't just a number. It's the sequence of decisions, including what to do after each chance outcome. For example: launch the product, and if the trial goes badly, sell the idea. Give its expected value too. Questions often ask for exactly this, so write it out in words."
 ],
 "examples": [
  {
   "q": "A company can launch a product (success with probability $0.6$, profit $200$; failure, a loss of $50$) or sell the idea for $80$. Find the EMV of launching and the best decision.",
   "steps": [
    "\\text{EMV(launch)} = 0.6(200) + 0.4(-50) = 100",
    "\\text{EMV(sell)} = 80",
    "100 > 80 \\text{, so launch}"
   ],
   "a": "\\text{launch, EMV } 100"
  },
  {
   "q": "A chance node has outcomes $150$ with probability $0.3$, $60$ with probability $0.5$ and $-40$ with probability $0.2$. Find its EMV.",
   "steps": [
    "0.3(150) + 0.5(60) + 0.2(-40)",
    "= 45 + 30 - 8 = 67"
   ],
   "a": "67"
  },
  {
   "q": "Why might a cautious company sell for $80$ even though launching has the higher EMV?",
   "steps": [
    "\\text{The EMV is a long-run average}",
    "\\text{A risk-averse company may prefer a certain } 80 \\text{ to a } 40\\% \\text{ chance of a loss}",
    "\\text{A utility function can model this attitude to risk}"
   ],
   "a": "\\text{its attitude to risk}"
  },
  {
   "q": "The company's utility for a payoff $x$ is $\\sqrt{x + 50}$. Launching gives $200$ with probability $0.6$ and $-50$ with probability $0.4$; selling gives $80$ for certain. Which option has the greater expected utility?",
   "steps": [
    "E(u)\\text{ for launching} = 0.6\\sqrt{250} + 0.4\\sqrt{0} = 9.49",
    "u \\text{ for selling} = \\sqrt{130} = 11.40",
    "11.40 > 9.49 \\text{, so sell the idea}"
   ],
   "a": "\\text{sell}",
   "say": [
    "For launching, the expected utility is nought point six times the square root of two hundred and fifty, plus nought point four times zero, which is nine point four nine.",
    "For selling, the utility is the square root of a hundred and thirty, which is eleven point four nought.",
    "So with this utility, selling is better, even though launching has the higher expected monetary value. That's the cautious company's choice."
   ]
  }
 ]
});

/* The video, written by hand: one part per syllabus point, on one decision (an outdoor or indoor event, payoffs in
   thousands of pounds) whose tree is drawn and rolled back as it is explained. Checked: outdoors EMV 0.7(8) + 0.3(-4)
   = 4.4 > 4; with a forecast (good 0.6: sun 0.9; bad 0.4: sun 0.4; so P(sun) = 0.7) the EMV is 5.68 - 0.5 = 5.18;
   with u(x) = 1 - ((8 - x)/12)^2, outdoors 0.7 < indoors 8/9. */
(function () {
  const sq = (p, id) => ({rect: [[p[0] - 0.2, p[1] - 0.2], 0.4, 0.4], color: 'white', id});
  const ci = (p, id) => ({circle: [p, 0.2], color: 'white', id});
  const br = (a, b, id, leaf) => ({seg: [[a[0] + 0.2, a[1]], [b[0] - (leaf ? 0 : 0.2), b[1]]], color: 'muted', id});
  const lab = (p, text, id, color = 'white', anchor = 'c') => ({label: p, text, anchor, color, id});
  const val = (p, x, id) => lab([p[0], p[1] + 0.42], '$' + x + '$', id, 'yellow');
  const cut = (a, b, id) => { const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; return {draw: [{seg: [[mx - 0.07, my - 0.17], [mx - 0.07, my + 0.17]], color: 'pink', id: id + 'a'}, {seg: [[mx + 0.07, my - 0.17], [mx + 0.07, my + 0.17]], color: 'pink', id: id + 'b'}]}; };

  /* the event: decide outdoors or indoors */
  const D = [0, 2.6], C = [2.6, 3.6], Ls = [5.0, 4.4], Lr = [5.0, 2.8], Li = [5.0, 1.4];
  const tree1 = (sun = '0.7', rain = '0.3') => [sq(D, 'D'), ci(C, 'C'), br(D, C, 'bo'), br(C, Ls, 'bs', 1), br(C, Lr, 'br', 1), br(D, Li, 'bi', 1),
    lab([0.85, 3.62], '$\\text{outdoors}$', 'lo', 'muted'), lab([2.6, 1.55], '$\\text{indoors}$', 'li', 'muted'),
    lab([3.5, 4.4], '$\\text{sun } ' + sun + '$', 'ls', 'muted'), lab([3.8, 2.75], '$\\text{rain } ' + rain + '$', 'lr', 'muted'),
    lab([5.12, 4.4], '$8$', 'ps', 'white', 'e'), lab([5.12, 2.8], '$-4$', 'pr', 'white', 'e'), lab([5.12, 1.4], '$4$', 'pi', 'white', 'e')];
  const Ci = [2.6, 1.55], Lis = [5.0, 1.95], Lir = [5.0, 1.0];
  const fig1 = {view: [-0.6, 6.1, 0.7, 5.0], axes: false, grid: false, equal: true};

  /* the event with a forecast first */
  const E0 = [0, 3.6], F = [1.4, 5.0], N = [1.9, 1.6], G = [2.8, 6.6], Bd = [2.8, 3.6], Cg = [4.2, 7.3], Cb = [4.2, 4.3];
  const lf = {gs: [5.6, 7.9], gr: [5.6, 6.8], gi: [5.6, 5.9], bs: [5.6, 4.9], bR: [5.6, 3.8], bi: [5.6, 2.9]};
  const tree2 = [sq(E0, 'E0'), ci(F, 'F'), br(E0, F, 'bF'), br(E0, N, 'bN', 1), lab([N[0] + 0.05, N[1]], '$4.4$', 'pN', 'white', 'e'),
    lab([0.6, 4.55], '$\\text{forecast}$', 'lF', 'muted', 'w'), lab([1.05, 3.95], '$-0.5$', 'cF', 'pink'), lab([0.3, 1.85], '$\\text{no forecast}$', 'lN', 'muted'),
    sq(G, 'G'), sq(Bd, 'Bd'), br(F, G, 'bG'), br(F, Bd, 'bB'), lab([1.85, 6.2], '$\\text{good } 0.6$', 'lG', 'muted', 'w'), lab([2.1, 4.5], '$\\text{bad } 0.4$', 'lB', 'muted', 'e'),
    ci(Cg, 'Cg'), ci(Cb, 'Cb'), br(G, Cg, 'bGo'), br(G, lf.gi, 'bGi', 1), br(Bd, Cb, 'bBo'), br(Bd, lf.bi, 'bBi', 1),
    br(Cg, lf.gs, 'bgs', 1), br(Cg, lf.gr, 'bgr', 1), br(Cb, lf.bs, 'bbs', 1), br(Cb, lf.bR, 'bbr', 1),
    lab([4.75, 7.95], '$0.9$', 'qgs', 'muted'), lab([4.95, 6.75], '$0.1$', 'qgr', 'muted'), lab([4.75, 4.95], '$0.4$', 'qbs', 'muted'), lab([4.95, 3.75], '$0.6$', 'qbr', 'muted'),
    ...[['gs', '8'], ['gr', '-4'], ['gi', '4\\ \\text{in}'], ['bs', '8'], ['bR', '-4'], ['bi', '4\\ \\text{in}']].map(([k, x]) => lab([lf[k][0] + 0.1, lf[k][1]], '$' + x + '$', 'p' + k, 'white', 'e'))];
  const fig2 = {view: [-0.6, 6.8, 1.0, 8.6], axes: false, grid: false, equal: true};

  EL.lec.specs['d2-decision'].video = { asks: 2, scenes: [

  { part: 'Decision trees', k: [0], layout: 'split', figure: fig1, beats: [
    { say: "So today, we're going to make decisions when the future is uncertain. And by the end, you'll be able to draw a decision tree, work out the best choice with expected values and with utilities, and state a complete strategy.",
      do: [{title: 'Decision trees'}, {draw: tree1()}] },
    { say: "Here's the situation. You're organising an event. Hold it outdoors, and if it's sunny you make eight thousand pounds, but if it rains you lose four thousand. Hold it indoors, and you make a safe four thousand, whatever the weather.",
      t: "Outdoors: sun, profit $8$ thousand; rain, loss $4$ thousand. Indoors: a safe $4$ thousand.",
      do: [{clear: 'figure'}, {table: [['', 'sun ($0.7$)', 'rain ($0.3$)'], ['outdoors', '$8$', '$-4$'], ['indoors', '$4$', '$4$']], id: 'tab'}, {text: 'Payoffs in thousands of pounds.', tone: 'muted', id: 'k'}] },
    { say: "The forecasters give sun a seventy percent chance. So what should you do? Before we calculate anything, let's draw the problem as a decision tree.",
      do: [{highlight: 'tab'}, {text: 'Draw it as a decision tree first.', tone: 'accent', id: 'go'}] },
    { say: "A decision is drawn as a square. That's a moment where you choose. From it, one branch for each option: outdoors, and indoors.",
      do: [{clear: 'board'}, {text: 'Square: a decision. You choose.', id: 'sq'}, {draw: [sq(D, 'D'), br(D, C, 'bo'), lab([0.85, 3.62], '$\\text{outdoors}$', 'lo', 'muted'), br(D, Li, 'bi', 1), lab([2.6, 1.55], '$\\text{indoors}$', 'li', 'muted')]}] },
    { say: "Outdoors leads to a circle. A circle is a chance node: something you don't control. Here, the weather. Its branches are the outcomes, each with its probability.",
      do: [{text: 'Circle: a chance node. Outcomes with probabilities.', id: 'ci'}, {draw: [ci(C, 'C'), br(C, Ls, 'bs', 1), br(C, Lr, 'br', 1), lab([3.5, 4.4], '$\\text{sun } 0.7$', 'ls', 'muted'), lab([3.8, 2.75], '$\\text{rain } 0.3$', 'lr', 'muted')]}] },
    { say: "And at the ends of the branches, we write the payoffs: what you finally get. Eight, minus four, and four.",
      do: [{text: 'Ends: the payoffs.', id: 'pay'}, {draw: [lab([5.12, 4.4], '$8$', 'ps', 'white', 'e'), lab([5.12, 2.8], '$-4$', 'pr', 'white', 'e'), lab([5.12, 1.4], '$4$', 'pi', 'white', 'e')]}] },
    { say: "Why bother drawing it? Because the tree runs in time order, left to right. It shows exactly what you know at each moment you choose, and what's still left to chance.",
      do: [{text: 'Left to right is time order: what you know when you choose.', tone: 'muted', id: 'why'}, {draw: [{seg: [[0.6, 0.85], [5.6, 0.85]], arrow: true, color: 'yellow', id: 'time'}, lab([0.5, 0.85], '$\\text{time}$', 'tl', 'yellow', 'w')]}, {highlight: 'D', at: 2.5}, {highlight: 'C', at: 3.5}] },
    { say: "So the rules are simple. Squares for decisions, circles for chance, payoffs at the ends. And the probabilities on the branches out of a circle must add up to one.",
      do: [{clear: 'board'}, {fade: 'time'}, {fade: 'tl'}, {list: ['Square: a decision node', 'Circle: a chance node', 'Payoffs at the ends of the branches', 'Probabilities out of a circle add up to $1$']},
        {highlight: 'D', at: 0.8}, {highlight: 'C', at: 1.8}, {highlight: 'ps', at: 2.8}, {highlight: 'pr', at: 2.8}, {highlight: 'pi', at: 2.8}, {highlight: 'ls', at: 4.2}, {highlight: 'lr', at: 4.2}, {math: '0.7 + 0.3 = 1', id: 'one', at: 4.2}], pause: 1.4 },
    { say: "Here's a variation for you. Suppose that indoors, a sunny day costs you some customers, so you'd get three thousand in sun and five thousand in rain. Pause the video. How would the tree change?",
      t: "Your turn: indoors now pays $3$ in sun and $5$ in rain. How does the tree change?",
      do: [{try: 'Pause the video and try: indoors pays $3$ in sun and $5$ in rain. How does the tree change?', seconds: 20}] },
    { say: "Indoors would lead to its own chance node, a circle, with branches for sun and rain, point seven and point three, ending at three and five. Any branch whose result depends on chance needs a circle.",
      t: "Indoors leads to its own chance node: sun $0.7 \\to 3$, rain $0.3 \\to 5$.",
      do: [{answer: 'Indoors gets its own circle: sun $0.7 \\to 3$, rain $0.3 \\to 5$.'}, {fade: 'bi'}, {fade: 'pi'}, {fade: 'li'},
        {draw: [br(D, Ci, 'bi2'), ci(Ci, 'Ci'), br(Ci, Lis, 'bis', 1), br(Ci, Lir, 'bir', 1), lab([Lis[0] + 0.12, Lis[1]], '$3$', 'pis', 'white', 'e'), lab([Lir[0] + 0.12, Lir[1]], '$5$', 'pir', 'white', 'e'),
          lab([3.85, 2.12], '$0.7$', 'qis', 'muted'), lab([1.0, 1.75], '$\\text{indoors}$', 'li2', 'muted'), lab([3.85, 1.0], '$0.3$', 'qir', 'muted')], at: 1}], pause: 1.4 },
    { say: "The common slip is mixing up the shapes: drawing the weather as a square. But you don't choose the weather. If you can't choose it, it's a circle.",
      do: [{text: 'The weather as a square', id: 'm'}, {draw: Object.assign(sq(C, 'Cx'), {color: 'pink'})}, {strike: 'm', at: 2}, {fade: 'Cx', at: 2}, {text: 'You don’t choose the weather: a circle', tone: 'good', id: 'ok', at: 3.5}, {highlight: 'C', at: 3.5}, {highlight: 'Ci', at: 3.5}] },
    { say: "So the takeaway: squares are your choices, circles are chance, and the payoffs go at the ends.",
      do: [{text: 'Squares: decisions. Circles: chance. Payoffs at the ends.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Expected monetary value', k: [2], layout: 'split', figure: {view: [-5.5, 10, -0.6, 1.3], axes: false, grid: false}, beats: [
    { say: "To compare options with chance in them, we need one number for each chance node. Let's build it with a simple game first.",
      do: [{title: 'Expected monetary value'}, {math: '\\text{chance node} \\ \\to\\ \\text{one number}', id: 'one'}] },
    { say: "It costs two pounds to play. You roll a dice. A six wins nine pounds. Anything else wins nothing. So you either end up seven pounds up, or two pounds down.",
      t: "Pay $2$, roll a dice; a six wins $9$. Net: $+7$ (probability $\\tfrac16$) or $-2$ (probability $\\tfrac56$).",
      do: [{text: 'Pay $2$. A six wins $9$. Net: $+7$ or $-2$.', id: 'g'}, {draw: [{seg: [[-3.5, 0], [8.5, 0]], color: 'muted', id: 'ax'}, {label: [-2, -0.3], text: '$-2$', id: 'x1'}, {label: [7, -0.3], text: '$7$', id: 'x2'}]}] },
    { say: "Here are the chances as bars. Minus two has a probability of five sixths. Seven has one sixth.",
      t: "$P(-2) = \\tfrac56$, $P(7) = \\tfrac16$.",
      do: [{draw: [{rect: [[-2.35, 0], 0.7, 0.833], fill: true, color: 'blue', id: 'b1'}, {rect: [[6.65, 0], 0.7, 0.167], fill: true, color: 'blue', id: 'b2'}, {label: [-2, 1.0], text: '$\\tfrac56$', id: 'h1'}, {label: [7, 0.35], text: '$\\tfrac16$', id: 'h2'}]}] },
    { say: "Imagine playing six hundred times. You'd expect about a hundred sixes, so a hundred times seven, and about five hundred losses, five hundred times minus two. That's seven hundred minus a thousand: minus three hundred.",
      t: "In $600$ games: about $100 \\times 7 + 500 \\times (-2) = 700 - 1000 = -300$.",
      do: [{math: '100 \\times 7 + 500 \\times (-2) = -300', id: 'long'}] },
    { say: "So on average, you lose fifty pence a game. That average is the expected monetary value: each payoff times its probability, added up.",
      t: "On average, $-300 \\div 600 = -0.5$ per game: the expected monetary value.",
      do: [{math: '\\text{EMV} = \\sum (\\text{probability} \\times \\text{payoff})', id: 'def'}, {box: 'def'}], pause: 1.4 },
    { say: "Check it directly: one sixth of seven, plus five sixths of minus two. Seven sixths minus ten sixths is minus three sixths: minus a half.",
      t: "$\\tfrac16(7) + \\tfrac56(-2) = \\tfrac76 - \\tfrac{10}6 = -\\tfrac12$.",
      do: [{clear: 'board'}, {math: '\\tfrac16(7) + \\tfrac56(-2) = -\\tfrac12', id: 'emv'}] },
    { say: "Here's a lovely way to see it. The EMV is the balance point. Put the bars on a seesaw, and it balances exactly at minus a half.",
      do: [{draw: [{poly: [[-0.5, -0.02], [-1.1, -0.45], [0.1, -0.45]], fill: true, color: 'yellow', id: 'tri'}, {label: [0.3, -0.3], text: '$-\\tfrac12$', anchor: 'e', color: 'yellow', id: 'trl'}]}, {text: 'The EMV is the balance point of the probabilities.', tone: 'accent', id: 'bal'}] },
    { say: "So why use it? Because it's the long run average. If a firm makes this kind of decision again and again, choosing the higher EMV makes the most money over time.",
      do: [{text: 'EMV: the long-run average payoff per decision.', id: 'why'}, {math: '-300 \\div 600 = -0.5 \\text{ per game}', id: 'lr'}] },
    { say: "Now our event. Outdoors: point seven times eight, plus point three times minus four. That's five point six, minus one point two: four point four thousand pounds.",
      t: "Outdoors: $0.7 \\times 8 + 0.3 \\times (-4) = 5.6 - 1.2 = 4.4$.",
      do: [{clear: 'board'}, {math: '0.7(8) + 0.3(-4) = 5.6 - 1.2 = 4.4', id: 'out'}, {box: 'out'},
        ...['x1', 'x2', 'h1', 'h2', 'trl'].map(id => ({fade: id})), {animate: {id: 'b1', to: {rect: [[-4.35, 0], 0.7, 0.3]}, dur: 1.2}}, {animate: {id: 'b2', to: {rect: [[7.65, 0], 0.7, 0.7]}, dur: 1.2}}, {animate: {id: 'tri', to: {poly: [[4.4, -0.02], [3.8, -0.45], [5.0, -0.45]]}, dur: 1.2}},
        {draw: [{label: [-4, -0.3], text: '$-4$', id: 'y1'}, {label: [8, -0.3], text: '$8$', id: 'y2'}, {label: [-4, 0.45], text: '$0.3$', id: 'g1'}, {label: [8, 0.85], text: '$0.7$', id: 'g2'}, {label: [5.2, -0.3], text: '$4.4$', anchor: 'e', color: 'yellow', id: 'y3'}], at: 1.6}], pause: 1.2 },
    { say: "Your turn. A raffle ticket costs three pounds. There's a point zero four chance of winning fifty, and a point one chance of winning ten. Pause the video and find the EMV of buying a ticket.",
      t: "Your turn: a ticket costs $3$; win $50$ with probability $0.04$, win $10$ with probability $0.1$. The EMV of buying?",
      do: [{clear: 'figure'}, {try: 'Pause the video and try: ticket $3$; $P(50) = 0.04$, $P(10) = 0.1$. The EMV of buying?', seconds: 30}] },
    { say: "Expected winnings are point zero four times fifty, which is two, plus point one times ten, which is one. Three pounds in all. Minus the three pound ticket: zero. On average you break even.",
      t: "$0.04 \\times 50 + 0.1 \\times 10 - 3 = 2 + 1 - 3 = 0$.",
      do: [{answer: '$0.04(50) + 0.1(10) - 3 = 0$'}, {draw: [{seg: [[-3, 0], [8, 0]], color: 'muted', id: 'ax2'},
        {rect: [[-0.5, 0], 2, 0.667], fill: true, color: 'blue', id: 'w50'}, {label: [0.5, 0.33], text: '$2$', id: 'l50'},
        {rect: [[-0.5, 0.667], 2, 0.333], fill: true, color: 'green', id: 'w10'}, {label: [0.5, 0.83], text: '$1$', id: 'l10'},
        {rect: [[4, 0], 2, 1], fill: true, color: 'pink', id: 'tk3'}, {label: [5, 0.5], text: '$3$', id: 'l3'},
        {label: [0.5, -0.3], text: '$\\text{winnings}$', id: 'lw'}, {label: [5, -0.3], text: '$\\text{ticket}$', id: 'lt'}]}], pause: 1.4 },
    { say: "A common mistake: forgetting the cost to play. The prizes alone give three, which looks like a profit. But you paid three to get in.",
      do: [{text: 'EMV $= 2 + 1 = 3$', id: 'm'}, {fade: 'tk3'}, {fade: 'l3'}, {fade: 'lt'}, {strike: 'm', at: 2.5}, {text: 'EMV $= 2 + 1 - 3 = 0$: include the cost', tone: 'good', id: 'ok', at: 4},
        {draw: [{rect: [[4, 0], 2, 1], fill: true, color: 'pink', id: 'tk3b'}, {label: [5, 0.5], text: '$3$', id: 'l3b'}, {label: [5, -0.3], text: '$\\text{ticket}$', id: 'ltb'}], at: 4}] },
    { say: "Another one: the EMV is not a payoff you can actually get. Nobody wins four point four in our event. It's an average over many events.",
      do: [{clear: 'figure'}, {text: 'The EMV need not be a possible payoff: it is an average.', tone: 'muted', id: 'nb'},
        {draw: [{seg: [[-5, 0], [9.5, 0]], color: 'muted', id: 'ax3'}, {rect: [[-4.35, 0], 0.7, 0.3], fill: true, color: 'blue', id: 'e1'}, {rect: [[7.65, 0], 0.7, 0.7], fill: true, color: 'blue', id: 'e2'},
          {label: [-4, -0.3], text: '$-4$', id: 'z1'}, {label: [8, -0.3], text: '$8$', id: 'z2'}, {poly: [[4.4, -0.02], [3.8, -0.45], [5.0, -0.45]], fill: true, color: 'yellow', id: 'tri2'},
          {seg: [[4.4, 0], [4.4, 0.75]], dashed: true, color: 'yellow', id: 'z4'}, {label: [4.4, 0.75], text: '$\\text{no payoff of } 4.4$', anchor: 'n', color: 'yellow', id: 'z3'}]}] },
    { say: "So the takeaway: the expected monetary value is each probability times its payoff, added up. It's the long run average.",
      do: [{text: 'EMV $= \\sum$ probability $\\times$ payoff: the long-run average.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Working from right to left', k: [1], layout: 'split', figure: fig1, beats: [
    { say: "Now we can solve the tree. The rule is: work from right to left. Start at the payoffs, and roll back towards the first decision.",
      do: [{title: 'Working from right to left'}, {draw: tree1()}, {text: 'Work from right to left.', tone: 'accent', id: 'rule'}, {draw: {seg: [[5.6, 4.85], [0.2, 4.85]], arrow: true, color: 'yellow', id: 'rl'}, at: 2.5}] },
    { say: "Why right to left? Because to choose well at a square, you need to know what each branch is worth. And what a branch is worth depends on everything after it.",
      do: [{text: 'A choice needs the value of each branch, which depends on what comes after.', id: 'why'}, {highlight: 'D'}, {highlight: 'bo', at: 1.5}, {highlight: 'bi', at: 1.5}, {highlight: 'C', at: 3}, {highlight: 'ps', at: 3}, {highlight: 'pr', at: 3}] },
    { say: "At a chance node, you don't choose. So its value is the expected value: the EMV. Here, four point four. Write it on the node.",
      t: "At a chance node: its EMV. Here $4.4$.",
      do: [{clear: 'board'}, {math: '\\text{chance node: } 0.7(8) + 0.3(-4) = 4.4', id: 's1'}, {draw: val(C, '4.4', 'vC')}, {highlight: 'C'}] },
    { say: "At a decision node, you do choose. So its value is the best of its branches. Outdoors is worth four point four, and indoors is worth four. Four point four is bigger.",
      t: "At a decision node: the best branch. $\\max(4.4, 4) = 4.4$.",
      do: [{math: '\\text{decision node: } \\max(4.4, \\ 4) = 4.4', id: 's2'}, {draw: val(D, '4.4', 'vD')}, {highlight: 'D'}] },
    { say: "We mark the branch we reject with two little lines, like this, across indoors. So the tree itself shows what to do.",
      do: [cut(D, Li, 'x'), {text: 'Cross out rejected branches with $\\|$.', id: 'cut'}] },
    { say: "So the decision is: hold the event outdoors, with an EMV of four point four thousand pounds.",
      do: [{text: 'Outdoors, EMV $4.4$ thousand pounds.', tone: 'good', id: 'ans'}, {box: 'ans'}], pause: 1.4 },
    { say: "Notice what this is. At each chance node, take the expected value. At each decision node, take the best. Then the value at the first square is what you can expect if you play it well.",
      do: [{clear: 'board'}, {fade: 'rl'}, {list: ['Chance node: the EMV of its branches', 'Decision node: the best branch (cross out the others)', 'The first square: the value of the whole decision']}, {highlight: 'vC', at: 0.6}, {highlight: 'xa', at: 2}, {highlight: 'xb', at: 2}, {highlight: 'vD', at: 3.5}], pause: 1.2 },
    { say: "Your turn. The forecast changes: now there's a point four chance of rain. Pause the video. Roll the tree back again. What should you do?",
      t: "Your turn: $P(\\text{rain}) = 0.4$. Roll back again.",
      do: [{fade: 'vC'}, {fade: 'vD'}, {fade: 'xa'}, {fade: 'xb'}, {fade: 'ls'}, {fade: 'lr'}, {draw: [lab([3.5, 4.4], '$\\text{sun } 0.6$', 'ls2', 'yellow'), lab([3.8, 2.75], '$\\text{rain } 0.4$', 'lr2', 'yellow')]}, {try: 'Pause the video and try: with $P(\\text{rain}) = 0.4$, roll back the tree.', seconds: 30}] },
    { say: "Outdoors is now point six times eight, plus point four times minus four. That's four point eight, minus one point six: three point two. That's less than four, so now you choose indoors.",
      t: "Outdoors: $0.6(8) + 0.4(-4) = 4.8 - 1.6 = 3.2 \\lt 4$, so indoors.",
      do: [{answer: '$0.6(8) + 0.4(-4) = 3.2 \\lt 4$: indoors'}, {draw: [val(C, '3.2', 'vC2'), val(D, '4', 'vD2')]}, cut(D, C, 'y')], pause: 1.4 },
    { say: "Here's the classic mistake: working left to right, picking outdoors because eight is the biggest payoff on the tree. Eight only happens if it's sunny. You can't choose the weather.",
      do: [{clear: 'board'}, {text: 'Outdoors: it has the biggest payoff, $8$', id: 'm'}, {highlight: 'ps'}, {strike: 'm', at: 3}, {text: 'Compare the EMVs of the branches, from the right', tone: 'good', id: 'ok', at: 5}, {highlight: 'vC2', at: 5}, {highlight: 'pi', at: 5}] },
    { say: "So the takeaway: roll back from right to left. Expected values at circles, the best branch at squares, and cross out the rest.",
      do: [{text: 'Right to left: EMV at circles, best branch at squares; cross out the rest.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'Utility and attitudes to risk', k: [3], layout: 'split', figure: {view: [-5.2, 9.2, -0.25, 1.25], axes: true, grid: false}, beats: [
    { say: "So the EMV says go outdoors. But wait. Outdoors has a thirty percent chance of losing four thousand pounds. If that loss would sink your business, would you really take the risk?",
      do: [{title: 'Utility and attitudes to risk'}, {text: 'Outdoors: EMV $4.4$, but a $30\\%$ chance of losing $4$ thousand.', id: 'h'},
        {draw: [{point: [-4, 0], color: 'pink', id: 'q1', label: '$-4$'}, {point: [8, 1], color: 'white', id: 'q2', label: '$8$'}]}] },
    { say: "Most people wouldn't, and that's not irrational. Losing four thousand can hurt far more than gaining eight thousand helps. The EMV can't see that. It treats every pound the same.",
      do: [{text: 'The EMV treats every pound the same. People don’t.', tone: 'accent', id: 'acc'}, {draw: {seg: [[-4, 0], [8, 1]], color: 'muted', dashed: true, id: 'lin', label: '$\\text{EMV}$', labelAt: 0.75}}] },
    { say: "So we use a utility function. It turns each payoff into a measure of how much it's actually worth to the decision maker. Here's one: u of x equals one, minus the square of eight minus x over twelve.",
      t: "A utility function: $u(x) = 1 - \\left(\\dfrac{8 - x}{12}\\right)^2$.",
      do: [{math: 'u(x) = 1 - \\left(\\frac{8 - x}{12}\\right)^2', id: 'u'}, {fade: 'lin'}, {fade: 'q1'}, {fade: 'q2'}, {draw: {fn: '1-((8-x)/12)^2', domain: [-4, 8], color: 'blue', id: 'curve', label: '$u(x)$', labelAt: 0.2, anchor: 'nw'}}] },
    { say: "Look at its shape. It rises steeply at first, then flattens. The first few thousand matter a lot. Extra thousands matter less and less. That bend is what being cautious looks like.",
      do: [{text: 'Steep, then flat: each extra pound matters less. That is caution.', id: 'shape'},
        {draw: {seg: [[-4.2, -0.0236], [-1.8, 0.343]], color: 'green', id: 'st1'}, at: 0.8}, {draw: {seg: [[5.5, 0.9722], [8.5, 1.0139]], color: 'orange', id: 'st2'}, at: 3}] },
    { say: "The values we need: u of eight is one, u of minus four is zero, and u of four is one minus a ninth: eight ninths.",
      t: "$u(8) = 1$, $u(-4) = 0$, $u(4) = 1 - \\tfrac19 = \\tfrac89$.",
      do: [{clear: 'board'}, {math: 'u(8) = 1, \\quad u(-4) = 0, \\quad u(4) = \\tfrac89 \\approx 0.889', id: 'vals'}, {fade: 'st1'}, {fade: 'st2'}, {draw: [{point: [8, 1], color: 'white', id: 'p8'}, {point: [-4, 0], color: 'white', id: 'pm4'}, {point: [4, 0.8889], color: 'green', id: 'p4', label: '$\\text{indoors}$', anchor: 'nw'}]}] },
    { say: "Now the rule. Replace each payoff by its utility, roll back the tree exactly as before, and choose the option with the greatest expected utility.",
      do: [{text: 'Replace payoffs by utilities; choose the greatest expected utility.', id: 'rule'}, {box: 'rule'}], pause: 1.2 },
    { say: "Your turn. Pause the video. Find the expected utility of outdoors and of indoors. Which should a person with this utility choose?",
      do: [{try: 'Pause the video and try: the expected utility of each option. Which is chosen?', seconds: 30}] },
    { say: "Outdoors: point seven times one, plus point three times zero, which is point seven. Indoors: eight ninths, about point eight eight nine. Indoors wins.",
      t: "Outdoors: $0.7(1) + 0.3(0) = 0.7$. Indoors: $\\tfrac89 \\approx 0.889$. Indoors.",
      do: [{answer: 'Outdoors $0.7$, indoors $\\tfrac89 \\approx 0.889$: indoors'}, {draw: [{seg: [[-4, 0], [8, 1]], dashed: true, color: 'orange', id: 'chord'}, {point: [4.4, 0.7], color: 'orange', id: 'pg', label: '$\\text{outdoors}$', anchor: 'se'}]}], pause: 1.4 },
    { say: "The picture shows why. The gamble's expected utility sits on the straight line between its two outcomes. The sure thing sits on the curve, which bends above that line. For a cautious person, a sure four beats a risky four point four.",
      do: [{highlight: 'chord'}, {highlight: 'p4', at: 2}, {text: 'The curve bends above the chord: a sure thing beats a gamble with a similar EMV.', id: 'pic'}] },
    { say: "So utility captures your attitude to risk. A curve that bends down like this means risk averse. A straight line means you only care about the EMV. And a curve bending up would mean you enjoy the risk.",
      do: [{list: ['Bends down: risk averse', 'Straight line: risk neutral (EMV)', 'Bends up: risk seeking']}, {highlight: 'curve', at: 0.5}, {highlight: 'chord', at: 2}, {draw: {fn: '((x+4)/12)^2', domain: [-4, 8], color: 'pink', dashed: true, id: 'seek'}, at: 3.5}] },
    { say: "Now a sneaky mistake. Working out the utility of the EMV, u of four point four, instead of the expected utility. That gives point nine one, which wrongly beats indoors.",
      t: "A sneaky mistake: $u(4.4) = 0.91$. You need the expected utility, $0.7$.",
      do: [{clear: 'board'}, {fade: 'seek'}, {text: 'Outdoors: $u(4.4) = 0.91 \\gt 0.889$', id: 'm'}, {draw: {point: [4.4, 0.91], color: 'pink', id: 'bad'}, at: 0.8}, {strike: 'm', at: 3}, {fade: 'bad', at: 3}, {text: 'Outdoors: $0.7\\,u(8) + 0.3\\,u(-4) = 0.7$', tone: 'good', id: 'ok', at: 5}, {highlight: 'pg', at: 5}] },
    { say: "So the takeaway: replace each payoff by its utility and maximise the expected utility. That builds in how much the decision maker fears losing.",
      do: [{text: 'Maximise expected utility: it builds in the attitude to risk.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]},

  { part: 'The optimal strategy', k: [4], layout: 'split', figure: fig2, beats: [
    { say: "Now a bigger decision. Before choosing, you could pay a weather service five hundred pounds for a detailed forecast. Is it worth it? And what would you do with it?",
      do: [{title: 'The optimal strategy'}, {text: 'Buy a forecast for $0.5$ thousand first?', tone: 'accent', id: 'h'}, {draw: [0, 2, 3, 4, 5, 6, 7].map(i => tree2[i])}] },
    { say: "The forecast is good with probability point six, and then sun has a point nine chance. It's bad with probability point four, and then sun has only a point four chance.",
      t: "Good forecast ($0.6$): $P(\\text{sun}) = 0.9$. Bad forecast ($0.4$): $P(\\text{sun}) = 0.4$.",
      do: [{draw: tree2.filter((x, i) => i === 1 || i >= 8)}, {table: [['forecast', 'probability', '$P(\\text{sun})$'], ['good', '$0.6$', '$0.9$'], ['bad', '$0.4$', '$0.4$']], id: 'ft'}] },
    { say: "Quick sanity check: point six times point nine, plus point four times point four, is point seven. The same chance of sun as before. Good, the numbers are consistent.",
      t: "Check: $0.6(0.9) + 0.4(0.4) = 0.7$.",
      do: [{math: '0.6(0.9) + 0.4(0.4) = 0.7 \\ \\checkmark', id: 'chk'}] },
    { say: "Look at the tree. After the forecast, there's a decision again: a square for outdoors or indoors. Without the forecast, we already know the value: four point four.",
      do: [{highlight: 'G'}, {highlight: 'Bd'}, {highlight: 'pN', at: 2}] },
    { say: "Roll back. After a good forecast, outdoors is point nine times eight, plus point one times minus four: seven point two minus point four, six point eight. That beats four, so outdoors.",
      t: "Good: $0.9(8) + 0.1(-4) = 6.8 \\gt 4$, so outdoors.",
      do: [{clear: 'board'}, {math: '\\text{good: } 0.9(8) + 0.1(-4) = 6.8 \\gt 4', id: 'g'}, {draw: [lab([Cg[0], Cg[1] - 0.45], '$6.8$', 'vCg', 'yellow'), val(G, '6.8', 'vG')]}, cut(G, lf.gi, 'xg')] },
    { say: "Your turn. Pause the video. After a bad forecast, what's outdoors worth, and what should you do?",
      do: [{try: 'Pause the video and try: after a bad forecast, the EMV of outdoors, and the decision.', seconds: 25}] },
    { say: "Point four times eight, plus point six times minus four. That's three point two minus two point four: point eight. Much less than four, so indoors.",
      t: "Bad: $0.4(8) + 0.6(-4) = 0.8 \\lt 4$, so indoors.",
      do: [{answer: '$0.4(8) + 0.6(-4) = 0.8 \\lt 4$: indoors'}, {draw: [lab([Cb[0], Cb[1] - 0.45], '$0.8$', 'vCb', 'yellow'), val(Bd, '4', 'vB')]}, cut(Bd, Cb, 'xb')], pause: 1.4 },
    { say: "Now the forecast's chance node: point six times six point eight, plus point four times four. That's four point zero eight plus one point six: five point six eight.",
      t: "Forecast node: $0.6(6.8) + 0.4(4) = 4.08 + 1.6 = 5.68$.",
      do: [{math: '\\text{forecast: } 0.6(6.8) + 0.4(4) = 5.68', id: 'f'}, {draw: val(F, '5.68', 'vF')}] },
    { say: "Take off the cost: five point six eight minus point five is five point one eight. That beats four point four without the forecast. So buy the forecast.",
      t: "$5.68 - 0.5 = 5.18 \\gt 4.4$: buy the forecast.",
      do: [{math: '5.68 - 0.5 = 5.18 \\gt 4.4', id: 'f2'}, {draw: lab([E0[0], E0[1] - 0.45], '$5.18$', 'vE', 'yellow')}, cut(E0, N, 'xn')], pause: 1.2 },
    { say: "Now, the optimal strategy isn't just buy the forecast. It's the whole plan, including what to do after each outcome. Like this.",
      do: [{clear: 'board'}, {text: 'Buy the forecast. If good, hold it outdoors; if bad, hold it indoors. EMV $5.18$ thousand pounds.', tone: 'good', id: 'strat'}, {box: 'strat'}, {highlight: 'bF', at: 0.5}, {highlight: 'bGo', at: 2}, {highlight: 'bBi', at: 3.5}], pause: 1.6 },
    { say: "And here's a bonus. The forecast raised the EMV from four point four to five point six eight, before its cost. So it's worth paying up to one point two eight thousand pounds for it, and no more.",
      t: "Value of the forecast: $5.68 - 4.4 = 1.28$ thousand: the most worth paying.",
      do: [{math: '5.68 - 4.4 = 1.28', id: 'vf', note: 'the most worth paying for the forecast'}, {highlight: 'vF', at: 1}, {highlight: 'pN', at: 2.5}] },
    { say: "The usual mistake is giving only the first decision, or only the EMV. Buy the forecast, five point one eight, isn't a strategy. Without the plan for each forecast, nobody knows what to do on the day.",
      do: [{text: 'Strategy: buy the forecast, EMV $5.18$', id: 'm'}, {strike: 'm', at: 3}] },
    { say: "So the takeaway: state the optimal strategy as every decision in order, including what to do after each chance outcome, with its EMV.",
      do: [{text: 'Optimal strategy: every decision, after every outcome, with its EMV.', id: 'tk'}, {box: 'tk'}], pause: 1.6 }
  ]}
  ]};
})();
