// Permutations and combinations (9709 Paper 5, section 5.2): the multiplication principle and factorials,
// nPr and nCr, arrangements of letters with repetition, arrangements with restrictions (together / not
// together / fixed positions, people in two rows) and selections (exact numbers, "at least one").
// Not included, as in the syllabus: arrangements in a circle. Probability by counting is left to the
// probability topic.
import {tex} from '../../js/gen.js';

// ---------------------------------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------------------------------
const fact = n => (n <= 1 ? 1 : n * fact(n - 1));
const nPr = (n, r) => fact(n) / fact(n - r);
const nCr = (n, r) => Math.round(fact(n) / (fact(r) * fact(n - r)));
const N = tex.num;
/** "8 \times 7 \times 6" : the first r factors of n!. */
const falling = (n, r) => Array.from({length: r}, (_, i) => n - i).join(' \\times ');
/** "3 \times 2 \times 1" : r! written out. */
const rfact = r => Array.from({length: r}, (_, i) => r - i).join(' \\times ');
/** Number of arrangements of the letters of a word, with the repeat counts. */
function letterInfo(word) {
  const counts = {};
  for (const ch of word) counts[ch] = (counts[ch] || 0) + 1;
  const reps = Object.entries(counts).filter(([, c]) => c > 1);
  const total = reps.reduce((v, [, c]) => v / fact(c), fact(word.length));
  return {counts, reps, total};
}
/** A row of seats for a practice-card figure. */
const seats = (xs, y, w = 1.8) => xs.map(x => ({rect: [[x, y], w, 1.4], color: 'white'}));

