// Invariants and monovariants (Vertex Olympiad): the “can we reach this state?” template; parity invariants;
// colouring arguments (the mutilated chessboard, straight trominoes); sum, product and reciprocal invariants
// for blackboard operations; mod 3 and mod 9 invariants (chameleons, digital roots); and monovariants that
// force a process to stop (inversions, pile splitting, Ducci sequences). Typed answers ask for the final
// number, the number of moves, the value of an invariant or the best reachable state; reachability
// questions are mcq. The proof idea sits in every solution.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const C2 = n => n * (n - 1) / 2;
/** Least number of moves from n heads to 0 heads when every move turns over exactly k of n coins (−1 if impossible). */
function coinMoves(n, k) {
  const d = new Array(n + 1).fill(-1);
  d[n] = 0;
  const q = [n];
  while (q.length) {
    const h = q.shift();
    for (let j = 0; j <= Math.min(k, h); j++) {
      if (k - j > n - h) continue;
      const h2 = h - j + (k - j);
      if (d[h2] < 0) { d[h2] = d[h] + 1; q.push(h2); }
    }
  }
  return d[0];
}
/** Chameleons: when two of different colours meet, both turn the third colour. Largest single colour reachable. */
function chameleonMax(a, b, c) {
  const key = s => s.join(',');
  const seen = new Set([key([a, b, c])]);
  const q = [[a, b, c]];
  let best = Math.max(a, b, c);
  while (q.length) {
    const s = q.shift();
    best = Math.max(best, ...s);
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 2, 0]]) {
      if (s[i] > 0 && s[j] > 0) {
        const t = s.slice();
        t[i]--; t[j]--; t[k] += 2;
        const kk = key(t);
        if (!seen.has(kk)) { seen.add(kk); q.push(t); }
      }
    }
  }
  return best;
}
/** A shortest sequence of meetings from (a, b, c) to a state with `target` of one colour: [{pair, times}], end state. */
function chameleonPath(a, b, c, target) {
  const key = s => s.join(',');
  const prev = new Map([[key([a, b, c]), null]]);
  const q = [[a, b, c]];
  let end = null;
  while (q.length && !end) {
    const s = q.shift();
    if (Math.max(...s) >= target) { end = s; break; }
    for (const [i, j, k] of [[0, 1, 2], [0, 2, 1], [1, 2, 0]]) {
      if (s[i] > 0 && s[j] > 0) {
        const t = s.slice();
        t[i]--; t[j]--; t[k] += 2;
        const kk = key(t);
        if (!prev.has(kk)) { prev.set(kk, {from: s, pair: [i, j]}); q.push(t); }
      }
    }
  }
  const steps = [];
  for (let s = end; prev.get(key(s)); s = prev.get(key(s)).from) steps.unshift(prev.get(key(s)).pair.join(''));
  const runs = [];
  for (const p of steps) {
    if (runs.length && runs[runs.length - 1].pair === p) runs[runs.length - 1].times++;
    else runs.push({pair: p, times: 1});
  }
  return {runs, end};
}
/** Number of (B before A) pairs in a string: the moves BA → AB until none is left. */
const inversions = s => { let b = 0, t = 0; for (const ch of s) { if (ch === 'B') b++; else t += b; } return t; };
/** x^k mod m. */
const powMod = (x, k, m) => { let r = 1 % m; x %= m; for (let i = 0; i < k; i++) r = (r * x) % m; return r; };
const mod = (a, m) => ((a % m) + m) % m;
/** A chessboard: dark squares where (i + j) is even, so a1 (bottom left) is dark. */
const darkSquares = (n, skip = []) => {
  const out = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    if ((i + j) % 2 || skip.some(([a, b]) => a === i && b === j)) continue;
    out.push({rect: [[i, j], 1, 1], color: 'blue', fill: true, id: `q${i}${j}`});
  }
  return out;
};

