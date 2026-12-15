/* Elements lecture: Game theory (Pearson Edexcel 9FM0, Decision Mathematics 2 · Ch 6). Built by el-lectkit.js from this script. */
EL.lec.compose({
 "id": "d2-games",
 "viz": [
  "table",
  {
   "h": [
    "",
    "Y₁",
    "Y₂",
    "Y₃",
    "row min"
   ],
   "r": [
    [
     "X₁",
     "3",
     "−1",
     "2",
     "−1"
    ],
    [
     "X₂",
     "1",
     "4",
     "0",
     "0"
    ],
    [
     "col max",
     "3",
     "4",
     "2",
     ""
    ]
   ],
   "side": true,
   "hl": [
    [
     1,
     4
    ],
    [
     2,
     3
    ]
   ]
  }
 ],
 "iv": {
  "4": [
   "plot",
   {
    "f": [
     "5x-1",
     "3-5x"
    ],
    "x": [
     0,
     1
    ],
    "y": [
     -2,
     4
    ],
    "sx": 0.2,
    "sy": 1,
    "xl": "p",
    "yl": "gain",
    "pts": [
     [
      0.4,
      1,
      "value 1"
     ]
    ]
   }
  ]
 },
 "hook": "So today, we're going to play games, mathematically. Two players, each choosing a strategy, and whatever one wins, the other loses. Think of a penalty kick: the striker picks a side, the keeper picks a side, and each is trying to outguess the other. And by the end, you'll be able to find the safest strategy, spot a stable solution, and work out the best way to mix your choices at random. Game theory was founded by John von Neumann in the 1920s, and it's used today in economics, sport and politics.",
 "ideas": [
  "So what's a zero-sum game? There are two players, and whatever one gains, the other loses, so the gains always add up to zero. We write it as a pay-off matrix. Have a look at it: the rows are one player's choices, the columns are the other's, and each entry is what the row player wins. Unless you're told otherwise, it's always from the row player's point of view.",
  "Playing safe means guarding against the worst that could happen. The row player looks at the smallest gain in each row, and chooses the row where that's largest: the row maximin. The column player wants the row player's gains to be small. So they look at the largest entry in each column, and choose the column where that's smallest: the column minimax.",
  "Now here's the key test. If the row maximin equals the column minimax, the game has a stable solution, called a saddle point. Neither player can do better by changing their choice on their own, so both should just play safe. The value of the game is that entry. If the two numbers are different, there's no stable solution, and the players need something cleverer.",
  "Before solving, simplify. A row is dominated if another row is at least as good in every column, so the row player would never choose it. Remove it. For the column player, remember they want small numbers. So a column is dominated if another column is smaller or equal in every row. That's the trap: dominance for the column player is the other way round.",
  "Without a saddle point, players should mix their strategies at random. For a two by n game, let p be the chance the row player picks row one. Each column gives a line: the row player's expected gain against that column. Have a look at the graph. The row player is safe on the lowest line, so choose p at the highest point of that lower boundary. The height there is the value. For an n by two game, do the same thing from the column player's side.",
  "And for bigger games, like three by three, we turn the game into a linear program. First, add a constant to every entry so they're all positive. Let p one, p two and p three be the probabilities, and V the value of this new game. Maximise V, subject to V being at most the expected gain against every column, and the probabilities adding up to at most one. Solve it with the simplex method, then subtract the constant to get the real value."
 ],
 "examples": [
  {
   "q": "Find the play-safe strategies for the game with row player’s gains $\\begin{pmatrix} 3 & -1 & 2 \\\\ 1 & 4 & 0 \\end{pmatrix}$.",
   "steps": [
    "\\text{row minima } -1,\\ 0: \\text{ play row 2}",
    "\\text{column maxima } 3,\\ 4,\\ 2: \\text{ play column 3}",
    "0 \\ne 2 \\text{, so there is no stable solution}"
   ],
   "a": "\\text{no saddle point}"
  },
  {
   "q": "Solve the game $\\begin{pmatrix} 4 & -2 \\\\ -1 & 3 \\end{pmatrix}$, which has no saddle point, for the row player.",
   "steps": [
    "4p - 1(1 - p) = -2p + 3(1 - p)",
    "5p - 1 = 3 - 5p \\Rightarrow p = 0.4",
    "\\text{value} = 5(0.4) - 1 = 1"
   ],
   "a": "p = 0.4,\\ \\text{value } 1"
  },
  {
   "q": "In the row player’s gains matrix, column $Y_2$ is $(5, 6)$ and column $Y_3$ is $(2, 1)$. Which column can the column player remove?",
   "steps": [
    "\\text{The column player wants the row player's gains to be small}",
    "2 < 5 \\text{ and } 1 < 6 \\text{, so } Y_3 \\text{ is always better than } Y_2",
    "\\text{Remove } Y_2"
   ],
   "a": "Y_2"
  },
  {
   "q": "Formulate the game $\\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 1 & 2 \\\\ 0 & 3 & -2 \\end{pmatrix}$ (row player's gains) as a linear programming problem for the row player.",
   "steps": [
    "\\text{add } 3: \\ \\begin{pmatrix} 5 & 2 & 3 \\\\ 2 & 4 & 5 \\\\ 3 & 6 & 1 \\end{pmatrix}",
    "\\text{Maximise } P = V",
    "V - 5p_1 - 2p_2 - 3p_3 \\le 0,\\quad V - 2p_1 - 4p_2 - 6p_3 \\le 0,\\quad V - 3p_1 - 5p_2 - p_3 \\le 0",
    "p_1 + p_2 + p_3 \\le 1,\\quad p_1, p_2, p_3 \\ge 0 \\text{; the value of the game is } V - 3"
   ],
   "a": "\\text{maximise } P = V",
   "say": [
    "Add three to every entry so they're all positive.",
    "We want to maximise V, the value of this new game.",
    "Against each column, V must be at most the expected gain. Column one gives five p one plus two p two plus three p three, and the other columns work the same way.",
    "The probabilities add up to at most one, and none is negative. At the end, take three off V to get the real value."
   ]
  }
 ]
});
