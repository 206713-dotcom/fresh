// Inclusion–exclusion (Vertex Senior): two- and three-set PIE with Venn diagrams, counting integers up to N
// divisible by none of a set of numbers, Euler's phi via PIE, derangements (formula and recurrence),
// surjections onto small sets, upper bounds in stars and bars, and overcounting-then-correcting in general.
import {gcd, tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const C = (n, k) => (k < 0 || k > n || n < 0 ? 0 : Math.round(fact(n) / fact(k) / fact(n - k)));
const lcm = (a, b) => a / gcd(a, b) * b;
const fl = (N, d) => Math.floor(N / d);
/** Derangement numbers by the recurrence D_n = (n − 1)(D_{n−1} + D_{n−2}). */
const DER = (() => { const d = [1, 0]; for (let n = 2; n <= 12; n++) d[n] = (n - 1) * (d[n - 1] + d[n - 2]); return d; })();
const red = (n, d) => { const g = gcd(n, d) || 1; return [n / g, d / g]; };
const fans = (n, d) => { const [a, b] = red(n, d); return {type: 'number', value: a / b, exact: b === 1 ? `${a}` : `${a}/${b}`, form: 'fraction'}; };
const binom = (n, k) => `\\binom{${n}}{${k}}`;
const floorTex = (N, d) => `\\lfloor ${N}/${d} \\rfloor`;

/** All non-empty subsets of an array. */
const subsets = arr => {
  const out = [];
  for (let m = 1; m < 1 << arr.length; m++) out.push(arr.filter((_, i) => m >> i & 1));
  return out;
};

// Two-circle Venn (counts optional).
const V2 = [[3.8, 3.2], [6.2, 3.2]];
const venn2Items = ({a, i, b, o, nameA, nameB}) => [
  {rect: [[0, 0], 10, 6.4], color: 'white'},
  {circle: [V2[0], 2.5], id: 'cA', color: 'blue'}, {circle: [V2[1], 2.5], id: 'cB', color: 'pink'},
  {label: [1.2, 5.85], text: nameA, color: 'blue'}, {label: [8.8, 5.85], text: nameB, color: 'pink'},
  ...(a === undefined ? [] : [
    {label: [2.45, 3.2], text: `$${a}$`, id: 'vA'}, {label: [5, 3.2], text: `$${i}$`, id: 'vI'},
    {label: [7.55, 3.2], text: `$${b}$`, id: 'vB'}, {label: [0.8, 0.7], text: `$${o}$`, id: 'vO'}])
];

// Three-circle Venn; regions in the order a, b, c, ab, ac, bc, abc, none.
const V3 = [[3.6, 4.7], [6.4, 4.7], [5, 2.4]];
const V3_SPOTS = [[2.7, 5.4], [7.3, 5.4], [5, 1.1], [5, 5.6], [3.8, 3.2], [6.2, 3.2], [5, 4.0], [0.7, 0.6]];
const venn3Items = (names, regions = null) => [
  {rect: [[0, 0], 10, 7.6], color: 'white'},
  {circle: [V3[0], 2.3], id: 'c1', color: 'blue'}, {circle: [V3[1], 2.3], id: 'c2', color: 'pink'}, {circle: [V3[2], 2.3], id: 'c3', color: 'green'},
  {label: [1.3, 7.1], text: names[0], color: 'blue'}, {label: [8.7, 7.1], text: names[1], color: 'pink'}, {label: [8.4, 1.0], text: names[2], color: 'green'},
  ...(regions ? regions.map((v, k) => ({label: V3_SPOTS[k], text: `$${v}$`, id: `r${k}`})) : [])
];
const venn3 = (names, regions) => ({view: [-0.3, 10.3, -0.3, 7.9], equal: true, items: venn3Items(names, regions)});

/** PIE for "divisible by at least one of ds" up to N, with the TeX of each layer. */
function pieDiv(N, ds) {
  const layers = [];
  let union = 0;
  for (let k = 1; k <= ds.length; k++) {
    const terms = subsets(ds).filter(s => s.length === k).map(s => s.reduce(lcm, 1));
    const sum = terms.reduce((t, d) => t + fl(N, d), 0);
    layers.push({k, terms, sum});
    union += (k % 2 ? 1 : -1) * sum;
  }
  return {union, layers};
}

/** Surjections from k labelled objects onto m labelled boxes. */
const onto = (k, m) => Array.from({length: m + 1}, (_, i) => (i % 2 ? -1 : 1) * C(m, i) * (m - i) ** k).reduce((s, x) => s + x, 0);

const PRIMES = [2, 3, 5, 7, 11, 13];
const CLUBS = [['football', 'tennis'], ['French', 'Spanish'], ['the choir', 'the orchestra'], ['chess', 'drama'], ['a cat', 'a dog']];
const THREE = [['French', 'German', 'Spanish'], ['football', 'hockey', 'cricket'], ['tea', 'coffee', 'juice'], ['maths club', 'art club', 'coding club']];

export default {
  id: 'co-pie',
  title: 'Inclusion–exclusion',
  unit: 'combinatorics',
  tier: 'advanced',
  requires: ['co-combinations'],
  contests: ['AMC 12', 'AIME', 'UKMT Senior', 'BMO1'],
  summary: 'Count a union by adding, subtracting the overlaps and adding back the triple overlaps; apply it to divisibility, Euler’s phi, derangements and onto functions.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'The principle of inclusion–exclusion (PIE) is the grown-up version of "do not count the overlap twice". Add the sizes of the sets, subtract the pairwise overlaps, add back the triple overlaps, and so on with alternating signs. It turns hard "none of these" conditions into easy "all of these" counts, and it is the engine behind Euler’s phi function, derangements and onto functions.',
    sections: [
      {
        title: 'Two and three sets',
        body: [
          'For two sets, adding $|A| + |B|$ counts the overlap twice, so take it off once: $|A \\cup B| = |A| + |B| - |A \\cap B|$. In a class of $30$ where $18$ play football, $15$ play tennis and $7$ play both, $18 + 15 - 7 = 26$ play at least one, so $4$ play neither.',
          'For three sets, adding $|A| + |B| + |C|$ counts the region in all three **three** times; subtracting the three pairwise overlaps removes it three times; so it must be added back once. That gives the three-set formula in the box below.',
          'Check any region of the Venn diagram: a point in exactly two sets is counted $2 - 1 = 1$ time, a point in all three is counted $3 - 3 + 1 = 1$ time. Every point of the union is counted exactly once, which is the whole proof.'
        ],
        formula: '|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|',
        tip: 'With survey data, fill the Venn diagram from the inside out: the triple overlap first, then the "exactly two" regions, then the "only one" regions.'
      },
      {
        title: 'The general principle and "none of"',
        body: [
          'For any number of sets, $|A_1 \\cup \\cdots \\cup A_n| = \\sum |A_i| - \\sum |A_i \\cap A_j| + \\sum |A_i \\cap A_j \\cap A_k| - \\cdots$, with the sign of a $k$-fold intersection equal to $(-1)^{k+1}$. A point in exactly $m$ of the sets is counted $\\binom{m}{1} - \\binom{m}{2} + \\binom{m}{3} - \\cdots = 1$ time, by the binomial theorem applied to $(1 - 1)^m = 0$.',
          'The real use is the complement: "none of the properties" $=$ total $-$ union. The intersections are usually easy, because "has properties $i$ **and** $j$" is a single clean condition.',
          '**Divisibility.** The integers up to $N$ divisible by $d$ number $\\lfloor N/d \\rfloor$, and "divisible by $a$ and by $b$" means divisible by $\\operatorname{lcm}(a, b)$. So the integers from $1$ to $1000$ divisible by none of $2, 3, 5$ number $1000 - (500 + 333 + 200) + (166 + 100 + 66) - 33 = 266$.'
        ],
        formula: '\\#(\\text{none}) = N - \\sum |A_i| + \\sum |A_i \\cap A_j| - \\cdots'
      },
      {
        title: 'Euler’s phi function',
        body: [
          'Euler’s $\\varphi(n)$ counts the integers from $1$ to $n$ that are coprime to $n$. If the distinct primes dividing $n$ are $p_1, \\dots, p_r$, an integer is coprime to $n$ exactly when it is divisible by none of them, and every intersection count is exact because each $p_i$ divides $n$.',
          'PIE then factorises: $\\varphi(n) = n - \\sum \\frac{n}{p_i} + \\sum \\frac{n}{p_i p_j} - \\cdots = n\\left(1 - \\frac{1}{p_1}\\right)\\cdots\\left(1 - \\frac{1}{p_r}\\right)$. For $360 = 2^3 \\cdot 3^2 \\cdot 5$: $\\varphi(360) = 360 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 96$.',
          'Only the **distinct** primes matter, not their powers: $\\varphi(2025) = \\varphi(3^4 \\cdot 5^2) = 2025 \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 1080$.'
        ],
        formula: '\\varphi(n) = n \\prod_{p \\mid n} \\left(1 - \\frac{1}{p}\\right)'
      },
      {
        title: 'Derangements',
        body: [
          'A **derangement** is a permutation with no fixed point: $n$ letters in $n$ addressed envelopes with every letter in a wrong envelope. Let $A_i$ be the arrangements with letter $i$ correct; any $k$ chosen letters can all be correct in $(n-k)!$ ways, and there are $\\binom{n}{k}$ ways to choose them. Since $\\binom{n}{k}(n-k)! = \\frac{n!}{k!}$, PIE gives the formula in the box below.',
          'For example $D_4 = 24 - 24 + 12 - 4 + 1 = 9$ and $D_5 = 44$. The values $D_1, D_2, \\dots$ are $0, 1, 2, 9, 44, 265, 1854$. They also satisfy the recurrence $D_n = (n-1)(D_{n-1} + D_{n-2})$: letter $1$ goes to one of $n - 1$ wrong envelopes, say envelope $j$, and then either letter $j$ goes to envelope $1$ (leaving a derangement of $n - 2$) or it does not (which behaves like a derangement of $n - 1$).',
          'Exactly $j$ fixed points: choose them in $\\binom{n}{j}$ ways and derange the rest: $\\binom{n}{j} D_{n-j}$. The probability of no fixed point, $D_n / n!$, settles very quickly near $\\frac{1}{e} \\approx 0.368$.'
        ],
        formula: 'D_n = n!\\left(1 - \\frac{1}{1!} + \\frac{1}{2!} - \\cdots + \\frac{(-1)^n}{n!}\\right)'
      },
      {
        title: 'Onto functions and upper bounds',
        body: [
          '**Surjections.** To give $k$ different books to $m$ children so that every child gets at least one, let $A_i$ be "child $i$ gets nothing". Then $|A_{i_1} \\cap \\cdots \\cap A_{i_j}| = (m - j)^k$, so the number of onto assignments is $\\sum_{j=0}^{m} (-1)^j \\binom{m}{j} (m - j)^k$. For $5$ books and $3$ children: $3^5 - 3 \\cdot 2^5 + 3 \\cdot 1^5 = 150$.',
          '**Upper bounds in stars and bars.** Solutions of $a + b + c = 12$ with $0 \\le a, b, c \\le 5$: let $A$ be "$a \\ge 6$", and so on. Substituting $a = a\' + 6$ shows $|A| = \\binom{8}{2}$; two variables at least $6$ leave $0$ to share, $\\binom{2}{2} = 1$. So the count is $\\binom{14}{2} - 3\\binom{8}{2} + 3\\binom{2}{2} = 91 - 84 + 3 = 10$.',
          '**Overcount, then correct.** The same spirit solves "no two equal letters adjacent": arrangements of AABBCC number $90$; glue a pair to count arrangements where it is adjacent, and run PIE over the three pairs: $90 - 3 \\cdot 30 + 3 \\cdot 12 - 6 = 30$.'
        ],
        formula: '\\#\\{\\text{onto } m\\} = \\sum_{j=0}^{m} (-1)^j \\binom{m}{j} (m-j)^k',
        tip: 'PIE works whenever the "bad" events are easy to count in combination. Name the bad events $A_1, \\dots, A_n$ first; then each intersection is one calculation.'
      }
    ],
    keyFacts: [
      {label: 'Two sets', tex: '|A \\cup B| = |A| + |B| - |A \\cap B|'},
      {label: 'Three sets', tex: '|A\\cup B\\cup C| = \\textstyle\\sum|A| - \\sum|A\\cap B| + |A\\cap B\\cap C|'},
      {label: 'Divisible by a and b', tex: '\\lfloor N / \\operatorname{lcm}(a, b) \\rfloor'},
      {label: 'Euler’s phi', tex: '\\varphi(n) = n\\prod_{p \\mid n}(1 - 1/p)'},
      {label: 'Derangements', tex: 'D_n = (n-1)(D_{n-1} + D_{n-2}),\\ D_1 = 0,\\ D_2 = 1'},
      {label: 'Onto functions', tex: '\\sum_j (-1)^j \\binom{m}{j}(m-j)^k'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Divisible by none',
      level: 1,
      question: 'How many integers from $1$ to $1000$ are divisible by none of $3$, $5$ and $7$?',
      steps: [
        {text: '"None of" is hard to count directly, so count the union (divisible by at least one) with PIE and subtract it from $1000$.'},
        {text: 'Singles: multiples of $3$, $5$, $7$. Floors count multiples exactly.', tex: '333 + 200 + 142 = 675'},
        {text: 'Pairs: divisible by $3$ and $5$ means by $15$, and so on. These were counted twice above, so subtract them once.', tex: '\\lfloor 1000/15 \\rfloor + \\lfloor 1000/21 \\rfloor + \\lfloor 1000/35 \\rfloor = 66 + 47 + 28 = 141'},
        {text: 'Triple: multiples of $105$ were added three times and subtracted three times, so add them back once.', tex: '\\lfloor 1000/105 \\rfloor = 9'},
        {text: 'Union $675 - 141 + 9 = 543$, so the answer is the rest.', tex: '1000 - 543 = 457'}
      ],
      answer: '$457$'
    },
    {
      title: 'Euler’s phi by PIE',
      level: 2,
      question: 'How many of the integers $1, 2, \\dots, 360$ share no common factor (other than $1$) with $360$?',
      steps: [
        {text: 'Since $360 = 2^3 \\cdot 3^2 \\cdot 5$, a number shares a factor with $360$ exactly when it is divisible by $2$, $3$ or $5$. We want those divisible by none.'},
        {text: 'Because $2, 3, 5$ all divide $360$, every floor is exact, and PIE becomes a product.', tex: '360 - (180 + 120 + 72) + (60 + 36 + 24) - 12 = 96'},
        {text: 'The same number comes from the product formula, which is quicker to use next time.', tex: '\\varphi(360) = 360 \\cdot \\tfrac{1}{2} \\cdot \\tfrac{2}{3} \\cdot \\tfrac{4}{5} = 96'}
      ],
      answer: '$96$'
    },
    {
      title: 'Exactly two letters in the right envelope',
      level: 2,
      question: 'Six letters are put into six addressed envelopes at random, one per envelope. In how many of the $720$ ways do exactly two letters end up in the correct envelope?',
      steps: [
        {text: 'First choose which two letters are correct: $\\binom{6}{2} = 15$ ways.'},
        {text: 'The other four letters must all be wrong: that is a derangement of $4$. By PIE, $D_4 = 4! - \\binom{4}{1}3! + \\binom{4}{2}2! - \\binom{4}{3}1! + \\binom{4}{4}0!$.', tex: 'D_4 = 24 - 24 + 12 - 4 + 1 = 9'},
        {text: 'Each choice of the two correct letters pairs with each derangement of the rest.', tex: '15 \\times 9 = 135'}
      ],
      answer: '$135$'
    },
    {
      title: 'Every child gets a book',
      level: 3,
      question: 'Six different books are given to four children so that every child receives at least one book. In how many ways can this be done?',
      steps: [
        {text: 'Without the condition each book chooses a child: $4^6$ ways. Let $A_i$ be the bad event "child $i$ gets nothing".'},
        {text: 'If a given set of $j$ children gets nothing, each book has $4 - j$ choices, and there are $\\binom{4}{j}$ such sets.', tex: '\\left|\\bigcup A_i\\right| = 4 \\cdot 3^6 - 6 \\cdot 2^6 + 4 \\cdot 1^6'},
        {text: 'Subtract the union from the total.', tex: '4^6 - 4 \\cdot 3^6 + 6 \\cdot 2^6 - 4 \\cdot 1^6 = 4096 - 2916 + 384 - 4 = 1560'},
        {text: 'Sense check: split by the shape of the shares. Shares $3,1,1,1$ give $\\binom{6}{3} \\cdot 4 \\cdot 3! = 480$; shares $2,2,1,1$ give $\\frac{6!}{2!\\,2!} \\cdot \\binom{4}{2} = 1080$. Total $1560$.'}
      ],
      answer: '$1560$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Integers up to $100$ divisible by $4$ or $6$: $25 + 16 - \\lfloor 100/24 \\rfloor = 37$.',
      right: '$25 + 16 - \\lfloor 100/12 \\rfloor = 33$.',
      why: '"Divisible by $4$ and by $6$" means divisible by $\\operatorname{lcm}(4, 6) = 12$, not by $4 \\times 6$. The product only works when the numbers are coprime.'
    },
    {
      wrong: 'Three sets: $|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C|$.',
      right: 'Add back $|A \\cap B \\cap C|$.',
      why: 'A point in all three sets is added three times and subtracted three times, so without the last term it is not counted at all. Always check a region of the Venn diagram.'
    },
    {
      wrong: 'Survey: "$8$ study French and German" put straight into the French-and-German-only region.',
      right: 'The "only French and German" region is $8 - |F \\cap G \\cap S|$.',
      why: 'A pairwise count like $|F \\cap G|$ includes the people in all three. Fill a Venn diagram from the centre outwards.'
    },
    {
      wrong: 'Onto functions from $5$ books to $3$ children: $3^5 - 3 \\cdot 2^5 = 147$.',
      right: '$3^5 - 3 \\cdot 2^5 + 3 \\cdot 1^5 = 150$.',
      why: 'The $3 \\cdot 2^5$ term subtracts the assignments where two children get nothing twice each (once for each of the two empty children). They must be added back. Stopping PIE early is the commonest error.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'In a class of $30$ students, $18$ play football, $15$ play tennis and $7$ play both. How many play neither?',
      figure: {view: [-0.3, 10.3, -0.3, 6.7], equal: true, items: venn2Items({nameA: 'Football', nameB: 'Tennis'})},
      answer: {type: 'number', value: 4},
      hint: 'How many play at least one? Do not count the $7$ twice.',
      solution: ['At least one sport: $18 + 15 - 7 = 26$.', 'Neither: $30 - 26 = 4$.']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'How many integers from $1$ to $100$ are divisible by $2$ or by $3$ (or both)?',
      answer: {type: 'number', value: 67},
      hint: 'Multiples of $6$ are counted in both lists.',
      solution: ['Multiples of $2$: $50$. Multiples of $3$: $33$. Multiples of both, that is of $6$: $16$.', '$50 + 33 - 16 = 67$.']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'How many integers from $1$ to $120$ are divisible by none of $2$, $3$ and $5$?',
      answer: {type: 'number', value: 32},
      hint: 'Use PIE on "divisible by $2$, $3$ or $5$", or notice that $120$ is a multiple of $30$.',
      solution: ['Union: $(60 + 40 + 24) - (20 + 12 + 8) + 4 = 124 - 40 + 4 = 88$.', 'None: $120 - 88 = 32$. (Check: $120 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 32$.)']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Four letters are placed in four addressed envelopes, one in each, so that no letter is in its correct envelope. In how many ways can this be done?',
      answer: {type: 'number', value: 9},
      hint: 'PIE over "letter $i$ is correct", or the recurrence $D_n = (n-1)(D_{n-1} + D_{n-2})$ with $D_2 = 1$, $D_3 = 2$.',
      solution: ['$D_4 = 4! - \\binom{4}{1}3! + \\binom{4}{2}2! - \\binom{4}{3}1! + \\binom{4}{4}0!$.', '$= 24 - 24 + 12 - 4 + 1 = 9$. (Recurrence: $3 \\times (2 + 1) = 9$.)']},

    // ---- Level 2
    {id: 'q5', level: 2, calc: false,
      prompt: 'How many integers from $1$ to $100$ are divisible by exactly one of $2$ and $3$?',
      answer: {type: 'number', value: 51},
      hint: 'The multiples of $6$ are in both lists. They must be removed from both.',
      solution: ['Divisible by $2$ only: $50 - 16 = 34$. By $3$ only: $33 - 16 = 17$.', 'Total $34 + 17 = 51$, which is $50 + 33 - 2 \\times 16$.']},
    {id: 'q6', level: 2, calc: false,
      prompt: 'How many integers from $1$ to $1000$ are divisible by at least one of $3$, $5$ and $7$?',
      answer: {type: 'number', value: 543},
      hint: 'Three singles, three pairs (lcms $15$, $21$, $35$) and one triple ($105$).',
      solution: ['Singles: $333 + 200 + 142 = 675$. Pairs: $66 + 47 + 28 = 141$. Triple: $9$.', '$675 - 141 + 9 = 543$.']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'How many of the integers $1, 2, \\dots, 360$ are coprime to $360$?',
      answer: {type: 'number', value: 96},
      hint: 'Which primes divide $360$? Only those matter.',
      solution: ['$360 = 2^3 \\cdot 3^2 \\cdot 5$, so we want the numbers divisible by none of $2, 3, 5$.', '$\\varphi(360) = 360 \\cdot \\frac{1}{2} \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 96$.']},
    {id: 'q8', level: 2, calc: false,
      prompt: 'Of $50$ students, $25$ study French, $20$ German and $18$ Spanish. $8$ study French and German, $7$ French and Spanish, $6$ German and Spanish, and $3$ study all three. How many study none of the three languages?',
      figure: venn3(['French', 'German', 'Spanish']),
      answer: {type: 'number', value: 5},
      hint: 'Three-set PIE: add singles, subtract pairs, add the triple.',
      solution: ['At least one language: $25 + 20 + 18 - 8 - 7 - 6 + 3 = 45$.', 'None: $50 - 45 = 5$.']},
    {id: 'q9', level: 2, calc: false,
      prompt: 'Five different books are given to three children so that every child gets at least one book. In how many ways can this be done?',
      answer: {type: 'number', value: 150},
      hint: 'Subtract the assignments where some child gets nothing, using PIE over the three children.',
      solution: ['All assignments: $3^5 = 243$. Some given child empty: $2^5$ each, $3$ children. Two given children empty: $1^5$ each, $3$ pairs.', '$243 - 3 \\times 32 + 3 \\times 1 = 150$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'Five people put their hats in a box and each takes one at random. What is the probability that nobody gets their own hat? Give your answer as a fraction in lowest terms.',
      answer: fans(44, 120),
      hint: 'Count derangements of $5$ and divide by $5!$.',
      solution: ['$D_5 = 120 - 120 + 60 - 20 + 5 - 1 = 44$ (or $4 \\times (9 + 2) = 44$ from the recurrence).', '$P = \\frac{44}{120} = \\frac{11}{30}$.']},
    {id: 'q11', level: 2, calc: false,
      prompt: 'How many integers from $1$ to $1000$ are neither perfect squares nor perfect cubes?',
      answer: {type: 'number', value: 962},
      hint: 'A number that is both a square and a cube is a sixth power.',
      solution: ['Squares up to $1000$: $1^2, \\dots, 31^2$, so $31$. Cubes: $1^3, \\dots, 10^3$, so $10$. Sixth powers: $1, 64, 729$, so $3$.', 'Squares or cubes: $31 + 10 - 3 = 38$, so $1000 - 38 = 962$ are neither.']},
    {id: 'q12', level: 2, calc: false,
      prompt: 'How many of the integers from $1$ to $2025$ are coprime to $2025$?',
      answer: {type: 'number', value: 1080},
      hint: 'Factorise $2025$. Only its distinct primes matter.',
      solution: ['$2025 = 3^4 \\cdot 5^2$.', '$\\varphi(2025) = 2025 \\cdot \\frac{2}{3} \\cdot \\frac{4}{5} = 1080$.']},

    // ---- Level 3
    {id: 'q13', level: 3, calc: false,
      prompt: 'Six letters are put at random into six addressed envelopes, one per envelope. In how many of the $720$ arrangements are exactly two letters in their correct envelopes?',
      answer: {type: 'number', value: 135},
      hint: 'Choose the two correct letters, then the other four must be deranged.',
      solution: ['Choose the two correct letters: $\\binom{6}{2} = 15$.', 'Derange the other four: $D_4 = 9$.', '$15 \\times 9 = 135$.']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'How many ordered triples $(a, b, c)$ of integers with $0 \\le a, b, c \\le 5$ satisfy $a + b + c = 12$?',
      answer: {type: 'number', value: 10},
      hint: 'Count all non-negative solutions, then use PIE on the bad events "$a \\ge 6$", "$b \\ge 6$", "$c \\ge 6$".',
      solution: ['All non-negative solutions: $\\binom{14}{2} = 91$.', 'If $a \\ge 6$, put $a = a\' + 6$: then $a\' + b + c = 6$, with $\\binom{8}{2} = 28$ solutions; the same for $b$ and $c$. Two variables at least $6$: they use all $12$, $1$ solution each pair.', '$91 - 3 \\times 28 + 3 \\times 1 = 10$. (Three at least $6$ is impossible.)']},
    {id: 'q15', level: 3, calc: false,
      prompt: 'How many strings of four digits (from $0000$ to $9999$) contain at least one digit $1$ and at least one digit $2$?',
      answer: {type: 'number', value: 974},
      hint: 'The bad events are "no $1$" and "no $2$".',
      solution: ['All strings: $10^4 = 10\\,000$. No $1$: $9^4 = 6561$; no $2$: $6561$; neither $1$ nor $2$: $8^4 = 4096$.', 'Good strings: $10\\,000 - 2 \\times 6561 + 4096 = 974$.']},
    {id: 'q16', level: 3, calc: false,
      prompt: 'How many arrangements of the letters A, A, B, B, C, C have no two identical letters next to each other?',
      answer: {type: 'number', value: 30},
      hint: 'Let $X_A$ be "the two As are adjacent", and so on. Count a glued pair as a single letter.',
      solution: ['All arrangements: $\\frac{6!}{2!\\,2!\\,2!} = 90$. With the As glued: $\\frac{5!}{2!\\,2!} = 30$; the same for B and C.', 'Two pairs glued: $\\frac{4!}{2!} = 12$, three ways. All three glued: $3! = 6$.', '$90 - 3 \\times 30 + 3 \\times 12 - 6 = 30$.']},
    {id: 'q17', level: 3, calc: false,
      prompt: 'Six different jobs are shared among four workers so that every worker gets at least one job. In how many ways can this be done?',
      answer: {type: 'number', value: 1560},
      hint: 'Onto functions: $4^6 - \\binom{4}{1}3^6 + \\binom{4}{2}2^6 - \\binom{4}{3}1^6$.',
      solution: ['By PIE over "worker $i$ gets nothing": $4^6 - 4 \\cdot 3^6 + 6 \\cdot 2^6 - 4 \\cdot 1^6$.', '$= 4096 - 2916 + 384 - 4 = 1560$.']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Two-set survey: neither, or the overlap.
      id: 'g-two-sets', level: 1,
      make(r) {
        const both = r.int(2, 12), onlyA = r.int(3, 20), onlyB = r.int(3, 20), none = r.int(1, 12);
        const A = onlyA + both, B = onlyB + both, N = onlyA + onlyB + both + none;
        const [x, y] = r.pick(CLUBS);
        const askBoth = r.chance(0.5);
        const nameA = x[0].toUpperCase() + x.slice(1), nameB = y[0].toUpperCase() + y.slice(1);
        const figure = {view: [-0.3, 10.3, -0.3, 6.7], equal: true, items: venn2Items({nameA, nameB})};
        if (askBoth) {
          return {
            level: 1, calc: false,
            prompt: `In a group of $${N}$ students, $${A}$ like ${x}, $${B}$ like ${y} and $${none}$ like neither. How many like both?`,
            figure,
            answer: {type: 'number', value: both},
            hint: 'How many like at least one? Compare that with $|A| + |B|$.',
            solution: [`At least one: $${N} - ${none} = ${N - none}$.`, `$|A \\cup B| = |A| + |B| - |A \\cap B|$, so $|A \\cap B| = ${A} + ${B} - ${N - none} = ${both}$.`]
          };
        }
        return {
          level: 1, calc: false,
          prompt: `In a group of $${N}$ students, $${A}$ like ${x}, $${B}$ like ${y} and $${both}$ like both. How many like neither?`,
          figure,
          answer: {type: 'number', value: none},
          hint: 'Find how many like at least one, counting the overlap only once.',
          solution: [`At least one: $${A} + ${B} - ${both} = ${A + B - both}$.`, `Neither: $${N} - ${A + B - both} = ${none}$.`]
        };
      }
    },
    {
      // Divisible by a or b (lcm, not product), or by neither / exactly one.
      id: 'g-div-two', level: 1,
      make(r) {
        let a, b;
        do { a = r.int(2, 9); b = r.int(2, 12); } while (a >= b || b % a === 0);
        const N = r.int(5, 50) * 10, L = lcm(a, b);
        const nA = fl(N, a), nB = fl(N, b), nL = fl(N, L), union = nA + nB - nL;
        const kind = r.int(0, 2);
        const ask = ['by $' + a + '$ or by $' + b + '$ (or both)', 'by neither $' + a + '$ nor $' + b + '$', 'by exactly one of $' + a + '$ and $' + b + '$'][kind];
        const value = [union, N - union, union - nL][kind];
        return {
          level: 1, calc: false,
          prompt: `How many integers from $1$ to $${N}$ are divisible ${ask}?`,
          answer: {type: 'number', value},
          hint: `"Divisible by $${a}$ and by $${b}$" means divisible by their lowest common multiple.`,
          solution: [
            `Multiples of $${a}$: $${floorTex(N, a)} = ${nA}$. Multiples of $${b}$: $${floorTex(N, b)} = ${nB}$. Both: multiples of $\\operatorname{lcm}(${a}, ${b}) = ${L}$, $${floorTex(N, L)} = ${nL}$.`,
            `At least one: $${nA} + ${nB} - ${nL} = ${union}$.`,
            ...(kind === 1 ? [`Neither: $${N} - ${union} = ${value}$.`] : kind === 2 ? [`Exactly one: remove the $${nL}$ that are in both, $${union} - ${nL} = ${value}$.`] : [])
          ]
        };
      }
    },
    {
      // Divisible by none of three primes up to N.
      id: 'g-div-none', level: 2,
      make(r) {
        const ps = r.pickN(PRIMES.slice(0, 5), 3).sort((x, y) => x - y);
        const N = r.int(10, 100) * 10;
        const {union, layers} = pieDiv(N, ps);
        const line = l => l.terms.map(d => fl(N, d)).join(' + ');
        return {
          level: 2, calc: false,
          prompt: `How many integers from $1$ to $${N}$ are divisible by none of $${ps[0]}$, $${ps[1]}$ and $${ps[2]}$?`,
          answer: {type: 'number', value: N - union},
          hint: 'Count the union with PIE (singles, pairs, triple) and subtract from the total. Use floors.',
          solution: [
            `Singles: $${line(layers[0])} = ${layers[0].sum}$. Pairs (divisors $${layers[1].terms.join(', ')}$): $${line(layers[1])} = ${layers[1].sum}$. Triple (divisor $${layers[2].terms[0]}$): $${layers[2].sum}$.`,
            `Union: $${layers[0].sum} - ${layers[1].sum} + ${layers[2].sum} = ${union}$.`,
            `None: $${N} - ${union} = ${N - union}$.`
          ]
        };
      }
    },
    {
      // Euler's phi of p^a q^b (r^c).
      id: 'g-phi', level: 2,
      make(r) {
        const k = r.chance(0.6) ? 2 : 3;
        let ps, es, n;
        do {
          ps = r.pickN(PRIMES.slice(0, 5), k).sort((x, y) => x - y);
          es = ps.map(() => r.int(1, 3));
          n = ps.reduce((m, p, i) => m * p ** es[i], 1);
        } while (n > 3000 || n < 30);
        const phi = ps.reduce((m, p) => m / p * (p - 1), n);
        const fac = ps.map((p, i) => es[i] === 1 ? `${p}` : `${p}^{${es[i]}}`).join(' \\cdot ');
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5) ? `How many of the integers $1, 2, \\dots, ${n}$ are coprime to $${n}$?` : `Find $\\varphi(${n})$, the number of positive integers up to $${n}$ that have no common factor with $${n}$ other than $1$.`,
          answer: {type: 'number', value: phi},
          hint: 'Factorise. A number is coprime to $n$ when it is divisible by none of the distinct primes of $n$.',
          solution: [
            `$${n} = ${fac}$, so the primes that matter are $${ps.join(', ')}$.`,
            `By PIE (which factorises because each prime divides $${n}$): $\\varphi(${n}) = ${n}${ps.map(p => ` \\cdot \\tfrac{${p - 1}}{${p}}`).join('')} = ${phi}$.`
          ]
        };
      }
    },
    {
      // Three-set survey from region counts.
      id: 'g-three-sets', level: 2,
      make(r) {
        const reg = [r.int(3, 15), r.int(3, 15), r.int(3, 15), r.int(1, 6), r.int(1, 6), r.int(1, 6), r.int(1, 5), r.int(1, 10)];
        const [a, b, c, ab, ac, bc, abc, none] = reg;
        const A = a + ab + ac + abc, B = b + ab + bc + abc, Cc = c + ac + bc + abc;
        const AB = ab + abc, AC = ac + abc, BC = bc + abc, N = reg.reduce((s, x) => s + x, 0);
        const names = r.pick(THREE);
        const askTriple = r.chance(0.4);
        const base = `Of $${N}$ people asked, $${A}$ like ${names[0]}, $${B}$ like ${names[1]} and $${Cc}$ like ${names[2]}. $${AB}$ like ${names[0]} and ${names[1]}, $${AC}$ like ${names[0]} and ${names[2]}, and $${BC}$ like ${names[1]} and ${names[2]}.`;
        const cap = s => s[0].toUpperCase() + s.slice(1);
        if (askTriple) {
          return {
            level: 2, calc: false,
            prompt: `${base} $${none}$ like none of the three. How many like all three?`,
            figure: venn3(names.map(cap)),
            answer: {type: 'number', value: abc},
            hint: 'Write the three-set PIE formula with the triple overlap as the unknown.',
            solution: [`At least one: $${N} - ${none} = ${N - none}$.`, `$${N - none} = ${A} + ${B} + ${Cc} - ${AB} - ${AC} - ${BC} + x = ${A + B + Cc - AB - AC - BC} + x$.`, `So $x = ${abc}$.`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `${base} $${abc}$ like all three. How many like none of the three?`,
          figure: venn3(names.map(cap)),
          answer: {type: 'number', value: none},
          hint: 'Add the singles, subtract the pairs, add back the triple.',
          solution: [`At least one: $${A} + ${B} + ${Cc} - ${AB} - ${AC} - ${BC} + ${abc} = ${N - none}$.`, `None: $${N} - ${N - none} = ${none}$.`]
        };
      }
    },
    {
      // Derangements: count or probability.
      id: 'g-derange', level: 2,
      make(r) {
        const n = r.int(4, 7), prob = r.chance(0.4);
        const story = r.pick([
          `$${n}$ letters are put into $${n}$ addressed envelopes, one in each`,
          `At a Secret Santa, $${n}$ friends each draw one of their $${n}$ names from a hat`,
          `$${n}$ students hand in their phones, which are given back at random, one each`
        ]);
        const sol = [`$D_{${n}} = ${n}!\\left(1 - \\tfrac{1}{1!} + \\tfrac{1}{2!} - \\cdots ${n % 2 ? '-' : '+'} \\tfrac{1}{${n}!}\\right) = ${DER[n]}$, or from $D_n = (n-1)(D_{n-1} + D_{n-2})$: $D_2, D_3, \\dots$ are $${DER.slice(2, n + 1).join(', ')}$.`];
        if (prob) {
          return {
            level: 2, calc: false,
            prompt: `${story}. What is the probability that nobody gets their own? Give a fraction in lowest terms.`,
            answer: fans(DER[n], fact(n)),
            hint: 'Count derangements and divide by the number of all arrangements.',
            solution: [...sol, `$P = \\frac{${DER[n]}}{${fact(n)}} = ${tex.frac(DER[n], fact(n))}$.`]
          };
        }
        return {
          level: 2, calc: false,
          prompt: `${story}. In how many ways can this happen so that nobody gets their own?`,
          answer: {type: 'number', value: DER[n]},
          hint: 'PIE over "person $i$ gets their own", or the derangement recurrence.',
          solution: sol
        };
      }
    },
    {
      // Exactly j fixed points.
      id: 'g-fixed', level: 3,
      make(r) {
        const n = r.int(5, 8), j = r.int(1, 3), v = C(n, j) * DER[n - j];
        const who = r.pick([['letters', 'envelopes', 'in the correct envelope', 'letter'], ['guests', 'coats', 'with their own coat', 'guest'], ['runners', 'lanes', 'in their own lane', 'runner']]);
        return {
          level: 3, calc: false,
          prompt: `$${n}$ ${who[0]} are matched at random with $${n}$ ${who[1]}, one each. In how many of the $${tex.num(fact(n))}$ matchings ${j === 1 ? 'is' : 'are'} exactly $${j}$ ${j === 1 ? who[3] : who[0]} ${who[2]}?`,
          answer: {type: 'number', value: v},
          hint: j === 1 ? 'Choose which one is correct; the rest must be a derangement.' : `Choose which $${j}$ are correct; the rest must be a derangement.`,
          solution: [`Choose the correct ones: $${binom(n, j)} = ${C(n, j)}$.`, `Derange the other $${n - j}$: $D_{${n - j}} = ${DER[n - j]}$.`, `$${C(n, j)} \\times ${DER[n - j]} = ${tex.num(v)}$.`]
        };
      }
    },
    {
      // Onto functions.
      id: 'g-onto', level: 3,
      make(r) {
        const m = r.int(2, 4), k = r.int(m + 1, m === 4 ? 6 : 7), v = onto(k, m);
        const [obj, ppl, one] = r.pick([['different books', 'children', 'child'], ['different jobs', 'workers', 'worker'], ['labelled balls', 'boxes', 'box'], ['different sweets', 'friends', 'friend']]);
        const terms = Array.from({length: m}, (_, i) => `${i ? (i % 2 ? ' - ' : ' + ') : ''}${i ? binom(m, i) : ''}${m - i}^{${k}}`).join('');
        const nums = Array.from({length: m}, (_, i) => (i % 2 ? -1 : 1) * C(m, i) * (m - i) ** k);
        const numTex = nums.map((x, i) => (i ? (x < 0 ? ' - ' : ' + ') : '') + tex.num(Math.abs(x))).join('');
        return {
          level: 3, calc: false,
          prompt: `In how many ways can $${k}$ ${obj} be given to $${m}$ ${ppl} so that each of the ${ppl} gets at least one?`,
          answer: {type: 'number', value: v},
          hint: `Use PIE over the bad events "${one} $i$ gets nothing".`,
          solution: [
            `If a given set of $j$ ${ppl} get nothing, each of the $${k}$ items has $${m} - j$ choices, and there are $${binom(m, 'j')}$ such sets.`,
            `So the count is $${terms} = ${numTex} = ${tex.num(v)}$.`
          ]
        };
      }
    },
    {
      // Stars and bars with an upper bound on every variable.
      id: 'g-bounded', level: 3,
      make(r) {
        let k, u, n, v;
        do {
          k = r.int(3, 4); u = r.int(3, 6); n = r.int(u + 2, k * u - 1);
          v = 0;
          for (let i = 0; i <= k; i++) v += (i % 2 ? -1 : 1) * C(k, i) * C(n - i * (u + 1) + k - 1, k - 1);
        } while (v <= 0);
        const vars = ['a', 'b', 'c', 'd'].slice(0, k);
        const parts = [];
        for (let i = 0; i <= k && n - i * (u + 1) >= 0; i++) parts.push({i, c: C(k, i), s: C(n - i * (u + 1) + k - 1, k - 1)});
        const expr = parts.map(({i, c, s}) => `${i ? (i % 2 ? '- ' : '+ ') : ''}${i ? c + ' \\times ' : ''}${s}`).join(' ');
        return {
          level: 3, calc: false,
          prompt: `How many ordered ${k === 3 ? 'triples' : 'quadruples'} $(${vars.join(', ')})$ of integers with $0 \\le ${vars.join(', ')} \\le ${u}$ satisfy $${vars.join(' + ')} = ${n}$?`,
          answer: {type: 'number', value: v},
          hint: `Count all non-negative solutions, then use PIE over the bad events "a variable is at least $${u + 1}$".`,
          solution: [
            `All non-negative solutions: $${binom(n + k - 1, k - 1)} = ${C(n + k - 1, k - 1)}$.`,
            `If $i$ given variables are at least $${u + 1}$, subtract $${u + 1}$ from each: $${binom(`${n} - ${u + 1}i + ${k - 1}`, k - 1)}$ solutions, and there are $${binom(k, 'i')}$ choices of the variables.`,
            `PIE: $${expr} = ${v}$.`
          ]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Do not count twice',
        layout: 'split',
        figure: {view: [-0.3, 10.3, -0.3, 6.7], equal: true},
        beats: [
          {say: 'A class has thirty students. Eighteen play football, fifteen play tennis, and seven play both. How many play neither?',
            do: [{title: 'Inclusion and exclusion'}, {draw: venn2Items({nameA: 'Football', nameB: 'Tennis'})}]},
          {say: 'If you add eighteen and fifteen, the seven who play both have been counted twice, once in each circle.',
            do: [{draw: {label: [5, 3.2], text: '$7$', id: 'vI', color: 'yellow'}}, {math: '18 + 15 = 33 \\;?', id: 'w'}]},
          {say: 'So subtract them once. Twenty six play at least one sport.',
            do: [{math: '|A \\cup B| = 18 + 15 - 7 = 26', id: 'u'}]},
          {say: 'That fills the diagram: eleven only football, eight only tennis. And thirty minus twenty six leaves four who play neither.',
            do: [{draw: [{label: [2.45, 3.2], text: '$11$'}, {label: [7.55, 3.2], text: '$8$'}, {label: [0.8, 0.7], text: '$4$', color: 'green'}]}, {math: '30 - 26 = 4', id: 'n'}, {box: 'n'}]},
          {say: 'Include the sets, exclude the overlap. That is the whole idea, and it grows.',
            do: [{math: '|A \\cup B| = |A| + |B| - |A \\cap B|', id: 'f'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'Three sets',
        layout: 'split',
        figure: {view: [-0.3, 10.3, -0.3, 7.9], equal: true},
        beats: [
          {say: 'With three sets, add all three sizes. The middle region, in all three sets, has now been counted three times.',
            do: [{title: 'Three sets'}, {draw: venn3Items(['$A$', '$B$', '$C$'])}, {draw: {label: V3_SPOTS[6], text: '$3$', id: 'mid', color: 'yellow'}}]},
          {say: 'Subtract the three pairwise overlaps. Each of those contains the middle, so the middle is now counted three minus three, zero times.',
            do: [{draw: [3, 4, 5].map(k => ({label: V3_SPOTS[k], text: '$1$', color: 'muted'}))}, {math: '3 - 3 = 0', id: 'z'}]},
          {say: 'So add the triple overlap back once. Now every region is counted exactly once.',
            do: [{math: '3 - 3 + 1 = 1', id: 'one'}, {box: 'one'}]},
          {say: 'The pattern is: add the singles, subtract the pairs, add the triples, and keep alternating for more sets.',
            do: [{clear: 'board'}, {math: '|A \\cup B \\cup C| = \\textstyle\\sum |A| - \\sum |A \\cap B| + |A \\cap B \\cap C|', id: 'f3'}, {box: 'f3'}]},
          {say: 'A tip for surveys. Fill the diagram from the middle outwards, because a count like French and German includes the people who do all three.',
            do: [{text: 'Fill Venn diagrams from the centre outwards.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Divisible by none',
        layout: 'board',
        beats: [
          {say: 'How many numbers from one to a thousand are divisible by none of two, three and five? None of is hard. All of is easy. So count the union and subtract.',
            do: [{clear: 'board'}, {title: 'None of: subtract the union'}, {text: '$1$ to $1000$, divisible by none of $2, 3, 5$.'}]},
          {say: 'Singles. Five hundred multiples of two, three hundred and thirty three of three, two hundred of five.',
            do: [{math: '500 + 333 + 200 = 1033', id: 's'}]},
          {say: 'Pairs. Divisible by two and three means divisible by six, and so on. One hundred and sixty six, one hundred, and sixty six.',
            do: [{math: '\\lfloor\\tfrac{1000}{6}\\rfloor + \\lfloor\\tfrac{1000}{10}\\rfloor + \\lfloor\\tfrac{1000}{15}\\rfloor = 166 + 100 + 66 = 332', id: 'p'}]},
          {say: 'The triple: multiples of thirty. There are thirty three.',
            do: [{math: '\\lfloor\\tfrac{1000}{30}\\rfloor = 33', id: 't'}]},
          {say: 'So the union is one thousand and thirty three, minus three hundred and thirty two, plus thirty three. Seven hundred and thirty four. That leaves two hundred and sixty six.',
            do: [{math: '1000 - (1033 - 332 + 33) = 266', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Euler’s phi',
        layout: 'board',
        beats: [
          {say: 'Now count the numbers up to n that are coprime to n. That is Euler’s phi of n.',
            do: [{clear: 'board'}, {title: 'Euler’s phi function'}, {math: '\\varphi(n) = \\#\\{1 \\le k \\le n : \\gcd(k, n) = 1\\}', id: 'def'}]},
          {say: 'Coprime means divisible by none of the primes of n. Each prime divides n, so every floor is exact, and the inclusion exclusion sum factorises into a product.',
            do: [{math: '\\varphi(n) = n\\left(1 - \\tfrac{1}{p_1}\\right)\\left(1 - \\tfrac{1}{p_2}\\right)\\cdots', id: 'f'}, {box: 'f'}]},
          {say: 'Three hundred and sixty is two cubed, times three squared, times five. Only the primes matter. Half, times two thirds, times four fifths, gives ninety six.',
            do: [{math: '\\varphi(360) = 360 \\cdot \\tfrac{1}{2} \\cdot \\tfrac{2}{3} \\cdot \\tfrac{4}{5} = 96', id: 'e'}]},
          {say: 'Your turn. What is phi of one hundred?',
            do: [{clear: 'board'}, {math: '\\varphi(100) = \\;?', id: 'q'}, {try: 'How many integers from $1$ to $100$ are coprime to $100$?', seconds: 7}]},
          {say: 'One hundred is two squared times five squared. One hundred times a half times four fifths is forty.',
            do: [{answer: '$100 \\cdot \\tfrac{1}{2} \\cdot \\tfrac{4}{5} = 40$'}]}
        ]
      },
      {
        chapter: 'Derangements',
        layout: 'board',
        beats: [
          {say: 'Four letters go into four addressed envelopes, and every letter goes in the wrong one. How many ways? This is a derangement.',
            do: [{clear: 'board'}, {title: 'Derangements'}, {text: 'No letter in its own envelope.'}]},
          {say: 'Let the bad event be letter i is correct. If k chosen letters are all correct, the rest can go anywhere: four minus k factorial ways.',
            do: [{math: '|A_{i_1} \\cap \\cdots \\cap A_{i_k}| = (4 - k)!', id: 'int'}]},
          {say: 'Inclusion exclusion, with alternating signs. Twenty four minus twenty four plus twelve minus four plus one. Nine.',
            do: [{math: 'D_4 = 4! - \\binom{4}{1}3! + \\binom{4}{2}2! - \\binom{4}{3}1! + 1 = 9', id: 'd4'}, {box: 'd4'}]},
          {say: 'There is also a recurrence. Each D n is n minus one times the sum of the two before.',
            do: [{clear: 'board'}, {math: 'D_n = (n-1)\\,(D_{n-1} + D_{n-2})', id: 'rec'}, {box: 'rec'}]},
          {say: 'Starting from zero and one, the derangement numbers are zero, one, two, nine, forty four, two hundred and sixty five.',
            do: [{table: [['$n$', '$1$', '$2$', '$3$', '$4$', '$5$', '$6$'], ['$D_n$', '$0$', '$1$', '$2$', '$9$', '$44$', '$265$']], id: 'tab'}]},
          {say: 'For exactly two correct out of six, choose the two, then derange the other four. Fifteen times nine, one hundred and thirty five.',
            do: [{math: '\\binom{6}{2} D_4 = 15 \\times 9 = 135', id: 'ex'}]}
        ]
      },
      {
        chapter: 'Everyone gets one',
        layout: 'board',
        beats: [
          {say: 'Five different books go to three children, and every child must get at least one. Without the rule, each book picks a child: three to the fifth.',
            do: [{clear: 'board'}, {title: 'Onto functions'}, {math: '3^5 = 243', id: 'all'}]},
          {say: 'Bad event: a given child gets nothing. Then each book has two choices. Three children, so subtract three times two to the fifth.',
            do: [{math: '- \\,3 \\cdot 2^5 = -96', id: 'one'}]},
          {say: 'But giving everything to one child was subtracted twice. Add those back: three times one to the fifth.',
            do: [{math: '+ \\,3 \\cdot 1^5 = +3', id: 'two'}]},
          {say: 'Two hundred and forty three minus ninety six plus three. One hundred and fifty ways.',
            do: [{math: '243 - 96 + 3 = 150', id: 'ans'}, {box: 'ans'}]}
        ]
      },
      {
        chapter: 'Two classic traps',
        layout: 'board',
        beats: [
          {say: 'Trap one. Numbers up to one hundred divisible by four and by six are multiples of twelve, not of twenty four.',
            do: [{clear: 'board'}, {title: 'Traps'}, {math: '\\lfloor 100/24 \\rfloor', id: 'w1', note: 'wrong'}, {strike: 'w1'}, {math: '\\lfloor 100/\\operatorname{lcm}(4,6) \\rfloor = \\lfloor 100/12 \\rfloor = 8', id: 'r1'}]},
          {say: 'Trap two. Stopping the alternating sum too early. Three to the fifth minus three times two to the fifth is not the answer. The last term matters.',
            do: [{math: '243 - 96 = 147', id: 'w2', note: 'missing the last term'}, {strike: 'w2'}]},
          {say: 'Check any region of the Venn diagram. If it is not counted exactly once, a term is missing.',
            do: [{text: 'Every region must be counted exactly once.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Recap. Add the sets, subtract the pairs, add the triples, and keep alternating.',
            do: [{clear: 'board'}, {title: 'Recap'}, {list: ['$|A \\cup B \\cup C| = \\sum|A| - \\sum|A \\cap B| + |A \\cap B \\cap C|$', 'None of $=$ total $-$ union.']}]},
          {say: 'For divisibility, intersections are multiples of the lowest common multiple. Phi of n is n times one minus one over p, for each prime p.',
            do: [{list: ['Both $a$ and $b$: $\\lfloor N/\\operatorname{lcm}(a,b) \\rfloor$', '$\\varphi(n) = n\\prod(1 - 1/p)$']}]},
          {say: 'Derangements and onto functions are inclusion exclusion over the bad events. Name the bad events first, and the rest is arithmetic.',
            do: [{list: ['$D_n = (n-1)(D_{n-1} + D_{n-2})$', 'Onto: $\\sum (-1)^j \\binom{m}{j}(m-j)^k$']}]}
        ]
      }
    ]
  }
};
