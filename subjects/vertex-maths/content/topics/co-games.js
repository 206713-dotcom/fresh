// Games & strategy (Vertex Olympiad): winning and losing positions (N- and P-positions) found by working
// backwards, subtraction games (take 1 to k: the losing positions are the multiples of k + 1; misère play;
// other subtraction sets with periodic losing positions), Nim and the nim-sum (Bouton’s theorem, finding the
// winning move), symmetry and mirroring strategies (coins on a round table, equal heaps, knights), strategy
// stealing (Chomp) and games on grids (a queen or king racing to a corner). Typed answers ask for the value a
// strategy establishes; every generator finds its positions by brute-force game search inside make().

// ---------------------------------------------------------------------------------------------------
// Helpers: brute-force game search
// ---------------------------------------------------------------------------------------------------
/** lose[n] for 0 ≤ n ≤ N in the subtraction game with move set S (normal play: no move means you lose). */
function subLose(N, S) {
  const lose = [];
  for (let n = 0; n <= N; n++) lose[n] = !S.some(s => n >= s && lose[n - s]);
  return lose;
}
/** win[n] in misère play (taking the last object loses), moves take 1 … k. */
function misereWin(N, k) {
  const win = [true];   // facing 0 objects: the opponent took the last one and lost
  for (let n = 1; n <= N; n++) {
    win[n] = false;
    for (let s = 1; s <= k && s <= n; s++) if (!win[n - s]) win[n] = true;
  }
  return win;
}
/** Race game: a running total starts at 0, each turn adds 1 … k, and whoever makes it exactly T wins. */
function raceWin(T, k) {
  const win = [];
  for (let t = T; t >= 0; t--) {
    win[t] = false;
    if (t === T) continue;
    for (let a = 1; a <= k && t + a <= T; a++) if (!win[t + a]) win[t] = true;
  }
  return win;
}
// Nim positions by brute-force search (not by the nim-sum), memoised on the sorted heap sizes.
const NIM = new Map();
function nimLose(heaps) {
  const key = [...heaps].sort((a, b) => a - b).join(',');
  if (NIM.has(key)) return NIM.get(key);
  let lose = true;
  outer: for (let i = 0; i < heaps.length; i++) for (let t = 0; t < heaps[i]; t++) {
    const next = heaps.slice(); next[i] = t;
    if (nimLose(next)) { lose = false; break outer; }
  }
  NIM.set(key, lose);
  return lose;
}
/** Every winning move [heap index, new size] from a Nim position, found by search. */
function nimWinningMoves(heaps) {
  const out = [];
  for (let i = 0; i < heaps.length; i++) for (let t = 0; t < heaps[i]; t++) {
    const next = heaps.slice(); next[i] = t;
    if (nimLose(next)) out.push([i, t]);
  }
  return out;
}
const xor = hs => hs.reduce((a, b) => a ^ b, 0);
const bin = (x, w) => x.toString(2).padStart(w, '0');
/** Losing squares of an n × n board for a piece moving towards the corner (0, 0); player unable to move loses. */
function boardLose(n, piece) {
  const L = Array.from({length: n}, () => Array(n).fill(false));
  for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) {
    const moves = [];
    if (piece === 'king') { if (x) moves.push([x - 1, y]); if (y) moves.push([x, y - 1]); if (x && y) moves.push([x - 1, y - 1]); }
    else {
      for (let k = 1; k <= x; k++) moves.push([x - k, y]);
      for (let k = 1; k <= y; k++) moves.push([x, y - k]);
      if (piece === 'queen') for (let k = 1; k <= Math.min(x, y); k++) moves.push([x - k, y - k]);
    }
    L[x][y] = !moves.some(([a, b]) => L[a][b]);
  }
  return L;
}
const andList = arr => `${arr.slice(0, -1).join(', ')} and ${arr[arr.length - 1]}`;
const heapList = hs => andList(hs.map(h => `$${h}$`));
const words = arr => (arr.length === 2 ? `${arr[0]} or ${arr[1]}` : `${arr.slice(0, -1).join(', ')} or ${arr[arr.length - 1]}`);
const NAMES = [['Alice', 'Bob'], ['Priya', 'Sam'], ['Lena', 'Kwame'], ['Zoe', 'Ravi'], ['Mia', 'Theo']];

// Figures
const lineFig = N => ({view: [-0.8, N + 0.8, -1.3, 1.5]});
const CHOMP_W = 5, CHOMP_H = 3;

