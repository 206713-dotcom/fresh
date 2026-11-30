// Counting principles (Vertex Junior): listing systematically, the multiplication and addition principles,
// casework, complementary counting, counting integers in a range, arrangements with "together / apart"
// restrictions, and lattice paths counted by adding (the Pascal-style table). Binomial coefficients as such
// are left to co-combinations; here every count is built from products, sums and small tables.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const P = (n, k) => (k <= 0 ? 1 : n * P(n - 1, k - 1));
const C = (n, k) => (k < 0 || k > n ? 0 : P(n, k) / fact(k));
const pow = (a, k) => a ** k;
const times = (a, k) => Array.from({length: k}, () => a).join(' \\times ');

/** Number of up/right paths from (0, 0) to (m, n) that avoid the blocked points, by the adding table. */
function pathTable(m, n, blocked = []) {
  const f = Array.from({length: m + 1}, () => Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) for (let j = 0; j <= n; j++) {
    if (blocked.some(([x, y]) => x === i && y === j)) continue;
    f[i][j] = i === 0 && j === 0 ? 1 : (i ? f[i - 1][j] : 0) + (j ? f[i][j - 1] : 0);
  }
  return f;
}

/** A grid of m by n unit squares with corners A (bottom left) and B (top right); optional blocked point. */
function gridItems(m, n, {blocked = null, ids = false} = {}) {
  const items = [];
  for (let i = 0; i <= m; i++) items.push({seg: [[i, 0], [i, n]], color: 'muted', ...(ids ? {id: `v${i}`} : {})});
  for (let j = 0; j <= n; j++) items.push({seg: [[0, j], [m, j]], color: 'muted', ...(ids ? {id: `h${j}`} : {})});
  items.push({point: [0, 0], color: 'green', label: '$A$', anchor: 'sw'});
  items.push({point: [m, n], color: 'green', label: '$B$', anchor: 'ne'});
  if (blocked) items.push({point: blocked, color: 'pink', label: '$X$', anchor: 'se'});
  return items;
}
const gridFigure = (m, n, opts) => ({view: [-0.8, m + 0.8, -0.8, n + 0.8], equal: true, items: gridItems(m, n, opts)});

/** A "slots" picture: k boxes in a row. */
const slots = k => ({
  view: [-0.5, k * 3.6 - 0.1, -0.6, 3.6], equal: true,
  items: Array.from({length: k}, (_, i) => ({rect: [[i * 3.6, 0], 3, 3], color: 'blue'}))
});

// The video's tree: 3 shirts then 2 pairs of trousers.
const ROOT = [0, 3];
const SHIRTS = [[3, 5.2], [3, 3], [3, 0.8]];
const treeShirts = () => SHIRTS.flatMap((p, k) => [
  {seg: [ROOT, p], id: `s${k}`, color: 'white'},
  {label: [p[0] - 0.1, p[1] + 0.35], text: ['red', 'blue', 'white'][k], anchor: 's', color: ['pink', 'blue', 'white'][k]}
]);
const treeTrousers = () => SHIRTS.flatMap((p, k) => [
  {seg: [p, [6, p[1] + 0.55]], id: `t${k}a`, color: 'yellow'}, {seg: [p, [6, p[1] - 0.55]], id: `t${k}b`, color: 'yellow'},
  {label: [6.15, p[1] + 0.55], text: 'jeans', anchor: 'w'}, {label: [6.15, p[1] - 0.55], text: 'shorts', anchor: 'w'}
]);

// Five people in a row (video).
const peopleRow = names => names.map((nm, i) => ({rect: [[i * 3, 0], 2.5, 2.5], id: `p${nm}`, color: i < 2 ? 'blue' : 'green', fill: true, label: `$${nm}$`}));

const STAIR_STORY = [
  (n, big) => `A staircase has $${n}$ steps. Zara climbs it taking $1$${big ? ', $2$ or $3$' : ' or $2$'} steps at a time. In how many different ways can she reach the top?`,
  (n, big) => `A frog wants to travel exactly $${n}$ metres along a straight path. Each jump is $1$${big ? ', $2$ or $3$' : ' or $2$'} metres long. How many different sequences of jumps get it there?`,
  (n, big) => `In how many ways can $${n}$ be written as an ordered sum of ${big ? '$1$s, $2$s and $3$s' : '$1$s and $2$s'}? (For example, $1 + 2$ and $2 + 1$ count as different.)`
];

const PEOPLE = ['Ali', 'Bea', 'Cal', 'Dev', 'Eve', 'Fay', 'Gus', 'Hal'];

