// Conditional probability (0580 E8.3 without replacement, E8.4 conditional probability; 0607 E9.3): updating a
// probability when the bag changes or when we are told "given that", using trees, Venn diagrams and two-way tables.
// Notation P(A | B) is NOT required by the syllabus, so it appears only as a side remark. Independence and the
// formal formulas are left out; basic trees with replacement belong to `combined-prob`.
import {tex, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A reduced fraction n/d as TeX (display style) and as a number answer with an exact fraction. */
const rfrac = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const fx = (n, d) => { const [a, b] = rfrac(n, d); return `\\dfrac{${a}}{${b}}`; };
const fans = (n, d) => { const [a, b] = rfrac(n, d); return {type: 'number', value: a / b, exact: `${a}/${b}`}; };
const fplain = (n, d) => { const [a, b] = rfrac(n, d); return `$${a}/${b}$`; };

/** Pieces of a two-stage tree. s = {n1:[names], p1:[labels], p2:[[labels],[labels]], e:[[ends],[ends]]}. */
const R0 = [0, 3.2], NODE = [[3.6, 5.0], [3.6, 1.4]], END_X = 7.4, END_Y = [[5.9, 4.1], [2.3, 0.5]];
const treeFirst = s => [
  {seg: [R0, NODE[0]], color: 'white'}, {seg: [R0, NODE[1]], color: 'white'},
  {label: [1.7, 4.15], text: s.p1[0], anchor: 'nw'}, {label: [1.7, 2.25], text: s.p1[1], anchor: 'sw'},
  {label: [3.4, 5.15], text: s.n1[0], anchor: 'n'}, {label: [3.4, 1.25], text: s.n1[1], anchor: 's'}
];
const treeSecond = (s, k) => {
  const [nx, ny] = NODE[k], [u, d] = END_Y[k], mx = (nx + END_X) / 2;
  return [
    {seg: [NODE[k], [END_X, u]], color: 'white'}, {seg: [NODE[k], [END_X, d]], color: 'white'},
    {label: [mx, (ny + u) / 2], text: s.p2[k][0], anchor: 'n'}, {label: [mx, (ny + d) / 2], text: s.p2[k][1], anchor: 's'},
    {label: [END_X + 0.15, u], text: s.e[k][0], anchor: 'e'}, {label: [END_X + 0.15, d], text: s.e[k][1], anchor: 'e'}
  ];
};
const TREE_VIEW = [-0.4, 9.6, -0.3, 6.5];
const tree = s => ({view: TREE_VIEW, equal: true, items: [...treeFirst(s), ...treeSecond(s, 0), ...treeSecond(s, 1)]});
const VIDEO_TREE_VIEW = [-0.2, 8.6, 0, 6.3];
const dec = x => `$${tex.num(x)}$`;

/** Two-circle Venn diagram with the counts in each region. a = only A, i = both, b = only B, o = neither. */
const VC = [[3.8, 3.2], [6.2, 3.2]];
const vennItems = ({a, i, b, o, nameA, nameB}) => [
  {rect: [[0, 0], 10, 6.4], color: 'white'},
  {circle: [VC[0], 2.5], id: 'cA', color: 'blue'}, {circle: [VC[1], 2.5], id: 'cB', color: 'pink'},
  {label: [1.2, 5.85], text: nameA, color: 'blue'}, {label: [8.8, 5.85], text: nameB, color: 'pink'},
  {label: [2.45, 3.2], text: `$${a}$`, id: 'vA'}, {label: [5, 3.2], text: `$${i}$`, id: 'vI'},
  {label: [7.55, 3.2], text: `$${b}$`, id: 'vB'}, {label: [0.8, 0.7], text: `$${o}$`, id: 'vO'}
];
const venn = v => ({view: [-0.3, 10.3, -0.3, 6.7], equal: true, items: vennItems(v)});

/** A table as display TeX: rows is [[label, x, y], …]. */
const tab = (cols, rows) => `\\begin{array}{l|cc} & \\text{${cols[0]}} & \\text{${cols[1]}} \\\\ \\hline ${rows.map(r => `\\text{${r[0]}} & ${r[1]} & ${r[2]}`).join(' \\\\ ')} \\end{array}`;

export default {
  id: 'conditional',
  title: 'Conditional probability and dependent events',
  unit: 'probability',
  tier: 'extended',
  requires: ['combined-prob', 'sets'],
  syllabus: {'0580': ['E8.3', 'E8.4'], '0607': ['E9.3']},
  summary: 'Update probabilities after a draw and reason with conditional information.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'Real chances change as information arrives: a card dealt cannot be dealt again, and a doctor who knows a patient has a cough thinks differently from one who does not. Conditional probability is the skill of updating a chance when something is already known.',
    sections: [
      {
        title: 'When the first pick changes the second',
        body: [
          'If you take a sweet from a tin and eat it, the tin has changed: this is picking **without replacement**. The second chance must be worked out for the new tin, with one fewer sweet in total.',
          'A bag has $5$ red and $3$ blue counters. After a red one is taken out and kept, $4$ red are left out of $7$ counters, so $P(\\text{second is red}) = \\dfrac{4}{7}$, not $\\dfrac{5}{8}$.',
          'On a tree diagram, the second set of branches is different on each side. To find the chance of a whole route, **multiply along the branches**: $P(\\text{both red}) = \\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{5}{14}$. If an outcome can happen by more than one route, **add the routes**.'
        ],
        formula: 'P(\\text{two reds}) = \\dfrac{r}{n} \\times \\dfrac{r - 1}{n - 1}',
        tip: 'After each pick without replacement, ask two questions: how many are left in total, and how many of the kind I want? Both numbers usually change.'
      },
      {
        title: '"Given that": shrink to the group you know about',
        body: [
          'A **conditional probability** is the chance of something, **given that** something else is already known. Knowing it rules out everyone outside that group, so the group becomes the whole sample space. Only the people inside it count on the bottom of the fraction.',
          'On a Venn diagram: $12$ students study only French, $8$ both, $10$ only Spanish and $10$ neither. Given that a student studies Spanish, we look only at the Spanish circle, $8 + 10 = 18$ students. Eight of them also study French, so the probability is $\\dfrac{8}{18} = \\dfrac{4}{9}$.',
          'A two-way table works the same way: given a girl, use only the girl row; given a walker, use only the walking column. (You may see this written $P(A \\mid B)$, "the probability of $A$ given $B$", but you do not need the notation.)'
        ],
        formula: 'P(\\text{given a group}) = \\dfrac{\\text{number who fit both}}{\\text{number in the group}}',
        tip: 'The words after "given that" tell you what goes on the bottom of the fraction.'
      },
      {
        title: 'Trees with different branches, and working backwards',
        body: [
          'The second branches on a tree need not repeat the first. A probability of being late can depend on whether it rained, so it differs on the "rain" and "no rain" branches. Every route still multiplies, and every outcome adds its routes.',
          'Sometimes the question runs backwards: "given that she was late, find the probability it rained". The group you know about is **all the routes that end in late**. Divide the route you want (rain, then late) by the total of all the late routes.'
        ],
        formula: 'P(\\text{first, given second}) = \\dfrac{P(\\text{the route through both})}{P(\\text{all routes to the second})}',
        tip: 'Working backwards, the answer is always a fraction of a total you have already found.'
      }
    ],
    keyFacts: [
      {label: 'Two picks without replacement', tex: 'P(\\text{both red}) = \\dfrac{r}{n} \\times \\dfrac{r - 1}{n - 1}'},
      {label: 'Probability of a route on a tree', tex: '\\text{multiply along the branches}'},
      {label: 'An outcome with several routes', tex: '\\text{add the probabilities of the routes}'},
      {label: 'Probability given a group', tex: '\\dfrac{\\text{number who fit both}}{\\text{number in the group}}'},
      {label: 'Working backwards on a tree', tex: '\\dfrac{\\text{route through both}}{\\text{all routes to the known outcome}}'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Two sweets without replacement', level: 1,
      question: 'A bag has $6$ yellow and $4$ green sweets. Two are taken at random without replacement. Find the probability that both are yellow.',
      steps: [
        {text: 'There are $10$ sweets, so the first one is yellow with probability $\\dfrac{6}{10}$.', tex: 'P(\\text{first yellow}) = \\dfrac{6}{10}'},
        {text: 'The yellow sweet is eaten, not replaced. Now $5$ yellow are left out of only $9$ sweets, so the bag has changed.', tex: 'P(\\text{second yellow} \\mid \\text{first yellow}) = \\dfrac{5}{9}'},
        {text: 'Both must happen, so multiply along the route.', tex: '\\dfrac{6}{10} \\times \\dfrac{5}{9} = \\dfrac{30}{90} = \\dfrac{1}{3}'},
        {text: 'Sense check: the answer is smaller than $\\dfrac{6}{10}$, and with replacement it would be $\\dfrac{36}{100}$. Removing a yellow makes a second yellow a little less likely.'}
      ],
      answer: '$\\dfrac{1}{3}$'
    },
    {
      title: 'Given a group in a table', level: 2,
      question: 'A club has $45$ members. The table shows the sport each member plays. A member is chosen at random. Given that the member plays tennis, find the probability that the member is a junior. $$\\begin{array}{l|cc} & \\text{Tennis} & \\text{Badminton} \\\\ \\hline \\text{Adult} & 11 & 16 \\\\ \\text{Junior} & 12 & 6 \\end{array}$$',
      steps: [
        {text: 'We are told the member plays tennis, so only the tennis column matters. Everyone else is ruled out.'},
        {text: 'The group we know about is the tennis column: $11$ adults and $12$ juniors.', tex: '11 + 12 = 23'},
        {text: 'Of those $23$ tennis players, $12$ are juniors. We divide by $23$, not by $45$, because the $45$ includes people we now know are not chosen.', tex: '\\dfrac{12}{23}'}
      ],
      answer: '$\\dfrac{12}{23}$'
    },
    {
      title: 'A tree with different branches, worked backwards', level: 3,
      question: 'Machine A makes $60\\%$ of a factory\'s bolts and machine B makes the rest. $5\\%$ of A\'s bolts are faulty and $2\\%$ of B\'s bolts are faulty. A bolt is chosen at random. (a) Find the probability that it is faulty. (b) Given that it is faulty, find the probability that it came from machine A.',
      steps: [
        {text: 'Draw the first branches: A with $0.6$ and B with $0.4$. The faulty branches differ: $0.05$ after A and $0.02$ after B.'},
        {text: 'Two routes end in "faulty". Multiply along each one.', tex: 'P(\\text{A, faulty}) = 0.6 \\times 0.05 = 0.03 \\qquad P(\\text{B, faulty}) = 0.4 \\times 0.02 = 0.008'},
        {text: '(a) The bolt can be faulty by either route, so add them.', tex: 'P(\\text{faulty}) = 0.03 + 0.008 = 0.038'},
        {text: '(b) We now know the bolt is faulty, so the group is both faulty routes, a total of $0.038$. The route through A is $0.03$ of it.', tex: 'P(\\text{A, given faulty}) = \\dfrac{0.03}{0.038} = \\dfrac{30}{38} = \\dfrac{15}{19}'},
        {text: 'Sense check: A makes $60\\%$ of bolts, but $\\dfrac{15}{19} \\approx 79\\%$ of faulty ones, because A\'s bolts are faulty more often.'}
      ],
      answer: '(a) $0.038$   (b) $\\dfrac{15}{19}$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'A bag has $5$ red and $3$ blue counters. $P(\\text{two reds without replacement}) = \\dfrac{5}{8} \\times \\dfrac{5}{8}$',
      right: '$\\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{5}{14}$',
      why: 'Without replacement, the red counter has gone. The second pick has $4$ red out of $7$. Using $\\dfrac{5}{8}$ again pretends the counter was put back.'
    },
    {
      wrong: 'Given that a student studies Spanish, $P(\\text{French}) = \\dfrac{8}{40}$ (dividing by everyone).',
      right: '$\\dfrac{8}{18}$',
      why: '"Given that" means we know the student is in the Spanish circle: the other $22$ students are ruled out. Divide by the $18$ in the group, not by all $40$.'
    },
    {
      wrong: '"Given French, find the probability of Spanish" worked as $\\dfrac{8}{18}$, because $18$ study Spanish.',
      right: '$\\dfrac{8}{20}$',
      why: 'The group is whatever comes after "given". Given French, the group is the $12 + 8 = 20$ French students. $\\dfrac{8}{18}$ answers the reverse question: the two probabilities are usually different.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    // ---- Level 1
    {id: 'q1', level: 1, calc: false,
      prompt: 'A bag contains $4$ red and $6$ blue counters. One counter is taken out at random and not replaced. It is red. Find the probability that the next counter taken out is red. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 1 / 3, exact: '1/3'},
      hint: 'How many counters are left in the bag, and how many of them are red?',
      solution: ['After the red counter is taken out, $3$ red remain out of $9$ counters.', '$P = \\dfrac{3}{9} = \\dfrac{1}{3}$']},
    {id: 'q2', level: 1, calc: false,
      prompt: 'A box holds $3$ green and $5$ yellow pencils. Two are taken at random without replacement. Find the probability that both are green. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 3 / 28, exact: '3/28'},
      hint: 'The first is green with probability $\\dfrac{3}{8}$. What changes for the second pick?',
      solution: ['First green: $\\dfrac{3}{8}$. Then $2$ green remain out of $7$: $\\dfrac{2}{7}$.', '$P = \\dfrac{3}{8} \\times \\dfrac{2}{7} = \\dfrac{6}{56} = \\dfrac{3}{28}$']},
    {id: 'q3', level: 1, calc: false,
      prompt: 'A class of $30$ students answered whether they like pizza. $$\\begin{array}{l|cc} & \\text{Likes pizza} & \\text{Does not} \\\\ \\hline \\text{Boys} & 9 & 6 \\\\ \\text{Girls} & 7 & 8 \\end{array}$$ A student is chosen at random. Given that the student is a girl, find the probability that she likes pizza. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 7 / 15, exact: '7/15'},
      hint: 'Only the girls matter now. How many girls are there altogether?',
      solution: ['There are $7 + 8 = 15$ girls.', 'Of these, $7$ like pizza: $P = \\dfrac{7}{15}$.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'A bag has $7$ red and $3$ white counters. One white counter is taken out and not replaced. A second counter is taken. What is the probability that it is white?',
      answer: {type: 'mcq', choices: ['$\\dfrac{2}{9}$', '$\\dfrac{3}{9}$', '$\\dfrac{2}{10}$', '$\\dfrac{3}{10}$'], correct: 0,
        why: {1: 'You reduced the total to $9$ but forgot that a white counter has gone, so only $2$ white remain.', 2: 'You reduced the white counters to $2$ but forgot that the total has fallen to $9$.', 3: 'This is the probability for the first pick. The bag has changed since then.'}},
      hint: 'Both the number of white counters and the total number change.',
      solution: ['After one white is removed: $2$ white and $7$ red, so $9$ counters in all.', '$P(\\text{white}) = \\dfrac{2}{9}$']},
    // ---- Level 2
    {id: 'q5', level: 2, calc: false,
      prompt: 'A bag contains $5$ red, $4$ blue and $3$ green counters. Two are taken at random without replacement. Find the probability that one is red and one is blue. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 10 / 33, exact: '10/33'},
      hint: 'There are two routes: red then blue, and blue then red. Do they have the same probability?',
      solution: ['Red then blue: $\\dfrac{5}{12} \\times \\dfrac{4}{11} = \\dfrac{20}{132}$.', 'Blue then red: $\\dfrac{4}{12} \\times \\dfrac{5}{11} = \\dfrac{20}{132}$.', 'Add the routes: $\\dfrac{40}{132} = \\dfrac{10}{33}$.']},
    {id: 'q6', level: 2, calc: false,
      figure: venn({a: 12, i: 8, b: 10, o: 10, nameA: 'French', nameB: 'Spanish'}),
      prompt: 'The Venn diagram shows $40$ students: $12$ study only French, $8$ study both French and Spanish, $10$ study only Spanish and $10$ study neither. A student is chosen at random. Given that the student studies Spanish, find the probability that the student also studies French. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 4 / 9, exact: '4/9'},
      hint: 'Only the Spanish circle matters. How many students are in it altogether?',
      solution: ['The Spanish circle holds $8 + 10 = 18$ students.', 'Of these, $8$ also study French.', '$P = \\dfrac{8}{18} = \\dfrac{4}{9}$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'At a café, $50$ people chose a drink. $$\\begin{array}{l|cc} & \\text{Tea} & \\text{Juice} \\\\ \\hline \\text{Adult} & 14 & 10 \\\\ \\text{Child} & 6 & 20 \\end{array}$$ One person is chosen at random. Given that the person chose juice, find the probability that the person is an adult. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 1 / 3, exact: '1/3'},
      hint: 'Use only the juice column. How many people chose juice?',
      solution: ['In the juice column: $10 + 20 = 30$ people.', '$10$ of them are adults: $P = \\dfrac{10}{30} = \\dfrac{1}{3}$']},
    {id: 'q8', level: 2, calc: false,
      figure: tree({n1: ['Win', 'Lose'], p1: ['$0.6$', '$0.4$'], p2: [['$0.7$', '$0.3$'], ['$0.4$', '$0.6$']], e: [['Win', 'Lose'], ['Win', 'Lose']]}),
      prompt: 'Jo plays two games. She wins the first with probability $0.6$. If she wins the first game, she wins the second with probability $0.7$. If she loses the first game, she wins the second with probability $0.4$. Find the probability that she wins exactly one of the two games. Give your answer as a decimal.',
      answer: {type: 'number', value: 0.34},
      hint: 'Which two routes give exactly one win? Multiply along each and add.',
      solution: ['Win then lose: $0.6 \\times 0.3 = 0.18$.', 'Lose then win: $0.4 \\times 0.4 = 0.16$.', '$P = 0.18 + 0.16 = 0.34$']},
    {id: 'q9', level: 2, calc: false,
      figure: venn({a: 15, i: 10, b: 5, o: 20, nameA: 'Dog', nameB: 'Cat'}),
      prompt: 'In a group of $50$ people, $15$ have only a dog, $10$ have both a dog and a cat, $5$ have only a cat and $20$ have neither. One person is chosen at random. Given that the person has a cat, what is the probability that the person also has a dog?',
      answer: {type: 'mcq', choices: ['$\\dfrac{2}{3}$', '$\\dfrac{2}{5}$', '$\\dfrac{1}{5}$', '$\\dfrac{1}{3}$'], correct: 0,
        why: {1: 'You divided by the $25$ dog owners. The group we know about is the cat owners, $15$ people.', 2: 'You divided by all $50$ people. "Given" shrinks the group to the cat owners.', 3: 'You used only the $5$ who have just a cat. The person has a cat, and $10$ of the $15$ cat owners also have a dog.'}},
      hint: 'The group is whatever comes after "given". How many people are in it?',
      solution: ['Cat owners: $10 + 5 = 15$.', 'Of these, $10$ also have a dog: $P = \\dfrac{10}{15} = \\dfrac{2}{3}$.']},
    {id: 'q10', level: 2, calc: false,
      prompt: 'A box contains $6$ red and $4$ blue cubes. Three cubes are taken at random without replacement. Find the probability that all three are red. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 1 / 6, exact: '1/6'},
      hint: 'After each red is taken, both the red cubes and the total drop by one.',
      solution: ['$P = \\dfrac{6}{10} \\times \\dfrac{5}{9} \\times \\dfrac{4}{8} = \\dfrac{120}{720}$', '$P = \\dfrac{1}{6}$']},
    // ---- Level 3
    {id: 'q11', level: 3, calc: false,
      prompt: 'A bag contains $7$ black and $3$ white counters. Two counters are taken at random without replacement. Given that both counters are the same colour, find the probability that both are white. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 1 / 8, exact: '1/8'},
      hint: 'Find the probability of two blacks and of two whites. The group you know about is "same colour".',
      solution: ['Both black: $\\dfrac{7}{10} \\times \\dfrac{6}{9} = \\dfrac{42}{90}$. Both white: $\\dfrac{3}{10} \\times \\dfrac{2}{9} = \\dfrac{6}{90}$.', 'Same colour: $\\dfrac{42}{90} + \\dfrac{6}{90} = \\dfrac{48}{90}$.', 'Given same colour, both white: $\\dfrac{6}{48} = \\dfrac{1}{8}$.']},
    {id: 'q12', level: 3, calc: false,
      figure: tree({n1: ['Revise', 'No revise'], p1: ['$0.7$', '$0.3$'], p2: [['$0.9$', '$0.1$'], ['$0.4$', '$0.6$']], e: [['Pass', 'Fail'], ['Pass', 'Fail']]}),
      prompt: 'The probability that Priya revises the night before a test is $0.7$. If she revises, the probability that she passes is $0.9$. If she does not revise, the probability that she passes is $0.4$. Find the probability that Priya passes the test. Give your answer as a decimal.',
      answer: {type: 'number', value: 0.75},
      hint: 'There are two routes to "pass". Multiply along each one, then add.',
      solution: ['Revise, then pass: $0.7 \\times 0.9 = 0.63$.', 'Do not revise, then pass: $0.3 \\times 0.4 = 0.12$.', '$P(\\text{pass}) = 0.63 + 0.12 = 0.75$']},
    {id: 'q13', level: 3, calc: false,
      figure: tree({n1: ['Revise', 'No revise'], p1: ['$0.7$', '$0.3$'], p2: [['$0.9$', '$0.1$'], ['$0.4$', '$0.6$']], e: [['Pass', 'Fail'], ['Pass', 'Fail']]}),
      prompt: 'The probability that Priya revises the night before a test is $0.7$. If she revises, the probability that she passes is $0.9$. If she does not revise, the probability that she passes is $0.4$. Given that Priya passes the test, find the probability that she revised. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 21 / 25, exact: '21/25'},
      hint: 'Divide the route "revise, then pass" by the total probability of passing.',
      solution: ['Revise and pass: $0.7 \\times 0.9 = 0.63$. Pass overall: $0.63 + 0.3 \\times 0.4 = 0.63 + 0.12 = 0.75$.', '$P(\\text{revised} \\mid \\text{pass}) = \\dfrac{0.63}{0.75} = \\dfrac{63}{75} = \\dfrac{21}{25}$']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A group has $80$ students, of whom $35$ are girls. $28$ of the students play an instrument, and $12$ of these are girls. A student is chosen at random. Given that the student does not play an instrument, find the probability that the student is a boy. Give your answer as a fraction in its simplest form.',
      answer: {type: 'number', value: 29 / 52, exact: '29/52'},
      hint: 'Complete a two-way table with boys, girls, plays and does not play first.',
      solution: ['Boys: $80 - 35 = 45$. Boys who play: $28 - 12 = 16$.', 'Do not play: boys $45 - 16 = 29$, girls $35 - 12 = 23$, so $52$ in all.', '$P = \\dfrac{29}{52}$']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // One pick has been removed (not replaced): update the chance of the next one.
      id: 'g-next', level: 1,
      make(r) {
        const ctx = r.pick([
          {c: 'bag', pl: 'counters', pairs: [['red', 'blue'], ['green', 'yellow'], ['black', 'white']]},
          {c: 'tin', pl: 'sweets', pairs: [['mint', 'toffee'], ['lemon', 'strawberry']]},
          {c: 'box', pl: 'pens', pairs: [['blue', 'black'], ['red', 'green']]}
        ]);
        const names = r.pick(ctx.pairs), a = r.int(3, 9), b = r.int(3, 9), n = a + b;
        const cnt = [a, b], first = r.int(0, 1), second = r.int(0, 1);
        const num = first === second ? cnt[second] - 1 : cnt[second];
        return {
          level: 1, calc: false,
          prompt: `A ${ctx.c} contains $${a}$ ${names[0]} ${ctx.pl} and $${b}$ ${names[1]} ${ctx.pl}. One is taken out at random and is not replaced. It is ${names[first]}. Find the probability that the next one taken out is ${names[second]}. Give your answer as a fraction in its simplest form.`,
          answer: fans(num, n - 1),
          hint: 'Count what is left in the container after the first one has gone: the total, and how many of the colour you want.',
          solution: [`Before the first pick: $${a} + ${b} = ${n}$ in all. After one ${names[first]} is removed, $${n - 1}$ are left.`,
            `Of these, $${num}$ are ${names[second]}.`, `$P = \\dfrac{${num}}{${n - 1}}${rfrac(num, n - 1)[1] === n - 1 ? '' : ` = ${fx(num, n - 1)}`}$`]
        };
      }
    },
    {
      // Probability given a row or column of a two-way table.
      id: 'g-table', level: 1,
      make(r) {
        const ctx = r.pick([
          {who: 'students', rows: ['boy', 'girl'], hdr: ['Boys', 'Girls'], cols: ['walk to school', 'take the bus'], c3: ['walks to school', 'takes the bus'], th: ['Walk', 'Bus']},
          {who: 'people at a café', rows: ['adult', 'child'], hdr: ['Adults', 'Children'], cols: ['choose tea', 'choose juice'], c3: ['chose tea', 'chose juice'], th: ['Tea', 'Juice']},
          {who: 'students', rows: ['boy', 'girl'], hdr: ['Boys', 'Girls'], cols: ['play an instrument', 'do not play an instrument'], c3: ['plays an instrument', 'does not play an instrument'], th: ['Plays', 'Does not play']}
        ]);
        const m = [[r.int(4, 14), r.int(4, 14)], [r.int(4, 14), r.int(4, 14)]];
        const total = m[0][0] + m[0][1] + m[1][0] + m[1][1];
        const byRow = r.chance(0.5), i = r.int(0, 1), j = r.int(0, 1);
        const t = tab(ctx.th, [[ctx.hdr[0], m[0][0], m[0][1]], [ctx.hdr[1], m[1][0], m[1][1]]]);
        let q, num, den, sol;
        if (byRow) {
          num = m[i][j]; den = m[i][0] + m[i][1];
          q = `Given that the chosen one is a ${ctx.rows[i]}, find the probability that they ${ctx.cols[j]}.`;
          sol = `The ${ctx.rows[i]} row has $${m[i][0]} + ${m[i][1]} = ${den}$ people. $${num}$ of them ${ctx.cols[j].replace(/^(\w+)/, '$1')}.`;
        } else {
          num = m[i][j]; den = m[0][j] + m[1][j];
          q = `Given that the chosen one ${ctx.c3[j]}, find the probability that they are a ${ctx.rows[i]}.`;
          sol = `That column has $${m[0][j]} + ${m[1][j]} = ${den}$ people, and $${num}$ of them are ${ctx.rows[i]}s.`;
        }
        return {
          level: 1, calc: false,
          prompt: `The table shows $${total}$ ${ctx.who}. $$${t}$$ One of them is chosen at random. ${q} Give your answer as a fraction in its simplest form.`,
          answer: fans(num, den),
          hint: byRow ? 'Only that row matters. Add it up to find the size of the group.' : 'Only that column matters. Add it up to find the size of the group.',
          solution: [sol, `$P = \\dfrac{${num}}{${den}}${rfrac(num, den)[1] === den ? '' : ` = ${fx(num, den)}`}$`]
        };
      }
    },
    {
      // Two picks without replacement: both the same, one of each, or same colour.
      id: 'g-two', level: 2,
      make(r) {
        const ctx = r.pick([
          {c: 'bag', pl: 'counters', names: ['red', 'blue']}, {c: 'tin', pl: 'biscuits', names: ['plain', 'chocolate']},
          {c: 'box', pl: 'cubes', names: ['green', 'yellow']}, {c: 'drawer', pl: 'socks', names: ['black', 'white']}
        ]);
        const a = r.int(3, 8), b = r.int(3, 8), n = a + b, k = r.int(0, 2);
        const [x, y] = ctx.names, d = n * (n - 1);
        let ask, num, sol;
        if (k === 0) {
          ask = `both are ${x}`; num = a * (a - 1);
          sol = [`${x}, then ${x}: $\\dfrac{${a}}{${n}} \\times \\dfrac{${a - 1}}{${n - 1}} = \\dfrac{${num}}{${d}}$`];
        } else if (k === 1) {
          ask = `one is ${x} and one is ${y}`; num = 2 * a * b;
          sol = [`${x} then ${y}: $\\dfrac{${a}}{${n}} \\times \\dfrac{${b}}{${n - 1}} = \\dfrac{${a * b}}{${d}}$, and ${y} then ${x} gives the same.`, `Add the two routes: $\\dfrac{${a * b}}{${d}} + \\dfrac{${a * b}}{${d}} = \\dfrac{${num}}{${d}}$`];
        } else {
          ask = 'both are the same colour'; num = a * (a - 1) + b * (b - 1);
          sol = [`Both ${x}: $\\dfrac{${a}}{${n}} \\times \\dfrac{${a - 1}}{${n - 1}} = \\dfrac{${a * (a - 1)}}{${d}}$. Both ${y}: $\\dfrac{${b}}{${n}} \\times \\dfrac{${b - 1}}{${n - 1}} = \\dfrac{${b * (b - 1)}}{${d}}$.`, `Add the two routes: $\\dfrac{${a * (a - 1)} + ${b * (b - 1)}}{${d}} = \\dfrac{${num}}{${d}}$`];
        }
        return {
          level: 2, calc: false,
          prompt: `A ${ctx.c} contains $${a}$ ${x} ${ctx.pl} and $${b}$ ${y} ${ctx.pl}. Two are taken at random without replacement. Find the probability that ${ask}. Give your answer as a fraction in its simplest form.`,
          answer: fans(num, d),
          hint: 'After the first pick the total is one smaller. Draw a tree if it helps, and add the routes that give the outcome.',
          solution: [...sol, `$P = ${fx(num, d)}$`]
        };
      }
    },
    {
      // Probability given a circle or "at least one" on a Venn diagram.
      id: 'g-venn', level: 2,
      make(r) {
        const ctx = r.pick([
          {A: 'French', B: 'Spanish', pA: 'study French', sA: 'studies French', pB: 'study Spanish', sB: 'studies Spanish', both: 'study both French and Spanish', lA: 'French', lB: 'Spanish'},
          {A: 'Piano', B: 'Guitar', pA: 'play the piano', sA: 'plays the piano', pB: 'play the guitar', sB: 'plays the guitar', both: 'play both the piano and the guitar', lA: 'Piano', lB: 'Guitar'},
          {A: 'Bike', B: 'Scooter', pA: 'own a bike', sA: 'owns a bike', pB: 'own a scooter', sB: 'owns a scooter', both: 'own both a bike and a scooter', lA: 'Bike', lB: 'Scooter'}
        ]);
        const a = r.int(3, 12), i = r.int(2, 10), b = r.int(3, 12), o = r.int(3, 12), n = a + i + b + o, k = r.int(0, 2);
        let q, num, den, sol;
        if (k === 0) {
          q = `Given that the person ${ctx.sB}, find the probability that they also ${ctx.pA}.`; num = i; den = b + i;
          sol = [`The ${ctx.lB} circle holds $${i} + ${b} = ${den}$ people.`, `$${i}$ of them are also in ${ctx.lA}.`];
        } else if (k === 1) {
          q = `Given that the person ${ctx.sA}, find the probability that they also ${ctx.pB}.`; num = i; den = a + i;
          sol = [`The ${ctx.lA} circle holds $${a} + ${i} = ${den}$ people.`, `$${i}$ of them are also in ${ctx.lB}.`];
        } else {
          q = `Given that the person is in at least one of the two circles, find the probability that they are in both.`; num = i; den = a + i + b;
          sol = [`Inside the circles: $${a} + ${i} + ${b} = ${den}$ people (the $${o}$ outside are ruled out).`, `$${i}$ of them are in both.`];
        }
        return {
          level: 2, calc: false,
          figure: venn({a, i, b, o, nameA: ctx.lA, nameB: ctx.lB}),
          prompt: `The Venn diagram shows $${n}$ people. $${a}$ ${ctx.pA} only, $${i}$ ${ctx.both},$${b}$ ${ctx.pB} only and $${o}$ do neither. One person is chosen at random. ${q} Give your answer as a fraction in its simplest form.`,
          answer: fans(num, den),
          hint: 'The words after "given" tell you which group is the whole sample space now. Count that group first.',
          solution: [...sol, `$P = \\dfrac{${num}}{${den}}${rfrac(num, den)[1] === den ? '' : ` = ${fx(num, den)}`}$`]
        };
      }
    },
    {
      // Tree with different second branches: find the probability of an outcome (add the routes).
      id: 'g-tree', level: 3,
      make(r) {
        const [ctx, P, Q1, Q2] = pickTree(r);
        const p10 = P, route1 = P * Q1, route2 = (10 - P) * Q2, tot = route1 + route2;
        const p = P / 10, q1 = Q1 / 10, q2 = Q2 / 10;
        return {
          level: 3, calc: false,
          figure: tree(treeSpec(ctx, p, q1, q2)),
          prompt: `${ctx.setup(dec(p), dec(q1), dec(q2))} ${ctx.find} Give your answer as a decimal.`,
          answer: {type: 'number', value: tot / 100},
          hint: 'Find each route that ends in the outcome you want: multiply along it. Then add the routes.',
          solution: [`Route through the top branch: $${tex.num(p)} \\times ${tex.num(q1)} = ${tex.num(route1 / 100)}$.`,
            `Route through the bottom branch: $${tex.num(roundMul(10 - p10, 0.1))} \\times ${tex.num(q2)} = ${tex.num(route2 / 100)}$.`,
            `$P = ${tex.num(route1 / 100)} + ${tex.num(route2 / 100)} = ${tex.num(tot / 100)}$`]
        };
      }
    },
    {
      // Working backwards on a tree: the probability of the first stage, given the second.
      id: 'g-back', level: 3,
      make(r) {
        const [ctx, P, Q1, Q2] = pickTree(r);
        const route1 = P * Q1, route2 = (10 - P) * Q2, tot = route1 + route2;
        const p = P / 10, q1 = Q1 / 10, q2 = Q2 / 10;
        return {
          level: 3, calc: false,
          figure: tree(treeSpec(ctx, p, q1, q2)),
          prompt: `${ctx.setup(dec(p), dec(q1), dec(q2))} ${ctx.given} Give your answer as a fraction in its simplest form.`,
          answer: fans(route1, tot),
          hint: 'Find every route that ends in the known outcome and add them. Then divide the route you want by that total.',
          solution: [`Wanted route: $${tex.num(p)} \\times ${tex.num(q1)} = ${tex.num(route1 / 100)}$. Other route: $${tex.num(roundMul(10 - P, 0.1))} \\times ${tex.num(q2)} = ${tex.num(route2 / 100)}$.`,
            `All routes to the known outcome: $${tex.num(route1 / 100)} + ${tex.num(route2 / 100)} = ${tex.num(tot / 100)}$.`,
            `$P = \\dfrac{${tex.num(route1 / 100)}}{${tex.num(tot / 100)}} = \\dfrac{${route1}}{${tot}}${rfrac(route1, tot)[1] === tot ? '' : ` = ${fx(route1, tot)}`}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'The bag changes', layout: 'figure',
        figure: {view: [-0.8, 7.8, -0.2, 2.2], equal: true},
        beats: [
          {say: 'A bag holds eight counters: five red and three blue. You take one out without looking.',
            do: [{title: 'Conditional probability'}, {draw: [0, 1, 2, 3, 4, 5, 6, 7].map(k => ({circle: [[k, 1], 0.4], id: `k${k}`, color: k < 5 ? 'pink' : 'blue', fill: true}))}]},
          {say: 'Suppose it is red, and you keep it out. Now the bag has changed.',
            do: [{fade: 'k0'}, {math: 'P(\\text{first is red}) = \\tfrac{5}{8}', id: 'f'}, {text: 'Red counter kept out: 7 counters left.', tone: 'muted'}]},
          {say: 'Seven counters are left, and only four are red. So the chance that the next is red is four sevenths.',
            do: [{math: 'P(\\text{next is red}) = \\tfrac{4}{7}', id: 'n'}, {box: 'n'}]},
          {say: 'That is conditional probability: the chance of something, given what we already know.',
            do: [{text: 'New information changes the chance.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'A tree without replacement', layout: 'split',
        figure: {view: VIDEO_TREE_VIEW, equal: true},
        beats: [
          {say: 'Draw it as a tree. The first pick is red with probability five eighths, blue with three eighths.',
            do: [{title: 'Two picks, no replacement'}, {draw: treeFirst({n1: ['$R$', '$B$'], p1: ['$\\tfrac{5}{8}$', '$\\tfrac{3}{8}$']})}]},
          {say: 'After a red, four reds are left in seven. After a blue, five reds are left in seven.',
            do: [{draw: [...treeSecond({p2: [['$\\tfrac{4}{7}$', '$\\tfrac{3}{7}$'], ['$\\tfrac{5}{7}$', '$\\tfrac{2}{7}$']], e: [['$RR$', '$RB$'], ['$BR$', '$BB$']]}, 0),
              ...treeSecond({p2: [['$\\tfrac{4}{7}$', '$\\tfrac{3}{7}$'], ['$\\tfrac{5}{7}$', '$\\tfrac{2}{7}$']], e: [['$RR$', '$RB$'], ['$BR$', '$BB$']]}, 1)]}]},
          {say: 'For two reds, multiply along the route: five eighths times four sevenths.',
            do: [{math: 'P(RR) = \\tfrac{5}{8} \\times \\tfrac{4}{7}', id: 'rr'}]},
          {say: 'That is twenty over fifty six, which simplifies to five fourteenths.',
            do: [{math: '= \\tfrac{20}{56} = \\tfrac{5}{14}', id: 'rr2'}, {box: 'rr2'}]},
          {say: 'One of each colour has two routes, red then blue and blue then red. Both are fifteen fifty sixths.',
            do: [{clear: 'board'}, {math: 'P(RB) = \\tfrac{5}{8} \\times \\tfrac{3}{7} = \\tfrac{15}{56}', id: 'rb'}, {math: 'P(BR) = \\tfrac{3}{8} \\times \\tfrac{5}{7} = \\tfrac{15}{56}', id: 'br'}]},
          {say: 'Two routes, so we add. Thirty fifty sixths is fifteen twenty eighths.',
            do: [{math: '\\text{One of each} = \\tfrac{30}{56} = \\tfrac{15}{28}', id: 'one'}, {box: 'one'}]}
        ]
      },
      {
        chapter: 'Given that', layout: 'split',
        figure: {view: [-0.3, 10.3, -0.3, 6.7], equal: true},
        beats: [
          {say: 'Forty students. Twelve study only French, eight study both, ten only Spanish, and ten neither.',
            do: [{title: 'Given that'}, {draw: vennItems({a: 12, i: 8, b: 10, o: 10, nameA: 'French', nameB: 'Spanish'})}]},
          {say: 'Choose one at random. The chance they study Spanish is eighteen out of forty.',
            do: [{math: 'P(\\text{Spanish}) = \\tfrac{18}{40}', id: 'p0'}]},
          {say: 'That is the chance before we know anything else. The next piece of information is going to change it.',
            do: [{text: 'Before: all forty students are possible.', tone: 'muted'}]},
          {say: 'Now we are told the student studies Spanish. Everyone outside the Spanish circle is ruled out.',
            do: [{fade: 'vA'}, {fade: 'vO'}, {draw: {circle: [VC[1], 2.5], id: 'ring', color: 'green'}}]},
          {say: 'The sample space is now just those eighteen. Eight of them also study French.',
            do: [{math: 'P(\\text{French, given Spanish}) = \\tfrac{8}{18}', id: 'g1'}]},
          {say: 'That is four ninths. We divide by the group we know about, not by all forty.',
            do: [{math: '= \\tfrac{4}{9}', id: 'g2'}, {box: 'g2'}]}
        ]
      },
      {
        chapter: 'Tables', layout: 'board',
        beats: [
          {say: 'Tables work the same way. Thirty children: boys and girls, walking or on the bus.',
            do: [{title: 'Given a row or column'}, {math: tab(['Walk', 'Bus'], [['Boys', 8, 7], ['Girls', 5, 10]]), id: 'tb'}]},
          {say: 'Given that the child is a girl, only the girl row matters. Five of her fifteen walk.',
            do: [{math: 'P(\\text{walks, given girl}) = \\tfrac{5}{15} = \\tfrac{1}{3}', id: 'tg'}]},
          {say: 'Your turn. Given that the child walks, what is the chance it is a girl?',
            do: [{clear: 'board'}, {math: tab(['Walk', 'Bus'], [['Boys', 8, 7], ['Girls', 5, 10]]), id: 'tb2'}, {try: 'Given that the child walks, find the probability that it is a girl.', seconds: 8}]},
          {say: 'The walking column has thirteen children, and five are girls. Five thirteenths.',
            do: [{answer: '$\\tfrac{5}{8 + 5} = \\tfrac{5}{13}$'}]}
        ]
      },
      {
        chapter: 'Exam-style problem', layout: 'split',
        figure: {view: VIDEO_TREE_VIEW, equal: true},
        beats: [
          {say: 'Now an exam question. It is wet with probability point two five. If wet, Maya is late with probability point four. If dry, point one.',
            do: [{title: 'Working backwards'}, {draw: [...treeFirst({n1: ['Wet', 'Dry'], p1: ['$0.25$', '$0.75$']}),
              ...treeSecond({p2: [['$0.4$', '$0.6$'], ['$0.1$', '$0.9$']], e: [['Late', 'On time'], ['Late', 'On time']]}, 0),
              ...treeSecond({p2: [['$0.4$', '$0.6$'], ['$0.1$', '$0.9$']], e: [['Late', 'On time'], ['Late', 'On time']]}, 1)]}]},
          {say: 'Notice the second branches are different. Late is more likely after wet weather than after dry.',
            do: [{text: 'Different branches: $0.4$ after wet, $0.1$ after dry.', tone: 'accent'}]},
          {say: 'Two routes end in late. Wet then late is point two five times point four.',
            do: [{math: 'P(\\text{wet, late}) = 0.25 \\times 0.4 = 0.1', id: 'r1'}]},
          {say: 'Dry then late is point seven five times point one: point zero seven five.',
            do: [{math: 'P(\\text{dry, late}) = 0.75 \\times 0.1 = 0.075', id: 'r2'}]},
          {say: 'Add the routes. The chance of being late is point one seven five.',
            do: [{math: 'P(\\text{late}) = 0.175', id: 'r3'}, {box: 'r3'}]},
          {say: 'Now work backwards. Given that she is late, what is the chance it was wet?',
            do: [{clear: 'board'}, {text: 'Given late, the group is **all late routes**: total $0.175$.'}]},
          {say: 'Divide the wet and late route by that total. Point one over point one seven five is four sevenths.',
            do: [{math: 'P(\\text{wet, given late}) = \\tfrac{0.1}{0.175} = \\tfrac{4}{7}', id: 'bk'}, {box: 'bk'}]},
          {say: 'That is more than point two five. Knowing she is late makes rain more likely.',
            do: [{text: '$\\tfrac{4}{7} \\approx 0.57$ is more than $0.25$.', tone: 'good'}]}
        ]
      },
      {
        chapter: 'Common mistakes', layout: 'board',
        beats: [
          {say: 'Two slips to avoid. First, forgetting the bag changed: five eighths times five eighths puts the counter back.',
            do: [{title: 'Two slips'}, {math: 'P(RR) = \\tfrac{5}{8} \\times \\tfrac{5}{8}', id: 'w1', note: 'wrong: nothing was put back'}, {strike: 'w1'}]},
          {say: 'The second fraction is four sevenths: one fewer red, one fewer counter.',
            do: [{math: 'P(RR) = \\tfrac{5}{8} \\times \\tfrac{4}{7} = \\tfrac{5}{14}', id: 'w2'}, {box: 'w2'}]},
          {say: 'Second, swapping the condition. French given Spanish is eight eighteenths, but Spanish given French is eight twentieths.',
            do: [{clear: 'board'}, {math: 'P(\\text{French, given Spanish}) = \\tfrac{8}{18}', id: 'c1'}, {math: 'P(\\text{Spanish, given French}) = \\tfrac{8}{20}', id: 'c2'}]},
          {say: 'Before you finish, check that every answer is between zero and one, and that it makes sense for the story.',
            do: [{text: 'Check: $0 \\le P \\le 1$.', tone: 'muted'}]},
          {say: 'The words after given name the group that goes on the bottom of the fraction.',
            do: [{text: 'The group after "given" is the denominator.', tone: 'accent'}]}
        ]
      },
      {
        chapter: 'Recap', layout: 'board',
        beats: [
          {say: 'Without replacement, after each pick the total drops by one, and so does the kind you took.',
            do: [{title: 'Recap'}, {list: ['Without replacement: update the total and the count']}]},
          {say: 'Given that means shrink to the group you know about, then count how many of them fit.',
            do: [{list: ['Given: divide by the size of that group']}]},
          {say: 'On a tree, multiply along routes and add routes. Working backwards, divide one route by the total.',
            do: [{list: ['Tree: multiply along, add routes', 'Backwards: one route over the total']}]}
        ]
      }
    ]
  }
};

// ---------------------------------------------------------------------------------------------------
// Tree contexts shared by the two level-3 generators
// ---------------------------------------------------------------------------------------------------
function roundMul(a, b) { return Math.round(a * b * 100) / 100; }
function treeSpec(ctx, p, q1, q2) {
  return {n1: ctx.n1, p1: [dec(p), dec(roundMul(10 * (1 - p), 0.1))], p2: [[dec(q1), dec(roundMul(10 * (1 - q1), 0.1))], [dec(q2), dec(roundMul(10 * (1 - q2), 0.1))]], e: [ctx.n2, ctx.n2]};
}
function pickTree(r) {
  const ctx = r.pick([
    {n1: ['Rain', 'No rain'], n2: ['Late', 'On time'],
      setup: (p, a, b) => `The probability that it rains on a school day is ${p}. When it rains, the probability that Sam is late is ${a}. When it does not rain, the probability that Sam is late is ${b}.`,
      find: 'Find the probability that Sam is late on a school day chosen at random.',
      given: 'Given that Sam is late, find the probability that it rained.'},
    {n1: ['Machine A', 'Machine B'], n2: ['Faulty', 'Fine'],
      setup: (p, a, b) => `Machine A makes a proportion ${p} of the bolts in a factory and machine B makes the rest. A proportion ${a} of A's bolts are faulty and a proportion ${b} of B's bolts are faulty.`,
      find: 'A bolt is chosen at random. Find the probability that it is faulty.',
      given: 'A bolt is chosen at random and found to be faulty. Find the probability that it was made by machine A.'},
    {n1: ['Revise', 'No revise'], n2: ['Pass', 'Fail'],
      setup: (p, a, b) => `The probability that Priya revises the night before a test is ${p}. If she revises, the probability that she passes is ${a}. If she does not revise, the probability that she passes is ${b}.`,
      find: 'Find the probability that Priya passes the test.',
      given: 'Given that Priya passes the test, find the probability that she revised.'}
  ]);
  const P = r.int(2, 8);
  const Q1 = r.int(1, 9);
  let Q2 = r.int(1, 9);
  while (Q2 === Q1) Q2 = r.int(1, 9);
  return [ctx, P, Q1, Q2];
}
