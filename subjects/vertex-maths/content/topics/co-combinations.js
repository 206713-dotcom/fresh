// Permutations, combinations and the binomial theorem (Vertex Intermediate): nPr and nCr, committees with
// conditions, arrangements of letters with repeats, stars and bars, lattice paths as binomial coefficients,
// Pascal's triangle identities (addition rule, symmetry, row sums, hockey stick) and coefficients in
// (a + bx)^n. Inclusion–exclusion (upper bounds in stars and bars, "none of") is left to co-pie.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const P = (n, k) => (k <= 0 ? 1 : n * P(n - 1, k - 1));
const C = (n, k) => (k < 0 || k > n ? 0 : Math.round(P(n, k) / fact(k)));
const down = (n, k) => Array.from({length: k}, (_, i) => n - i).join(' \\times ');
const binom = (n, k) => `\\binom{${n}}{${k}}`;
const par = v => (v < 0 ? `(${v})` : `${v}`);

/** Letters of a word with their multiplicities, most frequent first. */
function letterCounts(w) {
  const m = new Map();
  for (const ch of w) m.set(ch, (m.get(ch) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1]);
}
const arrangements = w => letterCounts(w).reduce((v, [, k]) => v / fact(k), fact(w.length));

/** Grid of m by n squares with A, B and an optional marked corner P. */
function gridItems(m, n, mark = null) {
  const items = [];
  for (let i = 0; i <= m; i++) items.push({seg: [[i, 0], [i, n]], color: 'muted'});
  for (let j = 0; j <= n; j++) items.push({seg: [[0, j], [m, j]], color: 'muted'});
  items.push({point: [0, 0], color: 'green', label: '$A$', anchor: 'sw'});
  items.push({point: [m, n], color: 'green', label: '$B$', anchor: 'ne'});
  if (mark) items.push({point: mark, color: 'yellow', label: '$P$', anchor: 'se'});
  return items;
}
const gridFigure = (m, n, mark) => ({view: [-0.8, m + 0.8, -0.8, n + 0.8], equal: true, items: gridItems(m, n, mark)});

/** Pascal's triangle rows 0..R as labels (video). */
const pascalRow = (n, color = 'white', R = 5) => Array.from({length: n + 1}, (_, k) => ({label: [2 * k - n, R - n], text: `$${C(n, k)}$`, id: `pr${n}_${k}`, color}));

/** Stars-and-bars picture: counts per child, stars as dots and bars as uprights. */
function starsBars(parts) {
  const items = [];
  let x = 0;
  parts.forEach((k, i) => {
    for (let s = 0; s < k; s++) items.push({point: [x++, 1], color: 'yellow'});
    if (i < parts.length - 1) items.push({seg: [[x, 0.3], [x, 1.7]], color: 'pink', id: `bar${i}`}), x++;
  });
  return items;
}

const WORDS = ['LEVEL', 'BANANA', 'LETTER', 'COFFEE', 'PEPPER', 'ASSESS', 'ALABAMA', 'PARALLEL', 'STATISTICS', 'COMMITTEE',
  'ANAGRAM', 'SEESAW', 'CHEESE', 'REFERENCE', 'MAMMAL', 'KAYAK', 'ACCESS', 'TATTOO', 'BOOKKEEPER', 'SUCCESS'];

const ROLES = [
  (n, k) => `A chess club has $${n}$ members. In how many ways can it choose ${k === 2 ? 'a captain and a vice-captain' : k === 3 ? 'a captain, a vice-captain and a secretary' : 'a captain, a vice-captain, a secretary and a treasurer'}, all different people?`,
  (n, k) => `$${n}$ runners take part in a race with no ties. In how many ways can the first ${k === 2 ? 'two' : k === 3 ? 'three' : 'four'} places be filled?`,
  (n, k) => `A ${k}-letter code is made from ${k} different letters chosen from the first $${n}$ letters of the alphabet. How many codes are possible?`
];
const GROUPS = [
  (n, k) => `A chess club has $${n}$ members. In how many ways can it choose a team of $${k}$ for a tournament?`,
  (n, k) => `From a menu of $${n}$ different toppings, Kai chooses $${k}$ for a pizza. How many different pizzas are possible?`,
  (n, k) => `$${n}$ points are marked on a circle. How many different sets of $${k}$ of these points can be chosen?`
];

