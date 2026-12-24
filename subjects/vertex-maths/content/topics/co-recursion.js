// Recursion & states (Vertex Senior): counting by the last move (staircases with 1-, 2- and 3-steps, frogs,
// ordered sums), tilings by the first column (dominoes, squares and trominoes, the 3 × n board), strings with
// a forbidden block counted by states (how the string ends), Fibonacci, tribonacci and Pell-type tables,
// states for probability (which pattern comes first, expected waiting times, the gambler’s ruin) and
// Markov-style state tables for random walks on small graphs. Every count is computed by a table, never by
// listing; the generators build the same tables from their own parameters.
import {gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const red = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
/** A fraction answer in lowest terms (whole numbers allowed). */
const fans = (n, d) => { const [a, b] = red(n, d); return {type: 'number', value: a / b, exact: b === 1 ? `${a}` : `${a}/${b}`, form: 'fraction'}; };
const fx = (n, d) => { const [a, b] = red(n, d); return b === 1 ? `${a}` : `\\tfrac{${a}}{${b}}`; };
/** a[0..n]: ordered ways to make n from parts in S (a[0] = 1). */
function stepTable(n, S) {
  const a = [1];
  for (let i = 1; i <= n; i++) a[i] = S.reduce((s, p) => s + (i >= p ? a[i - p] : 0), 0);
  return a;
}
/** Number of strings of length n over an alphabet of m letters (0 … m − 1) that pass `ok`, by brute force. */
function countStrings(n, m, ok) {
  let c = 0;
  const s = [];
  const rec = () => {
    if (s.length === n) { if (ok(s)) c++; return; }
    for (let x = 0; x < m; x++) { s.push(x); rec(); s.pop(); }
  };
  rec();
  return c;
}
const noRun = k => s => { let run = 0; for (const x of s) { run = x === 1 ? run + 1 : 0; if (run >= k) return false; } return true; };
const noDouble0 = s => s.every((x, i) => i === 0 || !(x === 0 && s[i - 1] === 0));
const seqList = (a, from = 1) => a.slice(from).join(', ');
const ordinalWord = ['', 'single', 'double', 'triple', 'quadruple', 'five-fold'];
const listWords = arr => (arr.length === 2 ? `${arr[0]} or ${arr[1]}` : `${arr.slice(0, -1).join(', ')} or ${arr[arr.length - 1]}`);

/** Unit grid of `rows` × `cols` squares with its bottom-left corner at the origin. */
const boardItems = (rows, cols, color = 'muted') => [
  ...Array.from({length: cols + 1}, (_, i) => ({seg: [[i, 0], [i, rows]], color})),
  ...Array.from({length: rows + 1}, (_, j) => ({seg: [[0, j], [cols, j]], color}))
];
/** Staircase outline with n steps. */
const stairPts = n => {
  const pts = [[-0.5, 0]];
  for (let k = 0; k < n; k++) pts.push([k + 0.5, k], [k + 0.5, k + 1]);
  pts.push([n + 1.2, n]);
  return pts;
};
const TRI = {A: [0, 0], B: [4, 0], C: [2, 3.3]};

// Small graphs for random walks: adjacency lists, vertex names.
const WALKS = {
  triangle: {names: ['A', 'B', 'C'], adj: [[1, 2], [0, 2], [0, 1]], story: 'the corners of a triangle $ABC$', move: 'moves to one of the other two corners, each with probability $\\tfrac{1}{2}$'},
  square: {names: ['A', 'B', 'C', 'D'], adj: [[1, 3], [0, 2], [1, 3], [0, 2]], story: 'the corners of a square $ABCD$', move: 'moves along a side to one of the two neighbouring corners, each with probability $\\tfrac{1}{2}$'},
  tetra: {names: ['A', 'B', 'C', 'D'], adj: [[1, 2, 3], [0, 2, 3], [0, 1, 3], [0, 1, 2]], story: 'the vertices of a tetrahedron $ABCD$', move: 'crawls along an edge to one of the other three vertices, each with probability $\\tfrac{1}{3}$'},
  pentagon: {names: ['A', 'B', 'C', 'D', 'E'], adj: [[1, 4], [0, 2], [1, 3], [2, 4], [0, 3]], story: 'the corners of a regular pentagon $ABCDE$', move: 'moves along a side to one of the two neighbouring corners, each with probability $\\tfrac{1}{2}$'}
};
/** Walk-count table: rows[k][v] = number of k-move walks from vertex 0 ending at v. */
function walkTable(adj, n) {
  let w = adj.map((_, v) => (v === 0 ? 1 : 0));
  const rows = [w];
  for (let k = 1; k <= n; k++) {
    w = adj.map(nb => nb.reduce((s, u) => s + w[u], 0));
    rows.push(w);
  }
  return rows;
}

export default {
  id: 'co-recursion',
  title: 'Recursion & states',
  unit: 'combinatorics',
  tier: 'advanced',
  requires: ['co-combinations'],
  contests: ['AMC 10', 'AMC 12', 'AIME', 'UKMT Senior'],
  summary: 'Count by the last move, the first tile or the current state: each answer is built from smaller answers in a short table, and the same idea turns endless coin-tossing games into a few equations.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'How many ways can you climb $12$ stairs taking one or two at a time? Listing is hopeless, but there is a beautiful shortcut: your **last** step was either a single or a double, so the answer for $12$ is the answer for $11$ plus the answer for $10$. A rule that builds each answer from smaller ones is a **recurrence**. Write down a few small cases, fill in a table, and the count appears. The same thinking, applied to the **state** of a game (what matters about the future), solves probability problems that could otherwise go on for ever.',
    sections: [
      {
        title: 'Recurrences from the last move',
        body: [
          'Let $a_n$ be the number of ways to climb $n$ stairs with steps of $1$ or $2$. Sort the ways by the final step. If it is a single step, the climber was on stair $n - 1$, reached in $a_{n-1}$ ways; if it is a double, she was on stair $n - 2$, reached in $a_{n-2}$ ways. The two cases do not overlap and cover everything, so $a_n = a_{n-1} + a_{n-2}$.',
          'Starting values matter: $a_1 = 1$ and $a_2 = 2$ (one-one, or a double). Then $3, 5, 8, 13, 21, 34, 55, 89, \\dots$: the **Fibonacci numbers**, shifted by one place. It is often neatest to set $a_0 = 1$ (one way to climb no stairs: do nothing), which makes every rule work from the start.',
          'With steps of $1$, $2$ or $3$ the same argument gives $a_n = a_{n-1} + a_{n-2} + a_{n-3}$ with $a_0 = 1, a_1 = 1, a_2 = 2$: the **tribonacci** numbers $1, 1, 2, 4, 7, 13, 24, 44, 81, \\dots$ With steps from any set $S$, add $a_{n-s}$ for each $s$ in $S$. Ordered sums (compositions) are the same problem in disguise: the ways of writing $n$ as an ordered sum of $1$s and $2$s are exactly the staircase climbs.'
        ],
        formula: 'a_n = a_{n-1} + a_{n-2}, \\quad a_0 = a_1 = 1',
        tip: 'Ask “what happened last?” (or “what happens first?”). The cases must be disjoint and cover everything, or the recurrence will over- or under-count.'
      },
      {
        title: 'Tilings: look at the first column',
        body: [
          'Let $t_n$ count tilings of a $2 \\times n$ board by $1 \\times 2$ dominoes. At the left edge, either one vertical domino fills the first column ($t_{n-1}$ ways to finish), or a horizontal domino lies in the top row, which **forces** another horizontal domino under it ($t_{n-2}$ ways). So $t_n = t_{n-1} + t_{n-2}$ with $t_1 = 1, t_2 = 2$: Fibonacci again, and the $2 \\times 8$ board has $34$ tilings.',
          'Allow $2 \\times 2$ squares as well and the left edge has three starts: a vertical domino, two horizontals, or a square, so $t_n = t_{n-1} + 2t_{n-2}$, giving $1, 3, 5, 11, 21, 43, \\dots$ A $1 \\times n$ strip with squares in $2$ colours and dominoes gives $t_n = 2t_{n-1} + t_{n-2}$: $2, 5, 12, 29, 70, \\dots$',
          'Some boards need a second sequence. On a $3 \\times n$ board (with $n$ even) a tiling can begin with a block that interlocks across many columns. Tracking these leads to $t_n = 4t_{n-2} - t_{n-4}$: $3, 11, 41, 153, \\dots$ for $n = 2, 4, 6, 8$.'
        ],
        tip: 'Check a recurrence against small cases you can draw. A $2 \\times 3$ board has $3$ domino tilings: does your rule say $3$?'
      },
      {
        title: 'Strings with a forbidden block: counting by states',
        body: [
          'How many strings of $0$s and $1$s of length $n$ have no two $1$s next to each other? Split them by how they **end**: let $a_n$ count good strings ending in $0$ and $b_n$ those ending in $1$. A $0$ may follow any good string; a $1$ may only follow a string ending in $0$.',
          'So $a_{n+1} = a_n + b_n$ and $b_{n+1} = a_n$. From $a_1 = b_1 = 1$ the totals $a_n + b_n$ run $2, 3, 5, 8, 13, 21, 34, 55, \\dots$: Fibonacci once more.',
          'The **state** is the part of the past that controls the future. For “no three $1$s in a row” the state is the number of $1$s at the end ($0$, $1$ or $2$), and the total obeys $s_n = s_{n-1} + s_{n-2} + s_{n-3}$. For words in $A, B, C$ with no two $A$s together, a word ends in $A$ or not, giving $w_n = 2w_{n-1} + 2w_{n-2}$.'
        ],
        formula: 'a_{n+1} = a_n + b_n, \\quad b_{n+1} = a_n'
      },
      {
        title: 'States in probability',
        body: [
          'A fair coin is tossed until $HH$ or $TH$ appears. Who is favoured? After the first tail, $HH$ can never come first: any later $H$ is preceded by a $T$ at the moment it first appears. So $HH$ wins only if the first two tosses are $HH$: probability $\\tfrac{1}{4}$. $TH$ wins with probability $\\tfrac{3}{4}$, although each pattern is equally likely in any two given tosses.',
          '**Expected waiting times.** Name the expected number of tosses still needed from each state and look one toss ahead. For $HH$: $e_0 = 1 + \\tfrac{1}{2}e_1 + \\tfrac{1}{2}e_0$ and $e_1 = 1 + \\tfrac{1}{2}e_0$, so $e_0 = 6$. For $HT$ it is only $4$, and for $HHH$ it is $14$. In general $k$ successes in a row, each with chance $\\tfrac{1}{m}$, take $m + m^2 + \\dots + m^k$ trials on average.',
          '**The gambler’s ruin.** A frog on pads $0, 1, \\dots, N$ hops left or right with equal chance and stops at $0$ or $N$. Let $p_k$ be its chance of reaching $N$ from pad $k$. Then $p_k = \\tfrac{1}{2}(p_{k-1} + p_{k+1})$, so the $p_k$ go up in equal steps from $p_0 = 0$ to $p_N = 1$: $p_k = \\tfrac{k}{N}$. The expected number of hops is $k(N - k)$.'
        ],
        formula: 'e_{\\text{state}} = 1 + \\sum P(\\text{next state}) \\cdot e_{\\text{next state}}',
        tip: 'Two situations with the same future share one unknown. That is what makes a never-ending game solvable.'
      },
      {
        title: 'State tables: solving by hand for small n',
        body: [
          'A bug starts at corner $A$ of a triangle $ABC$ and each minute walks to one of the other two corners at random. Make a table whose rows are the minutes and whose columns are the corners, holding the number of walks that end at each corner. Each new entry is the **sum of the entries at the neighbouring corners** in the row above.',
          'From $(1, 0, 0)$ the rows are $(0, 1, 1)$, $(2, 1, 1)$, $(2, 3, 3)$, $(6, 5, 5)$, … There are $2^n$ walks in all, so after $4$ minutes the bug is back at $A$ with probability $\\tfrac{6}{16} = \\tfrac{3}{8}$. Equivalently $p_n = \\tfrac{1}{2}(1 - p_{n-1})$.',
          'A first-order rule like $a_n = 2a_{n-1} + 1$ with $a_1 = 1$ (the Tower of Hanoi) can be solved by spotting a pattern in the table, $1, 3, 7, 15, 31$, and proving it: $a_n = 2^n - 1$. For contest work, though, a carefully filled table up to the $n$ you need is usually the fastest and safest method.'
        ],
        tip: 'Use symmetry to shrink a table: in the triangle walk, $B$ and $C$ always have equal counts, so one column is enough.'
      }
    ],
    keyFacts: [
      {label: 'Stairs with steps $1$ or $2$ (Fibonacci)', tex: 'a_n = a_{n-1} + a_{n-2}, \\ a_1 = 1, \\ a_2 = 2'},
      {label: 'Steps $1$, $2$ or $3$ (tribonacci)', tex: 'a_n = a_{n-1} + a_{n-2} + a_{n-3}'},
      {label: '$2 \\times n$ domino tilings', tex: 't_n = t_{n-1} + t_{n-2}'},
      {label: 'Binary strings of length $n$ with no $11$', tex: 'F_{n+2}: \\ 2, 3, 5, 8, 13, \\dots'},
      {label: 'Expected trials for $k$ successes in a row (chance $\\tfrac{1}{m}$)', tex: 'm + m^2 + \\dots + m^k'},
      {label: 'Fair gambler’s ruin from $k$, target $N$', tex: 'P(\\text{reach } N) = \\tfrac{k}{N}, \\quad E(\\text{steps}) = k(N - k)'},
      {label: 'Tower of Hanoi', tex: 'a_n = 2a_{n-1} + 1 \\Rightarrow a_n = 2^n - 1'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Climbing stairs',
      level: 1,
      question: 'Zara climbs a staircase of $8$ steps. Each stride takes her up either $1$ step or $2$ steps. In how many different ways can she reach the top?',
      steps: [
        {text: 'Let $a_n$ be the number of ways to reach step $n$. Her last stride is a $1$ (from step $n - 1$) or a $2$ (from step $n - 2$). These cases are separate and cover every climb, so we add them.', tex: 'a_n = a_{n-1} + a_{n-2}'},
        {text: 'Small cases by hand: one way to reach step $1$, and two ways to reach step $2$ ($1 + 1$ or $2$).', tex: 'a_1 = 1, \\quad a_2 = 2'},
        {text: 'Now fill the table, each entry the sum of the two before it. No listing is needed.', tex: '1, 2, 3, 5, 8, 13, 21, 34'}
      ],
      answer: '$a_8 = 34$ ways'
    },
    {
      title: 'Adding a triple stride',
      level: 2,
      question: 'A frog jumps along a line of lily pads numbered $0$ to $7$, starting on pad $0$. Each jump moves it forward $1$, $2$ or $3$ pads. In how many ways can it land exactly on pad $7$?',
      steps: [
        {text: 'Let $a_n$ be the number of ways to land on pad $n$. The final jump came from pad $n - 1$, $n - 2$ or $n - 3$, so three cases add.', tex: 'a_n = a_{n-1} + a_{n-2} + a_{n-3}'},
        {text: 'Set $a_0 = 1$ (the frog starts there: one way to be on pad $0$). Then $a_1 = 1$ and $a_2 = a_1 + a_0 = 2$; pads before $0$ count as $0$.'},
        {text: 'Fill the table: each entry is the sum of the three before it.', tex: '1, 1, 2, 4, 7, 13, 24, 44'},
        {text: 'Sense check: $a_3 = 4$ matches the list $1{+}1{+}1, \\ 1{+}2, \\ 2{+}1, \\ 3$.'}
      ],
      answer: '$a_7 = 44$ ways'
    },
    {
      title: 'No two ones together',
      level: 2,
      question: 'How many strings of eight digits, each $0$ or $1$, contain no two $1$s next to each other?',
      steps: [
        {text: 'Count by the state at the end. Let $a_n$ be the number of good strings of length $n$ ending in $0$ and $b_n$ the number ending in $1$.'},
        {text: 'A $0$ can be added to any good string; a $1$ can only be added to one ending in $0$, or two $1$s would touch.', tex: 'a_{n+1} = a_n + b_n, \\quad b_{n+1} = a_n'},
        {text: 'Start from $a_1 = b_1 = 1$ (the strings $0$ and $1$) and run the table. The totals are Fibonacci numbers.', tex: '\\begin{array}{c|cccccccc} n & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 \\\\ \\hline a_n & 1 & 2 & 3 & 5 & 8 & 13 & 21 & 34 \\\\ b_n & 1 & 1 & 2 & 3 & 5 & 8 & 13 & 21 \\end{array}'},
        {text: 'The answer is the total for length $8$.', tex: 'a_8 + b_8 = 34 + 21 = 55'}
      ],
      answer: '$55$ strings'
    },
    {
      title: 'Which pattern comes first?',
      level: 2,
      question: 'A fair coin is tossed repeatedly. Amy wins as soon as two heads in a row appear ($HH$); Ben wins as soon as a tail followed by a head appears ($TH$). What is the probability that Ben wins?',
      steps: [
        {text: 'Think about states. If the first two tosses are $HH$, Amy has already won: probability $\\tfrac{1}{4}$.'},
        {text: 'Otherwise a tail appears before Amy can win. From then on, the first head to appear comes straight after a tail, and that completes $TH$. So once a $T$ has appeared, Ben is certain to win.'},
        {text: 'So Ben wins in every case except the first two tosses being $HH$.', tex: 'P(\\text{Ben}) = 1 - \\tfrac{1}{4} = \\tfrac{3}{4}'},
        {text: 'This is surprising: in any two given tosses, $HH$ and $TH$ are equally likely. The race is decided by how the patterns overlap with what came before.'}
      ],
      answer: '$\\dfrac{3}{4}$'
    },
    {
      title: 'Waiting for HTH',
      level: 3,
      question: 'A fair coin is tossed until the pattern head, tail, head ($HTH$) first appears. What is the expected number of tosses?',
      steps: [
        {text: 'The state is how much of $HTH$ we have built: nothing ($e_0$), an $H$ ($e_1$) or $HT$ ($e_2$). Each $e$ is the expected number of tosses still to come.'},
        {text: 'From nothing: an $H$ moves on, a $T$ leaves us with nothing. From $H$: a $T$ moves on to $HT$, but another $H$ still ends in $H$, so we stay in state $1$.', tex: 'e_0 = 1 + \\tfrac{1}{2}e_1 + \\tfrac{1}{2}e_0, \\quad e_1 = 1 + \\tfrac{1}{2}e_2 + \\tfrac{1}{2}e_1'},
        {text: 'From $HT$: an $H$ finishes; a $T$ gives $HTT$, which contains no useful start, so we are back to nothing.', tex: 'e_2 = 1 + \\tfrac{1}{2} \\cdot 0 + \\tfrac{1}{2}e_0'},
        {text: 'Simplify: $e_0 = 2 + e_1$ and $e_1 = 2 + e_2 = 3 + \\tfrac{1}{2}e_0$. So $e_0 = 5 + \\tfrac{1}{2}e_0$, giving $e_0 = 10$.', tex: 'e_0 = 10'},
        {text: 'Compare $HTT$, which needs only $8$ on average: $HTH$ can overlap itself, so a near miss wastes more.'}
      ],
      answer: '$10$ tosses'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'For stairs taken $1$ or $2$ at a time, $a_1 = 1$ and $a_2 = 1$, so $a_8 = 21$.',
      right: '$a_2 = 2$ ($1 + 1$ or $2$), so the table runs $1, 2, 3, 5, 8, 13, 21, 34$ and $a_8 = 34$.',
      why: 'The recurrence is right but the starting values are shifted. Always check the first two or three cases by listing them, or start from $a_0 = 1$.'
    },
    {
      wrong: '$HH$ and $TH$ each have probability $\\tfrac{1}{4}$ in two tosses, so each is equally likely to appear first.',
      right: '$TH$ comes first with probability $\\tfrac{3}{4}$.',
      why: 'The race depends on overlaps. Once a $T$ appears, the next $H$ completes $TH$ before $HH$ can form. Equal chances in a fixed window do not mean equal chances to appear first.'
    },
    {
      wrong: 'Two heads in a row has probability $\\tfrac{1}{4}$, so on average it takes $4$ tosses.',
      right: 'It takes $6$ tosses on average ($2 + 4$).',
      why: '“One over the probability” applies to independent fresh attempts. Attempts at $HH$ overlap and a miss can throw away a head already gained, so set up states instead.'
    },
    {
      wrong: 'A $3 \\times 4$ board has $3 \\times 3 = 9$ domino tilings, because each $3 \\times 2$ block can be tiled in $3$ ways.',
      right: 'It has $11$ tilings.',
      why: 'Cutting into $3 \\times 2$ blocks misses the tilings in which horizontal dominoes straddle the middle line. The first-column analysis must include every way the left edge can start.'
    },
    {
      wrong: 'A fair gambler with $£3$ who stops at $£0$ or $£10$ reaches $£10$ with probability $\\tfrac{1}{2}$, since each bet is fair.',
      right: 'The probability is $\\tfrac{3}{10}$.',
      why: 'From each state $p_k$ is the average of its neighbours, so the values climb in equal steps from $0$ to $1$: $p_k = \\tfrac{k}{N}$. Fairness means the expected money stays $£3$: $\\tfrac{3}{10} \\times 10 = 3$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'p1', level: 1, calc: false,
      prompt: 'In how many ways can you climb a staircase of $10$ steps if each stride goes up either $1$ step or $2$ steps?',
      answer: {type: 'number', value: 89},
      hint: 'Your last stride was a $1$ or a $2$. Build a table starting $1, 2, \\dots$',
      solution: ['Let $a_n$ count the ways to reach step $n$. The last stride is from step $n - 1$ or $n - 2$, so $a_n = a_{n-1} + a_{n-2}$.', 'With $a_1 = 1$ and $a_2 = 2$ the table is $1, 2, 3, 5, 8, 13, 21, 34, 55, 89$.', 'So there are $89$ ways.']
    },
    {
      id: 'p2', level: 1, calc: false,
      prompt: 'In how many ways can a $2 \\times 8$ rectangle be tiled with $1 \\times 2$ dominoes?',
      figure: {view: [-0.4, 8.4, -0.4, 2.4], equal: true, items: boardItems(2, 8)},
      answer: {type: 'number', value: 34},
      hint: 'How can the left-hand column be covered? A horizontal domino in the top row forces one below it.',
      solution: ['Let $t_n$ count tilings of $2 \\times n$. Either a vertical domino covers the first column ($t_{n-1}$ ways to finish), or two horizontal dominoes cover the first two columns ($t_{n-2}$ ways).', 'So $t_n = t_{n-1} + t_{n-2}$ with $t_1 = 1$, $t_2 = 2$: the table is $1, 2, 3, 5, 8, 13, 21, 34$.', 'The $2 \\times 8$ board has $34$ tilings.']
    },
    {
      id: 'p3', level: 1, calc: false,
      prompt: 'Six chairs stand in a row. Some of them (possibly none) are to be occupied, with no two occupied chairs next to each other. How many choices of occupied chairs are there?',
      answer: {type: 'number', value: 21},
      hint: 'Is the last chair empty or occupied? If occupied, the one before it must be empty.',
      solution: ['Let $c_n$ count the choices for $n$ chairs. If the last chair is empty, the first $n - 1$ chairs can be any good choice: $c_{n-1}$. If it is occupied, chair $n - 1$ is empty and the first $n - 2$ are free: $c_{n-2}$.', 'So $c_n = c_{n-1} + c_{n-2}$ with $c_1 = 2$ and $c_2 = 3$ (empty, left only, right only).', 'The table is $2, 3, 5, 8, 13, 21$, so there are $21$ choices.']
    },
    {
      id: 'p4', level: 1, calc: false,
      prompt: 'In the Tower of Hanoi puzzle, $n$ discs must be moved from one peg to another, one disc at a time, never placing a disc on a smaller one. The least number of moves $a_n$ satisfies $a_1 = 1$ and $a_n = 2a_{n-1} + 1$. Find $a_8$.',
      answer: {type: 'number', value: 255},
      hint: 'Fill in the table. Do the numbers remind you of powers of $2$?',
      solution: ['To move $n$ discs, move the top $n - 1$ out of the way, move the biggest disc, then move the $n - 1$ back on top: $a_n = 2a_{n-1} + 1$.', 'The table is $1, 3, 7, 15, 31, 63, 127, 255$, one less than the powers of $2$.', 'So $a_8 = 2^8 - 1 = 255$.']
    },
    {
      id: 'p5', level: 1, calc: false,
      prompt: 'A frog starts on stone $0$ of a row of stones numbered $0, 1, 2, \\dots$ Each jump takes it forward either $1$ stone or $3$ stones. In how many ways can it land exactly on stone $8$?',
      answer: {type: 'number', value: 13},
      hint: 'The last jump came from stone $n - 1$ or stone $n - 3$.',
      solution: ['Let $a_n$ count the ways to land on stone $n$; then $a_n = a_{n-1} + a_{n-3}$, with $a_0 = 1$ and stones before $0$ counting $0$.', 'The table for $n = 0, 1, \\dots, 8$ is $1, 1, 1, 2, 3, 4, 6, 9, 13$.', 'So there are $13$ ways.']
    },
    {
      id: 'p6', level: 2, calc: false,
      prompt: 'In how many ways can you climb $8$ steps if each stride goes up $1$, $2$ or $3$ steps?',
      answer: {type: 'number', value: 81},
      hint: 'Now three cases for the last stride: add the three previous entries.',
      solution: ['Let $a_n$ count the climbs of $n$ steps. The last stride was $1$, $2$ or $3$, so $a_n = a_{n-1} + a_{n-2} + a_{n-3}$.', 'With $a_0 = 1$, $a_1 = 1$, $a_2 = 2$ the table is $1, 1, 2, 4, 7, 13, 24, 44, 81$.', 'So there are $81$ ways.']
    },
    {
      id: 'p7', level: 2, calc: false,
      prompt: 'How many six-letter words can be made from the letters $A$, $B$ and $C$ (any letter may be repeated) if no two $A$s are next to each other?',
      answer: {type: 'number', value: 448},
      hint: 'Split by the last letter: $B$ or $C$ can follow anything, while $A$ must follow a word ending in $B$ or $C$.',
      solution: ['Let $w_n$ count good words of length $n$. If the last letter is $B$ or $C$ ($2$ choices), the rest is any good word: $2w_{n-1}$. If it is $A$, the letter before is $B$ or $C$ and the rest is any good word of length $n - 2$: $2w_{n-2}$.', 'So $w_n = 2w_{n-1} + 2w_{n-2}$, with $w_0 = 1$ and $w_1 = 3$.', 'The table is $3, 8, 22, 60, 164, 448$, so there are $448$ words.']
    },
    {
      id: 'p8', level: 2, calc: false,
      prompt: 'A $1 \\times 7$ strip is to be covered completely by $1 \\times 1$ squares, each coloured red or blue, and $1 \\times 2$ dominoes, which are all white. How many different coverings are there?',
      answer: {type: 'number', value: 408},
      hint: 'The first piece is a red square, a blue square or a domino.',
      solution: ['Let $t_n$ count coverings of a $1 \\times n$ strip. The first piece is a square in $2$ colours ($t_{n-1}$ ways to finish each) or a domino ($t_{n-2}$ ways).', 'So $t_n = 2t_{n-1} + t_{n-2}$, with $t_0 = 1$ and $t_1 = 2$.', 'The table is $2, 5, 12, 29, 70, 169, 408$, so there are $408$ coverings.']
    },
    {
      id: 'p9', level: 2, calc: false,
      prompt: 'A coin is tossed $10$ times and the sequence of heads and tails is recorded. How many of the $2^{10}$ possible sequences never have three heads in a row?',
      answer: {type: 'number', value: 504},
      hint: 'Every good sequence ends in $T$, $TH$ or $THH$ (or is very short).',
      solution: ['Let $s_n$ count good sequences of length $n$. Remove the last block: a good sequence ends in $T$, $TH$ or $THH$ after a good sequence of length $n - 1$, $n - 2$ or $n - 3$.', 'So $s_n = s_{n-1} + s_{n-2} + s_{n-3}$, with $s_0 = 1$, $s_1 = 2$, $s_2 = 4$.', 'The table is $7, 13, 24, 44, 81, 149, 274, 504$ for $n = 3, \\dots, 10$, so the answer is $504$.']
    },
    {
      id: 'p10', level: 2, calc: false,
      prompt: 'A fair coin is tossed until either $HH$ or $TH$ appears (as two consecutive tosses). What is the probability that $HH$ appears first?',
      answer: fans(1, 4),
      hint: 'What happens as soon as the first tail appears?',
      solution: ['Once a $T$ has appeared, the first $H$ after it completes $TH$, and $HH$ cannot have appeared before that $H$.', 'So $HH$ wins only if the first two tosses are both heads.', 'The probability is $\\tfrac{1}{2} \\times \\tfrac{1}{2} = \\tfrac{1}{4}$.']
    },
    {
      id: 'p11', level: 2, calc: false,
      prompt: 'Raj has $£4$. He repeatedly bets $£1$ on a fair coin toss, winning or losing $£1$ each time, and stops as soon as he has $£0$ or $£10$. What is the probability that he ends with $£10$?',
      answer: fans(2, 5),
      hint: 'Let $p_k$ be the chance of reaching $£10$ from $£k$. How is $p_k$ related to $p_{k-1}$ and $p_{k+1}$?',
      solution: ['From $£k$, one toss leads to $£(k - 1)$ or $£(k + 1)$ with equal chance, so $p_k = \\tfrac{1}{2}(p_{k-1} + p_{k+1})$.', 'That says the $p_k$ go up in equal steps. With $p_0 = 0$ and $p_{10} = 1$, each step is $\\tfrac{1}{10}$, so $p_k = \\tfrac{k}{10}$.', 'So $p_4 = \\tfrac{4}{10} = \\tfrac{2}{5}$.']
    },
    {
      id: 'p12', level: 2, calc: false,
      prompt: 'A fair coin is tossed until a head is immediately followed by a tail ($HT$). What is the expected number of tosses?',
      answer: {type: 'number', value: 4},
      hint: 'Use states: nothing yet, or the last toss was $H$. Once you have an $H$, you never lose it.',
      solution: ['Let $e_0$ be the expected number of tosses from the start and $e_1$ once the last toss is $H$.', 'From the start: $e_0 = 1 + \\tfrac{1}{2}e_1 + \\tfrac{1}{2}e_0$. From $H$, a $T$ finishes and an $H$ keeps us in state $1$: $e_1 = 1 + \\tfrac{1}{2}e_1$, so $e_1 = 2$.', 'Then $\\tfrac{1}{2}e_0 = 1 + 1$, so $e_0 = 4$.']
    },
    {
      id: 'p13', level: 2, calc: false,
      prompt: 'In how many ways can a $2 \\times 6$ rectangle be tiled using $1 \\times 2$ dominoes and $2 \\times 2$ squares?',
      answer: {type: 'number', value: 43},
      hint: 'The left edge is covered by a vertical domino, two horizontal dominoes, or a square.',
      solution: ['Let $t_n$ count tilings of $2 \\times n$. A vertical domino leaves $2 \\times (n - 1)$; two horizontal dominoes or one square each leave $2 \\times (n - 2)$.', 'So $t_n = t_{n-1} + 2t_{n-2}$, with $t_0 = 1$ and $t_1 = 1$.', 'The table is $1, 3, 5, 11, 21, 43$ for $n = 1, \\dots, 6$, so there are $43$ tilings.']
    },
    {
      id: 'p14', level: 3, calc: false,
      prompt: 'A fair coin is tossed until three heads in a row appear. What is the expected number of tosses?',
      answer: {type: 'number', value: 14},
      hint: 'Use states $0$, $1$, $2$ for the number of heads at the end. A tail sends you back to state $0$.',
      solution: ['Let $e_j$ be the expected number of tosses still needed with $j$ heads at the end. Each toss either adds a head or resets to $0$.', 'So $e_0 = 1 + \\tfrac{1}{2}e_1 + \\tfrac{1}{2}e_0$, $e_1 = 1 + \\tfrac{1}{2}e_2 + \\tfrac{1}{2}e_0$, $e_2 = 1 + \\tfrac{1}{2} \\cdot 0 + \\tfrac{1}{2}e_0$.', 'From the first, $e_1 = e_0 - 2$; from the second, $e_2 = e_0 - 6$; then the third gives $e_0 - 6 = 1 + \\tfrac{1}{2}e_0$, so $e_0 = 14$ ($= 2 + 4 + 8$).']
    },
    {
      id: 'p15', level: 3, calc: false,
      prompt: 'In how many ways can a $3 \\times 8$ rectangle be tiled with $1 \\times 2$ dominoes?',
      answer: {type: 'number', value: 153},
      hint: 'Let $t_n$ count tilings of $3 \\times n$. A tiling either splits after the first $2$ columns or begins with a longer interlocking block. Show that $t_n = 4t_{n-2} - t_{n-4}$.',
      solution: ['A tiling can split into a first block and the rest. A $3 \\times 2$ first block can be tiled in $3$ ways; for each longer even width $2k$ there are exactly $2$ blocks that cannot be split (staggered horizontal dominoes). So $t_n = 3t_{n-2} + 2(t_{n-4} + t_{n-6} + \\dots + t_0)$.', 'Subtracting the same rule for $t_{n-2}$ gives $t_n = 4t_{n-2} - t_{n-4}$, with $t_0 = 1$ and $t_2 = 3$.', 'So $t_4 = 11$, $t_6 = 44 - 3 = 41$ and $t_8 = 164 - 11 = 153$.']
    },
    {
      id: 'p16', level: 3, calc: false,
      prompt: 'A bug starts at corner $A$ of triangle $ABC$. Every minute it walks along a side to one of the other two corners, choosing each with probability $\\tfrac{1}{2}$. What is the probability that it is back at $A$ after exactly $6$ minutes?',
      figure: {view: [-0.8, 4.8, -0.8, 4], equal: true, items: [
        {poly: [TRI.A, TRI.B, TRI.C], color: 'blue'},
        {point: TRI.A, label: '$A$', anchor: 'sw', color: 'yellow'}, {point: TRI.B, label: '$B$', anchor: 'se', color: 'white'}, {point: TRI.C, label: '$C$', anchor: 'n', color: 'white'}
      ]},
      answer: fans(11, 32),
      hint: 'Let $p_n$ be the probability of being at $A$ after $n$ minutes. To be at $A$ at minute $n$, where must the bug be at minute $n - 1$?',
      solution: ['To be at $A$ after $n$ minutes the bug must be away from $A$ after $n - 1$ minutes, and then choose $A$ with probability $\\tfrac{1}{2}$. So $p_n = \\tfrac{1}{2}(1 - p_{n-1})$.', 'From $p_0 = 1$: $p_1 = 0$, $p_2 = \\tfrac{1}{2}$, $p_3 = \\tfrac{1}{4}$, $p_4 = \\tfrac{3}{8}$, $p_5 = \\tfrac{5}{16}$, $p_6 = \\tfrac{11}{32}$.', 'Check with walk counts: $22$ of the $2^6 = 64$ walks end at $A$, and $\\tfrac{22}{64} = \\tfrac{11}{32}$.']
    },
    {
      id: 'p17', level: 3, calc: false,
      prompt: 'A fair coin is tossed until either $HHT$ or $HTH$ appears. What is the probability that $HHT$ appears first?',
      answer: fans(2, 3),
      hint: 'Nothing happens until the first $H$. Then use states $H$, $HH$ and $HT$, and let $x$ be the chance that $HHT$ wins from state $H$.',
      solution: ['Tails before the first head change nothing, so start in state $H$. From $HH$ the next tail completes $HHT$ and heads keep us in $HH$, so $HHT$ is certain from $HH$.', 'From $HT$: an $H$ completes $HTH$ (lose), a $T$ gives $HTT$, which is back to the start, i.e. state $H$ eventually: $y = \\tfrac{1}{2} \\cdot 0 + \\tfrac{1}{2}x$.', 'From $H$: $x = \\tfrac{1}{2} \\cdot 1 + \\tfrac{1}{2}y = \\tfrac{1}{2} + \\tfrac{1}{4}x$, so $\\tfrac{3}{4}x = \\tfrac{1}{2}$ and $x = \\tfrac{2}{3}$.']
    },
    {
      id: 'p18', level: 3, calc: false,
      prompt: 'A fair die is rolled until two consecutive rolls show the same number. What is the expected number of rolls?',
      answer: {type: 'number', value: 7},
      hint: 'After the first roll, the state never changes in any useful way: each new roll matches the previous one with probability $\\tfrac{1}{6}$.',
      solution: ['The first roll can never finish the game. After it, each roll matches the roll before it with probability $\\tfrac{1}{6}$, whatever has happened so far: there is only one state.', 'So from then on we are waiting for an event of probability $\\tfrac{1}{6}$ on independent trials, which takes $6$ rolls on average ($e = 1 + \\tfrac{5}{6}e$ gives $e = 6$).', 'The total is $1 + 6 = 7$ rolls.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Steps of 1 or 2: Fibonacci, in four stories
      id: 'g-stairs', level: 1,
      make(r) {
        const n = r.int(5, 15);
        const a = stepTable(n, [1, 2]);
        const story = r.pick(['stairs', 'sum', 'strip', 'frog']);
        const name = r.pick(['Zara', 'Omar', 'Lena', 'Kofi', 'Mei', 'Tom']);
        const prompt = {
          stairs: `${name} climbs a staircase of $${n}$ steps, going up $1$ or $2$ steps with each stride. In how many different ways can ${name} reach the top?`,
          sum: `In how many ways can $${n}$ be written as an ordered sum of $1$s and $2$s? (For example, $3 = 1 + 2 = 2 + 1 = 1 + 1 + 1$ gives three ways.)`,
          strip: `In how many ways can a $1 \\times ${n}$ strip be covered completely by $1 \\times 1$ squares and $1 \\times 2$ dominoes?`,
          frog: `A frog on stone $0$ hops along a row of stones, moving forward $1$ or $2$ stones with each hop. In how many ways can it land exactly on stone $${n}$?`
        }[story];
        return {
          calc: false, prompt,
          answer: {type: 'number', value: a[n]},
          hint: 'Sort by the last move: was it a $1$ or a $2$?',
          solution: [`Let $a_k$ be the count for $${story === 'strip' ? '1 \\times k' : 'k'}$. The last ${story === 'strip' ? 'piece' : story === 'sum' ? 'part' : 'move'} is a $1$ or a $2$, so $a_k = a_{k-1} + a_{k-2}$.`,
            `With $a_0 = 1$ and $a_1 = 1$ the table for $k = 1, \\dots, ${n}$ is $${seqList(a)}$.`,
            `So the answer is $${a[n]}$.`]
        };
      }
    },
    {
      // Steps from a general set S
      id: 'g-steps', level: 2,
      make(r) {
        const S = r.pick([[1, 3], [1, 2, 3], [2, 3], [1, 4], [1, 2, 4], [1, 3, 5], [2, 3, 4], [1, 2, 3, 4]]);
        const n = r.int(7, 14);
        const a = stepTable(n, S);
        const words = S.map(s => `$${s}$`);
        const story = r.pick(['stairs', 'frog', 'sum']);
        const prompt = {
          stairs: `A staircase has $${n}$ steps. Each stride climbs ${listWords(words)} steps. In how many different ways can you climb from the bottom to the top?`,
          frog: `A frog starts on pad $0$ and jumps forward along pads $1, 2, 3, \\dots$ Each jump moves it ${listWords(words)} pads. In how many ways can it land exactly on pad $${n}$?`,
          sum: `In how many ways can $${n}$ be written as an ordered sum in which every part is ${listWords(words)}? (Different orders count as different sums.)`
        }[story];
        return {
          calc: false, prompt,
          answer: {type: 'number', value: a[n]},
          hint: `The last ${story === 'sum' ? 'part' : 'move'} is one of ${S.join(', ')}. Add the counts for the positions it could have come from.`,
          solution: [`Let $a_k$ be the number of ways to reach $${'k'}$. Sorting by the last move gives $a_k = ${S.map(s => `a_{k-${s}}`).join(' + ')}$, with $a_0 = 1$ and $a_k = 0$ for $k < 0$.`,
            `The table for $k = 0, 1, \\dots, ${n}$ is $${seqList(a, 0)}$.`,
            `So the answer is $${a[n]}$.`]
        };
      }
    },
    {
      // Binary strings with no k ones in a row, brute-forced
      id: 'g-binary', level: 2,
      make(r) {
        const k = r.pick([2, 2, 3]);
        const n = k === 2 ? r.int(5, 12) : r.int(5, 11);
        const total = countStrings(n, 2, noRun(k));
        const s = [1];
        for (let i = 1; i <= n; i++) s[i] = i < k ? 2 ** i : (k === 2 ? s[i - 1] + (s[i - 2] ?? 1) : s[i - 1] + (s[i - 2] ?? 1) + (i >= 3 ? s[i - 3] : 1));
        const story = r.pick(['bits', 'coin', 'lights']);
        const block = k === 2 ? 'two' : 'three';
        const prompt = {
          bits: `How many strings of $${n}$ digits, each $0$ or $1$, contain no ${block} $1$s in a row?`,
          coin: `A coin is tossed $${n}$ times and the sequence of heads and tails is written down. How many of the $2^{${n}}$ possible sequences contain no ${block} heads in a row?`,
          lights: `A row of $${n}$ lamps is switched on and off in some pattern. How many patterns have no ${block} neighbouring lamps that are all on?`
        }[story];
        const ends = k === 2 ? '$0$ or $01$' : '$0$, $01$ or $011$';
        return {
          calc: false, prompt,
          answer: {type: 'number', value: total},
          hint: `Split by the end of the string: it ends in ${ends} (writing $1$ for the thing that must not repeat).`,
          solution: [`Write $1$ for ${story === 'coin' ? 'a head' : story === 'lights' ? 'a lamp that is on' : 'a $1$'} and $0$ otherwise. A good string ends in ${ends} after a shorter good string, so $s_m = ${k === 2 ? 's_{m-1} + s_{m-2}' : 's_{m-1} + s_{m-2} + s_{m-3}'}$.`,
            `Starting from $s_0 = 1$, ${k === 2 ? '$s_1 = 2$' : '$s_1 = 2$, $s_2 = 4$'}, the table for $m = 1, \\dots, ${n}$ is $${seqList(s)}$.`,
            `So there are $${total}$ such ${story === 'lights' ? 'patterns' : story === 'coin' ? 'sequences' : 'strings'}.`]
        };
      }
    },
    {
      // Words with no two copies of one letter together, brute-forced
      id: 'g-letters', level: 2,
      make(r) {
        const m = r.int(3, 5), n = r.int(3, 7);
        const total = countStrings(n, m, noDouble0);
        const w = [1, m];
        for (let i = 2; i <= n; i++) w[i] = (m - 1) * (w[i - 1] + w[i - 2]);
        const letters = ['A', 'B', 'C', 'D', 'E'].slice(0, m);
        const story = r.pick(['words', 'flags']);
        const prompt = story === 'words'
          ? `How many ${n}-letter words can be made from the letters ${letters.map(x => `$${x}$`).join(', ')} (repeats allowed) if no two $A$s are next to each other?`
          : `A row of $${n}$ flags is to be made, each flag one of $${m}$ colours, one of which is red. How many rows have no two red flags next to each other?`;
        const one = story === 'words' ? 'the letter $A$' : 'red';
        return {
          calc: false, prompt,
          answer: {type: 'number', value: total},
          hint: `Does the row end in ${one} or not? If it does, what must come just before?`,
          solution: [`Let $w_k$ count good rows of length $k$. If the last one is not ${one} ($${m - 1}$ choices) the rest is any good row of length $k - 1$; if it is ${one}, the one before is not ($${m - 1}$ choices) and the rest is any good row of length $k - 2$.`,
            `So $w_k = ${m - 1}(w_{k-1} + w_{k-2})$, with $w_0 = 1$ and $w_1 = ${m}$. The table for $k = 1, \\dots, ${n}$ is $${seqList(w)}$.`,
            `So the answer is $${total}$.`]
        };
      }
    },
    {
      // Evaluate a recurrence by table (affine first-order, Fibonacci-type, Tower of Hanoi)
      id: 'g-sequence', level: 1,
      make(r) {
        const kind = r.pick(['affine', 'fib', 'hanoi']);
        if (kind === 'hanoi') {
          const n = r.int(4, 11);
          const a = [0];
          for (let i = 1; i <= n; i++) a[i] = 2 * a[i - 1] + 1;
          return {
            calc: false,
            prompt: `The least number of moves $h_n$ needed to solve the Tower of Hanoi with $n$ discs satisfies $h_1 = 1$ and $h_n = 2h_{n-1} + 1$. Find $h_{${n}}$.`,
            answer: {type: 'number', value: a[n]},
            hint: 'Fill in a table. The numbers are each one less than something familiar.',
            solution: [`The table is $${seqList(a)}$.`, `Each entry is one less than a power of $2$: $h_n = 2^n - 1$, which fits the rule because $2(2^{n-1} - 1) + 1 = 2^n - 1$.`, `So $h_{${n}} = 2^{${n}} - 1 = ${a[n]}$.`]
          };
        }
        if (kind === 'fib') {
          const x = r.int(1, 6), y = r.int(1, 9), k = r.int(7, 10);
          const a = [null, x, y];
          for (let i = 3; i <= k; i++) a[i] = a[i - 1] + a[i - 2];
          return {
            calc: false,
            prompt: `A sequence has $a_1 = ${x}$, $a_2 = ${y}$ and $a_n = a_{n-1} + a_{n-2}$ for $n \\ge 3$. Find $a_{${k}}$.`,
            answer: {type: 'number', value: a[k]},
            hint: 'Each term is the sum of the two before it. Keep a careful table.',
            solution: [`Each new term adds the previous two.`, `The table is $${a.slice(1).join(', ')}$.`, `So $a_{${k}} = ${a[k]}$.`]
          };
        }
        const p = r.int(2, 3), q = r.int(1, 5), c = r.int(1, 3), k = r.int(5, p === 2 ? 9 : 7);
        const a = [null, c];
        for (let i = 2; i <= k; i++) a[i] = p * a[i - 1] + q;
        return {
          calc: false,
          prompt: `A sequence has $a_1 = ${c}$ and $a_n = ${p}a_{n-1} + ${q}$ for $n \\ge 2$. Find $a_{${k}}$.`,
          answer: {type: 'number', value: a[k]},
          hint: `Multiply by $${p}$ and add $${q}$, one term at a time.`,
          solution: [`Build the table term by term.`, `$${a.slice(1).join(', ')}$.`, `So $a_{${k}} = ${a[k]}$.`]
        };
      }
    },
    {
      // Tilings: 2 × n dominoes, dominoes and squares, coloured squares and dominoes
      id: 'g-tiling', level: 2,
      make(r) {
        const kind = r.pick(['dom', 'domsq', 'colour']);
        if (kind === 'dom') {
          const n = r.int(4, 12);
          const t = [1, 1];
          for (let i = 2; i <= n; i++) t[i] = t[i - 1] + t[i - 2];
          return {
            calc: false,
            prompt: `In how many ways can a $2 \\times ${n}$ rectangle be tiled with $1 \\times 2$ dominoes?`,
            answer: {type: 'number', value: t[n]},
            hint: 'The first column is a vertical domino, or the first two columns hold two horizontal dominoes.',
            solution: [`A vertical domino first leaves a $2 \\times (n - 1)$ board; a horizontal domino in the top row forces one below it and leaves $2 \\times (n - 2)$. So $t_n = t_{n-1} + t_{n-2}$.`,
              `With $t_0 = t_1 = 1$ the table for $n = 1, \\dots, ${n}$ is $${seqList(t)}$.`, `So there are $${t[n]}$ tilings.`]
          };
        }
        if (kind === 'domsq') {
          const n = r.int(3, 10);
          const t = [1, 1];
          for (let i = 2; i <= n; i++) t[i] = t[i - 1] + 2 * t[i - 2];
          return {
            calc: false,
            prompt: `In how many ways can a $2 \\times ${n}$ rectangle be tiled using $1 \\times 2$ dominoes and $2 \\times 2$ squares?`,
            answer: {type: 'number', value: t[n]},
            hint: 'Three ways to cover the left edge: a vertical domino, two horizontal dominoes, or a square.',
            solution: [`A vertical domino leaves $2 \\times (n - 1)$; two horizontal dominoes or a square each leave $2 \\times (n - 2)$. So $t_n = t_{n-1} + 2t_{n-2}$.`,
              `With $t_0 = t_1 = 1$ the table for $n = 1, \\dots, ${n}$ is $${seqList(t)}$.`, `So there are $${t[n]}$ tilings.`]
          };
        }
        const c = r.int(2, 3), n = r.int(4, c === 2 ? 9 : 7);
        const t = [1, c];
        for (let i = 2; i <= n; i++) t[i] = c * t[i - 1] + t[i - 2];
        const cols = c === 2 ? 'red or blue' : 'red, blue or green';
        return {
          calc: false,
          prompt: `A $1 \\times ${n}$ path is paved with $1 \\times 1$ tiles, each ${cols}, and $1 \\times 2$ slabs, all grey. In how many different ways can the path be paved?`,
          answer: {type: 'number', value: t[n]},
          hint: `The first piece is a tile in one of $${c}$ colours, or a slab.`,
          solution: [`A tile first ($${c}$ colours) leaves $1 \\times (n - 1)$; a slab leaves $1 \\times (n - 2)$. So $t_n = ${c}t_{n-1} + t_{n-2}$.`,
            `With $t_0 = 1$, $t_1 = ${c}$ the table for $n = 1, \\dots, ${n}$ is $${seqList(t)}$.`, `So there are $${t[n]}$ pavings.`]
        };
      }
    },
    {
      // Fair gambler's ruin: probability of reaching the top, or expected number of steps
      id: 'g-ruin', level: 2,
      make(r) {
        const N = r.int(5, 15), k = r.int(1, N - 1);
        const ask = r.pick(['prob', 'prob', 'steps']);
        const story = r.pick(['money', 'frog', 'lift']);
        const set = {
          money: [`Dev starts with $£${k}$. He repeatedly bets $£1$ on the toss of a fair coin, winning or losing $£1$ each time, and stops as soon as he has $£0$ or $£${N}$.`, `he finishes with $£${N}$`, 'bets'],
          frog: [`A frog sits on pad $${k}$ of a row of pads numbered $0$ to $${N}$. Each second it hops to a neighbouring pad, left or right with equal chance, and it stops when it reaches pad $0$ or pad $${N}$.`, `it stops on pad $${N}$`, 'hops'],
          lift: [`A faulty lift in a building with floors $0$ to $${N}$ starts on floor $${k}$. Each minute it moves one floor up or one floor down with equal chance, and it stops for good when it reaches floor $0$ or floor $${N}$.`, `it stops on floor $${N}$`, 'moves']
        }[story];
        if (ask === 'prob') return {
          calc: false,
          prompt: `${set[0]} What is the probability that ${set[1]}?`,
          answer: fans(k, N),
          hint: 'Let $p_j$ be the probability from position $j$. Each $p_j$ is the average of its two neighbours.',
          solution: [`From position $j$ the next step is to $j - 1$ or $j + 1$ with equal chance, so $p_j = \\tfrac{1}{2}(p_{j-1} + p_{j+1})$: the $p_j$ go up in equal steps.`,
            `With $p_0 = 0$ and $p_{${N}} = 1$, each step is $\\tfrac{1}{${N}}$, so $p_j = \\tfrac{j}{${N}}$.`,
            `So the probability is $p_{${k}} = ${fx(k, N)}$.`]
        };
        return {
          calc: false,
          prompt: `${set[0]} What is the expected number of ${set[2]} before it stops?`.replace('before it stops', story === 'money' ? 'he makes' : 'before it stops'),
          answer: {type: 'number', value: k * (N - k)},
          hint: 'Let $e_j$ be the expected number from position $j$. Then $e_j = 1 + \\tfrac{1}{2}(e_{j-1} + e_{j+1})$ with $e = 0$ at both ends. Try $e_j = j(N - j)$.',
          solution: [`Let $e_j$ be the expected number from position $j$: $e_0 = e_{${N}} = 0$ and $e_j = 1 + \\tfrac{1}{2}(e_{j-1} + e_{j+1})$.`,
            `The formula $e_j = j(${N} - j)$ fits both ends, and $\\tfrac{1}{2}\\big((j - 1)(${N + 1} - j) + (j + 1)(${N - 1} - j)\\big) = j(${N} - j) - 1$, so it satisfies the rule too. (The solution is unique.)`,
            `So the answer is $${k} \\times ${N - k} = ${k * (N - k)}$.`]
        };
      }
    },
    {
      // Random walk on a small graph: probability of being at a vertex after n moves, by a state table
      id: 'g-walk', level: 3,
      make(r) {
        const key = r.pick(['triangle', 'square', 'tetra', 'pentagon']);
        const G = WALKS[key];
        const deg = G.adj[0].length;
        let target = 0, n;
        if (key === 'square') { target = r.pick([0, 2]); n = 2 * r.int(1, 4); }
        else if (key === 'pentagon') { target = r.pick([0, 1, 2]); n = r.int(3, 8); }
        else n = r.int(3, key === 'tetra' ? 6 : 9);
        let rows = walkTable(G.adj, n);
        if (rows[n][target] === 0) { n += 1; rows = walkTable(G.adj, n); }
        const cnt = rows[n][target], tot = deg ** n;
        const who = r.pick(['An ant', 'A bug', 'A beetle', 'A spider']);
        const at = G.names[target];
        const show = rows.map(row => `(${row.join(', ')})`).join(', \\ ');
        return {
          calc: false,
          prompt: `${who} walks on ${G.story}, starting at $A$. Every minute it ${G.move}. What is the probability that it is at $${at}$ after exactly $${n}$ minutes?`,
          answer: fans(cnt, tot),
          hint: 'Make a table: for each minute, the number of walks ending at each corner. Each new entry is the sum of the entries at its neighbours in the row above.',
          solution: [`Let the row for minute $k$ list the numbers of $k$-minute walks ending at $${G.names.join(', ')}$. A walk ends at a vertex if, a minute earlier, it was at a neighbour of it, so each new entry is the sum of its neighbours’ entries.`,
            `The rows for minutes $0$ to $${n}$ are $${show}$.`,
            `There are $${deg}^{${n}} = ${tot}$ equally likely walks, and $${cnt}$ of them end at $${at}$, so the probability is $${fx(cnt, tot)}$.`]
        };
      }
    },
    {
      // Expected trials until k successes in a row, success chance 1/m
      id: 'g-run', level: 3,
      make(r) {
        const story = r.pick(['coin', 'die', 'spinner']);
        let m, k, thing, what;
        if (story === 'coin') { m = 2; k = r.int(2, 5); thing = 'A fair coin is tossed'; what = `$${k}$ heads in a row`; }
        else if (story === 'die') { m = 6; k = r.int(2, 3); thing = 'A fair die is rolled'; what = `$${k}$ sixes in a row`; }
        else { m = r.int(3, 8); k = r.int(2, 3); thing = `A spinner with $${m}$ equal sectors, one of them gold, is spun`; what = `gold $${k}$ times in a row`; }
        // State equations e_j = 1 + (1/m) e_{j+1} + (1 − 1/m) e_0, e_k = 0, solved as e_j = e_0 − c_j.
        const c = [0];
        for (let j = 1; j <= k; j++) c[j] = m * (c[j - 1] + 1);   // e_{j} = e_{j−1}·… gives e_0 − e_j = m(e_0 − e_{j−1}) + m
        const E = c[k];
        const pows = Array.from({length: k}, (_, i) => m ** (i + 1));
        return {
          calc: false,
          prompt: `${thing} repeatedly until it shows ${what}. What is the expected number of ${story === 'coin' ? 'tosses' : story === 'die' ? 'rolls' : 'spins'}?`,
          answer: {type: 'number', value: E},
          hint: `Let $e_j$ be the expected number still needed when the last $j$ results were successes. A failure sends you back to $e_0$.`,
          solution: [`With success chance $\\tfrac{1}{${m}}$: $e_j = 1 + \\tfrac{1}{${m}}e_{j+1} + \\tfrac{${m - 1}}{${m}}e_0$ for $j < ${k}$, and $e_{${k}} = 0$.`,
            `Rearranging, $e_0 - e_{j+1} = ${m}(e_0 - e_j) + ${m}$. Starting from $e_0 - e_0 = 0$, the gaps $e_0 - e_j$ are $${c.slice(1).join(', ')}$.`,
            `Since $e_{${k}} = 0$, $e_0 = ${pows.join(' + ')} = ${E}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The big idea',
        layout: 'split',
        figure: {view: [-0.8, 6.6, -0.8, 6.3], equal: true},
        beats: [
          {say: 'Zara climbs a staircase of five steps, taking one or two steps with each stride. In how many ways can she reach the top?',
            do: [{title: 'Recursion: look at the last move'}, {draw: {seg: stairPts(5), id: 'st', color: 'muted'}}]},
          {say: 'Listing gets messy. Instead, ask where she was just before the end.',
            do: [{draw: [{point: [3, 3], id: 's3', color: 'blue', label: '$3$', anchor: 'se'}, {point: [4, 4], id: 's4', color: 'blue', label: '$4$', anchor: 'se'}, {point: [5, 5], id: 's5', color: 'green', label: '$5$', anchor: 'se'}]}]},
          {say: 'Her last stride was a single from step four, or a double from step three. These two cases cover every climb, and never overlap.',
            do: [{draw: [{vector: [[4.1, 4.2], [4.3, 5.15], [4.85, 5.25]], id: 'v1', color: 'yellow'}, {vector: [[3.1, 3.2], [3.4, 4.6], [4.4, 5.7], [4.9, 5.5]], id: 'v2', color: 'pink'}]},
              {math: 'a_5 = a_4 + a_3', id: 'r5'}]},
          {say: 'The same holds for any step n: add the counts for the two steps below. A rule like this, building answers from smaller answers, is a recurrence.',
            do: [{math: 'a_n = a_{n-1} + a_{n-2}', id: 'rn'}, {box: 'rn'}, {text: 'A **recurrence** builds big answers from small ones.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Fill in the table',
        layout: 'board',
        beats: [
          {say: 'Start with the small cases. There is one way to reach step one, and two ways to reach step two: one plus one, or a double.',
            do: [{title: 'Build a table'}, {table: [['$n$', '$1$', '$2$'], ['$a_n$', '$1$', '$2$']], id: 't1'}]},
          {say: 'Now each entry is the sum of the two before it. Three, five, eight, thirteen.',
            do: [{table: [['$n$', '$3$', '$4$', '$5$', '$6$'], ['$a_n$', '$3$', '$5$', '$8$', '$13$']], id: 't2'}]},
          {say: 'Your turn. Carry the table on. How many ways are there to climb eight steps?',
            do: [{try: 'Climb $8$ steps, $1$ or $2$ at a time: how many ways?', seconds: 7}]},
          {say: 'Twenty one for seven steps, then thirty four for eight. These are the Fibonacci numbers.',
            do: [{answer: '$21$, then $a_8 = 34$'}]},
          {say: 'If she may also take three steps at once, the last stride has three cases, so we add the three entries before. These are the tribonacci numbers.',
            do: [{clear: 'board'}, {math: 'a_n = a_{n-1} + a_{n-2} + a_{n-3}', id: 'tr'}, {math: '1, 2, 4, 7, 13, 24, 44, 81', id: 'tv'}]}
        ]
      },
      {
        chapter: 'Tilings',
        layout: 'split',
        figure: {view: [-0.6, 6.6, -1.6, 2.6], equal: true},
        beats: [
          {say: 'How many ways are there to tile a two by n board with dominoes? Look at the left hand edge.',
            do: [{title: 'Tile from the left'}, {draw: boardItems(2, 6).map((it, i) => ({...it, id: `g${i}`}))}]},
          {say: 'Either a vertical domino fills the first column. Then any tiling of the remaining two by n minus one board will do.',
            do: [{draw: {rect: [[0.1, 0.1], 0.8, 1.8], id: 'dv', color: 'pink', fill: true}}, {math: '\\text{vertical: } t_{n-1}', id: 'c1'}]},
          {say: 'Or a domino lies flat in the top row. Then the square under it needs another flat domino, so two columns are used.',
            do: [{fade: 'dv'}, {draw: [{rect: [[0.1, 1.1], 1.8, 0.8], id: 'h1', color: 'yellow', fill: true}, {rect: [[0.1, 0.1], 1.8, 0.8], id: 'h2', color: 'yellow', fill: true}]}, {math: '\\text{two flat: } t_{n-2}', id: 'c2'}]},
          {say: 'So t n equals t n minus one plus t n minus two. Fibonacci again! The two by six board has thirteen tilings.',
            do: [{math: 't_n = t_{n-1} + t_{n-2}: \\ 1, 2, 3, 5, 8, 13', id: 'tt'}, {box: 'tt'}]}
        ]
      },
      {
        chapter: 'States for strings',
        layout: 'board',
        beats: [
          {say: 'Count strings of noughts and ones with no two ones together. Split them by the last digit: a n end in nought, b n end in one.',
            do: [{title: 'Count by how it ends'}, {math: '0100101 \\ \\checkmark \\qquad 0110100 \\ \\times', id: 'eg'}, {math: 'a_n: \\text{ends in } 0, \\quad b_n: \\text{ends in } 1', id: 'ab'}]},
          {say: 'A nought can follow any good string. A one can only follow a string ending in nought.',
            do: [{math: 'a_{n+1} = a_n + b_n, \\quad b_{n+1} = a_n', id: 'rule'}, {box: 'rule'}]},
          {say: 'Run the table from length one, where each count is one.',
            do: [{table: [['$n$', '$1$', '$2$', '$3$', '$4$', '$5$'], ['$a_n$', '$1$', '$2$', '$3$', '$5$', '$8$'], ['$b_n$', '$1$', '$1$', '$2$', '$3$', '$5$']], id: 'tab'}]},
          {say: 'Your turn. How many good strings of length seven are there?',
            do: [{try: 'Strings of length $7$ with no $11$: how many?', seconds: 7}]},
          {say: 'Twenty one plus thirteen: thirty four. The last digit is the state, the only part of the past that matters.',
            do: [{answer: '$a_7 + b_7 = 21 + 13 = 34$'}]}
        ]
      },
      {
        chapter: 'Which pattern first?',
        layout: 'split',
        figure: {view: [-1.2, 7.2, -1.4, 4.2], equal: true},
        beats: [
          {say: 'Amy waits for two heads in a row. Ben waits for a tail then a head. A fair coin is tossed until one of them wins. Who is favoured?',
            do: [{title: 'States in a game'}, {text: 'Amy waits for $HH$, Ben for $TH$.'}, {draw: {point: [0, 1.5], id: 'S', color: 'white', label: '$S$', anchor: 'w'}}]},
          {say: 'Track the state: the last toss. From the start we move to H or to T, each with chance one half.',
            do: [{draw: [{point: [3, 3], id: 'H', color: 'yellow', label: '$H$', anchor: 'n'}, {point: [3, 0], id: 'T', color: 'blue', label: '$T$', anchor: 's'},
              {vector: [[0.3, 1.65], [2.7, 2.85]], id: 'aH', color: 'yellow'}, {vector: [[0.3, 1.35], [2.7, 0.15]], id: 'aT', color: 'blue'}]}]},
          {say: 'From H, another head wins for Amy, but a tail moves us to T.',
            do: [{draw: [{point: [6, 3], id: 'HH', color: 'green', label: '$HH$', anchor: 'n'}, {vector: [[3.3, 3], [5.7, 3]], id: 'aHH', color: 'yellow'}, {vector: [[3, 2.7], [3, 0.3]], id: 'aHT', color: 'blue'}]}]},
          {say: 'From T, a head wins for Ben, and a tail leaves us at T. So once a tail appears, Ben is certain to win.',
            do: [{draw: [{point: [6, 0], id: 'TH', color: 'pink', label: '$TH$', anchor: 's'}, {vector: [[3.3, 0], [5.7, 0]], id: 'aTH', color: 'yellow'}]}, {highlight: 'T'}]},
          {say: 'Amy wins only if the first two tosses are both heads, which is one quarter. Ben wins three quarters of the time.',
            do: [{math: 'P(\\text{Amy}) = \\tfrac{1}{4}, \\quad P(\\text{Ben}) = \\tfrac{3}{4}', id: 'pp'}, {box: 'pp'}]}
        ]
      },
      {
        chapter: 'Expected waiting times',
        layout: 'board',
        beats: [
          {say: 'How many tosses, on average, until two heads in a row? Let e nought be the expected number from the start, and e one after a head.',
            do: [{title: 'Waiting for HH'}, {math: 'e_0: \\text{start}, \\quad e_1: \\text{last toss } H', id: 'def'}]},
          {say: 'Look one toss ahead. Every toss costs one. From the start, a head moves us to state one, and a tail leaves us where we were.',
            do: [{math: 'e_0 = 1 + \\tfrac{1}{2}e_1 + \\tfrac{1}{2}e_0', id: 'q0'}]},
          {say: 'From state one, a head finishes the game, and a tail sends us all the way back to the start.',
            do: [{math: 'e_1 = 1 + \\tfrac{1}{2} \\cdot 0 + \\tfrac{1}{2}e_0', id: 'q1'}]},
          {say: 'The first equation gives e nought equals two plus e one. Substitute, and e nought is six. Not four!',
            do: [{math: 'e_0 = 2 + e_1 = 3 + \\tfrac{1}{2}e_0 \\Rightarrow e_0 = 6', id: 'sol'}, {box: 'sol'}]},
          {say: 'Your turn. How long, on average, until a head followed by a tail?',
            do: [{try: 'Expected tosses until $HT$?', seconds: 7}]},
          {say: 'Four. Once you have a head you never lose it. Two tosses for the head, then two for the tail.',
            do: [{answer: '$2 + 2 = 4$ tosses'}]}
        ]
      },
      {
        chapter: 'Random walks',
        layout: 'split',
        figure: {view: [-0.8, 5.8, -1.3, 2.2]},
        beats: [
          {say: 'A frog sits on pad two of pads nought to five. It hops left or right at random, and stops at either end. What is the chance it stops on pad five?',
            do: [{title: 'The gambler’s ruin'}, {draw: [{seg: [[0, 0], [5, 0]], id: 'ln', color: 'muted'},
              ...[0, 1, 2, 3, 4, 5].map(k => ({point: [k, 0], id: `pd${k}`, color: k === 0 ? 'pink' : k === 5 ? 'green' : 'white', label: `$${k}$`, anchor: 's'})),
              {point: [2, 0.4], id: 'frog', color: 'yellow'}]}]},
          {say: 'Let p k be the chance of reaching pad five from pad k. One hop later the frog is on a neighbour, so p k is the average of its two neighbours.',
            do: [{math: 'p_k = \\tfrac{1}{2}(p_{k-1} + p_{k+1})', id: 'avg'}]},
          {say: 'So the values climb in equal steps, from nought at pad nought to one at pad five. Each step is one fifth.',
            do: [{draw: [0, 1, 2, 3, 4, 5].map(k => ({label: [k, 1.25], text: k === 0 ? '$0$' : k === 5 ? '$1$' : `$\\tfrac{${k}}{5}$`, id: `pl${k}`, color: 'yellow'}))},
              {math: 'p_k = \\tfrac{k}{5}', id: 'pk'}]},
          {say: 'From pad two it is two fifths. In general the chance is k over N, and the expected number of hops is k times N minus k.',
            do: [{highlight: 'pl2'}, {math: 'p_2 = \\tfrac{2}{5}, \\quad E = k(N - k)', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Three traps. First, check your starting values. Two steps can be climbed in two ways, not one. A shifted start gives a wrong answer from a right rule.',
            do: [{title: 'Watch out'}, {math: 'a_1 = 1, \\ a_2 = 2', id: 'w1', note: 'list the small cases'}]},
          {say: 'Second, patterns that are equally likely in two tosses are not equally likely to come first. Overlaps decide the race.',
            do: [{math: 'P(TH \\text{ first}) = \\tfrac{3}{4}', id: 'w2'}]},
          {say: 'Third, one over the probability only works for fresh independent attempts. Two heads in a row takes six tosses on average, not four.',
            do: [{math: 'E(HH) = 6 \\ne 4', id: 'w3'}, {text: 'Overlapping attempts need **states**.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. To count, split by the last move or the first tile, write a recurrence, check the small cases, and fill in a table.',
            do: [{title: 'Recap'}, {list: ['Last move or first tile $\\Rightarrow$ recurrence', 'Check small cases, then fill a table', 'Strings: count by how they end']}]},
          {say: 'For games of chance, name each state, look one step ahead, and solve the equations. That tames processes that could go on for ever.',
            do: [{text: 'States: one unknown each, look one step ahead, solve.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
