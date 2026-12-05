// Probability and expected value (Vertex Intermediate): equally likely outcomes, the complement, independent
// and dependent events (trees), conditional probability by shrinking the sample space, geometric probability
// with lengths and areas, expected value and linearity of expectation, and simple states / recursion
// ("first to roll a six", waiting for HH). Answers are fractions in lowest terms where natural.
import {gcd, tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const red = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
/** A fraction answer in lowest terms (whole numbers allowed). */
const fans = (n, d) => { const [a, b] = red(n, d); return {type: 'number', value: a / b, exact: b === 1 ? `${a}` : `${a}/${b}`, form: 'fraction'}; };
const fx = (n, d) => tex.frac(n, d);
const fraw = (n, d) => `\\frac{${n}}{${d}}`;
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const C = (n, k) => (k < 0 || k > n ? 0 : fact(n) / fact(k) / fact(n - k));
const DIE = [1, 2, 3, 4, 5, 6];

// Two-stage tree (as in MathQuest's conditional topic).
const R0 = [0, 3.2], NODE = [[3.6, 5.0], [3.6, 1.4]], END_X = 7.4, END_Y = [[5.9, 4.1], [2.3, 0.5]];
const treeFirst = s => [
  {seg: [R0, NODE[0]], color: 'white', id: 'b0'}, {seg: [R0, NODE[1]], color: 'white', id: 'b1'},
  {label: [1.7, 4.15], text: s.p1[0], anchor: 'nw'}, {label: [1.7, 2.25], text: s.p1[1], anchor: 'sw'},
  {label: [3.4, 5.15], text: s.n1[0], anchor: 'n'}, {label: [3.4, 1.25], text: s.n1[1], anchor: 's'}
];
const treeSecond = (s, k) => {
  const [nx, ny] = NODE[k], [u, d] = END_Y[k], mx = (nx + END_X) / 2;
  return [
    {seg: [NODE[k], [END_X, u]], color: 'white', id: `b${k}u`}, {seg: [NODE[k], [END_X, d]], color: 'white', id: `b${k}d`},
    {label: [mx, (ny + u) / 2], text: s.p2[k][0], anchor: 'n'}, {label: [mx, (ny + d) / 2], text: s.p2[k][1], anchor: 's'},
    {label: [END_X + 0.15, u], text: s.e[k][0], anchor: 'e'}, {label: [END_X + 0.15, d], text: s.e[k][1], anchor: 'e'}
  ];
};
const TREE_VIEW = [-0.4, 9.6, -0.3, 6.5];
const tree = s => ({view: TREE_VIEW, equal: true, items: [...treeFirst(s), ...treeSecond(s, 0), ...treeSecond(s, 1)]});
const BAG_TREE = {n1: ['$R$', '$B$'], p1: ['$\\tfrac{3}{5}$', '$\\tfrac{2}{5}$'], p2: [['$\\tfrac{2}{4}$', '$\\tfrac{2}{4}$'], ['$\\tfrac{3}{4}$', '$\\tfrac{1}{4}$']], e: [['$RR$', '$RB$'], ['$BR$', '$BB$']]};

// 6 by 6 grid of dice outcomes (video).
const diceGrid = () => [
  ...DIE.flatMap(a => DIE.map(b => ({point: [a, b], color: 'muted'}))),
  ...DIE.map(a => ({label: [a, 0.35], text: `$${a}$`, color: 'muted'})),
  ...DIE.map(b => ({label: [0.35, b], text: `$${b}$`, color: 'muted'}))
];

// Meeting-problem square: side 6 (= 60 minutes), band of half-width 1.5 (= 15 minutes).
const meetSquare = () => [
  {rect: [[0, 0], 6, 6], color: 'white'},
  {label: [3, -0.45], text: 'Alex arrives (min)', color: 'muted'}, {label: [-0.5, 3], text: 'Bea', color: 'muted'},
  {label: [0, -0.4], text: '$0$', color: 'muted'}, {label: [6, -0.4], text: '$60$', color: 'muted'}, {label: [-0.35, 6], text: '$60$', color: 'muted'}
];
const meetBand = {poly: [[0, 0], [1.5, 0], [6, 4.5], [6, 6], [4.5, 6], [0, 1.5]], id: 'band', color: 'green', fill: true};
const meetCorners = [
  {poly: [[1.5, 0], [6, 0], [6, 4.5]], id: 'cr1', color: 'pink', fill: true},
  {poly: [[0, 1.5], [0, 6], [4.5, 6]], id: 'cr2', color: 'pink', fill: true}
];

/** Rectangle [0, a] × [0, b] with a region polygon shaded, for practice figures. */
const rectFigure = (a, b, region) => ({
  view: [-0.6, a + 0.6, -0.6, b + 0.6], equal: true,
  items: [{rect: [[0, 0], a, b], color: 'blue'}, {poly: region, color: 'green', fill: true},
    {label: [0, -0.3], text: '$0$'}, {label: [a, -0.3], text: `$${a}$`}, {label: [-0.3, b], text: `$${b}$`}]
});

const DICE_EVENTS = [
  {make: r => { const s = r.int(3, 11); return {desc: `the total is $${s}$`, ok: (a, b) => a + b === s}; }},
  {make: r => { const s = r.int(8, 11); return {desc: `the total is at least $${s}$`, ok: (a, b) => a + b >= s}; }},
  {make: r => { const d = r.int(1, 4); return {desc: `the two numbers differ by exactly $${d}$`, ok: (a, b) => Math.abs(a - b) === d}; }},
  {make: r => { const m = r.pick([3, 4, 5, 6]); return {desc: `the product of the two numbers is a multiple of $${m}$`, ok: (a, b) => (a * b) % m === 0}; }},
  {make: r => { const k = r.int(2, 6); return {desc: `the larger of the two numbers (or both, if equal) is $${k}$`, ok: (a, b) => Math.max(a, b) === k}; }},
  {make: () => ({desc: 'the total is a prime number', ok: (a, b) => [2, 3, 5, 7, 11].includes(a + b)})},
  {make: () => ({desc: 'the first number is larger than the second', ok: (a, b) => a > b})}
];

export default {
  id: 'co-probability',
  title: 'Probability & expected value',
  unit: 'combinatorics',
  tier: 'contest',
  requires: ['co-combinations'],
  contests: ['AMC 10', 'AMC 12', 'UKMT Intermediate', 'AIME'],
  summary: 'Turn counting into chance: equally likely outcomes, trees, conditioning, areas, expected value and recursion on states.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Contest probability is mostly counting in disguise: decide what the equally likely outcomes are, count the ones you want, and divide. Three more tools cover almost everything else: conditioning (shrink the sample space), expected value with its magic property of linearity, and recursion, where you write an equation for a probability in terms of itself.',
    sections: [
      {
        title: 'Equally likely outcomes and the complement',
        body: [
          'If every outcome in a sample space is equally likely, $P(E) = \\dfrac{\\#\\text{favourable}}{\\#\\text{total}}$. The work is in choosing a sample space whose outcomes really are equally likely: for two dice, use the $36$ **ordered** pairs, not the $21$ unordered ones (a $(3, 4)$ can happen two ways, a $(3, 3)$ only one).',
          '"At least one" is again easiest backwards: $P(\\text{at least one six in three rolls}) = 1 - \\left(\\frac{5}{6}\\right)^3 = \\frac{91}{216}$.',
          'Counting tools from co-combinations carry straight over: the chance that a random $3$-card hand from $1$–$9$ has an even total is $\\frac{\\binom{4}{3} + \\binom{5}{2}\\binom{4}{1}}{\\binom{9}{3}} = \\frac{44}{84} = \\frac{11}{21}$ (all three even, or two odd and one even).'
        ],
        formula: 'P(E) = \\dfrac{\\#E}{\\#\\Omega},\\qquad P(\\text{not } E) = 1 - P(E)'
      },
      {
        title: 'Independent and dependent events; conditioning',
        body: [
          'Events are **independent** if one happening does not change the chance of the other: then $P(A \\text{ and } B) = P(A)\\,P(B)$. Separate coin flips and dice are independent.',
          'Drawing **without replacement** makes events dependent. Multiply along a tree, using the updated bag at each stage: from $3$ red and $2$ blue, $P(\\text{both red}) = \\frac{3}{5} \\times \\frac{2}{4} = \\frac{3}{10}$.',
          '**Conditional probability** $P(A \\mid B)$, "$A$ given $B$", restricts attention to the outcomes where $B$ happened: $P(A \\mid B) = \\dfrac{P(A \\text{ and } B)}{P(B)}$. With equally likely outcomes, simply count inside $B$. Given at least one die shows a $6$ ($11$ outcomes), the total is at least $10$ in $5$ of them, so the probability is $\\frac{5}{11}$.',
          'Reversing a condition (Bayes) is the same formula: if a fair coin picks one of two boxes and a red ball comes out, $P(\\text{box } A \\mid \\text{red}) = \\dfrac{P(A)P(\\text{red} \\mid A)}{P(\\text{red})}$.'
        ],
        formula: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}',
        tip: 'Sketch a tree whenever there are stages, and write the probability on every branch before multiplying.'
      },
      {
        title: 'Geometric probability',
        body: [
          'When a point is chosen "uniformly at random" from a segment or region, probability is a ratio of **lengths** or **areas**. A point on $[0, 10]$ is closer to $3$ than to $8$ exactly when it is left of the midpoint $5.5$, so the probability is $\\frac{5.5}{10} = \\frac{11}{20}$.',
          'Two random times are a random point in a square. Alex and Bea each arrive at a uniformly random moment in the same hour and wait $15$ minutes: they meet when the arrival times differ by at most $15$, a band around the diagonal. The two corner triangles that miss have legs $45$ out of $60$, so $P(\\text{meet}) = 1 - \\left(\\frac{3}{4}\\right)^2 = \\frac{7}{16}$.'
        ],
        formula: 'P = \\dfrac{\\text{favourable area}}{\\text{total area}}'
      },
      {
        title: 'Expected value and linearity',
        body: [
          'The **expected value** of a random quantity $X$ is the probability-weighted average of its values, $E[X] = \\sum x\\,P(X = x)$. A fair die has $E = \\frac{1 + 2 + \\cdots + 6}{6} = \\frac{7}{2}$.',
          '**Linearity of expectation:** $E[X + Y] = E[X] + E[Y]$ always, even when $X$ and $Y$ are dependent. So the expected total of $10$ dice is $10 \\times \\frac{7}{2} = 35$ without any distribution at all.',
          'The power move is to write a count as a sum of **indicators** (a $1$ if something happens, $0$ if not). If $3$ boys and $3$ girls line up at random, each of the $5$ neighbouring pairs is boy–girl with probability $\\frac{3}{5}$, so the expected number of boy–girl neighbours is $5 \\times \\frac{3}{5} = 3$.'
        ],
        formula: 'E[X_1 + \\cdots + X_n] = E[X_1] + \\cdots + E[X_n]'
      },
      {
        title: 'States and recursion',
        body: [
          'Some games could go on for ever. Instead of summing an infinite series, name the probability and look one round ahead. Amy and Ben take turns rolling a die, Amy first; the first to roll a $6$ wins. Let $p = P(\\text{Amy wins})$. Either Amy rolls a $6$ now, or both miss and the game restarts: $p = \\frac{1}{6} + \\frac{25}{36}\\,p$, so $p = \\frac{6}{11}$.',
          'Expected waiting times work the same way. To find the expected number of flips until two heads in a row, let $e_0$ be the expected number still needed from the start and $e_1$ after one head: $e_0 = 1 + \\frac{1}{2}e_1 + \\frac{1}{2}e_0$ and $e_1 = 1 + \\frac{1}{2} \\cdot 0 + \\frac{1}{2}e_0$, giving $e_0 = 6$.'
        ],
        formula: 'p = P(\\text{win now}) + P(\\text{back to start})\\cdot p',
        tip: 'A "state" is everything that matters about the future. If two situations have the same future, they share one unknown.'
      }
    ],
    keyFacts: [
      {label: 'Equally likely outcomes', tex: 'P(E) = \\dfrac{\\#E}{\\#\\Omega}'},
      {label: 'Complement', tex: 'P(\\text{at least one}) = 1 - P(\\text{none})'},
      {label: 'Conditional probability', tex: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}'},
      {label: 'Linearity of expectation', tex: 'E[X + Y] = E[X] + E[Y]'},
      {label: 'Fair die', tex: 'E = \\tfrac{7}{2}'},
      {label: 'First to succeed (p, then q, alternating)', tex: 'P(\\text{first player wins}) = \\dfrac{p}{1 - (1-p)(1-q)}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Conditioning on dice',
      level: 1,
      question: 'Two fair dice are rolled. Given that at least one of them shows a $6$, what is the probability that the total is at least $10$?',
      steps: [
        {text: 'Use the $36$ ordered outcomes, which are equally likely. The condition keeps only those with a $6$: six with the first die a $6$, six with the second, minus $(6, 6)$ counted twice.', tex: '6 + 6 - 1 = 11'},
        {text: 'Inside that set, the total is at least $10$ for $(6, 4), (4, 6), (6, 5), (5, 6), (6, 6)$.', tex: '5 \\text{ outcomes}'},
        {text: 'Conditioning means dividing by the size of the restricted set, not by $36$.', tex: 'P = \\dfrac{5}{11}'}
      ],
      answer: '$\\dfrac{5}{11}$'
    },
    {
      title: 'Meeting in the park',
      level: 2,
      question: 'Alex and Bea each arrive at the park at a random time between $1$ pm and $2$ pm, independently and uniformly. Each waits $15$ minutes for the other, then leaves. What is the probability that they meet?',
      steps: [
        {text: 'Let $x$ and $y$ be the arrival times in minutes after $1$ pm. The pair $(x, y)$ is a uniform random point in a $60$ by $60$ square, so probabilities are areas divided by $3600$.'},
        {text: 'They meet exactly when $|x - y| \\le 15$: a band around the diagonal. The complement is two right-angled triangles in the corners, each with legs $60 - 15 = 45$.', tex: '2 \\times \\tfrac{1}{2} \\times 45^2 = 2025'},
        {text: 'Subtract the corners from the whole square and divide.', tex: 'P = 1 - \\dfrac{2025}{3600} = 1 - \\dfrac{9}{16} = \\dfrac{7}{16}'}
      ],
      answer: '$\\dfrac{7}{16}$'
    },
    {
      title: 'Linearity beats the distribution',
      level: 2,
      question: 'Three boys and three girls stand in a line in a random order. What is the expected number of pairs of neighbours consisting of one boy and one girl?',
      steps: [
        {text: 'Finding the full distribution of this count is painful. Instead write the count as a sum of $5$ indicators, one for each neighbouring pair of positions: $1$ if that pair is mixed, $0$ if not.'},
        {text: 'For any one pair of positions, the first person is equally likely to be anyone; the second is of the opposite sex with probability $\\frac{3}{5}$ (three of the remaining five).', tex: 'E[\\text{indicator}] = \\tfrac{3}{5}'},
        {text: 'Linearity holds even though the indicators are dependent, so add the five expectations.', tex: 'E = 5 \\times \\tfrac{3}{5} = 3'}
      ],
      answer: '$3$'
    },
    {
      title: 'First to roll a six',
      level: 3,
      question: 'Amy and Ben take turns rolling a fair die, Amy first. The first person to roll a $6$ wins. What is the probability that Amy wins?',
      steps: [
        {text: 'Let $p$ be the probability that Amy wins. Look at the first round. Amy wins at once with probability $\\frac{1}{6}$.'},
        {text: 'If Amy misses and then Ben misses, probability $\\frac{5}{6} \\times \\frac{5}{6} = \\frac{25}{36}$, the game is exactly as it was at the start: Amy to roll. So from there Amy wins with probability $p$ again.', tex: 'p = \\tfrac{1}{6} + \\tfrac{25}{36}\\,p'},
        {text: 'Solve the linear equation for $p$.', tex: '\\tfrac{11}{36}\\,p = \\tfrac{1}{6} \\;\\Rightarrow\\; p = \\tfrac{6}{11}'},
        {text: 'Sense check: going first is an advantage, and $\\frac{6}{11}$ is a little more than a half.'}
      ],
      answer: '$\\dfrac{6}{11}$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Two coins: the outcomes are two heads, two tails or one of each, so $P(\\text{one of each}) = \\frac{1}{3}$.',
      right: '$P(\\text{one of each}) = \\frac{2}{4} = \\frac{1}{2}$.',
      why: 'Those three outcomes are not equally likely. With the coins labelled, the equally likely outcomes are $HH, HT, TH, TT$, and two of them are mixed. Always label identical objects.'
    },
    {
      wrong: 'Given that at least one die shows a $6$, $P(\\text{total} \\ge 10) = \\frac{5}{36}$.',
      right: '$\\frac{5}{11}$.',
      why: 'A conditional probability divides by the number of outcomes in the condition ($11$), not by the original $36$. Knowing there is a $6$ has shrunk the sample space.'
    },
    {
      wrong: 'Three rolls of a die: $P(\\text{at least one six}) = \\frac{1}{6} + \\frac{1}{6} + \\frac{1}{6} = \\frac{1}{2}$.',
      right: '$1 - \\left(\\frac{5}{6}\\right)^3 = \\frac{91}{216}$.',
      why: 'Adding probabilities is only allowed for events that cannot happen together, and two sixes can both happen. (With seven rolls the wrong method would give more than $1$.) Use the complement.'
    },
    {
      wrong: 'Linearity of expectation needs the events to be independent.',
      right: '$E[X + Y] = E[X] + E[Y]$ for any random quantities, dependent or not.',
      why: 'It is $P(A \\text{ and } B) = P(A)P(B)$ that needs independence. Linearity is just adding up averages, which is why indicator arguments work even when the indicators are tangled together.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'Two fair six-sided dice are rolled. What is the probability that the total is $8$? Give your answer as a fraction in lowest terms.',
      answer: fans(5, 36),
      hint: 'Use the $36$ ordered outcomes and list the pairs with total $8$.',
      solution: ['The pairs are $(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)$: $5$ of the $36$ equally likely ordered outcomes.', 'So the probability is $\\frac{5}{36}$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'Three fair coins are tossed. What is the probability of getting at least one head?',
      answer: fans(7, 8),
      hint: 'What is the only outcome with no heads?',
      solution: ['The only outcome with no head is $TTT$, with probability $\\left(\\frac{1}{2}\\right)^3 = \\frac{1}{8}$.', 'So $P(\\text{at least one head}) = 1 - \\frac{1}{8} = \\frac{7}{8}$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A whole number from $1$ to $30$ is chosen at random. What is the probability that it is a multiple of $4$ or a multiple of $6$ (or both)?',
      answer: fans(1, 3),
      hint: 'Count the multiples of $4$ and of $6$, and do not count the multiples of $12$ twice.',
      solution: ['Multiples of $4$: $7$. Multiples of $6$: $5$. Multiples of both, that is of $12$: $12$ and $24$.', 'So $7 + 5 - 2 = 10$ numbers work, and $P = \\frac{10}{30} = \\frac{1}{3}$.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A fair die is rolled and you win the square of the number shown, in pence. What is your expected win, in pence?',
      answer: fans(91, 6),
      hint: 'Average the six equally likely values $1, 4, 9, 16, 25, 36$.',
      solution: ['Each face has probability $\\frac{1}{6}$, so $E = \\frac{1 + 4 + 9 + 16 + 25 + 36}{6}$.', 'That is $\\frac{91}{6}$ pence (about $15$p).']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'A bag has $5$ red and $3$ blue counters. Two are taken out at random without replacement. What is the probability that both are red?',
      answer: fans(5, 14),
      hint: 'After one red counter is removed, how many reds and how many counters are left?',
      solution: ['$P(\\text{first red}) = \\frac{5}{8}$; then $4$ of the remaining $7$ are red, so $P(\\text{second red} \\mid \\text{first red}) = \\frac{4}{7}$.', 'Multiply along the branch: $\\frac{5}{8} \\times \\frac{4}{7} = \\frac{20}{56} = \\frac{5}{14}$.']},

    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'Two fair dice are rolled. Given that at least one of them shows a $6$, what is the probability that the total is at least $10$?',
      answer: fans(5, 11),
      hint: 'First count the outcomes with at least one $6$. That is the new denominator.',
      solution: ['Outcomes with a $6$: $6 + 6 - 1 = 11$ (the $(6, 6)$ is in both rows).', 'Of these, $(6, 4), (4, 6), (6, 5), (5, 6), (6, 6)$ have total at least $10$.', 'So the conditional probability is $\\frac{5}{11}$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A point $(x, y)$ is chosen uniformly at random inside the rectangle with corners $(0, 0)$, $(3, 0)$, $(3, 2)$ and $(0, 2)$. What is the probability that $x > y$?',
      figure: rectFigure(3, 2, [[0, 0], [3, 0], [3, 2], [2, 2]]),
      answer: fans(2, 3),
      hint: 'Shade the part of the rectangle below the line $y = x$ and compare areas. The complement is a triangle.',
      solution: ['The points with $y \\ge x$ form the triangle with corners $(0, 0)$, $(2, 2)$ and $(0, 2)$, of area $\\frac{1}{2} \\times 2 \\times 2 = 2$.', 'The rectangle has area $6$, so $P(x > y) = \\frac{6 - 2}{6} = \\frac{2}{3}$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'A fair die is rolled repeatedly. What is the probability that the first $6$ appears on the third roll?',
      answer: fans(25, 216),
      hint: 'The first two rolls must both fail.',
      solution: ['The rolls are independent: not $6$, not $6$, then $6$.', '$\\frac{5}{6} \\times \\frac{5}{6} \\times \\frac{1}{6} = \\frac{25}{216}$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Three different cards are drawn at random from nine cards numbered $1$ to $9$. What is the probability that the sum of the three numbers is even?',
      answer: fans(11, 21),
      hint: 'An even sum needs an even number of odd cards: zero odd or two odd.',
      solution: ['There are $\\binom{9}{3} = 84$ hands. The cards have $5$ odd and $4$ even numbers.', 'All even: $\\binom{4}{3} = 4$. Two odd and one even: $\\binom{5}{2} \\times 4 = 40$.', 'So $P = \\frac{44}{84} = \\frac{11}{21}$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A point is chosen uniformly at random on the segment from $0$ to $10$ of the number line. What is the probability that it is closer to $3$ than to $8$?',
      answer: fans(11, 20),
      hint: 'Where is the point that is equally far from $3$ and $8$?',
      solution: ['A point is closer to $3$ than to $8$ exactly when it is less than their midpoint $5.5$.', 'That part of the segment has length $5.5$, so $P = \\frac{5.5}{10} = \\frac{11}{20}$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'Box $A$ holds $2$ red and $3$ blue balls; box $B$ holds $4$ red and $1$ blue ball. A fair coin chooses a box, and a ball is drawn from it at random. The ball is red. What is the probability that it came from box $A$?',
      answer: fans(1, 3),
      hint: 'Find $P(A \\text{ and red})$ and $P(\\text{red})$, then divide.',
      solution: ['$P(A \\text{ and red}) = \\frac{1}{2} \\times \\frac{2}{5} = \\frac{1}{5}$ and $P(B \\text{ and red}) = \\frac{1}{2} \\times \\frac{4}{5} = \\frac{2}{5}$.', 'So $P(\\text{red}) = \\frac{3}{5}$ and $P(A \\mid \\text{red}) = \\frac{1/5}{3/5} = \\frac{1}{3}$.']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'Three boys and three girls stand in a line in a random order. What is the expected number of pairs of neighbours that consist of one boy and one girl?',
      answer: {type: 'number', value: 3},
      hint: 'Use one indicator for each of the $5$ neighbouring pairs of positions, and linearity of expectation.',
      solution: ['For a given pair of adjacent positions, the second person is of the opposite sex to the first with probability $\\frac{3}{5}$.', 'By linearity, the expected number of mixed pairs is $5 \\times \\frac{3}{5} = 3$.']},

    // ---- Level 3
    {id: 'q13', level: 3, calc: false,
      prompt: 'Amy and Ben take turns rolling a fair die, Amy first. The first person to roll a $6$ wins. What is the probability that Amy wins?',
      answer: fans(6, 11),
      hint: 'Let $p$ be Amy’s chance. If both miss in the first round, the game starts again.',
      solution: ['$p = \\frac{1}{6} + \\frac{5}{6} \\cdot \\frac{5}{6} \\cdot p$, since after two misses Amy is back where she started.', 'So $\\frac{11}{36} p = \\frac{1}{6}$ and $p = \\frac{6}{11}$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'Alex and Bea each arrive at a café at a random time between $1$ pm and $2$ pm, independently and uniformly. Each waits $15$ minutes for the other and then leaves. What is the probability that they meet?',
      figure: {view: [-0.6, 6.6, -0.6, 6.6], equal: true, items: [{rect: [[0, 0], 6, 6], color: 'white'}, meetBand, {label: [0, -0.3], text: '$0$'}, {label: [6, -0.3], text: '$60$'}, {label: [-0.35, 6], text: '$60$'}]},
      answer: fans(7, 16),
      hint: 'Plot the two arrival times as a point in a $60$ by $60$ square. Where is $|x - y| \\le 15$?',
      solution: ['They meet when $|x - y| \\le 15$, the shaded band. The rest is two right-angled triangles with legs $45$, total area $45^2 = 2025$.', '$P = 1 - \\frac{2025}{3600} = 1 - \\frac{9}{16} = \\frac{7}{16}$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'A fair coin is tossed until two heads appear in a row. What is the expected number of tosses?',
      answer: {type: 'number', value: 6},
      hint: 'Let $e_0$ be the expected number of tosses still needed at the start (or after a tail) and $e_1$ just after a head.',
      solution: ['From the start: one toss, then either a head (now in state $1$) or a tail (back to the start): $e_0 = 1 + \\frac{1}{2}e_1 + \\frac{1}{2}e_0$.', 'After a head: $e_1 = 1 + \\frac{1}{2} \\cdot 0 + \\frac{1}{2}e_0$.', 'Substituting, $e_0 = 1 + \\frac{1}{2} + \\frac{1}{4}e_0 + \\frac{1}{2}e_0$, so $\\frac{1}{4}e_0 = \\frac{3}{2}$ and $e_0 = 6$.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'Four fair dice are rolled. What is the probability that the largest number shown is exactly $5$?',
      answer: fans(41, 144),
      hint: 'Largest exactly $5$ means "all at most $5$" but not "all at most $4$".',
      solution: ['$P(\\text{all} \\le 5) = \\frac{5^4}{6^4} = \\frac{625}{1296}$ and $P(\\text{all} \\le 4) = \\frac{256}{1296}$.', 'The largest is exactly $5$ in the difference: $\\frac{625 - 256}{1296} = \\frac{369}{1296} = \\frac{41}{144}$.']},
    {id: 'q17', level: 3, calc: false,
      prompt: 'Seven people put their hats in a pile, and each takes back a hat at random. What is the expected number of people who get their own hat back?',
      answer: {type: 'number', value: 1},
      hint: 'Use one indicator per person.',
      solution: ['Each person gets their own hat with probability $\\frac{1}{7}$, whatever happens to everyone else.', 'By linearity, the expected number of matches is $7 \\times \\frac{1}{7} = 1$. (The same is true for any number of people.)']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Two dice: count the 36 ordered outcomes.
      id: 'g-dice', level: 1,
      make(r) {
        let ev, k;
        do {
          ev = r.pick(DICE_EVENTS).make(r);
          k = 0;
          for (const a of DIE) for (const b of DIE) if (ev.ok(a, b)) k++;
        } while (k === 0);
        const list = [];
        for (const a of DIE) for (const b of DIE) if (ev.ok(a, b)) list.push(`(${a}, ${b})`);
        const shown = k <= 8 ? `They are $${list.join(', ')}$.` : `Checking each row of the $6 \\times 6$ table of outcomes gives $${k}$ of them.`;
        return {
          level: 1, calc: false,
          prompt: `Two fair dice, one red and one blue, are rolled. Writing the outcome as (red, blue), what is the probability that ${ev.desc}?`,
          answer: fans(k, 36),
          hint: 'There are $36$ equally likely ordered outcomes. Count the ones that work, row by row.',
          solution: [`Count the ordered outcomes that work. ${shown}`, `So the probability is $${fraw(k, 36)} = ${fx(k, 36)}$.`]
        };
      }
    },
    {
      // At least one: 1 − P(none).
      id: 'g-at-least', level: 1,
      make(r) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const n = r.int(2, 6);
          return {
            level: 1, calc: false,
            prompt: `$${n}$ fair coins are tossed. What is the probability of getting at least one head?`,
            answer: fans(2 ** n - 1, 2 ** n),
            hint: 'Only one outcome has no heads at all.',
            solution: [`$P(\\text{no heads}) = \\left(\\frac{1}{2}\\right)^{${n}} = \\frac{1}{${2 ** n}}$.`, `So $P(\\text{at least one head}) = 1 - \\frac{1}{${2 ** n}} = ${fx(2 ** n - 1, 2 ** n)}$.`]
          };
        }
        if (kind === 1) {
          const n = r.int(2, 3), s = r.int(1, 6);
          return {
            level: 1, calc: false,
            prompt: `A fair die is rolled $${n}$ times. What is the probability that at least one of the rolls is a $${s}$?`,
            answer: fans(6 ** n - 5 ** n, 6 ** n),
            hint: `Find the probability that none of the rolls is a $${s}$.`,
            solution: [`$P(\\text{no } ${s}) = \\left(\\frac{5}{6}\\right)^{${n}} = \\frac{${5 ** n}}{${6 ** n}}$, since the rolls are independent.`, `So the answer is $1 - \\frac{${5 ** n}}{${6 ** n}} = ${fx(6 ** n - 5 ** n, 6 ** n)}$.`]
          };
        }
        const rr = r.int(1, 4), b = r.int(2, 6), n = r.int(2, 3), N = rr + b;
        return {
          level: 1, calc: false,
          prompt: `A bag has $${rr}$ red and $${b}$ blue marbles. A marble is drawn, its colour noted, and it is put back; this is done $${n}$ times in all. What is the probability that at least one red marble is drawn?`,
          answer: fans(N ** n - b ** n, N ** n),
          hint: 'With replacement the draws are independent. What is the chance that every draw is blue?',
          solution: [`$P(\\text{all blue}) = \\left(${fraw(b, N)}\\right)^{${n}} = \\frac{${b ** n}}{${N ** n}}$.`, `So $P(\\text{at least one red}) = 1 - \\frac{${b ** n}}{${N ** n}} = ${fx(N ** n - b ** n, N ** n)}$.`]
        };
      }
    },
    {
      // Two draws without replacement.
      id: 'g-draw', level: 2,
      make(r) {
        const a = r.int(2, 7), b = r.int(2, 7), N = a + b, kind = r.int(0, 2);
        const [c1, c2] = r.pick([['red', 'blue'], ['green', 'yellow'], ['black', 'white']]);
        const rr = a * (a - 1), bb = b * (b - 1), mix = 2 * a * b, tot = N * (N - 1);
        const ask = ['both are ' + c1, 'they are the same colour', 'they are different colours'][kind];
        const num = [rr, rr + bb, mix][kind];
        const sol = [
          kind === 0 ? `$P(\\text{${c1}, ${c1}}) = ${fraw(a, N)} \\times ${fraw(a - 1, N - 1)} = ${fraw(rr, tot)}$.`
            : kind === 1 ? `$P(\\text{both ${c1}}) = ${fraw(a, N)} \\times ${fraw(a - 1, N - 1)} = ${fraw(rr, tot)}$ and $P(\\text{both ${c2}}) = ${fraw(b, N)} \\times ${fraw(b - 1, N - 1)} = ${fraw(bb, tot)}$.`
              : `$P(\\text{${c1} then ${c2}}) = ${fraw(a, N)} \\times ${fraw(b, N - 1)}$ and $P(\\text{${c2} then ${c1}}) = ${fraw(b, N)} \\times ${fraw(a, N - 1)}$, each $${fraw(a * b, tot)}$.`,
          `So the probability is $${fraw(num, tot)} = ${fx(num, tot)}$.`
        ];
        return {
          level: 2, calc: false,
          prompt: `A bag holds $${a}$ ${c1} and $${b}$ ${c2} beads. Two beads are taken out at random, one after the other, without replacement. What is the probability that ${ask}?`,
          answer: fans(num, tot),
          hint: 'Draw a tree. After the first bead the bag has one fewer bead, and maybe one fewer of that colour.',
          solution: sol
        };
      }
    },
    {
      // Expected value of a labelled die or spinner, and linearity for several of them.
      id: 'g-expect', level: 2,
      make(r) {
        const k = r.pick([4, 5, 6, 8]);
        const vals = Array.from({length: k}, () => r.int(0, 9));
        const S = vals.reduce((s, v) => s + v, 0);
        const n = r.int(1, 4);
        const thing = k === 6 ? 'a fair six-sided die' : `a fair spinner with $${k}$ equal sectors`;
        const what = k === 6 ? 'faces' : 'sectors';
        return {
          level: 2, calc: false,
          prompt: `The ${what} of ${thing} are labelled $${vals.join(', ')}$. ${n === 1 ? 'It is used once. What is the expected value of the number obtained?' : `It is used $${n}$ times and the numbers obtained are added. What is the expected total?`}`,
          answer: fans(n * S, k),
          hint: n === 1 ? 'Each label is equally likely: average them.' : 'Find the expected value of one go, then use linearity of expectation.',
          solution: [`One go: $E = \\frac{${vals.join(' + ')}}{${k}} = ${fraw(S, k)}$.`, n === 1 ? `So the expected value is $${fx(S, k)}$.` : `By linearity, $${n}$ goes have expected total $${n} \\times ${fraw(S, k)} = ${fx(n * S, k)}$.`]
        };
      }
    },
    {
      // First success on the k-th trial.
      id: 'g-first', level: 2,
      make(r) {
        const [m, thing, win] = r.pick([[2, 'A fair coin is tossed', 'a head'], [6, 'A fair die is rolled', 'a $6$'], [4, 'A fair spinner with $4$ equal sectors, one of them gold, is spun', 'gold'], [5, 'A fair spinner with $5$ equal sectors, one of them gold, is spun', 'gold'], [3, 'A card is drawn at random from three cards, one of them marked with a star, and put back. This is done', 'the star']]);
        const k = r.int(2, 5);
        const num = (m - 1) ** (k - 1), den = m ** k;
        return {
          level: 2, calc: false,
          prompt: `${thing} repeatedly. What is the probability that ${win} appears for the first time on go number $${k}$?`,
          answer: fans(num, den),
          hint: k === 2 ? 'The first go must fail, then the second succeeds.' : `The first $${k - 1}$ goes must all fail, then go $${k}$ succeeds.`,
          solution: [`Each go succeeds with probability $\\frac{1}{${m}}$, independently of the others.`, `${k === 2 ? 'Fail, then succeed' : `Fail $${k - 1}$ times, then succeed`}: $${k === 2 ? `\\frac{${m - 1}}{${m}}` : `\\left(\\frac{${m - 1}}{${m}}\\right)^{${k - 1}}`} \\times \\frac{1}{${m}} = ${fx(num, den)}$.`]
        };
      }
    },
    {
      // Geometric probability: lengths and areas.
      id: 'g-geom', level: 2,
      make(r) {
        const kind = r.int(0, 2);
        if (kind === 0) {
          const L = r.pick([10, 12, 20]), p = r.int(1, L / 2 - 1), q = r.int(p + 2, L - 1);
          const mid2 = p + q; // twice the midpoint
          return {
            level: 2, calc: false,
            prompt: `A point is chosen uniformly at random on the number line between $0$ and $${L}$. What is the probability that it is closer to $${p}$ than to $${q}$?`,
            answer: fans(mid2, 2 * L),
            hint: 'Find the point that is equally far from both numbers.',
            solution: [`The point is closer to $${p}$ exactly when it is less than the midpoint $${tex.num(mid2 / 2)}$.`, `So $P = \\frac{${tex.num(mid2 / 2)}}{${L}} = ${fx(mid2, 2 * L)}$.`]
          };
        }
        if (kind === 1) {
          const a = r.int(3, 8), b = r.int(1, a);
          return {
            level: 2, calc: false,
            prompt: `A point $(x, y)$ is chosen uniformly at random in the rectangle $0 \\le x \\le ${a}$, $0 \\le y \\le ${b}$. What is the probability that $y < x$?`,
            figure: rectFigure(a, b, [[0, 0], [a, 0], [a, b], [b, b]]),
            answer: fans(2 * a * b - b * b, 2 * a * b),
            hint: 'The points with $y \\ge x$ form a triangle. Find its area.',
            solution: [`The region $y \\ge x$ is the triangle with corners $(0, 0)$, $(${b}, ${b})$, $(0, ${b})$, of area $\\frac{${b * b}}{2}$.`, `So $P(y < x) = 1 - \\frac{${b * b}/2}{${a * b}} = ${fx(2 * a * b - b * b, 2 * a * b)}$.`]
          };
        }
        const a = r.int(3, 8), b = r.int(2, a), c = r.int(1, b);
        return {
          level: 2, calc: false,
          prompt: `A point $(x, y)$ is chosen uniformly at random in the rectangle $0 \\le x \\le ${a}$, $0 \\le y \\le ${b}$. What is the probability that $x + y < ${c}$?`,
          figure: rectFigure(a, b, [[0, 0], [c, 0], [0, c]]),
          answer: fans(c * c, 2 * a * b),
          hint: 'The region is a right-angled triangle in the corner.',
          solution: [`The points with $x + y < ${c}$ form a right-angled triangle with legs $${c}$, area $\\frac{${c * c}}{2}$ (it fits inside because $${c} \\le ${b}$).`, `The rectangle has area $${a * b}$, so $P = \\frac{${c * c}/2}{${a * b}} = ${fx(c * c, 2 * a * b)}$.`]
        };
      }
    },
    {
      // Alternating first-to-succeed game.
      id: 'g-alternate', level: 3,
      make(r) {
        const m = r.pick([2, 3, 4, 5, 6]), n = r.pick([2, 3, 4, 5, 6]);
        const desc = k => k === 2 ? 'a head on a fair coin' : k === 6 ? 'a $6$ on a fair die' : `gold on a fair spinner with $${k}$ equal sectors, one gold`;
        // P(A wins) = (1/m) / (1 − (m−1)(n−1)/(mn)) = n / (m + n − 1)
        return {
          level: 3, calc: false,
          prompt: `Amy and Ben take turns, Amy first. On each of her turns Amy wins if she gets ${desc(m)}; on each of his turns Ben wins if he gets ${desc(n)}. They continue until someone wins. What is the probability that Amy wins?`,
          answer: fans(n, m + n - 1),
          hint: 'Let $p$ be Amy’s chance. If both fail in the first round, the game is back where it started.',
          solution: [
            `Amy succeeds on a turn with probability $\\frac{1}{${m}}$, Ben with $\\frac{1}{${n}}$. Both fail in a round with probability $\\frac{${m - 1}}{${m}} \\cdot \\frac{${n - 1}}{${n}} = ${fx((m - 1) * (n - 1), m * n)}$.`,
            `So $p = \\frac{1}{${m}} + ${fx((m - 1) * (n - 1), m * n)}\\,p$, giving $${fx(m + n - 1, m * n)}\\,p = \\frac{1}{${m}}$.`,
            `Hence $p = ${fx(n, m + n - 1)}$.`
          ]
        };
      }
    },
    {
      // Bayes with two boxes.
      id: 'g-bayes', level: 3,
      make(r) {
        let a, b, c, d;
        do { a = r.int(1, 5); b = r.int(1, 5); c = r.int(1, 5); d = r.int(1, 5); } while (a * (c + d) === c * (a + b));
        const pa = [a, a + b], pb = [c, c + d];
        // P(A | red) = a/(a+b) / (a/(a+b) + c/(c+d)) = a(c+d) / (a(c+d) + c(a+b))
        const num = a * (c + d), den = a * (c + d) + c * (a + b);
        return {
          level: 3, calc: false,
          prompt: `Box $A$ holds $${a}$ red and $${b}$ blue ball${b > 1 ? 's' : ''}; box $B$ holds $${c}$ red and $${d}$ blue ball${d > 1 ? 's' : ''}. A fair coin decides which box to use, and one ball is drawn from it at random. The ball is red. What is the probability that box $A$ was used?`,
          answer: fans(num, den),
          hint: 'Compute $P(A \\text{ and red})$ and $P(B \\text{ and red})$; the condition keeps only these two routes.',
          solution: [
            `$P(A \\text{ and red}) = \\frac{1}{2} \\cdot ${fraw(...pa)}$ and $P(B \\text{ and red}) = \\frac{1}{2} \\cdot ${fraw(...pb)}$.`,
            `Given red, $P(A) = \\dfrac{${fraw(...pa)}}{${fraw(...pa)} + ${fraw(...pb)}}$; the halves cancel.`,
            `Multiply top and bottom by $${(a + b) * (c + d)}$: $\\dfrac{${num}}{${num} + ${c * (a + b)}} = ${fx(num, den)}$.`
          ]
        };
      }
    },
    {
      // Largest (or smallest) of n dice exactly k.
      id: 'g-max', level: 3,
      make(r) {
        const n = r.int(2, 4), big = r.chance(0.5);
        const k = big ? r.int(2, 6) : r.int(1, 5), kk = k;
        const hi = big ? k : 7 - k; // the number of faces allowed in the "all at most / all at least" event
        const num = hi ** n - (hi - 1) ** n, den = 6 ** n;
        const word = n === 2 ? 'Two' : n === 3 ? 'Three' : 'Four';
        return {
          level: 3, calc: false,
          prompt: `${word} fair dice are rolled. What is the probability that the ${big ? 'largest' : 'smallest'} number shown is exactly $${big ? k : kk}$?`,
          answer: fans(num, den),
          hint: big ? `"Largest exactly $${k}$" = "all at most $${k}$" minus "all at most $${k - 1}$".` : `"Smallest exactly $${kk}$" = "all at least $${kk}$" minus "all at least $${kk + 1}$".`,
          solution: [
            big ? `$P(\\text{all} \\le ${k}) = \\frac{${k}^{${n}}}{6^{${n}}}$ and $P(\\text{all} \\le ${k - 1}) = \\frac{${k - 1}^{${n}}}{6^{${n}}}$.`
              : `$P(\\text{all} \\ge ${kk}) = \\frac{${hi}^{${n}}}{6^{${n}}}$ and $P(\\text{all} \\ge ${kk + 1}) = \\frac{${hi - 1}^{${n}}}{6^{${n}}}$.`,
            `The difference is $\\frac{${hi ** n} - ${(hi - 1) ** n}}{${den}} = ${fx(num, den)}$.`
          ]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Count, then divide',
        layout: 'board',
        beats: [
          {say: 'Most contest probability is counting in disguise. Find equally likely outcomes, count the ones you want, and divide by the total.',
            do: [{title: 'Probability & expected value'}, {math: 'P(E) = \\dfrac{\\#\\text{favourable}}{\\#\\text{total}}', id: 'def'}, {box: 'def'}]},
          {say: 'Two dice. Use the thirty six ordered pairs, because those really are equally likely. A total of eight happens five ways.',
            do: [{math: '(2,6),\\,(3,5),\\,(4,4),\\,(5,3),\\,(6,2)', id: 'l'}, {math: 'P(\\text{total } 8) = \\tfrac{5}{36}', id: 'p8'}]},
          {say: 'At least one six in two rolls? Go backwards. No six has probability five sixths times five sixths, twenty five over thirty six.',
            do: [{clear: 'board'}, {math: 'P(\\text{no six}) = \\tfrac{5}{6} \\times \\tfrac{5}{6} = \\tfrac{25}{36}', id: 'n'}]},
          {say: 'So at least one six is one minus that: eleven thirty sixths.',
            do: [{math: 'P(\\text{at least one six}) = 1 - \\tfrac{25}{36} = \\tfrac{11}{36}', id: 'a'}, {box: 'a'}]}
        ]
      },
      {
        chapter: 'Trees and dependent events',
        layout: 'split',
        figure: {view: [-0.2, 8.6, 0, 6.3], equal: true},
        beats: [
          {say: 'A bag has three red and two blue counters. Take two without putting the first back. The first is red with probability three fifths.',
            do: [{title: 'Without replacement'}, {draw: treeFirst(BAG_TREE)}]},
          {say: 'The second draw depends on the first. After a red, two of the four left are red. After a blue, three of the four are red.',
            do: [{draw: [...treeSecond(BAG_TREE, 0), ...treeSecond(BAG_TREE, 1)]}]},
          {say: 'What is the chance both are the same colour? Multiply along each branch. Red red is three fifths times two quarters, six twentieths.',
            do: [{highlight: 'b0'}, {highlight: 'b0u'}, {math: 'P(RR) = \\tfrac{3}{5} \\times \\tfrac{2}{4} = \\tfrac{6}{20}', id: 'rr'}]},
          {say: 'Blue blue is two fifths times one quarter, two twentieths.',
            do: [{highlight: 'b1'}, {highlight: 'b1d'}, {math: 'P(BB) = \\tfrac{2}{5} \\times \\tfrac{1}{4} = \\tfrac{2}{20}', id: 'bb'}]},
          {say: 'The two routes cannot both happen, so add them. Eight twentieths, which is two fifths.',
            do: [{math: 'P(\\text{same}) = \\tfrac{8}{20} = \\tfrac{2}{5}', id: 's'}, {box: 's'}]}
        ]
      },
      {
        chapter: 'Given that',
        layout: 'split',
        figure: {view: [0, 7, 0, 7], equal: true},
        beats: [
          {say: 'Here are all thirty six outcomes for two dice, as a grid. Across is the first die, up is the second.',
            do: [{title: 'Conditional probability'}, {draw: diceGrid()}]},
          {say: 'Now you are told that at least one die shows a six. Only the top row and the right hand column survive. That is eleven outcomes.',
            do: [{draw: [...DIE.map(a => ({point: [a, 6], color: 'yellow'})), ...[1, 2, 3, 4, 5].map(b => ({point: [6, b], color: 'yellow'}))]}, {math: '\\#\\{\\text{at least one } 6\\} = 11', id: 'c'}]},
          {say: 'Which of those have a total of at least ten? Six four, four six, six five, five six, and six six. Five of them.',
            do: [{draw: [[6, 4], [4, 6], [6, 5], [5, 6], [6, 6]].map(p => ({point: p, color: 'green'}))}]},
          {say: 'So the probability is five elevenths. Given that means you divide by the outcomes in the condition, not by thirty six.',
            do: [{math: 'P(\\text{total} \\ge 10 \\mid \\text{a } 6) = \\tfrac{5}{11}', id: 'g'}, {box: 'g'}]},
          {say: 'In symbols, the probability of A given B is the probability of both, divided by the probability of B.',
            do: [{math: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}', id: 'f'}]}
        ]
      },
      {
        chapter: 'Probability as area',
        layout: 'split',
        figure: {view: [-1.2, 6.6, -1, 6.6], equal: true},
        beats: [
          {say: 'Alex and Bea each turn up at a random moment in the same hour, and each waits fifteen minutes. What is the chance they meet?',
            do: [{title: 'Geometric probability'}, {draw: meetSquare()}]},
          {say: 'The two arrival times make a random point in a sixty by sixty square. So probability is area.',
            do: [{text: 'Random point in a square: $P = $ area $\\div$ total area.'}]},
          {say: 'They meet when the times differ by at most fifteen minutes. That is a band along the diagonal.',
            do: [{draw: meetBand}, {math: '|x - y| \\le 15', id: 'band'}]},
          {say: 'It is easier to measure what is left: two corner triangles with legs of forty five. Together they make a forty five by forty five square.',
            do: [{draw: meetCorners}, {math: '2 \\times \\tfrac{1}{2} \\times 45^2 = 45^2', id: 'cor'}]},
          {say: 'As a fraction of the whole, that is three quarters squared, nine sixteenths. So they meet with probability seven sixteenths.',
            do: [{math: 'P = 1 - \\left(\\tfrac{45}{60}\\right)^2 = 1 - \\tfrac{9}{16} = \\tfrac{7}{16}', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Expected value',
        layout: 'board',
        beats: [
          {say: 'Expected value is the long run average. For a fair die, add the faces and divide by six. Twenty one over six, which is seven halves.',
            do: [{clear: 'board'}, {title: 'Expected value'}, {math: 'E = \\dfrac{1 + 2 + 3 + 4 + 5 + 6}{6} = \\dfrac{7}{2}', id: 'd'}]},
          {say: 'The best fact in the subject: expectation is linear. The expected value of a sum is the sum of the expected values, even when the parts depend on each other.',
            do: [{math: 'E[X + Y] = E[X] + E[Y]', id: 'lin'}, {box: 'lin'}]},
          {say: 'So ten dice have expected total ten times seven halves, which is thirty five. No distribution needed.',
            do: [{math: 'E[\\text{total of } 10 \\text{ dice}] = 10 \\times \\tfrac{7}{2} = 35', id: 'ten'}]},
          {say: 'Three boys and three girls line up at random. How many boy girl neighbours do we expect? Give each of the five neighbouring pairs an indicator.',
            do: [{clear: 'board'}, {text: '$5$ neighbouring pairs; each is mixed with probability $\\tfrac{3}{5}$.'}, {math: 'E = 5 \\times \\tfrac{3}{5} = 3', id: 'bg'}, {box: 'bg'}]},
          {say: 'Your turn. Twelve dice are rolled. What is the expected number of sixes?',
            do: [{clear: 'board'}, {text: '$12$ dice. Expected number of sixes?'}, {try: 'Twelve fair dice are rolled. What is the expected number of sixes?', seconds: 7}]},
          {say: 'Each die is a six with probability one sixth. Twelve times one sixth is two.',
            do: [{answer: '$12 \\times \\tfrac{1}{6} = 2$'}]}
        ]
      },
      {
        chapter: 'States and recursion',
        layout: 'board',
        beats: [
          {say: 'Amy and Ben take turns rolling a die, Amy first. The first to roll a six wins. The game could last for ever, so do not add up an endless list.',
            do: [{clear: 'board'}, {title: 'First to roll a six'}, {text: 'Let $p = P(\\text{Amy wins})$.', tone: 'accent'}]},
          {say: 'Look one round ahead. Amy wins straight away with probability one sixth.',
            do: [{math: '\\tfrac{1}{6}\\;\\text{(Amy rolls a } 6)', id: 'now'}]},
          {say: 'Or both miss, with probability twenty five thirty sixths. Then it is Amy’s turn again, exactly as at the start. So from there she wins with probability p.',
            do: [{math: 'p = \\tfrac{1}{6} + \\tfrac{25}{36}\\,p', id: 'eq'}, {box: 'eq'}]},
          {say: 'Solve. Eleven thirty sixths of p equals one sixth, so p is six elevenths. A little better than a half, for going first.',
            do: [{math: '\\tfrac{11}{36}\\,p = \\tfrac{1}{6} \\;\\Rightarrow\\; p = \\tfrac{6}{11}', id: 'sol'}, {box: 'sol'}]},
          {say: 'The same trick finds waiting times. Waiting for two heads in a row takes six tosses on average.',
            do: [{math: 'e_0 = 1 + \\tfrac{1}{2}e_1 + \\tfrac{1}{2}e_0,\\quad e_1 = 1 + \\tfrac{1}{2}e_0 \\;\\Rightarrow\\; e_0 = 6', id: 'hh'}]}
        ]
      },
      {
        chapter: 'A common trap',
        layout: 'board',
        beats: [
          {say: 'Toss two coins. Someone says there are three outcomes, two heads, two tails, or one of each, so one of each is one third.',
            do: [{clear: 'board'}, {title: 'Are they equally likely?'}, {math: 'P(\\text{one of each}) = \\tfrac{1}{3}', id: 'w', note: 'wrong'}, {strike: 'w'}]},
          {say: 'Those three are not equally likely. Label the coins. Heads tails and tails heads are different outcomes.',
            do: [{math: 'HH,\\; \\cyellow{HT},\\; \\cyellow{TH},\\; TT', id: 'four'}]},
          {say: 'So one of each is two out of four, which is a half. Label identical objects before you count.',
            do: [{math: 'P(\\text{one of each}) = \\tfrac{2}{4} = \\tfrac{1}{2}', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Count equally likely outcomes, and use the complement for at least one. Multiply along tree branches, and add separate routes.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$P = $ favourable $\\div$ total; at least one $= 1 - $ none.', 'Trees: multiply along, add across.']}]},
          {say: 'Given that means shrink the sample space. Random points mean areas.',
            do: [{list: ['$P(A \\mid B) = P(A \\cap B) / P(B)$', 'Geometric: area $\\div$ area.']}]},
          {say: 'Expectation is linear, so break counts into indicators. And when a game can repeat, call the answer p and look one step ahead.',
            do: [{list: ['$E[X+Y] = E[X] + E[Y]$, always.', 'Recursion: $p = P(\\text{now}) + P(\\text{restart})\\,p$.']}]}
        ]
      }
    ]
  }
};
