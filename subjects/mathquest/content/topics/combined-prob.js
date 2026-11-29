// Sample spaces and tree diagrams (0580 C8.3, 0607 C9.3): combined events found from a sample space grid, a two-stage
// tree diagram or a two-set Venn diagram; "and" multiplies along a branch, "or" adds routes, "at least one" is
// 1 - P(none). Core scope: combined events are WITH REPLACEMENT only. Without replacement and conditional probability
// are Extended (E8.3-E8.4) and left to the `conditional` topic.
import {tex, plain, roundTo} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** Fraction as TeX in lowest terms (or a whole number). */
const fr = (p, q) => tex.frac(p, q);
/** Fraction as TeX exactly as written, not reduced. */
const raw = (p, q) => `\\frac{${p}}{${q}}`;
const range = (a, b) => Array.from({length: b - a + 1}, (_, k) => a + k);
/** "= reduced" when reducing changes the fraction, otherwise nothing. */
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
const reduced = (p, q) => (gcd(p, q) > 1 ? ` = ${fr(p, q)}` : '');

// ----- sample-space grid: n x n cells, cell (a, b) at x = a, y = b (each 1 x 1), headings in column/row 0 ---------
const gridView = n => [-0.2, n + 1.2, -0.8, n + 1.2];
/** Outline cells and the faces 1..n along both edges. */
function gridFrame(n) {
  const out = [];
  for (const a of range(1, n)) for (const b of range(1, n)) out.push({rect: [[a, b], 1, 1], color: 'muted'});
  for (const k of range(1, n)) {
    out.push({label: [k + 0.5, 0.5], text: `$${k}$`, color: 'yellow'}, {label: [0.5, k + 0.5], text: `$${k}$`, color: 'yellow'});
  }
  out.push({label: [(n + 2) / 2, 0.05], text: 'first', anchor: 's'}, {label: [0.5, n + 1.05], text: 'second', anchor: 'n'});
  return out;
}
/** A label in every cell. */
const gridLabels = (n, fn) => range(1, n).flatMap(a => range(1, n).map(b => ({label: [a + 0.5, b + 0.5], text: `$${fn(a, b)}$`})));
/** Filled cells where hit(a, b) holds. */
const gridFill = (n, hit, color = 'green') => range(1, n).flatMap(a => range(1, n).filter(b => hit(a, b)).map(b => ({rect: [[a, b], 1, 1], color, fill: true})));
/** A finished grid for a practice card: labels inside the cells, nothing shaded (the student finds the matching cells). */
function gridCard(n, fn) {
  const out = [];
  for (const a of range(1, n)) for (const b of range(1, n)) {
    out.push({rect: [[a, b], 1, 1], color: 'muted', label: `$${fn(a, b)}$`});
  }
  for (const k of range(1, n)) out.push({label: [k + 0.5, 0.5], text: `$${k}$`, color: 'yellow'}, {label: [0.5, k + 0.5], text: `$${k}$`, color: 'yellow'});
  out.push({label: [(n + 2) / 2, 0.05], text: 'first', anchor: 's'}, {label: [0.5, n + 1.05], text: 'second', anchor: 'n'});
  return {view: gridView(n), equal: true, items: out};
}

// ----- tree diagram: root (0, 3.5), first nodes (3.5, 5.25) and (3.5, 1.75), four ends at x = 7 ------------------------
const TREE_VIEW = [-0.2, 8, 0, 7];
const ROOT = [0, 3.5], N = [[3.5, 5.25], [3.5, 1.75]], E = [[7, 6.5], [7, 4], [7, 3], [7, 0.5]];
/**
 * Pieces of a two-stage tree. names = the two outcomes' labels; p1/p2 = branch labels (TeX, or null for none).
 * Returns {first, second, ends, routes} where routes[i] re-draws route i (0 = first-first … 3) in a highlight colour.
 */
function treeParts(names, p1, p2, {ends = true, hi = 'yellow'} = {}) {
  const lab = (t, up) => (t == null ? {} : {label: `$${t.replace(/\\frac\{(\d+)\}\{(\d+)\}/, '$1/$2')}$`, anchor: up ? 'nw' : 'sw'});
  const first = [0, 1].map(i => ({seg: [ROOT, N[i]], id: `t1${i}`, color: 'white', ...lab(p1[i], i === 0)}));
  const second = [0, 1].flatMap(i => [0, 1].map(j => ({seg: [N[i], E[2 * i + j]], id: `t2${i}${j}`, color: 'white', ...lab(p2[j], j === 0)})));
  const endLabels = [0, 1].flatMap(i => [0, 1].map(j => ({label: [E[2 * i + j][0] + 0.1, E[2 * i + j][1]], text: `$${names[i]}${names[j]}$`, anchor: 'e'})));
  const nodeLabels = [0, 1].map(i => ({label: [N[i][0], N[i][1] + (i === 0 ? 0.1 : -0.1)], text: `$${names[i]}$`, anchor: i === 0 ? 'n' : 's'}));
  const routes = [0, 1, 2, 3].map(k => {
    const i = k >> 1, j = k & 1;
    return [{seg: [ROOT, N[i]], color: hi}, {seg: [N[i], E[k]], color: hi}];
  });
  return {first, second, ends: endLabels, nodes: nodeLabels, routes, all: [...first, ...second, ...(ends ? endLabels : [])]};
}
const FULL = treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).all;
const treeCard = (names, p1, p2) => ({view: TREE_VIEW, equal: true, items: treeParts(names, p1, p2).all});