export default {
  id: 'al-s1-counting',
  title: 'Counting arrangements and selections',
  unit: 'al-stat1',
  tier: 'stat1',
  requires: [],
  syllabus: {'9709': ['5.2']},
  summary: 'Decide when order matters, then count arrangements (with repeats and restrictions) and selections.',

  // -------------------------------------------------------------------------------------------------
  learn: {
    intro: 'How many passwords, seating plans or teams are possible? Counting them one by one is hopeless, but a few clear rules give the total in seconds. These rules are also the engine behind many probability questions.',
    sections: [
      {
        title: 'The multiplication principle and factorials',
        body: [
          'If one choice can be made in $a$ ways and, after that, a second choice in $b$ ways, then both together can be made in $a \\times b$ ways. Fill the places one at a time and multiply the number of options left.',
          'To put $3$ different people in a line: $3$ choices for the first place, $2$ for the second and $1$ for the last, so $3 \\times 2 \\times 1 = 6$ arrangements. This product is written $3!$ and read "three **factorial**". In general $n$ different objects can be arranged in a line in $n!$ ways.'
        ],
        formula: 'n! = n \\times (n-1) \\times \\cdots \\times 2 \\times 1',
        tip: 'By convention $0! = 1$ (there is exactly one way to arrange nothing). It makes the formulas below work when $r = n$.'
      },
      {
        title: 'Permutations and combinations',
        body: [
          'A **permutation** is an arrangement where order matters. Choosing and ordering $r$ objects from $n$ different ones: $n$ choices, then $n-1$, and so on for $r$ places. That is $n(n-1)\\cdots(n-r+1)$, which equals $\\dfrac{n!}{(n-r)!}$.',
          'A **combination** is a selection where order does not matter. Each group of $r$ objects was counted $r!$ times in the permutations (once for each way of ordering it), so divide by $r!$.',
          'To decide which to use, ask: "if I swap two of the chosen items, is it a different result?" Medals, passwords and queues: yes, use $^nP_r$. Committees, hands of cards and teams: no, use $^nC_r$.'
        ],
        formula: '{}^{n}P_{r} = \\dfrac{n!}{(n-r)!} \\qquad {}^{n}C_{r} = \\dfrac{n!}{r!\\,(n-r)!}',
        tip: 'Choosing $r$ to take is the same as choosing $n - r$ to leave, so $^nC_r = {}^nC_{n-r}$. Use the smaller one to save work: $^{10}C_8 = {}^{10}C_2 = 45$.'
      },
      {
        title: 'Arrangements with repeated items',
        body: [
          'If some items are identical, swapping them changes nothing, so $n!$ over-counts. If one item appears $a$ times, those $a$ copies can be shuffled in $a!$ ways without changing the arrangement, so divide by $a!$. Do this for every repeated item.',
          'The letters of $\\text{BANANA}$: six letters, with $A$ three times and $N$ twice, so there are $\\dfrac{6!}{3!\\,2!} = 60$ different arrangements.'
        ],
        formula: '\\dfrac{n!}{a!\\,b!\\,\\cdots}'
      },
      {
        title: 'Restrictions: together, apart, fixed places',
        body: [
          '**Together:** glue the items into one block and arrange the blocks as if they were single objects. Then multiply by the number of orders inside the block. Two people who must stand together in a line of $5$: $4! \\times 2! = 48$.',
          '**Not together:** count all the arrangements, then subtract the arrangements where they are together. It is almost always easier than counting the "apart" cases directly.',
          '**A fixed place:** fill the restricted place first (it has few options), then arrange the rest. For selections with a condition such as "at least one woman", subtract the unwanted case (no women) from the total.'
        ],
        tip: 'Fill the most restricted place first. For "an even number ending", pick the last digit before the others.'
      }
    ],
    keyFacts: [
      {label: 'Ways to arrange $n$ different objects in a line', tex: 'n!'},
      {label: 'Permutations: $r$ chosen from $n$, order matters', tex: '{}^{n}P_{r} = \\dfrac{n!}{(n-r)!}'},
      {label: 'Combinations: $r$ chosen from $n$, order does not matter', tex: '{}^{n}C_{r} = \\dfrac{n!}{r!\\,(n-r)!}'},
      {label: 'Symmetry of combinations', tex: '{}^{n}C_{r} = {}^{n}C_{n-r}'},
      {label: 'Arrangements with repeated items ($a$ of one kind, $b$ of another)', tex: '\\dfrac{n!}{a!\\,b!}'},
      {label: 'Two items not together', tex: 'n! - 2\\,(n-1)!'}
    ]
  },

  // -------------------------------------------------------------------------------------------------
  examples: [
    {
      title: 'Does order matter?',
      level: 1,
      question: 'A club has $10$ members. (a) In how many ways can a chair, a secretary and a treasurer be chosen? (b) In how many ways can a committee of $3$ be chosen?',
      steps: [
        {text: 'In (a) the three jobs are different, so swapping two people gives a different result. Order matters: a permutation.', tex: '{}^{10}P_{3} = 10 \\times 9 \\times 8 = 720'},
        {text: 'In (b) a committee of Ann, Bo and Cy is the same committee in any order. Each committee was counted $3! = 6$ times in the $720$, so divide by $6$.', tex: '{}^{10}C_{3} = \\dfrac{720}{3!} = \\dfrac{720}{6} = 120'},
        {text: 'Sense check: there are always fewer combinations than permutations, by a factor of $r!$.'}
      ],
      answer: '(a) $720$  (b) $120$'
    },
    {
      title: 'Arranging letters with repeats',
      level: 2,
      question: 'Find the number of different arrangements of all the letters of the word NEEDLESS.',
      steps: [
        {text: 'Count the letters, and find which repeat. There are $8$ letters: $E$ appears $3$ times and $S$ appears $2$ times.'},
        {text: 'If all $8$ letters were different there would be $8!$ arrangements. But swapping identical letters changes nothing, so divide by $3!$ for the $E$s and $2!$ for the $S$s.', tex: '\\dfrac{8!}{3!\\,2!} = \\dfrac{40\\,320}{6 \\times 2}'},
        {text: 'Work out the division.', tex: '= \\dfrac{40\\,320}{12} = 3360'}
      ],
      answer: '$3360$ arrangements'
    },
    {
      title: 'Exam-style: two people not together',
      level: 3,
      question: 'Seven people, including Alice and Ben, stand in a line for a photograph. Find the number of arrangements in which Alice and Ben are not next to each other.',
      steps: [
        {text: 'Count everything first. Seven different people can be arranged in a line in $7!$ ways.', tex: '7! = 5040'},
        {text: 'Now count the arrangements we do not want: Alice and Ben together. Glue them into one block, so there are $6$ objects to arrange.', tex: '6! = 720'},
        {text: 'Inside the block the order can be AB or BA, so multiply by $2!$.', tex: '6! \\times 2! = 1440'},
        {text: 'Not together means all arrangements, take away the together ones.', tex: '5040 - 1440 = 3600'},
        {text: 'Sense check: Alice and Ben are together in only a small share of the arrangements ($1440$ out of $5040$, about $2$ in $7$), so a large answer is right.'}
      ],
      answer: '$3600$ arrangements'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  mistakes: [
    {
      wrong: 'Choosing a committee of $3$ from $8$ people and writing $8 \\times 7 \\times 6 = 336$.',
      right: 'Order does not matter for a committee, so divide by $3!$: $\\dfrac{336}{6} = 56$.',
      why: 'Each committee has been counted $6$ times, once for every order in which its three members could be listed. $^nP_r$ counts ordered lists; $^nC_r$ counts groups.'
    },
    {
      wrong: 'Five people in a line, two of them together: writing $4! = 24$.',
      right: '$4! \\times 2! = 48$.',
      why: 'Gluing the pair into a block gives $4$ objects to arrange, but the pair can stand AB or BA inside the block. Forgetting this halves the answer.'
    },
    {
      wrong: 'Counting "A and B not together" in a line of $7$ as $7! - 6! = 4320$.',
      right: '$7! - 2 \\times 6! = 3600$.',
      why: 'The "together" cases are $6! \\times 2!$, not $6!$: the block can be AB or BA.'
    }
  ],

  // -------------------------------------------------------------------------------------------------
  questions: [
    {
      id: 'q1', level: 1, calc: false,
      prompt: 'In how many different ways can $6$ different books be arranged in a line on a shelf?',
      answer: {type: 'number', value: 720},
      hint: 'Six choices for the first place, then fewer for each place after.',
      solution: ['$6 \\times 5 \\times 4 \\times 3 \\times 2 \\times 1 = 6!$', '$= 720$']
    },
    {
      id: 'q2', level: 1, calc: false,
      prompt: 'Eight athletes run in a final. In how many ways can the gold, silver and bronze medals be awarded?',
      answer: {type: 'number', value: 336},
      hint: 'The medals are different, so order matters. Fill the three places one at a time.',
      solution: ['Order matters, so use $^8P_3$.', '$8 \\times 7 \\times 6 = 336$']
    },
    {
      id: 'q3', level: 1, calc: false,
      prompt: 'A teacher chooses $2$ students from a group of $7$ to help with an experiment. How many different pairs can she choose?',
      answer: {type: 'number', value: 21},
      hint: 'Choosing A then B gives the same pair as choosing B then A. Does order matter?',
      solution: ['Order does not matter: $^7C_2$.', '$\\dfrac{7 \\times 6}{2 \\times 1} = \\dfrac{42}{2} = 21$']
    },
    {
      id: 'q4', level: 1, calc: false,
      prompt: 'In which of these situations would you use a combination ($^nC_r$) rather than a permutation?',
      answer: {type: 'mcq', choices: ['Choosing $3$ people from $10$ to form a committee', 'Choosing a president, secretary and treasurer from $10$ people', 'Arranging $3$ of $10$ photographs in a row on a wall', 'Making a $3$-digit PIN from $10$ different digits with no repeats'], correct: 0,
        why: {1: 'The jobs are different, so swapping two people gives a different result. Order matters here.',
          2: 'The positions on the wall are different places, so order matters.',
          3: 'The PIN 123 is different from 321. Order matters.'}},
      hint: 'Ask: if I swap two of the chosen items, do I get a different result?',
      solution: ['A committee of Ann, Bo and Cy is the same however it is listed, so order does not matter: a combination.', 'The other three all give a different outcome when two items swap places.']
    },
    {
      id: 'q5', level: 1, calc: false,
      prompt: 'Evaluate $^{10}C_3$.',
      answer: {type: 'number', value: 120},
      hint: 'Write the top as $10 \\times 9 \\times 8$ and divide by $3!$.',
      solution: ['$^{10}C_3 = \\dfrac{10 \\times 9 \\times 8}{3 \\times 2 \\times 1}$', '$= \\dfrac{720}{6} = 120$']
    },
    {
      id: 'q6', level: 2, calc: false,
      prompt: 'Find the number of different arrangements of all the letters of the word BANANA.',
      answer: {type: 'number', value: 60},
      hint: 'There are $6$ letters, but some are identical. Divide $6!$ by the factorial of each repeat count.',
      solution: ['$B$ once, $A$ three times, $N$ twice.', '$\\dfrac{6!}{3!\\,2!} = \\dfrac{720}{12} = 60$']
    },
    {
      id: 'q7', level: 2, calc: false,
      prompt: 'Five people stand in a line. Two of them, Dev and Eve, must stand next to each other. How many arrangements are there?',
      answer: {type: 'number', value: 48},
      hint: 'Glue Dev and Eve into one block. Remember the block can be turned round.',
      solution: ['Treat the pair as one block: $4$ objects, so $4! = 24$ arrangements.', 'Inside the block the order is Dev Eve or Eve Dev: $2!$ ways.', '$24 \\times 2 = 48$']
    },
    {
      id: 'q8', level: 2, calc: false,
      prompt: 'How many different $3$-digit even numbers can be made using the digits $1, 2, 3, 4, 5$, if each digit may be used at most once?',
      answer: {type: 'number', value: 24},
      hint: 'Fill the restricted place first: what can the last digit be?',
      solution: ['The last digit must be even: $2$ or $4$, so $2$ choices.', 'The other two places use the remaining $4$ digits in order: $4 \\times 3 = 12$.', '$2 \\times 12 = 24$']
    },
    {
      id: 'q9', level: 2, calc: false,
      prompt: 'How many different arrangements are there of the letters of the word LEVEL?',
      answer: {type: 'mcq', choices: ['$30$', '$60$', '$120$', '$10$'], correct: 0,
        why: {1: 'You divided by $2!$ for only one of the repeated letters. $L$ and $E$ both appear twice.',
          2: 'This is $5!$, which treats the two $L$s and the two $E$s as different letters.',
          3: 'This is $^5C_2$: the number of ways to place the two $L$s only. The $E$s can then go in $^3C_2 = 3$ ways.'}},
      hint: 'Five letters. Which ones repeat, and how many times each?',
      solution: ['$L$ twice, $E$ twice, $V$ once.', '$\\dfrac{5!}{2!\\,2!} = \\dfrac{120}{4} = 30$']
    },
    {
      id: 'q10', level: 2, calc: false,
      prompt: 'A committee of $4$ is chosen from $5$ men and $6$ women. Find the number of committees containing exactly $2$ women.',
      answer: {type: 'number', value: 150},
      hint: 'Choose the women, then choose the men, then multiply. A committee needs $2$ women and $2$ men.',
      solution: ['Women: $^6C_2 = 15$.', 'Men: the other $2$ places, $^5C_2 = 10$.', '$15 \\times 10 = 150$']
    },
    {
      id: 'q11', level: 3, calc: true,
      prompt: 'Eight people, including Priya and Quentin, stand in a line. Find the number of arrangements in which Priya and Quentin are not next to each other.',
      answer: {type: 'number', value: 30240},
      hint: 'Count all arrangements, then subtract the arrangements where they are together (use a block).',
      solution: ['All arrangements: $8! = 40\\,320$.', 'Together: a block and $6$ others make $7$ objects, $7! = 5040$ ways, times $2!$ inside the block: $10\\,080$.', '$40\\,320 - 10\\,080 = 30\\,240$']
    },
    {
      id: 'q12', level: 3, calc: true,
      prompt: 'A committee of $5$ is to be chosen from $6$ men and $5$ women. Find the number of different committees that include at least $2$ women.',
      answer: {type: 'number', value: 381},
      hint: '"At least 2" is easier as the total, minus the committees with $0$ women, minus those with exactly $1$ woman.',
      solution: ['Total: $^{11}C_5 = 462$.', '$0$ women: $^6C_5 = 6$.', '$1$ woman: $^5C_1 \\times {}^6C_4 = 5 \\times 15 = 75$.', '$462 - 6 - 75 = 381$']
    },
    {
      id: 'q13', level: 3, calc: true,
      prompt: 'The word STATISTICS has $10$ letters. Find the number of different arrangements of all the letters in which the three $S$s are next to each other.',
      answer: {type: 'number', value: 3360},
      hint: 'Glue SSS into one block (identical letters, so no ordering inside it). Then count arrangements of the $8$ objects, allowing for the other repeats.',
      solution: ['Block SSS plus $T, T, T, I, I, A, C$: $8$ objects.', '$T$ appears $3$ times and $I$ twice.', '$\\dfrac{8!}{3!\\,2!} = \\dfrac{40\\,320}{12} = 3360$']
    },
    {
      id: 'q14', level: 3, calc: false,
      prompt: 'Four boys and three girls stand in a line. Find the number of arrangements in which the three girls are all next to each other.',
      answer: {type: 'number', value: 720},
      hint: 'Make the girls a block. How many objects are there then, and how many orders inside the block?',
      solution: ['Block of girls plus $4$ boys: $5$ objects, $5! = 120$ arrangements.', 'Inside the block the girls can be ordered in $3! = 6$ ways.', '$120 \\times 6 = 720$']
    },
    {
      id: 'q15', level: 3, calc: false,
      prompt: 'Seven students are to sit in two rows: $4$ chairs in the front row and $3$ chairs in the back row. Two particular students, Asha and Ben, must both sit in the front row. Find the number of ways the seven students can be seated.',
      figure: {view: [-1, 9, -0.4, 5.3], equal: true, items: [
        ...seats([0, 2.2, 4.4, 6.6], 3.0), ...seats([1.1, 3.3, 5.5], 0.2),
        {label: [3.9, 4.9], text: 'front row: $4$ chairs'}, {label: [3.2, 2.35], text: 'back row: $3$ chairs'}]},
      answer: {type: 'number', value: 1440},
      hint: 'Seat Asha and Ben first, in the front row. Then seat the other five students anywhere in the five remaining chairs.',
      solution: ['Asha: $4$ chairs, then Ben: $3$ chairs left in the front row. $4 \\times 3 = 12$.', 'The other $5$ students fill the $5$ remaining chairs in $5! = 120$ ways.', '$12 \\times 120 = 1440$']
    }
  ],

  // -------------------------------------------------------------------------------------------------
  generators: [
    {
      // Permutations nPr: filling named posts or places in order
      id: 'g-perm', level: 1,
      make(r) {
        const n = r.int(6, 15), k = r.int(2, 4);
        const posts = r.pick([['chair', 'secretary', 'treasurer', 'webmaster'], ['captain', 'vice-captain', 'goalkeeper', 'kit manager'], ['president', 'vice-president', 'secretary', 'treasurer']]).slice(0, k);
        const list = posts.length === 2 ? `${posts[0]} and ${posts[1]}` : `${posts.slice(0, -1).join(', ')} and ${posts[k - 1]}`;
        const ans = nPr(n, k);
        const kind = r.int(0, 3);
        const prompt = [
          `A club has $${n}$ members. In how many ways can a ${list} be chosen, if nobody may hold more than one post?`,
          `$${n}$ runners take part in a race. In how many ways can the first $${k}$ places be filled?`,
          `$${n}$ singers enter a competition. In how many ways can the ${k === 2 ? 'gold and silver' : k === 3 ? 'gold, silver and bronze' : 'first four'} prizes be awarded, if nobody wins more than one prize?`,
          `A code is made by choosing $${k}$ different letters in order from $${n}$ different letter tiles. How many different codes are possible?`
        ][kind];
        const what = kind === 0 ? `the ${k} posts` : kind === 1 ? `the ${k} race places` : kind === 2 ? `the ${k} prizes` : `the ${k} positions in the code`;
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: ans, exact: String(ans)},
          hint: `Fill ${what} one at a time; each is a different position, so order matters. How many choices for the first, then the second?`,
          solution: [`Order matters, so use $^{${n}}P_{${k}}$.`, `$${falling(n, k)} = ${N(ans)}$`]
        };
      }
    },
    {
      // Combinations nCr: selecting a group
      id: 'g-comb', level: 1,
      make(r) {
        const n = r.int(6, 14), k = r.int(2, 4);
        const ans = nCr(n, k);
        const prompt = r.pick([
          `A teacher chooses $${k}$ students from a class of $${n}$ to go on a trip. In how many ways can she choose them?`,
          `In how many ways can a committee of $${k}$ be chosen from $${n}$ people?`,
          `A coach picks $${k}$ players from a squad of $${n}$ to take a penalty each, in no particular order. How many different groups of players can she pick?`,
          `$${n}$ friends want to share a taxi, but it holds only $${k}$ passengers. In how many ways can the $${k}$ passengers be chosen?`,
          `A hand of $${k}$ cards is dealt from a set of $${n}$ different cards. How many different hands are possible?`,
          `A shop has $${n}$ different flavours of ice cream. In how many ways can a customer choose $${k}$ different flavours for a sundae (the order does not matter)?`
        ]);
        return {
          level: 1, calc: false, prompt,
          answer: {type: 'number', value: ans},
          hint: 'Order does not matter, so each group is counted $r!$ times if you count ordered lists. Divide by that.',
          solution: [`Order does not matter: $^{${n}}C_{${k}}$.`, `$\\dfrac{${falling(n, k)}}{${rfact(k)}} = \\dfrac{${N(nPr(n, k))}}{${N(fact(k))}} = ${N(ans)}$`]
        };
      }
    },
    {
      // Arrangements of the letters of a word with repeated letters
      id: 'g-letters', level: 2,
      make(r) {
        const word = r.pick(['BANANA', 'LEVEL', 'COFFEE', 'TOMATO', 'BALLOON', 'SUCCESS', 'NEEDLESS', 'POSSESS', 'PEPPER', 'ANAGRAM', 'ALABAMA',
          'LETTER', 'CARRIER', 'COMMITTEE', 'GOOGLE', 'STATUS', 'SEVEN', 'ASSESS', 'DIFFICULT', 'BUTTERFLY', 'MAMMAL', 'PARALLEL']);
        const {reps, total} = letterInfo(word);
        const den = reps.map(([, c]) => `${c}!`).join('\\,');
        const detail = reps.map(([ch, c]) => `${ch} appears ${c} times`).join(' and ');
        const denVal = reps.reduce((v, [, c]) => v * fact(c), 1);
        return {
          level: 2, calc: false,
          prompt: r.chance(0.5)
            ? `Find the number of different arrangements of all the letters of the word ${word}.`
            : `How many different "words" (they need not make sense) can be made by rearranging all the letters of ${word}?`,
          answer: {type: 'number', value: total},
          hint: `There are ${word.length} letters. Divide ${word.length}! by the factorial of each repeat count.`,
          solution: [`${word.length} letters; ${detail}.`, `$\\dfrac{${word.length}!}{${den}} = \\dfrac{${N(fact(word.length))}}{${denVal}} = ${N(total)}$`]
        };
      }
    },
    {
      // Some people in a line must stand together (block method)
      id: 'g-together', level: 2,
      make(r) {
        const n = r.int(5, 9), k = r.int(2, 3);
        const ans = fact(n - k + 1) * fact(k);
        const who = k === 2 ? 'Two particular people' : 'Three particular people';
        const prompt = r.pick([
          `${n} people stand in a line for a photograph. ${who} must stand next to each other. How many different arrangements are there?`,
          `${n} different books are put in a line on a shelf. ${k === 2 ? 'Two particular books' : 'Three particular books'} must be kept together. In how many ways can this be done?`,
          `${n} runners are lined up on the starting blocks. ${who} are friends and want to be side by side. How many different line-ups are there?`,
          `${n} students sit in a row of $${n}$ chairs. ${who} are twins and must sit next to each other. In how many ways can the students be seated?`,
          `${n} different flags are hung in a line on a wall. ${k === 2 ? 'Two particular flags' : 'Three particular flags'} must hang next to each other. How many arrangements are possible?`
        ]);
        return {
          level: 2, calc: false, prompt,
          answer: {type: 'number', value: ans},
          hint: `Glue the ${k} together into one block. How many objects are there to arrange now, and in how many orders can the block's members stand?`,
          solution: [`Block plus the others: $${n - k + 1}$ objects, so $${n - k + 1}! = ${N(fact(n - k + 1))}$ arrangements.`,
            `Inside the block: $${k}! = ${fact(k)}$ orders.`, `$${N(fact(n - k + 1))} \\times ${fact(k)} = ${N(ans)}$`]
        };
      }
    },
    {
      // Team with exact numbers of each kind
      id: 'g-exact', level: 2,
      make(r) {
        const m = r.int(5, 8), w = r.int(4, 7), a = r.int(2, 3), b = r.int(2, 3);
        const ans = nCr(m, a) * nCr(w, b);
        return {
          level: 2, calc: false,
          prompt: `A group has $${m}$ men and $${w}$ women. A team of $${a + b}$ is chosen with exactly $${a}$ men and $${b}$ women. In how many ways can the team be chosen?`,
          answer: {type: 'number', value: ans},
          hint: 'Choose the men, choose the women, then multiply the two counts.',
          solution: [`Men: $^{${m}}C_{${a}} = ${nCr(m, a)}$.`, `Women: $^{${w}}C_{${b}} = ${nCr(w, b)}$.`, `$${nCr(m, a)} \\times ${nCr(w, b)} = ${N(ans)}$`]
        };
      }
    },
    {
      // Two particular people NOT next to each other: total minus together
      id: 'g-apart', level: 3,
      make(r) {
        const n = r.int(6, 9);
        const ans = fact(n) - 2 * fact(n - 1);
        const [p, q] = r.pick([['Ali', 'Bea'], ['Jo', 'Kim'], ['Max', 'Nia'], ['Sam', 'Tara']]);
        return {
          level: 3, calc: true,
          prompt: `${n} people, including ${p} and ${q}, stand in a line. Find the number of arrangements in which ${p} and ${q} are not next to each other.`,
          answer: {type: 'number', value: ans, exact: String(ans)},
          hint: 'Count all arrangements, then subtract the ones where they are together (block, remembering the order inside the block).',
          solution: [`All arrangements: $${n}! = ${N(fact(n))}$.`,
            `Together: block and ${n - 2} others make $${n - 1}$ objects: $${n - 1}! = ${N(fact(n - 1))}$, times $2!$ inside the block: $${N(2 * fact(n - 1))}$.`,
            `$${N(fact(n))} - ${N(2 * fact(n - 1))} = ${N(ans)}$`]
        };
      }
    },
    {
      // At least one of a kind: total minus none
      id: 'g-atleast', level: 3,
      make(r) {
        const m = r.int(5, 9), w = r.int(5, 8), s = r.int(3, 5);
        const flip = r.chance(0.5);
        const want = flip ? 'man' : 'woman', unw = flip ? 'men' : 'women', wantPl = flip ? 'men' : 'women';
        const rest = flip ? w : m; // size of the group that is not wanted (the "none" case)
        const total = nCr(m + w, s), none = nCr(rest, s), ans = total - none;
        const noun = r.pick(['committee', 'team', 'panel']);
        return {
          level: 3, calc: true,
          prompt: `A ${noun} of $${s}$ is chosen from $${m}$ men and $${w}$ women. Find the number of ${noun}s that include at least one ${want}.`,
          answer: {type: 'number', value: ans},
          hint: `"At least one ${want}" is everything except the ${noun}s with no ${wantPl} at all.`,
          solution: [`All ${noun}s: $^{${m + w}}C_{${s}} = ${N(total)}$.`, `No ${wantPl} (all ${flip ? 'women' : 'men'}): $^{${rest}}C_{${s}} = ${N(none)}$.`, `$${N(total)} - ${N(none)} = ${N(ans)}$`]
        };
      }
    }
  ],

  // -------------------------------------------------------------------------------------------------
  video: {
    scenes: [
      {
        chapter: 'Filling places',
        layout: 'figure',
        figure: {view: [-0.6, 11.4, -0.4, 2.8], equal: true},
        beats: [
          {say: 'Three friends join a queue. How many different orders are possible? Let’s fill the three places one at a time.',
            do: [{title: 'Counting without listing'},
              {draw: [{rect: [[0, 0], 3, 2.2], id: 'o1', color: 'white'}, {rect: [[3.9, 0], 3, 2.2], id: 'o2', color: 'white'}, {rect: [[7.8, 0], 3, 2.2], id: 'o3', color: 'white'}]}]},
          {say: 'Three choices for the first place.',
            do: [{draw: {rect: [[0, 0], 3, 2.2], id: 's1', color: 'blue', fill: true, label: '$\\LARGE 3$'}}]},
          {say: 'Whoever stands there, two people are left for the second place.',
            do: [{draw: {rect: [[3.9, 0], 3, 2.2], id: 's2', color: 'green', fill: true, label: '$\\LARGE 2$'}}]},
          {say: 'And only one person is left for the last place.',
            do: [{draw: {rect: [[7.8, 0], 3, 2.2], id: 's3', color: 'pink', fill: true, label: '$\\LARGE 1$'}}]},
          {say: 'Multiply the choices: three times two times one is six. We call that three factorial.',
            do: [{math: '3 \\times 2 \\times 1 = 3! = 6', id: 'f', note: 'multiply the choices'}, {box: 'f'}]}
        ]
      },
      {
        chapter: 'Order matters',
        layout: 'board',
        beats: [
          {say: 'Eight athletes reach a final. How many ways can gold, silver and bronze be awarded?',
            do: [{title: 'Permutations'}, {text: '$8$ athletes, medals for $1$st, $2$nd, $3$rd'}]},
          {say: 'Eight choices for gold, seven left for silver, and six for bronze.',
            do: [{math: '8 \\times 7 \\times 6 = 336', id: 'a'}]},
          {say: 'That is eight factorial over five factorial: the tail of the factorial cancels. We write it eight P three.',
            do: [{math: '{}^{8}P_{3} = \\dfrac{8!}{5!} = 336', id: 'b'}, {box: 'b'}]},
          {say: 'In general, n P r is n factorial over n minus r factorial. Use it when swapping two people makes a different result.',
            do: [{math: '{}^{n}P_{r} = \\dfrac{n!}{(n-r)!}', id: 'c', note: 'order matters'}]}
        ]
      },
      {
        chapter: 'Order does not matter',
        layout: 'split',
        figure: {view: [-0.5, 8.5, 0, 8], equal: true},
        beats: [
          {say: 'Now choose a team of three from the eight athletes. No medals, so no order.',
            do: [{title: 'Combinations'}, {text: 'Team of $3$ from $8$'}]},
          {say: 'The team A, B, C can be listed in six different orders. As permutations, those are six different results.',
            do: [{draw: [{label: [1.6, 7], text: '$\\Large ABC$'}, {label: [1.6, 6], text: '$\\Large ACB$'}, {label: [1.6, 5], text: '$\\Large BAC$'},
              {label: [1.6, 4], text: '$\\Large BCA$'}, {label: [1.6, 3], text: '$\\Large CAB$'}, {label: [1.6, 2], text: '$\\Large CBA$'}]}]},
          {say: 'But as a team, they are all the same team. Six orderings collapse into one.',
            do: [{draw: [{rect: [[0.4, 1.4], 2.4, 6.2], id: 'grp', color: 'yellow'}, {seg: [[3.2, 4.5], [5.8, 4.5]], id: 'ar', color: 'yellow'}, {label: [7.4, 4.5], text: '$\\Large \\{A, B, C\\}$', color: 'green'}]}]},
          {say: 'So divide the permutations by three factorial.',
            do: [{math: '{}^{8}C_{3} = \\dfrac{{}^{8}P_{3}}{3!}', id: 'c1'}]},
          {say: 'Three hundred and thirty six divided by six is fifty six teams.',
            do: [{math: '= \\dfrac{336}{6} = 56', id: 'c2'}, {box: 'c2'}]},
          {say: 'The test is simple. Swap two chosen items. A different result means order matters, so use P. The same result means use C.',
            do: [{clear: 'board'}, {text: 'Swap two items.', id: 't1'}, {text: 'Different result: order matters, use $^nP_r$.', id: 't2'}, {text: 'Same result: use $^nC_r$.', id: 't3'}]}
        ]
      },
      {
        chapter: 'Repeated letters',
        layout: 'figure',
        figure: {view: [-0.6, 13.8, -0.6, 2.6], equal: true},
        beats: [
          {say: 'How many arrangements are there of the letters of BANANA? Six letters, but not all different.',
            do: [{title: 'Repeats'},
              {draw: [{label: [0.8, 1.2], text: '$\\LARGE B$', color: 'white'}, {label: [3.2, 1.2], text: '$\\LARGE A$', color: 'pink'}, {label: [5.6, 1.2], text: '$\\LARGE N$', color: 'green'},
                {label: [8, 1.2], text: '$\\LARGE A$', color: 'pink'}, {label: [10.4, 1.2], text: '$\\LARGE N$', color: 'green'}, {label: [12.8, 1.2], text: '$\\LARGE A$', color: 'pink'}]}]},
          {say: 'If all six were different, we would have six factorial: seven hundred and twenty.',
            do: [{math: '6! = 720', id: 'r1'}]},
          {say: 'But the three A’s are identical. Shuffling them changes nothing, and there are three factorial ways to shuffle them. So divide.',
            do: [{draw: [{rect: [[2.4, 0.4], 1.6, 1.6], color: 'pink'}, {rect: [[7.2, 0.4], 1.6, 1.6], color: 'pink'}, {rect: [[12, 0.4], 1.6, 1.6], color: 'pink'}]},
              {math: '6! \\div 3!', id: 'r2'}]},
          {say: 'The two N’s are identical as well, so divide by two factorial too.',
            do: [{draw: [{rect: [[4.8, 0.4], 1.6, 1.6], color: 'green'}, {rect: [[9.6, 0.4], 1.6, 1.6], color: 'green'}]},
              {replace: 'r2', math: '6! \\div (3! \\times 2!) = 720 \\div 12 = 60'}, {box: 'r2'}]},
          {say: 'Each repeated letter divides by the factorial of its own count.',
            do: [{clear: 'board'}, {math: 'n! \\div (a!\\,b!\\cdots)', id: 'r3'}]}
        ]
      },
      {
        chapter: 'Keeping people together',
        layout: 'figure',
        figure: {view: [-0.6, 12.2, -0.6, 2.8], equal: true},
        beats: [
          {say: 'Five people stand in a line, and A and B must stand together.',
            do: [{title: 'Restrictions'},
              {draw: [{rect: [[0, 0], 2, 2], color: 'white', label: '$\\LARGE A$'}, {rect: [[2.5, 0], 2, 2], color: 'white', label: '$\\LARGE B$'}, {rect: [[5, 0], 2, 2], color: 'white', label: '$\\LARGE C$'},
                {rect: [[7.5, 0], 2, 2], color: 'white', label: '$\\LARGE D$'}, {rect: [[10, 0], 2, 2], color: 'white', label: '$\\LARGE E$'}]}]},
          {say: 'Glue A and B into one block. Now there are four objects to arrange: four factorial.',
            do: [{draw: {rect: [[-0.25, -0.25], 5, 2.5], id: 'blk', color: 'yellow'}}, {math: '4! = 24', id: 'k1'}]},
          {say: 'But inside the block, it could be A B or B A. Two orders, so multiply by two factorial.',
            do: [{replace: 'k1', math: '4! \\times 2! = 48'}, {box: 'k1'}]},
          {say: 'And if A and B must not be together? Take away: all arrangements minus the together ones.',
            do: [{clear: 'board'}, {math: '5! - 4! \\times 2! = 120 - 48 = 72', id: 'k2'}, {box: 'k2'}]}
        ]
      },
      {
        chapter: 'Exam question',
        layout: 'board',
        beats: [
          {say: 'An exam-style question. Seven people stand in a line. Alice and Ben must not be next to each other.',
            do: [{title: 'Not together'}, {text: '$7$ people. Alice and Ben not adjacent.'}]},
          {say: 'First, all arrangements: seven factorial, five thousand and forty.',
            do: [{math: '7! = 5040', id: 'e1'}]},
          {say: 'Together: a block and five others make six objects, times two orders inside the block. One thousand, four hundred and forty.',
            do: [{math: '6! \\times 2! = 1440', id: 'e2'}]},
          {say: 'Subtract. Three thousand, six hundred.',
            do: [{math: '5040 - 1440 = 3600', id: 'e3'}, {box: 'e3'}]},
          {say: 'Your turn. Six people stand in a line, and two particular people must be together. How many arrangements?',
            do: [{clear: 'board'}, {text: '$6$ people in a line. Two must be together.'}, {try: 'How many arrangements are there?', seconds: 8}]},
          {say: 'A block and four others make five objects, five factorial, times two inside the block. Two hundred and forty.',
            do: [{answer: '$5! \\times 2! = 120 \\times 2 = 240$'}]}
        ]
      },
      {
        chapter: 'Common slips',
        layout: 'board',
        beats: [
          {say: 'Slip one: choosing a committee of three from eight, and writing eight times seven times six.',
            do: [{title: 'Watch out'}, {math: '8 \\times 7 \\times 6 = 336', id: 'w1', note: 'wrong: order does not matter'}, {strike: 'w1'}]},
          {say: 'Order does not matter for a committee, so divide by three factorial. Fifty six.',
            do: [{math: '336 \\div 3! = 56', id: 'r1'}, {box: 'r1'}]},
          {say: 'Slip two: forgetting the order inside a block. For not together, people write seven factorial minus six factorial.',
            do: [{math: '7! - 6!', id: 'w2', note: 'wrong: the block has two orders'}, {strike: 'w2'}]},
          {say: 'It should be seven factorial minus two times six factorial.',
            do: [{math: '7! - 2 \\times 6! = 3600', id: 'r2'}, {box: 'r2'}]}
        ]
      },
      {
        chapter: 'Recap',
        layout: 'board',
        beats: [
          {say: 'To sum up. Fill the places one at a time, and multiply the number of choices.',
            do: [{title: 'Recap'}, {list: ['Fill places, multiply the choices']}]},
          {say: 'If order matters, that is a permutation. If order does not matter, divide by r factorial, and that is a combination.',
            do: [{list: ['$^nP_r$ if order matters', '$^nC_r$ if order does not matter']}]},
          {say: 'Repeated items: divide by the factorial of each repeat count. Together: use a block, and multiply by the orders inside it.',
            do: [{list: ['Repeats: divide by each factorial', 'Together: block, times internal orders']}]},
          {say: 'Not together: take the total, then subtract the arrangements where they are together. Always check that your answer is sensible.',
            do: [{list: ['Not together: total minus together']}]}
        ]
      }
    ]
  }
};