export default {
  id: 'co-combinations',
  title: 'Permutations, combinations & the binomial theorem',
  unit: 'combinatorics',
  tier: 'contest',
  requires: ['co-counting'],
  contests: ['AMC 10', 'UKMT Intermediate', 'AMC 12', 'AIME'],
  summary: 'Choose with and without order, count letters with repeats, share out identical objects with stars and bars, and read binomial coefficients from Pascal’s triangle.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Most contest counting problems reduce to one question asked carefully: am I arranging, or only choosing? Once that is settled, a small toolkit (factorials, binomial coefficients, division for repeats, and the stars and bars picture) handles committees, anagrams, routes, shares of sweets and the coefficients of powers like $(2 - x)^6$.',
    sections: [
      {
        title: 'Arranging and choosing',
        body: [
          'Arranging $k$ of $n$ different objects in order (a podium, a code, officers with different jobs) gives ${}^nP_k = n(n-1)\\cdots(n-k+1) = \\dfrac{n!}{(n-k)!}$ ways, by the multiplication principle.',
          'Choosing $k$ of $n$ without order (a team, a committee, a hand of cards) counts each group $k!$ times in ${}^nP_k$, once for each order of its members. So the number of choices is $\\dbinom{n}{k} = {}^nC_k = \\dfrac{n!}{k!\\,(n-k)!}$, read "$n$ choose $k$".',
          'Choosing who is in is the same as choosing who is left out, so $\\dbinom{n}{k} = \\dbinom{n}{n-k}$. Conditions are handled by choosing each part separately and multiplying ("$2$ of the $5$ girls **and** $3$ of the $7$ boys") or by subtracting unwanted cases ("at least two women" $=$ all $-$ none $-$ exactly one).'
        ],
        formula: '{}^nP_k = \\dfrac{n!}{(n-k)!},\\qquad \\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!}',
        tip: 'Test: if I swap two chosen objects, is the outcome different? Yes means arrange; no means choose.'
      },
      {
        title: 'Repeated letters',
        body: [
          'If the objects are not all different, arranging them as if they were overcounts. In BANANA, pretend the three As are $A_1, A_2, A_3$ and the two Ns are $N_1, N_2$: there are $6!$ arrangements, but each real word appears $3! \\times 2!$ times (shuffle the As among themselves, the Ns among themselves). So BANANA has $\\dfrac{6!}{3!\\,2!} = 60$ arrangements.',
          'In general, $n$ letters with repeats $a, b, c, \\dots$ give $\\dfrac{n!}{a!\\,b!\\,c!\\cdots}$ words. MISSISSIPPI ($11$ letters: four I, four S, two P) gives $\\dfrac{11!}{4!\\,4!\\,2!} = 34\\,650$.',
          'A two-letter alphabet is a choice in disguise: a word with $k$ letters $R$ and $n - k$ letters $U$ is fixed once you choose where the $R$s go, so there are $\\dbinom{n}{k}$ of them.'
        ],
        formula: '\\dfrac{n!}{a!\\,b!\\,c!\\cdots}'
      },
      {
        title: 'Lattice paths and stars and bars',
        body: [
          '**Lattice paths.** A right-or-up route across an $m$ by $n$ grid is a word of $m$ letters $R$ and $n$ letters $U$, so there are $\\dbinom{m+n}{m}$ routes. Routes through a point $P$ multiply: (routes to $P$) $\\times$ (routes from $P$).',
          '**Stars and bars.** To share $n$ identical sweets among $k$ children, line up the sweets as stars and put $k - 1$ bars between them: the stars before the first bar go to the first child, and so on. Every share is one arrangement of $n$ stars and $k - 1$ bars, so the number of solutions of $x_1 + \\cdots + x_k = n$ in **non-negative** integers is $\\dbinom{n+k-1}{k-1}$.',
          'If every child must get at least one, hand out one each first and share the remaining $n - k$ freely: $\\dbinom{n-1}{k-1}$ **positive** solutions. The same trick handles "at least two each". Choosing $k$ numbers from $1$ to $n$ with no two consecutive is $\\dbinom{n-k+1}{k}$, by squeezing out the forced gaps.'
        ],
        formula: '\\#\\{x_i \\ge 0\\} = \\binom{n+k-1}{k-1},\\qquad \\#\\{x_i \\ge 1\\} = \\binom{n-1}{k-1}',
        tip: 'Stars and bars is for identical objects into different boxes. If the objects are different, each object simply picks a box: $k^n$ ways.'
      },
      {
        title: 'Pascal’s triangle and the binomial theorem',
        body: [
          'Writing $\\binom{n}{k}$ in rows gives Pascal’s triangle. Each entry is the sum of the two above it, because a $k$-subset of $\\{1, \\dots, n\\}$ either contains $n$ (choose the other $k-1$ from $n - 1$) or does not (choose all $k$ from $n-1$): $\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}$. This is the grid-adding rule from co-counting.',
          'Row $n$ adds up to $2^n$ (every subset, of every size), and a diagonal sum is the entry just below and to the side: $\\binom{k}{k} + \\binom{k+1}{k} + \\cdots + \\binom{n}{k} = \\binom{n+1}{k+1}$, the **hockey stick** identity.',
          '**Binomial theorem.** Expanding $(a+b)^n$ means picking $a$ or $b$ from each of the $n$ brackets; the terms with $b$ picked $k$ times number $\\binom{n}{k}$. So $(a+b)^n = \\sum_k \\binom{n}{k} a^{n-k} b^k$, and the coefficient of $x^k$ in $(a + bx)^n$ is $\\binom{n}{k} a^{n-k} b^k$, signs and all.'
        ],
        formula: '(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}'
      }
    ],
    keyFacts: [
      {label: 'Choose k of n', tex: '\\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!} = \\binom{n}{n-k}'},
      {label: 'Arrangements with repeats', tex: '\\dfrac{n!}{a!\\,b!\\,c!\\cdots}'},
      {label: 'Lattice paths across m by n', tex: '\\binom{m+n}{m}'},
      {label: 'Stars and bars', tex: 'x_1 + \\cdots + x_k = n,\\ x_i \\ge 0:\\ \\binom{n+k-1}{k-1}'},
      {label: 'Pascal’s rule', tex: '\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}'},
      {label: 'Coefficient of x^k in (a+bx)^n', tex: '\\binom{n}{k}\\,a^{n-k}\\,b^{k}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'A committee with a condition',
      level: 1,
      question: 'A committee of $4$ is chosen from $6$ men and $5$ women. In how many ways can this be done if the committee must contain at least $2$ women?',
      steps: [
        {text: 'A committee has no order, so every count is a binomial coefficient. "At least $2$" has three cases ($2$, $3$ or $4$ women); the complement has only two ($0$ or $1$), so subtract those.'},
        {text: 'All committees: choose $4$ of the $11$ people.', tex: '\\binom{11}{4} = 330'},
        {text: 'No women: all $4$ from the $6$ men. Exactly one woman: $5$ choices of woman, then $3$ of the $6$ men.', tex: '\\binom{6}{4} = 15,\\qquad 5 \\times \\binom{6}{3} = 100'},
        {text: 'Remove the unwanted committees.', tex: '330 - 15 - 100 = 215'}
      ],
      answer: '$215$'
    },
    {
      title: 'Letters with repeats',
      level: 2,
      question: 'How many different arrangements are there of the letters of MISSISSIPPI?',
      steps: [
        {text: 'There are $11$ letters: one M, four I, four S and two P. If every letter were different there would be $11!$ arrangements.'},
        {text: 'Each real word is produced many times: the four Is can be permuted among themselves in $4!$ ways without changing the word, likewise the Ss in $4!$ ways and the Ps in $2!$ ways.'},
        {text: 'So divide by all those internal shuffles.', tex: '\\dfrac{11!}{4!\\,4!\\,2!}'},
        {text: 'Cancel before multiplying: $\\dfrac{11!}{4!} = 11 \\times 10 \\times 9 \\times 8 \\times 7 \\times 6 \\times 5 = 1\\,663\\,200$, then divide by $4! \\times 2! = 48$.', tex: '\\dfrac{1\\,663\\,200}{48} = 34\\,650'}
      ],
      answer: '$34\\,650$'
    },
    {
      title: 'Stars and bars with a minimum',
      level: 2,
      question: 'In how many ways can $15$ identical sweets be shared among $4$ children so that every child gets at least $2$?',
      steps: [
        {text: 'Remove the condition first: give every child $2$ sweets. That uses $8$ sweets, and every valid share arises from exactly one way of sharing the remaining $7$ with no restriction.'},
        {text: 'Share $7$ identical sweets among $4$ children: arrange $7$ stars and $3$ bars in a row; the bars cut the stars into four (possibly empty) piles.'},
        {text: 'Choosing which $3$ of the $10$ positions are bars fixes the arrangement.', tex: '\\binom{10}{3} = 120'}
      ],
      answer: '$120$'
    },
    {
      title: 'A coefficient with a sign',
      level: 3,
      question: 'Find the coefficient of $x^3$ in the expansion of $(2 - x)^6$, and the constant term of $\\left(x + \\dfrac{2}{x}\\right)^6$.',
      steps: [
        {text: 'In $(2 - x)^6$, a term in $x^3$ comes from choosing $-x$ in $3$ of the $6$ brackets and $2$ in the other $3$. There are $\\binom{6}{3}$ ways to choose the brackets.', tex: '\\binom{6}{3}\\,2^{3}\\,(-1)^{3} = 20 \\times 8 \\times (-1) = -160'},
        {text: 'In $\\left(x + \\frac{2}{x}\\right)^6$, picking $\\frac{2}{x}$ from $k$ brackets gives $x^{6-k} \\cdot x^{-k} = x^{6-2k}$, so the constant term needs $6 - 2k = 0$, that is $k = 3$.'},
        {text: 'That term is $\\binom{6}{3}$ times $2^3$, because each of the three chosen $\\frac{2}{x}$ factors contributes a $2$.', tex: '\\binom{6}{3} \\times 2^3 = 160'}
      ],
      answer: '$-160$ and $160$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Split $6$ people into $3$ pairs: $\\binom{6}{2}\\binom{4}{2}\\binom{2}{2} = 90$ ways.',
      right: '$90 \\div 3! = 15$ ways.',
      why: 'The product picks a "first pair", a "second pair" and a "third pair", but the pairs are not labelled. Every split into pairs has been counted once for each of the $3!$ orders of its pairs.'
    },
    {
      wrong: 'At least $2$ women on a committee of $4$ from $6$ men and $5$ women: choose $2$ women, then any $2$ of the other $9$: $\\binom{5}{2}\\binom{9}{2} = 360$.',
      right: '$\\binom{11}{4} - \\binom{6}{4} - 5\\binom{6}{3} = 215$.',
      why: 'A committee with $3$ women is counted $\\binom{3}{2} = 3$ times (once for each pair of its women you could have "picked first"). Choosing "the required ones" first and then "anyone" almost always overcounts.'
    },
    {
      wrong: 'Positive solutions of $a + b + c = 10$: $\\binom{12}{2} = 66$.',
      right: '$\\binom{9}{2} = 36$.',
      why: '$\\binom{12}{2}$ counts non-negative solutions, which allow zeros. For positive solutions give $1$ to each variable first, leaving $7$ to share freely: $\\binom{7+2}{2} = 36$.'
    },
    {
      wrong: 'The coefficient of $x^2$ in $(1 + 3x)^5$ is $\\binom{5}{2} \\times 3 = 30$.',
      right: '$\\binom{5}{2} \\times 3^2 = 90$.',
      why: 'The $x^2$ term comes from picking $3x$ twice, so the $3$ is squared along with the $x$. Write the whole term $\\binom{5}{2}(1)^3(3x)^2$ before simplifying.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'A club has $10$ members. In how many ways can it choose a president, a vice-president and a treasurer, if no one may hold two posts?',
      answer: {type: 'number', value: 720},
      hint: 'The posts are different, so order matters. How many people can be president, then vice-president?',
      solution: ['The president can be any of $10$ people, the vice-president any of the remaining $9$, the treasurer any of the remaining $8$.', '${}^{10}P_3 = 10 \\times 9 \\times 8 = 720$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'At a party of $12$ people, every two people shake hands exactly once. How many handshakes are there?',
      answer: {type: 'number', value: 66},
      hint: 'A handshake is an unordered pair of people.',
      solution: ['Each handshake corresponds to a pair of people, with no order.', '$\\binom{12}{2} = \\dfrac{12 \\times 11}{2} = 66$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'How many different arrangements are there of the letters of the word BANANA?',
      answer: {type: 'number', value: 60},
      hint: 'Pretend all six letters are different, then divide by the ways to shuffle the repeated letters.',
      solution: ['BANANA has $6$ letters: three A, two N and one B.', '$\\dfrac{6!}{3!\\,2!} = \\dfrac{720}{12} = 60$.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'How many routes are there along the grid lines from $A$ to $B$ on the $5$ by $3$ grid shown, moving only right or up?',
      figure: gridFigure(5, 3),
      answer: {type: 'number', value: 56},
      hint: 'A route is a word made of $5$ letters $R$ and $3$ letters $U$.',
      solution: ['Every route uses exactly $5$ right steps and $3$ up steps, in some order, so it is a word with $5$ Rs and $3$ Us.', 'Choosing which $3$ of the $8$ steps are up fixes the route: $\\binom{8}{3} = 56$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: 'How many diagonals does a convex polygon with $12$ sides have?',
      answer: {type: 'number', value: 54},
      hint: 'Every pair of vertices is joined by a side or by a diagonal.',
      solution: ['There are $\\binom{12}{2} = 66$ pairs of vertices.', 'Exactly $12$ of those pairs are sides, so $66 - 12 = 54$ are diagonals.']},

    // ---- Level 2
    {id: 'q6', level: 2, calc: false,
      prompt: 'How many different arrangements are there of the letters of MISSISSIPPI?',
      answer: {type: 'number', value: 34650},
      hint: 'Count the repeats of each letter and divide $11!$ by their factorials.',
      solution: ['There are $11$ letters: M once, I four times, S four times, P twice.', '$\\dfrac{11!}{4!\\,4!\\,2!} = \\dfrac{39\\,916\\,800}{1152} = 34\\,650$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A committee of $4$ is chosen from $6$ men and $5$ women. How many committees contain at least $2$ women?',
      answer: {type: 'number', value: 215},
      hint: 'Subtract the committees with $0$ or $1$ women from all committees.',
      solution: ['All committees: $\\binom{11}{4} = 330$.', 'No women: $\\binom{6}{4} = 15$; exactly one woman: $5 \\times \\binom{6}{3} = 100$.', '$330 - 15 - 100 = 215$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'How many ordered quadruples $(a, b, c, d)$ of non-negative integers satisfy $a + b + c + d = 10$?',
      answer: {type: 'number', value: 286},
      hint: 'Stars and bars: $10$ stars and $3$ bars.',
      solution: ['Each solution is a row of $10$ stars and $3$ bars: the stars between consecutive bars give $a, b, c, d$.', 'Choose the $3$ bar positions among $13$: $\\binom{13}{3} = 286$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'How many ordered triples $(a, b, c)$ of positive integers satisfy $a + b + c = 12$?',
      answer: {type: 'number', value: 55},
      hint: 'Give each variable $1$ first, then share what is left freely.',
      solution: ['Write $a = a\' + 1$ and so on: then $a\' + b\' + c\' = 9$ with each term at least $0$.', 'By stars and bars that has $\\binom{11}{2} = 55$ solutions.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'Find the coefficient of $x^3$ in the expansion of $(2 - x)^6$.',
      answer: {type: 'number', value: -160},
      hint: 'The $x^3$ term is $\\binom{6}{3} \\, 2^{3} (-x)^3$.',
      solution: ['Choose $-x$ from $3$ of the $6$ brackets ($\\binom{6}{3} = 20$ ways) and $2$ from the other $3$.', 'The coefficient is $20 \\times 2^3 \\times (-1)^3 = -160$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'How many rectangles (of any size) are formed by the lines of a $4$ by $5$ grid of unit squares?',
      answer: {type: 'number', value: 150},
      hint: 'A rectangle is fixed by choosing two of the horizontal lines and two of the vertical lines.',
      solution: ['A $4$ by $5$ grid has $5$ horizontal lines and $6$ vertical lines.', 'Choose $2$ of each: $\\binom{5}{2} \\times \\binom{6}{2} = 10 \\times 15 = 150$.']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'Evaluate $\\dbinom{3}{3} + \\dbinom{4}{3} + \\dbinom{5}{3} + \\dbinom{6}{3} + \\dbinom{7}{3} + \\dbinom{8}{3} + \\dbinom{9}{3}$.',
      answer: {type: 'number', value: 210},
      hint: 'Replace $\\binom{3}{3}$ by $\\binom{4}{4}$ and use Pascal’s rule repeatedly (the hockey stick).',
      solution: ['$\\binom{4}{4} + \\binom{4}{3} = \\binom{5}{4}$, then $\\binom{5}{4} + \\binom{5}{3} = \\binom{6}{4}$, and so on along the diagonal.', 'The whole sum collapses to $\\binom{10}{4} = 210$.']},

    // ---- Level 3
    {id: 'q13', level: 3, calc: false,
      prompt: 'In how many ways can $15$ identical sweets be shared among $4$ children so that each child gets at least $2$ sweets?',
      answer: {type: 'number', value: 120},
      hint: 'Hand out the compulsory sweets first.',
      solution: ['Give each child $2$ sweets, using $8$; now share the other $7$ with no restriction.', 'Stars and bars with $7$ stars and $3$ bars: $\\binom{10}{3} = 120$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'On a $6$ by $4$ grid of squares, how many right-or-up routes from the bottom-left corner $A$ to the top-right corner $B$ do **not** pass through the point $P$ that is $3$ along and $2$ up from $A$?',
      figure: gridFigure(6, 4, [3, 2]),
      answer: {type: 'number', value: 110},
      hint: 'All routes minus routes through $P$; routes through $P$ are (to $P$) times (from $P$).',
      solution: ['All routes: $\\binom{10}{4} = 210$.', 'Through $P$: $\\binom{5}{2}$ routes from $A$ to $P$ and $\\binom{5}{2}$ from $P$ to $B$, so $10 \\times 10 = 100$.', 'Avoiding $P$: $210 - 100 = 110$.']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'How many four-digit positive integers have digits that strictly decrease from left to right (like $9520$)?',
      answer: {type: 'number', value: 210},
      hint: 'Once you know which four digits are used, how many ways are there to write them in decreasing order?',
      solution: ['Any $4$ different digits from $0$–$9$ can be written in decreasing order in exactly one way, and the first digit is then the largest, so it is never $0$.', 'So the count is the number of $4$-element sets of digits: $\\binom{10}{4} = 210$.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'Find the constant term in the expansion of $\\left(x + \\dfrac{2}{x}\\right)^{6}$.',
      answer: {type: 'number', value: 160},
      hint: 'If $\\frac{2}{x}$ is picked $k$ times, the power of $x$ is $6 - 2k$.',
      solution: ['The general term is $\\binom{6}{k} x^{6-k} \\left(\\frac{2}{x}\\right)^k = \\binom{6}{k} 2^k x^{6-2k}$.', 'The constant term has $k = 3$: $\\binom{6}{3} \\times 8 = 160$.']},
    {id: 'q17', level: 3, calc: false,
      prompt: 'In how many ways can three numbers be chosen from $1, 2, \\dots, 20$ so that no two of the chosen numbers are consecutive?',
      answer: {type: 'number', value: 816},
      hint: 'If $a < b < c$ are chosen, look at $a$, $b - 1$, $c - 2$.',
      solution: ['For $a < b < c$ with gaps of at least $2$, the numbers $a < b - 1 < c - 2$ are three different numbers from $1$ to $18$, and every such triple comes back from exactly one choice.', 'So the count is $\\binom{18}{3} = 816$.']},
    {id: 'q18', level: 3, calc: false,
      prompt: 'Nine points form a $3$ by $3$ square array (like the dots of a noughts-and-crosses board). How many triangles have all three vertices among these points?',
      answer: {type: 'number', value: 76},
      hint: 'Count all triples of points, then remove the triples that lie on a straight line.',
      solution: ['There are $\\binom{9}{3} = 84$ triples of points.', 'Collinear triples: $3$ rows, $3$ columns and $2$ diagonals, $8$ in all.', 'So $84 - 8 = 76$ triangles.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Ordered roles (nPr) or an unordered group (nCr).
      id: 'g-order', level: 1,
      make(r) {
        const n = r.int(6, 15), k = r.int(2, 4), ordered = r.chance(0.5);
        if (ordered) {
          const v = P(n, k);
          return {
            level: 1, calc: false,
            prompt: r.pick(ROLES)(n, k),
            answer: {type: 'number', value: v},
            hint: 'Swapping two of the chosen gives a different outcome, so order matters. Fill the places one at a time.',
            solution: [`Order matters, so this is $${'{}^{' + n + '}P_{' + k + '}'}$: fill the $${k}$ places one after another, with one fewer choice available each time.`, `$${down(n, k)} = ${tex.num(v)}$.`]
          };
        }
        const v = C(n, k);
        return {
          level: 1, calc: false,
          prompt: r.pick(GROUPS)(n, k),
          answer: {type: 'number', value: v},
          hint: 'Only who is chosen matters, not the order: divide the ordered count by the number of orders of the group.',
          solution: [`Order does not matter, so the count is $${binom(n, k)}$.`, `$${binom(n, k)} = \\dfrac{${down(n, k)}}{${k}!} = \\dfrac{${tex.num(P(n, k))}}{${fact(k)}} = ${tex.num(v)}$.`]
        };
      }
    },
    {
      // Polygons and handshakes.
      id: 'g-polygon', level: 1,
      make(r) {
        const n = r.int(6, 16), kind = r.int(0, 2);
        if (kind === 0) {
          const v = C(n, 2) - n;
          return {
            level: 1, calc: false,
            prompt: `How many diagonals does a convex polygon with $${n}$ sides have?`,
            answer: {type: 'number', value: v},
            hint: 'Each pair of vertices gives either a side or a diagonal.',
            solution: [`There are $${binom(n, 2)} = ${C(n, 2)}$ pairs of vertices.`, `$${n}$ of them are sides, so $${C(n, 2)} - ${n} = ${v}$ are diagonals.`]
          };
        }
        if (kind === 1) {
          const v = C(n, 3);
          return {
            level: 1, calc: false,
            prompt: `How many triangles can be drawn whose three vertices are chosen from the $${n}$ vertices of a regular $${n}$-sided polygon?`,
            answer: {type: 'number', value: v},
            hint: 'No three vertices of a convex polygon lie on a line, so every set of three vertices makes a triangle.',
            solution: [`Every choice of $3$ vertices gives one triangle, and order does not matter.`, `$${binom(n, 3)} = \\dfrac{${down(n, 3)}}{6} = ${v}$.`]
          };
        }
        const v = C(n, 2);
        return {
          level: 1, calc: false,
          prompt: `In a league of $${n}$ teams, every team plays every other team exactly once. How many matches are played?`,
          answer: {type: 'number', value: v},
          hint: 'A match is an unordered pair of teams.',
          solution: [`Each match is a pair of teams, with no order.`, `$${binom(n, 2)} = \\dfrac{${n} \\times ${n - 1}}{2} = ${v}$.`]
        };
      }
    },
    {
      // Arrangements of a word with repeated letters.
      id: 'g-word', level: 2,
      make(r) {
        const w = r.pick(WORDS), counts = letterCounts(w), v = arrangements(w);
        const reps = counts.filter(([, k]) => k > 1);
        const denom = reps.map(([, k]) => `${k}!`).join('\\,');
        const describe = counts.map(([ch, k]) => `${k} ${ch}`).join(', ');
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `How many different arrangements are there of the letters of the word ${w}?` : `How many different ${w.length}-letter strings (not necessarily real words) can be made by rearranging all the letters of ${w}?`,
          answer: {type: 'number', value: v},
          hint: 'Pretend the letters are all different, then divide by the number of ways to shuffle each repeated letter among its copies.',
          solution: [`${w} has $${w.length}$ letters: ${describe}.`, `Divide $${w.length}!$ by the shuffles of the repeated letters: $\\dfrac{${w.length}!}{${denom}} = ${tex.num(v)}$.`]
        };
      }
    },
    {
      // Committees with "at least" or "exactly" conditions.
      id: 'g-committee', level: 2,
      make(r) {
        const m = r.int(5, 8), w = r.int(4, 7), k = r.int(3, 5);
        const [A, B, unit] = r.pick([['men', 'women', 'committee'], ['boys', 'girls', 'team'], ['teachers', 'students', 'panel']]);
        const kind = r.int(0, 2);
        if (kind === 0) {
          const j = r.int(1, Math.min(2, k - 1));
          const v = C(m, k - j) * C(w, j);
          return {
            level: 2, calc: false,
            prompt: `A ${unit} of $${k}$ is chosen from $${m}$ ${A} and $${w}$ ${B}. How many ${unit}s contain exactly $${j}$ ${j === 1 ? {women: 'woman', girls: 'girl', students: 'student'}[B] : B}?`,
            answer: {type: 'number', value: v},
            hint: 'Choose the two groups separately and multiply.',
            solution: [`Choose the ${B}: $${binom(w, j)} = ${C(w, j)}$. Choose the ${A}: $${binom(m, k - j)} = ${C(m, k - j)}$.`, `$${C(w, j)} \\times ${C(m, k - j)} = ${v}$.`]
          };
        }
        if (kind === 1) {
          const v = C(m + w, k) - C(m, k);
          return {
            level: 2, calc: false,
            prompt: `A ${unit} of $${k}$ is chosen from $${m}$ ${A} and $${w}$ ${B}. How many ${unit}s include at least one of the ${B}?`,
            answer: {type: 'number', value: v},
            hint: `All ${unit}s minus those with none of the ${B}.`,
            solution: [`All: $${binom(m + w, k)} = ${C(m + w, k)}$. None of the ${B}: $${binom(m, k)} = ${C(m, k)}$.`, `$${C(m + w, k)} - ${C(m, k)} = ${v}$.`]
          };
        }
        const v = C(m + w, k) - C(m, k) - w * C(m, k - 1);
        return {
          level: 2, calc: false,
          prompt: `A ${unit} of $${k}$ is chosen from $${m}$ ${A} and $${w}$ ${B}. How many ${unit}s include at least two of the ${B}?`,
          answer: {type: 'number', value: v},
          hint: `Subtract the ${unit}s with none of the ${B} and those with exactly one.`,
          solution: [`All: $${binom(m + w, k)} = ${C(m + w, k)}$.`, `None of the ${B}: $${binom(m, k)} = ${C(m, k)}$. Exactly one: $${w} \\times ${binom(m, k - 1)} = ${w * C(m, k - 1)}$.`, `$${C(m + w, k)} - ${C(m, k)} - ${w * C(m, k - 1)} = ${v}$.`]
        };
      }
    },
    {
      // Stars and bars: non-negative, positive, or at least t each.
      id: 'g-stars', level: 2,
      make(r) {
        const k = r.int(3, 5), kind = r.int(0, 2);
        if (kind === 0) {
          const n = r.int(5, 14), v = C(n + k - 1, k - 1);
          const vars = ['a', 'b', 'c', 'd', 'e'].slice(0, k);
          return {
            level: 2, calc: false,
            prompt: `How many ordered ${k === 3 ? 'triples' : k === 4 ? 'quadruples' : '5-tuples'} $(${vars.join(', ')})$ of non-negative integers satisfy $${vars.join(' + ')} = ${n}$?`,
            answer: {type: 'number', value: v},
            hint: `Stars and bars: $${n}$ stars and $${k - 1}$ bars.`,
            solution: [`Each solution is a row of $${n}$ stars and $${k - 1}$ bars; the piles between bars are the values.`, `Choose the bar positions: $${binom(n + k - 1, k - 1)} = ${v}$.`]
          };
        }
        if (kind === 1) {
          const n = r.int(k + 2, 16), v = C(n - 1, k - 1);
          const vars = ['a', 'b', 'c', 'd', 'e'].slice(0, k);
          return {
            level: 2, calc: false,
            prompt: `How many ordered ${k === 3 ? 'triples' : k === 4 ? 'quadruples' : '5-tuples'} $(${vars.join(', ')})$ of positive integers satisfy $${vars.join(' + ')} = ${n}$?`,
            answer: {type: 'number', value: v},
            hint: 'Give each variable $1$ first, then share the rest freely.',
            solution: [`Subtract $1$ from each variable: the new variables are non-negative and add up to $${n - k}$.`, `Stars and bars: $${binom(n - k + k - 1, k - 1)} = ${v}$.`]
          };
        }
        const t = r.int(1, 3), n = k * t + r.int(2, 8), v = C(n - k * t + k - 1, k - 1);
        const who = r.pick(['children', 'friends', 'players']);
        const what = r.pick(['identical sweets', 'identical marbles', 'identical stickers']);
        return {
          level: 2, calc: false,
          prompt: `In how many ways can $${n}$ ${what} be shared among $${k}$ ${who} so that each gets at least $${t}$?`,
          answer: {type: 'number', value: v},
          hint: 'Hand out the compulsory ones first, then share the rest with no restriction.',
          solution: [`Give each of the $${k}$ ${who} $${t}$, using $${k * t}$; $${n - k * t}$ are left to share freely.`, `Stars and bars with $${n - k * t}$ stars and $${k - 1}$ bars: $${binom(n - k * t + k - 1, k - 1)} = ${v}$.`]
        };
      }
    },
    {
      // Lattice paths through a marked point.
      id: 'g-lattice', level: 2,
      make(r) {
        const m = r.int(4, 7), n = r.int(3, 5), a = r.int(1, m - 1), b = r.int(1, n - 1);
        const to = C(a + b, a), from = C(m - a + n - b, m - a), through = to * from, all = C(m + n, m);
        const avoid = r.chance(0.5);
        return {
          level: 2, calc: false,
          prompt: `On the $${m}$ by $${n}$ grid shown, a route goes along grid lines from $A$ to $B$, moving only right or up. How many routes ${avoid ? 'do not pass' : 'pass'} through the point $P$, which is $${a}$ along and $${b}$ up from $A$?`,
          figure: gridFigure(m, n, [a, b]),
          answer: {type: 'number', value: avoid ? all - through : through},
          hint: 'Routes through $P$ = (routes from $A$ to $P$) × (routes from $P$ to $B$).',
          solution: [
            `From $A$ to $P$: $${a}$ step${a > 1 ? 's' : ''} right and $${b}$ up, so $${binom(a + b, a)} = ${to}$ routes. From $P$ to $B$: $${binom(m - a + n - b, m - a)} = ${from}$ routes.`,
            `Through $P$: $${to} \\times ${from} = ${through}$.`,
            ...(avoid ? [`All routes: $${binom(m + n, m)} = ${all}$, so $${all} - ${through} = ${all - through}$ avoid $P$.`] : [])
          ]
        };
      }
    },
    {
      // Coefficient of x^k in (a + bx)^n.
      id: 'g-coef', level: 2,
      make(r) {
        const n = r.int(4, 7), k = r.int(1, n - 1);
        const a = r.pick([1, 2, 3, -1, -2]), b = r.pick([1, 2, 3, -1, -2, -3]);
        const v = C(n, k) * a ** (n - k) * b ** k;
        const br = `${a}${tex.coef(b, 'x')}`;
        const xk = k === 1 ? 'x' : `x^{${k}}`;
        const term = `\\binom{${n}}{${k}}\\,(${a})^{${n - k}}\\,(${b})^{${k}}`;
        return {
          level: 2, calc: false,
          prompt: `Find the coefficient of $${xk}$ in the expansion of $(${br})^{${n}}$.`,
          answer: {type: 'number', value: v},
          hint: `The $${xk}$ term comes from choosing the $x$-term in $${k}$ of the $${n}$ brackets. Keep the signs.`,
          solution: [`The term in $${xk}$ is $\\binom{${n}}{${k}} (${a})^{${n - k}} (${tex.coef(b, 'x', true)})^{${k}}$: choose which $${k}$ bracket${k > 1 ? 's give' : ' gives'} the $x$-term.`, `Its coefficient is $${term} = ${C(n, k)} \\times ${par(a ** (n - k))} \\times ${par(b ** k)} = ${tex.num(v)}$.`]
        };
      }
    },
    {
      // Constant term of (x^p + c/x^q)^n.
      id: 'g-constant', level: 3,
      make(r) {
        let p, q, j, n;
        do {
          p = r.int(1, 2); q = r.int(1, 2); j = r.int(1, 5);
          n = j * (p + q) / p;
        } while (!Number.isInteger(n) || n < 3 || n > 9 || j >= n);
        const c = r.pick([1, 2, 3, -1, -2]);
        const v = C(n, j) * c ** j;
        const first = p === 1 ? 'x' : 'x^{2}';
        const second = `${c < 0 ? '-' : '+'} \\dfrac{${Math.abs(c)}}{${q === 1 ? 'x' : 'x^{2}'}}`;
        return {
          level: 3, calc: false,
          prompt: `Find the constant term in the expansion of $\\left(${first} ${second}\\right)^{${n}}$.`,
          answer: {type: 'number', value: v},
          hint: 'If the second term is picked $k$ times, find the power of $x$ in terms of $k$ and set it to $0$.',
          solution: [
            `Picking the second term $k$ times gives $${p === 1 ? `x^{${n} - k}` : `x^{2(${n} - k)}`} \\cdot ${q === 1 ? 'x^{-k}' : 'x^{-2k}'} = x^{${p * n} - ${p + q}k}$.`,
            `The power is $0$ when $k = ${j}$.`,
            `That term is $\\binom{${n}}{${j}} (${c})^{${j}} = ${C(n, j)} \\times ${par(c ** j)} = ${tex.num(v)}$.`
          ]
        };
      }
    },
    {
      // No two consecutive: the gap trick.
      id: 'g-gaps', level: 3,
      make(r) {
        const n = r.int(9, 20), k = r.int(2, 4), v = C(n - k + 1, k);
        const story = r.pick([
          `In how many ways can $${k}$ numbers be chosen from $1, 2, \\dots, ${n}$ so that no two chosen numbers are consecutive?`,
          `A row has $${n}$ seats. In how many ways can $${k}$ seats be chosen for $${k}$ identical parcels so that no two chosen seats are next to each other?`,
          `Along a street there are $${n}$ lamp posts in a row. The council will paint $${k}$ of them gold, with no two gold posts next to each other. How many choices are there?`
        ]);
        return {
          level: 3, calc: false,
          prompt: story,
          answer: {type: 'number', value: v},
          hint: 'Close up the compulsory gaps: subtract $0, 1, 2, \\dots$ from the chosen positions in increasing order.',
          solution: [
            `If the chosen positions are $${Array.from({length: k}, (_, i) => `a_${i + 1}`).join(' < ')}$ with gaps of at least $2$, then $${Array.from({length: k}, (_, i) => (i ? `a_${i + 1} - ${i}` : 'a_1')).join(' < ')}$ are $${k}$ different numbers from $1$ to $${n - k + 1}$; conversely, adding $${Array.from({length: k}, (_, i) => i).join(', ')}$ back turns any such $${k}$ numbers into a valid choice.`,
            `So the count is $${binom(n - k + 1, k)} = ${v}$.`
          ]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Arrange or choose?',
        layout: 'board',
        beats: [
          {say: 'Every counting problem in this topic starts with one question. Am I arranging things in order, or only choosing them?',
            do: [{title: 'Arrange or choose?'}, {text: 'If I swap two chosen objects, is it different?', tone: 'accent'}]},
          {say: 'Eight club members. A captain, a vice captain and a secretary are different jobs, so order matters. Eight times seven times six is three hundred and thirty six.',
            do: [{math: '{}^8P_3 = 8 \\times 7 \\times 6 = 336', id: 'p'}]},
          {say: 'A team of three has no jobs. Each team appears in those three hundred and thirty six lists six times, once for each order of its members.',
            do: [{math: '3! = 6 \\text{ orders per team}', id: 'six'}]},
          {say: 'So divide by three factorial. There are fifty six teams. This is eight choose three.',
            do: [{math: '\\binom{8}{3} = \\dfrac{336}{6} = 56', id: 'c'}, {box: 'c'}]},
          {say: 'In general, n choose k is n factorial over k factorial times n minus k factorial. And choosing who is in is the same as choosing who is left out.',
            do: [{clear: 'board'}, {math: '\\binom{n}{k} = \\dfrac{n!}{k!\\,(n-k)!} = \\binom{n}{n-k}', id: 'gen'}, {box: 'gen'}]}
        ]
      },
      {
        chapter: 'Repeated letters',
        layout: 'board',
        beats: [
          {say: 'How many ways can you arrange the letters of banana? Pretend the letters are all different first. Six factorial.',
            do: [{title: 'Repeated letters'}, {math: 'B\\,\\cblue{A_1}\\,N_1\\,\\cblue{A_2}\\,N_2\\,\\cblue{A_3}: \\quad 6!', id: 'b'}]},
          {say: 'But shuffling the three As among themselves gives the same word. So does swapping the two Ns. Each real word was counted three factorial times two factorial times.',
            do: [{math: '\\dfrac{6!}{3!\\,2!} = \\dfrac{720}{12} = 60', id: 'b2'}, {box: 'b2'}]},
          {say: 'The famous one is Mississippi. Eleven letters: four I, four S, two P.',
            do: [{clear: 'board'}, {math: '\\text{MISSISSIPPI}: \\; 11 \\text{ letters}', id: 'm'}]},
          {say: 'Eleven factorial over four factorial, four factorial and two factorial. That is thirty four thousand, six hundred and fifty.',
            do: [{math: '\\dfrac{11!}{4!\\,4!\\,2!} = 34\\,650', id: 'm2'}, {box: 'm2'}]}
        ]
      },
      {
        chapter: 'Paths are words',
        layout: 'split',
        figure: {view: [-0.8, 5.8, -0.8, 3.8], equal: true},
        beats: [
          {say: 'Back to the grid. How many right or up routes go from A to B across this five by three grid?',
            do: [{title: 'Lattice paths'}, {draw: gridItems(5, 3)}]},
          {say: 'Follow one route and write R for each step right and U for each step up.',
            do: [{draw: {seg: [[0, 0], [2, 0], [2, 1], [4, 1], [4, 3], [5, 3]], id: 'route', color: 'yellow'}}, {math: 'RR\\,U\\,RR\\,UU\\,R', id: 'w'}]},
          {say: 'Every route is a word with five Rs and three Us. And every such word is a route.',
            do: [{text: '$5$ letters $R$, $3$ letters $U$, in any order.'}]},
          {say: 'Choose which three of the eight steps are up. That is eight choose three, fifty six routes.',
            do: [{math: '\\binom{8}{3} = 56', id: 'ans'}, {box: 'ans'}]},
          {say: 'This matches the adding table from before. Routes through a point multiply: routes to the point, times routes from it.',
            do: [{text: 'Through $P$: (to $P$) $\\times$ (from $P$).', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Stars and bars',
        layout: 'split',
        figure: {view: [-0.8, 13, -1, 3], equal: true},
        beats: [
          {say: 'Ten identical sweets are shared among four children. Some children may get none. How many shares are possible?',
            do: [{title: 'Stars and bars'}, {math: 'a + b + c + d = 10,\\quad a, b, c, d \\ge 0', id: 'eq'}]},
          {say: 'Line the sweets up as stars, and put three bars among them. The bars cut the row into four piles, one for each child.',
            do: [{draw: starsBars([2, 3, 1, 4])}, {math: '2 + 3 + 1 + 4', id: 'sh'}]},
          {say: 'Every share is one row of ten stars and three bars. So choose which three of the thirteen places are bars.',
            do: [{math: '\\binom{13}{3} = 286', id: 'nn'}, {box: 'nn'}]},
          {say: 'If every child must get at least one, give each child one sweet first. Then share the six that are left freely.',
            do: [{clear: 'board'}, {math: 'a, b, c, d \\ge 1: \\quad \\binom{6 + 3}{3} = \\binom{9}{3} = 84', id: 'pos'}]},
          {say: 'Your turn. How many triples of positive integers add up to nine?',
            do: [{clear: 'board'}, {math: 'a + b + c = 9,\\quad a, b, c \\ge 1', id: 't'}, {try: 'How many ordered triples of positive integers satisfy $a + b + c = 9$?', seconds: 7}]},
          {say: 'Give each one first, leaving six to share among three. Eight choose two, which is twenty eight.',
            do: [{answer: '$\\binom{6 + 2}{2} = \\binom{8}{2} = 28$'}]}
        ]
      },
      {
        chapter: 'Pascal’s triangle',
        layout: 'split',
        figure: {view: [-6, 6, -0.7, 5.7], equal: true},
        beats: [
          {say: 'Write the numbers n choose k in rows, and you get Pascal’s triangle.',
            do: [{title: 'Pascal’s triangle'}, {draw: [0, 1, 2, 3, 4].flatMap(n => pascalRow(n))}]},
          {say: 'Each number is the sum of the two above it. A group of k either contains the last person or it does not.',
            do: [{draw: pascalRow(5, 'yellow')}, {highlight: 'pr4_1'}, {highlight: 'pr4_2'}, {highlight: 'pr5_2'}, {math: '\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}', id: 'pas'}]},
          {say: 'The rows are symmetric, because choosing k is the same as leaving out n minus k. And each row adds up to two to the power n, the number of all subsets.',
            do: [{math: '1 + 5 + 10 + 10 + 5 + 1 = 32 = 2^5', id: 'rs'}]},
          {say: 'Add down a diagonal and the total sits just below the end, on the other side. One plus three plus six is ten. That is the hockey stick identity.',
            do: [{highlight: 'pr2_2'}, {highlight: 'pr3_2'}, {highlight: 'pr4_2'}, {math: '\\binom{2}{2} + \\binom{3}{2} + \\binom{4}{2} = \\binom{5}{3}', id: 'hs'}]}
        ]
      },
      {
        chapter: 'The binomial theorem',
        layout: 'board',
        beats: [
          {say: 'Expanding a plus b to the power n means picking a or b from each of n brackets. The terms where b is picked k times number n choose k.',
            do: [{clear: 'board'}, {title: 'The binomial theorem'}, {math: '(a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^{k}', id: 'bt'}, {box: 'bt'}]},
          {say: 'So the rows of Pascal’s triangle are the coefficients. For example, a plus b to the fourth is one, four, six, four, one.',
            do: [{math: '(a+b)^4 = a^4 + 4a^3b + 6a^2b^2 + 4ab^3 + b^4', id: 'b4'}]},
          {say: 'Contest question. What is the coefficient of x cubed in two minus x, all to the power six?',
            do: [{clear: 'board'}, {math: '(2 - x)^6: \\quad [x^3]\\;?', id: 'q'}]},
          {say: 'Pick minus x from three brackets, in six choose three ways, and two from the other three. Keep the sign.',
            do: [{math: '\\binom{6}{3}\\,2^{3}\\,(-1)^{3}', id: 's1'}]},
          {say: 'Twenty times eight times minus one. The coefficient is minus one hundred and sixty.',
            do: [{math: '20 \\times 8 \\times (-1) = -160', id: 's2'}, {box: 's2'}]}
        ]
      },
      {
        chapter: 'A common trap',
        layout: 'board',
        beats: [
          {say: 'Split six people into three pairs. Choose the first pair, then the second, then the third: fifteen times six times one is ninety.',
            do: [{clear: 'board'}, {title: 'Unlabelled groups'}, {math: '\\binom{6}{2}\\binom{4}{2}\\binom{2}{2} = 90', id: 'w', note: 'counts labelled pairs'}, {strike: 'w'}]},
          {say: 'But the pairs have no labels. The same split was counted once for every order of its three pairs, which is three factorial times.',
            do: [{text: 'The pairs are not first, second and third.', tone: 'warn'}]},
          {say: 'So divide by six. There are fifteen ways.',
            do: [{math: '90 \\div 3! = 15', id: 'r'}, {box: 'r'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Ordered choices multiply down. Unordered choices divide by k factorial. Repeated letters divide by the factorial of each repeat.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['${}^nP_k = n!/(n-k)!$, and $\\binom{n}{k} = {}^nP_k / k!$', 'Repeats: $n!/(a!\\,b!\\cdots)$']}]},
          {say: 'Grid routes are words, so they are binomial coefficients. Identical objects into different boxes is stars and bars.',
            do: [{list: ['Paths: $\\binom{m+n}{m}$', 'Stars and bars: $\\binom{n+k-1}{k-1}$']}]},
          {say: 'And the coefficient of x to the k in a plus b x to the n is n choose k, times a to the n minus k, times b to the k.',
            do: [{math: '[x^k]\\,(a + bx)^n = \\binom{n}{k} a^{n-k} b^k', id: 'k'}]}
        ]
      }
    ]
  }
};
