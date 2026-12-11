// The pigeonhole principle (Vertex Senior): the basic and generalised principle (⌈N/k⌉), worst-case thinking
// for “the least number that guarantees …”, socks and gloves with limited supply, choosing the boxes (pairs
// with a fixed sum, remainders, odd parts, prefix sums), points in a square or triangle, column patterns,
// Erdős–Szekeres in its (r − 1)(s − 1) + 1 form, and the handshake lemma that two people at any party shook
// the same number of hands. Every typed answer is a minimum (or a guaranteed count); the proof that it is
// sharp, a worst case that just fails, is part of each solution.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const ceilDiv = (a, b) => Math.ceil(a / b);
/** Pigeonhole boxes for a choose-from-{1..N} problem with a target pair sum S: the pairs and the loners. */
function sumBoxes(N, S) {
  const pairs = [], loners = [];
  for (let a = 1; a <= N; a++) {
    const b = S - a;
    if (b >= 1 && b <= N && b !== a) { if (a < b) pairs.push([a, b]); }
    else loners.push(a);
  }
  return {pairs, loners};
}
/** Largest subset of {1..N} with no two numbers differing by exactly k (chains a, a + k, a + 2k, …). */
function noDiff(N, k) {
  let s = 0;
  const chains = [];
  for (let r = 1; r <= k; r++) {
    const L = Math.floor((N - r) / k) + 1;
    chains.push(L);
    s += Math.ceil(L / 2);
  }
  return {max: s, chains};
}
/** A row of k boxes of width w for split-layout figures. */
const boxRow = (k, w = 1.8, gap = 0.4, h = 1.6, y = 0, labels = []) =>
  Array.from({length: k}, (_, i) => ({rect: [[i * (w + gap), y], w, h], id: `b${i}`, color: 'muted', ...(labels[i] ? {label: labels[i]} : {})}));
const SOCKS = ['red', 'blue', 'green', 'grey', 'black', 'white'];

