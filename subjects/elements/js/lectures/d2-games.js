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
/* The video, written by hand: short parts, one point of the specification each, in its order. */
(function () {
  /* a pay-off matrix drawn in the figure: the column player's choices across the top, the row player's down the side,
     and (with extra) a column for row minima and a row for column maxima */
  const mat = (rl, cl, M, extra) => {
    const m = rl.length, n = cl.length, nc = n + 1 + (extra ? 1 : 0), nr = m + 1 + (extra ? 1 : 0);
    const ctr = (R, C) => [C + 0.5, nr - R - 0.5];
    const lines = [];
    for (let R = 1; R <= m + 1; R++) lines.push({seg: [[0, nr - R], [n + 1, nr - R]], color: 'muted'});
    for (let C = 1; C <= n + 1; C++) lines.push({seg: [[C, nr - m - 1], [C, nr]], color: 'muted'});
    const heads = [...cl.map((c, j) => ({label: ctr(0, j + 1), text: '$' + c + '$', id: 'hc' + j})), ...rl.map((r, i) => ({label: ctr(i + 1, 0), text: '$' + r + '$', id: 'hr' + i}))];
    if (extra) heads.push({label: ctr(0, n + 1), text: '$\\min$', color: 'green'}, {label: ctr(m + 1, 0), text: '$\\max$', color: 'orange'});
    const ent = [];
    M.forEach((row, i) => row.forEach((v, j) => ent.push({label: ctr(i + 1, j + 1), text: '$' + v + '$', id: 'e' + i + j})));
    return {
      lines, heads, ent, all: lines.concat(heads, ent),
      rmin: (i, v, id) => ({label: ctr(i + 1, n + 1), text: '$' + v + '$', id: id || 'rm' + i, color: 'green'}),
      cmax: (j, v, id) => ({label: ctr(m + 1, j + 1), text: '$' + v + '$', id: id || 'cm' + j, color: 'orange'}),
      cell: (i, j, id, color) => ({rect: [[j + 1.06, nr - i - 1.94], 0.88, 0.88], fill: true, id, color: color || 'yellow'}),
      row: (i, id, color) => ({rect: [[1.04, nr - i - 1.96], n - 0.08, 0.92], fill: true, id, color: color || 'blue'}),
      col: (j, id, color) => ({rect: [[j + 1.04, nr - m - 0.96], 0.92, m - 0.08], fill: true, id, color: color || 'pink'}),
      at: (i, j) => ctr(i + 1, j + 1),
      view: [-0.15, nc + 0.15, -0.15, nr + 0.15]
    };
  };
  const X = k => 'X_' + k, Y = k => 'Y_' + k;

  const scenes = [];

  /* ---------- Part 1: zero-sum games ---------- */
  {
    const F = mat(['A_1', 'A_2'], ['B_1', 'B_2'], [[2, -3], [-3, 4]]);
    scenes.push({
      part: 'Zero-sum games and the pay-off matrix', k: [0], layout: 'split',
      figure: {view: F.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "So today, we're going to play games, and win them, mathematically. Two players, each choosing at the same moment, each trying to outguess the other. And by the end, you'll be able to find each player's safest choice, spot when a game has a stable answer, and work out the best way to mix your choices at random.",
          do: [{title: 'Game theory'}, {text: 'Pearson Edexcel 9FM0 · Decision Mathematics 2', tone: 'muted'}, Object.assign({draw: F.lines}, {at: 0.3}), Object.assign({draw: F.heads}, {at: 0.45})]},
        {say: "Here's a game. Ana and Ben each hold up one or two fingers, at the same time. If the total is even, Ana wins that many points from Ben. If it's odd, Ben wins that many from Ana.",
          do: [{text: 'Ana and Ben each show $1$ or $2$ fingers.'}, {text: 'Total even: Ana wins the total. Total odd: Ben wins the total.', id: 'rules'}, {highlight: 'hr0'}, {highlight: 'hr1'}, Object.assign({highlight: 'hc0'}, {at: 0.3}), Object.assign({highlight: 'hc1'}, {at: 0.3})]},
        {say: "Sounds fair, doesn't it? Hold on to that thought. By the end of this lesson, you'll be able to show that it isn't.",
          do: [{text: 'Is it fair?', tone: 'accent'}, {draw: [0, 1, 2, 3].map(k => ({label: F.at(k >> 1, k & 1), text: '$?$', color: 'muted', id: 'q' + k}))}]},
        {say: "Notice something. Whatever Ana wins, Ben loses, and the other way round. Their gains always add up to zero. That's called a zero-sum game.", pause: 1.2,
          do: [{clear: 'board'}, {title: 'Zero-sum'}, {text: 'Two players; one player\'s gain is the other\'s loss.', id: 'zs', tone: 'good'}, {box: 'zs'}]},
        {say: "So we only need one table of numbers: the pay-off matrix. The rows are Ana's choices, the columns are Ben's, and each entry is what Ana gains.",
          do: [{highlight: 'hr0'}, {highlight: 'hc0'}, {text: 'Rows: Ana\'s choices. Columns: Ben\'s. Entries: what Ana gains.'}, {text: '$A_1$: Ana shows one finger; $B_2$: Ben shows two.', tone: 'muted'}]},
        {say: "A one means one finger. If both show one, the total is two, which is even, so Ana gains two.",
          do: [{fade: 'q0'}, {draw: F.cell(0, 0, 'c00')}, {draw: F.ent[0]}, {math: '1 + 1 = 2 \\text{ (even): Ana gains } 2', id: 'r1'}]},
        {say: "Ana one, Ben two. The total is three, which is odd, so Ben wins three. From Ana's side, that's minus three.",
          do: [{fade: 'q1'}, {fade: 'c00'}, {draw: F.ent[1]}, {math: '1 + 2 = 3 \\text{ (odd): Ana gains } -3', id: 'r2'}]},
        {say: "The same if Ana shows two and Ben shows one: minus three. And if both show two, the total is four, so Ana gains four.",
          do: [{fade: 'q2'}, {fade: 'q3'}, {draw: [F.ent[2], F.ent[3]]}, {math: '2 + 2 = 4: \\text{ Ana gains } 4', id: 'r3'}]},
        {say: "A negative entry is a loss for the row player. And unless a question says otherwise, the matrix always shows the row player's gains.", pause: 1.2,
          do: [{clear: 'board'}, {title: 'Reading the matrix'}, {text: 'Entries are the row player\'s gains; a negative entry is a loss.', id: 'read', tone: 'accent'}, {box: 'read'}]},
        {say: "So what does the game look like from Ben's side? His gains are the negatives of Ana's. And his choices should be the rows, so we also swap rows and columns.",
          do: [{text: 'Ben\'s matrix: change every sign, and swap rows and columns.'}, {math: '\\text{Ben} = -\\,(\\text{Ana})^{\\mathsf T}', id: 'bt'}]},
        {say: "Ben's matrix has his choices down the side. Ben one: minus two against Ana one, three against Ana two. Ben two: three, then minus four.",
          do: [{math: '\\text{Ana: } \\begin{pmatrix} 2 & -3 \\\\ -3 & 4 \\end{pmatrix} \\qquad \\text{Ben: } \\begin{pmatrix} -2 & 3 \\\\ 3 & -4 \\end{pmatrix}', id: 'ben'}]},
        {say: "Why swap? Because each player's own choices go down the side of their own matrix. Here the matrix is symmetric, so swapping changes nothing you can see. But usually it does.",
          do: [{text: 'Each player\'s own choices go down the side.', tone: 'muted'}, {highlight: 'e01'}, {highlight: 'e10'}, {math: '\\begin{pmatrix} 2 & -3 \\\\ -3 & 4 \\end{pmatrix}^{\\mathsf T} = \\begin{pmatrix} 2 & -3 \\\\ -3 & 4 \\end{pmatrix}', id: 'sym'}]},
        {say: "Your turn. The row player's gains are two, minus one, four in the first row, and zero, three, minus two in the second. Write the column player's matrix.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {math: '\\begin{pmatrix} 2 & -1 & 4 \\\\ 0 & 3 & -2 \\end{pmatrix}'}, {try: 'Pause the video and try: the column player\'s gains, with their choices as rows.', seconds: 25}]},
        {say: "Change every sign, and turn each column into a row. So minus two, zero. Then one, minus three. Then minus four, two. Three rows and two columns.", pause: 1.4,
          do: [{answer: '\\begin{pmatrix} -2 & 0 \\\\ 1 & -3 \\\\ -4 & 2 \\end{pmatrix}'}]},
        {say: "The slip here is to change the signs and forget to swap. You'd get a two by three matrix, with the wrong player's choices down the side.",
          do: [{math: '\\begin{pmatrix} -2 & 1 & -4 \\\\ 0 & -3 & 2 \\end{pmatrix}', id: 'bad'}, {strike: 'bad'}]},
        {say: "So, the takeaway. In a zero-sum game, one matrix says it all: the row player's gains.", pause: 1.6,
          do: [{text: 'Zero-sum: one matrix, of the row player\'s gains.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 2: playing safe ---------- */
  {
    const M = [[4, -2, 3], [1, 0, 2], [-3, 5, -1]];
    const F = mat([X(1), X(2), X(3)], [Y(1), Y(2), Y(3)], M, true);
    scenes.push({
      part: 'Playing safe', k: [1], layout: 'split',
      figure: {view: F.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "Here's a bigger game. The row player chooses X one, X two or X three. The column player chooses Y one, Y two or Y three.",
          do: [{title: 'Playing safe'}, {draw: F.lines}, {draw: F.heads}, {draw: F.ent}]},
        {say: "So which row should the row player choose? X three has a five in it, the biggest prize on the board. Tempting!",
          do: [{draw: F.cell(2, 1, 'big', 'green')}, {text: 'Go for the $5$?'}]},
        {say: "But think about the risk. If the other player guesses it, they'll pick Y one, and you lose three. Playing safe means guarding against the worst that could happen.",
          do: [{fade: 'big'}, {draw: F.cell(2, 0, 'risk', 'pink')}, {text: 'Playing safe: guard against the worst case.', id: 'safe', tone: 'accent'}]},
        {say: "So for each row, find the worst outcome: the smallest entry. Row one: minus two. Row two: zero. Row three: minus three.",
          do: [{fade: 'risk'}, {draw: [F.rmin(0, -2), F.rmin(1, 0), F.rmin(2, -3)]}, {math: '\\text{row minima: } -2,\\ 0,\\ -3', id: 'rm'}]},
        {say: "Then choose the row whose worst case is best. That's the largest of the row minima: zero, in row X two. It's called the row maximin.", pause: 1.2,
          do: [{draw: F.row(1, 'r2', 'green')}, {math: '\\text{maximin} = \\max(-2,\\ 0,\\ -3) = 0', id: 'mm'}, {box: 'mm'}]},
        {say: "Playing X two, the row player is sure to gain at least zero, whatever the other player does.",
          do: [{highlight: 'e10'}, {highlight: 'e11'}, {highlight: 'e12'}, {math: 'X_2\\!: \\ 1,\\ 0,\\ 2 \\ \\ge 0', id: 'g0'}, {text: 'Play $X_2$: gain at least $0$, guaranteed.', tone: 'good'}]},
        {say: "Now the column player. Remember, the entries are what the row player gains. So the column player wants them small.",
          do: [{clear: 'board'}, {title: 'The column player'}, {text: 'The column player wants the entries to be small.', tone: 'accent'}, {fade: 'r2'}, {draw: F.cell(0, 1, 'cp', 'green')}, {math: '-2: \\text{ good for the column player}', id: 'cpm'}]},
        {say: "So for them, the worst case in each column is the largest entry. Column one: four. Column two: five. Column three: three.",
          do: [{fade: 'cp'}, {draw: [F.cmax(0, 4), F.cmax(1, 5), F.cmax(2, 3)]}, {math: '\\text{column maxima: } 4,\\ 5,\\ 3', id: 'cm'}]},
        {say: "And they choose the smallest of those: three, in column Y three. That's the column minimax.", pause: 1.2,
          do: [{draw: F.col(2, 'c3', 'orange')}, {math: '\\text{minimax} = \\min(4,\\ 5,\\ 3) = 3', id: 'mx'}, {box: 'mx'}]},
        {say: "Playing Y three, the column player never loses more than three.",
          do: [{highlight: 'e02'}, {highlight: 'e12'}, {highlight: 'e22'}, {math: 'Y_3\\!: \\ 3,\\ 2,\\ -1 \\ \\le 3', id: 'l3'}, {text: 'Play $Y_3$: lose at most $3$, guaranteed.', tone: 'good'}]},
        {say: "Notice you don't need the column player's own matrix for this. Their worst case is just the biggest number in each column.",
          do: [{highlight: 'cm0'}, {highlight: 'cm1'}, {highlight: 'cm2'}, {math: '\\text{column player\'s worst} = \\text{column max}', id: 'cw'}, {text: 'No need to turn the matrix round: use column maxima.', tone: 'muted'}]},
        {say: "So the play-safe strategies are X two and Y three. If both play safe, the row player gains two.",
          t: 'Play safe: $X_2$ and $Y_3$, giving the row player $2$.',
          do: [{draw: F.cell(1, 2, 'both', 'yellow')}, {math: 'X_2,\\ Y_3 \\Rightarrow 2', id: 'both'}]},
        {say: "Your turn. The row player's gains are three, minus one, two in row one, and minus two, one, four in row two. Find both play-safe strategies.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {math: '\\begin{pmatrix} 3 & -1 & 2 \\\\ -2 & 1 & 4 \\end{pmatrix}'}, {try: 'Pause the video and try: row minima, then column maxima.', seconds: 30}]},
        {say: "Row minima are minus one and minus two, so the row player plays row one. Column maxima are three, one and four, so the column player plays column two.", pause: 1.4,
          t: 'Row minima $-1, -2$: play $X_1$. Column maxima $3, 1, 4$: play $Y_2$.',
          do: [{answer: '\\text{maximin } -1 \\ (X_1), \\quad \\text{minimax } 1 \\ (Y_2)'}]},
        {say: "The classic slip: the column player using column minima, as if they wanted big numbers. They want small numbers, so look at the biggest in each column.",
          do: [{text: 'Column player: the column with the largest minimum.', id: 'bad'}, {strike: 'bad'}, {text: 'Column player: the column with the smallest maximum.', tone: 'good'}]},
        {say: "So, the takeaway. Row player: maximise the row minimum. Column player: minimise the column maximum.", pause: 1.6,
          do: [{text: 'Row: max of row minima. Column: min of column maxima.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 3: stable solutions ---------- */
  {
    const M = [[5, 2, 4], [3, 1, 6], [6, 3, 7]];
    const F = mat([X(1), X(2), X(3)], [Y(1), Y(2), Y(3)], M, true);
    const G = mat([X(1), X(2), X(3)], [Y(1), Y(2), Y(3)], [[4, -2, 3], [1, 0, 2], [-3, 5, -1]], true);
    /* an arrow from one cell to another that stops short of both numbers (dx moves it sideways, clear of a number it passes) */
    const ar = (p, q, dx = 0) => { const ux = Math.sign(q[0] - p[0]), uy = Math.sign(q[1] - p[1]);
      return [[p[0] + 0.25 * ux + dx, p[1] + 0.25 * uy], [q[0] - 0.25 * ux + dx, q[1] - 0.25 * uy]]; };
    scenes.push({
      part: 'Stable solutions and saddle points', k: [2], layout: 'split',
      figure: {view: F.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "In the last game, the row player could guarantee zero, and the column player could hold them to three. There's a gap between zero and three. What happens in that gap?",
          do: [{title: 'Stable or not?'}, {draw: G.lines}, {draw: G.heads}, {draw: G.ent}, {draw: [G.rmin(0, -2), G.rmin(1, 0), G.rmin(2, -3), G.cmax(0, 4), G.cmax(1, 5), G.cmax(2, 3)]},
            {math: '\\text{maximin } 0 \\ne \\text{minimax } 3', id: 'gap'}]},
        {say: "Say both play safe: X two against Y three. But if the column player expects X two, they'd do better with Y two, and give away nothing at all.",
          do: [{draw: G.cell(1, 2, 's1')}, {draw: {seg: ar(G.at(1, 2), G.at(1, 1)), arrow: true, color: 'pink', id: 'a1'}}]},
        {say: "Then the row player, expecting Y two, switches to X three, and wins five. Then the column player switches to Y one. And round it goes.",
          do: [{draw: {seg: ar(G.at(1, 1), G.at(2, 1)), arrow: true, color: 'green', id: 'a2'}}, {draw: {seg: ar(G.at(2, 1), G.at(2, 0)), arrow: true, color: 'pink', id: 'a3'}},
            {draw: {seg: ar(G.at(2, 0), G.at(0, 0), -0.3), arrow: true, color: 'green', id: 'a4'}}, {text: 'Each player keeps switching: nothing settles.', tone: 'accent'}]},
        {say: "Nobody settles down. That game has no stable solution.", pause: 1,
          do: [{highlight: 'a1'}, Object.assign({highlight: 'a2'}, {at: 0.2}), Object.assign({highlight: 'a3'}, {at: 0.4}), Object.assign({highlight: 'a4'}, {at: 0.6}), {math: '\\text{no cell where both stay}', id: 'nost'}, {text: 'No stable solution.', tone: 'muted'}]},
        {say: "Now a different game. Row minima: two, one, three. So the maximin is three, in row X three.",
          do: [{clear: 'all'}, {draw: F.lines}, {draw: F.heads}, {draw: F.ent}, {draw: [F.rmin(0, 2), F.rmin(1, 1), F.rmin(2, 3)]}, {math: '\\text{maximin} = \\max(2,\\ 1,\\ 3) = 3', id: 'a'}]},
        {say: "Column maxima: six, three, seven. So the minimax is three, in column Y two.",
          do: [{draw: [F.cmax(0, 6), F.cmax(1, 3), F.cmax(2, 7)]}, {math: '\\text{minimax} = \\min(6,\\ 3,\\ 7) = 3', id: 'b'}]},
        {say: "They're equal! Both are three, and they meet at the same cell: X three, Y two.", pause: 1.2,
          do: [{draw: F.cell(2, 1, 'sp', 'green')}, {math: '\\text{maximin} = \\text{minimax} = 3', id: 'eq'}, {box: 'eq'}]},
        {say: "Does anyone want to switch now? If the row player moves to X one or X two, against Y two they'd get two or one. Worse than three.",
          do: [{draw: {seg: ar(F.at(2, 1), F.at(0, 1), 0.3), arrow: true, dashed: true, color: 'muted', id: 'up'}}, {text: 'Row player switching: $2$ or $1$, worse.'}]},
        {say: "If the column player moves to Y one or Y three, against X three they'd hand over six or seven. Much worse.",
          do: [{draw: {seg: ar(F.at(2, 1), F.at(2, 0)), arrow: true, dashed: true, color: 'muted', id: 'lf'}}, {draw: {seg: ar(F.at(2, 1), F.at(2, 2)), arrow: true, dashed: true, color: 'muted', id: 'rt'}}, {text: 'Column player switching: $6$ or $7$, worse.'}]},
        {say: "So neither player gains by changing on their own. That's a stable solution. The cell is called a saddle point, and its entry, three, is the value of the game.", pause: 1.4,
          do: [{clear: 'board'}, {title: 'Saddle point'}, {text: 'Stable solution exactly when maximin $=$ minimax.', id: 'rule', tone: 'good'}, {box: 'rule'}, {text: 'The value of the game is that entry: here $3$.'}]},
        {say: "Why the name? The entry is the smallest in its row, but the largest in its column. Like the middle of a horse's saddle: the lowest point one way, the highest the other.",
          do: [{fade: 'up'}, {fade: 'lf'}, {fade: 'rt'}, {draw: F.row(2, 'rw', 'blue')}, {math: '3 = \\min(6,\\ 3,\\ 7)', id: 'sr'}, Object.assign({draw: F.col(1, 'cl', 'orange')}, {at: 0.45}), Object.assign({math: '3 = \\max(2,\\ 1,\\ 3)', id: 'sc'}, {at: 0.45}), {text: 'Smallest in its row, largest in its column.'}]},
        {say: "And one more fact. The maximin can never be bigger than the minimax. Why? Take any row minimum and any column maximum, and look at the cell where that row and column cross.",
          do: [{clear: 'board'}, {title: 'Why maximin is never above minimax'}, {text: 'Take any row and any column, and the cell where they cross.'}, {fade: 'rw'}, {fade: 'cl'}, {fade: 'sp'},
            {draw: F.row(0, 'ar', 'blue')}, {highlight: 'rm0'}, Object.assign({draw: F.col(2, 'ac', 'pink')}, {at: 0.5}), Object.assign({highlight: 'cm2'}, {at: 0.5}), Object.assign({draw: F.cell(0, 2, 'ax', 'yellow')}, {at: 0.75})]},
        {say: "The row minimum is at most that cell, and that cell is at most the column maximum. So every row minimum is at most every column maximum.", pause: 1.2,
          t: 'Row minimum $\\le a_{ij} \\le$ column maximum, for every row and column.',
          do: [{math: '\\text{row min}_i \\le a_{ij} \\le \\text{col max}_j', id: 'ineq'}, {math: '\\text{here: } 2 \\le 4 \\le 7', id: 'ex'}, {math: '\\Rightarrow \\ \\text{maximin} \\le \\text{minimax}', id: 'res'}, {box: 'res'}]},
        {say: "Your turn. Does this game have a stable solution? Two, minus one, three. Four, one, two. Zero, minus two, five.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {math: '\\begin{pmatrix} 2 & -1 & 3 \\\\ 4 & 1 & 2 \\\\ 0 & -2 & 5 \\end{pmatrix}'}, {try: 'Pause the video and try: compare the maximin and the minimax.', seconds: 30}]},
        {say: "Row minima: minus one, one, minus two. So the maximin is one. Column maxima: four, one, five. So the minimax is one. They're equal, so it's stable: X two against Y two, and the value is one.", pause: 1.4,
          t: 'Maximin $1$ $=$ minimax $1$: stable at $(X_2, Y_2)$, value $1$.',
          do: [{answer: '\\text{maximin} = \\text{minimax} = 1: \\ (X_2, Y_2), \\text{ value } 1'}]},
        {say: "A mistake to avoid: calling the maximin the value of a game when it isn't stable. Without a saddle point, the value lies somewhere between the two, and we'll find it soon.",
          do: [{text: 'No saddle point, so the value is the maximin, $0$.', id: 'bad'}, {strike: 'bad'}, {text: 'No saddle point: the value lies between maximin and minimax.', tone: 'good'}]},
        {say: "So, the takeaway. Maximin equal to minimax means a saddle point, and that entry is the value.", pause: 1.6,
          do: [{text: 'Maximin $=$ minimax: stable, and the value is that entry.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 4: dominance ---------- */
  {
    const F = mat([X(1), X(2), X(3)], [Y(1), Y(2), Y(3)], [[2, 5, 1], [0, 4, 3], [1, 6, 0]]);
    scenes.push({
      part: 'Dominance', k: [3], layout: 'split',
      figure: {view: F.view, axes: false, grid: false, equal: true},
      beats: [
        {say: "Before solving a game, it pays to make it smaller. Some choices are just never worth making. Let's find them.",
          do: [{title: 'Dominance'}, {draw: F.lines}, {draw: F.heads}, {draw: F.ent}]},
        {say: "Start with the column player, because that's where people go wrong. They want small numbers. Compare column Y two with column Y one.",
          do: [{draw: [F.col(0, 'k1', 'green'), F.col(1, 'k2', 'pink')]}, {math: 'Y_1\\!: (2,\\ 0,\\ 1) \\qquad Y_2\\!: (5,\\ 4,\\ 6)', id: 'cmp'}]},
        {say: "Two is less than five. Zero is less than four. One is less than six. Whatever the row player does, Y one gives away less than Y two.",
          do: [{math: '2 < 5, \\quad 0 < 4, \\quad 1 < 6', id: 'cmp2'}]},
        {say: "So the column player would never play Y two. We say Y two is dominated by Y one, and we cross it out.", pause: 1.2,
          do: [{fade: 'e01'}, {fade: 'e11'}, {fade: 'e21'}, {fade: 'hc1'}, {fade: 'k1'}, {draw: {seg: [[2.5, 0.2], [2.5, 3.8]], color: 'pink', id: 'x2'}}, {text: '$Y_2$ is dominated by $Y_1$: remove it.', id: 'd1', tone: 'good'}]},
        {say: "So the rule for the column player: a column is dominated if another column is smaller or equal in every row.", pause: 1,
          do: [{clear: 'board'}, {title: 'The rules'}, {text: 'Column player: remove a column if another is $\\le$ it in every row.', id: 'rc', tone: 'accent'}, {highlight: 'x2'}, {math: 'Y_1 \\le Y_2 \\text{ in every row} \\Rightarrow \\text{remove } Y_2', id: 'rcm'}]},
        {say: "And for the row player, who wants big numbers: a row is dominated if another row is bigger or equal in every column.",
          do: [{text: 'Row player: remove a row if another is $\\ge$ it in every column.', id: 'rr', tone: 'accent'}, {highlight: 'hr0'}, {highlight: 'hr1'}, {highlight: 'hr2'}, {math: 'X_k \\ge X_i \\text{ in every column} \\Rightarrow \\text{remove } X_i', id: 'rrm'}]},
        {say: "Now look at the rows. Before, X three had a six in it, the best entry in column two. So X three wasn't dominated by anything.",
          do: [{fade: 'k2'}, {draw: [{label: F.at(2, 1), text: '$6$', color: 'pink', id: 'six'}, {circle: [F.at(2, 1), 0.36], color: 'pink', id: 'sixc'}]}, {math: 'X_3 = (1,\\ 6,\\ 0)', id: 'x3m'}, {text: 'Before: $X_3 = (1, 6, 0)$ had the $6$, so nothing beat it.', tone: 'muted'}]},
        {say: "But that six has gone. What's left of X three is one, zero. And X one is two, one. Bigger in both columns. So now X three is dominated by X one.",
          do: [{fade: 'six'}, {fade: 'sixc'}, {draw: [F.row(0, 'w1', 'green')]}, {draw: {rect: [[1.04, 0.04], 2.92, 0.92], fill: true, color: 'pink', id: 'w3'}}, {math: 'X_1\\!: (2,\\ 1) \\qquad X_3\\!: (1,\\ 0)', id: 'rows'}]},
        {say: "Cross it out too. Removing one strategy can uncover another. So after each removal, check again.", pause: 1.2,
          do: [{fade: 'e20'}, {fade: 'e22'}, {fade: 'hr2'}, {fade: 'w1'}, {fade: 'w3'}, {draw: {seg: [[0.2, 0.5], [3.8, 0.5]], color: 'pink'}}, {text: 'After each removal, check again.', id: 'again', tone: 'good'}, {box: 'again'}]},
        {say: "We're left with a two by two game. X one and X two, against Y one and Y three. Two, one. Zero, three.",
          do: [{clear: 'board'}, {title: 'What is left'}, {math: '\\begin{array}{c|cc} & Y_1 & Y_3 \\\\ \\hline X_1 & 2 & 1 \\\\ X_2 & 0 & 3 \\end{array}', id: 'left'}]},
        {say: "Is it stable? Row minima, one and zero: maximin one. Column maxima, two and three: minimax two. Not equal, so no saddle point. We'll need the next idea: mixing.",
          do: [{math: '\\text{maximin } 1 \\ne \\text{minimax } 2', id: 'ns'}]},
        {say: "Your turn. Which rows or columns can be removed here? Four, two, three. One, three, two. Two, one, one.",
          do: [{clear: 'all'}, {title: 'Your turn'}, {math: '\\begin{pmatrix} 4 & 2 & 3 \\\\ 1 & 3 & 2 \\\\ 2 & 1 & 1 \\end{pmatrix}'}, {try: 'Pause the video and try: check rows (bigger is better) and columns (smaller is better).', seconds: 30}]},
        {say: "Row three, two one one, is beaten by row one, four two three, in every column. So remove row three. Then no column is smaller or equal in both rows than another, so nothing else goes.", pause: 1.4,
          t: '$X_3 = (2, 1, 1)$ is dominated by $X_1 = (4, 2, 3)$. Nothing else can be removed.',
          do: [{answer: '\\text{remove } X_3 \\text{ (dominated by } X_1\\text{) only}'}]},
        {say: "The big trap again: removing a column because its numbers are smaller. Small numbers are good for the column player. It's the larger column that goes.",
          do: [{text: 'Remove $Y_1$: its numbers are smaller than $Y_2$\'s.', id: 'bad'}, {strike: 'bad'}, {text: 'The column with the larger numbers is the one removed.', tone: 'good'}]},
        {say: "So, the takeaway. Rows: remove the always smaller. Columns: remove the always larger. Then check again.", pause: 1.6,
          do: [{text: 'Remove rows that are always smaller, columns that are always larger; repeat.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  /* ---------- Part 5: mixed strategies, 2 x n ---------- */
  scenes.push({
    part: 'Mixed strategies for 2 × n games', k: [4], layout: 'split',
    figure: {view: [0, 1, -2.5, 4.5], axes: true, grid: true, ticks: [0.2, 1], axisLabels: ['p', '\\text{gain}']},
    beats: [
      {say: "When there's no saddle point, any fixed choice can be exploited, as we saw with the chase round the matrix. So the answer is to be unpredictable: choose at random, with the right chances.",
        do: [{title: 'Mixed strategies'}, {text: 'No saddle point: choose at random, with the best probabilities.', tone: 'accent'},
          {draw: {point: [0.2, 0], id: 'pp', label: '$p$', anchor: 'n', color: 'yellow'}}, Object.assign({animate: {id: 'pp', to: {point: [0.7, 0]}, dur: 2}}, {at: 0.4})]},
      {say: "Here's a two by three game. Row one: four, minus one, one. Row two: minus two, three, zero. It has no saddle point.",
        do: [{math: '\\begin{array}{c|ccc} & Y_1 & Y_2 & Y_3 \\\\ \\hline X_1 & 4 & -1 & 1 \\\\ X_2 & -2 & 3 & 0 \\end{array}', id: 'g'}, {text: 'Maximin $-1$, minimax $1$: no saddle point.', tone: 'muted'}]},
      {say: "Say the row player plays X one with probability p, and X two with probability one minus p. What do they expect to gain?",
        do: [{text: 'Play $X_1$ with probability $p$, $X_2$ with $1 - p$.', id: 'p'}, {math: 'P(X_1) = p, \\quad P(X_2) = 1 - p', id: 'pm'}, {animate: {id: 'pp', to: {point: [0.4, 0]}, dur: 1.2}}]},
      {say: "If the column player picks Y one, the expected gain is four p, plus minus two times one minus p. That's six p minus two. A straight line in p.",
        t: 'Against $Y_1$: $4p - 2(1 - p) = 6p - 2$.',
        do: [{clear: 'board'}, {title: 'One line per column'}, {fade: 'pp'}, {math: 'Y_1\\!: \\ 4p - 2(1 - p) = 6p - 2', id: 'l1'}, {draw: {fn: '6*x-2', domain: [0, 1], color: 'blue', id: 'f1', label: '$Y_1$'}}]},
      {say: "Against Y two: minus p, plus three times one minus p. Three minus four p.",
        t: 'Against $Y_2$: $-p + 3(1 - p) = 3 - 4p$.',
        do: [{math: 'Y_2\\!: \\ -p + 3(1 - p) = 3 - 4p', id: 'l2'}, {draw: {fn: '3-4*x', domain: [0, 1], color: 'orange', id: 'f2', label: '$Y_2$', labelAt: 0.15}}]},
      {say: "Against Y three: p, plus zero. Just p.",
        t: 'Against $Y_3$: $p + 0(1 - p) = p$.',
        do: [{math: 'Y_3\\!: \\ p + 0(1 - p) = p', id: 'l3'}, {draw: {fn: 'x', domain: [0, 1], color: 'green', id: 'f3', label: '$Y_3$', labelAt: 0.9}}]},
      {say: "Now, which line does the row player actually get? Playing safe, they assume the column player picks whatever hurts most. So for each p, they get the lowest line.",
        do: [{clear: 'board'}, {title: 'The lowest line'}, {text: 'For each $p$, the row player can count on the lowest line.', id: 'low'}, {math: '\\text{gain} = \\min(6p - 2,\\ 3 - 4p,\\ p)', id: 'mn'}, {highlight: 'f1'}, {highlight: 'f2'}, {highlight: 'f3'}]},
      {say: "Watch the lowest boundary as p goes from zero to one. It climbs along Y one, then along Y three, then falls along Y two.",
        do: [{draw: {seg: [[0, -2], [0.4, 0.4], [0.6, 0.6], [1, -1]], color: 'yellow', id: 'env'}}, {draw: {point: [0, -2], id: 'pt', color: 'white'}},
          {animate: {id: 'pt', to: {point: [0.4, 0.4]}, dur: 1.6}}, {animate: {id: 'pt', to: {point: [0.6, 0.6]}, dur: 1.2}, at: 2.2}, {animate: {id: 'pt', to: {point: [1, -1]}, dur: 1.6}, at: 3.6}]},
      {say: "The best p is at the highest point of that boundary. Not where Y one and Y two cross, which looks so tempting. Down there, Y three is lower still.",
        do: [{animate: {id: 'pt', to: {point: [0.6, 0.6]}, dur: 1.4}}, {draw: [{point: [0.5, 1], color: 'muted', id: 'trap'}, {label: [0.73, 1.25], text: 'not this', color: 'muted', id: 'trapl'}]}]},
      {say: "The top is where Y two and Y three cross. Three minus four p equals p, so p is three fifths, or nought point six.", pause: 1.2,
        t: '$3 - 4p = p \\Rightarrow p = 0.6$.',
        do: [{math: '3 - 4p = p \\ \\Rightarrow\\ p = 0.6', id: 'sol'}, {box: 'sol'}, {draw: {seg: [[0.6, -2.5], [0.6, 0.6]], dashed: true, color: 'muted', id: 'dsh'}}]},
      {say: "And the value of the game is the height there: nought point six. So the row player plays X one sixty percent of the time, and wins nought point six a game on average, whatever the other player does.", pause: 1.4,
        t: 'Value $= 0.6$: play $X_1$ with probability $0.6$ and $X_2$ with $0.4$.',
        do: [{math: '\\text{value} = 0.6;\\quad X_1\\ 0.6,\\ X_2\\ 0.4', id: 'val'}, {box: 'val'}]},
      {say: "And the column player? The lines through the top point are Y two and Y three. So they mix just those two, and never play Y one. With q for Y two, one minus two q equals three q, so q is nought point two.",
        t: 'Column player: $Y_2$ with $q$, $Y_3$ with $1 - q$. $1 - 2q = 3q \\Rightarrow q = 0.2$.',
        do: [{clear: 'board'}, {title: 'And the column player'}, {math: '-q + (1 - q) = 3q \\ \\Rightarrow\\ q = 0.2', id: 'q'}, {text: '$Y_2$ with $0.2$, $Y_3$ with $0.8$, never $Y_1$.', tone: 'good'}]},
      {say: "Remember Ana and Ben's finger game? Do the same: five p minus three against Ben's one, four minus seven p against his two. They cross at p equals seven twelfths, and the value is minus one twelfth. So Ben has the edge. The game isn't fair!",
        t: '$5p - 3 = 4 - 7p \\Rightarrow p = \\tfrac{7}{12}$; value $-\\tfrac{1}{12}$.',
        do: [{math: '5p - 3 = 4 - 7p \\Rightarrow p = \\tfrac{7}{12},\\ \\text{value } -\\tfrac{1}{12}', id: 'fing'}, ...['f1', 'f2', 'f3', 'env', 'pt', 'trap', 'trapl', 'dsh'].map(id => ({fade: id})),
          {draw: [{fn: '5*x-3', domain: [0.1, 1], color: 'blue', id: 'g1', label: '$B_1$'}, {fn: '4-7*x', domain: [0, 0.93], color: 'orange', id: 'g2', label: '$B_2$'}]},
          Object.assign({draw: [{point: [0.5833, -0.0833], id: 'gp', color: 'white'}, {label: [0.18, 1.0], text: 'value $-\\tfrac{1}{12}$', id: 'gpl'}]}, {at: 0.6})]},
      {say: "Your turn. Solve the two by two game we were left with after dominance: two, one in the first row, zero, three in the second. Find p and the value.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {math: '\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}'}, {fade: 'g1'}, {fade: 'g2'}, {fade: 'gp'}, {fade: 'gpl'}, {try: 'Pause the video and try: one line per column, then where they cross.', seconds: 35}]},
      {say: "Against column one: two p. Against column two: p plus three times one minus p, which is three minus two p. They cross where two p equals three minus two p: p is three quarters, and the value is one and a half.", pause: 1.4,
        t: '$2p = 3 - 2p \\Rightarrow p = 0.75$, value $1.5$.',
        do: [{answer: '2p = 3 - 2p \\Rightarrow p = 0.75,\\ \\text{value } 1.5'}, {draw: [{fn: '2*x', domain: [0, 1], color: 'blue', id: 'k1', label: '$Y_1$'}, {fn: '3-2*x', domain: [0, 1], color: 'orange', id: 'k2', label: '$Y_2$'}]},
          Object.assign({draw: [{point: [0.75, 1.5], id: 'kp', color: 'white'}, {label: [0.78, 0.7], text: '$(0.75,\\ 1.5)$', id: 'kpl'}]}, {at: 0.6})]},
      {say: "The slip: taking the highest crossing, or any crossing, instead of the top of the lowest boundary. Always draw the lines and trace the bottom edge.",
        do: [{fade: 'k1'}, {fade: 'k2'}, {fade: 'kp'}, {fade: 'kpl'}, {draw: [{fn: '6*x-2', domain: [0, 1], color: 'blue', id: 'h1'}, {fn: '3-4*x', domain: [0, 1], color: 'orange', id: 'h2'}, {fn: 'x', domain: [0, 1], color: 'green', id: 'h3'}]},
          {draw: {point: [0.5, 1], id: 'hx', color: 'pink'}}, {text: '$p = 0.5$, value $1$, where $Y_1$ meets $Y_2$.', id: 'bad'}, {strike: 'bad'},
          Object.assign({draw: {seg: [[0, -2], [0.4, 0.4], [0.6, 0.6], [1, -1]], color: 'yellow', id: 'h4'}}, {at: 0.6}), Object.assign({draw: {point: [0.6, 0.6], id: 'hp', color: 'white'}}, {at: 0.75})]},
      {say: "So, the takeaway. One line per column. The row player takes the highest point of the lowest boundary.", pause: 1.6,
        do: [{text: 'Highest point of the lowest boundary gives $p$ and the value.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 6: n x 2 games, the column player ---------- */
  scenes.push({
    part: 'The column player and n × 2 games', k: [4], layout: 'split',
    figure: {view: [0, 1, -0.5, 4.5], axes: true, grid: true, ticks: [0.2, 1], axisLabels: ['q', '\\text{gain}']},
    beats: [
      {say: "Now flip it round. What if the row player has three choices, but the column player has only two? Then it's the column player's mix we can draw.",
        do: [{title: 'Games with two columns'}, {math: '\\begin{array}{c|cc} & Y_1 & Y_2 \\\\ \\hline X_1 & 1 & 4 \\\\ X_2 & 3 & 0 \\\\ X_3 & 2 & 1 \\end{array}', id: 'g'}]},
      {say: "First, check for a saddle point. Row minima: one, zero, one, so maximin one. Column maxima: three and four, so minimax three. Not equal. And no row or column is dominated.",
        do: [{math: '\\text{row min } 1, 0, 1 \\Rightarrow 1; \\quad \\text{col max } 3, 4 \\Rightarrow 3', id: 'sd'}, {text: 'Maximin $1$, minimax $3$; no dominance.', tone: 'muted'}]},
      {say: "Let the column player choose Y one with probability q. Against each row, work out what the row player expects to gain.",
        do: [{text: 'Column player: $Y_1$ with probability $q$, $Y_2$ with $1 - q$.', id: 'q'}, {math: 'P(Y_1) = q, \\quad P(Y_2) = 1 - q', id: 'qm'},
          {draw: {point: [0.2, 0], id: 'qq', label: '$q$', anchor: 'n', color: 'yellow'}}, Object.assign({animate: {id: 'qq', to: {point: [0.7, 0]}, dur: 1.6}}, {at: 0.4})]},
      {say: "Against X one: q plus four times one minus q. Four minus three q.",
        t: 'Against $X_1$: $q + 4(1 - q) = 4 - 3q$.',
        do: [{clear: 'board'}, {title: 'One line per row'}, {fade: 'qq'}, {math: 'X_1\\!: \\ q + 4(1 - q) = 4 - 3q', id: 'l1'}, {draw: {fn: '4-3*x', domain: [0, 1], color: 'blue', id: 'f1', label: '$X_1$'}}]},
      {say: "Against X two: three q. Against X three: two q plus one minus q, which is one plus q.",
        t: 'Against $X_2$: $3q$. Against $X_3$: $2q + (1 - q) = 1 + q$.',
        do: [{math: 'X_2\\!: \\ 3q, \\qquad X_3\\!: \\ 1 + q', id: 'l2'}, {draw: [{fn: '3*x', domain: [0, 1], color: 'orange', id: 'f2', label: '$X_2$'}, {fn: '1+x', domain: [0, 1], color: 'green', id: 'f3', label: '$X_3$'}]}]},
      {say: "Now think like the column player. These are the row player's gains, so the column player wants them low. But the row player will pick whichever row is best for them. So the column player faces the highest line.",
        do: [{clear: 'board'}, {title: 'The highest line'}, {text: 'The column player faces the highest line, and wants it low.', id: 'hi', tone: 'accent'}, {math: '\\text{gain} = \\max(4 - 3q,\\ 3q,\\ 1 + q)', id: 'mx'}, {highlight: 'f1'}, {highlight: 'f2'}, {highlight: 'f3'}]},
      {say: "Here's the upper boundary. It falls along X one, then rises along X two.",
        do: [{draw: {seg: [[0, 4], [0.6667, 2], [1, 3]], color: 'yellow', id: 'env'}}, {draw: {point: [0, 4], id: 'pt', color: 'white'}},
          {animate: {id: 'pt', to: {point: [0.6667, 2]}, dur: 1.6}}, {animate: {id: 'pt', to: {point: [1, 3]}, dur: 1.2}, at: 2.2}]},
      {say: "So the column player wants the lowest point of the highest boundary. It's where X one and X two cross: four minus three q equals three q, so q is two thirds.", pause: 1.2,
        t: '$4 - 3q = 3q \\Rightarrow q = \\tfrac23$.',
        do: [{animate: {id: 'pt', to: {point: [0.6667, 2]}, dur: 1.2}}, {math: '4 - 3q = 3q \\ \\Rightarrow\\ q = \\tfrac23', id: 'sol'}, {box: 'sol'}]},
      {say: "The value is the height there: three times two thirds, which is two. The row player gains two a game, on average.", pause: 1.4,
        t: 'Value $= 3 \\times \\tfrac23 = 2$.',
        do: [{math: '\\text{value} = 3 \\times \\tfrac23 = 2', id: 'val'}, {box: 'val'}, {draw: {seg: [[0.6667, -0.5], [0.6667, 2]], dashed: true, color: 'muted', id: 'dsh'}}]},
      {say: "So the column player plays Y one two thirds of the time, and Y two one third of the time.",
        do: [{highlight: 'pt'}, {math: 'Y_1\\!: \\ \\tfrac23, \\qquad Y_2\\!: \\ \\tfrac13', id: 'mix'}, {box: 'mix'}, {text: '$Y_1$ with $\\tfrac23$, $Y_2$ with $\\tfrac13$.', tone: 'good'}]},
      {say: "And the row player? X three's line is below the lowest point, so the row player never uses X three. They mix X one and X two. With p for X one, three minus two p equals four p, so p is a half. The value is two again, which is a good check.",
        t: 'Row player: $3 - 2p = 4p \\Rightarrow p = 0.5$, value $2$.',
        do: [{clear: 'board'}, {title: 'And the row player'}, {highlight: 'f3'}, {math: 'p + 3(1 - p) = 4p \\ \\Rightarrow\\ p = 0.5', id: 'rp'}, {text: '$X_1$ and $X_2$ with $0.5$ each; never $X_3$.', tone: 'good'}]},
      {say: "There's another way, too. Turn the matrix into the column player's own: change the signs and swap rows and columns. Then it's a two by n game, and you solve it exactly as before.",
        do: [{text: 'Or: write the column player\'s matrix, a $2 \\times n$ game, and solve as before.', tone: 'muted'}, {math: '\\begin{pmatrix} 1 & 4 \\\\ 3 & 0 \\\\ 2 & 1 \\end{pmatrix} \\;\\to\\; \\begin{pmatrix} -1 & -3 & -2 \\\\ -4 & 0 & -1 \\end{pmatrix}', id: 'colm'}]},
      {say: "Your turn. For the two by two game two, one, zero, three, find the column player's best mix. Use q for column one.",
        do: [{clear: 'board'}, {title: 'Your turn'}, {math: '\\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}'}, ...['f1', 'f2', 'f3', 'env', 'pt', 'dsh'].map(id => ({fade: id})), {try: 'Pause the video and try: one line per row, then where they cross.', seconds: 30}]},
      {say: "Against row one: two q plus one minus q, one plus q. Against row two: three minus three q. Equal when q is a half, and the value is one and a half, the same as the row player found.", pause: 1.4,
        t: '$1 + q = 3 - 3q \\Rightarrow q = 0.5$, value $1.5$.',
        do: [{answer: '1 + q = 3 - 3q \\Rightarrow q = 0.5,\\ \\text{value } 1.5'}, {draw: [{fn: '1+x', domain: [0, 1], color: 'blue', id: 'k1', label: '$X_1$', labelAt: 0.9}, {fn: '3-3*x', domain: [0, 1], color: 'orange', id: 'k2', label: '$X_2$', labelAt: 0.15}]},
          Object.assign({draw: [{point: [0.5, 1.5], id: 'kp', color: 'white'}, {label: [0.8, 1.15], text: '$(0.5,\\ 1.5)$', id: 'kpl'}]}, {at: 0.6})]},
      {say: "The mistake: using the row player's rule, the highest point of the lowest line. For the column player it's the other way round: the lowest point of the highest line.",
        do: [{text: 'Column player: highest point of the lowest line.', id: 'bad'}, {strike: 'bad'}, {text: 'Column player: lowest point of the highest line.', tone: 'good'}]},
      {say: "So, the takeaway. With two columns, draw a line per row; the column player takes the lowest point of the top boundary.", pause: 1.6,
        do: [{text: 'Column player: lowest point of the highest boundary.', id: 'take', tone: 'accent'}, {box: 'take'}]}
    ]
  });

  /* ---------- Part 7: games as linear programs ---------- */
  {
    const F = mat([X(1), X(2), X(3)], [Y(1), Y(2), Y(3)], [[1, -2, 3], [-1, 2, 0], [2, -1, -2]]);
    const plus = [[4, 1, 6], [2, 5, 3], [5, 2, 1]];
    scenes.push({
      part: 'Larger games as linear programs', k: [5], layout: 'split',
      figure: {view: [F.view[0], F.view[1] + 0.8, F.view[2], F.view[3]], axes: false, grid: false, equal: true},
      beats: [
        {say: "With three choices each, there's no simple graph. So we turn the game into a linear program, and let the simplex method do the work.",
          do: [{title: 'Games as linear programs'}, {draw: F.lines}, {draw: F.heads}, {draw: F.ent}]},
        {say: "Here's the game. No saddle point: the maximin is minus one, and the minimax is two. And no row or column is dominated.",
          do: [{math: '\\text{row min } -2, -1, -2; \\quad \\text{col max } 2, 2, 3', id: 'sd'}, {highlight: 'e10'}, Object.assign({highlight: 'e01'}, {at: 0.5}), Object.assign({highlight: 'e11'}, {at: 0.5}), {text: 'Maximin $-1$, minimax $2$; no dominance.', tone: 'muted'}]},
        {say: "Step one: add a constant to every entry, so they're all positive. The smallest entry is minus two, so add three.",
          do: [{text: 'Step 1: add $3$ to every entry.', id: 's1', tone: 'accent'},
            ...plus.flatMap((r, i) => r.map((v, j) => ({fade: 'e' + i + j}))), {draw: plus.flatMap((r, i) => r.map((v, j) => ({label: F.at(i, j), text: '$' + v + '$', color: 'green', id: 'n' + i + j})))}]},
        {say: "Why? The simplex method needs every variable to be at least zero, and that includes the value. Adding three to every entry adds three to every expected gain. So the best strategies don't change; only the value goes up by three.", pause: 1.2,
          do: [{math: '\\text{every expected gain} + 3 \\;\\Rightarrow\\; V_{\\text{new}} = \\text{value} + 3', id: 'sh'}, {text: 'Every gain goes up by $3$: same best strategies, value up by $3$.'}]},
        {say: "Step two: the variables. Let p one, p two and p three be the probabilities of playing each row. And let V be the value of this new game.",
          do: [{clear: 'board'}, {title: 'Step 2: variables'}, {text: '$p_1, p_2, p_3$: the probabilities of $X_1, X_2, X_3$. $V$: the value of the new game.', id: 'v'},
            {draw: [0, 1, 2].map(i => ({label: [4.45, 2.5 - i], text: '$p_' + (i + 1) + '$', color: 'yellow', id: 'pl' + i}))}, {highlight: 'hr0'}, {highlight: 'hr1'}, {highlight: 'hr2'}]},
        {say: "Step three: the objective. The row player wants the value as big as possible. So maximise P equals V.",
          t: 'Maximise $P = V$.',
          do: [{math: '\\text{Maximise } P = V', id: 'obj'}, {box: 'obj'}]},
        {say: "Step four: the constraints. Whatever column the other player picks, the row player should gain at least V. Against column one, the expected gain is four p one, plus two p two, plus five p three.",
          t: 'Against $Y_1$: $V \\le 4p_1 + 2p_2 + 5p_3$.',
          do: [{clear: 'board'}, {title: 'Step 4: constraints'}, {draw: F.col(0, 'k0', 'yellow')}, {math: 'V \\le 4p_1 + 2p_2 + 5p_3', id: 'c1'}]},
        {say: "For the simplex method, we write it with everything on the left: V minus four p one, minus two p two, minus five p three, is at most zero.",
          do: [{replace: 'c1', math: 'V - 4p_1 - 2p_2 - 5p_3 \\le 0'}]},
        {say: "The same for the other two columns.",
          do: [{draw: F.col(1, 'k1', 'yellow')}, {math: 'V - p_1 - 5p_2 - 2p_3 \\le 0', id: 'c2'}, {draw: F.col(2, 'k2', 'yellow')}, {math: 'V - 6p_1 - 3p_2 - p_3 \\le 0', id: 'c3'}]},
        {say: "And the probabilities add up to at most one, and none is negative. Why at most one, not equal to one? The simplex method works with less than or equal to. And since all the entries are positive, making V as big as possible pushes the total up to one anyway.",
          t: '$p_1 + p_2 + p_3 \\le 1$, $p_i \\ge 0$.',
          do: [{math: 'p_1 + p_2 + p_3 \\le 1, \\quad p_1, p_2, p_3 \\ge 0', id: 'c4'}, {box: 'c4'}]},
        {say: "Solving it by the simplex method gives p one a quarter, p two a half, p three a quarter, and V equals three and a quarter.",
          t: 'Simplex: $p_1 = \\tfrac14$, $p_2 = \\tfrac12$, $p_3 = \\tfrac14$, $V = \\tfrac{13}{4}$.',
          do: [{clear: 'board'}, {title: 'The solution'}, {math: 'p_1 = \\tfrac14,\\ p_2 = \\tfrac12,\\ p_3 = \\tfrac14,\\ V = \\tfrac{13}{4}', id: 'sol'}, {fade: 'k0'}, {fade: 'k1'}, {fade: 'k2'},
            ...[0, 1, 2].map(i => ({fade: 'pl' + i})), {draw: ['\\tfrac14', '\\tfrac12', '\\tfrac14'].map((v, i) => ({label: [4.5, 2.5 - i], text: '$p_' + (i + 1) + ' = ' + v + '$', color: 'yellow', id: 'pv' + i}))}]},
        {say: "Check it. Against column one: four quarters, plus two halves, plus five quarters. One, plus one, plus one and a quarter: three and a quarter. The other columns give three and a quarter too.",
          t: '$4(\\tfrac14) + 2(\\tfrac12) + 5(\\tfrac14) = \\tfrac{13}{4}$, and the same for $Y_2$ and $Y_3$.',
          do: [{draw: F.col(0, 'k0', 'yellow')}, {math: '4(\\tfrac14) + 2(\\tfrac12) + 5(\\tfrac14) = \\tfrac{13}{4}', id: 'chk'}]},
        {say: "Step five, the one people forget: take the three off again. The value of the real game is three and a quarter, minus three. A quarter.", pause: 1.4,
          t: 'Value $= \\tfrac{13}{4} - 3 = \\tfrac14$.',
          do: [{math: '\\text{value} = \\tfrac{13}{4} - 3 = \\tfrac14', id: 'val'}, {box: 'val'}]},
        {say: "Your turn. If you'd added four instead of three, what would the first constraint be, and what would V come out as?",
          do: [{clear: 'board'}, {title: 'Your turn'}, {try: 'Pause the video and try: add $4$ instead, then the first constraint and $V$.', seconds: 30}]},
        {say: "Column one becomes five, three, six. So V minus five p one minus three p two minus six p three is at most zero. And V would be four and a quarter, which still gives a value of a quarter.", pause: 1.4,
          t: '$V - 5p_1 - 3p_2 - 6p_3 \\le 0$; $V = \\tfrac{17}{4}$, value $\\tfrac{17}{4} - 4 = \\tfrac14$.',
          do: [{answer: 'V - 5p_1 - 3p_2 - 6p_3 \\le 0; \\ V = \\tfrac{17}{4}, \\text{ value } \\tfrac14'}, {fade: 'k0'}, ...plus.flatMap((r, i) => r.map((v, j) => ({fade: 'n' + i + j}))),
            {draw: plus.flatMap((r, i) => r.map((v, j) => ({label: F.at(i, j), text: '$' + (v + 1) + '$', color: 'orange', id: 'o' + i + j})))}, {draw: F.col(0, 'k4', 'orange')}]},
        {say: "The mistake: giving V itself as the value of the game. V belongs to the shifted game.",
          do: [{math: '\\text{value} = \\tfrac{13}{4}', id: 'bad'}, {strike: 'bad'}, {math: '\\text{value} = \\tfrac{13}{4} - 3 = \\tfrac14'}]},
        {say: "So, the takeaway. Make every entry positive, maximise V with one constraint per column, then subtract the constant.", pause: 1.6,
          do: [{text: 'Add a constant, maximise $V$ (one constraint per column), then subtract it.', id: 'take', tone: 'accent'}, {box: 'take'}]}
      ]
    });
  }

  EL.lec.specs['d2-games'].video = {asks: 2, scenes};
})();
