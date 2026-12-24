/* Elements lecture: Transportation problems (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 1). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-transport",
 "viz": [
  "table",
  {
   "h": [
    "",
    "P",
    "Q",
    "R",
    "supply"
   ],
   "r": [
    [
     "X",
     "25",
     "5",
     "",
     "30"
    ],
    [
     "Y",
     "",
     "15",
     "5",
     "20"
    ],
    [
     "Z",
     "",
     "",
     "25",
     "25"
    ],
    [
     "demand",
     "25",
     "20",
     "30",
     "75"
    ]
   ],
   "side": true,
   "hl": [
    [
     0,
     1
    ],
    [
     0,
     2
    ],
    [
     1,
     2
    ],
    [
     1,
     3
    ],
    [
     2,
     3
    ]
   ]
  }
 ],
 "hook": "So today, we're going to move goods from factories to shops as cheaply as possible. Each factory can only supply so much, each shop needs a certain amount, and every route has its own cost per item. And by the end, you'll be able to find a first plan, test whether it's the cheapest, and improve it step by step until it is. Problems like this were first studied seriously during the Second World War, for moving supplies. The method we'll use starts with any sensible plan, then keeps finding cheaper ones.",
 "ideas": [
  "So where do we start? Total supply must equal total demand. If it doesn't, add a dummy. If there's too much supply, add a dummy destination that takes the extra. If there's too much demand, add a dummy source. Its costs are all zero, because nothing really gets sent there.",
  "Now a first plan, using the north-west corner method. Start in the top-left cell, and put as much in it as you can: the smaller of that row's supply and that column's demand. Then move right if the row still has supply left, or down if the column still needs more. Have a look at the table: the used cells make a staircase from the top left to the bottom right. A good solution uses exactly m plus n minus one cells, where m is the number of rows and n the number of columns.",
  "But here's a problem that catches people out. Sometimes a row and a column run out at exactly the same time, and you end up with fewer than m plus n minus one cells. That's called degenerate. You can't find all the shadow costs. So put a zero in a suitable empty cell, and treat it as used. It doesn't change the cost, but it lets the method carry on.",
  "So is the plan the cheapest? To check, give each row a shadow cost R, and each column a shadow cost K. In every used cell, R plus K must equal the cost. Start with the first row's R equal to zero, and work out the rest. Then, for each empty cell, the improvement index is its cost, minus its R, minus its K. It tells you how much the total would change for each unit you send that way.",
  "A negative improvement index means using that cell would cut the cost. So which one do you choose? The most negative one: that's the entering cell. And if no index is negative, you can't improve the plan any further. It's optimal, and you can stop.",
  "Now the stepping-stone method. Starting from the entering cell, find a closed cycle that turns corners only at used cells, marking the cells alternately plus and minus. Look at the minus cells, and find the smallest value among them. That cell is the exiting cell: it drops to zero. Move that amount round the cycle, adding in the plus cells and taking away in the minus cells. Then work out new shadow costs and repeat.",
  "Finally, you can write the whole problem as a linear program. Let x i j be the number of units sent from source i to destination j. The objective is to minimise the total cost: the sum of each cost times its x i j. Each source can't send more than its supply, each destination must receive at least its demand, and every x i j is at least zero. You won't solve it that way here, but you do need to write it down."
 ],
 "examples": [
  {
   "q": "Use the north-west corner method with supplies $X\\,30$, $Y\\,20$, $Z\\,25$ and demands $P\\,25$, $Q\\,20$, $R\\,30$.",
   "steps": [
    "XP = 25,\\quad XQ = 5",
    "YQ = 15,\\quad YR = 5",
    "ZR = 25: \\ 5 \\text{ cells} = m + n - 1"
   ],
   "a": "5\\text{ cells used}"
  },
  {
   "q": "Total supply is $75$ and total demand is $70$. What must you do before starting?",
   "steps": [
    "\\text{The problem is unbalanced}",
    "\\text{Add a dummy destination with demand } 5 \\text{ and zero costs}"
   ],
   "a": "\\text{add a dummy}"
  },
  {
   "q": "Find the improvement index of the empty cell $ZP$, with cost $9$, given shadow costs $R_Z = -1$ and $K_P = 5$.",
   "steps": [
    "I_{ZP} = C_{ZP} - R_Z - K_P",
    "= 9 - (-1) - 5 = 5",
    "\\text{Positive, so using } ZP \\text{ would not reduce the cost}"
   ],
   "a": "5"
  },
  {
   "q": "Supplies: $X\\,20$, $Y\\,30$. Demands: $P\\,15$, $Q\\,20$, $R\\,15$. Costs: $X$ to $P, Q, R$ are $4, 6, 8$; $Y$ to $P, Q, R$ are $5, 3, 7$. The north-west corner method gives $XP = 15$, $XQ = 5$, $YQ = 15$, $YR = 15$. Find the improvement indices and the entering cell.",
   "steps": [
    "R_X = 0:\\quad K_P = 4,\\quad K_Q = 6",
    "YQ: R_Y + 6 = 3 \\Rightarrow R_Y = -3;\\quad YR: -3 + K_R = 7 \\Rightarrow K_R = 10",
    "I_{XR} = 8 - 0 - 10 = -2,\\quad I_{YP} = 5 - (-3) - 4 = 4",
    "\\text{The entering cell is } XR \\text{ (index } -2)"
   ],
   "a": "XR",
   "say": [
    "Set the shadow cost of row X to zero. Then the used cells X P and X Q give column costs four and six.",
    "Cell Y Q gives R Y plus six equals three, so R Y is minus three. Then Y R gives K R equals ten.",
    "For the empty cells: X R is eight minus nought minus ten, which is minus two. Y P is five plus three minus four, which is four.",
    "Only X R is negative, so X R is the entering cell."
   ]
  },
  {
   "q": "Carry out one iteration of the stepping-stone method for that problem, and find the new cost.",
   "steps": [
    "\\text{cycle: } XR\\,(+),\\ YR\\,(-),\\ YQ\\,(+),\\ XQ\\,(-)",
    "\\text{least value in a } - \\text{ cell: } XQ = 5 \\text{, so } XQ \\text{ exits}",
    "XP = 15,\\ XR = 5,\\ YQ = 20,\\ YR = 10",
    "\\text{cost} = 60 + 40 + 60 + 70 = 230 \\ (\\text{down } 2 \\times 5 = 10)"
   ],
   "a": "230",
   "say": [
    "The cycle goes X R plus, Y R minus, Y Q plus, X Q minus.",
    "The minus cells hold fifteen and five, so five moves, and X Q is the exiting cell.",
    "The new plan is X P fifteen, X R five, Y Q twenty and Y R ten.",
    "The cost is two hundred and thirty, which is ten less: the index, minus two, times the five units moved."
   ]
  },
  {
   "q": "Write the same problem as a linear programming problem.",
   "steps": [
    "\\text{Let } x_{ij} \\text{ be the number of units sent from } i \\text{ to } j",
    "\\text{Minimise } C = 4x_{XP} + 6x_{XQ} + 8x_{XR} + 5x_{YP} + 3x_{YQ} + 7x_{YR}",
    "x_{XP} + x_{XQ} + x_{XR} \\le 20,\\quad x_{YP} + x_{YQ} + x_{YR} \\le 30",
    "x_{XP} + x_{YP} \\ge 15,\\quad x_{XQ} + x_{YQ} \\ge 20,\\quad x_{XR} + x_{YR} \\ge 15,\\quad x_{ij} \\ge 0"
   ],
   "a": "\\text{minimise } C = \\sum c_{ij}x_{ij}",
   "say": [
    "First define the variables: x i j is the number of units sent from source i to destination j.",
    "The objective is to minimise the total cost: each route's cost times its number of units.",
    "Each source can send at most its supply: twenty from X and thirty from Y.",
    "Each destination must get at least its demand, and every variable is at least zero."
   ]
  }
 ]
});
/* The video, written by hand: short parts, one point of the specification each, in its order. */
(function () {
  /* a transportation table drawn in the figure: header row and column, sources down the side, destinations across,
     supply on the right and demand along the bottom; each cell's cost small in its corner */
  const table = (src, dst, cost, sup, dem) => {
    const m = src.length, n = dst.length, nc = n + 2, nr = m + 2;
    const top = R => nr - R, ctr = (R, C) => [C + 0.5, nr - R - 0.5];
    const lines = [];
    for (let R = 0; R <= nr; R++) lines.push({seg: [[0, top(R)], [nc, top(R)]], color: 'muted'});
    for (let C = 0; C <= nc; C++) lines.push({seg: [[C, 0], [C, nr]], color: 'muted'});
    const heads = [];
    dst.forEach((d, j) => heads.push({label: ctr(0, j + 1), text: '$' + d + '$'}));
    heads.push({label: ctr(0, n + 1), text: '$\\text{sup}$', color: 'muted'});
    src.forEach((s, i) => heads.push({label: ctr(i + 1, 0), text: '$' + s + '$'}));
    heads.push({label: ctr(m + 1, 0), text: '$\\text{dem}$', color: 'muted'});
    const costs = [];
    cost.forEach((row, i) => row.forEach((c, j) => costs.push({label: [j + 1.05, top(i + 1) - 0.05], text: '$' + c + '$', anchor: 'se', color: 'muted'})));
    const sd = [];
    sup.forEach((s, i) => sd.push({label: ctr(i + 1, n + 1), text: '$' + s + '$', id: 'sup' + i}));
    dem.forEach((d, j) => sd.push({label: ctr(m + 1, j + 1), text: '$' + d + '$', id: 'dem' + j}));
    return {
      lines, heads, costs, sd, all: lines.concat(heads, costs, sd),
      /* the units in cell (i, j), a little below and right of the cell's centre, clear of the cost */
      put: (i, j, v, id, color) => ({label: [j + 1.58, top(i + 1) - 0.6], text: '$' + v + '$', id, color: color || 'yellow'}),
      /* a filled cell, to show where we are */
      cell: (i, j, id, color) => ({rect: [[j + 1.04, top(i + 2) + 0.04], 0.92, 0.92], fill: true, id, color: color || 'blue'}),
      /* a corner of a stepping-stone cycle: low in the cell, clear of the cost and the units */
      at: (i, j) => [j + 1.22, top(i + 1) - 0.8],
      /* an improvement index, where the units would go */
      idx: (i, j, v, id) => ({label: [j + 1.58, top(i + 1) - 0.6], text: '$' + v + '$', id, color: 'pink'}),
      /* shadow costs: R down the left, K along the top, each under its name */
      shadowNames: [{label: [-0.45, nr - 0.5], text: '$R_i$', color: 'muted'}, {label: [0.5, nr + 0.45], text: '$K_j$', color: 'muted'}],
      rowLab: (i, v, id, color) => ({label: [-0.45, top(i + 1) - 0.5], text: '$' + v + '$', id, color: color || 'green'}),
      colLab: (j, v, id, color) => ({label: [j + 1.5, nr + 0.45], text: '$' + v + '$', id, color: color || 'green'}),
      /* a sign in a cell's top right corner, for the stepping-stone cycle */
      sign: (i, j, s, id) => ({label: [j + 1.8, top(i + 1) - 0.22], text: s > 0 ? '$+$' : '$-$', id, color: s > 0 ? 'green' : 'pink'}),
      view: [-0.95, nc + 0.1, -0.1, nr + 0.9]
    };
  };

  /* the running example: three depots and three shops */
  const S3 = ['A', 'B', 'C'], D3 = ['P', 'Q', 'R'], C3 = [[5, 3, 6], [4, 7, 5], [6, 4, 3]];
  const run = () => table(S3, D3, C3, [30, 40, 20], [25, 35, 30]);

  const scenes = [];

  /* ---------- Part 1: balancing ---------- */
  scenes.push({
    part: 'Balancing supply and demand', k: [0], layout: 'split',
    figure: {view: [0, 6, -1, 5], axes: false, grid: false, equal: true},
    beats: [
      {say: "So today, we're going to plan deliveries. Factories have goods, shops need them, and every route costs something for each item sent. And by the end, you'll be able to find a first plan, test whether it's the cheapest, and improve it until it is.",
        do: [{title: 'Transportation problems'}, {text: 'Pearson Edexcel 9FM0 · Decision Mathematics 2', tone: 'muted'},
          Object.assign({draw: [{point: [1, 3.5], id: 'A', label: '$A$', anchor: 'n'}, {point: [1, 1.5], id: 'B', label: '$B$', anchor: 's'}]}, {at: 0.3}),
          Object.assign({draw: [{point: [5, 4.2], id: 'P', label: '$P$', anchor: 'n'}, {point: [5, 2.8], id: 'Q', label: '$Q$', anchor: 'n'}, {point: [5, 1.4], id: 'R', label: '$R$', anchor: 'n'}]}, {at: 0.5})]},
      {say: "Here's the set-up. Two factories, A and B, on the left. Three shops, P, Q and R, on the right.",
        do: [{highlight: 'A'}, {highlight: 'B'}, Object.assign({highlight: 'P'}, {at: 0.55}), Object.assign({highlight: 'Q'}, {at: 0.55}), Object.assign({highlight: 'R'}, {at: 0.55})]},
      {say: "Every line is a route. Goods can go from either factory to any shop, and each route has its own cost per unit.",
        do: [{draw: [[1, 3.5], [1, 1.5]].flatMap((a, i) => [[5, 4.2], [5, 2.8], [5, 1.4]].map((b, j) => ({seg: [a, [a[0] + 0.92 * (b[0] - a[0]), a[1] + 0.92 * (b[1] - a[1])]], arrow: true, color: 'muted', id: 'r' + 'AB'[i] + 'PQR'[j]})))}]},
      {say: "Factory A can supply forty units, and factory B thirty five. Shop P wants twenty, Q wants thirty, and R wants fifteen.",
        t: 'Supplies: $A$ 40, $B$ 35. Demands: $P$ 20, $Q$ 30, $R$ 15.',
        do: [{draw: [{label: [0.75, 3.5], text: '$40$', anchor: 'w', color: 'yellow'}, {label: [0.75, 1.5], text: '$35$', anchor: 'w', color: 'yellow'},
          {label: [5.25, 4.2], text: '$20$', anchor: 'e', color: 'yellow'}, {label: [5.25, 2.8], text: '$30$', anchor: 'e', color: 'yellow'}, {label: [5.25, 1.4], text: '$15$', anchor: 'e', color: 'yellow'}]},
          {table: [['', 'P', 'Q', 'R', 'supply'], ['A', '6', '4', '7', '40'], ['B', '5', '8', '3', '35'], ['demand', '20', '30', '15', '']]}]},
      {say: "The table shows the cost of sending one unit along each route. Row A, column Q, is four: so each unit from A to Q costs four.",
        do: [{highlight: 'rAQ'}, {draw: {label: [3, 3.45], text: '$4$', color: 'yellow', id: 'c4'}}, {math: 'A \\to Q\\!: \\ 4 \\text{ per unit}', id: 'aq4'}, {text: 'Rows are sources, columns are destinations, and each cell is the cost per unit.', tone: 'muted'}]},
      {say: "Our job is to decide how many units go along each route, so that the total cost is as small as it can be.", pause: 1,
        do: [{fade: 'c4'}, {text: 'Goal: meet every demand at the least total cost.', id: 'goal', tone: 'accent'}, {math: '\\text{minimise } \\textstyle\\sum \\text{units} \\times \\text{cost}', id: 'gm'}]},
      {say: "But first, a puzzle. Add up the supply. Forty plus thirty five is seventy five.", t: 'Supply: $40 + 35 = 75$.',
        do: [{clear: 'board'}, {title: 'Do the totals match?'}, {math: '40 + 35 = 75', id: 's', note: 'supply'}]},
      {say: "Now the demand. Twenty plus thirty plus fifteen is sixty five.", t: 'Demand: $20 + 30 + 15 = 65$.',
        do: [{math: '20 + 30 + 15 = 65', id: 'd', note: 'demand'}]},
      {say: "So does that matter? Well, yes. The methods in this lesson need every source to send out exactly what it has, and every destination to get exactly what it needs.",
        do: [{highlight: 's'}, {highlight: 'd'}]},
      {say: "With ten more units than the shops want, that's impossible. Ten units would have nowhere to go.", pause: 1,
        do: [{math: '75 - 65 = 10', id: 'ten'}, {draw: {label: [1, 0.6], text: '$10$ spare', color: 'pink', id: 'spare'}}, {text: 'Ten units have nowhere to go.', tone: 'accent'}]},
      {say: "So here's the trick. We invent a shop. A dummy destination, D, that takes the ten spare units.",
        do: [{draw: [{point: [5, 0], id: 'D', label: '$D$', anchor: 'n', color: 'pink'}, {label: [5.25, 0], text: '$10$', anchor: 'e', color: 'pink'},
          {seg: [[1, 3.5], [4.63, 0.33]], arrow: true, dashed: true, color: 'pink', id: 'dA'}, {seg: [[1, 1.5], [4.6, 0.12]], arrow: true, dashed: true, color: 'pink', id: 'dB'}]}, {fade: 'spare'}]},
      {say: "What does sending a unit to the dummy actually mean? It means that unit never leaves the factory. Nothing moves, so nothing is paid.",
        do: [{highlight: 'dA'}, {highlight: 'dB'}, {math: '\\text{sent to } D = \\text{kept at the factory}', id: 'kept'}, {text: 'A unit sent to the dummy stays in its factory.'}]},
      {say: "So the cost of every route to the dummy is zero. Why zero, and not some other number? Well, a cost there would be paid for units that never travel, and the total cost would come out wrong.",
        do: [{draw: [{label: [4.3, 0.98], text: '$0$', color: 'pink', id: 'z1'}, {label: [3.85, -0.05], text: '$0$', color: 'pink', id: 'z2'}]}, {math: '\\text{cost to } D = 0', id: 'c0'}, {text: 'So every dummy cost is $0$.', id: 'zero', tone: 'good'}]},
      {say: "Here's the new table. A fourth column, D, with demand ten and zeros all the way down. Now supply and demand both come to seventy five.",
        do: [{clear: 'board'}, {title: 'The balanced table'}, {table: [['', 'P', 'Q', 'R', 'D', 'supply'], ['A', '6', '4', '7', '0', '40'], ['B', '5', '8', '3', '0', '35'], ['demand', '20', '30', '15', '10', '75']]}]},
      {say: "And when we read off the final answer, any units in column D are simply the stock a factory keeps.", pause: 0.8,
        do: [{highlight: 'D'}, {math: 'D\\!: \\ 10 = \\text{stock kept}', id: 'stk'}, {text: 'Units in column $D$ are stock left at the factory.', tone: 'muted'}]},
      {say: "So here's the rule. If supply is more than demand, add a dummy destination. If demand is more than supply, add a dummy source. Either way, it makes up the difference, and its costs are all zero.", pause: 1.4,
        do: [{clear: 'board'}, {title: 'The rule'}, {text: 'Supply more than demand: add a dummy destination.', id: 'r1'}, {text: 'Demand more than supply: add a dummy source.', id: 'r2'},
          {text: 'It takes, or gives, the difference, and every cost in it is $0$.', id: 'r3', tone: 'accent'}, {highlight: 'D'}, {highlight: 'dA'}, {highlight: 'dB'},
          {math: '\\text{dummy} = |\\text{supply} - \\text{demand}|, \\ \\text{costs } 0', id: 'rm'}]},
      {say: "Your turn. Two depots supply twenty five and thirty. Three shops want twenty, twenty five and twenty five. What do you add to the table?",
        do: [{clear: 'all'}, {title: 'Your turn'}, {text: 'Supplies $25$ and $30$. Demands $20$, $25$ and $25$. What do you add?', id: 'q'},
          {try: 'Pause the video and try: compare the totals, then decide what to add.', seconds: 20}]},
      {say: "Supply is fifty five. Demand is seventy. The shops want fifteen more than the depots have, so add a dummy source with supply fifteen, and zero costs.", pause: 1.4,
        t: 'Supply $55$, demand $70$: add a dummy source with supply $15$ and zero costs.',
        do: [{answer: '\\text{supply } 55 < \\text{demand } 70: \\text{ a dummy source with supply } 15'},
          {draw: [{point: [1, 3.8], id: 'X', label: '$25$', anchor: 'w'}, {point: [1, 2.5], id: 'Y', label: '$30$', anchor: 'w'}, {point: [1, 0.6], id: 'Sd', label: '$15$', anchor: 'w', color: 'pink'},
            {point: [5, 4.2], id: 'P2', label: '$20$', anchor: 'e'}, {point: [5, 2.8], id: 'Q2', label: '$25$', anchor: 'e'}, {point: [5, 1.4], id: 'R2', label: '$25$', anchor: 'e'}]},
          Object.assign({draw: [[5, 4.2], [5, 2.8], [5, 1.4]].map((b, j) => ({seg: [[1, 0.6], [1 + 0.92 * 4, 0.6 + 0.92 * (b[1] - 0.6)]], arrow: true, dashed: true, color: 'pink', id: 'sd' + j}))}, {at: 0.5})]},
      {say: "And in that answer, units from the dummy source are demand that isn't met. Some shop goes short.",
        do: [{highlight: 'sd0'}, {highlight: 'sd1'}, {highlight: 'sd2'}, {math: '\\text{from the dummy} = \\text{demand not met}', id: 'unmet'}, {text: 'Units from a dummy source are demand that is not met.', tone: 'muted'}]},
      {say: "Now, a slip that's easy to make. Demand is bigger, so someone adds a dummy destination. But that makes things worse: the shops already want more than there is.",
        do: [{text: 'Demand is bigger, so add a dummy destination.', id: 'bad'}, {strike: 'bad'}]},
      {say: "Ask: which side is short? The short side gets the dummy. Here the supply is short, so the dummy is a source.",
        do: [{highlight: 'Sd'}, {math: '55 < 70: \\text{ supply is short} \\Rightarrow \\text{dummy source}', id: 'sh'}, {text: 'The side that is short gets the dummy: here, a dummy source.', id: 'good', tone: 'good'}]},
      {say: "So, the takeaway. Balance first: a dummy takes up the difference, at zero cost.", pause: 1.6,
        do: [{text: 'Balance first: a dummy makes up the difference, at zero cost.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 2: north-west corner ---------- */
  {
    const T = run();
    const walk = [[0, 0, 25], [0, 1, 5], [1, 1, 30], [1, 2, 10], [2, 2, 20]];
    const U = table(['X', 'Y'], D3, [[0, 0, 0], [0, 0, 0]], [15, 25], [10, 20, 10]);
    scenes.push({
      part: 'A first plan: the north-west corner method', k: [1], layout: 'split',
      figure: {view: T.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "Now we need a first plan. It doesn't have to be cheap. It just has to be allowed: every depot sends out what it has, and every shop gets what it needs.",
          do: [{title: 'The north-west corner method'}, {text: 'First, any plan that is allowed. Then improve it.', tone: 'muted'}, Object.assign({draw: T.lines}, {at: 0.4})]},
        {say: "Here's our example for the rest of the lesson. Three depots, A, B and C, with thirty, forty and twenty units. Three shops, P, Q and R, wanting twenty five, thirty five and thirty.",
          t: 'Supplies $A$ 30, $B$ 40, $C$ 20; demands $P$ 25, $Q$ 35, $R$ 30.',
          do: [{draw: T.heads}, {draw: T.sd}]},
        {say: "Both totals are ninety, so it's already balanced. The small grey numbers in the corners are the costs per unit.",
          do: [{draw: T.costs.map((c, k) => ({...c, id: 'cc' + k}))}, {math: '30 + 40 + 20 = 25 + 35 + 30 = 90', note: 'balanced'}]},
        {say: "So where do we start? In the top left cell, the north-west corner. That's A to P.",
          do: [{draw: T.cell(0, 0, 'cur')}]},
        {say: "Put in as much as you can. A has thirty, P wants twenty five, so the most is the smaller one: twenty five.",
          t: '$AP = \\min(30, 25) = 25$.',
          do: [{draw: T.put(0, 0, 25, 'x00')}, {math: 'AP = \\min(30,\\ 25) = 25', id: 'm1'}]},
        {say: "Now P has all it needs. Its column is finished. But A still has five left. So we move right, along the row.",
          do: [{fade: 'dem0'}, {draw: {label: [1.5, 0.5], text: '$0$', color: 'muted'}}, {fade: 'sup0'}, {draw: {label: [4.5, 3.5], text: '$5$', id: 'sup0b'}},
            {animate: {id: 'cur', to: {rect: T.cell(0, 1).rect}}}]},
        {say: "A to Q. A has five left, and Q wants thirty five, so five goes in. Now A is empty.",
          do: [{draw: T.put(0, 1, 5, 'x01')}, {fade: 'sup0b'}, {draw: {label: [4.5, 3.5], text: '$0$', color: 'muted'}}, {math: 'AQ = 5', id: 'm2'}]},
        {say: "When a row runs out, move down. When a column runs out, move right. That's the whole rule.", pause: 1,
          do: [{text: 'Row finished: move down. Column finished: move right.', id: 'rule', tone: 'accent'}, {animate: {id: 'cur', to: {rect: T.cell(1, 1).rect}}}]},
        {say: "B to Q. Q still needs thirty, and B has forty. So thirty. Now Q is done, and B has ten left.",
          do: [{draw: T.put(1, 1, 30, 'x11')}, {fade: 'dem1'}, {fade: 'sup1'}, {draw: [{label: [2.5, 0.5], text: '$0$', color: 'muted'}, {label: [4.5, 2.5], text: '$10$', id: 'sup1b'}]}, {math: 'BQ = 30', id: 'm3'}]},
        {say: "Column finished, so move right. B to R: B's last ten.",
          do: [{animate: {id: 'cur', to: {rect: T.cell(1, 2).rect}}}, {draw: T.put(1, 2, 10, 'x12')}, {fade: 'sup1b'}, {fade: 'dem2'}, {draw: [{label: [4.5, 2.5], text: '$0$', color: 'muted'}, {label: [3.5, 0.5], text: '$20$', id: 'dem2b'}]}, {math: 'BR = 10', id: 'm4'}]},
        {say: "Row finished, so move down. C to R. R still needs twenty, and C has exactly twenty. Everything's used up, so we stop.",
          do: [{animate: {id: 'cur', to: {rect: T.cell(2, 2).rect}}}, {draw: T.put(2, 2, 20, 'x22')}, {fade: 'dem2b'}, {fade: 'sup2'}, {draw: [{label: [3.5, 0.5], text: '$0$', color: 'muted'}, {label: [4.5, 1.5], text: '$0$', color: 'muted'}]}, {math: 'CR = 20', id: 'm5'}]},
        {say: "Look at the shape. The used cells make a staircase, from the top left down to the bottom right.", pause: 1,
          do: [{fade: 'cur'}, {draw: walk.map(([i, j]) => T.cell(i, j, 'w' + i + j, 'yellow'))}]},
        {say: "Now count them. Five cells. And that's no accident. With m rows and n columns, a plan like this uses m plus n minus one cells. Here, three plus three minus one is five.",
          t: 'Cells used: $m + n - 1 = 3 + 3 - 1 = 5$.',
          do: [{clear: 'board'}, {title: 'How many cells?'}, {math: 'm + n - 1 = 3 + 3 - 1 = 5', id: 'mn'}, {box: 'mn'}]},
        {say: "So why m plus n minus one? Well, every time you fill a cell, you finish off a row or a column.",
          do: [...walk.map(([i, j], k) => Object.assign({highlight: 'w' + i + j}, {at: 0.1 + 0.15 * k})), {math: '\\text{fill a cell} \\Rightarrow \\text{a row or a column is done}', id: 'fd'}, {text: 'Each cell you fill finishes a row or a column.'}]},
        {say: "There are m plus n rows and columns to finish. And the very last cell finishes a row and a column at the same time.",
          do: [{math: 'm + n = 3 + 3 = 6', id: 'six'}, Object.assign({highlight: 'w22'}, {at: 0.55}), {text: 'There are $m + n$ of them, and the last cell finishes two at once.'}]},
        {say: "So you fill one cell fewer than the number of rows and columns. That's m plus n minus one.", pause: 1.2,
          do: [{math: '6 - 1 = 5 \\text{ cells}', id: 'five'}, {box: 'five'}, {text: 'So: $m + n - 1$ cells.', tone: 'good'}]},
        {say: "And what does this plan cost? Multiply each cell's units by its cost, and add.",
          do: [{clear: 'board'}, {title: 'The cost of the plan'}, {math: '25(5) + 5(3) + 30(7) + 10(5) + 20(3)', id: 'c1'}]},
        {say: "That's one hundred and twenty five, plus fifteen, plus two hundred and ten, plus fifty, plus sixty. Four hundred and sixty.", pause: 1.4,
          t: '$125 + 15 + 210 + 50 + 60 = 460$.',
          do: [{replace: 'c1', math: '125 + 15 + 210 + 50 + 60 = 460'}, {box: 'c1'}]},
        {say: "Notice that the method never looked at the costs. That's why the plan is unlikely to be the best. It's only a starting point.",
          do: [...[...Array(9)].map((_, k) => ({highlight: 'cc' + k})), {math: '\\text{costs used to choose cells: none}', id: 'none'}, {text: 'The method ignores the costs, so this is only a start.', tone: 'muted'}]},
        {say: "Your turn. Supplies: X fifteen, Y twenty five. Demands: P ten, Q twenty, R ten. Use the north-west corner method.",
          do: [{clear: 'board'}, {title: 'Your turn'}, {clear: 'figure'}, {draw: U.lines}, {draw: U.heads}, {draw: U.sd}, {text: 'Supplies $X\\ 15$, $Y\\ 25$. Demands $P\\ 10$, $Q\\ 20$, $R\\ 10$.'}, {try: 'Pause the video and try: fill the table from the top left.', seconds: 25}]},
        {say: "X P is ten, then X Q is five. Then Y Q is fifteen, and Y R is ten. Four cells, which is two plus three minus one.", pause: 1.4,
          t: '$XP = 10$, $XQ = 5$, $YQ = 15$, $YR = 10$: four cells, $2 + 3 - 1$.',
          do: [{answer: 'XP = 10,\\ XQ = 5,\\ YQ = 15,\\ YR = 10 \\quad (4 \\text{ cells})'}, {draw: [U.put(0, 0, 10, 'u00'), U.put(0, 1, 5, 'u01'), U.put(1, 1, 15, 'u11'), U.put(1, 2, 10, 'u12')]}]},
        {say: "A common slip is to start with the cheapest route instead. That's a different method, and in an exam it scores nothing here.",
          do: [{text: 'Start with the cheapest cell.', id: 'bad'}, {strike: 'bad'}, {text: 'Start top left, whatever the costs.', tone: 'good'}]},
        {say: "So, the takeaway. Fill from the top left, move right or down as things run out, and expect m plus n minus one cells.", pause: 1.6,
          do: [{text: 'North-west corner: start top left, move right or down; $m + n - 1$ cells.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 3: degeneracy ---------- */
  {
    const T = table(S3, D3, C3, [20, 35, 25], [20, 30, 30]);
    const V = table(['X', 'Y', 'Z'], D3, C3, [10, 15, 20], [10, 15, 20]);
    scenes.push({
      part: 'Degenerate solutions', k: [2], layout: 'split',
      figure: {view: T.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "Sometimes the north-west corner method gives you fewer cells than you need. Let's see how that happens, and why it's a problem.",
          do: [{title: 'Degenerate solutions'}, Object.assign({draw: T.lines}, {at: 0.3})]},
        {say: "Same costs as before, but now A has twenty, B thirty five and C twenty five. P wants twenty, Q thirty and R thirty.",
          t: 'Supplies $A$ 20, $B$ 35, $C$ 25; demands $P$ 20, $Q$ 30, $R$ 30.',
          do: [{draw: T.heads}, {draw: T.costs}, {draw: T.sd}]},
        {say: "Start top left. A has twenty, and P wants twenty. So twenty goes in, and look what happens: row A and column P run out at the same moment.",
          do: [{draw: [T.cell(0, 0, 'c00', 'yellow'), T.put(0, 0, 20, 'x00')]}, {math: 'AP = 20', id: 'a1', note: 'row A and column P both finished'}]},
        {say: "So we can't move right, and we can't move down. We jump diagonally, to B Q.",
          do: [{draw: [T.cell(1, 1, 'c11', 'yellow'), T.put(1, 1, 30, 'x11')]}, {math: 'BQ = 30', id: 'a2'}]},
        {say: "B Q gets thirty, so Q is done and B has five left. Then B R is five, and C R is twenty five.",
          do: [{draw: [T.cell(1, 2, 'c12', 'yellow'), T.put(1, 2, 5, 'x12'), T.cell(2, 2, 'c22', 'yellow'), T.put(2, 2, 25, 'x22')]}, {math: 'BR = 5,\\quad CR = 25', id: 'a3'}]},
        {say: "Count the cells. Four. But m plus n minus one is five. We're one short.", pause: 1,
          t: 'Four cells, but $m + n - 1 = 5$.',
          do: [{math: '4 < m + n - 1 = 5', id: 'short'}, {highlight: 'short'}]},
        {say: "A plan like this is called degenerate. It happens whenever a row and a column run out together, before the very end.", pause: 1.2,
          do: [{text: 'Degenerate: fewer than $m + n - 1$ cells used.', id: 'def', tone: 'accent'}, {box: 'def'}]},
        {say: "So why is that a problem? In the next part, we'll find a number for each row and each column, using one equation from each used cell.",
          do: [{clear: 'board'}, {title: 'Why it matters'}, {text: 'Each used cell gives one equation linking its row and its column.'}, {draw: T.shadowNames}, {math: 'R_i + K_j = C_{ij} \\ \\text{for each used cell}', id: 'eq'},
            ...['c00', 'c11', 'c12', 'c22'].map((id, k) => Object.assign({highlight: id}, {at: 0.3 + 0.12 * k}))]},
        {say: "Look at the picture. Cell A P links row A to column P. But nothing else in row A or column P is used. They're cut off from the rest.",
          do: [{highlight: 'c00'}, {text: 'Row $A$ and column $P$ are cut off from the rest.', id: 'cut'}]},
        {say: "So we have two separate groups, and nothing joins them. Five unknowns would need five equations, but we have only four.", pause: 1,
          do: [{draw: [{rect: [[0.97, 2.97], 1.06, 1.06], color: 'pink', id: 'g1'}, {rect: [[1.97, 0.97], 2.06, 2.06], color: 'blue', id: 'g2'}]}, {math: '5 \\text{ unknowns}, \\ 4 \\text{ equations}', id: 'ue'},
            {text: 'Two groups, four equations: not enough.', tone: 'muted'}]},
        {say: "The fix is simple. Put a zero in one empty cell, and treat it as used. A zero units doesn't change the plan or its cost.",
          do: [{clear: 'board'}, {title: 'The fix'}, {text: 'Put a $0$ in an empty cell, and count it as used.', id: 'fix', tone: 'good'}, {math: '0 \\text{ units: same plan, same cost}', id: 'same'}]},
        {say: "But which cell? It has to join the two groups. A Q does that: it's in row A, and in column Q with B Q.",
          do: [{draw: [T.cell(0, 1, 'c01', 'green'), T.put(0, 1, 0, 'z01', 'green')]}, {text: '$AQ = 0$ joins row $A$ to column $Q$.', id: 'aq'}]},
        {say: "B P would work too. The usual habit is to put the zero next to where the row and column ran out together, to the right or below.",
          do: [{draw: [T.cell(1, 0, 'c10', 'green'), T.put(1, 0, 0, 'z10', 'muted')]}, {math: 'AQ \\ \\text{or} \\ BP', id: 'or'}, {text: 'Next to where both ran out: to the right or below.', tone: 'muted'}]},
        {say: "Now the used cells make one unbroken staircase again. Five cells, five equations, and every row and column is linked.", pause: 1,
          do: [{fade: 'c10'}, {fade: 'z10'}, {fade: 'g1'}, {fade: 'g2'}, ...['c00', 'c01', 'c11', 'c12', 'c22'].map((id, k) => Object.assign({highlight: id}, {at: 0.2 + 0.12 * k})),
            {math: '5 = m + n - 1', id: 'ok5'}, {text: 'Five cells, all linked: the method can go on.', tone: 'good'}]},
        {say: "One warning. Never put the zero where it makes a closed loop with used cells. A loop adds an equation that tells you nothing new, and something else stays cut off.",
          do: [{draw: [{seg: [T.at(1, 0), T.at(1, 1), T.at(0, 1), T.at(0, 0), T.at(1, 0)], dashed: true, color: 'pink', id: 'bl'}, {label: [1.5, 2.5], text: '$\\times$', color: 'pink', id: 'blx'}]},
            {text: 'The zero must not close a loop of used cells.', tone: 'accent'}]},
        {say: "Your turn. Supplies: X ten, Y fifteen, Z twenty. Demands: P ten, Q fifteen, R twenty. How many zeros do you need, and where could they go?",
          do: [{clear: 'board'}, {title: 'Your turn'}, {clear: 'figure'}, {draw: V.lines}, {draw: V.heads}, {draw: V.sd}, {text: 'Supplies $X\\ 10$, $Y\\ 15$, $Z\\ 20$. Demands $P\\ 10$, $Q\\ 15$, $R\\ 20$.'}, {try: 'Pause the video and try: use the north-west corner method, then count.', seconds: 25}]},
        {say: "X P is ten, Y Q is fifteen, and Z R is twenty. Each one finishes a row and a column together. Three cells, but you need five. So two zeros, for example in X Q and Y R.", pause: 1.4,
          t: '$XP = 10$, $YQ = 15$, $ZR = 20$: three cells, so two zeros, for example in $XQ$ and $YR$.',
          do: [{answer: '3 \\text{ cells, need } 5: \\ 0 \\text{ in } XQ \\text{ and } YR'}, {draw: [V.put(0, 0, 10, 'v00'), V.put(1, 1, 15, 'v11'), V.put(2, 2, 20, 'v22')]},
            Object.assign({draw: [V.cell(0, 1, 'vz1', 'green'), V.put(0, 1, 0, 'v01', 'green'), V.cell(1, 2, 'vz2', 'green'), V.put(1, 2, 0, 'v12', 'green')]}, {at: 0.75})]},
        {say: "And a common mistake later on. The zero cell is used, so it gets an equation, not an improvement index. Don't treat it as empty.",
          do: [{text: 'The $0$ cell is empty, so find its improvement index.', id: 'bad'}, {strike: 'bad'}, {text: 'The $0$ cell is used: it gives a shadow cost equation.', tone: 'good'}]},
        {say: "So, the takeaway. Too few cells? Add a zero that links the table up.", pause: 1.6,
          do: [{text: 'Fewer than $m + n - 1$ cells: add a $0$ that links the table.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 4: shadow costs and improvement indices ---------- */
  {
    const T = run();
    const plan = [[0, 0, 25], [0, 1, 5], [1, 1, 30], [1, 2, 10], [2, 2, 20]];
    scenes.push({
      part: 'Shadow costs and improvement indices', k: [3], layout: 'split',
      figure: {view: T.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "Back to our first plan. It costs four hundred and sixty. Is that the cheapest? There are lots of possible plans, so we need a quick test.",
          do: [{title: 'Can the plan be improved?'}, {draw: T.lines}, {draw: T.heads}, {draw: T.costs}, {draw: T.sd}, {draw: plan.map(([i, j, v]) => T.put(i, j, v, 'x' + i + j))}]},
        {say: "Here's the idea. Pick an empty cell, say B P, and ask: what if we sent one unit that way?",
          do: [{draw: T.cell(1, 0, 'bp', 'pink')}, {text: 'What if one unit went along $BP$?', id: 'q'}]},
        {say: "If B sends one more to P, then B has one too many going out. So B Q has to drop by one.",
          do: [{draw: [T.sign(1, 0, 1, 's10'), T.sign(1, 1, -1, 's11')]}, {math: 'BP + 1,\\quad BQ - 1', id: 'l1'}]},
        {say: "Now Q is one short, so A Q goes up by one. Then A sends one too many, so A P drops by one. And P is back to its twenty five.",
          do: [{draw: [T.sign(0, 1, 1, 's01'), T.sign(0, 0, -1, 's00'), {seg: [T.at(1, 0), T.at(1, 1), T.at(0, 1), T.at(0, 0), T.at(1, 0)], color: 'pink', id: 'loop'}]},
            {math: 'AQ + 1,\\quad AP - 1', id: 'l2'}]},
        {say: "So what does that do to the cost? Plus four for B P, minus seven for B Q, plus three for A Q, minus five for A P.",
          t: 'Change in cost: $+4 - 7 + 3 - 5$.',
          do: [{math: '+4 - 7 + 3 - 5 = -5', id: 'ch'}]},
        {say: "That's minus five. Every unit we send along B P saves five. So the plan can be improved!", pause: 1.4,
          do: [{box: 'ch'}, {text: 'Each unit along $BP$ saves $5$.', tone: 'good'}]},
        {say: "That number is the improvement index of the cell. But tracing a loop for every empty cell is slow. Shadow costs give all of them at once.",
          do: [{clear: 'board'}, {title: 'Shadow costs'}, {text: 'A number $R_i$ for each row and $K_j$ for each column.'}, {highlight: 'loop'},
            ...['loop', 's10', 's11', 's01', 's00', 'bp'].map(id => Object.assign({fade: id}, {at: 0.55})), Object.assign({draw: T.shadowNames}, {at: 0.6})]},
        {say: "Here's the rule. In every used cell, the row's shadow cost plus the column's shadow cost equals the cost of that cell.",
          t: 'In every used cell: $R_i + K_j = C_{ij}$.',
          do: [{math: 'R_i + K_j = C_{ij} \\quad \\text{in used cells}', id: 'rule'}, {box: 'rule'}]},
        {say: "Five used cells give five equations, but there are six unknowns. So we choose one freely. Set R A to zero.",
          do: [{draw: T.rowLab(0, 0, 'ra')}, {math: 'R_A = 0', id: 'e0'}]},
        {say: "A P costs five, so zero plus K P is five. K P is five. And A Q costs three, so K Q is three.",
          t: '$AP$: $K_P = 5$. $AQ$: $K_Q = 3$.',
          do: [{draw: [T.colLab(0, 5, 'kp'), T.colLab(1, 3, 'kq')]}, {math: 'K_P = 5,\\quad K_Q = 3', id: 'e1'}]},
        {say: "B Q costs seven. R B plus three is seven, so R B is four. Then B R costs five, so four plus K R is five, and K R is one.",
          t: '$BQ$: $R_B = 7 - 3 = 4$. $BR$: $K_R = 5 - 4 = 1$.',
          do: [{draw: [T.rowLab(1, 4, 'rb'), T.colLab(2, 1, 'kr')]}, {math: 'R_B = 4,\\quad K_R = 1', id: 'e2'}]},
        {say: "And C R costs three, so R C plus one is three. R C is two.",
          do: [{draw: T.rowLab(2, 2, 'rc')}, {math: 'R_C = 2', id: 'e3'}]},
        {say: "Now the improvement index of an empty cell is its cost, minus its row's shadow cost, minus its column's shadow cost.", pause: 1.2,
          t: '$I_{ij} = C_{ij} - R_i - K_j$ in each empty cell.',
          do: [{clear: 'board'}, {title: 'Improvement indices'}, {math: 'I_{ij} = C_{ij} - R_i - K_j', id: 'ii'}, {box: 'ii'}]},
        {say: "Check it on B P. Its cost is four, R B is four, K P is five. Four minus four minus five is minus five. The same as our loop!",
          t: '$I_{BP} = 4 - 4 - 5 = -5$.',
          do: [{math: 'I_{BP} = 4 - 4 - 5 = -5', id: 'ibp'}, {draw: T.idx(1, 0, -5, 'ibpl')}]},
        {say: "So why does this work? Go round the loop. Each row and each column in it appears once with a plus and once with a minus.",
          do: [{draw: [{seg: [T.at(1, 0), T.at(1, 1), T.at(0, 1), T.at(0, 0), T.at(1, 0)], color: 'pink', id: 'loop3'}, T.sign(1, 1, -1, 't11'), T.sign(0, 1, 1, 't01'), T.sign(0, 0, -1, 't00')]},
            {math: 'C_{BP} - C_{BQ} + C_{AQ} - C_{AP}', id: 'lp'}, {text: 'Round a loop, each row and column comes once with $+$ and once with $-$.'}]},
        {say: "In the used cells, every cost is R plus K, so all those shadow costs cancel out. Only the empty cell's cost, and its own R and K, are left.", pause: 1.2,
          do: [{math: '= C_{BP} - (R_B + K_Q) + (R_A + K_Q) - (R_A + K_P)', id: 'lp2'}, Object.assign({math: '= C_{BP} - R_B - K_P', id: 'lp3'}, {at: 0.55}), {box: 'lp3'},
            {text: 'So the shadow costs cancel, apart from the empty cell\'s own.', tone: 'good'}]},
        {say: "The other empty cells. A R is six minus zero minus one, which is five. C P is six minus two minus five, minus one.",
          t: '$I_{AR} = 6 - 0 - 1 = 5$, $\\ I_{CP} = 6 - 2 - 5 = -1$.',
          do: [{clear: 'board'}, {fade: 'loop3'}, {fade: 't11'}, {fade: 't01'}, {fade: 't00'}, {math: 'I_{AR} = 6 - 0 - 1 = 5', id: 'iar'}, {math: 'I_{CP} = 6 - 2 - 5 = -1', id: 'icp'},
            {draw: [T.idx(0, 2, 5), T.idx(2, 0, -1)]}]},
        {say: "Your turn. Find the improvement index of C Q.",
          do: [{try: 'Pause the video and try: $I_{CQ} = C_{CQ} - R_C - K_Q$.', seconds: 15}]},
        {say: "C Q costs four. Four minus two minus three is minus one.", pause: 1.4, t: '$I_{CQ} = 4 - 2 - 3 = -1$.',
          do: [{answer: 'I_{CQ} = 4 - 2 - 3 = -1'}, {draw: T.idx(2, 1, -1)}]},
        {say: "Watch the signs. It's the cost minus both shadow costs. Adding them, or doing cost minus R plus K, gives nonsense.",
          do: [{math: 'I_{CQ} = 4 - 2 + 3 = 5', id: 'bad'}, {strike: 'bad'}]},
        {say: "So, the takeaway. Shadow costs fit the used cells. The index of an empty cell is how much the cost changes for each unit sent that way.", pause: 1.6,
          do: [{text: 'Index $=$ change in total cost per unit sent through that empty cell.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 5: entering cell and optimality ---------- */
  {
    const T = run();
    const plan = [[0, 0, 25], [0, 1, 5], [1, 1, 30], [1, 2, 10], [2, 2, 20]];
    const fin = [[0, 1, 30], [1, 0, 25], [1, 2, 15], [2, 1, 5], [2, 2, 15]];
    scenes.push({
      part: 'Choosing the entering cell, and when to stop', k: [4], layout: 'split',
      figure: {view: T.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "We have the improvement indices. Five for A R, minus five for B P, and minus one for both C P and C Q. So which cell do we use?",
          do: [{title: 'The entering cell'}, {draw: T.lines}, {draw: T.heads}, {draw: T.costs}, {draw: plan.map(([i, j, v]) => T.put(i, j, v, 'x' + i + j))},
            {draw: [T.idx(0, 2, 5, 'i02'), T.idx(1, 0, -5, 'm5'), T.idx(2, 0, -1, 'i20'), T.idx(2, 1, -1, 'i21')]},
            {table: [['cell', 'AR', 'BP', 'CP', 'CQ'], ['index', '$5$', '$-5$', '$-1$', '$-1$']]}]},
        {say: "A positive index means sending units that way costs more. So A R is no use.",
          do: [{highlight: 'i02'}, {math: 'I_{AR} = 5 > 0', id: 'pos'}, {text: 'Positive: using that cell would cost more.', tone: 'muted'}]},
        {say: "A negative index means it saves money. And we take the most negative one, because it saves the most for each unit moved. That's B P.",
          do: [{draw: T.cell(1, 0, 'bp', 'green')}, {text: 'Most negative index: $BP$ enters.', id: 'ent', tone: 'good'}, {box: 'ent'}]},
        {say: "We call it the entering cell, because it's about to come into the plan.", pause: 1,
          do: [{highlight: 'm5'}]},
        {say: "Is the most negative always the very best choice? Not quite. The saving also depends on how many units can move. But the rule is simple, and it's the one you must use.",
          do: [{highlight: 'm5'}, {math: '\\text{saving} = |I| \\times \\text{units moved}', id: 'sv'}, {text: 'The rule: always the most negative index.', tone: 'accent'}]},
        {say: "And if two cells tie for the most negative index? Choose either one. Both lead to an optimal plan in the end.",
          do: [{highlight: 'i20'}, {highlight: 'i21'}, {math: 'I_{CP} = I_{CQ} = -1: \\text{ either}', id: 'tie'}, {text: 'A tie for most negative: choose either.', tone: 'muted'}]},
        {say: "Now the other question. When do we stop?",
          do: [{clear: 'board'}, {title: 'When to stop'}, {fade: 'bp'}, ...['i02', 'm5', 'i20', 'i21'].map(id => ({highlight: id})), {math: '\\text{every } I_{ij} \\ge 0 \\ ?', id: 'stopq'}]},
        {say: "If no index is negative, there's no cell that would save anything. The plan is optimal, and you stop.", pause: 1.2,
          do: [{text: 'No negative index: the plan is optimal.', id: 'opt', tone: 'good'}, {box: 'opt'}]},
        {say: "So why can't some cleverer change do better? Well, any change to a plan can be built up from moves round loops like the ones we traced. And if every single loop costs extra, so does any mix of them.",
          do: [{math: '\\text{any change} = \\text{loop moves, each } I \\ge 0', id: 'lm'}, {text: 'Every change is made of loop moves, and none of them saves anything.'}]},
        {say: "Here's what an optimal plan looks like. We'll reach it in the next part. Its cost is three hundred and thirty.",
          do: [{clear: 'figure'}, {draw: T.lines}, {draw: T.heads}, {draw: T.costs}, {draw: fin.map(([i, j, v]) => T.put(i, j, v, 'f' + i + j))}]},
        {say: "Its improvement indices are four, four, one and four. None is negative. So no change can make it cheaper.",
          do: [{draw: [T.idx(0, 0, 4), T.idx(0, 2, 4), T.idx(1, 1, 1), T.idx(2, 0, 4)]},
            {table: [['cell', 'AP', 'AR', 'BQ', 'CP'], ['index', '$4$', '$4$', '$1$', '$4$']]}]},
        {say: "And what if an index is exactly zero? Then sending units that way doesn't change the cost. So there's another plan that's just as cheap.", pause: 1,
          do: [{math: 'I = 0 \\Rightarrow \\text{cost unchanged}', id: 'i0'}, {text: 'An index of $0$: another optimal plan with the same cost.', tone: 'muted'}]},
        {say: "Your turn. A table has improvement indices three, minus two, zero and minus four. Is it optimal? If not, which cell enters?",
          do: [{clear: 'board'}, {title: 'Your turn'}, {table: [['cell', 'XQ', 'XR', 'YP', 'ZP'], ['index', '$3$', '$-2$', '$0$', '$-4$']]},
            {try: 'Pause the video and try: optimal, or which cell enters?', seconds: 15}]},
        {say: "Two indices are negative, so it's not optimal. The most negative is minus four, so Z P enters.", pause: 1.4,
          do: [{answer: '\\text{not optimal; } ZP \\text{ enters } (-4)'}]},
        {say: "The mistake to avoid: picking the largest number, or the cheapest cell. The entering cell is the most negative index, nothing else.",
          do: [{text: '$XQ$ enters: it has the biggest index.', id: 'bad'}, {strike: 'bad'}]},
        {say: "So, the takeaway. Most negative index enters. None negative, and you're done.", pause: 1.6,
          do: [{text: 'Most negative index enters; none negative means optimal.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 6: the stepping-stone method ---------- */
  {
    const T = run();
    scenes.push({
      part: 'The stepping-stone method', k: [5], layout: 'split',
      figure: {view: T.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "B P enters. But how many units should go into it? And which cell leaves? That's the stepping-stone method.",
          do: [{title: 'The stepping-stone method'}, {draw: T.lines}, {draw: T.heads}, {draw: T.costs}, {draw: T.sd},
            {draw: [T.put(0, 0, 25, 'x00'), T.put(0, 1, 5, 'x01'), T.put(1, 1, 30, 'x11'), T.put(1, 2, 10, 'x12'), T.put(2, 2, 20, 'x22')]}]},
        {say: "First, the cycle. Start at the entering cell. Move along its row to a used cell, then along that column to a used cell, and so on, turning only at used cells, until you're back.",
          do: [{draw: T.cell(1, 0, 'bp', 'green')}, {text: 'Turn corners only at used cells, and come back to the start.'}]},
        {say: "From B P, along row B to B Q. Up column Q to A Q. Along row A to A P. And down column P, back to B P.",
          do: [{draw: {seg: [T.at(1, 0), T.at(1, 1), T.at(0, 1), T.at(0, 0), T.at(1, 0)], color: 'green', id: 'loop'}}]},
        {say: "Mark the cells plus and minus in turn. The entering cell is plus. So B P plus, B Q minus, A Q plus, A P minus.",
          t: '$BP\\,(+)$, $BQ\\,(-)$, $AQ\\,(+)$, $AP\\,(-)$.',
          do: [{draw: [T.sign(1, 0, 1, 's10'), T.sign(1, 1, -1, 's11'), T.sign(0, 1, 1, 's01'), T.sign(0, 0, -1, 's00')]},
            {math: 'BP\\,(+),\\ BQ\\,(-),\\ AQ\\,(+),\\ AP\\,(-)', id: 'cyc'}]},
        {say: "Each plus cell gains the same number of units, and each minus cell loses that number. So every row and every column still balances.",
          do: [{highlight: 's10'}, {highlight: 's11'}, {math: '\\text{row } B\\!: \\ +\\theta - \\theta = 0', id: 'bal'}, {text: 'Plus cells gain $\\theta$, minus cells lose $\\theta$: every total still balances.'}]},
        {say: "So how many can we move? As many as possible, because each one saves five. But a minus cell can't go below zero.",
          do: [{math: '\\text{saving} = 5\\theta', id: 'sv5'}, {highlight: 's11'}, {highlight: 's00'}, {math: '30 - \\theta \\ge 0, \\quad 25 - \\theta \\ge 0', id: 'nn'}, {text: 'As many as we can: but no cell may go below $0$.', tone: 'accent'}]},
        {say: "The minus cells hold thirty and twenty five. The smaller is twenty five, so theta is twenty five.", pause: 1,
          t: '$\\theta = \\min(30, 25) = 25$.',
          do: [{highlight: 'x11'}, {highlight: 'x00'}, {math: '\\theta = \\min(30,\\ 25) = 25', id: 'th'}, {box: 'th'}]},
        {say: "A P is the cell that hits zero. It's the exiting cell: it leaves the plan.",
          do: [{draw: T.cell(0, 0, 'ex', 'pink')}, {text: '$AP$ exits.', tone: 'muted'}]},
        {say: "Now move twenty five round the cycle. B P goes from nothing to twenty five. B Q drops from thirty to five. A Q rises from five to thirty. And A P drops to zero.",
          do: [{fade: 'x00'}, {fade: 'x01'}, {fade: 'x11'}, {fade: 'loop'}, {fade: 's10'}, {fade: 's11'}, {fade: 's01'}, {fade: 's00'},
            {draw: [T.put(1, 0, 25, 'y10', 'green'), T.put(1, 1, 5, 'y11', 'green'), T.put(0, 1, 30, 'y01', 'green')]}]},
        {say: "Still five used cells, so the plan isn't degenerate. And the new cost? Each of the twenty five units saved five, so the cost falls by one hundred and twenty five.",
          t: 'New cost $= 460 - 5 \\times 25 = 335$.',
          do: [{clear: 'board'}, {title: 'The new cost'}, {math: '460 - 5 \\times 25 = 335', id: 'nc'}, {box: 'nc'}]},
        {say: "Check it directly. Thirty times three, plus twenty five times four, plus five times seven, plus ten times five, plus twenty times three. That's three hundred and thirty five.",
          t: '$90 + 100 + 35 + 50 + 60 = 335$.',
          do: [{math: '30(3) + 25(4) + 5(7) + 10(5) + 20(3) = 335'}]},
        {say: "Then repeat. New shadow costs: R A zero, K Q three, R B four, K P zero, K R one, R C two.",
          do: [{clear: 'board'}, {title: 'Again'}, {math: 'R_A = 0,\\ K_Q = 3,\\ R_B = 4,\\ K_P = 0,\\ K_R = 1,\\ R_C = 2', id: 'sh2'}]},
        {say: "The indices are five for A P, five for A R, four for C P, and minus one for C Q. So C Q enters.",
          t: '$I_{AP} = 5$, $I_{AR} = 5$, $I_{CP} = 4$, $I_{CQ} = -1$.',
          do: [{math: 'I_{AP} = 5,\\ I_{AR} = 5,\\ I_{CP} = 4,\\ I_{CQ} = -1', id: 'in2'}, {draw: T.cell(2, 1, 'cq', 'green')}]},
        {say: "Your turn. Find the cycle for C Q, the value of theta, the exiting cell, and the new cost.",
          do: [{try: 'Pause the video and try: cycle, $\\theta$, exiting cell, new cost.', seconds: 40}]},
        {say: "The cycle is C Q plus, C R minus, B R plus, B Q minus. The minus cells hold twenty and five, so theta is five, and B Q exits. The cost falls by five, to three hundred and thirty.", pause: 1.4,
          t: '$CQ\\,(+)$, $CR\\,(-)$, $BR\\,(+)$, $BQ\\,(-)$; $\\theta = 5$; $BQ$ exits; cost $335 - 5 = 330$.',
          do: [{answer: '\\theta = 5,\\ BQ \\text{ exits, cost } 335 - 1 \\times 5 = 330'},
            {draw: {seg: [T.at(2, 1), T.at(2, 2), T.at(1, 2), T.at(1, 1), T.at(2, 1)], color: 'green', id: 'loop2'}}]},
        {say: "Now the plan is A Q thirty, B P twenty five, B R fifteen, C Q five and C R fifteen. Its indices are four, four, one and four, so it's optimal, as we saw. The least cost is three hundred and thirty.", pause: 1.2,
          do: [{fade: 'loop2'}, {fade: 'y11'}, {fade: 'x12'}, {fade: 'x22'}, {draw: [T.put(1, 2, 15, 'z12', 'green'), T.put(2, 1, 5, 'z21', 'green'), T.put(2, 2, 15, 'z22', 'green')]},
            {text: 'Optimal: least cost $330$.', id: 'opt', tone: 'good'}]},
        {say: "The slip to avoid: taking theta from the plus cells, or taking the biggest value. It's the smallest value in a minus cell, or something goes negative.",
          do: [{text: '$\\theta$ is the largest value in the cycle.', id: 'bad'}, {strike: 'bad'}, {text: '$\\theta$ is the least value in a minus cell.', tone: 'good'}]},
        {say: "So, the takeaway. Cycle, plus and minus in turn, move the smallest minus value. And the cost drops by the index times the units moved.", pause: 1.6,
          do: [{text: 'Change in cost $=$ index $\\times\\ \\theta$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 7: as a linear program ---------- */
  {
    const T = table(['A', 'B'], D3, [[7, 4, 9], [5, 8, 6]], [40, 50], [30, 35, 25]);
    const v = (i, j) => T.put(i, j, 'x_{' + ['A', 'B'][i] + D3[j] + '}', 'v' + i + j, 'blue');
    scenes.push({
      part: 'Writing it as a linear program', k: [6], layout: 'split',
      figure: {view: [-0.1, 5.1, -0.6, 4.4], axes: false, grid: false, equal: true},
      beats: [
        {say: "Last, the same problem written as a linear program. You won't solve it this way by hand, but you do need to write it down.",
          do: [{title: 'As a linear program'}, {draw: T.lines}, {draw: T.heads}, {draw: T.costs}, {draw: T.sd}]},
        {say: "Two depots, A with forty and B with fifty. Three shops, wanting thirty, thirty five and twenty five.",
          t: 'Supplies $A$ 40, $B$ 50; demands $P$ 30, $Q$ 35, $R$ 25.',
          do: [{highlight: 'sup0'}, {highlight: 'sup1'}, ...[0, 1, 2].map(j => Object.assign({highlight: 'dem' + j}, {at: 0.5})), {text: 'Supplies $A\\ 40$, $B\\ 50$. Demands $P\\ 30$, $Q\\ 35$, $R\\ 25$.', tone: 'muted'}]},
        {say: "Step one: the variables. Let x A P be the number of units sent from A to P, and the same for every route. That's six variables, one per cell.",
          t: 'Let $x_{ij}$ be the number of units sent from $i$ to $j$.',
          do: [{draw: [0, 1].flatMap(i => [0, 1, 2].map(j => v(i, j)))}, {text: 'Let $x_{ij}$ be the number of units sent from source $i$ to destination $j$.', id: 'var'}]},
        {say: "Always say what the variables mean, in words. That's a mark in itself.",
          do: [{highlight: 'var'}]},
        {say: "Step two: the objective. Each route's cost times its units, all added up. And we minimise it.",
          do: [{clear: 'board'}, {title: 'Objective'}, {math: '\\text{Minimise } C = 7x_{AP} + 4x_{AQ} + 9x_{AR} + 5x_{BP} + 8x_{BQ} + 6x_{BR}', id: 'obj'}, {box: 'obj'}]},
        {say: "Step three: the constraints. Each depot can't send out more than it has. So row A adds up to at most forty, and row B to at most fifty.",
          t: '$x_{AP} + x_{AQ} + x_{AR} \\le 40$, $\\ x_{BP} + x_{BQ} + x_{BR} \\le 50$.',
          do: [{clear: 'board'}, {title: 'Constraints'}, {math: 'x_{AP} + x_{AQ} + x_{AR} \\le 40', id: 'c1'}, {math: 'x_{BP} + x_{BQ} + x_{BR} \\le 50', id: 'c2'},
            {draw: [T.cell(0, 0, 'r0a', 'green'), T.cell(0, 1, 'r0b', 'green'), T.cell(0, 2, 'r0c', 'green')]}]},
        {say: "And each shop must get at least what it needs. So column P adds up to at least thirty.",
          t: '$x_{AP} + x_{BP} \\ge 30$.',
          do: [{math: 'x_{AP} + x_{BP} \\ge 30', id: 'c3'}, {fade: 'r0a'}, {fade: 'r0b'}, {fade: 'r0c'}, {draw: [T.cell(1, 0, 'c0b', 'yellow'), T.cell(0, 0, 'c0a', 'yellow')]}]},
        {say: "Why less than or equal for supply, but greater than or equal for demand? Because we're minimising cost, the answer will never send extra. So the inequalities are enough, and you don't even need to balance the table first.",
          do: [{highlight: 'sup0'}, {highlight: 'sup1'}, {math: '\\text{supply: } \\le, \\qquad \\text{demand: } \\ge', id: 'ie'}, ...[0, 1, 2].map(j => Object.assign({highlight: 'dem' + j}, {at: 0.3})), {text: 'Supply: at most. Demand: at least. No dummy is needed.', tone: 'accent'}]},
        {say: "Last, no route can carry a negative number of units. Every x i j is at least zero.",
          t: '$x_{ij} \\ge 0$.',
          do: [{math: 'x_{ij} \\ge 0', id: 'c6'}]},
        {say: "So in general: minimise the sum of c i j times x i j, with each source at most its supply, each destination at least its demand, and every variable at least zero.", pause: 1.4,
          t: 'Minimise $\\sum c_{ij}x_{ij}$ subject to $\\sum_j x_{ij} \\le s_i$, $\\sum_i x_{ij} \\ge d_j$, $x_{ij} \\ge 0$.',
          do: [{clear: 'board'}, {title: 'In general'}, {math: '\\text{Minimise } \\textstyle\\sum c_{ij}x_{ij}', id: 'g1'}, {math: '\\textstyle\\sum_j x_{ij} \\le s_i, \\quad \\sum_i x_{ij} \\ge d_j, \\quad x_{ij} \\ge 0', id: 'g2'}, {box: 'g2'}]},
        {say: "With m sources and n destinations, that's m times n variables, and m plus n constraints, as well as the ones saying every variable is at least zero.",
          do: [{math: 'mn = 2 \\times 3 = 6 \\text{ variables}, \\quad m + n = 5 \\text{ constraints}', id: 'cnt'}, {text: '$mn$ variables, $m + n$ constraints, and $x_{ij} \\ge 0$.', tone: 'muted'}]},
        {say: "Your turn. Write the constraint for shop Q, and the one for shop R.",
          do: [{clear: 'board'}, {title: 'Your turn'}, {try: 'Pause the video and try: the constraints for $Q$ and $R$.', seconds: 20}]},
        {say: "Q needs thirty five: x A Q plus x B Q is at least thirty five. And R needs twenty five: x A R plus x B R is at least twenty five.", pause: 1.4,
          t: '$x_{AQ} + x_{BQ} \\ge 35$, $\\ x_{AR} + x_{BR} \\ge 25$.',
          do: [{answer: 'x_{AQ} + x_{BQ} \\ge 35, \\quad x_{AR} + x_{BR} \\ge 25'}]},
        {say: "The usual slip is to write the demand the wrong way round, as at most. Then sending nothing at all would satisfy it, at a cost of zero.",
          do: [{math: 'x_{AQ} + x_{BQ} \\le 35', id: 'bad'}, {strike: 'bad'}, {text: 'With $\\le$, sending nothing would cost $0$ and "win".', tone: 'muted'}]},
        {say: "So, the takeaway. Define the variables, minimise the total cost, supply at most, demand at least, and nothing negative.", pause: 1.6,
          do: [{text: 'Variables, cost to minimise, supply $\\le$, demand $\\ge$, all $\\ge 0$.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  EL.lec.specs['d2-transport'].video = {asks: 2, scenes};
})();