export default {
  id: 'co-games',
  title: 'Games & strategy',
  unit: 'combinatorics',
  tier: 'olympiad',
  requires: ['co-pigeonhole'],
  contests: ['BMO1', 'UKMT Senior', 'Math Kangaroo', 'USAJMO'],
  summary: 'Two players, perfect play: find the losing positions by working backwards, use the nim-sum for Nim, mirror your opponent, and steal strategies to prove who wins.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'In a contest game two players move in turn, there is no luck, both play perfectly, and someone must win. The question is always **who wins, and how?** The secret is to classify positions, not moves: a position is **losing** for the player about to move if every move leads to a winning position for the opponent, and **winning** if some move leads to a losing one. Working backwards from the end reveals the pattern, and the winning strategy is simply “always hand your opponent a losing position”.',
    sections: [
      {
        title: 'Winning and losing positions',
        body: [
          'Call a position a **P-position** (the **P**revious player, who just moved, wins) or an **N-position** (the **N**ext player, about to move, wins). In this topic we say **losing** and **winning**, always from the point of view of the player about to move.',
          'The two rules: a position is **losing** if **every** move goes to a winning position (in particular, a position with no moves at all is losing when “no move” means you lose), and **winning** if **some** move goes to a losing position.',
          'So the losing positions are exactly the ones you want to hand to your opponent. From a losing position, whatever they do gives you a winning one; from that you move to a losing one again, and so on until they are stuck.'
        ],
        tip: 'To prove a set of positions is losing, check two things: every move from inside the set leaves it, and from every position outside the set there is a move into it (and the end position is in it).'
      },
      {
        title: 'Subtraction games',
        body: [
          'A pile has $n$ stones and each move takes $1, 2, \\dots, k$ of them; whoever takes the last stone wins. Then $0$ is losing (no move), $1, \\dots, k$ are winning (take them all), $k + 1$ is losing (every move leaves $1$ to $k$), and the pattern repeats: **the losing positions are the multiples of $k + 1$**.',
          'The winning strategy: if $n$ is not a multiple of $k + 1$, take $n \\bmod (k + 1)$ stones. After that, whenever the opponent takes $t$, you take $k + 1 - t$. With $2025$ stones and moves of $1$ to $6$, $2025 = 7 \\times 289 + 2$, so take $2$.',
          '**Misère play** (taking the last stone **loses**): now the player facing exactly $1$ stone loses, and the losing positions are $n \\equiv 1 \\pmod{k + 1}$. **Race games** (“add $1$ to $10$ to a running total; whoever says $100$ wins”) are the same game in reverse: claim the totals $\\equiv 100 \\pmod{11}$, starting with $1$.',
          'With other move sets, fill in a table. Taking $1$, $3$ or $4$ gives losing positions $0, 2, 7, 9, 14, 16, \\dots$: those $\\equiv 0$ or $2 \\pmod 7$. Losing sets of subtraction games are always eventually periodic, so find the period and use it.'
        ],
        formula: '\\text{take } 1, \\dots, k: \\ n \\text{ losing} \\iff (k + 1) \\mid n'
      },
      {
        title: 'Nim and the nim-sum',
        body: [
          'In **Nim** there are several heaps; a move takes any positive number of counters from **one** heap; whoever takes the last counter wins. The **nim-sum** $a \\oplus b \\oplus c$ is found by writing the heap sizes in binary and adding each column **without carrying** (a column gives $1$ if it has an odd number of $1$s). This is the XOR operation.',
          '**Bouton’s theorem.** A Nim position is losing exactly when its nim-sum is $0$. From nim-sum $0$, any move changes one heap and so changes at least one binary digit of the total: the nim-sum becomes non-zero. From a non-zero nim-sum $s$, take the leading $1$ of $s$, choose a heap $h$ with a $1$ in that column, and reduce it to $h \\oplus s$, which is smaller: the nim-sum becomes $0$.',
          'Example: $3 \\oplus 5 \\oplus 6 = 011 \\oplus 101 \\oplus 110 = 000$, so $(3, 5, 6)$ is losing. For $(5, 7, 9)$ the nim-sum is $11$, and $9 \\oplus 11 = 2$, so the winning move reduces the heap of $9$ to $2$.'
        ],
        formula: '(a, b, c) \\text{ losing} \\iff a \\oplus b \\oplus c = 0',
        tip: 'Two equal heaps cancel: $x \\oplus x = 0$. That is why $(7, 7)$ is losing, and why mirroring wins it.'
      },
      {
        title: 'Symmetry: copy your opponent',
        body: [
          'In many games one player can **mirror** the other. Two players take turns placing identical coins on a round table without overlapping; whoever cannot place a coin loses. The first player puts a coin exactly at the centre, then answers every coin with one in the position reflected through the centre. The mirror spot is always free (by symmetry), so the first player never runs out of moves first.',
          'The second player mirrors when the starting position is already symmetric: Nim with two equal heaps (copy in the other heap), or placing non-attacking knights on an $8 \\times 8$ board (reflect through the centre: a square and its reflection are never a knight’s move apart, since their coordinate differences are both odd).',
          'Mirroring needs care: the copied move must always be **legal**. If the board has a centre square, or a move could interfere with its own mirror image, the symmetry argument breaks.'
        ]
      },
      {
        title: 'Strategy stealing and games on grids',
        body: [
          '**Chomp.** A rectangular bar of chocolate has a poisoned square in the bottom left corner. A move picks a square and eats it together with every square above it and to its right; whoever eats the poison loses. On any rectangle larger than $1 \\times 1$ the **first player wins**, and here is why.',
          'Suppose the second player had a winning strategy. Let the first player eat just the top right square; the second player replies with some winning move. But every square that reply removes also takes the top right square with it, so the first player could have made that reply as the very first move, and then used the second player’s strategy. Both cannot win: contradiction. This **strategy-stealing** argument proves that a winning strategy exists without finding it.',
          '**Racing to a corner.** A queen on a grid moves left, down or diagonally down-left; whoever moves it to the corner wins (equivalently: whoever cannot move loses). Working backwards, the losing squares are $(0, 0), (1, 2), (3, 5), (4, 7), (6, 10), \\dots$ and their reflections: Wythoff’s game. A king moving one step left, down or diagonally loses exactly on squares with both coordinates even.'
        ]
      }
    ],
    keyFacts: [
      {label: 'Losing position', tex: '\\text{every move} \\to \\text{winning}'},
      {label: 'Winning position', tex: '\\text{some move} \\to \\text{losing}'},
      {label: 'Take $1$ to $k$, last stone wins', tex: 'n \\text{ losing} \\iff n \\equiv 0 \\pmod{k + 1}'},
      {label: 'Misère (last stone loses)', tex: 'n \\text{ losing} \\iff n \\equiv 1 \\pmod{k + 1}'},
      {label: 'Nim (Bouton)', tex: 'a \\oplus b \\oplus c = 0 \\iff \\text{losing}'},
      {label: 'Winning Nim move', tex: 'h \\to h \\oplus s \\ \\text{ where } h \\oplus s < h'},
      {label: 'Two equal heaps', tex: 'x \\oplus x = 0: \\text{ the second player mirrors}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Take one to six',
      level: 1,
      question: 'There are $2025$ counters on a table. Two players take turns to remove $1$, $2$, $3$, $4$, $5$ or $6$ counters, and whoever takes the last counter wins. How many counters should the first player take to be sure of winning?',
      steps: [
        {text: 'Work backwards. With $0$ counters you have lost (your opponent took the last). With $1$ to $6$ you win by taking them all. With $7$, every move leaves $1$ to $6$ for your opponent, who then wins: $7$ is losing.'},
        {text: 'The pattern repeats every $7$: the losing positions are the multiples of $7$. From a multiple of $7$ you must leave a non-multiple; from a non-multiple you can always reach a multiple.', tex: 'n \\text{ losing} \\iff 7 \\mid n'},
        {text: 'Divide: $2025 = 7 \\times 289 + 2$. Taking $2$ leaves $2023$, a multiple of $7$.', tex: '2025 \\equiv 2 \\pmod 7'},
        {text: 'Afterwards, whenever the opponent takes $t$, take $7 - t$: each round removes $7$ and the pile stays a multiple of $7$ until it reaches $0$ on your move.'}
      ],
      answer: 'Take $2$ counters'
    },
    {
      title: 'A table for an awkward move set',
      level: 2,
      question: 'From a pile of stones, a move removes $1$, $3$ or $4$ stones; whoever takes the last stone wins. For how many starting sizes $n$ with $1 \\le n \\le 50$ does the second player win?',
      steps: [
        {text: 'No simple formula is obvious, so build a table of losing (L) and winning (W) positions from $0$. A position is L when every move ($-1$, $-3$, $-4$) lands on W.', tex: '\\begin{array}{c|cccccccccc} n & 0 & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 \\\\ \\hline & L & W & L & W & W & W & W & L & W & L \\end{array}'},
        {text: 'The pattern of positions $0$ to $6$ repeats with period $7$: whether $n$ is losing depends only on the four positions before it, and positions $7$ to $10$ (L, W, L, W) repeat positions $0$ to $3$, so from there on everything repeats. So the losing positions are $n \\equiv 0$ or $2 \\pmod 7$.'},
        {text: 'Count in $1, \\dots, 50$: the multiples of $7$ give $7$ values ($7, 14, \\dots, 49$), and $n \\equiv 2$ gives another $7$ ($2, 9, \\dots, 44$; the next one, $51$, is too big).', tex: '7 + 7 = 14'},
        {text: 'The second player wins exactly from a losing starting position.'}
      ],
      answer: '$14$ values of $n$'
    },
    {
      title: 'Nim with three heaps',
      level: 2,
      question: 'Nim is played with heaps of $5$, $7$ and $9$ counters: a move takes any number of counters from one heap, and whoever takes the last counter wins. The first player can force a win. How many counters should she take, and from which heap?',
      steps: [
        {text: 'Compute the nim-sum by writing the heaps in binary and adding each column without carrying.', tex: '0101 \\oplus 0111 \\oplus 1001 = 1011 = 11'},
        {text: 'It is not $0$, so the position is winning. We need a heap $h$ with $h \\oplus 11 < h$: the leading $1$ of $11$ is the $8$s column, and only $9$ has a $1$ there.'},
        {text: 'Reduce that heap to $9 \\oplus 11 = 0010 = 2$, i.e. take $7$ counters. Now the nim-sum is $5 \\oplus 7 \\oplus 2 = 0$.', tex: '9 \\to 9 \\oplus 11 = 2'},
        {text: 'From now on, every move the opponent makes spoils the zero, and she restores it, so she takes the last counter.'}
      ],
      answer: 'Take $7$ from the heap of $9$'
    },
    {
      title: 'Coins on a round table',
      level: 2,
      question: 'Two players take turns placing identical round coins on a round table. Coins may not overlap or hang over the edge, and the player who cannot place a coin loses. Who wins with perfect play?',
      steps: [
        {text: 'Look for a symmetry. The table is symmetric under a half turn about its centre, and the centre is the only point fixed by that half turn.'},
        {text: 'The first player places her first coin exactly at the centre. That uses up the one spot that has no partner.'},
        {text: 'After that, whenever the second player places a coin, she places one at the reflected position through the centre. Before her reply the position is symmetric, so the reflected spot is free; it cannot overlap the opponent’s new coin because that coin would then overlap the centre coin.'},
        {text: 'So she always has a move after the second player does. The game is finite, so the second player is the one who eventually cannot move.'}
      ],
      answer: 'The first player wins'
    },
    {
      title: 'Stealing a strategy',
      level: 3,
      question: 'Chomp is played on a $5 \\times 3$ bar of chocolate whose bottom left square is poisoned. A move chooses a remaining square and eats it together with every square above it and to its right. Whoever eats the poison loses. Who wins with perfect play?',
      steps: [
        {text: 'Suppose, for a contradiction, that the second player has a winning strategy.'},
        {text: 'Let the first player eat only the top right square. By assumption the second player has a winning reply $X$.'},
        {text: 'Any square $X$ is below or to the left of the top right square, so eating $X$ also eats the top right square. So the position after “top right, then $X$” is the same as after just “$X$”.'},
        {text: 'Then the first player could have opened with $X$ and followed the second player’s winning strategy herself. Both players cannot have winning strategies, so the assumption is false: the first player wins (though the argument does not say how).'}
      ],
      answer: 'The first player wins'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'When you may take $1$ to $5$ stones, the losing positions are the multiples of $5$.',
      right: 'They are the multiples of $6$.',
      why: 'From $6$ every move leaves $1$ to $5$, from which the opponent takes everything. The period is $k + 1$, because you need a total of $k + 1$ per round to respond to any move $t$ with $k + 1 - t$.'
    },
    {
      wrong: 'In Nim, a position is losing when the total number of counters is even.',
      right: '$(1, 1, 2)$ has an even total but nim-sum $2$, so it is winning (take the heap of $2$). It is $(1, 2, 3)$, with $1 \\oplus 2 \\oplus 3 = 0$, that is losing.',
      why: 'The nim-sum adds the binary columns without carrying. Ordinary addition mixes the columns together.'
    },
    {
      wrong: 'Position $5$ in the take-$1$-or-$2$ game is losing, because taking $1$ leaves $4$, which is winning for the opponent.',
      right: '$5$ is winning: taking $2$ leaves $3$, a losing position.',
      why: 'A position is losing only if **every** move leads to a winning one. One bad move proves nothing; check all of them.'
    },
    {
      wrong: 'On a $9 \\times 9$ board where players alternately place dominoes, the second player wins by mirroring through the centre.',
      right: 'Mirroring fails there: a domino covering the centre square overlaps its own mirror image, so the copy is illegal.',
      why: 'A mirror strategy must always produce a legal move. With a central square (or any move that meets its own reflection) the copying player can get stuck.'
    },
    {
      wrong: 'In misère play (taking the last stone loses) with moves $1$ to $3$, the losing positions are still the multiples of $4$.',
      right: 'They are $1, 5, 9, \\dots$: the numbers $\\equiv 1 \\pmod 4$.',
      why: 'The end has changed: now the player facing a single stone is forced to take it and lose. Redo the backwards analysis from the new end position.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'p1', level: 1, calc: false,
      prompt: 'There are $30$ matches on a table. Two players take turns to remove $1$, $2$ or $3$ matches, and the player who takes the last match wins. How many matches should the first player take on her first move to be sure of winning?',
      answer: {type: 'number', value: 2},
      hint: 'Which pile sizes are losing for the player about to move? Leave your opponent one of those.',
      solution: ['The losing positions are the multiples of $4$: from a multiple of $4$ every move leaves a non-multiple, and from a non-multiple you can return to a multiple.', 'Since $30 = 4 \\times 7 + 2$, taking $2$ leaves $28$.', 'After that, answer each move of $t$ with $4 - t$. So she takes $2$.']
    },
    {
      id: 'p2', level: 1, calc: false,
      prompt: 'In a game, a pile has $n$ stones and each player in turn removes $1$, $2$, $3$ or $4$ stones; whoever takes the last stone wins. For how many values of $n$ from $1$ to $100$ can the second player force a win?',
      answer: {type: 'number', value: 20},
      hint: 'Find the losing positions for the player about to move.',
      solution: ['Working backwards, $5$ is losing (every move leaves $1$ to $4$), and the losing positions are exactly the multiples of $5$.', 'The second player wins exactly when the start is a losing position.', 'There are $\\tfrac{100}{5} = 20$ multiples of $5$ from $1$ to $100$.']
    },
    {
      id: 'p3', level: 1, calc: false,
      prompt: 'Two heaps each contain $7$ counters. Players take turns; a move removes any positive number of counters from one heap, and whoever takes the last counter wins. Who wins with perfect play?',
      answer: {type: 'mcq', choices: ['The second player', 'The first player', 'It depends on the first move', 'Neither: the game is a draw'], correct: 0,
        why: {1: 'Whatever the first player does, the heaps become unequal, and the second player can equalise them.',
          2: 'With perfect play the outcome is fixed: every first move loses to the mirror reply.',
          3: 'The game always ends, with someone taking the last counter, so there are no draws.'}},
      hint: 'Can the second player copy the first player’s moves?',
      solution: ['The second player mirrors: whatever the first player takes from one heap, the second takes the same from the other heap.', 'After each of the second player’s moves the heaps are equal again, so the first player can never take the last counter (that would need the other heap to be empty already).', 'So the second player wins. (In nim-sum terms, $7 \\oplus 7 = 0$.)']
    },
    {
      id: 'p4', level: 1, calc: false,
      prompt: 'Two players count up from $0$. On each turn a player adds a whole number from $1$ to $10$ to the running total, and whoever reaches exactly $100$ wins. What number should the first player say on her first turn to be sure of winning?',
      answer: {type: 'number', value: 1},
      hint: 'Which totals do you want to say? Work back from $100$ in steps of $11$.',
      solution: ['If you say $89$, the opponent reaches $90$ to $99$ and you then reach $100$. So $89$ is a total you want to say, and so are $78, 67, \\dots$, every total $\\equiv 1 \\pmod{11}$.', 'The smallest of these is $1$.', 'So she says $1$ and afterwards always adds $11$ minus her opponent’s number.']
    },
    {
      id: 'p5', level: 1, calc: false,
      prompt: 'Two heaps contain $9$ and $14$ counters. A move removes any positive number of counters from one heap, and whoever takes the last counter wins. How many counters should the first player take from the larger heap to be sure of winning?',
      answer: {type: 'number', value: 5},
      hint: 'Make the heaps equal, then mirror.',
      solution: ['Two equal heaps form a losing position for the player to move: the other player can mirror every move.', 'So the first player should make the heaps equal by taking $14 - 9 = 5$ from the larger heap.', 'Then she copies every move in the other heap and takes the last counter.']
    },
    {
      id: 'p6', level: 2, calc: false,
      prompt: 'A pile has $2026$ stones. Players take turns to remove $1$, $2$ or $3$ stones, and this time the player who takes the **last** stone **loses**. How many stones should the first player take to be sure of winning?',
      answer: {type: 'number', value: 1},
      hint: 'Here a single stone is a losing position for the player to move. Which other sizes are losing?',
      solution: ['Facing $1$ stone, you must take it and lose. Facing $2$, $3$ or $4$, you leave exactly $1$ and win. Facing $5$, every move leaves $2$, $3$ or $4$, so $5$ is losing.', 'The losing positions are $1, 5, 9, \\dots$: $n \\equiv 1 \\pmod 4$.', 'Since $2026 \\equiv 2 \\pmod 4$, take $1$ stone to leave $2025 \\equiv 1 \\pmod 4$.']
    },
    {
      id: 'p7', level: 2, calc: false,
      prompt: 'A move removes $1$, $3$ or $4$ stones from a pile; whoever takes the last stone wins. For how many starting sizes $n$ with $1 \\le n \\le 50$ can the second player force a win?',
      answer: {type: 'number', value: 14},
      hint: 'Make a table of losing and winning positions from $0$ upwards and look for a period.',
      solution: ['The table from $0$ gives losing positions $0, 2, 7, 9, 14, 16, \\dots$: the pattern repeats with period $7$, and $n$ is losing exactly when $n \\equiv 0$ or $2 \\pmod 7$.', 'In $1, \\dots, 50$ there are $7$ multiples of $7$ and $7$ numbers $\\equiv 2 \\pmod 7$ ($2, 9, \\dots, 44$).', 'So the second player wins for $14$ values of $n$.']
    },
    {
      id: 'p8', level: 2, calc: false,
      prompt: 'Find the nim-sum $9 \\oplus 14 \\oplus 21$, where $\\oplus$ means: write the numbers in binary and add each column without carrying.',
      answer: {type: 'number', value: 18},
      hint: 'In binary, $9 = 01001$, $14 = 01110$, $21 = 10101$.',
      solution: ['Write the numbers in binary: $01001$, $01110$, $10101$.', 'Each column gives $1$ if it holds an odd number of $1$s: from the left, $1, 0, 0, 1, 0$.', 'So the nim-sum is $10010_2 = 18$.']
    },
    {
      id: 'p9', level: 2, calc: false,
      prompt: 'Nim is played with heaps of $2$, $5$ and $12$ counters; whoever takes the last counter wins. The first player has exactly one winning move. How many counters does it take?',
      answer: {type: 'number', value: 5},
      hint: 'Find the nim-sum $s$, then the heap $h$ with $h \\oplus s < h$.',
      solution: ['In binary, $0010 \\oplus 0101 \\oplus 1100 = 1011 = 11$.', 'Only $12$ has a $1$ in the $8$s column, and $12 \\oplus 11 = 0111 = 7$.', 'So reduce the heap of $12$ to $7$ by taking $5$ counters, leaving $2 \\oplus 5 \\oplus 7 = 0$.']
    },
    {
      id: 'p10', level: 2, calc: false,
      prompt: 'A move removes $1$, $2$ or $4$ stones from a pile; whoever takes the last stone wins. For how many starting sizes $n$ with $1 \\le n \\le 100$ can the second player force a win?',
      answer: {type: 'number', value: 33},
      hint: 'Look at the moves modulo $3$.',
      solution: ['The moves $1$, $2$, $4$ are never multiples of $3$, so from a multiple of $3$ every move leaves a non-multiple.', 'From a non-multiple, taking $1$ or $2$ returns to a multiple of $3$. So the losing positions are exactly the multiples of $3$.', 'There are $33$ multiples of $3$ from $1$ to $100$.']
    },
    {
      id: 'p11', level: 2, calc: false,
      prompt: 'A whole number $n \\ge 1$ is written on a board. Players take turns; a move replaces the current number $m$ by $m - d$, where $d$ is a divisor of $m$ with $d < m$. A player who faces the number $1$ cannot move and loses. For how many starting values $n$ from $1$ to $30$ does the second player win?',
      answer: {type: 'number', value: 15},
      hint: 'Try small cases. What do the losing numbers have in common?',
      solution: ['Claim: odd numbers are losing. From an odd $m$, every divisor $d$ is odd, so $m - d$ is even. From an even $m$, take $d = 1$ to reach the odd number $m - 1$.', 'Since $1$ (odd) is the end, the player facing an odd number always hands back an even one and eventually faces $1$.', 'So the second player wins exactly for odd $n$: $15$ values.']
    },
    {
      id: 'p12', level: 3, calc: false,
      prompt: 'A queen stands on a square $(x, y)$ of an $8 \\times 8$ board, with $0 \\le x, y \\le 7$. Players take turns moving her any distance left, down, or diagonally down-left; the player who moves her to the corner $(0, 0)$ wins. From how many starting squares other than $(0, 0)$ can the second player force a win?',
      answer: {type: 'number', value: 6},
      hint: 'Work backwards from the corner, marking losing squares. A square in the same row, column or diagonal as a losing square is winning.',
      solution: ['$(0, 0)$ is losing for the player to move (the opponent just won). Every square in its row, column and diagonal is winning. The first squares that see no losing square are $(1, 2)$ and $(2, 1)$.', 'Continuing, the next losing squares are $(3, 5)$, $(5, 3)$, then $(4, 7)$ and $(7, 4)$; the next pair, $(6, 10)$, is off the board.', 'So $6$ starting squares are losing for the first player.']
    },
    {
      id: 'p13', level: 3, calc: false,
      prompt: 'The number $1$ is written on a board. Players take turns multiplying the current number by any whole number from $2$ to $9$. The first player to make the number at least $1000$ wins. The first player can force a win: how many of her $8$ possible first moves lead to a win with correct play?',
      answer: {type: 'number', value: 3},
      hint: 'Work backwards in ranges. From which numbers can you reach $1000$ at once?',
      solution: ['From $112$ or more you win at once, since $112 \\times 9 \\ge 1000$. From $56$ to $111$ every move reaches $112$ or more, so these are losing.', 'From $7$ to $55$ you can move into $56$–$111$, so these are winning. From $4$, $5$, $6$ every move lands in $8$–$54$, a winning range for the opponent, so $4$, $5$, $6$ are losing.', 'So from $1$ she wins by multiplying by $4$, $5$ or $6$ (and loses with $2, 3, 7, 8, 9$): $3$ winning first moves.']
    },
    {
      id: 'p14', level: 3, calc: false,
      prompt: 'Nim is played with four heaps of $4$, $7$, $9$ and $13$ counters; whoever takes the last counter wins. How many different winning first moves are there? (A move is a choice of heap and of how many counters to take.)',
      answer: {type: 'number', value: 3},
      hint: 'Compute the nim-sum $s$. A heap $h$ gives a winning move exactly when $h \\oplus s < h$.',
      solution: ['In binary: $0100 \\oplus 0111 \\oplus 1001 \\oplus 1101 = 0111 = 7$.', 'A winning move reduces a heap $h$ to $h \\oplus 7$, which needs $h \\oplus 7 < h$, i.e. $h$ has a $1$ in the $4$s column (the leading $1$ of $7$). That is true for $4$, $7$ and $13$, but not $9$.', 'The moves are $4 \\to 3$, $7 \\to 0$ and $13 \\to 10$: $3$ winning moves.']
    },
    {
      id: 'p15', level: 3, calc: false,
      prompt: 'Two players take turns placing knights on empty squares of an $8 \\times 8$ chessboard so that no two knights attack each other (whoever placed them). The player who cannot place a knight loses. Who wins with perfect play?',
      answer: {type: 'mcq', choices: ['The second player, by reflecting each move through the centre of the board', 'The first player, by starting in a corner', 'The first player, by strategy stealing', 'The second player, by copying each move in the next column'], correct: 0,
        why: {1: 'The second player’s mirror strategy works whatever the first move is, so a corner start does not help.',
          2: 'Strategy stealing needs an extra move never to hurt; here an extra knight can block your own later moves, and in fact the second player wins.',
          3: 'Copying into the next column fails at the edge of the board, and the copy could attack the original knight.'}},
      hint: 'Reflect the square $(x, y)$ to $(7 - x, 7 - y)$. Can a knight on a square attack a knight on its reflection?',
      solution: ['The second player answers $(x, y)$ with $(7 - x, 7 - y)$. The two squares differ by $(7 - 2x, 7 - 2y)$, both odd, while a knight move changes one coordinate by an even amount. So they never attack each other.', 'Before the first player moves, the position is symmetric; if the mirror square were attacked by a knight $K$, the new square would be attacked by the mirror of $K$, which is impossible.', 'So the second player always has a legal reply and never runs out first.']
    },
    {
      id: 'p16', level: 3, calc: false,
      prompt: 'Chomp is played on a $6 \\times 4$ bar of chocolate whose bottom left square is poisoned. A move eats a remaining square together with every square above it and to its right; whoever eats the poison loses. Which statement is true?',
      answer: {type: 'mcq', choices: ['The first player has a winning strategy', 'The second player has a winning strategy', 'Whoever moves first into the bottom row loses', 'The game can end in a draw'], correct: 0,
        why: {1: 'Strategy stealing: if the second player could win, the first player could steal the reply to eating just the top right square.',
          2: 'The bottom row is not special in this way; the first player may well eat into it.',
          3: 'Someone must eventually eat the poison, so there are no draws.'}},
      hint: 'Imagine the first player eats only the top right square. What would the second player’s best reply be?',
      solution: ['If the second player had a winning strategy, it would include a winning reply $X$ to “eat the top right square”.', 'Eating $X$ also removes the top right square, so the first player could open with $X$ herself and then follow the second player’s strategy.', 'This contradiction shows the first player wins (the argument does not tell her how).']
    },
    {
      id: 'p17', level: 3, calc: false,
      prompt: 'A move removes $2$, $3$ or $5$ stones from a pile, and a player who cannot move loses (so a pile of $0$ or $1$ is lost for the player to move). For how many starting sizes $n$ with $1 \\le n \\le 40$ can the second player force a win?',
      answer: {type: 'number', value: 11},
      hint: 'Build the table from $0$ and look for the period.',
      solution: ['$0$ and $1$ are losing; $2, 3, 4, 5, 6$ are winning (move to $0$ or $1$); $7$ and $8$ are losing (every move lands in $2$–$6$).', 'The pattern repeats with period $7$: $n$ is losing exactly when $n \\equiv 0$ or $1 \\pmod 7$.', 'In $1, \\dots, 40$: $1, 7, 8, 14, 15, 21, 22, 28, 29, 35, 36$: $11$ values.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Take 1 … k, last wins: the winning first move (stones, matches, or a race to a target)
      id: 'g-take', level: 1,
      make(r) {
        const k = r.int(2, 9);
        const race = r.chance(0.35);
        let n;
        do { n = race ? r.int(20, 120) : r.int(15, 2030); } while (n % (k + 1) === 0);
        const [A] = r.pick(NAMES);
        if (race) {
          const win = raceWin(n, k);
          const first = Array.from({length: k}, (_, i) => i + 1).find(a => !win[a]);
          return {
            calc: false,
            prompt: `Two players count up from $0$. On each turn a player adds a whole number from $1$ to $${k}$ to the running total, and whoever reaches exactly $${n}$ wins. ${A} goes first. What number should she say to be sure of winning?`,
            answer: {type: 'number', value: first},
            hint: `Work back from $${n}$ in steps of $${k + 1}$: which totals do you want to say?`,
            solution: [`If you say $${n - k - 1}$, your opponent can only reach $${n - k}$ to $${n - 1}$, and you then reach $${n}$. So the target totals are those $\\equiv ${n} \\pmod{${k + 1}}$.`,
              `The smallest positive one is $${n % (k + 1)}$.`, `So ${A} says $${first}$, then always adds $${k + 1}$ minus her opponent’s number.`]
          };
        }
        const lose = subLose(n, Array.from({length: k}, (_, i) => i + 1));
        const take = Array.from({length: k}, (_, i) => i + 1).find(t => lose[n - t]);
        const thing = r.pick(['stones', 'matches', 'coins', 'counters']);
        return {
          calc: false,
          prompt: `A pile has $${n}$ ${thing}. Two players take turns to remove between $1$ and $${k}$ ${thing}, and whoever takes the last one wins. ${A} goes first. How many ${thing} should she take to be sure of winning?`,
          answer: {type: 'number', value: take},
          hint: 'Find the losing positions by working back from $0$. Leave your opponent one of them.',
          solution: [`$0$ is losing, $1$ to $${k}$ are winning, and $${k + 1}$ is losing because every move leaves $1$ to $${k}$. The losing positions are the multiples of $${k + 1}$.`,
            `$${n} = ${k + 1} \\times ${Math.floor(n / (k + 1))} + ${n % (k + 1)}$, so taking $${take}$ leaves a multiple of $${k + 1}$.`,
            `After that, answer every move of $t$ with $${k + 1} - t$. So ${A} takes $${take}$.`]
        };
      }
    },
    {
      // Count the losing positions up to N for take 1 … k
      id: 'g-count-losing', level: 1,
      make(r) {
        const k = r.int(2, 9), N = r.int(30, 300);
        const lose = subLose(N, Array.from({length: k}, (_, i) => i + 1));
        const cnt = lose.slice(1).filter(Boolean).length;
        return {
          calc: false,
          prompt: `In a game a pile starts with $n$ stones, and the players take turns to remove between $1$ and $${k}$ stones; whoever takes the last stone wins. For how many values of $n$ from $1$ to $${N}$ can the second player force a win?`,
          answer: {type: 'number', value: cnt},
          hint: 'The second player wins when the start is a losing position for the player to move. Which positions are those?',
          solution: [`$0$ is losing and $1$ to $${k}$ are winning; $${k + 1}$ is losing since every move leaves $1$ to $${k}$. The losing positions are the multiples of $${k + 1}$.`,
            'The second player wins exactly when $n$ is losing.', `There are $\\lfloor ${N}/${k + 1} \\rfloor = ${cnt}$ multiples of $${k + 1}$ from $1$ to $${N}$.`]
        };
      }
    },
    {
      // Misère play: taking the last stone loses
      id: 'g-misere', level: 2,
      make(r) {
        const k = r.int(2, 7);
        let n;
        do { n = r.int(12, 2030); } while (n % (k + 1) === 1);
        const win = misereWin(n, k);
        const take = Array.from({length: k}, (_, i) => i + 1).find(t => t <= n && !win[n - t]);
        return {
          calc: false,
          prompt: `A pile has $${n}$ stones. Players take turns to remove between $1$ and $${k}$ stones, and the player who takes the **last** stone **loses**. How many stones should the first player take to be sure of winning?`,
          answer: {type: 'number', value: take},
          hint: 'Here the player facing exactly $1$ stone loses. Which other sizes are losing?',
          solution: [`Facing $1$ stone you must take it and lose; from $2$ to $${k + 1}$ you can leave exactly $1$. From $${k + 2}$ every move leaves $2$ to $${k + 1}$, so it is losing. The losing positions are $n \\equiv 1 \\pmod{${k + 1}}$.`,
            `$${n} \\equiv ${n % (k + 1)} \\pmod{${k + 1}}$, so taking $${take}$ leaves $${n - take} \\equiv 1$.`,
            `Then answer each move of $t$ with $${k + 1} - t$. So the first player takes $${take}$.`]
        };
      }
    },
    {
      // Other subtraction sets: count the losing positions by a table
      id: 'g-subtraction', level: 2,
      make(r) {
        const S = r.pick([[1, 3, 4], [1, 2, 4], [2, 3], [1, 4], [1, 3], [2, 5], [2, 3, 5], [1, 2, 6], [1, 5, 6], [3, 4]]);
        const N = r.int(30, 100);
        const lose = subLose(N + 30, S);
        const cnt = lose.slice(1, N + 1).filter(Boolean).length;
        // find the period of the losing pattern from the table
        let per = 1;
        while (per < 30 && !lose.slice(0, N + 1).every((v, i) => i + per > N + 29 || v === lose[i + per])) per++;
        const first = lose.slice(0, per).map((v, i) => (v ? i : -1)).filter(i => i >= 0);
        const stuck = Math.min(...S);
        return {
          calc: false,
          prompt: `A move removes ${words(S.map(s => `$${s}$`))} stones from a pile, and a player who cannot move loses${stuck > 1 ? ` (so a pile with fewer than $${stuck}$ stones is lost for the player to move)` : ''}. For how many starting sizes $n$ with $1 \\le n \\le ${N}$ can the second player force a win?`,
          answer: {type: 'number', value: cnt},
          hint: 'Build a table of losing and winning positions from $0$ upwards and look for a repeating pattern.',
          solution: [`A position is losing when every move (${S.map(s => `$-${s}$`).join(', ')}) lands on a winning one. The table from $0$ gives losing positions $${lose.slice(0, 2 * per + 1).map((v, i) => (v ? i : -1)).filter(i => i >= 0).join(', ')}, \\dots$`,
            `The pattern repeats with period $${per}$: $n$ is losing exactly when $n \\bmod ${per}$ is ${first.length > 1 ? 'one of' : ''} $${first.join(', ')}$.`,
            `Counting these $n$ from $1$ to $${N}$ gives $${cnt}$.`]
        };
      }
    },
    {
      // The nim-sum of three heaps
      id: 'g-nimsum', level: 2,
      make(r) {
        const hs = [r.int(3, 31), r.int(3, 31), r.int(3, 31)];
        const s = xor(hs);
        const w = Math.max(...hs, s).toString(2).length;
        const ask = r.chance(0.5);
        return {
          calc: false,
          prompt: ask
            ? `Nim is played with heaps of ${heapList(hs)} counters. Find the nim-sum $${hs.join(' \\oplus ')}$ (write the heap sizes in binary and add each column without carrying).`
            : `Find $${hs.join(' \\oplus ')}$, where $\\oplus$ is the nim-sum: write the numbers in binary and add each column without carrying.`,
          answer: {type: 'number', value: s},
          hint: 'A column of the nim-sum is $1$ exactly when it contains an odd number of $1$s.',
          solution: [`In binary: $${hs.map(h => bin(h, w)).join(' \\oplus ')}$.`,
            'Each column gives $1$ if it holds an odd number of $1$s and $0$ otherwise.', `So the nim-sum is $${bin(s, w)}_2 = ${s}$${s === 0 ? ', and the position is losing for the player to move' : ''}.`]
        };
      }
    },
    {
      // Nim: the unique winning move, found by brute-force search
      id: 'g-nim-move', level: 3,
      make(r) {
        let hs, moves;
        do {
          hs = [r.int(1, 15), r.int(1, 15), r.int(1, 15)];
          moves = nimWinningMoves(hs);
        } while (moves.length !== 1);
        const [i, t] = moves[0];
        const s = xor(hs), w = Math.max(...hs).toString(2).length;
        return {
          calc: false,
          prompt: `Nim is played with three heaps of ${heapList(hs)} counters; a move takes any number of counters from one heap, and whoever takes the last counter wins. The first player has exactly one winning move. How many counters does it take?`,
          answer: {type: 'number', value: hs[i] - t},
          hint: 'Find the nim-sum $s$, then the heap $h$ with $h \\oplus s < h$.',
          solution: [`In binary, $${hs.map(h => bin(h, w)).join(' \\oplus ')} = ${bin(s, w)} = ${s}$.`,
            `Only the heap of $${hs[i]}$ has a $1$ in the column of the leading $1$ of $${s}$; reduce it to $${hs[i]} \\oplus ${s} = ${t}$, leaving nim-sum $0$.`,
            `So the move takes $${hs[i]} - ${t} = ${hs[i] - t}$ counters from the heap of $${hs[i]}$.`]
        };
      }
    },
    {
      // Nim: how many winning moves (brute-force search over all moves)
      id: 'g-nim-count', level: 3,
      make(r) {
        const h = r.int(3, 4);
        let hs, moves;
        do {
          hs = Array.from({length: h}, () => r.int(1, 12));
          moves = nimWinningMoves(hs);
        } while (!moves.length);
        const s = xor(hs), w = Math.max(...hs, s).toString(2).length;
        const good = hs.filter(x => (x ^ s) < x);
        return {
          calc: false,
          prompt: `Nim is played with ${h} heaps of ${heapList(hs)} counters; whoever takes the last counter wins. How many different winning first moves are there? (A move is a choice of heap and of how many counters to take; equal heaps count as different heaps.)`,
          answer: {type: 'number', value: moves.length},
          hint: 'With nim-sum $s$, a heap $h$ gives a winning move exactly when $h \\oplus s < h$, and then there is only one: reduce $h$ to $h \\oplus s$.',
          solution: [`In binary, $${hs.map(x => bin(x, w)).join(' \\oplus ')} = ${bin(s, w)} = ${s}$, which is not $0$.`,
            `A winning move must leave nim-sum $0$, so it reduces some heap $h$ to $h \\oplus ${s}$; this is a legal move only when $h \\oplus ${s} < h$, i.e. $h$ has a $1$ where $${s}$ has its leading $1$.`,
            `${good.length === 1 ? 'Only the heap' : 'The heaps'} ${good.length === 1 ? `$${good[0]}$` : heapList(good)} qualif${good.length === 1 ? 'ies' : 'y'}, giving $${moves.length}$ winning move${moves.length === 1 ? '' : 's'}.`]
        };
      }
    },
    {
      // Racing a piece to the corner: count the losing squares by search
      id: 'g-corner', level: 3,
      make(r) {
        const piece = r.pick(['queen', 'queen', 'king', 'rook']);
        const n = piece === 'queen' ? r.int(5, 20) : r.int(4, 15);
        const L = boardLose(n, piece);
        let cnt = 0;
        const list = [];
        for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) if (L[x][y] && (x || y)) { cnt++; if (x <= y) list.push(`(${x}, ${y})`); }
        const how = {
          queen: 'any distance left, down, or diagonally down-left',
          king: 'one square left, one square down, or one square diagonally down-left',
          rook: 'any distance left or any distance down'
        }[piece];
        const why = {
          queen: `Working backwards from $(0, 0)$, a square is losing when no losing square lies to its left, below it, or diagonally below-left. On or above the diagonal the losing squares are $${list.join(', ')}$ (Wythoff’s game), and their reflections are losing too.`,
          king: 'Working backwards from $(0, 0)$, the losing squares are exactly those with both coordinates even: from such a square every move makes a coordinate odd, and from any other square one step can make both even.',
          rook: 'This is Nim with two heaps $x$ and $y$: the losing squares are those with $x = y$, since the second player can always copy the move in the other coordinate.'
        }[piece];
        return {
          calc: false,
          prompt: `A ${piece} stands on a square $(x, y)$ of ${[8, 11, 18].includes(n) ? 'an' : 'a'} $${n} \\times ${n}$ board, where $0 \\le x, y \\le ${n - 1}$. Players take turns moving it ${how}; whoever moves it to the corner $(0, 0)$ wins. From how many starting squares other than $(0, 0)$ can the second player force a win?`,
          answer: {type: 'number', value: cnt},
          hint: 'Mark $(0, 0)$ as losing for the player to move, then work outwards: a square is losing when every move from it reaches a winning square.',
          solution: [why, `Counting the losing squares on the board other than $(0, 0)$ gives $${cnt}$.`, 'From those squares the first player must hand over a winning square, so the second player wins.']
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Winning and losing',
        layout: 'split',
        figure: lineFig(12),
        beats: [
          {say: 'A pile has twelve stones. Two players take turns to remove one, two or three stones, and whoever takes the last stone wins. Should you go first?',
            do: [{title: 'Winning and losing positions'}, {draw: [{seg: [[0, 0], [12, 0]], id: 'ax', color: 'muted'}, ...Array.from({length: 13}, (_, k) => ({point: [k, 0], id: `p${k}`, color: 'white', label: `$${k}$`, anchor: 's'}))]}]},
          {say: 'Call a position losing if the player about to move loses with best play. Nought stones is losing: your opponent just took the last one.',
            do: [{draw: {label: [0, 0.6], text: 'L', id: 'm0', color: 'pink'}}]},
          {say: 'With one, two or three stones you take them all, so those are winning.',
            do: [{draw: [1, 2, 3].map(k => ({label: [k, 0.6], text: 'W', id: `m${k}`, color: 'green'}))}]},
          {say: 'From four, every move leaves one, two or three, which wins for your opponent. So four is losing. And the pattern repeats.',
            do: [{draw: [4, 5, 6, 7, 8, 9, 10, 11, 12].map(k => ({label: [k, 0.6], text: k % 4 ? 'W' : 'L', id: `m${k}`, color: k % 4 ? 'green' : 'pink'}))}]},
          {say: 'The losing positions are the multiples of four. Twelve is losing, so let your opponent start. Whenever they take t, you take four minus t.',
            do: [{highlight: 'm12'}, {math: 'n \\text{ losing} \\iff 4 \\mid n', id: 'four'}]}
        ]
      },
      {
        chapter: 'The two rules',
        layout: 'board',
        beats: [
          {say: 'Two rules decide everything. A position is losing if every move goes to a winning position. It is winning if some move goes to a losing one.',
            do: [{title: 'Two rules'}, {list: ['**Losing**: every move $\\to$ winning', '**Winning**: some move $\\to$ losing']}]},
          {say: 'So the strategy is simple to say: always hand your opponent a losing position.',
            do: [{text: 'Strategy: always leave a **losing** position.', tone: 'accent'}]},
          {say: 'If you may take from one up to k stones, the losing positions are the multiples of k plus one.',
            do: [{math: '\\text{take } 1, \\dots, k: \\ n \\text{ losing} \\iff (k + 1) \\mid n', id: 'gen'}, {box: 'gen'}]},
          {say: 'Your turn. There are 2025 stones, and you may take one to six. How many should you take first?',
            do: [{try: '$2025$ stones, take $1$ to $6$: how many first?', seconds: 7}]},
          {say: '2025 is seven times 289, plus two. Take two, leaving a multiple of seven, then always make the round total seven.',
            do: [{answer: '$2025 = 7 \\times 289 + 2$: take $2$'}]}
        ]
      },
      {
        chapter: 'Working backwards',
        layout: 'board',
        beats: [
          {say: 'Now you may take one, three or four stones. There is no obvious formula, so fill in a table from nought.',
            do: [{title: 'Take 1, 3 or 4'}, {text: 'Losing: every move ($-1$, $-3$, $-4$) lands on W.'}]},
          {say: 'Nought is L. One is W. Two is L, because the only move leaves one. Three and four reach nought, five and six reach two, so they are W. Seven is L.',
            do: [{table: [['$n$', '$0$', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$', '$7$', '$8$', '$9$'], ['', 'L', 'W', 'L', 'W', 'W', 'W', 'W', 'L', 'W', 'L']], id: 'tab'}]},
          {say: 'The pattern repeats every seven. The losing positions are those leaving remainder nought or two when divided by seven.',
            do: [{math: 'n \\equiv 0 \\text{ or } 2 \\pmod 7', id: 'per'}, {box: 'per'}]},
          {say: 'Your turn. With thirty stones, should you go first?',
            do: [{try: 'Take $1$, $3$ or $4$, starting from $30$: go first?', seconds: 6}]},
          {say: 'Thirty leaves remainder two, so it is losing. Let your opponent go first.',
            do: [{answer: '$30 \\equiv 2 \\pmod 7$: losing, so go second'}]}
        ]
      },
      {
        chapter: 'Nim',
        layout: 'board',
        beats: [
          {say: 'In Nim there are several heaps. A move takes any number of counters from one heap, and whoever takes the last counter wins.',
            do: [{title: 'Nim and the nim-sum'}, {text: 'Heaps $3$, $5$, $6$: who wins?'}]},
          {say: 'Write the heaps in binary, and add each column without carrying. A column gives one when it has an odd number of ones. This is the nim-sum.',
            do: [{table: [['$3$', '$0$', '$1$', '$1$'], ['$5$', '$1$', '$0$', '$1$'], ['$6$', '$1$', '$1$', '$0$'], ['$\\oplus$', '$0$', '$0$', '$0$']], id: 'xor'}]},
          {say: 'Bouton’s theorem: a position is losing exactly when the nim-sum is nought. So three, five, six is losing for the player to move.',
            do: [{math: 'a \\oplus b \\oplus c = 0 \\iff \\text{losing}', id: 'bout'}, {box: 'bout'}]},
          {say: 'Why? From nim-sum nought, any move changes one heap, and so one column becomes odd. From a nonzero nim-sum, you can always fix it back to nought.',
            do: [{text: 'Zero $\\to$ any move $\\to$ non-zero $\\to$ back to zero.'}]}
        ]
      },
      {
        chapter: 'The winning move',
        layout: 'board',
        beats: [
          {say: 'Heaps of five, seven and nine. The nim-sum is eleven, which is not nought, so the first player wins. But how?',
            do: [{title: 'Finding the move'}, {math: '5 \\oplus 7 \\oplus 9 = 0101 \\oplus 0111 \\oplus 1001 = 1011 = 11', id: 's'}]},
          {say: 'Find a heap that has a one in the leading column of eleven, the eights. Only nine does. Replace nine by nine nim-plus eleven, which is two.',
            do: [{math: '9 \\to 9 \\oplus 11 = 2: \\ \\text{take } 7', id: 'mv'}, {box: 'mv'}]},
          {say: 'Your turn. Heaps of two, five and twelve. How many counters should the first player take?',
            do: [{try: 'Heaps $2$, $5$, $12$: how many to take?', seconds: 8}]},
          {say: 'The nim-sum is eleven again. Twelve nim-plus eleven is seven, so take five from the heap of twelve.',
            do: [{answer: '$12 \\oplus 11 = 7$: take $5$ from the $12$'}]}
        ]
      },
      {
        chapter: 'Mirror strategies',
        layout: 'split',
        figure: {view: [-3.4, 3.4, -3.4, 3.4], equal: true},
        beats: [
          {say: 'Two players take turns placing identical coins on a round table, with no overlaps. Whoever cannot place a coin loses. Who wins?',
            do: [{title: 'Copy your opponent'}, {draw: {circle: [[0, 0], 3], id: 'tbl', color: 'white'}}]},
          {say: 'The first player puts her first coin exactly in the centre.',
            do: [{draw: {circle: [[0, 0], 0.55], id: 'c0', color: 'yellow', fill: true}}]},
          {say: 'Then she copies every move, reflected through the centre. Wherever her opponent puts a coin, she puts one opposite.',
            do: [{draw: [{circle: [[1.6, 1.2], 0.55], id: 'c1', color: 'blue', fill: true}, {seg: [[1.6, 1.2], [-1.6, -1.2]], id: 'mir', color: 'muted'}, {circle: [[-1.6, -1.2], 0.55], id: 'c2', color: 'yellow', fill: true}]}]},
          {say: 'After her move the table is symmetric, so the opposite spot is always free. She always has a reply, and her opponent runs out first.',
            do: [{fade: 'mir'}, {text: 'Symmetric after every reply $\\Rightarrow$ always a move.', tone: 'good'}]},
          {say: 'Mirroring also explains Nim with two equal heaps. The second player copies each move in the other heap.',
            do: [{math: 'x \\oplus x = 0', id: 'eq'}]}
        ]
      },
      {
        chapter: 'Strategy stealing',
        layout: 'split',
        figure: {view: [-0.4, CHOMP_W + 0.4, -0.4, CHOMP_H + 0.4], equal: true},
        beats: [
          {say: 'Chomp. A bar of chocolate has a poisoned square at the bottom left. A move eats a square and everything above it and to its right. Whoever eats the poison loses.',
            do: [{title: 'Chomp'}, {draw: Array.from({length: CHOMP_W * CHOMP_H}, (_, i) => {
              const x = i % CHOMP_W, y = Math.floor(i / CHOMP_W);
              return {rect: [[x + 0.05, y + 0.05], 0.9, 0.9], id: `q${x}${y}`, color: x === 0 && y === 0 ? 'pink' : 'orange', fill: x === 0 && y === 0};
            })}]},
          {say: 'Claim: the first player wins. Suppose instead the second player has a winning strategy. Let the first player eat just the top right square.',
            do: [{highlight: `q${CHOMP_W - 1}${CHOMP_H - 1}`}, {fade: `q${CHOMP_W - 1}${CHOMP_H - 1}`}]},
          {say: 'The second player answers with some winning move. But that move also eats the top right square, so the first player could have played it herself, at the very start.',
            do: [{highlight: 'q21'}, {text: 'Any reply $X$ also removes the top right square.'}]},
          {say: 'Then she would be the one following the winning strategy. Both cannot win, so the first player wins. We proved it without finding the move!',
            do: [{text: 'Strategy stealing: the first player wins.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. With moves of one to k, the period is k plus one, not k.',
            do: [{title: 'Watch out'}, {math: '\\text{take } 1\\text{–}5: \\ \\text{multiples of } 6', id: 'w1'}]},
          {say: 'A position is losing only if every move fails. Finding one bad move proves nothing.',
            do: [{text: 'Losing needs **every** move to fail.', tone: 'warn'}]},
          {say: 'And the nim-sum is not the ordinary sum. One, one and two has an even total, but it is a winning position.',
            do: [{math: '1 \\oplus 1 \\oplus 2 = 2 \\ne 0', id: 'w3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Work backwards from the end, marking positions losing or winning, and look for a pattern. Then always hand your opponent a losing position.',
            do: [{title: 'Recap'}, {list: ['Work backwards: L if every move $\\to$ W', 'Take $1$ to $k$: multiples of $k + 1$ lose', 'Nim: losing $\\iff$ nim-sum $0$']}]},
          {say: 'In Nim, use the nim-sum. And look for symmetry to copy, or a strategy to steal.',
            do: [{list: ['Mirror the opponent', 'Steal the strategy']}]}
        ]
      }
    ]
  }
};
