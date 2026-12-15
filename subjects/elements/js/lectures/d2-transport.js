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