export default {
  id: 'co-pigeonhole',
  title: 'The pigeonhole principle',
  unit: 'combinatorics',
  tier: 'advanced',
  requires: ['pr-strategies'],
  contests: ['UKMT Senior', 'AMC 10', 'AMC 12', 'BMO1'],
  summary: 'If more objects than boxes are shared out, some box gets two: choose the boxes cleverly and this proves that something must happen.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Put five pigeons into four holes and some hole holds two pigeons. That sounds too obvious to be useful, yet it proves facts that no amount of calculation could: two Londoners have exactly the same number of hairs, two guests at any party shook the same number of hands, and some block of consecutive terms of any list of $n$ integers adds up to a multiple of $n$. The skill is choosing the holes.',
    sections: [
      {
        title: 'The basic principle and the worst case',
        body: [
          '**Pigeonhole principle.** If $n + 1$ objects are placed in $n$ boxes, at least one box contains at least two objects. (If every box had at most one, there would be at most $n$ objects.)',
          'Contest questions ask for the **least number that guarantees** something. Answer them by imagining the unluckiest possible draw, the **worst case**, which avoids the goal for as long as it can. The answer is one more than the size of the worst case.',
          'Drawing socks from a drawer with $3$ colours in the dark, the worst case is one sock of each colour. So $3$ socks may fail and $4$ socks guarantee a matching pair. Both halves matter: show that $4$ always works (pigeonhole) **and** that $3$ can fail (an example).'
        ],
        tip: 'A “least number” answer has two parts: a proof that it is enough, and an example showing that one fewer is not.'
      },
      {
        title: 'The generalised principle',
        body: [
          'If $N$ objects go into $k$ boxes, some box contains at least $\\lceil N/k \\rceil$ objects, where $\\lceil x \\rceil$ means $x$ rounded **up** to a whole number. If every box had at most $\\lceil N/k \\rceil - 1$, the total would be less than $N$.',
          'Turned round: to **guarantee** that some box holds at least $r$ objects, you need $k(r - 1) + 1$ objects. With $k(r - 1)$ you could put exactly $r - 1$ in every box.',
          'Supply can be limited. With $3$ red, $9$ blue and $9$ green socks, the worst case for “five of one colour” takes all $3$ reds and $4$ of each other colour: $11$ socks, so $12$ guarantee it, fewer than $3 \\times 4 + 1 = 13$.'
        ],
        formula: 'N \\text{ objects}, \\ k \\text{ boxes} \\;\\Rightarrow\\; \\text{some box has} \\ge \\left\\lceil \\frac{N}{k} \\right\\rceil',
        tip: 'Gloves and shoes are not socks: a left and a right are different, so the worst case for $n$ pairs is all $n$ left gloves.'
      },
      {
        title: 'Choosing the boxes',
        body: [
          'The art is to invent boxes so that **two objects in one box** is exactly what you want to prove.',
          '**Pairs with a fixed sum.** From $\\{1, 2, \\dots, 20\\}$, any $11$ numbers include two with sum $21$: use the $10$ boxes $\\{1, 20\\}, \\{2, 19\\}, \\dots, \\{10, 11\\}$.',
          '**Remainders.** Among any $n + 1$ integers, two leave the same remainder on division by $n$, so their difference is a multiple of $n$.',
          '**Odd parts.** Write each of $1, \\dots, 2n$ as $2^a \\times m$ with $m$ odd. There are only $n$ odd parts, so any $n + 1$ of the numbers include two with the same odd part, and the smaller divides the larger.',
          '**Prefix sums.** For integers $a_1, \\dots, a_n$ look at $S_1 = a_1$, $S_2 = a_1 + a_2$, …, $S_n$. Either one is a multiple of $n$, or two of them share a remainder among the $n - 1$ non-zero ones, and their difference, a block $a_{i+1} + \\dots + a_j$, is a multiple of $n$.'
        ]
      },
      {
        title: 'Geometry: points and regions',
        body: [
          'To show two of several points are close, cut the region into pieces that are small. Five points in a $2 \\times 2$ square: cut it into four $1 \\times 1$ squares; two points share a small square, so they are at most its diagonal $\\sqrt{2}$ apart.',
          'Again check sharpness: the four corners of the big square are $2$ apart, so four points are not enough. The pieces can be any shape: an equilateral triangle of side $2$ splits into four triangles of side $1$.'
        ]
      },
      {
        title: 'Hidden pigeonholes',
        body: [
          '**The handshake lemma.** At any party of $n \\ge 2$ people, two people shook the same number of hands. The possible counts are $0, 1, \\dots, n - 1$: that is $n$ boxes for $n$ people. But $0$ and $n - 1$ cannot both occur (someone who shook everyone’s hand rules out someone who shook nobody’s), so only $n - 1$ boxes are really available.',
          '**Erdős–Szekeres.** Any sequence of $(r - 1)(s - 1) + 1$ distinct numbers contains an increasing run of length $r$ or a decreasing run of length $s$ (not necessarily consecutive terms). Label each term with the length of the longest increasing run ending there; if no label reaches $r$, there are only $r - 1$ labels, so some label is shared by $s$ terms, and those terms must be decreasing.'
        ],
        formula: '(r - 1)(s - 1) + 1'
      }
    ],
    keyFacts: [
      {label: 'Basic principle', tex: 'n + 1 \\text{ objects in } n \\text{ boxes} \\Rightarrow \\text{a box with } 2'},
      {label: 'Generalised principle', tex: '\\left\\lceil \\tfrac{N}{k} \\right\\rceil'},
      {label: 'Least number to guarantee $r$ in one of $k$ boxes', tex: 'k(r - 1) + 1'},
      {label: 'Gloves: least number for $k$ matching pairs from $n$ different pairs', tex: 'n + k'},
      {label: 'Erdős–Szekeres: increasing of length $r$ or decreasing of length $s$', tex: '(r - 1)(s - 1) + 1'},
      {label: 'Among $n + 1$ integers, two differ by a multiple of $n$', tex: 'a \\equiv b \\pmod n \\Rightarrow n \\mid a - b'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Gloves in the dark',
      level: 1,
      question: 'A drawer holds $6$ different pairs of gloves ($12$ gloves, each pair a left and a right). In the dark, what is the least number of gloves you must take to be sure of a matching pair?',
      steps: [
        {text: 'Think of the worst case: the unluckiest draw that avoids a matching pair for as long as possible. It is all six left gloves, one from each pair.', tex: '6 \\text{ gloves, no pair}'},
        {text: 'So $6$ is not enough. Now show that $7$ always works: use the $6$ pairs as boxes. Seven gloves in six boxes put two gloves in one box, and two gloves from the same pair are a left and a right of that pair.', tex: '7 > 6 \\Rightarrow \\text{a box holds } 2'},
        {text: 'Both halves are needed: $6$ can fail, $7$ cannot.'}
      ],
      answer: '$7$ gloves'
    },
    {
      title: 'The generalised principle',
      level: 1,
      question: 'A school has $2025$ pupils. What is the largest number $k$ for which you can be certain that some $k$ pupils share a birthday (the same day and month)?',
      steps: [
        {text: 'The boxes are the $366$ possible birthdays, including 29 February. Share $2025$ pupils among $366$ boxes.'},
        {text: 'If every birthday had at most $5$ pupils there would be at most $366 \\times 5 = 1830 < 2025$ pupils, so some birthday has at least $6$.', tex: '\\left\\lceil \\frac{2025}{366} \\right\\rceil = 6'},
        {text: 'We cannot promise $7$: spread the pupils with $5$ or $6$ on each day ($2025 = 366 \\times 5 + 195$) and no day has $7$.'}
      ],
      answer: '$k = 6$'
    },
    {
      title: 'Choosing the right boxes',
      level: 2,
      question: 'What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, 20\\}$ to be sure that two of them add up to $21$?',
      steps: [
        {text: 'Make the boxes the pairs that add up to $21$. Every number from $1$ to $20$ is in exactly one of them.', tex: '\\{1, 20\\}, \\{2, 19\\}, \\dots, \\{10, 11\\}: \\ 10 \\text{ boxes}'},
        {text: 'If you choose $11$ numbers, two land in the same box, and the two numbers in a box add up to $21$.'},
        {text: 'Ten is not enough: $1, 2, \\dots, 10$ has no two adding to $21$, because the largest sum is $9 + 10 = 19$.'}
      ],
      answer: '$11$'
    },
    {
      title: 'Prefix sums',
      level: 3,
      question: 'Show that from any $7$ integers $a_1, a_2, \\dots, a_7$ you can pick a block of consecutive ones, $a_i + a_{i+1} + \\dots + a_j$, whose sum is a multiple of $7$.',
      steps: [
        {text: 'Consider the $7$ running totals: they are the objects.', tex: 'S_1 = a_1, \\ S_2 = a_1 + a_2, \\ \\dots, \\ S_7 = a_1 + \\dots + a_7'},
        {text: 'If some $S_j$ is a multiple of $7$, the block $a_1 + \\dots + a_j$ works and we are done.'},
        {text: 'Otherwise every $S_j$ has a remainder $1, 2, \\dots, 6$ on division by $7$. Seven totals and only six remainders: two totals $S_i$ and $S_j$ (with $i < j$) share a remainder.'},
        {text: 'Their difference is a multiple of $7$, and the difference is exactly a block of consecutive terms.', tex: 'S_j - S_i = a_{i+1} + a_{i+2} + \\dots + a_j'}
      ],
      answer: 'A block with sum divisible by $7$ always exists. (Six terms are not always enough: six $1$s have block sums $1$ to $6$ only.)'
    },
    {
      title: 'The handshake lemma',
      level: 2,
      question: 'At a party of $15$ people, some pairs shake hands (each pair at most once). Prove that two people shook the same number of hands.',
      steps: [
        {text: 'Each person shook between $0$ and $14$ hands: that looks like $15$ boxes for $15$ people, which is not enough.'},
        {text: 'But the boxes $0$ and $14$ cannot both be used. A person with $14$ handshakes shook everyone’s hand, so nobody can have $0$.'},
        {text: 'So the $15$ people use at most $14$ boxes, either $0$ to $13$ or $1$ to $14$, and two people share a box.', tex: '15 \\text{ people}, \\ 14 \\text{ boxes}'}
      ],
      answer: 'Two people always shook the same number of hands.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'With $3$ colours of socks you need $3$ socks to be sure of a pair.',
      right: 'You need $4$: the worst case is one of each colour.',
      why: 'The answer to a “guarantee” question is one more than the largest draw that fails. Three socks can be red, blue and green.'
    },
    {
      wrong: '$24$ people and $12$ months: some month has at least $\\lfloor 24/12 \\rfloor + 1 = 3$ people.',
      right: 'Some month has at least $\\lceil 24/12 \\rceil = 2$ people, and two in every month shows $3$ is not guaranteed.',
      why: 'Use $\\lceil N/k \\rceil$. The shortcut “divide, round down, add one” is wrong whenever $k$ divides $N$ exactly.'
    },
    {
      wrong: 'A drawer holds $10$ identical pairs of black gloves. They are all one colour, so any $2$ gloves make a pair.',
      right: 'The worst case is all $10$ left gloves, so you need $11$ gloves to be sure of a left and a right.',
      why: 'Two socks of one colour always match, but two gloves match only if one is left and one is right. Choose boxes that really mean “match”: here the boxes are “left” and “right”, and the worst case fills only one of them.'
    },
    {
      wrong: '$3$ red, $9$ blue, $9$ green socks: to be sure of $5$ of one colour you need $3 \\times 4 + 1 = 13$.',
      right: 'The worst case is $3 + 4 + 4 = 11$ socks, so $12$ is enough.',
      why: 'The formula $k(r - 1) + 1$ assumes every box can hold $r - 1$. With only $3$ reds, the worst case cannot take $4$ of them.'
    },
    {
      wrong: 'From $\\{1, \\dots, 20\\}$ choose $11$ numbers: by pigeonhole on odd and even, two have the same parity, so two add up to $21$.',
      right: 'Use the boxes $\\{1, 20\\}, \\dots, \\{10, 11\\}$, where sharing a box means summing to $21$.',
      why: 'Pigeonhole only tells you two objects share a box. It proves your goal only if sharing a box forces the goal. Two odd numbers add up to an even number, never to $21$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'p1', level: 1, calc: false,
      prompt: 'What is the least number of people needed to be sure that at least two of them were born in the same month?',
      answer: {type: 'number', value: 13},
      hint: 'There are $12$ months. What is the worst case?',
      solution: ['Twelve people could be born in twelve different months, so $12$ is not enough.', 'With $13$ people and $12$ months, some month has at least two people.', 'So the answer is $13$.']
    },
    {
      id: 'p2', level: 1, calc: false,
      prompt: 'A drawer contains $7$ black, $5$ white and $4$ grey socks. In the dark, what is the least number of socks you must take to be sure of two socks of the same colour?',
      answer: {type: 'number', value: 4},
      hint: 'The numbers of each colour do not matter much. How many colours are there?',
      solution: ['The worst case is one sock of each of the $3$ colours.', 'A fourth sock must match one of them (four socks, three colour boxes).', 'So $4$ socks are needed.']
    },
    {
      id: 'p3', level: 1, calc: false,
      prompt: 'A box holds $8$ different pairs of shoes, all mixed up. What is the least number of shoes you must take without looking to be sure of getting a matching pair?',
      answer: {type: 'number', value: 9},
      hint: 'A left shoe only matches the right shoe of the same pair. What is the unluckiest draw?',
      solution: ['You could take all $8$ left shoes without a match.', 'With $9$ shoes, use the $8$ pairs as boxes: two shoes share a box, and they must be the left and right of that pair.', 'So the answer is $9$.']
    },
    {
      id: 'p4', level: 1, calc: false,
      prompt: 'A school puts its $100$ pupils into $7$ houses. What is the largest number $k$ such that some house is certain to have at least $k$ pupils?',
      answer: {type: 'number', value: 15},
      hint: 'Divide $100$ by $7$ and round the right way.',
      solution: ['If every house had at most $14$ pupils, there would be at most $7 \\times 14 = 98 < 100$.', 'So some house has at least $\\lceil 100/7 \\rceil = 15$ pupils.', 'Houses of sizes $15, 15, 14, 14, 14, 14, 14$ show that $16$ is not certain.']
    },
    {
      id: 'p5', level: 1, calc: false,
      prompt: 'What is the least number of integers you must choose to be sure that two of them differ by a multiple of $5$?',
      answer: {type: 'number', value: 6},
      hint: 'Use the remainders on division by $5$ as boxes.',
      solution: ['There are $5$ possible remainders: $0, 1, 2, 3, 4$.', 'With $6$ integers, two share a remainder, and then their difference is a multiple of $5$.', '$0, 1, 2, 3, 4$ shows that $5$ integers are not enough.']
    },
    {
      id: 'p6', level: 2, calc: false,
      prompt: 'A bag contains $3$ red, $9$ blue, $9$ green and $9$ yellow balls. What is the least number of balls you must take, without looking, to be sure of having $5$ balls of the same colour?',
      answer: {type: 'number', value: 16},
      hint: 'In the worst case you take as many of each colour as you can without reaching $5$. There are only $3$ reds.',
      solution: ['The worst case takes all $3$ reds and $4$ of each other colour: $3 + 4 + 4 + 4 = 15$ balls, with no colour five times.', 'Any further ball is blue, green or yellow and makes five of that colour.', 'So the answer is $16$ (not $4 \\times 4 + 1 = 17$, because the reds run out).']
    },
    {
      id: 'p7', level: 2, calc: false,
      prompt: 'What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, 30\\}$ to be sure that two of the chosen numbers add up to $31$?',
      answer: {type: 'number', value: 16},
      hint: 'Group the numbers into pairs that add up to $31$.',
      solution: ['The pairs $\\{1, 30\\}, \\{2, 29\\}, \\dots, \\{15, 16\\}$ are $15$ boxes covering every number once.', 'With $16$ numbers, two are in the same box and add up to $31$.', '$1, 2, \\dots, 15$ shows that $15$ numbers are not enough.']
    },
    {
      id: 'p8', level: 2, calc: false,
      prompt: 'What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, 50\\}$ to be sure that two of the chosen numbers are consecutive?',
      answer: {type: 'number', value: 26},
      hint: 'Use the boxes $\\{1, 2\\}, \\{3, 4\\}, \\dots$. What set avoids consecutive numbers?',
      solution: ['The $25$ boxes $\\{1, 2\\}, \\{3, 4\\}, \\dots, \\{49, 50\\}$ each hold two consecutive numbers.', 'With $26$ numbers chosen, two share a box, so they are consecutive.', 'The $25$ odd numbers $1, 3, \\dots, 49$ contain no two consecutive numbers, so $25$ is not enough.']
    },
    {
      id: 'p9', level: 2, calc: false,
      prompt: 'A market has $150$ crates of oranges. Each crate contains at least $31$ and at most $50$ oranges. What is the largest number $k$ such that you can be sure at least $k$ crates contain the same number of oranges?',
      answer: {type: 'number', value: 8},
      hint: 'How many different numbers of oranges are possible? Those are the boxes.',
      solution: ['A crate can hold $31, 32, \\dots, 50$ oranges: $50 - 31 + 1 = 20$ possible counts.', 'With $150$ crates in $20$ boxes, some box has at least $\\lceil 150/20 \\rceil = \\lceil 7.5 \\rceil = 8$ crates.', 'Ten counts with $8$ crates and ten with $7$ make $150$, so $9$ is not certain.']
    },
    {
      id: 'p10', level: 2, calc: false,
      prompt: 'Points are placed inside or on an equilateral triangle of side $2$. What is the least number of points that guarantees two of them are at distance at most $1$ from each other?',
      figure: {view: [-0.3, 2.3, -0.3, 2], equal: true, items: [
        {poly: [[0, 0], [2, 0], [1, 1.732]], color: 'blue'},
        {poly: [[1, 0], [1.5, 0.866], [0.5, 0.866]], color: 'muted'}
      ]},
      answer: {type: 'number', value: 5},
      hint: 'Join the midpoints of the sides. Then look for $4$ points that are all more than $1$ apart.',
      solution: ['Joining the midpoints cuts the triangle into $4$ equilateral triangles of side $1$; any two points in one of them are at most $1$ apart.', 'With $5$ points, two lie in the same small triangle.', 'Four points can fail: the three corners are $2$ apart, and the centre is $\\tfrac{2}{\\sqrt{3}} \\approx 1.15$ from each corner. So the answer is $5$.']
    },
    {
      id: 'p11', level: 2, calc: false,
      prompt: 'Each square of a $3 \\times n$ grid (three rows, $n$ columns) is coloured red or blue. What is the least $n$ that guarantees two columns are coloured identically?',
      answer: {type: 'number', value: 9},
      hint: 'How many different ways are there to colour a single column?',
      solution: ['A column has $3$ squares, each with $2$ choices: $2^3 = 8$ patterns.', 'With $9$ columns, two must share a pattern.', 'Eight columns can use all $8$ different patterns, so the answer is $9$.']
    },
    {
      id: 'p12', level: 2, calc: false,
      prompt: 'At a party of $15$ people, some pairs shake hands, each pair at most once. Which statement must be true?',
      answer: {type: 'mcq', choices: ['Two people shook the same number of hands', 'Someone shook hands with everybody', 'Somebody shook no hands at all', 'Someone shook exactly $7$ hands'], correct: 0,
        why: {1: 'If nobody shakes hands at all, nobody shook everyone’s hand.',
          2: 'If everybody shakes hands with everybody, nobody has $0$ handshakes.',
          3: 'If nobody shakes hands, everyone has $0$; no count of $7$ is forced.'}},
      hint: 'The counts run from $0$ to $14$. Can $0$ and $14$ both occur?',
      solution: ['Each person shook $0$ to $14$ hands.', 'If somebody shook $14$ hands, nobody shook $0$, so at most $14$ of these counts occur.', 'Fifteen people and at most $14$ counts: two people share a count (the handshake lemma).']
    },
    {
      id: 'p13', level: 3, calc: false,
      prompt: 'What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, 100\\}$ to be sure that one of the chosen numbers divides another?',
      answer: {type: 'number', value: 51},
      hint: 'Write each number as $2^a \\times m$ with $m$ odd, and use the odd part $m$ as the box.',
      solution: ['Every number from $1$ to $100$ is $2^a \\times m$ with $m$ odd, and $m$ is one of the $50$ odd numbers $1, 3, \\dots, 99$.', 'With $51$ numbers, two share an odd part: $2^a m$ and $2^b m$ with $a < b$, and the first divides the second.', 'The $50$ numbers $51, 52, \\dots, 100$ have no divisor pair (the smallest proper multiple of $51$ is $102$), so $50$ are not enough.']
    },
    {
      id: 'p14', level: 3, calc: false,
      prompt: 'What is the least $n$ such that every sequence of $n$ distinct real numbers contains an increasing subsequence of length $5$ or a decreasing subsequence of length $5$? (The terms of a subsequence need not be next to each other.)',
      answer: {type: 'number', value: 17},
      hint: 'Label each term with the length of the longest increasing subsequence ending at it.',
      solution: ['Suppose there is no increasing subsequence of length $5$. Then every label is $1, 2, 3$ or $4$.', 'With $17$ terms and $4$ labels, some label is shared by $\\lceil 17/4 \\rceil = 5$ terms. If an earlier one were smaller than a later one, the later label would be bigger, so these $5$ terms decrease.', 'For $16$ terms, four decreasing blocks such as $4, 3, 2, 1, \\ 8, 7, 6, 5, \\ 12, 11, 10, 9, \\ 16, 15, 14, 13$ have no monotone run of $5$. So $n = 17$ (this is Erdős–Szekeres: $(5 - 1)(5 - 1) + 1$).']
    },
    {
      id: 'p15', level: 3, calc: false,
      prompt: 'What is the least $m$ such that from any $m$ integers you can always choose some of them (at least one) whose sum is divisible by $10$?',
      answer: {type: 'number', value: 10},
      hint: 'Look at the running totals $a_1$, $a_1 + a_2$, … and their remainders on division by $10$.',
      solution: ['Nine $1$s fail: any choice of them sums to between $1$ and $9$.', 'With $10$ integers, take the $10$ running totals. If one is a multiple of $10$, done.', 'If not, they use only the remainders $1$ to $9$, so two share a remainder, and the block of terms between them sums to a multiple of $10$. So $m = 10$.']
    },
    {
      id: 'p16', level: 3, calc: false,
      prompt: 'What is the least number of integers you must choose to be sure that two of them have a sum or a difference divisible by $10$?',
      answer: {type: 'number', value: 7},
      hint: 'Group the remainders mod $10$ into boxes so that two numbers in the same box have sum or difference divisible by $10$.',
      solution: ['Use the $6$ boxes of remainders $\\{0\\}, \\{5\\}, \\{1, 9\\}, \\{2, 8\\}, \\{3, 7\\}, \\{4, 6\\}$.', 'Two numbers in the same box either share a remainder (difference divisible by $10$) or have remainders adding to $10$ (sum divisible by $10$). So $7$ numbers are enough.', 'The six numbers $0, 1, 2, 3, 4, 5$ have all sums and differences between $1$ and $9$, so $6$ are not enough.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Least number of draws for r of one colour, with a limited supply of some colours
      id: 'g-socks', level: 2,
      make(r) {
        const k = r.int(3, 4);
        const cols = r.pickN(SOCKS, k);
        const want = r.int(2, 5);
        let counts;
        do { counts = cols.map(() => r.int(2, 12)); } while (!counts.some(c => c >= want) || counts.every(c => c >= want - 1) && r.chance(0.4));
        const worst = counts.map(c => Math.min(c, want - 1));
        const W = worst.reduce((a, b) => a + b, 0);
        const [thing, place] = r.pick([['socks', 'A drawer contains'], ['marbles', 'A bag contains'], ['sweets', 'A jar contains']]);
        const list = cols.map((c, i) => `$${counts[i]}$ ${c}`);
        const listText = list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
        return {
          calc: false,
          prompt: `${place} ${listText} ${thing}. Without looking, what is the least number of ${thing} you must take to be sure of having $${want}$ ${thing} of the same colour?`,
          answer: {type: 'number', value: W + 1},
          hint: `Find the worst case: take as many of each colour as you can without reaching $${want}$ of any colour.`,
          solution: [`In the worst case you take $${want - 1}$ of each colour${counts.some(c => c < want - 1) ? ', or all of a colour that has fewer' : ''}: $${worst.join(' + ')} = ${W}$ ${thing}, with no colour $${want}$ times.`,
            `Any further one must be a colour that still has ${thing} left, and that colour then reaches $${want}$.`,
            `So the least number is $${W} + 1 = ${W + 1}$.`]
        };
      }
    },
    {
      // Gloves and shoes: k matching pairs from n different pairs needs n + k
      id: 'g-gloves', level: 1,
      make(r) {
        const n = r.int(4, 15), k = r.pick([1, 1, 2, 3]);
        const thing = r.pick(['gloves', 'shoes', 'earrings']);
        const one = thing.slice(0, -1);
        const ask = k === 1 ? 'a matching pair' : `$${k}$ matching pairs`;
        return {
          calc: false,
          prompt: `A box contains $${n}$ different pairs of ${thing}, all mixed up. Without looking, what is the least number of ${thing} you must take to be sure of getting ${ask}?`,
          answer: {type: 'number', value: n + k},
          hint: k === 1 ? 'Each pair is a box. What is the largest draw with at most one from each pair?' : `In the worst case you complete only $${k - 1}$ pair${k > 2 ? 's' : ''} and take one ${one} from every other pair.`,
          solution: k === 1
            ? [`You could take one ${one} from each of the $${n}$ pairs and have no match.`, `With $${n + 1}$ ${thing} and $${n}$ pairs as boxes, two come from the same pair.`, `So the answer is $${n + 1}$.`]
            : [`To avoid $${k}$ pairs, the best you can do is $${k - 1}$ complete pair${k > 2 ? 's' : ''} ($${2 * (k - 1)}$ ${thing}) and one ${one} from each of the other $${n - k + 1}$ pairs.`,
              `That is $${2 * (k - 1)} + ${n - k + 1} = ${n + k - 1}$ ${thing} without $${k}$ pairs.`,
              `Any further ${one} completes another pair, so the answer is $${n + k}$.`]
        };
      }
    },
    {
      // Generalised pigeonhole: at least ⌈N/k⌉ in some box
      id: 'g-ceiling', level: 1,
      make(r) {
        const kind = r.pick(['months', 'days', 'crates', 'scores']);
        let N, k, prompt, boxes;
        if (kind === 'months') { k = 12; N = r.int(30, 400); prompt = `A club has $${N}$ members. What is the largest number $m$ such that you can be sure at least $m$ members were born in the same month?`; boxes = '$12$ months'; }
        else if (kind === 'days') { k = 7; N = r.int(20, 200); prompt = `Over a year a postman delivered parcels on $${N}$ occasions. What is the largest number $m$ such that at least $m$ of the deliveries are sure to have fallen on the same day of the week?`; boxes = '$7$ days of the week'; }
        else if (kind === 'crates') {
          const lo = r.int(20, 60), hi = lo + r.int(9, 29); k = hi - lo + 1; N = r.int(3 * k, 12 * k);
          prompt = `There are $${N}$ boxes of apples. Each box contains at least $${lo}$ and at most $${hi}$ apples. What is the largest number $m$ such that at least $m$ boxes are sure to contain the same number of apples?`;
          boxes = `$${hi} - ${lo} + 1 = ${k}$ possible counts`;
        } else { k = r.int(6, 15); N = r.int(2 * k, 9 * k); prompt = `In a quiz each of $${N}$ contestants scored a whole number of points from $1$ to $${k}$. What is the largest number $m$ such that you can be sure at least $m$ contestants have the same score?`; boxes = `$${k}$ possible scores`; }
        const m = ceilDiv(N, k);
        return {
          calc: false, prompt,
          answer: {type: 'number', value: m},
          hint: 'Count the boxes, then divide and round in the right direction.',
          solution: [`The boxes are the ${boxes}.`, `If every box held at most $${m - 1}$, there would be at most $${k} \\times ${m - 1} = ${k * (m - 1)} < ${N}$, so some box holds at least $\\lceil ${N}/${k} \\rceil = ${m}$.`,
            `Spreading them as evenly as possible (each box $${m - 1}$ or $${m}$) shows that $${m + 1}$ is not certain.`]
        };
      }
    },
    {
      // Least number of objects to force r in one of k boxes: k(r − 1) + 1
      id: 'g-force-r', level: 1,
      make(r) {
        const kind = r.pick(['die', 'cards', 'initials', 'months']);
        let k, want, prompt, box;
        if (kind === 'die') { k = 6; want = r.int(3, 12); prompt = `A fair die is rolled again and again. What is the least number of rolls that guarantees some number has come up at least $${want}$ times?`; box = 'the $6$ faces'; }
        else if (kind === 'cards') { k = 4; want = r.int(3, 13); prompt = `Cards are dealt from an ordinary pack of $52$ cards. What is the least number of cards that guarantees at least $${want}$ cards of the same suit?`; box = 'the $4$ suits'; }
        else if (kind === 'initials') { k = 26; want = r.int(2, 6); prompt = `What is the least number of people needed to be sure that at least $${want}$ of them have first names starting with the same letter of the alphabet?`; box = 'the $26$ letters'; }
        else { k = 12; want = r.int(3, 15); prompt = `What is the least number of people needed to be sure that at least $${want}$ of them were born in the same month?`; box = 'the $12$ months'; }
        const ans = k * (want - 1) + 1;
        return {
          calc: false, prompt,
          answer: {type: 'number', value: ans},
          hint: `In the worst case each box gets $${want - 1}$.`,
          solution: [`The boxes are ${box}. With $${k} \\times ${want - 1} = ${k * (want - 1)}$ you could have exactly $${want - 1}$ in each box, so that is not enough.`,
            `One more forces some box up to $${want}$.`, `So the answer is $${k * (want - 1)} + 1 = ${ans}$.`]
        };
      }
    },
    {
      // Choose from {1..N} to force two numbers with sum S
      id: 'g-pair-sum', level: 2,
      make(r) {
        const N = r.int(10, 60);
        const S = r.chance(0.5) ? N + 1 : r.int(Math.ceil(N / 2) + 3, N + Math.floor(N / 2));
        const {pairs, loners} = sumBoxes(N, S);
        const ans = pairs.length + loners.length + 1;
        const p = pairs.length;
        const showPairs = p <= 3 ? pairs.map(([a, b]) => `\\{${a}, ${b}\\}`).join(', ') : `\\{${pairs[0][0]}, ${pairs[0][1]}\\}, \\{${pairs[1][0]}, ${pairs[1][1]}\\}, \\dots, \\{${pairs[p - 1][0]}, ${pairs[p - 1][1]}\\}`;
        const runs = [];
        for (const x of loners) {
          const last = runs[runs.length - 1];
          if (last && last[1] === x - 1) last[1] = x; else runs.push([x, x]);
        }
        const pieces = runs.flatMap(([a, b]) => (a === b ? [`$${a}$`] : b === a + 1 ? [`$${a}$`, `$${b}$`] : [`$${a}$ to $${b}$`]));
        const runText = pieces.length > 1 ? `${pieces.slice(0, -1).join(', ')} and ${pieces[pieces.length - 1]}` : pieces.join('');
        const lonerText = loners.length === 1
          ? ` The number ${runText} has no different partner in the set, so it is a box on its own.`
          : loners.length ? ` The $${loners.length}$ numbers ${runText} have no different partner in the set, so each is a box on its own.` : '';
        return {
          calc: false,
          prompt: `What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, ${N}\\}$ to be sure that two of the chosen numbers add up to $${S}$?`,
          answer: {type: 'number', value: ans},
          hint: `Pair up the numbers that add up to $${S}$. Some numbers may have no partner at all.`,
          solution: [`The pairs adding up to $${S}$ are $${showPairs}$: $${p}$ boxes.${lonerText}`,
            `That makes $${p + loners.length}$ boxes. Choosing one number from each pair, plus every unpartnered number, gives $${p + loners.length}$ numbers with no two adding up to $${S}$.`,
            `With $${ans}$ numbers, two must share a pair-box, and they add up to $${S}$. So the answer is $${ans}$.`]
        };
      }
    },
    {
      // Remainder boxes: difference, or sum-or-difference, divisible by m
      id: 'g-remainders', level: 2,
      make(r) {
        const m = r.int(4, 25);
        const kind = r.pick(['diff', 'sumdiff']);
        if (kind === 'diff') return {
          calc: false,
          prompt: `What is the least number of integers you must choose to be sure that two of them differ by a multiple of $${m}$?`,
          answer: {type: 'number', value: m + 1},
          hint: `Use the remainders on division by $${m}$ as boxes.`,
          solution: [`There are $${m}$ remainders, $0$ to $${m - 1}$.`, `With $${m + 1}$ integers two share a remainder, so their difference is a multiple of $${m}$.`, `The integers $0, 1, \\dots, ${m - 1}$ show that $${m}$ are not enough.`]
        };
        const half = Math.floor(m / 2);
        const boxes = m === 4 ? '$\\{0\\}$, $\\{2\\}$ and the pair $\\{1, 3\\}$'
          : m % 2 === 0
          ? `$\\{0\\}$, $\\{${m / 2}\\}$ and the $${m / 2 - 1}$ pairs $\\{1, ${m - 1}\\}, \\dots, \\{${m / 2 - 1}, ${m / 2 + 1}\\}$`
          : `$\\{0\\}$ and the $${half}$ pairs $\\{1, ${m - 1}\\}, \\dots, \\{${half}, ${half + 1}\\}$`;
        const nb = half + 1;
        return {
          calc: false,
          prompt: `What is the least number of integers you must choose to be sure that two of them have a sum or a difference divisible by $${m}$?`,
          answer: {type: 'number', value: nb + 1},
          hint: `Group the remainders mod $${m}$ as $r$ together with $${m} - r$.`,
          solution: [`The boxes are the remainder classes ${boxes}: $${nb}$ boxes.`,
            `Two numbers in one box have equal remainders (difference divisible by $${m}$) or remainders adding up to $${m}$ (sum divisible by $${m}$). So $${nb + 1}$ numbers suffice.`,
            `The numbers $${half === 2 ? '0, 1, 2' : `0, 1, \\dots, ${half}`}$ have every sum and difference strictly between $0$ and $${m}$, so $${nb}$ are not enough.`]
        };
      }
    },
    {
      // Choosing from {1..N}: two differing by exactly k, or one dividing another
      id: 'g-differ', level: 2,
      make(r) {
        if (r.chance(0.3)) {
          const n = r.int(10, 60), N = 2 * n;
          return {
            calc: false,
            prompt: `What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, ${N}\\}$ to be sure that one of the chosen numbers divides another?`,
            answer: {type: 'number', value: n + 1},
            hint: 'Write each number as a power of $2$ times an odd number. Use the odd part as the box.',
            solution: [`Each number is $2^a \\times m$ with $m$ odd and $m \\le ${N - 1}$: there are $${n}$ possible odd parts.`,
              `With $${n + 1}$ numbers two share an odd part, and the smaller divides the larger.`,
              `The $${n}$ numbers $${n + 1}, \\dots, ${N}$ fail: twice the smallest is $${2 * n + 2} > ${N}$. So the answer is $${n + 1}$.`]
          };
        }
        const k = r.int(1, 4), N = r.int(12, 60);
        const {max, chains} = noDiff(N, k);
        const what = k === 1 ? 'are consecutive' : `differ by exactly $${k}$`;
        return {
          calc: false,
          prompt: `What is the least number of integers you must choose from $\\{1, 2, 3, \\dots, ${N}\\}$ to be sure that two of the chosen numbers ${what}?`,
          answer: {type: 'number', value: max + 1},
          hint: k === 1 ? 'Use boxes of two consecutive numbers. Which large set has no two consecutive?' : `Split the numbers into chains $a, a + ${k}, a + ${2 * k}, \\dots$ and work on each chain separately.`,
          solution: k === 1
            ? [`Pair the numbers as $\\{1, 2\\}, \\{3, 4\\}, \\dots$: $${Math.ceil(N / 2)}$ boxes (the last may be a single number).`, `Choosing $${Math.ceil(N / 2) + 1}$ numbers puts two in a box, and they are consecutive.`, `The odd numbers $1, 3, 5, \\dots$ are $${Math.ceil(N / 2)}$ numbers with no two consecutive. So the answer is $${max + 1}$.`]
            : [`Numbers that differ by $${k}$ lie in the same chain $a, a + ${k}, a + ${2 * k}, \\dots$ for $a = 1, \\dots, ${k}$. The chains have lengths $${chains.join(', ')}$.`,
              `In a chain of length $L$, cut into boxes of two neighbours: at most $\\lceil L/2 \\rceil$ numbers avoid two neighbours, by taking every other one.`,
              `So at most $${chains.map(L => Math.ceil(L / 2)).join(' + ')} = ${max}$ numbers avoid a difference of $${k}$, and $${max + 1}$ numbers force one.`]
        };
      }
    },
    {
      // Erdős–Szekeres
      id: 'g-erdos-szekeres', level: 3,
      make(r) {
        const a = r.int(3, 9), b = r.chance(0.4) ? a : r.int(3, 9);
        const ans = (a - 1) * (b - 1) + 1;
        const story = r.pick(['seq', 'runners']);
        const prompt = story === 'seq'
          ? `What is the least $n$ such that every sequence of $n$ distinct real numbers has an increasing subsequence of length $${a}$ or a decreasing subsequence of length $${b}$? (A subsequence keeps the order but need not use neighbouring terms.)`
          : `Runners of different heights stand in a line. What is the least number of runners that guarantees you can pick $${a}$ of them who get taller from left to right, or $${b}$ who get shorter from left to right? (The chosen runners need not stand next to each other.)`;
        return {
          calc: false, prompt,
          answer: {type: 'number', value: ans},
          hint: 'Label each term with the length of the longest increasing subsequence that ends there.',
          solution: [`If there is no increasing subsequence of length $${a}$, every label is one of $1, \\dots, ${a - 1}$.`,
            `With $${ans}$ terms and $${a - 1}$ labels, some label is shared by $\\lceil ${ans}/${a - 1} \\rceil = ${b}$ terms, and terms with equal labels must decrease from left to right (a rise would increase the label).`,
            `With $${ans - 1}$ terms it can fail: use $${a - 1}$ blocks of $${b - 1}$ terms, each block decreasing and each block entirely above the one before it. So the answer is $(${a} - 1)(${b} - 1) + 1 = ${ans}$.`]
        };
      }
    },
    {
      // Patterns: columns of a grid, answer sheets of a quiz
      id: 'g-patterns', level: 2,
      make(r) {
        const rows = r.int(2, 6), c = r.pick([2, 2, 3]);
        const P = c ** rows;
        if (r.chance(0.5)) {
          const colours = c === 2 ? 'red or blue' : 'red, blue or green';
          return {
            calc: false,
            prompt: `Each square of a grid with $${rows}$ rows and $n$ columns is coloured ${colours}. What is the least $n$ that guarantees two columns are coloured in exactly the same way?`,
            answer: {type: 'number', value: P + 1},
            hint: 'Count the different ways one column can be coloured.',
            solution: [`A column has $${rows}$ squares with $${c}$ choices each: $${c}^{${rows}} = ${P}$ patterns.`, `With $${P + 1}$ columns two must match; $${P}$ columns can all be different. So $n = ${P + 1}$.`]
          };
        }
        const opts = c === 2 ? 'true or false' : 'A, B or C';
        return {
          calc: false,
          prompt: `A quiz has $${rows}$ questions, each answered ${opts}, and every pupil answers every question. What is the least number of pupils that guarantees two of them handed in exactly the same answers?`,
          answer: {type: 'number', value: P + 1},
          hint: 'Count the different possible answer sheets.',
          solution: [`There are $${c}^{${rows}} = ${P}$ possible answer sheets.`, `With $${P + 1}$ pupils two sheets must match, while $${P}$ pupils could all differ. So the answer is $${P + 1}$.`]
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
        figure: {view: [-0.5, 8.7, -1, 3]},
        beats: [
          {say: 'Five pigeons fly into four holes. However they choose, some hole ends up with at least two pigeons.',
            do: [{title: 'The pigeonhole principle'}, {draw: boxRow(4)}]},
          {say: 'Watch. The first four pigeons can each find an empty hole. The fifth cannot.',
            do: [{draw: [{point: [0.9, 0.8], id: 'q0', color: 'yellow'}, {point: [3.1, 0.8], id: 'q1', color: 'yellow'}, {point: [5.3, 0.8], id: 'q2', color: 'yellow'}, {point: [7.5, 0.8], id: 'q3', color: 'yellow'}]},
              {draw: {point: [3.1, 1.25], id: 'q4', color: 'pink'}}, {highlight: 'b1'}]},
          {say: 'In general, if n plus one objects go into n boxes, some box holds two. If every box held at most one, there would only be n objects.',
            do: [{math: 'n + 1 \\text{ objects},\\ n \\text{ boxes} \\Rightarrow \\text{a box with } 2', id: 'p'}]},
          {say: 'It sounds obvious, but the power is in choosing what the boxes are. Then two in a box proves exactly what you want.',
            do: [{text: 'The skill: **choose the boxes**.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Worst cases',
        layout: 'split',
        figure: {view: [-0.5, 6.5, -1, 3]},
        beats: [
          {say: 'A drawer has red, blue and green socks. In the dark, how many must you take to be sure of a matching pair?',
            do: [{title: 'Socks in the dark'}, {draw: boxRow(3, 1.8, 0.3, 1.6, 0, ['', '', '']).map((b, i) => ({...b, color: ['pink', 'blue', 'green'][i]}))}]},
          {say: 'Imagine the unluckiest draw. One red, one blue, one green. Three socks, and still no pair.',
            do: [{draw: [{point: [0.9, 0.6], id: 'k0', color: 'pink'}, {point: [3, 0.6], id: 'k1', color: 'blue'}, {point: [5.1, 0.6], id: 'k2', color: 'green'}]},
              {text: 'Worst case: $3$ socks, no pair.'}]},
          {say: 'The fourth sock must go into one of the three colour boxes. So four socks guarantee a pair.',
            do: [{draw: {point: [3, 1.1], id: 'k3', color: 'blue'}}, {highlight: 'b1'}, {text: '$4$ socks always work.', tone: 'good'}]},
          {say: 'Every guarantee answer has two halves. Show the number always works, and show one fewer can fail.',
            do: [{clear: 'board'}, {list: ['Enough: pigeonhole', 'One fewer fails: give the worst case']}]},
          {say: 'Your turn. Six different pairs of gloves. Careful: a left glove only matches its own right glove. How many to be sure of a pair?',
            do: [{try: 'How many gloves guarantee a matching pair from $6$ pairs?', seconds: 7}]},
          {say: 'The worst case is all six left gloves. Then the seventh glove must complete a pair. Seven.',
            do: [{answer: '$7$: six lefts can fail, and the $6$ pairs are the boxes'}]}
        ]
      },
      {
        chapter: 'The generalised principle',
        layout: 'board',
        beats: [
          {say: 'Now share N objects among k boxes. Some box gets at least N over k, rounded up.',
            do: [{title: 'More objects, more per box'}, {math: '\\text{some box has at least } \\left\\lceil \\frac{N}{k} \\right\\rceil', id: 'g'}]},
          {say: 'A school has 2025 pupils, and there are 366 possible birthdays. Five per day only covers 1830 pupils. So some birthday is shared by at least six.',
            do: [{math: '366 \\times 5 = 1830 < 2025', id: 'a'}, {math: '\\left\\lceil \\frac{2025}{366} \\right\\rceil = 6', id: 'b'}, {box: 'b'}]},
          {say: 'Turned round: to force r objects into one of k boxes, you need k lots of r minus one, plus one. Fewer, and every box could sit at r minus one.',
            do: [{clear: 'board'}, {math: 'k(r - 1) + 1', id: 'f'}]},
          {say: 'For example, to be sure of five cards of the same suit, take four suits times four, plus one. Seventeen cards.',
            do: [{math: '4 \\times 4 + 1 = 17', id: 'c'}]}
        ]
      },
      {
        chapter: 'Choosing the boxes',
        layout: 'split',
        figure: {view: [-0.4, 11.4, -2.4, 2.4]},
        beats: [
          {say: 'Choose some numbers from one to twenty. How many guarantee two that add up to twenty one?',
            do: [{title: 'Boxes that do the work'}, {math: '\\{1, 2, \\dots, 20\\}: \\text{ two with sum } 21?', id: 'q'}]},
          {say: 'Make the boxes the pairs that add up to twenty one. One and twenty, two and nineteen, all the way to ten and eleven. Ten boxes.',
            do: [{draw: Array.from({length: 10}, (_, i) => ({rect: [[(i % 5) * 2.3, i < 5 ? 0.3 : -2], 2, 1.6], id: `s${i}`, color: 'blue', label: `$${i + 1}, ${20 - i}$`}))}]},
          {say: 'Choose eleven numbers, and two fall in the same box. Those two add up to twenty one.',
            do: [{highlight: 's6'}, {math: '11 \\text{ numbers}, \\ 10 \\text{ boxes}', id: 'r'}]},
          {say: 'Your turn. Can ten numbers be enough? Find ten numbers with no pair adding to twenty one.',
            do: [{try: 'Find $10$ numbers from $1$ to $20$ with no two adding to $21$.', seconds: 7}]},
          {say: 'Take one to ten. The biggest sum is nine plus ten, nineteen. So ten can fail, and the answer is eleven.',
            do: [{answer: '$1, 2, \\dots, 10$; so the answer is $11$'}]}
        ]
      },
      {
        chapter: 'Remainders and running totals',
        layout: 'board',
        beats: [
          {say: 'Remainders make excellent boxes. Among any eight integers, two leave the same remainder when divided by seven, so their difference is a multiple of seven.',
            do: [{title: 'Remainders as boxes'}, {math: 'a \\equiv b \\pmod 7 \\;\\Rightarrow\\; 7 \\mid a - b', id: 'a'}]},
          {say: 'A harder one. Any seven integers have a block of consecutive ones whose sum is a multiple of seven. The trick is to box the running totals.',
            do: [{clear: 'board'}, {math: 'S_1 = a_1,\\ S_2 = a_1 + a_2,\\ \\dots,\\ S_7', id: 'b'}]},
          {say: 'If any running total is a multiple of seven, we are done. If not, seven totals share only six non zero remainders.',
            do: [{math: '7 \\text{ totals}, \\ 6 \\text{ remainders}', id: 'c'}]},
          {say: 'So two totals match, and their difference is a block of consecutive terms. That block is a multiple of seven.',
            do: [{math: 'S_j - S_i = a_{i+1} + \\dots + a_j', id: 'd'}, {box: 'd'}]}
        ]
      },
      {
        chapter: 'Points in a square',
        layout: 'split',
        figure: {view: [-0.3, 2.3, -0.3, 2.3], equal: true},
        beats: [
          {say: 'Five points lie in a two by two square. Show that two of them are at most root two apart.',
            do: [{title: 'Cut the region'}, {draw: {rect: [[0, 0], 2, 2], id: 'sq', color: 'white'}}]},
          {say: 'Cut the square into four one by one squares. They are the boxes.',
            do: [{draw: [{seg: [[1, 0], [1, 2]], id: 'v', color: 'muted'}, {seg: [[0, 1], [2, 1]], id: 'h', color: 'muted'}]}]},
          {say: 'Five points, four small squares. Two points share a small square, and they are at most its diagonal apart, which is root two.',
            do: [{draw: [{point: [0.3, 0.4], id: 'x0', color: 'yellow'}, {point: [1.6, 0.3], id: 'x1', color: 'yellow'}, {point: [0.5, 1.7], id: 'x2', color: 'yellow'}, {point: [1.3, 1.4], id: 'x3', color: 'pink'}, {point: [1.8, 1.8], id: 'x4', color: 'pink'}]},
              {draw: {seg: [[1.3, 1.4], [1.8, 1.8]], id: 'dd', color: 'pink'}}, {math: 'd \\le \\sqrt{2}', id: 'd'}]},
          {say: 'And four points are not enough: the four corners are two apart. That makes five the right answer.',
            do: [{draw: [{point: [0, 0], id: 'c0', color: 'green'}, {point: [2, 0], id: 'c1', color: 'green'}, {point: [0, 2], id: 'c2', color: 'green'}, {point: [2, 2], id: 'c3', color: 'green'}]}, {text: '$4$ corners: all at least $2$ apart.'}]}
        ]
      },
      {
        chapter: 'The handshake lemma',
        layout: 'board',
        beats: [
          {say: 'At any party, two guests shook the same number of hands. Here is why, with fifteen guests.',
            do: [{title: 'A hidden pigeonhole'}, {text: '$15$ guests, some pairs shake hands.'}]},
          {say: 'Each guest shook between nought and fourteen hands. That is fifteen boxes for fifteen guests. Not enough, yet.',
            do: [{math: '0, 1, 2, \\dots, 14: \\ 15 \\text{ boxes}', id: 'a'}]},
          {say: 'But nought and fourteen cannot both happen. Someone who shook every hand leaves nobody with none.',
            do: [{math: '0 \\text{ and } 14 \\text{ cannot both occur}', id: 'b'}, {strike: 'a'}]},
          {say: 'So fifteen guests use at most fourteen boxes, and two guests share a count.',
            do: [{math: '15 \\text{ guests}, \\ 14 \\text{ boxes}', id: 'c'}, {box: 'c'}]}
        ]
      },
      {
        chapter: 'Traps',
        layout: 'board',
        beats: [
          {say: 'Two traps. First, limited supply. Three red, nine blue and nine green socks. To be sure of five of one colour, the worst case takes only three reds.',
            do: [{title: 'Watch out'}, {math: '3 + 4 + 4 = 11 \\Rightarrow 12', id: 'a', note: 'not $3 \\times 4 + 1 = 13$'}]},
          {say: 'Second, round up, never down and add one. Twenty four people in twelve months guarantees two in a month, not three.',
            do: [{math: '\\left\\lceil \\tfrac{24}{12} \\right\\rceil = 2', id: 'b'}]},
          {say: 'And boxes only help if two in a box really proves the goal. Odd and even boxes say nothing about sums of twenty one.',
            do: [{text: 'Two in a box must **force** the goal.', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. More objects than boxes means a box with two. N objects in k boxes means a box with at least N over k, rounded up.',
            do: [{title: 'Recap'}, {list: ['$n + 1$ in $n$ boxes: a box with $2$', '$N$ in $k$ boxes: a box with $\\lceil N/k \\rceil$', 'Guarantee $r$: $k(r - 1) + 1$']}]},
          {say: 'For a least number, give the worst case and add one. And choose boxes so that two in a box is exactly what you need: pairs, remainders, running totals or small regions.',
            do: [{text: 'Worst case $+\\,1$. Boxes: pairs, remainders, running totals, regions.', tone: 'accent'}]}
        ]
      }
    ]
  }
};
