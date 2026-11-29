// Conditional probability and independence (9709 5.3): P(A|B) = P(A and B)/P(B) from tables, enumeration and
// tree diagrams (with and without replacement); the addition and multiplication rules; mutually exclusive versus
// independent events, and testing independence by comparing P(A and B) with P(A)P(B).
// Left to other topics: counting arrangements (al-s1-counting), discrete distributions (al-s1-discrete).
import {tex, roundTo, gcd} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
/** A decimal probability for TeX without float noise. */
const d = x => tex.num(roundTo(x, 4));
/** "3/8" in lowest terms as an exact-answer string. */
const exactOf = (p, q) => { const g = gcd(p, q); return `${p / g}/${q / g}`; };
/** Reduced fraction in TeX. */
const fr = (p, q) => { const g = gcd(p, q); return q / g === 1 ? `${p / g}` : tex.frac(p / g, q / g); };

/**
 * Two-stage tree diagram. l1 = [[name, prob], [name, prob]]; l2 = [[[name, prob], [name, prob]], [[name, prob], [name, prob]]].
 * Returns the three groups of items so a video can reveal them one at a time.
 */
function treeParts(l1, l2) {
  const ys1 = [5, 1], ys2 = [[6.2, 3.8], [2.2, -0.2]];
  const first = [], parts = [[], []];
  l1.forEach(([name, p], i) => {
    first.push({seg: [[0, 3], [4, ys1[i]]], color: 'white', label: p}, {label: [4, ys1[i]], text: name, anchor: i === 0 ? 'n' : 's'});
    l2[i].forEach(([n2, p2], j) => {
      parts[i].push({seg: [[4, ys1[i]], [8.5, ys2[i][j]]], color: 'white', label: p2}, {label: [8.5, ys2[i][j]], text: n2, anchor: 'e'});
    });
  });
  return [first, parts[0], parts[1]];
}
const TREE_VIEW = [-0.4, 9.7, -0.9, 7.0];
const tree = (l1, l2) => ({view: TREE_VIEW, equal: true, items: treeParts(l1, l2).flat()});