export default {
  id: 'pr-invariants',
  title: 'Invariants & monovariants',
  unit: 'proof',
  tier: 'olympiad',
  requires: ['pr-strategies'],
  contests: ['BMO1', 'BMO2', 'USAMO', 'Tournament of Towns'],
  summary: 'Find a quantity that a move cannot change, or one that always falls, and you can prove a target is unreachable or a process must stop.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'A puzzle says “you may do this move as often as you like: can you reach that position?” Trying moves at random proves nothing, because there are infinitely many sequences. The olympiad answer is to find something the moves cannot change, an **invariant**, or something they always decrease, a **monovariant**. One line of algebra then settles infinitely many cases at once.',
    sections: [
      {
        title: 'The template',
        body: [
          'Every invariant argument has the same shape. (1) Describe the **state** (the numbers on the board, the colours of the coins). (2) Find a quantity $I$ of the state. (3) Check that **every** allowed move leaves $I$ unchanged. (4) Compare $I$ at the start with $I$ at the target. If they differ, the target can **never** be reached.',
          'The invariant also tells you what the end must be. Numbers $1, 2, \\dots, 10$ are on a board, and a move replaces $a$ and $b$ by $a + b - 1$. The total drops by exactly $1$ each move, so after the $9$ moves the last number is $55 - 9 = 46$, whatever order you choose.',
          'An invariant can only prove **impossibility**. If start and target agree, that is not a proof that the target can be reached; for that you need to show a sequence of moves.'
        ],
        tip: 'Good first guesses for an invariant: the sum, the product, the parity of something, a remainder mod $3$ or $9$, a count of colours.'
      },
      {
        title: 'Parity and remainders',
        body: [
          'Replacing $a$ and $b$ by $|a - b|$ changes the sum by $(a + b) - |a - b| = 2\\min(a, b)$, an even number. So the **parity** of the sum never changes. From $1, 2, \\dots, 2025$ (sum $2\\,051\\,325$, odd) the last number is odd.',
          'Remainders work the same way. The digit sum of a number leaves the same remainder mod $9$ as the number itself, so repeatedly replacing a number by its digit sum preserves it mod $9$ and ends at the **digital root**.',
          '**Chameleons.** If two chameleons of different colours meet and both turn the third colour, the counts $(R, G, B)$ change by $(-1, -1, +2)$ in some order. Every difference $R - G$, $G - B$, $B - R$ changes by $0$ or $\\pm 3$, so each difference is invariant mod $3$.'
        ],
        formula: 'n \\equiv \\text{digit sum of } n \\pmod 9'
      },
      {
        title: 'Colouring',
        body: [
          'A colouring is an invariant in disguise. Every domino on a chessboard covers one dark and one light square, so any region covered by dominoes has **equal** numbers of dark and light squares.',
          'Remove two opposite corners from an $8 \\times 8$ board. They have the same colour, so $30$ squares of one colour remain and $32$ of the other: no tiling by $31$ dominoes exists, though the area is right.',
          'For longer tiles, colour with more colours. Colour square $(i, j)$ by $i + j \\pmod 3$: a straight $1 \\times 3$ tromino always covers one square of each colour.'
        ]
      },
      {
        title: 'Sum, product and reciprocal invariants',
        body: [
          'For an operation $a, b \\to f(a, b)$ on a blackboard, look for a function $g$ with $g(f(a, b)) = g(a) \\cdot g(b)$ or $g(a) + g(b)$. Then the product (or sum) of $g$ over the board is invariant.',
          '$a + b + ab = (1 + a)(1 + b) - 1$, so the product of all the $(1 + x)$ is invariant. Starting from $1, 2, \\dots, n$ the last number is $(n + 1)! - 1$.',
          '$\\dfrac{ab}{a + b}$ has reciprocal $\\dfrac{1}{a} + \\dfrac{1}{b}$, so the sum of reciprocals is invariant. And $(a, b) \\to (a + b, a - b)$ doubles $a^2 + b^2$, so $a^2 + b^2$ times $2^{-(\\text{moves})}$ is invariant.'
        ],
        formula: 'a + b + ab = (1 + a)(1 + b) - 1'
      },
      {
        title: 'Monovariants: why processes stop',
        body: [
          'A **monovariant** is a quantity that changes in one direction only. If it is a **non-negative integer** that falls by at least $1$ every move, the process must stop: there are only so many whole numbers below the start.',
          'In a row of letters $A$ and $B$, replace any adjacent $BA$ by $AB$. Each move lowers the number of pairs “$B$ before $A$” (the **inversions**) by exactly one, so the process stops after exactly that many moves, whatever order you choose.',
          'Splitting a pile of $n$ stones into two and recording the product of the sizes: the total recorded is always $\\binom{n}{2}$, because each pair of stones is “separated” exactly once and contributes $1$ to exactly one product.'
        ],
        tip: 'A strictly decreasing quantity that is not a whole number can decrease for ever ($1, \\tfrac12, \\tfrac14, \\dots$). Make sure your monovariant takes integer values and is bounded below.'
      }
    ],
    keyFacts: [
      {label: 'Template: invariant at start $\\neq$ invariant at target', tex: '\\Rightarrow \\text{target unreachable}'},
      {label: 'Replacing $a, b$ by $|a - b|$ keeps the parity of the sum', tex: '(a + b) - |a - b| = 2\\min(a, b)'},
      {label: 'Product invariant for $a + b + ab$', tex: '\\prod (1 + x)'},
      {label: 'Digit sums preserve the remainder mod $9$', tex: 'n \\equiv S(n) \\pmod 9'},
      {label: 'A domino covers one dark and one light square', tex: '\\#\\text{dark} = \\#\\text{light}'},
      {label: 'Monovariant: a non-negative integer that strictly falls', tex: '\\text{the process stops}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'The mutilated chessboard',
      level: 1,
      question: 'Two opposite corner squares are cut from an $8 \\times 8$ chessboard. Can the remaining $62$ squares be covered by $31$ dominoes, each covering two adjacent squares?',
      steps: [
        {text: 'Area alone does not decide it: $31 \\times 2 = 62$. Look for an invariant of tilings: the chessboard colouring.'},
        {text: 'Each domino covers two neighbouring squares, and neighbours have opposite colours. So $31$ dominoes cover $31$ dark and $31$ light squares.', tex: '\\#\\text{dark covered} = \\#\\text{light covered}'},
        {text: 'Opposite corners have the same colour (both dark on a standard board), so after removing them $30$ dark and $32$ light squares remain.', tex: '30 \\neq 32'},
        {text: 'The counts differ, so no tiling exists.'}
      ],
      answer: 'No: any domino tiling covers equally many dark and light squares, but $30 \\neq 32$.'
    },
    {
      title: 'A product invariant',
      level: 2,
      question: 'The numbers $1, \\tfrac12, \\tfrac13, \\dots, \\tfrac{1}{100}$ are written on a board. A move erases two numbers $a$ and $b$ and writes $a + b + ab$. After $99$ moves one number is left. What is it?',
      steps: [
        {text: 'The operation looks messy, but adding $1$ makes it factorise. That suggests looking at $1 + x$ for each number $x$.', tex: '1 + (a + b + ab) = (1 + a)(1 + b)'},
        {text: 'So a move replaces the factors $(1 + a)$ and $(1 + b)$ in the product $\\prod (1 + x)$ by their product: the product over the board never changes.'},
        {text: 'At the start the product telescopes.', tex: '\\left(1 + 1\\right)\\left(1 + \\tfrac12\\right)\\cdots\\left(1 + \\tfrac{1}{100}\\right) = \\frac{2}{1} \\cdot \\frac{3}{2} \\cdots \\frac{101}{100} = 101'},
        {text: 'At the end the board holds one number $N$ with $1 + N = 101$.', tex: 'N = 100'}
      ],
      answer: '$100$, whatever order the moves are made in.'
    },
    {
      title: 'Parity on a blackboard',
      level: 2,
      question: 'The numbers $1, 2, \\dots, 2025$ are on a board. A move erases two numbers and writes their positive difference. What is the smallest possible value of the last number?',
      steps: [
        {text: 'Find what a move preserves. The sum changes by $(a + b) - |a - b| = 2\\min(a, b)$, which is even, so the **parity** of the sum is invariant.'},
        {text: 'The starting sum is odd, so the last number is odd and cannot be $0$.', tex: '1 + 2 + \\dots + 2025 = \\frac{2025 \\times 2026}{2} = 2\\,051\\,325'},
        {text: 'An invariant only proves a bound; now show $1$ is reachable. Pair $(2, 3), (4, 5), \\dots, (2024, 2025)$ to make $1012$ ones, plus the original $1$: $1013$ ones.'},
        {text: 'Pair up $1012$ of the ones to get $506$ zeros, leaving one $1$. Then $|0 - 1| = 1$ removes each zero in turn.'}
      ],
      answer: '$1$'
    },
    {
      title: 'Chameleons and mod 3',
      level: 3,
      question: 'An island has $13$ red, $15$ green and $17$ blue chameleons. When two chameleons of different colours meet, both change to the third colour. Can all $45$ chameleons ever be the same colour?',
      steps: [
        {text: 'State: the counts $(R, G, B)$. A meeting changes them by $(-1, -1, +2)$ in some order.'},
        {text: 'Each difference changes by $0$ or $\\pm 3$, for example $R - G$ changes by $0$, $-3$ or $+3$. So every difference is invariant mod $3$.', tex: 'R - G \\equiv 13 - 15 \\equiv 1, \\quad G - B \\equiv 1, \\quad B - R \\equiv 1 \\pmod 3'},
        {text: 'If all were one colour, two of the counts would be $0$, and their difference would be $0 \\pmod 3$. No difference is $0 \\pmod 3$, so this never happens.'}
      ],
      answer: 'No: no two of $13, 15, 17$ are congruent mod $3$, and that never changes.'
    },
    {
      title: 'A monovariant counts the moves',
      level: 2,
      question: 'The word $BBBAAA$ is written down. A move replaces any adjacent pair $BA$ by $AB$. Moves are made until no $BA$ is left. How many moves are made?',
      steps: [
        {text: 'Count the **inversions**: pairs with a $B$ somewhere before an $A$. Each of the $3$ $B$s is before each of the $3$ $A$s.', tex: '3 \\times 3 = 9'},
        {text: 'A move swaps one adjacent $BA$ and changes no other pair’s order, so it lowers the inversion count by exactly $1$.'},
        {text: 'The count is a non-negative integer, so the process stops, and it stops only when no $BA$ is left, which means $0$ inversions ($AAABBB$). So exactly $9$ moves are made, in any order.'}
      ],
      answer: '$9$ moves'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'The invariant has the same value at the start and at the target, so the target can be reached.',
      right: 'Equal invariants only fail to rule the target out. To show it can be reached, give an explicit sequence of moves.',
      why: 'An invariant is a necessary condition, not a sufficient one. Chameleon counts $(3, 0, 0)$ and $(0, 0, 3)$ have every difference $\\equiv 0 \\pmod 3$, yet three red chameleons can never meet one of another colour, so nothing ever changes.'
    },
    {
      wrong: 'Removing two opposite corners leaves $31$ dark and $31$ light squares, so $31$ dominoes fit.',
      right: 'Opposite corners have the **same** colour, leaving $30$ and $32$, so they do not fit.',
      why: 'Walking from one corner to the opposite one takes $14$ steps (an even number), so the colour is the same. Two adjacent corners would have different colours.'
    },
    {
      wrong: 'Checking that one move preserves the quantity, then using it as an invariant.',
      right: 'Check **every** kind of allowed move, including every choice of which numbers or colours are involved.',
      why: 'For chameleons the meetings red–green, red–blue and green–blue all have to keep each difference mod $3$. A quantity that one move breaks is not an invariant.'
    },
    {
      wrong: 'The quantity decreases every move, so the process must stop.',
      right: 'It must also be bounded below and decrease by at least a fixed amount each move, as a non-negative whole number that strictly falls does.',
      why: '$1, \\tfrac12, \\tfrac14, \\tfrac18, \\dots$ decreases for ever. A non-negative integer cannot.'
    },
    {
      wrong: 'Repeated digit sums of $N$ end at $N \\bmod 9$, so a multiple of $9$ ends at $0$.',
      right: 'They end at the digital root: $9$ for a positive multiple of $9$, otherwise $N \\bmod 9$.',
      why: 'The digit sum of a positive number is positive, so the process never reaches $0$. It stops at a single digit from $1$ to $9$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'i1', level: 1, calc: false,
      prompt: 'The numbers $1, 2, 3, \\dots, 10$ are written on a board. A move erases two numbers $a$ and $b$ and writes $a + b - 1$. After $9$ moves one number is left. What is it?',
      answer: {type: 'number', value: 46},
      hint: 'What happens to the sum of the numbers on the board in one move?',
      solution: ['Each move removes $a + b$ and adds $a + b - 1$, so the sum falls by exactly $1$.', 'The sum starts at $55$ and there are $9$ moves.', 'The last number is $55 - 9 = 46$, whatever order the moves are made in.']
    },
    {
      id: 'i2', level: 1, calc: false,
      prompt: 'A $6 \\times 8$ bar of chocolate is to be broken into its $48$ small squares. Each break takes one piece and snaps it along a straight line into two pieces. What is the least number of breaks needed?',
      answer: {type: 'number', value: 47},
      hint: 'How does the number of pieces change with each break?',
      solution: ['Every break turns one piece into two, so the number of pieces goes up by exactly $1$.', 'We start with $1$ piece and need $48$.', 'So exactly $47$ breaks are needed, however you break it: the least (and the most) is $47$.']
    },
    {
      id: 'i3', level: 1, calc: false,
      prompt: 'Nine coins lie heads up. A move turns over exactly two of the coins. Can all nine coins be made to show tails?',
      answer: {type: 'mcq', choices: ['No, the number of heads is always odd', 'Yes, in $5$ moves', 'Yes, in $9$ moves', 'Yes, but only if the same coin may be turned twice'], correct: 0,
        why: {1: 'Five moves turn over $10$ coins in total, but then some coin is turned an even number of times. In any case parity rules it out.',
          2: 'The number of heads changes by $-2$, $0$ or $+2$ each move, so it stays odd and never reaches $0$.',
          3: 'Turning coins twice is allowed and still keeps the number of heads odd.'}},
      hint: 'What can one move do to the number of heads?',
      solution: ['Turning two coins changes the number of heads by $-2$, $0$ or $+2$.', 'So the parity of the number of heads is invariant. It starts at $9$, which is odd.', 'All tails means $0$ heads, which is even, so it is impossible.']
    },
    {
      id: 'i4', level: 1, calc: false,
      prompt: 'Two opposite corner squares are removed from an $8 \\times 8$ chessboard. Can the remaining $62$ squares be covered exactly by $31$ dominoes?',
      figure: {view: [-0.3, 8.3, -0.3, 8.3], equal: true, items: [{rect: [[0, 0], 8, 8], color: 'muted'}, ...darkSquares(8, [[0, 0], [7, 7]]),
        {rect: [[0, 0], 1, 1], color: 'pink'}, {rect: [[7, 7], 1, 1], color: 'pink'}]},
      answer: {type: 'mcq', choices: ['No', 'Yes', 'Yes, but only if the dominoes may overlap the edge', 'It depends which pair of opposite corners is removed'], correct: 0,
        why: {1: 'Each domino covers one dark and one light square, but $30$ dark and $32$ light squares remain.',
          2: 'Overlapping the edge is not covering the board exactly.',
          3: 'Both pairs of opposite corners have matching colours, so the argument is the same.'}},
      hint: 'Colour the board as a chessboard. What does one domino always cover?',
      solution: ['Each domino covers one dark and one light square, so $31$ dominoes cover $31$ of each.', 'Opposite corners share a colour, so the board left has $30$ squares of that colour and $32$ of the other.', 'So no covering exists.']
    },
    {
      id: 'i5', level: 2, calc: false,
      prompt: 'The numbers $1, 2, 3, \\dots, 2024$ are written on a board. A move erases two numbers and writes their positive difference. After $2023$ moves one number is left. What is the smallest value it can have?',
      answer: {type: 'number', value: 0},
      hint: 'Find the invariant parity first, then try to reach the smallest number of that parity.',
      solution: ['A move changes the sum by $2\\min(a, b)$, so the parity of the sum is invariant.', 'The sum is $\\frac{2024 \\times 2025}{2} = 2\\,049\\,300$, which is even, so the last number is even.', 'Zero is reachable: $(1, 2), (3, 4), \\dots, (2023, 2024)$ give $1012$ ones, and pairing these gives $506$ zeros, and zeros combine to $0$.']
    },
    {
      id: 'i6', level: 2, calc: false,
      prompt: 'The whole numbers from $1$ to $2025$ are written one after another to form one enormous number $N = 123456789101112\\ldots 2025$. Then $N$ is replaced by the sum of its digits, and this is repeated until a single digit remains. What is that digit?',
      answer: {type: 'number', value: 9},
      hint: 'Digit sums keep the remainder mod $9$. What is $N$ mod $9$?',
      solution: ['A number and its digit sum leave the same remainder mod $9$, so every number in the process has the remainder of $N$.', 'The digits of $N$ are the digits of $1, 2, \\dots, 2025$, so $N \\equiv 1 + 2 + \\dots + 2025 = 2\\,051\\,325 \\pmod 9$, and $2 + 0 + 5 + 1 + 3 + 2 + 5 = 18$, so $N \\equiv 0$.', 'A positive multiple of $9$ has digit sums that stay positive multiples of $9$, so the single digit is $9$.']
    },
    {
      id: 'i7', level: 2, calc: false,
      prompt: 'The numbers $2, 4, 8, 16, \\dots, 1024$ and one extra $1024$ are written on a board ($11$ numbers in all). A move erases two numbers $a$ and $b$ and writes $\\dfrac{ab}{a + b}$. After $10$ moves one number is left. What is it?',
      answer: {type: 'number', value: 1},
      hint: 'Look at the reciprocals of the numbers.',
      solution: ['$\\dfrac{a + b}{ab} = \\dfrac1a + \\dfrac1b$, so a move keeps the sum of the reciprocals the same.', 'At the start that sum is $\\tfrac12 + \\tfrac14 + \\dots + \\tfrac{1}{1024} + \\tfrac{1}{1024} = 1$.', 'So the last number $x$ has $\\frac1x = 1$, and $x = 1$.']
    },
    {
      id: 'i8', level: 2, calc: false,
      prompt: 'A pile of $15$ stones is split into two piles, and the product of the two pile sizes is written down. Then any pile with at least two stones is split into two, and the product of the two new sizes is written down, and so on, until every pile has one stone. What is the sum of all the numbers written down?',
      answer: {type: 'number', value: 105},
      hint: 'Try it with $3$ or $4$ stones, two different ways. Then think about pairs of stones.',
      solution: ['When a pile of $x + y$ stones splits into $x$ and $y$, exactly $xy$ pairs of stones are separated for the first time.', 'Every pair of stones is separated exactly once by the end.', 'So the total is the number of pairs, $\\binom{15}{2} = 105$, however the splitting is done.']
    },
    {
      id: 'i9', level: 2, calc: false,
      prompt: 'Ten coins lie heads up. A move turns over exactly three of the coins. What is the least number of moves needed to make all ten coins show tails?',
      answer: {type: 'number', value: 4},
      hint: 'Each coin must be turned an odd number of times. What does that say about the total number of turns?',
      solution: ['Each coin must be turned over an odd number of times, so the total number of turns is a sum of ten odd numbers, which is even.', 'With $m$ moves there are $3m$ turns, so $m$ is even, and $3m \\ge 10$ forces $m \\ge 4$.', 'Four moves work: with coins $X, 1, \\dots, 9$, turn $\\{X, 1, 2\\}, \\{X, 3, 4\\}, \\{X, 5, 6\\}, \\{7, 8, 9\\}$. Coin $X$ is turned three times and the others once. So the answer is $4$.']
    },
    {
      id: 'i10', level: 2, calc: false,
      prompt: 'The word $BABBAABA$ is written down. A move replaces any adjacent pair $BA$ by $AB$. Moves are made until no $BA$ is left. How many moves are made?',
      answer: {type: 'number', value: 11},
      hint: 'Count pairs with a $B$ somewhere before an $A$. What does one move do to that count?',
      solution: ['A move lowers the number of “$B$ before $A$” pairs by exactly $1$ and the process ends when there are none.', 'Count, for each $A$, the $B$s before it: the $A$s are in positions $2, 5, 6, 8$ with $1, 3, 3, 4$ $B$s before them.', 'So exactly $1 + 3 + 3 + 4 = 11$ moves are made, in any order.']
    },
    {
      id: 'i11', level: 2, calc: false,
      prompt: 'An island has $13$ red, $15$ green and $17$ blue chameleons. When two chameleons of different colours meet, both change to the third colour. Can all the chameleons ever be the same colour?',
      answer: {type: 'mcq', choices: ['No, never', 'Yes, all blue', 'Yes, all green', 'Yes, all red'], correct: 0,
        why: {1: 'All blue needs $R = G = 0$, so $R - G \\equiv 0 \\pmod 3$; but $R - G \\equiv 1 \\pmod 3$ for ever.',
          2: 'All green needs $R = B = 0$; but $B - R \\equiv 1 \\pmod 3$ for ever.',
          3: 'All red needs $G = B = 0$; but $G - B \\equiv 1 \\pmod 3$ for ever.'}},
      hint: 'Look at the differences between the colour counts, mod $3$.',
      solution: ['A meeting changes the counts by $-1, -1, +2$, so each difference changes by $0$ or $\\pm 3$: the differences mod $3$ are invariant.', 'At the start the differences are $-2, -2, 4$, none of which is a multiple of $3$.', 'One colour for everyone needs two counts of $0$, with difference $0$. So it never happens.']
    },
    {
      id: 'i12', level: 2, calc: false,
      prompt: 'A pair of numbers starts as $(3, 4)$. A move replaces the pair $(a, b)$ by $(a + b, a - b)$. After $10$ moves the pair is $(x, y)$. What is $x^2 + y^2$?',
      answer: {type: 'number', value: 25600},
      hint: 'Compute $(a + b)^2 + (a - b)^2$.',
      solution: ['$(a + b)^2 + (a - b)^2 = 2a^2 + 2b^2$, so each move doubles $a^2 + b^2$.', 'It starts at $3^2 + 4^2 = 25$.', 'After $10$ moves it is $25 \\times 2^{10} = 25 \\times 1024 = 25\\,600$.']
    },
    {
      id: 'i13', level: 2, calc: false,
      prompt: 'The numbers $1, 2, 3, 4, 5, 6$ are written on a board. A move erases two numbers $a$ and $b$ and writes $a + b + ab$. After $5$ moves one number is left. What is it?',
      answer: {type: 'number', value: 5039},
      hint: 'Add $1$ to both sides of $c = a + b + ab$ and factorise.',
      solution: ['$1 + (a + b + ab) = (1 + a)(1 + b)$, so the product of all the numbers $(1 + x)$ never changes.', 'At the start it is $2 \\times 3 \\times 4 \\times 5 \\times 6 \\times 7 = 7! = 5040$.', 'So the last number $N$ has $1 + N = 5040$, and $N = 5039$.']
    },
    {
      id: 'i14', level: 3, calc: false,
      prompt: 'One square is removed from an $8 \\times 8$ board, and the remaining $63$ squares are to be tiled by straight $1 \\times 3$ trominoes. For how many of the $64$ possible removed squares is such a tiling possible?',
      answer: {type: 'number', value: 4},
      hint: 'Give square (row $i$, column $j$), with $i, j$ from $0$ to $7$, the colour $i + j \\bmod 3$, and separately the colour $i - j \\bmod 3$. What does a tromino cover?',
      solution: ['A straight tromino covers one square of each colour $i + j \\pmod 3$, and also one of each colour $i - j \\pmod 3$.', 'On the full board colour $1$ of $i + j$ appears $22$ times and the other two colours $21$ times, so the removed square needs $i + j \\equiv 1$. Likewise colour $0$ of $i - j$ appears $22$ times, so it needs $i \\equiv j \\pmod 3$.', 'Together $2i \\equiv 1$, so $i \\equiv j \\equiv 2 \\pmod 3$: $i, j \\in \\{2, 5\\}$, giving $4$ squares (the third and sixth rows and columns, counted from $1$).', 'Each of these four does allow a tiling (by symmetry it is enough to tile around one of them), so the answer is $4$.']
    },
    {
      id: 'i15', level: 3, calc: false,
      prompt: 'An island has $19$ red, $20$ green and $21$ blue chameleons. When two chameleons of different colours meet, both change to the third colour. What is the largest number of chameleons that can be the same colour at the same time?',
      answer: {type: 'number', value: 59},
      hint: 'First show that all $60$ is impossible using differences mod $3$. Then try to reach $59$.',
      solution: ['Each difference of two counts is invariant mod $3$: here $R - G \\equiv G - B \\equiv 2$ and $B - R \\equiv 2$, never $0$.', 'All $60$ of one colour needs two zero counts with difference $0$, so it is impossible and at most $59$ share a colour.', 'Reach $59$: let a red meet a green $19$ times. Each meeting gives $(R, G, B) \\to (R - 1, G - 1, B + 2)$, ending at $(0, 1, 59)$. So the answer is $59$.']
    },
    {
      id: 'i16', level: 3, calc: false,
      prompt: 'Four numbers $1, 3, 8, 20$ are written around a circle. A step replaces every number at once by the positive difference between it and the next number clockwise (the last is compared with the first). How many steps are needed until all four numbers are $0$?',
      answer: {type: 'number', value: 6},
      hint: 'Just carry out the steps carefully. Why must the process stop? Look at the largest number.',
      solution: ['Step by step: $(2, 5, 12, 19)$, then $(3, 7, 7, 17)$, then $(4, 0, 10, 14)$, then $(4, 10, 4, 10)$, then $(6, 6, 6, 6)$, then $(0, 0, 0, 0)$.', 'So $6$ steps are needed.', 'Why it must end: the largest number never increases, and for four numbers one can show that after $4$ steps all numbers are even, so dividing by $2$ the largest number really falls. A non-negative integer cannot fall for ever.']
    },
    {
      id: 'i17', level: 3, calc: false,
      prompt: 'Three numbers start as $(3, 4, 12)$. A move chooses two of them, $a$ and $b$, and replaces them by $\\tfrac35 a - \\tfrac45 b$ and $\\tfrac45 a + \\tfrac35 b$. Can the numbers ever become $(2, 8, 10)$, in some order?',
      answer: {type: 'mcq', choices: ['No: the sum of the squares is always $169$, but $2^2 + 8^2 + 10^2 = 168$', 'Yes: the sum of the numbers is not invariant, so anything can be reached', 'Yes: $2 + 8 + 10 = 3 + 4 + 12 + 1$, which is close enough', 'No: the numbers must always stay whole numbers'], correct: 0,
        why: {1: 'A quantity that is not invariant does not show anything can be reached. The sum of squares is invariant, and it differs.',
          2: 'Being close is not enough: an invariant must match exactly.',
          3: 'The numbers do not stay whole: one move on $(3, 4)$ gives $-\\tfrac{7}{5}$ and $\\tfrac{24}{5}$.'}},
      hint: 'Compute $\\left(\\tfrac35 a - \\tfrac45 b\\right)^2 + \\left(\\tfrac45 a + \\tfrac35 b\\right)^2$.',
      solution: ['The move is a rotation: $\\left(\\tfrac35 a - \\tfrac45 b\\right)^2 + \\left(\\tfrac45 a + \\tfrac35 b\\right)^2 = a^2 + b^2$ because the cross terms cancel and $\\tfrac{9}{25} + \\tfrac{16}{25} = 1$.', 'So $a^2 + b^2 + c^2$ is invariant, equal to $9 + 16 + 144 = 169$.', 'The target has $4 + 64 + 100 = 168 \\neq 169$, so it can never be reached.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Blackboard: replace a, b by a + b ± k
      id: 'g-sum-shift', level: 1,
      make(r) {
        const n = r.int(6, 30), k = r.int(1, 6), sign = r.pick([-1, 1]);
        const S = n * (n + 1) / 2, ans = S + sign * k * (n - 1);
        const op = sign < 0 ? `a + b - ${k}` : `a + b + ${k}`;
        return {
          calc: false,
          prompt: `The numbers $1, 2, 3, \\dots, ${n}$ are written on a board. A move erases two numbers $a$ and $b$ and writes $${op}$. After $${n - 1}$ moves one number is left. What is it?`,
          answer: {type: 'number', value: ans},
          hint: 'Follow the sum of all the numbers on the board.',
          solution: [`Each move changes the sum by exactly $${sign < 0 ? '-' : '+'}${k}$, whichever two numbers are chosen.`,
            `The sum starts at $\\frac{${n} \\times ${n + 1}}{2} = ${S}$ and there are $${n - 1}$ moves.`,
            `So the last number is $${S} ${sign < 0 ? '-' : '+'} ${k} \\times ${n - 1} = ${ans}$.`]
        };
      }
    },
    {
      // Counting moves: chocolate bars, knockout tournaments, jigsaws
      id: 'g-pieces', level: 1,
      make(r) {
        const kind = r.pick(['bar', 'cup', 'jigsaw']);
        if (kind === 'bar') {
          const a = r.int(3, 12), b = r.int(3, 15);
          return {
            calc: false,
            prompt: `A $${a} \\times ${b}$ bar of chocolate is to be broken into its $${a * b}$ small squares. Each break snaps one piece along a straight line into two pieces (pieces may not be stacked). How many breaks are needed?`,
            answer: {type: 'number', value: a * b - 1},
            hint: 'What does each break do to the number of pieces?',
            solution: ['Each break increases the number of pieces by exactly $1$.', `From $1$ piece to $${a * b}$ pieces takes exactly $${a * b - 1}$ breaks, in any order.`]
          };
        }
        if (kind === 'cup') {
          const N = r.int(10, 200);
          return {
            calc: false,
            prompt: `A knockout tennis tournament has $${N}$ players. In each match one player is knocked out, and some players may be given byes in early rounds. How many matches are played to find the champion?`,
            answer: {type: 'number', value: N - 1},
            hint: 'Count the players who are knocked out, not the rounds.',
            solution: ['Each match knocks out exactly one player, and every player except the champion is knocked out once.', `So there are $${N} - 1 = ${N - 1}$ matches, however the byes are arranged.`]
          };
        }
        const N = r.int(20, 500);
        return {
          calc: false,
          prompt: `A jigsaw has $${N}$ pieces. A move joins two clumps (a clump is a single piece or several pieces already joined). How many moves are needed to finish the jigsaw?`,
          answer: {type: 'number', value: N - 1},
          hint: 'How does each move change the number of clumps?',
          solution: ['Each move turns two clumps into one, so the number of clumps falls by exactly $1$.', `From $${N}$ clumps to $1$ takes $${N - 1}$ moves.`]
        };
      }
    },
    {
      // Parity of the sum with |a − b| (or a choice of a + b or |a − b|)
      id: 'g-abs-parity', level: 2,
      make(r) {
        const n = r.int(8, 80);
        const S = n * (n + 1) / 2, ans = S % 2;
        const choice = r.chance(0.4);
        const rule = choice ? 'either their sum or their positive difference (the player may choose)' : 'their positive difference';
        return {
          calc: false,
          prompt: `The numbers $1, 2, 3, \\dots, ${n}$ are written on a board. A move erases two numbers and writes ${rule}. After $${n - 1}$ moves one number is left. What is the smallest value it can have?`,
          answer: {type: 'number', value: ans},
          hint: 'Which property of the sum of the numbers can a move never change?',
          solution: [`$a + b$ and $|a - b|$ differ from $a + b$ by $0$ or $2\\min(a, b)$, so the parity of the sum is invariant.`,
            `The sum is $\\frac{${n} \\times ${n + 1}}{2} = ${S}$, which is ${ans ? 'odd' : 'even'}, so the last number is ${ans ? 'odd and at least $1$' : 'even'}.`,
            `${ans ? 'It can be $1$' : 'It can be $0$'}: take differences of ${n % 2 ? '$(2, 3), (4, 5), \\dots$, keeping the original $1$' : '$(1, 2), (3, 4), \\dots$'}, which leaves $${n % 2 ? (n + 1) / 2 : n / 2}$ ones. Pairing ones gives zeros${ans ? ', with one $1$ left over, and $|1 - 0| = 1$ absorbs each zero' : ', and $|0 - 0| = 0$ finishes'}.`]
        };
      }
    },
    {
      // Digital roots via mod 9: concatenations and powers
      id: 'g-digital-root', level: 2,
      make(r) {
        const dr = v => (v === 0 ? 9 : v);
        if (r.chance(0.5)) {
          const n = r.int(20, 3000);
          const S = n * (n + 1) / 2, ans = dr(S % 9);
          return {
            calc: false,
            prompt: `The whole numbers from $1$ to $${n}$ are written one after another to form one long number $N$. Then $N$ is replaced by the sum of its digits, and this is repeated until a single digit remains. What is that digit?`,
            answer: {type: 'number', value: ans},
            hint: 'A number and its digit sum leave the same remainder mod $9$.',
            solution: ['Every number in the process leaves the same remainder mod $9$ as $N$.',
              `The digits of $N$ are those of $1, \\dots, ${n}$, so $N \\equiv 1 + 2 + \\dots + ${n} = ${tex.num(S)} \\equiv ${S % 9} \\pmod 9$.`,
              `The single digit is the one from $1$ to $9$ with that remainder: $${ans}$.`]
          };
        }
        const b = r.pick([2, 4, 5, 7, 8]), k = r.int(10, 200);
        const m = powMod(b, k, 9), ans = dr(m);
        const cyc = [];
        for (let e = 1, v = b % 9; e <= 6; e++, v = (v * b) % 9) { cyc.push(v); if (v === 1) break; }
        const L = cyc.length;
        return {
          calc: false,
          prompt: `The number $${b}^{${k}}$ is written out in full. It is replaced by the sum of its digits, and this is repeated until a single digit remains. What is that digit?`,
          answer: {type: 'number', value: ans},
          hint: `Work mod $9$. The powers of $${b}$ mod $9$ repeat in a short cycle.`,
          solution: ['Digit sums keep the remainder mod $9$, so the answer is the digit from $1$ to $9$ congruent to the number mod $9$.',
            `Powers of $${b}$ mod $9$ run $${cyc.join(', ')}$ and then repeat, a cycle of length $${L}$.`,
            `$${k} = ${L} \\times ${Math.floor(k / L)} + ${k % L}$, so $${b}^{${k}} \\equiv ${m} \\pmod 9$, and the digit is $${ans}$.`]
        };
      }
    },
    {
      // Monovariant: inversions in a word, BA → AB
      id: 'g-inversions', level: 2,
      make(r) {
        let w;
        do { w = Array.from({length: r.int(6, 12)}, () => r.pick(['A', 'B'])).join(''); } while (inversions(w) < 3);
        const inv = inversions(w);
        const pos = [], cnt = [];
        let b = 0;
        [...w].forEach((ch, i) => { if (ch === 'B') b++; else if (b) { pos.push(i + 1); cnt.push(b); } });
        const story = r.pick(['word', 'coins']);
        const shown = story === 'coins' ? w.replace(/A/g, 'H').replace(/B/g, 'T') : w;
        const [x, y] = story === 'coins' ? ['T', 'H'] : ['B', 'A'];
        return {
          calc: false,
          prompt: story === 'coins'
            ? `Coins in a row show $${shown}$ ($H$ for heads, $T$ for tails). A move picks two neighbouring coins showing $TH$ (in that order) and swaps their positions to make $HT$. Moves are made until this is impossible. How many moves are made?`
            : `The word $${shown}$ is written down. A move replaces any adjacent pair $BA$ by $AB$. Moves are made until no $BA$ is left. How many moves are made?`,
          answer: {type: 'number', value: inv},
          hint: `Count the pairs with a $${x}$ somewhere before an $${y}$. What does one move do to that count?`,
          solution: [`A move swaps one adjacent $${x}${y}$ and no other pair changes order, so the number of “$${x}$ before $${y}$” pairs falls by exactly $1$.`,
            `It ends only when that number is $0$. Count, for each $${y}$, the $${x}$s before it: positions $${pos.join(', ')}$ have $${cnt.join(', ')}$.`,
            `So exactly $${cnt.join(' + ')} = ${inv}$ moves are made, in any order.`]
        };
      }
    },
    {
      // Product invariants: a + b + ab and ab − a − b + 2
      id: 'g-product', level: 2,
      make(r) {
        const kind = r.pick(['ints', 'fracs', 'shifted']);
        if (kind === 'fracs') {
          const n = r.int(5, 2025);
          return {
            calc: false,
            prompt: `The numbers $1, \\tfrac12, \\tfrac13, \\dots, \\tfrac{1}{${n}}$ are written on a board. A move erases two numbers $a$ and $b$ and writes $a + b + ab$. After $${n - 1}$ moves one number is left. What is it?`,
            answer: {type: 'number', value: n},
            hint: 'Add $1$ to $a + b + ab$ and factorise.',
            solution: ['$1 + (a + b + ab) = (1 + a)(1 + b)$, so the product of $(1 + x)$ over the board is invariant.',
              `At the start it is $\\frac21 \\cdot \\frac32 \\cdots \\frac{${n + 1}}{${n}} = ${n + 1}$, which telescopes.`, `So the last number $N$ has $1 + N = ${n + 1}$: $N = ${n}$.`]
          };
        }
        const n = r.int(3, 7);
        if (kind === 'ints') {
          const P = fact(n + 1);
          return {
            calc: false,
            prompt: `The numbers $1, 2, \\dots, ${n}$ are written on a board. A move erases two numbers $a$ and $b$ and writes $a + b + ab$. After $${n - 1}$ moves one number is left. What is it?`,
            answer: {type: 'number', value: P - 1},
            hint: 'Add $1$ to $a + b + ab$ and factorise.',
            solution: ['$1 + (a + b + ab) = (1 + a)(1 + b)$, so the product of $(1 + x)$ over the board is invariant.',
              `At the start it is $2 \\times 3 \\times \\dots \\times ${n + 1} = ${n + 1}! = ${tex.num(P)}$.`, `So the last number is $${tex.num(P)} - 1 = ${tex.num(P - 1)}$.`]
          };
        }
        const P = fact(n);
        return {
          calc: false,
          prompt: `The numbers $2, 3, \\dots, ${n + 1}$ are written on a board. A move erases two numbers $a$ and $b$ and writes $ab - a - b + 2$. After $${n - 1}$ moves one number is left. What is it?`,
          answer: {type: 'number', value: P + 1},
          hint: 'Subtract $1$ from $ab - a - b + 2$ and factorise.',
          solution: ['$(ab - a - b + 2) - 1 = (a - 1)(b - 1)$, so the product of $(x - 1)$ over the board is invariant.',
            `At the start it is $1 \\times 2 \\times \\dots \\times ${n} = ${n}! = ${tex.num(P)}$.`, `So the last number is $${tex.num(P)} + 1 = ${tex.num(P + 1)}$.`]
        };
      }
    },
    {
      // Splitting piles: total of the recorded products is C(n, 2)
      id: 'g-split', level: 2,
      make(r) {
        const n = r.int(8, 80);
        const thing = r.pick(['stones', 'counters', 'cards', 'sweets']);
        const kind = r.pick(['product', 'product', 'sum']);
        if (kind === 'sum') return {
          calc: false,
          prompt: `A pile of $${n}$ ${thing} is split into two piles; then any pile with at least two ${thing} is split into two, and so on, until every pile has one. Each time, the number of piles is written down after the split. What is the sum of all the numbers written down?`,
          answer: {type: 'number', value: n * (n + 1) / 2 - 1},
          hint: 'Each split increases the number of piles by exactly one. What numbers get written?',
          solution: [`Each split adds exactly one pile, so after the splits there are $2, 3, \\dots, ${n}$ piles: $${n - 1}$ splits.`,
            `The numbers written are $2, 3, \\dots, ${n}$, whose sum is $\\frac{${n} \\times ${n + 1}}{2} - 1 = ${n * (n + 1) / 2 - 1}$.`]
        };
        return {
          calc: false,
          prompt: `A pile of $${n}$ ${thing} is split into two piles, and the product of the two pile sizes is written down. Then any pile with at least two ${thing} is split into two, and the product of the two new sizes is written down, and so on, until every pile has one. What is the sum of all the numbers written down?`,
          answer: {type: 'number', value: C2(n)},
          hint: 'Splitting $x + y$ into $x$ and $y$ separates $xy$ pairs. How often is each pair separated?',
          solution: [`Splitting a pile into $x$ and $y$ separates exactly $xy$ pairs of ${thing} that were together before.`,
            'Every pair is separated exactly once by the end, and no pair twice.',
            `So the total is $\\binom{${n}}{2} = ${C2(n)}$, however the splits are made.`]
        };
      }
    },
    {
      // Coins: n heads, each move turns exactly k coins; least moves to all tails (parity and a bound)
      id: 'g-coins', level: 3,
      make(r) {
        let n, k, m;
        do { n = r.int(5, 16); k = r.int(2, n - 1); m = coinMoves(n, k); } while (m < 2);
        // Why each smaller number of moves fails: too few turns, wrong parity, or more turns than n odd counts ≤ m allow
        const why = [];
        for (let j = 1; j < m; j++) {
          const M = j % 2 ? j : j - 1;
          why.push(k * j < n ? `$m = ${j}$ gives only $${k * j} < ${n}$ turns`
            : (k * j - n) % 2 ? `$m = ${j}$ gives $${k * j}$ turns, of the wrong parity`
              : `$m = ${j}$ gives $${k * j}$ turns but each item takes at most $${M}$, so at most $${n * M}$`);
        }
        const [noun, state, goal] = r.pick([['coins', 'lie heads up', 'show tails'], ['cups', 'stand upright', 'stand upside down'], ['cards', 'lie face up', 'lie face down']]);
        return {
          calc: false,
          prompt: `There are $${n}$ ${noun} that ${state} in a row. A move turns over exactly $${k}$ of them. What is the least number of moves needed to make all $${n}$ ${noun} ${goal}?`,
          answer: {type: 'number', value: m},
          hint: 'If item $i$ is turned $t_i$ times, each $t_i$ is odd and at most the number of moves. Add them up.',
          solution: [`With $m$ moves, let item $i$ be turned $t_i$ times. Each $t_i$ is odd (it must end the other way up) and at most $m$, and $t_1 + \\dots + t_{${n}} = ${k}m$.`,
            `So $${k}m \\ge ${n}$, $${k}m$ has the same parity as $${n}$, and $${k}m$ is at most $${n}$ times the largest odd number $\\le m$. ${why.length ? why.join('; ') + '.' : ''}`,
            `For $m = ${m}$ suitable odd $t_i$ exist, and they can be scheduled by turning, in each move, the $${k}$ items that still owe the most turns. So the answer is $${m}$.`]
        };
      }
    },
    {
      // Chameleons: largest colour class reachable (mod 3 bound, BFS for the exact value)
      id: 'g-chameleons', level: 3,
      make(r) {
        let a, b, c;
        do { a = r.int(2, 16); b = r.int(2, 16); c = r.int(2, 16); } while (a === b || b === c || a === c);
        const T = a + b + c, best = chameleonMax(a, b, c);
        const diffs = [mod(a - b, 3), mod(b - c, 3), mod(c - a, 3)];
        const zero = diffs.includes(0);
        const NAMES = ['red', 'green', 'blue'];
        const {runs, end} = chameleonPath(a, b, c, best);
        const plan = runs.map(({pair, times}) => `$${times}$ ${NAMES[+pair[0]]}–${NAMES[+pair[1]]} meeting${times > 1 ? 's' : ''}`);
        const planText = plan.length > 1 ? `${plan.slice(0, -1).join(', ')}, then ${plan[plan.length - 1]}` : plan[0];
        return {
          calc: false,
          prompt: `An island has $${a}$ red, $${b}$ green and $${c}$ blue chameleons. When two chameleons of different colours meet, both change to the third colour. What is the largest number of chameleons that can be the same colour at the same time?`,
          answer: {type: 'number', value: best},
          hint: 'A meeting changes the counts by $(-1, -1, +2)$. What happens to the differences mod $3$?',
          solution: [`Each difference of two counts changes by $0$ or $\\pm 3$, so it is invariant mod $3$. Here $R - G \\equiv ${diffs[0]}$, $G - B \\equiv ${diffs[1]}$, $B - R \\equiv ${diffs[2]} \\pmod 3$.`,
            zero
              ? `Some difference is $0 \\pmod 3$, so the invariant does not rule out all $${T}$ chameleons sharing a colour; we must show it happens.`
              : `No difference is $0 \\pmod 3$, so two counts can never both be $0$: at most $${T - 1}$ chameleons share a colour.`,
            `It is reached by ${planText}, which gives $(R, G, B) = (${end.join(', ')})$. So the answer is $${best}$.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Can we get there?',
        layout: 'board',
        beats: [
          {say: 'A puzzle gives you a move, and asks: can you ever reach a certain position? Trying moves at random can never prove that you cannot.',
            do: [{title: 'Invariants'}, {text: 'Can this position **ever** be reached?', tone: 'accent'}]},
          {say: 'The olympiad trick is to find something the moves cannot change. We call it an invariant.',
            do: [{list: ['Describe the state', 'Find a quantity $I$', 'Check every move keeps $I$', 'Compare $I$ at start and target']}]},
          {say: 'If the invariant is different at the start and at the target, the target is impossible. One short argument covers every possible sequence of moves.',
            do: [{math: 'I(\\text{start}) \\neq I(\\text{target}) \\Rightarrow \\text{impossible}', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'Parity on a blackboard',
        layout: 'board',
        beats: [
          {say: 'The numbers one to ten are on a board. A move rubs out two numbers and writes their positive difference. At the end one number is left. Could it be zero?',
            do: [{title: 'Parity'}, {math: '1, 2, 3, \\dots, 10', id: 'a'}, {math: 'a, b \\;\\to\\; |a - b|', id: 'b'}]},
          {say: 'Watch the sum. A move takes away a plus b, and puts back a minus b. The sum drops by twice the smaller number. That is always even.',
            do: [{math: '(a + b) - |a - b| = 2\\min(a, b)', id: 'c'}]},
          {say: 'So the parity of the sum never changes. It starts at fifty five, which is odd. The last number must be odd.',
            do: [{math: '1 + 2 + \\dots + 10 = 55 \\text{ (odd)}', id: 'd'}, {text: 'The last number is odd, so never $0$.', tone: 'good'}]},
          {say: 'Your turn. What if the board held one to 2024? Can the last number be zero?',
            do: [{clear: 'board'}, {math: '1, 2, \\dots, 2024', id: 'e'}, {try: 'Is the sum of $1$ to $2024$ odd or even? Can $0$ be reached?', seconds: 7}]},
          {say: 'The sum is even, so zero is not ruled out. And it can be reached: pair neighbours to make ones, then pair the ones to make zeros.',
            do: [{answer: 'The sum $2\\,049\\,300$ is even, and pairing gives $0$'}]}
        ]
      },
      {
        chapter: 'Colouring',
        layout: 'split',
        figure: {view: [-0.3, 8.3, -0.3, 8.3], equal: true},
        beats: [
          {say: 'Cut two opposite corners off a chessboard. Sixty two squares are left. Can thirty one dominoes cover them?',
            do: [{title: 'The mutilated chessboard'}, {draw: [{rect: [[0, 0], 8, 8], id: 'bd', color: 'muted'}, ...darkSquares(8, [[0, 0], [7, 7]]).slice(0, 15)]}]},
          {say: 'Colour it like a chessboard. Every domino covers two neighbouring squares, and neighbours always have opposite colours.',
            do: [{draw: darkSquares(8, [[0, 0], [7, 7]]).slice(15)}, {draw: {rect: [[2, 3], 2, 1], id: 'dom', color: 'yellow', fill: true}}]},
          {say: 'So any set of dominoes covers as many dark squares as light ones. That is our invariant.',
            do: [{math: '\\#\\text{dark covered} = \\#\\text{light covered}', id: 'i'}, {highlight: 'dom'}]},
          {say: 'But the two removed corners are the same colour. That leaves thirty dark squares and thirty two light ones.',
            do: [{draw: [{rect: [[0, 0], 1, 1], id: 'x1', color: 'pink', fill: true}, {rect: [[7, 7], 1, 1], id: 'x2', color: 'pink', fill: true}]}, {math: '30 \\neq 32', id: 'n'}]},
          {say: 'The counts differ, so no tiling exists. The area was right, but the colours were not.',
            do: [{text: 'No tiling by $31$ dominoes.', tone: 'good'}, {box: 'n'}]}
        ]
      },
      {
        chapter: 'Product invariants',
        layout: 'board',
        beats: [
          {say: 'Now the numbers one to six. A move replaces a and b by a plus b plus a b. What is the last number?',
            do: [{title: 'Hunt for a hidden product'}, {math: '1, 2, 3, 4, 5, 6', id: 'a'}, {math: 'a, b \\;\\to\\; a + b + ab', id: 'b'}]},
          {say: 'Add one, and it factorises. One plus the new number is one plus a, times one plus b.',
            do: [{math: '1 + (a + b + ab) = (1 + a)(1 + b)', id: 'c'}, {box: 'c'}]},
          {say: 'So the product of all the one plus x values never changes. At the start it is two times three times four, all the way to seven. That is seven factorial, 5040.',
            do: [{math: '\\prod (1 + x) = 2 \\cdot 3 \\cdot 4 \\cdot 5 \\cdot 6 \\cdot 7 = 5040', id: 'd'}]},
          {say: 'At the end, one plus the last number is 5040. So the last number is 5039, whatever order you choose.',
            do: [{math: 'N = 5040 - 1 = 5039', id: 'e'}, {box: 'e'}]}
        ]
      },
      {
        chapter: 'Mod 3: chameleons',
        layout: 'board',
        beats: [
          {say: 'An island has thirteen red, fifteen green and seventeen blue chameleons. When two of different colours meet, both turn the third colour. Can they all become one colour?',
            do: [{title: 'Remainders as invariants'}, {math: '(R, G, B) = (13, 15, 17)', id: 'a'}]},
          {say: 'A meeting changes the counts by minus one, minus one and plus two. So each difference changes by nought, or by three.',
            do: [{math: '(R, G, B) \\to (R - 1, G - 1, B + 2)', id: 'b'}, {math: 'R - G,\\ G - B,\\ B - R \\text{ change by } 0 \\text{ or } \\pm 3', id: 'c'}]},
          {say: 'So every difference keeps its remainder when divided by three. Here, none of the differences is a multiple of three.',
            do: [{clear: 'board'}, {math: '13 - 15 = -2,\\quad 15 - 17 = -2,\\quad 17 - 13 = 4', id: 'd'}]},
          {say: 'All one colour would need two counts of zero, with a difference of zero. That never happens. The answer is no.',
            do: [{text: 'Two zero counts would need a difference $\\equiv 0 \\pmod 3$: impossible.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Monovariants',
        layout: 'board',
        beats: [
          {say: 'Sometimes a quantity does change, but only in one direction. Then we call it a monovariant, and it can force a process to stop.',
            do: [{title: 'Monovariants'}, {text: 'A whole number that keeps falling must stop.', tone: 'accent'}]},
          {say: 'Write B B B A A A. A move swaps any B A next to each other into A B. Does this go on for ever? And how many moves are made?',
            do: [{math: 'BBBAAA', id: 'w'}, {math: 'BA \\to AB', id: 'm'}]},
          {say: 'Count the pairs with a B somewhere before an A. Each of three Bs is before each of three As. Nine pairs.',
            do: [{math: '\\#(B \\text{ before } A) = 3 \\times 3 = 9', id: 'c'}]},
          {say: 'A move fixes exactly one of these pairs and changes no others. So the count falls by exactly one each time.',
            do: [{replace: 'w', math: 'BBABAA \\quad (8 \\text{ pairs left})'}]},
          {say: 'A whole number cannot fall for ever. The process stops at A A A B B B, after exactly nine moves, in any order.',
            do: [{replace: 'w', math: 'AAABBB \\quad (0 \\text{ pairs left})'}, {math: '9 \\text{ moves}', id: 'n'}, {box: 'n'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Two traps. First, a matching invariant does not prove a target can be reached. It only fails to rule it out. To show it is possible, give the moves.',
            do: [{title: 'Watch out'}, {text: 'Equal invariants: **not** a proof of reachability.', tone: 'warn'}]},
          {say: 'Second, falling is not enough. A monovariant must also be bounded below and fall by at least a fixed amount, like a whole number that never goes negative. One, a half, a quarter, an eighth, keeps falling for ever.',
            do: [{math: '1, \\tfrac12, \\tfrac14, \\tfrac18, \\dots \\text{ never stops}', id: 'b'}]},
          {say: 'And check every kind of move. A quantity that just one move breaks is not an invariant at all.',
            do: [{text: 'Check **every** allowed move.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. To prove a position is unreachable, find an invariant and compare its values. Good candidates are sums, products, parity, remainders and colourings.',
            do: [{title: 'Recap'}, {list: ['Invariant differs: target impossible', 'Try sums, products, parity, mod $3$ or $9$, colourings', 'Monovariant: a whole number that falls, so the process stops']}]},
          {say: 'To prove a process stops, find a whole number that always falls. And it often counts the moves exactly.',
            do: [{text: 'Invariants answer “can we?”; monovariants answer “must it stop, and when?”', tone: 'good'}]}
        ]
      }
    ]
  }
};