export default {
  id: 'co-counting',
  title: 'Counting principles',
  unit: 'combinatorics',
  tier: 'foundation',
  requires: [],
  contests: ['UKMT Junior', 'AMC 8', 'Kangaroo', 'AMC 10'],
  summary: 'Count without listing everything: multiply for stages, add for cases, subtract the complement and build grids of paths by adding.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Counting questions look innocent: how many numbers, how many routes, how many ways to sit. The trap is that listing everything is too slow and easy to get wrong. A handful of principles turn almost every junior counting problem into a short, checkable calculation, and they are the base of everything later in combinatorics and probability.',
    sections: [
      {
        title: 'List systematically, then spot the structure',
        body: [
          'When the numbers are small, a careful list is a perfectly good method, as long as it is **systematic**: fix the biggest or most awkward choice first and run through its values in order. To make $30$p from $2$p and $5$p coins, run through the number of $5$p coins: $0, 2, 4, 6$ (it must be even, since the rest is made of $2$p coins). That gives exactly $4$ ways, and the order of the list proves none is missed.',
          'A list also shows the structure. Once you see that each case has the same number of continuations, you can stop listing and multiply.'
        ],
        tip: 'Write the list in a fixed order (increasing, alphabetical, by the largest part first). An unordered list is how answers get missed or counted twice.'
      },
      {
        title: 'The multiplication and addition principles',
        body: [
          '**Multiplication principle.** If a task is done in stages, with $a$ ways for the first stage and, *whatever happened first*, $b$ ways for the second, the whole task can be done in $a \\times b$ ways. A tree diagram shows why: $a$ branches, each splitting into $b$.',
          '**Addition principle.** If the outcomes split into separate cases that cannot happen together, add the counts of the cases. "And then" multiplies; "either … or" adds.',
          'For example, a three-digit number with every digit odd has $5 \\times 5 \\times 5 = 125$ possibilities, because each of the three places independently takes one of $1, 3, 5, 7, 9$.'
        ],
        formula: '\\text{stages: } a \\times b \\qquad \\text{separate cases: } a + b',
        tip: 'Deal with the most restricted place first. The first digit of a number cannot be $0$, and the last digit of an even number must be even: fix those before the free places.'
      },
      {
        title: 'Casework and the complement',
        body: [
          '**Casework.** When one choice changes how many options the others have, split into cases on that choice. Even three-digit numbers with distinct digits: if the last digit is $0$ there are $9 \\times 8 = 72$; if it is $2, 4, 6$ or $8$ the first digit has only $8$ options (not $0$, not the last digit), giving $4 \\times 8 \\times 8 = 256$. Total $328$.',
          '**Complementary counting.** "At least one" is usually easier backwards: count everything, then subtract the ones with *none*. Four-digit numbers with at least one $7$: there are $9000$ four-digit numbers and $8 \\times 9 \\times 9 \\times 9 = 5832$ with no $7$, so $9000 - 5832 = 3168$ have at least one.',
          '**Counting a range.** The multiples of $d$ from $a$ to $b$ are $d$ times the integers from $\\lceil a/d \\rceil$ to $\\lfloor b/d \\rfloor$. The number of integers from $m$ to $n$ inclusive is $n - m + 1$, not $n - m$ (the fence-post rule).'
        ],
        formula: '\\#(\\text{at least one}) = \\#(\\text{all}) - \\#(\\text{none})'
      },
      {
        title: 'Together and apart',
        body: [
          '**Together:** glue the people who must be adjacent into one block, arrange the block with everyone else, then multiply by the arrangements inside the block. Five people with Ali and Bea together: $4! \\times 2 = 48$, where $n! = n \\times (n-1) \\times \\cdots \\times 1$ counts the orders of $n$ different things.',
          '**Apart:** count all arrangements and subtract the "together" ones: $5! - 48 = 72$. For "no two of these are adjacent" with several people, arrange the others first and drop the restricted people into the gaps.',
          '**Symmetry** often halves the work: in exactly half of all arrangements Ali stands somewhere to the left of Bea, so with $6$ people that is $720 \\div 2 = 360$.'
        ],
        formula: '\\text{together} = (n-1)! \\times 2,\\qquad \\text{apart} = n! - 2\\,(n-1)!'
      },
      {
        title: 'Paths on a grid: add, do not list',
        body: [
          'A route along grid lines that only moves right or up must enter each corner from the corner on its left or the one below it. So the number of routes to a corner is the **sum** of the numbers at those two neighbours. Write $1$ along the bottom and left edges and fill in the grid by adding.',
          'The same idea counts paths that avoid a blocked corner (write $0$ there and keep adding), and it solves staircase problems: the ways to climb $n$ steps taking $1$ or $2$ at a time satisfy $f(n) = f(n-1) + f(n-2)$, since the last move was a $1$ or a $2$.',
          'The numbers that appear in the grid are the entries of Pascal’s triangle, which co-combinations explains with binomial coefficients.'
        ],
        formula: 'N(\\text{corner}) = N(\\text{left}) + N(\\text{below})',
        tip: 'Recursion is "casework on the last move". It works whenever the last step can be split into a few clean cases.'
      }
    ],
    keyFacts: [
      {label: 'Multiplication principle', tex: 'a \\text{ ways, then } b \\text{ ways} \\Rightarrow ab \\text{ ways}'},
      {label: 'Complement', tex: '\\#(\\text{at least one}) = \\#(\\text{all}) - \\#(\\text{none})'},
      {label: 'Integers from m to n', tex: 'n - m + 1'},
      {label: 'Multiples of d up to N', tex: '\\left\\lfloor N/d \\right\\rfloor'},
      {label: 'Two people together in a row of n', tex: '2\\,(n-1)!'},
      {label: 'Grid paths', tex: 'N(\\text{corner}) = N(\\text{left}) + N(\\text{below})'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Restricted place first',
      level: 1,
      question: 'How many three-digit positive integers are even and have all three digits different?',
      steps: [
        {text: 'The last digit decides two things at once: whether the number is even, and whether $0$ is still available for the other places. So split into cases on the last digit.'},
        {text: 'Last digit $0$: the first digit can be any of $1$–$9$ ($9$ ways) and the middle any of the $8$ digits left.', tex: '9 \\times 8 = 72'},
        {text: 'Last digit $2, 4, 6$ or $8$ ($4$ ways): the first digit cannot be $0$ or the last digit, so $8$ ways; the middle can be anything not yet used, including $0$, so $8$ ways.', tex: '4 \\times 8 \\times 8 = 256'},
        {text: 'The two cases cannot overlap (the last digit is either $0$ or not), so add them.', tex: '72 + 256 = 328'}
      ],
      answer: '$328$'
    },
    {
      title: 'At least one: count the complement',
      level: 2,
      question: 'How many integers from $1$ to $100$ contain the digit $3$ at least once?',
      steps: [
        {text: 'Counting "at least one $3$" directly means handling $3$s in the units, in the tens, and in both. The complement, "no $3$ at all", is one clean product.'},
        {text: 'Write $1$ to $99$ as two-digit strings $01$ to $99$. Strings with no $3$: $9$ choices for each digit, $81$ in all, but this includes $00$, which is not in our range.', tex: '9 \\times 9 - 1 = 80'},
        {text: 'The number $100$ has no $3$ either, so $81$ of the $100$ numbers avoid the digit $3$.'},
        {text: 'Subtract from the total.', tex: '100 - 81 = 19'},
        {text: 'Check by listing: $3, 13, 23, \\dots, 93$ is ten numbers, $30$–$39$ is ten more, and $33$ was counted in both, so $10 + 10 - 1 = 19$.'}
      ],
      answer: '$19$'
    },
    {
      title: 'Paths that avoid a corner',
      level: 2,
      question: 'An ant walks along the grid lines of a $4$ by $3$ grid of squares from the bottom-left corner $A$ to the top-right corner $B$, moving only right or up. The corner $X$ two along and one up is blocked. How many routes are there?',
      steps: [
        {text: 'Every route reaches a corner from its left neighbour or from the corner below, so the number of routes to a corner is the sum of those two numbers.'},
        {text: 'Fill the bottom row and the left column with $1$s: there is only one way to go straight along an edge. Write $0$ at $X$, because no route may pass through it.'},
        {text: 'Row $1$ (from the left): $1, 2, 0, 1, 2$. Row $2$: $1, 3, 3, 4, 6$. Row $3$: $1, 4, 7, 11, 17$. Each entry is the one to its left plus the one below.', tex: '1+3 = 4,\\; 4+3 = 7,\\; 7+4 = 11,\\; 11+6 = 17'},
        {text: 'Check another way: without the block there are $35$ routes, and $3 \\times 6 = 18$ of them pass through $X$ ($3$ routes from $A$ to $X$, $6$ from $X$ to $B$).', tex: '35 - 18 = 17'}
      ],
      answer: '$17$ routes'
    },
    {
      title: 'Boys and girls alternate',
      level: 3,
      question: 'Three boys and three girls sit in a row of six chairs so that no two boys sit next to each other and no two girls sit next to each other. How many seatings are possible?',
      steps: [
        {text: 'With three of each and no two of the same kind adjacent, the row must alternate. So first decide the pattern: $BGBGBG$ or $GBGBGB$.', tex: '2 \\text{ patterns}'},
        {text: 'Within a pattern the boys fill their three chairs in $3! = 6$ orders and, independently, the girls fill theirs in $6$ orders.'},
        {text: 'The pattern, the boys’ order and the girls’ order are independent stages, so multiply.', tex: '2 \\times 3! \\times 3! = 2 \\times 6 \\times 6 = 72'}
      ],
      answer: '$72$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Integers from $15$ to $40$ inclusive: $40 - 15 = 25$ of them.',
      right: '$40 - 15 + 1 = 26$.',
      why: 'Subtracting counts the gaps between the numbers, not the numbers themselves (the fence-post error). Check with a tiny case: from $1$ to $3$ there are $3$ integers, not $2$.'
    },
    {
      wrong: 'Three-digit numbers with at least one $7$: put a $7$ in one of $3$ places and fill the other two freely, $3 \\times 10 \\times 10 = 300$.',
      right: '$900 - 8 \\times 9 \\times 9 = 900 - 648 = 252$.',
      why: 'A number such as $777$ is counted three times (once for each place you could have "chosen" the $7$), and the free places also allow a leading $0$. Counting the complement counts every number exactly once.'
    },
    {
      wrong: 'Five people in a row with Ali and Bea together: make them one block, so $4! = 24$.',
      right: '$4! \\times 2 = 48$.',
      why: 'The block itself can be "Ali, Bea" or "Bea, Ali". Always ask what can happen inside the block.'
    },
    {
      wrong: 'Even three-digit numbers with distinct digits: $9 \\times 9 \\times 5$, since the last digit is even.',
      right: 'Split on whether the last digit is $0$: $72 + 256 = 328$.',
      why: 'The number of choices for the first digit depends on whether $0$ has been used at the end. When one stage changes the options of another, the multiplication principle needs casework.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'How many three-digit positive integers have every digit odd?',
      figure: slots(3),
      answer: {type: 'number', value: 125},
      hint: 'How many odd digits are there? Each of the three places chooses independently.',
      solution: ['The odd digits are $1, 3, 5, 7, 9$, so each place has $5$ choices (and none of them is $0$, so the first place is fine).', 'By the multiplication principle the total is $5 \\times 5 \\times 5 = 125$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A café offers $4$ starters, $5$ main courses and $3$ desserts. The lunch deal is a main course together with either a starter or a dessert, but not both. How many different lunch deals are there?',
      answer: {type: 'number', value: 35},
      hint: 'Choose the main, then choose the "extra": how many extras are there altogether?',
      solution: ['The extra is a starter or a dessert, two separate cases, so there are $4 + 3 = 7$ extras (addition principle).', 'Every main can go with every extra, so there are $5 \\times 7 = 35$ deals (multiplication principle).']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'How many integers from $100$ to $400$ inclusive are multiples of $7$?',
      answer: {type: 'number', value: 43},
      hint: 'Find the smallest and largest multiples of $7$ in the range, then count how many steps of $7$ fit between them.',
      solution: ['The smallest multiple of $7$ that is at least $100$ is $105 = 7 \\times 15$; the largest at most $400$ is $399 = 7 \\times 57$.', 'So the multiples are $7 \\times 15, 7 \\times 16, \\dots, 7 \\times 57$, and there are $57 - 15 + 1 = 43$ of them.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'In how many different ways can exactly $30$p be made using only $2$p and $5$p coins? (Only the numbers of each coin matter.)',
      answer: {type: 'number', value: 4},
      hint: 'List the possible numbers of $5$p coins in order. What must be true of the amount left for the $2$p coins?',
      solution: ['The $2$p coins make an even amount, so the $5$p coins must also make an even amount: an even number of $5$p coins.', 'With $0, 2, 4, 6$ fivepences the rest is $30, 20, 10, 0$p, made by $15, 10, 5, 0$ twopences. More than $6$ fivepences is too much.', 'So there are exactly $4$ ways.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A robot moves along the grid lines from corner $A$ to corner $B$ of the $3$ by $3$ grid of squares shown, always moving right or up. How many different routes can it take?',
      figure: gridFigure(3, 3),
      answer: {type: 'number', value: 20},
      hint: 'The number of routes to a corner is the number to the corner on its left plus the number to the corner below it.',
      solution: ['Put $1$ on every corner of the bottom row and left column: there is one straight route to each.', 'Add as you go up: the rows become $1, 2, 3, 4$, then $1, 3, 6, 10$, then $1, 4, 10, 20$.', 'So there are $20$ routes to $B$.']},
    {id: 'q6', level: 1, calc: false,
      prompt: 'How many integers from $1$ to $100$ contain the digit $3$ at least once?',
      answer: {type: 'number', value: 19},
      hint: 'Count the numbers with no $3$ at all, then subtract.',
      solution: ['As two-digit strings $00$–$99$, there are $9 \\times 9 = 81$ with no $3$; removing $00$ and adding $100$ (which has no $3$) leaves $81$ of the numbers $1$–$100$ with no $3$.', 'So $100 - 81 = 19$ contain a $3$.']},

    // ---- Level 2
    {id: 'q7', level: 2, calc: false,
      prompt: 'How many four-digit positive integers contain at least one digit $7$?',
      answer: {type: 'number', value: 3168},
      hint: 'There are $9000$ four-digit numbers. How many have no $7$ at all? Watch the first digit.',
      solution: ['With no $7$, the first digit has $8$ choices (not $0$, not $7$) and each other digit has $9$ choices.', 'That gives $8 \\times 9 \\times 9 \\times 9 = 5832$ numbers with no $7$.', 'So $9000 - 5832 = 3168$ have at least one $7$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Five friends stand in a row for a photo. Two of them, Ali and Bea, refuse to stand next to each other. In how many ways can the row be arranged?',
      answer: {type: 'number', value: 72},
      hint: 'Count all arrangements, then subtract those where Ali and Bea are together.',
      solution: ['All arrangements: $5! = 120$.', 'Together: glue Ali and Bea into a block, giving $4$ objects to arrange ($4! = 24$ ways) and $2$ orders inside the block: $48$.', 'Apart: $120 - 48 = 72$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'A password has exactly $3$ characters. Each character is a digit $0$–$9$ or one of the letters $A$, $B$, $C$. The password must contain at least one letter. How many passwords are possible?',
      answer: {type: 'number', value: 1197},
      hint: 'How many passwords are there with no rule at all, and how many use no letters?',
      solution: ['Each character has $13$ options, so with no rule there are $13^3 = 2197$ passwords.', 'Passwords with no letter use only digits: $10^3 = 1000$.', 'So $2197 - 1000 = 1197$ contain at least one letter.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'How many three-digit positive integers are even and have three different digits?',
      answer: {type: 'number', value: 328},
      hint: 'Split into cases: the last digit is $0$, or the last digit is $2$, $4$, $6$ or $8$.',
      solution: ['Last digit $0$: $9$ choices for the first digit and $8$ for the middle, $72$ numbers.', 'Last digit $2$, $4$, $6$ or $8$: the first digit avoids $0$ and the last digit ($8$ choices), the middle avoids the two used digits ($8$ choices), so $4 \\times 8 \\times 8 = 256$.', 'Total $72 + 256 = 328$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'Three boys and three girls sit in a row of six chairs. No two boys may sit next to each other and no two girls may sit next to each other. How many seatings are possible?',
      answer: {type: 'number', value: 72},
      hint: 'The row must alternate. How many alternating patterns are there, and how many ways to fill each?',
      solution: ['The pattern is $BGBGBG$ or $GBGBGB$: $2$ choices.', 'The boys fill their chairs in $3! = 6$ ways and the girls fill theirs in $6$ ways.', 'Total $2 \\times 6 \\times 6 = 72$.']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'A robot moves along the grid lines from $A$ to $B$ on the $4$ by $3$ grid shown, always moving right or up. It may not pass through the corner marked $X$. How many routes are there?',
      figure: gridFigure(4, 3, {blocked: [2, 1]}),
      answer: {type: 'number', value: 17},
      hint: 'Fill the grid by adding the numbers to the left and below, writing $0$ at $X$.',
      solution: ['Bottom row $1, 1, 1, 1, 1$. Row $1$: $1, 2, 0, 1, 2$ (the $0$ is $X$).', 'Row $2$: $1, 3, 3, 4, 6$. Row $3$: $1, 4, 7, 11, 17$.', 'Check: $35$ routes in all, minus $3 \\times 6 = 18$ through $X$, is $17$.']},
    {id: 'q13', level: 2, calc: false,
      prompt: 'How many positive integers up to $500$ are multiples of $6$ but not multiples of $9$?',
      answer: {type: 'number', value: 56},
      hint: 'A multiple of $6$ that is also a multiple of $9$ is a multiple of $18$.',
      solution: ['Multiples of $6$ up to $500$: $\\lfloor 500/6 \\rfloor = 83$.', 'Those that are also multiples of $9$ are the multiples of $\\operatorname{lcm}(6, 9) = 18$: $\\lfloor 500/18 \\rfloor = 27$.', 'So $83 - 27 = 56$.']},

    // ---- Level 3
    {id: 'q14', level: 3, calc: false,
      prompt: 'Six runners finish a race with no ties. In how many of the possible finishing orders does Ali finish ahead of Bea (not necessarily immediately ahead)?',
      answer: {type: 'number', value: 360},
      hint: 'Pair each finishing order with the one where Ali and Bea swap places.',
      solution: ['There are $6! = 720$ finishing orders.', 'Swapping Ali and Bea turns every order with Ali ahead into one with Bea ahead, and back again, so the two kinds are equally many.', 'Hence $720 \\div 2 = 360$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'How many four-digit positive integers have digits whose product is $12$?',
      answer: {type: 'number', value: 36},
      hint: 'No digit can be $0$. Which collections of four digits multiply to $12$? Then count the orders of each collection.',
      solution: ['The digits multiply to $12 = 2^2 \\times 3$, so they come from $1, 2, 3, 4, 6$. The possible collections are $\\{1, 1, 2, 6\\}$, $\\{1, 1, 3, 4\\}$ and $\\{1, 2, 2, 3\\}$.', 'Each collection has one repeated digit and two different ones: place the repeated pair in $6$ ways (choose $2$ of $4$ places), then the other two digits in $2$ orders, so $12$ numbers each.', 'Total $3 \\times 12 = 36$.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'A staircase has $8$ steps. Zara climbs it taking either $1$ or $2$ steps at a time. In how many different ways can she reach the top?',
      answer: {type: 'number', value: 34},
      hint: 'Her last move onto step $8$ was from step $7$ or from step $6$.',
      solution: ['If $f(n)$ is the number of ways to reach step $n$, the last move was a $1$ or a $2$, so $f(n) = f(n-1) + f(n-2)$, with $f(1) = 1$ and $f(2) = 2$.', 'Then $f(3), \\dots, f(8)$ are $3, 5, 8, 13, 21, 34$.', 'So there are $34$ ways.']},
    {id: 'q17', level: 3, calc: false,
      prompt: 'How many three-digit positive integers have at least one digit equal to $0$ and at least one digit equal to $5$?',
      answer: {type: 'number', value: 35},
      hint: 'The first digit cannot be $0$. Split into cases by how many $0$s there are, and where.',
      solution: ['The first digit is not $0$, so any $0$ is in the tens or units place.', 'Both tens and units are $0$: the number is $d00$, and it needs a $5$, so it is $500$: $1$ number.', 'Exactly one of tens and units is $0$ ($2$ ways to choose which): the other two digits are each $1$–$9$ and must include a $5$, which by the complement is $9 \\times 9 - 8 \\times 8 = 17$ ways.', 'Total $1 + 2 \\times 17 = 35$.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Every digit has a property: multiply the choices per place, first digit separately.
      id: 'g-digits', level: 1,
      make(r) {
        const k = r.int(2, 4);
        const kind = r.int(0, 4);
        let desc, first, other, why;
        if (kind === 0) { desc = 'every digit is odd'; first = 5; other = 5; why = 'The odd digits are $1, 3, 5, 7, 9$, none of which is $0$, so every place has $5$ choices.'; }
        else if (kind === 1) { desc = 'every digit is even'; first = 4; other = 5; why = 'The even digits are $0, 2, 4, 6, 8$, but the first digit cannot be $0$, so it has $4$ choices and the other places have $5$.'; }
        else if (kind === 2) { desc = 'every digit is a prime number'; first = 4; other = 4; why = 'The prime digits are $2, 3, 5, 7$, so every place has $4$ choices.'; }
        else if (kind === 3) {
          const m = r.int(3, 7);
          desc = `every digit is at least $${m}$`; first = 10 - m; other = 10 - m;
          why = `The digits $${m}$ to $9$ give $${10 - m}$ choices for every place (none is $0$).`;
        } else {
          const t = r.int(1, 9);
          desc = `no digit is $${t}$`; first = 8; other = 9;
          why = `The first digit avoids $0$ and $${t}$ ($8$ choices); every other place only avoids $${t}$ ($9$ choices).`;
        }
        const value = first * pow(other, k - 1);
        const product = [first, ...Array(k - 1).fill(other)].join(' \\times ');
        return {
          level: 1, calc: false,
          prompt: `How many ${k === 2 ? 'two' : k === 3 ? 'three' : 'four'}-digit positive integers have the property that ${desc}?`,
          answer: {type: 'number', value},
          hint: 'Count the choices for each place separately, taking care with the first digit, then multiply.',
          solution: [why, `By the multiplication principle the total is $${product} = ${tex.num(value)}$.`]
        };
      }
    },
    {
      // Multiples of d in a range [a, b].
      id: 'g-range', level: 1,
      make(r) {
        const d = r.int(3, 13), a = r.int(10, 150), b = a + r.int(100, 600);
        const lo = Math.ceil(a / d), hi = Math.floor(b / d), value = hi - lo + 1;
        const story = r.pick([
          `How many integers from $${a}$ to $${b}$ inclusive are multiples of $${d}$?`,
          `The pages of a section of a book are numbered from $${a}$ to $${b}$. How many of these page numbers are multiples of $${d}$?`,
          `The houses on a long street are numbered $${a}, ${a + 1}, ${a + 2}, \\dots, ${b}$. How many house numbers are divisible by $${d}$?`
        ]);
        return {
          level: 1, calc: false,
          prompt: story,
          answer: {type: 'number', value},
          hint: `Find the first and last multiples of $${d}$ in the range and write them as $${d} \\times$ something.`,
          solution: [
            `The first multiple of $${d}$ that is at least $${a}$ is $${d * lo} = ${d} \\times ${lo}$, and the last one at most $${b}$ is $${d * hi} = ${d} \\times ${hi}$.`,
            `So the multiples are $${d} \\times ${lo}$ up to $${d} \\times ${hi}$, which is $${hi} - ${lo} + 1 = ${value}$ numbers (remember the $+1$).`
          ]
        };
      }
    },
    {
      // Addition and multiplication principles in a menu.
      id: 'g-menu', level: 1,
      make(r) {
        const x = r.int(3, 8), y = r.int(2, 6), z = r.int(2, 5), h = r.int(2, 6);
        const kind = r.int(0, 2);
        if (kind === 0) {
          return {
            level: 1, calc: false,
            prompt: `A café has $${x}$ main courses, $${y}$ drinks and $${z}$ desserts. A meal deal is a main course with either a drink or a dessert (not both). How many meal deals are there?`,
            answer: {type: 'number', value: x * (y + z)},
            hint: 'The "extra" is a drink or a dessert: separate cases add. Then every main pairs with every extra.',
            solution: [`There are $${y} + ${z} = ${y + z}$ possible extras (addition principle).`, `Each of the $${x}$ mains goes with each extra: $${x} \\times ${y + z} = ${x * (y + z)}$ (multiplication principle).`]
          };
        }
        if (kind === 1) {
          return {
            level: 1, calc: false,
            prompt: `A school lunch is either a sandwich with a drink, or one of $${h}$ hot meals (which come without a drink). There are $${x}$ sandwiches and $${y}$ drinks. How many different lunches are possible?`,
            answer: {type: 'number', value: x * y + h},
            hint: 'Count the sandwich lunches and the hot lunches separately. Do the two cases overlap?',
            solution: [`Sandwich with drink: $${x} \\times ${y} = ${x * y}$ lunches.`, `Hot meal: $${h}$ lunches. The cases are separate, so add: $${x * y} + ${h} = ${x * y + h}$.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `An ice-cream stall sells $${x}$ flavours and $${z}$ toppings. Each customer chooses one flavour and then either one topping or no topping at all. How many different orders are possible?`,
          answer: {type: 'number', value: x * (z + 1)},
          hint: '"No topping" is one more option alongside the toppings.',
          solution: [`The topping choice has $${z} + 1 = ${z + 1}$ options, counting "none".`, `So there are $${x} \\times ${z + 1} = ${x * (z + 1)}$ orders.`]
        };
      }
    },
    {
      // At least one: all minus none.
      id: 'g-at-least', level: 2,
      make(r) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const k = r.int(2, 4), t = r.int(0, 9);
          const all = 9 * pow(10, k - 1), none = t === 0 ? pow(9, k) : 8 * pow(9, k - 1);
          const word = k === 2 ? 'two' : k === 3 ? 'three' : 'four';
          return {
            level: 2, calc: false,
            prompt: `How many ${word}-digit positive integers contain the digit $${t}$ at least once?`,
            answer: {type: 'number', value: all - none},
            hint: `Count the ${word}-digit numbers with no $${t}$ at all, and subtract from the total. Take care with the first digit.`,
            solution: [
              `There are $${tex.num(all)}$ ${word}-digit numbers in all.`,
              t === 0 ? `With no $0$, every place has $9$ choices: $9^{${k}} = ${tex.num(none)}$.` : `With no $${t}$, the first digit avoids $0$ and $${t}$ ($8$ choices) and the others avoid $${t}$ ($9$ choices): $8 \\times 9^{${k - 1}} = ${tex.num(none)}$.`,
              `So $${tex.num(all)} - ${tex.num(none)} = ${tex.num(all - none)}$ contain at least one $${t}$.`
            ]
          };
        }
        if (kind === 1) {
          const L = r.int(2, 5), k = r.int(3, 4), D = 10;
          const all = pow(L + D, k), none = pow(D, k);
          return {
            level: 2, calc: false,
            prompt: `A code has $${k}$ characters, each a digit $0$–$9$ or one of $${L}$ special letters. How many codes contain at least one letter?`,
            answer: {type: 'number', value: all - none},
            hint: 'How many codes are there altogether, and how many are made only of digits?',
            solution: [`Every character has $${L + D}$ options, so there are $${L + D}^{${k}} = ${tex.num(all)}$ codes.`, `Codes with no letter: $10^{${k}} = ${tex.num(none)}$.`, `So $${tex.num(all)} - ${tex.num(none)} = ${tex.num(all - none)}$.`]
          };
        }
        const k = r.int(2, 4), s = r.int(1, 6);
        const all = pow(6, k), none = pow(5, k);
        return {
          level: 2, calc: false,
          prompt: `${k === 2 ? 'Two' : k === 3 ? 'Three' : 'Four'} ordinary dice, coloured differently, are rolled. In how many of the $${all}$ possible outcomes does at least one die show a $${s}$?`,
          answer: {type: 'number', value: all - none},
          hint: `How many outcomes have no $${s}$ on any die?`,
          solution: [`With no $${s}$, each die has $5$ possible faces: $5^{${k}} = ${none}$ outcomes.`, `So $${all} - ${none} = ${all - none}$ outcomes show at least one $${s}$.`]
        };
      }
    },
    {
      // Two (or three) people together / apart in a row.
      id: 'g-adjacent', level: 2,
      make(r) {
        const n = r.int(5, 8), kind = r.int(0, 2);
        const [a, b, c] = r.pickN(PEOPLE.slice(0, n), 3);
        const where = r.pick(['stand in a row for a photo', 'sit in a row of chairs', 'queue in a line at a till']);
        if (kind === 0) {
          const v = 2 * fact(n - 1);
          return {
            level: 2, calc: false,
            prompt: `$${n}$ friends, including ${a} and ${b}, ${where}. ${a} and ${b} must be next to each other. How many arrangements are possible?`,
            answer: {type: 'number', value: v},
            hint: 'Glue the pair into one block. Count arrangements of the objects, then orders inside the block.',
            solution: [`The block and the other $${n - 2}$ friends make $${n - 1}$ objects: $${n - 1}! = ${tex.num(fact(n - 1))}$ orders.`, `The block can be ${a}–${b} or ${b}–${a}: $\\times 2$, giving $${tex.num(v)}$.`]
          };
        }
        if (kind === 1) {
          const v = fact(n) - 2 * fact(n - 1);
          return {
            level: 2, calc: false,
            prompt: `$${n}$ friends, including ${a} and ${b}, ${where}. ${a} and ${b} refuse to be next to each other. How many arrangements are possible?`,
            answer: {type: 'number', value: v},
            hint: 'Count all arrangements, then subtract the ones where the two are together.',
            solution: [`All arrangements: $${n}! = ${tex.num(fact(n))}$.`, `Together (block of two, $\\times 2$): $2 \\times ${n - 1}! = ${tex.num(2 * fact(n - 1))}$.`, `Apart: $${tex.num(fact(n))} - ${tex.num(2 * fact(n - 1))} = ${tex.num(v)}$.`]
          };
        }
        const v = 6 * fact(n - 2);
        return {
          level: 2, calc: false,
          prompt: `$${n}$ friends, including ${a}, ${b} and ${c}, ${where}. ${a}, ${b} and ${c} insist on being next to one another (in any order). How many arrangements are possible?`,
          answer: {type: 'number', value: v},
          hint: 'Glue the three into one block. How many objects are there, and how many orders inside the block?',
          solution: [`The block and the other $${n - 3}$ friends make $${n - 2}$ objects: $${n - 2}! = ${tex.num(fact(n - 2))}$ orders.`, `Inside the block the three can be in $3! = 6$ orders, giving $6 \\times ${tex.num(fact(n - 2))} = ${tex.num(v)}$.`]
        };
      }
    },
    {
      // Grid paths by the adding table.
      id: 'g-grid', level: 2,
      make(r) {
        const m = r.int(2, 5), n = r.int(2, 4);
        const f = pathTable(m, n), value = f[m][n];
        const top = Array.from({length: m + 1}, (_, i) => f[i][n]).join(', ');
        const mid = Array.from({length: m + 1}, (_, i) => f[i][n - 1]).join(', ');
        const who = r.pick(['A robot', 'An ant', 'A taxi']);
        return {
          level: 2, calc: false,
          prompt: `${who} travels along the grid lines of the $${m}$ by $${n}$ grid of squares shown, from corner $A$ to corner $B$, moving only right or up. How many different routes are there?`,
          figure: gridFigure(m, n),
          answer: {type: 'number', value},
          hint: 'Write the number of routes at each corner: it is the number at the corner on the left plus the number at the corner below.',
          solution: [`Every corner on the bottom edge or left edge can be reached in exactly $1$ way.`, `Adding row by row, the second-to-top row reads $${mid}$ and the top row reads $${top}$.`, `So there are $${value}$ routes to $B$.`]
        };
      }
    },
    {
      // Grid paths avoiding a blocked corner.
      id: 'g-grid-block', level: 3,
      make(r) {
        const m = r.int(3, 5), n = r.int(2, 4);
        const bx = r.int(1, m - 1), by = r.int(1, n - 1);
        const total = C(m + n, m), through = C(bx + by, bx) * C(m - bx + n - by, m - bx);
        const value = total - through;
        return {
          level: 3, calc: false,
          prompt: `A robot travels along the grid lines of the $${m}$ by $${n}$ grid shown, from $A$ to $B$, moving only right or up. The corner $X$, which is $${bx}$ along and $${by}$ up from $A$, is blocked. How many routes avoid $X$?`,
          figure: gridFigure(m, n, {blocked: [bx, by]}),
          answer: {type: 'number', value},
          hint: 'Either fill the grid by adding (with $0$ at $X$), or count all routes and subtract those through $X$.',
          solution: [
            `Filling the grid by adding with no block gives $${total}$ routes from $A$ to $B$.`,
            `Routes through $X$: there are $${C(bx + by, bx)}$ routes from $A$ to $X$ and $${C(m - bx + n - by, m - bx)}$ from $X$ to $B$, so $${C(bx + by, bx)} \\times ${C(m - bx + n - by, m - bx)} = ${through}$ (multiplication principle).`,
            `So $${total} - ${through} = ${value}$ routes avoid $X$.`
          ]
        };
      }
    },
    {
      // Staircase / compositions: recursion on the last move.
      id: 'g-stairs', level: 3,
      make(r) {
        const big = r.chance(0.4);
        const n = big ? r.int(5, 9) : r.int(6, 12);
        const f = [1];
        for (let i = 1; i <= n; i++) f[i] = f[i - 1] + (i >= 2 ? f[i - 2] : 0) + (big && i >= 3 ? f[i - 3] : 0);
        const story = r.pick(STAIR_STORY)(n, big);
        return {
          level: 3, calc: false,
          prompt: story,
          answer: {type: 'number', value: f[n]},
          hint: big ? 'Split on the last move: it was $1$, $2$ or $3$. So each count is the sum of the previous three.' : 'Split on the last move: it was $1$ or $2$. So each count is the sum of the previous two.',
          solution: [
            big ? 'Let $f(k)$ count the ways to cover $k$. The last move was $1$, $2$ or $3$, so $f(k) = f(k-1) + f(k-2) + f(k-3)$, with $f(0) = 1$, $f(1) = 1$, $f(2) = 2$.'
              : 'Let $f(k)$ count the ways to cover $k$. The last move was $1$ or $2$, so $f(k) = f(k-1) + f(k-2)$, with $f(1) = 1$, $f(2) = 2$.',
            `The values from $f(1)$ are $${f.slice(1).join(', ')}$.`,
            `So the answer is $f(${n}) = ${f[n]}$.`
          ]
        };
      }
    },
    {
      // Distinct digits with a condition on the last digit: casework on whether the last digit is 0.
      id: 'g-distinct', level: 3,
      make(r) {
        const k = r.int(3, 5), kind = r.pick(['even', 'five', 'odd']);
        const word = k === 3 ? 'three' : k === 4 ? 'four' : 'five';
        const zeroCase = P(9, k - 1), rest = 8 * P(8, k - 2);
        const nz = kind === 'even' ? 4 : kind === 'five' ? 1 : 5;
        const value = (kind === 'odd' ? 0 : zeroCase) + nz * rest;
        const cond = kind === 'even' ? 'even' : kind === 'five' ? 'a multiple of $5$' : 'odd';
        const prompt = r.chance(0.5)
          ? `How many ${word}-digit positive integers have all their digits different and are ${cond}?`
          : `A ${word}-digit number is written using ${word} different digits, and its first digit is not $0$. How many such numbers are ${cond}?`;
        const restTex = k === 3 ? '8' : `8 \\times ${Array.from({length: k - 2}, (_, i) => 8 - i).join(' \\times ')}`;
        const sol = [];
        if (kind !== 'odd') sol.push(`Last digit $0$: the other ${k - 1} places use ${k - 1} of the digits $1$–$9$ in order: $${Array.from({length: k - 1}, (_, i) => 9 - i).join(' \\times ')} = ${tex.num(zeroCase)}$.`);
        sol.push(`Last digit ${kind === 'even' ? '$2, 4, 6$ or $8$' : kind === 'five' ? '$5$' : '$1, 3, 5, 7$ or $9$'} ($${nz}$ way${nz > 1 ? 's' : ''}): the first digit avoids $0$ and the last digit ($8$ choices), then the remaining places use unused digits: $${restTex} = ${tex.num(rest)}$ each.`);
        sol.push(kind === 'odd' ? `Total $${nz} \\times ${tex.num(rest)} = ${tex.num(value)}$.` : `Total $${tex.num(zeroCase)} + ${nz} \\times ${tex.num(rest)} = ${tex.num(value)}$.`);
        return {
          level: 3, calc: false,
          prompt,
          answer: {type: 'number', value},
          hint: kind === 'odd' ? 'Fix the last digit first, then the first digit (which cannot be $0$), then the rest.' : 'Split into cases: the last digit is $0$, or it is not. The first digit has a different number of choices in each case.',
          solution: sol
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'List it systematically',
        layout: 'board',
        beats: [
          {say: 'Counting problems ask how many. How many numbers, how many routes, how many ways to sit. The secret is to count without writing everything out.',
            do: [{title: 'Counting principles'}, {text: 'How many? Count without listing everything.', tone: 'accent'}]},
          {say: 'But first, a small list done well. In how many ways can you make thirty pence with two pence and five pence coins?',
            do: [{math: '30 = 2a + 5b', id: 'eq'}]},
          {say: 'Run through the number of five pence coins in order. It must be even, because the two pence coins make an even amount.',
            do: [{table: [['$5$p coins', '$0$', '$2$', '$4$', '$6$'], ['$2$p coins', '$15$', '$10$', '$5$', '$0$']], id: 'tab'}]},
          {say: 'Zero, two, four, six. Eight would be too much. So there are exactly four ways, and the order of the list proves we missed none.',
            do: [{math: '4 \\text{ ways}', id: 'four'}, {box: 'four'}]}
        ]
      },
      {
        chapter: 'Multiply and add',
        layout: 'split',
        figure: {view: [-0.5, 8.4, 0, 6.2], equal: true},
        beats: [
          {say: 'You have three shirts: red, blue and white. And two pairs of trousers: jeans and shorts. How many outfits?',
            do: [{title: 'The multiplication principle'}, {draw: [{point: ROOT, color: 'white'}, ...treeShirts()]}]},
          {say: 'Each shirt branches into two choices of trousers. Three branches, each splitting into two.',
            do: [{draw: treeTrousers()}]},
          {say: 'So there are three times two, which is six outfits. Stages done one after another multiply.',
            do: [{math: '3 \\times 2 = 6', id: 'six'}, {box: 'six'}]},
          {say: 'Now a different question. Lunch is a main with either a starter or a dessert. Four starters, three desserts. The extra has four plus three options, because those cases cannot both happen.',
            do: [{clear: 'board'}, {text: 'Either a starter or a dessert: add.'}, {math: '4 + 3 = 7 \\text{ extras}', id: 'add'}]},
          {say: 'With five mains, that is five times seven, thirty five lunches. And then multiplies. Either or adds.',
            do: [{math: '5 \\times 7 = 35', id: 'mul'}, {box: 'mul'}]}
        ]
      },
      {
        chapter: 'Casework',
        layout: 'board',
        beats: [
          {say: 'How many three digit numbers are even, with all three digits different?',
            do: [{title: 'Casework'}, {text: 'Even three-digit numbers, digits all different.'}]},
          {say: 'The last digit is the restricted place, so fix it first. But whether it is zero changes the choices for the first digit. So split into cases.',
            do: [{text: 'Case on the last digit: is it $0$?', tone: 'accent'}]},
          {say: 'Last digit zero. The first digit has nine choices and the middle has eight. Seventy two numbers.',
            do: [{math: '\\_\\,\\_\\,0:\\quad 9 \\times 8 = 72', id: 'c1'}]},
          {say: 'Last digit two, four, six or eight. The first digit cannot be zero or the last digit, so eight choices. The middle also has eight. That is four times eight times eight, two hundred and fifty six.',
            do: [{math: '\\_\\,\\_\\,\\{2,4,6,8\\}:\\quad 4 \\times 8 \\times 8 = 256', id: 'c2'}]},
          {say: 'The cases are separate, so add them. Three hundred and twenty eight.',
            do: [{math: '72 + 256 = 328', id: 'c3'}, {box: 'c3'}]}
        ]
      },
      {
        chapter: 'Count the complement',
        layout: 'board',
        beats: [
          {say: 'How many three digit numbers contain at least one seven? Sevens could be in one place, two places, or all three. Messy.',
            do: [{clear: 'board'}, {title: 'At least one: go backwards'}, {text: 'Three-digit numbers with at least one $7$.'}]},
          {say: 'Instead count the opposite: numbers with no seven at all. The first digit avoids zero and seven, eight choices. The others avoid seven, nine choices each.',
            do: [{math: '\\text{no } 7:\\quad 8 \\times 9 \\times 9 = 648', id: 'none'}]},
          {say: 'There are nine hundred three digit numbers. Take away the six hundred and forty eight with no seven. Two hundred and fifty two have at least one.',
            do: [{math: '900 - 648 = 252', id: 'ans'}, {box: 'ans'}]},
          {say: 'Your turn. How many two digit numbers contain at least one five?',
            do: [{clear: 'board'}, {text: 'Two-digit numbers with at least one $5$?'}, {try: 'How many two-digit numbers contain the digit $5$ at least once?', seconds: 7}]},
          {say: 'Ninety two digit numbers. With no five, eight times nine is seventy two. So ninety minus seventy two is eighteen.',
            do: [{answer: '$90 - 8 \\times 9 = 18$'}]}
        ]
      },
      {
        chapter: 'Together and apart',
        layout: 'figure',
        figure: {view: [-1, 14.5, -1.2, 4.3], equal: true},
        beats: [
          {say: 'Five friends, A to E, stand in a row. In how many orders can A and B stand next to each other?',
            do: [{title: 'Together and apart'}, {draw: peopleRow(['A', 'B', 'C', 'D', 'E'])}]},
          {say: 'Glue A and B into one block. Now there are four objects to arrange: four factorial, which is twenty four.',
            do: [{draw: {rect: [[-0.3, -0.3], 5.6, 3.1], id: 'blk', color: 'orange'}}, {math: '4! = 24', id: 'a24'}]},
          {say: 'Inside the block, A and B can swap. So double it: forty eight.',
            do: [{math: '2 \\times 4! = 48', id: 'a48'}, {box: 'a48'}]},
          {say: 'Apart is everything minus together. One hundred and twenty orders in all, minus forty eight, leaves seventy two.',
            do: [{math: '5! - 48 = 120 - 48 = 72', id: 'a72'}, {box: 'a72'}]}
        ]
      },
      {
        chapter: 'Paths on a grid',
        layout: 'split',
        figure: {view: [-0.8, 4.8, -0.8, 3.8], equal: true},
        beats: [
          {say: 'A robot moves along the grid lines from A to B, only right or up. How many routes are there?',
            do: [{title: 'Count paths by adding'}, {draw: gridItems(4, 3)}]},
          {say: 'Look at any corner. The robot must arrive from the left or from below. So the routes to a corner are the routes to its left neighbour plus the routes to the one below.',
            do: [{math: 'N = N_{\\text{left}} + N_{\\text{below}}', id: 'rule'}, {box: 'rule'}]},
          {say: 'Along the bottom and the left edge there is only one route to each corner.',
            do: [{draw: [1, 2, 3, 4].map(i => ({label: [i + 0.22, 0.25], text: '$1$', color: 'yellow'})).concat([1, 2, 3].map(j => ({label: [0.22, j + 0.25], text: '$1$', color: 'yellow'})))}]},
          {say: 'Now add. The next row is two, three, four, five.',
            do: [{draw: [[1, 2], [2, 3], [3, 4], [4, 5]].map(([i, v]) => ({label: [i + 0.22, 1.25], text: `$${v}$`, color: 'yellow'}))}]},
          {say: 'Then three, six, ten, fifteen. And the top row is four, ten, twenty, thirty five.',
            do: [{draw: [[1, 3], [2, 6], [3, 10], [4, 15]].map(([i, v]) => ({label: [i + 0.25, 2.25], text: `$${v}$`, color: 'yellow'}))},
              {draw: [[1, 4], [2, 10], [3, 20], [4, 35]].map(([i, v]) => ({label: [i + 0.25, 3.25], text: `$${v}$`, color: 'green'}))}]},
          {say: 'So there are thirty five routes. And if a corner is blocked, write zero there and keep adding. These numbers are Pascal’s triangle, turned on its side.',
            do: [{math: 'N(B) = 35', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'A common trap',
        layout: 'board',
        beats: [
          {say: 'Here is a tempting wrong method for at least one seven. Choose the place for the seven, three ways, then fill the other two places freely. Three hundred.',
            do: [{clear: 'board'}, {title: 'Overcounting'}, {math: '3 \\times 10 \\times 10 = 300', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'The number seven seven seven is counted three times, once for each place you might have picked. And the free places allow a leading zero.',
            do: [{text: '$777$ is counted three times; $077$ is not a three-digit number.', tone: 'warn'}]},
          {say: 'The complement counts every number exactly once. That is why two hundred and fifty two is right.',
            do: [{math: '900 - 8 \\times 9 \\times 9 = 252', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Stages multiply, separate cases add, and the most restricted place goes first.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['Stages: multiply. Separate cases: add.', 'Restricted place first; split into cases when it changes the others.']}]},
          {say: 'For at least one, count everything and subtract none. For together, glue a block. For apart, subtract together from all.',
            do: [{list: ['At least one $=$ all $-$ none.', 'Together: block $\\times$ inside orders. Apart: all $-$ together.']}]},
          {say: 'And for paths, or staircases, do casework on the last move, and add.',
            do: [{math: 'N = N_{\\text{left}} + N_{\\text{below}}', id: 'k'}]}
        ]
      }
    ]
  }
};
