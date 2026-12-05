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
  "3": [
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
 "hook": "In a zero-sum game, one player’s gain is the other’s loss. Game theory finds the best strategy against an opponent who is also playing as well as possible, sometimes by mixing choices at random.",
 "ideas": [
  "Playing safe means guarding against the worst. The row player chooses the row whose smallest gain is largest. The column player chooses the column whose largest loss is smallest.",
  "If the row player’s maximin equals the column player’s minimax, the game has a stable solution, a saddle point, and neither player gains by changing.",
  "A row or column that is always worse than another, for the player who chooses it, is dominated and can be removed to simplify the game.",
  "Without a saddle point, players should mix their strategies. For a two by n game, draw each column’s expected gain as a line in p, and the best p is the highest point of the lowest boundary.",
  "Larger games are turned into linear programming problems and solved with the simplex algorithm."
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
  }
 ]
});