export default {
  id: 'al-s1-probability',
  title: 'Conditional probability and independence',
  unit: 'al-stat1',
  tier: 'stat1',
  requires: [],
  syllabus: {'9709': ['5.3']},
  summary: 'Use conditional probabilities, tree paths and the independence rule.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'New information changes probabilities. A doctor who knows a patient has a symptom, or an insurer who knows a driver is under 25, is working in a smaller group, and conditional probability is how we do the sums inside it.',
    sections: [
      {
        title: 'Given that: a smaller group',
        body: [
          '$P(A \\mid B)$ means "the probability of $A$ **given** $B$". We already know $B$ has happened, so the only outcomes that matter are those inside $B$. The probability is the part of $B$ that also lies in $A$.',
          'In a group of $40$ students, $24$ play football and $9$ of those also play tennis. Given that a student plays football, the chance they play tennis is $\\frac{9}{24} = \\frac{3}{8}$: we count inside the $24$, not the $40$.',
          'Divide top and bottom by $40$ and the counts become probabilities. That is the formula below. The bottom is always the probability of what you are **given**.'
        ],
        formula: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}',
        tip: 'Order matters. $P(\\text{tennis} \\mid \\text{football})$ and $P(\\text{football} \\mid \\text{tennis})$ are usually different, because they use different groups.'
      },
      {
        title: 'Tree diagrams: multiply along, add across',
        body: [
          'Each branch carries a probability. For a path through two stages, **multiply** the probabilities along it: the second one is a conditional probability, because it depends on what happened first. Rearranging the formula gives $P(A \\cap B) = P(A \\mid B) \\times P(B)$.',
          'An outcome can often be reached by more than one path (red then blue, or blue then red). The paths are mutually exclusive, so **add** their probabilities.',
          'When items are taken **without replacement**, the numbers on the second branches change: fewer items are left, and the colour just removed is one fewer. With replacement the second branches repeat the first.'
        ],
        tip: 'Check that the branches leaving every node add to $1$. It catches most arithmetic slips before they spread.'
      },
      {
        title: 'Independent and mutually exclusive events',
        body: [
          'Events $A$ and $B$ are **independent** when knowing one has happened does not change the probability of the other: $P(A \\mid B) = P(A)$. Equivalently $P(A \\cap B) = P(A) \\times P(B)$. To test independence, work out both sides and compare. Never assume.',
          'Events are **mutually exclusive** when they cannot happen together: $P(A \\cap B) = 0$. For any two events, $P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$, and the last term is zero for exclusive events.',
          'These two ideas are different. If $A$ and $B$ are exclusive with positive probabilities, then knowing $A$ happened tells you $B$ did not, so they are **not** independent.'
        ],
        tip: 'Heads and tails on one coin toss are exclusive (never both) and certainly not independent: the product $\\frac12 \\times \\frac12$ is not $0$.'
      }
    ],
    keyFacts: [
      {label: 'Conditional probability', tex: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}'},
      {label: 'Multiplication rule', tex: 'P(A \\cap B) = P(A \\mid B)\\,P(B)'},
      {label: 'Addition rule', tex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)'},
      {label: 'Independent events', tex: 'P(A \\cap B) = P(A)\\,P(B), \\quad P(A \\mid B) = P(A)'},
      {label: 'Mutually exclusive events', tex: 'P(A \\cap B) = 0'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Counting inside a group',
      level: 1,
      question: 'In a group of $40$ students, $24$ play football, $20$ play tennis and $9$ play both. A student is chosen at random. Find (a) $P(\\text{tennis} \\mid \\text{football})$, (b) $P(\\text{football} \\mid \\text{tennis})$.',
      steps: [
        {text: 'For (a) we are given football, so the group we count in is the $24$ football players.', tex: '\\text{group} = 24'},
        {text: 'Of those $24$, nine also play tennis. Divide the count we want by the size of the group.', tex: 'P(T \\mid F) = \\dfrac{9}{24} = \\dfrac{3}{8}'},
        {text: 'For (b) the given event has changed: now we are told the student plays tennis, so the group is the $20$ tennis players.', tex: 'P(F \\mid T) = \\dfrac{9}{20}'},
        {text: 'The two answers differ because they divide by different totals. Reversing the "given" changes the question.'}
      ],
      answer: '(a) $\\frac{3}{8}$  (b) $\\frac{9}{20}$'
    },
    {
      title: 'A tree without replacement',
      level: 2,
      question: 'A bag holds $5$ red and $3$ blue counters. Two counters are taken at random without replacement. Find the probability that exactly one is red, and the probability that the first was red given that exactly one is red.',
      steps: [
        {text: 'Draw the tree. After a red is taken, $4$ reds and $3$ blues remain: $7$ counters. After a blue, $5$ reds and $2$ blues remain.'},
        {text: 'Red then blue: multiply along the path.', tex: 'P(RB) = \\dfrac{5}{8} \\times \\dfrac{3}{7} = \\dfrac{15}{56}'},
        {text: 'Blue then red: the same method.', tex: 'P(BR) = \\dfrac{3}{8} \\times \\dfrac{5}{7} = \\dfrac{15}{56}'},
        {text: 'Both paths give exactly one red and cannot happen together, so add.', tex: 'P(\\text{one red}) = \\dfrac{15}{56} + \\dfrac{15}{56} = \\dfrac{15}{28}'},
        {text: 'For the conditional part, "first red and exactly one red" means the first is red and the other is blue, so this event is just $RB$. Divide by the probability of what we are given.', tex: 'P(R_1 \\mid \\text{one red}) = \\dfrac{15/56}{30/56} = \\dfrac{1}{2}'},
        {text: 'Sense check: given one red and one blue, either order is equally likely, so one half is sensible.'}
      ],
      answer: '$\\frac{15}{28}$ and $\\frac{1}{2}$'
    },
    {
      title: 'Are the events independent?',
      level: 3,
      question: 'Events $A$ and $B$ are such that $P(A) = 0.5$, $P(B) = 0.3$ and $P(A \\cup B) = 0.65$. Determine whether $A$ and $B$ are independent, and find $P(A \\mid B)$.',
      steps: [
        {text: 'We need $P(A \\cap B)$. Use the addition rule, which subtracts the overlap that was counted twice.', tex: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)'},
        {text: 'Substitute and solve for the overlap.', tex: '0.65 = 0.5 + 0.3 - P(A \\cap B) \\;\\Rightarrow\\; P(A \\cap B) = 0.15'},
        {text: 'To test independence, compare $P(A \\cap B)$ with the product $P(A)P(B)$.', tex: 'P(A)P(B) = 0.5 \\times 0.3 = 0.15'},
        {text: 'The two are equal, so $A$ and $B$ **are** independent.'},
        {text: 'Now the conditional probability.', tex: 'P(A \\mid B) = \\dfrac{0.15}{0.3} = 0.5'},
        {text: 'Check: this equals $P(A)$, exactly what independence predicts.'}
      ],
      answer: 'Independent; $P(A \\mid B) = 0.5$'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: '$P(T \\mid F) = \\dfrac{9}{20}$ (dividing the overlap by $P(T)$ instead of $P(F)$)',
      right: '$P(T \\mid F) = \\dfrac{9}{24}$: divide by the group you are **given**, football.',
      why: 'The thing after the bar is the new, smaller group. Ask "given what?" and use that total on the bottom. Dividing by the other total answers $P(F \\mid T)$ instead.'
    },
    {
      wrong: 'A and B are mutually exclusive, so $P(A \\cap B) = P(A)P(B)$.',
      right: 'Mutually exclusive means $P(A \\cap B) = 0$. The product rule is for independent events.',
      why: 'Test with a fair coin: heads and tails are exclusive, so $P(H \\cap T) = 0$, but $P(H)P(T) = \\frac14$. They are not independent: if you know it landed heads, tails is impossible.'
    },
    {
      wrong: 'Without replacement: $P(\\text{two reds}) = \\dfrac{5}{8} \\times \\dfrac{5}{8}$.',
      right: '$P(\\text{two reds}) = \\dfrac{5}{8} \\times \\dfrac{4}{7} = \\dfrac{5}{14}$.',
      why: 'The first counter is not put back. One red has gone and there are only $7$ counters left, so the second branch is $\\frac{4}{7}$.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {id: 'q1', level: 1, calc: false,
      prompt: '$P(A \\cap B) = 0.12$ and $P(B) = 0.4$. Find $P(A \\mid B)$.',
      answer: {type: 'number', value: 0.3},
      hint: 'The bottom of the fraction is the probability of the event you are given, the one after the bar.',
      solution: ['$P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$', '$= \\dfrac{0.12}{0.4} = 0.3$']},
    {id: 'q2', level: 1, calc: false,
      prompt: '$A$ and $B$ are independent events with $P(A) = 0.3$ and $P(B) = 0.5$. Find $P(A \\cap B)$.',
      answer: {type: 'number', value: 0.15},
      hint: 'What does independence let you do to the two probabilities?',
      solution: ['For independent events $P(A \\cap B) = P(A) \\times P(B)$.', '$= 0.3 \\times 0.5 = 0.15$']},
    {id: 'q3', level: 1, calc: false,
      prompt: '$A$ and $B$ are mutually exclusive events and both have probability greater than $0$. Which statement must be true?',
      answer: {type: 'mcq',
        choices: ['$P(A \\cap B) = 0$', '$P(A \\mid B) = P(A)$', '$P(A \\cap B) = P(A)P(B)$', '$P(A \\cup B) = 0$'], correct: 0,
        why: {1: 'That is the condition for independent events. Exclusive events with positive probabilities have $P(A \\mid B) = 0$.',
              2: 'That is the multiplication rule for independent events. For exclusive events the product is positive but $P(A \\cap B)$ is $0$.',
              3: 'The union includes everything in either event, so it is at least as big as $P(A)$, which is positive.'}},
      hint: 'Mutually exclusive means the two events can never happen at the same time.',
      solution: ['They cannot both happen, so the overlap is empty.', '$P(A \\cap B) = 0$.']},
    {id: 'q4', level: 1, calc: false,
      prompt: 'Of $50$ students, $20$ take Art and $8$ take both Art and Music. A student who takes Art is chosen at random. Find the probability that this student also takes Music.',
      answer: {type: 'number', value: 0.4, exact: '2/5'},
      hint: 'You are told the student takes Art, so count inside the Art group only.',
      solution: ['The group is the $20$ Art students.', '$8$ of them also take Music: $\\dfrac{8}{20} = \\dfrac{2}{5} = 0.4$.']},
    {id: 'q5', level: 1, calc: false,
      prompt: '$P(A) = 0.5$ and $P(B \\mid A) = 0.4$. Find $P(A \\cap B)$.',
      answer: {type: 'number', value: 0.2},
      hint: 'Rearrange the conditional probability formula, or follow the branches of a tree: multiply.',
      solution: ['$P(A \\cap B) = P(A) \\times P(B \\mid A)$', '$= 0.5 \\times 0.4 = 0.2$']},

    {id: 'q6', level: 2, calc: false,
      prompt: '$P(A) = 0.55$, $P(B) = 0.4$ and $P(A \\cap B) = 0.15$. Find $P(A \\cup B)$.',
      answer: {type: 'number', value: 0.8},
      hint: 'Adding $P(A)$ and $P(B)$ counts the overlap twice.',
      solution: ['$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', '$= 0.55 + 0.4 - 0.15 = 0.8$']},
    {id: 'q7', level: 2, calc: false,
      prompt: 'A bag contains $3$ red and $2$ blue counters. Two counters are taken at random without replacement. Find the probability that both are red.',
      figure: tree([['$R$', '$\\frac{3}{5}$'], ['$B$', '$\\frac{2}{5}$']], [[['$R$', '$\\frac{2}{4}$'], ['$B$', '$\\frac{2}{4}$']], [['$R$', '$\\frac{3}{4}$'], ['$B$', '$\\frac{1}{4}$']]]),
      answer: {type: 'number', value: 0.3, exact: '3/10'},
      hint: 'After the first red is taken, how many reds and how many counters are left?',
      solution: ['$P(RR) = \\dfrac{3}{5} \\times \\dfrac{2}{4}$', '$= \\dfrac{6}{20} = \\dfrac{3}{10}$']},
    {id: 'q8', level: 2, calc: false,
      prompt: '$P(A) = 0.6$, $P(B) = 0.5$ and $P(A \\cap B) = 0.3$. Which statement is correct?',
      answer: {type: 'mcq',
        choices: ['$A$ and $B$ are independent, because $0.6 \\times 0.5 = 0.3$', '$A$ and $B$ are not independent, because $0.3 \\neq 0.6 + 0.5$', '$A$ and $B$ are mutually exclusive, because $P(A \\cap B)$ is small', '$A$ and $B$ are independent, because $0.3$ is smaller than both probabilities'], correct: 0,
        why: {1: 'Independence compares $P(A \\cap B)$ with the product $P(A)P(B)$, not with the sum.',
              2: 'Mutually exclusive needs $P(A \\cap B)$ to be exactly $0$, and here it is $0.3$.',
              3: 'The overlap is always smaller than both probabilities, whether or not the events are independent. Compare it with the product.'}},
      hint: 'Multiply $P(A)$ and $P(B)$ and compare the answer with $P(A \\cap B)$.',
      solution: ['$P(A)P(B) = 0.6 \\times 0.5 = 0.3$.', 'This equals $P(A \\cap B)$, so $A$ and $B$ are independent.']},
    {id: 'q9', level: 2, calc: false,
      prompt: '$A$ and $B$ are independent events with $P(A) = 0.7$ and $P(B) = 0.4$. Find $P(A \\cup B)$.',
      answer: {type: 'number', value: 0.82},
      hint: 'First find $P(A \\cap B)$ using independence, then use the addition rule.',
      solution: ['$P(A \\cap B) = 0.7 \\times 0.4 = 0.28$', '$P(A \\cup B) = 0.7 + 0.4 - 0.28 = 0.82$']},
    {id: 'q10', level: 2, calc: false,
      prompt: '$P(A) = 0.3$, $P(B) = 0.6$ and $P(A \\mid B) = 0.25$. Find $P(B \\mid A)$.',
      answer: {type: 'number', value: 0.5, exact: '1/2'},
      hint: 'Both conditional probabilities share the same overlap $P(A \\cap B)$. Find it first.',
      solution: ['$P(A \\cap B) = P(A \\mid B) \\times P(B) = 0.25 \\times 0.6 = 0.15$', '$P(B \\mid A) = \\dfrac{0.15}{0.3} = 0.5$']},

    {id: 'q11', level: 3, calc: false,
      prompt: 'Two fair dice are thrown. Given that the total score is at least $10$, find the probability that at least one die shows a $6$. Give your answer as a fraction.',
      answer: {type: 'number', value: 5 / 6, exact: '5/6'},
      hint: 'List the outcomes with total at least $10$: that list is your whole group.',
      solution: ['Totals of at least $10$: $(4,6), (6,4), (5,5), (5,6), (6,5), (6,6)$, which is $6$ outcomes.', 'Five of them contain a $6$ (only $(5,5)$ does not).', '$P = \\dfrac{5}{6}$']},
    {id: 'q12', level: 3, calc: false,
      prompt: '$P(A) = 0.6$, $P(B) = 0.35$ and $P(A \\cup B) = 0.8$. Find $P(A \\mid B)$. Give your answer as a fraction.',
      answer: {type: 'number', value: 3 / 7, exact: '3/7'},
      hint: 'The addition rule will give you $P(A \\cap B)$.',
      solution: ['$0.8 = 0.6 + 0.35 - P(A \\cap B)$, so $P(A \\cap B) = 0.15$.', '$P(A \\mid B) = \\dfrac{0.15}{0.35} = \\dfrac{3}{7}$']},
    {id: 'q13', level: 3, calc: false,
      prompt: 'Box $X$ is chosen with probability $0.6$ and box $Y$ otherwise. A red counter is drawn from box $X$ with probability $0.5$ and from box $Y$ with probability $0.25$. A red counter is drawn. Find the probability that it came from box $X$.',
      figure: tree([['$X$', '$0.6$'], ['$Y$', '$0.4$']], [[['$R$', '$0.5$'], ['not $R$', '$0.5$']], [['$R$', '$0.25$'], ['not $R$', '$0.75$']]]),
      answer: {type: 'number', value: 0.75, exact: '3/4'},
      hint: 'There are two paths to a red counter. Add them for the bottom of the fraction.',
      solution: ['$P(X \\cap R) = 0.6 \\times 0.5 = 0.3$, $P(Y \\cap R) = 0.4 \\times 0.25 = 0.1$.', '$P(R) = 0.3 + 0.1 = 0.4$', '$P(X \\mid R) = \\dfrac{0.3}{0.4} = 0.75$']},
    {id: 'q14', level: 3, calc: false,
      prompt: 'A bag contains $6$ red and $4$ blue counters. Two counters are taken at random without replacement. Given that at least one is red, find the probability that both are red. Give your answer as a fraction.',
      answer: {type: 'number', value: 5 / 13, exact: '5/13'},
      hint: '"At least one red" is the opposite of "both blue". Both reds is part of "at least one red".',
      solution: ['$P(RR) = \\dfrac{6}{10} \\times \\dfrac{5}{9} = \\dfrac{30}{90}$', '$P(BB) = \\dfrac{4}{10} \\times \\dfrac{3}{9} = \\dfrac{12}{90}$, so $P(\\text{at least one red}) = \\dfrac{78}{90}$', '$P(RR \\mid \\text{at least one red}) = \\dfrac{30}{78} = \\dfrac{5}{13}$']},
    {id: 'q15', level: 3, calc: true,
      prompt: 'The probability of rain on a given day is $0.3$. If it rains, Sam is late with probability $0.4$. If it does not rain, Sam is late with probability $0.1$. Sam is late. Find the probability that it rained, correct to $3$ significant figures.',
      figure: tree([['rain', '$0.3$'], ['no rain', '$0.7$']], [[['late', '$0.4$'], ['on time', '$0.6$']], [['late', '$0.1$'], ['on time', '$0.9$']]]),
      answer: {type: 'number', value: 12 / 19, sf: 3},
      hint: 'Find $P(\\text{late})$ by adding the two late paths, then divide the rain-and-late path by it.',
      solution: ['$P(\\text{rain and late}) = 0.3 \\times 0.4 = 0.12$', '$P(\\text{late}) = 0.12 + 0.7 \\times 0.1 = 0.19$', '$P(\\text{rain} \\mid \\text{late}) = \\dfrac{0.12}{0.19} = 0.632$ (3 s.f.)']}
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // P(A | B) from P(A and B) and P(B)
      id: 'g-cond', level: 1,
      make(r) {
        const [A, B] = r.pick([['A', 'B'], ['E', 'F'], ['R', 'S'], ['X', 'Y']]);
        const pb = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), c = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]);
        const both = roundTo(c * pb, 3);
        return {
          level: 1, calc: false,
          prompt: `$P(${A} \\cap ${B}) = ${d(both)}$ and $P(${B}) = ${d(pb)}$. Find $P(${A} \\mid ${B})$.`,
          answer: {type: 'number', value: c},
          hint: 'Divide by the probability of the event you are given, the one after the bar.',
          solution: [`$P(${A} \\mid ${B}) = \\dfrac{P(${A} \\cap ${B})}{P(${B})}$`, `$= \\dfrac{${d(both)}}{${d(pb)}} = ${d(c)}$`]
        };
      }
    },
    {
      // counting inside a group: a two-way table in words
      id: 'g-table', level: 1,
      make(r) {
        const ctx = r.pick([
          {noun: 'students', s1: 'play football', s2: 'play tennis', both: 'play both sports'},
          {noun: 'students', s1: 'study French', s2: 'study Spanish', both: 'study both languages'},
          {noun: 'households', s1: 'own a dog', s2: 'own a cat', both: 'own both'},
          {noun: 'members', s1: 'use the pool', s2: 'use the gym', both: 'use both'}
        ]);
        const N = r.pick([40, 50, 60]), a = r.pick([12, 16, 20, 24, 25, 30]);
        const divs = [2, 3, 4, 5].filter(k => a % k === 0);
        const b = a / r.pick(divs), n = b + r.int(3, 10);
        const givenFirst = r.chance(0.5);
        const [den, g1, g2] = givenFirst ? [a, ctx.s1, ctx.s2] : [n, ctx.s2, ctx.s1];
        return {
          level: 1, calc: false,
          prompt: `In a group of $${N}$ ${ctx.noun}, $${a}$ ${ctx.s1}, $${n}$ ${ctx.s2} and $${b}$ ${ctx.both}. One is chosen at random. Given that they ${g1}, find the probability that they ${g2}. Give your answer as a fraction in its simplest form.`,
          answer: {type: 'number', value: b / den, exact: exactOf(b, den)},
          hint: `The group you count in is the ${den} that ${g1}, not all ${N}.`,
          solution: [`The group is the $${den}$ that ${g1}.`, `$${b}$ of them also ${g2}: $\\dfrac{${b}}{${den}}${gcd(b, den) > 1 ? ` = ${fr(b, den)}` : ''}$.`]
        };
      }
    },
    {
      // P(A and B) from P(A) and P(B | A), along a tree path
      id: 'g-mult', level: 1,
      make(r) {
        const pa = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8]), pb = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9]);
        const ans = roundTo(pa * pb, 3);
        const v = r.int(0, 2);
        const prompt = [
          `On a tree diagram the first branch has probability $${d(pa)}$ and the branch that follows it has probability $${d(pb)}$. Find the probability of following both branches.`,
          `$P(A) = ${d(pa)}$ and $P(B \\mid A) = ${d(pb)}$. Find $P(A \\cap B)$.`,
          `The probability that Priya travels by bus is $${d(pa)}$. If she travels by bus, the probability she is late is $${d(pb)}$. Find the probability that she travels by bus and is late.`
        ][v];
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: ans},
          hint: 'Probabilities along one path of a tree are multiplied.',
          solution: [`Multiply along the path: $${d(pa)} \\times ${d(pb)}$.`, `$= ${d(ans)}$`]
        };
      }
    },
    {
      // two items without replacement: same colour or different colours
      id: 'g-without', level: 2,
      make(r) {
        const [c1, c2] = r.pick([['red', 'blue'], ['green', 'yellow'], ['black', 'white']]);
        const a = r.int(3, 7), b = r.int(2, 6), n = a + b, den = n * (n - 1);
        const same = r.chance(0.5);
        const num = same ? a * (a - 1) + b * (b - 1) : 2 * a * b;
        const sol = same
          ? [`Two ${c1}: $\\dfrac{${a}}{${n}} \\times \\dfrac{${a - 1}}{${n - 1}} = \\dfrac{${a * (a - 1)}}{${den}}$; two ${c2}: $\\dfrac{${b}}{${n}} \\times \\dfrac{${b - 1}}{${n - 1}} = \\dfrac{${b * (b - 1)}}{${den}}$.`, `Add the two paths: $\\dfrac{${num}}{${den}} = ${fr(num, den)}$.`]
          : [`${c1} then ${c2}: $\\dfrac{${a}}{${n}} \\times \\dfrac{${b}}{${n - 1}} = \\dfrac{${a * b}}{${den}}$; ${c2} then ${c1}: $\\dfrac{${b}}{${n}} \\times \\dfrac{${a}}{${n - 1}} = \\dfrac{${a * b}}{${den}}$.`, `Add the two paths: $\\dfrac{${num}}{${den}} = ${fr(num, den)}$.`];
        return {
          level: 2, calc: false,
          prompt: `A bag contains $${a}$ ${c1} and $${b}$ ${c2} counters. Two counters are taken at random, one after the other, without replacement. Find the probability that they are ${same ? 'the same colour' : 'different colours'}. Give your answer as a fraction in its simplest form.`,
          answer: {type: 'number', value: num / den, exact: exactOf(num, den)},
          hint: `List the paths that give "${same ? 'the same colour' : 'different colours'}". After the first counter, the total left is ${n - 1}.`,
          solution: sol
        };
      }
    },
    {
      // P(A or B) for independent events
      id: 'g-union', level: 2,
      make(r) {
        const [A, B] = r.pick([['A', 'B'], ['E', 'F'], ['R', 'S']]);
        const pa = r.pick([0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), pb = r.pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.9]);
        const both = roundTo(pa * pb, 4), ans = roundTo(pa + pb - both, 4);
        return {
          level: 2, calc: false,
          prompt: `$${A}$ and $${B}$ are independent events with $P(${A}) = ${d(pa)}$ and $P(${B}) = ${d(pb)}$. Find $P(${A} \\cup ${B})$.`,
          answer: {type: 'number', value: ans},
          hint: 'Independence gives you the overlap. Then use the addition rule.',
          solution: [`$P(${A} \\cap ${B}) = ${d(pa)} \\times ${d(pb)} = ${d(both)}$`, `$P(${A} \\cup ${B}) = ${d(pa)} + ${d(pb)} - ${d(both)} = ${d(ans)}$`]
        };
      }
    },
    {
      // reverse conditional probability from a two-stage tree (Bayes style)
      id: 'g-bayes', level: 3,
      make(r) {
        const p = r.pick([0.4, 0.5, 0.6, 0.7]);
        const r1 = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
        let r2 = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
        while (r2 === r1) r2 = r.pick([0.1, 0.2, 0.25, 0.4, 0.5, 0.6, 0.8]);
        const n1 = Math.round(p * r1 * 1000), n2 = Math.round((1 - p) * r2 * 1000), tot = n1 + n2;
        const ctx = r.pick([
          {lead: 'Machine $A$ makes', pl: 'items in a factory', b: 'machine $B$ makes', what: 'defective', fig: ['$A$', '$B$', 'defective', 'sound']},
          {lead: 'Route $A$ carries', pl: 'passengers on a bus service', b: 'route $B$ carries', what: 'late', fig: ['$A$', '$B$', 'late', 'on time']}
        ]);
        const q1 = roundTo(1 - r1, 3), q2 = roundTo(1 - r2, 3);
        return {
          level: 3, calc: false,
          prompt: `${ctx.lead} $${Math.round(p * 100)}\\%$ of the ${ctx.pl} and ${ctx.b} the rest. A proportion $${d(r1)}$ of those from $A$ are ${ctx.what}, and a proportion $${d(r2)}$ of those from $B$ are ${ctx.what}. One is chosen at random and is ${ctx.what}. Find the probability that it came from $A$. Give your answer as a fraction in its simplest form.`,
          figure: tree([['$A$', `$${d(p)}$`], ['$B$', `$${d(1 - p)}$`]], [[[ctx.fig[2], `$${d(r1)}$`], [ctx.fig[3], `$${d(q1)}$`]], [[ctx.fig[2], `$${d(r2)}$`], [ctx.fig[3], `$${d(q2)}$`]]]),
          answer: {type: 'number', value: n1 / tot, exact: exactOf(n1, tot)},
          hint: `There are two paths to "${ctx.what}". Add them for the bottom of the fraction.`,
          solution: [`$P(A \\cap ${ctx.what === 'late' ? '\\text{late}' : '\\text{defective}'}) = ${d(p)} \\times ${d(r1)} = ${d(roundTo(p * r1, 4))}$ and the path through $B$ gives $${d(1 - p)} \\times ${d(r2)} = ${d(roundTo((1 - p) * r2, 4))}$.`,
            `Total probability $= ${d(roundTo(tot / 1000, 4))}$.`,
            `$P(A \\mid \\text{${ctx.what}}) =\\dfrac{${d(roundTo(n1 / 1000, 4))}}{${d(roundTo(tot / 1000, 4))}} = ${fr(n1, tot)}$`]
        };
      }
    },
    {
      // independent events: find P(B) from P(A) and P(A or B)
      id: 'g-find-pb', level: 3,
      make(r) {
        const pa = r.pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.8]), pb = r.pick([0.1, 0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.7, 0.75, 0.9]);
        const u = roundTo(pa + pb - pa * pb, 4);
        return {
          level: 3, calc: false,
          prompt: `$A$ and $B$ are independent events with $P(A) = ${d(pa)}$ and $P(A \\cup B) = ${d(u)}$. Find $P(B)$.`,
          answer: {type: 'number', value: pb},
          hint: 'Write $P(A \\cap B)$ as a product, put everything into the addition rule, and solve for $P(B)$.',
          solution: [`$${d(u)} = ${d(pa)} + P(B) - ${d(pa)}\\,P(B)$`, `$${d(roundTo(u - pa, 4))} = ${d(roundTo(1 - pa, 4))}\\,P(B)$`, `$P(B) = \\dfrac{${d(roundTo(u - pa, 4))}}{${d(roundTo(1 - pa, 4))}} = ${d(pb)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Given that',
        layout: 'split',
        figure: {view: [-0.8, 10.8, -0.8, 6.3], equal: true},
        beats: [
          {say: 'Forty students. Twenty-four play football, and twenty play tennis. Nine play both.',
            do: [{title: 'Given that'}, {text: '$40$ students: $24$ football, $20$ tennis, $9$ both'},
              {draw: [{rect: [[0, 0], 10, 5], color: 'white'}, {seg: [[6, 0], [6, 5]], id: 'div', color: 'muted', dashed: true},
                {label: [3, 5.5], text: '$24$ football'}, {label: [8, 5.5], text: '$16$ not', id: 'nf'}]}]},
          {say: 'Tennis players are green. In the football column, nine of them. In the other column, eleven.',
            do: [{draw: [{rect: [[0, 0], 6, 1.875], id: 'both', color: 'green', fill: true, label: '$9$'},
              {rect: [[6, 0], 4, 3.4375], id: 'to', color: 'green', fill: true, label: '$11$'},
              {rect: [[0, 1.875], 6, 3.125], color: 'muted', label: '$15$'}, {rect: [[6, 3.4375], 4, 1.5625], id: 'nn', color: 'muted', label: '$5$'}]}]},
          {say: 'Now we are told: this student plays football. Everyone else is irrelevant.',
            do: [{fade: 'to'}, {fade: 'nn'}, {fade: 'nf'}, {fade: 'div'}]},
          {say: 'Only twenty-four students remain, and nine of them play tennis.',
            do: [{math: 'P(T \\mid F) = \\dfrac{9}{24}', id: 'c1'}, {highlight: 'both'}]},
          {say: 'That is three eighths. The condition shrinks the group we count inside.',
            do: [{math: '= \\dfrac{3}{8}', id: 'c2'}, {box: 'c2'}]}
        ]
      },
      {
        chapter: 'The formula',
        layout: 'board',
        beats: [
          {say: 'Divide both counts by forty and they become probabilities. Nine forties, over twenty-four forties.',
            do: [{title: 'Conditional probability'}, {math: 'P(T \\mid F) = \\dfrac{9/40}{24/40}', id: 'a'}]},
          {say: 'So the probability of both, divided by the probability of what we are given.',
            do: [{math: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}', id: 'f'}, {box: 'f'}]},
          {say: 'Order matters. Given tennis instead, the group is twenty players, so the answer is nine twentieths.',
            do: [{math: 'P(F \\mid T) = \\dfrac{9}{20}', id: 'o', note: 'not the same as $P(T \\mid F)$'}]},
          {say: 'The classic slip is dividing by the wrong total. We are given football, so football goes underneath.',
            do: [{math: '\\rule{0pt}{1.6em}', id: 'sp'}, {math: 'P(T \\mid F) = \\dfrac{9}{20}', id: 'w', note: 'wrong: divided by $P(T)$'}, {strike: 'w'}]}
        ]
      },
      {
        chapter: 'Tree diagrams',
        layout: 'split',
        figure: {view: TREE_VIEW, equal: true},
        beats: [
          {say: 'A bag holds five red and three blue counters. Take two, without replacing the first.',
            do: [{title: 'Tree diagrams'}, {text: 'Bag: $5$ red, $3$ blue. No replacement.'}]},
          {say: 'First draw. Red has probability five eighths, and blue three eighths.',
            do: [{draw: treeParts([['$R$', '$\\frac{5}{8}$'], ['$B$', '$\\frac{3}{8}$']], [[['$R$', '$\\frac{4}{7}$'], ['$B$', '$\\frac{3}{7}$']], [['$R$', '$\\frac{5}{7}$'], ['$B$', '$\\frac{2}{7}$']]])[0]}]},
          {say: 'After a red, four reds are left among seven counters. So red is four sevenths, and blue three sevenths.',
            do: [{draw: treeParts([['$R$', '$\\frac{5}{8}$'], ['$B$', '$\\frac{3}{8}$']], [[['$R$', '$\\frac{4}{7}$'], ['$B$', '$\\frac{3}{7}$']], [['$R$', '$\\frac{5}{7}$'], ['$B$', '$\\frac{2}{7}$']]])[1]}]},
          {say: 'After a blue, all five reds are still there, among seven counters. So red is five sevenths.',
            do: [{draw: treeParts([['$R$', '$\\frac{5}{8}$'], ['$B$', '$\\frac{3}{8}$']], [[['$R$', '$\\frac{4}{7}$'], ['$B$', '$\\frac{3}{7}$']], [['$R$', '$\\frac{5}{7}$'], ['$B$', '$\\frac{2}{7}$']]])[2]}]},
          {say: 'Multiply along a path. Red then blue is five eighths times three sevenths.',
            do: [{math: 'P(RB) = \\dfrac{5}{8} \\times \\dfrac{3}{7} = \\dfrac{15}{56}', id: 'p1'}]},
          {say: 'Blue then red is three eighths times five sevenths. The same.',
            do: [{math: 'P(BR) = \\dfrac{3}{8} \\times \\dfrac{5}{7} = \\dfrac{15}{56}', id: 'p2'}]},
          {say: 'Both paths give exactly one red, and they cannot happen together. So add them.',
            do: [{math: 'P(\\text{one red}) = \\dfrac{30}{56} = \\dfrac{15}{28}', id: 'p3'}, {box: 'p3'}]}
        ]
      },
      {
        chapter: 'Conditional on a tree',
        layout: 'board',
        beats: [
          {say: 'Now a conditional question. Given that exactly one counter was red, what is the chance the first was red?',
            do: [{title: 'Using the tree'}, {math: 'P(R_1 \\mid \\text{one red})', id: 'q'}]},
          {say: 'The top is both things together: first red, and exactly one red. That can only be red then blue.',
            do: [{math: '= \\dfrac{P(RB)}{P(\\text{one red})}', id: 'r1'}]},
          {say: 'We found both of those from the tree. Fifteen fifty-sixths, over thirty fifty-sixths.',
            do: [{math: '= \\dfrac{15/56}{30/56}', id: 'r2'}]},
          {say: 'That is one half. Given one red and one blue, either order is equally likely.',
            do: [{math: '= \\dfrac{1}{2}', id: 'r3'}, {box: 'r3'}]},
          {say: 'Your turn. The probability of A and B is zero point one two, and of B is zero point four. Find A given B.',
            do: [{clear: 'board'}, {math: 'P(A \\cap B) = 0.12, \\quad P(B) = 0.4', id: 't'}, {try: 'Find $P(A \\mid B)$.', seconds: 7}]},
          {say: 'Zero point one two over zero point four. That is zero point three.',
            do: [{answer: '$P(A \\mid B) = \\dfrac{0.12}{0.4} = 0.3$'}]}
        ]
      },
      {
        chapter: 'Independent events',
        layout: 'split',
        figure: {view: [-0.8, 10.8, -0.8, 6.3], equal: true},
        beats: [
          {say: 'Independent means knowing one event tells you nothing about the other. Here is fifty students. Thirty play football.',
            do: [{title: 'Independent events'}, {text: '$50$ students: $30$ football, $20$ tennis, $12$ both'},
              {draw: [{rect: [[0, 0], 10, 5], color: 'white'}, {seg: [[6, 0], [6, 5]], color: 'muted', dashed: true},
                {label: [3, 5.5], text: '$30$ football'}, {label: [8, 5.5], text: '$20$ not'}]}]},
          {say: 'Tennis is two fifths of the football column, and two fifths of the other column too. The cut runs straight across.',
            do: [{draw: [{rect: [[0, 0], 6, 2], color: 'green', fill: true, label: '$12$'}, {rect: [[6, 0], 4, 2], color: 'green', fill: true, label: '$8$'},
              {seg: [[0, 2], [10, 2]], color: 'yellow', dashed: true}]}]},
          {say: 'So even given football, tennis is still two fifths. Knowing about football changed nothing.',
            do: [{math: 'P(T \\mid F) = P(T) = \\dfrac{2}{5}', id: 'i1'}]},
          {say: 'The same fact in product form. Both events is football probability times tennis probability.',
            do: [{math: 'P(F \\cap T) = P(F)\\,P(T)', id: 'i2'}, {box: 'i2'}]},
          {say: 'Check. Three fifths times two fifths is six twenty-fifths, which is twelve fiftieths. It matches.',
            do: [{math: '\\dfrac{3}{5} \\times \\dfrac{2}{5} = \\dfrac{12}{50}', id: 'i3'}]}
        ]
      },
      {
        chapter: 'Exclusive events',
        layout: 'split',
        figure: {view: [-6, 6, -3.2, 3.2], equal: true},
        beats: [
          {say: 'Mutually exclusive is a different idea. Two events that can never happen together. The circles do not overlap.',
            do: [{title: 'Exclusive events'}, {draw: [{circle: [[-2.5, 0], 2], color: 'blue', label: '$A$', anchor: 'n'}, {circle: [[2.5, 0], 2], color: 'pink', label: '$B$', anchor: 'n'}]}]},
          {say: 'So the probability of both is zero.',
            do: [{math: 'P(A \\cap B) = 0', id: 'e1'}]},
          {say: 'If they were independent, this would equal the product. But two positive probabilities multiply to something positive.',
            do: [{math: 'P(A)\\,P(B) > 0', id: 'e2', note: 'not equal to $0$'}]},
          {say: 'So exclusive events are never independent. If A has happened, you know B has not.',
            do: [{text: 'Exclusive $\\Rightarrow$ **not** independent', tone: 'warn'}]}
        ]
      },
      {
        chapter: 'Test it',
        layout: 'board',
        beats: [
          {say: 'An exam question. P of A is zero point five. P of B is zero point three. P of A or B is zero point six five. Are they independent?',
            do: [{title: 'Test for independence'}, {math: 'P(A) = 0.5, \\; P(B) = 0.3, \\; P(A \\cup B) = 0.65', id: 'x'}]},
          {say: 'First find the overlap. The addition rule subtracts what was counted twice.',
            do: [{math: 'P(A \\cup B) = P(A) + P(B) - P(A \\cap B)', id: 'x1'}]},
          {say: 'Zero point six five is zero point eight minus the overlap. So the overlap is zero point one five.',
            do: [{math: 'P(A \\cap B) = 0.8 - 0.65 = 0.15', id: 'x2'}]},
          {say: 'Now compare with the product. Zero point five times zero point three is also zero point one five.',
            do: [{math: 'P(A)P(B) = 0.5 \\times 0.3 = 0.15', id: 'x3'}]},
          {say: 'They match, so A and B are independent. Always compare the numbers. Never just assume.',
            do: [{text: 'Equal, so independent.', tone: 'good'}, {box: 'x3'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'Three slips to avoid. Dividing by the wrong total. Mixing up exclusive and independent. And forgetting that, without replacement, the second branch changes.',
            do: [{title: 'Recap'}, {text: 'Divide by the event you are **given**', tone: 'warn'}, {text: 'Exclusive is not independent', tone: 'warn'}, {text: 'No replacement: update the second branch', tone: 'warn'}]},
          {say: 'Remember. Given means a smaller group: divide by its probability. Multiply along a path, and add across paths.',
            do: [{clear: 'board'}, {math: 'P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}', id: 'k1'}, {math: '\\text{multiply along, add across}', id: 'k2'}]},
          {say: 'And independent events are the ones where the overlap equals the product.',
            do: [{math: 'P(A \\cap B) = P(A)\\,P(B)', id: 'k3'}, {box: 'k3'}]}
        ]
      }
    ]
  }
};