// ---------------------------------------------------------------------------------------------------
export default {
  id: 'combined-prob', title: 'Sample spaces and tree diagrams', unit: 'probability', tier: 'core',
  requires: ['probability'],
  syllabus: {'0580': ['C8.3'], '0607': ['C9.3']},
  summary: 'Find combined probabilities for independent events with replacement, using sample space grids, tree diagrams and Venn diagrams.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Weather forecasts, games, quality checks: real situations rarely involve a single event. Once you can list every outcome of two events together, or follow the branches of a tree, you can work out the chance of almost any combination.',
    sections: [
      {
        title: 'Listing every outcome: sample space diagrams',
        body: [
          'A **sample space diagram** lists every possible outcome of two events together. For two dice, put the first die along one edge of a grid and the second along the other. Each cell is one outcome, such as "a $2$ then a $5$".',
          'Because each die is fair, all $36$ cells are **equally likely**, so the probability of an event is the number of cells that match it, divided by the total number of cells. For a total of $7$ there are $6$ matching cells, so the probability is $\\frac{6}{36} = \\frac{1}{6}$.',
          'The grid also tells you how many outcomes there are. A coin ($2$ outcomes) and a die ($6$ outcomes) give $2 \\times 6 = 12$ combined outcomes: every outcome of the first can be paired with every outcome of the second.'
        ],
        formula: 'P(\\text{event}) = \\dfrac{\\text{number of favourable outcomes}}{\\text{total number of equally likely outcomes}}',
        tip: 'Do not count the possible totals (2 to 12) as equally likely. A total of 7 can be made six ways but a total of 12 only one way, so look at the cells, not the totals.'
      },
      {
        title: 'Tree diagrams',
        body: [
          'A **tree diagram** shows the events one after another. Each stage is a set of branches, with the probability written beside each branch and the outcome written at the end. The branches that leave any one point must add up to $1$, because one of them has to happen.',
          'In Core, events are **with replacement**: a counter is taken from the bag, its colour is noted, and it goes **back** before the next pick. The bag is the same each time, so the second set of branches repeats the first. We say the picks are **independent**.',
          'To find the probability of one complete route, **multiply along the branches**. Why? If $\\frac{2}{5}$ of the time the first counter is red, and $\\frac{2}{5}$ of *those* times the second is red too, then you want $\\frac{2}{5}$ of $\\frac{2}{5}$, which is $\\frac{2}{5} \\times \\frac{2}{5} = \\frac{4}{25}$.'
        ],
        formula: 'P(A \\text{ and } B) = P(A) \\times P(B) \\quad \\text{(independent events)}',
        tip: 'After you have found every route, add them up. They should total 1. If not, an entry is wrong.'
      },
      {
        title: '"Or" means add, "at least one" means take away',
        body: [
          'Some events can happen by more than one route. "Exactly one red" in two picks is red then blue, **or** blue then red. These routes cannot both happen at once, so **add** their probabilities.',
          'Phrases like "at least one" can mean many routes. Count the **opposite** instead: the only way to get **no** reds is the single route blue-blue. Then take it away from $1$.',
          'Venn diagrams work the same way. If a Venn diagram shows how many people are in each region, the probability of choosing someone in a region is that region\'s count divided by the **total number of people**, counting those in neither circle.'
        ],
        formula: 'P(\\text{at least one}) = 1 - P(\\text{none})',
        tip: 'Two routes that give the same outcome in a different order, like red then blue and blue then red, are different routes. Add both.'
      }
    ],
    keyFacts: [
      {label: 'Probability from equally likely outcomes', tex: 'P(\\text{event}) = \\dfrac{\\text{favourable outcomes}}{\\text{total outcomes}}'},
      {label: 'Number of combined outcomes of two events', tex: '\\text{outcomes of 1st} \\times \\text{outcomes of 2nd}'},
      {label: 'Independent events: "and" multiplies along a branch', tex: 'P(A \\text{ and } B) = P(A) \\times P(B)'},
      {label: 'Different routes: "or" adds', tex: 'P(\\text{route 1 or route 2}) = P(\\text{route 1}) + P(\\text{route 2})'},
      {label: 'At least one', tex: 'P(\\text{at least one}) = 1 - P(\\text{none})'},
      {label: 'Probabilities leaving any branch point', tex: 'p_1 + p_2 + \\cdots = 1'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Two dice and a sample space grid',
      level: 1,
      question: 'Two fair dice are rolled and the scores are added. Find the probability that the total is $8$.',
      steps: [
        {text: 'Draw a grid with the first die across and the second die up the side. Each die has $6$ faces, so there are $6 \\times 6$ equally likely cells.', tex: '6 \\times 6 = 36 \\text{ outcomes}'},
        {text: 'Write the total in every cell, then pick out the cells showing $8$. Going along: $2$ and $6$, $3$ and $5$, $4$ and $4$, $5$ and $3$, $6$ and $2$. Note that $2$ and $6$ is a different cell from $6$ and $2$.', tex: '(2,6), (3,5), (4,4), (5,3), (6,2) \\quad \\text{5 cells}'},
        {text: 'Equally likely outcomes, so divide the number of favourable cells by the total.', tex: 'P(\\text{total is } 8) = \\dfrac{5}{36}'},
        {text: 'This cannot be simplified, as $5$ and $36$ share no factor. As a check, about one chance in seven is sensible for a total near the middle of the range.'}
      ],
      answer: '$\\frac{5}{36}$'
    },
    {
      title: 'A tree diagram with replacement',
      level: 2,
      question: 'A bag contains $2$ red counters and $3$ blue counters. A counter is taken at random, its colour noted and it is put back. Then a second counter is taken. Find the probability that exactly one of the counters is red.',
      steps: [
        {text: 'There are $5$ counters, so on each pick $P(\\text{red}) = \\frac{2}{5}$ and $P(\\text{blue}) = \\frac{3}{5}$. The counter is replaced, so these numbers are the same on both stages. They add to $1$, as branches should.', tex: '\\dfrac{2}{5} + \\dfrac{3}{5} = 1'},
        {text: 'Exactly one red can happen in two ways: red then blue, or blue then red. Multiply along each route, because each needs two things to happen.', tex: 'P(RB) = \\dfrac{2}{5} \\times \\dfrac{3}{5} = \\dfrac{6}{25} \\qquad P(BR) = \\dfrac{3}{5} \\times \\dfrac{2}{5} = \\dfrac{6}{25}'},
        {text: 'The two routes cannot both happen, and either one gives "exactly one red", so add them.', tex: '\\dfrac{6}{25} + \\dfrac{6}{25} = \\dfrac{12}{25}'},
        {text: 'Check with all four routes: $\\frac{4}{25} + \\frac{6}{25} + \\frac{6}{25} + \\frac{9}{25} = \\frac{25}{25} = 1$ $\\checkmark$'}
      ],
      answer: '$\\frac{12}{25}$'
    },
    {
      title: 'Exam-style: at least one',
      level: 3,
      question: 'A bag contains $4$ red counters and $6$ blue counters. Sam takes a counter at random, records its colour and replaces it. He does this twice. (a) Find the probability that both counters are the same colour. (b) Find the probability that at least one counter is red.',
      steps: [
        {text: 'There are $10$ counters, so $P(\\text{red}) = \\frac{4}{10} = \\frac{2}{5}$ and $P(\\text{blue}) = \\frac{6}{10} = \\frac{3}{5}$ on both picks, because the counter is replaced.', tex: 'P(R) = \\dfrac{2}{5} \\qquad P(B) = \\dfrac{3}{5}'},
        {text: '(a) "The same colour" is red-red **or** blue-blue. Multiply along each route, then add the two routes.', tex: 'P(RR) = \\dfrac{2}{5} \\times \\dfrac{2}{5} = \\dfrac{4}{25} \\qquad P(BB) = \\dfrac{3}{5} \\times \\dfrac{3}{5} = \\dfrac{9}{25}'},
        {text: 'Add them.', tex: 'P(\\text{same colour}) = \\dfrac{4}{25} + \\dfrac{9}{25} = \\dfrac{13}{25}'},
        {text: '(b) "At least one red" covers three routes, but the opposite is just one: no reds at all, which is blue-blue. So subtract that from $1$.', tex: 'P(\\text{at least one red}) = 1 - P(BB) = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}'},
        {text: 'Check by adding the three routes instead: $\\frac{4}{25} + \\frac{6}{25} + \\frac{6}{25} = \\frac{16}{25}$ $\\checkmark$'}
      ],
      answer: '(a) $\\frac{13}{25}$ (b) $\\frac{16}{25}$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Adding along the branches: a fair coin is tossed twice, so $P(\\text{two heads}) = \\frac{1}{2} + \\frac{1}{2} = 1$.',
      right: 'Multiply along the branches: $P(HH) = \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{4}$.',
      why: 'An answer of $1$ would mean two heads is certain. "And" means both things must happen, which is less likely than either one alone, so the probability gets smaller: you want a half of a half.'
    },
    {
      wrong: 'Counting only one route: a bag has $2$ red and $3$ blue counters. "Exactly one red" is red then blue, $\\frac{2}{5} \\times \\frac{3}{5} = \\frac{6}{25}$.',
      right: 'Blue then red also gives exactly one red. Add the two routes: $\\frac{6}{25} + \\frac{6}{25} = \\frac{12}{25}$.',
      why: 'Order matters on a tree diagram: red-blue and blue-red are different routes to the same event. Listing all four end outcomes shows both: RR, RB, BR, BB.'
    },
    {
      wrong: 'Treating the totals of two dice as equally likely: the totals are $2, 3, \\ldots, 12$, which is $11$ totals, so $P(7) = \\frac{1}{11}$.',
      right: 'There are $36$ equally likely cells and $6$ of them show $7$, so $P(7) = \\frac{6}{36} = \\frac{1}{6}$.',
      why: 'Only the cells are equally likely. A total of $7$ can be made $6$ ways, but a total of $12$ only one way ($6$ and $6$), so $12$ is far less likely than $7$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'A fair coin is tossed and a fair spinner with $4$ equal sectors numbered $1$ to $4$ is spun. How many different combined outcomes are possible?',
      answer: {type: 'number', value: 8},
      hint: 'Each outcome of the coin can be paired with each outcome of the spinner.',
      solution: ['The coin has $2$ outcomes and the spinner has $4$.', '$2 \\times 4 = 8$ outcomes.']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Two fair dice are rolled and the scores are added. The grid shows every total. Find the probability that both dice show the same number (a double).',
      figure: gridCard(6, (a, b) => a + b, (a, b) => a === b),
      answer: {type: 'number', value: 1 / 6, exact: '1/6'},
      hint: 'Count the cells where the first and second die match: they run along a diagonal.',
      solution: ['There are $36$ equally likely outcomes.', 'The doubles are $(1,1), (2,2), \\ldots, (6,6)$: $6$ outcomes.', '$P(\\text{double}) = \\frac{6}{36} = \\frac{1}{6}$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'Two fair dice are rolled and the scores are added. Find the probability that the total is $5$. Give your answer as a fraction in its simplest form.',
      figure: gridCard(6, (a, b) => a + b, (a, b) => a + b === 5),
      answer: {type: 'number', value: 1 / 9, exact: '1/9'},
      hint: 'Count the cells that show $5$ in the grid, then divide by $36$.',
      solution: ['The cells showing $5$ are $(1,4), (2,3), (3,2), (4,1)$: $4$ cells out of $36$.', '$P(5) = \\frac{4}{36} = \\frac{1}{9}$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'A fair coin is tossed twice. Which list shows **all** the possible outcomes, in order?',
      answer: {type: 'mcq', choices: ['$HH, HT, TH, TT$', '$HH, HT, TT$', '$HH, TT$', '$H, T$'], correct: 0,
        why: {1: 'Head then tail ($HT$) and tail then head ($TH$) are different outcomes, because the order matters.',
          2: 'This only lists the cases where both tosses match. There are also the mixed outcomes $HT$ and $TH$.',
          3: 'This lists the outcomes of one toss. Two tosses give pairs of results.'}},
      hint: 'List them in order: first toss, then second toss. How many results can each toss have?',
      solution: ['Each toss gives $H$ or $T$, so there are $2 \\times 2 = 4$ outcomes.', 'In order they are $HH, HT, TH, TT$.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'A fair coin is tossed and a fair six-sided die is rolled. Find the probability of getting a head **and** a $6$.',
      answer: {type: 'number', value: 1 / 12, exact: '1/12'},
      hint: 'The two events are independent, so multiply their probabilities. Or list all $12$ outcomes and count.',
      solution: ['$P(\\text{head}) = \\frac{1}{2}$ and $P(6) = \\frac{1}{6}$.', '$P(\\text{head and } 6) = \\frac{1}{2} \\times \\frac{1}{6} = \\frac{1}{12}$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'A bag contains $3$ red counters and $2$ blue counters. A counter is taken at random, its colour noted and it is replaced. A second counter is then taken. Find the probability that both counters are red.',
      figure: treeCard(['R', 'B'], ['\\frac{3}{5}', '\\frac{2}{5}'], ['\\frac{3}{5}', '\\frac{2}{5}']),
      answer: {type: 'number', value: 9 / 25, exact: '9/25'},
      hint: 'Follow the red-red route and multiply the probabilities on its two branches.',
      solution: ['$P(\\text{red}) = \\frac{3}{5}$ on each pick, since the counter is replaced.', '$P(RR) = \\frac{3}{5} \\times \\frac{3}{5} = \\frac{9}{25}$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'The probability that a biased coin lands on heads is $0.3$. The coin is tossed twice. Find the probability of getting exactly one head. Give your answer as a decimal.',
      figure: treeCard(['H', 'T'], ['0.3', '0.7'], ['0.3', '0.7']),
      answer: {type: 'number', value: 0.42},
      hint: 'Exactly one head means head then tail, or tail then head. Multiply along each route and add.',
      solution: ['$P(HT) = 0.3 \\times 0.7 = 0.21$ and $P(TH) = 0.7 \\times 0.3 = 0.21$.', '$P(\\text{exactly one head}) = 0.21 + 0.21 = 0.42$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'Two fair spinners each have $4$ equal sectors numbered $1$ to $4$. Both are spun and the scores are added. Find the probability that the total is at least $7$.',
      figure: gridCard(4, (a, b) => a + b, (a, b) => a + b >= 7),
      answer: {type: 'number', value: 3 / 16, exact: '3/16'},
      hint: 'There are $16$ cells. Count the ones showing $7$ or more.',
      solution: ['Totals of at least $7$: $(3,4)$ gives $7$, $(4,3)$ gives $7$, $(4,4)$ gives $8$.', 'That is $3$ cells out of $16$, so $P = \\frac{3}{16}$.']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'A bag contains $3$ red counters and $7$ blue counters. A counter is taken at random, its colour noted and it is **replaced**. A second counter is then taken. Find the probability that the first is blue and the second is red.',
      answer: {type: 'mcq', choices: ['$\\frac{21}{100}$', '$\\frac{21}{90}$', '$1$', '$\\frac{3}{10}$'], correct: 0,
        why: {1: 'You changed the denominator to $9$, as if the first counter had not been replaced. With replacement the bag is the same, so the second probability is still $\\frac{3}{10}$.',
          2: 'You added $\\frac{7}{10} + \\frac{3}{10}$. "And" means multiply along the branches.',
          3: 'This is only the probability of red on the second pick. You also need the first counter to be blue.'}},
      hint: 'Multiply the probability of blue on the first pick by the probability of red on the second. Is the bag the same both times?',
      solution: ['$P(B) = \\frac{7}{10}$ and, because the counter is replaced, $P(R) = \\frac{3}{10}$ again.', '$P(BR) = \\frac{7}{10} \\times \\frac{3}{10} = \\frac{21}{100}$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'In a class of $30$ students, $14$ play tennis, $11$ swim and $5$ do both. A student is chosen at random. Find the probability that the student does neither sport.',
      answer: {type: 'number', value: 1 / 3, exact: '1/3'},
      hint: 'Work out how many students are in at least one circle of a Venn diagram, using the overlap carefully.',
      solution: ['Tennis only: $14 - 5 = 9$. Swim only: $11 - 5 = 6$. Both: $5$.', 'In at least one sport: $9 + 5 + 6 = 20$, so neither: $30 - 20 = 10$.', '$P(\\text{neither}) = \\frac{10}{30} = \\frac{1}{3}$']
    },
    {
      id: 'q11', level: 3, calc: false,
      prompt: 'Two fair dice are rolled. Find the probability that **at least one** of the dice shows a $6$.',
      figure: gridCard(6, (a, b) => a + b, (a, b) => a === 6 || b === 6),
      answer: {type: 'number', value: 11 / 36, exact: '11/36'},
      hint: 'Count the cells with a $6$ on either die. Take care not to count the cell $(6,6)$ twice. Or use $1 - P(\\text{no sixes})$.',
      solution: ['Cells with a $6$ on the first die: $6$. On the second die: $6$. But $(6,6)$ is in both lists.', '$6 + 6 - 1 = 11$ cells out of $36$.', 'Check: $1 - \\frac{5}{6} \\times \\frac{5}{6} = 1 - \\frac{25}{36} = \\frac{11}{36}$.']
    },
    {
      id: 'q12', level: 3, calc: false,
      prompt: 'A bag contains $5$ red, $3$ blue and $2$ green counters. A counter is taken at random, its colour is noted and it is replaced. A second counter is then taken. Find the probability that the two counters are the **same colour**.',
      answer: {type: 'number', value: 19 / 50, exact: '19/50'},
      hint: 'There are three routes: red-red, blue-blue and green-green. Multiply along each, then add.',
      solution: ['$P(R) = \\frac{5}{10}$, $P(B) = \\frac{3}{10}$, $P(G) = \\frac{2}{10}$.', '$P(RR) = \\frac{25}{100}$, $P(BB) = \\frac{9}{100}$, $P(GG) = \\frac{4}{100}$.', '$P(\\text{same}) = \\frac{25 + 9 + 4}{100} = \\frac{38}{100} = \\frac{19}{50}$']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'A factory tests two components, chosen independently. The probability that a component is faulty is $0.05$. Find the probability that **at least one** of the two components is faulty. Give your answer as a decimal.',
      figure: treeCard(['F', 'W'], ['0.05', '0.95'], ['0.05', '0.95']),
      answer: {type: 'number', value: 0.0975},
      hint: 'Do not list three routes. Find the probability that neither is faulty, then subtract it from $1$.',
      solution: ['$P(\\text{not faulty}) = 1 - 0.05 = 0.95$.', '$P(\\text{neither faulty}) = 0.95 \\times 0.95 = 0.9025$.', '$P(\\text{at least one faulty}) = 1 - 0.9025 = 0.0975$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Two fair dice are rolled. The grid shows the difference between the larger and smaller score. Find the probability that the difference is exactly $2$. Give your answer in its simplest form.',
      figure: gridCard(6, (a, b) => Math.abs(a - b), (a, b) => Math.abs(a - b) === 2),
      answer: {type: 'number', value: 2 / 9, exact: '2/9'},
      hint: 'Count the cells showing $2$. They lie on two diagonals, one each side of the doubles.',
      solution: ['A difference of $2$: $(1,3), (2,4), (3,5), (4,6)$ and the same four the other way round.', 'That is $8$ cells out of $36$.', '$P = \\frac{8}{36} = \\frac{2}{9}$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'A fair coin is tossed three times. Find the probability of getting exactly two heads.',
      answer: {type: 'number', value: 3 / 8, exact: '3/8'},
      hint: 'There are $2 \\times 2 \\times 2$ equally likely outcomes. List those with exactly two heads.',
      solution: ['Number of outcomes: $2 \\times 2 \\times 2 = 8$.', 'Exactly two heads: $HHT, HTH, THH$, which is $3$ outcomes.', 'Each outcome has probability $\\frac{1}{2} \\times \\frac{1}{2} \\times \\frac{1}{2} = \\frac{1}{8}$, so $P = \\frac{3}{8}$.']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Two dice: probability read from the sample space grid
      id: 'g-dice-grid', level: 1,
      make(r) {
        const s = r.int(3, 11);
        const kinds = [
          {text: `the total is $${s}$`, hit: (a, b) => a + b === s},
          {text: `the total is at least $${r.int(8, 11)}$`, hit: null},
          {text: `the total is less than $${r.int(4, 6)}$`, hit: null},
          {text: 'the first score is larger than the second score', hit: (a, b) => a > b},
          {text: `the product of the two scores is $${r.pick([6, 8, 12])}$`, hit: null}
        ];
        const k = r.pick([0, 0, 1, 2, 3, 4]);
        const kind = kinds[k];
        let hit = kind.hit, text = kind.text;
        if (k === 1) { const t = Number(text.match(/\$(\d+)\$/)[1]); hit = (a, b) => a + b >= t; }
        if (k === 2) { const t = Number(text.match(/\$(\d+)\$/)[1]); hit = (a, b) => a + b < t; }
        if (k === 4) { const t = Number(text.match(/\$(\d+)\$/)[1]); hit = (a, b) => a * b === t; }
        let count = 0;
        for (const a of range(1, 6)) for (const b of range(1, 6)) if (hit(a, b)) count++;
        const useProduct = k === 4;
        return {
          level: 1, calc: false,
          prompt: `Two fair dice are rolled and the scores are ${useProduct ? 'multiplied' : 'added'}. Find the probability that ${text}.`,
          figure: gridCard(6, useProduct ? (a, b) => a * b : (a, b) => a + b, hit),
          answer: {type: 'number', value: count / 36, exact: plain.frac(count, 36)},
          hint: 'Count the cells in the grid that match, then divide by the total number of cells.',
          solution: ['There are $6 \\times 6 = 36$ equally likely outcomes.', `The matching cells are the ones that satisfy the condition: $${count}$ of them.`, `$P = \\frac{${count}}{36}${reduced(count, 36)}$`]
        };
      }
    },
    {
      // Counting combined outcomes
      id: 'g-count', level: 1,
      make(r) {
        const ctx = r.pick([
          () => { const n = r.int(3, 8); return [`A fair coin is tossed and a fair spinner with $${n}$ equal sectors is spun.`, 2, n, 'combined outcomes']; },
          () => { const a = r.int(3, 6), b = r.int(3, 7); return [`A café menu has $${a}$ starters and $${b}$ main courses. A customer chooses one starter and one main course.`, a, b, 'different meals']; },
          () => { const a = r.int(3, 6), b = r.int(2, 5); return [`A T-shirt comes in $${a}$ colours and $${b}$ sizes.`, a, b, 'different T-shirts']; },
          () => { const a = r.int(4, 8), b = r.int(2, 6); return [`A bag holds $${a}$ numbered cards and a second bag holds $${b}$ coloured counters. One item is taken from each bag.`, a, b, 'different pairs']; }
        ])();
        const [text, a, b, noun] = ctx;
        return {
          level: 1, calc: false,
          prompt: `${text} How many ${noun} are possible?`,
          answer: {type: 'number', value: a * b},
          hint: 'Each choice for the first can be paired with every choice for the second: multiply.',
          solution: [`$${a}$ choices for the first and $${b}$ for the second.`, `$${a} \\times ${b} = ${a * b}$ ${noun}.`]
        };
      }
    },
    {
      // Two picks with replacement: tree diagram, one route or two same/different routes
      id: 'g-bag', level: 2,
      make(r) {
        const r1 = r.int(2, 6), b1 = r.int(2, 6), t = r1 + b1;
        const cols = r.pick([['red', 'blue'], ['green', 'yellow'], ['black', 'white']]);
        const thing = r.pick(['counter', 'bead', 'sweet']);
        const A = cols[0], B = cols[1];
        const kind = r.int(0, 4);
        let ask, num, work;
        if (kind === 0) { ask = `both are ${A}`; num = r1 * r1; work = [`$P(${A[0].toUpperCase()}${A[0].toUpperCase()}) = ${raw(r1, t)} \\times ${raw(r1, t)} = ${raw(num, t * t)}${reduced(num, t * t)}$`]; }
        else if (kind === 1) { ask = `both are ${B}`; num = b1 * b1; work = [`$P(${B[0].toUpperCase()}${B[0].toUpperCase()}) = ${raw(b1, t)} \\times ${raw(b1, t)} = ${raw(num, t * t)}${reduced(num, t * t)}$`]; }
        else if (kind === 2) { ask = `the first is ${A} and the second is ${B}`; num = r1 * b1; work = [`$P(${A[0].toUpperCase()}${B[0].toUpperCase()}) = ${raw(r1, t)} \\times ${raw(b1, t)} = ${raw(num, t * t)}${reduced(num, t * t)}$`]; }
        else if (kind === 3) { ask = 'both are the same colour'; num = r1 * r1 + b1 * b1; work = [`$P(\\text{same}) = ${raw(r1, t)} \\times ${raw(r1, t)} + ${raw(b1, t)} \\times ${raw(b1, t)} = ${raw(r1 * r1, t * t)} + ${raw(b1 * b1, t * t)}$`, `$= ${raw(num, t * t)}${reduced(num, t * t)}$`]; }
        else { ask = 'the two are different colours'; num = 2 * r1 * b1; work = [`$P(\\text{different}) = ${raw(r1, t)} \\times ${raw(b1, t)} + ${raw(b1, t)} \\times ${raw(r1, t)} = ${raw(r1 * b1, t * t)} + ${raw(r1 * b1, t * t)}$`, `$= ${raw(num, t * t)}${reduced(num, t * t)}$`]; }
        return {
          level: 2, calc: false,
          prompt: `A bag contains $${r1}$ ${A} and $${b1}$ ${B} ${thing}s. A ${thing} is taken at random, its colour is noted and it is put back. A second ${thing} is then taken. Find the probability that ${ask}.`,
          figure: treeCard([A[0].toUpperCase(), B[0].toUpperCase()], [raw(r1, t), raw(b1, t)], [raw(r1, t), raw(b1, t)]),
          answer: {type: 'number', value: num / (t * t), exact: plain.frac(num, t * t)},
          hint: 'The ' + thing + ' is replaced, so both picks have the same probabilities. Multiply along each route you need and add the routes.',
          solution: [`$P(\\text{${A}}) = ${raw(r1, t)}$ and $P(\\text{${B}}) = ${raw(b1, t)}$ on each pick.`, ...work]
        };
      }
    },
    {
      // Exactly one success in two independent tries (decimal probabilities)
      id: 'g-exactly-one', level: 2,
      make(r) {
        const k = r.pick([1, 2, 3, 4, 5, 6, 7, 8, 9]), flip = r.pick([false, true]);
        const p = roundTo(flip ? 1 - k / 20 : k / 20, 4), q = roundTo(1 - p, 4);
        const ctx = r.pick([
          [`The probability that a biased coin lands on heads is $${p}$. The coin is tossed twice.`, 'the coin lands on heads', 'H', 'T'],
          [`The probability that Mia scores from a penalty is $${p}$. She takes two penalties.`, 'she scores', 'S', 'M'],
          [`The probability that a bus arrives late is $${p}$. Hari takes the bus on two days.`, 'the bus is late', 'L', 'O']
        ]);
        const [text, ev, a, b] = ctx;
        const route = roundTo(p * q, 4), ans = roundTo(2 * p * q, 4);
        return {
          level: 2, calc: false,
          prompt: `${text} Find the probability that ${ev} on exactly one of the two occasions. Give your answer as a decimal.`,
          figure: treeCard([a, b], [`${p}`, `${q}`], [`${p}`, `${q}`]),
          answer: {type: 'number', value: ans},
          hint: 'Exactly one means the event happens then does not, or does not then happens. Multiply along each route, then add.',
          solution: [`$P(${a}${b}) = ${p} \\times ${q} = ${route}$ and $P(${b}${a}) = ${q} \\times ${p} = ${route}$.`, `Add the two routes: $${route} + ${route} = ${ans}$.`]
        };
      }
    },
    {
      // Two-set Venn diagram: probability of a region
      id: 'g-venn', level: 2,
      make(r) {
        const both = r.int(2, 6), onlyA = r.int(3, 9), onlyB = r.int(2, 8), none = r.int(2, 8);
        const n = both + onlyA + onlyB + none, a = onlyA + both, b = onlyB + both;
        const [x, y, only] = r.pick([['play football', 'play tennis', 'plays football but not tennis'], ['have a dog', 'have a cat', 'has a dog but not a cat'], ['study French', 'study Spanish', 'studies French but not Spanish']]);
        const kind = r.pick([0, 0, 2, 2, 3]);
        const info = {
          0: ['neither', none, `The number in at least one set is $${onlyA} + ${both} + ${onlyB} = ${onlyA + both + onlyB}$, so neither: $${n} - ${onlyA + both + onlyB} = ${none}$.`],
          2: ['exactly one', onlyA + onlyB, `Only the first: $${a} - ${both} = ${onlyA}$. Only the second: $${b} - ${both} = ${onlyB}$. Exactly one: $${onlyA} + ${onlyB} = ${onlyA + onlyB}$.`],
          3: ['only the first', onlyA, `Only the first: $${a} - ${both} = ${onlyA}$, because the $${a}$ includes the $${both}$ in both.`]
        }[kind];
        const [word, cnt, line] = info;
        const phrase = kind === 0 ? 'is in neither group' : kind === 2 ? 'is in exactly one of the two groups' : only;
        const nn = n;
        return {
          level: 2, calc: false,
          prompt: `In a group of $${nn}$ people, $${a}$ ${x}, $${b}$ ${y} and $${both}$ do both. A person is chosen at random. Find the probability that the person ${phrase}.`,
          answer: {type: 'number', value: cnt / nn, exact: plain.frac(cnt, nn)},
          hint: 'Sketch a Venn diagram yourself, starting with the overlap, then use the total for the denominator.',
          solution: [line, `$P = \\frac{${cnt}}{${nn}}${reduced(cnt, nn)}$`]
        };
      }
    },
    {
      // At least one in n picks with replacement (fractions)
      id: 'g-at-least', level: 3,
      make(r) {
        const t = r.pick([4, 5, 6, 8, 10]), k = r.int(1, t - 2), n = r.pick([2, 2, 3]);
        const q = t - k, den = t ** n, num = den - q ** n;
        const col = r.pick(['red', 'green', 'blue']), thing = r.pick(['counter', 'bead', 'card']);
        return {
          level: 3, calc: false,
          prompt: `A bag contains $${t}$ ${thing}s, of which $${k}$ ${k === 1 ? 'is' : 'are'} ${col}. A ${thing} is taken at random, its colour noted and it is replaced. This is done ${n === 2 ? 'twice' : 'three times'} in total. Find the probability that at least one ${thing} taken is ${col}.`,
          answer: {type: 'number', value: num / den, exact: plain.frac(num, den)},
          hint: `At least one is awkward to list. Find the probability that none is ${col}, then take it from $1$.`,
          solution: [`$P(\\text{not ${col}}) = ${raw(q, t)}$ each time.`, `$P(\\text{none ${col}}) = ${Array(n).fill(raw(q, t)).join(' \\times ')} = ${raw(q ** n, den)}$`, `$P(\\text{at least one ${col}}) = 1 - ${raw(q ** n, den)} = ${raw(num, den)}${reduced(num, den)}$`]
        };
      }
    },
    {
      // At least one in n independent trials (decimals)
      id: 'g-at-least-dec', level: 3,
      make(r) {
        const p = r.pick([0.05, 0.1, 0.15, 0.2, 0.25, 0.3, 0.35, 0.4, 0.45, 0.5]), pn = roundTo(1 - p, 4), n = r.pick([2, 3]);
        const noneV = roundTo(pn ** n, 6), ansV = roundTo(1 - pn ** n, 6);
        const prompt = r.pick([
          `The probability that a part made by a machine is faulty is $${p}$. $${n}$ parts are chosen at random. Find the probability that at least one of them is faulty. Give your answer as a decimal.`,
          `The probability that a seed fails to grow is $${p}$, independently of other seeds. A gardener plants $${n}$ seeds. Find the probability that at least one seed fails to grow. Give your answer as a decimal.`,
          `The probability that a player wins a game is $${p}$, independently of other games. The player plays $${n}$ games. Find the probability that the player wins at least one game. Give your answer as a decimal.`
        ]);
        return {
          level: 3, calc: true,
          prompt: prompt.replace('as a decimal.', 'as a decimal correct to $3$ significant figures.'),
          answer: {type: 'number', value: ansV, sf: 3},
          hint: 'Find the probability that the event never happens, then subtract it from $1$.',
          solution: [`$P(\\text{does not happen on one try}) = 1 - ${p} = ${pn}$.`, `$P(\\text{never happens}) = ${Array(n).fill(pn).join(' \\times ')} = ${noneV}$.`, `$P(\\text{at least once}) = 1 - ${noneV} = ${ansV}$, which is $${Number(ansV.toPrecision(3))}$ to $3$ significant figures.`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Every outcome',
        layout: 'split',
        figure: {view: gridView(6), equal: true},
        beats: [
          {say: 'Roll two dice and add the scores. What is the chance of a total of seven?',
            do: [{title: 'Combined events'}, {text: 'Two fair dice, scores added.'}, {text: 'What is $P(\\text{total is } 7)$?'}, {draw: gridFrame(6)}]},
          {say: 'Each die has six faces. So there are six times six: thirty six equally likely outcomes.',
            do: [{math: '6 \\times 6 = 36 \\text{ outcomes}', id: 'n36'}]},
          {say: 'In each cell, write the total of the two dice.',
            do: [{draw: gridLabels(6, (a, b) => a + b)}]},
          {say: 'Now find the sevens. One and six, two and five, three and four, and then the same pairs the other way round.',
            do: [{draw: gridFill(6, (a, b) => a + b === 7)}, {math: '6 \\text{ cells show } 7', id: 'six'}]},
          {say: 'Six cells out of thirty six. Six over thirty six simplifies to one sixth.',
            do: [{math: 'P(7) = \\dfrac{6}{36} = \\dfrac{1}{6}', id: 'p7'}, {box: 'p7'}]},
          {say: 'A common slip: there are eleven different totals, so one in eleven. But the totals are not equally likely.',
            do: [{clear: 'board'}, {math: 'P(7) = \\tfrac{1}{11}', id: 'w', note: 'wrong: totals are not equally likely'}, {strike: 'w'}]},
          {say: 'Seven has six cells. Twelve has just one. Only the cells are equally likely, so always count cells.',
            do: [{draw: gridFill(6, (a, b) => a + b === 12, 'pink')}, {text: 'Count **cells**, not totals.', tone: 'accent'}]},
          {say: 'The same idea counts any pair of events. A coin and a die give two times six: twelve outcomes.',
            do: [{clear: 'board'}, {math: '2 \\times 6 = 12 \\text{ outcomes}', id: 'c12', note: 'coin, then die'}, {box: 'c12'}]}
        ]
      },
      {
        chapter: 'Tree diagrams',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true},
        beats: [
          {say: 'A grid works for dice, where every outcome is equally likely. When probabilities differ, we draw a tree instead.',
            do: [{title: 'A tree diagram'}, {text: 'Grid: equally likely outcomes. Tree: outcomes with **different** probabilities.', tone: 'accent'}]},
          {say: 'Here is a bag with two red and three blue counters. Take one, note its colour, put it back, and take another.',
            do: [{text: 'Bag: $2$ red, $3$ blue. Take, note, replace, take again.'}]},
          {say: 'First pick. Red has probability two fifths, blue three fifths. The two branches add to one.',
            do: [{draw: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).first}]},
          {say: 'The counter goes back, so the bag is unchanged. The second pick has the same probabilities on every branch.',
            do: [{draw: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).second}]},
          {say: 'At the end of each route, write the outcome: red red, red blue, blue red, blue blue.',
            do: [{draw: treeParts(['R', 'B'], [], []).ends}]}
        ]
      },
      {
        chapter: 'Multiply along',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true, items: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).all},
        beats: [
          {say: 'To find red then red, follow that route and multiply: two fifths times two fifths.',
            do: [{title: 'Multiply along the branches'}, {draw: [...FULL, ...treeParts(['R', 'B'], [], []).routes[0]]}, {math: 'P(RR) = \\dfrac{2}{5} \\times \\dfrac{2}{5} = \\dfrac{4}{25}', id: 'rr'}]},
          {say: 'Why multiply? Two fifths of the time you start with red, and two fifths of those times you get red again.',
            do: [{text: 'a fraction **of** a fraction: multiply', tone: 'accent'}]},
          {say: 'Same for the others: red blue is six twenty fifths, blue red six twenty fifths, blue blue nine twenty fifths.',
            do: [{clear: 'board'}, {math: 'P(RB) = \\dfrac{2}{5} \\times \\dfrac{3}{5} = \\dfrac{6}{25}', id: 'rb'}, {math: 'P(BR) = \\dfrac{3}{5} \\times \\dfrac{2}{5} = \\dfrac{6}{25}', id: 'br'}, {math: 'P(BB) = \\dfrac{3}{5} \\times \\dfrac{3}{5} = \\dfrac{9}{25}', id: 'bb'}]},
          {say: 'Every outcome is covered, so they must add to one: four plus six plus six plus nine is twenty five.',
            do: [{math: '\\dfrac{4 + 6 + 6 + 9}{25} = \\dfrac{25}{25} = 1 \\ \\checkmark', id: 'tot'}]},
          {say: 'A tempting slip is to add along a branch. Two fifths plus two fifths is four fifths, much bigger than the true four twenty fifths, and it would make two reds likelier than one red.',
            do: [{clear: 'board'}, {math: 'P(RR) = \\tfrac{2}{5} + \\tfrac{2}{5}', id: 'w2', note: 'wrong: and means multiply'}, {strike: 'w2'}]}
        ]
      },
      {
        chapter: 'Adding routes',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true, items: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).all},
        beats: [
          {say: 'Now, exactly one red. That can happen two ways: red then blue, or blue then red.',
            do: [{title: 'Exactly one red'}, {draw: [...FULL,...treeParts(['R', 'B'], [], []).routes[1], ...treeParts(['R', 'B'], [], []).routes[2]]}]},
          {say: 'Those routes cannot both happen, and either one counts. So we add: six twenty fifths plus six twenty fifths.',
            do: [{math: 'P(\\text{one red}) = \\dfrac{6}{25} + \\dfrac{6}{25}', id: 'a1'}, {math: '= \\dfrac{12}{25}', id: 'a2'}, {box: 'a2'}]},
          {say: 'Do not stop after one route. Blue then red is a different route to the same event, so it counts too.',
            do: [{clear: 'board'}, {math: 'P(\\text{one red}) = \\tfrac{6}{25}', id: 'w3', note: 'wrong: one route missed'}, {strike: 'w3'}]},
          {say: 'The rule in two words. And means multiply along. Or means add the routes.',
            do: [{clear: 'board'}, {text: '**And**: multiply along the branches.', tone: 'accent'}, {text: '**Or**: add the routes.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Your turn',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true, items: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).all},
        beats: [
          {say: 'Your turn. Same bag, same tree, still with replacement. The numbers on the branches are all you need.',
            do: [{title: 'Your turn'}, {draw: FULL}, {text: 'Bag: $2$ red, $3$ blue, with replacement.'}]},
          {say: 'Find the probability that both counters are the same colour. Which routes give that?',
            do: [{try: 'Find $P(\\text{both counters the same colour})$.', seconds: 8}]},
          {say: 'Same colour means red red, or blue blue. Four twenty fifths plus nine twenty fifths: thirteen twenty fifths.',
            do: [{answer: '$\\frac{4}{25} + \\frac{9}{25} = \\frac{13}{25}$'}]}
        ]
      },
      {
        chapter: 'Exam question',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true, items: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).all},
        beats: [
          {say: 'Exam style. For this bag, find the probability that at least one counter is red.',
            do: [{title: 'At least one'}, {draw: FULL}, {text: 'Find $P(\\text{at least one red})$.'}]},
          {say: 'Red red, red blue, blue red: three routes to add up. But the opposite is a single route.',
            do: [{draw: [...treeParts(['R', 'B'], [], []).routes[0], ...treeParts(['R', 'B'], [], []).routes[1], ...treeParts(['R', 'B'], [], []).routes[2]]}]},
          {say: 'Everything that can happen adds up to one. So the routes with no red are the only ones left over.',
            do: [{text: 'All outcomes add to $1$.', tone: 'muted'}]},
          {say: 'No reds at all means blue blue, nine twenty fifths. So take that away from one.',
            do: [{draw: treeParts(['R', 'B'], [], [], {hi: 'pink'}).routes[3]}, {math: 'P(\\text{none red}) = P(BB) = \\dfrac{9}{25}', id: 'n1'}]},
          {say: 'One minus nine twenty fifths is sixteen twenty fifths.',
            do: [{math: 'P(\\text{at least one}) = 1 - \\dfrac{9}{25} = \\dfrac{16}{25}', id: 'n2'}, {box: 'n2'}]},
          {say: 'Check: adding the three routes, four plus six plus six, gives sixteen twenty fifths too.',
            do: [{math: '\\dfrac{4 + 6 + 6}{25} = \\dfrac{16}{25} \\ \\checkmark', id: 'n3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true, items: treeParts(['R', 'B'], ['\\frac{2}{5}', '\\frac{3}{5}'], ['\\frac{2}{5}', '\\frac{3}{5}']).all},
        beats: [
          {say: 'Recap. A grid or a tree lists every outcome. Branches from one point add to one.',
            do: [{title: 'Recap'}, {draw: FULL}, {text: 'List **every** outcome: grid or tree.', tone: 'accent'}]},
          {say: 'Multiply along a route for and. Add routes for or.',
            do: [{text: 'And: multiply. Or: add.', tone: 'accent'}]},
          {say: 'At least one? Work out none, and subtract from one.',
            do: [{math: 'P(\\text{at least one}) = 1 - P(\\text{none})', id: 'rc'}, {box: 'rc'}]}
        ]
      }
    ]
  }
};
